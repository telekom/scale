import{j as e,c as o,C as i,e as l}from"./index-BAfdqJo3.js";import{useMDXComponents as s}from"./react-DE_6CdnB.js";import{S as c,a as r,A as d,b as h,c as v,C as b}from"./SidebarNav.stories-G5lJ7wMY.js";import{C as m,E as p}from"./ComponentPage-Dc830ch5.js";import{U as g}from"./Localized-CCRkG25P.js";import"./iframe-62U5nIRB.js";import"./index-8_2S3kac.js";import"./vue-Bqnjz1mc.js";import"./vue.esm-bundler-CJuSetBl.js";import"./index-B-lxVbXh.js";import"./v4-CtRu48qb.js";import"./index-Cjtek40T.js";import"./globals-DM3_8k7A.js";const u=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Sidebar Navigation</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

The sidebar navigation complements the main navigation in an extensive information architecture. It helps users quickly find content within an area of the website.

## General

Using the sidebar navigation is optional. It offers the option of mapping secondary navigation with up to three levels of hierarchy. The sidebar navigation is visible on all pages within an area of the site.

### When to use

Use the sidebar navigation if:

- your secondary navigation contains more than seven menu items or
- the secondary navigation of an area should always be visible.

### When not to use

Don't use the sidebar navigation if:

- the main navigation can easily map all hierarchy levels.

## Elements

![Image Name](assets/3_components/sidebar-navigation/sidebar-navigation-elements.png)

An example of the sidebar navigation for desktop

#### First level of hierarchy (1)

The first level of hierarchy can have a submenu or link. If it's a submenu, hovering over it displays an arrow.

#### Second level of hierarchy (2)

The same applies to the second level of hierarchy: it can also have a submenu or link.

#### Third level of hierarchy (3)

The third level of hierarchy only has links.

#### Current page (4)

A Magenta font designates the current page.

#### Icon (5)

The arrow appears during a mouse over. After clicking on the submenu, it remains visible and changes its orientation to indicate that the submenu is open.

#### Divider (6)

Navigation points from the first and second level of hierarchy are separated by a divider below the navigation points.

## Sidebar navigation on small devices

Small devices don't show the sidebar navigation on the left, but instead above the page content. By default, it is closed.
By tapping on an upstream level of hierarchy, users open a list view with entries from the first level of hierarchy.
Depending on the number of levels, users can navigate through further lists to reach the desired content.
Since there is no mouse over on mobile devices, the arrow of a submenu is always visible.

![Image Name](assets/3_components/sidebar-navigation/Sidebar-navigation-mobile.png)

## Related components

