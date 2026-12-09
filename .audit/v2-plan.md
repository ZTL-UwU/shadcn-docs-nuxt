# shadcn-docs-nuxt v2 — migration plan

Modeled on **Docus v5.15.1**. shadcn-vue + reka-ui replace Nuxt UI everywhere. Started fresh from `main` (b40f17d).
The plan merges two independent drafts: Claude (Opus 5.5) and Gemini 4 Neon (Antigravity). The drafts are kept in the session scratchpad as `claude-plan.md` and `neon-plan.md`. Neon's draft has the per-file detail (§1.2 file map, §3 component tables, §4.3 query table) and stays the reference for implementers. **Exception:** where Neon §3.4 or §4.5 says "Keep & Migrate" or "Migrate existing", the rewrite rule below replaces it.

## Rewrite rule (owner, 2026-12-08)

**v2 is written from the ground up. Implementers must not get v2 by editing or copy-pasting v1 code.**

- **v1 is a spec, not a source.** main's components, composables and pages, plus the older attempts (Oct 5 worktree, Aug cursor branch), tell you *what* v2 must do: features, props, edge cases, config options, MDC syntax to alias. They don't supply *how*. Read them to list behaviour, then close them and write a new file against the v2 design (Content v3, shadcn-vue preset aaKeeG, Docus structure, Tailwind v4 tokens).
- **Re-derive APIs.** Component props, slots and names follow Docus and Nuxt UI conventions first, with v1 kept only where there is no Docus equivalent. Don't carry over v1 prop names just because the old file had them; the v1 aliases (§4.1 #24) cover compatibility.
- **Allowed sources, by layer:**
  - *shadcn-vue primitives* (`app/components/ui/*`): generated fresh with the shadcn-vue CLI (preset aaKeeG). Never copied from main's `components/ui`.
  - *Docus non-UI code* (`modules/`, `utils/`, `server/`, `content.config.ts`, i18n wiring): may follow Docus closely, because staying close to Docus is what lets us port upstream fixes. Each file is still re-typed and adapted (`prefix_except_default`, shadcnDocs naming, no Nuxt UI), not vendored blindly.
  - *Docus UI code*: structure and component split only; markup is written new for shadcn-vue.
- **Design follows the new shadcn style, not v1.** Every UI and docs element (layout chrome, navigation, TOC, search, page header, and all prose and MDC components) is designed to match current shadcn/ui with the reka-nova preset. That means its spacing, radii, typography, borders, muted surfaces and focus/hover states, built on the generated primitives. Matching v1's look is a non-goal. The visual references are ui.shadcn.com and the shadcn-vue blocks.
  - *Everything shadcn-docs-specific* (theme customizer, banner, Carbon Ads, Mermaid, FileTree, CodeTree, Pm*, Hero, TeamCard, Stack, search, navigation, TOC…): written new.
- **Docs content is rewritten too.** The en and zh-cn pages are re-authored for the v2 API (new config keys, Docus MDC names, v3 features), using the v1 pages for structure and coverage. Mechanical conversion only covers metadata (`_dir.yml` → `.navigation.yml`, folder moves). The codemod and aliases are for *users'* upgrades, not a shortcut for our own docs.
- **Enforced in review.** Each phase's review runs `git diff --stat -M50% -C50% --find-copies-harder main...v2`. Any v2 file the diff reports as a copy or rename of a main file (≥50% similar) is sent back unless the reviewer accepts a stated reason. Shared lockfiles, LICENSE, images and static assets are exempt.


**Exception: docs content (owner, 2026-12-09).** The owner rejected the re-authored P3 docs as badly written. `docs/content/{en,zh-cn}` is instead v1's `www/content` (en root plus `zhcn/`) restored and **edited in place to match v2**, keeping v1's wording wherever it is still true. New v2-only pages are written in the same voice. The copy check exempts renames from `www/content/` and `www/public/` into `docs/`. The layer and all code are still under the rewrite rule.

## 0. Decisions (owner, 2026-12-08)

