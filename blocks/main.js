(()=>{var H="openchamber.sdk",j=1;var ro=`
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
`;function so(e){let t=e.documentElement;if(t.hasAttribute("data-oc-scrollbar-activity"))return;t.setAttribute("data-oc-scrollbar-activity","");let n=new WeakMap;e.addEventListener("scroll",(o)=>{let r=o.target===e?t:o.target;if(!(r instanceof Element))return;if(!r.hasAttribute("data-oc-scrolling"))r.setAttribute("data-oc-scrolling","");let s=n.get(r);if(s!==void 0)clearTimeout(s);n.set(r,setTimeout(()=>{n.delete(r),r.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var Sc=`(${so.toString()})(document);`;var io=128,ao=65536;var tn=128;var nn=65536;var Gr=/^[a-z][a-z0-9-]{0,39}$/;var Lr=(e)=>Object(e)===e&&!Array.isArray(e),co=(e,t)=>Object.keys(e).every((n)=>t.includes(n)),Dr=(e)=>String(e)===e&&e.length>=1&&e.length<=60,$r=(e)=>String(e)===e&&e.length>=1&&e.length<=80,Br=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let t=new Set;for(let n of e){if(!Lr(n)||!Gr.test(n.id)||!Dr(n.label))return!1;if(n.disabled!==void 0&&n.disabled!==!0&&n.disabled!==!1)return!1;if(t.has(n.id))return!1;if(t.add(n.id),n.kind==="button"){if(!co(n,["kind","id","label","disabled"]))return!1;continue}if(n.kind!=="select"||!co(n,["kind","id","label","value","options","disabled"]))return!1;if(!$r(n.value)||!Array.isArray(n.options)||n.options.length<1||n.options.length>16)return!1;let o=new Set;for(let r of n.options){if(!Lr(r)||!co(r,["value","label"])||!$r(r.value)||!Dr(r.label)||o.has(r.value))return!1;o.add(r.value)}if(!o.has(n.value))return!1}return!0};var Hr=["{id}","{segment}","{segments+}"];var Sd=new Set(Hr);var on=960;var jr=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var yd=new Set(jr);var rn=20000000,sn=256;var lo=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,Fr=(e,t)=>{if(e.path!==t.path||e.readOnly!==t.readOnly)return!1;if(e.encoding==="text"||t.encoding==="text")return e.encoding==="text"&&t.encoding==="text"&&e.content===t.content;if(e.bytes.byteLength!==t.bytes.byteLength)return!1;for(let n=0;n<e.bytes.byteLength;n+=1)if(e.bytes[n]!==t.bytes[n])return!1;return!0};var Vr=/^[A-Za-z0-9_-]{1,80}$/;var Xr=["left","right","top","bottom"];var Wr=(e,t=0,n={remaining:16000})=>{if(--n.remaining<0||t>=32)return!1;if(e===null)return!0;let o=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let r of o)if(!Wr(r,t+1,n))return!1;return!0},uo=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((t)=>/^(0|[1-9]\d*)$/.test(t)&&Number(t)<e.length)&&e.every(uo);if(Object(e)===e){let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype)&&Object.values(e).every(uo)}return String(e)===e||Number.isFinite(e)},po=(e)=>{try{if(String(e.id)!==e.id||!Vr.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!Xr.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!Wr(e.data)||!uo(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var mo=2000;var zr=["file","directory","other","missing"],_o=(e)=>Boolean(e&&"sessionId"in e),Eo=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var qr=/^[0-9a-f]{7,64}$/i,ho=(e)=>qr.test(e),an=500,cn=32000,Yr=16000,Jr=128,Qr=200,Zr=2000,es=16000,ts=80,ns=200,os=16000;var rs=2000;var So=20000,ln=1024,dn=2000000;var un=64000,pn=8000,go=4000;var yo=960000;var ss=999,is=1e4,Dt=500,as=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],cs=["stopped","starting","ready","failed"],yc=new Set(as),ls=(e)=>yc.has(e),ds=(e)=>e&&ls(e)?e:"HOST_REJECTED",St=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(St);if(Object(e)===e)return Object.values(e).every(St);return!1},us=(e)=>St(e)&&JSON.stringify(e).length<=os,Kr=(e)=>e?.trim().slice(0,ns)??"",gt=(e)=>{let t=e.id.trim().slice(0,Jr),n=e.title.trim().slice(0,Qr),o=e.url.trim().slice(0,Zr),r=e.text?.trim().slice(0,es),s=e.author?.trim().slice(0,ts),a=e.kind==="pull"?"pull":"issue",c={providerId:e.providerId.trim(),id:t,title:n||t,url:o,kind:a};if(r)c.text=r;if(s)c.author=s;if(a==="pull"){let p=Kr(e.branches?.head),m=Kr(e.branches?.base);if(p&&m)c.branches={head:p,base:m}}if(us(e.data))c.data=e.data;return c},To=(e)=>{let t=gt(e);if(e.projectId)t.projectId=e.projectId;if(e.navigation)t.navigation=e.navigation;if(e.worktree)t.worktree=e.worktree;return t},bo=(e)=>{let t={text:e.text.trim().slice(0,Yr)};if(e.send)t.send=!0;return t},ko=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(ss,Math.max(0,Math.round(e)))},xo=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(is,Math.max(0,Math.ceil(e)))};var yt=(e)=>e.length>0&&e.length<=ln&&!e.includes("\x00")&&!e.includes("\\");var fn=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>rs)return!1;return!e.split("/").some((n)=>n==="."||n==="..")},Tc=new Set(cs),Ro=(e)=>Boolean(e&&"status"in e&&Tc.has(String(e.status))&&!("body"in e)),mn=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),Ao=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),Io=(e)=>Boolean(e&&"written"in e&&e.written===!0),Oo=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),bc=new Set(zr),wo=(e)=>Boolean(e&&"kind"in e&&"size"in e&&bc.has(String(e.kind))&&Number.isFinite(e.size)),Co=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),kc=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late"]),xc=(e)=>Object(e)===e?e:null,fo=(e)=>String(e)===e&&e.length>0,Rc=(e)=>{if(!fo(e.id))return null;if(e.ok===!0){let t={channel:H,v:j,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)t.payload=e.payload;return t}if(e.ok===!1&&fo(e.error))return{channel:H,v:j,type:"result",id:e.id,ok:!1,error:e.error,code:ds(fo(e.code)?e.code:void 0)};return null},vo=(e)=>{let t=xc(e);if(!t||t.channel!==H||t.v!==j)return null;if(t.type==="result")return Rc(t);if(!kc.has(String(t.type))||Object(t.payload)!==t.payload)return null;return t};var ps=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),Ac=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class P extends Error{code;constructor(e,t){super(t);this.name="HostRequestError",this.code=e}}var fs=()=>Promise.reject(new P("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),_n=()=>Promise.reject(new P("BAD_PATH",`File path must be 1 to ${ln} characters without NUL or backslash.`)),En=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new P("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},D=(e)=>(e.value+=1,`oc-${e.value}`),Mo=(e={})=>{let t=e.target??("window"in globalThis?window:null);if(!t)throw new P("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let n=e.acceptSource??((l)=>l===t.parent),o=e.requestTimeoutMs??So,r=new Set,s=new Set,a=new Set,c=new Set,p=new Set,m=new Set,d=new Set,h=new Set,_=new Set,u=new Set,y=new Set,I=new Set,w=[],k=null,b=null,L=new Set,N=new Set,v=null,le=null,X=!1,K=new Map,se=new Map,Y=new Map,F=!1,S={value:0},T=null,me=null,E=!1,z=!1,Te=null,xe=(l)=>{if(!l)return null;return{sessionId:l.id,phase:l.busy?"started":"completed"}},Z=(l)=>{t.parent.postMessage(l,"*")},V=()=>{if(F||t.parent===t||I.size===0||T?.features?.lateGenerateResults!==!0)return;Z({channel:H,v:j,type:"generate-late-listen"})},x=(l,f)=>{for(let C of l)try{C(f)}catch(M){console.error(M)}},de=(l)=>{if(!(l instanceof MessageEvent))return;if(!n(l.source))return;let f=vo(l.data);if(!f)return;if(f.type==="workspace"){let M=se.get(f.payload.subscriptionId);if(M)x([M],f.payload.snapshot);return}if(f.type==="shells"){let M=Y.get(f.payload.subscriptionId);if(M)x([M],f.payload.snapshot);return}if(f.type==="ready"){if(T=f.payload,me=xe(f.payload.session),x(r,f.payload),x(s,f.payload.directory),x(a,f.payload.session),me)x(c,me);if(x(p,f.payload.connection),x(m,f.payload.settings),x(d,f.payload.item),f.payload.block)x(h,f.payload.block);V();return}if(f.type==="service-event"){x(_,f.payload);return}if(f.type==="generate-late"){if(I.size===0)w.push(f.payload);else x(I,f.payload);return}if(f.type==="directory"){if(T)T={...T,directory:f.payload.directory};x(s,f.payload.directory);return}if(f.type==="session"){if(T)T={...T,session:f.payload.session};if(!f.payload.session)me=null;else if(me?.sessionId!==f.payload.session.id)me=xe(f.payload.session);x(a,f.payload.session);return}if(f.type==="session-lifecycle"){me=f.payload,x(c,f.payload);return}if(f.type==="connection"){if(T)T={...T,connection:f.payload.connection};x(p,f.payload.connection);return}if(f.type==="settings"){if(T)T={...T,settings:f.payload.settings};x(m,f.payload.settings);return}if(f.type==="item"){if(T)T={...T,item:f.payload.item};x(d,f.payload.item);return}if(f.type==="status-control-event"){x(u,f.payload);return}if(f.type==="popover-closed"){x(y,f.payload);return}if(f.type==="action"){let M=(ne)=>{if(!F)Z({channel:H,v:j,type:"action-result",id:f.id,payload:ne})},ae=b;if(!ae){M({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>ae(f.payload)).then(()=>M({ok:!0}),(ne)=>{let Ee=(ne instanceof Error?ne.message:String(ne)).trim();M({ok:!1,error:(Ee||"Action failed.").slice(0,Dt)})});return}if(f.type==="file-open"){let M=f.payload;if(le&&Fr(le,M))return;le=M,x(L,f.payload);return}if(f.type==="file-saved"){x(N,f.payload.version);return}if(f.type==="file-snapshot"){let M=(Ee)=>{if(!F)Z({channel:H,v:j,type:"file-snapshot-result",id:f.id,payload:Ee})},ae=(Ee)=>M({error:(Ee.trim()||"Could not read the edited file.").slice(0,Dt)}),ne=v;if(!ne){ae("This extension does not edit files.");return}Promise.resolve().then(()=>ne(f.payload.purpose)).then((Ee)=>{if(lo(Ee)>rn){ae(`The file is over ${rn} ${"bytes"in Ee?"bytes":"characters"}.`);return}if(Ee.version.length>sn){ae(`The snapshot version is over ${sn} characters.`);return}M({snapshot:"bytes"in Ee?{bytes:Ee.bytes,version:Ee.version}:{content:Ee.content,version:Ee.version}})},(Ee)=>ae(Ee instanceof Error?Ee.message:String(Ee)));return}if(f.type==="resolve"){let M=(ne)=>{Z({channel:H,v:j,type:"resolve-result",id:f.id,payload:ne})},ae=k;if(!ae){M({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>ae(f.payload)).then((ne)=>M({item:ne?gt(ne):null}),(ne)=>{let Ee=(ne instanceof Error?ne.message:String(ne)).trim();M({error:(Ee||"Command failed.").slice(0,Dt)})});return}let C=K.get(f.id);if(!C)return;if(clearTimeout(C.timer),K.delete(f.id),f.ok){C.resolve(f.payload);return}C.reject(new P(f.code,f.error))};t.addEventListener("message",de),Z({channel:H,v:j,type:"hello"});let ie=(l,f=o)=>{if(F||t.parent===t)return Promise.reject(new P("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((C,M)=>{let ae=setTimeout(()=>{K.delete(l.id),M(new P("HOST_TIMEOUT","Host did not answer in time."))},f);K.set(l.id,{resolve:C,reject:M,timer:ae}),Z(l)})},W=(l)=>ie(l).then(()=>{return}),ee={channel:H,v:j},Xe=(l)=>{if(!F&&t.parent!==t)Z(l)},ht=()=>Xe({...ee,type:"file-save"}),Ut=(l)=>{if(!ps(l)||!Ac(l))return;l.preventDefault(),ht()},Nt=(l)=>{if(!ps(l)||l.key!=="Escape"||T?.surface!=="popover"||!T.popover)return;l.preventDefault(),Oe(T.popover.id,"escape").catch(()=>{return})},at=()=>{let l=T?.surface==="popover"?T.popover:void 0;if(!l)return;let f=E||z;if(Te===f)return;Te=f,Nr(l.id,f).catch(()=>{return})},ct=()=>{if(T?.surface!=="popover"||E)return;E=!0,at()},g=(l)=>{if(T?.surface!=="popover"||l.relatedTarget!==null||!E)return;E=!1,at()},U=()=>{if(T?.surface!=="popover"||z)return;z=!0,at()},B=()=>{if(T?.surface!=="popover"||!z)return;z=!1,at()},te=(l,f=1024)=>{if(!l.trim()||l.length>f)throw new P("HOST_REJECTED",`Identity must contain 1 to ${f} characters.`)},Ge=async(l)=>{if(l.kind!=="projects")te(l.projectId);let f=await ie({...ee,type:"workspace-read",id:D(S),payload:l});if(!f||!("kind"in f)||!("state"in f)||f.kind!==l.kind)throw new P("HOST_REJECTED","Host did not return workspace data.");return f},Lt=async(l,f)=>{if(l.kind!=="projects")te(l.projectId);let C=D(S);se.set(C,f);try{await W({...ee,type:"workspace-subscribe",id:D(S),payload:{subscriptionId:C,query:l}})}catch(M){if(se.delete(C),!F)Z({...ee,type:"workspace-unsubscribe",id:D(S),payload:{subscriptionId:C}});throw M}return()=>{if(!se.delete(C)||F)return;Z({...ee,type:"workspace-unsubscribe",id:D(S),payload:{subscriptionId:C}})}},oo=async(l,f)=>{if(l.kind==="session")te(l.sessionId);if(l.kind==="project")te(l.projectId);let C=D(S);Y.set(C,f);try{await W({...ee,type:"shells-subscribe",id:D(S),payload:{subscriptionId:C,scope:l}})}catch(M){if(Y.delete(C),!F)Z({...ee,type:"shells-unsubscribe",id:D(S),payload:{subscriptionId:C}});throw M}return()=>{if(!Y.delete(C)||F)return;Z({...ee,type:"shells-unsubscribe",id:D(S),payload:{subscriptionId:C}})}},Be=async(l)=>{if("key"in l&&(l.key.length===0||l.key.length>io))throw new P("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(l.op==="set"&&!St(l.value))throw new P("HOST_REJECTED","Storage values must be JSON.");if(l.op==="set"&&new TextEncoder().encode(JSON.stringify(l.value)).length>ao)throw new P("HOST_REJECTED","Storage value exceeds 64 KiB.");if(l.scope==="device"&&T?.features?.deviceStorage!==!0)throw new P("UNSUPPORTED","This host does not support device storage.");let f=await ie({...ee,type:"storage",id:D(S),payload:l});if(!f||!("storage"in f)||f.op!==l.op)throw new P("HOST_REJECTED","Host did not return storage data.");return f},Oe=(l,f)=>T?.features?.popovers!==!0&&!(T?.surface==="popover"&&T.popover?.id===l)?Promise.reject(new P("UNSUPPORTED","This host does not support popovers.")):W({...ee,type:"popover-close",id:D(S),payload:f?{id:l,reason:f}:{id:l}}),Nr=(l,f)=>T?.features?.popovers!==!0&&!(T?.surface==="popover"&&T.popover?.id===l)?Promise.reject(new P("UNSUPPORTED","This host does not support popovers.")):W({...ee,type:"popover-anchor",id:D(S),payload:{id:l,active:f}});return t.addEventListener("keydown",Nt,!0),t.addEventListener("pointerover",ct),t.addEventListener("pointermove",ct),t.addEventListener("pointerout",g),t.addEventListener("focus",U),t.addEventListener("blur",B),{onAction:(l)=>(b=l,()=>{if(b===l)b=null}),listProjects:async()=>{let l=await Ge({kind:"projects"});if(l.kind!=="projects")throw new P("HOST_REJECTED","Expected projects.");return l},listWorktrees:async(l)=>{let f=await Ge({kind:"worktrees",projectId:l});if(f.kind!=="worktrees")throw new P("HOST_REJECTED","Expected worktrees.");return f},listSessions:async(l)=>{let f=await Ge({kind:"sessions",projectId:l});if(f.kind!=="sessions")throw new P("HOST_REJECTED","Expected sessions.");return f},onProjects:(l)=>Lt({kind:"projects"},(f)=>{if(f.kind==="projects")l(f)}),onWorktrees:(l,f)=>Lt({kind:"worktrees",projectId:l},(C)=>{if(C.kind==="worktrees")f(C)}),onSessions:(l,f)=>Lt({kind:"sessions",projectId:l},(C)=>{if(C.kind==="sessions")f(C)}),onRunningShells:(l,f)=>oo(l,f),readShellOutput:async(l,f)=>{te(l,tn);let C=f?.cursor;if(C!==void 0&&(!Number.isInteger(C)||C<0))throw new P("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let M=f?.tailBytes;if(M!==void 0&&(!Number.isInteger(M)||M<1||M>nn))throw new P("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${nn}.`);let ne=await ie({...ee,type:"shell-output",id:D(S),payload:{shellId:l,cursor:C,tailBytes:M}});if(!ne||typeof ne.output!=="string"||!Number.isFinite(ne.cursor))throw new P("HOST_REJECTED","Host did not return shell output.");return ne},stopShell:async(l)=>{if(te(l,tn),(await ie({...ee,type:"shell-stop",id:D(S),payload:{shellId:l}}))?.stopped!==!0)throw new P("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(l)=>{te(l),await W({...ee,type:"open-session",id:D(S),payload:{sessionId:l}})},storage:{get:async(l,f)=>{let C=En(f),M={op:"get",key:l};if(C)M.scope=C;let ae=await Be(M);return ae.op==="get"&&ae.found?ae.value:void 0},set:async(l,f,C)=>{let M=En(C),ae={op:"set",key:l,value:f};if(M)ae.scope=M;await Be(ae)},delete:async(l,f)=>{let C=En(f),M={op:"delete",key:l};if(C)M.scope=C;await Be(M)},keys:async(l)=>{let f=En(l),C={op:"keys"};if(f)C.scope=f;let M=await Be(C);if(M.op!=="keys")throw new P("HOST_REJECTED","Expected storage keys.");return M.keys}},onReady:(l)=>{if(r.add(l),T)l(T);return()=>{r.delete(l)}},onDirectory:(l)=>{if(s.add(l),T)l(T.directory);return()=>{s.delete(l)}},onSession:(l)=>{if(a.add(l),T)l(T.session);return()=>{a.delete(l)}},onSessionLifecycle:(l)=>{if(c.add(l),me)l(me);return()=>{c.delete(l)}},onConnection:(l)=>{if(p.add(l),T)l(T.connection);return()=>{p.delete(l)}},onSettings:(l)=>{if(m.add(l),T)l(T.settings);return()=>{m.delete(l)}},onItem:(l)=>{if(d.add(l),T)l(T.item);return()=>{d.delete(l)}},onBlock:(l)=>{if(h.add(l),T?.block)l(T.block);return()=>{h.delete(l)}},onServiceEvent:(l)=>(_.add(l),()=>{_.delete(l)}),onStatusControl:(l)=>(u.add(l),()=>{u.delete(l)}),onPopoverClosed:(l)=>(y.add(l),()=>{y.delete(l)}),setStatusControls:(l)=>{if(T?.features?.statusControls!==!0)return Promise.reject(new P("UNSUPPORTED","This host does not support status controls."));if(!Br(l))return Promise.reject(new P("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return W({...ee,type:"status-controls",id:D(S),payload:{controls:l}})},openPopover:(l)=>{if(T?.features?.popovers!==!0)return Promise.reject(new P("UNSUPPORTED","This host does not support popovers."));if(!po(l))return Promise.reject(new P("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return W({...ee,type:"popover-open",id:D(S),payload:l})},closePopover:Oe,setPopoverAnchorActive:Nr,onResolve:(l)=>(k=l,()=>{if(k===l)k=null}),toast:(l)=>{let f=l.message.trim();if(!f||f.length>an)return Promise.reject(new P("HOST_REJECTED",`Toast message must contain 1 to ${an} characters.`));if(l.copy&&l.copy!==!0&&(!l.copy.text.length||l.copy.text.length>cn))return Promise.reject(new P("HOST_REJECTED",`Toast copy text must contain 1 to ${cn} characters.`));return W({channel:H,v:j,type:"toast",id:D(S),payload:{...l,message:f}})},openUrl:(l)=>W({channel:H,v:j,type:"open-url",id:D(S),payload:{url:l}}),openCommit:(l)=>ho(l)?W({channel:H,v:j,type:"open-commit",id:D(S),payload:{sha:l}}):Promise.reject(new P("HOST_REJECTED","Commit id must be 7 to 64 hex characters.")),answerBlock:(l)=>W({channel:H,v:j,type:"block-answer",id:D(S),payload:{text:l.trim().slice(0,mo)}}),openSurface:(l)=>W({channel:H,v:j,type:"open-surface",id:D(S),payload:{surfaceId:l}}),writeClipboard:(l)=>W({channel:H,v:j,type:"clipboard-write",id:D(S),payload:{text:l}}),compose:(l)=>W({channel:H,v:j,type:"compose",id:D(S),payload:l}),attach:(l)=>W({channel:H,v:j,type:"attach",id:D(S),payload:gt(l)}),startSession:async(l)=>{if(l.projectId!==void 0)te(l.projectId);let f=l.worktree;if(f&&f!==!0)if(f.kind==="existing")te(f.directory);else{if(f.name!==void 0)te(f.name,200);if(f.baseBranch!==void 0)te(f.baseBranch,200)}let C=await ie({channel:H,v:j,type:"start-session",id:D(S),payload:To(l)},e.requestTimeoutMs??180000);if(!_o(C))throw new P("HOST_REJECTED","Host did not return a session.");return C},prompt:(l)=>ie({channel:H,v:j,type:"prompt",id:D(S),payload:bo(l)}).then((f)=>{if(!Eo(f))throw new P("HOST_REJECTED","Host did not return a prompt result.");return f}),sessionLink:(l)=>W({channel:H,v:j,type:"session-link",id:D(S),payload:gt(l)}),close:()=>W({channel:H,v:j,type:"close",id:D(S)}),oauthStart:()=>W({channel:H,v:j,type:"oauth-start",id:D(S)}),oauthDisconnect:()=>W({channel:H,v:j,type:"oauth-disconnect",id:D(S)}),request:(l)=>(fn(l.path)?ie({channel:H,v:j,type:"request",id:D(S),payload:l}):fs()).then((f)=>{if(!mn(f))throw new P("HOST_REJECTED","Host request result was empty.");return f}),serviceRequest:(l)=>(fn(l.path)?ie({channel:H,v:j,type:"service-request",id:D(S),payload:l}):fs()).then((f)=>{if(!mn(f))throw new P("HOST_REJECTED","Host service request result was empty.");return f}),serviceStatus:()=>ie({channel:H,v:j,type:"service-status",id:D(S)}).then((l)=>{if(!Ro(l))throw new P("HOST_REJECTED","Host did not return service status.");return l}),readFile:(l)=>(yt(l)?ie({channel:H,v:j,type:"file-read",id:D(S),payload:{path:l}}):_n()).then((f)=>{if(!Ao(f))throw new P("HOST_REJECTED","Host did not return file content.");return f}),writeFile:(l,f)=>{if(!yt(l))return _n();if(f.length>dn)return Promise.reject(new P("FILE_TOO_LARGE",`Content is over ${dn} characters.`));return ie({channel:H,v:j,type:"file-write",id:D(S),payload:{path:l,content:f}}).then((C)=>{if(!Io(C))throw new P("HOST_REJECTED","Host did not confirm the write.");return C})},listDir:(l)=>(yt(l)?ie({channel:H,v:j,type:"file-list",id:D(S),payload:{path:l}}):_n()).then((f)=>{if(!Oo(f))throw new P("HOST_REJECTED","Host did not return directory entries.");return f}),stat:(l)=>(yt(l)?ie({channel:H,v:j,type:"file-stat",id:D(S),payload:{path:l}}):_n()).then((f)=>{if(!wo(f))throw new P("HOST_REJECTED","Host did not return file status.");return f}),generate:(l)=>{let f=l.prompt.trim(),C=l.system?.trim();if(f.length===0||f.length>un)return Promise.reject(new P("HOST_REJECTED",`Prompt must be 1 to ${un} characters.`));if(C!==void 0&&(C.length===0||C.length>pn))return Promise.reject(new P("HOST_REJECTED",`System prompt must be 1 to ${pn} characters.`));let M=l.maxOutputTokens===void 0?void 0:Math.min(go,Math.max(1,Math.floor(l.maxOutputTokens)));if(M!==void 0&&!Number.isFinite(M))return Promise.reject(new P("HOST_REJECTED","maxOutputTokens must be a number."));let ae={prompt:f};if(C!==void 0)ae.system=C;if(M!==void 0)ae.maxOutputTokens=M;return ie({channel:H,v:j,type:"generate",id:D(S),payload:ae},e.requestTimeoutMs??yo).then((ne)=>{if(!Co(ne))throw new P("HOST_REJECTED","Host did not return generated text.");return ne})},onLateGenerateResult:(l)=>{I.add(l);for(let f of w.splice(0))x([l],f);return V(),()=>{I.delete(l)}},setBadge:(l)=>W({channel:H,v:j,type:"badge",id:D(S),payload:{count:ko(l)}}),setHeight:(l)=>W({channel:H,v:j,type:"resize",id:D(S),payload:{height:xo(l)}}),onFileOpen:(l)=>{if(L.add(l),!X)X=!0,t.addEventListener("keydown",Ut,!0);if(le)l(le);return()=>{L.delete(l)}},onFileSnapshot:(l)=>(v=l,()=>{if(v===l)v=null}),onFileSaved:(l)=>(N.add(l),()=>{N.delete(l)}),reportFileChange:(l)=>Xe({...ee,type:"file-change",payload:{dirty:l.dirty,edited:l.edited}}),requestFileSave:ht,reportFileUnsupported:()=>Xe({...ee,type:"file-unsupported"}),dispose:()=>{for(let l of se.keys())Z({...ee,type:"workspace-unsubscribe",id:D(S),payload:{subscriptionId:l}});se.clear();for(let l of Y.keys())Z({...ee,type:"shells-unsubscribe",id:D(S),payload:{subscriptionId:l}});if(Y.clear(),F=!0,k=null,b=null,v=null,L.clear(),N.clear(),X)t.removeEventListener("keydown",Ut,!0);t.removeEventListener("message",de),t.removeEventListener("keydown",Nt,!0),t.removeEventListener("pointerover",ct),t.removeEventListener("pointermove",ct),t.removeEventListener("pointerout",g),t.removeEventListener("focus",U),t.removeEventListener("blur",B);for(let l of K.values())clearTimeout(l.timer),l.reject(new P("HOST_UNAVAILABLE","Host client was disposed."));K.clear(),r.clear(),s.clear(),a.clear(),c.clear(),p.clear(),m.clear(),d.clear(),h.clear(),_.clear(),u.clear(),y.clear(),I.clear(),w.length=0}}};var ms=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var Nd=new Set(ms);var _s=["none","agent","user"];var Dd=new Set(_s);var q,Ss,Ic,et,Po,bn,gs,Sn,ys,No,Uo,Oc,$t=Symbol.for("pv"),kn={},xn=[],wc=/^m(i|n|o|s|text|space)$/,Lo=Array.isArray,Ts=xn.slice,dt=Object.assign;function lt(e){e&&e.parentNode&&e.remove()}function gn(e,t,n,o,r){var s={type:e,props:t,key:n,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:$t,__v:r||++Ss,__i:-1,__u:0};return!r&&q.vnode&&q.vnode(s),s}function be(e){return e.children}function yn(e,t){this.props=e,this.context=t,this.__g=0}function tt(e,t){if(t==null)return e.__&&tt(e.__,e.__i+1);for(var n;t<e.__k.length;t++)if((n=e.__k[t])&&n.__e)return n.__e;return typeof e.type!="function"||e.props.__P?null:tt(e)}function Cc(e){var t,n=e.__v,o=n.__e,r=[],s=[],a=e.__P;a&&((t=dt({constructor:$t},n)).__v=n.__v+1,q.vnode&&q.vnode(t),Do(a,t,n,e.__n,a.namespaceURI,32&n.__u?[o]:null,r,o||tt(n),32&n.__u,s),t.__v=n.__v,t.__.__k[t.__i]=t,Is(r,t,s),n.__=n.__e=null,t.__e!=o&&bs(t))}function bs(e){if((e=e.__)&&e.__c&&!e.props.__P)return e.__e=null,e.__k.some(function(t){return t&&(e.__e=t.__e)}),bs(e)}function Es(e){(8&e.__g||(e.__g|=8,et.push(e),bn++))&&Po==q.debounceRendering||((Po=q.debounceRendering)||queueMicrotask)(ks)}function ks(){try{for(var e,t=1;et.length;)et.length>t&&et.sort(gs),e=et.shift(),t=et.length,8&e.__g&&Cc(e)}finally{(bn=et.length)&&(Po||queueMicrotask)(ks)}}function xs(e,t,n,o,r,s,a,c,p,m,d){var h,_,u,y,I,w,k=o.__k||xn,b=t.length;for(p=vc(n,t,k,p,b),h=0;h<b;h++)(u=n.__k[h])!=null&&(_=~u.__i&&k[u.__i]||kn,u.__i=h,w=Do(e,u,_,r,s,a,c,p,m,d),y=u.__e,(_.ref!=u.ref||8&_.__u)&&(_.ref&&$o(_.ref,null,u,_),u.ref&&d.push(u.ref,u.__c||y,u)),I=I||y,4&u.__u?(p=Rs(u,p,e,!_.__v),_.__e&&(_.__e=null)):typeof u.type=="function"&&w!==void 0?p=w:y&&(p=y.nextSibling),u.__u&=-21);return n.__e=I,p}function vc(e,t,n,o,r){var s,a,c,p,m,d,h,_,u,y=n.length,I=y,w=0,k=0,b=e.__k=Array(r);for(s=0;s<r;s++)(a=t[s])!=null&&typeof a!="boolean"&&typeof a!="function"?(typeof a!="object"||a.constructor===String?a=b[s]=gn(null,a):Lo(a)?a=b[s]=gn(be,{children:a}):a.constructor===$t&&a.__b?a=b[s]=gn(a.type,a.props,a.key,a.ref,a.__v):b[s]=a,p=s+w,a.__=e,a.__b=e.__b+1,c=null,~(m=a.__i=Mc(a,n,p,I))&&(I--,(c=n[m])&&(c.__u|=2)),c&&c.__v?(a.__u|=16,m==p-1?w--:m==p+1?w++:m!=p&&(m>p?w--:w++,k=1)):(~m||(r>y?w--:r<y&&w++),typeof a.type!="function"&&(a.__u|=4))):b[s]=null;if(k){for(d=[],h=[],s=0;s<r;s++)if((a=b[s])&&16&a.__u){for(w=0,_=d.length;w<_;)d[u=w+_>>1]<a.__i?w=u+1:_=u;d[w]=a.__i,h[s]=w+1}for(w=d.length;s--;)h[s]&&(h[s]==w?w--:b[s].__u|=4)}if(I)for(s=0;s<y;s++)!(c=n[s])||2&c.__u||(c.__e==o&&(o=tt(c)),Go(c,c));return o}function Rs(e,t,n,o){var r,s,a,c;if(typeof e.type=="function"){if(e.props.__P)return t;if(r=e.__k)for(s=0;s<r.length;s++)r[s]&&(r[s].__=e,t=Rs(r[s],t,n,!1));return t}for(t&&!t.parentNode&&(t=tt(e))&&!t.parentNode&&(t=null),a=e.__e,c=t;c&&c.nodeType==8;)c=c.nextSibling;for(a!=c&&(!o&&n.moveBefore&&a.parentNode?n.moveBefore(a,t):n.insertBefore(a,t||null)),t=a;(t=t&&t.nextSibling)&&t.nodeType==8&&!t.data.startsWith("$s"););return t}function Mc(e,t,n,o){var r,{key:s,type:a}=e,c=t[n],p=c&&!(2&c.__u);if(c===null&&s==null||p&&s==c.key&&a==c.type)return n;if(o>(p?1:0)){for(r=n-1;r>=0;r--)if((c=t[r])&&!(2&c.__u)&&s==c.key&&a==c.type)return r;for(r=n+1;r<t.length;r++)if((c=t[r])&&!(2&c.__u)&&s==c.key&&a==c.type)return r}return-1}function hs(e,t,n){n==null&&(n=""),t[0]=="-"?e.setProperty(t,n):e[t]=n}function hn(e,t,n,o,r){var s,a;if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof o=="string"&&(e.style.cssText=o=""),o)for(t in o)n&&t in n||hs(e.style,t);if(n)for(t in n)o&&n[t]==o[t]||hs(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")typeof n!="function"&&(n=null),typeof o!="function"&&(o=null),(e.__e||(e.__e={}))[t]=n,n&&o||(a=Uo[t]||(Uo[t]=Pc(t)),(e.__a||(e.__a={}))[t]=No,s=t!=(t=t.replace(ys,"$1")),(t=t.slice(2))[0]<"a"&&(t=t.toLowerCase()),n?e.addEventListener(t,a,s):e.removeEventListener(t,a,s));else{if(r=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{return void(e[t]=n==null?"":n)}catch(c){}if(typeof n=="function")return;n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n)}}function Pc(e){return function(t){var n=this.__e;if(n){if(n=n[e],t[Sn]==null)t[Sn]=No++;else if(t[Sn]<this.__a[e])return;return n(q.event?q.event(t):t)}}}function Do(e,t,n,o,r,s,a,c,p,m){var d,h,_,u,y,I,w,k,b,L,N,v,le,X,K,se,Y,F,S=t.type;if(t.constructor!==$t)return null;128&n.__u&&(p=32&n.__u,d=n.__c.__z)&&(t.__u|=p,h=s=[],d.nodeType==8?c=Tn(d,s):s.push(d),c=s[0]||c),(d=q.__b)&&d(t);e:if(typeof S=="function"){_=a.length;try{if(k=t.props,b=(d=S.prototype)&&d.render,L=(d=S.contextType)&&o[d.__c],N=d?L?L.props.value:d.__:o,(u=n.__c)?(t.__c=u,2&u.__g&&(u.__g|=1)):(b?t.__c=u=new S(k,N):(t.__c=u=new yn(k,N),u.constructor=S,u.render=Nc),L&&L.sub(u),u.state||(u.state={}),u.__n=o,u.__g|=8,u.__h=[],u.__k=[]),b&&(u.__s||(u.__s=u.state),S.getDerivedStateFromProps&&(u.__s==u.state&&(u.__s=dt({},u.__s)),dt(u.__s,S.getDerivedStateFromProps(k,u.__s)))),y=u.props,I=u.state,u.__v=t,n.__c){if(k!==y&&b&&!S.getDerivedStateFromProps&&u.componentWillReceiveProps&&u.componentWillReceiveProps(k,N),t.__v==n.__v&&!(8&u.__g)||!(4&u.__g)&&u.shouldComponentUpdate&&u.shouldComponentUpdate(k,u.__s,N)===!1){t.__v!=n.__v&&(u.props=k,u.state=u.__s,u.__g&=-9),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(T){T&&(T.__=t)}),xn.push.apply(u.__h,u.__k),u.__k=[],u.__h.length&&a.push(u),c=tt(n);break e}u.componentWillUpdate&&u.componentWillUpdate(k,u.__s,N),b&&u.componentDidUpdate&&u.__h.push(function(){u.componentDidUpdate(y,I,w)})}else b&&!S.getDerivedStateFromProps&&u.componentWillMount&&u.componentWillMount(),b&&u.componentDidMount&&u.__h.push(u.componentDidMount);u.context=N,u.props=k,u.__P=e,u.__g&=-5,v=q.__r,le=b?25:0;do u.__g&=-9,v&&v(t),d=u.render(u.props,u.state=u.__s,u.context);while(8&u.__g&&++le<25);b&&(xn.push.apply(u.__h,u.__k),u.__k=[]),u.state=u.__s,u.getChildContext&&(o=dt({},o,u.getChildContext())),b&&n.__c&&u.getSnapshotBeforeUpdate&&(w=u.getSnapshotBeforeUpdate(y,I)),X=d&&d.type===be&&d.key==null?d.props.children:d,k.__P&&(d=c,r=(e=k.__P).namespaceURI,p=s=null,n.props&&n.props.__P!=e&&(n.__k.some(function(T){T&&Go(T,T)}),n.__k=null),c=n.__k?tt(n,0):null),c=xs(e,Lo(X)?X:[X],t,n,o,r,s,a,c,p,m),k.__P&&(t.__e=null,c=d),t.__u&=-161,h&&h.some(lt),u.__h.length&&a.push(u),1&u.__g&&(u.__g&=-4)}catch(T){if(a.length=_,t.__v=null,p||s)if(T&&T.then){if(t.__u|=128|p,s){for(~(Y=s.indexOf(c||void 0))||(Y=s.length);(F=s[Y-1])&&F.nodeType==8;)Y--;for(;Y<s.length;Y++)if(F=s[Y])if(s[Y]=null,K){if(F==se)break}else{if(F.nodeType!=8)break;F.data.startsWith("$s")&&(se=Tn(K=F))}}if(!K){for(;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;K=c}(d=Tn(K=t.__c.__z||(t.__c.__z=K)))?(t.__e=K,c=d):t.__e=c,c=c&&c.nextSibling}else s&&s.some(lt);else t.__e=n.__e;t.__k||(t.__k=n.__k||[]),T&&T.then||As(t),q.__e(T,t,n)}}else c=t.__e=Uc(n.__e,t,n,o,r,s,a,p,m,e);return(d=q.diffed)&&d(t),c}function Tn(e,t){if(e&&e.nodeType==8&&e.data.startsWith("$s"))for(var n=1;e=e.nextSibling;){if(e.nodeType==8){if(e.data.startsWith("$s"))n++;else if(e.data.startsWith("/$s")&&!--n)return e}t&&t.push(e)}}function As(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some(As))}function Is(e,t,n){for(var o=0;o<n.length;)$o(n[o++],n[o++],n[o++]);q.__c&&q.__c(t,e),e.some(function(r){try{e=r.__h,r.__h=[],e.some(function(s){s.call(r)})}catch(s){q.__e(s,r.__v)}})}function Uc(e,t,n,o,r,s,a,c,p,m){var d,h,_,u,y,I,w,k,b=n.props||kn,{props:L,type:N}=t;if(N=="svg"?r="http://www.w3.org/2000/svg":N=="math"?r="http://www.w3.org/1998/Math/MathML":r||(r="http://www.w3.org/1999/xhtml"),s){for(d=0;d<s.length;d++)if((y=s[d])&&(N?y.localName==N:y.nodeType==3)){e=y,s[d]=null;break}}if(!e){if(k=m.ownerDocument||document,!N)return k.createTextNode(L);e=k.createElementNS(r,N,L.is?L:m),c&&(q.__m&&q.__m(t,s),c=!1),s=null}if(N){if(m=N=="template"&&e.content||e,s=N=="textarea"&&L.defaultValue!=null?null:s&&Ts.call(m.childNodes),!c&&s)for(b={},d=0;d<e.attributes.length;d++)b[(y=e.attributes[d]).name]=y.value;for(d in b)y=b[d],d=="dangerouslySetInnerHTML"?_=y:d=="children"||(d in L)||d=="value"&&("defaultValue"in L)||d=="checked"&&("defaultChecked"in L)||hn(e,d,null,y,r);for(d in L)y=L[d],d=="children"?u=y:d=="dangerouslySetInnerHTML"?h=y:d=="value"?I=y:d=="checked"?w=y:c&&typeof y!="function"||b[d]===y||hn(e,d,y,b[d],r);h?(c||_&&(h.__html==_.__html||h.__html==e.innerHTML)||(e.innerHTML=h.__html),t.__k=[]):(_&&(e.textContent=""),(N=="foreignObject"||r=="http://www.w3.org/1998/Math/MathML"&&wc.test(N))&&(r="http://www.w3.org/1999/xhtml"),xs(m,Lo(u)?u:[u],t,n,o,r,s,a,s?s[0]:n.__k&&tt(n,0),c,p),s&&s.some(lt)),c&&N!="textarea"||(d="value",N=="progress"&&I==null?e.removeAttribute(d):I==null||I===e[d]&&(N!="progress"||I)||hn(e,d,I,b[d],r),d="checked",w!=null&&w!=e[d]&&hn(e,d,w,b[d],r))}else b===L||c&&e.data==L||(e.data=L);return e}function $o(e,t,n,o){try{typeof e=="function"?t?t.__x=e(t)||1:o&&(o=o.__c||o.__e)&&(t=o.__x)&&(o.__x=null,typeof t=="function"?t():e(null)):e.current=t}catch(r){q.__e(r,n)}}function Go(e,t,n){var o,r,s,a;if(q.unmount&&q.unmount(e),!(o=e.ref)||o.current&&o.current!=e.__e||$o(o,null,t,e),o=e.__c){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(c){q.__e(c,t)}o.__P=o.__n=null}if(o=e.__k)for(a=0;a<o.length;a++)o[a]&&Go(o[a],t,typeof e.type!="function"||n&&!e.props.__P);!n&&(o=e.__c)&&(o=o.__z)&&(r=Tn(o,s=[]))&&(o==e.__e&&s.some(lt),lt(r),lt(o)),n||lt(e.__e),e.__e=e.__c=e.__=null}function Nc(e,t,n){return this.constructor(e,n)}function Os(e,t){var n,o,r,s;q.__&&q.__(e,t),t.nodeType==9&&(t=t.documentElement),o=(n=e&&32&e.__u)?null:t.__k,t.__k=gn(be,{children:[e]}),r=[],s=[],Do(t,t.__k,o||kn,kn,t.namespaceURI,o?null:t.firstChild?Ts.call(t.childNodes):null,r,o?o.__e:t.firstChild,n,s),Is(r,t.__k,s),t.__k.props.children=null}q={__e:function(e,t,n,o){for(var r,s,a;t=t.__;)if((r=t.__c)&&!(1&r.__g)){r.__g|=4;try{if((a=(s=r.constructor)&&s.getDerivedStateFromError)&&r.setState(s.getDerivedStateFromError(e)),r.componentDidCatch&&(r.componentDidCatch(e,o||{}),a=1),a&&8&r.__g)return void(r.__g|=2)}catch(c){e=c}}throw bn=0,e}},Ss=0,Ic=function(e){return e!=null&&e.constructor===$t},yn.prototype.setState=function(e,t){var n=this.__s;n&&n!=this.state||(n=this.__s=dt({},this.state)),typeof e=="function"&&(e=e(dt({},n),this.props)),e&&(dt(n,e),this.__v&&(t&&this.__k.push(t),Es(this)))},yn.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),Es(this))},yn.prototype.render=be,et=[],bn=0,gs=function(e,t){return e.__v.__b-t.__v.__b},Sn=Symbol(),ys=/(PointerCapture)$|Capture$/i,No=0,Uo={},Oc=0;var Tt,he,Bo,ws,Ho=Object.is,Rn=0,$s=[],jo=[],_e=q,{__b:Cs,__r:vs,diffed:Ms,__c:Ps,unmount:Us,__:Ns}=_e;function An(e,t){_e.__h&&_e.__h(he,e,Rn||t),Rn=0;var n=he.__H||(he.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function O(e){return Rn=1,Lc(Gs,e)}function Lc(e,t,n){var o=An(Tt++,2);if(o.t=e,!o.__c&&(o.__=[n?n(t):Gs(void 0,t),function(s){var a=(o.__N||o.__)[0],c=o.t(a,s);Ho(a,c)||(o.__N=[c,o.__[1]],o.__c.setState({}))}],o.__c=he,!he.__f)){he.__f=!0;var r=he.shouldComponentUpdate;he.shouldComponentUpdate=function(s,a,c){var p=this.__H;if(!p)return!0;var m=!1,d=this.props!=s;if(p.__.some(function(_){_.__N&&(m=!0,Ho(_.__[0],_.__N[0])||(d=!0))}),r){var h=r.call(this,s,a,c);return m?h||d:h}return!m||d}}return o.__}function Se(e,t){var n=An(Tt++,3);!_e.__s&&Xo(n.__H,t)&&(n.__P=!0,n.__=e,n.u=t,he.__H.__h.push(n))}function Vo(e,t){var n=An(Tt++,4);!_e.__s&&Xo(n.__H,t)&&(n.__P=!1,n.__=e,n.u=t,he.__h.push(n))}function we(e){return Rn=5,Bt(function(){return{current:e}},[])}function Bt(e,t){var n=An(Tt++,7);return Xo(n.__H,t)&&(n.__=e(),n.__H=t),n.__}function Dc(){var e;do{for(;e=jo.shift();)try{Gt(e)}catch(n){_e.__e(n,{__:(e=e.__P)&&e.__v})}for(;e=$s.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(Gt),t.__h.some(Fo),t.__h=[]}catch(n){t.__h=[],_e.__e(n,e.__v)}}}while(jo.length)}_e.__b=function(e){he=null,Cs&&Cs(e)},_e.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),Ns&&Ns(e,t)},_e.__r=function(e){vs&&vs(e),Tt=0;var t=(he=e.__c).__H;t&&(Bo==he?he.__h=[]:(t.__h.some(Gt),t.__h.some(Fo),Tt=0),t.__h=[],t.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0})),Bo=he},_e.diffed=function(e){Ms&&Ms(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&Ds($s.push(t)),t.__H.__.some(function(n){n.u&&(n.__H=n.u)})),Bo=he=null},_e.__c=function(e,t){t.some(function(n){try{n.__h.some(Gt),n.__h=n.__h.filter(function(o){return!o.__||Fo(o)})}catch(o){n.__h=[function(){throw o}]}}),Ps&&Ps(e,t)},_e.unmount=function(e){Us&&Us(e);var t,n,o=e.__c;o&&o.__H&&(o.__H.__.some(function(r){try{if(r.__P&&r.__c){if(n===void 0){for(n=e.__;n&&(!n.__c||!n.__c.__P);)n=n.__;n=n&&n.__c}r.__P=n,Ds(jo.push(r))}else Gt(r)}catch(s){t=s}}),o.__H=void 0,t&&_e.__e(t,o.__v))};var Ls=typeof requestAnimationFrame=="function";function $c(e){var t,n=function(){clearTimeout(o),Ls&&cancelAnimationFrame(t),setTimeout(e)},o=setTimeout(n,35);Ls&&(t=requestAnimationFrame(n))}function Ds(e){e!=1&&ws==_e.requestAnimationFrame||((ws=_e.requestAnimationFrame)||$c)(Dc)}function Gt(e){var t=he,n=e.__c;typeof n=="function"&&(e.__c=void 0,n()),he=t}function Fo(e){var t=he;e.__c=e.__(),he=t}function Xo(e,t){return!e||e.length!=t.length||t.some(function(n,o){return!Ho(n,e[o])})}function Gs(e,t){return typeof t=="function"?t(e):t}var Gc=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],Bc=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],Bs=(e,t)=>{t.style.colorScheme=e.mode;for(let[n,o]of Gc)t.style.setProperty(n,e.tokens[o]);for(let[n,o,r]of Bc){let s=e.tokens[r]??"";t.style.setProperty(n,s),t.style.setProperty(o,s)}t.style.setProperty("font-family",e.tokens.font),t.style.setProperty("font-size","0.875rem"),t.style.setProperty("line-height","1.45"),t.style.setProperty("color",e.tokens.foreground)},Wo=(e,t)=>{if(Bs(e.theme,t),t.dataset)t.dataset.ocSurface=e.surface,t.dataset.ocTheme=e.theme.mode};var Hc={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},ce=(e,t)=>`var(--${e}, var(--oc-${Hc[e]}, ${t}))`,Ke=ce("surface-background","transparent"),On=ce("surface-elevated","transparent"),bt=ce("surface-elevated-foreground","inherit"),Me=ce("surface-foreground","inherit"),ue=ce("surface-muted-foreground","gray"),jc=ce("surface-muted","transparent"),ut=ce("interactive-border","currentColor"),Ce=ce("interactive-hover","transparent"),pt=ce("interactive-active","transparent"),Ko=ce("interactive-selection","transparent"),zo=ce("interactive-selection-foreground","inherit"),We=ce("primary","currentColor"),qo=ce("primary-text","inherit"),Yo=ce("error-text","inherit"),Fc=ce("font-sans","inherit"),Jo=ce("font-mono","monospace"),Vs=ce("radius","9px"),Qo=`calc(${Vs} - 2px)`,Hs=`calc(${Vs} - 4px)`,pe=(e,t,n="transparent")=>`color-mix(in srgb, ${e} ${t}%, ${n})`,js=`background-image: linear-gradient(${Ce}, ${Ce});`,Zo=(e,t="0.5px")=>`box-shadow: inset 0 0 0 ${t} ${e}, var(--oc-sdk-field-lift);`,er="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",Fs="box-shadow: var(--oc-sdk-lit);",tr=`inset 0 0.5px 0 0 ${pe(Me,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,Vc=`
:root {
  --oc-sdk-edge: ${pe(Me,16)};
  --oc-sdk-field-bg: ${On};
  --oc-sdk-raised-bg: ${Ke};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${pe(Me,14)};
  --oc-sdk-field-bg: ${pe(Ke,50,On)};
  --oc-sdk-raised-bg: ${On};
  --oc-sdk-field-lift: ${tr};
  --oc-sdk-raised-lift: ${tr};
  --oc-sdk-lit: ${tr};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,In=(e)=>{let t=ce(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${t}; --oc-sdk-tone-text: ${ce(`${e}-text`,"inherit")}; }`},Xc=`
.oc-sdk { box-sizing: border-box; font-size: 0.875rem; line-height: 1.45; }
.oc-sdk *, .oc-sdk *::before, .oc-sdk *::after { box-sizing: border-box; }
/* :where() keeps the reset at zero specificity so every primitive class below overrides it. */
:where(.oc-sdk) :where(button, input, textarea), :where(button.oc-sdk, input.oc-sdk, textarea.oc-sdk) { font: inherit; color: inherit; margin: 0; }
:where(.oc-sdk) :where(button), :where(button.oc-sdk) { cursor: pointer; background: none; border: 0; padding: 0; }
.oc-sdk button:disabled, button.oc-sdk:disabled, .oc-sdk[aria-disabled="true"], .oc-sdk [aria-disabled="true"] { opacity: .5; pointer-events: none; }

.oc-sdk-btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; height: 32px; padding: 0 12px; border: 1px solid transparent; font-size: 0.875rem; font-weight: 500; line-height: 1; white-space: nowrap; }
.oc-sdk-btn[data-size="sm"] { gap: 6px; height: 28px; padding: 0 10px; font-size: 0.8125rem; }
.oc-sdk-btn[data-size="xs"] { gap: 4px; height: 24px; padding: 0 8px; font-size: 0.75rem; }
.oc-sdk-btn[data-loading="true"] { opacity: .5; pointer-events: none; }
.oc-sdk-btn > .oc-sdk-spinner-ring { width: 14px; height: 14px; }

.oc-sdk-field { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.oc-sdk-field-label { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-field-note { font-size: 0.75rem; }
.oc-sdk-input { display: block; width: 100%; min-width: 0; height: 32px; padding: 0 10px; border: 0; font-size: 0.875rem; line-height: 1.45; appearance: none; }
textarea.oc-sdk-input { height: auto; padding: 8px 10px; resize: vertical; }

.oc-sdk-search { position: relative; min-width: 0; }
.oc-sdk-search .oc-sdk-input { padding-left: 34px; padding-right: 34px; }
.oc-sdk-search-icon { position: absolute; left: 11px; top: 50%; transform: translateY(-50%); pointer-events: none; }
.oc-sdk-search-clear { position: absolute; right: 6px; top: 50%; transform: translateY(-50%); display: none; align-items: center; justify-content: center; width: 24px; height: 24px; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-clear { display: inline-flex; }

.oc-sdk-select { position: relative; display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.oc-sdk-trigger { display: inline-flex; align-items: center; gap: 6px; align-self: flex-start; width: auto; max-width: 100%; min-width: 0; height: 28px; padding: 0 10px; border: 1px solid transparent; font-size: 0.8125rem; text-align: left; }
.oc-sdk-trigger-value { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-trigger-chevron { flex: 0 0 auto; }
.oc-sdk-popup { position: fixed; z-index: 50; display: flex; flex-direction: column; gap: 2px; min-width: 160px; max-width: calc(100vw - 16px); max-height: min(320px, calc(100vh - 16px)); overflow: auto; padding: 4px; border: 1px solid transparent; }
.oc-sdk-popup-search { flex: 0 0 auto; padding: 2px 2px 4px; }
.oc-sdk-popup-search .oc-sdk-input { height: 28px; font-size: 0.8125rem; }
.oc-sdk-option { display: flex; align-items: center; gap: 8px; width: 100%; padding: 6px 8px; font-size: 0.8125rem; text-align: left; }
.oc-sdk-option-label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-option-hint { flex: 0 0 auto; font-size: 0.75rem; }
.oc-sdk-option-check { flex: 0 0 auto; display: inline-flex; width: 14px; visibility: hidden; }
.oc-sdk-option[aria-selected="true"] > .oc-sdk-option-check { visibility: visible; }
.oc-sdk-popup-empty { padding: 8px; font-size: 0.8125rem; }

.oc-sdk-check { display: inline-flex; align-items: flex-start; gap: 8px; width: 100%; text-align: left; }
.oc-sdk-check-box { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; width: 14px; height: 14px; margin-top: 3px; border: 1px solid transparent; }
.oc-sdk-check-box > svg { display: none; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box > svg { display: block; }
.oc-sdk-check-thumb { flex: 0 0 auto; position: relative; width: 36px; height: 20px; }
.oc-sdk-check-thumb::after { content: ""; position: absolute; top: 2px; left: 2px; width: 16px; height: 16px; }
.oc-sdk-check-text { display: flex; flex-direction: column; min-width: 0; }
.oc-sdk-check-label { font-size: 0.875rem; }
.oc-sdk-check-desc { font-size: 0.75rem; }

.oc-sdk-tabs { display: inline-flex; gap: 2px; padding: 2px; max-width: 100%; overflow: auto; }
.oc-sdk-tab { display: inline-flex; align-items: center; gap: 6px; height: 28px; padding: 0 10px; border: 1px solid transparent; font-size: 0.8125rem; font-weight: 500; white-space: nowrap; }
.oc-sdk-tab-count { font-size: 0.75rem; font-variant-numeric: tabular-nums; }

.oc-sdk-badge { display: inline-flex; align-items: center; padding: 1px 6px; font-size: 11px; font-weight: 500; line-height: 16px; white-space: nowrap; }

.oc-sdk-list { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.oc-sdk-row { display: flex; align-items: center; gap: 8px; width: 100%; padding: 6px 8px; text-align: left; }
.oc-sdk-row-lead { flex: 0 0 auto; width: 64px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; }
.oc-sdk-row-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-row-sub { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-meta { flex: 0 0 auto; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-list-empty { padding: 16px 8px; text-align: center; font-size: 0.8125rem; }

.oc-sdk-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; padding: 40px 16px; text-align: center; }
.oc-sdk-empty-title { margin: 0; font-size: 0.8125rem; font-weight: 600; }
.oc-sdk-empty-body { margin: 0; max-width: 32rem; font-size: 0.8125rem; }
.oc-sdk-empty-action { margin-top: 12px; }

@keyframes oc-sdk-spin { to { transform: rotate(360deg); } }
.oc-sdk-spinner { display: inline-flex; align-items: center; gap: 8px; font-size: 0.8125rem; }
.oc-sdk-spinner-ring { width: 16px; height: 16px; border: 2px solid transparent; animation: oc-sdk-spin .8s linear infinite; }
.oc-sdk-spinner[data-size="sm"] .oc-sdk-spinner-ring { width: 12px; height: 12px; }

.oc-sdk-banner { display: flex; align-items: flex-start; gap: 12px; padding: 8px 12px; border: 1px solid transparent; }
.oc-sdk-banner-text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.oc-sdk-banner-title { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-banner-body { font-size: 0.8125rem; }
.oc-sdk-banner-action { flex: 0 0 auto; }

.oc-sdk-separator { display: flex; align-items: center; gap: 8px; width: 100%; margin: 8px 0; font-size: 0.75rem; }
.oc-sdk-separator::before, .oc-sdk-separator::after { content: ""; flex: 1 1 auto; height: 1px; }
.oc-sdk-separator[data-labeled="false"]::after { display: none; }
.oc-sdk-popup > .oc-sdk-separator { margin: 4px 0; }

.oc-sdk-progress { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.oc-sdk-progress-label { display: flex; justify-content: space-between; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-progress-track { height: 6px; overflow: hidden; }
.oc-sdk-progress-fill { height: 100%; transform-origin: left; transition: transform 200ms ease-out; }
.oc-sdk-progress-value { display: inline-flex; align-items: center; gap: 2px; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { font-weight: 600; }

.oc-sdk-menu { position: relative; display: inline-flex; }

.oc-sdk-text { white-space: pre-wrap; overflow-wrap: anywhere; }
.oc-sdk-text img { display: block; max-width: 100%; margin: 8px 0; }
`,Xs=`${Vc}
.oc-sdk { color: ${Me}; font-family: ${Fc}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${js} }
.oc-sdk-mono { font-family: ${Jo}; }
.oc-sdk-muted { color: ${ue}; }
${In("success")}${In("warning")}${In("error")}${In("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${We}; --oc-sdk-tone-text: ${qo}; }

.oc-sdk-btn { border-radius: ${Qo}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${Hs}; }
.oc-sdk-btn[data-variant="default"] { color: ${qo}; background: ${pe(We,10,Ke)}; border-color: ${pe(We,12)}; ${Fs} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${pe(We,16,Ke)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${pe(We,22,Ke)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${jc}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${Ce}, ${Ce}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${pt}, ${pt}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${bt}; ${er} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${Ce}, ${Ce}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${pt}, ${pt}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${Ce}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${pt}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${ce("status-error","red")}; color: ${Yo}; background: ${pe("var(--oc-sdk-tone)",7,Ke)}; border-color: ${pe("var(--oc-sdk-tone)",12)}; ${Fs} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${pe("var(--oc-sdk-tone)",9,Ke)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${pe("var(--oc-sdk-tone)",11,Ke)}; box-shadow: none; }

.oc-sdk-field-note { color: ${ue}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${Yo}; }
.oc-sdk-input { border-radius: ${Qo}; background: var(--oc-sdk-field-bg); color: ${bt}; ${Zo("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${ue}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${Ce}, ${Ce}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${Zo(pe(Me,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${Zo(ce("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${Jo}; }

.oc-sdk-search-icon { color: ${ue}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${We}; }
.oc-sdk-search-clear { border-radius: ${Hs}; color: ${ue}; }
.oc-sdk-search-clear:hover { background: ${Ce}; color: ${Me}; }

.oc-sdk-trigger { border-radius: ${Qo}; background: var(--oc-sdk-raised-bg); color: ${bt}; ${er} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${Ce}, ${Ce}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${pt}, ${pt}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${ue}; }
.oc-sdk-trigger-chevron { color: ${ue}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${bt}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${On}; background-clip: padding-box; color: ${bt}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${Ce}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${Ko}; color: ${zo}; }
.oc-sdk-option-check { color: ${Me}; }
.oc-sdk-option[data-destructive="true"] { color: ${Yo}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${pe(ce("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${ue}; }
.oc-sdk-popup-empty { color: ${ue}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${ut}; border-radius: 4px; color: ${Me}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${pe(Me,60,ut)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${ut}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${Ke}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${We}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(16px); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${js} }
.oc-sdk-check-desc { color: ${ue}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${pe(Me,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${ue}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${Me}; }
.oc-sdk-tab[aria-selected="true"] { color: ${zo}; background: ${Ko}; border-color: ${ut}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${bt}; background: var(--oc-sdk-raised-bg); ${er} }
.oc-sdk-tab-count { color: ${ue}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${pe(Me,6)}; color: ${ue}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${pe("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${Ce}; }
.oc-sdk-row[aria-selected="true"] { background: ${Ko}; color: ${zo}; }
.oc-sdk-row-lead { font-family: ${Jo}; color: ${ue}; }
.oc-sdk-row-sub { color: ${ue}; }
.oc-sdk-row-meta { color: ${ue}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${ue}; }

.oc-sdk-empty-body { color: ${ue}; }

.oc-sdk-spinner { color: ${ue}; }
.oc-sdk-spinner-ring { border-color: ${ut}; border-top-color: ${We}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${pe("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${ue}; }

.oc-sdk-separator { color: ${ue}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${pe(ut,40)}; }

.oc-sdk-progress-label { color: ${ue}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${pe(Me,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${We}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${ce("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${ce("success-text","inherit")}; }

.oc-sdk-text a { color: ${qo}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${pe(ut,60)}; }
`,J=`
${ro}
${Xc}
${Xs}`;var Ws="oc-sdk-ui-style",ze=(e)=>{while(e.firstChild)e.removeChild(e.firstChild)},Q=(e)=>{let t=document.getElementById(Ws);if(t instanceof HTMLStyleElement){if(t.textContent!==e)t.textContent=e;return}so(document);let n=document.createElement("style");n.id=Ws,n.textContent=e,document.head.appendChild(n)},R=(e,t)=>{let n=document.createElement(e);if(t)n.className=t;return n},ve=(e)=>{let t=R("button",e);return t.type="button",t},oe=(e,t)=>{let n=t??"";if(e.textContent!==n)e.textContent=n},Pe=(e,t,n)=>{if(n===void 0||n===null||n==="")e.removeAttribute(t);else if(e.getAttribute(t)!==n)e.setAttribute(t,n)},Ks=(e,t)=>{let n=(o)=>{if(o.target instanceof Node&&e.contains(o.target))return;t()};return document.addEventListener("pointerdown",n,!0),()=>{document.removeEventListener("pointerdown",n,!0)}};var Wc=()=>{let e=document.createElement("span");return e.className="oc-sdk-spinner-ring",e.setAttribute("aria-hidden","true"),e},qe=(e,t)=>{Q(J);let n=t,o=ve("oc-sdk oc-sdk-btn"),r=Wc(),s=document.createElement("span");o.append(s),e.append(o);let a=()=>{if(o.dataset.variant=n.variant??"default",o.dataset.size=n.size??"default",o.disabled=Boolean(n.disabled)||Boolean(n.loading),o.dataset.loading=n.loading?"true":"false",o.setAttribute("aria-busy",n.loading?"true":"false"),n.loading&&r.parentNode!==o)o.prepend(r);else if(!n.loading&&r.parentNode===o)r.remove();oe(s,n.label)},c=()=>{if(n.disabled||n.loading)return;n.onClick()};return o.addEventListener("click",c),a(),{update:(p)=>{n={...n,...p},a()},dispose:()=>{o.removeEventListener("click",c),o.remove()}}};var nr=(e,t)=>{Q(J);let n=t,o=R("label","oc-sdk oc-sdk-field"),r=R("span","oc-sdk-field-label"),s=n.multiline?R("textarea","oc-sdk-input"):R("input","oc-sdk-input"),a=R("span","oc-sdk-field-note");o.append(r,s,a),e.append(o);let c=()=>{if(oe(r,n.label),r.hidden=!n.label,s instanceof HTMLInputElement)s.type=n.password?"password":"text";else s.rows=n.rows??3;if(s.value!==n.value)s.value=n.value;s.disabled=Boolean(n.disabled),Pe(s,"placeholder",n.placeholder),s.dataset.mono=n.mono?"true":"false";let m=Boolean(n.error);o.dataset.invalid=m?"true":"false",s.setAttribute("aria-invalid",m?"true":"false");let d=n.error??n.helper??"";oe(a,d),a.hidden=d===""},p=()=>{n.onChange(s.value)};return s.addEventListener("input",p),c(),{update:(m)=>{n={...n,...m},c()},dispose:()=>{s.removeEventListener("input",p),o.remove()}}};var Kc={search:"M18.031 16.617l4.283 4.282-1.415 1.415-4.282-4.283A8.96 8.96 0 0 1 11 20c-4.968 0-9-4.032-9-9s4.032-9 9-9 9 4.032 9 9a8.96 8.96 0 0 1-1.969 5.617zm-2.006-.742A6.977 6.977 0 0 0 18 11c0-3.868-3.133-7-7-7-3.868 0-7 3.132-7 7 0 3.867 3.132 7 7 7a6.977 6.977 0 0 0 4.875-1.975l.15-.15z",chevron:"M12 13.172l4.95-4.95 1.414 1.414L12 16 5.636 9.636 7.05 8.222z",check:"M10 15.172l9.192-9.193 1.415 1.414L10 18l-6.364-6.364 1.414-1.414z",close:"M12 10.586l4.95-4.95 1.414 1.414-4.95 4.95 4.95 4.95-1.414 1.414-4.95-4.95-4.95 4.95-1.414-1.414 4.95-4.95-4.95-4.95L7.05 5.636z"},He=(e,t,n)=>{let o=document.createElementNS("http://www.w3.org/2000/svg","svg");if(o.setAttribute("viewBox","0 0 24 24"),o.setAttribute("width",String(t)),o.setAttribute("height",String(t)),o.setAttribute("aria-hidden","true"),o.setAttribute("fill","currentColor"),n)o.setAttribute("class",n);let r=document.createElementNS("http://www.w3.org/2000/svg","path");return r.setAttribute("d",Kc[e]),o.append(r),o};var or=(e,t)=>{Q(J);let n=t,o=R("div","oc-sdk oc-sdk-search"),r=R("input","oc-sdk-input");r.type="text",r.spellcheck=!1,r.autocomplete="off",r.setAttribute("role","searchbox");let s=ve("oc-sdk-search-clear");s.append(He("close",14)),s.tabIndex=-1,o.append(He("search",16,"oc-sdk-search-icon"),r,s),e.append(o);let a=()=>{let d=n.placeholder??"Search";if(Pe(r,"placeholder",d),r.setAttribute("aria-label",n.label??d),s.setAttribute("aria-label","Clear search"),r.value!==n.value)r.value=n.value;o.dataset.active=n.value.trim()===""?"false":"true"},c=()=>{if(n.value!=="")n.onChange("");r.focus()},p=()=>{n.onChange(r.value)},m=(d)=>{if(d.key==="Escape"&&r.value!=="")d.preventDefault(),c()};if(r.addEventListener("input",p),r.addEventListener("keydown",m),s.addEventListener("click",c),a(),n.autofocus)r.focus();return{update:(d)=>{n={...n,...d},a()},dispose:()=>{r.removeEventListener("input",p),r.removeEventListener("keydown",m),s.removeEventListener("click",c),o.remove()}}};var Ve=(e,t="vertical")=>{let[n,o]=t==="vertical"?["ArrowDown","ArrowUp"]:["ArrowRight","ArrowLeft"];if(e.key===n||e.ctrlKey&&e.key.toLowerCase()==="n")return"next";if(e.key===o||e.ctrlKey&&e.key.toLowerCase()==="p")return"previous";if(e.key==="Home")return"first";if(e.key==="End")return"last";return null},Ye=(e,t,n)=>{let o=e.filter((p)=>!p.disabled);if(o.length===0)return null;let r=o[0],s=o[o.length-1];if(n==="first"||!r||!s)return r?.id??null;if(n==="last")return s.id;let a=o.findIndex((p)=>p.id===t);if(a===-1)return n==="next"?r.id:s.id;return o[Math.min(o.length-1,Math.max(0,a+(n==="next"?1:-1)))]?.id??null};var zs=(e,t)=>`${e}-${t??""}`,wn=(e,t,n,o)=>{let r=ve("oc-sdk-option");if(r.id=zs(e,n.id),r.setAttribute("role",t),r.tabIndex=-1,r.disabled=Boolean(n.disabled),t==="option")r.setAttribute("aria-selected",n.selected?"true":"false");r.dataset.destructive=n.destructive?"true":"false";let s=R("span","oc-sdk-option-label");if(s.textContent=n.label,r.append(s),n.hint){let a=R("span","oc-sdk-option-hint");a.textContent=n.hint,r.append(a)}if(t==="option"){r.dataset.mark="check";let a=R("span","oc-sdk-option-check");a.append(He("check",14)),r.append(a)}return r.addEventListener("pointerenter",o.hover),r.addEventListener("click",o.pick),r},Cn=(e,t,n,o)=>{let r=zs(n,o);for(let s of Array.from(e.children))if(s instanceof HTMLElement&&s.classList.contains("oc-sdk-option"))s.dataset.active=s.id===r?"true":"false";Pe(t,"aria-activedescendant",o?r:null),e.querySelector('[data-active="true"]')?.scrollIntoView({block:"nearest"})};var zc=(e,t)=>{let n=t.getBoundingClientRect();e.style.minWidth=`${Math.round(n.width)}px`,e.style.left=`${Math.round(n.left)}px`,e.style.top=`${Math.round(n.bottom+4)}px`;let o=e.offsetHeight,r=window.innerHeight-n.bottom-8;if(o>r&&n.top-8>r)e.style.top=`${Math.max(8,Math.round(n.top-4-o))}px`;let s=n.left+e.offsetWidth-window.innerWidth+8;if(s>0)e.style.left=`${Math.max(8,Math.round(n.left-s))}px`},vn=(e,t,n,o)=>{e.append(n),zc(n,t);let r=Ks(e,o),s=()=>{o()},a=(c)=>{if(c.target instanceof Node&&n.contains(c.target))return;o()};return window.addEventListener("resize",s),window.addEventListener("scroll",a,!0),()=>{r(),window.removeEventListener("resize",s),window.removeEventListener("scroll",a,!0),n.remove()}};var qs=(e,t)=>{let n=t.trim().toLowerCase();if(!n)return[...e];return e.filter((o)=>o.label.toLowerCase().includes(n)||o.id.toLowerCase().includes(n))},qc=0,Mn=(e,t)=>{Q(J);let n=t,o=`oc-sdk-select-${qc+=1}`,r=R("div","oc-sdk oc-sdk-select"),s=R("span","oc-sdk-field-label");s.id=`${o}-label`;let a=ve("oc-sdk-trigger");a.setAttribute("aria-haspopup","listbox"),a.setAttribute("aria-labelledby",s.id);let c=R("span","oc-sdk-trigger-value");a.append(c,He("chevron",14,"oc-sdk-trigger-chevron")),r.append(s,a),e.append(r);let p="",m=null,d=null,h=R("div","oc-sdk oc-sdk-popup"),_=R("div","oc-sdk-popup-search"),u=R("input","oc-sdk-input");u.type="text",u.autocomplete="off",_.append(u);let y=R("div");y.setAttribute("role","listbox"),y.tabIndex=-1,h.append(y);let I=()=>qs(n.options,n.searchable?p:""),w=()=>n.searchable?u:y,k=(S)=>{m=S,Cn(y,w(),o,S)},b=()=>{ze(y);let S=I();if(S.length===0){let T=R("div","oc-sdk-popup-empty");T.textContent="No matches",y.append(T)}for(let T of S)y.append(wn(o,"option",{...T,selected:T.id===n.value},{hover:()=>k(T.id),pick:()=>v(T.id)}));k(S.some((T)=>T.id===m)?m:S[0]?.id??null)},L=()=>{let S=d;d=null,S?.(),p="",u.value="",a.setAttribute("aria-expanded","false")},N=()=>{if(d||n.disabled)return;if(m=n.value,u.placeholder=n.searchPlaceholder??"Search",n.searchable)h.prepend(_);else _.remove();b(),d=vn(r,a,h,L),a.setAttribute("aria-expanded","true"),w().focus()},v=(S)=>{if(L(),a.focus(),S!==n.value)n.onChange(S)},le=()=>{if(d)L();else N()},X=(S)=>{if(!d&&Ve(S))S.preventDefault(),N()},K=(S)=>{let T=Ve(S);if(T)S.preventDefault(),k(Ye(I(),m,T));else if(S.key==="Enter"){if(S.preventDefault(),m)v(m)}else if(S.key==="Escape")S.preventDefault(),L(),a.focus();else if(n.searchable&&S.target!==u&&S.key.length===1&&!S.ctrlKey&&!S.metaKey)u.focus()},se=()=>{p=u.value,b()},Y=(S)=>{if(d&&!(S.relatedTarget instanceof Node&&r.contains(S.relatedTarget)))L()},F=()=>{oe(s,n.label),s.hidden=!n.label;let S=n.options.find((T)=>T.id===n.value);if(oe(c,S?.label??n.placeholder??"Select"),c.dataset.empty=S?"false":"true",a.disabled=Boolean(n.disabled),d)b()};return a.addEventListener("click",le),a.addEventListener("keydown",X),h.addEventListener("keydown",K),u.addEventListener("input",se),r.addEventListener("focusout",Y),F(),{update:(S)=>{n={...n,...S},F()},dispose:()=>{L(),a.removeEventListener("click",le),a.removeEventListener("keydown",X),h.removeEventListener("keydown",K),u.removeEventListener("input",se),r.removeEventListener("focusout",Y),r.remove()}}};var Ys=(e,t,n)=>{Q(J);let o=t,r=ve("oc-sdk oc-sdk-check");r.setAttribute("role",n);let s=R("span",n==="switch"?"oc-sdk-check-thumb":"oc-sdk-check-box");if(n==="checkbox")s.append(He("check",12));let a=R("span","oc-sdk-check-text"),c=R("span","oc-sdk-check-label"),p=R("span","oc-sdk-check-desc");a.append(c,p),r.append(s,a),e.append(r);let m=()=>{r.setAttribute("aria-checked",o.checked?"true":"false"),r.disabled=Boolean(o.disabled),oe(c,o.label),oe(p,o.description),p.hidden=!o.description},d=()=>{if(!o.disabled)o.onChange(!o.checked)};return r.addEventListener("click",d),m(),{update:(h)=>{o={...o,...h},m()},dispose:()=>{r.removeEventListener("click",d),r.remove()}}},rr=(e,t)=>Ys(e,t,"checkbox"),Pn=(e,t)=>Ys(e,t,"switch");var sr=(e,t)=>{Q(J);let n=t,o=R("div","oc-sdk oc-sdk-tabs");o.setAttribute("role","tablist"),e.append(o);let r=()=>{ze(o),o.dataset.track=n.trackBackground?"true":"false";for(let a of n.items){let c=ve("oc-sdk-tab");c.setAttribute("role","tab");let p=a.id===n.activeId;c.setAttribute("aria-selected",p?"true":"false"),c.tabIndex=p?0:-1,c.dataset.id=a.id;let m=R("span");if(m.textContent=a.label,c.append(m),a.count!==void 0){let d=R("span","oc-sdk-tab-count");d.textContent=String(a.count),c.append(d)}c.addEventListener("click",()=>{if(a.id!==n.activeId)n.onChange(a.id)}),o.append(c)}},s=(a)=>{let c=Ve(a,"horizontal");if(!c)return;let p=Ye(n.items,n.activeId,c);if(p&&p!==n.activeId){a.preventDefault(),n.onChange(p);let m=o.querySelector(`[data-id="${CSS.escape(p)}"]`);if(m instanceof HTMLElement)m.focus()}};return o.addEventListener("keydown",s),r(),{update:(a)=>{n={...n,...a},r()},dispose:()=>{o.removeEventListener("keydown",s),o.remove()}}};var Ht=(e,t)=>{Pe(e,"data-tone",t&&t!=="neutral"?t:null)},ir=(e,t)=>{Q(J);let n=t,o=R("span","oc-sdk oc-sdk-badge");e.append(o);let r=()=>{oe(o,n.label),Ht(o,n.tone)};return r(),{update:(s)=>{n={...n,...s},r()},dispose:()=>{o.remove()}}};var Yc=0,ar=(e,t)=>{Q(J);let n=t,o=`oc-sdk-list-${Yc+=1}`,r=R("div","oc-sdk oc-sdk-list");r.setAttribute("role","listbox"),r.tabIndex=0,e.append(r);let s=null,a=(h)=>`${o}-${h}`,c=(h)=>{s=h;for(let _ of Array.from(r.children))if(_ instanceof HTMLElement)_.dataset.active=_.id===a(h??"")?"true":"false";Pe(r,"aria-activedescendant",h?a(h):null),r.querySelector('[data-active="true"]')?.scrollIntoView({block:"nearest"})},p=(h,_)=>{let u=R("span",h);return u.textContent=_,u},m=()=>{if(ze(r),Pe(r,"aria-label",n.ariaLabel),n.items.length===0){r.append(p("oc-sdk-list-empty",n.emptyText??"Nothing here")),c(null);return}for(let _ of n.items){let u=ve("oc-sdk-row");if(u.id=a(_.id),u.setAttribute("role","option"),u.setAttribute("aria-selected",_.id===n.selectedId?"true":"false"),u.disabled=Boolean(_.disabled),u.tabIndex=-1,_.leading)u.append(p("oc-sdk-row-lead",_.leading));let y=R("span","oc-sdk-row-main");if(y.append(p("oc-sdk-row-title",_.title)),_.subtitle)y.append(p("oc-sdk-row-sub",_.subtitle));if(u.append(y),_.badge){let I=p("oc-sdk-badge",_.badge.label);Ht(I,_.badge.tone),u.append(I)}if(_.meta)u.append(p("oc-sdk-row-meta",_.meta));u.addEventListener("click",()=>n.onSelect(_.id)),r.append(u)}let h=n.items.some((_)=>_.id===s&&!_.disabled);c(h?s:n.selectedId??null)},d=(h)=>{let _=Ve(h);if(_){h.preventDefault(),c(Ye(n.items,s,_));return}if((h.key==="Enter"||h.key===" ")&&s)h.preventDefault(),n.onSelect(s)};return r.addEventListener("keydown",d),m(),{update:(h)=>{n={...n,...h},m()},dispose:()=>{r.removeEventListener("keydown",d),r.remove()}}};var cr=(e,t)=>{Q(J);let n=t,o=R("div","oc-sdk oc-sdk-empty"),r=R("h2","oc-sdk-empty-title"),s=R("p","oc-sdk-empty-body"),a=R("div","oc-sdk-empty-action");o.append(r,s,a),e.append(o);let c=null,p=()=>{if(oe(r,n.title),oe(s,n.body),s.hidden=!n.body,a.hidden=!n.action,!n.action){c?.dispose(),c=null;return}let m={label:n.action.label,onClick:n.action.onClick};if(c)c.update(m);else c=qe(a,{...m,variant:"outline",size:"sm"})};return p(),{update:(m)=>{n={...n,...m},p()},dispose:()=>{c?.dispose(),c=null,o.remove()}}};var lr=(e,t={})=>{Q(J);let n=t,o=R("span","oc-sdk oc-sdk-spinner");o.setAttribute("role","status");let r=R("span","oc-sdk-spinner-ring");r.setAttribute("aria-hidden","true");let s=R("span");o.append(r,s),e.append(o);let a=()=>{o.dataset.size=n.size??"default",oe(s,n.label),s.hidden=!n.label,o.setAttribute("aria-label",n.label??"Loading")};return a(),{update:(c)=>{n={...n,...c},a()},dispose:()=>{o.remove()}}};var dr=(e,t)=>{Q(J);let n=t,o=R("div","oc-sdk oc-sdk-banner"),r=R("div","oc-sdk-banner-text"),s=R("div","oc-sdk-banner-title"),a=R("div","oc-sdk-banner-body"),c=R("div","oc-sdk-banner-action");r.append(s,a),o.append(r,c),e.append(o);let p=null,m=()=>{if(o.dataset.tone=n.tone,o.setAttribute("role",n.tone==="error"||n.tone==="warning"?"alert":"status"),oe(s,n.title),oe(a,n.body),a.hidden=!n.body,c.hidden=!n.action,!n.action){p?.dispose(),p=null;return}let d={label:n.action.label,onClick:n.action.onClick};if(p)p.update(d);else p=qe(c,{...d,variant:"outline",size:"xs"})};return m(),{update:(d)=>{n={...n,...d},m()},dispose:()=>{p?.dispose(),p=null,o.remove()}}};var Jc=(e)=>Number.isFinite(e)?Math.min(100,Math.max(0,Math.floor(e))):0,ur=(e,t)=>{Q(J);let n=t,o=R("div","oc-sdk oc-sdk-progress"),r=R("div","oc-sdk-progress-label"),s=R("span"),a=R("span","oc-sdk-progress-value"),c=R("span"),p=He("check",14);a.append(p,c),r.append(s,a);let m=R("div","oc-sdk-progress-track");m.setAttribute("role","progressbar"),m.setAttribute("aria-valuemin","0"),m.setAttribute("aria-valuemax","100");let d=R("div","oc-sdk-progress-fill");m.append(d),o.append(r,m),e.append(o);let h=()=>{let _=Jc(n.value);if(Ht(d,n.tone),d.style.transform=`scaleX(${_/100})`,m.setAttribute("aria-valuenow",String(_)),n.label)m.setAttribute("aria-label",n.label);else m.removeAttribute("aria-label");oe(s,n.label),oe(c,`${_}%`);let u=_===100&&(!n.tone||n.tone==="neutral");Pe(o,"data-done",u?"true":null),p.style.display=u?"":"none",r.hidden=!n.label};return h(),{update:(_)=>{n={...n,..._},h()},dispose:()=>{o.remove()}}};var Js=(e)=>e.filter((t)=>!("separator"in t)),Qc=0,pr=(e,t)=>{Q(J);let n=t,o=`oc-sdk-menu-${Qc+=1}`,r=R("div","oc-sdk oc-sdk-menu");e.append(r);let s=R("div","oc-sdk oc-sdk-popup");s.setAttribute("role","menu"),s.tabIndex=-1;let a=null,c=null,p=qe(r,{label:n.label,variant:n.variant,size:n.size,onClick:()=>{if(a)_();else u()}}),m=r.querySelector("button");m?.setAttribute("aria-haspopup","menu");let d=(k)=>{c=k,Cn(s,s,o,k)},h=()=>{ze(s);for(let k of n.items){if("separator"in k){let b=R("div","oc-sdk-separator");b.dataset.labeled="false",s.append(b);continue}s.append(wn(o,"menuitem",k,{hover:()=>d(k.id),pick:()=>y(k.id)}))}d(Js(n.items).some((k)=>k.id===c)?c:null)},_=()=>{let k=a;a=null,k?.(),c=null,m?.setAttribute("aria-expanded","false")},u=()=>{if(a||!m)return;h(),a=vn(r,m,s,_),m.setAttribute("aria-expanded","true"),s.focus()},y=(k)=>{_(),m?.focus(),n.onSelect(k)},I=(k)=>{let b=Ve(k);if(b)k.preventDefault(),d(Ye(Js(n.items),c,b));else if(k.key==="Enter"||k.key===" "){if(k.preventDefault(),c)y(c)}else if(k.key==="Escape")k.preventDefault(),_(),m?.focus()},w=(k)=>{if(a&&!(k.relatedTarget instanceof Node&&r.contains(k.relatedTarget)))_()};return s.addEventListener("keydown",I),r.addEventListener("focusout",w),{update:(k)=>{if(n={...n,...k},p.update({label:n.label,variant:n.variant,size:n.size}),a)h()},dispose:()=>{_(),s.removeEventListener("keydown",I),r.removeEventListener("focusout",w),p.dispose(),r.remove()}}};var A=Mo(),Je=null,Un=new Set;A.onReady((e)=>{Je=e,Wo(e,document.documentElement);for(let t of Un)t(e)});A.onItem((e)=>{if(!Je||Je.item===e)return;Je={...Je,item:e};for(let t of Un)t(Je)});var kt=()=>{let[e,t]=O(Je);return Se(()=>{if(Un.add(t),Je)t(Je);return()=>{Un.delete(t)}},[]),e};var Zc=(e)=>{if(!e||typeof e!=="object")return!1;let t=Object.getPrototypeOf(e);return t===Object.prototype||t===null},Qs=(e)=>JSON.stringify(e,(t,n)=>typeof n==="function"?"[fn]":n),el=(e,t)=>{let n=e;for(let o of t){if(n===null||n===void 0)return;n=n[o]}return n},fr=(e,t)=>{let n=(o,r)=>{if(typeof o==="function")return(...s)=>{let a=el(t.current,r);return typeof a==="function"?a(...s):void 0};if(Array.isArray(o))return o.map((s,a)=>n(s,[...r,a]));if(Zc(o))return Object.fromEntries(Object.entries(o).map(([s,a])=>[s,n(a,[...r,s])]));return o};return n(e,[])};var tl=Symbol.for("pv"),nl=0;function i(e,t,n,o,r,s){t||(t={});var a,c,p=t;if("ref"in p&&typeof e!="function")for(c in p={},t)c=="ref"?a=t[c]:p[c]=t[c];var m={type:e,props:p,key:n,ref:a,__k:null,__:null,__b:0,__e:null,__c:null,constructor:tl,__v:--nl,__i:-1,__u:0};return(r||s)&&(m.__source=r,m.__self=s),q.vnode&&q.vnode(m),m}var mr=(...e)=>e.filter(Boolean).join(" ");var ge=({children:e,class:t})=>i("span",{class:mr("sui-chip",t),children:e},void 0,!1,void 0,this),Zs=({children:e,onClick:t,pressed:n,class:o})=>t?i("button",{type:"button",class:mr("sui-card",o),"aria-pressed":n,onClick:t,children:e},void 0,!1,void 0,this):i("div",{class:mr("sui-card sui-card--static",o),children:e},void 0,!1,void 0,this);var jt=({title:e,children:t})=>i("div",{class:"sui-section",children:[e&&i("h3",{class:"sui-section-title",children:e},void 0,!1,void 0,this),t]},void 0,!0,void 0,this),ei=({items:e})=>i("dl",{class:"sui-kv",children:e.flatMap(([t,n])=>[i("dt",{children:t},void 0,!1,void 0,this),i("dd",{children:n},void 0,!1,void 0,this)])},void 0,!1,void 0,this),ti=(e,t)=>{let n=we(null),o=we(null),r=we(t);r.current=t;let s=Qs(t),a=we(!1);Se(()=>{if(!n.current)return;return o.current=e(n.current,fr(r.current,r)),a.current=!0,()=>{o.current?.dispose(),o.current=null,a.current=!1}},[]);let c=we(s);return Se(()=>{if(!a.current||c.current===s)return;c.current=s,o.current?.update(fr(r.current,r))},[s]),n};var je=(e,t=new Date)=>{if(!e)return"";let n=/^\d{4}-\d{2}-\d{2}$/.test(e)?new Date(`${e}T00:00:00`):new Date(e);if(Number.isNaN(n.getTime()))return"";let o=n.getFullYear()===t.getFullYear();return n.toLocaleDateString("en-US",{month:"short",day:"numeric",...o?{}:{year:"numeric"}})},ni=(e,t=new Date)=>{if(!e)return null;let n=new Date(/^\d{4}-\d{2}-\d{2}$/.test(e)?`${e}T00:00:00`:e);if(Number.isNaN(n.getTime()))return null;let o=new Date(t.getFullYear(),t.getMonth(),t.getDate()).getTime();return Math.round((n.getTime()-o)/86400000)},oi=(e,t=Date.now())=>{if(!e)return"";let n=new Date(e).getTime();if(Number.isNaN(n))return"";let o=Math.max(0,Math.round((t-n)/60000));if(o<1)return"just now";if(o<60)return`${o}m ago`;let r=Math.round(o/60);if(r<24)return`${r}h ago`;let s=Math.round(r/24);if(s<30)return`${s}d ago`;return je(e,new Date(t))};var ol={0:"0",1:"XS",2:"S",3:"M",5:"L",8:"XL",13:"XXL",21:"XXXL"},nt=(e,t)=>{if(e===null||e===void 0||t==="notUsed")return null;if(t==="tShirt")return ol[e]??String(e);return String(e)},_r=(e)=>{let t=e.url.match(/\/-\/merge_requests\/(\d+)/),n=e.url.match(/github\.com\/[^/]+\/[^/]+\/pull\/(\d+)/),o=t?.[1]??n?.[1];if(!o)return null;let r=e.metadata??{},s=String(r.status??r.state??"").toLowerCase(),c=r.draft===!0||r.isDraft===!0||s==="draft"?"draft":s==="merged"?"merged":s==="closed"?"closed":s==="open"||s==="opened"||s==="approved"||s==="reviewing"?"open":null;return{label:`${t?"!":"#"}${o}`,status:c,url:e.url,title:e.title}},ri=(e,t=Date.now())=>{if(!e)return null;let n=new Date(e).getTime();if(Number.isNaN(n))return null;let o=n<t,r=Math.round(Math.abs(n-t)/60000),s=Math.round(r/60),a=Math.round(s/24),c=r<60?`${Math.max(1,r)}m`:s<24?`${s}h`:a<14?`${a}d`:`${Math.round(a/7)}w`;return{text:o?`-${c}`:c,overdue:o}},si=(e)=>{let t=Math.abs(e),n=(o)=>String(Math.round(o*10)/10).replace(/\.0$/,"");if(t>=1e6)return`$${n(e/1e6)}M`;if(t>=1000)return`$${n(e/1000)}k`;return`$${Math.round(e)}`},ii=(e,t=Date.now())=>{let n=e?new Date(e).getTime():NaN;if(Number.isNaN(n))return null;let o=Math.max(0,Math.round((t-n)/60000));if(o<60)return`${Math.max(1,o)}m`;let r=Math.round(o/60);if(r<24)return`${r}h`;let s=Math.round(r/24);return s<14?`${s}d`:`${Math.round(s/7)}w`};var ai=(e)=>{let t=e.trim().toLowerCase(),n=t.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/);if(n){let r=n[1].length===3?n[1].split("").map((s)=>s+s).join(""):n[1];return[parseInt(r.slice(0,2),16),parseInt(r.slice(2,4),16),parseInt(r.slice(4,6),16)]}let o=t.match(/^rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/);return o?[Number(o[1]),Number(o[2]),Number(o[3])]:null},ci=([e,t,n])=>{let o=(r)=>{let s=r/255;return s<=0.03928?s/12.92:((s+0.055)/1.055)**2.4};return 0.2126*o(e)+0.7152*o(t)+0.0722*o(n)},rl=(e,t)=>{let[n,o]=[ci(e),ci(t)].sort((r,s)=>s-r);return(n+0.05)/(o+0.05)};var li=(e,t)=>{let n=ai(e),o=ai(t);if(!n||!o||rl(n,o)>=1.8)return e;return`color-mix(in srgb, ${e} 45%, var(--oc-fg))`};var xt=new Map,sl=30000,di=(e)=>{let t=xt.get(e);if(!t)t={at:0,listeners:new Set},xt.set(e,t);return t},Nn=(e)=>{for(let t of e.listeners)t()},Le=(e,t,n=!1)=>{let o=di(e);if(o.promise)return o.promise;if(!n&&o.value!==void 0&&Date.now()-o.at<sl)return Promise.resolve(o.value);let r=t().then((s)=>(o.value=s,o.error=void 0,o.at=Date.now(),s),(s)=>{throw o.error=s,s}).finally(()=>{o.promise=void 0,Nn(o)});return o.promise=r,Nn(o),r};var ui=(e)=>{let t=[];for(let[n,o]of xt){if(o.value===void 0)continue;let r=e(n,o.value);if(r===o.value)continue;t.push([o,o.value]),o.value=r,Nn(o)}return()=>{for(let[n,o]of t)n.value=o,Nn(n)}},ft=(e)=>{let t=xt.get(e);if(!t)return;if(t.at=0,t.listeners.size>0&&t.fetcher)Le(e,t.fetcher,!0).catch(()=>{return})},fe=(e)=>{for(let[t,n]of xt){if(!t.startsWith(e))continue;if(n.at=0,n.listeners.size>0&&n.fetcher)Le(t,n.fetcher,!0).catch(()=>{return})}},De=(e,t)=>{let[,n]=O(0);Se(()=>{if(!e)return;let r=di(e);r.fetcher=t;let s=()=>n((a)=>a+1);return r.listeners.add(s),Le(e,t).catch(()=>{return}),()=>{r.listeners.delete(s)}},[e]);let o=e?xt.get(e):void 0;return{data:o?.value,error:o?.error,loading:Boolean(o?.promise)||e!==null&&o?.value===void 0&&o?.error===void 0,refresh:()=>{if(e)Le(e,t,!0).catch(()=>{return})}}};var pi=(e,t)=>JSON.stringify({query:e,variables:t});class ye extends Error{kind;constructor(e,t){super(t);this.kind=e}}var G=async(e,t)=>{let n;try{n=await A.request({method:"POST",path:"/graphql",body:pi(e,t)})}catch(r){if(r instanceof P){if(r.code==="DISCONNECTED"||r.code==="NO_INTEGRATION")throw new ye("disconnected","Linear is not connected.");throw new ye("network",r.message||"Could not reach Linear.")}throw new ye("network",r instanceof Error?r.message:"Could not reach Linear.")}let o;try{o=JSON.parse(n.body)}catch{throw new ye("network",`Linear answered with status ${n.status}.`)}if(n.status===401)throw new ye("disconnected","Linear sign-in expired.");if(o.errors?.length){let r=o.errors[0],s=r.extensions?.code==="RATELIMITED"||r.extensions?.type==="ratelimited";throw new ye(s?"rate-limited":"graphql",r.message)}if(!o.data)throw new ye("graphql","Linear returned no data.");return o.data};var fi=`
  query Viewer {
    viewer { id name displayName avatarUrl avatarBackgroundColor email organization { id name urlKey } teams(first: 50) { nodes { id } } }
  }
`,mi=`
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
`,_i=`
  query WorkflowStates($after: String) {
    workflowStates(first: 250, after: $after) {
      nodes { id name type color position team { id } }
      pageInfo { hasNextPage endCursor }
    }
  }
`,Ei=`
  query TeamPeople($teamId: String!) {
    team(id: $teamId) {
      id
      members(first: 250) { nodes { id name displayName avatarUrl avatarBackgroundColor active } }
      labels(first: 250) { nodes { id name color } }
    }
  }
`,hi=`
  query WorkspaceLabels {
    issueLabels(first: 250) { nodes { id name color team { id } } }
  }
`,Si=`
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
`;var gi=`
  query ProjectMilestones($projectId: String!) {
    project(id: $projectId) {
      id
      projectMilestones(first: 250) { nodes { id name sortOrder } }
    }
  }
`;var yi=`
  query IssueFavorite($id: String!) {
    issue(id: $id) { id favorite { id } }
  }
`;var ot=`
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
 } }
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
`;var il=(e)=>`
  query IssuesByIdentifier {
    ${e.map((t,n)=>`i${n}: issue(id: ${JSON.stringify(t)}) { 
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
`,Rt=`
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
`;var Ti=`
  query BlockStates($teamIds: [ID!]) {
    workflowStates(first: 100, filter: { team: { id: { in: $teamIds } }, type: { eq: "started" } }) {
      nodes { id position team { id } }
    }
  }
`,bi=`
  query TeamCycles($teamId: String!, $minNumber: Float!) {
    team(id: $teamId) {
      id key name
      cycles(first: 25, filter: { number: { gte: $minNumber } }) { nodes { id number name startsAt endsAt progress isActive isFuture isPast completedAt } }
    }
  }
`;var ki=`
  query SearchDocuments($term: String!) {
    searchDocuments(term: $term, first: 20) { nodes { id title url updatedAt project { id name } } }
  }
`;var xi=`
  query Document($id: String!) {
    document(id: $id) { id title content url updatedAt project { id name } creator { id name displayName avatarUrl avatarBackgroundColor } }
  }
`,Ri=`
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
`;var Ft=`
  mutation IssueRelationCreate($input: IssueRelationCreateInput!) {
    issueRelationCreate(input: $input) { success }
  }
`;var Ai=`
  mutation IssueRelationDelete($id: String!) {
    issueRelationDelete(id: $id) { success }
  }
`;var Ii=`
  mutation DocumentCreate($input: DocumentCreateInput!) {
    documentCreate(input: $input) { success document { id title url updatedAt } }
  }
`,Oi=`
  mutation DocumentUpdate($id: String!, $input: DocumentUpdateInput!) {
    documentUpdate(id: $id, input: $input) { success document { id title url updatedAt } }
  }
`,wi=`
  mutation FavoriteCreate($input: FavoriteCreateInput!) {
    favoriteCreate(input: $input) { success favorite { id } }
  }
`,Ci=`
  mutation FavoriteDelete($id: String!) {
    favoriteDelete(id: $id) { success }
  }
`,vi=`
  mutation IssueReminder($id: String!, $reminderAt: DateTime!) {
    issueReminder(id: $id, reminderAt: $reminderAt) { success }
  }
`;var Mi=`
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
`;var Pi=(e)=>`
  mutation NotificationsMarkRead($readAt: DateTime!) {
    ${e.map((t,n)=>`n${n}: notificationUpdate(id: ${JSON.stringify(t)}, input: { readAt: $readAt }) { success }`).join(`
    `)}
  }
`,VS={VIEWER:`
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
 } }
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
`,ISSUES_BY_IDENTIFIER:il(["ENG-1","ENG-2"]),ISSUES_BY_KEYS:`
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
`,NOTIFICATIONS_MARK_READ:Pi(["n1","n2"])};var al=5,Vt=null,Ui=new Map,Ni=(e)=>{for(let[t,n]of e)Ui.set(t,n)},Li=(e,t)=>{let n=Ui.get(t);if(n!==void 0)return n;let o=Vt?.statesByTeam.get(e)?.filter((s)=>s.type==="started")??[],r=o.findIndex((s)=>s.id===t);return r<0?0.5:(r+1)/(o.length+1)},Di=()=>Vt?.viewer.id??null,$i=(e)=>Vt?.teamsById.get(e)?.issueEstimationType,cl=async()=>{let e=new Map,t=null;for(let n=0;n<al;n+=1){let o=await G(_i,{after:t});for(let{team:r,...s}of o.workflowStates.nodes){let a=e.get(r.id)??[];a.push(s),e.set(r.id,a)}if(!o.workflowStates.pageInfo.hasNextPage)break;t=o.workflowStates.pageInfo.endCursor}for(let n of e.values())n.sort((o,r)=>o.position-r.position);return e},ll=async()=>{let[e,t,n]=await Promise.all([G(fi).then((o)=>o.viewer),G(mi).then((o)=>o.teams.nodes),cl()]);return t.sort((o,r)=>o.name.localeCompare(r.name)),Vt={viewer:e,teams:t,teamsById:new Map(t.map((o)=>[o.id,o])),myTeamIds:new Set(e.teams?.nodes.map((o)=>o.id)??[]),statesByTeam:n},Vt},dl="workspace";var Gi=()=>De(dl,ll);var Bi=()=>typeof document>"u"?"":getComputedStyle(document.documentElement).getPropertyValue("--oc-bg"),ul=(e)=>{if(e>=0.999)return"M7 3.2a3.8 3.8 0 1 1 0 7.6a3.8 3.8 0 1 1 0-7.6z";let t=e*Math.PI*2,n=7+3.8*Math.sin(t),o=7-3.8*Math.cos(t);return`M7 7L7 3.2A3.8 3.8 0 ${e>0.5?1:0} 1 ${n.toFixed(2)} ${o.toFixed(2)}z`},mt=({type:e,color:t,size:n=14,fill:o,teamId:r,stateId:s})=>{let a=t||"currentColor",c=Bt(()=>li(a,Bi()),[a,Bi()]),p={width:n,height:n,viewBox:"0 0 14 14","aria-hidden":!0,style:{flex:"none"}};switch(e){case"triage":return i("svg",{...p,children:[i("circle",{cx:"7",cy:"7",r:"6.25",fill:c},void 0,!1,void 0,this),i("path",{d:"M3.9 7h6.2M5.3 5.5 3.8 7l1.5 1.5M8.7 5.5 10.2 7 8.7 8.5",fill:"none",stroke:"var(--oc-bg)","stroke-width":"1.2","stroke-linecap":"round","stroke-linejoin":"round"},void 0,!1,void 0,this)]},void 0,!0,void 0,this);case"backlog":return i("svg",{...p,children:i("circle",{cx:"7",cy:"7",r:"5.5",fill:"none",stroke:c,"stroke-width":"1.5","stroke-dasharray":"1.2 2.1","stroke-linecap":"round"},void 0,!1,void 0,this)},void 0,!1,void 0,this);case"unstarted":return i("svg",{...p,children:i("circle",{cx:"7",cy:"7",r:"5.5",fill:"none",stroke:c,"stroke-width":"1.5"},void 0,!1,void 0,this)},void 0,!1,void 0,this);case"started":{let m=o??(r&&s?Li(r,s):0.5);return i("svg",{...p,children:[i("circle",{cx:"7",cy:"7",r:"5.5",fill:"none",stroke:c,"stroke-width":"1.5"},void 0,!1,void 0,this),i("path",{d:ul(m),fill:c},void 0,!1,void 0,this)]},void 0,!0,void 0,this)}case"completed":return i("svg",{...p,children:[i("circle",{cx:"7",cy:"7",r:"6.25",fill:c},void 0,!1,void 0,this),i("path",{d:"M4.3 7.2l1.9 1.9 3.5-3.7",fill:"none",stroke:"var(--oc-bg)","stroke-width":"1.5","stroke-linecap":"round","stroke-linejoin":"round"},void 0,!1,void 0,this)]},void 0,!0,void 0,this);case"canceled":case"duplicate":return i("svg",{...p,children:[i("circle",{cx:"7",cy:"7",r:"6.25",fill:c},void 0,!1,void 0,this),i("path",{d:"M4.8 4.8l4.4 4.4M9.2 4.8L4.8 9.2",fill:"none",stroke:"var(--oc-bg)","stroke-width":"1.5","stroke-linecap":"round"},void 0,!1,void 0,this)]},void 0,!0,void 0,this)}},_t=({priority:e,size:t=14})=>{let n={width:t,height:t,viewBox:"0 0 14 14","aria-hidden":!0,style:{flex:"none"}};if(e===1)return i("svg",{...n,children:[i("rect",{x:"1.5",y:"1.5",width:"11",height:"11",rx:"2.5",fill:"var(--oc-warning)"},void 0,!1,void 0,this),i("path",{d:"M7 4v3.6M7 9.4v.2",stroke:"var(--oc-bg)","stroke-width":"1.6","stroke-linecap":"round"},void 0,!1,void 0,this)]},void 0,!0,void 0,this);if(e>=2&&e<=4){let o=5-e;return i("svg",{...n,children:[0,1,2].map((r)=>i("rect",{x:2+r*4,y:9-r*3,width:"2.4",height:3+r*3,rx:"0.6",fill:"currentColor",opacity:r<o?1:0.28},void 0,!1,void 0,this))},void 0,!1,void 0,this)}return i("svg",{...n,children:i("path",{d:"M2.5 7h2M6 7h2M9.5 7h2",stroke:"currentColor","stroke-width":"1.5","stroke-linecap":"round",opacity:"0.5"},void 0,!1,void 0,this)},void 0,!1,void 0,this)},rt=({name:e,url:t,size:n=18})=>{let o=e.split(/\s+/).filter(Boolean).slice(0,2).map((s)=>s[0].toUpperCase()).join("")||"?",r={width:`${n}px`,height:`${n}px`,fontSize:`${Math.round(n*0.42)}px`};if(t)return i("img",{class:"lin-avatar",src:t,alt:e,style:r},void 0,!1,void 0,this);return i("span",{class:"lin-avatar",style:r,children:o},void 0,!1,void 0,this)},pl={open:"var(--oc-info)",merged:"var(--oc-success)",closed:"var(--oc-muted)",draft:"var(--oc-muted)"},Hi=({status:e,size:t=13})=>i("svg",{width:t,height:t,viewBox:"0 0 14 14","aria-hidden":"true",style:{flex:"none"},children:i("g",{fill:"none",stroke:e?pl[e]:"currentColor","stroke-width":"1.4","stroke-linecap":"round",children:[i("circle",{cx:"3.5",cy:"3",r:"1.6"},void 0,!1,void 0,this),i("circle",{cx:"3.5",cy:"11",r:"1.6"},void 0,!1,void 0,this),i("circle",{cx:"10.5",cy:"11",r:"1.6"},void 0,!1,void 0,this),i("path",{d:"M3.5 4.6v4.8M10.5 9.4V6.5a2 2 0 0 0-2-2H6.5"},void 0,!1,void 0,this),i("path",{d:"M7.8 3.2 6.3 4.5l1.5 1.3"},void 0,!1,void 0,this)]},void 0,!0,void 0,this)},void 0,!1,void 0,this);var Ln=({size:e=13})=>i("svg",{width:e,height:e,viewBox:"0 0 14 14","aria-hidden":"true",style:{flex:"none"},children:[i("circle",{cx:"7",cy:"7",r:"5.5",fill:"none",stroke:"currentColor","stroke-width":"1.4"},void 0,!1,void 0,this),i("path",{d:"M5.6 4.6 9.2 7l-3.6 2.4z",fill:"currentColor"},void 0,!1,void 0,this)]},void 0,!0,void 0,this),ji=({size:e=13})=>i("svg",{width:e,height:e,viewBox:"0 0 14 14","aria-hidden":"true",style:{flex:"none"},children:i("path",{d:"M7 2 12.5 11.5h-11z",fill:"none",stroke:"currentColor","stroke-width":"1.4","stroke-linejoin":"round"},void 0,!1,void 0,this)},void 0,!1,void 0,this),Fi=({size:e=13})=>i("svg",{width:e,height:e,viewBox:"0 0 14 14","aria-hidden":"true",style:{flex:"none"},children:i("path",{d:"M7 1.8 12.2 7 7 12.2 1.8 7z",fill:"none",stroke:"currentColor","stroke-width":"1.4","stroke-linejoin":"round"},void 0,!1,void 0,this)},void 0,!1,void 0,this),Vi=({done:e,total:t,size:n=13})=>{let r=2*Math.PI*5,s=t?Math.min(1,e/t):0;return i("svg",{width:n,height:n,viewBox:"0 0 14 14","aria-hidden":"true",style:{flex:"none"},children:[i("circle",{cx:"7",cy:"7",r:5,fill:"none",stroke:"var(--oc-border)","stroke-width":"2"},void 0,!1,void 0,this),i("circle",{cx:"7",cy:"7",r:5,fill:"none",stroke:s>=1?"var(--oc-success)":"var(--oc-info)","stroke-width":"2","stroke-dasharray":`${r*s} ${r}`,transform:"rotate(-90 7 7)","stroke-linecap":"round"},void 0,!1,void 0,this)]},void 0,!0,void 0,this)},Xi=({size:e=13})=>i("svg",{width:e,height:e,viewBox:"0 0 14 14","aria-hidden":"true",style:{flex:"none"},children:[i("circle",{cx:"7",cy:"7",r:"6",fill:"var(--oc-error)"},void 0,!1,void 0,this),i("path",{d:"M4 7h6",stroke:"var(--oc-bg)","stroke-width":"1.8","stroke-linecap":"round"},void 0,!1,void 0,this)]},void 0,!0,void 0,this),Wi=({size:e=13})=>i("svg",{width:e,height:e,viewBox:"0 0 14 14","aria-hidden":"true",style:{flex:"none"},children:[i("rect",{x:"1.5",y:"1.5",width:"11",height:"11",rx:"3",fill:"none",stroke:"var(--oc-warning)","stroke-width":"1.5"},void 0,!1,void 0,this),i("path",{d:"M5 10V4.5h4.2l-.9 1.4.9 1.4H5",fill:"var(--oc-warning)",stroke:"var(--oc-warning)","stroke-width":"1","stroke-linejoin":"round"},void 0,!1,void 0,this)]},void 0,!0,void 0,this),Et=({icon:e,color:t,size:n=13})=>{if(e&&/\p{Extended_Pictographic}/u.test(e))return i("span",{class:"lin-project-emoji",style:{fontSize:`${n}px`},"aria-hidden":"true",children:e},void 0,!1,void 0,this);return i("svg",{width:n,height:n,viewBox:"0 0 14 14","aria-hidden":"true",style:{flex:"none"},children:[i("path",{d:"M7 1.2 12.2 4.1v5.8L7 12.8 1.8 9.9V4.1z",fill:t||"var(--oc-muted)"},void 0,!1,void 0,this),i("path",{d:"M4.6 7h4.8M7 4.6v4.8",stroke:"var(--oc-bg)","stroke-width":"1.2","stroke-linecap":"round",opacity:"0.85"},void 0,!1,void 0,this)]},void 0,!0,void 0,this)};var Er=(e)=>["completed","canceled","duplicate"].includes(e.type);var Ki=(e)=>{if(Er(e.state))return{blockedBy:0,blocking:0};return{blockedBy:(e.inRelations?.nodes??[]).filter((t)=>t.type==="blocks"&&!Er(t.issue.state)).length,blocking:(e.outRelations?.nodes??[]).filter((t)=>t.type==="blocks"&&!Er(t.relatedIssue.state)).length}};var Dn=({label:e})=>i(ge,{children:[i("span",{class:"lin-swatch",style:{background:e.color}},void 0,!1,void 0,this),e.name]},void 0,!0,void 0,this),hr=2,fl=()=>i("svg",{width:"13",height:"13",viewBox:"0 0 14 14","aria-hidden":"true",style:{flex:"none"},children:i("path",{d:"M6 8a2.5 2.5 0 0 0 3.5 0l2-2A2.5 2.5 0 0 0 8 2.5l-.6.6M8 6a2.5 2.5 0 0 0-3.5 0l-2 2A2.5 2.5 0 0 0 6 11.5l.6-.6",fill:"none",stroke:"currentColor","stroke-width":"1.3","stroke-linecap":"round"},void 0,!1,void 0,this)},void 0,!1,void 0,this),ml=()=>i("svg",{width:"13",height:"13",viewBox:"0 0 14 14","aria-hidden":"true",style:{flex:"none"},children:[i("circle",{cx:"7",cy:"7.5",r:"4.7",fill:"none",stroke:"currentColor","stroke-width":"1.3"},void 0,!1,void 0,this),i("path",{d:"M7 5v2.7l1.6 1M5.5 1.8h3",fill:"none",stroke:"currentColor","stroke-width":"1.3","stroke-linecap":"round"},void 0,!1,void 0,this)]},void 0,!0,void 0,this),_l=()=>i("svg",{width:"13",height:"13",viewBox:"0 0 14 14","aria-hidden":"true",style:{flex:"none"},children:i("path",{d:"M7 1.5 12 4.2v5.6L7 12.5 2 9.8V4.2zM2 4.2 7 7l5-2.8M7 7v5.5",fill:"none",stroke:"currentColor","stroke-width":"1.2","stroke-linejoin":"round"},void 0,!1,void 0,this)},void 0,!1,void 0,this),El=()=>i("svg",{width:"13",height:"13",viewBox:"0 0 14 14","aria-hidden":"true",style:{flex:"none"},children:[i("circle",{cx:"5",cy:"5",r:"2.2",fill:"none",stroke:"currentColor","stroke-width":"1.2"},void 0,!1,void 0,this),i("path",{d:"M1.5 11.5c.4-2 1.8-3 3.5-3s3.1 1 3.5 3M9.5 3.4a2.2 2.2 0 0 1 0 3.9M10.5 8.8c1 .4 1.7 1.3 2 2.7",fill:"none",stroke:"currentColor","stroke-width":"1.2","stroke-linecap":"round"},void 0,!1,void 0,this)]},void 0,!0,void 0,this),hl=()=>i("svg",{width:"13",height:"13",viewBox:"0 0 14 14","aria-hidden":"true",style:{flex:"none"},children:[i("circle",{cx:"7",cy:"7",r:"5.2",fill:"none",stroke:"currentColor","stroke-width":"1.2"},void 0,!1,void 0,this),i("path",{d:"M7 4.2V7l2 1.2",fill:"none",stroke:"currentColor","stroke-width":"1.2","stroke-linecap":"round"},void 0,!1,void 0,this)]},void 0,!0,void 0,this),zi=({issue:e,properties:t,subIssues:n,hideProject:o,extras:r})=>{let s=e.labels.nodes,a=e.attachments?.nodes??[],c=a.map(_r).filter((b)=>b!==null),p=a.filter((b)=>!_r(b)),{blockedBy:m,blocking:d}=Ki(e),h=nt(e.estimate,$i(e.team.id)),_=e.dueDate?ni(e.dueDate):null,u=t.has("sla")?ri(e.slaBreachesAt):null,y=r?.releases.nodes??[],I=(r?.needs.nodes??[]).map((b)=>b.customer).filter((b)=>b!==null),w=I.reduce((b,L)=>b+(L.revenue??0),0),k=t.has("timeInStatus")?ii(r?.stateHistory.nodes[r.stateHistory.nodes.length-1]?.startedAt):null;return i(be,{children:[n&&n.total>0&&i("span",{class:"lin-meta lin-meta-children",title:`${n.done} of ${n.total} sub-issues done`,children:i(ge,{children:[i(Vi,{done:n.done,total:n.total},void 0,!1,void 0,this),n.done,"/",n.total]},void 0,!0,void 0,this)},void 0,!1,void 0,this),t.has("labels")&&s.length>0&&i("span",{class:"lin-meta lin-meta-labels",children:[s.slice(0,hr).map((b)=>i(Dn,{label:b},b.id,!1,void 0,this)),s.length>hr&&i(ge,{children:["+",s.length-hr]},void 0,!0,void 0,this)]},void 0,!0,void 0,this),t.has("changes")&&c.length>0&&i("span",{class:"lin-meta lin-meta-change",title:c.map((b)=>`${b.label} ${b.title}`).join(`
`),children:i(ge,{children:[i(Hi,{status:c[0].status},void 0,!1,void 0,this),c.length===1?c[0].label:`${c.length} ${c[0].label.startsWith("!")?"MRs":"PRs"}`]},void 0,!0,void 0,this)},void 0,!1,void 0,this),t.has("links")&&p.length>0&&i("span",{class:"lin-meta lin-meta-links",title:p.map((b)=>b.title).join(`
`),children:i(ge,{children:[i(fl,{},void 0,!1,void 0,this),p.length]},void 0,!0,void 0,this)},void 0,!1,void 0,this),t.has("project")&&!o&&e.project&&i("span",{class:"lin-meta lin-meta-project",title:e.project.name,children:i(ge,{children:[i(Et,{icon:e.project.icon,color:e.project.color},void 0,!1,void 0,this),i("span",{class:"lin-ellipsis",children:e.project.name},void 0,!1,void 0,this)]},void 0,!0,void 0,this)},void 0,!1,void 0,this),t.has("milestone")&&e.projectMilestone&&i("span",{class:"lin-meta lin-meta-milestone",title:`Milestone: ${e.projectMilestone.name}`,children:i(ge,{children:i("span",{class:"lin-ellipsis",children:e.projectMilestone.name},void 0,!1,void 0,this)},void 0,!1,void 0,this)},void 0,!1,void 0,this),t.has("cycle")&&e.cycle&&i("span",{class:"lin-meta lin-meta-cycle",title:`Cycle ${e.cycle.number}${e.cycle.name?`: ${e.cycle.name}`:""}`,children:i(ge,{children:[i(Ln,{},void 0,!1,void 0,this),e.cycle.number]},void 0,!0,void 0,this)},void 0,!1,void 0,this),m>0&&i("span",{class:"lin-meta lin-meta-blocked",title:`Blocked by ${m} ${m===1?"issue":"issues"}`,children:i(ge,{children:[i(Xi,{},void 0,!1,void 0,this),m]},void 0,!0,void 0,this)},void 0,!1,void 0,this),d>0&&i("span",{class:"lin-meta lin-meta-blocking",title:`Blocking ${d} ${d===1?"issue":"issues"}`,children:i(ge,{children:[i(Wi,{},void 0,!1,void 0,this),d]},void 0,!0,void 0,this)},void 0,!1,void 0,this),u&&i("span",{class:`lin-meta lin-meta-sla ${u.overdue?"lin-overdue":""}`,title:`SLA ${e.slaType??""} breaches ${je(e.slaBreachesAt)}`,children:i(ge,{children:[i(ml,{},void 0,!1,void 0,this),u.text]},void 0,!0,void 0,this)},void 0,!1,void 0,this),t.has("release")&&y.length>0&&i("span",{class:"lin-meta lin-meta-release",title:y.map((b)=>`${b.name}${b.version?` ${b.version}`:""}`).join(`
`),children:i(ge,{children:[i(_l,{},void 0,!1,void 0,this),i("span",{class:"lin-ellipsis",children:y[0].version??y[0].name},void 0,!1,void 0,this),y.length>1&&` +${y.length-1}`]},void 0,!0,void 0,this)},void 0,!1,void 0,this),t.has("customers")&&I.length>0&&i("span",{class:"lin-meta lin-meta-customers",title:I.map((b)=>b.name).join(`
`),children:i(ge,{children:[i(El,{},void 0,!1,void 0,this),i("span",{class:"lin-ellipsis",children:I[0].name},void 0,!1,void 0,this),I.length>1&&` +${I.length-1}`]},void 0,!0,void 0,this)},void 0,!1,void 0,this),t.has("customerRevenue")&&w>0&&i("span",{class:"lin-meta lin-meta-revenue",title:"Customer revenue",children:i(ge,{children:si(w)},void 0,!1,void 0,this)},void 0,!1,void 0,this),k&&i("span",{class:"lin-meta lin-meta-in-status",title:`In ${e.state.name} for ${k}`,children:i(ge,{children:[i(hl,{},void 0,!1,void 0,this),k]},void 0,!0,void 0,this)},void 0,!1,void 0,this),t.has("estimate")&&h&&i("span",{class:"lin-meta lin-meta-estimate",title:"Estimate",children:i(ge,{children:h},void 0,!1,void 0,this)},void 0,!1,void 0,this),t.has("dueDate")&&e.dueDate&&i("span",{class:`lin-meta lin-meta-due sui-small ${_!==null&&_<0?"lin-overdue":"sui-muted"}`,title:"Due date",children:je(e.dueDate)},void 0,!1,void 0,this),t.has("creator")&&e.creator&&i("span",{class:"lin-meta lin-meta-creator",title:`Created by ${e.creator.name}`,children:i(rt,{name:e.creator.name,url:e.creator.avatarUrl},void 0,!1,void 0,this)},void 0,!1,void 0,this)]},void 0,!0,void 0,this)};async function Fe(e,t,n,o={}){let r=o.name??"extension",s={};for(let[a,c]of Object.entries(o.query??{}))if(c)s[a]=c;try{let a=await e.serviceRequest({method:t,path:n,...Object.keys(s).length?{query:s}:{},...o.body!==void 0?{body:JSON.stringify(o.body)}:{}}),c;try{c=JSON.parse(a.body)}catch{return{ok:!1,error:`The ${r} service answered something unreadable.`,code:"failed"}}if(a.status>=400&&c.ok===void 0)return{ok:!1,error:String(c.message??`Error ${a.status}`),code:"failed"};return c}catch(a){let c=a.code;if(c==="NO_SERVICE")return{ok:!1,error:`Approve the ${r} service in Settings > Extensions.`,code:"failed"};if(c==="SERVICE_FAILED")return{ok:!1,error:`The ${r} service did not start. Try again.`,code:"failed"};return{ok:!1,error:a instanceof Error?a.message:`Could not reach the ${r} service.`,code:"failed"}}}async function re(e,t,n,o={}){try{await e.toast({kind:t,message:n,...o.dismiss?{dismiss:!0}:{}})}catch{}}var gl={width:16,height:16,viewBox:"0 0 24 24","aria-hidden":!0};var qi=()=>i("svg",{...gl,children:i("path",{fill:"currentColor",d:"M10 6V8H5V19H16V14H18V20C18 20.5523 17.5523 21 17 21H4C3.44772 21 3 20.5523 3 20V7C3 6.44772 3.44772 6 4 6H10ZM21 3V11H19L18.9999 6.413L11.2071 14.2071L9.79289 12.7929L17.5849 5H13V3H21Z"},void 0,!1,void 0,this)},void 0,!1,void 0,this);var Yi=async(e,t)=>{try{await A.writeClipboard(e),await re(A,"success",`Copied ${t}`)}catch{await re(A,"error",`Could not copy ${t}`)}};var Ji=["triage","backlog","unstarted","started","completed","canceled","duplicate"],$n=(e,t)=>Ji.indexOf(e.type)-Ji.indexOf(t.type)||e.position-t.position;var Gn=["No priority","Urgent","High","Medium","Low"];var Bn=8,ke=(e,t)=>({kind:"change",change:{input:e,patch:t}}),$e=(e)=>({kind:"prompt",prompt:e}),st=(e,t)=>({kind:"relation",relation:e,create:t}),Sr=(e,t)=>{let[n,o,r]=e.split("-").map(Number);return new Date(Date.UTC(n,o-1,r+t)).toISOString().slice(0,10)},yl=(e)=>{let[t,n,o]=e.split("-").map(Number);return(5-new Date(Date.UTC(t,n-1,o)).getUTCDay()+7)%7},Tl=(e)=>`Cycle ${e.number}${e.name?`: ${e.name}`:""}`,it={related:{id:"related",type:"related",inverse:!1},blocking:{id:"blocking",type:"blocks",inverse:!1},blocked:{id:"blocked",type:"blocks",inverse:!0},duplicate:{id:"duplicate",type:"duplicate",inverse:!1},similar:{id:"similar",type:"similar",inverse:!1}},bl=(e)=>{let t=new Date(e.getTime()+3600000),n=new Date(e);n.setDate(n.getDate()+1),n.setHours(9,0,0,0);let o=new Date(e.getTime()+604800000),r=new Date(e);return r.setMonth(r.getMonth()+1),[{id:"hour",label:"In one hour",at:t.toISOString()},{id:"tomorrow",label:"Tomorrow at 9 AM",at:n.toISOString()},{id:"week",label:"In one week",at:o.toISOString()},{id:"month",label:"In one month",at:r.toISOString()}]},Qi=(e,t)=>{let n=[...t.states].sort($n),o={id:"status",label:"Status",shortcut:"S",icon:{kind:"glyph",name:"status"},children:n.map((E)=>({id:`status:${E.id}`,label:E.name,icon:{kind:"state",state:E,teamId:e.team.id},checked:E.id===e.state.id,action:ke({stateId:E.id},{state:E})}))},r={id:"priority",label:"Priority",shortcut:"P",icon:{kind:"glyph",name:"priority"},children:[0,1,2,3,4].map((E)=>({id:`priority:${E}`,label:E?Gn[E]:"No priority",icon:{kind:"priority",priority:E},checked:e.priority===E,action:ke({priority:E},{priority:E})}))},s=t.members??[],a=e.assignee&&!s.some((E)=>E.id===e.assignee.id)?[e.assignee,...s]:s,c={id:"assignee",label:"Assignee",shortcut:"A",icon:{kind:"glyph",name:"assignee"},loading:!t.members,searchable:a.length>=Bn,children:[{id:"assignee:none",label:"No assignee",icon:{kind:"glyph",name:"none"},checked:!e.assignee,action:ke({assigneeId:null},{assignee:null})},...a.map((E)=>({id:`assignee:${E.id}`,label:E.name,icon:{kind:"person",name:E.name,url:E.avatarUrl},checked:e.assignee?.id===E.id,action:ke({assigneeId:E.id},{assignee:E})}))]},p=yl(t.today),m={id:"due",label:"Due date",shortcut:"⇧D",icon:{kind:"glyph",name:"due"},children:[{id:"due:today",label:"Today",date:t.today},{id:"due:tomorrow",label:"Tomorrow",date:Sr(t.today,1)},{id:"due:friday",label:p===0?"End of this week (today)":"End of this week",date:Sr(t.today,p)},{id:"due:week",label:"In one week",date:Sr(t.today,7)}].map(({id:E,label:z,date:Te})=>({id:E,label:z,checked:e.dueDate===Te,action:ke({dueDate:Te},{dueDate:Te})})).concat(e.dueDate?[{id:"due:none",label:"Remove due date",checked:!1,action:ke({dueDate:null},{dueDate:null})}]:[])},d=new Set(e.labels.nodes.map((E)=>E.id)),h=[...new Map([...e.labels.nodes,...t.labels??[]].map((E)=>[E.id,E])).values()],_={id:"labels",label:"Labels",shortcut:"L",icon:{kind:"glyph",name:"labels"},loading:!t.labels,searchable:h.length>=Bn,children:h.sort((E,z)=>Number(d.has(z.id))-Number(d.has(E.id))||E.name.localeCompare(z.name)).map((E)=>{let z=d.has(E.id)?e.labels.nodes.filter((Te)=>Te.id!==E.id):[...e.labels.nodes,E];return{id:`label:${E.id}`,label:E.name,icon:{kind:"swatch",color:E.color},checked:d.has(E.id),keepOpen:!0,action:ke({labelIds:z.map((Te)=>Te.id)},{labels:{nodes:z}})}})},u=t.projects??[],y=e.project&&!u.some((E)=>E.id===e.project.id)?[e.project,...u]:u,I={id:"project",label:"Project",shortcut:"⇧P",icon:{kind:"glyph",name:"project"},loading:!t.projects,searchable:y.length>=Bn,children:[{id:"project:none",label:"No project",icon:{kind:"glyph",name:"none"},checked:!e.project,action:ke({projectId:null},{project:null,projectMilestone:null})},...y.map((E)=>({id:`project:${E.id}`,label:E.name,icon:{kind:"project",icon:E.icon,color:E.color},checked:e.project?.id===E.id,action:ke({projectId:E.id},{project:{id:E.id,name:E.name,color:E.color,icon:E.icon},projectMilestone:null})}))]},w=t.milestones??[],k=e.projectMilestone&&!w.some((E)=>E.id===e.projectMilestone.id)?[e.projectMilestone,...w]:w,b={id:"milestone",label:"Milestone",shortcut:"⇧M",icon:{kind:"glyph",name:"milestone"},loading:Boolean(e.project&&!t.milestones),searchable:k.length>=Bn,children:[{id:"milestone:none",label:"No milestone",icon:{kind:"glyph",name:"none"},checked:!e.projectMilestone,action:ke({projectMilestoneId:null},{projectMilestone:null})},...k.map((E)=>({id:`milestone:${E.id}`,label:E.name,icon:{kind:"glyph",name:"milestone"},checked:e.projectMilestone?.id===E.id,action:ke({projectMilestoneId:E.id},{projectMilestone:{id:E.id,name:E.name}})}))]},L=t.team?.issueEstimationType,N=e.estimate!==null&&t.estimates.length&&!t.estimates.includes(e.estimate)?[...t.estimates,e.estimate].sort((E,z)=>E-z):t.estimates,v=N.length?{id:"estimate",label:"Estimate",shortcut:"⇧E",icon:{kind:"glyph",name:"estimate"},children:[{id:"estimate:none",label:"No estimate",checked:e.estimate===null,action:ke({estimate:null},{estimate:null})},...N.map((E)=>({id:`estimate:${E}`,label:`${nt(E,L)??E}${L==="tShirt"?"":E===1?" point":" points"}`,checked:e.estimate===E,action:ke({estimate:E},{estimate:E})}))]}:null,le=t.cycles??[],X=e.cycle&&!le.some((E)=>E.id===e.cycle.id)?[e.cycle,...le]:le,K=t.team?.cyclesEnabled?{id:"cycle",label:"Cycle",shortcut:"⇧C",icon:{kind:"glyph",name:"cycle"},loading:!t.cycles,children:[{id:"cycle:none",label:"No cycle",checked:!e.cycle,action:ke({cycleId:null},{cycle:null})},...X.map((E)=>({id:`cycle:${E.id}`,label:Tl(E),checked:e.cycle?.id===E.id,action:ke({cycleId:E.id},{cycle:{id:E.id,number:E.number,name:E.name}})}))]}:null,se={id:"more",label:"More properties",icon:{kind:"glyph",name:"more"},children:[{id:"team",label:"Team",shortcut:"⌘⇧M",icon:{kind:"glyph",name:"assignee"},action:$e("team")},{id:"release",label:"Release",shortcut:"⌥R",icon:{kind:"glyph",name:"project"},action:$e("release")},{id:"sla",label:"SLA...",icon:{kind:"glyph",name:"due"},action:$e("sla")},{id:"add-link",label:"Add link...",shortcut:"⌃L",icon:{kind:"glyph",name:"external"},action:$e("link")},{id:"add-customer",label:"Add customer request...",shortcut:"⌃R",icon:{kind:"glyph",name:"assignee"},action:$e("customer")},{id:"add-document",label:"Add document",icon:{kind:"glyph",name:"open"},action:$e("document")},{id:"suggestions",label:"Find suggestions",icon:{kind:"glyph",name:"status"},action:$e("suggestions")},{id:"rename",label:"Rename...",shortcut:"⇧R",icon:{kind:"glyph",name:"rename"},action:$e("rename")}]},Y={id:"create-related",label:"Create related",icon:{kind:"glyph",name:"related"},children:[{id:"create-related:related",label:"Related issue...",action:st(it.related,!0)},{id:"create-related:blocking",label:"Blocking issue...",action:st(it.blocking,!0)},{id:"create-related:blocked",label:"Blocked by issue...",action:st(it.blocked,!0)}]},F={id:"mark-as",label:"Mark as",icon:{kind:"glyph",name:"mark"},children:[{id:"mark-as:related",label:"Related to...",action:st(it.related,!1)},{id:"mark-as:blocking",label:"Blocking...",action:st(it.blocking,!1)},{id:"mark-as:blocked",label:"Blocked by...",action:st(it.blocked,!1)},{id:"mark-as:duplicate",label:"Duplicate of...",action:st(it.duplicate,!1)},{id:"mark-as:similar",label:"Similar to...",action:st(it.similar,!1)}]},S={id:"remove",label:"Remove",icon:{kind:"glyph",name:"remove"},children:[...e.parent?[{id:"remove:parent",label:`Parent issue ${e.parent.identifier}${e.parent.title?` ${e.parent.title}`:""}`,action:ke({parentId:null},{parent:null})}]:[],...e.inRelations.nodes.filter((E)=>E.type==="blocks").map((E)=>({id:`remove:blocked:${E.id}`,label:`Blocked issue ${E.issue.identifier} ${E.issue.title}`,action:{kind:"delete-relation",relationId:E.id,other:E.issue}})),...e.outRelations.nodes.filter((E)=>E.type==="blocks").map((E)=>({id:`remove:blocking:${E.id}`,label:`Blocking issue ${E.relatedIssue.identifier} ${E.relatedIssue.title}`,action:{kind:"delete-relation",relationId:E.id,other:E.relatedIssue}}))]},T={id:"convert",label:"Convert to",icon:{kind:"glyph",name:"convert"},children:[{id:"convert:subissue",label:"Sub-issue of...",action:$e("convert-subissue")},...e.parent?[{id:"convert:top-level",label:"Top-level issue",action:ke({parentId:null},{parent:null})}]:[],{id:"convert:project",label:"Project...",action:$e("convert-project")}]},me={id:"copy",label:"Copy",icon:{kind:"glyph",name:"copy"},children:[{id:"copy:id",label:"Copy ID",action:{kind:"copy",text:e.identifier,what:e.identifier}},{id:"copy:link",label:"Copy link",action:{kind:"copy",text:e.url,what:"the link"}},{id:"copy:title",label:"Copy title",action:{kind:"copy",text:e.title,what:"the title"}},...e.branchName?[{id:"copy:branch",label:"Copy branch name",action:{kind:"copy",text:e.branchName,what:"the branch name"}}]:[],{id:"copy:markdown",label:"Copy as Markdown link",action:{kind:"copy",text:`[${e.identifier}: ${e.title}](${e.url})`,what:"the Markdown link"}}]};return[[o,r,c,m,_,I,b,...v?[v]:[],...K?[K]:[],se],[Y,F,S],[{id:"open",label:"Open",icon:{kind:"glyph",name:"open"},action:{kind:"open"}},me,T,{id:"make-copy",label:"Make a copy...",icon:{kind:"glyph",name:"copy"},action:$e("copy")},{id:"open-in",label:"Open in",icon:{kind:"glyph",name:"external"},children:[{id:"open-in:linear",label:"Linear",icon:{kind:"glyph",name:"external"},action:{kind:"open-linear"}}]}],[{id:"favorite",label:"Favorite",shortcut:"⌥F",icon:{kind:"glyph",name:"favorite"},action:{kind:"favorite"}},{id:"remind",label:"Remind me",shortcut:"⇧H",icon:{kind:"glyph",name:"reminder"},children:[...bl(t.now).map((E)=>({id:`remind:${E.id}`,label:E.label,action:{kind:"reminder",at:E.at}})),{id:"remind:custom",label:"Custom...",action:$e("reminder-custom")}]}],[{id:"delete",label:"Delete...",icon:{kind:"glyph",name:"delete"},danger:!0,action:{kind:"delete"}}]]},Zi=(e,t)=>{let n=t.toLowerCase().split(/\s+/).filter(Boolean);return n.length?e.filter((o)=>n.every((r)=>o.label.toLowerCase().includes(r))):e},ea=(e,t,n,o=!1,r=!1,s=!1)=>{if(!e)return!1;return n===e.includes("⇧")&&o===e.includes("⌘")&&r===e.includes("⌥")&&s===e.includes("⌃")&&t.toUpperCase()===e.slice(-1)};var ta=(e)=>[...e??[]].sort($n);var gr=(e)=>ta(e).filter((t)=>t.type==="started"||t.type==="unstarted"&&/plan/i.test(t.name)),Hn=(e,t,n)=>{if(["completed","canceled","duplicate"].includes(e.state.type))return null;let o=gr(t);if(e.state.type==="started"||o.some((r)=>r.id===e.state.id))return null;return na(o.filter((r)=>r.type==="started"),n,o)},na=(e,t,n=e)=>{let o=t?.trim().toLowerCase();return(o?n.find((r)=>r.name.trim().toLowerCase()===o):void 0)??e.find((r)=>/^in progress$/i.test(r.name.trim()))??e.find((r)=>/progress|doing|working|development|started/i.test(r.name))??e.find((r)=>!/block|hold|pause|wait|stuck/i.test(r.name))??e[0]??null},oa=(e)=>/plan/i.test(e.name),ra=(e)=>ta(e).filter((t)=>t.type==="started"&&!oa(t)),yr=(e,t,n)=>{if(["completed","canceled","duplicate"].includes(e.state.type))return null;if(e.state.type==="started"&&!oa(e.state))return null;return na(ra(t),n)},Tr=(e,t,n)=>{if(["completed","canceled","duplicate"].includes(e.state.type))return null;let o=gr(t);if(e.state.type==="started"||o.some((r)=>r.id===e.state.id))return null;return o.find((r)=>/plan/i.test(r.name))??Hn(e,t,n)},sa=(e,t,n,o)=>{let r=e==="build"?ra(n):gr(n),s=e==="build"?yr(t,n,o):e==="plan"?Tr(t,n,o):Hn(t,n,o),a=s??r.find((c)=>c.id===t.state.id)??null;return{options:r,target:a,moves:s!==null}},kl={exponential:{base:[1,2,4,8,16],extended:[32,64]},fibonacci:{base:[1,2,3,5,8],extended:[13,21]},linear:{base:[1,2,3,4,5],extended:[6,7]},tShirt:{base:[1,2,3,5,8],extended:[13,21]}},br=(e)=>{let t=e?kl[e.issueEstimationType]:void 0;if(!t)return[];return[...e.issueEstimationAllowZero?[0]:[],...t.base,...e.issueEstimationExtended?t.extended:[]]},jn=(e)=>br({issueEstimationType:e.issueEstimationType??"notUsed",issueEstimationAllowZero:e.issueEstimationAllowZero??!1,issueEstimationExtended:e.issueEstimationExtended??!1}),ia=(e,t)=>{let n=t.trim().replace(/^refs\/heads\//,"").toLowerCase();if(!n)return null;return e.find((o)=>o.status==="ready"&&o.branch.replace(/^refs\/heads\//,"").toLowerCase()===n)?.directory??null},kr=(e,t)=>t>0?`${e}-${t+1}`:e;var aa=(e)=>Math.max(1,Math.floor(Number.isFinite(e)?e:1));var ca=(e,t)=>e.name.localeCompare(t.name),la=(e)=>Le(`team-people:${e}`,async()=>(await G(Ei,{teamId:e})).team),xl=()=>Le("workspace-labels",async()=>(await G(hi)).issueLabels.nodes.filter((e)=>!e.team).map(({team:e,...t})=>t)),da=(e)=>De(e?`pickers:${e}`:null,async()=>{let[t,n]=await Promise.all([la(e),xl()]),o=new Set,r=[...t.labels.nodes,...n].filter((s)=>o.has(s.id)?!1:(o.add(s.id),!0)).sort(ca);return{members:t.members.nodes.filter((s)=>s.active).sort(ca),labels:r}});var ua=(e,t)=>De(e?`open-cycles:${e}`:null,async()=>(await G(bi,{teamId:e,minNumber:aa(t)})).team.cycles.nodes.filter((o)=>o.isActive||o.isFuture).sort((o,r)=>o.number-r.number));var Rl=new Map,Al=(e)=>{for(let t of e)Rl.set(t.id,t);return e};var Il={type:{nin:["completed","canceled"]}};var Ol=async(e)=>{let t=await G(Si,{after:null,filter:{accessibleTeams:{some:{id:{eq:e}}},status:Il}});return Al(t.projects.nodes).sort((n,o)=>n.name.localeCompare(o.name))};var pa=(e)=>{let t=e.length?`team-projects:${[...e].sort().join(",")}`:null;return De(t,async()=>{let n=await Promise.all(e.map((r)=>Le(`team-projects:${r}`,()=>Ol(r)))),o=new Set;return n.flat().filter((r)=>o.has(r.id)?!1:(o.add(r.id),!0))})};var fa=(e)=>De(e?`project-milestones:${e}`:null,async()=>[...(await G(gi,{projectId:e})).project.projectMilestones.nodes].sort((n,o)=>n.sortOrder-o.sortOrder));var Ue=(e)=>{let t=e instanceof Error?e.message:String(e);if(e instanceof ye&&e.kind==="disconnected")return"Linear is not connected. Connect it in OpenChamber, then try again.";if(e instanceof ye&&e.kind==="rate-limited")return"Linear is limiting requests. Wait a minute, then try again.";if(/scope|permission|forbidden|not authori[sz]ed|access denied/i.test(t))return"Linear refused the change: this connection can read but not write. Reconnect Linear in OpenChamber's settings and allow write access.";return t||"Linear did not save the change."},wl=(e)=>typeof e==="object"&&e!==null&&Array.isArray(e.issues),ma=(e,t)=>ui((n,o)=>{if((n.startsWith("issues:")||n.startsWith("view-issues:"))&&wl(o)&&o.issues.some((r)=>r.id===e)){let{description:r,...s}=t;return{...o,issues:o.issues.map((a)=>a.id===e?{...a,...s}:a)}}if(n.startsWith("block:")&&o instanceof Map){let r=!1,s=new Map;for(let[a,c]of o)if(c.id!==e)s.set(a,c);else{let{description:p,...m}=t;s.set(a,{...c,...m}),r=!0}return r?s:o}if(n.startsWith("issue:")&&typeof o==="object"&&o!==null&&o.id===e){let{team:r,...s}=t;return{...o,...s}}return o}),Cl=(e)=>{if(!e.issueUpdate.success||!e.issueUpdate.issue)throw new ye("graphql","Linear did not save the change.");return e.issueUpdate.issue},Qe=async(e,t)=>{let n=ma(e.id,t.patch);try{let o=Cl(await G(Ri,{id:e.id,input:t.input}));if(ma(e.id,o),ft(`issue:${e.identifier}`),"stateId"in t.input)fe("children:");if("projectMilestoneId"in t.input||"projectId"in t.input)fe("issues:"),fe("view-issues:"),fe("milestone-counts:");if("parentId"in t.input)fe("issues:"),fe("view-issues:"),fe("children:");if(["releaseIds","addedReleaseIds","removedReleaseIds"].some((r)=>(r in t.input)))fe("extras:"),fe("issue-releases:");return o}catch(o){throw n(),o}};var _a=async(e)=>{let t=await G(Mi,{input:e});if(!t.issueCreate.success||!t.issueCreate.issue)throw new ye("graphql","Linear did not create the issue.");if(fe("issues:"),fe("view-issues:"),"parentId"in e)fe("children:");return t.issueCreate.issue},Fn=(e,t)=>{if(!Object.values(e).every((n)=>n.success))throw new ye("graphql",t)};var Ea=async(e,t)=>{let n=await G(Ii,{input:{issueId:e.id,...t}});if(!n.documentCreate.success)throw new ye("graphql","Linear did not create the document.");return ft(`issue:${e.identifier}`),n.documentCreate.document},ha=async(e,t,n)=>{let o=await G(Oi,{id:t,input:n});if(!o.documentUpdate.success)throw new ye("graphql","Linear did not update the document.");return ft(`issue:${e.identifier}`),ft(`document:${t}`),o.documentUpdate.document};var vl=(e,t)=>{ft(`issue:${e.identifier}`),ft(`issue:${t.identifier}`),fe("issues:"),fe("view-issues:")};var Sa=async(e,t,n)=>{Fn(await G(Ai,{id:n}),"Linear did not remove the relation."),vl(e,t)},ga=async(e)=>{let t=await G(yi,{id:e.id});if(t.issue.favorite)return Fn(await G(Ci,{id:t.issue.favorite.id}),"Linear did not remove the favorite."),!1;return Fn(await G(wi,{input:{issueId:e.id}}),"Linear did not favorite the issue."),!0},ya=async(e,t)=>{Fn(await G(vi,{id:e.id,reminderAt:t}),"Linear did not set the reminder.")};var Xt=236,Wt=240,Ze=6,Re={width:14,height:14,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor","stroke-width":1.4,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":!0},Ml={status:()=>i("svg",{...Re,children:[i("circle",{cx:"8",cy:"8",r:"5.5"},void 0,!1,void 0,this),i("path",{d:"M8 2.5a5.5 5.5 0 0 1 0 11z",fill:"currentColor"},void 0,!1,void 0,this)]},void 0,!0,void 0,this),priority:()=>i(_t,{priority:2},void 0,!1,void 0,this),assignee:()=>i("svg",{...Re,children:[i("circle",{cx:"8",cy:"5.5",r:"2.5"},void 0,!1,void 0,this),i("path",{d:"M3 13.5c.6-2.6 2.6-4 5-4s4.4 1.4 5 4"},void 0,!1,void 0,this)]},void 0,!0,void 0,this),due:()=>i("svg",{...Re,children:[i("rect",{x:"2.5",y:"3.5",width:"11",height:"10",rx:"2"},void 0,!1,void 0,this),i("path",{d:"M2.5 6.5h11M5.5 2v3M10.5 2v3"},void 0,!1,void 0,this)]},void 0,!0,void 0,this),labels:()=>i("svg",{...Re,children:[i("path",{d:"M2.5 3.5v4l6 6 5-5-6-6h-4z"},void 0,!1,void 0,this),i("circle",{cx:"5.5",cy:"5.5",r:"0.8",fill:"currentColor"},void 0,!1,void 0,this)]},void 0,!0,void 0,this),project:()=>i(Et,{icon:null,color:null,size:14},void 0,!1,void 0,this),milestone:()=>i(Fi,{size:14},void 0,!1,void 0,this),estimate:()=>i(ji,{size:14},void 0,!1,void 0,this),cycle:()=>i(Ln,{size:14},void 0,!1,void 0,this),copy:()=>i("svg",{...Re,children:[i("rect",{x:"5",y:"2.5",width:"8.5",height:"10",rx:"1.5"},void 0,!1,void 0,this),i("path",{d:"M3 5v8a1.5 1.5 0 0 0 1.5 1.5H10"},void 0,!1,void 0,this)]},void 0,!0,void 0,this),open:()=>i("svg",{...Re,children:[i("rect",{x:"2.5",y:"2.5",width:"11",height:"11",rx:"2"},void 0,!1,void 0,this),i("path",{d:"M9.5 2.5v11"},void 0,!1,void 0,this)]},void 0,!0,void 0,this),external:()=>i("span",{class:"lin-menu-ext",children:i(qi,{},void 0,!1,void 0,this)},void 0,!1,void 0,this),delete:()=>i("svg",{...Re,children:i("path",{d:"M3 4.5h10M6.5 4.5V3h3v1.5M4.5 4.5l.7 9h5.6l.7-9"},void 0,!1,void 0,this)},void 0,!1,void 0,this),none:()=>i("svg",{...Re,"stroke-dasharray":"2 2",children:i("circle",{cx:"8",cy:"8",r:"5.5"},void 0,!1,void 0,this)},void 0,!1,void 0,this),more:()=>i("svg",{...Re,children:[i("circle",{cx:"4",cy:"4",r:"1"},void 0,!1,void 0,this),i("circle",{cx:"4",cy:"8",r:"1"},void 0,!1,void 0,this),i("circle",{cx:"4",cy:"12",r:"1"},void 0,!1,void 0,this),i("path",{d:"M8 4h5M8 8h5M8 12h5"},void 0,!1,void 0,this)]},void 0,!0,void 0,this),related:()=>i("svg",{...Re,children:[i("rect",{x:"2",y:"2",width:"5",height:"5",rx:"1"},void 0,!1,void 0,this),i("rect",{x:"9",y:"9",width:"5",height:"5",rx:"1"},void 0,!1,void 0,this),i("path",{d:"M6 6l4 4M10 4h3v3"},void 0,!1,void 0,this)]},void 0,!0,void 0,this),mark:()=>i("svg",{...Re,children:i("path",{d:"M4 14V2.5h8l-1.5 3L12 8.5H4"},void 0,!1,void 0,this)},void 0,!1,void 0,this),remove:()=>i("svg",{...Re,children:[i("path",{d:"M3 3l10 10M13 3L3 13"},void 0,!1,void 0,this),i("rect",{x:"2",y:"2",width:"12",height:"12",rx:"2"},void 0,!1,void 0,this)]},void 0,!0,void 0,this),convert:()=>i("svg",{...Re,children:i("path",{d:"M3 5h8M8.5 2.5 11 5 8.5 7.5M13 11H5M7.5 8.5 5 11l2.5 2.5"},void 0,!1,void 0,this)},void 0,!1,void 0,this),favorite:()=>i("svg",{...Re,children:i("path",{d:"m8 2 1.8 3.7 4.1.6-3 2.9.7 4.1L8 11.4l-3.6 1.9.7-4.1-3-2.9 4.1-.6z"},void 0,!1,void 0,this)},void 0,!1,void 0,this),reminder:()=>i("svg",{...Re,children:[i("circle",{cx:"8",cy:"8.5",r:"5.5"},void 0,!1,void 0,this),i("path",{d:"M8 5v3.5l2.5 1.5M5 1.5 2.5 4M11 1.5 13.5 4"},void 0,!1,void 0,this)]},void 0,!0,void 0,this),rename:()=>i("svg",{...Re,children:i("path",{d:"m3 10-.5 3.5L6 13l7.5-7.5-3-3zM9.5 3.5l3 3"},void 0,!1,void 0,this)},void 0,!1,void 0,this)},Pl=({icon:e})=>{if(!e)return i("span",{class:"lin-menu-icon"},void 0,!1,void 0,this);let t=e.kind==="state"?i(mt,{type:e.state.type,color:e.state.color,teamId:e.teamId,stateId:e.state.id},void 0,!1,void 0,this):e.kind==="priority"?i(_t,{priority:e.priority},void 0,!1,void 0,this):e.kind==="person"?i(rt,{name:e.name,url:e.url,size:16},void 0,!1,void 0,this):e.kind==="swatch"?i("span",{class:"lin-swatch",style:{background:e.color}},void 0,!1,void 0,this):e.kind==="project"?i(Et,{icon:e.icon,color:e.color,size:14},void 0,!1,void 0,this):Ml[e.name]();return i("span",{class:"lin-menu-icon",children:t},void 0,!1,void 0,this)},Ul=()=>{let e=new Date;return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`},Vn=({issue:e,x:t,y:n,propertiesOnly:o=!1,initialOpen:r,onClose:s,onOpen:a,onDelete:c,onAction:p})=>{let m=Gi(),d=m.data?.teamsById.get(e.team.id),h=da(e.team.id),_=pa([e.team.id]),u=fa(e.project?.id??null),y=ua(d?.cyclesEnabled?e.team.id:null,d?.activeCycle?.number),I=Qi(e,{states:m.data?.statesByTeam.get(e.team.id)??[],team:d,estimates:br(d),members:h.data?.members,labels:h.data?.labels,projects:_.data,milestones:e.project?u.data:[],cycles:d?.cyclesEnabled?y.data:[],today:Ul(),now:new Date}),w=o?[I[0].filter((g)=>g.id!=="more")]:I,k=w.flat(),b=we(null),L=we(null),N=we(null),[v,le]=O({left:Math.max(Ze,Math.min(t,window.innerWidth-Xt-Ze)),top:n}),[X,K]=O(r??null),[se,Y]=O(0),[F,S]=O(""),[T,me]=O(()=>r?k.findIndex((g)=>g.id===r):-1),[E,z]=O(r?0:-1),[Te,xe]=O(Boolean(r)),Z=v.left+Xt+Wt>window.innerWidth-Ze&&v.left-Wt<Ze,V=!Z&&v.left+Xt+Wt>window.innerWidth-Ze,x=k.find((g)=>g.id===X&&g.children),de=x?Zi(x.children??[],F):[];Vo(()=>{let g=b.current?.getBoundingClientRect();if(!g)return;let U=Math.max(Ze,Math.min(n,window.innerHeight-g.height-Ze));if(U!==v.top)le((B)=>({...B,top:U}))},[X,Z]);let ie=(g,U,B)=>{if(!g.children)return;K(g.id),S(""),z(B?0:-1),xe(B||Z);let te=U?.getBoundingClientRect();if(te)Y(te.top-5);if(g.searchable)setTimeout(()=>N.current?.focus(),0)},W=()=>{K(null),xe(!1),S("")},ee=(g)=>{let U=g.action;if(!U)return;if(U.kind==="change"){if(Qe(e,U.change).catch((B)=>re(A,"error",Ue(B))),g.keepOpen)return}if(U.kind==="copy")Yi(U.text,U.what);if(U.kind==="open")a?.(e);if(U.kind==="open-linear")A.openUrl(e.url);if(U.kind==="favorite")ga(e).then((B)=>re(A,"success",B?`Added ${e.identifier} to favorites`:`Removed ${e.identifier} from favorites`)).catch((B)=>re(A,"error",Ue(B)));if(U.kind==="reminder")ya(e,U.at).then(()=>re(A,"success",`Reminder set for ${new Date(U.at).toLocaleString()}`)).catch((B)=>re(A,"error",Ue(B)));if(U.kind==="prompt"||U.kind==="relation")p?.(e,U);if(U.kind==="delete-relation")Sa(e,U.other,U.relationId).then(()=>re(A,"success",`Removed relation with ${U.other.identifier}`)).catch((B)=>re(A,"error",Ue(B)));if(U.kind==="delete")c?.(e);s()},Xe=(g,U,B=!1)=>g.children?ie(g,U,B):ee(g),ht=(g)=>b.current?.ownerDocument.querySelector(`[data-menu-item="${CSS.escape(g)}"]`)??null;Vo(()=>{if(!X)return;let g=ht(X);if(!g)return;let U=L.current?.getBoundingClientRect().height??320,B=g.getBoundingClientRect().top-5,te=Math.max(Ze,Math.min(B,window.innerHeight-U-Ze));if(te!==se)Y(te)},[X,Z,v.left,v.top,F,de.length]),Se(()=>{if(r&&k.find((g)=>g.id===r)?.searchable)setTimeout(()=>N.current?.focus(),0)},[]);let Ut=we(()=>{return});Ut.current=(g)=>{g.stopPropagation();let U=g.target===N.current;if(g.key==="Escape"){if(g.preventDefault(),X)W();else s();return}if(g.key==="Tab"){g.preventDefault();return}let B=Boolean(X)&&Te,te=B?de:k,Ge=B?E:T,Lt=B?z:me;if(g.key==="ArrowDown"||g.key==="ArrowUp"){if(g.preventDefault(),!te.length)return;let Oe=g.key==="ArrowDown"?1:-1;Lt(Ge<0?Oe>0?0:te.length-1:(Ge+Oe+te.length)%te.length);return}if(g.key==="ArrowLeft"&&B&&!(U&&F)){g.preventDefault(),W();return}if((g.key==="ArrowRight"||g.key==="Enter")&&!B){let Oe=k[Ge];if(!Oe||g.key==="ArrowRight"&&!Oe.children)return;g.preventDefault(),Xe(Oe,ht(Oe.id),!0);return}if(g.key==="Enter"&&B){let Oe=de[Math.max(0,E)];if(g.preventDefault(),Oe)ee(Oe);return}if(U)return;let oo=g.code.startsWith("Key")?g.code.slice(3):g.key,Be=te.find((Oe)=>ea(Oe.shortcut,oo,g.shiftKey,g.metaKey,g.altKey,g.ctrlKey));if(Be){if(g.preventDefault(),B)z(de.indexOf(Be)),ee(Be);else me(k.indexOf(Be)),Xe(Be,ht(Be.id),!0);return}if(g.metaKey||g.ctrlKey||g.altKey)return};let Nt=we(s);Nt.current=s,Se(()=>{let g=(B)=>Ut.current(B),U=()=>Nt.current();return window.addEventListener("keydown",g,!0),window.addEventListener("resize",U),window.addEventListener("blur",U),()=>{window.removeEventListener("keydown",g,!0),window.removeEventListener("resize",U),window.removeEventListener("blur",U)}},[]);let at=(g,U,B)=>{let te=B?U===E&&Te:U===T&&!Te;return i("button",{type:"button",role:"menuitem",class:"lin-menu-item","data-menu-item":g.id,"data-active":te||!B&&g.id===X?"true":void 0,"data-danger":g.danger?"true":void 0,"aria-haspopup":g.children?"menu":void 0,"aria-expanded":g.children?g.id===X?"true":"false":void 0,"aria-checked":g.checked===void 0?void 0:g.checked?"true":"false",onMouseEnter:(Ge)=>{if(B){z(U),xe(!0);return}if(me(U),xe(!1),Z)return;if(g.children)ie(g,Ge.currentTarget,!1);else if(X)W()},onClick:(Ge)=>B?ee(g):Xe(g,Ge.currentTarget),children:[i(Pl,{icon:g.icon},void 0,!1,void 0,this),i("span",{class:"lin-menu-label",children:g.label},void 0,!1,void 0,this),g.checked&&i("span",{class:"lin-menu-check","aria-hidden":"true",children:"✓"},void 0,!1,void 0,this),g.shortcut&&i("kbd",{class:"lin-menu-key",children:g.shortcut},void 0,!1,void 0,this),g.children&&i("span",{class:"lin-menu-more","aria-hidden":"true",children:"›"},void 0,!1,void 0,this)]},g.id,!0,void 0,this)},ct=x&&i(be,{children:[x.searchable&&i("input",{ref:N,class:"lin-menu-search",placeholder:`${x.label}...`,"aria-label":`Filter ${x.label.toLowerCase()}`,value:F,onInput:(g)=>{S(g.target.value),z(0),xe(!0)}},void 0,!1,void 0,this),x.loading&&!de.length&&i("div",{class:"lin-menu-note",children:"Loading"},void 0,!1,void 0,this),!x.loading&&!de.length&&i("div",{class:"lin-menu-note",children:F?"No match":"Nothing to choose"},void 0,!1,void 0,this),i("div",{class:"lin-menu-scroll",children:de.map((g,U)=>at(g,U,!0))},void 0,!1,void 0,this)]},void 0,!0,void 0,this);return i("div",{class:"lin-menu-layer",onMouseDown:(g)=>{if(g.target===g.currentTarget)s()},onWheel:(g)=>{if(g.target===g.currentTarget)s()},onContextMenu:(g)=>{g.preventDefault(),s()},children:[i("div",{ref:b,class:"lin-menu",role:"menu","aria-label":`${e.identifier} actions`,style:{left:`${v.left}px`,top:`${v.top}px`,width:`${Xt}px`},children:Z&&x?i(be,{children:[i("button",{type:"button",class:"lin-menu-item lin-menu-back",onClick:W,children:[i("span",{class:"lin-menu-icon","aria-hidden":"true",children:"‹"},void 0,!1,void 0,this),i("span",{class:"lin-menu-label",children:x.label},void 0,!1,void 0,this)]},void 0,!0,void 0,this),ct]},void 0,!0,void 0,this):w.map((g,U)=>i("div",{class:"lin-menu-section",children:g.map((B)=>at(B,k.indexOf(B),!1))},U,!1,void 0,this))},void 0,!1,void 0,this),!Z&&x&&i("div",{ref:L,class:"lin-menu lin-menu--sub",role:"menu","aria-label":x.label,style:{left:`${V?v.left-Wt+4:v.left+Xt-4}px`,top:`${se}px`,width:`${Wt}px`},children:ct},void 0,!1,void 0,this)]},void 0,!0,void 0,this)};var Nl=/^[A-Za-z]{1,7}-\d+$/;var Ta=(e)=>{if(typeof e!=="string")return null;let t=e.trim();if(!Nl.test(t))return null;if(t.slice(t.indexOf("-")+1).length>9)return null;return t.toUpperCase()},At=(e)=>{let t=typeof e==="string"?e:Array.isArray(e)?e.filter((s)=>typeof s==="string").join(","):"",n=[],o=[],r=0;for(let s of t.split(/[,;\s]+/)){if(!s)continue;let a=Ta(s);if(!a){if(o.length<3&&!o.includes(s.slice(0,24)))o.push(s.slice(0,24));continue}if(n.includes(a))continue;if(n.length>=25)r+=1;else n.push(a)}return{ids:n,skipped:o,cut:r}},ba=(e,t)=>{if(typeof e!=="string")return"";let n=e.replace(/\s+/g," ").trim();return n.length>t?`${n.slice(0,t-3).trimEnd()}...`:n},ka=(e)=>ba(e,160),xa=(e)=>ba(e,400),It=(e)=>{let t=new Map;for(let n of e){let[o,r]=n.split("-"),s=t.get(o)??[];s.push(Number(r)),t.set(o,s)}return{or:[...t].map(([n,o])=>({and:[{team:{key:{eqIgnoreCase:n}}},{number:{in:o}}]}))}},Ra=(e)=>{let t=new Map;for(let o of e){let r=t.get(o.team.id)??[];r.push(o),t.set(o.team.id,r)}let n=new Map;for(let o of t.values())o.sort((r,s)=>r.position-s.position),o.forEach((r,s)=>n.set(r.id,(s+1)/(o.length+1)));return n},Aa=(e)=>`${e.identifier} ${e.title}`.slice(0,1900),xr=(e)=>{let t=e?.trim().split(/\s+/,1)[0];return Ta(t)};var Ll=/linear\.app\/[^/\s]+\/issue\/([A-Za-z][A-Za-z0-9]{0,6}-\d+)/i,Ia=(e)=>{if(!e)return[];let t=[],n=(r)=>{let s=r?.toUpperCase();if(s&&!t.includes(s))t.push(s)},o=[...e.links??[]].sort((r,s)=>(s.linkedAt??0)-(r.linkedAt??0));for(let r of o)n(r.url.match(Ll)?.[1]);for(let r of e.items??[]){let s=r.data?.identifier;if(typeof s==="string")n(s)}return t};var Dl="plan";var $l=(e)=>({sessionId:e.id,directory:e.directory,title:e.title,agent:e.agent??null,inWorktree:e.worktree!==null,updatedAt:e.updatedAt}),Oa=(e,t,n=new Set)=>{let o=t.toUpperCase(),r=(s)=>(s.agent===Dl?0:2)+(s.inWorktree?0:1);return e.filter((s)=>s.archivedAt===null&&s.parentId===null&&(n.has(s.id)||Ia(s).includes(o))).map($l).sort((s,a)=>r(s)-r(a)||a.updatedAt-s.updatedAt)[0]??null};var Gl=/\n*(?:^|\n)---\n+(?:## Plan|\*\*Plan from OpenChamber session:[^\n]*)\n[\s\S]*$/,Bl=1e5,wa=(e)=>e.replace(/^\s*#[ \t]+[^\n]*\n+/,""),Ca=(e,t,n)=>{let o=wa(t.trim()).trim(),r=n?`${o}

**Full plan:** [Read the full plan document](${n})`:o,s=(e??"").replace(Gl,"").trimEnd(),a=`---
## Plan

${r}`,c=s?`${s}

${a}`:a;return c.length>Bl?null:c};var Xn=6500,va=(e)=>e.length>Xn,Hl=(e)=>{if(e.length<=Xn)return e;let t=e.slice(0,Xn-1),n=t.lastIndexOf(`

`),o=t.lastIndexOf(" "),r=n>Xn/2?n:o;return`${t.slice(0,r>0?r:t.length).trimEnd()}…`},Ma=(e)=>Hl(wa(e.trim()).trim()),Pa=(e,t=6,n=420)=>{let o=e.trim().split(`
`).filter((r)=>r.trim()).slice(0,t).join(`
`);return o.length>n?`${o.slice(0,n).trimEnd()}...`:o};var Ua="The last reply in that session is not a plan. Ask the session to repeat the final plan in full, then try again.";var Ny=new RegExp("```linear-plan[^\\n]*\\n([\\s\\S]*?)```","g");var jl=(e,t)=>typeof e==="string"?e.replace(/\s+/g," ").trim().slice(0,t):"";var Rr=(e,t)=>{if(e===null||t.length===0)return null;let n=t[0];for(let o of t)if(Math.abs(o-e)<Math.abs(n-e)||Math.abs(o-e)===Math.abs(n-e)&&o>n)n=o;return n},Na=(e,t)=>{if(e.length===0)return'This team does not use estimates: leave "estimate" out.';return`Estimates on this team, written as the number: ${e.map((o)=>{let r=t(o);return r&&r!==String(o)?`${r} = ${o}`:String(o)}).join(", ")}.`},La=(e,t,n)=>[e.description,e.repository?`Target repository: \`${e.repository}\``:"",e.acceptance?`## Acceptance criteria

${e.acceptance}`:"",`Split out of ${t} by the plan in "${jl(n,120)}". Created by Linear+.`].filter(Boolean).join(`

---

`);var Ar=(e)=>{if(typeof e!=="object"||e===null)return!1;let t=e;return["sessionId","identifier","directory","sessionTitle","state"].every((n)=>typeof t[n]==="string")&&typeof t.extras==="object"&&t.extras!==null&&Array.isArray(t.extras.issues)};var Dy=new RegExp("```linear-workflow[^\\n]*\\n([\\s\\S]*?)```","g");var Da=(e)=>{if(typeof e!=="object"||e===null)return!1;let t=e;return(t.recommendation==="workflow"||t.recommendation==="single"||t.recommendation==="lead")&&typeof t.reason==="string"&&Array.isArray(t.units)&&t.units.every((n)=>typeof n==="string")};var $a=(e)=>e.recommendation==="workflow"?"Workflow recommended":e.recommendation==="lead"?"Lead sessions recommended":"Single build recommended";var Fl=["No priority","Urgent","High","Medium","Low"],Kt=(e)=>{let t=[`${e.identifier}: ${e.title}`,`Status: ${e.state.name}. Priority: ${Fl[e.priority]}. Team: ${e.team.name}.`,e.project?`Project: ${e.project.name}.`:"",e.assignee?`Assignee: ${e.assignee.name}.`:"",`Link: ${e.url}`,`Branch: ${e.branchName}`,"",e.description?.trim()??""],n=e.comments.nodes.slice(-5).map((r)=>`${r.user?.name??"Someone"} (${je(r.createdAt)}): ${r.body}`),o=[...t,...n.length?["","Latest comments:",...n]:[]].filter((r,s,a)=>r||a[s-1]).join(`
`);return o.length>15000?`${o.slice(0,15000)}
[cut]`:o};var Ga=(e)=>{let t=e.match(/^https?:\/\/([^/]+)\/(.+?)\/-\/merge_requests\/\d+/i);if(t)return{host:t[1].toLowerCase(),path:t[2]};let n=e.match(/^https?:\/\/([^/]+)\/([^/]+\/[^/]+)\/pull\/\d+/i);if(n)return{host:n[1].toLowerCase(),path:n[2]};return null};var Vl=/(?:^|[^A-Za-z0-9])([A-Za-z][A-Za-z0-9]{0,6}-\d{1,9})(?![A-Za-z0-9])/g,Xl=/^## Related repositories$/m,Ot=(e)=>{let t=Ga(e);if(t)return t;try{let n=new URL(e),o=n.hostname.toLowerCase(),r=n.pathname.replace(/^\/+|\/+$/g,"").replace(/\.git$/,"");if(o==="gitlab.com"){let s=r.indexOf("/-/");if(s>=0)r=r.slice(0,s);return r.split("/").length>=2?{host:o,path:r}:null}if(o==="github.com"){let s=r.split("/");return s.length>=2?{host:o,path:s.slice(0,2).join("/")}:null}}catch{return null}return null},Wn=(e)=>`${e.host}/${e.path}`,Wl=(e)=>{let t=new Map;for(let n of e.attachments?.nodes??[]){let o=Ot(n.url);if(o)t.set(Wn(o),o)}return[...t.values()]},Kl=(e,t)=>{let n=[];for(let o of e.matchAll(Vl)){let r=o[1].toUpperCase();if(r!==t.toUpperCase()&&!n.includes(r))n.push(r);if(n.length>=25)break}return n},Ir=async(e,t)=>{if(Xl.test(e))return e;let n=Kl(e,t.identifier);if(!n.length)return e;let o=await G(Rt,{filter:It(n)}),r=new Map;for(let m of[...t.links?.nodes??[],...t.attachments?.nodes??[]]){let d=Ot(m.url);if(d)r.set(Wn(d),d)}let s=n.flatMap((m)=>{let d=o.issues.nodes.find((_)=>_.identifier.toUpperCase()===m);if(!d)return[];let h=Wl(d).filter((_)=>!r.has(Wn(_)));return h.length?[{issue:d,repositories:h}]:[]});if(!s.length)return e;let a=["## Related repositories","",...s.map(({issue:m,repositories:d})=>`- [${m.identifier}](${m.url}): ${d.map((h)=>`\`${Wn(h)}\``).join(", ")}`)].join(`
`),c=e.trim(),p=c.indexOf(`
`);if(/^#[ \t]+/.test(c)&&p>0)return`${c.slice(0,p)}

${a}

${c.slice(p).trimStart()}`;return`${a}

${c}`};var Ba=(e)=>`issue-planning:${e.id}:${e.updatedAt}`,Cr=(e)=>`${e.host}/${e.path}`,zl=(e)=>{let t=e.trim().replace(/[),.;:!?\]}]+$/g,"");if(!t)return null;return Ot(/^https?:\/\//i.test(t)?t:`https://${t}`)},Or=(e)=>{let t=new Map,n=e.match(/https?:\/\/[^\s<>"'`]+|(?:gitlab|github)\.com\/[^\s<>"'`]+/gi)??[];for(let o of n){let r=zl(o);if(r)t.set(Cr(r),r)}return[...t.values()]},wt=(e,t,n,o)=>{let r=Cr(t),s=e.get(r);if(!s){e.set(r,{...t,name:r,confirmed:n,sources:[o]});return}if(s.confirmed||=n,!s.sources.some((a)=>a.label===o.label&&a.url===o.url))s.sources.push(o)},ql=(e)=>{let t=new Set;if(e.parent)t.add(e.parent.identifier.toUpperCase());for(let n of e.children.nodes)t.add(n.identifier.toUpperCase());for(let n of e.relations.nodes)t.add(n.relatedIssue.identifier.toUpperCase());for(let n of e.inverseRelations.nodes)t.add(n.issue.identifier.toUpperCase());return t.delete(e.identifier.toUpperCase()),[...t].slice(0,25)},wr=(e,t)=>{let n=t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");return new RegExp(`(?:^|[^A-Za-z0-9])${n}(?![A-Za-z0-9])`,"i").test(e)},Yl=(e)=>/(?:^|[^A-Za-z0-9])([A-Za-z][A-Za-z0-9]{0,6}-\d{1,9})(?![A-Za-z0-9])/.exec(e.title)?.[1]?.toUpperCase()??null,Jl=(e,t,n)=>{let o=Yl(t);if(o){if(e.relations.nodes.some((s)=>s.type==="blocks"&&s.relatedIssue.identifier.toUpperCase()===o))return"Downstream dependent";if(e.inverseRelations.nodes.some((s)=>s.type==="blocks"&&s.issue.identifier.toUpperCase()===o))return"Prerequisite";if(e.relations.nodes.some((s)=>s.relatedIssue.identifier.toUpperCase()===o)||e.inverseRelations.nodes.some((s)=>s.issue.identifier.toUpperCase()===o))return"Related issue plan"}let r=n.split(`
`).find((s)=>wr(s,e.identifier)&&/blocker|depends on|blocked by/i.test(s));if(r&&/blocker|depends on/i.test(r))return"Downstream dependent";return"Mentions this issue"},Ql=async(e)=>{let t=new Set((e.documents?.nodes??[]).map((s)=>s.id)),o=((await G(ki,{term:e.identifier}).catch(()=>null))?.searchDocuments.nodes??[]).filter((s)=>!t.has(s.id)&&/\bplan\b/i.test(s.title)).slice(0,3);return(await Promise.all(o.map(async(s)=>{let a=await G(xi,{id:s.id}).then((p)=>p.document).catch(()=>null),c=a?.content?.trim()??"";if(!a||!wr(s.title,e.identifier)&&!wr(c,e.identifier))return null;return{document:a,content:c,relationship:Jl(e,s,c)}}))).filter((s)=>s!==null)},Ha=async(e)=>{let t=new Map;for(let s of[...e.links.nodes,...e.attachments.nodes]){let a=Ot(s.url);if(a)wt(t,a,!0,{label:"Linked to this issue",url:s.url})}for(let s of Or(e.description??""))wt(t,s,!1,{label:`${e.identifier} description`,url:e.url});for(let s of e.comments.nodes)for(let a of Or(s.body))wt(t,a,!1,{label:`${e.identifier} comment`,url:s.url});let n=ql(e),o=n.length?await G(Rt,{filter:It(n)}).then((s)=>s.issues.nodes).catch(()=>[]):[];for(let s of o)for(let a of s.attachments.nodes){let c=Ot(a.url);if(c)wt(t,c,!1,{label:`${s.identifier} link`,url:a.url})}let r=await Ql(e).catch(()=>[]);for(let s of r)for(let a of Or(s.content))wt(t,a,!1,{label:s.document.title,url:s.document.url});return{repositories:[...t.values()],relatedPlans:r}},ja=(e,t)=>{let n=new Set(t.confirmed),o=new Set(t.removed),r=new Map;for(let s of e.repositories){if(o.has(s.name))continue;r.set(s.name,{...s,confirmed:s.confirmed||n.has(s.name)})}for(let s of t.added){let a=Cr(s);if(o.has(a))continue;wt(r,s,!0,{label:"Added by you",url:null}),r.get(a).confirmed=!0}return[...r.values()].sort((s,a)=>Number(a.confirmed)-Number(s.confirmed)).slice(0,12)},Fa=(e,t,n)=>{let o=[Kt(e)];if(n.length){o.push("","Repository scope:");for(let s of n){let a=s.sources.slice(0,3).map((c)=>c.label).join(", ");o.push(`- ${s.name} (${s.confirmed?"confirmed":"possible"}${a?`; sources: ${a}`:""})`)}}for(let s of t.relatedPlans)o.push("",`Related plan: ${s.document.title}`,`Relationship: ${s.relationship}. Link: ${s.document.url}`,s.content.slice(0,6000));let r=o.join(`
`);return r.length>19000?`${r.slice(0,19000)}
[cut]`:r};var zt=async(e)=>{try{let t=await A.storage.get(e);return t===void 0||t===null?null:t}catch{return null}},Zl=async(e,t)=>{try{return await A.storage.set(e,t),!0}catch{return!1}};var ed={confirmed:[],removed:[],added:[]},Va=async(e)=>{let t=await zt(`scope:${e.toUpperCase()}`);if(!t)return ed;let n=(r)=>Array.isArray(r)?r.filter((s)=>typeof s==="string").slice(0,25):[],o=Array.isArray(t.added)?t.added.filter((r)=>typeof r==="object"&&r!==null&&typeof r.host==="string"&&typeof r.path==="string").slice(0,12):[];return{confirmed:n(t.confirmed),removed:n(t.removed),added:o}};var qt=async()=>await zt("pref:start-moves")!==!1;var Xa=async()=>await zt("pref:assign-me")===!0;var Kn=async()=>await zt("pref:lead-mode")===!0;var Yt=async(e)=>{let t=await zt(`pref:start-state:${e}`);return typeof t==="string"?t:null},Jt=(e,t)=>Zl(`pref:start-state:${e}`,t);var Wa=async(e,t)=>{let n=await A.startSession({providerId:"linear-dashboard",id:e.identifier,title:`${e.identifier} ${e.title}`,url:e.url,kind:"issue",text:Kt(e),data:{issueId:e.id,identifier:e.identifier},worktree:t.existing?{kind:"existing",directory:t.existing}:t.worktree?{kind:"new",name:t.branch??e.branchName}:!1,navigation:"preserve"});if(n.sessionId===null)return{started:!1,directory:n.directory};let o=t.state??Hn(e,e.team.states.nodes),{moved:r,moveError:s}=await Ka(e,o,t.move);return{started:!0,sessionId:n.sessionId,target:o,moved:r,moveError:s}},Ka=async(e,t,n)=>{let o=!1,r=null;if(n&&t)try{await Qe(e,{input:{stateId:t.id},patch:{state:t}}),o=!0}catch(s){r=Ue(s)}return{moved:o,moveError:r}},za=async(e,t)=>{let n=t.lead??await Kn().catch(()=>!1),o=await Promise.all([Le(Ba(e),()=>Ha(e)),Va(e.identifier)]).then(([d,h])=>{let _=ja(d,h);return{context:Fa(e,d,_),repositories:_.map((u)=>({name:u.name,confirmed:u.confirmed}))}}).catch(()=>({context:Kt(e),repositories:[]})),r=t.existing??null,s=n?t.existingSession??null:null;if(!r){let d=await A.startSession({providerId:"linear-dashboard",id:e.identifier,title:`${e.identifier} ${e.title}`,url:e.url,kind:"issue",data:{issueId:e.id,identifier:e.identifier},worktree:t.worktree?{kind:"new",name:t.branch??e.branchName}:!1,navigation:"preserve"});if(d.sessionId===null)return{started:!1,directory:d.directory};if(r=d.worktree?.directory??d.directory??t.directoryHint??null,!r)return{started:!1,directory:"",error:"The host did not say which folder the session is in."};if(n)s=d.sessionId}let a;try{let d=Na(jn(e.team),(h)=>nt(h,e.team.issueEstimationType));a=(await Ja({identifier:e.identifier,directory:r,issueTitle:e.title,context:o.context,scale:d,repositories:o.repositories,...t.model?{model:t.model}:{},...n?{lead:s??!0,leadTitle:`${e.identifier} ${e.title}`}:{}})).sessionId}catch(d){return{started:!1,directory:r,error:d instanceof Error?d.message:String(d),...s?{session:s}:{}}}let c=t.state??Tr(e,e.team.states.nodes),{moved:p,moveError:m}=await Ka(e,c,t.move);return{started:!0,sessionId:a,target:c,moved:p,moveError:m}},vr=(e)=>e.replace(/\/+$/,""),qa=async(e)=>{if(!e)return null;try{let t=vr(e),n=(await A.listProjects())?.projects??[],o=n.find((r)=>vr(r.directory)===t);if(o)return o;for(let r of n)if(((await A.listWorktrees(r.id))?.worktrees??[]).some((a)=>vr(a.directory)===t))return r}catch{}return null},Ya=async(e,t)=>{try{let n=await qa(e);if(!n)return null;return ia((await A.listWorktrees(n.id))?.worktrees??[],t)}catch{return null}},zn=async(e)=>{try{await A.openSession(e)}catch{}};var Qa=async(e,t)=>{let n=await td(t);try{let r=(await A.listProjects())?.projects??[],a=(await Promise.all(r.map((p)=>A.listSessions(p.id).catch(()=>null)))).flatMap((p)=>p?.sessions??[]),c=Oa(a,t,new Set(n.map((p)=>p.sessionId)));if(c)return c}catch{}let o=n[0];return o?{sessionId:o.sessionId,directory:o.sessionDirectory,title:o.title,agent:"plan",inWorktree:!0,updatedAt:o.createdAt}:null},td=async(e)=>{let t=await Fe(A,"GET","/plans",{query:{identifier:e},name:"Linear+"}),n=t.ok===!1?[]:t.sessions;if(!Array.isArray(n))return[];return n.map((o)=>o).filter((o)=>typeof o.sessionId==="string"&&typeof o.createdAt==="number").map((o)=>({sessionId:o.sessionId,sessionDirectory:typeof o.sessionDirectory==="string"?o.sessionDirectory:typeof o.directory==="string"?o.directory:"",title:typeof o.title==="string"?o.title:`${e} plan`,createdAt:o.createdAt})).filter((o)=>o.sessionDirectory.startsWith("/"))};var Za=async(e)=>{let t=await Fe(A,"POST","/handoff",{body:{sessionId:e.source.sessionId,sessionDirectory:e.source.directory,sessionTitle:e.source.title,identifier:e.identifier,issueTitle:e.issueTitle,...e.force?{force:!0}:{},...e.model?{model:e.model}:{},...e.planText?{planText:e.planText}:{}},name:"Linear+"});if(t.ok===!1||typeof t.sessionId!=="string")throw Error(t.error??"The Linear+ service did not start the build.");return{sessionId:t.sessionId,directory:typeof t.directory==="string"?t.directory:e.source.directory}},Qt=async(e)=>{let t=await Fe(A,"POST","/handoff",{body:{mode:"preview",sessionId:e.source.sessionId,sessionDirectory:e.source.directory,identifier:e.identifier,...e.planText?{planText:e.planText}:{}},name:"Linear+"});if(t.ok===!1||typeof t.plan!=="string")throw Error(t.error??"The Linear+ service could not read the plan.");return{plan:t.plan,postPlan:t.postPlan===!0,earlier:t.earlier===!0,isPlan:t.isPlan!==!1,lead:t.lead===!0,workflow:Da(t.workflow)?t.workflow:null}},Ja=async(e)=>{let{model:t,...n}=e,o=await Fe(A,"POST","/plan",{body:t?{...n,model:t}:n,name:"Linear+"});if(o.ok===!1||typeof o.sessionId!=="string")throw Error(o.error??"The Linear+ service did not start the plan.");return{sessionId:o.sessionId,directory:typeof o.directory==="string"?o.directory:e.directory}};var ec=async(e)=>{let t=await Fe(A,"GET","/extras",{query:{sessionId:e},name:"Linear+"});return t.ok!==!1&&Ar(t.extras)?t.extras:null},qn=async(e)=>{let t=await Fe(A,"POST","/handoffs",{body:e,name:"Linear+"});if(t.ok===!1)return null;if(e.action==="claim-extras"&&t.claimed!==!0)return null;return Ar(t.state)?t.state:null};var Ae=(e,t="inline-flex")=>(n)=>{let o=ti(e,n);return i("span",{ref:o,style:{display:t}},void 0,!1,void 0,this)},Ie=Ae(qe),Yn=Ae(Mn),xT=Ae(nr,"block"),RT=Ae(or,"block"),AT=Ae(sr),IT=Ae(pr),OT=Ae(ir),Ct=Ae(lr),Ne=Ae(dr,"block"),tc=Ae(cr,"block"),wT=Ae(ur,"block"),CT=Ae(ar,"block"),vT=Ae(rr),vt=Ae(Pn),MT=Ae(Pn,"block"),PT=Ae(Mn,"block");var nc=(e)=>typeof e==="object"&&e!==null&&typeof e.agent==="string"&&(e.model===void 0||typeof e.model==="string"),oc=(e)=>typeof e==="object"&&e!==null&&typeof e.id==="string"&&typeof e.label==="string",rc=(e)=>{if(!e||e.ok===!1||!Array.isArray(e.agents)||!Array.isArray(e.models))return null;return{agents:e.agents.filter(oc),models:e.models.filter(oc),defaultModel:typeof e.defaultModel==="string"?e.defaultModel:null,...nc(e.current?.plan)&&nc(e.current?.build)?{current:e.current}:{}}},Jn="__default";var sc=(e,t)=>{let n=e.current?.[t].model;if(n)return e.models.find((r)=>r.id===n)?.label??n;let o=e.defaultModel?e.models.find((r)=>r.id===e.defaultModel)?.label??e.defaultModel:null;return o?`${o} (default)`:"the default model"};var ic=async(e)=>rc(await Fe(A,"GET","/choices",{query:{directory:e},name:"Linear+"}));var Qn=({role:e,directory:t,value:n,onChange:o,disabled:r})=>{let s=De(`start-choices:${t??""}`,()=>ic(t));if(!s.data)return null;let a=[{id:Jn,label:`From Settings: ${sc(s.data,e)}`},...s.data.models];return i("div",{class:"lin-model-pick",children:i(Yn,{label:e==="plan"?"Plan model":"Build model",value:n||Jn,options:a,searchable:!0,searchPlaceholder:"Search models",disabled:r,onChange:(c)=>o(c===Jn?"":c)},void 0,!1,void 0,this)},void 0,!1,void 0,this)};var Zn=(e,t,n,o)=>{let r=Bt(()=>t?sa(e,t,t.team.states.nodes,n):null,[e,t,n]),[s,a]=O(null),[c,p]=O(null),m=r?.options??[],d=m.find((u)=>u.id===s)??r?.target??null,h=c??Boolean(r?.moves&&o),_=Boolean(t&&d&&h&&d.id!==t.state.id);return{options:m,selected:d,move:_,select:(u)=>{if(a(u),t&&u!==t.state.id)p(!0)},toggle:p}},eo=({choice:e,disabled:t})=>i("div",{class:"lin-move-row",children:[i(vt,{label:"Move the issue to",checked:e.move,disabled:t||e.options.length===0,onChange:e.toggle},void 0,!1,void 0,this),e.options.length>0&&i(Yn,{value:e.selected?.id??null,options:e.options.map((n)=>({id:n.id,label:n.name})),disabled:t,onChange:e.select},void 0,!1,void 0,this)]},void 0,!0,void 0,this);var Mr=new Set,ac=async(e,t)=>{if(Mr.has(e.sessionId))return null;Mr.add(e.sessionId);try{let n=await qn({sessionId:e.sessionId,action:"claim-extras"});if(!n)return null;let o=n.estimateDone===!0,r=n.estimateSet??null,s=[...n.created??[]],a=(c)=>String(c);try{let c=(await G(ot,{id:n.identifier})).issue,p=c.team.states.nodes.find((_)=>_.type==="backlog")??c.team.states.nodes.find((_)=>_.type==="unstarted"),m=jn(c.team);if(a=(_)=>nt(_,c.team.issueEstimationType)??String(_),!o){let _=c.estimate===null?Rr(n.extras.estimate,m):null;if(_!==null)await Qe(c,{input:{estimate:_},patch:{estimate:_}}),r=_;o=!0}let d=t&&await Xa().catch(()=>!1)?t:null;for(let _ of n.extras.issues.slice(s.length)){let u=Rr(_.estimate,m),y=await _a({teamId:c.team.id,title:_.title,description:La(_,c.identifier,n.sessionTitle),...p?{stateId:p.id}:{},...c.project?{projectId:c.project.id}:{},..._.relationship==="child"?{parentId:c.id}:{},...u!==null?{estimate:u}:{},...d?{assigneeId:d}:{}});if(s.push(y.identifier),_.relationship==="blocks")await G(Ft,{input:{issueId:y.id,relatedIssueId:c.id,type:"blocks"}});else if(_.relationship==="blockedBy")await G(Ft,{input:{issueId:c.id,relatedIssueId:y.id,type:"blocks"}});else if(_.relationship!=="child")await G(Ft,{input:{issueId:y.id,relatedIssueId:c.id,type:"related"}})}return{state:await qn({sessionId:n.sessionId,action:"extras-done",estimateDone:o,estimateSet:r,created:s})??{...n,state:"done",estimateDone:o,estimateSet:r,created:s},label:a}}catch(c){let p=Ue(c);return{state:await qn({sessionId:n.sessionId,action:"extras-failed",estimateDone:o,estimateSet:r,created:s,error:p})??{...n,state:"failed",estimateDone:o,estimateSet:r,created:s,error:p},label:a}}}finally{Mr.delete(e.sessionId)}};var Zt=async(e,t,n=!1,o)=>{let{plan:r,isPlan:s}=await Qt({source:t,identifier:e.identifier,...o?{planText:o}:{}});if(!s&&!n)throw Error(Ua);let a=(await G(ot,{id:e.identifier})).issue,c=await Ir(r,a).catch(()=>r),p=`${e.identifier} plan: ${a.title}`.slice(0,200),m=a.documents?.nodes.find((u)=>a.description?.includes(u.url))??a.documents?.nodes.find((u)=>u.title===p),d=va(c)?await(m?ha(a,m.id,{title:p,content:c}):Ea(a,{title:p,content:c})):null,h=d?Ma(c):c,_=Ca(a.description,h,d?.url);if(_===null)throw Error(`The description of ${e.identifier} would be too long with the plan in it.`);return await Qe(a,{input:{description:_},patch:{description:_}}),{document:d}};var cc=async(e,t,n)=>{let o=!1,r=!1,s=n.planText;try{let h=s??(await Qt({source:t,identifier:e.identifier})).plan,_=await Ir(h,e);if(_!==h)s=_}catch{}if(n.post){let h=await Zt(e,t,n.force,s);o=!0,r=Boolean(h.document)}let a=await ec(t.sessionId).catch(()=>null);if(a&&a.extras.issues.length===0&&(a.state==="pending"||a.state==="claimed"))await ac(a,Di()).catch(()=>null);let c=await Za({source:t,identifier:e.identifier,issueTitle:e.title,force:n.force,...n.model?{model:n.model}:{},...s?{planText:s}:{}}),p=n.state??yr(e,e.team.states.nodes,n.lastState),m=!1,d=null;if(n.move&&p)try{await Qe(e,{input:{stateId:p.id},patch:{state:p}}),m=!0}catch(h){d=Ue(h)}return{sessionId:c.sessionId,target:p,moved:m,moveError:d,posted:o,postedDocument:r}};var lc=({identifier:e,source:t,label:n="Write Plan",doneLabel:o="Plan Written",size:r="sm",variant:s="outline",disabled:a,onBusy:c})=>{let[p,m]=O(!1),[d,h]=O(!1),_=async()=>{m(!0),c?.(!0);try{let u=await Zt({identifier:e},t);h(!0),fe("issue"),await re(A,"success",u.document?`Added a concise plan to ${e}, with the full plan in a linked document`:`Added the plan to ${e}`)}catch(u){await re(A,"error",`Could not add the plan to ${e}: ${Ue(u)}`)}finally{m(!1),c?.(!1)}};return i("span",{class:"lin-inline",title:`Adds the plan from ${t.title} to the end of ${e}'s description and starts nothing. A plan added before is replaced.`,children:i(Ie,{label:d?o:n,variant:s,size:r,loading:p,disabled:a||p,onClick:()=>{_()}},void 0,!1,void 0,this)},void 0,!1,void 0,this)};var to=(e)=>e instanceof Error?e.message:String(e),nd=(e)=>e.replace(/\/+$/,"").split("/").pop()||e,dc=({identifier:e,source:t,detail:n,onClose:o,onDone:r,fill:s,planText:a})=>{let[c,p]=O(n??null),[m,d]=O(null),[h,_]=O(!0),[u,y]=O(null),[I,w]=O(!1),[k,b]=O(null),[L,N]=O(null),[v,le]=O(null),[X,K]=O(null),[se,Y]=O(!1),[F,S]=O(!1),[T,me]=O(!1),E=Zn("build",c,u,h),[z,Te]=O("");if(Se(()=>{let V=!0;return le(null),K(null),Qt({source:t,identifier:e,...a?{planText:a}:{}}).then((x)=>{if(V)le(x),Y(x.postPlan)},(x)=>{if(V)K(to(x))}),()=>{V=!1}},[e,t.sessionId,a]),Se(()=>{let V=!0;return Promise.all([n?Promise.resolve(n):G(ot,{id:e}).then((x)=>x.issue),qt().catch(()=>!0)]).then(([x,de])=>{if(!V)return;p(x),_(de),Yt(x.team.id).then((ie)=>{if(V)y(ie)},()=>{return})},(x)=>{if(V)d(to(x))}),()=>{V=!1}},[e,n]),L)return i("div",{class:"lin-build","data-state":"started",children:i("div",{class:"sui-small",children:L},void 0,!1,void 0,this)},void 0,!1,void 0,this);if(m)return i(Ne,{tone:"error",title:"Could not read the issue",body:m,action:{label:"Close",onClick:o}},void 0,!1,void 0,this);if(!c)return i(Ct,{label:"Reading the issue"},void 0,!1,void 0,this);let xe=async()=>{w(!0),b(null);try{let V=await Zt(c,t,T,a);fe("issue"),await re(A,"success",V.document?`Added a concise plan to ${c.identifier}, with the full plan in a linked document.`:`Added the plan to ${c.identifier}.`),S(!0)}catch(V){b(to(V))}finally{w(!1)}},Z=async()=>{w(!0),b(null);try{let V=await cc(c,t,{move:E.move,post:se&&Boolean(v),force:T,state:E.selected,lastState:u,...z?{model:z}:{},...a?{planText:a}:{}});if(V.moved&&V.target)Jt(c.team.id,V.target.name).catch(()=>{return});if(V.moveError)await re(A,"error",`Build started, but ${c.identifier} was not moved: ${V.moveError}`);let x=`${V.postedDocument?"Added a concise plan and full plan document to the issue and started":V.posted?"Added the plan to the issue and started":"Started"} a build for ${c.identifier}${V.moved?` and moved it to ${V.target.name}`:""}.`;if(await re(A,"success",x),N(x),V.moved)fe("block:");await zn(V.sessionId),r?.()}catch(V){b(to(V))}finally{w(!1)}};return i("div",{class:s?"lin-build lin-build--fill":"lin-build","data-state":"options",children:[i("div",{class:"sui-small",children:["Builds from the last reply in ",i("strong",{children:t.title},void 0,!1,void 0,this),t.agent?` (${t.agent} agent)`:"",", in ",nd(t.directory),", ",v?.lead?"as a session that lead starts under it":"as a new session",". It uses the build agent from Settings, on the model below."]},void 0,!0,void 0,this),X&&i(Ne,{tone:"warning",title:"The plan cannot be read yet",body:X},void 0,!1,void 0,this),v&&!v.isPlan&&i(Ne,{tone:"warning",title:"The last reply is not a plan",body:'Ask the planning session: "Repeat the final plan in full, unchanged, as your last message. No question cards." Then reopen this. Writing or building from a chat answer would put the wrong text in the issue and the build.',action:T?void 0:{label:"Use It Anyway",onClick:()=>me(!0)}},void 0,!1,void 0,this),v?.workflow&&i(Ne,{tone:v.workflow.recommendation==="lead"?"warning":"info",title:$a(v.workflow),body:`${v.workflow.reason}${v.workflow.units.length?` Units: ${v.workflow.units.slice(0,5).join("; ")}${v.workflow.units.length>5?`; +${v.workflow.units.length-5} more`:""}`:""}`},void 0,!1,void 0,this),v?.earlier&&i("div",{class:"sui-muted sui-small",children:"The last reply in that session is not the plan, so this is the latest reply that was."},void 0,!1,void 0,this),v&&i("pre",{class:"lin-build-plan",children:s?v.plan.trim():Pa(v.plan)},void 0,!1,void 0,this),k&&i(Ne,{tone:"error",title:"Could not start the build",body:k},void 0,!1,void 0,this),i(vt,{label:"Add the plan to the issue description first",description:se?`A plan section at the end of ${c.identifier}'s description, replaced if one is already there. A long plan becomes a concise summary with a linked full-plan document. Then the build starts.`:void 0,checked:se&&Boolean(v),disabled:!v||I,onChange:Y},void 0,!1,void 0,this),i(eo,{choice:E,disabled:I},void 0,!1,void 0,this),i(Qn,{role:"build",directory:t.directory,value:z,onChange:Te,disabled:I},void 0,!1,void 0,this),i("div",{class:"sui-row",children:[i(Ie,{label:I?"Starting...":se&&v?"Write Plan and Build":"Start Build",size:"sm",disabled:I||!v||!v.isPlan&&!T,onClick:()=>{Z()}},void 0,!1,void 0,this),i(Ie,{label:F?"Plan Written":"Write Plan",variant:"outline",size:"sm",disabled:I||!v||!v.isPlan&&!T,onClick:()=>{xe()}},void 0,!1,void 0,this),i(Ie,{label:"Cancel",variant:"ghost",size:"sm",disabled:I,onClick:o},void 0,!1,void 0,this)]},void 0,!0,void 0,this)]},void 0,!0,void 0,this)},uc=(e,t)=>{let[n,o]=O(void 0);return Se(()=>{let r=!0;if(o(void 0),!e){o(null);return}return Qa(e,t).then((s)=>{if(r)o(s)},()=>{if(r)o(null)}),()=>{r=!1}},[e,t]),n},od="Plan first: click Plan to start a planning session for this issue. Write Plan and Build work once it has a plan.",pc=({identifier:e,source:t,size:n,onBuild:o,building:r})=>{if(t)return i(be,{children:[i(lc,{identifier:e,source:t,size:n},void 0,!1,void 0,this),i(Ie,{label:"Build",variant:"outline",size:n,disabled:r,onClick:o},void 0,!1,void 0,this)]},void 0,!0,void 0,this);let s=t===null?od:void 0;return i("span",{class:"lin-inline lin-plan-first",title:s,"aria-label":s,children:[i(Ie,{label:"Write Plan",variant:"outline",size:n,disabled:!0,onClick:()=>{return}},void 0,!1,void 0,this),i(Ie,{label:"Build",variant:"outline",size:n,disabled:!0,onClick:()=>{return}},void 0,!1,void 0,this)]},void 0,!0,void 0,this)};var rd=async(e)=>{let t=await G(Rt,{filter:It(e)}),n=new Map;for(let r of t.issues.nodes)n.set(r.identifier.toUpperCase(),r);let o=[...new Set(t.issues.nodes.filter((r)=>r.state.type==="started").map((r)=>r.team.id))];if(o.length>0)try{Ni(Ra((await G(Ti,{teamIds:o})).workflowStates.nodes))}catch{}return n},fc=(e)=>De(e.length>0?`block:${e.join(",")}`:null,()=>rd(e));var Mt=({ids:e,children:t})=>{let n=fc(e);if(n.data)return i(be,{children:t(n.data)},void 0,!1,void 0,this);if(n.error){let o=n.error instanceof ye?n.error:new ye("network",String(n.error));if(o.kind==="disconnected")return i(tc,{title:"Connect Linear",body:"Sign in to Linear in OpenChamber to see these issues.",action:{label:"Connect Linear",onClick:()=>{A.oauthStart()}}},void 0,!1,void 0,this);return i(Ne,{tone:"error",title:"Could not load from Linear",body:o.message,action:{label:"Retry",onClick:()=>n.refresh()}},void 0,!1,void 0,this)}return i("div",{class:"lin-block-wait",children:i(Ct,{label:"Loading from Linear"},void 0,!1,void 0,this)},void 0,!1,void 0,this)},en=({skipped:e,cut:t})=>{if(e.length===0&&t===0)return null;let n=[e.length>0?`Not an issue key: ${e.join(", ")}.`:"",t>0?`${t} more not shown.`:""].filter(Boolean);return i("div",{class:"sui-small sui-muted",children:n.join(" ")},void 0,!1,void 0,this)},Pt=({id:e})=>i("div",{class:"lin-block-missing sui-small sui-muted",children:[i("span",{class:"sui-mono",children:e},void 0,!1,void 0,this),i("span",{children:"Not found in Linear, or you cannot see it."},void 0,!1,void 0,this)]},void 0,!0,void 0,this);var Pr=(e)=>e instanceof Error?e.message:String(e),mc=({issue:e,plan:t,onClose:n})=>{let o=t?"plan":"session",[r,s]=O(null),[a,c]=O(null),[p,m]=O(!0),[d,h]=O(!0),[_,u]=O(!1),[y,I]=O(null),[w,k]=O(null),[b,L]=O(null),[N,v]=O(null),[le,X]=O(null),[K,se]=O(0),[Y,F]=O(null),[S,T]=O(null),me=kt()?.directory??null,E=Zn(t?"plan":"session",r,Y,d),[z,Te]=O("");if(Se(()=>{let x=!0;return s(null),c(null),Promise.all([G(ot,{id:e.identifier}),qt().catch(()=>!0),Yt(e.team.id).catch(()=>null),Kn().catch(()=>!1)]).then(([de,ie,W,ee])=>{if(!x)return;s(de.issue),h(ie),F(W),L(ee),Ya(me,de.issue.branchName).then((Xe)=>{if(x)v(Xe)})},(de)=>{if(x)c(Pr(de))}),()=>{x=!1}},[e.identifier]),S)return i("div",{class:"lin-block-start","data-state":"started",children:i("div",{class:"sui-small",children:S},void 0,!1,void 0,this)},void 0,!1,void 0,this);if(a)return i("div",{class:"lin-block-start",children:i(Ne,{tone:"error",title:"Could not read the issue",body:a,action:{label:"Close",onClick:n}},void 0,!1,void 0,this)},void 0,!1,void 0,this);if(!r)return i("div",{class:"lin-block-start",children:i(Ct,{label:"Reading the issue"},void 0,!1,void 0,this)},void 0,!1,void 0,this);let xe=y??N,Z=kr(r.branchName,K),V=async()=>{u(!0),X(null);try{let x=await(t?za:Wa)(r,{worktree:p,move:E.move,existing:xe,branch:Z,state:E.selected,directoryHint:me,...t&&z?{model:z}:{},...t&&b!==null?{lead:b,existingSession:w}:{}});if(!x.started){I(x.directory),k(x.session??null),X(x.error??null);return}if(x.moveError)await re(A,"error",`The ${o} started, but ${r.identifier} was not moved: ${x.moveError}`);if(!t&&x.moved&&x.target)Jt(r.team.id,x.target.name).catch(()=>{return});let de=`Started a ${o} for ${r.identifier}${x.moved?` and moved it to ${x.target.name}`:""}.`;if(await re(A,"success",de),T(de),x.moved)fe("block:");await zn(x.sessionId)}catch(x){let de=p&&!xe;if(de)se((W)=>W+1);let ie=de?` A branch named ${Z} may already exist. Start again to try ${kr(r.branchName,K+1)}, or turn off "Work in a new worktree".`:"";X(`${Pr(x).replace(/\.+$/,"")}.${ie}`),await re(A,"error",`Could not start a ${o}: ${Pr(x)}`)}finally{u(!1)}};return i("div",{class:"lin-block-start","data-state":"options",children:[y&&i(Ne,{tone:"warning",title:`The worktree is ready, but the ${o} did not start`,body:`Retry starts the ${o} in ${y}.`},void 0,!1,void 0,this),!y&&N&&i(Ne,{tone:"info",title:"This issue already has a worktree",body:`The session starts in ${N}, on branch ${r.branchName}.`},void 0,!1,void 0,this),t&&!y&&i("div",{class:"sui-muted sui-small",children:b?"Makes the worktree with one lead session. The lead starts the plan as a session nested under it, with the plan agent from Settings on the model below, and later the build the same way. The plan changes no files.":"Makes the worktree, then starts a planning session in it with the plan agent from Settings, on the model below. It plans and stops: it changes no files."},void 0,!1,void 0,this),le&&i(Ne,{tone:"error",title:`Could not start a ${o}`,body:le},void 0,!1,void 0,this),i(vt,{label:xe?"Work in the existing worktree":"Work in a new worktree",description:`Branch ${Z}`,checked:p||Boolean(xe),disabled:Boolean(xe)||_,onChange:m},void 0,!1,void 0,this),i(eo,{choice:E,disabled:_},void 0,!1,void 0,this),t&&i(Qn,{role:"plan",directory:me,value:z,onChange:Te,disabled:_},void 0,!1,void 0,this),i("div",{class:"sui-row",children:[i(Ie,{label:_?"Starting...":y?"Retry in That Worktree":N?"Start in That Worktree":t?"Start Plan":"Start Session",size:"sm",disabled:_,onClick:()=>{V()}},void 0,!1,void 0,this),i(Ie,{label:"Cancel",variant:"ghost",size:"sm",disabled:_,onClick:n},void 0,!1,void 0,this)]},void 0,!0,void 0,this)]},void 0,!0,void 0,this)};var sd=({issue:e})=>{let[t,n]=O(null),[o,r]=O(null),s=uc(kt()?.directory??null,e.identifier),a=e.labels.nodes;return i("div",{onContextMenu:(c)=>{c.preventDefault(),r({x:c.clientX,y:c.clientY})},children:[i(Zs,{class:"lin-block-card",children:[i("div",{class:"lin-block-title",children:[i(mt,{type:e.state.type,color:e.state.color,teamId:e.team.id,stateId:e.state.id,size:16},void 0,!1,void 0,this),i("span",{class:"lin-block-key sui-mono sui-muted",children:e.identifier},void 0,!1,void 0,this),i("span",{class:"lin-block-name",children:e.title},void 0,!1,void 0,this)]},void 0,!0,void 0,this),i(ei,{items:[["Status",i("span",{class:"lin-block-value",children:[i(mt,{type:e.state.type,color:e.state.color,teamId:e.team.id,stateId:e.state.id},void 0,!1,void 0,this),e.state.name]},void 0,!0,void 0,this)],["Priority",i("span",{class:"lin-block-value",children:[i(_t,{priority:e.priority},void 0,!1,void 0,this),Gn[e.priority]]},void 0,!0,void 0,this)],["Assignee",e.assignee?i("span",{class:"lin-block-value",children:[i(rt,{name:e.assignee.name,url:e.assignee.avatarUrl},void 0,!1,void 0,this),e.assignee.name]},void 0,!0,void 0,this):i("span",{class:"sui-muted",children:"Unassigned"},void 0,!1,void 0,this)],...e.project?[["Project",i("span",{class:"lin-block-value",children:[i(Et,{icon:e.project.icon,color:e.project.color},void 0,!1,void 0,this),e.project.name]},void 0,!0,void 0,this)]]:[],...a.length>0?[["Labels",i("span",{class:"lin-block-value lin-block-chips",children:a.map((c)=>i(Dn,{label:c},c.id,!1,void 0,this))},void 0,!1,void 0,this)]]:[],...e.dueDate?[["Due",i(ge,{children:je(e.dueDate)},void 0,!1,void 0,this)]]:[],["Updated",i("span",{class:"sui-muted",children:oi(e.updatedAt)},void 0,!1,void 0,this)]]},void 0,!1,void 0,this),i("div",{class:"sui-row",children:[i(Ie,{label:"Open in Linear",variant:"outline",size:"sm",onClick:()=>{A.openUrl(e.url)}},void 0,!1,void 0,this),i(Ie,{label:"Start Session",variant:"outline",size:"sm",disabled:t==="session",onClick:()=>n("session")},void 0,!1,void 0,this),i(Ie,{label:"Plan",variant:"outline",size:"sm",disabled:t==="plan",onClick:()=>n("plan")},void 0,!1,void 0,this),i(pc,{identifier:e.identifier,source:s,size:"sm",building:t==="build",onBuild:()=>n("build")},void 0,!1,void 0,this)]},void 0,!0,void 0,this),(t==="session"||t==="plan")&&i(mc,{issue:e,plan:t==="plan",onClose:()=>n(null)},void 0,!1,void 0,this),t==="build"&&s&&i("div",{class:"lin-block-start",children:i(dc,{identifier:e.identifier,source:s,onClose:()=>n(null)},void 0,!1,void 0,this)},void 0,!1,void 0,this)]},void 0,!0,void 0,this),o&&i(Vn,{issue:e,x:o.x,y:o.y,propertiesOnly:!0,onClose:()=>r(null)},void 0,!1,void 0,this)]},void 0,!0,void 0,this)},_c=({args:e})=>{let{ids:t}=At(e.id),n=t[0];if(!n)return i("div",{class:"sui-muted",children:"LinearIssue needs an issue identifier such as ENG-123."},void 0,!1,void 0,this);return i(Mt,{ids:[n],children:(o)=>{let r=o.get(n);return r?i(sd,{issue:r},void 0,!1,void 0,this):i(Pt,{id:n},void 0,!1,void 0,this)}},void 0,!1,void 0,this)};var id=new Set(["id","status","assignee","priority","project","dueDate","cycle","estimate","labels","links","created","changes"]),no=({issue:e,selected:t,cursor:n,properties:o=id,hideProject:r,compact:s,subIssues:a,extras:c,depth:p=0,disabled:m,onOpen:d})=>i("button",{type:"button",class:"lin-issue-row","aria-selected":t?"true":"false",disabled:m,"data-cursor":n?"true":"false","data-issue":e.identifier,"data-depth":p||void 0,style:p?{paddingLeft:`${8+p*22}px`}:void 0,onClick:()=>d(e),title:e.title,children:[o.has("priority")||s?i(_t,{priority:e.priority},void 0,!1,void 0,this):null,o.has("id")||s?i("span",{class:"lin-issue-key sui-mono",children:e.identifier},void 0,!1,void 0,this):null,o.has("status")||s?i(mt,{type:e.state.type,color:e.state.color,teamId:e.team.id,stateId:e.state.id},void 0,!1,void 0,this):null,i("span",{class:"lin-issue-title",children:e.title},void 0,!1,void 0,this),!s&&i("span",{class:"lin-issue-meta",children:i(zi,{issue:e,properties:o,subIssues:a,hideProject:r,extras:c},void 0,!1,void 0,this)},void 0,!1,void 0,this),(o.has("assignee")||s)&&(e.assignee?i("span",{class:"lin-meta-assignee",title:e.assignee.name,children:i(rt,{name:e.assignee.name,url:e.assignee.avatarUrl},void 0,!1,void 0,this)},void 0,!1,void 0,this):i("span",{class:"lin-avatar-empty","aria-label":"No assignee"},void 0,!1,void 0,this)),!s&&o.has("created")&&i("span",{class:"lin-meta-created sui-small sui-muted",title:"Created",children:je(e.createdAt)},void 0,!1,void 0,this),!s&&o.has("updated")&&i("span",{class:"lin-meta-updated sui-small sui-muted",title:"Updated",children:je(e.updatedAt)},void 0,!1,void 0,this)]},void 0,!0,void 0,this);var Ur=new Set(["id","status","assignee","priority","labels","dueDate"]),Ec=({args:e})=>{let{ids:t,skipped:n,cut:o}=At(e.ids),r=ka(e.title),[s,a]=O(null);if(t.length===0)return i(jt,{title:r||void 0,children:[i("div",{class:"sui-muted",children:"No issue identifiers to show."},void 0,!1,void 0,this),i(en,{skipped:n,cut:o},void 0,!1,void 0,this)]},void 0,!0,void 0,this);return i(jt,{title:r||void 0,children:[i(Mt,{ids:t,children:(c)=>i(be,{children:[i("div",{class:"lin-groups lin-block-rows",onContextMenu:(p)=>{let m=p.target?.closest("[data-issue]")?.dataset.issue;if(!m||!c.has(m))return;p.preventDefault(),a({id:m,x:p.clientX,y:p.clientY})},children:t.map((p)=>{let m=c.get(p);return m?i(no,{issue:m,properties:Ur,onOpen:(d)=>{A.openUrl(d.url)}},p,!1,void 0,this):i(Pt,{id:p},p,!1,void 0,this)})},void 0,!1,void 0,this),s&&c.has(s.id)&&i(Vn,{issue:c.get(s.id),x:s.x,y:s.y,propertiesOnly:!0,onClose:()=>a(null)},void 0,!1,void 0,this)]},void 0,!0,void 0,this)},void 0,!1,void 0,this),i(en,{skipped:n,cut:o},void 0,!1,void 0,this)]},void 0,!0,void 0,this)};var hc=({args:e,answered:t})=>{let{ids:n,skipped:o,cut:r}=At(e.ids),s=xa(e.question),[a,c]=O(null),[p,m]=O(!1),d=t??a,h=xr(t)??a,_=async(u)=>{if(p||d)return;m(!0);try{await A.answerBlock(Aa(u)),c(u.identifier)}catch(y){await re(A,"error",`Could not send your choice: ${y instanceof Error?y.message:String(y)}`)}finally{m(!1)}};return i(jt,{title:s||"Pick an issue",children:[n.length===0?i("div",{class:"sui-muted",children:"No issues to choose from."},void 0,!1,void 0,this):i(Mt,{ids:n,children:(u)=>i("div",{class:"lin-groups lin-block-rows","data-answered":d?"true":"false",children:n.map((y)=>{let I=u.get(y);return I?i(no,{issue:I,properties:Ur,selected:h===y,disabled:Boolean(d)||p,onOpen:(w)=>{_(w)}},y,!1,void 0,this):i(Pt,{id:y},y,!1,void 0,this)})},void 0,!1,void 0,this)},void 0,!1,void 0,this),i(en,{skipped:o,cut:r},void 0,!1,void 0,this),d?i("div",{class:"sui-small sui-muted","data-state":"answered",children:t?`${xr(t)?"You chose":"You answered"}: ${t}`:`You chose ${a}.`},void 0,!1,void 0,this):n.length>0&&i("div",{class:"sui-small sui-muted",children:"Click an issue to choose it."},void 0,!1,void 0,this)]},void 0,!0,void 0,this)};var ad=({call:e})=>{switch(e.name){case"LinearIssue":return i(_c,{args:e.args},void 0,!1,void 0,this);case"LinearIssueList":return i(Ec,{args:e.args},void 0,!1,void 0,this);case"LinearPickIssue":return i(hc,{args:e.args,answered:e.answered},void 0,!1,void 0,this);default:return i("div",{class:"sui-muted",children:["The Linear+ extension has no block called ",e.name.slice(0,40),"."]},void 0,!0,void 0,this)}},cd=()=>{kt();let[e,t]=O(null),n=we(null);return Se(()=>A.onBlock(t),[]),Se(()=>{let o=n.current;if(!o)return;let r=0,s=new ResizeObserver(()=>{let a=Math.min(Math.ceil(o.getBoundingClientRect().height),on);if(a===r)return;r=a,A.setHeight(a).catch(()=>{return})});return s.observe(o),()=>s.disconnect()},[]),i("div",{class:"lin-block",ref:n,style:{maxHeight:on},children:e?i(ad,{call:e},`${e.name}:${JSON.stringify(e.args)}`,!1,void 0,this):i("div",{class:"sui-muted",children:"Waiting for the agent"},void 0,!1,void 0,this)},void 0,!1,void 0,this)};Os(i(cd,{},void 0,!1,void 0,this),document.getElementById("root"));})();
