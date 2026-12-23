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

const ScaleMenuFlyout = stencilComponent('scale-menu-flyout');

export default {
  title: 'Components/Flyout Menu',
  component: ScaleMenuFlyout,
  subcomponents: {
    'scale-menu-flyout-list': 'scale-menu-flyout-list',
    'scale-menu-flyout-item': 'scale-menu-flyout-item',
    'scale-menu-flyout-divider': 'scale-menu-flyout-divider',
  },
  argTypes: {
    direction: {
      control: {
        type: 'select',
        options: [
          'bottom-right',
          'bottom-left',
          'top-right',
          'top-left',
          'right',
          'left',
        ],
      },
      description:
        'Set preference for where the menu appears, space permitting',
    },
    closeOnSelect: {
      control: {
        type: 'boolean',
      },
      description:
        'Determines whether the dropdown should close when a menu item is selected',
    },
    triggerHasPopup: {
      control: {
        type: 'boolean',
      },
      description:
        'Determines whether the flyout trigger should get the aria-haspopup attribute ',
    },
  },
};

export const Standard = {
  name: 'Standard',
  render: withArgs(() => ({
    props: {
      ...ScaleMenuFlyout.props,
    },
    template: `
        <div style="display:flex; height:200px;">
          <scale-menu-flyout
            :direction="direction"
            :close-on-select="String(closeOnSelect)"
          >
            <scale-button slot="trigger" variant="secondary" icon-only>
              <scale-icon-service-settings accessibility-title="Open menu"></scale-icon-service-settings>
            </scale-button>
            <scale-menu-flyout-list>
              <scale-menu-flyout-item>Menu Item 1</scale-menu-flyout-item>
              <scale-menu-flyout-item>Menu Item 2</scale-menu-flyout-item>
              <scale-menu-flyout-item>Menu Item 3</scale-menu-flyout-item>
            </scale-menu-flyout-list>
          </scale-menu-flyout>
        </div>
      `,
  })),
};

export const CascadingMenu = {
  name: 'Cascading Menu',
  render: withArgs(() => ({
    template: `
      <div style="display:flex; height:400px;">
        <scale-menu-flyout>
          <scale-button slot="trigger" variant="secondary" icon-only>
            <scale-icon-action-filter accessibility-title="Open menu"></scale-icon-action-filter>
          </scale-button>
          <scale-menu-flyout-list>
            <scale-menu-flyout-item>Item Title</scale-menu-flyout-item>
            <scale-menu-flyout-item>Really Quite Long Item Title</scale-menu-flyout-item>
            <scale-menu-flyout-divider></scale-menu-flyout-divider>
            <scale-menu-flyout-item>Item With Suffix 1<span slot="suffix">⌘X</span></scale-menu-flyout-item>
            <scale-menu-flyout-item>Item With Suffix 2<span slot="suffix">⌘Y</span></scale-menu-flyout-item>
            <scale-menu-flyout-item disabled>Item With Suffix 3<span slot="suffix">⌘Z</span></scale-menu-flyout-item>
            <scale-menu-flyout-divider></scale-menu-flyout-divider>
            <scale-menu-flyout-item>
              Other Options
              <scale-menu-flyout-list slot="sublist">
                <scale-menu-flyout-item><scale-icon-action-cut-paste slot="prefix"></scale-icon-action-cut-paste>Item With Prefix 1</scale-menu-flyout-item>
                <scale-menu-flyout-item>
                  <scale-icon-action-loop slot="prefix"></scale-icon-action-loop>Item With Prefix 2
                  <scale-menu-flyout-list slot="sublist">
                    <scale-menu-flyout-item>Third Level Item 1</scale-menu-flyout-item>
                    <scale-menu-flyout-item>Third Level Item 2</scale-menu-flyout-item>
                    <scale-menu-flyout-item>Third Level Item 3</scale-menu-flyout-item>
                  </scale-menu-flyout-list>
                </scale-menu-flyout-item>
                <scale-menu-flyout-item><scale-icon-action-more slot="prefix"></scale-icon-action-more>Item With Prefix 3</scale-menu-flyout-item>
              </scale-menu-flyout-list>
            </scale-menu-flyout-item>
          </scale-menu-flyout-list>
        </scale-menu-flyout>
      </div>  
      `,
  })),
};

export const CheckedToggle = {
  name: 'Checked Toggle',
  render: withArgs(() => ({
    methods: {
      toggleChecked: function (event) {
        event.target.checked = !event.target.checked;
      },
    },
    template: `
        <scale-menu-flyout close-on-select="false">
          <scale-button slot="trigger" variant="secondary">
            Options <scale-icon-navigation-collapse-down aria-hidden="true"></scale-icon-navigation-collapse-down>
          </scale-button>
          <scale-menu-flyout-list @scale-select="toggleChecked">
            <scale-menu-flyout-item checkable="checkbox">Toggle option 1</scale-menu-flyout-item>
            <scale-menu-flyout-item checkable="checkbox" checked>Toggle option 2</scale-menu-flyout-item>
            <scale-menu-flyout-item checkable="checkbox">Toggle option 3</scale-menu-flyout-item>
            <scale-menu-flyout-item checkable="checkbox">Toggle option 4</scale-menu-flyout-item>
          </scale-menu-flyout-list>
        </scale-menu-flyout>
      `,
  })),
};
