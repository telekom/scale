import{j as e,c as l,C as t,e as c}from"./index-BAfdqJo3.js";import{useMDXComponents as i}from"./react-DE_6CdnB.js";import{S as d,a as o,M as m,D as r,b as g,I as u,c as h,d as p}from"./SegmentedButton.stories-BsmpAo4B.js";import{C as b,E as v}from"./ComponentPage-Dc830ch5.js";import{U as x}from"./Localized-CCRkG25P.js";import"./iframe-62U5nIRB.js";import"./index-8_2S3kac.js";import"./vue-Bqnjz1mc.js";import"./vue.esm-bundler-CJuSetBl.js";import"./index-B-lxVbXh.js";import"./v4-CtRu48qb.js";import"./index-Cjtek40T.js";import"./globals-DM3_8k7A.js";const f=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Segmented Button</h1>
</div>

Segmented buttons make it easier for users to filter content, select options, or change views.

## General

A segmented button can consist of two to five selection options, where the options always belong to a common category. Selecting both single and multiple options is possible.

![Image Name](assets/3_components/segmented-button/SegmentedButton-Text_Only_1.png)

### When to use

Use a segmented button to:

- display selected filters,
- offer functions like sorting content or changing views, or
- provide input options.

### When not to use

Don’t use a segmented button when:

- there are more than five selection options,
- the options are not logically related,
- actions should be triggered (e.g., editing, adding, or deleting), or
- the view should switch between separate content (use tabs instead).

## Basic types

### Single selection

![Image Name](assets/3_components/segmented-button/SegmentedButton-Single_Select.png)

As with the Radio Button Group, users can only select one option. One option is always preselected. If necessary, specify a neutral option – for example "All" to override the set filters.

### Multiple selection

![Image Name](assets/3_components/segmented-button/SegmentedButton-Multiselect.png)

As with Check Box Groups, users can also select multiple options. Multiple selections are typically used to filter content.

## Variants

### Text only

![Image Name](assets/3_components/segmented-button/SegmentedButton-Text_Only_1.png)

A text that describes the option is ideal for most use cases. In the selected state, add a checkmark icon to the segmented button.

### Icon and text

![Image Name](assets/3_components/segmented-button/SegmentedButton-Text_Icon.png)

Add appropriate icons to clarify options (optional). In the selected state, a checkmark icon replaces the previously displayed icon.

### Icon only

![Image Name](assets/3_components/segmented-button/Icon_Only.png)

If the icon clearly refers to the action, you can omit the text. In this case, set an aria-label for the screen reader.
By default, icons are used in the outline variant. Flat icons indicate a selected status.

## Sizes

![Image Name](assets/3_components/segmented-button/SegmentedButton-Sizes.png)

Segmented buttons are available in three different sizes:

- Small
- Medium
- Large

The segment with the longest label dictates the width of all segments. If necessary, you can switch the segmented button to the full width of the area

## Disabled state

![Image Name](assets/3_components/segmented-button/SegmentedButton-Disabled.png)

If an interaction is temporarily unavailable, you can deactivate the entire component or just individual segments of the segmented button.

## Elements

![Image Name](assets/3_components/segmented-button/SegmentedButton-Elements-2.png)

### Group label (1) (optional)

Choose a short descriptive title for the whole group (for example, "Sort by" or "Distance").

### Container (2)

The container visually summarizes all the options or fields of a segmented button into a group.

### Segment (3)

Each selection is represented as a segment. With a multiple selection, group adjacent selected segments together.

### Icon (4) (optional)

The icon either supports the label to illustrate the content or replaces the text as a standalone variant.

### Label (5)

The label describes individual choices and should be short and precise.

## Best practice

- Don’t mix variants: text only, text and icon, or icon only.
- Use short and clear labels.
- Offer a neutral option, for example to disable filters and sorting.
- Use the full width option on mobile devices and make sure the total width doesn't exceed the smallest display size (320 px).

## Examples

![Image Name](assets/3_components/segmented-button/SegmentedButton-Filter-list.png)

![Image Name](assets/3_components/segmented-button/SegmentedButton-SortBy-Price.png)

