import{j as e,c as r,C as i,e as a}from"./index-B8npnx8x.js";import{useMDXComponents as l}from"./react-CbG3jeq7.js";import{S as o,a as s,A as c,C as h,E as x,D as u,G as p,H as m,L as j,N as f,b as g,T as b,c as y,d as w,F as k,e as S,f as T,g as D,P as z,h as C,i as v,j as E,k as M}from"./DataGrid.stories-D332BXCG.js";import{C as A,E as I}from"./ComponentPage-DqlQhgp-.js";import{U as N}from"./Localized-CFjzLxmC.js";import"./iframe-DEybu7pF.js";import"./index-8_2S3kac.js";import"./vue-Bqnjz1mc.js";import"./vue.esm-bundler-CJuSetBl.js";import"./index-B-lxVbXh.js";import"./v4-CtRu48qb.js";import"./index-Cjtek40T.js";import"./globals-DnLKExGb.js";const H=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Data Grid</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

Data grids help users collect and manage complex data.

## General

Data grids are an extended type of table. In addition to the standard functions of filtering and sorting, a data grid can include many other functions, such as selecting or deselecting all, showing and hiding, and exporting.

### When to use

Use data grids to:

- organize data so that users can easily understand, analyze, and compare it and
- provide additional functions so users can interact with the data.

### When not to use

Don't use data grids when:

- a table can't map the complexity of the individual data and functions or
- you don't need the additional functions.

## Row backgrounds

You can use alternating backgrounds to make the content more readable.

![Image Name](assets/3_components/data-grid/Backgrounds_en.png)

## Elements

With the data grid framework, you can freely combine a selection of existing components to account for a wide range of use cases.

![Image Name](assets/3_components/data-grid/elements-en.png)

#### Data grid heading (1)

A short headline describes the content in clear and simple terms.

#### Menu (2)

The menu includes functions such as sorting, selecting or deselecting all, showing and hiding, and exporting.

#### Numbering (3)

If you activate numbering, all lines are automatically numbered starting from 1.

#### Checkbox (4)

If you activate the checkbox, users can select some or all of the table data records for batch processing (e.g., archive, delete, mark as done).

#### Column headers (5)

The title in the column headers describes the content of the respective column.

#### Table row (6)

The content of a row forms a data unit and differs from the other rows both visually and in terms of content.
The row title contains a meaningful description of the data record.
The other rows can contain all kinds of content.
To aid readability, you can highlight the rows when hovering over them.

#### HTML slot (7)

If you fill in the HTML slot in a table row, it will add an expand icon at the end of the row. If users click on the expand icon, it will display the HTML content of this slot.

