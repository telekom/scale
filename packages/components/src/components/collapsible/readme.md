# scale-collapsible



<!-- Auto Generated Below -->


## Overview

Collapsible is a section with a heading button that shows or hides its content.
Use it alone, or put several in a `scale-accordion`.
The heading button has `aria-expanded`, and the content is a `region` labelled by the heading.

## Properties

| Property       | Attribute       | Description                                                                                                                                                    | Type                | Default     |
| -------------- | --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- | ----------- |
| `expanded`     | `expanded`      | If `true`, the content is visible. The value changes when the user clicks the heading button.                                                                  | `boolean`           | `undefined` |
| `headingLevel` | `heading-level` | Heading level (`aria-level`) of the heading, from 1 to 6. Set it so the heading fits the heading structure of the page. A parent `scale-accordion` can set it. | `number`            | `2`         |
| `iconLocation` | `icon-location` | (optional) Position of the expand/collapse icon in the heading button: `left` or `right`. A parent `scale-accordion` can set it.                               | `"left" \| "right"` | `'left'`    |
| `styles`       | `styles`        | (optional) Injected CSS styles                                                                                                                                 | `string`            | `undefined` |


## Events

| Event          | Description                                                                                                                                        | Type                                  |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| `scale-expand` | Fires when the user clicks the heading button and the state changes. `detail.expanded` is the new state. A parent `scale-accordion` listens to it. | `CustomEvent<CollapsibleEventDetail>` |


## Slots

| Slot        | Description                                               |
| ----------- | --------------------------------------------------------- |
|             | The content that shows when the collapsible is expanded.  |
| `"heading"` | The heading text. It is placed inside the heading button. |


## Shadow Parts

| Part            | Description                                                                      |
| --------------- | -------------------------------------------------------------------------------- |
| `"base"`        | The wrapper of the collapsible. It also gets the part name `expanded` when open. |
| `"button"`      | The button that toggles the content.                                             |
| `"button-text"` | The wrapper of the heading text.                                                 |
| `"content"`     | The wrapper of the content.                                                      |
| `"heading"`     | The heading element (`h2` with `aria-level` from `heading-level`).               |
| `"icon"`        | The expand/collapse icon. It also gets the part name `expanded` when open.       |


## CSS Custom Properties

| Name                         | Description                                    |
| ---------------------------- | ---------------------------------------------- |
| `--background-button-hover`  | Background of the heading button on hover.     |
| `--border-width-button`      | Border width of the heading button.            |
| `--color-button-active`      | Text color of the heading button when pressed. |
| `--color-button-hover`       | Text color of the heading button on hover.     |
| `--focus-outline`            | Focus outline of the heading button.           |
| `--font`                     | Font of the heading button.                    |
| `--radius-button`            | Corner radius of the heading button.           |
| `--spacing-bottom-content`   | Bottom margin of the content.                  |
| `--spacing-left-button`      | Left padding of the heading button.            |
| `--spacing-left-button-text` | Space between the icon and the heading text.   |
| `--spacing-left-content`     | Left padding of the content.                   |
| `--spacing-right-content`    | Right padding of the content.                  |
| `--spacing-top-content`      | Top margin of the content.                     |
| `--spacing-y`                | Vertical margin of the collapsible.            |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
