# scale-pagination



<!-- Auto Generated Below -->


## Overview

A pagination lets users move through a list of elements page by page.
It shows the range of the current page (for example `11-20 / 95`) and buttons for the first, previous, next and last page.
The component does not show the data. Listen to `scale-pagination` and show the elements from `detail.startElement`.

## Properties

| Property                | Attribute                  | Description                                                                                                                                                   | Type                 | Default                 |
| ----------------------- | -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------------- |
| `ariaLabelFirstPage`    | `aria-label-first-page`    | (optional) Accessible label of the "first page" button. Change it to translate the text.                                                                      | `string`             | `'Go to first page'`    |
| `ariaLabelLastPage`     | `aria-label-last-page`     | (optional) Accessible label of the "last page" button. Change it to translate the text.                                                                       | `string`             | `'Go to last page'`     |
| `ariaLabelNextPage`     | `aria-label-next-page`     | (optional) Accessible label of the "next page" button. Change it to translate the text.                                                                       | `string`             | `'Go to next page'`     |
| `ariaLabelPreviousPage` | `aria-label-previous-page` | (optional) Accessible label of the "previous page" button. Change it to translate the text.                                                                   | `string`             | `'Go to previous page'` |
| `hideBorder`            | `hide-border`              | (optional) Set to `true` to hide the top and bottom borders, for example when the pagination is in a card or below a table.                                   | `boolean`            | `false`                 |
| `hideBorders`           | `hide-borders`             | <span style="color:red">**[DEPRECATED]**</span> Use `hideBorder`.<br/><br/>                                                                                   | `boolean`            | `false`                 |
| `pageSize`              | `page-size`                | (optional) Number of elements on each page. The buttons move `startElement` by this number.                                                                   | `number`             | `10`                    |
| `size`                  | `size`                     | <span style="color:red">**[DEPRECATED]**</span> Use CSS custom properties (for example `--height-button`) to change the size.<br/><br/>                       | `"large" \| "small"` | `undefined`             |
| `small`                 | `small`                    | <span style="color:red">**[DEPRECATED]**</span> Use CSS custom properties (for example `--height-button`) to change the size.<br/><br/>                       | `boolean`            | `false`                 |
| `startElement`          | `start-element`            | (optional) Zero-based index of the first element on the current page. The component changes it when the user clicks a button. Set it to show a specific page. | `number`             | `0`                     |
| `styles`                | `styles`                   | (optional) Injected styles                                                                                                                                    | `string`             | `undefined`             |
| `totalElements`         | `total-elements`           | (optional) Total number of elements in all pages. The component uses it for the range text and to disable the next and last buttons.                          | `number`             | `1`                     |


## Events

| Event              | Description                                                                                                                                                                                                           | Type                                 |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ |
| `scale-pagination` | Fires when the user clicks a page button. `detail`: `{ startElement, direction }`. `startElement` is the new zero-based index of the first element on the page. `direction` is `FIRST`, `PREVIOUS`, `NEXT` or `LAST`. | `CustomEvent<PaginationEventDetail>` |


## Shadow Parts

| Part                | Description                                                                |
| ------------------- | -------------------------------------------------------------------------- |
| `"first-prompt"`    | The "first page" button.                                                   |
| `"hide-borders"`    | Set on the container together with `pagination` when `hide-border` is set. |
| `"info"`            | The range text (`start-end / total`) on wide screens.                      |
| `"info-responsive"` | The range text on small screens (below 640px).                             |
| `"last-prompt"`     | The "last page" button.                                                    |
| `"next-prompt"`     | The "next page" button.                                                    |
| `"pagination"`      | The container of the component.                                            |
| `"prev-prompt"`     | The "previous page" button.                                                |


## CSS Custom Properties

| Name                          | Description                                                      |
| ----------------------------- | ---------------------------------------------------------------- |
| `--border`                    | Border of the range text and the buttons.                        |
| `--border-button`             | Border of the buttons.                                           |
| `--color`                     | Text color of the range text.                                    |
| `--color-active`              | Icon and border color of a button while it is pressed.           |
| `--color-button`              | Text color of the buttons.                                       |
| `--color-hover`               | Icon color of a button on hover.                                 |
| `--focus-outline`             | Outline of a button that has focus.                              |
| `--font-size`                 | Font size of the range text.                                     |
| `--height-button`             | Height of the buttons.                                           |
| `--line-height-info`          | Line height of the range text.                                   |
| `--padding-info`              | Horizontal padding of the range text.                            |
| `--radius`                    | Corner radius of the outer corners.                              |
| `--radius-first-prompt`       | Corner radius of the "first page" button.                        |
| `--radius-first-prompt-stack` | Corner radius of the "first page" button on small screens.       |
| `--radius-last-prompt`        | Corner radius of the "last page" button.                         |
| `--radius-last-prompt-stack`  | Corner radius of the "last page" button on small screens.        |
| `--stroke-svg`                | Icon color of the enabled buttons.                               |
| `--stroke-svg-high-contrast`  | Icon color of the buttons in forced colors (high contrast) mode. |
| `--width-button`              | Width of the buttons.                                            |


## Dependencies

### Used by

 - [scale-data-grid](../data-grid)

### Depends on

- [scale-icon-navigation-double-left](../icons/navigation-double-left)
- [scale-icon-navigation-left](../icons/navigation-left)
- [scale-icon-navigation-right](../icons/navigation-right)
- [scale-icon-navigation-double-right](../icons/navigation-double-right)

### Graph
```mermaid
graph TD;
  scale-pagination --> scale-icon-navigation-double-left
  scale-pagination --> scale-icon-navigation-left
  scale-pagination --> scale-icon-navigation-right
  scale-pagination --> scale-icon-navigation-double-right
  scale-data-grid --> scale-pagination
  style scale-pagination fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
