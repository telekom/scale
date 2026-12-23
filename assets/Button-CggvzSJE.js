import{j as n,c as r,C as t,e as l}from"./index-BAfdqJo3.js";import{useMDXComponents as i}from"./react-DE_6CdnB.js";import{S as c,a as o,b as d,c as u,G as m,D as h,d as g,e as p,W as b,f as x,I as f,L as k,g as v,E as y,h as w,i as j,j as I,k as B,l as z,m as N,n as S,o as _,p as L}from"./Button.stories-CCsADHpx.js";import{C as D,E as W}from"./ComponentPage-Dc830ch5.js";import{U as A}from"./Localized-CCRkG25P.js";import"./iframe-62U5nIRB.js";import"./index-8_2S3kac.js";import"./vue-Bqnjz1mc.js";import"./vue.esm-bundler-CJuSetBl.js";import"./index-B-lxVbXh.js";import"./v4-CtRu48qb.js";import"./index-Cjtek40T.js";import"./globals-DM3_8k7A.js";const T=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Button</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

Buttons offer the most important interaction options on the user interface. The user clicks to take the corresponding action.

## General

We provide two button types to support a clear visual hierarchy. Using icons creates an additional point of emphasis. Select the button type and variant based on the context.

![Image Name](assets/3_components/button/button.png)

### When to use

Use a button if users can perform an action or navigate to an important page (e.g., a landing page). Each viewport should contain no more than one primary button to communicate the most important action and provide orientation. For less important actions, use a secondary button.

### When not to use

We usually don't use buttons as navigation elements. For leading the user to a new page, use a text link instead.

## Basic types

The primary and secondary buttons are our basic types.

### Primary

The primary button is a core element for brand recognition. We recommend using it only for the main call to action on a page to strengthen the visual hierarchy of the content and functionality (except in the app header or a modal dialog).

![Image Name](assets/3_components/button/Button_Primary.png)

### Secondary

The secondary button has less emphasis than the main call to action. Use it for all other actions a user might want to perform. With its outline and transparent background, it is suitable for colorful backgrounds.

![Image Name](assets/3_components/button/Button_Secondary.png)

### Secondary White

![Image Name](assets/3_components/button/button-secondary-white.png)

### Ghost Button

![Image Name](assets/3_components/button/button-ghost.png)

## Variants

### Text only

In most cases, buttons with text provide the best guidance.

![Image Name](assets/3_components/button/Button_Textonly.png)

### Text & icon

Add an icon to clarify and highlight the button's action.

![Image Name](assets/3_components/button/Button_Icon-Text.png)

### Icon only

In certain cases, you can also use an icon without text, for example when space is limited and an icon unmistakably communicates the button's action. If you use an icon only button, always provide a text label for screen readers.

![Image Name](assets/3_components/button/Button_Icon-only.png)

## Button sizes

We typically use the large button to ensure a good visual balance between the content and button. In special cases, you might not have enough space, so we also offer a smaller variant.

![Image Name](assets/3_components/button/button-sizes.png)

## Disabled state

When disabled, the interactive function of the button is removed. Use this state if an interaction is not allowed due to permissions or dependencies.

![Image Name](assets/3_components/button/button-disabled.png)

