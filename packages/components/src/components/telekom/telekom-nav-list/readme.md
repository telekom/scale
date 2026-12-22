# scale-telekom-nav-list



<!-- Auto Generated Below -->


## Properties

| Property    | Attribute   | Description                                                                                                                                                                                                                                 | Type                                                                                | Default      |
| ----------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ------------ |
| `alignment` | `alignment` |                                                                                                                                                                                                                                             | `"center" \| "left" \| "right"`                                                     | `'left'`     |
| `role`      | `role`      | ARIA role of the list. Defaults to `list` for `variant="main-nav"`, so its links keep their native link role, and to `menu` for the other variants. The default is set on the first render, so changing `variant` later does not change it. | `string`                                                                            | `undefined`  |
| `variant`   | `variant`   |                                                                                                                                                                                                                                             | `"functions" \| "lang-switcher" \| "main-nav" \| "meta-nav" \| "meta-nav-external"` | `'main-nav'` |


## Slots

| Slot | Description      |
| ---- | ---------------- |
|      | The default slot |


## Dependencies

### Used by

 - [scale-telekom-header-data-back-compat](../telekom-header-data-back-compat)

### Graph
```mermaid
graph TD;
  scale-telekom-header-data-back-compat --> scale-telekom-nav-list
  style scale-telekom-nav-list fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
