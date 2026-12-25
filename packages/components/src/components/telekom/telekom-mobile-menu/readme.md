# scale-telekom-mobile-menu



<!-- Auto Generated Below -->


## Overview

The main navigation in the mobile menu. It shows one navigation level at a time, with a back button on the lower levels.
Put it in the `mobile-main-nav` slot of `scale-telekom-mobile-flyout-canvas`.
Put `scale-telekom-mobile-menu-item` elements inside it. Nest items with `slot="children"` for the lower levels.
Set `active` on the item of the current page; the menu opens at its level.

## Properties

| Property          | Attribute           | Description                                                                                                              | Type     | Default     |
| ----------------- | ------------------- | ------------------------------------------------------------------------------------------------------------------------ | -------- | ----------- |
| `appName`         | `app-name`          | (optional) The component does not use this prop. Set the app name on `scale-telekom-mobile-flyout-canvas`.               | `string` | `undefined` |
| `appNameClick`    | `app-name-click`    | (optional) The component does not use this prop. Set the app name click handler on `scale-telekom-mobile-flyout-canvas`. | `any`    | `undefined` |
| `appNameLink`     | `app-name-link`     | (optional) The component does not use this prop. Set the app name link on `scale-telekom-mobile-flyout-canvas`.          | `string` | `undefined` |
| `backButtonTitle` | `back-button-title` | (optional) Text of the back button. Change it to translate the text.                                                     | `string` | `'Back'`    |


## Events

| Event                    | Description                                                                                                     | Type               |
| ------------------------ | --------------------------------------------------------------------------------------------------------------- | ------------------ |
| `scale-close-nav-flyout` | Declared, but this component does not fire it. `scale-telekom-mobile-menu-item` fires `scale-close-nav-flyout`. | `CustomEvent<any>` |


## Slots

| Slot | Description                                                |
| ---- | ---------------------------------------------------------- |
|      | The first level `scale-telekom-mobile-menu-item` elements. |


## Shadow Parts

| Part            | Description                                                            |
| --------------- | ---------------------------------------------------------------------- |
| `"back-button"` | The button that goes back one level. Shown only below the first level. |
| `"base"`        | The container of the component.                                        |
| `"nav"`         | The `nav` element.                                                     |


## CSS Custom Properties

| Name           | Description                               |
| -------------- | ----------------------------------------- |
| `--background` | Background of the menu.                   |
| `--color`      | Text color of the back button.            |
| `--max-width`  | Maximum width of the menu.                |
| `--spacing`    | Top and bottom padding of the navigation. |


## Dependencies

### Used by

 - [scale-telekom-header-data-back-compat](../telekom-header-data-back-compat)

### Depends on

- [scale-icon-navigation-left](../../icons/navigation-left)

### Graph
```mermaid
graph TD;
  scale-telekom-mobile-menu --> scale-icon-navigation-left
  scale-telekom-header-data-back-compat --> scale-telekom-mobile-menu
  style scale-telekom-mobile-menu fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
