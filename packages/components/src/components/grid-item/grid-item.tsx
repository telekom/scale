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

import { Component, Prop, h, Host, Element } from '@stencil/core';
import {
  createBreakpointValuedProp,
  createCssVariables,
} from '../grid/valuesTransformation';

/**
 * Grid item is one cell of a `scale-grid`. Use it only as a direct child of `scale-grid`.
 * The responsive props take a comma-separated list of values for the breakpoints `sm,md,lg,xl,xxl`, for example `size="4,4,8"`. An empty or missing value takes the value of the previous breakpoint.
 * The component has no shadow DOM. When `size` or `offset` changes, the layout updates.
 *
 * @slot - The content of the grid cell.
 */
@Component({
  tag: 'scale-grid-item',
  shadow: false,
})
export class GridItem {
  @Element() hostElement: HTMLElement;

  /** (optional) Number of columns that the item spans, per breakpoint, comma-separated (`sm,md,lg,xl,xxl`), for example `4,4,8`. Default: `4`. */
  @Prop() size?: string;

  /** (optional) Grid column line where the item starts (1 is the first column), per breakpoint, comma-separated (`sm,md,lg,xl,xxl`), for example `1,3,5`. Default: `auto`. */
  @Prop() offset?: string;

  render() {
    const style = createCssVariables([
      createBreakpointValuedProp('size', this.size),
      createBreakpointValuedProp('offset', this.offset),
    ]);
    return (
      <Host style={style}>
        <slot />
      </Host>
    );
  }
}
