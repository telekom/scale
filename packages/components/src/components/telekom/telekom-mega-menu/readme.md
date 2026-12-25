# scale-telekom-mega-menu-column



<!-- Auto Generated Below -->


## Overview

One column in a `scale-telekom-mega-menu`: an optional icon, a heading (second navigation level) and a list of links (third level).
Put a link with `slot="heading"`, an optional `scale-icon-*` with `slot="icon"`, and a `ul` with links in the default slot.

Usage example:

```html
 <scale-telekom-mega-menu-column>
   <scale-icon-home-home slot="icon"></scale-icon-home-home>
   <a href="#" slot="heading">My heading</a>
   <ul>
     <li><a href="#">Link One</a></li>
     <li><a href="#">Link Two</a></li>
     <li><a href="#">Link Three</a></li>
     <li><a href="#">Link Four</a></li>
   </ul>
 </scale-telekom-mega-menu-column>
```

## Properties

| Property       | Attribute       | Description                                                                    | Type     | Default |
| -------------- | --------------- | ------------------------------------------------------------------------------ | -------- | ------- |
| `headingLevel` | `heading-level` | (optional) Heading level (`aria-level`) of the column heading. Default is `2`. | `number` | `2`     |


## Slots

| Slot        | Description                                                                           |
| ----------- | ------------------------------------------------------------------------------------- |
|             | The links of the column, normally a `ul` with `li` and `a` elements.                  |
| `"heading"` | The column heading, normally an `a` element.                                          |
| `"icon"`    | Optional `scale-icon-*` element before the heading. It is hidden from screen readers. |


## Shadow Parts

| Part                 | Description                                                                              |
| -------------------- | ---------------------------------------------------------------------------------------- |
| `"base"`             | The container of the column.                                                             |
| `"body"`             | The container of the heading and the links.                                              |
| `"heading"`          | The heading element (`role="heading"`).                                                  |
| `"heading-has-link"` | Set on the container together with `base` when the heading slot contains an `a` element. |
| `"icon"`             | The container of the `icon` slot.                                                        |
| `"icon-arrow-right"` | The arrow icon after the heading.                                                        |


## CSS Custom Properties

| Name               | Description                             |
| ------------------ | --------------------------------------- |
| `--spacing-x-icon` | Space between the icon and the heading. |


## Dependencies

### Used by

 - [scale-telekom-header-data-back-compat](../telekom-header-data-back-compat)

### Depends on

- [scale-icon-navigation-right](../../icons/navigation-right)

### Graph
```mermaid
graph TD;
  scale-telekom-mega-menu-column --> scale-icon-navigation-right
  scale-telekom-header-data-back-compat --> scale-telekom-mega-menu-column
  style scale-telekom-mega-menu-column fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
