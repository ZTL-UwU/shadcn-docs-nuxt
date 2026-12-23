import { parsePath, withLeadingSlash, withoutTrailingSlash } from 'ufo';
import { z } from 'zod';
import { getAgentDocument } from '#agent-discovery';
import { getLocaleRedirect } from '../../../utils/locale';
import { getServerLocaleContext, isNavigationPath } from '../../utils/content';

function hasTraversalSegment(input: string): boolean {
  let decoded = input;
  try {
    decoded = decodeURIComponent(input);
  } catch {
    // Keep raw value when percent-encoding is malformed
  }
  return /(?:^|[/\\])\.\.(?:[/\\]|$)/.test(input) || /(?:^|[/\\])\.\.(?:[/\\]|$)/.test(decoded);
}

export default defineMcpTool({
  description: `Retrieves the full markdown content and metadata of a specific documentation page.

WHEN TO USE: Use this tool when you know the exact route path of a documentation page (for example "/getting-started/installation" or "/zh-cn/getting-started/installation").

WHEN NOT TO USE: If you do not know the exact path yet, call list-pages first to discover available routes.

WORKFLOW: Returns the page title, path, description, full markdown body, and canonical URL.`,
  annotations: {
    readOnlyHint: true,
    destructiveHint: false,
    idempotentHint: true,
    openWorldHint: false,
  },
  inputSchema: {
    path: z.string().describe(
      'The page route path from list-pages or provided by the user (e.g., "/getting-started/installation" or "/zh-cn/getting-started/installation")',
    ),
  },
  inputExamples: [
    { path: '/getting-started/introduction' },
    { path: '/zh-cn/getting-started/introduction' },
  ],
  cache: '1h',
  handler: async ({ path }) => {
    const raw = path.trim();
    if (!raw) {
      throw createError({
        statusCode: 400,
        message: 'Path is required (e.g., "/getting-started/introduction"). Call list-pages to discover available paths.',
      });
    }

    if (hasTraversalSegment(raw)) {
      throw createError({ statusCode: 404, message: 'Page not found' });
    }

    const event = useEvent();
    const { availableLocales, defaultLocale, strategy } = getServerLocaleContext(event);
    const pathname = withoutTrailingSlash(withLeadingSlash(parsePath(raw).pathname)) || '/';
    const normalizedPath = getLocaleRedirect(pathname, availableLocales, defaultLocale, strategy) || pathname;

    if (isNavigationPath(normalizedPath)) {
      throw createError({ statusCode: 404, message: 'Page not found' });
    }

    // Resolves the same markdown bytes `/raw/<path>.md` serves, in-process.
    const document = await getAgentDocument(event, normalizedPath);

    if (!document) {
      throw createError({ statusCode: 404, message: 'Page not found' });
    }

    if ('redirect' in document) {
      throw createError({
        statusCode: 404,
        message: `${normalizedPath} is a section, try ${document.redirect}`,
      });
    }

    return {
      title: document.title,
      path: normalizedPath,
      description: document.description,
      content: document.markdown,
      url: document.canonicalUrl,
    };
  },
});
