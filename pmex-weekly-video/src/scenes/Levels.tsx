import React from "react";
import { COLOR } from "../theme";
import { fmtNum, prog, reveal, useVFrame } from "../lib/anim";
import { RCircle, RLine, RRect } from "../lib/rough";
import { SceneFrame, Txt } from "../lib/ui";
import { beatAt } from "../lib/timing";
import type { SceneOf } from "../data/schema";
import type { SceneProps } from "./types";

const L = 130;
const R = 950;

export const Levels: React.FC<SceneProps<SceneOf<"levels">>> = ({ week, t, scene: d }) => {
  const f = useVFrame();
  const rowH = Math.min(232, 920 / d.items.length);
  const top = 470;

  const rows = d.items.map((it, i) => {
    const pad = (it.r2 - it.s2) * 0.14;
    const lo = Math.min(it.s2, it.last) - pad;
    const hi = Math.max(it.r2, it.last) + pad;
    const x = (v: number) => L + ((v - lo) / (hi - lo)) * (R - L);
    return { it, i, x, y: top + i * rowH, start: beatAt(t, i + 1) };
  });

  const biasColor = (b: string) => (b === "bullish" ? COLOR.up : b === "bearish" ? COLOR.down : COLOR.muted);
  const biasText = (b: string) => (b === "bullish" ? "bullish ↗" : b === "bearish" ? "bearish ↘" : "neutral →");

  return (
    <SceneFrame
      tag={week.tag} byline={week.presenter.name}
      headline={d.headline}
      footnote={d.footnote}
      sample={week.sample}
      svg={rows.map(({ it, i, x, y, start }) => {
        const ly = y + 116;
        const ticks = [
          { v: it.s2, c: COLOR.up },
          { v: it.s1, c: COLOR.up },
          { v: it.r1, c: COLOR.down },
          { v: it.r2, c: COLOR.down },
        ];
        return (
          <g key={it.contract}>
            <RRect x={x(it.s1)} y={ly - 16} w={x(it.r1) - x(it.s1)} h={32} seed={500 + i} progress={0} fillProgress={prog(f, start + 10, 14)} opts={{ fill: COLOR.gold, fillStyle: "hachure", hachureGap: 7, stroke: "none" }} />
            <RLine x1={L - 20} y1={ly} x2={R + 20} y2={ly} seed={510 + i} progress={prog(f, start, 16)} opts={{ strokeWidth: 3.5 }} />
            {ticks.map((tk, k) => (
              <RLine key={k} x1={x(tk.v)} y1={ly - 20} x2={x(tk.v)} y2={ly + 20} seed={520 + i * 4 + k} progress={prog(f, start + 6 + k * 3, 8)} opts={{ stroke: tk.c, strokeWidth: 5 }} />
            ))}
            <g style={{ translate: `0px ${(1 - prog(f, start + 22, 14)) * -40}px` }} opacity={prog(f, start + 22, 8)}>
              <RCircle cx={x(it.last)} cy={ly} d={30} seed={540 + i} opts={{ fill: biasColor(it.bias), fillStyle: "solid", strokeWidth: 3 }} />
            </g>
          </g>
        );
      })}
    >
      {rows.map(({ it, x, y, start }) => {
        const ly = y + 116;
        const ticks = [
          { v: it.s2, n: "S2", c: COLOR.up },
          { v: it.s1, n: "S1", c: COLOR.up },
          { v: it.r1, n: "R1", c: COLOR.down },
          { v: it.r2, n: "R2", c: COLOR.down },
        ];
        return (
          <React.Fragment key={it.contract}>
            <Txt x={84} y={y} font="head" size={44} weight={600} style={reveal(f, start, 12)}>
              {it.contract}
            </Txt>
            <Txt x={996} y={y + 4} anchor="right" font="hand" size={40} color={biasColor(it.bias)} style={reveal(f, start + 30, 12)}>
              {biasText(it.bias)}
            </Txt>
            {ticks.map((tk, k) => (
              <Txt key={tk.n} x={x(tk.v)} y={ly + 30} anchor="center" size={26} color={tk.c} style={{ opacity: prog(f, start + 10 + k * 3, 10), lineHeight: 1.1 }}>
                {tk.n}
                <br />
                <span style={{ color: COLOR.ink, fontWeight: 700 }}>{fmtNum(tk.v, it.decimals)}</span>
              </Txt>
            ))}
            <Txt x={x(it.last)} y={ly - 26} anchor="center" valign="bottom" font="hand" size={30} color={COLOR.ink} style={{ opacity: prog(f, start + 28, 10) }}>
              {fmtNum(it.last, it.decimals)}
            </Txt>
          </React.Fragment>
        );
      })}
    </SceneFrame>
  );
};
