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
import {
  mainNavigation,
  iconNavigation,
  addonNavigation,
  sectorNavigation,
  userNavigation,
} from './fixtures';
import { stencilComponent } from '../../../.storybook/addons/stencil-docs/vue.js';

const AppShell = stencilComponent('scale-app-shell');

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
  title: 'Deprecated Components/Brand Header & Navigation',
  component: AppShell,
  subcomponents: {
    'scale-app-header': 'scale-app-header',
    'scale-nav-main': 'scale-nav-main',
    'scale-nav-icon': 'scale-nav-icon',
    'scale-nav-segment': 'scale-nav-segment',
    'scale-logo': 'scale-logo',
  },
  argTypes: {
    activeRouteId: {
      control: {
        type: 'text',
      },
    },
    activeSectorId: {
      control: {
        type: 'text',
      },
    },
    logoTitle: {
      control: {
        type: 'text',
      },
    },
    logoHideTitle: {
      control: {
        type: 'boolean',
      },
    },
    logoHref: {
      control: {
        type: 'text',
      },
    },
    logoAriaDescribedBy: {
      control: {
        type: 'text',
      },
    },
    logoClick: {
      control: false,
      description: 'logo click event handler custom function',
    },
    mainNavigation: {
      control: {
        type: 'text',
      },
      description: 'each item takes an optional onClick handler',
    },
    iconNavigation: {
      control: {
        type: 'text',
      },
      description: 'each item takes an optional onClick handler',
    },
    sectorNavigation: {
      control: {
        type: 'text',
      },
      description: 'each item takes an optional onClick handler',
    },
    addonNavigation: {
      control: {
        type: 'text',
      },
      description: 'each item takes an optional onClick handler',
    },
    userNavigation: {
      control: {
        type: 'text',
      },
      description: 'each item and button takes an optional onClick handler',
    },
    portalName: {
      control: {
        type: 'text',
      },
      description:
        'optionally replaces the sectorNavigation with a single bold title',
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
    userMenuAriaLabel: {
      control: {
        type: 'text',
      },
    },
  },
};

export const Standard = {
  name: 'Standard',
  args: {
    portalName: '',
    claimLang: 'en',
    mainNavigation: JSON.stringify(mainNavigation),
    iconNavigation: JSON.stringify(iconNavigation),
    addonNavigation: JSON.stringify(addonNavigation),
    sectorNavigation: JSON.stringify(sectorNavigation),
    userNavigation: JSON.stringify(userNavigation),
    activeRouteId: 'Third Level 24',
    activeSectorId: 'Personal38',
    logoTitle: 'Custom Logo Title',
    logoHref: '#custom-href',
  },
  parameters: { docs: { story: { inline: false, iframeHeight: 500 } } },
  render: withArgs(
    () => (
      setColorMode(),
      {
        components: { AppShell },
        props: AppShell.props,
        template: `
        <div class="brand-header-spacing">
          <scale-app-shell
            :logo-title="logoTitle"
            :logo-hide-title="logoHideTitle"
            :logo-href="logoHref"
            :logo-click="logoClick"
            :portal-name="portalName"
            :claim-lang="claimLang"
            :main-navigation="mainNavigation"
            :icon-navigation="iconNavigation"
            :sector-navigation="sectorNavigation"
            :user-navigation="userNavigation"
            :addon-navigation="addonNavigation"
            :active-route-id="activeRouteId"
            :active-sector-id="activeSectorId"
          >
            <div style="height: 800px; padding: 48px 0;">Scroll to test header behavior</div>
            <div style="height: 800px; padding: 48px 0;">Scroll more to test header behavior</div>
          </scale-app-shell>
        </div>
      `,
      }
    )
  ),
};

