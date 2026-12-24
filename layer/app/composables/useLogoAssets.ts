import { showToast } from '../utils/toast';

export interface LogoAssetAction {
  label: string;
  icon: string;
  onSelect: () => void | Promise<void>;
}

type AssetKind = 'logo' | 'wordmark';

const SVG_FILL = /fill="(?:black|white|#[0-9a-f]{3,8}|rgba?\([^)]*\))"/gi;

function extensionOf(url: string): string {
  const match = /\.([a-z0-9]+)(?:[?#]|$)/i.exec(url);
  return match?.[1] ? `.${match[1].toLowerCase()}` : '.png';
}

function slugify(value: string): string {
  return value.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'brand';
}

function saveFile(href: string, filename: string) {
  const anchor = document.createElement('a');
  anchor.href = href;
  anchor.download = filename;
  anchor.rel = 'noopener';
  anchor.style.display = 'none';
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
}

/**
 * Resolves the header logo and wordmark from `appConfig.header.logo` and
 * builds the brand asset actions shown in the logo's context menu
 * (copy as SVG, download, link to the brand assets page).
 */
export function useLogoAssets() {
  const appConfig = useAppConfig();
  const colorMode = useColorMode();
  const { t } = useShadcnDocsI18n();
  const { copy } = useCopy();
  const assetUrl = useAssetUrl();

  const logo = computed(() => appConfig.header?.logo);
  const brandName = computed(() => appConfig.header?.title || logo.value?.alt || '');

  const hasLogo = computed(() => !!(logo.value?.light || logo.value?.dark));
  const hasWordmark = computed(() => !!(logo.value?.wordmark?.light || logo.value?.wordmark?.dark));
  const showWordmark = computed(() => logo.value?.display === 'wordmark' && hasWordmark.value);

  /** Image shown in the header for each color mode (switched by CSS, never by JS). */
  const headerImages = computed(() => {
    const source = showWordmark.value ? logo.value?.wordmark : logo.value;
    const light = source?.light || source?.dark || '';
    const dark = source?.dark || source?.light || '';
    return { light: assetUrl(light), dark: assetUrl(dark) };
  });

  function urlFor(kind: AssetKind): string {
    const source = kind === 'wordmark' ? logo.value?.wordmark : logo.value;
    const isDark = colorMode.value === 'dark';
    return assetUrl((isDark ? source?.dark || source?.light : source?.light || source?.dark) || '');
  }

  const isSvg = (url: string) => /\.svg(?:[?#]|$)/i.test(url);

  async function readSvg(kind: AssetKind): Promise<string | undefined> {
    try {
      const response = await fetch(new URL(urlFor(kind), window.location.href));
      return response.ok ? await response.text() : undefined;
    } catch {
      return undefined;
    }
  }

  /** Recolors hard-coded fills so the pasted SVG follows the surrounding text color. */
  function toPasteableSvg(svg: string, kind: AssetKind): string {
    const title = `${brandName.value} ${kind === 'logo' ? 'Logo' : 'Wordmark'}`.trim();
    return svg
      .replace(SVG_FILL, 'fill="currentColor"')
      .replace(/<svg\b([^>]*)>/i, `<svg$1><title>${title}</title>`);
  }

  async function loadPasteableSvg(kind: AssetKind): Promise<string> {
    const svg = await readSvg(kind);
    if (!svg) {
      throw new Error(`Could not load the ${kind}`);
    }
    return toPasteableSvg(svg, kind);
  }

  function copyAsset(kind: AssetKind) {
    return copy(loadPasteableSvg(kind), {
      success: t(kind === 'logo' ? 'logo.logoCopied' : 'logo.wordmarkCopied'),
      error: t(kind === 'logo' ? 'logo.copyLogoFailed' : 'logo.copyWordmarkFailed'),
    });
  }

  async function download(kind: AssetKind) {
    const url = urlFor(kind);
    const filename = `${slugify(brandName.value)}-${kind}${extensionOf(url)}`;
    if (isSvg(url)) {
      const svg = await readSvg(kind);
      if (!svg) {
        await showToast('error', t(kind === 'logo' ? 'logo.copyLogoFailed' : 'logo.copyWordmarkFailed'));
        return;
      }
      const objectUrl = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
      saveFile(objectUrl, filename);
      URL.revokeObjectURL(objectUrl);
    } else {
      saveFile(url, filename);
    }
    await showToast('success', t(kind === 'logo' ? 'logo.logoDownloaded' : 'logo.wordmarkDownloaded'));
  }

  /** Context menu groups; each inner array is separated from the next. */
  const actions = computed<LogoAssetAction[][]>(() => {
    if (!hasLogo.value && !hasWordmark.value) {
      return [];
    }

    const groups: LogoAssetAction[][] = [];
    const copyGroup: LogoAssetAction[] = [];
    if (isSvg(logo.value?.light || logo.value?.dark || '')) {
      copyGroup.push({ label: t('logo.copyLogo'), icon: 'lucide:copy', onSelect: () => copyAsset('logo') });
    }
    if (hasWordmark.value && isSvg(logo.value?.wordmark?.light || logo.value?.wordmark?.dark || '')) {
      copyGroup.push({ label: t('logo.copyWordmark'), icon: 'lucide:copy', onSelect: () => copyAsset('wordmark') });
    }
    if (copyGroup.length) {
      groups.push(copyGroup);
    }

    const downloadGroup: LogoAssetAction[] = [];
    if (hasLogo.value) {
      downloadGroup.push({ label: t('logo.downloadLogo'), icon: 'lucide:download', onSelect: () => download('logo') });
    }
    if (hasWordmark.value) {
      downloadGroup.push({ label: t('logo.downloadWordmark'), icon: 'lucide:download', onSelect: () => download('wordmark') });
    }
    groups.push(downloadGroup);

    const brandAssetsUrl = logo.value?.brandAssetsUrl;
    if (brandAssetsUrl) {
      groups.push([{
        label: t('logo.brandAssets'),
        icon: 'lucide:palette',
        onSelect: () => {
          window.open(brandAssetsUrl, '_blank', 'noopener');
        },
      }]);
    }

    return groups;
  });

  return {
    hasLogo,
    hasWordmark,
    showWordmark,
    headerImages,
    brandName,
    actions,
  };
}
