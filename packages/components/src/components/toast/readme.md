# scale-toast



<!-- Auto Generated Below -->


## Properties

| Property           | Attribute            | Description                                                                          | Type                | Default     |
| ------------------ | -------------------- | ------------------------------------------------------------------------------------ | ------------------- | ----------- |
| `animated`         | `animated`           | (optional) Animated toast                                                            | `boolean`           | `true`      |
| `autoHide`         | `auto-hide`          | (optional) Toast autohide time in milliseconds, `true` hides the toast after 3000 ms | `boolean \| number` | `false`     |
| `closeButtonLabel` | `close-button-label` | (optional) Label for close button                                                    | `string`            | `'Close'`   |
| `fadeDuration`     | `fade-duration`      | (optional) Toast fade duration                                                       | `number`            | `500`       |
| `opened`           | `opened`             | (optional) Toast opened                                                              | `boolean`           | `undefined` |
| `positionRight`    | `position-right`     | (optional) Toast position right                                                      | `number`            | `12`        |
| `positionTop`      | `position-top`       | (optional) Toast position at the top                                                 | `number`            | `12`        |
| `size`             | `size`               | (optional) Toast size                                                                | `string`            | `''`        |
| `styles`           | `styles`             | (optional) Injected CSS styles                                                       | `string`            | `undefined` |
| `time`             | `time`               | (optional) Toast time                                                                | `number`            | `undefined` |
| `variant`          | `variant`            | (optional) Toast variant                                                             | `string`            | `''`        |


## Methods

### `open() => Promise<void>`

Toast method: open()

#### Returns

Type: `Promise<void>`




## Slots

| Slot       | Description      |
| ---------- | ---------------- |
|            | The default slot |
| `"header"` |                  |


## Shadow Parts

| Part         | Description |
| ------------ | ----------- |
| `"body"`     |             |
| `"header"`   |             |
| `"progress"` |             |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
