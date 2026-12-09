# P4 brief: starter CLI, packaging, release prep and polish

Read `.audit/v2-brief.md` first. Its owner decisions, REWRITE RULE, visual rule and conventions all apply. This file adds the P4 scope. Also read the plan's §6 P4 row and the §6.1 P4 check, plus `.audit/v2-integration-todo.md`.

State: the layer (P1–P2), the docs site content and the playground config (P3) are merged into `v2` and pass `pnpm verify`. `cli/` is a stub (`cli/bin/`, a private `cli/package.json`).

## 1. `create-shadcn-docs` CLI (`cli/`)
- Model it on Docus's `create-docus`. Look in `/home/ztluwu/Dev/repos/shadcn-docs-nuxt/.audit/v2-ref/docus-5.15.1/` for its cli or starters; if it isn't there, design it yourself. Follow the rewrite rule: v1 had no CLI, so this is all new.
- Usage: `npx create-shadcn-docs [dir]`, with flags `--template default|i18n`, `--pm pnpm|npm|yarn|bun`, `--no-install`, `--git/--no-git`, `--force`. Interactive prompts when flags are missing and stdin is a TTY; sensible defaults otherwise, so CI runs are non-interactive. Keep dependencies minimal (e.g. `citty` + `consola`, or `@clack/prompts`), and bundle the starters in the package (`cli/starters/{default,i18n}`).
- Starters:
  - `default`: single locale, no i18n. `nuxt.config.ts` extends `shadcn-docs-nuxt`. Includes `app/app.config.ts` (header title, socials, github placeholders), `content/index.md` (landing), 3–5 docs pages in `content/01.getting-started/...` with `.navigation.yml`, `public/` logo and favicon, `package.json` (dev/build/generate/preview scripts, `shadcn-docs-nuxt` `^2.0.0-beta.0`, `nuxt`, and any peer deps the layer really needs), `.gitignore` (the CLI renames `gitignore` → `.gitignore` because npm strips dotfiles) and a `README.md`.
  - `i18n`: the same pages in `content/en/` and `content/zh-cn/`, plus the `i18n` block in nuxt.config (`prefix_except_default`, en default).
- Starters must be minimal but real, and must build with zero warnings caused by the starter itself.
- Env override for testing: `SHADCN_DOCS_LAYER_SPEC` (e.g. `file:/tmp/.../shadcn-docs-nuxt-2.0.0-beta.0.tgz`) replaces the layer version in the generated `package.json`.

## 2. Packaging test (the done-when for the layer)
- `pnpm -F shadcn-docs-nuxt pack` (or `npm pack` in `layer/`), then scaffold with the CLI into a temp directory outside the repo (`/tmp/p4-consumer-*`) using `SHADCN_DOCS_LAYER_SPEC=file:<tgz>`. For each of the following, install, then run `nuxt build` and `nuxt generate`, and `nuxt dev` long enough to fetch `/`:
  - **pnpm default (isolated)**;
  - **pnpm with `node-linker=hoisted`**;
  - **npm**.
  Do this for both starters (the i18n starter with pnpm isolated is enough).
- Fix every packaging problem you find in the layer: missing `files` entries, deps that are only in devDependencies or missing, `#shadcn-docs` alias resolution from `node_modules`, components.json paths, CSS `@source` paths for Tailwind scanning layer files inside `node_modules`, and server assets. **Tailwind must generate the layer's classes when the layer lives in `node_modules`**: check that a consumer page actually has styled header and sidebar, e.g. by grepping the built CSS for a few layer utility classes.

## 3. Release prep
- Version `layer` → `2.0.0-beta.0`. `cli` → `2.0.0-beta.0`, made public (remove `private`, add `files`, `repository`, `license`, `keywords`).
- `.github/workflows/pkg.pr.new.yml`: publish both `./layer` and `./cli`.
- `.github/workflows/ci.yml`: add a job that packs the layer, scaffolds the `default` starter with the CLI against the tarball, and builds it. Run the equivalent steps locally. You can't push, so "CI green" means every CI job's commands pass locally.
- READMEs (new text, not v1's): root `README.md` (what it is, features, quick start with the CLI, links, workspace layout, contributing), `layer/README.md` (what npm shows) and `cli/README.md`. Short and accurate; link to the docs site.

## 4. Layer polish (from `.audit/v2-integration-todo.md`)
1. **UI locales:** fill the 10 non-en/zh locales (`layer/i18n/locales/{bn,es,fr,hi,it,ja,km,ko,ru,zh-TW}.json`) with every key in `en.json`, translated properly. Add a small check (script or test) that every locale has exactly en's key set, and wire it into `pnpm verify`.
2. **AppLink / useLocalizedLink:** unify ProseA's `useLocalizedLink` (`layer/app/utils/mdcSlots.ts` or wherever it lives) with P2A's `AppLink` so there is one localized-link implementation.
3. **Perf:** the docs site's entry chunk is about 502 kB raw / 178 kB gzip. Find what is in it (`npx vite-bundle-visualizer`, or `nuxt build --analyze` in `docs/`), and move heavy, not-always-needed code behind lazy components or dynamic imports. Report before/after sizes.
4. **Mobile header brand:** the mobile header shows no site title or logo. Show the logo (or the title when there is no logo) on mobile by default; keep `header.showTitleInMobile` working if it exists.
5. **Search theme commands:** typing "dark", "light", "system" or a theme name in ⌘K should surface the matching Theme commands at the top.
6. **Blog cards without a cover image** look hollow in an equal-height grid. Make imageless cards look intentional (e.g. a compact layout, or a subtle generated cover from the title/tags) in the shadcn style.
7. **Playground component** (`::playground` StackBlitz/CodeSandbox embeds): show a clean local fallback (a card with an "Open in StackBlitz/CodeSandbox" button) when the iframe can't load, or by default with click-to-load.

## Done when
- `pnpm verify` exits 0 (including the new locale-key check).
- The packaging matrix in §2 passes. Report each combination with the exact commands and results.
- A fresh CLI app (default and i18n) builds, previews and renders a styled page. Screenshot each with headless Chromium using Playwright from `/tmp/validate-p2/node_modules/playwright` with `executablePath: '/home/ztluwu/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome'`, saving to `/tmp/p4-shots/`, and look at the screenshots.
- The copy check `git diff --stat -M50% -C50% --find-copies-harder main...HEAD` flags nothing but `LICENSE => layer/LICENSE`.
- Report as in `v2-brief.md`, plus: the packaging matrix table, the bundle before/after sizes, and the list of layer packaging fixes.
