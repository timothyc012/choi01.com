#!/usr/bin/env node
/* Generate contextual Zebra audio with Edge TTS (default) or local Piper. */
import { execFile, execFileSync } from "node:child_process";
import { promisify } from "node:util";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, renameSync, writeFileSync, unlinkSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const execFileAsync = promisify(execFile);
const root = dirname(dirname(fileURLToPath(import.meta.url)));
const args = Object.fromEntries(process.argv.slice(2).filter((arg) => arg.startsWith("--")).map((arg) => {
  const [key, value] = arg.slice(2).split("=");
  return [key, value ?? true];
}));
const engine = args.engine || "edge-tts";
const voice = args.voice || "de-DE-KatjaNeural";
const force = Boolean(args.force);
const dry = Boolean(args.dry);
if (!new Set(["edge-tts", "piper"]).has(engine)) throw new Error(`Unknown audio engine: ${engine}`);
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(readFileSync(join(root, "public/zebra/learning.js"), "utf8"), sandbox);
vm.runInContext(readFileSync(join(root, "public/zebra/words.js"), "utf8"), sandbox);
const data = sandbox.window.ZEBRA_DATA;
const canonicalAudioKey = sandbox.window.ZEBRA_LEARNING?.audioKey;
if (!data || !canonicalAudioKey) throw new Error("Zebra data or learning audio key is unavailable");
const jobs = new Map();
function add(text, prefix, slow = false) {
  if (!text) return;
  const key = canonicalAudioKey(text, prefix);
  if (!jobs.has(key)) jobs.set(key, { key, text, slow });
}
for (const word of data.words || []) {
  add(word.w, "w_");
  for (const syllable of word.s || []) add(syllable, "s_", true);
}
for (const letter of data.letters || []) {
  if (letter.name && letter.id) {
    const key = canonicalAudioKey(letter.id, "letter_");
    if (!jobs.has(key)) jobs.set(key, { key, text: letter.name, slow: false });
  }
  add(letter.word, "w_");
  for (const alternative of letter.alternatives || []) add(alternative.word, "w_");
}
for (const sentence of data.sentences || []) add(sentence.t, "sent_");

const output = join(root, "public/zebra/audio");
const manifestPath = join(output, ".manifest.json");
let manifest = {};
if (existsSync(manifestPath)) {
  try { manifest = JSON.parse(readFileSync(manifestPath, "utf8")); } catch { manifest = {}; }
}
const jobsList = [...jobs.values()];
const concurrency = Math.max(1, Math.min(32, Number(args.jobs) || 8));
const desired = new Map(jobsList.map((job) => [job.key, createHash("sha256").update(JSON.stringify({ text: job.text, voice: engine === "edge-tts" ? voice : "de_DE-thorsten-medium", engine, rate: engine === "edge-tts" ? (job.slow ? "-10%" : "+0%") : (job.slow ? "1.25" : "1.15") })).digest("hex")]));
let made = 0;
let skipped = 0;
let failed = 0;
if (!dry) mkdirSync(output, { recursive: true });

async function generate(job, destination) {
  if (engine === "edge-tts") {
    await execFileAsync("python", ["-m", "edge_tts", "--voice", voice, `--rate=${job.slow ? "-10%" : "+0%"}`, "--text", job.text, "--write-media", destination]);
    return;
  }
  const wav = destination.replace(/\.mp3$/, ".wav");
  try {
    execFileSync(join(root, "tools/piper/piper/piper.exe"), ["--model", join(root, "tools/piper/de_DE-thorsten-medium.onnx"), "--length_scale", job.slow ? "1.25" : "1.15", "-f", wav], { input: `${job.text}\n`, stdio: ["pipe", "ignore", "inherit"], cwd: join(root, "tools/piper/piper") });
    execFileSync("ffmpeg", ["-y", "-i", wav, "-codec:a", "libmp3lame", "-b:a", "48k", "-ac", "1", destination], { stdio: ["ignore", "ignore", "inherit"] });
  } finally {
    if (existsSync(wav)) unlinkSync(wav);
  }
}

async function run(job) {
  const target = join(output, `${job.key}.mp3`);
  const digest = desired.get(job.key);
  if (existsSync(target) && !force && manifest[job.key] === digest) { skipped++; return; }
  if (dry) { console.log("would:", job.key, "→", job.text); return; }
  const temporary = join(output, `.${job.key}.${process.pid}.${Math.random().toString(36).slice(2)}.tmp.mp3`);
  try {
    await generate(job, temporary);
    renameSync(temporary, target);
    manifest[job.key] = digest;
    made++;
  } catch (error) {
    failed++;
    console.error("FAILED", job.key, String(error).slice(0, 240));
  } finally {
    if (existsSync(temporary)) unlinkSync(temporary);
  }
}

let cursor = 0;
await Promise.all(Array.from({ length: Math.min(concurrency, jobsList.length) }, async () => {
  while (cursor < jobsList.length) await run(jobsList[cursor++]);
}));
if (!dry && failed === 0) {
  const active = new Set(jobs.keys());
  for (const name of readdirSync(output)) {
    if (/^(?:w_|s_|sent_|letter_).+\.mp3$/.test(name) && !active.has(name.slice(0, -4))) unlinkSync(join(output, name));
  }
  manifest = Object.fromEntries(desired);
  const temporaryManifest = `${manifestPath}.${process.pid}.tmp`;
  writeFileSync(temporaryManifest, `${JSON.stringify(manifest, null, 2)}\n`);
  renameSync(temporaryManifest, manifestPath);
}
console.log(`done: ${made} made, ${skipped} unchanged, ${failed} failed, ${jobsList.length} total (engine=${engine}, voice=${voice})`);
if (failed) process.exitCode = 1;
