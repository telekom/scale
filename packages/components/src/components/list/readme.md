# scale-list

<!-- Auto Generated Below -->


## Overview

List shows items as a bulleted (unordered) or numbered (ordered) list. Put `scale-list-item` elements as children.
To nest a list, put a `scale-list` inside a `scale-list-item`; it moves to the `nested` slot of the item automatically.

## Properties

| Property  | Attribute | Description                                                                                                                                                          | Type      | Default     |
| --------- | --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- | ----------- |
| `ordered` | `ordered` | (optional) If `true`, the list is an ordered list (`<ol>`) and the items show numbers. The list sets `ordered` and `index` on its direct `scale-list-item` children. | `boolean` | `false`     |
| `styles`  | `styles`  | (optional) Injected CSS styles                                                                                                                                       | `string`  | `undefined` |


## Slots

| Slot | Description                     |
| ---- | ------------------------------- |
|      | The `scale-list-item` children. |


## Shadow Parts

| Part     | Description                                                                                               |
| -------- | --------------------------------------------------------------------------------------------------------- |
| `"base"` | The `<ul>` or `<ol>` element. It also gets the part names `ordered` and `nested`, according to its state. |


## CSS Custom Properties

| Name                    | Description                    |
| ----------------------- | ------------------------------ |
| `--spacing-left`        | Left padding of the list.      |
| `--spacing-left-nested` | Left padding of a nested list. |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
