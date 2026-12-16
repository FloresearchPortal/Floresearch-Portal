import type { WeekData } from "./schema";
import { GOLD } from "./instruments";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  PMEX WEEKLY: this week's video. Edit this one file each week.
 *
 *  1. Paste Riyan's Roman Urdu script into the scenes below, line by line (`vo`).
 *     Each line is a beat: the scene's next animation starts when it's spoken.
 *  2. Pick the scene types the script needs (see library.ts for more:
 *     chart, scoreboard, days, levels) and fill in the on-screen text.
 *  3. Record one file per scene: public/vo/<id>.mp3 (intro.mp3, nfp.mp3, …).
 *     The video times itself to the recordings.
 *  Headline markup: *amber accent*, ~red (falling)~, ^green (rising)^
 *  Set `sample: false` once the figures and price data are real.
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

  scenes: [
    // 1 ─ Series opener ────────────────────────────────────────────────────
    {
      id: "intro",
      type: "hook",
      vo: [
        "Hello traders, I hope you are doing well.",
        "I am Riyan Mughal from Floret Capitals.",
        "Or yeh hayn iss week ki market updates.",
      ],
      headline: "This week's\n*market updates*",
      topics: ["US Jobs", "Fed Decision", "CPI", "Gold & Silver"],
      chart: GOLD,
    },

    // 2 ─ Last week: jobs data → dollar ↓ → metals ↑ ──────────────────────
    {
      id: "nfp",
      type: "stat",
      vo: [
        "Pichlay haftay U.S. Nonfarm Payrolls mein 6,000 jobs ka decline record hua,",
        "jis ki wajah se dollar par pressure aya",
        "aur gold samait other metals mein bullish momentum dekhne ko mila.",
      ],
      headline: "US jobs ~shrink~",
      stat: { label: "US Nonfarm Payrolls", value: -6000, unit: "jobs", decimals: 0, direction: "down" },
      impacts: [
        { label: "US Dollar", note: "under pressure", direction: "down", beat: 1 },
        { label: "Gold & metals", note: "bullish momentum", direction: "up", beat: 2 },
      ],
      chart: { ...GOLD, beat: 2 },
      footnote: "U.S. Nonfarm Payrolls, latest release. Gold: PMEX daily settlement, last 20 sessions.",
    },

    // 3 ─ The Fed decision: if / then ─────────────────────────────────────
    {
      id: "fed",
      type: "scenarios",
      vo: [
        "Lekin ab traders ki nazar December 9 ke Federal Reserve Interest Rate Decision par hai.",
        "Agar Fed interest rates mein 25 basis points ka izafa karta hai, toh dollar ko support mil sakti hai,",
        "jabke gold aur silver mein selling pressure dekhne ko mil sakta hai.",
        "Lekin agar Fed market expectations ke opposite decision leta hai, toh metals mein strong rebound bhi aa sakta hai.",
      ],
      headline: "All eyes on\nthe *Fed*",
      event: { month: "DEC", day: "9", title: "Fed interest rate decision" },
      branches: [
        {
          condition: "Fed hikes +25 bps",
          beat: 1,
          outcomes: [
            { label: "US Dollar", note: "support", direction: "up", beat: 1 },
            { label: "Gold & Silver", note: "selling pressure", direction: "down", beat: 2 },
          ],
        },
        {
          condition: "Surprise vs expectations",
          beat: 3,
          outcomes: [{ label: "Metals", note: "strong rebound", direction: "up", beat: 3 }],
        },
      ],
      footnote: "Scenarios are illustrative, not forecasts.",
    },

    // 4 ─ Also on the radar ───────────────────────────────────────────────
    {
      id: "events",
      type: "calendar",
      vo: [
        "Iske baad Fed Chair Kevin Warsh ki press conference",
        "aur December 10 ki U.S. CPI report bhi important hongi,",
        "jo inflation aur future interest rate expectations ke hawalay se further clarity provide karengi.",
      ],
      headline: "Also on\nthe *radar*",
      events: [
        { month: "DEC", day: "9", title: "Fed Chair Warsh press conference", beat: 0 },
        { month: "DEC", day: "10", title: "US CPI (inflation) report", beat: 1 },
      ],
      note: { text: "clarity on inflation & the rate path", beat: 2 },
      footnote: "Event dates as scheduled at time of recording; subject to change.",
    },

    // 5 ─ Overall ─────────────────────────────────────────────────────────
    {
      id: "outlook",
      type: "balance",
      vo: [
        "Overall, yeh hafta dollar aur metals dono ke liye kaafi important rehne wala hai,",
        "kyun ke in releases se markets ko apni next direction mil sakti hai.",
      ],
      headline: "A *big week* for\ndollar & metals",
      left: "US Dollar",
      right: "Gold & Silver",
      note: { text: "next direction?", beat: 1 },
      gauge: { label: "event risk", value: 0.78, beat: 0 },
      footnote: "For information only. Markets can move sharply around major data releases.",
    },

    // 6 ─ Sign-off + follow ───────────────────────────────────────────────
    {
      id: "outro",
      type: "outro",
      vo: [
        "Agar aap bhi aisi hi timely market updates aur important financial insights hasil karna chahtay hain,",
        "toh Floret Capitals ko follow karna na bhoolain.",
      ],
      lines: ["Timely *market updates*.", "Important *financial insights*."],
      cta: "Follow Floret Capitals",
      footnote: "For information only, not investment advice. Futures trading involves substantial risk of loss.",
    },
  ],
};
