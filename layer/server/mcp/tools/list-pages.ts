import { z } from 'zod';
import { listAgentPages } from '#agent-discovery';
import { normalizeLocale } from '../../../utils/locale';
import {
  getLocaleFromPath,
  getServerLocaleContext,
  isLandingPath,
  isNavigationPath,
} from '../../utils/content';

export default defineMcpTool({
  description: `Lists all available documentation pages with their titles, descriptions, paths, and URLs.

WHEN TO USE: Use this tool when you need to explore or search for documentation on a topic and do not yet know the exact page path. Common scenarios:
- Discovering available guides, components, or configuration pages
- Understanding the overall documentation structure
- Finding pages in a specific locale (for example "en" or "zh-cn")

WHEN NOT TO USE: If you already know the exact page path (for example "/getting-started/installation"), call get-page directly instead.

WORKFLOW: Call list-pages to locate relevant paths, then call get-page to retrieve the full markdown of the pages you need.

OUTPUT: Returns a structured list containing:
- title: Human-readable page title
- path: Exact route path to pass to get-page
- description: Short summary of the page
- locale: Locale code when i18n is enabled
- url: Full canonical URL`,
  annotations: {
    readOnlyHint: true,
    destructiveHint: false,
    idempotentHint: true,
    openWorldHint: false,
  },
  inputSchema: {
    locale: z.string().optional().describe('Optional locale code to filter pages by (e.g., "en", "zh-cn")'),
  },
  inputExamples: [
    { locale: 'en' },
    { locale: 'zh-cn' },
    {},
  ],
  cache: '1h',
  handler: async ({ locale }) => {
    const event = useEvent();
    const { availableLocales, defaultLocale, strategy } = getServerLocaleContext(event);

    // Agents may pass a BCP 47 tag from `<html lang>`, such as `zh-CN`
    const requestedLocale = locale?.trim() ? normalizeLocale(locale.trim()) : undefined;
    if (requestedLocale && availableLocales.length > 0 && !availableLocales.includes(requestedLocale)) {
      throw createError({
        statusCode: 400,
        message: `Unknown locale "${locale}". Available locales: ${availableLocales.join(', ')}`,
      });
    }

    const pages = await listAgentPages(event);

    return pages
      .filter(page => !isNavigationPath(page.route) && !isLandingPath(page.route, availableLocales, defaultLocale, strategy))
      .map(page => ({
        title: page.title,
        path: page.route,
        description: page.description,
        locale: getLocaleFromPath(page.route, availableLocales, defaultLocale, strategy),
        url: page.url,
      }))
      .filter(page => !requestedLocale || !availableLocales.length || page.locale === requestedLocale);
  },
});
