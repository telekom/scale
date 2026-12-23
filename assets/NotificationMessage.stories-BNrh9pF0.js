import{w as e,s as B}from"./vue-Bqnjz1mc.js";/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */const j=B("scale-notification-message"),C={title:"Deprecated Components/Notification Message",component:j,argTypes:{variant:{options:["error","warning","success","informational"],control:{type:"select"}}},args:{variant:"informational"}},r=(L,{argTypes:P})=>({props:{...j.props,heading:String,text:String},template:`
    <scale-notification-message   
      :variant="variant"
      :dismissible="dismissible"
      :auto-hide-duration="autoHideDuration"
      :auto-hide="autoHide"
      :opened="opened"
      :close-button-label="closeButtonLabel"
      :close-button-title="closeButtonTitle"
    >
      {{ heading }} 
      <p v-if="text" slot="text">{{ text }}</p>
    </scale-notification-message>
  `}),t={name:"Standard",args:{opened:!0,heading:"Notification text goes here"},render:e(r)},a={name:"Warning",args:{opened:!0,variant:"warning",heading:"Notification text goes here"},render:e(r)},n={name:"Error",args:{opened:!0,variant:"error",heading:"Notification text goes here"},render:e(r)},o={name:"Success",args:{opened:!0,variant:"success",heading:"Notification text goes here"},render:e(r)},s={name:"Informational",args:{opened:!0,variant:"informational",heading:"Notification text goes here"},render:e(r)},i={name:"Dismissible",args:{opened:!0,dismissible:!0,heading:"Notification text goes here"},render:e(r)},c={name:"Timeout",args:{opened:!0,autoHideDuration:4e3,autoHide:!0,heading:"Notification text goes here"},render:e(r)},d={name:"With Text",args:{opened:!0,heading:"Notification text goes here",text:"Here you can add some more text"},render:e(r)};var m,g,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
  name: 'Standard',
  args: {
    opened: true,
    heading: 'Notification text goes here'
  },
  render: withArgs(Template)
}`,...(p=(g=t.parameters)==null?void 0:g.docs)==null?void 0:p.source}}};var u,l,h;a.parameters={...a.parameters,docs:{...(u=a.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: 'Warning',
  args: {
    opened: true,
    variant: 'warning',
    heading: 'Notification text goes here'
  },
  render: withArgs(Template)
}`,...(h=(l=a.parameters)==null?void 0:l.docs)==null?void 0:h.source}}};var f,x,S;n.parameters={...n.parameters,docs:{...(f=n.parameters)==null?void 0:f.docs,source:{originalSource:`{
  name: 'Error',
  args: {
    opened: true,
    variant: 'error',
    heading: 'Notification text goes here'
  },
  render: withArgs(Template)
}`,...(S=(x=n.parameters)==null?void 0:x.docs)==null?void 0:S.source}}};var T,N,b;o.parameters={...o.parameters,docs:{...(T=o.parameters)==null?void 0:T.docs,source:{originalSource:`{
  name: 'Success',
  args: {
    opened: true,
    variant: 'success',
    heading: 'Notification text goes here'
  },
  render: withArgs(Template)
}`,...(b=(N=o.parameters)==null?void 0:N.docs)==null?void 0:b.source}}};var v,w,A;s.parameters={...s.parameters,docs:{...(v=s.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: 'Informational',
  args: {
    opened: true,
    variant: 'informational',
    heading: 'Notification text goes here'
  },
  render: withArgs(Template)
}`,...(A=(w=s.parameters)==null?void 0:w.docs)==null?void 0:A.source}}};var D,W,H;i.parameters={...i.parameters,docs:{...(D=i.parameters)==null?void 0:D.docs,source:{originalSource:`{
  name: 'Dismissible',
  args: {
    opened: true,
    dismissible: true,
    heading: 'Notification text goes here'
  },
  render: withArgs(Template)
}`,...(H=(W=i.parameters)==null?void 0:W.docs)==null?void 0:H.source}}};var y,_,E;c.parameters={...c.parameters,docs:{...(y=c.parameters)==null?void 0:y.docs,source:{originalSource:`{
  name: 'Timeout',
  args: {
    opened: true,
    autoHideDuration: 4000,
    autoHide: true,
    heading: 'Notification text goes here'
  },
  render: withArgs(Template)
}`,...(E=(_=c.parameters)==null?void 0:_.docs)==null?void 0:E.source}}};var I,M,O;d.parameters={...d.parameters,docs:{...(I=d.parameters)==null?void 0:I.docs,source:{originalSource:`{
  name: 'With Text',
  args: {
    opened: true,
    heading: 'Notification text goes here',
    text: 'Here you can add some more text'
  },
  render: withArgs(Template)
}`,...(O=(M=d.parameters)==null?void 0:M.docs)==null?void 0:O.source}}};const z=["Standard","Warning","Error","Success","Informational","Dismissible","Timeout","WithText"],q=Object.freeze(Object.defineProperty({__proto__:null,Dismissible:i,Error:n,Informational:s,Standard:t,Success:o,Timeout:c,Warning:a,WithText:d,__namedExportsOrder:z,default:C},Symbol.toStringTag,{value:"Module"}));export{i as D,n as E,s as I,q as S,c as T,a as W,t as a,o as b,d as c};