export const CustomMainNavigation = {
  name: 'Custom Main Navigation',
  args: {
    portalName: '',
    claimLang: 'en',
    mainNavigation: JSON.stringify(mainNavigation),
    iconNavigation: JSON.stringify(iconNavigation),
    addonNavigation: JSON.stringify(addonNavigation),
    sectorNavigation: JSON.stringify(sectorNavigation),
    activeRouteId: 'Third Level 24',
    activeSectorId: 'Personal38',
  },
  parameters: { docs: { story: { inline: false, iframeHeight: 500 } } },
  render: withArgs(
    () => (
      setColorMode(),
      {
        components: { AppShell },
        props: AppShell.props,
        // app-mega-menu is a Stencil element without the scale- prefix.
        compilerOptions: {
          isCustomElement: (tag) =>
            tag.startsWith('scale-') || tag.startsWith('app-'),
        },
        methods: {
          handleOpen: function () {
            // Deprecated
            this.$refs.header.isMegaMenuVisible = true;
            // Deprecated
            this.$refs.navMainWithMegaMenu.isMegaMenuVisible = true;
            this.$refs.header.megaMenuVisible = true;
            this.$refs.navMainWithMegaMenu.megaMenuVisible = true;
          },
          handleClose: function () {
            // Deprecated
            this.$refs.header.isMegaMenuVisible = false;
            // Deprecated
            this.$refs.navMainWithMegaMenu.isMegaMenuVisible = false;
            this.$refs.header.megaMenuVisible = false;
            this.$refs.navMainWithMegaMenu.megaMenuVisible = false;
          },
        },
        template: `
        <div class="brand-header-spacing">
          <scale-app-shell>
            <scale-app-header
                ref="header"
                slot="header"
                id="header"
                :main-navigation="mainNavigation"
                :icon-navigation="iconNavigation"
                :sector-navigation="sectorNavigation"
                :addon-navigation="addonNavigation"
                :active-route-id="activeRouteId"
                :active-sector-id="activeSectorId"
                :claim-lang="claimLang"
                @keydown="$event.key === 'Escape' && handleClose()"
            >
                <div slot="menu-main">
                  <scale-nav-main name="Custom Item #1"></scale-nav-main>
                  <scale-nav-main name="Custom Item #2" id="nav-main-with-mega-menu" ref="navMainWithMegaMenu" @mouseenter="handleOpen" @mouseleave="handleClose" @keydown="$event.key === 'Enter' && handleOpen()">
                    <app-mega-menu>
                      <div slot="custom-body"><pre>custom-body</pre></div>
                    </app-mega-menu></scale-nav-main>
                  <scale-nav-main active name="Custom Item #3"></scale-nav-main>
                  <scale-nav-main name="Custom Item #4"></scale-nav-main>
                </div>
            </scale-app-header>
            <div style="height: 800px; padding: 48px 0;">Scroll to test header behavior</div>
            <div style="height: 800px; padding: 48px 0;">Scroll more to test header behavior</div>
          </scale-app-shell>
        </div>
      `,
      }
    )
  ),
};

export const CustomIconNavigation = {
  name: 'Custom Icon Navigation',
  args: {
    portalName: '',
    claimLang: 'en',
    mainNavigation: JSON.stringify(mainNavigation),
    iconNavigation: JSON.stringify(iconNavigation),
    addonNavigation: JSON.stringify(addonNavigation),
    sectorNavigation: JSON.stringify(sectorNavigation),
    activeRouteId: 'Third Level 24',
    activeSectorId: 'Personal38',
  },
  parameters: { docs: { story: { inline: false, iframeHeight: 500 } } },
  render: withArgs(
    () => (
      setColorMode(),
      {
        components: { AppShell },
        props: AppShell.props,
        template: `
        <div class="brand-header-spacing">
          <scale-app-shell>
            <scale-app-header
                slot="header"
                id="header"
                :main-navigation="mainNavigation"
                :icon-navigation="iconNavigation"
                :sector-navigation="sectorNavigation"
                :addon-navigation="addonNavigation"
                :active-route-id="activeRouteId"
                :active-sector-id="activeSectorId"
                :claim-lang="claimLang"
            >
                <div slot="menu-icon">
                  <scale-nav-icon icon="action-mute">
                    Mute
                  </scale-nav-icon>
                  <scale-nav-icon icon="action-play">
                    Play
                  </scale-nav-icon>
                  <scale-nav-icon icon="action-pause">
                    Pause
                  </scale-nav-icon>
                  <scale-nav-icon icon="action-fast-forward">
                    Forward
                  </scale-nav-icon>
                  <scale-nav-icon icon="action-favorite">
                    Favorite
                  </scale-nav-icon>
                </div>
            </scale-app-header>
            <div style="height: 800px; padding: 48px 0;">Scroll to test header behavior</div>
            <div style="height: 800px; padding: 48px 0;">Scroll more to test header behavior</div>
          </scale-app-shell>
        </div>
      `,
      }
    )
  ),
};

