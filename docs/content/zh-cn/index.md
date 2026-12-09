---
title: shadcn-docs-nuxt
description: 基于 Nuxt Content v3、shadcn-vue、Reka UI、Tailwind CSS v4 与 OKLCH 主题构建的现代文档主题层。
---

::hero
---
announcement:
  title: 正式发布 shadcn-docs-nuxt v2
  icon: lucide:sparkles
  to: /blog/introducing-v2
actions:
  - name: 快速开始
    to: /getting-started/introduction
    rightIcon: lucide:arrow-right
  - name: 浏览组件
    variant: outline
    to: /components/prose/markdown
    leftIcon: lucide:box
  - name: GitHub
    variant: ghost
    to: https://github.com/ZTL-UwU/shadcn-docs-nuxt
    target: _blank
    leftIcon: simple-icons:github
---
#title
用 Nuxt 与 shadcn-vue 构建精致现代的技术文档

#description
开源的 Nuxt Content v3 文档主题层，全面采用 shadcn-vue 与 Reka UI 原语。开箱即得 OKLCH 运行时主题、即时搜索、国际化、博客集合、Takumi 动态 OG 图以及 MCP 与 `llms.txt` 接口。
::

:code-button{code="npx create-shadcn-docs@latest my-docs" icon="lucide:terminal" width="380"}

::card-group{cols="3"}
  ::card{title="Nuxt Content v3" icon="lucide:database" to="/getting-started/writing/markdown"}
  基于 Zod v4 的强类型集合、原生 SQLite 查询、`.navigation.yml` 目录元数据，以及与 Docus 一致的规范 MDC 语法。
  ::

  ::card{title="shadcn-vue 与 Reka UI" icon="lucide:layers" to="/components/docs/callout"}
  采用最新 shadcn/ui（`reka-nova` 预设）与 Tailwind CSS v4 构建，彻底脱离 Nuxt UI 依赖。
  ::

  ::card{title="OKLCH 运行时主题" icon="lucide:palette" to="/api/themes"}
  内置 12 套官方配色与 6 档圆角规格，通过 Cookie 持久化并直接写入 `<html>`，首屏无闪烁。
  ::

  ::card{title="原生支持 AI 与 MCP" icon="lucide:bot" to="/api/integrations/ai-and-mcp"}
  自动提供 `/mcp` 工具、`/llms.txt`、`/llms-full.txt`、`/raw/*.md` 纯文本副本、OpenAPI 描述与一键 AI 提问菜单。
  ::

  ::card{title="国际化与独立博客" icon="lucide:globe" to="/api/configuration/i18n"}
  默认采用 `prefix_except_default` 路由策略、内置 12 种界面语言包，并提供开箱即用的 `blog` 博客集合。
  ::

  ::card{title="SEO 与 Takumi OG 图" icon="lucide:image" to="/api/configuration/og-images"}
  内置 Schema.org 结构化数据、站点地图、robots、hreflang 替代链接与零运行时 Takumi v2 OG 图片生成。
  ::
::

::hero-alt
---
actions:
  - name: 查看安装指南
    to: /getting-started/installation
    rightIcon: lucide:arrow-right
  - name: 从 v1 升级
    variant: outline
    to: /getting-started/upgrade/v1-to-v2
mobileRight: bottom
---
#title
一行配置即可启动，无需手写 CSS

#description
在 `nuxt.config.ts` 中继承 `shadcn-docs-nuxt`，直接在 `content/` 目录编写 Markdown。主题层会自动注入 Tailwind CSS v4、扫描内容目录、构建导航与搜索索引，并通过强类型 `app.config.ts` 定制全部界面元素。

#right
::code-tree{defaultValue="nuxt.config.ts" title="my-docs" height="300"}
```ts [nuxt.config.ts]
export default defineNuxtConfig({
  extends: ['shadcn-docs-nuxt'],
  site: {
    name: 'My Docs',
    url: 'https://docs.example.com',
  },
});
```

```ts [app/app.config.ts]
export default defineAppConfig({
  header: {
    title: 'My Docs',
    nav: [
      { title: '文档指南', to: '/getting-started/introduction' },
      { title: '博客', to: '/blog' },
    ],
  },
  theme: {
    color: 'neutral',
    radius: 0.625,
  },
});
```

```md [content/01.getting-started/01.introduction.md]
---
title: 简介
description: 欢迎使用 My Docs。
---

::tip
在 Markdown 中直接使用超过 25 个内置 MDC 组件。
::
```
::
::

::card-group{cols="2"}
  ::card{title="准备从 v1 升级？" icon="lucide:arrow-up-circle" to="/getting-started/upgrade/v1-to-v2"}
  阅读完整的 v1 → v2 迁移指南，涵盖 Content v3 集合、`app.config.ts` 顶层配置对照表、组件兼容别名与 OKLCH 主题变化。
  ::

  ::card{title="探索组件库" icon="lucide:blocks" to="/components/docs/callout"}
  浏览提示框、选项卡、代码组、代码树、文件树、步骤条、卡片与落地页 Hero 的实时预览、MDC 源码与属性说明。
  ::
::
