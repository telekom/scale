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
import TelekomHeaderTemplate from './TelekomHeaderTemplate.vue';
import {
  mainNavigation,
  iconNavigation,
  addonNavigation,
  sectorNavigation,
  userNavigation,
} from './fixtures';
import { stencilComponent } from '../../../.storybook/addons/stencil-docs/vue.js';

const TelekomHeader = stencilComponent('scale-telekom-header');
const TelekomHeaderDataBackCompat = stencilComponent(
  'scale-telekom-header-data-back-compat',
  {
    props: {
      // Story-only props (not on the element).
      appNameTitle: String,
    },
  }
);
const TelekomProfileMenu = stencilComponent('scale-telekom-profile-menu');

export default {
  title: 'Components/Telekom Brand Header & Navigation',
  component: TelekomHeader,
  subcomponents: {
    'scale-telekom-app-shell': 'scale-telekom-app-shell',
    'scale-telekom-nav-list': 'scale-telekom-nav-list',
    'scale-telekom-nav-item': 'scale-telekom-nav-item',
    'scale-telekom-nav-flyout': 'scale-telekom-nav-flyout',
    'scale-telekom-mega-menu': 'scale-telekom-mega-menu',
    'scale-telekom-mega-menu-column': 'scale-telekom-mega-menu-column',
    'scale-telekom-mobile-flyout-canvas': 'scale-telekom-mobile-flyout-canvas',
    'scale-telekom-mobile-menu': 'scale-telekom-mobile-menu',
    'scale-telekom-mobile-menu-item': 'scale-telekom-mobile-menu-item',
    'scale-telekom-profile-menu': 'scale-telekom-profile-menu',
    'scale-telekom-header-data-back-compat':
      'scale-telekom-header-data-back-compat',
  },
  argTypes: {
    appNameLink: {
      control: {
        type: 'text',
      },
    },
    appName: {
      control: {
        type: 'text',
      },
    },
    appNameClick: {
      control: {
        type: 'disabled',
      },
      description: 'app name click event handler custom function',
    },
    storyName: {
      table: {
        disable: true,
      },
    },
  },
};

const Template = (args, { argTypes }) => ({
  components: { TelekomHeaderTemplate },
  props: {
    ...TelekomHeaderTemplate.props,
    storyName: String,
    // TODO remove these from here since they're included already in TelekomHeaderTemplate
    mainNavAriaLabel: 'Main Navigation',
    metaNavAriaLabel: 'Meta Navigation',
    metaNavExternalAriaLabel: 'External Meta Navigation',
    langSwitcherAriaLabel: 'Language Switcher',
  },
  template: `
    <TelekomHeaderTemplate
      :story-name="storyName"
      :app-name="appName"
      :app-name-link="appNameLink"
      :logo-href="logoHref"
      :logo-title="logoTitle"
      :logo-hide-title="logoHideTitle"
      :meta-nav-aria-label="metaNavAriaLabel"
      :meta-nav-external-aria-label="metaNavExternalAriaLabel"
      :lang-switcher-aria-label="langSwitcherAriaLabel"
      :main-nav-aria-label="mainNavAriaLabel"
    />
  `,
});

const TemplateProfileMenu = (args, { argTypes }) => ({
  components: { TelekomProfileMenu },
  props: TelekomProfileMenu.props,
  template: `
    <div class="wrapper">
      <scale-telekom-app-shell>
        <scale-telekom-header slot="header">
          <scale-telekom-nav-list variant="functions" slot="functions" alignment="right" aria-label="Functions Menu" role="none">
            <telekom-profile-menu
              :app-name="appName"
              :label="label"
              :accessibility-label="accessibilityLabel"
              :close-menu-accessibility-label="closeMenuAccessibilityLabel"
              :service-name="serviceName"
              :service-description="serviceDescription"
              :login-label="loginLabel"
              :login-help-label="loginHelpLabel"
              :register-headline="registerHeadline"
              :register-label="registerLabel"
              :login-settings-label="loginSettingsLabel"
              :logout-label="logoutLabel"
              :logged-in="loggedIn"
              :user-info="userInfo"
              :service-links="serviceLinks"
              :login-url="loginUrl"
              :login-help-url="loginHelpUrl"
              :register-url="registerUrl"
              :login-settings-url="loginSettingsUrl"
              :hide-login-settings="hideLoginSettings"
              :logout-url="logoutUrl"
            ></telekom-profile-menu>
          </scale-telekom-nav-list>
        </scale-telekom-header>
      </scale-telekom-app-shell>
    </div>
  `,
});

export const StandardHeader = {
  name: 'Standard Header',
  args: { storyName: 'StoryStandard' },
  parameters: { docs: { story: { inline: false, iframeHeight: 500 } } },
  render: withArgs(Template),
};

export const ApplicationName = {
  name: 'Application Name',
  args: { storyName: 'StoryStandard', appName: 'Application Name' },
  parameters: { docs: { story: { inline: false, iframeHeight: 500 } } },
  render: withArgs(Template),
};

