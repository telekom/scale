import{j as e,c,C as t,e as r}from"./index-B8npnx8x.js";import{useMDXComponents as i}from"./react-CbG3jeq7.js";import{S as l,a as s,b as d,c as h,d as m,I as p,H as b,E as x,C as u}from"./Checkbox.stories-LUiaPQHF.js";import{C as k,E as g}from"./ComponentPage-DqlQhgp-.js";import{U as f}from"./Localized-CFjzLxmC.js";import"./iframe-DEybu7pF.js";import"./index-8_2S3kac.js";import"./vue-Bqnjz1mc.js";import"./vue.esm-bundler-CJuSetBl.js";import"./index-B-lxVbXh.js";import"./v4-CtRu48qb.js";import"./index-Cjtek40T.js";import"./globals-DnLKExGb.js";const w=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Checkbox</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

With checkboxes, users toggle options on or off. They can answer simple yes-no questions in this way. Furthermore, users can select one or more options from a number of choices.

## General

A checkbox is a selection control that allows users to choose between two states. It consists of a control box and a corresponding label. Activating a checkbox does not affect other selections. It is considered to be selected when the control box has a checkmark. In the initial state, a checkbox can switch on or off.

![Image Name](assets/3_components/checkbox/checkbox.png)

### When to use

There are two main use cases for checkboxes:

- Single: Use a stand-alone checkbox if users are to turn an option on or off. For instance, this could be a request in a form or the agreement of general terms and conditions before buying a product.
- Multiple: Use a number of checkboxes if users are to select one or more options from a list. For instance, this could be a filter panel in a shop, a collection of settings, or a list of items to edit.

### When not to use

- When states are mutually exclusive, use radio buttons instead.

## Elements

![Image Name](assets/3_components/checkbox/checkbox-elements.png)

#### Checkbox deselected (1)

If there is no checkmark, a checkbox is considered to be deselected.

#### Checkbox selected (2)

If a checkbox has a check mark, it is considered to be selected.

#### Information (3) (Optional)

If necessary, you can also provide additional information.

#### Error (4)

An error message appears if an option is mandatory but not selected, e.g., when it’s required to execute the next steps in the process.

## Checkbox label

The label explicitly describes what happens when users select or deselect a checkbox. It should convey two opposite states. Always formulate the label positively to avoid double negatives.

![Image Name](assets/3_components/checkbox/checkbox_label.png)

## Disabled state

Disable the checkbox if:

- another action has to take place before the checkbox is usable or
- the option needs to be listed but is currently unavailable.

![Image Name](assets/3_components/checkbox/checkbox_disabled.png)

