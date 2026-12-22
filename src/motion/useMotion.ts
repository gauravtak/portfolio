import { useSyncExternalStore } from "react";
import { motionStore } from "./motionStore";

export const useMotion = () => useSyncExternalStore(motionStore.subscribe, motionStore.get);
