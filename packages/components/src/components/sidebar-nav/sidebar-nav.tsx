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
import statusNote from '../../utils/status-note';

/**
 * A sidebar navigation shows a vertical list of links, for example the pages of a section.
 * Put `scale-sidebar-nav-item` (with an `a` inside) and `scale-sidebar-nav-collapsible` elements as children. You can nest them up to three levels.
 * The component sets `nesting-level` and `condensed` on the children. On small screens it collapses into a toggle button.
 *
 * @slot - The navigation entries: `scale-sidebar-nav-item` and `scale-sidebar-nav-collapsible` elements.
 * @part sidebar-nav - The container of the component.
 * @part collapsible - Set on the container together with `sidebar-nav` when `collapsible` is `true`.
 * @part toggle-button - The button that shows and hides the list. Only rendered when `collapsible` is `true`.
 * @part icon - The chevron icon in the toggle button.
 * @part nav - The `nav` element.
 * @part list - The `ul` element that contains the slot.
 */
@Component({
  tag: 'scale-sidebar-nav',
  styleUrl: 'sidebar-nav.css',
  shadow: true,
})
export class SidebarNav {
  mq: MediaQueryList;

  @Element() el: HTMLElement;
  /**
   * (optional) Accessible label of the `nav` element (`aria-label`). Describe the purpose of the navigation, for example "Products".
   * Do not use the word "navigation": screen readers read the role and the label.
   * Use this prop and not the `aria-label` attribute (deprecated).
   */
  @Prop() ariaLabelSidebarNav?: string;
  /** (optional) Set to `true` to hide the list behind a toggle button. The component sets it from `collapsibleMediaQuery`; set `collapsibleMediaQuery` to an empty string to control it yourself. */
  @Prop({ mutable: true, reflect: true }) collapsible?: boolean = false;
  /** (optional) Media query that sets `collapsible`. When the query matches, the sidebar collapses. */
  @Prop() collapsibleMediaQuery?: string = '(max-width: 30em)';
  /** (optional) Text of the toggle button in the collapsible state. */
  @Prop() collapsibleLabel?: string = 'Menu';
  /** (optional) Injected CSS styles */
  @Prop() styles?: string;

  @State() collapsed: boolean = true;

  componentDidLoad() {
    this.setNestingLevelOnChildren();
    this.setMatchMedia();
  }

  disconnectedCallback() {
    if (this.mq != null) {
      this.mq.removeListener(this.handleMediaQueryChange);
    }
  }

  componentDidRender() {
    if (this.el.hasAttribute('aria-label')) {
      statusNote({
        tag: 'deprecated',
        message:
          'Property "ariaLabel" is deprecated. Please use the "ariaLabelSidebarNav" property!',
        type: 'warn',
        source: this.el,
      });
    }
  }

  /**
   * Set `nesting-level` and `condensed` attributes in
   * <scale-sidebar-nav-collapsible> and <scale-sidebar-nav-item> children,
   * so styling different levels "automatically" is possible.
   */
  setNestingLevelOnChildren() {
    function setNestingLevel(el: Element, level: number = 1) {
      Array.from(el.children).forEach((child) => {
        if (child.tagName.toUpperCase() === 'SCALE-SIDEBAR-NAV-COLLAPSIBLE') {
          setNestingLevel(child, level + 1);
          if (!child.hasAttribute('nesting-level')) {
            child.setAttribute('nesting-level', String(level));
          }
          if (level === 2 && !child.hasAttribute('condensed')) {
            child.setAttribute('condensed', 'true');
          }
        }
        if (child.tagName.toUpperCase() === 'SCALE-SIDEBAR-NAV-ITEM') {
          if (!child.hasAttribute('nesting-level')) {
            child.setAttribute('nesting-level', String(level));
          }
          if (level === 3 && !child.hasAttribute('condensed')) {
            child.setAttribute('condensed', 'true');
          }
        }
      });
    }

    setNestingLevel(this.el);
  }

  setMatchMedia() {
    if (this.collapsibleMediaQuery) {
      this.mq = window.matchMedia(this.collapsibleMediaQuery);
      // Recent versions of Safari throw with `addEventListener`
      // https://developer.mozilla.org/en-US/docs/Web/API/MediaQueryList/addListener
      this.mq.addListener(this.handleMediaQueryChange);
      this.collapsible = this.mq.matches;
    }
  }

  handleMediaQueryChange = (event: MediaQueryListEvent) => {
    this.collapsible = event.matches;
  };

  toggle = () => {
    this.collapsed = !this.collapsed;
  };

  render() {
    const label = this.ariaLabelSidebarNav
      ? { 'aria-label': this.ariaLabelSidebarNav }
      : {};
    const hidden = this.collapsible ? { hidden: this.collapsed } : {};

    return (
      <Host>
        {this.styles && <style>{this.styles}</style>}
        <div part={this.getBasePartMap()} class={this.getCssClassMap()}>
          {this.collapsible === true && (
            <button
              part="toggle-button"
              class="sidebar-nav__toggle-button"
              aria-expanded={this.collapsed ? 'false' : 'true'}
              onClick={this.toggle}
            >
              {this.collapsibleLabel}
              <scale-icon-navigation-collapse-down
                part="icon"
                class="sidebar-nav__icon"
                size={20}
              />
            </button>
          )}
          <nav part="nav" {...label} {...hidden}>
            <ul part="list" class="sidebar-nav__list" role="list">
              <slot />
            </ul>
          </nav>
        </div>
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
    const component = 'sidebar-nav';
    const prefix = mode === 'basePart' ? '' : `${component}--`;

    return classNames(component, this.collapsible && `${prefix}collapsible`);
  }
}
