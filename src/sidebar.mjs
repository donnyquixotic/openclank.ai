// The documentation's sidebar: each group and the pages in it, in order.
// astro.config.mjs shows it, llms.txt lists it, and scripts/check-pages.mjs
// checks it against the pages that exist.
export const sidebar = [
  {
    label: 'Get started',
    items: [
      { slug: 'docs' },
      { slug: 'docs/install' },
      { slug: 'docs/getting-started' },
    ],
  },
  {
    label: 'Use OpenClank',
    items: [
      { slug: 'docs/sessions' },
      { slug: 'docs/commands' },
      { slug: 'docs/models' },
      { slug: 'docs/exec' },
    ],
  },
  {
    label: 'Safety',
    items: [
      { slug: 'docs/permissions' },
      { slug: 'docs/sandbox' },
    ],
  },
  {
    label: 'Extend',
    items: [
      { slug: 'docs/instructions-and-skills' },
      { slug: 'docs/agents' },
      { slug: 'docs/mcp' },
    ],
  },
  {
    label: 'Reference',
    items: [
      { slug: 'docs/cli' },
      { slug: 'docs/configuration' },
      { slug: 'docs/model-catalog' },
    ],
  },
  {
    label: 'Help',
    items: [
      { slug: 'docs/troubleshooting' },
    ],
  },
  {
    label: 'Under the hood',
    items: [
      { slug: 'docs/architecture' },
    ],
  },
  {
    label: 'Project',
    items: [
      { slug: 'changelog' },
    ],
  },
];
