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

export interface Cell {
  defaults?: {
    maxWidth?: number;
    minWidth?: number;
    mobileTitle?: boolean;
    resizable?: boolean;
    sortable?: boolean;
    sortBy?: 'number' | 'text' | 'date';
    presort?: boolean;
    presortDirection?: 'ascending' | 'descending';
    stretchWeight?: number;
    textAlign?: 'left' | 'center' | 'right';
    visible?: boolean;
    width?: number;
  };
  getLongestContent?({ rows, columnIndex, field }): any;
  render({
    field,
    content,
    component,
    rowIndex,
    columnIndex,
    isAutoWidthCheck,
    localization,
  }): HTMLElement;
}

const FLEX_ALIGNMENT = {
  left: 'flex-start',
  center: 'center',
  right: 'flex-end',
};

/**
 * Maps the `textAlign` field option to a flex alignment value, for cell
 * content that is laid out with flexbox (where `text-align` has no effect).
 * Returns `undefined` when the option is not set, so the default layout stays.
 */
export const getFlexAlignment = (textAlign?: string): string | undefined =>
  FLEX_ALIGNMENT[textAlign];
