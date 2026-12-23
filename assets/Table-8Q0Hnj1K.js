import{j as e,c as r,C as a,e as l}from"./index-B8npnx8x.js";import{useMDXComponents as i}from"./react-CbG3jeq7.js";import{S as d,a as o,W as c,b as h}from"./Table.stories-DEYQ9nw6.js";import{C as m,E as p}from"./ComponentPage-DqlQhgp-.js";import{U as u}from"./Localized-CFjzLxmC.js";import"./iframe-DEybu7pF.js";import"./index-8_2S3kac.js";import"./vue-Bqnjz1mc.js";import"./vue.esm-bundler-CJuSetBl.js";import"./index-B-lxVbXh.js";import"./v4-CtRu48qb.js";import"./index-Cjtek40T.js";import"./globals-DnLKExGb.js";const b=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Table</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

Tables help the user grasp and compare data easily.

## General

A table view organizes data into rows and columns. Additional functions like filtering or sorting offer the user the option to adjust the presentation of the data to their own needs.

### When to use

Use a table to:

- organize data so users can easily understand, analyze, and compare it.

### When not to use

Don't use a table when:

- a simple table can't map the complexity of the individual data and functions or
- you can show a data visualization instead.

## Elements

![Image Name](assets/3_components/data-table/Elements.png)

#### Column header (1)

The title in the column header describes the content of the respective column. By default, the column header is static. But you can also use the sorting function so users can sort the content in the column in ascending or descending order.
The sort icon shows when the user has sorted the content in a column.

#### Table row (2)

The content of a row forms a data unit and differentiates from the other rows both visually and in terms of its content.
The first cell of a row contains the title: a meaningful description of the data set.
The other cells can contain a wide variety of content types - in addition to text, for example, are also tags, progress bars, or functions.

A mouse over highlights the rows to make them more readable.

#### Divider (3)

The dividing line separates the table rows from one another.

## Row backgrounds

You can use alternating backgrounds to make the content more readable.

![Image Name](assets/3_components/data-table/table-single-en.png)

![Image Name](assets/3_components/data-table/table-alternating-en.png)

## Mobile

The table structure and display are the same for both mobile and desktops. To see the entire table, the user can swipe horizontally.

![Image Name](assets/3_components/data-table/table-mobile.png)

## Best practices

### Content alignment

Always align the content of the first column to the left. Depending on the context or type of content, you can also align the content of the other columns to the right.

## Related components

