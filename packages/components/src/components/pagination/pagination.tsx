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
  Watch,
} from '@stencil/core';
import classNames from 'classnames';
import statusNote from '../../utils/status-note';
import { emitEvent } from '../../utils/utils';

/*
  TODO
  ====
  [ ] Support pages text as well as elements eg `page 1 / 5` vs `1 - 12 / 100`
  [ ] Add Pages drop-down (awaiting menu and menu-list components)
  [ ] Add text input option for choosing currernt page/start element
  [ ] Add events for specific button interactions (first, prev, next, last)
  [ ] Add :focus-visible support to avoid focus upon click in chrome
  [ ] Add accessibility attributes
  [ ] Add icons to the icon components ?
*/

export type PaginationEventDirection = 'FIRST' | 'PREVIOUS' | 'NEXT' | 'LAST';

export interface PaginationEventDetail {
  /** Index (0-based) of the first element on the new page */
  startElement?: number;
  /** Number (1-based) of the new page */
  currentPage?: number;
  direction: PaginationEventDirection;
}

const DEFAULT_ICON_SIZE = 20;

const name = 'pagination';
/**
 * A pagination lets users move through a list of elements page by page.
 * It shows the range of the current page (for example `11-20 / 95`) and buttons for the first, previous, next and last page.
 * The component does not show the data. Listen to `scale-pagination` and show the elements from `detail.startElement`.
 *
 * @part pagination - The container of the component.
 * @part hide-borders - Set on the container together with `pagination` when `hide-border` is set.
 * @part info - The range text (`start-end / total`) on wide screens.
 * @part info-responsive - The range text on small screens (below 640px).
 * @part first-prompt - The "first page" button.
 * @part prev-prompt - The "previous page" button.
 * @part next-prompt - The "next page" button.
 * @part last-prompt - The "last page" button.
 */
@Component({
  tag: 'scale-pagination',
  styleUrl: 'pagination.css',
  shadow: true,
})
export class Pagination {
  /* 1. Host HTML Element */
  @Element() hostElement: HTMLElement;

  /* 2. State Variables (alphabetical) */

  /* 3. Public Properties (alphabetical) */
  /** @deprecated Use `hideBorder`. */
  @Prop() hideBorders?: boolean = false;
  /** (optional) Set to `true` to hide the top and bottom borders, for example when the pagination is in a card or below a table. */
  @Prop() hideBorder?: boolean = false;
  /** (optional) Number of elements on each page. The buttons move `startElement` by this number. */
  @Prop() pageSize?: number = 10;
  /** (optional) Zero-based index of the first element on the current page. The component changes it when the user clicks a button. Set it to show a specific page. */
  @Prop() startElement?: number = 0;
  /** (optional) Total number of elements in all pages. The component uses it for the range text and to disable the next and last buttons. */
  @Prop() totalElements?: number = 1;
  /** (optional) Injected styles */
  @Prop() styles?: string;
  /** @deprecated Use CSS custom properties (for example `--height-button`) to change the size. */
  @Prop() small: boolean = false;
  /** @deprecated Use CSS custom properties (for example `--height-button`) to change the size. */
  @Prop() size: 'small' | 'large';
  /** (optional) Accessible label of the "first page" button. Change it to translate the text. */
  @Prop() ariaLabelFirstPage = 'Go to first page';
  /** (optional) Accessible label of the "next page" button. Change it to translate the text. */
  @Prop() ariaLabelNextPage = 'Go to next page';
  /** (optional) Accessible label of the "previous page" button. Change it to translate the text. */
  @Prop() ariaLabelPreviousPage = 'Go to previous page';
  /** (optional) Accessible label of the "last page" button. Change it to translate the text. */
  @Prop() ariaLabelLastPage = 'Go to last page';

  /* 4. Events (alphabetical) */
  /**
   * Fires when the user clicks a page button.
   * `detail`: `{ startElement, direction }`. `startElement` is the new zero-based index of the first element on the page. `direction` is `FIRST`, `PREVIOUS`, `NEXT` or `LAST`.
   */
  @Event({ eventName: 'scale-pagination' })
  scalePagination: EventEmitter<PaginationEventDetail>;
  /* 5. Private Properties (alphabetical) */
  /** Calculated width of largest text so buttons don't move while changing pages */
  maxWidth: number = 100;

  /* 6. Lifecycle Events (call order) */
  constructor() {}

