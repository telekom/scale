import{j as e,c as i,C as a,e as r}from"./index-BAfdqJo3.js";import{useMDXComponents as s}from"./react-DE_6CdnB.js";import{S as l,a as t,C as h,H as p,b as d,G as u}from"./CheckboxGroup.stories-Br_DxNzF.js";import{C as b,E as m}from"./ComponentPage-Dc830ch5.js";import{U as x}from"./Localized-CCRkG25P.js";import"./iframe-62U5nIRB.js";import"./index-8_2S3kac.js";import"./vue-Bqnjz1mc.js";import"./vue.esm-bundler-CJuSetBl.js";import"./index-B-lxVbXh.js";import"./v4-CtRu48qb.js";import"./index-Cjtek40T.js";import"./globals-DM3_8k7A.js";const k=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Checkbox Group</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

A checkbox group combines checkboxes with related selection options to form a group.

## General

Clicking on the parent checkbox activates or deactivates a checkbox group. By grouping the content of checkboxes and describing the group, you can present contextual relationships to users more quickly. Interfaces with many options appear smoother and tidier overall.

![Checkbox Group](assets/3_components/checkbox-group/checkbox-group.png)

### When to use

Use a checkbox group when:

- users should select one or more options from a list (e.g., filters in an online shop or a number of settings) and
- users should have the opportunity to activate or deactivate all options at the same time.

### When not to use

Don't use a checkbox group when:

- the selection options aren't closely related.

## Elements

![Elements of Checkbox Group](assets/3_components/checkbox-group/Elements.png)

#### Parent checkbox (indeterminate state) (1)

Clicking/tapping on the parent checkbox activates or deactivates the whole group. The status of this checkbox shows whether all or only some options are activated or all options are deactivated.

#### Group label (2)

Choose a short and meaningful title for the entire group.

#### Information (3) (optional)

If necessary, you can also provide additional information.

#### Child checkbox (4)

The child checkboxes can be activated or deactivated individually.

#### Label (5)

Use the label to clearly describe the effect of the respective selection. A label usually contains max three words.

#### Error message (6)

If a mandatory option isn't activated (e.g., when it's required to carry out the next step in the process), an error message appears below this checkbox.

#### Group error message (7)

If an error message affects the entire group, place it below the group label.

## Disabled state

A checkbox group or an individual checkbox is disabled if:

- users have to take another action before using the checkbox or
- the option must be listed but users can't currently select it.

The disabled state of the entire group occurs automatically when all individual checkboxes are disabled.

![A disabled checkbox group](assets/3_components/checkbox-group/checkbox-group-disabled-en.png)

![A disabled checkbox](assets/3_components/checkbox-group/checkbox-group-disabled-single-en.png)

