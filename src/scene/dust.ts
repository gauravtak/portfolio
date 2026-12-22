import { AdditiveBlending, BufferAttribute, BufferGeometry, Points, PointsMaterial } from "three";
import { createRng } from "./shapes/random";

const SPREAD = [30, 24, 12] as const;

export function createDust(count: number) {
  const rng = createRng(5);
  const positions = Float32Array.from({ length: count * 3 }, (_, index) => (rng() - 0.5) * SPREAD[index % 3]);
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(positions, 3));
  const material = new PointsMaterial({
    color: "#8ea2ff",
    size: 0.035,
    transparent: true,
    opacity: 0.45,
    depthWrite: false,
    blending: AdditiveBlending,
  });
  const points = new Points(geometry, material);
  points.position.z = -4;

  return {
    points,
    update(delta: number, scrollY: number) {
      points.rotation.y += delta * 0.008;
      points.position.y += (scrollY * 0.0009 - points.position.y) * Math.min(1, delta * 4);
    },
    dispose() {
      geometry.dispose();
      material.dispose();
    },
  };
}
