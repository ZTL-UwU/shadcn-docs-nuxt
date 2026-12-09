export default defineAppConfig({
  seo: {
    titleTemplate: '%s - shadcn-docs Playground',
    title: 'shadcn-docs Playground',
    description: 'Single-locale consumer exercising every shadcn-docs-nuxt v2 chrome, navigation, and MDC component feature.',
    ogImage: {
      component: 'ShadcnDocs',
      colorMode: 'light',
    },
  },

  header: {
    title: 'Playground',
    showTitle: true,
    showTitleInMobile: false,
    border: true,
    logo: {
      light: '/logo.svg',
      dark: '/logo-dark.svg',
      alt: 'shadcn-docs Playground',
    },
    nav: [
      {
        title: 'Docs',
        links: [
          {
            title: 'Getting Started',
            description: 'Introduction, installation, and configuration basics.',
            to: '/getting-started/introduction',
            icon: 'lucide:rocket',
          },
          {
            title: 'Guides',
            description: 'Theming tokens, folder styles, and sidebar navigation.',
            to: '/guides/theming',
            icon: 'lucide:book-open',
          },
          {
            title: 'Reference',
            description: 'Frontmatter options, fullpage layout, and empty states.',
            to: '/reference/frontmatter',
            icon: 'lucide:file-code',
          },
        ],
      },
      {
        title: 'Kitchen Sink',
        links: [
          {
            title: 'Prose & Typography',
            description: 'Headings, tables, lists, links, images, and embeds.',
            to: '/kitchen-sink/prose',
            icon: 'lucide:type',
          },
          {
            title: 'Code & Containers',
            description: 'Code blocks, Shiki notations, groups, trees, and Mermaid.',
            to: '/kitchen-sink/code',
            icon: 'lucide:code-2',
          },
          {
            title: 'MDC Components',
            description: 'Callouts, tabs, steps, cards, accordions, and v1 aliases.',
            to: '/kitchen-sink/components',
            icon: 'lucide:blocks',
          },
          {
            title: 'Landing Sections',
            description: 'Hero and HeroAlt layouts with actions and slots.',
            to: '/kitchen-sink/landing',
            icon: 'lucide:layout-template',
          },
        ],
      },
      {
        title: 'Blog',
        to: '/blog',
        icon: 'lucide:newspaper',
      },
      {
        title: 'Changelog',
        to: '/changelog',
      },
    ],
    links: [
      {
        icon: 'lucide:flask-conical',
        to: '/kitchen-sink/components',
        target: '_self',
        label: 'Kitchen Sink',
      },
    ],
  },

  socials: {
    x: 'https://x.com/ZTL_UwU',
    discord: 'https://discord.gg/9P5HzAz8DT',
  },

  github: {
    owner: 'ZTL-UwU',
    name: 'shadcn-docs-nuxt',
    url: 'https://github.com/ZTL-UwU/shadcn-docs-nuxt',
    branch: 'v2',
    rootDir: 'playground',
  },

  banner: {
    enable: true,
    showClose: true,
    content: '**shadcn-docs-nuxt v2** — Explore the single-locale playground and kitchen-sink showcase.',
    to: '/kitchen-sink/components',
    target: '_self',
    border: true,
  },

  toc: {
    enable: true,
    progressBar: true,
    bottom: {
      title: 'Resources',
      links: [
        {
          icon: 'lucide:star',
          label: 'Star on GitHub',
          to: 'https://github.com/ZTL-UwU/shadcn-docs-nuxt',
          target: '_blank',
        },
        {
          icon: 'lucide:flask-conical',
          label: 'Kitchen Sink',
          to: '/kitchen-sink/components',
        },
        {
          icon: 'lucide:newspaper',
          label: 'Read the Blog',
          to: '/blog',
        },
      ],
      iconLinks: [
        {
          icon: 'simple-icons:github',
          to: 'https://github.com/ZTL-UwU/shadcn-docs-nuxt',
          target: '_blank',
          label: 'GitHub',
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
      disableInDev: false,
      disableInMobile: false,
      fallback: true,
      fallbackMessage: 'Carbon Ads fallback preview — support open-source docs by allowing ethical ads.',
      code: 'PLAYGROUND_FALLBACK',
      placement: 'shadcn-docs-playground',
      format: 'cover',
    },
  },

  footer: {
    border: true,
    credits: 'shadcn-docs-nuxt v2 Playground · Single-locale consumer example',
    links: [
      {
        title: 'Kitchen Sink',
        icon: 'lucide:blocks',
        to: '/kitchen-sink/components',
      },
      {
        title: 'Blog',
        icon: 'lucide:newspaper',
        to: '/blog',
      },
      {
        icon: 'simple-icons:github',
        to: 'https://github.com/ZTL-UwU/shadcn-docs-nuxt',
        target: '_blank',
      },
    ],
  },
});
