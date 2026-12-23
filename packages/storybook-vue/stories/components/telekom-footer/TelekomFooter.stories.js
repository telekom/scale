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
import TelekomFooter from './Footer.vue';
import { footerNavigation } from './fixtures';
import { stencilComponent } from '../../../.storybook/addons/stencil-docs/vue.js';

const FooterContent = stencilComponent('scale-telekom-footer-content');
const TelekomFooterDataBackCompat = stencilComponent(
  'scale-telekom-footer-data-back-compat'
);

export default {
  title: 'Components/Telekom Footer',
  // The API tables come from the Stencil docs-json of this tag.
  component: stencilComponent('scale-telekom-footer'),
  subcomponents: {
    'scale-telekom-footer-content': 'scale-telekom-footer-content',
    'scale-telekom-footer-extended-navigation':
      'scale-telekom-footer-extended-navigation',
    'scale-telekom-footer-extended-navigation-column':
      'scale-telekom-footer-extended-navigation-column',
    'scale-telekom-footer-data-back-compat':
      'scale-telekom-footer-data-back-compat',
  },
  argTypes: {
    type: {
      control: { type: 'select' },
      options: ['minimal', 'standard'],
    },
  },
  args: { type: 'standard' },
};

const Template = (args, { argTypes }) => ({
  components: { TelekomFooter },
  props: TelekomFooter.props,
  template: `
    <scale-telekom-footer 
        :type="type"
    >
      <scale-telekom-footer-content>
        <span slot="notice"> © Deutsche Telekom AG </span>
        <ul slot="navigation">
          <li>
            <a href="#">
              Imprint
            </a>
          </li>
          <li>
            <a href="#">
              Data privacy
            </a>
          </li>
          <li>
            <a href="#">
              Terms and conditions
            </a>
          </li>
          <li>
            <a href="#">
              Consumer protection
            </a>
          </li>
          <li>
            <a href="#">
              Product information sheet
            </a>
          </li>
          <li>
            <a href="#">
              Youth protection
            </a>
          </li>
        </ul>
      </scale-telekom-footer-content>
    </scale-telekom-footer> 
  `,
});

const TemplateMinimal = (args, { argTypes }) => ({
  components: { TelekomFooter },
  props: TelekomFooter.props,
  template: `
  <div style="position: relative; height: 100%;">
    <scale-telekom-footer 
        :type="type"
        style="position:absolute; bottom: 0;  width: 100%;"
    >
      <scale-telekom-footer-content>
        <span slot="notice"> © Deutsche Telekom AG </span>
        <ul slot="navigation">
          <li>
            <a href="#">
              Imprint
            </a>
          </li>
          <li>
            <a href="#">
              Data privacy
            </a>
          </li>
          <li>
            <a href="#">
              Terms and conditions
            </a>
          </li>
          <li>
            <a href="#">
              Consumer protection
            </a>
          </li>
          <li>
            <a href="#">
              Product information sheet
            </a>
          </li>
          <li>
            <a href="#">
              Youth protection
            </a>
          </li>
        </ul>
      </scale-telekom-footer-content>
    </scale-telekom-footer> 
    </div>
  `,
});

const ExtendedTemplate = (args, { argTypes }) => ({
  components: { TelekomFooter },
  props: TelekomFooter.props,
  template: `
    <scale-telekom-footer
      :type="type"
    >
      <scale-telekom-footer-content>
        <scale-telekom-footer-extended-navigation slot="extended-navigation">
          <scale-telekom-footer-extended-navigation-column heading="Topic One">
            <ul>
              <li>
                <a href="#">Topic One</a>
              </li>
              <li>
                <a href="#">Topic One</a>
              </li>
              <li>
                <a href="#">Topic One</a>
              </li>
              <li>
                <a href="#">Topic One</a>
              </li>
            </ul>
          </scale-telekom-footer-extended-navigation-column>
          <scale-telekom-footer-extended-navigation-column heading="Topic Two">
            <ul>
              <li>
                <a href="#">Topic Two</a>
              </li>
              <li>
                <a href="#">Topic Two</a>
              </li>
              <li>
                <a href="#">Topic Two</a>
              </li>
              <li>
                <a href="#">Topic Two</a>
              </li>
            </ul>
          </scale-telekom-footer-extended-navigation-column>
          <scale-telekom-footer-extended-navigation-column
            heading="Topic Three"
          >
            <ul>
              <li>
                <a href="#">Topic Three </a>
              </li>
              <li>
                <a href="#">Topic Three </a>
              </li>
              <li>
                <a href="#">Topic Three </a>
              </li>
              <li>
                <a href="#">Topic Three </a>
              </li>
            </ul>
          </scale-telekom-footer-extended-navigation-column>
          <scale-telekom-footer-extended-navigation-column heading="Topic Four">
            <ul>
              <li>
                <a href="#">Topic Four </a>
              </li>
              <li>
                <a href="#">Topic Four </a>
              </li>
              <li>
                <a href="#">Topic Four </a>
              </li>
              <li>
                <a href="#">Topic Four </a>
              </li>
            </ul>
          </scale-telekom-footer-extended-navigation-column>
        </scale-telekom-footer-extended-navigation>
        <span slot="notice"> © Deutsche Telekom AG </span>
        <ul slot="navigation">
          <li>
            <a href="#"> Imprint </a>
          </li>
          <li>
            <a href="#"> Data privacy </a>
          </li>
          <li>
            <a href="#"> Terms and conditions </a>
          </li>
          <li>
            <a href="#"> Consumer protection </a>
          </li>
          <li>
            <a href="#"> Product information sheet </a>
          </li>
          <li>
            <a href="#"> Youth protection </a>
          </li>
        </ul>
      </scale-telekom-footer-content>
    </scale-telekom-footer>
  `,
});

export const Standard = {
  name: 'Standard',
  parameters: { docs: { story: { height: 400 } } },
  render: withArgs(Template),
};

export const Minimal = {
  name: 'Minimal',
  args: {
    type: 'minimal',
  },
  render: withArgs(Template),
};

export const Extended = {
  name: 'Extended',
  parameters: { docs: { story: { height: 600 } } },
  render: withArgs(ExtendedTemplate),
};

export const DataAPI = {
  name: 'Data API',
  args: {
    footerNavigation: JSON.stringify(footerNavigation),
    type: 'minimal',
  },
  // SB6: <Story inline={false} height={500}>
  parameters: { docs: { story: { inline: false, iframeHeight: 500 } } },
  render: withArgs(() => ({
    components: { TelekomFooterDataBackCompat },
    props: TelekomFooterDataBackCompat.props,
    template: `
        <scale-telekom-footer-data-back-compat
          :footer-navigation="footerNavigation"
          :type="type"
          :copyright="copyright"
        >
        </scale-telekom-footer-data-back-compat>
      `,
  })),
};
