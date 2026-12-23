import{j as e,c as l,C as s,e as d}from"./index-B8npnx8x.js";import{useMDXComponents as i}from"./react-CbG3jeq7.js";import{S as o,a as t,R as c,b as p,H as h,D as g,P as m,c as u}from"./Slider.stories-Bh2PBRCd.js";import{C as b,E as f}from"./ComponentPage-DqlQhgp-.js";import{U as v}from"./Localized-CFjzLxmC.js";import"./iframe-DEybu7pF.js";import"./index-8_2S3kac.js";import"./vue-Bqnjz1mc.js";import"./vue.esm-bundler-CJuSetBl.js";import"./index-B-lxVbXh.js";import"./v4-CtRu48qb.js";import"./index-Cjtek40T.js";import"./globals-DnLKExGb.js";const x=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Slider</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

A slider lets users control a value or a range of values.

## General

A slider displays the current value or range of values by default. Users can increase or decrease the value or range of values by moving a handle along a bar. Using a slider usually triggers an immediate effect (e.g., adjusting a setting like volume or filtering data).

### When to use

Use a slider when:

- the user needs to quickly adjust a value,
- adjusting the value or range triggers an immediate effect, or
- the input doesn’t have to be precise (e.g., for a volume slider, the value can be hidden).

### When not to use

Don’t use a slider when:

- the users might want to pick a precise value (here an input field works better),
- there is no immediate effect needed/wanted,
- the range is very large (e.g., more than 1-1500), or
- the range is very small (e.g., 1-3).

## Basic types

Each slider needs a label which describes the value that is changing. Always display the current value by default.

### Single value slider

The user can set a precise value (e.g., \\$200) from the pre-defined range.

The selected value changes in real time as the knob moves.

The increase/decrease is by increments of 1.

![slider_types-value-EN.png](assets/3_components/slider/slider_types-value-EN.png)

### Range slider

The user can control both the starting point and end point of the value range they want to set.

The value increase/decrease from both knobs is by increments of 1.

![slider_types-range-EN.png](assets/3_components/slider/slider_types-range-EN.png)

### Stepped slider

The slider increases and decreases the value by set increments (e.g., increments of 10 instead of 1).

![slider_types-stepped-EN.png](assets/3_components/slider/slider_types-stepped-EN.png)

![slider_types-stepped-range-EN.png](assets/3_components/slider/slider_types-stepped-range-EN.png)

## Variants

### Shown/hidden elements

Current value shown/hidden

![slider_variants-EN.png](assets/3_components/slider/slider_variants-EN.png)

Message shown/hidden

![slider_variants-message-EN.png](assets/3_components/slider/slider_variants-message-EN.png)

### Colors

Telekom sliders use Magenta as an accent color. If you need to apply a custom color, you can either use colors from the <a href="?path=/docs/guidelines-colors--docs">Telekom color palette</a> or create a new one. When customizing, use a color-code scheme that is clear to the user and meets all accessibility requirements.

![slider_color-EN.png](assets/3_components/slider/slider_color-EN.png)

### Disabled state

Disable the slider if:

- another action has to take place before the slider is usable or
- users cannot change the value at the moment.

When disabled, remove the knobs to show that the value can’t be changed.

![slider_disabled-EN.png](assets/3_components/slider/slider_disabled-EN.png)

## Elements

![slider-elements-EN.png](assets/3_components/slider/slider-elements.png)

#### Label (1)

The label clearly indicates what kind of value is being adjusted.

#### Value (2) (optional)

Display the selected value either as a single value for the value slider or as a range for the range slider.

#### Knob 1 (3) (for a range slider)

Knob 1 indicates the starting point of the range the user wants to select.

#### Knob 2 (4)

Knob 2 indicates the end point of the range the user wants to select.

#### Message (5) (optional)

Display error or informational messages here.

## Platforms

![slider-platforms.png](assets/3_components/slider/slider-platforms.png)

## Related components

