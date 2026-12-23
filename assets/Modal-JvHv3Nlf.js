import{j as e,c as l,C as a,e as r}from"./index-B8npnx8x.js";import{useMDXComponents as i}from"./react-CbG3jeq7.js";import{S as c,a as t,b as d,c as m,N as h,W as u,d as p}from"./Modal.stories-Z1_JS2TN.js";import{C as g,E as f}from"./ComponentPage-DqlQhgp-.js";import{U as b}from"./Localized-CFjzLxmC.js";import"./iframe-DEybu7pF.js";import"./index-8_2S3kac.js";import"./vue-Bqnjz1mc.js";import"./vue.esm-bundler-CJuSetBl.js";import"./index-B-lxVbXh.js";import"./v4-CtRu48qb.js";import"./index-Cjtek40T.js";import"./globals-DnLKExGb.js";const y=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Modal</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

Modal dialogs require immediate attention and interrupt the user's workflow. They appear whenever the user needs information or has to make a decision to complete a task.

## General

A modal dialog appears as an overlay. The main content of the page is disabled until the user interacts with the modal.

### When to use

Use a modal if:

- you need to provide warnings and urgent information about the user's current task (e.g., system errors or the consequence of a user's action),
- the system requires critical information from the user to execute the current process,
- particular information from the user would make a process easier for them to continue, or
- the user needs to confirm a decision to prevent or correct critical errors.

### When not to use

Don't use a modal for:

- information or actions that are not related to the current user flow (this might prevent users from completing their task) or
- complex decision making that requires information the modal doesn't provide (this might force users to switch between the modal and main page, which would critically affect the user experience).

## Elements

![Image Name](assets/3_components/modal/Modal_Basic.png)

#### Title (1)

A title is mandatory and should be short and concise.

#### Content (2)

Different kinds of content are possible. Once the modal reaches its maximum display height, the content starts scrolling.

#### Action area (3)

The action area can contain one primary button and up to two secondary buttons. The primary button should represent a positive action (confirm, save); the secondary buttons represent negative or less important actions (delete, cancel).

#### Close Icon (4)

The close icon is mandatory.

## Scrolling

If the content exceeds the space provided by the modal, the content becomes scrollable.
To frame the scrollable area, an overlay highlights the action bar. A divider appears below the header.

![Image Name](assets/3_components/modal/Modal_Scrolling.png)

## Sizes

### Desktop

For desktops, modals come in sizes S, L, or XL and span 6, 8, or 12 columns, respectively. Select the modal size that best fits the amount of content for your use case.

![Image Name](assets/3_components/modal/modal-large.png)
![Image Name](assets/3_components/modal/modal-medium.png)
![Image Name](assets/3_components/modal/modal-small.png)

### Mobile

On mobile, all modals have the same size: full width (4 columns).

![Image Name](assets/3_components/modal/mobile_4columns.png)

## Best practices

