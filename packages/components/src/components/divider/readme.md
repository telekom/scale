# scale-divider



<!-- Auto Generated Below -->


## Overview

Divider is a thin line that separates content visually.
It is horizontal by default; set `vertical` for a vertical line, for example between items in a row.
The divider is decorative (`aria-hidden="true"`), so screen readers ignore it.

## Properties

| Property   | Attribute  | Description                                                                                                                                  | Type      | Default     |
| ---------- | ---------- | -------------------------------------------------------------------------------------------------------------------------------------------- | --------- | ----------- |
| `styles`   | `styles`   | (optional) Injected CSS styles                                                                                                               | `string`  | `undefined` |
| `vertical` | `vertical` | (optional) If `true`, the divider is a vertical line. The line takes the height of its container (min. height from `--min-height-vertical`). | `boolean` | `false`     |


## Shadow Parts

| Part                | Description                                                                                                 |
| ------------------- | ----------------------------------------------------------------------------------------------------------- |
| `"base"`            | The wrapper of the line. It sets the padding. It also gets the part name `vertical` when `vertical` is set. |
| `"rule-horizontal"` | The horizontal line (`<hr>`).                                                                               |
| `"rule-vertical"`   | The vertical line.                                                                                          |


## CSS Custom Properties

| Name                    | Description                          |
| ----------------------- | ------------------------------------ |
| `--border-width`        | Thickness of the line.               |
| `--color`               | Color of the line.                   |
| `--height`              | Height of the divider host element.  |
| `--min-height-vertical` | Minimum height of the vertical line. |
| `--spacing`             | Padding around the line.             |
| `--width`               | Width of the divider host element.   |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
