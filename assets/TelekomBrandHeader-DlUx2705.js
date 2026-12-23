import{j as e,c as r,C as a,e as s}from"./index-B8npnx8x.js";import{useMDXComponents as l}from"./react-CbG3jeq7.js";import{S as d,a as o,A as c,M as m,b as h,c as g,P as p,d as u,D as b}from"./TelekomBrandHeader.stories-vI01zdrB.js";import{C as k,E as v}from"./ComponentPage-DqlQhgp-.js";import{U as f}from"./Localized-CFjzLxmC.js";import"./iframe-DEybu7pF.js";import"./index-8_2S3kac.js";import"./vue-Bqnjz1mc.js";import"./vue.esm-bundler-CJuSetBl.js";import"./index-B-lxVbXh.js";import"./v4-CtRu48qb.js";import"./index-Cjtek40T.js";import"./_plugin-vue_export-helper-DlAUqK2U.js";import"./globals-DnLKExGb.js";const x=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Telekom Brand Header & Navigation</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

The brand header identifies our brand and the purpose of a website in seconds. It makes Telekom websites instantly recognizable and ensures a consistent experience for all our products and services.

## General

The brand header is the core component for carrying our customers into the world of Deutsche Telekom. The logo on a Magenta background clearly identifies our brand. When scrolling down the page on desktops, the brand bar reduces in size, leaving room for navigation and content.

## Basic types

<br/>

### Standard

The standard brand header contains all available elements and Telekom links. Scrolling hides the meta navigation and language selector.

![Image Name](assets/3_components/telekom-brand-header/1_EN_brandheader_brandbar_standard.png)

### Slim

The slim brand header contains neither the meta navigation nor the language selector. Scrolling only reduces the height of the component.

![Image Name](assets/3_components/telekom-brand-header/2_EN_brandheader_brandbar_slim.png)

### Subtle

The subtle brand header has no main navigation or features and is pinned to the top of the screen. It doesn’t use a shadow to stand out from the page content or change when scrolling.

![Image Name](assets/3_components/telekom-brand-header/3_brandheader_brandbar_subtle.png)

## Elements

![Image Name](assets/3_components/telekom-brand-header/4_brandheader_brandbar_elements.jpg)

#### Brand area with logo (1) (required)

The logo and Magenta background are required for any Telekom webpage and can’t be changed. By default, the logo is linked to the Telekom homepage or the entry point into the current process.

#### Portal name (2) (optional)

Name of the product or service.

#### External meta navigation (3) (optional)

Place other global links to Telekom destinations outside the current website here and enable switching between private and business customers.

#### Internal meta navigation (4) (optional)

Internal links (e.g., settings and contact).

#### Language selector (5) (optional)

Use country abbreviations as links if there are only a few languages. If the content is available in more than three languages, use a dropdown (not yet available in this component).

#### Primary navigation (6)

The primary navigation contains all items from the first navigation level.

#### Functions (7)

Global functions such as search, shopping cart, or login are listed here. The login is always on the right side. If possible, add a label to the icons.

#### Profile Menu (8)

Provides the options for logging in and out, along with related features such as registration or links to services.

## Size

Different sizes are defined for the various break points.

## Navigation

### Mega menu

The mega menu is suitable for a flat information architecture. It offers a good overview within a category, but the depth is limited to three levels.

![Image Name](assets/3_components/telekom-brand-header/5_brandheader_nav4_megamenu.png)

### Dropdown navigation

<div style="display: flex; width: 100%; border-radius: 3px; background-color: rgb(241, 241, 239); padding: 16px 16px 14px 20px;">
    <div style="padding-top:1px">
        <svg xmlns="http://www.w3.org/2000/svg" width="40px" height="24px"><path fill-rule="evenodd" d="M12 1c6.1 0 11 4.9 11 11s-4.9 11-11 11S1 18.1 1 12 5.9 1 12 1zm0 1.5c-5.25 0-9.5 4.25-9.5 9.5s4.25 9.5 9.5 9.5 9.5-4.25 9.5-9.5-4.25-9.5-9.5-9.5zm1 8V17h-2v-6.5h2zm-1-4A1.25 1.25 0 1112 9a1.25 1.25 0 010-2.5z"></path></svg>
    </div>
    <div style="margin-top: 4px;">
        **This component will be available soon.**
    </div>
