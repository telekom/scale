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
import { stencilComponent } from '../../../.storybook/addons/stencil-docs/vue.js';

const ScaleTag = stencilComponent('scale-tag');

export default {
  title: 'Components/Tag',
  component: ScaleTag,
  argTypes: {
    size: {
      control: { type: 'select', options: ['default', 'small'] },
    },
    label: {
      control: { type: 'text' },
    },
    color: {
      control: {
        type: 'select',
        options: [
          'cyan',
          'yellow',
          'green',
          'orange',
          'red',
          'violet',
          'brown',
          'olive',
          'teal',
          'standard',
        ],
      },
    },
    type: {
      control: {
        type: 'select',
        options: ['strong', 'standard'],
      },
    },
    styles: {
      control: { disable: true },
    },
  },
};

const Template = (args, { argTypes }) => ({
  props: {
    label: String,
    ...ScaleTag.props,
  },
  template: `
    <scale-tag
      :disabled="disabled"
      :dismissable="dismissable"
      :href="href"
      :size="size"
      :target="target"
      :color="color"
      :type="type"
    >
    {{ label }}
    </scale-tag>
  `,
});

const TemplateInteractive = (args, { argTypes }) => ({
  template: `
      <ul aria-label="colors" style="display: flex; list-style: none; padding: 0;">
          <li v-for="color in colors" :key="color" style="margin-right: 4px;">
            <scale-tag
                dismissable="true"
                type="strong"
                v-bind:color=color
                v-bind:dismiss-text="'Remove ' + color + ' from the list'"
                @scale-close="removeColor(color)"
            >
                {{color}}
            </scale-tag>
            <div style="height: 10px"/>
             <scale-tag
                dismissable="true"
                type="standard"
                v-bind:color=color
                v-bind:dismiss-text="'Remove ' + color + ' from the list'"
                @scale-close="removeColor(color)"
            >
                {{color}}
            </scale-tag>
          </li>
      </ul>
  `,
  methods: {
    removeColor(color) {
      this.colors = this.colors.filter((x) => x !== color);
      setTimeout(() => {
        const tag = this.$el.querySelector(
          ':is(#root, #storybook-root) > ul > li > scale-tag'
        );
        tag && tag.shadowRoot.querySelector('span > button').focus();
      });
    },
  },
  data: () => ({
    colors: [
      'standard',
      'cyan',
      'yellow',
      'green',
      'orange',
      'red',
      'violet',
      'brown',
      'olive',
      'teal',
    ],
  }),
});

export const Standard = {
  name: 'Standard',
  args: {
    label: 'A tag',
  },
  render: withArgs(Template),
};

export const DismissableTag = {
  name: 'Dismissable tag',
  args: {
    label: 'Dismissable tag',
    dismissable: true,
  },
  render: withArgs(Template),
};

export const SmallTag = {
  name: 'Small tag',
  args: {
    label: 'Small tag',
    size: 'small',
  },
  render: withArgs(Template),
};

export const SmallDismissableTag = {
  name: 'Small dismissable tag',
  args: {
    label: 'Small dismissable tag',
    size: 'small',
    dismissable: true,
  },
  render: withArgs(Template),
};

export const DisabledDismissableTag = {
  name: 'Disabled dismissable tag',
  args: {
    label: 'Disabled dismissable tag',
    disabled: true,
    dismissable: true,
  },
  render: withArgs(Template),
};

export const Colors = {
  name: 'Colors',
  render: withArgs(TemplateInteractive),
};

export const ColorStandardTag = {
  name: 'Color standard tag',
  args: {
    label: 'Color standard tag',
    color: 'red',
  },
  render: withArgs(Template),
};

export const ColorStrongTag = {
  name: 'Color strong tag',
  args: {
    label: 'Color strong tag',
    color: 'red',
    type: 'strong',
  },
  render: withArgs(Template),
};
