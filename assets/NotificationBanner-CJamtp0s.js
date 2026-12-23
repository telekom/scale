import{j as n,c as r,C as i,e as c}from"./index-B8npnx8x.js";import{useMDXComponents as s}from"./react-CbG3jeq7.js";import{S as l,a,W as d,E as h,b as x,I as m,D as f,T as p,c as g,d as j,e as u}from"./NotificationBanner.stories-B-8qA5xm.js";import{C as b,E as N}from"./ComponentPage-DqlQhgp-.js";import{U as k}from"./Localized-CFjzLxmC.js";import"./iframe-DEybu7pF.js";import"./index-8_2S3kac.js";import"./vue-Bqnjz1mc.js";import"./vue.esm-bundler-CJuSetBl.js";import"./index-B-lxVbXh.js";import"./v4-CtRu48qb.js";import"./index-Cjtek40T.js";import"./globals-DnLKExGb.js";const v=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Notification Banner</h1>
    <img src="assets/deprecated.png" alt="Deprecated Component" />
</div>

We no longer support the Notification Banner. Please use the [Notification](?path=/docs/components-notification--docs) instead.
`,w=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Notification Banner</h1>
    <img src="assets/deprecated.png" alt="Deprecated Component" />
</div>

Wir unterstützen die Notification Banner nicht mehr. Bitte verwende stattdessen den [Notification](?path=/docs/components-notification--docs).
`;function o(t){const e={code:"code",h3:"h3",h4:"h4",pre:"pre",...s(),...t.components};return n.jsxs(n.Fragment,{children:[n.jsx(r,{of:l}),`
`,n.jsx(b,{title:"Notification Banner",badge:"deprecated"}),`
`,n.jsx(N,{}),`
`,n.jsx(e.h3,{id:"standard",children:"Standard"}),`
`,n.jsx(i,{of:a}),`
`,n.jsx(c,{of:a}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-notification-banner opened
  >Notification text goes here</scale-notification-banner
>
`})}),`
`,n.jsx(e.h3,{id:"scoped-css-variables",children:"Scoped CSS variables"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-css",children:`:host {
  --width: 100%;
  --radius: var(--telekom-radius-standard);

  --background-error: var(--telekom-color-functional-danger-subtle);
  --background-warning: var(--telekom-color-functional-warning-subtle);
  --background-informational: var(
    --telekom-color-functional-informational-subtle
  );
  --background-success: var(--telekom-color-functional-success-subtle);
}
`})}),`
`,n.jsx(e.h3,{id:"variants",children:"Variants"}),`
`,n.jsx(e.h4,{id:"warning",children:"Warning"}),`
`,n.jsx(i,{of:d}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-notification-banner variant="warning" opened>
  Notification text goes here
</scale-notification-banner>
`})}),`
`,n.jsx(e.h4,{id:"error",children:"Error"}),`
`,n.jsx(i,{of:h}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-notification-banner variant="error" opened>
  Notification text goes here
</scale-notification-banner>
`})}),`
`,n.jsx(e.h4,{id:"success",children:"Success"}),`
`,n.jsx(i,{of:x}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-notification-banner variant="success" opened>
  Notification text goes here
</scale-notification-banner>
`})}),`
`,n.jsx(e.h4,{id:"informational",children:"Informational"}),`
`,n.jsx(i,{of:m}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-notification-banner variant="informational" opened>
  Notification text goes here
</scale-notification-banner>
`})}),`
`,n.jsx(e.h3,{id:"dismissible",children:"Dismissible"}),`
`,n.jsx(i,{of:f}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-notification-banner dismissible opened>
  Notification text goes here
</scale-notification-banner>
`})}),`
`,n.jsx(e.h3,{id:"timeout",children:"Timeout"}),`
`,n.jsx(i,{of:p}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-notification-banner auto-hide auto-hide-duration="4000" opened>
  Notification text goes here
</scale-notification-banner>
`})}),`
`,n.jsx(e.h3,{id:"with-text",children:"With Text"}),`
`,n.jsx(i,{of:g}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-notification-banner opened>
  Notification text goes here.
  <p slot="text">Here you can add some more text.</p>
</scale-notification-banner>
`})}),`
`,n.jsx(e.h3,{id:"with-link",children:"With Link"}),`
`,n.jsx(i,{of:j}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-notification-banner opened>
  Notification text goes here.
  <p slot="link">Link Text</p>
</scale-notification-banner>
`})}),`
`,n.jsx(e.h3,{id:"with-link-and-text",children:"With Link and Text"}),`
`,n.jsx(i,{of:u}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-notification-banner opened>
  Notification text goes here.
  <p slot="text">Here you can add some more text.</p>
  <p slot="link">Link Text</p>
</scale-notification-banner>
`})}),`
`,n.jsx(k,{en:v,de:w})]})}function X(t={}){const{wrapper:e}={...s(),...t.components};return e?n.jsx(e,{...t,children:n.jsx(o,{...t})}):o(t)}export{X as default};
