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

const ScaleTextField = stencilComponent('scale-text-field');

export default {
  title: 'Components/Text Field',
  component: ScaleTextField,
  argTypes: {
    resize: {
      control: {
        type: 'select',
        options: ['unset', 'none', 'vertical', 'horizontal'],
      },
    },
    type: {
      control: {
        type: 'select',
        options: [
          'email',
          'hidden',
          'number',
          'password',
          'tel',
          'text',
          'date',
          'month',
          'week',
          'time',
          'datetime-local',
        ],
      },
    },
    inputModeType: {
      control: {
        type: 'select',
        options: [
          'none',
          'text',
          'decimal',
          'numeric',
          'tel',
          'search',
          'email',
          'url',
        ],
      },
    },
    size: {
      table: {
        type: { summary: 'string' },
      },
      description: `(optional) DEPRECATED - css overwrite should replace size`,
      control: { type: null },
    },
    ariaDetailedId: {
      table: {
        type: { summary: 'string' },
      },
      description: `(optional) Id of the element with additional information, will be used as aria-details. In case helperText is not provided, will be used as aria-describedBy`,
      control: { type: null },
    },
    status: {
      description: 'DEPRECATED - invalid should replace status ',
    },
  },
};

const ICON =
  'M16.471,8.321 L12.613594,0.502886112 L8.755,8.321 L0.126435258,9.57533801 L6.37,15.66 L4.89610548,24.2548735 L12.613,20.197 L20.3310826,24.2548735 L18.856,15.66 L25.1007528,9.57533801 L16.471,8.321 Z M9.41891527,9.23556376 L12.613,2.761 L15.8082728,9.23556376 L22.951,10.273 L17.7826928,15.3122039 L19.003,22.427 L12.613594,19.067774 L6.223,22.427 L7.44449521,15.3122039 L2.275,10.273 L9.41891527,9.23556376 Z';

const Template = (args, { argTypes }) => ({
  components: { ScaleTextField },
  props: {
    label: String,
    ...ScaleTextField.props,
  },
  template: `
  <div style="padding: 20px 0 20px 0;">
    <ScaleTextField
      :name="name"
      :type="type"
      :input-mode-type="inputModeType"
      :label="label"
      :helper-text="helperText"
      :invalid="invalid"
      :variant="variant"
      :max-length="maxLength"
      :min-length="minLength"
      :max="max"
      :min="min"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      :required="required"
      :counter="counter"
      :value="value"
      :aria-detailed-id="ariaDetailedId"
      :input-id="inputId"
      :input-autofocus="inputAutofocus"
      :input-autocomplete="inputAutocomplete"
      :experimental-controlled="experimentalControlled"
      :hide-label-visually="hideLabelVisually"
    ></ScaleTextField>
    </div>
  `,
});

const StorySectionsTemplate = (args, { argTypes }) => ({
  components: { ScaleTextField },
  props: {
    label: String,
    ...ScaleTextField.props,
  },
  template: `
    <ScaleTextField
      :name="name"
      :type="type"
      :input-mode-type="inputModeType"
      :label="label"
      :helper-text="helperText"
      :invalid="invalid"
      :variant="variant"
      :max-length="maxLength"
      :min-length="minLength"
      :max="max"
      :min="min"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      :required="required"
      :counter="counter"
      :value="value"
      :input-id="inputId"
      :input-autofocus="inputAutofocus"
      :input-autocomplete="inputAutocomplete"
      :experimental-controlled="experimentalControlled"
    ></ScaleTextField>
  `,
});

export const Standard = {
  name: 'Standard',
  args: {
    label: 'An input',
  },
  render: withArgs(Template),
};

export const TextWithEvents = {
  name: 'Text With Events',
  args: {
    label: 'Text With Events',
  },
  render: withArgs(StorySectionsTemplate),
};

export const Placeholder = {
  name: 'Placeholder',
  args: {
    label: 'Placeholder',
    placeholder: 'this is the placeholder',
  },
  render: withArgs(StorySectionsTemplate),
};

export const HelperText = {
  name: 'Helper Text',
  args: {
    label: 'Helper Text',
    helperText: 'Make sure to fill this',
  },
  render: withArgs(StorySectionsTemplate),
};

export const WithError = {
  name: 'With Error',
  args: {
    label: 'With Error',
    invalid: true,
    helperText: 'Something is wrong',
  },
  render: withArgs(StorySectionsTemplate),
};

export const WithWarning = {
  name: 'With Warning',
  args: {
    label: 'With Warning',
    variant: 'warning',
    helperText: 'Something with warning',
  },
  render: withArgs(StorySectionsTemplate),
};

export const WithSuccess = {
  name: 'With Success',
  args: {
    label: 'With Success',
    variant: 'success',
    helperText: 'Something is successful',
  },
  render: withArgs(StorySectionsTemplate),
};

export const Disabled = {
  name: 'Disabled',
  args: {
    label: 'Disabled',
    disabled: true,
  },
  render: withArgs(StorySectionsTemplate),
};

export const ReadOnly = {
  name: 'Read Only',
  args: {
    label: 'Read only',
    readonly: true,
    value: 'This cannot be changed',
  },
  render: withArgs(StorySectionsTemplate),
};

export const MaxLengthWithCounter = {
  name: 'Max Length With Counter',
  args: {
    label: 'Max Length With Counter',
    maxLength: 10,
    counter: true,
  },
  render: withArgs(StorySectionsTemplate),
};
