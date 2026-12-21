(()=>{var R="openchamber.sdk",g=1;var wt=`
:root {
  /* Quiet at rest like the app's own thumbs; hover gives a clear grab target. */
  --oc-scrollbar-thumb: color-mix(in srgb, var(--oc-muted, currentColor) 18%, transparent);
  --oc-scrollbar-thumb-hover: color-mix(in srgb, var(--oc-muted, currentColor) 36%, transparent);
  scrollbar-gutter: stable;
}
* {
  scrollbar-width: thin;
  scrollbar-color: transparent transparent;
}
:hover, [data-oc-scrolling] {
  scrollbar-color: var(--oc-scrollbar-thumb) transparent;
}
/* Chromium's standard scrollbar properties otherwise override its pseudo-elements. */
@supports selector(::-webkit-scrollbar) {
  *, :hover, [data-oc-scrolling] { scrollbar-width: auto; scrollbar-color: auto; }
  ::-webkit-scrollbar { width: 6px; height: 6px; background: transparent; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb {
    background: transparent;
    border-radius: 999px;
    min-width: 24px;
    min-height: 24px;
  }
  :hover::-webkit-scrollbar-thumb, [data-oc-scrolling]::-webkit-scrollbar-thumb { background: var(--oc-scrollbar-thumb); }
  ::-webkit-scrollbar-thumb:hover { background: var(--oc-scrollbar-thumb-hover); }
  ::-webkit-scrollbar-corner { background: transparent; }
  ::-webkit-scrollbar-button { display: none; width: 0; height: 0; }
}
@media (forced-colors: active) {
  *, :hover, [data-oc-scrolling] { scrollbar-color: auto; }
  ::-webkit-scrollbar-thumb, ::-webkit-scrollbar-thumb:hover { background: CanvasText; }
}
`;function co(e){let t=e.documentElement;if(t.hasAttribute("data-oc-scrollbar-activity"))return;t.setAttribute("data-oc-scrollbar-activity","");let r=new WeakMap;e.addEventListener("scroll",(s)=>{let n=s.target===e?t:s.target;if(!(n instanceof Element))return;if(!n.hasAttribute("data-oc-scrolling"))n.setAttribute("data-oc-scrolling","");let i=r.get(n);if(i!==void 0)clearTimeout(i);r.set(n,setTimeout(()=>{r.delete(n),n.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var bs=`(${co.toString()})(document);`;var vt=128,Lt=65536;var qe=128;var ze=65536;var Se=1024;var Le=1024;class f extends Error{code;constructor(e,t){super(t);this.name="HostRequestError",this.code=e}}var L=(e,t=1024)=>{if(!e.trim()||e.length>t)throw new f("HOST_REJECTED",`Identity must contain 1 to ${t} characters.`)};var lo=8000,uo=192000,po=120000;var Ms=(e)=>{let t=[],r=0,s=0;return{push:(n)=>{t.push(n),s+=n.length;while(s-r>e&&t.length>1){let i=t.shift();s-=i?.length??0,r=0}},pull:(n)=>{let i=0;while(i<n.length&&t.length>0){let c=t[0],l=Math.min(n.length-i,c.length-r);if(n.set(c.subarray(r,r+l),i),i+=l,r+=l,r>=c.length)t.shift(),s-=c.length,r=0}n.fill(0,i)},clear:()=>{t.length=0,r=0,s=0},get size(){return s-r}}},_o=({isEnabled:e,envelope:t,nextId:r,send:s,postClose:n})=>{let i=null;return{open:async()=>{if(i)throw new f("HOST_REJECTED","The microphone is already open in this frame.");if(!e())throw new f("UNSUPPORTED","This OpenChamber cannot share the microphone with extensions.");let _=globalThis.AudioContext;if(!(_ instanceof Function))throw new f("UNSUPPORTED","This frame has no Web Audio.");let u=new _;if(u.sampleRate<lo||u.sampleRate>uo)throw u.close().catch(()=>{return}),new f("UNSUPPORTED",`Audio at ${u.sampleRate} Hz is not supported.`);let S=u.state==="suspended"?u.resume().catch(()=>{return}):void 0,y=Ms(Math.round(u.sampleRate/4)),d=u.createScriptProcessor(1024,1,1);d.onaudioprocess=(x)=>y.pull(x.outputBuffer.getChannelData(0));let m=u.createMediaStreamDestination();d.connect(m);let M=new Set,C={queue:y,endedListeners:M,release:()=>{d.onaudioprocess=null,d.disconnect(),y.clear();for(let x of m.stream.getTracks())x.stop();u.close().catch(()=>{return})}};i=C;try{let x=await s({...t,type:"microphone-open",id:r(),payload:{sampleRate:u.sampleRate}},po);if(!x||!("opened"in x)||x.opened!==!0)throw new f("HOST_REJECTED","Host did not open the microphone.");if(await S,i!==C)throw new f("DISCONNECTED","The microphone closed while it was opening.")}catch(x){if(i===C)i=null;throw C.release(),n(),x}return{stream:m.stream,close:()=>{if(i!==C)return;i=null,C.release(),n()},onEnded:(x)=>(M.add(x),()=>{M.delete(x)})}},handleMessage:(_)=>{if(_.type==="microphone-audio"){i?.queue.push(_.payload.samples);return}let u=i;if(!u)return;i=null,u.release();for(let S of u.endedListeners)try{S(_.payload.reason)}catch(y){console.error(y)}},release:()=>{if(!i)return;n(),i.release(),i=null}}};var To=/^[a-z][a-z0-9-]{0,39}$/;var Eo=(e)=>Object(e)===e&&!Array.isArray(e),Dt=(e,t)=>Object.keys(e).every((r)=>t.includes(r)),fo=(e)=>String(e)===e&&e.length>=1&&e.length<=60,So=(e)=>String(e)===e&&e.length>=1&&e.length<=80,mo=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let t=new Set;for(let r of e){if(!Eo(r)||!To.test(r.id)||!fo(r.label))return!1;if(r.disabled!==void 0&&r.disabled!==!0&&r.disabled!==!1)return!1;if(t.has(r.id))return!1;if(t.add(r.id),r.kind==="button"){if(!Dt(r,["kind","id","label","disabled"]))return!1;continue}if(r.kind!=="select"||!Dt(r,["kind","id","label","value","options","disabled"]))return!1;if(!So(r.value)||!Array.isArray(r.options)||r.options.length<1||r.options.length>16)return!1;let s=new Set;for(let n of r.options){if(!Eo(n)||!Dt(n,["value","label"])||!So(n.value)||!fo(n.label)||s.has(n.value))return!1;s.add(n.value)}if(!s.has(r.value))return!1}return!0};var Je=60,Ao=(e)=>{if(e===null||e===void 0)return{ok:!0,summary:null};if(typeof e!=="string")return{ok:!1,message:`Status summary must be a string of 1 to ${Je} characters, or null.`};let t=e.trim();if(t.length===0)return{ok:!0,summary:null};if(t.length>Je)return{ok:!1,message:`Status summary must be at most ${Je} characters.`};return{ok:!0,summary:t}},ho=(e,t,r,s)=>({setStatusSummary:(n)=>{let i=s();if(i===void 0)return r("UNSUPPORTED","This host does not support status summaries.");let c=Ao(n);if(!c.ok)return r("HOST_REJECTED",c.message);return e({channel:R,v:g,type:"status-summary",id:t(),payload:{summary:c.summary,scope:i}})}});var Oo=["{id}","{segment}","{segments+}"];var Va=new Set(Oo);var Ro=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var qa=new Set(Ro);var Ye=20000000,Qe=256;var Gt=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,go=(e,t)=>{if(e.path!==t.path||e.readOnly!==t.readOnly)return!1;if(e.encoding==="text"||t.encoding==="text")return e.encoding==="text"&&t.encoding==="text"&&e.content===t.content;if(e.bytes.byteLength!==t.bytes.byteLength)return!1;for(let r=0;r<e.bytes.byteLength;r+=1)if(e.bytes[r]!==t.bytes[r])return!1;return!0};var Io=128,Co=256,xo=86400000,yo=(e,t)=>String(e)===e&&e.length>0&&e.length<=t,$t=(e)=>e!==null&&e!==void 0&&Object(e)===e&&yo(e.providerID,Io)&&yo(e.modelID,Co),Xs=(e)=>Boolean(e&&"model"in e&&(e.model===null||$t(e.model))),bo=(e,t,r,s)=>({pickModel:async(n={})=>{if(!s())return r("UNSUPPORTED","This OpenChamber cannot show its model picker to extensions.");let i=n.current;if(i!==void 0&&!$t(i))return r("HOST_REJECTED","current needs a providerID and a modelID.");let c=await e({channel:R,v:g,type:"pick-model",id:t(),payload:i?{current:{providerID:i.providerID,modelID:i.modelID}}:{}},xo);if(!Xs(c))return r("HOST_REJECTED","Host did not return a model choice.");return c.model}});var Ht=120,Xt=500,Vt=128,Mo=(e)=>Boolean(e&&"delivered"in e&&(e.delivered===!0||e.delivered===!1&&("reason"in e)&&e.reason==="extension-disabled")),ko=(e,t,r,s)=>({notify:async(n)=>{if(!s())return r("UNSUPPORTED","This host does not support extension notifications.");let i=n.title.trim();if(!i||i.length>Ht)return r("HOST_REJECTED",`Notification title must contain 1 to ${Ht} characters.`);let c={title:i};if(n.body!==void 0){let p=n.body.trim();if(!p||p.length>Xt)return r("HOST_REJECTED",`Notification body must contain 1 to ${Xt} characters.`);c.body=p}if(n.tag!==void 0){let p=n.tag.trim();if(!p||p.length>Vt)return r("HOST_REJECTED",`Notification tag must contain 1 to ${Vt} characters.`);c.tag=p}if(n.showWhenFocused!==void 0)c.showWhenFocused=n.showWhenFocused;let l=await e({channel:R,v:g,type:"notify",id:t(),payload:c});if(!Mo(l))return r("HOST_REJECTED","Host did not return a notification result.");return l}});var Uo=/^[A-Za-z][A-Za-z0-9_.-]{0,63}$/;var Vs=new Set(["prototype","constructor"]),Ze=(e)=>e!==null&&e!==void 0&&Object(e)!==e&&String(e)===e,Ft=(e)=>e===!0||e===!1,Fs=(e)=>Ze(e)||Number.isFinite(e)||Ft(e);var xe=(e)=>Ze(e)&&Uo.test(e)&&!Vs.has(e);var Po=(e)=>{if(e===null||e===void 0||Array.isArray(e)||Object(e)!==e)return!1;let t=Object.getPrototypeOf(e);return t===null||t===Object.prototype},be=(e)=>{if(!Po(e))return!1;let t=Object.entries(Object.getOwnPropertyDescriptors(e)).filter(([,r])=>r.enumerable);if(t.length>32)return!1;if(!t.every(([r,s])=>("value"in s)&&xe(r)&&Fs(s.value)))return!1;return new TextEncoder().encode(JSON.stringify(e)).byteLength<=65536},Bt=(e)=>{if(!Po(e))return!1;let t=Object.entries(Object.getOwnPropertyDescriptors(e)).filter(([,r])=>r.enumerable);for(let[r,s]of t){if(!("value"in s))return!1;if(r==="options"){if(s.value!==void 0&&!be(s.value))return!1}else if(r==="unset"){if(s.value!==void 0){if(!Array.isArray(s.value)||s.value.length>32)return!1;if(!s.value.every((n)=>Ze(n)&&xe(n)))return!1}}else if(r==="replace"){if(s.value!==void 0&&!Ft(s.value))return!1}else return!1}return!0},Bs=(e)=>Array.isArray(e)&&e.length<=32&&e.every((t)=>Ze(t)&&xe(t)),et=(e)=>Boolean(e&&"kind"in e&&e.kind==="opencode-plugin-options"&&be(e.options)&&Bs(e.secretsSet)&&(e.applied===void 0||Ft(e.applied)));var No={channel:R,v:g},wo=(e)=>e.applied===void 0?{options:e.options,secretsSet:e.secretsSet}:{options:e.options,secretsSet:e.secretsSet,applied:e.applied},js=(e)=>{if(Array.isArray(e))return!1;let t=Object.getPrototypeOf(e);return t===null||t===Object.prototype},Ks=(e)=>Object(e)!==e&&String(e)===e,vo=({send:e,nextId:t,refuse:r,hostSupportsOptions:s,emit:n})=>{let i=new Set,c=null;return{calls:{getOpenCodePluginOptions:async()=>{if(!s())return r("UNSUPPORTED","This OpenChamber does not support OpenCode plugin options.");let p=await e({...No,type:"opencode-plugin-options-get",id:t()});if(!et(p))return r("HOST_REJECTED","Host did not return OpenCode plugin options.");return wo(p)},setOpenCodePluginOptions:async(p,_)=>{if(!s())return r("UNSUPPORTED","This OpenChamber does not support OpenCode plugin options.");if(!be(p))return r("HOST_REJECTED","Plugin options must be a bounded JSON object with safe keys.");let u={options:p};if(_!==void 0){if(_===null||Object(_)!==_||!js(_))return r("HOST_REJECTED","Plugin options update settings must be a plain object.");let y=Object.entries(Object.getOwnPropertyDescriptors(_)).filter(([,d])=>d.enumerable);for(let[d,m]of y)if(!("value"in m)||d!=="unset"&&d!=="replace")return r("HOST_REJECTED","Plugin options update only supports unset and replace.");if(_.unset!==void 0)u.unset=_.unset;if(_.replace!==void 0)u.replace=_.replace}if(!Bt(u))return r("HOST_REJECTED","Plugin options update is invalid.");let S=await e({...No,type:"opencode-plugin-options-set",id:t(),payload:u});if(!et(S))return r("HOST_REJECTED","Host did not return updated OpenCode plugin options.");return wo(S)},onOpenCodePluginOptions:(p)=>{if(i.add(p),c)p(c);return()=>{i.delete(p)}}},push:({payload:p})=>{if(!be(p.options)||!Array.isArray(p.secretsSet)||!p.secretsSet.every((u)=>Ks(u)&&xe(u)))return;let _=p.applied===void 0?{options:p.options,secretsSet:p.secretsSet}:{options:p.options,secretsSet:p.secretsSet,applied:p.applied};c=_,n(i,_)},dispose:()=>{i.clear(),c=null}}};var Lo=(e,t)=>{let r=(n)=>{e.add(n);let i=t();if(i)n(i);return()=>{e.delete(n)}};return{onReady:r,onLocale:(n)=>{let i=null;return r((c)=>{if(c.locale===i)return;i=c.locale,n(c.locale)})}}};var Do=/^[A-Za-z0-9_-]{1,80}$/;var Go=["left","right","top","bottom"];var $o=(e,t=0,r={remaining:16000})=>{if(--r.remaining<0||t>=32)return!1;if(e===null)return!0;let s=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let n of s)if(!$o(n,t+1,r))return!1;return!0},jt=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((t)=>/^(0|[1-9]\d*)$/.test(t)&&Number(t)<e.length)&&e.every(jt);if(Object(e)===e){let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype)&&Object.values(e).every(jt)}return String(e)===e||Number.isFinite(e)},Kt=(e)=>{try{if(String(e.id)!==e.id||!Do.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!Go.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!$o(e.data)||!jt(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var Ho=/^[0-9a-f]{7,64}$/i,Xo=(e)=>Ho.test(e),Wt=255,Vo=(e,t,r)=>({openSurface:(s,n)=>e({channel:R,v:g,type:"open-surface",id:t(),payload:n===void 0?{surfaceId:s}:{surfaceId:s,options:n}}),openCommit:(s)=>Xo(s)?e({channel:R,v:g,type:"open-commit",id:t(),payload:{sha:s}}):r("Commit id must be 7 to 64 hex characters."),openWalkthrough:({base:s})=>{let n=s.trim();if(!n||n.length>Wt)return r(`Base must contain 1 to ${Wt} characters.`);return e({channel:R,v:g,type:"open-walkthrough",id:t(),payload:{base:n}})}});var Ws=(e)=>e<=31||e>=127&&e<=159||e===1564||e===8206||e===8207||e>=8234&&e<=8238||e>=8294&&e<=8297,Fo=(e)=>{if(e===void 0||String(e)!==e)return;let t="";for(let s=0;s<e.length;s+=1){let n=e.charCodeAt(s);t+=Ws(n)?" ":e[s]}let r=t.replace(/\s+/g," ").trim().slice(0,200).trim();return r.length>0?r:void 0},Bo=(e)=>{if(!e.dirty)return{dirty:!1};let t=Fo(e.reason);return t?{dirty:!0,reason:t}:{dirty:!0}},jo=(e)=>{let t=null,r=null,s=(n)=>{if(!e.canPost()||!e.isSupported())return;if(r&&r.dirty===n.dirty&&r.reason===n.reason)return;r={dirty:n.dirty,reason:n.reason},e.post({...e.envelope,type:"page-dirty",payload:n})};return{report:(n)=>{if(!e.canPost()||!n||n.dirty!==!0&&n.dirty!==!1)return;let i=Bo(n);if(!e.hasReady()){t=i;return}s(i)},onReady:(n)=>{if(!n){t=null,r=null;return}if(t!==null){let i=t;t=null,s(i)}},dispose:()=>{t=null,r=null}}};var zt=2000;var Wo=["file","directory","other","missing"],Jt=(e)=>Boolean(e&&"sessionId"in e),Yt=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var tt=500,rt=32000,qo=16000,zo=128,Jo=200,ot=2000,Yo=16000,Qo=80,Zo=200,en=16000;var tn=2000;var Qt=20000,nt=1024,st=2000000;var it=64000,at=8000,Zt=4000;var er=960000;var rn=999,on=1e4,De=500,ct=1024,tr=512,lt=2048,Ge=32,rr=120000,nn=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","TOO_MANY_NOTIFICATIONS","UNSUPPORTED"],sn=["stopped","starting","ready","failed"],qs=new Set(nn),an=(e)=>qs.has(e),cn=(e)=>e&&an(e)?e:"HOST_REJECTED",Me=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(Me);if(Object(e)===e)return Object.values(e).every(Me);return!1},ln=(e)=>Me(e)&&JSON.stringify(e).length<=en,Ko=(e)=>e?.trim().slice(0,Zo)??"",he=(e)=>{let t=e.id.trim().slice(0,zo),r=e.title.trim().slice(0,Jo),s=e.url.trim().slice(0,ot),n=e.text?.trim().slice(0,Yo),i=e.author?.trim().slice(0,Qo),c=e.kind==="pull"?"pull":"issue",l={providerId:e.providerId.trim(),id:t,title:r||t,url:s,kind:c};if(n)l.text=n;if(i)l.author=i;if(c==="pull"){let p=Ko(e.branches?.head),_=Ko(e.branches?.base);if(p&&_)l.branches={head:p,base:_}}if(ln(e.data))l.data=e.data;return l},or=(e)=>{let t=he(e);if(e.projectId)t.projectId=e.projectId;if(e.navigation)t.navigation=e.navigation;if(e.worktree)t.worktree=e.worktree;return t},nr=(e)=>{let t={text:e.text.trim().slice(0,qo)};if(e.send)t.send=!0;return t},sr=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(rn,Math.max(0,Math.round(e)))},ir=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(on,Math.max(0,Math.ceil(e)))};var ke=(e)=>e.length>0&&e.length<=nt&&!e.includes("\x00")&&!e.includes("\\");var $e=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>tn)return!1;return!e.split("/").some((r)=>r==="."||r==="..")},zs=new Set(sn),ar=(e)=>Boolean(e&&"status"in e&&zs.has(String(e.status))&&!("body"in e)),cr=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),lr=(e)=>Boolean(e&&"written"in e&&e.written===!0),dr=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),Js=new Set(Wo),ur=(e)=>Boolean(e&&"kind"in e&&"size"in e&&Js.has(String(e.kind))&&Number.isFinite(e.size)),pr=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),Ys=new Set(["workspace","shells","knowledge","workflow-runs","ready","directory","session","connection","settings","opencode-plugin-options","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),Qs=(e)=>Object(e)===e?e:null,qt=(e)=>String(e)===e&&e.length>0,Zs=(e)=>{if(!qt(e.id))return null;if(e.ok===!0){let t={channel:R,v:g,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)t.payload=e.payload;return t}if(e.ok===!1&&qt(e.error))return{channel:R,v:g,type:"result",id:e.id,ok:!1,error:e.error,code:cn(qt(e.code)?e.code:void 0)};return null},_r=(e)=>{let t=Qs(e);if(!t||t.channel!==R||t.v!==g)return null;if(t.type==="result")return Zs(t);if(!Ys.has(String(t.type))||Object(t.payload)!==t.payload)return null;return t};var dn=(e,t,r,s)=>{let n={channel:R,v:g},i=(l)=>l!==void 0&&(!l.trim()||l.length>1024),c=()=>r("UNSUPPORTED","This OpenChamber cannot target a session or remove a link.");return{sessionLink:(l)=>{if(i(l.sessionId))return r("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(l.sessionId!==void 0&&!s())return c();return e({...n,type:"session-link",id:t(),payload:{...he(l),sessionId:l.sessionId}})},sessionUnlink:({url:l,sessionId:p})=>{if(i(p))return r("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(!s())return c();let _=l.trim().slice(0,ot);if(!_)return r("BAD_PATH","A link URL is required.");return e({...n,type:"session-unlink",id:t(),payload:{url:_,sessionId:p}})}}};var Er=67108864,un=300000,dt=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),pn=(e)=>Boolean(e&&"status"in e&&"bytes"in e&&Number.isInteger(e.status)&&e.bytes instanceof Uint8Array),_n=(e,t,r,s,n)=>{async function i(c){if(!$e(c.path))return s();let l=c.responseType==="bytes",p=c.bytes!==void 0||l;if(p&&!n())return r("UNSUPPORTED","This OpenChamber cannot move bytes between a panel and its service.");if(c.bytes!==void 0){if(!(c.bytes instanceof Uint8Array)||c.body!==void 0||c.method==="GET")return r("HOST_REJECTED","Send bytes as a Uint8Array, without a body, on a method other than GET.");if(c.bytes.byteLength>Er)return r("FILE_TOO_LARGE",`Bytes are over ${Er}.`)}let _={channel:R,v:g,type:"service-request",id:t(),payload:c},u=await(p?e(_,un):e(_));if(l){if(pn(u))return u}else if(dt(u))return u;return r("HOST_REJECTED","Host service request result was empty.")}return i};var En=(e)=>{if(!e||Object(e)!==e)return!1;let t=e;if(t.kind==="image"){let r=String(t.mime),s=String(t.dataUrl),n=t.background===null?null:String(t.background);return r===t.mime&&r.length>0&&s===t.dataUrl&&s.startsWith("data:")&&(n===null||n===t.background)}if(t.kind==="symbol"){let r=String(t.symbol),s=t.color===null?null:String(t.color);return r===t.symbol&&r.length>0&&(s===null||s===t.color)}return!1};var fn=(e,t,r,s)=>{let n={channel:R,v:g},i=async(c)=>{if(c.kind!=="projects")r(c.projectId);let l=await e({...n,type:"workspace-read",id:t(),payload:c});if(!l||!("kind"in l)||!("state"in l)||l.kind!==c.kind)return s("Host did not return workspace data.");return l};return{listProjects:async()=>{let c=await i({kind:"projects"});if(c.kind!=="projects")return s("Expected projects.");return c},getProjectIcon:async(c)=>{r(c);let l=await e({...n,type:"project-icon",id:t(),payload:{projectId:c}});if(!En(l))return s("Host did not return a project icon.");return l},listWorktrees:async(c)=>{let l=await i({kind:"worktrees",projectId:c});if(l.kind!=="worktrees")return s("Expected worktrees.");return l},listSessions:async(c)=>{let l=await i({kind:"sessions",projectId:c});if(l.kind!=="sessions")return s("Expected sessions.");return l}}};var Ue={channel:R,v:g},fr=(e)=>Number.isSafeInteger(e)&&e>=0,Sn=(e)=>Array.isArray(e.plans)&&Array.isArray(e.todos)&&fr(e.plansTotal)&&fr(e.todosTotal)&&(e.complete===!0||e.complete===!1)&&["ready","loading","error"].includes(e.state),Tn=({send:e,post:t,nextId:r,isDisposed:s,emit:n})=>{let i=new Map;return{calls:{listKnowledge:async(l,p)=>{L(l,Se);let{plansOffset:_,todosOffset:u}=p??{};if([_,u].some((y)=>y!==void 0&&!fr(y)))throw new f("HOST_REJECTED","Knowledge offsets must be non-negative safe integers.");let S=await e({...Ue,type:"knowledge-list",id:r(),payload:{projectId:l,plansOffset:_,todosOffset:u}});if(!S||!("kind"in S)||S.kind!=="knowledge"||S.projectId!==l||!Sn(S))throw new f("HOST_REJECTED","Host did not return project knowledge.");return S},onKnowledge:async(l,p)=>{L(l,Se);let _=r(),u=()=>{if(!i.delete(_)||s())return;t({...Ue,type:"knowledge-unsubscribe",id:r(),payload:{subscriptionId:_}})};i.set(_,(S)=>{if(S?.kind==="knowledge"&&S.projectId===l&&Sn(S))p(S)});try{await e({...Ue,type:"knowledge-subscribe",id:r(),payload:{subscriptionId:_,projectId:l}})}catch(S){throw u(),S}return u},readKnowledgePlan:async(l,p)=>{L(l,Se),L(p,Se);let _=await e({...Ue,type:"knowledge-read-plan",id:r(),payload:{projectId:l,planId:p}});if(!_||!("id"in _)||_.id!==p||!("title"in _)||String(_.title)!==_.title||!("body"in _)||String(_.body)!==_.body)throw new f("HOST_REJECTED","Host did not return a project plan.");return{id:_.id,title:_.title,body:_.body}},openKnowledgePlan:async(l,p)=>{L(l,Se),L(p,Se),await e({...Ue,type:"knowledge-open-plan",id:r(),payload:{projectId:l,planId:p}})}},push:({payload:l})=>{let p=i.get(l.subscriptionId);if(p)n([p],l.snapshot)},dispose:()=>{for(let l of i.keys())t({...Ue,type:"knowledge-unsubscribe",id:r(),payload:{subscriptionId:l}});i.clear()}}};var ut={channel:R,v:g},mn=(e,t)=>Boolean(e&&"kind"in e&&e.kind==="workflow-runs"&&e.sessionId===t&&Array.isArray(e.runs)&&Number.isSafeInteger(e.runsTotal)&&e.runsTotal>=0&&(e.complete===!0||e.complete===!1)&&["loading","ready","error","unavailable"].includes(e.state)),An=({send:e,post:t,nextId:r,isDisposed:s,emit:n})=>{let i=new Map,c=(p)=>t({...ut,type:"workflow-runs-unsubscribe",id:r(),payload:{subscriptionId:p}});return{calls:{listWorkflowRuns:async(p,_)=>{L(p,Le);let{runsOffset:u}=_??{};if(u!==void 0&&(!Number.isSafeInteger(u)||u<0))throw new f("HOST_REJECTED","Workflow run offset must be a non-negative safe integer.");let S=await e({...ut,type:"workflow-runs-list",id:r(),payload:{sessionId:p,runsOffset:u}});if(!mn(S,p))throw new f("HOST_REJECTED","Host did not return workflow runs for that session.");return S},onWorkflowRuns:async(p,_)=>{L(p,Le);let u=r(),S=()=>{if(i.delete(u)&&!s())c(u)};i.set(u,{sessionId:p,listener:_});try{await e({...ut,type:"workflow-runs-subscribe",id:r(),payload:{subscriptionId:u,sessionId:p}})}catch(y){throw S(),y}return S},openWorkflowRun:async(p,_)=>{L(p,Le),L(_,Le),await e({...ut,type:"workflow-run-open",id:r(),payload:{sessionId:p,runId:_}})}},push:({payload:p})=>{let _=i.get(p.subscriptionId);if(!_||!mn(p.snapshot,_.sessionId))return;if(p.terminal===!0)i.delete(p.subscriptionId);n([_.listener],p.snapshot)},dispose:()=>{for(let p of i.keys())c(p);i.clear()}}};var hn=(e)=>{let t=Tn(e),r=An(e);return{calls:{...t.calls,...r.calls},push:(s)=>{if(s.type==="knowledge")t.push(s);else r.push(s)},dispose:()=>{t.dispose(),r.dispose()}}};var Oe=100,On=20,Rn=128,gn=1024;var ei=(e)=>e==="any"||e==="me"||e==="created",ti=(e)=>e==="all"||e==="none"||e==="urgent"||e==="high"||e==="medium"||e==="low",Tr=(e,t,r)=>{let s=e.trim();if(!s||s.length>t)throw new f("HOST_REJECTED",`${r} must contain 1 to ${t} characters.`);return s},Sr=(e,t,r)=>e===void 0?void 0:Tr(e,t,r),ri=(e)=>{let t={},r=Sr(e.query,tr,"Query");if(r!==void 0)t.query=r;let s=Sr(e.cursor,lt,"Cursor");if(s!==void 0)t.cursor=s;let n=Sr(e.state,Ge,"State filter");if(n!==void 0)t.state=n;if(e.people!==void 0){if(!ei(e.people))throw new f("HOST_REJECTED",`Unknown people filter: ${String(e.people)}`);t.people=e.people}if(e.priority!==void 0){if(!ti(e.priority))throw new f("HOST_REJECTED",`Unknown priority filter: ${String(e.priority)}`);t.priority=e.priority}if(e.containerId===null)t.containerId=null;else if(e.containerId!==void 0)t.containerId=Tr(e.containerId,ct,"Container id");return t},oi=(e)=>e==="triage"||e==="backlog"||e==="todo"||e==="in-progress"||e==="done"||e==="canceled",ni=(e)=>e==="none"||e==="urgent"||e==="high"||e==="medium"||e==="low",si=(e)=>e==="project"||e==="board"||e==="sprint",W=(e,t)=>String(e)===e&&e.length>=1&&e.length<=t,He=(e,t)=>String(e)===e&&e.length<=t,de=(e,t)=>e===null||e===void 0||He(e,t),ii=(e)=>W(e,2048)&&/^https?:\/\//i.test(e)&&URL.canParse(e),yn=(e)=>Object(e)===e&&!Array.isArray(e)&&de(e.name,256)&&de(e.avatarUrl,2048),ai=(e)=>Object(e)===e&&!Array.isArray(e)&&(e.id===null||W(e.id,1024))&&He(e.name,256)&&(e.category===null||oi(e.category)),ci=(e)=>Object(e)===e&&!Array.isArray(e)&&W(e.id,1024)&&W(e.name,256)&&de(e.color,32),li=(e)=>Object(e)===e&&!Array.isArray(e)&&W(e.id,1024)&&W(e.label,Rn)&&He(e.value,gn),di=(e)=>Object(e)===e&&!Array.isArray(e)&&Number.isInteger(e.total)&&e.total>=0&&Number.isInteger(e.done)&&e.done>=0&&(e.more===!0||e.more===!1),ui=(e)=>Object(e)===e&&!Array.isArray(e)&&W(e.id,1024)&&de(e.key,64)&&W(e.name,256),pi=(e)=>Object(e)===e&&!Array.isArray(e)&&W(e.id,1024)&&de(e.key,64)&&W(e.name,256)&&(e.kind===void 0||si(e.kind))&&(e.parent===void 0||e.parent===null||ui(e.parent)),pt=(e)=>Object(e)===e&&!Array.isArray(e)&&W(e.provider,256)&&W(e.id,1024)&&W(e.identifier,128)&&He(e.title,4096)&&ii(e.url)&&(e.state===null||ai(e.state))&&(e.priority===void 0||e.priority===null||ni(e.priority))&&(e.labels===void 0||Array.isArray(e.labels)&&e.labels.length<=Oe&&e.labels.every(ci))&&(e.fields===void 0||Array.isArray(e.fields)&&e.fields.length<=On&&e.fields.every(li))&&(e.assignee===void 0||e.assignee===null||yn(e.assignee))&&(e.container===void 0||e.container===null||pi(e.container))&&(e.progress===void 0||e.progress===null||di(e.progress))&&de(e.updatedAt,64)&&(e.parent===void 0||e.parent===null||pt(e.parent)),_i=(e)=>Object(e)===e&&!Array.isArray(e)&&W(e.id,1024)&&He(e.body,65536)&&de(e.createdAt,64)&&(e.author===null||yn(e.author)),Ei=(e)=>pt(e)&&de(e.description,262144)&&(e.comments===void 0||Array.isArray(e.comments)&&e.comments.length<=Oe&&e.comments.every(_i))&&(e.children===void 0||Array.isArray(e.children)&&e.children.length<=Oe&&e.children.every(pt))&&(e.childrenMore===void 0||e.childrenMore===!0||e.childrenMore===!1),fi=(e)=>{if(Object(e)!==e||Array.isArray(e))return!1;if(e.connected===!1)return!0;return e.connected===!0&&Array.isArray(e.items)&&e.items.length<=Oe&&e.items.every(pt)&&de(e.cursor,lt)&&(e.hasMore===!0||e.hasMore===!1)},Si=(e)=>{if(Object(e)!==e||Array.isArray(e))return!1;if(e.connected===!1)return!0;return e.connected===!0&&(e.item===null||Ei(e.item))},Ti=(e)=>Object(e)===e&&!Array.isArray(e)&&W(e.name,256)&&Array.isArray(e.stateFilters)&&e.stateFilters.length<=Ge&&e.stateFilters.every((t)=>W(t,Ge))&&(e.people===!0||e.people===!1)&&(e.priority===!0||e.priority===!1),In=(e,t)=>{if(!e||!("op"in e)||!("result"in e)||t!==void 0&&e.op!==t)return!1;if(e.op==="list")return fi(e.result);if(e.op==="get")return Si(e.result);if(e.op==="filters")return Ti(e.result);return!1},mr=({envelope:e,nextId:t,send:r})=>{let s=async(n)=>{let i=await r({...e,type:"tracker",id:t(),payload:n});if(!In(i,n.op))throw new f("HOST_REJECTED","Host did not return tracker data.");return i};return{list:async(n={})=>{let i=await s({op:"list",options:ri(n)});if(i.op!=="list")throw new f("HOST_REJECTED","Host did not return tracker items.");return i.result},get:async(n)=>{let i=await s({op:"get",id:Tr(n,ct,"Item id")});if(i.op!=="get")throw new f("HOST_REJECTED","Host did not return the tracker item.");return i.result},filters:async()=>{let n=await s({op:"filters"});if(n.op!=="filters")throw new f("HOST_REJECTED","Host did not return tracker filters.");return n.result}}};var Cn=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),mi=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s",xn=()=>Promise.reject(new f("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),_t=()=>Promise.reject(new f("BAD_PATH",`File path must be 1 to ${nt} characters without NUL or backslash.`)),Et=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new f("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},I=(e)=>(e.value+=1,`oc-${e.value}`),Ar=(e={})=>{let t=e.target??("window"in globalThis?window:null);if(!t)throw new f("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let r=e.acceptSource??((o)=>o===t.parent),s=e.requestTimeoutMs??Qt,n=e.trackerTimeoutMs??rr,i=new Set,c=new Set,l=new Set,p=new Set,_=new Set,u=new Set,S=new Set,y=new Set,d=new Set,m=new Set,M=new Set,C=new Set,x=[],b=null,N=null,k=new Set,Ee=new Set,fe=null,ne=null,oe=!1,ce=new Map,q=new Map,Y=new Map,H=!1,T={value:0},A=null,le=null,we=!1,ve=!1,Jr=null,Yr=(o)=>{if(!o)return null;return{sessionId:o.id,phase:o.busy?"started":"completed"}},z=(o)=>{t.parent.postMessage(o,"*")},Qr=()=>{if(H||t.parent===t||C.size===0||A?.features?.lateGenerateResults!==!0)return;z({channel:R,v:g,type:"generate-late-listen"})},U=(o,a)=>{for(let h of o)try{h(a)}catch(O){console.error(O)}},Zr=(o)=>{if(!(o instanceof MessageEvent))return;if(!r(o.source))return;let a=_r(o.data);if(!a)return;if(a.type==="workspace"){let O=q.get(a.payload.subscriptionId);if(O)U([O],a.payload.snapshot);return}if(a.type==="shells"){let O=Y.get(a.payload.subscriptionId);if(O)U([O],a.payload.snapshot);return}if(a.type==="knowledge"||a.type==="workflow-runs")return Pt.push(a);if(a.type==="opencode-plugin-options")return Nt.push(a);if(a.type==="microphone-audio"||a.type==="microphone-ended"){kt.handleMessage(a);return}if(a.type==="ready"){if(A=a.payload,le=Yr(a.payload.session),Mt.onReady(a.payload.features?.pageDirtyGuard===!0),U(i,a.payload),U(c,a.payload.directory),U(l,a.payload.session),le)U(p,le);if(U(_,a.payload.connection),U(u,a.payload.settings),U(S,a.payload.item),a.payload.block)U(y,a.payload.block);Qr();return}if(a.type==="service-event"){U(d,a.payload);return}if(a.type==="generate-late"){if(C.size===0)x.push(a.payload);else U(C,a.payload);return}if(a.type==="directory"){if(A)A={...A,directory:a.payload.directory};U(c,a.payload.directory);return}if(a.type==="session"){if(A)A={...A,session:a.payload.session};if(!a.payload.session)le=null;else if(le?.sessionId!==a.payload.session.id)le=Yr(a.payload.session);U(l,a.payload.session);return}if(a.type==="session-lifecycle"){le=a.payload,U(p,a.payload);return}if(a.type==="connection"){if(A)A={...A,connection:a.payload.connection};U(_,a.payload.connection);return}if(a.type==="settings"){if(A)A={...A,settings:a.payload.settings};U(u,a.payload.settings);return}if(a.type==="item"){if(A)A={...A,item:a.payload.item};U(S,a.payload.item);let O=o.ports[0];O?.postMessage(null),O?.close();return}if(a.type==="status-control-event"){U(m,a.payload);return}if(a.type==="popover-closed"){U(M,a.payload);return}if(a.type==="action"){let O=(P)=>{if(!H)z({channel:R,v:g,type:"action-result",id:a.id,payload:P})},v=N;if(!v){O({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>v(a.payload)).then(()=>O({ok:!0}),(P)=>{let j=(P instanceof Error?P.message:String(P)).trim();O({ok:!1,error:(j||"Action failed.").slice(0,De)})});return}if(a.type==="file-open"){let O=a.payload;if(ne&&go(ne,O))return;ne=O,U(k,a.payload);return}if(a.type==="file-saved"){U(Ee,a.payload.version);return}if(a.type==="file-snapshot"){let O=(j)=>{if(!H)z({channel:R,v:g,type:"file-snapshot-result",id:a.id,payload:j})},v=(j)=>O({error:(j.trim()||"Could not read the edited file.").slice(0,De)}),P=fe;if(!P){v("This extension does not edit files.");return}Promise.resolve().then(()=>P(a.payload.purpose)).then((j)=>{if(Gt(j)>Ye){v(`The file is over ${Ye} ${"bytes"in j?"bytes":"characters"}.`);return}if(j.version.length>Qe){v(`The snapshot version is over ${Qe} characters.`);return}O({snapshot:"bytes"in j?{bytes:j.bytes,version:j.version}:{content:j.content,version:j.version}})},(j)=>v(j instanceof Error?j.message:String(j)));return}if(a.type==="resolve"){let O=(P)=>{z({channel:R,v:g,type:"resolve-result",id:a.id,payload:P})},v=b;if(!v){O({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>v(a.payload)).then((P)=>O({item:P?he(P):null}),(P)=>{let j=(P instanceof Error?P.message:String(P)).trim();O({error:(j||"Command failed.").slice(0,De)})});return}let h=ce.get(a.id);if(!h)return;if(clearTimeout(h.timer),ce.delete(a.id),a.ok){h.resolve(a.payload);return}h.reject(new f(a.code,a.error))},F=(o,a=s)=>{if(H||t.parent===t)return Promise.reject(new f("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((h,O)=>{let v=setTimeout(()=>{ce.delete(o.id),O(new f("HOST_TIMEOUT","Host did not answer in time."))},a);ce.set(o.id,{resolve:h,reject:O,timer:v}),z(o)})},B=(o)=>F(o).then(()=>{return}),w={channel:R,v:g},Be=(o)=>{if(!H&&t.parent!==t)z(o)},Mt=jo({envelope:w,canPost:()=>!H&&t.parent!==t,hasReady:()=>A!==null,isSupported:()=>A?.features?.pageDirtyGuard===!0,post:Be}),eo=()=>Be({...w,type:"file-save"}),kt=_o({isEnabled:()=>A?.features?.microphone===!0,envelope:w,nextId:()=>I(T),send:F,postClose:()=>{if(!H&&t.parent!==t)z({...w,type:"microphone-close",id:I(T)})}}),to=(o)=>{if(!Cn(o)||!mi(o))return;o.preventDefault(),eo()},ro=(o)=>{if(!Cn(o)||o.key!=="Escape"||A?.surface!=="popover"||!A.popover)return;o.preventDefault(),io(A.popover.id,"escape").catch(()=>{return})},je=()=>{let o=A?.surface==="popover"?A.popover:void 0;if(!o)return;let a=we||ve;if(Jr===a)return;Jr=a,ao(o.id,a).catch(()=>{return})},Ke=()=>{if(A?.surface!=="popover"||we)return;we=!0,je()},oo=(o)=>{if(A?.surface!=="popover"||o.relatedTarget!==null||!we)return;we=!1,je()},no=()=>{if(A?.surface!=="popover"||ve)return;ve=!0,je()},so=()=>{if(A?.surface!=="popover"||!ve)return;ve=!1,je()},Ut=async(o,a)=>{if(o.kind!=="projects")L(o.projectId);let h=I(T);q.set(h,a);try{await B({...w,type:"workspace-subscribe",id:I(T),payload:{subscriptionId:h,query:o}})}catch(O){if(q.delete(h),!H)z({...w,type:"workspace-unsubscribe",id:I(T),payload:{subscriptionId:h}});throw O}return()=>{if(!q.delete(h)||H)return;z({...w,type:"workspace-unsubscribe",id:I(T),payload:{subscriptionId:h}})}},xs=async(o,a)=>{if(o.kind==="session")L(o.sessionId);if(o.kind==="project")L(o.projectId);let h=I(T);Y.set(h,a);try{await B({...w,type:"shells-subscribe",id:I(T),payload:{subscriptionId:h,scope:o}})}catch(O){if(Y.delete(h),!H)z({...w,type:"shells-unsubscribe",id:I(T),payload:{subscriptionId:h}});throw O}return()=>{if(!Y.delete(h)||H)return;z({...w,type:"shells-unsubscribe",id:I(T),payload:{subscriptionId:h}})}},We=async(o)=>{if("key"in o&&(o.key.length===0||o.key.length>vt))throw new f("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(o.op==="set"&&!Me(o.value))throw new f("HOST_REJECTED","Storage values must be JSON.");if(o.op==="set"&&new TextEncoder().encode(JSON.stringify(o.value)).length>Lt)throw new f("HOST_REJECTED","Storage value exceeds 64 KiB.");if(o.scope==="device"&&A?.features?.deviceStorage!==!0)throw new f("UNSUPPORTED","This host does not support device storage.");let a=await F({...w,type:"storage",id:I(T),payload:o});if(!a||!("storage"in a)||a.op!==o.op)throw new f("HOST_REJECTED","Host did not return storage data.");return a},io=(o,a)=>A?.features?.popovers!==!0&&!(A?.surface==="popover"&&A.popover?.id===o)?Promise.reject(new f("UNSUPPORTED","This host does not support popovers.")):B({...w,type:"popover-close",id:I(T),payload:a?{id:o,reason:a}:{id:o}}),ao=(o,a)=>A?.features?.popovers!==!0&&!(A?.surface==="popover"&&A.popover?.id===o)?Promise.reject(new f("UNSUPPORTED","This host does not support popovers.")):B({...w,type:"popover-anchor",id:I(T),payload:{id:o,active:a}}),Pt=hn({send:F,post:z,emit:U,nextId:()=>I(T),isDisposed:()=>H}),Nt=vo({send:F,emit:U,nextId:()=>I(T),refuse:(o,a)=>Promise.reject(new f(o,a)),hostSupportsOptions:()=>A?.features?.opencodePluginOptions===!0});return t.addEventListener("message",Zr),z({...w,type:"hello"}),t.addEventListener("keydown",ro,!0),t.addEventListener("pointerover",Ke),t.addEventListener("pointermove",Ke),t.addEventListener("pointerout",oo),t.addEventListener("focus",no),t.addEventListener("blur",so),{onAction:(o)=>(N=o,()=>{if(N===o)N=null}),...fn(F,()=>I(T),L,(o)=>Promise.reject(new f("HOST_REJECTED",o))),onProjects:(o)=>Ut({kind:"projects"},(a)=>{if(a.kind==="projects")o(a)}),onWorktrees:(o,a)=>Ut({kind:"worktrees",projectId:o},(h)=>{if(h.kind==="worktrees")a(h)}),onSessions:(o,a)=>Ut({kind:"sessions",projectId:o},(h)=>{if(h.kind==="sessions")a(h)}),onRunningShells:(o,a)=>xs(o,a),...Pt.calls,readShellOutput:async(o,a)=>{L(o,qe);let h=a?.cursor;if(h!==void 0&&(!Number.isInteger(h)||h<0))throw new f("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let O=a?.tailBytes;if(O!==void 0&&(!Number.isInteger(O)||O<1||O>ze))throw new f("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${ze}.`);let P=await F({...w,type:"shell-output",id:I(T),payload:{shellId:o,cursor:h,tailBytes:O}});if(!P||typeof P.output!=="string"||!Number.isFinite(P.cursor))throw new f("HOST_REJECTED","Host did not return shell output.");return P},stopShell:async(o)=>{if(L(o,qe),(await F({...w,type:"shell-stop",id:I(T),payload:{shellId:o}}))?.stopped!==!0)throw new f("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(o,a)=>{L(o),await B({...w,type:"open-session",id:I(T),payload:{sessionId:o,messageId:a?.messageId}})},storage:{get:async(o,a)=>{let h=Et(a),O={op:"get",key:o};if(h)O.scope=h;let v=await We(O);return v.op==="get"&&v.found?v.value:void 0},set:async(o,a,h)=>{let O=Et(h),v={op:"set",key:o,value:a};if(O)v.scope=O;await We(v)},delete:async(o,a)=>{let h=Et(a),O={op:"delete",key:o};if(h)O.scope=h;await We(O)},keys:async(o)=>{let a=Et(o),h={op:"keys"};if(a)h.scope=a;let O=await We(h);if(O.op!=="keys")throw new f("HOST_REJECTED","Expected storage keys.");return O.keys}},...Lo(i,()=>A),onDirectory:(o)=>{if(c.add(o),A)o(A.directory);return()=>{c.delete(o)}},onSession:(o)=>{if(l.add(o),A)o(A.session);return()=>{l.delete(o)}},onSessionLifecycle:(o)=>{if(p.add(o),le)o(le);return()=>{p.delete(o)}},onConnection:(o)=>{if(_.add(o),A)o(A.connection);return()=>{_.delete(o)}},onSettings:(o)=>{if(u.add(o),A)o(A.settings);return()=>{u.delete(o)}},onItem:(o)=>{if(S.add(o),A)o(A.item);return()=>{S.delete(o)}},onBlock:(o)=>{if(y.add(o),A?.block)o(A.block);return()=>{y.delete(o)}},onServiceEvent:(o)=>(d.add(o),()=>{d.delete(o)}),onStatusControl:(o)=>(m.add(o),()=>{m.delete(o)}),onPopoverClosed:(o)=>(M.add(o),()=>{M.delete(o)}),setStatusControls:(o)=>{if(A?.features?.statusControls!==!0)return Promise.reject(new f("UNSUPPORTED","This host does not support status controls."));if(!mo(o))return Promise.reject(new f("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return B({...w,type:"status-controls",id:I(T),payload:{controls:o}})},openPopover:(o)=>{if(A?.features?.popovers!==!0)return Promise.reject(new f("UNSUPPORTED","This host does not support popovers."));if(!Kt(o))return Promise.reject(new f("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return B({...w,type:"popover-open",id:I(T),payload:o})},closePopover:io,setPopoverAnchorActive:ao,onResolve:(o)=>(b=o,()=>{if(b===o)b=null}),toast:(o)=>{let a=o.message.trim();if(!a||a.length>tt)return Promise.reject(new f("HOST_REJECTED",`Toast message must contain 1 to ${tt} characters.`));if(o.copy&&o.copy!==!0&&(!o.copy.text.length||o.copy.text.length>rt))return Promise.reject(new f("HOST_REJECTED",`Toast copy text must contain 1 to ${rt} characters.`));return B({channel:R,v:g,type:"toast",id:I(T),payload:{...o,message:a}})},openUrl:(o)=>B({channel:R,v:g,type:"open-url",id:I(T),payload:{url:o}}),...Vo(B,()=>I(T),(o)=>Promise.reject(new f("HOST_REJECTED",o))),answerBlock:(o)=>B({channel:R,v:g,type:"block-answer",id:I(T),payload:{text:o.trim().slice(0,zt)}}),writeClipboard:(o)=>B({channel:R,v:g,type:"clipboard-write",id:I(T),payload:{text:o}}),compose:(o)=>B({channel:R,v:g,type:"compose",id:I(T),payload:o}),attach:(o)=>B({channel:R,v:g,type:"attach",id:I(T),payload:he(o)}),startSession:async(o)=>{if(o.projectId!==void 0)L(o.projectId);let a=o.worktree;if(a&&a!==!0)if(a.kind==="existing")L(a.directory);else{if(a.name!==void 0)L(a.name,200);if(a.baseBranch!==void 0)L(a.baseBranch,200)}let h=await F({channel:R,v:g,type:"start-session",id:I(T),payload:or(o)},e.requestTimeoutMs??180000);if(!Jt(h))throw new f("HOST_REJECTED","Host did not return a session.");return h},prompt:(o)=>F({channel:R,v:g,type:"prompt",id:I(T),payload:nr(o)}).then((a)=>{if(!Yt(a))throw new f("HOST_REJECTED","Host did not return a prompt result.");return a}),...dn(B,()=>I(T),(o,a)=>Promise.reject(new f(o,a)),()=>A?.features?.sessionLinks===!0),...bo(F,()=>I(T),(o,a)=>Promise.reject(new f(o,a)),()=>A?.features?.modelPicker===!0),...ko(F,()=>I(T),(o,a)=>Promise.reject(new f(o,a)),()=>A?.features?.notify===!0),...ho(B,()=>I(T),(o,a)=>Promise.reject(new f(o,a)),()=>A?.features?.statusSummary===!0?A.statusScope:void 0),...Nt.calls,close:()=>B({channel:R,v:g,type:"close",id:I(T)}),oauthStart:()=>B({channel:R,v:g,type:"oauth-start",id:I(T)}),oauthDisconnect:()=>B({channel:R,v:g,type:"oauth-disconnect",id:I(T)}),request:(o)=>($e(o.path)?F({channel:R,v:g,type:"request",id:I(T),payload:o}):xn()).then((a)=>{if(!dt(a))throw new f("HOST_REJECTED","Host request result was empty.");return a}),serviceRequest:_n(F,()=>I(T),(o,a)=>Promise.reject(new f(o,a)),xn,()=>A?.features?.serviceBytes===!0),serviceStatus:()=>F({channel:R,v:g,type:"service-status",id:I(T)}).then((o)=>{if(!ar(o))throw new f("HOST_REJECTED","Host did not return service status.");return o}),tracker:mr({envelope:w,nextId:()=>I(T),send:(o)=>F(o,n)}),readFile:(o)=>(ke(o)?F({channel:R,v:g,type:"file-read",id:I(T),payload:{path:o}}):_t()).then((a)=>{if(!cr(a))throw new f("HOST_REJECTED","Host did not return file content.");return a}),writeFile:(o,a)=>{if(!ke(o))return _t();if(a.length>st)return Promise.reject(new f("FILE_TOO_LARGE",`Content is over ${st} characters.`));return F({channel:R,v:g,type:"file-write",id:I(T),payload:{path:o,content:a}}).then((h)=>{if(!lr(h))throw new f("HOST_REJECTED","Host did not confirm the write.");return h})},listDir:(o)=>(ke(o)?F({channel:R,v:g,type:"file-list",id:I(T),payload:{path:o}}):_t()).then((a)=>{if(!dr(a))throw new f("HOST_REJECTED","Host did not return directory entries.");return a}),stat:(o)=>(ke(o)?F({channel:R,v:g,type:"file-stat",id:I(T),payload:{path:o}}):_t()).then((a)=>{if(!ur(a))throw new f("HOST_REJECTED","Host did not return file status.");return a}),generate:(o)=>{let a=o.prompt.trim(),h=o.system?.trim();if(a.length===0||a.length>it)return Promise.reject(new f("HOST_REJECTED",`Prompt must be 1 to ${it} characters.`));if(h!==void 0&&(h.length===0||h.length>at))return Promise.reject(new f("HOST_REJECTED",`System prompt must be 1 to ${at} characters.`));let O=o.maxOutputTokens===void 0?void 0:Math.min(Zt,Math.max(1,Math.floor(o.maxOutputTokens)));if(O!==void 0&&!Number.isFinite(O))return Promise.reject(new f("HOST_REJECTED","maxOutputTokens must be a number."));let v={prompt:a};if(h!==void 0)v.system=h;if(O!==void 0)v.maxOutputTokens=O;return F({channel:R,v:g,type:"generate",id:I(T),payload:v},e.requestTimeoutMs??er).then((P)=>{if(!pr(P))throw new f("HOST_REJECTED","Host did not return generated text.");return P})},onLateGenerateResult:(o)=>{C.add(o);for(let a of x.splice(0))U([o],a);return Qr(),()=>{C.delete(o)}},openMicrophone:kt.open,setBadge:(o)=>B({channel:R,v:g,type:"badge",id:I(T),payload:{count:sr(o)}}),setHeight:(o)=>B({channel:R,v:g,type:"resize",id:I(T),payload:{height:ir(o)}}),onFileOpen:(o)=>{if(k.add(o),!oe)oe=!0,t.addEventListener("keydown",to,!0);if(ne)o(ne);return()=>{k.delete(o)}},onFileSnapshot:(o)=>(fe=o,()=>{if(fe===o)fe=null}),onFileSaved:(o)=>(Ee.add(o),()=>{Ee.delete(o)}),reportFileChange:(o)=>Be({...w,type:"file-change",payload:{dirty:o.dirty,edited:o.edited}}),requestFileSave:eo,reportFileUnsupported:()=>Be({...w,type:"file-unsupported"}),reportPageDirty:Mt.report,dispose:()=>{Mt.dispose();for(let o of q.keys())z({...w,type:"workspace-unsubscribe",id:I(T),payload:{subscriptionId:o}});q.clear();for(let o of Y.keys())z({...w,type:"shells-unsubscribe",id:I(T),payload:{subscriptionId:o}});if(Y.clear(),Pt.dispose(),Nt.dispose(),kt.release(),H=!0,b=null,N=null,fe=null,k.clear(),Ee.clear(),oe)t.removeEventListener("keydown",to,!0);t.removeEventListener("message",Zr),t.removeEventListener("keydown",ro,!0),t.removeEventListener("pointerover",Ke),t.removeEventListener("pointermove",Ke),t.removeEventListener("pointerout",oo),t.removeEventListener("focus",no),t.removeEventListener("blur",so);for(let o of ce.values())clearTimeout(o.timer),o.reject(new f("HOST_UNAVAILABLE","Host client was disposed."));ce.clear(),i.clear(),c.clear(),l.clear(),p.clear(),_.clear(),u.clear(),S.clear(),y.clear(),d.clear(),m.clear(),M.clear(),C.clear(),x.length=0}}};var bn=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var Sl=new Set(bn);var Mn=["none","agent","user"];var hl=new Set(Mn);var Ai=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],hi=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],kn=(e,t)=>{t.style.colorScheme=e.mode;for(let[r,s]of Ai)t.style.setProperty(r,e.tokens[s]);for(let[r,s,n]of hi){let i=e.tokens[n]??"";t.style.setProperty(r,i),t.style.setProperty(s,i)}t.style.setProperty("font-family",e.tokens.font),t.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),t.style.setProperty("line-height","1.45"),t.style.setProperty("color",e.tokens.foreground)},hr=(e,t)=>{if(kn(e.theme,t),t.dataset)t.dataset.ocSurface=e.surface,t.dataset.ocTheme=e.theme.mode};var Oi={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},D=(e,t)=>`var(--${e}, var(--oc-${Oi[e]}, ${t}))`,pe=D("surface-background","transparent"),St=D("surface-elevated","transparent"),Pe=D("surface-elevated-foreground","inherit"),re=D("surface-foreground","inherit"),X=D("surface-muted-foreground","gray"),Ri=D("surface-muted","transparent"),Re=D("interactive-border","currentColor"),Q=D("interactive-hover","transparent"),ge=D("interactive-active","transparent"),Or=D("interactive-selection","transparent"),Rr=D("interactive-selection-foreground","inherit"),ue=D("primary","currentColor"),gr=D("primary-text","inherit"),yr=D("error-text","inherit"),gi=D("font-sans","inherit"),Ir=D("font-mono","monospace"),wn=D("radius","9px"),Cr=`calc(${wn} - 2px)`,Un=`calc(${wn} - 4px)`,V=(e,t,r="transparent")=>`color-mix(in srgb, ${e} ${t}%, ${r})`,Pn=`background-image: linear-gradient(${Q}, ${Q});`,xr=(e,t="0.5px")=>`box-shadow: inset 0 0 0 ${t} ${e}, var(--oc-sdk-field-lift);`,br="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",Nn="box-shadow: var(--oc-sdk-lit);",Mr=`inset 0 0.5px 0 0 ${V(re,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,yi=`
:root {
  --oc-sdk-edge: ${V(re,16)};
  --oc-sdk-field-bg: ${St};
  --oc-sdk-raised-bg: ${pe};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${V(re,14)};
  --oc-sdk-field-bg: ${V(pe,50,St)};
  --oc-sdk-raised-bg: ${St};
  --oc-sdk-field-lift: ${Mr};
  --oc-sdk-raised-lift: ${Mr};
  --oc-sdk-lit: ${Mr};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,ft=(e)=>{let t=D(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${t}; --oc-sdk-tone-text: ${D(`${e}-text`,"inherit")}; }`},E=(e)=>`calc(${e}rem / 14)`,Ii=`
.oc-sdk { box-sizing: border-box; font-size: 0.875rem; line-height: 1.45; }
.oc-sdk *, .oc-sdk *::before, .oc-sdk *::after { box-sizing: border-box; }
/* :where() keeps the reset at zero specificity so every primitive class below overrides it. */
:where(.oc-sdk) :where(button, input, textarea), :where(button.oc-sdk, input.oc-sdk, textarea.oc-sdk) { font: inherit; color: inherit; margin: 0; }
:where(.oc-sdk) :where(button), :where(button.oc-sdk) { cursor: pointer; background: none; border: 0; padding: 0; }
.oc-sdk button:disabled, button.oc-sdk:disabled, .oc-sdk[aria-disabled="true"], .oc-sdk [aria-disabled="true"] { opacity: .5; pointer-events: none; }

.oc-sdk-btn { display: inline-flex; align-items: center; justify-content: center; gap: ${E(8)}; height: ${E(32)}; padding: 0 ${E(12)}; border: 1px solid transparent; font-size: 0.875rem; font-weight: 500; line-height: 1; white-space: nowrap; }
.oc-sdk-btn[data-size="sm"] { gap: ${E(6)}; height: ${E(28)}; padding: 0 ${E(10)}; font-size: 0.8125rem; }
.oc-sdk-btn[data-size="xs"] { gap: ${E(4)}; height: ${E(24)}; padding: 0 ${E(8)}; font-size: 0.75rem; }
.oc-sdk-btn[data-loading="true"] { opacity: .5; pointer-events: none; }
.oc-sdk-btn > .oc-sdk-spinner-ring { width: ${E(14)}; height: ${E(14)}; }

.oc-sdk-field { display: flex; flex-direction: column; gap: ${E(4)}; min-width: 0; }
.oc-sdk-field-label { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-field-note { font-size: 0.75rem; }
.oc-sdk-input { display: block; width: 100%; min-width: 0; height: ${E(32)}; padding: 0 ${E(10)}; border: 0; font-size: 0.875rem; line-height: 1.45; appearance: none; }
textarea.oc-sdk-input { height: auto; padding: ${E(8)} ${E(10)}; resize: vertical; }

.oc-sdk-search { position: relative; min-width: 0; }
.oc-sdk-search .oc-sdk-input { padding-left: ${E(34)}; padding-right: ${E(34)}; }
.oc-sdk-search-icon { position: absolute; left: ${E(11)}; top: 50%; transform: translateY(-50%); pointer-events: none; }
.oc-sdk-search-clear { position: absolute; right: ${E(6)}; top: 50%; transform: translateY(-50%); display: none; align-items: center; justify-content: center; width: ${E(24)}; height: ${E(24)}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-clear { display: inline-flex; }

.oc-sdk-select { position: relative; display: flex; flex-direction: column; gap: ${E(4)}; min-width: 0; }
.oc-sdk-trigger { display: inline-flex; align-items: center; gap: ${E(6)}; align-self: flex-start; width: auto; max-width: 100%; min-width: 0; height: ${E(28)}; padding: 0 ${E(10)}; border: 1px solid transparent; font-size: 0.8125rem; text-align: left; }
.oc-sdk-trigger-value { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-trigger-chevron { flex: 0 0 auto; }
.oc-sdk-popup { position: fixed; z-index: 50; display: flex; flex-direction: column; gap: ${E(2)}; min-width: ${E(160)}; max-width: calc(100vw - ${E(16)}); max-height: min(${E(320)}, calc(100vh - ${E(16)})); overflow: auto; padding: ${E(4)}; border: 1px solid transparent; }
.oc-sdk-popup-search { flex: 0 0 auto; padding: ${E(2)} ${E(2)} ${E(4)}; }
.oc-sdk-popup-search .oc-sdk-input { height: ${E(28)}; font-size: 0.8125rem; }
.oc-sdk-option { display: flex; align-items: center; gap: ${E(8)}; width: 100%; padding: ${E(6)} ${E(8)}; font-size: 0.8125rem; text-align: left; }
.oc-sdk-option-label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-option-hint { flex: 0 0 auto; font-size: 0.75rem; }
.oc-sdk-option-check { flex: 0 0 auto; display: inline-flex; width: ${E(14)}; visibility: hidden; }
.oc-sdk-option[aria-selected="true"] > .oc-sdk-option-check { visibility: visible; }
.oc-sdk-popup-empty { padding: ${E(8)}; font-size: 0.8125rem; }

.oc-sdk-check { display: inline-flex; align-items: flex-start; gap: ${E(8)}; width: 100%; text-align: left; }
.oc-sdk-check-box { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; width: ${E(14)}; height: ${E(14)}; margin-top: ${E(3)}; border: 1px solid transparent; }
.oc-sdk-check-box > svg { display: none; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box > svg { display: block; }
.oc-sdk-check-thumb { flex: 0 0 auto; position: relative; width: ${E(36)}; height: ${E(20)}; --oc-sdk-thumb-travel: ${E(16)}; }
.oc-sdk-check-thumb::after { content: ""; position: absolute; top: ${E(2)}; left: ${E(2)}; width: ${E(16)}; height: ${E(16)}; }
.oc-sdk-check-text { display: flex; flex-direction: column; min-width: 0; }
.oc-sdk-check-label { font-size: 0.875rem; }
.oc-sdk-check-desc { font-size: 0.75rem; }

.oc-sdk-tabs { display: inline-flex; gap: ${E(2)}; padding: ${E(2)}; max-width: 100%; overflow: auto; }
.oc-sdk-tab { display: inline-flex; align-items: center; gap: ${E(6)}; height: ${E(28)}; padding: 0 ${E(10)}; border: 1px solid transparent; font-size: 0.8125rem; font-weight: 500; white-space: nowrap; }
.oc-sdk-tab-count { font-size: 0.75rem; font-variant-numeric: tabular-nums; }

.oc-sdk-badge { display: inline-flex; align-items: center; padding: ${E(1)} ${E(6)}; font-size: ${E(11)}; font-weight: 500; line-height: ${E(16)}; white-space: nowrap; }

.oc-sdk-list { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.oc-sdk-row { display: flex; align-items: center; gap: ${E(8)}; width: 100%; padding: ${E(6)} ${E(8)}; text-align: left; }
.oc-sdk-row-lead { flex: 0 0 auto; width: ${E(64)}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; }
.oc-sdk-row-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-row-sub { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-meta { flex: 0 0 auto; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-list-empty { padding: ${E(16)} ${E(8)}; text-align: center; font-size: 0.8125rem; }

.oc-sdk-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: ${E(4)}; padding: ${E(40)} ${E(16)}; text-align: center; }
.oc-sdk-empty-title { margin: 0; font-size: 0.8125rem; font-weight: 600; }
.oc-sdk-empty-body { margin: 0; max-width: 32rem; font-size: 0.8125rem; }
.oc-sdk-empty-action { margin-top: ${E(12)}; }

@keyframes oc-sdk-spin { to { transform: rotate(360deg); } }
.oc-sdk-spinner { display: inline-flex; align-items: center; gap: ${E(8)}; font-size: 0.8125rem; }
.oc-sdk-spinner-ring { width: ${E(16)}; height: ${E(16)}; border: 2px solid transparent; animation: oc-sdk-spin .8s linear infinite; }
.oc-sdk-spinner[data-size="sm"] .oc-sdk-spinner-ring { width: ${E(12)}; height: ${E(12)}; }

.oc-sdk-banner { display: flex; align-items: flex-start; gap: ${E(12)}; padding: ${E(8)} ${E(12)}; border: 1px solid transparent; }
.oc-sdk-banner-text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: ${E(2)}; }
.oc-sdk-banner-title { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-banner-body { font-size: 0.8125rem; }
.oc-sdk-banner-action { flex: 0 0 auto; }

.oc-sdk-separator { display: flex; align-items: center; gap: ${E(8)}; width: 100%; margin: ${E(8)} 0; font-size: 0.75rem; }
.oc-sdk-separator::before, .oc-sdk-separator::after { content: ""; flex: 1 1 auto; height: 1px; }
.oc-sdk-separator[data-labeled="false"]::after { display: none; }
.oc-sdk-popup > .oc-sdk-separator { margin: ${E(4)} 0; }

.oc-sdk-progress { display: flex; flex-direction: column; gap: ${E(4)}; min-width: 0; }
.oc-sdk-progress-label { display: flex; justify-content: space-between; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-progress-track { height: ${E(6)}; overflow: hidden; }
.oc-sdk-progress-fill { height: 100%; transform-origin: left; transition: transform 200ms ease-out; }
.oc-sdk-progress-value { display: inline-flex; align-items: center; gap: ${E(2)}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { font-weight: 600; }

.oc-sdk-menu { position: relative; display: inline-flex; }

.oc-sdk-text { white-space: pre-wrap; overflow-wrap: anywhere; }
.oc-sdk-text img { display: block; max-width: 100%; margin: ${E(8)} 0; }

/* Under a finger the controls reach the app's touch sizes: rows and options 44px like its sheets, every other
   control at least 36px. Inputs keep 16px text, below which iOS zooms the page on focus. */
@media (pointer: coarse) {
  .oc-sdk-btn, .oc-sdk-input { height: ${E(40)}; }
  .oc-sdk-btn[data-size="sm"], .oc-sdk-btn[data-size="xs"], .oc-sdk-trigger, .oc-sdk-tab, .oc-sdk-popup-search .oc-sdk-input { height: ${E(36)}; }
  .oc-sdk-input, .oc-sdk-popup-search .oc-sdk-input { font-size: max(16px, 0.875rem); }
  .oc-sdk-search-clear { width: ${E(36)}; height: ${E(36)}; right: 0; }
  .oc-sdk-row, .oc-sdk-option { min-height: ${E(44)}; }
  .oc-sdk-check { min-height: ${E(36)}; padding: ${E(8)} 0; }
}
`,vn=`${yi}
.oc-sdk { color: ${re}; font-family: ${gi}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${Pn} }
.oc-sdk-mono { font-family: ${Ir}; }
.oc-sdk-muted { color: ${X}; }
${ft("success")}${ft("warning")}${ft("error")}${ft("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${ue}; --oc-sdk-tone-text: ${gr}; }

.oc-sdk-btn { border-radius: ${Cr}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${Un}; }
.oc-sdk-btn[data-variant="default"] { color: ${gr}; background: ${V(ue,10,pe)}; border-color: ${V(ue,12)}; ${Nn} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${V(ue,16,pe)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${V(ue,22,pe)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${Ri}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${Q}, ${Q}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${ge}, ${ge}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${Pe}; ${br} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${Q}, ${Q}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${ge}, ${ge}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${Q}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${ge}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${D("status-error","red")}; color: ${yr}; background: ${V("var(--oc-sdk-tone)",7,pe)}; border-color: ${V("var(--oc-sdk-tone)",12)}; ${Nn} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${V("var(--oc-sdk-tone)",9,pe)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${V("var(--oc-sdk-tone)",11,pe)}; box-shadow: none; }

.oc-sdk-field-note { color: ${X}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${yr}; }
.oc-sdk-input { border-radius: ${Cr}; background: var(--oc-sdk-field-bg); color: ${Pe}; ${xr("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${X}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${Q}, ${Q}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${xr(V(re,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${xr(D("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${Ir}; }

.oc-sdk-search-icon { color: ${X}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${ue}; }
.oc-sdk-search-clear { border-radius: ${Un}; color: ${X}; }
.oc-sdk-search-clear:hover { background: ${Q}; color: ${re}; }

.oc-sdk-trigger { border-radius: ${Cr}; background: var(--oc-sdk-raised-bg); color: ${Pe}; ${br} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${Q}, ${Q}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${ge}, ${ge}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${X}; }
.oc-sdk-trigger-chevron { color: ${X}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${Pe}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${St}; background-clip: padding-box; color: ${Pe}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${Q}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${Or}; color: ${Rr}; }
.oc-sdk-option-check { color: ${re}; }
.oc-sdk-option[data-destructive="true"] { color: ${yr}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${V(D("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${X}; }
.oc-sdk-popup-empty { color: ${X}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${Re}; border-radius: 4px; color: ${re}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${V(re,60,Re)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${Re}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${pe}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${ue}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${Pn} }
.oc-sdk-check-desc { color: ${X}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${V(re,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${X}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${re}; }
.oc-sdk-tab[aria-selected="true"] { color: ${Rr}; background: ${Or}; border-color: ${Re}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${Pe}; background: var(--oc-sdk-raised-bg); ${br} }
.oc-sdk-tab-count { color: ${X}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${V(re,6)}; color: ${X}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${V("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${Q}; }
.oc-sdk-row[aria-selected="true"] { background: ${Or}; color: ${Rr}; }
.oc-sdk-row-lead { font-family: ${Ir}; color: ${X}; }
.oc-sdk-row-sub { color: ${X}; }
.oc-sdk-row-meta { color: ${X}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${X}; }

.oc-sdk-empty-body { color: ${X}; }

.oc-sdk-spinner { color: ${X}; }
.oc-sdk-spinner-ring { border-color: ${Re}; border-top-color: ${ue}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${V("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${X}; }

.oc-sdk-separator { color: ${X}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${V(Re,40)}; }

.oc-sdk-progress-label { color: ${X}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${V(re,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${ue}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${D("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${D("success-text","inherit")}; }

.oc-sdk-text a { color: ${gr}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${V(Re,60)}; }
`,J=`
${wt}
${Ii}
${vn}`;var G,Gn,ki,Te,Pr,It,$n,Rt,Hn,wr,Nr,Ui,Ve=Symbol.for("pv"),Xn={},Ct=[],Pi=/^m(i|n|o|s|text|space)$/,vr=Array.isArray,Ni=Ct.slice,Ie=Object.assign;function ye(e){e&&e.parentNode&&e.remove()}function Ur(e,t,r,s,n){var i={type:e,props:t,key:r,ref:s,__k:null,__:null,__b:0,__e:null,__c:null,constructor:Ve,__v:n||++Gn,__i:-1,__u:0};return!n&&G.vnode&&G.vnode(i),i}function Lr(e){return e.children}function gt(e,t){this.props=e,this.context=t,this.__g=0}function me(e,t){if(t==null)return e.__&&me(e.__,e.__i+1);for(var r;t<e.__k.length;t++)if((r=e.__k[t])&&r.__e)return r.__e;return typeof e.type!="function"||e.props.__P?null:me(e)}function wi(e){var t,r=e.__v,s=r.__e,n=[],i=[],c=e.__P;c&&((t=Ie({constructor:Ve},r)).__v=r.__v+1,G.vnode&&G.vnode(t),Kn(c,t,r,e.__n,c.namespaceURI,32&r.__u?[s]:null,n,s||me(r),32&r.__u,i),t.__v=r.__v,t.__.__k[t.__i]=t,Gi(n,t,i),r.__=r.__e=null,t.__e!=s&&Vn(t))}function Vn(e){if((e=e.__)&&e.__c&&!e.props.__P)return e.__e=null,e.__k.some(function(t){return t&&(e.__e=t.__e)}),Vn(e)}function Ln(e){(8&e.__g||(e.__g|=8,Te.push(e),It++))&&Pr==G.debounceRendering||((Pr=G.debounceRendering)||queueMicrotask)(Fn)}function Fn(){try{for(var e,t=1;Te.length;)Te.length>t&&Te.sort($n),e=Te.shift(),t=Te.length,8&e.__g&&wi(e)}finally{(It=Te.length)&&(Pr||queueMicrotask)(Fn)}}function Bn(e,t,r,s,n,i,c,l,p,_,u){var S,y,d,m,M,C,x=s.__k||Ct,b=t.length;for(p=vi(r,t,x,p,b),S=0;S<b;S++)(d=r.__k[S])!=null&&(y=~d.__i&&x[d.__i]||Xn,d.__i=S,C=Kn(e,d,y,n,i,c,l,p,_,u),m=d.__e,(y.ref!=d.ref||8&y.__u)&&(y.ref&&Dr(y.ref,null,d,y),d.ref&&u.push(d.ref,d.__c||m,d)),M=M||m,4&d.__u?(p=jn(d,p,e,!y.__v),y.__e&&(y.__e=null)):typeof d.type=="function"&&C!==void 0?p=C:m&&(p=m.nextSibling),d.__u&=-21);return r.__e=M,p}function vi(e,t,r,s,n){var i,c,l,p,_,u,S,y,d,m=r.length,M=m,C=0,x=0,b=e.__k=Array(n);for(i=0;i<n;i++)(c=t[i])!=null&&typeof c!="boolean"&&typeof c!="function"?(typeof c!="object"||c.constructor===String?c=b[i]=Ur(null,c):vr(c)?c=b[i]=Ur(Lr,{children:c}):c.constructor===Ve&&c.__b?c=b[i]=Ur(c.type,c.props,c.key,c.ref,c.__v):b[i]=c,p=i+C,c.__=e,c.__b=e.__b+1,l=null,~(_=c.__i=Li(c,r,p,M))&&(M--,(l=r[_])&&(l.__u|=2)),l&&l.__v?(c.__u|=16,_==p-1?C--:_==p+1?C++:_!=p&&(_>p?C--:C++,x=1)):(~_||(n>m?C--:n<m&&C++),typeof c.type!="function"&&(c.__u|=4))):b[i]=null;if(x){for(u=[],S=[],i=0;i<n;i++)if((c=b[i])&&16&c.__u){for(C=0,y=u.length;C<y;)u[d=C+y>>1]<c.__i?C=d+1:y=d;u[C]=c.__i,S[i]=C+1}for(C=u.length;i--;)S[i]&&(S[i]==C?C--:b[i].__u|=4)}if(M)for(i=0;i<m;i++)!(l=r[i])||2&l.__u||(l.__e==s&&(s=me(l)),Gr(l,l));return s}function jn(e,t,r,s){var n,i,c,l;if(typeof e.type=="function"){if(e.props.__P)return t;if(n=e.__k)for(i=0;i<n.length;i++)n[i]&&(n[i].__=e,t=jn(n[i],t,r,!1));return t}for(t&&!t.parentNode&&(t=me(e))&&!t.parentNode&&(t=null),c=e.__e,l=t;l&&l.nodeType==8;)l=l.nextSibling;for(c!=l&&(!s&&r.moveBefore&&c.parentNode?r.moveBefore(c,t):r.insertBefore(c,t||null)),t=c;(t=t&&t.nextSibling)&&t.nodeType==8&&!t.data.startsWith("$s"););return t}function Li(e,t,r,s){var n,{key:i,type:c}=e,l=t[r],p=l&&!(2&l.__u);if(l===null&&i==null||p&&i==l.key&&c==l.type)return r;if(s>(p?1:0)){for(n=r-1;n>=0;n--)if((l=t[n])&&!(2&l.__u)&&i==l.key&&c==l.type)return n;for(n=r+1;n<t.length;n++)if((l=t[n])&&!(2&l.__u)&&i==l.key&&c==l.type)return n}return-1}function Dn(e,t,r){r==null&&(r=""),t[0]=="-"?e.setProperty(t,r):e[t]=r}function Ot(e,t,r,s,n){var i,c;if(t=="style")if(typeof r=="string")e.style.cssText=r;else{if(typeof s=="string"&&(e.style.cssText=s=""),s)for(t in s)r&&t in r||Dn(e.style,t);if(r)for(t in r)s&&r[t]==s[t]||Dn(e.style,t,r[t])}else if(t[0]=="o"&&t[1]=="n")typeof r!="function"&&(r=null),typeof s!="function"&&(s=null),(e.__e||(e.__e={}))[t]=r,r&&s||(c=Nr[t]||(Nr[t]=Di(t)),(e.__a||(e.__a={}))[t]=wr,i=t!=(t=t.replace(Hn,"$1")),(t=t.slice(2))[0]<"a"&&(t=t.toLowerCase()),r?e.addEventListener(t,c,i):e.removeEventListener(t,c,i));else{if(n=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{return void(e[t]=r==null?"":r)}catch(l){}if(typeof r=="function")return;r==null||r===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&r==1?"":r)}}function Di(e){return function(t){var r=this.__e;if(r){if(r=r[e],t[Rt]==null)t[Rt]=wr++;else if(t[Rt]<this.__a[e])return;return r(G.event?G.event(t):t)}}}function Kn(e,t,r,s,n,i,c,l,p,_){var u,S,y,d,m,M,C,x,b,N,k,Ee,fe,ne,oe,ce,q,Y,H=t.type;if(t.constructor!==Ve)return null;128&r.__u&&(p=32&r.__u,u=r.__c.__z)&&(t.__u|=p,S=i=[],u.nodeType==8?l=yt(u,i):i.push(u),l=i[0]||l),(u=G.__b)&&u(t);e:if(typeof H=="function"){y=c.length;try{if(x=t.props,b=(u=H.prototype)&&u.render,N=(u=H.contextType)&&s[u.__c],k=u?N?N.props.value:u.__:s,(d=r.__c)?(t.__c=d,2&d.__g&&(d.__g|=1)):(b?t.__c=d=new H(x,k):(t.__c=d=new gt(x,k),d.constructor=H,d.render=Hi),N&&N.sub(d),d.state||(d.state={}),d.__n=s,d.__g|=8,d.__h=[],d.__k=[]),b&&(d.__s||(d.__s=d.state),H.getDerivedStateFromProps&&(d.__s==d.state&&(d.__s=Ie({},d.__s)),Ie(d.__s,H.getDerivedStateFromProps(x,d.__s)))),m=d.props,M=d.state,d.__v=t,r.__c){if(x!==m&&b&&!H.getDerivedStateFromProps&&d.componentWillReceiveProps&&d.componentWillReceiveProps(x,k),t.__v==r.__v&&!(8&d.__g)||!(4&d.__g)&&d.shouldComponentUpdate&&d.shouldComponentUpdate(x,d.__s,k)===!1){t.__v!=r.__v&&(d.props=x,d.state=d.__s,d.__g&=-9),t.__e=r.__e,t.__k=r.__k,t.__k.some(function(T){T&&(T.__=t)}),Ct.push.apply(d.__h,d.__k),d.__k=[],d.__h.length&&c.push(d),l=me(r);break e}d.componentWillUpdate&&d.componentWillUpdate(x,d.__s,k),b&&d.componentDidUpdate&&d.__h.push(function(){d.componentDidUpdate(m,M,C)})}else b&&!H.getDerivedStateFromProps&&d.componentWillMount&&d.componentWillMount(),b&&d.componentDidMount&&d.__h.push(d.componentDidMount);d.context=k,d.props=x,d.__P=e,d.__g&=-5,Ee=G.__r,fe=b?25:0;do d.__g&=-9,Ee&&Ee(t),u=d.render(d.props,d.state=d.__s,d.context);while(8&d.__g&&++fe<25);b&&(Ct.push.apply(d.__h,d.__k),d.__k=[]),d.state=d.__s,d.getChildContext&&(s=Ie({},s,d.getChildContext())),b&&r.__c&&d.getSnapshotBeforeUpdate&&(C=d.getSnapshotBeforeUpdate(m,M)),ne=u&&u.type===Lr&&u.key==null?u.props.children:u,x.__P&&(u=l,n=(e=x.__P).namespaceURI,p=i=null,r.props&&r.props.__P!=e&&(r.__k.some(function(T){T&&Gr(T,T)}),r.__k=null),l=r.__k?me(r,0):null),l=Bn(e,vr(ne)?ne:[ne],t,r,s,n,i,c,l,p,_),x.__P&&(t.__e=null,l=u),t.__u&=-161,S&&S.some(ye),d.__h.length&&c.push(d),1&d.__g&&(d.__g&=-4)}catch(T){if(c.length=y,t.__v=null,p||i)if(T&&T.then){if(t.__u|=128|p,i){for(~(q=i.indexOf(l||void 0))||(q=i.length);(Y=i[q-1])&&Y.nodeType==8;)q--;for(;q<i.length;q++)if(Y=i[q])if(i[q]=null,oe){if(Y==ce)break}else{if(Y.nodeType!=8)break;Y.data.startsWith("$s")&&(ce=yt(oe=Y))}}if(!oe){for(;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;oe=l}(u=yt(oe=t.__c.__z||(t.__c.__z=oe)))?(t.__e=oe,l=u):t.__e=l,l=l&&l.nextSibling}else i&&i.some(ye);else t.__e=r.__e;t.__k||(t.__k=r.__k||[]),T&&T.then||Wn(t),G.__e(T,t,r)}}else l=t.__e=$i(r.__e,t,r,s,n,i,c,p,_,e);return(u=G.diffed)&&u(t),l}function yt(e,t){if(e&&e.nodeType==8&&e.data.startsWith("$s"))for(var r=1;e=e.nextSibling;){if(e.nodeType==8){if(e.data.startsWith("$s"))r++;else if(e.data.startsWith("/$s")&&!--r)return e}t&&t.push(e)}}function Wn(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some(Wn))}function Gi(e,t,r){for(var s=0;s<r.length;)Dr(r[s++],r[s++],r[s++]);G.__c&&G.__c(t,e),e.some(function(n){try{e=n.__h,n.__h=[],e.some(function(i){i.call(n)})}catch(i){G.__e(i,n.__v)}})}function $i(e,t,r,s,n,i,c,l,p,_){var u,S,y,d,m,M,C,x,b=r.props||Xn,{props:N,type:k}=t;if(k=="svg"?n="http://www.w3.org/2000/svg":k=="math"?n="http://www.w3.org/1998/Math/MathML":n||(n="http://www.w3.org/1999/xhtml"),i){for(u=0;u<i.length;u++)if((m=i[u])&&(k?m.localName==k:m.nodeType==3)){e=m,i[u]=null;break}}if(!e){if(x=_.ownerDocument||document,!k)return x.createTextNode(N);e=x.createElementNS(n,k,N.is?N:_),l&&(G.__m&&G.__m(t,i),l=!1),i=null}if(k){if(_=k=="template"&&e.content||e,i=k=="textarea"&&N.defaultValue!=null?null:i&&Ni.call(_.childNodes),!l&&i)for(b={},u=0;u<e.attributes.length;u++)b[(m=e.attributes[u]).name]=m.value;for(u in b)m=b[u],u=="dangerouslySetInnerHTML"?y=m:u=="children"||(u in N)||u=="value"&&("defaultValue"in N)||u=="checked"&&("defaultChecked"in N)||Ot(e,u,null,m,n);for(u in N)m=N[u],u=="children"?d=m:u=="dangerouslySetInnerHTML"?S=m:u=="value"?M=m:u=="checked"?C=m:l&&typeof m!="function"||b[u]===m||Ot(e,u,m,b[u],n);S?(l||y&&(S.__html==y.__html||S.__html==e.innerHTML)||(e.innerHTML=S.__html),t.__k=[]):(y&&(e.textContent=""),(k=="foreignObject"||n=="http://www.w3.org/1998/Math/MathML"&&Pi.test(k))&&(n="http://www.w3.org/1999/xhtml"),Bn(_,vr(d)?d:[d],t,r,s,n,i,c,i?i[0]:r.__k&&me(r,0),l,p),i&&i.some(ye)),l&&k!="textarea"||(u="value",k=="progress"&&M==null?e.removeAttribute(u):M==null||M===e[u]&&(k!="progress"||M)||Ot(e,u,M,b[u],n),u="checked",C!=null&&C!=e[u]&&Ot(e,u,C,b[u],n))}else b===N||l&&e.data==N||(e.data=N);return e}function Dr(e,t,r,s){try{typeof e=="function"?t?t.__x=e(t)||1:s&&(s=s.__c||s.__e)&&(t=s.__x)&&(s.__x=null,typeof t=="function"?t():e(null)):e.current=t}catch(n){G.__e(n,r)}}function Gr(e,t,r){var s,n,i,c;if(G.unmount&&G.unmount(e),!(s=e.ref)||s.current&&s.current!=e.__e||Dr(s,null,t,e),s=e.__c){if(s.componentWillUnmount)try{s.componentWillUnmount()}catch(l){G.__e(l,t)}s.__P=s.__n=null}if(s=e.__k)for(c=0;c<s.length;c++)s[c]&&Gr(s[c],t,typeof e.type!="function"||r&&!e.props.__P);!r&&(s=e.__c)&&(s=s.__z)&&(n=yt(s,i=[]))&&(s==e.__e&&i.some(ye),ye(n),ye(s)),r||ye(e.__e),e.__e=e.__c=e.__=null}function Hi(e,t,r){return this.constructor(e,r)}G={__e:function(e,t,r,s){for(var n,i,c;t=t.__;)if((n=t.__c)&&!(1&n.__g)){n.__g|=4;try{if((c=(i=n.constructor)&&i.getDerivedStateFromError)&&n.setState(i.getDerivedStateFromError(e)),n.componentDidCatch&&(n.componentDidCatch(e,s||{}),c=1),c&&8&n.__g)return void(n.__g|=2)}catch(l){e=l}}throw It=0,e}},Gn=0,ki=function(e){return e!=null&&e.constructor===Ve},gt.prototype.setState=function(e,t){var r=this.__s;r&&r!=this.state||(r=this.__s=Ie({},this.state)),typeof e=="function"&&(e=e(Ie({},r),this.props)),e&&(Ie(r,e),this.__v&&(t&&this.__k.push(t),Ln(this)))},gt.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),Ln(this))},gt.prototype.render=Lr,Te=[],It=0,$n=function(e,t){return e.__v.__b-t.__v.__b},Rt=Symbol(),Hn=/(PointerCapture)$|Capture$/i,wr=0,Nr={},Ui=0;var qn,se,$r,zn;var ns=[],Hr=[],K=G,{__b:Jn,__r:Yn,diffed:Qn,__c:Zn,unmount:es,__:ts}=K;function Xi(){var e;do{for(;e=Hr.shift();)try{Fe(e)}catch(r){K.__e(r,{__:(e=e.__P)&&e.__v})}for(;e=ns.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(Fe),t.__h.some(Xr),t.__h=[]}catch(r){t.__h=[],K.__e(r,e.__v)}}}while(Hr.length)}K.__b=function(e){se=null,Jn&&Jn(e)},K.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),ts&&ts(e,t)},K.__r=function(e){Yn&&Yn(e),qn=0;var t=(se=e.__c).__H;t&&($r==se?se.__h=[]:(t.__h.some(Fe),t.__h.some(Xr),qn=0),t.__h=[],t.__.some(function(r){r.__N&&(r.__=r.__N),r.u=r.__N=void 0})),$r=se},K.diffed=function(e){Qn&&Qn(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&os(ns.push(t)),t.__H.__.some(function(r){r.u&&(r.__H=r.u)})),$r=se=null},K.__c=function(e,t){t.some(function(r){try{r.__h.some(Fe),r.__h=r.__h.filter(function(s){return!s.__||Xr(s)})}catch(s){r.__h=[function(){throw s}]}}),Zn&&Zn(e,t)},K.unmount=function(e){es&&es(e);var t,r,s=e.__c;s&&s.__H&&(s.__H.__.some(function(n){try{if(n.__P&&n.__c){if(r===void 0){for(r=e.__;r&&(!r.__c||!r.__c.__P);)r=r.__;r=r&&r.__c}n.__P=r,os(Hr.push(n))}else Fe(n)}catch(i){t=i}}),s.__H=void 0,t&&K.__e(t,s.__v))};var rs=typeof requestAnimationFrame=="function";function Vi(e){var t,r=function(){clearTimeout(s),rs&&cancelAnimationFrame(t),setTimeout(e)},s=setTimeout(r,35);rs&&(t=requestAnimationFrame(r))}function os(e){e!=1&&zn==K.requestAnimationFrame||((zn=K.requestAnimationFrame)||Vi)(Xi)}function Fe(e){var t=se,r=e.__c;typeof r=="function"&&(e.__c=void 0,r()),se=t}function Xr(e){var t=se;e.__c=e.__(),se=t}var te=Ar(),Ce=null,ss=new Set;te.onReady((e)=>{Ce=e,hr(e,document.documentElement);for(let t of ss)t(e)});te.onItem((e)=>{if(!Ce||Ce.item===e)return;Ce={...Ce,item:e};for(let t of ss)t(Ce)});var is=()=>Ce;var Fi=/^[A-Za-z]{1,7}-\d+$/,as=25;var cs=(e)=>{if(typeof e!=="string")return null;let t=e.trim();if(!Fi.test(t))return null;if(t.slice(t.indexOf("-")+1).length>9)return null;return t.toUpperCase()};var Br=(e,t)=>{if(typeof e!=="string")return"";let r=e.replace(/\s+/g," ").trim();return r.length>t?`${r.slice(0,t-3).trimEnd()}...`:r};class Ae extends Error{}var Bi=9,ji=(e)=>{let t=[],r=[],s=[];for(let n of e.split(/[\s,;]+/).filter(Boolean)){let i=cs(n);if(i){if(!t.includes(i))t.push(i);continue}if(/^#?\d{1,9}$/.test(n)&&n.replace("#","").length<=Bi){let c=Number(n.replace("#",""));if(!r.includes(c))r.push(c);continue}s.push(n)}return{keys:t,numbers:r,words:s.join(" ")}},ls=(e,t,r)=>{let s=Br(e.replace(/["\\`]/g,""),t);return JSON.stringify(s||r)},ds="```",jr=(e)=>`${ds}openui-lang
${e}
${ds}`,Kr="The user asked for a Linear block.",Ki=(e)=>`${e.key} ${e.title.length>50?`${e.title.slice(0,47)}...`:e.title}`,us=async(e,t)=>{let r=await t.number(e);if(r.length===0)throw new Ae(`No issue numbered ${e} was found.`);if(r.length>1)throw new Ae(`${e} matches ${r.slice(0,4).map(Ki).join("; ")}. Type the full key.`);return r[0].key},ps=async(e,t,r)=>{let{keys:s,numbers:n,words:i}=ji(t);if(e==="linear-issue"){let c=s[0];if(!c&&n.length>0)c=await us(n[0],r);if(!c){let l=i.trim();if(!l)throw new Ae("Give an issue key, a number or some words, for example /linear-issue ENG-123.");let p=(await r.search(l))[0];if(!p)throw new Ae(`No issue matches "${Br(l,60)}". Try its key.`);c=p.key}return{id:`slash-issue-${c}`,title:`Card: ${c}`,text:`${Kr} Put exactly this block in your reply, unchanged, then carry on with what they wrote:

${jr(`root = Stack([card])
card = LinearIssue("${c}")`)}`}}if(e==="linear-list"||e==="linear-pick"){let c=[...s];for(let m of n){let M=await us(m,r);if(!c.includes(M))c.push(M)}let l=c.slice(0,as),p=e==="linear-pick",_=p?"LinearPickIssue":"LinearIssueList",u=p?ls(i,400,"Which issue?"):ls(i,160,"Linear issues"),S=p?"pick":"list";if(l.length>0){let m=JSON.stringify(l.join(","));return{id:`slash-${S}-${l.join("-")}`,title:p?`Pick: ${l.join(", ")}`:`List: ${l.length} ${l.length===1?"issue":"issues"}`,text:`${Kr} Put exactly this block in your reply, unchanged, then carry on with what they wrote:

${jr(`root = Stack([${S}])
${S} = ${_}(${u}, ${m})`)}`}}let y=p?"a question to choose one of some issues":"a list of issues",d=i.trim()?` The ${p?"question":"heading"} is ${u}.`:"";return{id:`slash-${S}-agent`,title:p?"Pick an issue":"List of issues",text:`${Kr} They want ${y}, and gave no keys.${d} Choose the real issues that fit what they are asking (from this conversation and your Linear context), then put a block like this in your reply, with the keys you chose in place of <keys>:

${jr(`root = Stack([${S}])
${S} = ${_}(${u}, "<keys, comma separated>")`)}

Use only keys you know exist. If none fit, say so instead of guessing.`}}throw new Ae(`This extension has no /${e.slice(0,40)} command.`)};var _s=(e,t)=>JSON.stringify({query:e,variables:t});class ie extends Error{kind;constructor(e,t){super(t);this.kind=e}}var ae=async(e,t)=>{let r;try{r=await te.request({method:"POST",path:"/graphql",body:_s(e,t)})}catch(n){if(n instanceof f){if(n.code==="DISCONNECTED"||n.code==="NO_INTEGRATION")throw new ie("disconnected","Linear is not connected.");throw new ie("network",n.message||"Could not reach Linear.")}throw new ie("network",n instanceof Error?n.message:"Could not reach Linear.")}let s;try{s=JSON.parse(r.body)}catch{throw new ie("network",`Linear answered with status ${r.status}.`)}if(r.status===401)throw new ie("disconnected","Linear sign-in expired.");if(s.errors?.length){let n=s.errors[0],i=n.extensions?.code==="RATELIMITED"||n.extensions?.type==="ratelimited";throw new ie(i?"rate-limited":"graphql",n.message)}if(!s.data)throw new ie("graphql","Linear returned no data.");return s.data};var Wi=(e)=>{let t=2166136261;for(let r=0;r<e.length;r+=1)t^=e.charCodeAt(r),t=Math.imul(t,16777619)>>>0;return t.toString(36)},xt=(e)=>e.replace(/\/+$/,"");var qi=(e)=>e?.match(/^ref:\s*refs\/heads\/(.+?)\s*$/m)?.[1]||null,zi=(e)=>{let t=e.trim().replace(/\.git$/,"").replace(/\/+$/,""),r=t.match(/^[^@/\s]+@([^:/\s]+):(?!\d+\/)(.+)$/);if(r)return{host:r[1].toLowerCase(),path:r[2]};let s=t.match(/^[a-z+]+:\/\/(?:[^@/]+@)?([^:/]+)(?::\d+)?\/(.+)$/i);if(s)return{host:s[1].toLowerCase(),path:s[2]};return null},Ji=(e)=>{if(!e)return null;let t=e.match(/\[remote "origin"\][^[]*?^\s*url\s*=\s*(\S+)/m)?.[1],r=e.match(/^\s*url\s*=\s*(\S+)/m)?.[1],s=t??r;return s?zi(s):null},Yi=(e)=>{let t=e.match(/^https?:\/\/([^/]+)\/(.+?)\/-\/merge_requests\/\d+/i);if(t)return{host:t[1].toLowerCase(),path:t[2]};let r=e.match(/^https?:\/\/([^/]+)\/([^/]+\/[^/]+)\/pull\/\d+/i);if(r)return{host:r[1].toLowerCase(),path:r[2]};return null},Qi=/linear\.app\/[^/\s]+\/issue\/([A-Za-z][A-Za-z0-9]{0,6}-\d+)/i,Wr=async(e,t)=>{let r=xt(t),s=(await e.listProjects().catch(()=>{return}))?.projects??[],n=s.find((y)=>xt(y.directory)===r)??null,i=null;for(let y of n?[n]:s){let m=((await e.listWorktrees(y.id).catch(()=>{return}))?.worktrees??[]).find((M)=>xt(M.directory)===r);if(m){n=y,i=m.branch||null;break}}if(!i)i=qi(await e.readFile(".git/HEAD"));let c=n?`p:${n.id}`:`d:${Wi(r)}`,p=[...n?(await e.listSessions(n.id).catch(()=>{return}))?.sessions??[]:[]].sort((y,d)=>d.updatedAt-y.updatedAt),_=[],u=null;for(let y of p){for(let d of y.links??[]){let m=d.url.match(Qi)?.[1]?.toUpperCase();if(m&&!_.includes(m))_.push(m);if(!u&&d.kind==="change")u=Yi(d.url)}for(let d of y.items){let m=d.data,M=typeof m?.identifier==="string"?m.identifier.toUpperCase():null;if(M&&!_.includes(M))_.push(M)}}let S=Ji(await e.readFile(".git/config"));if(S)await e.setRepo(c,S).catch(()=>{return});else S=await e.getRepo(c).catch(()=>null)??u;return{key:c,ocProjectId:n?.id??null,projectDirectory:n?xt(n.directory):r,directory:r,branch:i,repo:S,linkedIssues:_.slice(0,20)}};var Es=`
  query Projects($after: String, $filter: ProjectFilter) {
    projects(first: 100, after: $after, filter: $filter) {
      nodes { 
  id name slugId url icon color health progress startDate targetDate updatedAt
  status { id name type color }
  lead { id name displayName avatarUrl avatarBackgroundColor }
  teams(first: 10) { nodes { id key name } }
 }
      pageInfo { hasNextPage endCursor }
    }
  }
`;var qr=(e)=>`
  query IssuesByIdentifier {
    ${e.map((t,r)=>`i${r}: issue(id: ${JSON.stringify(t)}) { 
  id identifier number title priority estimate dueDate sortOrder url branchName createdAt updatedAt completedAt
  slaBreachesAt slaType startedAt canceledAt addedToCycleAt
  creator { id name avatarUrl }
  state { id name type color position }
  assignee { id name displayName avatarUrl avatarBackgroundColor }
  labels(first: 20) { nodes { id name color } }
  team { id key }
  project { id name color icon }
  projectMilestone { id name }
  cycle { id number name }
  parent { id identifier title }
  attachments(first: 4) { nodes { id url title sourceType metadata } }
  outRelations: relations(first: 5) { nodes { id type relatedIssue { id identifier title url state { id name type color position } } } }
  inRelations: inverseRelations(first: 5) { nodes { id type issue { id identifier title url state { id name type color position } } } }
 }`).join(`
    `)}
  }
`;var fs=`
  query SlashByNumber($filter: IssueFilter) {
    issues(first: 6, filter: $filter) { nodes { identifier title } }
  }
`,Ss=`
  query SlashSearch($term: String!) {
    searchIssues(term: $term, first: 3) { nodes { identifier title } }
  }
`;var Ts=`
  query RepoAttachments($url: String!) {
    attachments(first: 100, filter: { url: { contains: $url } }) {
      nodes { url issue { id identifier team { id } project { id } } }
    }
  }
`;var ms=`
  query SearchProjects($term: String!) {
    searchProjects(term: $term, first: 20) { nodes { 
  id name slugId url icon color health progress startDate targetDate updatedAt
  status { id name type color }
  lead { id name displayName avatarUrl avatarBackgroundColor }
  teams(first: 10) { nodes { id key name } }
 } }
  }
`;var Zi=(e)=>`
  mutation NotificationsMarkRead($readAt: DateTime!) {
    ${e.map((t,r)=>`n${r}: notificationUpdate(id: ${JSON.stringify(t)}, input: { readAt: $readAt }) { success }`).join(`
    `)}
  }
`,EA={VIEWER:`
  query Viewer {
    viewer { id name displayName avatarUrl avatarBackgroundColor email organization { id name urlKey } teams(first: 50) { nodes { id } } }
  }
`,TEAMS:`
  query Teams {
    teams(first: 100) {
      nodes {
        id key name color icon cyclesEnabled triageEnabled issueEstimationType issueEstimationAllowZero issueEstimationExtended
        defaultIssueState { id }
        parent { id }
        activeCycle { id number name startsAt endsAt progress isActive isFuture isPast completedAt }
      }
    }
  }
`,WORKFLOW_STATES:`
  query WorkflowStates($after: String) {
    workflowStates(first: 250, after: $after) {
      nodes { id name type color position team { id } }
      pageInfo { hasNextPage endCursor }
    }
  }
`,TEAM_PEOPLE:`
  query TeamPeople($teamId: String!) {
    team(id: $teamId) {
      id
      members(first: 250) { nodes { id name displayName avatarUrl avatarBackgroundColor active } }
      labels(first: 250) { nodes { id name color } }
    }
  }
`,WORKSPACE_LABELS:`
  query WorkspaceLabels {
    issueLabels(first: 250) { nodes { id name color team { id } } }
  }
`,PROJECTS:`
  query Projects($after: String, $filter: ProjectFilter) {
    projects(first: 100, after: $after, filter: $filter) {
      nodes { 
  id name slugId url icon color health progress startDate targetDate updatedAt
  status { id name type color }
  lead { id name displayName avatarUrl avatarBackgroundColor }
  teams(first: 10) { nodes { id key name } }
 }
      pageInfo { hasNextPage endCursor }
    }
  }
`,PROJECT_DETAIL:`
  query ProjectDetail($id: String!) {
    project(id: $id) {
      
  id name slugId url icon color health progress startDate targetDate updatedAt
  status { id name type color }
  lead { id name displayName avatarUrl avatarBackgroundColor }
  teams(first: 10) { nodes { id key name } }

      description content priority createdAt
      members(first: 50) { nodes { id name displayName avatarUrl avatarBackgroundColor } }
      projectMilestones(first: 50) { nodes { id name description targetDate progress sortOrder } }
      lastUpdate { id health createdAt }
      projectUpdates(first: 5) { nodes { id body health createdAt url user { id name displayName avatarUrl avatarBackgroundColor } } }
      documents(first: 50) { nodes { id title url updatedAt } }
    }
  }
`,PROJECT_STATUSES:`
  query ProjectStatuses {
    projectStatuses(first: 50) { nodes { id name type color position } }
  }
`,PROJECT_MILESTONES:`
  query ProjectMilestones($projectId: String!) {
    project(id: $projectId) {
      id
      projectMilestones(first: 250) { nodes { id name sortOrder } }
    }
  }
`,ISSUE_RELEASES:`
  query IssueReleases($id: String!) {
    issue(id: $id) { id releases(first: 250) { nodes { id name version } } }
    releaseSearch(first: 50) { id name version }
  }
`,CUSTOMERS:`
  query Customers {
    customers(first: 250) { nodes { id name } }
  }
`,ISSUE_FAVORITE:`
  query IssueFavorite($id: String!) {
    issue(id: $id) { id favorite { id } }
  }
`,SEMANTIC_ISSUES:`
  query SemanticIssues($query: String!) {
    semanticSearch(query: $query, types: [issue], maxResults: 10) {
      results { id type issue {
  id identifier number title priority estimate dueDate sortOrder url branchName createdAt updatedAt completedAt
  slaBreachesAt slaType startedAt canceledAt addedToCycleAt
  creator { id name avatarUrl }
  state { id name type color position }
  assignee { id name displayName avatarUrl avatarBackgroundColor }
  labels(first: 20) { nodes { id name color } }
  team { id key }
  project { id name color icon }
  projectMilestone { id name }
  cycle { id number name }
  parent { id identifier title }
  attachments(first: 4) { nodes { id url title sourceType metadata } }
  outRelations: relations(first: 5) { nodes { id type relatedIssue { id identifier title url state { id name type color position } } } }
  inRelations: inverseRelations(first: 5) { nodes { id type issue { id identifier title url state { id name type color position } } } }
} }
    }
  }
`,ISSUES:`
  query Issues($filter: IssueFilter, $after: String) {
    issues(first: 100, after: $after, filter: $filter) {
      nodes { 
  id identifier number title priority estimate dueDate sortOrder url branchName createdAt updatedAt completedAt
  slaBreachesAt slaType startedAt canceledAt addedToCycleAt
  creator { id name avatarUrl }
  state { id name type color position }
  assignee { id name displayName avatarUrl avatarBackgroundColor }
  labels(first: 20) { nodes { id name color } }
  team { id key }
  project { id name color icon }
  projectMilestone { id name }
  cycle { id number name }
  parent { id identifier title }
  attachments(first: 4) { nodes { id url title sourceType metadata } }
  outRelations: relations(first: 5) { nodes { id type relatedIssue { id identifier title url state { id name type color position } } } }
  inRelations: inverseRelations(first: 5) { nodes { id type issue { id identifier title url state { id name type color position } } } }
 }
      pageInfo { hasNextPage endCursor }
    }
  }
`,CHILD_STATES:`
  query ChildStates($ids: [ID!], $after: String) {
    issues(first: 250, after: $after, filter: { parent: { id: { in: $ids } } }) {
      nodes { parent { id } state { type } }
      pageInfo { hasNextPage endCursor }
    }
  }
`,CHILD_ISSUES:`
  query ChildIssues($ids: [ID!], $after: String) {
    issues(first: 100, after: $after, filter: { parent: { id: { in: $ids } } }) {
      nodes { 
  id identifier number title priority estimate dueDate sortOrder url branchName createdAt updatedAt completedAt
  slaBreachesAt slaType startedAt canceledAt addedToCycleAt
  creator { id name avatarUrl }
  state { id name type color position }
  assignee { id name displayName avatarUrl avatarBackgroundColor }
  labels(first: 20) { nodes { id name color } }
  team { id key }
  project { id name color icon }
  projectMilestone { id name }
  cycle { id number name }
  parent { id identifier title }
  attachments(first: 4) { nodes { id url title sourceType metadata } }
  outRelations: relations(first: 5) { nodes { id type relatedIssue { id identifier title url state { id name type color position } } } }
  inRelations: inverseRelations(first: 5) { nodes { id type issue { id identifier title url state { id name type color position } } } }
 }
      pageInfo { hasNextPage endCursor }
    }
  }
`,ISSUE_EXTRAS:`
  query IssueExtras($ids: [ID!], $after: String) {
    issues(first: 100, after: $after, filter: { id: { in: $ids } }) {
      nodes {
        id
        releases(first: 2) { nodes { id name version } }
        needs(first: 3) { nodes { id customer { id name revenue } } }
        stateHistory(last: 1) { nodes { startedAt } }
      }
      pageInfo { hasNextPage endCursor }
    }
  }
`,ISSUE_DETAIL:`
  query IssueDetail($id: String!) {
    issue(id: $id) {
      
  id identifier number title priority estimate dueDate sortOrder url branchName createdAt updatedAt completedAt
  slaBreachesAt slaType startedAt canceledAt addedToCycleAt
  creator { id name avatarUrl }
  state { id name type color position }
  assignee { id name displayName avatarUrl avatarBackgroundColor }
  labels(first: 20) { nodes { id name color } }
  team { id key }
  project { id name color icon }
  projectMilestone { id name }
  cycle { id number name }
  parent { id identifier title }
  attachments(first: 4) { nodes { id url title sourceType metadata } }
  outRelations: relations(first: 5) { nodes { id type relatedIssue { id identifier title url state { id name type color position } } } }
  inRelations: inverseRelations(first: 5) { nodes { id type issue { id identifier title url state { id name type color position } } } }

      description
      creator { id name displayName avatarUrl avatarBackgroundColor }
      team { id key name issueEstimationType issueEstimationAllowZero issueEstimationExtended states(first: 100) { nodes { id name type color position } } }
      children(first: 50) { nodes { 
  id identifier number title priority estimate dueDate sortOrder url branchName createdAt updatedAt completedAt
  slaBreachesAt slaType startedAt canceledAt addedToCycleAt
  creator { id name avatarUrl }
  state { id name type color position }
  assignee { id name displayName avatarUrl avatarBackgroundColor }
  labels(first: 20) { nodes { id name color } }
  team { id key }
  project { id name color icon }
  projectMilestone { id name }
  cycle { id number name }
  parent { id identifier title }
  attachments(first: 4) { nodes { id url title sourceType metadata } }
  outRelations: relations(first: 5) { nodes { id type relatedIssue { id identifier title url state { id name type color position } } } }
  inRelations: inverseRelations(first: 5) { nodes { id type issue { id identifier title url state { id name type color position } } } }
 } pageInfo { hasNextPage endCursor } }
      comments(first: 100) { nodes { id body createdAt editedAt url user { id name displayName avatarUrl avatarBackgroundColor } parent { id } } }
      links: attachments(first: 50) { nodes { id title subtitle url sourceType metadata createdAt } }
      documents(first: 50) { nodes { id title url updatedAt } }
      relations(first: 25) { nodes { id type relatedIssue { id identifier title url state { id name type color position } } } }
      inverseRelations(first: 25) { nodes { id type issue { id identifier title url state { id name type color position } } } }
      subscribers(first: 25) { nodes { id name displayName avatarUrl avatarBackgroundColor } }
      history(first: 40) {
        nodes {
          id createdAt updatedDescription fromPriority toPriority fromEstimate toEstimate fromTitle toTitle
          actor { id name avatarUrl }
          fromState { name type color } toState { name type color }
          fromAssignee { name } toAssignee { name }
          addedLabels { name color } removedLabels { name color }
          fromCycle { number } toCycle { number }
          fromProject { name } toProject { name }
          toParent { identifier }
          relationChanges { identifier type }
        }
      }
    }
  }
`,PARENT_SUMMARY:`
  query ParentSummary($id: String!) {
    issue(id: $id) {
      id identifier title url
      state { id name type color position }
      children(first: 50) { nodes { id state { type } } }
    }
  }
`,STATUS_COUNTS:`
  query StatusCounts($filter: IssueFilter, $after: String) {
    issues(first: 250, after: $after, filter: $filter) {
      nodes { state { id name type color position } team { id } }
      pageInfo { hasNextPage endCursor }
    }
  }
`,STATUS_MINE:`
  query StatusMine($filter: IssueFilter) {
    issues(first: 50, filter: $filter) {
      nodes { id identifier title url priority updatedAt state { id name type color position } team { id key } project { id name } }
      pageInfo { hasNextPage endCursor }
    }
  }
`,ISSUES_BY_IDENTIFIER:qr(["ENG-1","ENG-2"]),ISSUES_BY_KEYS:`
  query IssuesByKeys($filter: IssueFilter) {
    issues(first: 25, filter: $filter) { nodes { 
  id identifier number title priority estimate dueDate sortOrder url branchName createdAt updatedAt completedAt
  slaBreachesAt slaType startedAt canceledAt addedToCycleAt
  creator { id name avatarUrl }
  state { id name type color position }
  assignee { id name displayName avatarUrl avatarBackgroundColor }
  labels(first: 20) { nodes { id name color } }
  team { id key }
  project { id name color icon }
  projectMilestone { id name }
  cycle { id number name }
  parent { id identifier title }
  attachments(first: 4) { nodes { id url title sourceType metadata } }
  outRelations: relations(first: 5) { nodes { id type relatedIssue { id identifier title url state { id name type color position } } } }
  inRelations: inverseRelations(first: 5) { nodes { id type issue { id identifier title url state { id name type color position } } } }
 } }
  }
`,SLASH_BY_NUMBER:`
  query SlashByNumber($filter: IssueFilter) {
    issues(first: 6, filter: $filter) { nodes { identifier title } }
  }
`,SLASH_SEARCH:`
  query SlashSearch($term: String!) {
    searchIssues(term: $term, first: 3) { nodes { identifier title } }
  }
`,MENTION_ISSUE:`
  query MentionIssue($id: String!) {
    issue(id: $id) { identifier title url state { name } }
  }
`,MENTION_SEARCH:`
  query MentionSearch($term: String!) {
    searchIssues(term: $term, first: 8) { nodes { identifier title url state { name } } }
  }
`,BRANCH_ISSUE:`
  query BranchIssue($filter: IssueFilter) {
    issues(first: 1, filter: $filter) { nodes { identifier title url description state { name } } }
  }
`,BLOCK_STATES:`
  query BlockStates($teamIds: [ID!]) {
    workflowStates(first: 100, filter: { team: { id: { in: $teamIds } }, type: { eq: "started" } }) {
      nodes { id position team { id } }
    }
  }
`,TEAM_CYCLES:`
  query TeamCycles($teamId: String!, $minNumber: Float!) {
    team(id: $teamId) {
      id key name
      cycles(first: 25, filter: { number: { gte: $minNumber } }) { nodes { id number name startsAt endsAt progress isActive isFuture isPast completedAt } }
    }
  }
`,CYCLE_DETAIL:`
  query CycleDetail($id: String!) {
    cycle(id: $id) { id number name startsAt endsAt progress isActive isFuture isPast completedAt description }
  }
`,CUSTOM_VIEWS:`
  query CustomViews($filter: CustomViewFilter) {
    customViews(first: 50, filter: $filter) {
      nodes { id name icon color shared team { id } }
    }
  }
`,CUSTOM_VIEW_ISSUES:`
  query CustomViewIssues($id: String!, $filter: IssueFilter, $after: String) {
    customView(id: $id) {
      issues(first: 100, after: $after, filter: $filter) {
        nodes { 
  id identifier number title priority estimate dueDate sortOrder url branchName createdAt updatedAt completedAt
  slaBreachesAt slaType startedAt canceledAt addedToCycleAt
  creator { id name avatarUrl }
  state { id name type color position }
  assignee { id name displayName avatarUrl avatarBackgroundColor }
  labels(first: 20) { nodes { id name color } }
  team { id key }
  project { id name color icon }
  projectMilestone { id name }
  cycle { id number name }
  parent { id identifier title }
  attachments(first: 4) { nodes { id url title sourceType metadata } }
  outRelations: relations(first: 5) { nodes { id type relatedIssue { id identifier title url state { id name type color position } } } }
  inRelations: inverseRelations(first: 5) { nodes { id type issue { id identifier title url state { id name type color position } } } }
 }
        pageInfo { hasNextPage endCursor }
      }
    }
  }
`,NOTIFICATIONS:`
  query Notifications($after: String) {
    notifications(first: 50, after: $after) {
      nodes {
        id type category readAt createdAt
        actor { id name displayName avatarUrl avatarBackgroundColor }
        ... on IssueNotification {
          reactionEmoji
          issue { id identifier title url state { id name type color position } team { id key } project { id } }
          comment { id body }
        }
        ... on ProjectNotification {
          reactionEmoji
          project { id name url teams(first: 5) { nodes { id } } }
          projectUpdate { health url }
          comment { id body }
          document { title url }
        }
      }
      pageInfo { hasNextPage endCursor }
    }
  }
`,REPO_ATTACHMENTS:`
  query RepoAttachments($url: String!) {
    attachments(first: 100, filter: { url: { contains: $url } }) {
      nodes { url issue { id identifier team { id } project { id } } }
    }
  }
`,SEARCH_ISSUES:`
  query SearchIssues($term: String!, $filter: IssueFilter) {
    searchIssues(term: $term, first: 20, filter: $filter) { nodes { 
  id identifier number title priority estimate dueDate sortOrder url branchName createdAt updatedAt completedAt
  slaBreachesAt slaType startedAt canceledAt addedToCycleAt
  creator { id name avatarUrl }
  state { id name type color position }
  assignee { id name displayName avatarUrl avatarBackgroundColor }
  labels(first: 20) { nodes { id name color } }
  team { id key }
  project { id name color icon }
  projectMilestone { id name }
  cycle { id number name }
  parent { id identifier title }
  attachments(first: 4) { nodes { id url title sourceType metadata } }
  outRelations: relations(first: 5) { nodes { id type relatedIssue { id identifier title url state { id name type color position } } } }
  inRelations: inverseRelations(first: 5) { nodes { id type issue { id identifier title url state { id name type color position } } } }
 } }
  }
`,RECENT_ISSUES:`
  query RecentIssues($filter: IssueFilter) {
    issues(first: 8, filter: $filter, orderBy: updatedAt) { nodes { 
  id identifier number title priority estimate dueDate sortOrder url branchName createdAt updatedAt completedAt
  slaBreachesAt slaType startedAt canceledAt addedToCycleAt
  creator { id name avatarUrl }
  state { id name type color position }
  assignee { id name displayName avatarUrl avatarBackgroundColor }
  labels(first: 20) { nodes { id name color } }
  team { id key }
  project { id name color icon }
  projectMilestone { id name }
  cycle { id number name }
  parent { id identifier title }
  attachments(first: 4) { nodes { id url title sourceType metadata } }
  outRelations: relations(first: 5) { nodes { id type relatedIssue { id identifier title url state { id name type color position } } } }
  inRelations: inverseRelations(first: 5) { nodes { id type issue { id identifier title url state { id name type color position } } } }
 } }
  }
`,SEARCH_PROJECTS:`
  query SearchProjects($term: String!) {
    searchProjects(term: $term, first: 20) { nodes { 
  id name slugId url icon color health progress startDate targetDate updatedAt
  status { id name type color }
  lead { id name displayName avatarUrl avatarBackgroundColor }
  teams(first: 10) { nodes { id key name } }
 } }
  }
`,SEARCH_DOCUMENTS:`
  query SearchDocuments($term: String!) {
    searchDocuments(term: $term, first: 20) { nodes { id title url updatedAt project { id name } } }
  }
`,DOCUMENTS:`
  query Documents($filter: DocumentFilter) {
    documents(first: 100, filter: $filter) { nodes { id title url updatedAt project { id name } } }
  }
`,DOCUMENT:`
  query Document($id: String!) {
    document(id: $id) { id title content url updatedAt project { id name } creator { id name displayName avatarUrl avatarBackgroundColor } }
  }
`,PICKER_ISSUES:`
  query PickerIssues($filter: IssueFilter, $first: Int) {
    issues(first: $first, filter: $filter, orderBy: updatedAt) { nodes { 
  id identifier title priority updatedAt url branchName
  state { id name type color position }
  team { id key name }
  assignee { id name displayName avatarUrl avatarBackgroundColor }
  labels(first: 6) { nodes { id name color } }
  project { id name color icon }
  parent { id identifier title state { id name type color position } }
  children(first: 25) { nodes { id state { type } } }
 } }
  }
`,PICKER_SEARCH:`
  query PickerSearch($term: String!, $filter: IssueFilter) {
    searchIssues(term: $term, first: 30, filter: $filter) { nodes { 
  id identifier title priority updatedAt url branchName
  state { id name type color position }
  team { id key name }
  assignee { id name displayName avatarUrl avatarBackgroundColor }
  labels(first: 6) { nodes { id name color } }
  project { id name color icon }
  parent { id identifier title state { id name type color position } }
  children(first: 25) { nodes { id state { type } } }
 } }
  }
`,MILESTONE_ISSUES:`
  query MilestoneIssues($projectId: ID!, $after: String) {
    issues(first: 250, after: $after, filter: { project: { id: { eq: $projectId } } }) {
      nodes { createdAt startedAt completedAt canceledAt estimate state { type } projectMilestone { id } }
      pageInfo { hasNextPage endCursor }
    }
  }
`,PROJECT_ACTIVITY:`
  query ProjectActivity($id: String!) {
    project(id: $id) { id history(first: 25) { nodes { id createdAt entries } } }
  }
`,USERS:`
  query Users($filter: UserFilter) {
    users(first: 50, filter: $filter) { nodes { id name displayName avatarUrl avatarBackgroundColor } }
  }
`,TRIAGE_COUNTS:`
  query TriageCounts($teamIds: [ID!]) {
    issues(first: 250, filter: { team: { id: { in: $teamIds } }, state: { type: { eq: "triage" } } }) {
      nodes { team { id } }
      pageInfo { hasNextPage endCursor }
    }
  }
`,ISSUE_UPDATE:`
  mutation IssueUpdate($id: String!, $input: IssueUpdateInput!) {
    issueUpdate(id: $id, input: $input) { success issue { 
  id identifier number title priority estimate dueDate sortOrder url branchName createdAt updatedAt completedAt
  slaBreachesAt slaType startedAt canceledAt addedToCycleAt
  creator { id name avatarUrl }
  state { id name type color position }
  assignee { id name displayName avatarUrl avatarBackgroundColor }
  labels(first: 20) { nodes { id name color } }
  team { id key }
  project { id name color icon }
  projectMilestone { id name }
  cycle { id number name }
  parent { id identifier title }
  attachments(first: 4) { nodes { id url title sourceType metadata } }
  outRelations: relations(first: 5) { nodes { id type relatedIssue { id identifier title url state { id name type color position } } } }
  inRelations: inverseRelations(first: 5) { nodes { id type issue { id identifier title url state { id name type color position } } } }
 } }
  }
`,ISSUE_DELETE:`
  mutation IssueDelete($id: String!) {
    issueDelete(id: $id) { success }
  }
`,ISSUE_CREATE:`
  mutation IssueCreate($input: IssueCreateInput!) {
    issueCreate(input: $input) { success issue { 
  id identifier number title priority estimate dueDate sortOrder url branchName createdAt updatedAt completedAt
  slaBreachesAt slaType startedAt canceledAt addedToCycleAt
  creator { id name avatarUrl }
  state { id name type color position }
  assignee { id name displayName avatarUrl avatarBackgroundColor }
  labels(first: 20) { nodes { id name color } }
  team { id key }
  project { id name color icon }
  projectMilestone { id name }
  cycle { id number name }
  parent { id identifier title }
  attachments(first: 4) { nodes { id url title sourceType metadata } }
  outRelations: relations(first: 5) { nodes { id type relatedIssue { id identifier title url state { id name type color position } } } }
  inRelations: inverseRelations(first: 5) { nodes { id type issue { id identifier title url state { id name type color position } } } }
 } }
  }
`,ISSUE_RELATION_CREATE:`
  mutation IssueRelationCreate($input: IssueRelationCreateInput!) {
    issueRelationCreate(input: $input) { success }
  }
`,ISSUE_RELATION_UPDATE:`
  mutation IssueRelationUpdate($id: String!, $input: IssueRelationUpdateInput!) {
    issueRelationUpdate(id: $id, input: $input) { success }
  }
`,ISSUE_RELATION_DELETE:`
  mutation IssueRelationDelete($id: String!) {
    issueRelationDelete(id: $id) { success }
  }
`,ATTACHMENT_CREATE:`
  mutation AttachmentCreate($input: AttachmentCreateInput!) {
    attachmentCreate(input: $input) { success attachment { id url title } }
  }
`,CUSTOMER_NEED_CREATE:`
  mutation CustomerNeedCreate($input: CustomerNeedCreateInput!) {
    customerNeedCreate(input: $input) { success need { id } }
  }
`,DOCUMENT_CREATE:`
  mutation DocumentCreate($input: DocumentCreateInput!) {
    documentCreate(input: $input) { success document { id title url updatedAt } }
  }
`,DOCUMENT_UPDATE:`
  mutation DocumentUpdate($id: String!, $input: DocumentUpdateInput!) {
    documentUpdate(id: $id, input: $input) { success document { id title url updatedAt } }
  }
`,FAVORITE_CREATE:`
  mutation FavoriteCreate($input: FavoriteCreateInput!) {
    favoriteCreate(input: $input) { success favorite { id } }
  }
`,FAVORITE_DELETE:`
  mutation FavoriteDelete($id: String!) {
    favoriteDelete(id: $id) { success }
  }
`,ISSUE_REMINDER:`
  mutation IssueReminder($id: String!, $reminderAt: DateTime!) {
    issueReminder(id: $id, reminderAt: $reminderAt) { success }
  }
`,PROJECT_CREATE:`
  mutation ProjectCreate($input: ProjectCreateInput!) {
    projectCreate(input: $input) { success project { id name url } }
  }
`,PROJECT_EDIT:`
  mutation ProjectEdit($id: String!, $input: ProjectUpdateInput!) {
    projectUpdate(id: $id, input: $input) { success }
  }
`,MILESTONE_CREATE:`
  mutation MilestoneCreate($input: ProjectMilestoneCreateInput!) {
    projectMilestoneCreate(input: $input) { success }
  }
`,MILESTONE_EDIT:`
  mutation MilestoneEdit($id: String!, $input: ProjectMilestoneUpdateInput!) {
    projectMilestoneUpdate(id: $id, input: $input) { success }
  }
`,MILESTONE_DELETE:`
  mutation MilestoneDelete($id: String!) {
    projectMilestoneDelete(id: $id) { success }
  }
`,COMMENT_CREATE:`
  mutation CommentCreate($input: CommentCreateInput!) {
    commentCreate(input: $input) { success comment { id body createdAt url user { id name displayName avatarUrl avatarBackgroundColor } } }
  }
`,PROJECT_UPDATE_CREATE:`
  mutation ProjectUpdateCreate($input: ProjectUpdateCreateInput!) {
    projectUpdateCreate(input: $input) { success projectUpdate { id body health createdAt url user { id name displayName avatarUrl avatarBackgroundColor } } }
  }
`,NOTIFICATION_MARK_READ:`
  mutation NotificationMarkRead($id: String!, $readAt: DateTime!) {
    notificationUpdate(id: $id, input: { readAt: $readAt }) { success }
  }
`,NOTIFICATION_MARK_ALL_READ:`
  mutation NotificationMarkAllRead($input: NotificationEntityInput!, $readAt: DateTime!) {
    notificationMarkReadAll(input: $input, readAt: $readAt) { success }
  }
`,NOTIFICATIONS_MARK_READ:Zi(["n1","n2"])};var As=async(e)=>{try{let t=await te.storage.get(e);return t===void 0||t===null?null:t}catch{return null}},oa=async(e,t)=>{try{return await te.storage.set(e,t),!0}catch{return!1}},na=(e)=>typeof e==="object"&&e!==null&&Array.isArray(e.linearProjectIds)&&Array.isArray(e.teamIds),bt=async(e)=>{let t=await As(`map:${e}`);return na(t)?t:null};var zr=async(e)=>{let t=await As(`repo:${e}`);return t&&typeof t.host==="string"&&typeof t.path==="string"?t:null},hs=async(e,t)=>{let r=await zr(e);if(r?.host!==t.host||r.path!==t.path)await oa(`repo:${e}`,t)};var aa=new Map,Os=(e)=>{for(let t of e)aa.set(t.id,t);return e};var Rs=async(e)=>{if(!e.length)return[];let t=await ae(Es,{after:null,filter:{id:{in:[...e].sort()}}});return Os(t.projects.nodes)},gs=async(e)=>{let t=await ae(ms,{term:e});return Os(t.searchProjects.nodes)};var ca=/^[A-Za-z][A-Za-z0-9]{0,6}-\d+$/,ys={listProjects:()=>te.listProjects(),listWorktrees:(e)=>te.listWorktrees(e),listSessions:(e)=>te.listSessions(e),readFile:(e)=>te.readFile(e).then((t)=>t?.content??null,()=>null),getMapping:bt,getRepo:zr,setRepo:hs,issuesByIdentifier:async(e)=>{let t=e.filter((s)=>ca.test(s));if(!t.length)return[];let r=await ae(qr(t));return Object.values(r).filter((s)=>Boolean(s))},repoAttachments:async(e)=>(await ae(Ts,{url:e})).attachments.nodes,searchProjects:gs,projectsByIds:Rs};var Is=(e)=>e.map((t)=>({key:t.identifier,title:t.title})),la=async()=>{let e=is()?.directory;if(!e)return[];try{let t=await Wr(ys,e);return(await bt(t.key))?.teamIds??[]}catch{return[]}},da={or:[{assignee:{isMe:{eq:!0}}},{creator:{isMe:{eq:!0}}},{subscribers:{some:{isMe:{eq:!0}}}}]},Cs={number:async(e)=>{let t=await la(),r=[...t.length>0?[{and:[{number:{eq:e}},{team:{id:{in:t}}}]}]:[],{and:[{number:{eq:e}},da]},{number:{eq:e}}];for(let s of r){let n=Is((await ae(fs,{filter:s})).issues.nodes);if(n.length>0)return n}return[]},search:async(e)=>Is((await ae(Ss,{term:e})).searchIssues.nodes)};te.onResolve(async({command:e,args:t})=>{try{let r=await ps(e,t,Cs);return{providerId:"linear-dashboard",id:r.id,title:r.title,url:"https://linear.app",text:r.text}}catch(r){if(r instanceof Ae)throw r;if(r instanceof ie)throw Error(r.kind==="disconnected"?"Linear is not connected. Connect it in Settings, Integrations.":`Could not reach Linear: ${r.message}`.slice(0,400));throw Error("The Linear command could not be read.")}});})();
