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

const ScaleDataGrid = stencilComponent('scale-data-grid');

export default {
  title: 'Components/Data Grid',
  component: ScaleDataGrid,
  argTypes: {
    fields: {
      table: {
        type: { summary: 'array' },
      },
      description: `(required) Input fields config array`,
      control: { type: null },
    },
    rows: {
      table: {
        type: { summary: 'array' },
      },
      description: `(required) Input data array`,
      control: { type: null },
    },
    freezeHeader: {
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: false },
      },
      description: `(optional) Freeze header row from scrolling`,
      control: { type: null },
    },
    visible: {
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: true },
      },
      description: `(optional) Set to false to hide table, used for nested tables to re-render upon toggle`,
      control: { type: null },
    },
    heading: {
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: '' },
      },
      description: `(optional) Heading string`,
      control: { type: null },
    },
    sortableColumnTitle: {
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'Activate to sort column' },
      },
      description: `(optional) Title for sortable columns`,
      control: { type: null },
    },
    height: {
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'auto' },
      },
      description: `(optional) Set static table height, by default will auto-resize`,
      control: { type: null },
    },
    hideBorder: {
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: false },
      },
      description: `(optional) Set to true to remove border`,
      control: { type: null },
    },
    hideHeader: {
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: false },
      },
      description: `(optional) Set to true to hide header row`,
      control: { type: null },
    },
    hideInfo: {
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: false },
      },
      description: `(optional) Set to true to remove info footer block including pagination and selection status`,
      control: { type: null },
    },
    hideMenu: {
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: false },
      },
      description: `(optional) Set to true to hide settings menu`,
      control: { type: null },
    },
    numbered: {
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: false },
      },
      description: `(optional) Set to true to add numbers column`,
      control: { type: null },
    },
    pageSize: {
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: Infinity },
      },
      description: `(optional) Set number of rows to display per pagination page`,
      control: { type: null },
    },
    selectable: {
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: false },
      },
      description: `(optional) Set to true to add selection column`,
      control: { type: null },
    },
    localization: {
      table: {
        type: { summary: 'object' },
      },
      description: `(optional) localization object for sort by, toogle visibility, select/deselect all, table settings, expand/collapse buttons. The default value is English. To provide localization, use object with next keys: 'sortBy', 'toggle', 'select', 'tableOptions', 'expand', 'collapse'`,
      control: { type: null },
    },
    shadeAlternate: {
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: false },
      },
      description: `(optional) Shade every second row darker`,
      control: { type: null },
    },
    styles: {
      table: {
        type: { summary: 'string' },
      },
      description: `(optional) Injected styles`,
      control: { type: null },
    },
    selection: {
      name: `[readonly] selection`,
      table: {
        type: { summary: 'array' },
      },
      description: `Read-only selection array - populated with raw data from selected rows. Note needs selectable set to true`,
      control: { type: null },
    },
  },
};

// The Storybook 6 page wrote these examples as HTML strings with an inline
// <script> that sets the complex data grid properties. Vue 2 kept the <script>
// element in the rendered DOM, so the browser ran it. The Vue 3 template
// compiler removes <script> elements. legacyHtmlStory renders the markup
// without them and appends each script to the story root again after mount,
// so it runs at the same time and the DOM stays the same.
// The browser parses the markup (no regex), so all <script> elements are
// found, whatever their case or attributes.
const splitScripts = (html) => {
  const holder = document.createElement('template');
  holder.innerHTML = html;
  const scripts = [...holder.content.querySelectorAll('script')].map(
    (element) => {
      element.remove();
      return {
        attrs: [...element.attributes].map(({ name, value }) => [name, value]),
        code: element.text,
      };
    }
  );
  return { template: holder.innerHTML, scripts };
};
const legacyHtmlStory = (html) => ({
  render: () => {
    const { template, scripts } = splitScripts(html);
    return {
      template,
      mounted() {
        for (const { attrs, code } of scripts) {
          const script = document.createElement('script');
          attrs.forEach(([name, value]) => script.setAttribute(name, value));
          script.text = code;
          this.$el.appendChild(script);
        }
      },
    };
  },
  parameters: { docs: { source: { code: html, language: 'html' } } },
});

