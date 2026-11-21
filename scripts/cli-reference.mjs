// Writes the CLI reference page from a built `oclank`: the `--help` of the
// program and of every command under it, word for word.
//
//   node scripts/cli-reference.mjs <path to oclank> <source revision>
//
// It also lists the page in the sidebar the first time it is written.

import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';

const PAGE = 'src/content/docs/docs/cli.md';
const CONFIG = 'astro.config.mjs';
const SIDEBAR_BEFORE = "{ slug: 'docs/configuration' }";
const SIDEBAR_ENTRY = "{ slug: 'docs/cli' }";

const [binary, revision] = process.argv.slice(2);
if (!binary || !revision) {
  console.error('usage: cli-reference.mjs <path to oclank> <source revision>');
  process.exit(2);
}

/** What `oclank <path> --help` prints, without trailing spaces. */
function help(path) {
  const text = execFileSync(binary, [...path, '--help'], {
    encoding: 'utf8',
    env: { ...process.env, NO_COLOR: '1' },
  });
  return text
    .split('\n')
    .map((line) => line.trimEnd())
    .join('\n')
    .trim();
}

/** The commands a help text lists under `Commands:`, clap's own `help` aside. */
function commands(text) {
  const lines = text.split('\n');
  const start = lines.indexOf('Commands:');
  if (start === -1) return [];
  const names = [];
  for (const line of lines.slice(start + 1)) {
    if (line.trim() === '') break;
    const match = /^ {2}([a-z][a-z0-9-]*)\b/.exec(line);
    if (match && match[1] !== 'help') names.push(match[1]);
  }
  return names;
}

/** Every command, depth first, in the order the help lists them. */
function walk(path = []) {
  const text = help(path);
  const here = { path, text };
  return [here, ...commands(text).flatMap((name) => walk([...path, name]))];
}

const version = execFileSync(binary, ['--version'], { encoding: 'utf8' }).trim();
const sections = walk();
if (sections.length < 2) {
  console.error('oclank --help listed no commands; the page was not written');
  process.exit(1);
}

const body = sections
  .map(({ path, text }) => {
    const name = ['oclank', ...path].join(' ');
    return `## ${name}\n\n\`\`\`text\n${text}\n\`\`\``;
  })
  .join('\n\n');

writeFileSync(
  PAGE,
  `---
title: CLI
description: Every oclank command and option, as the program's own help prints them.
---

This page is written from the program itself: each block is what the command prints for \`--help\`. It was last written from \`${version}\`, at revision \`${revision}\` of the source.

${body}
`,
);

const config = readFileSync(CONFIG, 'utf8');
if (!config.includes(SIDEBAR_ENTRY)) {
  if (!config.includes(SIDEBAR_BEFORE)) {
    console.error(`${CONFIG}: no ${SIDEBAR_BEFORE} to list the page before`);
    process.exit(1);
  }
  writeFileSync(CONFIG, config.replace(SIDEBAR_BEFORE, `${SIDEBAR_ENTRY}, ${SIDEBAR_BEFORE}`));
}

console.log(`${PAGE}: ${sections.length} commands from ${version} at ${revision}`);
