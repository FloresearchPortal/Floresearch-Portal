import React from "react";
import { Img, staticFile } from "remotion";
import { COLOR, FONT, W } from "../theme";
import { drawEase, fmtNum, fmtPct, prog, reveal, useVFrame } from "../lib/anim";
import { RArrow, RCircle, RLine, RPoly, RRect } from "../lib/rough";
import { Accent, Headline, PAD, Paper, SceneFrame, Tag, Txt } from "../lib/ui";
import { beatAt } from "../lib/timing";
import type { SceneProps } from "./types";

/* ───────────────────────── A ─ Title card ───────────────────────── */

// Sketch candlesticks: [open, close, high, low] on a 0–100 scale.
const CANDLES: [number, number, number, number][] = [
  [20, 32, 36, 15], [32, 27, 38, 22], [27, 41, 46, 25], [41, 50, 55, 38],
  [50, 43, 53, 39], [43, 57, 62, 41], [57, 66, 71, 53], [66, 60, 69, 56], [60, 78, 83, 58],
];

const HookHeadline: React.FC<SceneProps> = ({ week, t }) => {
  const f = useVFrame();
  const d = week.intro.headline;
  const b0 = beatAt(t, 0);
  const b1 = beatAt(t, 1);
  const yOf = (v: number) => 1430 - v * 5.2;

  return (
    <Paper>
      <div style={{ position: "absolute", top: 330, width: W, display: "flex", justifyContent: "center", alignItems: "center", gap: 18, ...reveal(f, 0, 16) }}>
        <Img src={staticFile("brand/floret-icon.png")} style={{ width: 64, height: 61 }} />
        <Tag text={week.tag} size={38} />
      </div>
      <div
        style={{
          position: "absolute",
          top: 450,
          width: W,
          textAlign: "center",
          fontFamily: FONT.head,
          fontWeight: 600,
          fontSize: 104,
          lineHeight: 1.08,
          letterSpacing: -2,
          color: COLOR.ink,
          whiteSpace: "pre-line",
          ...reveal(f, b0 - 4, 20),
        }}
      >
        <Accent text={d.headline} />
      </div>
      <Txt x={W / 2} y={712} anchor="center" size={40} weight={500} color={COLOR.muted} style={reveal(f, b0 + 12, 18)}>
        {week.weekLabel}
      </Txt>
      <div style={{ position: "absolute", top: 790, width: W, display: "flex", justifyContent: "center", gap: 14 }}>
        {d.markets.map((m, i) => (
          <div
            key={m}
            style={{
              fontFamily: FONT.body,
              fontWeight: 800,
              fontSize: 30,
              color: COLOR.ink,
              border: `3px solid ${COLOR.ink}`,
              borderRadius: 6,
              padding: "6px 16px",
              ...reveal(f, b1 + i * 5, 16),
            }}
          >
            {m}
          </div>
        ))}
      </div>
      <svg width={W} height={1920} style={{ position: "absolute", inset: 0 }}>
        <RLine x1={110} y1={1450} x2={970} y2={1450} seed={3} progress={prog(f, b0, 24, drawEase)} />
        {CANDLES.map(([o, c, h, l], i) => {
          const x = 165 + i * 94;
          const start = b0 + 8 + i * 4;
          const top = yOf(Math.max(o, c));
          const bot = yOf(Math.min(o, c));
          return (
            <g key={i}>
              <RLine x1={x} y1={yOf(h)} x2={x} y2={yOf(l)} seed={10 + i} progress={prog(f, start, 16, drawEase)} />
              <RRect
                x={x - 26}
                y={top}
                w={52}
                h={Math.max(bot - top, 8)}
                seed={30 + i}
                wipe="btt"
                progress={prog(f, start + 4, 16, drawEase)}
                fillProgress={prog(f, start + 12, 18)}
                opts={{ fill: c >= o ? COLOR.up : COLOR.down, fillStyle: "hachure", hachureGap: 8, fillWeight: 2.5 }}
              />
            </g>
          );
        })}
        <RArrow x1={150} y1={1330} x2={930} y2={960} seed={77} progress={prog(f, b1 + 8, 30, drawEase)} opts={{ stroke: COLOR.amber, strokeWidth: 7, roughness: 1.4 }} head={40} />
      </svg>
    </Paper>
  );
};

/* ───────────────────────── B ─ Big numbers ───────────────────────── */

const Mover: React.FC<{
  f: number;
  start: number;
  y: number;
  label: string;
  change: number;
  seed: number;
}> = ({ f, start, y, label, change, seed }) => {
  const up = change >= 0;
  const color = up ? COLOR.up : COLOR.down;
  const count = prog(f, start + 4, 34, drawEase);
  const H = 360;
  return (
    <>
      <svg width={W} height={1920} style={{ position: "absolute", inset: 0 }}>
        <RRect x={PAD} y={y} w={W - PAD * 2} h={H} seed={seed} progress={0} fillProgress={prog(f, start, 28)} opacity={0.28} opts={{ fill: color, fillStyle: "hachure", hachureGap: 14, fillWeight: 2, stroke: "none" }} />
        <RRect x={PAD} y={y} w={W - PAD * 2} h={H} seed={seed + 1} progress={prog(f, start, 22, drawEase)} />
        <RArrow
          x1={880}
          y1={up ? y + H - 70 : y + 70}
          x2={880}
          y2={up ? y + 70 : y + H - 70}
          seed={seed + 2}
          head={34}
          progress={prog(f, start + 18, 24, drawEase)}
          opts={{ stroke: color, strokeWidth: 7 }}
        />
      </svg>
      <Txt x={PAD + 44} y={y + 40} size={46} style={reveal(f, start + 6, 18)}>
        {label}
      </Txt>
      <Txt
        x={PAD + 36}
        y={y + 100}
        font="head"
        size={210}
        weight={700}
        color={color}
        style={{ ...reveal(f, start + 4, 18), letterSpacing: -6, fontVariantNumeric: "tabular-nums" }}
      >
        {fmtPct(change * count)}
      </Txt>
    </>
  );
};

