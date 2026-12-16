import React from "react";
import { COLOR, FONT, W } from "../theme";
import { drawEase, prog, reveal, useVFrame } from "../lib/anim";
import { RArrow } from "../lib/rough";
import { PAD, SceneFrame } from "../lib/ui";
import { ImpactCard } from "../lib/widgets";
import { beatAt } from "../lib/timing";
import type { SceneOf } from "../data/schema";
import type { SceneProps } from "./types";

/** Upcoming event with "if X → then Y" branches. */
export const Scenarios: React.FC<SceneProps<SceneOf<"scenarios">>> = ({ week, scene, t }) => {
  const f = useVFrame();
  const b0 = beatAt(t, 0);
  const n = scene.branches.length;
  const gap = 60;
  const cw = (W - PAD * 2 - gap * (n - 1)) / n;
  const colX = (i: number) => PAD + i * (cw + gap);
  const EV_Y = 480;
  const EV_H = 170;
  const COND_Y = 780;

  return (
    <SceneFrame
      tag={week.tag}
      byline={week.presenter.name}
      headline={scene.headline}
      footnote={scene.footnote}
      sample={week.sample}
      svg={scene.branches.map((br, i) => (
        <RArrow
          key={br.condition}
          x1={W / 2 + (i - (n - 1) / 2) * 120}
          y1={EV_Y + EV_H + 8}
          x2={colX(i) + cw / 2}
          y2={COND_Y - 12}
          head={22}
          seed={950 + i}
          progress={prog(f, beatAt(t, br.beat) - 6, 18, drawEase)}
          opts={{ stroke: COLOR.ink, strokeWidth: 4.5 }}
        />
      ))}
    >
      {/* the event */}
      <div
        style={{
          position: "absolute",
          left: PAD + 40,
          right: PAD + 40,
          top: EV_Y,
          height: EV_H,
          background: "#FFFFFF",
          border: `2px solid ${COLOR.faint}`,
          borderRadius: 22,
          boxShadow: "0 14px 32px rgba(60,45,10,0.09)",
          display: "flex",
          alignItems: "center",
          overflow: "hidden",
          ...reveal(f, b0, 20),
        }}
      >
        <div style={{ width: 150, height: "100%", background: COLOR.gold, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <div style={{ fontFamily: FONT.body, fontWeight: 800, fontSize: 28, letterSpacing: 3, color: COLOR.ink }}>{scene.event.month}</div>
          <div style={{ fontFamily: FONT.head, fontWeight: 600, fontSize: 78, lineHeight: 1, color: COLOR.ink }}>{scene.event.day}</div>
        </div>
        <div style={{ padding: "0 32px", fontFamily: FONT.head, fontWeight: 600, fontSize: 44, lineHeight: 1.15, color: COLOR.ink }}>{scene.event.title}</div>
      </div>

      {/* branches */}
      {scene.branches.map((br, i) => {
        const bs = beatAt(t, br.beat);
        return (
          <React.Fragment key={br.condition}>
            <div
              style={{
                position: "absolute",
                left: colX(i),
                top: COND_Y,
                width: cw,
                minHeight: 96,
                boxSizing: "border-box",
                padding: "14px 22px",
                border: `3px dashed ${COLOR.ink}`,
                borderRadius: 18,
                background: COLOR.paper,
                ...reveal(f, bs, 18),
              }}
            >
              <div style={{ fontFamily: FONT.hand, fontWeight: 700, fontSize: 30, color: COLOR.accent, lineHeight: 1 }}>if…</div>
              <div style={{ fontFamily: FONT.body, fontWeight: 800, fontSize: 32, color: COLOR.ink, lineHeight: 1.2 }}>{br.condition}</div>
            </div>
            {br.outcomes.map((o, k) => {
              const os = Math.max(beatAt(t, o.beat), bs + 10 + k * 8);
              return <ImpactCard key={o.label} f={f} start={os} x={colX(i)} y={COND_Y + 160 + k * 180} w={cw} h={160} label={o.label} note={o.note} direction={o.direction} />;
            })}
          </React.Fragment>
        );
      })}
    </SceneFrame>
  );
};
