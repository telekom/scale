import{j as e,c as l,C as t,e as r}from"./index-B8npnx8x.js";import{useMDXComponents as a}from"./react-CbG3jeq7.js";import{S as c,a as i,P as d,b as p,c as h,T as m,d as u,D as g}from"./Tooltip.stories-bhQj3Qu6.js";import{C as f,E as b}from"./ComponentPage-DqlQhgp-.js";import{U as x}from"./Localized-CFjzLxmC.js";import"./iframe-DEybu7pF.js";import"./index-8_2S3kac.js";import"./vue-Bqnjz1mc.js";import"./vue.esm-bundler-CJuSetBl.js";import"./index-B-lxVbXh.js";import"./v4-CtRu48qb.js";import"./index-Cjtek40T.js";import"./_plugin-vue_export-helper-DlAUqK2U.js";import"./globals-DnLKExGb.js";const j=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Tooltip</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>
Tooltips provide additional information or a definition for an element to help users interact with it.

## General

You can use tooltips on any active element, such as an icon, text link, or button. Tooltips appear on hover, and they are neither focusable nor do they
contain focusable content.

![Tooltip elements](assets/3_components/tooltip/tooltip-variants.png)

### When to use

Use a tooltip to

- explain a function (e.g. for icons without a label) or
- define an element or a term (e.g. the label of a button, a text link or a term in the body text).

### When not to use

Don't use tooltips to

- convey redundant or obvious information or
- convey essential information (i.e., the desired interaction with the UI must also be clear without a tooltip).

Use tooltips very conservatively and always try to make your UI as self-explanatory as possible.

## Positioning

You can attach tooltips to all four sides of an element. If possible, decide on one positioning for a website. Make sure the tooltip doesn’t hide any content it
describes.
![Tooltip all](assets/3_components/tooltip/tooltip-position.png)

## Elements

![Tooltip elements](assets/3_components/tooltip/tooltip-elements.png)

<h5>Container (1)</h5>
The container is gray by default. If you want to use a different color, make sure there is enough contrast with the background.

