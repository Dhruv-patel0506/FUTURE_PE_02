// Render a reel spec (JSON) to a 1080x1920 H.264 MP4.
// Usage: node render.mjs reels/reel1_real_shades.json out/reel1.mp4 [--still 3.0]
//   --still <seconds>  render a single PNG frame at that time instead of a video (for quick checks)
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
import { spawn, execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const [, , specPath, outPath, ...rest] = process.argv;
if (!specPath || !outPath) { console.error('usage: node render.mjs spec.json out.mp4 [--still SECONDS]'); process.exit(1); }
const spec = JSON.parse(fs.readFileSync(specPath, 'utf8'));
const fps = spec.fps || 30;
const stillAt = rest[0] === '--still' ? parseFloat(rest[1]) : null;
fs.mkdirSync(path.dirname(path.resolve(outPath)), { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
await page.addInitScript((s) => { window.SPEC = s; }, spec);
await page.goto('file://' + path.join(here, 'player.html'));
await page.evaluate(() => window.ready);

if (stillAt !== null) {
  await page.evaluate((t) => window.renderAt(t), stillAt);
  await page.screenshot({ path: outPath, type: 'png' });
  await browser.close();
  console.log('still ->', outPath);
  process.exit(0);
}

const silent = outPath.replace(/\.mp4$/, '.silent.mp4');
const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-',
  '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '16', '-preset', 'medium', '-movflags', '+faststart', silent],
  { stdio: ['pipe', 'inherit', 'inherit'] });
const frames = Math.round(spec.duration * fps);
for (let i = 0; i < frames; i++) {
  await page.evaluate((t) => window.renderAt(t), i / fps);
  const buf = await page.screenshot({ type: 'jpeg', quality: 95 });
  if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
  if (i % 90 === 0) console.log(`frame ${i}/${frames}`);
}
ff.stdin.end();
await new Promise((r) => ff.on('close', r));
await browser.close();

// Subtle audio: a soft whoosh at every scene change (original, synthesised — no licensing issues).
// Add trending/licensed music inside Instagram when posting.
const whoosh = path.join(path.dirname(path.resolve(outPath)), '_whoosh.wav');
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'lavfi', '-i', 'anoisesrc=d=0.6:c=pink:r=44100',
  '-af', 'highpass=f=700,lowpass=f=7000,afade=t=in:d=0.25,afade=t=out:st=0.25:d=0.35,volume=0.22', whoosh]);
const times = spec.scenes.map((s) => s.start).filter((t) => t > 0);
const inputs = ['-i', silent, ...times.flatMap(() => ['-i', whoosh])];
const delays = times.map((t, i) => `[${i + 1}:a]adelay=${Math.max(0, Math.round((t - 0.1) * 1000))}|${Math.max(0, Math.round((t - 0.1) * 1000))}[w${i}]`);
const mix = times.map((_, i) => `[w${i}]`).join('') + `amix=inputs=${times.length}:normalize=0,apad,atrim=0:${spec.duration},afade=t=out:st=${spec.duration - 0.6}:d=0.6[a]`;
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...inputs, '-filter_complex', delays.join(';') + ';' + mix,
  '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-shortest', outPath]);
fs.rmSync(silent); fs.rmSync(whoosh);
console.log('done ->', outPath);
