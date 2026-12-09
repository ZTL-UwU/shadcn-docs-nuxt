export default defineNuxtPlugin(() => {
  const { umami } = useRuntimeConfig().public;
  const websiteId = umami?.websiteId?.trim();
  if (!websiteId) {
    return;
  }

  const scriptUrl = umami?.scriptUrl?.trim() || 'https://cloud.umami.is/script.js';

  useHead({
    script: [
      {
        'key': 'umami-analytics',
        'src': scriptUrl,
        'defer': true,
        'data-website-id': websiteId,
      },
    ],
  });
});
