// The documentation's structure: its sections, each with the groups and pages
// of its own sidebar, in order. The header links the sections, a page shows
// only its own section's sidebar, llms.txt lists them all, and
// scripts/check-pages.ts checks them against the pages that exist.

/** One group of a sidebar: its heading and its pages, each by its slug. */
export interface SidebarGroup {
  label: string;
  items: { slug: string }[];
}

/** One section of the documentation, with a sidebar of its own. */
export interface Section {
  /** The section's name in the header. */
  label: string;
  /** The slug of the page its header link opens. */
  home: string;
  groups: SidebarGroup[];
}

const pages = (...slugs: string[]) => slugs.map((slug) => ({ slug }));

export const sections: Section[] = [
  {
    label: 'Docs',
    home: 'docs',
    groups: [
      {
        label: 'Get started',
        items: pages('docs', 'docs/quickstart', 'docs/install', 'docs/platforms', 'docs/coming-from'),
      },
      {
        label: 'Use OpenClank',
        items: pages(
          'docs/sessions',
          'docs/plan-to-pull-request',
          'docs/auto',
          'docs/headless',
          'docs/scheduled-runs',
          'docs/recipes',
          'docs/best-practices',
        ),
      },
      {
        label: 'Models',
        items: pages(
          'docs/models',
          'docs/openrouter',
          'docs/openai',
          'docs/anthropic',
          'docs/local-models',
          'docs/costs',
        ),
      },
      {
        label: 'Permissions and sandboxing',
        items: pages('docs/permissions', 'docs/sandbox', 'docs/security', 'docs/privacy'),
      },
      {
        label: 'Customize',
        items: pages('docs/instructions-and-skills', 'docs/agents', 'docs/mcp', 'docs/hooks'),
      },
      {
        label: 'Remote access',
        items: pages('docs/remote', 'docs/remote-ssh'),
      },
    ],
  },
  {
    label: 'Reference',
    home: 'docs/cli',
    groups: [
      {
        label: 'Commands and keys',
        items: pages('docs/cli', 'docs/commands', 'docs/keys', 'docs/cheat-sheet'),
      },
      {
        label: 'Settings and data',
        items: pages('docs/configuration', 'docs/tools', 'docs/session-records', 'docs/model-catalog'),
      },
    ],
  },
  {
    label: 'Resources',
    home: 'docs/troubleshooting',
    groups: [
      {
        label: 'Help',
        items: pages('docs/troubleshooting', 'docs/faq', 'docs/glossary', 'docs/uninstall'),
      },
      {
        label: 'Project',
        items: pages('changelog', 'docs/architecture'),
      },
    ],
  },
];

/**
 * Pages that are in no sidebar on purpose, each by its slug. The footer of
 * every page links to them; scripts/check-pages.ts takes a page that is
 * neither here nor in a sidebar for one that was forgotten.
 */
export const unlisted: string[] = ['notices'];

/** Every group of every section, as one sidebar. */
export const sidebar: SidebarGroup[] = sections.flatMap((section) => section.groups);

/** A page's address from its slug: `docs/install` is at `/docs/install/`. */
export function addressOf(slug: string): string {
  return `/${slug}/`;
}

/**
 * Where an address sits in the structure: its section and its group. An
 * address that is no documentation page, such as the landing page's, has
 * neither.
 */
export function placeOf(pathname: string): { section: Section; group: SidebarGroup } | undefined {
  const slug = pathname.replace(/^\/+|\/+$/g, '');
  for (const section of sections) {
    for (const group of section.groups) {
      if (group.items.some((item) => item.slug === slug)) return { section, group };
    }
  }
  return undefined;
}
