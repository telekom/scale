import{j as n,c as r,C as i,e as c}from"./index-B8npnx8x.js";import{useMDXComponents as s}from"./react-CbG3jeq7.js";import{S as l,a,I as d,B as m,T as f,b as h,c as p,d as g,D as u,W as b}from"./Notification.stories-C7Q2A-Ff.js";import{C as N,E as x}from"./ComponentPage-DqlQhgp-.js";import{U as v}from"./Localized-CFjzLxmC.js";import"./iframe-DEybu7pF.js";import"./index-8_2S3kac.js";import"./vue-Bqnjz1mc.js";import"./vue.esm-bundler-CJuSetBl.js";import"./index-B-lxVbXh.js";import"./v4-CtRu48qb.js";import"./index-Cjtek40T.js";import"./globals-DnLKExGb.js";const j=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Notification</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

Notifications give users feedback about the status of the system or an action.

## General

Scale offers toast, banner, and inline notifications.

### When to use

Use notifications to:

- inform users about the status of an action,
- provide a system message, or
- communicate updates like "New Message".

### When not to use

Don't use a notification when:

- the user needs to confirm a decision to prevent or correct critical errors (here, use a modal instead).

## Basic types

### Toast notification

Toast notifications appear immediately after a specific event. They don’t refer to an object on the page and are temporarily displayed in a global position.
Toast notifications can cover other content and hide automatically after a short time. Alternatively, users can actively close them. If necessary, use a link to
provide further information.

![Image Name](assets/3_components/notifications/toast.png)

### Banner notification

Banner notifications communicate system messages. They are displayed above the page content.

![Image Name](assets/3_components/notifications/banner.png)

### Inline notification

Inline notifications give users feedback on an action. They are located in the corresponding section of the page.

![Image Name](assets/3_components/notifications/inline.png)

## Variants

### Informational notification

The informational notification gives users additional helpful information.

![Image Name](assets/3_components/notifications/variant_info.png)

### Success notification

The success notification confirms a successfully performed action.

![Image Name](assets/3_components/notifications/variant_success.png)

### Warning notification

The warning notification informs users about potentially unwanted results.

![Image Name](assets/3_components/notifications/variant_warning.png)

### Error notification

The error notification informs users about a failed action or error and may require an action to continue.

![Image Name](assets/3_components/notifications/variant_error.png)

## Elements

![Image Name](assets/3_components/notifications/elements.png)

### Icon (1)

The icon illustrates the basic message of the notification.

### Headline (2)

Formulate the text in a meaningful way and keep it as short as possible.

### Subheadline (3) (optional)

A supporting text is only necessary in exceptional cases.

### Link (4) (optional)

Use the link within the toast or banner notification (e.g., for further information).

### Close icon (5) (optional)

The close icon is optional.

## Positioning

### Toast notification

Toast notifications are usually placed on the top left or top right and can cover other content.

![Image Name](assets/3_components/notifications/position_toast.png)

### Banner notification

Center banner notifications above the page content.

![Image Name](assets/3_components/notifications/position_banner.png)

### Inline notification

Position inline notifications in the appropriate page area.

