# scale-toast



<!-- Auto Generated Below -->


## Overview

Toast is a floating message box in the top right corner of the viewport, with a header and a body.
The component is a work in progress (it logs a WIP note in the console).
For production use, prefer `scale-notification` with `type="toast"`.

## Properties

| Property           | Attribute            | Description                                                                                                                                                                            | Type                | Default     |
| ------------------ | -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- | ----------- |
| `animated`         | `animated`           | (optional) Not used by the component at the moment.                                                                                                                                    | `boolean`           | `true`      |
| `autoHide`         | `auto-hide`          | (optional) Closes the toast by itself. Set a number for the time in milliseconds, or `true` for 3000 ms. A progress line shows the remaining time. Set `false` to keep the toast open. | `boolean \| number` | `false`     |
| `closeButtonLabel` | `close-button-label` | (optional) Label for close button                                                                                                                                                      | `string`            | `'Close'`   |
| `fadeDuration`     | `fade-duration`      | (optional) Duration of the fade animation, in milliseconds.                                                                                                                            | `number`            | `500`       |
| `opened`           | `opened`             | (optional) If `true`, the toast is visible. The component sets it to `false` when the toast closes.                                                                                    | `boolean`           | `undefined` |
| `positionRight`    | `position-right`     | (optional) Distance in pixels from the right edge of the viewport.                                                                                                                     | `number`            | `12`        |
| `positionTop`      | `position-top`       | (optional) Distance in pixels from the top edge of the viewport.                                                                                                                       | `number`            | `12`        |
| `size`             | `size`               | (optional) Size modifier. The value is added as the CSS class `toast--size-<value>`. The CSS defines no sizes at the moment.                                                           | `string`            | `''`        |
| `styles`           | `styles`             | (optional) Injected CSS styles                                                                                                                                                         | `string`            | `undefined` |
| `time`             | `time`               | (optional) Timestamp in milliseconds (for example `Date.now()`). The header shows it as relative time, for example "less than a minute ago" (English only).                            | `number`            | `undefined` |
| `variant`          | `variant`            | (optional) Variant modifier. The value is added as the CSS class `toast--variant-<value>`. The CSS defines no variants at the moment.                                                  | `string`            | `''`        |


## Methods

### `open() => Promise<void>`

Opens the toast (sets `opened` to `true`).

#### Returns

Type: `Promise<void>`




## Slots

| Slot       | Description                    |
| ---------- | ------------------------------ |
|            | The body content of the toast. |
| `"header"` | The header text of the toast.  |


## Shadow Parts

| Part         | Description                                                                                                                                      |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `"base"`     | The toast box. It also gets the part names `--size-<size>`, `--variant-<variant>`, `--opened`, and `--show` or `--hide`, according to the state. |
| `"body"`     | The wrapper of the default slot.                                                                                                                 |
| `"header"`   | The header with the `header` slot, the time and the close control.                                                                               |
| `"progress"` | The progress line that shows the remaining time. Only present when `auto-hide` is set.                                                           |


## CSS Custom Properties

| Name                       | Description                          |
| -------------------------- | ------------------------------------ |
| `--background`             | Background of the toast.             |
| `--border-header`          | Bottom border of the header.         |
| `--box-shadow`             | Shadow of the toast.                 |
| `--font-size-header`       | Font of the header.                  |
| `--font-size-header-small` | Font size of the time in the header. |
| `--height-progress`        | Height of the progress line.         |
| `--radius`                 | Corner radius of the toast.          |
| `--spacing`                | Padding of the header and the body.  |
| `--width`                  | Width of the toast.                  |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
