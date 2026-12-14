import React from "react";
import { Composition, Folder } from "remotion";
import { week } from "./data/week";
import { HookVariant, SCENE_IDS, SceneId } from "./data/schema";
import { FPS, H, W } from "./theme";
import { PmexWeekly, SceneWithVo, VideoProps, VideoSchema, calculateVideoMetadata, timingFor, toFrames } from "./Video";

const SceneComp: React.FC<VideoProps & { sceneId: SceneId }> = ({ sceneId, timings, ...rest }) =>
  timings ? <SceneWithVo id={sceneId} week={rest} t={timings[sceneId]} /> : null;

const sceneMetadata =
  (id: SceneId) =>
  async ({ props }: { props: VideoProps }) => {
    const t = await timingFor(props, id);
    return { durationInFrames: toFrames(t.duration), props: { ...props, timings: { [id]: t } } };
  };

const HOOKS: [string, HookVariant][] = [
  ["Hook-A-Headline", "headline"],
  ["Hook-B-Numbers", "numbers"],
  ["Hook-C-Question", "question"],
];

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="PMEXWeekly"
      component={PmexWeekly}
      schema={VideoSchema}
      defaultProps={week}
      calculateMetadata={calculateVideoMetadata}
      width={W}
      height={H}
      fps={FPS}
      durationInFrames={300}
    />
    <Folder name="Hooks">
      {HOOKS.map(([id, variant]) => (
        <Composition
          key={id}
          id={id}
          component={(p: VideoProps) => <SceneComp {...p} sceneId="intro" />}
          schema={VideoSchema}
          defaultProps={{ ...week, intro: { ...week.intro, variant } }}
          calculateMetadata={sceneMetadata("intro")}
          width={W}
          height={H}
          fps={FPS}
          durationInFrames={300}
        />
      ))}
    </Folder>
    <Folder name="Scenes">
      {SCENE_IDS.map((id) => (
        <Composition
          key={id}
          id={`Scene-${id}`}
          component={(p: VideoProps) => <SceneComp {...p} sceneId={id} />}
          schema={VideoSchema}
          defaultProps={week}
          calculateMetadata={sceneMetadata(id)}
          width={W}
          height={H}
          fps={FPS}
          durationInFrames={300}
        />
      ))}
    </Folder>
  </>
);
