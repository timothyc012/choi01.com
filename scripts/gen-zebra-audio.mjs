#!/usr/bin/env node
/* Generates public/zebra/audio/*.mp3 from words.js.
 *
 * Engines:
 *   --engine=edge-tts (default)  Microsoft Edge neural voice de-DE-KatjaNeural
 *   --engine=piper               Local Piper voice de_DE-thorsten-medium
 *                                 (requires tools/piper).
 *
 * Options:
 *   --voice=<name>               edge-tts voice (default de-DE-KatjaNeural)
 *   --force                      regenerate even if the mp3 already exists
 *   --dry                        print what would be generated
 *
 * Filename rule mirrors speakKey() in zebra.js — keep in sync.
 * Usage: node scripts/gen-zebra-audio.mjs [--engine=edge-tts] [--force]
 */
import { execFile } from "node:child_process";
import { statSync } from "node:fs";
import { mkdirSync, existsSync } from "node:fs";
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const args = Object.fromEntries(
  process.argv.slice(2).filter((a) => a.startsWith("--")).map((a) => {
    const [k, v] = a.slice(2).split("=");
    return [k, v ?? true];
  })
);
const ENGINE = args.engine || "edge-tts";
const VOICE = args.voice || "de-DE-KatjaNeural";
const FORCE = !!args.force;
const DRY = !!args.dry;

// Load data (words.js assigns to `window`)
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(readFileSync(join(root, "public/zebra/words.js"), "utf8"), sandbox);
const D = sandbox.window.ZEBRA_DATA;

// Keep this in sync with speakKey() in public/zebra/zebra.js
function speakKey(s) {
  return s
    .toLowerCase()
    .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

const OUT = join(root, "public/zebra/audio");
mkdirSync(OUT, { recursive: true });

// rate = piper length_scale (words) / edge-tts percent
const jobs = [];
const seen = new Set();
function add(text, speak, prefix, slow = 0) {
  const key = prefix + speakKey(text);
  if (seen.has(key)) return;
  seen.add(key);
  jobs.push({ key, speak: speak || text, slow });
}

for (const w of D.words) {
  add(w.w, null, "w_");
  for (const s of w.s) add(s, null, "s_", 1); // syllables slower
}
for (const l of D.letters) {
  add(l.letter, l.sound, "letter_"); // speak the letter name
  add(l.word, null, "w_");
}
for (const s of D.sentences) add(s.t, null, "sent_", 0);

const PIPER = join(root, "tools/piper/piper/piper.exe");
const MODEL = join(root, "tools/piper/de_DE-thorsten-medium.onnx");
const FFMPEG = "ffmpeg";

function genPiper(j, wav, mp3) {
  execFileSync(PIPER, ["--model", MODEL, "--length_scale", j.slow ? "1.25" : "1.15", "-f", wav], {
    input: j.speak + "\n",
    stdio: ["pipe", "ignore", "inherit"],
    cwd: join(root, "tools/piper/piper"),
  });
  execFileSync(FFMPEG, ["-y", "-i", wav, "-codec:a", "libmp3lame", "-b:a", "48k", "-ac", "1", mp3], { stdio: ["ignore", "ignore", "inherit"] });
}

function genEdge(j, _wav, mp3) {
  return new Promise((resolve, reject) => {
    execFile("python", ["-m", "edge_tts", "--voice", VOICE, "--rate=" + (j.slow ? "-10%" : "+0%"), "--text", j.speak, "--write-media", mp3],
      (err) => err ? reject(err) : resolve());
  });
}

// Parallel worker pool for edge-tts; piper stays sequential (local, fast).
const gen = ENGINE === "piper" ? genPiper : genEdge;
const CONCURRENCY = Number(args.jobs) || 8;
const STALE = !!args.stale; // regenerate only files older than words.js
const wordsMtime = statSync(join(root, "public/zebra/words.js")).mtimeMs;
let made = 0, skipped = 0, failed = 0;

function run(j) {
  const wav = join(OUT, j.key + ".wav");
  const mp3 = join(OUT, j.key + ".mp3");
  const upToDate = existsSync(mp3) && !FORCE && !(STALE && statSync(mp3).mtimeMs < wordsMtime);
  if (upToDate) { skipped++; return Promise.resolve(); }
  if (DRY) { console.log("would:", j.key, "→", j.speak); return Promise.resolve(); }
  return new Promise((resolve) => {
    try {
      gen(j, wav, mp3);
      made++;
    } catch (e) {
      failed++;
      console.error("FAILED", j.key, String(e).slice(0, 160));
    }
    resolve();
  });
}

if (ENGINE === "piper") {
  for (const j of jobs) await run(j);
} else {
  let cursor = 0;
  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, jobs.length) }, async () => {
    while (cursor < jobs.length) {
      const j = jobs[cursor++];
      await run(j);
    }
  }));
}
console.log(`done: ${made} made, ${skipped} existed, ${failed} failed, ${jobs.length} total (engine=${ENGINE}, voice=${VOICE})`);
