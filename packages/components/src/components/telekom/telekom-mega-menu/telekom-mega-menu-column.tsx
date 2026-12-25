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

import { Component, h, Host, Element, Prop } from '@stencil/core';
import { HTMLStencilElement, State } from '@stencil/core/internal';
import cx from 'classnames';

/**
 * One column in a `scale-telekom-mega-menu`: an optional icon, a heading (second navigation level) and a list of links (third level).
 * Put a link with `slot="heading"`, an optional `scale-icon-*` with `slot="icon"`, and a `ul` with links in the default slot.
 *
 * Usage example:
 *
 * ```html
 *  <scale-telekom-mega-menu-column>
 *    <scale-icon-home-home slot="icon"></scale-icon-home-home>
 *    <a href="#" slot="heading">My heading</a>
 *    <ul>
 *      <li><a href="#">Link One</a></li>
 *      <li><a href="#">Link Two</a></li>
 *      <li><a href="#">Link Three</a></li>
 *      <li><a href="#">Link Four</a></li>
 *    </ul>
 *  </scale-telekom-mega-menu-column>
 * ```
 *
 * @slot icon - Optional `scale-icon-*` element before the heading. It is hidden from screen readers.
 * @slot heading - The column heading, normally an `a` element.
 * @slot - The links of the column, normally a `ul` with `li` and `a` elements.
 * @part base - The container of the column.
 * @part heading-has-link - Set on the container together with `base` when the heading slot contains an `a` element.
 * @part icon - The container of the `icon` slot.
 * @part body - The container of the heading and the links.
 * @part heading - The heading element (`role="heading"`).
 * @part icon-arrow-right - The arrow icon after the heading.
 */
@Component({
  tag: 'scale-telekom-mega-menu-column',
  styleUrl: 'telekom-mega-menu-column.css',
  shadow: true,
})
export class TelekomMegaMenuColumn {
  @Element() hostElement: HTMLStencilElement;

  /** (optional) Heading level (`aria-level`) of the column heading. Default is `2`. */
  @Prop() headingLevel: number = 2;

  @State() headingHasLink: boolean = false;

  connectedCallback() {
    if (this.hostElement.querySelector('a[slot="heading"]')) {
      this.headingHasLink = true;
    }
  }

  render() {
    return (
      <Host>
        <div
          part={cx({
            base: true,
            'heading-has-link': this.headingHasLink,
          })}
        >
          <div part="icon" aria-hidden="true">
            <slot name="icon"></slot>
          </div>
          <div part="body">
            <div part="heading" role="heading" aria-level={this.headingLevel}>
              <slot name="heading"></slot>
              <scale-icon-navigation-right
                part="icon-arrow-right"
                size={11}
                selected
              />
            </div>
            <slot></slot>
          </div>
        </div>
      </Host>
    );
  }
}
