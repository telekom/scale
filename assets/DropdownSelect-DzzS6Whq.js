import{j as e,c as i,C as t,e as l}from"./index-BAfdqJo3.js";import{useMDXComponents as r}from"./react-DE_6CdnB.js";import{S as d,a as s,D as c,b as p,E as m,A as h}from"./DropdownSelect.stories-Btu2MnU-.js";import{C as u,E as w}from"./ComponentPage-Dc830ch5.js";import{U as b}from"./Localized-CCRkG25P.js";import"./iframe-62U5nIRB.js";import"./index-8_2S3kac.js";import"./vue-Bqnjz1mc.js";import"./vue.esm-bundler-CJuSetBl.js";import"./index-B-lxVbXh.js";import"./v4-CtRu48qb.js";import"./index-Cjtek40T.js";import"./globals-DM3_8k7A.js";const g=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Dropdown Select</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

With a dropdown, users select a single option from a collapsible list of available options.

## General

The dropdown temporarily displays a selection list. Thus, the dropdown helps save space when there are multiple options to choose from.

![Image Name](assets/3_components/dropdown-select/dropdown-select.png)

### When to use

Use a dropdown when users:

- can select options within a form,
- should only select one of the options, or
- should filter or sort content.

### When not to use

Don’t use dropdowns, when users:

- should only have a few options (radio buttons may be better and they do not hide the content from the user),
- should have a lot of choices (an input field with auto-fill is more helpful and time saving for the user),
- should have several selectable options (use checkboxes instead), or
- should navigate (use a navigation component like the sidebar navigation).

## Elements

![Image Name](assets/3_components/dropdown-select/Elements.png)

### Label (1)

The label clearly indicates what kind of options the dropdown provides.

### Icon (2)

The direction of the arrow indicates whether the dropdown menu is open or closed.

### Information (3) (Optional)

Additional information can help clarify the content or purpose of a dropdown.

### Error (4)

If users have to select an option, submitting a form without a selection will result in an error message. If the dropdown already has an informational text, the error text will temporarily take its place.

### Label and Value (5)

When a Value from the dropdown is selected, it takes the place of the Label and the Label collapses into a smaller size.

### Dropdown menu (6)

The dropdown menu contains the available options or groups of options.

## Deactivated state

Deactivate a dropdown select item when:

- users have to complete another action before selecting the
  dropdown select item or
- the option must be listed but users can\\'t currently select it.

![Disabled Dropdown Select](assets/3_components/dropdown-select/dropdown-select-items-disabled.png)

