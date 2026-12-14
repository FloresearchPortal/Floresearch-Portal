# PMEX Weekly: animated technical review (9:16 Reels)

A faceless explainer video with a **Roman Urdu voiceover** and English on-screen text, for the weekly PMEX technical review, in a hand-drawn
"sketch-note" style with Floret Capitals branding (Rubik/Karla, Floret gold, amber and charcoal, from floretcapitals.com).
Built with [Remotion](https://remotion.dev) and rough.js.

**Output:** 1080×1920, 60 fps MP4 (set `FPS` in `src/theme.ts` to 30 for faster renders), about 90 seconds, fast-paced. The bottom ~400 px is kept clear for the Reels/Shorts UI.

## Scenes

| # | Scene | What it shows |
|---|-------|---------------|
| 1 | Hook | Series opener: title, live gold chart, "Voice of" presenter card |
| 2 | Scoreboard | Weekly % change across PMEX contracts (bars) |
| 3 | Metals | Gold candlestick chart (MA, live price tag) + support / resistance |
| 4 | Energy | Crude candlestick chart (MA, live price tag) + support / resistance |
| 5 | Indices | Five daily boxes + weekly total |
| 6 | Currencies | Dollar vs metals see-saw + FX pair cards |
| 7 | Levels to watch | S2 / S1 / R1 / R2 ladders, last price, bias |
| 8 | Week ahead | Event calendar, volatility gauge, key question |
| 9 | Sign-off | Summary lines, Floret Capitals logo, disclaimer |

## Hook variations

The series uses **`headline`** (title card) so every upload opens the same way. The other two stay available via `intro.variant` in `src/data/week.ts`. Each has its own voiceover lines.
Preview all three in Studio under **Hooks**.

| Variant | Opens with | Voiceover file |
|---|---|---|
| `headline` | Title card "The week on PMEX, in 90 seconds" + candlestick sketch | `intro-headline.mp3` |
| `numbers` | Best vs worst mover, numbers counting up/down | `intro-numbers.mp3` |
| `question` | "Can gold break $4,400?": price line climbing to the ceiling | `intro-question.mp3` |

## Presenter

`presenter` in `src/data/week.ts` (currently **Riyan Mughal, Research Analyst, Floret Capitals**) appears on the
hook's "Voice of" card, as a byline on every scene, and in the sign-off.

## Weekly workflow

1. **Edit `src/data/week.ts`**. This one file holds the script and all the numbers.
   - `vo`: the Roman Urdu voiceover for each scene, one line per beat. Write prices as digits (e.g. `4,386`) and the narrator reads them naturally. Each line triggers the next animation step.
   - Headline markup: `*amber accent*`, `~red (falling)~`, `^green (rising)^`.
   - Chart scenes take daily bars as `[open, high, low, close]` (last 20 sessions).
   - Set `sample: false` once the figures are real (this removes the red "sample figures" note).
2. **Export the voiceover script** for the voice artist or TTS tool:
   ```bash
   npm run script        # writes VOICEOVER-SCRIPT.md
   ```
3. **Record one file per scene** into `public/vo/`: `intro-<variant>.mp3`, `scoreboard.mp3`, `metals.mp3`, `energy.mp3`,
   `indices.mp3`, `fx.mp3`, `levels.mp3`, `ahead.mp3`, `outro.mp3`.
   Each scene stretches to its recording, and each line's animation lands where the line falls in it.
   Without recordings, timing is estimated from word count (~180 words/min). `SPEED` in `src/lib/anim.ts` sets how snappy the animations are.
4. *(Optional)* add a music bed: put e.g. `music.mp3` in `public/` and set `musicFile: "music.mp3"`.
5. **Preview and render:**
   ```bash
   npm run dev           # Remotion Studio (preview, scrub, edit props)
   npm run render        # → out/pmex-weekly.mp4
   ```

## Project layout

```
src/data/week.ts      ← this week's script + figures (edit weekly)
src/data/schema.ts    data shape (validated in Studio)
src/scenes/*.tsx      one component per scene
src/lib/rough.tsx     hand-drawn shapes with "pen drawing" reveal
src/lib/timing.ts     voiceover-driven timing
src/theme.ts          Floret Capitals colours + fonts
public/fonts, public/brand   bundled fonts + Floret icon
```