export const CustomSectorNavigation = {
  name: 'Custom Sector Navigation',
  args: {
    portalName: '',
    claimLang: 'en',
    mainNavigation: JSON.stringify(mainNavigation),
    iconNavigation: JSON.stringify(iconNavigation),
    addonNavigation: JSON.stringify(addonNavigation),
    sectorNavigation: JSON.stringify(sectorNavigation),
    activeRouteId: 'Third Level 24',
    activeSectorId: 'Personal38',
  },
  parameters: { docs: { story: { inline: false, iframeHeight: 500 } } },
  render: withArgs(
    () => (
      setColorMode(),
      {
        components: { AppShell },
        props: AppShell.props,
        template: `
        <div class="brand-header-spacing">
          <scale-app-shell>
            <scale-app-header
                slot="header"
                id="header"
                :main-navigation="mainNavigation"
                :icon-navigation="iconNavigation"
                :addon-navigation="addonNavigation"
                :active-route-id="activeRouteId"
                :active-sector-id="activeSectorId"
                :claim-lang="claimLang"
            >
                <div slot="menu-sector">
                  <scale-nav-segment active="true" href="#custom-sector-1">
                    Custom Sector #1
                  </scale-nav-segment>
                  <scale-nav-segment href="#custom-sector-2">
                    Custom Sector #2
                  </scale-nav-segment>
                </div>
            </scale-app-header>
            <div style="height: 800px; padding: 48px 0;">Scroll to test header behavior</div>
            <div style="height: 800px; padding: 48px 0;">Scroll more to test header behavior</div>
          </scale-app-shell>
        </div>
      `,
      }
    )
  ),
};

export const CustomAddonNavigation = {
  name: 'Custom Addon Navigation',
  args: {
    portalName: '',
    claimLang: 'en',
    mainNavigation: JSON.stringify(mainNavigation),
    iconNavigation: JSON.stringify(iconNavigation),
    addonNavigation: JSON.stringify(addonNavigation),
    sectorNavigation: JSON.stringify(sectorNavigation),
    activeRouteId: 'Third Level 24',
    activeSectorId: 'Personal38',
  },
  parameters: { docs: { story: { inline: false, iframeHeight: 500 } } },
  render: withArgs(
    () => (
      setColorMode(),
      {
        components: { AppShell },
        props: AppShell.props,
        template: `
        <div class="brand-header-spacing">
          <scale-app-shell>
            <scale-app-header
                slot="header"
                id="header"
                :main-navigation="mainNavigation"
                :icon-navigation="iconNavigation"
                :sector-navigation="sectorNavigation"
                :active-route-id="activeRouteId"
                :active-sector-id="activeSectorId"
                :claim-lang="claimLang"
            >
                <div slot="menu-addon">
                  <scale-nav-segment active="true" href="#custom-addon-1">
                    Custom Addon #1
                  </scale-nav-segment>
                  <scale-nav-segment href="#custom-addon-2">
                    Custom Addon #2
                  </scale-nav-segment>
                </div>
            </scale-app-header>
            <div style="height: 800px; padding: 48px 0;">Scroll to test header behavior</div>
            <div style="height: 800px; padding: 48px 0;">Scroll more to test header behavior</div>
          </scale-app-shell>
        </div>
      `,
      }
    )
  ),
};

