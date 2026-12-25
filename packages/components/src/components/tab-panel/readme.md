# scale-tab-panel



<!-- Auto Generated Below -->


## Overview

A tab panel is the content of one tab in a `scale-tab-nav`. Use it with `slot="panel"`, directly after its `scale-tab-header`.
It has `role="tabpanel"`. The parent `scale-tab-nav` shows the panel of the selected tab and hides the others.

## Properties

| Property        | Attribute        | Description                                                                                                                                                                                                         | Type                 | Default     |
| --------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------- |
| `size`          | `size`           | <span style="color:red">**[DEPRECATED]**</span> The panel has no size variants. Do not use it.<br/><br/>                                                                                                            | `"large" \| "small"` | `'small'`   |
| `small`         | `small`          | <span style="color:red">**[DEPRECATED]**</span> The panel has no size variants. Do not use it.<br/><br/>                                                                                                            | `boolean`            | `false`     |
| `styles`        | `styles`         | (optional) Injected CSS styles                                                                                                                                                                                      | `string`             | `undefined` |
| `tabbablePanel` | `tabbable-panel` | (optional) By default the panel has `tabindex="0"`, so keyboard users can move focus to it. Set to `false` to remove the panel from the tab sequence, for example when the first element in the panel is focusable. | `boolean`            | `true`      |


## Slots

| Slot | Description               |
| ---- | ------------------------- |
|      | The content of the panel. |


## Shadow Parts

| Part          | Description                   |
| ------------- | ----------------------------- |
| `"tab-panel"` | The container of the content. |


## CSS Custom Properties

| Name            | Description                                          |
| --------------- | ---------------------------------------------------- |
| `--spacing-top` | Space between the tab headers and the panel content. |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
