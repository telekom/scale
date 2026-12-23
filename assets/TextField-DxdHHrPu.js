import{j as e,c as l,C as t,e as s}from"./index-BAfdqJo3.js";import{useMDXComponents as o}from"./react-DE_6CdnB.js";import{S as d,a as i,T as c,P as h,H as m,W as u,b as p,c as x,D as g,R as f,M as b}from"./TextField.stories-Y-6OJCRs.js";import{C as v,E as w}from"./ComponentPage-Dc830ch5.js";import{U as k}from"./Localized-CCRkG25P.js";import"./iframe-62U5nIRB.js";import"./index-8_2S3kac.js";import"./vue-Bqnjz1mc.js";import"./vue.esm-bundler-CJuSetBl.js";import"./index-B-lxVbXh.js";import"./v4-CtRu48qb.js";import"./index-Cjtek40T.js";import"./globals-DM3_8k7A.js";const j=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Text Field</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

A text field allows users to enter a single line of text.

## General

A text field is an input control for a single line of text. It can vary in width depending on which type of input you need.

### When to use

Use input fields when users should enter information like:

- email addresses,
- passwords,
- phone numbers,
- date, month, week, time, datetime-local
- or any other kind of information as free text.

### When not to use

Don't use a text field when users need to:

- search for something (here use the search component) or
- enter more than one line of input (use a text area instead).

## Elements

![Image Name](assets/3_components/text-input/input-field-elements.png)

#### Label (1)

The label clearly indicates what information a user should enter, e.g., "Last name".

#### Placeholder text (2) (Optional)

After a user clicks/taps the text area, the placeholder text offers a brief explanation of what to enter.

#### Information (3) (Optional)

When necessary, you can also provide additional information to help users, such as "This information will remain anonymous".

#### Character count (4) (Optional)

If the number of characters is limited, the counter shows the max number of characters and the current character count.

#### Error (5)

If an error occurs, a corresponding text indicates what a user still needs to do, e.g., "Please enter your name". If the input field has an information text, the error text will temporarily take its place.

## Disabled state

If the text field is disabled, the user can't enter or change text. Use this state if a particular interaction is unavailable due to permissions or dependencies.

![Image Name](assets/3_components/text-input/input_disabled.png)

