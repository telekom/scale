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
  Host,
  Method,
  Prop,
  Watch,
  h,
  State,
  Listen,
} from '@stencil/core';
import {
  computePosition,
  offset,
  flip,
  shift,
  arrow,
  platform,
} from '@floating-ui/dom';
import { offsetParent } from 'composed-offset-position';
import { isClickOutside } from '../../utils/utils';
import statusNote from '../../utils/status-note';

let id = 0;

/** Marks an `aria-description` that a tooltip set (also in SSR markup) */
const DESCRIPTION_OWNER_ATTR = 'data-scale-tooltip-description';

/**
 * Tooltip shows a short text when the user hovers over or focuses an element.
 * Use it for extra information that is not needed to complete a task. Do not put interactive content in a tooltip.
 * Wrap the trigger element in the tooltip. The first child element without `slot` attribute is the trigger; wrap plain text in a `<span>`.
 * The user can close the tooltip with the Escape key.
 *
 * @slot - The trigger element. Use one element that can receive focus, for example a `scale-button`.
 * @slot content - Rich content of the tooltip. Use it instead of the `content` prop.
 * @part trigger - The wrapper of the trigger element.
 * @part tooltip - The tooltip box (`role="tooltip"`). Not present when `disabled` is `true`.
 * @part arrow - The arrow of the tooltip.
 */
@Component({
  tag: 'scale-tooltip',
  styleUrl: 'tooltip.css',
  shadow: true,
})
export class Tooltip {
  componentId = `tooltip-${++id}`;

  @Element() hostElement: HTMLElement;

  /** (optional) Text content of the tooltip. Only plain text. For rich content, use the `content` slot. */
  @Prop() content? = '';
  /** (optional) Preferred position of the tooltip around the trigger: `top`, `right`, `bottom` or `left`, each also with `-start` or `-end` (for example `top-start`). If there is not enough space, the tooltip flips to the other side (see `flip`). */
  @Prop() placement?:
    | 'top'
    | 'top-start'
    | 'top-end'
    | 'right'
    | 'right-start'
    | 'right-end'
    | 'bottom'
    | 'bottom-start'
    | 'bottom-end'
    | 'left'
    | 'left-start'
    | 'left-end' = 'top';
  /** (optional) If `true`, the tooltip does not render and does not open. */
  @Prop() disabled? = false;
  /** (optional) Distance in pixels between the tooltip and the trigger element. */
  @Prop() distance? = 10;
  /** (optional) Offset of the arrow in pixels from the tooltip edge. A negative value moves the arrow out of the tooltip box. */
  @Prop() arrowOffset?: number = -4;
  /** (optional) Minimum distance in pixels between the arrow and the corners of the tooltip. */
  @Prop() arrowPadding?: number = 8;
  /** (optional) If `true`, the tooltip is open. Set it to open the tooltip from code. The trigger events and the Escape key can still close it. Setting it emits `scale-show` or `scale-hide`, but not `scale-before-show` or `scale-before-hide`. */
  @Prop({ mutable: true, reflect: true }) opened? = false;
  /** (optional) Events that open and close the tooltip: a space-separated list of `hover`, `focus` and `click`. Keep `focus` in the list so keyboard users can open the tooltip. */
  @Prop() trigger?: string = 'hover focus';
  /** (optional) If `true`, the tooltip moves to the opposite side when there is not enough space at `placement`. */
  @Prop() flip?: boolean = true;
  /** (optional) Injected CSS styles */
  @Prop() styles?: string;

  @State() mouseOverTooltip: boolean = false;

  /** Fires before the tooltip opens. `detail` is empty. Call `event.preventDefault()` to keep the tooltip closed. */
  @Event({ eventName: 'scale-before-show' }) tooltipBeforeShow: EventEmitter;
  /** Fires when the tooltip has been opened. `detail` is empty. */
  @Event({ eventName: 'scale-show' }) tooltipShow: EventEmitter;
  /** Fires before the tooltip closes. `detail` is empty. Call `event.preventDefault()` to keep the tooltip open. */
  @Event({ eventName: 'scale-before-hide' }) tooltipBeforeHide: EventEmitter;
  /** Fires when the tooltip has been closed. `detail` is empty. */
  @Event({ eventName: 'scale-hide' }) tooltipHide: EventEmitter;

  private tooltipEl: HTMLElement;
  private arrowEl: HTMLElement;
  private triggerEl: HTMLElement;
  /** The element that has the `aria-description` set by this tooltip */
  private describedEl: HTMLElement | null = null;
  /** The `aria-description` value that this tooltip wrote last */
  private describedValue: string | null = null;
  /** Watches text and child changes of the host, e.g. of the slotted content */
  private contentObserver: MutationObserver | null = null;

  @Watch('opened')
  handleOpenChange() {
    this.opened ? this.tooltipShow.emit() : this.tooltipHide.emit();
  }

