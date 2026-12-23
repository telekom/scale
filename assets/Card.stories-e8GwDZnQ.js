import{w as s,s as v}from"./vue-Bqnjz1mc.js";/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */const a=v("scale-card",{props:{rel:{type:String,default:"_self"}}}),y={title:"Components/Card",component:a,argTypes:{styles:{control:!1}}},o=(u,{argTypes:f})=>({components:{ScaleCard:a},props:{slot:String,...a.props},template:`
    <div :style="{ maxWidth: slot.startsWith('<div') ? '300px'  : 'auto' }">
        <scale-card
              :to="to"
              :target="target"
              :label="label"
              :rel="rel"
              :styles="styles"
            >
                <div v-if="slot.startsWith('<div')">
                    <div style="margin: -24px;">
                      <img style="display: block; width:100%;" src="assets/card-image.jpg" alt="placeholder" />
                      <div style="padding: 24px;"> 
                        <h4 style="margin: 0px 0 16px 0; font: var(--telekom-text-style-heading-4);">Blogpost Title </h4>
                        <span style="font: var(--telekom-text-style-body);"> Lorem ipsur dolor sit amet </span>
                      </div>
                    </div>
                </div>
                <div v-if="slot.startsWith('<span')">
                  <h4 style="margin: 0px 0 16px 0; font: var(--telekom-text-style-heading-4);">Blogpost Title </h4>
                  <span> Lorem ipsur dolor sit amet </span>
                </div>
                <div v-if="!slot.startsWith('<span') && !slot.startsWith('<div')">
                  {{ slot }}
                </div>                
        </scale-card>
    </div>
  `}),e={name:"Standard",args:{slot:"<span>Lorem ipsur dolor sit amet</span>",label:"Example Card"},render:s(o)},t={name:"With Link",args:{slot:"Lorem ipsur dolor sit amet",to:"https://example.com",target:"_blank",rel:"noopener noreferrer"},render:s(o)},r={name:"With Image",args:{slot:`<div style="margin: -24px;">
        <img style="display:block; width:100%;" src="assets/card-image" alt="placeholder" />
        <h4 style="margin: 0px 0 16px 0; font: var(--telekom-text-style-heading-4);"> Title </h4>
        <div style="padding: 24px;">Lorem ipsur dolor sit amet</div>
      </div>
      `,to:"https://example.com",target:"_blank",rel:"noopener noreferrer"},render:s(o)};var n,l,i;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  name: 'Standard',
  args: {
    slot: \`<span>Lorem ipsur dolor sit amet</span>\`,
    label: 'Example Card'
  },
  render: withArgs(Template)
}`,...(i=(l=e.parameters)==null?void 0:l.docs)==null?void 0:i.source}}};var p,d,m;t.parameters={...t.parameters,docs:{...(p=t.parameters)==null?void 0:p.docs,source:{originalSource:`{
  name: 'With Link',
  args: {
    slot: 'Lorem ipsur dolor sit amet',
    to: 'https://example.com',
    target: '_blank',
    rel: 'noopener noreferrer'
  },
  render: withArgs(Template)
}`,...(m=(d=t.parameters)==null?void 0:d.docs)==null?void 0:m.source}}};var c,g,h;r.parameters={...r.parameters,docs:{...(c=r.parameters)==null?void 0:c.docs,source:{originalSource:`{
  name: 'With Image',
  args: {
    slot: \`<div style="margin: -24px;">
        <img style="display:block; width:100%;" src="assets/card-image" alt="placeholder" />
        <h4 style="margin: 0px 0 16px 0; font: var(--telekom-text-style-heading-4);"> Title </h4>
        <div style="padding: 24px;">Lorem ipsur dolor sit amet</div>
      </div>
      \`,
    to: 'https://example.com',
    target: '_blank',
    rel: 'noopener noreferrer'
  },
  render: withArgs(Template)
}`,...(h=(g=r.parameters)==null?void 0:g.docs)==null?void 0:h.source}}};const x=["Standard","WithLink","WithImage"],k=Object.freeze(Object.defineProperty({__proto__:null,Standard:e,WithImage:r,WithLink:t,__namedExportsOrder:x,default:y},Symbol.toStringTag,{value:"Module"}));export{k as S,t as W,e as a,r as b};
