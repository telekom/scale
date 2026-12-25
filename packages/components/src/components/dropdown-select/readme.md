# scale-select



<!-- Auto Generated Below -->


## Overview

A select field that opens a list of options. Use it to select one value from a list.
Put `scale-dropdown-select-item` elements as direct children. The component reads the
children and copies them into its list (the children are not slotted).
It adds a hidden `<input>` with the `name` to the light DOM, so a native form sends the value.
Keyboard: Arrow keys, Home, End, PageUp and PageDown move in the list, Enter or Space selects,
Escape closes, and typed characters jump to a matching option.

## Properties

| Property            | Attribute             | Description                                                                                                                                         | Type                                                    | Default                    |
| ------------------- | --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- | -------------------------- |
| `allowClear`        | `allow-clear`         | (optional) If `true`, a clear icon shows when a value is selected. A click on it sets `value` to an empty string.                                   | `boolean`                                               | `false`                    |
| `ariaDetailsId`     | `aria-details-id`     | (optional) id or space separated list of ids of elements that provide or link to additional related information.                                    | `string`                                                | `undefined`                |
| `ariaLabelSelected` | `aria-label-selected` | (optional) Screen reader text after the selected option in the list. Change it for localization.                                                    | `string`                                                | `'selected'`               |
| `comboboxId`        | `combobox-id`         | (optional) `id` of the combobox element inside the shadow DOM. It is also the prefix of the label and listbox `id`s.                                | `string`                                                | `'combobox'`               |
| `disabled`          | `disabled`            | (optional) If `true`, the user can not focus or open the field.                                                                                     | `boolean`                                               | `undefined`                |
| `floatingStrategy`  | `floating-strategy`   | (optional) CSS position strategy of the list: `absolute` (default) or `fixed`. Use `fixed` when a parent with `overflow: hidden` cuts off the list. | `"absolute" \| "fixed"`                                 | `'absolute'`               |
| `hcmLabelDisabled`  | `hcm-label-disabled`  | (optional) Text that shows only in high contrast mode when the field is disabled. Change it for localization.                                       | `string`                                                | `'this field is disabled'` |
| `helperText`        | `helper-text`         | (optional) Text that shows below the field. Use it for help or for the error message when `invalid` is true.                                        | `string`                                                | `''`                       |
| `hideLabelVisually` | `hide-label-visually` | (optional) If `true`, the label is hidden visually.                                                                                                 | `boolean`                                               | `false`                    |
| `invalid`           | `invalid`             | (optional) If `true`, the field shows the invalid (error) state and sets `aria-invalid`. The helper text uses the `danger` variant.                 | `boolean`                                               | `false`                    |
| `label`             | `label`               | Visible label text. The label floats above the value when a value is selected.                                                                      | `string`                                                | `undefined`                |
| `name`              | `name`                | (optional) Name of the hidden input. The form sends the value with this name.                                                                       | `string`                                                | `undefined`                |
| `readonly`          | `readonly`            | (optional) If `true`, the user can focus the field but can not open it or change the value.                                                         | `boolean`                                               | `undefined`                |
| `transparent`       | `transparent`         | (optional) If `true`, the field has a transparent background.                                                                                       | `boolean`                                               | `undefined`                |
| `value`             | `value`               | Selected value. It is the `value` of the selected child item. It changes when the user selects or clears an option.                                 | `any`                                                   | `undefined`                |
| `variant`           | `variant`             | (optional) Variant of the helper text when `invalid` is not set. Allowed values: `informational` (default), `warning`, `danger`, `success`.         | `"danger" \| "informational" \| "success" \| "warning"` | `'informational'`          |


## Events

| Event           | Description                                                                         | Type                |
| --------------- | ----------------------------------------------------------------------------------- | ------------------- |
| `scale-blur`    | Emitted when the combobox loses focus. The list closes.                             | `CustomEvent<void>` |
| `scale-change`  | Emitted when the user selects an option or clears the value. `detail`: `{ value }`. | `CustomEvent<void>` |
| `scale-focus`   | Emitted when the combobox gets focus.                                               | `CustomEvent<void>` |
| `scale-keydown` | Emitted on each keydown on the combobox. `detail` is the `KeyboardEvent`.           | `CustomEvent<void>` |


## Shadow Parts

