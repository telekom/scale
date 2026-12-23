import{w as e,s as j}from"./vue-Bqnjz1mc.js";/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */const O=j("scale-checkbox"),q={title:"Components/Checkbox",component:O,argTypes:{status:{description:"DEPRECATED - invalid should replace status"}}},a=(z,{argTypes:R})=>({props:{label:String,...O.props},template:`
    <scale-checkbox
      :name="name"
      :label="label"
      :helper-text="helperText"
      :invalid="invalid"
      :disabled="disabled"
      :checked="checked"
      :indeterminate="indeterminate"
      :value="value"
      :input-id="inputId"
      :required="required"
      :hide-label="hideLabel"
      :status="status"
      :styles="styles"
    ></scale-checkbox>
  `}),r={name:"Standard",args:{label:"Checkbox"},render:e(a)},s={name:"Standard Disabled",args:{label:"Standard Disabled",disabled:!0},render:e(a)},t={name:"Selected",args:{label:"Selected",checked:!0},render:e(a)},n={name:"Selected Disabled",args:{label:"Selected Disabled",checked:!0,disabled:!0},render:e(a)},l={name:"Indeterminate",args:{label:"Indeterminate",indeterminate:!0},render:e(a)},d={name:"Helper Text",args:{label:"Helper Text",helperText:"Make sure to check this"},render:e(a)},c={name:"Error",args:{label:"Standard with error",invalid:!0,helperText:"This is the error message"},render:e(a)},o={name:"Custom Label",args:{},render:e(()=>({template:`
        <scale-checkbox>
          <span style="display: flex; align-items: center">
            Custom label &nbsp;<scale-icon-alert-imprint-dataprivacy></scale-icon-alert-imprint-dataprivacy>
          </span>
        </scale-checkbox>
      `}))};var i,m,p;r.parameters={...r.parameters,docs:{...(i=r.parameters)==null?void 0:i.docs,source:{originalSource:`{
  name: 'Standard',
  args: {
    label: 'Checkbox'
  },
  render: withArgs(Template)
}`,...(p=(m=r.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};var b,u,h;s.parameters={...s.parameters,docs:{...(b=s.parameters)==null?void 0:b.docs,source:{originalSource:`{
  name: 'Standard Disabled',
  args: {
    label: 'Standard Disabled',
    disabled: true
  },
  render: withArgs(Template)
}`,...(h=(u=s.parameters)==null?void 0:u.docs)==null?void 0:h.source}}};var g,S,x;t.parameters={...t.parameters,docs:{...(g=t.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: 'Selected',
  args: {
    label: 'Selected',
    checked: true
  },
  render: withArgs(Template)
}`,...(x=(S=t.parameters)==null?void 0:S.docs)==null?void 0:x.source}}};var T,k,C;n.parameters={...n.parameters,docs:{...(T=n.parameters)==null?void 0:T.docs,source:{originalSource:`{
  name: 'Selected Disabled',
  args: {
    label: 'Selected Disabled',
    checked: true,
    disabled: true
  },
  render: withArgs(Template)
}`,...(C=(k=n.parameters)==null?void 0:k.docs)==null?void 0:C.source}}};var y,D,v;l.parameters={...l.parameters,docs:{...(y=l.parameters)==null?void 0:y.docs,source:{originalSource:`{
  name: 'Indeterminate',
  args: {
    label: 'Indeterminate',
    indeterminate: true
  },
  render: withArgs(Template)
}`,...(v=(D=l.parameters)==null?void 0:D.docs)==null?void 0:v.source}}};var w,A,E;d.parameters={...d.parameters,docs:{...(w=d.parameters)==null?void 0:w.docs,source:{originalSource:`{
  name: 'Helper Text',
  args: {
    label: 'Helper Text',
    helperText: 'Make sure to check this'
  },
  render: withArgs(Template)
}`,...(E=(A=d.parameters)==null?void 0:A.docs)==null?void 0:E.source}}};var I,H,_;c.parameters={...c.parameters,docs:{...(I=c.parameters)==null?void 0:I.docs,source:{originalSource:`{
  name: 'Error',
  args: {
    label: 'Standard with error',
    invalid: true,
    helperText: 'This is the error message'
  },
  render: withArgs(Template)
}`,...(_=(H=c.parameters)==null?void 0:H.docs)==null?void 0:_.source}}};var f,L,M;o.parameters={...o.parameters,docs:{...(f=o.parameters)==null?void 0:f.docs,source:{originalSource:`{
  name: 'Custom Label',
  args: {},
  render: withArgs(() => ({
    template: \`
        <scale-checkbox>
          <span style="display: flex; align-items: center">
            Custom label &nbsp;<scale-icon-alert-imprint-dataprivacy></scale-icon-alert-imprint-dataprivacy>
          </span>
        </scale-checkbox>
      \`
  }))
}`,...(M=(L=o.parameters)==null?void 0:L.docs)==null?void 0:M.source}}};const P=["Standard","StandardDisabled","Selected","SelectedDisabled","Indeterminate","HelperText","Error","CustomLabel"],F=Object.freeze(Object.defineProperty({__proto__:null,CustomLabel:o,Error:c,HelperText:d,Indeterminate:l,Selected:t,SelectedDisabled:n,Standard:r,StandardDisabled:s,__namedExportsOrder:P,default:q},Symbol.toStringTag,{value:"Module"}));export{o as C,c as E,d as H,l as I,F as S,r as a,s as b,t as c,n as d};
