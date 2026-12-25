# scale-helper-text



<!-- Auto Generated Below -->


## Overview

A short text that shows below a form field. Use it for help text or for status
messages (for example an error message). The `variant` sets the color and the icon.
Form components such as `scale-text-field` use it internally.

## Properties

| Property     | Attribute     | Description                                                                                                                                                                               | Type                                                                 | Default           |
| ------------ | ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- | ----------------- |
| `helperText` | `helper-text` | (optional) Text to show. When you set it, it replaces the content of the default slot.                                                                                                    | `string`                                                             | `undefined`       |
| `styles`     | `styles`      | (optional) Injected CSS styles                                                                                                                                                            | `string`                                                             | `undefined`       |
| `variant`    | `variant`     | (optional) Color and icon of the text. Allowed values: `neutral` (no icon), `informational` (default, info icon), `warning` (info icon), `danger` (error icon), `success` (success icon). | `"danger" \| "informational" \| "neutral" \| "success" \| "warning"` | `'informational'` |


## Slots

| Slot | Description                                                               |
| ---- | ------------------------------------------------------------------------- |
|      | the helper text. It shows only when the `helperText` property is not set. |


## Shadow Parts

| Part     | Description                                                         |
| -------- | ------------------------------------------------------------------- |
| `"base"` | the wrapper around the text and the icon. It has the variant class. |
| `"text"` | the wrapper around the text                                         |


## CSS Custom Properties

| Name                      | Description                                |
| ------------------------- | ------------------------------------------ |
| `--color-danger`          | Text color of the `danger` variant.        |
| `--color-informational`   | Text color of the `informational` variant. |
| `--color-neutral`         | Text color of the `neutral` variant.       |
| `--color-success`         | Text color of the `success` variant.       |
| `--color-warning`         | Text color of the `warning` variant.       |
| `--font-size`             | Font size of the text.                     |
| `--font-weight`           | Font weight of the text.                   |
| `--icon-size-helper-text` | Width and height of the icon.              |
| `--line-height`           | Line height of the text.                   |


## Dependencies

### Used by

 - [scale-combobox](../combobox)
 - [scale-date-picker](../date-picker)
 - [scale-dropdown](../dropdown)
 - [scale-dropdown-select](../dropdown-select)
 - [scale-segmented-button](../segmented-button)
 - [scale-text-field](../text-field)
 - [scale-textarea](../textarea)

### Depends on

- [scale-icon-alert-information](../icons/alert-information)
- [scale-icon-alert-error](../icons/alert-error)
- [scale-icon-action-success](../icons/action-success)

### Graph
```mermaid
graph TD;
  scale-helper-text --> scale-icon-alert-information
  scale-helper-text --> scale-icon-alert-error
  scale-helper-text --> scale-icon-action-success
  scale-combobox --> scale-helper-text
  scale-date-picker --> scale-helper-text
  scale-dropdown --> scale-helper-text
  scale-dropdown-select --> scale-helper-text
  scale-segmented-button --> scale-helper-text
  scale-text-field --> scale-helper-text
  scale-textarea --> scale-helper-text
  style scale-helper-text fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
