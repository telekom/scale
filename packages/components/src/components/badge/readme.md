# scale-badge



<!-- Auto Generated Below -->


## Overview

Badge puts a small dot or a count circle on an element, for example on an icon.
Use it to show that new items are available, or how many.
Put the element that gets the badge in the default slot.
Add the `no-dot` attribute to the host to hide the dot and the count circle.

## Properties

| Property               | Attribute                | Description                                                                                                                                               | Type      | Default                  |
| ---------------------- | ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- | ------------------------ |
| `ariaLabelTranslation` | `aria-label-translation` | Template for the accessible name when `count` is set. The placeholders `$label` and `$count` are replaced by the values. Change it to translate the text. | `string`  | `'$label - $count item'` |
| `count`                | `count`                  | Number shown in the circle. Large numbers use the compact format (for example `1.2K`). If not set, the badge shows a small dot.                           | `number`  | `undefined`              |
| `label`                | `label`                  | Label text next to the badge. Screen readers also read it. Always set it, so the badge has an accessible name.                                            | `string`  | `undefined`              |
| `labelVisuallyHidden`  | `label-visually-hidden`  | If `true`, the label is hidden visually. Screen readers still read it.                                                                                    | `boolean` | `undefined`              |


## Slots

| Slot    | Description                                                           |
| ------- | --------------------------------------------------------------------- |
|         | The element that gets the badge, for example an icon.                 |
| `"dot"` | Additional content next to the default slot, inside the base element. |


## Shadow Parts

| Part                | Description                                                                                          |
| ------------------- | ---------------------------------------------------------------------------------------------------- |
| `"base"`            | The wrapper around the slotted element and the circle. It holds the `aria-label`.                    |
| `"circle"`          | The dot or count circle.                                                                             |
| `"has-count"`       | Added to the circle when `count` is set.                                                             |
| `"label"`           | The visible label next to the badge.                                                                 |
| `"no-count"`        | Added to the circle when `count` is not set (small dot).                                             |
| `"visually-hidden"` | Elements that are hidden visually: the raw count, and the label when `label-visually-hidden` is set. |


## CSS Custom Properties

| Name                        | Description                                   |
| --------------------------- | --------------------------------------------- |
| `--background-color-circle` | Background color of the dot and count circle. |
| `--border-radius-circle`    | Corner radius of the dot and count circle.    |
| `--color-circle`            | Text color of the count.                      |
| `--font-color-label`        | Text color of the label.                      |
| `--font-size-circle`        | Font size of the count.                       |
| `--font-weight-circle`      | Font weight of the count.                     |


## Dependencies

### Used by

 - [scale-telekom-header-data-back-compat](../telekom/telekom-header-data-back-compat)
 - [scale-telekom-profile-menu](../telekom/telekom-profile-menu)

### Graph
```mermaid
graph TD;
  scale-telekom-header-data-back-compat --> scale-badge
  scale-telekom-profile-menu --> scale-badge
  style scale-badge fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