const Template = (args, { argTypes }) => ({
  components: { ScaleDataGrid },
  props: ScaleDataGrid.props,
  template: `
    <ScaleDataGrid
      :fields="fields"
      :rows="rows"
      :freeze-header="freezeHeader"
      :visible="visible"
      :heading="heading"
      :sortable-column-title="sortableColumnTitle"
      :height="height"
      :hide-border="hideBorder"
      :hide-header="hideHeader"
      :hide-info="hideInfo"
      :hide-menu="hideMenu"
      :numbered="numbered"
      :page-size="pageSize"
      :selectable="selectable"
      :localization="localization"
      :shade-alternate="shadeAlternate"
      :styles="styles"
    >
    </ScaleDataGrid>
  `,
});

export const Standard = {
  name: 'Standard',
  args: {
    heading: 'Default',
    fields: [
      {
        type: 'number',
        label: 'ID',
      },
      {
        type: 'text',
        label: 'Name',
        sortable: true,
      },
      {
        type: 'date',
        label: 'Time',
        stretchWeight: 1,
      },
    ],
    rows: [
      [1, 'John', '12:30'],
      [2, 'Mary', '2:12'],
      [3, 'Patek', '16:01'],
      [4, 'Heidi', '3:15'],
      [5, 'Muhammad', '21:45'],
    ],
    localization: {
      sortBy: 'Sort By',
      toggle: 'Toogle Visibility',
      select: 'Select / Deselect All',
    },
  },
  render: withArgs(Template),
};

export const ActionsCell = {
  name: 'Actions Cell',
  ...legacyHtmlStory(
    `<content>
    <scale-data-grid id="actions-example" hide-menu></scale-data-grid>
    <script type="application/javascript">
    {
        const dataGrid = document.querySelector('#actions-example');
        dataGrid.fields = [
            {
                type: 'actions',
                label: 'Actions (secondary)',
            },
        ];
        dataGrid.rows = [
            [
                [{ label: 'edit', variant: 'secondary', onClick: () => {} }],
            ],
            [
                [{ label: 'edit', variant: 'secondary', onClick: () => {} }],
            ]
        ];
    }
    </script>
</content>`
  ),
};

export const CheckboxCell = {
  name: 'Checkbox Cell',
  ...legacyHtmlStory(
    `<content>
    <scale-data-grid id="checkbox-example" hide-menu></scale-data-grid>
    <script type="application/javascript">
    {
        const dataGrid = document.querySelector('#checkbox-example');
        dataGrid.fields = [
            {
                type: 'checkbox',
                label: 'Checkbox',
                style: 'checkbox',
            },
            {
                type: 'checkbox',
                label: 'Switch',
                style: 'switch',
            },
            {
                type: 'checkbox',
                label: 'Editable Checkbox',
                style: 'checkbox',
                editable: true,
                sortable: true,
            },
            {
                type: 'checkbox',
                label: 'Editable Switch',
                style: 'switch',
                editable: true,
                sortable: true,
            },
        ];
        dataGrid.rows = [
            [true, false, true, true],
            [true, true, true, false],
            [false, true, false, false],
            [false, false, false, true]
        ];
    }
    </script>
</content>`
  ),
};

export const EmailCell = {
  name: 'Email Cell',
  ...legacyHtmlStory(
    `<content>
    <scale-data-grid id="email-example" hide-menu></scale-data-grid>
    <script type="application/javascript">
    {
        const dataGrid = document.querySelector('#email-example');
        dataGrid.fields = [
            {
                type: 'email',
                label: 'Email',
            }
        ];
        dataGrid.rows = [
            ['mailto:testuser_1@domain.org'],
            ['mailto:testuser_2@domain.org',]
        ];
    }
    </script>
</content>`
  ),
};

export const DateCell = {
  name: 'Date Cell',
  ...legacyHtmlStory(
    `<content>
    <scale-data-grid id="date-example" hide-menu></scale-data-grid>
    <script type="application/javascript">
    {
        const dataGrid = document.querySelector('#date-example');
        dataGrid.fields = [
            {
                type: 'date',
                label: 'Time',
            },
            {
                type: 'date',
                label: 'Date',
            },
        ];
        dataGrid.rows = [
            ['00:00:20', 'Mon Aug 05'],
            ['17:24', '12/10/2020'],
        ];
    }
    </script>
</content>`
  ),
};

