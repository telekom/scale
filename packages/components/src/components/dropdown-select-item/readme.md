# scale-dropdown-select-item



<!-- Auto Generated Below -->


## Overview

One option of a `scale-dropdown-select`. Put it as a direct child of `scale-dropdown-select`.
The dropdown reads `value`, `disabled` and the text of each item, and copies the item into its list.

## Properties

| Property   | Attribute  | Description                                                                                                        | Type      | Default     |
| ---------- | ---------- | ------------------------------------------------------------------------------------------------------------------ | --------- | ----------- |
| `disabled` | `disabled` | (optional) If `true`, the user can not select the option.                                                          | `boolean` | `undefined` |
| `focused`  | `focused`  | (optional) Not used by the component.                                                                              | `boolean` | `undefined` |
| `selected` | `selected` | (optional) Not used by the component. The parent `scale-dropdown-select` sets the selected state from its `value`. | `boolean` | `undefined` |
| `value`    | `value`    | Value of the option. The parent `scale-dropdown-select` gets this value when the user selects the option.          | `any`     | `undefined` |


## Slots

| Slot       | Description                                  |
| ---------- | -------------------------------------------- |
|            | the text of the option                       |
| `"prefix"` | content before the text, for example an icon |
| `"suffix"` | content after the text                       |


## Shadow Parts

| Part       | Description                                     |
| ---------- | ----------------------------------------------- |
| `"base"`   | the wrapper around the prefix, label and suffix |
| `"label"`  | the wrapper around the default slot             |
| `"prefix"` | the wrapper around the `prefix` slot            |
| `"suffix"` | the wrapper around the `suffix` slot            |


## Dependencies

### Used by

 - [scale-data-grid](../data-grid)

### Graph
```mermaid
graph TD;
  scale-data-grid --> scale-dropdown-select-item
  style scale-dropdown-select-item fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
