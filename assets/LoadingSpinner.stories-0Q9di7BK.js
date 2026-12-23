import{w as e,s as Q}from"./vue-Bqnjz1mc.js";/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */const p=Q("scale-loading-spinner"),R={title:"Components/Loading-Spinner",component:p},a=()=>({components:{ScaleLoadingSpinner:p},props:{label:String,...p.props},template:`
    <div :style="variant==='primary' ? 'background: transparent;' : 'background: black;' + ' display: flex; padding: 2em; min-height: 50px; margin: -30px -20px;'">
        <scale-loading-spinner
            :variant='variant'
            :alignment='alignment'
            :text='text'
            :size='size'
        >
        </scale-loading-spinner>
    </div>
    `}),r={name:"Standard",args:{},render:e(a)},n={name:"Small Primary (horizontal)",args:{text:"Loading ..."},render:e(a)},t={name:"Small Primary (vertical)",args:{text:"Loading ...",alignment:"vertical"},render:e(a)},i={name:"Large Primary (horizontal)",args:{size:"large",text:"Loading ..."},render:e(a)},s={name:"Large Primary (vertical)",args:{size:"large",text:"Loading ...",alignment:"vertical"},render:e(a)},o={name:"Small White",args:{size:"small",variant:"white"},render:e(a)},l={name:"Small White (horizontal)",args:{size:"small",text:"Loading ...",variant:"white"},render:e(a)},m={name:"Small White (vertical)",args:{size:"small",text:"Loading ...",variant:"white",alignment:"vertical"},render:e(a)},c={name:"Large White",args:{size:"large",variant:"white"},render:e(a)},g={name:"Large White (horizontal)",args:{size:"large",text:"Loading ...",variant:"white"},render:e(a)},d={name:"Large White (vertical)",args:{size:"large",variant:"white",alignment:"vertical",text:"Loading ..."},render:e(a)};var h,S,L;r.parameters={...r.parameters,docs:{...(h=r.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: 'Standard',
  args: {},
  render: withArgs(Template)
}`,...(L=(S=r.parameters)==null?void 0:S.docs)==null?void 0:L.source}}};var u,z,v;n.parameters={...n.parameters,docs:{...(u=n.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: 'Small Primary (horizontal)',
  args: {
    text: 'Loading ...'
  },
  render: withArgs(Template)
}`,...(v=(z=n.parameters)==null?void 0:z.docs)==null?void 0:v.source}}};var w,x,W;t.parameters={...t.parameters,docs:{...(w=t.parameters)==null?void 0:w.docs,source:{originalSource:`{
  name: 'Small Primary (vertical)',
  args: {
    text: 'Loading ...',
    alignment: 'vertical'
  },
  render: withArgs(Template)
}`,...(W=(x=t.parameters)==null?void 0:x.docs)==null?void 0:W.source}}};var y,P,T;i.parameters={...i.parameters,docs:{...(y=i.parameters)==null?void 0:y.docs,source:{originalSource:`{
  name: 'Large Primary (horizontal)',
  args: {
    size: 'large',
    text: 'Loading ...'
  },
  render: withArgs(Template)
}`,...(T=(P=i.parameters)==null?void 0:P.docs)==null?void 0:T.source}}};var A,b,H;s.parameters={...s.parameters,docs:{...(A=s.parameters)==null?void 0:A.docs,source:{originalSource:`{
  name: 'Large Primary (vertical)',
  args: {
    size: 'large',
    text: 'Loading ...',
    alignment: 'vertical'
  },
  render: withArgs(Template)
}`,...(H=(b=s.parameters)==null?void 0:b.docs)==null?void 0:H.source}}};var V,_,f;o.parameters={...o.parameters,docs:{...(V=o.parameters)==null?void 0:V.docs,source:{originalSource:`{
  name: 'Small White',
  args: {
    size: 'small',
    variant: 'white'
  },
  render: withArgs(Template)
}`,...(f=(_=o.parameters)==null?void 0:_.docs)==null?void 0:f.source}}};var j,k,O;l.parameters={...l.parameters,docs:{...(j=l.parameters)==null?void 0:j.docs,source:{originalSource:`{
  name: 'Small White (horizontal)',
  args: {
    size: 'small',
    text: 'Loading ...',
    variant: 'white'
  },
  render: withArgs(Template)
}`,...(O=(k=l.parameters)==null?void 0:k.docs)==null?void 0:O.source}}};var C,E,M;m.parameters={...m.parameters,docs:{...(C=m.parameters)==null?void 0:C.docs,source:{originalSource:`{
  name: 'Small White (vertical)',
  args: {
    size: 'small',
    text: 'Loading ...',
    variant: 'white',
    alignment: 'vertical'
  },
  render: withArgs(Template)
}`,...(M=(E=m.parameters)==null?void 0:E.docs)==null?void 0:M.source}}};var q,B,D;c.parameters={...c.parameters,docs:{...(q=c.parameters)==null?void 0:q.docs,source:{originalSource:`{
  name: 'Large White',
  args: {
    size: 'large',
    variant: 'white'
  },
  render: withArgs(Template)
}`,...(D=(B=c.parameters)==null?void 0:B.docs)==null?void 0:D.source}}};var F,G,I;g.parameters={...g.parameters,docs:{...(F=g.parameters)==null?void 0:F.docs,source:{originalSource:`{
  name: 'Large White (horizontal)',
  args: {
    size: 'large',
    text: 'Loading ...',
    variant: 'white'
  },
  render: withArgs(Template)
}`,...(I=(G=g.parameters)==null?void 0:G.docs)==null?void 0:I.source}}};var J,K,N;d.parameters={...d.parameters,docs:{...(J=d.parameters)==null?void 0:J.docs,source:{originalSource:`{
  name: 'Large White (vertical)',
  args: {
    size: 'large',
    variant: 'white',
    alignment: 'vertical',
    text: 'Loading ...'
  },
  render: withArgs(Template)
}`,...(N=(K=d.parameters)==null?void 0:K.docs)==null?void 0:N.source}}};const U=["Standard","SmallPrimaryHorizontal","SmallPrimaryVertical","LargePrimaryHorizontal","LargePrimaryVertical","SmallWhite","SmallWhiteHorizontal","SmallWhiteVertical","LargeWhite","LargeWhiteHorizontal","LargeWhiteVertical"],Y=Object.freeze(Object.defineProperty({__proto__:null,LargePrimaryHorizontal:i,LargePrimaryVertical:s,LargeWhite:c,LargeWhiteHorizontal:g,LargeWhiteVertical:d,SmallPrimaryHorizontal:n,SmallPrimaryVertical:t,SmallWhite:o,SmallWhiteHorizontal:l,SmallWhiteVertical:m,Standard:r,__namedExportsOrder:U,default:R},Symbol.toStringTag,{value:"Module"}));export{i as L,Y as S,r as a,n as b,t as c,s as d,o as e,l as f,m as g,c as h,g as i,d as j};