export const GraphCell = {
  name: 'Graph Cell',
  ...legacyHtmlStory(
    `<content>
    <scale-data-grid id="graph-example" hide-menu></scale-data-grid>
    <script type="application/javascript">
    {
        const dataGrid = document.querySelector('#graph-example');
        dataGrid.fields = [
            {
                type: 'graph',
                label: 'Progress',
            },
            {
                type: 'graph',
                label: 'Bar',
                style: 'bar',
                max: 20000,
            },
        ];
        dataGrid.rows = [
            [87, 1020],
            [100, 15034],
            [12, 19209],
            [34, 89],
        ];
    }
    </script>
</content>`
  ),
};

export const HTMLCell = {
  name: 'HTML Cell',
  ...legacyHtmlStory(
    `<content>
    <scale-data-grid id="html-example" hide-menu></scale-data-grid>
    <script type="application/javascript">
    {
        const dataGrid = document.querySelector('#html-example');
        dataGrid.fields = [
            {
                type: 'html',
                label: 'HTML',
            },
        ];
        dataGrid.rows = [
            [document.createElement('scale-icon-service-support')],
            [document.createElement('scale-icon-service-settings')],
            [document.createElement('scale-icon-service-services')],
            [document.createElement('scale-icon-service-devices-service')],
        ];
    }
    </script>
</content>`
  ),
};

export const LinkCell = {
  name: 'Link Cell',
  ...legacyHtmlStory(
    `<content>
    <scale-data-grid id="link-example" hide-menu></scale-data-grid>
    <script type="application/javascript">
    {
        const dataGrid = document.querySelector('#link-example');
        dataGrid.fields = [
            {
                type: 'link',
                label: 'Https link',
            },
            {
                type: 'link',
                label: 'Http link',
            },
        ];
        dataGrid.rows = [
            ['https://www.google.com', 'http://www.google.com'],
            ['https://example.com', 'http://example.com'],
        ];
    }
    </script>
</content>`
  ),
};

export const NumberCell = {
  name: 'Number Cell',
  ...legacyHtmlStory(
    `<content>
    <scale-data-grid id="number-example" hide-menu></scale-data-grid>
    <script type="application/javascript">
    {
        const dataGrid = document.querySelector('#number-example');
        dataGrid.fields = [
            {
                type: 'number',
                label: 'Default',
            },
            {
                type: 'number',
                label: 'Precision',
                precision: 2,
            },
            {
                type: 'number',
                label: 'Currency',
                precision: 2,
                decimalSymbol: ',',
                groupSymbol: '.',
                prefix: '$',
                suffix: ' USD',
            },
        ];
        dataGrid.rows = [
            [11, 11, 11],
            [126.3, 126.3, 126.3],
            [0.032, 0.032, 0.032],
            [123045, 123045, 123045],
        ];
    }
    </script>
</content>`
  ),
};

export const SelectCell = {
  name: 'Select Cell',
  ...legacyHtmlStory(
    `<content>
    <scale-data-grid id="select-example" hide-menu></scale-data-grid>
    <script type="application/javascript">
    {
        const dataGrid = document.querySelector('#select-example');
        dataGrid.fields = [
            {
                type: 'select',
                label: 'Select',
                options: ['Apple', 'Orange', 'Banana'],
            },
            {
                type: 'select',
                label: 'Options',
                options: ['Apple', 'Orange', 'Banana'],
                editable: true,
            },
        ];
        dataGrid.rows = [
            ['Apple', 'Orange'],
            ['Orange', 'Apple'],
            ['Banana', 'Banana'],
            ['Apple', 'Orange']
        ];
    }
    </script>
</content>`
  ),
};

export const TagsCell = {
  name: 'Tags Cell',
  ...legacyHtmlStory(
    `<content>
    <scale-data-grid id="tags-example" hide-menu></scale-data-grid>
    <script type="application/javascript">
    {
        const dataGrid = document.querySelector('#tags-example');
        dataGrid.fields = [
            {
                type: 'tags',
                label: 'Fruits',
            },
            {
                type: 'tags',
                label: 'Vegetables',
            },
        ];
        dataGrid.rows = [
            ['Apple, Banana', 'Tomato, Cucumber'],
            ['Strawberry', 'Aubergine, Carrot, Celery'],
            ['Orange, Lemon, Watermelon', 'Pizza'],
        ];
    }
    </script>
</content>`
  ),
};

