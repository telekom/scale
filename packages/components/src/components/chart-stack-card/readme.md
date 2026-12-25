# scale-chart-stack-card



<!-- Auto Generated Below -->


## Overview

Chart stack card shows a heading, one horizontal stacked bar and a legend inside a `scale-card`.
Use it to show how a total splits into parts, in percent.
The component is a work in progress (it logs a WIP note in the console). It has no shadow DOM.

## Properties

| Property  | Attribute | Description                                                                                                                                                                                                                                                                                                                                                                        | Type                                 | Default     |
| --------- | --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ | ----------- |
| `data`    | `data`    | Data of the chart: an array of `{ type: string, value: string, percentage: string }`, or the same array as JSON string (for HTML attributes). `type` is the legend label, `value` is the text next to it, and `percentage` (0-100) sets the bar width and the opacity. The component sorts the items by `percentage`, largest first. Items with `percentage` 0 are not in the bar. | `ChartStackCardDataItem[] \| string` | `undefined` |
| `heading` | `heading` | Heading text above the chart.                                                                                                                                                                                                                                                                                                                                                      | `string`                             | `undefined` |


## CSS Custom Properties

| Name                           | Description                                                                                                                                                                                     |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--scl-chart-stack-card-color` | Color of the bar segments and the legend dots. The inner `.chart-stack-card` element sets it again, so set it on that element (for example `scale-chart-stack-card .chart-stack-card { ... }`). |


## Dependencies

### Depends on

- [scale-card](../card)

### Graph
```mermaid
graph TD;
  scale-chart-stack-card --> scale-card
  style scale-chart-stack-card fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
