# scale-slider



<!-- Auto Generated Below -->


## Overview

A slider to select a number from a range by drag or by keyboard. Set `range` to show two thumbs
and select a "from" and a "to" value. Arrow Left and Right change the value by `step`,
Arrow Up and Down by 10 times `step`.

## Properties

| Property             | Attribute               | Description                                                                                                                                                                          | Type                  | Default          |
| -------------------- | ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------- | ---------------- |
| `customColor`        | `custom-color`          | <span style="color:red">**[DEPRECATED]**</span> - use the CSS custom property `--background-bar` to set the bar color.<br/><br/>                                                     | `string`              | `undefined`      |
| `dataQa`             | `data-qa`               | (optional) data-qa attribute for e2e testing                                                                                                                                         | `string`              | `undefined`      |
| `decimals`           | `decimals`              | (optional) Number of decimal places in the shown value: `0` (default), `1` or `2`.                                                                                                   | `0 \| 1 \| 2`         | `0`              |
| `disabled`           | `disabled`              | (optional) If `true`, the user can not drag the thumbs.                                                                                                                              | `boolean`             | `false`          |
| `helperText`         | `helper-text`           | (optional) Text that shows below the slider. It is linked to the thumbs with `aria-describedby`.                                                                                     | `string`              | `undefined`      |
| `innerAriaValueText` | `inner-aria-value-text` | (optional) `aria-valuetext` of the "to" thumb when `range` is true. The component replaces the template variables `$from` and `$to` with the values. Change it for localization.     | `string`              | `'$from to $to'` |
| `label`              | `label`                 | (optional) Visible label text above the slider.                                                                                                                                      | `string`              | `undefined`      |
| `max`                | `max`                   | (optional) Maximum value of the slider. Default: `100`.                                                                                                                              | `number`              | `100`            |
| `min`                | `min`                   | (optional) Minimum value of the slider. Default: `0`.                                                                                                                                | `number`              | `0`              |
| `name`               | `name`                  | (optional) Name of the hidden input. The form sends the formatted value text (with unit) with this name.                                                                             | `string`              | `undefined`      |
| `platform`           | `platform`              | (optional) adapt styles for a specific platform. Ideally done via a global `data-platform` attribute (e.g. data-platform="ios" on `body`) but browser support is not yet sufficient. | `"android" \| "ios"`  | `undefined`      |
| `range`              | `range`                 | (optional) If `true`, the slider has two thumbs. Use `valueFrom` and `valueTo` in place of `value`.                                                                                  | `boolean`             | `false`          |
| `showStepMarks`      | `show-step-marks`       | (optional) If `true`, the track shows a mark for each step.                                                                                                                          | `boolean`             | `false`          |
| `showValue`          | `show-value`            | (optional) If `true` (default), the formatted value shows next to the label.                                                                                                         | `boolean`             | `true`           |
| `sliderId`           | `slider-id`             | (optional) `id` of the thumb. With `range`, the thumbs get `<sliderId>-from` and `<sliderId>-to`. If not set, the component makes a unique id.                                       | `string`              | `undefined`      |
| `step`               | `step`                  | (optional) Step size. The value snaps to steps from `min`. Arrow keys change the value by one step (Arrow Up and Down by 10 steps). Default: `1`.                                    | `number`              | `1`              |
| `styles`             | `styles`                | (optional) Injected CSS styles                                                                                                                                                       | `string`              | `undefined`      |
| `thumbLarge`         | `thumb-large`           | <span style="color:red">**[DEPRECATED]**</span> - it has no effect.<br/><br/>                                                                                                        | `boolean`             | `undefined`      |
| `trackSmall`         | `track-small`           | <span style="color:red">**[DEPRECATED]**</span> - it has no effect.<br/><br/>                                                                                                        | `boolean`             | `undefined`      |
| `unit`               | `unit`                  | (optional) Unit text added to the shown value, for example `%` or `€`.                                                                                                               | `string`              | `''`             |
| `unitPosition`       | `unit-position`         | (optional) Position of `unit`: `before` or `after` (default) the value.                                                                                                              | `"after" \| "before"` | `'after'`        |
| `value`              | `value`                 | (optional) Value of the slider when `range` is false. It changes when the user moves the thumb.                                                                                      | `number`              | `0`              |
| `valueFrom`          | `value-from`            | (optional) Lower value when `range` is true. It can not be higher than `valueTo`.                                                                                                    | `number`              | `0`              |
| `valueTo`            | `value-to`              | (optional) Upper value when `range` is true. It can not be lower than `valueFrom`.                                                                                                   | `number`              | `0`              |


