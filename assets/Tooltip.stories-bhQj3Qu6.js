import{s as I,w as r}from"./vue-Bqnjz1mc.js";import{o as M,b as v,d as f,e as z}from"./vue.esm-bundler-CJuSetBl.js";import{_ as V}from"./_plugin-vue_export-helper-DlAUqK2U.js";const E={props:{content:{type:String},placement:{type:String},disabled:{type:Boolean},distance:{type:Number},opened:{type:Boolean},trigger:{type:String},flip:{type:Boolean},arrowOffset:{type:Number},arrowPadding:{type:Number},styles:String},emits:["scale-show","scale-before-show","scale-before-hide","scale-hide"],methods:{scaleShow(t){this.$emit("scale-show",t)},scaleBeforeShow(t){this.$emit("scale-before-show",t)},scaleBeforeHide(t){this.$emit("scale-before-hide",t)},scaleHide(t){this.$emit("scale-hide",t)}}};function q(t,a,n,U,W,o){return M(),v("div",{style:{padding:"30px 30px 30px 70px"}},[f("scale-tooltip",{"^content":(e=>e===!1?null:e)(n.content),"^placement":(e=>e===!1?null:e)(n.placement),"^disabled":(e=>e===!1?null:e)(n.disabled),"^distance":(e=>e===!1?null:e)(n.distance),"^opened":(e=>e===!1?null:e)(n.opened),"^trigger":(e=>e===!1?null:e)(n.trigger),"^flip":(e=>e===!1?"false":e)(n.flip),"^arrow-offset":(e=>e===!1?null:e)(n.arrowOffset),"^arrow-padding":(e=>e===!1?null:e)(n.arrowPadding),onScaleShow:a[0]||(a[0]=(...e)=>o.scaleShow&&o.scaleShow(...e)),onScaleBeforeShow:a[1]||(a[1]=(...e)=>o.scaleBeforeShow&&o.scaleBeforeShow(...e)),onScaleBeforeHide:a[2]||(a[2]=(...e)=>o.scaleBeforeHide&&o.scaleBeforeHide(...e)),onScaleHide:a[3]||(a[3]=(...e)=>o.scaleHide&&o.scaleHide(...e))},[z(t.$slots,"content"),f("scale-button",{"^disabled":(e=>e===!1?null:e)(n.disabled)},"Hover me",8,["^disabled"])],40,["^content","^placement","^disabled","^distance","^opened","^trigger","^flip","^arrow-offset","^arrow-padding"])])}const u=V(E,[["render",q]]);E.__docgenInfo={exportName:"default",displayName:"ScaleTooltip",description:"",tags:{},props:[{name:"content",type:{name:"string"}},{name:"placement",type:{name:"string"}},{name:"disabled",type:{name:"boolean"}},{name:"distance",type:{name:"number"}},{name:"opened",type:{name:"boolean"}},{name:"trigger",type:{name:"string"}},{name:"flip",type:{name:"boolean"}},{name:"arrowOffset",type:{name:"number"}},{name:"arrowPadding",type:{name:"number"}},{name:"styles",type:{name:"string"}}],events:[{name:"scale-show",type:{names:["undefined"]}},{name:"scale-before-show",type:{names:["undefined"]}},{name:"scale-before-hide",type:{names:["undefined"]}},{name:"scale-hide",type:{names:["undefined"]}}],slots:[{name:"content"}],sourceFiles:["/home/runner/work/scale/scale/packages/storybook-vue/stories/components/tooltip/ScaleTooltip.vue"]};/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */const G={title:"Components/Tooltip",component:I("scale-tooltip"),args:{disabled:!1,opened:!1,trigger:"hover focus",flip:!0}},g=(t,{argTypes:a})=>({components:{ScaleTooltip:u},props:{...u.props},template:`
    <ScaleTooltip
      :content="content"
      :placement="placement"
      :disabled="disabled"
      :distance="distance"
      :opened="opened"
      :trigger="trigger"
      :flip="flip"
      :styles="styles"
    >
    <scale-button></scale-button>
    </ScaleTooltip>
  `}),J=(t,{argTypes:a})=>({template:`
    <div style="padding: 30px 30px 30px 70px">
      <scale-tooltip trigger="click">
        <span slot="content">
          I'm a HTML-tooltip
          <scale-link href="https://github.com/telekom/scale"
          >with a link</scale-link
          >
        </span>
        <scale-button>Click me</scale-button>
      </scale-tooltip>
    </div>
  `}),K=(t,{argTypes:a})=>({template:`
    <div style="padding: 30px 30px 30px 70px">
      <scale-tooltip trigger="focus" content="Tooltip">
        <scale-button>Focus me</scale-button>
      </scale-tooltip>
    </div>
  `}),s={name:"Standard",args:{content:"Tooltip"},render:r(g)},l={name:"Placement-Left",args:{content:"Tooltip",placement:"left"},render:r(g)},c={name:"Placement-Right",args:{content:"Tooltip",placement:"right"},render:r(g)},i={name:"Placement-Below",args:{content:"Tooltip",placement:"bottom"},render:r(g)},d={name:"Trigger",args:{content:"Tooltip",trigger:"focus"},render:r(K)},m={name:"Slot",args:{},render:r(J)},p={name:"Disabled",args:{content:"Tooltip",disabled:!0},render:r(g)};var b,S,T;s.parameters={...s.parameters,docs:{...(b=s.parameters)==null?void 0:b.docs,source:{originalSource:`{
  name: 'Standard',
  args: {
    content: 'Tooltip'
  },
  render: withArgs(Template)
}`,...(T=(S=s.parameters)==null?void 0:S.docs)==null?void 0:T.source}}};var w,h,y;l.parameters={...l.parameters,docs:{...(w=l.parameters)==null?void 0:w.docs,source:{originalSource:`{
  name: 'Placement-Left',
  args: {
    content: 'Tooltip',
    placement: 'left'
  },
  render: withArgs(Template)
}`,...(y=(h=l.parameters)==null?void 0:h.docs)==null?void 0:y.source}}};var B,P,x;c.parameters={...c.parameters,docs:{...(B=c.parameters)==null?void 0:B.docs,source:{originalSource:`{
  name: 'Placement-Right',
  args: {
    content: 'Tooltip',
    placement: 'right'
  },
  render: withArgs(Template)
}`,...(x=(P=c.parameters)==null?void 0:P.docs)==null?void 0:x.source}}};var k,H,_;i.parameters={...i.parameters,docs:{...(k=i.parameters)==null?void 0:k.docs,source:{originalSource:`{
  name: 'Placement-Below',
  args: {
    content: 'Tooltip',
    placement: 'bottom'
  },
  render: withArgs(Template)
}`,...(_=(H=i.parameters)==null?void 0:H.docs)==null?void 0:_.source}}};var A,N,O;d.parameters={...d.parameters,docs:{...(A=d.parameters)==null?void 0:A.docs,source:{originalSource:`{
  name: 'Trigger',
  args: {
    content: 'Tooltip',
    trigger: 'focus'
  },
  render: withArgs(FocusTemplate)
}`,...(O=(N=d.parameters)==null?void 0:N.docs)==null?void 0:O.source}}};var D,L,F;m.parameters={...m.parameters,docs:{...(D=m.parameters)==null?void 0:D.docs,source:{originalSource:`{
  name: 'Slot',
  args: {},
  render: withArgs(SlotTemplate)
}`,...(F=(L=m.parameters)==null?void 0:L.docs)==null?void 0:F.source}}};var R,C,j;p.parameters={...p.parameters,docs:{...(R=p.parameters)==null?void 0:R.docs,source:{originalSource:`{
  name: 'Disabled',
  args: {
    content: 'Tooltip',
    disabled: true
  },
  render: withArgs(Template)
}`,...(j=(C=p.parameters)==null?void 0:C.docs)==null?void 0:j.source}}};const Q=["Standard","PlacementLeft","PlacementRight","PlacementBelow","Trigger","Slot","Disabled"],$=Object.freeze(Object.defineProperty({__proto__:null,Disabled:p,PlacementBelow:i,PlacementLeft:l,PlacementRight:c,Slot:m,Standard:s,Trigger:d,__namedExportsOrder:Q,default:G},Symbol.toStringTag,{value:"Module"}));export{p as D,l as P,$ as S,d as T,s as a,c as b,i as c,m as d};
