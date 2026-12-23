import{j as e,c as o,C as s,e as l}from"./index-B8npnx8x.js";import{useMDXComponents as d}from"./react-CbG3jeq7.js";import{S as r,a as i,b as c,c as h,d as m,e as p,A as g,f as u,g as w,h as b}from"./switch.stories-DCTC749A.js";import{C as f,E as x}from"./ComponentPage-DqlQhgp-.js";import{U as S}from"./Localized-CFjzLxmC.js";import"./iframe-DEybu7pF.js";import"./index-8_2S3kac.js";import"./vue-Bqnjz1mc.js";import"./vue.esm-bundler-CJuSetBl.js";import"./index-B-lxVbXh.js";import"./v4-CtRu48qb.js";import"./index-Cjtek40T.js";import"./globals-DnLKExGb.js";const j=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Switch</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

Switches allow users to quickly turn an item on or off. Like a physical light switch, they provide an immediate result.

## General

A switch offers two mutually exclusive states (on/off, yes/no). It always has a default value.

![Image Name](assets/3_components/switch/switch.png)

### When to use

Use a switch whenever the user may want to immediately activate or deactivate something. It is commonly used as an on/off switch, e.g., to control preferences.

### When not to use

Use radio buttons or a single checkbox if

- the user has to confirm by saving or submitting to apply the new state or
- immediate results are not possible.

## Variants

### Standard / iOS

Use the standard variant for all cross-platform apps or those primarily designed for iOS.

### Android

This variant is ideal if you’re using Scale to build a mobile app that should visually integrate into Android as seamlessly as possible.

![Image Name](assets/3_components/switch/switch_android.png)

## Sizes

The standard variant is available in large and small.

### Large

The large switch works for all web apps. Also, use this variant for cross-platform mobile apps or those designed primarily for iOS.

![Image Name](assets/3_components/switch/switch_large.png)

### Small

Only use this variant for desktop apps. If your layout is responsive, you can change to the large switch for smaller viewport sizes.

![Image Name](assets/3_components/switch/switch_small.png)

## Label

Clearly label the switch and keep it short. For some use cases, a single noun provides the best guidance.

![Image Name](assets/3_components/switch/switch_label.png)

## Disabled

![Image Name](assets/3_components/switch/switch_disabled.png)

## Related components

