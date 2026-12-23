import { readFile } from 'node:fs/promises';
import process from 'node:process';
import { resolve } from 'pathe';
import { hasProtocol, withHttps } from 'ufo';

export interface PackageJsonMetadata {
  name?: string;
  description?: string;
  version?: string;
}

export function inferSiteURL(): string | undefined {
  const url
    = process.env.VERCEL_PROJECT_PRODUCTION_URL
      || process.env.VERCEL_BRANCH_URL
      || process.env.VERCEL_URL
      || process.env.URL
      || process.env.CI_PAGES_URL
      || process.env.CF_PAGES_URL;

  return url ? withHttps(url) : undefined;
}

/**
 * Resolves the site URL in the order `nuxt-site-config` does at runtime, so canonical
 * links, `llms.txt` and the sitemap agree: the explicit env var, `nuxt.config`, then
 * whatever the CI or host reports.
 */
export function resolveSiteURL(site?: unknown): string | undefined {
  const configured = typeof site === 'object' && site !== null && 'url' in site
    ? (site as { url?: unknown }).url
    : undefined;

  const explicit = process.env.NUXT_PUBLIC_SITE_URL || process.env.NUXT_SITE_URL;

  return (explicit && (hasProtocol(explicit) ? explicit : withHttps(explicit))) || (typeof configured === 'string' && configured) || inferSiteURL();
}

export async function getPackageJsonMetadata(dir: string): Promise<PackageJsonMetadata> {
  try {
    const raw = await readFile(resolve(dir, 'package.json'), 'utf-8');
    const parsed = JSON.parse(raw) as PackageJsonMetadata;
    return {
      name: parsed.name,
      description: parsed.description,
      version: parsed.version,
    };
  } catch {
    return {
      name: 'docs',
    };
  }
}
