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
 * A single-line text input with a floating label, helper text and an optional character counter.
 * Use it for short text, email, password, numbers and other native input types (see `type`).
 * For multi-line text, use `scale-textarea`. The component has no shadow DOM.
 */
@Component({
  tag: 'scale-text-field',
  styleUrl: './text-field.css',
  shadow: false,
})
export class TextField {
  @Element() hostElement: HTMLElement;
  /** (optional) Type of the native input. Allowed values: `text` (default), `email`, `hidden`, `number`, `password`, `tel`, `date`, `month`, `week`, `time`, `datetime-local`, `url`. */
  @Prop() type?:
    | 'email'
    | 'hidden'
    | 'number'
    | 'password'
    | 'tel'
    | 'text'
    | 'date'
    | 'month' // example yyyy-mm
    | 'week' // example yyyy-W##
    | 'time' // example hh:mm
    | 'datetime-local' // example yyyy-mm-ddThh:mm
    | 'url' = 'text';
  /** (optional) `inputmode` of the native input. It tells mobile devices which virtual keyboard to show. */
  @Prop() inputModeType?:
    | 'none'
    | 'text'
    | 'decimal'
    | 'numeric'
    | 'tel'
    | 'search'
    | 'email'
    | 'url' = 'text';
  /** (optional) Name of the native input. The form sends the value with this name. */
  @Prop() name?: string = '';
  /** Visible label text. The label floats above the value when the input has focus or a value. */
  @Prop() label: string = '';
  /** @deprecated - it has no effect. Use CSS overrides (for example `--height`) for a small version. */
  @Prop() size?: string;
  /** (optional) Text that shows below the input. Use it for help or for the error message when `invalid` is true. */
  @Prop() helperText?: string = '';
  /** @deprecated - use `invalid` in place of `status`. The value `error` shows the invalid state. */
  @Prop() status?: string = '';
  /** (optional) If `true`, the input shows the invalid (error) state and sets `aria-invalid`. The helper text uses the `danger` variant. */
  @Prop() invalid?: boolean = false;
  /** (optional) Variant of the border and helper text when `invalid` is not set. Allowed values: `informational` (default), `warning`, `danger`, `success`. */
  @Prop() variant?: 'informational' | 'warning' | 'danger' | 'success' =
    'informational';
  /** (optional) Maximum number of characters (`maxlength`). The counter shows it. */
  @Prop() maxLength?: number;
  /** (optional) Minimum number of characters (`minlength`) for form validation. */
  @Prop() minLength?: number;
  /** (optional) define the numeric maximum value of input types such as month, date, time */
  @Prop() max?: number;
  /** (optional) defines the numeric minimum value of input types such as month, date, time */
  @Prop() min?: number;
  /** (optional) Placeholder text. It does not show when `readonly` is true. */
  @Prop() placeholder?: string = '';
  /** (optional) If `true`, the user can not focus or change the input. */
  @Prop() disabled?: boolean;
  /** (optional) If `true`, the user can focus and copy the value, but can not change it. */
  @Prop() readonly?: boolean;
  /** (optional) If `true`, the input is required for form validation. */
  @Prop() required?: boolean;
  /** (optional) If `true`, a counter below the input shows the number of characters and `maxLength`. */
  @Prop() counter?: boolean;
  /** (optional) Value of the input. It changes when the user types. */
  @Prop({ mutable: true }) value?: string | number | null = '';
  /** (optional) `id` of the native input. If not set, the component makes a unique id. */
  @Prop() inputId?: string;
  /** (optional) If `true`, the input has a transparent background. */
  @Prop() transparent?: boolean;
  /** (optional) Interval between valid values (`step`). It is used only for the types `number`, `date`, `month`, `week`, `time` and `datetime-local`. */
  @Prop() step?: string = '1';
  /** (optional) `id` of a `<datalist>` with suggestions (`list` attribute). */
  @Prop() list?: string;
  /** (optional) If `true`, the input gets focus when the page loads (`autofocus`). */
  @Prop() inputAutofocus?: boolean;
  /** (optional) Value of the `autocomplete` attribute, for example `email` or `off`. */
  @Prop() inputAutocomplete?: string;
  /** (optional) id or space separated list of ids of elements that provide or link to additional related information. */
  @Prop() ariaDetailedId?: string;
  /** (optional) If `true`, the label is hidden visually. Screen readers still read it. */
  @Prop() hideLabelVisually?: boolean = false;
  /** (optional) Injected CSS styles */
  @Prop() styles?: string;
  /** (optional) If `true`, the input shows only the `value` property, not the user's typing. Use it for controlled components in React: update `value` in the `scale-input` or `scale-change` handler. */
  @Prop() experimentalControlled?: boolean = false;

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
  /** Emitted on keydown in the input. `detail` is the `KeyboardEvent`. */
  @Event({ eventName: 'scale-keydown' })
  scaleKeydown!: EventEmitter<KeyboardEvent>;

