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

const ScaleToggleGroup = stencilComponent('scale-toggle-group');

export default {
  title: 'Deprecated Components/Toggle Group',
  component: ScaleToggleGroup,
  subcomponents: {
    'scale-toggle-button': 'scale-toggle-button',
  },
  argTypes: {
    background: {
      control: { type: 'select', options: ['white', 'grey'] },
    },
    size: {
      control: { type: 'select', options: ['xs', 'small', 'regular', 'large'] },
    },
    fullWidth: {
      control: { type: 'boolean' },
    },
    ariaLabelTranslation: {
      control: { type: 'text' },
    },
    colorScheme: {
      description: `Deprecated; variant should replace colorScheme`,
    },
    variant: {
      control: { type: 'select', options: ['color', 'monochrome'] },
    },
  },
};

const Template = (args, { argTypes }) => ({
  components: { ScaleToggleGroup },
  props: {
    label: String,
    icon: String,
    ...ScaleToggleGroup.props,
  },
  template: `
    <scale-toggle-group
      :size="size"
      :background="background"
      :full-width="fullWidth"
      :disabled="disabled"
      :hide-border="hideBorder"
      :single-select="singleSelect"
      :aria-label-translation="ariaLabelTranslation"
      :variant="variant"
      :styles="styles"
    >
      <scale-toggle-button aria-label-toggle-button="Label">Label</scale-toggle-button>
      <scale-toggle-button aria-label-toggle-button="Label">Label</scale-toggle-button>
      <scale-toggle-button aria-label-toggle-button="Label" selected>Label</scale-toggle-button>
    </scale-toggle-group>
  `,
});

const TemplateAriaTranslation = (args, { argTypes }) => ({
  components: { ScaleToggleGroup },
  props: {
    label: String,
    icon: String,
    ...ScaleToggleGroup.props,
  },
  template: `
    <scale-toggle-group
      :size="size"
      :background="background"
      :full-width="fullWidth"
      :disabled="disabled"
      :hide-border="hideBorder"
      :single-select="singleSelect"
      :aria-label-translation="ariaLabelTranslation"
      :variant="variant"
      :styles="styles"
    >
      <scale-toggle-button 
        aria-label-toggle-button="Drück mich"
        aria-lang-selected="selektiert"
        aria-lang-deselected="deselektiert">Label
      </scale-toggle-button>
      <scale-toggle-button 
        aria-label-toggle-button="Drück mich"
        aria-lang-selected="selektiert"
        aria-lang-deselected="deselektiert">Label
      </scale-toggle-button>
      <scale-toggle-button 
        aria-label-toggle-button="Drück mich"
        aria-lang-selected="selektiert"
        aria-lang-deselected="deselektiert"
        selected
        >Label
      </scale-toggle-button>
    </scale-toggle-group>
  `,
});

const TemplateIcons = (args, { argTypes }) => ({
  components: { ScaleToggleGroup },
  props: {
    label: String,
    iconBefore: Boolean,
    ...ScaleToggleGroup.props,
  },
  template: `
    <scale-toggle-group
      :size="size"
      :background="background"
      :full-width="fullWidth"
      :disabled="disabled"
      :hide-border="hideBorder"
      :single-select="singleSelect"
      :aria-label-translation="ariaLabelTranslation"
      :variant="variant"
      :styles="styles"
    >
      <scale-toggle-button v-if="iconBefore" aria-label-toggle-button="Label">
        <scale-icon-action-search /> Label
      </scale-toggle-button>
      <scale-toggle-button v-if="!iconBefore" icon-only="true" aria-label-toggle-button="search">
        <scale-icon-action-search />
      </scale-toggle-button>
      <scale-toggle-button v-if="iconBefore">
        <scale-icon-action-search /> Label
      </scale-toggle-button>
      <scale-toggle-button v-if="!iconBefore" icon-only="true" aria-label-toggle-button="search">
        <scale-icon-action-search />
      </scale-toggle-button>
      <scale-toggle-button v-if="iconBefore">
        <scale-icon-action-search /> Label
      </scale-toggle-button>
      <scale-toggle-button v-if="!iconBefore" icon-only="true" aria-label-toggle-button="search">
        <scale-icon-action-search />
      </scale-toggle-button>
    </scale-toggle-group>
  `,
});

export const Standard = {
  name: 'Standard',
  args: {},
  render: withArgs(Template),
};

export const MonochromeVariant = {
  name: 'Monochrome Variant',
  args: {
    variant: 'monochrome',
  },
  render: withArgs(Template),
};

export const GreyBackground = {
  name: 'Grey Background',
  args: {
    background: 'grey',
  },
  render: withArgs(Template),
};

export const NoBorder = {
  name: 'No Border',
  args: {
    hideBorder: true,
  },
  render: withArgs(Template),
};

export const SmallSize = {
  name: 'Small Size',
  args: {
    size: 'small',
  },
  render: withArgs(Template),
};

export const FullWidth = {
  name: 'Full Width',
  args: {
    fullWidth: true,
  },
  render: withArgs(Template),
};

export const SingleSelect = {
  name: 'Single Select',
  args: {
    singleSelect: true,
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

export const AccessibilityGerman = {
  name: 'Accessibility German',
  args: {
    ariaLabelTranslation:
      'wechsel schalter gruppe mit $slottedButtons schaltern',
  },
  render: withArgs(TemplateAriaTranslation),
};

export const IconBefore = {
  name: 'Icon Before',
  args: {
    iconBefore: true,
  },
  render: withArgs(TemplateIcons),
};

export const IconOnly = {
  name: 'Icon Only',
  args: {
    iconBefore: false,
  },
  render: withArgs(TemplateIcons),
};
