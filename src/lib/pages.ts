// The documentation pages as plain Markdown, for llms.txt and for the `.md`
// copy of each page.

import { getCollection, type CollectionEntry } from 'astro:content';
import { sidebar } from '../sidebar.mjs';

type Page = CollectionEntry<'docs'>;

const PREFIX = 'docs';

/** A page's name under /docs/: `install`, or `index` for the overview. */
export function nameOf(page: Page): string {
  const id = page.id.replace(/\/index$/, '');
  return id === PREFIX ? 'index' : id.slice(PREFIX.length + 1);
}

/** The published documentation pages, by the slug the sidebar lists them under. */
export async function pagesBySlug(): Promise<Map<string, Page>> {
  const pages = await getCollection('docs', ({ id, data }) => {
    const slug = id.replace(/\/index$/, '');
    return !data.draft && (slug === PREFIX || slug.startsWith(`${PREFIX}/`));
  });
  return new Map(pages.map((page) => [page.id.replace(/\/index$/, ''), page]));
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
 * A page as Markdown: its title as the heading, and its links to other pages
 * pointed at their `.md` copies, which sit side by side under /docs/.
 */
export function markdown(page: Page): string {
  const body = (page.body ?? '').replace(
    /\]\(\.\.?\/([a-z][a-z0-9-]*)\/(#[^)]*)?\)/g,
    (_match, name: string, fragment = '') => `](${name}.md${fragment})`,
  );
  return `# ${page.data.title}\n\n${body.trim()}\n`;
}
