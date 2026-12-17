import { readFile } from 'node:fs/promises';
import process from 'node:process';
import { resolve } from 'pathe';
import { withHttps } from 'ufo';

export interface PackageJsonMetadata {
  name?: string;
  description?: string;
  version?: string;
}

export function inferSiteURL(): string | undefined {
  const url
    = process.env.NUXT_PUBLIC_SITE_URL
      || process.env.NUXT_SITE_URL
      || process.env.VERCEL_PROJECT_PRODUCTION_URL
      || process.env.VERCEL_BRANCH_URL
      || process.env.VERCEL_URL
      || process.env.URL
      || process.env.CI_PAGES_URL
      || process.env.CF_PAGES_URL;

  return url ? withHttps(url) : undefined;
}

/**
 * Resolves `site.url` from `nuxt.config` first, falling back to CI/host env vars.
 */
export function resolveSiteURL(site?: unknown): string | undefined {
  const configured = typeof site === 'object' && site !== null && 'url' in site
    ? (site as { url?: unknown }).url
    : undefined;

  return (typeof configured === 'string' && configured) || inferSiteURL();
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
