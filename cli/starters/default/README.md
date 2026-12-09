# My Docs

Documentation site powered by [shadcn-docs-nuxt](https://shadcn-docs-nuxt.vercel.app/).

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

- Landing page: `content/index.md`
- Documentation pages: `content/01.getting-started/`
- Theme and navigation settings: `app/app.config.ts`
