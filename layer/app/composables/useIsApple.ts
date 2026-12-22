/**
 * Whether the visitor is on an Apple platform, for keyboard shortcut labels.
 * The server cannot know, so this is `false` until mounted and hydration always matches.
 */
export function useIsApple() {
  const isApple = ref(false);
  onMounted(() => {
    isApple.value = /mac|iphone|ipad|ipod/i.test(navigator.userAgent);
  });
  return isApple;
}
