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

import { withArgs } from '../../../.storybook/story-helpers.js';
import ScaleIcon from './ScaleIcon.vue';
import ScaleIconLibraryExample from './ScaleIconLibraryExample.vue';
import { stencilComponent } from '../../../.storybook/addons/stencil-docs/vue.js';

const PATH =
  'M12 1c5.8 0 10.5 4.7 10.45 10.55 0 5.8-4.7 10.5-10.5 10.5-1.05 0-2.1-.15-3.05-.45l-1.45 1.45c-.35.35-.75.5-1.2.5-.9 0-1.75-.7-1.75-1.75v-2.95c-1.85-1.9-3-4.5-3-7.35C1.5 5.7 6.2 1 12 1zm0 19.5c4.95 0 9-4.05 9-9s-4.05-9-9-9-9 4.05-9 9c0 2.35.9 4.6 2.6 6.3l.45.45v3.55c0 .25.25.25.25.25.05 0 .1-.05.15-.1l2.1-2.1.85.25c.85.25 1.7.4 2.6.4zM16.25 9c.45 0 .75.35.75.75s-.35.75-.75.75h-8.7c-.4 0-.75-.35-.75-.75S7.15 9 7.55 9h8.7zm0 3.5c.45 0 .75.35.75.75s-.35.75-.75.75h-8.7c-.4 0-.75-.35-.75-.75s.35-.75.75-.75h8.7z';

export default {
  title: 'Components/Icon',
  // The API tables come from the Stencil docs-json of this tag.
  component: stencilComponent('scale-icon'),
  subcomponents: {
    'scale-icon-action-favorite': 'scale-icon-action-favorite',
  },
  argTypes: {
    size: {
      control: {
        type: 'range',
        min: 12,
        max: 128,
        step: 1,
      },
    },
    name: {
      control: {
        type: 'radio',
        options: ['profile', 'search', 'shopping-bag', 'menu'],
      },
    },
    path: {
      control: {
        type: 'select',
        options: ['', PATH],
      },
    },
    fill: {
      control: {
        type: 'color',
      },
    },
    stroke: {
      control: {
        type: 'text',
      },
    },
    styles: {
      control: { disable: true },
    },
  },
};

const Template = (args, { argTypes }) => ({
  components: { ScaleIcon },
  props: {
    label: String,
    ...ScaleIcon.props,
  },
  // Vue 2 resolved <scale-icon> to the registered ScaleIcon wrapper (it adds
  // the hidden <svg> sprite for the `name` attribute); Vue 3 treats scale-*
  // as custom elements, so name the wrapper explicitly.
  template: `
    <ScaleIcon
      :name="name"
      :path="path"
      :size="size"
      :fill="fill"
      :stroke="stroke"
      :focusable="focusable"
      :decorative="decorative"
      :accessibility-title="accessibilityTitle"
      :styles="styles"
    />
  `,
});

export const Standard = {
  name: 'Standard',
  args: {
    name: 'profile',
    accessibilityTitle: 'profile',
  },
  render: withArgs(Template),
};

export const WithPathAttribute = {
  name: 'With Path Attribute',
  args: {
    path: PATH,
    accessibilityTitle: 'feedback message',
  },
  render: withArgs(Template),
};

export const WithNameAttribute = {
  name: 'With Name Attribute',
  args: {
    name: 'shopping-bag',
    accessibilityTitle: 'shopping bag',
  },
  render: withArgs(Template),
};

export const IconLibrary = {
  name: 'Icon Library',
  args: {
    fill: '#E20074',
    selected: true,
    size: 24,
    accessibilityTitle: 'favorite',
    decorative: false,
  },
  // SB6 rendered the returned component with the args as props.
  render: (args) => ({
    components: { ScaleIconLibraryExample },
    setup: () => ({ args }),
    template: '<ScaleIconLibraryExample v-bind="args" />',
  }),
};
