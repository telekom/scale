import{j as e,c as d,C as t,e as i}from"./index-B8npnx8x.js";import{useMDXComponents as o}from"./react-CbG3jeq7.js";import{S as l,a as s,H as c,W as h,D as p,L as m,b as u}from"./DatePicker.stories-SAWvDnyb.js";import{C as g,E as k}from"./ComponentPage-DqlQhgp-.js";import{U as f}from"./Localized-CFjzLxmC.js";import"./iframe-DEybu7pF.js";import"./index-8_2S3kac.js";import"./vue-Bqnjz1mc.js";import"./vue.esm-bundler-CJuSetBl.js";import"./index-B-lxVbXh.js";import"./v4-CtRu48qb.js";import"./index-Cjtek40T.js";import"./_plugin-vue_export-helper-DlAUqK2U.js";import"./globals-DnLKExGb.js";const x=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Date Picker</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

A date picker allows users to easily select a date or a period of time.

## General

A calendar view shows current, past, and future times.

### Usa a date picker when:

- users should enter a date or period of time and
- all components of the date (day, month, year) are needed and
- the required date can be variable.

### Don't use a date picker when:

- not all of the information (day, month, year) is necessary or
- a date is set and not variable.

## Variants

![Image Name](assets/3_components/date-picker/Types_en.png)

## Elements

![Image Name](assets/3_components/date-picker/Elements.png)

#### Date input (1)

This input field for a date is the essential element of the date picker. When you click or focus on the input element, the flyout opens.

#### Month/year dropdowns (2)

Users can select the month and year using the dropdowns at the top of the flyout.

#### Monthly calendar (3)

The monthly calendar displays the days of the month which are available for selection.

## Related components

