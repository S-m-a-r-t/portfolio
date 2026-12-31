"use client";

import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";
import styles from "./Projects.module.css";

const tiltQuery = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
const spring = 22;

function springStep(value: number, velocity: number, target: number, dt: number) {
  const offset = value - target;
  const rate = velocity + spring * offset;
  const decay = Math.exp(-spring * dt);
  return {
    value: target + (offset + rate * dt) * decay,
    velocity: (velocity - spring * rate * dt) * decay,
  };
}

export default function ProjectTiltCard({ children, labelledBy, strip }: {
  children: ReactNode;
  labelledBy: string;
  strip: boolean;
}) {
  const surface = useRef<HTMLDivElement>(null);
  const motion = useRef({ x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0, frame: 0, time: 0 });

  function tick(now: number) {
    const node = surface.current;
    if (!node) return;
    const state = motion.current;
    const dt = Math.min((now - state.time) / 1000, 0.05);
    state.time = now;
    const x = springStep(state.x, state.vx, state.tx, dt);
    const y = springStep(state.y, state.vy, state.ty, dt);
    const moving = Math.abs(x.value - state.tx) + Math.abs(y.value - state.ty)
      + Math.abs(x.velocity) + Math.abs(y.velocity) > 0.02;
    state.x = moving ? x.value : state.tx;
    state.y = moving ? y.value : state.ty;
    state.vx = moving ? x.velocity : 0;
    state.vy = moving ? y.velocity : 0;

    node.style.setProperty("--tilt-x", `${state.x}deg`);
    node.style.setProperty("--tilt-y", `${state.y}deg`);
    // Counter the horizontal offset introduced when a raised layer rotates around Y.
    node.style.setProperty("--depth-shift", String(-Math.tan(state.y * Math.PI / 180) * Math.cos(state.x * Math.PI / 180)));
    node.style.setProperty("--shadow-x", `${-state.y * 2}px`);
    node.style.setProperty("--shadow-y", `${state.x * 2}px`);
    state.frame = moving ? requestAnimationFrame(tick) : 0;
  }

  function aim(x: number, y: number) {
    const state = motion.current;
    state.tx = x;
    state.ty = y;
    if (state.frame) return;
    state.time = performance.now();
    state.frame = requestAnimationFrame(tick);
  }

  function follow(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || !window.matchMedia(tiltQuery).matches) return;
    const node = event.currentTarget;
    const { left, top, width, height } = node.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (event.clientX - left) / width));
    const y = Math.min(1, Math.max(0, (event.clientY - top) / height));
    const dx = 2 * x - 1;
    const dy = 2 * y - 1;
    const limit = (strip ? 3 : 6) / Math.max(1, Math.hypot(dx, dy));
    node.style.setProperty("--pointer-x", `${x * 100}%`);
    node.style.setProperty("--pointer-y", `${y * 100}%`);
    node.dataset.tilting = "true";
    aim(-dy * limit, dx * limit);
  }

  function reset() {
    if (surface.current?.dataset.tilting !== "true") return;
    delete surface.current.dataset.tilting;
    aim(0, 0);
  }

  useEffect(() => {
    const state = motion.current;
    const node = surface.current;
    const media = window.matchMedia(tiltQuery);
    function stopTilt() {
      cancelAnimationFrame(state.frame);
      Object.assign(state, { frame: 0, x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0 });
      if (!node) return;
      delete node.dataset.tilting;
      for (const property of ["--tilt-x", "--tilt-y", "--depth-shift", "--shadow-x", "--shadow-y"]) {
        node.style.removeProperty(property);
      }
    }
    media.addEventListener("change", stopTilt);
    return () => {
      media.removeEventListener("change", stopTilt);
      stopTilt();
    };
  }, []);

  return (
    <div
      ref={surface}
      className={styles.perspective}
      data-strip={strip || undefined}
      onPointerMove={follow}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      <article className={styles.card} aria-labelledby={labelledBy}>
        <div className={styles.glare} aria-hidden="true" />
        {children}
      </article>
    </div>
  );
}
