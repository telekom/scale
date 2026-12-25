# scale-button



<!-- Auto Generated Below -->


## Overview

Button starts an action, for example "Save" or "Send".
If you set `href`, the button renders a link (`<a>`) with the look of a button.
The button works in a native `<form>`: it submits or resets the form like a native button.

## Properties

| Property         | Attribute          | Description                                                                                                                                                                                                                                                                                        | Type                              | Default     |
| ---------------- | ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------- | ----------- |
| `disabled`       | `disabled`         | (optional) If `true`, the user can not use the button and click events are stopped. With `href`, the link loses its `href` and gets `aria-disabled="true"`.                                                                                                                                        | `boolean`                         | `false`     |
| `download`       | `download`         | (optional) The `download` attribute of the link: the file name for the download. Used only with `href`.                                                                                                                                                                                            | `string`                          | `undefined` |
| `href`           | `href`             | (optional) URL of a link. When set, the button renders an `<a>` element instead of a `<button>`. Use it for navigation that must look like a button.                                                                                                                                               | `string`                          | `undefined` |
| `iconOnly`       | `icon-only`        | (optional) Set to `true` when the button contains only an icon and no text. The button becomes square. Also set `inner-aria-label` to give the button an accessible name.                                                                                                                          | `boolean`                         | `false`     |
| `iconPosition`   | `icon-position`    | (optional) Position of the icon relative to the label: `before` or `after`. It sets the spacing. If the last child is a `scale-icon-*` element, the button sets `after` automatically.                                                                                                             | `"after" \| "before"`             | `'before'`  |
| `innerAriaLabel` | `inner-aria-label` | (optional) The `aria-label` of the inner `<button>` or `<a>` element. Required for icon-only buttons.                                                                                                                                                                                              | `string`                          | `undefined` |
| `innerTabindex`  | `inner-tabindex`   | (optional) The `tabindex` of the inner `<button>` or `<a>` element. Use `-1` to remove the button from the tab order.                                                                                                                                                                              | `number`                          | `undefined` |
| `name`           | `name`             | (optional) The name of the button, submitted as a pair with the button's `value` as part of the form data                                                                                                                                                                                          | `string`                          | `undefined` |
| `size`           | `size`             | (optional) Size of the button: `large` (default) or `small`. The button also sets the size of slotted `scale-icon-*` elements that have the default size (`small`: 16, `large`: 20).                                                                                                               | `"large" \| "small"`              | `'large'`   |
| `styles`         | `styles`           | (optional) Injected CSS styles                                                                                                                                                                                                                                                                     | `string`                          | `undefined` |
| `target`         | `target`           | (optional) The `target` of the link (for example `_blank`). Used only with `href`. With `_blank`, the link gets `rel="noopener noreferrer"`.                                                                                                                                                       | `string`                          | `'_self'`   |
| `type`           | `type`             | (optional) The `type` of the inner `<button>`: `button`, `submit` or `reset`. Inside a form, a button without `type` submits the form (native behavior). Set `button` for buttons that must not submit. Has no effect when `href` is set.                                                          | `"button" \| "reset" \| "submit"` | `undefined` |
| `value`          | `value`            | (optional) Defines the value associated with the button's `name`                                                                                                                                                                                                                                   | `string`                          | `undefined` |
| `variant`        | `variant`          | (optional) Visual style of the button: `primary`, `secondary`, `secondary-white` or `ghost`. Use `primary` for the main action of the view (max. one per view) and `secondary` for other actions. Use `secondary-white` on dark or colored backgrounds. Use `ghost` for actions with low emphasis. | `string`                          | `'primary'` |


## Methods

### `setFocus() => Promise<void>`

Moves the keyboard focus to the inner `<button>` or `<a>` element.

#### Returns

Type: `Promise<void>`




## Slots

| Slot | Description                                                                                                                                                                                |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
|      | The label of the button. You can add a `scale-icon-*` element before or after the text. For an icon-only button, put only the icon in the slot and set `icon-only` and `inner-aria-label`. |


## Shadow Parts

| Part     | Description                                                                                                                                                                      |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `"base"` | The inner `<button>` or `<a>` element. It also gets the part names `variant-<variant>`, `icon-only`, `before` or `after` (icon position) and `disabled`, according to the props. |


## CSS Custom Properties

