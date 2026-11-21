// /llms-full.txt: every documentation page as Markdown, in the sidebar's order.

import type { APIRoute } from 'astro';
import { groups, markdown } from '../lib/pages';

export const GET: APIRoute = async () => {
  const pages = (await groups()).flatMap((group) => group.pages);
  return new Response(pages.map(markdown).join('\n---\n\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
