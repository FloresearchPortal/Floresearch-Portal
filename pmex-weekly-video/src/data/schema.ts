import { z } from "zod";

/**
 * Every scene has `vo`: its voiceover script, split into beats (lines).
 * Each beat triggers the next animation step in that scene, timed to where
 * the line falls in the narration. The on-screen text fields sit beside it.
 */
const vo = z.array(z.string());

const chart = z.object({
  vo, // beat 0: chart panel · beat 1: candles build · beat 2: key levels · beat 3: callout
  headline: z.string(),
  contract: z.string(),
  /** Daily bars: [open, high, low, close] */
  candles: z.array(z.tuple([z.number(), z.number(), z.number(), z.number()])),
  startLabel: z.string(),
  endLabel: z.string(),
  decimals: z.number(),
  tone: z.enum(["up", "down"]),
  levels: z.array(
    z.object({ label: z.string(), value: z.number(), kind: z.enum(["resistance", "support"]) }),
  ),
  callout: z.string(),
  footnote: z.string(),
});

export const WeekSchema = z.object({
  tag: z.string(),
  weekLabel: z.string(),
  /** The voice of the series: shown on the hook name card, every scene's byline and the sign-off. */
  presenter: z.object({ name: z.string(), role: z.string() }),
  /** While true, footnotes carry a red "sample figures" warning. */
  sample: z.boolean(),
  /** Folder in /public holding one voiceover file per scene: <folder>/<sceneId>.mp3 */
  voFolder: z.string(),
  /** Optional music bed in /public (empty = none). */
  musicFile: z.string(),
  musicVolume: z.number().min(0).max(1),

  /** Opening hook. Three variations; `variant` picks the one used in the video. */
  intro: z.object({
    variant: z.enum(["headline", "numbers", "question"]),
    // A: title card. beat 0: title + chart · beat 1: presenter name card · beat 2: market list
    headline: z.object({ vo, headline: z.string(), markets: z.array(z.string()) }),
    // B: big numbers. beat 0: top mover counts up · beat 1: bottom mover · beat 2: tagline
    numbers: z.object({
      vo,
      kicker: z.string(),
      top: z.object({ label: z.string(), change: z.number() }),
      bottom: z.object({ label: z.string(), change: z.number() }),
      tagline: z.string(),
    }),
    // C: question. beat 0: price line climbs to the ceiling · beat 1: "so close" · beat 2: tagline
    question: z.object({
      vo,
      headline: z.string(),
      level: z.number(),
      levelLabel: z.string(),
      note: z.string(),
      tagline: z.string(),
    }),
  }),

  scoreboard: z.object({
    vo, // beat 0: axis · each item appears on its own `beat`
    headline: z.string(),
    items: z.array(z.object({ name: z.string(), change: z.number(), beat: z.number() })),
    footnote: z.string(),
  }),

  metals: chart,
  energy: chart,

  indices: z.object({
    vo, // beat 0: empty days · beat 1: days fill in · beat 2: weekly total
    headline: z.string(),
    contract: z.string(),
    days: z.array(z.object({ label: z.string(), change: z.number() })),
    weekChange: z.number(),
    closeText: z.string(),
    footnote: z.string(),
  }),

  fx: z.object({
    vo, // beat 0: see-saw · beat 1: dollar drops + pairs · beat 2: metals rise + note
    headline: z.string(),
    lowSide: z.string(),
    highSide: z.string(),
    pairs: z.array(z.object({ name: z.string(), change: z.number() })),
    note: z.string(),
    footnote: z.string(),
  }),

  levels: z.object({
    vo, // beat 0: headline · beat N: row N
    headline: z.string(),
    items: z.array(
      z.object({
        contract: z.string(),
        last: z.number(),
        s2: z.number(),
        s1: z.number(),
        r1: z.number(),
        r2: z.number(),
        decimals: z.number(),
        bias: z.enum(["bullish", "bearish", "neutral"]),
      }),
    ),
    footnote: z.string(),
  }),

  ahead: z.object({
    vo, // beat 0: headline · beat 1: calendar · beat 2: gauge · beat 3: question
    headline: z.string(),
    events: z.array(z.object({ weekday: z.string(), day: z.string(), month: z.string(), title: z.string() })),
    gaugeLabel: z.string(),
    gaugeValue: z.number().min(0).max(1),
    question: z.string(),
    footnote: z.string(),
  }),

  outro: z.object({
    vo, // beat 0: summary lines · beat 1: sign-off · beat 2: logo
    lines: z.array(z.string()),
    sub: z.string(),
    footnote: z.string(),
  }),
});

export type WeekData = z.infer<typeof WeekSchema>;

export const SCENE_IDS = [
  "intro",
  "scoreboard",
  "metals",
  "energy",
  "indices",
  "fx",
  "levels",
  "ahead",
  "outro",
] as const;
export type SceneId = (typeof SCENE_IDS)[number];
export type HookVariant = WeekData["intro"]["variant"];

/** Voiceover lines for a scene (the intro uses the chosen hook variant). */
export const voFor = (week: WeekData, id: SceneId): string[] =>
  id === "intro" ? week.intro[week.intro.variant].vo : week[id].vo;

/** Voiceover file for a scene: <voFolder>/<scene>.mp3, hooks as intro-<variant>.mp3 */
export const voFile = (week: WeekData, id: SceneId) =>
  `${week.voFolder}/${id === "intro" ? `intro-${week.intro.variant}` : id}.mp3`;
