# scale-list-item



<!-- Auto Generated Below -->


## Overview

List item is one item of a `scale-list`. Use it only as a child of `scale-list`.
To nest a list, put a `scale-list` inside the item.
The item sets `role="listitem"` on itself if it has no role.

## Properties

| Property  | Attribute | Description                                                                                                                    | Type      | Default     |
| --------- | --------- | ------------------------------------------------------------------------------------------------------------------------------ | --------- | ----------- |
| `index`   | `index`   | Number shown as marker in an ordered list. The parent `scale-list` sets it automatically (1, 2, 3, ...).                       | `number`  | `undefined` |
| `marker`  | `marker`  | If `false`, the item shows no marker (bullet or number) and no left padding. Use it for items with a custom icon.              | `boolean` | `true`      |
| `ordered` | `ordered` | If `true`, the item shows a number instead of a bullet. The parent `scale-list` sets it automatically; do not set it yourself. | `boolean` | `false`     |
| `styles`  | `styles`  | (optional) Injected CSS styles                                                                                                 | `string`  | `undefined` |


## Slots

| Slot       | Description                                                                             |
| ---------- | --------------------------------------------------------------------------------------- |
|            | The content of the item.                                                                |
| `"nested"` | A nested `scale-list`. A `scale-list` inside the item moves to this slot automatically. |


## Shadow Parts

| Part            | Description                                                                                                                                           |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `"base"`        | The wrapper of the item. It shows the marker. It also gets the part names `ordered` or `unordered`, `nested` and `no-marker`, according to its state. |
| `"nested-list"` | The wrapper of the `nested` slot. It is hidden when the slot is empty.                                                                                |


## CSS Custom Properties

| Name                                  | Description                                                    |
| ------------------------------------- | -------------------------------------------------------------- |
| `--display`                           | CSS `display` of the item. Default: `block`.                   |
| `--font-marker-ordered`               | Font of the number in an ordered list.                         |
| `--font-size`                         | Font size of the item.                                         |
| `--line-height`                       | Line height of the item.                                       |
| `--line-height-marker-ordered-nested` | Line height of the number in a nested ordered list.            |
| `--spacing-left`                      | Left padding of the item. The marker is in this space.         |
| `--spacing-left-nested`               | Left padding of an item in a nested list.                      |
| `--spacing-right-no-marker`           | Right margin of the slotted elements when `marker` is `false`. |
| `--spacing-top-marker-ordered-nested` | Top padding of the number in a nested ordered list.            |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
