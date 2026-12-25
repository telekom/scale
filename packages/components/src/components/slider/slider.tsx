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
  Fragment,
  h,
  Host,
  Prop,
  State,
  Watch,
} from '@stencil/core';
import classNames from 'classnames';
import statusNote from '../../utils/status-note';
import { emitEvent, generateUniqueId } from '../../utils/utils';

/**
 * A slider to select a number from a range by drag or by keyboard. Set `range` to show two thumbs
 * and select a "from" and a "to" value. Arrow Left and Right change the value by `step`,
 * Arrow Up and Down by 10 times `step`.
 *
 * @part base - the outer wrapper. It also gets the part name `disabled` when disabled.
 * @part label-wrapper - the wrapper around the label and the value text
 * @part label - the `<label>`. It shows only when `label` is set.
 * @part value-text - the formatted value. It shows only when `showValue` is true.
 * @part track-wrapper - the wrapper around the track
 * @part track - the full track
 * @part bar - the filled part of the track
 * @part step-marks - the wrapper of the step marks. It shows only when `showStepMarks` is true.
 * @part step-mark - one step mark
 * @part step-mark-gap - the space between two step marks
 * @part inner-track - the area in which the thumbs move
 * @part thumb-wrapper - the positioned wrapper of a thumb. With `range`, it also gets `from` or `to`.
 * @part thumb - the thumb with `role="slider"`. With `range`, it also gets `from` or `to`.
 * @part meta - the wrapper of the helper text
 * @part helper-text - the helper text
 */
@Component({
  tag: 'scale-slider',
  styleUrl: './slider.css',
  shadow: true,
})
export class Slider {
  sliderTrack?: HTMLDivElement;

  /* Host HTML Element */
  @Element() hostElement: HTMLElement;

  /** (optional) Name of the hidden input. The form sends the formatted value text (with unit) with this name. */
  @Prop() name?: string;
  /** (optional) Value of the slider when `range` is false. It changes when the user moves the thumb. */
  @Prop({ mutable: true, reflect: true }) value?: number = 0;
  /** (optional) If `true`, the slider has two thumbs. Use `valueFrom` and `valueTo` in place of `value`. */
  @Prop() range?: boolean = false;
  /** (optional) Lower value when `range` is true. It can not be higher than `valueTo`. */
  @Prop({ mutable: true, reflect: true }) valueFrom?: number = 0;
  /** (optional) Upper value when `range` is true. It can not be lower than `valueFrom`. */
  @Prop({ mutable: true, reflect: true }) valueTo?: number = 0;
  /** (optional) Minimum value of the slider. Default: `0`. */
  @Prop() min?: number = 0;
  /** (optional) Maximum value of the slider. Default: `100`. */
  @Prop() max?: number = 100;
  /** (optional) Step size. The value snaps to steps from `min`. Arrow keys change the value by one step (Arrow Up and Down by 10 steps). Default: `1`. */
  @Prop() step?: number = 1;
  /** (optional) If `true`, the track shows a mark for each step. */
  @Prop() showStepMarks?: boolean = false;
  /** (optional) Visible label text above the slider. */
  @Prop() label?: string;
  /** (optional) Text that shows below the slider. It is linked to the thumbs with `aria-describedby`. */
  @Prop() helperText?: string;
  /** (optional) If `true` (default), the formatted value shows next to the label. */
  @Prop() showValue?: boolean = true;
  /** (optional) Unit text added to the shown value, for example `%` or `€`. */
  @Prop() unit?: string = '';
  /** (optional) Position of `unit`: `before` or `after` (default) the value. */
  @Prop() unitPosition?: 'before' | 'after' = 'after';
  /** (optional) Number of decimal places in the shown value: `0` (default), `1` or `2`. */
  @Prop() decimals?: 0 | 1 | 2 = 0;
  /**
   * (optional) adapt styles for a specific platform.
   * Ideally done via a global `data-platform` attribute
   * (e.g. data-platform="ios" on `body`)
   * but browser support is not yet sufficient.
   * @see @url(https://caniuse.com/mdn-css_selectors_host-context)
   */
  @Prop({ reflect: true }) platform?: 'ios' | 'android';
  /** @deprecated - use the CSS custom property `--background-bar` to set the bar color. */
  @Prop() customColor?: string;
  /** (optional) If `true`, the user can not drag the thumbs. */
  @Prop() disabled?: boolean = false;
  /** @deprecated - it has no effect. */
  @Prop() trackSmall?: boolean;
  /** @deprecated - it has no effect. */
  @Prop() thumbLarge?: boolean;
  /** (optional) `id` of the thumb. With `range`, the thumbs get `<sliderId>-from` and `<sliderId>-to`. If not set, the component makes a unique id. */
  @Prop({ mutable: true }) sliderId?: string;
  /** (optional) `aria-valuetext` of the "to" thumb when `range` is true. The component replaces the template variables `$from` and `$to` with the values. Change it for localization. */
  @Prop() innerAriaValueText = '$from to $to';
  /** (optional) Injected CSS styles */
  @Prop() styles?: string;

