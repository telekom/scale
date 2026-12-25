# scale-segmented-button-group



<!-- Auto Generated Below -->


## Overview

A row of connected buttons (segments). Use it to switch between views or to select options.
Put `scale-segment` children in the default slot. By default the user can select one segment.
Set `multiSelect` to allow more. All segments get the width of the widest segment,
or fill the container when `fullWidth` is set.

## Properties

| Property               | Attribute                | Description                                                                                                                                                                                     | Type                             | Default                                      |
| ---------------------- | ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------- | -------------------------------------------- |
| `ariaLabelTranslation` | `aria-label-translation` | (optional) `aria-label` of the group. The component replaces the template variable `$slottedSegments` with the number of segments. Change it for localization.                                  | `string`                         | `` `segment button with $slottedSegments` `` |
| `disabled`             | `disabled`               | (optional) If `true`, the component disables all child segments.                                                                                                                                | `boolean`                        | `false`                                      |
| `fullWidth`            | `full-width`             | (optional) If `true`, the segments fill the width of the container.                                                                                                                             | `boolean`                        | `false`                                      |
| `helperText`           | `helper-text`            | (optional) Error message that shows when `invalid` is true and no segment is selected.                                                                                                          | `string`                         | `'Please select an option'`                  |
| `invalid`              | `invalid`                | (optional) If `true` and no segment is selected, the component shows `helperText` as an error message.                                                                                          | `boolean`                        | `false`                                      |
| `label`                | `label`                  | (optional) Visible label above the segments.                                                                                                                                                    | `string`                         | `undefined`                                  |
| `longestButtonWidth`   | `longest-button-width`   | (optional) Not used by the component.                                                                                                                                                           | `string`                         | `undefined`                                  |
| `multiSelect`          | `multi-select`           | (optional) If `true`, the user can select more than one segment, and can clear all segments.                                                                                                    | `boolean`                        | `false`                                      |
| `selectedIndex`        | `selected-index`         | (optional) Index of the selected segment. The component sets it: `-2` when no segment is selected, `-1` when `multiSelect` is true. To select a segment, set `selected` on the `scale-segment`. | `number`                         | `undefined`                                  |
| `size`                 | `size`                   | (optional) Size of the segments. Allowed values: `small` (default), `medium`, `large`. The component sets it on all child segments.                                                             | `"large" \| "medium" \| "small"` | `'small'`                                    |
| `styles`               | `styles`                 | (optional) Injected CSS styles                                                                                                                                                                  | `string`                         | `undefined`                                  |


## Events

| Event          | Description                                                                                                                                                                                                                                                                     | Type               |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| `scale-change` | Emitted when the user changes the selection. Not emitted for changes by a script (for example when a script sets `selected`). Without `multiSelect`, it is emitted only when a segment becomes selected. `detail`: `{ segments }`, the array of child `scale-segment` elements. | `CustomEvent<any>` |


## Slots

| Slot | Description                  |
| ---- | ---------------------------- |
|      | the `scale-segment` elements |


## Shadow Parts

| Part                 | Description                                                                                                                      |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `"segmented-button"` | the wrapper with `role="group"` around the segments. It also gets the part names `small`, `medium` or `large`, and `full-width`. |


## CSS Custom Properties

| Name                 | Description                                  |
| -------------------- | -------------------------------------------- |
| `--background-color` | Background of the group.                     |
| `--height`           | Height of the group when `size` is `small`.  |
| `--height-large`     | Height of the group when `size` is `large`.  |
| `--height-medium`    | Height of the group when `size` is `medium`. |
| `--radius`           | Corner radius of the group.                  |


## Dependencies

### Depends on

- [scale-helper-text](../helper-text)

### Graph
```mermaid
graph TD;
  scale-segmented-button --> scale-helper-text
  scale-helper-text --> scale-icon-alert-information
  scale-helper-text --> scale-icon-alert-error
  scale-helper-text --> scale-icon-action-success
  style scale-segmented-button fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
