import type { Scene, WeekData } from "../data/schema";
import type { SceneTiming } from "../lib/timing";

export type SceneProps<S extends Scene = Scene> = { week: WeekData; scene: S; t: SceneTiming };
