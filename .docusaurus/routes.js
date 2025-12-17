import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/__docusaurus/debug',
    component: ComponentCreator('/__docusaurus/debug', '5ff'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/config',
    component: ComponentCreator('/__docusaurus/debug/config', '5ba'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/content',
    component: ComponentCreator('/__docusaurus/debug/content', 'a2b'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/globalData',
    component: ComponentCreator('/__docusaurus/debug/globalData', 'c3c'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/metadata',
    component: ComponentCreator('/__docusaurus/debug/metadata', '156'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/registry',
    component: ComponentCreator('/__docusaurus/debug/registry', '88c'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/routes',
    component: ComponentCreator('/__docusaurus/debug/routes', '000'),
    exact: true
  },
  {
    path: '/markdown-page',
    component: ComponentCreator('/markdown-page', '3d7'),
    exact: true
  },
  {
    path: '/progress',
    component: ComponentCreator('/progress', 'ce7'),
    exact: true
  },
  {
    path: '/docs',
    component: ComponentCreator('/docs', 'a43'),
    routes: [
      {
        path: '/docs',
        component: ComponentCreator('/docs', '6b6'),
        routes: [
          {
            path: '/docs',
            component: ComponentCreator('/docs', '322'),
            routes: [
              {
                path: '/docs/category/tutorial---basics',
                component: ComponentCreator('/docs/category/tutorial---basics', '20e'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/category/tutorial---extras',
                component: ComponentCreator('/docs/category/tutorial---extras', '9ad'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/intro',
                component: ComponentCreator('/docs/intro', '61d'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/module-1-foundations/chap-01-introduction-to-physical-ai',
                component: ComponentCreator('/docs/module-1-foundations/chap-01-introduction-to-physical-ai', '09f'),
                exact: true,
                sidebar: "bookSidebar"
              },
              {
                path: '/docs/module-1-foundations/chap-02-history-evolution-humanoid-robotics',
                component: ComponentCreator('/docs/module-1-foundations/chap-02-history-evolution-humanoid-robotics', 'ccf'),
                exact: true,
                sidebar: "bookSidebar"
              },
              {
                path: '/docs/module-1-foundations/chap-03-physics-for-robotics',
                component: ComponentCreator('/docs/module-1-foundations/chap-03-physics-for-robotics', 'e8c'),
                exact: true,
                sidebar: "bookSidebar"
              },
              {
                path: '/docs/module-1-foundations/chap-04-mathematics-robot-control',
                component: ComponentCreator('/docs/module-1-foundations/chap-04-mathematics-robot-control', 'c7f'),
                exact: true,
                sidebar: "bookSidebar"
              },
              {
                path: '/docs/module-2-humanoid-design/chap-05-sensory-systems-in-robots',
                component: ComponentCreator('/docs/module-2-humanoid-design/chap-05-sensory-systems-in-robots', '7da'),
                exact: true,
                sidebar: "bookSidebar"
              },
              {
                path: '/docs/module-2-humanoid-design/chap-06-actuators-and-movement',
                component: ComponentCreator('/docs/module-2-humanoid-design/chap-06-actuators-and-movement', 'b89'),
                exact: true,
                sidebar: "bookSidebar"
              },
              {
                path: '/docs/module-2-humanoid-design/chap-07-control-theory-basics',
                component: ComponentCreator('/docs/module-2-humanoid-design/chap-07-control-theory-basics', 'bfe'),
                exact: true,
                sidebar: "bookSidebar"
              },
              {
                path: '/docs/module-2-humanoid-design/chap-08-robot-operating-systems',
                component: ComponentCreator('/docs/module-2-humanoid-design/chap-08-robot-operating-systems', '7df'),
                exact: true,
                sidebar: "bookSidebar"
              },
              {
                path: '/docs/module-3-advanced-control/chap-09-programming-for-robotics',
                component: ComponentCreator('/docs/module-3-advanced-control/chap-09-programming-for-robotics', 'db6'),
                exact: true,
                sidebar: "bookSidebar"
              },
              {
                path: '/docs/module-3-advanced-control/chap-10-simulation-environments',
                component: ComponentCreator('/docs/module-3-advanced-control/chap-10-simulation-environments', 'd95'),
                exact: true,
                sidebar: "bookSidebar"
              },
              {
                path: '/docs/module-3-advanced-control/chap-11-safety-in-robotics',
                component: ComponentCreator('/docs/module-3-advanced-control/chap-11-safety-in-robotics', 'be2'),
                exact: true,
                sidebar: "bookSidebar"
              },
              {
                path: '/docs/module-3-advanced-control/chap-12-ethics-humanoid-robotics',
                component: ComponentCreator('/docs/module-3-advanced-control/chap-12-ethics-humanoid-robotics', '8f8'),
                exact: true,
                sidebar: "bookSidebar"
              },
              {
                path: '/docs/module-4-applications/chap-13-human-robot-interaction-principles',
                component: ComponentCreator('/docs/module-4-applications/chap-13-human-robot-interaction-principles', '42e'),
                exact: true,
                sidebar: "bookSidebar"
              },
              {
                path: '/docs/module-4-applications/chap-14-data-processing-in-robotics',
                component: ComponentCreator('/docs/module-4-applications/chap-14-data-processing-in-robotics', 'ba1'),
                exact: true,
                sidebar: "bookSidebar"
              },
              {
                path: '/docs/module-4-applications/chap-15-introduction-learning-physical-systems',
                component: ComponentCreator('/docs/module-4-applications/chap-15-introduction-learning-physical-systems', '6a6'),
                exact: true,
                sidebar: "bookSidebar"
              },
              {
                path: '/docs/module-4-applications/chap-16-module-project-and-conclusion',
                component: ComponentCreator('/docs/module-4-applications/chap-16-module-project-and-conclusion', '206'),
                exact: true,
                sidebar: "bookSidebar"
              },
              {
                path: '/docs/tutorial-basics/congratulations',
                component: ComponentCreator('/docs/tutorial-basics/congratulations', '458'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/tutorial-basics/create-a-blog-post',
                component: ComponentCreator('/docs/tutorial-basics/create-a-blog-post', '108'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/tutorial-basics/create-a-document',
                component: ComponentCreator('/docs/tutorial-basics/create-a-document', '8fc'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/tutorial-basics/create-a-page',
                component: ComponentCreator('/docs/tutorial-basics/create-a-page', '951'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/tutorial-basics/deploy-your-site',
                component: ComponentCreator('/docs/tutorial-basics/deploy-your-site', '4f5'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/tutorial-basics/markdown-features',
                component: ComponentCreator('/docs/tutorial-basics/markdown-features', 'b05'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/tutorial-extras/manage-docs-versions',
                component: ComponentCreator('/docs/tutorial-extras/manage-docs-versions', '978'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/tutorial-extras/translate-your-site',
                component: ComponentCreator('/docs/tutorial-extras/translate-your-site', 'f9a'),
                exact: true,
                sidebar: "tutorialSidebar"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    path: '/',
    component: ComponentCreator('/', 'e5f'),
    exact: true
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
