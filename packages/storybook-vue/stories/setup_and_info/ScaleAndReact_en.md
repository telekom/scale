# Scale and React

React 19 and later fully support web components: use the `scale-*` tags directly (see the section "React 19 and later"). React 18 and earlier have a couple of limitations, listed below. Fortunately, it's possible to work around them.

You can find an example boilerplate app in the "examples" folder in the [GitHub repo](https://github.com/telekom/scale/tree/main/examples).

## Setup

First, install the package:

```bash
npm install @telekom/scale-components@latest
```

Then load the component library and the CSS in `index.js`:

```js
import { defineCustomElements } from '@telekom/scale-components/loader';
import '@telekom/scale-components/dist/scale-components/scale-components.css';

// ...

defineCustomElements();
```

You should now be able to use Scale components without having to import them:

```jsx
import React from 'react';

const App = () => (
  <div>
    <scale-button>Click</scale-button>
  </div>
);

export default App;
```

If you use our automatically generated proxy package `@telekom/scale-components-react` (don't forget to install it first `npm install @telekom/scale-components-react@latest`):

```jsx
import React from 'react';
import { ScaleButton } from '@telekom/scale-components-react';

const App = () => (
  <div>
    <ScaleButton>Click</ScaleButton>
  </div>
);

export default App;
```

> In the first snippet, the custom element (aka web component) is used directly (`<scale-button>`); in the second, a React component (`ScaleButton`) is wrapping the actual web component. This wrapper is useful to work around the framework limitations.

## React 19 and later

React 19 [supports custom elements](https://react.dev/reference/react-dom/components#custom-html-elements). You do not need the proxy package.

- **Properties:** React sets a JavaScript property when the element has a property with that name. Otherwise it sets an attribute. Objects and arrays (for example `rows` and `fields` of `scale-data-grid`) work.
- **Events:** write `on` and the exact event name, with the dashes: `onscale-change`. `onScaleChange` does not work on the tag.
- Call `defineCustomElements()` before the first render, so that React finds the properties.

```jsx
import { useState } from 'react';

const NameField = () => {
  const [name, setName] = useState('');
  return (
    <scale-text-field
      label="Name"
      value={name}
      onscale-change={(event) => setName(event.target.value)}
    />
  );
};
```

## Limitations in React 18 and earlier

### Data Binding

React passes all data to custom elements not as props but as HTML attributes which can only be strings, so objects or arrays will be stringified and you'll end up with `some-attr="[object Object]"`. You can read more about it in this [GitHub issue](https://github.com/facebook/react/issues/11347).

### Custom Events

React has its own [synthetic event system](https://reactjs.org/docs/handling-events.html), which makes it impossible to declaratively bind to custom events. That means `<scale-button on-scale-change={handleChange}>` won't work.

Working around these limitations without help is possible but can be cumbersome and requires some imperative code. So we recommend using a wrapper or interop layer to make things easier.

- [reactify-wc](https://github.com/BBKolton/reactify-wc) — Turn web components into React components
- [@skatejs/val](https://github.com/skatejs/val) — A generic wrapper for better VDOM/DOM integration
- [@telekom/scale-components-react](https://www.npmjs.com/package/@telekom/scale-components-react) — Our own automatically generated proxy package

An example using `reactify-wc` would look like this:

```jsx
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
```

Please note that when using any custom events from scale in a wrapper, it is important to include "on" before the event name. For example, "scale-change" should be written as "on-scale-change".

## Events in React

In order to prevent collisions with standard events and for better compatibility with other libraries and frameworks, the custom events emitted by some Scale components are prefixed with `scale`. Event names are kebab-cased (e.g. scale-change). Note, that before v3 events were camelCased (e.g. `scaleChange`), these are now deprecated, and are no longer available in the latest version of scale and For newest components only kebab-case events apply. You can find the documentation to custom events on the respective component pages in the "docs" section.

In React 19 and later, use `onscale-change` on the tag (see above). In React 18 and earlier, due to React's [synthetic events](https://reactjs.org/docs/handling-events.html), binding to custom events requires some extra work. You can use an interop layer like the ones listed above, or alternatively use [`ref`](https://reactjs.org/docs/refs-and-the-dom.html) to bind imperatively with `addEventListener`.

## Styles

It's important to remember that most Scale components leverage the Shadow DOM, so it's not possible to apply styles directly from the outside.

Please refer to our [Customization and Themes](./?path=/docs/guidelines-customization-and-themes--docs) page for guidance.

`styled-components`-type of techniques will not work. However, it's possible to inline scoped variables overwrites:

```jsx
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
```

## Proxy Package

The automatically generated proxy packages **might** be deprecated in v4:

- `@telekom/scale-components-react`
- `@telekom/scale-components-react-neutral`

React 19 supports custom elements in the stable release. With React 19 and later, use the `scale-*` tags directly. Use the proxy package only for React 18 and earlier.
