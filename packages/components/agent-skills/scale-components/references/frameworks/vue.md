# Scale with Vue

Use `@telekom/scale-components` directly. There is no Vue wrapper package.

## Setup

1. `npm install @telekom/scale-components`
2. `main.js` / `main.ts`:

   ```js
   import { defineCustomElements } from '@telekom/scale-components/loader';
   import '@telekom/scale-components/dist/scale-components/scale-components.css';

   defineCustomElements();
   ```

3. Tell the compiler that `scale-*` tags are custom elements:
   - Vite: `vue({ template: { compilerOptions: { isCustomElement: (tag) => tag.startsWith('scale-') } } })`
   - Nuxt 3 (`nuxt.config.ts`): `vue: { compilerOptions: { isCustomElement: (tag) => tag.startsWith('scale-') } }`
   - Vue 2: `Vue.config.ignoredElements = [/scale-\w*/];`
4. With `eslint-plugin-vue`, set `"vue/no-deprecated-slot-attribute": "off"`. Scale uses the native `slot` attribute.

## Bindings, events, slots

Use `.prop` for objects and arrays. Vue 2 sets attributes (strings) unless you add `.prop`. Vue 3 sets a DOM property when the element has it, and `.prop` also works there.

```html
<scale-data-grid :fields.prop="fields" :rows.prop="rows"></scale-data-grid>
<scale-slider @scale-input="onInput"></scale-slider>

<scale-modal heading="Delete file" :opened="open">
  <p>This action can not be undone.</p>
  <scale-button slot="action" variant="secondary" @click="open = false"
    >Cancel</scale-button
  >
  <scale-button slot="action" @click="remove">Delete</scale-button>
</scale-modal>
```

Use the native `slot` attribute, not `v-slot`.

## Forms

`v-model` does not work with custom elements:

```html
<scale-text-field
  label="Name"
  :value="name"
  @scale-change="name = $event.target.value"
></scale-text-field>
```

SSR (Nuxt): use `@telekom/scale-components/hydrate`, and register the components only in the browser. See `examples/nuxt-ssr`.

Examples: `examples/vue3-vite-boilerplate`, `examples/vue3-boilerplate`, `examples/nuxt3-boilerplate` in https://github.com/telekom/scale.
