import{j as e,c as o,C as a,e as l}from"./index-BAfdqJo3.js";import{useMDXComponents as r}from"./react-DE_6CdnB.js";import{S as d,a as i,H as c,T as g}from"./Pagination.stories-BwkFNCWM.js";import{C as m,E as p}from"./ComponentPage-Dc830ch5.js";import{U as h}from"./Localized-CCRkG25P.js";import"./iframe-62U5nIRB.js";import"./index-8_2S3kac.js";import"./vue-Bqnjz1mc.js";import"./vue.esm-bundler-CJuSetBl.js";import"./index-B-lxVbXh.js";import"./v4-CtRu48qb.js";import"./index-Cjtek40T.js";import"./globals-DM3_8k7A.js";const u=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Pagination</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

Pagination divides content across multiple pages. Users can also navigate through the content using pagination.

## General

Pagination is an interactive element for users to navigate through several pages of related content. With multiple pages, numbering also helps to keep track of things. The arrows help users navigate quickly.

The default number displayed will vary depending on the context.

### Use pagination when:

- content is too long for a URL or viewport to display or
- you want to provide additional functions for users to interact with the data.

### Don't use pagination when:

- all the content is relevant, since users don't necessarily click through all pages, or
- all the content is important for search engines, since this classifies content as less relevant on subsequent pages.

## Variants

![Image Name](assets/3_components/pagination/pagination-en.png)

![Image Name](assets/3_components/pagination/pagination-mobile-en.png)

## Elements

![Image Name](assets/3_components/pagination/Elements.png)

#### Back to the beginning (1)

This button always leads users back to the first page.

#### One page back (2)

This button always takes users one page back towards the beginning.

#### Items displayed (3)

This shows the first and last position of the currently displayed items.

#### Total number of items (4)

This displays the total number of relevant items.

#### Next page (5)

This button always takes users one page forward.

#### Last page (6)

This button always takes users to the last page.

## Related components

[Table, ](?path=/docs/components-table--docs)
[Data Grid](?path=/docs/components-data-grid--docs)
`,f=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Pagination</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

Die Pagination zeigt an, dass ein Inhalt auf mehrere Seiten aufgeteilt ist und wo man sich aktuell befindet. Außerdem ermöglicht die Paginierung das Vor- und Zurückspringen zwischen diesen Seiten.

## Allgemein

Die Paginierung ist ein interaktives Element, mit dem Nutzer\\*innen durch mehrere Seiten eines zusammenhängenden Inhalts navigieren können. Handelt es sich um viele Seiten, hilft eine Nummerierung, um den Überblick zu behalten. Pfeile unterstützen zusätzlich ein schnelles Navigieren.

### Verwende eine Pagination, wenn

- Inhalte zu umfangreich sind, um sie in einer URL oder einem Viewport ausgeben zu können und
- du zusätzlich Funktionen bereitstellen möchtest, damit Nutzer\\*innen mit den Daten interagieren können.

### Verwende besser keine Pagination, wenn

- alle Inhalte relevant sind, da Nutzer\\*innen nicht zwingend alle Seiten durchklicken oder
- alle Inhalte wichtig für Suchmaschinen sind, da diese Inhalte auf Folgeseiten als weniger relevant einstufen.

## Varianten

![Image Name](assets/3_components/pagination/pagination-de.png)

![Image Name](assets/3_components/pagination/pagination-mobile-de.png)

## Elemente

![Image Name](assets/3_components/pagination/Elements.png)

#### Zum Anfang (1)

Dieser Button führt immer zur ersten Seite.

#### Eine Seite zurück (2)

Dieser Button führt eine Seite zurück.

#### Angezeigte Einträge (3)

Zeigt die erste und letzte Position der aktuell angezeigten Einträge an.

#### Gesamtanzahl Einträge (4)

Zeigt die Gesamtzahl der relevanten Einträge an.

#### Nächste Seite (5)

Dieser Button führt eine Seite weiter.

#### Letzte Seite (6)

Dieser Button führt immer auf die letzte Seite.

## Verwandte Komponenten

[Tabelle, ](?path=/docs/components-table--docs)
[Data Grid](?path=/docs/components-data-grid--docs)
`;function s(t){const n={code:"code",h3:"h3",h4:"h4",pre:"pre",...r(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
`,e.jsx(m,{title:"Pagination",badge:"aa"}),`
`,e.jsx(p,{}),`
`,e.jsx(n.h3,{id:"standard",children:"Standard"}),`
`,e.jsx(a,{of:i}),`
`,e.jsx(l,{of:i}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-pagination
  page-size="10"
  start-element="100"
  total-elements="200"
></scale-pagination>
`})}),`
`,e.jsx(n.h4,{id:"scoped-css-variables",children:"Scoped CSS variables"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-css",children:`:host {
  --color: var(--telekom-color-text-and-icon-standard);
  --radius: var(--telekom-radius-standard);
  --font-size: var(--telekom-typography-font-size-small);
  --border: 1px solid var(--telekom-color-ui-faint);
  --color-hover: var(--telekom-color-text-and-icon-primary-hovered);
  --color-active: var(--telekom-color-text-and-icon-primary-pressed);
  --color-button: var(--telekom-color-ui-subtle);
  --border-button: var(--border);
  --focus-outline: var(--telekom-line-weight-highlight) solid
    var(--telekom-color-functional-focus-standard);
  --radius-first-prompt: var(--radius) 0 0 var(--radius);
  --radius-last-prompt: 0 var(--radius) var(--radius) 0;
  --radius-first-prompt-stack: 0 0 0 var(--radius);
  --radius-last-prompt-stack: 0 0 var(--radius) 0;
  --stroke-svg: var(--telekom-color-ui-extra-strong);
  --stroke-svg-high-contrast: #fff;
  --width-button: 44px;
  --padding-info: var(--telekom-spacing-composition-space-04);
  --height-button: 44px;
  --line-height-info: calc(var(--height-button) - 2px);
}
`})}),`
`,e.jsx(n.h3,{id:"hidden-borders",children:"Hidden Borders"}),`
`,e.jsx(a,{of:c}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-pagination
  page-size="5"
  start-element="100"
  total-elements="200"
  hide-border
></scale-pagination>
`})}),`
`,e.jsx(n.h3,{id:"translated-aria-labels",children:"Translated Aria Labels"}),`
`,e.jsx(a,{of:g}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-pagination
  page-size="10"
  start-element="100"
  total-elements="200"
  aria-label-first-page="Zur ersten Seite"
  aria-label-last-page="Zur nächsten Seite"
  aria-label-previous-page="Zur vorigen Seite"
  aria-label-next-page="Zur letzten Seite"
></scale-pagination>
`})}),`
`,e.jsx(h,{en:u,de:f})]})}function I(t={}){const{wrapper:n}={...r(),...t.components};return n?e.jsx(n,{...t,children:e.jsx(s,{...t})}):s(t)}export{I as default};
