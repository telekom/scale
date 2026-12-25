# scale-text-field

<!-- Auto Generated Below -->


## Overview

A single-line text input with a floating label, helper text and an optional character counter.
Use it for short text, email, password, numbers and other native input types (see `type`).
For multi-line text, use `scale-textarea`. The component has no shadow DOM.

## Properties

| Property                 | Attribute                 | Description                                                                                                                                                                                       | Type                                                                                                                                     | Default           |
| ------------------------ | ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| `ariaDetailedId`         | `aria-detailed-id`        | (optional) id or space separated list of ids of elements that provide or link to additional related information.                                                                                  | `string`                                                                                                                                 | `undefined`       |
| `counter`                | `counter`                 | (optional) If `true`, a counter below the input shows the number of characters and `maxLength`.                                                                                                   | `boolean`                                                                                                                                | `undefined`       |
| `dataQa`                 | `data-qa`                 | (optional) data-qa attribute for e2e testing                                                                                                                                                      | `string`                                                                                                                                 | `undefined`       |
| `disabled`               | `disabled`                | (optional) If `true`, the user can not focus or change the input.                                                                                                                                 | `boolean`                                                                                                                                | `undefined`       |
| `experimentalControlled` | `experimental-controlled` | (optional) If `true`, the input shows only the `value` property, not the user's typing. Use it for controlled components in React: update `value` in the `scale-input` or `scale-change` handler. | `boolean`                                                                                                                                | `false`           |
| `helperText`             | `helper-text`             | (optional) Text that shows below the input. Use it for help or for the error message when `invalid` is true.                                                                                      | `string`                                                                                                                                 | `''`              |
| `hideLabelVisually`      | `hide-label-visually`     | (optional) If `true`, the label is hidden visually. Screen readers still read it.                                                                                                                 | `boolean`                                                                                                                                | `false`           |
| `inputAutocomplete`      | `input-autocomplete`      | (optional) Value of the `autocomplete` attribute, for example `email` or `off`.                                                                                                                   | `string`                                                                                                                                 | `undefined`       |
| `inputAutofocus`         | `input-autofocus`         | (optional) If `true`, the input gets focus when the page loads (`autofocus`).                                                                                                                     | `boolean`                                                                                                                                | `undefined`       |
| `inputId`                | `input-id`                | (optional) `id` of the native input. If not set, the component makes a unique id.                                                                                                                 | `string`                                                                                                                                 | `undefined`       |
| `inputModeType`          | `input-mode-type`         | (optional) `inputmode` of the native input. It tells mobile devices which virtual keyboard to show.                                                                                               | `"decimal" \| "email" \| "none" \| "numeric" \| "search" \| "tel" \| "text" \| "url"`                                                    | `'text'`          |
| `invalid`                | `invalid`                 | (optional) If `true`, the input shows the invalid (error) state and sets `aria-invalid`. The helper text uses the `danger` variant.                                                               | `boolean`                                                                                                                                | `false`           |
| `label`                  | `label`                   | Visible label text. The label floats above the value when the input has focus or a value.                                                                                                         | `string`                                                                                                                                 | `''`              |
| `list`                   | `list`                    | (optional) `id` of a `<datalist>` with suggestions (`list` attribute).                                                                                                                            | `string`                                                                                                                                 | `undefined`       |
| `max`                    | `max`                     | (optional) define the numeric maximum value of input types such as month, date, time                                                                                                              | `number`                                                                                                                                 | `undefined`       |
| `maxLength`              | `max-length`              | (optional) Maximum number of characters (`maxlength`). The counter shows it.                                                                                                                      | `number`                                                                                                                                 | `undefined`       |
| `min`                    | `min`                     | (optional) defines the numeric minimum value of input types such as month, date, time                                                                                                             | `number`                                                                                                                                 | `undefined`       |
| `minLength`              | `min-length`              | (optional) Minimum number of characters (`minlength`) for form validation.                                                                                                                        | `number`                                                                                                                                 | `undefined`       |
| `name`                   | `name`                    | (optional) Name of the native input. The form sends the value with this name.                                                                                                                     | `string`                                                                                                                                 | `''`              |
| `placeholder`            | `placeholder`             | (optional) Placeholder text. It does not show when `readonly` is true.                                                                                                                            | `string`                                                                                                                                 | `''`              |
| `readonly`               | `readonly`                | (optional) If `true`, the user can focus and copy the value, but can not change it.                                                                                                               | `boolean`                                                                                                                                | `undefined`       |
| `required`               | `required`                | (optional) If `true`, the input is required for form validation.                                                                                                                                  | `boolean`                                                                                                                                | `undefined`       |
| `size`                   | `size`                    | <span style="color:red">**[DEPRECATED]**</span> - it has no effect. Use CSS overrides (for example `--height`) for a small version.<br/><br/>                                                     | `string`                                                                                                                                 | `undefined`       |
| `status`                 | `status`                  | <span style="color:red">**[DEPRECATED]**</span> - use `invalid` in place of `status`. The value `error` shows the invalid state.<br/><br/>                                                        | `string`                                                                                                                                 | `''`              |
| `step`                   | `step`                    | (optional) Interval between valid values (`step`). It is used only for the types `number`, `date`, `month`, `week`, `time` and `datetime-local`.                                                  | `string`                                                                                                                                 | `'1'`             |
| `styles`                 | `styles`                  | (optional) Injected CSS styles                                                                                                                                                                    | `string`                                                                                                                                 | `undefined`       |
| `transparent`            | `transparent`             | (optional) If `true`, the input has a transparent background.                                                                                                                                     | `boolean`                                                                                                                                | `undefined`       |
| `type`                   | `type`                    | (optional) Type of the native input. Allowed values: `text` (default), `email`, `hidden`, `number`, `password`, `tel`, `date`, `month`, `week`, `time`, `datetime-local`, `url`.                  | `"date" \| "datetime-local" \| "email" \| "hidden" \| "month" \| "number" \| "password" \| "tel" \| "text" \| "time" \| "url" \| "week"` | `'text'`          |
| `value`                  | `value`                   | (optional) Value of the input. It changes when the user types.                                                                                                                                    | `number \| string`                                                                                                                       | `''`              |
| `variant`                | `variant`                 | (optional) Variant of the border and helper text when `invalid` is not set. Allowed values: `informational` (default), `warning`, `danger`, `success`.                                            | `"danger" \| "informational" \| "success" \| "warning"`                                                                                  | `'informational'` |


