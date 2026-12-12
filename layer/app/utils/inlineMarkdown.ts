import type { MDCNode, MDCRoot } from '@nuxtjs/mdc';

const INLINE_MDC_COMPONENT_RE = /^:([a-z][\w-]*)\{([^}]*)\}/i;
const ATTR_RE = /([a-z][\w-]*)(?:=(?:"([^"]*)"|'([^']*)'|([^\s}]+)))?/gi;

const COMPONENT_ALIASES: Record<string, string> = {
  icon: 'smart-icon',
  kbd: 'prose-kbd',
};

function parseMdcAttrs(raw: string): Record<string, string | boolean> {
  const props: Record<string, string | boolean> = {};
  for (const match of raw.matchAll(ATTR_RE)) {
    const key = match[1];
    if (!key) {
      continue;
    }
    const value = match[2] ?? match[3] ?? match[4];
    props[key] = value === undefined ? true : value;
  }
  return props;
}

function findClosing(input: string, from: number, marker: string): number {
  let index = input.indexOf(marker, from);
  while (index !== -1 && input[index - 1] === '\\') {
    index = input.indexOf(marker, index + marker.length);
  }
  return index;
}

function findMatchingBracket(input: string, openIndex: number): number {
  let depth = 0;
  for (let i = openIndex; i < input.length; i++) {
    if (input[i] === '\\') {
      i++;
      continue;
    }
    if (input[i] === '[') {
      depth++;
    } else if (input[i] === ']') {
      depth--;
      if (depth === 0) {
        return i;
      }
    }
  }
  return -1;
}

function parseInlineNodes(input: string): MDCNode[] {
  const nodes: MDCNode[] = [];
  let text = '';

  const flushText = () => {
    if (text) {
      nodes.push({ type: 'text', value: text });
      text = '';
    }
  };

  let i = 0;
  while (i < input.length) {
    const ch = input[i]!;

    // Backslash escape
    if (ch === '\\' && i + 1 < input.length) {
      text += input[i + 1];
      i += 2;
      continue;
    }

    // Inline code: `code`
    if (ch === '`') {
      const end = input.indexOf('`', i + 1);
      if (end !== -1) {
        flushText();
        nodes.push({
          type: 'element',
          tag: 'code',
          props: {},
          children: [{ type: 'text', value: input.slice(i + 1, end) }],
        });
        i = end + 1;
        continue;
      }
    }

    // Link: [label](href)
    if (ch === '[') {
      const closeBracket = findMatchingBracket(input, i);
      if (closeBracket !== -1 && input[closeBracket + 1] === '(') {
        const closeParen = findClosing(input, closeBracket + 2, ')');
        if (closeParen !== -1) {
          flushText();
          const label = input.slice(i + 1, closeBracket);
          const href = input.slice(closeBracket + 2, closeParen).trim();
          nodes.push({
            type: 'element',
            tag: 'a',
            props: { href },
            children: parseInlineNodes(label),
          });
          i = closeParen + 1;
          continue;
        }
      }
    }

    // Strong: **text** or __text__
    if ((ch === '*' && input[i + 1] === '*') || (ch === '_' && input[i + 1] === '_')) {
      const marker = ch + ch;
      const end = findClosing(input, i + 2, marker);
      if (end !== -1 && end > i + 2) {
        flushText();
        nodes.push({
          type: 'element',
          tag: 'strong',
          props: {},
          children: parseInlineNodes(input.slice(i + 2, end)),
        });
        i = end + 2;
        continue;
      }
    }

    // Strikethrough: ~~text~~
    if (ch === '~' && input[i + 1] === '~') {
      const end = findClosing(input, i + 2, '~~');
      if (end !== -1 && end > i + 2) {
        flushText();
        nodes.push({
          type: 'element',
          tag: 'del',
          props: {},
          children: parseInlineNodes(input.slice(i + 2, end)),
        });
        i = end + 2;
        continue;
      }
    }

    // Emphasis: *text* or _text_ (ignore underscores inside words like `foo_bar_baz`)
    if (ch === '*' || (ch === '_' && (i === 0 || !/\w/.test(input[i - 1]!)))) {
      const end = findClosing(input, i + 1, ch);
      if (end !== -1 && end > i + 1 && (ch === '*' || !/\w/.test(input[end + 1] ?? ''))) {
        flushText();
        nodes.push({
          type: 'element',
          tag: 'em',
          props: {},
          children: parseInlineNodes(input.slice(i + 1, end)),
        });
        i = end + 1;
        continue;
      }
    }

    // Inline MDC component: :icon{name="lucide:rocket"}
    if (ch === ':' && (i === 0 || !/\w/.test(input[i - 1]!))) {
      const match = INLINE_MDC_COMPONENT_RE.exec(input.slice(i));
      if (match && match[1]) {
        const rawTag = match[1].toLowerCase();
        const tag = COMPONENT_ALIASES[rawTag] ?? rawTag;
        flushText();
        nodes.push({
          type: 'element',
          tag,
          props: match[2] ? parseMdcAttrs(match[2]) : {},
          children: [],
        });
        i += match[0].length;
        continue;
      }
    }

    text += ch;
    i++;
  }

  flushText();
  return nodes;
}

/**
 * Lightweight client-side fallback for single-line inline markdown/MDC
 * (links, strong, emphasis, inline code, strikethrough, inline `:tag{...}`).
 * Server renders use full `@nuxtjs/mdc` `parseMarkdown`, keeping remark/rehype
 * and Shiki out of the client bundle.
 */
export function parseInlineMarkdown(value: string): MDCRoot {
  return {
    type: 'root',
    children: [
      {
        type: 'element',
        tag: 'p',
        props: {},
        children: parseInlineNodes(value),
      },
    ],
  };
}
