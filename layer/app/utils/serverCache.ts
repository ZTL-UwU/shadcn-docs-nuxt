const serverCaches = import.meta.server && !import.meta.dev
  ? new Map<string, Map<string, Promise<unknown>>>()
  : undefined;

/**
 * Memoizes immutable server-side content/markdown queries in production memory.
 * Disabled in dev mode (so content HMR always reads fresh data) and on the client.
 */
export function cachedServerQuery<T>(
  namespace: string,
  key: string,
  loader: () => Promise<T>,
  limit = 500,
): Promise<T> {
  if (!serverCaches) {
    return loader();
  }
  let store = serverCaches.get(namespace);
  if (!store) {
    store = new Map();
    serverCaches.set(namespace, store);
  }
  let pending = store.get(key) as Promise<T> | undefined;
  if (!pending) {
    if (store.size >= limit) {
      store.clear();
    }
    pending = loader().catch((error) => {
      store.delete(key);
      throw error;
    });
    store.set(key, pending);
  }
  return pending;
}
