---
title: Modern Nuxt Documentation Theme
description: Documentation theme for Nuxt Content v3 built with shadcn-vue, reka-ui, Tailwind CSS v4, and OKLCH themes.
---

::hero
---
announcement:
  title: Introducing shadcn-docs-nuxt v2
  icon: lucide:sparkles
  to: /blog/introducing-v2
actions:
  - name: Get Started
    to: /getting-started/introduction
    rightIcon: lucide:arrow-right
  - name: Components
    variant: outline
    to: /components/prose/markdown
    leftIcon: lucide:box
  - name: GitHub
    variant: ghost
    to: https://github.com/ZTL-UwU/shadcn-docs-nuxt
    target: _blank
    leftIcon: simple-icons:github
---
#title
Build sharp documentation with Nuxt and shadcn-vue

#description
An open-source Nuxt Content v3 documentation layer styled with shadcn-vue and Reka UI. Ship fast docs with OKLCH themes, instant search, i18n, blog collections, dynamic OG images, and built-in MCP & `llms.txt` endpoints.
::

:code-button{code="npx create-shadcn-docs@latest my-docs" icon="lucide:terminal" width="380"}

::card-group{cols="3"}
  ::card{title="Nuxt Content v3" icon="lucide:database" to="/getting-started/writing/markdown"}
  Typed Zod v4 collections, native SQLite querying, `.navigation.yml` metadata, and canonical Docus-compatible MDC syntax.
  ::

  ::card{title="shadcn-vue & Reka UI" icon="lucide:layers" to="/components/docs/callout"}
  Built on current shadcn/ui primitives (reka-nova preset) with Tailwind CSS v4 and zero Nuxt UI dependency.
  ::

  ::card{title="OKLCH Runtime Themes" icon="lucide:palette" to="/api/themes"}
  Twelve official color presets and six border-radius options persisted in cookies and applied on `<html>` with zero FOUC.
  ::

  ::card{title="AI & MCP Ready" icon="lucide:bot" to="/api/integrations/ai-and-mcp"}
  Automatic `/mcp` tools, `/llms.txt`, `/llms-full.txt`, `/raw/*.md` markdown twins, OpenAPI discovery, and one-click AI prompts.
  ::

  ::card{title="First-Class i18n & Blog" icon="lucide:globe" to="/api/configuration/i18n"}
  Clean `prefix_except_default` URLs, 12 built-in UI locale dictionaries, and an optional `blog` collection with automatic cards.
  ::

  ::card{title="SEO & Takumi OG Images" icon="lucide:image" to="/api/configuration/og-images"}
  Schema.org JSON-LD, sitemap, robots, hreflang alternates, and zero-runtime Takumi v2 OG images out of the box.
  ::
::

::hero-alt
---
actions:
  - name: Read the Installation Guide
    to: /getting-started/installation
    rightIcon: lucide:arrow-right
  - name: Upgrade from v1
    variant: outline
    to: /getting-started/upgrade/v1-to-v2
mobileRight: bottom
---
#title
One line in `nuxt.config.ts`. Zero boilerplate CSS.

#description
Extend `shadcn-docs-nuxt` and start writing Markdown in `content/`. The layer injects Tailwind CSS v4, scans your content automatically, generates navigation and search indexes, and exposes typed `app.config.ts` options for every piece of chrome.

#right
::code-tree{defaultValue="nuxt.config.ts" title="my-docs" height="300"}
```ts [nuxt.config.ts]
export default defineNuxtConfig({
  extends: ['shadcn-docs-nuxt'],
  site: {
    name: 'My Docs',
    url: 'https://docs.example.com',
  },
});
```

```ts [app/app.config.ts]
export default defineAppConfig({
  header: {
    title: 'My Docs',
    nav: [
      { title: 'Guide', to: '/getting-started/introduction' },
      { title: 'Blog', to: '/blog' },
    ],
  },
  theme: {
    color: 'neutral',
    radius: 0.625,
  },
});
```

```md [content/01.getting-started/01.introduction.md]
---
title: Introduction
description: Welcome to My Docs.
---

::tip
Write Markdown with over 25 built-in MDC components.
::
```
::
::

::card-group{cols="2"}
  ::card{title="Upgrading from v1?" icon="lucide:arrow-up-circle" to="/getting-started/upgrade/v1-to-v2"}
  Follow the step-by-step migration guide covering Content v3 collections, top-level `app.config.ts` keys, component aliases, and OKLCH theming.
  ::

  ::card{title="Explore the Component Library" icon="lucide:blocks" to="/components/docs/callout"}
  Browse live previews, MDC source, and prop tables for callouts, tabs, code groups, code trees, file trees, steps, cards, and landing heroes.
  ::
::
