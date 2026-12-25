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
  Prop,
  State,
} from '@stencil/core';
import classNames from 'classnames';
import { emitEvent } from '../../utils/utils';

/**
 * Chip is a compact element that the user can select, for example to filter content.
 * A `persistent` chip toggles `selected` on click or Space and shows a checkmark when selected.
 * A `dynamic` chip does not toggle; when it is `selected`, it shows a dismiss button that fires `scale-close`.
 *
 * @slot - The label text of the chip.
 * @slot chip-icon - An icon in front of the label. Put the `scale-icon-*` element in a wrapper element with `slot="chip-icon"` (the component reads the first child of the slotted element). The icon gets size 16.
 * @part base - The chip element. It also gets the part names `selected`, `disabled`, `type-<type>` and `variant-<variant>`, according to the props.
 * @part button-dismissable - The dismiss button of a selected `dynamic` chip.
 */
@Component({
  tag: 'scale-chip',
  styleUrl: './chip.css',
  shadow: true,
})
export class Chip {
  @Element() hostElement: HTMLElement;
  /** (optional) Visual style of the chip: `standard` (filled) or `outline`. */
  @Prop() variant?: 'standard' | 'outline' = 'standard';
  /** (optional) Behavior of the chip. `persistent`: a click toggles `selected` and fires `scale-change`. `dynamic`: a click does not toggle; a selected chip shows a dismiss button that fires `scale-close`. */
  @Prop() type?: 'dynamic' | 'persistent' = 'persistent';
  /** (optional) If `true`, the chip is selected. A `persistent` chip changes this value when the user clicks it. The value also sets `aria-checked`. */
  @Prop({ mutable: true }) selected?: boolean = false;
  /** (optional) ARIA `role` of the chip element: `switch`, `radio`, `option`, `menuitemreadio`, `menuitemcheckbox` or `checkbox`. Choose the role that matches the behavior, for example `checkbox` for a group of filter chips. */
  @Prop() ariaRoleTitle?:
    | 'switch'
    | 'radio'
    | 'option'
    | 'menuitemreadio'
    | 'menuitemcheckbox'
    | 'checkbox' = 'switch';
  /** @deprecated The component does not use this prop. `aria-checked` comes from `selected`. */
  @Prop() ariaCheckedState?: boolean = false;
  /** (optional) Not used by the component at the moment. Put the label text in the default slot. */
  @Prop() label?: string;
  /** (optional) If `true`, the user can not select the chip or use the dismiss button. The chip is removed from the tab order. */
  @Prop() disabled?: boolean = false;
  /** (optional) Accessible name (`aria-label`) of the dismiss button of a `dynamic` chip. Translate it for your language. */
  @Prop() dismissText?: string = 'dismiss';
  /** (optional) Accessibility title of the checkmark icon of a `persistent` chip. Translate it for your language. */
  @Prop() checkmarkAccessibilityTitle?: string = 'success';
  /** (optional) If `true`, the checkmark icon is hidden from screen readers. Use it when the role and `aria-checked` already give the state. */
  @Prop() checkmarkDecorative?: boolean = false;
  /** (optional) Injected CSS styles */
  @Prop() styles?: string;

  /** Fires when the user toggles a `persistent` chip (click or Space). It does not fire for `dynamic` or disabled chips. `detail` is the original mouse or keyboard event. Read the new state from `selected`. */
  @Event({ eventName: 'scale-change' }) scaleChange: EventEmitter<MouseEvent>;

  /** Fires when the user clicks the dismiss button of a selected `dynamic` chip. `detail` is the original mouse event. The component does not remove itself; remove or unselect the chip in your handler. */
  @Event({ eventName: 'scale-close' }) scaleClose: EventEmitter<MouseEvent>;

  /** `true` if the default slot has text or element content */
  @State() hasLabelContent = false;

  private contentObserver: MutationObserver;

  connectedCallback() {
    this.updateHasLabelContent();
    // The hydrate (SSR) build has no MutationObserver.
    if (typeof MutationObserver === 'undefined') {
      return;
    }
    // slotchange does not fire when only the text of a slotted node changes,
    // or when a child moves to another slot with its `slot` attribute
    this.contentObserver = new MutationObserver(this.updateHasLabelContent);
    this.contentObserver.observe(this.hostElement, {
      childList: true,
      characterData: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['slot'],
    });
  }

