# scale-telekom-nav-item



<!-- Auto Generated Below -->


## Properties

| Property        | Attribute         | Description                                                                                                                                      | Type                                                                                | Default      |
| --------------- | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------- | ------------ |
| `active`        | `active`          |                                                                                                                                                  | `boolean`                                                                           | `false`      |
| `hideOnDesktop` | `hide-on-desktop` |                                                                                                                                                  | `boolean`                                                                           | `false`      |
| `hideOnMobile`  | `hide-on-mobile`  |                                                                                                                                                  | `boolean`                                                                           | `false`      |
| `role`          | `role`            | ARIA role of the item. Defaults to `listitem` inside a list with `role="list"`, and to `none` otherwise. The default is set on the first render. | `string`                                                                            | `undefined`  |
| `variant`       | `variant`         |                                                                                                                                                  | `"functions" \| "lang-switcher" \| "main-nav" \| "meta-nav" \| "meta-nav-external"` | `'main-nav'` |


## Slots

| Slot | Description      |
| ---- | ---------------- |
|      | The default slot |


## Dependencies

### Used by

 - [scale-telekom-header-data-back-compat](../telekom-header-data-back-compat)
 - [scale-telekom-profile-menu](../telekom-profile-menu)

### Graph
```mermaid
graph TD;
  scale-telekom-header-data-back-compat --> scale-telekom-nav-item
  scale-telekom-profile-menu --> scale-telekom-nav-item
  style scale-telekom-nav-item fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
