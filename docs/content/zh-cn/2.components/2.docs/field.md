---
title: 字段
icon: lucide:settings-2
badges:
  - value: Nuxt UI Pro
    to: https://ui.nuxt.com/pro/prose/field
    target: _blank
  - value: 源代码
    icon: lucide:code
    to: https://github.com/ZTL-UwU/shadcn-docs-nuxt/blob/v2/layer/app/components/content/Field.vue
    target: _blank
---

## 使用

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

文本 `required` 是界面字符串, 会根据每种[界面语言](/api/configuration/i18n#ui-translation)进行翻译.

## 属性

::field-group
  :field{name="name" type="string"}[字段名称]
  :field{name="type" type="string"}[字段类型]
  :field{name="description" type="string"}[字段描述]
  :field{name="defaultValue" type="string | number | boolean"}[字段默认值]
  :field{name="required" type="boolean" default-value="false"}[该字段是否为必填项]
::
