import{w as e,s as oe}from"./vue-Bqnjz1mc.js";/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */const h=oe("scale-chip",{props:{styles:{type:String,default:"switch"}}}),pe={title:"Components/Chip",component:h,argTypes:{type:{description:`"persistent" (default) — Chip is toggleable: clicking or pressing Space toggles selected and emits the change event (scale-change).
                    "dynamic" — Chip is dismissable: clicking the chip does not toggle selection (selection must be managed externally). When selected, a close/dismiss button is shown; clicking that button emits the close event (scale-close).`,control:{type:"select",options:["dynamic","persistent"]}},disabled:{description:"only valid for persistent type"}}},a=(y,{argTypes:v})=>({components:{ScaleChip:h},props:{label:String,...h.props},template:`
        <ScaleChip
            :variant="variant"
            :type="type"
            :selected="selected"
            :disabled="disabled"
            :styles="styles"
            :label="label"
            :dismiss-text="dismissText"
            :checkmark-accessibility-title="checkmarkAccessibilityTitle"
            :checkmark-decorative="checkmarkDecorative"
            :aria-role-title="ariaRoleTitle"
            :aria-checked-state="ariaCheckedState"
        >{{label}}</ScaleChip>
  `}),me=(y,{argTypes:v})=>({props:{label:String,...h.props},template:`
 <scale-chip
      :selected="selected"
      :type="type"
      :label="label"
      :disabled="disabled"
      :styles="styles"
      :checkmark-accessibility-title="checkmarkAccessibilityTitle"
      :checkmark-decorative="checkmarkDecorative"
      >
      {{label}}
      <div slot="chip-icon">
        <scale-icon-action-favorite accessibility-title="favorite" />
      </div>
    </scale-chip>
  `}),be=(y,{argTypes:v})=>({components:{ScaleChip:h},template:`
  <div>
    <div style="height: 20px;">Dismisable options:</div>
      <ul aria-label="selection" style="display: flex; list-style: none; padding: 0;">
        <li v-for="chipLabel in labels" :key="chipLabel" style="margin-right: 4px;">
          <ScaleChip
            type="dynamic"
            :label="chipLabel"
            :selected="selectedChip === chipLabel"
            @scale-close="removeChip(chipLabel)"
          >
            {{chipLabel}}
          </ScaleChip>
        </li>
       
      </ul>   
    </div>
  `,methods:{removeChip(de){this.labels=this.labels.filter(t=>t!==de),this.selectedChip=this.labels[0],this.$nextTick(()=>{const t=this.$el.querySelector("ul > li > scale-chip");if(t&&t.shadowRoot){const P=t.shadowRoot.querySelector("span > button");P&&P.focus()}})}},data:()=>({labels:["option 1","option 2","option 3","option 4"],selectedChip:"option 1"})}),s={name:"Standard",args:{label:"Label"},render:e(a)},r={name:"Persistent Standard",args:{label:"Label"},render:e(a)},n={name:"Persistent Standard Selected",args:{label:"Label",selected:!0},render:e(a)},l={name:"Persistent Standard Disabled",args:{label:"Label",disabled:!0},render:e(a)},i={name:"Persistent Standard Selected Disabled",args:{label:"Label",disabled:!0,selected:!0},render:e(a)},c={name:"Persistent Outline",args:{label:"Label",variant:"outline"},render:e(a)},d={name:"Persistent Outline Selected",args:{label:"Label",variant:"outline",selected:!0},render:e(a)},o={name:"Persistent Outline Disabled",args:{variant:"outlined",label:"Label",disabled:!0},render:e(a)},p={name:"Persistent Outline Selected Disabled",args:{variant:"outlined",label:"Label",disabled:!0,selected:!0},render:e(a)},m={name:"Dynamic Suggestion",args:{label:"Label",type:"dynamic",variant:"standard"},render:e(a)},b={name:"Dynamic Selection Standard",args:{label:"Label",type:"dynamic",variant:"standard",selected:!0},render:e(a)},u={name:"Dynamic Selection Outline",args:{label:"Label",type:"dynamic",variant:"outline",selected:!0},render:e(a)},g={name:"Icon+Text",args:{label:"Label"},render:e(me)},S={name:"Interactive",render:e(be)};var D,L,T;s.parameters={...s.parameters,docs:{...(D=s.parameters)==null?void 0:D.docs,source:{originalSource:`{
  name: 'Standard',
  args: {
    label: 'Label'
  },
  render: withArgs(Template)
}`,...(T=(L=s.parameters)==null?void 0:L.docs)==null?void 0:T.source}}};var k,O,w;r.parameters={...r.parameters,docs:{...(k=r.parameters)==null?void 0:k.docs,source:{originalSource:`{
  name: 'Persistent Standard',
  args: {
    label: 'Label'
  },
  render: withArgs(Template)
}`,...(w=(O=r.parameters)==null?void 0:O.docs)==null?void 0:w.source}}};var C,f,A;n.parameters={...n.parameters,docs:{...(C=n.parameters)==null?void 0:C.docs,source:{originalSource:`{
  name: 'Persistent Standard Selected',
  args: {
    label: 'Label',
    selected: true
  },
  render: withArgs(Template)
}`,...(A=(f=n.parameters)==null?void 0:f.docs)==null?void 0:A.source}}};var x,I,_;l.parameters={...l.parameters,docs:{...(x=l.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: 'Persistent Standard Disabled',
  args: {
    label: 'Label',
    disabled: true
  },
  render: withArgs(Template)
}`,...(_=(I=l.parameters)==null?void 0:I.docs)==null?void 0:_.source}}};var j,R,q;i.parameters={...i.parameters,docs:{...(j=i.parameters)==null?void 0:j.docs,source:{originalSource:`{
  name: 'Persistent Standard Selected Disabled',
  args: {
    label: 'Label',
    disabled: true,
    selected: true
  },
  render: withArgs(Template)
}`,...(q=(R=i.parameters)==null?void 0:R.docs)==null?void 0:q.source}}};var $,z,E;c.parameters={...c.parameters,docs:{...($=c.parameters)==null?void 0:$.docs,source:{originalSource:`{
  name: 'Persistent Outline',
  args: {
    label: 'Label',
    variant: 'outline'
  },
  render: withArgs(Template)
}`,...(E=(z=c.parameters)==null?void 0:z.docs)==null?void 0:E.source}}};var M,W,B;d.parameters={...d.parameters,docs:{...(M=d.parameters)==null?void 0:M.docs,source:{originalSource:`{
  name: 'Persistent Outline Selected',
  args: {
    label: 'Label',
    variant: 'outline',
    selected: true
  },
  render: withArgs(Template)
}`,...(B=(W=d.parameters)==null?void 0:W.docs)==null?void 0:B.source}}};var F,G,H;o.parameters={...o.parameters,docs:{...(F=o.parameters)==null?void 0:F.docs,source:{originalSource:`{
  name: 'Persistent Outline Disabled',
  args: {
    variant: 'outlined',
    label: 'Label',
    disabled: true
  },
  render: withArgs(Template)
}`,...(H=(G=o.parameters)==null?void 0:G.docs)==null?void 0:H.source}}};var J,K,N;p.parameters={...p.parameters,docs:{...(J=p.parameters)==null?void 0:J.docs,source:{originalSource:`{
  name: 'Persistent Outline Selected Disabled',
  args: {
    variant: 'outlined',
    label: 'Label',
    disabled: true,
    selected: true
  },
  render: withArgs(Template)
}`,...(N=(K=p.parameters)==null?void 0:K.docs)==null?void 0:N.source}}};var Q,U,V;m.parameters={...m.parameters,docs:{...(Q=m.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  name: 'Dynamic Suggestion',
  args: {
    label: 'Label',
    type: 'dynamic',
    variant: 'standard'
  },
  render: withArgs(Template)
}`,...(V=(U=m.parameters)==null?void 0:U.docs)==null?void 0:V.source}}};var X,Y,Z;b.parameters={...b.parameters,docs:{...(X=b.parameters)==null?void 0:X.docs,source:{originalSource:`{
  name: 'Dynamic Selection Standard',
  args: {
    label: 'Label',
    type: 'dynamic',
    variant: 'standard',
    selected: true
  },
  render: withArgs(Template)
}`,...(Z=(Y=b.parameters)==null?void 0:Y.docs)==null?void 0:Z.source}}};var ee,ae,te;u.parameters={...u.parameters,docs:{...(ee=u.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  name: 'Dynamic Selection Outline',
  args: {
    label: 'Label',
    type: 'dynamic',
    variant: 'outline',
    selected: true
  },
  render: withArgs(Template)
}`,...(te=(ae=u.parameters)==null?void 0:ae.docs)==null?void 0:te.source}}};var se,re,ne;g.parameters={...g.parameters,docs:{...(se=g.parameters)==null?void 0:se.docs,source:{originalSource:`{
  name: 'Icon+Text',
  args: {
    label: 'Label'
  },
  render: withArgs(TemplateIcon)
}`,...(ne=(re=g.parameters)==null?void 0:re.docs)==null?void 0:ne.source}}};var le,ie,ce;S.parameters={...S.parameters,docs:{...(le=S.parameters)==null?void 0:le.docs,source:{originalSource:`{
  name: 'Interactive',
  render: withArgs(TemplateInteractive)
}`,...(ce=(ie=S.parameters)==null?void 0:ie.docs)==null?void 0:ce.source}}};const ue=["Standard","PersistentStandard","PersistentStandardSelected","PersistentStandardDisabled","PersistentStandardSelectedDisabled","PersistentOutline","PersistentOutlineSelected","PersistentOutlineDisabled","PersistentOutlineSelectedDisabled","DynamicSuggestion","DynamicSelectionStandard","DynamicSelectionOutline","IconText","Interactive"],Se=Object.freeze(Object.defineProperty({__proto__:null,DynamicSelectionOutline:u,DynamicSelectionStandard:b,DynamicSuggestion:m,IconText:g,Interactive:S,PersistentOutline:c,PersistentOutlineDisabled:o,PersistentOutlineSelected:d,PersistentOutlineSelectedDisabled:p,PersistentStandard:r,PersistentStandardDisabled:l,PersistentStandardSelected:n,PersistentStandardSelectedDisabled:i,Standard:s,__namedExportsOrder:ue,default:pe},Symbol.toStringTag,{value:"Module"}));export{m as D,g as I,r as P,Se as S,s as a,n as b,l as c,i as d,c as e,d as f,o as g,p as h,b as i,u as j,S as k};
