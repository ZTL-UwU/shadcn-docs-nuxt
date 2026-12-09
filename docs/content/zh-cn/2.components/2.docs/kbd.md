---
title: 按键
icon: lucide:keyboard
badges:
  - value: 源代码
    icon: lucide:code
    to: https://github.com/ZTL-UwU/shadcn-docs-nuxt/blob/v2/layer/app/components/content/ProseKbd.vue
    target: _blank
  - value: 2.0.0
---

## 使用

::stack
::div{class="p-4"}
  :kbd{value="meta"} :kbd{value="K"} :br
  :kbd{value="xs" size="xs"} :kbd{value="sm"} :kbd{value="md" size="md"}
::
```mdc
:kbd{value="meta"} :kbd{value="K"}

:kbd{value="xs" size="xs"} :kbd{value="sm"} :kbd{value="md" size="md"}
```
::

你可以在 `value` 字段中填写 `meta`, 根据平台自动显示 :kbd{value="⌘"} 或 :kbd{value="Ctrl"}. `ctrl`, `alt`, `shift`, `enter`, `esc`, `tab` 以及方向键 (`up`, `down`, `left`, `right`) 也会显示为对应平台的符号或名称.

## 属性

::field-group
  :field{name="value" type="string"}[快捷键内的文本]
  :field{name="size" type="'xs' | 'sm' | 'md'" default-value="'sm'"}
::
