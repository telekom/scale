import{j as e,c as s,C as o,e as l}from"./index-B8npnx8x.js";import{useMDXComponents as r}from"./react-CbG3jeq7.js";import{S as c,a,M as d,E as m,D as h}from"./TelekomFooter.stories-DY6NuVn9.js";import{C as f,E as p}from"./ComponentPage-DqlQhgp-.js";import{U as g}from"./Localized-CFjzLxmC.js";import"./iframe-DEybu7pF.js";import"./index-8_2S3kac.js";import"./vue-Bqnjz1mc.js";import"./vue.esm-bundler-CJuSetBl.js";import"./index-B-lxVbXh.js";import"./v4-CtRu48qb.js";import"./index-Cjtek40T.js";import"./_plugin-vue_export-helper-DlAUqK2U.js";import"./globals-DnLKExGb.js";const u=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Telekom Footer</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

The footer finishes off all Telekom websites. Users can find important information, global links, and additional functions in the footer.

## General

Scale offers different variations of the footer. Links to the legal notice and data protection information, as well as the acknowledgement of Deutsche Telekom as the content provider, are required for all variations.

## Variant

Depending on the scope and orientation of your product, decide on a variation of the Telekom footer: minimal, standard, or extended.

### Standard

In this variation, the dark background color clearly signifies the end of the page. The standard footer contains the logo and claim. You can use this variation of the footer for pages with low complexity or little relevance for search engine optimization.

![Image Name](assets/3_components/telekom-footer/Footer-standard.png)

### Minimal

The minimal footer is very reduced in its presentation. Just like the standard version, it is suitable for pages with low complexity or little relevance for search engine optimization.

![Image Name](assets/3_components/telekom-footer/Footer-minimal.png)

### Extended

The extended footer is suitable for portals with a comprehensive range of products and services. In addition to the legally binding links, it can also display an introduction into the entire offering of the respective portal.

![Image Name](assets/3_components/telekom-footer/footer-erweitert.png)

## Elements

![Image Name](assets/3_components/telekom-footer/footer-elemente.png)

#### Sitemap (1) (optional)

#### Telekom logo with claim (2)

#### Copyright (3)

#### Links (4)

## The footer on small devices

Mobile devices display the sitemap as an accordion in the extended footer. All other elements are also arranged vertically.

