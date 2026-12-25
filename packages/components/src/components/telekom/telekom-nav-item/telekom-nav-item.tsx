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

import { Component, h, Host, Element, Prop, Watch } from '@stencil/core';
import { HTMLStencilElement } from '@stencil/core/internal';

// TODO maybe we want to add the <scale-icon-navigation-external-link size="11"> icon
// automatically when inside variant="meta-nav-external"?

// TODO? turn into util
function toggleAriaCurrent(
  element: HTMLElement,
  value: boolean,
  attrValue = 'page'
) {
  if (value) {
    element.setAttribute('aria-current', attrValue);
  } else {
    element.removeAttribute('aria-current');
  }
}

/**
 * One item in a `scale-telekom-nav-list` of `scale-telekom-header`. Put one `a` or `button` element inside it.
 * To open a flyout, put a `scale-telekom-nav-flyout` directly after the `a` or `button`.
 * The component has no shadow DOM. The parent `scale-telekom-nav-list` sets `variant`.
 *
 * @slot - One `a` or `button` element, and an optional `scale-telekom-nav-flyout` after it.
 */
@Component({
  tag: 'scale-telekom-nav-item',
  styleUrl: 'telekom-nav-item.css',
  shadow: false,
})
export class TelekomNavItem {
  @Element() hostElement: HTMLStencilElement;

  /** (optional) Set to `true` to mark the item as the current page or section. In the `main-nav` and `lang-switcher` variants, the component sets `aria-current` on the child link. */
  @Prop({ reflect: true }) active?: boolean = false;
  /** (optional) Style of the item. The parent `scale-telekom-nav-list` sets it to its own `variant`. Do not set it yourself. */
  @Prop({ reflect: true }) variant?:
    | 'meta-nav-external'
    | 'meta-nav'
    | 'lang-switcher'
    | 'main-nav'
    | 'functions' = 'main-nav';
  /**
   * ARIA role of the item. Defaults to `listitem` inside a list with `role="list"`,
   * and to `none` otherwise. The default is set on the first render.
   */
  @Prop() role?: string | null;
  /** (optional) Set to `true` to hide the item below the `lg` breakpoint. */
  @Prop({ reflect: true }) hideOnMobile?: boolean = false;
  /** (optional) Set to `true` to hide the item at the `lg` breakpoint and above. Use it for the mobile menu button. */
  @Prop({ reflect: true }) hideOnDesktop?: boolean = false;

  @Watch('active')
  @Watch('variant')
  activeChanged(newValue: boolean) {
    if (this.linkElement == null) {
      return;
    }
    if (this.variant === 'lang-switcher' || this.variant === 'main-nav') {
      toggleAriaCurrent(
        this.linkElement,
        newValue,
        this.active ? 'true' : 'false'
      );
    }
  }

  connectedCallback() {
    this.activeChanged(this.active);
  }

  componentDidLoad() {
    const child = Array.from(this.hostElement.children).find((el) =>
      el.matches('a, button')
    );
    const parentRole = this.hostElement.parentElement?.getAttribute('role');
    if (this.role == null) {
      // The parent list may set its role after this item first rendered.
      this.hostElement.setAttribute('role', this.defaultRole);
    }
    if (child && parentRole === 'menu') {
      child.setAttribute('role', 'menuitem');
    }
    this.setWrapperRole();
  }

  /**
   * A wrapper around this item in a nav list with `role="list"`, such as
   * `scale-menu-flyout` for a dropdown, is the list item. The nav list sets this
   * role when it loads; setting it here also covers a wrapper added later, e.g.
   * when the navigation is rendered from data fetched after the page loaded.
   */
  setWrapperRole() {
    const wrapper = this.hostElement.parentElement;
    const list = wrapper?.parentElement;
    if (
      list?.tagName.toLowerCase() === 'scale-telekom-nav-list' &&
      list.getAttribute('role') === 'list' &&
      !wrapper.hasAttribute('role')
    ) {
      wrapper.setAttribute('role', 'listitem');
    }
  }

  get defaultRole(): string {
    const parentRole = this.hostElement.parentElement?.getAttribute('role');
    return parentRole === 'list' ? 'listitem' : 'none';
  }

  get linkElement(): HTMLAnchorElement | null {
    return this.hostElement.querySelector('a, button');
  }

  render() {
    return (
      // The `scale-telekom-nav-item` class is used to avoid coupling styles to the tagname
      // (which can be different based on who defines it)
      <Host
        role={this.role ?? this.defaultRole}
        class={{
          'scale-telekom-nav-item': true,
          'scl-hide-on-mobile': this.hideOnMobile,
          'scl-hide-on-desktop': this.hideOnDesktop,
        }}
      >
        <slot></slot>
      </Host>
    );
  }
}
