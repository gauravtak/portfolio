import { fuzz, segment } from "./primitives";
import type { Part, Sampler, Vec3 } from "./types";

const TAU = Math.PI * 2;
const GLOBE_RADIUS = 1.8;
const ORBIT_RADIUS = 2.5;

const onSphere = (latitude: number, longitude: number): Vec3 => [
  Math.cos(latitude) * Math.cos(longitude) * GLOBE_RADIUS,
  Math.sin(latitude) * GLOBE_RADIUS,
  Math.cos(latitude) * Math.sin(longitude) * GLOBE_RADIUS,
];

const parallels: Sampler = (rng) => {
  const latitude = (Math.floor(rng() * 9) - 4) * 0.33;
  return fuzz(onSphere(latitude, rng() * TAU), rng, 0.03);
};

const meridians: Sampler = (rng) => {
  const longitude = (Math.floor(rng() * 12) / 12) * TAU;
  return fuzz(onSphere((rng() - 0.5) * Math.PI, longitude), rng, 0.03);
};

const surface: Sampler = (rng) => onSphere(Math.asin(rng() * 2 - 1), rng() * TAU);

const orbit: Sampler = (rng) => {
  const angle = rng() * TAU;
  const radius = ORBIT_RADIUS + (rng() - 0.5) * 0.3;
  return [Math.cos(angle) * radius, (rng() - 0.5) * 0.05, Math.sin(angle) * radius];
};

export const globeParts = (): Part[] => [
  { weight: 30, sample: parallels },
  { weight: 26, sample: meridians },
  { weight: 16, sample: surface },
  { weight: 28, sample: orbit },
];

const HELIX_HEIGHT = 5;
const HELIX_RADIUS = 1.2;
const HELIX_TURNS = 2.2;

const onHelix = (t: number, phase: number): Vec3 => [
  Math.cos(t * TAU * HELIX_TURNS + phase) * HELIX_RADIUS,
  (t - 0.5) * HELIX_HEIGHT,
  Math.sin(t * TAU * HELIX_TURNS + phase) * HELIX_RADIUS,
];

export function helixParts(): Part[] {
  const strands: Part[] = [0, Math.PI].map((phase) => ({
    weight: 30,
    sample: (rng) => fuzz(onHelix(rng(), phase), rng, 0.14),
  }));
  const rungs = Array.from({ length: 18 }, (_, index) => {
    const t = (index + 0.5) / 18;
    return segment(onHelix(t, 0), onHelix(t, Math.PI), 0.05);
  });
  return [...strands, ...rungs];
}

export const cloudParts = (): Part[] => [
  {
    weight: 1,
    sample: (rng) => [(rng() - 0.5) * 14, (rng() - 0.5) * 9, (rng() - 0.5) * 6],
  },
];
