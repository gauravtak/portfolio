import { AdditiveBlending, BufferAttribute, BufferGeometry, Color, Points, ShaderMaterial, Vector3 } from "three";
import { bakePositions, STAGGER } from "./morph";
import { particleFragmentShader, particleVertexShader } from "./shaders";
import { buildShape, type ShapeName } from "./shapes";
import { createRng } from "./shapes/random";

const MORPH_SECONDS = 1.6;
const POINT_SIZE = 32;
const NO_RIPPLE = 100;

const createUniforms = (pixelRatio: number) => ({
  uProgress: { value: 0 },
  uTime: { value: 0 },
  uTurbulence: { value: 0 },
  uSize: { value: POINT_SIZE },
  uPixelRatio: { value: pixelRatio },
  uPointer: { value: new Vector3() },
  uPointerStrength: { value: 0 },
  uShockOrigin: { value: new Vector3() },
  uShockAge: { value: NO_RIPPLE },
  uOpacity: { value: 1 },
  uColorA: { value: new Color("#8b5cf6") },
  uColorB: { value: new Color("#22d3ee") },
});

export type ParticleUniforms = ReturnType<typeof createUniforms>;

function createGeometry(count: number) {
  const geometry = new BufferGeometry();
  const rng = createRng(99);
  const seeds = Float32Array.from({ length: count * 4 }, () => rng());
  const from = new BufferAttribute(buildShape("cloud", count), 3);
  const to = new BufferAttribute(from.array.slice(), 3);
  geometry.setAttribute("position", from);
  geometry.setAttribute("aTarget", to);
  geometry.setAttribute("aSeed", new BufferAttribute(seeds, 4));
  return { geometry, seeds, from, to };
}

export function createParticleField(count: number, pixelRatio: number) {
  const { geometry, seeds, from, to } = createGeometry(count);
  const uniforms = createUniforms(pixelRatio);
  const material = new ShaderMaterial({
    uniforms,
    defines: { STAGGER: STAGGER.toFixed(3) },
    vertexShader: particleVertexShader,
    fragmentShader: particleFragmentShader,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  });
  const points = new Points(geometry, material);
  points.frustumCulled = false;
  const cache = new Map<ShapeName, Float32Array>();
  let current: ShapeName = "cloud";

  const getShape = (name: ShapeName) => {
    const shape = cache.get(name) ?? buildShape(name, count);
    cache.set(name, shape);
    return shape;
  };

  return {
    points,
    uniforms,
    setShape(name: ShapeName) {
      if (name === current) return;
      bakePositions(from.array as Float32Array, to.array as Float32Array, seeds, uniforms.uProgress.value);
      to.array.set(getShape(name));
      from.needsUpdate = true;
      to.needsUpdate = true;
      uniforms.uProgress.value = 0;
      current = name;
    },
    update(delta: number) {
      const progress = Math.min(1, uniforms.uProgress.value + delta / MORPH_SECONDS);
      const wanted = Math.sin(progress * Math.PI);
      uniforms.uProgress.value = progress;
      uniforms.uTurbulence.value += (wanted - uniforms.uTurbulence.value) * (1 - Math.exp(-delta * 8));
      uniforms.uTime.value += delta;
    },
    snap() {
      uniforms.uProgress.value = 1;
      uniforms.uTurbulence.value = 0;
      uniforms.uPointerStrength.value = 0;
      uniforms.uShockAge.value = NO_RIPPLE;
    },
    thin() {
      geometry.setDrawRange(0, Math.floor(count / 2));
    },
    dispose() {
      geometry.dispose();
      material.dispose();
    },
  };
}
