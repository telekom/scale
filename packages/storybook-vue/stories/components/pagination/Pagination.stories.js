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
    styles: { control: false },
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
