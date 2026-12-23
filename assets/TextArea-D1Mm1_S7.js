import{j as e,c as s,C as t,e as l}from"./index-B8npnx8x.js";import{useMDXComponents as i}from"./react-CbG3jeq7.js";import{S as c,a as r,P as d,H as h,W as m,D as x,R as g,M as p,b as u}from"./TextArea.stories-BmF-2pte.js";import{C as b,E as f}from"./ComponentPage-DqlQhgp-.js";import{U as v}from"./Localized-CFjzLxmC.js";import"./iframe-DEybu7pF.js";import"./index-8_2S3kac.js";import"./vue-Bqnjz1mc.js";import"./vue.esm-bundler-CJuSetBl.js";import"./index-B-lxVbXh.js";import"./v4-CtRu48qb.js";import"./index-Cjtek40T.js";import"./globals-DnLKExGb.js";const k=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Text Area</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

A text area allows users to enter one or multiple lines of text.

## General

The text area is an input control for multiple lines of text. It can vary in width and height depending on which type of input you need.

### When to use

Use a text area whenever users should be able to enter a longer piece of text. Typical use cases are comments or message fields.

### When not to use

If users don't need to enter multiple lines of text, use text fields instead.

## Elements

![Image Name](assets/3_components/text-area/text_area_elements.png)

#### Label (1)

The label clearly indicates what information a user should enter, e.g., "Your message".

#### Placeholder text (2) (Optional)

After a user clicks/taps the text area, the placeholder text offers a brief explanation of what to enter.

#### Information (3) (Optional)

When necessary, you can also provide additional information, such as "This information will remain anonymous".

#### Character count (4) (Optional)

If the number of characters is limited, the counter shows the max number of characters and the current character count.

#### Error (5)

If an error occurs, a corresponding text indicates what a user still needs to do, e.g., "Please fill out this field". If the input field has an information text, the error text will temporarily take its place.

#### Resize (6) (Optional)

Users can make the entire text visible with this resizing element.

## Scrolling

If the text is longer than the text area, the text area becomes scrollable. This even happens if the text area is resizable.

![Image Name](assets/3_components/text-area/text_area_scrolling.png)

## Disabled state

If the text area is disabled, users can't enter or change text. Use this state if a particular interaction is unavailable due to permissions or dependencies.

![Image Name](assets/3_components/text-area/text_area_disabled.png)

