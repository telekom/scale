# scale-grid-item



<!-- Auto Generated Below -->


## Overview

Grid item is one cell of a `scale-grid`. Use it only as a direct child of `scale-grid`.
The responsive props take a comma-separated list of values for the breakpoints `sm,md,lg,xl,xxl`, for example `size="4,4,8"`. An empty or missing value takes the value of the previous breakpoint.
The component has no shadow DOM. When `size` or `offset` changes, the layout updates.

## Properties

| Property | Attribute | Description                                                                                                                                                           | Type     | Default     |
| -------- | --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | ----------- |
| `offset` | `offset`  | (optional) Grid column line where the item starts (1 is the first column), per breakpoint, comma-separated (`sm,md,lg,xl,xxl`), for example `1,3,5`. Default: `auto`. | `string` | `undefined` |
| `size`   | `size`    | (optional) Number of columns that the item spans, per breakpoint, comma-separated (`sm,md,lg,xl,xxl`), for example `4,4,8`. Default: `4`.                             | `string` | `undefined` |


## Slots

| Slot | Description                   |
| ---- | ----------------------------- |
|      | The content of the grid cell. |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
