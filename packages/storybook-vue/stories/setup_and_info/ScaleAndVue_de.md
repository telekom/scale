# Scale und Vue

Vue unterstützt problemlos Web Components.

Ein Beispiel für eine Boilerplate-App findest du im [GitHub Repository](https://github.com/telekom/scale/tree/main/examples).

## Setup

Installiere zuerst das Package:

```bash
npm install @telekom/scale-components@latest
```

Lade danach die Komponenten-Bibliothek und das CSS in `main.js`:

```ts
import { defineCustomElements } from '@telekom/scale-components/loader';
import '@telekom/scale-components/dist/scale-components/scale-components.css';

// ...

defineCustomElements();
```

Um Vue den Umgang mit Custom Elements zu erleichtern, [ist etwas Konfiguration nötig](https://v3.vuejs.org/guide/migration/custom-elements-interop.html#autonomous-custom-elements).

Für **Vue v2**:

```js
// main.js
Vue.config.ignoredElements = [/scale-\w*/];
```

Für **Vue v3**, setze `compilerOptions.isCustomElement`:

```js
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
    test: /\.vue$/,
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
```

Falls in dem Projekt ESLint mit `eslint-plugin-vue` verwendet wird, sollte zusätzlich die Regel `vue/no-deprecated-slot-attribute` deaktiviert werden.

```js
// In .eslintrc.js or in package.json
rules: {
  "vue/no-deprecated-slot-attribute": "off",
},
```

Nun solltest du in der Lage sein, Scale-Komponenten in deinen Templates zu verwenden:

```html
<div>
  <scale-button>Click!</scale-button>
</div>
```

## Events in Vue

Um Konflikte mit Standard-Events zu vermeiden und für bessere Kompatibilität mit anderen Libraries und Frameworks, sind Custom Events mit dem Prefix `scale` gekennzeichnet. Event-Namen werden in kebab-case-Syntax geschrieben (z.B. `scale-change`). Beachte, dass die Events vor v3 im сamelCase geschrieben wurden (z. B. `scaleChange`). Diese sind mittlerweile veraltet und auch in der neuesten Version von Scale nicht mehr verfügbar. Für die neuesten Komponenten gelten nur noch Events im kebab-case. Die Dokumentation zu Custom Events findest du auf den entsprechenden Komponentenseiten im Abschnitt "Docs".

An Events mit dem Prefix `scale` kannst du reguläre Vue-Syntax anbinden:

```html
<scale-slider @scale-input="handleInput"></scale-slider>
```

## Form Input Bindings

Die `v-model`-Directive wird mit Custom Elements nicht funktionieren; es funktionieren nur native Formularsteuerelemente wie `input` und `textarea`.

Du kannst ganz einfach die gleichen Ergebnisse erzielen:

```html
<scale-text-field
  :value="example"
  @scale-change="example = $event.target.value"
></scale-text-field>
```

## Native Web Components

2026-10-06: Die seit Langem veralteten Vue-Proxy-Pakete wurden aus diesem Repository und der Release-Pipeline entfernt. Nutze `@telekom/scale-components` direkt oder `@telekom/scale-components-neutral` für das neutrale Theme. Vue unterstützt Custom Elements nativ. Verwende für Formulare die oben beschriebenen Property- und Event-Bindings.
