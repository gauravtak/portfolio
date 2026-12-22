import { describe, expect, it, vi } from "vitest";
import { createSceneStore, DEFAULT_TARGET } from "./sceneStore";

describe("scene store", () => {
  it("lets a hover preview replace only the shape", () => {
    const store = createSceneStore(DEFAULT_TARGET);
    store.setPreview("reel");
    expect(store.getTarget()).toEqual({ ...DEFAULT_TARGET, shape: "reel" });
    store.setPreview(null);
    expect(store.getTarget()).toEqual(DEFAULT_TARGET);
  });

  it("drops the preview when a new section arrives", () => {
    const store = createSceneStore(DEFAULT_TARGET);
    store.setPreview("reel");
    store.enterSection({ ...DEFAULT_TARGET, shape: "helix" });
    expect(store.getTarget().shape).toBe("helix");
  });

  it("tells subscribers until they leave", () => {
    const store = createSceneStore(DEFAULT_TARGET);
    const listener = vi.fn();
    const unsubscribe = store.subscribe(listener);
    store.setPreview("code");
    unsubscribe();
    store.setPreview("reel");
    expect(listener).toHaveBeenCalledTimes(2);
  });
});
