import type * as Preset from '@docusaurus/preset-classic';
import type { Config } from '@docusaurus/types';
import { themes as prismThemes } from 'prism-react-renderer';
import tailwindPlugin from './plugins/tailwind-config';
import aliasPlugin from './plugins/webpack-config';

const config: Config = {
  title: 'Rise Wiki',
  tagline: 'Rise Wiki',
  favicon: 'img/favicon.ico',

  // Set the production url of your site here
  url: 'https://github.roving.com',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/pages/rise/rise-wiki/',

  staticDirectories: ['static'],

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'rise', // Usually your GitHub org/user name.
  projectName: 'rise-wiki', // Usually your repo name.
  trailingSlash: false,

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  plugins: [aliasPlugin, tailwindPlugin],

  presets: [
    [
      'classic',
      {
        docs: {
          breadcrumbs: false,
          editUrl: 'https://github.roving.com/rise/rise-wiki/blob/main',
          routeBasePath: '/',
          showLastUpdateAuthor: true,
          showLastUpdateTime: true,
          sidebarPath: './sidebars.ts',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themes: [
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        docsRouteBasePath: '/',
        indexBlog: false,
        highlightSearchTermsOnTargetPage: true,
      },
    ],
  ],

  themeConfig: {
    navbar: {
      title: 'Rise Wiki',
      logo: {
        alt: 'Rise Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'dropdown',
          position: 'left',
          label: 'Overview',
          items: [
            {
              type: 'doc',
              label: 'What is Rise?',
              docId: 'overview/index',
            },
            {
              type: 'doc',
              label: 'Terminology',
              docId: 'overview/terminology',
            },
          ],
        },
        {
          type: 'dropdown',
          position: 'left',
          label: 'Design System',
          items: [
            {
              type: 'doc',
              label: 'Overview',
              docId: 'design-system/getting-started/overview',
            },
            {
              type: 'doc',
              label: 'Theming',
              docId: 'design-system/getting-started/theming',
            },
            {
              type: 'doc',
              label: 'FEKit to Rise',
              docId: 'design-system/getting-started/fekit-to-rise',
            },
            {
              type: 'doc',
              label: 'Components',
              docId: 'design-system/components',
            },
            {
              type: 'doc',
              label: 'Accessibility',
              docId: 'design-system/resources/accessibility',
            },
          ],
        },
        {
          type: 'dropdown',
          label: 'Coding Standards',
          position: 'left',
          to: 'coding-standards',
          items: [
            {
              type: 'doc',
              label: 'General guidelines',
              docId: 'coding-standards/general/index',
            },
            {
              type: 'doc',
              label: 'Typescript',
              docId: 'coding-standards/typescript/index',
            },
            {
              type: 'doc',
              label: 'Java',
              docId: 'coding-standards/java/index',
            },
          ],
        },
        {
          type: 'dropdown',
          label: 'Docs',
          position: 'left',
          items: [
            {
              type: 'doc',
              docId: 'docs/development/index',
              label: 'Development',
            },
            {
              type: 'doc',
              docId: 'docs/observability/index',
              label: 'Observability',
            },
            {
              type: 'doc',
              docId: 'docs/deploying/index',
              label: 'Deploying',
            },
            {
              type: 'doc',
              docId: 'docs/rise-ui/index',
              label: 'Rise UI',
            },
            {
              type: 'doc',
              docId: 'docs/rise-adapter/index',
              label: 'Rise Adapter',
            },
            {
              type: 'doc',
              docId: 'docs/rise-gateway/index',
              label: 'Rise Gateway',
            },
          ],
        },
        {
          type: 'dropdown',
          label: 'Troubleshooting Guides',
          position: 'left',
          to: 'troubleshooting',
          items: [
            {
              type: 'doc',
              label: 'Rise UI',
              docId: 'troubleshooting/rise-ui',
            },
            {
              type: 'doc',
              label: 'Rise Adapter',
              docId: 'troubleshooting/rise-adapter',
            },
            {
              type: 'doc',
              label: 'Rise Gateway',
              docId: 'troubleshooting/rise-gateway',
            },
          ],
        },
        {
          type: 'html',
          position: 'right',
          value:
            '<a href="https://rise-storybook.qa.rise.ctct.io/" class="navbar__storybook" target="_blank" title="see our design system storybook"><svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m5 4l.5 16.5L19 21V3z"/><path d="M9 15c.6 1.5 1.639 2 3.283 2H12c1.8 0 3-.974 3-2.435c0-1.194-.831-1.799-2.147-2.333l-1.975-.802C9.728 10.963 9 10.008 9 8.963c0-.97.899-1.786 2.087-1.893l.613-.055c1.528-.138 3 .762 3.3 1.985m1-5.5v1"/></g></svg></a>',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          href: 'https://github.roving.com/rise/rise-ui',
          label: 'Rise UI',
        },
        {
          href: 'https://github.roving.com/rise/rise-gateway',
          label: 'Rise Gateway',
        },
        {
          href: 'https://github.roving.com/rise/rise-adapter',
          label: 'Rise Adapter',
        },
      ],
    },
    docs: {
      sidebar: {
        autoCollapseCategories: true,
      },
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 4,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
