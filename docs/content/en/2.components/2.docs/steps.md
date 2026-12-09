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

::stack
  ::div{class="p-4 md:p-6"}
    ::steps
      ### Get Starter Template
      ::code-group
        ```bash [npm]
        npx create-shadcn-docs my-docs
        ```
        ```bash [pnpm]
        pnpm create shadcn-docs my-docs
        ```
        ```bash [bun]
        bun create shadcn-docs my-docs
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
  ::
  ```mdc height=400
  ::steps
    ### Get Starter Template
    ::code-group
      ```bash [npm]
      npx create-shadcn-docs my-docs
      ```
      ```bash [pnpm]
      pnpm create shadcn-docs my-docs
      ```
      ```bash [bun]
      bun create shadcn-docs my-docs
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

::stack
  ::div{class="p-4 md:p-6"}
    ::steps{:level="5"}
      ##### Specify the level of headings to use

      ```mdc
      ::steps{:level="5"}
      ```

      ##### Available Headings

      `h2` through `h6`. Defaults to `h3`.
    ::
  ::
  ```mdc
  ::steps{:level="5"}
    ##### Multi-level headings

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
