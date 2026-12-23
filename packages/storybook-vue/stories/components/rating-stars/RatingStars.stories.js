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

const ScaleRatingStars = stencilComponent('scale-rating-stars', {
  props: {
    // Story default that differs from the component default.
    rating: { type: Number, default: 3 },
  },
});

export default {
  title: 'Components/Rating Stars',
  component: ScaleRatingStars,
  argTypes: {
    starSize: {
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'large' },
      },
      description: `(optional) DEPRECATED; size should be used instead of starSize`,
      control: { type: 'select', options: ['large', 'small'] },
    },
    size: {
      table: {
        type: { summary: 'string' },
        defaultValue: {
          summary: 'large',
        },
      },
      description: `(optional) size of the stars. Overwritten by DEPRECATED starSize`,
      control: { type: 'select', options: ['large', 'small'] },
    },
    minRating: {
      table: {
        type: { summary: 'number' },
        defaultValue: {
          summary: 0,
        },
      },
      description: `(optional) DEPRECATED; minimum rating value. Will be dropped on next release`,
      control: { type: 'number' },
    },
    maxRating: {
      table: {
        type: { summary: 'number' },
        defaultValue: {
          summary: 5,
        },
      },
      description: `(optional) DEPRECATED; max should be used instead of maxRating`,
      control: { type: 'number' },
    },
    max: {
      table: {
        type: { summary: 'number' },
        defaultValue: {
          summary: 5,
        },
      },
      description: `(optional) The upper limit of the rating. Overwritten by DEPRECATED maxRating`,
      control: { type: 'number' },
    },
    rating: {
      table: {
        type: { summary: 'number' },
        defaultValue: {
          summary: 0,
        },
      },
      description: `(optional) Represents the current value of the rating`,
      control: { type: 'number' },
    },
    readonly: {
      table: {
        type: { summary: 'boolean' },
        defaultValue: {
          summary: false,
        },
      },
      description: `(optional) makes the rating non-interactive (but still accessible)`,
      control: { type: 'boolean' },
    },
    disabled: {
      table: {
        type: { summary: 'boolean' },
        defaultValue: {
          summary: false,
        },
      },
      description: `(optional) disables input`,
      control: { type: 'boolean' },
    },
    ariaLabelTranslation: {
      table: {
        type: { summary: 'string' },
        defaultValue: {
          summary: '$rating out of $max stars',
        },
      },
      description: `(optional) a11y text for getting meaningful value.`,
      control: { type: 'text' },
    },
    label: {
      table: {
        type: { summary: 'string' },
        defaultValue: {
          summary: 'rating label',
        },
      },
      description: `(optional) rating label`,
      control: { type: 'text' },
    },
    infoText: {
      table: {
        type: { summary: 'string' },
      },
      description: `(optional) info text`,
      control: { type: 'text' },
    },
  },
};

const Template = (args, { argTypes }) => ({
  components: { ScaleRatingStars },
  props: {
    label: String,
    ...ScaleRatingStars.props,
  },
  template: `
  <scale-rating-stars
    :max-rating="maxRating"
    :max="max"
    :min-rating="minRating"
    :rating="rating"
    :star-size="starSize"
    :size="size"
    :disabled="disabled"
    :aria-label-translation="ariaLabelTranslation"
    :label="label"
    :readonly="readonly"
    :info-text="infoText"
    :hide-label="hideLabel"
    custom-styles
  >
  </scale-rating-stars>
    `,
});

export const InfoTextAndCustomLabel = {
  name: 'Info Text and custom Label',
  args: {
    rating: 3,
    label: 'Custom Rating Label',
  },
  render: withArgs(Template),
};

export const Disabled = {
  name: 'Disabled',
  args: {
    disabled: true,
    rating: 2,
  },
  render: withArgs(Template),
};

export const Small = {
  name: 'Small',
  args: {
    rating: 4,
    size: 'small',
  },
  render: withArgs(Template),
};

export const AriaLabelTranslation = {
  name: 'Aria Label Translation',
  args: {
    rating: 1,
    ariaLabelTranslation: '$rating out of $maxRating stars',
  },
  render: withArgs(Template),
};

export const HiddenLabel = {
  name: 'Hidden Label',
  args: {
    rating: 4,
    hideLabel: true,
  },
  render: withArgs(Template),
};

export const Readonly = {
  name: 'Readonly',
  args: {
    rating: 3,
    readonly: true,
  },
  render: withArgs(Template),
};
