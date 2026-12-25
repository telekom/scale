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

import { Component, h, Host, Prop } from '@stencil/core';

/**
 * The content of a `scale-telekom-footer`: the logo, a notice (for example the copyright) and a list of links.
 * Put it as the only child of `scale-telekom-footer`.
 *
 * @slot extended-navigation - Optional `scale-telekom-footer-extended-navigation` element above the footer.
 * @slot notice - Short text, for example "© Deutsche Telekom AG".
 * @slot navigation - A `ul` element with `li` and `a` elements for the footer links (for example imprint and data privacy).
 * @part base - The container of the logo and the body.
 * @part logo - The container of the logo.
 * @part app-logo - The `scale-logo` element.
 * @part body - The container of the notice and the navigation.
 * @part notice - The container of the `notice` slot.
 * @part navigation - The container of the `navigation` slot.
 */
@Component({
  tag: 'scale-telekom-footer-content',
  styleUrl: 'telekom-footer-content.css',
  shadow: true,
})
export class TelekomFooterContent {
  /** (optional) URL of the logo link. If it is empty, the logo is not focusable. */
  @Prop() logoHref?: string = '';
  /** (optional) Accessible name of the logo. Change it to translate the text or to describe the link target. */
  @Prop() logoTitle?: string = 'Telekom Logo';
  /** (optional) Set to `true` to remove the title from the logo. */
  @Prop() logoHideTitle?: boolean = false;

  render() {
    return (
      <Host>
        <footer>
          <slot name="extended-navigation"></slot>
          <div part="base">
            <div part="logo">
              <scale-logo
                part="app-logo"
                variant="white"
                style={{
                  '--focus-outline':
                    'var(--telekom-line-weight-highlight) solid var(--telekom-color-functional-focus-on-dark-background)',
                }}
                transparent
                href={this.logoHref}
                logoHideTitle={this.logoHideTitle}
                logoTitle={this.logoHideTitle ? undefined : this.logoTitle}
                focusable={this.logoHref ? true : false}
              ></scale-logo>
            </div>
            <div part="body">
              <div part="notice">
                <slot name="notice"></slot>
              </div>
              <div part="navigation">
                <slot name="navigation"></slot>
              </div>
            </div>
          </div>
        </footer>
      </Host>
    );
  }
}
