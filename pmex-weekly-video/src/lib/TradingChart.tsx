import React, { useId } from "react";
import { interpolate } from "remotion";
import { COLOR, FONT } from "../theme";
import { ease, fmtNum, fmtPct, prog } from "./anim";

export type Candle = [number, number, number, number]; // open, high, low, close
type Level = { label: string; value: number; kind: "resistance" | "support" };

export type ChartGeom = {
  x: (i: number) => number;
  y: (v: number) => number;
  plot: { l: number; r: number; t: number; b: number };
};

const niceStep = (span: number, count = 5) => {
  const raw = span / count;
  const p = Math.pow(10, Math.floor(Math.log10(raw)));
  const m = raw / p;
  return (m < 1.5 ? 1 : m < 3 ? 2 : m < 7 ? 5 : 10) * p;
};

const sma = (c: Candle[], n: number) =>
  c.map((_, i) => (i < n - 1 ? null : c.slice(i - n + 1, i + 1).reduce((a, k) => a + k[3], 0) / n));

/**
 * Trading-terminal style candlestick chart on a clean panel:
 * right price axis, grid, candles building bar-by-bar, moving average,
 * live last-price tag and support/resistance tags.
 * All timings are beat frames (see useVFrame).
 */
export const TradingChart: React.FC<{
  f: number;
  candles: Candle[];
  x: number;
  y: number;
  w: number;
  h: number;
  symbol: string;
  decimals: number;
  panelIn: number;
  buildStart: number;
  buildDur: number;
  levels?: Level[];
  levelsStart?: number;
  startLabel?: string;
  endLabel?: string;
  maPeriod?: number;
  overlay?: (g: ChartGeom) => React.ReactNode;
}> = ({
  f, candles, x, y, w, h, symbol, decimals, panelIn, buildStart, buildDur,
  levels = [], levelsStart = Infinity, startLabel, endLabel, maPeriod = 5, overlay,
}) => {
  const clip = "ma" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const n = candles.length;
  const AXIS = 132;
  const plot = { l: 26, r: w - AXIS, t: 110, b: h - 58 };

  const vals = [...candles.flatMap((c) => [c[1], c[2]]), ...levels.map((l) => l.value)];
  const lo0 = Math.min(...vals);
  const hi0 = Math.max(...vals);
  const pad = (hi0 - lo0) * 0.08;
  const step = niceStep(hi0 - lo0 + 2 * pad);
  const lo = lo0 - pad;
  const hi = hi0 + pad;
  const ticks: number[] = [];
  for (let v = Math.ceil(lo / step) * step; v <= hi; v += step) ticks.push(v);
  const tickDigits = step < 1 ? (step < 0.1 ? 2 : 1) : 0;

  const slot = (plot.r - plot.l) / n;
  const cx = (i: number) => plot.l + slot * (i + 0.5);
  const cy = (v: number) => plot.t + ((hi - v) / (hi - lo)) * (plot.b - plot.t);
  const bodyW = slot * 0.62;

  // build progress: fractional candle index
  const build = interpolate(f, [buildStart, buildStart + buildDur], [0, n], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const candleP = (i: number) => Math.min(1, Math.max(0, ease(Math.min(1, Math.max(0, (build - i) / 1.6)))));

  // live price: glides along the closes as bars print
  const k = Math.min(n - 1, Math.floor(build));
  const frac = Math.min(1, build - k);
  const livePrice = build <= 0 ? candles[0][0] : k >= n - 1 ? candles[n - 1][3] : candles[k][3] + (candles[k + 1][3] - candles[k][3]) * Math.max(0, frac - 0.4) / 0.6;
  const prevClose = k > 0 ? candles[k - 1][3] : candles[0][0];
  const liveUp = candles[k][3] >= prevClose;
  const liveColor = liveUp ? COLOR.up : COLOR.down;
  const dayChange = ((candles[k][3] - prevClose) / prevClose) * 100;

  const ma = sma(candles, maPeriod);
  const maPath = ma
    .map((v, i) => (v === null ? null : `${cx(i).toFixed(1)},${cy(v).toFixed(1)}`))
    .filter(Boolean)
    .map((p, i) => `${i === 0 ? "M" : "L"}${p}`)
    .join(" ");
  const revealX = plot.l + (Math.min(build, n) / n) * (plot.r - plot.l);

  const panelP = prog(f, panelIn, 18);
  const liveOn = prog(f, buildStart, 8);

  // axis tags: last price wins; nudge level tags clear of it
  const TAG_H = 40;
  const liveY = cy(livePrice);
  const levelTags = levels.map((l) => {
    let ty = cy(l.value);
    const dy = ty - liveY;
    if (Math.abs(dy) < TAG_H + 4) ty = liveY + (dy <= 0 ? -1 : 1) * (TAG_H + 4);
    return { ...l, ty, ly: cy(l.value) };
  });

  const label = { fontFamily: FONT.body, fontWeight: 700 } as const;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        height: h,
        background: "#FFFFFF",
        border: `2px solid ${COLOR.faint}`,
        borderRadius: 22,
        boxShadow: "0 18px 40px rgba(60, 45, 10, 0.10)",
        opacity: panelP,
        translate: `0px ${(1 - panelP) * 24}px`,
        overflow: "hidden",
      }}
    >
      <svg width={w} height={h} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <clipPath id={clip}>
            <rect x={0} y={0} width={revealX} height={h} />
          </clipPath>
        </defs>

        {/* header: symbol · timeframe · legend · live quote */}
        <text x={26} y={50} {...label} fontWeight={800} fontSize={32} fill={COLOR.ink}>{symbol}</text>
        <rect x={26} y={62} width={58} height={30} rx={7} fill="#F1ECE0" />
        <text x={55} y={84} {...label} fontSize={22} fill={COLOR.muted} textAnchor="middle">1D</text>
        <line x1={98} y1={77} x2={126} y2={77} stroke={COLOR.amber} strokeWidth={5} strokeLinecap="round" />
        <text x={134} y={84} {...label} fontSize={22} fill={COLOR.muted}>MA {maPeriod}</text>
        <g opacity={liveOn}>
          <text x={w - 26} y={52} {...label} fontWeight={800} fontSize={38} fill={liveColor} textAnchor="end" style={{ fontVariantNumeric: "tabular-nums" }}>
            {fmtNum(livePrice, decimals)}
          </text>
          <text x={w - 26} y={84} {...label} fontSize={24} fill={liveColor} textAnchor="end">
            {fmtPct(dayChange, 2)} 1D
          </text>
        </g>

        {/* grid + price axis */}
        {ticks.map((v) => (
          <g key={v}>
            <line x1={plot.l} y1={cy(v)} x2={plot.r} y2={cy(v)} stroke="#EFEAE0" strokeWidth={1.5} />
            <text x={plot.r + 14} y={cy(v) + 8} {...label} fontWeight={600} fontSize={22} fill="#8C8C8C">
              {fmtNum(v, tickDigits)}
            </text>
          </g>
        ))}
        {[0.25, 0.5, 0.75].map((t) => (
          <line key={t} x1={plot.l + t * (plot.r - plot.l)} y1={plot.t} x2={plot.l + t * (plot.r - plot.l)} y2={plot.b} stroke="#F4F0E8" strokeWidth={1.5} />
        ))}
        <line x1={plot.r} y1={plot.t - 10} x2={plot.r} y2={plot.b} stroke="#E2DCCF" strokeWidth={2} />
        <line x1={plot.l} y1={plot.b} x2={plot.r} y2={plot.b} stroke="#E2DCCF" strokeWidth={2} />
        {startLabel ? <text x={plot.l} y={plot.b + 36} {...label} fontWeight={600} fontSize={22} fill="#8C8C8C">{startLabel}</text> : null}
        {endLabel ? <text x={plot.r} y={plot.b + 36} {...label} fontWeight={600} fontSize={22} fill="#8C8C8C" textAnchor="end">{endLabel}</text> : null}

        {/* support / resistance */}
        {levelTags.map((l, i) => {
          const p = prog(f, levelsStart + i * 10, 22);
          if (p <= 0) return null;
          const c = l.kind === "resistance" ? COLOR.down : COLOR.up;
          return (
            <g key={l.label}>
              <line x1={plot.l} y1={l.ly} x2={plot.l + (plot.r - plot.l) * p} y2={l.ly} stroke={c} strokeWidth={3} strokeDasharray="14 9" />
              <text x={plot.l + 6} y={l.ly + (l.kind === "resistance" ? -12 : 30)} {...label} fontWeight={800} fontSize={21} letterSpacing={1.5} fill={c} opacity={p}>
                {l.label.toUpperCase()}
              </text>
              <g opacity={p}>
                <rect x={plot.r + 4} y={l.ty - TAG_H / 2} width={AXIS - 10} height={TAG_H} rx={7} fill="#FFFFFF" stroke={c} strokeWidth={2.5} />
                <text x={plot.r + 4 + (AXIS - 10) / 2} y={l.ty + 8} {...label} fontWeight={800} fontSize={22} fill={c} textAnchor="middle">
                  {fmtNum(l.value, decimals)}
                </text>
              </g>
            </g>
          );
        })}

        {/* candles */}
        {candles.map(([o, hgh, lw, c], i) => {
          const p = candleP(i);
          if (p <= 0) return null;
          const up = c >= o;
          const col = up ? COLOR.up : COLOR.down;
          const cur = o + (c - o) * p;
          const top = Math.min(cy(o), cy(cur));
          const bh = Math.max(2.5, Math.abs(cy(cur) - cy(o)));
          const wickTop = cy(o) + (cy(Math.max(hgh, o)) - cy(o)) * p;
          const wickBot = cy(o) + (cy(Math.min(lw, o)) - cy(o)) * p;
          return (
            <g key={i}>
              <line x1={cx(i)} y1={wickTop} x2={cx(i)} y2={wickBot} stroke={col} strokeWidth={3} strokeLinecap="round" />
              <rect x={cx(i) - bodyW / 2} y={top} width={bodyW} height={bh} rx={2.5} fill={col} />
            </g>
          );
        })}

        {/* moving average, revealed with the candles */}
        <path d={maPath} fill="none" stroke={COLOR.amber} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" clipPath={`url(#${clip})`} />

        {/* live last-price line + axis tag */}
        <g opacity={liveOn}>
          <line x1={plot.l} y1={liveY} x2={plot.r} y2={liveY} stroke={liveColor} strokeWidth={2} strokeDasharray="4 6" opacity={0.8} />
          <rect x={plot.r + 4} y={liveY - TAG_H / 2} width={AXIS - 10} height={TAG_H} rx={7} fill={liveColor} />
          <text x={plot.r + 4 + (AXIS - 10) / 2} y={liveY + 8} {...label} fontWeight={800} fontSize={22} fill="#FFFFFF" textAnchor="middle" style={{ fontVariantNumeric: "tabular-nums" }}>
            {fmtNum(livePrice, decimals)}
          </text>
        </g>

        {overlay ? overlay({ x: cx, y: cy, plot }) : null}
      </svg>
    </div>
  );
};
