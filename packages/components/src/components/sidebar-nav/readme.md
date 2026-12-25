# scale-sidebar-nav



<!-- Auto Generated Below -->


## Overview

A sidebar navigation shows a vertical list of links, for example the pages of a section.
Put `scale-sidebar-nav-item` (with an `a` inside) and `scale-sidebar-nav-collapsible` elements as children. You can nest them up to three levels.
The component sets `nesting-level` and `condensed` on the children. On small screens it collapses into a toggle button.

## Properties

| Property                | Attribute                 | Description                                                                                                                                                                                                                                                                   | Type      | Default               |
| ----------------------- | ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- | --------------------- |
| `ariaLabelSidebarNav`   | `aria-label-sidebar-nav`  | (optional) Accessible label of the `nav` element (`aria-label`). Describe the purpose of the navigation, for example "Products". Do not use the word "navigation": screen readers read the role and the label. Use this prop and not the `aria-label` attribute (deprecated). | `string`  | `undefined`           |
| `collapsible`           | `collapsible`             | (optional) Set to `true` to hide the list behind a toggle button. The component sets it from `collapsibleMediaQuery`; set `collapsibleMediaQuery` to an empty string to control it yourself.                                                                                  | `boolean` | `false`               |
| `collapsibleLabel`      | `collapsible-label`       | (optional) Text of the toggle button in the collapsible state.                                                                                                                                                                                                                | `string`  | `'Menu'`              |
| `collapsibleMediaQuery` | `collapsible-media-query` | (optional) Media query that sets `collapsible`. When the query matches, the sidebar collapses.                                                                                                                                                                                | `string`  | `'(max-width: 30em)'` |
| `styles`                | `styles`                  | (optional) Injected CSS styles                                                                                                                                                                                                                                                | `string`  | `undefined`           |


## Slots

| Slot | Description                                                                                    |
| ---- | ---------------------------------------------------------------------------------------------- |
|      | The navigation entries: `scale-sidebar-nav-item` and `scale-sidebar-nav-collapsible` elements. |


## Shadow Parts

| Part              | Description                                                                           |
| ----------------- | ------------------------------------------------------------------------------------- |
| `"collapsible"`   | Set on the container together with `sidebar-nav` when `collapsible` is `true`.        |
| `"icon"`          | The chevron icon in the toggle button.                                                |
| `"list"`          | The `ul` element that contains the slot.                                              |
| `"nav"`           | The `nav` element.                                                                    |
| `"sidebar-nav"`   | The container of the component.                                                       |
| `"toggle-button"` | The button that shows and hides the list. Only rendered when `collapsible` is `true`. |


## CSS Custom Properties

| Name                       | Description                                                                                                                                                            |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--border-y-toggle-button` | Top and bottom border of the toggle button.                                                                                                                            |
| `--color-active`           | Text color of the toggle button while it is pressed.                                                                                                                   |
| `--color-hover`            | Text color of the toggle button on hover.                                                                                                                              |
| `--color-toggle-button`    | Text color of the toggle button.                                                                                                                                       |
| `--focus-outline`          | Outline of the toggle button when it has focus.                                                                                                                        |
| `--left-current-border`    | Horizontal position of the vertical bar that marks the active entry.                                                                                                   |
| `--max-width`              | Maximum width of the list. In the collapsible state it is `none`.                                                                                                      |
| `--opacity-chevron`        | Opacity of the chevron icon of closed `scale-sidebar-nav-collapsible` children (on devices with hover). Default is 0 (hidden until hover); 1 in the collapsible state. |
| `--radius-toggle-button`   | Corner radius of the toggle button.                                                                                                                                    |
| `--spacing-collapsible`    | Horizontal padding of the component in the collapsible state.                                                                                                          |
| `--spacing-indent`         | Left padding of the entries and the toggle button.                                                                                                                     |


## Dependencies

### Depends on

- [scale-icon-navigation-collapse-down](../icons/navigation-collapse-down)

### Graph
```mermaid
graph TD;
  scale-sidebar-nav --> scale-icon-navigation-collapse-down
  style scale-sidebar-nav fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
