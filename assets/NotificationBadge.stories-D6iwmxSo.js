import{w as s,s as A}from"./vue-Bqnjz1mc.js";/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */const o=A("scale-notification-badge"),B={title:"Components/Notification Badge",component:o,argTypes:{}},c=(w,{argTypes:_})=>({props:{label:String,...o.props},template:`
    <scale-notification-badge
      :type="type"
      :label="label"
    ><scale-icon-user-file-user></scale-icon-user-file-user></scale-notification-badge>
  `}),L=(w,{argTypes:_})=>({props:{label:String,...o.props},template:`
    <scale-notification-badge
      :type="type"
      :label="label"
      :max-characters="maxCharacters"
      :click-handler="clickHandler"
    ><b>Service</b></scale-notification-badge>
  `}),e={name:"Standard",args:{},render:s(c)},a={name:"Icon",args:{type:"icon"},render:s(c)},r={name:"Text",args:{type:"text"},render:s(L)},t={name:"Label icon",args:{type:"icon",label:"1000000"},render:s(c)},n={name:"Label text",args:{type:"text",label:"1000"},render:s(L)};var l,i,p;e.parameters={...e.parameters,docs:{...(l=e.parameters)==null?void 0:l.docs,source:{originalSource:`{
  name: 'Standard',
  args: {},
  render: withArgs(IconTemplate)
}`,...(p=(i=e.parameters)==null?void 0:i.docs)==null?void 0:p.source}}};var d,m,g;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'Icon',
  args: {
    type: 'icon'
  },
  render: withArgs(IconTemplate)
}`,...(g=(m=a.parameters)==null?void 0:m.docs)==null?void 0:g.source}}};var b,u,T;r.parameters={...r.parameters,docs:{...(b=r.parameters)==null?void 0:b.docs,source:{originalSource:`{
  name: 'Text',
  args: {
    type: 'text'
  },
  render: withArgs(TextTemplate)
}`,...(T=(u=r.parameters)==null?void 0:u.docs)==null?void 0:T.source}}};var x,y,S;t.parameters={...t.parameters,docs:{...(x=t.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: 'Label icon',
  args: {
    type: 'icon',
    label: '1000000'
  },
  render: withArgs(IconTemplate)
}`,...(S=(y=t.parameters)==null?void 0:y.docs)==null?void 0:S.source}}};var f,I,h;n.parameters={...n.parameters,docs:{...(f=n.parameters)==null?void 0:f.docs,source:{originalSource:`{
  name: 'Label text',
  args: {
    type: 'text',
    label: '1000'
  },
  render: withArgs(TextTemplate)
}`,...(h=(I=n.parameters)==null?void 0:I.docs)==null?void 0:h.source}}};const C=["Standard","Icon","Text","LabelIcon","LabelText"],O=Object.freeze(Object.defineProperty({__proto__:null,Icon:a,LabelIcon:t,LabelText:n,Standard:e,Text:r,__namedExportsOrder:C,default:B},Symbol.toStringTag,{value:"Module"}));export{a as I,t as L,O as S,r as T,e as a,n as b};
