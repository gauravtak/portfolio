import { CanvasTexture, Color, Mesh, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry, SRGBColorSpace } from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { PUZZLE_SIZE } from "./puzzleLogic";

const TILE = 0.92;
const DEPTH = 0.34;
const LABEL_PIXELS = 128;
const TILE_COUNT = PUZZLE_SIZE * PUZZLE_SIZE - 1;

export type Tile = Mesh<RoundedBoxGeometry, MeshStandardMaterial>;

export const cellPosition = (cell: number) => ({
  x: (cell % PUZZLE_SIZE) - (PUZZLE_SIZE - 1) / 2,
  y: (PUZZLE_SIZE - 1) / 2 - Math.floor(cell / PUZZLE_SIZE),
});

function createLabel(value: number) {
  const canvas = document.createElement("canvas");
  canvas.width = LABEL_PIXELS;
  canvas.height = LABEL_PIXELS;
  const context = canvas.getContext("2d");
  if (context) {
    context.fillStyle = "#ffffff";
    context.font = "700 62px 'Space Grotesk Variable', system-ui, sans-serif";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText(String(value), LABEL_PIXELS / 2, LABEL_PIXELS / 2 + 4);
  }
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

export function createTiles() {
  const box = new RoundedBoxGeometry(TILE, TILE, DEPTH, 4, 0.09);
  const face = new PlaneGeometry(TILE, TILE);
  const labels: { material: MeshBasicMaterial; texture: CanvasTexture }[] = [];

  const tiles: Tile[] = Array.from({ length: TILE_COUNT }, (_, index) => {
    const color = new Color("#7c3aed").lerp(new Color("#0ea5c4"), index / (TILE_COUNT - 1));
    const tile: Tile = new Mesh(box, new MeshStandardMaterial({ color, roughness: 0.3, metalness: 0.45 }));
    const texture = createLabel(index + 1);
    const material = new MeshBasicMaterial({ map: texture, transparent: true });
    const label = new Mesh(face, material);
    label.position.z = DEPTH / 2 + 0.002;
    tile.add(label);
    tile.userData.value = index + 1;
    labels.push({ material, texture });
    return tile;
  });

  const dispose = () => {
    box.dispose();
    face.dispose();
    tiles.forEach((tile) => tile.material.dispose());
    labels.forEach(({ material, texture }) => {
      material.dispose();
      texture.dispose();
    });
  };

  return { tiles, dispose };
}
