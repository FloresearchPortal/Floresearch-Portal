import React from "react";
import { COLOR, FONT, W } from "../theme";
import { drawEase, fmtNum, prog, reveal, useVFrame } from "../lib/anim";
import { RArrow, RLine } from "../lib/rough";
import { PAD, SceneFrame } from "../lib/ui";
import { ImpactCard } from "../lib/widgets";
import { TradingChart } from "../lib/TradingChart";
import { beatAt } from "../lib/timing";
import type { SceneOf } from "../data/schema";
import type { SceneProps } from "./types";

/** A data release (big number counting in) and its knock-on effects. */
export const Stat: React.FC<SceneProps<SceneOf<"stat">>> = ({ week, scene, t }) => {
  const f = useVFrame();
  const b0 = beatAt(t, 0);
  const s = scene.stat;
  const color = s.direction === "up" ? COLOR.up : COLOR.down;
  const count = prog(f, b0 + 6, 40, drawEase);
  const v = s.value * count;
  const sign = v > 0 ? "+" : v < 0 ? "−" : "";
  const n = scene.impacts.length;
  const gap = 56;
  const cw = (W - PAD * 2 - gap * (n - 1)) / n;
  const chartStart = scene.chart ? beatAt(t, scene.chart.beat) : Infinity;

  return (
    <SceneFrame
      tag={week.tag}
      byline={week.presenter.name}
      headline={scene.headline}
      footnote={scene.footnote}
      sample={week.sample}
      svg={
        <>
          <RLine x1={PAD + 40} y1={672} x2={PAD + 560} y2={668} seed={901} progress={prog(f, b0 + 40, 18, drawEase)} opts={{ stroke: color, strokeWidth: 6, roughness: 1.3 }} />
          {scene.impacts.slice(1).map((im, i) => (
            <RArrow
              key={im.label}
              x1={PAD + (i + 1) * (cw + gap) - gap + 10}
              y1={835}
              x2={PAD + (i + 1) * (cw + gap) - 10}
              y2={835}
              head={16}
              seed={910 + i}
              progress={prog(f, beatAt(t, im.beat) - 4, 14, drawEase)}
              opts={{ stroke: COLOR.ink, strokeWidth: 4 }}
            />
          ))}
        </>
      }
    >
      <div
        style={{
          position: "absolute",
          left: PAD,
          right: PAD,
          top: 420,
          height: 290,
          background: "#FFFFFF",
          border: `2px solid ${COLOR.faint}`,
          borderRadius: 22,
          boxShadow: "0 14px 32px rgba(60,45,10,0.09)",
          padding: "26px 40px",
          boxSizing: "border-box",
          ...reveal(f, b0, 18),
        }}
      >
        <div style={{ fontFamily: FONT.body, fontWeight: 800, fontSize: 30, letterSpacing: 3, color: COLOR.muted }}>{s.label.toUpperCase()}</div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 22 }}>
          <span style={{ fontFamily: FONT.head, fontWeight: 700, fontSize: 168, letterSpacing: -5, color, fontVariantNumeric: "tabular-nums", lineHeight: 1.1 }}>
            {sign}
            {fmtNum(Math.abs(v), s.decimals)}
          </span>
          <span style={{ fontFamily: FONT.body, fontWeight: 800, fontSize: 48, color: COLOR.ink }}>{s.unit}</span>
        </div>
      </div>
      {scene.impacts.map((im, i) => (
        <ImpactCard key={im.label} f={f} start={beatAt(t, im.beat)} x={PAD + i * (cw + gap)} y={760} w={cw} label={im.label} note={im.note} direction={im.direction} />
      ))}
      {scene.chart ? (
        <TradingChart
          f={f}
          candles={scene.chart.candles}
          x={50}
          y={950}
          w={980}
          h={500}
          symbol={scene.chart.contract}
          decimals={scene.chart.decimals}
          panelIn={chartStart}
          buildStart={chartStart + 6}
          buildDur={Math.max(40, t.voEnd - chartStart - 6)}
          startLabel={scene.chart.startLabel}
          endLabel={scene.chart.endLabel}
        />
      ) : null}
    </SceneFrame>
  );
};
