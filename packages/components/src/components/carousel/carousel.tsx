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

import { Component, Prop, h, State, Element, Host } from '@stencil/core';
import classNames from 'classnames';
import statusNote from '../../utils/status-note';

/**
 * Carousel shows a set of slides one at a time, with arrows and indicators to change the slide.
 * The component is a work in progress (it logs a WIP note in the console). Do not use it in production.
 * Put one wrapper element (without `slot` attribute) in the carousel. Each child of the wrapper becomes one slide.
 * The carousel copies the slide HTML when it loads; later changes and event listeners on the slides are lost.
 *
 * @slot arrow-left - Content of the "previous slide" control, for example an icon.
 * @slot arrow-right - Content of the "next slide" control, for example an icon.
 */
@Component({
  tag: 'scale-carousel',
  styleUrl: './carousel.css',
  shadow: true,
})
export class Carousel {
  @Element() hostElement: HTMLElement;

  /** (optional) If `true`, the slides move vertically and the indicators show on the right side. The arrows are hidden in this mode. */
  @Prop() vertical?: boolean = false;
  /** (optional) Injected CSS styles */
  @Prop() styles?: string;
  /** (optional) Accessible label of the button that shows the previous slide */
  @Prop() ariaLabelPrevious?: string = 'Previous slide';
  /** (optional) Accessible label of the button that shows the next slide */
  @Prop() ariaLabelNext?: string = 'Next slide';
  /** (optional) Accessible label of the slide indicator buttons, `$index` is replaced with the slide number */
  @Prop() ariaLabelSlide?: string = 'Slide $index';

  @State() slidesArray = [];
  @State() value = 0;

  connectedCallback() {
    statusNote({ source: this.hostElement, type: 'warn' });
  }

  componentWillLoad() {
    if (this.slidesArray.length === 0) {
      const children = this.hostElement.children;
      // tslint:disable-next-line: prefer-for-of
      for (let childIndex = 0; childIndex < children.length; childIndex++) {
        if (children[childIndex].slot === '') {
          // tslint:disable-next-line: prefer-for-of
          for (
            let slideIndex = 0;
            slideIndex < children[childIndex].children.length;
            slideIndex++
          ) {
            const element = children[childIndex].children[slideIndex];
            this.slidesArray.push(element);
          }
        }
      }
    }
  }

  handleSlideChange = (direction) => {
    const val = this.value;
    if (direction === 'prev') {
      val === 0
        ? (this.value = -100 * (this.slidesArray.length - 1))
        : (this.value = val + 100);
    }

    if (direction === 'next') {
      val === -100 * (this.slidesArray.length - 1)
        ? (this.value = 0)
        : (this.value = val - 100);
    }
  };

  setActiveSlide = (index) => {
    this.value = -100 * index;
  };

  setTransformValue = () => {
    if (!!this.vertical) {
      return `translateY(${this.value}%)`;
    }
    return `translateX(${this.value}%)`;
  };

  setActiveCssClass = (index) => {
    if (Math.abs(this.value) / 100 === index) {
      return 'carousel__indicator--active';
    }
    return '';
  };

  /** The label of an indicator. An unset or blank prop uses the default. */
  getSlideLabel(index: number): string {
    const template = this.ariaLabelSlide?.trim()
      ? this.ariaLabelSlide
      : 'Slide $index';
    return template.replace('$index', `${index + 1}`);
  }

  render() {
    return (
      <Host>
        {this.styles && <style>{this.styles}</style>}

        <div class={this.getCssClassMap()}>
          <div class="carousel__container">
            <button
              type="button"
              class="carousel__arrow carousel__arrow--left"
              aria-label={this.ariaLabelPrevious || 'Previous slide'}
              onClick={() => this.handleSlideChange('prev')}
            >
              <slot name="arrow-left" />
            </button>
            {this.slidesArray.map((element) => (
              <div
                class="carousel__slide"
                style={{ transform: this.setTransformValue() }}
              >
                <div innerHTML={element.outerHTML}></div>
              </div>
            ))}
            <button
              type="button"
              class="carousel__arrow carousel__arrow--right"
              aria-label={this.ariaLabelNext || 'Next slide'}
              onClick={() => this.handleSlideChange('next')}
            >
              <slot name="arrow-right" />
            </button>
          </div>
          <ul class="carousel__indicators">
            {Array.from(Array(this.slidesArray.length).keys()).map((index) => (
              <li key={index}>
                <button
                  type="button"
                  class={`carousel__indicator ${this.setActiveCssClass(index)}`}
                  aria-label={this.getSlideLabel(index)}
                  aria-current={
                    this.setActiveCssClass(index) !== '' ? 'true' : undefined
                  }
                  onClick={() => this.setActiveSlide(index)}
                ></button>
              </li>
            ))}
          </ul>
        </div>
      </Host>
    );
  }

  getCssClassMap() {
    return classNames('carousel', this.vertical && `carousel--vertical`);
  }
}
