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

import { Element, Component, h, Prop, Host, Listen } from '@stencil/core';
import classNames from 'classnames';
import statusNote from '../../utils/status-note';

/**
 * @see https://github.com/GoogleChromeLabs/howto-components/blob/master/elements/howto-tabs/howto-tabs.js
 */

const ARROW_LEFT = 'ArrowLeft';
const ARROW_RIGHT = 'ArrowRight';
const HOME = 'Home';
const END = 'End';

/**
 * A tab navigation shows a row of tabs. Each tab shows one panel of content; the other panels are hidden.
 * Put `scale-tab-header` children with `slot="tab"` and `scale-tab-panel` children with `slot="panel"`.
 * Put each panel directly after its header: the component links each header to its next sibling.
 * The component has `role="tablist"`, links the `aria-controls` and `aria-labelledby` attributes, and supports the arrow keys, Home and End.
 *
 * @slot tab - The `scale-tab-header` elements.
 * @slot panel - The `scale-tab-panel` elements.
 * @part tab-nav - The container of the two slots.
 */
@Component({
  tag: 'scale-tab-nav',
  styleUrl: './tab-nav.css',
  shadow: true,
})
export class TabNav {
  @Element() el: HTMLElement;

  /** @deprecated Use `size`. */
  @Prop() small?: boolean = false;
  /** (optional) Size of the tabs: `small` (default) or `large`. The component sets the size on all `scale-tab-header` and `scale-tab-panel` children. */
  @Prop() size: 'small' | 'large' = 'small';
  /** (optional) Injected CSS styles */
  @Prop() styles?: string;

  @Listen('scale-select')
  handleSelect(event) {
    const nextTab = event.target as HTMLScaleTabHeaderElement;
    // Act only for the headers of this navigation, not of a nested one
    if (!this.isOwnChild(nextTab)) {
      return;
    }
    this.selectNextTab(nextTab);
  }

  @Listen('scale-disabled')
  handleDisabledTabHeader(event: Event) {
    if (!this.isOwnChild(event.target as Element)) {
      return;
    }
    this.selectNextTab();
  }

  @Listen('keydown')
  handleKeydown(event: KeyboardEvent) {
    const target = event.target as HTMLScaleTabHeaderElement;
    let nextTab;

    if (target.getAttribute('role') !== 'tab' || !this.isOwnChild(target)) {
      return;
    }
    // Do not handle modifier shortcuts typically used by assistive technology
    if (event.altKey) {
      return;
    }

    switch (event.key) {
      case ARROW_LEFT:
        nextTab = this.getPreviousTab();
        break;
      case ARROW_RIGHT:
        nextTab = this.getNextTab();
        break;
      case HOME:
        nextTab = this.getFirstTab();
        break;
      case END:
        nextTab = this.getLastTab();
        break;
      default:
        return;
    }

    event.preventDefault();
    this.selectTab(nextTab);
  }

  connectedCallback() {
    if (!this.el.hasAttribute('role')) {
      this.el.setAttribute('role', 'tablist');
    }
  }

  componentDidRender() {
    Promise.all([
      customElements.whenDefined('scale-tab-header'),
      customElements.whenDefined('scale-tab-panel'),
    ]).then(() => {
      this.linkPanelsAndSelectTab();
      this.propagateSizeToTabs();
    });

    if (this.small !== false) {
      statusNote({
        tag: 'deprecated',
        message: 'Property "small" is deprecated. Please use css overwrite!',
        type: 'warn',
        source: this.el,
      });
    }
  }

  /** Only the elements of this navigation, not of a nested one */
  private isOwnChild(element: Element): boolean {
    return element.closest('scale-tab-nav') === this.el;
  }

  getAllTabs(): HTMLScaleTabHeaderElement[] {
    return Array.from(
      this.el.querySelectorAll<HTMLScaleTabHeaderElement>('scale-tab-header')
    ).filter((tab) => this.isOwnChild(tab));
  }

