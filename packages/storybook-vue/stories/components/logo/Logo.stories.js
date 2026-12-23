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

const ScaleLogo = stencilComponent('scale-logo', {
  props: {
    // Story defaults that differ from the component defaults.
    focusable: { type: Boolean, default: false },
    language: { type: String, default: 'de' },
  },
});

export default {
  title: 'Components/Logo',
  component: ScaleLogo,
  argTypes: {
    variant: {
      control: {
        type: 'select',
        options: ['magenta', 'white'],
      },
    },
    language: {
      control: {
        type: 'select',
        options: [
          'de',
          'en',
          'cz',
          'hr',
          'hu',
          'me',
          'mk_kyr',
          'mk_lat',
          'ro',
          'sk',
          '',
        ],
      },
      description: `DEPRECATED - localized brand claim is not shown anymore.`,
    },
  },
};

const Template = (args, { argTypes }) => ({
  components: { ScaleLogo },
  props: {
    label: String,
    ...ScaleLogo.props,
  },
  template: `
    <div :style="variant === 'white' ? 'background: #e20074; padding: 12px;' : null">
        <scale-logo
            :variant="variant"
            :transparent="transparent"
            :language="language"
            :size="size"
            :href="href"
            :logo-title="logoTitle"
            :logo-hide-title="logoHideTitle"
            :styles="styles"
        >
        </scale-logo>
    </div>
    `,
});

export const Standard = {
  name: 'Standard',
  args: {},
  render: withArgs(Template),
};

export const White = {
  name: 'White',
  args: {
    variant: 'white',
  },
  render: withArgs(Template),
};

export const Sizing = {
  name: 'Sizing',
  args: {
    size: 100,
  },
  render: withArgs(Template),
};

export const Link = {
  name: 'Link',
  args: {
    language: 'de',
    href: 'https://www.telekom.de/start',
    logoTitle: 'Telekom Logo – Erleben, was verbindet – Zur Startseite',
  },
  render: withArgs(Template),
};
