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

import { Component, h, Host, Element, Listen, Prop } from '@stencil/core';
import { HTMLStencilElement } from '@stencil/core/internal';

const isDirectChild = (parent: HTMLElement, child: HTMLElement) =>
  [...parent.children].includes(child);

/**
 * A list of navigation items for a slot of `scale-telekom-header` (or of `scale-telekom-mobile-flyout-canvas`).
 * Put `scale-telekom-nav-item` elements inside it. Set `variant` to the name of the header slot you use.
 * The component sets its `variant` on each child. When one flyout opens, it closes the flyouts of the other items.
 * The component has no shadow DOM.
 *
 * @slot - The `scale-telekom-nav-item` elements. A wrapper such as `scale-menu-flyout` around an item is allowed.
 */
@Component({
  tag: 'scale-telekom-nav-list',
  styleUrl: 'telekom-nav-list.css',
  shadow: false,
})
export class TelekomNavList {
  @Element() hostElement: HTMLStencilElement;

  /**
   * ARIA role of the list. Defaults to `list` for `variant="main-nav"`, so its links
   * keep their native link role, and to `menu` for the other variants. The default
   * is set on the first render, so changing `variant` later does not change it.
   */
  @Prop() role?: string | null;
  /** (optional) Horizontal alignment of the items: `left` (default), `center` or `right`. Use `right` for the `functions` and `lang-switcher` lists. */
  @Prop({ reflect: true }) alignment: 'left' | 'center' | 'right' = 'left';
  /** (optional) Type of the list. Use the name of the header slot: `main-nav` (default), `meta-nav`, `meta-nav-external`, `lang-switcher` or `functions`. It sets the spacing, the item styles and the default `role`. */
  @Prop({ reflect: true }) variant:
    | 'meta-nav-external'
    | 'meta-nav'
    | 'lang-switcher'
    | 'main-nav'
    | 'functions' = 'main-nav';

  @Listen('scale-expanded')
  handleScaleExpanded(event) {
    if (event.detail.expanded) {
      this.closeExpandedFlyoutSiblings(event.target);
    }
  }

  closeExpandedFlyoutSiblings(target: HTMLElement) {
    const siblingItems = [...this.hostElement.children].filter(
      (x) => !x.contains(target)
    ) as HTMLElement[];
    siblingItems.forEach((item) => {
      const flyout = item.querySelector('scale-telekom-nav-flyout');
      if (isDirectChild(item, flyout) && flyout.expanded) {
        flyout.expanded = false;
      }
    });
  }

  connectedCallback() {
    [...this.hostElement.children].forEach((el: HTMLElement) => {
      el.setAttribute('variant', this.variant);
    });
  }

  componentDidLoad() {
    if ((this.role ?? this.defaultRole) !== 'list') {
      return;
    }
    // A wrapper around a nav item, such as `scale-menu-flyout` for a dropdown,
    // is the list item, so the list keeps list item children.
    [...this.hostElement.children].forEach((el: HTMLElement) => {
      if (
        el.tagName.toLowerCase() !== 'scale-telekom-nav-item' &&
        !el.hasAttribute('role')
      ) {
        el.setAttribute('role', 'listitem');
      }
    });
  }

  get defaultRole(): string {
    return this.variant === 'main-nav' ? 'list' : 'menu';
  }

  render() {
    return (
      <Host class="scale-telekom-nav-list" role={this.role ?? this.defaultRole}>
        <slot></slot>
      </Host>
    );
  }
}
