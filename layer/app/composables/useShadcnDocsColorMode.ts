export function useShadcnDocsColorMode() {
  const appConfig = useAppConfig();
  const forced = appConfig.docs?.colorMode;

  return {
    forced: forced === 'light' || forced === 'dark' ? forced : undefined,
  };
}
