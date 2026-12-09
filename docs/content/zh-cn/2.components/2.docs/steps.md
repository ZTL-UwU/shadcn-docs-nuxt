---
title: 步骤
icon: lucide:arrow-down-0-1
badges:
  - value: 源代码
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
      添加 `--template i18n` 可创建多语言模板.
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

### 多级标题
:badge[0.4.6]{variant="outline"}

::stack
  ::div{class="p-4 md:p-6"}
    ::steps{:level="5"}
      ##### Specify the level of headings to use

      ```mdc
      ::steps{:level="5"}
      ```

      ##### Available Headings

      `h2` 至 `h6`. 默认为 `h3`.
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

## 属性

:field{name="level" type="2 | 3 | 4 | 5 | 6" default-value="3"}[指定要使用的标题级别]
