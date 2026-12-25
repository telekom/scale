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
  Listen,
  Prop,
  State,
  Watch,
} from '@stencil/core';
import classNames from 'classnames';
import { ScaleIcon, isScaleIcon } from '../../utils/utils';
import statusNote from '../../utils/status-note';

const PER_SPEC_ICON_SIZE = 20;

let i = 0;

/**
 * A tab header is one tab in a `scale-tab-nav`. Use it with `slot="tab"`, and put its `scale-tab-panel` directly after it.
 * It has `role="tab"`. The text and an optional `scale-icon-*` element go in the default slot.
 *
 * @slot - The tab label: text and an optional `scale-icon-*` element before it. The component sets the icon size to 20 and the `selected` state of the icon.
 * @part tab-header - The container of the label.
 * @part selected - Set on the container together with `tab-header` when `selected` is `true`.
 * @part large - Set on the container together with `tab-header` when `size` is `large`.
 * @part has-focus - Set on the container together with `tab-header` when the tab has focus.
 * @part disabled - Set on the container together with `tab-header` when `disabled` is `true`.
 */
@Component({
  tag: 'scale-tab-header',
  styleUrl: './tab-header.css',
  shadow: true,
})
export class TabHeader {
  generatedId: number = i++;

  @Element() hostElement: HTMLElement;

  /** (optional) Set to `true` to disable the tab. A disabled tab is not selectable and not in the keyboard sequence. If the selected tab becomes disabled, the parent `scale-tab-nav` selects the first enabled tab. */
  @Prop({ reflect: true }) disabled?: boolean = false;
  /** @deprecated Use `size` on `scale-tab-nav`. */
  @Prop() small?: boolean = false;
  /** (optional) Size of the tab: `small` (default) or `large`. The parent `scale-tab-nav` sets it from its own `size`. */
  @Prop() size?: 'small' | 'large' = 'small';
  /** (optional) Set to `true` to select the tab and show its panel. Use it to preselect a tab. The component changes it when the user selects a tab. */
  @Prop({ mutable: true }) selected?: boolean;
  /** (optional) Injected CSS styles */
  @Prop() styles?: string;

  @State() hasFocus: boolean = false;

  /** Fires when the tab becomes selected (by click, keyboard or the `selected` prop). It has no `detail`. The parent `scale-tab-nav` listens to it. */
  @Event({ eventName: 'scale-select' }) scaleSelect: EventEmitter;
  /** Fires when the tab becomes disabled. It has no `detail`. The parent `scale-tab-nav` then selects another tab. */
  @Event({ eventName: 'scale-disabled' }) scaleDisabled: EventEmitter;

  @Listen('click')
  handleClick(event: MouseEvent) {
    event.stopPropagation();
    if (this.disabled) {
      return;
    }
    this.selected = true;
    this.scaleSelect.emit();
  }

  @Watch('selected')
  selectedChanged(newValue: boolean) {
    if (!this.hostElement.isConnected || this.disabled) {
      return;
    }
    if (newValue) {
      this.scaleSelect.emit();
    }
    if (newValue && this.tabsHaveFocus()) {
      // Having focus on the host element and not on inner elements is required because of screen readers
      this.hostElement.focus();
    }
    this.updateSlottedIcon();
  }

  @Watch('disabled')
  disabledChanged() {
    if (this.disabled) {
      this.selected = false;
      this.scaleDisabled.emit();
    }
  }

  componentDidLoad() {
    this.setChildrenIconSize();
  }

  componentDidRender() {
    if (this.small !== false) {
      statusNote({
        tag: 'deprecated',
        message: 'Property "small" is deprecated. Please use css overwrites.',
        type: 'warn',
        source: this.hostElement,
      });
    }
  }

  /**
   * Whether current focused element is within parent `scale-tab-nav`.
   * Only if `true`, we imperatively focus the selected element.
   * @returns boolean
   */
  tabsHaveFocus() {
    const tabs = this.hostElement.closest('.scale-tab-nav');
    if (!tabs) {
      return false;
    }
    return tabs.contains(document.activeElement);
  }

  /**
   * Find slotted icons, and if any, add the `selected` attribute accordingly.
   */
  updateSlottedIcon() {
    const icons: ScaleIcon[] = Array.from(this.hostElement.childNodes).filter(
      isScaleIcon
    );
    const action = this.selected ? 'setAttribute' : 'removeAttribute';
    icons.forEach((child) => child[action]('selected', ''));
  }

  /**
   * Set any children icon's size according the button size.
   */
  setChildrenIconSize() {
    const icons: ScaleIcon[] = Array.from(this.hostElement.childNodes).filter(
      isScaleIcon
    );
    icons.forEach((icon) => {
      // This is meh people might actually want 24
      if (icon.size !== PER_SPEC_ICON_SIZE) {
        icon.size = PER_SPEC_ICON_SIZE;
      }
    });
  }

  render() {
    return (
      <Host
        id={`scale-tab-header-${this.generatedId}`}
        role={this.disabled ? false : 'tab'}
        aria-selected={this.selected ? 'true' : 'false'}
        tabindex={this.disabled ? false : this.selected ? '0' : '-1'}
        onFocus={() => (this.hasFocus = true)}
        onBlur={() => (this.hasFocus = false)}
      >
        {this.styles && <style>{this.styles}</style>}
        <span part={this.getBasePartMap()} class={this.getCssClassMap()}>
          <slot />
        </span>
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
    const component = 'tab-header';
    const prefix = mode === 'basePart' ? '' : `${component}--`;

    return classNames(
      component,
      this.selected && `${prefix}selected`,
      this.size === 'large' && `${prefix}large`,
      this.hasFocus && `${prefix}has-focus`,
      this.disabled && `${prefix}disabled`
    );
  }
}
