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

import { h } from '@stencil/core';
import { Cell, getFlexAlignment } from './cell-interface';

// Expected content: boolean, eg `true`

// Options
// style?: string 'switch' | 'checkbox'
// editable?: boolean = false

export const CheckboxCell: Cell = {
  defaults: {
    sortBy: 'number',
  },
  getLongestContent({ rows, columnIndex }) {
    // Skip check as content width is always the same
    return rows[0][columnIndex];
  },
  render: ({ field, content, component, rowIndex, columnIndex }) => {
    const { style = 'checkbox', editable = false, label, textAlign } = field;

    const props = {
      checked: content,
      disabled: !editable,
      label,
    } as any;

    if (editable) {
      props['onScale-change'] = ({ detail }) => {
        // scale-switch sends its state as `value`, scale-checkbox as `checked`
        const value = style === 'switch' ? detail.value : detail.checked;
        // Update rows data
        component.rows[rowIndex][columnIndex] = value;
        // Trigger event
        component.triggerEditEvent(value, rowIndex, columnIndex);
      };
    }

    switch (style) {
      case 'switch':
        return <scale-switch size="small" {...props}></scale-switch>;
      default:
        // 'checkbox'
        // scale-checkbox is a flex column, so text-align does not move it
        return (
          <scale-checkbox
            {...props}
            style={textAlign ? { alignItems: getFlexAlignment(textAlign) } : {}}
          ></scale-checkbox>
        );
    }
  },
};
