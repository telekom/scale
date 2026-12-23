# stencil-docs (local Storybook addon)

Reads the Stencil `docs-json` output and uses it for the Storybook docs,
the controls and the Vue wrapper components. You do not write argTypes or Vue
props by hand for a Scale component.

It has the same purpose as `@astrouxds/storybook-addon-docs-stencil`, but it
lives in this repository, so we can port it with each Storybook upgrade.

## What it does

- **argTypes from docs-json.** For each story `component` (and each entry in
  `subcomponents`) the addon makes argTypes in these categories:
  `properties`, `events`, `methods`, `slots`, `shadow parts`,
  `css custom properties`. Properties get a control from their type
  (boolean, number, text, select/radio for union literals, object).
  The Controls panel and the `<Controls>` / `<ArgTypes>` doc blocks show them.
  The argTypes of a story are merged on top, so a story only declares what
  differs (a control type, options, a story-only arg).
- **Vue wrappers from docs-json** (`vue.js`):
  `stencilComponent('scale-text-field')` returns a Vue component with every
  Stencil prop, the Stencil events as Vue events, named slots, and the
  element methods on the template ref.
- **Value adaptation** (`element-props.js`), used by the wrappers and by the
  template compiler transform (`vue-compiler.js`):
  - strings and numbers: attribute;
  - `true`: empty attribute; `false`: no attribute (or `"false"` when the
    default of the prop is `true`);
  - arrays, objects and functions: DOM property;
  - `undefined` / `null`: no attribute, the element keeps its default.

## Use

`main.js`:

```js
addons: [
  {
    name: fileURLToPath(new URL('./addons/stencil-docs/preset.js', import.meta.url)),
    options: { docsJson: '/abs/path/dist/scale-components.json', include: (tag) => true },
  },
],
```

Stories:

```js
import { stencilComponent } from '../../../.storybook/addons/stencil-docs/vue.js';

const ScaleTabNav = stencilComponent('scale-tab-nav');

export default {
  title: 'Components/Tab Navigation',
  component: ScaleTabNav, // or a tag name: 'scale-tab-nav'
  subcomponents: { 'scale-tab-header': 'scale-tab-header' },
};
```

Story defaults or story-only props:
`stencilComponent('scale-rating-stars', { props: { rating: { type: Number, default: 3 } } })`.

The docs-json file comes from the `docs-json` output target in
`packages/components/stencil*.config.ts`. Dev builds (`yarn start`) need the
`--docs` flag, because Stencil skips docs outputs in dev mode.

## Files and Storybook dependencies

| File               | Runs in | Depends on                                                   |
| ------------------ | ------- | ------------------------------------------------------------ |
| `preset.js`        | Node    | Storybook preset API (`viteFinal`, `previewAnnotations`), Vite plugin API |
| `docs-json.js`     | Node    | Stencil docs-json format                                     |
| `preview.js`       | Browser | `parameters.docs.extractArgTypes` / `extractComponentDescription` |
| `index.js`         | Browser | nothing (plain data)                                          |
| `arg-types.js`     | Browser | the plain argTypes format                                    |
| `element-props.js` | Both    | nothing                                                      |
| `vue.js`           | Browser | Vue 3                                                        |
| `vue-compiler.js`  | Both    | Vue 3 compiler AST node types                                |

When we port to a new Storybook version, check `preset.js` and `preview.js`
first: the other files do not use Storybook APIs.
