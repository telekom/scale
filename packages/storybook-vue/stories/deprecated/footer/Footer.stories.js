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
import { footerNavigation } from '../brand-header-navigation/fixtures';
import { stencilComponent } from '../../../.storybook/addons/stencil-docs/vue.js';

const AppFooter = stencilComponent('scale-app-footer', {
  props: {
    // Story-only props (not on the element).
    claimLang: String,
  },
});

// Like the old Storybook 6 page: follow the color mode that the toolbar
// persists in localStorage.
const setColorMode = () => {
  try {
    document.body.dataset.mode = JSON.parse(
      window.localStorage.getItem('persistedColorMode')
    );
  } catch (e) {}
};

export default {
  title: 'Deprecated Components/Footer',
  component: AppFooter,
  argTypes: {
    footerNavigation: {
      control: {
        type: 'text',
      },
      description: 'each item takes an optional onClick handler',
    },
    claimLang: {
      control: {
        type: 'select',
        options: [
          'de',
          'en',
          'cz',
          'hr',
          'hu',
          'me',
          'mk_lat',
          'mk_kyr',
          'ro',
          'sk',
        ],
      },
    },
    variant: {
      control: { type: 'select', options: ['angular', 'standard', 'minimal'] },
    },
  },
};

const Template = (args, { argTypes }) => ({
  components: { AppFooter },
  props: AppFooter.props,
  template: `
    <div style="margin: -1rem;">
      <scale-app-footer
        :footer-navigation="footerNavigation"
        :variant="variant"
        :copyright="copyright"
      >
      </scale-app-footer>
    </div>
  `,
});

export const Standard = {
  name: 'Standard',
  args: {
    claimLang: 'en',
    footerNavigation: JSON.stringify(footerNavigation),
  },
  parameters: { docs: { story: { inline: false, iframeHeight: 500 } } },
  render: withArgs((args, context) => {
    setColorMode();
    return Template(args, context);
  }),
};

export const Minimal = {
  name: 'Minimal',
  args: {
    claimLang: 'en',
    footerNavigation: JSON.stringify(footerNavigation),
    variant: 'minimal',
  },
  parameters: { docs: { story: { inline: false, iframeHeight: 500 } } },
  render: withArgs((args, context) => {
    setColorMode();
    return Template(args, context);
  }),
};

export const CustomSlots = {
  name: 'Custom Slots',
  args: {
    claimLang: 'en',
  },
  parameters: { docs: { story: { inline: false, iframeHeight: 500 } } },
  render: withArgs(
    () => (
      setColorMode(),
      {
        components: { AppFooter },
        props: AppFooter.props,
        template: `
        <div style="margin: -1rem;">
          <scale-app-footer
            
            :variant="variant"
            :copyright="copyright"
          >
            <div slot="navigation">
              <span>custom navigation placeholder</span>
            </div>
            <div slot="logo">
              <span>custom logo placeholder</span>
            </div>
          </scale-app-footer>
        </div>
      `,
      }
    )
  ),
};
