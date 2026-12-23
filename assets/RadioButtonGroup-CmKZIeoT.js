import{j as e,c as l,C as t,e as s}from"./index-B8npnx8x.js";import{useMDXComponents as i}from"./react-CbG3jeq7.js";import{S as c,a,H as d,E as u,D as p}from"./RadioButtonGroup.stories-DzfisVIx.js";import{C as m,E as h}from"./ComponentPage-DqlQhgp-.js";import{U as b}from"./Localized-CFjzLxmC.js";import"./iframe-DEybu7pF.js";import"./index-8_2S3kac.js";import"./vue-Bqnjz1mc.js";import"./vue.esm-bundler-CJuSetBl.js";import"./index-B-lxVbXh.js";import"./v4-CtRu48qb.js";import"./index-Cjtek40T.js";import"./globals-DnLKExGb.js";const g=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Radio Button Group</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

Radio buttons allow users to choose an option from a number of
alternatives. The radio button group also contains a group label.

## General

Radio buttons only work as a group. Activating a radio button
automatically deselects the previously selected option. With a group
label, users can grasp contextual context more quickly. Interfaces with
many options appear smoother and tidier overall.

![Radio Button Group](assets/3_components/radio-button-group/radio-button-group-general.png)

### When to use

Use a radio button group to:

- offer users a range of related but mutually exclusive choices and
- to ensure clarity in the case of several groups of radio buttons.

#### When not to use

Don't use a radio button group when:

- users should select more than one option (use checkboxes instead) or
- users have to perform an action (use a button instead).

## Elements

![Elements of Radio Button Group](assets/3_components/radio-button-group/radio-button-group-elements.png)

#### Group label (1)

Choose a short and meaningful title for the entire group.

#### Selected radio button (2)

If the circle is filled in, an option is selected.

#### Label (3)

Use the label to clearly describe the effect of the respective selection. A label usually contains max three words.

#### Deselected radio button (4)

If the circle is empty, an option is deselected.

#### Information (5) (optional)

If necessary, you can also provide additional information.

#### Error message (6)

Place error messages below the group label.

## Deactivated state

Deactivate a radio button when:

- users have to complete another action before selecting the radio
  button or
- the option must be listed but users can\\'t currently select it.

![Disabled Radio Button Group](assets/3_components/radio-button-group/radio-button-group-items-disabled.png)

