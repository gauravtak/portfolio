import { PerspectiveCamera, Scene, WebGLRenderer } from "three";
import type { Viewport } from "./layout";

const FIELD_OF_VIEW = 45;
const CAMERA_DISTANCE = 9;
const MAX_PIXEL_RATIO = 2;

function createRenderer() {
  try {
    return new WebGLRenderer({ alpha: true, antialias: false, powerPreference: "high-performance" });
  } catch (error) {
    console.warn("WebGL is not available, showing the plain background", error);
    return null;
  }
}

export function createStage(container: HTMLElement, onResize: () => void) {
  const renderer = createRenderer();
  if (!renderer) return null;
  const scene = new Scene();
  const camera = new PerspectiveCamera(FIELD_OF_VIEW, 1, 0.1, 100);
  camera.position.z = CAMERA_DISTANCE;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO));
  container.appendChild(renderer.domElement);

  const resize = () => {
    renderer.setSize(container.clientWidth, container.clientHeight);
    camera.aspect = container.clientWidth / Math.max(1, container.clientHeight);
    camera.updateProjectionMatrix();
    onResize();
  };
  const observer = new ResizeObserver(resize);
  observer.observe(container);

  const worldHeight = 2 * Math.tan((FIELD_OF_VIEW * Math.PI) / 360) * CAMERA_DISTANCE;
  const getViewport = (): Viewport => ({
    pixelWidth: window.innerWidth,
    worldWidth: worldHeight * camera.aspect,
    worldHeight,
  });

  return {
    renderer,
    scene,
    camera,
    getViewport,
    render: () => renderer.render(scene, camera),
    dispose() {
      observer.disconnect();
      renderer.setAnimationLoop(null);
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    },
  };
}
