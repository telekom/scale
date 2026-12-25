# scale-menu-flyout-item



<!-- Auto Generated Below -->


## Overview

A menu item is one entry in a `scale-menu-flyout-list`. It has the role `menuitem`, `menuitemcheckbox` or `menuitemradio`.
Put a `scale-menu-flyout-list` in the `sublist` slot to open a nested menu.
Listen to `scale-select` to react when the user selects the item.

## Properties

| Property    | Attribute   | Description                                                                                                                                                                                                                      | Type                    | Default     |
| ----------- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- | ----------- |
| `active`    | `active`    | (optional) Set to `true` to mark the item as the current one. It shows a vertical bar on the left side.                                                                                                                          | `boolean`               | `false`     |
| `cascade`   | `cascade`   | (optional) Set to `true` to show a right arrow icon in place of the suffix. The component sets it to `true` when the item has a `sublist`.                                                                                       | `boolean`               | `false`     |
| `checkable` | `checkable` | (optional) Makes the item checkable. `checkbox` (role `menuitemcheckbox`) or `radio` (role `menuitemradio`). A check icon replaces the prefix slot. The component does not toggle `checked`; set it in a `scale-select` handler. | `"checkbox" \| "radio"` | `undefined` |
| `checked`   | `checked`   | (optional) Set to `true` to show the check icon and set `aria-checked="true"`. Use it with `checkable`.                                                                                                                          | `boolean`               | `false`     |
| `disabled`  | `disabled`  | (optional) Set to `true` to disable the item. It sets `aria-disabled` and does not fire `scale-select`.                                                                                                                          | `boolean`               | `false`     |
| `styles`    | `styles`    | (optional) Injected styles                                                                                                                                                                                                       | `string`                | `undefined` |
| `value`     | `value`     | (optional) Value of the item. The component does not use it. Read it from `event.detail.item.value` in a `scale-select` handler.                                                                                                 | `string`                | `undefined` |


## Events

| Event          | Description                                                                                                                                                                                                                 | Type                                                                                                                                       |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `scale-select` | Fires when the user selects the item by click, Enter or Space. It does not fire for disabled items or items with a sublist. `detail`: `{ item, eventType, key, closeOnSelect, originalEvent }`. `item` is the item element. | `CustomEvent<{ item: HTMLElement; eventType: string; key?: string; closeOnSelect: boolean; originalEvent: MouseEvent \| KeyboardEvent; }>` |


## Methods

### `triggerEvent(event: KeyboardEvent | MouseEvent, closeOnSelect?: boolean) => Promise<void>`

Selects the item, or opens or closes its sublist. The parent `scale-menu-flyout-list` calls it on click and key press.

#### Parameters

| Name            | Type                          | Description |
| --------------- | ----------------------------- | ----------- |
| `event`         | `MouseEvent \| KeyboardEvent` |             |
| `closeOnSelect` | `boolean`                     |             |

#### Returns

Type: `Promise<void>`




## Slots

| Slot        | Description                                                                                        |
| ----------- | -------------------------------------------------------------------------------------------------- |
|             | The label of the item.                                                                             |
| `"prefix"`  | Content before the label, for example a `scale-icon-*` element. Not shown when `checkable` is set. |
| `"sublist"` | A nested `scale-menu-flyout-list` that opens to the right of the item.                             |
| `"suffix"`  | Content after the label. Not shown when the item has a sublist or `cascade` is set.                |


## Shadow Parts

| Part       | Description                                         |
| ---------- | --------------------------------------------------- |
| `"base"`   | The item container.                                 |
| `"label"`  | The container of the label.                         |
| `"prefix"` | The container of the prefix slot or the check icon. |
| `"suffix"` | The container of the suffix slot or the arrow icon. |


## CSS Custom Properties

| Name              | Description                            |
| ----------------- | -------------------------------------- |
| `--focus-outline` | Outline of the item when it has focus. |


## Dependencies

### Used by

 - [scale-data-grid](../data-grid)

### Depends on

- [scale-icon-action-checkmark](../icons/action-checkmark)
- [scale-icon-navigation-right](../icons/navigation-right)

### Graph
```mermaid
graph TD;
  scale-menu-flyout-item --> scale-icon-action-checkmark
  scale-menu-flyout-item --> scale-icon-navigation-right
  scale-data-grid --> scale-menu-flyout-item
  style scale-menu-flyout-item fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
