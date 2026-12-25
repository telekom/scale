# scale-rating-stars



<!-- Auto Generated Below -->


## Overview

A row of stars to show or set a rating, for example 3 of 5 stars.
The user selects a value with a click on a star or with the arrow keys (a hidden range input).
A click on the first star when the rating is 1 resets the rating to 0.
Set `readonly` to only show a rating.

## Properties

| Property               | Attribute                | Description                                                                                                                                                                                               | Type                 | Default                       |
| ---------------------- | ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------------------- |
| `ariaLabelTranslation` | `aria-label-translation` | Text that screen readers read for the value (`aria-valuetext`). The component replaces the template variables `$rating` and `$max` (deprecated `$maxRating`) with the values. Change it for localization. | `string`             | `'$rating out of $max stars'` |
| `disabled`             | `disabled`               | If `true`, the user can not change the rating and the stars show the disabled color.                                                                                                                      | `boolean`            | `false`                       |
| `hideLabel`            | `hide-label`             | (optional) If `true`, the label is hidden visually. Screen readers still read it.                                                                                                                         | `boolean`            | `false`                       |
| `infoText`             | `info-text`              | (optional) Text that shows below the stars. It is linked to the stars with `aria-describedby`.                                                                                                            | `string`             | `undefined`                   |
| `label`                | `label`                  | (optional) Visible label text. Default: `Rating`.                                                                                                                                                         | `string`             | `'Rating'`                    |
| `max`                  | `max`                    | The upper limit of the rating. It is also the number of stars. Default: `5`.                                                                                                                              | `number`             | `5`                           |
| `maxRating`            | `max-rating`             | <span style="color:red">**[DEPRECATED]**</span> - use `max` in place of `maxRating`.<br/><br/>                                                                                                            | `number`             | `5`                           |
| `minRating`            | `min-rating`             | <span style="color:red">**[DEPRECATED]**</span> - it will be removed. The lower limit of the rating.<br/><br/>                                                                                            | `number`             | `0`                           |
| `rating`               | `rating`                 | Current rating, from `0` to `max`. The component rounds it to a whole number. It changes when the user selects a star.                                                                                    | `number`             | `0`                           |
| `readonly`             | `readonly`               | If `true`, the user can not change the rating. Screen readers still read the value. Use it to only show a rating.                                                                                         | `boolean`            | `false`                       |
| `size`                 | `size`                   | Size of the stars. Allowed values: `small` (16px) and `large` (24px, default).                                                                                                                            | `"large" \| "small"` | `'large'`                     |
| `starSize`             | `star-size`              | <span style="color:red">**[DEPRECATED]**</span> - use `size` in place of `starSize`.<br/><br/>                                                                                                            | `"large" \| "small"` | `'large'`                     |


## Events

| Event          | Description                                                              | Type               |
| -------------- | ------------------------------------------------------------------------ | ------------------ |
| `scale-change` | Emitted when the user changes the rating. `detail`: `{ value: number }`. | `CustomEvent<any>` |


## Shadow Parts

| Part                 | Description                                                           |
| -------------------- | --------------------------------------------------------------------- |
| `"container"`        | the outer wrapper                                                     |
| `"content"`          | the wrapper around the stars and the info text                        |
| `"infotext"`         | the info text. It shows only when `infoText` is set.                  |
| `"label"`            | the `<label>`                                                         |
| `"placeholder-star"` | the outline icon of a star                                            |
| `"range-slider"`     | the hidden native input (`range`, or `number` when `readonly`)        |
| `"selected-star"`    | the filled icon of a star                                             |
| `"star"`             | one star                                                              |
| `"wrapper"`          | the wrapper around the input and the stars. It has the focus outline. |


## CSS Custom Properties

| Name                              | Description                                                                                                   |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `--focus-outline`                 | Focus outline around the stars.                                                                               |
| `--infotext-color`                | Color of the info text.                                                                                       |
| `--infotext-font`                 | Font of the info text.                                                                                        |
| `--infotext-font-small`           | Font of the info text when `size` is `small`.                                                                 |
| `--label-font`                    | Font of the label.                                                                                            |
| `--stars-active-color`            | Color of the selected stars when pressed.                                                                     |
| `--stars-color`                   | Color of the selected stars.                                                                                  |
| `--stars-disabled-color`          | Color of the stars, label and info text in the disabled state. Also the outline color in the read-only state. |
| `--stars-hover-color`             | Color of the selected stars on hover.                                                                         |
| `--stars-inactive-color`          | Fill color of the stars that are not selected. Default: transparent.                                          |
| `--stars-placeholder-color`       | Outline color of the stars.                                                                                   |
| `--stars-placeholder-hover-color` | Outline color of the stars after the hovered star.                                                            |
| `--stars-size`                    | Height of the hidden range input and its thumb. Used on touch devices.                                        |
| `--stars-spacing`                 | Padding around each star.                                                                                     |
| `--stars-transition`              | Transition of the star colors.                                                                                |


## Dependencies

### Depends on

- [scale-icon-action-favorite](../icons/action-favorite)

### Graph
```mermaid
graph TD;
  scale-rating-stars --> scale-icon-action-favorite
  style scale-rating-stars fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
