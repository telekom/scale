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

const ScaleLoadingSpinner = stencilComponent('scale-loading-spinner');

export default {
  title: 'Components/Loading-Spinner',
  component: ScaleLoadingSpinner,
  argTypes: {
    variant: {
      control: { type: 'select', options: ['primary', 'white'] },
    },
    size: {
      control: { type: 'select', options: ['small', 'large', 'button'] },
    },
    alignment: {
      control: { type: 'select', options: ['vertical', 'horizontal'] },
    },
    accessibilityTitle: {
      control: {
        type: 'text',
      },
    },
    text: {
      control: {
        type: 'text',
      },
    },
  },
};

const Template = () => ({
  components: { ScaleLoadingSpinner },
  props: {
    label: String,
    ...ScaleLoadingSpinner.props,
  },
  template: `
    <div :style="variant==='primary' ? 'background: transparent;' : 'background: black;' + ' display: flex; padding: 2em; min-height: 50px; margin: -30px -20px;'">
        <scale-loading-spinner
            :variant='variant'
            :alignment='alignment'
            :text='text'
            :size='size'
        >
        </scale-loading-spinner>
    </div>
    `,
});

export const Standard = {
  name: 'Standard',
  args: {},
  render: withArgs(Template),
};

export const SmallPrimaryHorizontal = {
  name: 'Small Primary (horizontal)',
  args: {
    text: 'Loading ...',
  },
  render: withArgs(Template),
};

export const SmallPrimaryVertical = {
  name: 'Small Primary (vertical)',
  args: {
    text: 'Loading ...',
    alignment: 'vertical',
  },
  render: withArgs(Template),
};

export const LargePrimaryHorizontal = {
  name: 'Large Primary (horizontal)',
  args: {
    size: 'large',
    text: 'Loading ...',
  },
  render: withArgs(Template),
};

export const LargePrimaryVertical = {
  name: 'Large Primary (vertical)',
  args: {
    size: 'large',
    text: 'Loading ...',
    alignment: 'vertical',
  },
  render: withArgs(Template),
};

export const SmallWhite = {
  name: 'Small White',
  args: {
    size: 'small',
    variant: 'white',
  },
  render: withArgs(Template),
};

export const SmallWhiteHorizontal = {
  name: 'Small White (horizontal)',
  args: {
    size: 'small',
    text: 'Loading ...',
    variant: 'white',
  },
  render: withArgs(Template),
};

export const SmallWhiteVertical = {
  name: 'Small White (vertical)',
  args: {
    size: 'small',
    text: 'Loading ...',
    variant: 'white',
    alignment: 'vertical',
  },
  render: withArgs(Template),
};

export const LargeWhite = {
  name: 'Large White',
  args: {
    size: 'large',
    variant: 'white',
  },
  render: withArgs(Template),
};

export const LargeWhiteHorizontal = {
  name: 'Large White (horizontal)',
  args: {
    size: 'large',
    text: 'Loading ...',
    variant: 'white',
  },
  render: withArgs(Template),
};

export const LargeWhiteVertical = {
  name: 'Large White (vertical)',
  args: {
    size: 'large',
    variant: 'white',
    alignment: 'vertical',
    text: 'Loading ...',
  },
  render: withArgs(Template),
};
