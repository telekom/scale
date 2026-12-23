import{j as n,c as r,C as t,e as l}from"./index-B8npnx8x.js";import{useMDXComponents as a}from"./react-CbG3jeq7.js";import{S as d,a as i,D as c,E as p,b as h,W as m,c as u}from"./DropDown.stories-BICmV3c-.js";import{C as g,E as w}from"./ComponentPage-DqlQhgp-.js";import{U as b}from"./Localized-CFjzLxmC.js";import"./iframe-DEybu7pF.js";import"./index-8_2S3kac.js";import"./vue-Bqnjz1mc.js";import"./vue.esm-bundler-CJuSetBl.js";import"./index-B-lxVbXh.js";import"./v4-CtRu48qb.js";import"./index-Cjtek40T.js";import"./globals-DnLKExGb.js";const v=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Dropdown</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

With a dropdown, users select an option from a list.

## General

The dropdown temporarily displays a selection list. Thus, the dropdown helps save space when there are multiple options to choose from.

### When to use

Use a dropdown when users:

- can select options within a form,
- should only select one of the options, or
- should filter or sort content.

### When not to use

Don’t use dropdowns, when users:

- should only have a few options (radio buttons may be better),
- should have a lot of choices (an input field with auto-fill is more helpful),
- should have several options (use checkboxes instead), or
- should navigate (use a navigation component like the sidebar navigation).

## Basic Types

### Standard

The standard dropdown from Scale lists all available options.

![Image Name](assets/3_components/select-box/Dropdown.png)

### Option groups

If you have a lot of options to categorize, you can create groups of options.

![Image Name](assets/3_components/select-box/Dropdown-optionsgruppe.png)

## Elements

![Image Name](assets/3_components/select-box/Elemente.png)

#### Label (1)

The label clearly indicates what kind of options the dropdown provides.

#### Icon (2)

The direction of the arrow indicates whether the dropdown menu is open or closed.

#### Information (3) (Optional)

Additional information can help clarify the content or purpose of a dropdown.

#### Error (4)

If users have to select an option, submitting a form without a selection will result in an error message. If the dropdown already has an information text, the error text will temporarily take its place.

#### Title (5)

The title prompts the user to select an option

#### Dropdown menu (6)

The dropdown menu contains the available options or groups of options.

## Known issues

The dropdown is ready for use. The component in disabled state is displayed incorrectly with white background in Firefox 85.0.2 (64-bit) in HCM (high contrast mode).
The display error is on the browser side.

## Related components

