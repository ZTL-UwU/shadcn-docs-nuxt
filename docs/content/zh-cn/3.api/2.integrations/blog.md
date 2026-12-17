---
title: 博客
icon: lucide:newspaper
description: 在文档旁添加一个博客.
badges:
  - value: 2.0.0
---

在 `content/` 中创建 `blog/` 文件夹, shadcn-docs-nuxt 就会添加一个博客: 位于 `/blog` 的索引页, 每篇文章一张卡片, 以及每篇文章的页面, 包含日期, 作者, 标签和目录. [本站的博客](/blog)就是一个例子.

::file-tree
---
tree:
  - content:
    - index.md
    - 1.getting-started:
      - 1.introduction.md
    - blog:
      - index.md
      - 1.v1.md
      - 2.v1-1.md
---
::

启用 [i18n](/api/configuration/i18n) 后, 每个语言文件夹都有自己的 `blog/` (`content/en/blog/`, `content/zh-cn/blog/`).

## 索引页

`blog/index.md` 是可选的. 它的 `title` 和 `description` 显示在索引页顶部, 其内容显示在文章列表上方.

```md [content/blog/index.md]
---
title: 博客
description: 阅读关于本项目的最新文章与动态.
---
```

## 文章

文章按 `date` 排序, 最新的在前. 在开头段落之后加上 `<!--more-->`, 即可将其用作索引卡片上的摘要.

```md [content/blog/2.v1-1.md]
---
title: v1.1
description: v1.1 版本变更与升级指南.
date: 2025-06-30
image: /blog/v1-1.png
tags:
  - release
authors:
  - name: Tony Zhang
    username: ZTL-UwU
    avatar: https://www.github.com/ZTL-UwU.png
    to: https://github.com/ZTL-UwU
---

图片缩放, 颜色模式图片和 Playground.

<!--more-->

## 🔍 图片缩放
```

## 参数

::field-group
  ::field{name="title" type="string"}
  文章标题.
  ::
  ::field{name="description" type="string"}
  文章描述.
  ::
  ::field{name="date" type="string"}
  发布日期, 格式为 `YYYY-MM-DD`. 在所有时区中显示相同.
  ::
  ::field{name="image" type="string"}
  索引卡片的封面图片. 也用作文章的 OG 图片.
  ::
  ::field{name="tags" type="string[]"}
  显示在卡片和文章中的标签.
  ::
  ::field{name="authors" type="[]"}
  作者, 与[文档页面](/getting-started/writing/pages#parameters)相同.
  ::
  ::field{name="badges" type="[]"}
  显示在标题下方的徽章.
  ::
  ::field{name="toc" type="boolean" default-value="true"}
  是否为此文章显示目录部分.
  ::
  ::field{name="prevNext" type="boolean" default-value="true"}
  是否显示指向较新和较旧文章的链接.
  ::
::

## 配置

```ts [app.config.ts]
export default defineAppConfig({
  blog: {
    title: 'Blog', // 没有 blog/index.md 时的索引页标题
    description: 'Read the latest articles and news about the project.',
    toc: true, // 文章旁的目录
    prevNext: true, // 指向较新和较旧文章的链接
  },
});
```

如需自行构建博客页面, 请创建 `app/pages/blog/index.vue` 或 `app/pages/blog/[...slug].vue`, 它们会替换内置页面. 如需在保留文件夹的同时关闭博客, 请在 `nuxt.config.ts` 中将 `shadcnDocs.blog` 设置为 `false`.

```ts [nuxt.config.ts]
export default defineNuxtConfig({
  shadcnDocs: {
    blog: false,
  },
});
```