> The disabled state is exempt from the WCAG contrast minimum for text colors. You can find more information in the [WCAG guidelines](https://www.w3.org/TR/WCAG21/#contrast-minimum).

## Related components

[Radio Button, ](?path=/docs/components-radio-button-group--docs)
[Checkbox, ](?path=/docs/components-checkbox--docs),
[Checkbox Group](?path=/docs/components-checkbox-group--docs)
`,v=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Radio Button Group</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>
Radio-Buttons ermöglichen es Nutzer*innen, eine Option aus einer Reihe von Alternativen auszuwählen. Die Radio Button Group enthält zusätzlich einen Gruppentitel.

## Allgemein

Radio-Buttons funktionieren nur als Gruppe. Durch Aktivieren eines Radio-Buttons wird die zuvor gewählte Option automatisch abgewählt. Durch einen Gruppentitel erfassen Nutzer\\*innen inhaltliche Zusammenhänge schneller. Interfaces mit vielen Auswahloptionen wirken insgesamt ruhiger und aufgeräumter.

![Radio Button Group](assets/3_components/radio-button-group/radio-button-group-general.png)

### Verwende eine Radio Button Group, um

- Nutzer\\*innen eine Reihe von verwandten, aber sich gegenseitig ausschließenden Auswahlmöglichkeiten anzubieten und um
- bei mehreren Gruppen von Radiobuttons die Übersichtlichkeit zu gewährleisten.

Verwende Radio-Buttons grundsätzlich nicht, wenn

### Verwende Radio-Buttons grundsätzlich nicht, wenn

- Nutzer\\*innen mehr als eine Option auswählen sollen (nutze hierfür Checkboxen) oder
- Nutzer\\*innen eine Aktion ausführen müssen (nutze hierfür einen Button).

## Elemente

![Elemente der Radio Button Group](assets/3_components/radio-button-group/radio-button-group-elements.png)

#### Gruppenlabel (1)

Wähle einen kurzen und aussagekräftigen Titel für die gesamte Gruppe.

#### Radio-Button eingeschaltet (2)

Ist der Kreis ausgefüllt, so gilt eine Option als ausgewählt.

#### Label (3)

Beschreibe mit dem Label deutlich, welche Auswirkung die jeweilige Auswahl hat. Ein Label enthält in der Regel maximal drei Wörter.

#### Radio-Button ausgeschaltet (4)

Wenn der Kreis leer ist, gilt eine Option als abgewählt.

#### Information (5) (optional)

Wenn nötig, kannst du auch noch eine zusätzliche Information angeben.

#### Fehlermeldung (6)

Fehlermeldungen sind unterhalb des Gruppenlabels platziert.

## Deaktivierter Zustand

Deaktiviere einen Radio Button, wenn

- eine andere Aktion erfolgen muss, bevor der Radio-Button nutzbar ist oder
- die Option aufgeführt werden muss, aber aktuell nicht auswählbar ist.

![Deaktivierte Radio Button Group](assets/3_components/radio-button-group/radio-button-group-items-disabled.png)

> Der deaktivierte Zustand (Disabled State) ist vom Kontrastminimum der WCAG für Textfarben ausgenommen. Weitere Informationen hierzu findest du in den [Richtlinien der WCAG](https://www.w3.org/TR/WCAG21/#contrast-minimum).

## Verwandte Komponenten

[Radio Button, ](?path=/docs/components-radio-button-group--docs)
[Checkbox, ](?path=/docs/components-checkbox--docs),
[Checkbox Group](?path=/docs/components-checkbox-group--docs)
`;function r(o){const n={code:"code",h3:"h3",h4:"h4",pre:"pre",...i(),...o.components};return e.jsxs(e.Fragment,{children:[e.jsx(l,{of:c}),`
`,e.jsx(m,{title:"Radio Button Group",badge:"aa"}),`
`,e.jsx(h,{}),`
`,e.jsx(n.h3,{id:"standard",children:"Standard"}),`
`,e.jsx(t,{of:a}),`
`,e.jsx(s,{of:a}),`
`,e.jsx(n.h4,{id:"scoped-css-variables",children:"Scoped CSS variables"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-css",children:`:host {
  /*label*/
  --font-weight-label: var(--telekom-typography-font-weight-medium);
  --font-size-label: var(--telekom-typography-font-size-body);

  /*helper-text*/
  --font-size-helper-text: var(--telekom-typography-font-size-small);
  --color-helper-text: var(
    --telekom-color-text-and-icon-functional-informational
  );
  --padding-bottom-helper-text: var(--telekom-spacing-composition-space-04);
  --margin-top-helper-text: var(--telekom-spacing-composition-space-03);
  --font-size-helper-text: var(--telekom-typography-font-size-small);
  --font-weight-helper-text: var(--telekom-typography-font-weight-bold);

  /*helper-text--status-error*/
  --font-size-error-helper-text: var(--telekom-typography-font-size-small);
  --color-error-helper-text: var(
    --telekom-color-text-and-icon-functional-danger
  );
  --padding-bottom-error-helper-text: var(
    --telekom-spacing-composition-space-04
  );
  --margin-top-error-helper-text: var(--telekom-spacing-composition-space-03);
  --font-weight-error-helper-text: var(--telekom-typography-font-weight-medium);
  --color-error-helper-text-hcm: var(
    --telekom-color-text-and-icon-white-standard
  );
  --line-height-helper-text: var(--telekom-typography-line-spacing-standard);

  /*title*/
  --font-size-title: var(--font-size-label);
  --font-weight-title: var(--telekom-typography-font-weight-medium);
  --padding-bottom-title: var(--telekom-spacing-composition-space-03);
  --margin-left-title: var(--telekom-spacing-composition-space-02);

  /*slotted items*/
  --margin-top-slotted-item: var(--telekom-spacing-composition-space-05);
}

scale-radio-button {
  --color-disabled: var(--telekom-color-text-and-icon-disabled);
  --background-disabled: var(--telekom-color-ui-disabled);
  --color-error: var(--telekom-color-text-and-icon-functional-danger);
  --transition: all var(--telekom-motion-duration-transition) var(
      --telekom-motion-easing-standard
    );
  --color-primary: var(--telekom-color-text-and-icon-primary-standard);
  --color-primary-hover: var(--telekom-color-text-and-icon-standard);
  --color-primary-active: var(--telekom-color-text-and-icon-standard);
  --color-focus: var(--telekom-color-functional-focus-standard);
  --color-text: var(--telekom-color-text-and-icon-standard);

  /*helper-text*/
  --transition-helper-text: var(--transition);
  --font-size-helper-text: var(--telekom-typography-font-size-small);
  --font-weight-helper-text: var(--telekom-typography-font-weight-bold);
  --line-height-helper-text: var(--telekom-typography-line-spacing-standard);
  --color-helper-text: var(
    --telekom-color-text-and-icon-functional-informational
  );
  --spacing-left-helper-text: calc(
    var(--width-control) + var(--telekom-spacing-composition-space-04)
  );
  --spacing-top-helper-text: var(--telekom-spacing-composition-space-03);
  --color-helper-text-error: var(
    --telekom-color-text-and-icon-functional-danger
  );
  /*label*/
  --transition-label: var(--transition);
  --font-weight-label: var(--telekom-typography-font-weight-medium);
  --color-label: var(--color-text);
  --spacing-label: var(--telekom-spacing-composition-space-04);

  /*control*/
  --width-control: var(--telekom-spacing-composition-space-07);
  --height-control: var(--telekom-spacing-composition-space-07);
  --transition-control: var(--transition);
  --background-color-control: var(--telekom-color-ui-base);
  --border-control: var(--telekom-spacing-composition-space-01) solid var(
      --telekom-color-ui-border-standard
    );
  --line-height-helper-text: var(--telekom-typography-line-spacing-standard);
  --border-control-checked: calc(
      0.25 * var(--telekom-spacing-composition-space-05)
    ) solid var(--telekom-color-background-canvas);
  --border-control-checked-disabled: calc(
      0.5 * var(--telekom-spacing-composition-space-05)
    ) solid var(--telekom-color-ui-border-disabled);
  --background-control-checked-disabled: none;
  --border-control-active: var(--telekom-spacing-composition-space-04) solid var(
      --telekom-color-primary-pressed
    );
  --border-control-disabled: 0 0 0 var(--telekom-spacing-composition-space-01) var(
      --telekom-color-ui-border-disabled
    );
  --border-control-error: var(--telekom-spacing-composition-space-02) solid var(
      --telekom-color-functional-danger-standard
    );
  --box-shadow-control-focus: 0 0 0 var(--telekom-spacing-composition-space-03) var(
      --color-focus
    );
}
`})}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-radio-button-group label="Group Label">
  <scale-radio-button
    label="Radio Label"
    name="standard"
    input-id="choice-0"
    value="0"
  ></scale-radio-button>
  <scale-radio-button
    label="Radio Label"
    name="standard"
    input-id="choice-1"
    value="1"
  ></scale-radio-button>
  <scale-radio-button
    label="Radio Label"
    name="standard"
    input-id="choice-2"
    value="2"
  ></scale-radio-button>
</scale-radio-button-group>
`})}),`
`,e.jsx(n.h3,{id:"helper-text",children:"Helper Text"}),`
`,e.jsx(t,{of:d}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-radio-button-group
  label="Group Label"
  helper-text="Make sure to fill this"
>
  <scale-radio-button
    label="Radio Label"
    name="helper-text"
    input-id="choice-0"
    value="0"
  ></scale-radio-button>
  <scale-radio-button
    label="Radio Label"
    name="helper-text"
    input-id="choice-1"
    value="1"
  ></scale-radio-button>
  <scale-radio-button
    label="Radio Label"
    name="helper-text"
    input-id="choice-2"
    value="2"
  ></scale-radio-button>
</scale-radio-button-group>
`})}),`
`,e.jsx(n.h3,{id:"error",children:"Error"}),`
`,e.jsx(t,{of:u}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-radio-button-group
  label="Group Label"
  invalid
  helper-text="Something is wrong"
>
  <scale-radio-button
    label="Radio Label"
    name="error"
    input-id="choice-0"
    value="0"
    invalid
    checked
    helper-text="Error message"
  ></scale-radio-button>
  <scale-radio-button
    label="Radio Label"
    name="error"
    input-id="choice-1"
    value="1"
  ></scale-radio-button>
  <scale-radio-button
    label="Radio Label"
    name="error"
    input-id="choice-2"
    value="2"
  ></scale-radio-button>
</scale-radio-button-group>
`})}),`
`,e.jsx(n.h3,{id:"disabled",children:"Disabled"}),`
`,e.jsx(t,{of:p}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-radio-button-group label="Group Label">
  <scale-radio-button
    label="Radio Label"
    name="disabled"
    input-id="choice-0"
    value="0"
    disabled
  ></scale-radio-button>
  <scale-radio-button
    label="Radio Label"
    name="disabled"
    input-id="choice-1"
    value="1"
  ></scale-radio-button>
  <scale-radio-button
    label="Radio Label"
    name="disabled"
    input-id="choice-2"
    value="2"
  ></scale-radio-button>
</scale-radio-button-group>
`})}),`
`,e.jsx(b,{en:g,de:v})]})}function D(o={}){const{wrapper:n}={...i(),...o.components};return n?e.jsx(n,{...o,children:e.jsx(r,{...o})}):r(o)}export{D as default};
