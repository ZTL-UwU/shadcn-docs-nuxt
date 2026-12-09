export default defineAppConfig({
  seo: {
    titleTemplate: '%s - My Docs',
    title: 'My Docs',
    description: 'Multi-locale documentation site built with shadcn-docs-nuxt.',
  },

  header: {
    title: 'My Docs',
    showTitle: true,
    showTitleInMobile: false,
    logo: {
      light: '/logo.svg',
      dark: '/logo-dark.svg',
      alt: 'My Docs',
      favicon: '/favicon.svg',
    },
    nav: [
      {
        title: 'Docs',
        to: '/getting-started/introduction',
      },
      {
        title: 'Configuration',
        to: '/getting-started/configuration',
      },
    ],
  },

  socials: {
    github: 'https://github.com/your-org/your-docs',
  },

  github: {
    owner: 'your-org',
    name: 'your-docs',
    url: 'https://github.com/your-org/your-docs',
    branch: 'main',
  },

  footer: {
    credits: 'Built with [shadcn-docs-nuxt](https://shadcn-docs-nuxt.vercel.app/).',
    links: [
      {
        icon: 'simple-icons:github',
        to: 'https://github.com/your-org/your-docs',
        target: '_blank',
      },
    ],
  },
});
