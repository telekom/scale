import{j as e,c as d,C as a,e as s}from"./index-B8npnx8x.js";import{useMDXComponents as o}from"./react-CbG3jeq7.js";import{S as l,a as t,C as h,b as c,c as g,d as m,e as p,f as u,g as v}from"./BrandHeader.stories-DvRqGBMn.js";import{C as b,E as f}from"./ComponentPage-DqlQhgp-.js";import{U as w}from"./Localized-CFjzLxmC.js";import"./iframe-DEybu7pF.js";import"./index-8_2S3kac.js";import"./vue-Bqnjz1mc.js";import"./vue.esm-bundler-CJuSetBl.js";import"./index-B-lxVbXh.js";import"./v4-CtRu48qb.js";import"./index-Cjtek40T.js";import"./fixtures-DiOyURh4.js";import"./globals-DnLKExGb.js";const k=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Brand Header & Navigation</h1>
    <img src="assets/deprecated.png" alt="Deprecated" />
</div>

<div class="Notification">
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><g fill="currentColor"><g><path fill-rule="evenodd" d="M12 1c6.1 0 11 4.9 11 11s-4.9 11-11 11S1 18.1 1 12 5.9 1 12 1zm0 1.5c-5.25 0-9.5 4.25-9.5 9.5s4.25 9.5 9.5 9.5 9.5-4.25 9.5-9.5-4.25-9.5-9.5-9.5zm1 8V17h-2v-6.5h2zm-1-4A1.25 1.25 0 1112 9a1.25 1.25 0 010-2.5z"></path></g></g></svg>
  <span>The Brand Header is available in a new version: <a href="?path=/docs/components-telekom-brand-header-navigation--docs">Telekom Brand Header & Navigation</a></span>
</div>

The brand header identifies our brand and the purpose of a website in seconds. It makes Telekom websites instantly recognizable and ensures a consistent experience for all our products and services.

## General

The brand header is made up of the brand bar and the navigation bar. It is the core component for carrying our customers into the world of Deutsche Telekom. The brand bar with Magenta background clearly identifies our brand. The navigation bar provides the most important navigation elements and core functions for the website.

## Brand bar

The brand bar contains our logo and slogan, metalinks, and other functions. When scrolling down the page on desktops, the brand bar reduces in size, leaving room for navigation and content. The logo changes position and appears in the navigation bar. The entire header remains fixed at the top of the screen. When scrolling back up, the initial state is restored. Minimizing the brand header is a typical feature and works the same way on all devices.

![Image Name](assets/3_components/brand-header/EN_brandheader_brandbar.png)

#### Telekom logo (1)

The logo and Magenta background are required for any Telekom webpage and cannot be changed. The logo should always link to the homepage or the entry point of the current process.

#### Personal/business switch (2)

If the website for your product includes personal and business sections, use this element to link to the respective start pages. An underline marks the current page as active.

#### Brand links (3)

Place other global links to Telekom destinations outside the current website here.

#### Language switch (4)

> Available soon

With the language switch, users can select the desired language for the website. We offer two variants: simple text links or a dropdown.

## Language switch variants

### Plain text links

If there is enough space and only a few language versions, you can place the language options as side-by-side text links. The current language selection is not displayed.

![Image Name](assets/3_components/brand-header/EN-brandheader_language01.png)

### Dropdown

Use a dropdown with country code for more than four languages or if there is not enough space.

![Image Name](assets/3_components/brand-header/EN-brandheader_language02.png)

### Portal name

> Available soon

If you do not offer personal and business sections, you can display the portal name instead. This provides orientation for the user.

![Image Name](assets/3_components/brand-header/EN_brandheader_portalname.png)

## Navigation bar

The navigation bar is the central guiding element and point of orientation for our websites. On the left side, it includes the most important navigation items, from left to right. Product-specific core functions are on the right side. Each element in the navigation bar is a direct link to a new page or opens a dropdown.

![Image Name](assets/3_components/brand-header/EN_brandheader_navbar.png)

#### Primary navigation (1)

The primary navigation contains all items from the first navigation level.

#### Meta navigation (2)

The meta navigation contains the core or global functions for the website, e.g., search, shopping cart, or login. The login is always on the right side.

## Navigation types

Decide on one navigation type which fits the complexity of the information architecture.

### One page

The navigation items give the site structure and serve as jump labels.