![Image Name](assets/3_components/notifications/position_inline.png)
`,I=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Notification</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

Notifications geben Nutzer\\*innen Feedback über den Status des Systems oder einer Aktion.

## Allgemein

Scale unterscheidet Toast, Banner und Inline Notifications.

### Verwende eine Notification, um

- Nutzer\\*innen über den Status einer Aktion zu informieren, oder um
- eine Systemmeldung auszugeben, oder um
- Updates wie "neue Nachrichten" zu kommunizieren.

### Verwende Notifications besser nicht, wenn

- Nutzer\\*innen eine Entscheidung bestätigen müssen, um mögliche Fehler zu verhindern oder zu korrigieren. Verwende in diesem Fall ein Modal.

## Basistypen

### Toast Notification

Toast Notifications erscheinen unmittelbar nach einem bestimmten Ereignis. Sie beziehen sich nicht auf ein Objekt auf der Seite und werden
vorübergehend an globaler Position eingeblendet. Toast Notifications können Inhalte verdecken und werden nach kurzer Zeit automatisch ausgeblendet.
Alternativ können sie aktiv geschlossen werden. Verwende bei Bedarf einen Link, um weiterführende Informationen anzubieten.

![Image Name](assets/3_components/notifications/toast.png)

### Banner Notification

Banner Notifications zeigen Systemmeldungen an. Sie werden oberhalb des Seiteninhalts eingeblendet.

![Image Name](assets/3_components/notifications/banner.png)

### Inline Notification

Inline Notifications geben Nutzer\\*innen Feedback auf eine Aktion. Sie sind im entsprechenden Teilbereich der Seite verortet.

![Image Name](assets/3_components/notifications/inline.png)

## Varianten

### Informational Notification

Die Informational Notification gibt Nutzer\\*innen zusätzliche und hilfreiche Informationen.

![Image Name](assets/3_components/notifications/variant_info.png)

### Success Notification

Die Sucess Notification bestätigt eine erfolgreich durchgeführte Aktion.

![Image Name](assets/3_components/notifications/variant_success.png)

### Warning Notification

Die Warning Notification informiert Nutzer\\*innen über möglicherweise unerwünschte Ergebnisse

![Image Name](assets/3_components/notifications/variant_warning.png)

### Error Notification

Die Error Notification informiert Nutzer\\*innen über eine fehlgeschlagene Aktion oder einen Fehler und verlangt möglicherweise eine Aktion, um fortfahren zu können.

![Image Name](assets/3_components/notifications/variant_error.png)

## Elemente

![Image Name](assets/3_components/notifications/elements.png)

### Icon (1)

Das Icon verdeutlicht die grundlegende Aussage der Notification.

### Headline (2)

Das Icon verdeutlicht die grundlegende Aussage der Notification.

### Subheadline (3) (optional)

Ein ergänzender Text ist nur in Ausnahmefällen notwendig.

### Link (4) (optional)

Nutze den Link innerhalb der Toast oder Banner Notification bspw. für weiterführende Informationen.

### Schließen-Symbol (5) (optional)

Das Schließen-Icon ist optional.

## Positionierung

### Toast Notification

Toast Notifications sitzen üblicherweise oben links oder rechts und können andere Inhalte verdecken.

![Image Name](assets/3_components/notifications/position_toast.png)

### Banner Notification

Banner Notifications sitzen zentriert oberhalb des Seiteninhalts.

![Image Name](assets/3_components/notifications/position_banner.png)

### Inline Notification

Positioniere Inline Notifications im entsprechenden Seitenbereich.

![Image Name](assets/3_components/notifications/position_inline.png)
`;function o(t){const e={code:"code",h3:"h3",h4:"h4",h5:"h5",p:"p",pre:"pre",...s(),...t.components};return n.jsxs(n.Fragment,{children:[n.jsx(r,{of:l}),`
`,n.jsx(N,{title:"Notification",badge:"aa"}),`
`,n.jsx(x,{}),`
`,n.jsx(e.h3,{id:"standard",children:"Standard"}),`
`,n.jsx(i,{of:a}),`
`,n.jsx(c,{of:a}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-notification
  heading="Success notification with icon, title, copytext and close"
  dismissible
  opened
>
  <span slot="text">Lorem ipsum dolor sit amet, consetetur tempordede invidunt ut labore et dolore.</span>
</scale-notification>
`})}),`
`,n.jsx(e.h4,{id:"scoped-css-variables",children:"Scoped CSS variables"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-css",children:`:host {
  --width: 100%;
  --width-toast: 25rem;
  --radius: var(--telekom-radius-standard);
  --spacing-y: var(--telekom-spacing-composition-space-06);
  --spacing-y-inner: var(--telekom-spacing-composition-space-04);
  --spacing-x-aside: var(--telekom-spacing-composition-space-14);

  --duration-in: var(--telekom-motion-duration-transition);
  --duration-out: var(--telekom-motion-duration-transition);
  --easing-in: var(--telekom-motion-easing-enter);
  --easing-out: var(--telekom-motion-easing-exit);
  --translate-x: 0;
  --translate-y: 0;
  --translate-z: 0;
}
`})}),`
`,n.jsx(e.h3,{id:"types",children:"Types"}),`
`,n.jsx(e.h4,{id:"inline-default",children:"Inline (default)"}),`
`,n.jsx(i,{of:d}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-notification
  heading="Info notification with icon, title and close"
  opened
></scale-notification>
`})}),`
`,n.jsx(e.h4,{id:"banner",children:"Banner"}),`
`,n.jsx(i,{of:m}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-notification
  heading="Success notification with icon, title and close"
  type="banner"
  variant="success"
></scale-notification>
`})}),`
`,n.jsx(e.h4,{id:"toast",children:"Toast"}),`
`,n.jsx(i,{of:f}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-notification
  heading="Warning toast headline"
  type="toast"
  variant="warning"
  dismissible
  opened
>
  <span slot="text">Lorem ipsum dolor sit amet, consetetur tempordede invidunt ut labore et dolore.</span>
</scale-notification>
`})}),`
`,n.jsx(e.h5,{id:"toast-stack",children:"Toast Stack"}),`
`,n.jsxs(e.p,{children:['In order to "toast" a notification, append it to a div with the ',n.jsx(e.code,{children:".scl-toast-stack"})," class. Listen to the ",n.jsx(e.code,{children:"scale-close"})," event if you'd like to remove them from the DOM after being dismissed."]}),`
`,n.jsx(i,{of:h}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<div class="scl-toast-stack">
  <scale-notification
    heading="Informational toast headline"
    type="toast"
    dismissible
    delay="10000"
    opened
  >
    <span slot="text">Lorem ipsum dolor sit amet, consetetur tempordede invidunt ut labore et dolore.</span>
  </scale-notification>
</div>
`})}),`
`,n.jsx(e.h3,{id:"variants",children:"Variants"}),`
`,n.jsx(e.h4,{id:"success",children:"Success"}),`
`,n.jsx(i,{of:p}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-notification
  heading="Success notification with icon and title"
  variant="success"
  opened
></scale-notification>
`})}),`
`,n.jsx(e.h4,{id:"informational-default",children:"Informational (default)"}),`
`,n.jsx(i,{of:g}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-notification
  heading="Informational notification with icon and title"
  variant="informational"
  opened
></scale-notification>
`})}),`
`,n.jsx(e.h4,{id:"danger",children:"Danger"}),`
`,n.jsx(i,{of:u}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-notification
  heading="Danger notification with icon and title"
  variant="danger"
  opened
></scale-notification>
`})}),`
`,n.jsx(e.h4,{id:"warning",children:"Warning"}),`
`,n.jsx(i,{of:b}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-notification
  heading="Warning notification with icon and title"
  variant="warning"
  opened
></scale-notification>
`})}),`
`,n.jsx(v,{en:j,de:I})]})}function L(t={}){const{wrapper:e}={...s(),...t.components};return e?n.jsx(e,{...t,children:n.jsx(o,{...t})}):o(t)}export{L as default};
