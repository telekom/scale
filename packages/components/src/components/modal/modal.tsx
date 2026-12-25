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
  Watch,
} from '@stencil/core';
import classNames from 'classnames';
import { animateTo, KEYFRAMES } from '../../utils/animate';
import { isFocusable, isHidden, queryShadowRoot } from '../../utils/focus-trap';
import { emitEvent } from '../../utils/utils';

const supportsResizeObserver = 'ResizeObserver' in window;

type CloseEventTrigger = 'CLOSE_BUTTON' | 'ESCAPE_KEY' | 'BACKDROP';

export interface BeforeCloseEventDetail {
  trigger: CloseEventTrigger;
}

/*
  TODO
  ====
  - [ ] put animations in tokens
 */

/**
 * Modal is a dialog window over the page. The user must react to it before going back to the page.
 * Use it for short tasks or decisions, for example to confirm a delete action.
 * Set `opened` to open and close it. The modal traps the keyboard focus while it is open.
 * The user can close it with the close button, the Escape key or a click on the backdrop; listen to `scale-before-close` to stop this.
 * The modal does not move the focus back to the opener on close. Do it in your `scale-close` handler.
 *
 * @slot - The content of the modal body.
 * @slot action - Action buttons in the footer, for example `scale-button` elements. Put the main action last.
 * @slot close-icon - The icon of the close button. Default: `scale-icon-action-circle-close`.
 * @part base - The outer container (backdrop and window). It also gets the part name `open` when open.
 * @part backdrop - The backdrop behind the window. A click on it closes the modal.
 * @part window - The dialog window (`role="dialog"`). It also gets the part name `size-<size>`.
 * @part header - The header with heading and close button. It also gets the part name `has-scroll` when the body scrolls.
 * @part heading - The heading (`h2`).
 * @part close-button - The close button.
 * @part body-wrapper - The scrollable wrapper of the body. It also gets the part name `has-body` when the default slot has content.
 * @part body - The wrapper of the default slot. It also gets the part name `has-body` when the slot has content.
 * @part actions - The footer with the `action` slot. It also gets the part names `align-<align-actions>`, `has-actions` and `has-scroll`.
 */
@Component({
  tag: 'scale-modal',
  styleUrl: './modal.css',
  shadow: true,
})
export class Modal {
  @Element() hostElement: HTMLElement;
  /** Heading text of the modal. It is also the accessible name of the dialog. Always set it. */
  @Prop() heading: string;
  /** (optional) Maximum width of the window: `small` (6 columns), `default` (8 columns) or `large` (12 columns). */
  @Prop() size?: string = 'default';
  /** (optional) If `true`, the modal is open. Set it to open or close the modal. The modal sets it to `false` when the user closes it. */
  @Prop({ reflect: true, mutable: true }) opened?: boolean = false;
  /** (optional) Duration of the open and close animation, in milliseconds. */
  @Prop() duration?: number = 200;
  /** (optional) Accessible name (`aria-label`) of the close button. Translate it for your language. */
  @Prop() closeButtonLabel?: string = 'Close';
  /** (optional) Tooltip text (`title`) of the close button. Translate it for your language. */
  @Prop() closeButtonTitle?: string = 'Close';
  /** (optional) If `true`, the modal has no close button. Then give the user another way to close it, for example a button in the `action` slot. */
  @Prop() omitCloseButton?: boolean = false;
  /** (optional) Alignment of the buttons in the `action` slot: `right` or `left`. */
  @Prop() alignActions?: 'right' | 'left' = 'right';
  /** (optional) Injected CSS styles */
  @Prop() styles?: string;
  /** (optional) If `true`, the modal sets `overflow: hidden` on `document.body` while it is open, so the page does not scroll. The modal restores the old value when it closes. */
  @Prop() allowInjectingStyleToBody: boolean = false;

  /** What actually triggers opening/closing the modal */
  @State() isOpen: boolean = this.opened || false;
  /** Check wheter there are actions slots, style accordingly */
  @State() hasActionsSlot: boolean = false;
  /** Check wheter there's content in the body, style accordingly */
  @State() hasBody: boolean = false;
  /** Useful for toggling scroll-specific styles */
  @State() hasScroll: boolean = false;
  /** store document body original overflow style if applicable, this is useful when modal opens and inject overflow style to body */
  @State() bodyOverflowValue: string = '';

  /** Fires when the modal is open and the open animation is complete. `detail` is empty. */
  @Event({ eventName: 'scale-open' }) scaleOpen: EventEmitter<void>;

  /** Fires when the user tries to close the modal. `detail.trigger` is `CLOSE_BUTTON`, `ESCAPE_KEY` or `BACKDROP`. Call `event.preventDefault()` to keep the modal open. It does not fire when you set `opened` to `false`. */
  @Event({ eventName: 'scale-before-close' })
  scaleBeforeClose: EventEmitter<BeforeCloseEventDetail>;

