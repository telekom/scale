# scale-combobox



<!-- Auto Generated Below -->


## Overview

A text input with a list of options that filters while the user types.
Use it when the user can select one value from a long list of strings, or type a
custom value (set `allowCustom`). Set the options with the `options` property (array of strings).
The list opens on focus and on arrow keys. Enter selects the highlighted option, Escape closes the list.

## Properties

| Property              | Attribute                | Description                                                                                                                                                                                                                              | Type                                         | Default                                      |
| --------------------- | ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- | -------------------------------------------- |
| `allowCustom`         | `allow-custom`           | (optional) If `true`, the user can enter a value that is not in `options`. The value is set on Enter or on blur. Default: `false`.                                                                                                       | `boolean`                                    | `false`                                      |
| `dataQa`              | `data-qa`                | (optional) data-qa attribute for automated testing                                                                                                                                                                                       | `string`                                     | `undefined`                                  |
| `disabled`            | `disabled`               | (optional) If `true`, the user can not use the combobox.                                                                                                                                                                                 | `boolean`                                    | `false`                                      |
| `filterFunction`      | --                       | (optional) Function that decides if an option shows for the typed text: `(option: string, query: string) => boolean`. If not set, the component shows options that contain the text (case-insensitive). Set it as a JavaScript property. | `(option: string, query: string) => boolean` | `undefined`                                  |
| `helperText`          | `helper-text`            | (optional) Text that shows below the combobox. Use it for help or for the error message when `invalid` is true.                                                                                                                          | `string`                                     | `''`                                         |
| `inputAriaLabel`      | `input-aria-label`       | (optional) Accessible name of the input (`aria-label`). Use it when there is no visible `label`.                                                                                                                                         | `string`                                     | `undefined`                                  |
| `inputAriaLabelledBy` | `input-aria-labelled-by` | (optional) `id` or space-separated `id`s of external elements that label the input (`aria-labelledby`).                                                                                                                                  | `string`                                     | `undefined`                                  |
| `inputId`             | `input-id`               | (optional) `id` of the native input. If not set, the component makes a unique id.                                                                                                                                                        | `string`                                     | `` `combobox-input-${generateUniqueId()}` `` |
| `invalid`             | `invalid`                | (optional) If `true`, the combobox shows the invalid (error) state and sets `aria-invalid`. The helper text uses the `danger` variant.                                                                                                   | `boolean`                                    | `false`                                      |
| `label`               | `label`                  | (optional) Visible label text. The label floats above the value when the input has focus or a value.                                                                                                                                     | `string`                                     | `''`                                         |
| `options`             | --                       | Options of the list, as an array of strings. Set it as a JavaScript property, not as an HTML attribute.                                                                                                                                  | `string[]`                                   | `[]`                                         |
| `placeholder`         | `placeholder`            | (optional) Placeholder text of the input.                                                                                                                                                                                                | `string`                                     | `''`                                         |
| `required`            | `required`               | (optional) If `true`, the native input is required for form validation.                                                                                                                                                                  | `boolean`                                    | `false`                                      |
| `styles`              | `styles`                 | (optional) Injected CSS styles                                                                                                                                                                                                           | `string`                                     | `undefined`                                  |
| `value`               | `value`                  | (optional) Selected value. It changes when the user selects an option, or commits a custom value when `allowCustom` is true.                                                                                                             | `string`                                     | `''`                                         |


## Events

| Event          | Description                                                                                                                | Type                                     |
| -------------- | -------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| `scale-change` | Emitted when the value changes: when the user selects an option, or commits a custom value. `detail`: `{ value: string }`. | `CustomEvent<ComboboxChangeEventDetail>` |


## Shadow Parts

| Part                   | Description                                                                                     |
| ---------------------- | ----------------------------------------------------------------------------------------------- |
| `"combobox"`           | the native `<input>` with `role="combobox"`                                                     |
| `"combobox-container"` | the outer wrapper of the component                                                              |
| `"label"`              | the `<label>`. It shows only when `label` is set.                                               |
| `"listbox"`            | the option list with `role="listbox"`                                                           |
| `"listbox-pad"`        | the positioned wrapper of the option list. It shows only when the list is open and has options. |
| `"option"`             | one option in the list                                                                          |


## CSS Custom Properties

| Name                              | Description                                                            |
| --------------------------------- | ---------------------------------------------------------------------- |
| `--background-disabled`           | Background of the disabled input.                                      |
| `--background-hover`              | Background of the input on hover.                                      |
| `--background-listbox`            | Background of the option list.                                         |
| `--background-option-highlighted` | Background of the highlighted or hovered option.                       |
| `--border`                        | Border of the input and the option list.                               |
| `--border-color-disabled`         | Border color of the disabled input.                                    |
| `--border-color-focus`            | Border color of the input on focus.                                    |
| `--border-color-hover`            | Border color of the input on hover.                                    |
| `--border-invalid`                | Border of the input in the invalid state.                              |
| `--box-shadow-listbox`            | Shadow of the option list.                                             |
| `--color`                         | Text color of the input and the options.                               |
| `--color-disabled`                | Text color of the disabled input.                                      |
| `--color-label`                   | Text color of the label.                                               |
| `--color-option-highlighted`      | Text color of the highlighted or hovered option.                       |
| `--focus-outline`                 | Focus outline of the input.                                            |
| `--height`                        | Height of the input.                                                   |
| `--max-height-listbox`            | Maximum height of the option list. The list scrolls when it is higher. |
| `--radius`                        | Corner radius of the input and the option list.                        |
| `--spacing-control`               | Padding of the input.                                                  |
| `--spacing-x`                     | Left indent of the label, and horizontal padding of the options.       |
| `--transition`                    | Transition of the input, placeholder and options.                      |
| `--transition-label`              | Transition of the floating label.                                      |
| `--z-index-label`                 | `z-index` of the label.                                                |
| `--z-index-listbox`               | `z-index` of the option list.                                          |


## Dependencies

### Depends on

- [scale-helper-text](../helper-text)

### Graph
```mermaid
graph TD;
  scale-combobox --> scale-helper-text
  scale-helper-text --> scale-icon-alert-information
  scale-helper-text --> scale-icon-alert-error
  scale-helper-text --> scale-icon-action-success
  style scale-combobox fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
