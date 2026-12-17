import type { ThemeColor } from '../types';
import {
  DEFAULT_RADIUS,
  DEFAULT_THEME,
  isThemeColor,
  isValidRadius,
  RADIUS_COOKIE,
  THEME_COOKIE,
  themeRadii,
  themes,
} from '../lib/themes';

const COOKIE_OPTIONS = {
  path: '/',
  sameSite: 'lax' as const,
  maxAge: 60 * 60 * 24 * 365,
};

export type ForcedColorMode = 'light' | 'dark';
export type ColorModePreference = ForcedColorMode | 'system';

/** Returns the forced color mode configured via `appConfig.docs.colorMode`, if any. */
export function getForcedColorMode(): ForcedColorMode | undefined {
  const forced = useAppConfig().docs?.colorMode;
  return forced === 'light' || forced === 'dark' ? forced : undefined;
}

/**
 * Runtime theme state: color preset, radius and color mode.
 *
 * Color and radius live in cookies so the server renders `<html data-theme style="--radius">`
 * with the visitor's choice (no flash, and portals inherit it). Values equal to the
 * `app.config` defaults clear the cookie, so changing the defaults later still applies.
 */
export function useThemes() {
  const appConfig = useAppConfig();
  const colorMode = useColorMode();
  const forcedColorMode = getForcedColorMode();

  const themeCookie = useCookie<string | null | undefined>(THEME_COOKIE, COOKIE_OPTIONS);
  const radiusCookie = useCookie<number | null | undefined>(RADIUS_COOKIE, COOKIE_OPTIONS);

  const customizable = computed(() => appConfig.theme?.customizable !== false);
  const defaultTheme = computed<ThemeColor>(() => isThemeColor(appConfig.theme?.color) ? appConfig.theme.color : DEFAULT_THEME);
  const defaultRadius = computed(() => isValidRadius(appConfig.theme?.radius) ? appConfig.theme.radius : DEFAULT_RADIUS);

  const theme = computed<ThemeColor>({
    get: () => customizable.value && isThemeColor(themeCookie.value) ? themeCookie.value : defaultTheme.value,
    set: (value) => {
      themeCookie.value = value === defaultTheme.value ? null : value;
    },
  });

  const radius = computed<number>({
    get: () => customizable.value && isValidRadius(radiusCookie.value) ? radiusCookie.value : defaultRadius.value,
    set: (value) => {
      radiusCookie.value = value === defaultRadius.value ? null : value;
    },
  });

  const isDark = computed(() => colorMode.value === 'dark');

  const colorModePreference = computed<ColorModePreference>({
    get: () => (forcedColorMode ?? colorMode.preference) as ColorModePreference,
    set: (value) => {
      if (!forcedColorMode) {
        colorMode.preference = value;
      }
    },
  });

  const isDefault = computed(() => theme.value === defaultTheme.value && radius.value === defaultRadius.value);

  /** Attributes for `useHead({ htmlAttrs })` on the root component. */
  const htmlAttrs = {
    'data-theme': theme,
    'style': computed(() => `--radius: ${radius.value}rem;`),
  };

  function setTheme(value: ThemeColor) {
    theme.value = value;
  }

  function setRadius(value: number) {
    radius.value = value;
  }

  function reset() {
    themeCookie.value = null;
    radiusCookie.value = null;
  }

  return {
    themes,
    radii: themeRadii,
    customizable,
    theme,
    radius,
    isDark,
    colorModePreference,
    forcedColorMode,
    isDefault,
    htmlAttrs,
    setTheme,
    setRadius,
    reset,
  };
}
