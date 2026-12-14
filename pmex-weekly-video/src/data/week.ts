import type { WeekData } from "./schema";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  PMEX WEEKLY TECHNICAL REVIEW: the script for this week's video.
 *
 *  Edit this one file each week.
 *   • `vo` = the voiceover, one line per beat. Each line triggers the next
 *     animation step in its scene, timed to where it falls in the narration.
 *   • Record each scene's voiceover as public/vo/<scene>.mp3
 *     (scoreboard.mp3, metals.mp3, …). The hook is intro-<variant>.mp3,
 *     e.g. intro-question.mp3. The video then times
 *     itself to the recordings. Without recordings, it estimates timing from word count.
 *   • Headline markup: *amber accent*, ~red (falling)~, ^green (rising)^
 *   • Set `sample: false` once the figures are real.
 * ─────────────────────────────────────────────────────────────────────────────
 */
export const week: WeekData = {
  tag: "PMEX Weekly",
  weekLabel: "Week of Dec 7 – 11, 2026",
  sample: true,
  voFolder: "vo",
  musicFile: "",
  musicVolume: 0.12,

  // 1 ─ Hook: three variations. Pick one with `variant`. ──────────────────
  intro: {
    variant: "question", // "headline" | "numbers" | "question"

    // A ─ Title card
    headline: {
      vo: [
        "Your PMEX week, in ninety seconds.",
        "Metals, energy, indices and currencies. Let's go.",
      ],
      headline: "The week on PMEX,\n*in 90 seconds.*",
      markets: ["Metals", "Energy", "Indices", "Currencies"],
    },

    // B ─ Big numbers: the week's best and worst mover
    numbers: {
      vo: [
        "Silver, up three percent.",
        "Natural gas, down five.",
        "One week, two very different stories. Here's your PMEX week in ninety seconds.",
      ],
      kicker: "One week.\nTwo *stories*.",
      top: { label: "Silver", change: 3.2 },
      bottom: { label: "Natural gas", change: -5.4 },
      tagline: "Your PMEX week, *in 90 seconds.*",
    },

    // C ─ Question: the week's big level
    question: {
      vo: [
        "Gold is knocking on forty-four hundred.",
        "So close. Will it finally break through?",
        "Here's your PMEX week, in ninety seconds.",
      ],
      headline: "Can gold break\n*$4,400?*",
      level: 4400,
      levelLabel: "the ceiling",
      note: "so close…",
      tagline: "Your PMEX week, *in 90 seconds.*",
    },
  },

  // 2 ─ Scoreboard: weekly % change across PMEX ───────────────────────────
  scoreboard: {
    vo: [
      "First, the scoreboard.",
      "Silver led the pack, up over three percent, with gold and copper right behind.",
      "Energy sank. Crude dropped two and a half percent, and natural gas lost five.",
      "Index futures were mixed, and the dollar slipped against the euro.",
    ],
    headline: "The week's *scoreboard*",
    // `beat` = which voiceover line reveals the bar
    items: [
      { name: "Silver", change: 3.2, beat: 1 },
      { name: "Gold", change: 1.8, beat: 1 },
      { name: "Copper", change: 0.9, beat: 1 },
      { name: "EUR/USD", change: 0.7, beat: 3 },
      { name: "Nasdaq 100", change: 0.4, beat: 3 },
      { name: "Dow Jones", change: -0.5, beat: 3 },
      { name: "Brent", change: -2.2, beat: 2 },
      { name: "WTI Crude", change: -2.6, beat: 2 },
      { name: "Natural Gas", change: -5.4, beat: 2 },
    ],
    footnote: "Weekly change in PMEX settlement prices, Dec 4 – Dec 11, 2026.",
  },

  // 3 ─ Metals: gold chart with key levels ─────────────────────────────────
  metals: {
    vo: [
      "Gold.",
      "It climbed all week, settling at forty-three eighty-six.",
      "Support sits at forty-three twenty. The ceiling is forty-four hundred.",
      "Break that, and the door opens higher.",
    ],
    headline: "Gold *knocks*\non $4,400",
    contract: "GOLD · USD/oz",
    closes: [
      4212, 4198, 4225, 4240, 4231, 4256, 4270, 4249, 4262, 4288, 4301, 4279, 4296, 4318, 4309,
      4326, 4313, 4352, 4361, 4386.4,
    ],
    startLabel: "Nov 13",
    endLabel: "Dec 11",
    decimals: 0,
    tone: "up",
    levels: [
      { label: "resistance", value: 4400, kind: "resistance" },
      { label: "support", value: 4320, kind: "support" },
    ],
    callout: "testing the ceiling",
    footnote: "PMEX gold daily settlement, last 20 sessions. Levels: Floret Capitals research.",
  },

  // 4 ─ Energy: crude chart with key levels ────────────────────────────────
  energy: {
    vo: [
      "Crude went the other way.",
      "WTI slid all week, down to fifty-seven forty.",
      "It broke support at fifty-eight fifty, and that level now caps prices.",
      "Next floor: fifty-six dollars.",
    ],
    headline: "Crude ~slips~\nthrough support",
    contract: "WTI CRUDE · USD/bbl",
    closes: [
      61.2, 60.85, 61.4, 60.9, 60.3, 60.55, 59.8, 60.1, 59.6, 59.25, 59.7, 59.1, 58.95, 59.3, 58.93,
      59.2, 58.7, 58.1, 57.85, 57.4,
    ],
    startLabel: "Nov 13",
    endLabel: "Dec 11",
    decimals: 2,
    tone: "down",
    levels: [
      { label: "old support → resistance", value: 58.5, kind: "resistance" },
      { label: "next support", value: 56, kind: "support" },
    ],
    callout: "floor gave way",
    footnote: "PMEX WTI crude daily settlement, last 20 sessions. Levels: Floret Capitals research.",
  },

  // 5 ─ Indices: five days ─────────────────────────────────────────────────
  indices: {
    vo: [
      "Nasdaq 100 futures.",
      "Up Monday, down Tuesday, a big Wednesday, then two soft sessions.",
      "Net result: up four tenths of a percent.",
    ],
    headline: "Five days of the\n*Nasdaq*",
    contract: "NASDAQ 100 FUTURES",
    days: [
      { label: "Mon 7", change: 0.6 },
      { label: "Tue 8", change: -0.9 },
      { label: "Wed 9", change: 1.2 },
      { label: "Thu 10", change: -0.3 },
      { label: "Fri 11", change: -0.2 },
    ],
    weekChange: 0.4,
    closeText: "settled at 25,880",
    footnote: "PMEX Nasdaq 100 daily settlement, Dec 7 – 11, 2026.",
  },

  // 6 ─ Currencies: see-saw ────────────────────────────────────────────────
  fx: {
    vo: [
      "Currencies.",
      "The dollar softened. EUR/USD gained seven tenths, and the yen firmed.",
      "A weaker dollar lifts metals. One driver, but not the whole story.",
    ],
    headline: "The dollar ~softens~",
    lowSide: "US dollar",
    highSide: "Gold & silver",
    pairs: [
      { name: "EUR/USD", change: 0.7 },
      { name: "GBP/USD", change: 0.5 },
      { name: "USD/JPY", change: -0.9 },
    ],
    note: "one driver, not the whole story",
    footnote: "PMEX currency futures, weekly change to Dec 11, 2026.",
  },

  // 7 ─ Levels to watch next week ──────────────────────────────────────────
  levels: {
    vo: [
      "Your levels for next week.",
      "Gold: support forty-three twenty, resistance forty-four hundred.",
      "Crude: capped at fifty-eight fifty, support at fifty-six.",
      "Nasdaq: bullish while above twenty-five six hundred.",
      "EUR/USD: watch one seventeen sixty.",
    ],
    headline: "Levels to *watch*",
    items: [
      { contract: "Gold", last: 4386.4, s2: 4250, s1: 4320, r1: 4400, r2: 4480, decimals: 0, bias: "bullish" },
      { contract: "WTI Crude", last: 57.4, s2: 55.2, s1: 56, r1: 58.5, r2: 60, decimals: 2, bias: "bearish" },
      { contract: "Nasdaq 100", last: 25880, s2: 25200, s1: 25600, r1: 26150, r2: 26500, decimals: 0, bias: "bullish" },
      { contract: "EUR/USD", last: 1.1712, s2: 1.158, s1: 1.164, r1: 1.176, r2: 1.182, decimals: 4, bias: "neutral" },
    ],
    footnote: "S = support, R = resistance. Floret Capitals technical levels for Dec 14 – 18, 2026.",
  },

  // 8 ─ The week ahead ─────────────────────────────────────────────────────
  ahead: {
    vo: [
      "Coming up.",
      "US inflation on Tuesday, crude inventories Wednesday, and the Bank of Japan on Friday.",
      "Expect volatility to stay high.",
      "The big question: can gold finally clear forty-four hundred?",
    ],
    headline: "The week *ahead*",
    events: [
      { weekday: "TUE", day: "15", month: "DEC", title: "US inflation (CPI)" },
      { weekday: "WED", day: "16", month: "DEC", title: "Crude inventories" },
      { weekday: "FRI", day: "18", month: "DEC", title: "Bank of Japan" },
    ],
    gaugeLabel: "volatility",
    gaugeValue: 0.68,
    question: "Can gold clear $4,400?",
    footnote: "Event dates as scheduled at time of recording; subject to change.",
  },

  // 9 ─ Sign-off ───────────────────────────────────────────────────────────
  outro: {
    vo: [
      "Metals strong. Energy weak. Dollar on the back foot.",
      "That's the week on PMEX.",
      "Follow Floret Capitals for next week's review.",
    ],
    lines: ["Metals ^strong^.", "Energy ~weak~.", "Dollar on the *back foot*."],
    sub: "That's the week on PMEX.",
    footnote:
      "For information only, not investment advice. Futures trading involves substantial risk of loss.",
  },
};
