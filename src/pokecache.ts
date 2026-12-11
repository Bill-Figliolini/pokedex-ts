export class PokeCache {
  #cache = new Map<string, CacheEntry<unknown>>();
  #interval: number;
  #reapIntervalId: NodeJS.Timeout | undefined;

  #reap() {
    const current_time = Date.now();
    const reaping_time = current_time - this.#interval;

    for (const entry of this.#cache) {
      if (entry[1].createdAt < reaping_time) {
        this.#cache.delete(entry[0]);
      }
    }
  }

  constructor(interval: number) {
    this.#interval = interval;
    this.#reapIntervalId = setInterval(() => this.#reap(), interval);
  }

  add<T>(key: string, value: T) {
    const entry = makeEntry(value);
    this.#cache.set(key, entry);
  }

  get<T>(key: string): T | undefined {
    const result = this.#cache.get(key);
    if (result === undefined) {
      return undefined;
    }
    return result.data as T;
  }

  async existing_or_callback<T>(
    key: string,
    callback: () => Promise<T>,
  ): Promise<T> {
    let cached_value = this.get<T>(key);
    if (cached_value === undefined) {
      const value = await callback();
      if (value !== undefined) this.add(key, value);
      cached_value = value;
    }
    return cached_value;
  }

  stopReapLoop() {
    clearInterval(this.#reapIntervalId);
    this.#reapIntervalId = undefined;
  }
}
type CacheEntry<T> = {
  data: T;
  createdAt: number;
};
function makeEntry<T>(data: T): CacheEntry<T> {
  return {
    data,
    createdAt: Date.now(),
  };
}
