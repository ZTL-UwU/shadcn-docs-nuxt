---
title: 文件树
icon: lucide:folder-tree
badges:
  - value: 0.8.10
  - value: 源代码
    icon: lucide:code
    to: https://github.com/ZTL-UwU/shadcn-docs-nuxt/blob/v2/layer/app/components/content/FileTree.vue
    target: _blank
---

## 使用

::code-preview
  ::file-tree
  ---
  tree:
    - app:
      - components:
        - Header.vue
        - Footer.vue
      - composables:
        - useErrorHandler.ts
      - ^app.vue^
    - docs:
      - index.md
  ---
  ::

#code
  ```mdc
  ::file-tree
  ---
  tree:
    - app:
      - components:
        - Header.vue
        - Footer.vue
      - composables:
        - useErrorHandler.ts
      - ^app.vue^ # This is highlighted
    - docs:
      - index.md
  ---
  ::
  ```
::

### 自定义

::code-preview
  ::file-tree
  ---
  title: File Tree Title
  icon: lucide:folder-tree
  autoSlash: false   # 是否自动在每个文件夹后添加斜杠
  showArrow: true    # 是否显示折叠箭头
  tree:
    - components:
      - layout:
        - Header.vue
        - Footer.vue
        - ...
      - content:
        - Accordion.vue
        - Alert.vue
        - ProseCode.vue
        - ...
  ---
  ::

#code
  ```mdc
  ::file-tree
  ---
  title: File Tree Title
  icon: lucide:folder-tree
  autoSlash: false   # 是否自动在每个文件夹后添加斜杠
  showArrow: true    # 是否显示折叠箭头
  tree:
    - components:
      - layout:
        - Header.vue
        - Footer.vue
        - ...
      - content:
        - Accordion.vue
        - Alert.vue
        - ProseCode.vue
        - ...
  ---
  ::
  ```
::
### 禁用图标

::code-preview
  ::file-tree
  ---
  showIcon: false
  tree:
    - app:
      - components:
        - Header.vue
        - Footer.vue
      - composables:
        - useErrorHandler.ts
      - ^app.vue^
    - docs:
      - index.md
  ---
  ::

#code
  ```mdc
  ::file-tree
  ---
  showIcon: false
  tree:
    - app:
      - components:
        - Header.vue
        - Footer.vue
      - composables:
        - useErrorHandler.ts
      - ^app.vue^
    - docs:
      - index.md
  ---
  ::
  ```
::

### 差异

::code-preview
  ::file-tree
  ---
  showIcon: false
  tree:
    - app:
      - + components:
        - Header.vue
        - "- Footer.vue"
      - composables:
        - useErrorHandler.ts
      - ^app.vue^
    - docs:
      - index.md
  ---
  ::

#code
  ```mdc
  ::file-tree
  ---
  showIcon: false
  tree:
    - app:
      - + components:
        - Header.vue
        - "- Footer.vue"
      - composables:
        - useErrorHandler.ts
      - ^app.vue^
    - docs:
      - index.md
  ---
  ::
  ```
::

## 属性

::field-group
  :field{name="tree" type="(string | { [folder]: tree })[]"}[文件树]
  :field{name="title" type="string"}[文件树标题]
  :field{name="icon" type="string"}[文件树标题图标]
  :field{name="autoSlash" type="boolean" default-value="true"}[是否自动在每个文件夹后添加斜杠]
  :field{name="showArrow" type="boolean" default-value="false"}[是否显示折叠箭头]
  :field{name="showIcon" type="boolean" default-value="true"}[是否显示文件和文件夹图标]
::
