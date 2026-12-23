import{j as e,c as o}from"./index-BAfdqJo3.js";import{useMDXComponents as a}from"./react-DE_6CdnB.js";import{L as r}from"./Localized-CCRkG25P.js";import"./iframe-62U5nIRB.js";import"./index-8_2S3kac.js";import"./globals-DM3_8k7A.js";const i=`# Scale and Angular

Angular fully supports web components.

You can find an example boilerplate app in the "examples" folder in the [GitHub repo](https://github.com/telekom/scale/tree/main/examples/angular-boilerplate).

## Setup

First, install the package:

\`\`\`bash
npm install @telekom/scale-components@next
\`\`\`

Then load the component library in \`main.ts\`:

\`\`\`ts
// src/main.ts
import { defineCustomElements } from '@telekom/scale-components/loader';

// ...

defineCustomElements();
\`\`\`

After that, load the CSS in the \`angular.json\` config file:

\`\`\`json
// angular.json
{
  "build": {
    "styles": [
      "node_modules/@telekom/scale-components/dist/scale-components/scale-components.css"
    ]
  }
}
\`\`\`

In order for Angular to handle non-Angular element names, include the [\`CUSTOM_ELEMENTS_SCHEMA\`](https://angular.io/api/core/CUSTOM_ELEMENTS_SCHEMA) in \`src/app/app.module.ts\`:

\`\`\`ts
// src/app/app.module.ts
import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

@NgModule({
  // ...
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class AppModule {}
\`\`\`

If you use routing, also include it in \`src/app/app-routing.module.ts\`:

\`\`\`ts
// src/app/app-routing.module.ts
import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

@NgModule({
  // ..
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class AppRoutingModule {}
\`\`\`

You should now be able to use Scale components in your templates:

\`\`\`html
<div>
  <scale-button>Click!</scale-button>
</div>
\`\`\`

## Events in Angular

In order to prevent collisions with standard events and for better compatibility with other libraries and frameworks, the custom events emitted by some Scale components are prefixed with \`scale\`. Event names are kebab-cased (e.g. scale-change). Note, that before v3 events were camelCased (e.g. \`scaleChange\`), these are now deprecated, and are not available in latest version of Scale also for newest components only kebab-case events apply. You can find the documentation to custom events on the respective component pages in the "docs" section.

You can bind to \`scale\`-prefixed events with the regular Angular syntax:

\`\`\`html
<scale-slider (scale-input)="setValue($event)"></scale-slider>
\`\`\`

## Reactive Forms

If you're working with Reactive Forms, you will notice that the form controls in Scale —text field, checkbox, etc.— do not work out of the box. Only native form control elements like \`input\` and \`textarea\` do.

Writing custom Control Value Accessors can be hard, so we provide a series of working examples to get you started.

To try it out, please manually add the directives found in the [example project](https://github.com/telekom/scale/tree/main/examples/angular-reactive-forms/src/directives) to your project and load it in \`app.module.ts\`:

\`\`\`ts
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
    // don't forget to import the \`ReactiveFormsModule\`
    ReactiveFormsModule,
  ],
})
export class AppModule {}
\`\`\`

## Native Web Components

2026-10-06: The long-deprecated Angular proxy packages have been removed from this repository and its release pipeline. Use \`@telekom/scale-components\` directly, or \`@telekom/scale-components-neutral\` for the neutral theme. Angular supports custom elements natively. Reactive forms still need the value accessors described above.
`,l=`# Scale und Angular

Angular unterstützt problemlos Web Components.

Ein Beispiel für eine Boilerplate-App findest du im [GitHub Repository](https://github.com/telekom/scale/tree/main/examples/angular-boilerplate).

## Setup

Installiere zuerst das Package:

\`\`\`bash
npm install @telekom/scale-components@next
\`\`\`

Lade danach die Komponenten-Bibliothek in \`main.ts\`:

\`\`\`ts
// src/main.ts
import { defineCustomElements } from '@telekom/scale-components/loader';

// ...

defineCustomElements();
\`\`\`

Lade anschließend das CSS in die Konfigurationsdatei \`angular.json\`:

\`\`\`json
// angular.json
{
  "build": {
    "styles": [
      "node_modules/@telekom/scale-components/dist/scale-components/scale-components.css"
    ]
  }
}
\`\`\`

Um Angular den Umgang mit Non-Angular-Elementnamen zu ermöglichen, füge das \`CUSTOM_ELEMENTS_SCHEMA\` in \`src/app/app.module.ts\` ein:

\`\`\`ts
// src/app/app.module.ts
import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

@NgModule({
  // ...
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class AppModule {}
\`\`\`

Wenn du Routing verwendest, füge es auch in \`src/app/app-routing.module.ts\` ein:

\`\`\`ts
// src/app/app-routing.module.ts
import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

@NgModule({
  // ..
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class AppRoutingModule {}
\`\`\`

Nun solltest du in der Lage sein, Scale-Komponenten in deinen Templates zu verwenden:

\`\`\`html
<div>
  <scale-button>Click!</scale-button>
</div>
\`\`\`

## Events in Angular

Um Konflikte mit Standard-Events zu vermeiden und für bessere Kompatibilität mit anderen Libraries und Frameworks, sind Custom Events mit dem Prefix \`scale\` gekennzeichnet. Event-Namen werden in kebab-case-Syntax geschrieben (z.B. \`scale-change\`). Beachte, dass die Events vor v3 im сamelCase geschrieben wurden (z.B. \`scaleChange\`). Diese sind mittlerweile veraltet und auch in der neuesten Version von Scale nicht mehr verfügbar. Für die neuesten Komponenten gelten nur noch Events im kebab-case. Die Dokumentation zu Custom Events findest du auf den entsprechenden Komponentenseiten im Abschnitt "Docs".

An Events mit dem Prefix \`scale\` kannst du reguläre Angular-Syntax anbinden:

\`\`\`html
<scale-slider (scale-input)="setValue($event)"></scale-slider>
\`\`\`

## Reactive Forms

Wenn du mit Reactive Forms arbeitest, wirst du feststellen, dass die Formularelemente in Scale —Textfield, Checkbox, etc.— nicht direkt funktionieren. Nur native Formularsteuerelemente wie \`input\` und \`textarea\` funktionieren.

Das Schreiben von benutzerdefinierten Control Value Accessors kann Schwierigkeiten mit sich bringen. Um den Einstieg zu erleichtern, stellen wir daher eine Reihe von Arbeitsbeispielen zur Verfügung.

Um es auszuprobieren, füge bitte die Directives aus [dem Beispielprojekt](https://github.com/telekom/scale/tree/main/examples/angular-reactive-forms/src/directives) manuell in dein Projekt ein und lade sie in \`app.module.ts\`:

\`\`\`ts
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
    // don't forget to import the \`ReactiveFormsModule\`
    ReactiveFormsModule,
  ],
})
export class AppModule {}
\`\`\`

## Native Web Components

2026-10-06: Die seit Langem veralteten Angular-Proxy-Pakete wurden aus diesem Repository und der Release-Pipeline entfernt. Nutze \`@telekom/scale-components\` direkt oder \`@telekom/scale-components-neutral\` für das neutrale Theme. Angular unterstützt Custom Elements nativ. Reactive Forms benötigen weiterhin die oben beschriebenen Value Accessors.
`;function s(n){return e.jsxs(e.Fragment,{children:[e.jsx(o,{title:"Setup & Info/Scale and Angular"}),`
`,e.jsx(r,{en:i,de:l})]})}function g(n={}){const{wrapper:t}={...a(),...n.components};return t?e.jsx(t,{...n,children:e.jsx(s,{...n})}):s()}export{g as default};
