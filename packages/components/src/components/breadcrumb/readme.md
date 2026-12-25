# scale-breadcrumb



<!-- Auto Generated Below -->


## Overview

A breadcrumb shows the path from the start page to the current page.
Put `a` or `scale-link` elements (or plain text elements) as children, in order from the start page to the current page.
The component renders the children as a list and marks the last item with `aria-current="page"`.

## Properties

| Property    | Attribute   | Description                                                                                                                           | Type     | Default     |
| ----------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------- | -------- | ----------- |
| `separator` | `separator` | (optional) Text to show between the items, for example `/`. Use the `separator` slot for HTML content. Default is a right arrow icon. | `string` | `undefined` |
| `styles`    | `styles`    | (optional) Injected CSS styles                                                                                                        | `string` | `undefined` |


## Slots

| Slot          | Description                                                                                                        |
| ------------- | ------------------------------------------------------------------------------------------------------------------ |
|               | The breadcrumb items, for example `a` or `scale-link` elements. The component reads their `href` and text content. |
| `"separator"` | Custom separator content. The component copies its inner HTML between the items.                                   |


## Shadow Parts

| Part          | Description                                                           |
| ------------- | --------------------------------------------------------------------- |
| `"base"`      | The `nav` element.                                                    |
| `"current"`   | The last item (the current page). Set together with `link` or `item`. |
| `"item"`      | The text of an item that has no `href`.                               |
| `"link"`      | The link of an item that has an `href` (or is a `scale-link`).        |
| `"list"`      | The `ol` list element.                                                |
| `"list-item"` | Each `li` element.                                                    |
| `"separator"` | The separator between two items.                                      |


## CSS Custom Properties

| Name                    | Description                                                                                        |
| ----------------------- | -------------------------------------------------------------------------------------------------- |
| `--color-current`       | Text color of the current (last) item.                                                             |
| `--color-link`          | Text color of the links.                                                                           |
| `--color-link-active`   | Text color of a link while it is pressed.                                                          |
| `--color-link-hover`    | Text color of a link on hover.                                                                     |
| `--color-separator`     | Color of the separator.                                                                            |
| `--focus-outline`       | Outline of a link that has focus.                                                                  |
| `--font-current`        | Font of the current (last) item.                                                                   |
| `--font-size-list-item` | Font size of the items.                                                                            |
| `--radius-link`         | Corner radius of the links (visible on the focus outline).                                         |
| `--spacing-left`        | Left margin of the breadcrumb. Default is negative so the first item text aligns with the content. |
| `--spacing-x-item`      | Horizontal padding of each item.                                                                   |
| `--spacing-y-item`      | Vertical padding of each item.                                                                     |


## Dependencies

### Depends on

- [scale-icon-navigation-right](../icons/navigation-right)

### Graph
```mermaid
graph TD;
  scale-breadcrumb --> scale-icon-navigation-right
  style scale-breadcrumb fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
