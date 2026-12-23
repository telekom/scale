import{w as t,s as k}from"./vue-Bqnjz1mc.js";/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */const w=k("scale-link",{props:{withIcon:{type:Boolean,default:!1}}}),S={title:"Components/Link",component:w,argTypes:{styles:{control:!1}}},i=y=>({props:{label:String,...w.props},template:`
    <scale-link
      :href="href"
      :disabled="disabled"
      :styles="styles"
      :omit-underline="omitUnderline"
      :icon-position="iconPosition"
      :download="download"
      :hreflang="hreflang"
      :referrerpolicy="referrerpolicy"
      :rel="rel"
      :target="target"
      :type="type"
      :inner-tabindex="innerTabindex"
      :withIcon="withIcon"
    >
      {{ label }}
      <scale-icon-navigation-external-link
        v-if="withIcon"
        size="16"
        slot="icon"
        accessibility-title="open link in new tab"
      ></scale-icon-navigation-external-link>
    </scale-link>
    `}),e={name:"Standard",args:{label:"A link",href:"#top",disabled:!1,omitUnderline:!1,withIcon:!1,iconPosition:"after",download:!1},render:t(i)},n={name:"Disabled",args:{label:"A link, disabled",disabled:!0},render:t(i)},a={name:"With Icon",args:{label:"A link, with an icon",href:"#top",withIcon:!0,target:"_blank"},render:t(i)},r={name:"No underline",args:{label:"A link, without an underline",omitUnderline:!0,innerTabindex:0},render:t(i)};var o,s,l;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
  name: 'Standard',
  args: {
    label: 'A link',
    href: '#top',
    disabled: false,
    omitUnderline: false,
    withIcon: false,
    iconPosition: 'after',
    download: false
  },
  render: withArgs(Template)
}`,...(l=(s=e.parameters)==null?void 0:s.docs)==null?void 0:l.source}}};var d,c,p;n.parameters={...n.parameters,docs:{...(d=n.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'Disabled',
  args: {
    label: 'A link, disabled',
    disabled: true
  },
  render: withArgs(Template)
}`,...(p=(c=n.parameters)==null?void 0:c.docs)==null?void 0:p.source}}};var m,b,g;a.parameters={...a.parameters,docs:{...(m=a.parameters)==null?void 0:m.docs,source:{originalSource:`{
  name: 'With Icon',
  args: {
    label: 'A link, with an icon',
    href: '#top',
    withIcon: true,
    target: '_blank'
  },
  render: withArgs(Template)
}`,...(g=(b=a.parameters)==null?void 0:b.docs)==null?void 0:g.source}}};var u,h,f;r.parameters={...r.parameters,docs:{...(u=r.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: 'No underline',
  args: {
    label: 'A link, without an underline',
    omitUnderline: true,
    innerTabindex: 0
  },
  render: withArgs(Template)
}`,...(f=(h=r.parameters)==null?void 0:h.docs)==null?void 0:f.source}}};const A=["Standard","Disabled","WithIcon","NoUnderline"],T=Object.freeze(Object.defineProperty({__proto__:null,Disabled:n,NoUnderline:r,Standard:e,WithIcon:a,__namedExportsOrder:A,default:S},Symbol.toStringTag,{value:"Module"}));export{n as D,r as N,T as S,a as W,e as a};
