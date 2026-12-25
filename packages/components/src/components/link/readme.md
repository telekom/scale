# scale-link



<!-- Auto Generated Below -->


## Overview

Link is a text link. It renders a native `<a>` element and supports its main attributes.
Use it for navigation to another page or section. For actions, use `scale-button`.
Put the link text in the default slot. Put an optional icon in the `icon` slot.

## Usage

### Link

## Default

<scale-link href="http://example.com">
	Label
</scale-link>

## Target

<scale-link href="http://example.com" target="_blank">
	Label
</scale-link>

## Disabled

<scale-link href="http://example.com" disabled>
	Label
</scale-link>

## Block

<scale-link href="http://example.com" block="true">
	Label
</scale-link>

## No underline

<scale-link href="http://example.com" underline="false">
	Label
</scale-link>

## Icon

<scale-link href="http://example.com" icon="M23.55 9.4c-.25-.7-.85-1.2-1.6-1.25l-6-.45-2.25-5.55C13.4 1.45 12.75 1 12 1s-1.4.45-1.7 1.15L8 7.75 2 8.2c-.75.05-1.35.55-1.6 1.25s0 1.45.55 1.95l4.6 3.9-1.4 5.8c-.15.7.1 1.45.7 1.9.3.25.7.35 1.05.35.35 0 .65-.1.95-.25L12 19.9l5.1 3.2c.65.4 1.4.35 2-.05.6-.45.85-1.2.7-1.9l-1.45-5.85 4.6-3.9c.6-.55.85-1.3.6-2zm-1.5.8l-5.3 4.5 1.65 6.75c.05.2-.05.3-.1.35-.05.05-.2.1-.35 0L12 18.1l-5.9 3.65c-.15.1-.3.05-.35 0-.05-.05-.15-.15-.1-.35l1.65-6.75-5.3-4.5c-.15-.1-.1-.25-.1-.35 0-.05.1-.2.25-.2l6.95-.5 2.65-6.45c.05-.15.15-.15.25-.15s.2.05.3.2l2.65 6.45 6.95.5c.2 0 .25.15.25.2 0 .1 0 .25-.1.35z">
	Label
</scale-link>

## Icon size

<scale-link href="http://example.com" icon-size="16" icon="M23.55 9.4c-.25-.7-.85-1.2-1.6-1.25l-6-.45-2.25-5.55C13.4 1.45 12.75 1 12 1s-1.4.45-1.7 1.15L8 7.75 2 8.2c-.75.05-1.35.55-1.6 1.25s0 1.45.55 1.95l4.6 3.9-1.4 5.8c-.15.7.1 1.45.7 1.9.3.25.7.35 1.05.35.35 0 .65-.1.95-.25L12 19.9l5.1 3.2c.65.4 1.4.35 2-.05.6-.45.85-1.2.7-1.9l-1.45-5.85 4.6-3.9c.6-.55.85-1.3.6-2zm-1.5.8l-5.3 4.5 1.65 6.75c.05.2-.05.3-.1.35-.05.05-.2.1-.35 0L12 18.1l-5.9 3.65c-.15.1-.3.05-.35 0-.05-.05-.15-.15-.1-.35l1.65-6.75-5.3-4.5c-.15-.1-.1-.25-.1-.35 0-.05.1-.2.25-.2l6.95-.5 2.65-6.45c.05-.15.15-.15.25-.15s.2.05.3.2l2.65 6.45 6.95.5c.2 0 .25.15.25.2 0 .1 0 .25-.1.35z">
	Label
</scale-link>



## Properties

