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

const ScaleCheckboxGroup = stencilComponent('scale-checkbox-group');

export default {
  title: 'Components/Checkbox Group',
  component: ScaleCheckboxGroup,
  argTypes: {
    ariaLabelCheckboxGroup: {
      control: { type: 'text' },
    },
    selectText: {
      control: { type: 'text' },
    },
    unselectText: {
      control: { type: 'text' },
    },
    styles: {
      control: { type: null },
    },
    status: {
      description: 'DEPRECATED - invalid should replace status',
      control: { type: null },
    },
  },
};

const Template = (args, { argTypes }) => ({
  components: { ScaleCheckboxGroup },
  props: ScaleCheckboxGroup.props,
  template: `
    <ScaleCheckboxGroup
      :name="name"
      :label="label"
      :helper-text="helperText"
      :aria-label-checkbox-group="ariaLabelCheckboxGroup"
      :invalid="invalid"
      :select-text="selectText"
      :unselect-text="unselectText"
      :value="value"
      :input-id="inputId"
      :styles="styles"
      :status="status"
    >
      <scale-checkbox label="Checkbox Item 1" name="example" value="1"></scale-checkbox>
      <scale-checkbox label="Checkbox Item 2" name="example" value="2" checked></scale-checkbox>
      <scale-checkbox label="Checkbox Item 3" name="example" value="3"></scale-checkbox>
    </ScaleCheckboxGroup>
  `,
});

export const Standard = {
  name: 'Standard',
  args: {
    label: 'Group Label',
    name: 'group',
    value: '',
  },
  render: withArgs(Template),
};

export const CheckboxDisabled = {
  name: 'Checkbox Disabled',
  args: {},
  render: withArgs(() => ({
    template: `
        <scale-checkbox-group label="Group Label" name="group" value="">
          <scale-checkbox label="Checkbox Item 1" name="example" value="1" checked></scale-checkbox>
          <scale-checkbox label="Checkbox Item 2" name="example" value="2" checked disabled></scale-checkbox>
        </scale-checkbox-group>
      `,
  })),
};

export const HelperText = {
  name: 'Helper Text',
  args: {},
  render: withArgs(() => ({
    template: `
        <scale-checkbox-group label="Group Label" name="group" value="" helper-text="Some info regarding the group">
          <scale-checkbox label="Checkbox Item 1" name="example" value="1"></scale-checkbox>
          <scale-checkbox label="Checkbox Item 2" name="example" value="2"></scale-checkbox>
          <scale-checkbox label="Checkbox Item 3" name="example" value="3"></scale-checkbox>
        </scale-checkbox-group>
      `,
  })),
};

export const CheckboxError = {
  name: 'Checkbox Error',
  args: {},
  render: withArgs(() => ({
    template: `
        <scale-checkbox-group label="Group Label" name="group" value="" invalid helper-text="Some of the options have errors!">
          <scale-checkbox invalid label="Checkbox Item 1" helper-text="This is an error!" name="example" value="1"></scale-checkbox>
          <scale-checkbox label="Checkbox Item 2" name="example" value="2"></scale-checkbox>
          <scale-checkbox checked label="Checkbox Item 3" name="example" value="3"></scale-checkbox>
        </scale-checkbox-group>
      `,
  })),
};

export const GroupError = {
  name: 'Group Error',
  args: {},
  render: withArgs(() => ({
    template: `
        <scale-checkbox-group invalid label="Group Label" name="group" value="" helper-text="Some error info regarding the group">
          <scale-checkbox label="Checkbox Item 1" name="example" value="1"></scale-checkbox>
          <scale-checkbox label="Checkbox Item 2" name="example" value="2"></scale-checkbox>
          <scale-checkbox label="Checkbox Item 3" name="example" value="3"></scale-checkbox>
        </scale-checkbox-group>
      `,
  })),
};