  /** (optional) data-qa attribute for e2e testing */
  @Prop() dataQa?: string;

  // The actual position in % of the slider thumb
  @State() position: number = 0;
  @State() positionFrom: number = 25;
  @State() positionTo: number = 75;

  /**
   * Emitted when the user ends a drag, and on each keydown on a thumb.
   * `detail` is the value (number), or `[valueFrom, valueTo]` when `range` is true.
   */
  @Event({ eventName: 'scale-change' }) scaleChange: EventEmitter<number>;

  /**
   * Emitted each time the value changes while the user drags or uses the keyboard.
   * `detail` is the value (number), or `[valueFrom, valueTo]` when `range` is true.
   */
  @Event({ eventName: 'scale-input' }) scaleInput: EventEmitter<number>;

  private dragging: boolean;
  // Don't know how to make TypeScript handle `this[offsetKey]`
  // private offsetLeft: number;
  // private offsetLeftFrom: number;
  // private offsetLeftTo: number;
  private activeRangeThumb: null | 'From' | 'To' = null;
  private readonly internalId = generateUniqueId();

  private lastThumbZIndex: number = 3;

  constructor() {
    this.onDragging = this.onDragging.bind(this);
    this.onDragEnd = this.onDragEnd.bind(this);
  }

  @Watch('value')
  @Watch('valueFrom')
  @Watch('valueTo')
  handleValueChange() {
    this.setPosition();
  }

  componentWillLoad() {
    if (this.sliderId == null) {
      this.sliderId = 'slider-' + this.internalId;
    }
    // Set initial position
    if (this.range) {
      this.setPosition('From');
      this.setPosition('To');
    } else {
      this.setPosition();
    }
  }

  disconnectedCallback() {
    this.removeGlobalListeners();
  }

  componentDidLoad() {
    if (this.customColor !== undefined) {
      statusNote({
        tag: 'deprecated',
        message: `Property "customColor" is deprecated. 
          Please use css variable "--background-bar" to set the slider-bar color;
          e.g. <scale-slider value="20" style="--background-bar: green"></scale-slider>`,
        type: 'warn',
        source: this.hostElement,
      });
    }
    if (this.thumbLarge !== undefined) {
      statusNote({
        tag: 'deprecated',
        message: `Property "thumbLarge" is deprecated.`,
        type: 'warn',
        source: this.hostElement,
      });
    }
    if (this.trackSmall !== undefined) {
      statusNote({
        tag: 'deprecated',
        message: `Property "trackSmall" is deprecated.`,
        type: 'warn',
        source: this.hostElement,
      });
    }
  }

  onButtonDown = (event) => {
    if (this.disabled) {
      return;
    }
    this.setActiveRangeThumbFromEvent(event);
    this.onDragStart();
    this.addGlobalListeners(event);
  };

  onKeyDown = (event: KeyboardEvent) => {
    if (this.disabled) {
      return;
    }
    let steps: number;
    if (['ArrowRight', 'ArrowLeft'].includes(event.key)) {
      steps = event.key === 'ArrowRight' ? this.step : -this.step;
    } else if (['ArrowUp', 'ArrowDown'].includes(event.key)) {
      steps = event.key === 'ArrowUp' ? this.step * 10 : -this.step * 10;
    } else {
      // Other keys (e.g. Tab) do not change the value
      return;
    }
    this.setActiveRangeThumbFromEvent(event);
    const valueKey = this.getKeyFor('value');
    this.setValue(this[valueKey] + steps, valueKey);
    emitEvent(
      this,
      'scale-change',
      this.range ? [this.valueFrom, this.valueTo] : this.value
    );
  };

  onDragStart = () => {
    const offsetKey = this.getKeyFor('trackOffsetLeft');
    this.dragging = true;
    this[offsetKey] = this.sliderTrack.getBoundingClientRect().left;
  };

  onDragging = (event: any) => {
    if (!this.dragging) {
      return;
    }
    const valueKey = this.getKeyFor('value');
    const offsetLeftKey = this.getKeyFor('trackOffsetLeft');
    const offsetLeft = this[offsetLeftKey];

    const currentX = this.handleTouchEvent(event).clientX;
    const position: number =
      ((currentX - offsetLeft) / this.sliderTrack.offsetWidth) * 100;
    const nextValue = (position * (this.max - this.min)) / 100 + this.min;
    // Snap to the nearest step, counting steps from `min`. When the range is
    // not a multiple of `step`, `max` is still reachable as the last value.
    const stepsFromMin = Math.round((nextValue - this.min) / this.step);
    const snapped = this.min + stepsFromMin * this.step;
    this.setValue(
      Math.abs(this.max - nextValue) < Math.abs(snapped - nextValue)
        ? this.max
        : snapped,
      valueKey
    );
  };

