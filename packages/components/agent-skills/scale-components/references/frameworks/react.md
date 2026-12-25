# Scale with React

Read the React version in `package.json` first. React 19 and React 18 need different code.

## Setup

`npm install @telekom/scale-components`. In the entry file, before the first render:

```js
import '@telekom/scale-components/dist/scale-components/scale-components.css';
import { defineCustomElements } from '@telekom/scale-components/loader';

defineCustomElements();
```

## React 19: use the tags directly

- React sets a JS property when the element has one with that name, else an attribute. Objects and arrays work for documented properties.
- Events: `on` + the exact event name, with case and dashes: `onscale-change`. `onScaleChange` does not work on the tag.

```jsx
<scale-text-field
  label="Email"
  type="email"
  value={email}
  onscale-change={(e) => setEmail(e.target.value)}
/>
```

## React 18 and earlier: use the wrapper package

React 18 sets all values as strings and can not bind custom events in JSX.

```bash
npm install @telekom/scale-components-react
```

```jsx
import { ScaleTextField, ScaleButton } from '@telekom/scale-components-react';

<ScaleTextField label="Email" value={email} onScaleChange={(e) => setEmail(e.target.value)} />
<ScaleButton onClick={save}>Save</ScaleButton>
```

Without the wrapper: use a `ref`, `addEventListener('scale-change', ...)`, and set objects and arrays on `ref.current`.

## Styling

CSS-in-JS class names (for example `styled-components`) do not reach into the shadow DOM. Set CSS custom properties in `style`:

```jsx
<scale-slider
  label="Volume"
  style={{ '--background-track': 'var(--telekom-color-ui-subtle)' }}
/>
```

SSR: use `@telekom/scale-components/hydrate`, and register the components only in the browser. See `examples/gatsby-ssr`.

Examples: `examples/vite-react`, `examples/react-boilerplate`, `examples/react-form` in https://github.com/telekom/scale.
