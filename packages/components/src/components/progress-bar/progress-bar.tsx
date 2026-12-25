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

import { Component, Prop, h, Host, Element } from '@stencil/core';
import classNames from 'classnames';
import statusNote from '../../utils/status-note';

const ICON_SIZE = 16;
let i = 0;

/**
 * Progress bar shows the progress of a process in percent, for example an upload.
 * It shows a label, the percentage, and a success or error icon. It has `role="progressbar"`.
 * Set `label` so the progress bar has an accessible name.
 *
 * @slot icon - An icon on the right side of the bar.
 * @part progress-bar - The wrapper of the label row and the bar. It also gets the part names `has-error`, `disabled` and `completed`, according to the state.
 * @part label - The label. Only present when `label` is set.
 * @part status - The percentage text. Not shown when `show-status` is `false`, on error, or at 100%.
 * @part wrapper - The wrapper of the bar and the `icon` slot.
 * @part outer - The track of the bar (`role="progressbar"`).
 * @part inner - The filled part of the bar. Only present when `percentage` is greater than 0.
 * @part status-description - The status description text. Only present when `status-description` is set.
 */
@Component({
  tag: 'scale-progress-bar',
  styleUrl: './progress-bar.css',
  shadow: true,
})
export class ProgressBar {
  /* Host HTML Element */
  @Element() hostElement: HTMLElement;
  /** (optional) If `true`, the bar gets `aria-busy="true"`. Set it while the process runs. */
  @Prop() busy?: boolean = false;
  /** (required) Progress in percent, from 0 to 100. At 100 or more, the bar shows the success state. */
  @Prop() percentage: number = 0;
  /** (optional) Percentage from which the fill animation starts. Default: 0. */
  @Prop() percentageStart: number = 0;
  /** @deprecated Use the CSS variable `--bar-color` to set the color of the bar. */
  @Prop() customColor?: string;
  /** (optional) If `true`, the percentage shows as text above the bar. It is hidden on error, at 100%, and when `disabled` is `true`. */
  @Prop() showStatus?: boolean = true;
  /** (optional) Not used by the component at the moment. Use the `icon` slot for a custom icon. */
  @Prop() icon?: string;
  /** (optional) Text below the bar that describes the status, for example an error message. It has `role="alert"`, so screen readers announce it at once. */
  @Prop() statusDescription?: string;
  /** (optional) If `true`, the bar shows the error state (red color and error icon) and hides the percentage. Use `status-description` to tell the user what went wrong. */
  @Prop() hasError?: boolean;
  /** (optional) If `true`, the bar shows the disabled state (gray, full width) and hides the percentage. */
  @Prop() disabled?: boolean;
  /** (optional) `id` of the progress bar element. The label references it. If not set, the component generates one. */
  @Prop() progressBarId?: string;
  /** (optional) Label text above the bar. It is also the accessible name (`aria-label`) of the progress bar. */
  @Prop() label?: string;
  /** (optional) If `true`, the component does not render its `aria-live` region, so screen readers do not announce progress changes. Use it when many progress bars are on the page. */
  @Prop() mute?: boolean;
  /** (optional) Injected CSS styles */
  @Prop() styles?: string;

  componentWillLoad() {
    if (this.progressBarId == null) {
      this.progressBarId = 'progress-bar-' + i++;
    }
    if (this.disabled) {
      this.showStatus = false;
    }
  }
  componentWillUpdate() {}
  disconnectedCallback() {}
  componentDidRender() {
    if (this.customColor !== undefined) {
      statusNote({
        tag: 'deprecated',
        message: `Property "customColor" is deprecated. 
          Please use css variable "--bar-color" to set the progress bar color;
          e.g. <scale-progress-bar percentage="20" style="--bar-color: green"></scale-progress-bar>`,
        type: 'warn',
        source: this.hostElement,
      });
    }
  }

  transitions = (width: number, widthStart: number) => `
    @keyframes showProgress {
      from {
        width: ${widthStart}%;
      }
      to {
        width: ${width}%;
      }
    }
  `;

  progressStyle = () => {
    const customColor = this.customColor
      ? { '--bar-color': this.customColor }
      : {};
    return {
      '--progress': this.disabled ? '100%' : `${this.percentage}%`,
      ...customColor,
    };
  };

  render() {
    return (
      <Host>
        {this.styles && <style>{this.styles}</style>}
        <style>{this.transitions(this.percentage, this.percentageStart)}</style>

        <div part={this.getBasePartMap()} class={this.getCssClassMap()}>
          <div class="progress-bar__top-container">
            {!!this.label ? (
              <label
                part="label"
                class="progress-bar__label"
                htmlFor={this.progressBarId}
              >
                {this.label}
              </label>
            ) : (
              <span> </span>
            )}
            {!!this.showStatus &&
              !this.hasError &&
              this.percentage <= 100 &&
              this.percentage !== 100 && (
                <div
                  part="status"
                  class="progress-bar__status"
                  aria-hidden="true"
                >
                  {this.percentage}%
                </div>
              )}

            {this.hasError ? (
              <div class="progress-bar__icon">
                <scale-icon-alert-error
                  size={ICON_SIZE}
                ></scale-icon-alert-error>
              </div>
            ) : this.percentage >= 100 ? (
              <div class="progress-bar__icon">
                <scale-icon-action-success
                  size={ICON_SIZE}
                ></scale-icon-action-success>
              </div>
            ) : null}
          </div>
          <div part="wrapper" class="progress-bar__wrapper">
            <div
              part="outer"
              class="progress-bar__outer"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={this.percentage}
              aria-busy={this.busy}
              aria-valuetext={`${this.percentage}%`}
              aria-label={this.label}
              id={this.progressBarId}
            >
              {this.percentage > 0 && (
                <div
                  part="inner"
                  class="progress-bar__inner"
                  style={this.progressStyle()}
                ></div>
              )}
            </div>
            <slot name="icon"></slot>
          </div>
        </div>
        {!!this.statusDescription && (
          <div
            part="status-description"
            class="progress-bar__status-description"
            role="alert"
          >
            {this.statusDescription}
          </div>
        )}
        {!this.mute && (
          <span aria-live="polite" class="progress-bar__aria-live">
            {this.percentage !== Math.round(this.percentage / 10) * 10
              ? `${Math.round(this.percentage / 10) * 10}%`
              : null}
          </span>
        )}
      </Host>
    );
  }

  getBasePartMap() {
    return this.getCssOrBasePartMap('basePart');
  }

  getCssClassMap() {
    return this.getCssOrBasePartMap('css');
  }

  getCssOrBasePartMap(mode: 'basePart' | 'css') {
    const component = 'progress-bar';
    const prefix = mode === 'basePart' ? '' : `${component}--`;

    return classNames(
      component,
      this.hasError && `${prefix}has-error`,
      this.disabled && `${prefix}disabled`,
      this.percentage >= 100 && `${prefix}completed`
    );
  }
}
