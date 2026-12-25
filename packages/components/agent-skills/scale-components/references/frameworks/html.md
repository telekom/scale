# Scale with plain HTML and JavaScript

## Setup

```bash
npm install @telekom/scale-components
```

Without a bundler:

```html
<link
  rel="stylesheet"
  href="node_modules/@telekom/scale-components/dist/scale-components/scale-components.css"
/>
<script
  type="module"
  src="node_modules/@telekom/scale-components/dist/scale-components/scale-components.esm.js"
></script>
```

With a bundler, all components (each one loads when it first shows on the page):

```js
import '@telekom/scale-components/dist/scale-components/scale-components.css';
import { defineCustomElements } from '@telekom/scale-components/loader';

defineCustomElements(window);
```

Or only the components that you use (smaller bundle). Each component and each icon is one file:

```js
import { defineCustomElement as defineButton } from '@telekom/scale-components/dist/components/scale-button.js';

defineButton();
```

Use one of these methods in an app, not both.

## Attributes, properties, events

- Strings, numbers, booleans: kebab-case attributes (`helper-text`, `icon-only`). A boolean attribute is `true` when it is present, except for the value `"false"` (`disabled="false"` is `false`). If the attribute is not there, the prop has its default value.
- Objects and arrays: camelCase JS properties.
- Methods return a Promise. Wait until the element is defined.

```js
const grid = document.querySelector('scale-data-grid');
grid.fields = [{ type: 'text', label: 'Name' }];
grid.rows = [['Anna'], ['Ben']];

document
  .querySelector('scale-text-field')
  .addEventListener('scale-change', (e) => console.log(e.target.value));

await customElements.whenDefined('scale-button');
await document.querySelector('scale-button').setFocus();
```

Examples: `examples/vanilla`, `examples/vanilla-cdn` in https://github.com/telekom/scale.
