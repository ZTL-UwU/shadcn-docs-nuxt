---
title: LLMs & MCP
icon: lucide:bot
description: Make your docs readable by AI tools.
badges:
  - value: 2.0.0
---

shadcn-docs-nuxt serves your docs in formats that AI tools and agents can read. Everything below works out of the box.

## Endpoints

| Path | What it serves |
| --- | --- |
| `/llms.txt` | An index of every page, for LLMs. ([nuxt-llms](https://github.com/nuxt-content/nuxt-llms)) |
| `/llms-full.txt` | The content of every page in one file. |
| `/raw/<path>.md` | The Markdown source of a page. Pages also link to it with `<link rel="alternate">`. |
| `/mcp` | A [Model Context Protocol](https://modelcontextprotocol.io/) server. |
| `/.well-known/mcp/server-card.json` | A card that lets MCP clients discover the server. |
| `/openapi.json` | The routes above, described for agents. |

The site also gets a `sitemap.xml`, a `robots.txt` and [schema.org](/api/configuration/shadcn-docs#seo) data.

## MCP Server

The MCP server has two tools:

- `list-pages`: lists the pages, with their title, description and path, in every language (or a specific `locale`).
- `get-page`: returns the Markdown of one page from its path, e.g. `/getting-started/installation`.

To use it, add the server URL to your MCP client:

```json [mcp.json]
{
  "mcpServers": {
    "my-docs": {
      "url": "https://your-site.com/mcp"
    }
  }
}
```

Set `mcp.enabled` to `false` in `nuxt.config.ts` to turn the server off.

```ts [nuxt.config.ts]
export default defineNuxtConfig({
  mcp: {
    enabled: false,
  },
});
```

## Page Actions

Every docs page has a **Copy page** button next to its title. It copies the page as Markdown. Its menu can also copy the Markdown link, open the Markdown, ask ChatGPT or Claude about the page, and copy the MCP server URL.
