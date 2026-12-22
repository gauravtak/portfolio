import { Group } from "three";
import { BLANK, type Board } from "./puzzleLogic";
import { createPuzzleInput } from "./puzzleInput";
import { createPuzzleStage } from "./puzzleStage";
import { cellPosition, createTiles, type Tile } from "./tiles";

const SLIDE_RATE = 0.22;
const LIFT = 0.55;
const MAX_TILT = 0.28;

export type PuzzleEngine = {
  setBoard: (board: Board) => void;
  setMotion: (isEnabled: boolean) => void;
  dispose: () => void;
};

function moveTile(tile: Tile, cell: number, rate: number, isHovered: boolean) {
  const { x, y } = cellPosition(cell);
  tile.position.x += (x - tile.position.x) * rate;
  tile.position.y += (y - tile.position.y) * rate;
  const travel = Math.min(1, Math.hypot(x - tile.position.x, y - tile.position.y));
  const depth = travel * LIFT + (isHovered ? 0.22 : 0);
  tile.position.z += (depth - tile.position.z) * rate;
  tile.material.emissive.set(isHovered ? "#3b1d8f" : "#000000");
}

export function createPuzzleEngine(container: HTMLElement, onSelect: (cell: number) => void): PuzzleEngine | null {
  const stage = createPuzzleStage(container);
  if (!stage) return null;
  const { tiles, dispose: disposeTiles } = createTiles();
  const board = new Group();
  board.add(...tiles);
  stage.scene.add(board);
  let cells: Board = [];
  let isMotionEnabled = true;
  const input = createPuzzleInput({
    element: stage.renderer.domElement,
    camera: stage.camera,
    targets: tiles,
    onSelect: (value) => value !== BLANK && onSelect(cells.indexOf(value)),
  });

  const frame = () => {
    const rate = isMotionEnabled ? SLIDE_RATE : 1;
    const { pointer, isOver, hovered } = input.state;
    const isTilting = isMotionEnabled && isOver;
    tiles.forEach((tile, index) => moveTile(tile, cells.indexOf(index + 1), rate, hovered === index + 1));
    board.rotation.x += ((isTilting ? -pointer.y * MAX_TILT : 0) - board.rotation.x) * 0.08;
    board.rotation.y += ((isTilting ? pointer.x * MAX_TILT : 0) - board.rotation.y) * 0.08;
    if (isTilting) stage.glint.position.set(pointer.x * 2.5, pointer.y * 2.5, 1.8);
    stage.renderer.render(stage.scene, stage.camera);
  };

  // Rendering stops while the puzzle is scrolled out of view
  const visibility = new IntersectionObserver(([entry]) => {
    stage.renderer.setAnimationLoop(entry.isIntersecting ? frame : null);
  });
  visibility.observe(container);

  return {
    setBoard(next) {
      const isFirst = cells.length === 0;
      cells = next;
      if (isFirst) tiles.forEach((tile, index) => moveTile(tile, cells.indexOf(index + 1), 1, false));
    },
    setMotion(isEnabled) {
      isMotionEnabled = isEnabled;
    },
    dispose() {
      visibility.disconnect();
      input.dispose();
      disposeTiles();
      stage.dispose();
    },
  };
}
