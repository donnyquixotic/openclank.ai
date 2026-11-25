// Gives each page the sidebar of its own section. Starlight builds one
// sidebar for the whole site; this keeps the groups of the section the page
// is in, as src/sidebar.ts lists them. A page outside the documentation, such
// as the landing page, gets the first section's, which is what its menu
// shows on a phone.

import { defineRouteMiddleware } from '@astrojs/starlight/route-data';
import { placeOf, sections } from './sidebar.ts';

export const onRequest = defineRouteMiddleware((context) => {
  const route = context.locals.starlightRoute;
  const section = placeOf(context.url.pathname)?.section ?? sections[0];
  const labels = new Set(section?.groups.map((group) => group.label));
  route.sidebar = route.sidebar.filter((entry) => entry.type !== 'group' || labels.has(entry.label));
});
