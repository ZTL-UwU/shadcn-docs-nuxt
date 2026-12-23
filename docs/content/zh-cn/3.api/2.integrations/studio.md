---
title: Nuxt Studio
icon: lucide:square-pen
description: 使用 Nuxt Studio 可视化编辑文档.
badges:
  - value: 2.0.0
---

[Nuxt Studio](https://nuxt.studio/) 是一个运行在您站点内的开源编辑器. 您可以在实时预览旁编辑页面, Studio 会将更改提交到您的 Git 仓库.

## 设置

::steps{:level="4"}
#### 添加模块

```bash
npx nuxt module add nuxt-studio
```

#### 配置仓库

```ts [nuxt.config.ts]
export default defineNuxtConfig({
  extends: ['shadcn-docs-nuxt'],
  modules: ['nuxt-studio'],

  studio: {
    repository: {
      provider: 'github', // 或 'gitlab'
      owner: 'your-org',
      repo: 'your-docs',
      branch: 'main',
      // rootDir: 'docs', 当站点不在仓库根目录时使用
    },
  },
});
```

#### 本地编辑

启动开发服务器, 然后按下 :kbd{value="Ctrl"} + :kbd{value="."}, 或点击左下角的按钮. 更改会直接写入 `content/` 中的文件.
::

## 在生产环境中编辑

Studio 需要服务器来完成登录, 因此请使用 `nuxt build` 部署. 它无法在 `nuxt generate` 生成的站点上使用.

1. 创建一个 [GitHub OAuth 应用](https://github.com/settings/applications/new), 并将回调 URL 设为 `https://your-site.com/__nuxt_studio/auth/github`.
2. 将其凭据添加到部署的环境变量中.

```dotenv [.env]
NUXT_STUDIO_AUTH_GITHUB_CLIENT_ID=
NUXT_STUDIO_AUTH_GITHUB_CLIENT_SECRET=
```

3. 打开站点的 `/_studio` 并登录.

有关 GitLab, Google 和其他选项, 请参阅 [Nuxt Studio 文档](https://nuxt.studio/setup).

## 组件

编辑器的 `/` 菜单包含所有[组件](/components/docs/alert), 以及您在 `app/components/content/` 中的组件. 使用 `studio.editor.components.exclude` 可以隐藏其中一部分.

::note
Studio 目前还无法从 `/` 菜单插入 `callout`, `note`, `tip`, `warning` 和 `caution`, 因为它要求使用 Nuxt UI. 请改用代码编辑器编写. 页面上已有的提示框可以照常编辑.
::

::note
保存页面时, Studio 还会写入 frontmatter 的默认值, 例如 `toc: true`. 它们不会改变任何行为, 可以放心删除.
::
