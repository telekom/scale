import{j as e,c as o,C as t,e as d}from"./index-BAfdqJo3.js";import{useMDXComponents as r}from"./react-DE_6CdnB.js";import{S as c,a as s,V as l}from"./Divider.stories-BwiarqW1.js";import{C as m,E as h}from"./ComponentPage-Dc830ch5.js";import{U as p}from"./Localized-CCRkG25P.js";import"./iframe-62U5nIRB.js";import"./index-8_2S3kac.js";import"./vue-Bqnjz1mc.js";import"./vue.esm-bundler-CJuSetBl.js";import"./index-B-lxVbXh.js";import"./v4-CtRu48qb.js";import"./index-Cjtek40T.js";import"./globals-DM3_8k7A.js";const u=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Divider</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

A divider is a thin line that helps divide elements into groups. This makes it easy for users to identify content that belongs together.

## General

Dividers have a subtle visual effect – visible but never dominant.

### When to use

Only use a divider:

- when using whitespace is not sufficient to create a content group or
- when using whitespace is not possible, e.g., when there's not enough space.

### When not to use

Only use a divider when really necessary. To avoid clutter and fragmentation, use as few dividers as possible.

## Variants

![Image Name](assets/3_components/divider/divider.png)
`,g=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Divider</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

Ein Divider ist eine feine Linie, mit der du Elemente in Gruppen unterteilen und Inhalte strukturieren kannst. Für Nutzer\\*innen ist es dadurch einfacher, zusammengehörige Inhalte zu erkennen.

## Allgemein

Divider sind subtil: Sie sind gut erkennbar, aber nie dominant.

### Verwende einen Divider

- als Layoutgrafik – ergänzend zu Weißraum, um gruppierte Elemente zusätzlich von ihrer Umgebung abzugrenzen.

### Verwende Divider besser nicht, wenn

- der Divider die Funktion einer informationstragende Grafik hat. Informationstragende Grafiken vermitteln eine Information oder einen Zusammenhang auf den nicht verzichtet werden kann, da sie zu einem allgemeinen Verständnis beitragen.

## Varianten

![Image Name](assets/3_components/divider/divider_de.png)
`;function a(i){const n={code:"code",h3:"h3",h4:"h4",p:"p",pre:"pre",...r(),...i.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:c}),`
`,e.jsx(m,{title:"Divider",badge:"aa"}),`
`,e.jsx(h,{}),`
`,e.jsx(n.h3,{id:"standard",children:"Standard"}),`
`,e.jsx(t,{of:s}),`
`,e.jsx(d,{of:s}),`
`,e.jsx(n.h4,{id:"scoped-css-variables",children:"Scoped CSS variables"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-css",children:`:host {
  --width: 100%;
  --height: 100%;
  --spacing: var(--telekom-spacing-composition-space-05);
  --color: var(--telekom-color-ui-faint);
  --border-width: var(--telekom-spacing-composition-space-01);
  --min-height-vertical: var(--telekom-spacing-composition-space-08);
}
`})}),`
`,e.jsx(n.p,{children:"For Shadow Parts, please inspect the element's #shadow."}),`
`,e.jsx(n.h3,{id:"vertical",children:"Vertical"}),`
`,e.jsx(t,{of:l}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-divider vertical></scale-divider>
`})}),`
`,e.jsx(p,{en:u,de:g})]})}function V(i={}){const{wrapper:n}={...r(),...i.components};return n?e.jsx(n,{...i,children:e.jsx(a,{...i})}):a(i)}export{V as default};
