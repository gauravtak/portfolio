import { describe, expect, it } from "vitest";
import { buildShape, SHAPES, type ShapeName } from ".";

const COUNT = 500;
const names = Object.keys(SHAPES) as ShapeName[];

describe("particle shapes", () => {
  it.each(names)("%s gives one finite point per particle", (name) => {
    const positions = buildShape(name, COUNT);
    expect(positions).toHaveLength(COUNT * 3);
    expect(positions.every(Number.isFinite)).toBe(true);
  });

  it.each(names.filter((name) => name !== "cloud"))("%s stays small enough to fit on screen", (name) => {
    const furthest = Math.max(...buildShape(name, COUNT).map(Math.abs));
    expect(furthest).toBeLessThanOrEqual(3.1);
  });

  it("builds the same shape every time", () => {
    expect(buildShape("globe", COUNT)).toEqual(buildShape("globe", COUNT));
  });
});
