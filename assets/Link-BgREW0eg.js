import{j as n,c as r,C as t,e as l}from"./index-B8npnx8x.js";import{useMDXComponents as a}from"./react-CbG3jeq7.js";import{S as c,a as s,D as d,W as h,N as m}from"./Link.stories-B3CbvygA.js";import{C as u,E as k}from"./ComponentPage-DqlQhgp-.js";import{U as p}from"./Localized-CFjzLxmC.js";import"./iframe-DEybu7pF.js";import"./index-8_2S3kac.js";import"./vue-Bqnjz1mc.js";import"./vue.esm-bundler-CJuSetBl.js";import"./index-B-lxVbXh.js";import"./v4-CtRu48qb.js";import"./index-Cjtek40T.js";import"./globals-DnLKExGb.js";const g=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Link</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

A link is an interactive piece of text. It typically forwards users to another location or file.

## General

A link provides an additional option for navigation. It can appear alone as an independent element or exist within a larger piece of text, like a sentence or paragraph. Links have a particular color and style. Use links with a clear purpose; too many links can disorient users.

### When to use

Use links to:

- forward users to a different page (within your product/service or from an external site),
- direct users to another section on the same page, or
- make phone numbers or emails interactive.

### When not to use:

Use a button when you want users to perform a specific action.

## Variants

### Text only

A text-only link can appear alone, within a sentence or body of text, or directly following content.

![Image Name](assets/3_components/link/text_only.png)

### Text and icon

Add an icon to label certain categories, e.g., links to external sites, documents, downloads, etc. Make sure to use icons consistently within your product or service.

![Image Name](assets/3_components/link/link_icon.png)

### Link without underline

If the underlining looks distracting within the layout, use the link without it. This may be the case in forms, for example.

![Image Name](assets/3_components/link/link_no_underline.png)

## Link text

- Each link text should be unique to avoid problems with screen readers.
- A link text should be as short as possible – typically one to three words. However, a link needs to be long enough to clearly convey its purpose. In certain cases, you can link a full sentence, but avoid longer links wherever possible.
- A link text should make sense without any additional context. Using "more information" or "click here" can cause problems for people using screen readers.

<!--## Sizes

Choose the size based on the body text you are using.

### Large

20px

![Image Name](assets/3_components/link/link_large.png)

### Small

16px

![Image Name](assets/3_components/link/link_small.png)-->

## Related components

