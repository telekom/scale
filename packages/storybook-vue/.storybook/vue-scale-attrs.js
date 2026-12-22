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

// Vue template compiler transform for `scale-*` custom elements.
//
// The stories were written for Vue 2, which sets every binding on a custom
// element as an HTML attribute and removes the attribute for false, null and
// undefined. Vue 3 sets a binding as a DOM property when the element has a
// property with that name, and keeps `false` as `false`. With Vue 3 semantics
// `:visible="visible"` (a Boolean prop that defaults to false) would hide a
// data grid whose own default is `visible = true`.
//
// This transform keeps the Vue 2 behavior: static attributes and `v-bind`s
// with a static name on `scale-*` elements are set as attributes (`^name`),
// and `false` removes the attribute. Use the `.prop` modifier to set a DOM
// property on purpose (e.g. arrays and objects).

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

export const isScaleElement = (tag) => tag.startsWith('scale-');

export function scaleAttrsTransform(node) {
  if (node.type !== ELEMENT || !isScaleElement(node.tag)) return;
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
    if (hasModifier(prop, 'prop') || hasModifier(prop, 'camel')) continue;
    arg.content = `^${arg.content}`;
    if (exp) {
      prop.exp = {
        type: COMPOUND_EXPRESSION,
        loc: exp.loc,
        children: ['((v) => (v === false ? null : v))(', exp, ')'],
      };
    }
  }
}

// `hoistStatic: false` keeps the SFC compiler from turning static trees into
// HTML strings, which would print the `^` prefix as part of the name.
export const scaleCompilerOptions = {
  isCustomElement: isScaleElement,
  nodeTransforms: [scaleAttrsTransform],
  hoistStatic: false,
};