<a href="?path=/docs/components-text-field--docs">Text Field</a>
`,k=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Slider</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

Mit einem Slider können Nutzer\\*innen einen Wert oder Wertebereich verändern.

## Allgemein

Der Slider zeigt einen voreingestellten Wert oder Wertebereich an, den Nutzer\\*innen durch Verschieben des Reglers vergrößern oder verkleinern können. In der Regel wird eine sofortige Wirkung ausgelöst, zum Beispiel beim Einstellen der Lautstärke oder beim Filtern von Daten.

### Verwende einen Slider, wenn

- Nutzer\\*innen einen Wert oder Wertebereich schnell anpassen möchten oder
- die Anpassung des Wertes oder Wertebereichs eine sofortige Wirkung auslöst und
- die Eingabe nicht präzise sein muss (z. B. Lautstärkeregler, der ohne sichtbaren Wert funktioniert).

### Verwende besser keine Slider, wenn

- Nutzer\\*innen einen genauen Wert eingeben möchten (hier ist ein Eingabefeld besser),
- keine unmittelbare Wirkung eintritt,
- der Wertebereich sehr groß ist (z. B. 1-100) oder
- der Wertebereich sehr klein ist (z. B. 1-3).

## Basistypen

Jeder Slider benötigt ein Label, das den sich ändernden Wert beschreibt. Standardmäßig wird der aktuelle Wert angezeigt.

### Slider mit Wert

Nutzer\\*innen können einen genauen Wert, z. B. 200 \\$, aus einem vorgegebenen Wertebereich einstellen.

Der eingestellte Wert ändert sich in Echtzeit, sobald sich der Regler bewegt.

Der Wert erhöht/verringert sich jeweils in 1er-Schritten.

![slider_types-value-DE.png](assets/3_components/slider/slider_types-value-DE.png)

### Slider mit Wertebereich

Nutzer\\*innen können sowohl den Start- als auch den Endpunkt des gewünschten Bereichs festlegen.

Der Wertebereich verändert sich durch das Verschieben der Regler jeweils in 1er-Schritten.

![slider_types-range-DE.png](assets/3_components/slider/slider_types-range-DE.png)

### Slider mit Abschnitten

Der Regler ist so eingestellt, dass der Wert in bestimmten Schritten erhöht und verringert wird (bspw. um den Wert 10 anstatt 1).

![slider_types-stepped-DE.png](assets/3_components/slider/slider_types-stepped-DE.png)

![slider_types-stepped-range-DE.png](assets/3_components/slider/slider_types-stepped-range-DE.png)

## Varianten

### Ein-/ausgeblendete Elemente

Aktueller Wert ein-/ausgeblendet

![slider_variants-DE.png](assets/3_components/slider/slider_variants-DE.png)

Meldung ein-/ausgeblendet

![slider_variants-message-DE.png](assets/3_components/slider/slider_variants-message-DE.png)

### Farben

Der Slider hat einen magentafarbenen Balken. Möchtest du mit anderen Farben arbeiten, kannst du entweder eine aus der <a href="?path=/docs/guidelines-colors--docs">Telekom Farbpalette</a> auswählen oder eine eigene Farbe festlegen. Achte in jedem Fall darauf, dass die Farbe für Nutzer\\*innen verständlich ist und allen Anforderungen der Barrierefreiheit entspricht.

![slider_color-DE.png](assets/3_components/slider/slider_color-DE.png)

### Deaktivierter Zustand

Deaktiviere den Slider, wenn

- eine andere Aktion erfolgen muss, bevor der Slider nutzbar ist oder
- die Nutzer\\*innen den Wert/Wertebereich aktuell nicht ändern können.

Wenn der Slider deaktiviert ist, werden die Regler entfernt, um anzuzeigen, dass der Wert nicht verändert werden kann.

![slider_disabled-DE.png](assets/3_components/slider/slider_disabled-DE.png)

## Elemente

![slider-elements-DE.png](assets/3_components/slider/slider-elements.png)

#### Label (1)

Die Beschriftung zeigt deutlich an, welche Art von Wert aktuell eingestellt ist.

#### Value (2)

Der ausgewählte Wert zeigt entweder einen Einzelwert oder den Wertebereich eines Sliders an.

#### Regler 1 (3) (Bei Slider mit Wertebereich)

Regler 1 zeigt den Startpunkt des Wertebereichs an.

#### Regler 2 (4)

Regler 2 zeigt den Endpunkt des Wertebereichs an.

#### Meldung (5)

Hier werden Fehler und Hinweise angezeigt.

## Plattformen

![slider-platforms.png](assets/3_components/slider/slider-platforms.png)

## Verwandte Komponenten

<a href="?path=/docs/components-text-field--docs">Text-Field</a>
`;function a(r){const n={code:"code",h3:"h3",h4:"h4",p:"p",pre:"pre",...i(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(l,{of:o}),`
`,e.jsx(b,{title:"Slider",badge:"aa"}),`
`,e.jsx(f,{}),`
`,e.jsx(n.h3,{id:"standard",children:"Standard"}),`
`,e.jsx(s,{of:t}),`
`,e.jsx(d,{of:t}),`
`,e.jsx(n.h4,{id:"scoped-css-variables",children:"Scoped CSS variables"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-css",children:`:host {
  --width: 368px;
  --height-track: 6px;
  --background-track: var(--telekom-color-ui-faint);
  --radius-track: var(--telekom-radius-pill);
  --spacing-track: var(--telekom-spacing-composition-space-07) 0
    var(--telekom-spacing-composition-space-06);
  --spacing-x-inner-track: 10px;
  --background-bar: var(--telekom-color-primary-standard);
  --radius-thumb: var(--telekom-radius-circle);
  --size-thumb: 24px;
  --border-color-thumb: rgba(0, 0, 0, 0.05);
  --background-thumb: var(--telekom-color-ui-white);
  --shadow-thumb: 0 0 2px 0 rgba(0, 0, 0, 0.24), 0 2px 4px 0 rgba(0, 0, 0, 0.24),
    0 4px 12px 0 rgba(0, 0, 0, 0.26);
  --color-focus: var(--telekom-color-functional-focus-standard);
  --spacing-x-step-marks: 8px;
  --color-step-mark: var(--telekom-color-text-and-icon-additional);
  --radius-step-mark: var(--telekom-radius-circle);
  --size-step-mark: 4px;
  --font-label: var(--telekom-text-style-ui);
  --font-helper-text: var(--telekom-text-style-small-bold);
  --color-helper-text: var(--telekom-color-text-and-icon-additional);
}
`})}),`
`,e.jsx(n.p,{children:"For Shadow Parts, please inspect the element's #shadow."}),`
`,e.jsx(n.h3,{id:"range",children:"Range"}),`
`,e.jsx(s,{of:c}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-slider
  label="Temperature"
  range
  valueFrom="100"
  valueTo="300"
  max="500"
  unit="ºC">
</scale-slider>
`})}),`
`,e.jsx(n.h3,{id:"step-marks",children:"Step Marks"}),`
`,e.jsx(s,{of:p}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-slider
  label="Step Marks"
  step="25"
  show-step-marks
  value="50"
  max="200">
</scale-slider>
`})}),`
`,e.jsx(n.h3,{id:"helper-text",children:"Helper Text"}),`
`,e.jsx(s,{of:h}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-slider
  label="Alpha"
  value="0.66"
  step="0.01"
  max="1"
  helper-text="Between 0 and 1">
</scale-slider>
`})}),`
`,e.jsx(n.h3,{id:"disabled",children:"Disabled"}),`
`,e.jsx(s,{of:g}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-slider
  label="Disabled"
  value="13"
  disabled>
</scale-slider>
`})}),`
`,e.jsx(n.h3,{id:"platform-ios",children:"Platform iOS"}),`
`,e.jsx(s,{of:m}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-slider label="Apple" value="25" platform="ios"></scale-slider>
`})}),`
`,e.jsx(n.h3,{id:"platform-android",children:"Platform Android"}),`
`,e.jsx(s,{of:u}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<!-- attribute data-platform="android" in parent element works in Chrome -->
<body data-platform="android">
  <scale-slider label="Android" value="75"></scale-slider>
</body>
`})}),`
`,e.jsx(v,{en:x,de:k})]})}function M(r={}){const{wrapper:n}={...i(),...r.components};return n?e.jsx(n,{...r,children:e.jsx(a,{...r})}):a(r)}export{M as default};