> The disabled state is exempt from the WCAG contrast minimum for text colors. You can find more information in the [WCAG guidelines](https://www.w3.org/TR/WCAG21/#contrast-minimum).

## Read only

Read-only text areas show prefilled text that users cannot edit or change. However, the content is accessible for screen readers. Use this state when you want users to read, but not edit, a specific piece of content.

![Image Name](assets/3_components/text-area/text_area_disabled_readonly.png)

## Related components

[Text Field](?path=/docs/components-text-field--docs)
`,w=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Text-Area</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

Eine Text-Area ermöglicht Nutzer\\*innen die Eingabe einer oder mehrerer Textzeilen.

## Allgemein

Eine Text-Area ist ein Eingabefeld für mehrere Textzeilen. Sie kann in der Breite und Höhe variieren, je nachdem, welche Art von Eingabe erforderlich ist.

### Verwende eine Text-Area, wenn

Nutzer\\*innen die Möglichkeit haben sollen, einen längeren Text einzugeben (z. B. für Kommentar- oder Nachrichtenfelder).

### Verwende besser keine Text-Areas, wenn

Nutzer\\*innen nur sehr kurze Texte eingeben müssen (hier eignen sich Text-Fields).

## Elemente

![Image Name](assets/3_components/text-area/text_area_elements.png)

#### Label (1)

Das Label gibt eindeutig an, welche Informationen die Nutzer\\*innen eingeben sollen (z. B. „Ihre Nachricht“).

#### Platzhaltertext (2) (optional)

Per Klick/Tap auf die Text-Area erscheint ein Platzhaltertext mit einer kurzen Erklärung, welche Informationen genau benötigt werden.

#### Informationstext (3) (optional)

Wenn nötig, kannst du auch noch eine zusätzliche Information angeben (z. B. „Diese Angaben bleiben anonym.“).

#### Zeichenanzahl (4) (optional)

Wenn die Anzahl der Zeichen begrenzt ist, zeige die maximale und die aktuell verbrauchte Zeichenanzahl in oder an der Text-Area an.

#### Fehlermeldung (5)

Bei nicht ausgefüllten, aber verpflichtenden Feldern erscheint eine Fehlermeldung (z. B. „Bitte füllen Sie dieses Feld aus."). Wenn die Text-Area einen Informationstext besitzt, erscheint der Fehlertext vorübergehend an dessen Stelle.

#### Variable Größe (6) (optional)

Mit diesem Element können Nutzer\\*innen den gesamten Text sichtbar machen.

## Scrollen

Ist der Text länger als der sichtbare Bereich, kannst du ihn scrollbar machen. Das gilt auch für den Fall, wenn die Größe der Text-Area veränderbar ist.

![Image Name](assets/3_components/text-area/text_area_scrolling.png)

## Deaktivierter Zustand

Ist die Text-Area deaktiviert, können Nutzer\\*innen keinen Text eingeben, beziehungsweise ihn nicht mehr ändern. Verwende diesen Zustand, wenn eine bestimmte Interaktion aufgrund von Berechtigungen oder Einschränkungen nicht verfügbar ist.

![Image Name](assets/3_components/text-area/text_area_disabled.png)

> Der deaktivierte Zustand (Disabled State) ist vom Kontrastminimum der WCAG für Textfarben ausgenommen. Weitere Informationen hierzu findest du in den [Richtlinien der WCAG](https://www.w3.org/TR/WCAG21/#contrast-minimum).

## Read-Only

Read-Only-Text-Areas zeigen einen vorausgefüllten Text an, den Nutzer\\*innen nicht bearbeiten können. Verwende diesen Zustand, wenn eine bestimmte Information nicht mehr editierbar, jedoch lesbar für Nutzer\\*innen sein soll. Der Inhalt von schreibgeschützten Textfeldern ist für Screen Reader zugänglich.

![Image Name](assets/3_components/text-area/text_area_disabled_readonly.png)

## Verwandte Komponenten

[Text Field](?path=/docs/components-text-field--docs)
`;function o(a){const n={code:"code",h3:"h3",h4:"h4",pre:"pre",...i(),...a.components};return e.jsxs(e.Fragment,{children:[e.jsx(s,{of:c}),`
`,e.jsx(b,{title:"Text Area",badge:"aa"}),`
`,e.jsx(f,{}),`
`,e.jsx(n.h3,{id:"standard",children:"Standard"}),`
`,e.jsx(t,{of:r}),`
`,e.jsx(l,{of:r}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-textarea label="Textarea" rows="3" resize="vertical"></scale-textarea>
`})}),`
`,e.jsx(n.h4,{id:"scoped-css-variables",children:"Scoped CSS variables"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-css",children:`scale-textarea {
  --transition: all var(--telekom-motion-duration-transition) var(
      --telekom-motion-easing-standard
    );
  --radius: var(--telekom-radius-standard);
  --border: var(--telekom-line-weight-standard) solid var(
      --telekom-color-ui-border-standard
    );
  --border-error: var(--telekom-line-weight-highlight) solid var(
      --telekom-color-functional-danger-standard
    );
  --border-color-hover: var(--telekom-color-ui-border-hovered);
  --border-color-focus: var(--telekom-color-ui-border-hovered);
  --border-color-disabled: var(--telekom-color-ui-border-disabled);
  --background-color-hover: var(--telekom-color-ui-state-fill-hovered);
  --background-color-disabled: none;
  --focus-outline: var(--telekom-line-weight-highlight) solid var(
      --telekom-color-functional-focus-standard
    );
  --spacing-x-control: var(--telekom-spacing-composition-space-05);
  --spacing-bottom-control: var(--telekom-spacing-composition-space-05);
  --spacing-top-control: calc(
    1.125rem - var(--telekom-spacing-composition-space-01)
  );
  --color-disabled: var(--telekom-color-text-and-icon-disabled);
  --background-disabled: transparent;
  --border-color-readonly: transparent;
  --background-readonly: var(--telekom-color-ui-disabled);

  /*meta*/
  --font-weight-meta: var(--telekom-typography-font-weight-bold);
  --font-size-meta: var(--telekom-typography-font-size-small);
  --line-height-meta: var(--telekom-typography-line-spacing-standard);
  --spacing-y-meta: var(--telekom-spacing-composition-space-03);
  --color-meta: var(--telekom-color-text-and-icon-standard);
  --color-meta-error: var(--telekom-color-text-and-icon-functional-danger);

  /*control*/
  /*
    18px 32px 4px 12px
    (subtracting 1px from border)
  */
  --spacing-control: 0 calc(2rem - var(--telekom-spacing-composition-space-01)) 0.25rem
    calc(0.75rem - var(--telekom-spacing-composition-space-01));
  --transition-control: var(--transition);
  --background-control: var(--telekom-color-ui-state-fill-standard);

  /*counter*/
  --transition-counter: var(--transition);
  --color-counter-error: var(--color-meta-error);

  /*placeholder*/
  --transition-placeholder: var(--transition);
  --color-placeholder: var(--telekom-color-text-and-icon-additional);

  /*label*/
  --color-label: var(--telekom-color-text-and-icon-additional);
  --color-label-readonly: var(--telekom-color-text-and-icon-standard);
  --z-index-label: var(--scl-z-index-10);
  --transition-label: var(--transition);
}
`})}),`
`,e.jsx(n.h3,{id:"placeholder",children:"Placeholder"}),`
`,e.jsx(t,{of:d}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-textarea
  label="Placeholder"
  placeholder="this is the placeholder"
></scale-textarea>
`})}),`
`,e.jsx(n.h3,{id:"helper-text",children:"Helper Text"}),`
`,e.jsx(t,{of:h}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-textarea
  label="Helper Text"
  helper-text="Make sure to fill this"
></scale-textarea>
`})}),`
`,e.jsx(n.h3,{id:"with-error",children:"With Error"}),`
`,e.jsx(t,{of:m}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-textarea
  label="With Error"
  helper-text="Something is wrong"
  invalid="true"
></scale-textarea>
`})}),`
`,e.jsx(n.h3,{id:"disabled",children:"Disabled"}),`
`,e.jsx(t,{of:x}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-textarea label="Disabled" disabled></scale-textarea>
`})}),`
`,e.jsx(n.h3,{id:"read-only",children:"Read Only"}),`
`,e.jsx(t,{of:g}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-textarea
  label="Read only"
  value="This cannot be changed"
  readonly
></scale-textarea>
`})}),`
`,e.jsx(n.h3,{id:"max-length-with-counter",children:"Max Length With Counter"}),`
`,e.jsx(t,{of:p}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-textarea
  label="Max Length With Counter"
  max-length="10"
  counter
></scale-textarea>
`})}),`
`,e.jsx(n.h3,{id:"more-rows",children:"More rows"}),`
`,e.jsx(t,{of:u}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-textarea label="More rows" rows="10"></scale-textarea>
`})}),`
`,e.jsx(v,{en:k,de:w})]})}function M(a={}){const{wrapper:n}={...i(),...a.components};return n?e.jsx(n,{...a,children:e.jsx(o,{...a})}):o(a)}export{M as default};
