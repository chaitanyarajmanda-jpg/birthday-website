// Deterministic seeded pseudo-random generator (mulberry32).
// Using a fixed seed keeps server and client renders identical,
// which prevents hydration mismatches for particle/decoration arrays.
export function mulberry32(seed: number) {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * Build an array of `count` items using a seeded RNG.
 * `factory` receives the rng function and the index.
 */
export function seededArray<T>(
  count: number,
  seed: number,
  factory: (rng: () => number, index: number) => T,
): T[] {
  const rng = mulberry32(seed)
  return Array.from({ length: count }, (_, i) => factory(rng, i))
}
