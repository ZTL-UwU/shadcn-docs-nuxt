---
title: Callout
icon: lucide:megaphone
badges:
  - value: Nuxt UI Pro
    to: https://ui.nuxt.com/pro/prose/callout
    target: _blank
  - value: Source
    icon: lucide:code
    to: https://github.com/ZTL-UwU/shadcn-docs-nuxt/blob/v2/layer/app/components/content/Callout.vue
    target: _blank
---

## Usage

::stack
::div{class="p-4"}
  ::callout{icon="lucide:info"}
  A **default** callout with `code` and a [link](/).
  ::
  ::callout{color="secondary" icon="lucide:info"}
  A **secondary** callout with `code` and a [link](/).
  ::
::

```mdc
::callout{icon="lucide:info"}
  A **default** callout with `code` and a [link](/).
::

::callout{color="secondary" icon="lucide:info"}
  A **secondary** callout with `code` and a [link](/).
::
```
::

### Link

::stack
  ::div{class="p-4"}
    ::callout{to="https://github.com/ZTL-UwU/shadcn-docs-nuxt" target="_blank" icon="lucide:link"}
      A **link** callout.
    ::
  ::
  ```mdc
  ::callout{to="https://github.com/ZTL-UwU/shadcn-docs-nuxt" target="_blank" icon="lucide:link"}
    A **link** callout.
  ::
  ```
::

### Variants

::tabs{variant="line"}
  ::tabs-item{label="info" icon="lucide:info"}
    ::stack
      ::div{class="p-3"}
      ::callout{color="info" icon="lucide:info"}
        An **info** callout with `code` and a [link](/).
      ::
      ::
      ```mdc
      ::callout{color="info" icon="lucide:info"}
        An **info** callout with `code` and a [link](/).
      ::
      ```
    ::
  ::

  ::tabs-item{label="success" icon="lucide:lightbulb"}
    ::stack
      ::div{class="p-3"}
      ::callout{color="success" icon="lucide:lightbulb"}
        A **success** callout with `code` and a [link](/).
      ::
      ::
      ```mdc
      ::callout{color="success" icon="lucide:lightbulb"}
        A **success** callout with `code` and a [link](/).
      ::
      ```
    ::
  ::

  ::tabs-item{label="warning" icon="lucide:triangle-alert"}
    ::stack
      ::div{class="p-3"}
      ::callout{color="warning" icon="lucide:triangle-alert"}
        A **warning** callout with `code` and a [link](/).
      ::
      ::
      ```mdc
      ::callout{color="warning" icon="lucide:triangle-alert"}
        A **warning** callout with `code` and a [link](/).
      ::
      ```
    ::
  ::

  ::tabs-item{label="error" icon="lucide:circle-x"}
    ::stack
      ::div{class="p-3"}
      ::callout{color="error" icon="lucide:circle-x"}
        An **error** callout with `code` and a [link](/).
      ::
      ::
      ```mdc
      ::callout{color="error" icon="lucide:circle-x"}
        An **error** callout with `code` and a [link](/).
      ::
      ```
    ::
  ::

  ::tabs-item{label="primary" icon="lucide:test-tube"}
    ::stack
      ::div{class="p-3"}
      ::callout{color="primary" icon="lucide:test-tube"}
        A **primary** callout with `code` and a [link](/).
      ::
      ::
      ```mdc
      ::callout{color="primary" icon="lucide:test-tube"}
        A **primary** callout with `code` and a [link](/).
      ::
      ```
    ::
  ::
::

### Title

::stack
  ::div{class="p-4"}
  ::callout{title="Title" icon="lucide:layout-list"}
    A callout with a title.
  ::
  ::
  ```mdc
  ::callout{title="Title" icon="lucide:layout-list"}
    A callout with a title.
  ::
  ```
::

### Shortcuts

`::note`{lang="mdc"}, `::tip`{lang="mdc"}, `::warning`{lang="mdc"} and `::caution`{lang="mdc"} are callouts with a preset color and icon. They take every other callout prop.

::stack
  ::div{class="p-4"}
    ::note
      Here's some additional information.
    ::
    ::tip
      Here's a helpful suggestion.
    ::
    ::warning
      Be careful with this action as it might have unexpected results.
    ::
    ::caution
      This action cannot be undone.
    ::
  ::
```mdc
::note
Here's some additional information.
::

::tip
Here's a helpful suggestion.
::

::warning
Be careful with this action as it might have unexpected results.
::

::caution
This action cannot be undone.
::
```
::

## Props

::field-group
  :field{name="title" type="string"}[Callout title. Also available as the `#title` slot]
  :field{name="icon" type="string"}[Callout icon]
  :field{name="color" type="'neutral' | 'primary' | 'secondary' | 'success' | 'info' | 'warning' | 'error'" default-value="'neutral'"}
  :field{name="to" type="string"}[Link URL]
  :field{name="target" type="Target"}[A `target` attribute value to apply on the link]
  :field{name="external" type="boolean"}[Alias to `target='_blank'`]
  :field{name="showLinkIcon" type="boolean" default-value="true"}[Whether to show the link indicator :icon{name="lucide:arrow-up-right"}]
::
