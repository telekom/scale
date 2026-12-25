# scale-textarea



<!-- Auto Generated Below -->


## Overview

A multi-line text input with a floating label, helper text and an optional character counter.
Use it for long text, for example comments or messages. For one line, use `scale-text-field`.
The component has no shadow DOM.

## Properties

| Property            | Attribute             | Description                                                                                                                                 | Type                                                    | Default           |
| ------------------- | --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- | ----------------- |
| `ariaDetailsId`     | `aria-details-id`     | (optional) id or space separated list of ids of elements that provide or link to additional related information.                            | `string`                                                | `undefined`       |
| `cols`              | `cols`                | (optional) Visible width in characters (`cols`).                                                                                            | `number`                                                | `undefined`       |
| `counter`           | `counter`             | (optional) If `true`, a counter below the textarea shows the number of characters and `maxLength`.                                          | `boolean`                                               | `undefined`       |
| `dataQa`            | `data-qa`             | (optional) data-qa attribute for e2e testing                                                                                                | `string`                                                | `undefined`       |
| `disabled`          | `disabled`            | (optional) If `true`, the user can not focus or change the textarea.                                                                        | `boolean`                                               | `undefined`       |
| `helperText`        | `helper-text`         | (optional) Text that shows below the textarea. Use it for help or for the error message when `invalid` is true.                             | `string`                                                | `''`              |
| `hideLabelVisually` | `hide-label-visually` | (optional) If `true`, the label is hidden visually. Screen readers still read it.                                                           | `boolean`                                               | `undefined`       |
| `inputAutofocus`    | `input-autofocus`     | (optional) If `true`, the textarea gets focus when the page loads (`autofocus`).                                                            | `boolean`                                               | `undefined`       |
| `inputId`           | `input-id`            | (optional) `id` of the native textarea. If not set, the component makes a unique id.                                                        | `string`                                                | `undefined`       |
| `invalid`           | `invalid`             | (optional) If `true`, the textarea shows the invalid (error) state and sets `aria-invalid`. The helper text uses the `danger` variant.      | `boolean`                                               | `false`           |
| `label`             | `label`               | (optional) Visible label text. The label floats above the text when the textarea has focus or a value.                                      | `string`                                                | `''`              |
| `maxLength`         | `max-length`          | (optional) Maximum number of characters (`maxlength`). The counter shows it.                                                                | `number`                                                | `undefined`       |
| `minLength`         | `min-length`          | (optional) Minimum number of characters (`minlength`) for form validation.                                                                  | `number`                                                | `undefined`       |
| `name`              | `name`                | (optional) Name of the native textarea. The form sends the value with this name.                                                            | `string`                                                | `''`              |
| `placeholder`       | `placeholder`         | (optional) Placeholder text.                                                                                                                | `string`                                                | `''`              |
| `readonly`          | `readonly`            | (optional) If `true`, the user can focus and copy the text, but can not change it.                                                          | `boolean`                                               | `undefined`       |
| `required`          | `required`            | (optional) If `true`, the textarea is required for form validation.                                                                         | `boolean`                                               | `undefined`       |
| `resize`            | `resize`              | (optional) CSS `resize` of the textarea. Allowed values: `unset`, `none`, `vertical`, `horizontal`.                                         | `"horizontal" \| "none" \| "unset" \| "vertical"`       | `undefined`       |
| `rows`              | `rows`                | (optional) Visible number of text lines (`rows`).                                                                                           | `number`                                                | `undefined`       |
| `status`            | `status`              | <span style="color:red">**[DEPRECATED]**</span> - use `invalid` in place of `status`. The value `error` shows the invalid state.<br/><br/>  | `string`                                                | `''`              |
| `styles`            | `styles`              | (optional) Injected CSS styles                                                                                                              | `string`                                                | `undefined`       |
| `transparent`       | `transparent`         | (optional) If `true`, the textarea has a transparent background.                                                                            | `boolean`                                               | `undefined`       |
| `value`             | `value`               | (optional) Value of the textarea. It changes when the user types.                                                                           | `number \| string`                                      | `''`              |
| `variant`           | `variant`             | (optional) Variant of the helper text when `invalid` is not set. Allowed values: `informational` (default), `warning`, `danger`, `success`. | `"danger" \| "informational" \| "success" \| "warning"` | `'informational'` |


## Events

| Event           | Description                                                                                            | Type                                  |
| --------------- | ------------------------------------------------------------------------------------------------------ | ------------------------------------- |
| `scale-blur`    | Emitted when the input loses focus.                                                                    | `CustomEvent<void>`                   |
| `scale-change`  | Emitted on each input and on the native `change` event. `detail`: `{ value }` (the value as a string). | `CustomEvent<InputChangeEventDetail>` |
| `scale-focus`   | Emitted when the input has focus.                                                                      | `CustomEvent<void>`                   |
| `scale-input`   | Emitted on each input (each typed character). `detail` is the native input event.                      | `CustomEvent<KeyboardEvent>`          |
| `scale-keydown` | Emitted on keydown in the textarea. `detail` is the `KeyboardEvent`.                                   | `CustomEvent<KeyboardEvent>`          |


## CSS Custom Properties

| Name                          | Description                                                           |
| ----------------------------- | --------------------------------------------------------------------- |
| `--background-color-disabled` | Background in the disabled state.                                     |
| `--background-color-hover`    | Background on hover.                                                  |
| `--background-readonly`       | Background in the read-only state.                                    |
| `--border`                    | Border of the textarea.                                               |
| `--border-color-disabled`     | Border color in the disabled state.                                   |
| `--border-color-focus`        | Border color on focus.                                                |
| `--border-color-hover`        | Border color on hover.                                                |
| `--border-color-readonly`     | Border color in the read-only state.                                  |
| `--border-error`              | Border of the textarea in the invalid state.                          |
| `--color-counter-error`       | Color of the counter in the invalid state.                            |
| `--color-disabled`            | Text color in the disabled state.                                     |
| `--color-label`               | Color of the label.                                                   |
| `--color-label-readonly`      | Color of the label and text in the read-only state.                   |
| `--color-meta`                | Text color of the value, the helper text area and the counter.        |
| `--color-meta-error`          | Color of the counter in the invalid state.                            |
| `--color-placeholder`         | Color of the placeholder.                                             |
| `--focus-outline`             | Focus outline of the textarea.                                        |
| `--radius`                    | Corner radius of the textarea.                                        |
| `--spacing-control`           | Padding of the textarea.                                              |
| `--spacing-top-control`       | Space above the text, below the label.                                |
| `--spacing-x-control`         | Horizontal indent of the label.                                       |
| `--spacing-y-meta`            | Space above the helper text and the counter.                          |
| `--transition`                | Base transition. It is the default of the other transition variables. |
| `--transition-control`        | Transition of the textarea.                                           |
| `--transition-counter`        | Transition of the counter.                                            |
| `--transition-label`          | Transition of the floating label.                                     |
| `--transition-placeholder`    | Transition of the placeholder.                                        |
| `--z-index-label`             | `z-index` of the label.                                               |


## Dependencies

### Depends on

- [scale-helper-text](../helper-text)

### Graph
```mermaid
graph TD;
  scale-textarea --> scale-helper-text
  scale-helper-text --> scale-icon-alert-information
  scale-helper-text --> scale-icon-alert-error
  scale-helper-text --> scale-icon-action-success
  style scale-textarea fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
