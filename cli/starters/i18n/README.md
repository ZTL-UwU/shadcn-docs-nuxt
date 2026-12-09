# My Docs (i18n)

Multi-locale documentation site powered by [shadcn-docs-nuxt](https://shadcn-docs-nuxt.vercel.app/).

Configured with `prefix_except_default` routing:
- English (default): `/` and `/getting-started/introduction`
- 简体中文: `/zh-cn` and `/zh-cn/getting-started/introduction`

## Commands

```bash
# Start development server
pnpm dev

# Build for production
pnpm build

# Generate a static site
pnpm generate

# Preview production build
pnpm preview
```

## Before you deploy

The starter ships with placeholders. Replace them with your own values:

- `site.url` in `nuxt.config.ts` (`https://example.com`): used for canonical links, the sitemap and OG image URLs.
- `your-org/your-docs` in `app/app.config.ts` (`socials`, `github`, header links): used for social links and "Edit this page".

## Editing content

- English content: `content/en/`
- Chinese content: `content/zh-cn/`
- Theme and navigation settings: `app/app.config.ts`
