export const PUZZLE_SIZE = 4;
export const BLANK = 0;
const CELL_COUNT = PUZZLE_SIZE * PUZZLE_SIZE;

// Index is the cell, value is the tile number sitting in it
export type Board = readonly number[];

export const createSolvedBoard = (): Board =>
  Array.from({ length: CELL_COUNT }, (_, index) => (index + 1) % CELL_COUNT);

export const isSolved = (board: Board) => board.every((tile, index) => tile === (index + 1) % CELL_COUNT);

export function getMovableCells(board: Board): number[] {
  const blank = board.indexOf(BLANK);
  const row = Math.floor(blank / PUZZLE_SIZE);
  const column = blank % PUZZLE_SIZE;
  return [
    row > 0 && blank - PUZZLE_SIZE,
    row < PUZZLE_SIZE - 1 && blank + PUZZLE_SIZE,
    column > 0 && blank - 1,
    column < PUZZLE_SIZE - 1 && blank + 1,
  ].filter((cell): cell is number => cell !== false);
}

export function moveCell(board: Board, cell: number): Board {
  if (!getMovableCells(board).includes(cell)) return board;
  const next = [...board];
  next[board.indexOf(BLANK)] = board[cell];
  next[cell] = BLANK;
  return next;
}

// An arrow key slides the neighbouring tile in that direction into the gap
const ARROW_OFFSETS: Record<string, readonly [number, number]> = {
  ArrowUp: [1, 0],
  ArrowDown: [-1, 0],
  ArrowLeft: [0, 1],
  ArrowRight: [0, -1],
};

export function getArrowCell(board: Board, key: string): number | null {
  const offset = ARROW_OFFSETS[key];
  if (!offset) return null;
  const blank = board.indexOf(BLANK);
  const row = Math.floor(blank / PUZZLE_SIZE) + offset[0];
  const column = (blank % PUZZLE_SIZE) + offset[1];
  const isInside = row >= 0 && row < PUZZLE_SIZE && column >= 0 && column < PUZZLE_SIZE;
  return isInside ? row * PUZZLE_SIZE + column : null;
}

// Shuffling with legal moves only keeps every board solvable
export function shuffleBoard(board: Board, moves: number, random: () => number = Math.random): Board {
  let current = board;
  let previousBlank = -1;
  for (let move = 0; move < moves; move++) {
    const options = getMovableCells(current).filter((cell) => cell !== previousBlank);
    previousBlank = current.indexOf(BLANK);
    current = moveCell(current, options[Math.floor(random() * options.length)]);
  }
  return current;
}
