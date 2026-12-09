export default defineAppConfig({
  docs: {
    locale: 'en',
    data: {},
  },

  seo: {
    titleTemplate: '%s - shadcn-docs',
    title: 'shadcn-docs',
    description: 'Beautifully designed Nuxt Content template built with shadcn-vue. Customizable. Compatible. Open Source.',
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

  theme: {
    customizable: true,
    color: 'zinc',
    radius: 0.5,
  },

  banner: {
    enable: false,
    showClose: true,
    content: 'Welcome to **shadcn-docs-nuxt**',
    to: 'https://github.com/ZTL-UwU/shadcn-docs-nuxt',
    target: '_blank',
    border: true,
  },

  header: {
    title: 'shadcn-docs',
    showTitle: true,
    border: false,
    logo: {
      light: '/logo.svg',
      dark: '/logo-dark.svg',
      alt: 'shadcn-docs',
      favicon: '/favicon.ico',
    },
    nav: [{
      title: 'Docs',
      links: [{
        title: 'Getting Started',
        to: '/getting-started/introduction',
        description: 'Start building your document with shadcn-docs-nuxt',
        icon: 'lucide:rocket',
      }, {
        title: 'Components',
        to: '/components/prose/markdown',
        description: 'Explore available UI components and usage examples.',
        icon: 'lucide:box',
      }, {
        title: 'API',
        to: '/api/configuration/shadcn-docs',
        description: 'Discover the configurations and exposed APIs.',
        target: '_self',
        icon: 'lucide:code',
      }],
    }, {
      title: 'Credits',
      links: [{
        title: 'shadcn-ui',
        to: 'https://ui.shadcn.com/',
        description: 'For the beautiful component design & docs design',
        target: '_blank',
      }, {
        title: 'shadcn-vue',
        to: 'https://www.shadcn-vue.com/',
        description: 'For the vue port of shadcn-ui & some docs component source',
        target: '_blank',
      }, {
        title: 'Docus',
        to: 'https://docus.dev/',
        description: 'For inspiration & some docs component source',
        target: '_blank',
      }, {
        title: 'Nuxt Content',
        to: 'https://content.nuxt.com/',
        description: 'Content made easy for Vue Developers',
        target: '_blank',
      }],
    }, {
      title: 'Blog',
      to: '/blog',
      target: '_self',
      showLinkIcon: false,
    }],
    links: [
      {
        icon: 'lucide:coffee',
        to: 'https://ko-fi.com/ztl_uwu',
        target: '_blank',
        label: 'Ko-fi',
      },
      {
        icon: 'simple-icons:github',
        to: 'https://github.com/ZTL-UwU/shadcn-docs-nuxt',
        target: '_blank',
        label: 'GitHub',
      },
    ],
  },

  navigation: {
    sub: 'aside',
    collapse: false,
    collapseLevel: 1,
    folderStyle: 'default',
  },

  github: {
    owner: 'ZTL-UwU',
    name: 'shadcn-docs-nuxt',
    url: 'https://github.com/ZTL-UwU/shadcn-docs-nuxt',
    branch: 'v2',
    rootDir: 'docs',
  },

  prose: {
    breadcrumb: true,
    backToTop: true,
    codeCopyToast: false,
  },

  footer: {
    border: true,
    credits: 'Made with ❤️ by [**Tony Zhang**](https://github.com/ZTL-UwU/)',
    links: [
      {
        icon: 'lucide:heart',
        title: 'Sponsor Me',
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

  toc: {
    enable: true,
    progressBar: true,
    title: 'On this page',
    bottom: {
      title: '',
      links: [
        {
          label: 'Star on GitHub',
          icon: 'lucide:star',
          to: 'https://github.com/ZTL-UwU/shadcn-docs-nuxt',
          target: '_blank',
        },
        {
          label: 'Create Issues',
          icon: 'lucide:circle-dot',
          to: 'https://github.com/ZTL-UwU/shadcn-docs-nuxt/issues',
          target: '_blank',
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

  search: {
    enable: true,
    fts: false,
    inAside: false,
    style: 'input',
  },
});
