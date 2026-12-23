import{w as t,s as g}from"./vue-Bqnjz1mc.js";/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */const a=g("scale-list");g("scale-list-item");const C={title:"Components/List",component:a,subcomponents:{"scale-list-item":"scale-list-item"},argTypes:{styles:{control:!1}}},f=(h,{argTypes:O})=>({props:{...a.props},template:`
    <scale-list :ordered="ordered">
      <scale-list-item>Lorem ipsum dolor</scale-list-item>
      <scale-list-item>Sit amet
        <scale-list :ordered="ordered">
          <scale-list-item>Elementum nibh</scale-list-item>
          <scale-list-item>Penatibus et magnis
            <scale-list :ordered="ordered">
              <scale-list-item>Nulla facilisi</scale-list-item>
              <scale-list-item>Aliquam etiam</scale-list-item>
            </scale-list>
          </scale-list-item>
        </scale-list>
      </scale-list-item>
      <scale-list-item>Consetetur sadipscing</scale-list-item>
    </scale-list>
  `}),S=h=>({props:{...a.props},template:`
    <scale-list :ordered="ordered">
      <scale-list-item marker="false"><scale-icon-navigation-right size="16" decorative /> Lorem ipsum dolor</scale-list-item>
      <scale-list-item marker="false"><scale-icon-navigation-right size="16" decorative /> Sit amet</scale-list-item>
      <scale-list-item marker="false"><scale-icon-navigation-right size="16" decorative /> Consetetur sadipscing</scale-list-item>
    </scale-list>
  `}),e={name:"Ordered",args:{ordered:!0},render:t(f)},s={name:"Unordered",args:{ordered:!1},render:t(f)},r={name:"Unordered With Custom Icon",args:{ordered:!1},render:t(S)};var i,o,l;e.parameters={...e.parameters,docs:{...(i=e.parameters)==null?void 0:i.docs,source:{originalSource:`{
  name: 'Ordered',
  args: {
    ordered: true
  },
  render: withArgs(Template)
}`,...(l=(o=e.parameters)==null?void 0:o.docs)==null?void 0:l.source}}};var n,c,d;s.parameters={...s.parameters,docs:{...(n=s.parameters)==null?void 0:n.docs,source:{originalSource:`{
  name: 'Unordered',
  args: {
    ordered: false
  },
  render: withArgs(Template)
}`,...(d=(c=s.parameters)==null?void 0:c.docs)==null?void 0:d.source}}};var m,p,u;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
  name: 'Unordered With Custom Icon',
  args: {
    ordered: false
  },
  render: withArgs(TemplateCustomIcon)
}`,...(u=(p=r.parameters)==null?void 0:p.docs)==null?void 0:u.source}}};const U=["Ordered","Unordered","UnorderedWithCustomIcon"],v=Object.freeze(Object.defineProperty({__proto__:null,Ordered:e,Unordered:s,UnorderedWithCustomIcon:r,__namedExportsOrder:U,default:C},Symbol.toStringTag,{value:"Module"}));export{e as O,v as S,s as U,r as a};
