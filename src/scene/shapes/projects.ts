import { arc, disc, polyline, rectOutline, segment } from "./primitives";
import { createRng } from "./random";
import type { Part, Vec3 } from "./types";

const CUBE = 0.85;
const CUBE_DEPTH = 0.6;

const inwardArrow = (x: number, y: number): Part[] => {
  const tip: Vec3 = [x * 1.4, y * 1.4, 0];
  const wing = (side: number): Vec3 => [x * 1.8 - y * side, y * 1.8 + x * side, 0];
  return [
    segment([x * 2.6, y * 2.6, 0], tip),
    ...polyline([wing(0.35), tip, wing(-0.35)]),
  ];
};

// A dense cube squeezed by four arrows stands for file compression
export const compressParts = (): Part[] => [
  ...rectOutline([0, 0, CUBE_DEPTH], CUBE * 2, CUBE * 2),
  ...rectOutline([0, 0, -CUBE_DEPTH], CUBE * 2, CUBE * 2),
  ...[-CUBE, CUBE].flatMap((x) =>
    [-CUBE, CUBE].map((y) => segment([x, y, -CUBE_DEPTH], [x, y, CUBE_DEPTH])),
  ),
  disc([0, 0, 0], CUBE * 0.7, 9),
  ...inwardArrow(1, 0),
  ...inwardArrow(-1, 0),
  ...inwardArrow(0, 1),
  ...inwardArrow(0, -1),
];

const wordRows = (): Part[] => {
  const rng = createRng(7);
  return Array.from({ length: 8 }, (_, row) => {
    const y = 1.75 - row * 0.5;
    const words: Part[] = [];
    let x = -1.45;
    while (x < 1.1) {
      const width = 0.25 + rng() * 0.55;
      words.push(segment([x, y, 0.2], [Math.min(x + width, 1.45), y, 0.2], 0.09));
      x += width + 0.22;
    }
    return words;
  }).flat();
};

// A page of words stands for the word-count tool
export const documentParts = (): Part[] => [
  ...polyline([[1, 2.4, 0], [-1.85, 2.4, 0], [-1.85, -2.4, 0], [1.85, -2.4, 0], [1.85, 1.55, 0], [1, 2.4, 0]]),
  ...polyline([[1, 2.4, 0], [1, 1.55, 0], [1.85, 1.55, 0]]),
  ...wordRows(),
];

// A film reel stands for the media journal
export const reelParts = (): Part[] => [
  arc([0, 0, 0.15], 2.3),
  arc([0, 0, -0.15], 2.3),
  arc([0, 0, 0], 2.1),
  disc([0, 0, 0], 0.3),
  ...Array.from({ length: 6 }, (_, index) => {
    const angle = (index / 6) * Math.PI * 2;
    return arc([Math.cos(angle) * 1.3, Math.sin(angle) * 1.3, 0], 0.5);
  }),
  ...polyline([[0, -2.3, 0], [1.6, -2.35, 0.3], [2.9, -1.9, 0.5]]),
];

// A video camera stands for the video chat app
export const videoParts = (): Part[] => [
  ...rectOutline([-0.65, 0, 0], 3.2, 2.3, 0.12),
  ...polyline([[0.95, 0.35, 0], [2.4, 1.15, 0], [2.4, -1.15, 0], [0.95, -0.35, 0]], 0.12),
  disc([-1.7, 0.6, 0.2], 0.22),
  arc([-0.45, 0.15, 0.2], 0.4),
  arc([-0.45, -0.95, 0.2], 0.75, 0.35, Math.PI - 0.35),
];
