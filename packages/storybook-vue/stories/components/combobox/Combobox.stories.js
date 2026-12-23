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

const ScaleCombobox = stencilComponent('scale-combobox', {
  props: {
    // Story default that differs from the component default.
    allowCustom: { type: Boolean, default: true },
  },
});

export default {
  title: 'Components/Combobox',
  component: ScaleCombobox,
  argTypes: {
    disabled: {
      control: { type: 'boolean' },
    },
    invalid: {
      control: { type: 'boolean' },
    },
    allowCustom: {
      control: { type: 'boolean' },
    },
    filterFunction: {
      control: { type: null },
      description:
        'Custom filtering function with signature (option: string, query: string) => boolean',
    },
  },
  // Storybook 6 took these initial args from the prop defaults of
  // ScaleCombobox.vue (scale-combobox itself defaults allowCustom to false).
  args: { allowCustom: true, helperText: '' },
};

const Template = () => ({
  components: { ScaleCombobox },
  template: `
      <div style="padding: 20px 0;">
        <scale-combobox
          :label="label"
          :placeholder="placeholder"
          :helper-text="helperText"
          :value="value"
          :disabled="disabled"
          :invalid="invalid"
          :required="required"
          :allow-custom="allowCustom"
          :options.prop="Array.isArray(options) ? options : []"
          :filterFunction.prop="filterFunction || null"
        ></scale-combobox>
      </div>
    `,
});

export const Standard = {
  name: 'Standard',
  args: {
    label: 'Select a framework',
    placeholder: 'Type or select...',
    options: ['React', 'Vue', 'Angular', 'Svelte', 'Ember'],
    value: '',
  },
  render: withArgs(Template),
};

export const WithHelperText = {
  name: 'With Helper Text',
  args: {
    label: 'Choose a color',
    placeholder: 'Select a color...',
    helperText: 'Choose from available colors or enter a custom color code',
    options: ['Red', 'Blue', 'Green', 'Yellow', 'Purple', 'Orange'],
    value: '',
  },
  render: withArgs(Template),
};

export const Invalid = {
  name: 'Invalid',
  args: {
    label: 'Email provider',
    placeholder: 'Select or enter...',
    invalid: true,
    helperText: 'Please select a valid option',
    options: ['gmail.com', 'outlook.com', 'yahoo.com', 'icloud.com'],
    value: '',
  },
  render: withArgs(Template),
};

export const Disabled = {
  name: 'Disabled',
  args: {
    label: 'Disabled field',
    placeholder: 'This is disabled',
    disabled: true,
    options: ['Option 1', 'Option 2', 'Option 3'],
    value: 'Option 1',
  },
  render: withArgs(Template),
};

export const NoCustomValues = {
  name: 'No Custom Values',
  args: {
    label: 'Select a country',
    placeholder: 'Choose a country...',
    allowCustom: false,
    options: ['United States', 'United Kingdom', 'Germany', 'France', 'Spain'],
    value: '',
  },
  render: withArgs(Template),
};

export const CustomFilter = {
  name: 'Custom Filter',
  args: {
    label: 'Select a programming language',
    placeholder: 'Type to filter by prefix...',
    options: [
      'JavaScript',
      'Java',
      'Python',
      'PHP',
      'TypeScript',
      'Rust',
      'Go',
    ],
    value: '',
    filterFunction: (option, query) => {
      // Match only if the option starts with the query (case-insensitive)
      return option.toLowerCase().startsWith(query.toLowerCase());
    },
  },
  render: withArgs(Template),
};
