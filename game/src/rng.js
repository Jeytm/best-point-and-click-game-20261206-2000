// A tiny seeded random source. Every twinkle, firefly and cobble in the scene
// comes from one stream, so the same seed always paints the same square —
// the screenshots are reproducible, and the live game never flickers oddly.
export function makeRng(seed) {
  let state = seed >>> 0;
  if (state === 0) state = 0x9e3779b9;
  return function next() {
    // xorshift32: cheap, deterministic, good enough for decoration.
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    state >>>= 0;
    return state / 4294967296;
  };
}

// Pick `count` items from a range without replacement, using `rng`.
export function sampleIndices(rng, count, max) {
  const pool = [];
  for (let i = 0; i < max; i += 1) pool.push(i);
  const out = [];
  for (let i = 0; i < count && pool.length > 0; i += 1) {
    const at = Math.floor(rng() * pool.length);
    out.push(pool.splice(at, 1)[0]);
  }
  return out;
}
