import { describe, expect, it } from "vitest";
import { resolveMotion } from "./resolveMotion";

describe("resolveMotion", () => {
  it("follows the system setting when nothing is saved", () => {
    expect(resolveMotion(null, false)).toBe(true);
    expect(resolveMotion(null, true)).toBe(false);
  });

  it("prefers the saved choice", () => {
    expect(resolveMotion("on", true)).toBe(true);
    expect(resolveMotion("off", false)).toBe(false);
  });
});
