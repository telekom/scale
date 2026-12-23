import{j as e,c as l,C as s,e as r}from"./index-BAfdqJo3.js";import{useMDXComponents as c}from"./react-DE_6CdnB.js";import{S as o,a as i,P as d,b as h,c as p,d as m,e as g,f as u,g as b,h as x,D as f,i as j,j as y,I as k,k as v}from"./Chip.stories-c2O2EDiG.js";import{C,E as N}from"./ComponentPage-Dc830ch5.js";import{U as S}from"./Localized-CCRkG25P.js";import"./iframe-62U5nIRB.js";import"./index-8_2S3kac.js";import"./vue-Bqnjz1mc.js";import"./vue.esm-bundler-CJuSetBl.js";import"./index-B-lxVbXh.js";import"./v4-CtRu48qb.js";import"./index-Cjtek40T.js";import"./globals-DM3_8k7A.js";const w=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Chip</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

Chips are contextual components that allow users to filter content or trigger actions.

## General

Chips consist of relevant keywords in a container. They often appear dynamically (triggered by a user action) and as a group.

### When to use

Use chips to:

- give users filtering possibilities,
- display the filters users set, or
- suggest options to users (search criteria, possible answers).

### When not to use

Don’t use chips when:

- you want to mark a category (use tags instead) or
- you can use a button instead.

## Basic types

![Image Name](assets/3_components/chip/chip-types.png)

### Persistent chips

Persistent chips are an integral part of the UI and can be selected and deselected.

![Image Name](assets/3_components/chip/chip-persistent-default.png)

**Example 1 – Default** <br/>
A group of filter options as an integral part of the UI.

![Image Name](assets/3_components/chip/chip-persistent-selected.png)

**Example 1 – Filter selected** <br/>
Users can recognize selected filters with the checkmark icon.

### Dynamic chips

Dynamic chips fade in or out after a user action.

![Image Name](assets/3_components/chip/chip-dynamic.png)

**Example 1** <br/>
The chip appears after users set a filter. Clicking/tapping on the close icon hides it again and resets the filter.

![Image Name](assets/3_components/chip/chip-dynamic-chatbot.png)

**Example 2** <br/>
A set of possible responses in a chat. After clicking/tapping on the chip, it fades out again.

## Variants

![Image Name](assets/3_components/chip/chip-standard.png)

Chips can be displayed in two variants: standard and outline.

### Disabled state

![Image Name](assets/3_components/chip/chip-disabled-en.png)

In the disabled state, the chip's interactive function is switched off. Use this state when an interaction can’t occur due to permissions or dependencies.

### Element

![Image Name](assets/3_components/chip/Elements.png)

#### Label (1)

The label of the chip should be short and easily understandable.

#### Checkmark icon (2)

Depending on the type, the close icon or checkmark icon is displayed.

#### Icon (3) (optional)

Add an icon if it makes it easier for users to understand the function of the chip.

## Best practice

### Chips in groups

- Arrange chips horizontally or vertically.
- Vertical layouts are suitable, for example, for a side menu that should integrate groups of chips.
- Chips arranged horizontally are often located above the content they refer to.
- Word the label as precisely as possible.

## Related components

