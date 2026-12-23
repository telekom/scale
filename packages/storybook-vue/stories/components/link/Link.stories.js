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
import './ScaleLink.css';

const ScaleLink = stencilComponent('scale-link', {
  props: {
    // Story-only props (not on the element).
    withIcon: { type: Boolean, default: false },
  },
});

export default {
  title: 'Components/Link',
  component: ScaleLink,
  argTypes: {
    label: {
      control: { type: 'text' },
    },
    omitUnderline: {
      type: 'boolean',
    },
    withIcon: {
      control: { type: 'boolean' },
    },
    iconPosition: {
      options: ['after', 'before'],
      control: { type: 'radio' },
    },
    download: {
      type: 'boolean',
    },
    href: {
      control: { type: 'text' },
    },
    hreflang: {
      type: 'string',
    },
    ping: {
      type: 'string',
    },
    referrerpolicy: {
      type: 'string',
    },
    rel: {
      type: 'string',
    },
    target: {
      type: 'string',
    },
    type: {
      type: 'string',
    },
    styles: {
      control: { disable: true },
    },
  },
};

const Template = (args) => ({
  props: {
    label: String,
    ...ScaleLink.props,
  },
  template: `
    <scale-link
      :href="href"
      :disabled="disabled"
      :styles="styles"
      :omit-underline="omitUnderline"
      :icon-position="iconPosition"
      :download="download"
      :hreflang="hreflang"
      :referrerpolicy="referrerpolicy"
      :rel="rel"
      :target="target"
      :type="type"
      :inner-tabindex="innerTabindex"
      :withIcon="withIcon"
    >
      {{ label }}
      <scale-icon-navigation-external-link
        v-if="withIcon"
        size="16"
        slot="icon"
        accessibility-title="open link in new tab"
      ></scale-icon-navigation-external-link>
    </scale-link>
    `,
});

export const Standard = {
  name: 'Standard',
  args: {
    label: 'A link',
    href: '#top',
    disabled: false,
    omitUnderline: false,
    withIcon: false,
    iconPosition: 'after',
    download: false,
  },
  render: withArgs(Template),
};

export const Disabled = {
  name: 'Disabled',
  args: {
    label: 'A link, disabled',
    disabled: true,
  },
  render: withArgs(Template),
};

export const WithIcon = {
  name: 'With Icon',
  args: {
    label: 'A link, with an icon',
    href: '#top',
    withIcon: true,
    target: '_blank',
  },
  render: withArgs(Template),
};

export const NoUnderline = {
  name: 'No underline',
  args: {
    label: 'A link, without an underline',
    omitUnderline: true,
    innerTabindex: 0,
  },
  render: withArgs(Template),
};
