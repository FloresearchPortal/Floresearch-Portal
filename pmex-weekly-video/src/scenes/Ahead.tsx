import React from "react";
import { Easing, interpolate } from "remotion";
import { COLOR } from "../theme";
import { prog, reveal, useVFrame } from "../lib/anim";
import { RArc, RCircle, RLine, RRect } from "../lib/rough";
import { SceneFrame, Txt } from "../lib/ui";
import { beatAt } from "../lib/timing";
import type { SceneProps } from "./types";

const CW = 280;
const CH = 330;
const GX = 540;
const GY = 1330;
const GR = 190;

export const Ahead: React.FC<SceneProps> = ({ week, t }) => {
  const f = useVFrame();
  const d = week.ahead;
  const [b1, b2, b3] = [1, 2, 3].map((i) => beatAt(t, i));
  const n = d.events.length;
  const x0 = (1080 - (n * CW + (n - 1) * 30)) / 2;
  const span = Math.max(24, b2 - b1 - 8);
  const at = (i: number) => b1 + (i / n) * span;
  // needle: 0 → left (180°), 1 → right (360°), with an overshoot wobble
  const v = interpolate(f, [b2, b2 + 40], [0.08, d.gaugeValue], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.3, 1.35, 0.5, 1),
  });
  const ang = Math.PI + v * Math.PI;
  const needleP = prog(f, b2, 10);

  return (
    <SceneFrame
      tag={week.tag} byline={week.presenter.name}
      headline={d.headline}
      footnote={d.footnote}
      sample={week.sample}
      svg={
        <>
          {d.events.map((e, i) => {
            const x = x0 + i * (CW + 30);
            return (
              <g key={e.title}>
                <RRect x={x} y={470} w={CW} h={CH} seed={600 + i} progress={prog(f, at(i), 14)} />
                <RRect x={x} y={470} w={CW} h={64} seed={610 + i} progress={prog(f, at(i) + 4, 10)} fillProgress={prog(f, at(i) + 8, 12)} opts={{ fill: COLOR.amber, fillStyle: "hachure", hachureGap: 7 }} />
              </g>
            );
          })}
          <RArc cx={GX} cy={GY} w={GR * 2} h={GR * 2} start={Math.PI} stop={Math.PI * 2} seed={620} progress={prog(f, b2 - 6, 16)} opts={{ strokeWidth: 4 }} />
          <RArc cx={GX} cy={GY} w={GR * 2 - 40} h={GR * 2 - 40} start={Math.PI * 1.66} stop={Math.PI * 2} seed={621} progress={0} fillProgress={prog(f, b2, 16)} opts={{ fill: COLOR.down, fillStyle: "hachure", hachureGap: 8, stroke: "none" }} />
          <RLine x1={GX} y1={GY} x2={GX + Math.cos(ang) * (GR - 30)} y2={GY + Math.sin(ang) * (GR - 30)} seed={622} progress={needleP} opts={{ stroke: COLOR.down, strokeWidth: 6, roughness: 0.5 }} />
          <RCircle cx={GX} cy={GY} d={22} seed={623} progress={needleP} opts={{ fill: COLOR.ink, fillStyle: "solid" }} />
        </>
      }
    >
      {d.events.map((e, i) => {
        const x = x0 + i * (CW + 30);
        return (
          <React.Fragment key={e.title}>
            <Txt x={x + CW / 2} y={502} anchor="center" valign="middle" size={30} style={{ opacity: prog(f, at(i) + 6, 10), letterSpacing: 2 }}>
              {e.weekday} · {e.month}
            </Txt>
            <Txt x={x + CW / 2} y={548} anchor="center" font="head" size={110} weight={500} style={reveal(f, at(i) + 8, 12)}>
              {e.day}
            </Txt>
            <Txt x={x + CW / 2} y={700} anchor="center" size={28} width={CW - 36} color={COLOR.muted} style={reveal(f, at(i) + 12, 12)}>
              {e.title}
            </Txt>
          </React.Fragment>
        );
      })}
      <Txt x={GX - GR} y={GY + 16} anchor="center" font="hand" size={30} color={COLOR.muted} style={{ opacity: prog(f, b2, 12) }}>
        calm
      </Txt>
      <Txt x={GX + GR} y={GY + 16} anchor="center" font="hand" size={30} color={COLOR.muted} style={{ opacity: prog(f, b2, 12) }}>
        wild
      </Txt>
      <Txt x={GX} y={GY + 26} anchor="center" size={32} style={{ opacity: prog(f, b2 + 6, 12) }}>
        {d.gaugeLabel}
      </Txt>
      <Txt x={540} y={880} anchor="center" font="hand" size={56} color={COLOR.accent} style={reveal(f, b3, 14)}>
        {d.question}
      </Txt>
    </SceneFrame>
  );
};
