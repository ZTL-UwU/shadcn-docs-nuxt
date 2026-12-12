---
title: Package Manager
icon: lucide:package
description: ''
badges:
  - value: Source
    icon: lucide:code
    to: https://github.com/ZTL-UwU/shadcn-docs-nuxt/blob/v2/layer/app/components/content/PmInstall.vue
    target: _blank
  - value: 0.8.0
---

## Usage

The package managers shown can be configured in [`prose.pm`](/api/configuration/shadcn-docs#prose).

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