| Topic | Decision |
|---|---|
| Base | Fresh from main. Older worktrees and branches are reference only. |
| Repo layout | **`layer/` (npm `shadcn-docs-nuxt`) + `docs/` (site) + `playground/`** pnpm workspace, as in the Docus repo |
| i18n URLs | **`prefix_except_default`** (diverges from Docus, which forces `prefix`). English stays at `/…`, Chinese at `/zh-cn/…`. Locale code `zhcn` becomes `zh-cn`, with a `/zhcn/**` redirect to `/zh-cn/**` |
| Docs content | en + zh-cn only (drop fr, it, km content) |
| Layer UI strings | **Keep all 12 UI locale files** (`layer/i18n/locales/*.json`) |
| app.config | **Docus top-level keys** (`seo`, `header`, `navigation`, `socials`, `toc`, `github`, `search`) plus siblings `theme`, `banner`, `footer`, `prose` |
| MDC syntax | **Docus names are canonical**, plus **thin v1 aliases** (`::alert`, `::div{label}` in tabs, `srcLight/srcDark`) that print a dev-only deprecation warning |
| Blog | **First-class optional `blog` / `blog_<locale>` collection**: auto index, post layout, date, authors, tags |
| shadcn style | **Preset `aaKeeG`**: reka-nova style, Inter, neutral base, lucide icons |
| Visual design | **UI and docs elements match the new shadcn style** (reka-nova preset, current ui.shadcn.com look). They do **not** need to look like v1: v1 defines behaviour, not appearance |
| Math | KaTeX stays **consumer-installed** (remark-math / rehype-katex documented, not bundled) |
| Analytics | Umami **moves out of the layer** into `docs/` only |
| Starter CLI | **Yes**: `create-shadcn-docs` with single-locale and i18n starters |
| AI | MCP, llms.txt, agent discovery, robots, sitemap, schema-org: yes. AI assistant chat: **no** (and so no `ai`, `@ai-sdk/*`, `@comark/vue`) |
| Renderer | Content v3 / MDC (Docus uses Comark only for the assistant) |
| Content fork | `@ztl-uwu/nuxt-content` patches nothing critical, so upstream Content v3 behaviour is fine |
| Extras kept | Theme customizer, banner, Carbon Ads, Mermaid, blog |
| Breaking changes | Allowed |

Defaults chosen without asking (change any of them if needed):
- OG images: rebuild the `ShadcnDocs` grid design from scratch for Takumi v2 as the default, and add Docus-style `Docs` and `Landing` variants.
- Search: Fuse.js over `queryCollectionSearchSections` by default (works for CJK), with `search.fts: true` opting into SQLite FTS5.
- Mobile drawers: shadcn `Sheet` rather than vaul `Drawer`.

## 1. Target layout

```
/                         private workspace root: eslint, taze, CI, pnpm-workspace (layer, docs, playground, cli)
layer/                    npm `shadcn-docs-nuxt`  (≙ docus package root)
  nuxt.config.ts          modules + content/mdc/icon/og/robots/sitemap defaults
  content.config.ts       landing[_loc], docs[_loc], blog[_loc] collections; zod schema for all frontmatter
  index.d.ts              NuxtConfig augmentation (`shadcnDocs` module options)
  components.json         shadcn-vue CLI config (preset aaKeeG, app/components/ui, Ui prefix)
  modules/config.ts       site/git/seo/llms/mcp/agent-discovery derivation + i18n registerModule (prefix_except_default!)
  modules/routing.ts      landing template, blog routes, useShadcnDocsI18n auto-import
  modules/css.ts          #build/shadcn-docs.css: tailwind + tw-animate-css + base/themes + absolute @source
  utils/{git,locale,meta,pages}.ts
  shared/types/shadcn-docs.d.ts
  server/{mcp/tools,routes/openapi.json.get.ts,api/__sitemap__,plugins/agent-discovery.ts,utils/content.ts}
  i18n/locales/*.json     12 UI dictionaries (from i18n/i18n.config.ts + Docus keys)
  app/{app.vue,error.vue,app.config.ts}
  app/layouts/{default,docs,blog}.vue
  app/pages/[[lang]]/[...slug].vue, app/templates/landing.vue, blog index/post
  app/components/{ui,app,docs,content,blog,OgImage}/
  app/composables/, app/utils/{navigation,ogImage,mdcSlots}.ts, app/lib/{utils,themes}.ts
docs/                     site: extends ../layer, content/{en,zh-cn}, app.config.ts, umami plugin, redirects
playground/               single-locale consumer without i18n + kitchen-sink page for every component
cli/                      create-shadcn-docs (+ .starters/{default,i18n})
```

Layer imports must never use `@/` or `~/`, because in a consumer those resolve to the consumer's app, not the layer. This is a latent v1 bug. Use relative imports or a `#shadcn-docs` alias.

