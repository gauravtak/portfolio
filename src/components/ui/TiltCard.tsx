import type { HTMLAttributes, PointerEvent } from "react";
import { useMotion } from "../../motion/useMotion";

const MAX_TILT_DEGREES = 7;

const resetTilt = (card: HTMLElement) => {
  card.style.setProperty("--tilt-x", "0deg");
  card.style.setProperty("--tilt-y", "0deg");
};

const TiltCard = ({ className = "", onPointerLeave, ...props }: HTMLAttributes<HTMLElement>) => {
  const isMotionEnabled = useMotion();

  const tilt = (event: PointerEvent<HTMLElement>) => {
    if (!isMotionEnabled || event.pointerType !== "mouse") return;
    const card = event.currentTarget;
    const box = card.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;
    card.style.setProperty("--tilt-x", `${(0.5 - y) * MAX_TILT_DEGREES}deg`);
    card.style.setProperty("--tilt-y", `${(x - 0.5) * MAX_TILT_DEGREES}deg`);
    card.style.setProperty("--glow-x", `${x * 100}%`);
    card.style.setProperty("--glow-y", `${y * 100}%`);
  };

  return (
    <article
      {...props}
      onPointerMove={tilt}
      onPointerLeave={(event) => {
        resetTilt(event.currentTarget);
        onPointerLeave?.(event);
      }}
      className={`tilt-card panel relative ${className}`}
    />
  );
};

export default TiltCard;
