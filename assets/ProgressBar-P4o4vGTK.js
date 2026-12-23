import{j as e,c as i,C as r,e as l}from"./index-B8npnx8x.js";import{useMDXComponents as o}from"./react-CbG3jeq7.js";import{S as c,a,D as d,C as m,E as p,I as g}from"./ProgressBar.stories-AHzoARSG.js";import{C as u,E as h}from"./ComponentPage-DqlQhgp-.js";import{U as b}from"./Localized-CFjzLxmC.js";import"./iframe-DEybu7pF.js";import"./index-8_2S3kac.js";import"./vue-Bqnjz1mc.js";import"./vue.esm-bundler-CJuSetBl.js";import"./index-B-lxVbXh.js";import"./v4-CtRu48qb.js";import"./index-Cjtek40T.js";import"./globals-DnLKExGb.js";const f=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Progress Bar</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

A progress bar indicates that the system is running a process. This make users feel in control and can help to estimate how long it takes to accomplish a task.

## General

A progress bar is a non-interactive, visual indicator. Depending on whether or not you know the duration of the process, you can use a determinate or indeterminate progress bar.

## Basic Types

### Determinate

For processes where you know the duration, use determinate progress bars. The label specifically indicates how much of the process has already finished. You should use it if a process will take more than 10 seconds.

![Image Name](assets/3_components/progress-bar/pb_determinate_procent-done.png)

### Indeterminate

> Available soon

If you cannot determine the duration of a process, use the indeterminate progress bar. This indicates that the system is operating, but doesn't give any idea how long it could take. Therefore, you should always avoid using this type of progress bar whenever possible.

![Image Name](assets/3_components/progress-bar/pb-indeterminate.png)

## Elements

![Image Name](assets/3_components/progress-bar/pb_elements.png)

#### Label (1)

Choose a short and meaningful title.

#### Track (2)

The track is animated and fills from left to right.

#### Status label (3)

The status label indicates what percentage of a task has already finished.

#### Description (4)

Show a description whenever you can. It gives more information about the ongoing process, e.g., which file is uploading.

## Colors

Telekom progress bars use Magenta as an accent color. If you need to use a different color for a particular reason, you can either use colors from the Telekom color palette or create a custom one. When customizing, use a color-code scheme that is clear to the user and meets all accessibility requirements.

<!-- ![Image Name](assets/3_components/progress-bar/pb-in-custom-color.png) -->

### Progress states

![Image Name](assets/3_components/progress-bar/pb_states-processing.png)

![Image Name](assets/3_components/progress-bar/pb_states-success.png)

![Image Name](assets/3_components/progress-bar/pb_states-error.png)

## Disabled state

