// /llms.txt: the documentation as a list of links to each page's Markdown
// copy, grouped as the sidebar groups them.

import type { APIRoute } from 'astro';
import { groups, nameOf } from '../lib/pages';

export const GET: APIRoute = async ({ site }) => {
  const sections = (await groups()).map(({ label, pages }) => {
    const links = pages.map((page) => {
      const address = new URL(`/docs/${nameOf(page)}.md`, site);
      const description = page.data.description ? `: ${page.data.description}` : '';
      return `- [${page.data.title}](${address})${description}`;
    });
    return `## ${label}\n\n${links.join('\n')}`;
  });
  const text = [
    '# oclank',
    '> oclank (open clank) is a model-agnostic coding harness for your terminal, written in Rust.',
    `Each page below is plain Markdown. All of them in one file: ${new URL('/llms-full.txt', site)}`,
    ...sections,
  ].join('\n\n');
  return new Response(`${text}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