export const TelephoneCell = {
  name: 'Telephone Cell',
  ...legacyHtmlStory(
    `<content>
    <scale-data-grid id="telephone-example" hide-menu></scale-data-grid>
    <script type="application/javascript">
    {
        const dataGrid = document.querySelector('#telephone-example');
        dataGrid.fields = [
            {
                type: 'telephone',
                label: 'Telephone Number',
            }
        ];
        dataGrid.rows = [
            ['tel:+0011122223333'],
            ['tel:+0011122223333',]
        ];
    }
    </script>
</content>`
  ),
};

export const TextCell = {
  name: 'Text Cell',
  ...legacyHtmlStory(
    `<content>
    <scale-data-grid id="text-example" hide-menu></scale-data-grid>
    <script type="application/javascript">
    {
        const dataGrid = document.querySelector('#text-example');
        dataGrid.fields = [
            {
                type: 'text',
                label: 'Title h5 + Prefix',
                variant: 'h5',
                iconPrefix: 'action-logout',
            },
            {
                type: 'text',
                label: 'Body + Suffix',
                iconSuffix: 'action-mute',
            },
            {
                type: 'text',
                label: 'Sortable',
                sortable: true,
            },
            {
                type: 'text',
                label: 'Editable',
                editable: true,
            },
        ];
        dataGrid.rows = [
            ['Row lorem title', 'Lorem ipsum dolor sit amet', 'Row lorem title', 'Lorem ipsum dolor sit amet'],
            ['Dolor sit amet', 'Quasi architecto beatae vitae', 'Dolor sit amet', 'Quasi architecto beatae vitae'],
            ['Sed quia non', 'Ut enim ad minima veniam', 'Sed quia non', 'Ut enim ad minima veniam'],
        ];
    }
    </script>
</content>`
  ),
};

export const FreezeHeader = {
  name: 'Freeze Header',
  ...legacyHtmlStory(
    `<content>
    <scale-data-grid
        id="freeze-header-example"
        hide-menu
        height="300px"
        freeze-header
    ></scale-data-grid>
    <script type="application/javascript">
    {
        const dataGrid = document.querySelector('#freeze-header-example');
        dataGrid.fields = [
            {
                type: 'text',
                label: 'Name',
            },
            {
                type: 'checkbox',
                label: 'Toggle',
                style: 'switch',
            },
        ];
        dataGrid.rows = [
            ['Graham Ross', true],
            ['Ina Burks', true],
            ['Lee Jackson', false],
            ['Regina Cain', false],
            ['Cameran Gordon', false],
            ['Geoffrey Padilla', false],
            ['Rajah Oliver', true],
            ['Maggie Reid', true],
            ['Dean Lawson', false],
            ['Kylynn Weaver', false],
            ['Justine Mcdowell', true],
            ['Stephen Good', true],
            ['Quyn Snow', false],
            ['Hakeem Stephens', false],
            ['Lyle Owen', true],
            ['Isaac Mcfadden', false],
            ['Cheyenne Jordan', true],
            ['Brock Griffin', true],
            ['Thor Riddle', false],
            ['Calvin Bishop', false],
            ['Deanna Daniels', false],
            ['Alexander Chambers', false],
            ['Orli Hurley', false],
            ['Carson Ewing', false],
            ['Gil Sweeney', false],
            ['Lars Franks', true],
            ['Kane Cortez', true],
            ['Abbot Massey', false],
            ['Jenette Gill', true],
            ['Heather Greer', true],
            ['Linus Mooney', false],
            ['Illana Waters', true],
            ['Ariel Foley', false],
            ['Yolanda Alvarado', true],
            ['Julie Brown', true],
            ['Odessa Love', true],
            ['Nehru Baird', false],
            ['Paki Osborn', false],
            ['Roary Shields', true],
            ['Myles Hess', true],
            ['Hannah Britt', false],
            ['Eden Crane', false],
            ['Dominique Anderson', false],
            ['Cecilia Sawyer', false],
            ['Lucas Daugherty', false],
            ['Lee Wheeler', false],
            ['Kimberly Gibbs', false],
            ['Uta Hampton', false],
            ['Kadeem Gillespie', false],
            ['Ina Salas', false],
            ['Lucas Finley', false],
            ['Adrian Grimes', true],
            ['Hilel Hurley', false],
            ['Holmes Thornton', true],
            ['Irma Gonzales', false],
            ['Molly Burgess', true],
            ['Martha Walker', false],
            ['Jenette Bass', true],
            ['Kyra Fields', true],
            ['Kareem Irwin', false],
            ['Kirk Santos', false],
            ['Warren Stokes', false],
            ['Noelle Joseph', false],
            ['Katelyn Hopper', true],
            ['Cruz Rocha', true],
            ['Armand Carrillo', true],
            ['Travis Molina', false],
            ['Adrienne Hopper', true],
            ['Merritt Hardin', true],
            ['Randall Copeland', false],
            ['Hope Bass', false],
            ['Hollee Gates', true],
            ['Nathaniel Sherman', true],
            ['Devin Mosley', false],
            ['Candice Wynn', true],
            ['Kaye Herman', false],
            ['Patience Jacobs', false],
            ['Philip Langley', true],
            ['Ainsley Acosta', true],
            ['Gary Rose', false],
            ['Melissa Sawyer', true],
            ['Rama Odom', false],
            ['Malcolm Roth', true],
            ['Sage Mullen', true],
            ['Elton Frank', true],
            ['Hilda Pearson', true],
            ['Justine Stark', true],
            ['Hasad Long', false],
            ['Heather Watson', false],
            ['Elliott Schwartz', true],
            ['Hannah Hobbs', true],
            ['Maisie Reid', true],
            ['Yuli Kramer', false],
            ['Signe Holmes', false],
            ['George Terry', false],
            ['Lacota Logan', false],
            ['Carlos Franco', true],
            ['Xandra Terry', false],
            ['Myles Butler', true],
            ['Hunter Salazar', false],
        ];
    }
    </script>
</content>`
  ),
};

