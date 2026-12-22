const WARMUP_FRAMES = 20;
const SAMPLE_FRAMES = 90;
const SLOW_FRAME_SECONDS = 1 / 40;

// Checks once after start-up whether this device needs a lighter scene
export function createFrameMonitor(onSlow: () => void) {
  let frames = 0;
  let total = 0;
  return (delta: number) => {
    frames += 1;
    if (frames <= WARMUP_FRAMES || frames > WARMUP_FRAMES + SAMPLE_FRAMES) return;
    total += delta;
    if (frames === WARMUP_FRAMES + SAMPLE_FRAMES && total / SAMPLE_FRAMES > SLOW_FRAME_SECONDS) onSlow();
  };
}