[Checkbox, ](?path=/docs/components-checkbox--docs)
[Switch, ](?path=/docs/components-switch--docs)
[Radio Button](?path=/docs/components-radio-button-group--docs)
`,f=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Dropdown</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

Mit einem Dropdown wählen Nutzer\\*innen eine Option aus einer Liste aus.

## Allgemein

Die Auswahlliste des Dropdowns wird temporär angezeigt. Das macht ein Dropdown zu einer platzsparenden Lösung, wenn viele Optionen zur Auswahl stehen.

### Verwende ein Dropdown, wenn

- innerhalb eines Formulars Optionen zur Auswahl stehen,
- Nutzer\\*innen nur eine der Optionen auswählen sollen oder
- Nutzer\\*innen Inhalte filtern oder sortieren müssen.

### Verwende Dropdowns besser nicht, wenn

- du nur sehr wenige Optionen anbieten möchtest (Radio-Buttons sind hier eventuell die bessere Wahl),
- du sehr viele Auswahlmöglichkeiten anbieten möchtest (ein Eingabefeld mit automatischer Vervollständigung ist hilfreicher),
- Nutzer\\*innen mehrere Auswahlmöglichkeiten haben sollen (Checkboxen sind in dem Fall sinnvoller) oder
- Nutzer\\*innen navigieren sollen (hier ist eine Navigationskomponente wie bspw. die Sidebar-Navigation geeigneter).

## Varianten

### Standard

Das Standard-Dropdown listet alle verfügbaren Optionen auf.

![Image Name](assets/3_components/select-box/Dropdown.png)

### Optionsgruppe

Wenn du viele kategorisierbare Optionen anbietest, kannst du Optionsgruppen erstellen.

![Image Name](assets/3_components/select-box/Dropdown-optionsgruppe.png)

## Elemente

![Image Name](assets/3_components/select-box/Elemente.png)

#### Label (1)

Das Label beschreibt eindeutig, welche Art von Optionen das Dropdown enthält.

#### Icon (2)

Der Pfeil zeigt durch seine Ausrichtung an, ob das Dropdown-Menü geöffnet oder geschlossen ist.

#### Information (3) (optional)

Eine zusätzliche Information kann helfen, den Inhalt oder Zweck eines Dropdowns zu verdeutlichen.

#### Fehlermeldung (4)

Wenn die Auswahl einer Option für Nutzer\\*innen verpflichtend ist, führt das Absenden eines Formulars ohne getätigte Auswahl zu einer Fehlermeldung. Besitzt das Dropdown bereits einen Informationstext, wird dieser kurzzeitig überschrieben.

#### Titel (5)

Der Titel fordert zur Auswahl einer Option auf.

#### Dropdown Menü (6)

Das Dropdown Menü beinhaltet die verfügbaren Optionen oder Optionsgruppen.

![Image Name](assets/3_components/select-box/dropdown-klein.png)

## Bekannte Einschränkungen

Das Dropdown ist fertig zum Gebrauch. Die Komponente im disabled State wird im Firefox 85.0.2 (64-Bit) im HCM (Hochkontrastmodus) fehlerhaft mit weißem Hintergrund dargestellt.
Der Darstellungsfehler liegt auf Seiten des Browsers.

## Verwandte Komponenten

[Checkbox, ](?path=/docs/components-checkbox--docs)
[Switch, ](?path=/docs/components-switch--docs)
[Radio Button](?path=/docs/components-radio-button-group--docs)
`;function s(o){const e={code:"code",h3:"h3",h4:"h4",p:"p",pre:"pre",...a(),...o.components};return n.jsxs(n.Fragment,{children:[n.jsx(r,{of:d}),`
`,n.jsx(g,{title:"Dropdown",badge:"aa"}),`
`,n.jsx(w,{}),`
`,n.jsx(e.h3,{id:"standard",children:"Standard"}),`
`,n.jsx(t,{of:i}),`
`,n.jsx(l,{of:i}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-dropdown label="select">
  <option value="1">item 1</option>
  <option value="2" selected>item 2</option>
  <option value="3">item 3</option>
</scale-dropdown>
`})}),`
`,n.jsx(e.h4,{id:"scoped-css-variables",children:"Scoped CSS variables"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-css",children:`:host {
  --font-weight: var(--telekom-typography-font-weight-bold);
  --height: var(--telekom-spacing-composition-space-13);
  --spacing-x: var(--telekom-spacing-composition-space-05);
  --spacing-dropdown: 18px var(--telekom-spacing-composition-space-12) 5px calc(
      var(--spacing-x) - 1px
    );
  --transition: all var(--telekom-motion-duration-transition) var(
      --telekom-motion-easing-standard
    );
  --radius: var(--telekom-radius-standard);
  --border: var(--telekom-spacing-composition-space-01) solid var(
      --telekom-color-ui-border-standard
    );
  --border-danger: var(--telekom-spacing-composition-space-02) solid var(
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
  --focus-outline: var(--telekom-line-weight-highlight) solid var(
      --telekom-color-functional-focus-standard
    );
  --color-disabled: var(--telekom-color-text-and-icon-disabled);
  --background-disabled: none;
  --color: var(--telekom-color-text-and-icon-standard);
  --background-color: var(--telekom-color-ui-state-fill-standard);
  --margin-bottom-helper-text: var(--telekom-spacing-composition-space-03);

  /*input*/
  --transition-input: var(--transition);
  --font-size-input: var(--telekom-typography-font-size-body);

  /*meta*/
  --spacing-y-meta: var(--telekom-spacing-composition-space-03);
  --color-meta: var(--telekom-color-text-and-icon-standard);

  /*icon*/
  --height-icon: var(--telekom-spacing-composition-space-07);
  --color-icon: var(--telekom-color-text-and-icon-standard);
  --color-icon-hover: var(--telekom-color-text-and-icon-standard);
  --color-icon-active: var(--telekom-color-text-and-icon-standard);
  --transition-icon: var(--transition);

  /*label*/
  --color-label: var(--telekom-color-text-and-icon-additional);
  --z-index-label: var(--scl-z-index-10);
  --transition-label: var(--transition);
  --font-size-label: var(--telekom-typography-font-size-body);
  --font-weight-label: var(--telekom-typography-font-weight-medium);
  --font-size-label-focus: var(--telekom-typography-font-size-small);
  --font-weight-label-focus: var(--telekom-typography-font-weight-bold);
}
`})}),`
`,n.jsx(e.h3,{id:"disabled",children:"Disabled"}),`
`,n.jsx(e.p,{children:`Known issues: The dropdown is ready for use. The component in disabled state is displayed incorrectly with white background in Firefox 85.0.2 (64-bit) in HCM (high contrast mode).
The display error is on the browser side.`}),`
`,n.jsx(t,{of:c}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-dropdown label="Disabled" disabled>
  <option value="1">item 1</option>
  <option value="2" selected>item 2</option>
  <option value="3">item 3</option>
</scale-dropdown>
`})}),`
`,n.jsx(e.h3,{id:"error",children:"Error"}),`
`,n.jsx(t,{of:p}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-dropdown label="Error" invalid helper-text="Something went wrong...">
  <option value="1">item 1</option>
  <option value="2" selected>item 2</option>
  <option value="3">item 3</option>
</scale-dropdown>
`})}),`
`,n.jsx(e.h3,{id:"success",children:"Success"}),`
`,n.jsx(t,{of:h}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-dropdown
  label="Success"
  variant="success"
  helper-text="Something went successful..."
>
  <option value="1">item 1</option>
  <option value="2" selected>item 2</option>
  <option value="3">item 3</option>
</scale-dropdown>
`})}),`
`,n.jsx(e.h3,{id:"warning",children:"Warning"}),`
`,n.jsx(t,{of:m}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-dropdown
  label="Warning"
  variant="warning"
  helper-text="Something with warning..."
>
  <option value="1">item 1</option>
  <option value="2" selected>item 2</option>
  <option value="3">item 3</option>
</scale-dropdown>
`})}),`
`,n.jsx(e.h3,{id:"with-custom-icon",children:"With Custom Icon"}),`
`,n.jsx(t,{of:u}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-dropdown label="With Custom Icon">
  <option value="1">item 1</option>
  <option value="2" selected>item 2</option>
  <option value="3">item 3</option>
  <scale-icon-content-calendar size="20" slot="icon"></scale-icon-content-calendar>
</scale-dropdown>
`})}),`
`,n.jsx(b,{en:v,de:f})]})}function E(o={}){const{wrapper:e}={...a(),...o.components};return e?n.jsx(e,{...o,children:n.jsx(s,{...o})}):s(o)}export{E as default};
