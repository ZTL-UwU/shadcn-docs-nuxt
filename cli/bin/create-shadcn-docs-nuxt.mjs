#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, relative, resolve } from 'node:path';
import process from 'node:process';
import { defineCommand, runMain } from 'citty';
import { consola } from 'consola';
import {
  detectPackageManager,
  installDependencies,
  installDependenciesCommand,
  packageManagers,
  runScriptCommand,
} from 'nypm';

const CLI_ROOT = resolve(import.meta.dirname, '..');
const STARTERS_DIR = join(CLI_ROOT, 'starters');
const CLI_PKG = JSON.parse(readFileSync(join(CLI_ROOT, 'package.json'), 'utf8'));

const VALID_TEMPLATES = ['default', 'i18n'];
const PREFERRED_PM_ORDER = ['pnpm', 'npm', 'yarn', 'bun', 'deno', 'upm'];
// Offered in the prompt; `--pm` accepts every name in `VALID_PMS`.
const COMMON_PMS = ['pnpm', 'npm', 'yarn', 'bun', 'deno'];
const NYPM_NAMES = packageManagers.map(pm => pm.name);
const VALID_PMS = [
  ...PREFERRED_PM_ORDER.filter(name => NYPM_NAMES.includes(name)),
  ...NYPM_NAMES.filter(name => !PREFERRED_PM_ORDER.includes(name)),
];
const DEFAULT_LAYER_SPEC = `^${CLI_PKG.version}`;

const KNOWN_FLAGS = new Set(['template', 'pm', 'install', 'git', 'force', 'yes', 'help', 'version']);
const KNOWN_SHORT_FLAGS = new Set([...'tfyhv']);

// Files a fresh clone or an editor leaves behind; a directory with only these is still empty.
const IGNORED_ENTRIES = new Set(['.git', '.DS_Store', 'Thumbs.db', '.idea', '.vscode']);

function fail(message) {
  consola.error(message);
  process.exit(1);
}

/** citty ignores unknown flags and extra arguments, so a typo would scaffold with the defaults. */
function validateArgs(rawArgs, args) {
  for (const arg of rawArgs) {
    if (arg === '--') {
      break;
    }
    const long = arg.match(/^--(?:no-)?([^=]+)/)?.[1];
    const short = arg.match(/^-([a-z]+)/i)?.[1];
    if ((long && !KNOWN_FLAGS.has(long)) || (short && ![...short].every(flag => KNOWN_SHORT_FLAGS.has(flag) || short.startsWith('t')))) {
      fail(`Unknown option "${arg}". Run with --help to see every option.`);
    }
  }

  for (const name of ['template', 'pm']) {
    if (args[name] === '') {
      fail(`Missing value for --${name}.`);
    }
  }

  if (args._.length > 1) {
    fail(`Unexpected argument "${args._[1]}". Quote directory names that contain spaces, and put \`--\` before the options when using \`npm create\`.`);
  }
}

function closestExistingDir(path) {
  let dir = path;
  while (!existsSync(dir)) {
    dir = dirname(dir);
  }
  return dir;
}

function isInsideGitRepo(path) {
  const result = spawnSync('git', ['rev-parse', '--is-inside-work-tree'], {
    cwd: closestExistingDir(path),
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'ignore'],
  });
  return result.status === 0 && result.stdout.trim() === 'true';
}

/** Finds the pnpm workspace that already contains the target directory, if any. */
function findParentPnpmWorkspace(targetDir) {
  let dir = targetDir;
  while (dir !== dirname(dir)) {
    dir = dirname(dir);
    if (existsSync(join(dir, 'pnpm-workspace.yaml'))) {
      return dir;
    }
  }
}

function quotePath(path) {
  if (/^[\p{L}\p{N}_./\\:@+~-]+$/u.test(path)) {
    return path;
  }
  return process.platform === 'win32' ? `"${path}"` : `'${path.replaceAll('\'', '\'\\\'\'')}'`;
}

function isInteractive() {
  return Boolean(process.stdin.isTTY && process.stdout.isTTY && !process.env.CI);
}

async function detectDefaultPackageManager() {
  const ua = process.env.npm_config_user_agent || '';
  const uaName = ua.split('/')[0];
  if (uaName && VALID_PMS.includes(uaName)) {
    return uaName;
  }

  const detected = await detectPackageManager(process.cwd());
  if (detected && VALID_PMS.includes(detected.name)) {
    return detected.name;
  }

  return 'pnpm';
}

async function promptOrCancel(message, options) {
  // Without `cancel`, consola resolves Ctrl+C to the prompt's default answer.
  const answer = await consola.prompt(message, { ...options, cancel: 'null' });
  const valid = options.type === 'confirm'
    ? typeof answer === 'boolean'
    : typeof answer === 'string';
  if (!valid) {
    consola.info('Cancelled.');
    process.exit(0);
  }
  return answer;
}

