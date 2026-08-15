import { Cache } from './pokecache.js'
import { test, expect } from "vitest"

test.concurrent.each([
    {
        key: "https://cats.com",
        val: "A Majectic Cat",
        interval: 500,
    },
    {
        key: "http://dogs.com",
        val: "Courage the corawdly dog",
        interval: 1000,
    }
])("Test Caching with Interval $interval", async ({key, val, interval}) => {
    const cache = new Cache(interval);

    cache.add(key, val);
    const cached = cache.get(key);
    expect(cached?.val).toBe(val);

    await new Promise((resolve) => setTimeout(resolve, interval * 2));
    const reaped = cache.get(key);
    expect(reaped?.val).toBe(undefined);

    cache.stopReapLoop();
})