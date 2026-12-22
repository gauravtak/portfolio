import { Timer } from "three";
import type { createEffects } from "./effects";
import { createFrameMonitor } from "./frameMonitor";
import { computeLayout } from "./layout";
import type { SceneTarget } from "./sceneStore";
import { SHAPES } from "./shapes";
import type { World } from "./world";

const MAX_DELTA = 0.05;
// Page changes jump the scroll position, which must not whip the shape around
const MAX_SCROLL_STEP = 120;

type PointerState = { x: number; y: number; isActive: boolean };

export function createPainter(world: World, effects: ReturnType<typeof createEffects>, pointer: PointerState) {
  const { stage, field, dust, rig } = world;
  const timer = new Timer();
  let lastScroll = window.scrollY;
  const monitor = createFrameMonitor(() => {
    stage.renderer.setPixelRatio(1);
    field.uniforms.uPixelRatio.value = 1;
    field.thin();
  });

  const takeScrollStep = () => {
    const step = window.scrollY - lastScroll;
    lastScroll = window.scrollY;
    return Math.max(-MAX_SCROLL_STEP, Math.min(MAX_SCROLL_STEP, step));
  };

  return {
    animate(timestamp: number, target: SceneTarget) {
      timer.update(timestamp);
      const delta = Math.min(timer.getDelta(), MAX_DELTA);
      const layout = computeLayout(target, stage.getViewport());
      const { isSpinning, tilt } = SHAPES[target.shape];
      const time = field.uniforms.uTime.value;
      rig.update({ delta, time, layout, isSpinning, tilt, pointer, scrollDelta: takeScrollStep() });
      field.uniforms.uOpacity.value += (layout.opacity - field.uniforms.uOpacity.value) * Math.min(1, delta * 4);
      field.update(delta);
      effects.update(delta, pointer);
      dust.update(delta, lastScroll);
      stage.render();
      monitor(delta);
    },
    // A single settled frame, used while animations are paused
    still(target: SceneTarget) {
      const layout = computeLayout(target, stage.getViewport());
      field.snap();
      field.uniforms.uOpacity.value = layout.opacity;
      rig.snap(layout, SHAPES[target.shape].tilt);
      stage.render();
    },
  };
}