</div>

![Image Name](assets/3_components/telekom-brand-header/brandheader_dropdown_menu.png)

The dropdown navigation can accommodate several levels of navigation and different depths within a navigation tree. As a general rule, the less levels the better.

### Mobile navigation

Small viewports only have one type of navigation.

![Image Name](assets/3_components/telekom-brand-header/6_brandheader_nav_mobile.png)

### Profile Menu

The profile menu allows users to log in and out. It should be integrated into all services that use the Telekom Login.

#### Logged out

In the logged-out state, a brief description explains what functions are available after logging in. In addition to the button that leads to the login mask, there are additional links to a help page and the registration process.

![](assets/3_components/telekom-brand-header/BrandHeader-LoggedOut.png)

#### Logged in

In the logged-in state, the icon gets a green badge and the first name of the logged-in person can be read. In addition to the option to log out, various Telekom services can optionally be displayed.

![](assets/3_components/telekom-brand-header/BrandHeader-LoggedIn.png)

## Related components

- [Breadcrumb](?path=/docs/components-breadcrumb--docs)
- [Sidebar Navigation](?path=/docs/components-sidebar-navigation--docs)
- [Tab Navigation](?path=/docs/components-tab-navigation--docs)
- [Accordion](?path=/docs/components-accordion--docs)
- [Profile Menu](?path=/docs/components-telekom-brand-header-navigation--docs)
`,w=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Telekom Brand Header & Navigation</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

Der Brand Header vermittelt Absender und Angebot einer Webseite auf einen Blick. Er macht Telekom Webseiten für Nutzer\\*innen wiedererkennbar und bietet ein einheitliches Erlebnis für alle unsere Produkte und Services.

## Allgemein

Der Brand Header ist die zentrale Komponente für den Einstieg in die Markenwelt der Deutschen Telekom. Das Logo auf magentafarbenem Grund kennzeichnet unsere Marke eindeutig. Beim Scrollen der Seite auf Desktop-Geräten verkleinert sich der Header und gibt Raum für den Content der Seite.

## Basistypen

<br/>

### Standard

Der Brand Header Standard enthält alle verfügbaren Elemente und Telekom Links.
Im gescrollten Zustand sind die Meta-Navigation und das Sprachwechsel-Element ausgeblendet.

![Image Name](assets/3_components/telekom-brand-header/1_DE_brandheader_brandbar_standard.png)

### Brand Header Slim

Der Brand Header Slim enthält weder Meta-Navigation noch Sprachwechsel. Beim Scrollen reduziert sich lediglich die Höhe der Komponente.

![Image Name](assets/3_components/telekom-brand-header/2_DE_brandheader_brandbar_slim.png)

### Brand Header Subtle

Der Brand Header Subtle hat keine Hauptnavigation oder Funktionen und ist am oberen Bildschirmrand fixiert. Er hebt sich nicht durch einen Schatten vom Inhalt der Seite ab oder verändert sich beim Scrollen.

![Image Name](assets/3_components/telekom-brand-header/3_brandheader_brandbar_subtle.png)

## Elemente

![Image Name](assets/3_components/telekom-brand-header/4_brandheader_brandbar_elements.jpg)

#### Brand Area mit Logo (1) (verpflichtend)

Das Logo und der magentafarbene Hintergrund sind für jede Seite der Telekom verbindlich und können nicht verändert werden. Das Logo ist standardmäßig mit der Telekom Homepage verlinkt oder dem Einstiegspunkt in den aktuellen Prozess.

#### Portalname (2) (optional)

Name des Produkts oder Services.

#### Meta-Navigation (3) (optional)

Platziere hier globale Links zu Telekom Inhalten außerhalb der Webseite und ermögliche den Wechsel zwischen Privat- und Geschäftskund\\*innen.

#### Meta-Navigation (4) (optional)

Interne Links (zum Beispiel Einstellungen und Kontakt).

#### Sprachwechsel-Element (5) (optional)

Verwende Länderkürzel als Links bei wenigen Sprachen. Ist der Inhalt in mehr als drei Sprachen, nutze ein Dropdown – in dieser Komponente noch nicht verfügbar.

#### Hauptnavigation (6)

Die Hauptnavigation enthält alle Navigationspunkte der ersten Ebene.

#### Funktionen (7)

Hier sind globale Funktionen wie Suche, Warenkorb oder Login aufgeführt. Der Login befindet sich dabei immer rechts. Ergänze die Icons wenn möglich mit einem Label.

#### Nutzerprofilmenü (8)

Bietet die Möglichkeit zur An- und Abmeldung und verwandte Funktionen wie Registrierung oder Links zu Diensten.

## Größen

Für die verschiedenen Breakpoints sind unterschiedliche Größen definiert.

## Navigation

### Mega-Menü

Das Mega-Menü nutzt du am besten für eine flache Informationsarchitektur. Es bietet eine gute Übersicht innerhalb einer Kategorie. Die Ebenentiefe ist allerdings auf drei Ebenen begrenzt.

![Image Name](assets/3_components/telekom-brand-header/5_brandheader_nav4_megamenu.png)

### Dropdown-Navigation

<div style="display: flex; width: 100%; border-radius: 3px; background-color: rgb(241, 241, 239); padding: 16px 16px 14px 20px;">
    <div style="padding-top:1px">
        <svg xmlns="http://www.w3.org/2000/svg" width="40px" height="24px"><path fill-rule="evenodd" d="M12 1c6.1 0 11 4.9 11 11s-4.9 11-11 11S1 18.1 1 12 5.9 1 12 1zm0 1.5c-5.25 0-9.5 4.25-9.5 9.5s4.25 9.5 9.5 9.5 9.5-4.25 9.5-9.5-4.25-9.5-9.5-9.5zm1 8V17h-2v-6.5h2zm-1-4A1.25 1.25 0 1112 9a1.25 1.25 0 010-2.5z"></path></svg>
    </div>
    <div style="margin-top: 4px;">
        **Diese Komponente ist bald verfügbar**
    </div>
</div>

![Image Name](assets/3_components/telekom-brand-header/brandheader_dropdown_menu.png)

Die Dropdown-Navigation eignet sich für Webseiten mit umfangreicher Seitenarchitektur. Sie kann mehrere Hierarchieebenen innerhalb des Navigationsbaums darstellen. Generell gilt: je weniger Ebenen, desto besser.

### Mobile Navigation

Auf kleinen Viewports gibt es nur eine Art der Navigation.

![Image Name](assets/3_components/telekom-brand-header/6_brandheader_nav_mobile.png)

### Nutzerprofilmenü

Mithilfe des Profilmenüs können sich Nutzer\\*innen an- und abmelden. Wenn dein Dienst den Telekom Login verwendet, solltest du es in deinen Header einbinden.

#### Abgemeldeter Zustand

Ein kurzer Beschreibungstext erläutert, welche Funktionen nach dem Login zur Verfügung stehen werden. Neben dem Button, der zur Login-Maske führt, gibt es ergänzende Links zu einer Hilfeseite und zum Registrierungsprozess.

![](assets/3_components/telekom-brand-header/BrandHeader-LoggedOut.png)

#### Angemeldeter Zustand

Das Icon bekommt einen grünen Badge und der Vorname der angemeldeten Person ist zu lesen. Neben der Option, sich abzumelden, können optional verschiedene Dienste der Telekom angezeigt werden.

![](assets/3_components/telekom-brand-header/BrandHeader-LoggedIn.png)

## Verwandte Komponenten

- [Breadcrumb](?path=/docs/components-breadcrumb--docs)
- [Sidebar Navigation](?path=/docs/components-sidebar-navigation--docs)
- [Tab Navigation](?path=/docs/components-tab-navigation--docs)
- [Accordion](?path=/docs/components-accordion--docs)
- [Profile Menu](?path=/docs/components-telekom-brand-header-navigation--docs)
`;function i(t){const n={a:"a",blockquote:"blockquote",code:"code",h3:"h3",h4:"h4",h5:"h5",li:"li",p:"p",pre:"pre",ul:"ul",...l(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(r,{of:d}),`
`,e.jsx(k,{title:"Telekom Brand Header & Navigation",badge:"aa"}),`
`,e.jsx(v,{}),`
`,e.jsx(n.h3,{id:"standard-header",children:"Standard Header"}),`
`,e.jsx(a,{of:o}),`
`,e.jsx(s,{of:o}),`
`,e.jsx(n.h4,{id:"main-components",children:"Main components"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"https://github.com/telekom/scale/tree/main/packages/components/src/components/telekom/telekom-app-shell",rel:"nofollow",children:e.jsx(n.code,{children:"scale-telekom-app-shell"})})}),`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"https://github.com/telekom/scale/tree/main/packages/components/src/components/telekom/telekom-header",rel:"nofollow",children:e.jsx(n.code,{children:"scale-telekom-header"})})}),`
`]}),`
`,e.jsx(n.h4,{id:"subcomponents",children:"Subcomponents"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"https://github.com/telekom/scale/tree/main/packages/components/src/components/telekom/telekom-nav-list",rel:"nofollow",children:e.jsx(n.code,{children:"scale-telekom-nav-list"})})}),`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"https://github.com/telekom/scale/tree/main/packages/components/src/components/telekom/telekom-nav-item",rel:"nofollow",children:e.jsx(n.code,{children:"scale-telekom-nav-item"})})}),`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"https://github.com/telekom/scale/tree/main/packages/components/src/components/telekom/telekom-nav-flyout",rel:"nofollow",children:e.jsx(n.code,{children:"scale-telekom-nav-flyout"})})}),`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"https://github.com/telekom/scale/tree/main/packages/components/src/components/telekom/telekom-mega-menu",rel:"nofollow",children:e.jsx(n.code,{children:"scale-telekom-mega-menu"})})}),`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"https://github.com/telekom/scale/tree/main/packages/components/src/components/telekom/telekom-mega-menu",rel:"nofollow",children:e.jsx(n.code,{children:"scale-telekom-mega-menu-column"})})}),`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"https://github.com/telekom/scale/tree/main/packages/components/src/components/telekom/telekom-mobile-flyout-canvas",rel:"nofollow",children:e.jsx(n.code,{children:"scale-telekom-mobile-flyout-canvas"})})}),`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"https://github.com/telekom/scale/tree/main/packages/components/src/components/telekom/telekom-mobile-menu",rel:"nofollow",children:e.jsx(n.code,{children:"scale-telekom-mobile-menu"})})}),`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"https://github.com/telekom/scale/tree/main/packages/components/src/components/telekom/telekom-mobile-menu-item",rel:"nofollow",children:e.jsx(n.code,{children:"scale-telekom-mobile-menu-item"})})}),`
`]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-telekom-header>
  <scale-telekom-nav-list slot="main-nav" aria-label="Main Navigation Links">
    <scale-telekom-nav-item aria-label="Topic One">
      <a href="#">Topic One</a>
    </scale-telekom-nav-item>
    <!-- … -->
  </scale-telekom-nav-list>
