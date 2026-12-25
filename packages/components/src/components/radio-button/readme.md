# scale-radio-button



<!-- Auto Generated Below -->


## Overview

A radio button with a label. Use it when the user must select exactly one option from a small set.
Give all radio buttons of a set the same `name`. When the user checks one, the component unchecks
the other `scale-radio-button` elements with the same `name` on the page.
To group them with a common label, put them in a `scale-radio-button-group`.
The component has no shadow DOM.

## Properties

| Property        | Attribute         | Description                                                                                                                                | Type               | Default     |
| --------------- | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------ | ----------- |
| `ariaDetailsId` | `aria-details-id` | (optional) id or space separated list of ids of elements that provide or link to additional related information.                           | `string`           | `undefined` |
| `checked`       | `checked`         | (optional) If `true`, the radio button is selected. It changes when the user selects it or another radio button with the same `name`.      | `boolean`          | `false`     |
| `dataQa`        | `data-qa`         | (optional) data-qa attribute for e2e testing                                                                                               | `string`           | `undefined` |
| `disabled`      | `disabled`        | (optional) If `true`, the user can not select the radio button.                                                                            | `boolean`          | `undefined` |
| `helperText`    | `helper-text`     | (optional) Text that shows below the radio button. Use it for help or for the error message when `invalid` is true.                        | `string`           | `''`        |
| `inputId`       | `input-id`        | (optional) `id` of the native input. If not set, the component makes a unique id.                                                          | `string`           | `undefined` |
| `invalid`       | `invalid`         | (optional) If `true`, the radio button shows the invalid (error) state and sets `aria-invalid`.                                            | `boolean`          | `false`     |
| `label`         | `label`           | (optional) Visible label text.                                                                                                             | `string`           | `''`        |
| `name`          | `name`            | (optional) Name of the native input. Use the same name for all radio buttons of a set.                                                     | `string`           | `''`        |
| `status`        | `status`          | <span style="color:red">**[DEPRECATED]**</span> - use `invalid` in place of `status`. The value `error` shows the invalid state.<br/><br/> | `string`           | `''`        |
| `styles`        | `styles`          | (optional) Injected CSS styles                                                                                                             | `string`           | `undefined` |
| `value`         | `value`           | (optional) Value that the form sends when this radio button is selected.                                                                   | `number \| string` | `''`        |


## Events

| Event          | Description                                                                                    | Type                                  |
| -------------- | ---------------------------------------------------------------------------------------------- | ------------------------------------- |
| `scale-change` | Emitted when the user selects the radio button. `detail`: `{ value }` (the value as a string). | `CustomEvent<InputChangeEventDetail>` |


## CSS Custom Properties

| Name                         | Description                                                           |
| ---------------------------- | --------------------------------------------------------------------- |
| `--background-disabled`      | Background of the checked control in the disabled state.              |
| `--border-control`           | Border of the control.                                                |
| `--border-control-checked`   | Border of the checked control.                                        |
| `--border-control-disabled`  | Border of the control in the disabled state.                          |
| `--border-control-error`     | Border of the control in the invalid state.                           |
| `--color-disabled`           | Color of the label, helper text and border in the disabled state.     |
| `--color-focus`              | Color of the focus outline of the control.                            |
| `--color-helper-text`        | Color of the helper text and its icon.                                |
| `--color-helper-text-error`  | Color of the helper text and its icon in the invalid state.           |
| `--color-label`              | Color of the label.                                                   |
| `--color-primary-active`     | Label color when pressed.                                             |
| `--color-primary-hover`      | Label color on hover.                                                 |
| `--color-text`               | Default label color.                                                  |
| `--font-size-helper-text`    | Font size of the helper text.                                         |
| `--font-weight-helper-text`  | Font weight of the helper text.                                       |
| `--font-weight-label`        | Font weight of the label.                                             |
| `--height-control`           | Height of the round control.                                          |
| `--line-height-helper-text`  | Line height of the helper text.                                       |
| `--spacing-label`            | Space between the control and the label.                              |
| `--spacing-left-helper-text` | Left indent of the helper text.                                       |
| `--transition`               | Base transition. It is the default of the other transition variables. |
| `--transition-control`       | Transition of the control.                                            |
| `--transition-helper-text`   | Transition of the helper text.                                        |
| `--transition-label`         | Transition of the label.                                              |
| `--width-control`            | Width of the round control.                                           |


## Dependencies

### Depends on

- [scale-icon-alert-information](../icons/alert-information)
- [scale-icon-alert-error](../icons/alert-error)

### Graph
```mermaid
graph TD;
  scale-radio-button --> scale-icon-alert-information
  scale-radio-button --> scale-icon-alert-error
  style scale-radio-button fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
