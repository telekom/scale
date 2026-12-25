# scale-accordion



<!-- Auto Generated Below -->


## Overview

Accordion groups several `scale-collapsible` panels.
Use it to show a list of sections that the user can expand and collapse.
Put `scale-collapsible` elements as direct children.

## Properties

| Property       | Attribute       | Description                                                                                                                                                                                                                                                                                                                                                                                     | Type                | Default     |
| -------------- | --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- | ----------- |
| `dependent`    | `dependent`     | If `true`, only one `scale-collapsible` child can be open at a time. When the user opens one, the accordion closes the others.                                                                                                                                                                                                                                                                  | `boolean`           | `false`     |
| `expanded`     | `expanded`      | If `true`, all `scale-collapsible` children are open when the accordion loads. Has no effect when `dependent` is `true`.                                                                                                                                                                                                                                                                        | `boolean`           | `false`     |
| `headingLevel` | `heading-level` | Heading level (`aria-level`) that the accordion sets on all `scale-collapsible` children. Set it so the headings fit the heading structure of the page. If `null` and `icon-location` is `left`, each child keeps its own `heading-level`. If `icon-location` is `right`, or when it changes, the accordion sets this value (also `null`) on all children, so set a heading level in that case. | `number`            | `null`      |
| `iconLocation` | `icon-location` | (optional) Position of the expand/collapse icon in the heading of each `scale-collapsible` child: `left` or `right`. The accordion sets this value on all children.                                                                                                                                                                                                                             | `"left" \| "right"` | `'left'`    |
| `styles`       | `styles`        | (optional) Injected CSS styles                                                                                                                                                                                                                                                                                                                                                                  | `string`            | `undefined` |


## Slots

| Slot | Description                                        |
| ---- | -------------------------------------------------- |
|      | The `scale-collapsible` children of the accordion. |


## Shadow Parts

| Part     | Description                                          |
| -------- | ---------------------------------------------------- |
| `"base"` | The wrapper element around the slotted collapsibles. |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
