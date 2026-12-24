// Draws the social card, the picture a link to the site shows where it is
// shared: the wordmark alone, in the middle of the dark theme's background.
// Run it again when the wordmark changes, and commit the picture.
//
//   node scripts/social-card.ts

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { card } from '../src/site.ts';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const PICTURE = `${ROOT}public${card.path}`;

// The dark theme's page, from src/styles/theme.css.
const BACKGROUND = '#0a0a0a';

// The wordmark as the README shows it on a dark page: its letters are already
// the dark theme's white.
const wordmark = readFileSync(`${ROOT}.github/assets/wordmark-dark.svg`, 'utf8');
const paths = /<g[^>]*>.*<\/g>/s.exec(wordmark)?.[0];
const box = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(wordmark);
const width = Number(box?.[1]);
const height = Number(box?.[2]);
if (!paths || !width || !height) {
  console.error('social-card: the wordmark has no drawing; the picture was not written');
  process.exit(1);
}

// The drawing is of the letters at 100px, and the card has them at 150px, in
// the middle of its width and of its height.
const scale = 1.5;
const left = (card.width - width * scale) / 2;
const top = (card.height - height * scale) / 2;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${card.width}" height="${card.height}">
  <rect width="100%" height="100%" fill="${BACKGROUND}"/>
  <g transform="translate(${left} ${top}) scale(${scale})">${paths}</g>
</svg>`;

await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(PICTURE);
console.log(`${PICTURE}: ${card.width} by ${card.height}`);
