(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))r(d);new MutationObserver(d=>{for(const l of d)if(l.type==="childList")for(const x of l.addedNodes)x.tagName==="LINK"&&x.rel==="modulepreload"&&r(x)}).observe(document,{childList:!0,subtree:!0});function n(d){const l={};return d.integrity&&(l.integrity=d.integrity),d.referrerPolicy&&(l.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?l.credentials="include":d.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(d){if(d.ep)return;d.ep=!0;const l=n(d);fetch(d.href,l)}})();const Pt="modulepreload",Bt=function(t){return"/domino-week/"+t},xt={},gt=function(e,n,r){let d=Promise.resolve();if(n&&n.length>0){let x=function(L){return Promise.all(L.map(k=>Promise.resolve(k).then(w=>({status:"fulfilled",value:w}),w=>({status:"rejected",reason:w}))))};document.getElementsByTagName("link");const g=document.querySelector("meta[property=csp-nonce]"),E=(g==null?void 0:g.nonce)||(g==null?void 0:g.getAttribute("nonce"));d=x(n.map(L=>{if(L=Bt(L),L in xt)return;xt[L]=!0;const k=L.endsWith(".css"),w=k?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${L}"]${w}`))return;const y=document.createElement("link");if(y.rel=k?"stylesheet":Pt,k||(y.as="script"),y.crossOrigin="",y.href=L,E&&y.setAttribute("nonce",E),document.head.appendChild(y),k)return new Promise((h,p)=>{y.addEventListener("load",h),y.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${L}`)))})}))}function l(x){const g=new Event("vite:preloadError",{cancelable:!0});if(g.payload=x,window.dispatchEvent(g),!g.defaultPrevented)throw x}return d.then(x=>{for(const g of x||[])g.status==="rejected"&&l(g.reason);return e().catch(l)})},dt=(t,e)=>e.some(n=>t instanceof n);let wt,kt;function Rt(){return wt||(wt=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function _t(){return kt||(kt=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const ct=new WeakMap,ot=new WeakMap,nt=new WeakMap;function Wt(t){const e=new Promise((n,r)=>{const d=()=>{t.removeEventListener("success",l),t.removeEventListener("error",x)},l=()=>{n(z(t.result)),d()},x=()=>{r(t.error),d()};t.addEventListener("success",l),t.addEventListener("error",x)});return nt.set(e,t),e}function Vt(t){if(ct.has(t))return;const e=new Promise((n,r)=>{const d=()=>{t.removeEventListener("complete",l),t.removeEventListener("error",x),t.removeEventListener("abort",x)},l=()=>{n(),d()},x=()=>{r(t.error||new DOMException("AbortError","AbortError")),d()};t.addEventListener("complete",l),t.addEventListener("error",x),t.addEventListener("abort",x)});ct.set(t,e)}let lt={get(t,e,n){if(t instanceof IDBTransaction){if(e==="done")return ct.get(t);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return z(t[e])},set(t,e,n){return t[e]=n,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function qt(t){lt=t(lt)}function Ft(t){return _t().includes(t)?function(...e){return t.apply(ut(this),e),z(this.request)}:function(...e){return z(t.apply(ut(this),e))}}function zt(t){return typeof t=="function"?Ft(t):(t instanceof IDBTransaction&&Vt(t),dt(t,Rt())?new Proxy(t,lt):t)}function z(t){if(t instanceof IDBRequest)return Wt(t);if(ot.has(t))return ot.get(t);const e=zt(t);return e!==t&&(ot.set(t,e),nt.set(e,t)),e}const ut=t=>nt.get(t);function Ut(t,e,{blocked:n,upgrade:r,blocking:d,terminated:l}={}){const x=indexedDB.open(t,e),g=z(x);return r&&x.addEventListener("upgradeneeded",E=>{r(z(x.result),E.oldVersion,E.newVersion,z(x.transaction),E)}),n&&x.addEventListener("blocked",E=>n(E.oldVersion,E.newVersion,E)),g.then(E=>{l&&E.addEventListener("close",()=>l()),d&&E.addEventListener("versionchange",L=>d(L.oldVersion,L.newVersion,L))}).catch(()=>{}),g}const Kt=["get","getKey","getAll","getAllKeys","count"],Jt=["put","add","delete","clear"],rt=new Map;function Et(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(rt.get(e))return rt.get(e);const n=e.replace(/FromIndex$/,""),r=e!==n,d=Jt.includes(n);if(!(n in(r?IDBIndex:IDBObjectStore).prototype)||!(d||Kt.includes(n)))return;const l=async function(x,...g){const E=this.transaction(x,d?"readwrite":"readonly");let L=E.store;return r&&(L=L.index(g.shift())),(await Promise.all([L[n](...g),d&&E.done]))[0]};return rt.set(e,l),l}qt(t=>({...t,get:(e,n,r)=>Et(e,n)||t.get(e,n,r),has:(e,n)=>!!Et(e,n)||t.has(e,n)}));const Yt=["continue","continuePrimaryKey","advance"],St={},mt=new WeakMap,It=new WeakMap,Gt={get(t,e){if(!Yt.includes(e))return t[e];let n=St[e];return n||(n=St[e]=function(...r){mt.set(this,It.get(this)[e](...r))}),n}};async function*Qt(...t){let e=this;if(e instanceof IDBCursor||(e=await e.openCursor(...t)),!e)return;e=e;const n=new Proxy(e,Gt);for(It.set(n,e),nt.set(n,ut(e));e;)yield n,e=await(mt.get(n)||e.continue()),mt.delete(n)}function Lt(t,e){return e===Symbol.asyncIterator&&dt(t,[IDBIndex,IDBObjectStore,IDBCursor])||e==="iterate"&&dt(t,[IDBIndex,IDBObjectStore])}qt(t=>({...t,get(e,n,r){return Lt(e,n)?Qt:t.get(e,n,r)},has(e,n){return Lt(e,n)||t.has(e,n)}}));const Xt="DominoWeekDB",Zt=1;let it=null;function Ct(){return it||(it=Ut(Xt,Zt,{upgrade(t){if(t.objectStoreNames.contains("weeks")||t.createObjectStore("weeks",{keyPath:"weekId"}).createIndex("by-weekId","weekId"),t.objectStoreNames.contains("days")||t.createObjectStore("days",{keyPath:"date"}).createIndex("by-date","date"),!t.objectStoreNames.contains("inbox")){const e=t.createObjectStore("inbox",{keyPath:"id"});e.createIndex("by-completed","completed"),e.createIndex("by-createdAt","createdAt")}t.objectStoreNames.contains("habits")||t.createObjectStore("habits",{keyPath:"id"}).createIndex("by-name","name"),t.objectStoreNames.contains("archive")||t.createObjectStore("archive",{keyPath:"weekId"}).createIndex("by-weekId","weekId")}})),it}const at=(t,e="readonly")=>Ct().then(n=>n.transaction(t,e).objectStore(t));async function G(t){return(await at(t)).getAll()}async function st(t,e){return(await at(t)).get(e)}async function q(t,e){return(await at(t,"readwrite")).put(e)}async function ht(t,e){await(await at(t,"readwrite")).delete(e)}const $t=Object.freeze(Object.defineProperty({__proto__:null,get:st,getAll:G,getDB:Ct,put:q,remove:ht},Symbol.toStringTag,{value:"Module"}));function O(t=""){return t+Date.now().toString(36)+Math.random().toString(36).slice(2,8)}function W(t=new Date){const e=t.getFullYear(),n=String(t.getMonth()+1).padStart(2,"0"),r=String(t.getDate()).padStart(2,"0");return`${e}-${n}-${r}`}function R(t){return new Date(t+"T00:00:00")}function H(t,e){const n=R(t);return n.setDate(n.getDate()+e),W(n)}function Y(t){const e=R(t),n=(e.getDay()+6)%7,r=new Date(e);r.setDate(e.getDate()-n+3);const d=new Date(r.getFullYear(),0,1);d.getDay()!==4&&d.setDate(d.getDate()+(4-d.getDay()+7)%7);const l=1+Math.round((r-d)/(168*3600*1e3));return{year:r.getFullYear(),week:l}}function pt(t){const{year:e,week:n}=Y(t);return`${e}-W${String(n).padStart(2,"0")}`}function B(t){const e=R(t),n=(e.getDay()+6)%7;return e.setDate(e.getDate()-n),W(e)}const K=["周一","周二","周三","周四","周五","周六","周日"];function vt(t){return K[(R(t).getDay()+6)%7]}function P(t){const e=R(t);return`${e.getMonth()+1}/${e.getDate()}`}function C(t){return String(t??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}async function ft(t){return q("weeks",t)}async function yt(t){const e=pt(t);let n=await st("weeks",e);return n||(n={weekId:e,startDate:B(t),dominoes:[],dailyTasks:{},updatedAt:new Date().toISOString()},await q("weeks",n)),n}async function te(t){return st("days",t)}async function N(t){let e=await st("days",t);return e||(e={date:t,dominoTasks:[],otherTasks:[],archived:[]},await q("days",e)),e}async function _(t){return q("days",t)}async function ee(t,e,n,r={}){const d=t.otherTasks,l={id:O("o"),text:n.trim(),completed:!1,completedAt:null,priority:r.priority||null,period:r.period||null};return d.push(l),await q("days",t),{day:t,task:l}}async function ne(t,e,n=null){const r=t.dominoTasks.find(d=>d.id===e);return r?(r.completed=!r.completed,r.completedAt=r.completed?n||new Date().toISOString():null,t.archived=(t.archived||[]).filter(d=>d.id!==e),r.completed&&t.archived.push({...r}),q("days",t)):t}async function ae(t,e,n=null){const r=t.otherTasks.find(d=>d.id===e);return r?(r.completed=!r.completed,r.completedAt=r.completed?n||new Date().toISOString():null,t.archived=(t.archived||[]).filter(d=>d.id!==e),r.completed&&t.archived.push({...r}),q("days",t)):t}async function se(t,e,n,r){const l=(e==="domino"?t.dominoTasks:t.otherTasks).find(x=>x.id===n);return l&&Object.assign(l,r),q("days",t)}async function oe(t,e,n){const r=e==="domino"?t.dominoTasks:t.otherTasks,d=r.findIndex(l=>l.id===n);return d>=0&&r.splice(d,1),t.archived=(t.archived||[]).filter(l=>l.id!==n),q("days",t)}const Dt={week:"M8 2v4M16 2v4M3 8h18M5 4h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2zM9 15l2 2 4-4",day:"M8 2v4M16 2v4M3 8h18M5 4h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2z",inbox:"M22 12h-6l-2 3h-4l-2-3H2M5.45 5.11L2 12v6a2 2 0 002 2h16a2 2 0 002-2v-6l-3.45-6.89A2 2 0 0016.76 4H7.24a2 2 0 00-1.79 1.11z",archive:"M21 8v13H3V8M1 3h22v5H1zM10 12h4",habits:"M12 21a9 9 0 009-9c0-2-1-3-1-3s-1 1-2 1-2-2-2-2-2 1-3 1v-3c-4 1-8 4-8 9a9 9 0 009 9zM10 21a5 5 0 005-5",plus:"M12 5v14M5 12h14",check:"M20 6L9 17l-5-5",chevL:"M15 18l-6-6 6-6",chevR:"M9 18l6-6-6-6",trash:"M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6",edit:"M17 3a2.828 2.828 0 114 4L7.5 20.5 2 22l1.5-5.5L17 3z",download:"M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3",upload:"M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12",refresh:"M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15",flame:"M12 21a6 6 0 006-6c0-3-2-5-5.5-7C12 6.5 12 5 11 4c0 .5-1 2-1 2s-3 4-3 9a6 6 0 006 6z",alert:"M12 22a10 10 0 100-20 10 10 0 000 20zM12 8v4M12 16h.01"};function M(t,e=24,n=2){const r=Dt[t]||Dt.day;return`<svg xmlns="http://www.w3.org/2000/svg" width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round"><path d="${r}"/></svg>`}function re(t,e){let n=W(new Date),r=null,d=null;async function l(){r=await yt(n),t.innerHTML=`
      <div class="topbar">
        <button class="btn btn-ghost" data-act="prev">${M("chevL",18)}</button>
        <div class="text-center">
          <div class="font-semibold" data-role="title"></div>
          <div class="text-sm text-text-secondary" data-role="subtitle"></div>
        </div>
        <button class="btn btn-ghost" data-act="next">${M("chevR",18)}</button>
      </div>
      <div class="card">
        <div class="card-title">本周骨牌（最多 5 件）</div>
        <div class="flex flex-col gap-2 mb-2" data-role="dominoes"></div>
        <div class="text-xs text-text-secondary">拖拽骨牌到下方日期格；或点骨牌右侧日历图标选择投放日期</div>
      </div>
      <div data-role="weekgrid"></div>
      <div class="action-row" style="margin-top:8px">
        <button class="btn btn-ghost" data-act="export">${M("download",18)} 导出数据</button>
        <button class="btn btn-ghost" data-act="import">${M("upload",18)} 导入数据</button>
      </div>
    `,x(),g(),await k(),y(),p()}function x(){const{year:s,week:c}=Y(n),a=t.querySelector("[data-role=title]"),i=t.querySelector("[data-role=subtitle]");a&&(a.textContent=`${s} 年 ${c} 周`),i&&(i.textContent=`${P(B(n))} - ${P(H(B(n),6))}`)}function g(){const s=t.querySelector("[data-role=dominoes]");if(s){s.querySelectorAll("input[data-slot]").forEach(c=>{const a=Number(c.getAttribute("data-slot")),i=c.value.trim();i&&!r.dominoes[a]&&(r.dominoes[a]={id:O("d"),text:i,createdAt:new Date().toISOString()})}),s.innerHTML="";for(let c=0;c<5;c++){const a=r.dominoes[c]||null;if(a){const i=document.createElement("div");i.className="flex items-center gap-2";const m=document.createElement("div");m.className="domino-chip",m.draggable=!0,m.setAttribute("data-domino",a.id),m.style.userSelect="none",m.innerHTML=`<span class="overflow-hidden whitespace-nowrap text-ellipsis" style="max-width:200px">${C(a.text)}</span>`,m.addEventListener("dragstart",b=>{b.dataTransfer.setData("text/plain",JSON.stringify({dominoId:a.id,text:a.text})),b.dataTransfer.effectAllowed="move",m.classList.add("dragging")}),m.addEventListener("dragend",()=>m.classList.remove("dragging")),E(m,()=>L(a)),m.addEventListener("click",b=>{b.stopPropagation(),L(a)});const f=document.createElement("button");f.className="btn btn-ghost p-1",f.title="安排到某天",f.style.color="var(--color-accent)",f.innerHTML=M("day",16),f.addEventListener("click",b=>{b.stopPropagation(),L(a)});const u=document.createElement("button");u.className="btn btn-ghost p-1",u.title="删除骨牌",u.innerHTML=M("trash",16),u.addEventListener("click",async b=>{b.stopPropagation(),r.dominoes=r.dominoes.filter(o=>o.id!==a.id),await ft(r),g(),k()}),i.appendChild(m),i.appendChild(f),i.appendChild(u),s.appendChild(i)}else{const i=document.createElement("input");i.className="input",i.maxLength=50,i.setAttribute("data-slot",String(c)),i.placeholder=c===4?"（可选）":`输入第 ${c+1} 件，回车或点空白即生成`;const m=async()=>{const f=i.value.trim();f&&(r.dominoes[c]?r.dominoes[c].text=f:r.dominoes[c]={id:O("d"),text:f,createdAt:new Date().toISOString()},await ft(r),g(),k())};i.addEventListener("keydown",f=>{f.key==="Enter"&&(f.preventDefault(),m())}),i.addEventListener("blur",m),s.appendChild(i)}}}}function E(s,c){let a=null;const i=()=>{a=setTimeout(c,550)},m=()=>{clearTimeout(a),a=null};s.addEventListener("touchstart",i,{passive:!0}),s.addEventListener("touchend",m),s.addEventListener("touchmove",m,{passive:!0}),s.addEventListener("mousedown",i),s.addEventListener("mouseup",m),s.addEventListener("mouseleave",m)}function L(s){d=s;const c=B(n),a=document.createElement("div"),i=document.createElement("div");i.className="sheet open",a.className="sheet-mask open";const m=[];for(let u=0;u<7;u++)m.push(H(c,u));i.innerHTML=`
      <div class="font-semibold mb-3">「${C(s.text)}」安排到哪天？</div>
      <div class="flex flex-col gap-2">
        ${m.map(u=>`
          <button class="btn btn-ghost w-full justify-between" data-date="${u}" style="display:flex;width:100%">
            <span>${K[(R(u).getDay()+6)%7]} ${P(u)}</span>
            <span class="text-xs text-text-secondary">安排</span>
          </button>`).join("")}
      </div>
      <button class="btn btn-ghost w-full mt-3" data-close>取消</button>
    `;const f=()=>{d=null,a.remove(),i.remove()};a.addEventListener("click",f),i.querySelector("[data-close]").addEventListener("click",f),i.querySelectorAll("[data-date]").forEach(u=>u.addEventListener("click",async()=>{const b=u.getAttribute("data-date"),o=await N(b);o.dominoTasks.push({id:O("t"),text:s.text,completed:!1,completedAt:null,dominoId:s.id}),await _(o),f(),await k()})),document.body.appendChild(a),document.body.appendChild(i)}async function k(){const s=t.querySelector("[data-role=weekgrid]");if(!s)return;s.innerHTML="";const c=B(n);for(let a=0;a<7;a++){const i=H(c,a),m=await te(i),f=m&&m.dominoTasks.filter(b=>!b.completed)||[],u=document.createElement("div");u.className="card p-3 mb-2 flex items-center justify-between",u.setAttribute("data-date",i),u.innerHTML=`
        <div style="min-width:0">
          <div class="text-sm font-semibold">${K[a]} ${P(i)}</div>
          <div class="text-xs text-text-secondary mt-1 truncate">${f.length?f.map(b=>C(b.text)).join(" · "):"暂无任务"}</div>
        </div>
        <button class="btn btn-ghost p-1.5 shrink-0" data-add="${i}">${M("plus",18)}</button>
      `,u.querySelector("[data-add]").addEventListener("click",b=>{b.stopPropagation(),w(i)}),u.addEventListener("dblclick",()=>w(i)),u.addEventListener("click",async b=>{if(!b.target.closest("button"))if(d){const o=await N(i);o.dominoTasks.push({id:O("t"),text:d.text,completed:!1,completedAt:null,dominoId:d.id}),await _(o),d=null,await k()}else w(i)}),u.addEventListener("dragover",b=>{b.preventDefault(),b.dataTransfer.dropEffect="move",u.classList.add("drop-target")}),u.addEventListener("dragleave",()=>u.classList.remove("drop-target")),u.addEventListener("drop",async b=>{b.preventDefault(),u.classList.remove("drop-target");try{if(!b.dataTransfer.types||!b.dataTransfer.types.includes("text/plain"))return;const o=JSON.parse(b.dataTransfer.getData("text/plain"));if(!o.text)return;const v=await N(i);v.dominoTasks.push({id:O("t"),text:o.text,completed:!1,completedAt:null,dominoId:o.dominoId||null}),await _(v),await k()}catch{}}),s.appendChild(u)}}async function w(s){const a=(await N(s)).dominoTasks.filter(u=>!u.completed),i=document.createElement("div"),m=document.createElement("div");i.className="sheet open",m.className="sheet-mask open";const f=()=>{i.innerHTML=`
        <div class="flex items-center justify-between mb-3">
          <div class="font-semibold">${K[(R(s).getDay()+6)%7]} ${P(s)} 任务</div>
          <button class="btn btn-ghost p-1" data-close>完成</button>
        </div>
        <div class="flex flex-col gap-2 mb-3" data-role="tasks">
          ${a.length?a.map((u,b)=>`
            <div class="flex items-center gap-2 task-item">
              <input class="input flex-1" data-task-id="${u.id}" value="${C(u.text)}" maxlength="50">
              <button class="btn btn-ghost p-1" data-task-del="${u.id}">${M("trash",16)}</button>
            </div>`).join(""):'<div class="text-sm text-text-secondary">点击下方添加当天任务</div>'}
        </div>
        <div class="flex gap-2">
          <input class="input flex-1" placeholder="当天任务，不限数量" maxlength="50" data-new>
          <button class="btn btn-primary" data-add>添加</button>
        </div>
      `,i.querySelector("[data-close]").addEventListener("click",()=>{m.remove(),i.remove()}),i.querySelector("[data-add]").addEventListener("click",async()=>{const b=i.querySelector("[data-new]").value.trim();if(!b)return;const o=await N(s);o.dominoTasks.push({id:O("t"),text:b,completed:!1,completedAt:null,dominoId:null}),await _(o),a.push(o.dominoTasks[o.dominoTasks.length-1]),f(),k()}),i.querySelectorAll("[data-task-del]").forEach(u=>u.addEventListener("click",async()=>{const b=u.getAttribute("data-task-del"),o=await N(s);o.dominoTasks=o.dominoTasks.filter(v=>v.id!==b),await _(o),a.splice(0,a.length,...o.dominoTasks.filter(v=>!v.completed)),f(),k()})),i.querySelectorAll("[data-task-id]").forEach(u=>u.addEventListener("change",async()=>{const b=u.getAttribute("data-task-id"),o=await N(s),v=o.dominoTasks.find(S=>S.id===b);v&&(v.text=u.value.trim(),await _(o))}))};f(),m.addEventListener("click",()=>{m.remove(),i.remove()}),document.body.appendChild(m),document.body.appendChild(i)}function y(){t.querySelector("[data-act=prev]").addEventListener("click",()=>{n=H(n,-7),h()}),t.querySelector("[data-act=next]").addEventListener("click",()=>{n=H(n,7),h()}),t.querySelector("[data-act=export]").addEventListener("click",$),t.querySelector("[data-act=import]").addEventListener("click",T)}async function h(){r=await yt(n),x(),g(),await k()}function p(){if(localStorage.getItem("dw_onboarding")==="1")return;const s=document.createElement("div"),c=document.createElement("div");c.className="sheet open",s.className="sheet-mask open";const a=[{t:"欢迎使用骨牌周历",d:"每周只定 3 件事，每天只做 1 件事。"},{t:"第 1 步：定骨牌",d:"在本周骨牌里输入最多 3 件本周最重要的事。"},{t:"第 2 步：安排到某天",d:"拖拽骨牌到日期格，或点骨牌右侧日历图标选择日期。"},{t:"第 3 步：开始",d:"完成啦！去「今日」开始专注吧。"}];let i=0;const m=()=>{c.innerHTML=`
        <div class="flex items-center justify-between mb-3"><div class="font-semibold">首次使用引导</div><button class="btn btn-ghost p-1" data-close>跳过</button></div>
        <div class="text-lg font-semibold mb-2">${a[i].t}</div>
        <div class="text-sm text-text-secondary mb-4">${a[i].d}</div>
        <div class="flex justify-between items-center">
          <span class="text-xs text-text-secondary">${i+1} / ${a.length}</span>
          <button class="btn btn-primary" data-next>${i===a.length-1?"完成":"下一步"}</button>
        </div>`,c.querySelector("[data-close]").addEventListener("click",f),c.querySelector("[data-next]").addEventListener("click",()=>{if(i===a.length-1){localStorage.setItem("dw_onboarding","1"),f();return}i++,m()})},f=()=>{localStorage.setItem("dw_onboarding","1"),s.remove(),c.remove()};m(),s.addEventListener("click",f),document.body.appendChild(s),document.body.appendChild(c)}async function $(){const{getAll:s}=await gt(async()=>{const{getAll:a}=await Promise.resolve().then(()=>$t);return{getAll:a}},void 0),c={};for(const a of["weeks","days","inbox","habits","archive"])c[a]=await s(a);ie("domino-week-backup.json",c)}async function T(){const s=document.createElement("input");s.type="file",s.accept="application/json",s.addEventListener("change",async()=>{const c=s.files[0];if(!c)return;const a=JSON.parse(await c.text()),{getDB:i}=await gt(async()=>{const{getDB:f}=await Promise.resolve().then(()=>$t);return{getDB:f}},void 0),m=await i();for(const f of Object.keys(a)){if(!m.objectStoreNames.contains(f))continue;const u=m.transaction(f,"readwrite");for(const b of a[f])await u.objectStore(f).put(b);await u.done}await h(),alert("导入完成")}),s.click()}return l(),()=>{}}function ie(t,e){const n=new Blob([JSON.stringify(e,null,2)],{type:"application/json"}),r=URL.createObjectURL(n),d=document.createElement("a");d.href=r,d.download=t,d.click(),URL.revokeObjectURL(r)}async function F(){const t=await G("inbox");return{items:t.filter(e=>!e.completed).sort((e,n)=>(e.createdAt||"").localeCompare(n.createdAt||"")),processed:t.filter(e=>e.completed).sort((e,n)=>(n.completedAt||"").localeCompare(e.completedAt||""))}}async function jt(t){const e={id:O("i"),text:t.trim(),completed:!1,createdAt:new Date().toISOString()};return await q("inbox",e),e}async function de(t){const n=(await G("inbox")).find(r=>r.id===t);return n&&(n.completed=!0,n.completedAt=new Date().toISOString(),await q("inbox",n)),n}async function X(t){await ht("inbox",t)}const Z=[{key:"am",label:"上午",end:12},{key:"pm",label:"下午",end:18},{key:"night",label:"晚上",end:24}];function ce(t,e){const n=W(new Date);let d=e.query.get("date")||n,l=null;async function x(){l=await N(d),l=await Tt(l),t.innerHTML=`
      <div class="topbar">
        <button class="btn btn-ghost" data-act="prev">${M("chevL",18)}<span class="ml-1">${d===n?"":"昨天"}</span></button>
        <div class="text-center font-semibold" data-role="date"></div>
        <button class="btn btn-ghost" data-act="next"><span class="mr-1">明天</span>${M("chevR",18)}</button>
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
      <div class="flex justify-center mt-4">
        <button class="btn btn-primary" data-quick>+ 快速倾倒</button>
      </div>
    `,g(),p(),a(),f(),i()}function g(){const o=t.querySelector("[data-role=date]");o&&(o.textContent=`${d===n?"今天 ":""}${P(d)} ${vt(d)}`)}function E(o){return o==="am"?0:o==="pm"?1:o==="night"?2:3}function L(o){var v;return((v=Z.find(S=>S.key===o))==null?void 0:v.label)||""}function k(o){if(!o.period||o.completed)return!1;const v=new Date().getHours(),S=Z.find(D=>D.key===o.period);return v>=(S?S.end:24)}function w(o){return o==="must"?0:o==="try"?1:2}function y(o){return[...o].sort((v,S)=>{const D=k(v)?0:1,I=k(S)?0:1;if(D!==I)return D-I;const A=E(v.period),j=E(S.period);return A!==j?A-j:w(v.priority)-w(S.priority)})}function h(){const o=[...l.dominoTasks.filter(v=>!v.completed),...l.otherTasks.filter(v=>!v.completed)];return y(o)}function p(){const o=t.querySelector("[data-role=tasks]");if(!o)return;const v=h();if(!v.length){o.innerHTML='<div class="text-sm text-text-secondary">今天还没有任务，点下方添加吧</div>';return}o.innerHTML=v.map(S=>s(S)).join(""),c(o)}function $(o){return o.period?`<span class="period-tag ${o.period==="am"?"am":o.period==="pm"?"pm":"night"}">${L(o.period)}</span>`:""}function T(o){if(!o.priority)return"";const v=o.priority==="must"?"var(--color-warning)":"var(--color-blue)";return`<span class="period-tag" style="color:${v};border-color:${v}">${o.priority==="must"?"必须":"尽量"}</span>`}function s(o){const v=k(o);return`
      <div class="flex items-center gap-3 task-item p-2 rounded ${o.priority==="must"?"task-priority-must":o.priority==="try"?"task-priority-try":""} ${v?"task-overdue":""}" data-task-row data-id="${o.id}">
        <button class="shrink-0 cursor-pointer" data-toggle="${o.id}" style="width:22px;height:22px;border:1px solid var(--color-border);border-radius:50%"></button>
        <div class="flex-1 min-w-0">
          <div class="text-sm">${C(o.text)}</div>
          <div class="flex gap-1 mt-1">${$(o)}${T(o)}${v?'<span class="period-tag" style="color:var(--color-warning);border-color:var(--color-warning)">超时</span>':""}</div>
        </div>
        <button class="btn btn-ghost p-1 shrink-0" data-edit="${o.id}">${M("edit",16)}</button>
      </div>`}function c(o){o.querySelectorAll("[data-toggle]").forEach(v=>v.addEventListener("click",async()=>{const S=v.getAttribute("data-toggle");l.dominoTasks.some(A=>A.id===S)?l=await ne(l,S,new Date().toISOString()):l=await ae(l,S,new Date().toISOString());const I=o.querySelector(`[data-id="${S}"]`);I?(I.classList.add("completed-now"),setTimeout(()=>{p(),a()},300)):(p(),a())})),o.querySelectorAll("[data-edit]").forEach(v=>v.addEventListener("click",()=>{const S=v.getAttribute("data-edit"),D=l.dominoTasks.some(I=>I.id===S);m(D?"domino":"other",S)}))}function a(){const o=t.querySelector("[data-role=done]");if(!o)return;const v=(l.archived||[]).sort((S,D)=>(D.completedAt||"").localeCompare(S.completedAt||""));o.innerHTML=v.length?v.map(S=>`
      <div class="flex items-center gap-2 task-done task-item">
        <span style="color:var(--color-success)">${M("check",18)}</span>
        <span class="flex-1 text-sm">${C(S.text)}</span>
        <span class="text-xs">${L(S.period)}</span>
        <span class="text-xs">完成于 ${S.completedAt?le(S.completedAt):""}</span>
      </div>`).join(""):'<div class="text-sm text-text-secondary">还没有完成的任务</div>'}function i(){const o=t.querySelector("[data-role=add]");if(!o)return;o.innerHTML=`
      <div class="border-t border-border pt-2">
        <div class="flex gap-2 mb-2">
          <input class="input flex-1" placeholder="添加任务（如：数学高数第3章）" maxlength="50" data-new-text>
        </div>
        <div class="flex gap-2 items-center mb-2">
          <span class="text-xs text-text-secondary">时段</span>
          <select class="input flex-1" data-new-period>
            <option value="">不限</option>
            ${Z.map(j=>`<option value="${j.key}">${j.label}</option>`).join("")}
          </select>
          <span class="text-xs text-text-secondary">轻重</span>
          <select class="input flex-1" data-new-priority>
            <option value="">不限</option>
            <option value="must">必须完成</option>
            <option value="try">尽量完成</option>
          </select>
          <button class="btn btn-primary" data-add>添加</button>
        </div>
      </div>`;const v=o.querySelector("[data-new-text]"),S=o.querySelector("[data-new-period]"),D=o.querySelector("[data-new-priority]"),I=o.querySelector("[data-add]"),A=async()=>{const j=v.value.trim();if(!j)return;l=(await ee(l,"other",j,{priority:D.value||null,period:S.value||null})).day,v.value="",p(),a()};I.addEventListener("click",A),v.addEventListener("keydown",j=>{j.key==="Enter"&&A()})}function m(o,v){const D=(o==="domino"?l.dominoTasks:l.otherTasks).find(V=>V.id===v);if(!D)return;const I=document.createElement("div");I.className="sheet-mask open";const A=document.createElement("div");A.className="sheet open";const j=()=>{A.innerHTML=`
        <div class="font-semibold mb-3">编辑任务</div>
        <input class="input mb-2" data-text value="${C(D.text)}" maxlength="50">
        <div class="flex gap-2 mb-2">
          <select class="input flex-1" data-period>
            <option value="">时段：不限</option>
            ${Z.map(V=>`<option value="${V.key}" ${D.period===V.key?"selected":""}>${V.label}</option>`).join("")}
          </select>
          <select class="input flex-1" data-priority>
            <option value="">轻重：不限</option>
            <option value="must" ${D.priority==="must"?"selected":""}>必须完成</option>
            <option value="try" ${D.priority==="try"?"selected":""}>尽量完成</option>
          </select>
        </div>
        <div class="flex gap-2">
          <button class="btn btn-primary flex-1" data-save>保存</button>
          <button class="btn btn-ghost flex-1" data-del>删除</button>
        </div>`,A.querySelector("[data-save]").addEventListener("click",async()=>{const V=A.querySelector("[data-text]").value.trim(),Ot=A.querySelector("[data-period]").value||null,Nt=A.querySelector("[data-priority]").value||null;l=await se(l,o,v,{text:V,period:Ot,priority:Nt}),Q(),p(),a()}),A.querySelector("[data-del]").addEventListener("click",async()=>{l=await oe(l,o,v),Q(),p(),a()})},Q=()=>{I.remove(),A.remove()};j(),I.addEventListener("click",Q),document.body.appendChild(I),document.body.appendChild(A)}function f(){t.querySelector("[data-act=prev]").addEventListener("click",()=>{d=H(d,-1),b()}),t.querySelector("[data-act=next]").addEventListener("click",()=>{d=H(d,1),b()}),t.querySelector("[data-quick]").addEventListener("click",u)}function u(){const o=document.createElement("div");o.className="sheet-mask open";const v=document.createElement("div");v.className="sheet open",v.innerHTML=`
      <div class="font-semibold mb-3">快速倾倒</div>
      <div class="flex gap-2">
        <input class="input flex-1" placeholder="输入一件小事，投入倾倒箱" maxlength="100" data-text>
        <button class="btn btn-primary" data-save>倾倒</button>
      </div>`;const S=()=>{o.remove(),v.remove()};o.addEventListener("click",S),v.querySelector("[data-save]").addEventListener("click",async()=>{const D=v.querySelector("[data-text]").value.trim();D&&(await jt(D),S())}),v.querySelector("[data-text]").addEventListener("keydown",D=>{D.key==="Enter"&&v.querySelector("[data-save]").click()}),document.body.appendChild(o),document.body.appendChild(v),v.querySelector("[data-text]").focus()}async function b(){l=await N(d),l=await Tt(l),g(),p(),a()}return x(),()=>{}}async function Tt(t){let e=!1;for(const n of t.dominoTasks.filter(r=>r.completed))t.archived.some(r=>r.id===n.id)||(t.archived=t.archived||[],t.archived.push({...n}),e=!0);for(const n of t.otherTasks.filter(r=>r.completed))t.archived.some(r=>r.id===n.id)||(t.archived=t.archived||[],t.archived.push({...n}),e=!0);return e&&await _(t),t}function le(t){const e=new Date(t);return isNaN(e)?t:`${String(e.getHours()).padStart(2,"0")}:${String(e.getMinutes()).padStart(2,"0")}`}async function ue(t,e){let n={items:[],processed:[]};const r=new Date().getDay()===0,d=W(new Date);async function l(){n=await F(),t.innerHTML=`
      <div class="mb-4">
        <h1 class="text-xl font-bold">倾倒箱</h1>
        <p class="text-sm text-text-secondary">本周琐事，周日统一处理</p>
      </div>
      <div class="card"><div class="card-title">待处理</div><div class="flex flex-col gap-2" data-role="items"></div>
        <div class="flex gap-2 mt-2"><input class="input flex-1" placeholder="随手记一件小事" maxlength="100" data-new><button class="btn btn-primary" data-add>+ 添加</button></div>
      </div>
      ${r?'<button class="btn btn-primary w-full mb-3" data-sunday>周日处理</button>':""}
      <div class="card"><div class="card-title">已处理</div><div class="flex flex-col gap-2" data-role="done"></div></div>
    `,x(),g(),E()}function x(){const k=t.querySelector("[data-role=items]");k&&(k.innerHTML=n.items.length?n.items.map(w=>`
      <div class="flex items-center gap-3 task-item" data-id="${w.id}">
        <button class="shrink-0 cursor-pointer" data-complete="${w.id}" style="width:24px;height:24px;border:1px solid var(--color-border);border-radius:50%"></button>
        <span class="flex-1 text-sm">${C(w.text)}</span>
        <button class="btn btn-ghost p-1 shrink-0" data-del="${w.id}">${M("trash",16)}</button>
      </div>`).join(""):'<div class="text-sm text-text-secondary">倾倒箱空空的，很干净</div>',k.querySelectorAll("[data-complete]").forEach(w=>w.addEventListener("click",async()=>{await de(w.getAttribute("data-complete")),n=await F(),x(),g()})),k.querySelectorAll("[data-del]").forEach(w=>w.addEventListener("click",async()=>{await X(w.getAttribute("data-del")),n=await F(),x(),g()})))}function g(){const k=t.querySelector("[data-role=done]");k&&(k.innerHTML=n.processed.length?n.processed.map(w=>`
      <div class="flex items-center gap-2 text-text-secondary">
        <span class="text-success">${M("check",18)}</span>
        <span class="flex-1 text-sm line-through">${C(w.text)}</span>
      </div>`).join(""):'<div class="text-sm text-text-secondary">还没有处理过的零碎</div>')}function E(){const k=t.querySelector("[data-new]"),w=t.querySelector("[data-add]");w&&k&&(w.addEventListener("click",async()=>{const h=k.value.trim();h&&(await jt(h),k.value="",n=await F(),x())}),k.addEventListener("keydown",h=>{h.key==="Enter"&&w.click()}));const y=t.querySelector("[data-sunday]");y&&y.addEventListener("click",L)}function L(){const k=document.createElement("div");k.className="sheet-mask open";const w=document.createElement("div");w.className="sheet open";const y=()=>{w.innerHTML=`
        <div class="font-semibold mb-3">周日处理</div>
        <div class="text-xs text-text-secondary mb-3">把待处理事项安排到下周</div>
        <div class="flex flex-col gap-3" data-role="list">
          ${n.items.length?n.items.map(p=>`
            <div class="border border-border rounded p-3">
              <div class="text-sm mb-2">${C(p.text)}</div>
              <div class="flex gap-2 flex-wrap">
                <button class="btn btn-ghost text-xs" data-to-week="${p.id}">转为下周骨牌</button>
                <button class="btn btn-ghost text-xs" data-to-day="${p.id}">转为今日任务</button>
                <button class="btn btn-ghost text-xs text-red-500" data-del="${p.id}">删除</button>
              </div>
            </div>`).join(""):'<div class="text-sm text-text-secondary">没有待处理事项</div>'}
        </div>
        <button class="btn btn-ghost w-full mt-3" data-close>关闭</button>`;const h=()=>{k.remove(),w.remove()};k.addEventListener("click",h),w.querySelector("[data-close]").addEventListener("click",h),w.querySelectorAll("[data-to-week]").forEach(p=>p.addEventListener("click",async()=>{const $=p.getAttribute("data-to-week"),T=n.items.find(c=>c.id===$);if(!T)return;const s=await yt(d);if(s.dominoes.length>=5){alert("本周骨牌已满（5 个）");return}s.dominoes.push({id:O("d"),text:T.text,createdAt:new Date().toISOString()}),await ft(s),await X($),n=await F(),y(),e.rerender(),x(),g()})),w.querySelectorAll("[data-to-day]").forEach(p=>p.addEventListener("click",async()=>{const $=p.getAttribute("data-to-day"),T=n.items.find(c=>c.id===$);if(!T)return;const s=await N(d);s.dominoTasks.push({id:O("t"),text:T.text,completed:!1,completedAt:null,dominoId:null}),await _(s),await X($),n=await F(),y(),e.rerender(),x(),g()})),w.querySelectorAll("[data-del]").forEach(p=>p.addEventListener("click",async()=>{await X(p.getAttribute("data-del")),n=await F(),y(),x(),g()}))};y(),document.body.appendChild(k),document.body.appendChild(w)}return await l(),()=>{}}async function me(t,e){const n=await G("days"),r=new Map;for(const s of n){const c=pt(s.date);r.has(c)||r.set(c,[]),r.get(c).push(s)}const d=[...r.entries()].map(([s,c])=>{const{year:a,week:i}=Y(c[0].date);return{wid:s,year:a,week:i,list:c,startDate:B(c[0].date)}}).sort((s,c)=>c.wid.localeCompare(s.wid)),l=W(new Date),x={wid:pt(l),year:Y(l).year,week:Y(l).week,list:[],startDate:B(l)};let g=d[0]||x,E=null;function L(s){let c=0,a=0;for(let m=0;m<7;m++){const f=H(s.startDate,m),u=s.list.find(o=>o.date===f),b=u&&u.dominoTasks||[];b.length>0&&(c++,b.every(o=>o.completed)&&a++)}return{rate:c?Math.round(a/c*100):0,doneDays:a,hasDays:c}}async function k(s){const c=L(s),a={};for(let i=0;i<7;i++){const m=H(s.startDate,i),f=s.list.find(b=>b.date===m),u=f&&f.dominoTasks||[];a[m]={hasDomino:u.length>0,completed:u.length>0&&u.every(b=>b.completed)}}await q("archive",{weekId:s.wid,year:s.year,week:s.week,completionRate:c.rate/100,dailyStatus:a,updatedAt:new Date().toISOString()})}function w(s,c){const a=H(s.startDate,c),i=s.list.find(u=>u.date===a),m=i&&i.dominoTasks||[];if(m.length===0)return{date:a,s:"⏸",label:"无",done:!1,has:!1,tasks:[]};const f=m.every(u=>u.completed);return{date:a,s:f?"✅":"⏸",label:f?"完成":"未完",done:f,has:!0,tasks:m}}function y(){const s=L(g);t.innerHTML=`
      <div class="topbar">
        <button class="btn btn-ghost" data-act="prev">${M("chevL",18)}</button>
        <div class="text-center"><div class="font-semibold" data-role="title"></div><div class="text-xs text-text-secondary">${g.wid}</div></div>
        <button class="btn btn-ghost" data-act="next">${M("chevR",18)}</button>
      </div>
      <div class="card">
        <div class="card-title">本周完成度</div>
        <div class="flex items-center gap-3">
          <div class="progress-track flex-1"><div class="progress-fill" style="width:${s.rate}%"></div></div>
          <div class="font-bold text-lg">${s.rate}%</div>
        </div>
        <div class="text-xs text-text-secondary mt-2">${s.doneDays}/${s.hasDays||0} 天完成骨牌</div>
      </div>
      <div class="card">
        <div class="card-title">每日概览</div>
        <div class="grid grid-cols-7 gap-1 text-center">
          ${Array.from({length:7},(a,i)=>{const m=w(g,i);return`
            <button class="flex flex-col items-center gap-1 rounded p-1 ${m.has?"bg-accent-light":""}" data-day="${m.date}">
              <span class="text-base">${m.s}</span><span class="text-xs text-text-secondary">${vt(m.date)}</span>
            </button>`}).join("")}
        </div>
        <div class="text-xs text-text-secondary mt-3 text-center">点击日期查看详情（再次点击收起）</div>
        <div class="mt-2" data-role="detail"></div>
      </div>
      <div class="card">
        <div class="card-title">历史周列表</div>
        <div class="flex flex-col gap-2" data-role="history"></div>
      </div>
    `;const c=t.querySelector("[data-role=title]");c&&(c.textContent=`${g.year} 年 ${g.week} 周`),h(),p(),T()}function h(){const s=t.querySelector("[data-role=detail]");if(!s)return;if(!E){s.innerHTML="";return}const c=g.list.find(i=>i.date===E),a=c&&c.dominoTasks||[];s.innerHTML=`
      <div class="border-t border-border pt-2">
        <div class="font-semibold text-sm mb-2">${vt(E)} ${P(E)}</div>
        ${a.length?a.map(i=>`
          <div class="flex items-center gap-2 py-1 ${i.completed?"text-text-secondary line-through":""}">
            <span class="${i.completed?"text-success":"text-warning"}">${i.completed?M("check",16):"○"}</span>
            <span class="text-sm">${C(i.text)}</span>
          </div>`).join(""):'<div class="text-xs text-text-secondary">这天没有安排骨牌任务</div>'}
      </div>`}function p(){const s=t.querySelector("[data-role=history]");if(!s)return;const c=d.length?d:[x];s.innerHTML=c.map(a=>{const i=L(a);return`
        <button class="btn btn-ghost w-full justify-between" data-w="${a.wid}" style="display:flex;width:100%">
          <span>${a.year}年 ${a.week}周</span>
          <span class="font-semibold">${i.rate}% ${$(a)}</span>
        </button>`}).join(""),s.querySelectorAll("[data-w]").forEach(a=>a.addEventListener("click",()=>{g=d.find(i=>i.wid===a.getAttribute("data-w"))||x,E=null,y()}))}function $(s){let c="";for(let a=0;a<7;a++)c+=w(s,a).s;return c}function T(){const s=t.querySelector("[data-act=prev]"),c=t.querySelector("[data-act=next]");s&&s.addEventListener("click",()=>{const a=d.filter(i=>i.wid<g.wid).sort((i,m)=>m.wid.localeCompare(i.wid))[0];a&&(g=a,E=null,y())}),c&&c.addEventListener("click",()=>{const a=d.filter(i=>i.wid>g.wid).sort((i,m)=>i.wid.localeCompare(m.wid))[0];a&&(g=a,E=null,y())}),t.querySelectorAll("[data-day]").forEach(a=>a.addEventListener("click",()=>{E=E===a.getAttribute("data-day")?null:a.getAttribute("data-day"),h()}))}return await k(g),y(),()=>{}}async function U(){return G("habits")}async function pe(t,e="daily",n=7){const r={id:O("h"),name:t.trim(),frequency:e,weeklyTarget:n,records:{},createdAt:new Date().toISOString()};return await q("habits",r),r}async function Mt(t,e,n=null){return t.records=t.records||{},n!==null?t.records[e]=n:t.records[e]=!t.records[e],await q("habits",t),t}async function ve(t,e){return Object.assign(t,e),await q("habits",t),t}async function fe(t){await ht("habits",t)}async function ye(t,e){let n=await U(),r=null;const d=W(new Date);function l(){const y=B(d);return Array.from({length:7},(h,p)=>H(y,p))}function x(){const y=l();y[0].slice(0,7),y[0],t.innerHTML=`
      <div class="mb-4">
        <h1 class="text-xl font-bold">习惯追踪</h1>
        <p class="text-sm text-text-secondary">本周 ${y[0].slice(5)} - ${y[6].slice(5)}</p>
      </div>
      <div class="card">
        <div class="flex gap-2 mb-3">
          <div style="width:6rem"></div>
          ${y.map(h=>`<div class="text-xs text-text-secondary text-center flex-1">${K[(R(h).getDay()+6)%7].slice(1)}</div>`).join("")}
        </div>
        <div class="flex flex-col gap-3" data-role="habits"></div>
        <button class="btn btn-ghost w-full mt-3" data-add-habit>${M("plus",18)} 添加习惯</button>
      </div>
      <div data-role="month"></div>
    `,g(y),E(),L()}function g(y){const h=t.querySelector("[data-role=habits]");if(h){if(!n.length){h.innerHTML='<div class="text-sm text-text-secondary">还没有习惯，点击下方添加</div>';return}h.innerHTML=n.map(p=>`
      <div class="flex items-center gap-1" data-habit="${p.id}">
        <button class="text-sm font-medium w-24 text-left truncate shrink-0 cursor-pointer" data-expand="${p.id}">${C(p.name)}</button>
        ${y.map($=>`<button class="habit-cell ${p.records[$]?"done":""}" data-date="${$}" data-habit="${p.id}" data-toggle>${p.records[$]?"✓":""}</button>`).join("")}
        <button class="btn btn-ghost p-0.5 shrink-0" data-edit-habit="${p.id}">${M("edit",15)}</button>
      </div>`).join(""),h.querySelectorAll("[data-toggle]").forEach(p=>p.addEventListener("click",async()=>{const $=p.getAttribute("data-habit"),T=p.getAttribute("data-date"),s=n.find(c=>c.id===$);s&&(await Mt(s,T),n=await U(),g(y))})),h.querySelectorAll("[data-expand]").forEach(p=>p.addEventListener("click",()=>{r=r===p.getAttribute("data-expand")?null:p.getAttribute("data-expand"),E()})),h.querySelectorAll("[data-edit-habit]").forEach(p=>p.addEventListener("click",()=>w(n.find($=>$.id===p.getAttribute("data-edit-habit")))))}}function E(){const y=t.querySelector("[data-role=month]");if(!y)return;if(!r){y.innerHTML="";return}const h=n.find(f=>f.id===r);if(!h){y.innerHTML="";return}const p=R(d),$=p.getFullYear(),T=p.getMonth(),s=new Date($,T,1),c=W(new Date(s)),a=B(c);new Date($,T+1,0).getDate(),y.innerHTML=`
      <div class="card">
        <div class="card-title">${C(h.name)} - ${$}年${T+1}月</div>
        <div class="flex gap-1 mb-2">
          <div style="width:6rem"></div>
          ${K.map(f=>`<div class="text-xs text-gray-400 text-center flex-1">${f.slice(1)}</div>`).join("")}
        </div>
        <div class="flex flex-col gap-1" data-role="month-grid"></div>
      </div>`;const i=y.querySelector("[data-role=month-grid]");let m=null;for(let f=0;f<42;f++){const u=H(a,f);if(f%7===0){m=document.createElement("div"),m.className="flex gap-1 items-center";const o=document.createElement("div");o.style.width="6rem",o.textContent=P(u).replace(/\/.*/,"")+"月",m.appendChild(o),i.appendChild(m)}const b=document.createElement("button");b.className=`habit-cell flex-1 ${h.records[u]?"done":""} ${u.slice(5).slice(0,2)===String(T+1).padStart(2,"0")?"":"opacity-30"}`,b.textContent=h.records[u]?"✓":P(u).split("/")[1],b.addEventListener("click",async()=>{await Mt(h,u),n=await U(),E()}),m.appendChild(b)}}function L(y){t.querySelector("[data-add-habit]").addEventListener("click",k)}function k(){var $,T;const y=document.createElement("div");y.className="sheet-mask open";const h=document.createElement("div");h.className="sheet open",h.innerHTML=`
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
      <button class="btn btn-primary w-full" data-save>保存</button>`;const p=()=>{y.remove(),h.remove()};y.addEventListener("click",p),(T=($=h.querySelector("[data-close]"))==null?void 0:$.addEventListener)==null||T.call($,"click",p),h.querySelector("[data-save]").addEventListener("click",async()=>{const s=h.querySelector("[data-name]").value.trim();if(!s)return;const c=h.querySelector("[data-freq]").value,a=parseInt(h.querySelector("[data-target]").value)||7;await pe(s,c,a),n=await U(),p(),x()}),h.querySelector("[data-name]").addEventListener("keydown",s=>{s.key==="Enter"&&h.querySelector("[data-save]").click()}),document.body.appendChild(y),document.body.appendChild(h),h.querySelector("[data-name]").focus()}function w(y){if(!y)return;const h=document.createElement("div");h.className="sheet-mask open";const p=document.createElement("div");p.className="sheet open",p.innerHTML=`
      <div class="font-semibold mb-3">编辑习惯</div>
      <input class="input mb-3" value="${C(y.name)}" maxlength="30" data-name>
      <div class="flex gap-2">
        <button class="btn btn-primary flex-1" data-save>保存</button>
        <button class="btn btn-ghost text-red-500" data-del>删除</button>
      </div>`;const $=()=>{h.remove(),p.remove()};h.addEventListener("click",$),p.querySelector("[data-save]").addEventListener("click",async()=>{await ve(y,{name:p.querySelector("[data-name]").value.trim()}),n=await U(),$(),x()}),p.querySelector("[data-del]").addEventListener("click",async()=>{await fe(y.id),n=await U(),$(),x()}),document.body.appendChild(h),document.body.appendChild(p)}return x(),()=>{}}const At={"/week":re,"/day":ce,"/inbox":ue,"/archive":me,"/habits":ye};let tt=null,J=null;function he(){const t=location.hash.replace(/^#/,"")||"/",[e,n]=t.split("?");return{path:e||"/",query:new URLSearchParams(n||"")}}function be(t){location.hash!=="#"+t?location.hash="#"+t:et()}async function et(t=J){if(!t)return;if(J=t,tt){try{await tt()}catch{}tt=null}J.innerHTML="";const{path:e,query:n}=he(),r=At[e]||At["/week"];document.querySelectorAll(".nav-item").forEach(l=>{l.classList.toggle("active",l.dataset.route===e)});const d=document.createElement("div");d.className="view",J.appendChild(d),tt=r(d,{navigate:be,query:n,rerender:()=>et(J)})}function xe(t){window.addEventListener("hashchange",()=>et(t)),location.hash||location.replace("#/week"),et(t)}const ge=[{route:"/week",label:"周计划",icon:"week"},{route:"/day",label:"今日",icon:"day"},{route:"/inbox",label:"倾倒",icon:"inbox"},{route:"/archive",label:"归档",icon:"archive"},{route:"/habits",label:"习惯",icon:"habits"}];class we{constructor(){this.el=document.createElement("nav"),this.el.className="bottom-nav",this.el.innerHTML=ge.map(e=>`
      <a href="#${e.route}" class="nav-item" data-route="${e.route}">
        ${M(e.icon,22,1.8)}
        <span>${e.label}</span>
      </a>`).join("")}render(){return this.el}}const Ht=document.getElementById("app"),bt=document.createElement("div");bt.id="view";Ht.appendChild(bt);const ke=new we;Ht.appendChild(ke.render());xe(bt);"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("/domino-week/sw.js").catch(()=>{})});
