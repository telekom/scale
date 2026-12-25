# scale-sidebar-nav-collapsible

<!-- Auto Generated Below -->


## Overview

A collapsible group in a `scale-sidebar-nav`. It shows a label with a chevron. A click or the Space key opens and closes the nested list.
Put `scale-sidebar-nav-item` or other `scale-sidebar-nav-collapsible` elements inside it.

## Properties

| Property       | Attribute       | Description                                                                                                                                                                               | Type      | Default     |
| -------------- | --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- | ----------- |
| `active`       | `active`        | (optional) Set to `true` when the current page is in this group. The label and icon get the primary color and a vertical bar on the left side.                                            | `boolean` | `false`     |
| `bold`         | `bold`          | (optional) Set to `true` to show the chevron icon in its bold (selected) style. The component sets it to `true` on the first nesting level. The label is bold on the first nesting level. | `boolean` | `false`     |
| `condensed`    | `condensed`     | (optional) Set to `true` for a compact style with a bottom border and an indented list. The parent `scale-sidebar-nav` sets it on the second nesting level.                               | `boolean` | `false`     |
| `expanded`     | `expanded`      | (optional) Set to `true` to show the nested list. The component changes it when the user toggles the group.                                                                               | `boolean` | `undefined` |
| `href`         | `href`          | (optional) `href` of the toggle link. A click does not open the URL; it only opens or closes the group.                                                                                   | `string`  | `'#'`       |
| `label`        | `label`         | Text of the toggle link.                                                                                                                                                                  | `string`  | `undefined` |
| `nestingLevel` | `nesting-level` | Nesting level in the parent `scale-sidebar-nav` (1, 2 or 3). The parent sets it. Do not set it yourself.                                                                                  | `number`  | `undefined` |
| `styles`       | `styles`        | (optional) Injected CSS styles                                                                                                                                                            | `string`  | `undefined` |
| `tag`          | `tag`           | (optional) HTML tag of the wrapper element. Default is `li`.                                                                                                                              | `string`  | `'li'`      |


## Slots

| Slot | Description                                                                               |
| ---- | ----------------------------------------------------------------------------------------- |
|      | The nested entries: `scale-sidebar-nav-item` or `scale-sidebar-nav-collapsible` elements. |


## Shadow Parts

| Part                        | Description                                                                            |
| --------------------------- | -------------------------------------------------------------------------------------- |
| `"active"`                  | Set on the wrapper together with `sidebar-nav-collapsible` when `active` is `true`.    |
| `"button"`                  | The toggle link (`a` with `role="button"`).                                            |
| `"button-active"`           | Set on the toggle link together with `button` when `active` is `true`.                 |
| `"condensed"`               | Set on the wrapper together with `sidebar-nav-collapsible` when `condensed` is `true`. |
| `"icon"`                    | The chevron icon.                                                                      |
| `"list"`                    | The `ul` element that contains the nested entries.                                     |
| `"sidebar-nav-collapsible"` | The wrapper element (see `tag`).                                                       |
| `"wrapper"`                 | The container of the toggle link.                                                      |


## CSS Custom Properties

| Name                    | Description                                                                                                                   |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `--border-bottom-color` | Color of the bottom border.                                                                                                   |
| `--box-shadow-focus`    | Box shadow (focus ring) of the toggle link when it has focus.                                                                 |
| `--color-active`        | Text color of the toggle link while it is pressed.                                                                            |
| `--color-hover`         | Text color of the toggle link on hover.                                                                                       |
| `--color-primary`       | Text color of the toggle link and the bar when `active` is `true`.                                                            |
| `--font-weight-bold`    | Font weight of the label on the first nesting level.                                                                          |
| `--opacity-chevron`     | Opacity of the chevron icon when the group is closed (on devices with hover). The parent `scale-sidebar-nav` can override it. |


## Dependencies

### Depends on

- [scale-icon-navigation-collapse-down](../icons/navigation-collapse-down)

### Graph
```mermaid
graph TD;
  scale-sidebar-nav-collapsible --> scale-icon-navigation-collapse-down
  style scale-sidebar-nav-collapsible fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
