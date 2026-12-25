# scale-icon



<!-- Auto Generated Below -->


## Overview

Icon is the low-level SVG icon component. It draws a path from `path`, or references an SVG symbol by `name`.
For the Scale icon set, use the ready-made `scale-icon-<category>-<name>` components (for example `scale-icon-action-close`).
Set `accessibility-title` for an icon that has a meaning, or `decorative` for an icon that is only decoration.
The component has no shadow DOM, so the parts are plain `part` attributes (select them with `scale-icon [part="base"]`).

## Properties

| Property             | Attribute             | Description                                                                                                                                                                                                                                                                                                                                                    | Type      | Default                             |
| -------------------- | --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- | ----------------------------------- |
| `accessibilityTitle` | `accessibility-title` | (optional) Accessible name of the icon. It is rendered as SVG `<title>`. Set it when the icon is the only content that gives the information (standalone icon).                                                                                                                                                                                                | `string`  | `undefined`                         |
| `decorative`         | `decorative`          | (optional) If `true`, the SVG gets `aria-hidden="true"` and screen readers ignore it. Use it when the icon is only decoration or when text next to it gives the same information.                                                                                                                                                                              | `boolean` | `false`                             |
| `fill`               | `fill`                | The SVG `fill` of the path. The default uses the CSS variable `--icon-color` and falls back to `currentColor`, so the icon takes the text color.                                                                                                                                                                                                               | `string`  | `'var(--icon-color, currentColor)'` |
| `focusable`          | `focusable`           | (optional) If `true`, the icon gets `tabindex="0"` and can receive keyboard focus. Use it only when the icon has its own interaction.                                                                                                                                                                                                                          | `boolean` | `false`                             |
| `name`               | `name`                | A name that will be used to reference an SVG object defined elsewhere, via `<use xlink:href="">`. `icon-` will be prepended to the name, so if you pass `circle`, it will look for for the `icon-circle` id e.g. `<use xlink:href="#icon-circle">`. If there is no element in the document with the id by the name provided, this component will render empty. | `string`  | `undefined`                         |
| `path`               | `path`                | A path shape to be used in the `d` attribute of a path element.                                                                                                                                                                                                                                                                                                | `string`  | `undefined`                         |
| `size`               | `size`                | Will be used for both `width` and `height`, all icons are square. Keep in mind the `viewBox` attribute is set to "0 0 24 24".                                                                                                                                                                                                                                  | `number`  | `24`                                |
| `stroke`             | `stroke`              | The SVG `stroke` of the path.                                                                                                                                                                                                                                                                                                                                  | `string`  | `'transparent'`                     |


## Shadow Parts

| Part     | Description                                            |
| -------- | ------------------------------------------------------ |
| `"base"` | The `<svg>` element.                                   |
| `"path"` | The `<path>` element. Only present when `path` is set. |


## CSS Custom Properties

| Name           | Description                                             |
| -------------- | ------------------------------------------------------- |
| `--display`    | CSS `display` of the icon host. Default: `inline-flex`. |
| `--transition` | Transition of the path for state changes.               |


## Dependencies

### Used by

 - [app-navigation-user-menu](../telekom/app-navigation-user-menu)
 - [scale-app-footer](../telekom/app-footer)
 - [scale-data-grid](../data-grid)
 - [scale-input](../input)
 - [scale-nav-icon](../telekom/nav-icon)
 - [scale-telekom-header-data-back-compat](../telekom/telekom-header-data-back-compat)

### Graph
```mermaid
graph TD;
  app-navigation-user-menu --> scale-icon
  scale-app-footer --> scale-icon
  scale-data-grid --> scale-icon
  scale-input --> scale-icon
  scale-nav-icon --> scale-icon
  scale-telekom-header-data-back-compat --> scale-icon
  style scale-icon fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