export const MegaMenu = {
  name: 'Mega Menu',
  args: { storyName: 'StoryMegaMenu', appName: 'Application Name' },
  parameters: { docs: { story: { inline: false, iframeHeight: 500 } } },
  render: withArgs(Template),
};

export const SlimHeader = {
  name: 'Slim Header',
  args: { storyName: 'StorySlim', appName: 'Application Name' },
  parameters: { docs: { story: { inline: false, iframeHeight: 500 } } },
  render: withArgs(Template),
};

export const SubtleHeader = {
  name: 'Subtle Header',
  args: { storyName: 'StorySubtle', appName: 'Application Name' },
  parameters: { docs: { story: { inline: false, iframeHeight: 500 } } },
  render: withArgs(Template),
};

export const ProfileMenuLoggedOut = {
  name: 'Profile Menu / Logged out',
  args: {
    loginUrl: 'https://www.telekom.de/todo/login',
    loginHelpUrl: 'https://www.telekom.de/hilfe/telekom-login',
    registerUrl:
      'https://meinkonto.telekom-dienste.de/telekom/account/registration/assistant/userstatus.xhtml',
    loggedIn: false,
    appName: 'Application',
    label: 'Login',
    accessibilityLabel: 'Login',
    closeMenuAccessibilityLabel: 'Close menu',
    serviceName: 'Customer Center',
    serviceDescription:
      'Manage your contracts, bills, usage overviews, settings, and more.',
    loginLabel: 'Log in',
    loginHelpLabel: 'Help logging in',
    registerHeadline: 'Need an account?',
    registerLabel: 'Register now',
    userInfo: JSON.stringify({
      name: 'Firstname Lastname',
      email: 'example@example.com',
    }),
    serviceLinks: JSON.stringify([
      {
        name: 'Service 1',
        href: 'https://www.telekom.de/service-1',
        icon: 't-product-measure-internet-speed',
      },
      {
        name: 'Service 2',
        href: 'https://www.telekom.de/service-2',
        icon: 'communication-mail-opened',
      },
    ]),
  },
  parameters: { docs: { story: { inline: false, iframeHeight: 500 } } },
  render: withArgs(TemplateProfileMenu),
};

export const ProfileMenuLoggedIn = {
  name: 'Profile Menu / Logged in',
  args: {
    loginSettingsUrl: 'https://www.telekom.de/todo/loginSettings',
    hideLoginSettings: false,
    logoutUrl: 'https://www.telekom.de/todo/logout',
    loggedIn: true,
    appName: 'Application',
    label: 'Alexander',
    accessibilityLabel: 'open user menu: Alexander',
    closeMenuAccessibilityLabel: 'close menu',
    loginSettingsLabel: 'Login Settings',
    logoutLabel: 'Log out',
    userInfo: JSON.stringify({
      name: 'Alexander Dreyer',
      email: 'alexander.dreyer@t-online.de',
    }),
    serviceLinks: JSON.stringify([
      {
        name: 'My Account',
        href: 'https://www.telekom.de/mein-kundencenter',
        icon: 't-product-measure-internet-speed',
      },
      {
        name: 'E-Mail Center',
        href: 'https://www.telekom.de/e-mail/e-mail-center',
        icon: 'communication-mail-opened',
      },
      {
        name: 'MagentaTV',
        href: 'https://web.magentatv.de/EPG/',
        icon: 't-product-magenta-tv',
      },
      {
        name: 'MagentaSport',
        href: 'https://www.magentasport.de',
        icon: 't-product-telekom-1t1',
      },
      {
        name: 'MagentaCLOUD',
        href: 'https://magentacloud.de',
        icon: 'action-upload-to-cloud',
      },
      {
        name: 'MagentaHome Web',
        href: 'https://cockpit.telekom.net',
        icon: 'home-smarthome',
      },
    ]),
  },
  parameters: { docs: { story: { inline: false, iframeHeight: 650 } } },
  render: withArgs(TemplateProfileMenu),
};

export const DataAPI = {
  name: 'Data API',
  args: {
    mainNavigation: JSON.stringify(mainNavigation),
    iconNavigation: JSON.stringify(iconNavigation),
    addonNavigation: JSON.stringify(addonNavigation),
    sectorNavigation: JSON.stringify(sectorNavigation),
    userNavigation: JSON.stringify(userNavigation),
    activeRouteId: 'Third Level 24',
    appName: 'Application Name',
  },
  parameters: { docs: { story: { inline: false, iframeHeight: 500 } } },
  render: withArgs(() => ({
    components: { TelekomHeaderDataBackCompat },
    props: TelekomHeaderDataBackCompat.props,
    template: `
        <div class="brand-header-spacing">
          <scale-telekom-header-data-back-compat
            :main-navigation="mainNavigation"
            :icon-navigation="iconNavigation"
            :sector-navigation="sectorNavigation"
            :user-navigation="userNavigation"
            :addon-navigation="addonNavigation"
            :active-route-id="activeRouteId"
            :app-name="appName"
          >
          </scale-telekom-header-data-back-compat>
        </div>
      `,
  })),
};
