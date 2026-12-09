# P2 file ownership (tracks run in parallel worktrees branched from v2)

All four tracks branch from the same v2 commit. **Edit only files your track owns.** If you need a change in a file owned by another track, don't make it. List it under "cross-track requests" in your final report and the orchestrator will integrate it at merge time.

## Shared files: append-only, inside your own section
These files are touched by several tracks. Make minimal edits **only inside your own section or namespace**, and never reformat or reorder other sections. The orchestrator resolves conflicts.
- `layer/app/app.config.ts` + `layer/app/types/index.d.ts` (AppConfig types) + `layer/index.d.ts`. Sections: P2A owns `header`, `navigation`, `toc` (except `toc.carbonAds`), `search`, `footer` and `docs`. P2B owns `prose`. P2C owns `seo` and `github`. P2D owns `theme`, `banner`, `toc.carbonAds` and `blog`.
- `layer/i18n/locales/en.json` and `zh-CN.json`. Add new keys only under your namespace: P2A `nav`, `search`, `toc`, `header`, `footer`, `docs`; P2B `prose`, `code`; P2C `seo`, `og`; P2D `theme`, `banner`, `ads`, `blog`, `mermaid`. Don't touch the other 10 locale files; missing keys fall back to `en`, and translations get filled in P4.
- `layer/nuxt.config.ts`: P2C may add its sitemap, prerender and openapi settings. P2B may add `content.renderer.alias` / `mdc.components.map` entries. P2D may add mermaid optimizeDeps. Keep each edit small and say what it is for.
- `layer/package.json`: add dependencies only if you really need them. The lockfile will conflict, and the orchestrator regenerates it at merge.

## P2A: layout chrome, navigation, TOC, search (Claude)
- `layer/app/app.vue`, `layer/app/error.vue`, `layer/app/layouts/{default,docs}.vue`, `layer/app/pages/[[lang]]/[...slug].vue`, `layer/app/templates/landing.vue`
- `layer/app/components/app/**` except `AppBanner.vue`. That covers AppHeader*, AppFooter*, AppSearch, AppSearchButton, AppLink, AppButton, AppError, etc.
- `layer/app/components/docs/**` except `DocsCarbonAds.vue`. That covers DocsAside*, DocsNavigation*, DocsToc, DocsPageHeader*, DocsBreadcrumb, DocsSurround, DocsEditLinks, DocsBackToTop, etc.
- `layer/app/components/{DarkModeToggle,IconMenuToggle,LanguageSelect}.vue`
- `layer/app/composables/{useSubNavigation,useContentSearch,useShortcuts,useScrollspy,useCollapsedMap,useLogoAssets}.ts`, `layer/app/utils/navigation.ts`, and `layer/app/assets/css/docs.css` (layout vars)
- `playground/content/**` except `playground/content/kitchen-sink/**` and `playground/content/blog/**`
- **Mount points P2A must render** (stubs exist now; P2D fills them): `<AppBanner />` above the header, `<ThemePopover />` in the header actions, `<DocsCarbonAds />` in the right aside under the TOC.

## P2B: prose and MDC components (Claude)
- `layer/app/components/content/**` except `MermaidRenderer.vue`. That covers every `Prose*` (ProseCode = inline, ProsePre = block), Callout + Note/Tip/Warning/Caution + v1 Alert alias, Tabs/TabsItem, CodeGroup, CodeTree*, CodeCollapse, CodeCopy, Steps, Card/CardGroup, Accordion/AccordionItem, Badge, Kbd, Shortcut, Field/FieldGroup, Collapsible, Icon/SmartIcon, FileTree*, PmInstall/PmRun/PmX, Playground, ReadMore, Stack, ButtonLink, Hero/HeroAlt, TeamCard/TeamCardGroup and ColorModeImage.
- `layer/app/utils/mdcSlots.ts` and `layer/app/composables/{useFileIcon,usePm,useCodeTreeState}.ts`
- `playground/content/kitchen-sink/**`: a kitchen-sink page for every component
- `ProsePre` renders `<MermaidRenderer :code>` for `language === 'mermaid'`. Don't edit `MermaidRenderer.vue`.

## P2C: server, MCP, SEO, OG images (Neon)
- `layer/server/**`: `api/__sitemap__/urls.ts`, `mcp/tools/{get-page,list-pages}.ts`, `plugins/agent-discovery.ts`, `routes/openapi.json.get.ts`, `utils/content.ts`
- `layer/app/composables/useSeo.ts` (keep the signature P1's catch-all page calls), `layer/app/utils/ogImage.ts`, `layer/app/components/OgImage/**`
- The nuxt.config sitemap, openapi prerender and robots settings (see shared files)

## P2D: theme customizer, banner, Carbon Ads, Mermaid, blog (Claude)
- `layer/app/assets/css/themes.css` (new, imported via `modules/css.ts`; you may edit `layer/modules/css.ts` to add that import), `layer/app/lib/themes.ts`, `layer/app/composables/useThemes.ts`
- `layer/app/components/{ThemeCustomizer,ThemePopover}.vue`, `layer/app/components/app/AppBanner.vue`, `layer/app/components/docs/DocsCarbonAds.vue`, `layer/app/components/content/MermaidRenderer.vue`
- `layer/app/components/blog/**`, `layer/app/layouts/blog.vue`, `layer/app/templates/{blog-index,blog-post}.vue`
- `playground/content/blog/**` (sample posts) and `playground/content/kitchen-sink-mermaid.md`, if you want a Mermaid demo page
