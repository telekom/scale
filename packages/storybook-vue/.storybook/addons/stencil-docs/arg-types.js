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

// Converts the docs-json entry of one component to Storybook argTypes.
// Only the plain argTypes format is used (`name`, `description`, `type`,
// `control`, `options`, `table`), so this file does not depend on a
// Storybook version.

import { propKind } from './element-props.js';

export const CATEGORIES = {
  props: 'properties',
  events: 'events',
  methods: 'methods',
  slots: 'slots',
  parts: 'shadow parts',
  styles: 'css custom properties',
};

const withDeprecation = (docs, deprecated) => {
  if (!deprecated) return docs || '';
  const note =
    typeof deprecated === 'string'
      ? `**Deprecated:** ${deprecated}`
      : '**Deprecated**';
  return docs ? `${note}\n\n${docs}` : note;
};

const SB_TYPES = {
  boolean: { name: 'boolean' },
  number: { name: 'number' },
  string: { name: 'string' },
  primitive: { name: 'string' },
  function: { name: 'function' },
  complex: { name: 'object' },
};

const CONTROLS = {
  boolean: { type: 'boolean' },
  number: { type: 'number' },
  string: { type: 'text' },
  primitive: { type: 'text' },
  complex: { type: 'object' },
  function: false,
};

const propArgType = (prop) => {
  const kind = propKind(prop);
  const attribute =
    prop.attr && prop.attr !== prop.name
      ? `\n\nAttribute: \`${prop.attr}\``
      : '';
  const argType = {
    name: prop.name,
    description: withDeprecation(prop.docs, prop.deprecated) + attribute,
    type:
      kind === 'enum'
        ? { name: 'enum', value: prop.options, required: !!prop.required }
        : { ...SB_TYPES[kind], required: !!prop.required },
    control:
      kind === 'enum'
        ? { type: prop.options.length > 4 ? 'select' : 'inline-radio' }
        : CONTROLS[kind],
    table: {
      category: CATEGORIES.props,
      type: { summary: prop.type },
      defaultValue:
        prop.default !== undefined ? { summary: prop.default } : undefined,
    },
  };
  if (kind === 'enum') argType.options = prop.options;
  return argType;
};

// Keys of the rows that are not props get a prefix, so they cannot replace a
// prop or story arg with the same name (e.g. the `label` prop and slot).
const rowKey = (category, name) => `${category}:${name}`;

const readOnlyRow = (category, name, description, summary) => ({
  name,
  description,
  control: false,
  table: {
    category,
    type: summary ? { summary } : undefined,
  },
});

/** Storybook argTypes for one slim docs-json component. */
export function stencilArgTypes(component) {
  const argTypes = {};
  for (const prop of component.props) {
    argTypes[prop.name] = propArgType(prop);
  }
  for (const e of component.events) {
    argTypes[rowKey('event', e.event)] = readOnlyRow(
      CATEGORIES.events,
      e.event,
      withDeprecation(e.docs, e.deprecated),
      `CustomEvent<${e.detail}>`
    );
  }
  for (const m of component.methods) {
    argTypes[rowKey('method', m.name)] = readOnlyRow(
      CATEGORIES.methods,
      `${m.name}()`,
      withDeprecation(m.docs, m.deprecated),
      m.signature
    );
  }
  for (const s of component.slots) {
    argTypes[rowKey('slot', s.name || 'default')] = readOnlyRow(
      CATEGORIES.slots,
      s.name || 'default',
      s.docs
    );
  }
  for (const p of component.parts) {
    argTypes[rowKey('part', p.name)] = readOnlyRow(
      CATEGORIES.parts,
      p.name,
      p.docs
    );
  }
  for (const s of component.styles) {
    argTypes[rowKey('css', s.name)] = readOnlyRow(
      CATEGORIES.styles,
      s.name,
      s.docs
    );
  }
  return argTypes;
}

/** True for argTypes keys that are API rows and not args (events, slots...). */
export const isApiRow = (key) => /^(event|method|slot|part|css):/.test(key);