![Image Name](assets/3_components/progress-bar/pb_disabled.png)
`,k=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Progress Bar</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

Eine Progress-Bar signalisiert, dass das System einen Prozess ausführt. Sie gibt Nutzer\\*innen das Gefühl, die Kontrolle zu haben und kann helfen abzuschätzen, wie lange es dauert, eine Aufgabe zu erledigen.

## Allgemein

Eine Progress-Bar ist ein nicht interaktiver, visueller Indikator. Je nachdem, ob die konkrete Dauer eines Prozesses bekannt ist oder nicht, kannst du eine bestimmte oder unbestimmte Progress-Bar nutzen.

## Varianten

### Bestimmte Progress-Bar

Bei einem Prozess, bei dem du die Dauer genau kennst, solltest du immer die bestimmte Progress-Bar verwenden. Die Nutzer\\*innen sehen so, wie viel des Prozesses bereits abgeschlossen ist. Diese Variante ist besonders geeignet für Prozesse, die mehr als 10 Sekunden dauern.

![Image Name](assets/3_components/progress-bar/pb_determinate_procent-done.png)

### Unbestimmte Progress-Bar

> Diese Funktion ist bald verfügbar.

Wenn du die Dauer eines Prozesses nicht genau abschätzen kannst, dann verwende die unbestimmte Progress-Bar. Sie zeigt zwar an, dass ein Prozess ausgeführt wird, aber nicht, wie lange es dauert. Wenn möglich, vermeide die Verwendung der unbestimmten Progress-Bar.

![Image Name](assets/3_components/progress-bar/pb-indeterminate.png)

## Elemente

![Image Name](assets/3_components/progress-bar/pb_elements.png)

#### Label (1)

Wähle einen kurzen und aussagekräftigen Titel.

#### Track (2)

Der Balken ist animiert und füllt sich von links nach rechts.

#### Status-Label (3)

Das Status-Label gibt an, wie viel Prozent eines Prozesses bereits erledigt ist.

#### Beschreibung (4)

Gib, wenn möglich, immer eine Beschreibung an, die den Nutzer\\*innen weitere Informationen über den laufenden Prozess gibt, zum Beispiel welche Datei hochgeladen wird.

## Farben

Nutze bei Telekom Progress-Bars Magenta als Akzentfarbe. Wenn du aus einem bestimmten Grund eine andere Farbe verwenden möchtest, kannst du entweder die Farben aus der Telekom Farbpalette nutzen oder eine eigene Farbe auswählen. Bitte achte in diesem Fall darauf, dass das Farbschema für die Nutzer\\*innen verständlich ist und alle Anforderungen der Barrierefreiheit erfüllt.

<!-- ![Image Name](assets/3_components/progress-bar/pb-in-custom-color.png) -->

### Fortschritt-Status

![Image Name](assets/3_components/progress-bar/pb_states-processing.png)

![Image Name](assets/3_components/progress-bar/pb_states-success.png)

![Image Name](assets/3_components/progress-bar/pb_states-error.png)

## Deaktivierter Zustand

![Image Name](assets/3_components/progress-bar/pb_disabled.png)
`;function t(s){const n={code:"code",h3:"h3",h4:"h4",p:"p",pre:"pre",...o(),...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(i,{of:c}),`
`,e.jsx(u,{title:"Progress Bar",badge:"aa"}),`
`,e.jsx(h,{}),`
`,e.jsx(n.h3,{id:"standard",children:"Standard"}),`
`,e.jsx(r,{of:a}),`
`,e.jsx(l,{of:a}),`
`,e.jsx(n.h4,{id:"scoped-css-variables",children:"Scoped CSS variables"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-css",children:`:host {
  --track-color: var(--telekom-color-ui-faint);
  --bar-color: var(--telekom-color-primary-standard);

  --icon-color-error: var(--telekom-color-text-and-icon-functional-danger);
  --track-color-error: var(--telekom-color-functional-danger-subtle);
  --bar-color-error: var(--telekom-color-functional-danger-standard);

  --icon-color-success: var(--telekom-color-text-and-icon-functional-success);
  --track-color-success: var(--telekom-color-functional-success-subtle);
  --bar-color-success: var(--telekom-color-functional-success-standard);

  --bar-color-disabled: var(--telekom-color-ui-disabled);
  --color-disabled: var(--telekom-color-text-and-icon-disabled);

  --progress-bar-outer-size: 6px;
  --progress-bar-inner-size: var(--telekom-spacing-composition-space-03);
  --font-label: var(--telekom-text-style-ui);
  --color-label: var(--telekom-color-text-and-icon-standard);

  --color-status-description: var(--telekom-color-text-and-icon-additional);
  --font-status-description: var(--telekom-text-style-small-bold);
}
`})}),`
`,e.jsx(n.p,{children:"For Shadow Parts, please inspect the element's #shadow."}),`
`,e.jsx(n.h3,{id:"description",children:"Description"}),`
`,e.jsx(r,{of:d}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-progress-bar
  percentage="40"
  label="Description"
  status-description="Progress status description text"
  show-status="true"
></scale-progress-bar>
`})}),`
`,e.jsx(n.h3,{id:"completed",children:"Completed"}),`
`,e.jsx(r,{of:m}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-progress-bar
  percentage="100"
  label="Completed"
  status-description="Upload complete"
  show-status="true"
>
</scale-progress-bar>
`})}),`
`,e.jsx(n.h3,{id:"error",children:"Error"}),`
`,e.jsx(r,{of:p}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-progress-bar
  percentage="40"
  label="Error"
  status-description="Upload failed"
  show-status="true"
  has-error
>
</scale-progress-bar>
`})}),`
`,e.jsx(n.h3,{id:"interactive",children:"Interactive"}),`
`,e.jsx(r,{of:g}),`
`,e.jsx(b,{en:f,de:k})]})}function C(s={}){const{wrapper:n}={...o(),...s.components};return n?e.jsx(n,{...s,children:e.jsx(t,{...s})}):t(s)}export{C as default};
