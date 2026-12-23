import{w as n,s as y}from"./vue-Bqnjz1mc.js";/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */const t=y("scale-accordion"),v={title:"Components/Accordion",component:t,subcomponents:{"scale-collapsible":"scale-collapsible"},args:{dependent:!1,expanded:!1}},o=(w,{argTypes:x})=>({components:{ScaleAccordion:t},props:{...t.props},template:`
    <scale-accordion
      :styles="styles"
      :dependent="dependent"
      :expanded="expanded"
      :heading-level="headingLevel"
      :icon-location="iconLocation"
    >
      <scale-collapsible>
        <span slot="heading">Leo integer malesuada nunc vel risus</span>
        <p>Freegan kinfolk <scale-link href="/">farm-to-table humblebrag cred</scale-link>, hammock bespoke small batch pabst. 90's tumblr whatever direct trade, organic master cleanse copper mug schlitz palo santo bushwick ethical pop-up chambray portland. Sartorial austin iceland street art, pug asymmetrical marfa mustache mumblecore. Shoreditch raclette knausgaard, swag enamel pin food truck everyday carry 3 wolf moon.</p>
      </scale-collapsible>
      <scale-collapsible>
        <span slot="heading">Dolor purus non enim</span>
        <p>Bespoke austin pork belly yuccie pop-up. <scale-link href="/">Before they sold out</scale-link> YOLO kickstarter scenester meggings echo park aesthetic. Thundercats post-ironic wayfarers microdosing etsy hashtag seitan photo booth bitters.</p>
      </scale-collapsible>
      <scale-collapsible>
        <span slot="heading">Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam</span>
        <p>Biodiesel chia af hoodie tumeric bespoke letterpress man bun fashion axe helvetica brunch godard cray viral prism. Street art tattooed bitters, ugh four loko selfies you probably haven't heard of them locavore bushwick. Tattooed 90's kinfolk, banh mi umami banjo palo santo cliche. Cray wolf godard skateboard celiac taxidermy tacos offal.</p>
      </scale-collapsible>
    </scale-accordion>
  `}),e={name:"Standard",render:n(o)},a={name:"Dependent",args:{dependent:!0},render:n(o)},r={name:"Expanded",args:{expanded:!0},render:n(o)},s={name:"Heading Level",args:{headingLevel:3},render:n(o)};var c,l,d;e.parameters={...e.parameters,docs:{...(c=e.parameters)==null?void 0:c.docs,source:{originalSource:`{
  name: 'Standard',
  render: withArgs(Template)
}`,...(d=(l=e.parameters)==null?void 0:l.docs)==null?void 0:d.source}}};var i,p,m;a.parameters={...a.parameters,docs:{...(i=a.parameters)==null?void 0:i.docs,source:{originalSource:`{
  name: 'Dependent',
  args: {
    dependent: true
  },
  render: withArgs(Template)
}`,...(m=(p=a.parameters)==null?void 0:p.docs)==null?void 0:m.source}}};var u,g,h;r.parameters={...r.parameters,docs:{...(u=r.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: 'Expanded',
  args: {
    expanded: true
  },
  render: withArgs(Template)
}`,...(h=(g=r.parameters)==null?void 0:g.docs)==null?void 0:h.source}}};var b,f,k;s.parameters={...s.parameters,docs:{...(b=s.parameters)==null?void 0:b.docs,source:{originalSource:`{
  name: 'Heading Level',
  args: {
    headingLevel: 3
  },
  render: withArgs(Template)
}`,...(k=(f=s.parameters)==null?void 0:f.docs)==null?void 0:k.source}}};const S=["Standard","Dependent","Expanded","HeadingLevel"],T=Object.freeze(Object.defineProperty({__proto__:null,Dependent:a,Expanded:r,HeadingLevel:s,Standard:e,__namedExportsOrder:S,default:v},Symbol.toStringTag,{value:"Module"}));export{a as D,r as E,s as H,T as S,e as a};
