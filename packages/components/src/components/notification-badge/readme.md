# scale-notification-badge



<!-- Auto Generated Below -->


## Overview

Notification badge shows a dot or a small number on an icon or a text, for example the number of unread messages.
Put the icon or text in the default slot.
For types `icon` and `text`, the component wraps the content in a focusable element (`tabindex="0"`) that calls `clickHandler` on click.

## Properties

| Property        | Attribute        | Description                                                                                                                                                                                                                                       | Type                             | Default     |
| --------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------- | ----------- |
| `clickHandler`  | `click-handler`  | (optional) Function that the component calls on a click on the badge and the slotted content. Set it as a JavaScript property, not as an HTML attribute. Not used with `type="nav-icon"`.                                                         | `any`                            | `undefined` |
| `label`         | `label`          | (optional) Number shown in the badge. If the number has more characters than `max-characters`, it is shortened with a unit (for example `1.5k`). If not set, the badge shows a small dot.                                                         | `number`                         | `undefined` |
| `maxCharacters` | `max-characters` | (optional) Maximum number of characters of `label`. Longer numbers are shortened with a unit (k, M, G, ...).                                                                                                                                      | `number`                         | `3`         |
| `type`          | `type`           | (optional) Content type in the default slot. It sets the badge position: `icon` (on an icon), `text` (after a text) or `nav-icon` (on an icon in a navigation). With `nav-icon`, the component renders no focusable wrapper and no click handler. | `"icon" \| "nav-icon" \| "text"` | `'icon'`    |


## Slots

| Slot            | Description                                                                                       |
| --------------- | ------------------------------------------------------------------------------------------------- |
|                 | The element that gets the badge: an icon (`type="icon"` or `nav-icon`) or a text (`type="text"`). |
| `"after-badge"` | Content after the badge, for example a text label next to the icon.                               |


## CSS Custom Properties

| Name                                           | Description                                                        |
| ---------------------------------------------- | ------------------------------------------------------------------ |
| `--background-color-circle`                    | Background color of the badge.                                     |
| `--border-radius-circle`                       | Corner radius of the badge.                                        |
| `--color-circle`                               | Text color of the number in the badge.                             |
| `--color-notification-badge-border-focus`      | Color of the focus border of the clickable wrapper.                |
| `--color-notification-badge-border-hover`      | Text color of the clickable wrapper on hover.                      |
| `--font-size-circle`                           | Font size of the number in the badge.                              |
| `--font-weight-circle`                         | Font weight of the number in the badge.                            |
| `--line-width-notification-badge-border-focus` | Width of the focus border of the clickable wrapper.                |
| `--margin-notification-badge-border`           | Margin of the clickable wrapper. It compensates the padding.       |
| `--padding-notification-badge-border`          | Padding of the clickable wrapper.                                  |
| `--padding-type-icon-after-badge-slot`         | Padding of the `after-badge` slot for types `icon` and `nav-icon`. |
| `--padding-type-text-after-badge-slot`         | Padding of the `after-badge` slot for `type="text"`.               |


## Dependencies

### Used by

 - [scale-nav-icon](../telekom/nav-icon)

### Graph
```mermaid
graph TD;
  scale-nav-icon --> scale-notification-badge
  style scale-notification-badge fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
