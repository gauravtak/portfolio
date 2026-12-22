import { describe, expect, it } from "vitest";
import { bakePositions, staggerEase } from "./morph";

describe("staggerEase", () => {
  it("starts at 0 and ends at 1 for every particle", () => {
    for (const seed of [0, 0.5, 1]) {
      expect(staggerEase(0, seed)).toBe(0);
      expect(staggerEase(1, seed)).toBeCloseTo(1);
    }
  });

  it("delays particles with a larger seed", () => {
    expect(staggerEase(0.5, 1)).toBeLessThan(staggerEase(0.5, 0));
  });
});

describe("bakePositions", () => {
  const seeds = new Float32Array(4);

  it("moves to the target once the morph has finished", () => {
    const from = new Float32Array([0, 0, 0]);
    bakePositions(from, new Float32Array([1, 2, 3]), seeds, 1);
    expect(Array.from(from)).toEqual([1, 2, 3]);
  });

  it("leaves positions alone before the morph has started", () => {
    const from = new Float32Array([4, 5, 6]);
    bakePositions(from, new Float32Array([1, 2, 3]), seeds, 0);
    expect(Array.from(from)).toEqual([4, 5, 6]);
  });
});
