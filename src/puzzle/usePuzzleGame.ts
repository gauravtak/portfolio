import { useCallback, useEffect, useState } from "react";
import { createSolvedBoard, isSolved, moveCell, shuffleBoard, type Board } from "./puzzleLogic";

const DEMO_INTERVAL_MS = 700;
const DEMO_SHUFFLE = 60;
const PLAYER_SHUFFLE = 80;

type Game = { board: Board; moves: number; isDemo: boolean };

export function usePuzzleGame(isDemoAllowed: boolean) {
  const [game, setGame] = useState<Game>(() => ({
    board: shuffleBoard(createSolvedBoard(), DEMO_SHUFFLE),
    moves: 0,
    isDemo: true,
  }));

  useEffect(() => {
    if (!game.isDemo || !isDemoAllowed) return;
    const timer = window.setInterval(() => {
      setGame((current) => ({ ...current, board: shuffleBoard(current.board, 1) }));
    }, DEMO_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [game.isDemo, isDemoAllowed]);

  const select = useCallback((cell: number) => {
    setGame((current) => {
      const board = moveCell(current.board, cell);
      if (board === current.board) return current;
      return { board, moves: current.moves + 1, isDemo: false };
    });
  }, []);

  const shuffle = () =>
    setGame({ board: shuffleBoard(createSolvedBoard(), PLAYER_SHUFFLE), moves: 0, isDemo: false });
  const reset = () => setGame({ board: createSolvedBoard(), moves: 0, isDemo: false });

  const hasWon = !game.isDemo && game.moves > 0 && isSolved(game.board);

  return { ...game, hasWon, select, shuffle, reset };
}
