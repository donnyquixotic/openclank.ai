// Checks the pages without building the site: every page has a title and a
// description and no heading above `##`; every link to a page or a heading
// lands on one, from a page and from the site's own pages and components;
// the sidebar lists exactly the pages that exist, but for the few it names as
// left out on purpose, under groups whose names differ, in sections that each
// open on a page of their own; and the table
// of setup's choices in Models agrees with the generated one in the catalog.
//
//   node scripts/check-pages.ts

import { readdirSync, readFileSync } from 'node:fs';
import { posix } from 'node:path';
import { fileURLToPath } from 'node:url';
import { sections, sidebar, unlisted } from '../src/sidebar.ts';

/** What the checks need to know about one page. */
interface Page {
  path: string;
  draft: boolean;
  anchors: Set<string>;
  links: string[];
}

// The repository, found from this file, so the script runs from any folder.
const ROOT = fileURLToPath(new URL('..', import.meta.url));
const DOCS = 'src/content/docs';
const problems: string[] = [];

/** Every file under a folder of the repository, by its path within the folder. */
function files(folder: string): string[] {
  return readdirSync(`${ROOT}${folder}`, { recursive: true, encoding: 'utf8' })
    .map((file) => file.split('\\').join('/'))
    .sort();
}

/** A file of the repository, with Unix line endings however it was saved. */
function read(path: string): string {
  return readFileSync(`${ROOT}${path}`, 'utf8').replaceAll('\r\n', '\n');
}

/** A heading's anchor, as the site makes it. */
function anchor(heading: string): string {
  return heading
    .replaceAll('`', '')
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}_\- ]/gu, '')
    .replaceAll(' ', '-');
}

