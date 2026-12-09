---
title: Blog
icon: lucide:newspaper
description: Add a blog next to your docs.
badges:
  - value: 2.0.0
---

Create a `blog/` folder in `content/` and shadcn-docs-nuxt adds a blog: an index at `/blog` with a card per post, and a page for every post with its date, authors, tags and toc. [This site's blog](/blog) is an example.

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

With [i18n](/api/configuration/i18n), each locale folder gets its own `blog/` (`content/en/blog/`, `content/zh-cn/blog/`).

## Index Page

`blog/index.md` is optional. Its `title` and `description` head the index, and its content is shown above the posts.

```md [content/blog/index.md]
---
title: Blog
description: Read the latest articles and news about the project.
---
```

## Posts

Posts are sorted by `date`, newest first. Put `<!--more-->` after the opening paragraph to use it as the excerpt on the index card.

```md [content/blog/2.v1-1.md]
---
title: v1.1
description: Changes and upgrade guide for v1.1.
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

Image zooming, color mode images and playgrounds.

<!--more-->

## 🔍 Image zooming
```

## Parameters

::field-group
  ::field{name="title" type="string"}
  Title of the post.
  ::
  ::field{name="description" type="string"}
  Description of the post.
  ::
  ::field{name="date" type="string"}
  Publication date, `YYYY-MM-DD`. Shown the same in every time zone.
  ::
  ::field{name="image" type="string"}
  Cover image of the index card. Also used as the post's OG image.
  ::
  ::field{name="tags" type="string[]"}
  Tags shown on the card and the post.
  ::
  ::field{name="authors" type="[]"}
  Authors, same as [docs pages](/getting-started/writing/pages#parameters).
  ::
  ::field{name="badges" type="[]"}
  Badges shown under the title.
  ::
  ::field{name="toc" type="boolean" default-value="true"}
  Whether to show the toc section for this post.
  ::
  ::field{name="prevNext" type="boolean" default-value="true"}
  Whether to show the links to the newer and older post.
  ::
::

## Configuration

```ts [app.config.ts]
export default defineAppConfig({
  blog: {
    title: 'Blog', // index title when there is no blog/index.md
    description: 'Read the latest articles and news about the project.',
    toc: true, // toc next to posts
    prevNext: true, // links to the newer and older post
  },
});
```

To build the blog pages yourself, create `app/pages/blog/index.vue` or `app/pages/blog/[...slug].vue`, which replace the built-in ones. To turn the blog off while keeping the folder, set `shadcnDocs.blog` to `false` in `nuxt.config.ts`.

```ts [nuxt.config.ts]
export default defineNuxtConfig({
  shadcnDocs: {
    blog: false,
  },
});
```
