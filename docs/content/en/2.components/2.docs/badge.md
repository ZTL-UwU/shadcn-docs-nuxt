---
title: Badge
icon: lucide:badge
badges:
  - value: Docus
    to: https://docus.dev/api/components#badge
    target: _blank
  - value: Source
    icon: lucide:code
    to: https://github.com/ZTL-UwU/shadcn-docs-nuxt/blob/v2/layer/app/components/content/Badge.vue
    target: _blank
---

## Usage

::stack
  ::div{class="p-3"}
  ::badge
    Default
  ::
  ::badge{size="sm"}
    Small
  ::
  ::
  ```mdc
  ::badge
    Default
  ::
  ::badge{size="sm"}
    Small
  ::
  ```
::

### Variants

::tabs{variant="line"}
  ::tabs-item{label="outline"}
    ::stack
      ::div{class="p-3"}
      :badge[Outline]{variant="outline"}
      ::
      ```mdc
      :badge[Outline]{variant="outline"}
      ```
    ::
  ::

  ::tabs-item{label="secondary"}
    ::stack
      ::div{class="p-3"}
      :badge[Secondary]{variant="secondary"}
      ::
      ```mdc
      :badge[Secondary]{variant="secondary"}
      ```
    ::
  ::

  ::tabs-item{label="info"}
    ::stack
      ::div{class="p-3"}
      :badge[Info]{color="info"}
      ::
      ```mdc
      :badge[Info]{color="info"}
      ```
    ::
  ::

  ::tabs-item{label="warning"}
    ::stack
      ::div{class="p-3"}
      :badge[Warning]{color="warning"}
      ::
      ```mdc
      :badge[Warning]{color="warning"}
      ```
    ::
  ::

  ::tabs-item{label="success"}
    ::stack
      ::div{class="p-3"}
      :badge[Success]{color="success"}
      ::
      ```mdc
      :badge[Success]{color="success"}
      ```
    ::
  ::

  ::tabs-item{label="error"}
    ::stack
      ::div{class="p-3"}
      :badge[Error]{color="error"}
      ::
      ```mdc
      :badge[Error]{color="error"}
      ```
    ::
  ::
::

### Link

::stack
  ::div{class="p-3"}
  ::badge{variant="outline" color="info" to="https://github.com/ZTL-UwU/shadcn-docs-nuxt" target="_blank"}
  Link
  ::
  ::
  ```mdc
  ::badge{variant="outline" color="info" to="https://github.com/ZTL-UwU/shadcn-docs-nuxt" target="_blank"}
  Link
  ::
  ```
::

## Props

::field-group
  :field{name="color" type="'neutral' | 'primary' | 'secondary' | 'success' | 'info' | 'warning' | 'error'"}[Semantic tint]
  :field{name="type" type="'default' | 'info' | 'warning' | 'success' | 'danger' | 'lime'"}[v1 name for `color`. `danger` maps to `error`, `lime` to `success`]
  :field{name="label" type="string"}[Badge text. Also available as the default slot]
  :field{name="icon" type="string"}[Icon before the text]
  :field{name="variant" type="'default' | 'secondary' | 'destructive' | 'outline'" default-value="'default'"}
  :field{name="size" type="'md' | 'sm'" default-value="'md'"}
  :field{name="to" type="string"}[Link URL]
  :field{name="target" type="Target"}[A `target` attribute value to apply on the link]
::