const HookNumbers: React.FC<SceneProps> = ({ week, t }) => {
  const f = useVFrame();
  const d = week.intro.numbers;
  const [b0, b1, b2] = [0, 1, 2].map((i) => beatAt(t, i));
  return (
    <SceneFrame tag={week.tag}>
      <Headline text={d.kicker} start={0} size={92} top={250} />
      <Mover f={f} start={b0} y={520} label={d.top.label} change={d.top.change} seed={700} />
      <Mover f={f} start={b1} y={930} label={d.bottom.label} change={d.bottom.change} seed={710} />
      <Txt x={W / 2} y={1350} anchor="center" font="head" size={56} weight={600} style={reveal(f, b2, 20)}>
        <Accent text={d.tagline} />
      </Txt>
    </SceneFrame>
  );
};

/* ───────────────────────── C ─ Question ───────────────────────── */

const HookQuestion: React.FC<SceneProps> = ({ week, t }) => {
  const f = useVFrame();
  const d = week.intro.question;
  const closes = week.metals.closes;
  const [b0, b1, b2] = [0, 1, 2].map((i) => beatAt(t, i));

  const X0 = 110;
  const X1 = 880;
  const Y0 = 660;
  const Y1 = 1270;
  const lo0 = Math.min(...closes);
  const span = d.level - lo0;
  const lo = lo0 - span * 0.08;
  const hi = d.level + span * 0.22;
  const y = (v: number) => Y1 - ((v - lo) / (hi - lo)) * (Y1 - Y0);
  const x = (i: number) => X0 + (i / (closes.length - 1)) * (X1 - X0);
  const pts: [number, number][] = closes.map((v, i) => [x(i), y(v)]);
  const last = pts[pts.length - 1];
  const lineP = prog(f, b0 + 6, Math.max(36, b1 - b0 - 6), drawEase);
  const dotIn = prog(f, b0 + 6 + Math.max(36, b1 - b0 - 6) - 4, 12);
  const pulse = 1 + 0.12 * Math.sin(Math.max(0, f - b1) / 5) * prog(f, b1, 12);
  const ceilY = y(d.level);

  return (
    <SceneFrame tag={week.tag}>
      <Headline text={d.headline} start={0} size={112} top={240} />
      <svg width={W} height={1920} style={{ position: "absolute", inset: 0 }}>
        <RLine x1={X0 - 20} y1={ceilY} x2={X1 + 110} y2={ceilY} seed={801} progress={prog(f, b0, 22, drawEase)} opts={{ stroke: COLOR.down, strokeWidth: 7, roughness: 0.9 }} />
        <RLine x1={X0 - 20} y1={Y1 + 10} x2={X1 + 110} y2={Y1 + 10} seed={802} progress={prog(f, b0 + 4, 22, drawEase)} opts={{ stroke: COLOR.faint, strokeWidth: 2.5 }} />
        <RPoly points={pts} seed={803} progress={lineP} opts={{ strokeWidth: 5, roughness: 0.55, disableMultiStroke: true }} />
        <g style={{ transformOrigin: `${last[0]}px ${last[1]}px`, scale: `${pulse}` }} opacity={dotIn}>
          <RCircle cx={last[0]} cy={last[1]} d={40} seed={804} opts={{ fill: COLOR.gold, fillStyle: "solid", strokeWidth: 3.5 }} />
        </g>
        {/* hand-drawn ring around the price, just under the ceiling */}
        <RCircle cx={last[0]} cy={last[1]} d={120} seed={805} progress={prog(f, b1, 22, drawEase)} opts={{ stroke: COLOR.accent, strokeWidth: 4, roughness: 1.6 }} />
      </svg>
      <Txt x={X0 - 20} y={ceilY - 14} valign="bottom" size={38} color={COLOR.down} style={reveal(f, b0 + 10, 18)}>
        {fmtNum(d.level, 0)} · {d.levelLabel}
      </Txt>
      <Txt x={last[0] - 70} y={ceilY - 40} anchor="right" valign="bottom" font="hand" size={64} color={COLOR.accent} style={reveal(f, b1 + 6, 18)}>
        {d.note}
      </Txt>
      <Txt x={W / 2} y={1370} anchor="center" font="head" size={56} weight={600} style={reveal(f, b2, 20)}>
        <Accent text={d.tagline} />
      </Txt>
    </SceneFrame>
  );
};

/* ───────────────────────── switch ───────────────────────── */

export const Intro: React.FC<SceneProps> = (p) => {
  const v = p.week.intro.variant;
  if (v === "numbers") return <HookNumbers {...p} />;
  if (v === "question") return <HookQuestion {...p} />;
  return <HookHeadline {...p} />;
};
