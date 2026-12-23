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

const ScaleButton = stencilComponent('scale-button');

export default {
  title: 'Components/Button',
  component: ScaleButton,
  argTypes: {
    size: {
      control: { type: 'select', options: ['large', 'small'] },
    },
    variant: {
      control: { type: 'select', options: ['primary', 'secondary', 'ghost'] },
    },
    type: {
      control: { type: 'select', options: ['reset', 'submit', 'button'] },
    },
    label: {
      control: { type: 'text' },
    },
    disabled: {
      control: { type: 'boolean' },
    },
    download: {
      control: { type: 'text' },
    },
    innerAriaLabel: {
      control: { type: 'text' },
    },
  },
  args: { label: 'Label' },
  // scale-button has no custom events; log native clicks in the Actions panel.
  parameters: { scaleActions: { extra: ['click'] } },
};

const Template = (args, { argTypes }) => ({
  components: { ScaleButton },
  props: {
    label: String,
    icon: String,
    ...ScaleButton.props,
  },
  template: `
  <div style="${
    args.variant === 'secondary-white'
      ? 'background-color: var(--telekom-color-primary-standard); padding: var(--telekom-spacing-unit-x3);'
      : ''
  }">
  <scale-button
      :disabled="disabled"
      :size="size"
      :href="href"
      :download="download"
      :target="target"
      :type="type"
      :name="name"
      :value="value"
      :variant="variant"
      :icon-position="icon === 'after' ? 'after' : 'before'"
      :icon-only="iconOnly"
      :inner-tabindex="innerTabindex"
      :inner-aria-label="innerAriaLabel"
      :styles="styles"
      @click="action('clicked')"
    >
      <scale-icon-content-heart v-if="icon === 'before'" />
      {{ iconOnly !== true ? label : null }}
      <scale-icon-content-heart accessibility-title="Add" v-if="iconOnly" />
      <scale-icon-navigation-right accessibility-title="Next" v-if="icon === 'after'" />
      <scale-icon-navigation-external-link accessibility-title="External link, opens in new tab" v-if="icon === 'external'" />
    </scale-button>
    </div>
  `,
});

export const Standard = {
  name: 'Standard',
  args: {
    label: 'Label',
  },
  render: withArgs(Template),
};

export const Secondary = {
  name: 'Secondary',
  args: {
    variant: 'secondary',
  },
  render: withArgs(Template),
};

export const SecondaryWhite = {
  name: 'Secondary White',
  args: {
    variant: 'secondary-white',
  },
  render: withArgs(Template),
};

export const GhostStandard = {
  name: 'Ghost Standard',
  args: {
    variant: 'ghost',
  },
  render: withArgs(Template),
};

export const Disabled = {
  name: 'Disabled',
  args: {
    disabled: true,
  },
  render: withArgs(Template),
};

export const SecondaryDisabled = {
  name: 'Secondary Disabled',
  args: {
    variant: 'secondary',
    disabled: true,
  },
  render: withArgs(Template),
};

export const GhostDisabled = {
  name: 'Ghost Disabled',
  args: {
    variant: 'ghost',
    disabled: true,
  },
  render: withArgs(Template),
};

export const WithIconBefore = {
  name: 'With Icon Before',
  args: {
    icon: 'before',
  },
  render: withArgs(Template),
};

export const WithIconAfter = {
  name: 'With Icon After',
  args: {
    icon: 'after',
  },
  render: withArgs(Template),
};

export const IconOnly = {
  name: 'Icon Only',
  args: {
    size: 'large',
    iconOnly: true,
  },
  render: withArgs(Template),
};

export const Link = {
  name: 'Link',
  args: {
    href: 'https://example.com',
    target: '_blank',
  },
  render: withArgs(Template),
};

export const LinkDownload = {
  name: 'Link Download',
  args: {
    href: 'assets/welcome.png',
    download: 'welcome.png',
    label: 'Download',
  },
  render: withArgs(Template),
};

export const ExternalLink = {
  name: 'External link',
  args: {
    href: 'https://example.com',
    target: '_blank',
    label: 'Label',
    icon: 'external',
  },
  render: withArgs(Template),
};

export const SmallStandard = {
  name: 'Small Standard',
  args: {
    size: 'small',
    label: 'Label',
  },
  render: withArgs(Template),
};

export const SmallSecondary = {
  name: 'Small Secondary',
  args: {
    size: 'small',
    variant: 'secondary',
  },
  render: withArgs(Template),
};

export const SmallDisabled = {
  name: 'Small Disabled',
  args: {
    size: 'small',
    disabled: true,
  },
  render: withArgs(Template),
};

export const SmallSecondaryDisabled = {
  name: 'Small Secondary Disabled',
  args: {
    size: 'small',
    variant: 'secondary',
    disabled: true,
  },
  render: withArgs(Template),
};

export const SmallWithIconBefore = {
  name: 'Small With Icon Before',
  args: {
    size: 'small',
    icon: 'before',
  },
  render: withArgs(Template),
};

export const SmallWithIconAfter = {
  name: 'Small With Icon After',
  args: {
    size: 'small',
    icon: 'after',
  },
  render: withArgs(Template),
};

export const SmallIconOnly = {
  name: 'Small Icon Only',
  args: {
    size: 'small',
    iconOnly: true,
  },
  render: withArgs(Template),
};

export const SmallLink = {
  name: 'Small Link',
  args: {
    size: 'small',
    href: 'https://example.com',
    target: '_blank',
  },
  render: withArgs(Template),
};

export const SmallLinkDownload = {
  name: 'Small Link Download',
  args: {
    size: 'small',
    href: 'assets/welcome.png',
    download: 'welcome.png',
    label: 'Download',
  },
  render: withArgs(Template),
};
