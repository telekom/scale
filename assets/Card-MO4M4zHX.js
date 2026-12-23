import{j as e,c as o,C as a,e as d}from"./index-B8npnx8x.js";import{useMDXComponents as r}from"./react-CbG3jeq7.js";import{S as l,a as i,W as c,b as h}from"./Card.stories-e8GwDZnQ.js";import{C as m,E as u}from"./ComponentPage-DqlQhgp-.js";import{U as p}from"./Localized-CFjzLxmC.js";import"./iframe-DEybu7pF.js";import"./index-8_2S3kac.js";import"./vue-Bqnjz1mc.js";import"./vue.esm-bundler-CJuSetBl.js";import"./index-B-lxVbXh.js";import"./v4-CtRu48qb.js";import"./index-Cjtek40T.js";import"./globals-DnLKExGb.js";const g=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Card</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

A card shows a brief summary of a topic. This makes it easier for users to find relevant information and understand it quickly.

## General

Cards can hold any kind of content in a flexibly sized container. One card communicates one message. A card is an independent piece of content that requires no additional context.

![Image Name](assets/3_components/card/cards_general.png)

### When to use

Cards are best suited to:

- to present content in an easily understandable way to encourage users to take a closer look at pages (e.g., shop, social media, etc.) and
- to provide content summaries (for example in dashboards).

### When not to use

Don't use cards:

- soley as an aesthetic element or
- as purely navigational elements.

## Basic types

### Card with an interactive container

A card acts as a preview and point of entry for more detailed information. The entire card is clickable.

![Image Name](assets/3_components/card/card-interactive.png)

### Card with a static container

For different card types (with and without a following page, with and without additional interactive elements, etc.), only use cards in static containers within an entire website. This way, you can handle all the content flexibly.

Example 1.

Even if the card container itself is not interactive, the card can contain interactive elements such as functions or text links to related information.

![Image Name](assets/3_components/card/cards-static-bsp1.png)

Example 2.

The headline should be clickable if the card serves as a preview and point of entry for more detailed information.

![Image Name](assets/3_components/card/cards-static-bsp2.png)

## Layout

### Card Padding

By default, a card has padding to align the typography and visual elements. If you want, you can place images in the bleed.

![Image Name](assets/3_components/card/cards-padding.png)

## Accessibility

### General

So users can immediately recognize a card, the content needs to visually form a compact unit. It is especially important that cards without pictures are immediately recognizable as one topic. A helpful tip: install the free screen reader NVDA. Once you’re familiar with how it works, close your eyes and test for yourself whether the screen reader clearly reads your cards in their entirety.

### Navigating with a keyboard

Functionality must always be accessible via the keyboard. If you offer several additional interactions, make sure to label them concisely and definitively, so users can focus on and operate them with the keyboard in the proper order.

### Screen reader

If an image on the card is purely for design purposes, mark it with an empty alternative text (alt = " "). If the image contains relevant information, use an appropriate alt text. This way, the information is also accessible to blind users with screen readers. You can find information on correct alt texts here:

https://bik-fuer-alle.de/alternativtexte-fuer-grafiken.html

https://www.barrierefreies-webdesign.de/knowhow/textalternative/herausforderung.html

## Best practice

### Decide on one type of card

Decide whether you want to use cards with an interactive or static container in your product or service. Never mix card types, because doing so is confusing for users.

### Be consistent

Always display content of the same type (e.g., blogposts, products, or events) with the same structure. This provides a balanced appearance so users can easily compare content.

### Design your own card

