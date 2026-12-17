---
title: 多语言文档
description: 基于 Nuxt Content 与 shadcn-vue 构建的简洁多语言文档站。
navigation: false
---

::hero
---
announcement:
  title: 由 shadcn-docs-nuxt v2 驱动
  icon: lucide:sparkles
  to: /getting-started/introduction
actions:
  - name: 开始使用
    to: /getting-started/introduction
    rightIcon: lucide:arrow-right
  - name: 配置说明
    to: /getting-started/configuration
    variant: outline
---
#title
几分钟内搭建精美的双语文档站。

#description
按语言组织 Markdown 内容，开箱即用自动侧边栏导航、中文全文搜索与 OKLCH 主题配色。
::

::card-group
  ::card
  ---
  title: 多语言路由
  icon: lucide:globe
  to: /getting-started/configuration
  ---
  默认采用 prefix_except_default 策略：英文位于根路径 /，简体中文位于 /zh-cn/。
  ::

  ::card
  ---
  title: Nuxt Content v3
  icon: lucide:file-text
  to: /getting-started/writing-docs
  ---
  使用 Markdown 与丰富的 MDC 组件编写文档，自带代码高亮与页面目录。
  ::

  ::card
  ---
  title: AI 与 SEO 就绪
  icon: lucide:sparkles
  to: /getting-started/introduction
  ---
  内置 llms.txt、原始 Markdown 路由、MCP 工具、站点地图与 Takumi OG 图片。
  ::

  ::card
  ---
  title: 即时搜索
  icon: lucide:search
  to: /getting-started/installation
  ---
  按下 ⌘K / Ctrl+K 即可进行支持中文的 MiniSearch 全文检索、键盘导航与主题切换。
  ::
::