[Checkbox, ](?path=/docs/components-checkbox--docs)
[Dropdown Select, ](?path=/docs/components-dropdown-select--docs)
[Radio Button](?path=/docs/components-radio-button-group--docs)
`,v=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Switch</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

Mit Hilfe eines Switch können Nutzer\\*innen eine Option direkt ein- oder ausschalten. Wie ein physischer Lichtschalter liefert der Switch ein sofortiges Ergebnis.

## Allgemein

Ein Switch verfügt über zwei sich gegenseitig ausschließende Zustände (ein/aus oder ja/nein). Er hat immer einen Default-Wert.

![Image Name](assets/3_components/switch/switch.png)

### Verwende einen Switch, wenn

- Nutzer\\*innen etwas sofort aktivieren oder deaktivieren möchten, zum Beispiel als Ein-Aus-Schalter oder um Einstellungen vorzunehmen.

### Verwende besser keine Switches, wenn

- die Nutzer\\*innen die Änderung über Speichern oder Absenden bestätigen müssen oder
- ein unmittelbares Ergebnis nicht möglich ist (bei beidem eigenen sich Radio-Buttons oder Checkboxen).

## Varianten

### Standard / iOS

Nutze die Standardvariante für alle plattformunabhängigen Applikationen oder für solche, die in erster Linie für iOS entworfen sind.

### Android

Diese Variante eignet sich, wenn du mit Scale eine mobile App baust, die sich visuell möglichst nahtlos in die Android Plattform einfügen soll.

![Image Name](assets/3_components/switch/switch_android.png)

## Sizes

Die Standardvariante hat zwei Größen.

### Large

Der Switch „Large“ funktioniert für alle Web-Apps. Verwende diese Variante auch für mobile Apps, die plattformunabhängig oder in erster Linie für iOS entworfen sind.

![Image Name](assets/3_components/switch/switch_large.png)

### Small

Verwende diese Variante ausschließlich in Anwendungen, die für die Darstellung auf Desktops entwickelt sind. Ist dein Layout responsiv, kannst du für kleinere Viewportgrößen den Wechsel auf den großen Switch festlegen.

![Image Name](assets/3_components/switch/switch_small.png)

## Label

Das Label des Switch sollte kurz und verständlich sein. Für einige Fälle eignet sich ein einzelnes Substantiv am besten.

![Image Name](assets/3_components/switch/switch_label.png)

## Deaktivierter Zustand

![Image Name](assets/3_components/switch/switch_disabled.png)

## Verwandte Komponenten

[Checkbox, ](?path=/docs/components-checkbox--docs)
[Dropdown Select, ](?path=/docs/components-dropdown-select--docs)
[Radio Button](?path=/docs/components-radio-button-group--docs)
`;function t(a){const n={code:"code",h3:"h3",h4:"h4",pre:"pre",...d(),...a.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:r}),`
`,e.jsx(f,{title:"Switch",badge:"aa"}),`
`,e.jsx(x,{}),`
`,e.jsx(n.h3,{id:"standard",children:"Standard"}),`
`,e.jsx(s,{of:i}),`
`,e.jsx(l,{of:i}),`
`,e.jsx(n.h4,{id:"scoped-css-variables",children:"Scoped CSS variables"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-css",children:`:host {
  --width: 42px;
  --height: 24px;
  --offset: 2px;
  --radius: 1em;
  --transition-duration: var(--telekom-motion-duration-immediate);
  --transition-easing: var(--telekom-motion-easing-standard);
  --shadow-thumb: 0 0 2px 0 rgba(0, 0, 0, 0.24), 0 2px 4px 0 rgba(0, 0, 0, 0.24),
    0 4px 12px 0 rgba(0, 0, 0, 0.26);
  --spacing-x-label: var(--telekom-spacing-composition-space-04);
  --font-label: var(--telekom-text-style-ui);
  --font-io-text: var(--telekom-text-style-small-bold);
  --color-label: var(--telekom-color-text-and-icon-standard);
}
`})}),`
`,e.jsx(n.h3,{id:"small",children:"Small"}),`
`,e.jsx(s,{of:c}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-switch size="small" label="Standard disabled"></scale-switch>
`})}),`
`,e.jsx(n.h3,{id:"standard-disabled",children:"Standard disabled"}),`
`,e.jsx(s,{of:h}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-switch disabled label="Standard disabled"></scale-switch>
`})}),`
`,e.jsx(n.h3,{id:"selected",children:"Selected"}),`
`,e.jsx(s,{of:m}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-switch checked label="Selected"></scale-switch>
`})}),`
`,e.jsx(n.h3,{id:"selected-disabled",children:"Selected disabled"}),`
`,e.jsx(s,{of:p}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-switch disabled checked label="Selected disabled"></scale-switch>
`})}),`
`,e.jsx(n.h3,{id:"android",children:"Android"}),`
`,e.jsx(s,{of:g}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<div data-platform="android">
  <scale-switch label="Platform Android"></scale-switch>
</div>
`})}),`
`,e.jsx(n.h3,{id:"android-disabled",children:"Android Disabled"}),`
`,e.jsx(s,{of:u}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<div data-platform="android">
  <scale-switch disabled label="Platform Android"></scale-switch>
</div>
`})}),`
`,e.jsx(n.h3,{id:"android-selected",children:"Android Selected"}),`
`,e.jsx(s,{of:w}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<div data-platform="android">
  <scale-switch checked label="Platform Android"></scale-switch>
</div>
`})}),`
`,e.jsx(n.h3,{id:"android-selected-disabled",children:"Android Selected Disabled"}),`
`,e.jsx(s,{of:b}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<div data-platform="android">
  <scale-switch disabled checked label="Platform Android"></scale-switch>
</div>
`})}),`
`,e.jsx(S,{en:j,de:v})]})}function M(a={}){const{wrapper:n}={...d(),...a.components};return n?e.jsx(n,{...a,children:e.jsx(t,{...a})}):t(a)}export{M as default};
