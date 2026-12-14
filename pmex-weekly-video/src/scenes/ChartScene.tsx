import React from "react";
import { COLOR } from "../theme";
import { drawEase, prog, reveal, useVFrame } from "../lib/anim";
import { RCircle } from "../lib/rough";
import { SceneFrame, Txt } from "../lib/ui";
import { TradingChart } from "../lib/TradingChart";
import { beatAt } from "../lib/timing";
import type { WeekData } from "../data/schema";
import type { SceneProps } from "./types";

type ChartData = WeekData["metals"];

export const ChartScene: React.FC<SceneProps & { data: ChartData }> = ({ week, t, data }) => {
  const f = useVFrame();
  const [b0, b2, b3] = [0, 2, 3].map((i) => beatAt(t, i));
  const n = data.candles.length;
  const last = data.candles[n - 1];
  const toneColor = data.tone === "up" ? COLOR.up : COLOR.down;

  return (
    <SceneFrame tag={week.tag} byline={week.presenter.name} headline={data.headline} footnote={data.footnote} sample={week.sample}>
      <TradingChart
        f={f}
        candles={data.candles}
        x={50}
        y={500}
        w={980}
        h={790}
        symbol={data.contract}
        decimals={data.decimals}
        panelIn={b0}
        buildStart={b0 + 10}
        buildDur={Math.max(40, b2 - b0 - 14)}
        levels={data.levels}
        levelsStart={b2}
        startLabel={data.startLabel}
        endLabel={data.endLabel}
        overlay={(g) => (
          <RCircle
            cx={g.x(n - 1)}
            cy={g.y((last[1] + last[2]) / 2)}
            d={Math.max(110, Math.abs(g.y(last[1]) - g.y(last[2])) + 70)}
            seed={61}
            progress={prog(f, b3 + 4, 24, drawEase)}
            opts={{ stroke: COLOR.accent, strokeWidth: 4.5, roughness: 1.5 }}
          />
        )}
      />
      <Txt x={84} y={1318} font="hand" size={54} color={toneColor} style={reveal(f, b3, 20)}>
        {data.callout}
      </Txt>
    </SceneFrame>
  );
};
