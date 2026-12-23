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

const ScaleCard = stencilComponent('scale-card', {
  props: {
    // Story default that differs from the component default.
    rel: { type: String, default: '_self' },
  },
});

export default {
  title: 'Components/Card',
  component: ScaleCard,
  argTypes: {
    label: {
      control: { type: 'text' },
    },
    styles: {
      control: { type: String },
    },
  },
};

const Template = (args, { argTypes }) => ({
  components: { ScaleCard },
  props: {
    slot: String,
    ...ScaleCard.props,
  },
  template: `
    <div :style="{ maxWidth: slot.startsWith('<div') ? '300px'  : 'auto' }">
        <scale-card
              :to="to"
              :target="target"
              :label="label"
              :rel="rel"
              :styles="styles"
            >
                <div v-if="slot.startsWith('<div')">
                    <div style="margin: -24px;">
                      <img style="display: block; width:100%;" src="assets/card-image.jpg" alt="placeholder" />
                      <div style="padding: 24px;"> 
                        <h4 style="margin: 0px 0 16px 0; font: var(--telekom-text-style-heading-4);">Blogpost Title </h4>
                        <span style="${'font: var(--telekom-text-style-body);'}"> Lorem ipsur dolor sit amet </span>
                      </div>
                    </div>
                </div>
                <div v-if="slot.startsWith('<span')">
                  <h4 style="margin: 0px 0 16px 0; font: var(--telekom-text-style-heading-4);">Blogpost Title </h4>
                  <span> Lorem ipsur dolor sit amet </span>
                </div>
                <div v-if="!slot.startsWith('<span') && !slot.startsWith('<div')">
                  {{ slot }}
                </div>                
        </scale-card>
    </div>
  `,
});

export const Standard = {
  name: 'Standard',
  args: {
    slot: `<span>Lorem ipsur dolor sit amet</span>`,
    label: 'Example Card',
  },
  render: withArgs(Template),
};

export const WithLink = {
  name: 'With Link',
  args: {
    slot: 'Lorem ipsur dolor sit amet',
    to: 'https://example.com',
    target: '_blank',
    rel: 'noopener noreferrer',
  },
  render: withArgs(Template),
};

export const WithImage = {
  name: 'With Image',
  args: {
    slot: `<div style="margin: -24px;">
        <img style="display:block; width:100%;" src="assets/card-image" alt="placeholder" />
        <h4 style="margin: 0px 0 16px 0; font: var(--telekom-text-style-heading-4);"> Title </h4>
        <div style="padding: 24px;">Lorem ipsur dolor sit amet</div>
      </div>
      `,
    to: 'https://example.com',
    target: '_blank',
    rel: 'noopener noreferrer',
  },
  render: withArgs(Template),
};
