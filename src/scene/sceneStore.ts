import { createStore } from "../lib/createStore";
import type { ShapeName } from "./shapes";

export type Side = "left" | "right" | "center";
// A showcase section leaves empty space for the shape on narrow screens
export type SceneTarget = { shape: ShapeName; side: Side; opacity: number; isShowcase: boolean };

export const DEFAULT_TARGET: SceneTarget = { shape: "globe", side: "right", opacity: 1, isShowcase: true };

export function createSceneStore(initial: SceneTarget) {
  const store = createStore<{ section: SceneTarget; preview: ShapeName | null }>({
    section: initial,
    preview: null,
  });
  const getTarget = (): SceneTarget => {
    const { section, preview } = store.get();
    return preview ? { ...section, shape: preview } : section;
  };
  return {
    getTarget,
    enterSection: (section: SceneTarget) => store.set({ section, preview: null }),
    setPreview: (preview: ShapeName | null) => store.set({ ...store.get(), preview }),
    subscribe: (listener: (target: SceneTarget) => void) => {
      listener(getTarget());
      return store.subscribe(() => listener(getTarget()));
    },
  };
}

export const sceneStore = createSceneStore(DEFAULT_TARGET);
