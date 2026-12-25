# scale-nav-main



<!-- Auto Generated Below -->


## Overview

Deprecated. Internal part of `scale-app-header` (main navigation item). Use `scale-telekom-header` with `scale-telekom-nav-item`.

## Properties

| Property            | Attribute              | Description                                                                      | Type      | Default                 |
| ------------------- | ---------------------- | -------------------------------------------------------------------------------- | --------- | ----------------------- |
| `active`            | `active`               | (optional) if this item is active                                                | `boolean` | `undefined`             |
| `clickLink`         | `click-link`           |                                                                                  | `any`     | `undefined`             |
| `href`              | `href`                 | (optional) href value                                                            | `string`  | `'javascript:void(0);'` |
| `innerId`           | `inner-id`             | (optional) inner element id                                                      | `string`  | `undefined`             |
| `isActive`          | `is-active`            | <span style="color:red">**[DEPRECATED]**</span> Use `active`.<br/><br/>          | `boolean` | `undefined`             |
| `isMegaMenuVisible` | `is-mega-menu-visible` | <span style="color:red">**[DEPRECATED]**</span> Use `megaMenuVisible`.<br/><br/> | `boolean` | `false`                 |
| `megaMenuVisible`   | `mega-menu-visible`    | (optional) if this mega-menu is visible                                          | `boolean` | `false`                 |
| `name`              | `name`                 | (optional) name value                                                            | `string`  | `undefined`             |
| `popup`             | `popup`                |                                                                                  | `boolean` | `undefined`             |
| `target`            | `target`               | (optional) target value                                                          | `string`  | `'_self'`               |


## Slots

| Slot | Description      |
| ---- | ---------------- |
|      | The default slot |


## Dependencies

### Used by

 - [scale-app-header](../app-header)

### Graph
```mermaid
graph TD;
  scale-app-header --> scale-nav-main
  style scale-nav-main fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