![Image Name](assets/3_components/brand-header/EN-brandheader_nav1_onepage.png)

### Websites without a submenu

For websites with only one level of hierarchy, the user clicks on a menu item to navigate directly to the content.

![Image Name](assets/3_components/brand-header/EN-brandheader_nav2_nosubmenu.png)

### Dropdown

> Available soon

The dropdown navigation can accommodate several levels of navigation and different depths within a navigation tree. As a general rule, the less levels the better.

![Image Name](assets/3_components/brand-header/EN_brandheader_navi3_dropdown.png)

### Mega menu

The mega menu is suitable for a flat information architecture. It offers a good overview within a category, but the depth is limited to three levels.

![Image Name](assets/3_components/brand-header/EN_brandheader_nav4_megamenu.png)

## Mobile navigation

To give the content more space, the navigation automatically minimizes after the user opens the website.

![Image Name](assets/3_components/brand-header/EN_brandheader_nav_mobile.png)

#### Initial navigation (1)

The initial state only displays the brand bar with logo and slogan.

#### Navigation minimized (2)

The core functions are still displayed at the top level. The main navigation, the personal/business switch, and the Telekom links are combined under the menu icon.

#### Navigation open (3)

By clicking the menu icon, the user opens a list view with all items from the first level of hierarchy. The personal and business section tabs are in the first position, followed by a list with the navigation points for the first level of hierarchy. The language selection is at the bottom of the list.
Websites without subpages (only one page) do not have navigation. On these pages, the user navigates by scrolling.

#### Navigation level 3 (4)

Depending on how many levels of hierarchy there are, the user navigates through further lists to the desired content.

## Related components

