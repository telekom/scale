# scale-date-picker



<!-- Auto Generated Below -->


## Overview

A text input with a calendar popup to select a date. It wraps the Duet date picker
(`duet-date-picker`). The value uses the ISO-8601 format `YYYY-MM-DD`.
Use `localization` to translate the texts and `dateAdapter` to change the date format in the input.
The component has no shadow DOM. Its CSS custom properties are declared on the inner
`duet-date-picker` element. To override them, use the selector `scale-date-picker duet-date-picker`.

## Properties

| Property            | Attribute             | Description                                                                                                                                                                                                                                                                                          | Type                                                    | Default           |
| ------------------- | --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- | ----------------- |
| `ariaDetailsId`     | `aria-details-id`     | (optional) id or space separated list of ids of elements that provide or link to additional related information.                                                                                                                                                                                     | `string`                                                | `undefined`       |
| `dateAdapter`       | `date-adapter`        | Date adapter, for custom parsing/formatting. Must be object with a `parse` function which accepts a `string` and returns a `Date`, and a `format` function which accepts a `Date` and returns a `string`. Default is ISO-8601 parsing and formatting. Set it as a JavaScript property.               | `any`                                                   | `undefined`       |
| `direction`         | `direction`           | Forces the opening direction of the calendar modal to be always left or right. This setting can be useful when the input is smaller than the opening date picker would be as by default the picker always opens towards right.                                                                       | `"left" \| "right"`                                     | `'right'`         |
| `disabled`          | `disabled`            | Makes the date picker input component disabled. This prevents users from being able to interact with the input, and conveys its inactive state to assistive technologies.                                                                                                                            | `boolean`                                               | `false`           |
| `firstDayOfWeek`    | `first-day-of-week`   | Which day is considered first day of the week? `0` for Sunday, `1` for Monday, etc. Default is Monday.                                                                                                                                                                                               | `any`                                                   | `undefined`       |
| `helperText`        | `helper-text`         | (optional) Text that shows below the input. Use it for help or for the error message when `invalid` is true.                                                                                                                                                                                         | `string`                                                | `''`              |
| `hideLabelVisually` | `hide-label-visually` | (optional) If `true`, the label is hidden visually. Screen readers still read it.                                                                                                                                                                                                                    | `boolean`                                               | `undefined`       |
| `identifier`        | `identifier`          | Adds a unique identifier for the date picker input. Use this instead of html `id` attribute.                                                                                                                                                                                                         | `string`                                                | `undefined`       |
| `innerRole`         | `inner-role`          | Defines a specific role attribute for the date picker input.                                                                                                                                                                                                                                         | `string`                                                | `undefined`       |
| `invalid`           | `invalid`             | (optional) If `true`, the date picker shows the invalid (error) state and the input gets `aria-invalid`. The helper text uses the `danger` variant.                                                                                                                                                  | `boolean`                                               | `undefined`       |
| `label`             | `label`               | (optional) Visible label text. The label floats above the value when the input has focus or a value.                                                                                                                                                                                                 | `string`                                                | `''`              |
| `localization`      | --                    | Button labels, day names, month names, etc, used for localization. Default is English. It is the Duet `DuetLocalizedText` object plus `today` (text that screen readers read after the current day) and optional `calendarHeading` (heading of the calendar popup). Set it as a JavaScript property. | `DuetLocalizedText & { today: string; }`                | `undefined`       |
| `max`               | `max`                 | Maximum date allowed to be picked. Must be in ISO-8601 format: YYYY-MM-DD. This setting can be used alone or together with the min property.                                                                                                                                                         | `string`                                                | `''`              |
| `min`               | `min`                 | Minimum date allowed to be picked. Must be in ISO-8601 format: YYYY-MM-DD. This setting can be used alone or together with the max property.                                                                                                                                                         | `string`                                                | `''`              |
| `name`              | `name`                | Name of the date picker input. The form sends the value with this name.                                                                                                                                                                                                                              | `string`                                                | `'date'`          |
| `placeholder`       | `placeholder`         | (optional) Placeholder text of the input.                                                                                                                                                                                                                                                            | `string`                                                | `''`              |
| `popupTitle`        | `popup-title`         | <span style="color:red">**[DEPRECATED]**</span> in v3 in favor of `localization.calendarHeading`. Heading of the calendar popup.<br/><br/>                                                                                                                                                           | `string`                                                | `'Pick a date'`   |
| `required`          | `required`            | If `true`, the input is required for form validation.                                                                                                                                                                                                                                                | `boolean`                                               | `false`           |
| `size`              | `size`                | <span style="color:red">**[DEPRECATED]**</span> - it has no effect. Use CSS overrides to change the size.<br/><br/>                                                                                                                                                                                  | `string`                                                | `undefined`       |
| `status`            | `status`              | <span style="color:red">**[DEPRECATED]**</span> - use `invalid` in place of `status`. The value `error` shows the invalid state.<br/><br/>                                                                                                                                                           | `string`                                                | `''`              |
| `styles`            | `styles`              | (optional) Injected CSS styles                                                                                                                                                                                                                                                                       | `string`                                                | `undefined`       |
| `value`             | `value`               | Date value. Must be in ISO-8601 format: YYYY-MM-DD. It changes when the user selects or types a date.                                                                                                                                                                                                | `string`                                                | `''`              |
| `variant`           | `variant`             | (optional) Variant of the helper text when `invalid` is not set. Allowed values: `informational` (default), `warning`, `danger`, `success`.                                                                                                                                                          | `"danger" \| "informational" \| "success" \| "warning"` | `'informational'` |


