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

import { computed } from 'vue';
import { action } from '@storybook/addon-actions';
import { isApiRow } from './addons/stencil-docs/arg-types.js';

// In Storybook 6 (Vue 2) a story component got its args as props, so story
// templates use args directly: `<scale-button :size="size">`.
// The Storybook 8 Vue 3 renderer renders the story component without props.
// `withArgs(Template)` exposes every arg as a reactive template binding again
// (and as `args`). The default of a declared prop applies when the arg is
// undefined, like a Vue prop default. Undeclared args do not fall through to
// the root element as attributes, as in Vue 2 Storybook.

const propDefault = (definition) => {
  if (
    !definition ||
    typeof definition !== 'object' ||
    Array.isArray(definition)
  ) {
    return undefined;
  }
  if (!('default' in definition)) return undefined;
  const value = definition.default;
  const isFactory = typeof value === 'function' && definition.type !== Function;
  return isFactory ? value() : value;
};

const adapt = (story, args, argTypes) => {
  if (!story || typeof story !== 'object') return story;
  const { props, setup, ...options } = story;
  const declared = Array.isArray(props)
    ? Object.fromEntries(props.map((name) => [name, undefined]))
    : props || {};
  // Events, methods, slots... of the Stencil API are table rows, not args.
  const names = new Set(
    [
      ...Object.keys(argTypes || {}),
      ...Object.keys(args || {}),
      ...Object.keys(declared),
    ].filter((name) => !isApiRow(name))
  );
  return {
    ...options,
    inheritAttrs: false,
    setup(...setupArgs) {
      const bindings = {};
      for (const name of names) {
        const fallback = propDefault(declared[name]);
        bindings[name] = computed(() =>
          args[name] === undefined ? fallback : args[name]
        );
      }
      const own = setup ? setup(...setupArgs) : undefined;
      if (typeof own === 'function') return own;
      // `action` keeps old `@click="action('...')"` template handlers valid.
      return { action, args, ...bindings, ...(own || {}) };
    },
  };
};

/** Wraps a Storybook 6 style Vue story function: `render: withArgs(Template)` */
export const withArgs = (storyFn) => (args, context) =>
  adapt(storyFn(args, context), args, context.argTypes);
