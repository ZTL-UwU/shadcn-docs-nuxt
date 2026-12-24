import { upperFirst } from 'scule';

/** Accessible name for an icon-only link without a label: `simple-icons:github` gives `Github`. */
export function iconLabel(icon?: string): string {
  return upperFirst(icon?.split(':').pop() || '');
}
