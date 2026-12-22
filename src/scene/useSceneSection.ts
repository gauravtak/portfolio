import { useEffect, useRef } from "react";
import { sceneStore, type SceneTarget } from "./sceneStore";

// A zero-height line at mid-screen means only one section is active at a time
const MIDDLE_OF_SCREEN = "-50% 0px -50% 0px";

export function useSceneSection({ shape, side, opacity, isShowcase }: SceneTarget) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) sceneStore.enterSection({ shape, side, opacity, isShowcase });
      },
      { rootMargin: MIDDLE_OF_SCREEN },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [shape, side, opacity, isShowcase]);

  return ref;
}
