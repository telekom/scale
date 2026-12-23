import{j as e,c as s,C as a,e as r}from"./index-B8npnx8x.js";import{useMDXComponents as c}from"./react-CbG3jeq7.js";import{S as l,a as o,I as d,T as x,L as h,b as f}from"./NotificationBadge.stories-D6iwmxSo.js";import{C as g,E as p}from"./ComponentPage-DqlQhgp-.js";import{U as b}from"./Localized-CFjzLxmC.js";import"./iframe-DEybu7pF.js";import"./index-8_2S3kac.js";import"./vue-Bqnjz1mc.js";import"./vue.esm-bundler-CJuSetBl.js";import"./index-B-lxVbXh.js";import"./v4-CtRu48qb.js";import"./index-Cjtek40T.js";import"./globals-DnLKExGb.js";const m=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Notification Badge</h1>
</div>
`,u=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Notification Badge</h1>
</div>
`;function t(i){const n={code:"code",h3:"h3",h4:"h4",pre:"pre",...c(),...i.components};return e.jsxs(e.Fragment,{children:[e.jsx(s,{of:l}),`
`,e.jsx(g,{title:"Notification Badge"}),`
`,e.jsx(p,{}),`
`,e.jsx(n.h3,{id:"standard",children:"Standard"}),`
`,e.jsx(a,{of:o}),`
`,e.jsx(r,{of:o}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-notification-badge>
  <scale-icon-user-file-user> </scale-icon-user-file-user>
</scale-notification-badge>
`})}),`
`,e.jsx(n.h4,{id:"scoped-css-variables",children:"Scoped CSS variables"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-css",children:`:host {
  /*after-badge-slot*/
  --padding-type-text-after-badge-slot: 0 0 0 12px;
  --padding-type-icon-after-badge-slot: 0 0 0 7px;

  /*notification-badge circle*/
  --background-color-circle: var(--telekom-color-primary-standard);
  --color-circle: var(--telekom-color-text-and-icon-inverted-standard);
  --font-size-circle: var(--telekom-typography-font-size-badge);
  --font-weight-circle: bold;
  --border-radius-circle: var(--telekom-radius-circle);

  /*border*/
  --color-notification-badge-border-focus: var(
    --telekom-color-functional-focus-standard
  );
  --color-notification-badge-border-hover: var(
    --telekom-color-text-and-icon-primary-hovered
  );
  --line-width-notification-badge-border-focus: 2px;
  --padding-notification-badge-border: 8px 5px 0 5px;
  --margin-notification-badge-border: -8px -5px 0 -5px;
}
`})}),`
`,e.jsx(n.h3,{id:"badge-without-label",children:"Badge without Label"}),`
`,e.jsx(n.h4,{id:"icon",children:"Icon"}),`
`,e.jsx(a,{of:d}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-notification-badge type="icon">
  <scale-icon-user-file-user></scale-icon-user-file-user>
</scale-notification-badge>
`})}),`
`,e.jsx(n.h4,{id:"text",children:"Text"}),`
`,e.jsx(a,{of:x}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-notification-badge type="text">
  <b>Service</b>
</scale-notification-badge>
`})}),`
`,e.jsx(n.h3,{id:"badge-with-label",children:"Badge with Label"}),`
`,e.jsx(n.h4,{id:"icon-1",children:"Icon"}),`
`,e.jsx(a,{of:h}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-notification-badge label="1000000" type="icon">
  <scale-icon-user-file-user></scale-icon-user-file-user>
</scale-notification-badge>
`})}),`
`,e.jsx(n.h4,{id:"text-1",children:"Text"}),`
`,e.jsx(a,{of:f}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-notification-badge label="10000" type="text">
  <b>Service</b>
</scale-notification-badge>
`})}),`
`,e.jsx(b,{en:m,de:u})]})}function _(i={}){const{wrapper:n}={...c(),...i.components};return n?e.jsx(n,{...i,children:e.jsx(t,{...i})}):t(i)}export{_ as default};
