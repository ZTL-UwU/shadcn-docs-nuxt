---
title: 主页
navigation: false
description: 精美设计的 Nuxt Content 模板, 基于 shadcn-vue 构建. 可定制, 兼容, 开源.
seo:
  ogImage: /hero.png
---

::hero
---
announcement:
  title: 'shadcn-docs-nuxt v2'
  icon: 'lucide:rocket'
  to: /getting-started/upgrade/v2
actions:
  - name: 开始使用
    to: /getting-started/introduction
  - name: GitHub
    variant: outline
    to: https://github.com/ZTL-UwU/shadcn-docs-nuxt
    leftIcon: 'lucide:github'
---

#title
轻松且美观的 :br 文档模板.

#description
精美设计的 Nuxt Content 模板, 基于 shadcn-vue 构建. :br 可定制, 兼容, 开源.

#default
:code-button{code="npx create-shadcn-docs-nuxt my-docs" icon="lucide:terminal"}
::

::showcase-docs-page
---
path: /getting-started/installation
description: 如何在您的应用中安装 shadcn-docs-nuxt.
toc:
  - id: 创建项目
    text: 创建项目
  - id: 编写页面
    text: 编写页面
---
  ::steps
  ### 创建项目
  :pm-x{command="create-shadcn-docs-nuxt my-docs"}

  ### 编写页面
  在 `content/` 中添加 Markdown 文件, 并直接在其中使用组件.

  :::tip
  每个页面都会自动出现在侧边栏, 搜索和 `llms.txt` 中.
  :::
  ::
::

::feature-grid{class="mt-16 md:mt-24"}
  :::feature-item{icon="lucide:file-text" title="更强大的 Markdown"}
  提示框, 标签页, 步骤, 代码组, Mermaid 和数学公式, 都用 MDC 写在普通的 `.md` 文件中.
  :::

  :::feature-item{icon="lucide:palette" title="随心定制主题"}
  颜色, 圆角和深色模式都来自 shadcn-vue 的设计令牌. 在 `app.config.ts` 中选择主题即可.
  :::

  :::feature-item{icon="lucide:sparkles" title="为搜索和 AI 而准备"}
  全文搜索, SEO 和 OG 图片, `llms.txt` 以及 MCP 服务器, 无需额外配置.
  :::
::
