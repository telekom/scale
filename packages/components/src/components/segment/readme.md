# scale-segmented-button



<!-- Auto Generated Below -->


## Overview

One button of a `scale-segmented-button`. Use it only as a child of `scale-segmented-button`.
The parent sets `size`, `position`, `selectedIndex`, `adjacentSiblings` and the selection of the other segments.
A selected segment shows a checkmark. For an icon-only segment, put only a `scale-icon-*` element
inside and set `ariaLabelSegment`.

## Properties

| Property                     | Attribute                      | Description                                                                                                                                                                                                                                                             | Type                               | Default            |
| ---------------------------- | ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------- | ------------------ |
| `adjacentSiblings`           | `adjacent-siblings`            | (optional) Internal. The parent sets it to show which neighbor segments are also selected. Values: `left`, `right`, `left right`.                                                                                                                                       | `"left" \| "leftright" \| "right"` | `undefined`        |
| `ariaDescriptionTranslation` | `aria-description-translation` | Text of the `aria-description` of the button. The component replaces the template variables `$position` (the position in the group) and `$selected` (`ariaLangSelected` or `ariaLangDeselected`). The parent `scale-segmented-button` sets it to `$position $selected`. | `string`                           | `'$selected'`      |
| `ariaLabelSegment`           | `aria-label-segment`           | (optional) Accessible name of the button (`aria-label`). Set it for icon-only segments.                                                                                                                                                                                 | `string`                           | `undefined`        |
| `ariaLangDeselected`         | `aria-lang-deselected`         | (optional) Text for the `$selected` template variable when the segment is not selected. Change it for localization.                                                                                                                                                     | `string`                           | `'deselected'`     |
| `ariaLangSelected`           | `aria-lang-selected`           | (optional) Text for the `$selected` template variable when the segment is selected. Change it for localization.                                                                                                                                                         | `string`                           | `'selected'`       |
| `disabled`                   | `disabled`                     | (optional) If `true`, the user can not click the segment.                                                                                                                                                                                                               | `boolean`                          | `false`            |
| `hasIcon`                    | `has-icon`                     | (optional) Internal. The component sets it to `true` when a `scale-icon-*` element is in the default slot.                                                                                                                                                              | `boolean`                          | `undefined`        |
| `iconOnly`                   | `icon-only`                    | (optional) Internal. The component sets it to `true` when the content is only one `scale-icon-*` element.                                                                                                                                                               | `boolean`                          | `undefined`        |
| `position`                   | `position`                     | (optional) Internal. Index of the segment in the group (starts at 0). The parent sets it.                                                                                                                                                                               | `number`                           | `undefined`        |
| `segmentId`                  | `segment-id`                   | (optional) `id` of the inner button. The parent uses it to track the selection. If not set, the component makes a unique id.                                                                                                                                            | `string`                           | `'segment-' + i++` |
| `selected`                   | `selected`                     | (optional) If `true`, the segment is selected. It changes when the user clicks the segment.                                                                                                                                                                             | `boolean`                          | `false`            |
| `selectedIndex`              | `selected-index`               | (optional) Internal. Index of the selected segment in the parent `scale-segmented-button`. The parent sets it. A click on the segment at this index does nothing.                                                                                                       | `number`                           | `undefined`        |
| `size`                       | `size`                         | (optional) Size of the segment. Allowed values: `small` (default), `medium`, `large`. The parent `scale-segmented-button` sets it.                                                                                                                                      | `"large" \| "medium" \| "small"`   | `'small'`          |
| `styles`                     | `styles`                       | (optional) Injected CSS styles                                                                                                                                                                                                                                          | `string`                           | `undefined`        |
| `textOnly`                   | `text-only`                    | (optional) Internal. The component sets it to `true` when the content is only text.                                                                                                                                                                                     | `boolean`                          | `undefined`        |
| `width`                      | `width`                        | (optional) CSS width of the button, for example `120px`.                                                                                                                                                                                                                | `string`                           | `undefined`        |


## Events

| Event         | Description                                                                                                                                                                                                 | Type                                                                         |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `scale-click` | Emitted when `selected` changes, by a click or by a script. `detail`: `{ id, selected, userInteraction }`. `userInteraction` is `true` only for a click. The parent `scale-segmented-button` listens to it. | `CustomEvent<{ id: string; selected: boolean; userInteraction?: boolean; }>` |


## Methods

### `setFocus() => Promise<void>`

Moves the focus to the inner button.

#### Returns

Type: `Promise<void>`




## Slots

| Slot             | Description                                                                          |
| ---------------- | ------------------------------------------------------------------------------------ |
|                  | the text of the segment, or one `scale-icon-*` element (the component sets its size) |
| `"segment-icon"` | an icon before the text                                                              |


## Shadow Parts

| Part        | Description                                                                                                                                                                                                                                     |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `"segment"` | the native `<button>`. It also gets the part names `small`, `medium` or `large`, `selected`, `disabled`, `has-icon`, `icon-only`, and `left-sibling-selected`, `right-sibling-selected` or `left-right-sibling-selected` for the current state. |


## CSS Custom Properties

| Name                          | Description                                    |
| ----------------------------- | ---------------------------------------------- |
| `--background-color-active`   | Background of the segment when pressed.        |
| `--background-color-hover`    | Background of the segment on hover.            |
| `--background-color-selected` | Background of a selected segment.              |
| `--background-disabled`       | Background of a selected and disabled segment. |
| `--button-radius`             | Corner radius of the segment.                  |
| `--color`                     | Text color of the segment.                     |
| `--color-selected`            | Text and icon color of a selected segment.     |
| `--font`                      | Font of a `small` segment.                     |
| `--font-large`                | Font of a `large` segment.                     |
| `--font-medium`               | Font of a `medium` segment.                    |
| `--height`                    | Height of a `small` segment.                   |
| `--height-large`              | Height of a `large` segment.                   |
| `--height-medium`             | Height of a `medium` segment.                  |
| `--label-disabled`            | Text color of a disabled segment.              |
| `--padding-top-bottom`        | Top and bottom padding of the segment.         |
| `--transition`                | Transition of the segment.                     |


## Dependencies

### Depends on

- [scale-icon-action-checkmark](../icons/action-checkmark)

### Graph
```mermaid
graph TD;
  scale-segment --> scale-icon-action-checkmark
  style scale-segment fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
