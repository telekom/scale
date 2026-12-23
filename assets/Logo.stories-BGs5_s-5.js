import{w as n,s as f}from"./vue-Bqnjz1mc.js";/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */const o=f("scale-logo",{props:{focusable:{type:Boolean,default:!1},language:{type:String,default:"de"}}}),b={title:"Components/Logo",component:o},s=(L,{argTypes:k})=>({components:{ScaleLogo:o},props:{label:String,...o.props},template:`
    <div :style="variant === 'white' ? 'background: #e20074; padding: 12px;' : null">
        <scale-logo
            :variant="variant"
            :transparent="transparent"
            :language="language"
            :size="size"
            :href="href"
            :logo-title="logoTitle"
            :logo-hide-title="logoHideTitle"
            :styles="styles"
        >
        </scale-logo>
    </div>
    `}),e={name:"Standard",args:{},render:n(s)},r={name:"White",args:{variant:"white"},render:n(s)},a={name:"Sizing",args:{size:100},render:n(s)},t={name:"Link",args:{language:"de",href:"https://www.telekom.de/start",logoTitle:"Telekom Logo – Erleben, was verbindet – Zur Startseite"},render:n(s)};var i,l,g;e.parameters={...e.parameters,docs:{...(i=e.parameters)==null?void 0:i.docs,source:{originalSource:`{
  name: 'Standard',
  args: {},
  render: withArgs(Template)
}`,...(g=(l=e.parameters)==null?void 0:l.docs)==null?void 0:g.source}}};var d,p,c;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'White',
  args: {
    variant: 'white'
  },
  render: withArgs(Template)
}`,...(c=(p=r.parameters)==null?void 0:p.docs)==null?void 0:c.source}}};var m,u,S;a.parameters={...a.parameters,docs:{...(m=a.parameters)==null?void 0:m.docs,source:{originalSource:`{
  name: 'Sizing',
  args: {
    size: 100
  },
  render: withArgs(Template)
}`,...(S=(u=a.parameters)==null?void 0:u.docs)==null?void 0:S.source}}};var h,w,T;t.parameters={...t.parameters,docs:{...(h=t.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: 'Link',
  args: {
    language: 'de',
    href: 'https://www.telekom.de/start',
    logoTitle: 'Telekom Logo – Erleben, was verbindet – Zur Startseite'
  },
  render: withArgs(Template)
}`,...(T=(w=t.parameters)==null?void 0:w.docs)==null?void 0:T.source}}};const v=["Standard","White","Sizing","Link"],y=Object.freeze(Object.defineProperty({__proto__:null,Link:t,Sizing:a,Standard:e,White:r,__namedExportsOrder:v,default:b},Symbol.toStringTag,{value:"Module"}));export{t as L,y as S,r as W,e as a,a as b};
