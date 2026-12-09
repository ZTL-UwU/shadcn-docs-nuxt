# P3 brief: docs site content + example configs

Read `.audit/v2-brief.md` first. Its owner decisions, REWRITE RULE, visual rule and conventions all apply here. This file only adds the P3 scope.

State: the layer (`layer/`) is feature-complete through P2: layout, navigation, TOC, search, every prose/MDC component, theme customizer, banner, Carbon Ads, Mermaid, blog and SEO. P2 was browser-validated. **P3 is about content and configuration.** Change layer code only to fix a real bug you hit while writing docs, and list every such change in your report.

## Sources of truth for the v2 API (read before writing about it)
- `layer/app/app.config.ts` (defaults) and `layer/app/types/index.d.ts` (the full app.config type, with JSDoc).
- `layer/content.config.ts` (frontmatter and page schema), `layer/nuxt.config.ts`, `layer/modules/*.ts` (module options such as `shadcnDocs.blog`).
- `layer/app/components/content/*.vue` (every MDC component and its props) and `layer/app/composables/*.ts`.
- `playground/content/**` (a working example of every component and navigation feature; the kitchen-sink pages show the exact MDC syntax that renders).
- `.audit/v2-plan.md` §3 (Nuxt UI → shadcn map), §4 / §4.1 (the Content v3 changes, which are also the upgrade-guide material) and §5 (theming).
- Docus 5.15.1 docs content, as a structural model: `/home/ztluwu/Dev/repos/shadcn-docs-nuxt/.audit/v2-ref/docus-5.15.1/`.

If a v1 page documents a feature v2 doesn't have, leave it out and list it in your report. Never document an API you haven't confirmed in the layer source.

## 1. Docs content: `docs/content/{en,zh-cn}`
Replace the current placeholder pages. Use the v1 tree (`git ls-tree -r --name-only main www/content`, the English root and `zhcn/`) **as an outline only**. Every page is written new for the v2 API (rewrite rule; the copy check covers markdown too).

Target structure (adjust if needed, but justify it):
- `index.md`: a real landing page using the landing components (Hero / HeroAlt, feature cards, a code snippet, CTA). It should look like a current shadcn-style product landing page, not a bullet list.
- `01.getting-started/`: introduction, installation (the `create-shadcn-docs` CLI plus manual `extends`), writing (markdown, pages and frontmatter, folders and `.navigation.yml`, a full-page example), deployment (static/SSR, Vercel, the sqlite note from §4.1 #27), and **upgrade/v1-to-v2**. The upgrade page is a thorough guide covering:
  - Content v2 → v3 (collections, `.navigation.yml` instead of `_dir.yml`, `queryCollection`, ProseCode → inline / ProsePre → block, `z` from zod);
  - the app.config key changes from v1's `shadcnDocs` to the Docus-style top-level keys, as a before/after table;
  - component renames plus v1 aliases;
  - i18n (`zhcn` → `zh-cn`, `prefix_except_default`);
  - Nuxt UI is not used, and shadcn-vue primitives are;
  - theme tokens moving to OKLCH with `data-theme`.
  Diff v1 `main:app.config.ts` and v1 `main:nuxt.config.ts` against the v2 types to build the tables.
- `02.components/`: zero-padded subfolders `01.prose/` (markdown, code blocks with every notation, images and embeds, mermaid, math/KaTeX) and `02.docs/` (one page per component: callout + note/tip/warning/caution, alert (v1 alias), badge, button-link, card, card-group, code-group, code-tree, code-collapse, field, field-group, file-tree, icon, kbd, playground, pm-install/pm-run/…, read-more, stack, steps, tabs, accordion, collapsible, color-mode-image, hero, hero-alt, team-card). Each page has a rendered preview, the MDC source, and a props table. These folders exceed 10 entries, so use zero-padded prefixes everywhere (§4.1 #18).
- `03.api/`: configuration (app.config reference, one section per top-level key; nuxt.config / module options; content collections and frontmatter reference; OG images; edit link; banner; i18n), integrations (Carbon Ads, KaTeX how-to with the consumer-installed packages and the exact nuxt.config, Umami, MCP / llms.txt / agent discovery, the blog collection), advanced (overriding components, data binding `$doc` / `appConfig.docs.data`, code snippets), themes (the customizer, the 12 presets, radius, writing your own `[data-theme]` tokens), and composables.
- `blog/`: a v2 announcement post plus an index intro, using the blog collection (check how the playground blog is wired).

zh-cn mirrors en page for page, with real Chinese prose (not machine-literal; keep code identical). Sidebar order must match the numeric prefixes. Set titles, descriptions, icons and badges via frontmatter and `.navigation.yml` (fields under the `navigation:` key; see §4.1).

## 2. Docs site config (`docs/`)
- `docs/app/app.config.ts`:
  - `seo` (title template, description, **`seo.schema`** for schema-org identity: organization or person, logo, sameAs);
  - `header` (logo light/dark images in `docs/public/`, title, **nav links**, **header links**);
  - `socials` (GitHub, etc.);
  - `github` (url/branch/rootDir so edit links point at `docs/content`);
  - `toc.bottom` links;
  - `footer`;
  - `search`;
  - the Carbon Ads config should mirror v1 `main:www/app.config.ts` values if v1 had them;
  - leave `banner` off unless v1 docs had one.
- Redirects `/zhcn/**` → `/zh-cn/**` (nitro `routeRules` or the layer's mechanism, whichever the layer already provides; check `layer/modules/` first).
- Umami: a client plugin in `docs/` only (env-driven website id, no-op when unset), not in the layer.
- Any extra modules the docs need (none expected).

## 3. Playground example config: `playground/app/app.config.ts`
Exercise the chrome that P2 validation found empty:
- header nav with a dropdown or children if supported, header links, socials, github;
- logo with light/dark images;
- an enabled **banner** (dismissible, with a link);
- `toc.carbonAds` with `fallback: true` (or whatever shows the fallback slot without a real Carbon code);
- `toc.bottom` links.

Replace the placeholder `playground/content/index.md` with a proper landing page that exercises hero/hero-alt and cards.

## 4. Lint check for ordering
Add a small script (`scripts/check-content-order.mjs` at the repo root, wired as a root `package.json` script and into `pnpm verify` if a verify script exists). It fails when a content folder holding 10 or more numbered entries uses non-zero-padded prefixes.

## Done when
- `pnpm verify` exits 0 (lint, typecheck, builds).
- `pnpm --filter docs generate` (or the equivalent `nuxt generate docs`) with `nitro.prerender.crawlLinks: true` and `failOnError: true` (set it in `docs/nuxt.config.ts`) completes with **0 broken links** and OG images generated.
- Every page renders without console errors in dev: spot-check at least 10 key pages in en and zh-cn yourself with a headless browser if you can. Use the Playwright install at `/tmp/validate-p2/node_modules/playwright` with `executablePath: '/home/ztluwu/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome'`.
- The copy check `git diff --stat -M50% -C50% --find-copies-harder main...HEAD` flags nothing except `LICENSE => layer/LICENSE`.
- `node scripts/check-content-order.mjs` passes.
- Commits are small and logical. Report as described in `v2-brief.md`, and add: the page inventory (en/zh-cn counts per section), v1 features you didn't document and why, and any layer changes.
