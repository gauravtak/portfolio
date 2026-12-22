import { Vector3, type PerspectiveCamera } from "three";
import type { ParticleUniforms } from "./particleField";

type PointerPosition = { x: number; y: number; isActive: boolean };

export function createEffects(uniforms: ParticleUniforms, camera: PerspectiveCamera) {
  // Projects screen coordinates onto the z = 0 plane where the shape sits
  const toWorld = (x: number, y: number, target: Vector3) => {
    target.set(x, y, 0.5).unproject(camera).sub(camera.position).normalize();
    target.multiplyScalar(-camera.position.z / target.z).add(camera.position);
  };

  return {
    ripple(x: number, y: number) {
      toWorld(x, y, uniforms.uShockOrigin.value);
      uniforms.uShockAge.value = 0;
    },
    update(delta: number, pointer: PointerPosition) {
      if (pointer.isActive) toWorld(pointer.x, pointer.y, uniforms.uPointer.value);
      const wanted = pointer.isActive ? 1 : 0;
      uniforms.uPointerStrength.value += (wanted - uniforms.uPointerStrength.value) * Math.min(1, delta * 6);
      uniforms.uShockAge.value += delta;
    },
  };
}
