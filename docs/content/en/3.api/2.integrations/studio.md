---
title: Nuxt Studio
icon: lucide:square-pen
description: Edit your docs visually with Nuxt Studio.
badges:
  - value: 2.0.0
---

[Nuxt Studio](https://nuxt.studio/) is an open source editor that runs inside your site. You edit pages next to a live preview, and Studio commits the changes to your Git repository.

## Setup

::steps{:level="4"}
#### Add the module

```bash
npx nuxt module add nuxt-studio
```

#### Configure your repository

```ts [nuxt.config.ts]
export default defineNuxtConfig({
  extends: ['shadcn-docs-nuxt'],
  modules: ['nuxt-studio'],

  studio: {
    repository: {
      provider: 'github', // or 'gitlab'
      owner: 'your-org',
      repo: 'your-docs',
      branch: 'main',
      // rootDir: 'docs', when the site is not at the root of the repository
    },
  },
});
```

#### Edit locally

Start the dev server and press :kbd{value="Ctrl"} + :kbd{value="."}, or click the button in the bottom left corner. Changes are written straight to the files in `content/`.
::

## Editing in Production

Studio needs a server to sign you in, so deploy with `nuxt build`. It does not work on a site made with `nuxt generate`.

1. Create a [GitHub OAuth app](https://github.com/settings/applications/new) with `https://your-site.com/__nuxt_studio/auth/github` as its callback URL.
2. Add its credentials to the environment variables of your deployment.

```dotenv [.env]
NUXT_STUDIO_AUTH_GITHUB_CLIENT_ID=
NUXT_STUDIO_AUTH_GITHUB_CLIENT_SECRET=
```

3. Open `/_studio` on your site and sign in.

See the [Nuxt Studio docs](https://nuxt.studio/setup) for GitLab, Google and other options.

## Components

All [components](/components/docs/alert) are in the `/` menu of the editor, and so are your own from `app/components/content/`. Use `studio.editor.components.exclude` to hide some of them.

::note
Studio cannot insert `callout`, `note`, `tip`, `warning` and `caution` from the `/` menu yet, because it expects Nuxt UI for them. Write them in the code editor instead. Callouts that are already on a page can be edited as usual.
::

::note
When it saves a page, Studio also writes the default values of the frontmatter, such as `toc: true`. They change nothing and are safe to remove.
::
