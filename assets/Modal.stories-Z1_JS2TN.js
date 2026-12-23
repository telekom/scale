import{w as e,s as I}from"./vue-Bqnjz1mc.js";/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */const i=I("scale-modal",{props:{heading:{type:String,default:"Today is your lucky day"}}}),O={title:"Components/Modal",component:i,argTypes:{size:{control:"select",options:["small","default","large"]},opened:{control:!1},showActions:{table:{disable:!0}},shortBody:{table:{disable:!0}},longBody:{table:{disable:!0}}}},o=(C,L)=>({components:{ScaleModal:i},props:{showActions:Boolean,shortBody:Boolean,longBody:Boolean,...i.props},data(){return{isOpen:C.opened}},methods:{scaleClose(){this.isOpen=!1}},template:`
    <div>
      <ScaleModal
        :heading="heading"
        :size="size"
        :opened="isOpen"
        :duration="duration"
        :close-button-label="closeButtonLabel"
        :close-button-title="closeButtonTitle"
        :omit-close-button="omitCloseButton"
        :align-actions="alignActions"
        :styles="styles"
        :allow-injecting-style-to-body="allowInjectingStyleToBody"
        @scale-close="scaleClose()"
      >
        <template v-if="shortBody">
          <p>Hello. Welcome. What a pleasure it is to have you.</p>
        </template>
        <template v-if="longBody">
          <p>Hello. Welcome. What a pleasure it is to have you.</p>
          <scale-text-field id="text-field" label="Please enter your favorite color" helper-text="Any valid CSS value"></scale-text-field>
          <p>It is not a disaster. It's not a disaster, alright? She's not going to the cops, she's not telling a living soul. You wanna know why? One word: blowback. If she blabs, it'll be a disaster - for her. That DEA brother-in-law? Screwed! You were right under his nose. He'll be lucky if they let him bust glue sniffers at the hobby shop. The kids? Paging Dr. Phil! 'My daddy's a drug dealer and my mommy turned him in!' And the house? Gone! The feds will come in and RICO her and the kids out on the street. Good luck arguing with them on that, noooo. It's not gonna happen. She's bluffing. And she knows it.</p>
          <p>Today's your lucky day. Look around, kiddo - it's all yours. You are now the owner of this fine establishment. Free? Oh ladies, cover your ears. No... not free. Look, hey... this is a squeaky clean, highly profitable (at least potentially), local institution. Look the bottom with favor by the chamber of commerce, better business bureau at three-hundred and twelve thousand dollars, it's a steal.</p>
          <p>Don't you get it? On the outside it's a nail salon right, on the inside it's the best money laundering a growing boy could ask for. Wait, wait! Come back here. Sit. Come on, come on... humor me here for a second. You know you need to launder your money, right? Do you understand the basics of it - placement, layering, integration. Well, you wanna stay out of jail don't ya? You wanna keep your money and your freedom. Cause I got three little letters for ya, I - R - S. If they can get Capone, they can get you.</p>
          <p>What am I eighth grade hall monitor? Current whereabouts? Let me tell you something, Mike. There are rules to this lawyer thing. Attorney client privilege, that's a big one. That's something I provide for you! If I give up Pinkman, then you're gonna be asking, old Saul gives 'em up pretty easy what's to keep him from giving me up? You see, so then, where's the trust?</p>
          <p>Look, let's start with some tough love, alright? Ready for this? Here it goes: you two suck at peddling meth. Period. Good! 'Oh boo-hoo, I won't cook meth anymore!' You're a crybaby! Who needs you?! Hey, I'm unplugging the website, so no more money laundering! How do you like that?!</p>
        </template>
        <template #actions v-if="showActions">
          <scale-button slot="action" variant="secondary" @click="scaleClose">
            Cancel
          </scale-button>
          <scale-button slot="action" @click="scaleClose">
            Primary Action
          </scale-button>
        </template>
      </ScaleModal>
      <scale-button @click="isOpen = true">
        Open Modal
      </scale-button>
    </div>
  `}),t={name:"Standard",args:{opened:!1,showActions:!0,shortBody:!0},render:e(o)},a={name:"Standard Small",args:{opened:!1,size:"small",showActions:!0,shortBody:!0},render:e(o)},s={name:"Standard Large",args:{opened:!1,size:"large",showActions:!0,shortBody:!0},render:e(o)},n={name:"No Actions",args:{opened:!1,size:"small",showActions:!1,shortBody:!0},render:e(o)},r={name:"With No Body",args:{opened:!1,size:"small",showActions:!0,shortBody:!1},render:e(o)},l={name:"Scrolling With Actions",args:{opened:!1,showActions:!0,longBody:!0},render:e(o)};var d,c,h;t.parameters={...t.parameters,docs:{...(d=t.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'Standard',
  args: {
    opened: false,
    showActions: true,
    shortBody: true
  },
  render: withArgs(Template)
}`,...(h=(c=t.parameters)==null?void 0:c.docs)==null?void 0:h.source}}};var u,m,p;a.parameters={...a.parameters,docs:{...(u=a.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: 'Standard Small',
  args: {
    opened: false,
    size: 'small',
    showActions: true,
    shortBody: true
  },
  render: withArgs(Template)
}`,...(p=(m=a.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};var g,y,f;s.parameters={...s.parameters,docs:{...(g=s.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: 'Standard Large',
  args: {
    opened: false,
    size: 'large',
    showActions: true,
    shortBody: true
  },
  render: withArgs(Template)
}`,...(f=(y=s.parameters)==null?void 0:y.docs)==null?void 0:f.source}}};var w,b,S;n.parameters={...n.parameters,docs:{...(w=n.parameters)==null?void 0:w.docs,source:{originalSource:`{
  name: 'No Actions',
  args: {
    opened: false,
    size: 'small',
    showActions: false,
    shortBody: true
  },
  render: withArgs(Template)
}`,...(S=(b=n.parameters)==null?void 0:b.docs)==null?void 0:S.source}}};var A,k,B;r.parameters={...r.parameters,docs:{...(A=r.parameters)==null?void 0:A.docs,source:{originalSource:`{
  name: 'With No Body',
  args: {
    opened: false,
    size: 'small',
    showActions: true,
    shortBody: false
  },
  render: withArgs(Template)
}`,...(B=(k=r.parameters)==null?void 0:k.docs)==null?void 0:B.source}}};var v,T,W;l.parameters={...l.parameters,docs:{...(v=l.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: 'Scrolling With Actions',
  args: {
    opened: false,
    showActions: true,
    longBody: true
  },
  render: withArgs(Template)
}`,...(W=(T=l.parameters)==null?void 0:T.docs)==null?void 0:W.source}}};const z=["Standard","StandardSmall","StandardLarge","NoActions","WithNoBody","ScrollingWithActions"],M=Object.freeze(Object.defineProperty({__proto__:null,NoActions:n,ScrollingWithActions:l,Standard:t,StandardLarge:s,StandardSmall:a,WithNoBody:r,__namedExportsOrder:z,default:O},Symbol.toStringTag,{value:"Module"}));export{n as N,M as S,r as W,t as a,a as b,s as c,l as d};
