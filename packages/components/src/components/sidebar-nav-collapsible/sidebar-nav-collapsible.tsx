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

import { Component, h, Prop, Host, Element, Watch } from '@stencil/core';
import classNames from 'classnames';

/**
 * A collapsible group in a `scale-sidebar-nav`. It shows a label with a chevron. A click or the Space key opens and closes the nested list.
 * Put `scale-sidebar-nav-item` or other `scale-sidebar-nav-collapsible` elements inside it.
 *
 * @slot - The nested entries: `scale-sidebar-nav-item` or `scale-sidebar-nav-collapsible` elements.
 * @part sidebar-nav-collapsible - The wrapper element (see `tag`).
 * @part condensed - Set on the wrapper together with `sidebar-nav-collapsible` when `condensed` is `true`.
 * @part active - Set on the wrapper together with `sidebar-nav-collapsible` when `active` is `true`.
 * @part wrapper - The container of the toggle link.
 * @part button - The toggle link (`a` with `role="button"`).
 * @part button-active - Set on the toggle link together with `button` when `active` is `true`.
 * @part icon - The chevron icon.
 * @part list - The `ul` element that contains the nested entries.
 */
@Component({
  tag: 'scale-sidebar-nav-collapsible',
  styleUrl: 'sidebar-nav-collapsible.css',
  shadow: true,
})
export class SidebarNavCollapsible {
  @Element() el: HTMLElement;

  /** (optional) HTML tag of the wrapper element. Default is `li`. */
  @Prop() tag?: string = 'li';
  /** Text of the toggle link. */
  @Prop() label: string;
  /** (optional) `href` of the toggle link. A click does not open the URL; it only opens or closes the group. */
  @Prop() href: string = '#';
  /** (optional) Set to `true` to show the nested list. The component changes it when the user toggles the group. */
  @Prop({ mutable: true, reflect: true }) expanded: boolean;
  /** (optional) Set to `true` when the current page is in this group. The label and icon get the primary color and a vertical bar on the left side. */
  @Prop() active?: boolean = false;
  /** (optional) Set to `true` to show the chevron icon in its bold (selected) style. The component sets it to `true` on the first nesting level. The label is bold on the first nesting level. */
  @Prop() bold: boolean = false;
  /** (optional) Set to `true` for a compact style with a bottom border and an indented list. The parent `scale-sidebar-nav` sets it on the second nesting level. */
  @Prop() condensed: boolean = false;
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

  handleClick = (event: MouseEvent) => {
    event.preventDefault();
    this.expanded = !this.expanded;
  };

  /**
   * Simulate a <button> allowing using the Space key for toggling the menu.
   */
  handleKeydown = (event: KeyboardEvent) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) {
      return;
    }
    if (event.defaultPrevented) {
      return;
    }
    if (event.code === 'Space') {
      this.expanded = !this.expanded;
    }
  };

  render() {
    const Tag = this.tag;

    return (
      <Host>
        {this.styles && <style>{this.styles}</style>}
        <Tag
          part={this.getBasePartMap()}
          class={this.getCssClassMap()}
          role="listitem"
        >
          <div class="sidebar-nav-collapsible__wrapper" part="wrapper">
            <a
              href={this.href}
              class="sidebar-nav-collapsible__button"
              onClick={this.handleClick}
              onKeyDown={this.handleKeydown}
              role="button"
              aria-expanded={this.expanded ? 'true' : 'false'}
              part={classNames('button', this.active && 'button-active')}
            >
              {this.label}
              <scale-icon-navigation-collapse-down
                class="sidebar-nav-collapsible__icon"
                selected={this.bold}
                size={20}
                part="icon"
              />
            </a>
          </div>
          <ul
            hidden={!this.expanded}
            class="sidebar-nav-collapsible__list"
            part="list"
          >
            <slot />
          </ul>
        </Tag>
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
    const component = 'sidebar-nav-collapsible';
    const prefix = mode === 'basePart' ? '' : `${component}--`;

    return classNames(
      component,
      this.bold && `${prefix}bold`,
      this.condensed && `${prefix}condensed`,
      this.active && `${prefix}active`
    );
  }
}
