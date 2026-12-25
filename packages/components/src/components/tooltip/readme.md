# scale-tooltip



<!-- Auto Generated Below -->


## Overview

Tooltip shows a short text when the user hovers over or focuses an element.
Use it for extra information that is not needed to complete a task. Do not put interactive content in a tooltip.
Wrap the trigger element in the tooltip. The first child element without `slot` attribute is the trigger; wrap plain text in a `<span>`.
The user can close the tooltip with the Escape key.

## Properties

| Property       | Attribute       | Description                                                                                                                                                                                                                                       | Type                                                                                                                                                                 | Default         |
| -------------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------- |
| `arrowOffset`  | `arrow-offset`  | (optional) Offset of the arrow in pixels from the tooltip edge. A negative value moves the arrow out of the tooltip box.                                                                                                                          | `number`                                                                                                                                                             | `-4`            |
| `arrowPadding` | `arrow-padding` | (optional) Minimum distance in pixels between the arrow and the corners of the tooltip.                                                                                                                                                           | `number`                                                                                                                                                             | `8`             |
| `content`      | `content`       | (optional) Text content of the tooltip. Only plain text. For rich content, use the `content` slot.                                                                                                                                                | `string`                                                                                                                                                             | `''`            |
| `disabled`     | `disabled`      | (optional) If `true`, the tooltip does not render and does not open.                                                                                                                                                                              | `boolean`                                                                                                                                                            | `false`         |
| `distance`     | `distance`      | (optional) Distance in pixels between the tooltip and the trigger element.                                                                                                                                                                        | `number`                                                                                                                                                             | `10`            |
| `flip`         | `flip`          | (optional) If `true`, the tooltip moves to the opposite side when there is not enough space at `placement`.                                                                                                                                       | `boolean`                                                                                                                                                            | `true`          |
| `opened`       | `opened`        | (optional) If `true`, the tooltip is open. Set it to open the tooltip from code. The trigger events and the Escape key can still close it. Setting it emits `scale-show` or `scale-hide`, but not `scale-before-show` or `scale-before-hide`.     | `boolean`                                                                                                                                                            | `false`         |
| `placement`    | `placement`     | (optional) Preferred position of the tooltip around the trigger: `top`, `right`, `bottom` or `left`, each also with `-start` or `-end` (for example `top-start`). If there is not enough space, the tooltip flips to the other side (see `flip`). | `"bottom" \| "bottom-end" \| "bottom-start" \| "left" \| "left-end" \| "left-start" \| "right" \| "right-end" \| "right-start" \| "top" \| "top-end" \| "top-start"` | `'top'`         |
| `styles`       | `styles`        | (optional) Injected CSS styles                                                                                                                                                                                                                    | `string`                                                                                                                                                             | `undefined`     |
| `trigger`      | `trigger`       | (optional) Events that open and close the tooltip: a space-separated list of `hover`, `focus` and `click`. Keep `focus` in the list so keyboard users can open the tooltip.                                                                       | `string`                                                                                                                                                             | `'hover focus'` |


## Events

| Event               | Description                                                                                                  | Type               |
| ------------------- | ------------------------------------------------------------------------------------------------------------ | ------------------ |
| `scale-before-hide` | Fires before the tooltip closes. `detail` is empty. Call `event.preventDefault()` to keep the tooltip open.  | `CustomEvent<any>` |
| `scale-before-show` | Fires before the tooltip opens. `detail` is empty. Call `event.preventDefault()` to keep the tooltip closed. | `CustomEvent<any>` |
| `scale-hide`        | Fires when the tooltip has been closed. `detail` is empty.                                                   | `CustomEvent<any>` |
| `scale-show`        | Fires when the tooltip has been opened. `detail` is empty.                                                   | `CustomEvent<any>` |


## Methods

### `hideTooltip() => Promise<void>`

Closes the tooltip. Fires `scale-before-hide` first; if that event is prevented, the tooltip stays open.

#### Returns

Type: `Promise<void>`



### `showTooltip() => Promise<void>`

Opens the tooltip. Fires `scale-before-show` first; if that event is prevented, the tooltip stays closed.

#### Returns

Type: `Promise<void>`




## Slots

| Slot        | Description                                                                                |
| ----------- | ------------------------------------------------------------------------------------------ |
|             | The trigger element. Use one element that can receive focus, for example a `scale-button`. |
| `"content"` | Rich content of the tooltip. Use it instead of the `content` prop.                         |


## Shadow Parts

| Part        | Description                                                                |
| ----------- | -------------------------------------------------------------------------- |
| `"arrow"`   | The arrow of the tooltip.                                                  |
| `"tooltip"` | The tooltip box (`role="tooltip"`). Not present when `disabled` is `true`. |
| `"trigger"` | The wrapper of the trigger element.                                        |


## CSS Custom Properties

| Name                                | Description                              |
| ----------------------------------- | ---------------------------------------- |
| `--arrow-size`                      | Size of the arrow.                       |
| `--background`                      | Background of the tooltip and the arrow. |
| `--color`                           | Text color of the tooltip.               |
| `--font-size`                       | Font size of the tooltip text.           |
| `--font-weight`                     | Font weight of the tooltip text.         |
| `--line-height`                     | Line height of the tooltip text.         |
| `--radius`                          | Corner radius of the tooltip.            |
| `--spacing`                         | Padding of the tooltip.                  |
| `--transition-delay-hide`           | Delay before the tooltip starts to hide. |
| `--transition-duration-hide`        | Duration of the hide transition.         |
| `--transition-duration-show`        | Duration of the show transition.         |
| `--transition-timing-function-hide` | Easing of the hide transition.           |
| `--transition-timing-function-show` | Easing of the show transition.           |
| `--width`                           | Width of the tooltip. Default: `auto`.   |
| `--z-index`                         | Stack order (`z-index`) of the tooltip.  |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
