import React from "react";
import { z } from "zod";
import { AbsoluteFill, CalculateMetadataFunction, Easing, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { SCENE_IDS, SceneId, WeekData, WeekSchema } from "./data/schema";
import { FADE, LEAD, SceneTiming, computeTiming, voDuration } from "./lib/timing";
import { Intro } from "./scenes/Intro";
import { Scoreboard } from "./scenes/Scoreboard";
import { ChartScene } from "./scenes/ChartScene";
import { Indices } from "./scenes/Indices";
import { Fx } from "./scenes/Fx";
import { Levels } from "./scenes/Levels";
import { Ahead } from "./scenes/Ahead";
import { Outro } from "./scenes/Outro";
import type { SceneProps } from "./scenes/types";

const timingSchema = z.object({
  duration: z.number(),
  beats: z.array(z.number()),
  voEnd: z.number(),
  hasVo: z.boolean(),
});

export const VideoSchema = WeekSchema.extend({
  /** Filled in automatically from the voiceover files / script. Do not edit. */
  timings: z.record(z.string(), timingSchema).optional(),
});
export type VideoProps = z.infer<typeof VideoSchema>;

export const SCENES: Record<SceneId, { title: string; render: React.FC<SceneProps>; minSeconds: number }> = {
  intro: { title: "Intro", render: Intro, minSeconds: 4 },
  scoreboard: { title: "Scoreboard", render: Scoreboard, minSeconds: 7 },
  metals: { title: "Metals", render: (p) => <ChartScene {...p} data={p.week.metals} />, minSeconds: 7 },
  energy: { title: "Energy", render: (p) => <ChartScene {...p} data={p.week.energy} />, minSeconds: 7 },
  indices: { title: "Indices", render: Indices, minSeconds: 6 },
  fx: { title: "Currencies", render: Fx, minSeconds: 6 },
  levels: { title: "Levels", render: Levels, minSeconds: 9 },
  ahead: { title: "Week ahead", render: Ahead, minSeconds: 7 },
  outro: { title: "Outro", render: Outro, minSeconds: 5 },
};

const voPath = (week: WeekData, id: SceneId) => `${week.voFolder}/${id}.mp3`;

export const timingFor = async (week: WeekData, id: SceneId, fps: number): Promise<SceneTiming> => {
  const secs = await voDuration(voPath(week, id));
  return computeTiming(week[id].vo, secs, fps, SCENES[id].minSeconds);
};

/** One scene plus its voiceover track. */
export const SceneWithVo: React.FC<{ id: SceneId; week: WeekData; t: SceneTiming }> = ({ id, week, t }) => {
  const Render = SCENES[id].render;
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          scale: interpolate(frame, [0, 12], [1.045, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        <Render week={week} t={t} />
      </AbsoluteFill>
      {t.hasVo ? (
        <Sequence from={LEAD} layout="none">
          <Audio src={staticFile(voPath(week, id))} />
        </Sequence>
      ) : null}
    </AbsoluteFill>
  );
};

export const calculateVideoMetadata: CalculateMetadataFunction<VideoProps> = async ({ props }) => {
  const fps = 30;
  const entries = await Promise.all(SCENE_IDS.map(async (id) => [id, await timingFor(props, id, fps)] as const));
  const timings = Object.fromEntries(entries) as Record<SceneId, SceneTiming>;
  const total = entries.reduce((a, [, t]) => a + t.duration, 0) - FADE * (entries.length - 1);
  return { durationInFrames: total, props: { ...props, timings } };
};

export const PmexWeekly: React.FC<VideoProps> = ({ timings, ...week }) => {
  const { durationInFrames } = useVideoConfig();
  if (!timings) return null;
  return (
    <AbsoluteFill>
      <TransitionSeries>
        {SCENE_IDS.flatMap((id, i) => {
          const t = timings[id];
          const seq = (
            <TransitionSeries.Sequence key={id} name={SCENES[id].title} durationInFrames={t.duration}>
              <SceneWithVo id={id} week={week} t={t} />
            </TransitionSeries.Sequence>
          );
          return i === 0
            ? [seq]
            : [<TransitionSeries.Transition key={`${id}-fade`} presentation={fade()} timing={linearTiming({ durationInFrames: FADE })} />, seq];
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
