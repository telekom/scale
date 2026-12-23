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

// Vue 3 wrapper components made from the docs-json data:
//
//   const ScaleTextField = stencilComponent('scale-text-field');
//   <ScaleTextField label="Name" :value="value" @scale-change="onChange" />
//
// - Props: every Stencil prop, by its property name. Boolean props are not
//   cast to `false` when they are absent, so the element keeps its default.
// - Values: set as attribute or DOM property by the rules in
//   ./element-props.js (arrays and objects as properties, `false` removes
//   the attribute...).
// - Events: each Stencil event is emitted again as a Vue event with the
//   `CustomEvent` as payload. The deprecated camelCase twin of an event is
//   not emitted again, so a Vue listener does not run twice.
// - Slots: the default slot and named slots (`<template #header>`); the
//   nodes of a named slot get the `slot` attribute.
// - Methods: exposed on the component instance (template ref), they call
//   the element method.
// - `inheritAttrs`: class, style, id, aria-* and native listeners go to the
//   element.

import { cloneVNode, h, isVNode, ref, Text } from 'vue';
import { STENCIL_TAG, componentDocs } from './index.js';
import { bindingFor } from './element-props.js';

const propOptions = (prop) =>
  prop.valueTypes &&
  prop.valueTypes.length === 1 &&
  prop.valueTypes[0] === 'boolean'
    ? { type: Boolean, default: undefined }
    : { type: null, default: undefined };

// Events to emit again. `scaleChange` is skipped when `scale-change` exists.
const vueEvents = (docs) => {
  const names = docs.events.map((e) => e.event);
  const kebab = new Set(names.filter((n) => n.includes('-')));
  return names.filter(
    (n) =>
      n.includes('-') ||
      !kebab.has(n.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`))
  );
};

// `onScale-change` would be read as `scale-change` by Vue, but `onScaleChange`
// also as `scale-change`. `on:` keeps the exact event name.
const listenerKey = (event) => `on:${event}`;

const withSlotName = (nodes, name) =>
  nodes.map((node) => {
    if (!isVNode(node) || node.type === Text) {
      return h('span', { slot: name }, [node]);
    }
    return cloneVNode(node, { slot: name });
  });

/**
 * Vue component for a Stencil element.
 * `options.props` adds story-only props or replaces the generated definition
 * of a prop, e.g. to give it a story default:
 *
 *   stencilComponent('scale-rating-stars', {
 *     props: { rating: { type: Number, default: 3 } },
 *   });
 *
 * Other `options` are merged into the component definition.
 * @param {string} tag
 */
export function stencilComponent(
  tag,
  { props: extraProps = {}, ...options } = {}
) {
  const docs = componentDocs(tag);
  if (!docs) {
    throw new Error(`[stencil-docs] no docs-json entry for <${tag}>.`);
  }
  const events = vueEvents(docs);
  return {
    // The tag as name: the Controls tabs and the source snippets show it.
    name: tag,
    [STENCIL_TAG]: tag,
    props: {
      ...Object.fromEntries(docs.props.map((p) => [p.name, propOptions(p)])),
      ...extraProps,
    },
    emits: events,
    setup(props, { emit, slots, expose }) {
      const element = ref(null);
      expose(
        Object.fromEntries(
          docs.methods.map((m) => [
            m.name,
            (...args) => element.value && element.value[m.name](...args),
          ])
        )
      );
      const listeners = Object.fromEntries(
        events.map((event) => [listenerKey(event), (e) => emit(event, e)])
      );
      return () => {
        const elementProps = { ref: element, ...listeners };
        for (const prop of docs.props) {
          const value = props[prop.name];
          if (value === undefined) continue;
          const binding = bindingFor(prop, prop.name, value);
          if ('property' in binding) {
            elementProps[`.${binding.property}`] = binding.value;
          } else {
            elementProps[`^${binding.attribute}`] = binding.value;
          }
        }
        const children = [];
        for (const [name, slot] of Object.entries(slots)) {
          const nodes = slot() || [];
          children.push(
            ...(name === 'default' ? nodes : withSlotName(nodes, name))
          );
        }
        return h(tag, elementProps, children);
      };
    },
    ...options,
  };
}
