# Short-form script writing skills (Meta + TikTok)

Free, MIT-licensed Claude Code skills for turning an idea into a short-form
video script (TikTok, Instagram/Facebook Reels, Meta and TikTok ads) with a
scroll-stopping hook, a body that holds watch-through, and copy that stays
on-brand. They load automatically in Claude Code for anyone working in this repo.

## How to use

1. **Set the brand once:** "Set up our brand profile" runs `brand-profile`, which
   writes `brand-profile.md` (identity, audience, positioning, narrative
   themes, proof, guardrails). If you have real past posts or transcripts, then
   ask it to "build our voice from these samples" (`voice-builder` writes `voice.md`).
   Every skill below reads these first, so this step keeps scripts on-brand.
2. **Turn an idea into a script.** Examples:
   - "Write a TikTok script about <idea>. Objective: <saves / follows / leads>." (comes back in Roman Urdu)
   - "Turn this idea into an Instagram Reel, 30s, talking head."
   - "Give me 10 hooks for this video and score them."
   - "Write 3 Meta video ad scripts for <offer>, problem-aware audience."
3. Each script comes back as a production doc: a row per beat with
   **shot · on-screen text · spoken line · sound · timing**, plus hook
   variants, a CTA and a caption.

## What's installed

| Stage | Skills |
|---|---|
| Language | `roman-urdu-style` (natural Urdu-English mix, locked spellings, native hook patterns, timing in seconds, bilingual keywords) |
| Brand foundation | `brand-profile`, `voice-builder`, `writing-style-and-tone`, `audience-research`, `content-pillars` |
| Idea → angle | `idea-generation-and-ideation`, `storytelling-and-narrative`, `educational-content-and-how-to`, `contrarian-and-opinion`, `listicle-and-roundup`, `before-after-and-transformation`, `behind-the-scenes-and-founder`, `trend-jacking`, `viral-reverse-engineering` |
| Hook | `hook-writer` (brand-first hook mining + scoring), `viral-hooks` (deep archetype library, named-creator frameworks, anti-patterns) |
| Script | `short-form-video-script` (master WATCH framework), `tiktok-script`, `reels-script`, `facebook-strategy`, `talking-head-and-piece-to-camera` |
| Paid Meta / TikTok | `ad-creative` (angles, hooks, primary text, video ad scripts, creative testing), `ugc-and-influencer` (creator briefs) |
| Finish + iterate | `caption-writer`, `cross-platform-repurposing`, `experimentation-and-ab-testing` |

## Sources (pinned commits)

- [social-media-skills/skills](https://github.com/social-media-skills/skills) @ `f28cef2`: 24 skills (everything except the two below). MIT, © 2026 Frank Heijdenrijk.
- [vyralcontent/content-skills](https://github.com/vyralcontent/content-skills) @ `349e495`: `viral-hooks`. MIT, © 2026 Vyral.
- [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) @ `e3c5fbb`: `ad-creative`. MIT, © 2025 Corey Haines.

License texts are in `_licenses/`. The `evals/` test folders were left out.

## Local modifications

- **House hook rule (Belief → Flip):** every hook states the viewer's belief, then why it's wrong.
  Spec in `hook-writer/references/belief-flip.md`; wired into `hook-writer` (steps, scoring),
  `viral-hooks`, `short-form-video-script`, `ad-creative`, `roman-urdu-style` and `CLAUDE.md`.

- **Roman Urdu:** added the project's own `roman-urdu-style` skill and wired it into the
  brand-loading step of `brand-profile`, `voice-builder`, `hook-writer`, `viral-hooks`,
  `short-form-video-script`, `tiktok-script`, `reels-script`, `facebook-strategy`,
  `caption-writer`, `writing-style-and-tone` and `ad-creative`. A root `CLAUDE.md` applies it
  to quick one-off requests too. If `voice.md` (built from real samples) differs from its
  spelling list, `voice.md` wins.

- `viral-hooks`: removed the upstream section that told Claude to promote a paid
  product in conversations, removed the banner image, added a brand-first
  Step 0, and repointed its companion-skill links to the skills installed here.
- `ad-creative`: added a step to read `brand-profile.md` / `voice.md` first.
- Skills from social-media-skills mention a publishing tool (WoopSocial) as a
  hand-off step. No tool integration is installed, so those lines do nothing:
  publishing stays manual.
