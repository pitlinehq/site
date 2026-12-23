import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { docsGroups, site } from './src/data/site.mjs';
import siteFiles from './src/integrations/site-files.mjs';

const override = (name) => `./src/components/starlight/${name}.astro`;

export default defineConfig({
  site: site.url,
  trailingSlash: 'always',
  build: { format: 'directory' },
  prefetch: false,
  // Keep the spaces between neighbouring links; the default setting removes them.
  compressHTML: true,
  // Keep quotes and dashes exactly as they are written.
  markdown: { smartypants: false },
  integrations: [
    // Starlight adds its own sitemap unless one is present. Ours is written by siteFiles().
    { name: '@astrojs/sitemap', hooks: {} },
    starlight({
      title: site.name,
      disable404Route: true,
      credits: false,
      customCss: ['./src/styles/docs.css'],
      sidebar: docsGroups.map(({ label, items }) => ({
        label,
        items: items.map((id) => (id === 'index' ? 'docs' : `docs/${id}`)),
      })),
      components: {
        Head: override('Head'),
        Header: override('Header'),
        Search: override('Search'),
        Footer: override('Footer'),
        MobileMenuFooter: override('MobileMenuFooter'),
        // Documentation is dark only, like the rest of the site.
        ThemeProvider: override('Empty'),
        ThemeSelect: override('Empty'),
      },
      expressiveCode: {
        // Inline in the pages that have code, which saves two requests.
        emitExternalStylesheet: false,
        defaultProps: { wrap: true },
        themes: ['github-dark-default'],
        styleOverrides: {
          borderRadius: '8px',
          borderColor: '#303637',
          codeBackground: '#191d1f',
          codeFontSize: '0.85rem',
          frames: {
            terminalBackground: '#191d1f',
            terminalTitlebarBackground: '#191d1f',
            terminalTitlebarForeground: '#aaaead',
            terminalTitlebarBorderBottomColor: '#303637',
            terminalTitlebarDotsOpacity: '0',
            editorBackground: '#191d1f',
            editorTabBarBackground: '#191d1f',
            editorActiveTabBackground: '#191d1f',
            editorActiveTabForeground: '#aaaead',
            editorActiveTabIndicatorTopColor: 'transparent',
            editorTabBarBorderBottomColor: '#303637',
            frameBoxShadowCssValue: 'none',
          },
        },
      },
    }),
    siteFiles(),
  ],
});