> The disabled state is exempt from the WCAG contrast minimum for text colors. You can find more information in the [WCAG guidelines](https://www.w3.org/TR/WCAG21/#contrast-minimum).

## Related components

[Checkbox, ](?path=/docs/components-checkbox--docs)
[Switch, ](?path=/docs/components-switch--docs)
[Radio Button](?path=/docs/components-radio-button-group--docs)
[Date Picker](?path=/docs/components-date-picker--docs)
`,v=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Dropdown Select</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

Mit einem Dropdown wählen Nutzer\\*innen eine Option aus einer Liste aus.

## Allgemein

Die Auswahlliste des Dropdowns wird temporär angezeigt. Das macht ein Dropdown zu einer platzsparenden Lösung, wenn viele Optionen zur Auswahl stehen.

![Image Name](assets/3_components/dropdown-select/dropdown-select.png)

### Verwende ein Dropdown, wenn

- innerhalb eines Formulars Optionen zur Auswahl stehen,
- Nutzer\\*innen nur eine der Optionen auswählen sollen oder
- Nutzer\\*innen Inhalte filtern oder sortieren müssen.

### Verwende Dropdowns besser nicht, wenn

- du nur sehr wenige Optionen anbieten möchtest (Radio-Buttons sind hier eventuell die bessere Wahl),
- du sehr viele Auswahlmöglichkeiten anbieten möchtest (ein Eingabefeld mit automatischer Vervollständigung ist hilfreicher),
- Nutzer\\*innen mehrere Auswahlmöglichkeiten haben sollen (Checkboxen sind in dem Fall sinnvoller) oder
- Nutzer\\*innen navigieren sollen (hier ist eine Navigationskomponente wie bspw. die Sidebar-Navigation geeigneter).

## Elemente

![Image Name](assets/3_components/dropdown-select/Elements.png)

### Label (1)

Das Label beschreibt eindeutig, welche Art von Optionen das Dropdown enthält.

### Icon (2)

Der Pfeil zeigt durch seine Ausrichtung an, ob das Dropdown-Menü geöffnet oder geschlossen ist.

### Information (3) (Optional)

Eine zusätzliche Information kann helfen, den Inhalt oder Zweck eines Dropdowns zu verdeutlichen.

### Fehlermeldung (4)

Wenn die Auswahl einer Option für Nutzer\\*innen verpflichtend ist, führt das Absenden eines Formulars ohne getätigte Auswahl zu einer Fehlermeldung. Besitzt das Dropdown bereits einen Informationstext, wird dieser kurzzeitig überschrieben.

### Label und Wert (5)

Wenn ein Wert aus der Dropdown-Liste ausgewählt wird, nimmt er den Platz des Labels ein und das Label verkleinert sich.

### Dropdown menu (6)

Das Dropdown Menü beinhaltet die verfügbaren Optionen oder Optionsgruppen.

## Deaktivierter Zustand

Deaktiviere einen Dropdown-Select Item, wenn

- eine andere Aktion erfolgen muss, bevor der Dropdown-Select Item nutzbar ist oder
- die Option aufgeführt werden muss, aber aktuell nicht auswählbar ist.

![Deaktivierte Dropdown Select](assets/3_components/dropdown-select/dropdown-select-items-disabled.png)

> Der deaktivierte Zustand (Disabled State) ist vom Kontrastminimum der WCAG für Textfarben ausgenommen. Weitere Informationen hierzu findest du in den [Richtlinien der WCAG](https://www.w3.org/TR/WCAG21/#contrast-minimum).

## Verwandte Komponenten

[Checkbox, ](?path=/docs/components-checkbox--docs)
[Switch, ](?path=/docs/components-switch--docs)
[Radio Button](?path=/docs/components-radio-button-group--docs)
[Date Picker](?path=/docs/components-date-picker--docs)
`;function a(o){const n={code:"code",h3:"h3",h4:"h4",pre:"pre",...r(),...o.components};return e.jsxs(e.Fragment,{children:[e.jsx(i,{of:d}),`
`,e.jsx(u,{title:"Dropdown Select",badge:"aa"}),`
`,e.jsx(w,{}),`
`,e.jsx(n.h3,{id:"standard",children:"Standard"}),`
`,e.jsx(t,{of:s}),`
`,e.jsx(l,{of:s}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-dropdown-select label="select">
  <scale-dropdown-select-item value="caspar">Caspar</scale-dropdown-select-item>
  <scale-dropdown-select-item value="cedric">Cedric</scale-dropdown-select-item>
  <scale-dropdown-select-item value="cem">Cem</scale-dropdown-select-item>
</scale-dropdown-select>
`})}),`
`,e.jsx(n.h4,{id:"scoped-css-variables",children:"Scoped CSS variables"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-css",children:`:host {
  --font-weight: var(--telekom-typography-font-weight-bold);
  --height: var(--telekom-spacing-composition-space-13);
  --color: var(--telekom-color-text-and-icon-standard);
  --color-disabled: var(--telekom-color-text-and-icon-disabled);
  --background-disabled: none;
  --background-hover: var(--telekom-color-ui-state-fill-hovered);
  --border: var(--telekom-spacing-composition-space-01) solid var(
      --telekom-color-ui-border-standard
    );
  --border-color-hover: var(--telekom-color-ui-border-hovered);
  --border-color-focus: var(--telekom-color-ui-border-hovered);
  --border-color-disabled: var(--telekom-color-ui-border-disabled);
  --border-invalid: var(--telekom-spacing-composition-space-02) solid var(
      --telekom-color-functional-danger-hovered
    );
  --focus-outline: var(--telekom-line-weight-highlight) solid var(
      --telekom-color-functional-focus-standard
    );
  --spacing-x: var(--telekom-spacing-composition-space-05);
  --transition: all var(--telekom-motion-duration-transition) var(
      --telekom-motion-easing-standard
    );
  --radius: var(--telekom-radius-standard);
  --spacing-x-for-helper-text: var(--telekom-spacing-composition-space-03);

  /*combobox*/
  --transition-combobox: var(--transition);
  --background-combobox: var(--telekom-color-ui-state-fill-standard);
  /*
    18px 32px 4px 12px
    (subtracting 1px from border)
  */
  --spacing-combobox: 1.125rem calc(
      2rem - var(--telekom-spacing-composition-space-01)
    ) 0.25rem calc(0.75rem - var(--telekom-spacing-composition-space-01));

  /*meta*/
  --spacing-y-meta: var(--telekom-spacing-composition-space-03);
  --color-meta: var(--telekom-color-text-and-icon-standard);

  /*icon*/
  --height-icon: 20px;
  --color-icon: var(--telekom-color-text-and-icon-standard);
  --color-icon-hover: var(--telekom-color-text-and-icon-standard);
  --color-icon-active: var(--telekom-color-text-and-icon-standard);
  --transition-icon: var(--transition);

  /*label*/
  --color-label: var(--telekom-color-text-and-icon-additional);
  --z-index-label: var(--scl-z-index-10);
  --transition-label: var(--transition);
  --transform-label: translate(var(--spacing-x), 0.875rem);
  --transform-label-animated: translate(
    var(--spacing-x),
    calc(0.25rem + var(--telekom-spacing-composition-space-01))
  );

  /*listbox*/
  --background-listbox: var(--telekom-color-background-surface);
  --box-shadow-listbox: 0 2px 4px 0 rgba(0, 0, 0, 0.1), 0 4px 16px 0 rgba(0, 0, 0, 0.1);
  --max-height-listbox: 300px;
  --z-index-listbox: 99;
}
`})}),`
`,e.jsx(n.h3,{id:"disabled",children:"Disabled"}),`
`,e.jsx(n.h4,{id:"whole-dropdown-select-disabled",children:"Whole Dropdown Select disabled"}),`
`,e.jsx(t,{of:c}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-dropdown-select label="Disabled" disabled>
  <scale-dropdown-select-item value="caspar">Caspar</scale-dropdown-select-item>
  <scale-dropdown-select-item value="cedric">Cedric</scale-dropdown-select-item>
  <scale-dropdown-select-item value="cem">Cem</scale-dropdown-select-item>
</scale-dropdown-select>
`})}),`
`,e.jsx(n.h4,{id:"individual-items-disabled",children:"Individual items disabled"}),`
`,e.jsx(t,{of:p}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-dropdown-select label="Disabled items">
  <scale-dropdown-select-item value="caspar" disabled
    >Caspar</scale-dropdown-select-item
  >
  <scale-dropdown-select-item value="cedric" disabled
    >Cedric</scale-dropdown-select-item
  >
  <scale-dropdown-select-item value="cem">Cem</scale-dropdown-select-item>
</scale-dropdown-select>
`})}),`
`,e.jsx(n.h3,{id:"error",children:"Error"}),`
`,e.jsx(t,{of:m}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-dropdown-select
  label="Error"
  invalid
  helper-text="Something went wrong..."
>
  <scale-dropdown-select-item value="caspar">Caspar</scale-dropdown-select-item>
  <scale-dropdown-select-item value="cedric">Cedric</scale-dropdown-select-item>
  <scale-dropdown-select-item value="cem">Cem</scale-dropdown-select-item>
</scale-dropdown-select>
`})}),`
`,e.jsx(n.h3,{id:"with-clear-button",children:"With clear button"}),`
`,e.jsx(t,{of:h}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-dropdown-select
  label="enable clear"
  allow-clear
>
  <scale-dropdown-select-item value="caspar" selected>Caspar</scale-dropdown-select-item>
  <scale-dropdown-select-item value="cedric">Cedric</scale-dropdown-select-item>
  <scale-dropdown-select-item value="cem">Cem</scale-dropdown-select-item>
</scale-dropdown-select>
`})}),`
`,e.jsx(b,{en:g,de:v})]})}function E(o={}){const{wrapper:n}={...r(),...o.components};return n?e.jsx(n,{...o,children:e.jsx(a,{...o})}):a(o)}export{E as default};
