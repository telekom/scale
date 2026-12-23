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

// Vue template compiler transform for Stencil custom elements. It uses the
// docs-json data, so the same rules apply in templates as in the wrapper
// components (see ./element-props.js):
//
//   <scale-data-grid :fields="fields" :hide-menu="hideMenu" heading="Title">
//
// - Static attributes stay attributes.
// - `:name="value"` sets an attribute, and `false` removes it (the Vue 2
//   behavior the stories were written for). For a Boolean prop whose default
//   is `true`, `false` sets the attribute value "false".
// - When the prop accepts arrays, objects or functions, an array, object or
//   function value is set as DOM property. Other values stay attributes, so
//   `undefined` does not replace the default of the element.
// - `.prop`, `.camel`, `.attr`, `^name` and `.name` bindings are not changed.
//
// Node (SFC compile in Vite) and the browser (runtime-compiled story
// templates) both use this file, so it must not import Vue or Storybook.

import { acceptsObjects, defaultsToTrue, findProp } from './element-props.js';

const ELEMENT = 1;
const ATTRIBUTE = 6;
const DIRECTIVE = 7;
const SIMPLE_EXPRESSION = 4;
const COMPOUND_EXPRESSION = 8;

const SKIP = new Set(['class', 'style', 'key', 'ref', 'is', 'slot']);

const hasModifier = (dir, name) =>
  (dir.modifiers || []).some(
    (m) => (typeof m === 'string' ? m : m.content) === name
  );

const compound = (loc, children) => ({
  type: COMPOUND_EXPRESSION,
  loc,
  children,
});

/**
 * @param {Record<string, object>} docs slim docs-json (`{ [tag]: component }`)
 * @param {{ isCustomElement: (tag: string) => boolean }} options
 */
export function createStencilAttrsTransform(docs, { isCustomElement }) {
  return function stencilAttrsTransform(node) {
    if (node.type !== ELEMENT || !isCustomElement(node.tag)) return;
    const component = docs[node.tag];
    for (const prop of node.props) {
      if (prop.type === ATTRIBUTE) {
        if (!SKIP.has(prop.name) && !prop.name.startsWith('^')) {
          prop.name = `^${prop.name}`;
        }
        continue;
      }
      if (prop.type !== DIRECTIVE || prop.name !== 'bind') continue;
      const { arg, exp } = prop;
      if (!arg || arg.type !== SIMPLE_EXPRESSION || !arg.isStatic) continue;
      if (SKIP.has(arg.content) || /^[.^]/.test(arg.content)) continue;
      if (['prop', 'camel', 'attr'].some((m) => hasModifier(prop, m))) {
        continue;
      }
      const name = arg.content;
      const doc = findProp(component, name);
      const falseValue = doc && defaultsToTrue(doc) ? "'false'" : 'null';
      const value = exp
        ? compound(exp.loc, [
            `((v) => (v === false ? ${falseValue} : v))(`,
            exp,
            ')',
          ])
        : exp;
      if (exp && doc && acceptsObjects(doc)) {
        // The key depends on the value: objects go to the DOM property.
        prop.arg = compound(arg.loc, [
          `((v) => (v !== null && (typeof v === 'object' || typeof v === 'function') ? ${JSON.stringify(
            `.${doc.name}`
          )} : ${JSON.stringify(`^${doc.attr || name}`)}))(`,
          exp,
          ')',
        ]);
      } else {
        arg.content = `^${name}`;
      }
      prop.exp = value;
    }
  };
}

/**
 * Vue `compilerOptions` for templates with Stencil elements.
 * `hoistStatic: false` keeps the SFC compiler from turning static trees into
 * HTML strings, which would print the `^` prefix as part of the name.
 */
export const createStencilCompilerOptions = (docs, { isCustomElement }) => ({
  isCustomElement,
  nodeTransforms: [createStencilAttrsTransform(docs, { isCustomElement })],
  hoistStatic: false,
});