  componentWillLoad() {
    this.calculateWidth();
  }
  componentWillUpdate() {}
  componentDidRender() {
    if (this.hideBorders !== false) {
      statusNote({
        tag: 'deprecated',
        message:
          'Property "hideBorders" is deprecated. Please use the "hideBorder" property!',
        type: 'warn',
        source: this.hostElement,
      });
    }
    if (this.small !== false) {
      statusNote({
        tag: 'deprecated',
        message: 'Property "small" is deprecated. Please use css overwrite!',
        type: 'warn',
        source: this.hostElement,
      });
    }
    if (this.size) {
      statusNote({
        tag: 'deprecated',
        message: 'Property "size" is deprecated. Please use css overwrite!',
        type: 'warn',
        source: this.hostElement,
      });
    }
  }
  componentDidLoad() {}
  componentDidUpdate() {}
  disconnectedCallback() {}

  /* 7. Listeners */
  @Watch('totalElements')
  calculateWidth() {
    // calculate max possible width
    this.maxWidth = (this.totalElements.toString().length * 3 + 3) * 9;
  }

  /* 8. Public Methods */

  /* 9. Local Methods */
  goFirstPage() {
    this.startElement = 0;
    this.emitUpdate('FIRST');
  }

  goPreviousPage() {
    // Min to prevent going below 0
    this.startElement -= Math.min(this.pageSize, this.startElement);
    this.emitUpdate('PREVIOUS');
  }

  goNextPage() {
    this.startElement += this.pageSize;
    this.emitUpdate('NEXT');
  }

  goLastPage() {
    const p = this.pageSize;
    // Make sure startElement is multiple of pageSize
    this.startElement = Math.ceil((this.totalElements - p) / p) * p;
    this.emitUpdate('LAST');
  }

  emitUpdate(direction: PaginationEventDirection) {
    const data: PaginationEventDetail = {
      startElement: this.startElement,
      currentPage:
        this.pageSize > 0
          ? Math.max(1, Math.floor(this.startElement / this.pageSize) + 1)
          : 1,
      direction,
    };
    emitEvent(this, 'scale-pagination', data);
  }

  /* 10. Render */
  render() {
    const total = this.totalElements;
    const start = total === 0 ? 0 : this.startElement + 1;
    const end = Math.min(this.startElement + this.pageSize, total);
    const isAtStart = start === 1 || total === 0;
    const isAtEnd = end === total;
    return (
      <Host>
        {this.styles && <style>{this.styles}</style>}
        <div part={this.getBasePartMap()} class={this.getCssClassMap()}>
          <div part="info-responsive" class={`${name}__info-responsive`}>
            <span>
              {start}-{end}
            </span>{' '}
            / {total}
          </div>
          <div class={`${name}__button-wrapper`}>
            <div
              part="info"
              class={`${name}__info`}
              style={{ width: `${this.maxWidth}px` }}
            >
              <span>
                {start}-{end}
              </span>{' '}
              / {total}
            </div>
            <button
              class={`${name}__first-prompt`}
              part="first-prompt"
              disabled={isAtStart}
              onClick={() => this.goFirstPage()}
              aria-label={this.ariaLabelFirstPage}
            >
              <scale-icon-navigation-double-left
                size={DEFAULT_ICON_SIZE}
                decorative
              />
            </button>
            <button
              class={`${name}__prev-prompt`}
              part="prev-prompt"
              disabled={isAtStart}
              onClick={() => this.goPreviousPage()}
              aria-label={this.ariaLabelPreviousPage}
            >
              <scale-icon-navigation-left size={DEFAULT_ICON_SIZE} decorative />
            </button>
            <button
              class={`${name}__next-prompt`}
              part="next-prompt"
              disabled={isAtEnd}
              onClick={() => this.goNextPage()}
              aria-label={this.ariaLabelNextPage}
            >
              <scale-icon-navigation-right
                size={DEFAULT_ICON_SIZE}
                decorative
              />
            </button>
            <button
              class={`${name}__last-prompt`}
              part="last-prompt"
              disabled={isAtEnd}
              onClick={() => this.goLastPage()}
              aria-label={this.ariaLabelLastPage}
            >
              <scale-icon-navigation-double-right
                size={DEFAULT_ICON_SIZE}
                decorative
              />
            </button>
          </div>
        </div>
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
    const prefix = mode === 'basePart' ? '' : `${name}--`;

    return classNames(
      name,
      (this.hideBorder || this.hideBorders) && `${prefix}hide-borders`
    );
  }
}
