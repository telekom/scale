import{j as n,c,C as e,e as r}from"./index-B8npnx8x.js";import{useMDXComponents as s}from"./react-CbG3jeq7.js";import{S as l,a as o,W as d,E as h,b as p,I as m,T as f,c as x,d as j}from"./NotificationToast.stories-DZkygJ0F.js";import{C as u,E as g}from"./ComponentPage-DqlQhgp-.js";import{U as N}from"./Localized-CFjzLxmC.js";import"./iframe-DEybu7pF.js";import"./index-8_2S3kac.js";import"./vue-Bqnjz1mc.js";import"./vue.esm-bundler-CJuSetBl.js";import"./index-B-lxVbXh.js";import"./v4-CtRu48qb.js";import"./index-Cjtek40T.js";import"./globals-DnLKExGb.js";const v=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Notification Toast</h1>
    <img src="assets/deprecated.png" alt="Deprecated Component" />
</div>

We no longer support the Notification Toast. Please use the [Notification](?path=/docs/components-notification--docs) instead.
`,I=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Notification Toast</h1>
    <img src="assets/deprecated.png" alt="Deprecated Component" />
</div>

Wir unterstützen die Notification Toast nicht mehr. Bitte verwende stattdessen den [Notification](?path=/docs/components-notification--docs).
`;function i(a){const t={code:"code",h3:"h3",pre:"pre",...s(),...a.components};return n.jsxs(n.Fragment,{children:[n.jsx(c,{of:l}),`
`,n.jsx(u,{title:"Notification Toast",badge:"deprecated"}),`
`,n.jsx(g,{}),`
`,n.jsx(t.h3,{id:"standard",children:"Standard"}),`
`,n.jsx(e,{of:o}),`
`,n.jsx(r,{of:o}),`
`,n.jsx(t.pre,{children:n.jsx(t.code,{className:"language-html",children:`<scale-notification-toast opened>
  <p slot="header">Informational toast headline</p>
</scale-notification-toast>
`})}),`
`,n.jsx(t.h3,{id:"warning",children:"Warning"}),`
`,n.jsx(e,{of:d}),`
`,n.jsx(t.pre,{children:n.jsx(t.code,{className:"language-html",children:`<scale-notification-toast variant="warning" opened>
  <p slot="header">Informational toast headline</p>
</scale-notification-toast>
`})}),`
`,n.jsx(t.h3,{id:"error",children:"Error"}),`
`,n.jsx(e,{of:h}),`
`,n.jsx(t.pre,{children:n.jsx(t.code,{className:"language-html",children:`<scale-notification-toast variant="error" opened>
  <p slot="header">Informational toast headline</p>
</scale-notification-toast>
`})}),`
`,n.jsx(t.h3,{id:"success",children:"Success"}),`
`,n.jsx(e,{of:p}),`
`,n.jsx(t.pre,{children:n.jsx(t.code,{className:"language-html",children:`<scale-notification-toast variant="success" opened>
  <p slot="header">Informational toast headline</p>
</scale-notification-toast>
`})}),`
`,n.jsx(t.h3,{id:"informational",children:"Informational"}),`
`,n.jsx(e,{of:m}),`
`,n.jsx(t.pre,{children:n.jsx(t.code,{className:"language-html",children:`<scale-notification-toast variant="informational" opened>
  <p slot="header">Informational toast headline</p>
</scale-notification-toast>
`})}),`
`,n.jsx(t.h3,{id:"timeout",children:"Timeout"}),`
`,n.jsx(e,{of:f}),`
`,n.jsx(t.pre,{children:n.jsx(t.code,{className:"language-html",children:`<scale-notification-toast opened>
  <p slot="header" auto-hide auto-hide-duration="4000">
    Informational toast headline
  </p>
</scale-notification-toast>
`})}),`
`,n.jsx(t.h3,{id:"with-text",children:"With Text"}),`
`,n.jsx(e,{of:x}),`
`,n.jsx(t.pre,{children:n.jsx(t.code,{className:"language-html",children:`<scale-notification-toast>
  <p slot="header">Informational toast headline</p>
  <p slot="body">Subheadline goes here.</p>
</scale-notification-toast>
`})}),`
`,n.jsx(t.h3,{id:"with-link",children:"With Link"}),`
`,n.jsx(e,{of:j}),`
`,n.jsx(t.pre,{children:n.jsx(t.code,{className:"language-html",children:`<scale-notification-toast variant="success" opened>
  <p slot="header">Informational toast headline</p>
  <p slot="link">Link Text</p>
</scale-notification-toast>
`})}),`
`,n.jsx(N,{en:v,de:I})]})}function X(a={}){const{wrapper:t}={...s(),...a.components};return t?n.jsx(t,{...a,children:n.jsx(i,{...a})}):i(a)}export{X as default};
