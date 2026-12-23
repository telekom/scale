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
import ScaleTabNav from './ScaleTabNav.vue';
import { stencilComponent } from '../../../.storybook/addons/stencil-docs/vue.js';

const TabHeader = stencilComponent('scale-tab-header');
const TabPanel = stencilComponent('scale-tab-panel');

export default {
  title: 'Components/Tab Navigation',
  // The API tables come from the Stencil docs-json of this tag.
  component: stencilComponent('scale-tab-nav'),
  subcomponents: {
    'scale-tab-header': 'scale-tab-header',
    'scale-tab-panel': 'scale-tab-panel',
  },
  argTypes: {
    styles: {
      table: {
        type: { summary: 'string' },
      },
      description: `(optional) Injected styles`,
      control: { type: null },
    },
    size: {
      table: {
        type: { summary: 'string' },
      },
      description: `(optional) size`,
      control: { type: 'select', options: ['large', 'small'] },
    },
    small: {
      table: {
        type: { summary: 'Boolean' },
      },
      description: `(optional) DEPRECATED - size should replace small`,
      control: { type: null },
    },
  },
};

// Vue 2 resolved `<scale-tab-nav>` to the registered ScaleTabNav wrapper
// (tabs and panels). Vue 3 treats `scale-*` tags as custom elements, so the
// template uses the wrapper by name.
const Template = (args, { argTypes }) => ({
  components: { ScaleTabNav },
  props: ScaleTabNav.props,
  template: `
    <ScaleTabNav :disabled="disabled ? true : false" :preselected="preselected ? true : false" :size="size" :with-icon="withIcon"></ScaleTabNav>
  `,
});

export const TextIcon = {
  name: 'Text & Icon',
  args: { size: 'small' },
  render: withArgs(Template),
};

export const TextOnly = {
  name: 'Text Only',
  args: { withIcon: false, size: 'small' },
  render: withArgs(Template),
};

export const DisabledTabs = {
  name: 'Disabled Tabs',
  args: { disabled: true, withIcon: false, size: 'small' },
  render: withArgs(Template),
};

export const PreselectedTab = {
  name: 'Preselected Tab',
  args: { preselected: true, withIcon: false, size: 'small' },
  render: withArgs(Template),
};

export const LargeTextIcon = {
  name: 'Large, Text & Icon',
  args: { size: 'large' },
  render: withArgs(Template),
};

export const LargeTextOnly = {
  name: 'Large, Text Only',
  args: { size: 'large', withIcon: false },
  render: withArgs(Template),
};
