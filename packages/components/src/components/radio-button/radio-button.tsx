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
} from '@stencil/core';
import classNames from 'classnames';
import statusNote from '../../utils/status-note';
import { emitEvent, generateUniqueId } from '../../utils/utils';

export interface InputChangeEventDetail {
  value: string | number | boolean | undefined | null;
}

/**
 * A radio button with a label. Use it when the user must select exactly one option from a small set.
 * Give all radio buttons of a set the same `name`. When the user checks one, the component unchecks
 * the other `scale-radio-button` elements with the same `name` on the page.
 * To group them with a common label, put them in a `scale-radio-button-group`.
 * The component has no shadow DOM.
 */
@Component({
  tag: 'scale-radio-button',
  styleUrl: './radio-button.css',
  shadow: false,
})
export class RadioButton {
  @Element() hostElement: HTMLElement;
  /** (optional) Name of the native input. Use the same name for all radio buttons of a set. */
  @Prop() name?: string = '';
  /** (optional) Visible label text. */
  @Prop() label: string = '';
  /** (optional) Text that shows below the radio button. Use it for help or for the error message when `invalid` is true. */
  @Prop() helperText?: string = '';
  /** @deprecated - use `invalid` in place of `status`. The value `error` shows the invalid state. */
  @Prop() status?: string = '';
  /** (optional) If `true`, the radio button shows the invalid (error) state and sets `aria-invalid`. */
  @Prop() invalid?: boolean = false;
  /** (optional) If `true`, the user can not select the radio button. */
  @Prop() disabled?: boolean;
  /** (optional) If `true`, the radio button is selected. It changes when the user selects it or another radio button with the same `name`. */
  @Prop({ reflect: true }) checked?: boolean = false;
  /** (optional) Value that the form sends when this radio button is selected. */
  @Prop({ mutable: true }) value?: string | number | null = '';
  /** (optional) `id` of the native input. If not set, the component makes a unique id. */
  @Prop() inputId?: string;
  /** (optional) Injected CSS styles */
  @Prop() styles?: string;
  /** (optional) id or space separated list of ids of elements that provide or link to additional related information. */
  @Prop() ariaDetailsId?: string;

  /** (optional) data-qa attribute for e2e testing */
  @Prop() dataQa?: string;

  /** Emitted when the user selects the radio button. `detail`: `{ value }` (the value as a string). */
  @Event({ eventName: 'scale-change' })
  scaleChange!: EventEmitter<InputChangeEventDetail>;

  private readonly internalId = generateUniqueId();

  componentWillLoad() {
    if (this.inputId == null) {
      this.inputId = 'input-' + this.internalId;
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

  handleCheckedChange = (event: any) => {
    if (!this.disabled) {
      this.checked = event.target.checked;
      // I don't think this is ever going to be `false` but well...
      if (this.checked) {
        this.uncheckSiblings();
      }
      emitEvent(this, 'scale-change', {
        value: this.value == null ? this.value : this.value.toString(),
      });
    }
  };
  // We manually set `checked` to false on sibling <scale-radio-button> elements,
  // otherwise they stayed `checked` after being clicked once, forever.
  uncheckSiblings() {
    this.getSiblingRadios().forEach((radio: HTMLScaleRadioButtonElement) => {
      radio.checked = false;
    });
  }

  getSiblingRadios(): HTMLElement[] {
    return Array.from(
      document.querySelectorAll(`scale-radio-button[name="${this.name}"]`)
    ).filter(
      (radio: HTMLScaleRadioButtonElement) => radio.inputId !== this.inputId
    ) as HTMLScaleRadioButtonElement[];
  }

  renderHelperIcon() {
    if (this.helperText && !this.invalid) {
      return (
        <scale-icon-alert-information size={11}></scale-icon-alert-information>
      );
    }
    if (this.invalid) {
      return <scale-icon-alert-error size={11}></scale-icon-alert-error>;
    }
  }

  render() {
    const ariaInvalidAttr =
      this.status === 'error' || this.invalid ? { 'aria-invalid': 'true' } : {};
    const helperTextId = `helper-message-${this.internalId}`;
    const describedBy = this.helperText ? helperTextId : this.ariaDetailsId;
    const ariaDescribedByAttr = { 'aria-describedBy': describedBy };

    return (
      <Host>
        <div class={this.getCssClassMap()}>
          <input
            type="radio"
            name={this.name}
            id={this.inputId}
            onChange={this.handleCheckedChange}
            value={this.value}
            checked={this.checked}
            disabled={this.disabled}
            {...ariaInvalidAttr}
            {...(this.helperText || this.ariaDetailsId
              ? ariaDescribedByAttr
              : {})}
            aria-details={this.ariaDetailsId}
            {...(this.dataQa ? { 'data-qa': this.dataQa } : {})}
          />
          <label htmlFor={this.inputId}>{this.label}</label>
          {!!this.helperText && (
            <div
              class="radio-button__meta"
              id={helperTextId}
              aria-live="polite"
              aria-relevant="additions removals"
            >
              {this.renderHelperIcon()}
              <div class="radio-button__helper-text">{this.helperText}</div>
            </div>
          )}
        </div>
      </Host>
    );
  }

  getCssClassMap() {
    return classNames(
      'radio-button',
      this.checked && `radio-button--checked`,
      this.disabled && `radio-button--disabled`,
      this.status && `radio-button--status-${this.status}`,
      this.invalid && `radio-button--status-error`
    );
  }
}
