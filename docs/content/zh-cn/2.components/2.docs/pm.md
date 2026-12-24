---
title: 包管理器
icon: lucide:package
description: ''
badges:
  - value: 源代码
    icon: lucide:code
    to: https://github.com/ZTL-UwU/shadcn-docs-nuxt/blob/v2/layer/app/components/content/PmInstall.vue
    target: _blank
  - value: 0.8.0
---

## 使用

显示的包管理器可以在 [`prose.pm`](/api/configuration/shadcn-docs#prose) 中配置.

### Install

::code-preview
  :pm-install{name="shadcn-docs-nuxt"}
  :pm-install{name="shadcn-docs-nuxt" save-dev}
  :pm-install
  :pm-install{name="-g nuxi@latest"}

#code
  ```mdc
  :pm-install{name="shadcn-docs-nuxt"}
  :pm-install{name="shadcn-docs-nuxt" save-dev}
  :pm-install
  :pm-install{name="-g nuxi@latest"}
  ```
::

### Run

::code-preview
  :pm-run{script="dev"}
  :pm-run{script="build --watch -o"}

#code
  ```mdc
  :pm-run{script="dev"}
  :pm-run{script="build --watch -o"}
  ```
::

### X

::code-preview
  :pm-x{command="nuxi@latest init <project-name>"}

#code
  ```mdc
  :pm-x{command="nuxi@latest init <project-name>"}
  ```
::

### No Sync

::code-preview
  :pm-x{command="nuxi@latest init <project-name>" no-sync}

#code
  ```mdc
  :pm-x{command="nuxi@latest init <project-name>" no-sync}
  ```
::

## 属性

::field-group
  :field{name="name" type="string"}[仅用于 `pm-install`. 要添加的包. 不设置时安装所有依赖]
  :field{name="saveDev" type="boolean" default-value="false"}[仅用于 `pm-install`. 添加为开发依赖]
  :field{name="script" type="string" required}[仅用于 `pm-run`. 要运行的脚本及其参数]
  :field{name="command" type="string" required}[仅用于 `pm-x`. 要执行的包命令及其参数]
  :field{name="noSync" type="boolean" default-value="false"}[单独切换此代码块, 不与站点中的其他代码块同步]
::
