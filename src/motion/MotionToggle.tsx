import { Pause, Play } from "lucide-react";
import { motionStore } from "./motionStore";
import { useMotion } from "./useMotion";

const MotionToggle = () => {
  const isMotionEnabled = useMotion();
  const Icon = isMotionEnabled ? Pause : Play;
  const label = isMotionEnabled ? "Pause animations" : "Play animations";

  return (
    <button
      type="button"
      onClick={motionStore.toggle}
      aria-label={label}
      title={label}
      className="border border-white/10 bg-white/[0.03] p-2.5 text-white/70 transition hover:border-cyan-300/40 hover:text-white"
    >
      <Icon className="h-4 w-4" />
    </button>
  );
};

export default MotionToggle;
