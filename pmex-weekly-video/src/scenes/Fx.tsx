import React from "react";
import { Easing, interpolate } from "remotion";
import { COLOR, FONT } from "../theme";
import { fmtPct, prog, reveal, useVFrame } from "../lib/anim";
import { RArrow, RPoly, RRect } from "../lib/rough";
import { SceneFrame, Txt } from "../lib/ui";
import { beatAt } from "../lib/timing";
import type { SceneProps } from "./types";

const CX = 540;
const PIVOT_Y = 930;
const HALF = 380;

export const Fx: React.FC<SceneProps> = ({ week, t }) => {
  const f = useVFrame();
  const d = week.fx;
  const [b0, b1, b2] = [0, 1, 2].map((i) => beatAt(t, i));
  const tilt = interpolate(f, [b1, b1 + 34], [0, -9], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.34, 1.3, 0.64, 1),
  });
  const card = 250;
  const cards = d.pairs.map((p, i) => ({ ...p, x: (1080 - (d.pairs.length * card + (d.pairs.length - 1) * 30)) / 2 + i * (card + 30) }));

  return (
    <SceneFrame
      tag={week.tag} byline={week.presenter.name}
      headline={d.headline}
      footnote={d.footnote}
      sample={week.sample}
      svg={
        <>
          <RPoly points={[[CX - 60, PIVOT_Y + 90], [CX, PIVOT_Y], [CX + 60, PIVOT_Y + 90]]} closed seed={401} progress={prog(f, b0, 14)} opts={{ fill: COLOR.amber, fillStyle: "hachure", hachureGap: 7 }} />
          <g style={{ transformOrigin: `${CX}px ${PIVOT_Y}px`, rotate: `${tilt}deg` }}>
            <RRect x={CX - HALF} y={PIVOT_Y - 16} w={HALF * 2} h={16} seed={402} progress={prog(f, b0 + 6, 16)} opts={{ fill: COLOR.ink, fillStyle: "solid" }} />
            <RRect x={CX - HALF} y={PIVOT_Y - 126} w={250} h={106} seed={403} progress={prog(f, b0 + 12, 14)} fillProgress={prog(f, b1, 16)} opts={{ fill: COLOR.down, fillStyle: "hachure", hachureGap: 12 }} />
            <RRect x={CX + HALF - 250} y={PIVOT_Y - 126} w={250} h={106} seed={404} progress={prog(f, b0 + 16, 14)} fillProgress={prog(f, b2, 16)} opts={{ fill: COLOR.up, fillStyle: "hachure", hachureGap: 12 }} />
            <text x={CX - HALF + 125} y={PIVOT_Y - 64} textAnchor="middle" fontFamily={FONT.body} fontWeight={800} fontSize={34} fill={COLOR.ink} paintOrder="stroke" stroke={COLOR.paper} strokeWidth={10} opacity={prog(f, b0 + 16, 10)}>
              {d.lowSide}
            </text>
            <text x={CX + HALF - 125} y={PIVOT_Y - 64} textAnchor="middle" fontFamily={FONT.body} fontWeight={800} fontSize={34} fill={COLOR.ink} paintOrder="stroke" stroke={COLOR.paper} strokeWidth={10} opacity={prog(f, b0 + 20, 10)}>
              {d.highSide}
            </text>
          </g>
          <RArrow x1={CX - HALF + 125} y1={PIVOT_Y - 250} x2={CX - HALF + 125} y2={PIVOT_Y - 160} seed={410} progress={prog(f, b1 + 10, 16)} opts={{ stroke: COLOR.down, strokeWidth: 5 }} />
          <RArrow x1={CX + HALF - 125} y1={PIVOT_Y - 230} x2={CX + HALF - 125} y2={PIVOT_Y - 330} seed={411} progress={prog(f, b2 + 6, 16)} opts={{ stroke: COLOR.up, strokeWidth: 5 }} />
          {cards.map((c, i) => (
            <RRect key={c.name} x={c.x} y={1100} w={card} h={160} seed={420 + i} progress={prog(f, b1 + 16 + i * 8, 14)} />
          ))}
        </>
      }
    >
      {cards.map((c, i) => (
        <React.Fragment key={c.name}>
          <Txt x={c.x + card / 2} y={1122} anchor="center" size={30} style={reveal(f, b1 + 22 + i * 8, 10)}>
            {c.name}
          </Txt>
          <Txt x={c.x + card / 2} y={1170} anchor="center" font="head" size={58} weight={700} color={c.change >= 0 ? COLOR.up : COLOR.down} style={reveal(f, b1 + 26 + i * 8, 10)}>
            {fmtPct(c.change)}
          </Txt>
        </React.Fragment>
      ))}
      <Txt x={540} y={1330} anchor="center" font="hand" size={50} color={COLOR.down} style={reveal(f, b2 + 24, 14)}>
        {d.note}
      </Txt>
    </SceneFrame>
  );
};