> The disabled state is exempt from the WCAG contrast minimum for text colors. You can find more information in the [WCAG guidelines](https://www.w3.org/TR/WCAG21/#contrast-minimum).

![Image Name](assets/3_components/checkbox/checkbox_nesting.png)

## Required input

When checking a box is required, use an asterisk (\\*) in the text label.

![Image Name](assets/3_components/checkbox/checkbox_required_input.png)

## Related components

[Checkbox Group, ](?path=/docs/components-checkbox-group--docs)
[Dropdown Select, ](?path=/docs/components-dropdown-select--docs)
[Switch, ](?path=/docs/components-switch--docs)
[Radio Button](?path=/docs/components-radio-button-group--docs)
`,v=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Checkbox</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

Mit Checkboxen aktivieren Nutzer\\*innen Optionen. So können sie einfache Ja-Nein-Fragen beantworten oder beliebig viele Optinen aus einer Liste auswählen.

## Allgemein

Eine Checkbox ist ein Steuerelement, mit dem Nutzer\\*innen zwischen zwei Optionen wählen können. Die Checkbox besteht aus einem Kontrollkästchen und einem entsprechenden Label. Das Aktivieren einer Checkbox hat keine Auswirkung auf andere Auswahlmöglichkeiten. Eine Option gilt als ausgewählt, wenn die Checkbox mit einem Häkchen versehen ist. Im Initialzustand kann eine Checkbox ein- oder ausgeschaltet sein.

![Image Name](assets/3_components/checkbox/checkbox.png)

### Verwende eine Checkbox, wenn

- Nutzer\\*innen eine einzelne Option ein- oder ausschalten sollen. Dies könnte zum Beispiel eine Bestätigung in einem Formular oder die Zustimmung zu den allgemeinen Geschäftsbedingungen vor dem Kauf eines Produkts sein.

### Verwende mehrere Checkboxen, wenn

- Nutzer\\*innen eine oder mehrere Optionen aus einer Liste auswählen sollen. Beispiele hierfür sind Filter in einem Online-Shop oder eine Reihe von Einstellungen.

### Verwende besser keine Checkboxen, wenn

- zwei Optionen sich gegenseitig ausschließen. Nutze dafür einen Radio-Button.

## Elemente

![Image Name](assets/3_components/checkbox/checkbox-elements.png)

#### Checkbox ausgeschaltet (1)

Wenn kein Häkchen vorhanden ist, gilt eine Option als abgewählt.

#### Checkbox eingeschaltet (2)

Ist eine Checkbox mit einem Häkchen versehen, so gilt die Option als ausgewählt.

#### Information (3) (optional)

Wenn nötig, kannst du auch noch eine zusätzliche Information angeben.

#### Fehlermeldung (4)

Bei einer nicht eingeschalteten, aber verpflichtenden Auswahl einer Option, die z.B. notwendig ist, um die nächsten Schritte im Prozess ausführen zu können, erscheint eine Fehlermeldung.

## Label der Checkbox

Das Label beschreibt klar, was geschieht, wenn die Checkbox ein- oder ausgeschaltet ist. Es vermittelt somit zwei gegensätzliche Zustände. Das Label ist immer positiv formuliert, um eine doppelte Verneinung zu vermeiden.

![Image Name](assets/3_components/checkbox/checkbox_label.png)

## Deaktivierter Zustand

Deaktiviere die Checkbox, wenn

- eine andere Aktion erfolgen muss, bevor die Checkbox nutzbar ist oder
- die Option aufgeführt werden muss, aber aktuell nicht auswählbar ist.

![Image Name](assets/3_components/checkbox/checkbox_disabled.png)

> Der deaktivierte Zustand (Disabled State) ist vom Kontrastminimum der WCAG für Textfarben ausgenommen. Weitere Informationen hierzu findest du in den [Richtlinien der WCAG](https://www.w3.org/TR/WCAG21/#contrast-minimum).

![Image Name](assets/3_components/checkbox/checkbox_nesting.png)

## Verpflichtende Eingaben

Verwende ein Sternchen (\\*) hinter dem Text, wenn eine Checkbox ausgewählt werden muss.

![Image Name](assets/3_components/checkbox/checkbox_required_input.png)

## Verwandte Komponenten

[Checkbox Group, ](?path=/docs/components-checkbox-group--docs)
[Dropdown Select, ](?path=/docs/components-dropdown-select--docs)
[Switch, ](?path=/docs/components-switch--docs)
[Radio Button](?path=/docs/components-radio-button-group--docs)
`;function a(o){const n={code:"code",h3:"h3",h4:"h4",pre:"pre",...i(),...o.components};return e.jsxs(e.Fragment,{children:[e.jsx(c,{of:l}),`
`,e.jsx(k,{title:"Checkbox",badge:"aa"}),`
`,e.jsx(g,{}),`
`,e.jsx(n.h3,{id:"standard",children:"Standard"}),`
`,e.jsx(t,{of:s}),`
`,e.jsx(r,{of:s}),`
`,e.jsx(n.h4,{id:"scoped-css-variables",children:"Scoped CSS variables"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-css",children:`scale-checkbox {
  --spacing-x: var(--telekom-spacing-composition-space-04);
  --transition: all var(--telekom-motion-duration-transition)
    var(--telekom-motion-easing-standard);
  --color-text: var(--telekom-color-text-and-icon-standard);
  --color-error: var(--telekom-color-functional-danger-standard);
  --color-disabled: var(--telekom-color-text-and-icon-disabled);
  /* FIXME unused variable */
  --color-standard: var(--telekom-color-background-surface);
  --background-disabled: none;
  --color-primary: var(--telekom-color-primary-standard);
  --color-focus: var(--telekom-color-functional-focus-standard);
  --color-primary-hover: var(--telekom-color-text-and-icon-standard);
  --color-primary-active: var(--telekom-color-text-and-icon-standard);

  /*control*/
  --width-control: var(--telekom-spacing-composition-space-07);
  --height-control: var(--telekom-spacing-composition-space-07);
  --transition-control: var(--transition);
  --spacing-control: var(--telekom-spacing-composition-space-02);
  --spacing-left-control: var(--telekom-spacing-composition-space-03);
  --radius-control: var(--telekom-radius-small);
  --border-width-control: var(--telekom-line-weight-standard);

  /*helper-text*/
  --transition-helper-text: var(--transition);
  --spacing-left-helper-text: calc(var(--width-control) + var(--spacing-x));
  --font-size-helper-text: var(--telekom-typography-font-size-small);
  --font-weight-helper-text: var(--telekom-typography-font-weight-bold);
  --line-height-helper-text: var(--telekom-typography-line-spacing-standard);
  --color-helper-text: var(
    --telekom-color-text-and-icon-functional-informational
  );
  /*label*/
  --font-weight-label: var(--telekom-typography-font-weight-medium);
  --transition-label: var(--transition);

  /*icon*/
  --color-icon-checked-disabled: var(--telekom-color-text-and-icon-disabled);
  --color-icon-checked-active: var(
    --telekom-color-text-and-icon-white-standard
  );
  --width-icon: var(--telekom-spacing-composition-space-06);
  --height-icon: var(--telekom-spacing-composition-space-06);
  --stroke-width: var(--stroke-width-checkbox, 0.5px);
}
`})}),`
`,e.jsx(n.h3,{id:"standard-disabled",children:"Standard Disabled"}),`
`,e.jsx(t,{of:d}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-checkbox disabled label="Standard Disabled"></scale-checkbox>
`})}),`
`,e.jsx(n.h3,{id:"selected",children:"Selected"}),`
`,e.jsx(t,{of:h}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-checkbox checked label="Selected"></scale-checkbox>
`})}),`
`,e.jsx(n.h3,{id:"selected-disabled",children:"Selected Disabled"}),`
`,e.jsx(t,{of:m}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-checkbox checked disabled label="Selected Disabled"></scale-checkbox>
`})}),`
`,e.jsx(n.h3,{id:"indeterminate",children:"Indeterminate"}),`
`,e.jsx(t,{of:p}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-checkbox indeterminate label="Indeterminate"></scale-checkbox>
`})}),`
`,e.jsx(n.h3,{id:"helper-text",children:"Helper Text"}),`
`,e.jsx(t,{of:b}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-checkbox
  label="Helper Text"
  helper-text="Make sure to check this"
></scale-checkbox>
`})}),`
`,e.jsx(n.h3,{id:"error",children:"Error"}),`
`,e.jsx(t,{of:x}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-checkbox
  label="Standard with error"
  helper-text="This is the error message"
  invalid
></scale-checkbox>
`})}),`
`,e.jsx(n.h3,{id:"custom-label",children:"Custom Label"}),`
`,e.jsx(t,{of:u}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-checkbox>
  <span style="display: flex; align-items: center">
    Custom label &nbsp;<scale-icon-alert-imprint-dataprivacy
    ></scale-icon-alert-imprint-dataprivacy>
  </span>
</scale-checkbox>
`})}),`
`,e.jsx(f,{en:w,de:v})]})}function T(o={}){const{wrapper:n}={...i(),...o.components};return n?e.jsx(n,{...o,children:e.jsx(a,{...o})}):a(o)}export{T as default};
