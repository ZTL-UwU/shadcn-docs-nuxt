export default defineAppConfig({
  docs: {
    locale: 'en',
    data: {
      projectName: 'shadcn-docs-nuxt',
      version: '2.0',
      framework: 'Nuxt 4',
    },
  },

  seo: {
    titleTemplate: '%s - shadcn-docs-nuxt',
    title: 'shadcn-docs-nuxt',
    description: 'Documentation theme for Nuxt Content v3 built with shadcn-vue, reka-ui, Tailwind CSS v4, and OKLCH themes.',
    ogImage: {
      component: 'ShadcnDocs',
      colorMode: 'light',
    },
    schema: {
      type: 'SoftwareApplication',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Web',
      price: 0,
      priceCurrency: 'USD',
      sameAs: [
        'https://github.com/ZTL-UwU/shadcn-docs-nuxt',
        'https://x.com/ZTL_UwU',
        'https://bsky.app/profile/ztl-uwu.bsky.social',
        'https://discord.gg/9P5HzAz8DT',
      ],
      organization: {
        name: 'shadcn-docs-nuxt',
        url: 'https://shadcn-docs-nuxt.vercel.app',
        logo: 'https://shadcn-docs-nuxt.vercel.app/logo.svg',
        sameAs: [
          'https://github.com/ZTL-UwU/shadcn-docs-nuxt',
          'https://x.com/ZTL_UwU',
          'https://discord.gg/9P5HzAz8DT',
        ],
      },
    },
  },

  header: {
    title: 'shadcn-docs-nuxt',
    showTitle: true,
    showTitleInMobile: false,
    border: true,
    logo: {
      light: '/logo.svg',
      dark: '/logo-dark.svg',
      alt: 'shadcn-docs-nuxt',
      favicon: '/favicon.svg',
    },
    nav: [
      {
        title: 'Docs',
        links: [
          {
            title: 'Getting Started',
            description: 'Install, write markdown, deploy, and upgrade from v1.',
            to: '/getting-started/introduction',
            icon: 'lucide:rocket',
          },
          {
            title: 'Components',
            description: 'Prose elements, code containers, and MDC UI components.',
            to: '/components/prose/markdown',
            icon: 'lucide:box',
          },
          {
            title: 'API & Config',
            description: 'App config, Nuxt config, integrations, themes, and composables.',
            to: '/api/configuration/app-config',
            icon: 'lucide:code',
          },
        ],
      },
      {
        title: 'Blog',
        to: '/blog',
      },
      {
        title: 'Credits',
        links: [
          {
            title: 'shadcn/ui',
            description: 'Design system, tokens, and component philosophy.',
            to: 'https://ui.shadcn.com/',
            target: '_blank',
          },
          {
            title: 'shadcn-vue',
            description: 'Vue port of shadcn/ui powered by Reka UI.',
            to: 'https://www.shadcn-vue.com/',
            target: '_blank',
          },
          {
            title: 'Docus',
            description: 'Architectural inspiration and canonical MDC conventions.',
            to: 'https://docus.dev/',
            target: '_blank',
          },
          {
            title: 'Nuxt Content',
            description: 'Git-based CMS with collections and SQLite querying.',
            to: 'https://content.nuxt.com/',
            target: '_blank',
          },
        ],
      },
    ],
    links: [
      {
        icon: 'lucide:coffee',
        to: 'https://ko-fi.com/ztl_uwu',
        target: '_blank',
        label: 'Sponsor on Ko-fi',
      },
    ],
  },

  socials: {
    github: 'https://github.com/ZTL-UwU/shadcn-docs-nuxt',
    x: 'https://x.com/ZTL_UwU',
    bluesky: 'https://bsky.app/profile/ztl-uwu.bsky.social',
    discord: 'https://discord.gg/9P5HzAz8DT',
  },

  github: {
    owner: 'ZTL-UwU',
    name: 'shadcn-docs-nuxt',
    url: 'https://github.com/ZTL-UwU/shadcn-docs-nuxt',
    branch: 'v2',
    rootDir: 'docs',
  },

  search: {
    enable: true,
    fts: false,
    inAside: false,
    style: 'input',
  },

  theme: {
    customizable: true,
    color: 'neutral',
    radius: 0.625,
  },

  banner: {
    enable: false,
    showClose: true,
    content: '',
    to: '',
    target: '_blank',
    border: true,
  },

  toc: {
    enable: true,
    progressBar: true,
    bottom: {
      title: 'Community',
      links: [
        {
          icon: 'lucide:star',
          label: 'Star on GitHub',
          to: 'https://github.com/ZTL-UwU/shadcn-docs-nuxt',
          target: '_blank',
        },
        {
          icon: 'lucide:circle-dot',
          label: 'Report an Issue',
          to: 'https://github.com/ZTL-UwU/shadcn-docs-nuxt/issues',
          target: '_blank',
        },
        {
          icon: 'lucide:arrow-up-circle',
          label: 'v1 → v2 Upgrade Guide',
          to: '/getting-started/upgrade/v1-to-v2',
        },
      ],
      iconLinks: [
        {
          icon: 'lucide:coffee',
          to: 'https://ko-fi.com/ztl_uwu',
          target: '_blank',
          label: 'Ko-fi',
        },
        {
          icon: 'simple-icons:x',
          to: 'https://x.com/ZTL_UwU',
          target: '_blank',
          label: 'X',
        },
        {
          icon: 'simple-icons:bluesky',
          to: 'https://bsky.app/profile/ztl-uwu.bsky.social',
          target: '_blank',
          label: 'Bluesky',
        },
        {
          icon: 'simple-icons:discord',
          to: 'https://discord.gg/9P5HzAz8DT',
          target: '_blank',
          label: 'Discord',
        },
      ],
    },
    carbonAds: {
      enable: true,
      disableInDev: true,
      disableInMobile: false,
      fallback: false,
      fallbackMessage: 'Please support us by disabling your ad blocker.',
      code: 'CW7ITKJN',
      placement: 'shadcn-docs-nuxtvercelapp',
      format: 'cover',
    },
  },

  footer: {
    border: true,
    credits: 'MIT Licensed · Built with [shadcn-docs-nuxt](https://github.com/ZTL-UwU/shadcn-docs-nuxt)',
    links: [
      {
        title: 'Sponsor',
        icon: 'lucide:heart',
        to: 'https://ko-fi.com/ztl_uwu',
        target: '_blank',
      },
      {
        icon: 'simple-icons:x',
        to: 'https://x.com/ZTL_UwU',
        target: '_blank',
      },
      {
        icon: 'simple-icons:bluesky',
        to: 'https://bsky.app/profile/ztl-uwu.bsky.social',
        target: '_blank',
      },
      {
        icon: 'simple-icons:discord',
        to: 'https://discord.gg/9P5HzAz8DT',
        target: '_blank',
      },
      {
        icon: 'simple-icons:github',
        to: 'https://github.com/ZTL-UwU/shadcn-docs-nuxt',
        target: '_blank',
      },
    ],
  },
});
