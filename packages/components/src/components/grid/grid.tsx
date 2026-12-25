/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */

import { Component, h, Host, Element, Prop } from '@stencil/core';
import {
  createBreakpointValuedProp,
  createCssVariables,
} from './valuesTransformation';

/**
 * Grid is a responsive CSS grid container for page layout. Put `scale-grid-item` elements as children.
 * The default grid has 4 columns (sm), 8 (md, from 640px) and 16 (lg and up, from 1040px).
 * The responsive props take a comma-separated list of values for the breakpoints `sm,md,lg,xl,xxl`, for example `columns="4,8,12"`. An empty or missing value takes the value of the previous breakpoint.
 * The grid styles come from the global Scale CSS. The component has no shadow DOM.
 * The component writes the props as CSS custom properties to its `style` attribute. When a prop changes, the layout updates.
 *
 * @slot - The `scale-grid-item` children.
 */
@Component({
  tag: 'scale-grid',
  shadow: false,
})
export class Grid {
  @Element() hostElement: HTMLElement;

  /** (optional) Number of columns per breakpoint, comma-separated (`sm,md,lg,xl,xxl`), for example `4,8,16`. Default: `4,8,16,16,16`. */
  @Prop() columns?: string;

  /** (optional) Gap between columns (CSS `column-gap`) per breakpoint, comma-separated (`sm,md,lg,xl,xxl`), for example `16px,32px`. Default: `2em`. */
  @Prop() gutterY?: string;

  /** (optional) Gap between rows (CSS `row-gap`) per breakpoint, comma-separated (`sm,md,lg,xl,xxl`), for example `16px,32px`. Default: `2em`. */
  @Prop() gutterX?: string;

  /** (optional) Left and right padding of the grid per breakpoint, comma-separated (`sm,md,lg,xl,xxl`), for example `16px,16px,24px`. Default: `1em` (sm, md) and `1.5em` (lg and up). */
  @Prop() spacing?: string;

  /** (optional) Maximum width of the grid, as CSS length (for example `1200px`). It applies only at the `xxl` breakpoint (from 1680px). Default: `1504px`. Not responsive. */
  @Prop() maxWidth?: string;

  render() {
    const style = createCssVariables([
      createBreakpointValuedProp('columns', this.columns),
      createBreakpointValuedProp('gutter-y', this.gutterY),
      createBreakpointValuedProp('gutter-x', this.gutterX),
      createBreakpointValuedProp('spacing', this.spacing),
    ]);
    if (this.maxWidth) {
      style['--max-width'] = this.maxWidth;
    }
    return (
      <Host style={style}>
        <slot />
      </Host>
    );
  }
}
