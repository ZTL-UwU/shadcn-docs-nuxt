# Integration items to resolve after the P2A merge (orchestrator)

From the P2B/P2C/P2D cross-track requests:
1. `app.vue` renders `<UiSonner />`, but the generated component is exported as `UiToaster` (`ui/sonner/index.ts`). Toasts never mount.
2. `docs.css`: `html.dark .shiki span { background-color … !important }` is too broad and wipes out line-highlight and diff backgrounds (P2B worked around it in ProsePre). Scope it to token colour only.
3. The catch-all page wraps `ContentRenderer` in `space-y-4`. Remove it, because the prose components set their own margins.
4. P2D mounts: `<AppBanner />` above the header, header `top-(--banner-height)`, `<ThemePopover />` in the header actions, and `<DocsCarbonAds />` once under the TOC. `app.vue` htmlAttrs should come from `useThemes().htmlAttrs`. Remove the `[data-theme="neutral"]` block from `docs.css`. (Sent to P2A mid-run; check what it did.)
5. i18n: remove the unused P1 keys `docs.mermaid.*` and `docs.carbonAds.*` (P2D uses `mermaid.*` and `ads.*`).
6. Links: ProseA uses `useLocalizedLink` (`utils/mdcSlots.ts`). If P2A ships `AppLink`, unify the two.
7. Blog SEO: `blog-post.vue` should pass `publishedAt`/`modifiedAt` to `useSeo` (P2C request).
8. Build: the Mermaid lazy chunks trigger vite's >500 kB warning. Raise `build.chunkSizeWarningLimit` or accept it.
9. P3: fill in `seo.schema` in the docs site's app.config (P2C request).
10. P4: fill the 10 non-en/zh UI locale files with the keys added in P2.

## Status after the P2A merge (2026-12-09)
- 1 done: P2A mounts `UiToaster`.
- 2 done: dropped the dark `background-color !important` from `.shiki span`.
- 3 done: P2A removed `space-y-4`.
- 4 done: P2A did the mounts and removed the neutral block. The orchestrator switched `app.vue`/`error.vue` to `useThemes().htmlAttrs`.
- 5 done: removed `docs.mermaid`/`docs.carbonAds` from all 12 locales.
- 6 open (low): ProseA `useLocalizedLink` vs P2A's `AppLink`. Unify in P4 polish.
- 7 done: P2D already passes `publishedAt`.
- 8 accepted: the >500 kB warning is Mermaid's lazy chunks only. **P4 perf:** the docs entry chunk is 502 kB raw / 178 kB gzip; investigate.
- 9 → P3. 10 → P4.
- Extra: ProseHeading now uses `--docs-scroll-offset` (P2A request). `utils/git.ts` falls back to `git config` so GitHub detection works in linked worktrees (P2A request).
- Extra → P3: a `playground/app/app.config.ts` exercising header nav, socials, github and toc.bottom (P2A request).

## P2 browser validation (Muse Ember, 2026-12-09) → routing
- Fixed in e6c85e9: sidebar collapse now persists (localStorage, restored after hydration); an inline head script applies theme cookies before paint; the blog index is in the sitemap; twitter title/description added; focus dimming changed to 0.6.
- → P3 (config/content): the docs + playground app.config must exercise header nav, socials, github, logo (light/dark), banner (playground) and `toc.carbonAds` fallback (playground). Real landing pages (hero, features) for docs and playground in place of placeholder lists.
- → P4 polish: mobile header shows no brand (`showTitleInMobile` default?); typing "dark"/"light" in search should surface the Theme commands; blog cards without a cover image look hollow; a local fallback for the playground embeds.
- Accepted by design: the TOC progress-bar mode highlights every visible section (Docus behaviour). The single-active mode exists when `toc.progressBar` is off.

## P3 browser validation (Muse Ember, 2026-12-09)
- Results: 120/120 sitemap URLs 200 with 0 console errors, 0 broken links; sidebar order, en/zh-cn parity, `/zhcn` 301s and SEO all pass.
- Fixed in 2970e18:
  - Edit links for the unprefixed default locale were missing `en/`. Locales now carry `contentDir` in public runtime config.
  - `/` hydrated in Chinese after a zh-cn visit (the `i18n_redirected` cookie). `detectBrowserLanguage` now defaults to false unless the strategy is `prefix`.
  - The Carbon fallback now shows when no ad renders.
  - Two MDC content bugs fixed.
- Open (low):
  - TOC entries flatten inline code in headings, e.g. `::code-preview` shows as plain text.
  - The landing install pill truncates at 390px (the copy button still works).