![Image Name](assets/3_components/segmented-button/Map.png)

## Related components

[Tab Navigation](?path=/docs/components-tab-navigation--docs),
[Button](?path=/docs/components-button--docs),
[Radio Button Group](?path=/docs/components-radio-button-group--docs),
[Checkbox Group](?path=/docs/components-checkbox-group--docs),
[Chip](?path=/docs/components-chip--docs),
[Icon Button](?path=/docs/components-button--docs)
`,w=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Segmented Button</h1>
</div>

Segmented Buttons erleichtern Nutzer\\*innen das Filtern von Inhalten, die Auswahl von Optionen oder dem Wechsel von Ansichten.

## Allgemein

Ein Segmented Button besteht aus zwei bis fünf Auswahlmöglichkeiten derselben Kategorie. Mit dem Segmented Button kannst du sowohl einzelne Optionen auswählen als auch mehrere gleichzeitig.

![Image Name](assets/3_components/segmented-button/SegmentedButton-Text_Only_1.png)

### Verwende einen Segmented Button, um

- ausgewählte Filter anzuzeigen,
- Funktionen wie Inhalte sortieren oder Ansicht ändern anzubieten oder
- Eingabebeoptionen zur Verfügung zu stellen.

### Verwende Segmented Buttons besser nicht, wenn

- es mehr als fünf Auswahlmöglichkeiten gibt,
- die Optionen in keinem logischen Zusammenhang stehen,
- Aktionen ausgelöst werden sollen (zum Beispiel Editieren, Hinzufügen oder Löschen) oder
- die Ansicht zwischen unterschiedlichen Inhalten gewechselt werden soll (hierfür sind Tabs besser geeignet).

## Basistypen

### Einfachauswahl

![Image Name](assets/3_components/segmented-button/SegmentedButton-Single_Select.png)

Wie bei der Radio Button Group können Nutzer\\*innen nur eine Option auswählen. Es ist immer eine Option vorausgewählt. Gib bei Bedarf eine neutrale Option an – zum Beispiel „Alle“, um gesetzte Filter aufzuheben.

### Mehrfachauswahl

![Image Name](assets/3_components/segmented-button/SegmentedButton-Multiselect.png)

Wie bei Check Box Groups kannst du auch mehrere Optionen auswählen. Die Mehrfachauswahl wird in der Regel zum Filtern von Inhalten benutzt.

## Varianten

### Nur Text

![Image Name](assets/3_components/segmented-button/SegmentedButton-Text_Only_1.png)

Für die meisten Use Cases reicht ein Text, der die Option beschreibt. Ein Checkmark Icon verdeutlicht den ausgewählten Zustand.

### Icon und Text

![Image Name](assets/3_components/segmented-button/SegmentedButton-Text_Icon.png)

Füge passende Icons hinzu, um die Optionen zu verdeutlichen (optional). Im ausgewählten Zustand ersetzt ein Checkmark Icon das vorher dargestellte Icon.

### Nur Icon

![Image Name](assets/3_components/segmented-button/Icon_Only.png)

Verweist das Icon eindeutig auf die Aktion, kannst du den Text weglassen. Setze in diesem Fall ein Aria-Label für den Screenreader. Icons werden per Default in der Outline-Variante verwendet. Flächige Icons bedeuten, dass das Segment ausgewählt ist.

## Größen

![Image Name](assets/3_components/segmented-button/SegmentedButton-Sizes.png)

Der Segmented Button ist in drei Größen verfügbar:

- Small
- Medium
- Large

Das Segment mit dem längsten Label gibt die Breite aller Segmente vor. Bei Bedarf kannst du den Segmented Button auf eine flächenfüllende Breite umschalten.

## Deaktivierter Zustand

![Image Name](assets/3_components/segmented-button/SegmentedButton-Disabled.png)

Du kannst sowohl die gesamte Komponente als auch nur einzelne Segmente des Segmented Buttons deaktivieren, wenn eine Interaktion temporär nicht möglich ist.

## Elemente

![Image Name](assets/3_components/segmented-button/SegmentedButton-Elements-2.png)

### Gruppenlabel (1) (optional)

Wähle einen kurzen unterstützenden Titel für die gesamte Gruppe (zum Beispiel „Sortieren nach“ oder „Distanz“).

### Container (2)

Der Container fasst alle Optionen bzw. die Segmente des Segmented Buttons visuell zu einer Gruppe zusammen.

### Segment (3)

Jede Auswahlmöglichkeit wird als ein Segment dargestellt. Bei der Mehrfachauswahl sind nebeneinanderliegende, ausgewählte Segmente zu einer Gruppe zusammengefasst.

### Icon (4) (optional)

Das Icon unterstützt entweder das Label, um den Inhalt zu veranschaulichen, oder ersetzt den Text als eigenständige Variante.

### Label (5)

Das Label beschreibt einzelne Auswahlmöglichkeiten und sollte kurz und präzise sein.

## Best Practice

- Mische keine Varianten: Nur Text, Text und Icon, Nur Icon.
- Verwende kurze und eindeutige Labels.
- Biete eine neutrale Option, um zum Beispiel Filter und Sortierungen zu deaktivieren.
- Nutze die Full-Width-Option auf Mobilgeräten und stelle sicher, dass die Gesamtbereite nicht die kleinste Displaygröße (320px) überschreitet.

### Beispiele

![Image Name](assets/3_components/segmented-button/SegmentedButton-Filter-list-DE.png)

![Image Name](assets/3_components/segmented-button/SegmentedButton-SortBy-Price-DE.png)

![Image Name](assets/3_components/segmented-button/Map-DE.png)

![Image Name](assets/3_components/segmented-button/SegmentedButton-Tip-DE.png)

## Verwandte Komponenten

[Tab Navigation](?path=/docs/components-tab-navigation--docs),
[Button](?path=/docs/components-button--docs),
[Radio Button Group](?path=/docs/components-radio-button-group--docs),
[Checkbox Group](?path=/docs/components-checkbox-group--docs),
[Chip](?path=/docs/components-chip--docs),
[Icon Button](?path=/docs/components-button--docs)
`;function a(s){const n={code:"code",h3:"h3",h4:"h4",pre:"pre",...i(),...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(l,{of:d}),`
`,e.jsx(b,{title:"Segmented Button"}),`
`,e.jsx(v,{}),`
`,e.jsx(n.h3,{id:"standard",children:"Standard"}),`
`,e.jsx(t,{of:o}),`
`,e.jsx(c,{of:o}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-segmented-button>
  <scale-segment selected>Apple</scale-segment>
  <scale-segment>One+</scale-segment>
  <scale-segment>Samsung</scale-segment>
  <scale-segment>Huawei</scale-segment>
</scale-segmented-button>
`})}),`
`,e.jsx(n.h4,{id:"scoped-css-variables",children:"Scoped CSS variables"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-css",children:`:host {
  --background-color: var(--telekom-color-ui-faint);
  --radius: var(--telekom-radius-standard);
  --height: 32px;

  /* medium styles */
  --height-medium: 40px;

  /* large styles */
  --height-large: 44px;
}

:host(scale-segmented) {
  /* not selected */
  --background-color-selected: var(--telekom-color-ui-base);
  --button-radius: 6px;
  --padding-top-bottom: var(--telekom-spacing-composition-space-03);
  --height: 28px;
  --font: var(--telekom-text-style-caption-bold);
  --label-disabled: var(--telekom-color-text-and-icon-disabled);
  --transition: all var(--telekom-motion-duration-transition)
    var(--telekom-motion-easing-standard);
  --color: var(--telekom-color-text-and-icon-standard);

  --color-selected: var(--telekom-color-text-and-icon-primary-standard);

  /* medium styles */
  --font-medium: var(--telekom-text-style-ui-bold);
  --height-medium: 36px;

  /* large styles */
  --font-large: var(--telekom-text-style-ui-bold);
  --height-large: 40px;

  /* hover styles */
  --background-color-hover: var(--telekom-color-ui-state-fill-hovered);

  /* active styles */
  --background-color-active: var(--telekom-color-ui-state-fill-pressed);
}
`})}),`
`,e.jsx(n.h3,{id:"multi-select",children:"Multi Select"}),`
`,e.jsx(t,{of:m}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-segmented-button multi-select>
  <scale-segment selected>Apple</scale-segment>
  <scale-segment selected>One+</scale-segment>
  <scale-segment>Samsung</scale-segment>
  <scale-segment>Huawei</scale-segment>
</scale-segmented-button>
`})}),`
`,e.jsx(n.h3,{id:"disabled",children:"Disabled"}),`
`,e.jsx(n.h4,{id:"disabled-segment",children:"Disabled Segment"}),`
`,e.jsx(t,{of:r}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-segmented-button>
  <scale-segment disabled>Apple</scale-segment>
  <scale-segment>One+</scale-segment>
  <scale-segment>Samsung</scale-segment>
  <scale-segment>Huawei</scale-segment>
</scale-segmented-button>
`})}),`
`,e.jsx(n.h4,{id:"disabled-button",children:"Disabled Button"}),`
`,e.jsx(t,{of:g}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-segmented-button disabled>
  <scale-segment>Apple</scale-segment>
  <scale-segment selected>One+</scale-segment>
  <scale-segment>Samsung</scale-segment>
  <scale-segment>Huawei</scale-segment>
</scale-segmented-button>
`})}),`
`,e.jsx(n.h3,{id:"icon-only",children:"Icon only"}),`
`,e.jsx(t,{of:u}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-segmented-button>
  <scale-segment selected>
    <scale-icon-weather-cloudy slot="segment-icon"> </scale-icon-weather-cloudy>
  </scale-segment>
  <scale-segment>
    <scale-icon-weather-rain slot="segment-icon"> </scale-icon-weather-rain>
  </scale-segment>
  <scale-segment>
    <scale-icon-weather-sunny slot="segment-icon"> </scale-icon-weather-sunny>
  </scale-segment>
  <scale-segment>
    <scale-icon-weahter-heavy-snow slot="segment-icon">
    </scale-icon-weahter-heavy-snow>
  </scale-segment>
</scale-segmented-button>
`})}),`
`,e.jsx(n.h3,{id:"icon-and-text",children:"Icon and Text"}),`
`,e.jsx(t,{of:h}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-segmented-button>
  <scale-segment selected>
    <scale-icon-device-device-phone slot="segment-icon">
    </scale-icon-device-device-phone>
    Apple
  </scale-segment>
  <scale-segment>
    <scale-icon-device-device-phone slot="segment-icon">
    </scale-icon-device-device-phone>
    One+
  </scale-segment>
  <scale-segment>
    <scale-icon-device-device-phone slot="segment-icon">
    </scale-icon-device-device-phone>
    Samsung
  </scale-segment>
  <scale-segment>
    <scale-icon-device-device-phone slot="segment-icon">
    </scale-icon-device-device-phone>
    Huawei
  </scale-segment>
</scale-segmented-button>
`})}),`
`,e.jsx(n.h3,{id:"invalid",children:"Invalid"}),`
`,e.jsx(t,{of:p}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-segmented-button invalid>
  <scale-segment>
    <scale-icon-device-device-phone slot="segment-icon">
    </scale-icon-device-device-phone>
    Apple
  </scale-segment>
  <scale-segment>
    <scale-icon-device-device-phone slot="segment-icon">
    </scale-icon-device-device-phone>
    One+
  </scale-segment>
  <scale-segment>
    <scale-icon-device-device-phone slot="segment-icon">
    </scale-icon-device-device-phone>
    Samsung
  </scale-segment>
  <scale-segment>
    <scale-icon-device-device-phone slot="segment-icon">
    </scale-icon-device-device-phone>
    Huawei
  </scale-segment>
</scale-segmented-button>
`})}),`
`,e.jsx(x,{en:f,de:w})]})}function C(s={}){const{wrapper:n}={...i(),...s.components};return n?e.jsx(n,{...s,children:e.jsx(a,{...s})}):a(s)}export{C as default};
