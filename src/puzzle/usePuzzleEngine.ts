import { useEffect, useRef, useState } from "react";
import { motionStore } from "../motion/motionStore";
import type { Board } from "./puzzleLogic";
import type { PuzzleEngine } from "./puzzleEngine";

type Options = { board: Board; isMotionEnabled: boolean; onSelect: (cell: number) => void };

export function usePuzzleEngine({ board, isMotionEnabled, onSelect }: Options) {
  const containerRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<PuzzleEngine | null>(null);
  const boardRef = useRef(board);
  const [hasFailed, setHasFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    let isDisposed = false;

    const start = async () => {
      // Tile numbers are drawn once, so the font has to be ready first
      const [{ createPuzzleEngine }] = await Promise.all([
        import("./puzzleEngine"),
        document.fonts.load("700 62px 'Space Grotesk Variable'"),
      ]);
      if (isDisposed) return;
      const engine = createPuzzleEngine(container, onSelect);
      if (!engine) return setHasFailed(true);
      engine.setBoard(boardRef.current);
      engine.setMotion(motionStore.get());
      engineRef.current = engine;
    };
    start().catch((error: unknown) => {
      console.warn("Puzzle failed to load", error);
      setHasFailed(true);
    });

    return () => {
      isDisposed = true;
      engineRef.current?.dispose();
      engineRef.current = null;
    };
  }, [onSelect]);

  useEffect(() => {
    boardRef.current = board;
    engineRef.current?.setBoard(board);
  }, [board]);

  useEffect(() => {
    engineRef.current?.setMotion(isMotionEnabled);
  }, [isMotionEnabled]);

  return { containerRef, hasFailed };
}
