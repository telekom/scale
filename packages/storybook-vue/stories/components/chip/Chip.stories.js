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

const ScaleChip = stencilComponent('scale-chip', {
  props: {
    // Story default that differs from the component default.
    styles: { type: String, default: 'switch' },
  },
});

export default {
  title: 'Components/Chip',
  component: ScaleChip,
  argTypes: {
    variant: {
      control: {
        type: 'select',
        options: ['standard', 'outline'],
      },
    },
    type: {
      description: `"persistent" (default) — Chip is toggleable: clicking or pressing Space toggles selected and emits the change event (scale-change).
                    "dynamic" — Chip is dismissable: clicking the chip does not toggle selection (selection must be managed externally). When selected, a close/dismiss button is shown; clicking that button emits the close event (scale-close).`,
      control: {
        type: 'select',
        options: ['dynamic', 'persistent'],
      },
    },
    disabled: {
      description: `only valid for persistent type`,
    },
    checkmarkAccessibilityTitle: {
      description: '(optional) Checkmark icon accessibility title',
    },
    checkmarkDecorative: {
      description:
        '(optional) If true, hide the checkmark icon from screen readers',
    },
    ariaCheckedState: {
      description:
        ' DEPRECATED - (optional) chip aria-checked - should be derived from selected state attribute',
    },
  },
};

const Template = (args, { argTypes }) => ({
  components: { ScaleChip },
  props: {
    label: String,
    ...ScaleChip.props,
  },
  template: `
        <ScaleChip
            :variant="variant"
            :type="type"
            :selected="selected"
            :disabled="disabled"
            :styles="styles"
            :label="label"
            :dismiss-text="dismissText"
            :checkmark-accessibility-title="checkmarkAccessibilityTitle"
            :checkmark-decorative="checkmarkDecorative"
            :aria-role-title="ariaRoleTitle"
            :aria-checked-state="ariaCheckedState"
        >{{label}}</ScaleChip>
  `,
});

const TemplateIcon = (args, { argTypes }) => ({
  props: {
    label: String,
    ...ScaleChip.props,
  },
  template: `
 <scale-chip
      :selected="selected"
      :type="type"
      :label="label"
      :disabled="disabled"
      :styles="styles"
      :checkmark-accessibility-title="checkmarkAccessibilityTitle"
      :checkmark-decorative="checkmarkDecorative"
      >
      {{label}}
      <div slot="chip-icon">
        <scale-icon-action-favorite accessibility-title="favorite" />
      </div>
    </scale-chip>
  `,
});

const TemplateInteractive = (args, { argTypes }) => ({
  components: { ScaleChip },
  template: `
  <div>
    <div style="height: 20px;">Dismisable options:</div>
      <ul aria-label="selection" style="display: flex; list-style: none; padding: 0;">
        <li v-for="chipLabel in labels" :key="chipLabel" style="margin-right: 4px;">
          <ScaleChip
            type="dynamic"
            :label="chipLabel"
            :selected="selectedChip === chipLabel"
            @scale-close="removeChip(chipLabel)"
          >
            {{chipLabel}}
          </ScaleChip>
        </li>
       
      </ul>   
    </div>
  `,
  methods: {
    removeChip(label) {
      this.labels = this.labels.filter((l) => l !== label);
      this.selectedChip = this.labels[0];
      this.$nextTick(() => {
        const firstChip = this.$el.querySelector('ul > li > scale-chip');
        if (firstChip && firstChip.shadowRoot) {
          const button = firstChip.shadowRoot.querySelector('span > button');
          if (button) button.focus();
        }
      });
    },
  },
  data: () => ({
    labels: ['option 1', 'option 2', 'option 3', 'option 4'],
    selectedChip: 'option 1',
  }),
});

export const Standard = {
  name: 'Standard',
  args: {
    label: 'Label',
  },
  render: withArgs(Template),
};

export const PersistentStandard = {
  name: 'Persistent Standard',
  args: {
    label: 'Label',
  },
  render: withArgs(Template),
};

export const PersistentStandardSelected = {
  name: 'Persistent Standard Selected',
  args: {
    label: 'Label',
    selected: true,
  },
  render: withArgs(Template),
};

export const PersistentStandardDisabled = {
  name: 'Persistent Standard Disabled',
  args: {
    label: 'Label',
    disabled: true,
  },
  render: withArgs(Template),
};

export const PersistentStandardSelectedDisabled = {
  name: 'Persistent Standard Selected Disabled',
  args: {
    label: 'Label',
    disabled: true,
    selected: true,
  },
  render: withArgs(Template),
};

export const PersistentOutline = {
  name: 'Persistent Outline',
  args: {
    label: 'Label',
    variant: 'outline',
  },
  render: withArgs(Template),
};

export const PersistentOutlineSelected = {
  name: 'Persistent Outline Selected',
  args: {
    label: 'Label',
    variant: 'outline',
    selected: true,
  },
  render: withArgs(Template),
};

export const PersistentOutlineDisabled = {
  name: 'Persistent Outline Disabled',
  args: {
    variant: 'outlined',
    label: 'Label',
    disabled: true,
  },
  render: withArgs(Template),
};

export const PersistentOutlineSelectedDisabled = {
  name: 'Persistent Outline Selected Disabled',
  args: {
    variant: 'outlined',
    label: 'Label',
    disabled: true,
    selected: true,
  },
  render: withArgs(Template),
};

export const DynamicSuggestion = {
  name: 'Dynamic Suggestion',
  args: {
    label: 'Label',
    type: 'dynamic',
    variant: 'standard',
  },
  render: withArgs(Template),
};

export const DynamicSelectionStandard = {
  name: 'Dynamic Selection Standard',
  args: {
    label: 'Label',
    type: 'dynamic',
    variant: 'standard',
    selected: true,
  },
  render: withArgs(Template),
};

export const DynamicSelectionOutline = {
  name: 'Dynamic Selection Outline',
  args: {
    label: 'Label',
    type: 'dynamic',
    variant: 'outline',
    selected: true,
  },
  render: withArgs(Template),
};

export const IconText = {
  name: 'Icon+Text',
  args: {
    label: 'Label',
  },
  render: withArgs(TemplateIcon),
};

export const Interactive = {
  name: 'Interactive',
  render: withArgs(TemplateInteractive),
};
