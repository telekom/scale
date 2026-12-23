import{j as e,c,C as l,e as a}from"./index-BAfdqJo3.js";import{useMDXComponents as i}from"./react-DE_6CdnB.js";import{S as u,a as s,C as m,b as r}from"./MenuFlyout.stories-vF0MqFld.js";import{C as d,E as f}from"./ComponentPage-Dc830ch5.js";import{U as h}from"./Localized-CCRkG25P.js";import"./iframe-62U5nIRB.js";import"./index-8_2S3kac.js";import"./vue-Bqnjz1mc.js";import"./vue.esm-bundler-CJuSetBl.js";import"./index-B-lxVbXh.js";import"./v4-CtRu48qb.js";import"./index-Cjtek40T.js";import"./globals-DM3_8k7A.js";const y=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Flyout Menu</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

Flyout menus can appear temporarily. This gives users access to a range of functions.

## General

Clicking/tapping a button opens the flyout menu. It can contain different elements.

![Flyout Menu](assets/3_components/flyout-menu/flyout-menu.png)

### When to use

Use a flyout menu to:

- navigate between pages within the product or
- temporarily display secondary or contextual actions.

### When not to use

Don't use a flyout menu for:

- the mobile version of a website (a modal dialog works better here).

## Elements

![Elements of Flyout Menu](assets/3_components/flyout-menu/Elements.png)

#### Trigger (1)

The trigger is the button that displays the flyout.

#### Text only (2)

Simple interactive text.

#### Icon right (3)

Interactive text with an icon on the right.

#### Cascade (4)

Text with an arrow on the right that shows another flyout when hovering.

#### Icon left (5)

Interactive text with an icon on the left.

#### Icon left and right (5)

Interactive text with one icon on the left and one on the right.

## Related components

