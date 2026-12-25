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
  h,
  Host,
  Element,
  Prop,
  Listen,
  State,
  Event,
} from '@stencil/core';
import { HTMLStencilElement } from '@stencil/core/internal';

function elementDepth(el) {
  let depth = 0;
  while (null !== el.parentElement) {
    el = el.parentElement;
    depth++;
  }
  return depth;
}

/**
 * The main navigation in the mobile menu. It shows one navigation level at a time, with a back button on the lower levels.
 * Put it in the `mobile-main-nav` slot of `scale-telekom-mobile-flyout-canvas`.
 * Put `scale-telekom-mobile-menu-item` elements inside it. Nest items with `slot="children"` for the lower levels.
 * Set `active` on the item of the current page; the menu opens at its level.
 *
 * @slot - The first level `scale-telekom-mobile-menu-item` elements.
 * @part base - The container of the component.
 * @part nav - The `nav` element.
 * @part back-button - The button that goes back one level. Shown only below the first level.
 */
@Component({
  tag: 'scale-telekom-mobile-menu',
  styleUrl: 'telekom-mobile-menu.css',
  shadow: true,
})
export class TelekomMobileMenu {
  @Element() hostElement: HTMLStencilElement;

  /** (optional) Text of the back button. Change it to translate the text. */
  @Prop() backButtonTitle: string = 'Back';

  /** (optional) The component does not use this prop. Set the app name on `scale-telekom-mobile-flyout-canvas`. */
  @Prop() appName?: string;
  /** (optional) The component does not use this prop. Set the app name link on `scale-telekom-mobile-flyout-canvas`. */
  @Prop() appNameLink?: string;
  /** (optional) The component does not use this prop. Set the app name click handler on `scale-telekom-mobile-flyout-canvas`. */
  @Prop() appNameClick?: any;

  @State() currentLevel?: string;

  /** Declared, but this component does not fire it. `scale-telekom-mobile-menu-item` fires `scale-close-nav-flyout`. */
  @Event({ eventName: 'scale-close-nav-flyout' }) scaleCloseNavFlyout;

  @Listen('scale-set-menu-item-active')
  handleSetMenuItemActive(e) {
    this.menuItems.forEach((element) => element.removeAttribute('active'));
    e.target.setAttribute('active', '');
    if (e.target.parentElement.tagName === 'SCALE-TELEKOM-MOBILE-MENU-ITEM') {
      e.target.parentElement.setAttribute('active', '');
    }
  }
  @Listen('scale-set-menu-item-open')
  handleSetMenuItemOpen(e) {
    e.target.setAttribute('open', '');

    this.currentLevel = String(+e.target.getAttribute('level') + 1);

    Array.from(this.menuItems).forEach((element) => {
      element.setAttribute('current-level', this.currentLevel);
    });
  }

  connectedCallback() {
    this.setLevelAttributeForAllItems();
    this.currentLevel = this.activeItem
      ? String(+this.activeItem.getAttribute('level'))
      : '0';
    Array.from(this.menuItems).forEach((element) => {
      element.setAttribute('current-level', this.currentLevel);
    });
  }

  componentWillRender() {}

  get menuItems(): NodeListOf<HTMLElement> | null {
    return this.hostElement.querySelectorAll('scale-telekom-mobile-menu-item');
  }
  get activeItem(): HTMLElement | null {
    return Array.from(this.menuItems).find(
      (element) =>
        // @ts-ignore
        element.hasAttribute('active') || element.active
    );
  }
  get openItems(): HTMLElement[] | null {
    return Array.from(this.menuItems).filter(
      (element) =>
        // @ts-ignore
        element.hasAttribute('open') || element.open
    );
  }

  setLevelAttributeForAllItems = () => {
    const offset = Math.min(
      ...Array.from(this.menuItems).map((x) => elementDepth(x))
    );
    Array.from(this.menuItems).forEach((item) => {
      const level = elementDepth(item) - offset;
      item.setAttribute('level', String(level));
    });
  };

  back = () => {
    Array.from(this.openItems).forEach((element) => {
      if (element.getAttribute('level') === String(+this.currentLevel - 1)) {
        element.setAttribute('active', '');
        // @ts-ignore
        element.open = false;
        return element.removeAttribute('open');
      }
    });
    this.currentLevel = String(+this.currentLevel - 1);

    Array.from(this.menuItems).forEach((element) => {
      element.setAttribute('current-level', this.currentLevel);
    });
  };

  render() {
    return (
      <Host>
        <div part="base">
          <nav part="nav">
            {+this.currentLevel > 0 ? (
              <button
                part="back-button"
                onClick={() => {
                  this.back();
                }}
              >
                <scale-icon-navigation-left
                  size={20}
                ></scale-icon-navigation-left>
                {this.backButtonTitle}
              </button>
            ) : null}
            <slot></slot>
          </nav>
        </div>
      </Host>
    );
  }
}
