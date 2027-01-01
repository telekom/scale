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
  Prop,
  h,
  Host,
  Listen,
  Element,
  Method,
  Watch,
} from '@stencil/core';
import classNames from 'classnames';
import { hasShadowDom, ScaleIcon, isScaleIcon } from '../../utils/utils';

const DEFAULT_ICON_SIZE = 24;
const buttonIconSizeMap = {
  small: 16,
  large: 20,
};

/**
 * Button starts an action, for example "Save" or "Send".
 * If you set `href`, the button renders a link (`<a>`) with the look of a button.
 * The button works in a native `<form>`: it submits or resets the form like a native button.
 *
 * @slot - The label of the button. You can add a `scale-icon-*` element before or after the text. For an icon-only button, put only the icon in the slot and set `icon-only` and `inner-aria-label`.
 * @part base - The inner `<button>` or `<a>` element. It also gets the part names `variant-<variant>`, `icon-only`, `before` or `after` (icon position) and `disabled`, according to the props.
 */
@Component({
  tag: 'scale-button',
  styleUrl: 'button.css',
  shadow: true,
})
export class Button {
  @Element() hostElement: HTMLElement;

  /** (optional) Size of the button: `large` (default) or `small`. The button also sets the size of slotted `scale-icon-*` elements that have the default size (`small`: 16, `large`: 20). */
  @Prop() size?: 'small' | 'large' = 'large';
  /** (optional) Visual style of the button: `primary`, `secondary`, `secondary-white` or `ghost`. Use `primary` for the main action of the view (max. one per view) and `secondary` for other actions. Use `secondary-white` on dark or colored backgrounds. Use `ghost` for actions with low emphasis. */
  @Prop() variant?: string = 'primary';
  /** (optional) If `true`, the user can not use the button and click events are stopped. With `href`, the link loses its `href` and gets `aria-disabled="true"`. */
  @Prop() disabled?: boolean = false;
  /** (optional) The `type` of the inner `<button>`: `button`, `submit` or `reset`. Inside a form, a button without `type` submits the form (native behavior). Set `button` for buttons that must not submit. Has no effect when `href` is set. */
  @Prop() type?: 'reset' | 'submit' | 'button';
  /** (optional) The name of the button, submitted as a pair with the button's `value` as part of the form data */
  @Prop() name?: string;
  /** (optional) Defines the value associated with the button's `name` */
  @Prop() value?: string;
  /** (optional) Set to `true` when the button contains only an icon and no text. The button becomes square. Also set `inner-aria-label` to give the button an accessible name. */
  @Prop() iconOnly?: boolean = false;
  /** (optional) Position of the icon relative to the label: `before` or `after`. It sets the spacing. If the last child is a `scale-icon-*` element, the button sets `after` automatically. */
  @Prop({ reflect: true }) iconPosition: 'before' | 'after' = 'before';
  /** (optional) URL of a link. When set, the button renders an `<a>` element instead of a `<button>`. Use it for navigation that must look like a button. */
  @Prop() href?: string;
  /** (optional) The `target` of the link (for example `_blank`). Used only with `href`. With `_blank`, the link gets `rel="noopener noreferrer"`. */
  @Prop() target?: string = '_self';
  /** (optional) Injected CSS styles */
  @Prop() styles?: string;
  /** (optional) The `download` attribute of the link: the file name for the download. Used only with `href`. */
  @Prop() download?: string;
  /** (optional) The `tabindex` of the inner `<button>` or `<a>` element. Use `-1` to remove the button from the tab order. */
  @Prop() innerTabindex?: number;
  /** (optional) The `aria-label` of the inner `<button>` or `<a>` element. Required for icon-only buttons. */
  @Prop() innerAriaLabel?: string;

  private focusableElement: HTMLElement;
  private fallbackSubmitInputElement: HTMLInputElement;

  @Watch('disabled')
  onDisabledChange() {
    this.syncDisabledAttr();
  }

  /**
   * Prevent clicks from being emitted from the host
   * when the component is `disabled`.
   */
  @Listen('click', { capture: true })
  handleHostClick(event: Event) {
    if (this.disabled === true) {
      event.stopImmediatePropagation();
    }
  }

  /** Moves the keyboard focus to the inner `<button>` or `<a>` element. */
  @Method()
  async setFocus() {
    this.focusableElement.focus();
  }

  componentDidLoad() {
    this.setChildrenIconSize();
  }

  /**
   * Hack to make the button behave has expected when inside forms.
   * @see https://github.com/ionic-team/ionic-framework/blob/master/core/src/components/button/button.tsx#L155-L175
   */
  handleClick = (ev: Event) => {
    // No need to check for `disabled` because disabled buttons won't emit clicks
    if (hasShadowDom(this.hostElement)) {
      const parentForm = this.hostElement.closest('form');
      if (parentForm) {
        ev.preventDefault();

        const fakeButton = document.createElement('button');
        if (this.type) {
          fakeButton.type = this.type;
        }
        if (this.value) {
          fakeButton.value = this.value;
        }
        if (this.name) {
          fakeButton.name = this.name;
        }
        fakeButton.style.display = 'none';
        parentForm.appendChild(fakeButton);
        fakeButton.click();
        fakeButton.remove();
      }
    }
  };

  connectedCallback() {
    this.setIconPositionProp();
    this.appendEnterKeySubmitFallback();
    this.syncDisabledAttr();
  }

