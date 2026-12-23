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
import ScaleTooltip from './ScaleTooltip.vue';
import { stencilComponent } from '../../../.storybook/addons/stencil-docs/vue.js';

export default {
  title: 'Components/Tooltip',
  // The API tables come from the Stencil docs-json of this tag.
  component: stencilComponent('scale-tooltip'),
  argTypes: {
    content: {
      control: { type: 'text' },
    },
    placement: {
      control: {
        defaultValue: 'top',
        type: 'select',
        options: [
          'top',
          'top-start',
          'top-end',
          'right',
          'right-start',
          'right-end',
          'bottom',
          'bottom-start',
          'bottom-end',
          'left',
          'left-start',
          'left-end',
        ],
      },
    },
    disabled: {
      control: { type: 'boolean' },
    },
    distance: {
      control: { type: 'text' },
    },
    opened: {
      control: { type: 'boolean' },
    },
    trigger: {
      control: { type: 'text' },
    },
    flip: {
      control: { type: 'boolean' },
    },
  },
  args: { disabled: false, opened: false, trigger: 'hover focus', flip: true },
};

const Template = (args, { argTypes }) => ({
  components: { ScaleTooltip },
  props: {
    ...ScaleTooltip.props,
  },
  // Vue 2 resolved <scale-tooltip> to the registered ScaleTooltip component
  // (wrapper div, "Hover me" button). Vue 3 treats scale-* as custom
  // elements, so use the component name.
  template: `
    <ScaleTooltip
      :content="content"
      :placement="placement"
      :disabled="disabled"
      :distance="distance"
      :opened="opened"
      :trigger="trigger"
      :flip="flip"
      :styles="styles"
    >
    <scale-button></scale-button>
    </ScaleTooltip>
  `,
});

const SlotTemplate = (args, { argTypes }) => ({
  template: `
    <div style="padding: 30px 30px 30px 70px">
      <scale-tooltip trigger="click">
        <span slot="content">
          I'm a HTML-tooltip
          <scale-link href="https://github.com/telekom/scale"
          >with a link</scale-link
          >
        </span>
        <scale-button>Click me</scale-button>
      </scale-tooltip>
    </div>
  `,
});

const FocusTemplate = (args, { argTypes }) => ({
  template: `
    <div style="padding: 30px 30px 30px 70px">
      <scale-tooltip trigger="focus" content="Tooltip">
        <scale-button>Focus me</scale-button>
      </scale-tooltip>
    </div>
  `,
});

export const Standard = {
  name: 'Standard',
  args: {
    content: 'Tooltip',
  },
  render: withArgs(Template),
};

export const PlacementLeft = {
  name: 'Placement-Left',
  args: {
    content: 'Tooltip',
    placement: 'left',
  },
  render: withArgs(Template),
};

export const PlacementRight = {
  name: 'Placement-Right',
  args: {
    content: 'Tooltip',
    placement: 'right',
  },
  render: withArgs(Template),
};

export const PlacementBelow = {
  name: 'Placement-Below',
  args: {
    content: 'Tooltip',
    placement: 'bottom',
  },
  render: withArgs(Template),
};

export const Trigger = {
  name: 'Trigger',
  args: {
    content: 'Tooltip',
    trigger: 'focus',
  },
  render: withArgs(FocusTemplate),
};

export const Slot = {
  name: 'Slot',
  args: {},
  render: withArgs(SlotTemplate),
};

export const Disabled = {
  name: 'Disabled',
  args: {
    content: 'Tooltip',
    disabled: true,
  },
  render: withArgs(Template),
};
