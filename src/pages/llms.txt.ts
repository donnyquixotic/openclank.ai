// /llms.txt: the documentation as a list of links to each page's Markdown
// copy, grouped as the sidebar groups them.

import type { APIRoute } from 'astro';
import { groups, nameOf } from '../lib/pages';
import { description } from '../site.ts';

export const GET: APIRoute = async ({ site }) => {
  const sections = (await groups()).map(({ label, pages }) => {
    const links = pages.map((page) => {
      const address = new URL(`/docs/${nameOf(page)}.md`, site);
      const about = page.data.description ? `: ${page.data.description}` : '';
      return `- [${page.data.title}](${address})${about}`;
    });
    return `## ${label}\n\n${links.join('\n')}`;
  });
  const text = [
    '# OpenClank',
    `> ${description}`,
    `Each page below is plain Markdown. All of them in one file: ${new URL('/llms-full.txt', site)}`,
    ...sections,
  ].join('\n\n');
  return new Response(`${text}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
