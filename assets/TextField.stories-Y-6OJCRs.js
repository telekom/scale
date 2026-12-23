import{w as e,s as J}from"./vue-Bqnjz1mc.js";/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */const m=J("scale-text-field"),K={title:"Components/Text Field",component:m},N=(B,{argTypes:G})=>({components:{ScaleTextField:m},props:{label:String,...m.props},template:`
  <div style="padding: 20px 0 20px 0;">
    <ScaleTextField
      :name="name"
      :type="type"
      :input-mode-type="inputModeType"
      :label="label"
      :helper-text="helperText"
      :invalid="invalid"
      :variant="variant"
      :max-length="maxLength"
      :min-length="minLength"
      :max="max"
      :min="min"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      :required="required"
      :counter="counter"
      :value="value"
      :aria-detailed-id="ariaDetailedId"
      :input-id="inputId"
      :input-autofocus="inputAutofocus"
      :input-autocomplete="inputAutocomplete"
      :experimental-controlled="experimentalControlled"
      :hide-label-visually="hideLabelVisually"
    ></ScaleTextField>
    </div>
  `}),r=(B,{argTypes:G})=>({components:{ScaleTextField:m},props:{label:String,...m.props},template:`
    <ScaleTextField
      :name="name"
      :type="type"
      :input-mode-type="inputModeType"
      :label="label"
      :helper-text="helperText"
      :invalid="invalid"
      :variant="variant"
      :max-length="maxLength"
      :min-length="minLength"
      :max="max"
      :min="min"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      :required="required"
      :counter="counter"
      :value="value"
      :input-id="inputId"
      :input-autofocus="inputAutofocus"
      :input-autocomplete="inputAutocomplete"
      :experimental-controlled="experimentalControlled"
    ></ScaleTextField>
  `}),a={name:"Standard",args:{label:"An input"},render:e(N)},t={name:"Text With Events",args:{label:"Text With Events"},render:e(r)},n={name:"Placeholder",args:{label:"Placeholder",placeholder:"this is the placeholder"},render:e(r)},s={name:"Helper Text",args:{label:"Helper Text",helperText:"Make sure to fill this"},render:e(r)},l={name:"With Error",args:{label:"With Error",invalid:!0,helperText:"Something is wrong"},render:e(r)},o={name:"With Warning",args:{label:"With Warning",variant:"warning",helperText:"Something with warning"},render:e(r)},i={name:"With Success",args:{label:"With Success",variant:"success",helperText:"Something is successful"},render:e(r)},c={name:"Disabled",args:{label:"Disabled",disabled:!0},render:e(r)},d={name:"Read Only",args:{label:"Read only",readonly:!0,value:"This cannot be changed"},render:e(r)},p={name:"Max Length With Counter",args:{label:"Max Length With Counter",maxLength:10,counter:!0},render:e(r)};var u,h,g;a.parameters={...a.parameters,docs:{...(u=a.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: 'Standard',
  args: {
    label: 'An input'
  },
  render: withArgs(Template)
}`,...(g=(h=a.parameters)==null?void 0:h.docs)==null?void 0:g.source}}};var S,x,T;t.parameters={...t.parameters,docs:{...(S=t.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'Text With Events',
  args: {
    label: 'Text With Events'
  },
  render: withArgs(StorySectionsTemplate)
}`,...(T=(x=t.parameters)==null?void 0:x.docs)==null?void 0:T.source}}};var b,y,W;n.parameters={...n.parameters,docs:{...(b=n.parameters)==null?void 0:b.docs,source:{originalSource:`{
  name: 'Placeholder',
  args: {
    label: 'Placeholder',
    placeholder: 'this is the placeholder'
  },
  render: withArgs(StorySectionsTemplate)
}`,...(W=(y=n.parameters)==null?void 0:y.docs)==null?void 0:W.source}}};var v,w,A;s.parameters={...s.parameters,docs:{...(v=s.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: 'Helper Text',
  args: {
    label: 'Helper Text',
    helperText: 'Make sure to fill this'
  },
  render: withArgs(StorySectionsTemplate)
}`,...(A=(w=s.parameters)==null?void 0:w.docs)==null?void 0:A.source}}};var f,E,L;l.parameters={...l.parameters,docs:{...(f=l.parameters)==null?void 0:f.docs,source:{originalSource:`{
  name: 'With Error',
  args: {
    label: 'With Error',
    invalid: true,
    helperText: 'Something is wrong'
  },
  render: withArgs(StorySectionsTemplate)
}`,...(L=(E=l.parameters)==null?void 0:E.docs)==null?void 0:L.source}}};var M,C,D;o.parameters={...o.parameters,docs:{...(M=o.parameters)==null?void 0:M.docs,source:{originalSource:`{
  name: 'With Warning',
  args: {
    label: 'With Warning',
    variant: 'warning',
    helperText: 'Something with warning'
  },
  render: withArgs(StorySectionsTemplate)
}`,...(D=(C=o.parameters)==null?void 0:C.docs)==null?void 0:D.source}}};var P,F,H;i.parameters={...i.parameters,docs:{...(P=i.parameters)==null?void 0:P.docs,source:{originalSource:`{
  name: 'With Success',
  args: {
    label: 'With Success',
    variant: 'success',
    helperText: 'Something is successful'
  },
  render: withArgs(StorySectionsTemplate)
}`,...(H=(F=i.parameters)==null?void 0:F.docs)==null?void 0:H.source}}};var O,R,_;c.parameters={...c.parameters,docs:{...(O=c.parameters)==null?void 0:O.docs,source:{originalSource:`{
  name: 'Disabled',
  args: {
    label: 'Disabled',
    disabled: true
  },
  render: withArgs(StorySectionsTemplate)
}`,...(_=(R=c.parameters)==null?void 0:R.docs)==null?void 0:_.source}}};var q,I,j;d.parameters={...d.parameters,docs:{...(q=d.parameters)==null?void 0:q.docs,source:{originalSource:`{
  name: 'Read Only',
  args: {
    label: 'Read only',
    readonly: true,
    value: 'This cannot be changed'
  },
  render: withArgs(StorySectionsTemplate)
}`,...(j=(I=d.parameters)==null?void 0:I.docs)==null?void 0:j.source}}};var k,z,V;p.parameters={...p.parameters,docs:{...(k=p.parameters)==null?void 0:k.docs,source:{originalSource:`{
  name: 'Max Length With Counter',
  args: {
    label: 'Max Length With Counter',
    maxLength: 10,
    counter: true
  },
  render: withArgs(StorySectionsTemplate)
}`,...(V=(z=p.parameters)==null?void 0:z.docs)==null?void 0:V.source}}};const Q=["Standard","TextWithEvents","Placeholder","HelperText","WithError","WithWarning","WithSuccess","Disabled","ReadOnly","MaxLengthWithCounter"],X=Object.freeze(Object.defineProperty({__proto__:null,Disabled:c,HelperText:s,MaxLengthWithCounter:p,Placeholder:n,ReadOnly:d,Standard:a,TextWithEvents:t,WithError:l,WithSuccess:i,WithWarning:o,__namedExportsOrder:Q,default:K},Symbol.toStringTag,{value:"Module"}));export{c as D,s as H,p as M,n as P,d as R,X as S,t as T,l as W,a,o as b,i as c};