> The disabled state is exempt from the WCAG contrast minimum for text colors. You can find more information in the [WCAG guidelines](https://www.w3.org/TR/WCAG21/#contrast-minimum).

## Related components

[Checkbox, ](?path=/docs/components-checkbox--docs)
[Radio Button, ](?path=/docs/components-radio-button-group--docs)
[Radio Button Group](?path=/docs/components-radio-button-group--docs)
`,g=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Checkbox Group</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

Eine Checkbox Group fasst Checkboxen mit verwandten Auswahloptionen zu einer Gruppe zusammen.

## Allgemein

Checkbox-Gruppen lassen sich mit einem Klick auf die übergeordnete Checkbox aktivieren oder deaktivieren. Durch die inhaltliche Gruppierung von Checkboxen und die Beschreibung der Gruppe erfassen Nutzer\\*innen inhaltliche Zusammenhänge schneller. Interfaces mit vielen Auswahloptionen wirken insgesamt ruhiger und aufgeräumter.

![Checkbox Group](assets/3_components/checkbox-group/checkbox-group.png)

### Verwende eine Checkbox Group, wenn

- Nutzer\\*innen eine oder mehrere Optionen aus einer Liste auswählen sollen (bspw. Filter in einem Online-Shop oder eine Reihe von Einstellungen) und
- Nutzer\\*innen die Möglichkeit haben sollen, alle Optionen gleichzeitig zu aktivieren beziehungsweise zu deaktivieren.

### Verwende Checkbox Groups besser nicht, wenn

- die Auswahloptionen nur entfernt zusammenhängen.

## Elemente

![Elements of Checkbox Group](assets/3_components/checkbox-group/Elements.png)

#### Übergeordnete Checkbox (unbestimmter Zustand) (1)

Per Klick/Tap auf die übergeordnete Checkbox lässt sich die gesamte Gruppe aktivieren oder deaktivieren. Der Zustand dieser Checkbox zeigt an, ob alle oder nur einige Optionen aktiviert beziehungsweise deaktiviert sind.

#### Gruppenlabel (2)

Wähle einen kurzen und aussagekräftigen Titel für die gesamte Gruppe.

#### Information (3) (optional)

Wenn nötig, kannst du auch noch eine zusätzliche Information angeben.

#### Untergeordnete Checkbox (4)

Die untergeordneten Checkboxen lassen sich einzeln aktivieren oder deaktivieren.

#### Label (5)

Beschreibe mit dem Label deutlich, welche Auswirkung die jeweilige Auswahl hat. Ein Label enthält in der Regel maximal drei Wörter.

#### Fehlermeldung (6)

Bei einer nicht eingeschalteten, aber verpflichtenden Auswahl einer einzelnen Option, die zum Beispiel notwendig ist, um die nächsten Schritte im Prozess ausführen zu können, erscheint eine Fehlermeldung unterhalb dieser Checkbox.

#### Übergeordnete Fehlermeldung (7)

Betrifft eine Fehlermeldung die gesamte Gruppe, wird sie unterhalb des Gruppenlabels platziert.

## Deaktivierter Zustand

Eine Checkbox-Gruppe oder eine einzelne Checkbox ist deaktiviert, wenn

- eine andere Aktion erfolgen muss, bevor die Checkbox nutzbar ist oder
- die Option aufgeführt werden muss, aber aktuell nicht auswählbar ist.

Dabei ergibt sich der deaktivierte Zustand der gesamten Gruppe automatisch, wenn alle einzelnen Checkboxen deaktiviert sind.

![Eine deaktivierte Checkbox-Gruppe](assets/3_components/checkbox-group/checkbox-group-disabled-de.png)

![Eine deaktivierte Checkbox](assets/3_components/checkbox-group/checkbox-group-disabled-single-de.png)

> Der deaktivierte Zustand (Disabled State) ist vom Kontrastminimum der WCAG für Textfarben ausgenommen. Weitere Informationen hierzu findest du in den [Richtlinien der WCAG](https://www.w3.org/TR/WCAG21/#contrast-minimum).

## Verwandte Komponenten

[Checkbox, ](?path=/docs/components-checkbox--docs)
[Radio Button, ](?path=/docs/components-radio-button-group--docs)
[Radio Button Group](?path=/docs/components-radio-button-group--docs)
`;function c(o){const n={code:"code",h3:"h3",h4:"h4",pre:"pre",...s(),...o.components};return e.jsxs(e.Fragment,{children:[e.jsx(i,{of:l}),`
`,e.jsx(b,{title:"Checkbox Group",badge:"aa"}),`
`,e.jsx(m,{}),`
`,e.jsx(n.h3,{id:"standard",children:"Standard"}),`
`,e.jsx(a,{of:t}),`
`,e.jsx(r,{of:t}),`
`,e.jsx(n.h4,{id:"scoped-css-variables",children:"Scoped CSS variables"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-css",children:`:host {
  /* checkbox-group container */
  --spacing-left-container: var(--telekom-spacing-composition-space-10);

  /* checkbox-group checkbox */
  --spacing-left-checkbox: var(--telekom-spacing-composition-space-04);

  /* slotted item */
  --spacing-top-slotted-item: var(--telekom-spacing-composition-space-05);
}
`})}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-checkbox-group label="Group Label" name="group" value="">
  <scale-checkbox
    label="Checkbox Item 1"
    name="example"
    value="1"
  ></scale-checkbox>
  <scale-checkbox
    label="Checkbox Item 2"
    name="example"
    value="2"
    checked
  ></scale-checkbox>
  <scale-checkbox
    label="Checkbox Item 3"
    name="example"
    value="3"
  ></scale-checkbox>
</scale-checkbox-group>
`})}),`
`,e.jsx(n.h3,{id:"checkbox-disabled",children:"Checkbox Disabled"}),`
`,e.jsx(a,{of:h}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-checkbox-group label="Group Label" name="group" value="">
  <scale-checkbox
    label="Checkbox Item 1"
    name="example"
    value="1"
    checked
  ></scale-checkbox>
  <scale-checkbox
    label="Checkbox Item 2"
    name="example"
    value="2"
    checked
    disabled
  ></scale-checkbox>
</scale-checkbox-group>
`})}),`
`,`
`,e.jsx(n.h3,{id:"helper-text",children:"Helper Text"}),`
`,e.jsx(a,{of:p}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-checkbox-group
  label="Group Label"
  name="group"
  value=""
  helper-text="Some info regarding the group"
>
  <scale-checkbox
    label="Checkbox Item 1"
    name="example"
    value="1"
  ></scale-checkbox>
  <scale-checkbox
    label="Checkbox Item 2"
    name="example"
    value="2"
  ></scale-checkbox>
  <scale-checkbox
    label="Checkbox Item 3"
    name="example"
    value="3"
  ></scale-checkbox>
</scale-checkbox-group>
`})}),`
`,e.jsx(n.h3,{id:"checkbox-error",children:"Checkbox Error"}),`
`,e.jsx(a,{of:d}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-checkbox-group
  label="Group Label"
  name="group"
  value=""
  helper-text="Some info regarding the group"
>
  <scale-checkbox
    invalid
    label="Checkbox Item 1"
    name="example"
    value="1"
  ></scale-checkbox>
  <scale-checkbox
    label="Checkbox Item 2"
    name="example"
    value="2"
  ></scale-checkbox>
  <scale-checkbox
    invalid
    checked
    label="Checkbox Item 3"
    name="example"
    value="3"
  ></scale-checkbox>
</scale-checkbox-group>
`})}),`
`,e.jsx(n.h3,{id:"group-error",children:"Group Error"}),`
`,e.jsx(a,{of:u}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-checkbox-group
  label="Group Label"
  name="group"
  value=""
  helper-text="Some info regarding the group"
  invalid
>
  <scale-checkbox
    label="Checkbox Item 1"
    name="example"
    value="1"
  ></scale-checkbox>
  <scale-checkbox
    label="Checkbox Item 2"
    name="example"
    value="2"
  ></scale-checkbox>
  <scale-checkbox
    label="Checkbox Item 3"
    name="example"
    value="3"
  ></scale-checkbox>
</scale-checkbox-group>
`})}),`
`,e.jsx(x,{en:k,de:g})]})}function W(o={}){const{wrapper:n}={...s(),...o.components};return n?e.jsx(n,{...o,children:e.jsx(c,{...o})}):c(o)}export{W as default};
