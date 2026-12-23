---
title: 演示区
icon: lucide:app-window
badges:
  - value: 源代码
    icon: lucide:code
    to: https://github.com/ZTL-UwU/shadcn-docs-nuxt/blob/v2/layer/app/components/content/Playground.vue
    target: _blank
---

## 使用

### Stackblitz

::code-preview
  ::playground
  ---
  provider: stackblitz
  repo: nuxt/starter
  branch: v3
  file: app.vue
  ---
  ::

#code
  ```mdc
  ::playground
  ---
  provider: stackblitz
  repo: nuxt/starter
  branch: v3
  file: app.vue
  ---
  ::
  ```
::

### CodeSandbox

::code-preview
  ::playground
  ---
  provider: codesandbox
  id: vanilla
  file: src/index.mjs
  ---
  ::

#code
  ```mdc
  ::playground
  ---
  provider: codesandbox
  id: vanilla
  file: src/index.mjs
  ---
  ::
  ```
::

CodeSandbox 不允许嵌入 GitHub 仓库. 使用 `repo` 时会改为显示打开沙盒的链接.

## 属性

::field-group
  :field{name="provider" type="'stackblitz' | 'codesandbox'" default-value="'stackblitz'"}[使用的提供商]
  :field{name="repo" type="string"}[GitHub 存储库名称 (例如 `nuxt/starter`)]
  :field{name="branch" type="string" default-value="'main'"}[分支名称]
  ::field{name="id" type="string"}
  项目 ID (例如 Stackblitz 为 `github-t1vjvm`, Codesandbox 为 `vanilla`)
    ::note
    你需要提供 `repo` 或 `id` 属性, 但不能同时提供两者.
    ::
  ::
  :field{name="dir" type="string" default-value="''"}[要在演示区中打开的目录 (可选)]
  :field{name="file" type="string"}[要打开的文件路径]
  :field{name="title" type="string" default-value="'Playground'"}[iframe 的标题]
  :field{name="autoload" type="boolean" default-value="true"}[立即加载嵌入内容. 设为 `false` 时先显示占位内容, 在读者点击后再加载]
::
