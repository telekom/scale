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

const ScaleDropDown = stencilComponent('scale-dropdown');

export default {
  title: 'Deprecated Components/Dropdown',
  component: ScaleDropDown,
  argTypes: {
    size: {
      table: {
        type: { summary: 'string' },
      },
      description: `(optional) DEPRECATED - css overwrite should replace size`,
      control: { type: null },
    },
  },
};

const Template = (args, { argTypes }) => ({
  components: { ScaleDropDown },
  props: ScaleDropDown.props,
  template: `
    <scale-dropdown
      :name="name"
      :label="label"
      :helper-text="helperText"
      :invalid="invalid"
      :variant="variant"
      :disabled="disabled"
      :required="required"
      :value="value"
      :input-id="inputId"
      :visible-size="visibleSize"
      :controlled="controlled"
    >
      <option value="1">Category 1</option>
      <optgroup label="Category Group">
        <option value="2">Category 2</option>
      </optgroup>
      <optgroup label="Category Group 2">
        <option value="3">Category 3</option>
      </optgroup>
      <scale-icon-content-calendar v-if="label === 'With Custom Icon'" slot="icon" size="20"></scale-icon-content-calendar>
    </scale-dropdown>
  `,
});

export const Standard = {
  name: 'Standard',
  args: {
    label: 'Select',
  },
  render: withArgs(Template),
};

export const Disabled = {
  name: 'Disabled',
  args: {
    label: 'Disabled',
    disabled: true,
  },
  render: withArgs(Template),
};

export const Error = {
  name: 'Error',
  args: {
    label: 'Error',
    invalid: true,
    helperText: 'Something went wrong...',
  },
  render: withArgs(Template),
};

export const Success = {
  name: 'Success',
  args: {
    label: 'Success',
    variant: 'success',
    helperText: 'Something went successful...',
  },
  render: withArgs(Template),
};

export const Warning = {
  name: 'Warning',
  args: {
    label: 'Warning',
    variant: 'warning',
    helperText: 'Something with warning...',
  },
  render: withArgs(Template),
};

export const WithCustomIcon = {
  name: 'With Custom Icon',
  args: {
    label: 'With Custom Icon',
  },
  render: withArgs(Template),
};
