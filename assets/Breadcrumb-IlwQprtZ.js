import{j as e,c as s,C as o,e as l}from"./index-B8npnx8x.js";import{useMDXComponents as a}from"./react-CbG3jeq7.js";import{S as c,a as r}from"./Breadcrumb.stories-BENRaJ40.js";import{C as d,E as m}from"./ComponentPage-DqlQhgp-.js";import{U as h}from"./Localized-CFjzLxmC.js";import"./iframe-DEybu7pF.js";import"./index-8_2S3kac.js";import"./vue-Bqnjz1mc.js";import"./vue.esm-bundler-CJuSetBl.js";import"./index-B-lxVbXh.js";import"./v4-CtRu48qb.js";import"./index-Cjtek40T.js";import"./globals-DnLKExGb.js";const p=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Breadcrumb</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

A breadcrumb is a secondary navigation element that provides additional orientation. It helps users find their current position in the information architecture and allows them to easily navigate back.

## General

A breadcrumb reflects the information hierarchy of your product or service. The first entry is typically the site's homepage; the last entry is the current page.

![Image Name](assets/3_components/breadcrumb/breadcrumb.png)

### When to use

Use a breadcrumb particularly for complex products or services with three or more levels of navigation. Always use breadcrumbs on all the pages of a website.

### When not to use

If your product or service has a flat architecture with only one or two levels of hierarchy, a breadcrumb will not necessarily enhance the user experience. Never use it as a replacement for the primary navigation.

## Elements

![Image Name](assets/3_components/breadcrumb/Elements.png)

#### Page links (1)

Start with the link to the parent page at the highest level (typically the homepage). Every further link leads one level lower. The link label should be short and precise.

#### Divider (2)

The arrow icon visually separates the individual pages.

#### Current page (3)

The current page is highlighted at the right end of the breadcrumb. It has no interactive functionality.

## Related components

[Brand Header & Navigation](?path=/docs/components-telekom-brand-header-navigation--docs)
`,u=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Breadcrumb</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

Die Breadcrumb ist ein sekundäres Navigationselement, das zusätzliche Orientierung bietet. Sie zeigt Nutzer\\*innen jederzeit an, wo sie sich in der Informationsarchitektur befinden und ermöglicht es ihnen, leicht zurück zu navigieren.

## Allgemein

Die Breadcrumb spiegelt die Informationshierarchie des Produkts oder Services wider. Der erste Punkt ist in der Regel die Startseite der Webseite, der letzte Punkt die aktuelle Seite.

![Image Name](assets/3_components/breadcrumb/breadcrumb.png)

### Verwende die Breadcrumb

- insbesondere für komplexe Produkte oder Dienstleistungen mit drei oder mehr Hierarchieebenen,
- immer auf allen Seiten einer Webseite.

### Verwende besser keine Breadcrumb, wenn

- Produkte oder Dienstleistungen eine flache Architektur mit nur einer oder zwei Hierarchieebenen haben oder
- dieses Element als Haupt-Navigation dienen soll.

## Elemente

![Image Name](assets/3_components/breadcrumb/Elements.png)

#### Links (1)

Beginne mit dem Link, der zur übergeordneten Seite auf der höchsten Ebene führt (in der Regel die Homepage). Jeder weitere Link führt eine Ebene tiefer. Die Bezeichnung der Links sollte kurz und präzise sein.

#### Trenner (2)

Das Pfeilsymbol trennt die einzelnen Links optisch voneinander.

#### Aktuelle Seite (3)

Die aktuelle Seite ist immer der letzte Eintrag der Breadcrumb. Sie hat keine interaktive Funktionalität.

## Verwandte Komponenten

[Brand Header & Navigation](?path=/docs/components-telekom-brand-header-navigation--docs)
`;function i(t){const n={code:"code",h3:"h3",h4:"h4",p:"p",pre:"pre",...a(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(s,{of:c}),`
`,e.jsx(d,{title:"Breadcrumb",badge:"aa"}),`
`,e.jsx(m,{}),`
`,e.jsx(n.h3,{id:"standard",children:"Standard"}),`
`,e.jsx(o,{of:r}),`
`,e.jsx(l,{of:r}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-breadcrumb separator="---">
  <a href="#1">First link</a>
  <a href="#2">Second link</a>
  <a href="#3">Third link</a>
</scale-breadcrumb>
`})}),`
`,e.jsx(n.h4,{id:"scoped-css-variables",children:"Scoped CSS variables"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-css",children:`:host {
  --spacing-left: calc(-1 * var(--telekom-spacing-composition-space-04));

  --font-size-list-item: var(--telekom-typography-font-size-caption);

  --color-separator: var(--telekom-color-text-and-icon-additional);

  --spacing-y-item: var(--telekom-spacing-composition-space-03);
  --spacing-x-item: var(--telekom-spacing-composition-space-04);

  --color-link: var(--telekom-color-text-and-icon-additional);
  --radius-link: var(--telekom-radius-standard);
  --color-link-hover: var(--telekom-color-text-and-icon-primary-hovered);
  --color-link-active: var(--telekom-color-text-and-icon-primary-pressed);

  --focus-outline: var(--telekom-line-weight-highlight) solid
    var(--telekom-color-functional-focus-standard);
  --font-current: var(--telekom-text-style-caption-bold);
  --color-current: var(--telekom-color-text-and-icon-standard);
}
`})}),`
`,e.jsx(n.p,{children:"For Shadow Parts, please inspect the element's #shadow."}),`
`,e.jsx(h,{en:p,de:u})]})}function D(t={}){const{wrapper:n}={...a(),...t.components};return n?e.jsx(n,{...t,children:e.jsx(i,{...t})}):i(t)}export{D as default};
