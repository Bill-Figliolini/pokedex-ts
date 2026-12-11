//Cases that need to be handled:
// Add
// Get Added
// Add Overwrite
// Get Empty

import { afterEach, expect, test } from "vitest";
import { PokeCache } from "./pokecache.js";

let cache: PokeCache;

afterEach(() => {
  cache.stopReapLoop();
});

test("get empty returns undefined", () => {
  cache = new PokeCache(1000);

  expect(cache.get("test")).toBe(undefined);
});

test("add key value pair stores value at key", () => {
  cache = new PokeCache(1000);
  const value = "Value";
  const key = "Key";

  cache.add(key, value);

  expect(cache.get(key)).toBe(value);
});

test("add two values at same key saves newest value", () => {
  cache = new PokeCache(1000);
  const oldValue = "Value";
  const newValue = "NewValue";
  const key = "Key";

  cache.add(key, oldValue);
  cache.add(key, newValue);

  expect(cache.get(key)).toBe(newValue);
});

test("addition of multiple keys do not overwrite eachother", () => {
  cache = new PokeCache(1000);
  const keys: string[] = [];

  for (let i = 1; i <= 10; i++) {
    const key = `Key${i}`;
    cache.add(key, i);
    keys.push(key);
  }

  for (const [index, key] of keys.entries()) {
    const value = index + 1;
    expect(cache.get(key)).toBe(value);
  }
});

test("falsy values are accepted", () => {
  cache = new PokeCache(1000);

  cache.add("string", "");
  cache.add("number", 0);
  cache.add("bool", false);
  cache.add("null", null);

  expect(cache.get("string")).toBe("");
  expect(cache.get("number")).toBe(0);
  expect(cache.get("bool")).toBe(false);
  expect(cache.get("null")).toBe(null);
});

test("fresh entries stay available", async () => {
  cache = new PokeCache(100);
  const value = "Value";
  const key = "Key";

  cache.add(key, value);

  await expect
    .poll(() => cache.get(key), { timeout: 300, interval: 20 })
    .toBe(value);
});

test("expired entries are removed", async () => {
  cache = new PokeCache(100);
  const value = "Value";
  const key = "Key";

  cache.add(key, value);

  await expect
    .poll(() => cache.get(key), { timeout: 300, interval: 20 })
    .toBe(undefined);
});
