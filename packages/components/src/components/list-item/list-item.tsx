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

import { Component, h, Prop, Host, Element, State } from '@stencil/core';
import classNames from 'classnames';

/**
 * List item is one item of a `scale-list`. Use it only as a child of `scale-list`.
 * To nest a list, put a `scale-list` inside the item.
 * The item sets `role="listitem"` on itself if it has no role.
 *
 * @slot - The content of the item.
 * @slot nested - A nested `scale-list`. A `scale-list` inside the item moves to this slot automatically.
 * @part base - The wrapper of the item. It shows the marker. It also gets the part names `ordered` or `unordered`, `nested` and `no-marker`, according to its state.
 * @part nested-list - The wrapper of the `nested` slot. It is hidden when the slot is empty.
 * @todo styles for custom icon (no-marker prop?)
 * @see https://github.com/carbon-design-system/carbon-web-components/tree/master/src/components/list
 */
@Component({
  tag: 'scale-list-item',
  styleUrl: './list-item.css',
  shadow: true,
})
export class ListItem {
  @Element() el: HTMLElement;

  /** If `true`, the item shows a number instead of a bullet. The parent `scale-list` sets it automatically; do not set it yourself. */
  @Prop() ordered?: boolean = false;
  /** Number shown as marker in an ordered list. The parent `scale-list` sets it automatically (1, 2, 3, ...). */
  @Prop({ mutable: true }) index?: number;
  /** If `false`, the item shows no marker (bullet or number) and no left padding. Use it for items with a custom icon. */
  @Prop() marker: boolean = true;
  /** (optional) Injected CSS styles */
  @Prop() styles?: string;

  @State() hasNestedChild: boolean = false;
  @State() isNested: boolean = false;

  componentWillLoad() {
    this.isNested = this.isNestedCheck();
  }

  connectedCallback() {
    if (!this.el.hasAttribute('role')) {
      this.el.setAttribute('role', 'listitem');
    }
  }

  handleSlotChange = ({ target }: Event) => {
    this.hasNestedChild =
      (target as HTMLSlotElement).assignedNodes().length > 0;
    this.isNested = this.isNestedCheck();
  };

  isNestedCheck = (): boolean => {
    return this.el.closest('scale-list[slot="nested"]') != null;
  };

  render() {
    return (
      <Host>
        {this.styles && <style>{this.styles}</style>}

        <div
          class={this.getCssClassMap()}
          data-index={this.index}
          part={classNames(
            'base',
            this.ordered ? 'ordered' : 'unordered',
            this.isNested && 'nested',
            !this.marker && 'no-marker'
          )}
        >
          <slot />
          <div
            class="list-item__nested-list"
            part="nested-list"
            hidden={!this.hasNestedChild}
          >
            <slot name="nested" onSlotchange={this.handleSlotChange}></slot>
          </div>
        </div>
      </Host>
    );
  }

  getCssClassMap() {
    const orderType = this.ordered ? 'ordered' : 'unordered';

    return classNames(
      'list-item',
      this.isNested && 'list-item--nested',
      `list-item--${orderType}`,
      !this.marker && 'list-item--no-marker'
    );
  }
}
