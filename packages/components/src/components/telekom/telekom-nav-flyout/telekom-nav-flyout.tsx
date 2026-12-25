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
  h,
  Host,
  Listen,
  Method,
  Prop,
  State,
  Watch,
} from '@stencil/core';
import { HTMLStencilElement } from '@stencil/core/internal';
import cx from 'classnames';
import { animationsFinished, emitEvent } from '../../../utils/utils';

/*
TODO add something like this with a better-named prop defaulting to false

if (this.allowInjectingStyleToBody) {
  this.bodyOverflowValue = document.body.style.overflow;
  // The following style will disable body from scrolling when modal is open
  document.body.style.setProperty('overflow', 'hidden');
}
*/

/**
 * A flyout panel that opens below the header when the user activates a trigger element.
 * Put it in a `scale-telekom-nav-item` directly after the trigger (`a` or `button`), or set `trigger-selector`.
 * Put a `scale-telekom-mega-menu`, a `scale-telekom-profile-menu` content or a `scale-telekom-mobile-flyout-canvas` (with `variant="mobile"`) inside it.
 * The component sets `aria-haspopup` and `aria-expanded` on the trigger. It closes on Escape (and moves focus back to the trigger), on a click outside, on a click on the backdrop and on the `scale-close-nav-flyout` event.
 *
 * @slot - The flyout content.
 * @part base - The flyout panel.
 * @part backdrop - The backdrop behind the panel. Not shown for `variant="mobile"`.
 * @part expanded - Set on `base` and `backdrop` while the flyout is open.
 * @part in - Set on `base` and `backdrop` during the open animation.
 * @part out - Set on `base` and `backdrop` during the close animation.
 * @part variant-mobile - Set on `base` and `backdrop` when `variant` is `mobile`.
 * @part variant-null - Set on `base` and `backdrop` when `variant` is not set.
 */
@Component({
  tag: 'scale-telekom-nav-flyout',
  styleUrl: 'telekom-nav-flyout.css',
  shadow: true,
})
export class TelekomNavItem {
  @Element() hostElement: HTMLStencilElement;

  /** (optional) Set to `true` to open the flyout. The component changes it when the user opens or closes the flyout. */
  @Prop({ reflect: true, mutable: true }) expanded?: boolean = false;
  /** (optional) CSS selector of the trigger element, queried in the document. Use it when the trigger is not the previous sibling of the flyout. */
  @Prop() triggerSelector?: string;
  /** (optional) Set to `mobile` for the mobile menu: the flyout covers the full viewport height (`100vh`), starts at the top and has no backdrop. Use it with `scale-telekom-mobile-flyout-canvas`. */
  @Prop() variant?: null | 'mobile' = null;
  /** (optional) Set to `true` to open the flyout when the pointer moves over the trigger, and to close it when the pointer leaves. Enter and Space also open it. Use it for main navigation items with a mega menu. */
  @Prop() hover?: boolean = false;

  @State() isExpanded: boolean = this.expanded;
  @State() animationState: 'in' | 'out' | undefined;

  /** Fires after the open or close animation ends. `detail`: `{ expanded }`, `true` when the flyout is open. It bubbles; the parent `scale-telekom-nav-list` uses it to close other flyouts. */
  @Event({ eventName: 'scale-expanded', bubbles: true }) scaleExpanded;

  private hostParentElement: HTMLElement;
  private suppressKeyboardTriggerClick = false;

  @Listen('keydown', { target: 'window' })
  handleWindowKeydown(event) {
    if (!this.isExpanded) {
      return;
    }
    if (event.key === 'Escape') {
      this.expanded = false;
      try {
        this.triggerElement.focus();
      } catch (err) {}
    }
  }

  @Listen('scale-close-nav-flyout')
  handleScaleCloseNavFlyout() {
    this.expanded = false;
  }

  @Listen('click', { target: 'document' })
  handleDocumentClick(event) {
    if (!this.isExpanded) {
      return;
    }
    const { target } = event;
    const isNotTrigger = () =>
      target !== this.triggerElement && !this.triggerElement.contains(target);
    const isNotWithin = () => !this.hostElement.contains(target);
    if (isNotTrigger() && isNotWithin()) {
      this.expanded = false;
    }
  }

  @Watch('expanded')
  expandedChanged(newValue: boolean) {
    newValue ? this.show() : this.hide();
  }

  componentWillLoad() {
    // In the custom elements build the field initializer runs before the
    // `expanded` attribute is applied, so sync the state here.
    this.isExpanded = this.expanded;
  }

