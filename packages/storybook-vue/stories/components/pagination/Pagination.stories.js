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

import { withArgs } from '../../../.storybook/story-helpers.js';
import { stencilComponent } from '../../../.storybook/addons/stencil-docs/vue.js';

const ScalePagination = stencilComponent('scale-pagination', {
  props: {
    // Story default that differs from the component default.
    size: { type: String, default: 'large' },
  },
});

export default {
  title: 'Components/Pagination',
  component: ScalePagination,
  argTypes: {
    hideBorders: {
      table: {
        type: { summary: 'Boolean' },
        defaultValue: { summary: false },
      },
      description: `(optional) Deprecated; hideBorder should replace hideBorders`,
      control: { type: 'boolean' },
    },
    hideBorder: {
      table: {
        type: { summary: 'Boolean' },
        defaultValue: { summary: false },
      },
      description: `(optional) Set to true to hide top and bottom borders`,
      control: { type: 'boolean' },
    },
    pageSize: {
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: 10 },
      },
      description: `(optional) Set number of rows/elements to show per page`,
      control: { type: null },
    },
    startElement: {
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: 0 },
      },
      description: `(optional) Index of first element to display`,
      control: { type: null },
    },
    totalElements: {
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: 1 },
      },
      description: `(optional) Total number of rows/elements used to calculate page displays`,
      control: { type: null },
    },
    styles: {
      table: {
        type: { summary: 'string' },
      },
      description: `(optional) Injected styles`,
      control: { type: null },
    },
    small: {
      table: {
        type: { summary: 'boolean' },
      },
      description: `(optional) DEPRECATED - css overwrite should replace small`,
      control: { type: null },
    },
    size: {
      table: {
        type: { summary: 'string' },
      },
      description: `(optional) DEPRECATED -  css overwrite should replace size`,
      control: { type: null },
    },
    ariaLabelFirstPage: {
      table: {
        type: { summary: 'string' },
      },
      description: `(optional) translation to 'Go to first page'`,
      control: { type: null },
    },
    ariaLabelNextPage: {
      table: {
        type: { summary: 'string' },
      },
      description: `(optional) translation to 'Go to next page'`,
      control: { type: null },
    },
    ariaLabelPreviousPage: {
      table: {
        type: { summary: 'string' },
      },
      description: `(optional) translation to 'Go to previous page'`,
      control: { type: null },
    },
    ariaLabelLastPage: {
      table: {
        type: { summary: 'string' },
      },
      description: `(optional) translation to 'Go to last page'`,
      control: { type: null },
    },
  },
};

const Template = (args, { argTypes }) => ({
  components: { ScalePagination },
  props: {
    ...ScalePagination.props,
  },
  template: `
    <scale-pagination
    :hide-borders="hideBorders"
    :hide-border="hideBorder"
    :page-size="pageSize"
    :start-element="startElement"
    :total-elements="totalElements"
    :aria-label-first-page="ariaLabelFirstPage"
    :aria-label-last-page="ariaLabelLastPage"
    :aria-label-previous-page="ariaLabelPreviousPage"
    :aria-label-next-page="ariaLabelNextPage"
    :styles="styles"
  >
  </scale-pagination>
        `,
});

const TemplateEmbedded = (args, { argTypes }) => ({
  components: { ScalePagination },
  props: {
    ...ScalePagination.props,
  },
  template: `
  <div style="border: 1px solid #000; display: flex; align-items: center;  overflow: auto;">
    <scale-pagination
        :hide-borders="hideBorders"
        :hide-border="hideBorder"
        :page-size="pageSize"
        :start-element="startElement"
        :total-elements="totalElements"
        :styles="styles"
    >
    </scale-pagination>
  </div>`,
});

export const Standard = {
  name: 'Standard',
  args: {
    pageSize: 10,
    startElement: 100,
    totalElements: 200,
  },
  render: withArgs(Template),
};

export const HiddenBorders = {
  name: 'Hidden Borders',
  args: {
    pageSize: 5,
    startElement: 100,
    totalElements: 200,
    hideBorder: true,
  },
  render: withArgs(Template),
};

export const TranslatedAriaLabels = {
  name: 'Translated Aria Labels',
  args: {
    pageSize: 10,
    startElement: 100,
    totalElements: 200,
    ariaLabelFirstPage: 'Zur ersten Seite',
    ariaLabelLastPage: 'Zur letzten Seite',
    ariaLabelPreviousPage: 'Zur vorigen Seite',
    ariaLabelNextPage: 'Zur nächsten Seite',
  },
  render: withArgs(Template),
};
