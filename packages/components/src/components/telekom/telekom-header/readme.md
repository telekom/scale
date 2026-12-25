# scale-telekom-header



<!-- Auto Generated Below -->


## Overview

The Telekom brand header with the logo, an optional app name, and slots for the navigation lists.
Fill the slots with `scale-telekom-nav-list` elements (with a `variant` that matches the slot) that contain `scale-telekom-nav-item` elements.
For mobile navigation, put a `scale-telekom-nav-item` with a `scale-telekom-nav-flyout` that contains `scale-telekom-mobile-flyout-canvas` in the `functions` list.
The header gets smaller when the user scrolls down (not for `type="subtle"`). It sets the attributes `scrolled` and `scrolled-back` on the host.

## Properties

| Property                   | Attribute                      | Description                                                                                                                                                                                                                                                                                             | Type      | Default                      |
| -------------------------- | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- | ---------------------------- |
| `appName`                  | `app-name`                     | (optional) Name of the application, shown next to the logo. Use it for apps and portals; omit it for the main brand website.                                                                                                                                                                            | `string`  | `undefined`                  |
| `appNameClick`             | `app-name-click`               | (optional) Click handler function of the app name link. Use it with `appNameLink`, for example for router navigation. Set it as a property, not as an attribute.                                                                                                                                        | `any`     | `undefined`                  |
| `appNameLink`              | `app-name-link`                | (optional) URL of the app name link. If not set, the app name is plain text.                                                                                                                                                                                                                            | `string`  | `undefined`                  |
| `langSwitcherAriaLabel`    | `lang-switcher-aria-label`     | (optional) Accessible label of the `nav` element around the `lang-switcher` slot. Change it to translate the text.                                                                                                                                                                                      | `string`  | `'Language switcher'`        |
| `logoHideTitle`            | `logo-hide-title`              | (optional) Set to `true` to remove the title from the logo.                                                                                                                                                                                                                                             | `boolean` | `undefined`                  |
| `logoHref`                 | `logo-href`                    | (optional) URL of the logo link, normally the start page. If not set, the logo is not focusable.                                                                                                                                                                                                        | `string`  | `undefined`                  |
| `logoTitle`                | `logo-title`                   | (optional) Accessible name of the logo. Change it to translate the text or to describe the link target.                                                                                                                                                                                                 | `string`  | `undefined`                  |
| `mainNavAriaLabel`         | `main-nav-aria-label`          | (optional) Accessible label of the `nav` element around the `main-nav` slot. Change it to translate the text.                                                                                                                                                                                           | `string`  | `'Main navigation'`          |
| `metaNavAriaLabel`         | `meta-nav-aria-label`          | (optional) Accessible label of the `nav` element around the `meta-nav` slot. Change it to translate the text.                                                                                                                                                                                           | `string`  | `'Meta navigation'`          |
| `metaNavExternalAriaLabel` | `meta-nav-external-aria-label` | (optional) Accessible label of the `nav` element around the `meta-nav-external` slot. Change it to translate the text.                                                                                                                                                                                  | `string`  | `'External meta navigation'` |
| `type`                     | `type`                         | (optional) Header style. Set it as an attribute: the styles use the `type` attribute. - empty (default): standard header. It gets smaller when the user scrolls. - `slim`: a lower header with less space, for apps. - `subtle`: no background and no shadow. It does not change when the user scrolls. | `string`  | `''`                         |


## Slots

| Slot                  | Description                                                                                                             |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `"functions"`         | Function icons (search, profile, cart, mobile menu), for example a `scale-telekom-nav-list` with `variant="functions"`. |
| `"lang-switcher"`     | Language links, for example a `scale-telekom-nav-list` with `variant="lang-switcher"`.                                  |
| `"logo"`              | Replaces the default `scale-logo`.                                                                                      |
| `"main-nav"`          | Main navigation, for example a `scale-telekom-nav-list` with `variant="main-nav"`.                                      |
| `"meta-nav"`          | Meta links, for example a `scale-telekom-nav-list` with `variant="meta-nav"`.                                           |
| `"meta-nav-external"` | Links to external pages, for example a `scale-telekom-nav-list` with `variant="meta-nav-external"`.                     |


## Shadow Parts

| Part                  | Description                                                                                |
| --------------------- | ------------------------------------------------------------------------------------------ |
| `"app-logo"`          | The default `scale-logo` element.                                                          |
| `"app-name-text"`     | The app name text (`a` when `app-name-link` is set, otherwise `span`).                     |
| `"base"`              | The `header` element.                                                                      |
| `"body"`              | The container of the top bar and the bottom bar.                                           |
| `"bottom-app-name"`   | The container of the app name in the bottom bar.                                           |
| `"bottom-bar"`        | The lower row (app name, main navigation and functions).                                   |
| `"bottom-body"`       | The container of the main navigation and the functions.                                    |
| `"container"`         | The container of the logo and the body.                                                    |
| `"fixed-wrapper"`     | The wrapper inside the `header`.                                                           |
| `"lang-switcher"`     | The `nav` element around the `lang-switcher` slot.                                         |
| `"main-nav"`          | The `nav` element around the `main-nav` slot.                                              |
| `"meta-nav"`          | The `nav` element around the `meta-nav` slot.                                              |
| `"meta-nav-external"` | The `nav` element around the `meta-nav-external` slot.                                     |
| `"scrolled"`          | Set on the `header` together with `base` when the page is scrolled past the header height. |
| `"scrolled-back"`     | Set on the `header` together with `base` when the user scrolls back to the top.            |
| `"slim"`              | Set on the `header` together with `base` when `type` is `slim`.                            |
| `"subtle"`            | Set on the `header` together with `base` when `type` is `subtle`.                          |
| `"top-app-name"`      | The container of the app name in the top bar.                                              |
| `"top-bar"`           | The upper row (app name, meta navigation and language switcher).                           |
| `"top-body"`          | The container of the meta navigation and language switcher.                                |


## CSS Custom Properties

| Name                           | Description                                                                                                                |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------- |
| `--background`                 | Background of the header.                                                                                                  |
| `--background-logo`            | Background of the logo area.                                                                                               |
| `--font-size-app-name`         | Font size of the app name.                                                                                                 |
| `--font-weight-app-name`       | Font weight of the app name.                                                                                               |
| `--line-height-app-name`       | Line height of the app name.                                                                                               |
| `--scl-telekom-header-height`  | Read-only. The current height of the header. It changes when the user scrolls. Slotted content can read it. Do not set it. |
| `--shadow`                     | Box shadow of the header.                                                                                                  |
| `--transition-common-scrolled` | Transition of size changes when the user scrolls.                                                                          |


## Dependencies

### Used by

 - [scale-telekom-header-data-back-compat](../telekom-header-data-back-compat)

### Depends on

- [scale-logo](../logo)

### Graph
```mermaid
graph TD;
  scale-telekom-header --> scale-logo
  scale-logo --> scale-logo-svg
  scale-telekom-header-data-back-compat --> scale-telekom-header
  style scale-telekom-header fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
