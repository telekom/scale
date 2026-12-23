import{j as e,c as a,C as i,e as l}from"./index-BAfdqJo3.js";import{useMDXComponents as s}from"./react-DE_6CdnB.js";import{S as d,a as o,W as c,I as u,D as h,N as p,C as b}from"./Combobox.stories-3RHMHdOM.js";import{C as m,E as g}from"./ComponentPage-Dc830ch5.js";import{U as x}from"./Localized-CCRkG25P.js";import"./iframe-62U5nIRB.js";import"./index-8_2S3kac.js";import"./vue-Bqnjz1mc.js";import"./vue.esm-bundler-CJuSetBl.js";import"./index-B-lxVbXh.js";import"./v4-CtRu48qb.js";import"./index-Cjtek40T.js";import"./globals-DM3_8k7A.js";const f=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Combobox</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

The combobox component combines the functionality of a text input field with a dropdown list, allowing users to either select a value from predefined options or enter a custom value.

## General

A combobox is a flexible input control that helps users find and select values efficiently. It displays a list of options that can be filtered by typing, reducing the number of options shown and helping users quickly locate their desired choice.

### When to use

Use a combobox when:

- You have a predefined set of options (5-20+ items)
- Users need to select from a list but may also want to enter custom values
- Screen space is limited and you want to avoid showing all options at once
- Users benefit from filtering options by typing to find their selection quickly

### When not to use

Don't use a combobox when:

- You have only 2-3 options (use radio buttons or a simple select instead)
- Custom values are not permitted and the list is very small
- Users need to see all options at once without scrolling (consider a button group or checkbox group)

## Variants

### Standard

The basic combobox with label and placeholder text. Users can select from the dropdown or type custom values.

### With Helper Text

Add helper text below the input to provide additional guidance or context about what value to enter.

### Invalid State

Display an error state when validation fails, with appropriate styling and helper text to guide the user.

### Required State

Add a required attribute to the input to indicate that the field must be filled out before form submission.

### Disabled Option

A disabled combobox is non-interactive. Use this when an option is not available due to permissions or dependencies.

### No Custom Values

Restrict the combobox to only allow selection from predefined options, preventing custom value entry.

## Features

- **Selection from predefined options**: Users can click or keyboard navigate through available options
- **Custom value support**: By default, users can type custom values not in the predefined list (configurable)
- **Keyboard navigation**: Full keyboard support with arrow keys, Enter, and Escape
- **Floating dropdown**: The options dropdown automatically positions itself to stay within the viewport using Floating UI
- **Helper text**: Optional text to guide users on how to use the combobox
- **Validation states**: Support for invalid/error states with visual feedback
- **Disabled state**: Full support for disabled inputs
- **Filtering**: Options are filtered in real-time as the user types
- **Accessible**: ARIA attributes and semantic HTML for screen reader support

## Keyboard Interactions

- **Arrow Up/Down**: Navigate through options when dropdown is open; open dropdown when closed
- **Enter**: Select the highlighted option
- **Escape**: Close dropdown without selecting
- **Tab**: Close dropdown and move focus to the next element
- **Backspace**: Delete characters from input

## Elements

### Label

The label communicates what value the combobox is for. It should be clear and concise.

### Input Field

The text input where users can type to filter options or enter custom values. It displays the currently selected value.

### Helper Text

Optional descriptive text below the input that provides context or validation messages.

### Dropdown List

The list of available options that appears below the input when focused. Options are filtered based on the user's input.

### Option Item

Individual selectable item in the dropdown list. Highlights when hovered or navigated with keyboard.

## Best Practices

### Clear Labels

Provide descriptive labels that clearly indicate what the user should select or enter.

### Helpful Placeholder Text

Use placeholder text to guide users on the expected input format or examples of valid values.

### Appropriate Option Lists

Keep option lists manageable (5-20 items). If you have many options, consider filtering or categorizing them.

### Error Messages

When validation fails, provide clear, actionable error messages in the helper text.

### Disabled Combobox

Only use the disabled state when an option is truly unavailable. Provide context about why it's disabled.

## Accessibility

The combobox component implements full ARIA support:

