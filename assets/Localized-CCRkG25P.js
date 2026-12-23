import{R as s,b as d,D as g}from"./index-BAfdqJo3.js";import{u as f}from"./globals-DM3_8k7A.js";/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */const u="scale/usage-available",i="scale/show-usage";/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */const p=/^\s*(<div[^>]*>\s*<h1>[\s\S]*?<\/h1>[\s\S]*?<\/div>|#\s[^\n]*)\s*/,m=(e="")=>e.replace(p,""),v=(e="")=>{let n=!1;return e.split(`
`).map(t=>(/^\s*```/.test(t)&&(n=!n),!n&&/^#{1,5} /.test(t)?`#${t}`:t)).join(`
`)},L=({en:e,de:n,withoutTitle:t=!1})=>{const a=(f()==="de"?n:e)||e||"";return s.createElement(d,null,t?m(a):a)},w=({en:e,de:n})=>{const t=f(),o=s.useContext(g),a=s.useRef(null),E=v(m((t==="de"?n:e)||e||""));return s.useEffect(()=>{const c=o&&o.channel;if(!c)return;const r=()=>{const l=a.current;l&&(l.scrollIntoView(),l.focus({preventScroll:!0}))};return c.on(i,r),c.emit(u,{available:!0}),()=>{c.off(i,r),c.emit(u,{available:!1})}},[o]),s.createElement("section",{className:"scale-docs-section scale-docs-usage",id:"usage",tabIndex:-1,ref:a},s.createElement("h2",null,t==="de"?"Verwendung":"Usage"),s.createElement("div",{className:"scale-docs-usage-content"},s.createElement(d,null,E)))};export{L,w as U};
