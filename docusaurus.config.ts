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
          routeBasePath: '/',
          editUrl: 'https://github.roving.com/rise/rise-wiki',
          sidebarPath: './sidebars.ts',
          showLastUpdateAuthor: true,
          showLastUpdateTime: true,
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
          type: 'doc',
          position: 'left',
          docId: 'terminology/index',
          label: 'Terminology',
        },
        {
          type: 'dropdown',
          label: 'Coding Standards',
          position: 'left',
          to: 'coding-standards',
          items: [
            {
              type: 'doc',
              label: 'Typescript',
              docId: 'coding-standards/typescript/index',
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
              docId: 'rise-design-system/index',
              label: 'Rise Design System',
            },
            {
              type: 'doc',
              docId: 'rise-ui/index',
              label: 'Rise UI',
            },
            {
              type: 'doc',
              docId: 'rise-adapter/index',
              label: 'Rise Adapter',
            },
            {
              type: 'doc',
              docId: 'rise-gateway/index',
              label: 'Rise Gateway',
            },
          ],
        },
        {
          type: 'dropdown',
          label: 'Troubleshooting Guides',
          position: 'left',
          to: 'troubleshooting-guides',
          items: [
            {
              type: 'doc',
              label: 'Troubleshooting Overview',
              docId: 'troubleshooting-guides/overview',
            },
            {
              type: 'doc',
              label: 'Rise UI',
              docId: 'troubleshooting-guides/rise-ui',
            },
            {
              type: 'doc',
              label: 'Rise Adapter',
              docId: 'troubleshooting-guides/rise-adapter',
            },
            {
              type: 'doc',
              label: 'Rise Gateway',
              docId: 'troubleshooting-guides/rise-gateway',
            },
          ],
        },
        {
          href: 'https://rise-storybook.qa.qed.ctct.io/',
          position: 'right',
          label: 'UX Storybook',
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
  } satisfies Preset.ThemeConfig,
};

export default config;
