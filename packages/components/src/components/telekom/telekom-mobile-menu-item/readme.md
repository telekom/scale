# scale-telekom-mobile-menu-item



<!-- Auto Generated Below -->


## Overview

One item in a `scale-telekom-mobile-menu`. Put one `a` element inside it.
For a lower level, put more `scale-telekom-mobile-menu-item` elements inside it with `slot="children"`.
A click on an item without children follows the link and closes the mobile menu.
A click on a closed item with children opens the next level and does not follow the link. A click on an open item with children follows the link and closes the menu.
A link with `href="javascript:void(0)"` never navigates.

## Properties

| Property       | Attribute       | Description                                                                                                                                                     | Type      | Default |
| -------------- | --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- | ------- |
| `active`       | `active`        | (optional) Set to `true` on the item of the current page. The text gets the primary color and a bar on the left side. The menu opens at the level of this item. | `boolean` | `false` |
| `currentLevel` | `current-level` | (optional) The level that the menu shows now. The parent `scale-telekom-mobile-menu` sets it. Do not set it yourself.                                           | `string`  | `'0'`   |
| `level`        | `level`         | (optional) Nesting level of the item, starting at `0`. The parent `scale-telekom-mobile-menu` sets it. Do not set it yourself.                                  | `string`  | `'0'`   |
| `open`         | `open`          | (optional) `true` when the children of the item are shown. The parent `scale-telekom-mobile-menu` sets it.                                                      | `boolean` | `false` |


## Events

| Event                        | Description                                                                                                                                                | Type               |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| `scale-close-nav-flyout`     | Fires when the user clicks an item link that navigates. `detail` is the click event. The parent `scale-telekom-nav-flyout` closes when it gets this event. | `CustomEvent<any>` |
| `scale-set-menu-item-active` | Fires when the user clicks an item link that navigates. The parent `scale-telekom-mobile-menu` then marks this item as active.                             | `CustomEvent<any>` |
| `scale-set-menu-item-open`   | Fires when the user clicks an item with children to open the next level. The parent `scale-telekom-mobile-menu` then shows that level.                     | `CustomEvent<any>` |


## Slots

| Slot         | Description                                                      |
| ------------ | ---------------------------------------------------------------- |
|              | The link of the item (one `a` element).                          |
| `"children"` | The `scale-telekom-mobile-menu-item` elements of the next level. |


## Shadow Parts

| Part                     | Description                                                                                    |
| ------------------------ | ---------------------------------------------------------------------------------------------- |
| `"active"`               | Set on `base` when `active` is `true`.                                                         |
| `"base"`                 | The `nav` container of the item.                                                               |
| `"current-level-0"`      | Set on `base` with the level the menu shows (`current-level-0`, `current-level-1`, ...).       |
| `"header"`               | The row with the link and the arrow icon.                                                      |
| `"hidden"`               | Set on `base` when the item is not on the visible level, and on `header` when a child is open. |
| `"icon-right-container"` | The container of the arrow icon (shown when the item has children and is not open).            |
| `"level-0"`              | Set on `base` with the level of the item (`level-0`, `level-1`, ...).                          |
| `"open"`                 | Set on `base` when `open` is `true`.                                                           |


## CSS Custom Properties

| Name             | Description                                                       |
| ---------------- | ----------------------------------------------------------------- |
| `--border-color` | Color of the border lines between the items.                      |
| `--color`        | Text color of the item.                                           |
| `--color-active` | Text color and bar color of the active item.                      |
| `--font-bold`    | Font of the items on the first level and of the open parent item. |
| `--font-thin`    | Font of the items on the lower levels.                            |
| `--height`       | Height of the item row.                                           |
| `--max-width`    | Maximum width of the item.                                        |


## Dependencies

### Used by

 - [scale-telekom-header-data-back-compat](../telekom-header-data-back-compat)

### Depends on

- [scale-icon-navigation-right](../../icons/navigation-right)

### Graph
```mermaid
graph TD;
  scale-telekom-mobile-menu-item --> scale-icon-navigation-right
  scale-telekom-header-data-back-compat --> scale-telekom-mobile-menu-item
  style scale-telekom-mobile-menu-item fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
