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

const ScaleTextArea = stencilComponent('scale-textarea');

export default {
  title: 'Components/Text Area',
  component: ScaleTextArea,
  argTypes: {
    resize: {
      control: {
        type: 'select',
        options: ['unset', 'none', 'vertical', 'horizontal'],
      },
    },
  },
};

const Template = (args, { argTypes }) => ({
  components: { ScaleTextArea },
  props: ScaleTextArea.props,
  template: `
    <ScaleTextArea
      :name="name"
      :label="label"
      :rows="rows"
      :cols="cols"
      :helper-text="helperText"
      :invalid="invalid"
      :min-length="minLength"
      :max-length="maxLength"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      :required="required"
      :counter="counter"
      :resize="resize"
      :value="value"
      :input-id="inputId"
      :transparent="transparent"
      :input-autofocus="inputAutofocus"
      :status="status"
      :variant="variant"
    ></ScaleTextArea>
  `,
});

export const Standard = {
  name: 'Standard',
  args: {
    label: 'Textarea',
    rows: 3,
    resize: 'vertical',
  },
  render: withArgs(Template),
};

export const Placeholder = {
  name: 'Placeholder',
  args: {
    label: 'Placeholder',
    placeholder: 'this is the placeholder',
  },
  render: withArgs(Template),
};

export const HelperText = {
  name: 'Helper Text',
  args: {
    helperText: 'Make sure to fill this',
    label: 'Helper Text',
  },
  render: withArgs(Template),
};

export const WithError = {
  name: 'With Error',
  args: {
    label: 'With Error',
    invalid: true,
    helperText: 'Something is wrong',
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

export const ReadOnly = {
  name: 'Read Only',
  args: {
    label: 'Read only',
    readonly: true,
    value: 'This cannot be changed',
  },
  render: withArgs(Template),
};

export const MaxLengthWithCounter = {
  name: 'Max Length With Counter',
  args: {
    label: 'Max Length With Counter',
    maxLength: 10,
    counter: true,
  },
  render: withArgs(Template),
};

export const MoreRows = {
  name: 'More rows',
  args: {
    label: 'More rows',
    rows: 10,
  },
  render: withArgs(Template),
};
