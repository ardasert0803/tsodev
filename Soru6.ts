export class MemoryCache<K, V> {
  private store = new Map<K, V>();
  set(key: K, value: V): void { this.store.set(key, value); }
  get(key: K): V | undefined { return this.store.get(key); }
  clear(): void { this.store.clear(); }
}
const cache = new MemoryCache<string, number>();
cache.set('x', 42);
console.log('Soru6:', cache.get('x')); 
cache.clear();