[Tag](?path=/docs/components-tag--docs),
[Button](?path=/docs/components-button--docs),
[Segmented Button](?path=/docs/components-segmented-button--docs),
[Checkbox Group](?path=/docs/components-checkbox-group--docs)
`,I=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Chip</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

Chips sind kontextabhängige Komponenten mit denen Nutzer\\*innen Inhalte filtern oder Aktionen auslösen können.

## Allgemein

Chips bestehen aus relevanten Schlüsselwörtern in einem Container. Sie erscheinen häufig dynamisch – ausgelöst durch eine Aktion der Nutzer\\*innen – und als Gruppe.

### Verwende einen Chip, um

- Nutzer\\*innen Filtermöglichkeiten anzubieten,
- die von Nutzer\\*innen gesetzten Filter darzustellen oder
- Nutzer\\*innen Optionen vorzuschlagen (Suchkriterien, Antwortmöglichkeiten).

### Verwende Chips besser nicht, wenn

- du ein Element kategorisieren möchtest (hier sind Tags besser geeignet) oder
- wenn du stattdessen einen Button verwenden kannst.

## Basistypen

![Image Name](assets/3_components/chip/chip-types.png)

### Persistente Chips

Persistente Chips sind fester Bestandteil des UIs und lassen sich aus- und abwählen.

![Image Name](assets/3_components/chip/chip-persistent-default.png)

**Beispiel 1 – Default** <br/>
Eine Gruppe von Filtermöglichkeiten als fester Bestandteil des UI

![Image Name](assets/3_components/chip/chip-persistent-selected.png)

**Beispiel 2 - Filter ausgewählt** <br/>
Ausgewählte Filter erkennen Nutzer\\*innen am Checkmark Icon.

### Dynamische Chips

Dynamische Chips blenden sich nach einer Aktion der Nutzer\\*innen ein oder aus.

![Image Name](assets/3_components/chip/chip-dynamic.png)

**Beispiel 1** <br/>
Der Chip blendet sich ein, nachdem Nutzer\\*innen einen Filter gesetzt haben. Per Klick/Tap auf das Schließen-Icon blendet er sich wieder aus und der Filter ist zurückgesetzt.

![Image Name](assets/3_components/chip/chip-dynamic-chatbot.png)

**Beispiel 2** <br/>
Eine Gruppe von Antwortmöglichkeiten in einem Chat. Nach Klick/Tap auf den Chip blendet er sich wieder aus.

## Varianten

![Image Name](assets/3_components/chip/chip-standard.png)

Chips lassen sich in zwei Varianten darstellen: Standard und Outline.

### Deaktivierter Zustand

![Image Name](assets/3_components/chip/chip-disabled-de.png)

Im deaktivierten Zustand ist die interaktive Funktion des Chips ausgeschaltet. Verwende diesen Zustand, wenn eine Interaktion aufgrund von Berechtigungen oder Abhängigkeiten nicht möglich ist.

### Elemente

![Image Name](assets/3_components/chip/Elements.png)

#### Label (1)

Das Label des Chips sollte kurz und verständlich sein.

#### Checkmark Icon (2)

Je nach Typ wird das Schließen-Icon oder Checkmark Icon angezeigt.

#### Icon (3) (Optional)

Füge ein Icon hinzu, wenn Nutzer\\*innen die Funktion des Chips dadurch leichter verstehen können.

## Best Practice

### Chips in Gruppierungen

- Ordne Chips horizontal oder vertikal an.
- Vertikale Layouts eigenen sich zum Beispiel für ein Seitenmenü, das Chips-Gruppierungen integrieren soll.
- Horizontal angeordnete Chips befinden sich häufig oberhalb vom Inhalt auf den sie sich beziehen.
- Formuliere das Label so präzise wie möglich.

## Verwandte Komponenten

[Tag](?path=/docs/components-tag--docs),
[Button](?path=/docs/components-button--docs),
[Segmented Button](?path=/docs/components-segmented-button--docs),
[Checkbox Group](?path=/docs/components-checkbox-group--docs)
`;function a(t){const n={code:"code",h3:"h3",h4:"h4",pre:"pre",...c(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(l,{of:o}),`
`,e.jsx(C,{title:"Chip",badge:"aa"}),`
`,e.jsx(N,{}),`
`,e.jsx(n.h3,{id:"standard",children:"Standard"}),`
`,e.jsx(s,{of:i}),`
`,e.jsx(r,{of:i}),`
`,e.jsx(n.h4,{id:"scoped-css-variables",children:"Scoped CSS variables"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-css",children:`:host {
  --height: 32px;

  --font-size: var(--telekom-typography-font-size-body);
  --line-height: var(--telekom-typography-line-spacing-standard);
  --font-weight: var(--telekom-typography-font-weight-bold);
  --color-focus: var(--telekom-color-functional-focus-standard);
  --focus-outline: var(--telekom-line-weight-highlight) solid
    var(--telekom-color-functional-focus-standard);
  --box-shadow: 0px 1px 2px rgba(0, 0, 0, 0.1), 0px 2px 8px rgba(0, 0, 0, 0.1);

  /*standard selected*/
  --background-standard-selected: var(--telekom-color-ui-extra-strong);
  --color-standard-selected: var(
    --telekom-color-text-and-icon-inverted-standard
  );
}
`})}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-chip>{{label}}</scale-chip>
`})}),`
`,e.jsx(n.h3,{id:"persistent",children:"Persistent"}),`
`,e.jsx("br",{}),`
`,e.jsx(n.h4,{id:"persistent-standard",children:"Persistent Standard"}),`
`,e.jsx(s,{of:d}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-chip>Label</scale-chip>
`})}),`
`,e.jsx(n.h4,{id:"persistent-standard-selected",children:"Persistent Standard Selected"}),`
`,e.jsx(s,{of:h}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-chip selected>Label</scale-chip>
`})}),`
`,e.jsx(n.h4,{id:"persistent-standard-disabled",children:"Persistent Standard Disabled"}),`
`,e.jsx(s,{of:p}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-chip disabled selected>Label</scale-chip>
`})}),`
`,e.jsx(n.h4,{id:"persistent-standard-selected-disabled",children:"Persistent Standard Selected Disabled"}),`
`,e.jsx(s,{of:m}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-chip disabled selected>Label</scale-chip>
`})}),`
`,e.jsx(n.h4,{id:"persistent-outline",children:"Persistent Outline"}),`
`,e.jsx(s,{of:g}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-chip variant="outline">Label</scale-chip>
`})}),`
`,e.jsx(n.h4,{id:"persistent-outline-selected",children:"Persistent Outline Selected"}),`
`,e.jsx(s,{of:u}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-chip selected>Label</scale-chip>
`})}),`
`,e.jsx(n.h4,{id:"persistent-outline-disabled",children:"Persistent Outline Disabled"}),`
`,e.jsx(s,{of:b}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-chip disabled variant="outline" selected>Label</scale-chip>
`})}),`
`,e.jsx(n.h4,{id:"persistent-outline-selected-disabled",children:"Persistent Outline Selected Disabled"}),`
`,e.jsx(s,{of:x}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-chip disabled variant="outline" selected>Label</scale-chip>
`})}),`
`,e.jsx(n.h3,{id:"dynamic",children:"Dynamic"}),`
`,e.jsx(n.h4,{id:"dynamic-suggestion",children:"Dynamic Suggestion"}),`
`,e.jsx(s,{of:f}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-chip type="dynamic" variant="standard">Label</scale-chip>
`})}),`
`,e.jsx(n.h4,{id:"dynamic-selection-standard",children:"Dynamic Selection Standard"}),`
`,e.jsx(s,{of:j}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-chip type="dynamic" variant="standard" selected>Label</scale-chip>
`})}),`
`,e.jsx(n.h4,{id:"dynamic-selection-outline",children:"Dynamic Selection Outline"}),`
`,e.jsx(s,{of:y}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-chip type="dynamic" selected variant="outline">Label</scale-chip>
`})}),`
`,e.jsx(n.h3,{id:"icon--text",children:"Icon + Text"}),`
`,e.jsx(s,{of:k}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-chip 
  >Label
  <div slot="chip-icon">
    <scale-icon-action-favorite accessibility-title="favorite" />
  </div>
</scale-chip>
`})}),`
`,e.jsx(n.h3,{id:"interactive-example",children:"Interactive Example"}),`
`,e.jsx(s,{of:v}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<div>
  <div style="height: 20px;">Please select one option:</div>
  <ul aria-label="selection" style="display: flex; list-style: none; padding: 0;">
    <li v-for="label in labels" :key="label" style="margin-right: 4px;">
      <scale-chip
        type="dynamic"
        v-bind:label=label
        @scale-change="removeChip(label)"
      >
        {{label}}
      </scale-chip>
    </li>
  </ul>   
</div>
`})}),`
`,e.jsx(S,{en:w,de:I})]})}function G(t={}){const{wrapper:n}={...c(),...t.components};return n?e.jsx(n,{...t,children:e.jsx(a,{...t})}):a(t)}export{G as default};
