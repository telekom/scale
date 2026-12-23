import{w as s,s as _}from"./vue-Bqnjz1mc.js";/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */const e=_("scale-segmented-button"),f={title:"Components/Segmented Button",component:e,subcomponents:{"scale-segment":"scale-segment"}},H=(t,{argTypes:n})=>({components:{ScaleSegmentedButton:e},props:{label:String,icon:String,...e.props},template:`
    <ScaleSegmentedButton
      :size="size"
      :disabled="disabled"
      :multi-select="multiSelect"
      :styles="styles"
      :invalid="invalid"
      :helper-text="helperText"
      :full-width="fullWidth"
      :label="label"
      :selected-index="selectedIndex"
      :aria-label-translation="ariaLabelTranslation"
      :longest-button-width="longestButtonWidth"
    >
      <scale-segment selected>Apple</scale-segment>
      <scale-segment>One+</scale-segment>
      <scale-segment>Samsung</scale-segment>
      <scale-segment>Huawei</scale-segment>
    </ScaleSegmentedButton>
  `}),j=(t,{argTypes:n})=>({components:{ScaleSegmentedButton:e},props:{label:String,icon:String,...e.props},template:`
    <ScaleSegmentedButton
      :size="size"
      :disabled="disabled"
      :multi-select="multiSelect"
      :styles="styles"
    >
      <scale-segment selected>Apple</scale-segment>
      <scale-segment selected>One+</scale-segment>
      <scale-segment>Samsung</scale-segment>
      <scale-segment>Huawei</scale-segment>
    </ScaleSegmentedButton>
  `}),C=(t,{argTypes:n})=>({components:{ScaleSegmentedButton:e},props:{label:String,icon:String,...e.props},template:`
    <ScaleSegmentedButton
      :size="size"
      :disabled="disabled"
      :multi-select="multiSelect"
      :styles="styles"
    >
      <scale-segment selected><scale-icon-weather-cloudy slot="segment-icon"></scale-icon-weather-cloudy></scale-segment>
      <scale-segment><scale-icon-weather-rain slot="segment-icon"></scale-icon-weather-rain></scale-segment>
      <scale-segment><scale-icon-weather-sunny slot="segment-icon"></scale-icon-weather-sunny></scale-segment>
      <scale-segment><scale-icon-weather-heavy-snow slot="segment-icon"></scale-icon-weather-heavy-snow></scale-segment>
    </ScaleSegmentedButton>
  `}),W=(t,{argTypes:n})=>({components:{ScaleSegmentedButton:e},props:{label:String,icon:String,...e.props},template:`
    <ScaleSegmentedButton
      :size="size"
      :disabled="disabled"
      :multi-select="multiSelect"
      :styles="styles"
    >
      <scale-segment selected><scale-icon-device-device-phone slot="segment-icon"></scale-icon-device-device-phone>Apple</scale-segment>
      <scale-segment><scale-icon-device-device-phone slot="segment-icon"></scale-icon-device-device-phone>One+</scale-segment>
      <scale-segment><scale-icon-device-device-phone slot="segment-icon"></scale-icon-device-device-phone>Samsung</scale-segment>
      <scale-segment><scale-icon-device-device-phone slot="segment-icon"></scale-icon-device-device-phone>Huawei</scale-segment>
    </ScaleSegmentedButton>
  `}),E=(t,{argTypes:n})=>({components:{ScaleSegmentedButton:e},props:{label:String,icon:String,disabled:"true",...e.props},template:`
    <ScaleSegmentedButton
      :disabled="disabled"
      :size="size"
      :multi-select="multiSelect"
      :styles="styles"
      :invalid="invalid"
      :helper-text="helperText"
    >
      <scale-segment>Apple</scale-segment>
      <scale-segment selected>One+</scale-segment>
      <scale-segment>Samsung</scale-segment>
      <scale-segment>Huawei</scale-segment>
    </ScaleSegmentedButton>
  `}),P=(t,{argTypes:n})=>({components:{ScaleSegmentedButton:e},props:{label:String,icon:String,disabled:!0,...e.props},template:`
    <ScaleSegmentedButton
      :size="size"
      :disabled="disabled"
      :multi-select="multiSelect"
      :styles="styles"
      :invalid="invalid"
      :helper-text="helperText"
    >
      <scale-segment disabled>Apple</scale-segment>
      <scale-segment>One+</scale-segment>
      <scale-segment>Samsung</scale-segment>
      <scale-segment>Huawei</scale-segment>
    </ScaleSegmentedButton>
  `}),k=(t,{argTypes:n})=>({components:{ScaleSegmentedButton:e},props:{label:String,icon:String,invalid:Boolean,...e.props},template:`
    <ScaleSegmentedButton
      :invalid="invalid"
      :helper-text="helperText"
      :label="label"
    >
      <scale-segment>Apple</scale-segment>
      <scale-segment>One+</scale-segment>
      <scale-segment>Samsung</scale-segment>
      <scale-segment>Huawei</scale-segment>
    </ScaleSegmentedButton>
  `}),a={name:"Standard",args:{label:"Group Label"},render:s(H)},l={name:"MultiSelect",args:{multiSelect:!0,label:"Group Label"},render:s(j)},c={name:"Disabled Segment",args:{label:"Label"},render:s(P)},r={name:"Disabled Button",args:{label:"Label",disabled:!0},render:s(E)},o={name:"Icon only",args:{label:"Group Label"},render:s(C)},i={name:"Icon and Text",args:{label:"Group Label"},render:s(W)},m={name:"invalid",args:{invalid:!0},render:s(k)};var d,g,p;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'Standard',
  args: {
    label: 'Group Label'
  },
  render: withArgs(Template)
}`,...(p=(g=a.parameters)==null?void 0:g.docs)==null?void 0:p.source}}};var u,S,b;l.parameters={...l.parameters,docs:{...(u=l.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: 'MultiSelect',
  args: {
    multiSelect: true,
    label: 'Group Label'
  },
  render: withArgs(MultiSelectTemplate)
}`,...(b=(S=l.parameters)==null?void 0:S.docs)==null?void 0:b.source}}};var h,v,y;c.parameters={...c.parameters,docs:{...(h=c.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: 'Disabled Segment',
  args: {
    label: 'Label'
  },
  render: withArgs(DisabledSegmentTemplate)
}`,...(y=(v=c.parameters)==null?void 0:v.docs)==null?void 0:y.source}}};var T,w,B;r.parameters={...r.parameters,docs:{...(T=r.parameters)==null?void 0:T.docs,source:{originalSource:`{
  name: 'Disabled Button',
  args: {
    label: 'Label',
    disabled: true
  },
  render: withArgs(DisabledTemplate)
}`,...(B=(w=r.parameters)==null?void 0:w.docs)==null?void 0:B.source}}};var x,I,A;o.parameters={...o.parameters,docs:{...(x=o.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: 'Icon only',
  args: {
    label: 'Group Label'
  },
  render: withArgs(IconOnlyTemplate)
}`,...(A=(I=o.parameters)==null?void 0:I.docs)==null?void 0:A.source}}};var z,D,L;i.parameters={...i.parameters,docs:{...(z=i.parameters)==null?void 0:z.docs,source:{originalSource:`{
  name: 'Icon and Text',
  args: {
    label: 'Group Label'
  },
  render: withArgs(IconTextTemplate)
}`,...(L=(D=i.parameters)==null?void 0:D.docs)==null?void 0:L.source}}};var O,G,M;m.parameters={...m.parameters,docs:{...(O=m.parameters)==null?void 0:O.docs,source:{originalSource:`{
  name: 'invalid',
  args: {
    invalid: true
  },
  render: withArgs(InvalidTemplate)
}`,...(M=(G=m.parameters)==null?void 0:G.docs)==null?void 0:M.source}}};const q=["Standard","MultiSelect","DisabledSegment","DisabledButton","IconOnly","IconAndText","Invalid"],J=Object.freeze(Object.defineProperty({__proto__:null,DisabledButton:r,DisabledSegment:c,IconAndText:i,IconOnly:o,Invalid:m,MultiSelect:l,Standard:a,__namedExportsOrder:q,default:f},Symbol.toStringTag,{value:"Module"}));export{c as D,o as I,l as M,J as S,a,r as b,i as c,m as d};