- Proper \`role="combobox"\` and \`role="listbox"\` attributes
- \`aria-expanded\` indicates dropdown state
- \`aria-selected\` indicates highlighted options
- \`aria-controls\` links the input to the listbox
- Screen reader announcements for option navigation and selection

## Related Components

[Text Field](?path=/docs/components-text-field--docs)
[Dropdown Select](?path=/docs/components-dropdown-select--docs)
[Menu Flyout](?path=/docs/components-flyout-menu--docs)
`,w=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Combobox</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

Die Combobox-Komponente kombiniert die Funktionalität eines Texteingabefeldes mit einer Dropdown-Liste und ermöglicht es Benutzern, entweder einen Wert aus vordefinierten Optionen auszuwählen oder einen benutzerdefinierten Wert einzugeben.

## Allgemein

Eine Combobox ist ein flexibles Eingabesteuerelement, das Benutzern hilft, Werte effizient zu finden und auszuwählen. Sie zeigt eine Liste von Optionen an, die durch Eingabe gefiltert werden können, wodurch die Anzahl der angezeigten Optionen reduziert wird und Benutzer ihre gewünschte Auswahl schnell finden können.

### Wann zu verwenden

Verwenden Sie eine Combobox wenn:

- Sie einen vordefinierten Satz von Optionen haben (5-20+ Elemente)
- Benutzer aus einer Liste auswählen müssen, möglicherweise aber auch benutzerdefinierte Werte eingeben möchten
- Der Bildschirmplatz begrenzt ist und Sie nicht alle Optionen auf einmal anzeigen möchten
- Benutzer davon profitieren, Optionen durch Eingabe zu filtern, um ihre Auswahl schnell zu finden

### Wann nicht zu verwenden

Verwenden Sie keine Combobox wenn:

- Sie nur 2-3 Optionen haben (verwenden Sie stattdessen Optionsschaltflächen oder ein einfaches Select-Element)
- Benutzerdefinierte Werte nicht zulässig sind und die Liste sehr klein ist
- Benutzer alle Optionen auf einmal sehen müssen, ohne zu scrollen (ziehen Sie eine Schaltflächengruppe oder Kontrollkästchen-Gruppe in Betracht)

## Varianten

### Standard

Die grundlegende Combobox mit Etikett und Platzhaltertext. Benutzer können aus der Dropdown-Liste auswählen oder benutzerdefinierte Werte eingeben.

### Mit Hilfetext

Fügen Sie Hilfetext unterhalb der Eingabe hinzu, um zusätzliche Anleitungen oder Kontext zum einzugebenden Wert zu geben.

### Ungültiger Status

Zeigen Sie einen Fehlerstatus an, wenn die Validierung fehlschlägt, mit angemessenem Styling und Hilfetext, um den Benutzer zu leiten.

### Erforderlicher Status

Fügen Sie ein erforderliches Attribut zum Eingabefeld hinzu, um anzugeben, dass das Feld vor der Formularübermittlung ausgefüllt werden muss.

### Deaktivierte Option

Eine deaktivierte Combobox ist nicht interaktiv. Verwenden Sie dies, wenn eine Option aufgrund von Berechtigungen oder Abhängigkeiten nicht verfügbar ist.

### Keine benutzerdefinierten Werte

Beschränken Sie die Combobox auf die Auswahl aus vordefinierten Optionen und verhindern Sie die Eingabe benutzerdefinierter Werte.

## Funktionen

- **Auswahl aus vordefinierten Optionen**: Benutzer können anklicken oder mit der Tastatur durch verfügbare Optionen navigieren
- **Unterstützung für benutzerdefinierte Werte**: Standardmäßig können Benutzer benutzerdefinierte Werte eingeben, die nicht in der vordefinierten Liste enthalten sind (konfigurierbar)
- **Tastaturnavigation**: Vollständige Tastaturunterstützung mit Pfeiltasten, Eingabe und Escape
- **Schwebende Dropdown**: Die Optionen-Dropdown wird automatisch so positioniert, dass sie innerhalb des Viewports bleibt (mit Floating UI)
- **Hilfetext**: Optionaler Text zur Anleitung von Benutzern
- **Validierungsstatus**: Unterstützung für ungültige/Fehlerzustände mit visueller Rückmeldung
- **Deaktivierter Status**: Vollständige Unterstützung für deaktivierte Eingaben
- **Filterung**: Optionen werden in Echtzeit gefiltert, während der Benutzer eingibt
- **Zugänglich**: ARIA-Attribute und semantisches HTML für Unterstützung von Bildschirmlesegeräten

