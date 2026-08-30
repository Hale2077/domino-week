(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))o(i);new MutationObserver(i=>{for(const c of i)if(c.type==="childList")for(const g of c.addedNodes)g.tagName==="LINK"&&g.rel==="modulepreload"&&o(g)}).observe(document,{childList:!0,subtree:!0});function n(i){const c={};return i.integrity&&(c.integrity=i.integrity),i.referrerPolicy&&(c.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?c.credentials="include":i.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function o(i){if(i.ep)return;i.ep=!0;const c=n(i);fetch(i.href,c)}})();const Yt="modulepreload",Kt=function(t){return"/domino-week/"+t},Et={},ct=function(e,n,o){let i=Promise.resolve();if(n&&n.length>0){let g=function(D){return Promise.all(D.map(E=>Promise.resolve(E).then(k=>({status:"fulfilled",value:k}),k=>({status:"rejected",reason:k}))))};document.getElementsByTagName("link");const w=document.querySelector("meta[property=csp-nonce]"),S=(w==null?void 0:w.nonce)||(w==null?void 0:w.getAttribute("nonce"));i=g(n.map(D=>{if(D=Kt(D),D in Et)return;Et[D]=!0;const E=D.endsWith(".css"),k=E?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${D}"]${k}`))return;const y=document.createElement("link");if(y.rel=E?"stylesheet":Yt,E||(y.as="script"),y.crossOrigin="",y.href=D,S&&y.setAttribute("nonce",S),document.head.appendChild(y),E)return new Promise((h,l)=>{y.addEventListener("load",h),y.addEventListener("error",()=>l(new Error(`Unable to preload CSS for ${D}`)))})}))}function c(g){const w=new Event("vite:preloadError",{cancelable:!0});if(w.payload=g,window.dispatchEvent(w),!w.defaultPrevented)throw g}return i.then(g=>{for(const w of g||[])w.status==="rejected"&&c(w.reason);return e().catch(c)})},lt=(t,e)=>e.some(n=>t instanceof n);let St,Lt;function Jt(){return St||(St=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Gt(){return Lt||(Lt=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const ut=new WeakMap,it=new WeakMap,at=new WeakMap;function Qt(t){const e=new Promise((n,o)=>{const i=()=>{t.removeEventListener("success",c),t.removeEventListener("error",g)},c=()=>{n(U(t.result)),i()},g=()=>{o(t.error),i()};t.addEventListener("success",c),t.addEventListener("error",g)});return at.set(e,t),e}function Xt(t){if(ut.has(t))return;const e=new Promise((n,o)=>{const i=()=>{t.removeEventListener("complete",c),t.removeEventListener("error",g),t.removeEventListener("abort",g)},c=()=>{n(),i()},g=()=>{o(t.error||new DOMException("AbortError","AbortError")),i()};t.addEventListener("complete",c),t.addEventListener("error",g),t.addEventListener("abort",g)});ut.set(t,e)}let mt={get(t,e,n){if(t instanceof IDBTransaction){if(e==="done")return ut.get(t);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return U(t[e])},set(t,e,n){return t[e]=n,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function jt(t){mt=t(mt)}function Zt(t){return Gt().includes(t)?function(...e){return t.apply(pt(this),e),U(this.request)}:function(...e){return U(t.apply(pt(this),e))}}function te(t){return typeof t=="function"?Zt(t):(t instanceof IDBTransaction&&Xt(t),lt(t,Jt())?new Proxy(t,mt):t)}function U(t){if(t instanceof IDBRequest)return Qt(t);if(it.has(t))return it.get(t);const e=te(t);return e!==t&&(it.set(t,e),at.set(e,t)),e}const pt=t=>at.get(t);function ee(t,e,{blocked:n,upgrade:o,blocking:i,terminated:c}={}){const g=indexedDB.open(t,e),w=U(g);return o&&g.addEventListener("upgradeneeded",S=>{o(U(g.result),S.oldVersion,S.newVersion,U(g.transaction),S)}),n&&g.addEventListener("blocked",S=>n(S.oldVersion,S.newVersion,S)),w.then(S=>{c&&S.addEventListener("close",()=>c()),i&&S.addEventListener("versionchange",D=>i(D.oldVersion,D.newVersion,D))}).catch(()=>{}),w}const ne=["get","getKey","getAll","getAllKeys","count"],ae=["put","add","delete","clear"],rt=new Map;function $t(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(rt.get(e))return rt.get(e);const n=e.replace(/FromIndex$/,""),o=e!==n,i=ae.includes(n);if(!(n in(o?IDBIndex:IDBObjectStore).prototype)||!(i||ne.includes(n)))return;const c=async function(g,...w){const S=this.transaction(g,i?"readwrite":"readonly");let D=S.store;return o&&(D=D.index(w.shift())),(await Promise.all([D[n](...w),i&&S.done]))[0]};return rt.set(e,c),c}jt(t=>({...t,get:(e,n,o)=>$t(e,n)||t.get(e,n,o),has:(e,n)=>!!$t(e,n)||t.has(e,n)}));const se=["continue","continuePrimaryKey","advance"],Dt={},vt=new WeakMap,Ht=new WeakMap,oe={get(t,e){if(!se.includes(e))return t[e];let n=Dt[e];return n||(n=Dt[e]=function(...o){vt.set(this,Ht.get(this)[e](...o))}),n}};async function*ie(...t){let e=this;if(e instanceof IDBCursor||(e=await e.openCursor(...t)),!e)return;e=e;const n=new Proxy(e,oe);for(Ht.set(n,e),at.set(n,pt(e));e;)yield n,e=await(vt.get(n)||e.continue()),vt.delete(n)}function Tt(t,e){return e===Symbol.asyncIterator&&lt(t,[IDBIndex,IDBObjectStore,IDBCursor])||e==="iterate"&&lt(t,[IDBIndex,IDBObjectStore])}jt(t=>({...t,get(e,n,o){return Tt(e,n)?ie:t.get(e,n,o)},has(e,n){return Tt(e,n)||t.has(e,n)}}));const re="DominoWeekDB",de=1;let dt=null;function Ot(){return dt||(dt=ee(re,de,{upgrade(t){if(t.objectStoreNames.contains("weeks")||t.createObjectStore("weeks",{keyPath:"weekId"}).createIndex("by-weekId","weekId"),t.objectStoreNames.contains("days")||t.createObjectStore("days",{keyPath:"date"}).createIndex("by-date","date"),!t.objectStoreNames.contains("inbox")){const e=t.createObjectStore("inbox",{keyPath:"id"});e.createIndex("by-completed","completed"),e.createIndex("by-createdAt","createdAt")}t.objectStoreNames.contains("habits")||t.createObjectStore("habits",{keyPath:"id"}).createIndex("by-name","name"),t.objectStoreNames.contains("archive")||t.createObjectStore("archive",{keyPath:"weekId"}).createIndex("by-weekId","weekId")}})),dt}const st=(t,e="readonly")=>Ot().then(n=>n.transaction(t,e).objectStore(t));async function Y(t){return(await st(t)).getAll()}async function ot(t,e){return(await st(t)).get(e)}async function C(t,e){return(await st(t,"readwrite")).put(e)}async function wt(t,e){await(await st(t,"readwrite")).delete(e)}const Mt=Object.freeze(Object.defineProperty({__proto__:null,get:ot,getAll:Y,getDB:Ot,put:C,remove:wt},Symbol.toStringTag,{value:"Module"}));function B(t=""){return t+Date.now().toString(36)+Math.random().toString(36).slice(2,8)}function N(t=new Date){const e=t.getFullYear(),n=String(t.getMonth()+1).padStart(2,"0"),o=String(t.getDate()).padStart(2,"0");return`${e}-${n}-${o}`}function V(t){return new Date(t+"T00:00:00")}function O(t,e){const n=V(t);return n.setDate(n.getDate()+e),N(n)}function Q(t){const e=V(t),n=(e.getDay()+6)%7,o=new Date(e);o.setDate(e.getDate()-n+3);const i=new Date(o.getFullYear(),0,1);i.getDay()!==4&&i.setDate(i.getDate()+(4-i.getDay()+7)%7);const c=1+Math.round((o-i)/(168*3600*1e3));return{year:o.getFullYear(),week:c}}function ft(t){const{year:e,week:n}=Q(t);return`${e}-W${String(n).padStart(2,"0")}`}function W(t){const e=V(t),n=(e.getDay()+6)%7;return e.setDate(e.getDate()-n),N(e)}const G=["周一","周二","周三","周四","周五","周六","周日"];function yt(t){return G[(V(t).getDay()+6)%7]}function _(t){const e=V(t);return`${e.getMonth()+1}/${e.getDate()}`}function j(t){return String(t??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}async function ht(t){return C("weeks",t)}async function bt(t){const e=ft(t);let n=await ot("weeks",e);return n||(n={weekId:e,startDate:W(t),dominoes:[],dailyTasks:{},updatedAt:new Date().toISOString()},await C("weeks",n)),n}async function Nt(t){return ot("days",t)}async function P(t){let e=await ot("days",t);return e||(e={date:t,dominoTasks:[],otherTasks:[],archived:[]},await C("days",e)),e}async function R(t){return C("days",t)}async function Pt(t,e,n,o={}){const i=e==="domino"?t.dominoTasks:t.otherTasks,c={id:B(e==="domino"?"t":"o"),text:n.trim(),completed:!1,completedAt:null,priority:o.priority||null,period:o.period||null};return i.push(c),await C("days",t),{day:t,task:c}}async function xt(t,e,n=null){const o=t.dominoTasks.find(i=>i.id===e);return o?(o.completed=!o.completed,o.completedAt=o.completed?n||new Date().toISOString():null,t.archived=(t.archived||[]).filter(i=>i.id!==e),o.completed&&t.archived.push({...o}),C("days",t)):t}async function gt(t,e,n=null){const o=t.otherTasks.find(i=>i.id===e);return o?(o.completed=!o.completed,o.completedAt=o.completed?n||new Date().toISOString():null,t.archived=(t.archived||[]).filter(i=>i.id!==e),o.completed&&t.archived.push({...o}),C("days",t)):t}async function Bt(t,e,n,o){const c=(e==="domino"?t.dominoTasks:t.otherTasks).find(g=>g.id===n);return c&&Object.assign(c,o),C("days",t)}async function _t(t,e,n){const o=e==="domino"?t.dominoTasks:t.otherTasks,i=o.findIndex(c=>c.id===n);return i>=0&&o.splice(i,1),t.archived=(t.archived||[]).filter(c=>c.id!==n),C("days",t)}const ce=Object.freeze(Object.defineProperty({__proto__:null,addTask:Pt,ensureDay:P,getDay:Nt,removeTask:_t,saveDay:R,toggleDominoTask:xt,toggleOtherTask:gt,updateTask:Bt},Symbol.toStringTag,{value:"Module"})),At={week:"M8 2v4M16 2v4M3 8h18M5 4h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2zM9 15l2 2 4-4",day:"M8 2v4M16 2v4M3 8h18M5 4h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2z",inbox:"M22 12h-6l-2 3h-4l-2-3H2M5.45 5.11L2 12v6a2 2 0 002 2h16a2 2 0 002-2v-6l-3.45-6.89A2 2 0 0016.76 4H7.24a2 2 0 00-1.79 1.11z",archive:"M21 8v13H3V8M1 3h22v5H1zM10 12h4",habits:"M12 21a9 9 0 009-9c0-2-1-3-1-3s-1 1-2 1-2-2-2-2-2 1-3 1v-3c-4 1-8 4-8 9a9 9 0 009 9zM10 21a5 5 0 005-5",plus:"M12 5v14M5 12h14",check:"M20 6L9 17l-5-5",chevL:"M15 18l-6-6 6-6",chevR:"M9 18l6-6-6-6",trash:"M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6",edit:"M17 3a2.828 2.828 0 114 4L7.5 20.5 2 22l1.5-5.5L17 3z",download:"M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3",upload:"M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12",refresh:"M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15",flame:"M12 21a6 6 0 006-6c0-3-2-5-5.5-7C12 6.5 12 5 11 4c0 .5-1 2-1 2s-3 4-3 9a6 6 0 006 6z",alert:"M12 22a10 10 0 100-20 10 10 0 000 20zM12 8v4M12 16h.01"};function A(t,e=24,n=2){const o=At[t]||At.day;return`<svg xmlns="http://www.w3.org/2000/svg" width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round"><path d="${o}"/></svg>`}function le(t,e){let n=N(new Date),o=null,i=null;async function c(){o=await bt(n),t.innerHTML=`
      <div class="topbar">
        <button class="btn btn-ghost" data-act="prev">${A("chevL",18)}</button>
        <div class="text-center">
          <div class="font-semibold" data-role="title"></div>
          <div class="text-sm text-text-secondary" data-role="subtitle"></div>
        </div>
        <button class="btn btn-ghost" data-act="next">${A("chevR",18)}</button>
      </div>
      <div class="card">
        <div class="card-title">本周骨牌（最多 5 件）</div>
        <div class="flex flex-col gap-2 mb-2" data-role="dominoes"></div>
        <div class="text-xs text-text-secondary">拖拽骨牌到下方日期格；或点骨牌右侧日历图标选择投放日期</div>
      </div>
      <div data-role="weekgrid"></div>
      <div class="action-row" style="margin-top:8px">
        <button class="btn btn-ghost" data-act="export">${A("download",18)} 导出数据</button>
        <button class="btn btn-ghost" data-act="import">${A("upload",18)} 导入数据</button>
      </div>
    `,g(),w(),await E(),y(),l()}function g(){const{year:a,week:d}=Q(n),s=t.querySelector("[data-role=title]"),r=t.querySelector("[data-role=subtitle]");s&&(s.textContent=`${a} 年 ${d} 周`),r&&(r.textContent=`${_(W(n))} - ${_(O(W(n),6))}`)}function w(){const a=t.querySelector("[data-role=dominoes]");if(a){a.querySelectorAll("input[data-slot]").forEach(d=>{const s=Number(d.getAttribute("data-slot")),r=d.value.trim();r&&!o.dominoes[s]&&(o.dominoes[s]={id:B("d"),text:r,createdAt:new Date().toISOString()})}),a.innerHTML="";for(let d=0;d<5;d++){const s=o.dominoes[d]||null;if(s){const r=document.createElement("div");r.className="flex items-center gap-2";const p=document.createElement("div");p.className="domino-chip",p.draggable=!0,p.setAttribute("data-domino",s.id),p.style.userSelect="none",p.innerHTML=`<span class="overflow-hidden whitespace-nowrap text-ellipsis" style="max-width:200px">${j(s.text)}</span>`,p.addEventListener("dragstart",f=>{f.dataTransfer.setData("text/plain",JSON.stringify({dominoId:s.id,text:s.text})),f.dataTransfer.effectAllowed="move",p.classList.add("dragging")}),p.addEventListener("dragend",()=>p.classList.remove("dragging")),S(p,()=>D(s)),p.addEventListener("click",f=>{f.stopPropagation(),D(s)});const v=document.createElement("button");v.className="btn btn-ghost p-1",v.title="安排到某天",v.style.color="var(--color-accent)",v.innerHTML=A("day",16),v.addEventListener("click",f=>{f.stopPropagation(),D(s)});const u=document.createElement("button");u.className="btn btn-ghost p-1",u.title="删除骨牌",u.innerHTML=A("trash",16),u.addEventListener("click",async f=>{f.stopPropagation(),o.dominoes=o.dominoes.filter($=>$.id!==s.id),await ht(o),w(),E()}),r.appendChild(p),r.appendChild(v),r.appendChild(u),a.appendChild(r)}else{const r=document.createElement("input");r.className="input",r.maxLength=50,r.setAttribute("data-slot",String(d)),r.placeholder=d===4?"（可选）":`输入第 ${d+1} 件，回车或点空白即生成`;const p=async()=>{const v=r.value.trim();v&&(o.dominoes[d]?o.dominoes[d].text=v:o.dominoes[d]={id:B("d"),text:v,createdAt:new Date().toISOString()},await ht(o),w(),E())};r.addEventListener("keydown",v=>{v.key==="Enter"&&(v.preventDefault(),p())}),r.addEventListener("blur",p),a.appendChild(r)}}}}function S(a,d){let s=null;const r=()=>{s=setTimeout(d,550)},p=()=>{clearTimeout(s),s=null};a.addEventListener("touchstart",r,{passive:!0}),a.addEventListener("touchend",p),a.addEventListener("touchmove",p,{passive:!0}),a.addEventListener("mousedown",r),a.addEventListener("mouseup",p),a.addEventListener("mouseleave",p)}function D(a){i=a;const d=W(n),s=document.createElement("div"),r=document.createElement("div");r.className="sheet open",s.className="sheet-mask open";const p=[];for(let u=0;u<7;u++)p.push(O(d,u));r.innerHTML=`
      <div class="font-semibold mb-3">「${j(a.text)}」安排到哪天？</div>
      <div class="flex flex-col gap-2">
        ${p.map(u=>`
          <button class="btn btn-ghost w-full justify-between" data-date="${u}" style="display:flex;width:100%">
            <span>${G[(V(u).getDay()+6)%7]} ${_(u)}</span>
            <span class="text-xs text-text-secondary">安排</span>
          </button>`).join("")}
      </div>
      <button class="btn btn-ghost w-full mt-3" data-close>取消</button>
    `;const v=()=>{i=null,s.remove(),r.remove()};s.addEventListener("click",v),r.querySelector("[data-close]").addEventListener("click",v),r.querySelectorAll("[data-date]").forEach(u=>u.addEventListener("click",async()=>{const f=u.getAttribute("data-date"),$=await P(f);$.dominoTasks.push({id:B("t"),text:a.text,completed:!1,completedAt:null,dominoId:a.id}),await R($),v(),await E()})),document.body.appendChild(s),document.body.appendChild(r)}async function E(){const a=t.querySelector("[data-role=weekgrid]");if(!a)return;a.innerHTML="";const d=W(n);for(let s=0;s<7;s++){const r=O(d,s),p=await Nt(r),v=p&&p.dominoTasks.filter(f=>!f.completed)||[],u=document.createElement("div");u.className="card p-3 mb-2 flex items-center justify-between",u.setAttribute("data-date",r),u.innerHTML=`
        <div style="min-width:0">
          <div class="text-sm font-semibold">${G[s]} ${_(r)}</div>
          <div class="text-xs text-text-secondary mt-1 truncate">${v.length?v.map(f=>j(f.text)).join(" · "):"暂无任务"}</div>
        </div>
        <button class="btn btn-ghost p-1.5 shrink-0" data-add="${r}">${A("plus",18)}</button>
      `,u.querySelector("[data-add]").addEventListener("click",f=>{f.stopPropagation(),k(r)}),u.addEventListener("dblclick",()=>k(r)),u.addEventListener("click",async f=>{if(!f.target.closest("button"))if(i){const $=await P(r);$.dominoTasks.push({id:B("t"),text:i.text,completed:!1,completedAt:null,dominoId:i.id}),await R($),i=null,await E()}else k(r)}),u.addEventListener("dragover",f=>{f.preventDefault(),f.dataTransfer.dropEffect="move",u.classList.add("drop-target")}),u.addEventListener("dragleave",()=>u.classList.remove("drop-target")),u.addEventListener("drop",async f=>{f.preventDefault(),u.classList.remove("drop-target");try{if(!f.dataTransfer.types||!f.dataTransfer.types.includes("text/plain"))return;const $=JSON.parse(f.dataTransfer.getData("text/plain"));if(!$.text)return;const m=await P(r);m.dominoTasks.push({id:B("t"),text:$.text,completed:!1,completedAt:null,dominoId:$.dominoId||null}),await R(m),await E()}catch{}}),a.appendChild(u)}}async function k(a){const s=(await P(a)).dominoTasks.filter(u=>!u.completed),r=document.createElement("div"),p=document.createElement("div");r.className="sheet open",p.className="sheet-mask open";const v=()=>{r.innerHTML=`
        <div class="flex items-center justify-between mb-3">
          <div class="font-semibold">${G[(V(a).getDay()+6)%7]} ${_(a)} 任务</div>
          <button class="btn btn-ghost p-1" data-close>完成</button>
        </div>
        <div class="flex flex-col gap-2 mb-3" data-role="tasks">
          ${s.length?s.map((u,f)=>`
            <div class="flex items-center gap-2 task-item">
              <input class="input flex-1" data-task-id="${u.id}" value="${j(u.text)}" maxlength="50">
              <button class="btn btn-ghost p-1" data-task-del="${u.id}">${A("trash",16)}</button>
            </div>`).join(""):'<div class="text-sm text-text-secondary">点击下方添加当天任务</div>'}
        </div>
        <div class="flex gap-2">
          <input class="input flex-1" placeholder="当天任务，不限数量" maxlength="50" data-new>
          <button class="btn btn-primary" data-add>添加</button>
        </div>
      `,r.querySelector("[data-close]").addEventListener("click",()=>{p.remove(),r.remove()}),r.querySelector("[data-add]").addEventListener("click",async()=>{const f=r.querySelector("[data-new]").value.trim();if(!f)return;const $=await P(a);$.dominoTasks.push({id:B("t"),text:f,completed:!1,completedAt:null,dominoId:null}),await R($),s.push($.dominoTasks[$.dominoTasks.length-1]),v(),E()}),r.querySelectorAll("[data-task-del]").forEach(u=>u.addEventListener("click",async()=>{const f=u.getAttribute("data-task-del"),$=await P(a);$.dominoTasks=$.dominoTasks.filter(m=>m.id!==f),await R($),s.splice(0,s.length,...$.dominoTasks.filter(m=>!m.completed)),v(),E()})),r.querySelectorAll("[data-task-id]").forEach(u=>u.addEventListener("change",async()=>{const f=u.getAttribute("data-task-id"),$=await P(a),m=$.dominoTasks.find(x=>x.id===f);m&&(m.text=u.value.trim(),await R($))}))};v(),p.addEventListener("click",()=>{p.remove(),r.remove()}),document.body.appendChild(p),document.body.appendChild(r)}function y(){t.querySelector("[data-act=prev]").addEventListener("click",()=>{n=O(n,-7),h()}),t.querySelector("[data-act=next]").addEventListener("click",()=>{n=O(n,7),h()}),t.querySelector("[data-act=export]").addEventListener("click",b),t.querySelector("[data-act=import]").addEventListener("click",T)}async function h(){o=await bt(n),g(),w(),await E()}function l(){if(localStorage.getItem("dw_onboarding")==="1")return;const a=document.createElement("div"),d=document.createElement("div");d.className="sheet open",a.className="sheet-mask open";const s=[{t:"欢迎使用骨牌周历",d:"每周只定 3 件事，每天只做 1 件事。"},{t:"第 1 步：定骨牌",d:"在本周骨牌里输入最多 3 件本周最重要的事。"},{t:"第 2 步：安排到某天",d:"拖拽骨牌到日期格，或点骨牌右侧日历图标选择日期。"},{t:"第 3 步：开始",d:"完成啦！去「今日」开始专注吧。"}];let r=0;const p=()=>{d.innerHTML=`
        <div class="flex items-center justify-between mb-3"><div class="font-semibold">首次使用引导</div><button class="btn btn-ghost p-1" data-close>跳过</button></div>
        <div class="text-lg font-semibold mb-2">${s[r].t}</div>
        <div class="text-sm text-text-secondary mb-4">${s[r].d}</div>
        <div class="flex justify-between items-center">
          <span class="text-xs text-text-secondary">${r+1} / ${s.length}</span>
          <button class="btn btn-primary" data-next>${r===s.length-1?"完成":"下一步"}</button>
        </div>`,d.querySelector("[data-close]").addEventListener("click",v),d.querySelector("[data-next]").addEventListener("click",()=>{if(r===s.length-1){localStorage.setItem("dw_onboarding","1"),v();return}r++,p()})},v=()=>{localStorage.setItem("dw_onboarding","1"),a.remove(),d.remove()};p(),a.addEventListener("click",v),document.body.appendChild(a),document.body.appendChild(d)}async function b(){const{getAll:a}=await ct(async()=>{const{getAll:s}=await Promise.resolve().then(()=>Mt);return{getAll:s}},void 0),d={};for(const s of["weeks","days","inbox","habits","archive"])d[s]=await a(s);ue("domino-week-backup.json",d)}async function T(){const a=document.createElement("input");a.type="file",a.accept="application/json",a.addEventListener("change",async()=>{const d=a.files[0];if(!d)return;const s=JSON.parse(await d.text()),{getDB:r}=await ct(async()=>{const{getDB:v}=await Promise.resolve().then(()=>Mt);return{getDB:v}},void 0),p=await r();for(const v of Object.keys(s)){if(!p.objectStoreNames.contains(v))continue;const u=p.transaction(v,"readwrite");for(const f of s[v])await u.objectStore(v).put(f);await u.done}await h(),alert("导入完成")}),a.click()}return c(),()=>{}}function ue(t,e){const n=new Blob([JSON.stringify(e,null,2)],{type:"application/json"}),o=URL.createObjectURL(n),i=document.createElement("a");i.href=o,i.download=t,i.click(),URL.revokeObjectURL(o)}async function z(){const t=await Y("inbox");return{items:t.filter(e=>!e.completed).sort((e,n)=>(e.createdAt||"").localeCompare(n.createdAt||"")),processed:t.filter(e=>e.completed).sort((e,n)=>(n.completedAt||"").localeCompare(e.completedAt||""))}}async function Rt(t){const e={id:B("i"),text:t.trim(),completed:!1,createdAt:new Date().toISOString()};return await C("inbox",e),e}async function me(t){const n=(await Y("inbox")).find(o=>o.id===t);return n&&(n.completed=!0,n.completedAt=new Date().toISOString(),await C("inbox",n)),n}async function Z(t){await wt("inbox",t)}const tt=[{key:"am",label:"上午",end:12},{key:"pm",label:"下午",end:18},{key:"night",label:"晚上",end:24}];function pe(t,e){const n=N(new Date);let i=e.query.get("date")||n,c=null;async function g(){c=await P(i),c=await qt(c),t.innerHTML=`
      <div class="topbar">
        <button class="btn btn-ghost" data-act="prev">${A("chevL",18)}<span class="ml-1">${i===n?"":"昨天"}</span></button>
        <div class="text-center font-semibold" data-role="date"></div>
        <button class="btn btn-ghost" data-act="next"><span class="mr-1">明天</span>${A("chevR",18)}</button>
      </div>
      <div class="card">
        <div class="flex items-center justify-between mb-2">
          <div class="card-title" style="margin:0">今日任务</div>
          <div class="flex gap-2 text-xs text-text-secondary"><span style="color:var(--color-warning)">■ 必须完成</span><span style="color:var(--color-blue)">■ 尽量完成</span></div>
        </div>
        <div class="flex flex-col gap-2" data-role="tasks"></div>
        <div data-role="add" class="mt-2"></div>
      </div>
      <div class="card"><div class="card-title">已完成</div><div class="flex flex-col gap-2" data-role="done"></div></div>
    `;const m=document.createElement("button");m.className="fab-dump",m.title="快速倾倒",m.innerHTML="+",m.addEventListener("click",f),t.appendChild(m),w(),l(),s(),u(),p()}function w(){const m=t.querySelector("[data-role=date]");m&&(m.textContent=`${i===n?"今天 ":""}${_(i)} ${yt(i)}`)}function S(m){return m==="am"?0:m==="pm"?1:m==="night"?2:3}function D(m){var x;return((x=tt.find(L=>L.key===m))==null?void 0:x.label)||""}function E(m){if(!m.period||m.completed)return!1;const x=new Date().getHours(),L=tt.find(M=>M.key===m.period);return x>=(L?L.end:24)}function k(m){return m==="must"?0:m==="try"?1:2}function y(m){return[...m].sort((x,L)=>{const M=E(x)?0:1,I=E(L)?0:1;if(M!==I)return M-I;const q=S(x.period),H=S(L.period);return q!==H?q-H:k(x.priority)-k(L.priority)})}function h(){const m=[...c.dominoTasks.filter(x=>!x.completed),...c.otherTasks.filter(x=>!x.completed)];return y(m)}function l(){const m=t.querySelector("[data-role=tasks]");if(!m)return;const x=h();if(!x.length){m.innerHTML='<div class="text-sm text-text-secondary">今天还没有任务，点下方添加吧</div>';return}m.innerHTML=x.map(L=>a(L)).join(""),d(m)}function b(m){return m.period?`<span class="period-tag ${m.period==="am"?"am":m.period==="pm"?"pm":"night"}">${D(m.period)}</span>`:""}function T(m){if(!m.priority)return"";const x=m.priority==="must"?"var(--color-warning)":"var(--color-blue)";return`<span class="period-tag" style="color:${x};border-color:${x}">${m.priority==="must"?"必须":"尽量"}</span>`}function a(m){const x=E(m);return`
      <div class="flex items-center gap-3 task-item p-2 rounded ${m.priority==="must"?"task-priority-must":m.priority==="try"?"task-priority-try":""} ${x?"task-overdue":""}" data-task-row data-id="${m.id}">
        <button class="shrink-0 cursor-pointer" data-toggle="${m.id}" style="width:22px;height:22px;border:1px solid var(--color-border);border-radius:50%"></button>
        <div class="flex-1 min-w-0">
          <div class="text-sm">${j(m.text)}</div>
          <div class="flex gap-1 mt-1">${b(m)}${T(m)}${x?'<span class="period-tag" style="color:var(--color-warning);border-color:var(--color-warning)">超时</span>':""}</div>
        </div>
        <button class="btn btn-ghost p-1 shrink-0" data-edit="${m.id}">${A("edit",16)}</button>
      </div>`}function d(m){m.querySelectorAll("[data-toggle]").forEach(x=>x.addEventListener("click",async()=>{const L=x.getAttribute("data-toggle");c.dominoTasks.some(q=>q.id===L)?c=await xt(c,L,new Date().toISOString()):c=await gt(c,L,new Date().toISOString());const I=m.querySelector(`[data-id="${L}"]`);I?(I.classList.add("completed-now"),setTimeout(()=>{l(),s()},300)):(l(),s())})),m.querySelectorAll("[data-edit]").forEach(x=>x.addEventListener("click",()=>{const L=x.getAttribute("data-edit"),M=c.dominoTasks.some(I=>I.id===L);v(M?"domino":"other",L)}))}function s(){const m=t.querySelector("[data-role=done]");if(!m)return;const x=(c.archived||[]).sort((L,M)=>(M.completedAt||"").localeCompare(L.completedAt||""));m.innerHTML=x.length?x.map(L=>`
      <div class="flex items-center gap-2 task-done task-item" data-archive-id="${L.id}">
        <button class="shrink-0 cursor-pointer" data-undo="${L.id}" title="撤销完成" style="width:22px;height:22px;border:1px solid var(--color-border);border-radius:50%;background:var(--color-accent);color:#fff;display:flex;align-items:center;justify-content:center;font-size:13px">✓</button>
        <span class="flex-1 text-sm">${j(L.text)}</span>
        <span class="text-xs">${D(L.period)}</span>
        <span class="text-xs">完成于 ${L.completedAt?ve(L.completedAt):""}</span>
        <button class="btn btn-ghost p-1 shrink-0" data-restore="${L.id}">${A("edit",14)} 撤销</button>
      </div>`).join(""):'<div class="text-sm text-text-secondary">还没有完成的任务</div>',r(m)}function r(m){m.querySelectorAll("[data-undo], [data-restore]").forEach(x=>x.addEventListener("click",async()=>{const L=x.getAttribute("data-undo")||x.getAttribute("data-restore");c.dominoTasks.some(I=>I.id===L)?c=await xt(c,L,new Date().toISOString()):c=await gt(c,L,new Date().toISOString()),l(),s()}))}function p(){const m=t.querySelector("[data-role=add]");if(!m)return;m.innerHTML=`
      <div class="border-t border-border pt-2">
        <div class="flex gap-2 mb-2">
          <input class="input flex-1" placeholder="添加任务（如：数学高数第3章）" maxlength="50" data-new-text>
        </div>
        <div class="flex gap-2 items-center mb-2">
          <span class="text-xs text-text-secondary">时段</span>
          <select class="input flex-1" data-new-period>
            <option value="">不限</option>
            ${tt.map(H=>`<option value="${H.key}">${H.label}</option>`).join("")}
          </select>
          <span class="text-xs text-text-secondary">轻重</span>
          <select class="input flex-1" data-new-priority>
            <option value="">不限</option>
            <option value="must">必须完成</option>
            <option value="try">尽量完成</option>
          </select>
          <button class="btn btn-primary" data-add>添加</button>
        </div>
      </div>`;const x=m.querySelector("[data-new-text]"),L=m.querySelector("[data-new-period]"),M=m.querySelector("[data-new-priority]"),I=m.querySelector("[data-add]"),q=async()=>{const H=x.value.trim();if(!H)return;c=(await Pt(c,"other",H,{priority:M.value||null,period:L.value||null})).day,x.value="",l(),s()};I.addEventListener("click",q),x.addEventListener("keydown",H=>{H.key==="Enter"&&q()})}function v(m,x){const M=(m==="domino"?c.dominoTasks:c.otherTasks).find(F=>F.id===x);if(!M)return;const I=document.createElement("div");I.className="sheet-mask open";const q=document.createElement("div");q.className="sheet open";const H=()=>{q.innerHTML=`
        <div class="font-semibold mb-3">编辑任务</div>
        <input class="input mb-2" data-text value="${j(M.text)}" maxlength="50">
        <div class="flex gap-2 mb-2">
          <select class="input flex-1" data-period>
            <option value="">时段：不限</option>
            ${tt.map(F=>`<option value="${F.key}" ${M.period===F.key?"selected":""}>${F.label}</option>`).join("")}
          </select>
          <select class="input flex-1" data-priority>
            <option value="">轻重：不限</option>
            <option value="must" ${M.priority==="must"?"selected":""}>必须完成</option>
            <option value="try" ${M.priority==="try"?"selected":""}>尽量完成</option>
          </select>
        </div>
        <div class="flex gap-2">
          <button class="btn btn-primary flex-1" data-save>保存</button>
          <button class="btn btn-ghost flex-1" data-del>删除</button>
        </div>`,q.querySelector("[data-save]").addEventListener("click",async()=>{const F=q.querySelector("[data-text]").value.trim(),zt=q.querySelector("[data-period]").value||null,Ut=q.querySelector("[data-priority]").value||null;c=await Bt(c,m,x,{text:F,period:zt,priority:Ut}),X(),l(),s()}),q.querySelector("[data-del]").addEventListener("click",async()=>{c=await _t(c,m,x),X(),l(),s()})},X=()=>{I.remove(),q.remove()};H(),I.addEventListener("click",X),document.body.appendChild(I),document.body.appendChild(q)}function u(){t.querySelector("[data-act=prev]").addEventListener("click",()=>{i=O(i,-1),$()}),t.querySelector("[data-act=next]").addEventListener("click",()=>{i=O(i,1),$()}),t.querySelector("[data-quick]").addEventListener("click",f)}function f(){const m=document.createElement("div");m.className="sheet-mask open";const x=document.createElement("div");x.className="sheet open",x.innerHTML=`
      <div class="font-semibold mb-3">快速倾倒</div>
      <div class="flex gap-2">
        <input class="input flex-1" placeholder="输入一件小事，投入倾倒箱" maxlength="100" data-text>
        <button class="btn btn-primary" data-save>倾倒</button>
      </div>`;const L=()=>{m.remove(),x.remove()};m.addEventListener("click",L),x.querySelector("[data-save]").addEventListener("click",async()=>{const M=x.querySelector("[data-text]").value.trim();M&&(await Rt(M),L())}),x.querySelector("[data-text]").addEventListener("keydown",M=>{M.key==="Enter"&&x.querySelector("[data-save]").click()}),document.body.appendChild(m),document.body.appendChild(x),x.querySelector("[data-text]").focus()}async function $(){c=await P(i),c=await qt(c),w(),l(),s()}return g(),()=>{}}async function qt(t){let e=!1;for(const n of t.dominoTasks.filter(o=>o.completed))t.archived.some(o=>o.id===n.id)||(t.archived=t.archived||[],t.archived.push({...n}),e=!0);for(const n of t.otherTasks.filter(o=>o.completed))t.archived.some(o=>o.id===n.id)||(t.archived=t.archived||[],t.archived.push({...n}),e=!0);return e&&await R(t),t}function ve(t){const e=new Date(t);return isNaN(e)?t:`${String(e.getHours()).padStart(2,"0")}:${String(e.getMinutes()).padStart(2,"0")}`}function fe(t,e){const n=N(new Date);let o=new Date().getFullYear(),i=new Date().getMonth(),c={};async function g(){const l=await Y("days");c={};for(const b of l)c[b.date]=b;S()}function w(l){const b=c[l];if(!b)return"empty";const T=[...b.dominoTasks||[],...b.otherTasks||[]];if(T.length===0)return"empty";const a=T.filter(d=>d.completed).length;return a===0?"has-tasks":a===T.length?"all-completed":"partial-completed"}function S(){const b=(new Date(o,i,1).getDay()+6)%7,T=new Date(o,i+1,0).getDate(),a=new Date(o,i,0).getDate(),d=[];for(let u=b-1;u>=0;u--){const f=new Date(o,i-1,a-u);d.push({date:N(f),day:a-u,inMonth:!1})}for(let u=1;u<=T;u++){const f=new Date(o,i,u);d.push({date:N(f),day:u,inMonth:!0})}let s=1;for(;d.length%7!==0||d.length<42;){const u=new Date(o,i+1,s);d.push({date:N(u),day:s,inMonth:!1}),s++}const r=["一","二","三","四","五","六","日"],p=[{c:"var(--success)",t:"全部完成"},{c:"var(--warning)",t:"部分完成"},{c:"var(--accent)",t:"有任务"}];t.innerHTML=`
      <div class="topbar">
        <button class="btn btn-ghost" data-act="prev">${A("chevL",18)}</button>
        <div class="text-center font-semibold" data-role="title"></div>
        <button class="btn btn-ghost" data-act="next">${A("chevR",18)}</button>
      </div>
      <div class="month-legend">
        ${p.map(u=>`<div class="month-legend-item"><div class="month-legend-dot" style="background:${u.c}"></div><span>${u.t}</span></div>`).join("")}
      </div>
      <div class="card">
        <div class="month-grid">
          ${r.map(u=>`<div class="month-day-header">${u}</div>`).join("")}
          ${d.map(u=>D(u)).join("")}
        </div>
      </div>
    `;const v=t.querySelector("[data-role=title]");v&&(v.textContent=`${o}年${i+1}月`),t.querySelector("[data-act=prev]").addEventListener("click",()=>{h(-1)}),t.querySelector("[data-act=next]").addEventListener("click",()=>{h(1)}),E()}function D(l){const b=w(l.date),T=`month-day-cell ${l.inMonth?"":"other-month"} ${b!=="empty"?b:""}`.trim(),a=b!=="empty"?`<div class="month-day-dot ${b}"></div>`:"",d=l.date===n?' style="outline:2px solid var(--accent);outline-offset:-2px"':"";return`<div class="${T}" data-date="${l.date}"${d}>
      <span class="month-day-number">${l.day}</span>
      ${a}
    </div>`}function E(){t.querySelectorAll(".month-day-cell").forEach(l=>{const b=l.getAttribute("data-date");let T=null;l.addEventListener("click",()=>{e.navigate("/day?date="+b)});const a=()=>{T=setTimeout(()=>k(b),800)},d=()=>{clearTimeout(T),T=null};l.addEventListener("touchstart",a,{passive:!0}),l.addEventListener("touchend",d),l.addEventListener("touchmove",d,{passive:!0})})}function k(l){const b=prompt(`快速添加任务到 ${_(l)}：`);b&&b.trim()&&y(l,b.trim())}async function y(l,b){const{ensureDay:T,addTask:a,saveDay:d}=await ct(async()=>{const{ensureDay:v,addTask:u,saveDay:f}=await Promise.resolve().then(()=>ce);return{ensureDay:v,addTask:u,saveDay:f}},void 0);let s=await T(l);s=(await a(s,"other",b,{priority:null,period:null})).day,await d(s);const p=await Y("days");c={};for(const v of p)c[v.date]=v;S()}function h(l){i+=l,i<0?(i=11,o--):i>11&&(i=0,o++),S()}return g(),()=>{}}async function ye(t,e){let n={items:[],processed:[]};const o=new Date().getDay()===0,i=N(new Date);async function c(){n=await z(),t.innerHTML=`
      <div class="mb-4">
        <h1 class="text-xl font-bold">倾倒箱</h1>
        <p class="text-sm text-text-secondary">本周琐事，周日统一处理</p>
      </div>
      <div class="card"><div class="card-title">待处理</div><div class="flex flex-col gap-2" data-role="items"></div>
        <div class="flex gap-2 mt-2"><input class="input flex-1" placeholder="随手记一件小事" maxlength="100" data-new><button class="btn btn-primary" data-add>+ 添加</button></div>
      </div>
      ${o?'<button class="btn btn-primary w-full mb-3" data-sunday>周日处理</button>':""}
      <div class="card"><div class="card-title">已处理</div><div class="flex flex-col gap-2" data-role="done"></div></div>
    `,g(),w(),S()}function g(){const E=t.querySelector("[data-role=items]");E&&(E.innerHTML=n.items.length?n.items.map(k=>`
      <div class="flex items-center gap-3 task-item" data-id="${k.id}">
        <button class="shrink-0 cursor-pointer" data-complete="${k.id}" style="width:24px;height:24px;border:1px solid var(--color-border);border-radius:50%"></button>
        <span class="flex-1 text-sm">${j(k.text)}</span>
        <button class="btn btn-ghost p-1 shrink-0" data-del="${k.id}">${A("trash",16)}</button>
      </div>`).join(""):'<div class="text-sm text-text-secondary">倾倒箱空空的，很干净</div>',E.querySelectorAll("[data-complete]").forEach(k=>k.addEventListener("click",async()=>{await me(k.getAttribute("data-complete")),n=await z(),g(),w()})),E.querySelectorAll("[data-del]").forEach(k=>k.addEventListener("click",async()=>{await Z(k.getAttribute("data-del")),n=await z(),g(),w()})))}function w(){const E=t.querySelector("[data-role=done]");E&&(E.innerHTML=n.processed.length?n.processed.map(k=>`
      <div class="flex items-center gap-2 text-text-secondary">
        <span class="text-success">${A("check",18)}</span>
        <span class="flex-1 text-sm line-through">${j(k.text)}</span>
      </div>`).join(""):'<div class="text-sm text-text-secondary">还没有处理过的零碎</div>')}function S(){const E=t.querySelector("[data-new]"),k=t.querySelector("[data-add]");k&&E&&(k.addEventListener("click",async()=>{const h=E.value.trim();h&&(await Rt(h),E.value="",n=await z(),g())}),E.addEventListener("keydown",h=>{h.key==="Enter"&&k.click()}));const y=t.querySelector("[data-sunday]");y&&y.addEventListener("click",D)}function D(){const E=document.createElement("div");E.className="sheet-mask open";const k=document.createElement("div");k.className="sheet open";const y=()=>{k.innerHTML=`
        <div class="font-semibold mb-3">周日处理</div>
        <div class="text-xs text-text-secondary mb-3">把待处理事项安排到下周</div>
        <div class="flex flex-col gap-3" data-role="list">
          ${n.items.length?n.items.map(l=>`
            <div class="border border-border rounded p-3">
              <div class="text-sm mb-2">${j(l.text)}</div>
              <div class="flex gap-2 flex-wrap">
                <button class="btn btn-ghost text-xs" data-to-week="${l.id}">转为下周骨牌</button>
                <button class="btn btn-ghost text-xs" data-to-day="${l.id}">转为今日任务</button>
                <button class="btn btn-ghost text-xs text-red-500" data-del="${l.id}">删除</button>
              </div>
            </div>`).join(""):'<div class="text-sm text-text-secondary">没有待处理事项</div>'}
        </div>
        <button class="btn btn-ghost w-full mt-3" data-close>关闭</button>`;const h=()=>{E.remove(),k.remove()};E.addEventListener("click",h),k.querySelector("[data-close]").addEventListener("click",h),k.querySelectorAll("[data-to-week]").forEach(l=>l.addEventListener("click",async()=>{const b=l.getAttribute("data-to-week"),T=n.items.find(d=>d.id===b);if(!T)return;const a=await bt(i);if(a.dominoes.length>=5){alert("本周骨牌已满（5 个）");return}a.dominoes.push({id:B("d"),text:T.text,createdAt:new Date().toISOString()}),await ht(a),await Z(b),n=await z(),y(),e.rerender(),g(),w()})),k.querySelectorAll("[data-to-day]").forEach(l=>l.addEventListener("click",async()=>{const b=l.getAttribute("data-to-day"),T=n.items.find(d=>d.id===b);if(!T)return;const a=await P(i);a.dominoTasks.push({id:B("t"),text:T.text,completed:!1,completedAt:null,dominoId:null}),await R(a),await Z(b),n=await z(),y(),e.rerender(),g(),w()})),k.querySelectorAll("[data-del]").forEach(l=>l.addEventListener("click",async()=>{await Z(l.getAttribute("data-del")),n=await z(),y(),g(),w()}))};y(),document.body.appendChild(E),document.body.appendChild(k)}return await c(),()=>{}}async function he(t,e){const n=await Y("days"),o=new Map;for(const a of n){const d=ft(a.date);o.has(d)||o.set(d,[]),o.get(d).push(a)}const i=[...o.entries()].map(([a,d])=>{const{year:s,week:r}=Q(d[0].date);return{wid:a,year:s,week:r,list:d,startDate:W(d[0].date)}}).sort((a,d)=>d.wid.localeCompare(a.wid)),c=N(new Date),g={wid:ft(c),year:Q(c).year,week:Q(c).week,list:[],startDate:W(c)};let w=i[0]||g,S=null;function D(a){let d=0,s=0;for(let p=0;p<7;p++){const v=O(a.startDate,p),u=a.list.find($=>$.date===v),f=u&&u.dominoTasks||[];f.length>0&&(d++,f.every($=>$.completed)&&s++)}return{rate:d?Math.round(s/d*100):0,doneDays:s,hasDays:d}}async function E(a){const d=D(a),s={};for(let r=0;r<7;r++){const p=O(a.startDate,r),v=a.list.find(f=>f.date===p),u=v&&v.dominoTasks||[];s[p]={hasDomino:u.length>0,completed:u.length>0&&u.every(f=>f.completed)}}await C("archive",{weekId:a.wid,year:a.year,week:a.week,completionRate:d.rate/100,dailyStatus:s,updatedAt:new Date().toISOString()})}function k(a,d){const s=O(a.startDate,d),r=a.list.find(u=>u.date===s),p=r&&r.dominoTasks||[];if(p.length===0)return{date:s,s:"⏸",label:"无",done:!1,has:!1,tasks:[]};const v=p.every(u=>u.completed);return{date:s,s:v?"✅":"⏸",label:v?"完成":"未完",done:v,has:!0,tasks:p}}function y(){const a=D(w);t.innerHTML=`
      <div class="topbar">
        <button class="btn btn-ghost" data-act="prev">${A("chevL",18)}</button>
        <div class="text-center"><div class="font-semibold" data-role="title"></div><div class="text-xs text-text-secondary">${w.wid}</div></div>
        <button class="btn btn-ghost" data-act="next">${A("chevR",18)}</button>
      </div>
      <div class="card">
        <div class="card-title">本周完成度</div>
        <div class="flex items-center gap-3">
          <div class="progress-track flex-1"><div class="progress-fill" style="width:${a.rate}%"></div></div>
          <div class="font-bold text-lg">${a.rate}%</div>
        </div>
        <div class="text-xs text-text-secondary mt-2">${a.doneDays}/${a.hasDays||0} 天完成骨牌</div>
      </div>
      <div class="card">
        <div class="card-title">每日概览</div>
        <div class="grid grid-cols-7 gap-1 text-center">
          ${Array.from({length:7},(s,r)=>{const p=k(w,r);return`
            <button class="flex flex-col items-center gap-1 rounded p-1 ${p.has?"bg-accent-light":""}" data-day="${p.date}">
              <span class="text-base">${p.s}</span><span class="text-xs text-text-secondary">${yt(p.date)}</span>
            </button>`}).join("")}
        </div>
        <div class="text-xs text-text-secondary mt-3 text-center">点击日期查看详情（再次点击收起）</div>
        <div class="mt-2" data-role="detail"></div>
      </div>
      <div class="card">
        <div class="card-title">历史周列表</div>
        <div class="flex flex-col gap-2" data-role="history"></div>
      </div>
    `;const d=t.querySelector("[data-role=title]");d&&(d.textContent=`${w.year} 年 ${w.week} 周`),h(),l(),T()}function h(){const a=t.querySelector("[data-role=detail]");if(!a)return;if(!S){a.innerHTML="";return}const d=w.list.find(r=>r.date===S),s=d&&d.dominoTasks||[];a.innerHTML=`
      <div class="border-t border-border pt-2">
        <div class="font-semibold text-sm mb-2">${yt(S)} ${_(S)}</div>
        ${s.length?s.map(r=>`
          <div class="flex items-center gap-2 py-1 ${r.completed?"text-text-secondary line-through":""}">
            <span class="${r.completed?"text-success":"text-warning"}">${r.completed?A("check",16):"○"}</span>
            <span class="text-sm">${j(r.text)}</span>
          </div>`).join(""):'<div class="text-xs text-text-secondary">这天没有安排骨牌任务</div>'}
      </div>`}function l(){const a=t.querySelector("[data-role=history]");if(!a)return;const d=i.length?i:[g];a.innerHTML=d.map(s=>{const r=D(s);return`
        <button class="btn btn-ghost w-full justify-between" data-w="${s.wid}" style="display:flex;width:100%">
          <span>${s.year}年 ${s.week}周</span>
          <span class="font-semibold">${r.rate}% ${b(s)}</span>
        </button>`}).join(""),a.querySelectorAll("[data-w]").forEach(s=>s.addEventListener("click",()=>{w=i.find(r=>r.wid===s.getAttribute("data-w"))||g,S=null,y()}))}function b(a){let d="";for(let s=0;s<7;s++)d+=k(a,s).s;return d}function T(){const a=t.querySelector("[data-act=prev]"),d=t.querySelector("[data-act=next]");a&&a.addEventListener("click",()=>{const s=i.filter(r=>r.wid<w.wid).sort((r,p)=>p.wid.localeCompare(r.wid))[0];s&&(w=s,S=null,y())}),d&&d.addEventListener("click",()=>{const s=i.filter(r=>r.wid>w.wid).sort((r,p)=>r.wid.localeCompare(p.wid))[0];s&&(w=s,S=null,y())}),t.querySelectorAll("[data-day]").forEach(s=>s.addEventListener("click",()=>{S=S===s.getAttribute("data-day")?null:s.getAttribute("data-day"),h()}))}return await E(w),y(),()=>{}}async function K(){return Y("habits")}async function be(t,e="daily",n=7){const o={id:B("h"),name:t.trim(),frequency:e,weeklyTarget:n,records:{},createdAt:new Date().toISOString()};return await C("habits",o),o}async function It(t,e,n=null){return t.records=t.records||{},n!==null?t.records[e]=n:t.records[e]=!t.records[e],await C("habits",t),t}async function xe(t,e){return Object.assign(t,e),await C("habits",t),t}async function ge(t){await wt("habits",t)}async function we(t,e){let n=await K(),o=null;const i=N(new Date);function c(){const y=W(i);return Array.from({length:7},(h,l)=>O(y,l))}function g(){const y=c();y[0].slice(0,7),y[0],t.innerHTML=`
      <div class="mb-4">
        <h1 class="text-xl font-bold">习惯追踪</h1>
        <p class="text-sm text-text-secondary">本周 ${y[0].slice(5)} - ${y[6].slice(5)}</p>
      </div>
      <div class="card">
        <div class="flex gap-2 mb-3">
          <div style="width:6rem"></div>
          ${y.map(h=>`<div class="text-xs text-text-secondary text-center flex-1">${G[(V(h).getDay()+6)%7].slice(1)}</div>`).join("")}
        </div>
        <div class="flex flex-col gap-3" data-role="habits"></div>
        <button class="btn btn-ghost w-full mt-3" data-add-habit>${A("plus",18)} 添加习惯</button>
      </div>
      <div data-role="month"></div>
    `,w(y),S(),D()}function w(y){const h=t.querySelector("[data-role=habits]");if(h){if(!n.length){h.innerHTML='<div class="text-sm text-text-secondary">还没有习惯，点击下方添加</div>';return}h.innerHTML=n.map(l=>`
      <div class="flex items-center gap-1" data-habit="${l.id}">
        <button class="text-sm font-medium w-24 text-left truncate shrink-0 cursor-pointer" data-expand="${l.id}">${j(l.name)}</button>
        ${y.map(b=>`<button class="habit-cell ${l.records[b]?"done":""}" data-date="${b}" data-habit="${l.id}" data-toggle>${l.records[b]?"✓":""}</button>`).join("")}
        <button class="btn btn-ghost p-0.5 shrink-0" data-edit-habit="${l.id}">${A("edit",15)}</button>
      </div>`).join(""),h.querySelectorAll("[data-toggle]").forEach(l=>l.addEventListener("click",async()=>{const b=l.getAttribute("data-habit"),T=l.getAttribute("data-date"),a=n.find(d=>d.id===b);a&&(await It(a,T),n=await K(),w(y))})),h.querySelectorAll("[data-expand]").forEach(l=>l.addEventListener("click",()=>{o=o===l.getAttribute("data-expand")?null:l.getAttribute("data-expand"),S()})),h.querySelectorAll("[data-edit-habit]").forEach(l=>l.addEventListener("click",()=>k(n.find(b=>b.id===l.getAttribute("data-edit-habit")))))}}function S(){const y=t.querySelector("[data-role=month]");if(!y)return;if(!o){y.innerHTML="";return}const h=n.find(v=>v.id===o);if(!h){y.innerHTML="";return}const l=V(i),b=l.getFullYear(),T=l.getMonth(),a=new Date(b,T,1),d=N(new Date(a)),s=W(d);new Date(b,T+1,0).getDate(),y.innerHTML=`
      <div class="card">
        <div class="card-title">${j(h.name)} - ${b}年${T+1}月</div>
        <div class="flex gap-1 mb-2">
          <div style="width:6rem"></div>
          ${G.map(v=>`<div class="text-xs text-gray-400 text-center flex-1">${v.slice(1)}</div>`).join("")}
        </div>
        <div class="flex flex-col gap-1" data-role="month-grid"></div>
      </div>`;const r=y.querySelector("[data-role=month-grid]");let p=null;for(let v=0;v<42;v++){const u=O(s,v);if(v%7===0){p=document.createElement("div"),p.className="flex gap-1 items-center";const $=document.createElement("div");$.style.width="6rem",$.textContent=_(u).replace(/\/.*/,"")+"月",p.appendChild($),r.appendChild(p)}const f=document.createElement("button");f.className=`habit-cell flex-1 ${h.records[u]?"done":""} ${u.slice(5).slice(0,2)===String(T+1).padStart(2,"0")?"":"opacity-30"}`,f.textContent=h.records[u]?"✓":_(u).split("/")[1],f.addEventListener("click",async()=>{await It(h,u),n=await K(),S()}),p.appendChild(f)}}function D(y){t.querySelector("[data-add-habit]").addEventListener("click",E)}function E(){var b,T;const y=document.createElement("div");y.className="sheet-mask open";const h=document.createElement("div");h.className="sheet open",h.innerHTML=`
      <div class="font-semibold mb-3">添加习惯</div>
      <input class="input mb-3" placeholder="习惯名称，如：早起喝水" maxlength="30" data-name>
      <div class="mb-3">
        <div class="text-sm text-text-secondary mb-2">频率</div>
        <div class="flex gap-2">
          <select class="input flex-1" data-freq>
            <option value="daily">每天</option>
            <option value="weekly">每周固定天数</option>
            <option value="custom">自定义</option>
          </select>
          <input class="input w-20" type="number" min="1" max="7" value="7" data-target>
        </div>
      </div>
      <button class="btn btn-primary w-full" data-save>保存</button>`;const l=()=>{y.remove(),h.remove()};y.addEventListener("click",l),(T=(b=h.querySelector("[data-close]"))==null?void 0:b.addEventListener)==null||T.call(b,"click",l),h.querySelector("[data-save]").addEventListener("click",async()=>{const a=h.querySelector("[data-name]").value.trim();if(!a)return;const d=h.querySelector("[data-freq]").value,s=parseInt(h.querySelector("[data-target]").value)||7;await be(a,d,s),n=await K(),l(),g()}),h.querySelector("[data-name]").addEventListener("keydown",a=>{a.key==="Enter"&&h.querySelector("[data-save]").click()}),document.body.appendChild(y),document.body.appendChild(h),h.querySelector("[data-name]").focus()}function k(y){if(!y)return;const h=document.createElement("div");h.className="sheet-mask open";const l=document.createElement("div");l.className="sheet open",l.innerHTML=`
      <div class="font-semibold mb-3">编辑习惯</div>
      <input class="input mb-3" value="${j(y.name)}" maxlength="30" data-name>
      <div class="flex gap-2">
        <button class="btn btn-primary flex-1" data-save>保存</button>
        <button class="btn btn-ghost text-red-500" data-del>删除</button>
      </div>`;const b=()=>{h.remove(),l.remove()};h.addEventListener("click",b),l.querySelector("[data-save]").addEventListener("click",async()=>{await xe(y,{name:l.querySelector("[data-name]").value.trim()}),n=await K(),b(),g()}),l.querySelector("[data-del]").addEventListener("click",async()=>{await ge(y.id),n=await K(),b(),g()}),document.body.appendChild(h),document.body.appendChild(l)}return g(),()=>{}}const Ct={"/week":le,"/day":pe,"/month":fe,"/inbox":ye,"/archive":he,"/habits":we},Wt=["/week","/month","/day"],ke={"/week":"周计划","/month":"月视图","/day":"日视图"};let et=null,J=null;function Ee(){const t=location.hash.replace(/^#/,"")||"/",[e,n]=t.split("?");return{path:e||"/",query:new URLSearchParams(n||"")}}function Vt(t){location.hash!=="#"+t?location.hash="#"+t:nt()}async function nt(t=J){if(!t)return;if(J=t,et){try{await et()}catch{}et=null}J.innerHTML="";const{path:e,query:n}=Ee(),o=Ct[e]||Ct["/week"];document.querySelectorAll(".nav-item").forEach(c=>{c.classList.toggle("active",c.dataset.route===e)}),Wt.includes(e)&&J.appendChild(Se(e));const i=document.createElement("div");i.className="view",i.classList.add("page-transition-enter"),J.appendChild(i),et=o(i,{navigate:Vt,query:n,rerender:()=>nt(J)}),requestAnimationFrame(()=>{i.classList.add("page-transition-enter-active"),setTimeout(()=>{i.classList.remove("page-transition-enter","page-transition-enter-active")},220)})}function Se(t){const e=document.createElement("div");return e.className="view-tabs",e.innerHTML=Wt.map(n=>`
    <button class="view-tab ${n===t?"active":""}" data-tab="${n}">${ke[n]}</button>
  `).join(""),e.querySelectorAll(".view-tab").forEach(n=>n.addEventListener("click",()=>Vt(n.getAttribute("data-tab")))),e}function Le(t){window.addEventListener("hashchange",()=>nt(t)),location.hash||location.replace("#/week"),nt(t)}const $e=[{route:"/week",label:"周计划",icon:"week"},{route:"/day",label:"今日",icon:"day"},{route:"/inbox",label:"倾倒",icon:"inbox"},{route:"/archive",label:"归档",icon:"archive"},{route:"/habits",label:"习惯",icon:"habits"}];class De{constructor(){this.el=document.createElement("nav"),this.el.className="bottom-nav",this.el.innerHTML=$e.map(e=>`
      <a href="#${e.route}" class="nav-item" data-route="${e.route}">
        ${A(e.icon,22,1.8)}
        <span>${e.label}</span>
      </a>`).join("")}render(){return this.el}}const Ft=document.getElementById("app"),kt=document.createElement("div");kt.id="view";Ft.appendChild(kt);const Te=new De;Ft.appendChild(Te.render());Le(kt);"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("/domino-week/sw.js").catch(()=>{})});
