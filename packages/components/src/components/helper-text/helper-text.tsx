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

import { Component, h, Prop, Host } from '@stencil/core';

/**
 * A short text that shows below a form field. Use it for help text or for status
 * messages (for example an error message). The `variant` sets the color and the icon.
 * Form components such as `scale-text-field` use it internally.
 *
 * @part base - the wrapper around the text and the icon. It has the variant class.
 * @part text - the wrapper around the text
 *
 * @slot - the helper text. It shows only when the `helperText` property is not set.
 */
@Component({
  tag: 'scale-helper-text',
  styleUrl: './helper-text.css',
  shadow: true,
})
export class HelperText {
  /** (optional) Text to show. When you set it, it replaces the content of the default slot. */
  @Prop() helperText?: string;
  /** (optional) Injected CSS styles */
  @Prop() styles?: string;
  /**
   * (optional) Color and icon of the text. Allowed values: `neutral` (no icon),
   * `informational` (default, info icon), `warning` (info icon), `danger` (error icon),
   * `success` (success icon).
   */
  @Prop() variant?:
    'neutral' | 'informational' | 'warning' | 'danger' | 'success' =
    'informational';

  renderHelperIcon() {
    const variant = this.variant;
    if (variant === 'informational' || variant === 'warning') {
      return <scale-icon-alert-information decorative />;
    }
    if (variant === 'danger') {
      return <scale-icon-alert-error decorative />;
    }
    if (variant === 'success') {
      return <scale-icon-action-success decorative />;
    }
  }

  render() {
    return (
      <Host>
        <div
          class={{
            'helper-text': true,
            'helper-text--informational': this.variant === 'informational',
            'helper-text--warning': this.variant === 'warning',
            'helper-text--danger': this.variant === 'danger',
            'helper-text--success': this.variant === 'success',
            'helper-text--neutral': this.variant === 'neutral',
          }}
          part="base"
        >
          {this.helperText ? (
            <span part="text">{this.helperText}</span>
          ) : (
            <span part="text">
              <slot></slot>
            </span>
          )}
          {this.renderHelperIcon()}
        </div>
        {this.styles && <style>{this.styles}</style>}
      </Host>
    );
  }
}
