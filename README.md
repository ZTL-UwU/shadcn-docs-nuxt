# shadcn-docs-nuxt

> Effortless documentation theme for Nuxt 4, powered by Nuxt Content v3, shadcn-vue, Reka UI, and Tailwind CSS v4.

[![Docs](https://img.shields.io/badge/docs-shadcn--docs--nuxt-18181b?style=flat-square)](https://shadcn-docs-nuxt.vercel.app/)
[![License](https://img.shields.io/badge/license-MIT-18181b?style=flat-square)](./LICENSE)

## Features

- **Nuxt 4 & Nuxt Content v3** — Collection-based content architecture with native SQLite support and zero boilerplate.
- **shadcn-vue (reka-nova preset) & Tailwind CSS v4** — Crisp primitives, light/dark modes, and 12 runtime-customizable OKLCH themes with zero FOUC.
- **Rich MDC components** — Callouts, tabs, code groups, code trees, file trees, steps, cards, accordions, package-manager tabs, lazy Mermaid diagrams, and click-to-load playgrounds.
- **Full-text search** — Instant `⌘K` search powered by MiniSearch (CJK-friendly) with optional SQLite FTS5 mode and built-in theme commands.
- **Optional i18n & Blog** — Single-locale by default, or multi-locale with `prefix_except_default` routing plus 12 built-in UI locales, and an optional first-class blog collection.
- **SEO & AI discovery built in** — Sitemap, robots, schema.org, Takumi OG images, `/llms.txt`, `/raw/*.md`, OpenAPI discovery, and MCP tools.

## Quick start

Scaffold a new project with the official starter CLI:

```bash
npx create-shadcn-docs-nuxt my-docs
cd my-docs
npm run dev
```

Use `--template i18n` for a multilingual starter (`en` + `zh-cn`):

```bash
npx create-shadcn-docs-nuxt my-docs --template i18n
```

See the full [documentation](https://shadcn-docs-nuxt.vercel.app/) and the [v1 → v2 upgrade guide](https://shadcn-docs-nuxt.vercel.app/getting-started/upgrade/v2).

## Workspace layout

| Directory | Package | Description |
| --- | --- | --- |
| [`layer/`](./layer) | [`shadcn-docs-nuxt`](./layer/README.md) | The Nuxt layer published to npm |
| [`cli/`](./cli) | [`create-shadcn-docs-nuxt`](./cli/README.md) | Interactive project scaffolder with `default` and `i18n` starters |
| [`docs/`](./docs) | private | Official documentation site (`en` + `zh-cn`) |
| [`playground/`](./playground) | private | Single-locale consumer and component kitchen sink |

## Contributing

Requires Node.js `>=22.22.3` and pnpm `12+`.

```bash
pnpm install
pnpm dev:prepare
pnpm dev              # run the docs site
pnpm playground:dev   # run the single-locale playground
pnpm verify           # prepare, lint, check content order & locales, typecheck, and build
```

Maintainers: see [RELEASING.md](./.github/RELEASING.md) for how to publish a new version.

## License

[MIT](./LICENSE)
