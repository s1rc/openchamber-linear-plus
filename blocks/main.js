(()=>{var ed=Object.defineProperty;var td=(e)=>e;function nd(e,t){this[e]=td.bind(null,t)}var Ls=(e,t)=>{for(var n in t)ed(e,n,{get:t[n],enumerable:!0,configurable:!0,set:nd.bind(t,n)})};var I=(e,t,n)=>()=>{if(e)try{t=e(e=0)}catch(o){n=[o]}if(n)throw n[0];return t};var V="openchamber.sdk",X=1;var In=()=>{};function Fo(e){let t=e.documentElement;if(t.hasAttribute("data-oc-scrollbar-activity"))return;t.setAttribute("data-oc-scrollbar-activity","");let n=new WeakMap;e.addEventListener("scroll",(o)=>{let r=o.target===e?t:o.target;if(!(r instanceof Element))return;if(!r.hasAttribute("data-oc-scrolling"))r.setAttribute("data-oc-scrolling","");let s=n.get(r);if(s!==void 0)clearTimeout(s);n.set(r,setTimeout(()=>{n.delete(r),r.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var Ho=`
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
`,od;var Rn=I(()=>{od=`(${Fo.toString()})(document);`});var Vo=128,Xo=65536;var wn=128,An=65536;var Wo=()=>{};var Bs,Ds=(e)=>Object(e)===e&&!Array.isArray(e),Ko=(e,t)=>Object.keys(e).every((n)=>t.includes(n)),$s=(e)=>String(e)===e&&e.length>=1&&e.length<=60,Gs=(e)=>String(e)===e&&e.length>=1&&e.length<=80,js=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let t=new Set;for(let n of e){if(!Ds(n)||!Bs.test(n.id)||!$s(n.label))return!1;if(n.disabled!==void 0&&n.disabled!==!0&&n.disabled!==!1)return!1;if(t.has(n.id))return!1;if(t.add(n.id),n.kind==="button"){if(!Ko(n,["kind","id","label","disabled"]))return!1;continue}if(n.kind!=="select"||!Ko(n,["kind","id","label","value","options","disabled"]))return!1;if(!Gs(n.value)||!Array.isArray(n.options)||n.options.length<1||n.options.length>16)return!1;let o=new Set;for(let r of n.options){if(!Ds(r)||!Ko(r,["value","label"])||!Gs(r.value)||!$s(r.label)||o.has(r.value))return!1;o.add(r.value)}if(!o.has(n.value))return!1}return!0};var zo=I(()=>{Bs=/^[a-z][a-z0-9-]{0,39}$/});var qo=()=>{};var Hs=()=>{};var Fs,_p,Cn=960;var Vs=I(()=>{qo();Fs=["{id}","{segment}","{segments+}"],_p=new Set(Fs)});var Xs,gp;var Ws=I(()=>{Xs=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"],gp=new Set(Xs)});var Ks=()=>{};var On=20000000,vn=256,Yo=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,zs=(e,t)=>{if(e.path!==t.path||e.readOnly!==t.readOnly)return!1;if(e.encoding==="text"||t.encoding==="text")return e.encoding==="text"&&t.encoding==="text"&&e.content===t.content;if(e.bytes.byteLength!==t.bytes.byteLength)return!1;for(let n=0;n<e.bytes.byteLength;n+=1)if(e.bytes[n]!==t.bytes[n])return!1;return!0};var Jo=()=>{};var qs,Ys,Js=(e,t=0,n={remaining:16000})=>{if(--n.remaining<0||t>=32)return!1;if(e===null)return!0;let o=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let r of o)if(!Js(r,t+1,n))return!1;return!0},Qo=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((t)=>/^(0|[1-9]\d*)$/.test(t)&&Number(t)<e.length)&&e.every(Qo);if(Object(e)===e){let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype)&&Object.values(e).every(Qo)}return String(e)===e||Number.isFinite(e)},Zo=(e)=>{try{if(String(e.id)!==e.id||!qs.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!Ys.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!Js(e.data)||!Qo(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var er=I(()=>{qs=/^[A-Za-z0-9_-]{1,80}$/,Ys=["left","right","top","bottom"]});var nr=2000,Zs,or=(e)=>Boolean(e&&"sessionId"in e),rr=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e)),ei,sr=(e)=>ei.test(e),Pn=500,Mn=32000,ti=16000,ni=128,oi=200,ri=2000,si=16000,ii=80,ai=200,ci=16000,li=2000,ir=20000,Un=1024,Nn=2000000,Ln=64000,Dn=8000,ar=4000,cr=960000,di=999,ui=1e4,tn=500,pi,fi,sd,mi=(e)=>sd.has(e),_i=(e)=>e&&mi(e)?e:"HOST_REJECTED",Lt=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(Lt);if(Object(e)===e)return Object.values(e).every(Lt);return!1},hi=(e)=>Lt(e)&&JSON.stringify(e).length<=ci,Qs=(e)=>e?.trim().slice(0,ai)??"",Dt=(e)=>{let t=e.id.trim().slice(0,ni),n=e.title.trim().slice(0,oi),o=e.url.trim().slice(0,ri),r=e.text?.trim().slice(0,si),s=e.author?.trim().slice(0,ii),a=e.kind==="pull"?"pull":"issue",c={providerId:e.providerId.trim(),id:t,title:n||t,url:o,kind:a};if(r)c.text=r;if(s)c.author=s;if(a==="pull"){let p=Qs(e.branches?.head),m=Qs(e.branches?.base);if(p&&m)c.branches={head:p,base:m}}if(hi(e.data))c.data=e.data;return c},lr=(e)=>{let t=Dt(e);if(e.projectId)t.projectId=e.projectId;if(e.navigation)t.navigation=e.navigation;if(e.worktree)t.worktree=e.worktree;return t},dr=(e)=>{let t={text:e.text.trim().slice(0,ti)};if(e.send)t.send=!0;return t},ur=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(di,Math.max(0,Math.round(e)))},pr=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(ui,Math.max(0,Math.ceil(e)))},$t=(e)=>e.length>0&&e.length<=Un&&!e.includes("\x00")&&!e.includes("\\"),$n=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>li)return!1;return!e.split("/").some((n)=>n==="."||n==="..")},id,fr=(e)=>Boolean(e&&"status"in e&&id.has(String(e.status))&&!("body"in e)),Gn=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),mr=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),_r=(e)=>Boolean(e&&"written"in e&&e.written===!0),hr=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),ad,gr=(e)=>Boolean(e&&"kind"in e&&"size"in e&&ad.has(String(e.kind))&&Number.isFinite(e.size)),Sr=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),cd,ld=(e)=>Object(e)===e?e:null,tr=(e)=>String(e)===e&&e.length>0,dd=(e)=>{if(!tr(e.id))return null;if(e.ok===!0){let t={channel:V,v:X,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)t.payload=e.payload;return t}if(e.ok===!1&&tr(e.error))return{channel:V,v:X,type:"result",id:e.id,ok:!1,error:e.error,code:_i(tr(e.code)?e.code:void 0)};return null},Er=(e)=>{let t=ld(e);if(!t||t.channel!==V||t.v!==X)return null;if(t.type==="result")return dd(t);if(!cd.has(String(t.type))||Object(t.payload)!==t.payload)return null;return t};var Bn=I(()=>{In();Zs=["file","directory","other","missing"],ei=/^[0-9a-f]{7,64}$/i,pi=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],fi=["stopped","starting","ready","failed"],sd=new Set(pi),id=new Set(fi),ad=new Set(Zs),cd=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late"])});var gi=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),ud=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s",N,Si=()=>Promise.reject(new N("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),jn=()=>Promise.reject(new N("BAD_PATH",`File path must be 1 to ${Un} characters without NUL or backslash.`)),Hn=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new N("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},H=(e)=>(e.value+=1,`oc-${e.value}`),yr=(e={})=>{let t=e.target??("window"in globalThis?window:null);if(!t)throw new N("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let n=e.acceptSource??((l)=>l===t.parent),o=e.requestTimeoutMs??ir,r=new Set,s=new Set,a=new Set,c=new Set,p=new Set,m=new Set,d=new Set,g=new Set,_=new Set,u=new Set,y=new Set,C=new Set,O=[],k=null,b=null,j=new Set,G=new Set,P=null,le=null,K=!1,q=new Map,ie=new Map,Z=new Map,W=!1,S={value:0},T=null,me=null,h=!1,Y=!1,ke=null,Ie=(l)=>{if(!l)return null;return{sessionId:l.id,phase:l.busy?"started":"completed"}},ne=(l)=>{t.parent.postMessage(l,"*")},ot=()=>{if(W||t.parent===t||C.size===0||T?.features?.lateGenerateResults!==!0)return;ne({channel:V,v:X,type:"generate-late-listen"})},w=(l,f)=>{for(let v of l)try{v(f)}catch(M){console.error(M)}},de=(l)=>{if(!(l instanceof MessageEvent))return;if(!n(l.source))return;let f=Er(l.data);if(!f)return;if(f.type==="workspace"){let M=ie.get(f.payload.subscriptionId);if(M)w([M],f.payload.snapshot);return}if(f.type==="shells"){let M=Z.get(f.payload.subscriptionId);if(M)w([M],f.payload.snapshot);return}if(f.type==="ready"){if(T=f.payload,me=Ie(f.payload.session),w(r,f.payload),w(s,f.payload.directory),w(a,f.payload.session),me)w(c,me);if(w(p,f.payload.connection),w(m,f.payload.settings),w(d,f.payload.item),f.payload.block)w(g,f.payload.block);ot();return}if(f.type==="service-event"){w(_,f.payload);return}if(f.type==="generate-late"){if(C.size===0)O.push(f.payload);else w(C,f.payload);return}if(f.type==="directory"){if(T)T={...T,directory:f.payload.directory};w(s,f.payload.directory);return}if(f.type==="session"){if(T)T={...T,session:f.payload.session};if(!f.payload.session)me=null;else if(me?.sessionId!==f.payload.session.id)me=Ie(f.payload.session);w(a,f.payload.session);return}if(f.type==="session-lifecycle"){me=f.payload,w(c,f.payload);return}if(f.type==="connection"){if(T)T={...T,connection:f.payload.connection};w(p,f.payload.connection);return}if(f.type==="settings"){if(T)T={...T,settings:f.payload.settings};w(m,f.payload.settings);return}if(f.type==="item"){if(T)T={...T,item:f.payload.item};w(d,f.payload.item);return}if(f.type==="status-control-event"){w(u,f.payload);return}if(f.type==="popover-closed"){w(y,f.payload);return}if(f.type==="action"){let M=(re)=>{if(!W)ne({channel:V,v:X,type:"action-result",id:f.id,payload:re})},ae=b;if(!ae){M({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>ae(f.payload)).then(()=>M({ok:!0}),(re)=>{let ge=(re instanceof Error?re.message:String(re)).trim();M({ok:!1,error:(ge||"Action failed.").slice(0,tn)})});return}if(f.type==="file-open"){let M=f.payload;if(le&&zs(le,M))return;le=M,w(j,f.payload);return}if(f.type==="file-saved"){w(G,f.payload.version);return}if(f.type==="file-snapshot"){let M=(ge)=>{if(!W)ne({channel:V,v:X,type:"file-snapshot-result",id:f.id,payload:ge})},ae=(ge)=>M({error:(ge.trim()||"Could not read the edited file.").slice(0,tn)}),re=P;if(!re){ae("This extension does not edit files.");return}Promise.resolve().then(()=>re(f.payload.purpose)).then((ge)=>{if(Yo(ge)>On){ae(`The file is over ${On} ${"bytes"in ge?"bytes":"characters"}.`);return}if(ge.version.length>vn){ae(`The snapshot version is over ${vn} characters.`);return}M({snapshot:"bytes"in ge?{bytes:ge.bytes,version:ge.version}:{content:ge.content,version:ge.version}})},(ge)=>ae(ge instanceof Error?ge.message:String(ge)));return}if(f.type==="resolve"){let M=(re)=>{ne({channel:V,v:X,type:"resolve-result",id:f.id,payload:re})},ae=k;if(!ae){M({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>ae(f.payload)).then((re)=>M({item:re?Dt(re):null}),(re)=>{let ge=(re instanceof Error?re.message:String(re)).trim();M({error:(ge||"Command failed.").slice(0,tn)})});return}let v=q.get(f.id);if(!v)return;if(clearTimeout(v.timer),q.delete(f.id),f.ok){v.resolve(f.payload);return}v.reject(new N(f.code,f.error))};t.addEventListener("message",de),ne({channel:V,v:X,type:"hello"});let L=(l,f=o)=>{if(W||t.parent===t)return Promise.reject(new N("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((v,M)=>{let ae=setTimeout(()=>{q.delete(l.id),M(new N("HOST_TIMEOUT","Host did not answer in time."))},f);q.set(l.id,{resolve:v,reject:M,timer:ae}),ne(l)})},B=(l)=>L(l).then(()=>{return}),J={channel:V,v:X},ze=(l)=>{if(!W&&t.parent!==t)ne(l)},Nt=()=>ze({...J,type:"file-save"}),Qt=(l)=>{if(!gi(l)||!ud(l))return;l.preventDefault(),Nt()},Zt=(l)=>{if(!gi(l)||l.key!=="Escape"||T?.surface!=="popover"||!T.popover)return;l.preventDefault(),ve(T.popover.id,"escape").catch(()=>{return})},yt=()=>{let l=T?.surface==="popover"?T.popover:void 0;if(!l)return;let f=h||Y;if(ke===f)return;ke=f,Ns(l.id,f).catch(()=>{return})},Tt=()=>{if(T?.surface!=="popover"||h)return;h=!0,yt()},E=(l)=>{if(T?.surface!=="popover"||l.relatedTarget!==null||!h)return;h=!1,yt()},U=()=>{if(T?.surface!=="popover"||Y)return;Y=!0,yt()},D=()=>{if(T?.surface!=="popover"||!Y)return;Y=!1,yt()},oe=(l,f=1024)=>{if(!l.trim()||l.length>f)throw new N("HOST_REJECTED",`Identity must contain 1 to ${f} characters.`)},qe=async(l)=>{if(l.kind!=="projects")oe(l.projectId);let f=await L({...J,type:"workspace-read",id:H(S),payload:l});if(!f||!("kind"in f)||!("state"in f)||f.kind!==l.kind)throw new N("HOST_REJECTED","Host did not return workspace data.");return f},en=async(l,f)=>{if(l.kind!=="projects")oe(l.projectId);let v=H(S);ie.set(v,f);try{await B({...J,type:"workspace-subscribe",id:H(S),payload:{subscriptionId:v,query:l}})}catch(M){if(ie.delete(v),!W)ne({...J,type:"workspace-unsubscribe",id:H(S),payload:{subscriptionId:v}});throw M}return()=>{if(!ie.delete(v)||W)return;ne({...J,type:"workspace-unsubscribe",id:H(S),payload:{subscriptionId:v}})}},jo=async(l,f)=>{if(l.kind==="session")oe(l.sessionId);if(l.kind==="project")oe(l.projectId);let v=H(S);Z.set(v,f);try{await B({...J,type:"shells-subscribe",id:H(S),payload:{subscriptionId:v,scope:l}})}catch(M){if(Z.delete(v),!W)ne({...J,type:"shells-unsubscribe",id:H(S),payload:{subscriptionId:v}});throw M}return()=>{if(!Z.delete(v)||W)return;ne({...J,type:"shells-unsubscribe",id:H(S),payload:{subscriptionId:v}})}},Ye=async(l)=>{if("key"in l&&(l.key.length===0||l.key.length>Vo))throw new N("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(l.op==="set"&&!Lt(l.value))throw new N("HOST_REJECTED","Storage values must be JSON.");if(l.op==="set"&&new TextEncoder().encode(JSON.stringify(l.value)).length>Xo)throw new N("HOST_REJECTED","Storage value exceeds 64 KiB.");if(l.scope==="device"&&T?.features?.deviceStorage!==!0)throw new N("UNSUPPORTED","This host does not support device storage.");let f=await L({...J,type:"storage",id:H(S),payload:l});if(!f||!("storage"in f)||f.op!==l.op)throw new N("HOST_REJECTED","Host did not return storage data.");return f},ve=(l,f)=>T?.features?.popovers!==!0&&!(T?.surface==="popover"&&T.popover?.id===l)?Promise.reject(new N("UNSUPPORTED","This host does not support popovers.")):B({...J,type:"popover-close",id:H(S),payload:f?{id:l,reason:f}:{id:l}}),Ns=(l,f)=>T?.features?.popovers!==!0&&!(T?.surface==="popover"&&T.popover?.id===l)?Promise.reject(new N("UNSUPPORTED","This host does not support popovers.")):B({...J,type:"popover-anchor",id:H(S),payload:{id:l,active:f}});return t.addEventListener("keydown",Zt,!0),t.addEventListener("pointerover",Tt),t.addEventListener("pointermove",Tt),t.addEventListener("pointerout",E),t.addEventListener("focus",U),t.addEventListener("blur",D),{onAction:(l)=>(b=l,()=>{if(b===l)b=null}),listProjects:async()=>{let l=await qe({kind:"projects"});if(l.kind!=="projects")throw new N("HOST_REJECTED","Expected projects.");return l},listWorktrees:async(l)=>{let f=await qe({kind:"worktrees",projectId:l});if(f.kind!=="worktrees")throw new N("HOST_REJECTED","Expected worktrees.");return f},listSessions:async(l)=>{let f=await qe({kind:"sessions",projectId:l});if(f.kind!=="sessions")throw new N("HOST_REJECTED","Expected sessions.");return f},onProjects:(l)=>en({kind:"projects"},(f)=>{if(f.kind==="projects")l(f)}),onWorktrees:(l,f)=>en({kind:"worktrees",projectId:l},(v)=>{if(v.kind==="worktrees")f(v)}),onSessions:(l,f)=>en({kind:"sessions",projectId:l},(v)=>{if(v.kind==="sessions")f(v)}),onRunningShells:(l,f)=>jo(l,f),readShellOutput:async(l,f)=>{oe(l,wn);let v=f?.cursor;if(v!==void 0&&(!Number.isInteger(v)||v<0))throw new N("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let M=f?.tailBytes;if(M!==void 0&&(!Number.isInteger(M)||M<1||M>An))throw new N("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${An}.`);let re=await L({...J,type:"shell-output",id:H(S),payload:{shellId:l,cursor:v,tailBytes:M}});if(!re||typeof re.output!=="string"||!Number.isFinite(re.cursor))throw new N("HOST_REJECTED","Host did not return shell output.");return re},stopShell:async(l)=>{if(oe(l,wn),(await L({...J,type:"shell-stop",id:H(S),payload:{shellId:l}}))?.stopped!==!0)throw new N("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(l)=>{oe(l),await B({...J,type:"open-session",id:H(S),payload:{sessionId:l}})},storage:{get:async(l,f)=>{let v=Hn(f),M={op:"get",key:l};if(v)M.scope=v;let ae=await Ye(M);return ae.op==="get"&&ae.found?ae.value:void 0},set:async(l,f,v)=>{let M=Hn(v),ae={op:"set",key:l,value:f};if(M)ae.scope=M;await Ye(ae)},delete:async(l,f)=>{let v=Hn(f),M={op:"delete",key:l};if(v)M.scope=v;await Ye(M)},keys:async(l)=>{let f=Hn(l),v={op:"keys"};if(f)v.scope=f;let M=await Ye(v);if(M.op!=="keys")throw new N("HOST_REJECTED","Expected storage keys.");return M.keys}},onReady:(l)=>{if(r.add(l),T)l(T);return()=>{r.delete(l)}},onDirectory:(l)=>{if(s.add(l),T)l(T.directory);return()=>{s.delete(l)}},onSession:(l)=>{if(a.add(l),T)l(T.session);return()=>{a.delete(l)}},onSessionLifecycle:(l)=>{if(c.add(l),me)l(me);return()=>{c.delete(l)}},onConnection:(l)=>{if(p.add(l),T)l(T.connection);return()=>{p.delete(l)}},onSettings:(l)=>{if(m.add(l),T)l(T.settings);return()=>{m.delete(l)}},onItem:(l)=>{if(d.add(l),T)l(T.item);return()=>{d.delete(l)}},onBlock:(l)=>{if(g.add(l),T?.block)l(T.block);return()=>{g.delete(l)}},onServiceEvent:(l)=>(_.add(l),()=>{_.delete(l)}),onStatusControl:(l)=>(u.add(l),()=>{u.delete(l)}),onPopoverClosed:(l)=>(y.add(l),()=>{y.delete(l)}),setStatusControls:(l)=>{if(T?.features?.statusControls!==!0)return Promise.reject(new N("UNSUPPORTED","This host does not support status controls."));if(!js(l))return Promise.reject(new N("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return B({...J,type:"status-controls",id:H(S),payload:{controls:l}})},openPopover:(l)=>{if(T?.features?.popovers!==!0)return Promise.reject(new N("UNSUPPORTED","This host does not support popovers."));if(!Zo(l))return Promise.reject(new N("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return B({...J,type:"popover-open",id:H(S),payload:l})},closePopover:ve,setPopoverAnchorActive:Ns,onResolve:(l)=>(k=l,()=>{if(k===l)k=null}),toast:(l)=>{let f=l.message.trim();if(!f||f.length>Pn)return Promise.reject(new N("HOST_REJECTED",`Toast message must contain 1 to ${Pn} characters.`));if(l.copy&&l.copy!==!0&&(!l.copy.text.length||l.copy.text.length>Mn))return Promise.reject(new N("HOST_REJECTED",`Toast copy text must contain 1 to ${Mn} characters.`));return B({channel:V,v:X,type:"toast",id:H(S),payload:{...l,message:f}})},openUrl:(l)=>B({channel:V,v:X,type:"open-url",id:H(S),payload:{url:l}}),openCommit:(l)=>sr(l)?B({channel:V,v:X,type:"open-commit",id:H(S),payload:{sha:l}}):Promise.reject(new N("HOST_REJECTED","Commit id must be 7 to 64 hex characters.")),answerBlock:(l)=>B({channel:V,v:X,type:"block-answer",id:H(S),payload:{text:l.trim().slice(0,nr)}}),openSurface:(l)=>B({channel:V,v:X,type:"open-surface",id:H(S),payload:{surfaceId:l}}),writeClipboard:(l)=>B({channel:V,v:X,type:"clipboard-write",id:H(S),payload:{text:l}}),compose:(l)=>B({channel:V,v:X,type:"compose",id:H(S),payload:l}),attach:(l)=>B({channel:V,v:X,type:"attach",id:H(S),payload:Dt(l)}),startSession:async(l)=>{if(l.projectId!==void 0)oe(l.projectId);let f=l.worktree;if(f&&f!==!0)if(f.kind==="existing")oe(f.directory);else{if(f.name!==void 0)oe(f.name,200);if(f.baseBranch!==void 0)oe(f.baseBranch,200)}let v=await L({channel:V,v:X,type:"start-session",id:H(S),payload:lr(l)},e.requestTimeoutMs??180000);if(!or(v))throw new N("HOST_REJECTED","Host did not return a session.");return v},prompt:(l)=>L({channel:V,v:X,type:"prompt",id:H(S),payload:dr(l)}).then((f)=>{if(!rr(f))throw new N("HOST_REJECTED","Host did not return a prompt result.");return f}),sessionLink:(l)=>B({channel:V,v:X,type:"session-link",id:H(S),payload:Dt(l)}),close:()=>B({channel:V,v:X,type:"close",id:H(S)}),oauthStart:()=>B({channel:V,v:X,type:"oauth-start",id:H(S)}),oauthDisconnect:()=>B({channel:V,v:X,type:"oauth-disconnect",id:H(S)}),request:(l)=>($n(l.path)?L({channel:V,v:X,type:"request",id:H(S),payload:l}):Si()).then((f)=>{if(!Gn(f))throw new N("HOST_REJECTED","Host request result was empty.");return f}),serviceRequest:(l)=>($n(l.path)?L({channel:V,v:X,type:"service-request",id:H(S),payload:l}):Si()).then((f)=>{if(!Gn(f))throw new N("HOST_REJECTED","Host service request result was empty.");return f}),serviceStatus:()=>L({channel:V,v:X,type:"service-status",id:H(S)}).then((l)=>{if(!fr(l))throw new N("HOST_REJECTED","Host did not return service status.");return l}),readFile:(l)=>($t(l)?L({channel:V,v:X,type:"file-read",id:H(S),payload:{path:l}}):jn()).then((f)=>{if(!mr(f))throw new N("HOST_REJECTED","Host did not return file content.");return f}),writeFile:(l,f)=>{if(!$t(l))return jn();if(f.length>Nn)return Promise.reject(new N("FILE_TOO_LARGE",`Content is over ${Nn} characters.`));return L({channel:V,v:X,type:"file-write",id:H(S),payload:{path:l,content:f}}).then((v)=>{if(!_r(v))throw new N("HOST_REJECTED","Host did not confirm the write.");return v})},listDir:(l)=>($t(l)?L({channel:V,v:X,type:"file-list",id:H(S),payload:{path:l}}):jn()).then((f)=>{if(!hr(f))throw new N("HOST_REJECTED","Host did not return directory entries.");return f}),stat:(l)=>($t(l)?L({channel:V,v:X,type:"file-stat",id:H(S),payload:{path:l}}):jn()).then((f)=>{if(!gr(f))throw new N("HOST_REJECTED","Host did not return file status.");return f}),generate:(l)=>{let f=l.prompt.trim(),v=l.system?.trim();if(f.length===0||f.length>Ln)return Promise.reject(new N("HOST_REJECTED",`Prompt must be 1 to ${Ln} characters.`));if(v!==void 0&&(v.length===0||v.length>Dn))return Promise.reject(new N("HOST_REJECTED",`System prompt must be 1 to ${Dn} characters.`));let M=l.maxOutputTokens===void 0?void 0:Math.min(ar,Math.max(1,Math.floor(l.maxOutputTokens)));if(M!==void 0&&!Number.isFinite(M))return Promise.reject(new N("HOST_REJECTED","maxOutputTokens must be a number."));let ae={prompt:f};if(v!==void 0)ae.system=v;if(M!==void 0)ae.maxOutputTokens=M;return L({channel:V,v:X,type:"generate",id:H(S),payload:ae},e.requestTimeoutMs??cr).then((re)=>{if(!Sr(re))throw new N("HOST_REJECTED","Host did not return generated text.");return re})},onLateGenerateResult:(l)=>{C.add(l);for(let f of O.splice(0))w([l],f);return ot(),()=>{C.delete(l)}},setBadge:(l)=>B({channel:V,v:X,type:"badge",id:H(S),payload:{count:ur(l)}}),setHeight:(l)=>B({channel:V,v:X,type:"resize",id:H(S),payload:{height:pr(l)}}),onFileOpen:(l)=>{if(j.add(l),!K)K=!0,t.addEventListener("keydown",Qt,!0);if(le)l(le);return()=>{j.delete(l)}},onFileSnapshot:(l)=>(P=l,()=>{if(P===l)P=null}),onFileSaved:(l)=>(G.add(l),()=>{G.delete(l)}),reportFileChange:(l)=>ze({...J,type:"file-change",payload:{dirty:l.dirty,edited:l.edited}}),requestFileSave:Nt,reportFileUnsupported:()=>ze({...J,type:"file-unsupported"}),dispose:()=>{for(let l of ie.keys())ne({...J,type:"workspace-unsubscribe",id:H(S),payload:{subscriptionId:l}});ie.clear();for(let l of Z.keys())ne({...J,type:"shells-unsubscribe",id:H(S),payload:{subscriptionId:l}});if(Z.clear(),W=!0,k=null,b=null,P=null,j.clear(),G.clear(),K)t.removeEventListener("keydown",Qt,!0);t.removeEventListener("message",de),t.removeEventListener("keydown",Zt,!0),t.removeEventListener("pointerover",Tt),t.removeEventListener("pointermove",Tt),t.removeEventListener("pointerout",E),t.removeEventListener("focus",U),t.removeEventListener("blur",D);for(let l of q.values())clearTimeout(l.timer),l.reject(new N("HOST_UNAVAILABLE","Host client was disposed."));q.clear(),r.clear(),s.clear(),a.clear(),c.clear(),p.clear(),m.clear(),d.clear(),g.clear(),_.clear(),u.clear(),y.clear(),C.clear(),O.length=0}}};var Ei=I(()=>{In();zo();er();Jo();Bn();Wo();N=class N extends Error{code;constructor(e,t){super(t);this.name="HostRequestError",this.code=e}}});var yi,Pp;var Ti=I(()=>{yi=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"],Pp=new Set(yi)});var bi,Up;var ki=I(()=>{bi=["none","agent","user"],Up=new Set(bi)});var Fn=I(()=>{In();Rn();Wo();zo();qo();Hs();Vs();Ws();Ks();Jo();Ei();er();Bn();Bn();Ti();ki()});function bt(e){e&&e.parentNode&&e.remove()}function Wn(e,t,n,o,r){var s={type:e,props:t,key:n,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:nn,__v:r||++Ri,__i:-1,__u:0};return!r&&Q.vnode&&Q.vnode(s),s}function ye(e){return e.children}function Kn(e,t){this.props=e,this.context=t,this.__g=0}function ft(e,t){if(t==null)return e.__&&ft(e.__,e.__i+1);for(var n;t<e.__k.length;t++)if((n=e.__k[t])&&n.__e)return n.__e;return typeof e.type!="function"||e.props.__P?null:ft(e)}function _d(e){var t,n=e.__v,o=n.__e,r=[],s=[],a=e.__P;a&&((t=kt({constructor:nn},n)).__v=n.__v+1,Q.vnode&&Q.vnode(t),Ir(a,t,n,e.__n,a.namespaceURI,32&n.__u?[o]:null,r,o||ft(n),32&n.__u,s),t.__v=n.__v,t.__.__k[t.__i]=t,Ni(r,t,s),n.__=n.__e=null,t.__e!=o&&Oi(t))}function Oi(e){if((e=e.__)&&e.__c&&!e.props.__P)return e.__e=null,e.__k.some(function(t){return t&&(e.__e=t.__e)}),Oi(e)}function xi(e){(8&e.__g||(e.__g|=8,pt.push(e),qn++))&&Tr==Q.debounceRendering||((Tr=Q.debounceRendering)||queueMicrotask)(vi)}function vi(){try{for(var e,t=1;pt.length;)pt.length>t&&pt.sort(wi),e=pt.shift(),t=pt.length,8&e.__g&&_d(e)}finally{(qn=pt.length)&&(Tr||queueMicrotask)(vi)}}function Pi(e,t,n,o,r,s,a,c,p,m,d){var g,_,u,y,C,O,k=o.__k||Jn,b=t.length;for(p=hd(n,t,k,p,b),g=0;g<b;g++)(u=n.__k[g])!=null&&(_=~u.__i&&k[u.__i]||Yn,u.__i=g,O=Ir(e,u,_,r,s,a,c,p,m,d),y=u.__e,(_.ref!=u.ref||8&_.__u)&&(_.ref&&Rr(_.ref,null,u,_),u.ref&&d.push(u.ref,u.__c||y,u)),C=C||y,4&u.__u?(p=Mi(u,p,e,!_.__v),_.__e&&(_.__e=null)):typeof u.type=="function"&&O!==void 0?p=O:y&&(p=y.nextSibling),u.__u&=-21);return n.__e=C,p}function hd(e,t,n,o,r){var s,a,c,p,m,d,g,_,u,y=n.length,C=y,O=0,k=0,b=e.__k=Array(r);for(s=0;s<r;s++)(a=t[s])!=null&&typeof a!="boolean"&&typeof a!="function"?(typeof a!="object"||a.constructor===String?a=b[s]=Wn(null,a):xr(a)?a=b[s]=Wn(ye,{children:a}):a.constructor===nn&&a.__b?a=b[s]=Wn(a.type,a.props,a.key,a.ref,a.__v):b[s]=a,p=s+O,a.__=e,a.__b=e.__b+1,c=null,~(m=a.__i=gd(a,n,p,C))&&(C--,(c=n[m])&&(c.__u|=2)),c&&c.__v?(a.__u|=16,m==p-1?O--:m==p+1?O++:m!=p&&(m>p?O--:O++,k=1)):(~m||(r>y?O--:r<y&&O++),typeof a.type!="function"&&(a.__u|=4))):b[s]=null;if(k){for(d=[],g=[],s=0;s<r;s++)if((a=b[s])&&16&a.__u){for(O=0,_=d.length;O<_;)d[u=O+_>>1]<a.__i?O=u+1:_=u;d[O]=a.__i,g[s]=O+1}for(O=d.length;s--;)g[s]&&(g[s]==O?O--:b[s].__u|=4)}if(C)for(s=0;s<y;s++)!(c=n[s])||2&c.__u||(c.__e==o&&(o=ft(c)),wr(c,c));return o}function Mi(e,t,n,o){var r,s,a,c;if(typeof e.type=="function"){if(e.props.__P)return t;if(r=e.__k)for(s=0;s<r.length;s++)r[s]&&(r[s].__=e,t=Mi(r[s],t,n,!1));return t}for(t&&!t.parentNode&&(t=ft(e))&&!t.parentNode&&(t=null),a=e.__e,c=t;c&&c.nodeType==8;)c=c.nextSibling;for(a!=c&&(!o&&n.moveBefore&&a.parentNode?n.moveBefore(a,t):n.insertBefore(a,t||null)),t=a;(t=t&&t.nextSibling)&&t.nodeType==8&&!t.data.startsWith("$s"););return t}function gd(e,t,n,o){var r,{key:s,type:a}=e,c=t[n],p=c&&!(2&c.__u);if(c===null&&s==null||p&&s==c.key&&a==c.type)return n;if(o>(p?1:0)){for(r=n-1;r>=0;r--)if((c=t[r])&&!(2&c.__u)&&s==c.key&&a==c.type)return r;for(r=n+1;r<t.length;r++)if((c=t[r])&&!(2&c.__u)&&s==c.key&&a==c.type)return r}return-1}function Ii(e,t,n){n==null&&(n=""),t[0]=="-"?e.setProperty(t,n):e[t]=n}function Vn(e,t,n,o,r){var s,a;if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof o=="string"&&(e.style.cssText=o=""),o)for(t in o)n&&t in n||Ii(e.style,t);if(n)for(t in n)o&&n[t]==o[t]||Ii(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")typeof n!="function"&&(n=null),typeof o!="function"&&(o=null),(e.__e||(e.__e={}))[t]=n,n&&o||(a=br[t]||(br[t]=Sd(t)),(e.__a||(e.__a={}))[t]=kr,s=t!=(t=t.replace(Ai,"$1")),(t=t.slice(2))[0]<"a"&&(t=t.toLowerCase()),n?e.addEventListener(t,a,s):e.removeEventListener(t,a,s));else{if(r=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{return void(e[t]=n==null?"":n)}catch(c){}if(typeof n=="function")return;n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n)}}function Sd(e){return function(t){var n=this.__e;if(n){if(n=n[e],t[Xn]==null)t[Xn]=kr++;else if(t[Xn]<this.__a[e])return;return n(Q.event?Q.event(t):t)}}}function Ir(e,t,n,o,r,s,a,c,p,m){var d,g,_,u,y,C,O,k,b,j,G,P,le,K,q,ie,Z,W,S=t.type;if(t.constructor!==nn)return null;128&n.__u&&(p=32&n.__u,d=n.__c.__z)&&(t.__u|=p,g=s=[],d.nodeType==8?c=zn(d,s):s.push(d),c=s[0]||c),(d=Q.__b)&&d(t);e:if(typeof S=="function"){_=a.length;try{if(k=t.props,b=(d=S.prototype)&&d.render,j=(d=S.contextType)&&o[d.__c],G=d?j?j.props.value:d.__:o,(u=n.__c)?(t.__c=u,2&u.__g&&(u.__g|=1)):(b?t.__c=u=new S(k,G):(t.__c=u=new Kn(k,G),u.constructor=S,u.render=yd),j&&j.sub(u),u.state||(u.state={}),u.__n=o,u.__g|=8,u.__h=[],u.__k=[]),b&&(u.__s||(u.__s=u.state),S.getDerivedStateFromProps&&(u.__s==u.state&&(u.__s=kt({},u.__s)),kt(u.__s,S.getDerivedStateFromProps(k,u.__s)))),y=u.props,C=u.state,u.__v=t,n.__c){if(k!==y&&b&&!S.getDerivedStateFromProps&&u.componentWillReceiveProps&&u.componentWillReceiveProps(k,G),t.__v==n.__v&&!(8&u.__g)||!(4&u.__g)&&u.shouldComponentUpdate&&u.shouldComponentUpdate(k,u.__s,G)===!1){t.__v!=n.__v&&(u.props=k,u.state=u.__s,u.__g&=-9),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(T){T&&(T.__=t)}),Jn.push.apply(u.__h,u.__k),u.__k=[],u.__h.length&&a.push(u),c=ft(n);break e}u.componentWillUpdate&&u.componentWillUpdate(k,u.__s,G),b&&u.componentDidUpdate&&u.__h.push(function(){u.componentDidUpdate(y,C,O)})}else b&&!S.getDerivedStateFromProps&&u.componentWillMount&&u.componentWillMount(),b&&u.componentDidMount&&u.__h.push(u.componentDidMount);u.context=G,u.props=k,u.__P=e,u.__g&=-5,P=Q.__r,le=b?25:0;do u.__g&=-9,P&&P(t),d=u.render(u.props,u.state=u.__s,u.context);while(8&u.__g&&++le<25);b&&(Jn.push.apply(u.__h,u.__k),u.__k=[]),u.state=u.__s,u.getChildContext&&(o=kt({},o,u.getChildContext())),b&&n.__c&&u.getSnapshotBeforeUpdate&&(O=u.getSnapshotBeforeUpdate(y,C)),K=d&&d.type===ye&&d.key==null?d.props.children:d,k.__P&&(d=c,r=(e=k.__P).namespaceURI,p=s=null,n.props&&n.props.__P!=e&&(n.__k.some(function(T){T&&wr(T,T)}),n.__k=null),c=n.__k?ft(n,0):null),c=Pi(e,xr(K)?K:[K],t,n,o,r,s,a,c,p,m),k.__P&&(t.__e=null,c=d),t.__u&=-161,g&&g.some(bt),u.__h.length&&a.push(u),1&u.__g&&(u.__g&=-4)}catch(T){if(a.length=_,t.__v=null,p||s)if(T&&T.then){if(t.__u|=128|p,s){for(~(Z=s.indexOf(c||void 0))||(Z=s.length);(W=s[Z-1])&&W.nodeType==8;)Z--;for(;Z<s.length;Z++)if(W=s[Z])if(s[Z]=null,q){if(W==ie)break}else{if(W.nodeType!=8)break;W.data.startsWith("$s")&&(ie=zn(q=W))}}if(!q){for(;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;q=c}(d=zn(q=t.__c.__z||(t.__c.__z=q)))?(t.__e=q,c=d):t.__e=c,c=c&&c.nextSibling}else s&&s.some(bt);else t.__e=n.__e;t.__k||(t.__k=n.__k||[]),T&&T.then||Ui(t),Q.__e(T,t,n)}}else c=t.__e=Ed(n.__e,t,n,o,r,s,a,p,m,e);return(d=Q.diffed)&&d(t),c}function zn(e,t){if(e&&e.nodeType==8&&e.data.startsWith("$s"))for(var n=1;e=e.nextSibling;){if(e.nodeType==8){if(e.data.startsWith("$s"))n++;else if(e.data.startsWith("/$s")&&!--n)return e}t&&t.push(e)}}function Ui(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some(Ui))}function Ni(e,t,n){for(var o=0;o<n.length;)Rr(n[o++],n[o++],n[o++]);Q.__c&&Q.__c(t,e),e.some(function(r){try{e=r.__h,r.__h=[],e.some(function(s){s.call(r)})}catch(s){Q.__e(s,r.__v)}})}function Ed(e,t,n,o,r,s,a,c,p,m){var d,g,_,u,y,C,O,k,b=n.props||Yn,{props:j,type:G}=t;if(G=="svg"?r="http://www.w3.org/2000/svg":G=="math"?r="http://www.w3.org/1998/Math/MathML":r||(r="http://www.w3.org/1999/xhtml"),s){for(d=0;d<s.length;d++)if((y=s[d])&&(G?y.localName==G:y.nodeType==3)){e=y,s[d]=null;break}}if(!e){if(k=m.ownerDocument||document,!G)return k.createTextNode(j);e=k.createElementNS(r,G,j.is?j:m),c&&(Q.__m&&Q.__m(t,s),c=!1),s=null}if(G){if(m=G=="template"&&e.content||e,s=G=="textarea"&&j.defaultValue!=null?null:s&&Ci.call(m.childNodes),!c&&s)for(b={},d=0;d<e.attributes.length;d++)b[(y=e.attributes[d]).name]=y.value;for(d in b)y=b[d],d=="dangerouslySetInnerHTML"?_=y:d=="children"||(d in j)||d=="value"&&("defaultValue"in j)||d=="checked"&&("defaultChecked"in j)||Vn(e,d,null,y,r);for(d in j)y=j[d],d=="children"?u=y:d=="dangerouslySetInnerHTML"?g=y:d=="value"?C=y:d=="checked"?O=y:c&&typeof y!="function"||b[d]===y||Vn(e,d,y,b[d],r);g?(c||_&&(g.__html==_.__html||g.__html==e.innerHTML)||(e.innerHTML=g.__html),t.__k=[]):(_&&(e.textContent=""),(G=="foreignObject"||r=="http://www.w3.org/1998/Math/MathML"&&md.test(G))&&(r="http://www.w3.org/1999/xhtml"),Pi(m,xr(u)?u:[u],t,n,o,r,s,a,s?s[0]:n.__k&&ft(n,0),c,p),s&&s.some(bt)),c&&G!="textarea"||(d="value",G=="progress"&&C==null?e.removeAttribute(d):C==null||C===e[d]&&(G!="progress"||C)||Vn(e,d,C,b[d],r),d="checked",O!=null&&O!=e[d]&&Vn(e,d,O,b[d],r))}else b===j||c&&e.data==j||(e.data=j);return e}function Rr(e,t,n,o){try{typeof e=="function"?t?t.__x=e(t)||1:o&&(o=o.__c||o.__e)&&(t=o.__x)&&(o.__x=null,typeof t=="function"?t():e(null)):e.current=t}catch(r){Q.__e(r,n)}}function wr(e,t,n){var o,r,s,a;if(Q.unmount&&Q.unmount(e),!(o=e.ref)||o.current&&o.current!=e.__e||Rr(o,null,t,e),o=e.__c){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(c){Q.__e(c,t)}o.__P=o.__n=null}if(o=e.__k)for(a=0;a<o.length;a++)o[a]&&wr(o[a],t,typeof e.type!="function"||n&&!e.props.__P);!n&&(o=e.__c)&&(o=o.__z)&&(r=zn(o,s=[]))&&(o==e.__e&&s.some(bt),bt(r),bt(o)),n||bt(e.__e),e.__e=e.__c=e.__=null}function yd(e,t,n){return this.constructor(e,n)}function Li(e,t){var n,o,r,s;Q.__&&Q.__(e,t),t.nodeType==9&&(t=t.documentElement),o=(n=e&&32&e.__u)?null:t.__k,t.__k=Wn(ye,{children:[e]}),r=[],s=[],Ir(t,t.__k,o||Yn,Yn,t.namespaceURI,o?null:t.firstChild?Ci.call(t.childNodes):null,r,o?o.__e:t.firstChild,n,s),Ni(r,t.__k,s),t.__k.props.children=null}var Q,Ri,pd,pt,Tr,qn,wi,Xn,Ai,kr,br,fd,nn,Yn,Jn,md,xr,Ci,kt;var on=I(()=>{nn=Symbol.for("pv"),Yn={},Jn=[],md=/^m(i|n|o|s|text|space)$/,xr=Array.isArray,Ci=Jn.slice,kt=Object.assign;Q={__e:function(e,t,n,o){for(var r,s,a;t=t.__;)if((r=t.__c)&&!(1&r.__g)){r.__g|=4;try{if((a=(s=r.constructor)&&s.getDerivedStateFromError)&&r.setState(s.getDerivedStateFromError(e)),r.componentDidCatch&&(r.componentDidCatch(e,o||{}),a=1),a&&8&r.__g)return void(r.__g|=2)}catch(c){e=c}}throw qn=0,e}},Ri=0,pd=function(e){return e!=null&&e.constructor===nn},Kn.prototype.setState=function(e,t){var n=this.__s;n&&n!=this.state||(n=this.__s=kt({},this.state)),typeof e=="function"&&(e=e(kt({},n),this.props)),e&&(kt(n,e),this.__v&&(t&&this.__k.push(t),xi(this)))},Kn.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),xi(this))},Kn.prototype.render=ye,pt=[],qn=0,wi=function(e,t){return e.__v.__b-t.__v.__b},Xn=Symbol(),Ai=/(PointerCapture)$|Capture$/i,kr=0,br={},fd=0});function Zn(e,t){_e.__h&&_e.__h(Se,e,Qn||t),Qn=0;var n=Se.__H||(Se.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function A(e){return Qn=1,Td(Ki,e)}function Td(e,t,n){var o=Zn(Gt++,2);if(o.t=e,!o.__c&&(o.__=[n?n(t):Ki(void 0,t),function(s){var a=(o.__N||o.__)[0],c=o.t(a,s);Cr(a,c)||(o.__N=[c,o.__[1]],o.__c.setState({}))}],o.__c=Se,!Se.__f)){Se.__f=!0;var r=Se.shouldComponentUpdate;Se.shouldComponentUpdate=function(s,a,c){var p=this.__H;if(!p)return!0;var m=!1,d=this.props!=s;if(p.__.some(function(_){_.__N&&(m=!0,Cr(_.__[0],_.__N[0])||(d=!0))}),r){var g=r.call(this,s,a,c);return m?g||d:g}return!m||d}}return o.__}function he(e,t){var n=Zn(Gt++,3);!_e.__s&&Mr(n.__H,t)&&(n.__P=!0,n.__=e,n.u=t,Se.__H.__h.push(n))}function Pr(e,t){var n=Zn(Gt++,4);!_e.__s&&Mr(n.__H,t)&&(n.__P=!1,n.__=e,n.u=t,Se.__h.push(n))}function Ne(e){return Qn=5,sn(function(){return{current:e}},[])}function sn(e,t){var n=Zn(Gt++,7);return Mr(n.__H,t)&&(n.__=e(),n.__H=t),n.__}function bd(){var e;do{for(;e=Or.shift();)try{rn(e)}catch(n){_e.__e(n,{__:(e=e.__P)&&e.__v})}for(;e=Wi.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(rn),t.__h.some(vr),t.__h=[]}catch(n){t.__h=[],_e.__e(n,e.__v)}}}while(Or.length)}function kd(e){var t,n=function(){clearTimeout(o),Vi&&cancelAnimationFrame(t),setTimeout(e)},o=setTimeout(n,35);Vi&&(t=requestAnimationFrame(n))}function Xi(e){e!=1&&Di==_e.requestAnimationFrame||((Di=_e.requestAnimationFrame)||kd)(bd)}function rn(e){var t=Se,n=e.__c;typeof n=="function"&&(e.__c=void 0,n()),Se=t}function vr(e){var t=Se;e.__c=e.__(),Se=t}function Mr(e,t){return!e||e.length!=t.length||t.some(function(n,o){return!Cr(n,e[o])})}function Ki(e,t){return typeof t=="function"?t(e):t}var Gt,Se,Ar,Di,Cr,Qn=0,Wi,Or,_e,$i,Gi,Bi,ji,Hi,Fi,Vi;var Pe=I(()=>{on();Cr=Object.is,Wi=[],Or=[],_e=Q,$i=_e.__b,Gi=_e.__r,Bi=_e.diffed,ji=_e.__c,Hi=_e.unmount,Fi=_e.__;_e.__b=function(e){Se=null,$i&&$i(e)},_e.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),Fi&&Fi(e,t)},_e.__r=function(e){Gi&&Gi(e),Gt=0;var t=(Se=e.__c).__H;t&&(Ar==Se?Se.__h=[]:(t.__h.some(rn),t.__h.some(vr),Gt=0),t.__h=[],t.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0})),Ar=Se},_e.diffed=function(e){Bi&&Bi(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&Xi(Wi.push(t)),t.__H.__.some(function(n){n.u&&(n.__H=n.u)})),Ar=Se=null},_e.__c=function(e,t){t.some(function(n){try{n.__h.some(rn),n.__h=n.__h.filter(function(o){return!o.__||vr(o)})}catch(o){n.__h=[function(){throw o}]}}),ji&&ji(e,t)},_e.unmount=function(e){Hi&&Hi(e);var t,n,o=e.__c;o&&o.__H&&(o.__H.__.some(function(r){try{if(r.__P&&r.__c){if(n===void 0){for(n=e.__;n&&(!n.__c||!n.__c.__P);)n=n.__;n=n&&n.__c}r.__P=n,Xi(Or.push(r))}else rn(r)}catch(s){t=s}}),o.__H=void 0,t&&_e.__e(t,o.__v))};Vi=typeof requestAnimationFrame=="function"});var xd,Id,zi=(e,t)=>{t.style.colorScheme=e.mode;for(let[n,o]of xd)t.style.setProperty(n,e.tokens[o]);for(let[n,o,r]of Id){let s=e.tokens[r]??"";t.style.setProperty(n,s),t.style.setProperty(o,s)}t.style.setProperty("font-family",e.tokens.font),t.style.setProperty("font-size","0.875rem"),t.style.setProperty("line-height","1.45"),t.style.setProperty("color",e.tokens.foreground)},Ur=(e,t)=>{if(zi(e.theme,t),t.dataset)t.dataset.ocSurface=e.surface,t.dataset.ocTheme=e.theme.mode};var qi=I(()=>{xd=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],Id=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]]});var Rd,ce=(e,t)=>`var(--${e}, var(--oc-${Rd[e]}, ${t}))`,st,to,Bt,je,ue,wd,xt,Le,It,Nr,Lr,rt,Dr,$r,Ad,Gr,Zi,Br,Yi,pe=(e,t,n="transparent")=>`color-mix(in srgb, ${e} ${t}%, ${n})`,Ji,jr=(e,t="0.5px")=>`box-shadow: inset 0 0 0 ${t} ${e}, var(--oc-sdk-field-lift);`,Hr="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",Qi="box-shadow: var(--oc-sdk-lit);",Fr,Cd,eo=(e)=>{let t=ce(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${t}; --oc-sdk-tone-text: ${ce(`${e}-text`,"inherit")}; }`},Od=`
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
`,ea,ee;var Re=I(()=>{Rn();Rd={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},st=ce("surface-background","transparent"),to=ce("surface-elevated","transparent"),Bt=ce("surface-elevated-foreground","inherit"),je=ce("surface-foreground","inherit"),ue=ce("surface-muted-foreground","gray"),wd=ce("surface-muted","transparent"),xt=ce("interactive-border","currentColor"),Le=ce("interactive-hover","transparent"),It=ce("interactive-active","transparent"),Nr=ce("interactive-selection","transparent"),Lr=ce("interactive-selection-foreground","inherit"),rt=ce("primary","currentColor"),Dr=ce("primary-text","inherit"),$r=ce("error-text","inherit"),Ad=ce("font-sans","inherit"),Gr=ce("font-mono","monospace"),Zi=ce("radius","9px"),Br=`calc(${Zi} - 2px)`,Yi=`calc(${Zi} - 4px)`,Ji=`background-image: linear-gradient(${Le}, ${Le});`,Fr=`inset 0 0.5px 0 0 ${pe(je,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,Cd=`
:root {
  --oc-sdk-edge: ${pe(je,16)};
  --oc-sdk-field-bg: ${to};
  --oc-sdk-raised-bg: ${st};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${pe(je,14)};
  --oc-sdk-field-bg: ${pe(st,50,to)};
  --oc-sdk-raised-bg: ${to};
  --oc-sdk-field-lift: ${Fr};
  --oc-sdk-raised-lift: ${Fr};
  --oc-sdk-lit: ${Fr};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,ea=`${Cd}
.oc-sdk { color: ${je}; font-family: ${Ad}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${Ji} }
.oc-sdk-mono { font-family: ${Gr}; }
.oc-sdk-muted { color: ${ue}; }
${eo("success")}${eo("warning")}${eo("error")}${eo("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${rt}; --oc-sdk-tone-text: ${Dr}; }

.oc-sdk-btn { border-radius: ${Br}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${Yi}; }
.oc-sdk-btn[data-variant="default"] { color: ${Dr}; background: ${pe(rt,10,st)}; border-color: ${pe(rt,12)}; ${Qi} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${pe(rt,16,st)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${pe(rt,22,st)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${wd}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${Le}, ${Le}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${It}, ${It}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${Bt}; ${Hr} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${Le}, ${Le}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${It}, ${It}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${Le}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${It}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${ce("status-error","red")}; color: ${$r}; background: ${pe("var(--oc-sdk-tone)",7,st)}; border-color: ${pe("var(--oc-sdk-tone)",12)}; ${Qi} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${pe("var(--oc-sdk-tone)",9,st)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${pe("var(--oc-sdk-tone)",11,st)}; box-shadow: none; }

.oc-sdk-field-note { color: ${ue}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${$r}; }
.oc-sdk-input { border-radius: ${Br}; background: var(--oc-sdk-field-bg); color: ${Bt}; ${jr("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${ue}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${Le}, ${Le}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${jr(pe(je,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${jr(ce("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${Gr}; }

.oc-sdk-search-icon { color: ${ue}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${rt}; }
.oc-sdk-search-clear { border-radius: ${Yi}; color: ${ue}; }
.oc-sdk-search-clear:hover { background: ${Le}; color: ${je}; }

.oc-sdk-trigger { border-radius: ${Br}; background: var(--oc-sdk-raised-bg); color: ${Bt}; ${Hr} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${Le}, ${Le}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${It}, ${It}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${ue}; }
.oc-sdk-trigger-chevron { color: ${ue}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${Bt}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${to}; background-clip: padding-box; color: ${Bt}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${Le}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${Nr}; color: ${Lr}; }
.oc-sdk-option-check { color: ${je}; }
.oc-sdk-option[data-destructive="true"] { color: ${$r}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${pe(ce("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${ue}; }
.oc-sdk-popup-empty { color: ${ue}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${xt}; border-radius: 4px; color: ${je}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${pe(je,60,xt)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${xt}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${st}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${rt}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(16px); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${Ji} }
.oc-sdk-check-desc { color: ${ue}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${pe(je,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${ue}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${je}; }
.oc-sdk-tab[aria-selected="true"] { color: ${Lr}; background: ${Nr}; border-color: ${xt}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${Bt}; background: var(--oc-sdk-raised-bg); ${Hr} }
.oc-sdk-tab-count { color: ${ue}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${pe(je,6)}; color: ${ue}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${pe("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${Le}; }
.oc-sdk-row[aria-selected="true"] { background: ${Nr}; color: ${Lr}; }
.oc-sdk-row-lead { font-family: ${Gr}; color: ${ue}; }
.oc-sdk-row-sub { color: ${ue}; }
.oc-sdk-row-meta { color: ${ue}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${ue}; }

.oc-sdk-empty-body { color: ${ue}; }

.oc-sdk-spinner { color: ${ue}; }
.oc-sdk-spinner-ring { border-color: ${xt}; border-top-color: ${rt}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${pe("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${ue}; }

.oc-sdk-separator { color: ${ue}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${pe(xt,40)}; }

.oc-sdk-progress-label { color: ${ue}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${pe(je,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${rt}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${ce("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${ce("success-text","inherit")}; }

.oc-sdk-text a { color: ${Dr}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${pe(xt,60)}; }
`,ee=`
${Ho}
${Od}
${ea}`});var ta="oc-sdk-ui-style",it=(e)=>{while(e.firstChild)e.removeChild(e.firstChild)},te=(e)=>{let t=document.getElementById(ta);if(t instanceof HTMLStyleElement){if(t.textContent!==e)t.textContent=e;return}Fo(document);let n=document.createElement("style");n.id=ta,n.textContent=e,document.head.appendChild(n)},R=(e,t)=>{let n=document.createElement(e);if(t)n.className=t;return n},De=(e)=>{let t=R("button",e);return t.type="button",t},se=(e,t)=>{let n=t??"";if(e.textContent!==n)e.textContent=n},He=(e,t,n)=>{if(n===void 0||n===null||n==="")e.removeAttribute(t);else if(e.getAttribute(t)!==n)e.setAttribute(t,n)},na=(e,t)=>{let n=(o)=>{if(o.target instanceof Node&&e.contains(o.target))return;t()};return document.addEventListener("pointerdown",n,!0),()=>{document.removeEventListener("pointerdown",n,!0)}};var xe=I(()=>{Rn()});var vd=()=>{let e=document.createElement("span");return e.className="oc-sdk-spinner-ring",e.setAttribute("aria-hidden","true"),e},at=(e,t)=>{te(ee);let n=t,o=De("oc-sdk oc-sdk-btn"),r=vd(),s=document.createElement("span");o.append(s),e.append(o);let a=()=>{if(o.dataset.variant=n.variant??"default",o.dataset.size=n.size??"default",o.disabled=Boolean(n.disabled)||Boolean(n.loading),o.dataset.loading=n.loading?"true":"false",o.setAttribute("aria-busy",n.loading?"true":"false"),n.loading&&r.parentNode!==o)o.prepend(r);else if(!n.loading&&r.parentNode===o)r.remove();se(s,n.label)},c=()=>{if(n.disabled||n.loading)return;n.onClick()};return o.addEventListener("click",c),a(),{update:(p)=>{n={...n,...p},a()},dispose:()=>{o.removeEventListener("click",c),o.remove()}}};var an=I(()=>{xe();Re()});var Vr=(e,t)=>{te(ee);let n=t,o=R("label","oc-sdk oc-sdk-field"),r=R("span","oc-sdk-field-label"),s=n.multiline?R("textarea","oc-sdk-input"):R("input","oc-sdk-input"),a=R("span","oc-sdk-field-note");o.append(r,s,a),e.append(o);let c=()=>{if(se(r,n.label),r.hidden=!n.label,s instanceof HTMLInputElement)s.type=n.password?"password":"text";else s.rows=n.rows??3;if(s.value!==n.value)s.value=n.value;s.disabled=Boolean(n.disabled),He(s,"placeholder",n.placeholder),s.dataset.mono=n.mono?"true":"false";let m=Boolean(n.error);o.dataset.invalid=m?"true":"false",s.setAttribute("aria-invalid",m?"true":"false");let d=n.error??n.helper??"";se(a,d),a.hidden=d===""},p=()=>{n.onChange(s.value)};return s.addEventListener("input",p),c(),{update:(m)=>{n={...n,...m},c()},dispose:()=>{s.removeEventListener("input",p),o.remove()}}};var oa=I(()=>{xe();Re()});var Pd,Je=(e,t,n)=>{let o=document.createElementNS("http://www.w3.org/2000/svg","svg");if(o.setAttribute("viewBox","0 0 24 24"),o.setAttribute("width",String(t)),o.setAttribute("height",String(t)),o.setAttribute("aria-hidden","true"),o.setAttribute("fill","currentColor"),n)o.setAttribute("class",n);let r=document.createElementNS("http://www.w3.org/2000/svg","path");return r.setAttribute("d",Pd[e]),o.append(r),o};var jt=I(()=>{Pd={search:"M18.031 16.617l4.283 4.282-1.415 1.415-4.282-4.283A8.96 8.96 0 0 1 11 20c-4.968 0-9-4.032-9-9s4.032-9 9-9 9 4.032 9 9a8.96 8.96 0 0 1-1.969 5.617zm-2.006-.742A6.977 6.977 0 0 0 18 11c0-3.868-3.133-7-7-7-3.868 0-7 3.132-7 7 0 3.867 3.132 7 7 7a6.977 6.977 0 0 0 4.875-1.975l.15-.15z",chevron:"M12 13.172l4.95-4.95 1.414 1.414L12 16 5.636 9.636 7.05 8.222z",check:"M10 15.172l9.192-9.193 1.415 1.414L10 18l-6.364-6.364 1.414-1.414z",close:"M12 10.586l4.95-4.95 1.414 1.414-4.95 4.95 4.95 4.95-1.414 1.414-4.95-4.95-4.95 4.95-1.414-1.414 4.95-4.95-4.95-4.95L7.05 5.636z"}});var Xr=(e,t)=>{te(ee);let n=t,o=R("div","oc-sdk oc-sdk-search"),r=R("input","oc-sdk-input");r.type="text",r.spellcheck=!1,r.autocomplete="off",r.setAttribute("role","searchbox");let s=De("oc-sdk-search-clear");s.append(Je("close",14)),s.tabIndex=-1,o.append(Je("search",16,"oc-sdk-search-icon"),r,s),e.append(o);let a=()=>{let d=n.placeholder??"Search";if(He(r,"placeholder",d),r.setAttribute("aria-label",n.label??d),s.setAttribute("aria-label","Clear search"),r.value!==n.value)r.value=n.value;o.dataset.active=n.value.trim()===""?"false":"true"},c=()=>{if(n.value!=="")n.onChange("");r.focus()},p=()=>{n.onChange(r.value)},m=(d)=>{if(d.key==="Escape"&&r.value!=="")d.preventDefault(),c()};if(r.addEventListener("input",p),r.addEventListener("keydown",m),s.addEventListener("click",c),a(),n.autofocus)r.focus();return{update:(d)=>{n={...n,...d},a()},dispose:()=>{r.removeEventListener("input",p),r.removeEventListener("keydown",m),s.removeEventListener("click",c),o.remove()}}};var ra=I(()=>{xe();jt();Re()});var et=(e,t="vertical")=>{let[n,o]=t==="vertical"?["ArrowDown","ArrowUp"]:["ArrowRight","ArrowLeft"];if(e.key===n||e.ctrlKey&&e.key.toLowerCase()==="n")return"next";if(e.key===o||e.ctrlKey&&e.key.toLowerCase()==="p")return"previous";if(e.key==="Home")return"first";if(e.key==="End")return"last";return null},ct=(e,t,n)=>{let o=e.filter((p)=>!p.disabled);if(o.length===0)return null;let r=o[0],s=o[o.length-1];if(n==="first"||!r||!s)return r?.id??null;if(n==="last")return s.id;let a=o.findIndex((p)=>p.id===t);if(a===-1)return n==="next"?r.id:s.id;return o[Math.min(o.length-1,Math.max(0,a+(n==="next"?1:-1)))]?.id??null};var sa=(e,t)=>`${e}-${t??""}`,no=(e,t,n,o)=>{let r=De("oc-sdk-option");if(r.id=sa(e,n.id),r.setAttribute("role",t),r.tabIndex=-1,r.disabled=Boolean(n.disabled),t==="option")r.setAttribute("aria-selected",n.selected?"true":"false");r.dataset.destructive=n.destructive?"true":"false";let s=R("span","oc-sdk-option-label");if(s.textContent=n.label,r.append(s),n.hint){let a=R("span","oc-sdk-option-hint");a.textContent=n.hint,r.append(a)}if(t==="option"){r.dataset.mark="check";let a=R("span","oc-sdk-option-check");a.append(Je("check",14)),r.append(a)}return r.addEventListener("pointerenter",o.hover),r.addEventListener("click",o.pick),r},oo=(e,t,n,o)=>{let r=sa(n,o);for(let s of Array.from(e.children))if(s instanceof HTMLElement&&s.classList.contains("oc-sdk-option"))s.dataset.active=s.id===r?"true":"false";He(t,"aria-activedescendant",o?r:null),e.querySelector('[data-active="true"]')?.scrollIntoView({block:"nearest"})};var Wr=I(()=>{xe();jt()});var Md=(e,t)=>{let n=t.getBoundingClientRect();e.style.minWidth=`${Math.round(n.width)}px`,e.style.left=`${Math.round(n.left)}px`,e.style.top=`${Math.round(n.bottom+4)}px`;let o=e.offsetHeight,r=window.innerHeight-n.bottom-8;if(o>r&&n.top-8>r)e.style.top=`${Math.max(8,Math.round(n.top-4-o))}px`;let s=n.left+e.offsetWidth-window.innerWidth+8;if(s>0)e.style.left=`${Math.max(8,Math.round(n.left-s))}px`},ro=(e,t,n,o)=>{e.append(n),Md(n,t);let r=na(e,o),s=()=>{o()},a=(c)=>{if(c.target instanceof Node&&n.contains(c.target))return;o()};return window.addEventListener("resize",s),window.addEventListener("scroll",a,!0),()=>{r(),window.removeEventListener("resize",s),window.removeEventListener("scroll",a,!0),n.remove()}};var Kr=I(()=>{xe()});var ia=(e,t)=>{let n=t.trim().toLowerCase();if(!n)return[...e];return e.filter((o)=>o.label.toLowerCase().includes(n)||o.id.toLowerCase().includes(n))},Ud=0,so=(e,t)=>{te(ee);let n=t,o=`oc-sdk-select-${Ud+=1}`,r=R("div","oc-sdk oc-sdk-select"),s=R("span","oc-sdk-field-label");s.id=`${o}-label`;let a=De("oc-sdk-trigger");a.setAttribute("aria-haspopup","listbox"),a.setAttribute("aria-labelledby",s.id);let c=R("span","oc-sdk-trigger-value");a.append(c,Je("chevron",14,"oc-sdk-trigger-chevron")),r.append(s,a),e.append(r);let p="",m=null,d=null,g=R("div","oc-sdk oc-sdk-popup"),_=R("div","oc-sdk-popup-search"),u=R("input","oc-sdk-input");u.type="text",u.autocomplete="off",_.append(u);let y=R("div");y.setAttribute("role","listbox"),y.tabIndex=-1,g.append(y);let C=()=>ia(n.options,n.searchable?p:""),O=()=>n.searchable?u:y,k=(S)=>{m=S,oo(y,O(),o,S)},b=()=>{it(y);let S=C();if(S.length===0){let T=R("div","oc-sdk-popup-empty");T.textContent="No matches",y.append(T)}for(let T of S)y.append(no(o,"option",{...T,selected:T.id===n.value},{hover:()=>k(T.id),pick:()=>P(T.id)}));k(S.some((T)=>T.id===m)?m:S[0]?.id??null)},j=()=>{let S=d;d=null,S?.(),p="",u.value="",a.setAttribute("aria-expanded","false")},G=()=>{if(d||n.disabled)return;if(m=n.value,u.placeholder=n.searchPlaceholder??"Search",n.searchable)g.prepend(_);else _.remove();b(),d=ro(r,a,g,j),a.setAttribute("aria-expanded","true"),O().focus()},P=(S)=>{if(j(),a.focus(),S!==n.value)n.onChange(S)},le=()=>{if(d)j();else G()},K=(S)=>{if(!d&&et(S))S.preventDefault(),G()},q=(S)=>{let T=et(S);if(T)S.preventDefault(),k(ct(C(),m,T));else if(S.key==="Enter"){if(S.preventDefault(),m)P(m)}else if(S.key==="Escape")S.preventDefault(),j(),a.focus();else if(n.searchable&&S.target!==u&&S.key.length===1&&!S.ctrlKey&&!S.metaKey)u.focus()},ie=()=>{p=u.value,b()},Z=(S)=>{if(d&&!(S.relatedTarget instanceof Node&&r.contains(S.relatedTarget)))j()},W=()=>{se(s,n.label),s.hidden=!n.label;let S=n.options.find((T)=>T.id===n.value);if(se(c,S?.label??n.placeholder??"Select"),c.dataset.empty=S?"false":"true",a.disabled=Boolean(n.disabled),d)b()};return a.addEventListener("click",le),a.addEventListener("keydown",K),g.addEventListener("keydown",q),u.addEventListener("input",ie),r.addEventListener("focusout",Z),W(),{update:(S)=>{n={...n,...S},W()},dispose:()=>{j(),a.removeEventListener("click",le),a.removeEventListener("keydown",K),g.removeEventListener("keydown",q),u.removeEventListener("input",ie),r.removeEventListener("focusout",Z),r.remove()}}};var aa=I(()=>{xe();jt();Wr();Kr();Re()});var ca=(e,t,n)=>{te(ee);let o=t,r=De("oc-sdk oc-sdk-check");r.setAttribute("role",n);let s=R("span",n==="switch"?"oc-sdk-check-thumb":"oc-sdk-check-box");if(n==="checkbox")s.append(Je("check",12));let a=R("span","oc-sdk-check-text"),c=R("span","oc-sdk-check-label"),p=R("span","oc-sdk-check-desc");a.append(c,p),r.append(s,a),e.append(r);let m=()=>{r.setAttribute("aria-checked",o.checked?"true":"false"),r.disabled=Boolean(o.disabled),se(c,o.label),se(p,o.description),p.hidden=!o.description},d=()=>{if(!o.disabled)o.onChange(!o.checked)};return r.addEventListener("click",d),m(),{update:(g)=>{o={...o,...g},m()},dispose:()=>{r.removeEventListener("click",d),r.remove()}}},zr=(e,t)=>ca(e,t,"checkbox"),io=(e,t)=>ca(e,t,"switch");var la=I(()=>{xe();jt();Re()});var qr=(e,t)=>{te(ee);let n=t,o=R("div","oc-sdk oc-sdk-tabs");o.setAttribute("role","tablist"),e.append(o);let r=()=>{it(o),o.dataset.track=n.trackBackground?"true":"false";for(let a of n.items){let c=De("oc-sdk-tab");c.setAttribute("role","tab");let p=a.id===n.activeId;c.setAttribute("aria-selected",p?"true":"false"),c.tabIndex=p?0:-1,c.dataset.id=a.id;let m=R("span");if(m.textContent=a.label,c.append(m),a.count!==void 0){let d=R("span","oc-sdk-tab-count");d.textContent=String(a.count),c.append(d)}c.addEventListener("click",()=>{if(a.id!==n.activeId)n.onChange(a.id)}),o.append(c)}},s=(a)=>{let c=et(a,"horizontal");if(!c)return;let p=ct(n.items,n.activeId,c);if(p&&p!==n.activeId){a.preventDefault(),n.onChange(p);let m=o.querySelector(`[data-id="${CSS.escape(p)}"]`);if(m instanceof HTMLElement)m.focus()}};return o.addEventListener("keydown",s),r(),{update:(a)=>{n={...n,...a},r()},dispose:()=>{o.removeEventListener("keydown",s),o.remove()}}};var da=I(()=>{xe();Re()});var cn=(e,t)=>{He(e,"data-tone",t&&t!=="neutral"?t:null)},Yr=(e,t)=>{te(ee);let n=t,o=R("span","oc-sdk oc-sdk-badge");e.append(o);let r=()=>{se(o,n.label),cn(o,n.tone)};return r(),{update:(s)=>{n={...n,...s},r()},dispose:()=>{o.remove()}}};var ao=I(()=>{xe();Re()});var Nd=0,Jr=(e,t)=>{te(ee);let n=t,o=`oc-sdk-list-${Nd+=1}`,r=R("div","oc-sdk oc-sdk-list");r.setAttribute("role","listbox"),r.tabIndex=0,e.append(r);let s=null,a=(g)=>`${o}-${g}`,c=(g)=>{s=g;for(let _ of Array.from(r.children))if(_ instanceof HTMLElement)_.dataset.active=_.id===a(g??"")?"true":"false";He(r,"aria-activedescendant",g?a(g):null),r.querySelector('[data-active="true"]')?.scrollIntoView({block:"nearest"})},p=(g,_)=>{let u=R("span",g);return u.textContent=_,u},m=()=>{if(it(r),He(r,"aria-label",n.ariaLabel),n.items.length===0){r.append(p("oc-sdk-list-empty",n.emptyText??"Nothing here")),c(null);return}for(let _ of n.items){let u=De("oc-sdk-row");if(u.id=a(_.id),u.setAttribute("role","option"),u.setAttribute("aria-selected",_.id===n.selectedId?"true":"false"),u.disabled=Boolean(_.disabled),u.tabIndex=-1,_.leading)u.append(p("oc-sdk-row-lead",_.leading));let y=R("span","oc-sdk-row-main");if(y.append(p("oc-sdk-row-title",_.title)),_.subtitle)y.append(p("oc-sdk-row-sub",_.subtitle));if(u.append(y),_.badge){let C=p("oc-sdk-badge",_.badge.label);cn(C,_.badge.tone),u.append(C)}if(_.meta)u.append(p("oc-sdk-row-meta",_.meta));u.addEventListener("click",()=>n.onSelect(_.id)),r.append(u)}let g=n.items.some((_)=>_.id===s&&!_.disabled);c(g?s:n.selectedId??null)},d=(g)=>{let _=et(g);if(_){g.preventDefault(),c(ct(n.items,s,_));return}if((g.key==="Enter"||g.key===" ")&&s)g.preventDefault(),n.onSelect(s)};return r.addEventListener("keydown",d),m(),{update:(g)=>{n={...n,...g},m()},dispose:()=>{r.removeEventListener("keydown",d),r.remove()}}};var ua=I(()=>{ao();xe();Re()});var Qr=(e,t)=>{te(ee);let n=t,o=R("div","oc-sdk oc-sdk-empty"),r=R("h2","oc-sdk-empty-title"),s=R("p","oc-sdk-empty-body"),a=R("div","oc-sdk-empty-action");o.append(r,s,a),e.append(o);let c=null,p=()=>{if(se(r,n.title),se(s,n.body),s.hidden=!n.body,a.hidden=!n.action,!n.action){c?.dispose(),c=null;return}let m={label:n.action.label,onClick:n.action.onClick};if(c)c.update(m);else c=at(a,{...m,variant:"outline",size:"sm"})};return p(),{update:(m)=>{n={...n,...m},p()},dispose:()=>{c?.dispose(),c=null,o.remove()}}};var pa=I(()=>{an();xe();Re()});var Zr=(e,t={})=>{te(ee);let n=t,o=R("span","oc-sdk oc-sdk-spinner");o.setAttribute("role","status");let r=R("span","oc-sdk-spinner-ring");r.setAttribute("aria-hidden","true");let s=R("span");o.append(r,s),e.append(o);let a=()=>{o.dataset.size=n.size??"default",se(s,n.label),s.hidden=!n.label,o.setAttribute("aria-label",n.label??"Loading")};return a(),{update:(c)=>{n={...n,...c},a()},dispose:()=>{o.remove()}}};var fa=I(()=>{xe();Re()});var es=(e,t)=>{te(ee);let n=t,o=R("div","oc-sdk oc-sdk-banner"),r=R("div","oc-sdk-banner-text"),s=R("div","oc-sdk-banner-title"),a=R("div","oc-sdk-banner-body"),c=R("div","oc-sdk-banner-action");r.append(s,a),o.append(r,c),e.append(o);let p=null,m=()=>{if(o.dataset.tone=n.tone,o.setAttribute("role",n.tone==="error"||n.tone==="warning"?"alert":"status"),se(s,n.title),se(a,n.body),a.hidden=!n.body,c.hidden=!n.action,!n.action){p?.dispose(),p=null;return}let d={label:n.action.label,onClick:n.action.onClick};if(p)p.update(d);else p=at(c,{...d,variant:"outline",size:"xs"})};return m(),{update:(d)=>{n={...n,...d},m()},dispose:()=>{p?.dispose(),p=null,o.remove()}}};var ma=I(()=>{an();xe();Re()});var _a=I(()=>{xe();Re()});var Ld=(e)=>Number.isFinite(e)?Math.min(100,Math.max(0,Math.floor(e))):0,ts=(e,t)=>{te(ee);let n=t,o=R("div","oc-sdk oc-sdk-progress"),r=R("div","oc-sdk-progress-label"),s=R("span"),a=R("span","oc-sdk-progress-value"),c=R("span"),p=Je("check",14);a.append(p,c),r.append(s,a);let m=R("div","oc-sdk-progress-track");m.setAttribute("role","progressbar"),m.setAttribute("aria-valuemin","0"),m.setAttribute("aria-valuemax","100");let d=R("div","oc-sdk-progress-fill");m.append(d),o.append(r,m),e.append(o);let g=()=>{let _=Ld(n.value);if(cn(d,n.tone),d.style.transform=`scaleX(${_/100})`,m.setAttribute("aria-valuenow",String(_)),n.label)m.setAttribute("aria-label",n.label);else m.removeAttribute("aria-label");se(s,n.label),se(c,`${_}%`);let u=_===100&&(!n.tone||n.tone==="neutral");He(o,"data-done",u?"true":null),p.style.display=u?"":"none",r.hidden=!n.label};return g(),{update:(_)=>{n={...n,..._},g()},dispose:()=>{o.remove()}}};var ha=I(()=>{ao();xe();jt();Re()});var ga=(e)=>e.filter((t)=>!("separator"in t)),Dd=0,ns=(e,t)=>{te(ee);let n=t,o=`oc-sdk-menu-${Dd+=1}`,r=R("div","oc-sdk oc-sdk-menu");e.append(r);let s=R("div","oc-sdk oc-sdk-popup");s.setAttribute("role","menu"),s.tabIndex=-1;let a=null,c=null,p=at(r,{label:n.label,variant:n.variant,size:n.size,onClick:()=>{if(a)_();else u()}}),m=r.querySelector("button");m?.setAttribute("aria-haspopup","menu");let d=(k)=>{c=k,oo(s,s,o,k)},g=()=>{it(s);for(let k of n.items){if("separator"in k){let b=R("div","oc-sdk-separator");b.dataset.labeled="false",s.append(b);continue}s.append(no(o,"menuitem",k,{hover:()=>d(k.id),pick:()=>y(k.id)}))}d(ga(n.items).some((k)=>k.id===c)?c:null)},_=()=>{let k=a;a=null,k?.(),c=null,m?.setAttribute("aria-expanded","false")},u=()=>{if(a||!m)return;g(),a=ro(r,m,s,_),m.setAttribute("aria-expanded","true"),s.focus()},y=(k)=>{_(),m?.focus(),n.onSelect(k)},C=(k)=>{let b=et(k);if(b)k.preventDefault(),d(ct(ga(n.items),c,b));else if(k.key==="Enter"||k.key===" "){if(k.preventDefault(),c)y(c)}else if(k.key==="Escape")k.preventDefault(),_(),m?.focus()},O=(k)=>{if(a&&!(k.relatedTarget instanceof Node&&r.contains(k.relatedTarget)))_()};return s.addEventListener("keydown",C),r.addEventListener("focusout",O),{update:(k)=>{if(n={...n,...k},p.update({label:n.label,variant:n.variant,size:n.size}),a)g()},dispose:()=>{_(),s.removeEventListener("keydown",C),r.removeEventListener("focusout",O),p.dispose(),r.remove()}}};var Sa=I(()=>{an();xe();Wr();Kr();Re()});var Ea=I(()=>{xe();Re()});var os=I(()=>{qi();Re();an();oa();ra();aa();la();da();ao();ua();pa();fa();ma();_a();ha();Sa();Ea()});var rs={};Ls(rs,{host:()=>x,readyNow:()=>$d,useReady:()=>Rt});var x,tt=null,co,$d=()=>tt,Rt=()=>{let[e,t]=A(tt);return he(()=>{if(co.add(t),tt)t(tt);return()=>{co.delete(t)}},[]),e};var Te=I(()=>{Fn();os();Pe();x=yr(),co=new Set;x.onReady((e)=>{tt=e,Ur(e,document.documentElement);for(let t of co)t(e)});x.onItem((e)=>{if(!tt||tt.item===e)return;tt={...tt,item:e};for(let t of co)t(tt)})});var Qe=(e,t=new Date)=>{if(!e)return"";let n=/^\d{4}-\d{2}-\d{2}$/.test(e)?new Date(`${e}T00:00:00`):new Date(e);if(Number.isNaN(n.getTime()))return"";let o=n.getFullYear()===t.getFullYear();return n.toLocaleDateString("en-US",{month:"short",day:"numeric",...o?{}:{year:"numeric"}})},xa=(e,t=new Date)=>{if(!e)return null;let n=new Date(/^\d{4}-\d{2}-\d{2}$/.test(e)?`${e}T00:00:00`:e);if(Number.isNaN(n.getTime()))return null;let o=new Date(t.getFullYear(),t.getMonth(),t.getDate()).getTime();return Math.round((n.getTime()-o)/86400000)},Ia=(e,t=Date.now())=>{if(!e)return"";let n=new Date(e).getTime();if(Number.isNaN(n))return"";let o=Math.max(0,Math.round((t-n)/60000));if(o<1)return"just now";if(o<60)return`${o}m ago`;let r=Math.round(o/60);if(r<24)return`${r}h ago`;let s=Math.round(r/24);if(s<30)return`${s}d ago`;return Qe(e,new Date(t))},Fd,mt=(e,t)=>{if(e===null||e===void 0||t==="notUsed")return null;if(t==="tShirt")return Fd[e]??String(e);return String(e)},lo=(e)=>{let t=e.url.match(/\/-\/merge_requests\/(\d+)/),n=e.url.match(/github\.com\/[^/]+\/[^/]+\/pull\/(\d+)/),o=t?.[1]??n?.[1];if(!o)return null;let r=e.metadata??{},s=String(r.status??r.state??"").toLowerCase(),c=r.draft===!0||r.isDraft===!0||s==="draft"?"draft":s==="merged"?"merged":s==="closed"?"closed":s==="open"||s==="opened"||s==="approved"||s==="reviewing"?"open":null;return{label:`${t?"!":"#"}${o}`,status:c,url:e.url,title:e.title}},Ra=(e,t=Date.now())=>{if(!e)return null;let n=new Date(e).getTime();if(Number.isNaN(n))return null;let o=n<t,r=Math.round(Math.abs(n-t)/60000),s=Math.round(r/60),a=Math.round(s/24),c=r<60?`${Math.max(1,r)}m`:s<24?`${s}h`:a<14?`${a}d`:`${Math.round(a/7)}w`;return{text:o?`-${c}`:c,overdue:o}},wa=(e)=>{let t=Math.abs(e),n=(o)=>String(Math.round(o*10)/10).replace(/\.0$/,"");if(t>=1e6)return`$${n(e/1e6)}M`;if(t>=1000)return`$${n(e/1000)}k`;return`$${Math.round(e)}`},Aa=(e,t=Date.now())=>{let n=e?new Date(e).getTime():NaN;if(Number.isNaN(n))return null;let o=Math.max(0,Math.round((t-n)/60000));if(o<60)return`${Math.max(1,o)}m`;let r=Math.round(o/60);if(r<24)return`${r}h`;let s=Math.round(r/24);return s<14?`${s}d`:`${Math.round(s/7)}w`};var lt=I(()=>{Fd={0:"0",1:"XS",2:"S",3:"M",5:"L",8:"XL",13:"XXL",21:"XXXL"}});var Ht,Xd=30000,as=(e)=>{let t=Ht.get(e);if(!t)t={at:0,listeners:new Set,revision:0},Ht.set(e,t);return t},uo=(e)=>{for(let t of e.listeners)t()},Fe=(e,t,n=!1)=>{let o=as(e);if(o.promise)return o.promise;if(!n&&o.value!==void 0&&Date.now()-o.at<Xd)return Promise.resolve(o.value);let r=o.revision,s=t().then((a)=>{if(o.revision!==r)return o.at=0,o.value;return o.value=a,o.error=void 0,o.at=Date.now(),a},(a)=>{throw o.error=a,a}).finally(()=>{o.promise=void 0,uo(o)});return o.promise=s,uo(o),s},Pa=(e)=>{let t=[];for(let[n,o]of Ht){if(o.value===void 0)continue;let r=e(n,o.value);if(r===o.value)continue;t.push([o,o.value]),o.value=r,o.revision+=1,uo(o)}return()=>{for(let[n,o]of t)n.value=o,n.revision+=1,uo(n)}},wt=(e)=>{let t=Ht.get(e);if(!t)return;if(t.at=0,t.listeners.size>0&&t.fetcher)Fe(e,t.fetcher,!0).catch(()=>{return})},fe=(e)=>{for(let[t,n]of Ht){if(!t.startsWith(e))continue;if(n.at=0,n.listeners.size>0&&n.fetcher)Fe(t,n.fetcher,!0).catch(()=>{return})}},Xe=(e,t)=>{let[,n]=A(0);he(()=>{if(!e)return;let r=as(e);r.fetcher=t;let s=()=>n((a)=>a+1);return r.listeners.add(s),Fe(e,t).catch(()=>{return}),()=>{r.listeners.delete(s)}},[e]),he(()=>{if(!e)return;let r=()=>{if(typeof document<"u"&&document.visibilityState==="hidden")return;let s=as(e);if(Date.now()-s.at<15000||!s.fetcher)return;Fe(e,s.fetcher,!0).catch(()=>{return})};if(typeof window<"u")window.addEventListener("focus",r);if(typeof document<"u")document.addEventListener("visibilitychange",r);return()=>{if(typeof window<"u")window.removeEventListener("focus",r);if(typeof document<"u")document.removeEventListener("visibilitychange",r)}},[e]);let o=e?Ht.get(e):void 0;return{data:o?.value,error:o?.error,loading:Boolean(o?.promise)||e!==null&&o?.value===void 0&&o?.error===void 0,refresh:()=>{if(e)Fe(e,t,!0).catch(()=>{return})}}};var Ze=I(()=>{Pe();Ht=new Map});var Ma=(e,t)=>JSON.stringify({query:e,variables:t});var Ee,F=async(e,t)=>{let n;try{n=await x.request({method:"POST",path:"/graphql",body:Ma(e,t)})}catch(r){if(r instanceof N){if(r.code==="DISCONNECTED"||r.code==="NO_INTEGRATION")throw new Ee("disconnected","Linear is not connected.");throw new Ee("network",r.message||"Could not reach Linear.")}throw new Ee("network",r instanceof Error?r.message:"Could not reach Linear.")}let o;try{o=JSON.parse(n.body)}catch{throw new Ee("network",`Linear answered with status ${n.status}.`)}if(n.status===401)throw new Ee("disconnected","Linear sign-in expired.");if(o.errors?.length){let r=o.errors[0],s=r.extensions?.code==="RATELIMITED"||r.extensions?.type==="ratelimited";throw new Ee(s?"rate-limited":"graphql",r.message)}if(!o.data)throw new Ee("graphql","Linear returned no data.");return o.data};var $e=I(()=>{Fn();Te();Ee=class Ee extends Error{kind;constructor(e,t){super(t);this.kind=e}}});var Ua=`
  query Viewer {
    viewer { id name displayName avatarUrl avatarBackgroundColor email organization { id name urlKey } teams(first: 50) { nodes { id } } }
  }
`,Na=`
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
`,La=`
  query WorkflowStates($after: String) {
    workflowStates(first: 250, after: $after) {
      nodes { id name type color position team { id } }
      pageInfo { hasNextPage endCursor }
    }
  }
`,Da=`
  query TeamPeople($teamId: String!) {
    team(id: $teamId) {
      id
      members(first: 250) { nodes { id name displayName avatarUrl avatarBackgroundColor active } }
      labels(first: 250) { nodes { id name color } }
    }
  }
`,$a=`
  query WorkspaceLabels {
    issueLabels(first: 250) { nodes { id name color team { id } } }
  }
`,Ga=`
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
`,Ba=`
  query ProjectMilestones($projectId: String!) {
    project(id: $projectId) {
      id
      projectMilestones(first: 250) { nodes { id name sortOrder } }
    }
  }
`,ja=`
  query IssueFavorite($id: String!) {
    issue(id: $id) { id favorite { id } }
  }
`,nt=`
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
`,Wd=(e)=>`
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
`,Ft=`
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
`,Ha=`
  query BlockStates($teamIds: [ID!]) {
    workflowStates(first: 100, filter: { team: { id: { in: $teamIds } }, type: { eq: "started" } }) {
      nodes { id position team { id } }
    }
  }
`,Fa=`
  query TeamCycles($teamId: String!, $minNumber: Float!) {
    team(id: $teamId) {
      id key name
      cycles(first: 25, filter: { number: { gte: $minNumber } }) { nodes { id number name startsAt endsAt progress isActive isFuture isPast completedAt } }
    }
  }
`,Va=`
  query SearchDocuments($term: String!) {
    searchDocuments(term: $term, first: 20) { nodes { id title url updatedAt project { id name } } }
  }
`,Xa=`
  query Document($id: String!) {
    document(id: $id) { id title content url updatedAt project { id name } creator { id name displayName avatarUrl avatarBackgroundColor } }
  }
`,Wa=`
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
`,dn=`
  mutation IssueRelationCreate($input: IssueRelationCreateInput!) {
    issueRelationCreate(input: $input) { success }
  }
`,Ka=`
  mutation IssueRelationDelete($id: String!) {
    issueRelationDelete(id: $id) { success }
  }
`,za=`
  mutation DocumentCreate($input: DocumentCreateInput!) {
    documentCreate(input: $input) { success document { id title url updatedAt } }
  }
`,qa=`
  mutation DocumentUpdate($id: String!, $input: DocumentUpdateInput!) {
    documentUpdate(id: $id, input: $input) { success document { id title url updatedAt } }
  }
`,Ya=`
  mutation FavoriteCreate($input: FavoriteCreateInput!) {
    favoriteCreate(input: $input) { success favorite { id } }
  }
`,Ja=`
  mutation FavoriteDelete($id: String!) {
    favoriteDelete(id: $id) { success }
  }
`,Qa=`
  mutation IssueReminder($id: String!, $reminderAt: DateTime!) {
    issueReminder(id: $id, reminderAt: $reminderAt) { success }
  }
`,Za=`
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
`,ec=(e)=>`
  mutation NotificationsMarkRead($readAt: DateTime!) {
    ${e.map((t,n)=>`n${n}: notificationUpdate(id: ${JSON.stringify(t)}, input: { readAt: $readAt }) { success }`).join(`
    `)}
  }
`,By;var Ge=I(()=>{By={VIEWER:`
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
`,ISSUES_BY_IDENTIFIER:Wd(["ENG-1","ENG-2"]),ISSUES_BY_KEYS:`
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
`,NOTIFICATIONS_MARK_READ:ec(["n1","n2"])}});var Kd=5,un=null,tc,nc=(e)=>{for(let[t,n]of e)tc.set(t,n)},oc=(e,t)=>{let n=tc.get(t);if(n!==void 0)return n;let o=un?.statesByTeam.get(e)?.filter((s)=>s.type==="started")??[],r=o.findIndex((s)=>s.id===t);return r<0?0.5:(r+1)/(o.length+1)},rc=()=>un?.viewer.id??null,sc=(e)=>un?.teamsById.get(e)?.issueEstimationType,zd=async()=>{let e=new Map,t=null;for(let n=0;n<Kd;n+=1){let o=await F(La,{after:t});for(let{team:r,...s}of o.workflowStates.nodes){let a=e.get(r.id)??[];a.push(s),e.set(r.id,a)}if(!o.workflowStates.pageInfo.hasNextPage)break;t=o.workflowStates.pageInfo.endCursor}for(let n of e.values())n.sort((o,r)=>o.position-r.position);return e},qd=async()=>{let[e,t,n]=await Promise.all([F(Ua).then((o)=>o.viewer),F(Na).then((o)=>o.teams.nodes),zd()]);return t.sort((o,r)=>o.name.localeCompare(r.name)),un={viewer:e,teams:t,teamsById:new Map(t.map((o)=>[o.id,o])),myTeamIds:new Set(e.teams?.nodes.map((o)=>o.id)??[]),statesByTeam:n},un},Yd="workspace",ic=()=>Xe(Yd,qd);var Vt=I(()=>{Ze();$e();Ge();tc=new Map});var hc=()=>{};async function Me(e,t,n,o={}){let r=o.name??"extension",s={};for(let[a,c]of Object.entries(o.query??{}))if(c)s[a]=c;try{let a=await e.serviceRequest({method:t,path:n,...Object.keys(s).length?{query:s}:{},...o.body!==void 0?{body:JSON.stringify(o.body)}:{}}),c;try{c=JSON.parse(a.body)}catch{return{ok:!1,error:`The ${r} service answered something unreadable.`,code:"failed"}}if(a.status>=400&&c.ok===void 0)return{ok:!1,error:String(c.message??`Error ${a.status}`),code:"failed"};return c}catch(a){let c=a.code;if(c==="NO_SERVICE")return{ok:!1,error:`Approve the ${r} service in Settings > Extensions.`,code:"failed"};if(c==="SERVICE_FAILED")return{ok:!1,error:`The ${r} service did not start. Try again.`,code:"failed"};return{ok:!1,error:a instanceof Error?a.message:`Could not reach the ${r} service.`,code:"failed"}}}async function z(e,t,n,o={}){try{await e.toast({kind:t,message:n,...o.dismiss?{dismiss:!0}:{}})}catch{}}var We=I(()=>{hc()});var Ec=()=>{};var yc,mo=(e,t)=>yc.indexOf(e.type)-yc.indexOf(t.type)||e.position-t.position,_o;var ho=I(()=>{Ec();yc=["triage","backlog","unstarted","started","completed","canceled","duplicate"],_o=["No priority","Urgent","High","Medium","Low"]});var xc=(e)=>[...e??[]].sort(mo),us=(e)=>xc(e).filter((t)=>t.type==="started"||t.type==="unstarted"&&/plan/i.test(t.name)),So=(e,t,n)=>{if(["completed","canceled","duplicate"].includes(e.state.type))return null;let o=us(t);if(e.state.type==="started"||o.some((r)=>r.id===e.state.id))return null;return Ic(o.filter((r)=>r.type==="started"),n,o)},Ic=(e,t,n=e)=>{let o=t?.trim().toLowerCase();return(o?n.find((r)=>r.name.trim().toLowerCase()===o):void 0)??e.find((r)=>/^in progress$/i.test(r.name.trim()))??e.find((r)=>/progress|doing|working|development|started/i.test(r.name))??e.find((r)=>!/block|hold|pause|wait|stuck/i.test(r.name))??e[0]??null},Rc=(e)=>/plan/i.test(e.name),wc=(e)=>xc(e).filter((t)=>t.type==="started"&&!Rc(t)),ps=(e,t,n)=>{if(["completed","canceled","duplicate"].includes(e.state.type))return null;if(e.state.type==="started"&&!Rc(e.state))return null;return Ic(wc(t),n)},fs=(e,t,n)=>{if(["completed","canceled","duplicate"].includes(e.state.type))return null;let o=us(t);if(e.state.type==="started"||o.some((r)=>r.id===e.state.id))return null;return o.find((r)=>/plan/i.test(r.name))??So(e,t,n)},Ac=(e,t,n,o)=>{let r=e==="build"?wc(n):us(n),s=e==="build"?ps(t,n,o):e==="plan"?fs(t,n,o):So(t,n,o),a=s??r.find((c)=>c.id===t.state.id)??null;return{options:r,target:a,moves:s!==null}},du,ms=(e)=>{let t=e?du[e.issueEstimationType]:void 0;if(!t)return[];return[...e.issueEstimationAllowZero?[0]:[],...t.base,...e.issueEstimationExtended?t.extended:[]]},Eo=(e)=>ms({issueEstimationType:e.issueEstimationType??"notUsed",issueEstimationAllowZero:e.issueEstimationAllowZero??!1,issueEstimationExtended:e.issueEstimationExtended??!1}),Cc=(e,t)=>{let n=t.trim().replace(/^refs\/heads\//,"").toLowerCase();if(!n)return null;return e.find((o)=>o.status==="ready"&&o.branch.replace(/^refs\/heads\//,"").toLowerCase()===n)?.directory??null},_s=(e,t)=>t>0?`${e}-${t+1}`:e;var vt=I(()=>{ho();du={exponential:{base:[1,2,4,8,16],extended:[32,64]},fibonacci:{base:[1,2,3,5,8],extended:[13,21]},linear:{base:[1,2,3,4,5],extended:[6,7]},tShirt:{base:[1,2,3,5,8],extended:[13,21]}}});var pn=async(e)=>await Me(x,"POST","/worktree-title",{body:{identifier:e.identifier,title:e.title,...e.directory?{directory:e.directory}:{},...e.sessionId?{sessionId:e.sessionId}:{},...e.force?{force:!0}:{}},name:"Linear+"});var hs=I(()=>{We();Te()});var Ve=(e)=>{let t=e instanceof Error?e.message:String(e);if(e instanceof Ee&&e.kind==="disconnected")return"Linear is not connected. Connect it in OpenChamber, then try again.";if(e instanceof Ee&&e.kind==="rate-limited")return"Linear is limiting requests. Wait a minute, then try again.";if(/scope|permission|forbidden|not authori[sz]ed|access denied/i.test(t))return"Linear refused the change: this connection can read but not write. Reconnect Linear in OpenChamber's settings and allow write access.";return t||"Linear did not save the change."},hu=(e)=>typeof e==="object"&&e!==null&&Array.isArray(e.issues),Dc=(e,t)=>Pa((n,o)=>{if((n.startsWith("issues:")||n.startsWith("view-issues:"))&&hu(o)&&o.issues.some((r)=>r.id===e)){let{description:r,...s}=t;return{...o,issues:o.issues.map((a)=>a.id===e?{...a,...s}:a)}}if(n.startsWith("block:")&&o instanceof Map){let r=!1,s=new Map;for(let[a,c]of o)if(c.id!==e)s.set(a,c);else{let{description:p,...m}=t;s.set(a,{...c,...m}),r=!0}return r?s:o}if(n.startsWith("child-issues:")&&o instanceof Map){let r=!1,s=new Map;for(let[a,c]of o){if(!c.some((d)=>d.id===e)){s.set(a,c);continue}let{description:p,...m}=t;s.set(a,c.map((d)=>d.id===e?{...d,...m}:d)),r=!0}return r?s:o}if(n.startsWith("issue:")&&typeof o==="object"&&o!==null&&o.id===e){let{team:r,...s}=t;return{...o,...s}}return o}),gu=(e)=>{if(!e.issueUpdate.success||!e.issueUpdate.issue)throw new Ee("graphql","Linear did not save the change.");return e.issueUpdate.issue},yo,Su=(e,t)=>{let o=(yo.get(e)??Promise.resolve()).then(t,t),r=o.then(()=>{return},()=>{return});return yo.set(e,r),r.then(()=>{if(yo.get(e)===r)yo.delete(e)}),o},dt=async(e,t)=>{let n=Dc(e.id,t.patch);try{let o=await Su(e.id,async()=>gu(await F(Wa,{id:e.id,input:t.input})));if("projectMilestoneId"in t.input&&(o.projectMilestone?.id??null)!==(t.input.projectMilestoneId??null))throw new Ee("graphql",`Linear did not keep that milestone on ${e.identifier}. It may belong to another project, or the issue's project does not take milestones.`);Dc(e.id,{...o,...t.patch});let r=(s)=>setTimeout(s,1200);if(r(()=>wt(`issue:${e.identifier}`)),"stateId"in t.input)fe("children:");if("projectMilestoneId"in t.input||"projectId"in t.input){let s=()=>{fe("issues:"),fe("view-issues:"),fe("milestone-counts:")};s(),r(s)}if("parentId"in t.input)fe("issues:"),fe("view-issues:"),fe("children:");if(["releaseIds","addedReleaseIds","removedReleaseIds"].some((s)=>(s in t.input)))fe("extras:"),fe("issue-releases:");return o}catch(o){throw n(),o}},$c=async(e)=>{let t=await F(Za,{input:e});if(!t.issueCreate.success||!t.issueCreate.issue)throw new Ee("graphql","Linear did not create the issue.");if(fe("issues:"),fe("view-issues:"),"parentId"in e)fe("children:");return t.issueCreate.issue},To=(e,t)=>{if(!Object.values(e).every((n)=>n.success))throw new Ee("graphql",t)},Gc=async(e,t)=>{let n=await F(za,{input:{issueId:e.id,...t}});if(!n.documentCreate.success)throw new Ee("graphql","Linear did not create the document.");return wt(`issue:${e.identifier}`),n.documentCreate.document},Bc=async(e,t,n)=>{let o=await F(qa,{id:t,input:n});if(!o.documentUpdate.success)throw new Ee("graphql","Linear did not update the document.");return wt(`issue:${e.identifier}`),wt(`document:${t}`),o.documentUpdate.document},Eu=(e,t)=>{wt(`issue:${e.identifier}`),wt(`issue:${t.identifier}`),fe("issues:"),fe("view-issues:")},jc=async(e,t,n)=>{To(await F(Ka,{id:n}),"Linear did not remove the relation."),Eu(e,t)},Hc=async(e)=>{let t=await F(ja,{id:e.id});if(t.issue.favorite)return To(await F(Ja,{id:t.issue.favorite.id}),"Linear did not remove the favorite."),!1;return To(await F(Ya,{input:{issueId:e.id}}),"Linear did not favorite the issue."),!0},Fc=async(e,t)=>{To(await F(Qa,{id:e.id,reminderAt:t}),"Linear did not set the reminder.")};var Xt=I(()=>{Ze();$e();Ge();yo=new Map});var ku,Vc=(e)=>{if(typeof e!=="string")return null;let t=e.trim();if(!ku.test(t))return null;if(t.slice(t.indexOf("-")+1).length>9)return null;return t.toUpperCase()},Wt=(e)=>{let t=typeof e==="string"?e:Array.isArray(e)?e.filter((s)=>typeof s==="string").join(","):"",n=[],o=[],r=0;for(let s of t.split(/[,;\s]+/)){if(!s)continue;let a=Vc(s);if(!a){if(o.length<3&&!o.includes(s.slice(0,24)))o.push(s.slice(0,24));continue}if(n.includes(a))continue;if(n.length>=25)r+=1;else n.push(a)}return{ids:n,skipped:o,cut:r}},Xc=(e,t)=>{if(typeof e!=="string")return"";let n=e.replace(/\s+/g," ").trim();return n.length>t?`${n.slice(0,t-3).trimEnd()}...`:n},Wc=(e)=>Xc(e,160),Kc=(e)=>Xc(e,400),Kt=(e)=>{let t=new Map;for(let n of e){let[o,r]=n.split("-"),s=t.get(o)??[];s.push(Number(r)),t.set(o,s)}return{or:[...t].map(([n,o])=>({and:[{team:{key:{eqIgnoreCase:n}}},{number:{in:o}}]}))}},zc=(e)=>{let t=new Map;for(let o of e){let r=t.get(o.team.id)??[];r.push(o),t.set(o.team.id,r)}let n=new Map;for(let o of t.values())o.sort((r,s)=>r.position-s.position),o.forEach((r,s)=>n.set(r.id,(s+1)/(o.length+1)));return n},qc=(e)=>`${e.identifier} ${e.title}`.slice(0,1900),gs=(e)=>{let t=e?.trim().split(/\s+/,1)[0];return Vc(t)};var Pt=I(()=>{ku=/^[A-Za-z]{1,7}-\d+$/});var xu,Yc=(e)=>{if(!e)return[];let t=[];for(let n of e.items??[]){let o=n.data?.identifier,r=typeof o==="string"?o.toUpperCase():"";if(r&&!t.includes(r))t.push(r)}return t},Jc=(e)=>{if(!e)return[];let t=[],n=(r)=>{let s=r?.toUpperCase();if(s&&!t.includes(s))t.push(s)},o=[...e.links??[]].sort((r,s)=>(s.linkedAt??0)-(r.linkedAt??0));for(let r of o)n(r.url.match(xu)?.[1]);for(let r of e.items??[]){let s=r.data?.identifier;if(typeof s==="string")n(s)}return t};var Qc=I(()=>{xu=/linear\.app\/[^/\s]+\/issue\/([A-Za-z][A-Za-z0-9]{0,6}-\d+)/i});var Iu="plan",Ru=(e)=>({sessionId:e.id,directory:e.directory,title:e.title,agent:e.agent??null,inWorktree:e.worktree!==null,updatedAt:e.updatedAt}),Zc=(e,t,n=new Set)=>{let o=t.toUpperCase(),r=(a)=>(a.agent===Iu?0:2)+(a.inWorktree?0:1),s=(a)=>{let c=Yc(a);return c.length>0?c.includes(o):Jc(a).includes(o)};return e.filter((a)=>a.archivedAt===null&&a.parentId===null&&(n.has(a.id)||s(a))).map(Ru).sort((a,c)=>r(a)-r(c)||c.updatedAt-a.updatedAt)[0]??null},wu,Au=1e5,el=(e)=>e.replace(/^\s*#[ \t]+[^\n]*\n+/,""),tl=(e,t,n)=>{let o=el(t.trim()).trim(),r=n?`${o}

**Full plan:** [Read the full plan document](${n})`:o,s=(e??"").replace(wu,"").trimEnd(),a=`---
## Plan

${r}`,c=s?`${s}

${a}`:a;return c.length>Au?null:c},ko=6500,nl=(e)=>e.length>ko,Cu=(e)=>{if(e.length<=ko)return e;let t=e.slice(0,ko-1),n=t.lastIndexOf(`

`),o=t.lastIndexOf(" "),r=n>ko/2?n:o;return`${t.slice(0,r>0?r:t.length).trimEnd()}…`},ol=(e)=>Cu(el(e.trim()).trim()),rl=(e,t=6,n=420)=>{let o=e.trim().split(`
`).filter((r)=>r.trim()).slice(0,t).join(`
`);return o.length>n?`${o.slice(0,n).trimEnd()}...`:o},sl="The last reply in that session is not a plan. Ask the session to repeat the final plan in full, then try again.";var xo=I(()=>{Qc();wu=/\n*(?:^|\n)---\n+(?:## Plan|\*\*Plan from OpenChamber session:[^\n]*)\n[\s\S]*$/});var Nb,Ou=(e,t)=>typeof e==="string"?e.replace(/\s+/g," ").trim().slice(0,t):"",Ss=(e,t)=>{if(e===null||t.length===0)return null;let n=t[0];for(let o of t)if(Math.abs(o-e)<Math.abs(n-e)||Math.abs(o-e)===Math.abs(n-e)&&o>n)n=o;return n},il=(e,t)=>{if(e.length===0)return'This team does not use estimates: leave "estimate" out.';return`Estimates on this team, written as the number: ${e.map((o)=>{let r=t(o);return r&&r!==String(o)?`${r} = ${o}`:String(o)}).join(", ")}.`},al=(e,t,n)=>[e.description,e.repository?`Target repository: \`${e.repository}\``:"",e.acceptance?`## Acceptance criteria

${e.acceptance}`:"",`Split out of ${t} by the plan in "${Ou(n,120)}". Created by Linear+.`].filter(Boolean).join(`

---

`),Es=(e)=>{if(typeof e!=="object"||e===null)return!1;let t=e;return["sessionId","identifier","directory","sessionTitle","state"].every((n)=>typeof t[n]==="string")&&typeof t.extras==="object"&&t.extras!==null&&Array.isArray(t.extras.issues)};var Io=I(()=>{Nb=new RegExp("```linear-plan[^\\n]*\\n([\\s\\S]*?)```","g")});var Db,cl=(e)=>{if(typeof e!=="object"||e===null)return!1;let t=e;return(t.recommendation==="workflow"||t.recommendation==="single"||t.recommendation==="lead")&&typeof t.reason==="string"&&Array.isArray(t.units)&&t.units.every((n)=>typeof n==="string")},ll=(e)=>e.recommendation==="workflow"?"Workflow recommended":e.recommendation==="lead"?"Lead sessions recommended":"Single build recommended";var ys=I(()=>{Db=new RegExp("```linear-workflow[^\\n]*\\n([\\s\\S]*?)```","g")});var vu,_n=(e)=>{let t=[`${e.identifier}: ${e.title}`,`Status: ${e.state.name}. Priority: ${vu[e.priority]}. Team: ${e.team.name}.`,e.project?`Project: ${e.project.name}.`:"",e.assignee?`Assignee: ${e.assignee.name}.`:"",`Link: ${e.url}`,`Branch: ${e.branchName}`,"",e.description?.trim()??""],n=e.comments.nodes.slice(-5).map((r)=>`${r.user?.name??"Someone"} (${Qe(r.createdAt)}): ${r.body}`),o=[...t,...n.length?["","Latest comments:",...n]:[]].filter((r,s,a)=>r||a[s-1]).join(`
`);return o.length>15000?`${o.slice(0,15000)}
[cut]`:o};var Ts=I(()=>{lt();vu=["No priority","Urgent","High","Medium","Low"]});var ks={};Ls(ks,{parseRemoteUrl:()=>dl,repoFromChangeUrl:()=>bs,repoFromConfig:()=>Pu});var dl=(e)=>{let t=e.trim().replace(/\.git$/,"").replace(/\/+$/,""),n=t.match(/^[^@/\s]+@([^:/\s]+):(?!\d+\/)(.+)$/);if(n)return{host:n[1].toLowerCase(),path:n[2]};let o=t.match(/^[a-z+]+:\/\/(?:[^@/]+@)?([^:/]+)(?::\d+)?\/(.+)$/i);if(o)return{host:o[1].toLowerCase(),path:o[2]};return null},Pu=(e)=>{if(!e)return null;let t=e.match(/\[remote "origin"\][^[]*?^\s*url\s*=\s*(\S+)/m)?.[1],n=e.match(/^\s*url\s*=\s*(\S+)/m)?.[1],o=t??n;return o?dl(o):null},bs=(e)=>{let t=e.match(/^https?:\/\/([^/]+)\/(.+?)\/-\/merge_requests\/\d+/i);if(t)return{host:t[1].toLowerCase(),path:t[2]};let n=e.match(/^https?:\/\/([^/]+)\/([^/]+\/[^/]+)\/pull\/\d+/i);if(n)return{host:n[1].toLowerCase(),path:n[2]};return null};var Ro=()=>{};var Mu,Uu,zt=(e)=>{let t=bs(e);if(t)return t;try{let n=new URL(e),o=n.hostname.toLowerCase(),r=n.pathname.replace(/^\/+|\/+$/g,"").replace(/\.git$/,"");if(/^api\/v\d+\/projects\/\d+/i.test(r)||/\/packages\//i.test(r)||/[()\[\]{}<>]/.test(r))return null;if(o==="gitlab.com"){let s=r.indexOf("/-/");if(s>=0)r=r.slice(0,s);return r.split("/").length>=2?{host:o,path:r}:null}if(o==="github.com"){let s=r.split("/");return s.length>=2?{host:o,path:s.slice(0,2).join("/")}:null}}catch{return null}return null},wo=(e)=>`${e.host}/${e.path}`,Nu=(e)=>{let t=new Map;for(let n of e.attachments?.nodes??[]){let o=zt(n.url);if(o)t.set(wo(o),o)}return[...t.values()]},Lu=(e,t)=>{let n=[];for(let o of e.matchAll(Mu)){let r=o[1].toUpperCase();if(r!==t.toUpperCase()&&!n.includes(r))n.push(r);if(n.length>=25)break}return n},xs=async(e,t)=>{if(Uu.test(e))return e;let n=Lu(e,t.identifier);if(!n.length)return e;let o=await F(Ft,{filter:Kt(n)}),r=new Map;for(let m of[...t.links?.nodes??[],...t.attachments?.nodes??[]]){let d=zt(m.url);if(d)r.set(wo(d),d)}let s=n.flatMap((m)=>{let d=o.issues.nodes.find((_)=>_.identifier.toUpperCase()===m);if(!d)return[];let g=Nu(d).filter((_)=>!r.has(wo(_)));return g.length?[{issue:d,repositories:g}]:[]});if(!s.length)return e;let a=["## Related repositories","",...s.map(({issue:m,repositories:d})=>`- [${m.identifier}](${m.url}): ${d.map((g)=>`\`${wo(g)}\``).join(", ")}`)].join(`
`),c=e.trim(),p=c.indexOf(`
`);if(/^#[ \t]+/.test(c)&&p>0)return`${c.slice(0,p)}

${a}

${c.slice(p).trimStart()}`;return`${a}

${c}`};var Is=I(()=>{Pt();Ro();$e();Ge();Mu=/(?:^|[^A-Za-z0-9])([A-Za-z][A-Za-z0-9]{0,6}-\d{1,9})(?![A-Za-z0-9])/g,Uu=/^## Related repositories$/m});var ul=()=>{};var Mt=async(e)=>{try{let t=await x.storage.get(e);return t===void 0||t===null?null:t}catch{return null}},pl=async(e,t)=>{try{return await x.storage.set(e,t),!0}catch{return!1}},fl=async(e)=>{let t=await Mt(`repo:${e}`);return t&&typeof t.host==="string"&&typeof t.path==="string"?t:null},ml=async(e,t)=>{let n=await fl(e);if(n?.host!==t.host||n.path!==t.path)await pl(`repo:${e}`,t)},Du,_l=async(e)=>{let t=await Mt(`scope:${e.toUpperCase()}`);if(!t)return Du;let n=(r)=>Array.isArray(r)?r.filter((s)=>typeof s==="string").slice(0,25):[],o=Array.isArray(t.added)?t.added.filter((r)=>typeof r==="object"&&r!==null&&typeof r.host==="string"&&typeof r.path==="string").slice(0,12):[];return{confirmed:n(t.confirmed),removed:n(t.removed),added:o}},Rs=async(e)=>{let t=await Mt(`prepared:${e.toUpperCase()}`);return t&&typeof t.directory==="string"&&t.directory.startsWith("/")&&typeof t.sessionId==="string"&&t.sessionId?{directory:t.directory,sessionId:t.sessionId}:null},Ao=async(e)=>{try{await x.storage.delete(`prepared:${e.toUpperCase()}`)}catch{}},hn=async()=>await Mt("pref:start-moves")!==!1,hl=async()=>await Mt("pref:assign-me")===!0,Co=async()=>await Mt("pref:lead-mode")===!0,gn=async(e)=>{let t=await Mt(`pref:start-state:${e}`);return typeof t==="string"?t:null},Sn=(e,t)=>pl(`pref:start-state:${e}`,t);var St=I(()=>{We();Te();Du={confirmed:[],removed:[],added:[]}});var $u=30000,Oo=null,En=null,Sl=async(e=!1)=>{if(!e&&Oo&&Date.now()-Oo.at<$u)return Oo.value;if(En)return En;return En=(async()=>{let[{host:t,readyNow:n},o,{repoFromConfig:r}]=await Promise.all([Promise.resolve().then(() => (Te(),rs)),Promise.resolve().then(() => (St(),{})),Promise.resolve().then(() => (Ro(),ks))]),s=(await t.listProjects())?.projects??[],a=n()?.directory??null,c=[],p=await Promise.all(s.map(async(m)=>{let d=await fl(`p:${m.id}`).catch(()=>null);if(!d&&a===m.directory){let g=await t.readFile(".git/config").then((_)=>_?.content??null,()=>null);if(d=r(g),d)await ml(`p:${m.id}`,d).catch(()=>{return})}if(!d)c.push({id:m.id,directory:m.directory});return{id:m.id,name:m.name,directory:m.directory,repository:d?`${d.host}/${d.path}`:null}}));if(c.length&&Date.now()-gl>Gu)gl=Date.now(),ju(c.slice(0,Bu));return p})().then((t)=>(Oo={at:Date.now(),value:t},t)).finally(()=>{En=null}),En},Gu=60000,Bu=12,gl=0,ju=async(e)=>{let[{host:t},n,{parseRemoteUrl:o}]=await Promise.all([Promise.resolve().then(() => (Te(),rs)),Promise.resolve().then(() => (St(),{})),Promise.resolve().then(() => (Ro(),ks))]);for(let r of e){let s,a=await Promise.race([Me(t,"POST","/repo-remote",{body:{directory:r.directory},name:"Linear+"}).catch(()=>null),new Promise((m)=>{s=setTimeout(()=>m(null),3000)})]).finally(()=>clearTimeout(s)),c=a&&a.ok!==!1&&typeof a.url==="string"?a.url:null,p=c?o(c):null;if(p)await ml(`p:${r.id}`,p).catch(()=>{return})}};var El=I(()=>{We();lt();Ge();ul()});var yl=(e)=>`issue-planning:${e.id}:${e.updatedAt}`,Cs=(e)=>`${e.host}/${e.path}`,Hu=(e)=>{let t=e.trim().replace(/[),.;:!?\][(){}]+$/g,"");if(!t)return null;return zt(/^https?:\/\//i.test(t)?t:`https://${t}`)},ws=(e)=>{let t=new Map,n=e.match(/https?:\/\/[^\s<>"'`]+|(?:gitlab|github)\.com\/[^\s<>"'`]+/gi)??[];for(let o of n){let r=Hu(o);if(r)t.set(Cs(r),r)}return[...t.values()]},Fu=(e,t)=>{if(!t)return!1;let n=t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");return new RegExp(`(?:^|[^A-Za-z0-9_-])${n}(?![A-Za-z0-9_-])`,"i").test(e)},Ut=(e,t,n,o)=>{let r=Cs(t),s=e.get(r);if(!s){e.set(r,{...t,name:r,confirmed:n,sources:[o]});return}if(s.confirmed||=n,!s.sources.some((a)=>a.label===o.label&&a.url===o.url))s.sources.push(o)},Vu=(e)=>{let t=new Set;if(e.parent)t.add(e.parent.identifier.toUpperCase());for(let n of e.children.nodes)t.add(n.identifier.toUpperCase());for(let n of e.relations.nodes)t.add(n.relatedIssue.identifier.toUpperCase());for(let n of e.inverseRelations.nodes)t.add(n.issue.identifier.toUpperCase());return t.delete(e.identifier.toUpperCase()),[...t].slice(0,25)},As=(e,t)=>{let n=t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");return new RegExp(`(?:^|[^A-Za-z0-9])${n}(?![A-Za-z0-9])`,"i").test(e)},Xu=(e)=>/(?:^|[^A-Za-z0-9])([A-Za-z][A-Za-z0-9]{0,6}-\d{1,9})(?![A-Za-z0-9])/.exec(e.title)?.[1]?.toUpperCase()??null,Wu=(e,t,n)=>{let o=Xu(t);if(o){if(e.relations.nodes.some((s)=>s.type==="blocks"&&s.relatedIssue.identifier.toUpperCase()===o))return"Downstream dependent";if(e.inverseRelations.nodes.some((s)=>s.type==="blocks"&&s.issue.identifier.toUpperCase()===o))return"Prerequisite";if(e.relations.nodes.some((s)=>s.relatedIssue.identifier.toUpperCase()===o)||e.inverseRelations.nodes.some((s)=>s.issue.identifier.toUpperCase()===o))return"Related issue plan"}let r=n.split(`
`).find((s)=>As(s,e.identifier)&&/blocker|depends on|blocked by/i.test(s));if(r&&/blocker|depends on/i.test(r))return"Downstream dependent";return"Mentions this issue"},Ku=async(e)=>{let t=new Set((e.documents?.nodes??[]).map((s)=>s.id)),o=((await F(Va,{term:e.identifier}).catch(()=>null))?.searchDocuments.nodes??[]).filter((s)=>!t.has(s.id)&&/\bplan\b/i.test(s.title)).slice(0,3);return(await Promise.all(o.map(async(s)=>{let a=await F(Xa,{id:s.id}).then((p)=>p.document).catch(()=>null),c=a?.content?.trim()??"";if(!a||!As(s.title,e.identifier)&&!As(c,e.identifier))return null;return{document:a,content:c,relationship:Wu(e,s,c)}}))).filter((s)=>s!==null)},Tl=async(e)=>{let t=new Map;for(let s of[...e.links.nodes,...e.attachments.nodes]){let a=zt(s.url);if(a)Ut(t,a,!0,{label:"Linked to this issue",url:s.url})}for(let s of ws(e.description??""))Ut(t,s,!1,{label:`${e.identifier} description`,url:e.url});for(let s of e.comments.nodes)for(let a of ws(s.body))Ut(t,a,!1,{label:`${e.identifier} comment`,url:s.url});try{await Promise.resolve().then(() => El());let a=await Sl(),c=[e.title,e.description??"",...e.comments.nodes.map((p)=>p.body)].join(`
`);for(let p of a){if(!p.repository)continue;let m=p.repository.indexOf("/");if(m<=0)continue;let d={host:p.repository.slice(0,m),path:p.repository.slice(m+1)};if(Fu(c,d.path.split("/").pop()??""))Ut(t,d,!1,{label:`${e.identifier} text`,url:e.url})}}catch{}let n=Vu(e),o=n.length?await F(Ft,{filter:Kt(n)}).then((s)=>s.issues.nodes).catch(()=>[]):[];for(let s of o)for(let a of s.attachments.nodes){let c=zt(a.url);if(c)Ut(t,c,!1,{label:`${s.identifier} link`,url:a.url})}let r=await Ku(e).catch(()=>[]);for(let s of r)for(let a of ws(s.content))Ut(t,a,!1,{label:s.document.title,url:s.document.url});return{repositories:[...t.values()],relatedPlans:r}},bl=(e,t)=>{let n=new Set(t.confirmed),o=new Set(t.removed),r=new Map;for(let s of e.repositories){if(o.has(s.name))continue;r.set(s.name,{...s,confirmed:s.confirmed||n.has(s.name)})}for(let s of t.added){let a=Cs(s);if(o.has(a))continue;Ut(r,s,!0,{label:"Added by you",url:null}),r.get(a).confirmed=!0}return[...r.values()].sort((s,a)=>Number(a.confirmed)-Number(s.confirmed)).slice(0,12)},kl=(e,t,n)=>{let o=[_n(e)];if(n.length){o.push("","Repository scope:");for(let s of n){let a=s.sources.slice(0,3).map((c)=>c.label).join(", ");o.push(`- ${s.name} (${s.confirmed?"confirmed":"possible"}${a?`; sources: ${a}`:""})`)}}for(let s of t.relatedPlans)o.push("",`Related plan: ${s.document.title}`,`Relationship: ${s.relationship}. Link: ${s.document.url}`,s.content.slice(0,6000));let r=o.join(`
`);return r.length>19000?`${r.slice(0,19000)}
[cut]`:r};var xl=I(()=>{Pt();Ts();$e();Is();Ge()});var Il=async(e,t)=>{let n=await x.startSession({providerId:"linear-dashboard",id:e.identifier,title:e.title,url:e.url,kind:"issue",text:_n(e),data:{issueId:e.id,identifier:e.identifier},worktree:t.existing?{kind:"existing",directory:t.existing}:t.worktree?{kind:"new",name:t.branch??e.branchName}:!1,navigation:"preserve"}),o=t.worktree&&!t.existing?n.worktree?.directory??null:null;if(n.sessionId===null){if(o)await pn({identifier:e.identifier,title:e.title,directory:o,force:!0});return{started:!1,directory:n.directory}}if(o)await pn({identifier:e.identifier,title:e.title,directory:o,sessionId:n.sessionId,force:!0});let r=t.state??So(e,e.team.states.nodes),{moved:s,moveError:a}=await Rl(e,r,t.move);return{started:!0,sessionId:n.sessionId,target:r,moved:s,moveError:a}},Rl=async(e,t,n)=>{let o=!1,r=null;if(n&&t)try{await dt(e,{input:{stateId:t.id},patch:{state:t}}),o=!0}catch(s){r=Ve(s)}return{moved:o,moveError:r}},wl=async(e,t)=>{let n=t.lead??await Co().catch(()=>!1),o=await Promise.all([Fe(yl(e),()=>Tl(e)),_l(e.identifier)]).then(([d,g])=>{let _=bl(d,g);return{context:kl(e,d,_),repositories:_.map((u)=>({name:u.name,confirmed:u.confirmed}))}}).catch(()=>({context:_n(e),repositories:[]})),r=t.existing??null,s=n?t.existingSession??null:null;if(!r){let d=await x.startSession({providerId:"linear-dashboard",id:e.identifier,title:e.title,url:e.url,kind:"issue",data:{issueId:e.id,identifier:e.identifier},worktree:t.worktree?{kind:"new",name:t.branch??e.branchName}:!1,navigation:"preserve"});if(d.sessionId===null)return{started:!1,directory:d.directory};if(r=d.worktree?.directory??d.directory??t.directoryHint??null,!r)return{started:!1,directory:"",error:"The host did not say which folder the session is in."};if(n)s=d.sessionId}if(n&&!s&&r){let d=await Rs(e.identifier).catch(()=>null);if(d&&yn(d.directory)===yn(r)){let g=await Os(r);if((g?(await x.listSessions(g.id).catch(()=>null))?.sessions??[]:[]).some((u)=>u.id===d.sessionId&&u.archivedAt===null))s=d.sessionId,await Ao(e.identifier);else if(g)await Ao(e.identifier)}}let a;try{let d=il(Eo(e.team),(g)=>mt(g,e.team.issueEstimationType));if(a=(await Cl({identifier:e.identifier,directory:r,issueTitle:e.title,context:o.context,scale:d,repositories:o.repositories,...t.model?{model:t.model}:{},...!n&&t.existingSession?{sessionId:t.existingSession}:{},...n?{lead:s??!0,leadTitle:`${e.identifier} ${e.title}`}:{}})).sessionId,t.existingSession){if((await Rs(e.identifier).catch(()=>null))?.sessionId===t.existingSession)await Ao(e.identifier)}}catch(d){return{started:!1,directory:r,error:d instanceof Error?d.message:String(d),...s?{session:s}:{}}}let c=t.state??fs(e,e.team.states.nodes),{moved:p,moveError:m}=await Rl(e,c,t.move);return{started:!0,sessionId:a,target:c,moved:p,moveError:m}},yn=(e)=>e.replace(/\/+$/,""),Os=async(e)=>{if(!e)return null;try{let t=yn(e),n=(await x.listProjects())?.projects??[],o=n.find((r)=>yn(r.directory)===t);if(o)return o;for(let r of n)if(((await x.listWorktrees(r.id))?.worktrees??[]).some((a)=>yn(a.directory)===t))return r}catch{}return null},Al=async(e,t)=>{try{let n=await Os(e);if(!n)return null;return Cc((await x.listWorktrees(n.id))?.worktrees??[],t)}catch{return null}},vo=async(e)=>{try{await x.openSession(e)}catch{}};var Po=I(()=>{Te();Ts();Tn();lt();vt();Io();xl();Ze();St();Xt();hs()});var zu=15000,Ol,qu=async()=>{let e=(await x.listProjects())?.projects??[],t=Date.now();return(await Promise.all(e.map(async(o)=>{let r=Ol.get(o.id);if(r&&t-r.at<zu)return r.sessions;let s=(await x.listSessions(o.id).catch(()=>null))?.sessions;if(!s)return r?.sessions??[];return Ol.set(o.id,{at:Date.now(),sessions:s}),s}))).flat()},vl=async(e,t)=>{let n=await Yu(t);try{let r=await qu(),s=Zc(r,t,new Set(n.map((a)=>a.sessionId)));if(s)return s}catch{}let o=n[0];return o?{sessionId:o.sessionId,directory:o.sessionDirectory,title:o.title,agent:"plan",inWorktree:!0,updatedAt:o.createdAt}:null},Yu=async(e)=>{let t=await Me(x,"GET","/plans",{query:{identifier:e},name:"Linear+"}),n=t.ok===!1?[]:t.sessions;if(!Array.isArray(n))return[];return n.map((o)=>o).filter((o)=>typeof o.sessionId==="string"&&typeof o.createdAt==="number").map((o)=>({sessionId:o.sessionId,sessionDirectory:typeof o.sessionDirectory==="string"?o.sessionDirectory:typeof o.directory==="string"?o.directory:"",title:typeof o.title==="string"?o.title:`${e} plan`,createdAt:o.createdAt})).filter((o)=>o.sessionDirectory.startsWith("/"))},Pl=async(e)=>{let t=await Me(x,"POST","/handoff",{body:{sessionId:e.source.sessionId,sessionDirectory:e.source.directory,sessionTitle:e.source.title,identifier:e.identifier,issueTitle:e.issueTitle,...e.force?{force:!0}:{},...e.model?{model:e.model}:{},...e.planText?{planText:e.planText}:{}},name:"Linear+"});if(t.ok===!1||typeof t.sessionId!=="string")throw Error(t.error??"The Linear+ service did not start the build.");return{sessionId:t.sessionId,directory:typeof t.directory==="string"?t.directory:e.source.directory}},bn=async(e)=>{let t=await Me(x,"POST","/handoff",{body:{mode:"preview",sessionId:e.source.sessionId,sessionDirectory:e.source.directory,identifier:e.identifier,...e.planText?{planText:e.planText}:{}},name:"Linear+"});if(t.ok===!1||typeof t.plan!=="string")throw Error(t.error??"The Linear+ service could not read the plan.");return{plan:t.plan,postPlan:t.postPlan===!0,earlier:t.earlier===!0,isPlan:t.isPlan!==!1,lead:t.lead===!0,workflow:cl(t.workflow)?t.workflow:null}},Cl=async(e)=>{let{model:t,...n}=e,o=await Me(x,"POST","/plan",{body:t?{...n,model:t}:n,name:"Linear+"});if(o.ok===!1||typeof o.sessionId!=="string")throw Error(o.error??"The Linear+ service did not start the plan.");return{sessionId:o.sessionId,directory:typeof o.directory==="string"?o.directory:e.directory}},Ml=async(e)=>{let t=await Me(x,"GET","/extras",{query:{sessionId:e},name:"Linear+"});return t.ok!==!1&&Es(t.extras)?t.extras:null},Mo=async(e)=>{let t=await Me(x,"POST","/handoffs",{body:e,name:"Linear+"});if(t.ok===!1)return null;if(e.action==="claim-extras"&&t.claimed!==!0)return null;return Es(t.state)?t.state:null};var Tn=I(()=>{We();xo();Te();Io();ys();Po();Ol=new Map});var vs,Hl=async(e,t)=>{if(vs.has(e.sessionId))return null;vs.add(e.sessionId);try{let n=await Mo({sessionId:e.sessionId,action:"claim-extras"});if(!n)return null;let o=n.estimateDone===!0,r=n.estimateSet??null,s=[...n.created??[]],a=(c)=>String(c);try{let c=(await F(nt,{id:n.identifier})).issue,p=c.team.states.nodes.find((_)=>_.type==="backlog")??c.team.states.nodes.find((_)=>_.type==="unstarted"),m=Eo(c.team);if(a=(_)=>mt(_,c.team.issueEstimationType)??String(_),!o){let _=c.estimate===null?Ss(n.extras.estimate,m):null;if(_!==null)await dt(c,{input:{estimate:_},patch:{estimate:_}}),r=_;o=!0}let d=t&&await hl().catch(()=>!1)?t:null;for(let _ of n.extras.issues.slice(s.length)){let u=Ss(_.estimate,m),y=await $c({teamId:c.team.id,title:_.title,description:al(_,c.identifier,n.sessionTitle),...p?{stateId:p.id}:{},...c.project?{projectId:c.project.id}:{},..._.relationship==="child"?{parentId:c.id}:{},...u!==null?{estimate:u}:{},...d?{assigneeId:d}:{}});if(s.push(y.identifier),_.relationship==="blocks")await F(dn,{input:{issueId:y.id,relatedIssueId:c.id,type:"blocks"}});else if(_.relationship==="blockedBy")await F(dn,{input:{issueId:c.id,relatedIssueId:y.id,type:"blocks"}});else if(_.relationship!=="child")await F(dn,{input:{issueId:y.id,relatedIssueId:c.id,type:"related"}})}return{state:await Mo({sessionId:n.sessionId,action:"extras-done",estimateDone:o,estimateSet:r,created:s})??{...n,state:"done",estimateDone:o,estimateSet:r,created:s},label:a}}catch(c){let p=Ve(c);return{state:await Mo({sessionId:n.sessionId,action:"extras-failed",estimateDone:o,estimateSet:r,created:s,error:p})??{...n,state:"failed",estimateDone:o,estimateSet:r,created:s,error:p},label:a}}}finally{vs.delete(e.sessionId)}};var Fl=I(()=>{$e();lt();Tn();vt();Io();Ge();St();Xt();vs=new Set});var kn=async(e,t,n=!1,o)=>{let{plan:r,isPlan:s}=await bn({source:t,identifier:e.identifier,...o?{planText:o}:{}});if(!s&&!n)throw Error(sl);let a=(await F(nt,{id:e.identifier})).issue,c=await xs(r,a).catch(()=>r),p=`${e.identifier} plan: ${a.title}`.slice(0,200),m=a.documents?.nodes.find((u)=>a.description?.includes(u.url))??a.documents?.nodes.find((u)=>u.title===p),d=nl(c)?await(m?Bc(a,m.id,{title:p,content:c}):Gc(a,{title:p,content:c})):null,g=d?ol(c):c,_=tl(a.description,g,d?.url);if(_===null)throw Error(`The description of ${e.identifier} would be too long with the plan in it.`);return await dt(a,{input:{description:_},patch:{description:_}}),{document:d}},Vl=async(e,t,n)=>{let o=!1,r=!1,s=n.planText;try{let g=s??(await bn({source:t,identifier:e.identifier})).plan,_=await xs(g,e);if(_!==g)s=_}catch{}if(n.post){let g=await kn(e,t,n.force,s);o=!0,r=Boolean(g.document)}let a=await Ml(t.sessionId).catch(()=>null);if(a&&a.extras.issues.length===0&&(a.state==="pending"||a.state==="claimed"))await Hl(a,rc()).catch(()=>null);let c=await Pl({source:t,identifier:e.identifier,issueTitle:e.title,force:n.force,...n.model?{model:n.model}:{},...s?{planText:s}:{}}),p=n.state??ps(e,e.team.states.nodes,n.lastState),m=!1,d=null;if(n.move&&p)try{await dt(e,{input:{stateId:p.id},patch:{state:p}}),m=!0}catch(g){d=Ve(g)}return{sessionId:c.sessionId,target:p,moved:m,moveError:d,posted:o,postedDocument:r}};var Ps=I(()=>{xo();Tn();Fl();Is();Vt();$e();vt();Ge();St();Xt()});Fn();on();Pe();Te();Pe();var Gd=(e)=>{if(!e||typeof e!=="object")return!1;let t=Object.getPrototypeOf(e);return t===Object.prototype||t===null},ya=(e)=>JSON.stringify(e,(t,n)=>typeof n==="function"?"[fn]":n),Bd=(e,t)=>{let n=e;for(let o of t){if(n===null||n===void 0)return;n=n[o]}return n},ss=(e,t)=>{let n=(o,r)=>{if(typeof o==="function")return(...s)=>{let a=Bd(t.current,r);return typeof a==="function"?a(...s):void 0};if(Array.isArray(o))return o.map((s,a)=>n(s,[...r,a]));if(Gd(o))return Object.fromEntries(Object.entries(o).map(([s,a])=>[s,n(a,[...r,s])]));return o};return n(e,[])};on();on();var jd=Symbol.for("pv"),Hd=0;function i(e,t,n,o,r,s){t||(t={});var a,c,p=t;if("ref"in p&&typeof e!="function")for(c in p={},t)c=="ref"?a=t[c]:p[c]=t[c];var m={type:e,props:p,key:n,ref:a,__k:null,__:null,__b:0,__e:null,__c:null,constructor:jd,__v:--Hd,__i:-1,__u:0};return(r||s)&&(m.__source=r,m.__self=s),Q.vnode&&Q.vnode(m),m}var is=(...e)=>e.filter(Boolean).join(" ");var be=({children:e,class:t})=>i("span",{class:is("sui-chip",t),children:e},void 0,!1,void 0,this),Ta=({children:e,onClick:t,pressed:n,class:o})=>t?i("button",{type:"button",class:is("sui-card",o),"aria-pressed":n,onClick:t,children:e},void 0,!1,void 0,this):i("div",{class:is("sui-card sui-card--static",o),children:e},void 0,!1,void 0,this);var ln=({title:e,children:t})=>i("div",{class:"sui-section",children:[e&&i("h3",{class:"sui-section-title",children:e},void 0,!1,void 0,this),t]},void 0,!0,void 0,this),ba=({items:e})=>i("dl",{class:"sui-kv",children:e.flatMap(([t,n])=>[i("dt",{children:t},void 0,!1,void 0,this),i("dd",{children:n},void 0,!1,void 0,this)])},void 0,!1,void 0,this),ka=(e,t)=>{let n=Ne(null),o=Ne(null),r=Ne(t);r.current=t;let s=ya(t),a=Ne(!1);he(()=>{if(!n.current)return;return o.current=e(n.current,ss(r.current,r)),a.current=!0,()=>{o.current?.dispose(),o.current=null,a.current=!1}},[]);let c=Ne(s);return he(()=>{if(!a.current||c.current===s)return;c.current=s,o.current?.update(ss(r.current,r))},[s]),n};Pe();lt();Pe();var Ca=(e)=>{let t=e.trim().toLowerCase(),n=t.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/);if(n){let r=n[1].length===3?n[1].split("").map((s)=>s+s).join(""):n[1];return[parseInt(r.slice(0,2),16),parseInt(r.slice(2,4),16),parseInt(r.slice(4,6),16)]}let o=t.match(/^rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/);return o?[Number(o[1]),Number(o[2]),Number(o[3])]:null},Oa=([e,t,n])=>{let o=(r)=>{let s=r/255;return s<=0.03928?s/12.92:((s+0.055)/1.055)**2.4};return 0.2126*o(e)+0.7152*o(t)+0.0722*o(n)},Vd=(e,t)=>{let[n,o]=[Oa(e),Oa(t)].sort((r,s)=>s-r);return(n+0.05)/(o+0.05)};var va=(e,t)=>{let n=Ca(e),o=Ca(t);if(!n||!o||Vd(n,o)>=1.8)return e;return`color-mix(in srgb, ${e} 45%, var(--oc-fg))`};Vt();var ac=()=>typeof document>"u"?"":getComputedStyle(document.documentElement).getPropertyValue("--oc-bg"),Jd=(e)=>{if(e>=0.999)return"M7 3.2a3.8 3.8 0 1 1 0 7.6a3.8 3.8 0 1 1 0-7.6z";let t=e*Math.PI*2,n=7+3.8*Math.sin(t),o=7-3.8*Math.cos(t);return`M7 7L7 3.2A3.8 3.8 0 ${e>0.5?1:0} 1 ${n.toFixed(2)} ${o.toFixed(2)}z`},At=({type:e,color:t,size:n=14,fill:o,teamId:r,stateId:s})=>{let a=t||"currentColor",c=sn(()=>va(a,ac()),[a,ac()]),p={width:n,height:n,viewBox:"0 0 14 14","aria-hidden":!0,style:{flex:"none"}};switch(e){case"triage":return i("svg",{...p,children:[i("circle",{cx:"7",cy:"7",r:"6.25",fill:c},void 0,!1,void 0,this),i("path",{d:"M3.9 7h6.2M5.3 5.5 3.8 7l1.5 1.5M8.7 5.5 10.2 7 8.7 8.5",fill:"none",stroke:"var(--oc-bg)","stroke-width":"1.2","stroke-linecap":"round","stroke-linejoin":"round"},void 0,!1,void 0,this)]},void 0,!0,void 0,this);case"backlog":return i("svg",{...p,children:i("circle",{cx:"7",cy:"7",r:"5.5",fill:"none",stroke:c,"stroke-width":"1.5","stroke-dasharray":"1.2 2.1","stroke-linecap":"round"},void 0,!1,void 0,this)},void 0,!1,void 0,this);case"unstarted":return i("svg",{...p,children:i("circle",{cx:"7",cy:"7",r:"5.5",fill:"none",stroke:c,"stroke-width":"1.5"},void 0,!1,void 0,this)},void 0,!1,void 0,this);case"started":{let m=o??(r&&s?oc(r,s):0.5);return i("svg",{...p,children:[i("circle",{cx:"7",cy:"7",r:"5.5",fill:"none",stroke:c,"stroke-width":"1.5"},void 0,!1,void 0,this),i("path",{d:Jd(m),fill:c},void 0,!1,void 0,this)]},void 0,!0,void 0,this)}case"completed":return i("svg",{...p,children:[i("circle",{cx:"7",cy:"7",r:"6.25",fill:c},void 0,!1,void 0,this),i("path",{d:"M4.3 7.2l1.9 1.9 3.5-3.7",fill:"none",stroke:"var(--oc-bg)","stroke-width":"1.5","stroke-linecap":"round","stroke-linejoin":"round"},void 0,!1,void 0,this)]},void 0,!0,void 0,this);case"canceled":case"duplicate":return i("svg",{...p,children:[i("circle",{cx:"7",cy:"7",r:"6.25",fill:c},void 0,!1,void 0,this),i("path",{d:"M4.8 4.8l4.4 4.4M9.2 4.8L4.8 9.2",fill:"none",stroke:"var(--oc-bg)","stroke-width":"1.5","stroke-linecap":"round"},void 0,!1,void 0,this)]},void 0,!0,void 0,this)}},Ct=({priority:e,size:t=14})=>{let n={width:t,height:t,viewBox:"0 0 14 14","aria-hidden":!0,style:{flex:"none"}};if(e===1)return i("svg",{...n,children:[i("rect",{x:"1.5",y:"1.5",width:"11",height:"11",rx:"2.5",fill:"var(--oc-warning)"},void 0,!1,void 0,this),i("path",{d:"M7 4v3.6M7 9.4v.2",stroke:"var(--oc-bg)","stroke-width":"1.6","stroke-linecap":"round"},void 0,!1,void 0,this)]},void 0,!0,void 0,this);if(e>=2&&e<=4){let o=5-e;return i("svg",{...n,children:[0,1,2].map((r)=>i("rect",{x:2+r*4,y:9-r*3,width:"2.4",height:3+r*3,rx:"0.6",fill:"currentColor",opacity:r<o?1:0.28},void 0,!1,void 0,this))},void 0,!1,void 0,this)}return i("svg",{...n,children:i("path",{d:"M2.5 7h2M6 7h2M9.5 7h2",stroke:"currentColor","stroke-width":"1.5","stroke-linecap":"round",opacity:"0.5"},void 0,!1,void 0,this)},void 0,!1,void 0,this)},_t=({name:e,url:t,size:n=18})=>{let o=e.split(/\s+/).filter(Boolean).slice(0,2).map((s)=>s[0].toUpperCase()).join("")||"?",r={width:`${n}px`,height:`${n}px`,fontSize:`${Math.round(n*0.42)}px`};if(t)return i("img",{class:"lin-avatar",src:t,alt:e,style:r},void 0,!1,void 0,this);return i("span",{class:"lin-avatar",style:r,children:o},void 0,!1,void 0,this)},Qd={open:"var(--oc-info)",merged:"var(--oc-success)",closed:"var(--oc-muted)",draft:"var(--oc-muted)"},cc=({status:e,size:t=13})=>i("svg",{width:t,height:t,viewBox:"0 0 14 14","aria-hidden":"true",style:{flex:"none"},children:i("g",{fill:"none",stroke:e?Qd[e]:"currentColor","stroke-width":"1.4","stroke-linecap":"round",children:[i("circle",{cx:"3.5",cy:"3",r:"1.6"},void 0,!1,void 0,this),i("circle",{cx:"3.5",cy:"11",r:"1.6"},void 0,!1,void 0,this),i("circle",{cx:"10.5",cy:"11",r:"1.6"},void 0,!1,void 0,this),i("path",{d:"M3.5 4.6v4.8M10.5 9.4V6.5a2 2 0 0 0-2-2H6.5"},void 0,!1,void 0,this),i("path",{d:"M7.8 3.2 6.3 4.5l1.5 1.3"},void 0,!1,void 0,this)]},void 0,!0,void 0,this)},void 0,!1,void 0,this);var po=({size:e=13})=>i("svg",{width:e,height:e,viewBox:"0 0 14 14","aria-hidden":"true",style:{flex:"none"},children:[i("circle",{cx:"7",cy:"7",r:"5.5",fill:"none",stroke:"currentColor","stroke-width":"1.4"},void 0,!1,void 0,this),i("path",{d:"M5.6 4.6 9.2 7l-3.6 2.4z",fill:"currentColor"},void 0,!1,void 0,this)]},void 0,!0,void 0,this),lc=({size:e=13})=>i("svg",{width:e,height:e,viewBox:"0 0 14 14","aria-hidden":"true",style:{flex:"none"},children:i("path",{d:"M7 2 12.5 11.5h-11z",fill:"none",stroke:"currentColor","stroke-width":"1.4","stroke-linejoin":"round"},void 0,!1,void 0,this)},void 0,!1,void 0,this),dc=({size:e=13})=>i("svg",{width:e,height:e,viewBox:"0 0 14 14","aria-hidden":"true",style:{flex:"none"},children:i("path",{d:"M7 1.8 12.2 7 7 12.2 1.8 7z",fill:"none",stroke:"currentColor","stroke-width":"1.4","stroke-linejoin":"round"},void 0,!1,void 0,this)},void 0,!1,void 0,this),uc=({done:e,total:t,size:n=13})=>{let r=2*Math.PI*5,s=t?Math.min(1,e/t):0;return i("svg",{width:n,height:n,viewBox:"0 0 14 14","aria-hidden":"true",style:{flex:"none"},children:[i("circle",{cx:"7",cy:"7",r:5,fill:"none",stroke:"var(--oc-border)","stroke-width":"2"},void 0,!1,void 0,this),i("circle",{cx:"7",cy:"7",r:5,fill:"none",stroke:s>=1?"var(--oc-success)":"var(--oc-info)","stroke-width":"2","stroke-dasharray":`${r*s} ${r}`,transform:"rotate(-90 7 7)","stroke-linecap":"round"},void 0,!1,void 0,this)]},void 0,!0,void 0,this)},pc=({size:e=13})=>i("svg",{width:e,height:e,viewBox:"0 0 14 14","aria-hidden":"true",style:{flex:"none"},children:[i("circle",{cx:"7",cy:"7",r:"6",fill:"var(--oc-error)"},void 0,!1,void 0,this),i("path",{d:"M4 7h6",stroke:"var(--oc-bg)","stroke-width":"1.8","stroke-linecap":"round"},void 0,!1,void 0,this)]},void 0,!0,void 0,this),fc=({size:e=13})=>i("svg",{width:e,height:e,viewBox:"0 0 14 14","aria-hidden":"true",style:{flex:"none"},children:[i("rect",{x:"1.5",y:"1.5",width:"11",height:"11",rx:"3",fill:"none",stroke:"var(--oc-warning)","stroke-width":"1.5"},void 0,!1,void 0,this),i("path",{d:"M5 10V4.5h4.2l-.9 1.4.9 1.4H5",fill:"var(--oc-warning)",stroke:"var(--oc-warning)","stroke-width":"1","stroke-linejoin":"round"},void 0,!1,void 0,this)]},void 0,!0,void 0,this),Ot=({icon:e,color:t,size:n=13})=>{if(e&&/\p{Extended_Pictographic}/u.test(e))return i("span",{class:"lin-project-emoji",style:{fontSize:`${n}px`},"aria-hidden":"true",children:e},void 0,!1,void 0,this);return i("svg",{width:n,height:n,viewBox:"0 0 14 14","aria-hidden":"true",style:{flex:"none"},children:[i("path",{d:"M7 1.2 12.2 4.1v5.8L7 12.8 1.8 9.9V4.1z",fill:t||"var(--oc-muted)"},void 0,!1,void 0,this),i("path",{d:"M4.6 7h4.8M7 4.6v4.8",stroke:"var(--oc-bg)","stroke-width":"1.2","stroke-linecap":"round",opacity:"0.85"},void 0,!1,void 0,this)]},void 0,!0,void 0,this)};var cs=(e)=>["completed","canceled","duplicate"].includes(e.type);var mc=(e)=>{if(cs(e.state))return{blockedBy:0,blocking:0};return{blockedBy:(e.inRelations?.nodes??[]).filter((t)=>t.type==="blocks"&&!cs(t.issue.state)).length,blocking:(e.outRelations?.nodes??[]).filter((t)=>t.type==="blocks"&&!cs(t.relatedIssue.state)).length}};Vt();var fo=({label:e})=>i(be,{children:[i("span",{class:"lin-swatch",style:{background:e.color}},void 0,!1,void 0,this),e.name]},void 0,!0,void 0,this),ls=2,Zd=()=>i("svg",{width:"13",height:"13",viewBox:"0 0 14 14","aria-hidden":"true",style:{flex:"none"},children:i("path",{d:"M6 8a2.5 2.5 0 0 0 3.5 0l2-2A2.5 2.5 0 0 0 8 2.5l-.6.6M8 6a2.5 2.5 0 0 0-3.5 0l-2 2A2.5 2.5 0 0 0 6 11.5l.6-.6",fill:"none",stroke:"currentColor","stroke-width":"1.3","stroke-linecap":"round"},void 0,!1,void 0,this)},void 0,!1,void 0,this),eu=()=>i("svg",{width:"13",height:"13",viewBox:"0 0 14 14","aria-hidden":"true",style:{flex:"none"},children:[i("circle",{cx:"7",cy:"7.5",r:"4.7",fill:"none",stroke:"currentColor","stroke-width":"1.3"},void 0,!1,void 0,this),i("path",{d:"M7 5v2.7l1.6 1M5.5 1.8h3",fill:"none",stroke:"currentColor","stroke-width":"1.3","stroke-linecap":"round"},void 0,!1,void 0,this)]},void 0,!0,void 0,this),tu=()=>i("svg",{width:"13",height:"13",viewBox:"0 0 14 14","aria-hidden":"true",style:{flex:"none"},children:i("path",{d:"M7 1.5 12 4.2v5.6L7 12.5 2 9.8V4.2zM2 4.2 7 7l5-2.8M7 7v5.5",fill:"none",stroke:"currentColor","stroke-width":"1.2","stroke-linejoin":"round"},void 0,!1,void 0,this)},void 0,!1,void 0,this),nu=()=>i("svg",{width:"13",height:"13",viewBox:"0 0 14 14","aria-hidden":"true",style:{flex:"none"},children:[i("circle",{cx:"5",cy:"5",r:"2.2",fill:"none",stroke:"currentColor","stroke-width":"1.2"},void 0,!1,void 0,this),i("path",{d:"M1.5 11.5c.4-2 1.8-3 3.5-3s3.1 1 3.5 3M9.5 3.4a2.2 2.2 0 0 1 0 3.9M10.5 8.8c1 .4 1.7 1.3 2 2.7",fill:"none",stroke:"currentColor","stroke-width":"1.2","stroke-linecap":"round"},void 0,!1,void 0,this)]},void 0,!0,void 0,this),ou=()=>i("svg",{width:"13",height:"13",viewBox:"0 0 14 14","aria-hidden":"true",style:{flex:"none"},children:[i("circle",{cx:"7",cy:"7",r:"5.2",fill:"none",stroke:"currentColor","stroke-width":"1.2"},void 0,!1,void 0,this),i("path",{d:"M7 4.2V7l2 1.2",fill:"none",stroke:"currentColor","stroke-width":"1.2","stroke-linecap":"round"},void 0,!1,void 0,this)]},void 0,!0,void 0,this),_c=({issue:e,properties:t,subIssues:n,hideProject:o,extras:r})=>{let s=e.labels.nodes,a=e.attachments?.nodes??[],c=a.map(lo).filter((b)=>b!==null),p=a.filter((b)=>!lo(b)),{blockedBy:m,blocking:d}=mc(e),g=mt(e.estimate,sc(e.team.id)),_=e.dueDate?xa(e.dueDate):null,u=t.has("sla")?Ra(e.slaBreachesAt):null,y=r?.releases.nodes??[],C=(r?.needs.nodes??[]).map((b)=>b.customer).filter((b)=>b!==null),O=C.reduce((b,j)=>b+(j.revenue??0),0),k=t.has("timeInStatus")?Aa(r?.stateHistory.nodes[r.stateHistory.nodes.length-1]?.startedAt):null;return i(ye,{children:[n&&n.total>0&&i("span",{class:"lin-meta lin-meta-children",title:`${n.done} of ${n.total} sub-issues done`,children:i(be,{children:[i(uc,{done:n.done,total:n.total},void 0,!1,void 0,this),n.done,"/",n.total]},void 0,!0,void 0,this)},void 0,!1,void 0,this),t.has("labels")&&s.length>0&&i("span",{class:"lin-meta lin-meta-labels",children:[s.slice(0,ls).map((b)=>i(fo,{label:b},b.id,!1,void 0,this)),s.length>ls&&i(be,{children:["+",s.length-ls]},void 0,!0,void 0,this)]},void 0,!0,void 0,this),t.has("changes")&&c.length>0&&i("span",{class:"lin-meta lin-meta-change",title:c.map((b)=>`${b.label} ${b.title}`).join(`
`),children:i(be,{children:[i(cc,{status:c[0].status},void 0,!1,void 0,this),c.length===1?c[0].label:`${c.length} ${c[0].label.startsWith("!")?"MRs":"PRs"}`]},void 0,!0,void 0,this)},void 0,!1,void 0,this),t.has("links")&&p.length>0&&i("span",{class:"lin-meta lin-meta-links",title:p.map((b)=>b.title).join(`
`),children:i(be,{children:[i(Zd,{},void 0,!1,void 0,this),p.length]},void 0,!0,void 0,this)},void 0,!1,void 0,this),t.has("project")&&!o&&e.project&&i("span",{class:"lin-meta lin-meta-project",title:e.project.name,children:i(be,{children:[i(Ot,{icon:e.project.icon,color:e.project.color},void 0,!1,void 0,this),i("span",{class:"lin-ellipsis",children:e.project.name},void 0,!1,void 0,this)]},void 0,!0,void 0,this)},void 0,!1,void 0,this),t.has("milestone")&&e.projectMilestone&&i("span",{class:"lin-meta lin-meta-milestone",title:`Milestone: ${e.projectMilestone.name}`,children:i(be,{children:i("span",{class:"lin-ellipsis",children:e.projectMilestone.name},void 0,!1,void 0,this)},void 0,!1,void 0,this)},void 0,!1,void 0,this),t.has("cycle")&&e.cycle&&i("span",{class:"lin-meta lin-meta-cycle",title:`Cycle ${e.cycle.number}${e.cycle.name?`: ${e.cycle.name}`:""}`,children:i(be,{children:[i(po,{},void 0,!1,void 0,this),e.cycle.number]},void 0,!0,void 0,this)},void 0,!1,void 0,this),m>0&&i("span",{class:"lin-meta lin-meta-blocked",title:`Blocked by ${m} ${m===1?"issue":"issues"}`,children:i(be,{children:[i(pc,{},void 0,!1,void 0,this),m]},void 0,!0,void 0,this)},void 0,!1,void 0,this),d>0&&i("span",{class:"lin-meta lin-meta-blocking",title:`Blocking ${d} ${d===1?"issue":"issues"}`,children:i(be,{children:[i(fc,{},void 0,!1,void 0,this),d]},void 0,!0,void 0,this)},void 0,!1,void 0,this),u&&i("span",{class:`lin-meta lin-meta-sla ${u.overdue?"lin-overdue":""}`,title:`SLA ${e.slaType??""} breaches ${Qe(e.slaBreachesAt)}`,children:i(be,{children:[i(eu,{},void 0,!1,void 0,this),u.text]},void 0,!0,void 0,this)},void 0,!1,void 0,this),t.has("release")&&y.length>0&&i("span",{class:"lin-meta lin-meta-release",title:y.map((b)=>`${b.name}${b.version?` ${b.version}`:""}`).join(`
`),children:i(be,{children:[i(tu,{},void 0,!1,void 0,this),i("span",{class:"lin-ellipsis",children:y[0].version??y[0].name},void 0,!1,void 0,this),y.length>1&&` +${y.length-1}`]},void 0,!0,void 0,this)},void 0,!1,void 0,this),t.has("customers")&&C.length>0&&i("span",{class:"lin-meta lin-meta-customers",title:C.map((b)=>b.name).join(`
`),children:i(be,{children:[i(nu,{},void 0,!1,void 0,this),i("span",{class:"lin-ellipsis",children:C[0].name},void 0,!1,void 0,this),C.length>1&&` +${C.length-1}`]},void 0,!0,void 0,this)},void 0,!1,void 0,this),t.has("customerRevenue")&&O>0&&i("span",{class:"lin-meta lin-meta-revenue",title:"Customer revenue",children:i(be,{children:wa(O)},void 0,!1,void 0,this)},void 0,!1,void 0,this),k&&i("span",{class:"lin-meta lin-meta-in-status",title:`In ${e.state.name} for ${k}`,children:i(be,{children:[i(ou,{},void 0,!1,void 0,this),k]},void 0,!0,void 0,this)},void 0,!1,void 0,this),t.has("estimate")&&g&&i("span",{class:"lin-meta lin-meta-estimate",title:"Estimate",children:i(be,{children:g},void 0,!1,void 0,this)},void 0,!1,void 0,this),t.has("dueDate")&&e.dueDate&&i("span",{class:`lin-meta lin-meta-due sui-small ${_!==null&&_<0?"lin-overdue":"sui-muted"}`,title:"Due date",children:Qe(e.dueDate)},void 0,!1,void 0,this),t.has("creator")&&e.creator&&i("span",{class:"lin-meta lin-meta-creator",title:`Created by ${e.creator.name}`,children:i(_t,{name:e.creator.name,url:e.creator.avatarUrl},void 0,!1,void 0,this)},void 0,!1,void 0,this)]},void 0,!0,void 0,this)};We();Pe();Te();We();Te();var su={width:16,height:16,viewBox:"0 0 24 24","aria-hidden":!0};var gc=()=>i("svg",{...su,children:i("path",{fill:"currentColor",d:"M10 6V8H5V19H16V14H18V20C18 20.5523 17.5523 21 17 21H4C3.44772 21 3 20.5523 3 20V7C3 6.44772 3.44772 6 4 6H10ZM21 3V11H19L18.9999 6.413L11.2071 14.2071L9.79289 12.7929L17.5849 5H13V3H21Z"},void 0,!1,void 0,this)},void 0,!1,void 0,this);var Sc=async(e,t)=>{try{await x.writeClipboard(e),await z(x,"success",`Copied ${t}`)}catch{await z(x,"error",`Could not copy ${t}`)}};lt();ho();var go=8,we=(e,t)=>({kind:"change",change:{input:e,patch:t}}),Ke=(e)=>({kind:"prompt",prompt:e}),ht=(e,t)=>({kind:"relation",relation:e,create:t}),iu=(e,t)=>{let n=[...e].sort((r,s)=>r.name.localeCompare(s.name));if(!t)return n;return[n.find((r)=>r.id===t.id)??t,...n.filter((r)=>r.id!==t.id)]},ds=(e,t)=>{let[n,o,r]=e.split("-").map(Number);return new Date(Date.UTC(n,o-1,r+t)).toISOString().slice(0,10)},au=(e)=>{let[t,n,o]=e.split("-").map(Number);return(5-new Date(Date.UTC(t,n-1,o)).getUTCDay()+7)%7},cu=(e)=>`Cycle ${e.number}${e.name?`: ${e.name}`:""}`,gt={related:{id:"related",type:"related",inverse:!1},blocking:{id:"blocking",type:"blocks",inverse:!1},blocked:{id:"blocked",type:"blocks",inverse:!0},duplicate:{id:"duplicate",type:"duplicate",inverse:!1},similar:{id:"similar",type:"similar",inverse:!1}},lu=(e)=>{let t=new Date(e.getTime()+3600000),n=new Date(e);n.setDate(n.getDate()+1),n.setHours(9,0,0,0);let o=new Date(e.getTime()+604800000),r=new Date(e);return r.setMonth(r.getMonth()+1),[{id:"hour",label:"In one hour",at:t.toISOString()},{id:"tomorrow",label:"Tomorrow at 9 AM",at:n.toISOString()},{id:"week",label:"In one week",at:o.toISOString()},{id:"month",label:"In one month",at:r.toISOString()}]},Tc=(e,t)=>{let n=[...t.states].sort(mo),o={id:"status",label:"Status",shortcut:"S",icon:{kind:"glyph",name:"status"},children:n.map((h)=>({id:`status:${h.id}`,label:h.name,icon:{kind:"state",state:h,teamId:e.team.id},checked:h.id===e.state.id,action:we({stateId:h.id},{state:h})}))},r={id:"priority",label:"Priority",shortcut:"P",icon:{kind:"glyph",name:"priority"},children:[0,1,2,3,4].map((h)=>({id:`priority:${h}`,label:h?_o[h]:"No priority",icon:{kind:"priority",priority:h},checked:e.priority===h,action:we({priority:h},{priority:h})}))},s=t.members??[],a=iu(e.assignee&&!s.some((h)=>h.id===e.assignee.id)?[e.assignee,...s]:s,t.viewer),c={id:"assignee",label:"Assignee",shortcut:"A",icon:{kind:"glyph",name:"assignee"},loading:!t.members,searchable:a.length>=go,children:[{id:"assignee:none",label:"No assignee",icon:{kind:"glyph",name:"none"},checked:!e.assignee,action:we({assigneeId:null},{assignee:null})},...a.map((h)=>({id:`assignee:${h.id}`,label:h.name,icon:{kind:"person",name:h.name,url:h.avatarUrl},checked:e.assignee?.id===h.id,action:we({assigneeId:h.id},{assignee:h})}))]},p=au(t.today),m={id:"due",label:"Due date",shortcut:"⇧D",icon:{kind:"glyph",name:"due"},children:[{id:"due:today",label:"Today",date:t.today},{id:"due:tomorrow",label:"Tomorrow",date:ds(t.today,1)},{id:"due:friday",label:p===0?"End of this week (today)":"End of this week",date:ds(t.today,p)},{id:"due:week",label:"In one week",date:ds(t.today,7)}].map(({id:h,label:Y,date:ke})=>({id:h,label:Y,checked:e.dueDate===ke,action:we({dueDate:ke},{dueDate:ke})})).concat(e.dueDate?[{id:"due:none",label:"Remove due date",checked:!1,action:we({dueDate:null},{dueDate:null})}]:[])},d=new Set(e.labels.nodes.map((h)=>h.id)),g=[...new Map([...e.labels.nodes,...t.labels??[]].map((h)=>[h.id,h])).values()],_={id:"labels",label:"Labels",shortcut:"L",icon:{kind:"glyph",name:"labels"},loading:!t.labels,searchable:g.length>=go,children:g.sort((h,Y)=>Number(d.has(Y.id))-Number(d.has(h.id))||h.name.localeCompare(Y.name)).map((h)=>{let Y=d.has(h.id)?e.labels.nodes.filter((ke)=>ke.id!==h.id):[...e.labels.nodes,h];return{id:`label:${h.id}`,label:h.name,icon:{kind:"swatch",color:h.color},checked:d.has(h.id),keepOpen:!0,action:we({labelIds:Y.map((ke)=>ke.id)},{labels:{nodes:Y}})}})},u=t.projects??[],y=e.project&&!u.some((h)=>h.id===e.project.id)?[e.project,...u]:u,C={id:"project",label:"Project",shortcut:"⇧P",icon:{kind:"glyph",name:"project"},loading:!t.projects,searchable:y.length>=go,children:[{id:"project:none",label:"No project",icon:{kind:"glyph",name:"none"},checked:!e.project,action:we({projectId:null},{project:null,projectMilestone:null})},...y.map((h)=>({id:`project:${h.id}`,label:h.name,icon:{kind:"project",icon:h.icon,color:h.color},checked:e.project?.id===h.id,action:we({projectId:h.id},{project:{id:h.id,name:h.name,color:h.color,icon:h.icon},projectMilestone:null})}))]},O=t.milestones??[],k=e.projectMilestone&&!O.some((h)=>h.id===e.projectMilestone.id)?[e.projectMilestone,...O]:O,b={id:"milestone",label:"Milestone",shortcut:"⇧M",icon:{kind:"glyph",name:"milestone"},loading:Boolean(e.project&&!t.milestones),searchable:k.length>=go,children:[{id:"milestone:none",label:"No milestone",icon:{kind:"glyph",name:"none"},checked:!e.projectMilestone,action:we({projectMilestoneId:null},{projectMilestone:null})},...k.map((h)=>({id:`milestone:${h.id}`,label:h.name,icon:{kind:"glyph",name:"milestone"},checked:e.projectMilestone?.id===h.id,action:we({projectMilestoneId:h.id},{projectMilestone:{id:h.id,name:h.name}})}))]},j=t.team?.issueEstimationType,G=e.estimate!==null&&t.estimates.length&&!t.estimates.includes(e.estimate)?[...t.estimates,e.estimate].sort((h,Y)=>h-Y):t.estimates,P=G.length?{id:"estimate",label:"Estimate",shortcut:"⇧E",icon:{kind:"glyph",name:"estimate"},children:[{id:"estimate:none",label:"No estimate",checked:e.estimate===null,action:we({estimate:null},{estimate:null})},...G.map((h)=>({id:`estimate:${h}`,label:`${mt(h,j)??h}${j==="tShirt"?"":h===1?" point":" points"}`,checked:e.estimate===h,action:we({estimate:h},{estimate:h})}))]}:null,le=t.cycles??[],K=e.cycle&&!le.some((h)=>h.id===e.cycle.id)?[e.cycle,...le]:le,q=t.team?.cyclesEnabled?{id:"cycle",label:"Cycle",shortcut:"⇧C",icon:{kind:"glyph",name:"cycle"},loading:!t.cycles,children:[{id:"cycle:none",label:"No cycle",checked:!e.cycle,action:we({cycleId:null},{cycle:null})},...K.map((h)=>({id:`cycle:${h.id}`,label:cu(h),checked:e.cycle?.id===h.id,action:we({cycleId:h.id},{cycle:{id:h.id,number:h.number,name:h.name}})}))]}:null,ie={id:"more",label:"More properties",icon:{kind:"glyph",name:"more"},children:[{id:"team",label:"Team",shortcut:"⌘⇧M",icon:{kind:"glyph",name:"assignee"},action:Ke("team")},{id:"release",label:"Release",shortcut:"⌥R",icon:{kind:"glyph",name:"project"},action:Ke("release")},{id:"sla",label:"SLA...",icon:{kind:"glyph",name:"due"},action:Ke("sla")},{id:"add-link",label:"Add link...",shortcut:"⌃L",icon:{kind:"glyph",name:"external"},action:Ke("link")},{id:"add-customer",label:"Add customer request...",shortcut:"⌃R",icon:{kind:"glyph",name:"assignee"},action:Ke("customer")},{id:"add-document",label:"Add document",icon:{kind:"glyph",name:"open"},action:Ke("document")},{id:"suggestions",label:"Find suggestions",icon:{kind:"glyph",name:"status"},action:Ke("suggestions")},{id:"rename",label:"Rename...",shortcut:"⇧R",icon:{kind:"glyph",name:"rename"},action:Ke("rename")}]},Z={id:"create-related",label:"Create related",icon:{kind:"glyph",name:"related"},children:[{id:"create-related:related",label:"Related issue...",action:ht(gt.related,!0)},{id:"create-related:blocking",label:"Blocking issue...",action:ht(gt.blocking,!0)},{id:"create-related:blocked",label:"Blocked by issue...",action:ht(gt.blocked,!0)}]},W={id:"mark-as",label:"Mark as",icon:{kind:"glyph",name:"mark"},children:[{id:"mark-as:related",label:"Related to...",action:ht(gt.related,!1)},{id:"mark-as:blocking",label:"Blocking...",action:ht(gt.blocking,!1)},{id:"mark-as:blocked",label:"Blocked by...",action:ht(gt.blocked,!1)},{id:"mark-as:duplicate",label:"Duplicate of...",action:ht(gt.duplicate,!1)},{id:"mark-as:similar",label:"Similar to...",action:ht(gt.similar,!1)}]},S={id:"remove",label:"Remove",icon:{kind:"glyph",name:"remove"},children:[...e.parent?[{id:"remove:parent",label:`Parent issue ${e.parent.identifier}${e.parent.title?` ${e.parent.title}`:""}`,action:we({parentId:null},{parent:null})}]:[],...e.inRelations.nodes.filter((h)=>h.type==="blocks").map((h)=>({id:`remove:blocked:${h.id}`,label:`Blocked issue ${h.issue.identifier} ${h.issue.title}`,action:{kind:"delete-relation",relationId:h.id,other:h.issue}})),...e.outRelations.nodes.filter((h)=>h.type==="blocks").map((h)=>({id:`remove:blocking:${h.id}`,label:`Blocking issue ${h.relatedIssue.identifier} ${h.relatedIssue.title}`,action:{kind:"delete-relation",relationId:h.id,other:h.relatedIssue}}))]},T={id:"convert",label:"Convert to",icon:{kind:"glyph",name:"convert"},children:[{id:"convert:subissue",label:"Sub-issue of...",action:Ke("convert-subissue")},...e.parent?[{id:"convert:top-level",label:"Top-level issue",action:we({parentId:null},{parent:null})}]:[],{id:"convert:project",label:"Project...",action:Ke("convert-project")}]},me={id:"copy",label:"Copy",icon:{kind:"glyph",name:"copy"},children:[{id:"copy:id",label:"Copy ID",action:{kind:"copy",text:e.identifier,what:e.identifier}},{id:"copy:link",label:"Copy link",action:{kind:"copy",text:e.url,what:"the link"}},{id:"copy:title",label:"Copy title",action:{kind:"copy",text:e.title,what:"the title"}},...e.branchName?[{id:"copy:branch",label:"Copy branch name",action:{kind:"copy",text:e.branchName,what:"the branch name"}}]:[],{id:"copy:markdown",label:"Copy as Markdown link",action:{kind:"copy",text:`[${e.identifier}: ${e.title}](${e.url})`,what:"the Markdown link"}}]};return[[o,r,c,m,_,C,b,...P?[P]:[],...q?[q]:[],ie],[Z,W,S],[{id:"open",label:"Open",icon:{kind:"glyph",name:"open"},action:{kind:"open"}},me,{id:"name-worktree",label:"Name worktree from issue",icon:{kind:"glyph",name:"rename"},action:{kind:"name-worktree"}},T,{id:"make-copy",label:"Make a copy...",icon:{kind:"glyph",name:"copy"},action:Ke("copy")},{id:"open-in",label:"Open in",icon:{kind:"glyph",name:"external"},children:[{id:"open-in:linear",label:"Linear",icon:{kind:"glyph",name:"external"},action:{kind:"open-linear"}}]}],[{id:"favorite",label:"Favorite",shortcut:"⌥F",icon:{kind:"glyph",name:"favorite"},action:{kind:"favorite"}},{id:"remind",label:"Remind me",shortcut:"⇧H",icon:{kind:"glyph",name:"reminder"},children:[...lu(t.now).map((h)=>({id:`remind:${h.id}`,label:h.label,action:{kind:"reminder",at:h.at}})),{id:"remind:custom",label:"Custom...",action:Ke("reminder-custom")}]}],[{id:"delete",label:"Delete...",icon:{kind:"glyph",name:"delete"},danger:!0,action:{kind:"delete"}}]]},bc=(e,t)=>{let n=t.toLowerCase().split(/\s+/).filter(Boolean);return n.length?e.filter((o)=>n.every((r)=>o.label.toLowerCase().includes(r))):e},kc=(e,t,n,o=!1,r=!1,s=!1)=>{if(!e)return!1;return n===e.includes("⇧")&&o===e.includes("⌘")&&r===e.includes("⌥")&&s===e.includes("⌃")&&t.toUpperCase()===e.slice(-1)};vt();Pe();Ze();$e();Ge();Ze();var Oc=(e)=>Math.max(1,Math.floor(Number.isFinite(e)?e:1));$e();Ge();var vc=(e,t)=>e.name.localeCompare(t.name),Pc=(e)=>Fe(`team-people:${e}`,async()=>(await F(Da,{teamId:e})).team),uu=()=>Fe("workspace-labels",async()=>(await F($a)).issueLabels.nodes.filter((e)=>!e.team).map(({team:e,...t})=>t)),Mc=(e)=>Xe(e?`pickers:${e}`:null,async()=>{let[t,n]=await Promise.all([Pc(e),uu()]),o=new Set,r=[...t.labels.nodes,...n].filter((s)=>o.has(s.id)?!1:(o.add(s.id),!0)).sort(vc);return{members:t.members.nodes.filter((s)=>s.active).sort(vc),labels:r}});var Uc=(e,t)=>Xe(e?`open-cycles:${e}`:null,async()=>(await F(Fa,{teamId:e,minNumber:Oc(t)})).team.cycles.nodes.filter((o)=>o.isActive||o.isFuture).sort((o,r)=>o.number-r.number));var pu=new Map,fu=(e)=>{for(let t of e)pu.set(t.id,t);return e};var mu={type:{nin:["completed","canceled"]}};var _u=async(e)=>{let t=await F(Ga,{after:null,filter:{accessibleTeams:{some:{id:{eq:e}}},status:mu}});return fu(t.projects.nodes).sort((n,o)=>n.name.localeCompare(o.name))};var Nc=(e)=>{let t=e.length?`team-projects:${[...e].sort().join(",")}`:null;return Xe(t,async()=>{let n=await Promise.all(e.map((r)=>Fe(`team-projects:${r}`,()=>_u(r)))),o=new Set;return n.flat().filter((r)=>o.has(r.id)?!1:(o.add(r.id),!0))})};var Lc=(e)=>Xe(e?`project-milestones:${e}`:null,async()=>[...(await F(Ba,{projectId:e})).project.projectMilestones.nodes].sort((n,o)=>n.sortOrder-o.sortOrder));Vt();hs();Xt();var fn=236,mn=240,ut=6,Ae={width:14,height:14,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor","stroke-width":1.4,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":!0},yu={status:()=>i("svg",{...Ae,children:[i("circle",{cx:"8",cy:"8",r:"5.5"},void 0,!1,void 0,this),i("path",{d:"M8 2.5a5.5 5.5 0 0 1 0 11z",fill:"currentColor"},void 0,!1,void 0,this)]},void 0,!0,void 0,this),priority:()=>i(Ct,{priority:2},void 0,!1,void 0,this),assignee:()=>i("svg",{...Ae,children:[i("circle",{cx:"8",cy:"5.5",r:"2.5"},void 0,!1,void 0,this),i("path",{d:"M3 13.5c.6-2.6 2.6-4 5-4s4.4 1.4 5 4"},void 0,!1,void 0,this)]},void 0,!0,void 0,this),due:()=>i("svg",{...Ae,children:[i("rect",{x:"2.5",y:"3.5",width:"11",height:"10",rx:"2"},void 0,!1,void 0,this),i("path",{d:"M2.5 6.5h11M5.5 2v3M10.5 2v3"},void 0,!1,void 0,this)]},void 0,!0,void 0,this),labels:()=>i("svg",{...Ae,children:[i("path",{d:"M2.5 3.5v4l6 6 5-5-6-6h-4z"},void 0,!1,void 0,this),i("circle",{cx:"5.5",cy:"5.5",r:"0.8",fill:"currentColor"},void 0,!1,void 0,this)]},void 0,!0,void 0,this),project:()=>i(Ot,{icon:null,color:null,size:14},void 0,!1,void 0,this),milestone:()=>i(dc,{size:14},void 0,!1,void 0,this),estimate:()=>i(lc,{size:14},void 0,!1,void 0,this),cycle:()=>i(po,{size:14},void 0,!1,void 0,this),copy:()=>i("svg",{...Ae,children:[i("rect",{x:"5",y:"2.5",width:"8.5",height:"10",rx:"1.5"},void 0,!1,void 0,this),i("path",{d:"M3 5v8a1.5 1.5 0 0 0 1.5 1.5H10"},void 0,!1,void 0,this)]},void 0,!0,void 0,this),open:()=>i("svg",{...Ae,children:[i("rect",{x:"2.5",y:"2.5",width:"11",height:"11",rx:"2"},void 0,!1,void 0,this),i("path",{d:"M9.5 2.5v11"},void 0,!1,void 0,this)]},void 0,!0,void 0,this),external:()=>i("span",{class:"lin-menu-ext",children:i(gc,{},void 0,!1,void 0,this)},void 0,!1,void 0,this),delete:()=>i("svg",{...Ae,children:i("path",{d:"M3 4.5h10M6.5 4.5V3h3v1.5M4.5 4.5l.7 9h5.6l.7-9"},void 0,!1,void 0,this)},void 0,!1,void 0,this),none:()=>i("svg",{...Ae,"stroke-dasharray":"2 2",children:i("circle",{cx:"8",cy:"8",r:"5.5"},void 0,!1,void 0,this)},void 0,!1,void 0,this),more:()=>i("svg",{...Ae,children:[i("circle",{cx:"4",cy:"4",r:"1"},void 0,!1,void 0,this),i("circle",{cx:"4",cy:"8",r:"1"},void 0,!1,void 0,this),i("circle",{cx:"4",cy:"12",r:"1"},void 0,!1,void 0,this),i("path",{d:"M8 4h5M8 8h5M8 12h5"},void 0,!1,void 0,this)]},void 0,!0,void 0,this),related:()=>i("svg",{...Ae,children:[i("rect",{x:"2",y:"2",width:"5",height:"5",rx:"1"},void 0,!1,void 0,this),i("rect",{x:"9",y:"9",width:"5",height:"5",rx:"1"},void 0,!1,void 0,this),i("path",{d:"M6 6l4 4M10 4h3v3"},void 0,!1,void 0,this)]},void 0,!0,void 0,this),mark:()=>i("svg",{...Ae,children:i("path",{d:"M4 14V2.5h8l-1.5 3L12 8.5H4"},void 0,!1,void 0,this)},void 0,!1,void 0,this),remove:()=>i("svg",{...Ae,children:[i("path",{d:"M3 3l10 10M13 3L3 13"},void 0,!1,void 0,this),i("rect",{x:"2",y:"2",width:"12",height:"12",rx:"2"},void 0,!1,void 0,this)]},void 0,!0,void 0,this),convert:()=>i("svg",{...Ae,children:i("path",{d:"M3 5h8M8.5 2.5 11 5 8.5 7.5M13 11H5M7.5 8.5 5 11l2.5 2.5"},void 0,!1,void 0,this)},void 0,!1,void 0,this),favorite:()=>i("svg",{...Ae,children:i("path",{d:"m8 2 1.8 3.7 4.1.6-3 2.9.7 4.1L8 11.4l-3.6 1.9.7-4.1-3-2.9 4.1-.6z"},void 0,!1,void 0,this)},void 0,!1,void 0,this),reminder:()=>i("svg",{...Ae,children:[i("circle",{cx:"8",cy:"8.5",r:"5.5"},void 0,!1,void 0,this),i("path",{d:"M8 5v3.5l2.5 1.5M5 1.5 2.5 4M11 1.5 13.5 4"},void 0,!1,void 0,this)]},void 0,!0,void 0,this),rename:()=>i("svg",{...Ae,children:i("path",{d:"m3 10-.5 3.5L6 13l7.5-7.5-3-3zM9.5 3.5l3 3"},void 0,!1,void 0,this)},void 0,!1,void 0,this)},Tu=({icon:e})=>{if(!e)return i("span",{class:"lin-menu-icon"},void 0,!1,void 0,this);let t=e.kind==="state"?i(At,{type:e.state.type,color:e.state.color,teamId:e.teamId,stateId:e.state.id},void 0,!1,void 0,this):e.kind==="priority"?i(Ct,{priority:e.priority},void 0,!1,void 0,this):e.kind==="person"?i(_t,{name:e.name,url:e.url,size:16},void 0,!1,void 0,this):e.kind==="swatch"?i("span",{class:"lin-swatch",style:{background:e.color}},void 0,!1,void 0,this):e.kind==="project"?i(Ot,{icon:e.icon,color:e.color,size:14},void 0,!1,void 0,this):yu[e.name]();return i("span",{class:"lin-menu-icon",children:t},void 0,!1,void 0,this)},bu=()=>{let e=new Date;return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`},bo=({issue:e,x:t,y:n,propertiesOnly:o=!1,initialOpen:r,onClose:s,onOpen:a,onDelete:c,onAction:p})=>{let m=ic(),d=m.data?.teamsById.get(e.team.id),g=Mc(e.team.id),_=Nc([e.team.id]),u=Lc(e.project?.id??null),y=Uc(d?.cyclesEnabled?e.team.id:null,d?.activeCycle?.number),C=Tc(e,{states:m.data?.statesByTeam.get(e.team.id)??[],team:d,estimates:ms(d),members:g.data?.members,viewer:m.data?.viewer??null,labels:g.data?.labels,projects:_.data,milestones:e.project?u.data:[],cycles:d?.cyclesEnabled?y.data:[],today:bu(),now:new Date}),O=o?[C[0].filter((E)=>E.id!=="more")]:C,k=O.flat(),b=Ne(null),j=Ne(null),G=Ne(null),[P,le]=A({left:Math.max(ut,Math.min(t,window.innerWidth-fn-ut)),top:n}),[K,q]=A(r??null),[ie,Z]=A(0),[W,S]=A(""),[T,me]=A(()=>r?k.findIndex((E)=>E.id===r):-1),[h,Y]=A(r?0:-1),[ke,Ie]=A(Boolean(r)),ne=P.left+fn+mn>window.innerWidth-ut&&P.left-mn<ut,ot=!ne&&P.left+fn+mn>window.innerWidth-ut,w=k.find((E)=>E.id===K&&E.children),de=w?bc(w.children??[],W):[];Pr(()=>{let E=b.current?.getBoundingClientRect();if(!E)return;let U=Math.max(ut,Math.min(n,window.innerHeight-E.height-ut));if(U!==P.top)le((D)=>({...D,top:U}))},[K,ne]);let L=(E,U,D)=>{if(!E.children)return;q(E.id),S(""),Y(D?0:-1),Ie(D||ne);let oe=U?.getBoundingClientRect();if(oe)Z(oe.top-5);if(E.searchable)setTimeout(()=>G.current?.focus(),0)},B=()=>{q(null),Ie(!1),S("")},J=(E)=>{let U=E.action;if(!U)return;if(U.kind==="change"){if(dt(e,U.change).catch((D)=>z(x,"error",Ve(D))),E.keepOpen)return}if(U.kind==="copy")Sc(U.text,U.what);if(U.kind==="open")a?.(e);if(U.kind==="open-linear")x.openUrl(e.url);if(U.kind==="favorite")Hc(e).then((D)=>z(x,"success",D?`Added ${e.identifier} to favorites`:`Removed ${e.identifier} from favorites`)).catch((D)=>z(x,"error",Ve(D)));if(U.kind==="reminder")Fc(e,U.at).then(()=>z(x,"success",`Reminder set for ${new Date(U.at).toLocaleString()}`)).catch((D)=>z(x,"error",Ve(D)));if(U.kind==="prompt"||U.kind==="relation")p?.(e,U);if(U.kind==="delete-relation")jc(e,U.other,U.relationId).then(()=>z(x,"success",`Removed relation with ${U.other.identifier}`)).catch((D)=>z(x,"error",Ve(D)));if(U.kind==="name-worktree")pn({identifier:e.identifier,title:e.title,force:!0}).then((D)=>{if(D.ok===!1)return z(x,"error",D.error??"The worktree was not renamed.");if(D.changed)return z(x,"success",`Named the worktree after ${e.identifier}`);if(D.reason==="manual")return z(x,"info","That worktree already has a name you set.");if(D.reason==="missing"||D.reason==="detached")return z(x,"error","That worktree is not on a branch right now.");if(D.reason==="failed")return z(x,"error","Could not write the worktree name. Try again.");return z(x,"info","The worktree already has that name.")});if(U.kind==="delete")c?.(e);s()},ze=(E,U,D=!1)=>E.children?L(E,U,D):J(E),Nt=(E)=>b.current?.ownerDocument.querySelector(`[data-menu-item="${CSS.escape(E)}"]`)??null;Pr(()=>{if(!K)return;let E=Nt(K);if(!E)return;let U=j.current?.getBoundingClientRect().height??320,D=E.getBoundingClientRect().top-5,oe=Math.max(ut,Math.min(D,window.innerHeight-U-ut));if(oe!==ie)Z(oe)},[K,ne,P.left,P.top,W,de.length]),he(()=>{if(r&&k.find((E)=>E.id===r)?.searchable)setTimeout(()=>G.current?.focus(),0)},[]);let Qt=Ne(()=>{return});Qt.current=(E)=>{E.stopPropagation();let U=E.target===G.current;if(E.key==="Escape"){if(E.preventDefault(),K)B();else s();return}if(E.key==="Tab"){E.preventDefault();return}let D=Boolean(K)&&ke,oe=D?de:k,qe=D?h:T,en=D?Y:me;if(E.key==="ArrowDown"||E.key==="ArrowUp"){if(E.preventDefault(),!oe.length)return;let ve=E.key==="ArrowDown"?1:-1;en(qe<0?ve>0?0:oe.length-1:(qe+ve+oe.length)%oe.length);return}if(E.key==="ArrowLeft"&&D&&!(U&&W)){E.preventDefault(),B();return}if((E.key==="ArrowRight"||E.key==="Enter")&&!D){let ve=k[qe];if(!ve||E.key==="ArrowRight"&&!ve.children)return;E.preventDefault(),ze(ve,Nt(ve.id),!0);return}if(E.key==="Enter"&&D){let ve=de[Math.max(0,h)];if(E.preventDefault(),ve)J(ve);return}if(U)return;let jo=E.code.startsWith("Key")?E.code.slice(3):E.key,Ye=oe.find((ve)=>kc(ve.shortcut,jo,E.shiftKey,E.metaKey,E.altKey,E.ctrlKey));if(Ye){if(E.preventDefault(),D)Y(de.indexOf(Ye)),J(Ye);else me(k.indexOf(Ye)),ze(Ye,Nt(Ye.id),!0);return}if(E.metaKey||E.ctrlKey||E.altKey)return};let Zt=Ne(s);Zt.current=s,he(()=>{let E=(D)=>Qt.current(D),U=()=>Zt.current();return window.addEventListener("keydown",E,!0),window.addEventListener("resize",U),window.addEventListener("blur",U),()=>{window.removeEventListener("keydown",E,!0),window.removeEventListener("resize",U),window.removeEventListener("blur",U)}},[]);let yt=(E,U,D)=>{let oe=D?U===h&&ke:U===T&&!ke;return i("button",{type:"button",role:"menuitem",class:"lin-menu-item","data-menu-item":E.id,"data-active":oe||!D&&E.id===K?"true":void 0,"data-danger":E.danger?"true":void 0,"aria-haspopup":E.children?"menu":void 0,"aria-expanded":E.children?E.id===K?"true":"false":void 0,"aria-checked":E.checked===void 0?void 0:E.checked?"true":"false",onMouseEnter:(qe)=>{if(D){Y(U),Ie(!0);return}if(me(U),Ie(!1),ne)return;if(E.children)L(E,qe.currentTarget,!1);else if(K)B()},onClick:(qe)=>D?J(E):ze(E,qe.currentTarget),children:[i(Tu,{icon:E.icon},void 0,!1,void 0,this),i("span",{class:"lin-menu-label",children:E.label},void 0,!1,void 0,this),E.checked&&i("span",{class:"lin-menu-check","aria-hidden":"true",children:"✓"},void 0,!1,void 0,this),E.shortcut&&i("kbd",{class:"lin-menu-key",children:E.shortcut},void 0,!1,void 0,this),E.children&&i("span",{class:"lin-menu-more","aria-hidden":"true",children:"›"},void 0,!1,void 0,this)]},E.id,!0,void 0,this)},Tt=w&&i(ye,{children:[w.searchable&&i("input",{ref:G,class:"lin-menu-search",placeholder:`${w.label}...`,"aria-label":`Filter ${w.label.toLowerCase()}`,value:W,onInput:(E)=>{S(E.target.value),Y(0),Ie(!0)}},void 0,!1,void 0,this),w.loading&&!de.length&&i("div",{class:"lin-menu-note",children:"Loading"},void 0,!1,void 0,this),!w.loading&&!de.length&&i("div",{class:"lin-menu-note",children:W?"No match":"Nothing to choose"},void 0,!1,void 0,this),i("div",{class:"lin-menu-scroll",children:de.map((E,U)=>yt(E,U,!0))},void 0,!1,void 0,this)]},void 0,!0,void 0,this);return i("div",{class:"lin-menu-layer",onMouseDown:(E)=>{if(E.target===E.currentTarget)s()},onWheel:(E)=>{if(E.target===E.currentTarget)s()},onContextMenu:(E)=>{E.preventDefault(),s()},children:[i("div",{ref:b,class:"lin-menu",role:"menu","aria-label":`${e.identifier} actions`,style:{left:`${P.left}px`,top:`${P.top}px`,width:`${fn}px`},children:ne&&w?i(ye,{children:[i("button",{type:"button",class:"lin-menu-item lin-menu-back",onClick:B,children:[i("span",{class:"lin-menu-icon","aria-hidden":"true",children:"‹"},void 0,!1,void 0,this),i("span",{class:"lin-menu-label",children:w.label},void 0,!1,void 0,this)]},void 0,!0,void 0,this),Tt]},void 0,!0,void 0,this):O.map((E,U)=>i("div",{class:"lin-menu-section",children:E.map((D)=>yt(D,k.indexOf(D),!1))},U,!1,void 0,this))},void 0,!1,void 0,this),!ne&&w&&i("div",{ref:j,class:"lin-menu lin-menu--sub",role:"menu","aria-label":w.label,style:{left:`${ot?P.left-mn+4:P.left+fn-4}px`,top:`${ie}px`,width:`${mn}px`},children:Tt},void 0,!1,void 0,this)]},void 0,!0,void 0,this)};Pt();We();Pe();Ze();Tn();xo();Te();os();var Ce=(e,t="inline-flex")=>(n)=>{let o=ka(e,n);return i("span",{ref:o,style:{display:t}},void 0,!1,void 0,this)},Oe=Ce(at),Uo=Ce(so),vk=Ce(Vr,"block"),Pk=Ce(Xr,"block"),Mk=Ce(qr),Uk=Ce(ns),Nk=Ce(Yr),qt=Ce(Zr),Ue=Ce(es,"block"),Ul=Ce(Qr,"block"),Lk=Ce(ts,"block"),Dk=Ce(Jr,"block"),$k=Ce(zr),Et=Ce(io),Gk=Ce(io,"block"),Bk=Ce(so,"block");var Nl=({blockers:e,accepted:t,onChange:n,action:o})=>{if(e.length===0)return null;let r=[...new Set(e.map((a)=>a.identifier))],s=e.map((a)=>`${a.blockedIdentifier?`${a.blockedIdentifier} is blocked by `:""}${a.identifier}: ${a.title} (${a.state.name}).`).join(" ");return i(ye,{children:[i(Ue,{tone:"warning",title:`Unresolved ${r.length===1?"blocking issue":"blocking issues"}: ${r.join(", ")}`,body:s},void 0,!1,void 0,this),i(Et,{label:o,description:"Proceed even though these blocking issues are not done.",checked:t,onChange:n},void 0,!1,void 0,this)]},void 0,!0,void 0,this)};$e();Ge();var Ju=new Set(["completed","canceled","duplicate"]),Ll=(e,t)=>e.inverseRelations.nodes.filter((n)=>n.type==="blocks"&&!Ju.has(n.issue.state.type)).map((n)=>({...n.issue,...t?{blockedIdentifier:t}:{}}));Ze();We();var Dl=(e)=>typeof e==="object"&&e!==null&&typeof e.agent==="string"&&(e.model===void 0||typeof e.model==="string"),$l=(e)=>typeof e==="object"&&e!==null&&typeof e.id==="string"&&typeof e.label==="string",Gl=(e)=>{if(!e||e.ok===!1||!Array.isArray(e.agents)||!Array.isArray(e.models))return null;return{agents:e.agents.filter($l),models:e.models.filter($l),defaultModel:typeof e.defaultModel==="string"?e.defaultModel:null,...Dl(e.current?.plan)&&Dl(e.current?.build)?{current:e.current}:{}}},No="__default";var Bl=(e,t)=>{let n=e.current?.[t].model;if(n)return e.models.find((r)=>r.id===n)?.label??n;let o=e.defaultModel?e.models.find((r)=>r.id===e.defaultModel)?.label??e.defaultModel:null;return o?`${o} (default)`:"the default model"};Te();var jl=async(e)=>Gl(await Me(x,"GET","/choices",{query:{directory:e},name:"Linear+"}));var Lo=({role:e,directory:t,value:n,onChange:o,disabled:r})=>{let s=Xe(`start-choices:${t??""}`,()=>jl(t));if(!s.data)return null;let a=[{id:No,label:`From Settings: ${Bl(s.data,e)}`},...s.data.models];return i("div",{class:"lin-model-pick",children:i(Uo,{label:e==="plan"?"Plan model":"Build model",value:n||No,options:a,searchable:!0,searchPlaceholder:"Search models",disabled:r,onChange:(c)=>o(c===No?"":c)},void 0,!1,void 0,this)},void 0,!1,void 0,this)};Pe();vt();var Do=(e,t,n,o)=>{let r=sn(()=>t?Ac(e,t,t.team.states.nodes,n):null,[e,t,n]),[s,a]=A(null),[c,p]=A(null),m=r?.options??[],d=m.find((u)=>u.id===s)??r?.target??null,g=c??Boolean(r?.moves&&o),_=Boolean(t&&d&&g&&d.id!==t.state.id);return{options:m,selected:d,move:_,select:(u)=>{if(a(u),t&&u!==t.state.id)p(!0)},toggle:p}},$o=({choice:e,disabled:t})=>i("div",{class:"lin-move-row",children:[i(Et,{label:"Move the issue to",checked:e.move,disabled:t||e.options.length===0,onChange:e.toggle},void 0,!1,void 0,this),e.options.length>0&&i(Uo,{value:e.selected?.id??null,options:e.options.map((n)=>({id:n.id,label:n.name})),disabled:t,onChange:e.select},void 0,!1,void 0,this)]},void 0,!0,void 0,this);$e();We();Pe();Ze();Te();Ps();Xt();var Xl=({identifier:e,source:t,label:n="Write Plan",doneLabel:o="Plan Written",size:r="sm",variant:s="outline",disabled:a,onBusy:c})=>{let[p,m]=A(!1),[d,g]=A(!1),_=async()=>{m(!0),c?.(!0);try{let u=await kn({identifier:e},t);g(!0),fe("issue"),await z(x,"success",u.document?`Added a concise plan to ${e}, with the full plan in a linked document`:`Added the plan to ${e}`)}catch(u){await z(x,"error",`Could not add the plan to ${e}: ${Ve(u)}`)}finally{m(!1),c?.(!1)}};return i("span",{class:"lin-inline",title:`Adds the plan from ${t.title} to the end of ${e}'s description and starts nothing. A plan added before is replaced.`,children:i(Oe,{label:d?o:n,variant:s,size:r,loading:p,disabled:a||p,onClick:()=>{_()}},void 0,!1,void 0,this)},void 0,!1,void 0,this)};Ge();Ps();Po();St();ys();var Go=(e)=>e instanceof Error?e.message:String(e),Qu=(e)=>e.replace(/\/+$/,"").split("/").pop()||e,Wl=({identifier:e,source:t,detail:n,onClose:o,onDone:r,fill:s,planText:a})=>{let[c,p]=A(n??null),[m,d]=A(null),[g,_]=A(!0),[u,y]=A(null),[C,O]=A(!1),[k,b]=A(null),[j,G]=A(null),[P,le]=A(null),[K,q]=A(null),[ie,Z]=A(!1),[W,S]=A(!1),[T,me]=A(!1),h=Do("build",c,u,g),[Y,ke]=A(""),[Ie,ne]=A(!1);if(he(()=>{let L=!0;return le(null),q(null),bn({source:t,identifier:e,...a?{planText:a}:{}}).then((B)=>{if(L)le(B),Z(B.postPlan)},(B)=>{if(L)q(Go(B))}),()=>{L=!1}},[e,t.sessionId,a]),he(()=>{let L=!0;return Promise.all([n?Promise.resolve(n):F(nt,{id:e}).then((B)=>B.issue),hn().catch(()=>!0)]).then(([B,J])=>{if(!L)return;p(B),_(J),gn(B.team.id).then((ze)=>{if(L)y(ze)},()=>{return})},(B)=>{if(L)d(Go(B))}),()=>{L=!1}},[e,n]),j)return i("div",{class:"lin-build","data-state":"started",children:i("div",{class:"sui-small",children:j},void 0,!1,void 0,this)},void 0,!1,void 0,this);if(m)return i(Ue,{tone:"error",title:"Could not read the issue",body:m,action:{label:"Close",onClick:o}},void 0,!1,void 0,this);if(!c)return i(qt,{label:"Reading the issue"},void 0,!1,void 0,this);let ot=Ll(c),w=async()=>{O(!0),b(null);try{let L=await kn(c,t,T,a);fe("issue"),await z(x,"success",L.document?`Added a concise plan to ${c.identifier}, with the full plan in a linked document.`:`Added the plan to ${c.identifier}.`),S(!0)}catch(L){b(Go(L))}finally{O(!1)}},de=async()=>{O(!0),b(null);try{let L=await Vl(c,t,{move:h.move,post:ie&&Boolean(P),force:T,state:h.selected,lastState:u,...Y?{model:Y}:{},...a?{planText:a}:{}});if(L.moved&&L.target)Sn(c.team.id,L.target.name).catch(()=>{return});if(L.moveError)await z(x,"error",`Build started, but ${c.identifier} was not moved: ${L.moveError}`);let B=`${L.postedDocument?"Added a concise plan and full plan document to the issue and started":L.posted?"Added the plan to the issue and started":"Started"} a build for ${c.identifier}${L.moved?` and moved it to ${L.target.name}`:""}.`;if(await z(x,"success",B),G(B),L.moved)fe("block:");await vo(L.sessionId),r?.()}catch(L){b(Go(L))}finally{O(!1)}};return i("div",{class:s?"lin-build lin-build--fill":"lin-build","data-state":"options",children:[i("div",{class:"sui-small",children:["Builds from the last reply in ",i("strong",{children:t.title},void 0,!1,void 0,this),t.agent?` (${t.agent} agent)`:"",", in ",Qu(t.directory),", ",P?.lead?"as a session that lead starts under it":"as a new session",". It uses the build agent from Settings, on the model below."]},void 0,!0,void 0,this),K&&i(Ue,{tone:"warning",title:"The plan cannot be read yet",body:K},void 0,!1,void 0,this),P&&!P.isPlan&&i(Ue,{tone:"warning",title:"The last reply is not a plan",body:'Ask the planning session: "Repeat the final plan in full, unchanged, as your last message. No question cards." Then reopen this. Writing or building from a chat answer would put the wrong text in the issue and the build.',action:T?void 0:{label:"Use It Anyway",onClick:()=>me(!0)}},void 0,!1,void 0,this),P?.workflow&&i(Ue,{tone:P.workflow.recommendation==="lead"?"warning":"info",title:ll(P.workflow),body:`${P.workflow.reason}${P.workflow.units.length?` Units: ${P.workflow.units.slice(0,5).join("; ")}${P.workflow.units.length>5?`; +${P.workflow.units.length-5} more`:""}`:""}`},void 0,!1,void 0,this),P?.earlier&&i("div",{class:"sui-muted sui-small",children:"The last reply in that session is not the plan, so this is the latest reply that was."},void 0,!1,void 0,this),P&&i("pre",{class:"lin-build-plan",children:s?P.plan.trim():rl(P.plan)},void 0,!1,void 0,this),k&&i(Ue,{tone:"error",title:"Could not start the build",body:k},void 0,!1,void 0,this),i(Nl,{blockers:ot,accepted:Ie,onChange:ne,action:"Start build anyway"},void 0,!1,void 0,this),i(Et,{label:"Add the plan to the issue description first",description:ie?`A plan section at the end of ${c.identifier}'s description, replaced if one is already there. A long plan becomes a concise summary with a linked full-plan document. Then the build starts.`:void 0,checked:ie&&Boolean(P),disabled:!P||C,onChange:Z},void 0,!1,void 0,this),i($o,{choice:h,disabled:C},void 0,!1,void 0,this),i(Lo,{role:"build",directory:t.directory,value:Y,onChange:ke,disabled:C},void 0,!1,void 0,this),i("div",{class:"sui-row",children:[i(Oe,{label:C?"Starting...":ie&&P?"Write Plan and Build":"Start Build",size:"sm",disabled:C||!P||!P.isPlan&&!T||ot.length>0&&!Ie,onClick:()=>{de()}},void 0,!1,void 0,this),i(Oe,{label:W?"Plan Written":"Write Plan",variant:"outline",size:"sm",disabled:C||!P||!P.isPlan&&!T,onClick:()=>{w()}},void 0,!1,void 0,this),i(Oe,{label:"Cancel",variant:"ghost",size:"sm",disabled:C,onClick:o},void 0,!1,void 0,this)]},void 0,!0,void 0,this)]},void 0,!0,void 0,this)},Kl=(e,t)=>{let[n,o]=A(void 0);return he(()=>{let r=!0;if(o(void 0),!e){o(null);return}return vl(e,t).then((s)=>{if(r)o(s)},()=>{if(r)o(null)}),()=>{r=!1}},[e,t]),n},Zu="Plan first: click Plan to start a planning session for this issue. Write Plan and Build work once it has a plan.",zl=({identifier:e,source:t,size:n,onBuild:o,building:r})=>{if(t)return i(ye,{children:[i(Xl,{identifier:e,source:t,size:n},void 0,!1,void 0,this),i(Oe,{label:"Build",variant:"outline",size:n,disabled:r,onClick:o},void 0,!1,void 0,this)]},void 0,!0,void 0,this);let s=t===null?Zu:void 0;return i("span",{class:"lin-inline lin-plan-first",title:s,"aria-label":s,children:[i(Oe,{label:"Write Plan",variant:"outline",size:n,disabled:!0,onClick:()=>{return}},void 0,!1,void 0,this),i(Oe,{label:"Build",variant:"outline",size:n,disabled:!0,onClick:()=>{return}},void 0,!1,void 0,this)]},void 0,!0,void 0,this)};lt();ho();Te();Te();$e();Pt();Ze();$e();Ge();Vt();var ep=async(e)=>{let t=await F(Ft,{filter:Kt(e)}),n=new Map;for(let r of t.issues.nodes)n.set(r.identifier.toUpperCase(),r);let o=[...new Set(t.issues.nodes.filter((r)=>r.state.type==="started").map((r)=>r.team.id))];if(o.length>0)try{nc(zc((await F(Ha,{teamIds:o})).workflowStates.nodes))}catch{}return n},ql=(e)=>Xe(e.length>0?`block:${e.join(",")}`:null,()=>ep(e));var Yt=({ids:e,children:t})=>{let n=ql(e);if(n.data)return i(ye,{children:t(n.data)},void 0,!1,void 0,this);if(n.error){let o=n.error instanceof Ee?n.error:new Ee("network",String(n.error));if(o.kind==="disconnected")return i(Ul,{title:"Connect Linear",body:"Sign in to Linear in OpenChamber to see these issues.",action:{label:"Connect Linear",onClick:()=>{x.oauthStart()}}},void 0,!1,void 0,this);return i(Ue,{tone:"error",title:"Could not load from Linear",body:o.message,action:{label:"Retry",onClick:()=>n.refresh()}},void 0,!1,void 0,this)}return i("div",{class:"lin-block-wait",children:i(qt,{label:"Loading from Linear"},void 0,!1,void 0,this)},void 0,!1,void 0,this)},xn=({skipped:e,cut:t})=>{if(e.length===0&&t===0)return null;let n=[e.length>0?`Not an issue key: ${e.join(", ")}.`:"",t>0?`${t} more not shown.`:""].filter(Boolean);return i("div",{class:"sui-small sui-muted",children:n.join(" ")},void 0,!1,void 0,this)},Jt=({id:e})=>i("div",{class:"lin-block-missing sui-small sui-muted",children:[i("span",{class:"sui-mono",children:e},void 0,!1,void 0,this),i("span",{children:"Not found in Linear, or you cannot see it."},void 0,!1,void 0,this)]},void 0,!0,void 0,this);We();Pe();Ze();Te();$e();vt();Ge();Po();St();var Ms=(e)=>e instanceof Error?e.message:String(e),Yl=({issue:e,plan:t,onClose:n})=>{let o=t?"plan":"session",[r,s]=A(null),[a,c]=A(null),[p,m]=A(!0),[d,g]=A(!0),[_,u]=A(!1),[y,C]=A(null),[O,k]=A(null),[b,j]=A(null),[G,P]=A(null),[le,K]=A(null),[q,ie]=A(0),[Z,W]=A(null),[S,T]=A(null),me=Rt()?.directory??null,h=Do(t?"plan":"session",r,Z,d),[Y,ke]=A("");if(he(()=>{let w=!0;return s(null),c(null),Promise.all([F(nt,{id:e.identifier}),hn().catch(()=>!0),gn(e.team.id).catch(()=>null),Co().catch(()=>!1)]).then(([de,L,B,J])=>{if(!w)return;s(de.issue),g(L),W(B),j(J),Al(me,de.issue.branchName).then((ze)=>{if(w)P(ze)})},(de)=>{if(w)c(Ms(de))}),()=>{w=!1}},[e.identifier]),S)return i("div",{class:"lin-block-start","data-state":"started",children:i("div",{class:"sui-small",children:S},void 0,!1,void 0,this)},void 0,!1,void 0,this);if(a)return i("div",{class:"lin-block-start",children:i(Ue,{tone:"error",title:"Could not read the issue",body:a,action:{label:"Close",onClick:n}},void 0,!1,void 0,this)},void 0,!1,void 0,this);if(!r)return i("div",{class:"lin-block-start",children:i(qt,{label:"Reading the issue"},void 0,!1,void 0,this)},void 0,!1,void 0,this);let Ie=y??G,ne=_s(r.branchName,q),ot=async()=>{u(!0),K(null);try{let w=await(t?wl:Il)(r,{worktree:p,move:h.move,existing:Ie,branch:ne,state:h.selected,directoryHint:me,...t&&Y?{model:Y}:{},...t&&b!==null?{lead:b,existingSession:O}:{}});if(!w.started){C(w.directory),k(w.session??null),K(w.error??null);return}if(w.moveError)await z(x,"error",`The ${o} started, but ${r.identifier} was not moved: ${w.moveError}`);if(!t&&w.moved&&w.target)Sn(r.team.id,w.target.name).catch(()=>{return});let de=`Started a ${o} for ${r.identifier}${w.moved?` and moved it to ${w.target.name}`:""}.`;if(await z(x,"success",de),T(de),w.moved)fe("block:");await vo(w.sessionId)}catch(w){let de=p&&!Ie;if(de)ie((B)=>B+1);let L=de?` A branch named ${ne} may already exist. Start again to try ${_s(r.branchName,q+1)}, or turn off "Work in a new worktree".`:"";K(`${Ms(w).replace(/\.+$/,"")}.${L}`),await z(x,"error",`Could not start a ${o}: ${Ms(w)}`)}finally{u(!1)}};return i("div",{class:"lin-block-start","data-state":"options",children:[y&&i(Ue,{tone:"warning",title:`The worktree is ready, but the ${o} did not start`,body:`Retry starts the ${o} in ${y}.`},void 0,!1,void 0,this),!y&&G&&i(Ue,{tone:"info",title:"This issue already has a worktree",body:`The session starts in ${G}, on branch ${r.branchName}.`},void 0,!1,void 0,this),t&&!y&&i("div",{class:"sui-muted sui-small",children:b?"Makes the worktree with one lead session. The lead starts the plan as a session nested under it, with the plan agent from Settings on the model below, and later the build the same way. The plan changes no files.":"Makes the worktree, then starts a planning session in it with the plan agent from Settings, on the model below. It plans and stops: it changes no files."},void 0,!1,void 0,this),le&&i(Ue,{tone:"error",title:`Could not start a ${o}`,body:le},void 0,!1,void 0,this),i(Et,{label:Ie?"Work in the existing worktree":"Work in a new worktree",description:`Branch ${ne}`,checked:p||Boolean(Ie),disabled:Boolean(Ie)||_,onChange:m},void 0,!1,void 0,this),i($o,{choice:h,disabled:_},void 0,!1,void 0,this),t&&i(Lo,{role:"plan",directory:me,value:Y,onChange:ke,disabled:_},void 0,!1,void 0,this),i("div",{class:"sui-row",children:[i(Oe,{label:_?"Starting...":y?"Retry in That Worktree":G?"Start in That Worktree":t?"Start Plan":"Start Session",size:"sm",disabled:_,onClick:()=>{ot()}},void 0,!1,void 0,this),i(Oe,{label:"Cancel",variant:"ghost",size:"sm",disabled:_,onClick:n},void 0,!1,void 0,this)]},void 0,!0,void 0,this)]},void 0,!0,void 0,this)};var tp=({issue:e})=>{let[t,n]=A(null),[o,r]=A(null),s=Kl(Rt()?.directory??null,e.identifier),a=e.labels.nodes;return i("div",{onContextMenu:(c)=>{c.preventDefault(),r({x:c.clientX,y:c.clientY})},children:[i(Ta,{class:"lin-block-card",children:[i("div",{class:"lin-block-title",children:[i(At,{type:e.state.type,color:e.state.color,teamId:e.team.id,stateId:e.state.id,size:16},void 0,!1,void 0,this),i("span",{class:"lin-block-key sui-mono sui-muted",children:e.identifier},void 0,!1,void 0,this),i("span",{class:"lin-block-name",children:e.title},void 0,!1,void 0,this)]},void 0,!0,void 0,this),i(ba,{items:[["Status",i("span",{class:"lin-block-value",children:[i(At,{type:e.state.type,color:e.state.color,teamId:e.team.id,stateId:e.state.id},void 0,!1,void 0,this),e.state.name]},void 0,!0,void 0,this)],["Priority",i("span",{class:"lin-block-value",children:[i(Ct,{priority:e.priority},void 0,!1,void 0,this),_o[e.priority]]},void 0,!0,void 0,this)],["Assignee",e.assignee?i("span",{class:"lin-block-value",children:[i(_t,{name:e.assignee.name,url:e.assignee.avatarUrl},void 0,!1,void 0,this),e.assignee.name]},void 0,!0,void 0,this):i("span",{class:"sui-muted",children:"Unassigned"},void 0,!1,void 0,this)],...e.project?[["Project",i("span",{class:"lin-block-value",children:[i(Ot,{icon:e.project.icon,color:e.project.color},void 0,!1,void 0,this),e.project.name]},void 0,!0,void 0,this)]]:[],...a.length>0?[["Labels",i("span",{class:"lin-block-value lin-block-chips",children:a.map((c)=>i(fo,{label:c},c.id,!1,void 0,this))},void 0,!1,void 0,this)]]:[],...e.dueDate?[["Due",i(be,{children:Qe(e.dueDate)},void 0,!1,void 0,this)]]:[],["Updated",i("span",{class:"sui-muted",children:Ia(e.updatedAt)},void 0,!1,void 0,this)]]},void 0,!1,void 0,this),i("div",{class:"sui-row",children:[i(Oe,{label:"Open in Linear",variant:"outline",size:"sm",onClick:()=>{x.openUrl(e.url)}},void 0,!1,void 0,this),i(Oe,{label:"Start Session",variant:"outline",size:"sm",disabled:t==="session",onClick:()=>n("session")},void 0,!1,void 0,this),i(Oe,{label:"Plan",variant:"outline",size:"sm",disabled:t==="plan",onClick:()=>n("plan")},void 0,!1,void 0,this),i(zl,{identifier:e.identifier,source:s,size:"sm",building:t==="build",onBuild:()=>n("build")},void 0,!1,void 0,this)]},void 0,!0,void 0,this),(t==="session"||t==="plan")&&i(Yl,{issue:e,plan:t==="plan",onClose:()=>n(null)},void 0,!1,void 0,this),t==="build"&&s&&i("div",{class:"lin-block-start",children:i(Wl,{identifier:e.identifier,source:s,onClose:()=>n(null)},void 0,!1,void 0,this)},void 0,!1,void 0,this)]},void 0,!0,void 0,this),o&&i(bo,{issue:e,x:o.x,y:o.y,propertiesOnly:!0,onClose:()=>r(null)},void 0,!1,void 0,this)]},void 0,!0,void 0,this)},Jl=({args:e})=>{let{ids:t}=Wt(e.id),n=t[0];if(!n)return i("div",{class:"sui-muted",children:"LinearIssue needs an issue identifier such as ENG-123."},void 0,!1,void 0,this);return i(Yt,{ids:[n],children:(o)=>{let r=o.get(n);return r?i(tp,{issue:r},void 0,!1,void 0,this):i(Jt,{id:n},void 0,!1,void 0,this)}},void 0,!1,void 0,this)};Pe();lt();var np=new Set(["id","status","assignee","priority","project","dueDate","cycle","estimate","labels","links","created","changes"]),Bo=({issue:e,selected:t,cursor:n,properties:o=np,hideProject:r,compact:s,subIssues:a,extras:c,depth:p=0,disabled:m,checked:d,onToggleCheck:g,onOpen:_})=>i("div",{class:"lin-issue-row",role:"button",tabIndex:m?-1:0,"aria-selected":t?"true":"false","aria-disabled":m?"true":void 0,"data-cursor":n?"true":"false","data-issue":e.identifier,"data-checked":d?"true":void 0,"data-depth":p||void 0,style:p?{paddingLeft:`${8+p*22}px`}:void 0,onClick:()=>{if(!m)_(e)},onKeyDown:(u)=>{if(u.target!==u.currentTarget||m)return;if(u.key==="Enter"||u.key===" ")u.preventDefault(),_(e)},title:e.title,children:[g&&i("input",{type:"checkbox",class:"lin-select-box","aria-label":`Select ${e.identifier}`,checked:d??!1,onClick:(u)=>u.stopPropagation(),onChange:(u)=>g(e,u.currentTarget.checked)},void 0,!1,void 0,this),o.has("priority")||s?i(Ct,{priority:e.priority},void 0,!1,void 0,this):null,o.has("id")||s?i("span",{class:"lin-issue-key sui-mono",children:e.identifier},void 0,!1,void 0,this):null,o.has("status")||s?i(At,{type:e.state.type,color:e.state.color,teamId:e.team.id,stateId:e.state.id},void 0,!1,void 0,this):null,i("span",{class:"lin-issue-title",children:e.title},void 0,!1,void 0,this),!s&&i("span",{class:"lin-issue-meta",children:i(_c,{issue:e,properties:o,subIssues:a,hideProject:r,extras:c},void 0,!1,void 0,this)},void 0,!1,void 0,this),(o.has("assignee")||s)&&(e.assignee?i("span",{class:"lin-meta-assignee",title:e.assignee.name,children:i(_t,{name:e.assignee.name,url:e.assignee.avatarUrl},void 0,!1,void 0,this)},void 0,!1,void 0,this):i("span",{class:"lin-avatar-empty","aria-label":"No assignee"},void 0,!1,void 0,this)),!s&&o.has("created")&&i("span",{class:"lin-meta-created sui-small sui-muted",title:"Created",children:Qe(e.createdAt)},void 0,!1,void 0,this),!s&&o.has("updated")&&i("span",{class:"lin-meta-updated sui-small sui-muted",title:"Updated",children:Qe(e.updatedAt)},void 0,!1,void 0,this)]},void 0,!0,void 0,this);Pt();Te();var Us=new Set(["id","status","assignee","priority","labels","dueDate"]),Ql=({args:e})=>{let{ids:t,skipped:n,cut:o}=Wt(e.ids),r=Wc(e.title),[s,a]=A(null);if(t.length===0)return i(ln,{title:r||void 0,children:[i("div",{class:"sui-muted",children:"No issue identifiers to show."},void 0,!1,void 0,this),i(xn,{skipped:n,cut:o},void 0,!1,void 0,this)]},void 0,!0,void 0,this);return i(ln,{title:r||void 0,children:[i(Yt,{ids:t,children:(c)=>i(ye,{children:[i("div",{class:"lin-groups lin-block-rows",onContextMenu:(p)=>{let m=p.target?.closest("[data-issue]")?.dataset.issue;if(!m||!c.has(m))return;p.preventDefault(),a({id:m,x:p.clientX,y:p.clientY})},children:t.map((p)=>{let m=c.get(p);return m?i(Bo,{issue:m,properties:Us,onOpen:(d)=>{x.openUrl(d.url)}},p,!1,void 0,this):i(Jt,{id:p},p,!1,void 0,this)})},void 0,!1,void 0,this),s&&c.has(s.id)&&i(bo,{issue:c.get(s.id),x:s.x,y:s.y,propertiesOnly:!0,onClose:()=>a(null)},void 0,!1,void 0,this)]},void 0,!0,void 0,this)},void 0,!1,void 0,this),i(xn,{skipped:n,cut:o},void 0,!1,void 0,this)]},void 0,!0,void 0,this)};We();Pe();Pt();Te();var Zl=({args:e,answered:t})=>{let{ids:n,skipped:o,cut:r}=Wt(e.ids),s=Kc(e.question),[a,c]=A(null),[p,m]=A(!1),d=t??a,g=gs(t)??a,_=async(u)=>{if(p||d)return;m(!0);try{await x.answerBlock(qc(u)),c(u.identifier)}catch(y){await z(x,"error",`Could not send your choice: ${y instanceof Error?y.message:String(y)}`)}finally{m(!1)}};return i(ln,{title:s||"Pick an issue",children:[n.length===0?i("div",{class:"sui-muted",children:"No issues to choose from."},void 0,!1,void 0,this):i(Yt,{ids:n,children:(u)=>i("div",{class:"lin-groups lin-block-rows","data-answered":d?"true":"false",children:n.map((y)=>{let C=u.get(y);return C?i(Bo,{issue:C,properties:Us,selected:g===y,disabled:Boolean(d)||p,onOpen:(O)=>{_(O)}},y,!1,void 0,this):i(Jt,{id:y},y,!1,void 0,this)})},void 0,!1,void 0,this)},void 0,!1,void 0,this),i(xn,{skipped:o,cut:r},void 0,!1,void 0,this),d?i("div",{class:"sui-small sui-muted","data-state":"answered",children:t?`${gs(t)?"You chose":"You answered"}: ${t}`:`You chose ${a}.`},void 0,!1,void 0,this):n.length>0&&i("div",{class:"sui-small sui-muted",children:"Click an issue to choose it."},void 0,!1,void 0,this)]},void 0,!0,void 0,this)};var op=({call:e})=>{switch(e.name){case"LinearIssue":return i(Jl,{args:e.args},void 0,!1,void 0,this);case"LinearIssueList":return i(Ql,{args:e.args},void 0,!1,void 0,this);case"LinearPickIssue":return i(Zl,{args:e.args,answered:e.answered},void 0,!1,void 0,this);default:return i("div",{class:"sui-muted",children:["The Linear+ extension has no block called ",e.name.slice(0,40),"."]},void 0,!0,void 0,this)}},rp=()=>{Rt();let[e,t]=A(null),n=Ne(null);return he(()=>x.onBlock(t),[]),he(()=>{let o=n.current;if(!o)return;let r=0,s=new ResizeObserver(()=>{let a=Math.min(Math.ceil(o.getBoundingClientRect().height),Cn);if(a===r)return;r=a,x.setHeight(a).catch(()=>{return})});return s.observe(o),()=>s.disconnect()},[]),i("div",{class:"lin-block",ref:n,style:{maxHeight:Cn},children:e?i(op,{call:e},`${e.name}:${JSON.stringify(e.args)}`,!1,void 0,this):i("div",{class:"sui-muted",children:"Waiting for the agent"},void 0,!1,void 0,this)},void 0,!1,void 0,this)};Li(i(rp,{},void 0,!1,void 0,this),document.getElementById("root"));})();
