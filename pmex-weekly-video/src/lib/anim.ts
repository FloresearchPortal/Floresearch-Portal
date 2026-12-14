import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

/**
 * All scene timings are written in "beat frames" at 30 per second.
 * useVFrame() converts the real frame to that clock, so rendering at 60 fps
 * keeps the same timing but doubles the smoothness of every motion.
 */
export const BASE_FPS = 30;
export const useVFrame = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (frame * BASE_FPS) / fps;
};

/** Soft ease-out for reveals: gentle start, long glide (no "pop"). */
export const ease = Easing.bezier(0.25, 0.1, 0.25, 1);
/** Pen-drawing ease: accelerates in, settles out, like a hand stroke. */
export const drawEase = Easing.bezier(0.42, 0, 0.2, 1);

/** Global animation speed multiplier (1 = as written; < 1 = snappier). */
export const SPEED = 1;

/** 0→1 progress between `start` and `start + dur × SPEED` (beat frames), clamped. */
export const prog = (
  frame: number,
  start: number,
  dur: number,
  easing: (t: number) => number = ease,
) =>
  interpolate(frame, [start, start + Math.max(1, dur * SPEED)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });

/** Fade + short rise, used for most text reveals. */
export const reveal = (frame: number, start: number, dur = 18) => {
  const p = prog(frame, start, dur);
  return { opacity: p, translate: `0px ${(1 - p) * 14}px` };
};

export const fmtPct = (v: number, digits = 1) =>
  `${v > 0 ? "+" : v < 0 ? "−" : ""}${Math.abs(v).toFixed(digits)}%`;

export const fmtNum = (v: number, digits = 2) =>
  v.toLocaleString("en-US", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
