#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, join, relative, resolve } from 'node:path';
import process from 'node:process';
import { defineCommand, runMain } from 'citty';
import { consola } from 'consola';

const CLI_ROOT = resolve(import.meta.dirname, '..');
const STARTERS_DIR = join(CLI_ROOT, 'starters');
const CLI_PKG = JSON.parse(readFileSync(join(CLI_ROOT, 'package.json'), 'utf8'));

const VALID_TEMPLATES = ['default', 'i18n'];
const VALID_PMS = ['pnpm', 'npm', 'yarn', 'bun'];
const DEFAULT_LAYER_SPEC = `^${CLI_PKG.version}`;

function isInteractive() {
  return Boolean(process.stdin.isTTY && process.stdout.isTTY && !process.env.CI);
}

function detectPackageManager() {
  const ua = process.env.npm_config_user_agent || '';
  if (ua.startsWith('pnpm/')) {
    return 'pnpm';
  }
  if (ua.startsWith('yarn/')) {
    return 'yarn';
  }
  if (ua.startsWith('bun/')) {
    return 'bun';
  }
  if (ua.startsWith('npm/')) {
    return 'npm';
  }
  return 'pnpm';
}

function toPackageName(dirName) {
  return dirName
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, '-')
    .replace(/^[._-]+|[._-]+$/g, '') || 'my-docs';
}

function hasFlag(names) {
  return process.argv.some(arg => names.some(name => arg === name || arg.startsWith(`${name}=`)));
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

function formatRunCommand(pm, script) {
  if (pm === 'npm') {
    return `npm run ${script}`;
  }
  return `${pm} ${script}`;
}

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
      description: 'Package manager to use (pnpm | npm | yarn | bun)',
    },
    install: {
      type: 'boolean',
      default: true,
      description: 'Install dependencies after scaffolding (use --no-install to skip)',
    },
    git: {
      type: 'boolean',
      default: true,
      description: 'Initialize a git repository (use --no-git to skip)',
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
        const answer = await consola.prompt('Where should we create your project?', {
          type: 'text',
          default: 'my-docs',
          placeholder: 'my-docs',
        });
        if (typeof answer !== 'string') {
          consola.info('Cancelled.');
          process.exit(0);
        }
        dir = answer.trim() || 'my-docs';
      } else {
        dir = 'my-docs';
      }
    }

    let template = args.template;
    if (!template) {
      if (interactive) {
        const answer = await consola.prompt('Select a starter template:', {
          type: 'select',
          initial: 'default',
          options: [
            { value: 'default', label: 'default', hint: 'Single-locale documentation site' },
            { value: 'i18n', label: 'i18n', hint: 'Multi-locale docs (English + 简体中文, prefix_except_default)' },
          ],
        });
        if (typeof answer !== 'string') {
          consola.info('Cancelled.');
          process.exit(0);
        }
        template = answer;
      } else {
        template = 'default';
      }
    }

    if (!VALID_TEMPLATES.includes(template)) {
      consola.error(`Invalid template "${template}". Expected one of: ${VALID_TEMPLATES.join(', ')}.`);
      process.exit(1);
    }

    const detectedPm = detectPackageManager();
    let pm = args.pm;
    if (!pm) {
      if (interactive) {
        const answer = await consola.prompt('Which package manager do you want to use?', {
          type: 'select',
          initial: detectedPm,
          options: VALID_PMS.map(name => ({ value: name, label: name })),
        });
        if (typeof answer !== 'string') {
          consola.info('Cancelled.');
          process.exit(0);
        }
        pm = answer;
      } else {
        pm = detectedPm;
      }
    }

    if (!VALID_PMS.includes(pm)) {
      consola.error(`Invalid package manager "${pm}". Expected one of: ${VALID_PMS.join(', ')}.`);
      process.exit(1);
    }

    let shouldInitGit = args.git;
    if (interactive && !hasFlag(['--git', '--no-git'])) {
      const answer = await consola.prompt('Initialize a git repository?', {
        type: 'confirm',
        initial: true,
      });
      if (typeof answer !== 'boolean') {
        consola.info('Cancelled.');
        process.exit(0);
      }
      shouldInitGit = answer;
    }

    let shouldInstall = args.install;
    if (interactive && !hasFlag(['--install', '--no-install'])) {
      const answer = await consola.prompt(`Install dependencies with ${pm}?`, {
        type: 'confirm',
        initial: true,
      });
      if (typeof answer !== 'boolean') {
        consola.info('Cancelled.');
        process.exit(0);
      }
      shouldInstall = answer;
    }

    const targetDir = resolve(process.cwd(), dir);
    const starterDir = join(STARTERS_DIR, template);

    if (!existsSync(starterDir)) {
      consola.error(`Starter directory not found: ${starterDir}`);
      process.exit(1);
    }

    if (existsSync(targetDir) && readdirSync(targetDir).length > 0 && !args.force) {
      if (interactive) {
        const overwrite = await consola.prompt(`Directory "${dir}" is not empty. Continue and overwrite matching files?`, {
          type: 'confirm',
          initial: false,
        });
        if (overwrite !== true) {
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
      const installResult = spawnSync(pm, ['install'], {
        cwd: targetDir,
        stdio: 'inherit',
        shell: process.platform === 'win32',
      });
      if (installResult.status !== 0) {
        consola.error(`Dependency installation failed with exit code ${installResult.status ?? 1}.`);
        process.exit(installResult.status ?? 1);
      }
    }

    const relDir = relative(process.cwd(), targetDir);
    const displayDir = relDir.startsWith('..') ? targetDir : relDir;
    const steps = [];
    if (displayDir && displayDir !== '.') {
      steps.push(`cd ${displayDir}`);
    }
    if (!shouldInstall) {
      steps.push(`${pm} install`);
    }
    steps.push(formatRunCommand(pm, 'dev'));

    consola.box({
      title: 'Next steps',
      message: steps.join('\n'),
    });
  },
});

runMain(main);
