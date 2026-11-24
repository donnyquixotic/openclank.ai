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
      // Code blocks take each theme's colours from src/styles/theme.css: the
      // surface behind them, its hairline for borders, and Hack.
      expressiveCode: {
        themes: codeThemes,
        useStarlightUiThemeColors: false,
        styleOverrides: {
          borderRadius: '0.375rem',
          borderColor: 'var(--sl-color-hairline)',
          codeBackground: 'var(--oclank-surface)',
          codeFontFamily: 'var(--sl-font-mono)',
          frames: {
            frameBoxShadowCssValue: 'none',
            editorTabBarBackground: 'var(--oclank-surface)',
            editorTabBarBorderBottomColor: 'var(--sl-color-hairline)',
            editorActiveTabBackground: 'var(--oclank-surface)',
            editorActiveTabIndicatorTopColor: 'transparent',
            editorActiveTabIndicatorBottomColor: 'transparent',
            terminalBackground: 'var(--oclank-surface)',
            terminalTitlebarBackground: 'var(--oclank-surface)',
            terminalTitlebarBorderBottomColor: 'var(--sl-color-hairline)',
          },
        },
      },
      customCss: ['hack-font/build/web/hack-subset.css', './src/styles/theme.css'],
      components: {
        SiteTitle: './src/components/SiteTitle.astro',
        SocialIcons: './src/components/HeaderLinks.astro',
        // The theme menu with terminal in it, and the script that applies
        // the reader's choice before the page paints. A first visit is dark.
        ThemeProvider: './src/components/ThemeProvider.astro',
        ThemeSelect: './src/components/ThemeSelect.astro',
      },
    }),
  ],
});
