import { composeShape } from "./compose";
import * as icons from "./icons";
import * as projects from "./projects";
import { createRng } from "./random";
import * as skills from "./skills";
import type { Part } from "./types";
import { cloudParts, globeParts, helixParts } from "./world";

type ShapeDefinition = { parts: () => Part[]; isSpinning: boolean; tilt: number };

// Flat icons sway instead of spinning so they stay readable
const flat = (parts: () => Part[]): ShapeDefinition => ({ parts, isSpinning: false, tilt: 0 });
const round = (parts: () => Part[], tilt = 0): ShapeDefinition => ({ parts, isSpinning: true, tilt });

export const SHAPES = {
  cloud: round(cloudParts),
  globe: round(globeParts, 0.4),
  helix: round(helixParts, 0.12),
  code: flat(icons.codeParts),
  browser: flat(icons.browserParts),
  server: flat(icons.serverParts),
  database: flat(icons.databaseParts),
  phone: flat(icons.phoneParts),
  gear: flat(skills.gearParts),
  blocks: flat(skills.blocksParts),
  chart: flat(skills.chartParts),
  network: flat(skills.networkParts),
  envelope: flat(icons.envelopeParts),
  compress: flat(projects.compressParts),
  document: flat(projects.documentParts),
  reel: flat(projects.reelParts),
  video: flat(projects.videoParts),
} satisfies Record<string, ShapeDefinition>;

export type ShapeName = keyof typeof SHAPES;

const SHAPE_SEED = 2024;

export const buildShape = (name: ShapeName, count: number): Float32Array =>
  composeShape(count, createRng(SHAPE_SEED), SHAPES[name].parts());
