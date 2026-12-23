import{j as e,c as s}from"./index-BAfdqJo3.js";import{useMDXComponents as a}from"./react-DE_6CdnB.js";import{L as o}from"./Localized-CCRkG25P.js";import"./iframe-62U5nIRB.js";import"./index-8_2S3kac.js";import"./globals-DM3_8k7A.js";const r=`# Telekom Design Tokens

## What are design tokens?

Design tokens are the variables of our designs. They centrally store the values for colors, typography, spacing, or radii – in contrast to hard-coded values. As a result, they help establish consistent product development. Handing designs off for development is less prone to errors because developers can select the right token from a predefined package. And tokens can update globally and change automatically for all projects.

## How does Scale implement design tokens in practice?

The design tokens are created in a JSON format and converted into formats that can be used in Sketch, Figma, CSS, or Javascript by a program called Style Dictionary. The Sketch & Figma libraries are created by using the respective outputs from Style Dictionary. The Scale code components use the design token package as well. As a developer, you can pull the design tokens directly from GitHub into your project. This assures that everyone at Deutsche Telekom works with the same design principles to create a consistent, high-quality experience for our customers.

## How designers work with design tokens

We have converted the design tokens into color, text, and shadow styles for Sketch and Figma. As a designer, you can work like you always have, using styles for your designs. Using semantic token names like Text & Icon or Link will make it easier to understand and remember what to use specific styles for. With the help of the tokens, you can also easily change the designs from light to dark mode to make sure that dark mode works well too. When we update the tokens, you just need to accept the update, and everything will update automatically.

## How developers work with design tokens

As a developer, you can include the tokens as CSS variables or Javascript objects. This way, you can easily implement the styles you receive from the designers. By using the correct tokens, no extra implementation is needed for dark mode. Whenever a token needs to update, all you have to do is pull in the latest changes from GitHub or npm, and your code will update automatically. You can find the core and semantics tokens in the @telekom/design-tokens repo (folder: src). By using Scale or the design tokens repository, you only need to take care of the semantic tokens.

[Color Tokens](.?path=/docs/guidelines-colors--docs)

[Shadows](./?path=/docs/guidelines-shadows--docs)

## Light and dark mode

Design tokens are the basis for an intuitive light and dark mode. In this guideline, you will learn more about the advantages of dark mode and how to implement it:
[Light and dark mode](./?path=/docs/guidelines-light-and-dark-mode--docs)

## The advantages at a glance

- You automatically design in a brand-compliant and consistent way.
- Your interfaces are accessible, and you save time in the approval process.
- You can automatically update your product with upcoming changes.
- You automatically have the option to offer dark mode without additional effort.
- Design tokens enable much more customization, so that Scale will be able to grow with the needs of your projects.
- Product theming is easy to carry out (e.g., for third party products).
`,d=`# Telekom Design Tokens

## Was sind Design Tokens?

Design Tokens sind die Variablen unseres Designs. Sie speichern die Werte für Farben, Typografie, Abstände oder Radien zentral ab – im Gegensatz zu fest codierten Werten. Dadurch erleichtern sie eine konsistente Produktentwicklung. Die Übergabe von Designs in die Entwicklung ist weniger fehleranfällig, da die Entwickler\\*innen den richtigen Token aus einem vordefinierten Paket auswählen können. Zudem ist es möglich, Tokens global zu aktualisieren – das passiert dann ganz automatisch in allen Projekten.

## Wie setzt Scale Design Tokens in der Praxis um?

Die Design Tokens liegen in Form einer JSON-Datei auf GitHub. Ein Programm namens Style Dictionary wandelt sie in Formate um, die in Sketch, Figma, CSS oder Javascript verwendet werden können. Unsere Sketch- und Figma-Bibliotheken beinhalten das jeweilige Ausgabeformat. Auch die Scale Code-Komponenten arbeiten mit dem Design Token Package. Als Entwickler*in kannst du die Design Tokens direkt von GitHub oder NPM in dein Projekt laden. Das stellt sicher, dass jeder bei der Deutschen Telekom mit den gleichen Designgrundlagen arbeitet und wir eine konsistente, qualitativ hochwertige Nutzungserfahrung für unsere Kund*innen schaffen.

## So arbeiten Designer\\*innen mit Design Tokens

Wir haben die Design Tokens in Farb-, Text- und Schattenstile für Sketch und Figma konvertiert. Du kannst wie bisher arbeiten und diese Stile anwenden. Durch die Verwendung semantischer Token-Namen wie Text & Icon oder Link erkennst du leichter, welcher Stil für welches Element gedacht ist. Mit Hilfe der Tokens kannst du die Designs auch leicht vom Light in den Dark Mode ändern, um sicherzustellen, dass auch der Dark Mode gut funktioniert. Wenn wir die Tokens aktualisieren, brauchst du nur das Update zulassen, und alles wird automatisch aktualisiert.

## So arbeiten Entwickler\\*innen mit Design Tokens

Als Entwickler*in bindest du die Tokens in Form von CSS-Variablen oder Javascript-Objekten ein. So kannst du die Stile, die du von den Designer*innen erhältst, leicht umsetzen. Für den Dark Mode ist keine zusätzliche Implementierung erforderlich. Wann immer ein Token aktualisiert werden muss, spielst du einfach die neuesten Updates von GitHub oder NPM ein und dein Code wird automatisch aktualisiert. Du findest die Core- und Semantik-Tokens im @telekom/design-tokens Repo (Ordner: src). Als Benutzer\\*in von Scale oder dem Design-Token-Repository musst du dich nur um die semantischen Tokens kümmern.

[Farben](.?path=/docs/guidelines-colors--docs)

[Schatten](./?path=/docs/guidelines-shadows--docs)

## Light und Dark Mode

Design Tokens bilden die Grundlage für einen intuitiven Light und Dark Mode. In dieser Guideline erfährst du mehr darüber, welche Vorteile der Dark Mode bietet und wie du diesen implementieren kannst.

[Light and Dark Mode](./?path=/docs/guidelines-light-and-dark-mode--docs)

## Die Vorteile im Überblick

- Du gestaltest automatisch brand-konform und konsistent.
- Deine Interfaces sind barrierefrei und du sparst Zeit im Approval-Prozess.
- Bei künftigen Änderungen kannst du dein Produkt automatisch aktualisieren.
- Du hast die Möglichkeit, den Dark Mode anzubieten, ohne dass es dich zusätzlich Zeit kostet.
- Die große Anpassungsfähigkeit ermöglicht, dass Scale mit den Anforderungen von Telekom Projekten wachsen kann.
- Das Theming von Produkten ist leicht umsetzbar (bspw. für Third-Party-Produkte).
`;function i(n){return e.jsxs(e.Fragment,{children:[e.jsx(s,{title:"Guidelines/Design Tokens"}),`
`,e.jsx(o,{en:r,de:d})]})}function g(n={}){const{wrapper:t}={...a(),...n.components};return t?e.jsx(t,{...n,children:e.jsx(i,{...n})}):i()}export{g as default};
