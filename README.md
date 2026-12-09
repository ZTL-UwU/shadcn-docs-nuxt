# shadcn-docs-nuxt v2

> [!WARNING]
> This is the work-in-progress `v2` branch. Nothing here is stable yet. The current release (v1) lives on the [`main`](https://github.com/ZTL-UwU/shadcn-docs-nuxt/tree/main) branch.

v2 is a ground-up rewrite of shadcn-docs-nuxt as a Nuxt 4 layer on top of Nuxt Content v3, shadcn-vue and reka-ui.

## Workspace

| Directory | Package | Purpose |
| --- | --- | --- |
| [`layer/`](./layer) | `shadcn-docs-nuxt` | The Nuxt layer published to npm |
| [`docs/`](./docs) | private | The documentation site (English and Chinese) |
| [`playground/`](./playground) | private | A single-locale consumer used for development |
| [`cli/`](./cli) | `create-shadcn-docs` | Project starter (not implemented yet) |

## Development

Requires Node.js `>=22.22.3` and pnpm.

```bash
pnpm install
pnpm dev:prepare
pnpm dev              # docs site
pnpm playground:dev   # playground
pnpm verify           # prepare, lint, typecheck and build everything
```

## License

[MIT](./LICENSE)
