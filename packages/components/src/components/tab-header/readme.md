# scale-tab-header



<!-- Auto Generated Below -->


## Overview

A tab header is one tab in a `scale-tab-nav`. Use it with `slot="tab"`, and put its `scale-tab-panel` directly after it.
It has `role="tab"`. The text and an optional `scale-icon-*` element go in the default slot.

## Properties

| Property   | Attribute  | Description                                                                                                                                                                                                     | Type                 | Default     |
| ---------- | ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------- |
| `disabled` | `disabled` | (optional) Set to `true` to disable the tab. A disabled tab is not selectable and not in the keyboard sequence. If the selected tab becomes disabled, the parent `scale-tab-nav` selects the first enabled tab. | `boolean`            | `false`     |
| `selected` | `selected` | (optional) Set to `true` to select the tab and show its panel. Use it to preselect a tab. The component changes it when the user selects a tab.                                                                 | `boolean`            | `undefined` |
| `size`     | `size`     | (optional) Size of the tab: `small` (default) or `large`. The parent `scale-tab-nav` sets it from its own `size`.                                                                                               | `"large" \| "small"` | `'small'`   |
| `small`    | `small`    | <span style="color:red">**[DEPRECATED]**</span> Use `size` on `scale-tab-nav`.<br/><br/>                                                                                                                        | `boolean`            | `false`     |
| `styles`   | `styles`   | (optional) Injected CSS styles                                                                                                                                                                                  | `string`             | `undefined` |


## Events

| Event            | Description                                                                                                                                    | Type               |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| `scale-disabled` | Fires when the tab becomes disabled. It has no `detail`. The parent `scale-tab-nav` then selects another tab.                                  | `CustomEvent<any>` |
| `scale-select`   | Fires when the tab becomes selected (by click, keyboard or the `selected` prop). It has no `detail`. The parent `scale-tab-nav` listens to it. | `CustomEvent<any>` |


## Slots

| Slot | Description                                                                                                                                        |
| ---- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
|      | The tab label: text and an optional `scale-icon-*` element before it. The component sets the icon size to 20 and the `selected` state of the icon. |


## Shadow Parts

| Part           | Description                                                                |
| -------------- | -------------------------------------------------------------------------- |
| `"disabled"`   | Set on the container together with `tab-header` when `disabled` is `true`. |
| `"has-focus"`  | Set on the container together with `tab-header` when the tab has focus.    |
| `"large"`      | Set on the container together with `tab-header` when `size` is `large`.    |
| `"selected"`   | Set on the container together with `tab-header` when `selected` is `true`. |
| `"tab-header"` | The container of the label.                                                |


## CSS Custom Properties

| Name                      | Description                                                                         |
| ------------------------- | ----------------------------------------------------------------------------------- |
| `--color`                 | Text color of the label.                                                            |
| `--color-active`          | Color of the label and the bottom line while the tab is pressed.                    |
| `--color-disabled`        | Text color of a disabled tab.                                                       |
| `--color-hover`           | Color of the label and the bottom line on hover.                                    |
| `--color-selected`        | Color of the label and the bottom line when the tab is selected.                    |
| `--focus-outline`         | Outline of the tab when it has focus.                                               |
| `--font`                  | Font of the label.                                                                  |
| `--font-size-large`       | Font size of the label when `size` is `large`.                                      |
| `--spacing-right-slotted` | Right margin of each slotted element (for example the space between icon and text). |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
