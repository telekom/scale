/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */

import vue from '@vitejs/plugin-vue';
import { scaleApiPlugin } from './scale-api-plugin.js';
import { stencilLoadOrderPlugin } from './stencil-load-order-plugin.js';
import { scaleCompilerOptions } from './vue-scale-attrs.js';

/** @type { import('@storybook/vue3-vite').StorybookConfig } */
const config = {
  framework: {
    name: '@storybook/vue3-vite',
    options: { docgen: 'vue-docgen-api' },
  },
  // SB_ONLY limits the build to some stories, e.g. while working on one component.
  stories: process.env.SB_ONLY
    ? process.env.SB_ONLY.split(',')
    : ['../stories/**/*.mdx', '../stories/**/*.stories.js'],
  addons: [
    {
      name: '@storybook/addon-essentials',
      options: { backgrounds: false, measure: false, outline: false },
    },
    '@storybook/addon-links',
  ],
  staticDirs: ['../public'],
  core: { disableTelemetry: true, disableWhatsNewNotifications: true },
  docs: { autodocs: false, defaultName: 'Docs' },
  async viteFinal(viteConfig) {
    // Single-file components (*.vue) get the same compiler options as the
    // runtime-compiled story templates (see preview.js). The Vue plugin must
    // come first: Storybook's docgen plugin expects compiled SFCs.
    viteConfig.plugins = [
      vue({ template: { compilerOptions: scaleCompilerOptions } }),
      ...(viteConfig.plugins || []),
      scaleApiPlugin(),
      stencilLoadOrderPlugin(),
    ];
    viteConfig.build = {
      ...viteConfig.build,
      chunkSizeWarningLimit: 4096,
    };
    return viteConfig;
  },
};

export default config;
