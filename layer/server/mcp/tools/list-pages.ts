import type { ServerLocaleConfig } from '../../utils/content';
import { z } from 'zod';
import { listAgentPages } from '#agent-discovery';
import { normalizeLocale } from '../../../utils/locale';
import {
  getAvailableLocales,
  getDefaultLocale,
  getI18nStrategy,
  getLocaleFromPath,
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
    const publicConfig = useRuntimeConfig(event).public as unknown as ServerLocaleConfig;
    const availableLocales = getAvailableLocales(publicConfig);
    const defaultLocale = getDefaultLocale(publicConfig, availableLocales);
    const strategy = getI18nStrategy(publicConfig);

    // Agents may pass a BCP 47 tag from `<html lang>`, such as `zh-CN`
    const requestedLocale = locale ? normalizeLocale(locale) : undefined;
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
      .filter(page => !requestedLocale || !availableLocales.includes(requestedLocale) || page.locale === requestedLocale);
  },
});