[Brand Header & Navigation](?path=/docs/components-telekom-brand-header-navigation--docs)
[Tab Navigation, ](?path=/docs/components-tab-navigation--docs)
[Accordion ](?path=/docs/components-accordion--docs)
`,f=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Sidebar-Navigation</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

Die Sidebar-Navigation ergänzt die Hauptnavigation bei umfangreichen Informationsarchitekturen. Sie hilft Nutzer\\*innen, Inhalte innerhalb eines Bereichs der Webseite schnell zu finden.

## Allgemein

Der Einsatz der Sidebar-Navigation ist optional. Sie bietet die Möglichkeit, eine Sekundärnavigation mit bis zu drei Hierarchieebenen abzubilden. Die Sidebar-Navigation ist auf allen Seiten des Bereichs sichtbar.

### Verwende die Sidebar-Navigation, wenn

- deine Sekundärnavigation mehr als 7 Menüpunkte enthält und/oder
- die Sekundärnavigation eines Bereichs immer sichtbar sein soll.

### Verwende die Sidebar-Navigation besser nicht, wenn

- die Hauptnavigation leicht alle Hierarchieebenen abbilden kann.

## Elemente

![Image Name](assets/3_components/sidebar-navigation/sidebar-navigation-elements.png)

Beispiel einer Sidebar-Navigation für Desktop-Anwendungen

#### Erste Hierarchieebene (1)

Auf der ersten Hierarchieebene kannst du ein Submenü oder einen Link einsetzen. Bei einem Submenü wird bei Mouseover ein Pfeil eingeblendet.

#### Zweite Hierarchieebene (2)

Dasselbe gilt für die zweite Hierarchieebene: Auch hier kannst du ein Submenü oder einen Link einsetzen.

#### Dritte Hierarchieebene (3)

Die dritte Hierarchieebene beinhaltet nur Links.

#### Aktuelle Seite (4)

Die aktuelle Seite wird durch eine magentafarbene Schrift gekennzeichnet.

#### Icon (5)

Der Pfeil erscheint bei Mouseover. Nach Klick/Tap auf das Submenü bleibt der Pfeil sichtbar und ändert seine Ausrichtung, um anzuzeigen, dass das Submenü geöffnet ist.

#### Divider (6)

Trenne Navigationspunkte der ersten und zweiten Hierarchieebene mit einem Divider unterhalb der jeweiligen Ebene.

## Sidebar-Navigation auf kleinen Geräten

Bei kleinen Geräten befindet sich die Sidebar-Navigation nicht links, sondern oberhalb des Seiteninhalts. Sie ist zunächst geschlossen. Per Tap öffnen die Nutzer*innen die Listenansicht mit den Einträgen der ersten Hierarchieebene.
Je nach Anzahl der Ebenen können sich die Nutzer*innen durch weitere Listen bis zum gewünschten Inhalt navigieren.
Da es auf mobilen Geräten kein Mouseover gibt, bleibt der Pfeil eines Submenüs immer sichtbar.

![Image Name](assets/3_components/sidebar-navigation/Sidebar-navigation-mobile.png)

## Verwandte Komponenten

[Brand Header & Navigation](?path=/docs/components-telekom-brand-header-navigation--docs)
[Tab-Navigation, ](?path=/docs/components-tab-navigation--docs)
[Accordion ](?path=/docs/components-accordion--docs)
`;function t(a){const n={code:"code",h3:"h3",h4:"h4",p:"p",pre:"pre",...s(),...a.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:c}),`
`,e.jsx(m,{title:"Sidebar Navigation",badge:"aa"}),`
`,e.jsx(p,{}),`
`,e.jsx(n.h3,{id:"standard",children:"Standard"}),`
`,e.jsx(i,{of:r}),`
`,e.jsx(l,{of:r}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-sidebar-nav collapsible-label="Explore this topic">
  <scale-sidebar-nav-item>
    <a href="#">Overview</a>
  </scale-sidebar-nav-item>
  <scale-sidebar-nav-collapsible label="Reference" expanded>
    <scale-sidebar-nav-collapsible label="Function A" expanded>
      <scale-sidebar-nav-item current active>
        <a href="#">Endpoint 1</a>
      </scale-sidebar-nav-item>
      <scale-sidebar-nav-item>
        <a href="#">Endpoint 2</a>
      </scale-sidebar-nav-item>
      <scale-sidebar-nav-item>
        <a href="#">Endpoint 3</a>
      </scale-sidebar-nav-item>
    </scale-sidebar-nav-collapsible>
    <scale-sidebar-nav-collapsible label="Function B">
      <scale-sidebar-nav-item>
        <a href="#">Endpoint 4</a>
      </scale-sidebar-nav-item>
      <scale-sidebar-nav-item>
        <a href="#">Endpoint 5</a>
      </scale-sidebar-nav-item>
      <scale-sidebar-nav-item>
        <a href="#">Endpoint 6</a>
      </scale-sidebar-nav-item>
    </scale-sidebar-nav-collapsible>
  </scale-sidebar-nav-collapsible>
  <scale-sidebar-nav-collapsible label="Etcetera">
    <scale-sidebar-nav-item>
      <a href="#">Some foo</a>
    </scale-sidebar-nav-item>
    <scale-sidebar-nav-item>
      <a href="#">More bar</a>
    </scale-sidebar-nav-item>
    <scale-sidebar-nav-item>
      <a href="#">Links baz</a>
    </scale-sidebar-nav-item>
  </scale-sidebar-nav-collapsible>
  <scale-sidebar-nav-item>
    <a href="#">Console</a>
  </scale-sidebar-nav-item>
</scale-sidebar-nav>
`})}),`
`,e.jsx(n.h4,{id:"scoped-css-variables",children:"Scoped CSS variables"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-css",children:`/* sidebar-nav */
:host {
  --max-width: 15rem;
  --spacing-indent: var(--telekom-spacing-composition-space-08);
  --spacing-collapsible: var(--telekom-spacing-composition-space-06);
  --opacity-chevron: 0;
  --left-current-border: 0;

  --color-hover: var(--telekom-color-text-and-icon-primary-hovered);
  --color-active: var(--telekom-color-text-and-icon-primary-pressed);
  --focus-outline: var(--telekom-line-weight-highlight) solid
    var(--telekom-color-functional-focus-standard);
  --color-toggle-button: var(--telekom-color-ui-regular);
  --border-y-toggle-button: 1px solid var(--telekom-color-ui-faint);
  --radius-toggle-button: var(--telekom-radius-small);
}

/* sidebar-nav-collapsible */
:host {
  --opacity-chevron: 1;
  --border-bottom-color: var(--telekom-color-ui-faint);
  --border-left-color-third-nesting: var(--telekom-color-ui-strong);
  --color-active: var(--telekom-color-text-and-icon-primary-pressed);
  --color-hover: var(--telekom-color-text-and-icon-primary-hovered);
  --color-primary: var(--telekom-color-text-and-icon-primary-standard);
  --background-color-before-active: var(--color-primary);
  --font-weight-bold: var(--telekom-typography-font-weight-bold);
  --box-shadow-focus: inset 0 0 0 var(--telekom-line-weight-highlight)
    var(--telekom-color-functional-focus-standard);
}

/* sidebar-nav-item */
:host {
  --border-bottom-color: var(--telekom-color-ui-faint);
  --border-left-color-third-nesting: var(--telekom-color-ui-strong);
  --color-active: var(--telekom-color-text-and-icon-primary-pressed);
  --color-hover: var(--telekom-color-text-and-icon-primary-hovered);
  --color-primary: var(--telekom-color-text-and-icon-primary-standard);
  --background-color-before-active: var(--color-primary);
  --font-bold: var(--telekom-text-style-ui-bold);
  --box-shadow-focus: inset 0 0 0 var(--telekom-line-weight-highlight)
    var(--telekom-color-functional-focus-standard);
}
`})}),`
`,e.jsx(n.p,{children:"For Shadow Parts, please inspect the element's #shadow."}),`
`,e.jsx(n.h3,{id:"active-on-level-1",children:"Active on Level 1"}),`
`,e.jsx(i,{of:d}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-sidebar-nav>
  <scale-sidebar-nav-item>
    <a href="#">Overview</a>
  </scale-sidebar-nav-item>
  <scale-sidebar-nav-item current active>
    <a href="#">Resources</a>
  </scale-sidebar-nav-item>
  <scale-sidebar-nav-item>
    <a href="#">Console</a>
  </scale-sidebar-nav-item>
</scale-sidebar-nav>
`})}),`
`,e.jsx(n.h3,{id:"active-on-level-2",children:"Active on Level 2"}),`
`,e.jsx(i,{of:h}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-sidebar-nav>
  <scale-sidebar-nav-item>
    <a href="#">Overview</a>
  </scale-sidebar-nav-item>
  <scale-sidebar-nav-collapsible label="Reference" expanded>
    <scale-sidebar-nav-item current active>
      <a href="#">Day</a>
    </scale-sidebar-nav-item>
    <scale-sidebar-nav-item>
      <a href="#">Night</a>
    </scale-sidebar-nav-item>
  </scale-sidebar-nav-collapsible>
  <scale-sidebar-nav-item>
    <a href="#">Console</a>
  </scale-sidebar-nav-item>
</scale-sidebar-nav>
`})}),`
`,e.jsx(n.h3,{id:"active-on-level-3",children:"Active on Level 3"}),`
`,e.jsx(i,{of:v}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-sidebar-nav>
  <scale-sidebar-nav-collapsible label="Reference" expanded>
    <scale-sidebar-nav-collapsible label="Function A" expanded>
      <scale-sidebar-nav-item current active>
        <a href="#">Endpoint 1</a>
      </scale-sidebar-nav-item>
      <scale-sidebar-nav-item>
        <a href="#">Endpoint 2</a>
      </scale-sidebar-nav-item>
    </scale-sidebar-nav-collapsible>
  </scale-sidebar-nav-collapsible>
</scale-sidebar-nav>
`})}),`
`,e.jsx(n.h3,{id:"custom-media-query",children:"Custom Media Query"}),`
`,e.jsx(i,{of:b}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-sidebar-nav
  collapsible-label="Menu"
  collapsible-media-query="(max-width: 44em)"
>
  <scale-sidebar-nav-item>
    <a href="#">Overview</a>
  </scale-sidebar-nav-item>
  <!-- ... -->
  <scale-sidebar-nav-item>
    <a href="#">Console</a>
  </scale-sidebar-nav-item>
</scale-sidebar-nav>
`})}),`
`,e.jsx(g,{en:u,de:f})]})}function M(a={}){const{wrapper:n}={...s(),...a.components};return n?e.jsx(n,{...a,children:e.jsx(t,{...a})}):t(a)}export{M as default};
