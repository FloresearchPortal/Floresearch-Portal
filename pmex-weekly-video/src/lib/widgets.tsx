import React from "react";
import { Easing, interpolate } from "remotion";
import { COLOR, FONT } from "../theme";
import { prog, reveal } from "./anim";

const CARD: React.CSSProperties = {
  position: "absolute",
  background: "#FFFFFF",
  border: `2px solid ${COLOR.faint}`,
  borderRadius: 20,
  boxShadow: "0 14px 32px rgba(60, 45, 10, 0.09)",
};

/** Up / down triangle in a tinted circle. */
export const DirBadge: React.FC<{ direction: "up" | "down"; size?: number }> = ({ direction, size = 64 }) => {
  const c = direction === "up" ? COLOR.up : COLOR.down;
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        background: direction === "up" ? "rgba(26,127,100,0.12)" : "rgba(192,57,43,0.12)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      <svg width={size * 0.5} height={size * 0.5} viewBox="0 0 20 20">
        <path d={direction === "up" ? "M10 3 L18 16 L2 16 Z" : "M10 17 L18 4 L2 4 Z"} fill={c} strokeLinejoin="round" />
      </svg>
    </div>
  );
};

/** A market effect: "US Dollar ▼ under pressure". */
export const ImpactCard: React.FC<{
  f: number;
  start: number;
  x: number;
  y: number;
  w: number;
  h?: number;
  label: string;
  note: string;
  direction: "up" | "down";
}> = ({ f, start, x, y, w, h = 150, label, note, direction }) => {
  const p = prog(f, start, 22);
  const c = direction === "up" ? COLOR.up : COLOR.down;
  const compact = w < 470;
  return (
    <div
      style={{
        ...CARD,
        left: x,
        top: y,
        width: w,
        height: h,
        borderLeft: `10px solid ${c}`,
        display: "flex",
        alignItems: "center",
        gap: compact ? 16 : 20,
        padding: compact ? "0 18px" : "0 24px",
        boxSizing: "border-box",
        opacity: p,
        translate: `0px ${(1 - p) * 20}px`,
        scale: `${0.97 + 0.03 * p}`,
      }}
    >
      <DirBadge direction={direction} size={compact ? 58 : 70} />
      <div style={{ minWidth: 0 }}>
        <div style={{ fontFamily: FONT.head, fontWeight: 600, fontSize: compact ? 34 : 38, color: COLOR.ink, lineHeight: 1.1 }}>{label}</div>
        <div style={{ fontFamily: FONT.body, fontWeight: 800, fontSize: compact ? 28 : 30, color: c, lineHeight: 1.15 }}>{note}</div>
      </div>
    </div>
  );
};

/** Calendar date card with Floret gold header. */
export const DateCard: React.FC<{
  f: number;
  start: number;
  x: number;
  y: number;
  w: number;
  h: number;
  month: string;
  day: string;
  title: string;
}> = ({ f, start, x, y, w, h, month, day, title }) => {
  const p = prog(f, start, 22);
  return (
    <div
      style={{
        ...CARD,
        left: x,
        top: y,
        width: w,
        height: h,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        opacity: p,
        translate: `0px ${(1 - p) * 24}px`,
      }}
    >
      <div
        style={{
          width: "100%",
          height: 74,
          background: COLOR.gold,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: FONT.body,
          fontWeight: 800,
          fontSize: 32,
          letterSpacing: 4,
          color: COLOR.ink,
        }}
      >
        {month}
      </div>
      <div style={{ fontFamily: FONT.head, fontWeight: 600, fontSize: h > 380 ? 170 : 120, lineHeight: 1.05, color: COLOR.ink, marginTop: 14 }}>{day}</div>
      <div
        style={{
          fontFamily: FONT.body,
          fontWeight: 700,
          fontSize: 34,
          lineHeight: 1.2,
          color: COLOR.muted,
          textAlign: "center",
          padding: "0 26px",
          ...reveal(f, start + 8, 18),
        }}
      >
        {title}
      </div>
    </div>
  );
};

