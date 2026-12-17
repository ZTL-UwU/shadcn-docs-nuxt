import { z } from 'zod';
import { getAgentDocument } from '#agent-discovery';
import { isNavigationPath } from '../../utils/content';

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
    if (isNavigationPath(path)) {
      throw createError({ statusCode: 404, message: 'Page not found' });
    }

    // Resolves the same markdown bytes `/raw/<path>.md` serves, in-process.
    const document = await getAgentDocument(useEvent(), path);

    if (!document) {
      throw createError({ statusCode: 404, message: 'Page not found' });
    }

    if ('redirect' in document) {
      throw createError({
        statusCode: 404,
        message: `${path} is a section, try ${document.redirect}`,
      });
    }

    return {
      title: document.title,
      path,
      description: document.description,
      content: document.markdown,
      url: document.canonicalUrl,
    };
  },
});
