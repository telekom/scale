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

import { Component, h, Prop, Host, Watch, Element } from '@stencil/core';
import classNames from 'classnames';

const SR_ACTIVE_TEXT = ' Zurzeit aktiv';

const isActive = (current) => {
  try {
    return !!JSON.parse(current);
  } catch (e) {
    if (typeof current === 'string') {
      return true;
    }
    return !!current;
  }
};

const getScreenReaderText = (current) => {
  let text;
  try {
    text = JSON.parse(current);
  } catch (e) {
    text = current;
  }

  return typeof text === 'string' && text.length > 0
    ? ` ${text}`
    : SR_ACTIVE_TEXT;
};

/**
 * One entry in a `scale-sidebar-nav`. Put one `a` element inside it.
 * Set `current` on the entry of the current page: the component adds `aria-current="page"` and a screen reader hint to the link.
 *
 * @slot - One `a` element with the link.
 * @part sidebar-nav-item - The `li` element.
 * @part bold - Set on the `li` together with `sidebar-nav-item` when `bold` is `true`.
 * @part condensed - Set on the `li` together with `sidebar-nav-item` when `condensed` is `true`.
 * @part active - Set on the `li` together with `sidebar-nav-item` when `active` is `true`.
 */
@Component({
  tag: 'scale-sidebar-nav-item',
  styleUrl: 'sidebar-nav-item.css',
  shadow: true,
})
export class SidebarNavItem {
  srOnlyElement: HTMLElement;

  @Element() el: HTMLElement;

  /** (optional) Set to `true` for the compact style of third level entries. The parent `scale-sidebar-nav` sets it on the third nesting level. */
  @Prop() condensed: boolean = false;
  /** (optional) Set to `true` to show the text in bold. The component sets it to `true` on the first nesting level. */
  @Prop() bold: boolean = false;
  /** (optional) Set to `true` to give the text the primary color and show a vertical bar on the left side. The component sets it when `current` is set. */
  @Prop({ mutable: true, reflect: true }) active: boolean = false;
  /**
   * (optional) Marks the entry as the current page. The component sets `aria-current="page"` on the child link and sets `active`.
   * It also adds a hidden text for screen readers to the link. Set `true` to use the default text "Zurzeit aktiv", or set a string to use your own text (for example "Current page").
   */
  @Prop() current: string | null | boolean = null;
  /** Nesting level in the parent `scale-sidebar-nav` (1, 2 or 3). The parent sets it. Do not set it yourself. */
  @Prop() nestingLevel: number;
  /** (optional) Injected CSS styles */
  @Prop() styles?: string;

  @Watch('nestingLevel')
  nestingLevelChanged(newValue: number) {
    if (newValue === 1) {
      this.bold = true;
    }
  }

  @Watch('current')
  currentChanged(newValue) {
    this.handleAriaCurrentInSlottedA(newValue);
    this.syncActiveToCurrent(newValue);
  }

  componentDidLoad() {
    this.handleAriaCurrentInSlottedA(this.current);
    if (this.current) {
      this.syncActiveToCurrent(this.current);
    }
  }

  /**
   * If an item is `current`, it should be `active` as well
   */
  syncActiveToCurrent(newValue) {
    this.active = isActive(newValue);
  }

  /**
   * When `current` is set, this will:
   * - set the aria-current=page attribute on the link
   * - append a text-only hint for screen readers
   * so we end up with something like this:
   * <a href="..." aria-current="page">
   *    Example<span style="...visible to SR only..."> Active link</span>
   * </a>
   * @param current this.current
   */
  handleAriaCurrentInSlottedA(current) {
    const a = this.el.querySelector('a');

    if (this.srOnlyElement != null) {
      a.removeChild(this.srOnlyElement);
      this.srOnlyElement = null;
    }
    if (a != null) {
      a.removeAttribute('aria-current');
    }
    if (isActive(current) && a != null) {
      this.srOnlyElement = this.createScreenReaderOnlySpan();
      a.appendChild(this.srOnlyElement);
      a.setAttribute('aria-current', 'page');
    }
  }

  createScreenReaderOnlySpan() {
    const text = getScreenReaderText(this.current);
    const span = document.createElement('span');
    // .sr-only but inline
    Object.assign(span.style, {
      position: 'absolute',
      left: '-10000px',
      overflow: 'hidden',
    });
    span.textContent = text;

    return span;
  }

  render() {
    return (
      <Host>
        {this.styles && <style>{this.styles}</style>}
        <li
          part={this.getBasePartMap()}
          class={this.getCssClassMap()}
          role="listitem"
        >
          <slot />
        </li>
      </Host>
    );
  }

  getBasePartMap() {
    return this.getCssOrBasePartMap('basePart');
  }

  getCssClassMap() {
    return this.getCssOrBasePartMap('css');
  }

  getCssOrBasePartMap(mode: 'basePart' | 'css') {
    const component = 'sidebar-nav-item';
    const prefix = mode === 'basePart' ? '' : `${component}--`;

    return classNames(
      component,
      this.bold && `${prefix}bold`,
      this.condensed && `${prefix}condensed`,
      this.active && `${prefix}active`
    );
  }
}