> The disabled state is exempt from the WCAG contrast minimum for text colors. You can find more information in the [WCAG guidelines](https://www.w3.org/TR/WCAG21/#contrast-minimum).

## Read only

Read-only text fields show prefilled text that users cannot edit or change. However, the content is accessible for screen readers. Use this state when you want users to read, but not edit, a particular piece of content.

![Image Name](assets/3_components/text-input/input_readonly.png)

## Best practices

- Declare text fields for specific data formats accordingly (e.g., for types like text, number, email, or password).

- Group text fields that are related to the same topic.

- Arrange input fields in a single-column layout to not disturb the user's editing flow. Exceptions are logically related fields like postal code and city.

- Mark mandatory inputs and reduce optional inputs as much as possible.

- Explain all input requirements, for example for passwords or credit card numbers.

## Related components

[Text Area](?path=/docs/components-text-area--docs)
`,y=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Text-Field</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

Ein Text-Field ermöglicht die Eingabe einer einzelnen Textzeile.

## Allgemein

Ein Text-Field ist ein Eingabefeld für eine einzelne Textzeile. Das Feld kann in seiner Breite variieren, je nachdem, welche Art von Eingabe erforderlich ist.

### Verwende ein Text-Field für Abfragen, wie

- E-Mail-Adresse,
- Passwort,
- Telefonnummer und
- Sonstiges als Freitext.

### Verwende besser keine Text-Fields, wenn

- Nutzer\\*innen etwas suchen sollen (hier eignet sich ein Suchfeld) oder
- sie mehr als eine Zeile eingeben müssen (hier eignet sich die Text-Area).

## Elemente

![Image Name](assets/3_components/text-input/input-field-elements.png)

#### Label (1)

Das Label gibt eindeutig an, welche Informationen die Nutzer\\*innen eingeben sollen (z. B. „Nachname“).

#### Platzhaltertext (2) (optional)

Per Klick/Tap auf das Text-Field erscheint ein Platzhaltertext mit einer kurzen Erklärung, welche Information benötigt wird.

#### Information (3) (optional)

Wenn nötig, kannst du auch noch eine zusätzliche Information angeben (z. B. „Diese Angaben bleiben anonym.“).

#### Zeichenanzahl (4) (optional)

Wenn die Anzahl der Zeichen begrenzt ist, zeige die maximale und die aktuell verbrauchte Zeichenanzahl im oder am Text-Field an.

#### Fehlermeldung (5)

Bei nicht ausgefüllten, aber verpflichtenden Feldern erscheint eine Fehlermeldung (z. B. „Bitte füllen Sie dieses Feld aus."). Wenn das Text-Field einen Informationstext besitzt, erscheint der Fehlertext vorübergehend an dessen Stelle.

## Deaktivierter Zustand

Ist das Text-Field deaktiviert, können Nutzer\\*innen keinen Text eingeben, beziehungsweise ihn nicht mehr ändern. Verwende diesen Zustand, wenn eine bestimmte Interaktion aufgrund von Berechtigungen oder Einschränkungen nicht verfügbar ist.

![Image Name](assets/3_components/text-input/input_disabled.png)

> Der deaktivierte Zustand (Disabled State) ist vom Kontrastminimum der WCAG für Textfarben ausgenommen. Weitere Informationen hierzu findest du in den [Richtlinien der WCAG](https://www.w3.org/TR/WCAG21/#contrast-minimum).

## Read-Only

Read-Only-Text-Fields zeigen einen vorausgefüllten Text an, den Nutzer\\*innen nicht bearbeiten können. Verwende diesen Zustand, wenn eine bestimmte Information nicht mehr editierbar, jedoch lesbar für Nutzer\\*innen sein soll. Der Inhalt von schreibgeschützten Textfeldern ist für Screen Reader zugänglich.

![Image Name](assets/3_components/text-input/input_readonly.png)

## Best Practices

- Kennzeichne Text-Fields entsprechend der benötigten Eingabe (z. B. für Texte, Zahlen, E-Mail-Adressen oder Passwörter).

- Gruppiere Text-Fields, die sich auf dasselbe Thema beziehen.

- Ordne Text-Fields in einem einspaltigen Layout an, um den Bearbeitungsfluss der Nutzer\\*innen nicht zu stören. Ausnahmen sind logisch zusammenhängende Felder, wie Postleitzahl und Ort.

- Markiere Pflichtangaben und reduziere optionale Angaben so weit wie möglich.

- Erkläre alle Eingabebedingungen, zum Beispiel bei Passwörtern oder Kreditkartennummern.

## Verwandte Komponenten

[Text Area](?path=/docs/components-text-area--docs)
`;function r(a){const n={code:"code",h3:"h3",h4:"h4",pre:"pre",...o(),...a.components};return e.jsxs(e.Fragment,{children:[e.jsx(l,{of:d}),`
`,e.jsx(v,{title:"Text Field",badge:"aa"}),`
`,e.jsx(w,{}),`
`,e.jsx(n.h3,{id:"standard",children:"Standard"}),`
`,e.jsx(t,{of:i}),`
`,e.jsx(s,{of:i}),`
`,e.jsx(n.h4,{id:"scoped-css-variables",children:"Scoped CSS variables"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-css",children:`scale-text-field {
  --transition: all var(--telekom-motion-duration-transition) var(
      --telekom-motion-easing-standard
    );
  --radius: var(--telekom-radius-standard);
  --border: var(--telekom-spacing-composition-space-01) solid var(
      --telekom-color-ui-border-standard
    );
  --border-error: var(--telekom-spacing-composition-space-02) solid var(
      --telekom-color-functional-danger-standard
    );
  --border-success: var(--telekom-spacing-composition-space-02) solid var(
      --telekom-color-functional-success-standard
    );
  --border-warning: var(--telekom-spacing-composition-space-02) solid var(
      --telekom-color-functional-warning-standard
    );
  --border-color-hover: var(--telekom-color-ui-border-hovered);
  --border-color-focus: var(--telekom-color-ui-border-hovered);
  --border-color-disabled: var(--telekom-color-ui-border-disabled);
  --background-color-hover: var(--telekom-color-ui-state-fill-hovered);
  --background-color-disabled: none;
  --focus-outline: var(--telekom-line-weight-highlight) solid var(
      --telekom-color-functional-focus-standard
    );
  --height: 44px;
  --spacing-x: var(--telekom-spacing-composition-space-05);
  --color-disabled: var(--telekom-color-text-and-icon-disabled);
  --background-disabled: none;
  --border-color-readonly: var(--telekom-color-ui-border-disabled);
  --background-readonly: var(--telekom-color-ui-disabled);

  /* meta */
  --font-weight-meta: var(--telekom-line-weight-bold);
  --font-size-meta: var(--telekom-typography-font-size-small);
  --line-height-meta: var(--telekom-typography-line-spacing-standard);
  --spacing-y-meta: var(--telekom-spacing-composition-space-03);
  --color-meta: var(--telekom-color-text-and-icon-standard);
  --color-meta-error: var(--telekom-color-text-and-icon-functional-danger);

  /* control */
  --spacing-control: 1.125rem calc(
      2rem - var(--telekom-spacing-composition-space-01)
    ) 0.25rem calc(0.75rem - var(--telekom-spacing-composition-space-01));
  --transition-control: var(--transition);
  --background-control: var(--telekom-color-ui-state-fill-standard);
  --margin-bottom-control: var(--telekom-spacing-composition-space-03);

  /* counter */
  --transition-counter: var(--transition);
  --color-counter-error: var(--color-meta-error);

  /* helper-text */
  --font-size-helper-text: var(--telekom-typography-font-size-small);
  --line-height-helper-text: 1.35;
  --font-weight-helper-text: var(--telekom-typography-font-weight-bold);
  --color-helper-text: var(
    --telekom-color-text-and-icon-functional-informational
  );
  --color-helper-text-error: var(--color-meta-error);
  --color-helper-text-success: var(
    --telekom-color-text-and-icon-functional-success
  );
  --color-helper-text-warning: var(
    --telekom-color-text-and-icon-functional-warning
  );
  --color-helper-text-neutral: var(--telekom-color-text-and-icon-additional);
  --helper-text-icon-size: 11px;

  /* placeholder */
  --transition-placeholder: var(--transition);
  --color-placeholder: var(--telekom-color-text-and-icon-additional);

  /* label */
  --color-label: var(--telekom-color-text-and-icon-additional);
  --color-label-readonly: var(--telekom-color-text-and-icon-standard);
  --z-index-label: var(--scl-z-index-10);
  --transition-label: var(--transition);
}
`})}),`
`,e.jsx(n.h3,{id:"text-with-events",children:"Text With Events"}),`
`,e.jsx(t,{of:c}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-text-field id="text-field" label="Text With Events"></scale-text-field>

<script>
  const textField = document.getElementById('text-field');
  textField.addEventListener('scale-change', (event) => {
    /* ... */
  });
  textField.addEventListener('scale-blur', (event) => {
    /* ... */
  });
  textField.addEventListener('scale-focus', (event) => {
    /* ... */
  });
  textField.addEventListener('scale-keydown', (event) => {
    /* ... */
  });
<\/script>
`})}),`
`,e.jsx(n.h3,{id:"placeholder",children:"Placeholder"}),`
`,e.jsx(t,{of:h}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-text-field
  label="Placeholder"
  placeholder="this is the placeholder"
></scale-text-field>
`})}),`
`,e.jsx(n.h3,{id:"helper-text",children:"Helper Text"}),`
`,e.jsx(t,{of:m}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-text-field
  label="Helper Text"
  helper-text="Make sure to fill this"
></scale-text-field>
`})}),`
`,e.jsx(n.h3,{id:"with-error",children:"With Error"}),`
`,e.jsx(t,{of:u}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-text-field
  label="With Error"
  helper-text="Something is wrong"
  invalid
></scale-text-field>
`})}),`
`,e.jsx(n.h3,{id:"with-warning",children:"With Warning"}),`
`,e.jsx(t,{of:p}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-text-field
  label="With Error"
  helper-text="Something with warning"
  variant="warning"
></scale-text-field>
`})}),`
`,e.jsx(n.h3,{id:"with-success",children:"With Success"}),`
`,e.jsx(t,{of:x}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-text-field
  label="With Success"
  helper-text="Something is successful"
  variant="success"
></scale-text-field>
`})}),`
`,e.jsx(n.h3,{id:"disabled",children:"Disabled"}),`
`,e.jsx(t,{of:g}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-text-field label="Disabled" disabled></scale-text-field>
`})}),`
`,e.jsx(n.h3,{id:"read-only",children:"Read Only"}),`
`,e.jsx(t,{of:f}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-text-field
  label="Read only"
  value="This cannot be changed"
  readonly
></scale-text-field>
`})}),`
`,e.jsx(n.h3,{id:"max-length-with-counter",children:"Max Length With Counter"}),`
`,e.jsx(t,{of:b}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-text-field
  label="Max Length With Counter"
  max-length="10"
  counter
></scale-text-field>
`})}),`
`,e.jsx(k,{en:j,de:y})]})}function R(a={}){const{wrapper:n}={...o(),...a.components};return n?e.jsx(n,{...a,children:e.jsx(r,{...a})}):r(a)}export{R as default};