  connectedCallback() {
    if (this.hostElement.hasAttribute('open')) {
      statusNote({
        tag: 'deprecated',
        message: 'The `open` prop is deprecated in favor of `opened`',
        source: this.hostElement,
      });
    }

    const children = Array.from(this.hostElement.children).filter(
      (x) => !x.hasAttribute('slot')
    );
    if (children.length === 0) {
      // If not children found to be used as trigger, warn
      statusNote({
        tag: 'warning',
        message: 'An element is required, if using text, wrap it in a `<span>`',
        type: 'warn',
        source: this.hostElement,
      });
      return;
    }
    this.triggerEl = children[0] as HTMLElement;
    this.triggerEl.addEventListener('blur', this.handleBlur, true);
    this.triggerEl.addEventListener('click', this.handleClick, true);
    this.triggerEl.addEventListener('focus', this.handleFocus, true);
    this.triggerEl.addEventListener('mouseover', this.handleMouseOver, true);
    this.triggerEl.addEventListener('mouseout', this.handleMouseOut, true);
    this.syncDescription();
    // `slotchange` does not fire when only the text of the slotted content
    // changes, so watch the host for text and child changes.
    this.contentObserver?.disconnect();
    if (typeof MutationObserver !== 'undefined') {
      this.contentObserver = new MutationObserver(this.syncDescription);
      this.contentObserver.observe(this.hostElement, {
        childList: true,
        characterData: true,
        subtree: true,
      });
    }
  }

  disconnectedCallback() {
    this.contentObserver?.disconnect();
    this.contentObserver = null;
    this.removeDescription();
    this.triggerEl.removeEventListener('blur', this.handleBlur, true);
    this.triggerEl.removeEventListener('click', this.handleClick, true);
    this.triggerEl.removeEventListener('focus', this.handleFocus, true);
    this.triggerEl.removeEventListener('mouseover', this.handleMouseOver, true);
    this.triggerEl.removeEventListener('mouseout', this.handleMouseOut, true);
  }

  @Listen('click', { target: 'document' })
  handleOutsideClick(event: MouseEvent) {
    if (isClickOutside(event, this.hostElement)) {
      this.hideTooltip();
    }
  }

  /**
   * @see https://floating-ui.com/docs/tutorial#arrow-middleware
   */
  update = async () => {
    if (!this.opened || this.disabled || this.triggerEl == null) {
      return;
    }

    // Position tooltip
    const { x, y, placement, middlewareData } = await computePosition(
      this.triggerEl,
      this.tooltipEl,
      {
        placement: this.placement,
        middleware: [
          offset(this.distance),
          ...(this.flip ? [flip()] : []),
          arrow({ element: this.arrowEl, padding: this.arrowPadding }),
          shift({ mainAxis: false }),
        ],
        platform: {
          ...platform,
          getOffsetParent: (element) =>
            platform.getOffsetParent(element, offsetParent),
        },
      }
    );
    Object.assign(this.tooltipEl.style, {
      left: `${x}px`,
      top: `${y}px`,
    });

    // Position arrow
    const { x: arrowX, y: arrowY } = middlewareData.arrow;
    const [side] = placement.split('-');
    const staticSide = {
      top: 'bottom',
      right: 'left',
      bottom: 'top',
      left: 'right',
    }[side];
    Object.assign(this.arrowEl.style, {
      left: arrowX != null ? `${arrowX}px` : '',
      top: arrowY != null ? `${arrowY}px` : '',
      right: '',
      bottom: '',
      [staticSide]: `${this.arrowOffset}px`,
    });
  };

  componentDidRender() {
    this.syncDescription();
    this.update();
  }

  /** Opens the tooltip. Fires `scale-before-show` first; if that event is prevented, the tooltip stays closed. */
  @Method()
  async showTooltip() {
    // A disabled tooltip renders nothing, so it cannot open
    if (this.opened || this.disabled) {
      return;
    }
    const scaleShow = this.tooltipBeforeShow.emit();
    if (scaleShow.defaultPrevented) {
      this.opened = false;
      return;
    }
    this.opened = true;
  }

  /** Closes the tooltip. Fires `scale-before-hide` first; if that event is prevented, the tooltip stays open. */
  @Method()
  async hideTooltip() {
    if (!this.opened) {
      return;
    }
    const tooltipBeforeHide = this.tooltipBeforeHide.emit();
    if (tooltipBeforeHide.defaultPrevented) {
      this.opened = true;
      return;
    }
    this.opened = false;
  }

  handleBlur = () => {
    if (this.hasTrigger('focus')) {
      this.hideTooltip();
    }
  };

  handleClick = () => {
    if (this.hasTrigger('click')) {
      this.opened && !this.hasTrigger('focus')
        ? this.hideTooltip()
        : this.showTooltip();
    }
  };

  handleFocus = () => {
    // The focusable element of a custom element trigger can change
    this.syncDescription();
    if (this.hasTrigger('focus')) {
      this.showTooltip();
    }
  };

  handleKeyDown = (event: KeyboardEvent) => {
    if (this.opened && event.key === 'Escape') {
      event.stopPropagation();
      this.hideTooltip();
    }
  };

