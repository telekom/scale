# scale-checkbox



<!-- Auto Generated Below -->


## Overview

A checkbox with a label. Use it to select or clear one option, or to agree to a statement.
It supports a checked, an indeterminate (mixed) and an invalid state.
To group many checkboxes, put them in a `scale-checkbox-group`.
The component has no shadow DOM.

## Properties

| Property            | Attribute             | Description                                                                                                                                                                    | Type      | Default     |
| ------------------- | --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------- | ----------- |
| `ariaDetailsId`     | `aria-details-id`     | (optional) id or space separated list of ids of elements that provide or link to additional related information.                                                               | `string`  | `undefined` |
| `ariaLabelCheckbox` | `aria-label-checkbox` | (optional) Accessible name of the input (`aria-label`). Use it when the visible label is not sufficient. Use it in place of the deprecated `aria-label` attribute on the host. | `string`  | `undefined` |
| `checked`           | `checked`             | (optional) If `true`, the checkbox is checked. It changes when the user clicks it.                                                                                             | `boolean` | `false`     |
| `dataQa`            | `data-qa`             | (optional) data-qa attribute for e2e testing                                                                                                                                   | `string`  | `undefined` |
| `disabled`          | `disabled`            | (optional) If `true`, the user can not change the checkbox.                                                                                                                    | `boolean` | `false`     |
| `helperText`        | `helper-text`         | (optional) Text that shows below the checkbox. Use it for help or for the error message when `invalid` is true.                                                                | `string`  | `undefined` |
| `hideLabel`         | `hide-label`          | (optional) If `true`, the label is hidden visually. Screen readers still read it.                                                                                              | `boolean` | `false`     |
| `indeterminate`     | `indeterminate`       | (optional) If `true`, the checkbox shows the mixed state (minus icon, `aria-checked="mixed"`). A click sets `checked` to `true` and `indeterminate` to `false`.                | `boolean` | `false`     |
| `inputId`           | `input-id`            | (optional) `id` of the native input. If not set, the component makes a unique id.                                                                                              | `string`  | `undefined` |
| `invalid`           | `invalid`             | (optional) If `true`, the checkbox shows the invalid (error) state and sets `aria-invalid`. Use `helperText` to tell the user why.                                             | `boolean` | `false`     |
| `label`             | `label`               | (optional) Visible label text. If empty, the content of the default slot is the label.                                                                                         | `string`  | `''`        |
| `name`              | `name`                | (optional) Name of the native input. The form sends the value with this name.                                                                                                  | `string`  | `undefined` |
| `required`          | `required`            | (optional) If `true`, the native input is required for form validation.                                                                                                        | `boolean` | `undefined` |
| `status`            | `status`              | <span style="color:red">**[DEPRECATED]**</span> - use `invalid` in place of `status`. The value `error` shows the invalid state.<br/><br/>                                     | `string`  | `''`        |
| `styles`            | `styles`              | (optional) Injected CSS styles                                                                                                                                                 | `string`  | `undefined` |
| `value`             | `value`               | (optional) Value that the form sends when the checkbox is checked. Default: `on`.                                                                                              | `string`  | `'on'`      |


## Events

| Event          | Description                                                                                          | Type               |
| -------------- | ---------------------------------------------------------------------------------------------------- | ------------------ |
| `scale-change` | Emitted when the user changes the checkbox. `detail`: `{ checked, indeterminate, value, disabled }`. | `CustomEvent<any>` |


## Slots

| Slot | Description                                                      |
| ---- | ---------------------------------------------------------------- |
|      | label content. It shows only when the `label` property is empty. |


## Shadow Parts

| Part            | Description                                                                               |
| --------------- | ----------------------------------------------------------------------------------------- |
| `"checkbox"`    | the visible box                                                                           |
| `"container"`   | the `<label>` that wraps the box and the label text                                       |
| `"helper-text"` | the wrapper around the helper text and its icon                                           |
| `"icon"`        | the checkmark or minus icon. It shows only when the checkbox is checked or indeterminate. |
| `"input"`       | the native `<input type="checkbox">`. It is visually hidden.                              |
| `"label"`       | the wrapper around the label text                                                         |


## CSS Custom Properties

| Name                            | Description                                                                           |
| ------------------------------- | ------------------------------------------------------------------------------------- |
| `--border-width-control`        | Border width of the box.                                                              |
| `--color-disabled`              | Text color of the label and helper text in the disabled state.                        |
| `--color-error`                 | Color of the box border in the invalid state.                                         |
| `--color-focus`                 | Color of the focus outline around the box.                                            |
| `--color-helper-text`           | Color of the helper text and its icon (not in the invalid state).                     |
| `--color-icon-checked-active`   | Color of the checkmark and minus icon.                                                |
| `--color-icon-checked-disabled` | Color of the icon when the checkbox is checked and disabled.                          |
| `--color-primary-active`        | Label color when the user presses a checked checkbox.                                 |
| `--color-primary-hover`         | Label color on hover.                                                                 |
| `--color-text`                  | Text color of the component.                                                          |
| `--font-size-helper-text`       | Font size of the helper text.                                                         |
| `--font-weight-helper-text`     | Font weight of the helper text.                                                       |
| `--font-weight-label`           | Font weight of the label.                                                             |
| `--height-control`              | Height of the box.                                                                    |
| `--height-icon`                 | Height of the icon.                                                                   |
| `--line-height-helper-text`     | Line height of the helper text.                                                       |
| `--radius-control`              | Corner radius of the box.                                                             |
| `--spacing-control`             | Part of the left indent of the helper text.                                           |
| `--spacing-x`                   | Space between the box and the label. Also part of the left indent of the helper text. |
| `--stroke-width`                | Stroke width of the icon. You can also set `--stroke-width-checkbox`.                 |
| `--transition`                  | Transition of the box, icon, label and helper text.                                   |
| `--width-control`               | Width of the box.                                                                     |
| `--width-icon`                  | Width of the icon.                                                                    |


## Dependencies

### Used by

 - [scale-checkbox-group](../checkbox-group)
 - [scale-data-grid](../data-grid)

### Depends on

- [scale-icon-action-minus](../icons/action-minus)
- [scale-icon-action-checkmark](../icons/action-checkmark)
- [scale-icon-alert-information](../icons/alert-information)
- [scale-icon-alert-error](../icons/alert-error)

### Graph
```mermaid
graph TD;
  scale-checkbox --> scale-icon-action-minus
  scale-checkbox --> scale-icon-action-checkmark
  scale-checkbox --> scale-icon-alert-information
  scale-checkbox --> scale-icon-alert-error
  scale-checkbox-group --> scale-checkbox
  scale-data-grid --> scale-checkbox
  style scale-checkbox fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
