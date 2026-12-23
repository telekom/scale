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

// Node side of the addon: reads the Stencil `docs-json` output and keeps only
// the fields that the docs, the controls and the Vue wrappers use.
// The full file contains absolute source paths, readmes and dependency graphs
// that the browser does not need.

import fs from 'fs';

const deprecation = (docsTags = []) => {
  const tag = docsTags.find((t) => t.name === 'deprecated');
  if (!tag) return undefined;
  return tag.text || true;
};

// Stencil writes the empty string literal as `{ type: '""' }` without a value.
const EMPTY_STRING = '""';

// Literal values of a union type, e.g. `'small' | 'large'` -> ['small', 'large'].
// Returns undefined when one member is not a literal (e.g. `string | 'auto'`).
const literalValues = (values = []) => {
  const members = values.filter(
    (v) => v.type !== 'undefined' && v.type !== 'null'
  );
  if (members.length === 0) return undefined;
  const isLiteral = (v) => v.value !== undefined || v.type === EMPTY_STRING;
  if (!members.every(isLiteral)) return undefined;
  return members.map((v) => {
    if (v.type === EMPTY_STRING) return '';
    return v.type === 'number' ? Number(v.value) : String(v.value);
  });
};

const valueTypes = (values = []) => [
  ...new Set(
    values
      .map((v) => (v.type === EMPTY_STRING ? 'string' : v.type))
      .filter((type) => type !== 'undefined' && type !== 'null')
  ),
];

const slimProp = (p) => ({
  name: p.name,
  attr: p.attr,
  type: p.type,
  // `string`, `number`, `boolean`, `any`, or the name of a complex type.
  valueTypes: valueTypes(p.values),
  options: literalValues(p.values),
  default: p.default,
  required: p.required || undefined,
  mutable: p.mutable || undefined,
  reflect: p.reflectToAttr || undefined,
  docs: p.docs,
  deprecated: deprecation(p.docsTags),
});

/** Slim API of one component. */
export const slimComponent = (component) => ({
  tag: component.tag,
  docs: component.docs,
  deprecated: deprecation(component.docsTags),
  props: component.props.map(slimProp),
  events: component.events.map((e) => ({
    event: e.event,
    detail: e.detail,
    bubbles: e.bubbles,
    cancelable: e.cancelable,
    composed: e.composed,
    docs: e.docs,
    deprecated: deprecation(e.docsTags),
  })),
  methods: component.methods.map((m) => ({
    name: m.name,
    signature: m.signature,
    returns: m.returns && m.returns.type,
    docs: m.docs,
    deprecated: deprecation(m.docsTags),
  })),
  slots: component.slots.map((s) => ({ name: s.name, docs: s.docs })),
  parts: component.parts.map((s) => ({ name: s.name, docs: s.docs })),
  styles: component.styles.map((s) => ({
    name: s.name,
    docs: s.docs,
    annotation: s.annotation,
  })),
});

/**
 * Reads a Stencil docs-json file and returns `{ [tag]: slimComponent }`.
 * @param {string} file path of the docs-json file
 * @param {{ include?: (tag: string) => boolean }} [options]
 */
export function readStencilDocs(file, { include = () => true } = {}) {
  if (!fs.existsSync(file)) {
    throw new Error(
      `[stencil-docs] ${file} is missing. Build the Stencil components (with the docs-json output target) before Storybook.`
    );
  }
  const { components } = JSON.parse(fs.readFileSync(file, 'utf8'));
  const docs = {};
  for (const component of components) {
    if (include(component.tag)) {
      docs[component.tag] = slimComponent(component);
    }
  }
  return docs;
}
