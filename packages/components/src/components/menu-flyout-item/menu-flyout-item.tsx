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
  Element,
  Event,
  EventEmitter,
  h,
  Host,
  Method,
  Prop,
} from '@stencil/core';
import classNames from 'classnames';
import { emitEvent } from '../../utils/utils';

/**
 * A menu item is one entry in a `scale-menu-flyout-list`. It has the role `menuitem`, `menuitemcheckbox` or `menuitemradio`.
 * Put a `scale-menu-flyout-list` in the `sublist` slot to open a nested menu.
 * Listen to `scale-select` to react when the user selects the item.
 *
 * @slot - The label of the item.
 * @slot prefix - Content before the label, for example a `scale-icon-*` element. Not shown when `checkable` is set.
 * @slot suffix - Content after the label. Not shown when the item has a sublist or `cascade` is set.
 * @slot sublist - A nested `scale-menu-flyout-list` that opens to the right of the item.
 * @part base - The item container.
 * @part prefix - The container of the prefix slot or the check icon.
 * @part label - The container of the label.
 * @part suffix - The container of the suffix slot or the arrow icon.
 */
@Component({
  tag: 'scale-menu-flyout-item',
  styleUrl: 'menu-flyout-item.css',
  shadow: true,
})
export class MenuFlyoutItem {
  @Element() hostElement: HTMLElement;

  /** (optional) Set to `true` to show a right arrow icon in place of the suffix. The component sets it to `true` when the item has a `sublist`. */
  @Prop() cascade? = false; // TODO rename to `hasMenu`?
  /** (optional) Set to `true` to mark the item as the current one. It shows a vertical bar on the left side. */
  @Prop({ reflect: true }) active? = false;
  /** (optional) Makes the item checkable. `checkbox` (role `menuitemcheckbox`) or `radio` (role `menuitemradio`). A check icon replaces the prefix slot. The component does not toggle `checked`; set it in a `scale-select` handler. */
  @Prop() checkable?: 'checkbox' | 'radio' | null;
  /** (optional) Set to `true` to show the check icon and set `aria-checked="true"`. Use it with `checkable`. */
  @Prop({ reflect: true, mutable: true }) checked?: boolean = false;
  /** (optional) Set to `true` to disable the item. It sets `aria-disabled` and does not fire `scale-select`. */
  @Prop({ reflect: true }) disabled? = false;
  /** (optional) Value of the item. The component does not use it. Read it from `event.detail.item.value` in a `scale-select` handler. */
  @Prop({ reflect: true }) value?: string;
  /** (optional) Injected styles */
  @Prop() styles?: string;

  /**
   * Fires when the user selects the item by click, Enter or Space. It does not fire for disabled items or items with a sublist.
   * `detail`: `{ item, eventType, key, closeOnSelect, originalEvent }`. `item` is the item element.
   */
  @Event({ eventName: 'scale-select' }) scaleSelect: EventEmitter<{
    item: HTMLElement;
    eventType: string;
    key?: string;
    closeOnSelect: boolean;
    originalEvent: KeyboardEvent | MouseEvent;
  }>;

  private hasSlotSublist: boolean = false;

  // TODO there is lot of room for improving this, aka edge-cases
  /** Selects the item, or opens or closes its sublist. The parent `scale-menu-flyout-list` calls it on click and key press. */
  @Method()
  async triggerEvent(
    event: KeyboardEvent | MouseEvent,
    closeOnSelect: boolean = true
  ) {
    const { key } = event as KeyboardEvent;
    if (this.disabled) {
      return;
    }
    if (key === 'ArrowRight' && !this.hasSlotSublist) {
      return;
    }
    if (this.hasSlotSublist) {
      const sublist = this.hostElement.querySelector(
        '[slot="sublist"]'
      ) as HTMLScaleMenuFlyoutListElement;
      if (sublist.hasAttribute('opened')) {
        sublist.removeAttribute('opened');
      } else {
        this.openSublist();
      }
      return;
    }
    const detail = {
      eventType: event.type,
      key,
      item: this.hostElement,
      closeOnSelect,
      originalEvent: event,
    };

    emitEvent(this, 'scale-select', detail);
  }

  connectedCallback() {
    this.hasSlotSublist =
      this.hostElement.querySelector('[slot="sublist"]') != null;
    if (this.hasSlotSublist) {
      this.cascade = true;
    }
  }

  openSublist() {
    const sublist = this.hostElement.querySelector(
      '[slot="sublist"]'
    ) as HTMLScaleMenuFlyoutListElement;
    if (sublist == null) {
      return;
    }
    sublist.trigger = () => this.hostElement;
    sublist.direction = 'right';
    sublist.open();
  }

  getCssClassMap() {
    return classNames(
      'menu-flyout-item',
      this.disabled && 'menu-flyout-item--disabled',
      this.checkable != null && 'menu-flyout-item--checkable',
      this.active && 'menu-flyout-item--active'
    );
  }

  render() {
    const checked = this.checked ? 'true' : 'false';

    return (
      <Host
        role={this.checkable ? `menuitem${this.checkable}` : 'menuitem'}
        aria-checked={this.checkable == null ? false : checked}
        aria-disabled={this.disabled ? 'true' : undefined}
        tabindex="-1"
      >
        {this.styles && <style>{this.styles}</style>}
        <div class={this.getCssClassMap()} part="base">
          <span part="prefix" class="menu-flyout-item__prefix">
            {this.checkable == null ? (
              <slot name="prefix" />
            ) : (
              <scale-icon-action-checkmark
                class="menu-flyout-item__check"
                size={16}
              ></scale-icon-action-checkmark>
            )}
          </span>
          <span part="label" class="menu-flyout-item__label">
            <slot />
          </span>
          <span part="suffix" class="menu-flyout-item__suffix">
            {this.cascade ? (
              <scale-icon-navigation-right
                class="menu-flyout-item__cascade"
                size={16}
              ></scale-icon-navigation-right>
            ) : (
              <slot name="suffix" />
            )}
          </span>
        </div>
        <slot name="sublist"></slot>
      </Host>
    );
  }
}
