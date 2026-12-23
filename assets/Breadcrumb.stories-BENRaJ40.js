import{w as o,s as n}from"./vue-Bqnjz1mc.js";/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */const a=n("scale-breadcrumb"),c={title:"Components/Breadcrumb",component:a},p=(l,{argTypes:m})=>({components:{ScaleBreadcrumb:a},props:{label:String,...a.props},template:`
    <scale-breadcrumb
      :separator="separator"
      :styles="styles"
    >
      <a href="#1">Home</a>
      <a href="#2">Page 1</a>
      <a href="#2">Page 2</a>
      <a href="#3">Current Page</a>
      <span v-if="separator === true" slot="separator">
        <scale-icon-navigation-right size={12} color="#6B6B6B"></scale-icon-navigation-right>
      </span>
    </scale-breadcrumb>
  `}),e={name:"Standard",args:{},render:o(p)};var r,t,s;e.parameters={...e.parameters,docs:{...(r=e.parameters)==null?void 0:r.docs,source:{originalSource:`{
  name: 'Standard',
  args: {},
  render: withArgs(Template)
}`,...(s=(t=e.parameters)==null?void 0:t.docs)==null?void 0:s.source}}};const d=["Standard"],g=Object.freeze(Object.defineProperty({__proto__:null,Standard:e,__namedExportsOrder:d,default:c},Symbol.toStringTag,{value:"Module"}));export{g as S,e as a};
