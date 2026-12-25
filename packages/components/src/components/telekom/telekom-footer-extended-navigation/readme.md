# scale-telekom-footer-extended-navigation-column



<!-- Auto Generated Below -->


## Overview

One column of links in a `scale-telekom-footer-extended-navigation`.
Put a `ul` with `li` and `a` elements inside it. On small screens the heading is a button that shows and hides the links. On medium and larger screens the links are always visible.

## Properties

| Property       | Attribute       | Description                                                                                                             | Type      | Default     |
| -------------- | --------------- | ----------------------------------------------------------------------------------------------------------------------- | --------- | ----------- |
| `expanded`     | `expanded`      | (optional) Set to `true` to show the links on small screens. The component changes it when the user clicks the heading. | `boolean` | `false`     |
| `heading`      | `heading`       | Heading text of the column.                                                                                             | `string`  | `undefined` |
| `headingLevel` | `heading-level` | (optional) Heading level (`aria-level`) of the column heading, for example `2` or `3`. Default is `2`.                  | `string`  | `'2'`       |


## Slots

| Slot | Description                                                             |
| ---- | ----------------------------------------------------------------------- |
|      | The links of the column, for example a `ul` with `li` and `a` elements. |


## Shadow Parts

| Part                                                | Description                                                                                               |
| --------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `"expanded"`                                        | Set on the container together with `telekom-footer-extended-navigation-column` when `expanded` is `true`. |
| `"heading"`                                         | The heading without a button (medium and larger screens).                                                 |
| `"heading-button"`                                  | The toggle button in the heading (small screens).                                                         |
| `"heading-container"`                               | The container of the two headings.                                                                        |
| `"heading-with-button"`                             | The heading with the toggle button (small screens).                                                       |
| `"links-expanded"`                                  | Set on the links container when `expanded` is `true`.                                                     |
| `"links-hidden"`                                    | Set on the links container when `expanded` is `false`.                                                    |
| `"telekom-footer-extended-navigation-column"`       | The container of the column.                                                                              |
| `"telekom-footer-extended-navigation-column-links"` | The container of the links.                                                                               |


## Dependencies

### Depends on

- [scale-icon-navigation-collapse-down](../../icons/navigation-collapse-down)

### Graph
```mermaid
graph TD;
  scale-telekom-footer-extended-navigation-column --> scale-icon-navigation-collapse-down
  style scale-telekom-footer-extended-navigation-column fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
