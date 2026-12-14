// Exports the voiceover script from src/data/week.ts to VOICEOVER-SCRIPT.md
// Usage: npm run script
import { build } from "esbuild";
import { writeFileSync, mkdirSync } from "node:fs";
import { pathToFileURL } from "node:url";
import path from "node:path";

const out = path.resolve("node_modules/.cache/week.mjs");
mkdirSync(path.dirname(out), { recursive: true });
await build({ entryPoints: ["src/data/week.ts"], bundle: true, format: "esm", platform: "node", outfile: out, logLevel: "error" });
const { week } = await import(pathToFileURL(out).href + `?t=${Date.now()}`);

const scenes = [
  ["intro", "Intro"], ["scoreboard", "Scoreboard"], ["metals", "Metals"], ["energy", "Energy"],
  ["indices", "Indices"], ["fx", "Currencies"], ["levels", "Levels to watch"], ["ahead", "Week ahead"], ["outro", "Sign-off"],
];
const words = (s) => s.trim().split(/\s+/).filter(Boolean).length;
let total = 0;
let md = `# PMEX Weekly: voiceover script\n\n**${week.weekLabel}**\n\n`;
md += `Record one file per scene and save it as \`public/${week.voFolder}/<file>\`. Pause briefly between lines: each line triggers the next animation step.\n\n`;
for (const [id, title] of scenes) {
  const lines = week[id].vo;
  const w = lines.reduce((a, l) => a + words(l), 0);
  total += w;
  md += `## ${title} → \`${id}.mp3\`  _(~${Math.round(w / 3)}s)_\n\n`;
  lines.forEach((l, i) => (md += `${i + 1}. ${l}\n`));
  md += `\n`;
}
md += `---\nTotal: ${total} words, about ${Math.round(total / 3)} seconds at a brisk Reels pace (~180 words/min).\n`;
writeFileSync("VOICEOVER-SCRIPT.md", md);
console.log(`Wrote VOICEOVER-SCRIPT.md (${total} words)`);
