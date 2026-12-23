# My Docs

Documentation site powered by [shadcn-docs-nuxt](https://shadcn-docs-nuxt.vercel.app/).

## Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Generate a static site
npm run generate

# Preview production build
npm run preview

# Check types
npm run typecheck
```

## Before you deploy

The starter ships with placeholders. Replace them with your own values:

- `site.url` in `nuxt.config.ts` (`https://example.com`): used for canonical links, the sitemap and OG image URLs.
- `your-org/your-docs` in `app/app.config.ts` (`socials`, `github`, `footer.links`): used for social links and "Edit this page".

## Editing content

- Landing page: `content/index.md`
- Documentation pages: `content/01.getting-started/`
- Theme and navigation settings: `app/app.config.ts`
