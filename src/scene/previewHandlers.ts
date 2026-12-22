import type { PointerEvent } from "react";
import { sceneStore } from "./sceneStore";
import type { ShapeName } from "./shapes";

// Touch keeps the preview after a tap because its pointerleave fires immediately
export const previewHandlers = (shape: ShapeName) => ({
  onPointerEnter: () => sceneStore.setPreview(shape),
  onPointerLeave: (event: PointerEvent) => {
    if (event.pointerType === "mouse") sceneStore.setPreview(null);
  },
  onFocus: () => sceneStore.setPreview(shape),
  onBlur: () => sceneStore.setPreview(null),
});
