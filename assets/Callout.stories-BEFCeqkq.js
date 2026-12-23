import{w as a,s as B}from"./vue-Bqnjz1mc.js";/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */const T=B("scale-callout",{props:{variant:{type:String,default:""}}}),G={title:"Components/Callout",component:T,argTypes:{variant:{options:["standard","primary","blue","white","black"],control:{type:"select"}}},args:{variant:"standard",rotation:0}},e=204,t={name:"Standard",args:{variant:"primary"},render:a(()=>({props:{...T.props},template:`
        <div style="min-height: ${e}px">
          <scale-callout
            :variant="variant"
            :rotation="rotation"
            :top="top"
            :right="right"
            :bottom="bottom"
            :left="left"
          >
            <span class="scl-callout-text-small">Starting at</span>
            <span class="scl-callout-text-large">9.95 &#8364;</span>
            <span class="scl-callout-text-small">for 4 weeks</span>
          </scale-callout>
        </div>
      `}))},l={name:"Primary",render:a(()=>({template:`
        <div style="min-height: ${e}px">
          <scale-callout variant="primary">
            <span class="scl-callout-text-large">9.95 &#8364;</span>
          </scale-callout>
        </div>
      `}))},s={name:"Black",render:a(()=>({template:`
        <div style="min-height: ${e}px">
          <scale-callout variant="black">
            <span class="scl-callout-text-large">9.95 &#8364;</span>
          </scale-callout>
        </div>
      `}))},n={name:"White",render:a(()=>({template:`
        <div style="min-height: ${e}px">
          <scale-callout variant="white">
            <span class="scl-callout-text-large">9.95 &#8364;</span>
          </scale-callout>
        </div>
      `}))},r={name:"Blue",render:a(()=>({template:`
        <div style="min-height: ${e}px">
          <scale-callout variant="blue">
            <span class="scl-callout-text-large">9.95 &#8364;</span>
          </scale-callout>
        </div>
      `}))},c={name:"Medium",render:a(()=>({template:`
        <div style="min-height: ${e}px">
          <scale-callout variant="black">
            <span>Up to 200 &#8364;</span>
            <span>Exchange premium +</span>
            <span>receive old appliance</span>
            <span>value *</span>
          </scale-callout>
        </div>
      `}))},o={name:"Large and Small",render:a(()=>({template:`
        <div style="min-height: ${e}px">
          <scale-callout variant="primary">
            <span class="scl-callout-text-large">9.95 &#8364;</span>
            <span class="scl-callout-text-small">for 4 weeks</span>
          </scale-callout>
        </div>
      `}))};var p,i,m;t.parameters={...t.parameters,docs:{...(p=t.parameters)==null?void 0:p.docs,source:{originalSource:`{
  name: 'Standard',
  args: {
    variant: 'primary'
  },
  render: withArgs(() => ({
    props: {
      ...ScaleCallout.props
    },
    template: \`
        <div style="min-height: \${CANVAS_HEIGHT}px">
          <scale-callout
            :variant="variant"
            :rotation="rotation"
            :top="top"
            :right="right"
            :bottom="bottom"
            :left="left"
          >
            <span class="scl-callout-text-small">Starting at</span>
            <span class="scl-callout-text-large">9.95 &#8364;</span>
            <span class="scl-callout-text-small">for 4 weeks</span>
          </scale-callout>
        </div>
      \`
  }))
}`,...(m=(i=t.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};var u,d,g;l.parameters={...l.parameters,docs:{...(u=l.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: 'Primary',
  render: withArgs(() => ({
    template: \`
        <div style="min-height: \${CANVAS_HEIGHT}px">
          <scale-callout variant="primary">
            <span class="scl-callout-text-large">9.95 &#8364;</span>
          </scale-callout>
        </div>
      \`
  }))
}`,...(g=(d=l.parameters)==null?void 0:d.docs)==null?void 0:g.source}}};var v,h,x;s.parameters={...s.parameters,docs:{...(v=s.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: 'Black',
  render: withArgs(() => ({
    template: \`
        <div style="min-height: \${CANVAS_HEIGHT}px">
          <scale-callout variant="black">
            <span class="scl-callout-text-large">9.95 &#8364;</span>
          </scale-callout>
        </div>
      \`
  }))
}`,...(x=(h=s.parameters)==null?void 0:h.docs)==null?void 0:x.source}}};var S,y,A;n.parameters={...n.parameters,docs:{...(S=n.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'White',
  render: withArgs(() => ({
    template: \`
        <div style="min-height: \${CANVAS_HEIGHT}px">
          <scale-callout variant="white">
            <span class="scl-callout-text-large">9.95 &#8364;</span>
          </scale-callout>
        </div>
      \`
  }))
}`,...(A=(y=n.parameters)==null?void 0:y.docs)==null?void 0:A.source}}};var b,w,H;r.parameters={...r.parameters,docs:{...(b=r.parameters)==null?void 0:b.docs,source:{originalSource:`{
  name: 'Blue',
  render: withArgs(() => ({
    template: \`
        <div style="min-height: \${CANVAS_HEIGHT}px">
          <scale-callout variant="blue">
            <span class="scl-callout-text-large">9.95 &#8364;</span>
          </scale-callout>
        </div>
      \`
  }))
}`,...(H=(w=r.parameters)==null?void 0:w.docs)==null?void 0:H.source}}};var _,C,$;c.parameters={...c.parameters,docs:{...(_=c.parameters)==null?void 0:_.docs,source:{originalSource:`{
  name: 'Medium',
  render: withArgs(() => ({
    template: \`
        <div style="min-height: \${CANVAS_HEIGHT}px">
          <scale-callout variant="black">
            <span>Up to 200 &#8364;</span>
            <span>Exchange premium +</span>
            <span>receive old appliance</span>
            <span>value *</span>
          </scale-callout>
        </div>
      \`
  }))
}`,...($=(C=c.parameters)==null?void 0:C.docs)==null?void 0:$.source}}};var f,k,E;o.parameters={...o.parameters,docs:{...(f=o.parameters)==null?void 0:f.docs,source:{originalSource:`{
  name: 'Large and Small',
  render: withArgs(() => ({
    template: \`
        <div style="min-height: \${CANVAS_HEIGHT}px">
          <scale-callout variant="primary">
            <span class="scl-callout-text-large">9.95 &#8364;</span>
            <span class="scl-callout-text-small">for 4 weeks</span>
          </scale-callout>
        </div>
      \`
  }))
}`,...(E=(k=o.parameters)==null?void 0:k.docs)==null?void 0:E.source}}};const I=["Standard","Primary","Black","White","Blue","Medium","LargeAndSmall"],V=Object.freeze(Object.defineProperty({__proto__:null,Black:s,Blue:r,LargeAndSmall:o,Medium:c,Primary:l,Standard:t,White:n,__namedExportsOrder:I,default:G},Symbol.toStringTag,{value:"Module"}));export{s as B,o as L,c as M,l as P,V as S,n as W,t as a,r as b};