## Events

| Event          | Description                                                                                                                                                    | Type                  |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| `scale-change` | Emitted when the user ends a drag, and on each keydown on a thumb. `detail` is the value (number), or `[valueFrom, valueTo]` when `range` is true.             | `CustomEvent<number>` |
| `scale-input`  | Emitted each time the value changes while the user drags or uses the keyboard. `detail` is the value (number), or `[valueFrom, valueTo]` when `range` is true. | `CustomEvent<number>` |


## Shadow Parts

| Part              | Description                                                                   |
| ----------------- | ----------------------------------------------------------------------------- |
| `"bar"`           | the filled part of the track                                                  |
| `"base"`          | the outer wrapper. It also gets the part name `disabled` when disabled.       |
| `"from"`          |                                                                               |
| `"helper-text"`   | the helper text                                                               |
| `"inner-track"`   | the area in which the thumbs move                                             |
| `"label"`         | the `<label>`. It shows only when `label` is set.                             |
| `"label-wrapper"` | the wrapper around the label and the value text                               |
| `"meta"`          | the wrapper of the helper text                                                |
| `"step-mark"`     | one step mark                                                                 |
| `"step-mark-gap"` | the space between two step marks                                              |
| `"step-marks"`    | the wrapper of the step marks. It shows only when `showStepMarks` is true.    |
| `"thumb"`         | the thumb with `role="slider"`. With `range`, it also gets `from` or `to`.    |
| `"thumb-wrapper"` | the positioned wrapper of a thumb. With `range`, it also gets `from` or `to`. |
| `"to"`            |                                                                               |
| `"track"`         | the full track                                                                |
| `"track-wrapper"` | the wrapper around the track                                                  |
| `"value-text"`    | the formatted value. It shows only when `showValue` is true.                  |


## CSS Custom Properties

| Name                      | Description                                                               |
| ------------------------- | ------------------------------------------------------------------------- |
| `--background-bar`        | Color of the filled bar. Use it in place of the deprecated `customColor`. |
| `--background-thumb`      | Background of the thumb.                                                  |
| `--background-track`      | Background of the track.                                                  |
| `--border-color-thumb`    | Border color of the thumb.                                                |
| `--color-focus`           | Color of the focus outline of the thumb.                                  |
| `--color-helper-text`     | Color of the helper text.                                                 |
| `--color-step-mark`       | Color of the step marks.                                                  |
| `--font-helper-text`      | Font of the helper text.                                                  |
| `--font-label`            | Font of the label and the value text.                                     |
| `--height-track`          | Height of the track.                                                      |
| `--radius-thumb`          | Corner radius of the thumb.                                               |
| `--radius-track`          | Corner radius of the track and the bar.                                   |
| `--shadow-thumb`          | Shadow of the thumb.                                                      |
| `--size-step-mark`        | Width and height of a step mark.                                          |
| `--size-thumb`            | Width and height of the thumb.                                            |
| `--spacing-track`         | Margin around the track.                                                  |
| `--spacing-x-inner-track` | Horizontal inset of the area in which the thumbs move.                    |
| `--spacing-x-step-marks`  | Horizontal padding of the step marks.                                     |
| `--width`                 | Width of the slider. Default: `368px`.                                    |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
