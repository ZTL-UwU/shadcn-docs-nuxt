import { DEFAULT_RADIUS, DEFAULT_THEME, isThemeColor, isValidRadius, RADIUS_COOKIE, THEME_COOKIE, themeNames, themeRadii } from '../lib/themes';

/**
 * Prerendered pages are identical for every visitor, so the server cannot
 * read the theme cookies. This inline script applies them before first
 * paint; `useThemes().htmlAttrs` takes over after hydration.
 */
export default defineNuxtPlugin(() => {
  const appConfig = useAppConfig();
  if (appConfig.theme?.customizable === false) {
    return;
  }

  const fallbackTheme = isThemeColor(appConfig.theme?.color) ? appConfig.theme.color : DEFAULT_THEME;
  const fallbackRadius = isValidRadius(appConfig.theme?.radius) ? appConfig.theme.radius : DEFAULT_RADIUS;
  const options = JSON.stringify({
    themeCookie: THEME_COOKIE,
    radiusCookie: RADIUS_COOKIE,
    themes: themeNames,
    radii: themeRadii,
    theme: fallbackTheme,
    radius: fallbackRadius,
  });

  const script = `(function(o){try{var c={};document.cookie.split('; ').forEach(function(p){var i=p.indexOf('=');if(i>0)c[decodeURIComponent(p.slice(0,i))]=decodeURIComponent(p.slice(i+1))});var h=document.documentElement,t=c[o.themeCookie],r=Number(c[o.radiusCookie]);if(t&&o.themes.indexOf(t)>-1)h.setAttribute('data-theme',t);if(c[o.radiusCookie]!=null&&o.radii.indexOf(r)>-1)h.style.setProperty('--radius',r+'rem')}catch(e){}})(${options})`;

  useHead({
    script: [{ key: 'shadcn-docs-theme', innerHTML: script, tagPosition: 'head' }],
  });
});
