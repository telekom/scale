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
import statusNote from '../../utils/status-note';
import { emitEvent, generateUniqueId } from '../../utils/utils';

export interface InputChangeEventDetail {
  value: string | number | boolean | undefined | null;
}

/**
 * A multi-line text input with a floating label, helper text and an optional character counter.
 * Use it for long text, for example comments or messages. For one line, use `scale-text-field`.
 * The component has no shadow DOM.
 */
@Component({
  tag: 'scale-textarea',
  styleUrl: './textarea.css',
  shadow: false,
})
export class Textarea {
  @Element() hostElement: HTMLElement;

  /** (optional) Name of the native textarea. The form sends the value with this name. */
  @Prop() name?: string = '';
  /** (optional) Visible label text. The label floats above the text when the textarea has focus or a value. */
  @Prop() label: string = '';
  /** (optional) If `true`, the label is hidden visually. Screen readers still read it. */
  @Prop() hideLabelVisually?: boolean;
  /** (optional) Visible number of text lines (`rows`). */
  @Prop() rows?: number;
  /** (optional) Visible width in characters (`cols`). */
  @Prop() cols?: number;
  /** (optional) Text that shows below the textarea. Use it for help or for the error message when `invalid` is true. */
  @Prop() helperText?: string = '';
  /** @deprecated - use `invalid` in place of `status`. The value `error` shows the invalid state. */
  @Prop() status?: string = '';
  /** (optional) If `true`, the textarea shows the invalid (error) state and sets `aria-invalid`. The helper text uses the `danger` variant. */
  @Prop() invalid?: boolean = false;
  /** (optional) Variant of the helper text when `invalid` is not set. Allowed values: `informational` (default), `warning`, `danger`, `success`. */
  @Prop() variant?: 'informational' | 'warning' | 'danger' | 'success' =
    'informational';
  /** (optional) Maximum number of characters (`maxlength`). The counter shows it. */
  @Prop() maxLength?: number;
  /** (optional) Minimum number of characters (`minlength`) for form validation. */
  @Prop() minLength?: number;
  /** (optional) Placeholder text. */
  @Prop() placeholder?: string = '';
  /** (optional) If `true`, the user can not focus or change the textarea. */
  @Prop() disabled?: boolean;
  /** (optional) If `true`, the user can focus and copy the text, but can not change it. */
  @Prop() readonly?: boolean;
  /** (optional) If `true`, the textarea is required for form validation. */
  @Prop() required?: boolean;
  /** (optional) If `true`, a counter below the textarea shows the number of characters and `maxLength`. */
  @Prop() counter?: boolean;
  /** (optional) CSS `resize` of the textarea. Allowed values: `unset`, `none`, `vertical`, `horizontal`. */
  @Prop() resize?: 'unset' | 'none' | 'vertical' | 'horizontal';
  /** (optional) Value of the textarea. It changes when the user types. */
  @Prop({ mutable: true }) value?: string | number | null = '';
  /** (optional) `id` of the native textarea. If not set, the component makes a unique id. */
  @Prop() inputId?: string;
  /** (optional) If `true`, the textarea has a transparent background. */
  @Prop() transparent?: boolean;
  /** (optional) If `true`, the textarea gets focus when the page loads (`autofocus`). */
  @Prop() inputAutofocus?: boolean;
  /** (optional) Injected CSS styles */
  @Prop() styles?: string;
  /** (optional) id or space separated list of ids of elements that provide or link to additional related information. */
  @Prop() ariaDetailsId?: string;

  /** (optional) data-qa attribute for e2e testing */
  @Prop() dataQa?: string;

  /** Emitted on each input (each typed character). `detail` is the native input event. */
  @Event({ eventName: 'scale-input' }) scaleInput!: EventEmitter<KeyboardEvent>;
  /** Emitted on each input and on the native `change` event. `detail`: `{ value }` (the value as a string). */
  @Event({ eventName: 'scale-change' })
  scaleChange!: EventEmitter<InputChangeEventDetail>;
  /** Emitted when the input has focus. */
  @Event({ eventName: 'scale-focus' }) scaleFocus!: EventEmitter<void>;
  /** Emitted when the input loses focus. */
  @Event({ eventName: 'scale-blur' }) scaleBlur!: EventEmitter<void>;
  /** Emitted on keydown in the textarea. `detail` is the `KeyboardEvent`. */
  @Event({ eventName: 'scale-keydown' })
  scaleKeydown!: EventEmitter<KeyboardEvent>;

  /** Whether the input element has focus */
  @State() hasFocus: boolean = false;

  private focusableElement: HTMLElement;
  private readonly internalId = generateUniqueId();

