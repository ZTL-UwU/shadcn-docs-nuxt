---
title: Home
navigation: false
description: Beautifully designed Nuxt Content template built with shadcn-vue. Customizable. Compatible. Open Source.
seo:
  ogImage: /hero.png
---

::hero
---
announcement:
  title: 'shadcn-docs-nuxt v2'
  icon: 'lucide:rocket'
  to: /getting-started/upgrade/v2
actions:
  - name: Get Started
    to: /getting-started/introduction
  - name: GitHub
    variant: outline
    to: https://github.com/ZTL-UwU/shadcn-docs-nuxt
    leftIcon: 'lucide:github'
---

#title
Effortless and Beautiful :br Docs Template.

#description
Beautifully designed Nuxt Content template built with shadcn-vue. :br Customizable. Compatible. Open Source.

#default
:code-button{code="npx create-shadcn-docs-nuxt my-docs" icon="lucide:terminal"}
::

::showcase-docs-page
---
path: /getting-started/installation
description: How to install shadcn-docs-nuxt in your app.
toc:
  - id: create-a-project
    text: Create a project
  - id: write-a-page
    text: Write a page
---
  ::steps
  ### Create a project
  :pm-x{command="create-shadcn-docs-nuxt my-docs"}

  ### Write a page
  Add Markdown files to `content/` and use components right inside them.

  :::tip
  Every page shows up in the sidebar, search and `llms.txt` automatically.
  :::
  ::
::

::feature-grid{class="mt-16 md:mt-24"}
  :::feature-item{icon="lucide:file-text" title="Markdown, upgraded"}
  Callouts, tabs, steps, code groups, Mermaid and math, written as MDC in plain `.md` files.
  :::

  :::feature-item{icon="lucide:palette" title="Yours to theme"}
  Colors, radius and dark mode come from shadcn-vue tokens. Pick a theme in `app.config.ts`.
  :::

  :::feature-item{icon="lucide:sparkles" title="Ready for search and AI"}
  Full-text search, SEO and OG images, `llms.txt` and an MCP server, with no extra setup.
  :::
::
