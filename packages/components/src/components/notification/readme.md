# scale-notification



<!-- Auto Generated Below -->


## Overview

Notification shows a short message about the state of the system, for example an error or a success.
Use `type` for the form: `inline` (in the content), `banner` (at the top of the page) or `toast` (floating, temporary).
Set `opened` to show it. Put the message in the `heading` prop or slot and in the `text` slot.
The component has no default slot; content without a `slot` attribute is not shown.

## Properties

| Property           | Attribute            | Description                                                                                                                                                                                                                                                                                                  | Type                                                    | Default           |
| ------------------ | -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------- | ----------------- |
| `ariaHeading`      | `aria-heading`       | (optional) Text that screen readers read before the heading, for example "Error". The accessible name of the heading is `<aria-heading> <heading>`. Set it to match `variant` and translate it for your language.                                                                                            | `string`                                                | `'Information'`   |
| `closeButtonLabel` | `close-button-label` | (optional) Accessible label of the close button icon. Translate it for your language.                                                                                                                                                                                                                        | `string`                                                | `'Close'`         |
| `closeButtonTitle` | `close-button-title` | (optional) Accessibility title of the close button icon. Translate it for your language.                                                                                                                                                                                                                     | `string`                                                | `'Close'`         |
| `delay`            | `delay`              | (optional) Time in milliseconds until the notification closes by itself. Use it for toasts. Do not use it for messages that the user must read or act on.                                                                                                                                                    | `number`                                                | `undefined`       |
| `dismissible`      | `dismissible`        | (optional) If `true`, the notification shows a close button.                                                                                                                                                                                                                                                 | `boolean`                                               | `false`           |
| `heading`          | `heading`            | Heading text of the notification. Keep it short.                                                                                                                                                                                                                                                             | `string`                                                | `undefined`       |
| `headingLevel`     | `heading-level`      | Heading level (`aria-level`) of the heading, from 1 to 6. Set it so the heading fits the heading structure of the page.                                                                                                                                                                                      | `number`                                                | `2`               |
| `innerAriaLive`    | `inner-aria-live`    | <span style="color:red">**[DEPRECATED]**</span> Use `inner-role` instead. The value `polite` sets `inner-role` to `status`.<br/><br/>                                                                                                                                                                        | `string`                                                | `'assertive'`     |
| `innerRole`        | `inner-role`         | (optional) ARIA role of the notification: `alert` (screen readers announce it at once; use it for important and urgent messages) or `status` (screen readers announce it when idle; use it for other messages).                                                                                              | `"alert" \| "status"`                                   | `'alert'`         |
| `opened`           | `opened`             | (optional) If `true`, the notification is visible. Set it to show or hide the notification. The component sets it to `false` when the user closes it or the `delay` ends.                                                                                                                                    | `boolean`                                               | `undefined`       |
| `styles`           | `styles`             | (optional) Injected styles                                                                                                                                                                                                                                                                                   | `string`                                                | `undefined`       |
| `type`             | `type`               | (optional) Form of the notification: `inline` (in the page content, next to the related element), `banner` (full width at the top of the page or section, with shadow) or `toast` (floating, temporary message with a fixed width). The component does not position itself; place a toast with your own CSS. | `"banner" \| "inline" \| "toast"`                       | `'inline'`        |
| `variant`          | `variant`            | (optional) Meaning and color of the notification: `informational`, `success`, `warning` or `danger`. It also sets the default icon.                                                                                                                                                                          | `"danger" \| "informational" \| "success" \| "warning"` | `'informational'` |


## Events

| Event                | Description                                                                                                                                                                                                        | Type                                  |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------- |
| `scale-before-close` | Fires before the notification closes. `detail.trigger` is `CLOSE_BUTTON`, `ATTRIBUTE` (you set `opened` to `false`) or `TIMEOUT` (the `delay` ended). Call `event.preventDefault()` to keep the notification open. | `CustomEvent<BeforeCloseEventDetail>` |
| `scale-close`        | Fires when the notification is closed and the close animation is complete. `detail` is empty.                                                                                                                      | `CustomEvent<void>`                   |
| `scale-open`         | Fires when the notification is open and the open animation is complete. `detail` is empty.                                                                                                                         | `CustomEvent<void>`                   |


## Slots

| Slot           | Description                                                                    |
| -------------- | ------------------------------------------------------------------------------ |
| `"close-icon"` | A custom icon for the close button. Default: `scale-icon-action-circle-close`. |
| `"heading"`    | Heading content. Use it instead of the `heading` prop for rich content.        |
| `"icon"`       | A custom icon. Default: an icon that matches `variant`.                        |
| `"text"`       | The message text below the heading, for example a `<p>` or a `scale-link`.     |


## Shadow Parts

| Part             | Description                                                                                                                           |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `"base"`         | The notification box. It also gets the part names `type-<type>`, `variant-<variant>`, `open`, and `in` or `out` during the animation. |
| `"body"`         | The wrapper of heading and text.                                                                                                      |
| `"close-button"` | The close button (`scale-button`). Only present when `dismissible` is `true`.                                                         |
| `"heading"`      | The heading (`role="heading"`).                                                                                                       |
| `"icon"`         | The wrapper of the icon.                                                                                                              |
| `"text"`         | The wrapper of the `text` slot. Only present when the `text` slot is used.                                                            |


## CSS Custom Properties

| Name                | Description                                                                |
| ------------------- | -------------------------------------------------------------------------- |
| `--duration-in`     | Duration of the open animation.                                            |
| `--duration-out`    | Duration of the close animation.                                           |
| `--easing-in`       | Easing of the open animation.                                              |
| `--easing-out`      | Easing of the close animation.                                             |
| `--radius`          | Corner radius of the notification.                                         |
| `--spacing-x-aside` | Width of the icon column and right padding of the notification.            |
| `--spacing-y`       | Vertical padding of the icon and vertical margin of the body.              |
| `--spacing-y-inner` | Space between the heading and the text.                                    |
| `--translate-x`     | Horizontal start offset of the open animation. Toasts set their own value. |
| `--translate-y`     | Vertical start offset of the open animation.                               |
| `--translate-z`     | Z start offset of the open animation.                                      |
| `--width`           | Width of the notification (types `inline` and `banner`).                   |
| `--width-toast`     | Width of the notification for `type="toast"`.                              |


## Dependencies

### Depends on

- [scale-button](../button)
- [scale-icon-action-circle-close](../icons/action-circle-close)

### Graph
```mermaid
graph TD;
  scale-notification --> scale-button
  scale-notification --> scale-icon-action-circle-close
  style scale-notification fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
