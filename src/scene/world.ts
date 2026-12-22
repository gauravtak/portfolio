import { Group } from "three";
import { createDust } from "./dust";
import { createParticleField } from "./particleField";
import { createRig } from "./rig";
import { createStage } from "./stage";

const SMALL_SCREEN = 768;
const PARTICLES = { small: 9000, large: 22000 };
const DUST = { small: 450, large: 1400 };

export function createWorld(container: HTMLElement, onResize: () => void) {
  const stage = createStage(container, onResize);
  if (!stage) return null;
  const size = window.innerWidth < SMALL_SCREEN ? "small" : "large";
  const field = createParticleField(PARTICLES[size], stage.renderer.getPixelRatio());
  const dust = createDust(DUST[size]);
  const group = new Group();
  group.add(field.points);
  stage.scene.add(dust.points, group);
  return { stage, field, dust, rig: createRig(group, stage.camera) };
}

export type World = NonNullable<ReturnType<typeof createWorld>>;