export const Heading = {
  name: 'Heading',
  ...legacyHtmlStory(
    `<content>
    <scale-data-grid
        id="heading-example"
        heading="Data Grid Heading"
    ></scale-data-grid>
    <script type="application/javascript">
    {
        const dataGrid = document.querySelector('#heading-example');
        dataGrid.fields = [
            {
                type: 'text',
                label: 'Name',
            },
            {
                type: 'checkbox',
                label: 'Toggle',
                style: 'switch',
            },
        ];
        dataGrid.rows = [
            ['Adrienne Hopper', true],
            ['Merritt Hardin', true],
            ['Randall Copeland', false],
            ['Hope Bass', false],
        ];
    }
    </script>
</content>`
  ),
};

export const HideExtras = {
  name: 'Hide Extras',
  ...legacyHtmlStory(
    `<content>
    <scale-data-grid
        id="hide-extras-example"
        hide-border
        hide-header
        hide-info
        hide-menu
        shade-alternate="false"
    ></scale-data-grid>
    <script type="application/javascript">
    {
        const dataGrid = document.querySelector('#hide-extras-example');
        dataGrid.fields = [
            {
                type: 'text',
                label: 'Name',
            },
            {
                type: 'checkbox',
                label: 'Toggle',
                style: 'switch',
            },
        ];
        dataGrid.rows = [
            ['Adrienne Hopper', true],
            ['Merritt Hardin', true],
            ['Randall Copeland', false],
            ['Hope Bass', false],
        ];
    }
    </script>
</content>`
  ),
};

export const Numbered = {
  name: 'Numbered',
  ...legacyHtmlStory(
    `<content>
    <scale-data-grid
        id="numbered-example"
        numbered
        hide-menu
    ></scale-data-grid>
    <script type="application/javascript">
    {
        const dataGrid = document.querySelector('#numbered-example');
        dataGrid.fields = [
            {
                type: 'text',
                label: 'Name',
            },
            {
                type: 'checkbox',
                label: 'Toggle',
                style: 'switch',
            },
        ];
        dataGrid.rows = [
            ['Adrienne Hopper', true],
            ['Merritt Hardin', true],
            ['Randall Copeland', false],
            ['Hope Bass', false],
        ];
    }
    </script>
</content>`
  ),
};

