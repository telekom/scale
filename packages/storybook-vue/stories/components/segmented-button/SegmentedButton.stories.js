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

const ScaleSegmentedButton = stencilComponent('scale-segmented-button');

export default {
  title: 'Components/Segmented Button',
  component: ScaleSegmentedButton,
  subcomponents: {
    'scale-segment': 'scale-segment',
  },
  argTypes: {
    size: {
      control: { type: 'select', options: ['small', 'medium', 'large'] },
    },
    ariaLabelTranslation: {
      description:
        '(optional) aria-label attribute needed for icon-only buttons',
    },
    'scale-change': {
      description:
        'Emitted when button is clicked. Not emitted in case of programmatic state changes (e.g. the `selected` state is set by the skript).',
    },
  },
};

// Vue 2 resolved `<scale-segmented-button>` to the registered wrapper
// component; Vue 3 treats `scale-*` tags as custom elements, so the templates
// use the wrapper by name to keep the same DOM (e.g. its size default).
const Template = (args, { argTypes }) => ({
  components: { ScaleSegmentedButton },
  props: {
    label: String,
    icon: String,
    ...ScaleSegmentedButton.props,
  },
  template: `
    <ScaleSegmentedButton
      :size="size"
      :disabled="disabled"
      :multi-select="multiSelect"
      :styles="styles"
      :invalid="invalid"
      :helper-text="helperText"
      :full-width="fullWidth"
      :label="label"
      :selected-index="selectedIndex"
      :aria-label-translation="ariaLabelTranslation"
      :longest-button-width="longestButtonWidth"
    >
      <scale-segment selected>Apple</scale-segment>
      <scale-segment>One+</scale-segment>
      <scale-segment>Samsung</scale-segment>
      <scale-segment>Huawei</scale-segment>
    </ScaleSegmentedButton>
  `,
});

const MultiSelectTemplate = (args, { argTypes }) => ({
  components: { ScaleSegmentedButton },
  props: {
    label: String,
    icon: String,
    ...ScaleSegmentedButton.props,
  },
  template: `
    <ScaleSegmentedButton
      :size="size"
      :disabled="disabled"
      :multi-select="multiSelect"
      :styles="styles"
    >
      <scale-segment selected>Apple</scale-segment>
      <scale-segment selected>One+</scale-segment>
      <scale-segment>Samsung</scale-segment>
      <scale-segment>Huawei</scale-segment>
    </ScaleSegmentedButton>
  `,
});

const IconOnlyTemplate = (args, { argTypes }) => ({
  components: { ScaleSegmentedButton },
  props: {
    label: String,
    icon: String,
    ...ScaleSegmentedButton.props,
  },
  template: `
    <ScaleSegmentedButton
      :size="size"
      :disabled="disabled"
      :multi-select="multiSelect"
      :styles="styles"
    >
      <scale-segment selected><scale-icon-weather-cloudy slot="segment-icon"></scale-icon-weather-cloudy></scale-segment>
      <scale-segment><scale-icon-weather-rain slot="segment-icon"></scale-icon-weather-rain></scale-segment>
      <scale-segment><scale-icon-weather-sunny slot="segment-icon"></scale-icon-weather-sunny></scale-segment>
      <scale-segment><scale-icon-weather-heavy-snow slot="segment-icon"></scale-icon-weather-heavy-snow></scale-segment>
    </ScaleSegmentedButton>
  `,
});

const IconTextTemplate = (args, { argTypes }) => ({
  components: { ScaleSegmentedButton },
  props: {
    label: String,
    icon: String,
    ...ScaleSegmentedButton.props,
  },
  template: `
    <ScaleSegmentedButton
      :size="size"
      :disabled="disabled"
      :multi-select="multiSelect"
      :styles="styles"
    >
      <scale-segment selected><scale-icon-device-device-phone slot="segment-icon"></scale-icon-device-device-phone>Apple</scale-segment>
      <scale-segment><scale-icon-device-device-phone slot="segment-icon"></scale-icon-device-device-phone>One+</scale-segment>
      <scale-segment><scale-icon-device-device-phone slot="segment-icon"></scale-icon-device-device-phone>Samsung</scale-segment>
      <scale-segment><scale-icon-device-device-phone slot="segment-icon"></scale-icon-device-device-phone>Huawei</scale-segment>
    </ScaleSegmentedButton>
  `,
});

const DisabledTemplate = (args, { argTypes }) => ({
  components: { ScaleSegmentedButton },
  props: {
    label: String,
    icon: String,
    disabled: 'true',
    ...ScaleSegmentedButton.props,
  },
  template: `
    <ScaleSegmentedButton
      :disabled="disabled"
      :size="size"
      :multi-select="multiSelect"
      :styles="styles"
      :invalid="invalid"
      :helper-text="helperText"
    >
      <scale-segment>Apple</scale-segment>
      <scale-segment selected>One+</scale-segment>
      <scale-segment>Samsung</scale-segment>
      <scale-segment>Huawei</scale-segment>
    </ScaleSegmentedButton>
  `,
});

const DisabledSegmentTemplate = (args, { argTypes }) => ({
  components: { ScaleSegmentedButton },
  props: {
    label: String,
    icon: String,
    disabled: true,
    ...ScaleSegmentedButton.props,
  },
  template: `
    <ScaleSegmentedButton
      :size="size"
      :disabled="disabled"
      :multi-select="multiSelect"
      :styles="styles"
      :invalid="invalid"
      :helper-text="helperText"
    >
      <scale-segment disabled>Apple</scale-segment>
      <scale-segment>One+</scale-segment>
      <scale-segment>Samsung</scale-segment>
      <scale-segment>Huawei</scale-segment>
    </ScaleSegmentedButton>
  `,
});

const InvalidTemplate = (args, { argTypes }) => ({
  components: { ScaleSegmentedButton },
  props: {
    label: String,
    icon: String,
    invalid: Boolean,
    ...ScaleSegmentedButton.props,
  },
  template: `
    <ScaleSegmentedButton
      :invalid="invalid"
      :helper-text="helperText"
      :label="label"
    >
      <scale-segment>Apple</scale-segment>
      <scale-segment>One+</scale-segment>
      <scale-segment>Samsung</scale-segment>
      <scale-segment>Huawei</scale-segment>
    </ScaleSegmentedButton>
  `,
});

export const Standard = {
  name: 'Standard',
  args: { label: 'Group Label' },
  render: withArgs(Template),
};

export const MultiSelect = {
  name: 'MultiSelect',
  args: { multiSelect: true, label: 'Group Label' },
  render: withArgs(MultiSelectTemplate),
};

export const DisabledSegment = {
  name: 'Disabled Segment',
  args: { label: 'Label' },
  render: withArgs(DisabledSegmentTemplate),
};

export const DisabledButton = {
  name: 'Disabled Button',
  args: { label: 'Label', disabled: true },
  render: withArgs(DisabledTemplate),
};

export const IconOnly = {
  name: 'Icon only',
  args: { label: 'Group Label' },
  render: withArgs(IconOnlyTemplate),
};

export const IconAndText = {
  name: 'Icon and Text',
  args: { label: 'Group Label' },
  render: withArgs(IconTextTemplate),
};

export const Invalid = {
  name: 'invalid',
  args: {
    invalid: true,
  },
  render: withArgs(InvalidTemplate),
};
