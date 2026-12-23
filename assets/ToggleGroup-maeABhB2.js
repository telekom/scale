import{j as e,c,C as l,e as g}from"./index-B8npnx8x.js";import{useMDXComponents as s}from"./react-CbG3jeq7.js";import{S as r,a as o,M as i,G as d,N as u,b,F as h,c as m,D as p,A as x,I as j,d as L}from"./ToggleGroup.stories-CO-4d-aa.js";import{C as f,E as y}from"./ComponentPage-DqlQhgp-.js";import{U as N}from"./Localized-CFjzLxmC.js";import"./iframe-DEybu7pF.js";import"./index-8_2S3kac.js";import"./vue-Bqnjz1mc.js";import"./vue.esm-bundler-CJuSetBl.js";import"./index-B-lxVbXh.js";import"./v4-CtRu48qb.js";import"./index-Cjtek40T.js";import"./globals-DnLKExGb.js";const S=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Toggle Group</h1>
    <img src="assets/deprecated.png" alt="Deprecated" />
</div>

We no longer support the Toggle Group. Please use the [Segmented Button](?path=/docs/components-segmented-button--docs) instead.
`,k=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Toggle Group</h1>
    <img src="assets/deprecated.png" alt="Deprecated" />
</div>

Wir unterstützen die Toggle Group nicht mehr. Bitte verwende stattdessen den [Segmented Button](?path=/docs/components-segmented-button--docs).
`;function a(n){const t={code:"code",h3:"h3",pre:"pre",...s(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(c,{of:r}),`
`,e.jsx(f,{title:"Toggle Group",badge:"deprecated"}),`
`,e.jsx(y,{}),`
`,e.jsx(t.h3,{id:"standard",children:"Standard"}),`
`,e.jsx(l,{of:o}),`
`,e.jsx(g,{of:o}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:"language-html",children:`<scale-toggle-group>
  <scale-toggle-button>Label</scale-toggle-button>
  <scale-toggle-button>Label</scale-toggle-button>
  <scale-toggle-button selected>Label</scale-toggle-button>
</scale-toggle-group>
`})}),`
`,e.jsx(t.h3,{id:"monochrome-variant",children:"Monochrome Variant"}),`
`,e.jsx(l,{of:i}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:"language-html",children:`<!-- Deprecated: <scale-toggle-group color-scheme="monochrome"> -->
<scale-toggle-group variant="monochrome">
  <scale-toggle-button>Label</scale-toggle-button>
  <scale-toggle-button>Label</scale-toggle-button>
  <scale-toggle-button selected>Label</scale-toggle-button>
</scale-toggle-group>
`})}),`
`,e.jsx(t.h3,{id:"grey-background",children:"Grey Background"}),`
`,e.jsx(l,{of:d}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:"language-html",children:`<scale-toggle-group background="grey">
  <scale-toggle-button>Label</scale-toggle-button>
  <scale-toggle-button>Label</scale-toggle-button>
  <scale-toggle-button selected>Label</scale-toggle-button>
</scale-toggle-group>
`})}),`
`,e.jsx(t.h3,{id:"no-border",children:"No Border"}),`
`,e.jsx(l,{of:u}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:"language-html",children:`<scale-toggle-group hide-border>
  <scale-toggle-button>Label</scale-toggle-button>
  <scale-toggle-button>Label</scale-toggle-button>
  <scale-toggle-button selected>Label</scale-toggle-button>
</scale-toggle-group>
`})}),`
`,e.jsx(t.h3,{id:"small-size",children:"Small Size"}),`
`,e.jsx(l,{of:b}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:"language-html",children:`<scale-toggle-group size="small">
  <scale-toggle-button>Label</scale-toggle-button>
  <scale-toggle-button>Label</scale-toggle-button>
  <scale-toggle-button selected>Label</scale-toggle-button>
</scale-toggle-group>
`})}),`
`,e.jsx(t.h3,{id:"full-width",children:"Full Width"}),`
`,e.jsx(l,{of:h}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:"language-html",children:`<scale-toggle-group full-width>
  <scale-toggle-button>Label</scale-toggle-button>
  <scale-toggle-button>Label</scale-toggle-button>
  <scale-toggle-button selected>Label</scale-toggle-button>
</scale-toggle-group>
`})}),`
`,e.jsx(t.h3,{id:"single-select",children:"Single Select"}),`
`,e.jsx(l,{of:m}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:"language-html",children:`<scale-toggle-group single-select>
  <scale-toggle-button>Label</scale-toggle-button>
  <scale-toggle-button>Label</scale-toggle-button>
  <scale-toggle-button selected>Label</scale-toggle-button>
</scale-toggle-group>
`})}),`
`,e.jsx(t.h3,{id:"disabled",children:"Disabled"}),`
`,e.jsx(l,{of:p}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:"language-html",children:`<scale-toggle-group disabled>
  <scale-toggle-button>Label</scale-toggle-button>
  <scale-toggle-button>Label</scale-toggle-button>
  <scale-toggle-button selected>Label</scale-toggle-button>
</scale-toggle-group>
`})}),`
`,e.jsx(t.h3,{id:"accessibility-german",children:"Accessibility German"}),`
`,e.jsx(l,{of:x}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:"language-html",children:`<scale-toggle-group
  aria-label-translation="wechsel schalter gruppe mit $slottedButtons schaltern"
>
  <scale-toggle-button
    aria-label-toggle-button="Drück mich"
    aria-lang-selected="selektiert"
    aria-lang-deselected="deselektiert"
    >Label
  </scale-toggle-button>
  <scale-toggle-button
    aria-label-toggle-button="Drück mich"
    aria-lang-selected="selektiert"
    aria-lang-deselected="deselektiert"
    >Label
  </scale-toggle-button>
  <scale-toggle-button
    aria-label-toggle-button="Drück mich"
    aria-lang-selected="selektiert"
    aria-lang-deselected="deselektiert"
    selected
    >Label
  </scale-toggle-button>
</scale-toggle-group>
`})}),`
`,e.jsx(t.h3,{id:"icon-before",children:"Icon Before"}),`
`,e.jsx(l,{of:j}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:"language-html",children:`<scale-toggle-group>
  <scale-toggle-button>
    Label <scale-icon-action-search></scale-icon-action-search>
  </scale-toggle-button>
  <scale-toggle-button>
    Label <scale-icon-action-search></scale-icon-action-search>
  </scale-toggle-button>
  <scale-toggle-button selected>
    Label <scale-icon-action-search></scale-icon-action-search>
  </scale-toggle-button>
</scale-toggle-group>
`})}),`
`,e.jsx(t.h3,{id:"icon-only",children:"Icon Only"}),`
`,e.jsx(l,{of:L}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:"language-html",children:`<scale-toggle-group>
  <scale-toggle-button icon-only aria-label-toggle-button="search">
    <scale-icon-action-search></scale-icon-action-search>
  </scale-toggle-button>
  <scale-toggle-button icon-only aria-label-toggle-button="search">
    <scale-icon-action-search></scale-icon-action-search>
  </scale-toggle-button>
  <scale-toggle-button icon-only aria-label-toggle-button="search" selected>
    <scale-icon-action-search></scale-icon-action-search>
  </scale-toggle-button>
</scale-toggle-group>
`})}),`
`,e.jsx(N,{en:S,de:k})]})}function A(n={}){const{wrapper:t}={...s(),...n.components};return t?e.jsx(t,{...n,children:e.jsx(a,{...n})}):a(n)}export{A as default};
