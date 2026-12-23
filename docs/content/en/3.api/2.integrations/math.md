---
icon: lucide:sigma
title: Math Equations
description: Write LaTeX in shadcn-docs-nuxt.
---

shadcn-docs-nuxt doesn't bundle a math renderer. Install the plugins you want and register them in Nuxt Content's `build.markdown` options.

::tabs{variant="line"}
  ::tabs-item{label="KaTeX"}
    ::steps
      ### Install Plugins
      :pm-install{name="remark-math rehype-katex katex" save-dev}

      ### Add Plugins to Nuxt Config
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

      ### Write LaTeX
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
      ### Install Plugins
      :pm-install{name="remark-math rehype-mathjax" save-dev}

      ### Add Plugins to Nuxt Config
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

      ### Keep Inline SVGs Inline
      Tailwind's preflight sets `svg { display: block }`, which puts inline MathJax formulas on their own line. Override it in your stylesheet:

      ```css [app/app.css]
      .math-inline svg {
        display: inline;
      }

      .math-display svg {
        margin-inline: auto;
      }
      ```

      ### Write LaTeX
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
