import type { ReactNode } from "react";
import { useInView } from "../../hooks/useInView";

type RevealProps = { children: ReactNode; delay?: number; className?: string };

const Reveal = ({ children, delay = 0, className }: RevealProps) => {
  const { ref, isInView } = useInView<HTMLDivElement>({ once: true });

  return (
    <div
      ref={ref}
      data-reveal={isInView ? "visible" : "hidden"}
      style={{ transitionDelay: `${delay}ms` }}
      className={className}
    >
      {children}
    </div>
  );
};

export default Reveal;
