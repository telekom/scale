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

const ScaleSidebarNav = stencilComponent('scale-sidebar-nav', {
  props: {
    // Story-only props (not on the element).
    ariaLabelSiderbarNav: String,
    collapsed: Boolean,
  },
});
const ScaleSidebarNavCollapsible = stencilComponent(
  'scale-sidebar-nav-collapsible'
);
const ScaleSidebarNavItem = stencilComponent('scale-sidebar-nav-item');

export default {
  title: 'Components/Sidebar Navigation',
  component: ScaleSidebarNav,
  subcomponents: {
    'scale-sidebar-nav-collapsible': 'scale-sidebar-nav-collapsible',
    'scale-sidebar-nav-item': 'scale-sidebar-nav-item',
  },
  argTypes: {
    collapsible: {
      description:
        'Set to `true` to make the sidebar toggleable (useful for small screens)',
    },
    collapsibleMediaQuery: {
      description: 'Automatically set `collapsible` based on this media query',
    },
    collapsibleLabel: { description: 'Label for toggle button' },
  },
};

const Template = (args, { argTypes }) => ({
  props: {
    width: { type: String },
    ...ScaleSidebarNav.props,
  },
  computed: {
    wrapperStyles() {
      return {
        maxWidth: this.width,
      };
    },
  },
  template: `
    <div :style="wrapperStyles">
      <scale-sidebar-nav
        :arial-label-sidebar-nav="ariaLabelSiderbarNav"
        :collapsible="collapsible"
        :collapsible-label="collapsibleLabel"
        :collapsible-media-query="collapsibleMediaQuery"
        :styles="styles"
        :collapsed="collapsed"
      >
        <scale-sidebar-nav-item>
          <a href="#">Overview</a>
        </scale-sidebar-nav-item>
        <scale-sidebar-nav-collapsible label="Reference" expanded>
          <scale-sidebar-nav-collapsible label="Function A" expanded>
            <scale-sidebar-nav-item current active>
              <a href="#">Endpoint 1</a>
            </scale-sidebar-nav-item>
            <scale-sidebar-nav-item>
              <a href="#">Endpoint 2</a>
            </scale-sidebar-nav-item>
            <scale-sidebar-nav-item>
              <a href="#">Endpoint 3</a>
            </scale-sidebar-nav-item>
          </scale-sidebar-nav-collapsible>
          <scale-sidebar-nav-collapsible label="Function B">
            <scale-sidebar-nav-item>
              <a href="#">Endpoint 4</a>
            </scale-sidebar-nav-item>
            <scale-sidebar-nav-item>
              <a href="#">Endpoint 5</a>
            </scale-sidebar-nav-item>
            <scale-sidebar-nav-item>
              <a href="#">Endpoint 6</a>
            </scale-sidebar-nav-item>
          </scale-sidebar-nav-collapsible>
        </scale-sidebar-nav-collapsible>
        <scale-sidebar-nav-collapsible label="Etcetera">
          <scale-sidebar-nav-item>
            <a href="#">Some foo</a>
          </scale-sidebar-nav-item>
          <scale-sidebar-nav-item>
            <a href="#">More bar</a>
          </scale-sidebar-nav-item>
          <scale-sidebar-nav-item>
            <a href="#">Links baz</a>
          </scale-sidebar-nav-item>
        </scale-sidebar-nav-collapsible>
        <scale-sidebar-nav-item>
          <a href="#">Console</a>
        </scale-sidebar-nav-item>
      </scale-sidebar-nav>
    </div>
  `,
});

export const Standard = {
  name: 'Standard',
  args: { collapsibleLabel: 'Explore this topic' },
  render: withArgs(Template),
};

export const ActiveOnLevel1 = {
  name: 'Active on Level 1',
  render: withArgs(() => ({
    template: `
        <scale-sidebar-nav>
          <scale-sidebar-nav-item>
            <a href="#">Overview</a>
          </scale-sidebar-nav-item>
          <scale-sidebar-nav-item current active>
            <a href="#">Resources</a>
          </scale-sidebar-nav-item>
          <scale-sidebar-nav-item>
            <a href="#">Console</a>
          </scale-sidebar-nav-item>
        </scale-sidebar-nav>
      `,
  })),
};

export const ActiveOnLevel2 = {
  name: 'Active on Level 2',
  render: withArgs(() => ({
    template: `
        <scale-sidebar-nav>
          <scale-sidebar-nav-item>
            <a href="#">Overview</a>
          </scale-sidebar-nav-item>
          <scale-sidebar-nav-collapsible label="Reference" expanded>
            <scale-sidebar-nav-item current active>
              <a href="#">Day</a>
            </scale-sidebar-nav-item>
            <scale-sidebar-nav-item>
              <a href="#">Night</a>
            </scale-sidebar-nav-item>
          </scale-sidebar-nav-collapsible>
          <scale-sidebar-nav-item>
            <a href="#">Console</a>
          </scale-sidebar-nav-item>
        </scale-sidebar-nav>
      `,
  })),
};

export const ActiveOnLevel3 = {
  name: 'Active on Level 3',
  render: withArgs(() => ({
    template: `
        <scale-sidebar-nav>
          <scale-sidebar-nav-collapsible label="Reference" expanded>
            <scale-sidebar-nav-collapsible label="Function A" expanded>
              <scale-sidebar-nav-item current active>
                <a href="#">Endpoint 1</a>
              </scale-sidebar-nav-item>
              <scale-sidebar-nav-item>
                <a href="#">Endpoint 2</a>
              </scale-sidebar-nav-item>
            </scale-sidebar-nav-collapsible>
          </scale-sidebar-nav-collapsible>
        </scale-sidebar-nav>
      `,
  })),
};

export const CustomMediaQuery = {
  name: 'Custom Media Query',
  args: {
    collapsibleLabel: 'Menu',
    collapsibleMediaQuery: '(max-width: 44em)',
  },
  render: withArgs(Template),
};
