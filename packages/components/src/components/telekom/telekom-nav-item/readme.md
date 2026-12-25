# scale-telekom-nav-item



<!-- Auto Generated Below -->


## Overview

One item in a `scale-telekom-nav-list` of `scale-telekom-header`. Put one `a` or `button` element inside it.
To open a flyout, put a `scale-telekom-nav-flyout` directly after the `a` or `button`.
The component has no shadow DOM. The parent `scale-telekom-nav-list` sets `variant`.

## Properties

| Property        | Attribute         | Description                                                                                                                                                                    | Type                                                                                | Default      |
| --------------- | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------- | ------------ |
| `active`        | `active`          | (optional) Set to `true` to mark the item as the current page or section. In the `main-nav` and `lang-switcher` variants, the component sets `aria-current` on the child link. | `boolean`                                                                           | `false`      |
| `hideOnDesktop` | `hide-on-desktop` | (optional) Set to `true` to hide the item at the `lg` breakpoint and above. Use it for the mobile menu button.                                                                 | `boolean`                                                                           | `false`      |
| `hideOnMobile`  | `hide-on-mobile`  | (optional) Set to `true` to hide the item below the `lg` breakpoint.                                                                                                           | `boolean`                                                                           | `false`      |
| `role`          | `role`            | ARIA role of the item. Defaults to `listitem` inside a list with `role="list"`, and to `none` otherwise. The default is set on the first render.                               | `string`                                                                            | `undefined`  |
| `variant`       | `variant`         | (optional) Style of the item. The parent `scale-telekom-nav-list` sets it to its own `variant`. Do not set it yourself.                                                        | `"functions" \| "lang-switcher" \| "main-nav" \| "meta-nav" \| "meta-nav-external"` | `'main-nav'` |


## Slots

| Slot | Description                                                                       |
| ---- | --------------------------------------------------------------------------------- |
|      | One `a` or `button` element, and an optional `scale-telekom-nav-flyout` after it. |


## Dependencies

### Used by

 - [scale-telekom-header-data-back-compat](../telekom-header-data-back-compat)
 - [scale-telekom-profile-menu](../telekom-profile-menu)

### Graph
```mermaid
graph TD;
  scale-telekom-header-data-back-compat --> scale-telekom-nav-item
  scale-telekom-profile-menu --> scale-telekom-nav-item
  style scale-telekom-nav-item fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
