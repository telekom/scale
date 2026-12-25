# scale-notification-toast



<!-- Auto Generated Below -->


## Overview

Deprecated. A floating message with a variant that hides after a set time. Use `scale-notification`.

## Properties

| Property             | Attribute             | Description                                                                                                        | Type                                                           | Default           |
| -------------------- | --------------------- | ------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------- | ----------------- |
| `alignment`          | `alignment`           | (optional) Corner of the viewport where the toast shows: `top-right`, `top-left`, `bottom-right` or `bottom-left`. | `"bottom-left" \| "bottom-right" \| "top-left" \| "top-right"` | `'top-right'`     |
| `animated`           | `animated`            | (optional) Animated toast                                                                                          | `boolean`                                                      | `true`            |
| `autoHide`           | `auto-hide`           | (optional) Toast auto hide                                                                                         | `boolean`                                                      | `false`           |
| `autoHideDuration`   | `auto-hide-duration`  | (optional) Toast auto hide duration                                                                                | `number`                                                       | `3000`            |
| `closeButtonLabel`   | `close-button-label`  | (optional) Label for close button                                                                                  | `string`                                                       | `'close'`         |
| `closeButtonTitle`   | `close-button-title`  | (optional) Title for close button                                                                                  | `string`                                                       | `'close'`         |
| `fadeDuration`       | `fade-duration`       | (optional) Toast fade duration                                                                                     | `number`                                                       | `500`             |
| `href`               | `href`                |                                                                                                                    | `string`                                                       | `undefined`       |
| `opened`             | `opened`              | (optional) Toast opened                                                                                            | `boolean`                                                      | `undefined`       |
| `positionHorizontal` | `position-horizontal` | (optional) Distance in pixels from the left or right edge of the viewport (the edge comes from `alignment`).       | `number`                                                       | `12`              |
| `positionVertical`   | `position-vertical`   | (optional) Distance in pixels from the top or bottom edge of the viewport (the edge comes from `alignment`).       | `number`                                                       | `12`              |
| `story`              | `story`               | (do not use) it is a helper prop for storybook                                                                     | `boolean`                                                      | `undefined`       |
| `styles`             | `styles`              | (optional) Injected CSS styles                                                                                     | `string`                                                       | `undefined`       |
| `variant`            | `variant`             | (optional) Toast variant                                                                                           | `"error" \| "informational" \| "success" \| "warning"`         | `'informational'` |


## Events

| Event           | Description                                                  | Type                |
| --------------- | ------------------------------------------------------------ | ------------------- |
| `scale-close`   | Triggered when the notification toast has been dismissed     | `CustomEvent<void>` |
| `scale-closing` | Triggered when the notification toast closing process begins | `CustomEvent<void>` |


## Methods

### `open() => Promise<void>`

Toast method: open()

#### Returns

Type: `Promise<void>`




## Slots

| Slot       | Description |
| ---------- | ----------- |
| `"body"`   |             |
| `"header"` |             |
| `"link"`   |             |


## Shadow Parts

| Part                   | Description |
| ---------------------- | ----------- |
| `"button-dismissable"` |             |


## Dependencies

### Depends on

- [scale-icon-action-success](../icons/action-success)
- [scale-icon-alert-information](../icons/alert-information)
- [scale-icon-alert-error](../icons/alert-error)
- [scale-icon-alert-warning](../icons/alert-warning)
- [scale-link](../link)
- [scale-icon-action-circle-close](../icons/action-circle-close)

### Graph
```mermaid
graph TD;
  scale-notification-toast --> scale-icon-action-success
  scale-notification-toast --> scale-icon-alert-information
  scale-notification-toast --> scale-icon-alert-error
  scale-notification-toast --> scale-icon-alert-warning
  scale-notification-toast --> scale-link
  scale-notification-toast --> scale-icon-action-circle-close
  style scale-notification-toast fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
