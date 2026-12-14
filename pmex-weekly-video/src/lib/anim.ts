import { Easing, interpolate } from "remotion";

export const ease = Easing.bezier(0.16, 1, 0.3, 1);
export const drawEase = Easing.bezier(0.45, 0, 0.25, 1);

/** Global animation speed: < 1 makes every draw-on and reveal snappier. */
export const SPEED = 0.65;

/** 0→1 progress between `start` and `start + dur × SPEED` (frames), clamped. */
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

/** Fade + small rise, used for most text reveals. */
export const reveal = (frame: number, start: number, dur = 14) => {
  const p = prog(frame, start, dur);
  return { opacity: p, translate: `0px ${(1 - p) * 18}px` };
};

export const fmtPct = (v: number, digits = 1) =>
  `${v > 0 ? "+" : v < 0 ? "−" : ""}${Math.abs(v).toFixed(digits)}%`;

export const fmtNum = (v: number, digits = 2) =>
  v.toLocaleString("en-US", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
