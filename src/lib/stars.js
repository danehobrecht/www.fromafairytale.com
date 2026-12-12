// The hero's star field. A seeded generator places the stars, so every build
// draws the same sky and the page stays byte-identical between runs.

const MODULUS = 4_294_967_296;

// random returns a function that yields the same sequence of numbers in
// [0, 1) for the same seed: a linear congruential generator with the
// Numerical Recipes constants. Every product stays below 2^53, so plain
// floating-point math is exact.
function random(seed) {
  let state = seed % MODULUS;
  return () => {
    state = (state * 1_664_525 + 1_013_904_223) % MODULUS;
    return state / MODULUS;
  };
}

const round = (value, places) => Number(value.toFixed(places));

// stars returns count stars, each with a position in percent of the frame,
// a width in pixels, and one of three layers that twinkle out of step.
export function stars(count, seed) {
  const next = random(seed);
  return Array.from({ length: count }, (_, index) => ({
    left: round(next() * 100, 1),
    top: round(next() * 100, 1),
    width: round(9 + next() * 13, 1),
    layer: index % 3,
  }));
}