  onDragEnd = () => {
    this.dragging = false;
    emitEvent(
      this,
      'scale-change',
      this.range ? [this.valueFrom, this.valueTo] : this.value
    );
    this.removeGlobalListeners();
  };

  handleTouchEvent(event: any): MouseEvent | Touch {
    return event.type.indexOf('touch') === 0 ? event.touches[0] : event;
  }

  setValue = (
    nextValue: number,
    valueKey: string | 'value' | 'valueFrom' | 'valueTo' = 'value'
  ) => {
    // Drop floating point noise, e.g. 0.30000000000000004 -> 0.3, while
    // keeping the significant digits of very small steps
    this[valueKey] = this.clamp(parseFloat(nextValue.toPrecision(12)));
    emitEvent(
      this,
      'scale-input',
      this.range ? [this.valueFrom, this.valueTo] : this.value
    );
  };

  setActiveRangeThumbFromEvent = (event) => {
    if (!this.range) {
      this.activeRangeThumb = null;
      return;
    }
    const part = (event.target as HTMLElement).part;
    this.activeRangeThumb = part.contains('from') ? 'From' : 'To';
  };

  setPosition = (thumb?: string) => {
    const valueKey = this.getKeyFor('value', thumb);
    const positionKey = this.getKeyFor('position', thumb);
    const clampedValue = this.clamp(this[valueKey]);
    // https://stackoverflow.com/a/25835683
    // ((input - min) * 100) / (max - min)
    this[positionKey] =
      ((clampedValue - this.min) * 100) / (this.max - this.min);
  };
  /**
   * Utility function
   * e.g. 'value' -> 'valueFrom' if `activeRangeThumb='From'`
   * @param propName
   * @returns {string} The prop name with the range suffix if needed
   */
  getKeyFor = (
    propName: 'value' | 'trackOffsetLeft' | 'position',
    thumb?: string
  ) => {
    if (this.range) {
      return `${propName}${this.activeRangeThumb ?? thumb}`;
    }
    return propName;
  };

  getTextValue = () => {
    if (this.range) {
      const from = this.valueFrom?.toFixed(this.decimals);
      const to = this.valueTo?.toFixed(this.decimals);
      return this.unitPosition === 'before'
        ? `${this.unit}${from} - ${this.unit}${to}`
        : `${from}${this.unit} - ${to}${this.unit}`;
    }
    return this.unitPosition === 'before'
      ? `${this.unit}${this.value?.toFixed(this.decimals)}`
      : `${this.value?.toFixed(this.decimals)}${this.unit}`;
  };

  getNumberOfSteps = () => {
    // Round first so float noise (0.7 / 0.1 = 6.999...) does not drop a
    // step, then floor so ranges that are not a multiple of `step` work
    const steps = Math.floor(
      parseFloat(((this.max - this.min) / this.step).toFixed(10))
    );
    return [...Array(Math.max(steps, 0) + 1).keys()];
  };

  renderStepMarks = () => {
    const steps = this.getNumberOfSteps();
    const marks = steps.map(() => <span part="step-mark"></span>);
    // Part of a step left between the last mark and `max`
    const rest = (this.max - this.min) / this.step - (steps.length - 1);
    if (steps.length < 2 || rest < 1e-9) {
      return marks;
    }
    // Spread the marks by value instead of evenly: equal gaps between the
    // marks, followed by a shorter gap up to `max`
    const gap = (grow: number) => (
      <span part="step-mark-gap" style={{ flexGrow: `${grow}` }}></span>
    );
    return marks
      .reduce((all, mark) => [...all, mark, gap(1)], [])
      .slice(0, -1)
      .concat(gap(rest));
  };

  clamp = (val: number) => {
    let min = this.min;
    let max = this.max;
    // Take into account the other thumb, when `range=true`
    if (this.range) {
      if (this.activeRangeThumb === 'From') {
        max = Math.min(this.valueTo, this.max);
      } else if (this.activeRangeThumb === 'To') {
        min = Math.max(this.valueFrom, this.min);
      }
    }
    // Regular generic clamp
    return Math.min(Math.max(val, min), max);
  };

  addGlobalListeners(e) {
    this.lastThumbZIndex = this.lastThumbZIndex + 1;
    e.target.parentNode.style.zIndex = this.lastThumbZIndex.toString();
    window.addEventListener('mousemove', this.onDragging);
    window.addEventListener('mouseup', this.onDragEnd);
    window.addEventListener('touchmove', this.onDragging);
    window.addEventListener('touchend', this.onDragEnd);
  }

