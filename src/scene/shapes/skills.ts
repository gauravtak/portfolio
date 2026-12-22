import { arc, disc, polyline, rectOutline, segment } from "./primitives";
import type { Part, Vec3 } from "./types";

const TEETH = 9;
const GEAR_OUTER = 2.3;
const GEAR_INNER = 1.8;

// Every four steps draw one tooth: two on the rim, two in the gap
const gearPoint = (step: number): Vec3 => {
  const angle = (step / (TEETH * 4)) * Math.PI * 2;
  const radius = step % 4 < 2 ? GEAR_OUTER : GEAR_INNER;
  return [Math.cos(angle) * radius, Math.sin(angle) * radius, 0];
};

export const gearParts = (): Part[] => [
  ...polyline(Array.from({ length: TEETH * 4 + 1 }, (_, step) => gearPoint(step)), 0.1),
  arc([0, 0, 0], 0.8),
];

const HALF_CUBE = 0.75;
const VIEW_YAW = 0.6;
const VIEW_PITCH = 0.45;

// Turns the boxes so three faces show, which reads as solid blocks
const toView = ([x, y, z]: Vec3): Vec3 => {
  const turnedX = x * Math.cos(VIEW_YAW) + z * Math.sin(VIEW_YAW);
  const turnedZ = z * Math.cos(VIEW_YAW) - x * Math.sin(VIEW_YAW);
  return [
    turnedX,
    y * Math.cos(VIEW_PITCH) - turnedZ * Math.sin(VIEW_PITCH),
    y * Math.sin(VIEW_PITCH) + turnedZ * Math.cos(VIEW_PITCH),
  ];
};

const cube = ([x, y, z]: Vec3): Part[] => {
  const corner = (dx: number, dy: number, dz: number) =>
    toView([x + dx * HALF_CUBE, y + dy * HALF_CUBE, z + dz * HALF_CUBE]);
  return [-1, 1].flatMap((a) =>
    [-1, 1].flatMap((b) => [
      segment(corner(-1, a, b), corner(1, a, b), 0.08),
      segment(corner(a, -1, b), corner(a, 1, b), 0.08),
      segment(corner(a, b, -1), corner(a, b, 1), 0.08),
    ]),
  );
};

// Stacked blocks stand for the tool stack
export const blocksParts = (): Part[] => [...cube([-1.3, -0.95, 0]), ...cube([1.3, -0.95, 0]), ...cube([0, 0.95, 0])];

const BARS = [
  { x: -1.55, height: 1 },
  { x: -0.55, height: 1.7 },
  { x: 0.45, height: 1.35 },
  { x: 1.45, height: 2.3 },
];
const TREND: Vec3[] = [[-1.55, -0.15, 0.4], [-0.55, 0.75, 0.4], [0.45, 0.4, 0.4], [1.45, 1.6, 0.4], [2.2, 2.15, 0.4]];
const FLOOR = -1.8;

export const chartParts = (): Part[] => [
  ...polyline([[-2.3, 2.1, 0], [-2.3, FLOOR, 0], [2.4, FLOOR, 0]]),
  ...BARS.flatMap(({ x, height }) => rectOutline([x, FLOOR + height / 2, 0], 0.55, height, 0.07)),
  ...polyline(TREND, 0.12),
  ...TREND.map((point) => disc(point, 0.14)),
];

const LAYER_SIZES = [3, 4, 3];
const LAYER_GAP = 2.2;
const NODE_GAP = 1.25;
const LINK_WEIGHT = 0.3;

const layers: Vec3[][] = LAYER_SIZES.map((size, column) =>
  Array.from({ length: size }, (_, row): Vec3 => [(column - 1) * LAYER_GAP, (row - (size - 1) / 2) * NODE_GAP, 0]),
);

const links = (): Part[] =>
  layers.slice(1).flatMap((layer, column) =>
    layers[column].flatMap((from) =>
      layer.map((to) => {
        const link = segment(from, to, 0.03);
        return { ...link, weight: link.weight * LINK_WEIGHT };
      }),
    ),
  );

// A small neural network stands for AI work
export const networkParts = (): Part[] => [
  ...links(),
  ...layers.flat().flatMap((node) => [arc(node, 0.3, 0, Math.PI * 2, 0.07), disc(node, 0.15)]),
];
