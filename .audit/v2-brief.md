# v2 implementer brief (read fully before starting)

You are implementing part of **shadcn-docs-nuxt v2**: a Nuxt docs theme/layer modeled on **Docus v5.15.1**, using **shadcn-vue + reka-ui instead of Nuxt UI everywhere**.

- Integration branch: `v2`. Main worktree: `/home/ztluwu/.t3/worktrees/shadcn-docs-nuxt/v2-4cd54f267f5b4f61`.
- Full plan: `.audit/v2-plan.md`, in this repo on branch v2. Read the decisions table, the rewrite rule, §1–§6.1, and especially **§4.1, the Content v3 checklist**.
- Reference material (read-only, absolute paths):
  - `/home/ztluwu/Dev/repos/shadcn-docs-nuxt/.audit/v2-ref/docus-5.15.1/`: unpacked Docus source, our architectural model.
  - `/home/ztluwu/Dev/repos/shadcn-docs-nuxt/.audit/v2-ref/neon-plan.md`: detailed file maps, the Nuxt UI → shadcn table, the query migration table. Where it says "Keep & Migrate", the rewrite rule overrides it.
  - `/home/ztluwu/Dev/repos/shadcn-docs-nuxt/.audit/v2-ref/content-v3/`: the Nuxt Content v3 migration guide, changelog and docs pages.
  - v1 (the old behaviour to match) is on git branch `main`. Read it with `git show main:<path>` or `git ls-tree -r main`. Its paths are root `components/`, `composables/`, `pages/`, `www/content/`.

## Owner decisions (fixed; don't re-ask)
- Workspace: `layer/` (npm package `shadcn-docs-nuxt`), `docs/` (the docs site, extends `../layer`), `playground/` (single-locale consumer without i18n, plus a kitchen-sink page), `cli/` (`create-shadcn-docs`). pnpm workspace; root package is private.
- i18n strategy **`prefix_except_default`**: English at `/…`, Chinese at `/zh-cn/…`. Docus forces `prefix`; we do NOT. Locale code is `zh-cn`, and `/zhcn/**` redirects to `/zh-cn/**`. A page missing from a locale is a plain 404, with no fallback to English.
- Docs content: en + zh-cn only. The layer keeps all 12 UI-string locale JSON files.
- app.config uses Docus top-level keys (`seo`, `header`, `navigation`, `socials`, `toc`, `github`, `search`) plus the siblings `theme`, `banner`, `footer`, `prose`.
- MDC: Docus/Nuxt UI component names are canonical. The v1 names (`::alert`, `::div{label}` inside tabs, ColorModeImage `srcLight`/`srcDark`) keep working as thin aliases that print a dev-only deprecation warning. Prefer `content.renderer.alias` / `mdc.components.map` for pure renames.
- Blog: first-class optional `blog` / `blog_<locale>` collection.
- shadcn-vue: **preset `aaKeeG`** (reka-nova style, Inter, neutral, lucide). Primitives are generated with the shadcn-vue CLI into `layer/app/components/ui`, with the `Ui` prefix.
- **Visual design follows the new shadcn style, not v1.** All UI and docs elements (header, sidebar, TOC, search, page header, footer, and every prose and MDC component, including callouts, tabs, code blocks, cards, steps and file trees) must look like they belong to current shadcn/ui with the reka-nova preset. Use its spacing, radii, typography, borders, muted surfaces and focus/hover states, and build on the generated primitives. **Don't recreate v1's look.** v1 screenshots and markup define what a component does, not how it looks. When unsure, use the current shadcn/ui docs site (ui.shadcn.com) and shadcn-vue blocks as the visual reference.
- Include MCP (@nuxtjs/mcp-toolkit), nuxt-llms, nuxt-agent-discovery, robots, sitemap, schema-org and OG images (nuxt-og-image 7 + Takumi 2, `zeroRuntime`). **No AI assistant chat** and no `ai`, `@ai-sdk/*` or `@comark/vue`.
- Keep the extras: theme customizer (runtime color + radius, OKLCH tokens, `data-theme` + `--radius` on `<html>` via `useHead` + cookie, no FOUC), banner, Carbon Ads, Mermaid (dynamic import), blog. KaTeX stays consumer-installed (documented, not bundled). Umami lives only in `docs/`.
- Content: `@nuxt/content` 3.17 (replaces the `@ztl-uwu/nuxt-content` v2 fork), `experimental.sqliteConnector: 'native'`. Import `z` from `zod` (v4), not from `@nuxt/content`, which is deprecated since 3.7. Use `property()` for editor metadata.
- Layer code must never import via `@/` or `~/`, because in a consumer those point at the consumer's app. Use relative imports or a `#shadcn-docs` alias.
- Search: Fuse.js over `queryCollectionSearchSections` by default; `search.fts: true` switches to `useSearchCollection`.
- Breaking changes are allowed.

## REWRITE RULE (strict)
(Exception: docs-site content. See the plan's "Exception: docs content" paragraph.)
**Write v2 from the ground up. Never produce v2 files by copying or editing v1 files** (branch `main`, or any older branch or worktree).
- Treat v1 as a behaviour spec only: read it to list features, props and edge cases, then write new code against the v2 design.
- shadcn-vue primitives: generate them with the CLI. Never copy them from main's `components/ui`.
- Docus non-UI code (`modules/`, `utils/`, `server/`, `content.config.ts`, i18n wiring) may follow Docus closely so upstream fixes stay portable, but adapt and re-type it (`prefix_except_default`, shadcn naming, no Nuxt UI).
- Docus UI code: take the structure and component split only; write the markup new for shadcn-vue.
- Everything specific to shadcn-docs is written new.
- Review gate: `git diff --stat -M50% -C50% --find-copies-harder main...HEAD`. Every v2 file it flags as a copy or rename of a main file gets sent back. Run it yourself before reporting done.

## Conventions
- Latest versions as of 2026-12: nuxt 4.7.1, @nuxt/content 3.17.0, @nuxtjs/mdc 0.23.x, shadcn-nuxt / shadcn-vue 2.9.0, reka-ui 2.12.0, tailwindcss 4.3.5, @nuxtjs/i18n 10.8.0, nuxt-og-image 7.3.1, @takumi-rs/core 2.22.1, @nuxt/fonts 1.2.2, @vueuse 15.1.0, mermaid 12.4.1, h3 ^1.15 (NOT 2.x). Check with `npm view`.
- Node is v26 locally, and pnpm 12.4.1 is the package manager.
- Lint with `@antfu/eslint-config`, matching the repo's existing `eslint.config.js` style (semicolons). Typecheck with `nuxt typecheck`.
- Commit to the current branch in small, logical commits (conventional commit messages). End every commit message with:
  `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`
  If you aren't Claude, use your own model name in that trailer instead.
- Don't push, don't open PRs, and don't touch other worktrees.
- Throwaway scripts go in your scratchpad or `/tmp`, never in the repo.
- When done, reply with: the commits (SHA + subject), what you verified (exact commands and their results), anything deferred or uncertain, and any deviation from the plan with its reason.
