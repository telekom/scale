import{j as e,c as o}from"./index-BAfdqJo3.js";import{useMDXComponents as i}from"./react-DE_6CdnB.js";import{L as a}from"./Localized-CCRkG25P.js";import"./iframe-62U5nIRB.js";import"./index-8_2S3kac.js";import"./globals-DM3_8k7A.js";const l=`# Scale and Vue

Vue fully supports web components.

You can find an example boilerplate app in the "examples" folder in the [GitHub repo](https://github.com/telekom/scale/tree/main/examples).

## Setup

First, install the package:

\`\`\`bash
npm install @telekom/scale-components@next
\`\`\`

Then load the component library and the CSS in \`main.js\`:

\`\`\`js
import { defineCustomElements } from '@telekom/scale-components/loader';
import '@telekom/scale-components/dist/scale-components/scale-components.css';

// ...

defineCustomElements();
\`\`\`

In order to instruct Vue to treat Scale components as custom elements, [a bit of configuration is needed](https://v3.vuejs.org/guide/migration/custom-elements-interop.html#autonomous-custom-elements).

For **Vue v2**:

\`\`\`js
// main.js
Vue.config.ignoredElements = [/scale-\\w*/];
\`\`\`

For **Vue v3**, set \`compilerOptions.isCustomElement\`:

\`\`\`js
// in vue.config.js (vue-cli)
chainWebpack: (config) => {
  config.module
    .rule('vue')
    .use('vue-loader')
    .tap((options) => {
      // https://v3.vuejs.org/guide/migration/custom-elements-interop.html#autonomous-custom-elements
      options.compilerOptions = {
        isCustomElement: (tag) => tag.startsWith('scale-'),
      };
      return options;
    });
};

// in webpack config
rules: [
  {
    test: /\\.vue$/,
    use: 'vue-loader',
    options: {
      compilerOptions: {
        isCustomElement: (tag) => tag.startsWith('scale-'),
      },
    },
  },
  // ...
];

// in vite.config.js
defineConfig({
  plugins: [
    vue({
      template: {
        compilerOptions: {
          isCustomElement: (tag) => tag.startsWith('scale-'),
        },
      },
    }),
  ],
});

// or in main.js (on-the-fly template compilation)
const app = Vue.createApp({});
app.config.compilerOptions.isCustomElement = (tag) => tag.startsWith('scale-');
\`\`\`

If your project is using ESLint with \`eslint-plugin-vue\`, you should also deactivate the rule \`vue/no-deprecated-slot-attribute\`.

\`\`\`js
// In .eslintrc.js or in package.json
rules: {
  "vue/no-deprecated-slot-attribute": "off",
},
\`\`\`

You should now be able to use Scale components in your templates:

\`\`\`html
<div>
  <scale-button>Click!</scale-button>
</div>
\`\`\`

## Events in Vue

In order to prevent collisions with standard events and for better compatibility with other libraries and frameworks, the custom events emitted by some Scale components are prefixed with \`scale\`. Event names are kebab-cased (e.g. scale-change). Note, that before v3 events were camelCased (e.g. \`scaleChange\`), these are now deprecated, and are not available in latest version of Scale also for newest components only kebab-case events apply. You can find the documentation to custom events on the respective component pages in the "docs" section.

You can bind to \`scale\`-prefixed events with the regular Vue syntax:

\`\`\`html
<scale-slider @scale-input="handleInput"></scale-slider>
\`\`\`

## Form Input Bindings

The \`v-model\` directive does not work with custom elements. Only native form control elements like \`input\` and \`textarea\` do.

You can achieve the same results quite easily:

\`\`\`html
<scale-text-field
  :value="example"
  @scale-change="example = $event.target.value"
></scale-text-field>
\`\`\`

## Native Web Components

2026-10-06: The long-deprecated Vue proxy packages have been removed from this repository and its release pipeline. Use \`@telekom/scale-components\` directly, or \`@telekom/scale-components-neutral\` for the neutral theme. Vue supports custom elements natively. Use the property and event bindings described above for form inputs.
`,r=`# Scale und Vue

Vue unterstützt problemlos Web Components.

Ein Beispiel für eine Boilerplate-App findest du im [GitHub Repository](https://github.com/telekom/scale/tree/main/examples).

## Setup

Installiere zuerst das Package:

\`\`\`bash
npm install @telekom/scale-components@next
\`\`\`

Lade danach die Komponenten-Bibliothek und das CSS in \`main.js\`:

\`\`\`ts
import { defineCustomElements } from '@telekom/scale-components/loader';
import '@telekom/scale-components/dist/scale-components/scale-components.css';

// ...

defineCustomElements();
\`\`\`

Um Vue den Umgang mit Custom Elements zu erleichtern, [ist etwas Konfiguration nötig](https://v3.vuejs.org/guide/migration/custom-elements-interop.html#autonomous-custom-elements).

Für **Vue v2**:

\`\`\`js
// main.js
Vue.config.ignoredElements = [/scale-\\w*/];
\`\`\`

Für **Vue v3**, setze \`compilerOptions.isCustomElement\`:

\`\`\`js
// in vue.config.js (vue-cli)
chainWebpack: (config) => {
  config.module
    .rule('vue')
    .use('vue-loader')
    .tap((options) => {
      // https://v3.vuejs.org/guide/migration/custom-elements-interop.html#autonomous-custom-elements
      options.compilerOptions = {
        isCustomElement: (tag) => tag.startsWith('scale-'),
      };
      return options;
    });
};

// in webpack config
rules: [
  {
    test: /\\.vue$/,
    use: 'vue-loader',
    options: {
      compilerOptions: {
        isCustomElement: (tag) => tag.startsWith('scale-'),
      },
    },
  },
  // ...
];

// in vite.config.js
defineConfig({
  plugins: [
    vue({
      template: {
        compilerOptions: {
          isCustomElement: (tag) => tag.startsWith('scale-'),
        },
      },
    }),
  ],
});

// or in main.js (on-the-fly template compilation)
const app = Vue.createApp({});
app.config.compilerOptions.isCustomElement = (tag) => tag.startsWith('scale-');
\`\`\`

Falls in dem Projekt ESLint mit \`eslint-plugin-vue\` verwendet wird, sollte zusätzlich die Regel \`vue/no-deprecated-slot-attribute\` deaktiviert werden.

\`\`\`js
// In .eslintrc.js or in package.json
rules: {
  "vue/no-deprecated-slot-attribute": "off",
},
\`\`\`

Nun solltest du in der Lage sein, Scale-Komponenten in deinen Templates zu verwenden:

\`\`\`html
<div>
  <scale-button>Click!</scale-button>
</div>
\`\`\`

## Events in Vue

Um Konflikte mit Standard-Events zu vermeiden und für bessere Kompatibilität mit anderen Libraries und Frameworks, sind Custom Events mit dem Prefix \`scale\` gekennzeichnet. Event-Namen werden in kebab-case-Syntax geschrieben (z.B. \`scale-change\`). Beachte, dass die Events vor v3 im сamelCase geschrieben wurden (z. B. \`scaleChange\`). Diese sind mittlerweile veraltet und auch in der neuesten Version von Scale nicht mehr verfügbar. Für die neuesten Komponenten gelten nur noch Events im kebab-case. Die Dokumentation zu Custom Events findest du auf den entsprechenden Komponentenseiten im Abschnitt "Docs".

An Events mit dem Prefix \`scale\` kannst du reguläre Vue-Syntax anbinden:

\`\`\`html
<scale-slider @scale-input="handleInput"></scale-slider>
\`\`\`

## Form Input Bindings

Die \`v-model\`-Directive wird mit Custom Elements nicht funktionieren; es funktionieren nur native Formularsteuerelemente wie \`input\` und \`textarea\`.

Du kannst ganz einfach die gleichen Ergebnisse erzielen:

\`\`\`html
<scale-text-field
  :value="example"
  @scale-change="example = $event.target.value"
></scale-text-field>
\`\`\`

## Native Web Components

2026-10-06: Die seit Langem veralteten Vue-Proxy-Pakete wurden aus diesem Repository und der Release-Pipeline entfernt. Nutze \`@telekom/scale-components\` direkt oder \`@telekom/scale-components-neutral\` für das neutrale Theme. Vue unterstützt Custom Elements nativ. Verwende für Formulare die oben beschriebenen Property- und Event-Bindings.
`;function s(n){return e.jsxs(e.Fragment,{children:[e.jsx(o,{title:"Setup & Info/Scale and Vue"}),`
`,e.jsx(a,{en:l,de:r})]})}function h(n={}){const{wrapper:t}={...i(),...n.components};return t?e.jsx(t,{...n,children:e.jsx(s,{...n})}):s()}export{h as default};
