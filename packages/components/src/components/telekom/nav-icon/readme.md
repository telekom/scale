# scale-nav-icon



<!-- Auto Generated Below -->


## Overview

Deprecated. Internal part of `scale-app-header` (icon navigation item). Use `scale-telekom-header` with `scale-telekom-nav-item`.

## Properties

| Property                  | Attribute                     | Description                                                                     | Type      | Default                 |
| ------------------------- | ----------------------------- | ------------------------------------------------------------------------------- | --------- | ----------------------- |
| `active`                  | `active`                      | (optional) if this item is active                                               | `boolean` | `undefined`             |
| `badge`                   | `badge`                       |                                                                                 | `boolean` | `false`                 |
| `badgeLabel`              | `badge-label`                 |                                                                                 | `number`  | `undefined`             |
| `clickLink`               | `click-link`                  |                                                                                 | `any`     | `undefined`             |
| `href`                    | `href`                        | (optional) href value                                                           | `string`  | `'javascript:void(0);'` |
| `icon`                    | `icon`                        |                                                                                 | `string`  | `undefined`             |
| `isActive`                | `is-active`                   | <span style="color:red">**[DEPRECATED]**</span> Use `active`.<br/><br/>         | `boolean` | `undefined`             |
| `isMobileMenuOpen`        | `is-mobile-menu-open`         | <span style="color:red">**[DEPRECATED]**</span> Use `mobileMenuOpen`.<br/><br/> | `boolean` | `false`                 |
| `mobileMenuOpen`          | `mobile-menu-open`            |                                                                                 | `boolean` | `false`                 |
| `refMobileMenuToggle`     | `ref-mobile-menu-toggle`      |                                                                                 | `any`     | `undefined`             |
| `refMobileUserMenuToggle` | `ref-mobile-user-menu-toggle` |                                                                                 | `any`     | `undefined`             |
| `refUserMenuToggle`       | `ref-user-menu-toggle`        |                                                                                 | `any`     | `undefined`             |


## Slots

| Slot | Description      |
| ---- | ---------------- |
|      | The default slot |


## Dependencies

### Used by

 - [scale-app-header](../app-header)

### Depends on

- [scale-notification-badge](../../notification-badge)
- [scale-icon](../../icon)

### Graph
```mermaid
graph TD;
  scale-nav-icon --> scale-notification-badge
  scale-nav-icon --> scale-icon
  scale-app-header --> scale-nav-icon
  style scale-nav-icon fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
