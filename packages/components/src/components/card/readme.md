# scale-card

<!-- Auto Generated Below -->


## Overview

Card is a container with a raised surface. It groups content about one topic.
If you set `to`, the whole card becomes a link (`<a>`). In that case, do not put buttons or links inside the card.
Without `to`, the card is a `<div>` with `role="group"`.

## Usage

### Card

# Default

<scale-card>
  <h1>Card Title</h1>
  <p>This is card content</p>
</scale-card>


### Card-interactive

### Interactive

<scale-card href="http://example.com" target="_blank">
  <p>click me</p>
</scale-card>



## Properties

| Property | Attribute | Description                                                                                                                                                                            | Type     | Default     |
| -------- | --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | ----------- |
| `label`  | `label`   | (optional) Accessible name of the card (`aria-label`). For a link card, it replaces the text content as the link name. Set it when the content does not describe the link target well. | `string` | `''`        |
| `rel`    | `rel`     | (optional) The `rel` of the link (for example `noopener noreferrer`). Used only with `to`.                                                                                             | `string` | `''`        |
| `styles` | `styles`  | (optional) Injected CSS styles                                                                                                                                                         | `string` | `undefined` |
| `target` | `target`  | (optional) The `target` of the link (for example `_blank`). Used only with `to`.                                                                                                       | `string` | `'_self'`   |
| `to`     | `to`      | (optional) URL of the link. When set, the whole card is a link and shows hover, focus and pressed states.                                                                              | `string` | `''`        |


## Slots

| Slot | Description              |
| ---- | ------------------------ |
|      | The content of the card. |


## Shadow Parts

| Part       | Description                                                                                     |
| ---------- | ----------------------------------------------------------------------------------------------- |
| `"base"`   | The card element (`<a>` or `<div>`). It also gets the part name `interactive` when `to` is set. |
| `"body"`   | The inner wrapper around the slotted content. It sets the padding.                              |
| `"border"` | The outer wrapper. It has a transparent border for high contrast mode.                          |


## CSS Custom Properties

| Name                                 | Description                                                 |
| ------------------------------------ | ----------------------------------------------------------- |
| `--background`                       | Background of the card.                                     |
| `--box-shadow`                       | Shadow of the card.                                         |
| `--box-shadow-active`                | Shadow of a link card when pressed.                         |
| `--box-shadow-focus`                 | Focus ring of a link card. It is added to the hover shadow. |
| `--box-shadow-hover`                 | Shadow of a link card on hover.                             |
| `--font-body-slotted`                | Font of the slotted elements.                               |
| `--radius`                           | Corner radius of the card.                                  |
| `--spacing-body`                     | Inner padding of the card body.                             |
| `--spacing-body-slotted`             | Margin of the slotted elements.                             |
| `--spacing-body-slotted-interactive` | Margin of the slotted elements in a link card.              |
| `--transition`                       | Transition of the card for state changes.                   |


## Dependencies

### Used by

 - [scale-chart-stack-card](../chart-stack-card)

### Graph
```mermaid
graph TD;
  scale-chart-stack-card --> scale-card
  style scale-card fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