  getAllEnabledTabs(): HTMLScaleTabHeaderElement[] {
    return Array.from(
      this.el.querySelectorAll<HTMLScaleTabHeaderElement>(
        'scale-tab-header:not([disabled]), scale-tab-header[disabled="false"]'
      )
    ).filter((tab) => this.isOwnChild(tab));
  }

  getAllPanels() {
    return Array.from(this.el.querySelectorAll('scale-tab-panel')).filter(
      (panel) => this.isOwnChild(panel)
    );
  }

  getPreviousTab() {
    const tabs = this.getAllEnabledTabs();
    const index = tabs.findIndex((tab) => tab.selected) - 1;
    return tabs[(index + tabs.length) % tabs.length];
  }

  getNextTab() {
    const tabs = this.getAllEnabledTabs();
    const index = tabs.findIndex((tab) => tab.selected) + 1;
    return tabs[index % tabs.length];
  }

  getFirstTab() {
    const tabs = this.getAllEnabledTabs();
    return tabs[0];
  }

  getLastTab() {
    const tabs = this.getAllEnabledTabs();
    return tabs[tabs.length - 1];
  }

  linkPanelsAndSelectTab() {
    const tabs = this.getAllTabs();
    const panels = this.getAllPanels();
    // Each panel can come directly after its header. Else (e.g. all headers
    // come before all panels) link headers and panels by their position.
    const isInterleaved = panels.every(
      (panel) => panel.previousElementSibling?.tagName === 'SCALE-TAB-HEADER'
    );
    tabs.forEach((tab, index) => {
      const sibling = tab.nextElementSibling;
      const panel = isInterleaved
        ? sibling?.tagName === 'SCALE-TAB-PANEL'
          ? sibling
          : null
        : panels[index];
      if (panel == null) {
        tab.removeAttribute('aria-controls');
        return;
      }
      tab.setAttribute('aria-controls', panel.id);
      panel.setAttribute('aria-labelledby', tab.id);
    });
    this.selectNextTab();
  }

  selectNextTab(nextTab?: HTMLScaleTabHeaderElement): void {
    const tabs = this.getAllTabs();
    const tabToSelect =
      (!nextTab?.disabled && nextTab) ||
      tabs.find((tab) => tab.selected) ||
      tabs.filter((tab) => !tab.disabled)[0];
    this.selectTab(tabToSelect);
  }

  reset(nextTab?: HTMLScaleTabHeaderElement) {
    const tabs = this.getAllEnabledTabs();
    tabs.forEach((tab) => {
      if (tab !== nextTab) {
        tab.selected = false;
      }
    });
    const panels = this.getAllPanels();
    panels.forEach((panel) => (panel.hidden = true));
  }

  findPanelForTab(tab: HTMLScaleTabHeaderElement): HTMLScaleTabPanelElement {
    const panelId = tab.getAttribute('aria-controls');
    return this.el.querySelector(`#${panelId}`);
  }

  selectTab(nextTab: HTMLScaleTabHeaderElement) {
    this.reset(nextTab);
    if (!nextTab.selected) {
      nextTab.selected = true;
    }
    const nextPanel = this.findPanelForTab(nextTab);
    if (nextPanel != null) {
      nextPanel.hidden = false;
    }
  }

  /**
   * Sets or removes the `large` prop in `scale-tab-header` and `scale-tab-panel` children.
   */
  propagateSizeToTabs() {
    const action = this.size === 'large' ? 'setAttribute' : 'removeAttribute';
    const tabs = this.getAllTabs();
    const panels = this.getAllPanels();
    [...tabs, ...panels].forEach((child) => child[action]('size', 'large'));
  }

  render() {
    return (
      <Host class="scale-tab-nav">
        {this.styles && <style>{this.styles}</style>}

        <div part={this.getBasePartMap()} class={this.getCssClassMap()}>
          <slot name="tab" />
          <slot name="panel" />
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
    const component = 'tab-nav';
    const prefix = mode === 'basePart' ? '' : `${component}--`;

    return classNames(component, `${prefix}`);
  }
}
