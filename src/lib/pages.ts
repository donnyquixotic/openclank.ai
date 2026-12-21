// The documentation pages as plain Markdown, for llms.txt and for the `.md`
// copy of each page.

import { getCollection, type CollectionEntry } from 'astro:content';
import { sidebar } from '../sidebar.ts';
import { site } from '../site.ts';

type Page = CollectionEntry<'docs'>;

const PREFIX = 'docs';

/** A page's slug from its id: a folder's `index` page has the folder's own slug. */
function slugOf(page: Page): string {
  return page.id.replace(/\/index$/, '');
}

/**
 * The name under /docs/ of the page with a slug: `install`, or `index` for
 * the overview. A page outside the documentation, such as the changelog, has
 * none.
 */
function nameOfSlug(slug: string): string | undefined {
  if (slug === PREFIX) return 'index';
  return slug.startsWith(`${PREFIX}/`) ? slug.slice(PREFIX.length + 1) : undefined;
}

/** A page's name under /docs/: `install`, or `index` for the overview. */
export function nameOf(page: Page): string {
  return nameOfSlug(slugOf(page)) ?? 'index';
}

/**
 * The address of the Markdown copy of the page at an address: the page at
 * `/docs/install/` has its copy at `/docs/install.md`. A page outside the
 * documentation has none.
 */
export function copyOf(pathname: string): string | undefined {
  const name = nameOfSlug(pathname.replace(/^\/+|\/+$/g, ''));
  return name === undefined ? undefined : `/${PREFIX}/${name}.md`;
}

/** The published documentation pages, by the slug the sidebar lists them under. */
export async function pagesBySlug(): Promise<Map<string, Page>> {
  const pages = await getCollection(
    'docs',
    (page) => !page.data.draft && nameOfSlug(slugOf(page)) !== undefined,
  );
  return new Map(pages.map((page) => [slugOf(page), page]));
}

/** The sidebar's groups with their documentation pages, in order. */
export async function groups(): Promise<{ label: string; pages: Page[] }[]> {
  const bySlug = await pagesBySlug();
  return sidebar
    .map((group) => ({
      label: group.label,
      pages: group.items.flatMap((item) => bySlug.get(item.slug) ?? []),
    }))
    .filter((group) => group.pages.length > 0);
}

/**
 * A recording's `figure` as a line of Markdown: "Recording" or "Screenshot",
 * then the caption, linked to the MP4 or the picture.
 */
function captioned(figure: string): string {
  const caption = /<figcaption>([\s\S]*?)<\/figcaption>/.exec(figure)?.[1] ?? '';
  const file = /\ssrc="(\/recordings\/[^"]+\.(?:mp4|png))"/.exec(figure)?.[1] ?? '';
  const kind = file.endsWith('.png') ? 'Screenshot' : 'Recording';
  return `[${kind}: ${caption.replace(/<\/?code>/g, '`').trim()}](${site}${file})`;
}

/**
 * A page as Markdown: its title as the heading, and its links to other pages
 * pointed at their `.md` copies. The copies sit side by side under /docs/, so
 * one links to another by its name alone. A file served from anywhere else,
 * as /llms-full.txt is, passes the address of /docs/ as `base`, and its links
 * are whole addresses. A recording or a still from one, a `figure`, becomes
 * its caption, linked to the file by its whole address. A note under a
 * table, a `div` with the class `table-note`, keeps its line and loses the
 * `div`.
 */
export function markdown(page: Page, base: URL | string = ''): string {
  const body = (page.body ?? '')
    .replace(/<figure class="recording">[\s\S]*?<\/figure>/g, captioned)
    .replace(/<div class="table-note">\n\n([\s\S]*?)\n\n<\/div>/g, '$1')
    .replace(
      /\]\(\.\.?\/([a-z][a-z0-9-]*)\/(#[^)]*)?\)/g,
      (_match, name: string, fragment = '') => `](${base}${name}.md${fragment})`,
    );
  return `# ${page.data.title}\n\n${body.trim()}\n`;
}
