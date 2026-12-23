import{w as e,s as D}from"./vue-Bqnjz1mc.js";/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */const A=D("scale-combobox",{props:{allowCustom:{type:Boolean,default:!0}}}),W={title:"Components/Combobox",component:A,args:{allowCustom:!0,helperText:""}},o=()=>({components:{ScaleCombobox:A},template:`
      <div style="padding: 20px 0;">
        <scale-combobox
          :label="label"
          :placeholder="placeholder"
          :helper-text="helperText"
          :value="value"
          :disabled="disabled"
          :invalid="invalid"
          :required="required"
          :allow-custom="allowCustom"
          :options.prop="Array.isArray(options) ? options : []"
          :filterFunction.prop="filterFunction || null"
        ></scale-combobox>
      </div>
    `}),a={name:"Standard",args:{label:"Select a framework",placeholder:"Type or select...",options:["React","Vue","Angular","Svelte","Ember"],value:""},render:e(o)},r={name:"With Helper Text",args:{label:"Choose a color",placeholder:"Select a color...",helperText:"Choose from available colors or enter a custom color code",options:["Red","Blue","Green","Yellow","Purple","Orange"],value:""},render:e(o)},t={name:"Invalid",args:{label:"Email provider",placeholder:"Select or enter...",invalid:!0,helperText:"Please select a valid option",options:["gmail.com","outlook.com","yahoo.com","icloud.com"],value:""},render:e(o)},l={name:"Disabled",args:{label:"Disabled field",placeholder:"This is disabled",disabled:!0,options:["Option 1","Option 2","Option 3"],value:"Option 1"},render:e(o)},n={name:"No Custom Values",args:{label:"Select a country",placeholder:"Choose a country...",allowCustom:!1,options:["United States","United Kingdom","Germany","France","Spain"],value:""},render:e(o)},s={name:"Custom Filter",args:{label:"Select a programming language",placeholder:"Type to filter by prefix...",options:["JavaScript","Java","Python","PHP","TypeScript","Rust","Go"],value:"",filterFunction:(P,F)=>P.toLowerCase().startsWith(F.toLowerCase())},render:e(o)};var i,c,p;a.parameters={...a.parameters,docs:{...(i=a.parameters)==null?void 0:i.docs,source:{originalSource:`{
  name: 'Standard',
  args: {
    label: 'Select a framework',
    placeholder: 'Type or select...',
    options: ['React', 'Vue', 'Angular', 'Svelte', 'Ember'],
    value: ''
  },
  render: withArgs(Template)
}`,...(p=(c=a.parameters)==null?void 0:c.docs)==null?void 0:p.source}}};var d,m,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'With Helper Text',
  args: {
    label: 'Choose a color',
    placeholder: 'Select a color...',
    helperText: 'Choose from available colors or enter a custom color code',
    options: ['Red', 'Blue', 'Green', 'Yellow', 'Purple', 'Orange'],
    value: ''
  },
  render: withArgs(Template)
}`,...(u=(m=r.parameters)==null?void 0:m.docs)==null?void 0:u.source}}};var h,b,g;t.parameters={...t.parameters,docs:{...(h=t.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: 'Invalid',
  args: {
    label: 'Email provider',
    placeholder: 'Select or enter...',
    invalid: true,
    helperText: 'Please select a valid option',
    options: ['gmail.com', 'outlook.com', 'yahoo.com', 'icloud.com'],
    value: ''
  },
  render: withArgs(Template)
}`,...(g=(b=t.parameters)==null?void 0:b.docs)==null?void 0:g.source}}};var v,S,C;l.parameters={...l.parameters,docs:{...(v=l.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: 'Disabled',
  args: {
    label: 'Disabled field',
    placeholder: 'This is disabled',
    disabled: true,
    options: ['Option 1', 'Option 2', 'Option 3'],
    value: 'Option 1'
  },
  render: withArgs(Template)
}`,...(C=(S=l.parameters)==null?void 0:S.docs)==null?void 0:C.source}}};var y,T,w;n.parameters={...n.parameters,docs:{...(y=n.parameters)==null?void 0:y.docs,source:{originalSource:`{
  name: 'No Custom Values',
  args: {
    label: 'Select a country',
    placeholder: 'Choose a country...',
    allowCustom: false,
    options: ['United States', 'United Kingdom', 'Germany', 'France', 'Spain'],
    value: ''
  },
  render: withArgs(Template)
}`,...(w=(T=n.parameters)==null?void 0:T.docs)==null?void 0:w.source}}};var f,x,O;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`{
  name: 'Custom Filter',
  args: {
    label: 'Select a programming language',
    placeholder: 'Type to filter by prefix...',
    options: ['JavaScript', 'Java', 'Python', 'PHP', 'TypeScript', 'Rust', 'Go'],
    value: '',
    filterFunction: (option, query) => {
      // Match only if the option starts with the query (case-insensitive)
      return option.toLowerCase().startsWith(query.toLowerCase());
    }
  },
  render: withArgs(Template)
}`,...(O=(x=s.parameters)==null?void 0:x.docs)==null?void 0:O.source}}};const _=["Standard","WithHelperText","Invalid","Disabled","NoCustomValues","CustomFilter"],H=Object.freeze(Object.defineProperty({__proto__:null,CustomFilter:s,Disabled:l,Invalid:t,NoCustomValues:n,Standard:a,WithHelperText:r,__namedExportsOrder:_,default:W},Symbol.toStringTag,{value:"Module"}));export{s as C,l as D,t as I,n as N,H as S,r as W,a};