  disconnectedCallback() {
    this.cleanUpEnterKeySubmitFallback();
  }

  /**
   * In order for forms to be submitted with the Enter key
   * there has to be a `button` or an `input[type="submit"]` in the form.
   * Browsers do not take the <button> inside the Shadow DOM into account for this matter.
   * So we carefully append an `input[type="submit"]` to overcome this.
   *
   * @see https://stackoverflow.com/a/35235768
   * @see https://github.com/telekom/scale/issues/859
   */
  appendEnterKeySubmitFallback() {
    if (hasShadowDom(this.hostElement)) {
      const parentForm = this.hostElement.closest('form');
      if (parentForm == null) {
        return;
      }
      const hasSubmitInputAlready =
        parentForm.querySelector('input[type="submit"]') != null;
      if (hasSubmitInputAlready) {
        return;
      }
      this.fallbackSubmitInputElement = document.createElement('input');
      this.fallbackSubmitInputElement.type = 'submit';
      this.fallbackSubmitInputElement.hidden = true;
      this.fallbackSubmitInputElement.addEventListener(
        'click',
        this.handleFallbackSubmitClick
      );
      parentForm.appendChild(this.fallbackSubmitInputElement);
    }
  }

  /**
   * With the Enter key, browsers click the first submit button of the form,
   * and nothing happens when that button is disabled. The fallback stands in
   * for that button, so it must not submit when the button is disabled.
   */
  handleFallbackSubmitClick = (event: Event) => {
    const { form } = event.target as HTMLInputElement;
    const buttons = form.querySelectorAll<
      HTMLScaleButtonElement & HTMLButtonElement
    >('scale-button, button, input[type="submit"], input[type="image"]');
    const submitButton = Array.from(buttons).find(
      (button) =>
        button !== event.target &&
        // scale-button has no `form`, a native button can belong to another one
        (button.form === undefined || button.form === form) &&
        !button.href &&
        button.type !== 'button' &&
        button.type !== 'reset'
    );
    if (submitButton?.disabled || submitButton?.matches(':disabled')) {
      event.preventDefault();
    }
  };

  cleanUpEnterKeySubmitFallback() {
    if (this.fallbackSubmitInputElement != null) {
      try {
        this.fallbackSubmitInputElement.remove();
        this.fallbackSubmitInputElement = null;
      } catch (err) {}
    }
  }

  /**
   * Detect whether the last node is an element (not text).
   * If so, it's probably an icon, so we set `iconPosition` to `after`.
   */
  setIconPositionProp() {
    const nodes = Array.from(this.hostElement.childNodes).filter((node) => {
      // ignore empty text nodes, which are probably due to formatting
      return !(node.nodeType === 3 && node.nodeValue.trim() === '');
    });
    const lastNode = nodes.length > 1 ? nodes[nodes.length - 1] : null;
    if (!this.iconOnly && lastNode && isScaleIcon(lastNode)) {
      this.iconPosition = 'after';
    }
  }

  /**
   * Set any children icon's size according the button size.
   */
  setChildrenIconSize() {
    if (this.size != null && buttonIconSizeMap[this.size] != null) {
      const icons: ScaleIcon[] = Array.from(this.hostElement.childNodes).filter(
        isScaleIcon
      );
      icons.forEach((icon) => {
        if (icon.size === DEFAULT_ICON_SIZE) {
          icon.size = buttonIconSizeMap[this.size];
        }
      });
    }
  }

  render() {
    const basePart = classNames(
      'base',
      this.variant && `variant-${this.variant}`,
      this.iconOnly && 'icon-only',
      !this.iconOnly && this.iconPosition,
      this.disabled && 'disabled'
    );

    return (
      <Host>
        {this.styles && <style>{this.styles}</style>}

        {this.href ? (
          <a
            ref={(el) => (this.focusableElement = el)}
            class={this.getCssClassMap()}
            href={this.disabled ? null : this.href}
            download={this.download}
            target={this.target}
            rel={this.target === '_blank' ? 'noopener noreferrer' : undefined}
            part={basePart}
            tabIndex={this.innerTabindex}
            role="link"
            aria-disabled={this.disabled ? 'true' : null}
            aria-label={this.innerAriaLabel}
          >
            <slot />
          </a>
        ) : (
          <button
            ref={(el) => (this.focusableElement = el)}
            class={this.getCssClassMap()}
            onClick={this.handleClick}
            disabled={
              this.disabled ? true : undefined
            } /* Use undefined to properly remove the disabled attribute when false */
            type={this.type}
            part={basePart}
            tabIndex={this.innerTabindex}
            name={this.name}
            value={this.value}
            aria-label={this.innerAriaLabel}
          >
            <slot />
          </button>
        )}
      </Host>
    );
  }

  getCssClassMap() {
    return classNames(
      'button',
      this.size && `button--size-${this.size}`,
      this.variant && `button--variant-${this.variant}`,
      this.iconOnly && `button--icon-only`,
      !this.iconOnly &&
        this.iconPosition &&
        `button--icon-${this.iconPosition}`,
      this.disabled && `button--disabled`
    );
  }

  private syncDisabledAttr() {
    if (this.disabled) {
      this.hostElement.setAttribute('disabled', '');
    } else {
      this.hostElement.removeAttribute('disabled');
    }
  }
}