[Breadcrumb, ](?path=/docs/components-breadcrumb--docs)
[Sidebar Navigation, ](?path=/docs/components-sidebar-navigation--docs)
[Tab Navigation, ](?path=/docs/components-tab-navigation--docs)
[Accordion](?path=/docs/components-accordion--docs)
`,x=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Brand Header & Navigation</h1>
    <img src="assets/deprecated.png" alt="Deprecated" />
</div>

<div class="Notification">
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><g fill="currentColor"><g><path fill-rule="evenodd" d="M12 1c6.1 0 11 4.9 11 11s-4.9 11-11 11S1 18.1 1 12 5.9 1 12 1zm0 1.5c-5.25 0-9.5 4.25-9.5 9.5s4.25 9.5 9.5 9.5 9.5-4.25 9.5-9.5-4.25-9.5-9.5-9.5zm1 8V17h-2v-6.5h2zm-1-4A1.25 1.25 0 1112 9a1.25 1.25 0 010-2.5z"></path></g></g></svg>
  <span>Der Brand Header ist in einer neuen Version verfügbar: <a href="?path=/docs/components-telekom-brand-header-navigation--docs">Telekom Brand Header & Navigation</a></span>
</div>

Der Brand-Header vermittelt Absender und Angebot einer Webseite auf einen Blick. Er macht Telekom Webseiten für Nutzer\\*innen wiedererkennbar und bietet ein einheitliches Erlebnis für alle unsere Produkte und Services.

## Allgemein

Der Brand-Header setzt sich aus der Brand-Bar und der Navigation-Bar zusammen. Er ist die zentrale Komponente für den Einstieg in die Markenwelt der Deutschen Telekom. Die Brand-Bar in der Unternehmensfarbe Magenta kennzeichnet unsere Marke eindeutig. In der Navigation-Bar finden die Nutzer\\*innen die wichtigsten Navigationselemente und Kernfunktionen der Webseite.

## Brand-Bar

Neben Logo und Claim enthält die Brand-Bar weitere Telekom Links und Funktionen. Beim Scrollen der Seite auf Desktop-Geräten verkleinert sich die Brand-Bar und gibt Raum für Navigation und Inhalt. Das Logo wechselt die Position und erscheint dann in der Navigation-Bar. Der gesamte Header bleibt am oberen Bildschirmrand fixiert. Scrollen die Nutzer\\*innen zurück, wird der Ausgangszustand wieder hergestellt. Die Minimierung der Brand-Bar ist ein typisches Kennzeichen für den Brand-Header und funktioniert auf allen Geräten gleich.

![Image Name](assets/3_components/brand-header/DE_brandheader_brandbar.png)

#### Telekom Logo und Claim (1)

Das Logo, der Claim und der magentafarbene Hintergrund sind für jede Seite der Telekom verbindlich und können nicht verändert werden. Das Logo ist immer mit der Homepage oder dem Einstiegspunkt des aktuellen Prozesses verlinkt.

#### Element für die Bereiche Privat- und Geschäftskund\\*innen (2)

Verwende dieses Element, wenn die Webseite Bereiche für Privat- und Geschäftskund\\*innen enthält. Damit werden die Nutzer\\*innen auf die jeweilige Startseite weitergeleitet. Ein Unterstrich kennzeichnet den gewählten Bereich als aktiv.

#### Telekom Links (3)

Hier kannst du weitere globale Links zu Telekom Inhalten ausserhalb der Webseite platzieren.

#### Sprachenwechsel-Element (4)

Mit dem Sprachenwechsel-Element wählen Nutzer\\*innen die gewünschte Sprache für die Webseite aus. Es gibt zwei Varianten: Du kannst dafür einfache Text-Links oder eine Dropdown-Navigation verwenden.

## Varianten für das Sprachenwechsel-Element

> Diese Funktion ist bald verfügbar.

### Text-Link

Wenn nur wenige Sprachen angeboten werden und ausreichend Platz vorhanden ist, kannst du den Wechsel von Sprachen in Form von einfachen Text-Links darstellen. Die aktuell ausgewählte Sprache ist immer ausgeblendet.

![Image Name](assets/3_components/brand-header/DE-brandheader_language01.png)

### Dropdown-Navigation

Setze eine Dropdown-Navigation mit Länderkürzeln ein, wenn mehr als vier Sprachversionen wählbar sind oder der Platz nicht ausreicht.

![Image Name](assets/3_components/brand-header/DE-brandheader_language02.png)

### Name des Portals

> Diese Funktion ist bald verfügbar.

Benötigst du keinen Wechsel zwischen den Bereichen von Privat- und Geschäftskund\\*innen, dann kannst du an dieser Stelle den Portalnamen ausweisen. Das gibt den Nutzer\\*innen eine zusätzliche Hilfe zur Orientierung.

![Image Name](assets/3_components/brand-header/DE_brandheader_portalname.png)

## Navigation-Bar

Die Navigation-Bar ist das zentrale Steuerungs- und Orientierungselement unserer Webseiten. Sie enthält, der Leserichtung folgend, die wichtigsten Navigationspunkte auf der linken Seite. Produktspezifische Kernfunktionen werden auf der rechten Seite plaziert. Jedes Element der Navigation-Bar ist entweder ein direkter Link zu einer neuen Seite oder öffnet ein Dropdown.

![Image Name](assets/3_components/brand-header/DE_brandheader_navbar.png)

#### Hauptnavigation (1)

Die Hauptnavigation enthält alle Navigationspunkte der ersten Ebene.

#### Metanavigation (2)

In der Metanavigation finden Nutzer\\*innen die Kern- und globalen Funktionen der Webseite, wie beispielsweise Suche, Warenkorb oder Login. Der Login ist immer rechts platziert.

## Navigationsarten

Entscheide dich für eine Navigation, die zur Komplexität der Informationsarchitektur der Webseite passt.

### One page

Die Navigationspunkte dienen der Gliederung und fungieren als Sprungmarken.

![Image Name](assets/3_components/brand-header/DE-brandheader_nav1_onepage.png)

### Webseiten ohne Untermenü

Bei Webseiten mit nur einer Hierarchieebene gelangen die Nutzer\\*innen per Klick/Tap auf einen Menüpunkt direkt zum Inhalt.

![Image Name](assets/3_components/brand-header/DE-brandheader_nav2_nosubmenu.png)

### Dropdown-Navigation

> Diese Komponente ist bald verfügbar.

Die Dropdown-Navigation eignet sich für Webseiten mit umfangreicher Seitenarchitektur. Sie kann mehrere Hierarchieebenen innerhalb des Navigationsbaums darstellen. Generell gilt: je weniger Ebenen, desto besser.

![Image Name](assets/3_components/brand-header/DE_brandheader_navi3_dropdown.png)

### Mega-Menü

Das Mega-Menü nutzt du am besten für eine flache Informationsarchitektur. Es bietet eine gute Übersicht innerhalb einer Kategorie. Die Ebenentiefe ist allerdings auf drei Ebenen begrenzt.

![Image Name](assets/3_components/brand-header/DE_brandheader_nav4_megamenu.png)

## Mobile Navigation

Bei dieser Variante wird die Navigation automatisch nach dem Seitenaufruf minimiert, um dem Inhalt mehr Raum zu geben.

![Image Name](assets/3_components/brand-header/DE_brandheader_nav_mobile.png)

#### Ausgangszustand (1)

Die Kernfunktionen werden weiterhin auf der obersten Ebene dargestellt. Die Hauptnavigation, die Tabs für Privat- und Geschäftskund\\*innen sowie die Telekom Links sind unter dem Menü-Icon zusammengefasst.

#### Minimierte Navigation (2)

Die Kernfunktionen werden weiterhin auf der obersten Ebene dargestellt. Die Hauptnavigation, die Tabs für Privat- und Geschäftskund\\*innen sowie die Telekom Links sind unter dem Menü-Icon zusammengefasst.

#### Geöffnete Navigation (3)

Durch einen Klick/Tap auf das Menü-Icon öffnet sich eine Listenansicht. An erster Stelle sind die Tabs für Privat- und Geschäftskund\\*innen platziert. Darunter folgt eine Liste mit Navigationspunkten der ersten Hierarchieebene. Das Element für den Sprachenwechsel befindet sich am unteren Ende der Liste. Webseiten ohne Unterseiten (One-Page) haben keine Navigation – hier navigieren die Nutzer\\*innen durch Scrollen.

#### Hierarchieebenen (4)

Je nach Anzahl der Hierarchieebenen navigieren die Nutzer\\*innen sich durch weitere Listen bis zum gewünschten Inhalt.

## Verwandte Komponenten

[Breadcrumb, ](?path=/docs/components-breadcrumb--docs)
[Sidebar-Navigation, ](?path=/docs/components-sidebar-navigation--docs)
[Tab-Navigation, ](?path=/docs/components-tab-navigation--docs)
[Accordion](?path=/docs/components-accordion--docs)
`;function r(i){const n={a:"a",code:"code",h3:"h3",p:"p",pre:"pre",...o(),...i.components};return e.jsxs(e.Fragment,{children:[e.jsx(d,{of:l}),`
`,e.jsx(b,{title:"Brand Header & Navigation",badge:"deprecated"}),`
`,e.jsxs("div",{className:"Notification",children:[e.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:"24",height:"24",viewBox:"0 0 24 24",children:e.jsx("g",{fill:"currentColor",children:e.jsx("g",{children:e.jsx("path",{fillRule:"evenodd",d:"M12 1c6.1 0 11 4.9 11 11s-4.9 11-11 11S1 18.1 1 12 5.9 1 12 1zm0 1.5c-5.25 0-9.5 4.25-9.5 9.5s4.25 9.5 9.5 9.5 9.5-4.25 9.5-9.5-4.25-9.5-9.5-9.5zm1 8V17h-2v-6.5h2zm-1-4A1.25 1.25 0 1112 9a1.25 1.25 0 010-2.5z"})})})}),e.jsxs("span",{children:["There is a newer version of the Brand Header available: ",e.jsx(n.a,{href:"?path=/docs/components-telekom-brand-header-navigation--docs",children:"Telekom Brand Header & Navigation"})]})]}),`
`,e.jsx(f,{}),`
`,e.jsx(n.h3,{id:"standard",children:"Standard"}),`
`,e.jsx(a,{of:t}),`
`,e.jsx(s,{of:t}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-app-shell claim-lang="de" logo-title="App Name" logo-href="/">
  <div style="height: 800px; padding: 48px 0;">
    Scroll to test header behavior
  </div>
  <div style="height: 800px; padding: 48px 0;">
    Scroll more to test header behavior
  </div>
</scale-app-shell>
`})}),`
`,e.jsx(n.h3,{id:"using-scale-app-shell-over-scale-header",children:"Using scale-app-shell over scale-header"}),`
`,e.jsxs(n.p,{children:["Using scale-app-shell provides the page with the common region ",e.jsx(n.code,{children:"content"}),", which helps you fulfill accessibility requirements. The scale-app-shell component includes both the Header and optionally the ",e.jsx(n.a,{href:"?path=/docs/deprecated-components-footer--docs",children:"Footer"})," component. However, there is a story ",e.jsx(n.a,{href:"#standalone-header",children:"demonstrating the standalone mode of the Header"})," for special cases."]}),`
`,e.jsx(n.h3,{id:"dropdown-navigation-beta",children:"Dropdown Navigation Beta"}),`
`,e.jsxs(n.p,{children:["You can find code examples where the Flyout Menu Beta component is implemented in the ",e.jsx(n.a,{href:"?path=/docs/components-flyout-menu--docs",children:"Primary navigation"})," and the ",e.jsx(n.a,{href:"?path=/docs/components-flyout-menu--docs",children:"User menu"}),"."]}),`
`,e.jsx(n.h3,{id:"custom-main-navigation",children:"Custom Main Navigation"}),`
`,e.jsx(a,{of:h}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<body>
  <scale-app-shell>
    <scale-app-header slot="header" id="header">
      <div slot="menu-main">
        <scale-nav-main name="Custom Item #1"></scale-nav-main>
        <scale-nav-main name="Custom Item #2" id="nav-main-with-mega-menu">
          <app-mega-menu>
            <div slot="custom-body"><pre>custom-body</pre></div>
          </app-mega-menu>
        </scale-nav-main>
        <!--
          Deprecated:
          <scale-nav-main is-active name="Custom Item #3"></scale-nav-main>
        -->
        <scale-nav-main active name="Custom Item #3"></scale-nav-main>
        <scale-nav-main name="Custom Item #4"></scale-nav-main>
      </div>
    </scale-app-header>
    <div style="height: 800px; padding: 48px 0;">
      Scroll to test header behavior
    </div>
    <div style="height: 800px; padding: 48px 0;">
      Scroll more to test header behavior
    </div>
  </scale-app-shell>
  <script>
    const header = document.getElementById('header');
    header.mainNavigation = [
      /* ... */
    ];
    header.iconNavigation = [
      /* ... */
    ];
    header.addonNavigation = [
      /* ... */
    ];
    header.sectionNavigation = [
      /* ... */
    ];
    const navMainWithMegaMenu = document.getElementById(
      'nav-main-with-mega-menu'
    );
    header.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        // Deprecated
        navMainWithMegaMenu.isMegaMenuVisible = false;
        // Deprecated
        header.isMegaMenuVisible = false;
        navMainWithMegaMenu.megaMenuVisible = false;
        header.megaMenuVisible = false;
      }
    });
    navMainWithMegaMenu.addEventListener('mouseenter', function () {
      // Deprecated
      navMainWithMegaMenu.isMegaMenuVisible = true;
      // Deprecated
      header.isMegaMenuVisible = true;
      navMainWithMegaMenu.megaMenuVisible = true;
      header.megaMenuVisible = true;
    });
    navMainWithMegaMenu.addEventListener('mouseleave', function () {
      // Deprecated
      navMainWithMegaMenu.isMegaMenuVisible = false;
      // Deprecated
      header.isMegaMenuVisible = false;
      navMainWithMegaMenu.megaMenuVisible = false;
      header.megaMenuVisible = false;
    });
    navMainWithMegaMenu.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') {
        // Deprecated
        navMainWithMegaMenu.isMegaMenuVisible = true;
        // Deprecated
        header.isMegaMenuVisible = true;
        navMainWithMegaMenu.megaMenuVisible = true;
        header.megaMenuVisible = true;
      }
    });
  <\/script>
</body>
`})}),`
`,e.jsx(n.h3,{id:"custom-icon-navigation",children:"Custom Icon Navigation"}),`
`,e.jsx(a,{of:c}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-app-shell>
  <scale-app-header slot="header" id="header">
    <div slot="menu-icon">
      <scale-nav-icon icon="action-mute"> Mute </scale-nav-icon>
      <scale-nav-icon icon="action-play"> Play </scale-nav-icon>
      <scale-nav-icon icon="action-pause"> Pause </scale-nav-icon>
      <scale-nav-icon icon="action-fast-forward"> Forward </scale-nav-icon>
      <scale-nav-icon icon="action-favorite"> Favorite </scale-nav-icon>
    </div>
  </scale-app-header>
  <div style="height: 800px; padding: 48px 0;">
    Scroll to test header behavior
  </div>
  <div style="height: 800px; padding: 48px 0;">
    Scroll more to test header behavior
  </div>
</scale-app-shell>
`})}),`
`,e.jsx(n.h3,{id:"custom-sector-navigation",children:"Custom Sector Navigation"}),`
`,e.jsx(a,{of:g}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-app-shell>
  <scale-app-header slot="header" id="header">
    <div slot="menu-sector">
      <!--
        Deprecated:
        <scale-nav-segment
        is-active="true"
        ...
      >
      -->
      <scale-nav-segment
        active="true"
        href="#custom-sector-1"
        onclick="handleClick()"
      >
        Custom Sector #1
      </scale-nav-segment>
      <scale-nav-segment href="#custom-sector-2" onclick="handleClick()">
        Custom Sector #2
      </scale-nav-segment>
    </div>
  </scale-app-header>
  <div style="height: 800px; padding: 48px 0;">
    Scroll to test header behavior
  </div>
  <div style="height: 800px; padding: 48px 0;">
    Scroll more to test header behavior
  </div>
</scale-app-shell>

<script>
  function handleClick() {
    /* ... */
  }
<\/script>
`})}),`
`,e.jsx(n.h3,{id:"custom-addon-navigation",children:"Custom Addon Navigation"}),`
`,e.jsx(a,{of:m}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-app-shell>
  <scale-app-header slot="header" id="header">
    <div slot="menu-addon">
      <!--
        Deprecated:
        <scale-nav-segment
        is-active="true"
        ...
      >
      -->
      <scale-nav-segment
        active="true"
        href="#custom-addon-1"
        onclick="handleClick()"
      >
        Custom Addon #1
      </scale-nav-segment>
      <scale-nav-segment href="#custom-addon-2" onclick="handleClick()">
        Custom Addon #2
      </scale-nav-segment>
    </div>
  </scale-app-header>
  <div style="height: 800px; padding: 48px 0;">
    Scroll to test header behavior
  </div>
  <div style="height: 800px; padding: 48px 0;">
    Scroll more to test header behavior
  </div>
</scale-app-shell>

<script>
  function handleClick() {
    /* ... */
  }
<\/script>
`})}),`
`,e.jsx(n.h3,{id:"custom-logo",children:"Custom Logo"}),`
`,e.jsx(a,{of:p}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-app-shell>
  <scale-app-header slot="header" id="header">
    <div slot="logo">
      <scale-logo
        transparent
        variant="white"
        language="en"
        href="#custom"
        logo-title="Custom"
        styles=":host { --logo-size: 36px;} @media (max-width: 1039px) { :host {--logo-size: 26px;} }"
      ></scale-logo>
    </div>
    <div slot="logo-inverse">
      <scale-logo
        transparent
        language=""
        href="#custom"
        logo-title="Custom"
        styles=":host { --logo-size: 36px;} @media (max-width: 1039px) { :host {--logo-size: 26px;} }"
      ></scale-logo>
    </div>
  </scale-app-header>
  <div style="height: 800px; padding: 48px 0;">
    Scroll to test header behavior
  </div>
  <div style="height: 800px; padding: 48px 0;">
    Scroll more to test header behavior
  </div>
</scale-app-shell>

<script>
  function handleClick() {
    /* ... */
  }
<\/script>
`})}),`
`,e.jsx(n.h3,{id:"custom-mobile-menu",children:"Custom Mobile Menu"}),`
`,e.jsx(a,{of:u}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<body>
  <scale-app-shell>
    <scale-app-header slot="header" id="header">
      <div slot="menu-mobile"><pre>menu-mobile</pre></div>
    </scale-app-header>
    <div style="height: 800px; padding: 48px 0;">
      Scroll to test header behavior
    </div>
    <div style="height: 800px; padding: 48px 0;">
      Scroll more to test header behavior
    </div>
  </scale-app-shell>
  <script>
    const header = document.getElementById('header');
    document.body.addEventListener('keydown', function (event) {
      if (['Escape', 'Esc'].includes(event.key)) {
        event.preventDefault();
        header.dispatchEvent(new Event('closeMenu'));
      }
    });
  <\/script>
</body>
`})}),`
`,e.jsx(n.h3,{id:"standalone-header",children:"Standalone Header"}),`
`,e.jsx(a,{of:v}),`
`,e.jsx(s,{of:t}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-app-header claim-lang="en" logo-title="App Name" logo-href="/">
</scale-app-header>
`})}),`
`,e.jsx(w,{en:k,de:x})]})}function H(i={}){const{wrapper:n}={...o(),...i.components};return n?e.jsx(n,{...i,children:e.jsx(r,{...i})}):r(i)}export{H as default};
