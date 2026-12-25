---
name: scale-components
description: Build UI with Telekom Scale web components (scale-* tags, @telekom/scale-components) in Angular, React, Vue or plain HTML. Use when you add, change or review code that uses scale-* tags, or when the user asks for a Telekom-styled UI element (button, form field, dropdown, modal, notification, table, header, footer). Gives the component choice, the exact API of each tag, framework setup and styling rules.
---

# Scale components

Scale is the Telekom design system: web components with the `scale-` prefix. The same tags work in Angular, React, Vue and plain HTML.

## Rules

1. Use a Scale component when one exists for the job. Do not build your own button, field, dropdown, modal or table.
2. Use only the properties, events, methods and slots on the component page. Do not guess an API.
3. Do not add deprecated tags (list below). Replace them when you change that code.
4. Load `scale-components.css` one time for the app. It contains the fonts and the design tokens.
5. Register the components one time at app start, before the first render.
6. Events are kebab-case with the `scale-` prefix: `scale-change`. camelCase events (`scaleChange`) are removed.
7. Give objects and arrays as JS properties. As attributes, they become the string `[object Object]`.
8. Give each form control a `label`. An icon-only `scale-button` needs `icon-only` and `inner-aria-label`. A `scale-icon-*` gets `decorative` when text or an `inner-aria-label` next to it names it. An icon that is the only thing that gives the meaning gets `accessibility-title`.
9. Change the look only with component properties, CSS custom properties and `::part()`. Most components use shadow DOM, so outside CSS does not reach into them. Read [styling](references/styling.md) before you write CSS for Scale.

## Procedure

1. Find the framework in `package.json`. Read only its file: [html](references/frameworks/html.md), [angular](references/frameworks/angular.md), [react](references/frameworks/react.md), [vue](references/frameworks/vue.md).
2. Select the tags from the index below.
3. Read `references/components/<tag>.md` for each tag that you use, and only for those tags. The page has the full API, and "When to use" and "When not to use" if the design guideline has them.
4. Load more only when the task needs it. The component page links to its full design guideline and its CSS custom properties. Tokens are in [tokens](references/tokens.md). Icons are in [icons](references/icons.md).

Scale components meet WCAG 2.1 AA when you use them as documented. Your page as a whole still needs its own accessibility check.

## Component index

<!-- GENERATED:COMPONENT_INDEX -->