[Accordion, ](?path=/docs/components-accordion--docs)
[List](?path=/docs/components-list--docs)
`,g=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Table</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

Tabellen helfen Nutzer\\*innen, Daten leicht zu erfassen und zu vergleichen.

## Allgemein

Eine Tabelle organisiert Daten in Zeilen und Spalten. Zusätzliche Funktionen wie Filtern oder Sortieren bieten zudem die Möglichkeit, die Darstellung an die eigenen Bedürfnisse anzupassen.

### Verwende eine Tabelle, um

- Daten so zu organisieren, dass Nutzer\\*innen sie leicht verstehen, analysieren und vergleichen können.

### Verwende Tabellen besser nicht, wenn

- die Komplexität der einzelnen Daten und Funktionen mit einer einfachen Tabelle nicht abbildbar ist oder
- du stattdessen eine Datenvisualisierung zeigen kannst.

## Elemente

![Image Name](assets/3_components/data-table/Elements.png)

#### Spalten-Header (1)

Der Titel im Spalten-Header beschreibt den Inhalt der jeweiligen Spalte. Standardmäßig ist der Spalten-Header statisch. Du kannst aber auch die Sortierfunktion verwenden, damit Nutzer\\*innen die Inhalte der Spalte nach aufsteigender oder absteigender Reihenfolge sortieren können.

Das Sortier-Icon zeigt an, wenn Nutzer\\*innen einen Spalteninhalt bereits sortiert haben.

#### Tabellenzeile (2)

Der Inhalt einer Zeile bildet eine Dateneinheit und unterscheidet sich sowohl inhaltlich als auch visuell von den anderen Zeilen.
Die erste Zelle einer Reihe enthält den Titel – eine aussagekräftige Beschreibung des Datensatzes.
Die anderen Zellen können die unterschiedlichsten Arten von Inhalten enthalten. Neben Texten können dies zum Beispiel auch Tags, Progress-Bars oder Funktionen sein.

Für eine Unterstützung der Lesbarkeit können die Zeilen bei Mouseover hervorgehoben werden.

#### Trenner (3)

Eine Trennlinie trennt die Tabellenzeilen voneinander.

## Zeilenhintergründe

![Image Name](assets/3_components/data-table/table-single-de.png)

![Image Name](assets/3_components/data-table/table-alternating-de.png)

## Mobil

Die Tabellenstruktur und -darstellung auf mobilen Geräten entspricht der Darstellung auf Desktop-Geräten. Um die gesamte Tabelle zu sehen, können Nutzer\\*innen horizontal swipen.

![Image Name](assets/3_components/data-table/table-mobile.png)

## Best Practices

- Richte den Inhalt der ersten Spalte immer linksbündig aus.
- Je nach Kontext oder Art des Inhalts kannst du den Inhalt der anderen Spalten auch rechtsbündig ausrichten.

## Verwandte Komponenten

[Accordion, ](?path=/docs/components-accordion--docs)
[List](?path=/docs/components-list--docs)
`;function s(t){const n={code:"code",h3:"h3",h4:"h4",p:"p",pre:"pre",...i(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(r,{of:d}),`
`,e.jsx(m,{title:"Table",badge:"aa"}),`
`,e.jsx(p,{}),`
`,e.jsx(n.h3,{id:"standard",children:"Standard"}),`
`,e.jsx(a,{of:o}),`
`,e.jsx(l,{of:o}),`
`,e.jsx(n.h4,{id:"scoped-css-variables",children:"Scoped CSS variables"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-css",children:`scale-table {
  --radius: var(--telekom-radius-standard) var(--telekom-radius-standard) 0 0;
  --background: var(--telekom-color-ui-state-fill-standard);
  --color: var(--telekom-color-text-and-icon-standard);
  --color-hover: var(--telekom-color-text-and-icon-primary-hovered);
  --color-active: var(--telekom-color-text-and-icon-primary-pressed);
  --font-size: var(--telekom-typography-font-size-small);
  --font-weight: var(--telekom-typography-font-weight-bold);

  --spacing-tbody-td: var(--telekom-spacing-composition-space-06)
    var(--telekom-spacing-composition-space-04);
  --border-bottom-tbody-td: var(--telekom-spacing-composition-space-01) solid
    var(--telekom-color-ui-faint);
  --background-tbody: var(--telekom-color-ui-state-fill-standard);
  --background-tbody-tr-hover: var(--telekom-color-ui-state-fill-hovered);
  --background-tfoot: var(--telekom-color-ui-state-fill-standard);
  --border-bottom-tfoot-td: var(--telekom-spacing-composition-space-01) solid
    var(--telekom-color-ui-extra-strong);

  --spacing-th-sortable: 0 var(--telekom-spacing-composition-space-04) 0 0;
  --background-th-sortable-hover: var(--telekom-color-ui-subtle);
  --background-th-sortable-active: var(--telekom-color-ui-faint);
  --box-shadow-th-sortable-focus: inset 0 0 0
    var(--telekom-spacing-composition-space-02)
    var(--telekom-color-functional-focus-standard);
  --background-tr-striped: var(--telekom-color-ui-subtle);
  --padding: var(--telekom-spacing-composition-space-00)
    var(--telekom-spacing-composition-space-04);
}
`})}),`
`,e.jsx(n.h3,{id:"with-sorting-icons",children:"With Sorting Icons"}),`
`,e.jsx(n.p,{children:"Please switch to the Canvas view for a working example"}),`
`,e.jsx(a,{of:c}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-table show-sort>
  <table>
    <caption>
      Table title
    </caption>
    <thead>
      <tr>
        <!-- aria-sort can be descending or ascending -->
        <th
          tabindex="0"
          aria-sort="descending"
          onkeyup="handleKeyUp(event, 'title')"
          onclick="sortTable('title')"
          id="title"
        >
          Title
        </th>
        <!-- aria-disabled="true" disables sorting -->
        <th aria-disabled="true">Tags</th>
        <th
          tabindex="0"
          onkeyup="handleKeyUp(event, 'stats')"
          onclick="sortTable('stats')"
          id="stats"
        >
          Stats
        </th>
        <th
          tabindex="0"
          onkeyup="handleKeyUp(event, 'time')"
          onclick="sortTable('time')"
          id="time"
        >
          Time
        </th>
        <th
          tabindex="0"
          onkeyup="handleKeyUp(event, 'euros')"
          onclick="sortTable('euros')"
          id="euros"
        >
          Euros
        </th>
      </tr>
    </thead>
    <tbody>
      ...
    </tbody>
    <tfoot>
      <tr>
        <td>Total</td>
        <td></td>
        <td></td>
        <td>00:00:20</td>
        <td>100.245,10</td>
      </tr>
    </tfoot>
  </table>
</scale-table>

<script>
  function handleKeyUp(event, id) {
    /* ... */
  }
  function sortTable(id) {
    /* ... */
  }
<\/script>
`})}),`
`,e.jsx(n.h3,{id:"with-striped-rows",children:"With Striped Rows"}),`
`,e.jsx(a,{of:h}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-table striped>
  <table>
    <caption>
      Table title
    </caption>
    <thead>
      <tr>
        <!-- aria-sort can be descending or ascending -->
        <th
          tabindex="0"
          aria-sort="descending"
          onkeyup="handleKeyUp(event, 'title')"
          onclick="sortTable('title')"
          id="title"
        >
          Title
        </th>
        <!-- aria-disabled="true" disables sorting -->
        <th aria-disabled="true">Tags</th>
        <th
          tabindex="0"
          onkeyup="handleKeyUp(event, 'stats')"
          onclick="sortTable('stats')"
          id="stats"
        >
          Stats
        </th>
        <th
          tabindex="0"
          onkeyup="handleKeyUp(event, 'time')"
          onclick="sortTable('time')"
          id="time"
        >
          Time
        </th>
        <th
          tabindex="0"
          onkeyup="handleKeyUp(event, 'euros')"
          onclick="sortTable('euros')"
          id="euros"
        >
          Euros
        </th>
      </tr>
    </thead>
    <tbody>
      ...
    </tbody>
    <tfoot>
      <tr>
        <td>Total</td>
        <td></td>
        <td></td>
        <td>00:00:20</td>
        <td>100.245,10</td>
      </tr>
    </tfoot>
  </table>
</scale-table>
`})}),`
`,e.jsx(u,{en:b,de:g})]})}function A(t={}){const{wrapper:n}={...i(),...t.components};return n?e.jsx(n,{...t,children:e.jsx(s,{...t})}):s(t)}export{A as default};
