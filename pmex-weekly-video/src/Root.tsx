import React from "react";
import { Composition, Folder } from "remotion";
import { week } from "./data/week";
import { SCENE_IDS, SceneId } from "./data/schema";
import { FPS, H, W } from "./theme";
import { PmexWeekly, SceneWithVo, VideoProps, VideoSchema, calculateVideoMetadata, timingFor } from "./Video";

const SceneComp: React.FC<VideoProps & { sceneId: SceneId }> = ({ sceneId, timings, ...rest }) =>
  timings ? <SceneWithVo id={sceneId} week={rest} t={timings[sceneId]} /> : null;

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
    <Folder name="Scenes">
      {SCENE_IDS.map((id) => (
        <Composition
          key={id}
          id={`Scene-${id}`}
          component={(p: VideoProps) => <SceneComp {...p} sceneId={id} />}
          schema={VideoSchema}
          defaultProps={week}
          calculateMetadata={async ({ props }) => {
            const t = await timingFor(props, id, FPS);
            return { durationInFrames: t.duration, props: { ...props, timings: { [id]: t } } };
          }}
          width={W}
          height={H}
          fps={FPS}
          durationInFrames={300}
        />
      ))}
    </Folder>
  </>
);
