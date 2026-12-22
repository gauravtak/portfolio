import { useEffect, useRef } from "react";
import { motionStore } from "../motion/motionStore";
import { useMotion } from "../motion/useMotion";
import type { Engine } from "./engine";
import { sceneStore } from "./sceneStore";

const SceneBackground = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<Engine | null>(null);
  const isMotionEnabled = useMotion();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    let isDisposed = false;
    let cleanup = () => {};

    const start = async () => {
      // Loaded on demand so the text never waits for three.js
      const { createEngine } = await import("./engine");
      if (isDisposed) return;
      const engine = createEngine(container);
      if (!engine) {
        document.documentElement.dataset.webgl = "off";
        return;
      }
      engine.setMotion(motionStore.get());
      engineRef.current = engine;
      const unsubscribe = sceneStore.subscribe((target) => {
        engine.setTarget(target);
        container.dataset.shape = target.shape;
      });
      cleanup = () => {
        unsubscribe();
        engine.dispose();
        engineRef.current = null;
      };
    };
    start().catch((error: unknown) => console.warn("3D background failed to load", error));

    return () => {
      isDisposed = true;
      cleanup();
    };
  }, []);

  useEffect(() => {
    engineRef.current?.setMotion(isMotionEnabled);
  }, [isMotionEnabled]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      data-testid="scene"
      className="pointer-events-none fixed inset-0 -z-10"
    />
  );
};

export default SceneBackground;
