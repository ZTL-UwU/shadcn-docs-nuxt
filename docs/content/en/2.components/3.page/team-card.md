---
title: Team Card
icon: lucide:users
description: ''
badges:
  - value: Source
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

## Props

#### `::team-card`{lang="mdc"}

::field-group
  :field{name="name" type="string" required}[Name. Its initials are shown when there is no avatar]
  :field{name="title" type="string"}[Role, shown below the name]
  :field{name="avatar" type="string"}[Avatar image URL]
  :field{name="links" type="object[]"}[Icon links: `icon`, `to`, `target` and `label` (the accessible name)]
  :field{name="center" type="boolean" default-value="true"}[Set to `false` to put the avatar beside the text]
::

#### `::team-card-group`{lang="mdc"}

::field-group
  :field{name="cols" type="1 | 2 | 3 | 4" default-value="2"}[Number of columns (only for desktop)]
::
