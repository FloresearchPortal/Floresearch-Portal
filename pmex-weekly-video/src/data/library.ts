import type { Scene } from "./schema";
import { CRUDE, GOLD } from "./instruments";

/**
 * SCENE LIBRARY: ready-made examples of every scene type not used this week.
 * Copy one into `scenes` in week.ts, give it an `id`, and write its `vo` lines.
 * All of them can be previewed in Remotion Studio under "Library".
 */
export const LIBRARY: Scene[] = [
  {
    id: "gold-chart",
    type: "chart",
    ...GOLD,
    vo: ["Pehle gold.", "Poora hafta upar gaya, aur 4,386 par settle hua.", "Support 4,320 par hai, aur asal rukawat 4,400 par.", "Yeh toota, to rasta upar khulta hai."],
    headline: "Gold *knocks*\non $4,400",
    tone: "up",
    levels: [
      { label: "resistance", value: 4400, kind: "resistance" },
      { label: "support", value: 4320, kind: "support" },
    ],
    callout: "testing the ceiling",
    footnote: "PMEX gold daily settlement, last 20 sessions. Levels: Floret Capitals research.",
  },
  {
    id: "crude-chart",
    type: "chart",
    ...CRUDE,
    vo: ["Crude ki kahani bilkul ulat rahi.", "WTI poora hafta phisalta raha, aur 57.40 tak aa gaya.", "58.50 ka support toota, ab yehi resistance hai.", "Agla support 56 dollar par hai."],
    headline: "Crude ~slips~\nthrough support",
    tone: "down",
    levels: [
      { label: "old support → resistance", value: 58.5, kind: "resistance" },
      { label: "next support", value: 56, kind: "support" },
    ],
    callout: "floor gave way",
    footnote: "PMEX WTI crude daily settlement, last 20 sessions. Levels: Floret Capitals research.",
  },
  {
    id: "scoreboard",
    type: "scoreboard",
    vo: [
  "Sab se pehle, scoreboard.",
  "Silver sab se aage, 3 percent se zyada upar, gold aur copper bhi saath.",
  "Energy mein girawat. Crude dhai percent neeche, natural gas 5 percent.",
  "Indices mixed, aur dollar euro ke muqablay mein kamzor."
],
    headline: "The week's *scoreboard*",
    items: [
  {
    "name": "Silver",
    "change": 3.2,
    "beat": 1
  },
  {
    "name": "Gold",
    "change": 1.8,
    "beat": 1
  },
  {
    "name": "Copper",
    "change": 0.9,
    "beat": 1
  },
  {
    "name": "EUR/USD",
    "change": 0.7,
    "beat": 3
  },
  {
    "name": "Nasdaq 100",
    "change": 0.4,
    "beat": 3
  },
  {
    "name": "Dow Jones",
    "change": -0.5,
    "beat": 3
  },
  {
    "name": "Brent",
    "change": -2.2,
    "beat": 2
  },
  {
    "name": "WTI Crude",
    "change": -2.6,
    "beat": 2
  },
  {
    "name": "Natural Gas",
    "change": -5.4,
    "beat": 2
  }
],
    footnote: "Weekly change in PMEX settlement prices, Dec 4 – Dec 11, 2026.",
  },
  {
    id: "nasdaq-days",
    type: "days",
    vo: [
  "Ab Nasdaq 100 futures.",
  "Monday upar, Tuesday neeche, Wednesday zabardast, phir do kamzor din.",
  "Hafte mein takreeban 0.4 percent upar."
],
    headline: "Five days of the\n*Nasdaq*",
    contract: "NASDAQ 100 FUTURES",
    days: [
  {
    "label": "Mon 7",
    "change": 0.6
  },
  {
    "label": "Tue 8",
    "change": -0.9
  },
  {
    "label": "Wed 9",
    "change": 1.2
  },
  {
    "label": "Thu 10",
    "change": -0.3
  },
  {
    "label": "Fri 11",
    "change": -0.2
  }
],
    weekChange: 0.4,
    closeText: "settled at 25,880",
    footnote: "PMEX Nasdaq 100 daily settlement, Dec 7 – 11, 2026.",
  },
  {
    id: "levels",
    type: "levels",
    vo: [
  "Aglay hafte ke ahem levels.",
  "Gold: support 4,320, resistance 4,400.",
  "Crude: rukawat 58.50, support 56.",
  "Nasdaq: 25,600 se upar, bias positive.",
  "EUR/USD: 1.1760 par nazar rakhein."
],
    headline: "Levels to *watch*",
    items: [
  {
    "contract": "Gold",
    "last": 4386.4,
    "s2": 4250,
    "s1": 4320,
    "r1": 4400,
    "r2": 4480,
    "decimals": 0,
    "bias": "bullish"
  },
  {
    "contract": "WTI Crude",
    "last": 57.4,
    "s2": 55.2,
    "s1": 56,
    "r1": 58.5,
    "r2": 60,
    "decimals": 2,
    "bias": "bearish"
  },
  {
    "contract": "Nasdaq 100",
    "last": 25880,
    "s2": 25200,
    "s1": 25600,
    "r1": 26150,
    "r2": 26500,
    "decimals": 0,
    "bias": "bullish"
  },
  {
    "contract": "EUR/USD",
    "last": 1.1712,
    "s2": 1.158,
    "s1": 1.164,
    "r1": 1.176,
    "r2": 1.182,
    "decimals": 4,
    "bias": "neutral"
  }
],
    footnote: "S = support, R = resistance. Floret Capitals technical levels for Dec 14 – 18, 2026.",
  },
];
