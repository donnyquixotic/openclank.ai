// Checks the pages without building the site: every page has a title and a
// description and no heading above `##`, every link to a page or a heading
// lands on one, and the sidebar lists exactly the pages that exist.
//
//   node scripts/check-pages.ts

import { readdirSync, readFileSync } from 'node:fs';
import { posix } from 'node:path';
import { sidebar } from '../src/sidebar.ts';

/** What the checks need to know about one page. */
interface Page {
  path: string;
  draft: boolean;
  anchors: Set<string>;
  links: string[];
}

const ROOT = 'src/content/docs';
const problems: string[] = [];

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
for (const file of readdirSync(ROOT, { recursive: true, encoding: 'utf8' }).sort()) {
  const path = file.split('\\').join('/');
  if (!path.endsWith('.md')) continue;
  const name = path.slice(0, -3);
  const address = `/${name}/`.replace(/\/index\/$/, '/').replace(/^\/index\/$/, '/');
  const text = readFileSync(`${ROOT}/${path}`, 'utf8');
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

for (const [address, page] of pages) {
  for (const link of page.links) {
    if (/^[a-z]+:/.test(link)) continue;
    const [target, fragment] = link.split('#');
    if (target.endsWith('.md')) {
      problems.push(`${page.path}: ${link} links to a file, not a page`);
      continue;
    }
    const landing = target.startsWith('/') ? target : `${posix.normalize(address + target)}/`.replace('//', '/');
    const found = pages.get(landing);
    if (!found) {
      problems.push(`${page.path}: ${link} lands on ${landing}, which is no page`);
    } else if (fragment && !found.anchors.has(fragment)) {
      problems.push(`${page.path}: ${link} names no heading on ${landing}`);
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

for (const problem of problems) console.error(problem);
console.log(`${pages.size} pages, ${listed.size} in the sidebar, ${problems.length} problems`);
process.exit(problems.length === 0 ? 0 : 1);
