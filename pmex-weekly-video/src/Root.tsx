import React from "react";
import { Composition, Folder } from "remotion";
import { week } from "./data/week";
import { LIBRARY } from "./data/library";
import type { Scene } from "./data/schema";
import { FPS, H, W } from "./theme";
import { PmexWeekly, VideoProps, VideoSchema, calculateVideoMetadata } from "./Video";

/** A single scene previewed on its own (the week's first scene is the one shown). */
const single = (scene: Scene): VideoProps => ({ ...week, scenes: [scene] });
const compId = (prefix: string, i: number, s: Scene) => `${prefix}-${String(i + 1).padStart(2, "0")}-${s.id}`.replace(/[^a-zA-Z0-9-]/g, "-");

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
      {week.scenes.map((s, i) => (
        <Composition
          key={s.id}
          id={compId("Scene", i, s)}
          component={PmexWeekly}
          schema={VideoSchema}
          defaultProps={single(s)}
          calculateMetadata={calculateVideoMetadata}
          width={W}
          height={H}
          fps={FPS}
          durationInFrames={300}
        />
      ))}
    </Folder>
    <Folder name="Library">
      {LIBRARY.map((s, i) => (
        <Composition
          key={s.id}
          id={compId("Library", i, s)}
          component={PmexWeekly}
          schema={VideoSchema}
          defaultProps={single(s)}
          calculateMetadata={calculateVideoMetadata}
          width={W}
          height={H}
          fps={FPS}
          durationInFrames={300}
        />
      ))}
    </Folder>
  </>
);
