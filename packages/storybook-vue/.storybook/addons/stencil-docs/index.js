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

// Browser entry of the addon. Stories and blocks import from here.

import stencilDocs from 'virtual:stencil-docs';
import { stencilArgTypes } from './arg-types.js';

export { stencilDocs };
export { stencilArgTypes, isApiRow, CATEGORIES } from './arg-types.js';
export * from './element-props.js';

/** Property on a framework wrapper component that names its Stencil tag. */
export const STENCIL_TAG = '__stencilTag';

/**
 * Stencil tag of a story `component` (or subcomponent): a tag name string,
 * or a wrapper component with a `__stencilTag` property.
 */
export const tagOf = (component) => {
  if (typeof component === 'string') return component;
  if (component && typeof component === 'object') {
    return component[STENCIL_TAG];
  }
  if (typeof component === 'function') return component[STENCIL_TAG];
  return undefined;
};

/** Slim docs-json entry of a tag, or of a story `component`. */
export const componentDocs = (componentOrTag) => {
  const tag = tagOf(componentOrTag);
  return tag ? stencilDocs[tag] : undefined;
};

/** Every event name of every component (for an actions decorator). */
export const allEventNames = () => [
  ...new Set(
    Object.values(stencilDocs).flatMap((c) => c.events.map((e) => e.event))
  ),
];

/** `parameters.docs.extractArgTypes` for Stencil components. */
export const extractArgTypes = (component) => {
  const docs = componentDocs(component);
  return docs ? stencilArgTypes(docs) : null;
};

/** `parameters.docs.extractComponentDescription` for Stencil components. */
export const extractComponentDescription = (component) => {
  const docs = componentDocs(component);
  return (docs && docs.docs) || null;
};
