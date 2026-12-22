import { arc, disc, polyline, rectOutline, segment } from "./primitives";
import type { Part, Rng, Vec3 } from "./types";

const HALF_PI = Math.PI / 2;

export const codeParts = (): Part[] => [
  ...polyline([[-1, 1.2, 0], [-2.3, 0, 0], [-1, -1.2, 0]], 0.18),
  segment([-0.42, -1.6, 0], [0.42, 1.6, 0], 0.18),
  ...polyline([[1, 1.2, 0], [2.3, 0, 0], [1, -1.2, 0]], 0.18),
];

export const browserParts = (): Part[] => [
  ...rectOutline([0, 0, 0], 4.8, 3.4),
  segment([-2.4, 1, 0], [2.4, 1, 0]),
  disc([-2, 1.35, 0], 0.12),
  disc([-1.6, 1.35, 0], 0.12),
  disc([-1.2, 1.35, 0], 0.12),
  ...rectOutline([-1.25, -0.3, 0.3], 1.7, 1.8),
  segment([0.1, 0.45, 0.3], [2, 0.45, 0.3]),
  segment([0.1, -0.05, 0.3], [1.7, -0.05, 0.3]),
  segment([0.1, -0.55, 0.3], [1.9, -0.55, 0.3]),
  segment([0.1, -1.05, 0.3], [1.2, -1.05, 0.3]),
];

const rack = (y: number): Part[] => [
  ...rectOutline([0, y, 0.5], 3.6, 0.95, 0.07),
  ...rectOutline([0, y, -0.5], 3.6, 0.95, 0.04),
  segment([-1.8, y + 0.47, -0.5], [-1.8, y + 0.47, 0.5], 0.04),
  segment([1.8, y + 0.47, -0.5], [1.8, y + 0.47, 0.5], 0.04),
  disc([-1.35, y, 0.5], 0.14),
  disc([-0.9, y, 0.5], 0.14),
  segment([0, y, 0.5], [1.45, y, 0.5]),
];

export const serverParts = (): Part[] => [...rack(1.25), ...rack(0), ...rack(-1.25)];

const DISK_RADIUS = 1.75;
const DISK_TILT = 0.28;

// Flattened ellipse reads as a cylinder rim seen slightly from above
const rim = (y: number, isHalf: boolean): Part => ({
  weight: DISK_RADIUS * (isHalf ? Math.PI : Math.PI * 2),
  sample: (rng: Rng): Vec3 => {
    const angle = isHalf ? Math.PI + rng() * Math.PI : rng() * Math.PI * 2;
    return [
      Math.cos(angle) * DISK_RADIUS + (rng() - 0.5) * 0.07,
      y + Math.sin(angle) * DISK_RADIUS * DISK_TILT + (rng() - 0.5) * 0.07,
      Math.sin(angle) * DISK_RADIUS * 0.4,
    ];
  },
});

export const databaseParts = (): Part[] => [
  rim(1.6, false),
  rim(0.55, true),
  rim(-0.5, true),
  rim(-1.55, true),
  segment([-DISK_RADIUS, 1.6, 0], [-DISK_RADIUS, -1.55, 0]),
  segment([DISK_RADIUS, 1.6, 0], [DISK_RADIUS, -1.55, 0]),
];

export const phoneParts = (): Part[] => [
  segment([-0.95, 2.3, 0], [0.95, 2.3, 0]),
  segment([-0.95, -2.3, 0], [0.95, -2.3, 0]),
  segment([-1.25, 2, 0], [-1.25, -2, 0]),
  segment([1.25, 2, 0], [1.25, -2, 0]),
  arc([-0.95, 2, 0], 0.3, HALF_PI, Math.PI),
  arc([0.95, 2, 0], 0.3, 0, HALF_PI),
  arc([-0.95, -2, 0], 0.3, Math.PI, Math.PI + HALF_PI),
  arc([0.95, -2, 0], 0.3, -HALF_PI, 0),
  segment([-0.4, 2, 0], [0.4, 2, 0], 0.14),
  segment([-0.45, -1.95, 0], [0.45, -1.95, 0]),
  ...rectOutline([0, 0.85, 0.3], 1.8, 1.2),
  ...rectOutline([-0.5, -0.65, 0.3], 0.8, 1),
  ...rectOutline([0.5, -0.65, 0.3], 0.8, 1),
];

const LOOP_SIZE = 2.5;

export const infinityParts = (): Part[] => [
  {
    weight: 1,
    sample: (rng) => {
      const t = rng() * Math.PI * 2;
      const scale = LOOP_SIZE / (1 + Math.sin(t) ** 2);
      return [
        Math.cos(t) * scale + (rng() - 0.5) * 0.3,
        Math.sin(t) * Math.cos(t) * scale * 1.5 + (rng() - 0.5) * 0.3,
        Math.sin(t) * 0.7 + (rng() - 0.5) * 0.3,
      ];
    },
  },
];

export const envelopeParts = (): Part[] => [
  ...rectOutline([0, 0, 0], 4.6, 3, 0.12),
  ...polyline([[-2.3, 1.5, 0], [0, -0.15, 0.5], [2.3, 1.5, 0]], 0.12),
  segment([-2.3, -1.5, 0], [-0.65, 0.3, 0.2]),
  segment([2.3, -1.5, 0], [0.65, 0.3, 0.2]),
];