export const Pagination = {
  name: 'Pagination',
  ...legacyHtmlStory(
    `<content>
    <scale-data-grid
        id="pagination-example"
        heading="Pagination Example"
        numbered
        selectable
        page-size="5"
    ></scale-data-grid>
    <script type="application/javascript">
    {
        const dataGrid = document.querySelector('#pagination-example');
        dataGrid.fields = [
            {
                type: 'text',
                label: 'Name',
                sortable: true,
            },
            {
                type: 'checkbox',
                label: 'Toggle',
                style: 'switch',
                sortable: true,
            },
        ];
        dataGrid.rows = [
            ['Hilel Hurley', false],
            ['Holmes Thornton', true],
            ['Irma Gonzales', false],
            ['Molly Burgess', true],
            ['Martha Walker', false],
            ['Jenette Bass', true],
            ['Kyra Fields', true],
            ['Kareem Irwin', false],
            ['Kirk Santos', false],
            ['Warren Stokes', false],
            ['Noelle Joseph', false],
            ['Katelyn Hopper', true],
            ['Cruz Rocha', true],
            ['Armand Carrillo', true],
            ['Travis Molina', false],
            ['Adrienne Hopper', true],
            ['Merritt Hardin', true],
            ['Randall Copeland', false],
            ['Hope Bass', false],
            ['Hollee Gates', true],
            ['Nathaniel Sherman', true],
            ['Devin Mosley', false],
            ['Candice Wynn', true],
            ['Kaye Herman', false],
            ['Patience Jacobs', false],
            ['Philip Langley', true],
            ['Ainsley Acosta', true],
            ['Gary Rose', false],
            ['Melissa Sawyer', true],
            ['Rama Odom', false],
            ['Malcolm Roth', true],
            ['Sage Mullen', true],
            ['Elton Frank', true],
            ['Hilda Pearson', true],
            ['Justine Stark', true],
            ['Hasad Long', false],
            ['Heather Watson', false],
            ['Elliott Schwartz', true],
            ['Hannah Hobbs', true],
            ['Maisie Reid', true],
            ['Yuli Kramer', false],
            ['Signe Holmes', false],
            ['George Terry', false],
            ['Lacota Logan', false],
            ['Carlos Franco', true],
            ['Xandra Terry', false],
            ['Myles Butler', true],
            ['Hunter Salazar', false],
        ];
    }
    </script>
</content>`
  ),
};

export const SelectionExport = {
  name: 'Selection Export',
  ...legacyHtmlStory(
    `<content>
    <div aria-live="polite" id="selection-export-live" style="margin-top:8px; text-align:center;"></div>
    <scale-data-grid
        id="selection-export-example"
        heading="Selection Example"
        numbered
        selectable
        page-size="5"
    >
        <scale-button id="export-btn">
            Export Selection!
        </scale-button>
    </scale-data-grid>
    <script type="application/javascript">
    {
        const dataGrid = document.querySelector('#selection-export-example');
        dataGrid.fields = [
            {
                type: 'text',
                label: 'Name',
                sortable: true,
            },
            {
                type: 'checkbox',
                label: 'Toggle',
                style: 'switch',
                sortable: true,
            },
        ];
        dataGrid.rows = [
            ['Hilel Hurley', false],
            ['Holmes Thornton', true],
            ['Irma Gonzales', false],
            ['Molly Burgess', true],
            ['Martha Walker', false],
            ['Jenette Bass', true],
            ['Kyra Fields', true],
            ['Kareem Irwin', false],
            ['Kirk Santos', false],
            ['Warren Stokes', false],
            ['Noelle Joseph', false],
            ['Katelyn Hopper', true],
            ['Cruz Rocha', true],
            ['Armand Carrillo', true],
            ['Travis Molina', false],
            ['Adrienne Hopper', true],
            ['Merritt Hardin', true],
            ['Randall Copeland', false],
        ];
        document.getElementById("export-btn").addEventListener('click', () => {
            document.querySelector('#selection-export-live').innerText=document.querySelector('#selection-export-example').selection.length + ' rows selected for export'
        });
    }
    </script>
</content>`
  ),
};

export const ColumnStretch = {
  name: 'Column Stretch',
  ...legacyHtmlStory(
    `<content>
    <scale-data-grid heading="Column Stretch" id="column-stretch-example"></scale-data-grid>
    <script type="application/javascript">
    {
        const dataGrid = document.querySelector('#column-stretch-example');
        dataGrid.fields = [
            {
                type: 'text',
                label: 'Name',
                stretchWeight: 1,
            },
            {
                type: 'number',
                label: 'ID',
            },
            {
                type: 'date',
                label: 'Time',
            },
        ];
        dataGrid.rows = [
            ['John', 1, '12:30'],
            ['Mary', 2, '2:12'],
            ['Patek', 3, '16:01'],
            ['Heidi', 4, '3:15'],
            ['Muhammad', 5, '21:45'],
        ];
    }
    </script>
</content>`
  ),
};

