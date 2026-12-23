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

const ScaleCallout = stencilComponent('scale-callout', {
  props: {
    // Story default that differs from the component default.
    variant: { type: String, default: '' },
  },
});

export default {
  title: 'Components/Callout',
  component: ScaleCallout,
  argTypes: {
    variant: {
      options: ['standard', 'primary', 'blue', 'white', 'black'],

      control: {
        type: 'select',
      },
    },
    rotation: {
      control: {
        type: 'number',
      },
    },
    top: {
      control: {
        type: 'text',
      },
    },
    right: {
      control: {
        type: 'text',
      },
    },
    bottom: {
      control: {
        type: 'text',
      },
    },
    left: {
      control: {
        type: 'text',
      },
    },
  },
  args: { variant: 'standard', rotation: 0 },
};

const CANVAS_HEIGHT = 204;

export const Standard = {
  name: 'Standard',
  args: { variant: 'primary' },
  render: withArgs(() => ({
    props: {
      ...ScaleCallout.props,
    },
    template: `
        <div style="min-height: ${CANVAS_HEIGHT}px">
          <scale-callout
            :variant="variant"
            :rotation="rotation"
            :top="top"
            :right="right"
            :bottom="bottom"
            :left="left"
          >
            <span class="scl-callout-text-small">Starting at</span>
            <span class="scl-callout-text-large">9.95 &#8364;</span>
            <span class="scl-callout-text-small">for 4 weeks</span>
          </scale-callout>
        </div>
      `,
  })),
};

export const Primary = {
  name: 'Primary',
  render: withArgs(() => ({
    template: `
        <div style="min-height: ${CANVAS_HEIGHT}px">
          <scale-callout variant="primary">
            <span class="scl-callout-text-large">9.95 &#8364;</span>
          </scale-callout>
        </div>
      `,
  })),
};

export const Black = {
  name: 'Black',
  render: withArgs(() => ({
    template: `
        <div style="min-height: ${CANVAS_HEIGHT}px">
          <scale-callout variant="black">
            <span class="scl-callout-text-large">9.95 &#8364;</span>
          </scale-callout>
        </div>
      `,
  })),
};

export const White = {
  name: 'White',
  render: withArgs(() => ({
    template: `
        <div style="min-height: ${CANVAS_HEIGHT}px">
          <scale-callout variant="white">
            <span class="scl-callout-text-large">9.95 &#8364;</span>
          </scale-callout>
        </div>
      `,
  })),
};

export const Blue = {
  name: 'Blue',
  render: withArgs(() => ({
    template: `
        <div style="min-height: ${CANVAS_HEIGHT}px">
          <scale-callout variant="blue">
            <span class="scl-callout-text-large">9.95 &#8364;</span>
          </scale-callout>
        </div>
      `,
  })),
};

export const Medium = {
  name: 'Medium',
  render: withArgs(() => ({
    template: `
        <div style="min-height: ${CANVAS_HEIGHT}px">
          <scale-callout variant="black">
            <span>Up to 200 &#8364;</span>
            <span>Exchange premium +</span>
            <span>receive old appliance</span>
            <span>value *</span>
          </scale-callout>
        </div>
      `,
  })),
};

export const LargeAndSmall = {
  name: 'Large and Small',
  render: withArgs(() => ({
    template: `
        <div style="min-height: ${CANVAS_HEIGHT}px">
          <scale-callout variant="primary">
            <span class="scl-callout-text-large">9.95 &#8364;</span>
            <span class="scl-callout-text-small">for 4 weeks</span>
          </scale-callout>
        </div>
      `,
  })),
};