| Name                                  | Description                                                                  |
| ------------------------------------- | ---------------------------------------------------------------------------- |
| `--background-ghost-active`           | Background of the `ghost` variant when pressed.                              |
| `--background-ghost-hover`            | Background of the `ghost` variant on hover.                                  |
| `--background-primary`                | Background of the `primary` variant.                                         |
| `--background-primary-active`         | Background of the `primary` variant when pressed.                            |
| `--background-primary-disabled`       | Background of the `primary` variant when disabled.                           |
| `--background-primary-hover`          | Background of the `primary` variant on hover.                                |
| `--background-secondary`              | Background of the `secondary` variant.                                       |
| `--background-secondary-active`       | Background of the `secondary` variant when pressed.                          |
| `--background-secondary-disabled`     | Background of the `secondary` variant when disabled.                         |
| `--background-secondary-hover`        | Background of the `secondary` variant on hover.                              |
| `--background-secondary-white-active` | Background of the `secondary-white` variant when pressed.                    |
| `--background-secondary-white-hover`  | Background of the `secondary-white` variant on hover.                        |
| `--border-secondary`                  | Border color of the `secondary` variant.                                     |
| `--border-secondary-active`           | Border color of the `secondary` variant when pressed.                        |
| `--border-secondary-hover`            | Border color of the `secondary` variant on hover.                            |
| `--border-secondary-white`            | Border color of the `secondary-white` variant.                               |
| `--border-width-ghost`                | Border width of the `ghost` variant.                                         |
| `--border-width-secondary`            | Border width of the `secondary` and `secondary-white` variants.              |
| `--color-focus`                       | Color of the focus outline.                                                  |
| `--color-ghost`                       | Text color of the `ghost` variant.                                           |
| `--color-ghost-active`                | Text color of the `ghost` variant when pressed.                              |
| `--color-ghost-disabled`              | Text color of the `ghost` variant when disabled.                             |
| `--color-ghost-hover`                 | Text color of the `ghost` variant on hover.                                  |
| `--color-primary`                     | Text color of the `primary` variant.                                         |
| `--color-primary-disabled`            | Text color of the `primary` variant when disabled.                           |
| `--color-secondary`                   | Text color of the `secondary` variant.                                       |
| `--color-secondary-active`            | Text color of the `secondary` variant when pressed.                          |
| `--color-secondary-disabled`          | Text color of the `secondary` variant when disabled.                         |
| `--color-secondary-hover`             | Text color of the `secondary` variant on hover.                              |
| `--color-secondary-white`             | Text color of the `secondary-white` variant.                                 |
| `--font-size`                         | Font size of the label.                                                      |
| `--font-size-small`                   | Font size of the label for `size="small"`.                                   |
| `--font-weight`                       | Font weight of the label.                                                    |
| `--line-height`                       | Line height of the label.                                                    |
| `--line-height-small`                 | Line height of the label for `size="small"`.                                 |
| `--min-height`                        | Minimum height of the button.                                                |
| `--min-height-small`                  | Minimum height for `size="small"`.                                           |
| `--min-width`                         | Minimum width of the button.                                                 |
| `--radius`                            | Corner radius of the button. The variant radius variables use it as default. |
| `--radius-ghost`                      | Corner radius of the `ghost` variant.                                        |
| `--radius-secondary`                  | Corner radius of the `secondary` and `secondary-white` variants.             |
| `--secondary-white-opacity`           | Opacity of the `secondary-white` variant when disabled.                      |
| `--spacing-icon-x`                    | Space between the icon and the label.                                        |
| `--spacing-icon-x-small`              | Space between the icon and the label for `size="small"`.                     |
| `--spacing-x-ghost`                   | Horizontal padding of the `ghost` variant.                                   |
| `--spacing-x-icon-only`               | Horizontal padding of an icon-only button.                                   |
| `--spacing-x-icon-only-small`         | Horizontal padding of an icon-only button for `size="small"`.                |
| `--spacing-x-left`                    | Left padding of the button.                                                  |
| `--spacing-x-left-small`              | Left padding for `size="small"`.                                             |
| `--spacing-x-right`                   | Right padding of the button.                                                 |
| `--spacing-x-right-small`             | Right padding for `size="small"`.                                            |
| `--transition`                        | Transition of the button for state changes.                                  |
| `--vertical-align`                    | Vertical alignment of the inner button. Default: `middle`.                   |
| `--width`                             | Width of the button. Default: `auto`.                                        |


## Dependencies

### Used by

 - [app-navigation-user-menu](../telekom/app-navigation-user-menu)
 - [scale-data-grid](../data-grid)
 - [scale-notification](../notification)
 - [scale-telekom-profile-menu](../telekom/telekom-profile-menu)

### Graph
```mermaid
graph TD;
  app-navigation-user-menu --> scale-button
  scale-data-grid --> scale-button
  scale-notification --> scale-button
  scale-telekom-profile-menu --> scale-button
  style scale-button fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
