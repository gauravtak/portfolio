import { describe, expect, it, vi } from "vitest";
import { createFrameMonitor } from "./frameMonitor";

const run = (frameSeconds: number) => {
  const onSlow = vi.fn();
  const monitor = createFrameMonitor(onSlow);
  for (let frame = 0; frame < 300; frame++) monitor(frameSeconds);
  return onSlow;
};

describe("frame monitor", () => {
  it("stays quiet on a fast device", () => {
    expect(run(1 / 60)).not.toHaveBeenCalled();
  });

  it("reports a slow device exactly once", () => {
    expect(run(1 / 25)).toHaveBeenCalledTimes(1);
  });
});
