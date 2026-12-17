import type { ThemeColor } from '../types';

export interface ThemeMeta {
  name: ThemeColor;
  /** `base` presets swap the whole gray scale, `accent` presets only recolor the primary tokens. */
  kind: 'base' | 'accent';
  /** Representative swatch color per mode, shown in the customizer. */
  swatch: {
    light: string;
    dark: string;
  };
}

export const themes: ThemeMeta[] = [
  { name: 'neutral', kind: 'base', swatch: { light: 'oklch(0.556 0 0)', dark: 'oklch(0.708 0 0)' } },
  { name: 'zinc', kind: 'base', swatch: { light: 'oklch(0.552 0.016 285.938)', dark: 'oklch(0.705 0.015 286.067)' } },
  { name: 'slate', kind: 'base', swatch: { light: 'oklch(0.554 0.046 257.417)', dark: 'oklch(0.704 0.04 256.788)' } },
  { name: 'stone', kind: 'base', swatch: { light: 'oklch(0.553 0.013 58.071)', dark: 'oklch(0.709 0.01 56.259)' } },
  { name: 'gray', kind: 'base', swatch: { light: 'oklch(0.551 0.027 264.364)', dark: 'oklch(0.707 0.022 261.325)' } },
  { name: 'red', kind: 'accent', swatch: { light: 'oklch(0.505 0.213 27.518)', dark: 'oklch(0.444 0.177 26.899)' } },
  { name: 'rose', kind: 'accent', swatch: { light: 'oklch(0.514 0.222 16.935)', dark: 'oklch(0.455 0.188 13.697)' } },
  { name: 'orange', kind: 'accent', swatch: { light: 'oklch(0.553 0.195 38.402)', dark: 'oklch(0.47 0.157 37.304)' } },
  { name: 'green', kind: 'accent', swatch: { light: 'oklch(0.527 0.154 150.069)', dark: 'oklch(0.448 0.119 151.328)' } },
  { name: 'blue', kind: 'accent', swatch: { light: 'oklch(0.488 0.243 264.376)', dark: 'oklch(0.424 0.199 265.638)' } },
  { name: 'yellow', kind: 'accent', swatch: { light: 'oklch(0.852 0.199 91.936)', dark: 'oklch(0.795 0.184 86.047)' } },
  { name: 'violet', kind: 'accent', swatch: { light: 'oklch(0.491 0.27 292.581)', dark: 'oklch(0.432 0.232 292.759)' } },
];

export const themeNames: ThemeColor[] = themes.map(theme => theme.name);

/** Radius presets in rem. `0.625` is the preset default. */
export const themeRadii = [0, 0.3, 0.5, 0.625, 0.75, 1] as const;

export const DEFAULT_THEME: ThemeColor = 'neutral';
export const DEFAULT_RADIUS = 0.625;

export const THEME_COOKIE = 'shadcn-docs:theme';
export const RADIUS_COOKIE = 'shadcn-docs:radius';

export function isThemeColor(value: unknown): value is ThemeColor {
  return typeof value === 'string' && (themeNames as string[]).includes(value);
}

export function isValidRadius(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= 2;
}