/** Semicircle gauge (calm → high) with a settling needle. */
export const Gauge: React.FC<{ f: number; start: number; cx: number; cy: number; r: number; value: number; label: string }> = ({
  f,
  start,
  cx,
  cy,
  r,
  value,
  label,
}) => {
  const p = prog(f, start, 18);
  const v = interpolate(f, [start + 6, start + 48], [0.05, value], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.3, 1.3, 0.5, 1),
  });
  const pt = (t: number, rr: number): [number, number] => [cx + Math.cos(Math.PI + t * Math.PI) * rr, cy + Math.sin(Math.PI + t * Math.PI) * rr];
  const arc = (a: number, b: number) => {
    const [x0, y0] = pt(a, r);
    const [x1, y1] = pt(b, r);
    return `M${x0},${y0} A${r},${r} 0 0 1 ${x1},${y1}`;
  };
  const [nx, ny] = pt(v, r - 34);
  const seg = [
    { a: 0, b: 0.33, c: COLOR.up },
    { a: 0.345, b: 0.655, c: COLOR.amber },
    { a: 0.67, b: 1, c: COLOR.down },
  ];
  return (
    <div style={{ position: "absolute", left: cx - r - 40, top: cy - r - 30, width: (r + 40) * 2, height: r + 130, opacity: p, translate: `0px ${(1 - p) * 16}px` }}>
      <svg width={(r + 40) * 2} height={r + 130} viewBox={`${cx - r - 40} ${cy - r - 30} ${(r + 40) * 2} ${r + 130}`}>
        {seg.map((s) => (
          <path key={s.a} d={arc(s.a, s.b)} fill="none" stroke={s.c} strokeWidth={26} strokeLinecap="butt" />
        ))}
        <line x1={cx} y1={cy} x2={nx} y2={ny} stroke={COLOR.ink} strokeWidth={8} strokeLinecap="round" />
        <circle cx={cx} cy={cy} r={16} fill={COLOR.ink} />
        <text x={cx - r} y={cy + 44} textAnchor="middle" fontFamily={FONT.body} fontWeight={700} fontSize={26} fill={COLOR.muted}>low</text>
        <text x={cx + r} y={cy + 44} textAnchor="middle" fontFamily={FONT.body} fontWeight={700} fontSize={26} fill={COLOR.muted}>high</text>
        <text x={cx} y={cy + 72} textAnchor="middle" fontFamily={FONT.body} fontWeight={800} fontSize={34} fill={COLOR.ink}>{label}</text>
      </svg>
    </div>
  );
};

/** Two-sided balance that rocks gently: "which way next?" */
export const Seesaw: React.FC<{ f: number; start: number; cx: number; cy: number; left: string; right: string; half?: number }> = ({
  f,
  start,
  cx,
  cy,
  left,
  right,
  half = 390,
}) => {
  const p = prog(f, start, 22);
  const amp = 7 * prog(f, start + 10, 40);
  const tilt = amp * Math.sin(Math.max(0, f - start - 10) / 24);
  const box = (label: string, x: number, accent: string) => (
    <div
      style={{
        position: "absolute",
        left: x,
        top: -118,
        width: 270,
        height: 104,
        background: "#FFFFFF",
        border: `2px solid ${COLOR.faint}`,
        borderTop: `8px solid ${accent}`,
        borderRadius: 16,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: FONT.head,
        fontWeight: 600,
        fontSize: 38,
        color: COLOR.ink,
        boxShadow: "0 10px 24px rgba(60,45,10,0.08)",
      }}
    >
      {label}
    </div>
  );
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, opacity: p }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <path d={`M${cx - 70},${cy + 110} L${cx},${cy} L${cx + 70},${cy + 110} Z`} fill={COLOR.amber} stroke={COLOR.ink} strokeWidth={4} strokeLinejoin="round" />
        <line x1={cx - 200} y1={cy + 112} x2={cx + 200} y2={cy + 112} stroke={COLOR.ink} strokeWidth={4} strokeLinecap="round" />
      </svg>
      <div style={{ position: "absolute", left: cx - half, top: cy - 18, width: half * 2, height: 18, transformOrigin: `${half}px 18px`, rotate: `${tilt}deg` }}>
        <div style={{ position: "absolute", inset: 0, background: COLOR.ink, borderRadius: 9 }} />
        {box(left, 0, COLOR.gold)}
        {box(right, half * 2 - 270, COLOR.gold)}
      </div>
    </div>
  );
};
