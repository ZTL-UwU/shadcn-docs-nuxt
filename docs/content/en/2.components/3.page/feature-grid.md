---
title: Feature Grid
description: A grid of short features split by hairlines, for landing pages.
icon: lucide:layout-grid
badges:
  - value: Source
    icon: lucide:code
    to: https://github.com/ZTL-UwU/shadcn-docs-nuxt/blob/v2/layer/app/components/content/FeatureGrid.vue
    target: _blank
  - value: 2.0.0
---

Use [Card Group](/components/docs/card-group) when each item should stand on its own.

## Usage

::code-preview
::feature-grid
  ::feature-item{icon="lucide:file-text" title="Markdown"}
  Write pages in plain `.md` files.
  ::
  ::feature-item{icon="lucide:palette" title="Themes"}
  Colors and radius come from shadcn-vue tokens.
  ::
  ::feature-item{icon="lucide:search" title="Search" to="/getting-started/introduction"}
  Full-text search with no extra setup.
  ::
::

#code
```mdc
::feature-grid
  ::feature-item{icon="lucide:file-text" title="Markdown"}
  Write pages in plain `.md` files.
  ::
  ::feature-item{icon="lucide:palette" title="Themes"}
  Colors and radius come from shadcn-vue tokens.
  ::
  ::feature-item{icon="lucide:search" title="Search" to="/getting-started/introduction"}
  Full-text search with no extra setup.
  ::
::
```
::

## Props

### Feature Grid

::field-group
  :field{name="cols" type="2 | 3 | 4" default-value="3"}[Number of columns on desktop. Items stack on small screens.]
::

### Feature Item

::field-group
  :field{name="title" type="string"}[Title. You can also use the `#title` slot.]
  :field{name="description" type="string"}[Description. You can also use the default slot.]
  :field{name="icon" type="string"}[Icon shown before the title.]
  :field{name="to" type="string"}[Turns the item into a link.]
  :field{name="target" type="string"}[Target of the link.]
::
