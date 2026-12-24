---
title: 团队卡片
icon: lucide:users
description: ''
badges:
  - value: 源代码
    icon: lucide:code
    to: https://github.com/ZTL-UwU/shadcn-docs-nuxt/blob/v2/layer/app/components/content/TeamCard.vue
    target: _blank
  - value: 0.7.7
---

::code-preview
  ::team-card-group
    ::team-card
    ---
    avatar: https://www.github.com/ZTL-UwU.png
    name: Tony Zhang
    title: Author of shadcn-docs-nuxt
    links:
      - icon: lucide:github
        to: https://github.com/ZTL-UwU
      - icon: lucide:twitter
        to: https://x.com/ZTL_UwU
      - icon: lucide:coffee
        to: https://ko-fi.com/ztl_uwu
    ---
    ::
    ::team-card
    ---
    center: false
    avatar: https://www.github.com/ZTL-UwU.png
    name: Tony Zhang
    title: Author of shadcn-docs-nuxt
    links:
      - icon: lucide:github
        to: https://github.com/ZTL-UwU
      - icon: lucide:twitter
        to: https://x.com/ZTL_UwU
      - icon: lucide:coffee
        to: https://ko-fi.com/ztl_uwu
    ---
    ::
  ::

#code
  ```mdc
  ::team-card-group
    ::team-card
    ---
    avatar: https://www.github.com/ZTL-UwU.png
    name: Tony Zhang
    title: Author of shadcn-docs-nuxt
    links:
      - icon: lucide:github
        to: https://github.com/ZTL-UwU
      - icon: lucide:twitter
        to: https://x.com/ZTL_UwU
      - icon: lucide:coffee
        to: https://ko-fi.com/ztl_uwu
    ---
    ::
    ::team-card
    ---
    center: false
    avatar: https://www.github.com/ZTL-UwU.png
    name: Tony Zhang
    title: Author of shadcn-docs-nuxt
    links:
      - icon: lucide:github
        to: https://github.com/ZTL-UwU
      - icon: lucide:twitter
        to: https://x.com/ZTL_UwU
      - icon: lucide:coffee
        to: https://ko-fi.com/ztl_uwu
    ---
    ::
  ::
  ```
::

## 属性

#### `::team-card`{lang="mdc"}

::field-group
  :field{name="name" type="string" required}[姓名. 没有头像时显示其首字母]
  :field{name="title" type="string"}[显示在姓名下方的职位]
  :field{name="avatar" type="string"}[头像图片 URL]
  :field{name="links" type="object[]"}[图标链接: `icon`, `to`, `target` 和 `label` (无障碍名称)]
  :field{name="center" type="boolean" default-value="true"}[设为 `false` 时头像显示在文本旁边]
::

#### `::team-card-group`{lang="mdc"}

::field-group
  :field{name="cols" type="1 | 2 | 3 | 4" default-value="2"}[列数 (仅适用于桌面端)]
::
