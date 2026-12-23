import{w as e,s as C}from"./vue-Bqnjz1mc.js";/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */const y=C("scale-slider"),H={title:"Components/Slider",component:y,argTypes:{styles:{control:!1}}},d=(B,{argTypes:F})=>({props:{...y.props},template:`
    <scale-slider
      :label="label"
      :value="value"
      :range="range"
      :value-from="valueFrom"
      :value-to="valueTo"
      :min="min"
      :max="max"
      :step="step"
      :show-step-marks="showStepMarks"
      :unit="unit"
      :unit-position="unitPosition"
      :decimals="decimals"
      :disabled="disabled"
      :show-value="String(showValue)"
      :name="name"
      :slider-id="sliderId"
      :helper-text="helperText"
      :platform="platform"
      :custom-color="customColor"
      :track-small="trackSmall"
      :thumb-large="thumbLarge"
      :inner-aria-value-text="innerAriaValueText"
      >
    </scale-slider>
  `}),a={name:"Standard",args:{label:"Standard",value:42},render:e(d)},r={name:"Range",args:{label:"Temperature",range:!0,valueFrom:180,valueTo:330,max:500,unit:"ºC"},render:e(d)},s={name:"Step Marks",args:{label:"Step Marks",step:25,showStepMarks:!0,value:50,max:200},render:e(d)},n={name:"Helper Text",args:{label:"Alpha",value:.66,step:.01,decimals:2,max:1,helperText:"Between 0 and 1"},render:e(d)},l={name:"Disabled",args:{label:"Disabled",value:13,disabled:!0},render:e(d)},t={name:"Platform iOS",render:e(()=>({template:`
        <scale-slider label="iOS" value="25" platform="ios"></scale-slider>
      `}))},o={name:"Platform Android",render:e(()=>({template:`
        <scale-slider label="Android" value="75" platform="android"></scale-slider>
      `}))};var m,i,p;a.parameters={...a.parameters,docs:{...(m=a.parameters)==null?void 0:m.docs,source:{originalSource:`{
  name: 'Standard',
  args: {
    label: 'Standard',
    value: 42
  },
  render: withArgs(Template)
}`,...(p=(i=a.parameters)==null?void 0:i.docs)==null?void 0:p.source}}};var c,u,g;r.parameters={...r.parameters,docs:{...(c=r.parameters)==null?void 0:c.docs,source:{originalSource:`{
  name: 'Range',
  args: {
    label: 'Temperature',
    range: true,
    valueFrom: 180,
    valueTo: 330,
    max: 500,
    unit: 'ºC'
  },
  render: withArgs(Template)
}`,...(g=(u=r.parameters)==null?void 0:u.docs)==null?void 0:g.source}}};var S,b,v;s.parameters={...s.parameters,docs:{...(S=s.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'Step Marks',
  args: {
    label: 'Step Marks',
    step: 25,
    showStepMarks: true,
    value: 50,
    max: 200
  },
  render: withArgs(Template)
}`,...(v=(b=s.parameters)==null?void 0:b.docs)==null?void 0:v.source}}};var h,T,x;n.parameters={...n.parameters,docs:{...(h=n.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: 'Helper Text',
  args: {
    label: 'Alpha',
    value: 0.66,
    step: 0.01,
    decimals: 2,
    max: 1,
    helperText: 'Between 0 and 1'
  },
  render: withArgs(Template)
}`,...(x=(T=n.parameters)==null?void 0:T.docs)==null?void 0:x.source}}};var f,A,w;l.parameters={...l.parameters,docs:{...(f=l.parameters)==null?void 0:f.docs,source:{originalSource:`{
  name: 'Disabled',
  args: {
    label: 'Disabled',
    value: 13,
    disabled: true
  },
  render: withArgs(Template)
}`,...(w=(A=l.parameters)==null?void 0:A.docs)==null?void 0:w.source}}};var k,P,M;t.parameters={...t.parameters,docs:{...(k=t.parameters)==null?void 0:k.docs,source:{originalSource:`{
  name: 'Platform iOS',
  render: withArgs(() => ({
    template: \`
        <scale-slider label="iOS" value="25" platform="ios"></scale-slider>
      \`
  }))
}`,...(M=(P=t.parameters)==null?void 0:P.docs)==null?void 0:M.source}}};var O,D,_;o.parameters={...o.parameters,docs:{...(O=o.parameters)==null?void 0:O.docs,source:{originalSource:`{
  name: 'Platform Android',
  render: withArgs(() => ({
    template: \`
        <scale-slider label="Android" value="75" platform="android"></scale-slider>
      \`
  }))
}`,...(_=(D=o.parameters)==null?void 0:D.docs)==null?void 0:_.source}}};const R=["Standard","Range","StepMarks","HelperText","Disabled","PlatformIOs","PlatformAndroid"],j=Object.freeze(Object.defineProperty({__proto__:null,Disabled:l,HelperText:n,PlatformAndroid:o,PlatformIOs:t,Range:r,Standard:a,StepMarks:s,__namedExportsOrder:R,default:H},Symbol.toStringTag,{value:"Module"}));export{l as D,n as H,t as P,r as R,j as S,a,s as b,o as c};
