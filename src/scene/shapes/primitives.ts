import { jitter } from "./random";
import type { Part, Rng, Sampler, Vec3 } from "./types";

const TAU = Math.PI * 2;
const STROKE = 0.13;

const distance = (a: Vec3, b: Vec3) => Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);

export const fuzz = (point: Vec3, rng: Rng, amount: number): Vec3 => [
  point[0] + jitter(rng, amount),
  point[1] + jitter(rng, amount),
  point[2] + jitter(rng, amount),
];

export function segment(from: Vec3, to: Vec3, stroke = STROKE): Part {
  const sample: Sampler = (rng) => {
    const t = rng();
    const point: Vec3 = [
      from[0] + (to[0] - from[0]) * t,
      from[1] + (to[1] - from[1]) * t,
      from[2] + (to[2] - from[2]) * t,
    ];
    return fuzz(point, rng, stroke);
  };
  return { weight: distance(from, to), sample };
}

export const polyline = (points: Vec3[], stroke = STROKE): Part[] =>
  points.slice(1).map((point, index) => segment(points[index], point, stroke));

export function rectOutline(center: Vec3, width: number, height: number, stroke = STROKE): Part[] {
  const [x, y, z] = center;
  const left = x - width / 2;
  const right = x + width / 2;
  const top = y + height / 2;
  const bottom = y - height / 2;
  return polyline(
    [[left, top, z], [right, top, z], [right, bottom, z], [left, bottom, z], [left, top, z]],
    stroke,
  );
}

export function arc(center: Vec3, radius: number, from = 0, to = TAU, stroke = STROKE): Part {
  const sample: Sampler = (rng) => {
    const angle = from + (to - from) * rng();
    const point: Vec3 = [
      center[0] + Math.cos(angle) * radius,
      center[1] + Math.sin(angle) * radius,
      center[2],
    ];
    return fuzz(point, rng, stroke);
  };
  return { weight: Math.abs(to - from) * radius, sample };
}

export function disc(center: Vec3, radius: number, weight = radius * radius * 8): Part {
  const sample: Sampler = (rng) => {
    const angle = rng() * TAU;
    const length = Math.sqrt(rng()) * radius;
    return [
      center[0] + Math.cos(angle) * length,
      center[1] + Math.sin(angle) * length,
      center[2] + jitter(rng, STROKE),
    ];
  };
  return { weight, sample };
}
