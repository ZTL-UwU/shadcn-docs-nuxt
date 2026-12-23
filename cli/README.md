# create-shadcn-docs-nuxt

Scaffold a new [shadcn-docs-nuxt](https://shadcn-docs-nuxt.vercel.app/) documentation site in seconds.

## Usage

```bash
# Interactive setup
npx create-shadcn-docs-nuxt

# Specify directory and template
npx create-shadcn-docs-nuxt my-docs --template default
npx create-shadcn-docs-nuxt my-docs --template i18n
```

Also works with `npm create`, `pnpm create`, `yarn create` and `bun create`:

```bash
# npm needs `--` before the options
npm create shadcn-docs-nuxt@latest my-docs -- --template i18n

pnpm create shadcn-docs-nuxt my-docs --template i18n
yarn create shadcn-docs-nuxt my-docs --template i18n
bun create shadcn-docs-nuxt my-docs --template i18n
```

## Options

| Flag | Description | Default |
| --- | --- | --- |
| `[dir]` | Target directory | `my-docs` |
| `-t, --template <name>` | Starter template (`default` \| `i18n`) | `default` |
| `--pm <name>` | Package manager (`pnpm` \| `npm` \| `yarn` \| `bun` \| `deno` \| `upm`, etc. via `nypm`) | Detected or `pnpm` |
| `--install` / `--no-install` | Install dependencies | `true` |
| `--git` / `--no-git` | Initialize a git repository | `true`, `false` inside an existing one |
| `-f, --force` | Overwrite matching files in a non-empty directory | `false` |
| `-y, --yes` | Skip interactive prompts and use defaults | `false` |

In non-interactive environments (such as CI), omitted flags automatically fall back to sensible defaults without prompting.

## Templates

- **`default`** — Single-locale documentation site with a landing page, Getting Started guide, and sample `app.config.ts`.
- **`i18n`** — Multilingual documentation site (`en` + `zh-cn`) configured with `prefix_except_default` routing.

## Requirements

- Node.js `>=22.22.3`

## License

[MIT](https://github.com/ZTL-UwU/shadcn-docs-nuxt/blob/v2/LICENSE)
