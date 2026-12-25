# scale-telekom-mobile-flyout-canvas



<!-- Auto Generated Below -->


## Overview

The layout of the mobile navigation in `scale-telekom-header`: a heading with the app name, a close button, and slots for the navigation lists.
Put it in a `scale-telekom-nav-flyout` with `variant="mobile"`. Put a `scale-telekom-mobile-menu` in the `mobile-main-nav` slot.
The close button fires `scale-close-nav-flyout`; the parent `scale-telekom-nav-flyout` then closes.

## Properties

| Property           | Attribute            | Description                                                                                                                           | Type     | Default     |
| ------------------ | -------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | -------- | ----------- |
| `appName`          | `app-name`           | (optional) App name shown in the heading. Use the same value as `app-name` of `scale-telekom-header`.                                 | `string` | `undefined` |
| `appNameClick`     | `app-name-click`     | (optional) Click handler function of the app name link, for example for router navigation. Set it as a property, not as an attribute. | `any`    | `undefined` |
| `appNameLink`      | `app-name-link`      | (optional) URL of the app name link. If not set (and `appNameClick` is not set), the app name is plain text.                          | `string` | `undefined` |
| `closeButtonLabel` | `close-button-label` | (optional) Accessible label of the close button. Change it to translate the text.                                                     | `string` | `'Close'`   |
| `closeButtonTitle` | `close-button-title` | (optional) Tooltip (`title`) of the close button.                                                                                     | `string` | `null`      |


## Events

| Event                    | Description                                                                                                                                                        | Type               |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------ |
| `scale-close-nav-flyout` | Fires when the user clicks the close button. `detail`: `{ originalEvent }`, the click event. The parent `scale-telekom-nav-flyout` closes when it gets this event. | `CustomEvent<any>` |


## Slots

| Slot                         | Description                                                                                     |
| ---------------------------- | ----------------------------------------------------------------------------------------------- |
| `"close-icon"`               | Replaces the default close icon.                                                                |
| `"heading"`                  | Replaces the default heading (an `h2` with the app name).                                       |
| `"mobile-after-main-nav"`    | Content after the main navigation.                                                              |
| `"mobile-before-main-nav"`   | Content before the main navigation, for example a language switcher.                            |
| `"mobile-bottom"`            | Content at the bottom.                                                                          |
| `"mobile-lang-switcher"`     | Language links, for example a `scale-telekom-nav-list` with `variant="lang-switcher"`.          |
| `"mobile-main-nav"`          | The main navigation, normally a `scale-telekom-mobile-menu`.                                    |
| `"mobile-meta-nav"`          | Meta links, for example a `scale-telekom-nav-list` with `variant="meta-nav"`.                   |
| `"mobile-meta-nav-external"` | External meta links, for example a `scale-telekom-nav-list` with `variant="meta-nav-external"`. |
| `"row"`                      | Replaces all the `mobile-*` slots and the meta area with your own content.                      |


## Shadow Parts

| Part             | Description                                                       |
| ---------------- | ----------------------------------------------------------------- |
| `"base"`         | The container of the component.                                   |
| `"body"`         | The container of the navigation slots.                            |
| `"close-button"` | The close button (an `a` element).                                |
| `"header"`       | The row with the heading and the close button.                    |
| `"heading"`      | The default `h2` heading.                                         |
| `"meta"`         | The container of the meta navigation and language switcher slots. |


## CSS Custom Properties

| Name          | Description                   |
| ------------- | ----------------------------- |
| `--max-width` | Maximum width of the content. |
| `--spacing`   | Padding of the content.       |


## Dependencies

### Used by

 - [scale-telekom-header-data-back-compat](../telekom-header-data-back-compat)
 - [scale-telekom-profile-menu](../telekom-profile-menu)

### Depends on

- [scale-icon-action-close](../../icons/action-close)

### Graph
```mermaid
graph TD;
  scale-telekom-mobile-flyout-canvas --> scale-icon-action-close
  scale-telekom-header-data-back-compat --> scale-telekom-mobile-flyout-canvas
  scale-telekom-profile-menu --> scale-telekom-mobile-flyout-canvas
  style scale-telekom-mobile-flyout-canvas fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
