import{w as s,s as S}from"./vue-Bqnjz1mc.js";import{f as u}from"./fixtures-DiOyURh4.js";/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */const t=S("scale-app-footer",{props:{claimLang:String}}),i=()=>{try{document.body.dataset.mode=JSON.parse(window.localStorage.getItem("persistedColorMode"))}catch{}},N={title:"Deprecated Components/Footer",component:t,argTypes:{footerNavigation:{control:{type:"text"},description:"each item takes an optional onClick handler"},claimLang:{control:{type:"select",options:["de","en","cz","hr","hu","me","mk_lat","mk_kyr","ro","sk"]}},variant:{control:{type:"select",options:["angular","standard","minimal"]}}}},h=(e,{argTypes:r})=>({components:{AppFooter:t},props:t.props,template:`
    <div style="margin: -1rem;">
      <scale-app-footer
        :footer-navigation="footerNavigation"
        :variant="variant"
        :copyright="copyright"
      >
      </scale-app-footer>
    </div>
  `}),n={name:"Standard",args:{claimLang:"en",footerNavigation:JSON.stringify(u)},parameters:{docs:{story:{inline:!1,iframeHeight:500}}},render:s((e,r)=>(i(),h(e,r)))},a={name:"Minimal",args:{claimLang:"en",footerNavigation:JSON.stringify(u),variant:"minimal"},parameters:{docs:{story:{inline:!1,iframeHeight:500}}},render:s((e,r)=>(i(),h(e,r)))},o={name:"Custom Slots",args:{claimLang:"en"},parameters:{docs:{story:{inline:!1,iframeHeight:500}}},render:s(()=>(i(),{components:{AppFooter:t},props:t.props,template:`
        <div style="margin: -1rem;">
          <scale-app-footer
            
            :variant="variant"
            :copyright="copyright"
          >
            <div slot="navigation">
              <span>custom navigation placeholder</span>
            </div>
            <div slot="logo">
              <span>custom logo placeholder</span>
            </div>
          </scale-app-footer>
        </div>
      `}))};var p,l,c;n.parameters={...n.parameters,docs:{...(p=n.parameters)==null?void 0:p.docs,source:{originalSource:`{
  name: 'Standard',
  args: {
    claimLang: 'en',
    footerNavigation: JSON.stringify(footerNavigation)
  },
  parameters: {
    docs: {
      story: {
        inline: false,
        iframeHeight: 500
      }
    }
  },
  render: withArgs((args, context) => {
    setColorMode();
    return Template(args, context);
  })
}`,...(c=(l=n.parameters)==null?void 0:l.docs)==null?void 0:c.source}}};var m,g,d;a.parameters={...a.parameters,docs:{...(m=a.parameters)==null?void 0:m.docs,source:{originalSource:`{
  name: 'Minimal',
  args: {
    claimLang: 'en',
    footerNavigation: JSON.stringify(footerNavigation),
    variant: 'minimal'
  },
  parameters: {
    docs: {
      story: {
        inline: false,
        iframeHeight: 500
      }
    }
  },
  render: withArgs((args, context) => {
    setColorMode();
    return Template(args, context);
  })
}`,...(d=(g=a.parameters)==null?void 0:g.docs)==null?void 0:d.source}}};var f,v,y;o.parameters={...o.parameters,docs:{...(f=o.parameters)==null?void 0:f.docs,source:{originalSource:`{
  name: 'Custom Slots',
  args: {
    claimLang: 'en'
  },
  parameters: {
    docs: {
      story: {
        inline: false,
        iframeHeight: 500
      }
    }
  },
  render: withArgs(() => (setColorMode(), {
    components: {
      AppFooter
    },
    props: AppFooter.props,
    template: \`
        <div style="margin: -1rem;">
          <scale-app-footer
            
            :variant="variant"
            :copyright="copyright"
          >
            <div slot="navigation">
              <span>custom navigation placeholder</span>
            </div>
            <div slot="logo">
              <span>custom logo placeholder</span>
            </div>
          </scale-app-footer>
        </div>
      \`
  }))
}`,...(y=(v=o.parameters)==null?void 0:v.docs)==null?void 0:y.source}}};const C=["Standard","Minimal","CustomSlots"],L=Object.freeze(Object.defineProperty({__proto__:null,CustomSlots:o,Minimal:a,Standard:n,__namedExportsOrder:C,default:N},Symbol.toStringTag,{value:"Module"}));export{o as C,a as M,L as S,n as a};
