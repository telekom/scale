import{j as e,c as i}from"./index-B8npnx8x.js";import{useMDXComponents as r}from"./react-CbG3jeq7.js";import{L as o}from"./Localized-CFjzLxmC.js";import"./iframe-DEybu7pF.js";import"./index-8_2S3kac.js";import"./globals-DnLKExGb.js";const a=`# Light and Dark Mode

**Light and dark mode are directed at different user groups and different use cases. This is not only about aesthetics, but also about avoiding eye strain. Be it due to ambient light or, for example, visual impairments such as cataracts.**

With the help of our components, dark mode can be implemented with almost no additional effort. Both in the design and in the code.

![Dark mode example modal](assets/dark-mode-example-modal.png)

## Light mode

Most general users without visual impairments prefer light mode, especially in a well-lit environment. As such, we recommend light mode as default, unless there are special reasons not to. However, there are also exceptions, such as Magenta TV – this platform is offered exclusively in dark mode.

## Dark mode

Dark mode is especially beneficial for users with certain visual impairments, as it makes it easier to distinguish between elements and text. Some users also benefit from the lower contrast in dark mode. Most users, even without visual impairments, prefer dark mode at night and in dimly-lit environments. This helps avoid eye strain and fatigue.

## Switching modes

Each color of a component is replaced by a matching color from the other mode. This allows designers and developers to change modes with almost no additional effort.

![Dark mode example shapes](assets/dark-mode-example-shapes.png)

## An optimized color palette

We’ve optimized the Scale color palette so that it provides a consistent look and feel across both modes. Of course, all colors in our components are
certified for accessibility. To learn more, [check out an overview of the new color palette](./?path=/docs/guidelines-colors--docs)

![Dark mode example palette](assets/img_color.png)

## Let your users decide

Since there are many personal reasons for choosing a mode, it’s ideal to let your users decide which mode they want to use. If you can detect user preferences from the operating system (like via \`prefers-color-scheme\` on the web), select the preferred mode automatically. To offer a manual change, you can offer a button or switch that toggles between light and dark mode – e.g., in the settings of your product.

## For designers

Scale allows you to design in either light or dark mode. Switching is possible at any time at the press of a button, so you can view your design in the other mode. But even without additional designs, the development team can activate the other mode.

### Sketch

- Go to <a href="./?path=/docs/setup-info-getting-started-for-designers--docs">Getting Started for Designers</a> and import the libraries for light and dark mode.
- Design your interface with the library of your choice.
- To change the mode, go to Preferences > Libraries and select the other library. When asked, select "Replace". Close the preferences window.
- In Sketch, click the notification icon (bell) in the upper-right corner and select "Component updates available".
- Select "Update components".
- Now your design will appear in the other mode.

![Dark mode sketch modes](assets/dark-mode-sketch-modes-en.png)

## Information for developers

### Implementing dark mode

Dark mode is included starting with Scale version \`3.0.0-beta.100\`. It leverages CSS variables to allow switching modes.

By default, the mode is set to match the operating system preferences, via the \`prefers-color-scheme\` media query.

Alternatively, you can set the mode via the \`data-mode\` attribute. The value must be either \`light\` or \`dark\`. It's recommended to do this in the body, e.g. \`<body data-mode="light">\`, although it's also possible to only switch a specific part of the page.

Setting the \`data-mode\` attribute will override the system preferences.

In order to have your app switch modes entirely (not only the Scale components), use the following tokens for the canvas and text colors:

\`\`\`css
body {
  background-color: var(--telekom-color-background-canvas);
  color: var(--telekom-color-text-and-icon-standard);
}
\`\`\`

There are more color tokens at your disposal for different use cases. Please make sure to check our guideline on [Colors](./?path=/docs/guidelines-colors--docs).

### Disabling automatic switching

If you want your app to be in either light or dark mode regardless of the user's system preferences, set the data-mode attribute to the desired mode:

\`\`\`html
<body data-mode="light"></body>
\`\`\`

### Changing modes manually

You can build a switch into the UI with a bit of JavaScript, to set the \`data-mode\` attribute accordingly. The following snippet should serve as an illustration:

\`\`\`js
const element = document.querySelector('.mode-switch');

element.addEventListener('click', function switchMode() {
  const isDark = document.body.dataset.mode === 'dark';
  document.body.dataset.mode = isDark ? 'light' : 'dark';
});
\`\`\`

In JavaScript, you can check and monitor the system preference via the <a href="https://developer.mozilla.org/en-US/docs/Web/API/Window/matchMedia" target="_blank" rel="noopener noreferrer">window.matchMedia</a> method.

\`\`\`js
const mq = window.matchMedia('(prefers-color-scheme: dark)');
const isDark = mq.matches;
\`\`\`
`,d=`# Light und Dark Mode

**Light und Dark Mode richten sich an unterschiedliche Nutzungsgruppen und -szenarien. Dabei geht es nicht nur um Ästhetik, sondern oft auch darum, eine Überanstrengung der Augen zu vermeiden. Sei es aufgrund des Umgebungslichts oder bspw. bei Sehbehinderungen, wie dem Grauen Star.**

Mithilfe unserer Komponenten lässt sich der Dark Mode nahezu ohne zusätzlichen Aufwand implementieren. Sowohl im Design als auch im Code.

![Dark mode example modal](assets/dark-mode-example-modal.png)

## Light Mode

Die meisten Nutzer\\*innen mit normaler Sehkraft bevorzugen den hellen Modus, insbesondere in einer gut beleuchteten Umgebung. Daher empfehlen wir den hellen Modus als Standard, sofern keine besonderen Gründe dagegensprechen. Es gibt aber auch Ausnahmen, wie bspw. MagentaTV – diese Plattform ist ausschließlich im Dark Mode umgesetzt.

## Dark Mode

Der dunkle Modus ist besonders für Nutzer*innen mit bestimmten Sehschwächen von Vorteil, da er die Unterscheidung von Elementen und Texten erleichtert. Einige Nutzer*innen profitieren auch von dem geringeren Kontrast im dunklen Modus. Die meisten Nutzer\\*innen, auch mit normaler Sehkraft, ziehen den dunklen Modus bei Nacht und in schwach beleuchteter Umgebung vor. Dies hilft, Überanstrengung und Müdigkeit der Augen zu vermeiden.

## Den Modus wechseln

Jede Farbe einer Komponente wird durch eine passende Farbe aus dem jeweils anderen Modus ersetzt. So ist der Wechsel des Modus für Designer*innen und Entwickler*innen nahezu ohne zusätzlichen Aufwand möglich.

![Dark mode example shapes](assets/dark-mode-example-shapes.png)

## Optimierte Farbpalette

Wir haben die Farbpalette angepasst, sodass sie für beide Modi ein konsistentes Erscheinungsbild bietet. Selbstverständlich sind alle Farben in unseren Komponenten auf Barrierefreiheit geprüft. Eine Übersicht der neuen Farbpalette mit Nutzungshinweisen findest du [hier](./?path=/docs/guidelines-colors--docs).

![Dark mode example palette](assets/img_color.png)

## Lass die Nutzer\\*innen entscheiden

Da es viele persönliche Gründe für die Auswahl des Modus gibt, lasse deine Nutzer\\*innen im Idealfall selbst entscheiden, in welchem Modus sie dein Produkt nutzen möchten. Können die Benutzungspräferenzen vom Betriebssystem abgeleitet werden, bspw. über Prefers Color Scheme im Web, sollte der bevorzugte Modus automatisch ausgewählt und als Default angeboten werden. Für einen manuellen Wechsel kannst du auch einen Button, Switch oder Toggle Button anbieten – bspw. in den Nutzungseinstellungen deines Produkts.

## Hinweis Für Designer\\*innen

Scale erlaubt es, entweder im hellen oder dunklen Modus zu gestalten. Ein Wechsel ist jederzeit per Knopfdruck möglich, sodass du die Wirkung im jeweils anderen Modus beurteilen kannst. Aber auch ohne zusätzliche Designs kann das Entwicklungsteam den anderen Modus aktivieren.

Wenn du bereits eine ältere Version unserer Sketch Library nutzt, lese dir bitte zunächst unsere Aktualisierungshinweise durch und lade im Anschluss das Update.

### Sketch

- Gehe auf die Seite „<a href="./?path=/docs/setup-info-getting-started-for-designers--docs">Erste Schritte für Designer\\*innen</a>“ und importiere die Libraries für den hellen und dunklen Modus.
- Gestalte mit der Library deiner Wahl dein Interface.
- Um den Modus zu wechseln, gehe in die „Preferences“ > „Libraries“ und wähle die andere Library aus. Dort wirst du gefragt, ob die zu Anfang genutzte Library ersetzt werden soll. Bitte bestätige das und schließe dann das Einstellungsfenster.
- Klicke in Sketch auf das Benachrichtigungssymbol (Glocke) in der rechten oberen Ecke und wähle „Component Updates Available".
- Wähle „Update Components“.
- Nun wird dein Design im jeweils anderen Modus angezeigt.

![Dark mode sketch modes](assets/dark-mode-sketch-modes-de.png)

## Hinweis für Entwickler\\*innen

### Dark Mode implementieren

Der Dark Mode ist in Scale ab Version \`3.0.0-beta.100\` enthalten. Er nutzt CSS-Variablen, um einen Wechsel des Modus zu ermöglichen.

Standardmäßig wird der Modus so eingestellt, dass er den Einstellungen des Betriebssystems entspricht, und zwar über die Medienabfrage \`prefers-color-scheme\`.

Alternativ können die Modi auch über das \`data-mode\`-Attribut festgelegt werden. Der Wert muss entweder \`light\` oder \`dark\` sein. Es wird empfohlen, dies im Body Text zu tun, z. B. \`<body data-mode="light">\`, obwohl es auch möglich ist, nur einen bestimmten Teil der Seite umzuschalten.

Das Setzen des \`data-mode\`-Attributs setzt die Systemeinstellungen außer Kraft.

Damit deine Anwendung komplett zwischen den Modi wechselt und nicht nur die Scale Komponenten, verwende die folgenden Tokens für den Hintergrund und die Texte.

\`\`\`css
body {
  background-color: var(--telekom-color-background-canvas);
  color: var(--telekom-color-text-and-icon-standard);
}
\`\`\`

Mehr Informationen zu weiteren Farb-Tokens findest du in der Guideline [Colors](./?path=/docs/guidelines-colors--docs).

### Deaktivieren der automatischen Umschaltung

Soll sich die Anwendung unabhängig von den Systemeinstellungen der Nutzer\\*innen entweder im hellen oder im dunklen Modus befinden, setze das Attribut data-mode auf den gewünschten Modus:

\`\`\`html
<body data-mode="light"></body>
\`\`\`

### Modus manuell wechseln

Mit ein wenig JavaScript kann ein Switch in die Benutzungsoberfläche eingebaut werden, um das Attribut data-mode entsprechend zu setzen. Der folgende Ausschnitt soll zur Veranschaulichung dienen:

\`\`\`js
const element = document.querySelector('.mode-switch');

element.addEventListener('click', function switchMode() {
  const isDark = document.body.dataset.mode === 'dark';
  document.body.dataset.mode = isDark ? 'light' : 'dark';
});
\`\`\`

In JavaScript kannst du die Systemeinstellung mit der Methode <a href="https://developer.mozilla.org/en-US/docs/Web/API/Window/matchMedia" target="_blank" rel="noopener noreferrer">window.matchMedia</a> prüfen und überwachen.

\`\`\`js
const mq = window.matchMedia('(prefers-color-scheme: dark)');
const isDark = mq.matches;
\`\`\`
`;function s(n){return e.jsxs(e.Fragment,{children:[e.jsx(i,{title:"Guidelines/Light and Dark Mode"}),`
`,e.jsx(o,{en:a,de:d})]})}function p(n={}){const{wrapper:t}={...r(),...n.components};return t?e.jsx(t,{...n,children:e.jsx(s,{...n})}):s()}export{p as default};
