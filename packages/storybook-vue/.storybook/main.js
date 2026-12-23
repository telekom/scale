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

import path from 'path';
import { createRequire } from 'module';
import { fileURLToPath } from 'url';
import vue from '@vitejs/plugin-vue';
import { readStencilDocs } from './addons/stencil-docs/docs-json.js';
import { createStencilCompilerOptions } from './addons/stencil-docs/vue-compiler.js';
import { stencilLoadOrderPlugin } from './stencil-load-order-plugin.js';

const require = createRequire(import.meta.url);

// Stencil docs-json output of @telekom/scale-components (see the
// `docs-json` output target in packages/components/stencil*.config.ts).
const docsJson = path.join(
  path.dirname(require.resolve('@telekom/scale-components/package.json')),
  'dist/scale-components.json'
);
// All icons share one API; one representative is enough for the docs.
const ICON_REPRESENTATIVE = 'scale-icon-action-favorite';
const include = (tag) =>
  !tag.startsWith('scale-icon-') || tag === ICON_REPRESENTATIVE;
const isCustomElement = (tag) => tag.startsWith('scale-');

/** @type { import('@storybook/vue3-vite').StorybookConfig } */
const config = {
  framework: {
    name: '@storybook/vue3-vite',
    // The argTypes come from the Stencil docs-json (addons/stencil-docs), not
    // from the Vue wrapper components.
    options: { docgen: false },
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
    {
      name: fileURLToPath(
        new URL('./addons/stencil-docs/preset.js', import.meta.url)
      ),
      options: { docsJson, include },
    },
  ],
  staticDirs: ['../public'],
  core: { disableTelemetry: true, disableWhatsNewNotifications: true },
  docs: { autodocs: false, defaultName: 'Docs' },
  async viteFinal(viteConfig) {
    // Single-file components (*.vue) get the same compiler options as the
    // runtime-compiled story templates (see preview.js).
    const compilerOptions = createStencilCompilerOptions(
      readStencilDocs(docsJson, { include }),
      { isCustomElement }
    );
    viteConfig.plugins = [
      vue({ template: { compilerOptions } }),
      ...(viteConfig.plugins || []),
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
