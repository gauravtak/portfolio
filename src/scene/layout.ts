import type { SceneTarget } from "./sceneStore";

const WIDE_BREAKPOINT = 1024;
const SHAPE_DIAMETER = 5.2;
const SIDE_OFFSET = 0.252;
const NARROW_LIFT = 0.245;
const NARROW_SHOWCASE_FADE = 0.9;
// Behind text the shape must stay faint to keep it readable
const NARROW_BACKDROP_FADE = 0.2;

export type Viewport = { pixelWidth: number; worldWidth: number; worldHeight: number };
export type Layout = { x: number; y: number; scale: number; opacity: number };

const direction = { left: -1, right: 1, center: 0 } as const;

export function computeLayout({ side, opacity, isShowcase }: SceneTarget, viewport: Viewport): Layout {
  const { pixelWidth, worldWidth, worldHeight } = viewport;
  const fit = (widthShare: number, heightShare: number) =>
    Math.min(1, (worldWidth * widthShare) / SHAPE_DIAMETER, (worldHeight * heightShare) / SHAPE_DIAMETER);

  if (pixelWidth >= WIDE_BREAKPOINT) {
    return { x: direction[side] * worldWidth * SIDE_OFFSET, y: 0, scale: fit(0.43, 0.8), opacity };
  }
  if (!isShowcase) return { x: 0, y: 0, scale: fit(0.9, 0.5), opacity: opacity * NARROW_BACKDROP_FADE };
  const y = worldHeight * NARROW_LIFT;
  return { x: 0, y, scale: fit(0.88, 0.36), opacity: opacity * NARROW_SHOWCASE_FADE };
}
