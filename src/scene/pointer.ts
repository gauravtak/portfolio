type PointerHandlers = {
  onClick: (x: number, y: number) => void;
  onDrag: (deltaX: number, deltaY: number) => void;
};

const CLICK_SLOP = 6;
// Dragging from text or controls must still select or click them
const NO_DRAG = "a,button,input,textarea,select,canvas,p,h1,h2,h3,h4,li,span,article,[data-no-drag]";

export function createPointerInput({ onClick, onDrag }: PointerHandlers) {
  const state = { x: 0, y: 0, isActive: false };
  let press: { x: number; y: number } | null = null;
  let drag: { x: number; y: number } | null = null;
  const abort = new AbortController();
  const options = { signal: abort.signal };

  const track = (event: PointerEvent) => {
    state.x = (event.clientX / window.innerWidth) * 2 - 1;
    state.y = 1 - (event.clientY / window.innerHeight) * 2;
    state.isActive = true;
    if (!drag) return;
    onDrag(event.clientX - drag.x, event.clientY - drag.y);
    drag = { x: event.clientX, y: event.clientY };
  };

  const down = (event: PointerEvent) => {
    track(event);
    press = { x: event.clientX, y: event.clientY };
    const target = event.target as Element;
    if (event.button !== 0 || target.closest(NO_DRAG)) return;
    drag = press;
    if (event.pointerType === "mouse") event.preventDefault();
  };

  const release = (event: PointerEvent) => {
    const isClick = press && Math.hypot(event.clientX - press.x, event.clientY - press.y) < CLICK_SLOP;
    if (isClick && !(event.target as Element).closest("[data-no-drag]")) onClick(state.x, state.y);
    press = null;
    drag = null;
    if (event.pointerType !== "mouse") state.isActive = false;
  };

  const cancel = () => {
    press = null;
    drag = null;
    state.isActive = false;
  };

  window.addEventListener("pointermove", track, options);
  window.addEventListener("pointerdown", down, options);
  window.addEventListener("pointerup", release, options);
  window.addEventListener("pointercancel", cancel, options);
  document.documentElement.addEventListener("pointerleave", cancel, options);

  return { state, dispose: () => abort.abort() };
}