If you want to render an \`HTMLElement\` directly inside a data grid cell instead, use the \`html\` cell type with \`display: "inline"\` in the field configuration. The default behavior stays expandable nested content.

#### Pagination (8)

With the help of pagination, users can move through the entire data set in a deliberate way.

## Data components

You can use the following content components in the data grid:

![Image Name](assets/3_components/data-grid/Data_components_en.png)

## Mobile behavior

A row of data breaks to the next line on mobile screens and shows up as a separate item.

![Image Name](assets/3_components/data-grid/Mobile-en.png)

## Related components

[Table](?path=/docs/components-table--docs)
`,F=`<div style="display: inline-flex; align-items: center; justify-content: space-between; width: 100%;">
    <h1>Data Grid</h1>
    <img src="assets/aa.png" alt="Accessible AA" />
</div>

Data Grids helfen Nutzer\\*innen, komplexe Daten zu erfassen und zu verwalten.

## Allgemein

Data Grids sind ein erweiterter Tabellentyp. Zusätzlich zu den Standardfunktionen Filtern und Sortieren kann ein Data Grid viele weitere Funktionen enthalten, wie bspw. Sortieren, alles Aus- oder Abwählen, Ein- und Ausblenden sowie Exportieren.

### Verwende ein Data Grid, um:

- Daten so zu organisieren, dass Nutzer\\*innen sie leicht verstehen, analysieren und vergleichen können und
- zusätzliche Funktionen bereitzustellen, mit denen Nutzer\\*innen mit den Daten interagieren können.

### Verwende Data Grids besser nicht, wenn

- die Komplexität der einzelnen Daten und Funktionen mit einer Tabelle nicht abbildbar ist oder
- du die zusätzlichen Funktionen nicht benötigst.

## Zeilenhintergründe

Um die Lesbarkeit der Inhalte zu erhöhen, kannst du alternierende Hintergründe einsetzen.

![Image Name](assets/3_components/data-grid/Backgrounds_de.png)

## Elemente

Innerhalb des Data Grid Frameworks kannst du eine Auswahl bestehender Komponenten frei kombinieren, um eine eine breite Palette von Anwendungsfällen zu berücksichtigen.

![Image Name](assets/3_components/data-grid/elements-de.png)

#### Heading (1)

Der kurze Titel beschreibt den Inhalt in klaren und einfachen Worten.

#### Menü (2)

Das Menü umfasst Funktionen, wie zum Beispiel Sortieren, Alles aus- oder abwählen, Ein- und Ausblenden und Exportieren.

#### Nummerierung (3)

Wenn du die Nummerierung aktivierst, werden alle Zeilen automatisch durchnummeriert, beginnend bei 1.

#### Checkbox (4)

Aktivierst du die Checkbox, dann können Nutzer\\*innen einige oder alle Tabellensätze für die Stapelverarbeitung auswählen, zum Beispiel um etwas zu archivieren, zu löschen oder als erledigt zu markieren.

#### Spalten-Titel (5)

Der Spalten-Header beschreibt den Inhalt der jeweiligen Spalte.

#### Tabellenzeile (6)

Der Inhalt einer Zeile bildet eine Dateneinheit und unterscheidet sich sowohl inhaltlich als auch visuell von den anderen Zeilen. Der Zeilentitel enthält eine aussagekräftige Beschreibung des Datensatzes. Die anderen Zellen können die unterschiedlichsten Arten von Inhalten enthalten. Für eine bessere Lesbarkeit kannst du die Zeilen beim Mouseover hervorheben.

#### HTML-Slot (7)

Füllst du den HTML-Slot in einer Tabellenzeile aus, wird am Ende der Zeile ein Expand-Icon hinzugefügt. Klicken/tippen Nutzer\\*innen auf das Expand-Icon, blendet sich der HTML-Inhalt dieses Slots ein.

Wenn du ein \`HTMLElement\` stattdessen direkt in einer Data-Grid-Zelle darstellen möchtest, verwende den \`html\`-Zelltyp mit \`display: "inline"\` in der Feldkonfiguration. Das Standardverhalten bleibt aufklappbarer Nested Content.

#### Pagination (8)

Mit Hilfe der Pagination bewegen sich Nutzer\\*innen gezielt durch den gesamten Datensatz.

## Datenkomponenten

Folgende Inhaltskomponenten kannst du in Data Grids einsetzen:

![Image Name](assets/3_components/data-grid/Data_components_de.png)

## Mobiles Verhalten

Auf mobilen Bildschrimen bricht die Datenzeile um und wird als separates Item angezeigt.

![Image Name](assets/3_components/data-grid/Mobile-de.png)

## Verwandte Komponenten

<a href="?path=/docs/components-table--docs">Tabelle</a>
`;function d(t){const n={a:"a",code:"code",h3:"h3",h6:"h6",li:"li",p:"p",pre:"pre",ul:"ul",...l(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(r,{of:o}),`
`,e.jsx(A,{title:"Data Grid",badge:"aa"}),`
`,e.jsx(I,{}),`
`,e.jsx(n.h3,{id:"standard",children:"Standard"}),`
`,e.jsx(i,{of:s}),`
`,e.jsx(a,{of:s}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<scale-data-grid
  heading="Default"
  :fields="fields"
  :rows="rows"
  :localization="localization"
  @scale-edit="handleEdit"
  @scale-sort="handleSort"
  @scale-selection="handleSelection"
></scale-data-grid>

<script>
        dataGrid.fields = [
  {
    type: 'number',
    label: 'ID',
  },
  {
    type: 'text',
    label: 'Name',
    sortable: true,
  },
  {
    type: 'date',
    label: 'Time',
    stretchWeight: 1,
  },
];
        dataGrid.rows = [
  [1, 'John', '12:30'],
  [2, 'Mary', '2:12'],
  [3, 'Patek', '16:01'],
  [4, 'Heidi', '3:15'],
  [5, 'Muhammad', '21:45'],
];
        dataGrid.localization = {
  sortBy: 'Sort By',
  toggle: 'Toogle Visibility',
  select: 'Select / Deselect All'
      }
    }
<\/script>
`})}),`
`,e.jsx(n.h3,{id:"fields-structure",children:"Fields Structure"}),`
`,e.jsxs(n.p,{children:["The ",e.jsx(n.code,{children:"fields"})," property is an array of field options. Each set of options defines the parameters for that field/column."]}),`
`,e.jsx(n.p,{children:"The field columns will display in the same order as this array."}),`
`,e.jsxs(n.p,{children:["The number of objects in the ",e.jsx(n.code,{children:"fields"})," array determines the number of items that must be in each row supplied to the ",e.jsx(n.code,{children:"rows"})," property."]}),`
`,e.jsxs(n.p,{children:["The only required field option is ",e.jsx(n.code,{children:"type"}),". All common options are listed further down the page, as well as individual cell type options."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`const fields = [ { type: 'number', label: 'ID', }, { type: 'text', label:
'Name', }, { type: 'date', label: 'Time', }, ];
`})}),`
`,e.jsx(n.h3,{id:"rows-structure",children:"Rows Structure"}),`
`,e.jsxs(n.p,{children:["The ",e.jsx(n.code,{children:"rows"})," property is an array of row data. Each row is a flat array that must match the length of the ",e.jsx(n.code,{children:"fields"})," property array."]}),`
`,e.jsx(n.p,{children:"Each item in the row contains the cell value for the associated field type, and must therefore match the expected format of the field options."}),`
`,e.jsxs(n.p,{children:["Eg. the first item in the fields example above is a ",e.jsx(n.code,{children:"text"})," field type, therefore the first item in each row must be a ",e.jsx(n.code,{children:"string"}),". Each type's expected format is documented further down the page."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`const rows = [ [1, 'John', '12:30'], [2, 'Mary', '2:12'], [3, 'Patek', '16:01'],
[4, 'Heidi', '3:15'], [5, 'Muhammad', '21:45'], ];
`})}),`
`,e.jsx(n.h3,{id:"field-cell-types",children:"Field Cell Types"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"actions"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"checkbox"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"email"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"date"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"graph"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"html"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"link"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"number"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"select"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"tags"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"telephone"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"text"})}),`
`]}),`
`,e.jsx(n.h3,{id:"field-options",children:"Field Options"}),`
`,e.jsx(n.h6,{id:"common-options-and-their-defaults",children:"Common options, and their defaults"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"type: string"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"label?: string"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"maxWidth?: number = Infinity"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"minWidth?: number = 20"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"mobileTitle?: boolean = false"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"resizable?: boolean = true"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"sortable?: boolean = false"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"sortBy?: 'number' | 'text' = 'text'"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"presort?: boolean = false"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"presortDirection?: 'ascending' | 'descending' = 'ascending'"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"textAlign?: 'left' | 'center' | 'right' = 'left'"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"stretchWeight?: 'number'"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"visible?: boolean = true"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"width?: number"})}),`
`]}),`
`,e.jsx(n.h3,{id:"cell-type-options",children:"Cell Type Options"}),`
`,e.jsx(n.h3,{id:"actions-cell",children:"Actions Cell"}),`
`,e.jsxs(n.p,{children:["Expected format: an array of objects, e.g. ",e.jsx(n.code,{children:"[{ label: 'Edit', onClick: () => { /* ... */ }]"})]}),`
`,e.jsx(n.h6,{id:"unique-options-and-their-defaults",children:"Unique options, and their defaults"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"label: string = '' | object = { __html: '' }"})}),`
`,e.jsxs(n.li,{children:["any ",e.jsx(n.code,{children:"scale-button"})," attributes"]}),`
`]}),`
`,e.jsx(i,{of:c,sourceState:"hidden"}),`
`,e.jsx(n.h3,{id:"checkbox-cell",children:"Checkbox Cell"}),`
`,e.jsxs(n.p,{children:["Expected format: ",e.jsx(n.code,{children:"boolean"}),", eg ",e.jsx(n.code,{children:"true"})]}),`
`,e.jsx(n.h6,{id:"unique-options-and-their-defaults-1",children:"Unique options, and their defaults"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"style?: 'checkbox' | 'switch' = 'checkbox'"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"editable?: boolean = false"})}),`
`]}),`
`,e.jsx(i,{of:h,sourceState:"hidden"}),`
`,e.jsx(n.h3,{id:"email-cell",children:"Email Cell"}),`
`,e.jsxs(n.p,{children:["Expected format: a email ",e.jsx(n.code,{children:"string"}),", eg: ",e.jsx(n.code,{children:"'mailto:example@domain.org'"})]}),`
`,e.jsxs(n.p,{children:["Email label is partially beautified by automatically removing the protocol (",e.jsx(n.code,{children:"mailto:"}),")"]}),`
`,e.jsx(i,{of:x,sourceState:"hidden"}),`
`,e.jsx(n.h3,{id:"date-cell",children:"Date Cell"}),`
`,e.jsxs(n.p,{children:["Expected format: date/time ",e.jsx(n.code,{children:"string"}),", eg ",e.jsx(n.code,{children:"'10:23:00'"})]}),`
`,e.jsx(n.h6,{id:"unique-options-and-their-defaults-2",children:"Unique options, and their defaults"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"format?: string = 'MM.dd.yyyy'"})}),`
`]}),`
`,e.jsxs(n.p,{children:["to properly sort by date, the date string value is parsed according to this format. For more info and additional formatting options, e.g. ",e.jsx(n.code,{children:"'dd/MM/yyyy'"})," check the ",e.jsx(n.a,{href:"https://date-fns.org/v2.30.0/docs/parse",rel:"nofollow",children:"date-fn docs"}),"."]}),`
`,e.jsx(i,{of:u,sourceState:"hidden"}),`
`,e.jsx(n.h3,{id:"graph-cell",children:"Graph Cell"}),`
`,e.jsxs(n.p,{children:["Expected format: ",e.jsx(n.code,{children:"number"}),", eg ",e.jsx(n.code,{children:"10230.32"})]}),`
`,e.jsx(n.h6,{id:"unique-options-and-their-defaults-3",children:"Unique options, and their defaults"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"style?: 'progress' | 'bar' = 'progress'"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"min?: number = 0"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"max?: number = 100"})}),`
`]}),`
`,e.jsx(i,{of:p,sourceState:"hidden"}),`
`,e.jsx(n.h3,{id:"html-cell",children:"HTML Cell"}),`
`,e.jsxs(n.p,{children:["Expected format: ",e.jsx(n.code,{children:"HTMLElement"})]}),`
`,e.jsx(i,{of:m,sourceState:"hidden"}),`
`,e.jsx(n.h3,{id:"link-cell",children:"Link Cell"}),`
`,e.jsxs(n.p,{children:["Expected format: a url ",e.jsx(n.code,{children:"string"}),", eg: ",e.jsx(n.code,{children:"'https://sample.com'"})]}),`
`,e.jsxs(n.p,{children:["Link label is partially beautified by automatically removing the protocol (",e.jsx(n.code,{children:"http://"})," / ",e.jsx(n.code,{children:"https://"}),")"]}),`
`,e.jsx(i,{of:j,sourceState:"hidden"}),`
`,e.jsx(n.h3,{id:"number-cell",children:"Number Cell"}),`
`,e.jsxs(n.p,{children:["Expected format: ",e.jsx(n.code,{children:"number"})," or ",e.jsx(n.code,{children:"string"}),", eg ",e.jsx(n.code,{children:"120.0"})]}),`
`,e.jsx(n.h6,{id:"unique-options-and-their-defaults-4",children:"Unique options, and their defaults"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"decimalSymbol?: string = '.'"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"groupSymbol?: string = ''"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"precision?: number Infinity"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"prefix?: string"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"suffix?: string"})}),`
`]}),`
`,e.jsx(i,{of:f,sourceState:"hidden"}),`
`,e.jsx(n.h3,{id:"select-cell",children:"Select Cell"}),`
`,e.jsx(n.p,{children:"Expected format: string"}),`
`,e.jsx(n.h6,{id:"unique-options-and-their-defaults-5",children:"Unique options, and their defaults"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"options: string[]"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"editable?: boolean = false"})}),`
`]}),`
`,e.jsx(i,{of:g,sourceState:"hidden"}),`
`,e.jsx(n.h3,{id:"tags-cell",children:"Tags Cell"}),`
`,e.jsxs(n.p,{children:["Expected format: comma delimited ",e.jsx(n.code,{children:"string"}),", eg ",e.jsx(n.code,{children:"'one, two, three'"})," or array of objects with required content key and optional color, type, size keys, e.g. ",e.jsx(n.code,{children:"{content: 'Apple', color: 'red'}"}),". Acceptable values for color, type, size are same as for ",e.jsx(n.a,{href:"?path=/docs/components-tag--docs",children:"Tag component"}),"."]}),`
`,e.jsx(i,{of:b,sourceState:"hidden"}),`
`,e.jsx(n.h3,{id:"telephone-cell",children:"Telephone Cell"}),`
`,e.jsxs(n.p,{children:["Expected format: a telephone ",e.jsx(n.code,{children:"string"}),", eg: ",e.jsx(n.code,{children:"'tel: +0011122223333'"})]}),`
`,e.jsxs(n.p,{children:["telephone label is partially beautified by automatically removing the protocol (",e.jsx(n.code,{children:"tel:"}),")"]}),`
`,e.jsx(i,{of:y,sourceState:"hidden"}),`
`,e.jsx(n.h3,{id:"text-cell",children:"Text Cell"}),`
`,e.jsxs(n.p,{children:["Expected format: unformatted ",e.jsx(n.code,{children:"string"}),", eg ",e.jsx(n.code,{children:"'this is a string'"})]}),`
`,e.jsx(n.h6,{id:"unique-options-and-their-defaults-6",children:"Unique options, and their defaults"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"variant?: 'body' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' = 'body'"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"iconPrefix?: scale-icon-string (eg 'action-download')"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"iconSuffix?: scale-icon-string (eg 'action-download')"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"iconPrefixAccessibilityTitle?: string (eg 'Download')"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"iconSuffixAccessibilityTitle?: string (eg 'Download')"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"editable?: boolean = false"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"textFieldProps?: Object (eg { type: 'number', helperText: 'Enter a number' })"})}),`
`]}),`
`,e.jsxs(n.p,{children:["If ",e.jsx(n.code,{children:"editable"})," is set to ",e.jsx(n.code,{children:"true"}),", a ",e.jsx(n.code,{children:"scale-text-field"})," is used for the element. The properties of the ",e.jsx(n.code,{children:"scale-text-field"})," can be passed directly to the editable component using the ",e.jsx(n.code,{children:"textFieldProps"}),` attribute.
and if the `,e.jsx(n.code,{children:"editable"})," is set to ",e.jsx(n.code,{children:"false"}),", the ",e.jsx(n.code,{children:"textFieldProps"})," has no effect, as the cell will be read-only."]}),`
`,e.jsx(i,{of:w,sourceState:"hidden"}),`
`,e.jsx(n.h3,{id:"component-properties",children:"Component Properties"}),`
`,e.jsx(n.h3,{id:"freeze-header-and-height",children:"Freeze Header And Height"}),`
`,e.jsx(i,{of:k,sourceState:"hidden"}),`
`,e.jsx(n.h3,{id:"heading",children:"Heading"}),`
`,e.jsx(i,{of:S,sourceState:"hidden"}),`
`,e.jsx(n.h3,{id:"hide-extras",children:"Hide Extras"}),`
`,e.jsx(i,{of:T,sourceState:"hidden"}),`
`,e.jsx(n.h3,{id:"numbered",children:"Numbered"}),`
`,e.jsx(i,{of:D,sourceState:"hidden"}),`
`,e.jsx(n.h3,{id:"pagination",children:"Pagination"}),`
`,e.jsx(i,{of:z,sourceState:"hidden"}),`
`,e.jsx(n.h3,{id:"selection-export",children:"Selection Export"}),`
`,e.jsx(i,{of:C,sourceState:"hidden"}),`
`,`
`,`
`,`
`,e.jsx(n.h3,{id:"column-stretch",children:"Column Stretch"}),`
`,e.jsx(i,{of:v,sourceState:"hidden"}),`
`,e.jsx(n.h3,{id:"show-more",children:"Show More"}),`
`,e.jsx(i,{of:E,sourceState:"hidden"}),`
`,e.jsx(n.h3,{id:"presort",children:"Presort"}),`
`,e.jsxs(n.p,{children:["To make grid presorted by certain field on init, add next props to this field: ",e.jsx(n.code,{children:"sortable: true"}),", ",e.jsx(n.code,{children:"presort: true"}),", ",e.jsx(n.code,{children:"presortDirection: 'ascending' | 'descending'"}),"."]}),`
`,e.jsx(i,{of:M,sourceState:"hidden"}),`
`,`
`,`
`,`
`,`
`,`
`,`
`,`
`,`
`,e.jsx(N,{en:H,de:F})]})}function X(t={}){const{wrapper:n}={...l(),...t.components};return n?e.jsx(n,{...t,children:e.jsx(d,{...t})}):d(t)}export{X as default};
