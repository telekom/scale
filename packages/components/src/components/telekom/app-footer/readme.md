# scale-app-footer



<!-- Auto Generated Below -->


## Overview

Deprecated. The old Telekom footer. Use `scale-telekom-footer` with `scale-telekom-footer-content`.

## Properties

| Property              | Attribute                | Description                    | Type     | Default                   |
| --------------------- | ------------------------ | ------------------------------ | -------- | ------------------------- |
| `copyright`           | `copyright`              |                                | `string` | `'© Deutsche Telekom AG'` |
| `footerNavigation`    | `footer-navigation`      |                                | `any`    | `[]`                      |
| `logoAriaDescribedBy` | `logo-aria-described-by` |                                | `string` | `undefined`               |
| `logoClick`           | `logo-click`             |                                | `any`    | `undefined`               |
| `logoHref`            | `logo-href`              |                                | `string` | `undefined`               |
| `logoTitle`           | `logo-title`             |                                | `string` | `undefined`               |
| `styles`              | `styles`                 | (optional) Injected CSS styles | `string` | `undefined`               |
| `variant`             | `variant`                |                                | `string` | `'standard'`              |


## Slots

| Slot           | Description |
| -------------- | ----------- |
| `"logo"`       |             |
| `"navigation"` |             |


## Dependencies

### Depends on

- [scale-logo](../logo)
- [scale-icon](../../icon)

### Graph
```mermaid
graph TD;
  scale-app-footer --> scale-logo
  scale-app-footer --> scale-icon
  scale-logo --> scale-logo-svg
  style scale-app-footer fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
