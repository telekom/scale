# scale-sidebar-nav-item



<!-- Auto Generated Below -->


## Overview

One entry in a `scale-sidebar-nav`. Put one `a` element inside it.
Set `current` on the entry of the current page: the component adds `aria-current="page"` and a screen reader hint to the link.

## Properties

| Property       | Attribute       | Description                                                                                                                                                                                                                                                                                                     | Type                | Default     |
| -------------- | --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- | ----------- |
| `active`       | `active`        | (optional) Set to `true` to give the text the primary color and show a vertical bar on the left side. The component sets it when `current` is set.                                                                                                                                                              | `boolean`           | `false`     |
| `bold`         | `bold`          | (optional) Set to `true` to show the text in bold. The component sets it to `true` on the first nesting level.                                                                                                                                                                                                  | `boolean`           | `false`     |
| `condensed`    | `condensed`     | (optional) Set to `true` for the compact style of third level entries. The parent `scale-sidebar-nav` sets it on the third nesting level.                                                                                                                                                                       | `boolean`           | `false`     |
| `current`      | `current`       | (optional) Marks the entry as the current page. The component sets `aria-current="page"` on the child link and sets `active`. It also adds a hidden text for screen readers to the link. Set `true` to use the default text "Zurzeit aktiv", or set a string to use your own text (for example "Current page"). | `boolean \| string` | `null`      |
| `nestingLevel` | `nesting-level` | Nesting level in the parent `scale-sidebar-nav` (1, 2 or 3). The parent sets it. Do not set it yourself.                                                                                                                                                                                                        | `number`            | `undefined` |
| `styles`       | `styles`        | (optional) Injected CSS styles                                                                                                                                                                                                                                                                                  | `string`            | `undefined` |


## Slots

| Slot | Description                    |
| ---- | ------------------------------ |
|      | One `a` element with the link. |


## Shadow Parts

| Part                 | Description                                                                  |
| -------------------- | ---------------------------------------------------------------------------- |
| `"active"`           | Set on the `li` together with `sidebar-nav-item` when `active` is `true`.    |
| `"bold"`             | Set on the `li` together with `sidebar-nav-item` when `bold` is `true`.      |
| `"condensed"`        | Set on the `li` together with `sidebar-nav-item` when `condensed` is `true`. |
| `"sidebar-nav-item"` | The `li` element.                                                            |


## CSS Custom Properties

| Name                                | Description                                                            |
| ----------------------------------- | ---------------------------------------------------------------------- |
| `--background-color-before-active`  | Color of the vertical bar when `active` is `true`.                     |
| `--border-bottom-color`             | Color of the bottom border.                                            |
| `--border-left-color-third-nesting` | Color of the left border on the third nesting level.                   |
| `--box-shadow-focus`                | Box shadow (focus ring) of the link when it has focus.                 |
| `--color-active`                    | Color of the link text and the bar while the entry is pressed.         |
| `--color-hover`                     | Color of the link text and the bar on hover.                           |
| `--color-primary`                   | Text color of the entry when `active` is `true`.                       |
| `--font-bold`                       | Font of the entry when `bold` is `true` or on the first nesting level. |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
