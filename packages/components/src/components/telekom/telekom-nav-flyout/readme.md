# scale-telekom-nav-flyout



<!-- Auto Generated Below -->


## Overview

A flyout panel that opens below the header when the user activates a trigger element.
Put it in a `scale-telekom-nav-item` directly after the trigger (`a` or `button`), or set `trigger-selector`.
Put a `scale-telekom-mega-menu`, a `scale-telekom-profile-menu` content or a `scale-telekom-mobile-flyout-canvas` (with `variant="mobile"`) inside it.
The component sets `aria-haspopup` and `aria-expanded` on the trigger. It closes on Escape (and moves focus back to the trigger), on a click outside, on a click on the backdrop and on the `scale-close-nav-flyout` event.

## Properties

| Property          | Attribute          | Description                                                                                                                                                                                                    | Type       | Default     |
| ----------------- | ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- | ----------- |
| `expanded`        | `expanded`         | (optional) Set to `true` to open the flyout. The component changes it when the user opens or closes the flyout.                                                                                                | `boolean`  | `false`     |
| `hover`           | `hover`            | (optional) Set to `true` to open the flyout when the pointer moves over the trigger, and to close it when the pointer leaves. Enter and Space also open it. Use it for main navigation items with a mega menu. | `boolean`  | `false`     |
| `triggerSelector` | `trigger-selector` | (optional) CSS selector of the trigger element, queried in the document. Use it when the trigger is not the previous sibling of the flyout.                                                                    | `string`   | `undefined` |
| `variant`         | `variant`          | (optional) Set to `mobile` for the mobile menu: the flyout covers the full viewport height (`100vh`), starts at the top and has no backdrop. Use it with `scale-telekom-mobile-flyout-canvas`.                 | `"mobile"` | `null`      |


## Events

| Event            | Description                                                                                                                                                                             | Type               |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| `scale-expanded` | Fires after the open or close animation ends. `detail`: `{ expanded }`, `true` when the flyout is open. It bubbles; the parent `scale-telekom-nav-list` uses it to close other flyouts. | `CustomEvent<any>` |


## Methods

### `hide() => Promise<void>`

Closes the flyout with the close animation. Prefer setting `expanded` to `false`.

#### Returns

Type: `Promise<void>`



### `show() => Promise<void>`

Opens the flyout with the open animation. Prefer setting `expanded` to `true`.

#### Returns

Type: `Promise<void>`




## Slots

| Slot | Description         |
| ---- | ------------------- |
|      | The flyout content. |


## Shadow Parts

| Part               | Description                                                      |
| ------------------ | ---------------------------------------------------------------- |
| `"backdrop"`       | The backdrop behind the panel. Not shown for `variant="mobile"`. |
| `"base"`           | The flyout panel.                                                |
| `"expanded"`       | Set on `base` and `backdrop` while the flyout is open.           |
| `"in"`             | Set on `base` and `backdrop` during the open animation.          |
| `"out"`            | Set on `base` and `backdrop` during the close animation.         |
| `"variant-mobile"` | Set on `base` and `backdrop` when `variant` is `mobile`.         |
| `"variant-null"`   | Set on `base` and `backdrop` when `variant` is not set.          |


## CSS Custom Properties

| Name                          | Description                                                               |
| ----------------------------- | ------------------------------------------------------------------------- |
| `--background`                | Background of the panel.                                                  |
| `--background-variant-mobile` | Background of the panel when `variant` is `mobile`.                       |
| `--duration`                  | Duration of the open and close animation of the panel.                    |
| `--duration-backdrop-in`      | Duration of the open animation of the backdrop.                           |
| `--duration-backdrop-out`     | Duration of the close animation of the backdrop.                          |
| `--height`                    | Height of the panel.                                                      |
| `--left`                      | Left position of the panel and the backdrop.                              |
| `--min-height`                | Minimum height of the panel.                                              |
| `--position`                  | CSS `position` of the panel and the backdrop.                             |
| `--shadow`                    | Box shadow of the panel.                                                  |
| `--top`                       | Top position of the panel and the backdrop. Default is the header height. |
| `--translate-x`               | Horizontal start offset of the open animation.                            |
| `--translate-y`               | Vertical start offset of the open animation.                              |
| `--translate-z`               | Z start offset of the open animation.                                     |
| `--width`                     | Width of the panel and the backdrop.                                      |
| `--z-index`                   | Z-index of the panel.                                                     |


## Dependencies

### Used by

 - [scale-telekom-header-data-back-compat](../telekom-header-data-back-compat)
 - [scale-telekom-profile-menu](../telekom-profile-menu)

### Graph
```mermaid
graph TD;
  scale-telekom-header-data-back-compat --> scale-telekom-nav-flyout
  scale-telekom-profile-menu --> scale-telekom-nav-flyout
  style scale-telekom-nav-flyout fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