| Property         | Attribute        | Description                                                                                                                                                                                  | Type                                                                                                                                                                                     | Default     |
| ---------------- | ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| `disabled`       | `disabled`       | (optional) If `true`, the link looks disabled, the user can not click it, and it is removed from the tab order. The anchor gets `aria-disabled="true"`.                                      | `boolean`                                                                                                                                                                                | `false`     |
| `download`       | `download`       | (optional) The `download` attribute of the anchor: the file name for the download.                                                                                                           | `string`                                                                                                                                                                                 | `undefined` |
| `href`           | `href`           | (optional) URL of the link target.                                                                                                                                                           | `string`                                                                                                                                                                                 | `undefined` |
| `hreflang`       | `hreflang`       | (optional) The `hreflang` attribute of the anchor: the language of the linked page.                                                                                                          | `string`                                                                                                                                                                                 | `undefined` |
| `iconPosition`   | `icon-position`  | (optional) Position of the `icon` slot relative to the text: `before` or `after`.                                                                                                            | `"after" \| "before"`                                                                                                                                                                    | `'after'`   |
| `innerTabindex`  | `inner-tabindex` | (optional) The `tabindex` of the inner anchor element. When `disabled` is `true`, the anchor always gets `-1`.                                                                               | `number`                                                                                                                                                                                 | `undefined` |
| `omitUnderline`  | `omit-underline` | (optional) Remove the initial line from the text (can also be achieved via `--line-thickness-initial: 0`) Remove the line for every state with `--line-thickness: 0`                         | `boolean`                                                                                                                                                                                | `false`     |
| `ping`           | `ping`           | (optional) The `ping` attribute of the anchor: a space-separated list of URLs that the browser notifies when the user follows the link.                                                      | `string`                                                                                                                                                                                 | `undefined` |
| `referrerpolicy` | `referrerpolicy` | (optional) The `referrerpolicy` attribute of the anchor, for example `no-referrer`.                                                                                                          | `"" \| "no-referrer" \| "no-referrer-when-downgrade" \| "origin" \| "origin-when-cross-origin" \| "same-origin" \| "strict-origin" \| "strict-origin-when-cross-origin" \| "unsafe-url"` | `undefined` |
| `rel`            | `rel`            | (optional) The `rel` attribute of the anchor. Set `noopener noreferrer` with `target="_blank"`.                                                                                              | `string`                                                                                                                                                                                 | `undefined` |
| `styles`         | `styles`         | (optional) Injected CSS styles                                                                                                                                                               | `string`                                                                                                                                                                                 | `undefined` |
| `target`         | `target`         | (optional) Where the browser opens the link: `_self`, `_blank`, `_parent` or `_top`. If you use `_blank`, tell the user that the link opens a new window, for example with an icon and text. | `"_blank" \| "_parent" \| "_self" \| "_top"`                                                                                                                                             | `undefined` |
| `type`           | `type`           | (optional) The `type` attribute of the anchor: the MIME type of the linked resource.                                                                                                         | `string`                                                                                                                                                                                 | `undefined` |


## Methods

### `setFocus() => Promise<void>`

Moves the keyboard focus to the inner anchor element.

#### Returns

Type: `Promise<void>`




## Slots

| Slot     | Description                                                                                                                           |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------- |
|          | The text of the link.                                                                                                                 |
| `"icon"` | An icon next to the text, for example `scale-icon-navigation-external-link`. It is not underlined. Set its side with `icon-position`. |


## Shadow Parts

| Part        | Description                                                |
| ----------- | ---------------------------------------------------------- |
| `"anchor"`  | The native anchor element (`<a>`) that wraps all content.  |
| `"content"` | The wrapper around the default slot (the underlined text). |


## CSS Custom Properties

| Name                       | Description                                                                                              |
| -------------------------- | -------------------------------------------------------------------------------------------------------- |
| `--color`                  | Text color of the link.                                                                                  |
| `--color-active`           | Text color when pressed.                                                                                 |
| `--color-disabled`         | Text color of a disabled link.                                                                           |
| `--color-focus`            | Text color when the link has focus.                                                                      |
| `--color-focus-outline`    | Color of the focus outline.                                                                              |
| `--color-hover`            | Text color on hover.                                                                                     |
| `--color-line-active`      | Underline color when pressed.                                                                            |
| `--color-line-focus`       | Underline color when the link has focus.                                                                 |
| `--color-line-hover`       | Underline color on hover.                                                                                |
| `--color-line-visited`     | Underline color of a visited link.                                                                       |
| `--color-visited`          | Text color of a visited link.                                                                            |
| `--font-weight`            | Font weight of the link text. Default: inherited.                                                        |
| `--line-offset`            | Offset of the underline, used to compute the bottom margin of the host.                                  |
| `--line-thickness-active`  | Underline thickness when pressed.                                                                        |
| `--line-thickness-focus`   | Underline thickness when the link has focus.                                                             |
| `--line-thickness-hover`   | Underline thickness on hover.                                                                            |
| `--line-thickness-initial` | Thickness of the underline. Set `0` to remove the initial underline. The other states use it as default. |
| `--line-thickness-visited` | Underline thickness of a visited link.                                                                   |
| `--spacing-x-icon`         | Space between the text and the icon.                                                                     |


## Dependencies

### Used by

 - [scale-data-grid](../data-grid)
 - [scale-notification-banner](../notification-banner)
 - [scale-notification-toast](../notification-toast)
 - [scale-telekom-profile-menu](../telekom/telekom-profile-menu)

### Graph
```mermaid
graph TD;
  scale-data-grid --> scale-link
  scale-notification-banner --> scale-link
  scale-notification-toast --> scale-link
  scale-telekom-profile-menu --> scale-link
  style scale-link fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
