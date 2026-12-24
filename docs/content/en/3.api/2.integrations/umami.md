---
title: Umami
icon: lucide:cloud
description: Integration for Umami analytics.
---

v2 no longer ships an Umami option. Adding [Umami Analytics](https://umami.is/) takes one small plugin in your app, which is how this site does it. Add your Umami `data-website-id` to `nuxt.config.ts`.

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

## Parameters

::field-group
  ::field{name="websiteId" type="string"}
  The _Website ID_ from umami dashboard. The script is only added when it is set.
  ::
  ::field{name="scriptUrl" type="string" default-value="https://cloud.umami.is/script.js"}
  The link src in the tracking code. Change it for a self-hosted Umami.
  ::
::

::note
You can also use the [Nuxt Scripts](https://scripts.nuxt.com/scripts/analytics/umami-analytics) module or [nuxt-umami](https://github.com/ijkml/nuxt-umami) instead.
::
