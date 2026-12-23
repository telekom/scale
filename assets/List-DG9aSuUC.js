import{j as e,c as o,C as i,e as r}from"./index-B8npnx8x.js";import{useMDXComponents as l}from"./react-CbG3jeq7.js";import{S as c,O as s,U as m,a as d}from"./List.stories-Cc1OIf0B.js";import{C as h,E as p}from"./ComponentPage-DqlQhgp-.js";import{U as g}from"./Localized-CFjzLxmC.js";import"./iframe-DEybu7pF.js";import"./index-8_2S3kac.js";import"./vue-Bqnjz1mc.js";import"./vue.esm-bundler-CJuSetBl.js";import"./index-B-lxVbXh.js";import"./v4-CtRu48qb.js";import"./index-Cjtek40T.js";import"./globals-DnLKExGb.js";const u=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Text List</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

A list arranges related pieces of information in a vertical group. This makes it easier for users to scan the content for relevant information.

## General

You can choose between an ordered, unordered, or definition list.

![Image Name](assets/3_components/text-list/text-list-general.png)

### When to use

Use a list to:

- avoid large bulks of information in paragraphs,
- highlight content that would otherwise be lost in the body text,
- communicate complicated content or processes step by step, or
- provide the definition of terms.

### When not to use

Emotionally charged content is not suitable to present as a list.

## Basic types

### Ordered list

You can convey a specific hierarchy by using an ordered list. The list items follow a series. Indent items to display subordinate information.

![Image Name](assets/3_components/text-list/text-list-detail-ordered.png)

### Unordered list

The items of an unordered list have equal status. The list will not convey a specific order. Nevertheless, you should organize the items in a logical way that users can easily understand (e.g., alphabetically or chronologically). Even if there is no specific order, you can display different levels of hierarchy by indenting.

![Image Name](assets/3_components/text-list/text-list-detail-unordered.png)

## Related components

