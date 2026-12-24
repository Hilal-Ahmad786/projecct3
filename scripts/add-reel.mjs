#!/usr/bin/env node
// Adds an Instagram reel to the site: compresses the rendered mp4 (720x1280 H.264, ~1 MB per 30 s, faststart),
// extracts a webp poster and registers it in content/reels/reels.json. Nothing is loaded until a visitor presses play.
//
//   node scripts/add-reel.mjs <video.mp4> --ig <instagram reel url> --title "Başlık" --services whatsapp-bots[,other] [--id slug] [--poster-at 8] [--featured]
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync, statSync, unlinkSync } from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const src = args[0];
const opt = (k, d) => { const i = args.indexOf('--' + k); return i > -1 ? args[i + 1] : d; };
if (!src || !existsSync(src)) { console.error('Usage: node scripts/add-reel.mjs <video.mp4> --ig <url> --title "..." --services a,b [--id slug] [--poster-at 8]'); process.exit(1); }
const title = opt('title'); const ig = (opt('ig') ?? '').split('?')[0];
if (!title) { console.error('--title is required'); process.exit(1); }
const services = (opt('services', '') || '').split(',').map((s) => s.trim()).filter(Boolean);
const id = opt('id') ?? title.toLowerCase().replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ş/g, 's').replace(/ü/g, 'u').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const at = opt('poster-at', '8');
const root = process.cwd();
const out = path.join(root, 'public/reels'); mkdirSync(out, { recursive: true });
const mp4 = path.join(out, `${id}.mp4`); const poster = path.join(out, `${id}.webp`);

execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', src, '-vf', 'scale=720:1280:flags=lanczos', '-c:v', 'libx264', '-preset', 'slow', '-crf', '27', '-profile:v', 'main', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-c:a', 'aac', '-b:a', '64k', '-ac', '1', '-r', '30', mp4], { stdio: 'inherit' });
const tmpPng = path.join(out, `.${id}.tmp.png`);
execFileSync('ffmpeg', ['-v', 'error', '-y', '-ss', at, '-i', src, '-frames:v', '1', '-vf', 'scale=480:-2:flags=lanczos', tmpPng], { stdio: 'inherit' });
execFileSync('cwebp', ['-quiet', '-q', '80', tmpPng, '-o', poster], { stdio: 'inherit' });
unlinkSync(tmpPng);
const dur = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=nw=1:nk=1', mp4]).toString());

const file = path.join(root, 'content/reels/reels.json');
const list = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : [];
const entry = { id, title, video: `/reels/${id}.mp4`, poster: `/reels/${id}.webp`, instagram: ig, services, duration: Math.round(dur), date: new Date().toISOString().slice(0, 10), featured: args.includes('--featured') };
const next = [entry, ...list.filter((r) => r.id !== id)];
writeFileSync(file, JSON.stringify(next, null, 2) + '\n');
console.log(`ok: ${id}  mp4 ${(statSync(mp4).size / 1024).toFixed(0)} KB  poster ${(statSync(poster).size / 1024).toFixed(0)} KB`);
