import{w as e,s as B}from"./vue-Bqnjz1mc.js";/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */const d=B("scale-notification-toast"),C={title:"Deprecated Components/Notification Toast",component:d,argTypes:{variant:{options:["error","warning","success","informational"],control:{type:"select"}},alignment:{options:["bottom-right","bottom-left","top-right","top-left"],control:{type:"select"}}},args:{variant:"informational",alignment:"top-right"}},r=(m,{argTypes:l})=>({props:{...d.props},template:`<div style="height: 100px">
    <scale-notification-toast 
      story
      :position-vertical="positionVertical"
      :position-horizontal="positionHorizontal"
      :variant="variant" 
      :alignment="alignment"
      :opened="opened"
      :auto-hide-duration="autoHideDuration"
      :auto-hide="autoHide"
      :close-button-label="closeButtonLabel"
      :close-button-title="closeButtonTitle"
      ><p slot="header">Informational toast headline</p>
    </scale-notification-toast>
    </div>
  `}),M=(m,{argTypes:l})=>({props:{...d.props},template:`<div style="height: 100px">
    <scale-notification-toast 
      story
      :variant="variant"
      :opened="opened"
      ><p slot="header">Informational toast headline</p>
      <p slot="body">Subheadline goes here.</p>
    </scale-notification-toast>
    </div>
  `}),P=(m,{argTypes:l})=>({props:{...d.props},template:`<div style="height: 100px">
    <scale-notification-toast 
      story 
      :variant="variant"
      :opened="opened"
      ><p slot="header">Informational toast headline</p>
      <p slot="link">Link Text</p>
    </scale-notification-toast>
    </div>
  `}),a={name:"Standard",args:{opened:!0},render:e(r)},t={name:"Warning",args:{opened:!0,variant:"warning"},render:e(r)},n={name:"Error",args:{opened:!0,variant:"error"},render:e(r)},o={name:"Success",args:{opened:!0,variant:"success"},render:e(r)},s={name:"Informational",args:{opened:!0,variant:"informational"},render:e(r)},i={name:"Timeout",args:{opened:!0,autoHide:!0,autHideDuration:"4000"},render:e(r)},p={name:"With Text",args:{opened:!0},render:e(M)},c={name:"With Link",args:{opened:!0},render:e(P)};var u,g,h;a.parameters={...a.parameters,docs:{...(u=a.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: 'Standard',
  args: {
    opened: true
  },
  render: withArgs(Template)
}`,...(h=(g=a.parameters)==null?void 0:g.docs)==null?void 0:h.source}}};var T,f,v;t.parameters={...t.parameters,docs:{...(T=t.parameters)==null?void 0:T.docs,source:{originalSource:`{
  name: 'Warning',
  args: {
    opened: true,
    variant: 'warning'
  },
  render: withArgs(Template)
}`,...(v=(f=t.parameters)==null?void 0:f.docs)==null?void 0:v.source}}};var S,y,w;n.parameters={...n.parameters,docs:{...(S=n.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'Error',
  args: {
    opened: true,
    variant: 'error'
  },
  render: withArgs(Template)
}`,...(w=(y=n.parameters)==null?void 0:y.docs)==null?void 0:w.source}}};var W,b,x;o.parameters={...o.parameters,docs:{...(W=o.parameters)==null?void 0:W.docs,source:{originalSource:`{
  name: 'Success',
  args: {
    opened: true,
    variant: 'success'
  },
  render: withArgs(Template)
}`,...(x=(b=o.parameters)==null?void 0:b.docs)==null?void 0:x.source}}};var A,k,I;s.parameters={...s.parameters,docs:{...(A=s.parameters)==null?void 0:A.docs,source:{originalSource:`{
  name: 'Informational',
  args: {
    opened: true,
    variant: 'informational'
  },
  render: withArgs(Template)
}`,...(I=(k=s.parameters)==null?void 0:k.docs)==null?void 0:I.source}}};var L,H,_;i.parameters={...i.parameters,docs:{...(L=i.parameters)==null?void 0:L.docs,source:{originalSource:`{
  name: 'Timeout',
  args: {
    opened: true,
    autoHide: true,
    autHideDuration: '4000'
  },
  render: withArgs(Template)
}`,...(_=(H=i.parameters)==null?void 0:H.docs)==null?void 0:_.source}}};var E,D,z;p.parameters={...p.parameters,docs:{...(E=p.parameters)==null?void 0:E.docs,source:{originalSource:`{
  name: 'With Text',
  args: {
    opened: true
  },
  render: withArgs(TemplateText)
}`,...(z=(D=p.parameters)==null?void 0:D.docs)==null?void 0:z.source}}};var N,O,j;c.parameters={...c.parameters,docs:{...(N=c.parameters)==null?void 0:N.docs,source:{originalSource:`{
  name: 'With Link',
  args: {
    opened: true
  },
  render: withArgs(TemplateLink)
}`,...(j=(O=c.parameters)==null?void 0:O.docs)==null?void 0:j.source}}};const V=["Standard","Warning","Error","Success","Informational","Timeout","WithText","WithLink"],F=Object.freeze(Object.defineProperty({__proto__:null,Error:n,Informational:s,Standard:a,Success:o,Timeout:i,Warning:t,WithLink:c,WithText:p,__namedExportsOrder:V,default:C},Symbol.toStringTag,{value:"Module"}));export{n as E,s as I,F as S,i as T,t as W,a,o as b,p as c,c as d};