  /** Whether the input element has focus */
  @State() hasFocus: boolean = false;

  /** "forceUpdate" hack, set it to trigger and re-render */
  @State() forceUpdate: string;

  private readonly internalId = generateUniqueId();

  componentWillLoad() {
    if (this.inputId == null) {
      this.inputId = 'input-text-field-' + this.internalId;
    }
  }

  componentDidRender() {
    // When `experimentalControlled` is true,
    // make sure the <input> is always in sync with the value.
    const value = this.value == null ? '' : this.value.toString();
    const input = this.hostElement.querySelector('input');
    if (this.experimentalControlled && input.value.toString() !== value) {
      input.value = value;
    }
    if (this.status !== '') {
      statusNote({
        tag: 'deprecated',
        message:
          'Property "status" is deprecated. Please use the "invalid" property!',
        type: 'warn',
        source: this.hostElement,
      });
    }
    if (this.size) {
      statusNote({
        tag: 'deprecated',
        message:
          'Property "size" is deprecated. Please use css overwrites for a small version!',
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
    if (this.experimentalControlled) {
      this.hostElement.querySelector('input').value = String(this.value);
      this.forceUpdate = String(Date.now());
    }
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
    const ariaDescribedByAttr = {
      'aria-describedBy':
        (this.helperText && helperTextId) || this.ariaDetailedId,
    };
    const ariaDetailsAttr = { 'aria-details': this.ariaDetailedId };
    const numericTypes = [
      'number',
      'date',
      'month',
      'week',
      'time',
      'datetime-local',
    ];

    return (
      <Host>
        {this.styles && <style>{this.styles}</style>}
        <div class={this.getCssClassMap()}>
          {/* Accessibility: label should be always *before* the actual input */}
          <label
            id={`${this.inputId}-label`}
            class="text-field__label"
            htmlFor={this.inputId}
          >
            {this.label}
          </label>
          <input
            type={this.type}
            inputMode={this.inputModeType}
            class="text-field__control"
            aria-labelledby={`${this.inputId}-label`}
            value={this.value}
            {...(!!this.name ? { name: this.name } : {})}
            {...(!!this.inputAutofocus ? { autofocus: 'true' } : {})}
            required={this.required}
            minLength={this.minLength}
            maxLength={this.maxLength}
            min={this.min}
            max={this.max}
            id={this.inputId}
            list={this.list}
            onInput={this.handleInput}
            onChange={this.handleChange}
            onFocus={this.handleFocus}
            onBlur={this.handleBlur}
            onKeyDown={this.handleKeyDown}
            {...(!!this.placeholder && !this.readonly
              ? { placeholder: this.placeholder }
              : {})}
            disabled={this.disabled}
            readonly={this.readonly}
            autocomplete={this.inputAutocomplete}
            {...ariaInvalidAttr}
            {...(this.helperText || this.ariaDetailedId
              ? ariaDescribedByAttr
              : {})}
            {...(this.helperText && this.ariaDetailedId ? ariaDetailsAttr : {})}
            {...(numericTypes.includes(this.type) ? { step: this.step } : {})}
            {...(this.dataQa ? { 'data-qa': this.dataQa } : {})}
          />
          {(!!this.helperText || !!this.counter) && (
            <div
              class="text-field__meta"
              aria-live="polite"
              aria-relevant="additions removals"
            >
              {this.helperText && (
                <scale-helper-text
                  id={helperTextId}
                  helperText={this.helperText}
                  variant={this.invalid ? 'danger' : this.variant}
                ></scale-helper-text>
              )}
              {this.counter && (
                <div class="text-field__counter">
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
    // the numeric type as followings, eg input[type="date"], will print a placeholder in some browsers
    const numericTypes = ['date', 'month', 'week', 'time', 'datetime-local'];
    const animated =
      (this.value != null && this.value !== '') ||
      numericTypes.includes(this.type);

    return classNames(
      'text-field',
      this.type && `text-field--type-${this.type}`,
      this.hasFocus && 'text-field--has-focus',
      this.disabled && `text-field--disabled`,
      this.transparent && 'text-field--transparent',
      this.status && `text-field--status-${this.status}`,
      this.invalid && `text-field--variant-danger`,
      this.variant && `text-field--variant-${this.variant}`,
      this.helperText && `text-field--helper-text`,
      this.readonly && `text-field--readonly`,
      this.hideLabelVisually && `text-field--hide-label`,
      animated && 'animated'
    );
  }
}
