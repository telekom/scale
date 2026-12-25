# app-navigation-main-mobile



<!-- Auto Generated Below -->


## Overview

Deprecated. Internal part of `scale-app-header` (mobile main navigation). Use `scale-telekom-header` with `scale-telekom-mobile-menu`.

## Properties

| Property        | Attribute         | Description | Type         | Default     |
| --------------- | ----------------- | ----------- | ------------ | ----------- |
| `activeRouteId` | `active-route-id` |             | `string`     | `undefined` |
| `hide`          | --                |             | `() => void` | `undefined` |
| `navigation`    | --                |             | `MenuItem[]` | `undefined` |


## Events

| Event       | Description | Type               |
| ----------- | ----------- | ------------------ |
| `closeMenu` |             | `CustomEvent<any>` |


## Dependencies

### Used by

 - [scale-app-header](../app-header)

### Depends on

- [scale-icon-navigation-left](../../icons/navigation-left)
- [scale-icon-navigation-right](../../icons/navigation-right)

### Graph
```mermaid
graph TD;
  app-navigation-main-mobile --> scale-icon-navigation-left
  app-navigation-main-mobile --> scale-icon-navigation-right
  scale-app-header --> app-navigation-main-mobile
  style app-navigation-main-mobile fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
