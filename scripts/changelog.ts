// Writes the changelog page from the source repository's published releases:
// each release's notes under its tag, newest first.
//
//   gh api repos/donnyquixotic/openclank/releases --paginate --slurp > releases.json
//   node scripts/changelog.ts releases.json
//
// While nothing is released the page is left as it is.

import { readFileSync, writeFileSync } from 'node:fs';

const PAGE = new URL('../src/content/docs/changelog.md', import.meta.url);

/** What this page needs of a release, as GitHub's API gives it. */
interface Release {
  tag_name: string;
  body: string | null;
  draft: boolean;
  prerelease: boolean;
  published_at: string | null;
}

const [file] = process.argv.slice(2);
if (!file) {
  console.error('usage: changelog.ts <releases.json>');
  process.exit(2);
}

// `--slurp` gives one array per page of results; a single array is taken too.
const releases = (JSON.parse(readFileSync(file, 'utf8')) as (Release | Release[])[])
  .flat()
  .filter((release) => !release.draft && !release.prerelease && release.published_at)
  .sort((a, b) => (a.published_at! < b.published_at! ? 1 : -1));

if (releases.length === 0) {
  console.log('changelog: no published release; the page was left as it is');
  process.exit(0);
}

/**
 * A release's notes as a section of the page: its headings sit a level down,
 * under the release's own, and a line in a code block is left alone.
 */
function section(release: Release): string {
  let fenced = false;
  const notes = (release.body ?? '')
    .replace(/\r\n/g, '\n')
    .trim()
    .split('\n')
    .map((line) => {
      if (/^(```|~~~)/.test(line)) fenced = !fenced;
      return !fenced && /^#{1,4} /.test(line) ? `#${line.startsWith('# ') ? '#' : ''}${line}` : line;
    })
    .join('\n');
  const date = release.published_at!.slice(0, 10);
  return `## ${release.tag_name}\n\nReleased ${date}.\n\n${notes}`;
}

writeFileSync(
  PAGE,
  `---
title: Changelog
description: What changed in each OpenClank release.
---

This page is written from the notes of each [release](https://github.com/donnyquixotic/openclank/releases), newest first.

${releases.map(section).join('\n\n')}
`,
);

console.log(`changelog: ${releases.length} releases, newest ${releases[0].tag_name}`);
