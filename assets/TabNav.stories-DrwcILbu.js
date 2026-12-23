import{s as f,w as t}from"./vue-Bqnjz1mc.js";import{o as l,b as n,d as e,f as u,g as b}from"./vue.esm-bundler-CJuSetBl.js";import{_ as E}from"./_plugin-vue_export-helper-DlAUqK2U.js";const C={props:{disabled:{type:Boolean,default:!1},preselected:{type:Boolean,default:!1},withIcon:{type:Boolean,default:!0},size:{type:String,default:"small"},small:{type:Boolean,default:!1}}};function F(D,j,s,U,W,Y){return l(),n("scale-tab-nav",{"^size":(a=>a===!1?null:a)(s.size)},[e("scale-tab-header",{"^disabled":(a=>a===!1?null:a)(!!s.disabled),slot:"tab"},[s.withIcon?(l(),n("scale-icon-home-home",{key:0})):u("",!0),b(" General ")],8,["^disabled"]),e("scale-tab-panel",{slot:"panel"},[e("p",{class:"scl-font-variant-body"}," Freegan kinfolk farm-to-table humblebrag cred, hammock bespoke small batch pabst. 90's tumblr whatever direct trade, organic master cleanse copper mug schlitz palo santo bushwick ethical pop-up chambray portland. Sartorial austin iceland street art, pug asymmetrical marfa mustache mumblecore. Shoreditch raclette knausgaard, swag enamel pin food truck everyday carry 3 wolf moon. ")]),e("scale-tab-header",{slot:"tab"},[s.withIcon?(l(),n("scale-icon-user-file-analytics",{key:0})):u("",!0),b(" Usage ")]),e("scale-tab-panel",{slot:"panel"},[e("p",{class:"scl-font-variant-body"}," Bespoke austin pork belly yuccie pop-up. Before they sold out YOLO kickstarter scenester meggings echo park aesthetic. Thundercats post-ironic wayfarers microdosing etsy hashtag seitan photo booth bitters. ")]),e("scale-tab-header",{"^selected":(a=>a===!1?null:a)(!!s.preselected),slot:"tab"},[s.withIcon?(l(),n("scale-icon-content-heart",{key:0})):u("",!0),b(" Style ")],8,["^selected"]),e("scale-tab-panel",{slot:"panel"},[e("p",{class:"scl-font-variant-body"}," Biodiesel chia af hoodie tumeric bespoke letterpress man bun fashion axe helvetica brunch godard cray viral prism. Street art tattooed bitters, ugh four loko selfies you probably haven't heard of them locavore bushwick. Tattooed 90's kinfolk, banh mi umami banjo palo santo cliche. Cray wolf godard skateboard celiac taxidermy tacos offal. ")]),e("scale-tab-header",{slot:"tab"},[s.withIcon?(l(),n("scale-icon-action-random",{key:0})):u("",!0),b(" Code ")]),e("scale-tab-panel",{slot:"panel"},[e("p",{class:"scl-font-variant-body"}," Asymmetrical tattooed chia, banh mi blog microdosing edison bulb meditation readymade drinking vinegar brunch irony. Whatever humblebrag 3 wolf moon kinfolk selvage. Listicle mumblecore forage paleo. Asymmetrical hella crucifix ethical. ")])],8,["^size"])}const g=E(C,[["render",F],["__scopeId","data-v-4e6749ba"]]);C.__docgenInfo={exportName:"default",displayName:"ScaleTabNav",description:"",tags:{},props:[{name:"disabled",type:{name:"boolean"},defaultValue:{func:!1,value:"false"}},{name:"preselected",type:{name:"boolean"},defaultValue:{func:!1,value:"false"}},{name:"withIcon",type:{name:"boolean"},defaultValue:{func:!1,value:"true"}},{name:"size",type:{name:"string"},defaultValue:{func:!1,value:"'small'"}},{name:"small",type:{name:"boolean"},defaultValue:{func:!1,value:"false"}}],sourceFiles:["/home/runner/work/scale/scale/packages/storybook-vue/stories/components/tab-navigation/ScaleTabNav.vue"]};/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */f("scale-tab-header");f("scale-tab-panel");const G={title:"Components/Tab Navigation",component:f("scale-tab-nav"),subcomponents:{"scale-tab-header":"scale-tab-header","scale-tab-panel":"scale-tab-panel"},argTypes:{styles:{control:!1}}},r=(D,{argTypes:j})=>({components:{ScaleTabNav:g},props:g.props,template:`
    <ScaleTabNav :disabled="disabled ? true : false" :preselected="preselected ? true : false" :size="size" :with-icon="withIcon"></ScaleTabNav>
  `}),o={name:"Text & Icon",args:{size:"small"},render:t(r)},c={name:"Text Only",args:{withIcon:!1,size:"small"},render:t(r)},i={name:"Disabled Tabs",args:{disabled:!0,withIcon:!1,size:"small"},render:t(r)},d={name:"Preselected Tab",args:{preselected:!0,withIcon:!1,size:"small"},render:t(r)},m={name:"Large, Text & Icon",args:{size:"large"},render:t(r)},p={name:"Large, Text Only",args:{size:"large",withIcon:!1},render:t(r)};var h,y,T;o.parameters={...o.parameters,docs:{...(h=o.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: 'Text & Icon',
  args: {
    size: 'small'
  },
  render: withArgs(Template)
}`,...(T=(y=o.parameters)==null?void 0:y.docs)==null?void 0:T.source}}};var w,k,v;c.parameters={...c.parameters,docs:{...(w=c.parameters)==null?void 0:w.docs,source:{originalSource:`{
  name: 'Text Only',
  args: {
    withIcon: false,
    size: 'small'
  },
  render: withArgs(Template)
}`,...(v=(k=c.parameters)==null?void 0:k.docs)==null?void 0:v.source}}};var x,I,z;i.parameters={...i.parameters,docs:{...(x=i.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: 'Disabled Tabs',
  args: {
    disabled: true,
    withIcon: false,
    size: 'small'
  },
  render: withArgs(Template)
}`,...(z=(I=i.parameters)==null?void 0:I.docs)==null?void 0:z.source}}};var S,_,O;d.parameters={...d.parameters,docs:{...(S=d.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'Preselected Tab',
  args: {
    preselected: true,
    withIcon: false,
    size: 'small'
  },
  render: withArgs(Template)
}`,...(O=(_=d.parameters)==null?void 0:_.docs)==null?void 0:O.source}}};var N,L,B;m.parameters={...m.parameters,docs:{...(N=m.parameters)==null?void 0:N.docs,source:{originalSource:`{
  name: 'Large, Text & Icon',
  args: {
    size: 'large'
  },
  render: withArgs(Template)
}`,...(B=(L=m.parameters)==null?void 0:L.docs)==null?void 0:B.source}}};var A,V,P;p.parameters={...p.parameters,docs:{...(A=p.parameters)==null?void 0:A.docs,source:{originalSource:`{
  name: 'Large, Text Only',
  args: {
    size: 'large',
    withIcon: false
  },
  render: withArgs(Template)
}`,...(P=(V=p.parameters)==null?void 0:V.docs)==null?void 0:P.source}}};const M=["TextIcon","TextOnly","DisabledTabs","PreselectedTab","LargeTextIcon","LargeTextOnly"],K=Object.freeze(Object.defineProperty({__proto__:null,DisabledTabs:i,LargeTextIcon:m,LargeTextOnly:p,PreselectedTab:d,TextIcon:o,TextOnly:c,__namedExportsOrder:M,default:G},Symbol.toStringTag,{value:"Module"}));export{i as D,m as L,d as P,K as S,o as T,c as a,p as b};
