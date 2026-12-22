#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, join, relative, resolve } from 'node:path';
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
const NYPM_NAMES = packageManagers.map(pm => pm.name);
const VALID_PMS = [
  ...PREFERRED_PM_ORDER.filter(name => NYPM_NAMES.includes(name)),
  ...NYPM_NAMES.filter(name => !PREFERRED_PM_ORDER.includes(name)),
];
const DEFAULT_LAYER_SPEC = `^${CLI_PKG.version}`;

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

function copyStarterDir(srcDir, destDir, projectName, layerSpec) {
  mkdirSync(destDir, { recursive: true });
  const entries = readdirSync(srcDir, { withFileTypes: true });

  for (const entry of entries) {
    const srcPath = join(srcDir, entry.name);
    const destName = entry.name === 'gitignore' ? '.gitignore' : entry.name;
    const destPath = join(destDir, destName);

    if (entry.isDirectory()) {
      copyStarterDir(srcPath, destPath, projectName, layerSpec);
      continue;
    }

    if (entry.name === 'package.json') {
      const pkg = JSON.parse(readFileSync(srcPath, 'utf8'));
      pkg.name = projectName;
      pkg.dependencies = pkg.dependencies || {};
      pkg.dependencies['shadcn-docs-nuxt'] = layerSpec;
      writeFileSync(destPath, `${JSON.stringify(pkg, null, 2)}\n`, 'utf8');
      continue;
    }

    copyFileSync(srcPath, destPath);
  }
}

const PNPM_WORKSPACE_YAML = [
  'allowBuilds:',
  '  esbuild: false',
  '  sharp: true',
  '',
].join('\n');

const main = defineCommand({
  meta: {
    name: 'create-shadcn-docs',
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
  async run({ args }) {
    const interactive = !args.yes && isInteractive();

    consola.start(`create-shadcn-docs v${CLI_PKG.version}`);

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
      consola.error(`Invalid template "${template}". Expected one of: ${VALID_TEMPLATES.join(', ')}.`);
      process.exit(1);
    }

    const detectedPm = await detectDefaultPackageManager();
    let pm = args.pm;
    if (!pm) {
      pm = interactive
        ? await promptOrCancel('Which package manager do you want to use?', {
            type: 'select',
            initial: detectedPm,
            options: VALID_PMS.map(name => ({ value: name, label: name })),
          })
        : detectedPm;
    }

    if (!VALID_PMS.includes(pm)) {
      consola.error(`Invalid package manager "${pm}". Expected one of: ${VALID_PMS.join(', ')}.`);
      process.exit(1);
    }

    const shouldInitGit = args.git !== undefined
      ? args.git
      : interactive
        ? await promptOrCancel('Initialize a git repository?', {
            type: 'confirm',
            initial: true,
          })
        : true;

    const shouldInstall = args.install !== undefined
      ? args.install
      : interactive
        ? await promptOrCancel(`Install dependencies with ${pm}?`, {
            type: 'confirm',
            initial: true,
          })
        : true;

    const targetDir = resolve(process.cwd(), dir);
    const starterDir = join(STARTERS_DIR, template);

    if (!existsSync(starterDir)) {
      consola.error(`Starter directory not found: ${starterDir}`);
      process.exit(1);
    }

    if (existsSync(targetDir) && readdirSync(targetDir).length > 0 && !args.force) {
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
        consola.error(`Directory "${dir}" is not empty. Pass --force to overwrite.`);
        process.exit(1);
      }
    }

    const projectName = toPackageName(basename(targetDir));
    const layerSpec = process.env.SHADCN_DOCS_LAYER_SPEC || DEFAULT_LAYER_SPEC;

    consola.info(`Scaffolding "${template}" starter in ${targetDir}...`);
    copyStarterDir(starterDir, targetDir, projectName, layerSpec);

    if (pm === 'pnpm' && !existsSync(join(targetDir, 'pnpm-workspace.yaml'))) {
      writeFileSync(join(targetDir, 'pnpm-workspace.yaml'), PNPM_WORKSPACE_YAML, 'utf8');
    }

    if (shouldInitGit && !existsSync(join(targetDir, '.git'))) {
      const gitResult = spawnSync('git', ['init'], { cwd: targetDir, stdio: 'ignore' });
      if (gitResult.status === 0) {
        consola.success('Initialized git repository.');
      } else {
        consola.warn('Could not initialize git repository (is git installed?).');
      }
    }

    if (shouldInstall) {
      consola.info(`Installing dependencies with ${pm}...`);
      try {
        await installDependencies({
          cwd: targetDir,
          packageManager: pm,
          corepack: false,
        });
      } catch (error) {
        consola.error(error instanceof Error ? error.message : 'Dependency installation failed.');
        process.exit(1);
      }
    }

    const relDir = relative(process.cwd(), targetDir);
    const displayDir = relDir.startsWith('..') ? targetDir : relDir;
    const steps = [];
    if (displayDir && displayDir !== '.') {
      steps.push(`cd ${displayDir}`);
    }
    if (!shouldInstall) {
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