<h5>Text (2)</h5>
The text contains a short, simple and precise description.
`,v=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Tooltip</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>
Ein Tooltip vermittelt eine zusätzliche Information oder Definition zu einem Element und dient Nutzer*innen als Hilfestellung.

## Allgemeines

Tooltips können an jedem aktiven Element bspw. an einem Icon, Textlink oder Button verwendet werden und erscheinen bei Hover. Sie sind nicht
fokussierbar und enthalten keinen fokussierbaren Inhalt.

![Tooltip elements](assets/3_components/tooltip/tooltip-variants.png)

### Verwende ein Tooltip, um

- eine Funktion zu erklären (bspw. bei Icons ohne Label) oder um
- ein Element oder einen Begriff zu definieren (bspw. das Label eines Buttons, ein Textlink oder ein Begriff im Fließtext).

### Verwende Tooltips besser nicht für

- redundante und offensichtliche Informationen sowie
- essenzielle Angaben (die Bedienung des User Interfaces muss auch ohne Tooltip funktionieren).

Setze Tooltips grundsätzlich sehr restriktiv ein und versuche immer, dein Interface so selbsterklärend wie möglich zu gestalten.

## Positionierung

Tooltips lassen sich an allen vier Seiten eines zu beschreibenden Elements anfügen. Entscheide dich – wenn möglich – für eine Positionierung innerhalb
einer Webseite. Stelle außerdem sicher, dass das Tooltip keine Inhalte verdeckt, die es beschreibt.
![Tooltip all](assets/3_components/tooltip/tooltip-position.png)

## Elemente

![Tooltip elements](assets/3_components/tooltip/tooltip-elements.png)

<h5>Container (1)</h5>
Der Container ist standardmäßig grau. Setzt du eine andere Farbe ein, stelle einen ausreichenden Kontrast zum Hintergrund sicher.

<h5>Text (2)</h5>
Der Text enthält eine möglichst kurze, einfache und präzise Beschreibung oder Definition.
`;function s(o){const n={code:"code",h3:"h3",h4:"h4",pre:"pre",...a(),...o.components};return e.jsxs(e.Fragment,{children:[e.jsx(l,{of:c}),`
`,e.jsx(f,{title:"Tooltip",badge:"aa"}),`
`,e.jsx(b,{}),`
`,e.jsx(n.h3,{id:"standard",children:"Standard"}),`
`,e.jsx(t,{of:i}),`
`,e.jsx(r,{of:i}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-tooltip content="Tooltip">
  <scale-button>Hover me</scale-button>
</scale-tooltip>
`})}),`
`,e.jsx(n.h4,{id:"scoped-css-variables",children:"Scoped CSS variables"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-css",children:`:host {
  /* tooltip */
  --radius: var(--telekom-radius-small);
  --background: var(--telekom-color-background-surface-highlight);
  --color: var(--telekom-color-text-and-icon-white-standard);
  --font-weight: var(--telekom-typography-font-weight-regular);
  --font-size: var(--telekom-typography-font-size-body);
  --line-height: var(--telekom-typography-line-spacing-standard);
  --spacing: var(--telekom-spacing-composition-space-02)
    var(--telekom-spacing-composition-space-04);
  --width: auto;

  /* arrow */
  --arrow-size: 12px;

  /* tooltip hide */
  --transition-delay-hide: var(--telekom-motion-duration-instant);
  --transition-duration-hide: var(--telekom-motion-duration-immediate);
  --transition-timing-function-hide: var(--telekom-motion-easing-standard);

  /* tooltip show */
  --transition-duration-show: var(--telekom-motion-duration-immediate);
  --transition-timing-function-show: var(--telekom-motion-easing-standard);
  --z-index: var(--scl-z-index-70);  
}
`})}),`
`,e.jsx(n.h3,{id:"placement",children:"Placement"}),`
`,e.jsx(n.h4,{id:"left",children:"Left"}),`
`,e.jsx(t,{of:d}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-tooltip content="Tooltip" placement="left">
  <scale-button>Hover me</scale-button>
</scale-tooltip>
`})}),`
`,e.jsx(n.h4,{id:"right",children:"Right"}),`
`,e.jsx(t,{of:p}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-tooltip content="Tooltip" placement="right">
  <scale-button>Hover me</scale-button>
</scale-tooltip>
`})}),`
`,e.jsx(n.h4,{id:"below",children:"Below"}),`
`,e.jsx(t,{of:h}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-tooltip content="Tooltip" placement="bottom">
  <scale-button>Hover me</scale-button>
</scale-tooltip>
`})}),`
`,e.jsx(n.h3,{id:"trigger",children:"Trigger"}),`
`,e.jsx(t,{of:m}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-tooltip content="Tooltip" trigger="focus">
  <scale-button>Focus me</scale-button>
</scale-tooltip>
`})}),`
`,e.jsx(n.h3,{id:"slot",children:"Slot"}),`
`,e.jsx(n.h4,{id:"link-example",children:"Link Example"}),`
`,e.jsx(t,{of:u}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-tooltip trigger="click">
  <span slot="content">
    I'm a HTML-tooltip
    <scale-link href="https://github.com/telekom/scale">with a link</scale-link>
  </span>
  <scale-button>Click me</scale-button>
</scale-tooltip>
`})}),`
`,e.jsx(n.h3,{id:"disabled",children:"Disabled"}),`
`,e.jsx(t,{of:g}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-tooltip content="Tooltip" disabled="true">
  <scale-button disabled>Hover me</scale-button>
</scale-tooltip>
`})}),`
`,e.jsx(x,{en:j,de:v})]})}function B(o={}){const{wrapper:n}={...a(),...o.components};return n?e.jsx(n,{...o,children:e.jsx(s,{...o})}):s(o)}export{B as default};
