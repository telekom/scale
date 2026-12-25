# scale-logo



<!-- Auto Generated Below -->


## Overview

Internal. The SVG of the Telekom logo. `scale-logo` renders it. Do not use it directly; use `scale-logo`.

## Properties

| Property             | Attribute             | Description                                                                                                                        | Type              | Default     |
| -------------------- | --------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ----------------- | ----------- |
| `accessibilityTitle` | `accessibility-title` | <span style="color:red">**[DEPRECATED]**</span> Use `logoTitle`.<br/><br/>                                                         | `string`          | `undefined` |
| `color`              | `color`               | (optional) Fill color of the logo: `magenta` or `white`.                                                                           | `string`          | `'magenta'` |
| `focusable`          | `focusable`           | (optional) The component does not use this prop.                                                                                   | `boolean`         | `true`      |
| `innerRole`          | `inner-role`          | (optional) `img` (default) gives the SVG `role="img"`. `link` removes the role and adds "- Go to Start Page" to the default title. | `"img" \| "link"` | `'img'`     |
| `logoHideTitle`      | `logo-hide-title`     | (optional) Set to `true` to render no SVG `title`.                                                                                 | `boolean`         | `undefined` |
| `logoTitle`          | `logo-title`          | (optional) Text of the SVG `title` (the accessible name). Default is "Telekom Logo".                                               | `string`          | `undefined` |


## Shadow Parts

| Part         | Description        |
| ------------ | ------------------ |
| `"logo-svg"` | The `svg` element. |


## Dependencies

### Used by

 - [scale-logo](.)

### Graph
```mermaid
graph TD;
  scale-logo --> scale-logo-svg
  style scale-logo-svg fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
