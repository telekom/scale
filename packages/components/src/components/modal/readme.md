# scale-modal

<!-- Auto Generated Below -->


## Overview

Modal is a dialog window over the page. The user must react to it before going back to the page.
Use it for short tasks or decisions, for example to confirm a delete action.
Set `opened` to open and close it. The modal traps the keyboard focus while it is open.
The user can close it with the close button, the Escape key or a click on the backdrop; listen to `scale-before-close` to stop this.
The modal does not move the focus back to the opener on close. Do it in your `scale-close` handler.

## Properties

| Property                    | Attribute                       | Description                                                                                                                                                                | Type                | Default     |
| --------------------------- | ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- | ----------- |
| `alignActions`              | `align-actions`                 | (optional) Alignment of the buttons in the `action` slot: `right` or `left`.                                                                                               | `"left" \| "right"` | `'right'`   |
| `allowInjectingStyleToBody` | `allow-injecting-style-to-body` | (optional) If `true`, the modal sets `overflow: hidden` on `document.body` while it is open, so the page does not scroll. The modal restores the old value when it closes. | `boolean`           | `false`     |
| `closeButtonLabel`          | `close-button-label`            | (optional) Accessible name (`aria-label`) of the close button. Translate it for your language.                                                                             | `string`            | `'Close'`   |
| `closeButtonTitle`          | `close-button-title`            | (optional) Tooltip text (`title`) of the close button. Translate it for your language.                                                                                     | `string`            | `'Close'`   |
| `duration`                  | `duration`                      | (optional) Duration of the open and close animation, in milliseconds.                                                                                                      | `number`            | `200`       |
| `heading`                   | `heading`                       | Heading text of the modal. It is also the accessible name of the dialog. Always set it.                                                                                    | `string`            | `undefined` |
| `omitCloseButton`           | `omit-close-button`             | (optional) If `true`, the modal has no close button. Then give the user another way to close it, for example a button in the `action` slot.                                | `boolean`           | `false`     |
| `opened`                    | `opened`                        | (optional) If `true`, the modal is open. Set it to open or close the modal. The modal sets it to `false` when the user closes it.                                          | `boolean`           | `false`     |
| `size`                      | `size`                          | (optional) Maximum width of the window: `small` (6 columns), `default` (8 columns) or `large` (12 columns).                                                                | `string`            | `'default'` |
| `styles`                    | `styles`                        | (optional) Injected CSS styles                                                                                                                                             | `string`            | `undefined` |


## Events

| Event                | Description                                                                                                                                                                                                            | Type                                  |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| `scale-before-close` | Fires when the user tries to close the modal. `detail.trigger` is `CLOSE_BUTTON`, `ESCAPE_KEY` or `BACKDROP`. Call `event.preventDefault()` to keep the modal open. It does not fire when you set `opened` to `false`. | `CustomEvent<BeforeCloseEventDetail>` |
| `scale-close`        | Fires when the modal is closed and the close animation is complete. `detail` is empty.                                                                                                                                 | `CustomEvent<void>`                   |
| `scale-open`         | Fires when the modal is open and the open animation is complete. `detail` is empty.                                                                                                                                    | `CustomEvent<void>`                   |


## Slots

| Slot           | Description                                                                                  |
| -------------- | -------------------------------------------------------------------------------------------- |
|                | The content of the modal body.                                                               |
| `"action"`     | Action buttons in the footer, for example `scale-button` elements. Put the main action last. |
| `"close-icon"` | The icon of the close button. Default: `scale-icon-action-circle-close`.                     |


## Shadow Parts

| Part             | Description                                                                                                             |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `"actions"`      | The footer with the `action` slot. It also gets the part names `align-<align-actions>`, `has-actions` and `has-scroll`. |
| `"backdrop"`     | The backdrop behind the window. A click on it closes the modal.                                                         |
| `"base"`         | The outer container (backdrop and window). It also gets the part name `open` when open.                                 |
| `"body"`         | The wrapper of the default slot. It also gets the part name `has-body` when the slot has content.                       |
| `"body-wrapper"` | The scrollable wrapper of the body. It also gets the part name `has-body` when the default slot has content.            |
| `"close-button"` | The close button.                                                                                                       |
| `"header"`       | The header with heading and close button. It also gets the part name `has-scroll` when the body scrolls.                |
| `"heading"`      | The heading (`h2`).                                                                                                     |
| `"window"`       | The dialog window (`role="dialog"`). It also gets the part name `size-<size>`.                                          |


## CSS Custom Properties

| Name                                | Description                                                        |
| ----------------------------------- | ------------------------------------------------------------------ |
| `--background-actions-has-scroll`   | Background of the action footer when the body scrolls.             |
| `--background-overlay`              | Color of the backdrop.                                             |
| `--background-window`               | Background of the window.                                          |
| `--border-bottom-header-has-scroll` | Bottom border of the header when the body scrolls.                 |
| `--box-shadow-close-button-focus`   | Focus ring of the close button.                                    |
| `--box-shadow-window`               | Shadow of the window.                                              |
| `--color-close-button`              | Color of the close button.                                         |
| `--color-close-button-active`       | Color of the close button when pressed.                            |
| `--color-close-button-hover`        | Color of the close button on hover.                                |
| `--color-window`                    | Text color of the window.                                          |
| `--font-family-heading`             | Font family of the heading.                                        |
| `--font-size-heading`               | Font size of the heading.                                          |
| `--font-weight-heading`             | Font weight of the heading.                                        |
| `--max-height-window`               | Maximum height of the window.                                      |
| `--min-height-window`               | Minimum height of the window. Not set by default.                  |
| `--radius-close-button`             | Corner radius of the close button.                                 |
| `--radius-window`                   | Corner radius of the window.                                       |
| `--size-window-default`             | Maximum width of the window for `size="default"`.                  |
| `--size-window-large`               | Maximum width of the window for `size="large"`.                    |
| `--size-window-small`               | Maximum width of the window for `size="small"`.                    |
| `--spacing-actions`                 | Padding of the action footer.                                      |
| `--spacing-close-button`            | Padding of the close button.                                       |
| `--spacing-x`                       | Minimum horizontal space between the window and the viewport edge. |
| `--spacing-x-actions-slotted`       | Space between the action buttons.                                  |
| `--spacing-x-body-wrapper`          | Horizontal padding of the body.                                    |
| `--spacing-x-header`                | Horizontal padding of the header.                                  |
| `--spacing-y-body`                  | Vertical margin of the body content.                               |
| `--spacing-y-header`                | Vertical padding of the header.                                    |
| `--transition-close-button`         | Transition of the close button for state changes.                  |


## Dependencies

### Depends on

- [scale-icon-action-circle-close](../icons/action-circle-close)

### Graph
```mermaid
graph TD;
  scale-modal --> scale-icon-action-circle-close
  style scale-modal fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
