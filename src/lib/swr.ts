const store = new Map<string, unknown>();

/**
 * Stale-while-revalidate for read-mostly data: returns the cached value right
 * away (and refreshes it in the background) so switching sections feels
 * instant. Pass `fresh` after a mutation to force a real round trip.
 */
export async function swr<T>(key: string, fetcher: () => Promise<T>, fresh = false): Promise<T> {
  if (!fresh && store.has(key)) {
    fetcher()
      .then((v) => store.set(key, v))
      .catch(() => {});
    return store.get(key) as T;
  }
  const value = await fetcher();
  store.set(key, value);
  return value;
}
