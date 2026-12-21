// Draws the social card, the picture a link to the site shows where it is
// shared: the wordmark on the dark theme's background, with the site's one
// line under it. Run it again when either changes, and commit the picture.
//
//   node scripts/social-card.ts

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { card, description } from '../src/site.ts';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const PICTURE = `${ROOT}public${card.path}`;

// The dark theme's page and its secondary text, from src/styles/theme.css.
const BACKGROUND = '#0a0a0a';
const TEXT = '#c2c2c2';

// The wordmark as the README shows it on a dark page: its letters are already
// the dark theme's white.
const wordmark = readFileSync(`${ROOT}.github/assets/wordmark-dark.svg`, 'utf8');
const paths = /<g[^>]*>.*<\/g>/s.exec(wordmark)?.[0];
const drawn = Number(/viewBox="0 0 ([\d.]+) /.exec(wordmark)?.[1]);
if (!paths || !drawn) {
  console.error('social-card: the wordmark has no drawing; the picture was not written');
  process.exit(1);
}

// The drawing is of the letters at 100px, and the card has them at 150px, in
// the middle of its width. The line under it is set in whichever sans-serif
// this machine has, since a picture can't ask the reader for theirs.
const scale = 1.5;
const left = (card.width - drawn * scale) / 2;
const escaped = description.replace(/[&<>]/g, (c) => `&#${c.charCodeAt(0)};`);
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${card.width}" height="${card.height}">
  <rect width="100%" height="100%" fill="${BACKGROUND}"/>
  <g transform="translate(${left} 190) scale(${scale})">${paths}</g>
  <text x="${card.width / 2}" y="440" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="30" fill="${TEXT}">${escaped}</text>
</svg>`;

await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(PICTURE);
console.log(`${PICTURE}: ${card.width} by ${card.height}`);
