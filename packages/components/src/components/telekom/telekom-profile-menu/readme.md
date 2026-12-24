# scale-telekom-profile-menu



<!-- Auto Generated Below -->


## Properties

| Property                      | Attribute                        | Description                                                                                                                                                                         | Type                                 | Default     |
| ----------------------------- | -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ | ----------- |
| `accessibilityLabel`          | `accessibility-label`            |                                                                                                                                                                                     | `string`                             | `undefined` |
| `appName`                     | `app-name`                       |                                                                                                                                                                                     | `string`                             | `undefined` |
| `closeMenuAccessibilityLabel` | `close-menu-accessibility-label` |                                                                                                                                                                                     | `string`                             | `undefined` |
| `hideLoginSettings`           | `hide-login-settings`            |                                                                                                                                                                                     | `boolean`                            | `undefined` |
| `label`                       | `label`                          |                                                                                                                                                                                     | `string`                             | `undefined` |
| `loggedIn`                    | `logged-in`                      |                                                                                                                                                                                     | `boolean`                            | `undefined` |
| `loginHelpLabel`              | `login-help-label`               |                                                                                                                                                                                     | `string`                             | `undefined` |
| `loginHelpUrl`                | `login-help-url`                 |                                                                                                                                                                                     | `string`                             | `undefined` |
| `loginLabel`                  | `login-label`                    |                                                                                                                                                                                     | `string`                             | `undefined` |
| `loginSettingsLabel`          | `login-settings-label`           |                                                                                                                                                                                     | `string`                             | `undefined` |
| `loginSettingsUrl`            | `login-settings-url`             |                                                                                                                                                                                     | `string`                             | `undefined` |
| `loginUrl`                    | `login-url`                      |                                                                                                                                                                                     | `string`                             | `undefined` |
| `logoutHandler`               | `logout-handler`                 | Function called when the user clicks the logout button. Set it as a property, e.g. `profileMenu.logoutHandler = () => {}`. If it is not a function, the button goes to `logoutUrl`. | `((event: Event) => void) \| string` | `undefined` |
| `logoutLabel`                 | `logout-label`                   |                                                                                                                                                                                     | `string`                             | `undefined` |
| `logoutUrl`                   | `logout-url`                     |                                                                                                                                                                                     | `string`                             | `undefined` |
| `registerHeadline`            | `register-headline`              |                                                                                                                                                                                     | `string`                             | `undefined` |
| `registerLabel`               | `register-label`                 |                                                                                                                                                                                     | `string`                             | `undefined` |
| `registerUrl`                 | `register-url`                   |                                                                                                                                                                                     | `string`                             | `undefined` |
| `serviceDescription`          | `service-description`            |                                                                                                                                                                                     | `string`                             | `undefined` |
| `serviceLinks`                | `service-links`                  |                                                                                                                                                                                     | `any`                                | `undefined` |
| `serviceName`                 | `service-name`                   |                                                                                                                                                                                     | `string`                             | `undefined` |
| `userInfo`                    | `user-info`                      |                                                                                                                                                                                     | `any`                                | `undefined` |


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
