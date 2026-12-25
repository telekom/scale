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
import statusNote from '../../utils/status-note';
import { emitEvent, generateUniqueId } from '../../utils/utils';

export interface CheckboxInterface extends HTMLElement {
  checked: boolean;
  indeterminate: boolean;
  disabled: boolean;
  value: string;
  label: string;
  ariaLabelCheckbox?: string;
}

/**
 * A checkbox with a label. Use it to select or clear one option, or to agree to a statement.
 * It supports a checked, an indeterminate (mixed) and an invalid state.
 * To group many checkboxes, put them in a `scale-checkbox-group`.
 * The component has no shadow DOM.
 *
 * @part input - the native `<input type="checkbox">`. It is visually hidden.
 * @part container - the `<label>` that wraps the box and the label text
 * @part checkbox - the visible box
 * @part icon - the checkmark or minus icon. It shows only when the checkbox is checked or indeterminate.
 * @part label - the wrapper around the label text
 * @part helper-text - the wrapper around the helper text and its icon
 *
 * @slot - label content. It shows only when the `label` property is empty.
 */
@Component({
  tag: 'scale-checkbox',
  styleUrl: './checkbox.css',
  shadow: false,
})
export class Checkbox {
  @Element() host: HTMLElement;
  /** (optional) Name of the native input. The form sends the value with this name. */
  @Prop() name?: string;
  /** (optional) Visible label text. If empty, the content of the default slot is the label. */
  @Prop() label: string = '';
  /** (optional) Accessible name of the input (`aria-label`). Use it when the visible label is not sufficient. Use it in place of the deprecated `aria-label` attribute on the host. */
  @Prop() ariaLabelCheckbox?: string;
  /** (optional) If `true`, the label is hidden visually. Screen readers still read it. */
  @Prop() hideLabel?: boolean = false;
  /** (optional) Text that shows below the checkbox. Use it for help or for the error message when `invalid` is true. */
  @Prop() helperText?: string;
  /** @deprecated - use `invalid` in place of `status`. The value `error` shows the invalid state. */
  @Prop() status?: string = '';
  /** (optional) If `true`, the checkbox shows the invalid (error) state and sets `aria-invalid`. Use `helperText` to tell the user why. */
  @Prop() invalid?: boolean = false;
  /** (optional) If `true`, the user can not change the checkbox. */
  @Prop({ reflect: true }) disabled?: boolean = false;
  /** (optional) If `true`, the checkbox is checked. It changes when the user clicks it. */
  @Prop({ mutable: true, reflect: true }) checked?: boolean = false;
  /** (optional) If `true`, the checkbox shows the mixed state (minus icon, `aria-checked="mixed"`). A click sets `checked` to `true` and `indeterminate` to `false`. */
  @Prop({ mutable: true, reflect: true }) indeterminate?: boolean = false;
  /** (optional) Value that the form sends when the checkbox is checked. Default: `on`. */
  @Prop() value?: string = 'on';
  /** (optional) `id` of the native input. If not set, the component makes a unique id. */
  @Prop({ mutable: true }) inputId?: string;
  /** (optional) Injected CSS styles */
  @Prop() styles?: string;
  /** (optional) If `true`, the native input is required for form validation. */
  @Prop() required?: boolean;
  /** (optional) id or space separated list of ids of elements that provide or link to additional related information. */
  @Prop() ariaDetailsId?: string;

  /** (optional) data-qa attribute for e2e testing */
  @Prop() dataQa?: string;

  /** Emitted when the user changes the checkbox. `detail`: `{ checked, indeterminate, value, disabled }`. */
  @Event({ eventName: 'scale-change' }) scaleChange: EventEmitter;

  private readonly internalId = generateUniqueId();

  componentDidRender() {
    if (this.status !== '') {
      statusNote({
        tag: 'deprecated',
        message:
          'Property "status" is deprecated. Please use the "invalid" property!',
        type: 'warn',
        source: this.host,
      });
    }
    if (this.host.hasAttribute('aria-label')) {
      statusNote({
        tag: 'deprecated',
        message:
          'Property "ariaLabel" is deprecated. Please use the "ariaLabelCheckbox" property!',
        type: 'warn',
        source: this.host,
      });
    }
  }

  handleChange = (ev) => {
    if (this.indeterminate) {
      this.indeterminate = false;
      this.checked = true;
      ev.target.checked = true;
    } else {
      this.checked = ev.target.checked;
    }

    const { checked, indeterminate, value, disabled } = this;

    emitEvent(this, 'scale-change', {
      checked,
      indeterminate,
      value,
      disabled,
    });
  };

  connectedCallback() {
    if (!this.inputId) {
      this.inputId = 'input-checkbox-' + this.internalId;
    }
  }

  /* Accessibility: rendering the icon *only* when checked, otherwise is always visible in HCM */
  renderIcon() {
    if (this.indeterminate) {
      return (
        <scale-icon-action-minus
          part="icon"
          decorative
        ></scale-icon-action-minus>
      );
    }

    if (this.checked) {
      return (
        <scale-icon-action-checkmark
          part="icon"
          decorative
        ></scale-icon-action-checkmark>
      );
    }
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

  renderHelperText(text) {
    if (this.helperText && this.helperText !== '') {
      return (
        <div
          part="helper-text"
          id={text.id}
          aria-live="polite"
          aria-relevant="additions removals"
        >
          {this.renderHelperIcon()}
          {text.content}
        </div>
      );
    }
  }

  render() {
    const helperText = {
      id: this.helperText ? `helper-message-${this.internalId}` : null,
      content: this.helperText,
    };

    return (
      <Host
        class={{
          checked: this.checked,
          indeterminate: this.indeterminate,
          disabled: this.disabled,
          error: this.status === 'error' || this.invalid,
          hideLabel: this.hideLabel,
        }}
      >
        <input
          type="checkbox"
          part="input"
          name={this.name || null}
          id={this.inputId}
          value={this.value}
          checked={this.checked}
          indeterminate={this.indeterminate}
          aria-label={this.ariaLabelCheckbox}
          aria-checked={this.indeterminate ? 'mixed' : false}
          aria-invalid={this.status === 'error' || this.invalid ? 'true' : null}
          aria-describedBy={helperText ? helperText.id : this.ariaDetailsId}
          aria-details={this.ariaDetailsId}
          disabled={this.disabled}
          required={this.required}
          onChange={this.handleChange}
          {...(this.dataQa ? { 'data-qa': this.dataQa } : {})}
        />
        <label part="container" htmlFor={this.inputId}>
          <span part="checkbox">{this.renderIcon()}</span>
          {/* TODO: discuss deprecation of the slot (move closer so W3C spec) */}
          <span part="label">{this.label || <slot></slot>}</span>
        </label>
        {this.renderHelperText(helperText)}
      </Host>
    );
  }
}
