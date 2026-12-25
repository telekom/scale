# scale-tab-nav



<!-- Auto Generated Below -->


## Overview

A tab navigation shows a row of tabs. Each tab shows one panel of content; the other panels are hidden.
Put `scale-tab-header` children with `slot="tab"` and `scale-tab-panel` children with `slot="panel"`.
Put each panel directly after its header: the component links each header to its next sibling.
The component has `role="tablist"`, links the `aria-controls` and `aria-labelledby` attributes, and supports the arrow keys, Home and End.

## Properties

| Property | Attribute | Description                                                                                                                                      | Type                 | Default     |
| -------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------- | ----------- |
| `size`   | `size`    | (optional) Size of the tabs: `small` (default) or `large`. The component sets the size on all `scale-tab-header` and `scale-tab-panel` children. | `"large" \| "small"` | `'small'`   |
| `small`  | `small`   | <span style="color:red">**[DEPRECATED]**</span> Use `size`.<br/><br/>                                                                            | `boolean`            | `false`     |
| `styles` | `styles`  | (optional) Injected CSS styles                                                                                                                   | `string`             | `undefined` |


## Slots

| Slot      | Description                      |
| --------- | -------------------------------- |
| `"panel"` | The `scale-tab-panel` elements.  |
| `"tab"`   | The `scale-tab-header` elements. |


## Shadow Parts

| Part        | Description                     |
| ----------- | ------------------------------- |
| `"tab-nav"` | The container of the two slots. |


## CSS Custom Properties

| Name                         | Description                                                      |
| ---------------------------- | ---------------------------------------------------------------- |
| `--tab-border-color`         | Color of the bottom line of a tab header that is not selected.   |
| `--tab-border-size`          | Height of the bottom line of a tab header that is not selected.  |
| `--tab-border-size-selected` | Height of the bottom line of the selected tab header.            |
| `--tab-height`               | Height of the tab headers.                                       |
| `--tab-height-large`         | Height of the tab headers when `size` is `large`.                |
| `--tab-radius`               | Corner radius of the tab headers (visible on the focus outline). |
| `--tab-spacing-horizontal`   | Horizontal padding of the tab headers.                           |
| `--tab-spacing-vertical`     | Vertical padding of the tab headers.                             |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
