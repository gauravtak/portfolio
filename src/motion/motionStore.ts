import { createStore } from "../lib/createStore";
import { resolveMotion } from "./resolveMotion";

const STORAGE_KEY = "portfolio.motion";

// Storage throws in some private browsing modes
function readStored(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

const store = createStore(
  resolveMotion(readStored(), window.matchMedia("(prefers-reduced-motion: reduce)").matches),
);

const applyToDocument = () => {
  document.documentElement.dataset.motion = store.get() ? "on" : "off";
};
applyToDocument();
store.subscribe(applyToDocument);

export const motionStore = {
  get: store.get,
  subscribe: store.subscribe,
  toggle() {
    store.set(!store.get());
    try {
      localStorage.setItem(STORAGE_KEY, store.get() ? "on" : "off");
    } catch (error) {
      console.warn("Motion preference could not be saved", error);
    }
  },
};
