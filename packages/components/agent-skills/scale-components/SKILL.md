---
name: scale-components
description: Build and design UI with Telekom Scale web components (scale-* tags, @telekom/scale-components) in Angular, React, Vue or plain HTML. Use when you add, change or review code that uses scale-* tags, when you design a page, form, dialog or layout with Scale, or when the user asks for a Telekom-styled UI element (button, form field, dropdown, modal, notification, table, header, footer). Gives the component choice, the exact API of each tag, design rules, page patterns, framework setup and styling rules.
---

# Scale components

Scale is the Telekom design system: web components with the `scale-` prefix. The same tags work in Angular, React, Vue and plain HTML.

## Rules

1. Use a Scale component when one exists for the job. Do not build your own button, field, dropdown, modal or table.
2. Use only the properties, events, methods and slots on the component page. Do not guess an API.
3. Do not add deprecated or work-in-progress tags (marked in the index below). Replace deprecated tags when you change that code.
4. Load `scale-components.css` one time for the app. It contains the fonts and the design tokens.
5. Register the components one time at app start, before the first render.
6. Listen to the kebab-case events with the `scale-` prefix: `scale-change`. Do not use camelCase names (`scaleChange`) on the tag.
7. Give objects and arrays as JS properties. As attributes, they become the string `[object Object]`.
8. Give each form control a `label`. An icon-only `scale-button` needs `icon-only` and `inner-aria-label`. A `scale-icon-*` gets `decorative` when text or an `inner-aria-label` next to it names it. An icon that is the only thing that gives the meaning gets `accessibility-title`.
9. Change the look only with component properties, CSS custom properties and `::part()`. Most components use shadow DOM, so outside CSS does not reach into them. Read [styling](references/styling.md) before you write CSS for Scale.

## Design rules

1. One `primary` `scale-button` for each view, for the main action. Use `secondary` for the other actions. In a modal, the main action is the last button (right). In a form, the main action is the first button (left).
2. Show a field error with `invalid` and the error text in `helper-text`. The text tells the user what to do, for example "Enter your email address".
3. An app page uses `scale-telekom-app-shell` with `scale-telekom-header` (set `app-name`) and `scale-telekom-footer`. Use `scale-grid` for columns and `--telekom-spacing-*` tokens for space.
4. Use `scale-link` to go to another page or section. Use `scale-button` for an action. A `scale-button` with `href` is only for a very important page, for example a landing page.

## Choose the component

| Task                                       | Use                                      | Not                           |
| ------------------------------------------ | ---------------------------------------- | ----------------------------- |
| Select one of a few options                | `scale-radio-button-group`               | dropdown                      |
| Select one of many options                 | `scale-dropdown-select`                  | `scale-dropdown` (deprecated) |
| Select or type, filter while typing        | `scale-combobox`                         |                               |
| On/off with an immediate effect            | `scale-switch`                           | `scale-checkbox`              |
| On/off that applies on submit, select many | `scale-checkbox`, `scale-checkbox-group` | `scale-switch`                |
| Switch the view or sort (max. 5 options)   | `scale-segmented-button`                 | tabs                          |
| Switch between separate content            | `scale-tab-nav`                          | `scale-segmented-button`      |
| Filter chips that the user selects         | `scale-chip`                             | `scale-tag`                   |
| Show a category or status (not clickable)  | `scale-tag`                              | `scale-chip`                  |
| Status message (inline, banner, toast)     | `scale-notification` with `type`         | `scale-alert`, `scale-toast`  |
| Confirm a critical decision                | `scale-modal`                            | `scale-notification`          |
| Static table                               | `scale-table` around a native `table`    | `scale-data-grid`             |
| Sort, edit or select rows                  | `scale-data-grid`                        | `scale-table`                 |

Read the "When to use" and "When not to use" sections of the component page before you decide.

## Procedure

1. Find the framework in `package.json`. Read only its file: [html](references/frameworks/html.md), [angular](references/frameworks/angular.md), [react](references/frameworks/react.md), [vue](references/frameworks/vue.md).
2. Select the tags with the table above and the index below. For a full form, dialog, feedback flow or page frame, start from [patterns](references/patterns.md).
3. Read `references/components/<tag>.md` for each tag that you use, and only for those tags. The page has the full API, and "When to use" and "When not to use" if the design guideline has them.
4. Load more only when the task needs it. The component page links to its full design guideline and its CSS custom properties. Tokens are in [tokens](references/tokens.md). Icons are in [icons](references/icons.md).
5. Before you finish, check your code:
   - [ ] Each attribute, property, event and slot is on the component page.
   - [ ] No deprecated or work-in-progress tag.
   - [ ] Each form control has a `label`. Each icon is `decorative` or has an accessible name.
   - [ ] Max. one `primary` button in the view.
   - [ ] Colors and space come from `--telekom-*` tokens, not hard-coded values.

Scale components meet WCAG 2.1 AA when you use them as documented. Your page as a whole still needs its own accessibility check.

## Component index

<!-- GENERATED:COMPONENT_INDEX -->