  handleMouseOver = () => {
    if (this.hasTrigger('hover')) {
      this.showTooltip();
    }
  };

  handleMouseOut = () => {
    if (!this.mouseOverTooltip) {
      if (this.hasTrigger('hover')) {
        this.hideTooltip();
      }
    }
  };

  handleTooltipMouseOver = () => {
    this.mouseOverTooltip = true;
  };

  handleTooltipBlur = () => {
    this.mouseOverTooltip = false;
    this.handleMouseOut();
  };

  hasTrigger = (triggerType: string) => {
    const triggers = this.trigger.split(' ');
    return triggers.includes(triggerType);
  };

  /**
   * The text of the tooltip, from the `content` slot or the `content` prop.
   */
  getDescriptionText(): string {
    const slotted = Array.from(this.hostElement.children).filter(
      (x) => x.slot === 'content'
    );
    const text =
      slotted.length > 0
        ? slotted.map((x) => x.textContent).join(' ')
        : this.content;
    return (text || '').replace(/\s+/g, ' ').trim();
  }

  /**
   * The element that receives focus: the trigger, or the first focusable
   * element in the shadow root of a custom element trigger (e.g. the
   * `<button>` of `scale-button`).
   */
  getDescriptionTarget(): HTMLElement {
    const trigger = this.triggerEl;
    if (trigger.shadowRoot == null || trigger.tabIndex >= 0) {
      return trigger;
    }
    // Prefer the element that has focus right now
    const focused = trigger.shadowRoot.activeElement as HTMLElement | null;
    if (focused != null) {
      return focused;
    }
    const inner = trigger.shadowRoot.querySelector(
      [
        'button:not([disabled])',
        'a[href]',
        'input:not([type="hidden"]):not([disabled])',
        'select:not([disabled])',
        'textarea:not([disabled])',
        '[tabindex]:not([tabindex="-1"])',
      ].join(', ')
    ) as HTMLElement | null;
    return inner || trigger;
  }

  /**
   * `aria-describedby` cannot point from the trigger into the shadow root
   * of the tooltip. Set the tooltip text as `aria-description` on the
   * element that receives focus, so that screen readers announce it.
   * A description that the author set on that element is kept. The
   * `data-scale-tooltip-description` attribute marks a description that a
   * tooltip set, so that also server-rendered markup is recognized.
   */
  syncDescription = () => {
    if (this.triggerEl == null) {
      return;
    }
    const target = this.getDescriptionTarget();
    if (target !== this.describedEl) {
      this.removeDescription();
    }
    const current = target.getAttribute('aria-description');
    const isOwned = target.hasAttribute(DESCRIPTION_OWNER_ATTR);
    if (target.hasAttribute('aria-describedby')) {
      return;
    }
    if (target !== this.describedEl) {
      // A new target. Keep a description of the author. Take over a
      // description that a tooltip wrote before (server-rendered markup).
      if (current !== null && !isOwned) {
        return;
      }
      this.describedEl = target;
      this.describedValue = current;
    } else if (current !== null && current !== this.describedValue) {
      // The author changed the description after the tooltip wrote it
      target.removeAttribute(DESCRIPTION_OWNER_ATTR);
      this.describedEl = null;
      this.describedValue = null;
      return;
    }
    const text = this.disabled ? '' : this.getDescriptionText();
    if (text === '') {
      this.removeDescription();
      return;
    }
    if (current !== text) {
      target.setAttribute('aria-description', text);
    }
    if (!isOwned) {
      target.setAttribute(DESCRIPTION_OWNER_ATTR, '');
    }
    this.describedValue = text;
  };

  removeDescription() {
    const el = this.describedEl;
    if (el != null && el.hasAttribute(DESCRIPTION_OWNER_ATTR)) {
      // Only remove the description while it is still the one of this tooltip
      if (el.getAttribute('aria-description') === this.describedValue) {
        el.removeAttribute('aria-description');
      }
      el.removeAttribute(DESCRIPTION_OWNER_ATTR);
    }
    this.describedEl = null;
    this.describedValue = null;
  }

  render() {
    return (
      <Host onKeyDown={this.handleKeyDown}>
        {this.styles && <style>{this.styles}</style>}

        <span part="trigger" aria-describedby={this.componentId}>
          <slot></slot>
        </span>

        {!this.disabled && (
          <div
            part="tooltip"
            role="tooltip"
            aria-hidden={this.opened ? 'false' : 'true'}
            ref={(el) => (this.tooltipEl = el)}
            id={this.componentId}
            onMouseOver={this.handleTooltipMouseOver}
            onMouseLeave={this.handleTooltipBlur}
          >
            <slot name="content" onSlotchange={this.syncDescription}>
              {this.content}
            </slot>
            <div
              aria-hidden="true"
              part="arrow"
              ref={(el) => (this.arrowEl = el)}
            ></div>
          </div>
        )}
      </Host>
    );
  }
}
