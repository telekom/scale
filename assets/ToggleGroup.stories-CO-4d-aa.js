import{w as e,s as U}from"./vue-Bqnjz1mc.js";/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */const r=U("scale-toggle-group"),X={title:"Deprecated Components/Toggle Group",component:r,subcomponents:{"scale-toggle-button":"scale-toggle-button"},argTypes:{background:{control:{type:"select",options:["white","grey"]}},size:{control:{type:"select",options:["xs","small","regular","large"]}},fullWidth:{control:{type:"boolean"}},ariaLabelTranslation:{control:{type:"text"}},colorScheme:{description:"Deprecated; variant should replace colorScheme"},variant:{control:{type:"select",options:["color","monochrome"]}}}},a=(p,{argTypes:b})=>({components:{ScaleToggleGroup:r},props:{label:String,icon:String,...r.props},template:`
    <scale-toggle-group
      :size="size"
      :background="background"
      :full-width="fullWidth"
      :disabled="disabled"
      :hide-border="hideBorder"
      :single-select="singleSelect"
      :aria-label-translation="ariaLabelTranslation"
      :variant="variant"
      :styles="styles"
    >
      <scale-toggle-button aria-label-toggle-button="Label">Label</scale-toggle-button>
      <scale-toggle-button aria-label-toggle-button="Label">Label</scale-toggle-button>
      <scale-toggle-button aria-label-toggle-button="Label" selected>Label</scale-toggle-button>
    </scale-toggle-group>
  `}),Y=(p,{argTypes:b})=>({components:{ScaleToggleGroup:r},props:{label:String,icon:String,...r.props},template:`
    <scale-toggle-group
      :size="size"
      :background="background"
      :full-width="fullWidth"
      :disabled="disabled"
      :hide-border="hideBorder"
      :single-select="singleSelect"
      :aria-label-translation="ariaLabelTranslation"
      :variant="variant"
      :styles="styles"
    >
      <scale-toggle-button 
        aria-label-toggle-button="Drück mich"
        aria-lang-selected="selektiert"
        aria-lang-deselected="deselektiert">Label
      </scale-toggle-button>
      <scale-toggle-button 
        aria-label-toggle-button="Drück mich"
        aria-lang-selected="selektiert"
        aria-lang-deselected="deselektiert">Label
      </scale-toggle-button>
      <scale-toggle-button 
        aria-label-toggle-button="Drück mich"
        aria-lang-selected="selektiert"
        aria-lang-deselected="deselektiert"
        selected
        >Label
      </scale-toggle-button>
    </scale-toggle-group>
  `}),R=(p,{argTypes:b})=>({components:{ScaleToggleGroup:r},props:{label:String,iconBefore:Boolean,...r.props},template:`
    <scale-toggle-group
      :size="size"
      :background="background"
      :full-width="fullWidth"
      :disabled="disabled"
      :hide-border="hideBorder"
      :single-select="singleSelect"
      :aria-label-translation="ariaLabelTranslation"
      :variant="variant"
      :styles="styles"
    >
      <scale-toggle-button v-if="iconBefore" aria-label-toggle-button="Label">
        <scale-icon-action-search /> Label
      </scale-toggle-button>
      <scale-toggle-button v-if="!iconBefore" icon-only="true" aria-label-toggle-button="search">
        <scale-icon-action-search />
      </scale-toggle-button>
      <scale-toggle-button v-if="iconBefore">
        <scale-icon-action-search /> Label
      </scale-toggle-button>
      <scale-toggle-button v-if="!iconBefore" icon-only="true" aria-label-toggle-button="search">
        <scale-icon-action-search />
      </scale-toggle-button>
      <scale-toggle-button v-if="iconBefore">
        <scale-icon-action-search /> Label
      </scale-toggle-button>
      <scale-toggle-button v-if="!iconBefore" icon-only="true" aria-label-toggle-button="search">
        <scale-icon-action-search />
      </scale-toggle-button>
    </scale-toggle-group>
  `}),t={name:"Standard",args:{},render:e(a)},o={name:"Monochrome Variant",args:{variant:"monochrome"},render:e(a)},s={name:"Grey Background",args:{background:"grey"},render:e(a)},n={name:"No Border",args:{hideBorder:!0},render:e(a)},l={name:"Small Size",args:{size:"small"},render:e(a)},c={name:"Full Width",args:{fullWidth:!0},render:e(a)},i={name:"Single Select",args:{singleSelect:!0},render:e(a)},g={name:"Disabled",args:{disabled:!0},render:e(a)},d={name:"Accessibility German",args:{ariaLabelTranslation:"wechsel schalter gruppe mit $slottedButtons schaltern"},render:e(Y)},u={name:"Icon Before",args:{iconBefore:!0},render:e(R)},m={name:"Icon Only",args:{iconBefore:!1},render:e(R)};var h,S,f;t.parameters={...t.parameters,docs:{...(h=t.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: 'Standard',
  args: {},
  render: withArgs(Template)
}`,...(f=(S=t.parameters)==null?void 0:S.docs)==null?void 0:f.source}}};var y,B,T;o.parameters={...o.parameters,docs:{...(y=o.parameters)==null?void 0:y.docs,source:{originalSource:`{
  name: 'Monochrome Variant',
  args: {
    variant: 'monochrome'
  },
  render: withArgs(Template)
}`,...(T=(B=o.parameters)==null?void 0:B.docs)==null?void 0:T.source}}};var k,w,A;s.parameters={...s.parameters,docs:{...(k=s.parameters)==null?void 0:k.docs,source:{originalSource:`{
  name: 'Grey Background',
  args: {
    background: 'grey'
  },
  render: withArgs(Template)
}`,...(A=(w=s.parameters)==null?void 0:w.docs)==null?void 0:A.source}}};var L,v,z;n.parameters={...n.parameters,docs:{...(L=n.parameters)==null?void 0:L.docs,source:{originalSource:`{
  name: 'No Border',
  args: {
    hideBorder: true
  },
  render: withArgs(Template)
}`,...(z=(v=n.parameters)==null?void 0:v.docs)==null?void 0:z.source}}};var G,I,D;l.parameters={...l.parameters,docs:{...(G=l.parameters)==null?void 0:G.docs,source:{originalSource:`{
  name: 'Small Size',
  args: {
    size: 'small'
  },
  render: withArgs(Template)
}`,...(D=(I=l.parameters)==null?void 0:I.docs)==null?void 0:D.source}}};var W,O,_;c.parameters={...c.parameters,docs:{...(W=c.parameters)==null?void 0:W.docs,source:{originalSource:`{
  name: 'Full Width',
  args: {
    fullWidth: true
  },
  render: withArgs(Template)
}`,...(_=(O=c.parameters)==null?void 0:O.docs)==null?void 0:_.source}}};var M,F,N;i.parameters={...i.parameters,docs:{...(M=i.parameters)==null?void 0:M.docs,source:{originalSource:`{
  name: 'Single Select',
  args: {
    singleSelect: true
  },
  render: withArgs(Template)
}`,...(N=(F=i.parameters)==null?void 0:F.docs)==null?void 0:N.source}}};var x,V,j;g.parameters={...g.parameters,docs:{...(x=g.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: 'Disabled',
  args: {
    disabled: true
  },
  render: withArgs(Template)
}`,...(j=(V=g.parameters)==null?void 0:V.docs)==null?void 0:j.source}}};var C,$,E;d.parameters={...d.parameters,docs:{...(C=d.parameters)==null?void 0:C.docs,source:{originalSource:`{
  name: 'Accessibility German',
  args: {
    ariaLabelTranslation: 'wechsel schalter gruppe mit $slottedButtons schaltern'
  },
  render: withArgs(TemplateAriaTranslation)
}`,...(E=($=d.parameters)==null?void 0:$.docs)==null?void 0:E.source}}};var P,q,H;u.parameters={...u.parameters,docs:{...(P=u.parameters)==null?void 0:P.docs,source:{originalSource:`{
  name: 'Icon Before',
  args: {
    iconBefore: true
  },
  render: withArgs(TemplateIcons)
}`,...(H=(q=u.parameters)==null?void 0:q.docs)==null?void 0:H.source}}};var J,K,Q;m.parameters={...m.parameters,docs:{...(J=m.parameters)==null?void 0:J.docs,source:{originalSource:`{
  name: 'Icon Only',
  args: {
    iconBefore: false
  },
  render: withArgs(TemplateIcons)
}`,...(Q=(K=m.parameters)==null?void 0:K.docs)==null?void 0:Q.source}}};const Z=["Standard","MonochromeVariant","GreyBackground","NoBorder","SmallSize","FullWidth","SingleSelect","Disabled","AccessibilityGerman","IconBefore","IconOnly"],ae=Object.freeze(Object.defineProperty({__proto__:null,AccessibilityGerman:d,Disabled:g,FullWidth:c,GreyBackground:s,IconBefore:u,IconOnly:m,MonochromeVariant:o,NoBorder:n,SingleSelect:i,SmallSize:l,Standard:t,__namedExportsOrder:Z,default:X},Symbol.toStringTag,{value:"Module"}));export{d as A,g as D,c as F,s as G,u as I,o as M,n as N,ae as S,t as a,l as b,i as c,m as d};
