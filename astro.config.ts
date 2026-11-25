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
        'oclank (OpenClank) is a model-agnostic coding harness for your terminal, written in Rust.',
      // English is served without a prefix. A translation is a folder beside
      // the English pages, named for its language, and a `locales` entry.
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
      },
      // Every section's groups go to Starlight as one sidebar; the route
      // middleware then gives each page its own section's.
      sidebar,
      routeMiddleware: './src/routeData.ts',
      // Each page says when it last changed, from the repository's history.
      lastUpdated: true,
      // src/pages/404.astro is the page for an unknown address.
      disable404Route: true,
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/donnyquixotic/openclank',
        },
      ],
      // Code blocks take their surface, borders and typeface from
      // src/styles/theme.css, in the dark theme and the light one.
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
        // The wordmark and the sections in the header, the sections above
        // the sidebar on a phone, and a page's title with its group and its
        // "Copy page" button.
        SiteTitle: './src/components/SiteTitle.astro',
        Sidebar: './src/components/Sidebar.astro',
        PageTitle: './src/components/PageTitle.astro',
      },
    }),
  ],
});
