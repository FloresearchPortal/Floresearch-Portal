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

const WPS = 3.1;
const words = (s) => s.trim().split(/\s+/).filter(Boolean).reduce((a, w) => a + (/\d/.test(w) ? 3 : 1), 0);
let total = 0;
let md = `# PMEX Weekly: voiceover script (Roman Urdu)\n\n**${week.weekLabel}** · Voice: ${week.presenter.name}, ${week.presenter.role}\n\n`;
md += `Record one file per scene and save it as \`public/${week.voFolder}/<file>\`. Pause briefly between lines: each line starts the next animation.\n\n`;
week.scenes.forEach((s, i) => {
  const w = s.vo.reduce((a, l) => a + words(l), 0);
  total += w;
  md += `## ${i + 1}. ${s.id} (${s.type}) → \`${s.id}.mp3\`  _(~${Math.round(w / WPS)}s)_\n\n`;
  s.vo.forEach((l, k) => (md += `${k + 1}. ${l}\n`));
  md += `\n`;
});
md += `---\nAbout ${Math.round(total / WPS)} seconds of narration at a brisk pace.\n`;
writeFileSync("VOICEOVER-SCRIPT.md", md);
console.log(`Wrote VOICEOVER-SCRIPT.md (~${Math.round(total / WPS)}s)`);
