---
title: Umami
icon: lucide:cloud
description: Umami 分析的集成.
---

v2 不再提供 Umami 选项. 添加 [Umami Analytics](https://umami.is/) 只需在你的应用中加一个小插件, 本站就是这样做的. 将你的 Umami `data-website-id` 添加到 `nuxt.config.ts` 中.

::code-group
```ts [nuxt.config.ts]
export default defineNuxtConfig({
  runtimeConfig: {
    public: {
      umami: {
        websiteId: '', // or NUXT_PUBLIC_UMAMI_WEBSITE_ID
        scriptUrl: 'https://cloud.umami.is/script.js',
      },
    },
  },
});
```

```ts [app/plugins/umami.client.ts]
export default defineNuxtPlugin(() => {
  const { umami } = useRuntimeConfig().public;
  const websiteId = umami?.websiteId?.trim();
  if (!websiteId) {
    return;
  }

  const scriptUrl = umami?.scriptUrl?.trim() || 'https://cloud.umami.is/script.js';

  useHead({
    script: [
      {
        'key': 'umami-analytics',
        'src': scriptUrl,
        'defer': true,
        'data-website-id': websiteId,
      },
    ],
  });
});
```
::

## 参数

::field-group
  ::field{name="websiteId" type="string"}
  umami 仪表盘中的 _Website ID_. 只有设置后才会添加脚本.
  ::
  ::field{name="scriptUrl" type="string" default-value="https://cloud.umami.is/script.js"}
  跟踪代码中的链接 src. 自托管 Umami 时请修改它.
  ::
::

::note
你也可以改用 [Nuxt Scripts](https://scripts.nuxt.com/scripts/analytics/umami-analytics) 模块或 [nuxt-umami](https://github.com/ijkml/nuxt-umami).
::
