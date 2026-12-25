# scale-toggle-button



<!-- Auto Generated Below -->


## Overview

Deprecated: use `scale-segmented-button` with `scale-segment` children for new projects.
A button that the user can switch between selected and not selected. Use it inside a `scale-toggle-group`.

## Properties

| Property                     | Attribute                      | Description                                                                                                                                                           | Type                                       | Default        |
| ---------------------------- | ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ | -------------- |
| `ariaDescriptionTranslation` | `aria-description-translation` | Text of the `aria-description` of the button. The component replaces the template variables `$position` and `$selected` (`ariaLangSelected` or `ariaLangDeselected`). | `string`                                   | `'$selected'`  |
| `ariaLabelToggleButton`      | `aria-label-toggle-button`     | (optional) aria-label attribute needed for icon-only buttons                                                                                                          | `string`                                   | `undefined`    |
| `ariaLangDeselected`         | `aria-lang-deselected`         | (optional) translation of 'deselected                                                                                                                                 | `string`                                   | `'deselected'` |
| `ariaLangSelected`           | `aria-lang-selected`           | (optional) translation of 'selected                                                                                                                                   | `string`                                   | `'selected'`   |
| `background`                 | `background`                   | (optional) Button background                                                                                                                                          | `"grey" \| "white"`                        | `'white'`      |
| `colorScheme`                | `color-scheme`                 | <span style="color:red">**[DEPRECATED]**</span> - use `variant` in place of `colorScheme`.<br/><br/>                                                                  | `"color" \| "monochrome"`                  | `'color'`      |
| `disabled`                   | `disabled`                     | (optional) If `true`, the button is disabled                                                                                                                          | `boolean`                                  | `false`        |
| `hideBorder`                 | `hide-border`                  | (optional) If `true`, the button has no border. The parent `scale-toggle-group` sets it.                                                                              | `boolean`                                  | `undefined`    |
| `iconOnly`                   | `icon-only`                    | (optional) If `true`, the button shows only an icon. Set `ariaLabelToggleButton` for the accessible name.                                                             | `boolean`                                  | `false`        |
| `iconPosition`               | `icon-position`                | (optional) Icon position related to the label                                                                                                                         | `"after" \| "before"`                      | `'before'`     |
| `position`                   | `position`                     | (optional) position within group                                                                                                                                      | `number`                                   | `undefined`    |
| `radius`                     | `radius`                       | (optional) Sides with rounded corners: `left`, `right`, `both` or `neither`. The parent `scale-toggle-group` sets it.                                                 | `"both" \| "left" \| "neither" \| "right"` | `null`         |
| `selected`                   | `selected`                     | (optional) If `true`, the button is selected                                                                                                                          | `boolean`                                  | `false`        |
| `size`                       | `size`                         | (optional) The size of the button                                                                                                                                     | `"large" \| "regular" \| "small" \| "xs"`  | `'regular'`    |
| `styles`                     | `styles`                       | (optional) Injected CSS styles                                                                                                                                        | `string`                                   | `undefined`    |
| `toggleButtonId`             | `toggle-button-id`             | (optional) toggle button's id                                                                                                                                         | `string`                                   | `undefined`    |
| `variant`                    | `variant`                      | (optional) background variant of a selected toggle-button                                                                                                             | `"color" \| "monochrome"`                  | `'color'`      |


## Events

| Event         | Description                                                            | Type                                              |
| ------------- | ---------------------------------------------------------------------- | ------------------------------------------------- |
| `scale-click` | Emitted when the user clicks the button. `detail`: `{ id, selected }`. | `CustomEvent<{ id: string; selected: boolean; }>` |


## Methods

### `setFocus() => Promise<void>`

Moves the focus to the inner button.

#### Returns

Type: `Promise<void>`




## Slots

| Slot | Description                                                                                 |
| ---- | ------------------------------------------------------------------------------------------- |
|      | the text of the button and an optional `scale-icon-*` element (the component sets its size) |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
