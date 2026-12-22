import { createEffects } from "./effects";
import { createPainter } from "./painter";
import { createPointerInput } from "./pointer";
import { DEFAULT_TARGET, type SceneTarget } from "./sceneStore";
import { createWorld } from "./world";

export type Engine = {
  setTarget: (target: SceneTarget) => void;
  setMotion: (isEnabled: boolean) => void;
  dispose: () => void;
};

export function createEngine(container: HTMLElement): Engine | null {
  let target = DEFAULT_TARGET;
  let isMotionEnabled = true;
  const repaint = () => {
    if (!isMotionEnabled) painter.still(target);
  };
  const world = createWorld(container, repaint);
  if (!world) return null;
  const { stage, field, dust, rig } = world;
  const effects = createEffects(field.uniforms, stage.camera);
  const pointer = createPointerInput({
    onClick: (x, y) => isMotionEnabled && effects.ripple(x, y),
    onDrag: (x, y) => isMotionEnabled && rig.drag(x, y),
  });
  const painter = createPainter(world, effects, pointer.state);
  const loop = (timestamp: number) => painter.animate(timestamp, target);
  stage.renderer.setAnimationLoop(loop);

  return {
    setTarget(next) {
      target = next;
      field.setShape(next.shape);
      repaint();
    },
    setMotion(isEnabled) {
      isMotionEnabled = isEnabled;
      stage.renderer.setAnimationLoop(isEnabled ? loop : null);
      repaint();
    },
    dispose() {
      pointer.dispose();
      field.dispose();
      dust.dispose();
      stage.dispose();
    },
  };
}
