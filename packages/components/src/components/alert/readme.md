# scale-alert



<!-- Auto Generated Below -->


## Overview

Alert shows a short message box with a headline and a close control.
The component is a work in progress (it logs a WIP note in the console).
For production use, prefer `scale-notification`.

## Properties

| Property           | Attribute            | Description                                                                                                                                                              | Type                | Default     |
| ------------------ | -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------- | ----------- |
| `closeButtonLabel` | `close-button-label` | (optional) Label for close button                                                                                                                                        | `string`            | `'Close'`   |
| `headline`         | `headline`           | (optional) Headline text of the alert.                                                                                                                                   | `string`            | `undefined` |
| `icon`             | `icon`               | (optional) Text content of the icon area in front of the headline. The component writes the value as text; it does not render an icon by name.                           | `string`            | `''`        |
| `opened`           | `opened`             | (optional) If `true`, the alert is visible. If `false`, the alert renders nothing. Clicking the close control sets it to `false`.                                        | `boolean`           | `undefined` |
| `size`             | `size`               | (optional) Size modifier. The value is added as the CSS class `alert--size-<value>`. The CSS defines no sizes at the moment.                                             | `string`            | `''`        |
| `styles`           | `styles`             | (optional) Injected CSS styles                                                                                                                                           | `string`            | `undefined` |
| `timeout`          | `timeout`            | (optional) Closes the alert automatically. Set a number to close after this time in milliseconds. Set `true` to close after 2000 ms. Set `false` to keep the alert open. | `boolean \| number` | `false`     |
| `variant`          | `variant`            | (optional) Color variant of the alert: `primary`, `secondary`, `danger`, `success` or `info`.                                                                            | `string`            | `''`        |


## Methods

### `open() => Promise<void>`

Opens the alert (sets `opened` to `true`).

#### Returns

Type: `Promise<void>`




## Slots

| Slot      | Description                                                                                        |
| --------- | -------------------------------------------------------------------------------------------------- |
|           | The message text below the headline.                                                               |
| `"close"` | Content of the close control. If you do not use this slot, the close control shows the letter "x". |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
