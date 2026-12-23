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

const ScaleRadioButtonGroup = stencilComponent('scale-radio-button-group');
const ScaleRadioButton = stencilComponent('scale-radio-button');

export default {
  title: 'Components/Radio Button Group',
  component: ScaleRadioButtonGroup,
  subcomponents: {
    'scale-radio-button': 'scale-radio-button',
  },
  argTypes: {
    status: {
      description: 'DEPRECATED - invalid should replace status',
    },
  },
};

const Template = (args, context) => ({
  props: {
    groupName: { default: 'example' },
    itemProps: { default: {} },
    ...ScaleRadioButtonGroup.props,
  },
  data() {
    return {
      items: Array.from({ length: 3 }, (_, i) => ({
        id: `choice-${i}`,
        label: 'Radio Label',
        value: i,
      })),
    };
  },
  template: `
    <scale-radio-button-group
      :label="label"
      :invalid="invalid"
      :helper-text="helperText"
      :status="status"
    >
      <scale-radio-button
        v-for="(item, index) in items"
        :key="item.id"
        :input-id="item.id"
        :name="groupName"
        :value="item.value"
        :label="item.label"
        :checked="itemProps[index]?.checked"
        :invalid="itemProps[index]?.invalid"
        :helper-text="itemProps[index]?.helperText"
        :disabled="itemProps[index]?.disabled"
        :status="status"
      ></scale-radio-button>
    </scale-radio-button-group>
  `,
});

export const Standard = {
  name: 'Standard',
  args: {
    label: 'Group Label',
    groupName: 'standard',
  },
  parameters: {
    controls: {
      exclude: ['groupName'],
    },
  },
  render: withArgs(Template),
};

export const HelperText = {
  name: 'Helper Text',
  args: {
    label: 'Group Label',
    groupName: 'helper-text',
    helperText: 'Make sure to fill this',
  },
  render: withArgs(Template),
};

export const Error = {
  name: 'Error',
  args: {
    label: 'Group Label',
    groupName: 'error',
    invalid: true,
    helperText: 'Something is wrong',
    itemProps: {
      0: {
        invalid: true,
        checked: true,
        helperText: 'Error message',
      },
    },
  },
  render: withArgs(Template),
};

export const Disabled = {
  name: 'Disabled',
  args: {
    label: 'Group Label',
    groupName: 'disabled',
    itemProps: {
      0: {
        disabled: true,
      },
    },
  },
  render: withArgs(Template),
};
