import{w as o,s as T}from"./vue-Bqnjz1mc.js";/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */const n=T("scale-progress-bar"),P={title:"Components/Progress Bar",component:n,argTypes:{customColor:{description:" DEPRECATED - (optional) Progress bar customColor"}},parameters:{controls:{sort:"alpha"}}},c=(i,{argTypes:l})=>({components:{ScaleProgressBar:n},props:{...n.props},template:`
      <scale-progress-bar
        :custom-color="customColor"
        :disabled="disabled"
        :label="label"
        :has-error="hasError"
        :status-description="statusDescription"
        :show-status="showStatus"
        :percentageStart="percentageStart"
        :percentage="percentage"
        :styles="styles"
        :busy="busy"
        :icon="icon"
        :progress-bar-id="progressBarId"
        :mute="mute"
      >
      </scale-progress-bar>
  `}),x=(i,{argTypes:l})=>({components:{ScaleProgressBar:n},template:`
      <div>
          <ScaleProgressBar
            label="Download progress example"
            :custom-color="$data[$data.state].customColor"
            :has-error="$data[$data.state].hasError"
            :status-description="$data[$data.state].statusDescription"
            :show-status="$data[$data.state].showStatus"
            :percentage="$data.percentage"
          >
          </ScaleProgressBar>
          <br/>
          <!-- Vue 3 drops whitespace with a line break between elements; keep the spaces between the buttons on one line. -->
          <scale-button variant="secondary" size="small" @click="startSuccess">Start Success</scale-button> <scale-button variant="secondary" size="small" @click="startFailure">Start Failure</scale-button> <scale-button variant="secondary" size="small" @click="reset">Reset</scale-button>
      </div>
  `,methods:{startSuccess(){this.reset(),this.start("success")},startFailure(){this.reset(),this.start("failure")},start(p){const I=p==="success"?100:42;this.interval=setInterval(()=>{if(this.$data.percentage===I){clearInterval(this.interval),this.$data.state=p,this.interval=null;return}this.$data.percentage+=1},40)},reset(){clearInterval(this.interval),this.interval=null,this.$data.state="initial",this.$data.percentage=0}},data:()=>({interval:null,success:{statusDescription:"Upload complete"},failure:{hasError:!0,statusDescription:"Upload failed"},initial:{showStatus:!0},percentage:0,state:"initial",busy:!1})}),e={name:"Standard",args:{percentage:20,label:"Standard"},render:o(c)},t={name:"Description",args:{percentage:40,label:"Description",statusDescription:"Progress status description text",showStatus:!0},render:o(c)},r={name:"Completed",args:{percentage:100,showStatus:!1,statusDescription:"Upload complete",label:"Completed"},render:o(c)},a={name:"Error",args:{percentage:40,hasError:!0,showStatus:!0,statusDescription:"Upload failed",label:"Error"},render:o(c)},s={name:"Interactive",args:{percentage:0,label:"Interactive"},render:(i,l)=>x(i,l)};var d,u,m;e.parameters={...e.parameters,docs:{...(d=e.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'Standard',
  args: {
    percentage: 20,
    label: 'Standard'
  },
  render: withArgs(Template)
}`,...(m=(u=e.parameters)==null?void 0:u.docs)==null?void 0:m.source}}};var g,h,b;t.parameters={...t.parameters,docs:{...(g=t.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: 'Description',
  args: {
    percentage: 40,
    label: 'Description',
    statusDescription: 'Progress status description text',
    showStatus: true
  },
  render: withArgs(Template)
}`,...(b=(h=t.parameters)==null?void 0:h.docs)==null?void 0:b.source}}};var S,v,w;r.parameters={...r.parameters,docs:{...(S=r.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'Completed',
  args: {
    percentage: 100,
    showStatus: false,
    statusDescription: 'Upload complete',
    label: 'Completed'
  },
  render: withArgs(Template)
}`,...(w=(v=r.parameters)==null?void 0:v.docs)==null?void 0:w.source}}};var D,E,y;a.parameters={...a.parameters,docs:{...(D=a.parameters)==null?void 0:D.docs,source:{originalSource:`{
  name: 'Error',
  args: {
    percentage: 40,
    hasError: true,
    showStatus: true,
    statusDescription: 'Upload failed',
    label: 'Error'
  },
  render: withArgs(Template)
}`,...(y=(E=a.parameters)==null?void 0:E.docs)==null?void 0:y.source}}};var C,$,f;s.parameters={...s.parameters,docs:{...(C=s.parameters)==null?void 0:C.docs,source:{originalSource:`{
  name: 'Interactive',
  args: {
    percentage: 0,
    label: 'Interactive'
  },
  // The interactive story keeps its own state (SB6 passed no args to it).
  render: (args, context) => TemplateInteractive(args, context)
}`,...(f=($=s.parameters)==null?void 0:$.docs)==null?void 0:f.source}}};const B=["Standard","Description","Completed","Error","Interactive"],k=Object.freeze(Object.defineProperty({__proto__:null,Completed:r,Description:t,Error:a,Interactive:s,Standard:e,__namedExportsOrder:B,default:P},Symbol.toStringTag,{value:"Module"}));export{r as C,t as D,a as E,s as I,k as S,e as a};