> The disabled state is exempt from the WCAG contrast minimum for text colors. You can find more information in the [WCAG guidelines](https://www.w3.org/TR/WCAG21/#contrast-minimum).

## Elements

#### Button label

The button label communicates a clear request. It explicitly describes the action a user takes when clicking. The button label contains at most three words. To provide a clear context, use a verb plus noun. To increase the motivation to subscribe or register, and similar cases, we add the word “now”. You can find more information in the guideline <a href="https://www.brand-design.telekom.com/en/articles/button-texts-and-text-links/" target="_blank">Button Texts and Text Links</a> in Brand & Design.

![Image Name](assets/3_components/button/Button_Label.png)

#### Icon

To learn more about the usage and construction of our interface icons, read our guideline <a href="https://www.brand-design.telekom.com/en/articles/i/icons-for-user-interfaces/" target="_blank">Icons for User Interfaces</a> in Brand & Design.

![Image Name](assets/3_components/button/Button_Icons.png)

## Best practice

### Button groups

If buttons are directly related to each other, align them as a group. Use only one primary button for each button group.
In processes and modal dialogs, buttons are aligned to the right to indicate progress. The button farthest to the right is the primary button; the secondary button is placed on the left. In forms, we align buttons to the left side of the form content. The primary button is placed on the left and the secondary button on the right.

![Image Name](assets/3_components/button/button-best-practice.png)

### Icon & text label

Icons make it easier to grasp information when positioned in the right place. Following the direction of reading, we place icons to the left of the text label. However, there is one exception: a Next button with an arrow. In this case, we place the icon on the right side to help people process the information intuitively.

![Image Name](assets/3_components/button/button-best-practice2.png)

## Related components

[Link, ](?path=/docs/components-link--docs)
[Icon](?path=/docs/components-icon--docs)
`,G=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Button</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

Der Button ist das wichtigste Interaktionselement eines User Interfaces. Per Klick/Tap lösen Nutzer\\*innen die dazugehörige Aktion aus.

## Allgemein

Es gibt zwei Basistypen und drei Varianten, um eine klare visuelle Hierarchie herzustellen. Mit der Verwendung eines passenden Icons kannst du die Funktion eines Buttons zusätzlich verdeutlichen. Wähle Button-Typ und -Variante passend für den jeweiligen Kontext aus.

![Image Name](assets/3_components/button/button.png)

### Verwende einen Button, wenn

- Nutzer\\*innen eine Aktion ausführen sollen oder
- damit eine wichtige Seite öffnen können (z. B. eine Landingpage).

Bitte beachte: Der sichtbare Bereich sollte maximal einen Primär-Button enthalten, um die wichtigste Aktion hervorzuheben und die Orientierung zu erleichtern. Nutze für untergeordnete Aktionen einen Sekundär-Button.

### Verwende besser keine Buttons, wenn

- Nutzer\\*innen auf eine neue Seite geführt werden sollen, ohne diese besonders hervorzuheben (hier eignet sich ein Text-Link).

## Basistypen

Der Primär- und der Sekundär-Button sind unsere Basistypen.

### Primär-Button

Der Primär-Button ist ein zentrales Markenelement und dient der Wiedererkennung. Verwende ihn nur für die wichtigsten Aktionen – so verstärkst du die visuelle Hierarchie von Inhalt und Funktionen.

![Image Name](assets/3_components/button/Button_Primary.png)

### Sekundär-Button

Der Sekundär-Button ist weniger auffällig. Nutze ihn für alle weiteren Aktionen auf einer Seite. Durch die Gestaltung mit Outline und transparenter Grundfläche eignet er sich auch gut für die Verwendung auf farbigem Hintergrund.

![Image Name](assets/3_components/button/Button_Secondary.png)

### Sekundär-Button Weiß

![Image Name](assets/3_components/button/button-secondary-white.png)

### Ghost Button

![Image Name](assets/3_components/button/button-ghost.png)

## Varianten

### Button mit Text

Für die meisten Anwendungsfälle ist der Text-Button sehr gut geeignet.

![Image Name](assets/3_components/button/Button_Textonly.png)

### Button mit Text und Icon

Füge ein passendes Icon hinzu, um eine Aktion zu verdeutlichen und hervorzuheben.

![Image Name](assets/3_components/button/Button_Icon-Text.png)

### Button mit Icon

In manchen Fällen kannst du auch ein Icon ohne Text verwenden. Das ist zum Beispiel möglich, wenn der Platz begrenzt ist und das Icon die Aktion unmissverständlich kommuniziert. Bitte beachte, dass Icon-Only-Buttons ein Label benötigen, um Screen Reader zu unterstützen.

![Image Name](assets/3_components/button/Button_Icon-only.png)

## Größen

Nutze den großen Button, um eine gute visuelle Balance zwischen Inhalt und Button zu erreichen. Wenn nur wenig Platz zur Verfügung steht, kannst du die kleinere Variante verwenden.

![Image Name](assets/3_components/button/button-sizes.png)

## Deaktivierter Zustand

Im deaktivierten Zustand ist die interaktive Funktion des Buttons ausgeschaltet. Verwende diesen Zustand, wenn eine Interaktion aufgrund von Berechtigungen oder Abhängigkeiten nicht erfolgen kann.

![Image Name](assets/3_components/button/button-disabled.png)

> Der deaktivierte Zustand (Disabled State) ist vom Kontrastminimum der WCAG für Textfarben ausgenommen. Weitere Informationen hierzu findest du in den [Richtlinien der WCAG](https://www.w3.org/TR/WCAG21/#contrast-minimum).

## Elemente

#### Label

Das Label eines Buttons enthält eine klare Handlungsaufforderung. Es beschreibt einfach und präzise die Aktion, die Nutzer\\*innen mit diesem Button ausführen können. Im besten Fall besteht das Label aus maximal drei Wörtern. Für einen klaren Kontext verwende ein Verb mit Substantiv. Der Zusatz „Jetzt” wirkt auffordernd und kann die Motivation der Nutzer\\*innen steigern, zum Beispiel bei einer Anmeldung oder Registrierung. Weitere Informationen findest du in dem Artikel <a href="https://www.brand-design.telekom.com/en/articles/button-texts-and-text-links/" target="_blank">Button Texts and Text Links</a> in Brand & Design.

![Image Name](assets/3_components/button/Button_Label.png)

#### Icons

Lese die Richtlinie <a href="https://www.brand-design.telekom.com/en/articles/i/icons-for-user-interfaces/" target="_blank">Icons for User Interfaces</a> in Brand & Design um mehr über die Verwendung und Gestaltung von Icons zu erfahren.

![Image Name](assets/3_components/button/Button_Icons.png)

## Best Practice

### Buttons gruppieren

Stehen Buttons in direkter Beziehung zueinander, dann ordne sie als Gruppe an. Wichtig ist, dass du pro Gruppe nur einen Primär-Button verwendest.

In Prozessen und modalen Dialogen sind Buttons rechtsbündig angeordnet, um den Fortschritt anzuzeigen. Platziere den Primär-Button rechts und den Sekundär-Button links. Bei Formularen sind Buttons linksbündig am Inhalt ausgerichtet. Hier setzt du den Primär-Button links und den Sekundär-Button rechts.

![Image Name](assets/3_components/button/button-best-practice.png)

### Anordnung von Icon und Label

Icons erleichtern das Erfassen von Informationen, wenn sie an der richtigen Stelle positioniert sind. Der Leserichtung folgend setzen wir Icons demnach links neben dem Label ein. Es gibt eine Ausnahme: Der Weiter-Button mit einem Pfeil. In diesem Fall positionierst du das Icon rechts, um das intuitive Erfassen der Information zu erleichtern.

![Image Name](assets/3_components/button/button-best-practice2.png)

## Verwandte Komponenten

[Link, ](?path=/docs/components-link--docs)
[Icon](?path=/docs/components-icon--docs)
`;function s(a){const e={code:"code",h3:"h3",h4:"h4",p:"p",pre:"pre",...i(),...a.components};return n.jsxs(n.Fragment,{children:[n.jsx(r,{of:c}),`
`,n.jsx(D,{title:"Button",badge:"aa"}),`
`,n.jsx(W,{}),`
`,n.jsx(e.h3,{id:"standard",children:"Standard"}),`
`,n.jsx(t,{of:o}),`
`,n.jsx(l,{of:o}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-button>Label</scale-button>
`})}),`
`,n.jsx(e.h4,{id:"scoped-css-variables",children:"Scoped CSS variables"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-css",children:`:host {
  --width: auto;
  --spacing-x-right: var(--telekom-spacing-composition-space-07);
  --spacing-x-left: var(--telekom-spacing-composition-space-07);
  --spacing-x-icon-only: var(--telekom-spacing-composition-space-05);
  --min-height: var(--telekom-spacing-composition-space-13);
  --min-width: var(--telekom-spacing-composition-space-13);
  --radius: var(--telekom-radius-standard);
  --transition: all var(--telekom-motion-duration-transition)
    var(--telekom-motion-easing-standard);
  --color-focus: var(--telekom-color-functional-focus-standard);
  --font-weight: var(--telekom-typography-font-weight-bold);
  --font-size: var(--telekom-typography-font-size-body);
  --line-height: var(--telekom-typography-line-spacing-tight);
  --spacing-icon-x: var(--telekom-spacing-composition-space-04);
  --vertical-align: middle;

  /* size: small */
  --font-size-small: var(--telekom-typography-font-size-caption);
  --line-height-small: 1.125rem;
  --min-height-small: var(--telekom-spacing-composition-space-10);
  --spacing-x-right-small: var(--telekom-spacing-composition-space-06);
  --spacing-x-left-small: var(--telekom-spacing-composition-space-06);
  --spacing-x-icon-only-small: var(--telekom-spacing-composition-space-00);
  --spacing-icon-x-small: var(--telekom-spacing-composition-space-03);

  /* variant: primary */
  --radius-primary: var(--radius);
  --background-primary: var(--telekom-color-primary-standard);
  --background-primary-hover: var(--telekom-color-primary-hovered);
  --background-primary-active: var(--telekom-color-primary-pressed);
  --background-primary-disabled: var(--telekom-color-ui-disabled);
  --color-primary: var(--telekom-color-text-and-icon-white-standard);
  --color-primary-disabled: var(--telekom-color-text-and-icon-disabled);

  /* variant: secondary */
  --radius-secondary: var(--radius);
  --border-width-secondary: var(--telekom-spacing-composition-space-01);
  --background-secondary: transparent;
  --color-secondary: var(--telekom-color-text-and-icon-standard);
  --color-secondary-hover: var(--telekom-color-text-and-icon-standard);
  --color-secondary-active: var(--telekom-color-text-and-icon-standard);
  --color-secondary-disabled: var(--telekom-color-text-and-icon-disabled);
  --background-secondary: var(--telekom-color-ui-state-fill-standard);
  --background-secondary-hover: var(--telekom-color-ui-state-fill-hovered);
  --background-secondary-active: var(--telekom-color-ui-state-fill-pressed);
  --background-secondary-disabled: none;
  --border-secondary: var(--telekom-color-ui-border-standard);
  --border-secondary-hover: var(--telekom-color-ui-border-hovered);
  --border-secondary-active: var(--telekom-color-ui-border-pressed);
  --border-secondary-focus: var(--telekom-color-functional-focus-standard);

  /* variant: secondary white */
  --border-secondary-white: var(--telekom-color-ui-white);
  --color-secondary-white: var(--telekom-color-ui-white);
  --background-secondary-white-hover: var(
    --telekom-color-ui-state-fill-hovered-inverted
  );
  --background-secondary-white-active: var(
    --telekom-color-ui-state-fill-pressed-inverted
  );
  --secondary-white-opacity: 0.5;

  /* variant: ghost */
  --radius-ghost: var(--radius);
  --border-width-ghost: var(--telekom-spacing-composition-space-01);
  --spacing-x-ghost: var(--telekom-spacing-composition-space-04);
  --color-ghost: var(--telekom-color-text-and-icon-primary-standard);
  --color-ghost-hover: var(--telekom-color-text-and-icon-primary-hovered);
  --color-ghost-active: var(--telekom-color-text-and-icon-primary-pressed);
  --color-ghost-disabled: var(--telekom-color-text-and-icon-disabled);
  --background-ghost-hover: var(--telekom-color-ui-state-fill-hovered);
  --background-ghost-active: var(--telekom-color-ui-state-fill-pressed);
}
`})}),`
`,n.jsx(e.p,{children:"For Shadow Parts, please inspect the element's #shadow."}),`
`,n.jsx(e.h3,{id:"secondary",children:"Secondary"}),`
`,n.jsx(t,{of:d}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-button variant="secondary">Label</scale-button>
`})}),`
`,n.jsx(e.h3,{id:"secondary-white",children:"Secondary White"}),`
`,n.jsx(t,{of:u}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-button variant="secondary-white">Label</scale-button>
`})}),`
`,n.jsx(e.h3,{id:"ghost-standard",children:"Ghost Standard"}),`
`,n.jsx(t,{of:m}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-button variant="ghost">Label</scale-button>
`})}),`
`,n.jsx(e.h3,{id:"disabled",children:"Disabled"}),`
`,n.jsx(t,{of:h}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-button disabled>Label</scale-button>
`})}),`
`,n.jsx(e.h3,{id:"secondary-disabled",children:"Secondary Disabled"}),`
`,n.jsx(t,{of:g}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-button variant="secondary" disabled>Label</scale-button>
`})}),`
`,n.jsx(e.h3,{id:"ghost-disabled",children:"Ghost Disabled"}),`
`,n.jsx(t,{of:p}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-button variant="ghost" disabled>Label</scale-button>
`})}),`
`,n.jsx(e.h3,{id:"with-icon-before",children:"With Icon Before"}),`
`,n.jsx(t,{of:b}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-button>
  <scale-icon-content-heart></scale-icon-content-heart> Label
</scale-button>
`})}),`
`,n.jsx(e.h3,{id:"with-icon-after",children:"With Icon After"}),`
`,n.jsx(t,{of:x}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-button icon-position="after">
  Label <scale-icon-navigation-right></scale-icon-navigation-right>
</scale-button>
`})}),`
`,n.jsx(e.h3,{id:"icon-only",children:"Icon Only"}),`
`,n.jsx(t,{of:f}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-button icon-only>
  <scale-icon-content-heart accessibility-title="like" />
</scale-button>
`})}),`
`,n.jsx(e.h3,{id:"link",children:"Link"}),`
`,n.jsx(t,{of:k}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-button href="https://example.com" target="_blank">Label</scale-button>
`})}),`
`,n.jsx(e.h3,{id:"link-download",children:"Link Download"}),`
`,n.jsx(t,{of:v}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-button href="assets/welcome.png" download="welcome.png"
  >Download</scale-button
>
`})}),`
`,n.jsx(e.h3,{id:"external-link",children:"External Link"}),`
`,n.jsxs(e.p,{children:[`If the button with a link is used to point the user to an external address, then the user should be informed of this.
We recommend using an icon (visually) and an additional caption for screen readers.
If the icon is an `,n.jsx(e.code,{children:"img"})," element, its ",n.jsx(e.code,{children:"alt"})," attribute should be empty."]}),`
`,n.jsx(t,{of:y}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-button href="https://example.com" target="_blank">
  External link, opens in new tab
  <scale-icon-navigation-external-link
    accesibility-title="External link, opens in new tab"
  ></scale-icon-navigation-external-link>
</scale-button>
`})}),`
`,n.jsx(e.h3,{id:"small-standard",children:"Small Standard"}),`
`,n.jsx(t,{of:w}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-button size="small">Label</scale-button>
`})}),`
`,n.jsx(e.h3,{id:"small-secondary",children:"Small Secondary"}),`
`,n.jsx(t,{of:j}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-button size="small" variant="secondary">Label</scale-button>
`})}),`
`,n.jsx(e.h3,{id:"small-disabled",children:"Small Disabled"}),`
`,n.jsx(t,{of:I}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-button size="small" disabled>Label</scale-button>
`})}),`
`,n.jsx(e.h3,{id:"small-secondary-disabled",children:"Small Secondary Disabled"}),`
`,n.jsx(t,{of:B}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-button size="small" variant="secondary" disabled>Label</scale-button>
`})}),`
`,n.jsx(e.h3,{id:"small-with-icon-before",children:"Small With Icon Before"}),`
`,n.jsx(t,{of:z}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-button size="small">
  <scale-icon-action-search></scale-icon-action-search> Label
</scale-button>
`})}),`
`,n.jsx(e.h3,{id:"small-with-icon-after",children:"Small With Icon After"}),`
`,n.jsx(t,{of:N}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-button size="small">
  Label <scale-icon-navigation-right></scale-icon-navigation-right>
</scale-button>
`})}),`
`,n.jsx(e.h3,{id:"small-icon-only",children:"Small Icon Only"}),`
`,n.jsx(t,{of:S}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-button size="small">
  <scale-icon-navigation-external-link
    accessibility-title="External link, opens in new tab"
  ></scale-icon-navigation-external-link>
</scale-button>
`})}),`
`,n.jsx(e.h3,{id:"small-link",children:"Small Link"}),`
`,n.jsx(t,{of:_}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-button size="small" href="https://example.com" target="_blank">
  Label
</scale-button>
`})}),`
`,n.jsx(e.h3,{id:"small-link-download",children:"Small Link Download"}),`
`,n.jsx(t,{of:L}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-button size="small" icon-only>
  <scale-icon-action-add accessibility-title="add"></scale-icon-action-add>
</scale-button>
`})}),`
`,n.jsx(A,{en:T,de:G})]})}function Y(a={}){const{wrapper:e}={...i(),...a.components};return e?n.jsx(e,{...a,children:n.jsx(s,{...a})}):s(a)}export{Y as default};