![Image Name](assets/3_components/telekom-footer/Footer-navigation-mobile-en.png)
`,k=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Telekom Footer</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

Der Footer schließt alle Telekom Webseiten ab. Nutzer\\*innen finden im Footer wichtige Informationen, globale Links und Zusatzfunktionen.

## Allgemein

Es gibt verschiedene Varianten des Footers. Links zu Datenschutz und Impressum sowie die Kennzeichnung der Deutschen Telekom als Absender sind für alle Varianten verbindlich.

## Varianten

Entscheide dich je nach Umfang und Ausrichtung deines Produkts für eine Variante des Telekom Footers: Minimal, Standard oder Erweitert.

### Standard

Das Seitenende wird in dieser Variante durch die dunkle Hintergrundfarbe deutlich markiert. Der Standard-Footer enthält Logo und Claim. Bei Seiten mit geringer Komplexität oder wenig Relevanz für Suchmaschinen-Optimierung kannst du diese Variante des Footers einsetzen.

![Image Name](assets/3_components/telekom-footer/Footer-standard.png)

### Minimal

Der Minimal-Footer ist in seiner Darstellung sehr reduziert. Er eignet sich ebenso wie die Standard-Variante für Seiten mit geringer Komplexität oder wenig Relevanz für Suchmaschinen-Optimierung.

![Image Name](assets/3_components/telekom-footer/Footer-minimal.png)

### Erweitert

Der erweiterte Footer eignet sich für Portale mit umfangreichem Angebot, da sich neben den rechtsverbindlichen Links auch ein Einstieg in das gesamte Angebot des jeweiligen Portals abbilden lässt.

![Image Name](assets/3_components/telekom-footer/footer-erweitert.png)

## Elemente

![Image Name](assets/3_components/telekom-footer/footer-elemente.png)

#### Sitemap (1) (optional)

#### Telekom Logo mit Claim (2)

#### Copyright (3)

#### Links (4)

## Der Footer auf kleinen Geräten

Kleine Geräte stellen die Seitennavigation als Accordion dar. Alle anderen Elemente sind ebenfalls vertikal angeordnet.

![Image Name](assets/3_components/telekom-footer/Footer-navigation-mobile-de.png)
`;function i(t){const n={a:"a",blockquote:"blockquote",code:"code",h3:"h3",h4:"h4",p:"p",pre:"pre",...r(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(s,{of:c}),`
`,e.jsx(f,{title:"Telekom Footer",badge:"aa"}),`
`,e.jsx(p,{}),`
`,e.jsx(n.h3,{id:"standard",children:"Standard"}),`
`,e.jsx(o,{of:a}),`
`,e.jsx(l,{of:a}),`
`,e.jsx(n.h4,{id:"scoped-css-variables",children:"Scoped CSS variables"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-css",children:`:host {
  --font-size: var(--telekom-typography-font-size-caption);
  --font-color: var(--telekom-color-text-and-icon-white-standard);

  --font-large: var(--telekom-text-style-ui);
  --background-footer: var(--telekom-color-ui-black);
  --background-footer-minimal: var(--telekom-color-background-canvas);
}
`})}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-telekom-footer>
  <scale-telekom-footer-content>
    <span slot="notice"> © Deutsche Telekom AG </span>
    <ul slot="navigation">
      <li>
        <a href="#"> Imprint </a>
      </li>
      <li>
        <a href="#"> Data privacy </a>
      </li>
      <li>
        <a href="#"> Terms and conditions </a>
      </li>
      <li>
        <a href="#"> Consumer protection </a>
      </li>
      <li>
        <a href="#"> Product information sheet </a>
      </li>
      <li>
        <a href="#"> Youth protection </a>
      </li>
    </ul>
  </scale-telekom-footer-content>
</scale-telekom-footer>
`})}),`
`,e.jsx(n.h3,{id:"minimal",children:"Minimal"}),`
`,e.jsx(o,{of:d}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-telekom-footer type="minimal">
  <!-- … -->
</scale-telekom-footer>
`})}),`
`,e.jsx(n.h3,{id:"extended",children:"Extended"}),`
`,e.jsx(o,{of:m}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-telekom-footer>
  <scale-telekom-footer-content>
    <scale-telekom-footer-extended-navigation slot="extended-navigation">
      <scale-telekom-footer-extended-navigation-column heading="Topic One">
        <ul>
          <li>
            <a href="#">Topic One</a>
          </li>
          <li>
            <a href="#">Topic One</a>
          </li>
          <li>
            <a href="#">Topic One</a>
          </li>
          <li>
            <a href="#">Topic One</a>
          </li>
        </ul>
      </scale-telekom-footer-extended-navigation-column>
      <!-- … -->
    </scale-telekom-footer-extended-navigation>
    <!-- … -->
  </scale-telekom-footer-content>
</scale-telekom-footer>
`})}),`
`,e.jsx(n.h3,{id:"data-api-backward-compatibility",children:"Data API (Backward compatibility)"}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsxs(n.p,{children:["This scale-telekom-footer-data-back-compat component is only meant to make it easier to migrate from a ",e.jsx(n.a,{href:"?path=/docs/deprecated-components-footer--docs",children:"previous version of the Brand Footer"}),". If you do not need to migrate, please avoid it. Learn more about the ",e.jsx(n.a,{href:"https://github.com/telekom/scale/blob/main/packages/storybook-vue/stories/components/telekom-brand-header-navigation/fixtures.js",rel:"nofollow",children:"expected data shape"}),"."]}),`
`]}),`
`,e.jsx(o,{of:h}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-telekom-footer-data-back-compat
  type="minimal"
  copyright="© Deutsche Telekom AG"
></scale-telekom-footer-data-back-compat>

<script>
  const footer = window.document.querySelector(
    'scale-telekom-footer-data-back-compat'
  );
  footer.footerNavigation = [...[]];
<\/script>
`})}),`
`,e.jsx(g,{en:u,de:k})]})}function C(t={}){const{wrapper:n}={...r(),...t.components};return n?e.jsx(n,{...t,children:e.jsx(i,{...t})}):i(t)}export{C as default};
