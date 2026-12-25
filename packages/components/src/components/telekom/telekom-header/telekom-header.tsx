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

import {
  Component,
  h,
  Host,
  Element,
  Prop,
  Listen,
  State,
} from '@stencil/core';
import { HTMLStencilElement } from '@stencil/core/internal';
import cx from 'classnames';

/**
 * The Telekom brand header with the logo, an optional app name, and slots for the navigation lists.
 * Fill the slots with `scale-telekom-nav-list` elements (with a `variant` that matches the slot) that contain `scale-telekom-nav-item` elements.
 * For mobile navigation, put a `scale-telekom-nav-item` with a `scale-telekom-nav-flyout` that contains `scale-telekom-mobile-flyout-canvas` in the `functions` list.
 * The header gets smaller when the user scrolls down (not for `type="subtle"`). It sets the attributes `scrolled` and `scrolled-back` on the host.
 *
 * @slot logo - Replaces the default `scale-logo`.
 * @slot meta-nav-external - Links to external pages, for example a `scale-telekom-nav-list` with `variant="meta-nav-external"`.
 * @slot meta-nav - Meta links, for example a `scale-telekom-nav-list` with `variant="meta-nav"`.
 * @slot lang-switcher - Language links, for example a `scale-telekom-nav-list` with `variant="lang-switcher"`.
 * @slot main-nav - Main navigation, for example a `scale-telekom-nav-list` with `variant="main-nav"`.
 * @slot functions - Function icons (search, profile, cart, mobile menu), for example a `scale-telekom-nav-list` with `variant="functions"`.
 * @part base - The `header` element.
 * @part slim - Set on the `header` together with `base` when `type` is `slim`.
 * @part subtle - Set on the `header` together with `base` when `type` is `subtle`.
 * @part scrolled - Set on the `header` together with `base` when the page is scrolled past the header height.
 * @part scrolled-back - Set on the `header` together with `base` when the user scrolls back to the top.
 * @part fixed-wrapper - The wrapper inside the `header`.
 * @part container - The container of the logo and the body.
 * @part app-logo - The default `scale-logo` element.
 * @part body - The container of the top bar and the bottom bar.
 * @part top-bar - The upper row (app name, meta navigation and language switcher).
 * @part top-app-name - The container of the app name in the top bar.
 * @part bottom-app-name - The container of the app name in the bottom bar.
 * @part app-name-text - The app name text (`a` when `app-name-link` is set, otherwise `span`).
 * @part top-body - The container of the meta navigation and language switcher.
 * @part meta-nav-external - The `nav` element around the `meta-nav-external` slot.
 * @part meta-nav - The `nav` element around the `meta-nav` slot.
 * @part lang-switcher - The `nav` element around the `lang-switcher` slot.
 * @part bottom-bar - The lower row (app name, main navigation and functions).
 * @part bottom-body - The container of the main navigation and the functions.
 * @part main-nav - The `nav` element around the `main-nav` slot.
 */
@Component({
  tag: 'scale-telekom-header',
  styleUrl: 'telekom-header.css',
  shadow: true,
})
export class TelekomHeader {
  @Element() hostElement: HTMLStencilElement;

