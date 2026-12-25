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

import { Component, Event, EventEmitter, h, Host, Prop } from '@stencil/core';
import classNames from 'classnames';
import { emitEvent, isPseudoClassSupported } from '../../utils/utils';

let i = 0;

// For chrome that applies :focus upon click, and :focus-visible isn't widely supported
const isFocusVisibleSupported = isPseudoClassSupported(':focus-visible');

/**
 * An on/off switch with a label. Use it for a setting that takes effect at once.
 * It is a native checkbox with the switch style. The component has no shadow DOM.
 */
@Component({
  tag: 'scale-switch',
  styleUrl: './switch.css',
  shadow: false,
})
export class Switch {
  /** (optional) If `true`, the switch is on. It changes when the user clicks the switch. */
  @Prop({ mutable: true, reflect: true }) checked?: boolean = false;
  /** (optional) If `true`, the user can not change the switch. */
  @Prop() disabled?: boolean = false;
  /** (optional) Name of the native checkbox. The form sends `on` with this name when the switch is on. */
  @Prop() name?: string;
  /** (optional) `id` of the native checkbox. If not set, the component makes a unique id. */
  @Prop({ mutable: true }) inputId?: string;
  /** (optional) Visible label text after the switch. It is the accessible name of the checkbox. */
  @Prop() label?: string;
  /** (optional) Injected CSS styles */
  @Prop() styles?: string;

  /** (optional) Size of the switch. Allowed values: `small` (42 x 24px) and `large` (56 x 32px, default). */
  @Prop({ reflect: true }) size?: 'small' | 'large' = 'large';

  /** (optional) data-qa attribute for e2e testing */
  @Prop() dataQa?: string;

  /** Emitted when the user changes the switch. `detail`: `{ value: boolean }` (the new `checked` state). */
  @Event({ eventName: 'scale-change' }) scaleChange!: EventEmitter;

  componentWillLoad() {
    if (this.inputId == null) {
      this.inputId = 'switch-' + i++;
    }
  }

  render() {
    return (
      <Host>
        {this.styles && <style>{this.styles}</style>}
        <div class={this.getCssClassMap()}>
          <label id={`${this.inputId}-label`} class="switch__wrapper">
            <input
              type="checkbox"
              name={this.name}
              class="switch__control"
              checked={this.checked}
              disabled={this.disabled}
              aria-labelledby={`${this.inputId}-label`}
              id={this.inputId}
              {...(this.dataQa ? { 'data-qa': this.dataQa } : {})}
              onChange={(event: any) => {
                this.checked = event.target.checked;
                emitEvent(this, 'scale-change', { value: this.checked });
              }}
            />
            <span class="switch__toggle" aria-hidden="true">
              <span class="switch__thumb">
                <scale-icon-action-checkmark size={12} decorative selected />
              </span>
              <span class="switch__io-text">
                <span>{this.checked ? 'I' : '0'}</span>
              </span>
            </span>
            <span class="switch__toggle--overlay" aria-hidden="true"></span>
            {this.label && <span class="switch__label-text">{this.label}</span>}
          </label>
        </div>
      </Host>
    );
  }

  getCssClassMap() {
    return classNames(
      'switch',
      this.checked && 'switch--checked',
      this.disabled && 'switch--disabled',
      this.size && `switch--size-${this.size}`,
      isFocusVisibleSupported && 'switch--focus-visible-supported',
      !isFocusVisibleSupported && 'switch--focus-visible-not-supported'
    );
  }
}