const pages = new Map<string, Page>();
for (const path of files(DOCS)) {
  const name = /^(.*)\.mdx?$/.exec(path)?.[1];
  if (name === undefined) continue;
  const address = `/${name}/`.replace(/\/index\/$/, '/').replace(/^\/index\/$/, '/');
  const text = read(`${DOCS}/${path}`);
  const front = /^---\n(.*?)\n---\n/s.exec(text);
  if (!front) {
    problems.push(`${path}: no front matter`);
    continue;
  }
  for (const key of ['title', 'description']) {
    if (!new RegExp(`^${key}: \\S`, 'm').test(front[1])) {
      problems.push(`${path}: front matter has no ${key}`);
    }
  }
  const prose = text.slice(front[0].length).replace(/^```.*?^```/gms, '');
  if (/^# /m.test(prose)) problems.push(`${path}: a heading above \`##\``);
  pages.set(address === '//' ? '/' : address, {
    path,
    draft: /^draft: true$/m.test(front[1]),
    anchors: new Set([...prose.matchAll(/^#{2,6} (.+)$/gm)].map((m) => anchor(m[1]))),
    links: [...prose.matchAll(/\]\(([^)\s]+)\)/g)].map((m) => m[1]),
  });
}

// What the site serves besides those pages: the pages and files src/pages
// writes at a fixed address, and the files of public/.
const others = new Set(files('public').map((file) => `/${file}`));
for (const file of files('src/pages')) {
  if (file.includes('[')) continue;
  const page = /^(.*)\.astro$/.exec(file)?.[1];
  if (page !== undefined) others.add(page === 'index' ? '/' : `/${page}/`);
  else if (file.endsWith('.ts')) others.add(`/${file.slice(0, -3)}`);
}

/** What is wrong with a link from the page at an address, if anything is. */
function wrong(link: string, from: string): string | undefined {
  const [target, fragment] = link.split('#');
  if (target.endsWith('.md')) return 'links to a file, not a page';
  const landing = target.startsWith('/') ? target : `${posix.normalize(from + target)}/`.replace('//', '/');
  const found = pages.get(landing);
  if (!found) return others.has(landing) ? undefined : `lands on ${landing}, which is no page`;
  // The built site leaves a draft out, so a link to one leads nowhere.
  if (found.draft && landing !== from) return `lands on ${landing}, which is a draft`;
  if (fragment && !found.anchors.has(fragment)) return `names no heading on ${landing}`;
  return undefined;
}

for (const [address, page] of pages) {
  for (const link of page.links) {
    if (/^[a-z]+:/.test(link)) continue;
    const problem = wrong(link, address);
    if (problem) problems.push(`${page.path}: ${link} ${problem}`);
  }
}

// The site's own pages and components link by whole paths: in an `href`, or
// as a quoted address in a list the page is drawn from.
for (const folder of ['src/pages', 'src/components']) {
  for (const file of files(folder)) {
    if (!file.endsWith('.astro')) continue;
    const text = read(`${folder}/${file}`);
    const links = [
      ...text.matchAll(/href="(\/[^"]*)"/g),
      ...text.matchAll(/'(\/(?:[a-z0-9-]+\/)+(?:#[a-z0-9-]+)?)'/g),
    ].map((m) => m[1]);
    for (const link of new Set(links)) {
      const problem = wrong(link, '/');
      if (problem) problems.push(`${folder}/${file}: ${link} ${problem}`);
    }
  }
}

const listed = new Set(sidebar.flatMap((group) => group.items.map((item) => `/${item.slug}/`)));
for (const address of listed) {
  const page = pages.get(address);
  if (!page) problems.push(`sidebar: ${address} is no page`);
  else if (page.draft) problems.push(`sidebar: ${address} is a draft`);
}
// A page left out of the sidebar on purpose is named in the sidebar's
// `unlisted`, so a page in neither place is one that was forgotten.
const apart = new Set(unlisted.map((slug) => `/${slug}/`));
for (const address of apart) {
  const page = pages.get(address);
  if (!page) problems.push(`sidebar: ${address} is unlisted and is no page`);
  else if (page.draft) problems.push(`sidebar: ${address} is unlisted and is a draft`);
  if (listed.has(address)) problems.push(`sidebar: ${address} is both listed and unlisted`);
}
for (const [address, page] of pages) {
  if (address !== '/' && !page.draft && !listed.has(address) && !apart.has(address)) {
    problems.push(`sidebar: ${address} is not listed`);
  }
}

// A page gets its section's sidebar by the names of the section's groups
// (src/routeData.ts), so a name used twice would show both groups.
const labels = new Set<string>();
for (const { label } of sidebar) {
  if (labels.has(label)) problems.push(`sidebar: two groups are named "${label}"`);
  labels.add(label);
}

// A section's link in the header opens its home, which has to be one of its
// own pages for the section to show as the current one there.
for (const section of sections) {
  const own = section.groups.some((group) => group.items.some((item) => item.slug === section.home));
  if (!own) {
    problems.push(`sidebar: the home of ${section.label}, /${section.home}/, is not one of its pages`);
  }
}

// Models lists setup's choices in a table written by hand; the model catalog
// has the same list, written from the product's catalog by
// scripts/model-catalog.py. The two have to agree row for row, so an endpoint
// the product adds or changes cannot leave the hand-written table wrong.
const MODELS = 'docs/models.md';
const CATALOG = 'docs/model-catalog.md';

/** The rows of the first table under a heading of a page, each by its columns' names. */
function table(path: string, heading: string, columns: string[]): Map<string, string>[] | undefined {
  const text = pages.has(`/${path.slice(0, -3)}/`) ? read(`${DOCS}/${path}`) : '';
  const section = text.split(/^(?=## )/m).find((part) => part.startsWith(`## ${heading}\n`));
  // A cell's own `|` is written `\|`, so only a bare one ends a cell.
  const rows = (/^\|.*(?:\n\|.*)*/m.exec(section ?? '')?.[0].split('\n') ?? []).map((row) =>
    row.split(/(?<!\\)\|/).slice(1, -1).map((cell) => cell.trim()),
  );
  if (rows.length < 2) {
    problems.push(`${path}: no table under "## ${heading}", which the check of setup's endpoints reads`);
    return undefined;
  }
  const absent = columns.filter((column) => !rows[0].includes(column));
  if (absent.length > 0) {
    problems.push(`${path}: the table under "## ${heading}" has no column named ${absent.join(', ')}`);
    return undefined;
  }
  if (rows.length < 3) {
    problems.push(`${path}: the table under "## ${heading}" has no rows`);
    return undefined;
  }
  return rows.slice(2).map((row) => new Map(rows[0].map((column, at) => [column, row[at] ?? ''])));
}

const hand = table(MODELS, 'What setup offers', ['Choice', 'Protocol', 'Address', 'Key']);
const generated = table(CATALOG, 'Endpoints', ['Endpoint', 'Protocol', 'Address', 'Key', 'Key variable']);
if (hand && generated) {
  const where = `${MODELS}: the table under "## What setup offers"`;
  // Which of the two to change, for the problems that leave it in doubt.
  const edit = `edit ${MODELS}, which is written by hand; ${CATALOG} is generated`;
  // The two tables differ on purpose in two ways only, and nothing else is
  // set aside before they are compared:
  // - Models numbers each choice as setup does, "3. DeepSeek", and links some
  //   to their pages, "1. [OpenRouter](../openrouter/)". The number has to be
  //   the row's place; the name is what is left without the link.
  // - Models has one Key column where the catalog has two: it shows the
  //   variable where the catalog names one, and otherwise the catalog's Key,
  //   "Optional" or "Required".
  const choices = hand.map((row) => row.get('Choice') ?? '');
  const names = choices.map((choice) => choice.replace(/^\d+\. /, '').replace(/^\[(.*)\]\([^)]*\)$/, '$1'));
  // Only the first, since a row taken out or put in misnumbers all after it.
  const misnumbered = choices.findIndex((choice, at) => !choice.startsWith(`${at + 1}. `));
  if (misnumbered !== -1) {
    problems.push(
      `${where}: row ${misnumbered + 1}, Choice: "${choices[misnumbered]}" does not start with "${misnumbered + 1}. "`,
    );
  }
  const endpoints = generated.map((row) => row.get('Endpoint') ?? '');
  if (names.length !== endpoints.length) {
    problems.push(
      `${where} has ${names.length} rows, and "## Endpoints" in ${CATALOG} has ${endpoints.length}; ${edit}`,
    );
  }
  for (const [at, name] of endpoints.entries()) {
    if (!names.includes(name)) {
      problems.push(`${where} has no row for "${name}", row ${at + 1} in ${CATALOG}; ${edit}`);
    }
  }
  for (const [at, name] of names.entries()) {
    if (!endpoints.includes(name)) {
      problems.push(`${where}: row ${at + 1}, Choice: "${name}" is no endpoint in ${CATALOG}; ${edit}`);
    } else if (names.indexOf(name) !== at) {
      problems.push(`${where}: row ${at + 1}, Choice: "${name}" repeats row ${names.indexOf(name) + 1}; ${edit}`);
    }
  }
  // The order is that of the rows both tables have, so a missing row is
  // reported once and not again as every later row being out of place. A
  // repeated row, reported above, leaves the two lists unequal in length and
  // so with no order to compare.
  const ours = names.filter((name) => endpoints.includes(name));
  const theirs = endpoints.filter((name) => names.includes(name));
  const moved = ours.length === theirs.length ? ours.findIndex((name, at) => name !== theirs[at]) : -1;
  if (moved !== -1) {
    problems.push(
      `${where}: row ${names.indexOf(ours[moved]) + 1}, Choice: "${ours[moved]}" is where ${CATALOG} has "${theirs[moved]}"; the rows are in a different order`,
    );
  }
  for (const [at, name] of names.entries()) {
    const row = generated[endpoints.indexOf(name)];
    if (!row) continue;
    const variable = row.get('Key variable');
    const expected = new Map([
      ['Protocol', row.get('Protocol')],
      ['Address', row.get('Address')],
      ['Key', variable === '–' ? row.get('Key') : variable],
    ]);
    for (const [column, value] of expected) {
      const written = hand[at].get(column);
      if (written !== value) {
        problems.push(
          `${where}: row ${at + 1} (${name}), ${column}: "${written}" is "${value}" in ${CATALOG}`,
        );
      }
    }
  }
}

for (const problem of problems) console.error(problem);
console.log(
  `${pages.size} pages, ${listed.size} in the sidebar, ${apart.size} left out of it on purpose, ${problems.length} problems`,
);
process.exit(problems.length === 0 ? 0 : 1);
