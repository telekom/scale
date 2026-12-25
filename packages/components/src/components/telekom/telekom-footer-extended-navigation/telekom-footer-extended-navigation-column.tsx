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

import { Component, Element, h, Host } from '@stencil/core';
import { HTMLStencilElement, Prop } from '@stencil/core/internal';
import cx from 'classnames';
// import { emitEvent } from '../../../utils/utils';

/**
 * One column of links in a `scale-telekom-footer-extended-navigation`.
 * Put a `ul` with `li` and `a` elements inside it. On small screens the heading is a button that shows and hides the links. On medium and larger screens the links are always visible.
 *
 * @slot - The links of the column, for example a `ul` with `li` and `a` elements.
 * @part telekom-footer-extended-navigation-column - The container of the column.
 * @part expanded - Set on the container together with `telekom-footer-extended-navigation-column` when `expanded` is `true`.
 * @part heading-container - The container of the two headings.
 * @part heading-with-button - The heading with the toggle button (small screens).
 * @part heading-button - The toggle button in the heading (small screens).
 * @part heading - The heading without a button (medium and larger screens).
 * @part telekom-footer-extended-navigation-column-links - The container of the links.
 * @part links-expanded - Set on the links container when `expanded` is `true`.
 * @part links-hidden - Set on the links container when `expanded` is `false`.
 */
@Component({
  tag: 'scale-telekom-footer-extended-navigation-column',
  styleUrl: 'telekom-footer-extended-navigation-column.css',
  shadow: true,
})
export class TelekomFooterExtendedNavigationColumn {
  @Element() hostElement: HTMLStencilElement;
  /** Heading text of the column. */
  @Prop() heading: string;
  /** (optional) Set to `true` to show the links on small screens. The component changes it when the user clicks the heading. */
  @Prop({ reflect: true }) expanded: boolean = false;
  /** (optional) Heading level (`aria-level`) of the column heading, for example `2` or `3`. Default is `2`. */
  @Prop() headingLevel?: string = '2';

  handleClick = () => {
    this.expanded = !this.expanded;
    // emitEvent(this, 'scale-expand', { expanded: this.expanded });
  };

  render() {
    return (
      <Host>
        <div
          part={cx('telekom-footer-extended-navigation-column', {
            expanded: this.expanded,
          })}
        >
          <div part="heading-container">
            <span
              role="heading"
              aria-level={this.headingLevel}
              part="heading-with-button"
            >
              <button onClick={this.handleClick} part="heading-button">
                <span> {this.heading}</span>
                <scale-icon-navigation-collapse-down
                  selected
                  size={16}
                ></scale-icon-navigation-collapse-down>
              </button>
            </span>
            <span part="heading" role="heading" aria-level={this.headingLevel}>
              {this.heading}
            </span>
          </div>
          <div
            part={cx(
              'telekom-footer-extended-navigation-column-links',
              this.expanded ? 'links-expanded' : 'links-hidden'
            )}
          >
            <slot></slot>
          </div>
        </div>
      </Host>
    );
  }
}