- Clearly describe the confirmed action and explain the potential consequences.
- Both title and button should indicate which action will occur.
- Never use a primary button if the action is destructive or irreversible.
`,k=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Modal</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

Modale Dialoge erfordern sofortige Aufmerksamkeit und unterbrechen die Nutzer\\*innen in ihrem Workflow. Sie erscheinen immer dann, wenn Nutzer\\*innen für die Erledigung einer Aufgabe eine Information benötigen oder sie eine Entscheidung treffen müssen.

## Allgemein

Der modale Dialog wird als Overlay angezeigt. Der Hauptinhalt der Seite ist nicht mehr bedienbar, bis der\\*die Nutzer\\*in darauf reagiert.

### Verwende einen modalen Dialog, wenn

- du Warnungen oder dringende Informationen ausgeben musst (zum Beispiel Systemfehler oder Konsequenzen einer Aktion),
- das System Informationen der Nutzer\\*innen benötigt, um einen Prozess auszuführen,
- die Eingabe bestimmter Informationen die Fortsetzung eines Prozesses für die Nutzer\\*innen erleichtert oder
- Nutzer\\*innen eine Entscheidung bestätigen müssen, um mögliche Fehler zu verhindern oder zu korrigieren.

### Verwende modale Dialoge besser nicht, wenn

- die gezeigten Informationen in keinem Zusammenhang mit dem aktuellen User Flow stehen (dies könnte Nutzer\\*innen daran hindern, eine Aufgabe fertigzustellen) oder
- es um komplexe Entscheidungen geht, die mehr Informationen benötigen, als ein modaler Dialog bereitstellen kann (dies könnte Nutzer\\*innen dazu zwingen, zwischen dem modalen Dialog und der Hauptseite zu wechseln, was die User Experience negativ beeinflussen würde).

## Elemente

![Image Name](assets/3_components/modal/Modal_Basic.png)

#### Titel (1)

Der Titel ist obligatorisch. Er sollte kurz und prägnant sein.

#### Inhalt (2)

Es sind verschiedene Längen von Inhalten möglich. Wenn der Inhalt den Inhaltsbereich überschreitet, kann der restliche Teil durch Scrollen angezeigt werden.

#### Aktionsbereich (3)

Im Aktionsbereich der Nutzer\\*innen können eine primäre und bis zu zwei sekundäre Schaltflächen stehen. Die primäre Schaltfläche sollte eine positive Aktion darstellen, wie zum Beispiel „Bestätigen“ oder „Speichern“. Sekundär-Schaltflächen können negative oder weniger wichtige Aktionen anzeigen, wie „Löschen" oder „Abbrechen".

#### Schließen-Symbol (4)

Das Schließen-Symbol ist bei jedem modalen Dialog vorhanden.

## Scrollen

Das Modal wird scrollbar, sobald der Inhalt mehr Platz benötigt als das Modal zur Verfügung stellt.
Ein Overlay grenzt den Aktionsbereich vom scrollbaren Bereich ab. Unter dem Titel erscheint eine Trennlinie.

![Image Name](assets/3_components/modal/Modal_Scrolling.png)

## Größen

### Desktop

Für Desktop-Anwendungen stehen modale Dialoge in den Größen S, L oder XL zur Verfügung. Sie umfassen jeweils 6, 8 oder 12 Spalten. Wähle die Größe, die am besten zur Menge des Inhalts und den jeweiligen Anwendungsfall passt.

![Image Name](assets/3_components/modal/modal-large.png)
![Image Name](assets/3_components/modal/modal-medium.png)
![Image Name](assets/3_components/modal/modal-small.png)

### Mobil

Auf kleinen Geräten werden alle modalen Dialoge über die volle Breite (4 Spalten) dargestellt.

![Image Name](assets/3_components/modal/mobile_4columns.png)

## Best Practices

- Beschreibe die Handlungsmöglichkeiten und die resultierenden Folgen klar und deutlich.
- Sowohl der Titel als auch die Schaltflächen beschreiben, welche Aktion danach erfolgt.
- Benutze niemals eine primäre Schaltfläche für destruktive oder irreversible Aktionen.
`;function s(o){const n={code:"code",h3:"h3",h4:"h4",p:"p",pre:"pre",...i(),...o.components};return e.jsxs(e.Fragment,{children:[e.jsx(l,{of:c}),`
`,e.jsx(g,{title:"Modal",badge:"aa"}),`
`,e.jsx(f,{}),`
`,e.jsx(n.h3,{id:"standard",children:"Standard"}),`
`,e.jsx(a,{of:t}),`
`,e.jsx(r,{of:t}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-modal heading="Today is your lucky day" id="modal">
  <p>Hello. Welcome. What a pleasure it is to have you.</p>
  <scale-button slot="action" variant="secondary" onclick="closeModal()">
    Cancel
  </scale-button>
  <scale-button slot="action"> Primary Action </scale-button>
</scale-modal>

<script>
  const modal = document.getElementById('modal');
  function openModal() {
    modal.opened = true;
  }
  function closeModal() {
    modal.opened = false;
  }
<\/script>
`})}),`
`,e.jsx(n.h4,{id:"scoped-css-variables",children:"Scoped CSS variables"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-css",children:`:host {
  --spacing-x: var(--telekom-spacing-composition-space-06);
  --background-overlay: var(
    --telekom-color-background-backdrop,
    rgba(108, 108, 108, 0.7)
  );

  --max-height-window: calc(
    100vh - (2 * var(--telekom-spacing-composition-space-19))
  );
  --min-height-window: ; /* undefined by design */
  --radius-window: var(--telekom-radius-large);
  --box-shadow-window: var(--telekom-shadow-top);
  --background-window: var(--telekom-color-background-surface);
  --color-window: var(--telekom-color-text-and-icon-standard);

  /*
    we're rudimentarily creating a grid here
    in the following modal--size-*,
    with 6, 8 and 12 columns

    -spacing-56 !== --telekom-spacing-unrelated-sm
  */
  --size-window-small: calc(
    (6 * var(--telekom-spacing-unit-x14, 3.5rem)) +
      (5 * var(--telekom-spacing-composition-space-10))
  );
  --size-window-default: calc(
    (8 * var(--telekom-spacing-unit-x14, 3.5rem)) +
      (7 * var(--telekom-spacing-composition-space-10))
  );
  --size-window-large: calc(
    (12 * var(--telekom-spacing-unit-x14, 3.5rem)) +
      (11 * var(--telekom-spacing-composition-space-10))
  );

  --spacing-x-header: var(--telekom-spacing-composition-space-08);
  --spacing-y-header: var(--telekom-spacing-composition-space-08);

  --border-bottom-header-has-scroll: var(--telekom-line-weight-standard) solid
    var(--telekom-color-ui-subtle);

  --font-family-heading: var(--telekom-typography-font-family-sans);
  --font-size-heading: var(--telekom-typography-font-size-callout);
  --font-weight-heading: var(--telekom-typography-font-weight-extra-bold);

  --spacing-close-button: var(--telekom-spacing-composition-space-04);
  --radius-close-button: var(--telekom-radius-standard);
  --transition-close-button: all var(--telekom-motion-duration-transition)
    var(--telekom-motion-easing-standard);
  --box-shadow-close-button-focus: 0 0 0 var(--telekom-line-weight-highlight)
    var(--telekom-color-functional-focus-standard);
  --color-close-button: var(--telekom-color-text-and-icon-standard);
  --color-close-button-hover: var(--telekom-color-primary-hovered);
  --color-close-button-active: var(--telekom-color-primary-pressed);

  --spacing-x-body-wrapper: var(--telekom-spacing-composition-space-08);
  --spacing-y-body: var(--telekom-spacing-composition-space-08);

  --spacing-actions: var(--telekom-spacing-composition-space-06)
    var(--telekom-spacing-composition-space-08)
    var(--telekom-spacing-composition-space-08);

  --spacing-x-actions-slotted: var(--telekom-spacing-composition-space-04);
  --background-actions-has-scroll: var(
    --telekom-color-background-surface-subtle
  );  
}
`})}),`
`,e.jsx(n.p,{children:"For Shadow Parts, please inspect the element's #shadow."}),`
`,e.jsx(n.h3,{id:"standard-small",children:"Standard Small"}),`
`,e.jsx(a,{of:d}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-modal heading="Today is your lucky day" size="small" id="modal">
  <p>Hello. Welcome. What a pleasure it is to have you.</p>
  <scale-button slot="action" variant="secondary" onclick="closeModal()">
    Cancel
  </scale-button>
  <scale-button slot="action"> Primary Action </scale-button>
</scale-modal>

<script>
  const modal = document.getElementById('modal');
  function openModal() {
    modal.opened = true;
  }
  function closeModal() {
    modal.opened = false;
  }
<\/script>
`})}),`
`,e.jsx(n.h3,{id:"standard-large",children:"Standard Large"}),`
`,e.jsx(a,{of:m}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-modal heading="Today is your lucky day" size="large" id="modal">
  <p>Hello. Welcome. What a pleasure it is to have you.</p>
  <scale-button slot="action" variant="secondary" onclick="closeModal()">
    Cancel
  </scale-button>
  <scale-button slot="action"> Primary Action </scale-button>
</scale-modal>

<script>
  const modal = document.getElementById('modal');
  function openModal() {
    modal.opened = true;
  }
  function closeModal() {
    modal.opened = false;
  }
<\/script>
`})}),`
`,e.jsx(n.h3,{id:"with-no-actions",children:"With No Actions"}),`
`,e.jsx(a,{of:h}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-modal heading="Today is your lucky day" size="small" id="modal">
  <p>Hello. Welcome. What a pleasure it is to have you.</p>
</scale-modal>

<script>
  const modal = document.getElementById('modal');
  function openModal() {
    modal.opened = true;
  }
  function closeModal() {
    modal.opened = false;
  }
<\/script>
`})}),`
`,e.jsx(n.h3,{id:"with-no-body",children:"With No Body"}),`
`,e.jsx(a,{of:u}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-modal heading="Today is your lucky day" size="small" id="modal">
  <scale-button slot="action" variant="secondary" onclick="closeModal()">
    Cancel
  </scale-button>
  <scale-button slot="action"> Primary Action </scale-button>
</scale-modal>

<script>
  const modal = document.getElementById('modal');
  function openModal() {
    modal.opened = true;
  }
  function closeModal() {
    modal.opened = false;
  }
<\/script>
`})}),`
`,e.jsx(n.h3,{id:"scrolling-with-actions",children:"Scrolling With Actions"}),`
`,e.jsx(a,{of:p}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-modal heading="Today is your lucky day" id="modal">
  <p>Hello. Welcome. What a pleasure it is to have you.</p>
  <p>...</p>
  <p>...</p>
  <p>...</p>
  <p>...</p>
  <scale-button slot="action" variant="secondary" onclick="closeModal()">
    Cancel
  </scale-button>
  <scale-button slot="action"> Primary Action </scale-button>
</scale-modal>

<script>
  const modal = document.getElementById('modal');
  function openModal() {
    modal.opened = true;
  }
  function closeModal() {
    modal.opened = false;
  }
<\/script>
`})}),`
`,e.jsx(b,{en:y,de:k})]})}function B(o={}){const{wrapper:n}={...i(),...o.components};return n?e.jsx(n,{...o,children:e.jsx(s,{...o})}):s(o)}export{B as default};
