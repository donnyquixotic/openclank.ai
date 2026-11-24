// The documentation's sidebar: each group and the pages in it, in order.
// astro.config.ts shows it, llms.txt lists it, and scripts/check-pages.ts
// checks it against the pages that exist.

/** One group of the sidebar: its heading and its pages, each by its slug. */
export interface SidebarGroup {
  label: string;
  items: { slug: string }[];
}

export const sidebar: SidebarGroup[] = [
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
      { slug: 'docs/plan-to-pull-request' },
    ],
  },
  {
    label: 'Safety',
    items: [
      { slug: 'docs/permissions' },
      { slug: 'docs/sandbox' },
      { slug: 'docs/security' },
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
      { slug: 'docs/tools' },
      { slug: 'docs/session-records' },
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
