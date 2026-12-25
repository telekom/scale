# Scale und Angular

Angular unterstützt problemlos Web Components.

Ein Beispiel für eine Boilerplate-App findest du im [GitHub Repository](https://github.com/telekom/scale/tree/main/examples/angular-boilerplate).

## Setup

Installiere zuerst das Package:

```bash
npm install @telekom/scale-components@latest
```

Lade danach die Komponenten-Bibliothek in `main.ts`:

```ts
// src/main.ts
import { defineCustomElements } from '@telekom/scale-components/loader';

// ...

defineCustomElements();
```

Lade anschließend das CSS in die Konfigurationsdatei `angular.json`:

```json
// angular.json
{
  "build": {
    "styles": [
      "node_modules/@telekom/scale-components/dist/scale-components/scale-components.css"
    ]
  }
}
```

Um Angular den Umgang mit Non-Angular-Elementnamen zu ermöglichen, füge das `CUSTOM_ELEMENTS_SCHEMA` in `src/app/app.module.ts` ein:

```ts
// src/app/app.module.ts
import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

@NgModule({
  // ...
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class AppModule {}
```

Wenn du Routing verwendest, füge es auch in `src/app/app-routing.module.ts` ein:

```ts
// src/app/app-routing.module.ts
import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

@NgModule({
  // ..
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class AppRoutingModule {}
```

Nun solltest du in der Lage sein, Scale-Komponenten in deinen Templates zu verwenden:

```html
<div>
  <scale-button>Click!</scale-button>
</div>
```

## Events in Angular

Um Konflikte mit Standard-Events zu vermeiden und für bessere Kompatibilität mit anderen Libraries und Frameworks, sind Custom Events mit dem Prefix `scale` gekennzeichnet. Event-Namen werden in kebab-case-Syntax geschrieben (z.B. `scale-change`). Beachte, dass die Events vor v3 im сamelCase geschrieben wurden (z.B. `scaleChange`). Diese sind mittlerweile veraltet und auch in der neuesten Version von Scale nicht mehr verfügbar. Für die neuesten Komponenten gelten nur noch Events im kebab-case. Die Dokumentation zu Custom Events findest du auf den entsprechenden Komponentenseiten im Abschnitt "Docs".

An Events mit dem Prefix `scale` kannst du reguläre Angular-Syntax anbinden:

```html
<scale-slider (scale-input)="setValue($event)"></scale-slider>
```

## Reactive Forms

Wenn du mit Reactive Forms arbeitest, wirst du feststellen, dass die Formularelemente in Scale —Textfield, Checkbox, etc.— nicht direkt funktionieren. Nur native Formularsteuerelemente wie `input` und `textarea` funktionieren.

Das Schreiben von benutzerdefinierten Control Value Accessors kann Schwierigkeiten mit sich bringen. Um den Einstieg zu erleichtern, stellen wir daher eine Reihe von Arbeitsbeispielen zur Verfügung.

Um es auszuprobieren, füge bitte die Directives aus [dem Beispielprojekt](https://github.com/telekom/scale/tree/main/examples/angular-reactive-forms/src/directives) manuell in dein Projekt ein und lade sie in `app.module.ts`:

```ts
// src/app/app.module.ts
import { ReactiveFormsModule } from '@angular/forms';

import { TextValueAccessorDirective } from 'src/directives/text-value-accessor';
import { CheckedValueAccessorDirective } from 'src/directives/checked-value-accessor';
import { NumberValueAccessorDirective } from 'src/directives/number-value-accessor';

@NgModule({
  declarations: [
    // ...
    TextValueAccessorDirective,
    CheckedValueAccessorDirective,
    NumberValueAccessorDirective,
  ],
  imports: [
    // don't forget to import the `ReactiveFormsModule`
    ReactiveFormsModule,
  ],
})
export class AppModule {}
```

## Native Web Components

2026-10-06: Die seit Langem veralteten Angular-Proxy-Pakete wurden aus diesem Repository und der Release-Pipeline entfernt. Nutze `@telekom/scale-components` direkt oder `@telekom/scale-components-neutral` für das neutrale Theme. Angular unterstützt Custom Elements nativ. Reactive Forms benötigen weiterhin die oben beschriebenen Value Accessors.