[Table](?path=/docs/components-table--docs)
`,f=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Text-List</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

Eine Liste gliedert zusammengehörige Inhalte in einer vertikalen Struktur. Sie macht es Nutzer\\*innen einfacher, die für sie relevanten Informationen zu finden.

## Allgemein

Es gibt drei Arten von Listen: sortierte Listen, Aufzählungslisten und Definitionslisten.

![Image Name](assets/3_components/text-list/text-list-general.png)

### Nutze eine Liste, um

- große Mengen von Informationen in langen Absätzen zu vermeiden,
- Inhalte hervorzuheben, die sonst im Fließtext untergehen,
- komplizierte Inhalte oder Prozesse Schritt für Schritt zu kommunizieren und
- Begriffe in kurzen Sätzen zu definieren.

### Nutze Listen besser nicht, wenn

- du emotionale Inhalte darstellen möchtest.

## Die drei Listen im Detail

### Sortierte Liste

Die Liste mit Nummerierung eignet sich vor allem für Schritt-für-Schritt-Anleitungen und aufeinanderfolgende Inhalte. Du kannst Unterpunkte einfügen, die eingerückt unter den Hauptpunkten dargestellt werden.

![Image Name](assets/3_components/text-list/text-list-detail-ordered.png)

### Aufzählungsliste

Die Elemente dieser Liste sind gleichrangig. Die Liste gibt also keine Reihenfolge vor. Dennoch solltest du die Einträge in einer logischen, für Nutzer\\*innen leicht verständlichen Weise organisieren (zum Beispiel alphabetisch oder chronologisch). Auch wenn es keine bestimmte Reihenfolge gibt, kannst du durch Einrücken Hierarchieebenen darstellen.

![Image Name](assets/3_components/text-list/text-list-detail-unordered.png)

## Verwandte Komponenten

[Table](?path=/docs/components-table--docs)
`;function a(t){const n={code:"code",h3:"h3",h4:"h4",p:"p",pre:"pre",...l(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:c}),`
`,e.jsx(h,{title:"List",badge:"aa"}),`
`,e.jsx(p,{}),`
`,e.jsx(n.h3,{id:"ordered",children:"Ordered"}),`
`,e.jsx(i,{of:s}),`
`,e.jsx(r,{of:s}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-list ordered>
  <scale-list-item>Lorem ipsum dolor</scale-list-item>
  <scale-list-item
    >Sit amet
    <scale-list ordered>
      <scale-list-item>Elementum nibh</scale-list-item>
      <scale-list-item
        >Penatibus et magnis
        <scale-list ordered>
          <scale-list-item>Nulla facilisi</scale-list-item>
          <scale-list-item>Aliquam etiam</scale-list-item>
        </scale-list>
      </scale-list-item>
    </scale-list>
  </scale-list-item>
  <scale-list-item>Consetetur sadipscing</scale-list-item>
</scale-list>
`})}),`
`,e.jsx(n.h4,{id:"scoped-css-variables",children:"Scoped CSS variables"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-css",children:`:host {
  --spacing-left: 0;
  --spacing-left-nested: var(--telekom-spacing-composition-space-04);
}

/* scale-list-item */
:host(scale-list-item) {
  --display: block;
  --font-size: var(--telekom-typography-font-size-body);
  --line-height: var(--telekom-typography-line-spacing-standard);
  --spacing-left: calc(0.5ch + var(--telekom-spacing-composition-space-07));
  --spacing-left-nested: calc(
    0.5ch + var(--telekom-spacing-composition-space-06)
  );

  --font-marker-ordered: var(--telekom-text-style-body);
  --font-marker-ordered-nested: var(--telekom-text-style-small-bold);
  --line-height-marker-ordered-nested: var(
    --telekom-typography-line-spacing-standard
  );
  --spacing-top-marker-ordered-nested: calc(
    var(--telekom-spacing-composition-space-06) -
      var(--telekom-spacing-composition-space-05)
  );

  --spacing-right-no-marker: var(--telekom-spacing-composition-space-04);
}
`})}),`
`,e.jsx(n.p,{children:"For Shadow Parts, please inspect the element's #shadow."}),`
`,e.jsx(n.h3,{id:"unordered",children:"Unordered"}),`
`,e.jsx(i,{of:m}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-list>
  <scale-list-item>Lorem ipsum dolor</scale-list-item>
  <scale-list-item
    >Sit amet
    <scale-list>
      <scale-list-item>Elementum nibh</scale-list-item>
      <scale-list-item
        >Penatibus et magnis
        <scale-list>
          <scale-list-item>Nulla facilisi</scale-list-item>
          <scale-list-item>Aliquam etiam</scale-list-item>
        </scale-list>
      </scale-list-item>
    </scale-list>
  </scale-list-item>
  <scale-list-item>Consetetur sadipscing</scale-list-item>
</scale-list>
`})}),`
`,e.jsx(n.h3,{id:"unordered-with-custom-icon",children:"Unordered With Custom Icon"}),`
`,e.jsx(i,{of:d}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-list>
  <scale-list-item marker="false">
    <scale-icon-navigation-right
      size="16"
      decorative
    ></scale-icon-navigation-right>
    Lorem ipsum dolor
  </scale-list-item>
  <scale-list-item marker="false">
    <scale-icon-navigation-right
      size="16"
      decorative
    ></scale-icon-navigation-right>
    Sit amet
  </scale-list-item>
  <scale-list-item marker="false">
    <scale-icon-navigation-right
      size="16"
      decorative
    ></scale-icon-navigation-right>
    Consetetur sadipscing
  </scale-list-item>
</scale-list>
`})}),`
`,e.jsx(g,{en:u,de:f})]})}function C(t={}){const{wrapper:n}={...l(),...t.components};return n?e.jsx(n,{...t,children:e.jsx(a,{...t})}):a(t)}export{C as default};
