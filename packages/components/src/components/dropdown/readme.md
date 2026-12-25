# scale-dropdown



<!-- Auto Generated Below -->


## Overview

Deprecated: use `scale-dropdown-select` for new projects.
A native `<select>` with the Scale style and a floating label. Put `<option>` elements in the default slot.
The component has no shadow DOM.

## Properties

| Property            | Attribute             | Description                                                                                                         | Type                                                    | Default           |
| ------------------- | --------------------- | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- | ----------------- |
| `ariaDetailsId`     | `aria-details-id`     | (optional) id or space separated list of ids of elements that provide or link to additional related information.    | `string`                                                | `undefined`       |
| `controlled`        | `controlled`          | (optional) Makes type `select` behave as a controlled component in React                                            | `boolean`                                               | `false`           |
| `disabled`          | `disabled`            | (optional) If `true`, the user can not change the select.                                                           | `boolean`                                               | `undefined`       |
| `helperText`        | `helper-text`         | (optional) Input helper text                                                                                        | `string`                                                | `''`              |
| `hideLabelVisually` | `hide-label-visually` | (optional) to avoid displaying the label                                                                            | `boolean`                                               | `false`           |
| `inputId`           | `input-id`            | (optional) `id` of the native select. If not set, the component makes a unique id.                                  | `string`                                                | `undefined`       |
| `invalid`           | `invalid`             | (optional) Input status                                                                                             | `boolean`                                               | `false`           |
| `label`             | `label`               | (optional) Input label                                                                                              | `string`                                                | `''`              |
| `multiple`          | `multiple`            | (optional) select multiple options                                                                                  | `boolean`                                               | `undefined`       |
| `name`              | `name`                | (optional) Input name                                                                                               | `string`                                                | `''`              |
| `required`          | `required`            | (optional) Input required                                                                                           | `boolean`                                               | `undefined`       |
| `size`              | `size`                | <span style="color:red">**[DEPRECATED]**</span> - it has no effect. Use CSS overrides to change the size.<br/><br/> | `string`                                                | `undefined`       |
| `status`            | `status`              | <span style="color:red">**[DEPRECATED]**</span> - invalid should replace status<br/><br/>                           | `string`                                                | `''`              |
| `styles`            | `styles`              | (optional) Injected CSS styles                                                                                      | `string`                                                | `undefined`       |
| `transparent`       | `transparent`         | (optional) input background transparent                                                                             | `boolean`                                               | `undefined`       |
| `value`             | `value`               | (optional) Input value                                                                                              | `number \| string`                                      | `''`              |
| `variant`           | `variant`             | (optional) Variant                                                                                                  | `"danger" \| "informational" \| "success" \| "warning"` | `'informational'` |
| `visibleSize`       | `visible-size`        | (optional) the number of visible options in a select drop-down list                                                 | `number`                                                | `undefined`       |


## Events

| Event           | Description                                                         | Type                                  |
| --------------- | ------------------------------------------------------------------- | ------------------------------------- |
| `scale-blur`    | Emitted when the input loses focus.                                 | `CustomEvent<void>`                   |
| `scale-change`  | Emitted when the value has changed.                                 | `CustomEvent<InputChangeEventDetail>` |
| `scale-focus`   | Emitted when the input has focus.                                   | `CustomEvent<void>`                   |
| `scale-input`   | Emitted when the user changes the selection (native `input` event). | `CustomEvent<Event>`                  |
| `scale-keydown` | Emitted on keydown.                                                 | `CustomEvent<KeyboardEvent>`          |


## Slots

| Slot     | Description                               |
| -------- | ----------------------------------------- |
|          | the `<option>` elements of the select     |
| `"icon"` | icon that replaces the default arrow icon |


## Dependencies

### Depends on

- [scale-icon-navigation-collapse-down](../icons/navigation-collapse-down)
- [scale-helper-text](../helper-text)

### Graph
```mermaid
graph TD;
  scale-dropdown --> scale-icon-navigation-collapse-down
  scale-dropdown --> scale-helper-text
  scale-helper-text --> scale-icon-alert-information
  scale-helper-text --> scale-icon-alert-error
  scale-helper-text --> scale-icon-action-success
  style scale-dropdown fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
