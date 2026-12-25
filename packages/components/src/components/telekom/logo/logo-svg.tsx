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
import statusNote from '../../../utils/status-note';

let i = 0;

const colors = {
  magenta: '#e20074',
  white: '#ffffff',
};

/**
 * Internal. The SVG of the Telekom logo. `scale-logo` renders it. Do not use it directly; use `scale-logo`.
 *
 * @part logo-svg - The `svg` element.
 */
@Component({
  tag: 'scale-logo-svg',
})
export class LogoSvg {
  @Element() hostElement: HTMLElement;
  /** (optional) Fill color of the logo: `magenta` or `white`. */
  @Prop() color?: string = 'magenta';
  /** (optional) `img` (default) gives the SVG `role="img"`. `link` removes the role and adds "- Go to Start Page" to the default title. */
  @Prop() innerRole?: 'link' | 'img' = 'img';
  /** (optional) The component does not use this prop. */
  @Prop() focusable: boolean = true;
  /** @deprecated Use `logoTitle`. */
  @Prop() accessibilityTitle?: string;
  /** (optional) Text of the SVG `title` (the accessible name). Default is "Telekom Logo". */
  @Prop() logoTitle?: string;
  /** (optional) Set to `true` to render no SVG `title`. */
  @Prop() logoHideTitle?: boolean;

  componentWillLoad() {
    i++;
  }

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
  }

  getColor() {
    // 'magenta' and 'white' are names of brand colors; any other value
    // (for example `currentColor` or `#000`) is used as it is.
    return Object.prototype.hasOwnProperty.call(colors, this.color)
      ? colors[this.color]
      : this.color;
  }

  getTitle = (title: string, linkAddition: string) => {
    if (!this.logoHideTitle) {
      return this.logoTitle ? (
        <title id={`logo-title-${i}`}>{this.logoTitle}</title>
      ) : (
        <title id={`logo-title-${i}`}>{`${title} ${
          this.innerRole === 'link' ? linkAddition : ''
        }`}</title>
      );
    }
  };

  render() {
    return (
      <Host>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 38"
          part="logo-svg"
          fill={this.getColor()}
          role={this.innerRole === 'link' ? null : 'img'}
          aria-labelledby={`logo-title-${i}`}
        >
          {this.getTitle('Telekom Logo', '- Go to Start Page')}
          <path d="M7.6 25.1H0v-7.6h7.6v7.6ZM0 0v12.9h2.3v-.4c0-6.1 3.4-9.9 9.9-9.9h.4V30c0 3.8-1.5 5.3-5.3 5.3H6.1V38h19.8v-2.7h-1.1c-3.8 0-5.3-1.5-5.3-5.3V2.7h.4c6.5 0 9.9 3.8 9.9 9.9v.4h2.3V0H0Zm24.3 25.1h7.6v-7.6h-7.6v7.6Z" />
        </svg>
      </Host>
    );
  }
}
