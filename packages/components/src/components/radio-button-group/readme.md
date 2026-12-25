# scale-radio-button-group



<!-- Auto Generated Below -->


## Overview

A group of radio buttons with a common label and helper text. It renders a `<fieldset>`
with the label in the `<legend>`. Put `scale-radio-button` children with the same `name`
in the default slot.

## Properties

| Property     | Attribute     | Description                                                                                                                                          | Type      | Default |
| ------------ | ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | --------- | ------- |
| `helperText` | `helper-text` | (optional) Text that shows below the group label. Use it for help or for the error message when `invalid` is true.                                   | `string`  | `''`    |
| `invalid`    | `invalid`     | (optional) If `true`, the helper text shows the error style and icon. Set `invalid` on the child radio buttons too, so that they get `aria-invalid`. | `boolean` | `false` |
| `label`      | `label`       | (optional) Label of the group. It shows in the `<legend>` of the fieldset.                                                                           | `string`  | `''`    |
| `status`     | `status`      | <span style="color:red">**[DEPRECATED]**</span> - use `invalid` in place of `status`. The value `error` shows the invalid state.<br/><br/>           | `string`  | `''`    |


## Slots

| Slot | Description                       |
| ---- | --------------------------------- |
|      | the `scale-radio-button` elements |


## Shadow Parts

| Part          | Description                                  |
| ------------- | -------------------------------------------- |
| `"base"`      | the `<fieldset>`                             |
| `"container"` | the wrapper around the slotted radio buttons |


## CSS Custom Properties

| Name                              | Description                                                             |
| --------------------------------- | ----------------------------------------------------------------------- |
| `--color-error-helper-text`       | Color of the helper text in the invalid state.                          |
| `--color-error-helper-text-hcm`   | Color of the helper text in the invalid state in high contrast mode.    |
| `--color-helper-text`             | Color of the helper text.                                               |
| `--font-size-error-helper-text`   | Font size of the helper text in the invalid state.                      |
| `--font-size-helper-text`         | Font size of the helper text.                                           |
| `--font-size-label`               | Font size of the group label. It is the default of `--font-size-title`. |
| `--font-size-title`               | Font size of the group label.                                           |
| `--font-weight-error-helper-text` | Font weight of the helper text in the invalid state.                    |
| `--font-weight-helper-text`       | Font weight of the helper text.                                         |
| `--line-height-helper-text`       | Line height of the helper text.                                         |
| `--margin-top-slotted-item`       | Space above the group and above each radio button.                      |


## Dependencies

### Depends on

- [scale-icon-alert-information](../icons/alert-information)
- [scale-icon-alert-error](../icons/alert-error)

### Graph
```mermaid
graph TD;
  scale-radio-button-group --> scale-icon-alert-information
  scale-radio-button-group --> scale-icon-alert-error
  style scale-radio-button-group fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
