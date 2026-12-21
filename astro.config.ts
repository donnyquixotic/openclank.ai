import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { sidebar } from './src/sidebar.ts';
import { card, description, site } from './src/site.ts';
import { codeThemes } from './src/styles/code-themes.ts';

const meta = (property: string, content: string) => ({
  tag: 'meta' as const,
  attrs: { property, content },
});

export default defineConfig({
  site,
  // Pages link to each other as `../page/`, which resolves only when every
  // page's address ends in a slash.
  trailingSlash: 'always',
  // The Auto mode page's former address.
  redirects: {
    '/docs/full-auto/': '/docs/auto/',
  },
  integrations: [
    starlight({
      title: 'OpenClank',
      description,
      // The picture a link to any page shows where it is shared. Starlight
      // asks for a large card but names no picture; scripts/social-card.ts
      // draws this one. A picture's address has to be a whole one.
      head: [
        meta('og:image', new URL(card.path, site).href),
        meta('og:image:width', String(card.width)),
        meta('og:image:height', String(card.height)),
        meta('og:image:alt', card.alt),
        { tag: 'meta', attrs: { name: 'twitter:image', content: new URL(card.path, site).href } },
      ],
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
      // src/pages/404.astro is the page for an unknown address.
      disable404Route: true,
      // src/components/SocialIcons.astro shows the GitHub icon without its
      // link until the repository is public.
      social: [
        { icon: 'x.com', label: 'X', href: 'https://x.com/OpenClank' },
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
          codeBackground: 'var(--openclank-surface)',
          codeFontFamily: 'var(--sl-font-mono)',
          frames: {
            frameBoxShadowCssValue: 'none',
            editorTabBarBackground: 'var(--openclank-surface)',
            editorTabBarBorderBottomColor: 'var(--sl-color-hairline)',
            editorActiveTabBackground: 'var(--openclank-surface)',
            editorActiveTabIndicatorTopColor: 'transparent',
            editorActiveTabIndicatorBottomColor: 'transparent',
            terminalBackground: 'var(--openclank-surface)',
            terminalTitlebarBackground: 'var(--openclank-surface)',
            terminalTitlebarBorderBottomColor: 'var(--sl-color-hairline)',
          },
        },
      },
      customCss: [
        './src/styles/theme.css',
      ],
      components: {
        // The wordmark, the sections and the icons in the header, the sections above
        // the sidebar on a phone, a page's title with its group and its
        // "Copy page" button, and the two links to the notices under every page.
        SiteTitle: './src/components/SiteTitle.astro',
        SocialIcons: './src/components/SocialIcons.astro',
        Sidebar: './src/components/Sidebar.astro',
        PageTitle: './src/components/PageTitle.astro',
        Footer: './src/components/Footer.astro',
      },
    }),
  ],
});
