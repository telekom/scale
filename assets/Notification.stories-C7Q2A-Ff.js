import{w as n,s as U}from"./vue-Bqnjz1mc.js";/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */const N=U("scale-notification"),z={title:"Components/Notification",component:N,args:{opened:!0,dismissible:!0,ariaHeading:"Information:"}},a=(e,g)=>({props:{text:String,...N.props},template:`
    <div>
      <scale-notification
        :heading="heading"
        :type="type"
        :variant="variant"
        :opened="opened"
        :dismissible="dismissible"
        :aria-heading="ariaHeading"
        :delay="delay"
        :inner-aria-live="innerAriaLive"
        :close-button-label="closeButtonLabel"
        :close-button-title="closeButtonTitle"
      >
        <span v-if="text" slot="text">{{ text }}</span>
      </scale-notification>
    </div>
  `}),t={name:"Standard",args:{heading:"Info notification with icon, title, copytext and close",text:"Lorem ipsum dolor sit amet, consetetur tempordede invidunt ut labore et dolore."},render:n(a)},s={name:"Inline",args:{heading:"Info notification with icon, title and close"},render:n(a)},i={name:"Banner",args:{heading:"Success notification with icon, title and close",type:"banner",variant:"success",ariaHeading:"Success:"},render:n(a)},r={name:"Toast",args:{heading:"Warning toast headline",type:"toast",variant:"warning",text:"Lorem ipsum dolor sit amet, consetetur tempordede invidunt ut labore et dolore.",ariaHeading:"Warning:"},render:n(a)},o={name:"Toast Stack",render:()=>({data(){return{count:1,delay:0,variants:["informational","warning","success","danger"],currentVariant:0}},computed:{variant(){const e=this.variants[this.currentVariant];return e.charAt(0).toUpperCase()+e.slice(1)}},template:`
        <div>
          <div ref="stack" class="scl-toast-stack"></div>
          <div style="display: flex; gap: var(--telekom-spacing-unit-x12); align-items: center">
            <scale-button variant="secondary" @click="create">Show</scale-button>
            <scale-slider
              @scale-change="$event => this.delay = $event.target.value"
              label="Delay"
              min="0"
              max="10"
              show-step-marks
              unit="s"
              helper-text="0 means no timeout."
            ></scale-slider>
          </div>
        </div>
      `,methods:{create(){const e=Object.assign(document.createElement("scale-notification"),{heading:`${this.variant} toast headline #${this.count++}`,type:"toast",variant:this.variants[this.currentVariant],delay:this.delay===0?void 0:this.delay*1e3,dismissible:!0,opened:!1,innerHTML:'<span slot="text">Lorem ipsum dolor sit amet, consetetur tempordede invidunt ut labore et dolore.</span>'}),g=()=>{e.removeEventListener("scale-close",g),e.remove()};e.addEventListener("scale-close",g),this.$refs.stack.prepend(e),e.opened=!0,this.currentVariant=(this.currentVariant+1)%this.variants.length}}})},c={name:"Success",args:{heading:"Success notification with icon and title",variant:"success",dismissible:!1,ariaHeading:"Success:"},render:n(a)},d={name:"Informational",args:{heading:"Informational notification with icon and title",variant:"informational",dismissible:!1},render:n(a)},l={name:"Danger",args:{heading:"Danger notification with icon and title",variant:"danger",dismissible:!1,ariaHeading:"Danger:"},render:n(a)},m={name:"Warning",args:{heading:"Warning notification with icon and title",variant:"warning",dismissible:!1,ariaHeading:"Warning:"},render:n(a)};var u,p,h;t.parameters={...t.parameters,docs:{...(u=t.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: 'Standard',
  args: {
    heading: 'Info notification with icon, title, copytext and close',
    text: 'Lorem ipsum dolor sit amet, consetetur tempordede invidunt ut labore et dolore.'
  },
  render: withArgs(Template)
}`,...(h=(p=t.parameters)==null?void 0:p.docs)==null?void 0:h.source}}};var v,f,b;s.parameters={...s.parameters,docs:{...(v=s.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: 'Inline',
  args: {
    heading: 'Info notification with icon, title and close'
  },
  render: withArgs(Template)
}`,...(b=(f=s.parameters)==null?void 0:f.docs)==null?void 0:b.source}}};var S,w,y;i.parameters={...i.parameters,docs:{...(S=i.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'Banner',
  args: {
    heading: 'Success notification with icon, title and close',
    type: 'banner',
    variant: 'success',
    ariaHeading: 'Success:'
  },
  render: withArgs(Template)
}`,...(y=(w=i.parameters)==null?void 0:w.docs)==null?void 0:y.source}}};var x,T,k;r.parameters={...r.parameters,docs:{...(x=r.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: 'Toast',
  args: {
    heading: 'Warning toast headline',
    type: 'toast',
    variant: 'warning',
    text: 'Lorem ipsum dolor sit amet, consetetur tempordede invidunt ut labore et dolore.',
    ariaHeading: 'Warning:'
  },
  render: withArgs(Template)
}`,...(k=(T=r.parameters)==null?void 0:T.docs)==null?void 0:k.source}}};var I,H,L;o.parameters={...o.parameters,docs:{...(I=o.parameters)==null?void 0:I.docs,source:{originalSource:`{
  name: 'Toast Stack',
  // SB6 did not pass args to this story; its own \`delay\` and \`variant\` state
  // must not be shadowed by arg bindings. Scale events reach the Actions
  // panel through the global decorator.
  render: () => ({
    data() {
      return {
        count: 1,
        delay: 0,
        variants: ['informational', 'warning', 'success', 'danger'],
        currentVariant: 0
      };
    },
    computed: {
      variant() {
        const s = this.variants[this.currentVariant];
        return s.charAt(0).toUpperCase() + s.slice(1);
      }
    },
    template: \`
        <div>
          <div ref="stack" class="scl-toast-stack"></div>
          <div style="display: flex; gap: var(--telekom-spacing-unit-x12); align-items: center">
            <scale-button variant="secondary" @click="create">Show</scale-button>
            <scale-slider
              @scale-change="$event => this.delay = $event.target.value"
              label="Delay"
              min="0"
              max="10"
              show-step-marks
              unit="s"
              helper-text="0 means no timeout."
            ></scale-slider>
          </div>
        </div>
      \`,
    methods: {
      create() {
        const toast = Object.assign(document.createElement('scale-notification'), {
          heading: \`\${this.variant} toast headline #\${this.count++}\`,
          type: 'toast',
          variant: this.variants[this.currentVariant],
          delay: this.delay === 0 ? undefined : this.delay * 1000,
          dismissible: true,
          opened: false,
          innerHTML: '<span slot="text">Lorem ipsum dolor sit amet, consetetur tempordede invidunt ut labore et dolore.</span>'
        });
        const handleClose = () => {
          toast.removeEventListener('scale-close', handleClose);
          toast.remove();
        };
        toast.addEventListener('scale-close', handleClose);
        this.$refs.stack.prepend(toast);
        toast.opened = true;
        this.currentVariant = (this.currentVariant + 1) % this.variants.length;
      }
    }
  })
}`,...(L=(H=o.parameters)==null?void 0:H.docs)==null?void 0:L.source}}};var A,W,D;c.parameters={...c.parameters,docs:{...(A=c.parameters)==null?void 0:A.docs,source:{originalSource:`{
  name: 'Success',
  args: {
    heading: 'Success notification with icon and title',
    variant: 'success',
    dismissible: false,
    ariaHeading: 'Success:'
  },
  render: withArgs(Template)
}`,...(D=(W=c.parameters)==null?void 0:W.docs)==null?void 0:D.source}}};var V,$,B;d.parameters={...d.parameters,docs:{...(V=d.parameters)==null?void 0:V.docs,source:{originalSource:`{
  name: 'Informational',
  args: {
    heading: 'Informational notification with icon and title',
    variant: 'informational',
    dismissible: false
  },
  render: withArgs(Template)
}`,...(B=($=d.parameters)==null?void 0:$.docs)==null?void 0:B.source}}};var C,E,_;l.parameters={...l.parameters,docs:{...(C=l.parameters)==null?void 0:C.docs,source:{originalSource:`{
  name: 'Danger',
  args: {
    heading: 'Danger notification with icon and title',
    variant: 'danger',
    dismissible: false,
    ariaHeading: 'Danger:'
  },
  render: withArgs(Template)
}`,...(_=(E=l.parameters)==null?void 0:E.docs)==null?void 0:_.source}}};var O,j,M;m.parameters={...m.parameters,docs:{...(O=m.parameters)==null?void 0:O.docs,source:{originalSource:`{
  name: 'Warning',
  args: {
    heading: 'Warning notification with icon and title',
    variant: 'warning',
    dismissible: false,
    ariaHeading: 'Warning:'
  },
  render: withArgs(Template)
}`,...(M=(j=m.parameters)==null?void 0:j.docs)==null?void 0:M.source}}};const P=["Standard","Inline","Banner","Toast","ToastStack","Success","Informational","Danger","Warning"],F=Object.freeze(Object.defineProperty({__proto__:null,Banner:i,Danger:l,Informational:d,Inline:s,Standard:t,Success:c,Toast:r,ToastStack:o,Warning:m,__namedExportsOrder:P,default:z},Symbol.toStringTag,{value:"Module"}));export{i as B,l as D,s as I,F as S,r as T,m as W,t as a,o as b,c,d};
