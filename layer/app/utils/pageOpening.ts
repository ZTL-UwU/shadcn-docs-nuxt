type MinimarkNode = string | [tag: string | null, props: Record<string, unknown>, ...children: MinimarkNode[]];

interface PageWithBody {
  title?: string;
  description?: string;
  body?: { value?: unknown };
}

function textOf(node: MinimarkNode): string {
  if (typeof node === 'string') {
    return node;
  }
  return node[0] === null ? '' : (node.slice(2) as MinimarkNode[]).map(textOf).join('');
}

const normalize = (text?: string) => (text ?? '').replace(/\s+/g, ' ').trim();

/**
 * Nuxt Content takes a missing `title` from the first `<h1>` and a missing
 * `description` from the first `<p>`, but leaves both in the body, so a plain
 * Markdown file would show them twice below a page header. The heading is
 * dropped from the body, and the paragraph, which can hold links and code,
 * stays there instead of in the header.
 */
export function withoutRepeatedOpening<T extends PageWithBody>(page: T): { header: T; content: T } {
  const nodes = page.body?.value;
  if (!Array.isArray(nodes)) {
    return { header: page, content: page };
  }

  const isElement = (node: MinimarkNode) => Array.isArray(node) && node[0] !== null && node[0] !== 'hr';
  const elements = (nodes as MinimarkNode[]).filter(isElement);

  let content = page;
  if (elements[0]?.[0] === 'h1' && normalize(textOf(elements[0])) === normalize(page.title)) {
    const heading = elements.shift();
    content = { ...page, body: { ...page.body, value: nodes.filter(node => node !== heading) } };
  }

  const repeatsDescription = !!page.description
    && elements[0]?.[0] === 'p'
    && normalize(textOf(elements[0])) === normalize(page.description);

  return {
    header: repeatsDescription ? { ...page, description: undefined } : page,
    content,
  };
}
