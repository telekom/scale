# scale-telekom-app-shell



<!-- Auto Generated Below -->


## Overview

The page layout for Telekom applications: a header, the main content and a footer.
Put a `scale-telekom-header` in the `header` slot, the page content in the default slot, and a `scale-telekom-footer` in the `footer` slot.
The content goes in a `main` element; the shell is at least as high as the viewport.

## Properties

| Property | Attribute | Description                    | Type     | Default     |
| -------- | --------- | ------------------------------ | -------- | ----------- |
| `styles` | `styles`  | (optional) Injected CSS styles | `string` | `undefined` |


## Slots

| Slot       | Description                                           |
| ---------- | ----------------------------------------------------- |
|            | The page content. It is rendered in a `main` element. |
| `"footer"` | The page footer, normally `scale-telekom-footer`.     |
| `"header"` | The page header, normally `scale-telekom-header`.     |


## Shadow Parts

| Part        | Description                                  |
| ----------- | -------------------------------------------- |
| `"base"`    | The container of header, content and footer. |
| `"content"` | The `main` element around the default slot.  |


## CSS Custom Properties

| Name           | Description                                                  |
| -------------- | ------------------------------------------------------------ |
| `--min-height` | Minimum height of the shell. Default is the viewport height. |
| `--spacing-x`  | Horizontal padding of the `main` content area.               |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
