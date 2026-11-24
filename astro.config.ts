import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { sidebar } from './src/sidebar.ts';
import { codeThemes } from './src/styles/code-themes.ts';

export default defineConfig({
  site: 'https://oclank.ai',
  // Pages link to each other as `../page/`, which resolves only when every
  // page's address ends in a slash.
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'oclank',
      description:
        'oclank, short for OpenClank: a clean, practical, model-agnostic terminal coding harness, written in Rust.',
      // English is served without a prefix. A translation is a folder beside
      // the English pages, named for its language, and a `locales` entry.
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
      },
      sidebar,
      // src/pages/404.astro is the page for an unknown address.
      disable404Route: true,
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/donnyquixotic/openclank',
        },
      ],
      // Code blocks take the page's colours: its background, its hairline
      // for borders, and Hack.
      expressiveCode: {
        themes: codeThemes,
        useStarlightUiThemeColors: false,
        styleOverrides: {
          borderRadius: '0.375rem',
          borderColor: 'var(--sl-color-gray-5)',
          codeBackground: 'var(--sl-color-black)',
          codeFontFamily: 'var(--sl-font-mono)',
          frames: {
            frameBoxShadowCssValue: 'none',
            editorTabBarBackground: 'var(--sl-color-black)',
            editorTabBarBorderBottomColor: 'var(--sl-color-gray-5)',
            editorActiveTabBackground: 'var(--sl-color-black)',
            editorActiveTabIndicatorTopColor: 'transparent',
            editorActiveTabIndicatorBottomColor: 'transparent',
            terminalBackground: 'var(--sl-color-black)',
            terminalTitlebarBackground: 'var(--sl-color-black)',
            terminalTitlebarBorderBottomColor: 'var(--sl-color-gray-5)',
          },
        },
      },
      customCss: ['hack-font/build/web/hack-subset.css', './src/styles/theme.css'],
      components: {
        SiteTitle: './src/components/SiteTitle.astro',
        SocialIcons: './src/components/HeaderLinks.astro',
      },
      head: [
        {
          // A first visit is dark; the theme menu still switches to light
          // or to the system's setting, and that choice is remembered.
          tag: 'script',
          content:
            "try{if(!localStorage.getItem('starlight-theme')){localStorage.setItem('starlight-theme','dark');document.documentElement.dataset.theme='dark'}}catch{}",
        },
      ],
    }),
  ],
});
