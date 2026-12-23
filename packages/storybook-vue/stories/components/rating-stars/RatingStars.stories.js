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
