import{w as d,s as p}from"./vue-Bqnjz1mc.js";/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */const t=p("scale-divider"),m={title:"Components/Divider",component:t,argTypes:{}},l=(v,{argTypes:u})=>({components:{ScaleDivider:t},props:t.props,template:`
    <scale-divider
      :vertical="vertical"
      :styles="styles"
    >
    </scale-divider>
  `}),e={name:"Standard",args:{},render:d(l)},r={name:"Vertical",args:{vertical:!0,styles:`
        .divider--vertical {
          height: 150px !important
        }`},render:d(l)};var a,s,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
  name: 'Standard',
  args: {},
  render: withArgs(Template)
}`,...(n=(s=e.parameters)==null?void 0:s.docs)==null?void 0:n.source}}};var o,i,c;r.parameters={...r.parameters,docs:{...(o=r.parameters)==null?void 0:o.docs,source:{originalSource:`{
  name: 'Vertical',
  args: {
    vertical: true,
    styles: \`
        .divider--vertical {
          height: 150px !important
        }\`
  },
  render: withArgs(Template)
}`,...(c=(i=r.parameters)==null?void 0:i.docs)==null?void 0:c.source}}};const g=["Standard","Vertical"],y=Object.freeze(Object.defineProperty({__proto__:null,Standard:e,Vertical:r,__namedExportsOrder:g,default:m},Symbol.toStringTag,{value:"Module"}));export{y as S,r as V,e as a};
