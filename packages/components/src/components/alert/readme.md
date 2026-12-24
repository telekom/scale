# scale-alert



<!-- Auto Generated Below -->


## Properties

| Property           | Attribute            | Description                                                                     | Type                | Default     |
| ------------------ | -------------------- | ------------------------------------------------------------------------------- | ------------------- | ----------- |
| `closeButtonLabel` | `close-button-label` | (optional) Label for close button                                               | `string`            | `'Close'`   |
| `headline`         | `headline`           | (optional) Alert title                                                          | `string`            | `undefined` |
| `icon`             | `icon`               | (optional) Alert icon                                                           | `string`            | `''`        |
| `opened`           | `opened`             | (optional) Alert opened                                                         | `boolean`           | `undefined` |
| `size`             | `size`               | (optional) Alert size                                                           | `string`            | `''`        |
| `styles`           | `styles`             | (optional) Injected CSS styles                                                  | `string`            | `undefined` |
| `timeout`          | `timeout`            | (optional) Alert timeout in milliseconds, `true` closes the alert after 2000 ms | `boolean \| number` | `false`     |
| `variant`          | `variant`            | (optional) Alert variant                                                        | `string`            | `''`        |


## Methods

### `open() => Promise<void>`

Alert method: open()

#### Returns

Type: `Promise<void>`




## Slots

| Slot      | Description      |
| --------- | ---------------- |
|           | The default slot |
| `"close"` |                  |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
