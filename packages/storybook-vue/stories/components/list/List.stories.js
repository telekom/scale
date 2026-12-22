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
import ScaleList from './ScaleList.vue';
import ScaleListItem from './ScaleListItem.vue';

export default {
  title: 'Components/List',
  component: ScaleList,
  argTypes: {
    ordered: {
      control: { type: 'boolean' },
    },
    styles: {
      control: { type: 'string', disable: true },
    },
  },
};

const Template = (args, { argTypes }) => ({
  props: {
    ...ScaleList.props,
  },
  template: `
    <scale-list :ordered="ordered">
      <scale-list-item>Lorem ipsum dolor</scale-list-item>
      <scale-list-item>Sit amet
        <scale-list :ordered="ordered">
          <scale-list-item>Elementum nibh</scale-list-item>
          <scale-list-item>Penatibus et magnis
            <scale-list :ordered="ordered">
              <scale-list-item>Nulla facilisi</scale-list-item>
              <scale-list-item>Aliquam etiam</scale-list-item>
            </scale-list>
          </scale-list-item>
        </scale-list>
      </scale-list-item>
      <scale-list-item>Consetetur sadipscing</scale-list-item>
    </scale-list>
  `,
});

const TemplateCustomIcon = (args) => ({
  props: {
    ...ScaleList.props,
  },
  template: `
    <scale-list :ordered="ordered">
      <scale-list-item marker="false"><scale-icon-navigation-right size="16" decorative /> Lorem ipsum dolor</scale-list-item>
      <scale-list-item marker="false"><scale-icon-navigation-right size="16" decorative /> Sit amet</scale-list-item>
      <scale-list-item marker="false"><scale-icon-navigation-right size="16" decorative /> Consetetur sadipscing</scale-list-item>
    </scale-list>
  `,
});

export const Ordered = {
  name: 'Ordered',
  args: { ordered: true },
  render: withArgs(Template),
};

export const Unordered = {
  name: 'Unordered',
  args: { ordered: false },
  render: withArgs(Template),
};

export const UnorderedWithCustomIcon = {
  name: 'Unordered With Custom Icon',
  args: { ordered: false },
  render: withArgs(TemplateCustomIcon),
};
