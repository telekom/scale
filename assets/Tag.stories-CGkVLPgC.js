import{w as e,s as B}from"./vue-Bqnjz1mc.js";/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */const E=B("scale-tag"),F={title:"Components/Tag",component:E,argTypes:{styles:{control:!1}}},a=(M,{argTypes:P})=>({props:{label:String,...E.props},template:`
    <scale-tag
      :disabled="disabled"
      :dismissable="dismissable"
      :href="href"
      :size="size"
      :target="target"
      :color="color"
      :type="type"
    >
    {{ label }}
    </scale-tag>
  `}),G=(M,{argTypes:P})=>({template:`
      <ul aria-label="colors" style="display: flex; list-style: none; padding: 0;">
          <li v-for="color in colors" :key="color" style="margin-right: 4px;">
            <scale-tag
                dismissable="true"
                type="strong"
                v-bind:color=color
                v-bind:dismiss-text="'Remove ' + color + ' from the list'"
                @scale-close="removeColor(color)"
            >
                {{color}}
            </scale-tag>
            <div style="height: 10px"/>
             <scale-tag
                dismissable="true"
                type="standard"
                v-bind:color=color
                v-bind:dismiss-text="'Remove ' + color + ' from the list'"
                @scale-close="removeColor(color)"
            >
                {{color}}
            </scale-tag>
          </li>
      </ul>
  `,methods:{removeColor($){this.colors=this.colors.filter(d=>d!==$),setTimeout(()=>{const d=this.$el.querySelector(":is(#root, #storybook-root) > ul > li > scale-tag");d&&d.shadowRoot.querySelector("span > button").focus()})}},data:()=>({colors:["standard","cyan","yellow","green","orange","red","violet","brown","olive","teal"]})}),s={name:"Standard",args:{label:"A tag"},render:e(a)},r={name:"Dismissable tag",args:{label:"Dismissable tag",dismissable:!0},render:e(a)},o={name:"Small tag",args:{label:"Small tag",size:"small"},render:e(a)},l={name:"Small dismissable tag",args:{label:"Small dismissable tag",size:"small",dismissable:!0},render:e(a)},t={name:"Disabled dismissable tag",args:{label:"Disabled dismissable tag",disabled:!0,dismissable:!0},render:e(a)},n={name:"Colors",render:e(G)},i={name:"Color standard tag",args:{label:"Color standard tag",color:"red"},render:e(a)},m={name:"Color strong tag",args:{label:"Color strong tag",color:"red",type:"strong"},render:e(a)};var c,g,p;s.parameters={...s.parameters,docs:{...(c=s.parameters)==null?void 0:c.docs,source:{originalSource:`{
  name: 'Standard',
  args: {
    label: 'A tag'
  },
  render: withArgs(Template)
}`,...(p=(g=s.parameters)==null?void 0:g.docs)==null?void 0:p.source}}};var b,u,S;r.parameters={...r.parameters,docs:{...(b=r.parameters)==null?void 0:b.docs,source:{originalSource:`{
  name: 'Dismissable tag',
  args: {
    label: 'Dismissable tag',
    dismissable: true
  },
  render: withArgs(Template)
}`,...(S=(u=r.parameters)==null?void 0:u.docs)==null?void 0:S.source}}};var T,y,C;o.parameters={...o.parameters,docs:{...(T=o.parameters)==null?void 0:T.docs,source:{originalSource:`{
  name: 'Small tag',
  args: {
    label: 'Small tag',
    size: 'small'
  },
  render: withArgs(Template)
}`,...(C=(y=o.parameters)==null?void 0:y.docs)==null?void 0:C.source}}};var h,D,v;l.parameters={...l.parameters,docs:{...(h=l.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: 'Small dismissable tag',
  args: {
    label: 'Small dismissable tag',
    size: 'small',
    dismissable: true
  },
  render: withArgs(Template)
}`,...(v=(D=l.parameters)==null?void 0:D.docs)==null?void 0:v.source}}};var f,w,A;t.parameters={...t.parameters,docs:{...(f=t.parameters)==null?void 0:f.docs,source:{originalSource:`{
  name: 'Disabled dismissable tag',
  args: {
    label: 'Disabled dismissable tag',
    disabled: true,
    dismissable: true
  },
  render: withArgs(Template)
}`,...(A=(w=t.parameters)==null?void 0:w.docs)==null?void 0:A.source}}};var x,z,_;n.parameters={...n.parameters,docs:{...(x=n.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: 'Colors',
  render: withArgs(TemplateInteractive)
}`,...(_=(z=n.parameters)==null?void 0:z.docs)==null?void 0:_.source}}};var O,R,j;i.parameters={...i.parameters,docs:{...(O=i.parameters)==null?void 0:O.docs,source:{originalSource:`{
  name: 'Color standard tag',
  args: {
    label: 'Color standard tag',
    color: 'red'
  },
  render: withArgs(Template)
}`,...(j=(R=i.parameters)==null?void 0:R.docs)==null?void 0:j.source}}};var k,q,I;m.parameters={...m.parameters,docs:{...(k=m.parameters)==null?void 0:k.docs,source:{originalSource:`{
  name: 'Color strong tag',
  args: {
    label: 'Color strong tag',
    color: 'red',
    type: 'strong'
  },
  render: withArgs(Template)
}`,...(I=(q=m.parameters)==null?void 0:q.docs)==null?void 0:I.source}}};const H=["Standard","DismissableTag","SmallTag","SmallDismissableTag","DisabledDismissableTag","Colors","ColorStandardTag","ColorStrongTag"],K=Object.freeze(Object.defineProperty({__proto__:null,ColorStandardTag:i,ColorStrongTag:m,Colors:n,DisabledDismissableTag:t,DismissableTag:r,SmallDismissableTag:l,SmallTag:o,Standard:s,__namedExportsOrder:H,default:F},Symbol.toStringTag,{value:"Module"}));export{n as C,r as D,K as S,s as a,o as b,l as c,t as d,i as e,m as f};
