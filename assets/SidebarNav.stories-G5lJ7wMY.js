import{w as i,s as n}from"./vue-Bqnjz1mc.js";/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */const L=n("scale-sidebar-nav",{props:{ariaLabelSiderbarNav:String,collapsed:Boolean}});n("scale-sidebar-nav-collapsible");n("scale-sidebar-nav-item");const x={title:"Components/Sidebar Navigation",component:L,subcomponents:{"scale-sidebar-nav-collapsible":"scale-sidebar-nav-collapsible","scale-sidebar-nav-item":"scale-sidebar-nav-item"},argTypes:{collapsible:{description:"Set to `true` to make the sidebar toggleable (useful for small screens)"},collapsibleMediaQuery:{description:"Automatically set `collapsible` based on this media query"},collapsibleLabel:{description:"Label for toggle button"}}},w=(O,{argTypes:C})=>({props:{width:{type:String},...L.props},computed:{wrapperStyles(){return{maxWidth:this.width}}},template:`
    <div :style="wrapperStyles">
      <scale-sidebar-nav
        :arial-label-sidebar-nav="ariaLabelSiderbarNav"
        :collapsible="collapsible"
        :collapsible-label="collapsibleLabel"
        :collapsible-media-query="collapsibleMediaQuery"
        :styles="styles"
        :collapsed="collapsed"
      >
        <scale-sidebar-nav-item>
          <a href="#">Overview</a>
        </scale-sidebar-nav-item>
        <scale-sidebar-nav-collapsible label="Reference" expanded>
          <scale-sidebar-nav-collapsible label="Function A" expanded>
            <scale-sidebar-nav-item current active>
              <a href="#">Endpoint 1</a>
            </scale-sidebar-nav-item>
            <scale-sidebar-nav-item>
              <a href="#">Endpoint 2</a>
            </scale-sidebar-nav-item>
            <scale-sidebar-nav-item>
              <a href="#">Endpoint 3</a>
            </scale-sidebar-nav-item>
          </scale-sidebar-nav-collapsible>
          <scale-sidebar-nav-collapsible label="Function B">
            <scale-sidebar-nav-item>
              <a href="#">Endpoint 4</a>
            </scale-sidebar-nav-item>
            <scale-sidebar-nav-item>
              <a href="#">Endpoint 5</a>
            </scale-sidebar-nav-item>
            <scale-sidebar-nav-item>
              <a href="#">Endpoint 6</a>
            </scale-sidebar-nav-item>
          </scale-sidebar-nav-collapsible>
        </scale-sidebar-nav-collapsible>
        <scale-sidebar-nav-collapsible label="Etcetera">
          <scale-sidebar-nav-item>
            <a href="#">Some foo</a>
          </scale-sidebar-nav-item>
          <scale-sidebar-nav-item>
            <a href="#">More bar</a>
          </scale-sidebar-nav-item>
          <scale-sidebar-nav-item>
            <a href="#">Links baz</a>
          </scale-sidebar-nav-item>
        </scale-sidebar-nav-collapsible>
        <scale-sidebar-nav-item>
          <a href="#">Console</a>
        </scale-sidebar-nav-item>
      </scale-sidebar-nav>
    </div>
  `}),e={name:"Standard",args:{collapsibleLabel:"Explore this topic"},render:i(w)},a={name:"Active on Level 1",render:i(()=>({template:`
        <scale-sidebar-nav>
          <scale-sidebar-nav-item>
            <a href="#">Overview</a>
          </scale-sidebar-nav-item>
          <scale-sidebar-nav-item current active>
            <a href="#">Resources</a>
          </scale-sidebar-nav-item>
          <scale-sidebar-nav-item>
            <a href="#">Console</a>
          </scale-sidebar-nav-item>
        </scale-sidebar-nav>
      `}))},s={name:"Active on Level 2",render:i(()=>({template:`
        <scale-sidebar-nav>
          <scale-sidebar-nav-item>
            <a href="#">Overview</a>
          </scale-sidebar-nav-item>
          <scale-sidebar-nav-collapsible label="Reference" expanded>
            <scale-sidebar-nav-item current active>
              <a href="#">Day</a>
            </scale-sidebar-nav-item>
            <scale-sidebar-nav-item>
              <a href="#">Night</a>
            </scale-sidebar-nav-item>
          </scale-sidebar-nav-collapsible>
          <scale-sidebar-nav-item>
            <a href="#">Console</a>
          </scale-sidebar-nav-item>
        </scale-sidebar-nav>
      `}))},l={name:"Active on Level 3",render:i(()=>({template:`
        <scale-sidebar-nav>
          <scale-sidebar-nav-collapsible label="Reference" expanded>
            <scale-sidebar-nav-collapsible label="Function A" expanded>
              <scale-sidebar-nav-item current active>
                <a href="#">Endpoint 1</a>
              </scale-sidebar-nav-item>
              <scale-sidebar-nav-item>
                <a href="#">Endpoint 2</a>
              </scale-sidebar-nav-item>
            </scale-sidebar-nav-collapsible>
          </scale-sidebar-nav-collapsible>
        </scale-sidebar-nav>
      `}))},r={name:"Custom Media Query",args:{collapsibleLabel:"Menu",collapsibleMediaQuery:"(max-width: 44em)"},render:i(w)};var c,t,d;e.parameters={...e.parameters,docs:{...(c=e.parameters)==null?void 0:c.docs,source:{originalSource:`{
  name: 'Standard',
  args: {
    collapsibleLabel: 'Explore this topic'
  },
  render: withArgs(Template)
}`,...(d=(t=e.parameters)==null?void 0:t.docs)==null?void 0:d.source}}};var b,o,v;a.parameters={...a.parameters,docs:{...(b=a.parameters)==null?void 0:b.docs,source:{originalSource:`{
  name: 'Active on Level 1',
  render: withArgs(() => ({
    template: \`
        <scale-sidebar-nav>
          <scale-sidebar-nav-item>
            <a href="#">Overview</a>
          </scale-sidebar-nav-item>
          <scale-sidebar-nav-item current active>
            <a href="#">Resources</a>
          </scale-sidebar-nav-item>
          <scale-sidebar-nav-item>
            <a href="#">Console</a>
          </scale-sidebar-nav-item>
        </scale-sidebar-nav>
      \`
  }))
}`,...(v=(o=a.parameters)==null?void 0:o.docs)==null?void 0:v.source}}};var m,p,u;s.parameters={...s.parameters,docs:{...(m=s.parameters)==null?void 0:m.docs,source:{originalSource:`{
  name: 'Active on Level 2',
  render: withArgs(() => ({
    template: \`
        <scale-sidebar-nav>
          <scale-sidebar-nav-item>
            <a href="#">Overview</a>
          </scale-sidebar-nav-item>
          <scale-sidebar-nav-collapsible label="Reference" expanded>
            <scale-sidebar-nav-item current active>
              <a href="#">Day</a>
            </scale-sidebar-nav-item>
            <scale-sidebar-nav-item>
              <a href="#">Night</a>
            </scale-sidebar-nav-item>
          </scale-sidebar-nav-collapsible>
          <scale-sidebar-nav-item>
            <a href="#">Console</a>
          </scale-sidebar-nav-item>
        </scale-sidebar-nav>
      \`
  }))
}`,...(u=(p=s.parameters)==null?void 0:p.docs)==null?void 0:u.source}}};var h,f,g;l.parameters={...l.parameters,docs:{...(h=l.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: 'Active on Level 3',
  render: withArgs(() => ({
    template: \`
        <scale-sidebar-nav>
          <scale-sidebar-nav-collapsible label="Reference" expanded>
            <scale-sidebar-nav-collapsible label="Function A" expanded>
              <scale-sidebar-nav-item current active>
                <a href="#">Endpoint 1</a>
              </scale-sidebar-nav-item>
              <scale-sidebar-nav-item>
                <a href="#">Endpoint 2</a>
              </scale-sidebar-nav-item>
            </scale-sidebar-nav-collapsible>
          </scale-sidebar-nav-collapsible>
        </scale-sidebar-nav>
      \`
  }))
}`,...(g=(f=l.parameters)==null?void 0:f.docs)==null?void 0:g.source}}};var S,y,A;r.parameters={...r.parameters,docs:{...(S=r.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'Custom Media Query',
  args: {
    collapsibleLabel: 'Menu',
    collapsibleMediaQuery: '(max-width: 44em)'
  },
  render: withArgs(Template)
}`,...(A=(y=r.parameters)==null?void 0:y.docs)==null?void 0:A.source}}};const E=["Standard","ActiveOnLevel1","ActiveOnLevel2","ActiveOnLevel3","CustomMediaQuery"],Q=Object.freeze(Object.defineProperty({__proto__:null,ActiveOnLevel1:a,ActiveOnLevel2:s,ActiveOnLevel3:l,CustomMediaQuery:r,Standard:e,__namedExportsOrder:E,default:x},Symbol.toStringTag,{value:"Module"}));export{a as A,r as C,Q as S,e as a,s as b,l as c};
