// The Markdown copy of each documentation page, at /docs/<page>.md.

import type { APIRoute, GetStaticPaths } from 'astro';
import { markdown, nameOf, pagesBySlug } from '../../lib/pages';

export const getStaticPaths: GetStaticPaths = async () => {
  const pages = await pagesBySlug();
  return [...pages.values()].map((page) => ({
    params: { name: nameOf(page) },
    props: { page },
  }));
};

export const GET: APIRoute = ({ props }) =>
  new Response(markdown(props.page), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
