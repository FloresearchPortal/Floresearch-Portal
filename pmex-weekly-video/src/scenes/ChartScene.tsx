import React from "react";
import { useCurrentFrame } from "remotion";
import { COLOR } from "../theme";
import { drawEase, fmtNum, prog, reveal } from "../lib/anim";
import { RCircle, RLine, RPoly } from "../lib/rough";
import { SceneFrame, Txt } from "../lib/ui";
import { beatAt } from "../lib/timing";
import type { WeekData } from "../data/schema";
import type { SceneProps } from "./types";

type ChartData = WeekData["metals"];

const niceStep = (span: number) => {
  const raw = span / 4;
  const p = Math.pow(10, Math.floor(Math.log10(raw)));
  const m = raw / p;
  return (m < 1.5 ? 1 : m < 3 ? 2 : m < 7 ? 5 : 10) * p;
};

export const ChartScene: React.FC<SceneProps & { data: ChartData }> = ({ week, t, data }) => {
  const f = useCurrentFrame();
  const [b0, b1, b2, b3] = [0, 1, 2, 3].map((i) => beatAt(t, i));
  const X0 = 170;
  const X1 = 930;
  const Y0 = 600;
  const Y1 = 1250;

  const vals = [...data.closes, ...data.levels.map((l) => l.value)];
  const lo0 = Math.min(...vals);
  const hi0 = Math.max(...vals);
  const pad = (hi0 - lo0) * 0.1;
  const step = niceStep(hi0 - lo0 + 2 * pad);
  const lo = Math.floor((lo0 - pad) / step) * step;
  const hi = Math.ceil((hi0 + pad) / step) * step;
  const ticks: number[] = [];
  for (let v = lo; v <= hi + step / 2; v += step) ticks.push(v);

  const y = (v: number) => Y1 - ((v - lo) / (hi - lo)) * (Y1 - Y0);
  const x = (i: number) => X0 + (i / (data.closes.length - 1)) * (X1 - X0);
  const pts: [number, number][] = data.closes.map((v, i) => [x(i), y(v)]);
  const last = pts[pts.length - 1];
  const lastVal = data.closes[data.closes.length - 1];
  const lineP = prog(f, b1, Math.max(30, (b2 - b1 - 4) / 0.65), drawEase);
  const toneColor = data.tone === "up" ? COLOR.up : COLOR.down;
  const nearest = [...data.levels].sort((a, b) => Math.abs(a.value - lastVal) - Math.abs(b.value - lastVal))[0];
  const labelBelow = nearest ? nearest.value >= lastVal : data.tone === "up";
  const chip: React.CSSProperties = { background: COLOR.paper, padding: "0 8px", borderRadius: 6 };
  const tickDigits = step < 1 ? (step < 0.1 ? 2 : 1) : 0;

  return (
    <SceneFrame
      tag={week.tag}
      headline={data.headline}
      footnote={data.footnote}
      sample={week.sample}
      svg={
        <>
          {ticks.map((v, i) => (
            <RLine key={v} x1={X0} y1={y(v)} x2={X1} y2={y(v)} seed={200 + i} progress={prog(f, b0 + i * 3, 16)} opts={{ stroke: COLOR.faint, strokeWidth: 1.6, roughness: 0.6 }} />
          ))}
          <RLine x1={X0} y1={Y0 - 20} x2={X0} y2={Y1} seed={11} progress={prog(f, b0, 16)} />
          <RLine x1={X0} y1={Y1} x2={X1 + 20} y2={Y1} seed={12} progress={prog(f, b0 + 6, 16)} />
          <RPoly points={pts} seed={21} progress={lineP} opts={{ strokeWidth: 4.5, roughness: 0.55, disableMultiStroke: true }} />
          {data.levels.map((l, i) => (
            <RLine
              key={l.label}
              x1={X0}
              y1={y(l.value)}
              x2={X1 + 20}
              y2={y(l.value)}
              seed={40 + i}
              progress={prog(f, b2 + i * 16, 20)}
              opts={{ stroke: l.kind === "resistance" ? COLOR.down : COLOR.up, strokeWidth: 4, roughness: 0.8 }}
            />
          ))}
          <RCircle cx={last[0]} cy={last[1]} d={34} seed={51} progress={prog(f, b1 + (b2 - b1) * 0.9, 10)} opts={{ fill: toneColor, fillStyle: "hachure", hachureGap: 5, strokeWidth: 3 }} />
          <RCircle cx={last[0]} cy={last[1]} d={96} seed={61} progress={prog(f, b3 + 4, 18)} opts={{ stroke: toneColor, strokeWidth: 3.5, roughness: 1.6 }} />
        </>
      }
    >
      <Txt x={X0} y={Y0 - 74} size={28} color={COLOR.muted} style={reveal(f, b0, 12)}>
        {data.contract}
      </Txt>
      {ticks.map((v) => (
        <Txt key={v} x={X0 - 16} y={y(v)} anchor="right" valign="middle" size={24} weight={700} color={COLOR.muted} style={{ opacity: prog(f, b0 + 4, 12) }}>
          {fmtNum(v, tickDigits)}
        </Txt>
      ))}
      <Txt x={X0} y={Y1 + 16} size={24} color={COLOR.muted} style={{ opacity: prog(f, b0 + 8, 12) }}>
        {data.startLabel}
      </Txt>
      <Txt x={X1} y={Y1 + 16} anchor="right" size={24} color={COLOR.muted} style={{ opacity: prog(f, b0 + 8, 12) }}>
        {data.endLabel}
      </Txt>
      {data.levels.map((l, i) => {
        const above = l.kind === "resistance";
        return (
          <Txt
            key={l.label}
            x={X1 + 20}
            y={y(l.value) + (above ? -10 : 10)}
            anchor="right"
            valign={above ? "bottom" : "top"}
            size={28}
            color={above ? COLOR.down : COLOR.up}
            style={{ ...reveal(f, b2 + i * 16 + 10, 12), ...chip }}
          >
            {l.label} {fmtNum(l.value, data.decimals)}
          </Txt>
        );
      })}
      <Txt
        x={last[0] - 34}
        y={last[1] + (labelBelow ? 24 : -24)}
        anchor="right"
        valign={labelBelow ? "top" : "bottom"}
        font="head"
        size={44}
        weight={600}
        color={toneColor}
        style={{ ...reveal(f, b1 + (b2 - b1) * 0.9, 12), ...chip }}
      >
        {fmtNum(lastVal, data.decimals)}
      </Txt>
      <Txt x={84} y={1318} font="hand" size={50} color={toneColor} style={reveal(f, b3, 14)}>
        {data.callout}
      </Txt>
    </SceneFrame>
  );
};
