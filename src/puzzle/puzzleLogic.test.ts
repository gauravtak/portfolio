import { describe, expect, it } from "vitest";
import { createRng } from "../scene/shapes/random";
import {
  BLANK,
  createSolvedBoard,
  getArrowCell,
  getMovableCells,
  isSolved,
  moveCell,
  PUZZLE_SIZE,
  shuffleBoard,
  type Board,
} from "./puzzleLogic";

// A 4x4 board is solvable when inversions plus the gap's row from the bottom is odd
const isSolvable = (board: Board) => {
  const tiles = board.filter((tile) => tile !== BLANK);
  const inversions = tiles.reduce(
    (total, tile, index) => total + tiles.slice(index + 1).filter((later) => later < tile).length,
    0,
  );
  const rowFromBottom = PUZZLE_SIZE - Math.floor(board.indexOf(BLANK) / PUZZLE_SIZE);
  return (inversions + rowFromBottom) % 2 === 1;
};

describe("sliding puzzle", () => {
  const solved = createSolvedBoard();

  it("starts solved with the gap in the last cell", () => {
    expect(isSolved(solved)).toBe(true);
    expect(solved[15]).toBe(BLANK);
    expect(getMovableCells(solved).sort((a, b) => a - b)).toEqual([11, 14]);
  });

  it("moves only tiles next to the gap", () => {
    expect(moveCell(solved, 0)).toBe(solved);
    expect(moveCell(solved, 14)[15]).toBe(15);
  });

  it("maps arrow keys to the tile that would slide", () => {
    expect(getArrowCell(solved, "ArrowRight")).toBe(14);
    expect(getArrowCell(solved, "ArrowDown")).toBe(11);
    expect(getArrowCell(solved, "ArrowLeft")).toBeNull();
    expect(getArrowCell(solved, "a")).toBeNull();
  });

  it("shuffles into a solvable board with every tile once", () => {
    for (let seed = 0; seed < 50; seed++) {
      const board = shuffleBoard(solved, 80, createRng(seed));
      expect([...board].sort((a, b) => a - b)).toEqual([...solved].sort((a, b) => a - b));
      expect(isSolvable(board)).toBe(true);
    }
  });
});
