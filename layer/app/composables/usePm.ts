import type { PackageManager } from '../types';

export interface PmCommand {
  pm: PackageManager;
  command: string;
}

const allPackageManagers: PackageManager[] = ['npm', 'pnpm', 'bun', 'yarn'];

const installCommands: Record<PackageManager, { all: string; add: string; dev: string }> = {
  npm: { all: 'npm install', add: 'npm install', dev: 'npm install -D' },
  pnpm: { all: 'pnpm install', add: 'pnpm add', dev: 'pnpm add -D' },
  bun: { all: 'bun install', add: 'bun add', dev: 'bun add -d' },
  yarn: { all: 'yarn install', add: 'yarn add', dev: 'yarn add -D' },
};

const executeCommands: Record<PackageManager, string> = {
  npm: 'npx',
  pnpm: 'pnpm dlx',
  bun: 'bunx',
  yarn: 'yarn dlx',
};

/**
 * Package manager command builders for `PmInstall`, `PmRun` and `PmX`.
 * The managers shown, and their order, come from `appConfig.prose.pm`.
 */
export function usePm() {
  const appConfig = useAppConfig();

  const packageManagers = computed<PackageManager[]>(() => {
    const configured = appConfig.prose?.pm?.filter(pm => allPackageManagers.includes(pm));
    return configured?.length ? configured : allPackageManagers;
  });

  function install(name?: string, saveDev = false): PmCommand[] {
    const target = name?.trim();
    return packageManagers.value.map((pm) => {
      const commands = installCommands[pm];
      if (!target) {
        return { pm, command: commands.all };
      }
      return { pm, command: `${saveDev ? commands.dev : commands.add} ${target}` };
    });
  }

  function run(script: string): PmCommand[] {
    const [name = '', ...args] = script.trim().split(/\s+/);
    const rest = args.join(' ');
    return packageManagers.value.map((pm) => {
      // npm forwards flags to the script only after `--`.
      const forwarded = rest && pm === 'npm' && rest.startsWith('-') ? `-- ${rest}` : rest;
      return { pm, command: [`${pm} run`, name, forwarded].filter(Boolean).join(' ') };
    });
  }

  function execute(command: string): PmCommand[] {
    return packageManagers.value.map(pm => ({ pm, command: `${executeCommands[pm]} ${command.trim()}` }));
  }

  return { packageManagers, install, run, execute };
}
