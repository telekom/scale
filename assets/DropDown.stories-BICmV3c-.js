import{w as e,s as I}from"./vue-Bqnjz1mc.js";/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */const c=I("scale-dropdown"),f={title:"Deprecated Components/Dropdown",component:c},r=(_,{argTypes:z})=>({components:{ScaleDropDown:c},props:c.props,template:`
    <scale-dropdown
      :name="name"
      :label="label"
      :helper-text="helperText"
      :invalid="invalid"
      :variant="variant"
      :disabled="disabled"
      :required="required"
      :value="value"
      :input-id="inputId"
      :visible-size="visibleSize"
      :controlled="controlled"
    >
      <option value="1">Category 1</option>
      <optgroup label="Category Group">
        <option value="2">Category 2</option>
      </optgroup>
      <optgroup label="Category Group 2">
        <option value="3">Category 3</option>
      </optgroup>
      <scale-icon-content-calendar v-if="label === 'With Custom Icon'" slot="icon" size="20"></scale-icon-content-calendar>
    </scale-dropdown>
  `}),a={name:"Standard",args:{label:"Select"},render:e(r)},n={name:"Disabled",args:{label:"Disabled",disabled:!0},render:e(r)},s={name:"Error",args:{label:"Error",invalid:!0,helperText:"Something went wrong..."},render:e(r)},o={name:"Success",args:{label:"Success",variant:"success",helperText:"Something went successful..."},render:e(r)},t={name:"Warning",args:{label:"Warning",variant:"warning",helperText:"Something with warning..."},render:e(r)},l={name:"With Custom Icon",args:{label:"With Custom Icon"},render:e(r)};var i,p,d;a.parameters={...a.parameters,docs:{...(i=a.parameters)==null?void 0:i.docs,source:{originalSource:`{
  name: 'Standard',
  args: {
    label: 'Select'
  },
  render: withArgs(Template)
}`,...(d=(p=a.parameters)==null?void 0:p.docs)==null?void 0:d.source}}};var m,u,g;n.parameters={...n.parameters,docs:{...(m=n.parameters)==null?void 0:m.docs,source:{originalSource:`{
  name: 'Disabled',
  args: {
    label: 'Disabled',
    disabled: true
  },
  render: withArgs(Template)
}`,...(g=(u=n.parameters)==null?void 0:u.docs)==null?void 0:g.source}}};var b,h,S;s.parameters={...s.parameters,docs:{...(b=s.parameters)==null?void 0:b.docs,source:{originalSource:`{
  name: 'Error',
  args: {
    label: 'Error',
    invalid: true,
    helperText: 'Something went wrong...'
  },
  render: withArgs(Template)
}`,...(S=(h=s.parameters)==null?void 0:h.docs)==null?void 0:S.source}}};var w,v,T;o.parameters={...o.parameters,docs:{...(w=o.parameters)==null?void 0:w.docs,source:{originalSource:`{
  name: 'Success',
  args: {
    label: 'Success',
    variant: 'success',
    helperText: 'Something went successful...'
  },
  render: withArgs(Template)
}`,...(T=(v=o.parameters)==null?void 0:v.docs)==null?void 0:T.source}}};var C,W,D;t.parameters={...t.parameters,docs:{...(C=t.parameters)==null?void 0:C.docs,source:{originalSource:`{
  name: 'Warning',
  args: {
    label: 'Warning',
    variant: 'warning',
    helperText: 'Something with warning...'
  },
  render: withArgs(Template)
}`,...(D=(W=t.parameters)==null?void 0:W.docs)==null?void 0:D.source}}};var x,y,E;l.parameters={...l.parameters,docs:{...(x=l.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: 'With Custom Icon',
  args: {
    label: 'With Custom Icon'
  },
  render: withArgs(Template)
}`,...(E=(y=l.parameters)==null?void 0:y.docs)==null?void 0:E.source}}};const A=["Standard","Disabled","Error","Success","Warning","WithCustomIcon"],j=Object.freeze(Object.defineProperty({__proto__:null,Disabled:n,Error:s,Standard:a,Success:o,Warning:t,WithCustomIcon:l,__namedExportsOrder:A,default:f},Symbol.toStringTag,{value:"Module"}));export{n as D,s as E,j as S,t as W,a,o as b,l as c};
