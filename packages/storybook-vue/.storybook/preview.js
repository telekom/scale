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

import { setup } from '@storybook/vue3';
import { useEffect } from '@storybook/preview-api';
import { action } from '@storybook/addon-actions';
import { INITIAL_VIEWPORTS } from '@storybook/addon-viewport';
import { defineCustomElements } from '@telekom/scale-components/loader';
import { allEventNames, stencilDocs } from './addons/stencil-docs/index.js';
import { createStencilCompilerOptions } from './addons/stencil-docs/vue-compiler.js';
import { ScaleDocsContainer } from './blocks/ScaleDocsContainer.jsx';

defineCustomElements(window);

// Runtime-compiled story templates: treat scale-* as custom elements, keep
// the Vue 2 attribute semantics the stories were written for, and set arrays
// and objects as DOM properties (see addons/stencil-docs/vue-compiler.js).
const compilerOptions = createStencilCompilerOptions(stencilDocs, {
  isCustomElement: (tag) => tag.startsWith('scale-'),
});
setup((app) => {
  Object.assign(app.config.compilerOptions, compilerOptions);
});

// Every event that any Scale component emits (kebab-case and the deprecated
// camelCase variants). They all bubble and are composed, so one listener on
// the story root catches events from nested components too.
const SCALE_EVENTS = allEventNames();

const withScaleActions = (storyFn, context) => {
  const { canvasElement, parameters } = context;
  const events = [
    ...SCALE_EVENTS,
    ...((parameters.scaleActions && parameters.scaleActions.extra) || []),
  ];
  useEffect(() => {
    if (!canvasElement || parameters.scaleActions?.disable) return undefined;
    const handlers = events.map((name) => {
      const log = action(name);
      const handler = (event) => {
        const source = event.target && event.target.localName;
        log(event.detail !== undefined ? event.detail : null, { source });
      };
      // Capture phase: components that stop propagation still log the event.
      canvasElement.addEventListener(name, handler, true);
      return [name, handler];
    });
    return () =>
      handlers.forEach(([name, handler]) =>
        canvasElement.removeEventListener(name, handler, true)
      );
  }, [canvasElement]);
  return storyFn();
};

// Apply the color mode picked in the toolbar. Without a pick, the page keeps
// following `prefers-color-scheme` (the visual tests depend on this).
const withColorMode = (storyFn, { globals }) => {
  const mode = globals.colorMode;
  useEffect(() => {
    if (mode === 'light' || mode === 'dark') {
      document.body.dataset.mode = mode;
    }
  }, [mode]);
  return storyFn();
};

export const decorators = [withScaleActions, withColorMode];

// Storybook 6 argTypes put `options` inside `control` and used
// `control: { type: null }` to hide a control. Storybook 8 wants `options` on
// the argType and `control: false`.
const migrateArgTypes = (context) => {
  const argTypes = { ...context.argTypes };
  for (const [name, argType] of Object.entries(argTypes)) {
    const control = argType && argType.control;
    if (!control || typeof control !== 'object') continue;
    if (control.type === null) {
      argTypes[name] = { ...argType, control: false };
    } else if (control.options && !argType.options) {
      const { options, ...rest } = control;
      argTypes[name] = { ...argType, options, control: rest };
    }
  }
  return argTypes;
};

export const argTypesEnhancers = [migrateArgTypes];

export const globalTypes = {
  locale: { description: 'Documentation language' },
  colorMode: { description: 'Color mode' },
};

export const initialGlobals = {
  locale: 'en',
};

export const parameters = {
  viewport: { viewports: INITIAL_VIEWPORTS },
  controls: { expanded: true, sort: 'requiredFirst' },
  actions: { disable: false },
  docs: {
    container: ScaleDocsContainer,
    source: { state: 'closed' },
    canvas: { sourceState: 'none' },
    toc: false,
  },
  options: {
    storySort: {
      method: 'alphabetical',
      order: [
        'Scale Design System',
        'About Scale',
        'FAQ',
        'New Release',
        ['Release Notes', 'Sketch Library Update'],
        'Setup & Info',
        [
          'Getting Started For Designers',
          'Getting Started For Developers',
          'Scale and Vue',
          'Scale and Angular',
          'Scale and React',
          'Scale and AI Agents',
          'Accessibility',
          'Browser Support',
        ],
        'Guidelines',
        [
          'Design Tokens',
          'Light and Dark Mode',
          'Customization and Themes',
          'Grid',
          'Spacings',
          'Typography',
          'Colors',
          'Shadows',
        ],
        'Update History',
        ['Design', 'Development'],
        'Components',
        'Beta Components',
        'Deprecated Components',
        'Contact',
        'Legal',
        ['Disclaimer', 'Legal Notice', 'Privacy'],
      ],
    },
  },
};

export const tags = [];
