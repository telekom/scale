# scale-telekom-nav-list



<!-- Auto Generated Below -->


## Overview

A list of navigation items for a slot of `scale-telekom-header` (or of `scale-telekom-mobile-flyout-canvas`).
Put `scale-telekom-nav-item` elements inside it. Set `variant` to the name of the header slot you use.
The component sets its `variant` on each child. When one flyout opens, it closes the flyouts of the other items.
The component has no shadow DOM.

## Properties

| Property    | Attribute   | Description                                                                                                                                                                                                                                 | Type                                                                                | Default      |
| ----------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ------------ |
| `alignment` | `alignment` | (optional) Horizontal alignment of the items: `left` (default), `center` or `right`. Use `right` for the `functions` and `lang-switcher` lists.                                                                                             | `"center" \| "left" \| "right"`                                                     | `'left'`     |
| `role`      | `role`      | ARIA role of the list. Defaults to `list` for `variant="main-nav"`, so its links keep their native link role, and to `menu` for the other variants. The default is set on the first render, so changing `variant` later does not change it. | `string`                                                                            | `undefined`  |
| `variant`   | `variant`   | (optional) Type of the list. Use the name of the header slot: `main-nav` (default), `meta-nav`, `meta-nav-external`, `lang-switcher` or `functions`. It sets the spacing, the item styles and the default `role`.                           | `"functions" \| "lang-switcher" \| "main-nav" \| "meta-nav" \| "meta-nav-external"` | `'main-nav'` |


## Slots

| Slot | Description                                                                                             |
| ---- | ------------------------------------------------------------------------------------------------------- |
|      | The `scale-telekom-nav-item` elements. A wrapper such as `scale-menu-flyout` around an item is allowed. |


## CSS Custom Properties

| Name                | Description                                               |
| ------------------- | --------------------------------------------------------- |
| `--flex-direction`  | Flex direction of the items: `row` (default) or `column`. |
| `--height`          | Height of the list.                                       |
| `--spacing-x-start` | Start margin (left in left-to-right text) of the list.    |
| `--width`           | Width of the list.                                        |


## Dependencies

### Used by

 - [scale-telekom-header-data-back-compat](../telekom-header-data-back-compat)

### Graph
```mermaid
graph TD;
  scale-telekom-header-data-back-compat --> scale-telekom-nav-list
  style scale-telekom-nav-list fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
