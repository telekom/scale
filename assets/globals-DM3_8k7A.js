import{R as n,D as r}from"./index-BAfdqJo3.js";/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */const l="globalsUpdated",u=e=>{const o=e&&e.store;if(!o)return{};const t=o.userGlobals||o.globals;return t&&t.get&&t.get()||{}};function f(){const e=n.useContext(r),[o,t]=n.useState(()=>u(e));return n.useEffect(()=>{const s=e&&e.channel;if(!s)return;const a=({globals:c})=>t({...c});return s.on(l,a),()=>s.off(l,a)},[e]),o}function d(){const{locale:e}=f();return e==="de"?"de":"en"}export{f as a,d as u};
