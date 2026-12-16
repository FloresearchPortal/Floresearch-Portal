import React from "react";
import { Img, staticFile } from "remotion";
import { COLOR, FONT, W } from "../theme";
import { prog, reveal, useVFrame } from "../lib/anim";
import { Accent, Footnote, MicIcon, Paper, Tag } from "../lib/ui";
import { beatAt } from "../lib/timing";
import type { SceneOf } from "../data/schema";
import type { SceneProps } from "./types";

/** Sign-off: summary lines, follow call-to-action, logo and presenter credit. */
export const Outro: React.FC<SceneProps<SceneOf<"outro">>> = ({ week, scene, t }) => {
  const f = useVFrame();
  const b0 = beatAt(t, 0);
  const b1 = beatAt(t, Math.min(1, scene.vo.length - 1));
  const per = Math.max(10, (b1 - b0) / Math.max(1, scene.lines.length));
  const cta = prog(f, b1, 22);
  const pulse = 1 + 0.025 * Math.sin(Math.max(0, f - b1 - 22) / 7) * prog(f, b1 + 22, 20);

  return (
    <Paper>
      <div style={{ position: "absolute", top: 420, width: W, display: "flex", justifyContent: "center", alignItems: "center", gap: 16, ...reveal(f, 0, 16) }}>
        <Img src={staticFile("brand/floret-icon.png")} style={{ width: 56, height: 53 }} />
        <Tag text={week.tag} size={36} />
      </div>
      <div style={{ position: "absolute", top: 540, width: W, textAlign: "center" }}>
        {scene.lines.map((line, i) => (
          <div key={line} style={{ fontFamily: FONT.head, fontWeight: 600, fontSize: 72, lineHeight: 1.2, letterSpacing: -1.5, color: COLOR.ink, ...reveal(f, b0 + i * per, 20) }}>
            <Accent text={line} />
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", top: 800, width: W, display: "flex", justifyContent: "center" }}>
        <div
          style={{
            background: COLOR.gold,
            color: COLOR.ink,
            fontFamily: FONT.head,
            fontWeight: 700,
            fontSize: 54,
            padding: "26px 56px",
            borderRadius: 999,
            boxShadow: "0 16px 34px rgba(160,110,10,0.28)",
            display: "flex",
            alignItems: "center",
            gap: 18,
            opacity: cta,
            scale: `${(0.9 + 0.1 * cta) * pulse}`,
          }}
        >
          <span style={{ fontSize: 50 }}>＋</span>
          {scene.cta}
        </div>
      </div>
      <div style={{ position: "absolute", top: 1010, width: W, display: "flex", justifyContent: "center", alignItems: "center", gap: 22, ...reveal(f, b1 + 14, 20) }}>
        <Img src={staticFile("brand/floret-icon.png")} style={{ width: 104, height: 98 }} />
        <div style={{ fontFamily: FONT.head, fontWeight: 600, fontSize: 62, color: COLOR.ink, letterSpacing: -1 }}>
          Floret <span style={{ color: COLOR.amber }}>Capitals</span>
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          top: 1160,
          width: W,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 12,
          fontFamily: FONT.body,
          fontWeight: 700,
          fontSize: 32,
          color: COLOR.muted,
          ...reveal(f, b1 + 24, 20),
        }}
      >
        <MicIcon size={34} color={COLOR.accent} />
        <span>
          Voice of <span style={{ color: COLOR.ink }}>{week.presenter.name}</span> · {week.presenter.role.split(",")[0]}
        </span>
      </div>
      <Footnote text={scene.footnote} sample={week.sample} top={1270} center start={b1 + 24} />
    </Paper>
  );
};
