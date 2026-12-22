import type { Part, Rng } from "./types";

export function composeShape(count: number, rng: Rng, parts: Part[]): Float32Array {
  const total = parts.reduce((sum, part) => sum + part.weight, 0);
  const positions = new Float32Array(count * 3);
  for (let index = 0; index < count; index++) {
    let pick = rng() * total;
    const part = parts.find((candidate) => (pick -= candidate.weight) <= 0) ?? parts[parts.length - 1];
    positions.set(part.sample(rng), index * 3);
  }
  return positions;
}