  componentWillLoad() {
    if (this.inputId == null) {
      this.inputId = 'input-textarea-' + this.internalId;
    }
  }

  componentDidRender() {
    if (this.status !== '') {
      statusNote({
        tag: 'deprecated',
        message:
          'Property "status" is deprecated. Please use the "invalid" property!',
        type: 'warn',
        source: this.hostElement,
      });
    }
  }
  // We're not watching `value` like we used to
  // because we get unwanted `scaleChange` events
  // because how we keep this.value up-to-date for type="select"
  // `this.value = selectedValue`
  emitChange() {
    emitEvent(this, 'scale-change', {
      value: this.value == null ? this.value : this.value.toString(),
    });
  }

  handleInput = (event: Event) => {
    const target = event.target as HTMLInputElement | null;
    if (target) {
      this.value = target.value || '';
      this.emitChange();
    }
    emitEvent(this, 'scale-input', event as KeyboardEvent);
  };

  handleChange = (event: Event) => {
    const target = event.target as HTMLInputElement | null;
    if (target) {
      this.value = target.value || '';
      this.emitChange();
    }
  };

  handleFocus = () => {
    emitEvent(this, 'scale-focus');
    this.hasFocus = true;
  };

  handleBlur = () => {
    emitEvent(this, 'scale-blur');
    this.hasFocus = false;
  };

  handleKeyDown = (event: KeyboardEvent) => {
    emitEvent(this, 'scale-keydown', event);
  };

  render() {
    const ariaInvalidAttr =
      this.status === 'error' || this.invalid ? { 'aria-invalid': 'true' } : {};
    const helperTextId = `helper-message-${this.internalId}`;
    const describedBy = this.helperText ? helperTextId : this.ariaDetailsId;
    const ariaDescribedByAttr = { 'aria-describedby': describedBy };
    const readonlyAttr = this.readonly ? { readonly: 'readonly' } : {};

    return (
      <Host>
        <div class={this.getCssClassMap()}>
          <div
            class="textarea__wrapper"
            onClick={() => this.focusableElement.focus()}
            style={
              !!this.resize &&
              this.resize === 'horizontal' && { width: 'max-content' }
            }
          >
            {/* Accessibility: label should be always *before* the actual input */}
            <label class="textarea__label" htmlFor={this.inputId}>
              {this.label}
            </label>
            <textarea
              class="textarea__control"
              style={!!this.resize && { resize: this.resize }}
              value={this.value}
              {...(!!this.name ? { name: this.name } : {})}
              {...(!!this.inputAutofocus ? { autofocus: 'true' } : {})}
              required={this.required}
              minLength={this.minLength}
              maxLength={this.maxLength}
              id={this.inputId}
              onInput={this.handleInput}
              onChange={this.handleChange}
              onFocus={this.handleFocus}
              onBlur={this.handleBlur}
              onKeyDown={this.handleKeyDown}
              {...(!!this.placeholder ? { placeholder: this.placeholder } : {})}
              disabled={this.disabled}
              {...readonlyAttr}
              {...(!!this.rows ? { rows: this.rows } : {})}
              {...(!!this.cols ? { cols: this.cols } : {})}
              {...ariaInvalidAttr}
              {...(this.helperText || this.ariaDetailsId
                ? ariaDescribedByAttr
                : {})}
              aria-details={this.ariaDetailsId}
              {...(this.dataQa ? { 'data-qa': this.dataQa } : {})}
              ref={(el) => (this.focusableElement = el)}
            />
          </div>
          {(!!this.helperText || !!this.counter) && (
            <div
              class="textarea__meta"
              id={helperTextId}
              aria-live="polite"
              aria-relevant="additions removals"
            >
              {!!this.helperText && (
                <scale-helper-text
                  helperText={this.helperText}
                  variant={this.invalid ? 'danger' : this.variant}
                ></scale-helper-text>
              )}
              {this.counter && (
                <div class="textarea__counter">
                  {!!this.value ? String(this.value).length : 0} /{' '}
                  {this.maxLength}
                </div>
              )}
            </div>
          )}
        </div>
      </Host>
    );
  }

  getCssClassMap() {
    return classNames(
      'textarea',
      this.hideLabelVisually && 'textarea--hide-label',
      this.hasFocus && 'textarea--has-focus',
      this.resize && `textarea--resize-${this.resize}`,
      this.disabled && `textarea--disabled`,
      this.transparent && 'textarea--transparent',
      this.status && `textarea--status-${this.status}`,
      this.invalid && `textarea--status-error`,
      this.variant && `textarea--variant-${this.variant}`,
      this.readonly && `textarea--readonly`,
      this.value != null && this.value !== '' && 'animated'
    );
  }
}
