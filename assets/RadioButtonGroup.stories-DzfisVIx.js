import{w as o,s as S}from"./vue-Bqnjz1mc.js";/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */const v=S("scale-radio-button-group");S("scale-radio-button");const N={title:"Components/Radio Button Group",component:v,subcomponents:{"scale-radio-button":"scale-radio-button"},argTypes:{status:{description:"DEPRECATED - invalid should replace status"}}},s=(G,P)=>({props:{groupName:{default:"example"},itemProps:{default:{}},...v.props},data(){return{items:Array.from({length:3},(f,n)=>({id:`choice-${n}`,label:"Radio Label",value:n}))}},template:`
    <scale-radio-button-group
      :label="label"
      :invalid="invalid"
      :helper-text="helperText"
      :status="status"
    >
      <scale-radio-button
        v-for="(item, index) in items"
        :key="item.id"
        :input-id="item.id"
        :name="groupName"
        :value="item.value"
        :label="item.label"
        :checked="itemProps[index]?.checked"
        :invalid="itemProps[index]?.invalid"
        :helper-text="itemProps[index]?.helperText"
        :disabled="itemProps[index]?.disabled"
        :status="status"
      ></scale-radio-button>
    </scale-radio-button-group>
  `}),e={name:"Standard",args:{label:"Group Label",groupName:"standard"},parameters:{controls:{exclude:["groupName"]}},render:o(s)},r={name:"Helper Text",args:{label:"Group Label",groupName:"helper-text",helperText:"Make sure to fill this"},render:o(s)},a={name:"Error",args:{label:"Group Label",groupName:"error",invalid:!0,helperText:"Something is wrong",itemProps:{0:{invalid:!0,checked:!0,helperText:"Error message"}}},render:o(s)},t={name:"Disabled",args:{label:"Group Label",groupName:"disabled",itemProps:{0:{disabled:!0}}},render:o(s)};var l,i,d;e.parameters={...e.parameters,docs:{...(l=e.parameters)==null?void 0:l.docs,source:{originalSource:`{
  name: 'Standard',
  args: {
    label: 'Group Label',
    groupName: 'standard'
  },
  parameters: {
    controls: {
      exclude: ['groupName']
    }
  },
  render: withArgs(Template)
}`,...(d=(i=e.parameters)==null?void 0:i.docs)==null?void 0:d.source}}};var p,u,m;r.parameters={...r.parameters,docs:{...(p=r.parameters)==null?void 0:p.docs,source:{originalSource:`{
  name: 'Helper Text',
  args: {
    label: 'Group Label',
    groupName: 'helper-text',
    helperText: 'Make sure to fill this'
  },
  render: withArgs(Template)
}`,...(m=(u=r.parameters)==null?void 0:u.docs)==null?void 0:m.source}}};var c,b,g;a.parameters={...a.parameters,docs:{...(c=a.parameters)==null?void 0:c.docs,source:{originalSource:`{
  name: 'Error',
  args: {
    label: 'Group Label',
    groupName: 'error',
    invalid: true,
    helperText: 'Something is wrong',
    itemProps: {
      0: {
        invalid: true,
        checked: true,
        helperText: 'Error message'
      }
    }
  },
  render: withArgs(Template)
}`,...(g=(b=a.parameters)==null?void 0:b.docs)==null?void 0:g.source}}};var h,x,T;t.parameters={...t.parameters,docs:{...(h=t.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: 'Disabled',
  args: {
    label: 'Group Label',
    groupName: 'disabled',
    itemProps: {
      0: {
        disabled: true
      }
    }
  },
  render: withArgs(Template)
}`,...(T=(x=t.parameters)==null?void 0:x.docs)==null?void 0:T.source}}};const E=["Standard","HelperText","Error","Disabled"],w=Object.freeze(Object.defineProperty({__proto__:null,Disabled:t,Error:a,HelperText:r,Standard:e,__namedExportsOrder:E,default:N},Symbol.toStringTag,{value:"Module"}));export{t as D,a as E,r as H,w as S,e as a};
