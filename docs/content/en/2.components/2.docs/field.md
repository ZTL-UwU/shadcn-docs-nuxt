---
title: Field
icon: lucide:settings-2
badges:
  - value: Nuxt UI Pro
    to: https://ui.nuxt.com/pro/prose/field
    target: _blank
  - value: Source
    icon: lucide:code
    to: https://github.com/ZTL-UwU/shadcn-docs-nuxt/blob/v2/layer/app/components/content/Field.vue
    target: _blank
---

## Usage

::code-preview
  ::field{name="Field" type="string" defaultValue="'default'" required}
  The _description_ can be set as prop or in the default slot with full **markdown** support.
  ::

#code
  ```mdc
  ::field{name="Field" type="string" defaultValue="'default'" required}
  The _description_ can be set as prop or in the default slot with full **markdown** support.
  ::
  ```
::

The text `required` is a UI string, translated for every [UI locale](/api/configuration/i18n#ui-translation).

## Props

::field-group
  :field{name="name" type="string"}[Field name]
  :field{name="type" type="string"}[Field type]
  :field{name="description" type="string"}[Field description]
  :field{name="defaultValue" type="string | number | boolean"}[Field default value]
  :field{name="required" type="boolean" default-value="false"}[Whether the field is required]
::
