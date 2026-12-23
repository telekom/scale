import{w as y,s as I}from"./vue-Bqnjz1mc.js";/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */const m=I("scale-table"),_={title:"Components/Table",component:m},u=(C,{argTypes:D})=>({components:{ScaleTable:m},props:{label:String,...m.props},template:`
    <scale-table
      :show-sort="showSort"
      :striped="striped ? true : false"
    >
      <table id="sortable-table">
        <caption class="sr-only">All sortable columns are focusable</caption>
        <thead>
          <tr>
            <th scope="col" width="13%" title="sortable" :tabindex="showSort ? 0 : -1" aria-sort="descending" @click="showSort && sortTable('title')" @keyup="showSort && handleKeyUp($event, 'title')" class="title">Title</th>
            <th scope="col" width="28%" aria-disabled="true" class="tags">Tags</th>
            <th scope="col" width="23%" title="sortable" :tabindex="showSort ? 0 : -1" @click="showSort && sortTable('stats')" @keyup="showSort && handleKeyUp($event, 'stats')" class="stats">Stats</th>
            <th scope="col" width="18%" title="sortable" :tabindex="showSort ? 0 : -1" @click="showSort && sortTable('time')" @keyup="showSort && handleKeyUp($event, 'time')" class="time" style="text-align: right;">Time</th>
            <th scope="col" width="18%" title="sortable" :tabindex="showSort ? 0 : -1" @click="showSort && sortTable('euros')" @keyup="showSort && handleKeyUp($event, 'euros')" class="euros" style="text-align: right;">
              Euros
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Jane</td>
            <td>
              <ul style="list-style: none; display: flex; padding-left: 0; margin: 0;">
                  <li>
                    <scale-tag size="small" style="margin-right: 8px;" type="strong"
                      >Other</scale-tag
                    >
                  </li>
                  <li><scale-tag size="small" type="strong" style="margin-right: 8px;">N/A</scale-tag></li>
                  <li><scale-tag size="small" type="strong">Demo</scale-tag></li>
              </ul>
            </td>
            <td>
              <div style="display: inline-flex; align-items: center;">
                <span style="margin-right: 8px;">9.356</span>
                <scale-progress-bar
                  variant="info"
                  style="width: 120px"
                  stroke-width="6"
                  percentage="90"
                  show-status="false"
                />
              </div>
            </td>
            <td style="text-align: right; font-weight: 200;">00:00:20</td>
            <td style="text-align: right; font-weight: 200;">100.245,10</td>
          </tr>
          <tr>
            <td>Jack</td>
            <td>
              <ul style="list-style: none; display: flex; padding-left: 0; margin: 0;">
                  <li>
                    <scale-tag size="small" type="strong" style="margin-right: 8px;"
                      >Other</scale-tag
                    >
                  </li>
                  <li><scale-tag size="small" type="strong" style="margin-right: 8px;">N/A</scale-tag></li>
                  <li><scale-tag size="small" type="strong">Demo</scale-tag></li>
              </ul>
            </td>
            <td>
              <div style="display: inline-flex; align-items: center;">
                <span style="margin-right: 8px;">3.356</span>
                <scale-progress-bar
                  variant="info"
                  style="width: 120px"
                  stroke-width="6"
                  percentage="30"
                  show-status="false"
                />
              </div>
            </td>
            <td style="text-align: right; font-weight: 200;">00:00:30</td>
            <td style="text-align: right; font-weight: 200;">100.345,10</td>
          </tr>
          <tr>
            <td>John</td>
            <td>
              <ul style="list-style: none; display: flex; padding-left: 0; margin: 0;">
                  <li>
                    <scale-tag size="small" type="strong" style="margin-right: 8px;"
                      >Other</scale-tag
                    >
                  </li>
                  <li><scale-tag size="small" type="strong" style="margin-right: 8px;">N/A</scale-tag></li>
                  <li><scale-tag size="small" type="strong">Demo</scale-tag></li>
              </ul>
            </td>
            <td>
              <div style="display: inline-flex; align-items: center;">
                <span style="margin-right: 8px;">6.356</span>
                <scale-progress-bar
                  variant="info"
                  style="width: 120px"
                  stroke-width="6"
                  percentage="60"
                  show-status="false"
                />
              </div>
            </td>
            <td style="text-align: right; font-weight: 200;">00:00:40</td>
            <td style="text-align: right; font-weight: 200;">100.445,10</td>
          </tr>
        </tbody>
        <tfoot>
          <tr>
            <td>Total</td>
            <td />
            <td />
            <td style="text-align: right;">00:00:20</td>
            <td style="text-align: right;">100.245,10</td>
          </tr>
        </tfoot>
      </table>
    </scale-table>
  `,methods:{handleKeyUp:function(g,c){["Space","Enter"].includes(g.code)&&this.sortTable(c)},sortTable:function(g){const c=e=>e==="ascending"?"descending":"ascending",O=document.getElementsByClassName(g),p=Array.from(O).filter(e=>e.getAttribute("tabindex")==="0")[0],W=p.getAttribute("aria-sort"),n=c(W),w=Array.from(document.getElementsByTagName("TH")),b=w.findIndex(e=>e===p);w.forEach(e=>{e.setAttribute("aria-sort","none")}),p.setAttribute("aria-sort",n);var f,s,i,t,o,d,h;f=document.getElementById("sortable-table"),i=!0;try{for(;i;){for(i=!1,s=f.rows,t=1;t<s.length-1&&(h=!1,o=s[t].getElementsByTagName("TD")[b],d=s[t+1].getElementsByTagName("TD")[b],!(!["ascending","descending"].includes(n)||o.parentElement.parentElement.tagName==="TFOOT"||d.parentElement.parentElement.tagName==="TFOOT"));t++)if((n==="descending"?d:o).innerHTML.toLowerCase()>(n==="descending"?o:d).innerHTML.toLowerCase()){h=!0;break}h&&(s[t].parentNode.insertBefore(s[t+1],s[t]),i=!0)}}catch{}}}}),a={name:"Standard",args:{},render:y(u)},r={name:"With Sorting Icons",args:{showSort:!0},render:y(u)},l={name:"With Striped Rows",args:{striped:!0},render:y(u)};var S,x,T;a.parameters={...a.parameters,docs:{...(S=a.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'Standard',
  args: {},
  render: withArgs(Template)
}`,...(T=(x=a.parameters)==null?void 0:x.docs)==null?void 0:T.source}}};var v,k,A;r.parameters={...r.parameters,docs:{...(v=r.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: 'With Sorting Icons',
  args: {
    showSort: true
  },
  render: withArgs(Template)
}`,...(A=(k=r.parameters)==null?void 0:k.docs)==null?void 0:A.source}}};var E,N,z;l.parameters={...l.parameters,docs:{...(E=l.parameters)==null?void 0:E.docs,source:{originalSource:`{
  name: 'With Striped Rows',
  args: {
    striped: true
  },
  render: withArgs(Template)
}`,...(z=(N=l.parameters)==null?void 0:N.docs)==null?void 0:z.source}}};const B=["Standard","WithSortingIcons","WithStripedRows"],U=Object.freeze(Object.defineProperty({__proto__:null,Standard:a,WithSortingIcons:r,WithStripedRows:l,__namedExportsOrder:B,default:_},Symbol.toStringTag,{value:"Module"}));export{U as S,r as W,a,l as b};
