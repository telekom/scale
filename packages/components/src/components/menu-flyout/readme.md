# scale-menu



<!-- Auto Generated Below -->


## Overview

A menu flyout opens a menu when the user activates a trigger element.
Put the trigger (for example a `scale-button`) in the `trigger` slot and one `scale-menu-flyout-list` as the default child.
Put `scale-menu-flyout-item` and `scale-menu-flyout-divider` elements in the list.
The component sets `aria-haspopup` and `aria-expanded` on the trigger and closes the menu on outside click, scroll, Tab and selection.

## Properties

| Property          | Attribute           | Description                                                                                                                                                                           | Type                                                                                | Default          |
| ----------------- | ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ---------------- |
| `closeOnSelect`   | `close-on-select`   | (optional) Set to `false` to keep the menu open when the user selects an item. Use it for menus with checkable items.                                                                 | `boolean`                                                                           | `true`           |
| `direction`       | `direction`         | (optional) Preferred position of the menu relative to the trigger. The menu flips to the other side if there is not enough space. This value overrides `direction` on the child list. | `"bottom-left" \| "bottom-right" \| "left" \| "right" \| "top-left" \| "top-right"` | `'bottom-right'` |
| `styles`          | `styles`            | (optional) Injected styles                                                                                                                                                            | `string`                                                                            | `undefined`      |
| `triggerHasPopup` | `trigger-has-popup` | (optional) Set to `false` to not add `aria-haspopup="true"` to the trigger and to items with a sublist.                                                                               | `boolean`                                                                           | `true`           |


## Slots

| Slot        | Description                                                               |
| ----------- | ------------------------------------------------------------------------- |
|             | One `scale-menu-flyout-list` element.                                     |
| `"trigger"` | The element that opens and closes the menu, for example a `scale-button`. |


## Shadow Parts

| Part        | Description                                                                      |
| ----------- | -------------------------------------------------------------------------------- |
| `"trigger"` | The wrapper around the `trigger` slot. It handles the click that opens the menu. |


## CSS Custom Properties

| Name               | Description                                              |
| ------------------ | -------------------------------------------------------- |
| `--spacing-x-list` | Horizontal margin between the trigger and the menu list. |
| `--spacing-y-list` | Vertical margin between the trigger and the menu list.   |


## Dependencies

### Used by

 - [scale-app-header](../telekom/app-header)
 - [scale-data-grid](../data-grid)
 - [scale-telekom-header-data-back-compat](../telekom/telekom-header-data-back-compat)
 - [scale-telekom-profile-menu](../telekom/telekom-profile-menu)

### Graph
```mermaid
graph TD;
  scale-app-header --> scale-menu-flyout
  scale-data-grid --> scale-menu-flyout
  scale-telekom-header-data-back-compat --> scale-menu-flyout
  scale-telekom-profile-menu --> scale-menu-flyout
  style scale-menu-flyout fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
