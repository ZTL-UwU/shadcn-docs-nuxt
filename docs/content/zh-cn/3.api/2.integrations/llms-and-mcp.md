---
title: LLMs & MCP
icon: lucide:bot
description: 让 AI 工具可以读取你的文档.
badges:
  - value: 2.0.0
---

shadcn-docs-nuxt 会以 AI 工具和智能体可以读取的格式提供你的文档. 以下内容均开箱即用.

## 端点

| 路径 | 提供的内容 |
| --- | --- |
| `/llms.txt` | 面向 LLM 的所有页面索引. ([nuxt-llms](https://github.com/nuxt-content/nuxt-llms)) |
| `/llms-full.txt` | 将所有页面的内容合并在一个文件中. |
| `/raw/<path>.md` | 页面的 Markdown 源码. 页面也会通过 `<link rel="alternate">` 链接到它. |
| `/mcp` | 一个 [Model Context Protocol](https://modelcontextprotocol.io/) 服务器. |
| `/.well-known/mcp/server-card.json` | 让 MCP 客户端发现服务器的卡片. |
| `/openapi.json` | 为智能体描述的上述路由. |

站点还会生成 `sitemap.xml`, `robots.txt` 以及 [schema.org](/api/configuration/shadcn-docs#seo) 数据.

## MCP 服务器

MCP 服务器提供两个工具:

- `list-pages`: 列出所有语言 (或指定 `locale`) 中的页面, 包括标题, 描述和路径.
- `get-page`: 根据路径返回某个页面的 Markdown, 例如 `/getting-started/installation`.

要使用它, 请将服务器 URL 添加到你的 MCP 客户端:

```json [mcp.json]
{
  "mcpServers": {
    "my-docs": {
      "url": "https://your-site.com/mcp"
    }
  }
}
```

在 `nuxt.config.ts` 中将 `mcp.enabled` 设置为 `false` 可关闭服务器.

```ts [nuxt.config.ts]
export default defineNuxtConfig({
  mcp: {
    enabled: false,
  },
});
```

## 页面操作

每个文档页面的标题旁都有一个**复制页面**按钮. 它会将页面复制为 Markdown. 其菜单还可以复制 Markdown 链接, 打开 Markdown, 向 ChatGPT 或 Claude 询问该页面, 以及复制 MCP 服务器 URL.
