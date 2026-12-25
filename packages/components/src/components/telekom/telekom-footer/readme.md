# scale-telekom-footer



<!-- Auto Generated Below -->


## Overview

The content of a `scale-telekom-footer`: the logo, a notice (for example the copyright) and a list of links.
Put it as the only child of `scale-telekom-footer`.

## Properties

| Property        | Attribute         | Description                                                                                             | Type      | Default          |
| --------------- | ----------------- | ------------------------------------------------------------------------------------------------------- | --------- | ---------------- |
| `logoHideTitle` | `logo-hide-title` | (optional) Set to `true` to remove the title from the logo.                                             | `boolean` | `false`          |
| `logoHref`      | `logo-href`       | (optional) URL of the logo link. If it is empty, the logo is not focusable.                             | `string`  | `''`             |
| `logoTitle`     | `logo-title`      | (optional) Accessible name of the logo. Change it to translate the text or to describe the link target. | `string`  | `'Telekom Logo'` |


## Slots

| Slot                    | Description                                                                                            |
| ----------------------- | ------------------------------------------------------------------------------------------------------ |
| `"extended-navigation"` | Optional `scale-telekom-footer-extended-navigation` element above the footer.                          |
| `"navigation"`          | A `ul` element with `li` and `a` elements for the footer links (for example imprint and data privacy). |
| `"notice"`              | Short text, for example "© Deutsche Telekom AG".                                                       |


## Shadow Parts

| Part           | Description                                     |
| -------------- | ----------------------------------------------- |
| `"app-logo"`   | The `scale-logo` element.                       |
| `"base"`       | The container of the logo and the body.         |
| `"body"`       | The container of the notice and the navigation. |
| `"logo"`       | The container of the logo.                      |
| `"navigation"` | The container of the `navigation` slot.         |
| `"notice"`     | The container of the `notice` slot.             |


## Dependencies

### Used by

 - [scale-telekom-footer-data-back-compat](../telekom-footer-data-back-compat)

### Depends on

- [scale-logo](../logo)

### Graph
```mermaid
graph TD;
  scale-telekom-footer-content --> scale-logo
  scale-logo --> scale-logo-svg
  scale-telekom-footer-data-back-compat --> scale-telekom-footer-content
  style scale-telekom-footer-content fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
