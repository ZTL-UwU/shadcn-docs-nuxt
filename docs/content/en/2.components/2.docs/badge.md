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

::code-preview
  ::badge
    Default
  ::
  ::badge{size="sm"}
    Small
  ::

#code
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
    ::code-preview
      :badge[Outline]{variant="outline"}

    #code
      ```mdc
      :badge[Outline]{variant="outline"}
      ```
    ::
  ::

  ::tabs-item{label="secondary"}
    ::code-preview
      :badge[Secondary]{variant="secondary"}

    #code
      ```mdc
      :badge[Secondary]{variant="secondary"}
      ```
    ::
  ::

  ::tabs-item{label="info"}
    ::code-preview
      :badge[Info]{color="info"}

    #code
      ```mdc
      :badge[Info]{color="info"}
      ```
    ::
  ::

  ::tabs-item{label="warning"}
    ::code-preview
      :badge[Warning]{color="warning"}

    #code
      ```mdc
      :badge[Warning]{color="warning"}
      ```
    ::
  ::

  ::tabs-item{label="success"}
    ::code-preview
      :badge[Success]{color="success"}

    #code
      ```mdc
      :badge[Success]{color="success"}
      ```
    ::
  ::

  ::tabs-item{label="error"}
    ::code-preview
      :badge[Error]{color="error"}

    #code
      ```mdc
      :badge[Error]{color="error"}
      ```
    ::
  ::
::

### Link

::code-preview
  ::badge{variant="outline" color="info" to="https://github.com/ZTL-UwU/shadcn-docs-nuxt" target="_blank"}
  Link
  ::

#code
  ```mdc
  ::badge{variant="outline" color="info" to="https://github.com/ZTL-UwU/shadcn-docs-nuxt" target="_blank"}
  Link
  ::
  ```
::

## Props

::field-group
  :field{name="color" type="'neutral' | 'primary' | 'secondary' | 'success' | 'info' | 'warning' | 'error'"}[Semantic tint. `neutral` keeps the colors of the `variant`]
  :field{name="type" type="'default' | 'info' | 'warning' | 'success' | 'danger' | 'lime'"}[v1 name for `color`. `danger` maps to `error`, `lime` to `success`]
  :field{name="label" type="string"}[Badge text. Also available as the default slot]
  :field{name="icon" type="string"}[Icon before the text]
  :field{name="variant" type="'default' | 'secondary' | 'destructive' | 'outline'" default-value="'default'"}
  :field{name="size" type="'md' | 'sm'" default-value="'md'"}
  :field{name="to" type="string"}[Link URL]
  :field{name="target" type="Target"}[A `target` attribute value to apply on the link]
::
