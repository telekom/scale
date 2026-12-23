import{j as e,c as i,C as t,e as r}from"./index-BAfdqJo3.js";import{useMDXComponents as o}from"./react-DE_6CdnB.js";import{S as c,T as s,a as d,D as h,P as b,L as p,b as m}from"./TabNav.stories-DrwcILbu.js";import{C as g,E as u}from"./ComponentPage-Dc830ch5.js";import{U as f}from"./Localized-CCRkG25P.js";import"./iframe-62U5nIRB.js";import"./index-8_2S3kac.js";import"./vue-Bqnjz1mc.js";import"./vue.esm-bundler-CJuSetBl.js";import"./index-B-lxVbXh.js";import"./v4-CtRu48qb.js";import"./index-Cjtek40T.js";import"./_plugin-vue_export-helper-DlAUqK2U.js";import"./globals-DM3_8k7A.js";const v=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Tab Navigation</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

Tabs allow users to quickly switch between different sections of a topic.

## General

Tabs help organize content into logical sections. Arrange tabs horizontally, in the best case up to 5 and not more than one row. Each tab presents related content from the same level of hierarchy. Within a set of tabs, the first tab is active by default.

### When to use

Use tabs to separate a large amount of content without having to reload the page.

When creating tabs, make sure the different sections of content are:

- related to each other,
- from the same level of hierarchy,
- clearly distinguished from one another, and
- easily understood as stand-alone content.

### When not to use

Don't use tabs if:

- users might want to compare the content,
- users need to read the content in a particular order (e.g., with processes), or
- you have the option to optimize the content and display it within one viewing element.

## Variants

### Text only

For most use cases, tabs with text provide the best orientation.

![Image Name](assets/3_components/tab-navigation/tab_navigation_textonly.png)

### Text and icon

Add icons if they help users understand which content a certain tab represents. Do not use the same icon more than once within a set of tabs.

![Image Name](assets/3_components/tab-navigation/tab_navigation_icon-text.png)

## Sizes

We provide the tab navigation in two sizes: large and small. You can choose one of the two options for purely visual reasons or based on how relevant the content is. For mobile applications, we recommend using the small size.

![Image Name](assets/3_components/tab-navigation/tab_navigation_sizes.png)

## Disabled tab

If the content in one tab is temporarily unavailable, you can disable the tab.
A user needs to understand why they can't access a tab, or this will lead to a less-than-ideal experience. Therefore, see if you can maintain the functionality of each tab and explain in the content area when a tab is temporarily unavailable.

![Image Name](assets/3_components/tab-navigation/tab_navigation_disabled.png)

