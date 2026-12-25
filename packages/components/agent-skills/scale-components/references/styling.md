# Styling

## Your own CSS

Use the design tokens (`--telekom-*`) from `scale-components.css` for colors, spacing and fonts. The full list is in [tokens](tokens.md). Token colors change with light and dark mode. Hard-coded colors do not.

```css
.panel {
  background: var(--telekom-color-background-surface);
  color: var(--telekom-color-text-and-icon-standard);
  padding: var(--telekom-spacing-composition-space-06);
}
```

## Changing a Scale component

Use the first method that works:

1. A property of the component (`variant`, `size`, ...).
2. A CSS custom property from the component page. Set it on the tag, a class or inline:

   ```css
   scale-button.squared {
     --radius: 0;
   }
   ```

3. A CSS part from the component page. `::part()` selects one element. You can not select its children or siblings.

   ```css
   scale-button::part(base) {
     border-radius: 0;
   }
   ```

4. A theme: put token and custom property overrides under one class, and set that class on `body`.

Do not change the Telekom brand colors unless the user asks for a custom theme.

## Light and dark mode

- By default, the mode follows the system setting (`prefers-color-scheme`).
- `data-mode="light"` or `data-mode="dark"` on `body` (or on one part of the page) overrides it.
- Scale recommends light mode as the default. Let users change the mode, for example with a switch in the settings.

```js
document.body.dataset.mode = 'dark';
```
