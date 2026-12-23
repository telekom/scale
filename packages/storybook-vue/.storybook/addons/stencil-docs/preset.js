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

// Storybook preset of the stencil-docs addon.
//
//   addons: [{
//     name: './addons/stencil-docs/preset.js',
//     options: { docsJson: '/abs/path/to/docs.json', include: (tag) => true },
//   }]
//
// - `viteFinal` serves the docs-json file as the module `virtual:stencil-docs`.
// - `previewAnnotations` adds ./preview.js, which builds the argTypes of
//   Stencil components from that module.

import path from 'path';
import { fileURLToPath } from 'url';
import { readStencilDocs } from './docs-json.js';

const VIRTUAL_ID = 'virtual:stencil-docs';
const RESOLVED_ID = '\0' + VIRTUAL_ID;

const here = path.dirname(fileURLToPath(import.meta.url));

/** Vite plugin that exposes the slim docs-json as `virtual:stencil-docs`. */
export function stencilDocsVitePlugin({ docsJson, include } = {}) {
  if (!docsJson) {
    throw new Error('[stencil-docs] the `docsJson` option is required.');
  }
  return {
    name: 'stencil-docs',
    resolveId(id) {
      return id === VIRTUAL_ID ? RESOLVED_ID : null;
    },
    load(id) {
      if (id !== RESOLVED_ID) return null;
      this.addWatchFile(docsJson);
      const docs = readStencilDocs(docsJson, { include });
      return `export default ${JSON.stringify(docs)};`;
    },
    handleHotUpdate({ file, server }) {
      if (path.resolve(file) !== path.resolve(docsJson)) return undefined;
      const module = server.moduleGraph.getModuleById(RESOLVED_ID);
      if (module) server.moduleGraph.invalidateModule(module);
      server.ws.send({ type: 'full-reload' });
      return [];
    },
  };
}

export const viteFinal = async (config, options) => {
  config.plugins = [...(config.plugins || []), stencilDocsVitePlugin(options)];
  return config;
};

export const previewAnnotations = (entries = []) => [
  ...entries,
  path.join(here, 'preview.js'),
];
