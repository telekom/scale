import{j as e,c as l,C as s,e as r}from"./index-B8npnx8x.js";import{useMDXComponents as i}from"./react-CbG3jeq7.js";import{S as c,a as o,D as d,E as p,H as h}from"./Accordion.stories-DzkFvpSp.js";import{C as m,E as u}from"./ComponentPage-DqlQhgp-.js";import{U as g}from"./Localized-CFjzLxmC.js";import"./iframe-DEybu7pF.js";import"./index-8_2S3kac.js";import"./vue-Bqnjz1mc.js";import"./vue.esm-bundler-CJuSetBl.js";import"./index-B-lxVbXh.js";import"./v4-CtRu48qb.js";import"./index-Cjtek40T.js";import"./globals-DnLKExGb.js";const b=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Accordion</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

Accordions help organize and present large amounts of content with an efficient use of space. They allow users to move through content and explore which topics to read.

## General

An accordion holds a list of headlines stacked vertically and offers a general overview of the content. Users can quickly scan all the headlines and decide which content to continue reading.

### When to use

Use an accordion to:

- help users find relevant content more quickly,
- organize a large amount of related content in a small space, or
- show content which users don't necessarily need to read all the way through.

### When not to use

Bear in mind that accordions require a great deal of interaction. Don't use an accordion when:

- users might need to open the majority of the subtopics,
- users might want to print out the entire page, or
- you're only trying to shorten the page.

## Elements

![Image Name](assets/3_components/accordion/Elements.png)

#### Icon (1)

The arrow icon indicates whether the panel is open or closed.

#### Label (2)

Choose a topic title which is as clear and descriptive as possible. Try to keep it short so users can grasp the content quickly.

The title and icon are the control for opening the panel.

#### Text Expanded Area (3)

You can add a simple body text or also insert headlines, split text into paragraphs, and add images or illustrations. Keep it as simple and clear as possible.

## Related components

