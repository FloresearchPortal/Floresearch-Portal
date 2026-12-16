import React from "react";
import { COLOR, W } from "../theme";
import { reveal, useVFrame } from "../lib/anim";
import { SceneFrame, Txt } from "../lib/ui";
import { Gauge, Seesaw } from "../lib/widgets";
import { beatAt } from "../lib/timing";
import type { SceneOf } from "../data/schema";
import type { SceneProps } from "./types";

/** Two sides in the balance, rocking: "which way next?" */
export const Balance: React.FC<SceneProps<SceneOf<"balance">>> = ({ week, scene, t }) => {
  const f = useVFrame();
  const b0 = beatAt(t, 0);
  return (
    <SceneFrame tag={week.tag} byline={week.presenter.name} headline={scene.headline} footnote={scene.footnote} sample={week.sample}>
      <Seesaw f={f} start={b0} cx={W / 2} cy={790} left={scene.left} right={scene.right} />
      {scene.gauge ? <Gauge f={f} start={beatAt(t, scene.gauge.beat) + 16} cx={W / 2} cy={1180} r={160} value={scene.gauge.value} label={scene.gauge.label} /> : null}
      <Txt x={W / 2} y={1330} anchor="center" font="hand" size={68} color={COLOR.accent} style={reveal(f, beatAt(t, scene.note.beat), 20)}>
        {scene.note.text}
      </Txt>
    </SceneFrame>
  );
};
