---
title: Steps
icon: lucide:arrow-down-0-1
badges:
  - value: Source
    icon: lucide:code
    to: https://github.com/ZTL-UwU/shadcn-docs-nuxt/blob/v2/layer/app/components/content/Steps.vue
    target: _blank
---

## Usage

::code-preview
  ::steps
    ### Get Starter Template
    ::code-group
      ```bash [npm]
      npx create-shadcn-docs-nuxt my-docs
      ```
      ```bash [pnpm]
      pnpm create shadcn-docs-nuxt my-docs
      ```
      ```bash [bun]
      bun create shadcn-docs-nuxt my-docs
      ```
    ::
    ::note
    Add `--template i18n` for a multilingual starter.
    ::
    ### Install Dependencies
    ::code-group
      ```bash [npm]
      npm install
      ```
      ```bash [pnpm]
      pnpm install
      ```
      ```bash [bun]
      bun install
      ```
    ::
    ### Development Server
    ::code-group
      ```bash [npm]
      npm run dev -- -o
      ```
      ```bash [pnpm]
      pnpm dev -o
      ```
      ```bash [bun]
      bun run dev -o
      ```
    ::
  ::

#code
  ```mdc height=400
  ::steps
    ### Get Starter Template
    ::code-group
      ```bash [npm]
      npx create-shadcn-docs-nuxt my-docs
      ```
      ```bash [pnpm]
      pnpm create shadcn-docs-nuxt my-docs
      ```
      ```bash [bun]
      bun create shadcn-docs-nuxt my-docs
      ```
    ::
    ::note
    Add `--template i18n` for a multilingual starter.
    ::
    ### Install Dependencies
    ::code-group
      ```bash [npm]
      npm install
      ```
      ```bash [pnpm]
      pnpm install
      ```
      ```bash [bun]
      bun install
      ```
    ::
    ### Development Server
    ::code-group
      ```bash [npm]
      npm run dev -- -o
      ```
      ```bash [pnpm]
      pnpm dev -o
      ```
      ```bash [bun]
      bun run dev -o
      ```
    ::
  ::
  ```
::

### Multi-level headings
:badge[0.4.6]{variant="outline"}

::code-preview
  ::steps{:level="5"}
    ##### Specify the level of headings to use

    ```mdc
    ::steps{:level="5"}
    ```

    ##### Available Headings

    `h2` through `h6`. Defaults to `h3`.
  ::

#code
  ```mdc
  ::steps{:level="5"}
    ##### Specify the level of headings to use

    ```mdc
    ::steps{:level="5"}
    ```

    ##### Available Headings

    `h2` through `h6`. Defaults to `h3`.
  ::
  ```
::

## Props

:field{name="level" type="2 | 3 | 4 | 5 | 6" default-value="3"}[Specify the level of headings to use]