[Tab Navigation, ](?path=/docs/components-tab-navigation--docs)
[Sidebar Navigation ](?path=/docs/components-sidebar-navigation--docs)
`,f=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Accordion</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

Accordions helfen, größere Inhaltsmengen zu strukturieren und platzsparend darzustellen. Nutzer\\*innen bekommen schnell einen Überblick und können gezielt relevante Inhalte lesen.

## Allgemein

Ein Accordion besteht aus einer Liste von Headlines. Per Klick/Tap öffnen beziehungsweise schließen Nutzer\\*innen den dazugehörigen Inhalt.

### Verwende ein Accordion, um

- Nutzer\\*innen zu helfen, für sie relevante Inhalte schneller zu finden,
- eine größere Menge von zusammengehörigen Inhalten auf kleinem Raum darzustellen oder
- Inhalte zu zeigen, die nicht unbedingt vollständig gelesen werden müssen.

### Verwende Accordions besser nicht, wenn

- Nutzer\\*innen die meisten der Unterthemen öffnen, beziehungsweise
- ganze Seiten ausdrucken müssen oder
- du damit einfach nur versuchst, eine zu umfangreiche Seite zu reduzieren.

  Bitte beachte, dass Accordions für die Nutzer\\*innen ein hohes Maß an Interaktion bedeuten.

## Elemente

![Image Name](assets/3_components/accordion/Elements.png)

#### Icon (1)

Das Pfeilsymbol zeigt an, ob ein Inhalt geöffnet oder geschlossen ist.

#### Label (2)

Wähle einen kurzen und aussagekräftigen Titel, den die Nutzer\\*innen schnell erfassen können. Der Titel und das Icon sind die Steuerelemente zum Öffnen des Inhalts.

#### Ausgeklappter Text Inhalt (3)

Du kannst sowohl einen einfachen Fließtext als auch Überschriften einfügen, Texte in Absätze einteilen und Bilder oder Illustrationen hinzufügen. Der Text sollte so einfach und verständlich wie möglich sein.

## Verwandte Komponenten

[Tab-Navigation, ](?path=/docs/components-tab-navigation--docs)
[Sidebar-Navigation ](?path=/docs/components-sidebar-navigation--docs)
`;function t(a){const n={code:"code",h3:"h3",h4:"h4",p:"p",pre:"pre",...i(),...a.components};return e.jsxs(e.Fragment,{children:[e.jsx(l,{of:c}),`
`,e.jsx(m,{title:"Accordion",badge:"aa"}),`
`,e.jsx(u,{}),`
`,e.jsx(n.h3,{id:"standard",children:"Standard"}),`
`,e.jsx(s,{of:o}),`
`,e.jsx(r,{of:o}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-accordion>
  <scale-collapsible>
    <span slot="heading">Leo integer malesuada nunc vel risus</span>
    <p>
      Freegan kinfolk
      <scale-link href="/">farm-to-table humblebrag cred</scale-link>, hammock
      bespoke small batch pabst. 90's tumblr whatever direct trade, organic
      master cleanse copper mug schlitz palo santo bushwick ethical pop-up
      chambray portland. Sartorial austin iceland street art, pug asymmetrical
      marfa mustache mumblecore. Shoreditch raclette knausgaard, swag enamel pin
      food truck everyday carry 3 wolf moon.
    </p>
  </scale-collapsible>
  <scale-collapsible>
    <span slot="heading">Dolor purus non enim</span>
    <p>
      Bespoke austin pork belly yuccie pop-up.
      <scale-link href="/">Before they sold out</scale-link> YOLO kickstarter
      scenester meggings echo park aesthetic. Thundercats post-ironic wayfarers
      microdosing etsy hashtag seitan photo booth bitters.
    </p>
  </scale-collapsible>
  <scale-collapsible>
    <span slot="heading"
      >Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam</span
    >
    <p>
      Biodiesel chia af hoodie tumeric bespoke letterpress man bun fashion axe
      helvetica brunch godard cray viral prism. Street art tattooed bitters, ugh
      four loko selfies you probably haven't heard of them locavore bushwick.
      Tattooed 90's kinfolk, banh mi umami banjo palo santo cliche. Cray wolf
      godard skateboard celiac taxidermy tacos offal.
    </p>
  </scale-collapsible>
</scale-accordion>
`})}),`
`,e.jsx(n.h4,{id:"scoped-css-variables",children:"Scoped CSS variables"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-css",children:`/* scale-collapsible */
:host {
  --spacing-y: var(--telekom-spacing-composition-space-06);

  /* button */
  --font: var(--telekom-text-style-heading-5);
  --border-width-button: var(--telekom-spacing-composition-space-02);
  --radius-button: var(--telekom-radius-small);
  --spacing-left-button: 0;
  --spacing-left-button-text: var(--telekom-spacing-composition-space-04);
  --color-button-hover: var(--telekom-color-text-and-icon-primary-hovered);
  --color-button-active: var(--telekom-color-text-and-icon-primary-pressed);
  --background-button-hover: none;
  --focus-outline: var(--telekom-line-weight-highlight) solid
    var(--telekom-color-functional-focus-standard);

  /* content */
  --spacing-right-content: var(--telekom-spacing-composition-space-14);
  --spacing-left-content: 34px;
  --spacing-top-content: var(--telekom-spacing-composition-space-06);
  --spacing-bottom-content: var(--telekom-spacing-composition-space-08);
}
`})}),`
`,e.jsx(n.p,{children:"For Shadow Parts, please inspect the element's #shadow."}),`
`,e.jsx(n.h3,{id:"dependent",children:"Dependent"}),`
`,e.jsx(s,{of:d}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-accordion dependent>
  <scale-collapsible>
    <span slot="heading">Leo integer malesuada nunc vel risus</span>
    <p>
      Freegan kinfolk
      <scale-link href="/">farm-to-table humblebrag cred</scale-link>, hammock
      bespoke small batch pabst. 90's tumblr whatever direct trade, organic
      master cleanse copper mug schlitz palo santo bushwick ethical pop-up
      chambray portland. Sartorial austin iceland street art, pug asymmetrical
      marfa mustache mumblecore. Shoreditch raclette knausgaard, swag enamel pin
      food truck everyday carry 3 wolf moon.
    </p>
  </scale-collapsible>
  <scale-collapsible>
    <span slot="heading">Dolor purus non enim</span>
    <p>
      Bespoke austin pork belly yuccie pop-up.
      <scale-link href="/">Before they sold out</scale-link> YOLO kickstarter
      scenester meggings echo park aesthetic. Thundercats post-ironic wayfarers
      microdosing etsy hashtag seitan photo booth bitters.
    </p>
  </scale-collapsible>
  <scale-collapsible>
    <span slot="heading"
      >Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam</span
    >
    <p>
      Biodiesel chia af hoodie tumeric bespoke letterpress man bun fashion axe
      helvetica brunch godard cray viral prism. Street art tattooed bitters, ugh
      four loko selfies you probably haven't heard of them locavore bushwick.
      Tattooed 90's kinfolk, banh mi umami banjo palo santo cliche. Cray wolf
      godard skateboard celiac taxidermy tacos offal.
    </p>
  </scale-collapsible>
</scale-accordion>
`})}),`
`,e.jsx(n.h3,{id:"expanded",children:"Expanded"}),`
`,e.jsx(s,{of:p}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-accordion expanded>
  <scale-collapsible>
    <span slot="heading">Leo integer malesuada nunc vel risus</span>
    <p>
      Freegan kinfolk
      <scale-link href="/">farm-to-table humblebrag cred</scale-link>, hammock
      bespoke small batch pabst. 90's tumblr whatever direct trade, organic
      master cleanse copper mug schlitz palo santo bushwick ethical pop-up
      chambray portland. Sartorial austin iceland street art, pug asymmetrical
      marfa mustache mumblecore. Shoreditch raclette knausgaard, swag enamel pin
      food truck everyday carry 3 wolf moon.
    </p>
  </scale-collapsible>
  <scale-collapsible>
    <span slot="heading">Dolor purus non enim</span>
    <p>
      Bespoke austin pork belly yuccie pop-up.
      <scale-link href="/">Before they sold out</scale-link> YOLO kickstarter
      scenester meggings echo park aesthetic. Thundercats post-ironic wayfarers
      microdosing etsy hashtag seitan photo booth bitters.
    </p>
  </scale-collapsible>
  <scale-collapsible>
    <span slot="heading"
      >Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam</span
    >
    <p>
      Biodiesel chia af hoodie tumeric bespoke letterpress man bun fashion axe
      helvetica brunch godard cray viral prism. Street art tattooed bitters, ugh
      four loko selfies you probably haven't heard of them locavore bushwick.
      Tattooed 90's kinfolk, banh mi umami banjo palo santo cliche. Cray wolf
      godard skateboard celiac taxidermy tacos offal.
    </p>
  </scale-collapsible>
</scale-accordion>
`})}),`
`,e.jsx(n.h3,{id:"heading-level",children:"Heading Level"}),`
`,e.jsxs(n.p,{children:["The default level for the heading (h1, h2, h3…) inside the toggle button is ",e.jsx(n.code,{children:"2"}),". So setting ",e.jsx(n.code,{children:"heading-level"})," in ",e.jsx(n.code,{children:"<scale-accordion>"})," will affect all ",e.jsx(n.code,{children:"<scale-collapsible>"})," children automatically."]}),`
`,e.jsxs(n.p,{children:["Adding ",e.jsx(n.code,{children:'aria-level=""'})," to the heading slot on each item is not needed, but results in better accessibility in case JavaScript fails to load or execute."]}),`
`,e.jsx(s,{of:h}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-accordion heading-level="3">
  <scale-collapsible>
    <span slot="heading" aria-level="3"
      >Leo integer malesuada nunc vel risus</span
    >
    <p>
      Freegan kinfolk
      <scale-link href="/">farm-to-table humblebrag cred</scale-link>, hammock
      bespoke small batch pabst. 90's tumblr whatever direct trade, organic
      master cleanse copper mug schlitz palo santo bushwick ethical pop-up
      chambray portland. Sartorial austin iceland street art, pug asymmetrical
      marfa mustache mumblecore. Shoreditch raclette knausgaard, swag enamel pin
      food truck everyday carry 3 wolf moon.
    </p>
  </scale-collapsible>
  <scale-collapsible>
    <span slot="heading" aria-level="3">Dolor purus non enim</span>
    <p>
      Bespoke austin pork belly yuccie pop-up.
      <scale-link href="/">Before they sold out</scale-link> YOLO kickstarter
      scenester meggings echo park aesthetic. Thundercats post-ironic wayfarers
      microdosing etsy hashtag seitan photo booth bitters.
    </p>
  </scale-collapsible>
  <scale-collapsible>
    <span slot="heading" aria-level="3"
      >Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam</span
    >
    <p>
      Biodiesel chia af hoodie tumeric bespoke letterpress man bun fashion axe
      helvetica brunch godard cray viral prism. Street art tattooed bitters, ugh
      four loko selfies you probably haven't heard of them locavore bushwick.
      Tattooed 90's kinfolk, banh mi umami banjo palo santo cliche. Cray wolf
      godard skateboard celiac taxidermy tacos offal.
    </p>
  </scale-collapsible>
</scale-accordion>
`})}),`
`,e.jsx(g,{en:b,de:f})]})}function B(a={}){const{wrapper:n}={...i(),...a.components};return n?e.jsx(n,{...a,children:e.jsx(t,{...a})}):t(a)}export{B as default};
