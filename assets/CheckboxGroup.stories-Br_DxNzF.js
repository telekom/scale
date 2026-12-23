import{w as r,s as S}from"./vue-Bqnjz1mc.js";/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */const s=S("scale-checkbox-group"),G={title:"Components/Checkbox Group",component:s,argTypes:{styles:{control:!1}}},T=(L,{argTypes:E})=>({components:{ScaleCheckboxGroup:s},props:s.props,template:`
    <ScaleCheckboxGroup
      :name="name"
      :label="label"
      :helper-text="helperText"
      :aria-label-checkbox-group="ariaLabelCheckboxGroup"
      :invalid="invalid"
      :select-text="selectText"
      :unselect-text="unselectText"
      :value="value"
      :input-id="inputId"
      :styles="styles"
      :status="status"
    >
      <scale-checkbox label="Checkbox Item 1" name="example" value="1"></scale-checkbox>
      <scale-checkbox label="Checkbox Item 2" name="example" value="2" checked></scale-checkbox>
      <scale-checkbox label="Checkbox Item 3" name="example" value="3"></scale-checkbox>
    </ScaleCheckboxGroup>
  `}),e={name:"Standard",args:{label:"Group Label",name:"group",value:""},render:r(T)},a={name:"Checkbox Disabled",args:{},render:r(()=>({template:`
        <scale-checkbox-group label="Group Label" name="group" value="">
          <scale-checkbox label="Checkbox Item 1" name="example" value="1" checked></scale-checkbox>
          <scale-checkbox label="Checkbox Item 2" name="example" value="2" checked disabled></scale-checkbox>
        </scale-checkbox-group>
      `}))},c={name:"Helper Text",args:{},render:r(()=>({template:`
        <scale-checkbox-group label="Group Label" name="group" value="" helper-text="Some info regarding the group">
          <scale-checkbox label="Checkbox Item 1" name="example" value="1"></scale-checkbox>
          <scale-checkbox label="Checkbox Item 2" name="example" value="2"></scale-checkbox>
          <scale-checkbox label="Checkbox Item 3" name="example" value="3"></scale-checkbox>
        </scale-checkbox-group>
      `}))},l={name:"Checkbox Error",args:{},render:r(()=>({template:`
        <scale-checkbox-group label="Group Label" name="group" value="" invalid helper-text="Some of the options have errors!">
          <scale-checkbox invalid label="Checkbox Item 1" helper-text="This is an error!" name="example" value="1"></scale-checkbox>
          <scale-checkbox label="Checkbox Item 2" name="example" value="2"></scale-checkbox>
          <scale-checkbox checked label="Checkbox Item 3" name="example" value="3"></scale-checkbox>
        </scale-checkbox-group>
      `}))},o={name:"Group Error",args:{},render:r(()=>({template:`
        <scale-checkbox-group invalid label="Group Label" name="group" value="" helper-text="Some error info regarding the group">
          <scale-checkbox label="Checkbox Item 1" name="example" value="1"></scale-checkbox>
          <scale-checkbox label="Checkbox Item 2" name="example" value="2"></scale-checkbox>
          <scale-checkbox label="Checkbox Item 3" name="example" value="3"></scale-checkbox>
        </scale-checkbox-group>
      `}))};var n,b,t;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  name: 'Standard',
  args: {
    label: 'Group Label',
    name: 'group',
    value: ''
  },
  render: withArgs(Template)
}`,...(t=(b=e.parameters)==null?void 0:b.docs)==null?void 0:t.source}}};var x,m,p;a.parameters={...a.parameters,docs:{...(x=a.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: 'Checkbox Disabled',
  args: {},
  render: withArgs(() => ({
    template: \`
        <scale-checkbox-group label="Group Label" name="group" value="">
          <scale-checkbox label="Checkbox Item 1" name="example" value="1" checked></scale-checkbox>
          <scale-checkbox label="Checkbox Item 2" name="example" value="2" checked disabled></scale-checkbox>
        </scale-checkbox-group>
      \`
  }))
}`,...(p=(m=a.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};var h,k,u;c.parameters={...c.parameters,docs:{...(h=c.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: 'Helper Text',
  args: {},
  render: withArgs(() => ({
    template: \`
        <scale-checkbox-group label="Group Label" name="group" value="" helper-text="Some info regarding the group">
          <scale-checkbox label="Checkbox Item 1" name="example" value="1"></scale-checkbox>
          <scale-checkbox label="Checkbox Item 2" name="example" value="2"></scale-checkbox>
          <scale-checkbox label="Checkbox Item 3" name="example" value="3"></scale-checkbox>
        </scale-checkbox-group>
      \`
  }))
}`,...(u=(k=c.parameters)==null?void 0:k.docs)==null?void 0:u.source}}};var d,g,i;l.parameters={...l.parameters,docs:{...(d=l.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'Checkbox Error',
  args: {},
  render: withArgs(() => ({
    template: \`
        <scale-checkbox-group label="Group Label" name="group" value="" invalid helper-text="Some of the options have errors!">
          <scale-checkbox invalid label="Checkbox Item 1" helper-text="This is an error!" name="example" value="1"></scale-checkbox>
          <scale-checkbox label="Checkbox Item 2" name="example" value="2"></scale-checkbox>
          <scale-checkbox checked label="Checkbox Item 3" name="example" value="3"></scale-checkbox>
        </scale-checkbox-group>
      \`
  }))
}`,...(i=(g=l.parameters)==null?void 0:g.docs)==null?void 0:i.source}}};var v,C,I;o.parameters={...o.parameters,docs:{...(v=o.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: 'Group Error',
  args: {},
  render: withArgs(() => ({
    template: \`
        <scale-checkbox-group invalid label="Group Label" name="group" value="" helper-text="Some error info regarding the group">
          <scale-checkbox label="Checkbox Item 1" name="example" value="1"></scale-checkbox>
          <scale-checkbox label="Checkbox Item 2" name="example" value="2"></scale-checkbox>
          <scale-checkbox label="Checkbox Item 3" name="example" value="3"></scale-checkbox>
        </scale-checkbox-group>
      \`
  }))
}`,...(I=(C=o.parameters)==null?void 0:C.docs)==null?void 0:I.source}}};const f=["Standard","CheckboxDisabled","HelperText","CheckboxError","GroupError"],y=Object.freeze(Object.defineProperty({__proto__:null,CheckboxDisabled:a,CheckboxError:l,GroupError:o,HelperText:c,Standard:e,__namedExportsOrder:f,default:G},Symbol.toStringTag,{value:"Module"}));export{a as C,o as G,c as H,y as S,e as a,l as b};