## Events

| Event           | Description                                                                                            | Type                                  |
| --------------- | ------------------------------------------------------------------------------------------------------ | ------------------------------------- |
| `scale-blur`    | Emitted when the input loses focus.                                                                    | `CustomEvent<void>`                   |
| `scale-change`  | Emitted on each input and on the native `change` event. `detail`: `{ value }` (the value as a string). | `CustomEvent<InputChangeEventDetail>` |
| `scale-focus`   | Emitted when the input has focus.                                                                      | `CustomEvent<void>`                   |
| `scale-input`   | Emitted on each input (each typed character). `detail` is the native input event.                      | `CustomEvent<KeyboardEvent>`          |
| `scale-keydown` | Emitted on keydown in the input. `detail` is the `KeyboardEvent`.                                      | `CustomEvent<KeyboardEvent>`          |


## CSS Custom Properties

| Name                          | Description                                                                 |
| ----------------------------- | --------------------------------------------------------------------------- |
| `--background-color-disabled` | Background in the disabled state.                                           |
| `--background-color-hover`    | Background of the input on hover.                                           |
| `--background-control`        | Background of the input.                                                    |
| `--background-readonly`       | Background in the read-only state.                                          |
| `--border`                    | Border of the input.                                                        |
| `--border-color-disabled`     | Border color in the disabled state.                                         |
| `--border-color-focus`        | Border color of the input on focus.                                         |
| `--border-color-hover`        | Border color of the input on hover.                                         |
| `--border-error`              | Border of the input in the invalid state (`invalid` or `variant="danger"`). |
| `--border-success`            | Border of the input when `variant` is `success`.                            |
| `--border-warning`            | Border of the input when `variant` is `warning`.                            |
| `--color-counter-error`       | Color of the counter in the invalid state.                                  |
| `--color-disabled`            | Text color in the disabled state.                                           |
| `--color-helper-text`         | Color of the `informational` helper text.                                   |
| `--color-helper-text-error`   | Color of the helper text in the invalid state.                              |
| `--color-helper-text-neutral` | Color of the `neutral` helper text.                                         |
| `--color-helper-text-success` | Color of the `success` helper text.                                         |
| `--color-helper-text-warning` | Color of the `warning` helper text.                                         |
| `--color-label`               | Color of the label.                                                         |
| `--color-label-readonly`      | Color of the label and value in the read-only state.                        |
| `--color-meta`                | Text color of the input value, the helper text area and the counter.        |
| `--color-meta-error`          | Color of the counter and the helper text in the invalid state.              |
| `--color-placeholder`         | Color of the placeholder.                                                   |
| `--focus-outline`             | Focus outline of the input.                                                 |
| `--font-size-helper-text`     | Font size of the helper text.                                               |
| `--font-weight-helper-text`   | Font weight of the helper text.                                             |
| `--height`                    | Height of the input.                                                        |
| `--helper-text-icon-size`     | Size of the helper text icon.                                               |
| `--line-height-helper-text`   | Line height of the helper text.                                             |
| `--margin-bottom-control`     | Space below the input when it has a helper text.                            |
| `--min-height`                | Minimum height of the input.                                                |
| `--radius`                    | Corner radius of the input.                                                 |
| `--spacing-control`           | Padding of the input.                                                       |
| `--spacing-x`                 | Horizontal indent of the label.                                             |
| `--spacing-y-meta`            | Space above the helper text and the counter.                                |
| `--transition`                | Base transition. It is the default of the other transition variables.       |
| `--transition-control`        | Transition of the input.                                                    |
| `--transition-counter`        | Transition of the counter.                                                  |
| `--transition-label`          | Transition of the floating label.                                           |
| `--transition-placeholder`    | Transition of the placeholder.                                              |
| `--z-index-label`             | `z-index` of the label.                                                     |


## Dependencies

### Used by

 - [scale-data-grid](../data-grid)

### Depends on

- [scale-helper-text](../helper-text)

### Graph
```mermaid
graph TD;
  scale-text-field --> scale-helper-text
  scale-helper-text --> scale-icon-alert-information
  scale-helper-text --> scale-icon-alert-error
  scale-helper-text --> scale-icon-action-success
  scale-data-grid --> scale-text-field
  style scale-text-field fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