## 2. Dependencies (target, checked on npm 2026-12-08)

- **Upgrade:** nuxt 4.7.1 · @nuxt/content 3.17.0 (replaces `@ztl-uwu/nuxt-content`) · @nuxtjs/mdc 0.23.x · shadcn-nuxt 2.9.0 · reka-ui 2.12.0 · tailwindcss and @tailwindcss/vite 4.3.5 · nuxt-og-image 7.3.1 with @takumi-rs/core 2.22.1 · @nuxt/fonts 1.2.2 (og-image 7 needs it) · @nuxtjs/i18n 10.8.0 · @nuxt/icon 2.6.5 · @nuxt/image 2.2.x · @nuxtjs/color-mode 4.2.0 · @vueuse/* 15.1.0 · mermaid 12.4.1 (loaded with a dynamic import)
- **Add:** @nuxtjs/mcp-toolkit 0.24.6 · nuxt-llms 0.3.2 · nuxt-agent-discovery 0.9.0 (Docus pins 0.8.3; check the API diff) · @nuxtjs/robots 7.1 · @nuxtjs/sitemap 9.3 · nuxt-schema-org 7.1.3 · tw-animate-css 1.4.0 · vue-sonner 2.0.9 · fuse.js 7.5.0 · zod 4 · defu · pathe · scule · exsolve · pkg-types · git-url-parse ^16.1 · h3 **^1.15** (not 2.x) · @iconify-json/simple-icons
- **Remove:** @ztl-uwu/nuxt-content · tailwindcss-animate · minisearch · old shadcn `ui/toast` · @nuxt/scripts only if Carbon Ads no longer needs it
- **Move:** @nuxt/kit, @vueuse/core, @vueuse/nuxt go to `dependencies`; typescript goes to `devDependencies`
- **Peers and engines:** `nuxt ^4.6.1`, `better-sqlite3 12.x || 13.x` (optional; native sqlite connector on Node ≥22.5), `node >=22.22.3`
- **Zod:** Content 3.17 depends on zod 3 internally, while mcp-toolkit and og-image use zod 4. Importing `z` from `@nuxt/content` is **deprecated (3.7)**, so `content.config.ts` imports `z` from `zod` (v4, through Standard Schema; fall back to `zod/v3` if needed) and `property()` from `@nuxt/content`. See §4.1 #28.

## 3. Nuxt UI → shadcn-vue

The full table is in Neon §3. Summary:
- **Direct:** UButton→Button (+ `AppButton` with `to`/`icon`), USeparator→Separator (with a label slot), UPopover, UDropdownMenu, UContextMenu (add), UFieldGroup→ButtonGroup (add), UNavigationMenu→a plain tab strip, UDrawer→Sheet, UApp→TooltipProvider + Sonner, `useToast`→vue-sonner, `defineShortcuts`→`useShortcuts` (vueuse), `useContentSearch`→`useState`.
- **Small custom components:** UHeader, UFooter, UMain, UContainer, UPage, UPageAside, UPageBody, UPageHeader, UPageLinks, UPageAnchors, UError, UColorModeButton, UColorModeImage (CSS-only, so no SSR flash). Header, sub-nav and banner offsets come from CSS variables (`--header-height`, `--banner-height`) rather than v1's hard-coded `top-[102px]`.
- **Hard:**
  1. `AppSearch`: CommandDialog with `ignore-filter`, Fuse over search sections, highlighting without `v-html`, theme commands, ⌘K.
  2. `DocsNavigation`: tree with `navigation.sub` header/aside modes, folderStyle default/tree/group, collapse persistence, navBadges.
  3. `DocsToc`: robust scrollspy that re-binds on route change.
  4. `ProsePre`, `Tabs`, `CodeGroup`, `CodeTree`: a shared `mdcSlots.ts` extractor for MDC 0.23 slots (autoUnwrap). Inline code becomes `ProseCode` and fenced blocks become `ProsePre`.
- **Prose and MDC set (Docus canonical):** Callout + Note/Tip/Warning/Caution, Tabs + TabsItem, CodeGroup, CodeTree, CodeCollapse, Steps, Card/CardGroup, Accordion/AccordionItem, Badge, Kbd, Field/FieldGroup, Collapsible, Icon. Shadcn-docs extras: Stack, FileTree, Pm*, Playground, ReadMore, ButtonLink, Hero/HeroAlt, TeamCard(Group), ColorModeImage, Mermaid. v1 aliases: Alert, `::div{label}` inside tabs, ColorModeImage `srcLight/srcDark`.

## 4. Content v2 → v3

- Collections follow the Docus logic, **adapted for `prefix_except_default`**: the default locale's collections get prefix `/` (or `/docs`), and the other locales get `/<code>`. `modules/config.ts` must not force `strategy: 'prefix'`. `getLocaleRedirect`, the `[[lang]]` page and `useShadcnDocsI18n` must handle a missing prefix for the default locale.
- Rename `_dir.yml` → `.navigation.yml`, and replace `navigation.redirect` with an explicit redirect via `useSubNavigation` and the first child page.
- API replacements (full table in Neon §4.3): `useContent()` → `queryCollection().path().first()`; navigation → `queryCollectionNavigation(col, fields)`; prev/next → `queryCollectionItemSurroundings`; toc → `page.body.toc`; `_path`/`_file` → `path`/`stem`; `body.children` → `body.value` (minimark); `<ContentSlot>` → `<slot mdc-unwrap="p">`; `<NuxtLinkLocale>` → `AppLink`.
### 4.1 Content v3 checklist (from the migration guide and the v3.0.0–3.17.0 changelog, checked against main)

Sources: content.nuxt.com/docs/getting-started/migration, CHANGELOG.md (3.0.0–3.16.2) and the v3.17.0 release notes. The count after each item is how often main uses the thing today.

**Rendering and components**
1. **Rename ProseCode → ProsePre and ProseCodeInline → ProseCode.** MDC now maps single backticks to `ProseCode` and fenced blocks to `ProsePre`. Move main's `ProseCode.vue` block logic into `ProsePre.vue` and rename `ProseCodeInline.vue` to `ProseCode.vue`. Also update the direct references in `Field.vue` and `pages/[...slug].vue` (3). The `inGroup`, `inTree` and `inStack` props that `TabsInner`, `CodeTreeInner` and `Stack` inject through `<component :is="slot">` now land on `ProsePre`. New `ProsePre` props: `code`, `language`, `filename`, `highlights`, `meta`. A `]` in a filename must be escaped as `\\]`.
2. **Replace `<ContentSlot :use unwrap>` (22) with `<slot mdc-unwrap="p">`.** `MDCSlot` is also gone. `remark-mdc` auto-unwrap is on by default since alpha.7.
3. **`components/content/*` is no longer registered globally.** Markdown inside `<ContentRenderer>` still resolves these components, but runtime `<MDC :value>` and `resolveComponent` don't. main renders runtime MDC strings in `PmInstall`, `PmRun`, `PmX`, `Banner` and `Footer` (5), and the Pm* strings contain `::code-group`. **Fix:** register `layer/app/components/content` with `global: true`, or render the Pm* components directly without MDC strings (preferred, and Neon §4.5 already suggests it).
4. **`ContentDoc`, `ContentList`, `ContentNavigation` and `ContentQuery` are removed**, so use only `<ContentRenderer>`. main uses none of them. `ContentRenderer` gains `prose`, `unwrap`, `components` and `excerpt` props, and its `empty` slot renders when the body is empty, which replaces main's `body.children.length` check.
5. **`useContentHead` is removed.** Use `useSeoMeta` with the `seo` field built into page collections, which defaults to the page title and description.
6. **Data binding is unchanged.** `{{ $doc.x }}` still works, and `<ContentRenderer :data>` adds variables. This **corrects Neon §4.4**, which said to change it to `{{ x }}`. The data-binding docs page only needs to mention `:data` and the `$doc` defaults.
7. **Shiki `[!code ++/--/focus/highlight/error/warning]` works out of the box.** `@nuxtjs/mdc` loads `@shikijs/transformers` notation transformers itself (`runtime/highlighter/shiki.js`), so the "verify transformers" risk is closed.

**Queries and APIs**
8. **`useContent()` (10) is removed.** `document-driven` mode (1) is gone too: write the catch-all page yourself, which the Docus page already does.
9. **`searchContent` (1) and `experimental.search.indexed` are replaced** by `queryCollectionSearchSections` (with `minHeading`/`maxHeading` since 3.10, `extraFields` since 3.4 and typed since 3.15) or `useSearchCollection` (FTS5, 3.14). 3.16.2 fixed word boundaries between blocks in the index.
10. **`useContentHelpers()` (3) is removed.** Use `findPageHeadline`, `findPageBreadcrumb`, `findPageChildren` and `findPageSiblings` from `@nuxt/content/utils` (3.6–3.8).
11. **`NavItem` (8) becomes `ContentNavigationItem`**, imported from `@nuxt/content`.
12. **`_`-prefixed fields are removed or renamed.** `_path` (24) → `path`, `_id` (4) → `id`, `_file` (3) → `stem` + `extension`. Neither `_draft` nor `_partial` exists any more.
13. **Navigation fields are no longer set in module config.** main's `content.navigation.fields` list (icon, navBadges, navTruncate, badges, toc, sidebar, collapse, editLink, prevNext, breadcrumb, fullpage) moves to `queryCollectionNavigation(col, extraFields)`, or into a page's `navigation:` object. Every extra field **must be declared in the collection schema**.
14. **Undeclared frontmatter goes into `page.meta`.** Fields not in the schema are only reachable as `page.meta.x` and can't be queried or ordered. main's content uses `icon` (100), `badges` (52), `prevNext`, `fullpage`, `authors` and `aside` (4 each), `toc` and `navBadges` (2 each). **All of them go into `createDocsSchema()`.**
15. **`queryCollectionItemSurroundings` replaces `findSurround`.** 3.17 fixed the surround window dropping the previous item.

**Files and directories**
16. **Rename `_dir.yml` → `.navigation.yml` and restructure it.** Directory-level fields now go **under a `navigation:` key**. main's 22 `_dir.yml` files (en + zhcn) use a top-level `icon:` and a dotted `navigation.redirect:` key, which v3 no longer treats specially, so the redirect gets lost. Converted form: `title` at the top level, and `navigation: { icon, … }`. Redirects become our own route or middleware logic (first child page). 3.17 keeps an explicit `navigation.title` in `.navigation` files.
17. **Collection sources must include the `.navigation.yml` files.** Use `**`, not `**/*.md`. Dot files aren't ignored by default. To exclude other dot files: `exclude: ['**/.!(navigation.yml)']`. `.DS_Store` is ignored since 3.7.
18. **Ordering is alphabetical, not numeric.** `10.x` sorts before `2.x`. No main folder has 10 or more numbered entries today, but the Docus-style component folder will. **Zero-pad prefixes (`01.`) in any folder that can reach 10 or more entries**, and add a lint check in P3.
19. **Excerpts (`<!--more-->`) need an `excerpt` field in the schema.** This matters for blog index cards.
20. **Dates are cast to `YYYY-MM-DD` strings (3.11), and `formatDate` uses UTC (3.16).** The blog `date` field should use the `date` type, and its display must not depend on the time zone.

**Config (`nuxt.config` → `content.*`)**
21. `content.highlight` → `content.build.markdown.highlight` (`theme` and `langs`; `preload` → `langs`). The docs site's `highlight.langs: ['mdc','mermaid','tsx']` moves the same way.
22. Table-of-contents depth → `content.build.markdown.toc: { depth, searchDepth }` (default 2/2). Set `depth: 3` if the TOC should show h3, as main does today.
23. Heading anchor links → `content.renderer.anchorLinks` (default h2–h4).
24. Aliasing components (for example our v1 aliases) → `content.renderer.alias` or `mdc.components.map` (renderer aliases since 3.11). This could replace thin alias wrapper `.vue` files for pure renames such as `alert` → `callout`.
25. `contentHeading: false` disables pulling the title and description from the first h1 and p (3.6, fixed in 3.12).
26. `content.llms` (3.16.1) controls the nuxt-llms integration, and `/raw/*.md` markdown is generated automatically (3.11). Check for a clash with nuxt-agent-discovery's raw routes. Docus runs both, so follow its config.
27. `experimental.sqliteConnector: 'native'` (Node ≥22.5) as in Docus. There is also a `bun` connector (3.15). On Vercel the database lives in `/tmp`. Statically generated sites load the database as **WASM SQLite in the browser** for client-side navigation, which costs bundle and first-navigation time. Measure this in P3.

**Schema and validators (corrects both drafts)**
28. **Importing `z` from `@nuxt/content` is deprecated (3.7).** So is calling `.editor()` directly on a field. Both drafts, and Docus itself, still use the deprecated form. v2 should do `import { z } from 'zod'` plus `property(z.string()).editor(…)` from `@nuxt/content`, since 3.7 adopted Standard Schema. Because the layer already needs zod 4 for mcp-toolkit and og-image, **use zod 4 in `content.config.ts`**. If Content's zod-3 internals cause trouble, fall back to `zod/v3`, and confirm this in P1.
29. **Component prop types can flow into the schema (3.7).** This is optional and worth trying for `Callout` and `Card` props so Studio and the editor understand them.

**i18n**
30. **Per-locale collections plus `prefix_except_default`.** The default locale's collection uses prefix `/`. There is no built-in fallback. main's `useI18nDocs` filtered one mixed navigation tree by path prefix, whereas v2 queries `docs_<locale>` directly. **Decided (2026-12-08): no fallback.** A page missing from a locale returns 404, as in Docus.

## 5. Theming

- shadcn v4 OKLCH tokens with `@theme inline`. Twelve color presets go in `themes.css`, keyed on `[data-theme]` on `<html>`.
- The customizer writes `data-theme` and `--radius` through `useHead({ htmlAttrs })` and a cookie. This gives SSR with no flash, and portals inherit the theme. It also fixes the non-reactive `isDark` in v1 `useThemes.ts`.
- Consumers no longer write CSS: `modules/css.ts` emits absolute `@source` paths, so `docs/tailwind.config.js` and `tailwind.css` disappear.

## 6. Phases

| # | Phase | Owner (proposed) | Done when |
|---|---|---|---|
| P0 | Branch `v2` from main; workspace scaffold (`layer`, `docs`, `playground`, `cli` stubs); deps; eslint/CI; shadcn-vue init with preset aaKeeG | Claude | `pnpm i` has no peer conflicts; `pnpm dev:prepare && pnpm -F playground build` on a hello page |
| P1 | Core layer: modules/{config,routing,css}, utils, content.config (+ blog), app.config defaults, i18n JSON (12 UI locales), composables skeleton, layouts/page/landing skeleton, ui primitives (+ context-menu, sonner, kbd, button-group) | Neon (Antigravity `gemini-4-neon`) | typecheck green; playground renders a markdown page with tokens in light and dark; docs boots in en and zh-cn with `prefix_except_default` |
| P2A | Shell: header, sub-nav, mobile sheet, footer, error, DocsNavigation, DocsToc, page header + links (copy md, open in ChatGPT/Claude, MCP), breadcrumb, surround, edit links, AppSearch | Claude | dev smoke at desktop and mobile widths; EN and 中文 search; ⌘K and `d`; scrollspy |
| P2B | Prose and MDC components + `mdcSlots.ts` + v1 aliases with deprecation warnings | Claude | playground kitchen-sink renders every component with no hydration warnings |
| P2C | Server: MCP tools, llms, agent-discovery, openapi, sitemap, robots, schema-org, useSeo, OG (Takumi v2) | Neon | after build, `curl` of `/robots.txt`, `/sitemap.xml`, `/llms.txt`, `/llms-full.txt`, `/openapi.json`, `/raw/…md`, `/.well-known/mcp/server-card.json` and `POST /mcp tools/list` all return 200 |
| P2D | Extras: theme customizer, banner, Carbon Ads, lazy Mermaid, blog index/post/layout | Claude | theme survives an SSR reload with no flash and applies inside dialogs; mermaid ships as an async chunk; blog lists posts in both locales |
| P3 | Docs site content: new `docs/content/{en,zh-cn}` tree (drop fr/it/km), `.navigation.yml` metadata, **every page re-authored for the v2 API** using the v1 pages as an outline (rewrite rule), **v1→v2 upgrade guide**, KaTeX how-to, redirects (`/zhcn/**`), Umami in docs | Neon (Antigravity `gemini-4-neon`), Claude orchestrator reviews | `nuxt generate docs` with `crawlLinks` and `failOnError: true`: 0 broken links, OG images generated |
| P4 | `create-shadcn-docs` CLI + starters; `npm pack` of the layer tested in a temp consumer (pnpm isolated and hoisted); README; pkg.pr.new; `2.0.0-beta.0` | Neon (Antigravity `gemini-4-neon`) | a fresh `npx create-shadcn-docs` app builds; CI green |

P2A–P2D run in parallel after P1. Each track owns a disjoint set of files (Neon §6), and each runs in its own worktree and merges into `v2`. P3 can start during P2 for pages whose component APIs are already settled. Every phase's review includes the copy check from the rewrite rule.

### 6.1 Manual browser validation (Muse Ember 1.1 Free; Tinsel Alpha Free was deprecated)

From P1 on, **a phase is done only after a browser validation pass**, on top of its "Done when" checks.

- **Who:** a delegate running `opencode/muse-ember-1.1-free` (OpenCode provider, `role: test`). It validates and reports. It does **not** edit product code: findings go back to that phase's implementer, who reproduces each one before fixing it. Re-validation is a fresh validator delegate given the previous findings.
- **Browser:** Playwright with headless Chromium, both already on this machine (`/usr/bin/playwright`, browsers in `~/.cache/ms-playwright`). Throwaway driver scripts go in the scratchpad, never in the repo.
- **Target:** the implementer's worktree, after `pnpm -F docs build && pnpm -F docs preview` (or `-F playground`). The brief names the worktree path, the port and the commit SHA.
- **Matrix for every pass:** desktop 1440px and mobile 390px × light and dark × en (`/…`) and zh-cn (`/zh-cn/…`). Collect console errors, **hydration mismatch warnings**, failed network requests and screenshots for each check.
- **Visual check on every pass:** components should read as current shadcn/ui (reka-nova). Flag anything that looks off-system: ad-hoc colors outside the tokens, mismatched radii or spacing, borders or shadows that differ from the primitives. "Looks like v1" is not a requirement.
- **Report:** a pass/fail table per checklist item, with screenshot paths, repro steps and the console log excerpt for each fail.
- **Reference:** the v1-era checklist on `origin/cursor/verify-shadcn-docs-c420` (`.cursor/skills/verify-shadcn-docs/features/*.md`) gives ideas for scenarios, but the checklists below are the source of truth.

| Phase | Browser checklist |
|---|---|
| P1 | playground and docs render a markdown page; tokens are correct in light and dark; en is at `/` with no prefix and zh-cn at `/zh-cn`; the language switch keeps the page; a missing zh-cn page returns 404 |
| P2A | header and sub-nav; sidebar tree (folder styles, collapse persistence, active trail, badges); TOC scrollspy on long pages and after client navigation; ⌘K search with EN and 中文 queries and keyboard navigation; `d` toggles color mode; mobile sheet nav and TOC; breadcrumb, prev/next and edit link; page header actions (copy markdown, open in ChatGPT/Claude) |
| P2B | kitchen-sink page: every prose and MDC component renders; copy buttons strip `[!code]` markers; Tabs and CodeGroup labels and `sync` across instances; CodeTree file switching; FileTree; image zoom; v1 aliases render and log the deprecation warning in dev |
| P2C | OG image routes render (open the PNG); `.md` alternate link and `/raw/…md` open in the browser; schema.org JSON-LD present in the DOM (the endpoint `curl` checks stay with the implementer) |
| P2D | theme customizer: color and radius apply inside open dialogs and popovers, and survive a reload with **no flash** (screenshot with JS disabled, then again after hydration); banner closes and stays closed; Carbon Ads slot on desktop and mobile; Mermaid renders and re-themes when dark mode toggles, and loads only on pages that use it; blog index and posts in both locales |
| P3 | crawl every docs page in en and zh-cn: no 404s, no console errors, sidebar order matches the numeric prefixes; `/zhcn/**` redirects; spot-check screenshots of 10 key pages at both widths |
| P4 | a fresh `create-shadcn-docs` app (single-locale and i18n starters) builds, previews and passes the P1 checklist |

## 7. Risks

1. **`prefix_except_default` diverges from Docus.** The Docus code for locale redirects, collection prefixes and agent-discovery paths assumes `prefix`. We need tests for both code paths (playground has no i18n, docs uses i18n), and porting upstream changes gets harder.
2. **MDC 0.23 slot extraction** for Tabs, CodeGroup and CodeTree (SSR vs hydration).
3. **CJK search** with FTS5 `unicode61`, which is why Fuse is the default.
4. **Tailwind `@source` from node_modules** in pnpm isolated installs, verified in P4.
5. **nuxt-og-image 7** needs Node ≥22.22.3 and `zeroRuntime`; check the Vercel Node version.
6. **nuxt-agent-discovery 0.9 vs 0.8** API drift from Docus.
7. **Breaking release:** the upgrade guide, alias warnings and redirects carry the migration for existing users.