The card component offers the flexibility to design cards according to our principles for different use cases.
`,f=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Card</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

Cards zeigen kurze Zusammenfassungen von Inhalten und Informationen. Dadurch ist es für Nutzer\\*innen einfacher, relevante Informationen zu finden und schnell zu erfassen.

## Allgemein

Mit der Card-Komponente kannst du jede Art von Inhalt darstellen. Eine Card kommuniziert jeweils eine Kernaussage und ist unabhängig von anderen Inhalten.

![Image Name](assets/3_components/card/cards_general.png)

### Verwende eine Card, um

- Inhalte leicht verständlich darzustellen und Nutzer\\*innen dadurch zu animieren, sich Seiten näher anzusehen (zum Beispiel Shop, Social Media, etc.) und
- inhaltliche Zusammenfassungen bereitzustellen (zum Beispiel Dashboards).

### Verwende Cards besser nicht, wenn

- du sie nur als ästhetisches Element oder
- als reines Navigationselement einsetzen möchtest.

## Varianten

### Cards mit interaktivem Container

Eine Card mit interaktivem Container dient als Vorschau und Einstiegspunkt zu ausführlicheren Informationen. Die gesamte Card ist klickbar.

![Image Name](assets/3_components/card/card-interactive.png)

### Cards mit statischem Container

Benötigst du unterschiedliche Card-Typen (mit und ohne Folgeseite, mit und ohne zusätzliche Funktionen), dann setze innerhalb der gesamten Website immer nur Cards mit statischem Container ein. So kannst du flexibel mit allen Inhalten umgehen.

Beispiel 1)

Auch wenn der Card-Container selbst nicht interaktiv ist, kann die Card interaktive Elemente wie Funktionen oder Text-Links zu verwandten Informationen enthalten.

![Image Name](assets/3_components/card/cards-static-bsp1.png)

Beispiel 2)

Dient die Card als Vorschau und Einstiegspunkt zu ausführlicheren Informationen, dann gelangen die Nutzer\\*innen über die Headline dorthin.

![Image Name](assets/3_components/card/cards-static-bsp2.png)

## Layout

### Card-Padding

Standardmäßig hat eine Card ein Padding, an dem du die Typografie und visuellen Elemente ausrichten kannst. Bilder darfst du im Anschnitt platzieren.

![Image Name](assets/3_components/card/cards-padding.png)

## Barrierefreiheit

### Generell

Damit Nutzer\\*innen eine Card sofort als solche erkennen, muss der Inhalt visuell eine kompakte Einheit bilden. Gerade bei Cards ohne Bilder ist es wichtig, dass die Inhalte sofort als zusammengehörig erkennbar sind. Tipp: Installiere den kostenfreien Screen Reader NVDA. Wenn du dich mit der Funktionsweise vertraut gemacht hast, schließe die Augen und teste selbst, ob deine Cards vollständig und verständlich vom Screen Reader ausgegeben werden.

### Bedienbarkeit durch die Tastatur

Funktionen müssen immer auch über die Tastatur nutzbar sein. Bietest du mehrere zusätzliche Funktionen an, achte darauf, dass sie kurz und aussagekräftig beschriftet sind und mit der Tastatur in korrekter Reihenfolge fokussiert und bedient werden können.

### Screen Reader

Dient ein Bild in einer Card rein gestalterischen Zwecken, zeichne es mit einem leeren Alternativtext aus (alt =" "). Ist das Bild Träger einer relevanten Information, formuliere einen entsprechenden Alternativtext. So wird die Information durch Screen Reader auch für blinde Nutzer\\*innen zugänglich. Informationen zu korrekten Alternativtexten findest du hier:

https://bik-fuer-alle.de/alternativtexte-fuer-grafiken.html

https://www.barrierefreies-webdesign.de/knowhow/textalternative/herausforderung.html

## Best Practice

### Entscheide dich für eine Variante

Entscheide, ob du in einem Produkt oder Service interaktive oder statische Cards verwenden möchtest. Vermeide es, beide Varianten zu verwenden, da dies für die Nutzer\\*innen verwirrend sein kann.

### Achte auf Konsistenz

Stelle Inhalte derselben Art (zum Beispiel Blogposts, Produkte oder Veranstaltungen) immer in der gleichen Struktur dar. Das sorgt für ein einheitliches Erscheinungsbild, sodass Nutzer\\*innen Inhalte leicht vergleichen können.

### Gestalte deine eigene Card

Die Card-Komponente bietet die Flexibilität, Cards nach unseren Prinzipien für verschiedene Anwendungsfälle auszugestalten.
`;function s(t){const n={code:"code",h3:"h3",h4:"h4",p:"p",pre:"pre",...r(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:l}),`
`,`
`,e.jsx(m,{title:"Card",badge:"aa"}),`
`,e.jsx(u,{}),`
`,e.jsx(n.h3,{id:"standard",children:"Standard"}),`
`,e.jsx(a,{of:i}),`
`,e.jsx(d,{of:i}),`
`,e.jsx(n.h4,{id:"scoped-css-variables",children:"Scoped CSS variables"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-css",children:`:host {
  --background: var(--telekom-color-background-surface);
  --transition: all var(--telekom-motion-duration-transition)
    var(--telekom-motion-easing-standard);
  --radius: var(--telekom-radius-large);
  --box-shadow: var(--telekom-shadow-raised-standard);
  --box-shadow-hover: var(--telekom-shadow-raised-hover);
  --box-shadow-focus: 0 0 0 var(--telekom-line-weight-highlight)
    var(--telekom-color-functional-focus-standard);
  --box-shadow-active: var(--telekom-shadow-raised-pressed);

  --spacing-body: var(--telekom-spacing-composition-space-08);

  --spacing-body-slotted: 0;
  --spacing-body-slotted-interactive: 0;

  --font-body-slotted: var(--telekom-text-style-body);
}
`})}),`
`,e.jsx(n.p,{children:"For Shadow Parts, please inspect the element's #shadow."}),`
`,e.jsx(n.h3,{id:"with-link",children:"With Link"}),`
`,e.jsx(a,{of:c}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-card
  to="https://example.com"
  to="_blank"
  target="_blank"
  rel="noopener noreferrer"
  label="Example Card"
  >Lorem ipsur dolor sit amet</scale-card
>
`})}),`
`,e.jsx(n.h3,{id:"with-image",children:"With Image"}),`
`,e.jsx(a,{of:h}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<div style="max-width: 200px;">
  <scale-card to="https://example.com" target="_blank">
    <div style="margin: -24px;">
      <img
        style="margin-bottom: -4px; width:100%;"
        src="assets/card-image"
        alt="placeholder"
      />
      <div style="padding: 24px;"> 
        <h4 style="margin: 0px 0 16px 0; font: var(--telekom-text-style-heading-4);">Blogpost Title </h4>
        <span>Lorem ipsur dolor sit amet</span>
      </div>
    </div>
  </scale-card>
</div>
`})}),`
`,e.jsx(p,{en:g,de:f})]})}function B(t={}){const{wrapper:n}={...r(),...t.components};return n?e.jsx(n,{...t,children:e.jsx(s,{...t})}):s(t)}export{B as default};