[Brand Header & Navigation](?path=/docs/components-telekom-brand-header-navigation--docs)
[Data Grid](?path=/docs/components-data-grid--docs)
`,g=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Flyout Menu</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

Flyout Menus lassen sich temporär einblenden. Nutzer\\*innen können so auf eine Reihe von Funktionen zugreifen.

## Allgemein

Das Flyout Menu öffnet sich per Klick/Tap auf einen Button. Es kann unterschiedliche Elemente enthalten.

![Flyout Menu](assets/3_components/flyout-menu/flyout-menu.png)

### Nutze das Flyout Menu, um

- zwischen produktinternen Seiten zu navigieren oder
- sekundäre oder kontextuelle Aktionen temporär anzuzeigen.

### Nutze besser kein Flyout Menu

- in der mobilen Version deiner Webseite. Hier eignet sich ein modaler Dialog besser.

## Elemente

![Elements des Flyout Menus](assets/3_components/flyout-menu/Elements.png)

#### Trigger (1)

Der Trigger ist der Button, über den Nutzer\\*innen das Flyout Menu einblenden können.

#### Text only (2)

Einfacher interaktiver Text.

#### Icon rechts (3)

Interaktiver Text mit einem rechts angeordneten Icon.

#### Cascade (4)

Text mit rechts angeordnetem Pfeil, der bei Hover ein nachgelagertes Flyout Menu einblendet.

#### Icon links (5)

Interaktiver Text mit einem links angeordneten Icon.

#### Icon links und rechts (5)

Interaktiver Text mit jeweils einem Icon links und rechts.

## Verwandte Komponenten

[Brand Header & Navigation](?path=/docs/components-telekom-brand-header-navigation--docs)
[Data Grid](?path=/docs/components-data-grid--docs)
`;function o(t){const n={code:"code",h3:"h3",h4:"h4",p:"p",pre:"pre",...i(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(c,{of:u}),`
`,e.jsx(d,{title:"Flyout Menu",badge:"aa"}),`
`,e.jsx(f,{}),`
`,e.jsx(n.h3,{id:"standard",children:"Standard"}),`
`,e.jsx(l,{of:s}),`
`,e.jsx(a,{of:s}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-menu-flyout>
  <scale-button slot="trigger" variant="secondary" icon-only>
    <scale-icon-service-settings
      accessibility-title="Open menu"
    ></scale-icon-service-settings>
  </scale-button>
  <scale-menu-flyout-list>
    <scale-menu-flyout-item>Menu Item 1</scale-menu-flyout-item>
    <scale-menu-flyout-item>Menu Item 2</scale-menu-flyout-item>
    <scale-menu-flyout-item>Menu Item 3</scale-menu-flyout-item>
  </scale-menu-flyout-list>
</scale-menu-flyout>
`})}),`
`,e.jsx(n.h3,{id:"scoped-css-variables",children:"Scoped CSS variables"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-css",children:`:host {
  --spacing-y-list: 0;
  --spacing-x-list: 0;
}

:host(menu-flyout-item) {
  --focus-outline: var(--telekom-line-weight-highlight) solid
    var(--telekom-color-functional-focus-standard);  
}

/* menu-flyout-divider */
:host(scale-menu-flyout-divider) {
  --color: var(--telekom-color-ui-faint);
}
`})}),`
`,e.jsxs(n.h3,{id:"breaking-changes-from-300-beta22",children:["Breaking Changes from ",e.jsx(n.code,{children:"3.0.0-beta.22"})]}),`
`,e.jsx(n.h4,{id:"cascading-has-changed",children:"Cascading has changed"}),`
`,e.jsxs(n.p,{children:["Before (you'd nest an entire ",e.jsx(n.code,{children:"scale-menu-flyout"})," in place of an item):"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-menu-flyout>
  <scale-button slot="trigger" variant="secondary"> Menu </scale-button>
  <scale-menu-flyout-list>
    <scale-menu-flyout-item>Item 1</scale-menu-flyout-item>
    <scale-menu-flyout-item>Item 2</scale-menu-flyout-item>
    <scale-menu-flyout>
      <scale-menu-flyout-item slot="trigger" cascade
        >More Options</scale-menu-flyout-item
      >
      <scale-menu-flyout-list>
        <scale-menu-flyout-item>Option 1</scale-menu-flyout-item>
        <scale-menu-flyout-item>Option 2</scale-menu-flyout-item>
        <scale-menu-flyout-item>Option 3</scale-menu-flyout-item>
      </scale-menu-flyout-list>
    </scale-menu-flyout>
  </scale-menu-flyout-list>
</scale-menu-flyout>
`})}),`
`,e.jsxs(n.p,{children:["After (you place a ",e.jsx(n.code,{children:"scale-menu-flyout-list"})," with ",e.jsx(n.code,{children:'slot="sublist"'})," inside of a ",e.jsx(n.code,{children:"scale-menu-flyout-item"}),"):"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-menu-flyout>
  <scale-button slot="trigger" variant="secondary"> Menu </scale-button>
  <scale-menu-flyout-list>
    <scale-menu-flyout-item>Item 1</scale-menu-flyout-item>
    <scale-menu-flyout-item>Item 2</scale-menu-flyout-item>
    <scale-menu-flyout-item
      >More Options
      <scale-menu-flyout-list slot="sublist">
        <scale-menu-flyout-item>Option 1</scale-menu-flyout-item>
        <scale-menu-flyout-item>Option 2</scale-menu-flyout-item>
        <scale-menu-flyout-item>Option 3</scale-menu-flyout-item>
      </scale-menu-flyout-list>
    </scale-menu-flyout-item>
  </scale-menu-flyout-list>
</scale-menu-flyout>
`})}),`
`,e.jsxs(n.h4,{id:"checked-toogles-require-a-new-checkable-attribute",children:["Checked toogles require a new ",e.jsx(n.code,{children:"checkable"})," attribute"]}),`
`,e.jsxs(n.p,{children:["With a value of either ",e.jsx(n.code,{children:"checkbox"})," or ",e.jsx(n.code,{children:"radio"}),". And then use ",e.jsx(n.code,{children:"checked"})," has a truly boolean attribute to mark these items has checked."]}),`
`,e.jsx(n.p,{children:"Before:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-menu-flyout-list>
  <scale-menu-flyout-item checked="false"
    >Toggle option 1</scale-menu-flyout-item
  >
  <scale-menu-flyout-item checked="true"
    >Toggle option 2</scale-menu-flyout-item
  >
  <scale-menu-flyout-item checked="false"
    >Toggle option 3</scale-menu-flyout-item
  >
  <scale-menu-flyout-item checked="false"
    >Toggle option 4</scale-menu-flyout-item
  >
</scale-menu-flyout-list>
`})}),`
`,e.jsx(n.p,{children:"After:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-menu-flyout-list>
  <scale-menu-flyout-item checkable="checkbox"
    >Toggle option 1</scale-menu-flyout-item
  >
  <scale-menu-flyout-item checkable="checkbox" checked
    >Toggle option 2</scale-menu-flyout-item
  >
  <scale-menu-flyout-item checkable="checkbox"
    >Toggle option 3</scale-menu-flyout-item
  >
  <scale-menu-flyout-item checkable="checkbox"
    >Toggle option 4</scale-menu-flyout-item
  >
</scale-menu-flyout-list>
`})}),`
`,e.jsxs(n.h4,{id:"avoid-listening-for-click-events-in-items",children:["Avoid listening for ",e.jsx(n.code,{children:"click"})," events in items"]}),`
`,e.jsxs(n.p,{children:["Use ",e.jsx(n.code,{children:"scale-select"})," which will be triggered by both mouse and keyboard input."]}),`
`,e.jsx(n.h3,{id:"cascading-menu",children:"Cascading Menu"}),`
`,e.jsx(l,{of:m}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-menu-flyout>
  <scale-button slot="trigger" variant="secondary" icon-only>
    <scale-icon-action-filter
      accessibility-title="Open menu"
    ></scale-icon-action-filter>
  </scale-button>
  <scale-menu-flyout-list>
    <scale-menu-flyout-item>Item Title</scale-menu-flyout-item>
    <scale-menu-flyout-item
      >Really Quite Long Item Title</scale-menu-flyout-item
    >
    <scale-menu-flyout-divider></scale-menu-flyout-divider>
    <scale-menu-flyout-item
      >Item With Suffix 1<span slot="suffix">⌘F</span></scale-menu-flyout-item
    >
    <scale-menu-flyout-item
      >Item With Suffix 2<span slot="suffix">⌘H</span></scale-menu-flyout-item
    >
    <scale-menu-flyout-divider></scale-menu-flyout-divider>
    <scale-menu-flyout-item>
      Other Options
      <scale-menu-flyout-list slot="sublist">
        <scale-menu-flyout-item>
          <scale-icon-action-cut-paste
            slot="prefix"
          ></scale-icon-action-cut-paste
          >Item With Prefix 1
        </scale-menu-flyout-item>
        <scale-menu-flyout-item>
          <scale-icon-action-loop slot="prefix"></scale-icon-action-loop>Item
          With Prefix 2
          <scale-menu-flyout-list slot="sublist">
            <scale-menu-flyout-item>Third Level Item 1</scale-menu-flyout-item>
            <scale-menu-flyout-item>Third Level Item 2</scale-menu-flyout-item>
            <scale-menu-flyout-item>Third Level Item 3</scale-menu-flyout-item>
          </scale-menu-flyout-list>
        </scale-menu-flyout-item>
        <scale-menu-flyout-item>
          <scale-icon-action-more slot="prefix"></scale-icon-action-more>Item
          With Prefix 3
        </scale-menu-flyout-item>
      </scale-menu-flyout-list>
    </scale-menu-flyout-item>
  </scale-menu-flyout-list>
</scale-menu-flyout>
`})}),`
`,e.jsx(n.h4,{id:"accessibility-notice",children:"Accessibility Notice"}),`
`,e.jsx(n.p,{children:"There are two known issues with the JAWS2019 screen reader and Google Chrome, that may represent slight limitations. When nested submenus are present, (1) the focus will be placed on the second item of the menu, and (2) in submenus with submenus, the first item in the menu won't be read the first time it receives focus."}),`
`,e.jsx(n.h3,{id:"checked-toggle",children:"Checked Toggle"}),`
`,e.jsx(l,{of:r}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-menu-flyout close-on-select="false">
  <scale-button slot="trigger" variant="secondary">
    Options
    <scale-icon-navigation-collapse-down
      aria-hidden="true"
    ></scale-icon-navigation-collapse-down>
  </scale-button>
  <scale-menu-flyout-list>
    <scale-menu-flyout-item checkable="checkbox"
      >Toggle option 1</scale-menu-flyout-item
    >
    <scale-menu-flyout-item checkable="checkbox" checked
      >Toggle option 2</scale-menu-flyout-item
    >
    <scale-menu-flyout-item checkable="checkbox"
      >Toggle option 3</scale-menu-flyout-item
    >
    <scale-menu-flyout-item checkable="checkbox"
      >Toggle option 4</scale-menu-flyout-item
    >
  </scale-menu-flyout-list>
</scale-menu-flyout>

<script>
  const list = document.querySelector('scale-menu-flyout-list');

  list.addEventListener('scale-select', function (event) {
    const item = event.target;
    item.checked = !item.checked;
  });
<\/script>
`})}),`
`,e.jsx(h,{en:y,de:g})]})}function A(t={}){const{wrapper:n}={...i(),...t.components};return n?e.jsx(n,{...t,children:e.jsx(o,{...t})}):o(t)}export{A as default};
