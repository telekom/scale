import{w as a,s as J}from"./vue-Bqnjz1mc.js";/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */const e=J("scale-switch"),K={title:"Components/Switch",component:e},p=(m,{argTypes:S})=>({components:{ScaleSwitch:e},props:e.props,template:`
    <ScaleSwitch
      :disabled="disabled"
      :input-id="inputId"
      :checked="checked"
      :label="label"
      :size="size"
      :name="name"
      :styles="styles"
    >
    </ScaleSwitch>
  `}),n={name:"Standard",args:{label:"Standard"},render:a(p)},d={name:"Small",args:{label:"Small",size:"small"},render:a(p)},r={name:"Standard disabled",args:{disabled:!0,label:"Standard disabled"},render:a(p)},s={name:"Selected",args:{checked:!0,label:"Selected"},render:a(p)},t={name:"Selected disabled",args:{disabled:!0,checked:!0,label:"Selected disabled"},render:a(p)},l={name:"Android",args:{label:"Platform Android",name:"android"},render:a((m,{argTypes:S})=>({components:{ScaleSwitch:e},props:e.props,template:`
        <div data-platform="android">
          <ScaleSwitch
            :label="label"
            :name="name"
            :disabled="disabled"
            :input-id="inputId"
            :checked="checked"
            :size="size"
            :styles="styles"
          >
          </ScaleSwitch>
        </div>
      `}))},i={name:"Android Disabled",args:{disabled:!0,label:"Platform Android",name:"android"},render:a((m,{argTypes:S})=>({components:{ScaleSwitch:e},props:e.props,template:`
        <div data-platform="android">
          <ScaleSwitch
            :label="label"
            :name="name"
            :disabled="disabled"
            :input-id="inputId"
            :checked="checked"
            :size="size"
            :styles="styles"
          >
          </ScaleSwitch>
        </div>
      `}))},c={name:"Android Selected",args:{checked:!0,label:"Platform Android",name:"android"},render:a((m,{argTypes:S})=>({components:{ScaleSwitch:e},props:e.props,template:`
        <div data-platform="android">
          <ScaleSwitch
            :label="label"
            :name="name"
            :disabled="disabled"
            :input-id="inputId"
            :checked="checked"
            :size="size"
            :styles="styles"
          >
          </ScaleSwitch>
        </div>
      `}))},o={name:"Android Selected Disabled",args:{disabled:!0,checked:!0,label:"Platform Android",name:"android"},render:a((m,{argTypes:S})=>({components:{ScaleSwitch:e},props:e.props,template:`
        <div data-platform="android">
          <ScaleSwitch
            :label="label"
            :name="name"
            :disabled="disabled"
            :input-id="inputId"
            :checked="checked"
            :size="size"
            :styles="styles"
          >
          </ScaleSwitch>
        </div>
      `}))};var b,h,u;n.parameters={...n.parameters,docs:{...(b=n.parameters)==null?void 0:b.docs,source:{originalSource:`{
  name: 'Standard',
  args: {
    label: 'Standard'
  },
  render: withArgs(Template)
}`,...(u=(h=n.parameters)==null?void 0:h.docs)==null?void 0:u.source}}};var g,w,A;d.parameters={...d.parameters,docs:{...(g=d.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: 'Small',
  args: {
    label: 'Small',
    size: 'small'
  },
  render: withArgs(Template)
}`,...(A=(w=d.parameters)==null?void 0:w.docs)==null?void 0:A.source}}};var y,k,f;r.parameters={...r.parameters,docs:{...(y=r.parameters)==null?void 0:y.docs,source:{originalSource:`{
  name: 'Standard disabled',
  args: {
    disabled: true,
    label: 'Standard disabled'
  },
  render: withArgs(Template)
}`,...(f=(k=r.parameters)==null?void 0:k.docs)==null?void 0:f.source}}};var z,v,T;s.parameters={...s.parameters,docs:{...(z=s.parameters)==null?void 0:z.docs,source:{originalSource:`{
  name: 'Selected',
  args: {
    checked: true,
    label: 'Selected'
  },
  render: withArgs(Template)
}`,...(T=(v=s.parameters)==null?void 0:v.docs)==null?void 0:T.source}}};var D,I,P;t.parameters={...t.parameters,docs:{...(D=t.parameters)==null?void 0:D.docs,source:{originalSource:`{
  name: 'Selected disabled',
  args: {
    disabled: true,
    checked: true,
    label: 'Selected disabled'
  },
  render: withArgs(Template)
}`,...(P=(I=t.parameters)==null?void 0:I.docs)==null?void 0:P.source}}};var _,O,j;l.parameters={...l.parameters,docs:{...(_=l.parameters)==null?void 0:_.docs,source:{originalSource:`{
  name: 'Android',
  args: {
    label: 'Platform Android',
    name: 'android'
  },
  render: withArgs((args, {
    argTypes
  }) => ({
    components: {
      ScaleSwitch
    },
    props: ScaleSwitch.props,
    template: \`
        <div data-platform="android">
          <ScaleSwitch
            :label="label"
            :name="name"
            :disabled="disabled"
            :input-id="inputId"
            :checked="checked"
            :size="size"
            :styles="styles"
          >
          </ScaleSwitch>
        </div>
      \`
  }))
}`,...(j=(O=l.parameters)==null?void 0:O.docs)==null?void 0:j.source}}};var x,C,E;i.parameters={...i.parameters,docs:{...(x=i.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: 'Android Disabled',
  args: {
    disabled: true,
    label: 'Platform Android',
    name: 'android'
  },
  render: withArgs((args, {
    argTypes
  }) => ({
    components: {
      ScaleSwitch
    },
    props: ScaleSwitch.props,
    template: \`
        <div data-platform="android">
          <ScaleSwitch
            :label="label"
            :name="name"
            :disabled="disabled"
            :input-id="inputId"
            :checked="checked"
            :size="size"
            :styles="styles"
          >
          </ScaleSwitch>
        </div>
      \`
  }))
}`,...(E=(C=i.parameters)==null?void 0:C.docs)==null?void 0:E.source}}};var M,q,B;c.parameters={...c.parameters,docs:{...(M=c.parameters)==null?void 0:M.docs,source:{originalSource:`{
  name: 'Android Selected',
  args: {
    checked: true,
    label: 'Platform Android',
    name: 'android'
  },
  render: withArgs((args, {
    argTypes
  }) => ({
    components: {
      ScaleSwitch
    },
    props: ScaleSwitch.props,
    template: \`
        <div data-platform="android">
          <ScaleSwitch
            :label="label"
            :name="name"
            :disabled="disabled"
            :input-id="inputId"
            :checked="checked"
            :size="size"
            :styles="styles"
          >
          </ScaleSwitch>
        </div>
      \`
  }))
}`,...(B=(q=c.parameters)==null?void 0:q.docs)==null?void 0:B.source}}};var F,G,H;o.parameters={...o.parameters,docs:{...(F=o.parameters)==null?void 0:F.docs,source:{originalSource:`{
  name: 'Android Selected Disabled',
  args: {
    disabled: true,
    checked: true,
    label: 'Platform Android',
    name: 'android'
  },
  render: withArgs((args, {
    argTypes
  }) => ({
    components: {
      ScaleSwitch
    },
    props: ScaleSwitch.props,
    template: \`
        <div data-platform="android">
          <ScaleSwitch
            :label="label"
            :name="name"
            :disabled="disabled"
            :input-id="inputId"
            :checked="checked"
            :size="size"
            :styles="styles"
          >
          </ScaleSwitch>
        </div>
      \`
  }))
}`,...(H=(G=o.parameters)==null?void 0:G.docs)==null?void 0:H.source}}};const L=["Standard","Small","StandardDisabled","Selected","SelectedDisabled","Android","AndroidDisabled","AndroidSelected","AndroidSelectedDisabled"],Q=Object.freeze(Object.defineProperty({__proto__:null,Android:l,AndroidDisabled:i,AndroidSelected:c,AndroidSelectedDisabled:o,Selected:s,SelectedDisabled:t,Small:d,Standard:n,StandardDisabled:r,__namedExportsOrder:L,default:K},Symbol.toStringTag,{value:"Module"}));export{l as A,Q as S,n as a,d as b,r as c,s as d,t as e,i as f,c as g,o as h};
