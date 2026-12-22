import { Raycaster, Vector2, type Camera, type Object3D } from "three";

type InputOptions = {
  element: HTMLElement;
  camera: Camera;
  targets: Object3D[];
  onSelect: (value: number) => void;
};

export function createPuzzleInput({ element, camera, targets, onSelect }: InputOptions) {
  const pointer = new Vector2();
  const raycaster = new Raycaster();
  const state = { pointer, isOver: false, hovered: 0 };
  const abort = new AbortController();
  const options = { signal: abort.signal };

  const pick = (event: PointerEvent) => {
    const box = element.getBoundingClientRect();
    pointer.set(((event.clientX - box.left) / box.width) * 2 - 1, 1 - ((event.clientY - box.top) / box.height) * 2);
    raycaster.setFromCamera(pointer, camera);
    const hit = raycaster.intersectObjects(targets, false)[0];
    return hit ? (hit.object.userData.value as number) : 0;
  };

  element.addEventListener(
    "pointermove",
    (event) => {
      state.hovered = pick(event);
      state.isOver = true;
      element.style.cursor = state.hovered ? "pointer" : "default";
    },
    options,
  );
  element.addEventListener("click", (event) => onSelect(pick(event as PointerEvent)), options);
  element.addEventListener(
    "pointerleave",
    () => {
      state.isOver = false;
      state.hovered = 0;
    },
    options,
  );

  return { state, dispose: () => abort.abort() };
}
