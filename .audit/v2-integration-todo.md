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
