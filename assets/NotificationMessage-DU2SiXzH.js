import{j as e,c,C as s,e as r}from"./index-BAfdqJo3.js";import{useMDXComponents as o}from"./react-DE_6CdnB.js";import{S as l,a as t,W as d,E as m,b as h,I as g,D as f,T as x,c as p}from"./NotificationMessage.stories-BNrh9pF0.js";import{C as u,E as j}from"./ComponentPage-Dc830ch5.js";import{U as N}from"./Localized-CCRkG25P.js";import"./iframe-62U5nIRB.js";import"./index-8_2S3kac.js";import"./vue-Bqnjz1mc.js";import"./vue.esm-bundler-CJuSetBl.js";import"./index-B-lxVbXh.js";import"./v4-CtRu48qb.js";import"./index-Cjtek40T.js";import"./globals-DM3_8k7A.js";const b=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Notification Message</h1>
    <img src="assets/deprecated.png" alt="Deprecated Component" />
</div>

We no longer support the Notification Message. Please use the [Notification](?path=/docs/components-notification--docs) instead.
`,v=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Notification Message</h1>
    <img src="assets/deprecated.png" alt="Deprecated Component" />
</div>

Wir unterstützen die Notification Message nicht mehr. Bitte verwende stattdessen den [Notification](?path=/docs/components-notification--docs).
`;function a(i){const n={code:"code",h3:"h3",h4:"h4",pre:"pre",...o(),...i.components};return e.jsxs(e.Fragment,{children:[e.jsx(c,{of:l}),`
`,e.jsx(u,{title:"Notification Message",badge:"deprecated"}),`
`,e.jsx(j,{}),`
`,e.jsx(n.h3,{id:"standard",children:"Standard"}),`
`,e.jsx(s,{of:t}),`
`,e.jsx(r,{of:t}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-notification-message opened
  >Notification text goes here</scale-notification-message
>
`})}),`
`,e.jsx(n.h3,{id:"scoped-css-variables",children:"Scoped CSS variables"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-css",children:`:host {
  --width: 100%;
  --radius: var(--telekom-radius-standard);
  --border: var(--telekom-line-weight-standard) solid transparent;

  --background-error: var(--telekom-color-functional-danger-subtle);
  --background-warning: var(--telekom-color-functional-warning-subtle);
  --background-informational: var(
    --telekom-color-functional-informational-subtle
  );
  --background-success: var(--telekom-color-functional-success-subtle);
}
`})}),`
`,e.jsx(n.h3,{id:"variants",children:"Variants"}),`
`,e.jsx(n.h4,{id:"warning",children:"Warning"}),`
`,e.jsx(s,{of:d}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-notification-message variant="warning" opened>
  Notification text goes here
</scale-notification-message>
`})}),`
`,e.jsx(n.h4,{id:"error",children:"Error"}),`
`,e.jsx(s,{of:m}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-notification-message variant="error" opened>
  Notification text goes here
</scale-notification-message>
`})}),`
`,e.jsx(n.h4,{id:"success",children:"Success"}),`
`,e.jsx(s,{of:h}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-notification-message variant="success" opened>
  Notification text goes here
</scale-notification-message>
`})}),`
`,e.jsx(n.h4,{id:"informational",children:"Informational"}),`
`,e.jsx(s,{of:g}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-notification-message variant="informational" opened>
  Notification text goes here
</scale-notification-message>
`})}),`
`,e.jsx(n.h3,{id:"dismissible",children:"Dismissible"}),`
`,e.jsx(s,{of:f}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-notification-message dismissible opened>
  Notification text goes here
</scale-notification-message>
`})}),`
`,e.jsx(n.h3,{id:"timeout",children:"Timeout"}),`
`,e.jsx(s,{of:x}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-notification-message auto-hide-duration="4000" auto-hide opened>
  Notification text goes here
</scale-notification-message>
`})}),`
`,e.jsx(n.h3,{id:"with-text",children:"With Text"}),`
`,e.jsx(s,{of:p}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-notification-message opened>
  Notification text goes here.
  <p slot="text">Here you can add some more text.</p>
</scale-notification-message>
`})}),`
`,e.jsx(N,{en:b,de:v})]})}function X(i={}){const{wrapper:n}={...o(),...i.components};return n?e.jsx(n,{...i,children:e.jsx(a,{...i})}):a(i)}export{X as default};
