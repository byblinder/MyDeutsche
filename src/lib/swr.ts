const store = new Map<string, unknown>();
let generation = 0;

/**
 * Stale-while-revalidate for read-mostly data: returns the cached value right
 * away (and refreshes it in the background) so switching sections feels
 * instant. Whoever mutates the data must call `invalidate` with its key prefix.
 */
export async function swr<T>(key: string, fetcher: () => Promise<T>): Promise<T> {
  const started = generation;
  const save = (v: T) => {
    // A mutation landed while this request was in flight: do not cache stale data.
    if (started === generation) store.set(key, v);
  };
  if (store.has(key)) {
    fetcher().then(save).catch(() => {});
    return store.get(key) as T;
  }
  const value = await fetcher();
  save(value);
  return value;
}

/** Drops every cached entry whose key starts with `prefix` (all of them if omitted). */
export function invalidate(prefix = "") {
  generation++;
  for (const key of [...store.keys()]) {
    if (key.startsWith(prefix)) store.delete(key);
  }
}
