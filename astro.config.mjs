import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://oclank.ai',
  // Pages link to each other as `../page/`, which resolves only when every
  // page's address ends in a slash.
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'OpenClank',
      description:
        'A clean, practical, model-agnostic terminal coding harness, written in Rust.',
      // English is served without a prefix. A translation is a folder beside
      // the English pages, named for its language, and a `locales` entry.
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
      },
      sidebar: [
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
          items: [{ slug: 'docs/permissions' }, { slug: 'docs/sandbox' }],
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
          items: [{ slug: 'docs/cli' }, { slug: 'docs/configuration' }],
        },
        {
          label: 'Help',
          items: [{ slug: 'docs/troubleshooting' }],
        },
        {
          label: 'Under the hood',
          items: [{ slug: 'docs/architecture' }],
        },
        {
          label: 'Project',
          items: [{ slug: 'changelog' }],
        },
      ],
    }),
  ],
});