</scale-telekom-header>
`})}),`
`,e.jsx(n.h4,{id:"scoped-css-variables",children:"Scoped CSS variables"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-css",children:`scale-telekom-header {
  --shadow: 0px 2px 9px rgba(0, 0, 0, 0.15);
  --background: var(--telekom-color-background-surface);
  --background-logo: var(--telekom-color-primary-standard);
  --transition-common-scrolled: height var(--telekom-motion-duration-immediate)
      var(--telekom-motion-easing-standard),
    width var(--telekom-motion-duration-immediate),
    margin var(--telekom-motion-duration-immediate);
  --font-size-app-name: var(--telekom-typography-font-size-body);
  --line-height-app-name: var(--telekom-typography-line-spacing-tight);
  --font-weight-app-name: var(--telekom-typography-font-weight-extra-bold);
}

scale-telekom-nav-list {
  --width: 100%;
  --height: 100%;
  --spacing-x-start: 0;
  --flex-direction: row;
}

scale-telekom-nav-item {
  --focus-outline: var(--telekom-line-weight-highlight) solid
    var(--telekom-color-functional-focus-standard);
  --color: var(--telekom-color-text-and-icon-standard);
}
`})}),`
`,e.jsx(n.h3,{id:"application-name",children:"Application Name"}),`
`,e.jsx(a,{of:c}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-telekom-header
  app-name="Application Name"
  app-name-link="https://example.com"
  meta-nav-aria-label="Meta navigation section"
  meta-nav-external-aria-label="External navigation section"
  lang-switcher-aria-label="Language switcher section"
  main-nav-aria-label="Main navigation"
  section
>
  <!-- … -->
</scale-telekom-header>
`})}),`
`,e.jsx(n.h3,{id:"mega-menu",children:"Mega Menu"}),`
`,e.jsx(a,{of:m}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-telekom-header
  meta-nav-aria-label="Meta navigation section"
  meta-nav-external-aria-label="External navigation section"
  lang-switcher-aria-label="Language switcher section"
  main-nav-aria-label="Main navigation section"
>
  <scale-telekom-nav-list slot="main-nav" aria-label="Main Navigation Links">
    <scale-telekom-nav-item aria-label="Topic one">
      <button>Topic One</button>
      <scale-telekom-nav-flyout hover>
        <div>Flyout content</div>
      </scale-telekom-nav-flyout>
    </scale-telekom-nav-item>
    <!-- … -->
  </scale-telekom-nav-list>
</scale-telekom-header>
`})}),`
`,e.jsx(n.h4,{id:"mega-menu-1",children:"Mega Menu"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-telekom-mega-menu>
  <scale-telekom-mega-menu-column>
    <scale-icon-home-home slot="icon" size="20"></scale-icon-home-home>
    <a href="https://example.com" slot="heading">Second Level</a>
    <ul>
      <li><a href="https://example.com">Third Level</a></li>
      <li><a href="https://example.com">Third Level</a></li>
      <!-- … -->
    </ul>
  </scale-telekom-mega-menu-column>
</scale-telekom-mega-menu>
`})}),`
`,e.jsx(n.h3,{id:"slim-header",children:"Slim Header"}),`
`,e.jsx(a,{of:h}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-telekom-header
  app-name="Application Name"
  app-name-link="https://example.com"
  meta-nav-aria-label="Meta navigation section"
  meta-nav-external-aria-label="External navigation section"
  lang-switcher-aria-label="Language switcher section"
  main-nav-aria-label="Main navigation section"
>
  <!-- … -->
</scale-telekom-header>
`})}),`
`,e.jsx(n.h3,{id:"subtle-header",children:"Subtle Header"}),`
`,e.jsx(a,{of:g}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-telekom-header
  app-name="Application Name"
  app-name-link="https://example.com"
  meta-nav-aria-label="Meta navigation section"
  meta-nav-external-aria-label="External navigation section"
  lang-switcher-aria-label="Language switcher section"
  main-nav-aria-label="Main navigation section"
>
  <!-- … -->
</scale-telekom-header>
`})}),`
`,e.jsx(n.h3,{id:"profile-menu",children:"Profile Menu"}),`
`,e.jsxs(n.p,{children:["Set the profile menu's ",e.jsx(n.code,{children:"logged-in"})," property to ",e.jsx(n.code,{children:"true"})," or ",e.jsx(n.code,{children:"false"})," to switch between the two states:"]}),`
`,e.jsx(n.h4,{id:"logged-out",children:"Logged out"}),`
`,e.jsx(a,{of:p}),`
`,e.jsx(n.h5,{id:"deutsche-version",children:"deutsche Version"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-telekom-header>
  <!-- ... -->
  <scale-telekom-nav-list variant="functions" slot="functions" alignment="right" aria-label="Functions Menu" role="none">
    <!-- login-url: dynamic link - OpenID connect discovery -->
    <scale-telekom-profile-menu
      login-url="https://www.telekom.de/todo/login"
      login-help-url="https://www.telekom.de/hilfe/telekom-login"
      register-url="https://meinkonto.telekom-dienste.de/telekom/account/registration/assistant/userstatus.xhtml"
      logged-in="false"
      app-name="Application"
      label="Login"
      accessibility-label="Login"
      close-menu-accessibility-label="Menü schließen"
      service-name="Kundencenter"
      service-description="Hier können Sie Ihre Verträge verwalten sowie Rechnungen, Verbrauchsanzeigen, Einstellungen und weitere Informationen im Blick behalten."
      login-label="Zum Login"
      login-help-label="Hilfe zum Login"
      register-headline="Noch kein Telekom Login?"
      register-label="Jetzt registrieren"
    ></scale-telekom-profile-menu>
  </scale-telekom-nav-list>
</scale-telekom-header>
`})}),`
`,e.jsx(n.h5,{id:"english-version",children:"English version"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-telekom-header>
  <!-- ... -->
  <scale-telekom-nav-list variant="functions" slot="functions" alignment="right" aria-label="Functions Menu" role="none">
    <!-- login-url: dynamic link - OpenID connect discovery -->
    <scale-telekom-profile-menu
      login-url="https://www.telekom.de/todo/login"
      login-help-url="https://www.telekom.de/hilfe/telekom-login"
      register-url="https://meinkonto.telekom-dienste.de/telekom/account/registration/assistant/userstatus.xhtml"
      logged-in="false"
      app-name="Application"
      label="Login"
      accessibility-label="Login"
      close-menu-accessibility-label="Close menu"
      service-name="Customer Center"
      service-description="Manage your contracts, bills, usage overviews, settings, and more."
      login-label="Log in"
      login-help-label="Help logging in"
      register-headline="Need an account?"
      register-label="Register now"
    ></scale-telekom-profile-menu>
  </scale-telekom-nav-list>
</scale-telekom-header>
`})}),`
`,e.jsx(n.h4,{id:"logged-in",children:"Logged in"}),`
`,e.jsx(a,{of:u}),`
`,e.jsx(n.h5,{id:"deutsche-version-1",children:"deutsche Version"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-telekom-header>
  <!-- ... -->
  <scale-telekom-nav-list variant="functions" slot="functions" alignment="right" aria-label="Functions Menu" role="none">
    <scale-telekom-profile-menu
      login-settings-url="https://idm.account.telekom.com/account-manager"
      hide-login-settings="false"
      logout-url="https://accounts.login.idm.telekom.com/sessionmessage/logout?post_logout_redirect_uri=$Target-URL"
      logged-in="true"
      app-name="Application"
      label="Alexander"
      accessibilityLabel="Benutzermenü öffnen: Alexander"
      close-menu-accessibility-label="Menü schließen"
      login-settings-label="Login-Einstellungen"
      logout-label="Logout"
      <!-- set user-info & service-links via script, see below -->
    ></scale-telekom-profile-menu>
  </scale-telekom-nav-list>
</scale-telekom-header>

<script>
let serviceLinks = [
  {
    name: 'Kundencenter',
    href: 'https://www.telekom.de/mein-kundencenter',
    icon: 't-product-measure-internet-speed',
  },
  {
    name: 'E-Mail Center',
    href: 'https://www.telekom.de/e-mail/e-mail-center',
    icon: 'communication-mail-opened',
  },
  {
    name: 'MagentaTV',
    href: 'https://web.magentatv.de/EPG/',
    icon: 't-product-magenta-tv',
  },
  {
    name: 'MagentaSport',
    href: 'https://www.magentasport.de',
    icon: 't-product-telekom-1t1',
  },
  {
    name: 'MagentaCLOUD',
    href: 'https://magentacloud.de',
    icon: 'action-upload-to-cloud',
  },
  {
    name: 'MagentaZuhause Web',
    href: 'https://cockpit.telekom.net',
    icon: 'home-smarthome',
  }
];
window.onload = () => {
  let profileMenu = document.querySelector('scale-telekom-profile-menu');
  profileMenu.userInfo = JSON.stringify({
    name: 'Alexander Dreyer',
    email: 'alexander.dreyer@t-online.de',
  });
  profileMenu.serviceLinks = JSON.stringify(serviceLinks);

  // optional: set a custom handler for clicks on logout button
  profileMenu.logoutHandler = () => {
    // ...
  }
};
<\/script>
`})}),`
`,e.jsx(n.h5,{id:"english-version-1",children:"English version"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-telekom-header>
  <!-- ... -->
  <scale-telekom-nav-list variant="functions" slot="functions" alignment="right" aria-label="Functions Menu" role="none">
    <scale-telekom-profile-menu
      login-settings-url="https://idm.account.telekom.com/account-manager"
      hide-login-settings="false"
      logout-url="https://accounts.login.idm.telekom.com/sessionmessage/logout?post_logout_redirect_uri=$Target-URL"
      logged-in="true"
      app-name="Application"
      label="Alexander"
      accessibilityLabel="open user menu: Alexander"
      close-menu-accessibility-label="close menu"
      login-settings-label="Login Settings"
      logout-label="Log out"
      <!-- set user-info & service-links via script, see below -->
    ></scale-telekom-profile-menu>
  </scale-telekom-nav-list>
</scale-telekom-header>

<script>
let serviceLinks = [
  {
    name: 'My Account',
    href: 'https://www.telekom.de/mein-kundencenter',
    icon: 't-product-measure-internet-speed',
  },
  {
    name: 'E-Mail Center',
    href: 'https://www.telekom.de/e-mail/e-mail-center',
    icon: 'communication-mail-opened',
  },
  {
    name: 'MagentaTV',
    href: 'https://web.magentatv.de/EPG/',
    icon: 't-product-magenta-tv',
  },
  {
    name: 'MagentaSport',
    href: 'https://www.magentasport.de',
    icon: 't-product-telekom-1t1',
  },
  {
    name: 'MagentaCLOUD',
    href: 'https://magentacloud.de',
    icon: 'action-upload-to-cloud',
  },
  {
    name: 'MagentaHome Web',
    href: 'https://cockpit.telekom.net',
    icon: 'home-smarthome',
  }
];
window.onload = () => {
  let profileMenu = document.querySelector('scale-telekom-profile-menu');
  profileMenu.userInfo = JSON.stringify({
    name: 'Alexander Dreyer',
    email: 'alexander.dreyer@t-online.de',
  });
  profileMenu.serviceLinks = JSON.stringify(serviceLinks);

  // optional: set a custom handler for clicks on logout button
  profileMenu.logoutHandler = () => {
    // ...
  }
};
<\/script>
`})}),`
`,e.jsx(n.h3,{id:"data-api-backward-compatibility",children:"Data API (Backward compatibility)"}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsxs(n.p,{children:["This scale-telekom-header-data-back-compat component is only meant to make it easier to migrate from a ",e.jsx(n.a,{href:"?path=/docs/deprecated-components-brand-header-navigation--docs",children:"previous version of the Brand Header"}),". If you do not need to migrate, please avoid it. Learn more about the ",e.jsx(n.a,{href:"https://github.com/telekom/scale/blob/main/packages/storybook-vue/stories/components/telekom-brand-header-navigation/fixtures.js",rel:"nofollow",children:"expected data shape"}),"."]}),`
`]}),`
`,e.jsx(a,{of:b}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-telekom-header-data-back-compat
  app-name="Application Name"
  app-name-link="https://example.com"
  active-route-id="id"
></scale-telekom-header-data-back-compat>

<script>
  const header = window.document.querySelector(
    'scale-telekom-header-data-back-compat'
  );
  header.mainNavigation = [...[]];
  header.iconNavigation = [...[]];
  header.sectorNavigation = [...[]];
  header.addonNavigation = [...[]];
<\/script>
`})}),`
`,e.jsx(f,{en:x,de:w})]})}function B(t={}){const{wrapper:n}={...l(),...t.components};return n?e.jsx(n,{...t,children:e.jsx(i,{...t})}):i(t)}export{B as default};
