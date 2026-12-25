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

import { Component, h, Prop, Host, Element } from '@stencil/core';
import classNames from 'classnames';
import statusNote from '../../../utils/status-note';

/**
 * The Telekom logo (the "T"), rendered as an SVG inside a link.
 * Use it in headers and footers, or standalone. `scale-telekom-header` and `scale-telekom-footer-content` already contain it.
 * Set `href` to link to the start page. Set `focusable` to `false` if the logo is not a link.
 *
 * @part logo - The `a` element around the logo.
 * @part variant-magenta - Set on the `a` element together with `logo` when `variant` is `magenta`.
 * @part variant-white - Set on the `a` element together with `logo` when `variant` is `white`.
 * @part transparent - Set on the `a` element together with `logo` when `transparent` is `true`.
 * @part icon - The inner `scale-logo-svg` element.
 * @part logo-svg - The `svg` element (exported from `scale-logo-svg`).
 */
@Component({
  tag: 'scale-logo',
  styleUrl: './logo.css',
  shadow: true,
})
export class Logo {
  @Element() hostElement: HTMLElement;
  /** (optional) Color of the logo: `magenta` (on a light background) or `white` (on a magenta or dark background). The background color changes with it unless `transparent` is set. */
  @Prop() variant: 'magenta' | 'white' = 'magenta';
  /** (optional) Set to `true` to remove the background color behind the logo. */
  @Prop() transparent: boolean = false;
  /** @deprecated The logo does not show a localized brand claim anymore. The prop has no effect. */
  @Prop() language?:
    | 'de'
    | 'en'
    | 'cz'
    | 'hr'
    | 'hu'
    | 'me'
    | 'mk_lat'
    | 'mk_kyr'
    | 'ro'
    | 'sk'
    | string;
  /** (optional) Height of the logo in pixels. */
  @Prop() size?: number = 38;
  /** (optional) URL of the logo link, normally the start page. Default is `javascript:void(0);` (no navigation). */
  @Prop() href?: string = 'javascript:void(0);';
  /** @deprecated Use `logoTitle`. */
  @Prop() accessibilityTitle?: string;
  /** (optional) Injected CSS styles */
  @Prop() styles?: string;
  /** (optional) Set to `false` to remove the logo link from the keyboard sequence (`tabindex="-1"`). Use it when the logo is not a link. */
  @Prop() focusable: boolean = true;
  /** (optional) Set to `true` to scroll the window to the top when the logo gets focus. */
  @Prop() scrollIntoViewOnFocus: boolean = false;
  /** (optional) Accessible name of the logo. It is the `title` of the link and of the SVG. Change it to translate the text or to describe the link target. */
  @Prop() logoTitle?: string = 'Telekom Logo';
  /** (optional) Set to `true` to remove the `title` from the link and the SVG. Use it when the logo is decorative or another element names it. */
  @Prop() logoHideTitle?: boolean;
  // FIXME is this actually working? probably not because of shadow DOM?
  /** (optional) Value of `aria-describedby` on the logo link. The referenced ID must be in the same shadow root, so IDs from the page do not work. */
  @Prop() logoAriaDescribedBy?: string;
  // FIXME this is also probably not working properly, see below (it needs a string value)
  /** (optional) Value of `aria-hidden` on the logo link. */
  @Prop() logoAriaHidden?: boolean = false;

  componentDidRender() {
    if (this.accessibilityTitle) {
      statusNote({
        tag: 'deprecated',
        message:
          'Property "accessibilityTitle" is deprecated. Please use the "logoTitle" property!',
        type: 'warn',
        source: this.hostElement,
      });
    }
    if (this.language) {
      statusNote({
        tag: 'deprecated',
        message:
          'Property "language" is deprecated. Localized brand claim is not shown anymore.',
        type: 'warn',
        source: this.hostElement,
      });
    }
  }

  render() {
    return (
      <Host exportparts="logo-svg">
        <style>
          {this.size ? `:host { --logo-size: ${this.size}px; }` : ''}
          {this.styles}
        </style>
        <a
          href={this.href}
          part={this.getCssClassMap()}
          tabindex={this.focusable === false ? '-1' : '0'}
          onFocus={() => {
            if (this.scrollIntoViewOnFocus === true) {
              window.scrollTo({ top: 0 });
            }
          }}
          title={this.logoHideTitle ? undefined : this.logoTitle}
          aria-describedby={this.logoAriaDescribedBy}
          aria-hidden={this.logoAriaHidden}
        >
          <scale-logo-svg
            part="icon"
            color={this.variant}
            logoTitle={this.logoTitle}
            logoHideTitle={this.logoHideTitle}
          ></scale-logo-svg>
        </a>
      </Host>
    );
  }

  getCssClassMap() {
    return classNames(
      `logo`,
      this.variant && `variant-${this.variant}`,
      this.transparent && `transparent`
    );
  }
}
