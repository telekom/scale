# Scale with Angular

Use `@telekom/scale-components` directly. There is no Angular wrapper package.

## Setup

1. `npm install @telekom/scale-components`
2. `src/main.ts`:

   ```ts
   import { defineCustomElements } from '@telekom/scale-components/loader';

   defineCustomElements();
   ```

3. `angular.json`, `build.options.styles`:

   ```json
   "styles": ["node_modules/@telekom/scale-components/dist/scale-components/scale-components.css"]
   ```

4. Add `schemas: [CUSTOM_ELEMENTS_SCHEMA]` (from `@angular/core`) to each standalone component or NgModule whose template uses Scale tags. This includes the routing module if its templates use Scale.

## Bindings and events

```html
<scale-button variant="secondary" [disabled]="isBusy" (click)="save()"
  >Save</scale-button
>
<scale-data-grid [fields]="fields" [rows]="rows"></scale-data-grid>
<scale-slider (scale-input)="setValue($event)"></scale-slider>
```

Objects and arrays: property binding (`[rows]`). The event is a `CustomEvent`: read `$event.detail` or `$event.target.value`.

## Forms

Template-driven:

```html
<scale-text-field
  label="Name"
  [value]="name"
  (scale-change)="name = $any($event.target).value"
></scale-text-field>
```

Reactive Forms (`formControlName`) do not work out of the box. Copy the value accessor directives from `examples/angular-reactive-forms/src/directives` in https://github.com/telekom/scale (`base-value-accessor.ts` and the ones you need), declare them, and import `ReactiveFormsModule`:

| Directive                       | Components                                                                   |
| ------------------------------- | ---------------------------------------------------------------------------- |
| `TextValueAccessorDirective`    | `scale-text-field` (not `type="number"`), `scale-textarea`, `scale-dropdown` |
| `NumberValueAccessorDirective`  | `scale-text-field type="number"`                                             |
| `CheckedValueAccessorDirective` | `scale-checkbox`, `scale-switch`                                             |
| `RadioValueAccessorDirective`   | `scale-radio-button`                                                         |
| `SelectValueAccessorDirective`  | `scale-dropdown-select`                                                      |
| `DateValueAccessorDirective`    | `scale-date-picker`                                                          |

Examples: `examples/angular-boilerplate`, `examples/angular-reactive-forms`, `examples/angular17-reactive-forms`.
