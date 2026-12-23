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

const ScaleProgressBar = stencilComponent('scale-progress-bar');

export default {
  title: 'Components/Progress Bar',
  component: ScaleProgressBar,
  argTypes: {
    customColor: {
      description: ' DEPRECATED - (optional) Progress bar customColor',
    },
  },
  parameters: {
    controls: {
      sort: 'alpha',
    },
  },
};

const Template = (args, { argTypes }) => ({
  components: { ScaleProgressBar },
  props: {
    ...ScaleProgressBar.props,
  },
  template: `
      <scale-progress-bar
        :custom-color="customColor"
        :disabled="disabled"
        :label="label"
        :has-error="hasError"
        :status-description="statusDescription"
        :show-status="showStatus"
        :percentageStart="percentageStart"
        :percentage="percentage"
        :styles="styles"
        :busy="busy"
        :icon="icon"
        :progress-bar-id="progressBarId"
        :mute="mute"
      >
      </scale-progress-bar>
  `,
});

const TemplateInteractive = (args, { argTypes }) => ({
  components: { ScaleProgressBar },
  template: `
      <div>
          <ScaleProgressBar
            label="Download progress example"
            :custom-color="$data[$data.state].customColor"
            :has-error="$data[$data.state].hasError"
            :status-description="$data[$data.state].statusDescription"
            :show-status="$data[$data.state].showStatus"
            :percentage="$data.percentage"
          >
          </ScaleProgressBar>
          <br/>
          <!-- Vue 3 drops whitespace with a line break between elements; keep the spaces between the buttons on one line. -->
          <scale-button variant="secondary" size="small" @click="startSuccess">Start Success</scale-button> <scale-button variant="secondary" size="small" @click="startFailure">Start Failure</scale-button> <scale-button variant="secondary" size="small" @click="reset">Reset</scale-button>
      </div>
  `,
  methods: {
    startSuccess() {
      this.reset();
      this.start('success');
    },
    startFailure() {
      this.reset();
      this.start('failure');
    },
    start(outcome) {
      const max = outcome === 'success' ? 100 : 42;
      this.interval = setInterval(() => {
        if (this.$data.percentage === max) {
          clearInterval(this.interval);
          this.$data.state = outcome;
          this.interval = null;
          return;
        }
        this.$data.percentage += 1;
      }, 40);
    },
    reset() {
      clearInterval(this.interval);
      this.interval = null;
      this.$data.state = 'initial';
      this.$data.percentage = 0;
    },
  },
  data: () => ({
    interval: null,
    success: {
      statusDescription: 'Upload complete',
    },
    failure: {
      hasError: true,
      statusDescription: 'Upload failed',
    },
    initial: {
      showStatus: true,
    },
    percentage: 0,
    state: 'initial',
    busy: false,
  }),
});

const TemplateCustomColor = (args, { argTypes }) => ({
  components: { ScaleProgressBar },
  props: {
    ...ScaleProgressBar.props,
  },
  template: `
      <scale-progress-bar style="--color-success: purple"
        :disabled="disabled"
        :label="label"
        :has-error="hasError"
        :status-description="statusDescription"
        :show-status="showStatus"
        :percentage="percentage"
        :styles="styles"
      >
      </scale-progress-bar>
  `,
});

export const Standard = {
  name: 'Standard',
  args: {
    percentage: 20,
    label: 'Standard',
  },
  render: withArgs(Template),
};

export const Description = {
  name: 'Description',
  args: {
    percentage: 40,
    label: 'Description',
    statusDescription: 'Progress status description text',
    showStatus: true,
  },
  render: withArgs(Template),
};

export const Completed = {
  name: 'Completed',
  args: {
    percentage: 100,
    showStatus: false,
    statusDescription: 'Upload complete',
    label: 'Completed',
  },
  render: withArgs(Template),
};

export const Error = {
  name: 'Error',
  args: {
    percentage: 40,
    hasError: true,
    showStatus: true,
    statusDescription: 'Upload failed',
    label: 'Error',
  },
  render: withArgs(Template),
};

export const Interactive = {
  name: 'Interactive',
  args: {
    percentage: 0,
    label: 'Interactive',
  },
  // The interactive story keeps its own state (SB6 passed no args to it).
  render: (args, context) => TemplateInteractive(args, context),
};