  connectedCallback() {
    this.hostParentElement = this.hostElement.parentElement;
    if (this.triggerElement == null) {
      return;
    }
    this.triggerElement.setAttribute('aria-haspopup', 'true');
    this.triggerElement.setAttribute('aria-expanded', String(this.expanded));
    if (this.hover) {
      this.triggerElement.addEventListener('mouseenter', this.handlePointerIn);
      this.triggerElement.addEventListener(
        'keydown',
        this.handleSpaceOrEnterForHover
      );
      this.triggerElement.addEventListener(
        'click',
        this.handleHoverTriggerClick
      );
    } else {
      this.triggerElement.addEventListener('click', this.handleTriggerClick);
    }
  }

  disconnectedCallback() {
    this.triggerElement.removeEventListener('click', this.handleTriggerClick);
    this.triggerElement.removeEventListener(
      'click',
      this.handleHoverTriggerClick
    );
    this.triggerElement.removeEventListener('mouseenter', this.handlePointerIn);
    this.triggerElement.removeEventListener(
      'keydown',
      this.handleSpaceOrEnterForHover
    );
  }

  handleSpaceOrEnterForHover = (event: KeyboardEvent) => {
    if (this.isExpanded) {
      return;
    }
    if (event.key === 'Enter' || event.key === ' ') {
      this.suppressKeyboardTriggerClick = true;
      event.preventDefault();
      this.expanded = true;
    }
  };
  handleHoverTriggerClick = (event: MouseEvent) => {
    if (!this.suppressKeyboardTriggerClick) {
      return;
    }

    this.suppressKeyboardTriggerClick = false;

    if (event.detail === 0) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  };
  handleTriggerClick = (event: MouseEvent) => {
    if (event.ctrlKey) {
      return;
    }
    event.preventDefault();
    event.stopImmediatePropagation();
    this.expanded = !this.expanded;
    this.hostParentElement.removeEventListener(
      'mouseleave',
      this.handlePointerOut
    );
  };

  handlePointerIn = () => {
    if (this.isExpanded) {
      return;
    }
    this.expanded = true;
    this.hostElement.parentElement.addEventListener(
      'mouseleave',
      this.handlePointerOut
    );
    if (this.hostElement.querySelector('scale-telekom-mega-menu') !== null) {
      this.hostElement
        .querySelector('scale-telekom-mega-menu')
        .addEventListener('mouseleave', this.handlePointerOut);
    }
  };

  handlePointerOut = () => {
    this.expanded = false;
    this.hostElement.removeEventListener('mouseleave', this.handlePointerOut);
    if (this.hostElement.querySelector('scale-telekom-mega-menu') !== null) {
      this.hostElement
        .querySelector('scale-telekom-mega-menu')
        .addEventListener('mouseleave', this.handlePointerOut);
    }
  };

  /** Opens the flyout with the open animation. Prefer setting `expanded` to `true`. */
  @Method()
  async show() {
    this.suppressKeyboardTriggerClick = false;
    this.isExpanded = true;
    this.animationState = 'in';
    requestAnimationFrame(async () => {
      await animationsFinished(this.hostElement.shadowRoot);
      this.animationState = undefined;
      this.triggerElement.setAttribute('aria-expanded', 'true');
      emitEvent(this, 'scale-expanded', { expanded: true });
    });
  }

  /** Closes the flyout with the close animation. Prefer setting `expanded` to `false`. */
  @Method()
  async hide() {
    this.animationState = 'out';
    requestAnimationFrame(async () => {
      await animationsFinished(this.hostElement.shadowRoot);
      this.animationState = undefined;
      this.isExpanded = false;
      this.triggerElement.setAttribute('aria-expanded', 'false');
      emitEvent(this, 'scale-expanded', { expanded: false });
    });
  }

  /**
   * Get the trigger element "on demand".
   * Either query by `trigger-selector` or
   * get the previous sibling.
   */
  get triggerElement(): HTMLElement {
    if (this.triggerSelector) {
      return this.hostElement.ownerDocument.querySelector(
        this.triggerSelector
      ) as HTMLElement;
    }
    return this.hostElement.previousElementSibling as HTMLElement;
  }

  render() {
    return (
      <Host>
        <div
          part={cx('base', this.animationState, `variant-${this.variant}`, {
            expanded: this.isExpanded,
          })}
        >
          <slot></slot>
        </div>
        <div
          part={cx('backdrop', this.animationState, `variant-${this.variant}`, {
            expanded: this.isExpanded,
          })}
          onClick={() => (this.expanded = false)}
        ></div>
      </Host>
    );
  }
}