export const ShowMore = {
  name: 'Show More',
  ...legacyHtmlStory(
    `<content style="display: block;">
    <scale-data-grid
        id="show-more-example"
        heading="Show More"
        numbered
        hide-info
    ></scale-data-grid>
    <scale-button
        id="show-more-example-button"
        size="small"
        style="display: block; width: 128px; margin: 20px auto;"
        variant="secondary"
    >Show More<scale-icon-navigation-collapse-down size="16"></scale-icon-navigation-collapse-down></scale-button>
      <div aria-live="polite" id="show-more-live" style="position: absolute; left: -10000px; overflow: hidden;"></div>
    <script type="application/javascript">
    {
        const data = [
            ['Graham Ross', true],
            ['Ina Burks', true],
            ['Lee Jackson', false],
            ['Regina Cain', false],
            ['Cameran Gordon', false],
            ['Geoffrey Padilla', false],
            ['Rajah Oliver', true],
            ['Maggie Reid', true],
            ['Dean Lawson', false],
            ['Kylynn Weaver', false],
            ['Justine Mcdowell', true],
            ['Stephen Good', true],
            ['Quyn Snow', false],
            ['Hakeem Stephens', false],
            ['Lyle Owen', true],
            ['Isaac Mcfadden', false],
            ['Cheyenne Jordan', true],
            ['Brock Griffin', true],
            ['Thor Riddle', false],
            ['Calvin Bishop', false],
            ['Deanna Daniels', false],
            ['Alexander Chambers', false],
            ['Orli Hurley', false],
            ['Carson Ewing', false],
            ['Gil Sweeney', false],
            ['Lars Franks', true],
            ['Kane Cortez', true],
            ['Abbot Massey', false],
            ['Jenette Gill', true],
            ['Heather Greer', true],
            ['Linus Mooney', false],
            ['Illana Waters', true],
            ['Ariel Foley', false],
            ['Yolanda Alvarado', true],
            ['Julie Brown', true],
            ['Odessa Love', true],
            ['Nehru Baird', false],
            ['Paki Osborn', false],
            ['Roary Shields', true],
            ['Myles Hess', true],
            ['Hannah Britt', false],
            ['Eden Crane', false],
            ['Dominique Anderson', false],
            ['Cecilia Sawyer', false],
            ['Lucas Daugherty', false],
            ['Lee Wheeler', false],
            ['Kimberly Gibbs', false],
            ['Uta Hampton', false],
            ['Kadeem Gillespie', false],
            ['Ina Salas', false],
        ];
        const dataGrid = document.querySelector('#show-more-example');
        dataGrid.fields = [
            {
                type: 'text',
                label: 'Name',
                sortable: true,
            },
            {
                type: 'checkbox',
                label: 'Toggle',
                style: 'switch',
                sortable: true,
            },
        ];
        let showCount = 5;
        dataGrid.rows = data.slice(0, showCount);
        const showMorePrompt = document.querySelector('#show-more-example-button');
        showMorePrompt.addEventListener('click', () => {
            showCount = Math.min(showCount + 5, data.length);
            dataGrid.rows = data.slice(0, showCount);
            document.querySelector('#show-more-live').innerText="5 more rows added, total " + String(dataGrid.rows.length)
        });
    }
    </script>
</content>`
  ),
};

export const Presort = {
  name: 'Presort',
  ...legacyHtmlStory(
    `<content>
      <scale-data-grid heading="Presort" id="presort-example"></scale-data-grid>
      <script type="application/javascript">
        {
          const dataGrid = document.querySelector('#presort-example');
          dataGrid.fields = [
            {
              type: 'text',
              label: 'Name',
              sortable: true,
              presort: true,
              presortDirection: 'descending',
            },
            {
              type: 'checkbox',
              label: 'Toggle',
              style: 'switch',
            },
          ];
          dataGrid.rows = [
            ['Adrienne Hopper', true],
            ['Merritt Hardin', true],
            ['Randall Copeland', false],
            ['Hope Bass', false],
          ];
        }
      </script>
    </content>`
  ),
};
