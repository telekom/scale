import{j as n,c as l,C as i,e as o}from"./index-BAfdqJo3.js";import{useMDXComponents as t}from"./react-DE_6CdnB.js";import{S as c,a as s,b as d,c as g,L as h,d as m,e as p,f as x,g as u,h as z,i as j,j as S}from"./LoadingSpinner.stories-0Q9di7BK.js";import{C as w,E as v}from"./ComponentPage-Dc830ch5.js";import{U as f}from"./Localized-CCRkG25P.js";import"./iframe-62U5nIRB.js";import"./index-8_2S3kac.js";import"./vue-Bqnjz1mc.js";import"./vue.esm-bundler-CJuSetBl.js";import"./index-B-lxVbXh.js";import"./v4-CtRu48qb.js";import"./index-Cjtek40T.js";import"./globals-DM3_8k7A.js";const b=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Loading Spinner</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

A loading spinner signals that the system is executing a process. It lets users know that the system has understood and processed their request.

## General

A loading spinner is a circular symbol that rotates in a continuous loop. It doesn't give users any information about the expected waiting time.

### When to use

- Use a loading spinner when there is a waiting time between 2-10 seconds.

### When not to use

Don't use a loading spinner if:

- the waiting time is less than 2 seconds or
- the waiting time is longer than 10 seconds. Here, users should get information about how long the waiting time is likely to be (see Progress Bar).

## Variants

Scale contains a spinner with a horizontal alignment and a vertical alignment.

![Image Name](assets/3_components/loading-spinner/loading-spinner-variants-en.png)

## Elements

![Image Name](assets/3_components/loading-spinner/Elements.png)

#### Loading symbol (1)

The symbol is animated.

#### Description (2)

The description gives users a quick status of the background process.

## Colors

Use the white spinner on dark backgrounds.

![Image Name](assets/3_components/loading-spinner/loading-spinner-colors-en.png)

## Sizes

If there isn't much space (e.g., if you use the spinner within a component), choose the small size.

![Image Name](assets/3_components/loading-spinner/loading-spinner-sizes-en.png)

## Related components

