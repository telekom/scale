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
import classNames from 'classnames';

/**
 * Notification badge shows a dot or a small number on an icon or a text, for example the number of unread messages.
 * Put the icon or text in the default slot.
 * For types `icon` and `text`, the component wraps the content in a focusable element (`tabindex="0"`) that calls `clickHandler` on click.
 *
 * @slot - The element that gets the badge: an icon (`type="icon"` or `nav-icon`) or a text (`type="text"`).
 * @slot after-badge - Content after the badge, for example a text label next to the icon.
 */
@Component({
  tag: 'scale-notification-badge',
  styleUrl: './notification-badge.css',
  shadow: true,
})
export class NotificationBadge {
  @Element() hostElement: HTMLElement;
  /** (optional) Number shown in the badge. If the number has more characters than `max-characters`, it is shortened with a unit (for example `1.5k`). If not set, the badge shows a small dot. */
  @Prop() label: number;
  /** (optional) Maximum number of characters of `label`. Longer numbers are shortened with a unit (k, M, G, ...). */
  @Prop() maxCharacters: number = 3;
  /** (optional) Content type in the default slot. It sets the badge position: `icon` (on an icon), `text` (after a text) or `nav-icon` (on an icon in a navigation). With `nav-icon`, the component renders no focusable wrapper and no click handler. */
  @Prop() type: 'icon' | 'text' | 'nav-icon' = 'icon';
  /** (optional) Function that the component calls on a click on the badge and the slotted content. Set it as a JavaScript property, not as an HTML attribute. Not used with `type="nav-icon"`. */
  @Prop() clickHandler: any;

  getBadgeLabel() {
    if (this.label) {
      if (!isNaN(this.label)) {
        let labelNumber = '' + this.label;
        if (labelNumber.length > this.maxCharacters) {
          const SI_SYMBOL = ['', 'k', 'M', 'G', 'T', 'P', 'E'];
          const tier = Math.floor(Math.log10(Number(this.label)) / 3) || 0;
          if (tier > 0) {
            const scaled = Number(this.label) / Math.pow(10, tier * 3);
            labelNumber = scaled.toFixed(1).replace('.0', '') + SI_SYMBOL[tier];
          }
        }
        return labelNumber;
      }
      return this.label;
    }
  }

  hasClickHandler() {
    return typeof this.clickHandler === 'function';
  }

  handleKeyDown = (event: KeyboardEvent) => {
    // Keys from focusable slotted content (for example a link) keep their own action
    if (!this.hasClickHandler() || event.target !== event.currentTarget) {
      return;
    }
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.clickHandler(event);
    }
  };

  getRender() {
    return (
      <div class={this.getCssClassMap()}>
        <span class="notification-badge__wrapper">
          <slot />
          <span class="notification-badge__circle">{this.getBadgeLabel()}</span>
        </span>
        <slot name="after-badge"></slot>
      </div>
    );
  }

  render() {
    return (
      <Host>
        {this.type !== 'nav-icon' ? (
          <div
            class="notification-badge-border"
            tabIndex={0}
            role={this.hasClickHandler() ? 'button' : undefined}
            onClick={this.clickHandler}
            onKeyDown={this.handleKeyDown}
          >
            {this.getRender()}
          </div>
        ) : (
          this.getRender()
        )}
      </Host>
    );
  }

  getCssClassMap() {
    return classNames(
      `notification-badge`,
      this.label && `notification-badge--label`,
      this.type && `notification-badge--${this.type}`
    );
  }
}
