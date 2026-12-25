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

import { Component, Element, h, Host, Prop } from '@stencil/core';
import cx from 'classnames';

/**
 * Badge puts a small dot or a count circle on an element, for example on an icon.
 * Use it to show that new items are available, or how many.
 * Put the element that gets the badge in the default slot.
 * Add the `no-dot` attribute to the host to hide the dot and the count circle.
 *
 * @slot - The element that gets the badge, for example an icon.
 * @slot dot - Additional content next to the default slot, inside the base element.
 * @part base - The wrapper around the slotted element and the circle. It holds the `aria-label`.
 * @part circle - The dot or count circle.
 * @part has-count - Added to the circle when `count` is set.
 * @part no-count - Added to the circle when `count` is not set (small dot).
 * @part label - The visible label next to the badge.
 * @part visually-hidden - Elements that are hidden visually: the raw count, and the label when `label-visually-hidden` is set.
 */
@Component({
  tag: 'scale-badge',
  styleUrl: './badge.css',
  shadow: true,
})
export class Badge {
  @Element() hostElement: HTMLElement;
  /** Number shown in the circle. Large numbers use the compact format (for example `1.2K`). If not set, the badge shows a small dot. */
  @Prop() count: number;
  /** Label text next to the badge. Screen readers also read it. Always set it, so the badge has an accessible name. */
  @Prop() label: string;
  /** If `true`, the label is hidden visually. Screen readers still read it. */
  @Prop() labelVisuallyHidden: boolean;
  /** Template for the accessible name when `count` is set. The placeholders `$label` and `$count` are replaced by the values. Change it to translate the text. */
  @Prop() ariaLabelTranslation = '$label - $count item';

  formatter = new Intl.NumberFormat('en', {
    // @ts-ignore
    notation: 'compact',
  });

  getAriaLabel() {
    const filledText = this.ariaLabelTranslation
      .replace(/\$count/g, `${this.count}`)
      .replace(/\$label/g, `${this.label}`);
    return filledText;
  }

  render() {
    return (
      <Host>
        <span
          part="base"
          aria-label={this.count ? this.getAriaLabel() : this.label}
        >
          <slot />
          <slot name="dot" />
          <span
            aria-hidden="true"
            part={cx(`circle`, this.count ? `has-count` : 'no-count')}
          >
            {!this.count ? '' : this.formatter.format(this.count)}
          </span>
          <span aria-hidden="true" id="raw-count" part="visually-hidden">
            {this.count}
          </span>
        </span>
        <span
          id="label"
          part={cx('label', this.labelVisuallyHidden && 'visually-hidden')}
          aria-hidden="true"
        >
          {this.label}
        </span>
      </Host>
    );
  }
}
