import{j as e,c as a}from"./index-B8npnx8x.js";import{useMDXComponents as o}from"./react-CbG3jeq7.js";import{L as i}from"./Localized-CFjzLxmC.js";import"./iframe-DEybu7pF.js";import"./index-8_2S3kac.js";import"./globals-DnLKExGb.js";const r=`# Scale and React

React supports web components, but there are a couple of limitations to be aware of, listed below. Fortunately, it's possible to work around them.

You can find an example boilerplate app in the "examples" folder in the [GitHub repo](https://github.com/telekom/scale/tree/main/examples).

## Setup

First, install the package:

\`\`\`bash
npm install @telekom/scale-components@next
\`\`\`

Then load the component library and the CSS in \`index.js\`:

\`\`\`js
import { defineCustomElements } from '@telekom/scale-components/loader';
import '@telekom/scale-components/dist/scale-components/scale-components.css';

// ...

defineCustomElements();
\`\`\`

You should now be able to use Scale components without having to import them:

\`\`\`jsx
import React from 'react';

const App = () => (
  <div>
    <scale-button>Click</scale-button>
  </div>
);

export default App;
\`\`\`

If you use our automatically generated proxy package \`@telekom/scale-components-react\` (don't forget to install it first \`npm install @telekom/scale-components-react@next\`):

\`\`\`jsx
import React from 'react';
import { ScaleButton } from '@telekom/scale-components-react';

const App = () => (
  <div>
    <ScaleButton>Click</ScaleButton>
  </div>
);

export default App;
\`\`\`

> In the first snippet, the custom element (aka web component) is used directly (\`<scale-button>\`); in the second, a React component (\`ScaleButton\`) is wrapping the actual web component. This wrapper is useful to work around the framework limitations.

## Limitations

### Data Binding

React passes all data to custom elements not as props but as HTML attributes which can only be strings, so objects or arrays will be stringified and you'll end up with \`some-attr="[object Object]"\`. You can read more about it in this [GitHub issue](https://github.com/facebook/react/issues/11347).

### Custom Events

React has its own [synthetic event system](https://reactjs.org/docs/handling-events.html), which makes it impossible to declaratively bind to custom events. That means \`<scale-button on-scale-change={handleChange}>\` won't work.

Working around these limitations without help is possible but can be cumbersome and requires some imperative code. So we recommend using a wrapper or interop layer to make things easier.

- [reactify-wc](https://github.com/BBKolton/reactify-wc) — Turn web components into React components
- [@skatejs/val](https://github.com/skatejs/val) — A generic wrapper for better VDOM/DOM integration
- [@telekom/scale-components-react](https://www.npmjs.com/package/@telekom/scale-components-react) — Our own automatically generated proxy package

An example using \`reactify-wc\` would look like this:

\`\`\`jsx
import React from 'react';
import reactifyWc from 'reactify-wc';

const ScaleSlider = reactifyWc('scale-slider');

const App = () => {
  const handleInput = (event) => {
    // it works!
  };
  return (
    <ScaleSlider label="Example" on-scale-input={handleInput}></ScaleSlider>
  );
};

export default App;
\`\`\`

Please note that when using any custom events from scale in a wrapper, it is important to include "on" before the event name. For example, "scale-change" should be written as "on-scale-change".

## Events in React

In order to prevent collisions with standard events and for better compatibility with other libraries and frameworks, the custom events emitted by some Scale components are prefixed with \`scale\`. Event names are kebab-cased (e.g. scale-change). Note, that before v3 events were camelCased (e.g. \`scaleChange\`), these are now deprecated, and are no longer available in the latest version of scale and For newest components only kebab-case events apply. You can find the documentation to custom events on the respective component pages in the "docs" section.

Due to React's [synthetic events](https://reactjs.org/docs/handling-events.html), binding to custom events requires some extra work. You can use an interop layer like the ones listed above, or alternatively use [\`ref\`](https://reactjs.org/docs/refs-and-the-dom.html) to bind imperatively with \`addEventListener\`.

## Styles

It's important to remember that most Scale components leverage the Shadow DOM, so it's not possible to apply styles directly from the outside.

Please refer to our [Customization and Themes](./?path=/docs/guidelines-customization-and-themes--docs) page for guidance.

\`styled-components\`-type of techniques will not work. However, it's possible to inline scoped variables overwrites:

\`\`\`jsx
// ..

const Slider = (
  <ScaleSlider
    label="Example"
    track-small
    style={{
      '--background-track': 'tomato',
      '--color-display-value': 'limegreen',
    }}
  ></ScaleSlider>
);
\`\`\`

## Proxy Package

The automatically generated proxy packages **might** be deprecated in v4:

- \`@telekom/scale-components-react\`
- \`@telekom/scale-components-react-neutral\`

Support for custom elements landed in React in the \`@experimental\` dist. Please try it out, any feedback is appreciated. See https://github.com/facebook/react/issues/11347#issuecomment-988970952
`,c=`# Scale und React

React unterstützt Web Components. Bestehende Einschränkungen und wie du sie umgehen kannst, listen wir im Folgenden auf.

Ein Beispiel für eine Boilerplate App findest du im Ordner _Examples_ in unserem [GitHub Repository](https://github.com/telekom/scale/tree/main/examples).

## Setup

Installiere zuerst das Package:

\`\`\`bash
npm install @telekom/scale-components@next
\`\`\`

Lade danach die Komponenten und das CSS in \`index.js\`:

\`\`\`js
import { defineCustomElements } from '@telekom/scale-components/loader';
import '@telekom/scale-components/dist/scale-components/scale-components.css';

// ...

defineCustomElements();
\`\`\`

Jetzt kannst du die Scale-Komponenten ohne zusätzlichen Import nutzen:

\`\`\`jsx
import React from 'react';

const App = () => (
  <div>
    <scale-button>Click</scale-button>
  </div>
);

export default App;
\`\`\`

Wenn du unser automatisch generiertes Proxy Package \`@telekom/scale-components-react\` nutzt (vergiss nicht, es zu installieren \`npm install @telekom/scale-components-react@next\`):

\`\`\`jsx
import React from 'react';
import { ScaleButton } from '@telekom/scale-components-react';

const App = () => (
  <div>
    <ScaleButton>Click</ScaleButton>
  </div>
);

export default App;
\`\`\`

> Das erste Beispiel nutzt die Web Component \`<scale-button>\` direkt, das zweite ruft sie innerhalb der React-Komponente \`ScaleButton\` auf. Die zweite Variante ist besonders nützlich, um Einschränkungen des Frameworks zu umgehen.

## Einschränkungen

### Data Binding

React übermittelt Daten zu Custom Elements nicht als Properties, sondern als HTML-Attribute, die nur aus Strings bestehen dürfen. Objekte und Arrays werden in Strings konvertiert. Das produziert \`some-attr="[object Object]"\`. Weitere Informationen findest du in diesem [GitHub Issue](https://github.com/facebook/react/issues/11347).

### Custom Events

React hat sein eigenes [Synthetic Event System](https://reactjs.org/docs/handling-events.html), weshalb Custom Events nicht deklarativ angebunden werden können. \`<scale-button on-scale-change={handleChange}>\` wird nicht funktionieren.

Diese Einschränkung ohne Hilfe zu umgehen, kann aufwändig sein und erfordert imperativen Code. Wir empfehlen die Verwendung eines Wrappers oder Interop Layers.

- [reactify-wc](https://github.com/BBKolton/reactify-wc) — Konvertiere Web Components in React Components
- [@skatejs/val](https://github.com/skatejs/val) — Generischer Wrapper für bessere VDOM/DOM-Integration
- [@telekom/scale-components-react](https://www.npmjs.com/package/@telekom/scale-components-react) — Unser automatisch generiertes Proxy Package

Ein Beispiel mit \`reactify-wc\` sieht wie folgt aus:

\`\`\`jsx
import React from 'react';
import reactifyWc from 'reactify-wc';

const ScaleSlider = reactifyWc('scale-slider');

const App = () => {
  const handleInput = (event) => {
    // it works!
  };
  return (
    <ScaleSlider label="Example" on-scale-input={handleInput}></ScaleSlider>
  );
};

export default App;
\`\`\`

Bitte beachten Sie, dass es wichtig ist, das Wort "on" vor dem Ereignisnamen zu verwenden, wenn Sie benutzerdefinierte Ereignisse von einer Skala in einem Wrapper verwenden. "scale-change" sollte zum Beispiel als "on-scale-change" geschrieben werden.

## Events in React

Um Konflikte mit Standard-Events zu vermeiden und für bessere Kompatibilität mit anderen Libraries und Frameworks, sind Custom Events mit dem Prefix \`scale\` gekennzeichnet. Event-Namen werden in kebab-case-Syntax geschrieben (z.B. \`scale-change\`). Beachte, dass die Events vor v3 im сamelCase geschrieben wurden (z.B. \`scaleChange\`). Diese sind mittlerweile veraltet und auch in der neuesten Version von Scale nicht mehr verfügbar. Für die neuesten Komponenten gelten nur noch Events im kebab-case. Die Dokumentation zu Custom Events findest du auf den entsprechenden Komponentenseiten im Abschnitt "Docs".

Aufgrund von Reacts [Synthetic Events](https://reactjs.org/docs/handling-events.html), bedarf das Binding von Custom Events etwas Mehraufwand. Nutze wie oben beschrieben einen Interop Layer oder alternativ [\`ref\`](https://reactjs.org/docs/refs-and-the-dom.html), um \`addEventListener\` imperativ anzuwenden.

## Styles

Die meisten Scale-Komponenten nutzen das Shadow-DOM. So kannst du Styles direkt von ausserhalb der Komponente anwenden. Unter [Anpassungen und Themes](./?path=/docs/guidelines-customization-and-themes--docs) findest du mehr Informationen.

Die \`styled-components\`-Techniken werden nicht funktionieren. Es ist möglich, Overwrites für Scoped Variables inline anzuwenden:

\`\`\`jsx
// ..

const Slider = (
  <ScaleSlider
    label="Example"
    track-small
    style={{
      '--background-track': 'tomato',
      '--color-display-value': 'limegreen',
    }}
  ></ScaleSlider>
);
\`\`\`

## Proxy Package

Die automatisch generierten Proxy Packages könnten in v4 auslaufen:

- \`@telekom/scale-components-react\`
- \`@telekom/scale-components-react-neutral\`

React bietet nun Support für Custom Elements in der \`@experimental\` Distribution. Probiere es aus! Wir freuen uns auf jegliches Feedback. Siehe https://github.com/facebook/react/issues/11347#issuecomment-988970952
`;function s(n){return e.jsxs(e.Fragment,{children:[e.jsx(a,{title:"Setup & Info/Scale and React"}),`
`,e.jsx(i,{en:r,de:c})]})}function b(n={}){const{wrapper:t}={...o(),...n.components};return t?e.jsx(t,{...n,children:e.jsx(s,{...n})}):s()}export{b as default};