## Tastaturinteraktionen

- **Pfeil Oben/Unten**: Durch Optionen navigieren, wenn die Dropdown offen ist; Dropdown öffnen, wenn geschlossen
- **Eingabe**: Die hervorgehobene Option auswählen
- **Escape**: Dropdown schließen, ohne auszuwählen
- **Tab**: Dropdown schließen und den Fokus zum nächsten Element verschieben
- **Rücktaste**: Zeichen aus der Eingabe löschen

## Elemente

### Label

Das Label teilt mit, für welchen Wert die Combobox bestimmt ist. Es sollte klar und prägnant sein.

### Eingabefeld

Das Texteingabefeld, in das Benutzer eingeben können, um Optionen zu filtern oder benutzerdefinierte Werte einzugeben. Es zeigt den aktuell ausgewählten Wert an.

### Hilfetext

Optionaler beschreibender Text unterhalb der Eingabe, der Kontext oder Validierungsmeldungen bereitstellt.

### Dropdown-Liste

Die Liste der verfügbaren Optionen, die unterhalb der Eingabe angezeigt wird, wenn diese fokussiert ist. Optionen werden basierend auf der Eingabe des Benutzers gefiltert.

### Optionelement

Individuell wählbares Element in der Dropdown-Liste. Wird hervorgehoben, wenn mit der Maus angefahren oder mit der Tastatur navigiert wird.

## Best Practices

### Klare Etiketten

Geben Sie aussagekräftige Etiketten an, die klar angeben, was der Benutzer auswählen oder eingeben sollte.

### Hilfreicher Platzhaltertext

Verwenden Sie Platzhaltertext, um Benutzer zum erwarteten Eingabeformat oder zu Beispielen gültiger Werte zu führen.

### Angemessene Optionslisten

Halten Sie Optionslisten überschaubar (5-20 Elemente). Wenn Sie viele Optionen haben, ziehen Sie das Filtern oder Kategorisieren in Betracht.

### Fehlermeldungen

Bei Validierungsfehlern geben Sie klare, umsetzbare Fehlermeldungen im Hilfetext an.

### Deaktivierte Combobox

Verwenden Sie den deaktivierten Status nur, wenn eine Option wirklich nicht verfügbar ist. Geben Sie Kontext darüber an, warum sie deaktiviert ist.

## Barrierefreiheit

Die Combobox-Komponente implementiert vollständige ARIA-Unterstützung:

