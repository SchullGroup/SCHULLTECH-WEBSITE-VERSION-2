#!/usr/bin/env node
/* Reads the real pixel dimensions of every image in public/assets/img and
   writes them to src/data/imgSizes.json.

   The components use this so every <img> ships width/height (no layout
   shift) and full-bleed figures are capped at their source width, so
   nothing is ever stretched past its own resolution.

   Run after adding or replacing an image:  npm run img-sizes */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(ROOT, 'public/assets/img');
const OUT = path.join(ROOT, 'src/data/imgSizes.json');

function readPNG(buf) {
  if (buf.length < 24 || buf.readUInt32BE(0) !== 0x89504e47) return null;
  return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) };
}

function readJPEG(buf) {
  if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) return null;
  let i = 2;
  while (i < buf.length - 9) {
    if (buf[i] !== 0xff) { i++; continue; }
    const m = buf[i + 1];
    // SOF0..SOF15, excluding DHT(c4), JPG(c8), DAC(cc)
    if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) {
      return { h: buf.readUInt16BE(i + 5), w: buf.readUInt16BE(i + 7) };
    }
    i += 2 + buf.readUInt16BE(i + 2);
  }
  return null;
}

function readWEBP(buf) {
  if (buf.length < 30) return null;
  if (buf.toString('ascii', 0, 4) !== 'RIFF' || buf.toString('ascii', 8, 12) !== 'WEBP') return null;
  const fmt = buf.toString('ascii', 12, 16);
  if (fmt === 'VP8X') return { w: (buf.readUIntLE(24, 3) & 0xffffff) + 1, h: (buf.readUIntLE(27, 3) & 0xffffff) + 1 };
  if (fmt === 'VP8 ') return { w: buf.readUInt16LE(26) & 0x3fff, h: buf.readUInt16LE(28) & 0x3fff };
  if (fmt === 'VP8L') {
    const b = buf.readUInt32LE(21);
    return { w: (b & 0x3fff) + 1, h: ((b >> 14) & 0x3fff) + 1 };
  }
  return null;
}

const sizes = {};
for (const file of fs.readdirSync(DIR).sort()) {
  if (!/\.(png|jpe?g|webp)$/i.test(file)) continue;
  const buf = fs.readFileSync(path.join(DIR, file));
  const d = readPNG(buf) || readJPEG(buf) || readWEBP(buf);
  if (d) sizes[`/assets/img/${file}`] = d;
  else console.warn(`img-sizes: could not read ${file}`);
}

fs.writeFileSync(OUT, JSON.stringify(sizes, null, 2) + '\n');
console.log(`img-sizes: wrote ${Object.keys(sizes).length} entries to src/data/imgSizes.json`);
