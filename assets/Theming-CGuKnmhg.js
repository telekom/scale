import{j as e,c as a}from"./index-B8npnx8x.js";import{useMDXComponents as o}from"./react-CbG3jeq7.js";import{L as r}from"./Localized-CFjzLxmC.js";import"./iframe-DEybu7pF.js";import"./index-8_2S3kac.js";import"./globals-DnLKExGb.js";const i=`# Customization and Themes

Most Scale components use the shadow DOM to encapsulate styles, so you can't modify their styles by targeting them with a plain CSS selector. To allow for customization, however, each component exposes a set of **scoped CSS variables** and **shadow parts**.

Customization is possible at different levels. For instance, you can:

- customize a single instance of a component,
- _extend_ or create a new "variant" of a component, or
- create a theme that groups a set of customizations.

By default, components are styled using Scale's design tokens. These are CSS variables defined in \`:root\` in the \`scale-components.css\` file. When customizing elements, always try and use a limited set of design tokens – either the system's, your own, or both – to keep your UI consistent.

To learn more about CSS custom properties (also called variables) and shadow parts, please refer to:

- [Using CSS custom properties (variables) on MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties)
- [A user's guide to CSS variables by Lea Verou](https://increment.com/frontend/a-users-guide-to-css-variables/)
- [::part on MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/::part)
- [CSS Shadow Parts spec draft at W3C](https://drafts.csswg.org/css-shadow-parts-1/#part)

## Customization options

### Component-scoped variables

You can overwrite a component's variables in your CSS.

\`\`\`css
scale-button {
  --radius: 0;
}
\`\`\`

Creating variants is also possible by grouping overwrites in a CSS selector, like a class or an attribute.

\`\`\`html
<style>
  scale-button.squared {
    --radius: 0;
  }
</style>

<scale-button class="squared">Sign in</scale-button>
\`\`\`

An attribute doesn't need to exist in the component for you to use it as a selector; you can use anything as long as it's a valid CSS selector.

\`\`\`html
<style>
  scale-button[variant='squared'] {
    --radius: 0;
  }
</style>

<scale-button variant="squared">Sign in</scale-button>
\`\`\`

If you need to customize a single instance, you can inline it:

\`\`\`html
<scale-button style="--radius: 0">Sign out</scale-button>
\`\`\`

### Shadow Parts

Shadow parts make it possible to target internal elements of a component directly via the [\`::part\` pseudo-element selector](https://developer.mozilla.org/en-US/docs/Web/CSS/::part).

\`\`\`css
scale-button::part(base) {
  border-radius: 0;
}
\`\`\`

It's possible to apply the same idea of a variant.

\`\`\`css
scale-button[variant='squared']::part(base) {
  border-radius: 0;
  background: var(--telekom-color-additional-teal-600);
}

scale-button[variant='squared']::part(base):hover {
  background: var(--telekom-color-additional-teal-900);
}
\`\`\`

Bear in mind that the \`::part\` selector is limited exclusively to a single element; you can’t target descendants and siblings or chain it.

### Themes

When we group a set of style customization under the scope of a CSS class, we create a theme we can activate as easily as adding that class to the body of the document.

As an example:

\`\`\`css
<style>
  .theme-example {
    --telekom-color-primary-standard: limegreen;
    --telekom-color-primary-hovered: seagreen;
    --telekom-color-primary-pressed: green;
  }

  .theme-example scale-button,
  .theme-example scale-tag,
  .theme-example scale-card {
    --radius: 2em;
  }

  .theme-example scale-button[variant="plain"]::part(base) {
    background: transparent;
    border: 2px solid currentColor;
  }
</style>

<body class="theme-example">
\`\`\`
`,l=`# Anpassungen und Themes

Die meisten Scale Komponenten nutzen das Shadow DOM, um vorgeschriebene Stylings zu kapseln. Dadurch lassen sich Styles auch dann nicht verändern, wenn sie über einen einfachen CSS Selector angesteuert werden. Um dennoch individuell gestalten zu können, bietet jede Komponente eine Sammlung von **scoped CSS variables** und **shadow parts**.

Anpassungen sind auf verschiedenen Ebenen möglich. Du kannst zum Beispiel:

- eine einzelne Instanz einer Komponente anpassen,
- eine Komponente erweitern oder eine neue „Variante“ anlegen,
- ein Theme erstellen, das eine Reihe von Anpassungen kombiniert.

Standardmäßig werden die Komponenten mit den Design-Tokens von Scale gestaltet. Das sind CSS-Variablen, die über \`:root\` in der Datei \`scale-components.css\` definiert sind. Versuch beim Anpassen von Elementen eine möglichst kleine Zahl von Design-Tokens zu benutzen: entweder die vom System, die eigenen oder eine Kombination aus beiden. So sorgst du für ein konsistentes User Interface.

Hier erfährst du mehr über individuelle CSS-Eigenschaften (Variablen) und Shadow Parts:

- [Using CSS custom properties (variables) on MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties)
- [A user's guide to CSS variables by Lea Verou](https://increment.com/frontend/a-users-guide-to-css-variables/)
- [::part on MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/::part)
- [CSS Shadow Parts spec draft at W3C](https://drafts.csswg.org/css-shadow-parts-1/#part)

## Anpassungsmöglichkeiten

### Komponentenbezogene Variablen

Du kannst die Variablen einer Komponente in deinem CSS überschreiben.

\`\`\`css
scale-button {
  --radius: 0;
}
\`\`\`

Neue Varianten lassen sich auch durch das Gruppieren von zu überschreibenden Werten, wie einer Klasse oder einem Attribut, erstellen.

\`\`\`html
<style>
  scale-button.squared {
    --radius: 0;
  }
</style>

<scale-button class="squared">Sign in</scale-button>
\`\`\`

Ein Attribut muss nicht in der jeweiligen Komponente vorhanden sein, um es als Selector zu benutzen. Es reicht, wenn es sich um einen gültigen CSS Selector handelt.

\`\`\`html
<style>
  scale-button[variant='squared'] {
    --radius: 0;
  }
</style>

<scale-button variant="squared">Sign in</scale-button>
\`\`\`

Wenn du nur ein einzelnes Element einer Komponente anpassen möchtest, kannst du es einfach inline einbinden:

\`\`\`html
<scale-button style="--radius: 0">Sign out</scale-button>
\`\`\`

### Shadow Parts

Mit Shadow Parts ist es möglich, interne Elemente einer Komponente gezielt anzusteuern über [\`::part\` pseudo-element selector](https://developer.mozilla.org/en-US/docs/Web/CSS/::part).

\`\`\`css
scale-button::part(base) {
  border-radius: 0;
}
\`\`\`

Diese Herangehensweise lässt sich auch auf eigene Varianten anwenden.

\`\`\`css
scale-button[variant='squared']::part(base) {
  border-radius: 0;
  background: var(--telekom-color-additional-teal-600);
}

scale-button[variant='squared']::part(base):hover {
  background: var(--telekom-color-additional-teal-900);
}
\`\`\`

Beachte, dass der \`::part\` Selector auf ein Element beschränkt ist. Damit lässt sich weder auf nachfolgende oder verwandte Elemente zugreifen noch kann es verknüpft werden.

### Theming

Du kannst eine Reihe von Stilanpassungen im Bereich einer CSS-Klasse zusammenfassen. Als Ergebnis erhältst du ein Theme, das sich so einfach aktivieren lässt wie das Hinzufügen dieser Klasse zum Dokument.

Ein möglichst aussagekräftiges Beispiel sagt mehr als tausend Worte:

\`\`\`css
<style>
  .theme-example {
    --telekom-color-primary-standard: limegreen;
    --telekom-color-primary-hovered: seagreen;
    --telekom-color-primary-pressed: green;
  }

  .theme-example scale-button,
  .theme-example scale-tag,
  .theme-example scale-card {
    --radius: 2em;
  }

  .theme-example scale-button[variant="plain"]::part(base) {
    background: transparent;
    border: 2px solid currentColor;
  }
</style>

<body class="theme-example">
\`\`\`
`;function s(n){return e.jsxs(e.Fragment,{children:[e.jsx(a,{title:"Guidelines/Customization and Themes"}),`
`,e.jsx(r,{en:i,de:l})]})}function b(n={}){const{wrapper:t}={...o(),...n.components};return t?e.jsx(t,{...n,children:e.jsx(s,{...n})}):s()}export{b as default};
