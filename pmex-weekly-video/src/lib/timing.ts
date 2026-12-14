import { Input, ALL_FORMATS, UrlSource } from "mediabunny";
import { staticFile } from "remotion";

/** All values below are in beat frames (30 per second); see BASE_FPS in anim.ts. */
/** Frames of silence before the voiceover starts in each scene. */
export const LEAD = 6;
/** Frames held after the voiceover ends (before the next scene). */
export const TAIL = 10;
/** Cross-fade between scenes (beat frames). */
export const FADE = 12;
/** Speaking rate used to estimate length when no recording exists yet. */
export const WORDS_PER_SECOND = 3.1; // brisk Roman Urdu narration

export type SceneTiming = {
  /** Total scene length in frames. */
  duration: number;
  /** Frame at which each voiceover beat (line) starts. */
  beats: number[];
  /** Frame at which the voiceover ends. */
  voEnd: number;
  /** True if public/vo/<scene>.mp3 was found and is being used. */
  hasVo: boolean;
};

/** Spoken-length estimate: numbers like "4,386" or "57.40" take about three words to say. */
const words = (s: string) =>
  s.trim().split(/\s+/).filter(Boolean).reduce((a, w) => a + (/\d/.test(w) ? 3 : 1), 0);

export const estimateSeconds = (beats: string[]) =>
  beats.reduce((a, b) => a + words(b), 0) / WORDS_PER_SECOND + 0.15 * (beats.length - 1);

export const computeTiming = (
  beats: string[],
  voSeconds: number | null,
  fps: number,
  minSeconds = 0,
): SceneTiming => {
  const secs = Math.max(voSeconds ?? estimateSeconds(beats), minSeconds);
  const voFrames = Math.round(secs * fps);
  const total = beats.reduce((a, b) => a + words(b), 0) || 1;
  let before = 0;
  const starts = beats.map((b) => {
    const s = LEAD + Math.round((before / total) * voFrames);
    before += words(b);
    return s;
  });
  return {
    duration: LEAD + voFrames + TAIL,
    beats: starts.length ? starts : [LEAD],
    voEnd: LEAD + voFrames,
    hasVo: voSeconds !== null,
  };
};

/** Start frame of beat i; beats beyond the script follow 24 frames apart. */
export const beatAt = (t: SceneTiming, i: number) => {
  const last = t.beats.length - 1;
  return i <= last ? t.beats[i] : t.beats[last] + (i - last) * 16;
};

/** Reads public/<dir>/<scene>.<ext> duration in seconds, or null if the file is missing. */
export const voDuration = async (path: string): Promise<number | null> => {
  const src = staticFile(path);
  try {
    const head = await fetch(src, { method: "HEAD" });
    if (!head.ok) return null;
    const input = new Input({ formats: ALL_FORMATS, source: new UrlSource(src) });
    return await input.computeDuration();
  } catch {
    return null;
  }
};
