import {
  AmbientLight,
  DirectionalLight,
  PerspectiveCamera,
  PointLight,
  Scene,
  WebGLRenderer,
} from "three";

const CAMERA_DISTANCE = 8;
const FIELD_OF_VIEW = 34;

export function createPuzzleStage(container: HTMLElement) {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ alpha: true, antialias: true });
  } catch (error) {
    console.warn("WebGL is not available for the puzzle", error);
    return null;
  }
  const scene = new Scene();
  const camera = new PerspectiveCamera(FIELD_OF_VIEW, 1, 0.1, 50);
  camera.position.z = CAMERA_DISTANCE;
  const sun = new DirectionalLight("#ffffff", 1.6);
  sun.position.set(-3, 4, 5);
  // The glint light follows the pointer across the tiles
  const glint = new PointLight("#67e8f9", 14, 12);
  glint.position.set(1.5, 1.5, 1.8);
  scene.add(new AmbientLight("#c4b5fd", 1.1), sun, glint);

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);
  const resize = () => renderer.setSize(container.clientWidth, container.clientWidth);
  const observer = new ResizeObserver(resize);
  observer.observe(container);

  return {
    renderer,
    scene,
    camera,
    glint,
    dispose() {
      observer.disconnect();
      renderer.setAnimationLoop(null);
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    },
  };
}
