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

// How a value gets to a Stencil element, decided from the docs-json entry of
// the prop. No framework code here: the Vue wrapper and the Vue template
// transform use these rules, and a wrapper for another framework can too.
//
// - Strings and numbers are set as attributes, like in plain HTML.
// - `true` sets an empty attribute. `false` removes the attribute, but a prop
//   whose default is `true` gets the attribute value "false" (Stencil reads it
//   as `false`), else the element would keep its default.
// - Arrays, objects and functions are set as DOM properties: an attribute can
//   only hold a string.
// - `undefined` and `null` remove the attribute, so the element keeps the
//   default of the prop.

const PRIMITIVE = new Set(['string', 'number', 'boolean']);

const kebab = (name) => name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
const camel = (name) => name.replace(/-([a-z])/g, (_, c) => c.toUpperCase());

/**
 * Kind of a prop:
 * `boolean`, `number`, `string`, `enum` (union of literals), `primitive`
 * (union of primitive types, e.g. `boolean | string`), `function` or `complex`.
 */
export const propKind = (prop) => {
  if (prop.options) return 'enum';
  const types = prop.valueTypes || [];
  if (types.length === 1 && PRIMITIVE.has(types[0])) return types[0];
  if (types.length > 0 && types.every((t) => PRIMITIVE.has(t))) {
    return 'primitive';
  }
  if (types.some((t) => /=>/.test(t))) return 'function';
  return 'complex';
};

/** True when the prop can take values that an attribute cannot hold. */
export const acceptsObjects = (prop) =>
  !prop.attr || ['complex', 'function'].includes(propKind(prop));

export const defaultsToTrue = (prop) =>
  propKind(prop) === 'boolean' && prop.default === 'true';

/** Finds a prop by its property name (`iconOnly`) or attribute (`icon-only`). */
export const findProp = (component, name) => {
  if (!component) return undefined;
  const asCamel = camel(name);
  return component.props.find(
    (p) => p.name === name || p.name === asCamel || p.attr === name
  );
};

/** Attribute value for a primitive value, `null` removes the attribute. */
export const toAttributeValue = (prop, value) => {
  if (value === undefined || value === null) return null;
  if (value === true) return '';
  if (value === false) {
    return prop && defaultsToTrue(prop) ? 'false' : null;
  }
  return String(value);
};

const isObjectValue = (value) =>
  value !== null && (typeof value === 'object' || typeof value === 'function');

/**
 * How to set one value on the element.
 * @returns {{ attribute: string, value: string | null } | { property: string, value: unknown }}
 */
export const bindingFor = (prop, name, value) => {
  if (isObjectValue(value) || (prop && !prop.attr && value != null)) {
    return { property: prop ? prop.name : camel(name), value };
  }
  return {
    attribute: prop && prop.attr ? prop.attr : kebab(name),
    value: toAttributeValue(prop, value),
  };
};

export { kebab, camel };
