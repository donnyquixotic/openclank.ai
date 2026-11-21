import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { sidebar } from './src/sidebar.mjs';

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
      sidebar,
    }),
  ],
});
