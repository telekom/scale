import{w as e,s as Me}from"./vue-Bqnjz1mc.js";/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */const v=Me("scale-button"),Ne={title:"Components/Button",component:v,argTypes:{variant:{control:"select",options:["primary","secondary","secondary-white","ghost"]}},args:{label:"Label"},parameters:{scaleActions:{extra:["click"]}}},a=(Ce,{argTypes:$e})=>({components:{ScaleButton:v},props:{label:String,icon:String,...v.props},template:`
  <div style="${Ce.variant==="secondary-white"?"background-color: var(--telekom-color-primary-standard); padding: var(--telekom-spacing-unit-x3);":""}">
  <scale-button
      :disabled="disabled"
      :size="size"
      :href="href"
      :download="download"
      :target="target"
      :type="type"
      :name="name"
      :value="value"
      :variant="variant"
      :icon-position="icon === 'after' ? 'after' : 'before'"
      :icon-only="iconOnly"
      :inner-tabindex="innerTabindex"
      :inner-aria-label="innerAriaLabel"
      :styles="styles"
      @click="action('clicked')"
    >
      <scale-icon-content-heart v-if="icon === 'before'" />
      {{ iconOnly !== true ? label : null }}
      <scale-icon-content-heart accessibility-title="Add" v-if="iconOnly" />
      <scale-icon-navigation-right accessibility-title="Next" v-if="icon === 'after'" />
      <scale-icon-navigation-external-link accessibility-title="External link, opens in new tab" v-if="icon === 'external'" />
    </scale-button>
    </div>
  `}),r={name:"Standard",args:{label:"Label"},render:e(a)},n={name:"Secondary",args:{variant:"secondary"},render:e(a)},s={name:"Secondary White",args:{variant:"secondary-white"},render:e(a)},o={name:"Ghost Standard",args:{variant:"ghost"},render:e(a)},t={name:"Disabled",args:{disabled:!0},render:e(a)},l={name:"Secondary Disabled",args:{variant:"secondary",disabled:!0},render:e(a)},c={name:"Ghost Disabled",args:{variant:"ghost",disabled:!0},render:e(a)},i={name:"With Icon Before",args:{icon:"before"},render:e(a)},d={name:"With Icon After",args:{icon:"after"},render:e(a)},m={name:"Icon Only",args:{size:"large",iconOnly:!0},render:e(a)},p={name:"Link",args:{href:"https://example.com",target:"_blank"},render:e(a)},g={name:"Link Download",args:{href:"assets/welcome.png",download:"welcome.png",label:"Download"},render:e(a)},S={name:"External link",args:{href:"https://example.com",target:"_blank",label:"Label",icon:"external"},render:e(a)},u={name:"Small Standard",args:{size:"small",label:"Label"},render:e(a)},h={name:"Small Secondary",args:{size:"small",variant:"secondary"},render:e(a)},b={name:"Small Disabled",args:{size:"small",disabled:!0},render:e(a)},y={name:"Small Secondary Disabled",args:{size:"small",variant:"secondary",disabled:!0},render:e(a)},w={name:"Small With Icon Before",args:{size:"small",icon:"before"},render:e(a)},f={name:"Small With Icon After",args:{size:"small",icon:"after"},render:e(a)},k={name:"Small Icon Only",args:{size:"small",iconOnly:!0},render:e(a)},A={name:"Small Link",args:{size:"small",href:"https://example.com",target:"_blank"},render:e(a)},D={name:"Small Link Download",args:{size:"small",href:"assets/welcome.png",download:"welcome.png",label:"Download"},render:e(a)};var L,T,I;r.parameters={...r.parameters,docs:{...(L=r.parameters)==null?void 0:L.docs,source:{originalSource:`{
  name: 'Standard',
  args: {
    label: 'Label'
  },
  render: withArgs(Template)
}`,...(I=(T=r.parameters)==null?void 0:T.docs)==null?void 0:I.source}}};var z,x,W;n.parameters={...n.parameters,docs:{...(z=n.parameters)==null?void 0:z.docs,source:{originalSource:`{
  name: 'Secondary',
  args: {
    variant: 'secondary'
  },
  render: withArgs(Template)
}`,...(W=(x=n.parameters)==null?void 0:x.docs)==null?void 0:W.source}}};var O,_,B;s.parameters={...s.parameters,docs:{...(O=s.parameters)==null?void 0:O.docs,source:{originalSource:`{
  name: 'Secondary White',
  args: {
    variant: 'secondary-white'
  },
  render: withArgs(Template)
}`,...(B=(_=s.parameters)==null?void 0:_.docs)==null?void 0:B.source}}};var G,E,j;o.parameters={...o.parameters,docs:{...(G=o.parameters)==null?void 0:G.docs,source:{originalSource:`{
  name: 'Ghost Standard',
  args: {
    variant: 'ghost'
  },
  render: withArgs(Template)
}`,...(j=(E=o.parameters)==null?void 0:E.docs)==null?void 0:j.source}}};var C,M,N;t.parameters={...t.parameters,docs:{...(C=t.parameters)==null?void 0:C.docs,source:{originalSource:`{
  name: 'Disabled',
  args: {
    disabled: true
  },
  render: withArgs(Template)
}`,...(N=(M=t.parameters)==null?void 0:M.docs)==null?void 0:N.source}}};var P,$,q;l.parameters={...l.parameters,docs:{...(P=l.parameters)==null?void 0:P.docs,source:{originalSource:`{
  name: 'Secondary Disabled',
  args: {
    variant: 'secondary',
    disabled: true
  },
  render: withArgs(Template)
}`,...(q=($=l.parameters)==null?void 0:$.docs)==null?void 0:q.source}}};var F,H,J;c.parameters={...c.parameters,docs:{...(F=c.parameters)==null?void 0:F.docs,source:{originalSource:`{
  name: 'Ghost Disabled',
  args: {
    variant: 'ghost',
    disabled: true
  },
  render: withArgs(Template)
}`,...(J=(H=c.parameters)==null?void 0:H.docs)==null?void 0:J.source}}};var K,Q,R;i.parameters={...i.parameters,docs:{...(K=i.parameters)==null?void 0:K.docs,source:{originalSource:`{
  name: 'With Icon Before',
  args: {
    icon: 'before'
  },
  render: withArgs(Template)
}`,...(R=(Q=i.parameters)==null?void 0:Q.docs)==null?void 0:R.source}}};var U,V,X;d.parameters={...d.parameters,docs:{...(U=d.parameters)==null?void 0:U.docs,source:{originalSource:`{
  name: 'With Icon After',
  args: {
    icon: 'after'
  },
  render: withArgs(Template)
}`,...(X=(V=d.parameters)==null?void 0:V.docs)==null?void 0:X.source}}};var Y,Z,ee;m.parameters={...m.parameters,docs:{...(Y=m.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  name: 'Icon Only',
  args: {
    size: 'large',
    iconOnly: true
  },
  render: withArgs(Template)
}`,...(ee=(Z=m.parameters)==null?void 0:Z.docs)==null?void 0:ee.source}}};var ae,re,ne;p.parameters={...p.parameters,docs:{...(ae=p.parameters)==null?void 0:ae.docs,source:{originalSource:`{
  name: 'Link',
  args: {
    href: 'https://example.com',
    target: '_blank'
  },
  render: withArgs(Template)
}`,...(ne=(re=p.parameters)==null?void 0:re.docs)==null?void 0:ne.source}}};var se,oe,te;g.parameters={...g.parameters,docs:{...(se=g.parameters)==null?void 0:se.docs,source:{originalSource:`{
  name: 'Link Download',
  args: {
    href: 'assets/welcome.png',
    download: 'welcome.png',
    label: 'Download'
  },
  render: withArgs(Template)
}`,...(te=(oe=g.parameters)==null?void 0:oe.docs)==null?void 0:te.source}}};var le,ce,ie;S.parameters={...S.parameters,docs:{...(le=S.parameters)==null?void 0:le.docs,source:{originalSource:`{
  name: 'External link',
  args: {
    href: 'https://example.com',
    target: '_blank',
    label: 'Label',
    icon: 'external'
  },
  render: withArgs(Template)
}`,...(ie=(ce=S.parameters)==null?void 0:ce.docs)==null?void 0:ie.source}}};var de,me,pe;u.parameters={...u.parameters,docs:{...(de=u.parameters)==null?void 0:de.docs,source:{originalSource:`{
  name: 'Small Standard',
  args: {
    size: 'small',
    label: 'Label'
  },
  render: withArgs(Template)
}`,...(pe=(me=u.parameters)==null?void 0:me.docs)==null?void 0:pe.source}}};var ge,Se,ue;h.parameters={...h.parameters,docs:{...(ge=h.parameters)==null?void 0:ge.docs,source:{originalSource:`{
  name: 'Small Secondary',
  args: {
    size: 'small',
    variant: 'secondary'
  },
  render: withArgs(Template)
}`,...(ue=(Se=h.parameters)==null?void 0:Se.docs)==null?void 0:ue.source}}};var he,be,ye;b.parameters={...b.parameters,docs:{...(he=b.parameters)==null?void 0:he.docs,source:{originalSource:`{
  name: 'Small Disabled',
  args: {
    size: 'small',
    disabled: true
  },
  render: withArgs(Template)
}`,...(ye=(be=b.parameters)==null?void 0:be.docs)==null?void 0:ye.source}}};var we,fe,ke;y.parameters={...y.parameters,docs:{...(we=y.parameters)==null?void 0:we.docs,source:{originalSource:`{
  name: 'Small Secondary Disabled',
  args: {
    size: 'small',
    variant: 'secondary',
    disabled: true
  },
  render: withArgs(Template)
}`,...(ke=(fe=y.parameters)==null?void 0:fe.docs)==null?void 0:ke.source}}};var Ae,De,ve;w.parameters={...w.parameters,docs:{...(Ae=w.parameters)==null?void 0:Ae.docs,source:{originalSource:`{
  name: 'Small With Icon Before',
  args: {
    size: 'small',
    icon: 'before'
  },
  render: withArgs(Template)
}`,...(ve=(De=w.parameters)==null?void 0:De.docs)==null?void 0:ve.source}}};var Le,Te,Ie;f.parameters={...f.parameters,docs:{...(Le=f.parameters)==null?void 0:Le.docs,source:{originalSource:`{
  name: 'Small With Icon After',
  args: {
    size: 'small',
    icon: 'after'
  },
  render: withArgs(Template)
}`,...(Ie=(Te=f.parameters)==null?void 0:Te.docs)==null?void 0:Ie.source}}};var ze,xe,We;k.parameters={...k.parameters,docs:{...(ze=k.parameters)==null?void 0:ze.docs,source:{originalSource:`{
  name: 'Small Icon Only',
  args: {
    size: 'small',
    iconOnly: true
  },
  render: withArgs(Template)
}`,...(We=(xe=k.parameters)==null?void 0:xe.docs)==null?void 0:We.source}}};var Oe,_e,Be;A.parameters={...A.parameters,docs:{...(Oe=A.parameters)==null?void 0:Oe.docs,source:{originalSource:`{
  name: 'Small Link',
  args: {
    size: 'small',
    href: 'https://example.com',
    target: '_blank'
  },
  render: withArgs(Template)
}`,...(Be=(_e=A.parameters)==null?void 0:_e.docs)==null?void 0:Be.source}}};var Ge,Ee,je;D.parameters={...D.parameters,docs:{...(Ge=D.parameters)==null?void 0:Ge.docs,source:{originalSource:`{
  name: 'Small Link Download',
  args: {
    size: 'small',
    href: 'assets/welcome.png',
    download: 'welcome.png',
    label: 'Download'
  },
  render: withArgs(Template)
}`,...(je=(Ee=D.parameters)==null?void 0:Ee.docs)==null?void 0:je.source}}};const Pe=["Standard","Secondary","SecondaryWhite","GhostStandard","Disabled","SecondaryDisabled","GhostDisabled","WithIconBefore","WithIconAfter","IconOnly","Link","LinkDownload","ExternalLink","SmallStandard","SmallSecondary","SmallDisabled","SmallSecondaryDisabled","SmallWithIconBefore","SmallWithIconAfter","SmallIconOnly","SmallLink","SmallLinkDownload"],Fe=Object.freeze(Object.defineProperty({__proto__:null,Disabled:t,ExternalLink:S,GhostDisabled:c,GhostStandard:o,IconOnly:m,Link:p,LinkDownload:g,Secondary:n,SecondaryDisabled:l,SecondaryWhite:s,SmallDisabled:b,SmallIconOnly:k,SmallLink:A,SmallLinkDownload:D,SmallSecondary:h,SmallSecondaryDisabled:y,SmallStandard:u,SmallWithIconAfter:f,SmallWithIconBefore:w,Standard:r,WithIconAfter:d,WithIconBefore:i,__namedExportsOrder:Pe,default:Ne},Symbol.toStringTag,{value:"Module"}));export{t as D,S as E,o as G,m as I,p as L,Fe as S,i as W,r as a,n as b,s as c,l as d,c as e,d as f,g,u as h,h as i,b as j,y as k,w as l,f as m,k as n,A as o,D as p};
