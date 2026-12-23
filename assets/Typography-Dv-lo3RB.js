import{R as e,b as E,j as f,c as R}from"./index-B8npnx8x.js";import{useMDXComponents as D}from"./react-CbG3jeq7.js";import{l as S,d as T}from"./telekom-design-tokens.dark-MNvzvdT9.js";import{u as W,a as P}from"./globals-DnLKExGb.js";import"./iframe-DEybu7pF.js";import"./index-8_2S3kac.js";const O=`# Typografie

Die Typografie hat großen Einfluss auf die Nutzbarkeit und Funktionalität unserer Interfaces. Sie ist ein wirksames Gestaltungselement, mit dem wir Nutzer\\*innen durch unsere Produkte und Services führen.

## Allgemein

Neben Farbe und Logo ist die Schrift TeleNeo ein zentrales Gestaltungselement für die Wiedererkennung unserer Marke. Verwende unsere Hausschrift in allen Produkten und Services, um das Nutzungserlebnis nachhaltig zu prägen.

Das [Liquid Brand Design Konzept](https://www.brand-design.telekom.com/artikel/l/liquid-brand-design-konzept/) gibt uns die Freiheit und Flexibilität, die Schrift an Zielgruppe und Kontext anzupassen. Detaillierte Informationen zur Schrift TeleNeo inklusive aller Formate, sowie zu allgemeinen Nutzungsprinzipien, Zeichensatz und Funktionsumfang findest du im Artikel [Typografie](https://www.brand-design.telekom.com/artikel/t/typografie/).

## Schriftschnitte der TeleNeo

Die TeleNeo verfügt über fünf gleichmäßig im Schriftgewicht abgestufte Schriftschnitte. Gut aufeinander abgestimmt bewirken diese eine Betonung und Differenzierung der Inhaltshierarchie. Jeder Schriftschnitt ist auch in einer kursiven Version verfügbar. Verwende den kursiven Schnitt nur in Ausnahmefällen, bspw. für Quellenangaben bei Zitaten.

![Image Name](assets/2_guidelines/3_typography/schriftschnitte.png)

### Schriftschnitte und CSS Variablen

| Schnitt   | Variable                                    | CSS Wert |
| --------- | ------------------------------------------- | -------- |
| extrabold | --telekom-typography-font-weight-extra-bold | 800      |
| bold      | --telekom-typography-font-weight-bold       | 700      |
| medium    | --telekom-typography-font-weight-medium     | 500      |
| regular   | --telekom-typography-font-weight-regular    | 400      |
| thin      | --telekom-typography-font-weight-thin       | 200      |

## Schriftformate für User Interfaces

Scale verwendet eine ausgewählte Kombination von Schriftformaten, um klare und fokussierte Interfaces zu erzeugen. Für die Ausgestaltung deiner Inhalte eignet sich eine Auswahl der folgenden Schriftformate.

![Image Name](assets/2_guidelines/3_typography/font-formats-DE.png)

## Farben

Achte bei der Auswahl von Textfarben auf die Lesbarkeit. Der Mindestkontrast bei kleinen Texten liegt bei 4,5 zu 1.
Scale enthält Standardfarben für Texte, Text-Links sowie Nutzerfeedback wie Fehler- und Erfolgsmeldungen.
`,j=`## Sprache, Schreibweise und Tonalität

Hinweise zu Stil, Sprache und Tonalität der Telekom findest du im Artikel [Markentypisch schreiben](https://www.brand-design.telekom.com/artikel/markentypisch-schreiben/).
`,G=`# Typography

Typography has a huge influence on the usability and functionality of our interfaces. It helps us guide users through a product or service.

## General

In addition to our color and logo, the TeleNeo font is a central design element for our brand recognition. To make a lasting impact on the customer experience, use our corporate font for the written word in all our products and services.

The [Liquid Design Brand Concept](https://www.brand-design.telekom.com/en/articles/l/liquid-brand-design-concept/) gives us the freedom and flexibility to adapt our font to the particular target group and context. You can find detailed information about TeleNeo, including formats, best practices, character sets, and range of functionality, in the article [Typography](https://www.brand-design.telekom.com/en/articles/t/typography/).

## TeleNeo font styles

TeleNeo has five font styles that are evenly graded in terms of weight. When used properly, they emphasize and clarify the content hierarchy. Each font style is also available as italics. Use the italic style only as an exception, e.g., for references in quotations or something similar.

![Image Name](assets/2_guidelines/3_typography/schriftschnitte.png)

### Font weights and CSS variables

| weight    | variable name                               | CSS value |
| --------- | ------------------------------------------- | --------- |
| extrabold | --telekom-typography-font-weight-extra-bold | 800       |
| bold      | --telekom-typography-font-weight-bold       | 700       |
| medium    | --telekom-typography-font-weight-medium     | 500       |
| regular   | --telekom-typography-font-weight-regular    | 400       |
| thin      | --telekom-typography-font-weight-thin       | 200       |

## Font formats for user interfaces

Scale uses a selected combination of font formats to create clear and focused interfaces. A selection from the following font formats is well suited for designing your content.

![Image Name](assets/2_guidelines/3_typography/font-formats-EN.png)

## Colors

When choosing text colors, it’s most important to consider legibility. The minimum contrast for small texts is 4.5 to 1.
Scale contains standard colors for texts, text links, and user feedback like error and success messages.
`,H=`## Language, style, and tone

You can find information on Telekom's style, language, and tone in the article [Brand-Specific Writing](https://www.brand-design.telekom.com/en/articles/brand-specific-writing/).
`;/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */const{addons:V}=__STORYBOOK_MODULE_PREVIEW_API__,Y={background:"none",border:0,padding:0,font:"inherit",color:"#029cfd",cursor:"pointer"},q="updateGlobals",K=()=>typeof window<"u"&&window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light",U=()=>{const s=W(),p=P().colorMode||K();let l=p==="light"?S:T;const o=p!=="light";let c=[],h=[],b=!1,r,x;const A=V.getChannel();function u(i){for(let t=0;t<l.tokens.length;t++)if(l.tokens[t].pathString===i)return l.tokens[t].path[3]?l.tokens[t].path[2]+" / "+l.tokens[t].path[3]:l.tokens[t].path[2]}function k(i){for(let t=0;t<l.tokens.length;t++)if(l.tokens[t].pathString===i)return l.tokens[t].value}function y(i){for(let t=0;t<h.length;t++){let g=h[t].split("/");if(g[0]===i)return g[1]}}function _(i){for(let t=0;t<l.tokens.length;t++){let a=l.tokens[t];if(a.pathString===i)return a}}function C(i){let t=[],a=[],g;i.map(n=>t.push(u(n)));for(let n=0;n<t.length;n++)t[n].includes("/")&&(a.length==0?(g=t[n].substr(0,t[n].indexOf("/")),a.push(t[n].substr(0,t[n].indexOf("/")))):g!==t[n].substr(0,t[n].indexOf("/"))&&(a.push(t[n].substr(0,t[n].indexOf("/"))),g=t[n].substr(0,t[n].indexOf("/"))));x=a}function $(i){let t=[];i.map(a=>{t.push(u(a))});for(let a=0;a<t.length;a++)if(!t[a].includes("/"))return!0}function F(){l=p==="light"?S:T}function L(){r.contrastChecks&&r.contrastChecks.map(i=>{c.push(i.path),h.push(i.path+"/"+i.level)})}function N(){c.length=0,h.length=0,b=!0}function d(i,t,a,g){return F(),r=_(i),r?e.createElement("tr",{style:{backgroundColor:"var(--telekom-color-background-canvas)"}},e.createElement("td",{style:{border:"none",verticalAlign:"top",width:"200px",padding:"4px 4px 4px 0"}},N(),b?L():null,r.contrastChecks?e.createElement("div",{style:{backgroundColor:`${r.value}`,padding:"var(--telekom-spacing-unit-x5)",marginTop:"var(--telekom-spacing-unit-x2)",marginBottom:"var(--telekom-spacing-unit-x2)",marginLeft:"var(--telekom-spacing-unit-x2)",border:`${o?"1px solid #38393b":"1px solid #f0f1f1"}`,borderRadius:"4px",minWidth:"380px",minHeight:"120px"}},e.createElement("div",{style:{color:`${k(c[0])}`,fontSize:"11px",fontWeight:500,paddingTop:"var(--telekom-spacing-unit-x1)",passingBottom:"var(--telekom-spacing-unit-x1)"}},s==="en"?"Recommended colors for text & icons":"Empfohlene Farben für Text & Icons"),$(c)?e.createElement("td",{style:{paddingRight:"var(--telekom-spacing-unit-x4)",border:"none",width:"140px"}},c.filter(n=>!u(n).includes("/")).map(n=>e.createElement("a",{href:`#${n}`},e.createElement("div",{style:{color:`${k(n)}`,fontSize:"13px",fontWeight:600}},u(n)," ("+y(n)+")")))):null,C(c),x?x.map((n,M)=>e.createElement("td",{style:{border:"none",paddingRight:"var(--telekom-spacing-unit-x4)",width:"200px"}},c.filter(m=>u(m).includes(`${x[M]}`)).map(m=>e.createElement("a",{href:`#${m}`},e.createElement("div",{style:{color:`${k(m)}`,fontSize:"13px",fontWeight:600}},u(m)," ("+y(m)+")"))))):null):e.createElement("div",{style:{backgroundColor:`${r.value}`,padding:"20px",marginTop:"4px",marginLeft:"8px",border:`${o?"1px solid #38393b":"1px solid #f0f1f1"}`,borderRadius:"4px",width:"380px",minHeight:"120px"}})),e.createElement("td",{style:{verticalAlign:"top",width:"100px",height:"inherit",border:"none"}},e.createElement("div",{style:{marginTop:"var(--telekom-spacing-unit-x2)",marginBottom:"var(--telekom-spacing-unit-x2)",width:"380px"}},e.createElement("div",null,e.createElement("span",{style:{fontWeight:"bolder",fontSize:"18px",color:"var(--telekom-color-text-and-icon-standard)"}},r.name)),e.createElement("div",null,e.createElement("span",{style:{fontSize:"14px",color:"var(--telekom-color-text-and-icon-standard)"}},s==="en"?a:t)))),e.createElement("td",{style:{verticalAlign:"top",border:"none",paddingTop:"var(--telekom-spacing-unit-x1)",paddingBottom:"var(--telekom-spacing-unit-x1)"}},e.createElement("div",{style:{fontWeight:"500",fontSize:"13px",color:"var(--telekom-color-text-and-icon-standard)",width:"330px",paddingLeft:"var(--telekom-spacing-unit-x2)"}},"css"),e.createElement("div",{style:{textAlign:"start",position:"relative",width:"320px",height:"30px",backgroundColor:`${o?"#38393b":"#f0f1f1"}`,marginLeft:"var(--telekom-spacing-unit-x2)"}},e.createElement("span",{style:{fontSize:"11px",lineHeight:"30px",padding:"var(--telekom-spacing-unit-x5)",color:`${o?"#fff":"#6A6A6A"}`},id:r.pathString},r.cssVariableName),e.createElement("div",{style:{margin:"0",position:"absolute",top:"50%",right:"5px",msTransform:"translateY(-50%)",transform:"translateY(-50%)"}},e.createElement("button",{id:`${r.cssVariableName}`,className:o?"color_token_copy-paste-button_dark":"color_token_copy-paste-button",style:{border:`${o?"1px solid #38393b":"1px solid #f0f1f1"}`,borderRadius:"4px",padding:"var(--telekom-spacing-unit-x1)",cursor:"pointer",backgroundColor:`${o?"#38393b":"#f0f1f1"}`},onClick:n=>{navigator.clipboard.writeText(n.target.id)}},e.createElement("scale-icon-action-copy-paste",{size:15,"accessibility-title":"copy-paste",style:{pointerEvents:"none"}})))),e.createElement("div",{style:{paddingTop:"var(--telekom-spacing-unit-x1)",paddingLeft:"var(--telekom-spacing-unit-x2)",fontWeight:"500",fontSize:"13px",color:"var(--telekom-color-text-and-icon-standard)"}},"js"),e.createElement("div",{style:{textAlign:"start",position:"relative",width:"320px",height:"30px",backgroundColor:`${o?"#38393b":"#f0f1f1"}`,marginLeft:"var(--telekom-spacing-unit-x2)"}},e.createElement("span",{style:{fontSize:"11px",lineHeight:"30px",padding:"var(--telekom-spacing-unit-x5)",color:`${o?"#fff":"#6A6A6A"}`},id:r.pathString},r.jsPathName),e.createElement("div",{style:{margin:"0",position:"absolute",top:"50%",right:"5px",msTransform:"translateY(-50%)",transform:"translateY(-50%)"}},e.createElement("button",{id:`${r.jsPathName}`,className:o?"color_token_copy-paste-button_dark":"color_token_copy-paste-button",style:{border:`${o?"1px solid #38393b":"1px solid #f0f1f1"}`,borderRadius:"4px",padding:"var(--telekom-spacing-unit-x1)",cursor:"pointer",backgroundColor:`${o?"#38393b":"#f0f1f1"}`},onClick:n=>{navigator.clipboard.writeText(n.target.id)}},e.createElement("scale-icon-action-copy-paste",{size:15,"accessibility-title":"copy-paste",style:{pointerEvents:"none"}})))),e.createElement("div",{style:{paddingTop:"var(--telekom-spacing-unit-x1)",paddingLeft:"var(--telekom-spacing-unit-x2)",fontWeight:500,fontSize:"13px",color:"var(--telekom-color-text-and-icon-standard)"}},"hex"),e.createElement("div",{style:{textAlign:"start",position:"relative",width:"320px",height:"30px",backgroundColor:`${o?"#38393b":"#f0f1f1"}`,marginLeft:"var(--telekom-spacing-unit-x2)"}},e.createElement("span",{style:{fontSize:"11px",lineHeight:"30px",padding:"var(--telekom-spacing-unit-x5)",color:`${o?"#fff":"#6A6A6A"}`},id:r.pathString},r.value)))):null}function v(){return e.createElement("thead",null,e.createElement("tr",null,e.createElement("th",{style:{textAlign:"left",color:`${o?"#fff":"#6A6A6A"}`,fontSize:"13px",borderColor:"var(--telekom-color-background-canvas)",borderBottom:`${o?"1px solid hsla(0, 0%, 100%, 36%)":"1px solid #E7E8E9"}`,borderRight:`${o?"1px solid hsla(0, 0%, 100%, 36%)":"1px solid #E7E8E9"}`,paddingTop:"var(--telekom-spacing-unit-x1)",paddingRight:"var(--telekom-spacing-unit-x2)",paddingBottom:"var(--telekom-spacing-unit-x1)",paddingLeft:"var(--telekom-spacing-unit-x2)"}},"Example"),e.createElement("th",{style:{textAlign:"left",color:`${o?"#fff":"#6A6A6A"}`,fontSize:"13px",borderColor:"var(--telekom-color-background-canvas)",borderBottom:`${o?"1px solid hsla(0, 0%, 100%, 36%)":"1px solid #E7E8E9"}`,borderRight:`${o?"1px solid hsla(0, 0%, 100%, 36%)":"1px solid #E7E8E9"}`,paddingTop:"var(--telekom-spacing-unit-x1)",paddingRight:"var(--telekom-spacing-unit-x2)",paddingBottom:"var(--telekom-spacing-unit-x1)",paddingLeft:"var(--telekom-spacing-unit-x2)"}},"Description"),e.createElement("th",{style:{textAlign:"left",color:`${o?"#fff":"#6A6A6A"}`,fontSize:"13px",borderColor:"var(--telekom-color-background-canvas)",borderBottom:`${o?"1px solid hsla(0, 0%, 100%, 36%)":"1px solid #E7E8E9"}`,paddingTop:"var(--telekom-spacing-unit-x1)",paddingRight:"var(--telekom-spacing-unit-x2)",paddingBottom:"var(--telekom-spacing-unit-x1)",paddingLeft:"var(--telekom-spacing-unit-x2)",width:"342px"}},"Token")))}function w(i,t){return e.createElement("div",{style:{marginTop:"var(--telekom-spacing-unit-x12)",marginBottom:"var(--telekom-spacing-unit-x6)",fontWeight:800,fontSize:"32px",color:"var(--telekom-color-text-and-icon-standard)",paddingLeft:"var(--telekom-spacing-unit-x2)"}},s==="en"?t:i)}function I(){return s==="en"?`To the ${o?"light":"dark"} mode color palette`:`Zur Farbpalette des ${o?"Light":"Dark"} Modes`}function B(){const i=o?"light":"dark";A.emit(q,{globals:{colorMode:i}})}return e.createElement(e.Fragment,null,e.createElement("div",null,e.createElement(E,null,s==="en"?G:O),e.createElement("button",{type:"button",style:{...Y},onClick:()=>{B()}},I()),e.createElement("div",null,e.createElement("table",{style:{backgroundColor:`${o?"#000":"#fff"}`}},e.createElement("div",null,w("Textfarben Standard","Textcolor Standard"),v(),e.createElement("tbody",null,d("color.text-&-icon.standard","Für alle Standard Texte.","For all standard texts."),d("color.text-&-icon.additional","Für Texte mit ergänzenden Informationen.","For texts with additional information."),d("color.text-&-icon.disabled","Nur für Texte im disabled State.","Only for texts in disabled state.")),w("Textfarbe Funktion","Textcolor Function"),v(),e.createElement("tbody",null,d("color.text-&-icon.link.standard","Für unterstützende Informationen sowie für Funktionen wie synchronisieren, sortieren und hinzufügen.","For supporting information as well as for functions like synchronize, sort and add."),d("color.text-&-icon.functional.success","Bestätigt eine erfolgreich durchgeführte Aktion oder für Funktion wie senden, anrufen und aktivieren.",""),d("color.text-&-icon.functional.danger","Für Fehlermeldungen oder Funktionen wie beenden und löschen.","Confirms a successfully performed action or for function like send, call and activate."),d("color.text-&-icon.functional.warning","Für Warnungen vor möglicherweise unerwünschten Ergebnissen.","For warnings of potentially undesirable results."),d("color.text-&-icon.functional.informational","Für unterstützende Informationen.","For supporting information."))))),e.createElement(E,null,s==="en"?H:j)))};function z(s){return f.jsxs(f.Fragment,{children:[f.jsx(R,{title:"Guidelines/Typography"}),`
`,f.jsx(U,{})]})}function ne(s={}){const{wrapper:p}={...D(),...s.components};return p?f.jsx(p,{...s,children:f.jsx(z,{...s})}):z()}export{ne as default};
