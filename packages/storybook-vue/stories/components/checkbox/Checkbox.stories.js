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

const ScaleCheckbox = stencilComponent('scale-checkbox');

export default {
  title: 'Components/Checkbox',
  component: ScaleCheckbox,
  argTypes: {
    status: {
      description: 'DEPRECATED - invalid should replace status',
    },
  },
};

const Template = (args, { argTypes }) => ({
  props: {
    label: String,
    ...ScaleCheckbox.props,
  },
  template: `
    <scale-checkbox
      :name="name"
      :label="label"
      :helper-text="helperText"
      :invalid="invalid"
      :disabled="disabled"
      :checked="checked"
      :indeterminate="indeterminate"
      :value="value"
      :input-id="inputId"
      :required="required"
      :hide-label="hideLabel"
      :status="status"
      :styles="styles"
    ></scale-checkbox>
  `,
});

export const Standard = {
  name: 'Standard',
  args: {
    label: 'Checkbox',
  },
  render: withArgs(Template),
};

export const StandardDisabled = {
  name: 'Standard Disabled',
  args: {
    label: 'Standard Disabled',
    disabled: true,
  },
  render: withArgs(Template),
};

export const Selected = {
  name: 'Selected',
  args: {
    label: 'Selected',
    checked: true,
  },
  render: withArgs(Template),
};

export const SelectedDisabled = {
  name: 'Selected Disabled',
  args: {
    label: 'Selected Disabled',
    checked: true,
    disabled: true,
  },
  render: withArgs(Template),
};

export const Indeterminate = {
  name: 'Indeterminate',
  args: {
    label: 'Indeterminate',
    indeterminate: true,
  },
  render: withArgs(Template),
};

export const HelperText = {
  name: 'Helper Text',
  args: {
    label: 'Helper Text',
    helperText: 'Make sure to check this',
  },
  render: withArgs(Template),
};

export const Error = {
  name: 'Error',
  args: {
    label: 'Standard with error',
    invalid: true,
    helperText: 'This is the error message',
  },
  render: withArgs(Template),
};

export const CustomLabel = {
  name: 'Custom Label',
  args: {},
  render: withArgs(() => ({
    template: `
        <scale-checkbox>
          <span style="display: flex; align-items: center">
            Custom label &nbsp;<scale-icon-alert-imprint-dataprivacy></scale-icon-alert-imprint-dataprivacy>
          </span>
        </scale-checkbox>
      `,
  })),
};
