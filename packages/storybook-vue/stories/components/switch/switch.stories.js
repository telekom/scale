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

const ScaleSwitch = stencilComponent('scale-switch');

export default {
  title: 'Components/Switch',
  component: ScaleSwitch,
};

const Template = (args, { argTypes }) => ({
  components: { ScaleSwitch },
  props: ScaleSwitch.props,
  template: `
    <ScaleSwitch
      :disabled="disabled"
      :input-id="inputId"
      :checked="checked"
      :label="label"
      :size="size"
      :name="name"
      :styles="styles"
    >
    </ScaleSwitch>
  `,
});

export const Standard = {
  name: 'Standard',
  args: {
    label: 'Standard',
  },
  render: withArgs(Template),
};

export const Small = {
  name: 'Small',
  args: {
    label: 'Small',
    size: 'small',
  },
  render: withArgs(Template),
};

export const StandardDisabled = {
  name: 'Standard disabled',
  args: {
    disabled: true,
    label: 'Standard disabled',
  },
  render: withArgs(Template),
};

export const Selected = {
  name: 'Selected',
  args: {
    checked: true,
    label: 'Selected',
  },
  render: withArgs(Template),
};

export const SelectedDisabled = {
  name: 'Selected disabled',
  args: {
    disabled: true,
    checked: true,
    label: 'Selected disabled',
  },
  render: withArgs(Template),
};

export const Android = {
  name: 'Android',
  args: {
    label: 'Platform Android',
    name: 'android',
  },
  render: withArgs((args, { argTypes }) => ({
    components: { ScaleSwitch },
    props: ScaleSwitch.props,
    template: `
        <div data-platform="android">
          <ScaleSwitch
            :label="label"
            :name="name"
            :disabled="disabled"
            :input-id="inputId"
            :checked="checked"
            :size="size"
            :styles="styles"
          >
          </ScaleSwitch>
        </div>
      `,
  })),
};

export const AndroidDisabled = {
  name: 'Android Disabled',
  args: {
    disabled: true,
    label: 'Platform Android',
    name: 'android',
  },
  render: withArgs((args, { argTypes }) => ({
    components: { ScaleSwitch },
    props: ScaleSwitch.props,
    template: `
        <div data-platform="android">
          <ScaleSwitch
            :label="label"
            :name="name"
            :disabled="disabled"
            :input-id="inputId"
            :checked="checked"
            :size="size"
            :styles="styles"
          >
          </ScaleSwitch>
        </div>
      `,
  })),
};

export const AndroidSelected = {
  name: 'Android Selected',
  args: {
    checked: true,
    label: 'Platform Android',
    name: 'android',
  },
  render: withArgs((args, { argTypes }) => ({
    components: { ScaleSwitch },
    props: ScaleSwitch.props,
    template: `
        <div data-platform="android">
          <ScaleSwitch
            :label="label"
            :name="name"
            :disabled="disabled"
            :input-id="inputId"
            :checked="checked"
            :size="size"
            :styles="styles"
          >
          </ScaleSwitch>
        </div>
      `,
  })),
};

export const AndroidSelectedDisabled = {
  name: 'Android Selected Disabled',
  args: {
    disabled: true,
    checked: true,
    label: 'Platform Android',
    name: 'android',
  },
  render: withArgs((args, { argTypes }) => ({
    components: { ScaleSwitch },
    props: ScaleSwitch.props,
    template: `
        <div data-platform="android">
          <ScaleSwitch
            :label="label"
            :name="name"
            :disabled="disabled"
            :input-id="inputId"
            :checked="checked"
            :size="size"
            :styles="styles"
          >
          </ScaleSwitch>
        </div>
      `,
  })),
};
