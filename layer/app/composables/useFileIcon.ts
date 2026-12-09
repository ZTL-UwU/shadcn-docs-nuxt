/**
 * Extensions and languages with a known `vscode-icons` file icon. Unknown
 * names fall back to a generic icon instead of requesting an icon that does
 * not exist.
 */
const builtinIcons: Record<string, string> = {
  astro: 'vscode-icons:file-type-astro',
  c: 'vscode-icons:file-type-c',
  cpp: 'vscode-icons:file-type-cpp',
  dockerfile: 'vscode-icons:file-type-docker',
  go: 'vscode-icons:file-type-go',
  graphql: 'vscode-icons:file-type-graphql',
  gql: 'vscode-icons:file-type-graphql',
  java: 'vscode-icons:file-type-java',
  kt: 'vscode-icons:file-type-kotlin',
  less: 'vscode-icons:file-type-less',
  markdown: 'vscode-icons:file-type-markdown',
  mdx: 'vscode-icons:file-type-mdx',
  php: 'vscode-icons:file-type-php',
  ps1: 'vscode-icons:file-type-powershell',
  prisma: 'vscode-icons:file-type-prisma',
  python: 'vscode-icons:file-type-python',
  rb: 'vscode-icons:file-type-ruby',
  rs: 'vscode-icons:file-type-rust',
  rust: 'vscode-icons:file-type-rust',
  sass: 'vscode-icons:file-type-sass',
  scss: 'vscode-icons:file-type-scss',
  sql: 'vscode-icons:file-type-sql',
  svelte: 'vscode-icons:file-type-svelte',
  svg: 'vscode-icons:file-type-svg',
  swift: 'vscode-icons:file-type-swift',
  toml: 'vscode-icons:file-type-toml',
  txt: 'vscode-icons:file-type-text',
  text: 'vscode-icons:file-type-text',
  typescript: 'vscode-icons:file-type-typescript',
  javascript: 'vscode-icons:file-type-js',
  xml: 'vscode-icons:file-type-xml',
  zsh: 'lucide:terminal',
  console: 'lucide:terminal',
  powershell: 'lucide:terminal',
  diff: 'lucide:file-diff',
};

export const DEFAULT_FILE_ICON = 'lucide:file';
export const DEFAULT_CODE_ICON = 'lucide:file-code';

/**
 * Resolves the icon for a code block or file tree entry from its filename
 * and language. Lookup order: full path, base name, extension, language,
 * using `appConfig.prose.codeIcon` first and the built-in map second.
 */
export function useFileIcon() {
  const appConfig = useAppConfig();

  function lookup(key: string | undefined): string | undefined {
    if (!key) {
      return undefined;
    }
    const lower = key.toLowerCase();
    return appConfig.prose?.codeIcon?.[key]
      ?? appConfig.prose?.codeIcon?.[lower]
      ?? builtinIcons[lower];
  }

  function resolveIcon(filename?: string | null, language?: string | null): string | undefined {
    const name = filename?.trim();
    if (name) {
      const base = name.split('/').pop() || name;
      const extension = base.includes('.') ? base.split('.').pop() : undefined;
      const fromName = lookup(name) ?? lookup(base) ?? lookup(extension);
      if (fromName) {
        return fromName;
      }
    }
    return lookup(language ?? undefined);
  }

  /** The icon for a file, with a generic fallback. */
  function getFileIcon(filename?: string | null, language?: string | null): string {
    return resolveIcon(filename, language) ?? (language ? DEFAULT_CODE_ICON : DEFAULT_FILE_ICON);
  }

  return { resolveIcon, getFileIcon };
}