## Events

| Event          | Description                                                                                                                      | Type                                                                                |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| `scale-blur`   | Event emitted when the date picker input loses focus. `detail`: `{ component: 'duet-date-picker' }`.                             | `CustomEvent<{ component: "duet-date-picker"; }>`                                   |
| `scale-change` | Event emitted when a date is selected or typed. `detail`: `{ component: 'duet-date-picker', value: string, valueAsDate: Date }`. | `CustomEvent<{ component: "duet-date-picker"; valueAsDate: Date; value: string; }>` |
| `scale-focus`  | Event emitted when the date picker input gets focus. `detail`: `{ component: 'duet-date-picker' }`.                              | `CustomEvent<{ component: "duet-date-picker"; }>`                                   |


## Methods

### `hide(moveFocusToButton?: boolean) => Promise<void>`

Hide the calendar modal. Set `moveFocusToButton` to false to prevent focus
returning to the date picker's button. Default is true.

#### Parameters

| Name                | Type      | Description |
| ------------------- | --------- | ----------- |
| `moveFocusToButton` | `boolean` |             |

#### Returns

Type: `Promise<void>`



### `setFocus() => Promise<void>`

Sets focus on the date picker's input. Use this method instead of the global `focus()`.

#### Returns

Type: `Promise<void>`



### `show() => Promise<void>`

Show the calendar modal, moving focus to the calendar inside.

#### Returns

Type: `Promise<void>`




## CSS Custom Properties

| Name                         | Description                                                                |
| ---------------------------- | -------------------------------------------------------------------------- |
| `--duet-color-button`        | Background of the buttons in the calendar (Duet variable).                 |
| `--duet-color-overlay`       | Color of the overlay behind the calendar on small screens (Duet variable). |
| `--duet-color-placeholder`   | Placeholder color (Duet variable).                                         |
| `--duet-color-primary`       | Primary color of the calendar (Duet variable).                             |
| `--duet-color-surface`       | Background of the calendar (Duet variable).                                |
| `--duet-color-text`          | Text color of the calendar (Duet variable).                                |
| `--duet-color-text-active`   | Text color of the selected day (Duet variable).                            |
| `--duet-font`                | Font family (Duet variable).                                               |
| `--duet-font-bold`           | Bold font weight (Duet variable).                                          |
| `--duet-font-normal`         | Regular font weight (Duet variable).                                       |
| `--duet-radius`              | Corner radius of the input, calendar and buttons (Duet variable).          |
| `--duet-radius-toggle-focus` | Corner radius of the calendar toggle button.                               |
| `--duet-z-index`             | `z-index` of the calendar popup (Duet variable).                           |
| `--duet-z-index-toggle`      | `z-index` of the calendar toggle button.                                   |
| `--focus-outline`            | Focus outline of the input and the calendar controls.                      |
| `--font-size-day`            | Font size of a day in the calendar.                                        |
| `--font-size-heading`        | Font size of the calendar heading.                                         |
| `--font-size-table-header`   | Font size of the weekday names.                                            |
| `--font-weight-table-header` | Font weight of the weekday names.                                          |
| `--radius-day`               | Corner radius of a day in the calendar.                                    |
| `--spacing-heading`          | Padding of the calendar heading.                                           |
| `--spacing-x`                | Left padding of the input text.                                            |


## Dependencies

### Depends on

- [scale-icon-content-calendar](../icons/content-calendar)
- [scale-icon-navigation-left](../icons/navigation-left)
- [scale-icon-navigation-right](../icons/navigation-right)
- [scale-icon-navigation-collapse-down](../icons/navigation-collapse-down)
- duet-date-picker
- [scale-helper-text](../helper-text)

### Graph
```mermaid
graph TD;
  scale-date-picker --> scale-icon-content-calendar
  scale-date-picker --> scale-icon-navigation-left
  scale-date-picker --> scale-icon-navigation-right
  scale-date-picker --> scale-icon-navigation-collapse-down
  scale-date-picker --> duet-date-picker
  scale-date-picker --> scale-helper-text
  scale-helper-text --> scale-icon-alert-information
  scale-helper-text --> scale-icon-alert-error
  scale-helper-text --> scale-icon-action-success
  style scale-date-picker fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
