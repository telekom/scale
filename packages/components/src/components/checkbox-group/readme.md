# scale-checkbox-group



<!-- Auto Generated Below -->


## Overview

A group of checkboxes with a parent checkbox that selects or clears all children.
Put `scale-checkbox` children in the default slot. The parent checkbox shows the
indeterminate state when only some children are checked. Disabled children do not change.
The component has no shadow DOM.

## Properties

| Property                 | Attribute                   | Description                                                                                                                                                                                                                        | Type      | Default          |
| ------------------------ | --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- | ---------------- |
| `ariaLabelCheckboxGroup` | `aria-label-checkbox-group` | (optional) Accessible name of the group. It is the hidden legend and the first part of the `aria-label` of the parent checkbox. If not set, `label` is used. Use it in place of the deprecated `aria-label` attribute on the host. | `string`  | `undefined`      |
| `helperText`             | `helper-text`               | (optional) Text that shows below the parent checkbox. Use it for help or for the error message when `invalid` is true.                                                                                                             | `string`  | `undefined`      |
| `inputId`                | `input-id`                  | (optional) `id` of the native input of the parent checkbox.                                                                                                                                                                        | `string`  | `undefined`      |
| `invalid`                | `invalid`                   | (optional) If `true`, the parent checkbox shows the invalid (error) state.                                                                                                                                                         | `boolean` | `false`          |
| `label`                  | `label`                     | (optional) Label of the parent checkbox. It is also the hidden legend of the fieldset.                                                                                                                                             | `string`  | `''`             |
| `name`                   | `name`                      | (optional) Name of the native input of the parent checkbox.                                                                                                                                                                        | `string`  | `undefined`      |
| `selectText`             | `select-text`               | (optional) Text added to the `aria-label` of the parent checkbox when not all children are checked. Change it for localization.                                                                                                    | `string`  | `'Select all'`   |
| `status`                 | `status`                    | <span style="color:red">**[DEPRECATED]**</span> - use `invalid` in place of `status`.<br/><br/>                                                                                                                                    | `string`  | `''`             |
| `styles`                 | `styles`                    | (optional) Injected CSS styles                                                                                                                                                                                                     | `string`  | `undefined`      |
| `unselectText`           | `unselect-text`             | (optional) Text added to the `aria-label` of the parent checkbox when all children are checked. Change it for localization.                                                                                                        | `string`  | `'Unselect all'` |
| `value`                  | `value`                     | (optional) Value of the native input of the parent checkbox.                                                                                                                                                                       | `string`  | `''`             |


## Slots

| Slot | Description                         |
| ---- | ----------------------------------- |
|      | the child `scale-checkbox` elements |


## Shadow Parts

| Part                | Description                                                     |
| ------------------- | --------------------------------------------------------------- |
| `"fieldset"`        | the `<fieldset>` that wraps the child checkboxes                |
| `"parent-checkbox"` | the parent `scale-checkbox` that selects or clears all children |


## CSS Custom Properties

| Name                         | Description                             |
| ---------------------------- | --------------------------------------- |
| `--spacing-left-container`   | Left indent of the child checkboxes.    |
| `--spacing-top-slotted-item` | Space above each checkbox in the group. |


## Dependencies

### Depends on

- [scale-checkbox](../checkbox)

### Graph
```mermaid
graph TD;
  scale-checkbox-group --> scale-checkbox
  scale-checkbox --> scale-icon-action-minus
  scale-checkbox --> scale-icon-action-checkmark
  scale-checkbox --> scale-icon-alert-information
  scale-checkbox --> scale-icon-alert-error
  style scale-checkbox-group fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
