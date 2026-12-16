# PMEX Weekly: market update video (9:16 Reels)

A faceless explainer video for Floret Capitals' weekly PMEX market update: **Roman Urdu voiceover**
by the presenter, English on-screen text, a hand-drawn sketch-note style with trading-style charts,
and Floret Capitals branding (Rubik/Karla, Floret gold, amber and charcoal, from floretcapitals.com).
Built with [Remotion](https://remotion.dev).

**Output:** 1080×1920, 60 fps MP4, ~90 seconds. The bottom ~400 px is kept clear for the Reels/Shorts UI.
(Set `FPS` in `src/theme.ts` to 30 for faster renders.)

## How it works

The video is a **list of scenes** in `src/data/week.ts`, in the order of the script. Each scene has:

- `id`: names its voiceover file, `public/vo/<id>.mp3`
- `type`: which layout from the scene library it uses
- `vo`: its lines of the Roman Urdu script. Each line is a **beat**: the scene's next animation
  starts when that line is spoken. Fields with a `beat` number appear on that line.

Each scene stretches to its recording, so the animations land on the narration.
Without recordings, timing is estimated from the script.

## Scene library

| type | Use it for | Example |
|---|---|---|
| `hook` | Series opener: title, live gold chart, "Voice of" presenter card, topic chips | every week |
| `stat` | A data release and its knock-on effects (big number + impact cards + optional chart) | NFP −6,000 jobs → dollar ↓, metals ↑ |
| `scenarios` | Upcoming event with "if X → then Y" branches | Fed decision: hike vs surprise |
| `calendar` | Event dates + a takeaway note (optional gauge) | Fed presser, CPI |
| `balance` | Two sides in the balance, rocking: "which way next?" (optional gauge) | dollar vs metals |
| `chart` | Candlestick chart with MA, live price tag, support/resistance | gold, crude |
| `scoreboard` | Weekly % change bars across contracts | |
| `days` | Five daily boxes + weekly total | Nasdaq week |
| `levels` | S2 / S1 / R1 / R2 ladders with bias | next week's levels |
| `outro` | Summary lines, "Follow Floret Capitals" call to action, logo, presenter credit, disclaimer | every week |

Ready-made examples of the types not used this week are in `src/data/library.ts`. Preview them in
Studio under **Library**, and copy one into `week.ts` when a script needs it.

## Weekly workflow

1. **Edit `src/data/week.ts`**: paste the week's script into the scenes, one line per `vo` entry,
   and fill in the on-screen text. Add, remove or reorder scenes to match the script.
   - Headline markup: `*amber accent*`, `~red (falling)~`, `^green (rising)^`
   - Chart prices live in `src/data/instruments.ts` as daily `[open, high, low, close]` bars.
   - Set `sample: false` once the figures and prices are real (removes the red "sample" note).
2. **Export the script** for the presenter: `npm run script` writes `VOICEOVER-SCRIPT.md`.
3. **Record one file per scene** into `public/vo/`, named by scene id (`intro.mp3`, `nfp.mp3`, …).
4. *(Optional)* music bed: put `music.mp3` in `public/` and set `musicFile: "music.mp3"`.
5. **Preview and render:**
   ```bash
   npm run dev           # Remotion Studio
   npm run render        # → out/pmex-weekly.mp4
   ```

## Presenter

`presenter` in `week.ts` (**Riyan Mughal, Research Analyst, Floret Capitals**) appears on the hook's
"Voice of" card, as a byline on every scene, and in the sign-off.

## Project layout

```
src/data/week.ts          ← this week's scenes + script (edit weekly)
src/data/instruments.ts   chart price data (OHLC)
src/data/library.ts       example scenes of every other type
src/data/schema.ts        scene types (validated in Studio)
src/scenes/*.tsx          one component per scene type
src/lib/TradingChart.tsx  candlestick chart
src/lib/widgets.tsx       impact cards, date cards, gauge, seesaw
src/lib/timing.ts         voiceover-driven timing
src/theme.ts              Floret Capitals colours + fonts, frame rate
```
