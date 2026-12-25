# scale-progress-bar



<!-- Auto Generated Below -->


## Overview

Progress bar shows the progress of a process in percent, for example an upload.
It shows a label, the percentage, and a success or error icon. It has `role="progressbar"`.
Set `label` so the progress bar has an accessible name.

## Properties

| Property            | Attribute            | Description                                                                                                                                                                     | Type      | Default     |
| ------------------- | -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- | ----------- |
| `busy`              | `busy`               | (optional) If `true`, the bar gets `aria-busy="true"`. Set it while the process runs.                                                                                           | `boolean` | `false`     |
| `customColor`       | `custom-color`       | <span style="color:red">**[DEPRECATED]**</span> Use the CSS variable `--bar-color` to set the color of the bar.<br/><br/>                                                       | `string`  | `undefined` |
| `disabled`          | `disabled`           | (optional) If `true`, the bar shows the disabled state (gray, full width) and hides the percentage.                                                                             | `boolean` | `undefined` |
| `hasError`          | `has-error`          | (optional) If `true`, the bar shows the error state (red color and error icon) and hides the percentage. Use `status-description` to tell the user what went wrong.             | `boolean` | `undefined` |
| `icon`              | `icon`               | (optional) Not used by the component at the moment. Use the `icon` slot for a custom icon.                                                                                      | `string`  | `undefined` |
| `label`             | `label`              | (optional) Label text above the bar. It is also the accessible name (`aria-label`) of the progress bar.                                                                         | `string`  | `undefined` |
| `mute`              | `mute`               | (optional) If `true`, the component does not render its `aria-live` region, so screen readers do not announce progress changes. Use it when many progress bars are on the page. | `boolean` | `undefined` |
| `percentage`        | `percentage`         | (required) Progress in percent, from 0 to 100. At 100 or more, the bar shows the success state.                                                                                 | `number`  | `0`         |
| `percentageStart`   | `percentage-start`   | (optional) Percentage from which the fill animation starts. Default: 0.                                                                                                         | `number`  | `0`         |
| `progressBarId`     | `progress-bar-id`    | (optional) `id` of the progress bar element. The label references it. If not set, the component generates one.                                                                  | `string`  | `undefined` |
| `showStatus`        | `show-status`        | (optional) If `true`, the percentage shows as text above the bar. It is hidden on error, at 100%, and when `disabled` is `true`.                                                | `boolean` | `true`      |
| `statusDescription` | `status-description` | (optional) Text below the bar that describes the status, for example an error message. It has `role="alert"`, so screen readers announce it at once.                            | `string`  | `undefined` |
| `styles`            | `styles`             | (optional) Injected CSS styles                                                                                                                                                  | `string`  | `undefined` |


## Slots

| Slot     | Description                           |
| -------- | ------------------------------------- |
| `"icon"` | An icon on the right side of the bar. |


## Shadow Parts

| Part                   | Description                                                                                                                            |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `"inner"`              | The filled part of the bar. Only present when `percentage` is greater than 0.                                                          |
| `"label"`              | The label. Only present when `label` is set.                                                                                           |
| `"outer"`              | The track of the bar (`role="progressbar"`).                                                                                           |
| `"progress-bar"`       | The wrapper of the label row and the bar. It also gets the part names `has-error`, `disabled` and `completed`, according to the state. |
| `"status"`             | The percentage text. Not shown when `show-status` is `false`, on error, or at 100%.                                                    |
| `"status-description"` | The status description text. Only present when `status-description` is set.                                                            |
| `"wrapper"`            | The wrapper of the bar and the `icon` slot.                                                                                            |


## CSS Custom Properties

| Name                         | Description                                           |
| ---------------------------- | ----------------------------------------------------- |
| `--bar-color`                | Color of the filled part of the bar.                  |
| `--bar-color-disabled`       | Color of the bar in the disabled state.               |
| `--bar-color-error`          | Color of the filled part in the error state.          |
| `--bar-color-success`        | Color of the filled part in the success state (100%). |
| `--color-disabled`           | Text color in the disabled state.                     |
| `--color-label`              | Color of the label.                                   |
| `--color-status-description` | Color of the status description.                      |
| `--font-label`               | Font of the label and the percentage text.            |
| `--font-status-description`  | Font of the status description.                       |
| `--icon-color-error`         | Color of the error icon.                              |
| `--icon-color-success`       | Color of the success icon.                            |
| `--progress-bar-inner-size`  | Height of the filled part.                            |
| `--progress-bar-outer-size`  | Height of the track.                                  |
| `--track-color`              | Color of the track (the empty part of the bar).       |
| `--track-color-error`        | Color of the track in the error state.                |
| `--track-color-success`      | Color of the track in the success state (100%).       |


## Dependencies

### Used by

 - [scale-data-grid](../data-grid)

### Depends on

- [scale-icon-alert-error](../icons/alert-error)
- [scale-icon-action-success](../icons/action-success)

### Graph
```mermaid
graph TD;
  scale-progress-bar --> scale-icon-alert-error
  scale-progress-bar --> scale-icon-action-success
  scale-data-grid --> scale-progress-bar
  style scale-progress-bar fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
