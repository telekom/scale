# scale-notification-message

<!-- Auto Generated Below -->


## Overview

Deprecated. An inline message with a variant, an optional link and a close control. Use `scale-notification`.

## Properties

| Property           | Attribute            | Description                       | Type                                                   | Default           |
| ------------------ | -------------------- | --------------------------------- | ------------------------------------------------------ | ----------------- |
| `autoHide`         | `auto-hide`          |                                   | `boolean`                                              | `false`           |
| `autoHideDuration` | `auto-hide-duration` |                                   | `number`                                               | `3000`            |
| `closeButtonLabel` | `close-button-label` | (optional) Label for close button | `string`                                               | `'close'`         |
| `closeButtonTitle` | `close-button-title` | (optional) Title for close button | `string`                                               | `'close'`         |
| `dismissible`      | `dismissible`        |                                   | `boolean`                                              | `false`           |
| `opened`           | `opened`             |                                   | `boolean`                                              | `undefined`       |
| `variant`          | `variant`            |                                   | `"error" \| "informational" \| "success" \| "warning"` | `'informational'` |


## Events

| Event         | Description                                            | Type                |
| ------------- | ------------------------------------------------------ | ------------------- |
| `scale-close` | Fires when the notification message has been dismissed | `CustomEvent<void>` |


## Methods

### `open() => Promise<void>`



#### Returns

Type: `Promise<void>`




## Slots

| Slot     | Description      |
| -------- | ---------------- |
|          | The default slot |
| `"text"` |                  |


## Shadow Parts

| Part                   | Description |
| ---------------------- | ----------- |
| `"button-dismissable"` |             |
| `"container"`          |             |
| `"heading"`            |             |
| `"text"`               |             |


## Dependencies

### Depends on

- [scale-icon-action-success](../icons/action-success)
- [scale-icon-alert-information](../icons/alert-information)
- [scale-icon-alert-error](../icons/alert-error)
- [scale-icon-alert-warning](../icons/alert-warning)
- [scale-icon-action-circle-close](../icons/action-circle-close)

### Graph
```mermaid
graph TD;
  scale-notification-message --> scale-icon-action-success
  scale-notification-message --> scale-icon-alert-information
  scale-notification-message --> scale-icon-alert-error
  scale-notification-message --> scale-icon-alert-warning
  scale-notification-message --> scale-icon-action-circle-close
  style scale-notification-message fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
