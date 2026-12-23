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

const ScaleBreadcrumb = stencilComponent('scale-breadcrumb');

export default {
  title: 'Components/Breadcrumb',
  component: ScaleBreadcrumb,
  argTypes: {
    separator: {
      control: { type: 'text' },
    },
  },
};

const Template = (args, { argTypes }) => ({
  components: { ScaleBreadcrumb },
  props: {
    label: String,
    ...ScaleBreadcrumb.props,
  },
  template: `
    <scale-breadcrumb
      :separator="separator"
      :styles="styles"
    >
      <a href="#1">Home</a>
      <a href="#2">Page 1</a>
      <a href="#2">Page 2</a>
      <a href="#3">Current Page</a>
      <span v-if="separator === true" slot="separator">
        <scale-icon-navigation-right size={12} color="#6B6B6B"></scale-icon-navigation-right>
      </span>
    </scale-breadcrumb>
  `,
});

export const Standard = {
  name: 'Standard',
  args: {},
  render: withArgs(Template),
};
