# P3R brief: restore the v1 docs and edit them to match v2

Owner decision (2026-12-09): the re-authored v2 docs content (P3) is badly written. **Restore v1's docs content and edit it in place to match v2.** Keep v1's wording, structure, examples and tone wherever they are still true. Change only what v2 made wrong or outdated, and add pages only for things v1 never covered. This is an explicit exception to the rewrite rule, for docs-site content only (see the plan's "Exception: docs content" paragraph). Read `.audit/v2-brief.md` for everything else: conventions, versions and the report format.

## Source
- v1 docs: branch `main`, `www/content/`. English is at the root (`1.getting-started/`, `2.components/`, `3.api/`, `4.blog/`, `index.md`) and Chinese is under `zhcn/`. Drop `fr/`, `it/`, `km/` and `4.blog/{fr,km}/`.
- v1 assets: `main:www/public/` (logos, hero, showcase screenshots, blog images, og images).
- v1 site config: `main:www/app.config.ts` and `main:www/nuxt.config.ts`.

## Steps
1. Replace `docs/content/en` and `docs/content/zh-cn` with v1 content via git, so history shows the restore:
   - `git checkout main -- www/content www/public`
   - `git mv` into `docs/content/en/...` and `docs/content/zh-cn/...`;
   - remove the P3 files and the fr/it/km trees.
   Do the same for the assets into `docs/public/`, keeping P3's assets only if a restored page or the config references them.
2. Content v3 layout:
   - `_dir.yml` → `.navigation.yml`. Put `title` at the root and the other fields under `navigation:`, exactly as the current `docs/content/en/01.getting-started/.navigation.yml` does. Check `navigation.redirect` support in the layer (`layer/content.config.ts`, navigation code) and keep it only if v2 honours it.
   - Blog: move `4.blog/` posts into `docs/content/{en,zh-cn}/blog/`. Use the layer's blog collection: check `layer/content.config.ts`, `layer/modules/routing.ts` and the playground blog. Convert frontmatter to the blog schema. v1's `4.blog/index.md` becomes the blog index intro if the layer supports one (check `layer/app/templates/blog-index.vue`).
   - **Keep v1 URLs.** Same folder and file slugs, so `/components/docs/alert` and `/api/configuration/shadcn-docs` keep working. Renumber a folder only if it reaches 10 or more numbered entries; `node scripts/check-content-order.mjs` must pass.
3. Edit every page to match v2. Confirm each API against the layer source (`layer/app/app.config.ts`, `layer/app/types/index.d.ts`, `layer/content.config.ts`, `layer/nuxt.config.ts`, `layer/modules/`, `layer/app/components/content/`, `layer/app/composables/`) and the plan (`.audit/v2-plan.md` §3, §4, §4.1, §5). Typical edits:
   - app.config: v1's `shadcnDocs: { site, theme, header, aside, main, footer, toc, search, banner }` becomes v2's top-level keys (`seo`, `header`, `navigation`, `socials`, `toc`, `github`, `search`, `theme`, `banner`, `footer`, `prose`, `docs`). Rewrite code samples and option tables to the v2 names and defaults. Remove options v2 dropped.
   - Content v2 → v3: `_dir.yml`, `queryContent` → `queryCollection`, `content.config.ts` collections, ProseCode/ProsePre, the frontmatter schema, `navigation:` fields.
   - Components: Docus-canonical names in v2. Where v1 used `::alert`, `::div{label}` in tabs, or ColorModeImage `srcLight`/`srcDark`, show the v2 syntax and mention the v1 alias still works (deprecated). Make every documented prop match the component's real props in `layer/app/components/content/`.
   - i18n: `zhcn` → `zh-cn`, `prefix_except_default`, locale folder layout.
   - Installation: `npx create-shadcn-docs` (see `cli/README.md` and `cli/bin/`) plus manual `extends: ['shadcn-docs-nuxt']`, with the current Node and pnpm requirements.
   - Umami is no longer a layer option. The docs site uses a local plugin (`docs/app/plugins/umami.client.ts`); update `umami.md` to show that approach.
   - Images or screenshots of v1 UI are fine to keep unless they show something v2 no longer has.
4. Add short pages, in the same voice and format as their v1 siblings, only for v2 features v1 lacks. Check the list against the layer:
   - an **upgrade guide `v2`** in `1.getting-started/5.upgrade/`, next to v1's upgrade pages. It covers the breaking changes: Content v3, the app.config key map, component renames plus aliases, i18n codes and strategy, Nuxt UI-free shadcn-vue primitives and OKLCH tokens.
   - a blog collection page, MCP / `llms.txt` / agent discovery, KaTeX if v1's `math.md` doesn't already cover the v2 setup;
   - new MDC components: kbd, code-collapse, note/tip/warning/caution, color-mode-image, and anything else in `layer/app/components/content/` without a page.
   You may consult the P3 pages (`git show 2cce736:docs/content/en/...`) as a **fact checklist only**, for which APIs exist. Don't reuse their prose.
5. zh-cn: apply the same edits to v1's Chinese pages, keeping their wording style. Translate new pages. en and zh-cn must have the same page set.
6. Docs site config: rebuild `docs/app/app.config.ts` from v1's `www/app.config.ts` values (nav, credits, socials, logos, toc links, footer, theme `zinc` / radius `0.5`, banner off, Carbon Ads if v1 had it), expressed in v2 keys. Keep from the current file anything v1 lacks but v2 needs: `seo.schema`, `github`, and the umami runtimeConfig in `docs/nuxt.config.ts`. Keep the `/zhcn/**` redirects and `crawlLinks` / `failOnError`.
7. Landing page `index.md`: v1's landing, with components and props updated to v2. It must render well with the v2 Hero/HeroAlt and cards; fix syntax, not wording.

## Done when
- `pnpm verify` exits 0, including the content-order and locale checks.
- `pnpm docs:generate` exits 0 with `crawlLinks` + `failOnError`: 0 broken links. Every internal link in the content resolves.
- **Run builds and servers one at a time** (the machine is shared; an earlier run was OOM-killed). Kill servers by PID; never `pkill -f`.
- Spot-check with headless Chromium (Playwright at `/tmp/validate-p2/node_modules/playwright`, `executablePath: '/home/ztluwu/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome'`). Load every page in the sitemap once, en and zh-cn, at desktop: 200, 0 console errors, and no raw MDC (`::`, `:::`, `:name{`) visible outside code blocks.
- `git diff --stat -M50% -C50% --find-copies-harder main...HEAD`: renames from `www/content/` and `www/public/` into `docs/` are expected. Nothing else may be flagged except `LICENSE => layer/LICENSE`.
- The report lists:
  - every v1 page and its fate (kept / edited / removed and why);
  - new pages;
  - option tables you changed;
  - anything in v1 you couldn't map to v2.
