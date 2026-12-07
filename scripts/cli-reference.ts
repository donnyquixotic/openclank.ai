// Writes the CLI reference page from a built `openclank`: the `--help` of the
// program and of every command under it, word for word.
//
//   node scripts/cli-reference.ts <path to openclank> <source revision>

import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const PAGE = 'src/content/docs/docs/cli.md';
// The repository, found from this file, so the script runs from any folder.
const ROOT = fileURLToPath(new URL('..', import.meta.url));

const [binary, revision] = process.argv.slice(2);
if (!binary || !revision) {
  console.error('usage: cli-reference.ts <path to openclank> <source revision>');
  process.exit(2);
}

/** What `openclank <path> --help` prints, without trailing spaces. */
function help(path: string[]): string {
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
function commands(text: string): string[] {
  const lines = text.split('\n');
  const start = lines.indexOf('Commands:');
  if (start === -1) return [];
  const names: string[] = [];
  for (const line of lines.slice(start + 1)) {
    if (line.trim() === '') break;
    const match = /^ {2}([a-z][a-z0-9-]*)\b/.exec(line);
    if (match && match[1] !== 'help') names.push(match[1]);
  }
  return names;
}

/** One command: the words that name it and what its help prints. */
interface Section {
  path: string[];
  text: string;
}

/** Every command, depth first, in the order the help lists them. */
function walk(path: string[] = []): Section[] {
  const text = help(path);
  const here = { path, text };
  return [here, ...commands(text).flatMap((name) => walk([...path, name]))];
}

const version = execFileSync(binary, ['--version'], { encoding: 'utf8' }).trim();
const sections = walk();
if (sections.length < 2) {
  console.error('openclank --help listed no commands; the page was not written');
  process.exit(1);
}

// The commands are read out of the help's layout. If a later clap lays it out
// another way, they would silently go missing: a page with fewer commands
// than the one it replaces is written only when asked for.
const page = `${ROOT}${PAGE}`;
const before = existsSync(page) ? (readFileSync(page, 'utf8').match(/^## openclank\b/gm) ?? []).length : 0;
if (sections.length < before && !process.env.ALLOW_FEWER_COMMANDS) {
  console.error(
    `openclank --help listed ${sections.length} commands and the page has ${before}; ` +
      'set ALLOW_FEWER_COMMANDS=1 if commands were removed',
  );
  process.exit(1);
}

const body = sections
  .map(({ path, text }) => {
    const name = ['openclank', ...path].join(' ');
    return `## ${name}\n\n\`\`\`text\n${text}\n\`\`\``;
  })
  .join('\n\n');

writeFileSync(
  `${ROOT}${PAGE}`,
  `---
title: CLI
description: Every OpenClank command and option, as the program's own help prints them.
---

This page is written from the program itself: each block is what the command prints for \`--help\`. It was last written from \`${version}\`, at revision \`${revision}\` of the source.

${body}
`,
);

console.log(`${PAGE}: ${sections.length} commands from ${version} at ${revision}`);
