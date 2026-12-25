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

import { Component, h, Host, Element, Prop, Event, Watch } from '@stencil/core';
import { HTMLStencilElement } from '@stencil/core/internal';
import cx from 'classnames';
import { emitEvent } from '../../../utils/utils';

/**
 * One item in a `scale-telekom-mobile-menu`. Put one `a` element inside it.
 * For a lower level, put more `scale-telekom-mobile-menu-item` elements inside it with `slot="children"`.
 * A click on an item without children follows the link and closes the mobile menu.
 * A click on a closed item with children opens the next level and does not follow the link. A click on an open item with children follows the link and closes the menu.
 * A link with `href="javascript:void(0)"` never navigates.
 *
 * @slot - The link of the item (one `a` element).
 * @slot children - The `scale-telekom-mobile-menu-item` elements of the next level.
 * @part base - The `nav` container of the item.
 * @part level-0 - Set on `base` with the level of the item (`level-0`, `level-1`, ...).
 * @part current-level-0 - Set on `base` with the level the menu shows (`current-level-0`, `current-level-1`, ...).
 * @part open - Set on `base` when `open` is `true`.
 * @part active - Set on `base` when `active` is `true`.
 * @part hidden - Set on `base` when the item is not on the visible level, and on `header` when a child is open.
 * @part header - The row with the link and the arrow icon.
 * @part icon-right-container - The container of the arrow icon (shown when the item has children and is not open).
 */
@Component({
  tag: 'scale-telekom-mobile-menu-item',
  styleUrl: 'telekom-mobile-menu-item.css',
  shadow: true,
})
export class TelekomMobileMenuItem {
  @Element() hostElement: HTMLStencilElement;

  /** (optional) `true` when the children of the item are shown. The parent `scale-telekom-mobile-menu` sets it. */
  @Prop() open?: boolean = false;
  /** (optional) Set to `true` on the item of the current page. The text gets the primary color and a bar on the left side. The menu opens at the level of this item. */
  @Prop() active?: boolean = false;
  /** (optional) Nesting level of the item, starting at `0`. The parent `scale-telekom-mobile-menu` sets it. Do not set it yourself. */
  @Prop() level?: string = '0';
  /** (optional) The level that the menu shows now. The parent `scale-telekom-mobile-menu` sets it. Do not set it yourself. */
  @Prop() currentLevel?: string = '0';
  /** Fires when the user clicks an item link that navigates. The parent `scale-telekom-mobile-menu` then marks this item as active. */
  @Event({ eventName: 'scale-set-menu-item-active' }) scaleSetMenuItemActive;
  /** Fires when the user clicks an item with children to open the next level. The parent `scale-telekom-mobile-menu` then shows that level. */
  @Event({ eventName: 'scale-set-menu-item-open' }) scaleSetMenuItemOpen;
  /** Fires when the user clicks an item link that navigates. `detail` is the click event. The parent `scale-telekom-nav-flyout` closes when it gets this event. */
  @Event({ eventName: 'scale-close-nav-flyout' }) scaleCloseNavFlyout;

  @Watch('open')
  openChanged(newValue: boolean) {
    this.toggleChildrenVisibility(newValue);
  }

  toggleChildrenVisibility(show) {
    this.children.forEach((element) => {
      show && element.getAttribute('level') === String(+this.level + 1)
        ? element.removeAttribute('hidden')
        : element.setAttribute('hidden', '');
    });
  }

  handleClick = (e) => {
    e.stopImmediatePropagation();
    const hasLink = !(e.target.getAttribute('href') || '').includes(
      'javascript:void(0)'
    );
    const hasLinkNoChildren = hasLink && !this.children.length;

    if (hasLinkNoChildren) {
      emitEvent(this, 'scale-close-nav-flyout', e);
      return emitEvent(this, 'scale-set-menu-item-active', e.detail);
    }

    const hasLinkAndChildrenAndOpen =
      hasLink && this.children.length && this.open;
    if (hasLinkAndChildrenAndOpen) {
      emitEvent(this, 'scale-close-nav-flyout', e);
      return emitEvent(this, 'scale-set-menu-item-active', e.detail);
    }

    // EITHER hos link and children - ready to expand children without firing the link click
    // OR no link but has children
    e.preventDefault();
    this.toggleChildrenVisibility(true);
    return emitEvent(this, 'scale-set-menu-item-open', e.detail);
  };

  get children(): NodeListOf<HTMLElement> | null {
    return this.hostElement.querySelectorAll('scale-telekom-mobile-menu-item');
  }

  get openChildren(): HTMLElement[] | null {
    return Array.from(
      this.hostElement.querySelectorAll('scale-telekom-mobile-menu-item')
    ).filter((element) => element.hasAttribute('open') || element.open);
  }

  render() {
    return (
      <Host onClick={this.handleClick}>
        <nav
          part={cx(
            'base',
            `level-${this.level}`,
            `current-level-${this.currentLevel}`,
            {
              open: this.open,
              active: this.active,
              hidden: !this.open && this.level !== this.currentLevel,
            }
          )}
        >
          <div
            part={cx('header', {
              hidden: !!this.openChildren.length,
            })}
          >
            <slot></slot>
            <div part="icon-right-container">
              {!!this.children.length && !this.open && (
                <scale-icon-navigation-right
                  size={20}
                  color={
                    this.active
                      ? 'var(--telekom-color-primary-standard)'
                      : 'var(--telekom-color-text-and-icon-standard)'
                  }
                ></scale-icon-navigation-right>
              )}
            </div>
          </div>
          {<slot name="children"></slot>}
        </nav>
      </Host>
    );
  }
}
