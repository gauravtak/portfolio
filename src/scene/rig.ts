import type { Object3D, PerspectiveCamera } from "three";
import type { Layout } from "./layout";

const TAU = Math.PI * 2;
const SPIN_SPEED = 0.22;
const DRAG_SPEED = 0.45;
const SCROLL_SPIN = 0.0025;
const SWAY = 0.32;
const PARALLAX = 0.45;

const ease = (delta: number, rate: number) => 1 - Math.exp(-delta * rate);

type Frame = {
  delta: number;
  time: number;
  layout: Layout;
  isSpinning: boolean;
  tilt: number;
  pointer: { x: number; y: number };
  scrollDelta: number;
};

export function createRig(group: Object3D, camera: PerspectiveCamera) {
  const offset = { yaw: 0, pitch: 0, yawSpeed: 0, pitchSpeed: 0 };
  let spin = 0;
  let swayWeight = 1;
  let lean = 0;

  const turn = ({ delta, time, isSpinning, tilt, scrollDelta }: Frame) => {
    if (isSpinning) spin += delta * SPIN_SPEED + scrollDelta * SCROLL_SPIN;
    // Flat shapes return to the nearest full turn so they face the camera
    else spin += (Math.round(spin / TAU) * TAU - spin) * ease(delta, 3);
    swayWeight += ((isSpinning ? 0 : 1) - swayWeight) * ease(delta, 2);
    offset.yaw = (offset.yaw + offset.yawSpeed * delta) * Math.exp(-delta * 0.7);
    offset.pitch = (offset.pitch + offset.pitchSpeed * delta) * Math.exp(-delta * 1.2);
    offset.yawSpeed *= Math.exp(-delta * 3);
    offset.pitchSpeed *= Math.exp(-delta * 3);
    lean += (tilt - lean) * ease(delta, 2);
    const yaw = spin + Math.sin(time * 0.5) * SWAY * swayWeight + offset.yaw;
    group.rotation.set(offset.pitch + lean, yaw, lean * 0.45);
  };

  const place = ({ x, y, scale }: Layout, amount: number) => {
    group.position.x += (x - group.position.x) * amount;
    group.position.y += (y - group.position.y) * amount;
    group.scale.setScalar(group.scale.x + (scale - group.scale.x) * amount);
  };

  return {
    drag(deltaX: number, deltaY: number) {
      offset.yawSpeed += deltaX * DRAG_SPEED * 0.1;
      offset.pitchSpeed += deltaY * DRAG_SPEED * 0.05;
    },
    update(frame: Frame) {
      place(frame.layout, ease(frame.delta, 2.6));
      turn(frame);
      const amount = ease(frame.delta, 2);
      camera.position.x += (frame.pointer.x * PARALLAX - camera.position.x) * amount;
      camera.position.y += (frame.pointer.y * PARALLAX - camera.position.y) * amount;
      camera.lookAt(0, 0, 0);
    },
    snap(layout: Layout, tilt: number) {
      place(layout, 1);
      lean = tilt;
      group.rotation.set(tilt, 0, tilt * 0.45);
      camera.position.x = 0;
      camera.position.y = 0;
      camera.lookAt(0, 0, 0);
    },
  };
}
