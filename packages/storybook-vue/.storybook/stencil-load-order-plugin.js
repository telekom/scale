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

// Keeps the Stencil lazy-load order stable in the Vite build.
//
// Each Scale element calls Stencil's `loadModule()`, which starts its own
// dynamic `import()` of the component chunk. With Vite these imports of the
// same chunk do not resolve in call order, so elements that number their ids
// with a module counter (tab headers and panels, segments, helper texts) get
// the numbers in a random order on each load. Webpack (Storybook 6) shared
// one promise per chunk, so the first element always got number 0.
// The visual tests use such ids, e.g. `#scale-tab-header-1`.
//
// This transform shares one pending promise per chunk, so the elements of one
// chunk are loaded in the order they asked for it.

const TARGET = /[\\/]components[\\/]dist[\\/]esm[\\/]index-[\w-]+\.js$/;
const DEFINITION = 'var loadModule = (cmpMeta, hostRef, hmrVersionId) => {';

const WRAPPER = `
var __scalePendingModules = new Map();
var loadModule = (cmpMeta, hostRef, hmrVersionId) => {
  const bundleId = cmpMeta.$lazyBundleId$;
  if (!bundleId || cmpModules.get(bundleId)) {
    return __scaleLoadModuleOnce(cmpMeta, hostRef, hmrVersionId);
  }
  const exportName = cmpMeta.$tagName$.replace(/-/g, "_");
  const pending = __scalePendingModules.get(bundleId);
  if (pending) {
    return pending.then((module) => module && module[exportName]);
  }
  const result = __scaleLoadModuleOnce(cmpMeta, hostRef, hmrVersionId);
  if (result && typeof result.then === "function") {
    const shared = result.then(() => {
      const module = cmpModules.get(bundleId);
      if (!module) __scalePendingModules.delete(bundleId);
      return module;
    }, () => {
      __scalePendingModules.delete(bundleId);
    });
    __scalePendingModules.set(bundleId, shared);
  }
  return result;
};
`;

export function stencilLoadOrderPlugin() {
  return {
    name: 'scale-stencil-load-order',
    transform(code, id) {
      if (!TARGET.test(id.split('?')[0]) || !code.includes(DEFINITION)) {
        return null;
      }
      const renamed = code.replace(
        DEFINITION,
        'var __scaleLoadModuleOnce = (cmpMeta, hostRef, hmrVersionId) => {'
      );
      return { code: `${renamed}\n${WRAPPER}`, map: null };
    },
  };
}
