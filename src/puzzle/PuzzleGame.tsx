import type { KeyboardEvent } from "react";
import { RotateCcw, Shuffle } from "lucide-react";
import { useInView } from "../hooks/useInView";
import { useMotion } from "../motion/useMotion";
import { getArrowCell } from "./puzzleLogic";
import { usePuzzleEngine } from "./usePuzzleEngine";
import { usePuzzleGame } from "./usePuzzleGame";

const BUTTON =
  "inline-flex items-center gap-2 border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-white/80 transition hover:border-cyan-300/40 hover:text-white";

const describe = (isDemo: boolean, hasWon: boolean, moves: number, isMotionEnabled: boolean) => {
  if (hasWon) return `Solved in ${moves} moves! 🎉`;
  if (isDemo) return isMotionEnabled ? "Playing by itself. Click a tile to take over." : "Click a tile to play.";
  return `Moves: ${moves}`;
};

const PuzzleGame = () => {
  const isMotionEnabled = useMotion();
  const { ref: viewRef, isInView } = useInView<HTMLDivElement>();
  const game = usePuzzleGame(isMotionEnabled && isInView);
  const { containerRef, hasFailed } = usePuzzleEngine({
    board: game.board,
    isMotionEnabled,
    onSelect: game.select,
  });

  const handleKey = (event: KeyboardEvent) => {
    if (!event.key.startsWith("Arrow")) return;
    // Arrow keys belong to the puzzle while it has focus, even at an edge
    event.preventDefault();
    const cell = getArrowCell(game.board, event.key);
    if (cell !== null) game.select(cell);
  };

  return (
    <div ref={viewRef} data-no-drag className="mx-auto w-full max-w-md">
      <div
        ref={containerRef}
        role="group"
        tabIndex={0}
        onKeyDown={handleKey}
        aria-label="Sliding number puzzle. Use the arrow keys to move tiles."
        data-testid="puzzle"
        data-board={game.board.join(",")}
        className="aspect-square w-full outline-offset-4 focus-visible:outline-2 focus-visible:outline-cyan-300"
      >
        {hasFailed && <p className="p-6 text-center text-white/60">The puzzle needs a browser with 3D graphics.</p>}
      </div>
      <p aria-live="polite" className="mt-3 text-center text-sm text-white/65">
        {describe(game.isDemo, game.hasWon, game.moves, isMotionEnabled)}
      </p>
      <div className="mt-4 flex justify-center gap-3">
        <button type="button" onClick={game.shuffle} className={BUTTON}>
          <Shuffle className="h-4 w-4" /> Shuffle
        </button>
        <button type="button" onClick={game.reset} className={BUTTON}>
          <RotateCcw className="h-4 w-4" /> Solve
        </button>
      </div>
    </div>
  );
};

export default PuzzleGame;
