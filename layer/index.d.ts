// Pulls in the AppConfig augmentation for consumers (module augmentations need an import)
import type {} from './app/types';

export type {
  BlogPost,
  DocsPage,
  DocsPageBase,
  FooterLink,
  HeaderIconLink,
  HeaderNavItem,
  OgImageTemplateName,
  PackageManager,
  PageAuthor,
  PageBadge,
  PageLink,
  SeoOgImageConfig,
  SeoOgImageOptions,
  SeoOrganization,
  SeoSchemaConfig,
  ShadcnDocsAppConfig,
  ThemeColor,
} from './app/types';

export interface ShadcnDocsNuxtConfig {
  /**
   * Enable or disable optional blog routes when a `content/blog` directory exists.
   * @default true
   */
  blog?: boolean;
}

export interface ShadcnDocsLocaleEntry {
  code: string;
  name?: string;
  language?: string;
  dir?: 'ltr' | 'rtl';
}

export interface ShadcnDocsPublicRuntimeConfig {
  version: string;
  filteredLocales: ShadcnDocsLocaleEntry[];
  defaultLocale?: string;
  i18nStrategy?: string;
}

declare module '@nuxt/schema' {
  interface NuxtConfig {
    shadcnDocs?: ShadcnDocsNuxtConfig;
  }
  interface NuxtOptions {
    shadcnDocs?: ShadcnDocsNuxtConfig;
  }
  interface PublicRuntimeConfig {
    shadcnDocs: ShadcnDocsPublicRuntimeConfig;
    mcp?: {
      route: string;
    };
  }
}

declare module 'nuxt/schema' {
  interface NuxtConfig {
    shadcnDocs?: ShadcnDocsNuxtConfig;
  }
  interface NuxtOptions {
    shadcnDocs?: ShadcnDocsNuxtConfig;
  }
  interface PublicRuntimeConfig {
    shadcnDocs: ShadcnDocsPublicRuntimeConfig;
    mcp?: {
      route: string;
    };
  }
}
