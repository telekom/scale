/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */const i=e=>!!e.shadowRoot&&!!e.attachShadow,u=e=>{let t=document.styleSheets[0];if(!t){const s=document.createElement("style");document.head.appendChild(s),t=document.styleSheets[0],document.head.removeChild(s)}function n(){try{return/^:/.test(e)||(e=":"+e),t.insertRule("html"+e+"{}",0),t.deleteRule(0),!0}catch{return!1}}return n()};function d(e,t,n){const s=/[A-Z]/.test(t);if(typeof e[t]<"u")return e[t].emit(n);if(!s){const o=t.replace(/-([a-z])/g,r=>r[1].toUpperCase());if(typeof e[o]<"u")return e[o].emit(n)}return null}function c(e,t){let n=e.target;const s=n.shadowRoot!=null,o=s?e.composedPath():[];do{if(n===t)return!1;s?n=o.shift():n=n.parentNode}while(n);return!0}const l=e=>e==null||e.nodeType!==1?!1:e.nodeName.toUpperCase().substring(0,10)==="SCALE-ICON";let a=0;function h(){return a++}const f=e=>Promise.all(e.getAnimations({subtree:!0}).map(t=>t.finished));export{f as a,c as b,u as c,d as e,h as g,i as h,l as i};
