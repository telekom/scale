# scale-tag



<!-- Auto Generated Below -->


## Overview

Tag is a small label that shows a category, a status or a keyword.
A tag can be a link (`href`) or dismissable (`dismissable`); otherwise it is static text.
A static tag sets its text as `aria-label` on the host, if you do not set one.

## Usage

### Tag

### Default

<scale-tag>
  Label
</scale-tag>

### Pill

<scale-tag pill>
  Label
</scale-tag>

### Link

<scale-tag href="http://example.com">
  Label
</scale-tag>



## Properties

| Property      | Attribute      | Description                                                                                                                                                                                                                                                 | Type                                                                                                                                       | Default      |
| ------------- | -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------ |
| `color`       | `color`        | (optional) Color of the tag: `standard`, `cyan`, `yellow`, `green`, `orange`, `red`, `violet`, `brown`, `olive` or `teal`. The values `black` and `dismissable` exist in the type but have no styles. Do not use color as the only way to give information. | `"black" \| "brown" \| "cyan" \| "dismissable" \| "green" \| "olive" \| "orange" \| "red" \| "standard" \| "teal" \| "violet" \| "yellow"` | `'standard'` |
| `disabled`    | `disabled`     | (optional) If `true`, the tag looks disabled. A link tag renders as plain text, and the dismiss button is disabled. The host gets `aria-disabled="true"`.                                                                                                   | `boolean`                                                                                                                                  | `false`      |
| `dismissText` | `dismiss-text` | (optional) Accessible name (`aria-label`) of the dismiss button. Translate it for your language, for example "Remove filter".                                                                                                                               | `string`                                                                                                                                   | `'dismiss'`  |
| `dismissable` | `dismissable`  | (optional) If `true`, the tag shows a dismiss button that fires `scale-close`.                                                                                                                                                                              | `boolean`                                                                                                                                  | `false`      |
| `href`        | `href`         | (optional) URL of a link. When set (and the tag is not disabled), the tag renders an `<a>` element.                                                                                                                                                         | `string`                                                                                                                                   | `''`         |
| `size`        | `size`         | (optional) Set `small` for a smaller tag. If not set, the tag has the default size.                                                                                                                                                                         | `"small"`                                                                                                                                  | `undefined`  |
| `styles`      | `styles`       | (optional) Injected CSS styles                                                                                                                                                                                                                              | `string`                                                                                                                                   | `undefined`  |
| `target`      | `target`       | (optional) The `target` of the link (for example `_blank`). Used only with `href`.                                                                                                                                                                          | `string`                                                                                                                                   | `'_self'`    |
| `type`        | `type`         | (optional) Color intensity: `standard` (light background) or `strong` (saturated background).                                                                                                                                                               | `"standard" \| "strong"`                                                                                                                   | `'standard'` |


## Events

| Event         | Description                                                                                                                                                                                           | Type                      |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| `scale-close` | Fires when the user clicks the dismiss button. It does not fire when the tag is disabled. `detail` is the original mouse event. The component does not remove itself; remove the tag in your handler. | `CustomEvent<MouseEvent>` |


## Slots

| Slot | Description          |
| ---- | -------------------- |
|      | The text of the tag. |


## Shadow Parts

| Part                   | Description                                                                                                                                                                                  |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `"base"`               | The tag element (`<a>` with `href`, else `<span>`). It also gets the part names `size-<size>`, `type-<type>`, `color-<color>`, `link`, `dismissable` and `disabled`, according to the props. |
| `"button-dismissable"` | The dismiss button. Only present when `dismissable` is `true`.                                                                                                                               |
| `"icon-dismissable"`   | The close icon in the dismiss button.                                                                                                                                                        |


## CSS Custom Properties

| Name                                                    | Description                                                                                             |
| ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `--background`                                          | Background of the tag for `type="standard"` and `color="standard"`.                                     |
| `--background-button-dismissable-active`                | Background of the dismiss button when pressed.                                                          |
| `--background-button-dismissable-hover`                 | Background of the dismiss button on hover.                                                              |
| `--background-button-standard-dismissible-hover`        | Background of the dismiss button on hover and when pressed, for `color="standard"`.                     |
| `--background-button-standard-strong-dismissible-hover` | Background of the dismiss button on hover and when pressed, for `type="strong"` and `color="standard"`. |
| `--color`                                               | Text color of the tag for `type="standard"` and `color="standard"`.                                     |
| `--color-disabled`                                      | Text and icon color of a disabled tag.                                                                  |
| `--focus-outline`                                       | Focus outline of a link tag and of the dismiss button.                                                  |
| `--font`                                                | Font of the tag.                                                                                        |
| `--font-size-small`                                     | Font size of the tag for `size="small"`.                                                                |
| `--height`                                              | Height of the tag.                                                                                      |
| `--height-button-dismissable`                           | Height of the dismiss button.                                                                           |
| `--height-button-dismissable-small`                     | Height of the dismiss button for `size="small"`.                                                        |
| `--height-small`                                        | Height of the tag for `size="small"`.                                                                   |
| `--icon-color`                                          | Color of the close icon.                                                                                |
| `--icon-color-hover`                                    | Color of the close icon on hover.                                                                       |
| `--radius`                                              | Corner radius of the dismiss button.                                                                    |
| `--spacing-dismissable`                                 | Margin of the dismiss button.                                                                           |
| `--spacing-dismissable-small`                           | Margin of the dismiss button for `size="small"`.                                                        |
| `--width-button-dismissable`                            | Width of the dismiss button.                                                                            |
| `--width-button-dismissable-small`                      | Width of the dismiss button for `size="small"`.                                                         |


## Dependencies

### Used by

 - [scale-data-grid](../data-grid)

### Depends on

- [scale-icon-action-close](../icons/action-close)

### Graph
```mermaid
graph TD;
  scale-tag --> scale-icon-action-close
  scale-data-grid --> scale-tag
  style scale-tag fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
