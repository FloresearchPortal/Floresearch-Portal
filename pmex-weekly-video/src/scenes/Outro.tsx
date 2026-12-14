import React from "react";
import { Img, staticFile } from "remotion";
import { COLOR, FONT, W } from "../theme";
import { reveal, useVFrame } from "../lib/anim";
import { Accent, Footnote, MicIcon, Paper, Tag } from "../lib/ui";
import { beatAt } from "../lib/timing";
import type { SceneProps } from "./types";

export const Outro: React.FC<SceneProps> = ({ week, t }) => {
  const f = useVFrame();
  const d = week.outro;
  const [b0, b1, b2] = [0, 1, 2].map((i) => beatAt(t, i));
  const per = Math.max(10, (b1 - b0) / Math.max(1, d.lines.length));

  return (
    <Paper>
      <div style={{ position: "absolute", top: 470, width: W, display: "flex", justifyContent: "center", ...reveal(f, 0, 12) }}>
        <Tag text={week.tag} size={38} />
      </div>
      <div style={{ position: "absolute", top: 600, width: W, textAlign: "center" }}>
        {d.lines.map((line, i) => (
          <div
            key={line}
            style={{
              fontFamily: FONT.head,
              fontWeight: 600,
              fontSize: 78,
              lineHeight: 1.18,
              letterSpacing: -1.5,
              color: COLOR.ink,
              ...reveal(f, b0 + i * per, 14),
            }}
          >
            <Accent text={line} />
          </div>
        ))}
        <div style={{ marginTop: 40, fontFamily: FONT.head, fontWeight: 400, fontSize: 48, color: COLOR.muted, ...reveal(f, b1, 14) }}>
          {d.sub}
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          top: 1060,
          width: W,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 22,
          ...reveal(f, b2, 16),
        }}
      >
        <Img src={staticFile("brand/floret-icon.png")} style={{ width: 110, height: 104 }} />
        <div style={{ fontFamily: FONT.head, fontWeight: 600, fontSize: 64, color: COLOR.ink, letterSpacing: -1 }}>
          Floret <span style={{ color: COLOR.amber }}>Capitals</span>
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          top: 1225,
          width: W,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 12,
          fontFamily: FONT.body,
          fontWeight: 700,
          fontSize: 32,
          color: COLOR.muted,
          ...reveal(f, b2 + 8, 18),
        }}
      >
        <MicIcon size={34} color={COLOR.accent} />
        <span>
          Voice of <span style={{ color: COLOR.ink }}>{week.presenter.name}</span> · {week.presenter.role.split(",")[0]}
        </span>
      </div>
      <Footnote text={d.footnote} sample={week.sample} top={1330} center start={b2 + 6} />
    </Paper>
  );
};
