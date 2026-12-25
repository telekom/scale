# scale-telekom-profile-menu



<!-- Auto Generated Below -->


## Overview

The profile (user) menu for the `functions` slot of `scale-telekom-header`.
It renders a user icon with a label. On desktop it opens a dropdown, on mobile a full-screen flyout.
When `logged-in` is not set, the menu shows a login text, a login button, a help link and a register link.
When `logged-in` is set, it shows the user info, the service links, a login settings link and a logout button.
Put it in a `scale-telekom-nav-list` with `variant="functions"`. The component has no shadow DOM.

## Properties

| Property                      | Attribute                        | Description                                                                                                                                                                                                                                                                                         | Type                                 | Default     |
| ----------------------------- | -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ | ----------- |
| `accessibilityLabel`          | `accessibility-label`            | (optional) Text for screen readers in place of `label`. When set, `label` is hidden from screen readers.                                                                                                                                                                                            | `string`                             | `undefined` |
| `appName`                     | `app-name`                       | App name shown in the heading of the mobile flyout.                                                                                                                                                                                                                                                 | `string`                             | `undefined` |
| `closeMenuAccessibilityLabel` | `close-menu-accessibility-label` | Accessible label of the close button of the mobile flyout. Change it to translate the text.                                                                                                                                                                                                         | `string`                             | `undefined` |
| `hideLoginSettings`           | `hide-login-settings`            | Set to `true` to hide the login settings link.                                                                                                                                                                                                                                                      | `boolean`                            | `undefined` |
| `label`                       | `label`                          | Visible text next to the user icon, for example "Login" or the user name.                                                                                                                                                                                                                           | `string`                             | `undefined` |
| `loggedIn`                    | `logged-in`                      | Set to `true` when the user is logged in. The icon gets a check mark and the menu shows the user content.                                                                                                                                                                                           | `boolean`                            | `undefined` |
| `loginHelpLabel`              | `login-help-label`               | Text of the login help link.                                                                                                                                                                                                                                                                        | `string`                             | `undefined` |
| `loginHelpUrl`                | `login-help-url`                 | (optional) URL of the login help link. Default is `https://www.telekom.de`.                                                                                                                                                                                                                         | `string`                             | `undefined` |
| `loginLabel`                  | `login-label`                    | Text of the login button.                                                                                                                                                                                                                                                                           | `string`                             | `undefined` |
| `loginSettingsLabel`          | `login-settings-label`           | (optional) Text of the login settings link. Default is "Login-Settings".                                                                                                                                                                                                                            | `string`                             | `undefined` |
| `loginSettingsUrl`            | `login-settings-url`             | (optional) URL of the login settings link. Default is the Telekom account manager.                                                                                                                                                                                                                  | `string`                             | `undefined` |
| `loginUrl`                    | `login-url`                      | (optional) URL of the login button. Default is `https://www.telekom.de`.                                                                                                                                                                                                                            | `string`                             | `undefined` |
| `logoutHandler`               | `logout-handler`                 | (optional) Function called when the user clicks the logout button. Set it as a property, e.g. `profileMenu.logoutHandler = () => {}`. If it is not a function, the button goes to `logoutUrl`.                                                                                                      | `((event: Event) => void) \| string` | `undefined` |
| `logoutLabel`                 | `logout-label`                   | Text of the logout button. Default is "Logout".                                                                                                                                                                                                                                                     | `string`                             | `undefined` |
| `logoutUrl`                   | `logout-url`                     | (optional) URL of the logout button. Default is the Telekom logout URL.                                                                                                                                                                                                                             | `string`                             | `undefined` |
| `registerHeadline`            | `register-headline`              | Text above the register link, for example "No account yet?".                                                                                                                                                                                                                                        | `string`                             | `undefined` |
| `registerLabel`               | `register-label`                 | Text of the register link.                                                                                                                                                                                                                                                                          | `string`                             | `undefined` |
| `registerUrl`                 | `register-url`                   | (optional) URL of the register link. Default is `https://www.telekom.de`.                                                                                                                                                                                                                           | `string`                             | `undefined` |
| `serviceDescription`          | `service-description`            | Text below `serviceName` in the login content (logged out).                                                                                                                                                                                                                                         | `string`                             | `undefined` |
| `serviceLinks`                | `service-links`                  | Links of the logged-in menu. An array, or the same array as a JSON string. Each entry: `{ name, href?, target?, icon?, iconPosition?, onClick? }`. `icon` is a Scale icon name without the `scale-icon-` prefix (for example `service-settings`). `iconPosition` is `prefix` (default) or `suffix`. | `any`                                | `undefined` |
| `serviceName`                 | `service-name`                   | Heading of the login content (logged out), for example the name of the service.                                                                                                                                                                                                                     | `string`                             | `undefined` |
| `userInfo`                    | `user-info`                      | User info shown at the top of the logged-in menu. An object `{ name, email }`, or the same object as a JSON string.                                                                                                                                                                                 | `any`                                | `undefined` |


## Dependencies

### Depends on

- [scale-button](../../button)
- [scale-link](../../link)
- [scale-icon-user-file-user](../../icons/user-file-user)
- [scale-badge](../../badge)
- [scale-icon-action-checkmark](../../icons/action-checkmark)
- [scale-telekom-nav-item](../telekom-nav-item)
- [scale-menu-flyout](../../menu-flyout)
- [scale-menu-flyout-list](../../menu-flyout-list)
- [app-navigation-user-menu](../app-navigation-user-menu)
- [scale-telekom-nav-flyout](../telekom-nav-flyout)
- [scale-telekom-mobile-flyout-canvas](../telekom-mobile-flyout-canvas)

### Graph
```mermaid
graph TD;
  scale-telekom-profile-menu --> scale-button
  scale-telekom-profile-menu --> scale-link
  scale-telekom-profile-menu --> scale-icon-user-file-user
  scale-telekom-profile-menu --> scale-badge
  scale-telekom-profile-menu --> scale-icon-action-checkmark
  scale-telekom-profile-menu --> scale-telekom-nav-item
  scale-telekom-profile-menu --> scale-menu-flyout
  scale-telekom-profile-menu --> scale-menu-flyout-list
  scale-telekom-profile-menu --> app-navigation-user-menu
  scale-telekom-profile-menu --> scale-telekom-nav-flyout
  scale-telekom-profile-menu --> scale-telekom-mobile-flyout-canvas
  app-navigation-user-menu --> scale-button
  app-navigation-user-menu --> scale-icon
  scale-telekom-mobile-flyout-canvas --> scale-icon-action-close
  style scale-telekom-profile-menu fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
