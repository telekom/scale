import{w as s,s as S}from"./vue-Bqnjz1mc.js";/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */const t=S("scale-pagination",{props:{size:{type:String,default:"large"}}}),b={title:"Components/Pagination",component:t,argTypes:{styles:{control:!1}}},n=(P,{argTypes:E})=>({components:{ScalePagination:t},props:{...t.props},template:`
    <scale-pagination
    :hide-borders="hideBorders"
    :hide-border="hideBorder"
    :page-size="pageSize"
    :start-element="startElement"
    :total-elements="totalElements"
    :aria-label-first-page="ariaLabelFirstPage"
    :aria-label-last-page="ariaLabelLastPage"
    :aria-label-previous-page="ariaLabelPreviousPage"
    :aria-label-next-page="ariaLabelNextPage"
    :styles="styles"
  >
  </scale-pagination>
        `}),e={name:"Standard",args:{pageSize:10,startElement:100,totalElements:200},render:s(n)},a={name:"Hidden Borders",args:{pageSize:5,startElement:100,totalElements:200,hideBorder:!0},render:s(n)},r={name:"Translated Aria Labels",args:{pageSize:10,startElement:100,totalElements:200,ariaLabelFirstPage:"Zur ersten Seite",ariaLabelLastPage:"Zur letzten Seite",ariaLabelPreviousPage:"Zur vorigen Seite",ariaLabelNextPage:"Zur nächsten Seite"},render:s(n)};var i,o,l;e.parameters={...e.parameters,docs:{...(i=e.parameters)==null?void 0:i.docs,source:{originalSource:`{
  name: 'Standard',
  args: {
    pageSize: 10,
    startElement: 100,
    totalElements: 200
  },
  render: withArgs(Template)
}`,...(l=(o=e.parameters)==null?void 0:o.docs)==null?void 0:l.source}}};var d,g,p;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'Hidden Borders',
  args: {
    pageSize: 5,
    startElement: 100,
    totalElements: 200,
    hideBorder: true
  },
  render: withArgs(Template)
}`,...(p=(g=a.parameters)==null?void 0:g.docs)==null?void 0:p.source}}};var m,c,u;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
  name: 'Translated Aria Labels',
  args: {
    pageSize: 10,
    startElement: 100,
    totalElements: 200,
    ariaLabelFirstPage: 'Zur ersten Seite',
    ariaLabelLastPage: 'Zur letzten Seite',
    ariaLabelPreviousPage: 'Zur vorigen Seite',
    ariaLabelNextPage: 'Zur nächsten Seite'
  },
  render: withArgs(Template)
}`,...(u=(c=r.parameters)==null?void 0:c.docs)==null?void 0:u.source}}};const L=["Standard","HiddenBorders","TranslatedAriaLabels"],z=Object.freeze(Object.defineProperty({__proto__:null,HiddenBorders:a,Standard:e,TranslatedAriaLabels:r,__namedExportsOrder:L,default:b},Symbol.toStringTag,{value:"Module"}));export{a as H,z as S,r as T,e as a};
