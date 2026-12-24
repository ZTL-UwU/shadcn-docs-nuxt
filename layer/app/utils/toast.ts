/**
 * Lazily loads `vue-sonner` only when a toast is actually displayed, keeping it
 * out of the initial JS payload on pages with copy buttons or theme controls.
 */
export async function showToast(kind: 'success' | 'error', message: string) {
  const { toast } = await import('vue-sonner');
  toast[kind](message);
}