- Ordnungsgemäße \`role="combobox"\` und \`role="listbox"\` Attribute
- \`aria-expanded\` gibt den Dropdown-Status an
- \`aria-selected\` zeigt hervorgehobene Optionen an
- \`aria-controls\` verlinkt die Eingabe mit der Listbox
- Ankündigungen von Bildschirmlesegeräten für Optionsnavigation und -auswahl

## Zugehörige Komponenten

[Textfeld](?path=/docs/components-text-field--docs)
[Dropdown-Auswahl](?path=/docs/components-dropdown-select--docs)
[Menü-Flyout](?path=/docs/components-flyout-menu--docs)
`;function r(t){const n={code:"code",h3:"h3",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...s(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(a,{of:d}),`
`,e.jsx(m,{title:"Combobox",badge:"aa"}),`
`,e.jsx(g,{}),`
`,e.jsx(n.h3,{id:"standard",children:"Standard"}),`
`,e.jsx(n.p,{children:"The Combobox component allows users to select from a list of predefined options or type a custom value. It combines the functionality of a text input with a dropdown list, providing a flexible way to handle both selections and free-form text entry."}),`
`,e.jsx(i,{of:o}),`
`,e.jsx(l,{of:o}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-combobox
  label="Select a framework"
  placeholder="Type or select..."
></scale-combobox>
`})}),`
`,e.jsx(n.h3,{id:"with-helper-text",children:"With Helper Text"}),`
`,e.jsx(i,{of:c}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-combobox
  label="Choose a color"
  placeholder="Select a color..."
  helper-text="Choose from available colors or enter a custom color code"
></scale-combobox>
`})}),`
`,e.jsx(n.h3,{id:"invalid-state",children:"Invalid State"}),`
`,e.jsx(i,{of:u}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-combobox
  label="Email provider"
  placeholder="Select or enter..."
  invalid
  helper-text="Please select a valid option"
></scale-combobox>
`})}),`
`,e.jsx(n.h3,{id:"disabled-state",children:"Disabled State"}),`
`,e.jsx(i,{of:h}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-combobox
  label="Disabled field"
  placeholder="This is disabled"
  disabled
></scale-combobox>
`})}),`
`,e.jsx(n.h3,{id:"without-custom-values",children:"Without Custom Values"}),`
`,e.jsx(i,{of:p}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-combobox
  label="Select a country"
  placeholder="Choose a country..."
  :allow-custom="false"
></scale-combobox>
`})}),`
`,e.jsx(n.h3,{id:"custom-filter-function",children:"Custom Filter Function"}),`
`,e.jsxs(n.p,{children:["The ",e.jsx(n.code,{children:"filterFunction"})," prop allows you to implement custom filtering logic. It receives the option and the current query text, and must return a boolean indicating whether the option matches. This example filters by prefix match instead of the default substring match."]}),`
`,e.jsx(i,{of:b}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<!-- Example: Filter options by prefix match -->
<script>
  const combobox = document.querySelector('scale-combobox');
  combobox.filterFunction = (option, query) => {
    return option.toLowerCase().startsWith(query.toLowerCase());
  };
<\/script>
`})}),`
`,e.jsx(n.h3,{id:"features",children:"Features"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Selection from predefined options"}),": Users can click or keyboard navigate through available options"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Custom value support"}),": By default, users can type custom values not in the predefined list (configurable)"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Keyboard navigation"}),": Full keyboard support with arrow keys, Enter, Escape"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Floating dropdown"}),": The options dropdown automatically positions itself to stay within the viewport"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Helper text"}),": Optional text to guide users"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Validation states"}),": Support for invalid/error states with visual feedback"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Disabled state"}),": Full support for disabled inputs"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Accessible"}),": ARIA attributes and semantic HTML for screen reader support"]}),`
`]}),`
`,e.jsx(n.h3,{id:"keyboard-interactions",children:"Keyboard Interactions"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Arrow Up/Down"}),": Navigate through options when dropdown is open, or open dropdown when closed"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Enter"}),": Select highlighted option"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Escape"}),": Close dropdown"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Tab"}),": Close dropdown and move focus"]}),`
`]}),`
`,e.jsx(n.h3,{id:"scoped-css-variables",children:"Scoped CSS Variables"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-css",children:`:host {
  --height: var(--telekom-spacing-composition-space-13);
  --color: var(--telekom-color-text-and-icon-standard);
  --color-disabled: var(--telekom-color-text-and-icon-disabled);
  --background-disabled: none;
  --background-hover: var(--telekom-color-ui-state-fill-hovered);
  --border: var(--telekom-spacing-composition-space-01) solid
    var(--telekom-color-ui-border-standard);
  --border-color-hover: var(--telekom-color-ui-border-hovered);
  --border-color-focus: var(--telekom-color-ui-border-hovered);
  --border-color-disabled: var(--telekom-color-ui-border-disabled);
  --border-invalid: var(--telekom-spacing-composition-space-02) solid
    var(--telekom-color-functional-danger-hovered);
  --focus-outline: var(--telekom-line-weight-highlight) solid
    var(--telekom-color-functional-focus-standard);
  --spacing-x: var(--telekom-spacing-composition-space-05);
  --transition: all var(--telekom-motion-duration-transition)
    var(--telekom-motion-easing-standard);
  --radius: var(--telekom-radius-standard);
  --color-label: var(--telekom-color-text-and-icon-additional);
  --z-index-label: var(--scl-z-index-10);
  --transition-label: var(--transition);
  --background-listbox: var(--telekom-color-background-surface);
  --box-shadow-listbox: 0 2px 4px 0 rgba(0, 0, 0, 0.1),
    0 4px 16px 0 rgba(0, 0, 0, 0.1);
  --max-height-listbox: 300px;
  --z-index-listbox: 99;
}
`})}),`
`,e.jsx(x,{en:f,de:w})]})}function B(t={}){const{wrapper:n}={...s(),...t.components};return n?e.jsx(n,{...t,children:e.jsx(r,{...t})}):r(t)}export{B as default};
