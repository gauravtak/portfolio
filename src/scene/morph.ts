// Must match the stagger() function in shaders.ts
export const STAGGER = 0.4;

export function staggerEase(progress: number, seed: number): number {
  const local = Math.min(1, Math.max(0, progress * (1 + STAGGER) - seed * STAGGER));
  return local * local * (3 - 2 * local);
}

// Freezes a half-finished morph so the next one starts without a jump
export function bakePositions(
  from: Float32Array,
  to: Float32Array,
  seeds: Float32Array,
  progress: number,
): void {
  for (let index = 0; index < from.length; index++) {
    const seed = seeds[Math.floor(index / 3) * 4];
    from[index] += (to[index] - from[index]) * staggerEase(progress, seed);
  }
}
