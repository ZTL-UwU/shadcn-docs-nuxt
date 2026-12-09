---
title: 折叠面板
icon: lucide:layout-list
badges:
  - value: 源代码
    icon: lucide:code
    to: https://github.com/ZTL-UwU/shadcn-docs-nuxt/blob/v2/layer/app/components/content/Accordion.vue
    target: _blank
  - value: 0.5.0
---

## 使用

::stack
::div{class="p-4"}
  ::accordion{default-value="first-item" collapsible}
    ::accordion-item{value="first-item" icon="lucide:accessibility"}
    #title
    Is it accessible?

    #content
    Yes. It adheres to the WAI-ARIA design pattern.
    ::
    ::accordion-item
    #title
    Is it unstyled?

    #content
    Yes. It's unstyled by default, giving you freedom over the look and feel.
    ::
    :accordion-item{label="可以添加动画吗?" content="可以! 你可以使用 transition 属性来配置动画."}
  ::
::
```mdc
::accordion{default-value="first-item" collapsible}
  ::accordion-item{value="first-item" icon="lucide:accessibility"}
  #title
  Is it accessible?

  #content
  Yes. It adheres to the WAI-ARIA design pattern.
  ::

  ::accordion-item
  #title
  Is it unstyled?

  #content
  Yes. It's unstyled by default, giving you freedom over the look and feel.
  ::
  :accordion-item{label="Can it be animated?" content="Yes! You can use the transition prop to configure the animation."}
::
```
::

`::accordion-item`{lang="mdc"} 中的 `value` 属性默认是自动生成的. 你可以将其设置为其他唯一值, 并将它们放在 `::accordion`{lang="mdc"} 的 `default-value` 属性中.

## 属性

#### `::accordion`{lang="mdc"}

::field-group
  :field{name="type" type="'single' | 'multiple'" default-value="'multiple'"}
  :field{name="collapsible" type="boolean" default-value="true"}[打开的项是否可以被关闭 (仅 `single` 类型)]
  :field{name="defaultValue" type="string | string[]"}[默认打开项]
::

#### `::accordion-item`{lang="mdc"}

::field-group
  :field{name="value" type="string"}[项的值]
  :field{name="label" type="string"}[项标题. 也可以使用 `#title` 插槽. `title` 是 v1 中的名称]
  :field{name="description" type="string"}[显示在内容上方的文本]
  :field{name="icon" type="string"}[标题前的图标]
  :field{name="content" type="string"}[项内容. 也可以使用 `#content` 或默认插槽]
::
