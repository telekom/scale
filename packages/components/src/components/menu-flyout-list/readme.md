# scale-menu-flyout-list



<!-- Auto Generated Below -->


## Overview

A menu list shows the items of a `scale-menu-flyout`. It has `role="menu"`.
Put it as the child of `scale-menu-flyout`, or in the `sublist` slot of a `scale-menu-flyout-item` to make a nested menu.
Children are `scale-menu-flyout-item` and `scale-menu-flyout-divider` elements.
The list handles keyboard navigation (arrow keys, Enter, Space, Escape) and moves to stay on screen.

## Properties

| Property              | Attribute               | Description                                                                                                                                         | Type                                                                                | Default          |
| --------------------- | ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ---------------- |
| `active`              | `active`                | (optional) Internal state. `true` when this list (and not a nested list) has keyboard control.                                                      | `boolean`                                                                           | `false`          |
| `brandHeaderDropdown` | `brand-header-dropdown` | (optional) Set to `true` when the list is a dropdown in `scale-telekom-header`. It sets a fixed width of 240px and adapts the position.             | `boolean`                                                                           | `false`          |
| `closeOnSelect`       | `close-on-select`       | (optional) Set to `false` to keep the menu open when the user selects an item in this list.                                                         | `boolean`                                                                           | `true`           |
| `direction`           | `direction`             | (optional) Preferred position of the list relative to the trigger. The list flips to the other side if there is not enough space.                   | `"bottom-left" \| "bottom-right" \| "left" \| "right" \| "top-left" \| "top-right"` | `'bottom-right'` |
| `opened`              | `opened`                | (optional) `true` when the list is open. The parent `scale-menu-flyout` sets it; use the `open()` and `close()` methods to change it.               | `boolean`                                                                           | `false`          |
| `preventFlipVertical` | `prevent-flip-vertical` | (optional) Set to `true` to stop the list from flipping up or down when it does not fit on the screen vertically.                                   | `boolean`                                                                           | `false`          |
| `styles`              | `styles`                | (optional) Injected styles                                                                                                                          | `string`                                                                            | `undefined`      |
| `trigger`             | --                      | Function that returns the trigger element. The list positions itself next to this element. `scale-menu-flyout` and `scale-menu-flyout-item` set it. | `() => HTMLElement`                                                                 | `undefined`      |


## Events

| Event         | Description                                                                | Type                                  |
| ------------- | -------------------------------------------------------------------------- | ------------------------------------- |
| `scale-close` | Fires when the active list closes. `detail`: `{ list }`, the list element. | `CustomEvent<{ list: HTMLElement; }>` |
| `scale-open`  | Fires when the list opens. `detail`: `{ list }`, the list element.         | `CustomEvent<{ list: HTMLElement; }>` |


## Methods

### `close(silent?: boolean) => Promise<void>`

Closes the list. Set `silent` to `true` to not fire the `scale-close` event.

#### Parameters

| Name     | Type      | Description |
| -------- | --------- | ----------- |
| `silent` | `boolean` |             |

#### Returns

Type: `Promise<void>`



### `open() => Promise<void>`

Opens the list and moves focus to the first item.

#### Returns

Type: `Promise<void>`



### `setFocus() => Promise<void>`

Moves focus to the last focused item, or to the first item.

#### Returns

Type: `Promise<void>`




## Slots

| Slot | Description                                                                        |
| ---- | ---------------------------------------------------------------------------------- |
|      | The menu items: `scale-menu-flyout-item` and `scale-menu-flyout-divider` elements. |


## Shadow Parts

| Part     | Description                                                      |
| -------- | ---------------------------------------------------------------- |
| `"base"` | The visible menu container (background, shadow and scroll area). |


## Dependencies

### Used by

 - [scale-app-header](../telekom/app-header)
 - [scale-data-grid](../data-grid)
 - [scale-telekom-header-data-back-compat](../telekom/telekom-header-data-back-compat)
 - [scale-telekom-profile-menu](../telekom/telekom-profile-menu)

### Graph
```mermaid
graph TD;
  scale-app-header --> scale-menu-flyout-list
  scale-data-grid --> scale-menu-flyout-list
  scale-telekom-header-data-back-compat --> scale-menu-flyout-list
  scale-telekom-profile-menu --> scale-menu-flyout-list
  style scale-menu-flyout-list fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
