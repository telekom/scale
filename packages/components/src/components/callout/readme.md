# scale-callout



<!-- Auto Generated Below -->


## Overview

Callout is a round label that draws attention to a short text, for example a price or "New".
By default it has absolute position. Put it in a parent element with `position: relative` and set `top`, `right`, `bottom` or `left`.
Each direct child shows on its own line.
Add the class `scl-callout-text-small` or `scl-callout-text-large` to a child to change its font size.

## Properties

| Property   | Attribute  | Description                                                                                                                                | Type     | Default     |
| ---------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------ | -------- | ----------- |
| `bottom`   | `bottom`   | (optional) CSS `bottom` value for the absolute position. A number without unit gets `px`. Other units (for example `5%`) stay as they are. | `string` | `undefined` |
| `left`     | `left`     | (optional) CSS `left` value for the absolute position. A number without unit gets `px`. Other units (for example `5%`) stay as they are.   | `string` | `undefined` |
| `right`    | `right`    | (optional) CSS `right` value for the absolute position. A number without unit gets `px`. Other units (for example `5%`) stay as they are.  | `string` | `undefined` |
| `rotation` | `rotation` | (optional) Rotation of the callout in degrees, for example `-10`.                                                                          | `number` | `0`         |
| `styles`   | `styles`   | (optional) Injected CSS styles                                                                                                             | `string` | `undefined` |
| `top`      | `top`      | (optional) CSS `top` value for the absolute position. A number without unit gets `px`. Other units (for example `5%`) stay as they are.    | `string` | `undefined` |
| `variant`  | `variant`  | (optional) Color variant of the callout: `primary` (magenta), `blue`, `white` or `black`. If not set, the callout has a dark background.   | `string` | `undefined` |


## Slots

| Slot | Description                                                |
| ---- | ---------------------------------------------------------- |
|      | The text content of the callout. Use one element per line. |


## Shadow Parts

| Part     | Description                                                                     |
| -------- | ------------------------------------------------------------------------------- |
| `"base"` | The inner wrapper around the slotted content. It sets the padding and the font. |


## CSS Custom Properties

| Name             | Description                                                  |
| ---------------- | ------------------------------------------------------------ |
| `--aspect-ratio` | Aspect ratio of the callout. Default: `1 / 1` (circle).      |
| `--background`   | Background color of the callout. The `variant` prop sets it. |
| `--color`        | Text color of the callout. The `variant` prop sets it.       |
| `--font-large`   | Font of children with the class `scl-callout-text-large`.    |
| `--font-medium`  | Default font of the content.                                 |
| `--font-small`   | Font of children with the class `scl-callout-text-small`.    |
| `--min-width`    | Minimum width and height of the callout.                     |
| `--position`     | CSS `position` of the callout. Default: `absolute`.          |
| `--spacing`      | Inner padding of the callout.                                |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
