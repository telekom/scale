# scale-grid



<!-- Auto Generated Below -->


## Overview

Grid is a responsive CSS grid container for page layout. Put `scale-grid-item` elements as children.
The default grid has 4 columns (sm), 8 (md, from 640px) and 16 (lg and up, from 1040px).
The responsive props take a comma-separated list of values for the breakpoints `sm,md,lg,xl,xxl`, for example `columns="4,8,12"`. An empty or missing value takes the value of the previous breakpoint.
The grid styles come from the global Scale CSS. The component has no shadow DOM.
The component writes the props as CSS custom properties to its `style` attribute. When a prop changes, the layout updates.

## Properties

| Property   | Attribute   | Description                                                                                                                                                                       | Type     | Default     |
| ---------- | ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | ----------- |
| `columns`  | `columns`   | (optional) Number of columns per breakpoint, comma-separated (`sm,md,lg,xl,xxl`), for example `4,8,16`. Default: `4,8,16,16,16`.                                                  | `string` | `undefined` |
| `gutterX`  | `gutter-x`  | (optional) Gap between rows (CSS `row-gap`) per breakpoint, comma-separated (`sm,md,lg,xl,xxl`), for example `16px,32px`. Default: `2em`.                                         | `string` | `undefined` |
| `gutterY`  | `gutter-y`  | (optional) Gap between columns (CSS `column-gap`) per breakpoint, comma-separated (`sm,md,lg,xl,xxl`), for example `16px,32px`. Default: `2em`.                                   | `string` | `undefined` |
| `maxWidth` | `max-width` | (optional) Maximum width of the grid, as CSS length (for example `1200px`). It applies only at the `xxl` breakpoint (from 1680px). Default: `1504px`. Not responsive.             | `string` | `undefined` |
| `spacing`  | `spacing`   | (optional) Left and right padding of the grid per breakpoint, comma-separated (`sm,md,lg,xl,xxl`), for example `16px,16px,24px`. Default: `1em` (sm, md) and `1.5em` (lg and up). | `string` | `undefined` |


## Slots

| Slot | Description                     |
| ---- | ------------------------------- |
|      | The `scale-grid-item` children. |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