[Progress Bar](?path=/docs/components-progress-bar--docs)
`,y=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Loading-Spinner</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

Ein Loading Spinner signalisiert, dass das System einen Prozess ausführt. Er gibt Nutzer\\*innen die Sicherheit, dass das System ihre Anfrage verstanden hat und verarbeitet.

## Allgemein

Ein Loading Spinner ist ein kreisförmiges Symbol, das sich in Dauerschleife dreht. Es liefert Nutzer\\*innen keinen Hinweis über die voraussichtliche Wartezeit.

### Verwende einen Loading Spinner, wenn

- eine Wartezeit entsteht, die voraussichtlich 2 bis 10 Sekunden beträgt.

### Verwende Loading Spinner besser nicht, wenn

- die Wartezeit kürzer als 2 Sekunden ist und wenn
- die Wartezeit länger als 10 Sekunden ist. In diesem Fall sollten Nutzer\\*innen eine Information erhalten, wie lange die Wartezeit voraussichtlich sein wird (siehe " Progress-Bar").

## Varianten

Scale enthält einen horizontal und einen vertikal ausgerichteten Spinner.

![Image Name](assets/3_components/loading-spinner/loading-spinner-variants-de.png)

## Elemente

![Image Name](assets/3_components/loading-spinner/Elements.png)

#### Loading-Symbol (1)

Das Symbol ist animiert.

#### Beschreibung (2)

Die Beschreibung gibt Nutzer\\*innen ein kurzes Feedback über den Hintergrundprozess.

## Farben

Auf dunklen Hintergründen setze den weißen Spinner ein.

![Image Name](assets/3_components/loading-spinner/loading-spinner-colors-de.png)

## Größen

Bei wenig Raum, bspw. wenn du den Spinner innerhalb einer Komponente einsetzt, wähle die kleine Größe.

![Image Name](assets/3_components/loading-spinner/loading-spinner-sizes-de.png)

## Verwandte Komponenten

[Progress Bar](?path=/docs/components-progress-bar--docs)
`;function r(a){const e={code:"code",h3:"h3",h4:"h4",pre:"pre",...t(),...a.components};return n.jsxs(n.Fragment,{children:[n.jsx(l,{of:c}),`
`,n.jsx(w,{title:"Loading-Spinner",badge:"aa"}),`
`,n.jsx(v,{}),`
`,n.jsx(e.h3,{id:"standard",children:"Standard"}),`
`,n.jsx(i,{of:s}),`
`,n.jsx(o,{of:s}),`
`,n.jsx(e.h3,{id:"small-size--horizontal-text-primary",children:"Small Size & Horizontal Text (Primary)"}),`
`,n.jsx(i,{of:d}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-loading-spinner text="Loading ..."></scale-loading-spinner>
`})}),`
`,n.jsx(e.h4,{id:"scoped-css-variables",children:"Scoped CSS variables"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-css",children:`:host {
  --size-outer-small: 24px;
  --size-outer-large: 48px;
  --size-inner-small: 24px;
  --size-inner-large: 48px;

  --line-height-size-small: 24px;
  --line-height-size-large: 48px;

  --font: var(--telekom-text-style-ui-bold);

  --color-circle-primary: var(--telekom-color-primary-standard);
  --color-circle-primary-inner: var(--telekom-color-ui-subtle);
  --color-text-primary: var(--telekom-color-text-and-icon-additional);
  --color-circle-white: var(--telekom-color-ui-base);
  --color-circle-white-inner: var(--telekom-color-ui-regular);
  --color-text-white: var(--telekom-color-text-and-icon-white-standard);

  --spacing-vertical: var(--telekom-spacing-composition-space-05);
  --spacing-horizontal: var(--telekom-spacing-composition-space-06);
}
`})}),`
`,n.jsx(e.h3,{id:"small-size--vertical-text-primary",children:"Small Size & Vertical Text (Primary)"}),`
`,n.jsx(i,{of:g}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-loading-spinner
  text="Loading ..."
  alignment="vertical"
></scale-loading-spinner>
`})}),`
`,n.jsx(e.h3,{id:"large-size--horizontal-text-primary",children:"Large Size & Horizontal Text (Primary)"}),`
`,n.jsx(i,{of:h}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-loading-spinner size="large" text="Loading ..."></scale-loading-spinner>
`})}),`
`,n.jsx(e.h3,{id:"large-size--vertical-text-primary",children:"Large Size & Vertical Text (Primary)"}),`
`,n.jsx(i,{of:m}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-loading-spinner
  size="large"
  text="Loading ..."
  alignment="vertical"
></scale-loading-spinner>
`})}),`
`,n.jsx(e.h3,{id:"small-size-white",children:"Small Size (White)"}),`
`,n.jsx(i,{of:p}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-loading-spinner size="small" variant="white"></scale-loading-spinner>
`})}),`
`,n.jsx(e.h3,{id:"small-size--horizontal-text-white",children:"Small Size & Horizontal Text (White)"}),`
`,n.jsx(i,{of:x}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-loading-spinner
  size="small"
  text="Loading ..."
  variant="white"
></scale-loading-spinner>
`})}),`
`,n.jsx(e.h3,{id:"small-size--vertical-text-white",children:"Small Size & Vertical Text (White)"}),`
`,n.jsx(i,{of:u}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-loading-spinner
  size="small"
  text="Loading ..."
  variant="white"
  alignment="vertical"
></scale-loading-spinner>
`})}),`
`,n.jsx(e.h3,{id:"large-size-white",children:"Large Size (White)"}),`
`,n.jsx(i,{of:z}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-loading-spinner size="large" variant="white"></scale-loading-spinner>
`})}),`
`,n.jsx(e.h3,{id:"large-size--horizontal-text-white",children:"Large Size & Horizontal Text (White)"}),`
`,n.jsx(i,{of:j}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-loading-spinner
  size="large"
  text="Loading ..."
  variant="white"
></scale-loading-spinner>
`})}),`
`,n.jsx(e.h3,{id:"large-size--vertical-text-white",children:"Large Size & Vertical Text (White)"}),`
`,n.jsx(i,{of:S}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-loading-spinner
  size="large"
  variant="white"
  alignment="vertical"
  text="Loading ..."
></scale-loading-spinner>
`})}),`
`,n.jsx(f,{en:b,de:y})]})}function D(a={}){const{wrapper:e}={...t(),...a.components};return e?n.jsx(e,{...a,children:n.jsx(r,{...a})}):r(a)}export{D as default};
