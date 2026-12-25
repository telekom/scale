# scale-chip



<!-- Auto Generated Below -->


## Overview

Chip is a compact element that the user can select, for example to filter content.
A `persistent` chip toggles `selected` on click or Space and shows a checkmark when selected.
A `dynamic` chip does not toggle; when it is `selected`, it shows a dismiss button that fires `scale-close`.

## Properties

| Property                      | Attribute                       | Description                                                                                                                                                                                                                 | Type                                                                                      | Default        |
| ----------------------------- | ------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | -------------- |
| `ariaCheckedState`            | `aria-checked-state`            | <span style="color:red">**[DEPRECATED]**</span> The component does not use this prop. `aria-checked` comes from `selected`.<br/><br/>                                                                                       | `boolean`                                                                                 | `false`        |
| `ariaRoleTitle`               | `aria-role-title`               | (optional) ARIA `role` of the chip element: `switch`, `radio`, `option`, `menuitemreadio`, `menuitemcheckbox` or `checkbox`. Choose the role that matches the behavior, for example `checkbox` for a group of filter chips. | `"checkbox" \| "menuitemcheckbox" \| "menuitemreadio" \| "option" \| "radio" \| "switch"` | `'switch'`     |
| `checkmarkAccessibilityTitle` | `checkmark-accessibility-title` | (optional) Accessibility title of the checkmark icon of a `persistent` chip. Translate it for your language.                                                                                                                | `string`                                                                                  | `'success'`    |
| `checkmarkDecorative`         | `checkmark-decorative`          | (optional) If `true`, the checkmark icon is hidden from screen readers. Use it when the role and `aria-checked` already give the state.                                                                                     | `boolean`                                                                                 | `false`        |
| `disabled`                    | `disabled`                      | (optional) If `true`, the user can not select the chip or use the dismiss button. The chip is removed from the tab order.                                                                                                   | `boolean`                                                                                 | `false`        |
| `dismissText`                 | `dismiss-text`                  | (optional) Accessible name (`aria-label`) of the dismiss button of a `dynamic` chip. Translate it for your language.                                                                                                        | `string`                                                                                  | `'dismiss'`    |
| `label`                       | `label`                         | (optional) Not used by the component at the moment. Put the label text in the default slot.                                                                                                                                 | `string`                                                                                  | `undefined`    |
| `selected`                    | `selected`                      | (optional) If `true`, the chip is selected. A `persistent` chip changes this value when the user clicks it. The value also sets `aria-checked`.                                                                             | `boolean`                                                                                 | `false`        |
| `styles`                      | `styles`                        | (optional) Injected CSS styles                                                                                                                                                                                              | `string`                                                                                  | `undefined`    |
| `type`                        | `type`                          | (optional) Behavior of the chip. `persistent`: a click toggles `selected` and fires `scale-change`. `dynamic`: a click does not toggle; a selected chip shows a dismiss button that fires `scale-close`.                    | `"dynamic" \| "persistent"`                                                               | `'persistent'` |
| `variant`                     | `variant`                       | (optional) Visual style of the chip: `standard` (filled) or `outline`.                                                                                                                                                      | `"outline" \| "standard"`                                                                 | `'standard'`   |


## Events

| Event          | Description                                                                                                                                                                                               | Type                      |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| `scale-change` | Fires when the user toggles a `persistent` chip (click or Space). It does not fire for `dynamic` or disabled chips. `detail` is the original mouse or keyboard event. Read the new state from `selected`. | `CustomEvent<MouseEvent>` |
| `scale-close`  | Fires when the user clicks the dismiss button of a selected `dynamic` chip. `detail` is the original mouse event. The component does not remove itself; remove or unselect the chip in your handler.      | `CustomEvent<MouseEvent>` |


## Slots

| Slot          | Description                                                                                                                                                                                     |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|               | The label text of the chip.                                                                                                                                                                     |
| `"chip-icon"` | An icon in front of the label. Put the `scale-icon-*` element in a wrapper element with `slot="chip-icon"` (the component reads the first child of the slotted element). The icon gets size 16. |


## Shadow Parts

| Part                   | Description                                                                                                                          |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `"base"`               | The chip element. It also gets the part names `selected`, `disabled`, `type-<type>` and `variant-<variant>`, according to the props. |
| `"button-dismissable"` | The dismiss button of a selected `dynamic` chip.                                                                                     |


## CSS Custom Properties

| Name                             | Description                             |
| -------------------------------- | --------------------------------------- |
| `--background-standard-selected` | Background of a selected chip.          |
| `--color-focus`                  | Color of the focus outline of the chip. |
| `--color-standard-selected`      | Text color of a selected chip.          |
| `--focus-outline`                | Focus outline of the dismiss button.    |
| `--height`                       | Height of the chip.                     |


## Dependencies

### Depends on

- [scale-icon-action-close](../icons/action-close)
- [scale-icon-action-checkmark](../icons/action-checkmark)

### Graph
```mermaid
graph TD;
  scale-chip --> scale-icon-action-close
  scale-chip --> scale-icon-action-checkmark
  style scale-chip fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
