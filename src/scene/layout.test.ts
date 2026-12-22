import { describe, expect, it } from "vitest";
import { computeLayout } from "./layout";
import { DEFAULT_TARGET } from "./sceneStore";

const wide = { pixelWidth: 1440, worldWidth: 11.9, worldHeight: 7.5 };
const narrow = { pixelWidth: 390, worldWidth: 3.5, worldHeight: 7.5 };

describe("computeLayout", () => {
  it("places the shape on the requested side of a wide screen", () => {
    expect(computeLayout({ ...DEFAULT_TARGET, side: "right" }, wide).x).toBeGreaterThan(0);
    expect(computeLayout({ ...DEFAULT_TARGET, side: "left" }, wide).x).toBeLessThan(0);
  });

  it("lifts a showcase shape above the text on a narrow screen", () => {
    const layout = computeLayout(DEFAULT_TARGET, narrow);
    expect(layout.x).toBe(0);
    expect(layout.y).toBeGreaterThan(0);
    expect(layout.scale).toBeLessThan(1);
  });

  it("fades the shape when it sits behind text on a narrow screen", () => {
    const layout = computeLayout({ ...DEFAULT_TARGET, isShowcase: false }, narrow);
    expect(layout.opacity).toBeLessThan(0.3);
  });
});
