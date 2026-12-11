#!/usr/bin/env node
/* Generates public/zebra/audio/*.mp3 from words.js via Piper TTS (German).
 * Filename rule mirrors speakKey() in zebra.js — keep in sync.
 * Usage: node scripts/gen-zebra-audio.mjs [--dry]
 */
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import { mkdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const dry = process.argv.includes("--dry");
// Load data (words.js assigns to `window`)
import { readFileSync } from "node:fs";
import vm from "node:vm";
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

// Collect {text, speak, file, rate}
const jobs = [];
const seen = new Set();
function add(text, speak, prefix, rate = "1.15") {
  const key = prefix + speakKey(text);
  if (seen.has(key)) return;
  seen.add(key);
  jobs.push({ key, speak: speak || text, rate });
}

for (const w of D.words) {
  add(w.w, null, "w_");
  for (const s of w.s) add(s, null, "s_", "1.25"); // syllables slower
}
for (const l of D.letters) {
  add(l.letter, l.sound, "letter_"); // speak the letter name
  add(l.word, null, "w_");
}
for (const s of D.sentences) add(s.t, null, "sent_", "1.1");

const PIPER = join(root, "tools/piper/piper/piper.exe");
const MODEL = join(root, "tools/piper/de_DE-thorsten-medium.onnx");
const FFMPEG = "ffmpeg";

let made = 0, skipped = 0;
for (const j of jobs) {
  const wav = join(OUT, j.key + ".wav");
  const mp3 = join(OUT, j.key + ".mp3");
  if (existsSync(mp3)) { skipped++; continue; }
  if (dry) { console.log("would:", j.key, "→", j.speak); continue; }
  execFileSync(PIPER, ["--model", MODEL, "--length_scale", j.rate, "-f", wav], {
    input: j.speak + "\n",
    stdio: ["pipe", "ignore", "inherit"],
    cwd: join(root, "tools/piper/piper"),
  });
  execFileSync(FFMPEG, ["-y", "-i", wav, "-codec:a", "libmp3lame", "-b:a", "48k", "-ac", "1", mp3], { stdio: ["ignore", "ignore", "inherit"] });
  made++;
}
console.log(`done: ${made} made, ${skipped} existed, ${jobs.length} total`);
