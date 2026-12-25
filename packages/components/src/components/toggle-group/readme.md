# scale-toggle-group



<!-- Auto Generated Below -->


## Overview

Deprecated: use `scale-segmented-button` for new projects.
A group of `scale-toggle-button` elements. Put them in the default slot.

## Properties

| Property               | Attribute                | Description                                                                                                                      | Type                                      | Default                                                  |
| ---------------------- | ------------------------ | -------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- | -------------------------------------------------------- |
| `ariaLabelTranslation` | `aria-label-translation` | (optional) `aria-label` of the group. The component replaces the template variable `$slottedButtons` with the number of buttons. | `string`                                  | `` `toggle button group with $slottedButtons buttons` `` |
| `background`           | `background`             | (optional) Button Group background                                                                                               | `"grey" \| "white"`                       | `'white'`                                                |
| `colorScheme`          | `color-scheme`           | <span style="color:red">**[DEPRECATED]**</span> - use `variant` in place of `colorScheme`.<br/><br/>                             | `"color" \| "monochrome"`                 | `'color'`                                                |
| `disabled`             | `disabled`               | (optional) If `true`, all buttons of the group are disabled.                                                                     | `boolean`                                 | `false`                                                  |
| `fullWidth`            | `full-width`             | (optional) 100% width                                                                                                            | `boolean`                                 | `false`                                                  |
| `hideBorder`           | `hide-border`            | (optional) If `true`, the buttons of the group have no border.                                                                   | `boolean`                                 | `false`                                                  |
| `singleSelect`         | `single-select`          | (optional) If `true`, the user can select only one button at a time.                                                             | `boolean`                                 | `false`                                                  |
| `size`                 | `size`                   | (optional) The size of the button                                                                                                | `"large" \| "regular" \| "small" \| "xs"` | `'regular'`                                              |
| `styles`               | `styles`                 | (optional) Injected CSS styles                                                                                                   | `string`                                  | `undefined`                                              |
| `variant`              | `variant`                | (optional) background variant of a selected toggle-button                                                                        | `"color" \| "monochrome"`                 | `'color'`                                                |


## Events

| Event          | Description                                                                                              | Type               |
| -------------- | -------------------------------------------------------------------------------------------------------- | ------------------ |
| `scale-change` | Emitted when the user clicks a button. `detail` is an array of `{ id, selected }`, one entry per button. | `CustomEvent<any>` |


## Slots

| Slot | Description                        |
| ---- | ---------------------------------- |
|      | the `scale-toggle-button` elements |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
