---
title: Carbon 广告
icon: lucide:chart-line
description: 在目录部分底部投放广告.
---

**shadcn-docs-nuxt** 内置了对 [Carbon Ads](https://www.carbonads.net/) 的支持. 将你的 Carbon Ads 凭据添加到 `app.config.ts` 中, 广告就会显示在目录部分的底部.

```ts [app.config.ts]
export default defineAppConfig({
  toc: {
    enable: true,
    carbonAds: {
      enable: true,
      disableInDev: false,
      disableInMobile: false,
      fallback: false, // 当被广告拦截器阻止时是否显示备用消息
      code: 'your-carbon-code', // 也就是 'serve' 代码
      placement: 'your-carbon-placement',
      format: 'cover', // 'cover' | 'responsive'
    },
  },
});
```

:read-more{title="Carbon Ads website" to="https://www.carbonads.net/"}

### 在某些页面禁用

广告位于目录部分中, 因此在页面上关闭目录也会隐藏广告.

```md
---
title: Page Title
toc: false
---

<!-- 页面内容 -->
```

## 参数

::field-group
  ::field{name="enable" type="boolean" default-value="false"}
  Whether to turn on Carbon Ads.
  ::
  ::field{name="disableInDev" type="boolean" default-value="true"}
  Whether to disable Carbon Ads in dev environment.
  ::
  ::field{name="disableInMobile" type="boolean" default-value="false"}
  Whether to disable Carbon Ads on mobile.
  ::
  ::field{name="fallback" type="boolean" default-value="false"}
  Whether to show fallback message when blocked by ad blockers
  ::
  ::field{name="fallbackMessage" type="string" default-value="'Please support us by disabling your ad blocker.'"}
  后备消息. 默认为翻译后的界面字符串.
  ::
  ::field{name="code" type="string"}
  Carbon Ads serve code.
  ::
  ::field{name="placement" type="string"}
  Carbon Ads placement.
  ::
  ::field{name="format" type="'cover' | 'responsive'" default-value="cover"}
  Carbon Ads format.
  ::
::
