---
title: Collapsible
icon: lucide:list-collapse
badges:
  - value: Nuxt UI Pro
    to: https://ui.nuxt.com/pro/prose/collapsible
    target: _blank
  - value: Source
    icon: lucide:code
    to: https://github.com/ZTL-UwU/shadcn-docs-nuxt/blob/v2/layer/app/components/content/Collapsible.vue
    target: _blank
  - value: 0.5.8
---

## Usage

### Simple

::code-preview
  ::collapsible
  #title
  Show properties

  #content
  This is a **Simple** style collapsible.
  ::

#code
  ```mdc
  ::collapsible
  #title
  Show properties

  #content
  This is a **Simple** style collapsible.
  ::
  ```
::

### Card

::code-preview
  ::collapsible{variant="card" title="@peduarte starred 3 repositories"}
  @radix-ui/primitives
  ::

#code
  ```mdc
  ::collapsible{variant="card" title="@peduarte starred 3 repositories"}
  @radix-ui/primitives
  ::
  ```
::

## Props

::field-group
  :field{name="variant" type="'simple' | 'card'" default-value="'simple'"}
  :field{name="title" type="string"}[Fixed collapsible title. Also available as the `#title` slot]
  :field{name="name" type="string" default-value="'properties'"}[Without a title, the trigger reads `Show <name>` / `Hide <name>`]
  :field{name="openText" type="string" default-value="'Show'"}
  :field{name="closeText" type="string" default-value="'Hide'"}
  :field{name="icon" type="string" default-value="'lucide:chevron-down'"}[Trigger icon (`simple` variant)]
  :field{name="defaultOpen" type="boolean" default-value="false"}
::
