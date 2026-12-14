import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { COLOR, FONT, W } from "../theme";
import { prog, reveal } from "../lib/anim";
import { RArrow, RLine, RRect } from "../lib/rough";
import { Accent, Paper, Tag, Txt } from "../lib/ui";
import { beatAt } from "../lib/timing";
import type { SceneProps } from "./types";

// Sketch candlesticks: [open, close, high, low] on a 0–100 scale.
const CANDLES: [number, number, number, number][] = [
  [20, 32, 36, 15], [32, 27, 38, 22], [27, 41, 46, 25], [41, 50, 55, 38],
  [50, 43, 53, 39], [43, 57, 62, 41], [57, 66, 71, 53], [66, 60, 69, 56], [60, 78, 83, 58],
];

export const Intro: React.FC<SceneProps> = ({ week, t }) => {
  const f = useCurrentFrame();
  const b0 = beatAt(t, 0);
  const b1 = beatAt(t, 1);
  const x0 = 165;
  const step = 94;
  const yOf = (v: number) => 1430 - v * 5.2;

  return (
    <Paper>
      <div
        style={{
          position: "absolute",
          top: 330,
          width: W,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 18,
          ...reveal(f, 0, 14),
        }}
      >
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
          ...reveal(f, b0 - 4, 18),
        }}
      >
        <Accent text={week.intro.headline} />
      </div>
      <Txt x={W / 2} y={712} anchor="center" size={40} weight={500} color={COLOR.muted} style={reveal(f, b0 + 12, 16)}>
        {week.weekLabel}
      </Txt>
      <div
        style={{
          position: "absolute",
          top: 790,
          width: W,
          display: "flex",
          justifyContent: "center",
          gap: 14,
        }}
      >
        {week.intro.markets.map((m, i) => (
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
              ...reveal(f, b1 + i * 6, 12),
            }}
          >
            {m}
          </div>
        ))}
      </div>
      <svg width={W} height={1920} style={{ position: "absolute", inset: 0 }}>
        <RLine x1={110} y1={1450} x2={970} y2={1450} seed={3} progress={prog(f, b0, 20)} />
        {CANDLES.map(([o, c, h, l], i) => {
          const x = x0 + i * step;
          const start = b0 + 10 + i * 5;
          const color = c >= o ? COLOR.up : COLOR.down;
          const top = yOf(Math.max(o, c));
          const bot = yOf(Math.min(o, c));
          return (
            <g key={i}>
              <RLine x1={x} y1={yOf(h)} x2={x} y2={yOf(l)} seed={10 + i} progress={prog(f, start, 12)} opts={{ strokeWidth: 3 }} />
              <RRect
                x={x - 26}
                y={top}
                w={52}
                h={Math.max(bot - top, 8)}
                seed={30 + i}
                progress={prog(f, start + 4, 12)}
                fillProgress={prog(f, start + 12, 14)}
                opts={{ fill: color, fillStyle: "hachure", hachureGap: 8, fillWeight: 2.5 }}
              />
            </g>
          );
        })}
        <RArrow x1={150} y1={1330} x2={930} y2={960} seed={77} progress={prog(f, b1 + 8, 26)} opts={{ stroke: COLOR.amber, strokeWidth: 7, roughness: 1.4 }} head={40} />
      </svg>
    </Paper>
  );
};
