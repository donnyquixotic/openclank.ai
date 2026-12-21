// /hack-font-license.txt: the license of Hack, the typeface of code on the
// site, as the hack-font package the files come from states it. The notices
// page links to it.

import type { APIRoute } from 'astro';
import license from 'hack-font/LICENSE.md?raw';

export const GET: APIRoute = () =>
  new Response(license, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