  /** Fires when the modal is closed and the close animation is complete. `detail` is empty. */
  @Event({ eventName: 'scale-close' }) scaleClose: EventEmitter<void>;

  private closeButton: HTMLButtonElement | HTMLScaleButtonElement;
  private modalContainer: HTMLElement;
  private modalWindow: HTMLElement;
  private modalBody: HTMLElement;
  private focusableElements: HTMLElement[] = [];
  /** The element that had focus before the modal opened */
  private previouslyFocused: HTMLElement | null = null;
  /** The running fade-out, so that a reopen can cancel it */
  private closeAnimation: Animation | null = null;
  // @ts-ignore
  private resizeObserver: ResizeObserver;

  handleKeypress = (event: KeyboardEvent) => {
    if (!this.isOpen) {
      return;
    }
    if (event.key === 'Escape') {
      this.emitBeforeClose('ESCAPE_KEY');
    }
  };

  disconnectedCallback() {
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
    }
    this.hostElement.removeEventListener('keydown', this.handleKeypress);
    if (this.isOpen && this.allowInjectingStyleToBody) {
      // do not leave the page locked when an opened modal is removed
      document.body.style.setProperty('overflow', this.bodyOverflowValue);
    }
  }

  /**
   * Set `hasActionsSlot` and `hasBody`.
   */
  componentWillRender() {
    const actionSlots = this.hostElement.querySelectorAll('[slot="action"]');
    const bodySlot = Array.from(
      this.hostElement.shadowRoot.querySelectorAll('slot')
    ).find((x) => !x.name);

    this.hasActionsSlot = actionSlots.length > 0;
    if (bodySlot != null) {
      this.hasBody = bodySlot.assignedElements().length > 0;
    }
  }

  emitBeforeClose(trigger: CloseEventTrigger) {
    const emittedEvent = emitEvent(this, 'scale-before-close', { trigger });
    const prevented = emittedEvent?.defaultPrevented;
    if (!prevented) {
      this.opened = false;
    }
  }

  componentDidLoad() {
    // Query all focusable elements and store them in `focusableElements`.
    // Needed for the "focus trap" functionality.
    this.focusableElements = queryShadowRoot(
      this.hostElement.shadowRoot,
      (el) => isHidden(el) || el.matches('[data-focus-trap-edge]'),
      isFocusable
    );
    // Set `hasScroll` state dynamically on resize.
    if (supportsResizeObserver) {
      // @ts-ignore
      this.resizeObserver = new ResizeObserver(() => {
        this.setHasScroll();
      });
      this.resizeObserver.observe(this.modalBody as Element);
    }
    this.setHasScroll();
    // `@Watch('opened')` does not fire for the initial value, so a modal
    // that is already `opened` when it loads runs the open logic here
    // (focus, Escape key handler, body overflow style, `scale-open`).
    if (this.opened) {
      this.openedChanged(true);
    }
  }

  setHasScroll() {
    const container = this.modalBody;
    this.hasScroll = container.scrollHeight > container.clientHeight;
  }

  getFirstFocusableElement(): HTMLElement | null {
    return this.focusableElements[0];
  }

  getLastFocusableElement(): HTMLElement | null {
    return this.focusableElements[this.focusableElements.length - 1];
  }

  handleTopFocus = () => {
    this.attemptFocus(this.getLastFocusableElement());
  };

  handleBottomFocus = () => {
    this.attemptFocus(this.getFirstFocusableElement());
  };

  attemptFocus(element: HTMLElement | null) {
    if (element == null) {
      this.closeButton.focus();
      return;
    }
    element.focus();
  }

  @Watch('opened')
  openedChanged(newValue) {
    if (newValue === true) {
      this.open();
      if (this.allowInjectingStyleToBody) {
        this.bodyOverflowValue = document.body.style.overflow;
        // The following style will disable body from scrolling when modal is open
        document.body.style.setProperty('overflow', 'hidden');
      }
    } else {
      this.close();
      if (this.allowInjectingStyleToBody) {
        // remove injected overflow style or set it to original value
        document.body.style.setProperty('overflow', this.bodyOverflowValue);
      }
    }
  }

  /**
   * The focused element, also inside shadow roots (e.g. the `<button>`
   * of `scale-button`).
   */
  getDeepActiveElement(): HTMLElement | null {
    let active = document.activeElement as HTMLElement | null;
    while (active?.shadowRoot?.activeElement != null) {
      active = active.shadowRoot.activeElement as HTMLElement;
    }
    return active;
  }

  /** True if `node` is the modal or is in it, also across shadow roots */
  isInModal(node: Node | null): boolean {
    while (node != null) {
      if (node === this.hostElement) {
        return true;
      }
      // Follow the slot first: content forwarded through the slot of a
      // wrapper component is in the modal, but not in its DOM parents
      node =
        (node as Element).assignedSlot ||
        node.parentNode ||
        (node as ShadowRoot).host ||
        null;
    }
    return false;
  }

  /** Remember the focused element (the opener) to restore focus on close */
  saveFocus() {
    const active = this.getDeepActiveElement();
    if (active == null || active === document.body || this.isInModal(active)) {
      return;
    }
    this.previouslyFocused = active;
  }

  /**
   * Move focus back to the opener. Only do this when focus is still in the
   * modal (or was lost to the body), so that focus moved somewhere else
   * on purpose is not taken away.
   */
  restoreFocus() {
    const target = this.previouslyFocused;
    this.previouslyFocused = null;
    if (target == null || !target.isConnected) {
      return;
    }
    const active = this.getDeepActiveElement();
    if (active == null || active === document.body || this.isInModal(active)) {
      target.focus();
    }
  }

  open() {
    // A fade-out that is still running must not close the modal again
    if (this.closeAnimation != null) {
      this.closeAnimation.cancel();
      this.closeAnimation = null;
    }
    this.saveFocus();
    this.isOpen = true;
    try {
      animateTo(this.modalWindow, KEYFRAMES.fadeInTop, {
        duration: this.duration,
        delay: this.duration * 0.5,
      });
      const anim = animateTo(this.modalContainer, KEYFRAMES.fadeIn, {
        duration: this.duration,
      });
      anim.addEventListener('finish', () => {
        this.attemptFocus(this.getFirstFocusableElement());
        emitEvent(this, 'scale-open');
      });
      this.hostElement.addEventListener('keydown', this.handleKeypress);
    } catch (err) {
      emitEvent(this, 'scale-open');
    }
  }

  close() {
    try {
      const anim = animateTo(this.modalContainer, KEYFRAMES.fadeOut, {
        duration: this.duration,
      });
      this.closeAnimation = anim;
      anim.addEventListener('finish', () => {
        if (this.closeAnimation !== anim) {
          // the modal was opened again during the fade-out
          return;
        }
        this.closeAnimation = null;
        this.isOpen = false;
        this.restoreFocus();
        emitEvent(this, 'scale-close');
      });
      this.hostElement.removeEventListener('keydown', this.handleKeypress);
    } catch (err) {
      this.isOpen = false;
      this.restoreFocus();
      emitEvent(this, 'scale-close');
    }
  }

  render() {
    return (
      <Host>
        {this.styles && <style>{this.styles}</style>}
        <div
          ref={(el) => (this.modalContainer = el)}
          class={this.getCssClassMap()}
          part={classNames('base', this.isOpen && 'open')}
        >
          <div
            class="modal__backdrop"
            part="backdrop"
            onClick={() => this.emitBeforeClose('BACKDROP')}
          ></div>
          <div
            data-focus-trap-edge
            onFocus={this.handleTopFocus}
            tabindex="0"
          ></div>
          <div
            class="modal__window"
            part={classNames('window', this.size && `size-${this.size}`)}
            ref={(el) => (this.modalWindow = el)}
            role="dialog"
            aria-modal="true"
            aria-label={this.heading}
          >
            <div
              class="modal__header"
              part={classNames('header', this.hasScroll && 'has-scroll')}
            >
              <h2 class="modal__heading" part="heading">
                {this.heading}
              </h2>
              {!this.omitCloseButton && (
                <button
                  ref={(el) => (this.closeButton = el)}
                  class="modal__close-button"
                  part="close-button"
                  onClick={() => this.emitBeforeClose('CLOSE_BUTTON')}
                  aria-label={this.closeButtonLabel}
                  title={this.closeButtonTitle}
                >
                  <slot name="close-icon">
                    <scale-icon-action-circle-close decorative />
                  </slot>
                </button>
              )}
            </div>
            <div
              ref={(el) => (this.modalBody = el)}
              class="modal__body-wrapper"
              part={classNames('body-wrapper', this.hasBody && 'has-body')}
            >
              <div
                class="modal__body"
                part={classNames('body', this.hasBody && 'has-body')}
              >
                <slot></slot>
              </div>
            </div>
            <div
              class="modal__actions"
              part={classNames(
                'actions',
                `align-${this.alignActions}`,
                this.hasActionsSlot && 'has-actions',
                this.hasScroll && 'has-scroll'
              )}
            >
              <slot name="action"></slot>
            </div>
          </div>
          <div
            data-focus-trap-edge
            onFocus={this.handleBottomFocus}
            tabindex="0"
          ></div>
        </div>
      </Host>
    );
  }

  getCssClassMap() {
    return classNames(
      'modal',
      this.isOpen && 'modal--is-open',
      this.hasActionsSlot && 'modal--has-actions',
      `modal--align-actions-${this.alignActions}`,
      this.hasScroll && 'modal--has-scroll',
      this.hasBody && 'modal--has-body',
      this.size && `modal--size-${this.size}`
    );
  }
}
