import React from "react";
import { z } from "zod";
import { AbsoluteFill, CalculateMetadataFunction, Easing, Sequence, interpolate, staticFile, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { Scene, WeekData, WeekSchema, voFile } from "./data/schema";
import { FADE, LEAD, SceneTiming, computeTiming, voDuration } from "./lib/timing";
import { BASE_FPS, useVFrame } from "./lib/anim";
import { FPS } from "./theme";
import { Hook } from "./scenes/Hook";
import { Stat } from "./scenes/Stat";
import { Scenarios } from "./scenes/Scenarios";
import { Calendar } from "./scenes/Calendar";
import { Balance } from "./scenes/Balance";
import { ChartScene } from "./scenes/ChartScene";
import { Scoreboard } from "./scenes/Scoreboard";
import { Days } from "./scenes/Days";
import { Levels } from "./scenes/Levels";
import { Outro } from "./scenes/Outro";
import type { SceneProps } from "./scenes/types";

const timingSchema = z.object({ duration: z.number(), beats: z.array(z.number()), voEnd: z.number(), hasVo: z.boolean() });

export const VideoSchema = WeekSchema.extend({
  /** Filled in automatically from the voiceover files / script. Do not edit. */
  timings: z.array(timingSchema).optional(),
});
export type VideoProps = z.infer<typeof VideoSchema>;

/** Scene library: layout + minimum on-screen time per scene type. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const LIBRARY: Record<Scene["type"], { render: React.FC<SceneProps<any>>; minSeconds: number }> = {
  hook: { render: Hook, minSeconds: 5 },
  stat: { render: Stat, minSeconds: 7 },
  scenarios: { render: Scenarios, minSeconds: 8 },
  calendar: { render: Calendar, minSeconds: 6 },
  balance: { render: Balance, minSeconds: 6 },
  chart: { render: ChartScene, minSeconds: 7 },
  scoreboard: { render: Scoreboard, minSeconds: 7 },
  days: { render: Days, minSeconds: 6 },
  levels: { render: Levels, minSeconds: 9 },
  outro: { render: Outro, minSeconds: 6 },
};

/** Beat frames (30/s) → output frames. */
export const toFrames = (beatFrames: number) => Math.round((beatFrames * FPS) / BASE_FPS);

/** Scene timing, in beat frames, from its voiceover file or (if missing) the script's word count. */
export const timingFor = async (week: WeekData, scene: Scene): Promise<SceneTiming> => {
  const secs = await voDuration(voFile(week, scene));
  return computeTiming(scene.vo, secs, BASE_FPS, LIBRARY[scene.type].minSeconds);
};

/** One scene plus its voiceover track, with a gentle settle-in on entry. */
export const SceneWithVo: React.FC<{ week: WeekData; scene: Scene; t: SceneTiming }> = ({ week, scene, t }) => {
  const Render = LIBRARY[scene.type].render;
  const f = useVFrame();
  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          scale: interpolate(f, [0, 24], [1.018, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.25, 0.1, 0.25, 1),
          }),
        }}
      >
        <Render week={week} scene={scene} t={t} />
      </AbsoluteFill>
      {t.hasVo ? (
        <Sequence from={toFrames(LEAD)} layout="none">
          <Audio src={staticFile(voFile(week, scene))} />
        </Sequence>
      ) : null}
    </AbsoluteFill>
  );
};

export const calculateVideoMetadata: CalculateMetadataFunction<VideoProps> = async ({ props }) => {
  const timings = await Promise.all(props.scenes.map((s) => timingFor(props, s)));
  const total = timings.reduce((a, t) => a + toFrames(t.duration), 0) - toFrames(FADE) * Math.max(0, timings.length - 1);
  return { durationInFrames: Math.max(1, total), props: { ...props, timings } };
};

export const PmexWeekly: React.FC<VideoProps> = ({ timings, ...week }) => {
  const { durationInFrames } = useVideoConfig();
  if (!timings) return null;
  return (
    <AbsoluteFill>
      <TransitionSeries>
        {week.scenes.flatMap((scene, i) => {
          const t = timings[i];
          const seq = (
            <TransitionSeries.Sequence key={scene.id} name={`${scene.id} · ${scene.type}`} durationInFrames={toFrames(t.duration)}>
              <SceneWithVo week={week} scene={scene} t={t} />
            </TransitionSeries.Sequence>
          );
          return i === 0
            ? [seq]
            : [
                <TransitionSeries.Transition
                  key={`${scene.id}-fade`}
                  presentation={fade()}
                  timing={linearTiming({ durationInFrames: toFrames(FADE), easing: Easing.bezier(0.42, 0, 0.58, 1) })}
                />,
                seq,
              ];
        })}
      </TransitionSeries>
      {week.musicFile ? (
        <Audio
          src={staticFile(week.musicFile)}
          loop
          volume={(f) =>
            week.musicVolume *
            interpolate(f, [0, 20, durationInFrames - 45, durationInFrames], [0, 1, 1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />
      ) : null}
    </AbsoluteFill>
  );
};
