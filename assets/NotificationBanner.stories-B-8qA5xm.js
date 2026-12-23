import{w as e,s as K}from"./vue-Bqnjz1mc.js";/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */const g=K("scale-notification-banner"),Q={title:"Deprecated Components/Notification Banner",component:g,argTypes:{variant:{options:["error","warning","success","informational"],control:{type:"select"}}},args:{variant:"informational"}},n=(u,{argTypes:l})=>({props:{...g.props,heading:String,text:String,link:String},template:`
    <scale-notification-banner   
      :variant="variant"
      :dismissible="dismissible"
      :auto-hide-duration="autoHideDuration"
      :auto-hide="autoHide"
      :opened="opened"
      :close-button-label="closeButtonLabel"
      :close-button-title="closeButtonTitle"
    >
      {{ heading }} 
      <p v-if="text">{{ text }}</p>
      <p v-if="link">{{ link }}</p>
    </scale-notification-banner>
  `}),R=(u,{argTypes:l})=>({props:{...g.props},template:`
    <scale-notification-banner opened>
      Notification text goes here.
      <p slot="text">Here you can add some more text.</p>
    </scale-notification-banner>
  `}),U=(u,{argTypes:l})=>({props:{...g.props,text:String},template:`
    <scale-notification-banner opened>
      Notification text goes here.
      <p v-if="text">{{ text }}</p>
      <p slot="link">Link text</p>
    </scale-notification-banner>
  `}),V=(u,{argTypes:l})=>({props:{...g.props,text:String},template:`
    <scale-notification-banner opened>
      Notification text goes here.
      <p slot="text">Here you can add some more text</p>
      <p slot="link">Link text</p>
    </scale-notification-banner>
  `}),r={name:"Standard",args:{opened:!0,heading:"Notification text goes here"},render:e(n)},t={name:"Warning",args:{opened:!0,variant:"warning",heading:"Notification text goes here"},render:e(n)},a={name:"Error",args:{opened:!0,variant:"error",heading:"Notification text goes here"},render:e(n)},o={name:"Success",args:{opened:!0,variant:"success",heading:"Notification text goes here"},render:e(n)},s={name:"Informational",args:{opened:!0,variant:"informational",heading:"Notification text goes here"},render:e(n)},i={name:"Dismissible",args:{opened:!0,dismissible:!0,heading:"Notification text goes here"},render:e(n)},c={name:"Timeout",args:{opened:!0,autoHideDuration:4e3,autoHide:!0,heading:"Notification text goes here"},render:e(n)},p={name:"With Text",args:{opened:!0},render:e(R)},d={name:"With Link",args:{opened:!0},render:e(U)},m={name:"With Link and Text",args:{opened:!0},render:e(V)};var h,f,x;r.parameters={...r.parameters,docs:{...(h=r.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: 'Standard',
  args: {
    opened: true,
    heading: 'Notification text goes here'
  },
  render: withArgs(Template)
}`,...(x=(f=r.parameters)==null?void 0:f.docs)==null?void 0:x.source}}};var T,S,b;t.parameters={...t.parameters,docs:{...(T=t.parameters)==null?void 0:T.docs,source:{originalSource:`{
  name: 'Warning',
  args: {
    opened: true,
    variant: 'warning',
    heading: 'Notification text goes here'
  },
  render: withArgs(Template)
}`,...(b=(S=t.parameters)==null?void 0:S.docs)==null?void 0:b.source}}};var N,k,W;a.parameters={...a.parameters,docs:{...(N=a.parameters)==null?void 0:N.docs,source:{originalSource:`{
  name: 'Error',
  args: {
    opened: true,
    variant: 'error',
    heading: 'Notification text goes here'
  },
  render: withArgs(Template)
}`,...(W=(k=a.parameters)==null?void 0:k.docs)==null?void 0:W.source}}};var v,w,L;o.parameters={...o.parameters,docs:{...(v=o.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: 'Success',
  args: {
    opened: true,
    variant: 'success',
    heading: 'Notification text goes here'
  },
  render: withArgs(Template)
}`,...(L=(w=o.parameters)==null?void 0:w.docs)==null?void 0:L.source}}};var A,y,D;s.parameters={...s.parameters,docs:{...(A=s.parameters)==null?void 0:A.docs,source:{originalSource:`{
  name: 'Informational',
  args: {
    opened: true,
    variant: 'informational',
    heading: 'Notification text goes here'
  },
  render: withArgs(Template)
}`,...(D=(y=s.parameters)==null?void 0:y.docs)==null?void 0:D.source}}};var H,_,E;i.parameters={...i.parameters,docs:{...(H=i.parameters)==null?void 0:H.docs,source:{originalSource:`{
  name: 'Dismissible',
  args: {
    opened: true,
    dismissible: true,
    heading: 'Notification text goes here'
  },
  render: withArgs(Template)
}`,...(E=(_=i.parameters)==null?void 0:_.docs)==null?void 0:E.source}}};var B,I,O;c.parameters={...c.parameters,docs:{...(B=c.parameters)==null?void 0:B.docs,source:{originalSource:`{
  name: 'Timeout',
  args: {
    opened: true,
    autoHideDuration: 4000,
    autoHide: true,
    heading: 'Notification text goes here'
  },
  render: withArgs(Template)
}`,...(O=(I=c.parameters)==null?void 0:I.docs)==null?void 0:O.source}}};var j,C,z;p.parameters={...p.parameters,docs:{...(j=p.parameters)==null?void 0:j.docs,source:{originalSource:`{
  name: 'With Text',
  args: {
    opened: true
  },
  render: withArgs(TextTemplate)
}`,...(z=(C=p.parameters)==null?void 0:C.docs)==null?void 0:z.source}}};var M,P,q;d.parameters={...d.parameters,docs:{...(M=d.parameters)==null?void 0:M.docs,source:{originalSource:`{
  name: 'With Link',
  args: {
    opened: true
  },
  render: withArgs(LinkTemplate)
}`,...(q=(P=d.parameters)==null?void 0:P.docs)==null?void 0:q.source}}};var F,G,J;m.parameters={...m.parameters,docs:{...(F=m.parameters)==null?void 0:F.docs,source:{originalSource:`{
  name: 'With Link and Text',
  args: {
    opened: true
  },
  render: withArgs(LinkTextTemplate)
}`,...(J=(G=m.parameters)==null?void 0:G.docs)==null?void 0:J.source}}};const X=["Standard","Warning","Error","Success","Informational","Dismissible","Timeout","WithText","WithLink","WithLinkAndText"],Z=Object.freeze(Object.defineProperty({__proto__:null,Dismissible:i,Error:a,Informational:s,Standard:r,Success:o,Timeout:c,Warning:t,WithLink:d,WithLinkAndText:m,WithText:p,__namedExportsOrder:X,default:Q},Symbol.toStringTag,{value:"Module"}));export{i as D,a as E,s as I,Z as S,c as T,t as W,r as a,o as b,p as c,d,m as e};
