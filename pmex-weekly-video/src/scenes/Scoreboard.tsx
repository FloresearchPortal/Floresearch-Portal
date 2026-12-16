import React from "react";
import { COLOR } from "../theme";
import { fmtPct, prog, reveal, useVFrame } from "../lib/anim";
import { RLine, RRect } from "../lib/rough";
import { SceneFrame, Txt } from "../lib/ui";
import { beatAt } from "../lib/timing";
import type { SceneOf } from "../data/schema";
import type { SceneProps } from "./types";

export const Scoreboard: React.FC<SceneProps<SceneOf<"scoreboard">>> = ({ week, t, scene: d }) => {
  const f = useVFrame();
  const n = d.items.length;
  const top = 500;
  const rowH = Math.min(100, 880 / n);
  const axisX = 540;
  const maxLen = 330;
  const maxAbs = Math.max(...d.items.map((i) => Math.abs(i.change)), 0.1);
  const b0 = beatAt(t, 0);

  // stagger items sharing a beat
  const order: Record<number, number> = {};
  const starts = d.items.map((it) => {
    const k = order[it.beat] ?? 0;
    order[it.beat] = k + 1;
    return beatAt(t, it.beat) + k * 7;
  });

  return (
    <SceneFrame
      tag={week.tag} byline={week.presenter.name}
      headline={d.headline}
      footnote={d.footnote}
      sample={week.sample}
      svg={
        <>
          <RLine x1={axisX} y1={top - 20} x2={axisX} y2={top + n * rowH} seed={5} progress={prog(f, b0, 20)} opts={{ strokeWidth: 3.5 }} />
          {d.items.map((it, i) => {
            const len = (Math.abs(it.change) / maxAbs) * maxLen;
            const y = top + i * rowH + rowH * 0.2;
            const up = it.change >= 0;
            return (
              <RRect
                key={it.name}
                x={up ? axisX : axisX - len}
                y={y}
                w={Math.max(len, 6)}
                h={rowH * 0.6}
                seed={100 + i}
                wipe={up ? "ltr" : "rtl"}
                progress={prog(f, starts[i], 16)}
                fillProgress={prog(f, starts[i] + 8, 20)}
                opts={{ fill: up ? COLOR.up : COLOR.down, fillStyle: "hachure", hachureGap: 8 }}
              />
            );
          })}
        </>
      }
    >
      {d.items.map((it, i) => {
        const len = (Math.abs(it.change) / maxAbs) * maxLen;
        const yMid = top + i * rowH + rowH * 0.5;
        const up = it.change >= 0;
        return (
          <React.Fragment key={it.name}>
            <Txt x={up ? axisX - 18 : axisX + 18} y={yMid} anchor={up ? "right" : "left"} valign="middle" size={32} style={reveal(f, starts[i], 10)}>
              {it.name}
            </Txt>
            <Txt
              x={up ? axisX + len + 14 : axisX - len - 14}
              y={yMid}
              anchor={up ? "left" : "right"}
              valign="middle"
              font="hand"
              size={38}
              color={up ? COLOR.up : COLOR.down}
              style={reveal(f, starts[i] + 14, 10)}
            >
              {fmtPct(it.change)}
            </Txt>
          </React.Fragment>
        );
      })}
    </SceneFrame>
  );
};
