import{s as l,w as i}from"./vue-Bqnjz1mc.js";import{o as w,b as A,d as e}from"./vue.esm-bundler-CJuSetBl.js";import{_ as N}from"./_plugin-vue_export-helper-DlAUqK2U.js";const D={props:{type:{type:String,default:"standard"}}};function C(s,c,b,B,M,G){return w(),A("scale-telekom-footer",{"^type":(m=>m===!1?null:m)(b.type)},[e("scale-telekom-footer-content",null,[e("span",{slot:"notice"}," © Deutsche Telekom AG "),e("ul",{slot:"navigation"},[e("li",null,[e("a",{href:"#"}," Imprint ")]),e("li",null,[e("a",{href:"#"}," Data privacy ")]),e("li",null,[e("a",{href:"#"}," Terms and conditions ")]),e("li",null,[e("a",{href:"#"}," Consumer protection ")]),e("li",null,[e("a",{href:"#"}," Product information sheet ")]),e("li",null,[e("a",{href:"#"}," Youth protection ")])])])],8,["^type"])}const r=N(D,[["render",C]]);D.__docgenInfo={exportName:"default",displayName:"Footer",description:"",tags:{},props:[{name:"type",type:{name:"string"},defaultValue:{func:!1,value:"'standard'"}}],sourceFiles:["/home/runner/work/scale/scale/packages/storybook-vue/stories/components/telekom-footer/Footer.vue"]};const O=[{name:"Contact",id:"Contact",href:"#contact"},{name:"Terms and conditions",id:"Terms and conditions",href:"#terms-and-conditions"},{name:"Legal notice",id:"Legal notice",href:"#legal-notice"},{name:"Data privacy",id:"Data privacy",href:"#data-privacy",icon:"alert-imprint-dataprivacy"}];/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */l("scale-telekom-footer-content");const p=l("scale-telekom-footer-data-back-compat"),E={title:"Components/Telekom Footer",component:l("scale-telekom-footer"),subcomponents:{"scale-telekom-footer-content":"scale-telekom-footer-content","scale-telekom-footer-extended-navigation":"scale-telekom-footer-extended-navigation","scale-telekom-footer-extended-navigation-column":"scale-telekom-footer-extended-navigation-column","scale-telekom-footer-data-back-compat":"scale-telekom-footer-data-back-compat"},args:{type:"standard"}},F=(s,{argTypes:c})=>({components:{TelekomFooter:r},props:r.props,template:`
    <scale-telekom-footer 
        :type="type"
    >
      <scale-telekom-footer-content>
        <span slot="notice"> © Deutsche Telekom AG </span>
        <ul slot="navigation">
          <li>
            <a href="#">
              Imprint
            </a>
          </li>
          <li>
            <a href="#">
              Data privacy
            </a>
          </li>
          <li>
            <a href="#">
              Terms and conditions
            </a>
          </li>
          <li>
            <a href="#">
              Consumer protection
            </a>
          </li>
          <li>
            <a href="#">
              Product information sheet
            </a>
          </li>
          <li>
            <a href="#">
              Youth protection
            </a>
          </li>
        </ul>
      </scale-telekom-footer-content>
    </scale-telekom-footer> 
  `}),I=(s,{argTypes:c})=>({components:{TelekomFooter:r},props:r.props,template:`
    <scale-telekom-footer
      :type="type"
    >
      <scale-telekom-footer-content>
        <scale-telekom-footer-extended-navigation slot="extended-navigation">
          <scale-telekom-footer-extended-navigation-column heading="Topic One">
            <ul>
              <li>
                <a href="#">Topic One</a>
              </li>
              <li>
                <a href="#">Topic One</a>
              </li>
              <li>
                <a href="#">Topic One</a>
              </li>
              <li>
                <a href="#">Topic One</a>
              </li>
            </ul>
          </scale-telekom-footer-extended-navigation-column>
          <scale-telekom-footer-extended-navigation-column heading="Topic Two">
            <ul>
              <li>
                <a href="#">Topic Two</a>
              </li>
              <li>
                <a href="#">Topic Two</a>
              </li>
              <li>
                <a href="#">Topic Two</a>
              </li>
              <li>
                <a href="#">Topic Two</a>
              </li>
            </ul>
          </scale-telekom-footer-extended-navigation-column>
          <scale-telekom-footer-extended-navigation-column
            heading="Topic Three"
          >
            <ul>
              <li>
                <a href="#">Topic Three </a>
              </li>
              <li>
                <a href="#">Topic Three </a>
              </li>
              <li>
                <a href="#">Topic Three </a>
              </li>
              <li>
                <a href="#">Topic Three </a>
              </li>
            </ul>
          </scale-telekom-footer-extended-navigation-column>
          <scale-telekom-footer-extended-navigation-column heading="Topic Four">
            <ul>
              <li>
                <a href="#">Topic Four </a>
              </li>
              <li>
                <a href="#">Topic Four </a>
              </li>
              <li>
                <a href="#">Topic Four </a>
              </li>
              <li>
                <a href="#">Topic Four </a>
              </li>
            </ul>
          </scale-telekom-footer-extended-navigation-column>
        </scale-telekom-footer-extended-navigation>
        <span slot="notice"> © Deutsche Telekom AG </span>
        <ul slot="navigation">
          <li>
            <a href="#"> Imprint </a>
          </li>
          <li>
            <a href="#"> Data privacy </a>
          </li>
          <li>
            <a href="#"> Terms and conditions </a>
          </li>
          <li>
            <a href="#"> Consumer protection </a>
          </li>
          <li>
            <a href="#"> Product information sheet </a>
          </li>
          <li>
            <a href="#"> Youth protection </a>
          </li>
        </ul>
      </scale-telekom-footer-content>
    </scale-telekom-footer>
  `}),o={name:"Standard",parameters:{docs:{story:{height:400}}},render:i(F)},a={name:"Minimal",args:{type:"minimal"},render:i(F)},t={name:"Extended",parameters:{docs:{story:{height:600}}},render:i(I)},n={name:"Data API",args:{footerNavigation:JSON.stringify(O),type:"minimal"},parameters:{docs:{story:{inline:!1,iframeHeight:500}}},render:i(()=>({components:{TelekomFooterDataBackCompat:p},props:p.props,template:`
        <scale-telekom-footer-data-back-compat
          :footer-navigation="footerNavigation"
          :type="type"
          :copyright="copyright"
        >
        </scale-telekom-footer-data-back-compat>
      `}))};var d,f,h;o.parameters={...o.parameters,docs:{...(d=o.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'Standard',
  parameters: {
    docs: {
      story: {
        height: 400
      }
    }
  },
  render: withArgs(Template)
}`,...(h=(f=o.parameters)==null?void 0:f.docs)==null?void 0:h.source}}};var u,g,k;a.parameters={...a.parameters,docs:{...(u=a.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: 'Minimal',
  args: {
    type: 'minimal'
  },
  render: withArgs(Template)
}`,...(k=(g=a.parameters)==null?void 0:g.docs)==null?void 0:k.source}}};var T,y,v;t.parameters={...t.parameters,docs:{...(T=t.parameters)==null?void 0:T.docs,source:{originalSource:`{
  name: 'Extended',
  parameters: {
    docs: {
      story: {
        height: 600
      }
    }
  },
  render: withArgs(ExtendedTemplate)
}`,...(v=(y=t.parameters)==null?void 0:y.docs)==null?void 0:v.source}}};var x,_,S;n.parameters={...n.parameters,docs:{...(x=n.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: 'Data API',
  args: {
    footerNavigation: JSON.stringify(footerNavigation),
    type: 'minimal'
  },
  // SB6: <Story inline={false} height={500}>
  parameters: {
    docs: {
      story: {
        inline: false,
        iframeHeight: 500
      }
    }
  },
  render: withArgs(() => ({
    components: {
      TelekomFooterDataBackCompat
    },
    props: TelekomFooterDataBackCompat.props,
    template: \`
        <scale-telekom-footer-data-back-compat
          :footer-navigation="footerNavigation"
          :type="type"
          :copyright="copyright"
        >
        </scale-telekom-footer-data-back-compat>
      \`
  }))
}`,...(S=(_=n.parameters)==null?void 0:_.docs)==null?void 0:S.source}}};const P=["Standard","Minimal","Extended","DataAPI"],H=Object.freeze(Object.defineProperty({__proto__:null,DataAPI:n,Extended:t,Minimal:a,Standard:o,__namedExportsOrder:P,default:E},Symbol.toStringTag,{value:"Module"}));export{n as D,t as E,a as M,H as S,o as a};
