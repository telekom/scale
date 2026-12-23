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

const ScaleSlider = stencilComponent('scale-slider');

export default {
  title: 'Components/Slider',
  component: ScaleSlider,
  argTypes: {
    platform: {
      control: { type: 'text' },
      description:
        '(optional) adapt styles for a specific platform. Ideally done via a global `data-platform` attribute (e.g. data-platform="ios" on `body`) but browser support is not yet sufficient.',
    },
    styles: {
      control: { disable: true },
      description: '(optional) Injected CSS styles ',
    },
    customColor: {
      description:
        ' <span style="color:red">**[DEPRECATED]**</span> (optional) slider custom color<br/><br/>',
    },
    trackSmall: {
      description:
        ' <span style="color:red">**[DEPRECATED]**</span> (optional) smaller track<br/><br/>',
    },
    thumbLarge: {
      description:
        ' <span style="color:red">**[DEPRECATED]**</span> (optional) larger thumb<br/><br/> ',
    },
    decimals: {
      description: ' (optional) number of decimal places  ',
    },
    innerAriaValueText: {
      description: ' (optional) Aria label for range slider',
    },
    label: {
      description: ' (optional) slider label',
    },
    max: {
      description: ' (optional) the maximal value of the slider',
    },
    min: {
      description: ' (optional) he minimal value of the slider',
    },
    name: {
      description: ' (optional) the name of the slider',
    },
    range: {
      description: ' (optional) multi-thumb',
    },
    showStepMarks: {
      description: ' (optional) show a mark for each step',
    },
    showValue: {
      description: ' (optional) slider display value',
    },
    sliderId: {
      description: ' (optional) Slider id',
    },
    step: {
      description:
        ' (optional) the step size to increase or decrease when dragging slider',
    },
    unit: {
      description: ' (optional) slider value unit',
    },
    unitPosition: {
      description: ' (optional) unit position',
    },
    helperText: {
      description: ' (optional) helper text',
    },
    disabled: {
      description: ' (optional) disabled',
    },
    value: {
      description: ' (optional) the value of the slider',
    },
    valueTo: {
      description: ' (optional) when `range` is true, the "from" value',
    },
    valueFrom: {
      description: ' (optional) when `range` is true, the "to" value',
    },
  },
};

const Template = (args, { argTypes }) => ({
  props: {
    ...ScaleSlider.props,
  },
  template: `
    <scale-slider
      :label="label"
      :value="value"
      :range="range"
      :value-from="valueFrom"
      :value-to="valueTo"
      :min="min"
      :max="max"
      :step="step"
      :show-step-marks="showStepMarks"
      :unit="unit"
      :unit-position="unitPosition"
      :decimals="decimals"
      :disabled="disabled"
      :show-value="String(showValue)"
      :name="name"
      :slider-id="sliderId"
      :helper-text="helperText"
      :platform="platform"
      :custom-color="customColor"
      :track-small="trackSmall"
      :thumb-large="thumbLarge"
      :inner-aria-value-text="innerAriaValueText"
      >
    </scale-slider>
  `,
});

export const Standard = {
  name: 'Standard',
  args: {
    label: 'Standard',
    value: 42,
  },
  render: withArgs(Template),
};

export const Range = {
  name: 'Range',
  args: {
    label: 'Temperature',
    range: true,
    valueFrom: 180,
    valueTo: 330,
    max: 500,
    unit: 'ºC',
  },
  render: withArgs(Template),
};

export const StepMarks = {
  name: 'Step Marks',
  args: {
    label: 'Step Marks',
    step: 25,
    showStepMarks: true,
    value: 50,
    max: 200,
  },
  render: withArgs(Template),
};

export const HelperText = {
  name: 'Helper Text',
  args: {
    label: 'Alpha',
    value: 0.66,
    step: 0.01,
    decimals: 2,
    max: 1,
    helperText: 'Between 0 and 1',
  },
  render: withArgs(Template),
};

export const Disabled = {
  name: 'Disabled',
  args: {
    label: 'Disabled',
    value: 13,
    disabled: true,
  },
  render: withArgs(Template),
};

// Export name keeps the Storybook 6 story id `platform-i-os`.
export const PlatformIOs = {
  name: 'Platform iOS',
  render: withArgs(() => ({
    template: `
        <scale-slider label="iOS" value="25" platform="ios"></scale-slider>
      `,
  })),
};

export const PlatformAndroid = {
  name: 'Platform Android',
  render: withArgs(() => ({
    template: `
        <scale-slider label="Android" value="75" platform="android"></scale-slider>
      `,
  })),
};
