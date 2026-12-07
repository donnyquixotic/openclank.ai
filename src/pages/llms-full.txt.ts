// /llms-full.txt: every documentation page as Markdown, in the sidebar's order.
// It is served from the root, not from /docs/, so its links to the pages'
// Markdown copies are whole addresses.

import type { APIRoute } from 'astro';
import { groups, markdown } from '../lib/pages';

export const GET: APIRoute = async ({ site }) => {
  const docs = new URL('/docs/', site);
  const pages = (await groups()).flatMap((group) => group.pages);
  return new Response(pages.map((page) => markdown(page, docs)).join('\n---\n\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
