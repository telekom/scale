# scale-loading



<!-- Auto Generated Below -->


## Overview

Loading spinner shows that content is loading or a process is running.
It has an animated circle and an optional visible text. A hidden live region tells screen readers about the loading state.

## Properties

| Property             | Attribute             | Description                                                                                                                                                | Type                         | Default        |
| -------------------- | --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- | -------------- |
| `accessibilityTitle` | `accessibility-title` | Text for screen readers in the live region. If not set, the component uses `text`, or "Loading" if `text` is also not set. Translate it for your language. | `string`                     | `undefined`    |
| `alignment`          | `alignment`           | Position of the text relative to the circle: `horizontal` (text on the right) or `vertical` (text below).                                                  | `"horizontal" \| "vertical"` | `'horizontal'` |
| `size`               | `size`                | Size of the circle: `small` (24px) or `large` (48px).                                                                                                      | `"large" \| "small"`         | `'small'`      |
| `text`               | `text`                | Visible text next to the circle, for example "Loading data". Screen readers read it if `accessibility-title` is not set.                                   | `string`                     | `undefined`    |
| `variant`            | `variant`             | Color variant: `primary` (magenta, for light backgrounds) or `white` (for dark or colored backgrounds).                                                    | `"primary" \| "white"`       | `'primary'`    |


## Shadow Parts

| Part          | Description                                                                                                                                          |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `"container"` | The wrapper of the animated circles.                                                                                                                 |
| `"spinner"`   | The wrapper of the spinner. It also gets the part names `alignment-<alignment>`, `variant-<variant>`, `size-<size>` and `text` (when `text` is set). |
| `"text"`      | The visible text. Only present when `text` is set.                                                                                                   |


## CSS Custom Properties

| Name                           | Description                                                          |
| ------------------------------ | -------------------------------------------------------------------- |
| `--color-circle-primary`       | Color of the animated circle for the `primary` variant.              |
| `--color-circle-primary-inner` | Color of the background circle for the `primary` variant.            |
| `--color-circle-white-inner`   | Color of the background circle for the `white` variant.              |
| `--color-text-primary`         | Color of the text for the `primary` variant.                         |
| `--color-text-white`           | Color of the text for the `white` variant.                           |
| `--line-height-size-large`     | Line height of the text for `size="large"` and horizontal alignment. |
| `--line-height-size-small`     | Line height of the text for `size="small"` and horizontal alignment. |
| `--size-inner-large`           | Size of the animated circle for `size="large"`.                      |
| `--size-inner-small`           | Size of the animated circle for `size="small"`.                      |
| `--size-outer-large`           | Size of the background circle and the container for `size="large"`.  |
| `--size-outer-small`           | Size of the background circle and the container for `size="small"`.  |
| `--spacing-horizontal`         | Space between the circle and the text for horizontal alignment.      |
| `--spacing-vertical`           | Space between the circle and the text for vertical alignment.        |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
