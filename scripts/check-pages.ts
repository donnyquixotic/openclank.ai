// Checks the pages without building the site: every page has a title and a
// description and no heading above `##`; every link to a page or a heading
// lands on one, from a page and from the site's own pages and components;
// and the sidebar lists exactly the pages that exist, under groups whose
// names differ, in sections that each open on a page of their own.
//
//   node scripts/check-pages.ts

import { readdirSync, readFileSync } from 'node:fs';
import { posix } from 'node:path';
import { fileURLToPath } from 'node:url';
import { sections, sidebar } from '../src/sidebar.ts';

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
for (const [address, page] of pages) {
  if (address !== '/' && !page.draft && !listed.has(address)) {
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

for (const problem of problems) console.error(problem);
console.log(`${pages.size} pages, ${listed.size} in the sidebar, ${problems.length} problems`);
process.exit(problems.length === 0 ? 0 : 1);