  componentDidRender() {
    this.syncIcon();
  }

  disconnectedCallback() {
    this.contentObserver?.disconnect();
  }

  /**
   * Gives the slotted icon the chip size and selected state.
   * Runs after each render and when the content of `chip-icon` changes.
   */
  private syncIcon = () => {
    // handle no setted icon size attribute
    const defaultIconSize = 24;
    const iconSlot = this.hostElement.querySelector(
      '[slot="chip-icon"]'
    ) as HTMLElement;
    // The icon can be slotted directly or inside a wrapper element.
    const icon = iconSlot?.tagName.startsWith('SCALE-ICON')
      ? iconSlot
      : iconSlot?.children[0];
    if (icon) {
      if (icon.getAttribute('size') === String(defaultIconSize)) {
        icon.setAttribute('size', String(16));
      }
      if (this.selected) {
        icon.setAttribute('selected', String(true));
      } else {
        icon.setAttribute('selected', String(false));
      }
    }
  };

  /**
   * Whitespace-only text nodes are also assigned to the default slot, so the
   * slot fallback cannot be used to show `label`. Elements with a named slot
   * (e.g. `chip-icon`) are not default slot content. An empty `slot=""` is the
   * default slot.
   */
  updateHasLabelContent = () => {
    this.hasLabelContent = Array.from(this.hostElement.childNodes).some(
      (node) =>
        (node.nodeType === Node.TEXT_NODE && node.textContent.trim() !== '') ||
        (node.nodeType === Node.ELEMENT_NODE &&
          !(node as Element).getAttribute('slot'))
    );
  };

  handleClose = (event: MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    emitEvent(this, 'scale-close', event);
  };

  handleClick = (event: MouseEvent) => {
    this.handleChange(event);
  };

  handleKeyDown = (event: KeyboardEvent) => {
    if (event.code === 'Space') {
      this.handleChange(event);
    }
  };

  handleChange = (event: MouseEvent | KeyboardEvent): void => {
    event.preventDefault();
    event.stopPropagation();
    if (this.disabled || this.type === 'dynamic') {
      return;
    }
    this.selected = !this.selected;
    emitEvent(this, 'scale-change', event);
  };

  getIcon() {
    if (this.type === 'dynamic' && this.selected) {
      return (
        <button
          part="button-dismissable"
          disabled={this.disabled}
          aria-label={this.dismissText}
          onClick={!this.disabled ? this.handleClose : null}
        >
          <scale-icon-action-close
            accessibility-title="close"
            size={16}
            selected
          />
        </button>
      );
    } else if (this.type === 'persistent' && this.selected) {
      return (
        <scale-icon-action-checkmark
          accessibility-title={this.checkmarkAccessibilityTitle}
          decorative={this.checkmarkDecorative}
          size={16}
          selected
        />
      );
    } else if (this.type === 'persistent') {
      return (
        <scale-icon-action-checkmark
          accessibility-title={this.checkmarkAccessibilityTitle}
          decorative={this.checkmarkDecorative}
          size={16}
        />
      );
    }
  }

  render() {
    return (
      <Host>
        {this.styles && <style>{this.styles}</style>}
        <span
          role={this.ariaRoleTitle}
          aria-checked={this.selected.toString()}
          tabindex={this.disabled ? '-1' : '0'}
          part={this.getBasePartMap()}
          class={this.getCssClassMap()}
          onClick={this.handleClick}
          onKeyDown={this.handleKeyDown}
        >
          <slot name="chip-icon" onSlotchange={this.syncIcon}></slot>
          <span class="chip-label">
            <slot />
            {!this.hasLabelContent && this.label}
          </span>
          {this.selected ? this.getIcon() : null}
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
    const component = 'chip';
    const prefix = mode === 'basePart' ? '' : `${component}--`;

    return classNames(
      mode === 'basePart' ? 'base' : component,
      !!this.selected && `${prefix}selected`,
      !!this.disabled && `${prefix}disabled`,
      this.type && `${prefix}type-${this.type}`,
      this.variant && `${prefix}variant-${this.variant}`
    );
  }
}
