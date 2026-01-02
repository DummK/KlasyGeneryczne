export class CacheEntry<T> {
    constructor(public value: T, public createdAt = Date.now()) {}
    isExpired(ttl: number) {
        return Date.now() - this.createdAt > ttl;
    }
}

export class Cache<K, V> {
    private store = new Map<K, CacheEntry<V>>();
    private hits = 0;
    private misses = 0;
    private timer?: ReturnType<typeof setInterval>;

    constructor(private ttl: number, private interval = 1000) {}

    startCleanup() {
        if (!this.timer)
            this.timer = setInterval(() => this.cleanup(), this.interval);
    }

    stopCleanup() {
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = undefined;
        }
    }

    set(key: K, value: V) {
        this.store.set(key, new CacheEntry(value));
    }

    get(key: K): V | undefined {
        const e = this.store.get(key);
        if (!e || e.isExpired(this.ttl)) {
            this.store.delete(key);
            this.misses++;
            return undefined;
        }
        this.hits++;
        return e.value;
    }

    size() {
        return this.store.size;
    }

    stats() {
        const t = this.hits + this.misses;
        return { hits: this.hits, misses: this.misses, hitRate: t ? this.hits / t : 0 };
    }

    private cleanup() {
        for (const [k, v] of this.store)
            if (v.isExpired(this.ttl)) this.store.delete(k);
    }
}

type User = { id: string; email: string };
type Product = { id: number; price: number };

const userCache = new Cache<string, User>(2000);
userCache.set("u1", { id: "u1", email: "a@a.pl" });

const productCache = new Cache<number, Product>(2000);
productCache.set(1, { id: 1, price: 99 });

console.log(userCache.get("u1"));
console.log(productCache.get(1));

setTimeout(() => {
    console.log(userCache.get("u1")); // undefined (expired)
    console.log(userCache.stats());
}, 2500);