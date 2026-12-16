import React from "react";
import { Img, staticFile } from "remotion";
import { COLOR, FONT, W } from "../theme";
import { reveal, useVFrame } from "../lib/anim";
import { Accent, NameCard, Paper, Tag, Txt } from "../lib/ui";
import { TradingChart } from "../lib/TradingChart";
import { beatAt } from "../lib/timing";
import type { SceneOf } from "../data/schema";
import type { SceneProps } from "./types";

/** Series opener: title, live chart, "Voice of" presenter card, topic chips. */
export const Hook: React.FC<SceneProps<SceneOf<"hook">>> = ({ week, scene, t }) => {
  const f = useVFrame();
  const [b0, b1, b2] = [0, 1, 2].map((i) => beatAt(t, i));
  const c = scene.chart;

  return (
    <Paper>
      <div style={{ position: "absolute", top: 230, width: W, display: "flex", justifyContent: "center", alignItems: "center", gap: 18, ...reveal(f, 0, 16) }}>
        <Img src={staticFile("brand/floret-icon.png")} style={{ width: 64, height: 61 }} />
        <Tag text={week.tag} size={38} />
      </div>
      <div
        style={{
          position: "absolute",
          top: 330,
          width: W,
          textAlign: "center",
          fontFamily: FONT.head,
          fontWeight: 600,
          fontSize: 100,
          lineHeight: 1.08,
          letterSpacing: -2,
          color: COLOR.ink,
          whiteSpace: "pre-line",
          ...reveal(f, b0 - 4, 20),
        }}
      >
        <Accent text={scene.headline} />
      </div>
      <Txt x={W / 2} y={565} anchor="center" size={38} weight={500} color={COLOR.muted} style={reveal(f, b0 + 10, 18)}>
        {week.weekLabel}
      </Txt>
      <div style={{ position: "absolute", top: 632, width: W, display: "flex", justifyContent: "center", gap: 12 }}>
        {scene.topics.map((m, i) => (
          <div
            key={m}
            style={{
              fontFamily: FONT.body,
              fontWeight: 800,
              fontSize: 28,
              color: COLOR.ink,
              background: "#FFFFFF",
              border: `2px solid ${COLOR.faint}`,
              borderRadius: 999,
              padding: "6px 18px",
              ...reveal(f, b2 + i * 5, 16),
            }}
          >
            {m}
          </div>
        ))}
      </div>
      <TradingChart
        f={f}
        candles={c.candles}
        x={50}
        y={720}
        w={980}
        h={600}
        symbol={c.contract}
        decimals={c.decimals}
        panelIn={b0}
        buildStart={b0 + 8}
        buildDur={Math.max(50, b2 - b0)}
        startLabel={c.startLabel}
        endLabel={c.endLabel}
      />
      <NameCard name={week.presenter.name} role={week.presenter.role} start={b1} top={1360} />
    </Paper>
  );
};
