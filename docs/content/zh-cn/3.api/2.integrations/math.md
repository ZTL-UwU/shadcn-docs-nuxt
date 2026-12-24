---
icon: lucide:sigma
title: 数学公式
description: 在 shadcn-docs-nuxt 中编写 LaTeX.
---

shadcn-docs-nuxt 不内置数学公式渲染器. 安装你需要的插件, 并在 Nuxt Content 的 `build.markdown` 选项中注册它们.

::tabs{variant="line"}
  ::tabs-item{label="KaTeX"}
    ::steps
      ### 安装插件
      :pm-install{name="remark-math rehype-katex katex" save-dev}

      ### 将插件添加到 Nuxt 配置
      ```ts [nuxt.config.ts]
      export default defineNuxtConfig({
        extends: ['shadcn-docs-nuxt'],
        css: [
          'katex/dist/katex.min.css',
        ],
        content: {
          build: {
            markdown: {
              remarkPlugins: {
                'remark-math': {},
              },
              rehypePlugins: {
                'rehype-katex': {
                  options: {
                    output: 'html',
                  },
                },
              },
            },
          },
        },
      });
      ```

      ### 编写 LaTeX
      ````mdc
      #### Inline
      $E = mc^2$

      #### Centered
      When $a \ne 0$, there are two solutions to $(ax^2 + bx + c = 0)$ and they are

      $$
      x = {-b \pm \sqrt{b^2-4ac} \over 2a}
      $$

      #### Math Block
      ```math
      L = \frac{1}{2} \rho v^2 S C_L
      ```
      ````
    ::
  ::
  ::tabs-item{label="MathJax"}
    ::steps
      ### 安装插件
      :pm-install{name="remark-math rehype-mathjax" save-dev}

      ### 将插件添加到 Nuxt 配置
      ```ts [nuxt.config.ts]
      export default defineNuxtConfig({
        extends: ['shadcn-docs-nuxt'],
        content: {
          build: {
            markdown: {
              remarkPlugins: {
                'remark-math': {},
              },
              rehypePlugins: {
                'rehype-mathjax': {},
              },
            },
          },
        },
      });
      ```

      ### 保持行内 SVG 内联显示
      Tailwind 的默认样式会设置 `svg { display: block }`, 导致 MathJax 行内公式独占一行. 在样式表中覆盖它:

      ```css [app/app.css]
      .math-inline svg {
        display: inline;
      }

      .math-display svg {
        margin-inline: auto;
      }
      ```

      ### 编写 LaTeX
      ````mdc
      $E = mc^2$

      $$
      E = mc^2
      $$

      ```math
      E = mc^2
      ```
      ````
    ::
  ::
::