[Button](?path=/docs/components-button--docs)
`,x=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Link</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

Ein Text-Link ist ein interaktives Element, das Nutzer\\*innen per Klick/Tap zu einem bestimmten Ort oder Dokument führt.

## Allgemein

Der Text-Link bietet eine zusätzliche Möglichkeit zur Navigation. Er kann als eigenständiges Element oder innerhalb eines größeren Textabschnitts eingesetzt werden. Durch die Farbe und das Schriftformat hebt sich ein Text-Link vom anderen umgebenden Text ab. Verwende ihn nur, wenn er einen wirklichen Nutzen erfüllt – zu viele Links können verwirren.

### Verwende einen Text-Link, um

- Nutzer\\*innen an einen anderen Ort weiterzuleiten (innerhalb eines Produkts, Dienstes oder auf eine externe Webseite) oder
- zu einem anderen Abschnitt innerhalb einer Seite zu führen und
- Telefonnummern oder E-Mail-Adressen direkt zugänglich zu machen.

### Verwende Text-Links besser nicht, wenn

- Nutzer\\*innen Aktionen ausführen sollen. Nutze in diesem Fall Buttons.

## Varianten

### Link mit Text

Ein reiner Text-Link kann allein, innerhalb eines Satzes oder Textabschnitts sowie im Anschluss eines Texts erscheinen.

![Image Name](assets/3_components/link/text_only.png)

### Link mit Text und Icon

Ein Icon kennzeichnet, ob ein Link zu einer externen Webseite, einem Dokument oder Download führt. Wichtig ist, dass du die Icons immer einheitlich verwendest.

![Image Name](assets/3_components/link/link_icon.png)

### Link ohne Unterstreichung

Wirken die Unterstreichungen im Layout störend, setze den Link ohne Unterstreichung ein. Dies kann zum Beispiel innerhalb von Formularen der Fall sein.

![Image Name](assets/3_components/link/link_no_underline.png)

## Best Practices

- Jeder Text-Link muss einzigartig sein, um Probleme mit Screen Readern zu vermeiden.
- Ein Text-Link sollte so kurz wie möglich sein, jedoch lang genug, um den Zweck klar zu vermitteln. Im Optimalfall besteht ein Link aus ein bis drei Wörtern. In Ausnahmefällen kannst du auch einen ganzen Satz verlinken, wenn es sinnvoll ist.
- Setze einen Text-Link nur ein, wenn er selbsterklärend ist und keine weiteren Informationen benötigt. Text-Links wie „Hier klicken" oder „Mehr Informationen" können für Personen, die auf einen Screen Reader angewiesen sind, problematisch sein.

<!--## Größen

Wähle die Schriftgröße auf Basis der verwendeten Schrift im Fließtext.

### Large

20px

![Image Name](assets/3_components/link/link_large.png)

### Small

16px

![Image Name](assets/3_components/link/link_small.png)-->

## Verwandte Komponenten

[Button](?path=/docs/components-button--docs)
`;function o(i){const e={code:"code",h3:"h3",h4:"h4",p:"p",pre:"pre",...a(),...i.components};return n.jsxs(n.Fragment,{children:[n.jsx(r,{of:c}),`
`,n.jsx(u,{title:"Link",badge:"aa"}),`
`,n.jsx(k,{}),`
`,n.jsx(e.h3,{id:"standard",children:"Standard"}),`
`,n.jsx(t,{of:s}),`
`,n.jsx(l,{of:s}),`
`,n.jsx(e.h4,{id:"scoped-css-variables",children:"Scoped CSS variables"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-css",children:`:host {
  --font-weight: ;
  --spacing-x-icon: var(--telekom-spacing-composition-space-03);
  --line-offset: 0.0625em;

  /* initial */
  --color: var(--telekom-color-text-and-icon-link-standard);
  --color-line-initial: var(--telekom-color-functional-interaction-subtle);
  --line-thickness-initial: var(--telekom-line-weight-standard);
  /* visited */
  --color-visited: var(--telekom-color-text-and-icon-link-visited);
  --color-line-visited: currentColor;
  --line-thickness-visited: var(--line-thickness-initial);
  /* hover */
  --color-hover: var(--telekom-color-text-and-icon-link-hovered);
  --color-line-hover: currentColor;
  --line-thickness-hover: var(--telekom-line-weight-highlight);
  /* focus */
  --color-focus-outline: var(--telekom-color-functional-focus-standard);
  --color-focus: var(--telekom-color-text-and-icon-link-standard);
  --color-line-focus: transparent;
  --line-thickness-focus: 0;
  /* active */
  --color-active: var(--telekom-color-text-and-icon-link-active);
  --color-line-active: currentColor;
  --line-thickness-active: var(--telekom-line-weight-highlight);
  /* disabled */
  --color-disabled: var(--telekom-color-text-and-icon-disabled);
  --color-line-disabled: transparent;
  --line-thickness-disabled: var(--line-thickness-initial);
}
`})}),`
`,n.jsx(e.p,{children:"For Shadow Parts, please inspect the element's #shadow."}),`
`,n.jsx(e.h3,{id:"disabled",children:"Disabled"}),`
`,n.jsx(t,{of:d}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-link disabled href="#top">A link, disabled</scale-link>
`})}),`
`,n.jsx(e.h3,{id:"with-icon",children:"With Icon"}),`
`,n.jsx(t,{of:h}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-link target="_blank" href="#top">
  A link, with an icon
  <scale-icon-navigation-external-link
    size="16"
    accessibility-title="open link in new tab"
    slot="icon"
  ></scale-icon-navigation-external-link>
</scale-link>
`})}),`
`,n.jsx(e.h3,{id:"no-underline",children:"No underline"}),`
`,n.jsx(t,{of:m}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<scale-link omit-underline> A link, without underline </scale-link>
`})}),`
`,n.jsx(p,{en:g,de:x})]})}function S(i={}){const{wrapper:e}={...a(),...i.components};return e?n.jsx(e,{...i,children:n.jsx(o,{...i})}):o(i)}export{S as default};
