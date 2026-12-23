import{c as v,h as b,r as j,i as h,T as w,a as A}from"./vue.esm-bundler-CJuSetBl.js";import{a as O}from"./index-B-lxVbXh.js";import{i as T,c as E,b as k,S}from"./index-Cjtek40T.js";/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */const $=e=>{if(!e||typeof e!="object"||Array.isArray(e)||!("default"in e))return;const t=e.default;return typeof t=="function"&&e.type!==Function?t():t},F=(e,t,s)=>{if(!e||typeof e!="object")return e;const{props:n,setup:a,...p}=e,m=Array.isArray(n)?Object.fromEntries(n.map(u=>[u,void 0])):n||{},y=new Set([...Object.keys(s||{}),...Object.keys(t||{}),...Object.keys(m)].filter(u=>!T(u)));return{...p,inheritAttrs:!1,setup(...u){const i={};for(const o of y){const r=$(m[o]);i[o]=v(()=>t[o]===void 0?r:t[o])}const l=a?a(...u):void 0;return typeof l=="function"?l:{action:O,args:t,...i,...l||{}}}}},G=e=>(t,s)=>F(e(t,s),t,s.argTypes);/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */const N=e=>e.valueTypes&&e.valueTypes.length===1&&e.valueTypes[0]==="boolean"?{type:Boolean,default:void 0}:{type:null,default:void 0},C=e=>{const t=e.events.map(n=>n.event),s=new Set(t.filter(n=>n.includes("-")));return t.filter(n=>n.includes("-")||!s.has(n.replace(/[A-Z]/g,a=>`-${a.toLowerCase()}`)))},D=e=>`on:${e}`,L=(e,t)=>e.map(s=>!h(s)||s.type===w?b("span",{slot:t},[s]):A(s,{slot:t}));function I(e,{props:t={},...s}={}){const n=E(e);if(!n)throw new Error(`[stencil-docs] no docs-json entry for <${e}>.`);const a=C(n);return{name:e,[S]:e,props:{...Object.fromEntries(n.props.map(p=>[p.name,N(p)])),...t},emits:a,setup(p,{emit:m,slots:y,expose:u}){const i=j(null);u(Object.fromEntries(n.methods.map(o=>[o.name,(...r)=>i.value&&i.value[o.name](...r)])));const l=Object.fromEntries(a.map(o=>[D(o),r=>m(o,r)]));return()=>{const o={ref:i,...l};for(const f of n.props){const d=p[f.name];if(d===void 0)continue;const c=k(f,f.name,d);"property"in c?o[`.${c.property}`]=c.value:o[`^${c.attribute}`]=c.value}const r=[];for(const[f,d]of Object.entries(y)){const c=d()||[];r.push(...f==="default"?c:L(c,f))}return b(e,o,r)}},...s}}export{I as s,G as w};
