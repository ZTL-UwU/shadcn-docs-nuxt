---
title: Code Button
icon: lucide:square-code
navBadges:
  - value: New
    type: lime
badges:
  - value: Source
    icon: lucide:code
    to: https://github.com/ZTL-UwU/shadcn-docs-nuxt/blob/v2/layer/app/components/content/CodeButton.vue
    target: _blank
  - value: 1.2.1
---

## Usage

::code-preview
  :code-button{code="npm create nuxt@latest" icon="lucide:terminal"}
  :code-button{code="npx nuxi@latest module add @nuxt/content" icon="lucide:package-plus"}

#code
  ```mdc
  :code-button{code="npm create nuxt@latest" icon="lucide:terminal"}
  :code-button{code="npx nuxi@latest module add @nuxt/content" icon="lucide:package-plus"}
  ```
::

### Variants

::tabs{variant="line"}
  ::tabs-item{label="outline"}
    ::code-preview
      :code-button{code="pnpm i" variant="outline"}

    #code
      ```mdc
      :code-button{code="pnpm i" variant="outline"}
      ```
    ::
  ::

  ::tabs-item{label="default"}
    ::code-preview
      :code-button{code="pnpm dev" variant="default"}

    #code
      ```mdc
      :code-button{code="pnpm dev" variant="default"}
      ```
    ::
  ::

  ::tabs-item{label="secondary"}
    ::code-preview
      :code-button{code="pnpm lint" variant="secondary"}

    #code
      ```mdc
      :code-button{code="pnpm lint" variant="secondary"}
      ```
    ::
  ::

  ::tabs-item{label="destructive"}
    ::code-preview
      :code-button{code="rm -rf .output" variant="destructive" icon="lucide:triangle-alert"}

    #code
      ```mdc
      :code-button{code="rm -rf .output" variant="destructive" icon="lucide:triangle-alert"}
      ```
    ::
  ::
::

### Custom Copy Icon

::code-preview
  :code-button{code="pnpm dlx shadcn-vue@latest add button" icon="lucide:wand-sparkles" copyIcon="lucide:clipboard" width="420"}

#code
  ```mdc
  :code-button{code="pnpm dlx shadcn-vue@latest add button" icon="lucide:wand-sparkles" copyIcon="lucide:clipboard" width="420"}
  ```
::

## Props

::field-group
  :field{name="code" type="string"}[Code content to copy]
  :field{name="icon" type="string"}[Icon displayed before code]
  :field{name="variant" type="'default' | 'secondary' | 'destructive' | 'outline' | 'ghost'" default-value="'outline'"}[Button variant]
  :field{name="width" type="number | string"}[Button width in pixels, or any CSS width]
  :field{name="copyIcon" type="string" default-value="'lucide:copy'"}[Icon shown before copying]
::
