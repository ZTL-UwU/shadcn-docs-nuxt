import type { Collections } from '@nuxt/content';

export type ThemeColor
  = | 'zinc'
    | 'slate'
    | 'stone'
    | 'gray'
    | 'neutral'
    | 'red'
    | 'rose'
    | 'orange'
    | 'green'
    | 'blue'
    | 'yellow'
    | 'violet';

export type PackageManager = 'npm' | 'pnpm' | 'bun' | 'yarn';

export interface PageBadge {
  value: string;
  icon?: string;
  to?: string;
  target?: string;
  type?: 'default' | 'info' | 'warning' | 'success' | 'danger' | 'lime';
  variant?: 'default' | 'secondary' | 'destructive' | 'outline';
  size?: 'sm' | 'md';
}

export interface PageAuthor {
  name: string;
  username?: string;
  avatar?: string;
  to?: string;
  target?: string;
}

export interface PageLink {
  label: string;
  icon?: string;
  to: string;
  target?: string;
}

export interface HeaderNavItem {
  title: string;
  description?: string;
  to?: string;
  target?: string;
  icon?: string;
  showLinkIcon?: boolean;
  links?: HeaderNavItem[];
}

export interface HeaderIconLink {
  icon: string;
  to: string;
  target?: string;
  label?: string;
}

export interface FooterLink {
  title?: string;
  /** Accessible name of a link that only shows an icon. */
  label?: string;
  icon?: string;
  to: string;
  target?: string;
}

export interface SeoOrganization {
  name: string;
  url?: string;
  logo?: string;
  sameAs?: string[];
  address?: Record<string, unknown>;
  contactPoint?: Record<string, unknown> | Record<string, unknown>[];
}

export type OgImageTemplateName = 'ShadcnDocs' | 'Docs' | 'Landing' | (string & {});

export interface SeoOgImageOptions {
  /**
   * Built-in (`ShadcnDocs`, `Docs`, `Landing`) or custom OG image component name.
   * @default 'ShadcnDocs'
   */
  component?: OgImageTemplateName;
  /**
   * Color scheme used by the `ShadcnDocs` OG image template.
   * @default 'light'
   */
  colorMode?: 'light' | 'dark';
}

export type SeoOgImageConfig = SeoOgImageOptions | string | false;

export interface SeoSchemaConfig {
  type?: 'SoftwareApplication' | 'Product' | 'Organization' | 'Person';
  sameAs?: string[];
  applicationCategory?: string;
  operatingSystem?: string;
  price?: number;
  priceCurrency?: string;
  organization?: SeoOrganization & {
    parentOrganization?: SeoOrganization;
  };
}

export interface DocsPageBase {
  id: string;
  path: string;
  stem: string;
  extension: string;
  title?: string;
  description?: string;
  seo?: {
    title?: string;
    description?: string;
    ogImage?: string;
    [key: string]: unknown;
  };
  body?: {
    type?: string;
    value?: unknown[];
    toc?: {
      title?: string;
      depth?: number;
      searchDepth?: number;
      links?: Array<{
        id: string;
        depth: number;
        text: string;
        children?: Array<{
          id: string;
          depth: number;
          text: string;
        }>;
      }>;
    };
  };
  links?: PageLink[];
  sitemap?: boolean;
  modifiedAt?: string;
  icon?: string;
  badges?: PageBadge[];
  navBadges?: PageBadge[];
  navTruncate?: boolean;
  authors?: PageAuthor[];
  aside?: boolean;
  toc?: boolean;
  prevNext?: boolean;
  breadcrumb?: boolean;
  editLink?: boolean;
  fullpage?: boolean;
  collapse?: boolean;
  sidebar?: {
    style?: 'default' | 'tree' | 'group';
  };
  redirect?: string;
  meta?: Record<string, unknown>;
}

/**
 * A docs page from `docs` or `docs_<locale>`.
 */
export type DocsPage = Extract<keyof Collections, 'docs' | `docs_${string}`> extends never
  ? DocsPageBase
  : Collections[Extract<keyof Collections, 'docs' | `docs_${string}`>];

export interface BlogPost extends DocsPageBase {
  date?: string | Date;
  image?: string;
  tags?: string[];
  excerpt?: Record<string, unknown>;
}

export interface ShadcnDocsAppConfig {
  docs: {
    locale: string;
    colorMode?: '' | 'light' | 'dark';
    shortcuts?: {
      toggleColorMode?: string;
    };
    loadingIndicator?: boolean;
    data?: Record<string, unknown>;
  };
  seo: {
    titleTemplate: string;
    title: string;
    description: string;
    ogImage?: SeoOgImageConfig;
    schema?: SeoSchemaConfig;
  };
  header: {
    title: string;
    showTitle?: boolean;
    showTitleInMobile?: boolean;
    border?: boolean;
    logo: {
      light: string;
      dark: string;
      alt: string;
      class?: string;
      display?: 'logo' | 'wordmark';
      wordmark?: {
        light?: string;
        dark?: string;
      };
      favicon?: string;
      brandAssetsUrl?: string;
    };
    nav?: HeaderNavItem[];
    links?: HeaderIconLink[];
  };
  navigation: {
    sub?: 'header' | 'aside';
    headerAlign?: 'start' | 'center' | 'end';
    collapse?: boolean;
    collapseLevel?: number;
    folderStyle?: 'default' | 'tree' | 'group';
  };
  socials: Record<string, string>;
  toc: {
    enable?: boolean;
    title: string;
    progressBar?: boolean;
    bottom: {
      title: string;
      links: {
        icon: string;
        label: string;
        to: string;
        target?: string;
      }[];
      iconLinks?: HeaderIconLink[];
    };
    carbonAds?: {
      enable: boolean;
      disableInDev?: boolean;
      disableInMobile?: boolean;
      fallback?: boolean;
      fallbackMessage?: string;
      code?: string;
      placement?: string;
      format?: 'cover' | 'responsive';
    };
  };
  github: {
    owner: string;
    name: string;
    url: string;
    branch: string;
    rootDir?: string;
  } | false;
  search: {
    enable?: boolean;
    fts: boolean;
    inAside?: boolean;
    style?: 'input' | 'button';
  };
  theme: {
    customizable: boolean;
    color: ThemeColor;
    radius: number;
  };
  banner: {
    enable: boolean;
    showClose?: boolean;
    /**
     * MDC string, or one string per locale code (e.g. `{ en: '…', 'zh-cn': '…' }`).
     * Changing it shows the banner again to visitors who dismissed the old one.
     */
    content: string | Record<string, string>;
    to?: string;
    target?: string;
    border?: boolean;
  };
  blog: {
    /** Index page title. Defaults to the `blog.title` UI string. */
    title?: string;
    /** Index page description. Defaults to the `blog.description` UI string. */
    description?: string;
    /** Show a table of contents next to posts. */
    toc?: boolean;
    /** Show links to the newer and older post under each post. */
    prevNext?: boolean;
  };
  footer: {
    border?: boolean;
    credits: string;
    links: FooterLink[];
  };
  prose: {
    breadcrumb?: boolean;
    imageZoom?: boolean;
    codeCopyToast?: boolean;
    pm?: PackageManager[];
    codeIcon?: Record<string, string>;
  };
}

declare module '@nuxt/schema' {
  interface AppConfig extends ShadcnDocsAppConfig {}
}

declare module 'nuxt/schema' {
  interface AppConfig extends ShadcnDocsAppConfig {}
}

export {};
