import React from "react";
import { COLOR, W } from "../theme";
import { drawEase, prog, reveal, useVFrame } from "../lib/anim";
import { RArrow, RLine } from "../lib/rough";
import { PAD, SceneFrame, Txt } from "../lib/ui";
import { DateCard, Gauge } from "../lib/widgets";
import { beatAt } from "../lib/timing";
import type { SceneOf } from "../data/schema";
import type { SceneProps } from "./types";

/** Event calendar: date cards, an optional takeaway note and gauge. */
export const Calendar: React.FC<SceneProps<SceneOf<"calendar">>> = ({ week, scene, t }) => {
  const f = useVFrame();
  const n = scene.events.length;
  const gap = n > 2 ? 30 : 60;
  const cw = (W - PAD * 2 - gap * (n - 1)) / n;
  const CARD_Y = 490;
  const CARD_H = scene.gauge ? 380 : 450;
  const noteY = CARD_Y + CARD_H + 130;
  const noteStart = scene.note ? beatAt(t, scene.note.beat) : Infinity;

  return (
    <SceneFrame
      tag={week.tag}
      byline={week.presenter.name}
      headline={scene.headline}
      footnote={scene.footnote}
      sample={week.sample}
      svg={
        scene.note ? (
          <>
            {scene.events.map((_, i) => (
              <RArrow
                key={i}
                x1={PAD + i * (cw + gap) + cw / 2}
                y1={CARD_Y + CARD_H + 16}
                x2={W / 2 + (i - (n - 1) / 2) * 90}
                y2={noteY - 22}
                head={18}
                seed={980 + i}
                progress={prog(f, noteStart - 4 + i * 4, 16, drawEase)}
                opts={{ stroke: COLOR.ink, strokeWidth: 4 }}
              />
            ))}
            <RLine x1={W / 2 - 300} y1={noteY + 82} x2={W / 2 + 300} y2={noteY + 78} seed={990} progress={prog(f, noteStart + 14, 18, drawEase)} opts={{ stroke: COLOR.gold, strokeWidth: 7 }} />
          </>
        ) : null
      }
    >
      {scene.events.map((e, i) => (
        <DateCard key={e.title} f={f} start={beatAt(t, e.beat)} x={PAD + i * (cw + gap)} y={CARD_Y} w={cw} h={CARD_H} month={e.month} day={e.day} title={e.title} />
      ))}
      {scene.note ? (
        <Txt x={W / 2} y={noteY} anchor="center" font="hand" size={60} color={COLOR.accent} style={reveal(f, noteStart + 6, 20)}>
          {scene.note.text}
        </Txt>
      ) : null}
      {scene.gauge ? <Gauge f={f} start={beatAt(t, scene.gauge.beat)} cx={W / 2} cy={1330} r={150} value={scene.gauge.value} label={scene.gauge.label} /> : null}
    </SceneFrame>
  );
};
