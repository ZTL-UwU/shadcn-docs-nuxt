import type { PackageManager, SeoOgImageConfig, SeoSchemaConfig, ThemeColor } from './types';

export default defineAppConfig({
  docs: {
    locale: 'en',
    colorMode: '' as '' | 'light' | 'dark',
    shortcuts: {
      toggleColorMode: 'd',
    },
    loadingIndicator: true,
    data: {} as Record<string, unknown>,
  },

  // `undefined` values are filled in by `modules/config.ts` (site name, package.json, git).
  // An empty string here would take precedence over them.
  seo: {
    titleTemplate: undefined as string | undefined,
    title: undefined as string | undefined,
    description: undefined as string | undefined,
    ogImage: {
      component: 'ShadcnDocs',
      colorMode: 'light',
    } as SeoOgImageConfig,
    schema: undefined as SeoSchemaConfig | undefined,
  },

  header: {
    title: undefined as string | undefined,
    showTitle: true,
    showTitleInMobile: false,
    border: true,
    logo: {
      light: '',
      dark: '',
      alt: '',
      class: '',
      display: 'logo' as 'logo' | 'wordmark',
      wordmark: {
        light: '',
        dark: '',
      },
      favicon: '/favicon.ico',
      brandAssetsUrl: '',
    },
    nav: [],
    links: [],
  },

  navigation: {
    sub: undefined as 'header' | 'aside' | undefined,
    headerAlign: 'start' as 'start' | 'center' | 'end',
    collapse: false,
    collapseLevel: 1,
    folderStyle: 'default' as 'default' | 'tree' | 'group',
  },

  socials: {} as Record<string, string>,

  toc: {
    enable: true,
    title: '',
    progressBar: true,
    bottom: {
      title: '',
      links: [],
      iconLinks: [],
    },
    carbonAds: {
      enable: false,
      disableInDev: true,
      disableInMobile: false,
      fallback: false,
      fallbackMessage: '',
      code: '',
      placement: '',
      format: 'cover' as 'cover' | 'responsive',
    },
  },

  github: {
    owner: undefined as string | undefined,
    name: undefined as string | undefined,
    url: undefined as string | undefined,
    branch: undefined as string | undefined,
    rootDir: '',
  },

  search: {
    enable: true,
    fts: false,
    inAside: false,
    style: 'input' as 'input' | 'button',
  },

  theme: {
    customizable: true,
    color: 'neutral' as ThemeColor,
    radius: 0.625,
  },

  banner: {
    enable: false,
    showClose: true,
    content: '' as string | Record<string, string>,
    to: '',
    target: '_blank',
    border: true,
  },

  blog: {
    title: '',
    description: '',
    toc: true,
    prevNext: true,
  },

  footer: {
    border: true,
    credits: '',
    links: [],
  },

  prose: {
    breadcrumb: true,
    imageZoom: true,
    codeCopyToast: false,
    // Unset shows all of them. Nuxt concatenates arrays, so a default list could not be shortened.
    pm: undefined as PackageManager[] | undefined,
    codeIcon: {
      'package.json': 'vscode-icons:file-type-node',
      'tsconfig.json': 'vscode-icons:file-type-tsconfig',
      '.npmrc': 'vscode-icons:file-type-npm',
      '.editorconfig': 'vscode-icons:file-type-editorconfig',
      '.eslintrc': 'vscode-icons:file-type-eslint',
      '.eslintrc.cjs': 'vscode-icons:file-type-eslint',
      '.eslintignore': 'vscode-icons:file-type-eslint',
      'eslint.config.js': 'vscode-icons:file-type-eslint',
      'eslint.config.mjs': 'vscode-icons:file-type-eslint',
      'eslint.config.cjs': 'vscode-icons:file-type-eslint',
      '.gitignore': 'vscode-icons:file-type-git',
      'yarn.lock': 'vscode-icons:file-type-yarn',
      '.env': 'vscode-icons:file-type-dotenv',
      '.env.example': 'vscode-icons:file-type-dotenv',
      '.vscode/settings.json': 'vscode-icons:file-type-vscode',
      'nuxt': 'vscode-icons:file-type-nuxt',
      '.nuxtrc': 'vscode-icons:file-type-nuxt',
      '.nuxtignore': 'vscode-icons:file-type-nuxt',
      'nuxt.config.js': 'vscode-icons:file-type-nuxt',
      'nuxt.config.ts': 'vscode-icons:file-type-nuxt',
      'nuxt.schema.ts': 'vscode-icons:file-type-nuxt',
      'tailwind.config.js': 'vscode-icons:file-type-tailwind',
      'tailwind.config.ts': 'vscode-icons:file-type-tailwind',
      'vue': 'vscode-icons:file-type-vue',
      'ts': 'vscode-icons:file-type-typescript',
      'tsx': 'vscode-icons:file-type-typescript',
      'mjs': 'vscode-icons:file-type-js',
      'cjs': 'vscode-icons:file-type-js',
      'js': 'vscode-icons:file-type-js',
      'jsx': 'vscode-icons:file-type-js',
      'md': 'vscode-icons:file-type-markdown',
      'mdc': 'vscode-icons:file-type-markdown',
      'py': 'vscode-icons:file-type-python',
      'npm': 'vscode-icons:file-type-npm',
      'pnpm': 'vscode-icons:file-type-pnpm',
      'npx': 'vscode-icons:file-type-npm',
      'yarn': 'vscode-icons:file-type-yarn',
      'bun': 'vscode-icons:file-type-bun',
      'yml': 'vscode-icons:file-type-yaml',
      'yaml': 'vscode-icons:file-type-yaml',
      'json': 'vscode-icons:file-type-json',
      'css': 'vscode-icons:file-type-css',
      'html': 'vscode-icons:file-type-html',
      'terminal': 'lucide:terminal',
      'bash': 'lucide:terminal',
      'sh': 'lucide:terminal',
      'shell': 'lucide:terminal',
    },
  },
});
