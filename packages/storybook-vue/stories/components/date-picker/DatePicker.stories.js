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
import ScaleDatePicker from './ScaleDatePicker.vue';
import { stencilComponent } from '../../../.storybook/addons/stencil-docs/vue.js';

export default {
  title: 'Components/Date Picker',
  // The API tables come from the Stencil docs-json of this tag.
  component: stencilComponent('scale-date-picker'),
  argTypes: {
    size: {
      table: {
        type: { summary: 'string' },
      },
      description: `(optional) DEPRECATED - css overwrite should replace size`,
      control: { type: null },
    },
    popupTitle: {
      description:
        'DEPRECATED - in v3 in favor of localization.calendarHeading',
    },
    status: {
      description: 'DEPRECATED - invalid should replace status',
    },
  },
};

const Template = (args, { argTypes }) => ({
  components: { ScaleDatePicker },
  props: ScaleDatePicker.props,
  template: `
    <div style="height: 500px;">
        <ScaleDatePicker
            :name="name"
            :identifier="identifier"
            :role="role"
            :direction="direction"
            :required="required"
            :min="min"
            :max="max"
            :first-day-of-week="firstDayOfWeek"
            :localization="localization"
            :date-adapter="dateAdapter"
            :value="value"
            :disabled="disabled"
            :label="label"
            :helper-text="helperText"
            :invalid="invalid"
            :placeholder="placeholder"
            :inner-role="innerRole"
            :status="status"
            :variant="variant"
            :size="size"
            :popup-title="popupTitle"
            :styles="styles"
            ></ScaleDatePicker>
    </div>
  `,
});

const RangeTemplate = (args, { argTypes }) => ({
  components: { ScaleDatePicker },
  template: `
    <div style="height: 500px;">
        <ScaleDatePicker
            ref="start"
            identifier="start"
            label="Start"
            style="margin-right: 8px;"
            :value="$data.start"
            :max="$data.end"
            @scale-change="scaleChangeStart"
        ></ScaleDatePicker>
        <ScaleDatePicker
            ref="end"
            identifier="end"
            label="End"
            :value="$data.end"
            :min="$data.start"
            @scale-change="scaleChangeEnd"
        ></ScaleDatePicker>
    </div>
  `,
  methods: {
    scaleChangeStart: function (e) {
      /* some custom functionality e.g.
        this.$data.start = e.detail.value;
        setTimeout(() => {
            if(!this.$data.end) {
                this.$refs.end.$el.show()
            }
        }, 1000) */
    },
    scaleChangeEnd: function (e) {
      /* some custom functionality e.g.
        this.$data.end = e.detail.value;
        */
    },
  },
  data() {
    return {
      start: '',
      end: '',
    };
  },
});

export const Standard = {
  name: 'Standard',
  args: {
    value: '2020-12-31',
    label: 'Standard',
    placeholder: 'Select date',
  },
  render: withArgs(Template),
};

export const HelperText = {
  name: 'Helper Text',
  args: {
    value: '2020-12-31',
    label: 'Helper Text',
    helperText: 'Make sure to fill this',
  },
  render: withArgs(Template),
};

export const WithError = {
  name: 'With Error',
  args: {
    label: 'With Error',
    invalid: true,
    helperText: 'something is wrong',
    placeholder: 'select date',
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

export const Localization = {
  name: 'Localization',
  args: {
    label: 'Localization',
    localization: 'de',
  },
  render: withArgs(Template),
};

export const DateRangePicker = {
  name: 'Date Range Picker',
  render: withArgs(RangeTemplate),
};