| Part                         | Description                                                                                                                                                                                                                            |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `"clear"`                    | the clear icon. It shows only when `allowClear` is true and a value is selected.                                                                                                                                                       |
| `"combobox"`                 | the element with `role="combobox"` that shows the selected value                                                                                                                                                                       |
| `"combobox-container"`       | the wrapper around the label, the combobox and the list                                                                                                                                                                                |
| `"combobox-value"`           | the selected value inside the combobox                                                                                                                                                                                                 |
| `"icon"`                     | the wrapper of the arrow icon                                                                                                                                                                                                          |
| `"label"`                    | the label                                                                                                                                                                                                                              |
| `"listbox"`                  | the list with `role="listbox"`                                                                                                                                                                                                         |
| `"listbox-pad"`              | the positioned wrapper of the list                                                                                                                                                                                                     |
| `"listbox-scroll-container"` | the scroll container of the list                                                                                                                                                                                                       |
| `"option"`                   | one option. It also gets the part names `current` (highlighted) and `disabled`.                                                                                                                                                        |
| `"select"`                   | the outer wrapper. It also gets the part names `open`, `disabled`, `readonly`, `transparent`, `invalid`, `animated`, `has-helper-text`, `hide-label`, `steal-focus` and `strategy-absolute` or `strategy-fixed` for the current state. |


## CSS Custom Properties

| Name                          | Description                                                           |
| ----------------------------- | --------------------------------------------------------------------- |
| `--background-combobox`       | Background of the combobox.                                           |
| `--background-disabled`       | Background in the disabled state.                                     |
| `--background-hover`          | Background of the combobox and the options on hover.                  |
| `--background-listbox`        | Background of the list.                                               |
| `--background-readonly`       | Background in the read-only state.                                    |
| `--border`                    | Border of the combobox.                                               |
| `--border-color-disabled`     | Border color in the disabled state.                                   |
| `--border-color-focus`        | Border color of the combobox on focus.                                |
| `--border-color-hover`        | Border color of the combobox on hover.                                |
| `--border-color-readonly`     | Border color in the read-only state.                                  |
| `--border-invalid`            | Border of the combobox in the invalid state.                          |
| `--box-shadow-listbox`        | Shadow of the list.                                                   |
| `--color`                     | Text color of the combobox and the options.                           |
| `--color-disabled`            | Text color in the disabled state, and of disabled options.            |
| `--color-icon`                | Color of the arrow and clear icons.                                   |
| `--color-icon-active`         | Color of the arrow icon when pressed.                                 |
| `--color-icon-hover`          | Color of the arrow icon on hover.                                     |
| `--color-label`               | Text color of the label.                                              |
| `--focus-outline`             | Focus outline of the combobox, the list and the current option.       |
| `--height`                    | Height of the combobox.                                               |
| `--height-icon`               | Height of the arrow and clear icons.                                  |
| `--max-height-listbox`        | Maximum height of the list. The list scrolls when it is higher.       |
| `--radius`                    | Corner radius of the combobox, the list and the current option.       |
| `--spacing-combobox`          | Padding of the combobox.                                              |
| `--spacing-x`                 | Horizontal indent of the label and the icons.                         |
| `--spacing-x-for-helper-text` | Space between the field and the helper text.                          |
| `--transform-label`           | Position of the label when no value is selected.                      |
| `--transform-label-animated`  | Position of the label when a value is selected.                       |
| `--transition`                | Base transition. It is the default of the other transition variables. |
| `--transition-combobox`       | Transition of the combobox.                                           |
| `--transition-icon`           | Transition of the icons.                                              |
| `--transition-label`          | Transition of the floating label.                                     |
| `--z-index-label`             | `z-index` of the label.                                               |
| `--z-index-listbox`           | `z-index` of the list.                                                |


## Dependencies

### Used by

 - [scale-data-grid](../data-grid)

### Depends on

- [scale-icon-action-checkmark](../icons/action-checkmark)
- [scale-icon-action-close](../icons/action-close)
- [scale-icon-navigation-collapse-up](../icons/navigation-collapse-up)
- [scale-icon-navigation-collapse-down](../icons/navigation-collapse-down)
- [scale-helper-text](../helper-text)

### Graph
```mermaid
graph TD;
  scale-dropdown-select --> scale-icon-action-checkmark
  scale-dropdown-select --> scale-icon-action-close
  scale-dropdown-select --> scale-icon-navigation-collapse-up
  scale-dropdown-select --> scale-icon-navigation-collapse-down
  scale-dropdown-select --> scale-helper-text
  scale-helper-text --> scale-icon-alert-information
  scale-helper-text --> scale-icon-alert-error
  scale-helper-text --> scale-icon-action-success
  scale-data-grid --> scale-dropdown-select
  style scale-dropdown-select fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