  /** (optional) Name of the application, shown next to the logo. Use it for apps and portals; omit it for the main brand website. */
  @Prop({ reflect: true }) appName?: string;
  /** (optional) URL of the app name link. If not set, the app name is plain text. */
  @Prop() appNameLink?: string;
  /** (optional) Click handler function of the app name link. Use it with `appNameLink`, for example for router navigation. Set it as a property, not as an attribute. */
  @Prop() appNameClick?: any;
  /** (optional) URL of the logo link, normally the start page. If not set, the logo is not focusable. */
  @Prop() logoHref?: string;
  /** (optional) Accessible name of the logo. Change it to translate the text or to describe the link target. */
  @Prop() logoTitle?: string;
  /** (optional) Set to `true` to remove the title from the logo. */
  @Prop() logoHideTitle?: boolean;
  /**
   * (optional) Header style. Set it as an attribute: the styles use the `type` attribute.
   * - empty (default): standard header. It gets smaller when the user scrolls.
   * - `slim`: a lower header with less space, for apps.
   * - `subtle`: no background and no shadow. It does not change when the user scrolls.
   */
  @Prop() type?: string = '';
  /** (optional) Accessible label of the `nav` element around the `meta-nav` slot. Change it to translate the text. */
  @Prop() metaNavAriaLabel?: string = 'Meta navigation';
  /** (optional) Accessible label of the `nav` element around the `meta-nav-external` slot. Change it to translate the text. */
  @Prop() metaNavExternalAriaLabel?: string = 'External meta navigation';
  /** (optional) Accessible label of the `nav` element around the `lang-switcher` slot. Change it to translate the text. */
  @Prop() langSwitcherAriaLabel?: string = 'Language switcher';
  /** (optional) Accessible label of the `nav` element around the `main-nav` slot. Change it to translate the text. */
  @Prop() mainNavAriaLabel?: string = 'Main navigation';

  @State() scrolled: boolean;
  @State() scrolledBack: boolean = false;
  @State() pageYOffset: number = 0;

  @Listen('scroll', { target: 'document' })
  onScroll() {
    // 48px is the height of the header, set scrolled when the user scrolls past it
    // todo: calculate this value dynamically (for slim header, smaller viewports, etc)
    this.scrolled = window.pageYOffset > 48;
    this.scrolledBack =
      this.pageYOffset !== window.pageYOffset && window.pageYOffset <= 0;
    this.pageYOffset = pageYOffset;
  }

  render() {
    return (
      <Host
        scrolled={this.type !== 'subtle' && this.scrolled}
        scrolled-back={this.type !== 'subtle' && this.scrolledBack}
      >
        <header
          part={cx('base', this.type, {
            scrolled: this.type !== 'subtle' && this.scrolled,
            'scrolled-back': this.type !== 'subtle' && this.scrolledBack,
          })}
        >
          <div part="fixed-wrapper">
            <div part="container">
              <slot name="logo">
                <scale-logo
                  part="app-logo"
                  variant="white"
                  href={this.logoHref}
                  logoTitle={this.logoTitle}
                  logoHideTitle={this.logoHideTitle}
                  focusable={this.logoHref ? true : false}
                ></scale-logo>
              </slot>

              <div part="body">
                <div part="top-bar">
                  {this.appName ? (
                    <div part="top-app-name">
                      {this.appNameLink ? (
                        <a
                          part="app-name-text"
                          onClick={this.appNameClick}
                          href={this.appNameLink}
                        >
                          {this.appName}
                        </a>
                      ) : (
                        <span part="app-name-text">{this.appName}</span>
                      )}
                    </div>
                  ) : null}

                  <div part="top-body">
                    <nav
                      part="meta-nav-external"
                      aria-label={this.metaNavExternalAriaLabel}
                    >
                      <slot name="meta-nav-external"></slot>
                    </nav>
                    <nav part="meta-nav" aria-label={this.metaNavAriaLabel}>
                      <slot name="meta-nav"></slot>
                    </nav>
                    <nav
                      part="lang-switcher"
                      aria-label={this.langSwitcherAriaLabel}
                    >
                      <slot name="lang-switcher"></slot>
                    </nav>
                  </div>
                </div>

                <div part="bottom-bar">
                  {this.appName ? (
                    <div part="bottom-app-name">
                      {this.appNameLink ? (
                        <a
                          part="app-name-text"
                          onClick={this.appNameClick}
                          href={this.appNameLink}
                        >
                          {this.appName}
                        </a>
                      ) : (
                        <span part="app-name-text">{this.appName}</span>
                      )}
                    </div>
                  ) : null}
                  <div part="bottom-body">
                    <nav part="main-nav" aria-label={this.mainNavAriaLabel}>
                      <slot name="main-nav"></slot>
                    </nav>
                    <slot name="functions"></slot>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>
      </Host>
    );
  }
}
