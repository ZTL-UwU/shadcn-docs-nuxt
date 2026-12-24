---
title: Playground
icon: lucide:app-window
badges:
  - value: Source
    icon: lucide:code
    to: https://github.com/ZTL-UwU/shadcn-docs-nuxt/blob/v2/layer/app/components/content/Playground.vue
    target: _blank
---

## Usage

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

CodeSandbox does not allow GitHub repositories to be embedded. With `repo`, a link to open the sandbox is shown instead.

## Props

::field-group
  :field{name="provider" type="'stackblitz' | 'codesandbox'" default-value="'stackblitz'"}[Provider to use]
  :field{name="repo" type="string"}[GitHub repository name (e.g. `nuxt/starter`)]
  :field{name="branch" type="string" default-value="'main'"}[Branch name]
  ::field{name="id" type="string"}
  Project ID (e.g. for Stackblitz `github-t1vjvm`, for Codesandbox `vanilla`)
    ::note
    You need to provide either `repo` or `id` prop, but not both.
    ::
  ::
  :field{name="dir" type="string" default-value="''"}[Directory to open in the playground (optional)]
  :field{name="file" type="string"}[File path to open]
  :field{name="title" type="string" default-value="'Playground'"}[Title of the iframe]
  :field{name="autoload" type="boolean" default-value="true"}[Load the embed right away. Set to `false` to show a placeholder and load the embed when the reader clicks it]
::