[Input, ](?path=/docs/components-text-field--docs)
[Dropdown Select, ](?path=/docs/components-dropdown-select--docs)
[Slider, ](?path=/docs/components-slider--docs)
[Radio Button](?path=/docs/components-radio-button-group--docs)
`,b=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Date Picker</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

Der Date Picker ermöglicht die einfache Auswahl eines Datums oder einer Zeitspanne.

## Allgemein

Eine Kalenderansicht zeigt vergangene, aktuelle und zukünftige Zeiten an.

### Verwende einen Date Picker, wenn

- Nutzer\\*innen ein Datum oder eine Zeitspanne eingeben sollen,
- du alle Bestandteile eines Datums (Tag, Monat, Jahr) abfragen möchtest und
- das abgefragte Datum variabel sein kann.

### Verwende besser keine Date Picker, wenn

- nicht alle der Angaben (Tag, Monat, Jahr) notwendig sind oder
- ein Datum bekannt und nicht variabel ist.

## Varianten

![Image Name](assets/3_components/date-picker/Types_de.png)

## Elemente

![Image Name](assets/3_components/date-picker/Elements.png)

#### Input-Feld (1)

Das Input-Feld ist das wesentliche Element des Date Pickers. Per Klick/Tap oder Fokus öffnet sich das Flyout.

#### Monats-/Jahres-Dropdowns (2)

Die Nutzer\\*innen können über die Dropdowns am oberen Rand des Flyouts den gewünschten Monat und das Jahr auswählen.

#### Monatskalender (3)

In Monatskalender stehen die Tage des angezeigten Monats zur Auswahl.

## Verwandte Komponenten

[Input, ](?path=/docs/components-text-field--docs)
[Dropdown Select, ](?path=/docs/components-dropdown-select--docs)
[Slider, ](?path=/docs/components-slider--docs)
[Radio Button](?path=/docs/components-radio-button-group--docs)
`;function r(a){const n={code:"code",h3:"h3",h4:"h4",pre:"pre",...o(),...a.components};return e.jsxs(e.Fragment,{children:[e.jsx(d,{of:l}),`
`,e.jsx(g,{title:"Date Picker",badge:"aa"}),`
`,e.jsx(k,{}),`
`,e.jsx(n.h3,{id:"standard",children:"Standard"}),`
`,e.jsx(t,{of:s}),`
`,e.jsx(i,{of:s}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-date-picker
  label="Standard"
  value="2020-12-31"
  placeholder="Select date"
  @scale-change="handleChange"
  @scale-focus="handleFocus"
  @scale-blur="handleBlur"
></scale-date-picker>
`})}),`
`,e.jsx(n.h4,{id:"scoped-css-variables",children:"Scoped CSS variables"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-css",children:`duet-date-picker {
  --duet-color-primary: var(--telekom-color-primary-standard);
  --duet-color-text: var(--telekom-color-text-and-icon-standard);
  --duet-color-overlay: var(--telekom-color-background-surface);
  --duet-font: var(--telekom-typography-font-family-sans);
  --duet-font-normal: var(--telekom-typography-font-weight-regular);
  --duet-font-bold: var(--telekom-typography-font-weight-medium);
  --duet-color-placeholder: var(--telekom-color-ui-regular);
  --duet-radius: var(--telekom-radius-standard);
  --duet-radius-toggle-focus: 6px;
  --duet-color-text-active: var(--telekom-color-text-and-icon-white-standard);
  --duet-color-button: var(--telekom-color-background-surface);
  --duet-color-surface: var(--telekom-color-background-surface);
  --duet-z-index: 600;
  --duet-z-index-toggle: 2;

  --spacing-x: var(--telekom-spacing-composition-space-05);

  --spacing-heading: 0 0 var(--telekom-spacing-composition-space-06) 0;
  --font-size-heading: var(--telekom-typography-font-size-body);
  --radius-day: var(--telekom-radius-standard);
  --font-size-day: var(--telekom-typography-font-size-body);
  --font-size-table-header: var(--telekom-typography-font-size-caption);
  --font-weight-table-header: var(--telekom-typography-font-weight-extra-bold);
  --focus-outline: var(--telekom-line-weight-highlight) solid var(
      --telekom-color-functional-focus-standard
    );

  --z-index-label: 10;
}
`})}),`
`,e.jsx(n.h3,{id:"helper-text",children:"Helper Text"}),`
`,e.jsx(t,{of:c}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-date-picker
  helperText="Make sure to fill this"
  label="Helper Text"
  value="2020-12-31"
></scale-date-picker>
`})}),`
`,e.jsx(n.h3,{id:"with-error",children:"With Error"}),`
`,e.jsx(t,{of:h}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-date-picker
  label="With Error"
  helper-text="something is wrong"
  invalid
  value="2020-12-31"
  placeholder: 'select date'
></scale-date-picker>
`})}),`
`,e.jsx(n.h3,{id:"disabled",children:"Disabled"}),`
`,e.jsx(t,{of:p}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-date-picker label="Disabled" disabled></scale-date-picker>
`})}),`
`,e.jsx(n.h3,{id:"localization",children:"Localization"}),`
`,e.jsx(t,{of:m}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-date-picker label="Localization"></scale-date-picker>

<script>
  const picker = document.querySelector('scale-date-picker');
  picker.localization = {
    buttonLabel: 'Datum wählen',
    placeholder: 'TT.MM.JJJJ',
    selectedDateMessage: 'Gewähltes Datum',
    prevMonthLabel: 'Vorheriger Monat',
    nextMonthLabel: 'Nächster Monat',
    monthSelectLabel: 'Monat',
    yearSelectLabel: 'Jahr',
    closeLabel: 'Fenster schließen',
    keyboardInstruction:
      'Sie können mit den Pfeiltasten vor und zurück navigieren',
    calendarHeading: 'Datum wählen',
    dayNames: [
      'Sonntag',
      'Montag',
      'Dienstag',
      'Mittwoch',
      'Donnerstag',
      'Freitag',
      'Samstag',
    ],
    monthNames: [
      'Januar',
      'Februar',
      'März',
      'April',
      'Mai',
      'Juni',
      'Juli',
      'August',
      'September',
      'Oktober',
      'November',
      'Dezember',
    ],
    monthNamesShort: [
      'Jan',
      'Feb',
      'Mär',
      'Apr',
      'Mai',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Okt',
      'Nov',
      'Dez',
    ],
    today: 'heute',
    locale: 'de-DE',
  };

  const DATE_FORMAT = /^(\\d{1,2})\\.(\\d{1,2})\\.(\\d{4})$/;
  picker.dateAdapter = {
    parse(value = '', createDate) {
      const matches = value.match(DATE_FORMAT);
      if (matches) {
        return createDate(matches[3], matches[2], matches[1]);
      }
    },
    format(date) {
      return \`\${date.getDate()}.\${date.getMonth() + 1}.\${date.getFullYear()}\`;
    },
  };
<\/script>
`})}),`
`,e.jsx(n.h3,{id:"date-range-picker",children:"Date Range Picker"}),`
`,e.jsx(t,{of:u}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-js",children:`const RangeTemplate = (args, { argTypes }) => ({
  components: { ScaleDatePicker },
  template: \`
    <div style="height: 500px; display: inline-flex;">
        <scale-date-picker
            ref="start"
            identifier="start"
            label="Start"
            style="margin-right: 8px;"
            :value="$data.start"
            :max="$data.end"
            @scale-change="scaleChangeStart"
        ></scale-date-picker>
        <scale-date-picker
            ref="end"
            identifier="end"
            label="End"
            :value="$data.end"
            :min="$data.start"
            @scale-change="scaleChangeEnd"
        ></scale-date-picker>
    </div>
  \`,
  //  optional: open enddate picker automatically after a custom timeout
  //     methods: {
  //     scaleChangeStart: function(e) {
  //         this.$data.start = e.detail.value;
  //         setTimeout(() => {
  //             if(!this.$data.end) {
  //                 this.$refs.end.$el.show()
  //             }
  //         }, 1000)
  //     },
  //     scaleChangeEnd: function(e) {
  //         this.$data.end = e.detail.value;
  //     },
  //   },
  //   data() {
  //     return {
  //         start: '',
  //         end: ''
  //     }
  //   },
});
`})}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-date-picker label="Start" identifier="startDate"></scale-date-picker>

<scale-date-picker label="End" identifier="endDate"></scale-date-picker>

<script>
  const startPicker = document.getElementById('startDate');
  const endPicker = document.getElementById('startDate');
  let startDate, endDate;

  // When the start date picker is changed, set end date's min to equal date
  startPicker.addEventListener('duetChange', function (e) {
    startDate = e.detail.valueAsDate;
    endPicker.min = e.detail.value;

    if (!endDate) {
      endPicker.show();
    }
  });

  // When the end date picker is changed, set start date's max to equal date
  endPicker.addEventListener('duetChange', function (e) {
    endDate = e.detail.valueAsDate;
    startPicker.max = e.detail.value;
  });
<\/script>
`})}),`
`,e.jsx(f,{en:x,de:b})]})}function J(a={}){const{wrapper:n}={...o(),...a.components};return n?e.jsx(n,{...a,children:e.jsx(r,{...a})}):r(a)}export{J as default};