> The disabled state is exempt from the WCAG contrast minimum for text colors. You can find more information in the [WCAG guidelines](https://www.w3.org/TR/WCAG21/#contrast-minimum).

## Label

The label clearly describes the content which a particular tab represents. Since short labels are more scannable, don't use more than 1-2 words.

## Best practices

- When the user switches between sections, only the tab and its content area should change – nothing else.
- Arrange the tabs according to the needs of our users.
- Don't mix different types of tabs: for one set of tabs, decide on either having icons or not.

## Related components

[Accordion, ](?path=/docs/components-accordion--docs)
[Sidebar Navigation](?path=/docs/components-sidebar-navigation--docs)
`,x=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Tab-Navigation</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

Mit Hilfe einer Tab-Navigation können Nutzer\\*innen schnell zwischen verschiedenen Bereichen eines Themas wechseln.

## Allgemein

Tabs helfen dir, Inhalte zu strukturieren. Ordne die Tabs horizontal in einer Reihe an. Mehr als 5 solltest du nicht einsetzen. Jeder Tab enthält verwandte Inhalte der gleichen Hierarchieebene. Innerhalb einer Tab-Navigation ist der erste Tab per Default ausgewählt.

### Verwende Tabs, um

- größere Mengen von Inhalten in Bereiche aufzuteilen, ohne dass die Seite neu geladen werden muss.

Achte beim Erstellen von Tabs darauf, dass die Inhalte der verschiedenen Bereiche

- miteinander verwandt,
- aus derselben Hierarchieebene,
- klar voneinander abgegrenzt und
- eigenständig zu verstehen sind.

### Verwende besser keine Tabs, wenn

- Nutzer\\*innen den Inhalt vergleichen möchten,
- Nutzer\\*innen den Inhalt in einer bestimmten Reihenfolge lesen müssen (z. B. bei Prozessen) oder
- du die Möglichkeit hast, den Inhalt so zu optimieren, dass eine Aufteilung nicht notwendig ist.

## Varianten

### Tabs mit Text

In den meisten Fällen bieten Tabs mit Text die beste Orientierung.

![Image Name](assets/3_components/tab-navigation/tab_navigation_textonly.png)

### Tabs mit Text und Icon

Füge ein Icon hinzu, wenn die Nutzer\\*innen dadurch leichter verstehen können, welche Inhalte ein Tab enthält. Bitte achte darauf, dass du ein Icon jeweils nur einmal innerhalb einer Tab-Navigation verwendest.

![Image Name](assets/3_components/tab-navigation/tab_navigation_icon-text.png)

## Größen

Du kannst zwischen zwei Größen wählen – Large und Small. Entscheide nach visuellen Aspekten oder aufgrund der Relevanz des Inhalts. Verwende für mobile Anwendungen die kleine Größe.

![Image Name](assets/3_components/tab-navigation/tab_navigation_sizes.png)

## Deaktivierter Zustand

Du kannst einen Tab deaktivieren, wenn sein Inhalt vorübergehend nicht verfügbar ist. Für eine gute User Experience müssen Nutzer\\*innen verstehen, warum sie auf einen Tab nicht zugreifen können. Versuche daher die Funktionalität der Tabs zu erhalten und im Inhaltsbereich zu erklären, warum der Inhalt des Tabs verübergehend nicht sichtbar ist.

![Image Name](assets/3_components/tab-navigation/tab_navigation_disabled.png)

> Der deaktivierte Zustand (Disabled State) ist vom Kontrastminimum der WCAG für Textfarben ausgenommen. Weitere Informationen hierzu findest du in den [Richtlinien der WCAG](https://www.w3.org/TR/WCAG21/#contrast-minimum).

## Label

Das Label beschreibt verständlich den Inhalt eines Tabs. Am besten funktionieren kurze Label mit ein bis zwei Wörtern, da sie schnell zu erfassen sind.

## Best Practices

- Wechseln die Nutzer\\*innen zwischen den Bereichen, dann ändern sich nur der Tab und sein Inhaltsbereich. Die übrige Darstellung der Seite bleibt gleich.
- Ordne die Tabs nach den Bedürfnissen der Nutzer\\*innen an.
- Entscheide dich für eine Variante der Tabs (mit Icon oder ohne) und mische sie nicht.

## Verwandte Komponenten

[Accordion, ](?path=/docs/components-accordion--docs)
[Sidebar-Navigation](?path=/docs/components-sidebar-navigation--docs)
`;function l(a){const n={code:"code",h3:"h3",h4:"h4",p:"p",pre:"pre",...o(),...a.components};return e.jsxs(e.Fragment,{children:[e.jsx(i,{of:c}),`
`,e.jsx(g,{title:"Tab Navigation",badge:"aa"}),`
`,e.jsx(u,{}),`
`,e.jsx(n.h3,{id:"text--icon",children:"Text & Icon"}),`
`,e.jsx(t,{of:s}),`
`,e.jsx(r,{of:s}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-tab-nav>
  <scale-tab-header slot="tab">
    <scale-icon-home-home></scale-icon-home-home> General
  </scale-tab-header>
  <scale-tab-panel slot="panel">
    Freegan kinfolk farm-to-table humblebrag cred…
  </scale-tab-panel>
  <scale-tab-header slot="tab">
    <scale-icon-user-file-analytics></scale-icon-user-file-analytics> Usage
  </scale-tab-header>
  <scale-tab-panel slot="panel">
    Bespoke austin pork belly yuccie pop-up. Before they sold out…
  </scale-tab-panel>
  <scale-tab-header slot="tab">
    <scale-icon-content-heart></scale-icon-content-heart> Style
  </scale-tab-header>
  <scale-tab-panel slot="panel">
    Biodiesel chia af hoodie tumeric bespoke letterpress…
  </scale-tab-panel>
  <scale-tab-header slot="tab">
    <scale-icon-action-random></scale-icon-action-random> Code
  </scale-tab-header>
  <scale-tab-panel slot="panel">
    Asymmetrical tattooed chia, banh mi blog microdosing…
  </scale-tab-panel>
</scale-tab-nav>
`})}),`
`,e.jsx(n.h4,{id:"scoped-css-variables",children:"Scoped CSS variables"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-css",children:`:host {
  --tab-height: 3rem;
  --tab-spacing-horizontal: var(--telekom-spacing-composition-space-05);
  --tab-spacing-vertical: var(--telekom-spacing-composition-space-06);
  --tab-radius: var(--telekom-radius-small);
  --tab-border-size: var(--telekom-line-weight-standard);
  --tab-border-size-selected: var(--telekom-line-weight-highlight);
  --tab-border-size-selected: 3px;

  --tab-border-color: var(--telekom-color-ui-subtle);

  --tab-height-large: 3.25rem;

  --tab-spacing-horizontal-large: var(--telekom-spacing-composition-space-06);
  --tab-spacing-vertical-large: 0.875rem;
}

/* tab-header */
:host {
  --font: var(--telekom-text-style-ui-bold);
  --color: var(--telekom-color-text-and-icon-standard);
  --color-hover: var(--telekom-color-text-and-icon-primary-hovered);
  --color-active: var(--telekom-color-text-and-icon-primary-pressed);
  --color-selected: var(--telekom-color-text-and-icon-primary-standard);
  --focus-outline: var(--telekom-line-weight-highlight) solid var(
      --telekom-color-functional-focus-standard
    );
  --spacing-right-slotted: var(--telekom-spacing-composition-space-04);
  --color-disabled: var(--telekom-color-text-and-icon-disabled);
  --radius: var(--telekom-radius-standard);
  --font-size-large: var(--telekom-typography-font-size-callout);
}

/* tab-panel */
:host {
  --spacing-top: var(--telekom-spacing-composition-space-08);
}
`})}),`
`,e.jsx(n.p,{children:"For Shadow Parts, please inspect the element's #shadow."}),`
`,e.jsx(n.h3,{id:"text-only",children:"Text Only"}),`
`,e.jsx(t,{of:d}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-tab-nav>
  <scale-tab-header slot="tab">General</scale-tab-header>
  <scale-tab-panel slot="panel">
    Freegan kinfolk farm-to-table humblebrag cred…
  </scale-tab-panel>
  <scale-tab-header slot="tab">Usage</scale-tab-header>
  <scale-tab-panel slot="panel">
    Bespoke austin pork belly yuccie pop-up. Before they sold out…
  </scale-tab-panel>
  <scale-tab-header slot="tab">Style</scale-tab-header>
  <scale-tab-panel slot="panel">
    Biodiesel chia af hoodie tumeric bespoke letterpress…
  </scale-tab-panel>
  <scale-tab-header slot="tab">Code</scale-tab-header>
  <scale-tab-panel slot="panel">
    Asymmetrical tattooed chia, banh mi blog microdosing…
  </scale-tab-panel>
</scale-tab-nav>
`})}),`
`,e.jsx(n.h3,{id:"disabled-tabs",children:"Disabled Tabs"}),`
`,e.jsx(t,{of:h}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-tab-nav>
  <scale-tab-header disabled slot="tab">General</scale-tab-header>
  <scale-tab-panel slot="panel">
    Freegan kinfolk farm-to-table humblebrag cred…
  </scale-tab-panel>
  <scale-tab-header slot="tab">Usage</scale-tab-header>
  <scale-tab-panel slot="panel">
    Bespoke austin pork belly yuccie pop-up. Before they sold out…
  </scale-tab-panel>
  <scale-tab-header slot="tab">Style</scale-tab-header>
  <scale-tab-panel slot="panel">
    Biodiesel chia af hoodie tumeric bespoke letterpress…
  </scale-tab-panel>
  <scale-tab-header slot="tab">Code</scale-tab-header>
  <scale-tab-panel slot="panel">
    Asymmetrical tattooed chia, banh mi blog microdosing…
  </scale-tab-panel>
</scale-tab-nav>
`})}),`
`,e.jsx(n.h3,{id:"preselected-tab",children:"Preselected Tab"}),`
`,e.jsx(t,{of:b}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-tab-nav>
  <scale-tab-header slot="tab">General</scale-tab-header>
  <scale-tab-panel slot="panel">
    Freegan kinfolk farm-to-table humblebrag cred…
  </scale-tab-panel>
  <scale-tab-header slot="tab">Usage</scale-tab-header>
  <scale-tab-panel slot="panel">
    Bespoke austin pork belly yuccie pop-up. Before they sold out…
  </scale-tab-panel>
  <scale-tab-header selected slot="tab">Style</scale-tab-header>
  <scale-tab-panel slot="panel">
    Biodiesel chia af hoodie tumeric bespoke letterpress…
  </scale-tab-panel>
  <scale-tab-header slot="tab">Code</scale-tab-header>
  <scale-tab-panel slot="panel">
    Asymmetrical tattooed chia, banh mi blog microdosing…
  </scale-tab-panel>
</scale-tab-nav>
`})}),`
`,e.jsx(n.h3,{id:"large-text--icon",children:"Large, Text & Icon"}),`
`,e.jsx(t,{of:p}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-tab-nav size="large">
  <scale-tab-header slot="tab">
    <scale-icon-home-home></scale-icon-home-home> General
  </scale-tab-header>
  <scale-tab-panel slot="panel">
    Freegan kinfolk farm-to-table humblebrag cred…
  </scale-tab-panel>
  <scale-tab-header slot="tab">
    <scale-icon-user-file-analytics></scale-icon-user-file-analytics> Usage
  </scale-tab-header>
  <scale-tab-panel slot="panel">
    Bespoke austin pork belly yuccie pop-up. Before they sold out…
  </scale-tab-panel>
  <scale-tab-header slot="tab">
    <scale-icon-content-heart></scale-icon-content-heart> Style
  </scale-tab-header>
  <scale-tab-panel slot="panel">
    Biodiesel chia af hoodie tumeric bespoke letterpress…
  </scale-tab-panel>
  <scale-tab-header slot="tab">
    <scale-icon-action-random></scale-icon-action-random> Code
  </scale-tab-header>
  <scale-tab-panel slot="panel">
    Asymmetrical tattooed chia, banh mi blog microdosing…
  </scale-tab-panel>
</scale-tab-nav>
`})}),`
`,e.jsx(n.h3,{id:"large-text-only",children:"Large, Text Only"}),`
`,e.jsx(t,{of:m}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-tab-nav size="large">
  <scale-tab-header slot="tab">General</scale-tab-header>
  <scale-tab-panel slot="panel">
    Freegan kinfolk farm-to-table humblebrag cred…
  </scale-tab-panel>
  <scale-tab-header slot="tab">Usage</scale-tab-header>
  <scale-tab-panel slot="panel">
    Bespoke austin pork belly yuccie pop-up. Before they sold out…
  </scale-tab-panel>
  <scale-tab-header slot="tab">Style</scale-tab-header>
  <scale-tab-panel slot="panel">
    Biodiesel chia af hoodie tumeric bespoke letterpress…
  </scale-tab-panel>
  <scale-tab-header slot="tab">Code</scale-tab-header>
  <scale-tab-panel slot="panel">
    Asymmetrical tattooed chia, banh mi blog microdosing…
  </scale-tab-panel>
</scale-tab-nav>
`})}),`
`,e.jsx(f,{en:v,de:x})]})}function G(a={}){const{wrapper:n}={...o(),...a.components};return n?e.jsx(n,{...a,children:e.jsx(l,{...a})}):l(a)}export{G as default};
