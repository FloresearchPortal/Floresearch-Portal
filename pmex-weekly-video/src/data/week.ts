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
  presenter: { name: "Riyan Mughal", role: "Research Analyst, Floret Capitals" },
  sample: true,
  voFolder: "vo",
  musicFile: "",
  musicVolume: 0.12,

  // 1 ─ Hook: three variations. Pick one with `variant`. ──────────────────
  intro: {
    variant: "headline", // series opener. Alternatives: "numbers" | "question"

    // A ─ Title card
    headline: {
      vo: [
        "Your PMEX week, in ninety seconds.",
        "I'm Riyan Mughal, research analyst at Floret Capitals.",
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
    // Daily bars: [open, high, low, close]
    candles: [
      [4208.2, 4220.1, 4203.3, 4212.0],
      [4211.9, 4216.5, 4189.3, 4198.0],
      [4202.9, 4231.2, 4198.3, 4225.0],
      [4225.6, 4242.2, 4222.3, 4240.0],
      [4241.3, 4248.0, 4221.9, 4231.0],
      [4225.2, 4259.8, 4223.3, 4256.0],
      [4253.0, 4278.9, 4250.1, 4270.0],
      [4272.0, 4283.0, 4246.4, 4249.0],
      [4250.9, 4268.7, 4248.0, 4262.0],
      [4272.2, 4295.2, 4261.8, 4288.0],
      [4285.7, 4303.1, 4281.7, 4301.0],
      [4296.8, 4302.1, 4272.0, 4279.0],
      [4285.6, 4302.1, 4284.1, 4296.0],
      [4300.5, 4326.3, 4298.1, 4318.0],
      [4320.1, 4322.6, 4302.2, 4309.0],
      [4305.8, 4338.7, 4301.7, 4326.0],
      [4325.4, 4328.8, 4310.1, 4313.0],
      [4317.1, 4360.5, 4312.9, 4352.0],
      [4353.1, 4369.2, 4344.3, 4361.0],
      [4357.8, 4389.2, 4350.9, 4386.4],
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
    // Daily bars: [open, high, low, close]
    candles: [
      [61.20, 61.29, 61.12, 61.20],
      [61.16, 61.28, 60.80, 60.85],
      [60.80, 61.47, 60.58, 61.40],
      [61.39, 61.47, 60.70, 60.90],
      [60.91, 60.98, 60.22, 60.30],
      [60.36, 60.71, 60.13, 60.55],
      [60.35, 60.40, 59.61, 59.80],
      [59.85, 60.16, 59.75, 60.10],
      [60.12, 60.30, 59.47, 59.60],
      [59.51, 59.61, 59.09, 59.25],
      [59.27, 59.79, 59.19, 59.70],
      [59.74, 60.04, 58.93, 59.10],
      [59.08, 59.15, 58.78, 58.95],
      [59.02, 59.34, 58.91, 59.30],
      [59.28, 59.37, 58.79, 58.93],
      [59.02, 59.56, 58.77, 59.20],
      [59.33, 59.52, 58.61, 58.70],
      [58.84, 59.04, 57.67, 58.10],
      [58.13, 58.62, 57.70, 57.85],
      [57.76, 57.94, 57.34, 57.40],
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
      "I'm Riyan Mughal for Floret Capitals. See you next week.",
    ],
    lines: ["Metals ^strong^.", "Energy ~weak~.", "Dollar on the *back foot*."],
    sub: "That's the week on PMEX.",
    footnote:
      "For information only, not investment advice. Futures trading involves substantial risk of loss.",
  },
};
