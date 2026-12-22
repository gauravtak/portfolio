import type { ReactNode } from "react";
import type { Side } from "../../scene/sceneStore";
import type { ShapeName } from "../../scene/shapes";
import { useSceneSection } from "../../scene/useSceneSection";

type SectionProps = {
  shape: ShapeName;
  side: Side;
  opacity?: number;
  isShowcase?: boolean;
  label: string;
  children: ReactNode;
};

// Text takes the half of the screen that the 3D shape leaves free
const COLUMN: Record<Side, string> = {
  right: "w-full lg:mr-auto lg:w-[52%]",
  left: "w-full lg:ml-auto lg:w-[48%]",
  center: "mx-auto w-full max-w-3xl",
};

const SPACING = {
  showcase: "min-h-[100svh] pb-16 pt-[42svh] lg:pb-24 lg:pt-28",
  content: "min-h-[85svh] py-24",
};

const Section = ({ shape, side, opacity = 1, isShowcase = false, label, children }: SectionProps) => {
  const ref = useSceneSection({ shape, side, opacity, isShowcase });
  const spacing = isShowcase ? SPACING.showcase : SPACING.content;

  return (
    <section ref={ref} aria-label={label} className={`mx-auto flex w-full max-w-6xl flex-col justify-center px-5 ${spacing}`}>
      <div className={COLUMN[side]}>{children}</div>
    </section>
  );
};

export default Section;