  removeGlobalListeners() {
    window.removeEventListener('mousemove', this.onDragging);
    window.removeEventListener('mouseup', this.onDragEnd);
    window.removeEventListener('touchmove', this.onDragging);
    window.removeEventListener('touchend', this.onDragEnd);
  }

  getRangeAriaValueText() {
    const filledText = this.innerAriaValueText
      .replace(/\$from/g, `${this.valueFrom}`)
      .replace(/\$to/g, `${this.valueTo}`);
    return filledText;
  }

  render() {
    const helperTextId = `helper-message-${this.internalId}`;
    const ariaDescribedByAttr = { 'aria-describedBy': helperTextId };
    return (
      <Host>
        {this.styles && <style>{this.styles}</style>}

        <div part={classNames('base', this.disabled && 'disabled')}>
          <div part="label-wrapper">
            {!!this.label && (
              <label
                part="label"
                id={`${this.sliderId}-label`}
                htmlFor={this.sliderId}
              >
                {this.label}
              </label>
            )}
            {this.showValue && (
              <div part="value-text">{this.getTextValue()}</div>
            )}
          </div>
          <div part="track-wrapper">
            <div
              part="track"
              ref={(el) => (this.sliderTrack = el as HTMLDivElement)}
            >
              <div
                part="bar"
                style={{
                  left: (this.range ? this.positionFrom : 0) + '%',
                  width: `${
                    this.range
                      ? this.positionTo - this.positionFrom
                      : this.position
                  }%`,
                }}
              ></div>
              {this.showStepMarks && (
                <div part="step-marks">{this.renderStepMarks()}</div>
              )}
              <div part="inner-track">
                {/* Two thumbs or one */}
                {this.range ? (
                  <Fragment>
                    <div
                      part="thumb-wrapper from"
                      style={{ left: `${this.positionFrom}%` }}
                      onMouseDown={this.onButtonDown}
                      onTouchStart={this.onButtonDown}
                    >
                      <div
                        part="thumb from"
                        tabindex="0"
                        role="slider"
                        id={this.sliderId + '-from'}
                        aria-valuemin={this.min}
                        aria-valuenow={this.valueFrom}
                        aria-valuemax={this.max}
                        aria-valuetext={this.getRangeAriaValueText()}
                        aria-labelledby={`${this.sliderId}-label`}
                        aria-orientation="horizontal"
                        aria-disabled={this.disabled}
                        {...(this.helperText ? ariaDescribedByAttr : {})}
                        {...(this.dataQa
                          ? { 'data-qa': `${this.dataQa}-from` }
                          : {})}
                        onKeyDown={this.onKeyDown}
                      />
                    </div>
                    <div
                      part="thumb-wrapper to"
                      style={{ left: `${this.positionTo}%` }}
                      onMouseDown={this.onButtonDown}
                      onTouchStart={this.onButtonDown}
                    >
                      <div
                        part="thumb to"
                        tabindex="0"
                        role="slider"
                        id={this.sliderId + '-to'}
                        aria-valuemin={this.min}
                        aria-valuenow={this.valueTo}
                        aria-valuemax={this.max}
                        aria-valuetext={this.getRangeAriaValueText()}
                        aria-labelledby={`${this.sliderId}-label`}
                        aria-orientation="horizontal"
                        aria-disabled={this.disabled}
                        {...(this.helperText ? ariaDescribedByAttr : {})}
                        {...(this.dataQa
                          ? { 'data-qa': `${this.dataQa}-to` }
                          : {})}
                        onKeyDown={this.onKeyDown}
                      />
                    </div>
                  </Fragment>
                ) : (
                  <div
                    part="thumb-wrapper"
                    style={{ left: `${this.position}%` }}
                    onMouseDown={this.onButtonDown}
                    onTouchStart={this.onButtonDown}
                  >
                    <div
                      part="thumb"
                      tabindex="0"
                      role="slider"
                      id={this.sliderId}
                      aria-valuemin={this.min}
                      aria-valuenow={this.value}
                      aria-valuemax={this.max}
                      aria-valuetext={`${this.value}`}
                      aria-labelledby={`${this.sliderId}-label`}
                      aria-orientation="horizontal"
                      aria-disabled={this.disabled}
                      {...(this.helperText ? ariaDescribedByAttr : {})}
                      {...(this.dataQa ? { 'data-qa': this.dataQa } : {})}
                      onKeyDown={this.onKeyDown}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
          {/* (a11y) Not sure about this being only one input, or its value, or useful at all… */}
          <input type="hidden" value={this.getTextValue()} name={this.name} />
          {this.helperText && (
            <div
              part="meta"
              id={helperTextId}
              aria-live="polite"
              aria-relevant="additions removals"
            >
              <div part="helper-text">{this.helperText}</div>
            </div>
          )}
        </div>
      </Host>
    );
  }
}
