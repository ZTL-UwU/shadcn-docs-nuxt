# shadcn-docs-nuxt

Documentation Nuxt 4 layer built on **Nuxt Content v3**, **shadcn-vue**, **Reka UI**, and **Tailwind CSS v4**.

- Documentation: [shadcn-docs-nuxt.vercel.app](https://shadcn-docs-nuxt.vercel.app/)
- Repository: [github.com/ZTL-UwU/shadcn-docs-nuxt](https://github.com/ZTL-UwU/shadcn-docs-nuxt)

## Quick start

Create a new project with the starter CLI:

```bash
npx create-shadcn-docs my-docs
```

Or extend the layer in an existing Nuxt 4 app:

```bash
pnpm add shadcn-docs-nuxt
```

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  extends: ['shadcn-docs-nuxt'],
  site: {
    name: 'My Docs',
    url: 'https://docs.example.com',
  },
  compatibilityDate: '2026-12-01',
});
```

No Tailwind CSS setup is required — the layer automatically injects Tailwind CSS v4, shadcn-vue OKLCH theme tokens, and `@source` paths for your `content/` and `app/` directories.

## Highlights

- **Single-locale or i18n** — Works out of the box with `content/`, or configure `i18n` (`prefix_except_default`) with 12 built-in UI locales.
- **MDC components** — Callouts, tabs, code groups, code trees, file trees, steps, cards, accordions, package-manager tabs, lazy Mermaid diagrams, and playgrounds.
- **Optional Blog** — Add a `content/blog/` folder for an automatic blog index, post layout, excerpts, tags, and authors.
- **SEO & AI ready** — Takumi OG images (`zeroRuntime`), sitemap, robots, schema.org, `/llms.txt`, `/raw/*.md`, and `/mcp`.

## Requirements

- Node.js `>=22.22.3`
- Nuxt `^4.6.1`

## License

[MIT](./LICENSE)
