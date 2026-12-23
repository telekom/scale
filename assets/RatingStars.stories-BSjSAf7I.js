import{w as a,s as _}from"./vue-Bqnjz1mc.js";/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */const l=_("scale-rating-stars",{props:{rating:{type:Number,default:3}}}),C={title:"Components/Rating Stars",component:l},e=(H,{argTypes:I})=>({components:{ScaleRatingStars:l},props:{label:String,...l.props},template:`
  <scale-rating-stars
    :max-rating="maxRating"
    :max="max"
    :min-rating="minRating"
    :rating="rating"
    :star-size="starSize"
    :size="size"
    :disabled="disabled"
    :aria-label-translation="ariaLabelTranslation"
    :label="label"
    :readonly="readonly"
    :info-text="infoText"
    :hide-label="hideLabel"
    custom-styles
  >
  </scale-rating-stars>
    `}),r={name:"Info Text and custom Label",args:{rating:3,label:"Custom Rating Label"},render:a(e)},n={name:"Disabled",args:{disabled:!0,rating:2},render:a(e)},s={name:"Small",args:{rating:4,size:"small"},render:a(e)},t={name:"Aria Label Translation",args:{rating:1,ariaLabelTranslation:"$rating out of $maxRating stars"},render:a(e)},o={name:"Hidden Label",args:{rating:4,hideLabel:!0},render:a(e)},i={name:"Readonly",args:{rating:3,readonly:!0},render:a(e)};var m,d,g;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
  name: 'Info Text and custom Label',
  args: {
    rating: 3,
    label: 'Custom Rating Label'
  },
  render: withArgs(Template)
}`,...(g=(d=r.parameters)==null?void 0:d.docs)==null?void 0:g.source}}};var c,p,b;n.parameters={...n.parameters,docs:{...(c=n.parameters)==null?void 0:c.docs,source:{originalSource:`{
  name: 'Disabled',
  args: {
    disabled: true,
    rating: 2
  },
  render: withArgs(Template)
}`,...(b=(p=n.parameters)==null?void 0:p.docs)==null?void 0:b.source}}};var u,T,L;s.parameters={...s.parameters,docs:{...(u=s.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: 'Small',
  args: {
    rating: 4,
    size: 'small'
  },
  render: withArgs(Template)
}`,...(L=(T=s.parameters)==null?void 0:T.docs)==null?void 0:L.source}}};var S,x,A;t.parameters={...t.parameters,docs:{...(S=t.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'Aria Label Translation',
  args: {
    rating: 1,
    ariaLabelTranslation: '$rating out of $maxRating stars'
  },
  render: withArgs(Template)
}`,...(A=(x=t.parameters)==null?void 0:x.docs)==null?void 0:A.source}}};var R,f,y;o.parameters={...o.parameters,docs:{...(R=o.parameters)==null?void 0:R.docs,source:{originalSource:`{
  name: 'Hidden Label',
  args: {
    rating: 4,
    hideLabel: true
  },
  render: withArgs(Template)
}`,...(y=(f=o.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};var h,w,z;i.parameters={...i.parameters,docs:{...(h=i.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: 'Readonly',
  args: {
    rating: 3,
    readonly: true
  },
  render: withArgs(Template)
}`,...(z=(w=i.parameters)==null?void 0:w.docs)==null?void 0:z.source}}};const D=["InfoTextAndCustomLabel","Disabled","Small","AriaLabelTranslation","HiddenLabel","Readonly"],O=Object.freeze(Object.defineProperty({__proto__:null,AriaLabelTranslation:t,Disabled:n,HiddenLabel:o,InfoTextAndCustomLabel:r,Readonly:i,Small:s,__namedExportsOrder:D,default:C},Symbol.toStringTag,{value:"Module"}));export{t as A,n as D,o as H,r as I,i as R,O as S,s as a};
