# app-navigation-user-menu



<!-- Auto Generated Below -->


## Overview

Internal. Renders the user menu content of `scale-telekom-profile-menu` (and of the deprecated `scale-app-header`). Do not use it directly; use `scale-telekom-profile-menu`.

## Properties

| Property     | Attribute    | Description | Type         | Default     |
| ------------ | ------------ | ----------- | ------------ | ----------- |
| `hide`       | --           |             | `() => void` | `undefined` |
| `navigation` | `navigation` |             | `any`        | `undefined` |
| `styles`     | `styles`     |             | `string`     | `undefined` |


## Events

| Event       | Description | Type               |
| ----------- | ----------- | ------------------ |
| `closeMenu` |             | `CustomEvent<any>` |


## Slots

| Slot | Description      |
| ---- | ---------------- |
|      | The default slot |


## Shadow Parts

| Part                | Description |
| ------------------- | ----------- |
| `"button"`          |             |
| `"item"`            |             |
| `"rule-horizontal"` |             |
| `"userInfo"`        |             |


## Dependencies

### Used by

 - [scale-app-header](../app-header)
 - [scale-telekom-header-data-back-compat](../telekom-header-data-back-compat)
 - [scale-telekom-profile-menu](../telekom-profile-menu)

### Depends on

- [scale-button](../../button)
- [scale-icon](../../icon)

### Graph
```mermaid
graph TD;
  app-navigation-user-menu --> scale-button
  app-navigation-user-menu --> scale-icon
  scale-app-header --> app-navigation-user-menu
  scale-telekom-header-data-back-compat --> app-navigation-user-menu
  scale-telekom-profile-menu --> app-navigation-user-menu
  style app-navigation-user-menu fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
