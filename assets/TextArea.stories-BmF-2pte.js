import{w as e,s as _}from"./vue-Bqnjz1mc.js";/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */const i=_("scale-textarea"),z={title:"Components/Text Area",component:i},r=(k,{argTypes:q})=>({components:{ScaleTextArea:i},props:i.props,template:`
    <ScaleTextArea
      :name="name"
      :label="label"
      :rows="rows"
      :cols="cols"
      :helper-text="helperText"
      :invalid="invalid"
      :min-length="minLength"
      :max-length="maxLength"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      :required="required"
      :counter="counter"
      :resize="resize"
      :value="value"
      :input-id="inputId"
      :transparent="transparent"
      :input-autofocus="inputAutofocus"
      :status="status"
      :variant="variant"
    ></ScaleTextArea>
  `}),a={name:"Standard",args:{label:"Textarea",rows:3,resize:"vertical"},render:e(r)},n={name:"Placeholder",args:{label:"Placeholder",placeholder:"this is the placeholder"},render:e(r)},s={name:"Helper Text",args:{helperText:"Make sure to fill this",label:"Helper Text"},render:e(r)},t={name:"With Error",args:{label:"With Error",invalid:!0,helperText:"Something is wrong"},render:e(r)},o={name:"Disabled",args:{label:"Disabled",disabled:!0},render:e(r)},l={name:"Read Only",args:{label:"Read only",readonly:!0,value:"This cannot be changed"},render:e(r)},d={name:"Max Length With Counter",args:{label:"Max Length With Counter",maxLength:10,counter:!0},render:e(r)},c={name:"More rows",args:{label:"More rows",rows:10},render:e(r)};var p,m,u;a.parameters={...a.parameters,docs:{...(p=a.parameters)==null?void 0:p.docs,source:{originalSource:`{
  name: 'Standard',
  args: {
    label: 'Textarea',
    rows: 3,
    resize: 'vertical'
  },
  render: withArgs(Template)
}`,...(u=(m=a.parameters)==null?void 0:m.docs)==null?void 0:u.source}}};var h,g,b;n.parameters={...n.parameters,docs:{...(h=n.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: 'Placeholder',
  args: {
    label: 'Placeholder',
    placeholder: 'this is the placeholder'
  },
  render: withArgs(Template)
}`,...(b=(g=n.parameters)==null?void 0:g.docs)==null?void 0:b.source}}};var x,T,w;s.parameters={...s.parameters,docs:{...(x=s.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: 'Helper Text',
  args: {
    helperText: 'Make sure to fill this',
    label: 'Helper Text'
  },
  render: withArgs(Template)
}`,...(w=(T=s.parameters)==null?void 0:T.docs)==null?void 0:w.source}}};var S,M,A;t.parameters={...t.parameters,docs:{...(S=t.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'With Error',
  args: {
    label: 'With Error',
    invalid: true,
    helperText: 'Something is wrong'
  },
  render: withArgs(Template)
}`,...(A=(M=t.parameters)==null?void 0:M.docs)==null?void 0:A.source}}};var v,y,W;o.parameters={...o.parameters,docs:{...(v=o.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: 'Disabled',
  args: {
    label: 'Disabled',
    disabled: true
  },
  render: withArgs(Template)
}`,...(W=(y=o.parameters)==null?void 0:y.docs)==null?void 0:W.source}}};var L,R,f;l.parameters={...l.parameters,docs:{...(L=l.parameters)==null?void 0:L.docs,source:{originalSource:`{
  name: 'Read Only',
  args: {
    label: 'Read only',
    readonly: true,
    value: 'This cannot be changed'
  },
  render: withArgs(Template)
}`,...(f=(R=l.parameters)==null?void 0:R.docs)==null?void 0:f.source}}};var C,P,D;d.parameters={...d.parameters,docs:{...(C=d.parameters)==null?void 0:C.docs,source:{originalSource:`{
  name: 'Max Length With Counter',
  args: {
    label: 'Max Length With Counter',
    maxLength: 10,
    counter: true
  },
  render: withArgs(Template)
}`,...(D=(P=d.parameters)==null?void 0:P.docs)==null?void 0:D.source}}};var E,H,O;c.parameters={...c.parameters,docs:{...(E=c.parameters)==null?void 0:E.docs,source:{originalSource:`{
  name: 'More rows',
  args: {
    label: 'More rows',
    rows: 10
  },
  render: withArgs(Template)
}`,...(O=(H=c.parameters)==null?void 0:H.docs)==null?void 0:O.source}}};const j=["Standard","Placeholder","HelperText","WithError","Disabled","ReadOnly","MaxLengthWithCounter","MoreRows"],B=Object.freeze(Object.defineProperty({__proto__:null,Disabled:o,HelperText:s,MaxLengthWithCounter:d,MoreRows:c,Placeholder:n,ReadOnly:l,Standard:a,WithError:t,__namedExportsOrder:j,default:z},Symbol.toStringTag,{value:"Module"}));export{o as D,s as H,d as M,n as P,l as R,B as S,t as W,a,c as b};
