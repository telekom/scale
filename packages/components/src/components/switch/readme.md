# scale-switch



<!-- Auto Generated Below -->


## Overview

An on/off switch with a label. Use it for a setting that takes effect at once.
It is a native checkbox with the switch style. The component has no shadow DOM.

## Properties

| Property   | Attribute  | Description                                                                                          | Type                 | Default     |
| ---------- | ---------- | ---------------------------------------------------------------------------------------------------- | -------------------- | ----------- |
| `checked`  | `checked`  | (optional) If `true`, the switch is on. It changes when the user clicks the switch.                  | `boolean`            | `false`     |
| `dataQa`   | `data-qa`  | (optional) data-qa attribute for e2e testing                                                         | `string`             | `undefined` |
| `disabled` | `disabled` | (optional) If `true`, the user can not change the switch.                                            | `boolean`            | `false`     |
| `inputId`  | `input-id` | (optional) `id` of the native checkbox. If not set, the component makes a unique id.                 | `string`             | `undefined` |
| `label`    | `label`    | (optional) Visible label text after the switch. It is the accessible name of the checkbox.           | `string`             | `undefined` |
| `name`     | `name`     | (optional) Name of the native checkbox. The form sends `on` with this name when the switch is on.    | `string`             | `undefined` |
| `size`     | `size`     | (optional) Size of the switch. Allowed values: `small` (42 x 24px) and `large` (56 x 32px, default). | `"large" \| "small"` | `'large'`   |
| `styles`   | `styles`   | (optional) Injected CSS styles                                                                       | `string`             | `undefined` |


## Events

| Event          | Description                                                                                         | Type               |
| -------------- | --------------------------------------------------------------------------------------------------- | ------------------ |
| `scale-change` | Emitted when the user changes the switch. `detail`: `{ value: boolean }` (the new `checked` state). | `CustomEvent<any>` |


## CSS Custom Properties

| Name                    | Description                                                                                                |
| ----------------------- | ---------------------------------------------------------------------------------------------------------- |
| `--color-label`         | Color of the label.                                                                                        |
| `--font-io-text`        | Font of the I/0 text in the track (`small` size).                                                          |
| `--font-label`          | Font of the label.                                                                                         |
| `--height`              | Height of the switch. The `large` size sets its own value, so this override works only for `size="small"`. |
| `--offset`              | Space between the thumb and the edge of the track.                                                         |
| `--radius`              | Corner radius of the track.                                                                                |
| `--shadow-thumb`        | Shadow of the thumb.                                                                                       |
| `--spacing-x-label`     | Space between the switch and the label.                                                                    |
| `--transition-duration` | Duration of the transition of the track and the thumb.                                                     |
| `--transition-easing`   | Easing of the transition of the track and the thumb.                                                       |
| `--width`               | Width of the switch. The `large` size sets its own value, so this override works only for `size="small"`.  |


## Dependencies

### Used by

 - [scale-data-grid](../data-grid)

### Depends on

- [scale-icon-action-checkmark](../icons/action-checkmark)

### Graph
```mermaid
graph TD;
  scale-switch --> scale-icon-action-checkmark
  scale-data-grid --> scale-switch
  style scale-switch fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
