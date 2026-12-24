---
title: Playground
description: Single-locale consumer exercising shadcn-docs-nuxt v2 chrome, navigation, theming, blog, and MDC components.
---

::hero
---
announcement:
  title: Explore the v2 Kitchen Sink
  icon: lucide:sparkles
  to: /kitchen-sink/components
actions:
  - name: Get Started
    to: /getting-started/introduction
    rightIcon: lucide:arrow-right
  - name: Kitchen Sink
    variant: outline
    to: /kitchen-sink/components
    leftIcon: lucide:blocks
  - name: GitHub
    variant: ghost
    to: https://github.com/ZTL-UwU/shadcn-docs-nuxt
    target: _blank
    leftIcon: simple-icons:github
---
#title
Single-locale docs, ready to inspect

#description
This playground extends `shadcn-docs-nuxt` without `@nuxtjs/i18n`, exercising the banner, header dropdown navigation, theme customizer, TOC actions, Carbon Ads fallback, blog collection, and every MDC component.
::

::card-group{cols="3"}
  ::card{title="Prose & Typography" icon="lucide:type" to="/kitchen-sink/prose"}
  Headings, inline code tones, tables, blockquotes, zoomable images, and CJK text rendering.
  ::

  ::card{title="Code & Mermaid" icon="lucide:code-2" to="/kitchen-sink/code"}
  Shiki notations, diff highlights, line numbers, code groups, code trees, and lazy Mermaid diagrams.
  ::

  ::card{title="MDC Components" icon="lucide:blocks" to="/kitchen-sink/components"}
  Callouts, tabs, steps, accordions, cards, file trees, badges, keyboard shortcuts, and v1 aliases.
  ::

  ::card{title="Navigation & Folder Styles" icon="lucide:list-tree" to="/guides/navigation/folder-styles"}
  Tree, group, and default sidebar styles, collapse persistence, breadcrumbs, and badges.
  ::

  ::card{title="Frontmatter & Layouts" icon="lucide:layout-panel-left" to="/reference/frontmatter"}
  Page badges, authors, fullpage mode, minimal mode, and empty-page fallbacks.
  ::

  ::card{title="Blog Collection" icon="lucide:newspaper" to="/blog"}
  Auto-generated index cards, excerpts, UTC dates, tags, authors, and post navigation.
  ::
::

::hero-alt
---
actions:
  - name: Inspect Landing Components
    to: /kitchen-sink/landing
    rightIcon: lucide:arrow-right
  - name: View Changelog
    variant: outline
    to: /changelog
mobileRight: bottom
---
#title
Zero-config single-locale setup

#description
Drop markdown files into `content/`, configure `app/app.config.ts`, and inherit the full shadcn-vue reka-nova design system with OKLCH themes and automatic SEO.

#right
```ts [nuxt.config.ts]
export default defineNuxtConfig({
  extends: ['shadcn-docs-nuxt'],
  site: {
    name: 'My Docs',
    url: 'https://docs.example.com',
  },
});
```
::