function toPackageName(dirName) {
  return dirName
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, '-')
    .replace(/^[._-]+|[._-]+$/g, '') || 'my-docs';
}

function copyStarterDir(srcDir, destDir, options) {
  mkdirSync(destDir, { recursive: true });
  const entries = readdirSync(srcDir, { withFileTypes: true });

  for (const entry of entries) {
    const srcPath = join(srcDir, entry.name);
    const destName = entry.name === 'gitignore' ? '.gitignore' : entry.name;
    const destPath = join(destDir, destName);

    if (entry.isDirectory()) {
      copyStarterDir(srcPath, destPath, options);
      continue;
    }

    if (entry.name === 'package.json') {
      const pkg = JSON.parse(readFileSync(srcPath, 'utf8'));
      pkg.name = options.projectName;
      pkg.dependencies = pkg.dependencies || {};
      pkg.dependencies['shadcn-docs-nuxt'] = options.layerSpec;
      if (options.pm === 'npm') {
        // esbuild ships prebuilt binaries; npm warns about every install script that is not listed.
        pkg.allowScripts = { esbuild: false };
      }
      writeFileSync(destPath, `${JSON.stringify(pkg, null, 2)}\n`, 'utf8');
      continue;
    }

    if (entry.name === 'README.md') {
      const readme = readFileSync(srcPath, 'utf8')
        .replaceAll('npm install', installDependenciesCommand(options.pm))
        .replace(/npm run (\w+)/g, (_, script) => runScriptCommand(options.pm, script));
      writeFileSync(destPath, readme, 'utf8');
      continue;
    }

    copyFileSync(srcPath, destPath);
  }
}

// pnpm fails the install on build scripts that are not listed. Both packages ship prebuilt binaries.
const PNPM_WORKSPACE_YAML = [
  'allowBuilds:',
  '  esbuild: false',
  '  sharp: false',
  '',
].join('\n');

// Nuxt does not run under Plug'n'Play, the default of Yarn 2+. Yarn 1 ignores this file.
const YARNRC_YML = 'nodeLinker: node-modules\n';