export const CustomLogo = {
  name: 'Custom Logo',
  args: {
    portalName: '',
    claimLang: 'en',
    mainNavigation: JSON.stringify(mainNavigation),
    iconNavigation: JSON.stringify(iconNavigation),
    addonNavigation: JSON.stringify(addonNavigation),
    sectorNavigation: JSON.stringify(sectorNavigation),
    activeRouteId: 'Third Level 24',
    activeSectorId: 'Personal38',
  },
  parameters: { docs: { story: { inline: false, iframeHeight: 500 } } },
  render: withArgs(
    () => (
      setColorMode(),
      {
        components: { AppShell },
        props: AppShell.props,
        template: `
        <div class="brand-header-spacing">
          <scale-app-shell>
            <scale-app-header
                slot="header"
                id="header"
                :claim-lang="claimLang"
                :main-navigation="mainNavigation"
                :icon-navigation="iconNavigation"
                :sector-navigation="sectorNavigation"
                :active-route-id="activeRouteId"
                :active-sector-id="activeSectorId"
            >
                <div slot="logo">
                    <scale-logo transparent variant="white" language="en" href="#custom" logo-title="Custom" styles=":host { --logo-size: 36px;} @media (max-width: 1039px) { :host {--logo-size: 26px;} }"></scale-logo>
                </div>
                <div slot="logo-inverse">
                    <scale-logo transparent language="en" href="#custom" logo-title="Custom" styles=":host { --logo-size: 36px;} @media (max-width: 1039px) { :host {--logo-size: 26px;} }"></scale-logo>
                </div>
            </scale-app-header>
            <div style="height: 800px; padding: 48px 0;">Scroll to test header behavior</div>
            <div style="height: 800px; padding: 48px 0;">Scroll more to test header behavior</div>
          </scale-app-shell>
        </div>
      `,
      }
    )
  ),
};

export const CustomMobileMenu = {
  name: 'Custom Mobile Menu',
  args: {
    portalName: '',
    claimLang: 'en',
    mainNavigation: JSON.stringify(mainNavigation),
    iconNavigation: JSON.stringify(iconNavigation),
    addonNavigation: JSON.stringify(addonNavigation),
    sectorNavigation: JSON.stringify(sectorNavigation),
    activeRouteId: 'Third Level 24',
    activeSectorId: 'Personal38',
  },
  parameters: { docs: { story: { inline: false, iframeHeight: 500 } } },
  render: withArgs(
    () => (
      setColorMode(),
      {
        components: { AppShell },
        props: AppShell.props,
        template: `
        <div class="brand-header-spacing">
          <scale-app-shell>
            <scale-app-header
                slot="header"
                id="header"
                ref="header"
                :main-navigation="mainNavigation"
                :claim-lang="claimLang"
                :icon-navigation="iconNavigation"
                :sector-navigation="sectorNavigation"
                :active-route-id="activeRouteId"
                :active-sector-id="activeSectorId"
            >
              <div slot="menu-mobile"><pre>menu-mobile</pre></div>
            </scale-app-header>
            <div style="height: 800px; padding: 48px 0;">Scroll to test header behavior</div>
            <div style="height: 800px; padding: 48px 0;">Scroll more to test header behavior</div>
          </scale-app-shell>
        </div>
      `,
        mounted() {
          this.onKeydown = (event) => {
            if (['Escape', 'Esc'].includes(event.key)) {
              event.preventDefault();
              this.$refs.header &&
                this.$refs.header.dispatchEvent(new Event('closeMenu'));
            }
          };
          document.body.addEventListener('keydown', this.onKeydown);
        },
        beforeUnmount() {
          document.body.removeEventListener('keydown', this.onKeydown);
        },
      }
    )
  ),
};

export const StandaloneHeader = {
  name: 'Standalone Header',
  args: {
    portalName: '',
    claimLang: 'en',
    mainNavigation: JSON.stringify(mainNavigation),
    iconNavigation: JSON.stringify(iconNavigation),
    addonNavigation: JSON.stringify(addonNavigation),
    sectorNavigation: JSON.stringify(sectorNavigation),
    activeRouteId: 'Third Level 24',
    activeSectorId: 'Personal38',
    logoTitle: 'Custom Logo Title',
    logoHref: '#custom-href',
  },
  parameters: { docs: { story: { inline: false, iframeHeight: 500 } } },
  render: withArgs(
    () => (
      setColorMode(),
      {
        components: { AppShell },
        props: AppShell.props,
        template: `
        <div class="brand-header-spacing">
          <scale-app-header
            :logo-title="logoTitle"
            :logo-href="logoHref"
            :logo-click="logoClick"
            :portal-name="portalName"
            :claim-lang="claimLang"
            :main-navigation="mainNavigation"
            :icon-navigation="iconNavigation"
            :sector-navigation="sectorNavigation"
            :addon-navigation="addonNavigation"
            :active-route-id="activeRouteId"
            :active-sector-id="activeSectorId"
          >
          </scale-app-header>
        </div>
      `,
      }
    )
  ),
};
