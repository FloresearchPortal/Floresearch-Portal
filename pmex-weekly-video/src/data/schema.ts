import { z } from "zod";

/**
 * The video is a list of scenes. Each scene has:
 *   id    → its voiceover file: public/<voFolder>/<id>.mp3
 *   type  → which layout from the scene library it uses
 *   vo    → its lines of the script (Roman Urdu). Each line is a "beat":
 *           the scene's next animation step starts when that line starts.
 * Fields with a `beat` number appear when that line of the script is spoken.
 */
const vo = z.array(z.string());
const dir = z.enum(["up", "down"]);
const bar = z.tuple([z.number(), z.number(), z.number(), z.number()]); // open, high, low, close

export const InstrumentSchema = z.object({
  contract: z.string(),
  candles: z.array(bar),
  decimals: z.number(),
  startLabel: z.string(),
  endLabel: z.string(),
});

const level = z.object({ label: z.string(), value: z.number(), kind: z.enum(["resistance", "support"]) });
const base = { id: z.string(), vo };

/* ── scene library ─────────────────────────────────────────────────────────── */

/** Series opener: title, live chart, "Voice of" card. beat 0: title + chart · 1: name card · 2: topic chips */
export const HookScene = z.object({
  ...base,
  type: z.literal("hook"),
  headline: z.string(),
  topics: z.array(z.string()),
  chart: InstrumentSchema,
});

/** A data release and its knock-on effects. beat 0: the number · impacts/chart on their beats */
export const StatScene = z.object({
  ...base,
  type: z.literal("stat"),
  headline: z.string(),
  stat: z.object({ label: z.string(), value: z.number(), unit: z.string(), decimals: z.number(), direction: dir }),
  impacts: z.array(z.object({ label: z.string(), note: z.string(), direction: dir, beat: z.number() })),
  chart: InstrumentSchema.extend({ beat: z.number() }).optional(),
  footnote: z.string(),
});

/** An upcoming event and "if X → then Y" branches. beat 0: event · branches/outcomes on their beats */
export const ScenariosScene = z.object({
  ...base,
  type: z.literal("scenarios"),
  headline: z.string(),
  event: z.object({ month: z.string(), day: z.string(), title: z.string() }),
  branches: z.array(
    z.object({
      condition: z.string(),
      beat: z.number(),
      outcomes: z.array(z.object({ label: z.string(), note: z.string(), direction: dir, beat: z.number() })),
    }),
  ),
  footnote: z.string(),
});

/** Event calendar. Each event, the note and the gauge appear on their beats. */
export const CalendarScene = z.object({
  ...base,
  type: z.literal("calendar"),
  headline: z.string(),
  events: z.array(z.object({ month: z.string(), day: z.string(), title: z.string(), beat: z.number() })),
  note: z.object({ text: z.string(), beat: z.number() }).optional(),
  gauge: z.object({ label: z.string(), value: z.number().min(0).max(1), beat: z.number() }).optional(),
  footnote: z.string(),
});

/** Two sides in the balance (e.g. dollar vs metals), rocking: "which way next?" */
export const BalanceScene = z.object({
  ...base,
  type: z.literal("balance"),
  headline: z.string(),
  left: z.string(),
  right: z.string(),
  note: z.object({ text: z.string(), beat: z.number() }),
  gauge: z.object({ label: z.string(), value: z.number().min(0).max(1), beat: z.number() }).optional(),
  footnote: z.string(),
});

/** Candlestick chart with levels. beat 0: panel · 1: candles build · 2: levels · 3: callout */
export const ChartScene = InstrumentSchema.extend({
  ...base,
  type: z.literal("chart"),
  headline: z.string(),
  tone: dir,
  levels: z.array(level),
  callout: z.string(),
  footnote: z.string(),
});

/** Weekly % change bars. Each item appears on its beat. */
export const ScoreboardScene = z.object({
  ...base,
  type: z.literal("scoreboard"),
  headline: z.string(),
  items: z.array(z.object({ name: z.string(), change: z.number(), beat: z.number() })),
  footnote: z.string(),
});

/** Five daily boxes. beat 0: boxes · 1: days fill · 2: weekly total */
export const DaysScene = z.object({
  ...base,
  type: z.literal("days"),
  headline: z.string(),
  contract: z.string(),
  days: z.array(z.object({ label: z.string(), change: z.number() })),
  weekChange: z.number(),
  closeText: z.string(),
  footnote: z.string(),
});

/** Support / resistance ladders. beat N: row N */
export const LevelsScene = z.object({
  ...base,
  type: z.literal("levels"),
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
});

/** Sign-off with follow call-to-action. beat 0: lines · 1: CTA · last: logo + credit */
export const OutroScene = z.object({
  ...base,
  type: z.literal("outro"),
  lines: z.array(z.string()),
  cta: z.string(),
  footnote: z.string(),
});

export const SceneSchema = z.discriminatedUnion("type", [
  HookScene,
  StatScene,
  ScenariosScene,
  CalendarScene,
  BalanceScene,
  ChartScene,
  ScoreboardScene,
  DaysScene,
  LevelsScene,
  OutroScene,
]);

export const WeekSchema = z.object({
  tag: z.string(),
  weekLabel: z.string(),
  /** The voice of the series: hook name card, byline on every scene, sign-off credit. */
  presenter: z.object({ name: z.string(), role: z.string() }),
  /** While true, footnotes carry a red "sample figures" warning. */
  sample: z.boolean(),
  /** Folder in /public with one voiceover file per scene: <folder>/<scene id>.mp3 */
  voFolder: z.string(),
  /** Optional music bed in /public (empty = none). */
  musicFile: z.string(),
  musicVolume: z.number().min(0).max(1),
  scenes: z.array(SceneSchema),
});

export type WeekData = z.infer<typeof WeekSchema>;
export type Scene = z.infer<typeof SceneSchema>;
export type SceneOf<T extends Scene["type"]> = Extract<Scene, { type: T }>;
export type Instrument = z.infer<typeof InstrumentSchema>;

export const voFile = (week: WeekData, scene: Scene) => `${week.voFolder}/${scene.id}.mp3`;