const main = defineCommand({
  meta: {
    name: 'create-shadcn-docs-nuxt',
    version: CLI_PKG.version,
    description: 'Scaffold a new shadcn-docs-nuxt documentation site.',
  },
  args: {
    dir: {
      type: 'positional',
      description: 'Target directory for the new project',
      required: false,
    },
    template: {
      type: 'string',
      alias: 't',
      description: 'Starter template to use (default | i18n)',
    },
    pm: {
      type: 'string',
      description: `Package manager to use (${VALID_PMS.join(' | ')})`,
    },
    install: {
      type: 'boolean',
      description: 'Install dependencies after scaffolding (default: true, use --no-install to skip)',
    },
    git: {
      type: 'boolean',
      description: 'Initialize a git repository (default: true, use --no-git to skip)',
    },
    force: {
      type: 'boolean',
      alias: 'f',
      default: false,
      description: 'Overwrite files in an existing non-empty directory',
    },
    yes: {
      type: 'boolean',
      alias: 'y',
      default: false,
      description: 'Skip interactive prompts and use defaults for omitted flags',
    },
  },
  async run({ args, rawArgs }) {
    validateArgs(rawArgs, args);

    const interactive = !args.yes && isInteractive();

    consola.start(`create-shadcn-docs-nuxt v${CLI_PKG.version}`);

    let dir = args.dir;
    if (!dir) {
      if (interactive) {
        const answer = await promptOrCancel('Where should we create your project?', {
          type: 'text',
          default: 'my-docs',
          placeholder: 'my-docs',
        });
        dir = answer.trim() || 'my-docs';
      } else {
        dir = 'my-docs';
      }
    }

    const targetDir = resolve(process.cwd(), dir);
    if (existsSync(targetDir) && !statSync(targetDir).isDirectory()) {
      fail(`"${dir}" already exists and is not a directory.`);
    }

    if (existsSync(targetDir) && readdirSync(targetDir).some(name => !IGNORED_ENTRIES.has(name)) && !args.force) {
      if (interactive) {
        const overwrite = await promptOrCancel(`Directory "${dir}" is not empty. Continue and overwrite matching files?`, {
          type: 'confirm',
          initial: false,
        });
        if (!overwrite) {
          consola.info('Cancelled.');
          process.exit(0);
        }
      } else {
        fail(`Directory "${dir}" is not empty. Pass --force to overwrite matching files.`);
      }
    }

    let template = args.template;
    if (!template) {
      template = interactive
        ? await promptOrCancel('Select a starter template:', {
            type: 'select',
            initial: 'default',
            options: [
              { value: 'default', label: 'default', hint: 'Single-locale documentation site' },
              { value: 'i18n', label: 'i18n', hint: 'Multi-locale docs (English + 简体中文, prefix_except_default)' },
            ],
          })
        : 'default';
    }

    if (!VALID_TEMPLATES.includes(template)) {
      fail(`Invalid template "${template}". Expected one of: ${VALID_TEMPLATES.join(', ')}.`);
    }

    const detectedPm = await detectDefaultPackageManager();
    let pm = args.pm;
    if (!pm) {
      pm = interactive
        ? await promptOrCancel('Which package manager do you want to use?', {
            type: 'select',
            initial: detectedPm,
            options: [...new Set([...COMMON_PMS, detectedPm])].map(name => ({ value: name, label: name })),
          })
        : detectedPm;
    }

    if (!VALID_PMS.includes(pm)) {
      fail(`Invalid package manager "${pm}". Expected one of: ${VALID_PMS.join(', ')}.`);
    }

    // A nested repository would hide the docs from the one that contains them.
    const insideGitRepo = args.git === undefined && isInsideGitRepo(targetDir);
    const shouldInitGit = args.git !== undefined || insideGitRepo
      ? Boolean(args.git)
      : interactive
        ? await promptOrCancel('Initialize a git repository?', {
            type: 'confirm',
            initial: true,
          })
        : true;

    // Inside another pnpm workspace the install belongs to that workspace, so leave it to the user.
    const pnpmWorkspace = pm === 'pnpm' ? findParentPnpmWorkspace(targetDir) : undefined;
    const shouldInstall = args.install !== undefined || pnpmWorkspace
      ? Boolean(args.install) && !pnpmWorkspace
      : interactive
        ? await promptOrCancel(`Install dependencies with ${pm}?`, {
            type: 'confirm',
            initial: true,
          })
        : true;

    const starterDir = join(STARTERS_DIR, template);

    if (!existsSync(starterDir)) {
      fail(`Starter directory not found: ${starterDir}`);
    }

    const projectName = toPackageName(basename(targetDir));
    const layerSpec = process.env.SHADCN_DOCS_LAYER_SPEC || DEFAULT_LAYER_SPEC;

    consola.info(`Scaffolding "${template}" starter in ${targetDir}...`);
    copyStarterDir(starterDir, targetDir, { projectName, layerSpec, pm });

    if (pm === 'pnpm' && !pnpmWorkspace && !existsSync(join(targetDir, 'pnpm-workspace.yaml'))) {
      writeFileSync(join(targetDir, 'pnpm-workspace.yaml'), PNPM_WORKSPACE_YAML, 'utf8');
    }
    if (pm === 'yarn' && !existsSync(join(targetDir, '.yarnrc.yml'))) {
      writeFileSync(join(targetDir, '.yarnrc.yml'), YARNRC_YML, 'utf8');
    }

    if (shouldInitGit && !existsSync(join(targetDir, '.git'))) {
      const gitResult = spawnSync('git', ['init'], { cwd: targetDir, stdio: 'ignore' });
      if (gitResult.status === 0) {
        consola.success('Initialized git repository.');
      } else {
        consola.warn('Could not initialize git repository (is git installed?).');
      }
    }

    let installed = false;
    if (shouldInstall) {
      consola.info(`Installing dependencies with ${pm}...`);
      try {
        await installDependencies({
          cwd: targetDir,
          packageManager: pm,
          corepack: false,
        });
        installed = true;
      } catch (error) {
        consola.error(error instanceof Error ? error.message : 'Dependency installation failed.');
        consola.info('Your project is ready. Fix the problem above, then run the install again.');
        process.exitCode = 1;
      }
    }

    if (pnpmWorkspace) {
      consola.info([
        `Found a pnpm workspace in ${pnpmWorkspace}. Before you install, check its pnpm-workspace.yaml:`,
        '- `packages` includes the new project',
        '- `allowBuilds` has `esbuild: false` and `sharp: false`',
      ].join('\n'));
    }

    const relDir = relative(process.cwd(), targetDir);
    const displayDir = relDir.startsWith('..') ? targetDir : relDir;
    const steps = [];
    if (displayDir && displayDir !== '.') {
      steps.push(`cd ${quotePath(displayDir)}`);
    }
    if (!installed) {
      steps.push(installDependenciesCommand(pm));
    }
    steps.push(runScriptCommand(pm, 'dev'));

    consola.box({
      title: 'Next steps',
      message: steps.join('\n'),
    });
  },
});

runMain(main);
