import{w as s,s as f}from"./vue-Bqnjz1mc.js";/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */const n=f("scale-dropdown-select",{props:{size:{type:String},readOnly:{type:Boolean}}});f("scale-dropdown-select-item");const T={title:"Components/Dropdown Select",component:n,subcomponents:{"scale-dropdown-select-item":"scale-dropdown-select-item"},argTypes:{hideLabelVisually:{description:"(optional) to hide the label."},ariaLabelSelected:{description:"(optional) Screen reader text appended to the selected element."},hcmLabelDisabled:{description:"(optional) Text displayed in high contrast mode only to indicate disabled state."},ariaDetailsId:{description:"(optional) id or space separated list of ids of elements that provide or link to additional related information."},floatingStrategy:{description:"see https://floating-ui.com/docs/computePosition#strategy "},allowClear:{description:"(optional) when set allows user to clear selected value using the added clearButton"}}},o=(A,{argTypes:E})=>({components:{ScaleDropdownSelect:n},props:{itemProps:{default:()=>({})},...n.props},data(){return{items:[{value:"caspar",label:"Caspar"},{value:"cedric",label:"Cedric"},{value:"cem",label:"Cem"}]}},template:`
    <div style="min-height: 350px;">
    <ScaleDropdownSelect
        :label="label"
        :helper-text="helperText"
        :invalid="invalid"
        :variant="variant"
        :disabled="disabled"
        :size="size"
        :value="value"
        :combobox-id="comboboxId"
        :hide-label-visually="hideLabelVisually"
        :floating-strategy="floatingStrategy"
        :read-only="readOnly"
        :transparent="transparent"
        :allowClear="allowClear"
        :aria-label-selected="ariaLabelSelected"
        :hcm-label-disabled="hcmLabelDisabled"
    >
      <scale-dropdown-select-item
        v-for="(item, index) in items"
        :key="index"
        :value="item.value"
        :disabled="itemProps[index]?.disabled"
      >{{ item.label }}</scale-dropdown-select-item>
</ScaleDropdownSelect>
</div>
  `}),e={name:"Standard",args:{label:"Select",value:"caspar"},render:s(o)},a={name:"Disabled",args:{label:"Disabled",disabled:!0},render:s(o)},r={name:"Disabled items",args:{label:"Individual items disabled",itemProps:{0:{disabled:!0},1:{disabled:!0}}},render:s(o)},l={name:"Error",args:{label:"Error",invalid:!0,helperText:"Something went wrong..."},render:s(o)},t={name:"allowClear",args:{label:"dropdown with clear button",allowClear:!0,value:"caspar"},render:s(o)};var d,i,c;e.parameters={...e.parameters,docs:{...(d=e.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'Standard',
  args: {
    label: 'Select',
    value: 'caspar'
  },
  render: withArgs(Template)
}`,...(c=(i=e.parameters)==null?void 0:i.docs)==null?void 0:c.source}}};var p,m,b;a.parameters={...a.parameters,docs:{...(p=a.parameters)==null?void 0:p.docs,source:{originalSource:`{
  name: 'Disabled',
  args: {
    label: 'Disabled',
    disabled: true
  },
  render: withArgs(Template)
}`,...(b=(m=a.parameters)==null?void 0:m.docs)==null?void 0:b.source}}};var u,g,w;r.parameters={...r.parameters,docs:{...(u=r.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: 'Disabled items',
  args: {
    label: 'Individual items disabled',
    itemProps: {
      0: {
        disabled: true
      },
      1: {
        disabled: true
      }
    }
  },
  render: withArgs(Template)
}`,...(w=(g=r.parameters)==null?void 0:g.docs)==null?void 0:w.source}}};var h,S,v;l.parameters={...l.parameters,docs:{...(h=l.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: 'Error',
  args: {
    label: 'Error',
    invalid: true,
    helperText: 'Something went wrong...'
  },
  render: withArgs(Template)
}`,...(v=(S=l.parameters)==null?void 0:S.docs)==null?void 0:v.source}}};var y,D,x;t.parameters={...t.parameters,docs:{...(y=t.parameters)==null?void 0:y.docs,source:{originalSource:`{
  name: 'allowClear',
  args: {
    label: 'dropdown with clear button',
    allowClear: true,
    value: 'caspar'
  },
  render: withArgs(Template)
}`,...(x=(D=t.parameters)==null?void 0:D.docs)==null?void 0:x.source}}};const C=["Standard","Disabled","DisabledItems","Error","Allowclear"],I=Object.freeze(Object.defineProperty({__proto__:null,Allowclear:t,Disabled:a,DisabledItems:r,Error:l,Standard:e,__namedExportsOrder:C,default:T},Symbol.toStringTag,{value:"Module"}));export{t as A,a as D,l as E,I as S,e as a,r as b};
