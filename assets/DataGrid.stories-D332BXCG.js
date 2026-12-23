import{w as Ie,s as Fe}from"./vue-Bqnjz1mc.js";/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */const A=Fe("scale-data-grid"),_e={title:"Components/Data Grid",component:A,argTypes:{styles:{control:!1},selection:{name:"[readonly] selection",control:!1}}},Ue=t=>{const a=document.createElement("template");a.innerHTML=t;const M=[...a.content.querySelectorAll("script")].map(n=>(n.remove(),{attrs:[...n.attributes].map(({name:T,value:r})=>[T,r]),code:n.text}));return{template:a.innerHTML,scripts:M}},e=t=>({render:()=>{const{template:a,scripts:M}=Ue(t);return{template:a,mounted(){for(const{attrs:n,code:T}of M){const r=document.createElement("script");n.forEach(([Oe,We])=>r.setAttribute(Oe,We)),r.text=T,this.$el.appendChild(r)}}}},parameters:{docs:{source:{code:t,language:"html"}}}}),Qe=(t,{argTypes:a})=>({components:{ScaleDataGrid:A},props:A.props,template:`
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
  `}),l={name:"Standard",args:{heading:"Default",fields:[{type:"number",label:"ID"},{type:"text",label:"Name",sortable:!0},{type:"date",label:"Time",stretchWeight:1}],rows:[[1,"John","12:30"],[2,"Mary","2:12"],[3,"Patek","16:01"],[4,"Heidi","3:15"],[5,"Muhammad","21:45"]],localization:{sortBy:"Sort By",toggle:"Toogle Visibility",select:"Select / Deselect All"}},render:Ie(Qe)},s={name:"Actions Cell",...e(`<content>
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
    <\/script>
</content>`)},o={name:"Checkbox Cell",...e(`<content>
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
    <\/script>
</content>`)},i={name:"Email Cell",...e(`<content>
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
    <\/script>
</content>`)},d={name:"Date Cell",...e(`<content>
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
    <\/script>
</content>`)},c={name:"Graph Cell",...e(`<content>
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
    <\/script>
</content>`)},p={name:"HTML Cell",...e(`<content>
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
    <\/script>
</content>`)},u={name:"Link Cell",...e(`<content>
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
    <\/script>
</content>`)},m={name:"Number Cell",...e(`<content>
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
    <\/script>
</content>`)},y={name:"Select Cell",...e(`<content>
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
    <\/script>
</content>`)},h={name:"Tags Cell",...e(`<content>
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
    <\/script>
</content>`)},f={name:"Telephone Cell",...e(`<content>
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
    <\/script>
</content>`)},g={name:"Text Cell",...e(`<content>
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
    <\/script>
</content>`)},b={name:"Freeze Header",...e(`<content>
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
    <\/script>
</content>`)},x={name:"Heading",...e(`<content>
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
    <\/script>
</content>`)},S={name:"Hide Extras",...e(`<content>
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
    <\/script>
</content>`)},G={name:"Numbered",...e(`<content>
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
    <\/script>
</content>`)},w={name:"Pagination",...e(`<content>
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
    <\/script>
</content>`)},H={name:"Selection Export",...e(`<content>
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
    <\/script>
</content>`)},C={name:"Column Stretch",...e(`<content>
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
    <\/script>
</content>`)},v={name:"Show More",...e(`<content style="display: block;">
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
    <\/script>
</content>`)},k={name:"Presort",...e(`<content>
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
      <\/script>
    </content>`)};var B,L,R;l.parameters={...l.parameters,docs:{...(B=l.parameters)==null?void 0:B.docs,source:{originalSource:`{
  name: 'Standard',
  args: {
    heading: 'Default',
    fields: [{
      type: 'number',
      label: 'ID'
    }, {
      type: 'text',
      label: 'Name',
      sortable: true
    }, {
      type: 'date',
      label: 'Time',
      stretchWeight: 1
    }],
    rows: [[1, 'John', '12:30'], [2, 'Mary', '2:12'], [3, 'Patek', '16:01'], [4, 'Heidi', '3:15'], [5, 'Muhammad', '21:45']],
    localization: {
      sortBy: 'Sort By',
      toggle: 'Toogle Visibility',
      select: 'Select / Deselect All'
    }
  },
  render: withArgs(Template)
}`,...(R=(L=l.parameters)==null?void 0:L.docs)==null?void 0:R.source}}};var E,q,D;s.parameters={...s.parameters,docs:{...(E=s.parameters)==null?void 0:E.docs,source:{originalSource:`{
  name: 'Actions Cell',
  ...legacyHtmlStory(\`<content>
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
    <\/script>
</content>\`)
}`,...(D=(q=s.parameters)==null?void 0:q.docs)==null?void 0:D.source}}};var z,P,j;o.parameters={...o.parameters,docs:{...(z=o.parameters)==null?void 0:z.docs,source:{originalSource:`{
  name: 'Checkbox Cell',
  ...legacyHtmlStory(\`<content>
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
    <\/script>
</content>\`)
}`,...(j=(P=o.parameters)==null?void 0:P.docs)==null?void 0:j.source}}};var K,N,J;i.parameters={...i.parameters,docs:{...(K=i.parameters)==null?void 0:K.docs,source:{originalSource:`{
  name: 'Email Cell',
  ...legacyHtmlStory(\`<content>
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
    <\/script>
</content>\`)
}`,...(J=(N=i.parameters)==null?void 0:N.docs)==null?void 0:J.source}}};var O,W,I;d.parameters={...d.parameters,docs:{...(O=d.parameters)==null?void 0:O.docs,source:{originalSource:`{
  name: 'Date Cell',
  ...legacyHtmlStory(\`<content>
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
    <\/script>
</content>\`)
}`,...(I=(W=d.parameters)==null?void 0:W.docs)==null?void 0:I.source}}};var F,_,U;c.parameters={...c.parameters,docs:{...(F=c.parameters)==null?void 0:F.docs,source:{originalSource:`{
  name: 'Graph Cell',
  ...legacyHtmlStory(\`<content>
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
    <\/script>
</content>\`)
}`,...(U=(_=c.parameters)==null?void 0:_.docs)==null?void 0:U.source}}};var Q,Y,V;p.parameters={...p.parameters,docs:{...(Q=p.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  name: 'HTML Cell',
  ...legacyHtmlStory(\`<content>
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
    <\/script>
</content>\`)
}`,...(V=(Y=p.parameters)==null?void 0:Y.docs)==null?void 0:V.source}}};var X,$,Z;u.parameters={...u.parameters,docs:{...(X=u.parameters)==null?void 0:X.docs,source:{originalSource:`{
  name: 'Link Cell',
  ...legacyHtmlStory(\`<content>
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
    <\/script>
</content>\`)
}`,...(Z=($=u.parameters)==null?void 0:$.docs)==null?void 0:Z.source}}};var ee,ae,te;m.parameters={...m.parameters,docs:{...(ee=m.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  name: 'Number Cell',
  ...legacyHtmlStory(\`<content>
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
    <\/script>
</content>\`)
}`,...(te=(ae=m.parameters)==null?void 0:ae.docs)==null?void 0:te.source}}};var ne,re,le;y.parameters={...y.parameters,docs:{...(ne=y.parameters)==null?void 0:ne.docs,source:{originalSource:`{
  name: 'Select Cell',
  ...legacyHtmlStory(\`<content>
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
    <\/script>
</content>\`)
}`,...(le=(re=y.parameters)==null?void 0:re.docs)==null?void 0:le.source}}};var se,oe,ie;h.parameters={...h.parameters,docs:{...(se=h.parameters)==null?void 0:se.docs,source:{originalSource:`{
  name: 'Tags Cell',
  ...legacyHtmlStory(\`<content>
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
    <\/script>
</content>\`)
}`,...(ie=(oe=h.parameters)==null?void 0:oe.docs)==null?void 0:ie.source}}};var de,ce,pe;f.parameters={...f.parameters,docs:{...(de=f.parameters)==null?void 0:de.docs,source:{originalSource:`{
  name: 'Telephone Cell',
  ...legacyHtmlStory(\`<content>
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
    <\/script>
</content>\`)
}`,...(pe=(ce=f.parameters)==null?void 0:ce.docs)==null?void 0:pe.source}}};var ue,me,ye;g.parameters={...g.parameters,docs:{...(ue=g.parameters)==null?void 0:ue.docs,source:{originalSource:`{
  name: 'Text Cell',
  ...legacyHtmlStory(\`<content>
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
    <\/script>
</content>\`)
}`,...(ye=(me=g.parameters)==null?void 0:me.docs)==null?void 0:ye.source}}};var he,fe,ge;b.parameters={...b.parameters,docs:{...(he=b.parameters)==null?void 0:he.docs,source:{originalSource:`{
  name: 'Freeze Header',
  ...legacyHtmlStory(\`<content>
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
    <\/script>
</content>\`)
}`,...(ge=(fe=b.parameters)==null?void 0:fe.docs)==null?void 0:ge.source}}};var be,xe,Se;x.parameters={...x.parameters,docs:{...(be=x.parameters)==null?void 0:be.docs,source:{originalSource:`{
  name: 'Heading',
  ...legacyHtmlStory(\`<content>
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
    <\/script>
</content>\`)
}`,...(Se=(xe=x.parameters)==null?void 0:xe.docs)==null?void 0:Se.source}}};var Ge,we,He;S.parameters={...S.parameters,docs:{...(Ge=S.parameters)==null?void 0:Ge.docs,source:{originalSource:`{
  name: 'Hide Extras',
  ...legacyHtmlStory(\`<content>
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
    <\/script>
</content>\`)
}`,...(He=(we=S.parameters)==null?void 0:we.docs)==null?void 0:He.source}}};var Ce,ve,ke;G.parameters={...G.parameters,docs:{...(Ce=G.parameters)==null?void 0:Ce.docs,source:{originalSource:`{
  name: 'Numbered',
  ...legacyHtmlStory(\`<content>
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
    <\/script>
</content>\`)
}`,...(ke=(ve=G.parameters)==null?void 0:ve.docs)==null?void 0:ke.source}}};var Me,Te,Ae;w.parameters={...w.parameters,docs:{...(Me=w.parameters)==null?void 0:Me.docs,source:{originalSource:`{
  name: 'Pagination',
  ...legacyHtmlStory(\`<content>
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
    <\/script>
</content>\`)
}`,...(Ae=(Te=w.parameters)==null?void 0:Te.docs)==null?void 0:Ae.source}}};var Be,Le,Re;H.parameters={...H.parameters,docs:{...(Be=H.parameters)==null?void 0:Be.docs,source:{originalSource:`{
  name: 'Selection Export',
  ...legacyHtmlStory(\`<content>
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
    <\/script>
</content>\`)
}`,...(Re=(Le=H.parameters)==null?void 0:Le.docs)==null?void 0:Re.source}}};var Ee,qe,De;C.parameters={...C.parameters,docs:{...(Ee=C.parameters)==null?void 0:Ee.docs,source:{originalSource:`{
  name: 'Column Stretch',
  ...legacyHtmlStory(\`<content>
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
    <\/script>
</content>\`)
}`,...(De=(qe=C.parameters)==null?void 0:qe.docs)==null?void 0:De.source}}};var ze,Pe,je;v.parameters={...v.parameters,docs:{...(ze=v.parameters)==null?void 0:ze.docs,source:{originalSource:`{
  name: 'Show More',
  ...legacyHtmlStory(\`<content style="display: block;">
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
    <\/script>
</content>\`)
}`,...(je=(Pe=v.parameters)==null?void 0:Pe.docs)==null?void 0:je.source}}};var Ke,Ne,Je;k.parameters={...k.parameters,docs:{...(Ke=k.parameters)==null?void 0:Ke.docs,source:{originalSource:`{
  name: 'Presort',
  ...legacyHtmlStory(\`<content>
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
      <\/script>
    </content>\`)
}`,...(Je=(Ne=k.parameters)==null?void 0:Ne.docs)==null?void 0:Je.source}}};const Ye=["Standard","ActionsCell","CheckboxCell","EmailCell","DateCell","GraphCell","HTMLCell","LinkCell","NumberCell","SelectCell","TagsCell","TelephoneCell","TextCell","FreezeHeader","Heading","HideExtras","Numbered","Pagination","SelectionExport","ColumnStretch","ShowMore","Presort"],Xe=Object.freeze(Object.defineProperty({__proto__:null,ActionsCell:s,CheckboxCell:o,ColumnStretch:C,DateCell:d,EmailCell:i,FreezeHeader:b,GraphCell:c,HTMLCell:p,Heading:x,HideExtras:S,LinkCell:u,NumberCell:m,Numbered:G,Pagination:w,Presort:k,SelectCell:y,SelectionExport:H,ShowMore:v,Standard:l,TagsCell:h,TelephoneCell:f,TextCell:g,__namedExportsOrder:Ye,default:_e},Symbol.toStringTag,{value:"Module"}));export{s as A,o as C,d as D,i as E,b as F,c as G,p as H,u as L,m as N,w as P,Xe as S,h as T,l as a,y as b,f as c,g as d,x as e,S as f,G as g,H as h,C as i,v as j,k};
