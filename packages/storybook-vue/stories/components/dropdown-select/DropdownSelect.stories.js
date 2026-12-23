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

const ScaleDropdownSelect = stencilComponent('scale-dropdown-select', {
  props: {
    // Story-only props (not on the element).
    size: { type: String },
    readOnly: { type: Boolean },
  },
});
const ScaleDropdownSelectItem = stencilComponent('scale-dropdown-select-item');

export default {
  title: 'Components/Dropdown Select',
  component: ScaleDropdownSelect,
  subcomponents: {
    'scale-dropdown-select-item': 'scale-dropdown-select-item',
  },
  argTypes: {
    hideLabelVisually: {
      description: '(optional) to hide the label.',
    },
    ariaLabelSelected: {
      description:
        '(optional) Screen reader text appended to the selected element.',
    },
    hcmLabelDisabled: {
      description:
        '(optional) Text displayed in high contrast mode only to indicate disabled state.',
    },
    ariaDetailsId: {
      description:
        '(optional) id or space separated list of ids of elements that provide or link to additional related information.',
    },
    floatingStrategy: {
      description: 'see https://floating-ui.com/docs/computePosition#strategy ',
    },
    allowClear: {
      description:
        '(optional) when set allows user to clear selected value using the added clearButton',
    },
  },
};

const Template = (args, { argTypes }) => ({
  components: { ScaleDropdownSelect },
  props: {
    itemProps: { default: () => ({}) },
    ...ScaleDropdownSelect.props,
  },
  data() {
    return {
      items: [
        { value: 'caspar', label: 'Caspar' },
        { value: 'cedric', label: 'Cedric' },
        { value: 'cem', label: 'Cem' },
      ],
    };
  },
  template: `
    <div style="min-height: 350px;">
    <ScaleDropdownSelect
        :label="label"
        :helper-text="helperText"
        :invalid="invalid"
        :variant="variant"
        :disabled="disabled"
        :size="size"
        :value="value"
        :combobox-id="comboboxId"
        :hide-label-visually="hideLabelVisually"
        :floating-strategy="floatingStrategy"
        :read-only="readOnly"
        :transparent="transparent"
        :allowClear="allowClear"
        :aria-label-selected="ariaLabelSelected"
        :hcm-label-disabled="hcmLabelDisabled"
    >
      <scale-dropdown-select-item
        v-for="(item, index) in items"
        :key="index"
        :value="item.value"
        :disabled="itemProps[index]?.disabled"
      >{{ item.label }}</scale-dropdown-select-item>
</ScaleDropdownSelect>
</div>
  `,
});

export const Standard = {
  name: 'Standard',
  args: {
    label: 'Select',
    value: 'caspar',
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

export const DisabledItems = {
  name: 'Disabled items',
  args: {
    label: 'Individual items disabled',
    itemProps: {
      0: { disabled: true },
      1: { disabled: true },
    },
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

export const Allowclear = {
  name: 'allowClear',
  args: {
    label: 'dropdown with clear button',
    allowClear: true,
    value: 'caspar',
  },
  render: withArgs(Template),
};
