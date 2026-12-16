import React from "react";
import { COLOR, FONT } from "../theme";
import { fmtPct, prog, reveal, useVFrame } from "../lib/anim";
import { RLine, RRect } from "../lib/rough";
import { SceneFrame, Txt } from "../lib/ui";
import { beatAt } from "../lib/timing";
import type { SceneOf } from "../data/schema";
import type { SceneProps } from "./types";

const BW = 280;
const BH = 210;
const GAP = 30;

export const Days: React.FC<SceneProps<SceneOf<"days">>> = ({ week, t, scene: d }) => {
  const f = useVFrame();
  const [b0, b1, b2] = [0, 1, 2].map((i) => beatAt(t, i));
  const n = d.days.length;
  const row1 = Math.ceil(n / 2);
  const boxes = d.days.map((day, i) => {
    const r = i < row1 ? 0 : 1;
    const inRow = r === 0 ? row1 : n - row1;
    const k = r === 0 ? i : i - row1;
    const x = (1080 - (inRow * BW + (inRow - 1) * GAP)) / 2 + k * (BW + GAP);
    return { ...day, x, y: 590 + r * (BH + GAP) };
  });
  const span = Math.max(20, b2 - b1 - 10);
  const fillAt = (i: number) => b1 + (i / n) * span;
  const up = d.weekChange >= 0;

  return (
    <SceneFrame
      tag={week.tag} byline={week.presenter.name}
      headline={d.headline}
      footnote={d.footnote}
      sample={week.sample}
      svg={boxes.map((bx, i) => (
        <g key={bx.label}>
          <RRect
            x={bx.x}
            y={bx.y}
            w={BW}
            h={BH}
            seed={300 + i}
            progress={prog(f, b0 + i * 4, 18)}
            fillProgress={prog(f, fillAt(i), 18)}
            wipe="btt"
            opts={{ fill: bx.change >= 0 ? COLOR.up : COLOR.down, fillStyle: "hachure", hachureGap: 13, fillWeight: 2 }}
          />
          <RLine x1={bx.x} y1={bx.y + 58} x2={bx.x + BW} y2={bx.y + 58} seed={320 + i} progress={prog(f, b0 + i * 4 + 6, 10)} />
        </g>
      ))}
    >
      {boxes.map((bx, i) => (
        <React.Fragment key={bx.label}>
          <Txt x={bx.x + BW / 2} y={bx.y + 29} anchor="center" valign="middle" size={28} style={{ opacity: prog(f, b0 + i * 4 + 6, 10), background: COLOR.paper, padding: "0 10px", borderRadius: 6 }}>
            {bx.label}
          </Txt>
          <Txt
            x={bx.x + BW / 2}
            y={bx.y + 58 + (BH - 58) / 2}
            anchor="center"
            valign="middle"
            font="head"
            size={62}
            weight={700}
            color={bx.change >= 0 ? COLOR.up : COLOR.down}
            style={{
              ...reveal(f, fillAt(i) + 4, 10),
              background: COLOR.paper,
              padding: "0 12px",
              borderRadius: 8,
            }}
          >
            {fmtPct(bx.change)}
          </Txt>
        </React.Fragment>
      ))}
      <div style={{ position: "absolute", left: 84, top: 1100, ...reveal(f, b2, 14) }}>
        <div style={{ fontFamily: FONT.body, fontWeight: 800, fontSize: 32, color: COLOR.ink, letterSpacing: 1 }}>{d.contract}</div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 22, marginTop: 6 }}>
          <span style={{ fontFamily: FONT.head, fontWeight: 600, fontSize: 132, color: up ? COLOR.up : COLOR.down, letterSpacing: -3 }}>
            {fmtPct(d.weekChange)}
          </span>
          <span style={{ fontFamily: FONT.body, fontWeight: 700, fontSize: 40, color: COLOR.ink }}>on the week</span>
        </div>
        <div style={{ fontFamily: FONT.body, fontWeight: 700, fontSize: 34, color: COLOR.muted }}>{d.closeText}</div>
      </div>
    </SceneFrame>
  );
};
