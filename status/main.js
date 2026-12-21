(()=>{var h=(e,t,n)=>()=>{if(e)try{t=e(e=0)}catch(r){n=[r]}if(n)throw n[0];return t};function ct(e){e&&e.parentNode&&e.remove()}function mn(e,t,n,r,o){var s={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:Dt,__v:o||++ii,__i:-1,__u:0};return!o&&W.vnode&&W.vnode(s),s}function Se(e){return e.children}function _n(e,t){this.props=e,this.context=t,this.__g=0}function nt(e,t){if(t==null)return e.__&&nt(e.__,e.__i+1);for(var n;t<e.__k.length;t++)if((n=e.__k[t])&&n.__e)return n.__e;return typeof e.type!="function"||e.props.__P?null:nt(e)}function nu(e){var t,n=e.__v,r=n.__e,o=[],s=[],i=e.__P;i&&((t=lt({constructor:Dt},n)).__v=n.__v+1,W.vnode&&W.vnode(t),Hr(i,t,n,e.__n,i.namespaceURI,32&n.__u?[r]:null,o,r||nt(n),32&n.__u,s),t.__v=n.__v,t.__.__k[t.__i]=t,_i(o,t,s),n.__=n.__e=null,t.__e!=r&&di(t))}function di(e){if((e=e.__)&&e.__c&&!e.props.__P)return e.__e=null,e.__k.some(function(t){return t&&(e.__e=t.__e)}),di(e)}function oi(e){(8&e.__g||(e.__g|=8,tt.push(e),Sn++))&&Lr==W.debounceRendering||((Lr=W.debounceRendering)||queueMicrotask)(ui)}function ui(){try{for(var e,t=1;tt.length;)tt.length>t&&tt.sort(ai),e=tt.shift(),t=tt.length,8&e.__g&&nu(e)}finally{(Sn=tt.length)&&(Lr||queueMicrotask)(ui)}}function pi(e,t,n,r,o,s,i,a,c,u,l){var m,E,p,S,x,O,T=r.__k||Tn,R=t.length;for(c=ru(n,t,T,c,R),m=0;m<R;m++)(p=n.__k[m])!=null&&(E=~p.__i&&T[p.__i]||gn,p.__i=m,O=Hr(e,p,E,o,s,i,a,c,u,l),S=p.__e,(E.ref!=p.ref||8&E.__u)&&(E.ref&&Br(E.ref,null,p,E),p.ref&&l.push(p.ref,p.__c||S,p)),x=x||S,4&p.__u?(c=fi(p,c,e,!E.__v),E.__e&&(E.__e=null)):typeof p.type=="function"&&O!==void 0?c=O:S&&(c=S.nextSibling),p.__u&=-21);return n.__e=x,c}function ru(e,t,n,r,o){var s,i,a,c,u,l,m,E,p,S=n.length,x=S,O=0,T=0,R=e.__k=Array(o);for(s=0;s<o;s++)(i=t[s])!=null&&typeof i!="boolean"&&typeof i!="function"?(typeof i!="object"||i.constructor===String?i=R[s]=mn(null,i):Gr(i)?i=R[s]=mn(Se,{children:i}):i.constructor===Dt&&i.__b?i=R[s]=mn(i.type,i.props,i.key,i.ref,i.__v):R[s]=i,c=s+O,i.__=e,i.__b=e.__b+1,a=null,~(u=i.__i=ou(i,n,c,x))&&(x--,(a=n[u])&&(a.__u|=2)),a&&a.__v?(i.__u|=16,u==c-1?O--:u==c+1?O++:u!=c&&(u>c?O--:O++,T=1)):(~u||(o>S?O--:o<S&&O++),typeof i.type!="function"&&(i.__u|=4))):R[s]=null;if(T){for(l=[],m=[],s=0;s<o;s++)if((i=R[s])&&16&i.__u){for(O=0,E=l.length;O<E;)l[p=O+E>>1]<i.__i?O=p+1:E=p;l[O]=i.__i,m[s]=O+1}for(O=l.length;s--;)m[s]&&(m[s]==O?O--:R[s].__u|=4)}if(x)for(s=0;s<S;s++)!(a=n[s])||2&a.__u||(a.__e==r&&(r=nt(a)),Xr(a,a));return r}function fi(e,t,n,r){var o,s,i,a;if(typeof e.type=="function"){if(e.props.__P)return t;if(o=e.__k)for(s=0;s<o.length;s++)o[s]&&(o[s].__=e,t=fi(o[s],t,n,!1));return t}for(t&&!t.parentNode&&(t=nt(e))&&!t.parentNode&&(t=null),i=e.__e,a=t;a&&a.nodeType==8;)a=a.nextSibling;for(i!=a&&(!r&&n.moveBefore&&i.parentNode?n.moveBefore(i,t):n.insertBefore(i,t||null)),t=i;(t=t&&t.nextSibling)&&t.nodeType==8&&!t.data.startsWith("$s"););return t}function ou(e,t,n,r){var o,{key:s,type:i}=e,a=t[n],c=a&&!(2&a.__u);if(a===null&&s==null||c&&s==a.key&&i==a.type)return n;if(r>(c?1:0)){for(o=n-1;o>=0;o--)if((a=t[o])&&!(2&a.__u)&&s==a.key&&i==a.type)return o;for(o=n+1;o<t.length;o++)if((a=t[o])&&!(2&a.__u)&&s==a.key&&i==a.type)return o}return-1}function si(e,t,n){n==null&&(n=""),t[0]=="-"?e.setProperty(t,n):e[t]=n}function pn(e,t,n,r,o){var s,i;if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof r=="string"&&(e.style.cssText=r=""),r)for(t in r)n&&t in n||si(e.style,t);if(n)for(t in n)r&&n[t]==r[t]||si(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")typeof n!="function"&&(n=null),typeof r!="function"&&(r=null),(e.__e||(e.__e={}))[t]=n,n&&r||(i=Dr[t]||(Dr[t]=su(t)),(e.__a||(e.__a={}))[t]=$r,s=t!=(t=t.replace(ci,"$1")),(t=t.slice(2))[0]<"a"&&(t=t.toLowerCase()),n?e.addEventListener(t,i,s):e.removeEventListener(t,i,s));else{if(o=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{return void(e[t]=n==null?"":n)}catch(a){}if(typeof n=="function")return;n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n)}}function su(e){return function(t){var n=this.__e;if(n){if(n=n[e],t[fn]==null)t[fn]=$r++;else if(t[fn]<this.__a[e])return;return n(W.event?W.event(t):t)}}}function Hr(e,t,n,r,o,s,i,a,c,u){var l,m,E,p,S,x,O,T,R,w,L,ie,ce,le,Y,P,Q,Ee,b=t.type;if(t.constructor!==Dt)return null;128&n.__u&&(c=32&n.__u,l=n.__c.__z)&&(t.__u|=c,m=s=[],l.nodeType==8?a=En(l,s):s.push(l),a=s[0]||a),(l=W.__b)&&l(t);e:if(typeof b=="function"){E=i.length;try{if(T=t.props,R=(l=b.prototype)&&l.render,w=(l=b.contextType)&&r[l.__c],L=l?w?w.props.value:l.__:r,(p=n.__c)?(t.__c=p,2&p.__g&&(p.__g|=1)):(R?t.__c=p=new b(T,L):(t.__c=p=new _n(T,L),p.constructor=b,p.render=au),w&&w.sub(p),p.state||(p.state={}),p.__n=r,p.__g|=8,p.__h=[],p.__k=[]),R&&(p.__s||(p.__s=p.state),b.getDerivedStateFromProps&&(p.__s==p.state&&(p.__s=lt({},p.__s)),lt(p.__s,b.getDerivedStateFromProps(T,p.__s)))),S=p.props,x=p.state,p.__v=t,n.__c){if(T!==S&&R&&!b.getDerivedStateFromProps&&p.componentWillReceiveProps&&p.componentWillReceiveProps(T,L),t.__v==n.__v&&!(8&p.__g)||!(4&p.__g)&&p.shouldComponentUpdate&&p.shouldComponentUpdate(T,p.__s,L)===!1){t.__v!=n.__v&&(p.props=T,p.state=p.__s,p.__g&=-9),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(y){y&&(y.__=t)}),Tn.push.apply(p.__h,p.__k),p.__k=[],p.__h.length&&i.push(p),a=nt(n);break e}p.componentWillUpdate&&p.componentWillUpdate(T,p.__s,L),R&&p.componentDidUpdate&&p.__h.push(function(){p.componentDidUpdate(S,x,O)})}else R&&!b.getDerivedStateFromProps&&p.componentWillMount&&p.componentWillMount(),R&&p.componentDidMount&&p.__h.push(p.componentDidMount);p.context=L,p.props=T,p.__P=e,p.__g&=-5,ie=W.__r,ce=R?25:0;do p.__g&=-9,ie&&ie(t),l=p.render(p.props,p.state=p.__s,p.context);while(8&p.__g&&++ce<25);R&&(Tn.push.apply(p.__h,p.__k),p.__k=[]),p.state=p.__s,p.getChildContext&&(r=lt({},r,p.getChildContext())),R&&n.__c&&p.getSnapshotBeforeUpdate&&(O=p.getSnapshotBeforeUpdate(S,x)),le=l&&l.type===Se&&l.key==null?l.props.children:l,T.__P&&(l=a,o=(e=T.__P).namespaceURI,c=s=null,n.props&&n.props.__P!=e&&(n.__k.some(function(y){y&&Xr(y,y)}),n.__k=null),a=n.__k?nt(n,0):null),a=pi(e,Gr(le)?le:[le],t,n,r,o,s,i,a,c,u),T.__P&&(t.__e=null,a=l),t.__u&=-161,m&&m.some(ct),p.__h.length&&i.push(p),1&p.__g&&(p.__g&=-4)}catch(y){if(i.length=E,t.__v=null,c||s)if(y&&y.then){if(t.__u|=128|c,s){for(~(Q=s.indexOf(a||void 0))||(Q=s.length);(Ee=s[Q-1])&&Ee.nodeType==8;)Q--;for(;Q<s.length;Q++)if(Ee=s[Q])if(s[Q]=null,Y){if(Ee==P)break}else{if(Ee.nodeType!=8)break;Ee.data.startsWith("$s")&&(P=En(Y=Ee))}}if(!Y){for(;a&&a.nodeType==8&&a.nextSibling;)a=a.nextSibling;Y=a}(l=En(Y=t.__c.__z||(t.__c.__z=Y)))?(t.__e=Y,a=l):t.__e=a,a=a&&a.nextSibling}else s&&s.some(ct);else t.__e=n.__e;t.__k||(t.__k=n.__k||[]),y&&y.then||mi(t),W.__e(y,t,n)}}else a=t.__e=iu(n.__e,t,n,r,o,s,i,c,u,e);return(l=W.diffed)&&l(t),a}function En(e,t){if(e&&e.nodeType==8&&e.data.startsWith("$s"))for(var n=1;e=e.nextSibling;){if(e.nodeType==8){if(e.data.startsWith("$s"))n++;else if(e.data.startsWith("/$s")&&!--n)return e}t&&t.push(e)}}function mi(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some(mi))}function _i(e,t,n){for(var r=0;r<n.length;)Br(n[r++],n[r++],n[r++]);W.__c&&W.__c(t,e),e.some(function(o){try{e=o.__h,o.__h=[],e.some(function(s){s.call(o)})}catch(s){W.__e(s,o.__v)}})}function iu(e,t,n,r,o,s,i,a,c,u){var l,m,E,p,S,x,O,T,R=n.props||gn,{props:w,type:L}=t;if(L=="svg"?o="http://www.w3.org/2000/svg":L=="math"?o="http://www.w3.org/1998/Math/MathML":o||(o="http://www.w3.org/1999/xhtml"),s){for(l=0;l<s.length;l++)if((S=s[l])&&(L?S.localName==L:S.nodeType==3)){e=S,s[l]=null;break}}if(!e){if(T=u.ownerDocument||document,!L)return T.createTextNode(w);e=T.createElementNS(o,L,w.is?w:u),a&&(W.__m&&W.__m(t,s),a=!1),s=null}if(L){if(u=L=="template"&&e.content||e,s=L=="textarea"&&w.defaultValue!=null?null:s&&li.call(u.childNodes),!a&&s)for(R={},l=0;l<e.attributes.length;l++)R[(S=e.attributes[l]).name]=S.value;for(l in R)S=R[l],l=="dangerouslySetInnerHTML"?E=S:l=="children"||(l in w)||l=="value"&&("defaultValue"in w)||l=="checked"&&("defaultChecked"in w)||pn(e,l,null,S,o);for(l in w)S=w[l],l=="children"?p=S:l=="dangerouslySetInnerHTML"?m=S:l=="value"?x=S:l=="checked"?O=S:a&&typeof S!="function"||R[l]===S||pn(e,l,S,R[l],o);m?(a||E&&(m.__html==E.__html||m.__html==e.innerHTML)||(e.innerHTML=m.__html),t.__k=[]):(E&&(e.textContent=""),(L=="foreignObject"||o=="http://www.w3.org/1998/Math/MathML"&&tu.test(L))&&(o="http://www.w3.org/1999/xhtml"),pi(u,Gr(p)?p:[p],t,n,r,o,s,i,s?s[0]:n.__k&&nt(n,0),a,c),s&&s.some(ct)),a&&L!="textarea"||(l="value",L=="progress"&&x==null?e.removeAttribute(l):x==null||x===e[l]&&(L!="progress"||x)||pn(e,l,x,R[l],o),l="checked",O!=null&&O!=e[l]&&pn(e,l,O,R[l],o))}else R===w||a&&e.data==w||(e.data=w);return e}function Br(e,t,n,r){try{typeof e=="function"?t?t.__x=e(t)||1:r&&(r=r.__c||r.__e)&&(t=r.__x)&&(r.__x=null,typeof t=="function"?t():e(null)):e.current=t}catch(o){W.__e(o,n)}}function Xr(e,t,n){var r,o,s,i;if(W.unmount&&W.unmount(e),!(r=e.ref)||r.current&&r.current!=e.__e||Br(r,null,t,e),r=e.__c){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(a){W.__e(a,t)}r.__P=r.__n=null}if(r=e.__k)for(i=0;i<r.length;i++)r[i]&&Xr(r[i],t,typeof e.type!="function"||n&&!e.props.__P);!n&&(r=e.__c)&&(r=r.__z)&&(o=En(r,s=[]))&&(r==e.__e&&s.some(ct),ct(o),ct(r)),n||ct(e.__e),e.__e=e.__c=e.__=null}function au(e,t,n){return this.constructor(e,n)}function Ei(e,t){var n,r,o,s;W.__&&W.__(e,t),t.nodeType==9&&(t=t.documentElement),r=(n=e&&32&e.__u)?null:t.__k,t.__k=mn(Se,{children:[e]}),o=[],s=[],Hr(t,t.__k,r||gn,gn,t.namespaceURI,r?null:t.firstChild?li.call(t.childNodes):null,o,r?r.__e:t.firstChild,n,s),_i(o,t.__k,s),t.__k.props.children=null}var W,ii,Zd,tt,Lr,Sn,ai,fn,ci,$r,Dr,eu,Dt,gn,Tn,tu,Gr,li,lt;var $t=h(()=>{Dt=Symbol.for("pv"),gn={},Tn=[],tu=/^m(i|n|o|s|text|space)$/,Gr=Array.isArray,li=Tn.slice,lt=Object.assign;W={__e:function(e,t,n,r){for(var o,s,i;t=t.__;)if((o=t.__c)&&!(1&o.__g)){o.__g|=4;try{if((i=(s=o.constructor)&&s.getDerivedStateFromError)&&o.setState(s.getDerivedStateFromError(e)),o.componentDidCatch&&(o.componentDidCatch(e,r||{}),i=1),i&&8&o.__g)return void(o.__g|=2)}catch(a){e=a}}throw Sn=0,e}},ii=0,Zd=function(e){return e!=null&&e.constructor===Dt},_n.prototype.setState=function(e,t){var n=this.__s;n&&n!=this.state||(n=this.__s=lt({},this.state)),typeof e=="function"&&(e=e(lt({},n),this.props)),e&&(lt(n,e),this.__v&&(t&&this.__k.push(t),oi(this)))},_n.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),oi(this))},_n.prototype.render=Se,tt=[],Sn=0,ai=function(e,t){return e.__v.__b-t.__v.__b},fn=Symbol(),ci=/(PointerCapture)$|Capture$/i,$r=0,Dr={},eu=0});function Kr(e,t){fe.__h&&fe.__h(ge,e,Bt||t),Bt=0;var n=ge.__H||(ge.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function B(e){return Bt=1,cu(ki,e)}function cu(e,t,n){var r=Kr(Ht++,2);if(r.t=e,!r.__c&&(r.__=[n?n(t):ki(void 0,t),function(s){var i=(r.__N||r.__)[0],a=r.t(i,s);Fr(i,a)||(r.__N=[a,r.__[1]],r.__c.setState({}))}],r.__c=ge,!ge.__f)){ge.__f=!0;var o=ge.shouldComponentUpdate;ge.shouldComponentUpdate=function(s,i,a){var c=this.__H;if(!c)return!0;var u=!1,l=this.props!=s;if(c.__.some(function(E){E.__N&&(u=!0,Fr(E.__[0],E.__N[0])||(l=!0))}),o){var m=o.call(this,s,i,a);return u?m||l:m}return!u||l}}return r.__}function J(e,t){var n=Kr(Ht++,3);!fe.__s&&bi(n.__H,t)&&(n.__P=!0,n.__=e,n.u=t,ge.__H.__h.push(n))}function Ne(e){return Bt=5,dt(function(){return{current:e}},[])}function dt(e,t){var n=Kr(Ht++,7);return bi(n.__H,t)&&(n.__=e(),n.__H=t),n.__}function We(e,t){return Bt=8,dt(function(){return e},t)}function lu(){var e;do{for(;e=Wr.shift();)try{Gt(e)}catch(n){fe.__e(n,{__:(e=e.__P)&&e.__v})}for(;e=xi.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(Gt),t.__h.some(Vr),t.__h=[]}catch(n){t.__h=[],fe.__e(n,e.__v)}}}while(Wr.length)}function du(e){var t,n=function(){clearTimeout(r),Ii&&cancelAnimationFrame(t),setTimeout(e)},r=setTimeout(n,35);Ii&&(t=requestAnimationFrame(n))}function Oi(e){e!=1&&Si==fe.requestAnimationFrame||((Si=fe.requestAnimationFrame)||du)(lu)}function Gt(e){var t=ge,n=e.__c;typeof n=="function"&&(e.__c=void 0,n()),ge=t}function Vr(e){var t=ge;e.__c=e.__(),ge=t}function bi(e,t){return!e||e.length!=t.length||t.some(function(n,r){return!Fr(n,e[r])})}function ki(e,t){return typeof t=="function"?t(e):t}var Ht,ge,jr,Si,Fr,Bt=0,xi,Wr,fe,gi,Ti,hi,yi,Ai,Ri,Ii;var xe=h(()=>{$t();Fr=Object.is,xi=[],Wr=[],fe=W,gi=fe.__b,Ti=fe.__r,hi=fe.diffed,yi=fe.__c,Ai=fe.unmount,Ri=fe.__;fe.__b=function(e){ge=null,gi&&gi(e)},fe.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),Ri&&Ri(e,t)},fe.__r=function(e){Ti&&Ti(e),Ht=0;var t=(ge=e.__c).__H;t&&(jr==ge?ge.__h=[]:(t.__h.some(Gt),t.__h.some(Vr),Ht=0),t.__h=[],t.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0})),jr=ge},fe.diffed=function(e){hi&&hi(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&Oi(xi.push(t)),t.__H.__.some(function(n){n.u&&(n.__H=n.u)})),jr=ge=null},fe.__c=function(e,t){t.some(function(n){try{n.__h.some(Gt),n.__h=n.__h.filter(function(r){return!r.__||Vr(r)})}catch(r){n.__h=[function(){throw r}]}}),yi&&yi(e,t)},fe.unmount=function(e){Ai&&Ai(e);var t,n,r=e.__c;r&&r.__H&&(r.__H.__.some(function(o){try{if(o.__P&&o.__c){if(n===void 0){for(n=e.__;n&&(!n.__c||!n.__c.__P);)n=n.__;n=n&&n.__c}o.__P=n,Oi(Wr.push(o))}else Gt(o)}catch(s){t=s}}),r.__H=void 0,t&&fe.__e(t,r.__v))};Ii=typeof requestAnimationFrame=="function"});var vi=()=>{};async function Te(e,t,n,r={}){let o=r.name??"extension",s={};for(let[i,a]of Object.entries(r.query??{}))if(a)s[i]=a;try{let i=await e.serviceRequest({method:t,path:n,...Object.keys(s).length?{query:s}:{},...r.body!==void 0?{body:JSON.stringify(r.body)}:{}}),a;try{a=JSON.parse(i.body)}catch{return{ok:!1,error:`The ${o} service answered something unreadable.`,code:"failed"}}if(i.status>=400&&a.ok===void 0)return{ok:!1,error:String(a.message??`Error ${i.status}`),code:"failed"};return a}catch(i){let a=i.code;if(a==="NO_SERVICE")return{ok:!1,error:`Approve the ${o} service in Settings > Extensions.`,code:"failed"};if(a==="SERVICE_FAILED")return{ok:!1,error:`The ${o} service did not start. Try again.`,code:"failed"};return{ok:!1,error:i instanceof Error?i.message:`Could not reach the ${o} service.`,code:"failed"}}}async function F(e,t,n,r={}){try{await e.toast({kind:t,message:n,...r.dismiss?{dismiss:!0}:{}})}catch{}}var Pe=h(()=>{vi()});var yt,Eu=30000,Yr=(e)=>{let t=yt.get(e);if(!t)t={at:0,listeners:new Set,revision:0},yt.set(e,t);return t},hn=(e)=>{for(let t of e.listeners)t()},Xe=(e,t,n=!1)=>{let r=Yr(e);if(r.promise)return r.promise;if(!n&&r.value!==void 0&&Date.now()-r.at<Eu)return Promise.resolve(r.value);let o=r.revision,s=t().then((i)=>{if(r.revision!==o)return r.at=0,r.value;return r.value=i,r.error=void 0,r.at=Date.now(),i},(i)=>{throw r.error=i,i}).finally(()=>{r.promise=void 0,hn(r)});return r.promise=s,hn(r),s},Ui=(e)=>{let t=[];for(let[n,r]of yt){if(r.value===void 0)continue;let o=e(n,r.value);if(o===r.value)continue;t.push([r,r.value]),r.value=o,r.revision+=1,hn(r)}return()=>{for(let[n,r]of t)n.value=r,n.revision+=1,hn(n)}},At=(e)=>{let t=yt.get(e);if(!t)return;if(t.at=0,t.listeners.size>0&&t.fetcher)Xe(e,t.fetcher,!0).catch(()=>{return})},X=(e)=>{for(let[t,n]of yt){if(!t.startsWith(e))continue;if(n.at=0,n.listeners.size>0&&n.fetcher)Xe(t,n.fetcher,!0).catch(()=>{return})}},be=(e,t)=>{let[,n]=B(0);J(()=>{if(!e)return;let o=Yr(e);o.fetcher=t;let s=()=>n((i)=>i+1);return o.listeners.add(s),Xe(e,t).catch(()=>{return}),()=>{o.listeners.delete(s)}},[e]),J(()=>{if(!e)return;let o=()=>{if(typeof document<"u"&&document.visibilityState==="hidden")return;let s=Yr(e);if(Date.now()-s.at<15000||!s.fetcher)return;Xe(e,s.fetcher,!0).catch(()=>{return})};if(typeof window<"u")window.addEventListener("focus",o);if(typeof document<"u")document.addEventListener("visibilitychange",o);return()=>{if(typeof window<"u")window.removeEventListener("focus",o);if(typeof document<"u")document.removeEventListener("visibilitychange",o)}},[e]);let r=e?yt.get(e):void 0;return{data:r?.value,error:r?.error,loading:Boolean(r?.promise)||e!==null&&r?.value===void 0&&r?.error===void 0,refresh:()=>{if(e)Xe(e,t,!0).catch(()=>{return})}}};var Le=h(()=>{xe();yt=new Map});var U="openchamber.sdk",N=1;var ke=()=>{};function Qr(e){let t=e.documentElement;if(t.hasAttribute("data-oc-scrollbar-activity"))return;t.setAttribute("data-oc-scrollbar-activity","");let n=new WeakMap;e.addEventListener("scroll",(r)=>{let o=r.target===e?t:r.target;if(!(o instanceof Element))return;if(!o.hasAttribute("data-oc-scrolling"))o.setAttribute("data-oc-scrolling","");let s=n.get(o);if(s!==void 0)clearTimeout(s);n.set(o,setTimeout(()=>{n.delete(o),o.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var Jr=`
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
`,Su;var yn=h(()=>{Su=`(${Qr.toString()})(document);`});var Zr=128,eo=65536;var An=128,Rn=65536;var to=()=>{};var rt=1024;var Xt=1024;var no=()=>{};var Ni=h(()=>{to();no()});var A,oe=(e,t=1024)=>{if(!e.trim()||e.length>t)throw new A("HOST_REJECTED",`Identity must contain 1 to ${t} characters.`)};var ut=h(()=>{A=class A extends Error{code;constructor(e,t){super(t);this.name="HostRequestError",this.code=e}}});var Li=8000,Di=192000,$i=120000,gu=(e)=>{let t=[],n=0,r=0;return{push:(o)=>{t.push(o),r+=o.length;while(r-n>e&&t.length>1){let s=t.shift();r-=s?.length??0,n=0}},pull:(o)=>{let s=0;while(s<o.length&&t.length>0){let i=t[0],a=Math.min(o.length-s,i.length-n);if(o.set(i.subarray(n,n+a),s),s+=a,n+=a,n>=i.length)t.shift(),r-=i.length,n=0}o.fill(0,s)},clear:()=>{t.length=0,n=0,r=0},get size(){return r-n}}},Gi=({isEnabled:e,envelope:t,nextId:n,send:r,postClose:o})=>{let s=null;return{open:async()=>{if(s)throw new A("HOST_REJECTED","The microphone is already open in this frame.");if(!e())throw new A("UNSUPPORTED","This OpenChamber cannot share the microphone with extensions.");let u=globalThis.AudioContext;if(!(u instanceof Function))throw new A("UNSUPPORTED","This frame has no Web Audio.");let l=new u;if(l.sampleRate<Li||l.sampleRate>Di)throw l.close().catch(()=>{return}),new A("UNSUPPORTED",`Audio at ${l.sampleRate} Hz is not supported.`);let m=l.state==="suspended"?l.resume().catch(()=>{return}):void 0,E=gu(Math.round(l.sampleRate/4)),p=l.createScriptProcessor(1024,1,1);p.onaudioprocess=(T)=>E.pull(T.outputBuffer.getChannelData(0));let S=l.createMediaStreamDestination();p.connect(S);let x=new Set,O={queue:E,endedListeners:x,release:()=>{p.onaudioprocess=null,p.disconnect(),E.clear();for(let T of S.stream.getTracks())T.stop();l.close().catch(()=>{return})}};s=O;try{let T=await r({...t,type:"microphone-open",id:n(),payload:{sampleRate:l.sampleRate}},$i);if(!T||!("opened"in T)||T.opened!==!0)throw new A("HOST_REJECTED","Host did not open the microphone.");if(await m,s!==O)throw new A("DISCONNECTED","The microphone closed while it was opening.")}catch(T){if(s===O)s=null;throw O.release(),o(),T}return{stream:S.stream,close:()=>{if(s!==O)return;s=null,O.release(),o()},onEnded:(T)=>(x.add(T),()=>{x.delete(T)})}},handleMessage:(u)=>{if(u.type==="microphone-audio"){s?.queue.push(u.payload.samples);return}let l=s;if(!l)return;s=null,l.release();for(let m of l.endedListeners)try{m(u.payload.reason)}catch(E){console.error(E)}},release:()=>{if(!s)return;o(),s.release(),s=null}}};var ro=h(()=>{ut()});var ji,Hi=(e)=>Object(e)===e&&!Array.isArray(e),oo=(e,t)=>Object.keys(e).every((n)=>t.includes(n)),Bi=(e)=>String(e)===e&&e.length>=1&&e.length<=60,Xi=(e)=>String(e)===e&&e.length>=1&&e.length<=80,Fi=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let t=new Set;for(let n of e){if(!Hi(n)||!ji.test(n.id)||!Bi(n.label))return!1;if(n.disabled!==void 0&&n.disabled!==!0&&n.disabled!==!1)return!1;if(t.has(n.id))return!1;if(t.add(n.id),n.kind==="button"){if(!oo(n,["kind","id","label","disabled"]))return!1;continue}if(n.kind!=="select"||!oo(n,["kind","id","label","value","options","disabled"]))return!1;if(!Xi(n.value)||!Array.isArray(n.options)||n.options.length<1||n.options.length>16)return!1;let r=new Set;for(let o of n.options){if(!Hi(o)||!oo(o,["value","label"])||!Xi(o.value)||!Bi(o.label)||r.has(o.value))return!1;r.add(o.value)}if(!r.has(n.value))return!1}return!0};var so=h(()=>{ji=/^[a-z][a-z0-9-]{0,39}$/});var In=60,Wi=(e)=>{if(e===null||e===void 0)return{ok:!0,summary:null};if(typeof e!=="string")return{ok:!1,message:`Status summary must be a string of 1 to ${In} characters, or null.`};let t=e.trim();if(t.length===0)return{ok:!0,summary:null};if(t.length>In)return{ok:!1,message:`Status summary must be at most ${In} characters.`};return{ok:!0,summary:t}},Vi=(e,t,n,r)=>({setStatusSummary:(o)=>{let s=r();if(s===void 0)return n("UNSUPPORTED","This host does not support status summaries.");let i=Wi(o);if(!i.ok)return n("HOST_REJECTED",i.message);return e({channel:U,v:N,type:"status-summary",id:t(),payload:{summary:i.summary,scope:s}})}});var io=h(()=>{ke()});var ao=()=>{};var Ki=()=>{};var qi=()=>{};var zi=()=>{};var Yi,Km;var On=h(()=>{ao();qi();zi();Yi=["{id}","{segment}","{segments+}"],Km=new Set(Yi)});var Ji=h(()=>{On()});var Qi,Zm;var Zi=h(()=>{Qi=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"],Zm=new Set(Qi)});var ea=()=>{};var ta=()=>{};var na=h(()=>{On()});var xn=20000000,bn=256,co=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,ra=(e,t)=>{if(e.path!==t.path||e.readOnly!==t.readOnly)return!1;if(e.encoding==="text"||t.encoding==="text")return e.encoding==="text"&&t.encoding==="text"&&e.content===t.content;if(e.bytes.byteLength!==t.bytes.byteLength)return!1;for(let n=0;n<e.bytes.byteLength;n+=1)if(e.bytes[n]!==t.bytes[n])return!1;return!0};var lo=()=>{};var sa=128,ia=256,aa=86400000,oa=(e,t)=>String(e)===e&&e.length>0&&e.length<=t,uo=(e)=>e!==null&&e!==void 0&&Object(e)===e&&oa(e.providerID,sa)&&oa(e.modelID,ia),wu=(e)=>Boolean(e&&"model"in e&&(e.model===null||uo(e.model))),ca=(e,t,n,r)=>({pickModel:async(o={})=>{if(!r())return n("UNSUPPORTED","This OpenChamber cannot show its model picker to extensions.");let s=o.current;if(s!==void 0&&!uo(s))return n("HOST_REJECTED","current needs a providerID and a modelID.");let i=await e({channel:U,v:N,type:"pick-model",id:t(),payload:s?{current:{providerID:s.providerID,modelID:s.modelID}}:{}},aa);if(!wu(i))return n("HOST_REJECTED","Host did not return a model choice.");return i.model}});var po=h(()=>{ke()});var fo=120,mo=500,_o=128,la=(e)=>Boolean(e&&"delivered"in e&&(e.delivered===!0||e.delivered===!1&&("reason"in e)&&e.reason==="extension-disabled")),da=(e,t,n,r)=>({notify:async(o)=>{if(!r())return n("UNSUPPORTED","This host does not support extension notifications.");let s=o.title.trim();if(!s||s.length>fo)return n("HOST_REJECTED",`Notification title must contain 1 to ${fo} characters.`);let i={title:s};if(o.body!==void 0){let c=o.body.trim();if(!c||c.length>mo)return n("HOST_REJECTED",`Notification body must contain 1 to ${mo} characters.`);i.body=c}if(o.tag!==void 0){let c=o.tag.trim();if(!c||c.length>_o)return n("HOST_REJECTED",`Notification tag must contain 1 to ${_o} characters.`);i.tag=c}if(o.showWhenFocused!==void 0)i.showWhenFocused=o.showWhenFocused;let a=await e({channel:U,v:N,type:"notify",id:t(),payload:i});if(!la(a))return n("HOST_REJECTED","Host did not return a notification result.");return a}});var Eo=h(()=>{ke()});var ua,Pu,kn=(e)=>e!==null&&e!==void 0&&Object(e)!==e&&String(e)===e,So=(e)=>e===!0||e===!1,Mu=(e)=>kn(e)||Number.isFinite(e)||So(e),Rt=(e)=>kn(e)&&ua.test(e)&&!Pu.has(e),pa=(e)=>{if(e===null||e===void 0||Array.isArray(e)||Object(e)!==e)return!1;let t=Object.getPrototypeOf(e);return t===null||t===Object.prototype},It=(e)=>{if(!pa(e))return!1;let t=Object.entries(Object.getOwnPropertyDescriptors(e)).filter(([,n])=>n.enumerable);if(t.length>32)return!1;if(!t.every(([n,r])=>("value"in r)&&Rt(n)&&Mu(r.value)))return!1;return new TextEncoder().encode(JSON.stringify(e)).byteLength<=65536},go=(e)=>{if(!pa(e))return!1;let t=Object.entries(Object.getOwnPropertyDescriptors(e)).filter(([,n])=>n.enumerable);for(let[n,r]of t){if(!("value"in r))return!1;if(n==="options"){if(r.value!==void 0&&!It(r.value))return!1}else if(n==="unset"){if(r.value!==void 0){if(!Array.isArray(r.value)||r.value.length>32)return!1;if(!r.value.every((o)=>kn(o)&&Rt(o)))return!1}}else if(n==="replace"){if(r.value!==void 0&&!So(r.value))return!1}else return!1}return!0},vu=(e)=>Array.isArray(e)&&e.length<=32&&e.every((t)=>kn(t)&&Rt(t)),Cn=(e)=>Boolean(e&&"kind"in e&&e.kind==="opencode-plugin-options"&&It(e.options)&&vu(e.secretsSet)&&(e.applied===void 0||So(e.applied)));var To=h(()=>{ua=/^[A-Za-z][A-Za-z0-9_.-]{0,63}$/,Pu=new Set(["prototype","constructor"])});var fa,ma=(e)=>e.applied===void 0?{options:e.options,secretsSet:e.secretsSet}:{options:e.options,secretsSet:e.secretsSet,applied:e.applied},Uu=(e)=>{if(Array.isArray(e))return!1;let t=Object.getPrototypeOf(e);return t===null||t===Object.prototype},Nu=(e)=>Object(e)!==e&&String(e)===e,_a=({send:e,nextId:t,refuse:n,hostSupportsOptions:r,emit:o})=>{let s=new Set,i=null;return{calls:{getOpenCodePluginOptions:async()=>{if(!r())return n("UNSUPPORTED","This OpenChamber does not support OpenCode plugin options.");let c=await e({...fa,type:"opencode-plugin-options-get",id:t()});if(!Cn(c))return n("HOST_REJECTED","Host did not return OpenCode plugin options.");return ma(c)},setOpenCodePluginOptions:async(c,u)=>{if(!r())return n("UNSUPPORTED","This OpenChamber does not support OpenCode plugin options.");if(!It(c))return n("HOST_REJECTED","Plugin options must be a bounded JSON object with safe keys.");let l={options:c};if(u!==void 0){if(u===null||Object(u)!==u||!Uu(u))return n("HOST_REJECTED","Plugin options update settings must be a plain object.");let E=Object.entries(Object.getOwnPropertyDescriptors(u)).filter(([,p])=>p.enumerable);for(let[p,S]of E)if(!("value"in S)||p!=="unset"&&p!=="replace")return n("HOST_REJECTED","Plugin options update only supports unset and replace.");if(u.unset!==void 0)l.unset=u.unset;if(u.replace!==void 0)l.replace=u.replace}if(!go(l))return n("HOST_REJECTED","Plugin options update is invalid.");let m=await e({...fa,type:"opencode-plugin-options-set",id:t(),payload:l});if(!Cn(m))return n("HOST_REJECTED","Host did not return updated OpenCode plugin options.");return ma(m)},onOpenCodePluginOptions:(c)=>{if(s.add(c),i)c(i);return()=>{s.delete(c)}}},push:({payload:c})=>{if(!It(c.options)||!Array.isArray(c.secretsSet)||!c.secretsSet.every((l)=>Nu(l)&&Rt(l)))return;let u=c.applied===void 0?{options:c.options,secretsSet:c.secretsSet}:{options:c.options,secretsSet:c.secretsSet,applied:c.applied};i=u,o(s,u)},dispose:()=>{s.clear(),i=null}}};var Ea=h(()=>{ke();To();fa={channel:U,v:N}});var Sa=(e,t)=>{let n=(o)=>{e.add(o);let s=t();if(s)o(s);return()=>{e.delete(o)}};return{onReady:n,onLocale:(o)=>{let s=null;return n((i)=>{if(i.locale===s)return;s=i.locale,o(i.locale)})}}};var ga,Ta,ha=(e,t=0,n={remaining:16000})=>{if(--n.remaining<0||t>=32)return!1;if(e===null)return!0;let r=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let o of r)if(!ha(o,t+1,n))return!1;return!0},ho=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((t)=>/^(0|[1-9]\d*)$/.test(t)&&Number(t)<e.length)&&e.every(ho);if(Object(e)===e){let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype)&&Object.values(e).every(ho)}return String(e)===e||Number.isFinite(e)},yo=(e)=>{try{if(String(e.id)!==e.id||!ga.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!Ta.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!ha(e.data)||!ho(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var Ao=h(()=>{ga=/^[A-Za-z0-9_-]{1,80}$/,Ta=["left","right","top","bottom"]});var ya,Aa=(e)=>ya.test(e),Ro=255,Ra=(e,t,n)=>({openSurface:(r,o)=>e({channel:U,v:N,type:"open-surface",id:t(),payload:o===void 0?{surfaceId:r}:{surfaceId:r,options:o}}),openCommit:(r)=>Aa(r)?e({channel:U,v:N,type:"open-commit",id:t(),payload:{sha:r}}):n("Commit id must be 7 to 64 hex characters."),openWalkthrough:({base:r})=>{let o=r.trim();if(!o||o.length>Ro)return n(`Base must contain 1 to ${Ro} characters.`);return e({channel:U,v:N,type:"open-walkthrough",id:t(),payload:{base:o}})}});var Io=h(()=>{ke();ya=/^[0-9a-f]{7,64}$/i});var Lu=(e)=>e<=31||e>=127&&e<=159||e===1564||e===8206||e===8207||e>=8234&&e<=8238||e>=8294&&e<=8297,Ia=(e)=>{if(e===void 0||String(e)!==e)return;let t="";for(let r=0;r<e.length;r+=1){let o=e.charCodeAt(r);t+=Lu(o)?" ":e[r]}let n=t.replace(/\s+/g," ").trim().slice(0,200).trim();return n.length>0?n:void 0},Oa=(e)=>{if(!e.dirty)return{dirty:!1};let t=Ia(e.reason);return t?{dirty:!0,reason:t}:{dirty:!0}},xa=(e)=>{let t=null,n=null,r=(o)=>{if(!e.canPost()||!e.isSupported())return;if(n&&n.dirty===o.dirty&&n.reason===o.reason)return;n={dirty:o.dirty,reason:o.reason},e.post({...e.envelope,type:"page-dirty",payload:o})};return{report:(o)=>{if(!e.canPost()||!o||o.dirty!==!0&&o.dirty!==!1)return;let s=Oa(o);if(!e.hasReady()){t=s;return}r(s)},onReady:(o)=>{if(!o){t=null,n=null;return}if(t!==null){let s=t;t=null,r(s)}},dispose:()=>{t=null,n=null}}};var xo=2000,ka,bo=(e)=>Boolean(e&&"sessionId"in e),ko=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e)),wn=500,Pn=32000,Ca=16000,wa=128,Pa=200,Mn=2000,Ma=16000,va=80,Ua=200,Na=16000,La=2000,Co=20000,vn=1024,Un=2000000,Nn=64000,Ln=8000,wo=4000,Po=960000,Da=999,$a=1e4,jt=500,Dn=1024,Mo=512,$n=2048,Ft=32,vo=120000,Ga,Ha,Du,Ba=(e)=>Du.has(e),Xa=(e)=>e&&Ba(e)?e:"HOST_REJECTED",Ot=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(Ot);if(Object(e)===e)return Object.values(e).every(Ot);return!1},ja=(e)=>Ot(e)&&JSON.stringify(e).length<=Na,ba=(e)=>e?.trim().slice(0,Ua)??"",pt=(e)=>{let t=e.id.trim().slice(0,wa),n=e.title.trim().slice(0,Pa),r=e.url.trim().slice(0,Mn),o=e.text?.trim().slice(0,Ma),s=e.author?.trim().slice(0,va),i=e.kind==="pull"?"pull":"issue",a={providerId:e.providerId.trim(),id:t,title:n||t,url:r,kind:i};if(o)a.text=o;if(s)a.author=s;if(i==="pull"){let c=ba(e.branches?.head),u=ba(e.branches?.base);if(c&&u)a.branches={head:c,base:u}}if(ja(e.data))a.data=e.data;return a},Uo=(e)=>{let t=pt(e);if(e.projectId)t.projectId=e.projectId;if(e.navigation)t.navigation=e.navigation;if(e.worktree)t.worktree=e.worktree;return t},No=(e)=>{let t={text:e.text.trim().slice(0,Ca)};if(e.send)t.send=!0;return t},Lo=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(Da,Math.max(0,Math.round(e)))},Do=(e)=>{if(!Number.isFinite(e))return 0;return Math.min($a,Math.max(0,Math.ceil(e)))},xt=(e)=>e.length>0&&e.length<=vn&&!e.includes("\x00")&&!e.includes("\\"),Wt=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>La)return!1;return!e.split("/").some((n)=>n==="."||n==="..")},$u,$o=(e)=>Boolean(e&&"status"in e&&$u.has(String(e.status))&&!("body"in e)),Go=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),Ho=(e)=>Boolean(e&&"written"in e&&e.written===!0),Bo=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),Gu,Xo=(e)=>Boolean(e&&"kind"in e&&"size"in e&&Gu.has(String(e.kind))&&Number.isFinite(e.size)),jo=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),Hu,Bu=(e)=>Object(e)===e?e:null,Oo=(e)=>String(e)===e&&e.length>0,Xu=(e)=>{if(!Oo(e.id))return null;if(e.ok===!0){let t={channel:U,v:N,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)t.payload=e.payload;return t}if(e.ok===!1&&Oo(e.error))return{channel:U,v:N,type:"result",id:e.id,ok:!1,error:e.error,code:Xa(Oo(e.code)?e.code:void 0)};return null},Fo=(e)=>{let t=Bu(e);if(!t||t.channel!==U||t.v!==N)return null;if(t.type==="result")return Xu(t);if(!Hu.has(String(t.type))||Object(t.payload)!==t.payload)return null;return t};var ft=h(()=>{ke();ka=["file","directory","other","missing"],Ga=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","TOO_MANY_NOTIFICATIONS","UNSUPPORTED"],Ha=["stopped","starting","ready","failed"],Du=new Set(Ga),$u=new Set(Ha),Gu=new Set(ka),Hu=new Set(["workspace","shells","knowledge","workflow-runs","ready","directory","session","connection","settings","opencode-plugin-options","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"])});var Fa=(e,t,n,r)=>{let o={channel:U,v:N},s=(a)=>a!==void 0&&(!a.trim()||a.length>1024),i=()=>n("UNSUPPORTED","This OpenChamber cannot target a session or remove a link.");return{sessionLink:(a)=>{if(s(a.sessionId))return n("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(a.sessionId!==void 0&&!r())return i();return e({...o,type:"session-link",id:t(),payload:{...pt(a),sessionId:a.sessionId}})},sessionUnlink:({url:a,sessionId:c})=>{if(s(c))return n("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(!r())return i();let u=a.trim().slice(0,Mn);if(!u)return n("BAD_PATH","A link URL is required.");return e({...o,type:"session-unlink",id:t(),payload:{url:u,sessionId:c}})}}};var Wa=h(()=>{ke();ft()});var Wo=67108864,Va=300000,Gn=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),Ka=(e)=>Boolean(e&&"status"in e&&"bytes"in e&&Number.isInteger(e.status)&&e.bytes instanceof Uint8Array),qa=(e,t,n,r,o)=>{async function s(i){if(!Wt(i.path))return r();let a=i.responseType==="bytes",c=i.bytes!==void 0||a;if(c&&!o())return n("UNSUPPORTED","This OpenChamber cannot move bytes between a panel and its service.");if(i.bytes!==void 0){if(!(i.bytes instanceof Uint8Array)||i.body!==void 0||i.method==="GET")return n("HOST_REJECTED","Send bytes as a Uint8Array, without a body, on a method other than GET.");if(i.bytes.byteLength>Wo)return n("FILE_TOO_LARGE",`Bytes are over ${Wo}.`)}let u={channel:U,v:N,type:"service-request",id:t(),payload:i},l=await(c?e(u,Va):e(u));if(a){if(Ka(l))return l}else if(Gn(l))return l;return n("HOST_REJECTED","Host service request result was empty.")}return s};var Vo=h(()=>{ke();ft()});var za=(e)=>{if(!e||Object(e)!==e)return!1;let t=e;if(t.kind==="image"){let n=String(t.mime),r=String(t.dataUrl),o=t.background===null?null:String(t.background);return n===t.mime&&n.length>0&&r===t.dataUrl&&r.startsWith("data:")&&(o===null||o===t.background)}if(t.kind==="symbol"){let n=String(t.symbol),r=t.color===null?null:String(t.color);return n===t.symbol&&n.length>0&&(r===null||r===t.color)}return!1};var Ya=(e,t,n,r)=>{let o={channel:U,v:N},s=async(i)=>{if(i.kind!=="projects")n(i.projectId);let a=await e({...o,type:"workspace-read",id:t(),payload:i});if(!a||!("kind"in a)||!("state"in a)||a.kind!==i.kind)return r("Host did not return workspace data.");return a};return{listProjects:async()=>{let i=await s({kind:"projects"});if(i.kind!=="projects")return r("Expected projects.");return i},getProjectIcon:async(i)=>{n(i);let a=await e({...o,type:"project-icon",id:t(),payload:{projectId:i}});if(!za(a))return r("Host did not return a project icon.");return a},listWorktrees:async(i)=>{let a=await s({kind:"worktrees",projectId:i});if(a.kind!=="worktrees")return r("Expected worktrees.");return a},listSessions:async(i)=>{let a=await s({kind:"sessions",projectId:i});if(a.kind!=="sessions")return r("Expected sessions.");return a}}};var Ja=h(()=>{ke()});var bt,Ko=(e)=>Number.isSafeInteger(e)&&e>=0,Qa=(e)=>Array.isArray(e.plans)&&Array.isArray(e.todos)&&Ko(e.plansTotal)&&Ko(e.todosTotal)&&(e.complete===!0||e.complete===!1)&&["ready","loading","error"].includes(e.state),Za=({send:e,post:t,nextId:n,isDisposed:r,emit:o})=>{let s=new Map;return{calls:{listKnowledge:async(a,c)=>{oe(a,rt);let{plansOffset:u,todosOffset:l}=c??{};if([u,l].some((E)=>E!==void 0&&!Ko(E)))throw new A("HOST_REJECTED","Knowledge offsets must be non-negative safe integers.");let m=await e({...bt,type:"knowledge-list",id:n(),payload:{projectId:a,plansOffset:u,todosOffset:l}});if(!m||!("kind"in m)||m.kind!=="knowledge"||m.projectId!==a||!Qa(m))throw new A("HOST_REJECTED","Host did not return project knowledge.");return m},onKnowledge:async(a,c)=>{oe(a,rt);let u=n(),l=()=>{if(!s.delete(u)||r())return;t({...bt,type:"knowledge-unsubscribe",id:n(),payload:{subscriptionId:u}})};s.set(u,(m)=>{if(m?.kind==="knowledge"&&m.projectId===a&&Qa(m))c(m)});try{await e({...bt,type:"knowledge-subscribe",id:n(),payload:{subscriptionId:u,projectId:a}})}catch(m){throw l(),m}return l},readKnowledgePlan:async(a,c)=>{oe(a,rt),oe(c,rt);let u=await e({...bt,type:"knowledge-read-plan",id:n(),payload:{projectId:a,planId:c}});if(!u||!("id"in u)||u.id!==c||!("title"in u)||String(u.title)!==u.title||!("body"in u)||String(u.body)!==u.body)throw new A("HOST_REJECTED","Host did not return a project plan.");return{id:u.id,title:u.title,body:u.body}},openKnowledgePlan:async(a,c)=>{oe(a,rt),oe(c,rt),await e({...bt,type:"knowledge-open-plan",id:n(),payload:{projectId:a,planId:c}})}},push:({payload:a})=>{let c=s.get(a.subscriptionId);if(c)o([c],a.snapshot)},dispose:()=>{for(let a of s.keys())t({...bt,type:"knowledge-unsubscribe",id:n(),payload:{subscriptionId:a}});s.clear()}}};var ec=h(()=>{ke();ut();bt={channel:U,v:N}});var Hn,tc=(e,t)=>Boolean(e&&"kind"in e&&e.kind==="workflow-runs"&&e.sessionId===t&&Array.isArray(e.runs)&&Number.isSafeInteger(e.runsTotal)&&e.runsTotal>=0&&(e.complete===!0||e.complete===!1)&&["loading","ready","error","unavailable"].includes(e.state)),nc=({send:e,post:t,nextId:n,isDisposed:r,emit:o})=>{let s=new Map,i=(c)=>t({...Hn,type:"workflow-runs-unsubscribe",id:n(),payload:{subscriptionId:c}});return{calls:{listWorkflowRuns:async(c,u)=>{oe(c,Xt);let{runsOffset:l}=u??{};if(l!==void 0&&(!Number.isSafeInteger(l)||l<0))throw new A("HOST_REJECTED","Workflow run offset must be a non-negative safe integer.");let m=await e({...Hn,type:"workflow-runs-list",id:n(),payload:{sessionId:c,runsOffset:l}});if(!tc(m,c))throw new A("HOST_REJECTED","Host did not return workflow runs for that session.");return m},onWorkflowRuns:async(c,u)=>{oe(c,Xt);let l=n(),m=()=>{if(s.delete(l)&&!r())i(l)};s.set(l,{sessionId:c,listener:u});try{await e({...Hn,type:"workflow-runs-subscribe",id:n(),payload:{subscriptionId:l,sessionId:c}})}catch(E){throw m(),E}return m},openWorkflowRun:async(c,u)=>{oe(c,Xt),oe(u,Xt),await e({...Hn,type:"workflow-run-open",id:n(),payload:{sessionId:c,runId:u}})}},push:({payload:c})=>{let u=s.get(c.subscriptionId);if(!u||!tc(c.snapshot,u.sessionId))return;if(c.terminal===!0)s.delete(c.subscriptionId);o([u.listener],c.snapshot)},dispose:()=>{for(let c of s.keys())i(c);s.clear()}}};var rc=h(()=>{ke();ut();no();Hn={channel:U,v:N}});var oc=(e)=>{let t=Za(e),n=nc(e);return{calls:{...t.calls,...n.calls},push:(r)=>{if(r.type==="knowledge")t.push(r);else n.push(r)},dispose:()=>{t.dispose(),n.dispose()}}};var sc=h(()=>{ec();rc()});var mt=100,ic=20,ac=128,cc=1024;var ju=(e)=>e==="any"||e==="me"||e==="created",Fu=(e)=>e==="all"||e==="none"||e==="urgent"||e==="high"||e==="medium"||e==="low",zo=(e,t,n)=>{let r=e.trim();if(!r||r.length>t)throw new A("HOST_REJECTED",`${n} must contain 1 to ${t} characters.`);return r},qo=(e,t,n)=>e===void 0?void 0:zo(e,t,n),Wu=(e)=>{let t={},n=qo(e.query,Mo,"Query");if(n!==void 0)t.query=n;let r=qo(e.cursor,$n,"Cursor");if(r!==void 0)t.cursor=r;let o=qo(e.state,Ft,"State filter");if(o!==void 0)t.state=o;if(e.people!==void 0){if(!ju(e.people))throw new A("HOST_REJECTED",`Unknown people filter: ${String(e.people)}`);t.people=e.people}if(e.priority!==void 0){if(!Fu(e.priority))throw new A("HOST_REJECTED",`Unknown priority filter: ${String(e.priority)}`);t.priority=e.priority}if(e.containerId===null)t.containerId=null;else if(e.containerId!==void 0)t.containerId=zo(e.containerId,Dn,"Container id");return t},Vu=(e)=>e==="triage"||e==="backlog"||e==="todo"||e==="in-progress"||e==="done"||e==="canceled",Ku=(e)=>e==="none"||e==="urgent"||e==="high"||e==="medium"||e==="low",qu=(e)=>e==="project"||e==="board"||e==="sprint",Re=(e,t)=>String(e)===e&&e.length>=1&&e.length<=t,Vt=(e,t)=>String(e)===e&&e.length<=t,Ve=(e,t)=>e===null||e===void 0||Vt(e,t),zu=(e)=>Re(e,2048)&&/^https?:\/\//i.test(e)&&URL.canParse(e),lc=(e)=>Object(e)===e&&!Array.isArray(e)&&Ve(e.name,256)&&Ve(e.avatarUrl,2048),Yu=(e)=>Object(e)===e&&!Array.isArray(e)&&(e.id===null||Re(e.id,1024))&&Vt(e.name,256)&&(e.category===null||Vu(e.category)),Ju=(e)=>Object(e)===e&&!Array.isArray(e)&&Re(e.id,1024)&&Re(e.name,256)&&Ve(e.color,32),Qu=(e)=>Object(e)===e&&!Array.isArray(e)&&Re(e.id,1024)&&Re(e.label,ac)&&Vt(e.value,cc),Zu=(e)=>Object(e)===e&&!Array.isArray(e)&&Number.isInteger(e.total)&&e.total>=0&&Number.isInteger(e.done)&&e.done>=0&&(e.more===!0||e.more===!1),ep=(e)=>Object(e)===e&&!Array.isArray(e)&&Re(e.id,1024)&&Ve(e.key,64)&&Re(e.name,256),tp=(e)=>Object(e)===e&&!Array.isArray(e)&&Re(e.id,1024)&&Ve(e.key,64)&&Re(e.name,256)&&(e.kind===void 0||qu(e.kind))&&(e.parent===void 0||e.parent===null||ep(e.parent)),Bn=(e)=>Object(e)===e&&!Array.isArray(e)&&Re(e.provider,256)&&Re(e.id,1024)&&Re(e.identifier,128)&&Vt(e.title,4096)&&zu(e.url)&&(e.state===null||Yu(e.state))&&(e.priority===void 0||e.priority===null||Ku(e.priority))&&(e.labels===void 0||Array.isArray(e.labels)&&e.labels.length<=mt&&e.labels.every(Ju))&&(e.fields===void 0||Array.isArray(e.fields)&&e.fields.length<=ic&&e.fields.every(Qu))&&(e.assignee===void 0||e.assignee===null||lc(e.assignee))&&(e.container===void 0||e.container===null||tp(e.container))&&(e.progress===void 0||e.progress===null||Zu(e.progress))&&Ve(e.updatedAt,64)&&(e.parent===void 0||e.parent===null||Bn(e.parent)),np=(e)=>Object(e)===e&&!Array.isArray(e)&&Re(e.id,1024)&&Vt(e.body,65536)&&Ve(e.createdAt,64)&&(e.author===null||lc(e.author)),rp=(e)=>Bn(e)&&Ve(e.description,262144)&&(e.comments===void 0||Array.isArray(e.comments)&&e.comments.length<=mt&&e.comments.every(np))&&(e.children===void 0||Array.isArray(e.children)&&e.children.length<=mt&&e.children.every(Bn))&&(e.childrenMore===void 0||e.childrenMore===!0||e.childrenMore===!1),op=(e)=>{if(Object(e)!==e||Array.isArray(e))return!1;if(e.connected===!1)return!0;return e.connected===!0&&Array.isArray(e.items)&&e.items.length<=mt&&e.items.every(Bn)&&Ve(e.cursor,$n)&&(e.hasMore===!0||e.hasMore===!1)},sp=(e)=>{if(Object(e)!==e||Array.isArray(e))return!1;if(e.connected===!1)return!0;return e.connected===!0&&(e.item===null||rp(e.item))},ip=(e)=>Object(e)===e&&!Array.isArray(e)&&Re(e.name,256)&&Array.isArray(e.stateFilters)&&e.stateFilters.length<=Ft&&e.stateFilters.every((t)=>Re(t,Ft))&&(e.people===!0||e.people===!1)&&(e.priority===!0||e.priority===!1),dc=(e,t)=>{if(!e||!("op"in e)||!("result"in e)||t!==void 0&&e.op!==t)return!1;if(e.op==="list")return op(e.result);if(e.op==="get")return sp(e.result);if(e.op==="filters")return ip(e.result);return!1},Yo=({envelope:e,nextId:t,send:n})=>{let r=async(o)=>{let s=await n({...e,type:"tracker",id:t(),payload:o});if(!dc(s,o.op))throw new A("HOST_REJECTED","Host did not return tracker data.");return s};return{list:async(o={})=>{let s=await r({op:"list",options:Wu(o)});if(s.op!=="list")throw new A("HOST_REJECTED","Host did not return tracker items.");return s.result},get:async(o)=>{let s=await r({op:"get",id:zo(o,Dn,"Item id")});if(s.op!=="get")throw new A("HOST_REJECTED","Host did not return the tracker item.");return s.result},filters:async()=>{let o=await r({op:"filters"});if(o.op!=="filters")throw new A("HOST_REJECTED","Host did not return tracker filters.");return o.result}}};var Jo=h(()=>{ke();ft();ut()});var uc=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),ap=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s",pc=()=>Promise.reject(new A("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),Xn=()=>Promise.reject(new A("BAD_PATH",`File path must be 1 to ${vn} characters without NUL or backslash.`)),jn=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new A("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},D=(e)=>(e.value+=1,`oc-${e.value}`),Qo=(e={})=>{let t=e.target??("window"in globalThis?window:null);if(!t)throw new A("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let n=e.acceptSource??((d)=>d===t.parent),r=e.requestTimeoutMs??Co,o=e.trackerTimeoutMs??vo,s=new Set,i=new Set,a=new Set,c=new Set,u=new Set,l=new Set,m=new Set,E=new Set,p=new Set,S=new Set,x=new Set,O=new Set,T=[],R=null,w=null,L=new Set,ie=new Set,ce=null,le=null,Y=!1,P=new Map,Q=new Map,Ee=new Map,b=!1,y={value:0},C=null,Ge=null,at=!1,He=!1,an=null,Lt=(d)=>{if(!d)return null;return{sessionId:d.id,phase:d.busy?"started":"completed"}},he=(d)=>{t.parent.postMessage(d,"*")},j=()=>{if(b||t.parent===t||O.size===0||C?.features?.lateGenerateResults!==!0)return;he({channel:U,v:N,type:"generate-late-listen"})},G=(d,f)=>{for(let M of d)try{M(f)}catch(v){console.error(v)}},ae=(d)=>{if(!(d instanceof MessageEvent))return;if(!n(d.source))return;let f=Fo(d.data);if(!f)return;if(f.type==="workspace"){let v=Q.get(f.payload.subscriptionId);if(v)G([v],f.payload.snapshot);return}if(f.type==="shells"){let v=Ee.get(f.payload.subscriptionId);if(v)G([v],f.payload.snapshot);return}if(f.type==="knowledge"||f.type==="workflow-runs")return Ur.push(f);if(f.type==="opencode-plugin-options")return Nr.push(f);if(f.type==="microphone-audio"||f.type==="microphone-ended"){Mr.handleMessage(f);return}if(f.type==="ready"){if(C=f.payload,Ge=Lt(f.payload.session),Pr.onReady(f.payload.features?.pageDirtyGuard===!0),G(s,f.payload),G(i,f.payload.directory),G(a,f.payload.session),Ge)G(c,Ge);if(G(u,f.payload.connection),G(l,f.payload.settings),G(m,f.payload.item),f.payload.block)G(E,f.payload.block);j();return}if(f.type==="service-event"){G(p,f.payload);return}if(f.type==="generate-late"){if(O.size===0)T.push(f.payload);else G(O,f.payload);return}if(f.type==="directory"){if(C)C={...C,directory:f.payload.directory};G(i,f.payload.directory);return}if(f.type==="session"){if(C)C={...C,session:f.payload.session};if(!f.payload.session)Ge=null;else if(Ge?.sessionId!==f.payload.session.id)Ge=Lt(f.payload.session);G(a,f.payload.session);return}if(f.type==="session-lifecycle"){Ge=f.payload,G(c,f.payload);return}if(f.type==="connection"){if(C)C={...C,connection:f.payload.connection};G(u,f.payload.connection);return}if(f.type==="settings"){if(C)C={...C,settings:f.payload.settings};G(l,f.payload.settings);return}if(f.type==="item"){if(C)C={...C,item:f.payload.item};G(m,f.payload.item);let v=d.ports[0];v?.postMessage(null),v?.close();return}if(f.type==="status-control-event"){G(S,f.payload);return}if(f.type==="popover-closed"){G(x,f.payload);return}if(f.type==="action"){let v=(ee)=>{if(!b)he({channel:U,v:N,type:"action-result",id:f.id,payload:ee})},re=w;if(!re){v({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>re(f.payload)).then(()=>v({ok:!0}),(ee)=>{let pe=(ee instanceof Error?ee.message:String(ee)).trim();v({ok:!1,error:(pe||"Action failed.").slice(0,jt)})});return}if(f.type==="file-open"){let v=f.payload;if(le&&ra(le,v))return;le=v,G(L,f.payload);return}if(f.type==="file-saved"){G(ie,f.payload.version);return}if(f.type==="file-snapshot"){let v=(pe)=>{if(!b)he({channel:U,v:N,type:"file-snapshot-result",id:f.id,payload:pe})},re=(pe)=>v({error:(pe.trim()||"Could not read the edited file.").slice(0,jt)}),ee=ce;if(!ee){re("This extension does not edit files.");return}Promise.resolve().then(()=>ee(f.payload.purpose)).then((pe)=>{if(co(pe)>xn){re(`The file is over ${xn} ${"bytes"in pe?"bytes":"characters"}.`);return}if(pe.version.length>bn){re(`The snapshot version is over ${bn} characters.`);return}v({snapshot:"bytes"in pe?{bytes:pe.bytes,version:pe.version}:{content:pe.content,version:pe.version}})},(pe)=>re(pe instanceof Error?pe.message:String(pe)));return}if(f.type==="resolve"){let v=(ee)=>{he({channel:U,v:N,type:"resolve-result",id:f.id,payload:ee})},re=R;if(!re){v({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>re(f.payload)).then((ee)=>v({item:ee?pt(ee):null}),(ee)=>{let pe=(ee instanceof Error?ee.message:String(ee)).trim();v({error:(pe||"Command failed.").slice(0,jt)})});return}let M=P.get(f.id);if(!M)return;if(clearTimeout(M.timer),P.delete(f.id),f.ok){M.resolve(f.payload);return}M.reject(new A(f.code,f.error))},K=(d,f=r)=>{if(b||t.parent===t)return Promise.reject(new A("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((M,v)=>{let re=setTimeout(()=>{P.delete(d.id),v(new A("HOST_TIMEOUT","Host did not answer in time."))},f);P.set(d.id,{resolve:M,reject:v,timer:re}),he(d)})},Z=(d)=>K(d).then(()=>{return}),ne={channel:U,v:N},cn=(d)=>{if(!b&&t.parent!==t)he(d)},Pr=xa({envelope:ne,canPost:()=>!b&&t.parent!==t,hasReady:()=>C!==null,isSupported:()=>C?.features?.pageDirtyGuard===!0,post:cn}),Ys=()=>cn({...ne,type:"file-save"}),Mr=Gi({isEnabled:()=>C?.features?.microphone===!0,envelope:ne,nextId:()=>D(y),send:K,postClose:()=>{if(!b&&t.parent!==t)he({...ne,type:"microphone-close",id:D(y)})}}),Js=(d)=>{if(!uc(d)||!ap(d))return;d.preventDefault(),Ys()},Qs=(d)=>{if(!uc(d)||d.key!=="Escape"||C?.surface!=="popover"||!C.popover)return;d.preventDefault(),ni(C.popover.id,"escape").catch(()=>{return})},ln=()=>{let d=C?.surface==="popover"?C.popover:void 0;if(!d)return;let f=at||He;if(an===f)return;an=f,ri(d.id,f).catch(()=>{return})},dn=()=>{if(C?.surface!=="popover"||at)return;at=!0,ln()},Zs=(d)=>{if(C?.surface!=="popover"||d.relatedTarget!==null||!at)return;at=!1,ln()},ei=()=>{if(C?.surface!=="popover"||He)return;He=!0,ln()},ti=()=>{if(C?.surface!=="popover"||!He)return;He=!1,ln()},vr=async(d,f)=>{if(d.kind!=="projects")oe(d.projectId);let M=D(y);Q.set(M,f);try{await Z({...ne,type:"workspace-subscribe",id:D(y),payload:{subscriptionId:M,query:d}})}catch(v){if(Q.delete(M),!b)he({...ne,type:"workspace-unsubscribe",id:D(y),payload:{subscriptionId:M}});throw v}return()=>{if(!Q.delete(M)||b)return;he({...ne,type:"workspace-unsubscribe",id:D(y),payload:{subscriptionId:M}})}},Qd=async(d,f)=>{if(d.kind==="session")oe(d.sessionId);if(d.kind==="project")oe(d.projectId);let M=D(y);Ee.set(M,f);try{await Z({...ne,type:"shells-subscribe",id:D(y),payload:{subscriptionId:M,scope:d}})}catch(v){if(Ee.delete(M),!b)he({...ne,type:"shells-unsubscribe",id:D(y),payload:{subscriptionId:M}});throw v}return()=>{if(!Ee.delete(M)||b)return;he({...ne,type:"shells-unsubscribe",id:D(y),payload:{subscriptionId:M}})}},un=async(d)=>{if("key"in d&&(d.key.length===0||d.key.length>Zr))throw new A("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(d.op==="set"&&!Ot(d.value))throw new A("HOST_REJECTED","Storage values must be JSON.");if(d.op==="set"&&new TextEncoder().encode(JSON.stringify(d.value)).length>eo)throw new A("HOST_REJECTED","Storage value exceeds 64 KiB.");if(d.scope==="device"&&C?.features?.deviceStorage!==!0)throw new A("UNSUPPORTED","This host does not support device storage.");let f=await K({...ne,type:"storage",id:D(y),payload:d});if(!f||!("storage"in f)||f.op!==d.op)throw new A("HOST_REJECTED","Host did not return storage data.");return f},ni=(d,f)=>C?.features?.popovers!==!0&&!(C?.surface==="popover"&&C.popover?.id===d)?Promise.reject(new A("UNSUPPORTED","This host does not support popovers.")):Z({...ne,type:"popover-close",id:D(y),payload:f?{id:d,reason:f}:{id:d}}),ri=(d,f)=>C?.features?.popovers!==!0&&!(C?.surface==="popover"&&C.popover?.id===d)?Promise.reject(new A("UNSUPPORTED","This host does not support popovers.")):Z({...ne,type:"popover-anchor",id:D(y),payload:{id:d,active:f}}),Ur=oc({send:K,post:he,emit:G,nextId:()=>D(y),isDisposed:()=>b}),Nr=_a({send:K,emit:G,nextId:()=>D(y),refuse:(d,f)=>Promise.reject(new A(d,f)),hostSupportsOptions:()=>C?.features?.opencodePluginOptions===!0});return t.addEventListener("message",ae),he({...ne,type:"hello"}),t.addEventListener("keydown",Qs,!0),t.addEventListener("pointerover",dn),t.addEventListener("pointermove",dn),t.addEventListener("pointerout",Zs),t.addEventListener("focus",ei),t.addEventListener("blur",ti),{onAction:(d)=>(w=d,()=>{if(w===d)w=null}),...Ya(K,()=>D(y),oe,(d)=>Promise.reject(new A("HOST_REJECTED",d))),onProjects:(d)=>vr({kind:"projects"},(f)=>{if(f.kind==="projects")d(f)}),onWorktrees:(d,f)=>vr({kind:"worktrees",projectId:d},(M)=>{if(M.kind==="worktrees")f(M)}),onSessions:(d,f)=>vr({kind:"sessions",projectId:d},(M)=>{if(M.kind==="sessions")f(M)}),onRunningShells:(d,f)=>Qd(d,f),...Ur.calls,readShellOutput:async(d,f)=>{oe(d,An);let M=f?.cursor;if(M!==void 0&&(!Number.isInteger(M)||M<0))throw new A("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let v=f?.tailBytes;if(v!==void 0&&(!Number.isInteger(v)||v<1||v>Rn))throw new A("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${Rn}.`);let ee=await K({...ne,type:"shell-output",id:D(y),payload:{shellId:d,cursor:M,tailBytes:v}});if(!ee||typeof ee.output!=="string"||!Number.isFinite(ee.cursor))throw new A("HOST_REJECTED","Host did not return shell output.");return ee},stopShell:async(d)=>{if(oe(d,An),(await K({...ne,type:"shell-stop",id:D(y),payload:{shellId:d}}))?.stopped!==!0)throw new A("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(d,f)=>{oe(d),await Z({...ne,type:"open-session",id:D(y),payload:{sessionId:d,messageId:f?.messageId}})},storage:{get:async(d,f)=>{let M=jn(f),v={op:"get",key:d};if(M)v.scope=M;let re=await un(v);return re.op==="get"&&re.found?re.value:void 0},set:async(d,f,M)=>{let v=jn(M),re={op:"set",key:d,value:f};if(v)re.scope=v;await un(re)},delete:async(d,f)=>{let M=jn(f),v={op:"delete",key:d};if(M)v.scope=M;await un(v)},keys:async(d)=>{let f=jn(d),M={op:"keys"};if(f)M.scope=f;let v=await un(M);if(v.op!=="keys")throw new A("HOST_REJECTED","Expected storage keys.");return v.keys}},...Sa(s,()=>C),onDirectory:(d)=>{if(i.add(d),C)d(C.directory);return()=>{i.delete(d)}},onSession:(d)=>{if(a.add(d),C)d(C.session);return()=>{a.delete(d)}},onSessionLifecycle:(d)=>{if(c.add(d),Ge)d(Ge);return()=>{c.delete(d)}},onConnection:(d)=>{if(u.add(d),C)d(C.connection);return()=>{u.delete(d)}},onSettings:(d)=>{if(l.add(d),C)d(C.settings);return()=>{l.delete(d)}},onItem:(d)=>{if(m.add(d),C)d(C.item);return()=>{m.delete(d)}},onBlock:(d)=>{if(E.add(d),C?.block)d(C.block);return()=>{E.delete(d)}},onServiceEvent:(d)=>(p.add(d),()=>{p.delete(d)}),onStatusControl:(d)=>(S.add(d),()=>{S.delete(d)}),onPopoverClosed:(d)=>(x.add(d),()=>{x.delete(d)}),setStatusControls:(d)=>{if(C?.features?.statusControls!==!0)return Promise.reject(new A("UNSUPPORTED","This host does not support status controls."));if(!Fi(d))return Promise.reject(new A("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return Z({...ne,type:"status-controls",id:D(y),payload:{controls:d}})},openPopover:(d)=>{if(C?.features?.popovers!==!0)return Promise.reject(new A("UNSUPPORTED","This host does not support popovers."));if(!yo(d))return Promise.reject(new A("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return Z({...ne,type:"popover-open",id:D(y),payload:d})},closePopover:ni,setPopoverAnchorActive:ri,onResolve:(d)=>(R=d,()=>{if(R===d)R=null}),toast:(d)=>{let f=d.message.trim();if(!f||f.length>wn)return Promise.reject(new A("HOST_REJECTED",`Toast message must contain 1 to ${wn} characters.`));if(d.copy&&d.copy!==!0&&(!d.copy.text.length||d.copy.text.length>Pn))return Promise.reject(new A("HOST_REJECTED",`Toast copy text must contain 1 to ${Pn} characters.`));return Z({channel:U,v:N,type:"toast",id:D(y),payload:{...d,message:f}})},openUrl:(d)=>Z({channel:U,v:N,type:"open-url",id:D(y),payload:{url:d}}),...Ra(Z,()=>D(y),(d)=>Promise.reject(new A("HOST_REJECTED",d))),answerBlock:(d)=>Z({channel:U,v:N,type:"block-answer",id:D(y),payload:{text:d.trim().slice(0,xo)}}),writeClipboard:(d)=>Z({channel:U,v:N,type:"clipboard-write",id:D(y),payload:{text:d}}),compose:(d)=>Z({channel:U,v:N,type:"compose",id:D(y),payload:d}),attach:(d)=>Z({channel:U,v:N,type:"attach",id:D(y),payload:pt(d)}),startSession:async(d)=>{if(d.projectId!==void 0)oe(d.projectId);let f=d.worktree;if(f&&f!==!0)if(f.kind==="existing")oe(f.directory);else{if(f.name!==void 0)oe(f.name,200);if(f.baseBranch!==void 0)oe(f.baseBranch,200)}let M=await K({channel:U,v:N,type:"start-session",id:D(y),payload:Uo(d)},e.requestTimeoutMs??180000);if(!bo(M))throw new A("HOST_REJECTED","Host did not return a session.");return M},prompt:(d)=>K({channel:U,v:N,type:"prompt",id:D(y),payload:No(d)}).then((f)=>{if(!ko(f))throw new A("HOST_REJECTED","Host did not return a prompt result.");return f}),...Fa(Z,()=>D(y),(d,f)=>Promise.reject(new A(d,f)),()=>C?.features?.sessionLinks===!0),...ca(K,()=>D(y),(d,f)=>Promise.reject(new A(d,f)),()=>C?.features?.modelPicker===!0),...da(K,()=>D(y),(d,f)=>Promise.reject(new A(d,f)),()=>C?.features?.notify===!0),...Vi(Z,()=>D(y),(d,f)=>Promise.reject(new A(d,f)),()=>C?.features?.statusSummary===!0?C.statusScope:void 0),...Nr.calls,close:()=>Z({channel:U,v:N,type:"close",id:D(y)}),oauthStart:()=>Z({channel:U,v:N,type:"oauth-start",id:D(y)}),oauthDisconnect:()=>Z({channel:U,v:N,type:"oauth-disconnect",id:D(y)}),request:(d)=>(Wt(d.path)?K({channel:U,v:N,type:"request",id:D(y),payload:d}):pc()).then((f)=>{if(!Gn(f))throw new A("HOST_REJECTED","Host request result was empty.");return f}),serviceRequest:qa(K,()=>D(y),(d,f)=>Promise.reject(new A(d,f)),pc,()=>C?.features?.serviceBytes===!0),serviceStatus:()=>K({channel:U,v:N,type:"service-status",id:D(y)}).then((d)=>{if(!$o(d))throw new A("HOST_REJECTED","Host did not return service status.");return d}),tracker:Yo({envelope:ne,nextId:()=>D(y),send:(d)=>K(d,o)}),readFile:(d)=>(xt(d)?K({channel:U,v:N,type:"file-read",id:D(y),payload:{path:d}}):Xn()).then((f)=>{if(!Go(f))throw new A("HOST_REJECTED","Host did not return file content.");return f}),writeFile:(d,f)=>{if(!xt(d))return Xn();if(f.length>Un)return Promise.reject(new A("FILE_TOO_LARGE",`Content is over ${Un} characters.`));return K({channel:U,v:N,type:"file-write",id:D(y),payload:{path:d,content:f}}).then((M)=>{if(!Ho(M))throw new A("HOST_REJECTED","Host did not confirm the write.");return M})},listDir:(d)=>(xt(d)?K({channel:U,v:N,type:"file-list",id:D(y),payload:{path:d}}):Xn()).then((f)=>{if(!Bo(f))throw new A("HOST_REJECTED","Host did not return directory entries.");return f}),stat:(d)=>(xt(d)?K({channel:U,v:N,type:"file-stat",id:D(y),payload:{path:d}}):Xn()).then((f)=>{if(!Xo(f))throw new A("HOST_REJECTED","Host did not return file status.");return f}),generate:(d)=>{let f=d.prompt.trim(),M=d.system?.trim();if(f.length===0||f.length>Nn)return Promise.reject(new A("HOST_REJECTED",`Prompt must be 1 to ${Nn} characters.`));if(M!==void 0&&(M.length===0||M.length>Ln))return Promise.reject(new A("HOST_REJECTED",`System prompt must be 1 to ${Ln} characters.`));let v=d.maxOutputTokens===void 0?void 0:Math.min(wo,Math.max(1,Math.floor(d.maxOutputTokens)));if(v!==void 0&&!Number.isFinite(v))return Promise.reject(new A("HOST_REJECTED","maxOutputTokens must be a number."));let re={prompt:f};if(M!==void 0)re.system=M;if(v!==void 0)re.maxOutputTokens=v;return K({channel:U,v:N,type:"generate",id:D(y),payload:re},e.requestTimeoutMs??Po).then((ee)=>{if(!jo(ee))throw new A("HOST_REJECTED","Host did not return generated text.");return ee})},onLateGenerateResult:(d)=>{O.add(d);for(let f of T.splice(0))G([d],f);return j(),()=>{O.delete(d)}},openMicrophone:Mr.open,setBadge:(d)=>Z({channel:U,v:N,type:"badge",id:D(y),payload:{count:Lo(d)}}),setHeight:(d)=>Z({channel:U,v:N,type:"resize",id:D(y),payload:{height:Do(d)}}),onFileOpen:(d)=>{if(L.add(d),!Y)Y=!0,t.addEventListener("keydown",Js,!0);if(le)d(le);return()=>{L.delete(d)}},onFileSnapshot:(d)=>(ce=d,()=>{if(ce===d)ce=null}),onFileSaved:(d)=>(ie.add(d),()=>{ie.delete(d)}),reportFileChange:(d)=>cn({...ne,type:"file-change",payload:{dirty:d.dirty,edited:d.edited}}),requestFileSave:Ys,reportFileUnsupported:()=>cn({...ne,type:"file-unsupported"}),reportPageDirty:Pr.report,dispose:()=>{Pr.dispose();for(let d of Q.keys())he({...ne,type:"workspace-unsubscribe",id:D(y),payload:{subscriptionId:d}});Q.clear();for(let d of Ee.keys())he({...ne,type:"shells-unsubscribe",id:D(y),payload:{subscriptionId:d}});if(Ee.clear(),Ur.dispose(),Nr.dispose(),Mr.release(),b=!0,R=null,w=null,ce=null,L.clear(),ie.clear(),Y)t.removeEventListener("keydown",Js,!0);t.removeEventListener("message",ae),t.removeEventListener("keydown",Qs,!0),t.removeEventListener("pointerover",dn),t.removeEventListener("pointermove",dn),t.removeEventListener("pointerout",Zs),t.removeEventListener("focus",ei),t.removeEventListener("blur",ti);for(let d of P.values())clearTimeout(d.timer),d.reject(new A("HOST_UNAVAILABLE","Host client was disposed."));P.clear(),s.clear(),i.clear(),a.clear(),c.clear(),u.clear(),l.clear(),m.clear(),E.clear(),p.clear(),S.clear(),x.clear(),O.clear(),T.length=0}}};var fc=h(()=>{ke();so();io();po();Eo();Ea();Ao();Io();Wa();Vo();lo();ft();Ja();ro();to();sc();ut();ut();Jo()});var mc,yE;var _c=h(()=>{mc=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"],yE=new Set(mc)});var Ec,OE;var Sc=h(()=>{Ec=["none","agent","user"],OE=new Set(Ec)});var Zo=h(()=>{ke();yn();ro();so();io();ao();Ki();On();Ji();Zi();ea();ta();na();lo();fc();Ao();Io();po();Eo();To();Jo();Vo();ft();ft();_c();Sc();Ni()});var cp,lp,gc=(e,t)=>{t.style.colorScheme=e.mode;for(let[n,r]of cp)t.style.setProperty(n,e.tokens[r]);for(let[n,r,o]of lp){let s=e.tokens[o]??"";t.style.setProperty(n,s),t.style.setProperty(r,s)}t.style.setProperty("font-family",e.tokens.font),t.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),t.style.setProperty("line-height","1.45"),t.style.setProperty("color",e.tokens.foreground)},es=(e,t)=>{if(gc(e.theme,t),t.dataset)t.dataset.ocSurface=e.surface,t.dataset.ocTheme=e.theme.mode};var Tc=h(()=>{cp=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],lp=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]]});var dp,se=(e,t)=>`var(--${e}, var(--oc-${dp[e]}, ${t}))`,qe,Wn,kt,De,de,up,_t,Me,Et,ts,ns,Ke,rs,os,pp,ss,Rc,is,hc,ue=(e,t,n="transparent")=>`color-mix(in srgb, ${e} ${t}%, ${n})`,yc,as=(e,t="0.5px")=>`box-shadow: inset 0 0 0 ${t} ${e}, var(--oc-sdk-field-lift);`,cs="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",Ac="box-shadow: var(--oc-sdk-lit);",ls,fp,Fn=(e)=>{let t=se(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${t}; --oc-sdk-tone-text: ${se(`${e}-text`,"inherit")}; }`},g=(e)=>`calc(${e}rem / 14)`,mp,Ic,q;var ye=h(()=>{yn();dp={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},qe=se("surface-background","transparent"),Wn=se("surface-elevated","transparent"),kt=se("surface-elevated-foreground","inherit"),De=se("surface-foreground","inherit"),de=se("surface-muted-foreground","gray"),up=se("surface-muted","transparent"),_t=se("interactive-border","currentColor"),Me=se("interactive-hover","transparent"),Et=se("interactive-active","transparent"),ts=se("interactive-selection","transparent"),ns=se("interactive-selection-foreground","inherit"),Ke=se("primary","currentColor"),rs=se("primary-text","inherit"),os=se("error-text","inherit"),pp=se("font-sans","inherit"),ss=se("font-mono","monospace"),Rc=se("radius","9px"),is=`calc(${Rc} - 2px)`,hc=`calc(${Rc} - 4px)`,yc=`background-image: linear-gradient(${Me}, ${Me});`,ls=`inset 0 0.5px 0 0 ${ue(De,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,fp=`
:root {
  --oc-sdk-edge: ${ue(De,16)};
  --oc-sdk-field-bg: ${Wn};
  --oc-sdk-raised-bg: ${qe};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${ue(De,14)};
  --oc-sdk-field-bg: ${ue(qe,50,Wn)};
  --oc-sdk-raised-bg: ${Wn};
  --oc-sdk-field-lift: ${ls};
  --oc-sdk-raised-lift: ${ls};
  --oc-sdk-lit: ${ls};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,mp=`
.oc-sdk { box-sizing: border-box; font-size: 0.875rem; line-height: 1.45; }
.oc-sdk *, .oc-sdk *::before, .oc-sdk *::after { box-sizing: border-box; }
/* :where() keeps the reset at zero specificity so every primitive class below overrides it. */
:where(.oc-sdk) :where(button, input, textarea), :where(button.oc-sdk, input.oc-sdk, textarea.oc-sdk) { font: inherit; color: inherit; margin: 0; }
:where(.oc-sdk) :where(button), :where(button.oc-sdk) { cursor: pointer; background: none; border: 0; padding: 0; }
.oc-sdk button:disabled, button.oc-sdk:disabled, .oc-sdk[aria-disabled="true"], .oc-sdk [aria-disabled="true"] { opacity: .5; pointer-events: none; }

.oc-sdk-btn { display: inline-flex; align-items: center; justify-content: center; gap: ${g(8)}; height: ${g(32)}; padding: 0 ${g(12)}; border: 1px solid transparent; font-size: 0.875rem; font-weight: 500; line-height: 1; white-space: nowrap; }
.oc-sdk-btn[data-size="sm"] { gap: ${g(6)}; height: ${g(28)}; padding: 0 ${g(10)}; font-size: 0.8125rem; }
.oc-sdk-btn[data-size="xs"] { gap: ${g(4)}; height: ${g(24)}; padding: 0 ${g(8)}; font-size: 0.75rem; }
.oc-sdk-btn[data-loading="true"] { opacity: .5; pointer-events: none; }
.oc-sdk-btn > .oc-sdk-spinner-ring { width: ${g(14)}; height: ${g(14)}; }

.oc-sdk-field { display: flex; flex-direction: column; gap: ${g(4)}; min-width: 0; }
.oc-sdk-field-label { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-field-note { font-size: 0.75rem; }
.oc-sdk-input { display: block; width: 100%; min-width: 0; height: ${g(32)}; padding: 0 ${g(10)}; border: 0; font-size: 0.875rem; line-height: 1.45; appearance: none; }
textarea.oc-sdk-input { height: auto; padding: ${g(8)} ${g(10)}; resize: vertical; }

.oc-sdk-search { position: relative; min-width: 0; }
.oc-sdk-search .oc-sdk-input { padding-left: ${g(34)}; padding-right: ${g(34)}; }
.oc-sdk-search-icon { position: absolute; left: ${g(11)}; top: 50%; transform: translateY(-50%); pointer-events: none; }
.oc-sdk-search-clear { position: absolute; right: ${g(6)}; top: 50%; transform: translateY(-50%); display: none; align-items: center; justify-content: center; width: ${g(24)}; height: ${g(24)}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-clear { display: inline-flex; }

.oc-sdk-select { position: relative; display: flex; flex-direction: column; gap: ${g(4)}; min-width: 0; }
.oc-sdk-trigger { display: inline-flex; align-items: center; gap: ${g(6)}; align-self: flex-start; width: auto; max-width: 100%; min-width: 0; height: ${g(28)}; padding: 0 ${g(10)}; border: 1px solid transparent; font-size: 0.8125rem; text-align: left; }
.oc-sdk-trigger-value { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-trigger-chevron { flex: 0 0 auto; }
.oc-sdk-popup { position: fixed; z-index: 50; display: flex; flex-direction: column; gap: ${g(2)}; min-width: ${g(160)}; max-width: calc(100vw - ${g(16)}); max-height: min(${g(320)}, calc(100vh - ${g(16)})); overflow: auto; padding: ${g(4)}; border: 1px solid transparent; }
.oc-sdk-popup-search { flex: 0 0 auto; padding: ${g(2)} ${g(2)} ${g(4)}; }
.oc-sdk-popup-search .oc-sdk-input { height: ${g(28)}; font-size: 0.8125rem; }
.oc-sdk-option { display: flex; align-items: center; gap: ${g(8)}; width: 100%; padding: ${g(6)} ${g(8)}; font-size: 0.8125rem; text-align: left; }
.oc-sdk-option-label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-option-hint { flex: 0 0 auto; font-size: 0.75rem; }
.oc-sdk-option-check { flex: 0 0 auto; display: inline-flex; width: ${g(14)}; visibility: hidden; }
.oc-sdk-option[aria-selected="true"] > .oc-sdk-option-check { visibility: visible; }
.oc-sdk-popup-empty { padding: ${g(8)}; font-size: 0.8125rem; }

.oc-sdk-check { display: inline-flex; align-items: flex-start; gap: ${g(8)}; width: 100%; text-align: left; }
.oc-sdk-check-box { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; width: ${g(14)}; height: ${g(14)}; margin-top: ${g(3)}; border: 1px solid transparent; }
.oc-sdk-check-box > svg { display: none; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box > svg { display: block; }
.oc-sdk-check-thumb { flex: 0 0 auto; position: relative; width: ${g(36)}; height: ${g(20)}; --oc-sdk-thumb-travel: ${g(16)}; }
.oc-sdk-check-thumb::after { content: ""; position: absolute; top: ${g(2)}; left: ${g(2)}; width: ${g(16)}; height: ${g(16)}; }
.oc-sdk-check-text { display: flex; flex-direction: column; min-width: 0; }
.oc-sdk-check-label { font-size: 0.875rem; }
.oc-sdk-check-desc { font-size: 0.75rem; }

.oc-sdk-tabs { display: inline-flex; gap: ${g(2)}; padding: ${g(2)}; max-width: 100%; overflow: auto; }
.oc-sdk-tab { display: inline-flex; align-items: center; gap: ${g(6)}; height: ${g(28)}; padding: 0 ${g(10)}; border: 1px solid transparent; font-size: 0.8125rem; font-weight: 500; white-space: nowrap; }
.oc-sdk-tab-count { font-size: 0.75rem; font-variant-numeric: tabular-nums; }

.oc-sdk-badge { display: inline-flex; align-items: center; padding: ${g(1)} ${g(6)}; font-size: ${g(11)}; font-weight: 500; line-height: ${g(16)}; white-space: nowrap; }

.oc-sdk-list { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.oc-sdk-row { display: flex; align-items: center; gap: ${g(8)}; width: 100%; padding: ${g(6)} ${g(8)}; text-align: left; }
.oc-sdk-row-lead { flex: 0 0 auto; width: ${g(64)}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; }
.oc-sdk-row-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-row-sub { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-meta { flex: 0 0 auto; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-list-empty { padding: ${g(16)} ${g(8)}; text-align: center; font-size: 0.8125rem; }

.oc-sdk-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: ${g(4)}; padding: ${g(40)} ${g(16)}; text-align: center; }
.oc-sdk-empty-title { margin: 0; font-size: 0.8125rem; font-weight: 600; }
.oc-sdk-empty-body { margin: 0; max-width: 32rem; font-size: 0.8125rem; }
.oc-sdk-empty-action { margin-top: ${g(12)}; }

@keyframes oc-sdk-spin { to { transform: rotate(360deg); } }
.oc-sdk-spinner { display: inline-flex; align-items: center; gap: ${g(8)}; font-size: 0.8125rem; }
.oc-sdk-spinner-ring { width: ${g(16)}; height: ${g(16)}; border: 2px solid transparent; animation: oc-sdk-spin .8s linear infinite; }
.oc-sdk-spinner[data-size="sm"] .oc-sdk-spinner-ring { width: ${g(12)}; height: ${g(12)}; }

.oc-sdk-banner { display: flex; align-items: flex-start; gap: ${g(12)}; padding: ${g(8)} ${g(12)}; border: 1px solid transparent; }
.oc-sdk-banner-text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: ${g(2)}; }
.oc-sdk-banner-title { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-banner-body { font-size: 0.8125rem; }
.oc-sdk-banner-action { flex: 0 0 auto; }

.oc-sdk-separator { display: flex; align-items: center; gap: ${g(8)}; width: 100%; margin: ${g(8)} 0; font-size: 0.75rem; }
.oc-sdk-separator::before, .oc-sdk-separator::after { content: ""; flex: 1 1 auto; height: 1px; }
.oc-sdk-separator[data-labeled="false"]::after { display: none; }
.oc-sdk-popup > .oc-sdk-separator { margin: ${g(4)} 0; }

.oc-sdk-progress { display: flex; flex-direction: column; gap: ${g(4)}; min-width: 0; }
.oc-sdk-progress-label { display: flex; justify-content: space-between; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-progress-track { height: ${g(6)}; overflow: hidden; }
.oc-sdk-progress-fill { height: 100%; transform-origin: left; transition: transform 200ms ease-out; }
.oc-sdk-progress-value { display: inline-flex; align-items: center; gap: ${g(2)}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { font-weight: 600; }

.oc-sdk-menu { position: relative; display: inline-flex; }

.oc-sdk-text { white-space: pre-wrap; overflow-wrap: anywhere; }
.oc-sdk-text img { display: block; max-width: 100%; margin: ${g(8)} 0; }

/* Under a finger the controls reach the app's touch sizes: rows and options 44px like its sheets, every other
   control at least 36px. Inputs keep 16px text, below which iOS zooms the page on focus. */
@media (pointer: coarse) {
  .oc-sdk-btn, .oc-sdk-input { height: ${g(40)}; }
  .oc-sdk-btn[data-size="sm"], .oc-sdk-btn[data-size="xs"], .oc-sdk-trigger, .oc-sdk-tab, .oc-sdk-popup-search .oc-sdk-input { height: ${g(36)}; }
  .oc-sdk-input, .oc-sdk-popup-search .oc-sdk-input { font-size: max(16px, 0.875rem); }
  .oc-sdk-search-clear { width: ${g(36)}; height: ${g(36)}; right: 0; }
  .oc-sdk-row, .oc-sdk-option { min-height: ${g(44)}; }
  .oc-sdk-check { min-height: ${g(36)}; padding: ${g(8)} 0; }
}
`,Ic=`${fp}
.oc-sdk { color: ${De}; font-family: ${pp}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${yc} }
.oc-sdk-mono { font-family: ${ss}; }
.oc-sdk-muted { color: ${de}; }
${Fn("success")}${Fn("warning")}${Fn("error")}${Fn("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${Ke}; --oc-sdk-tone-text: ${rs}; }

.oc-sdk-btn { border-radius: ${is}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${hc}; }
.oc-sdk-btn[data-variant="default"] { color: ${rs}; background: ${ue(Ke,10,qe)}; border-color: ${ue(Ke,12)}; ${Ac} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${ue(Ke,16,qe)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${ue(Ke,22,qe)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${up}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${Me}, ${Me}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${Et}, ${Et}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${kt}; ${cs} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${Me}, ${Me}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${Et}, ${Et}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${Me}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${Et}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${se("status-error","red")}; color: ${os}; background: ${ue("var(--oc-sdk-tone)",7,qe)}; border-color: ${ue("var(--oc-sdk-tone)",12)}; ${Ac} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${ue("var(--oc-sdk-tone)",9,qe)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${ue("var(--oc-sdk-tone)",11,qe)}; box-shadow: none; }

.oc-sdk-field-note { color: ${de}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${os}; }
.oc-sdk-input { border-radius: ${is}; background: var(--oc-sdk-field-bg); color: ${kt}; ${as("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${de}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${Me}, ${Me}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${as(ue(De,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${as(se("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${ss}; }

.oc-sdk-search-icon { color: ${de}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${Ke}; }
.oc-sdk-search-clear { border-radius: ${hc}; color: ${de}; }
.oc-sdk-search-clear:hover { background: ${Me}; color: ${De}; }

.oc-sdk-trigger { border-radius: ${is}; background: var(--oc-sdk-raised-bg); color: ${kt}; ${cs} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${Me}, ${Me}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${Et}, ${Et}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${de}; }
.oc-sdk-trigger-chevron { color: ${de}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${kt}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${Wn}; background-clip: padding-box; color: ${kt}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${Me}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${ts}; color: ${ns}; }
.oc-sdk-option-check { color: ${De}; }
.oc-sdk-option[data-destructive="true"] { color: ${os}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${ue(se("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${de}; }
.oc-sdk-popup-empty { color: ${de}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${_t}; border-radius: 4px; color: ${De}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${ue(De,60,_t)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${_t}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${qe}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${Ke}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${yc} }
.oc-sdk-check-desc { color: ${de}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${ue(De,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${de}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${De}; }
.oc-sdk-tab[aria-selected="true"] { color: ${ns}; background: ${ts}; border-color: ${_t}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${kt}; background: var(--oc-sdk-raised-bg); ${cs} }
.oc-sdk-tab-count { color: ${de}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${ue(De,6)}; color: ${de}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${ue("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${Me}; }
.oc-sdk-row[aria-selected="true"] { background: ${ts}; color: ${ns}; }
.oc-sdk-row-lead { font-family: ${ss}; color: ${de}; }
.oc-sdk-row-sub { color: ${de}; }
.oc-sdk-row-meta { color: ${de}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${de}; }

.oc-sdk-empty-body { color: ${de}; }

.oc-sdk-spinner { color: ${de}; }
.oc-sdk-spinner-ring { border-color: ${_t}; border-top-color: ${Ke}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${ue("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${de}; }

.oc-sdk-separator { color: ${de}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${ue(_t,40)}; }

.oc-sdk-progress-label { color: ${de}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${ue(De,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${Ke}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${se("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${se("success-text","inherit")}; }

.oc-sdk-text a { color: ${rs}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${ue(_t,60)}; }
`,q=`
${Jr}
${mp}
${Ic}`});var Oc="oc-sdk-ui-style",ze=(e)=>{while(e.firstChild)e.removeChild(e.firstChild)},z=(e)=>{let t=document.getElementById(Oc);if(t instanceof HTMLStyleElement){if(t.textContent!==e)t.textContent=e;return}Qr(document);let n=document.createElement("style");n.id=Oc,n.textContent=e,document.head.appendChild(n)},k=(e,t)=>{let n=document.createElement(e);if(t)n.className=t;return n},ve=(e)=>{let t=k("button",e);return t.type="button",t},te=(e,t)=>{let n=t??"";if(e.textContent!==n)e.textContent=n},$e=(e,t,n)=>{if(n===void 0||n===null||n==="")e.removeAttribute(t);else if(e.getAttribute(t)!==n)e.setAttribute(t,n)},xc=(e,t)=>{let n=(r)=>{if(r.target instanceof Node&&e.contains(r.target))return;t()};return document.addEventListener("pointerdown",n,!0),()=>{document.removeEventListener("pointerdown",n,!0)}};var Ae=h(()=>{yn()});var _p=()=>{let e=document.createElement("span");return e.className="oc-sdk-spinner-ring",e.setAttribute("aria-hidden","true"),e},Ye=(e,t)=>{z(q);let n=t,r=ve("oc-sdk oc-sdk-btn"),o=_p(),s=document.createElement("span");r.append(s),e.append(r);let i=()=>{if(r.dataset.variant=n.variant??"default",r.dataset.size=n.size??"default",r.disabled=Boolean(n.disabled)||Boolean(n.loading),r.dataset.loading=n.loading?"true":"false",r.setAttribute("aria-busy",n.loading?"true":"false"),n.loading&&o.parentNode!==r)r.prepend(o);else if(!n.loading&&o.parentNode===r)o.remove();te(s,n.label)},a=()=>{if(n.disabled||n.loading)return;n.onClick()};return r.addEventListener("click",a),i(),{update:(c)=>{n={...n,...c},i()},dispose:()=>{r.removeEventListener("click",a),r.remove()}}};var Kt=h(()=>{Ae();ye()});var ds=(e,t)=>{z(q);let n=t,r=k("label","oc-sdk oc-sdk-field"),o=k("span","oc-sdk-field-label"),s=n.multiline?k("textarea","oc-sdk-input"):k("input","oc-sdk-input"),i=k("span","oc-sdk-field-note");r.append(o,s,i),e.append(r);let a=()=>{if(te(o,n.label),o.hidden=!n.label,s instanceof HTMLInputElement)s.type=n.password?"password":"text";else s.rows=n.rows??3;if(s.value!==n.value)s.value=n.value;s.disabled=Boolean(n.disabled),$e(s,"placeholder",n.placeholder),s.dataset.mono=n.mono?"true":"false";let u=Boolean(n.error);r.dataset.invalid=u?"true":"false",s.setAttribute("aria-invalid",u?"true":"false");let l=n.error??n.helper??"";te(i,l),i.hidden=l===""},c=()=>{n.onChange(s.value)};return s.addEventListener("input",c),a(),{update:(u)=>{n={...n,...u},a()},dispose:()=>{s.removeEventListener("input",c),r.remove()}}};var bc=h(()=>{Ae();ye()});var kc="http://www.w3.org/2000/svg",Ep,Be=(e,t,n)=>{let r=document.createElementNS(kc,"svg");if(r.setAttribute("viewBox","0 0 24 24"),r.setAttribute("width",String(t)),r.setAttribute("height",String(t)),r.style.width=g(t),r.style.height=g(t),r.setAttribute("aria-hidden","true"),r.setAttribute("fill","currentColor"),n)r.setAttribute("class",n);let o=document.createElementNS(kc,"path");return o.setAttribute("d",Ep[e]),r.append(o),r};var Ct=h(()=>{ye();Ep={search:"M18.031 16.617l4.283 4.282-1.415 1.415-4.282-4.283A8.96 8.96 0 0 1 11 20c-4.968 0-9-4.032-9-9s4.032-9 9-9 9 4.032 9 9a8.96 8.96 0 0 1-1.969 5.617zm-2.006-.742A6.977 6.977 0 0 0 18 11c0-3.868-3.133-7-7-7-3.868 0-7 3.132-7 7 0 3.867 3.132 7 7 7a6.977 6.977 0 0 0 4.875-1.975l.15-.15z",chevron:"M12 13.172l4.95-4.95 1.414 1.414L12 16 5.636 9.636 7.05 8.222z",check:"M10 15.172l9.192-9.193 1.415 1.414L10 18l-6.364-6.364 1.414-1.414z",close:"M12 10.586l4.95-4.95 1.414 1.414-4.95 4.95 4.95 4.95-1.414 1.414-4.95-4.95-4.95 4.95-1.414-1.414 4.95-4.95-4.95-4.95L7.05 5.636z"}});var us=(e,t)=>{z(q);let n=t,r=k("div","oc-sdk oc-sdk-search"),o=k("input","oc-sdk-input");o.type="text",o.spellcheck=!1,o.autocomplete="off",o.setAttribute("role","searchbox");let s=ve("oc-sdk-search-clear");s.append(Be("close",14)),s.tabIndex=-1,r.append(Be("search",16,"oc-sdk-search-icon"),o,s),e.append(r);let i=()=>{let l=n.placeholder??"Search";if($e(o,"placeholder",l),o.setAttribute("aria-label",n.label??l),s.setAttribute("aria-label","Clear search"),o.value!==n.value)o.value=n.value;r.dataset.active=n.value.trim()===""?"false":"true"},a=()=>{if(n.value!=="")n.onChange("");o.focus()},c=()=>{n.onChange(o.value)},u=(l)=>{if(l.key==="Escape"&&o.value!=="")l.preventDefault(),a()};if(o.addEventListener("input",c),o.addEventListener("keydown",u),s.addEventListener("click",a),i(),n.autofocus)o.focus();return{update:(l)=>{n={...n,...l},i()},dispose:()=>{o.removeEventListener("input",c),o.removeEventListener("keydown",u),s.removeEventListener("click",a),r.remove()}}};var Cc=h(()=>{Ae();Ct();ye()});var je=(e,t="vertical")=>{let[n,r]=t==="vertical"?["ArrowDown","ArrowUp"]:["ArrowRight","ArrowLeft"];if(e.key===n||e.ctrlKey&&e.key.toLowerCase()==="n")return"next";if(e.key===r||e.ctrlKey&&e.key.toLowerCase()==="p")return"previous";if(e.key==="Home")return"first";if(e.key==="End")return"last";return null},Je=(e,t,n)=>{let r=e.filter((c)=>!c.disabled);if(r.length===0)return null;let o=r[0],s=r[r.length-1];if(n==="first"||!o||!s)return o?.id??null;if(n==="last")return s.id;let i=r.findIndex((c)=>c.id===t);if(i===-1)return n==="next"?o.id:s.id;return r[Math.min(r.length-1,Math.max(0,i+(n==="next"?1:-1)))]?.id??null};var wc=(e,t)=>`${e}-${t??""}`,Vn=(e,t,n,r)=>{let o=ve("oc-sdk-option");if(o.id=wc(e,n.id),o.setAttribute("role",t),o.tabIndex=-1,o.disabled=Boolean(n.disabled),t==="option")o.setAttribute("aria-selected",n.selected?"true":"false");o.dataset.destructive=n.destructive?"true":"false";let s=k("span","oc-sdk-option-label");if(s.textContent=n.label,o.append(s),n.hint){let i=k("span","oc-sdk-option-hint");i.textContent=n.hint,o.append(i)}if(t==="option"){o.dataset.mark="check";let i=k("span","oc-sdk-option-check");i.append(Be("check",14)),o.append(i)}return o.addEventListener("pointerenter",r.hover),o.addEventListener("click",r.pick),o},Kn=(e,t,n,r)=>{let o=wc(n,r);for(let s of Array.from(e.children))if(s instanceof HTMLElement&&s.classList.contains("oc-sdk-option"))s.dataset.active=s.id===o?"true":"false";$e(t,"aria-activedescendant",r?o:null),e.querySelector('[data-active="true"]')?.scrollIntoView({block:"nearest"})};var ps=h(()=>{Ae();Ct()});var Sp=(e,t)=>{let n=t.getBoundingClientRect();e.style.minWidth=`${Math.round(n.width)}px`,e.style.left=`${Math.round(n.left)}px`,e.style.top=`${Math.round(n.bottom+4)}px`;let r=e.offsetHeight,o=window.innerHeight-n.bottom-8;if(r>o&&n.top-8>o)e.style.top=`${Math.max(8,Math.round(n.top-4-r))}px`;let s=n.left+e.offsetWidth-window.innerWidth+8;if(s>0)e.style.left=`${Math.max(8,Math.round(n.left-s))}px`},qn=(e,t,n,r)=>{e.append(n),Sp(n,t);let o=xc(e,r),s=()=>{r()},i=(a)=>{if(a.target instanceof Node&&n.contains(a.target))return;r()};return window.addEventListener("resize",s),window.addEventListener("scroll",i,!0),()=>{o(),window.removeEventListener("resize",s),window.removeEventListener("scroll",i,!0),n.remove()}};var fs=h(()=>{Ae()});var Pc=(e,t)=>{let n=t.trim().toLowerCase();if(!n)return[...e];return e.filter((r)=>r.label.toLowerCase().includes(n)||r.id.toLowerCase().includes(n))},gp=0,zn=(e,t)=>{z(q);let n=t,r=`oc-sdk-select-${gp+=1}`,o=k("div","oc-sdk oc-sdk-select"),s=k("span","oc-sdk-field-label");s.id=`${r}-label`;let i=ve("oc-sdk-trigger");i.setAttribute("aria-haspopup","listbox"),i.setAttribute("aria-labelledby",s.id);let a=k("span","oc-sdk-trigger-value");i.append(a,Be("chevron",14,"oc-sdk-trigger-chevron")),o.append(s,i),e.append(o);let c="",u=null,l=null,m=k("div","oc-sdk oc-sdk-popup"),E=k("div","oc-sdk-popup-search"),p=k("input","oc-sdk-input");p.type="text",p.autocomplete="off",E.append(p);let S=k("div");S.setAttribute("role","listbox"),S.tabIndex=-1,m.append(S);let x=()=>Pc(n.options,n.searchable?c:""),O=()=>n.searchable?p:S,T=(b)=>{u=b,Kn(S,O(),r,b)},R=()=>{ze(S);let b=x();if(b.length===0){let y=k("div","oc-sdk-popup-empty");y.textContent="No matches",S.append(y)}for(let y of b)S.append(Vn(r,"option",{...y,selected:y.id===n.value},{hover:()=>T(y.id),pick:()=>ie(y.id)}));T(b.some((y)=>y.id===u)?u:b[0]?.id??null)},w=()=>{let b=l;l=null,b?.(),c="",p.value="",i.setAttribute("aria-expanded","false")},L=()=>{if(l||n.disabled)return;if(u=n.value,p.placeholder=n.searchPlaceholder??"Search",n.searchable)m.prepend(E);else E.remove();R(),l=qn(o,i,m,w),i.setAttribute("aria-expanded","true"),O().focus()},ie=(b)=>{if(w(),i.focus(),b!==n.value)n.onChange(b)},ce=()=>{if(l)w();else L()},le=(b)=>{if(!l&&je(b))b.preventDefault(),L()},Y=(b)=>{let y=je(b);if(y)b.preventDefault(),T(Je(x(),u,y));else if(b.key==="Enter"){if(b.preventDefault(),u)ie(u)}else if(b.key==="Escape")b.preventDefault(),w(),i.focus();else if(n.searchable&&b.target!==p&&b.key.length===1&&!b.ctrlKey&&!b.metaKey)p.focus()},P=()=>{c=p.value,R()},Q=(b)=>{if(l&&!(b.relatedTarget instanceof Node&&o.contains(b.relatedTarget)))w()},Ee=()=>{te(s,n.label),s.hidden=!n.label;let b=n.options.find((y)=>y.id===n.value);if(te(a,b?.label??n.placeholder??"Select"),a.dataset.empty=b?"false":"true",i.disabled=Boolean(n.disabled),l)R()};return i.addEventListener("click",ce),i.addEventListener("keydown",le),m.addEventListener("keydown",Y),p.addEventListener("input",P),o.addEventListener("focusout",Q),Ee(),{update:(b)=>{n={...n,...b},Ee()},dispose:()=>{w(),i.removeEventListener("click",ce),i.removeEventListener("keydown",le),m.removeEventListener("keydown",Y),p.removeEventListener("input",P),o.removeEventListener("focusout",Q),o.remove()}}};var Mc=h(()=>{Ae();Ct();ps();fs();ye()});var vc=(e,t,n)=>{z(q);let r=t,o=ve("oc-sdk oc-sdk-check");o.setAttribute("role",n);let s=k("span",n==="switch"?"oc-sdk-check-thumb":"oc-sdk-check-box");if(n==="checkbox")s.append(Be("check",12));let i=k("span","oc-sdk-check-text"),a=k("span","oc-sdk-check-label"),c=k("span","oc-sdk-check-desc");i.append(a,c),o.append(s,i),e.append(o);let u=()=>{o.setAttribute("aria-checked",r.checked?"true":"false"),o.disabled=Boolean(r.disabled),te(a,r.label),te(c,r.description),c.hidden=!r.description},l=()=>{if(!r.disabled)r.onChange(!r.checked)};return o.addEventListener("click",l),u(),{update:(m)=>{r={...r,...m},u()},dispose:()=>{o.removeEventListener("click",l),o.remove()}}},ms=(e,t)=>vc(e,t,"checkbox"),Yn=(e,t)=>vc(e,t,"switch");var Uc=h(()=>{Ae();Ct();ye()});var _s=(e,t)=>{z(q);let n=t,r=k("div","oc-sdk oc-sdk-tabs");r.setAttribute("role","tablist"),e.append(r);let o=()=>{ze(r),r.dataset.track=n.trackBackground?"true":"false";for(let i of n.items){let a=ve("oc-sdk-tab");a.setAttribute("role","tab");let c=i.id===n.activeId;a.setAttribute("aria-selected",c?"true":"false"),a.tabIndex=c?0:-1,a.dataset.id=i.id;let u=k("span");if(u.textContent=i.label,a.append(u),i.count!==void 0){let l=k("span","oc-sdk-tab-count");l.textContent=String(i.count),a.append(l)}a.addEventListener("click",()=>{if(i.id!==n.activeId)n.onChange(i.id)}),r.append(a)}},s=(i)=>{let a=je(i,"horizontal");if(!a)return;let c=Je(n.items,n.activeId,a);if(c&&c!==n.activeId){i.preventDefault(),n.onChange(c);let u=r.querySelector(`[data-id="${CSS.escape(c)}"]`);if(u instanceof HTMLElement)u.focus()}};return r.addEventListener("keydown",s),o(),{update:(i)=>{n={...n,...i},o()},dispose:()=>{r.removeEventListener("keydown",s),r.remove()}}};var Nc=h(()=>{Ae();ye()});var qt=(e,t)=>{$e(e,"data-tone",t&&t!=="neutral"?t:null)},Es=(e,t)=>{z(q);let n=t,r=k("span","oc-sdk oc-sdk-badge");e.append(r);let o=()=>{te(r,n.label),qt(r,n.tone)};return o(),{update:(s)=>{n={...n,...s},o()},dispose:()=>{r.remove()}}};var Jn=h(()=>{Ae();ye()});var Tp=0,Ss=(e,t)=>{z(q);let n=t,r=`oc-sdk-list-${Tp+=1}`,o=k("div","oc-sdk oc-sdk-list");o.setAttribute("role","listbox"),o.tabIndex=0,e.append(o);let s=null,i=(m)=>`${r}-${m}`,a=(m)=>{s=m;for(let E of Array.from(o.children))if(E instanceof HTMLElement)E.dataset.active=E.id===i(m??"")?"true":"false";$e(o,"aria-activedescendant",m?i(m):null),o.querySelector('[data-active="true"]')?.scrollIntoView({block:"nearest"})},c=(m,E)=>{let p=k("span",m);return p.textContent=E,p},u=()=>{if(ze(o),$e(o,"aria-label",n.ariaLabel),n.items.length===0){o.append(c("oc-sdk-list-empty",n.emptyText??"Nothing here")),a(null);return}for(let E of n.items){let p=ve("oc-sdk-row");if(p.id=i(E.id),p.setAttribute("role","option"),p.setAttribute("aria-selected",E.id===n.selectedId?"true":"false"),p.disabled=Boolean(E.disabled),p.tabIndex=-1,E.leading)p.append(c("oc-sdk-row-lead",E.leading));let S=k("span","oc-sdk-row-main");if(S.append(c("oc-sdk-row-title",E.title)),E.subtitle)S.append(c("oc-sdk-row-sub",E.subtitle));if(p.append(S),E.badge){let x=c("oc-sdk-badge",E.badge.label);qt(x,E.badge.tone),p.append(x)}if(E.meta)p.append(c("oc-sdk-row-meta",E.meta));p.addEventListener("click",()=>n.onSelect(E.id)),o.append(p)}let m=n.items.some((E)=>E.id===s&&!E.disabled);a(m?s:n.selectedId??null)},l=(m)=>{let E=je(m);if(E){m.preventDefault(),a(Je(n.items,s,E));return}if((m.key==="Enter"||m.key===" ")&&s)m.preventDefault(),n.onSelect(s)};return o.addEventListener("keydown",l),u(),{update:(m)=>{n={...n,...m},u()},dispose:()=>{o.removeEventListener("keydown",l),o.remove()}}};var Lc=h(()=>{Jn();Ae();ye()});var gs=(e,t)=>{z(q);let n=t,r=k("div","oc-sdk oc-sdk-empty"),o=k("h2","oc-sdk-empty-title"),s=k("p","oc-sdk-empty-body"),i=k("div","oc-sdk-empty-action");r.append(o,s,i),e.append(r);let a=null,c=()=>{if(te(o,n.title),te(s,n.body),s.hidden=!n.body,i.hidden=!n.action,!n.action){a?.dispose(),a=null;return}let u={label:n.action.label,onClick:n.action.onClick};if(a)a.update(u);else a=Ye(i,{...u,variant:"outline",size:"sm"})};return c(),{update:(u)=>{n={...n,...u},c()},dispose:()=>{a?.dispose(),a=null,r.remove()}}};var Dc=h(()=>{Kt();Ae();ye()});var Ts=(e,t={})=>{z(q);let n=t,r=k("span","oc-sdk oc-sdk-spinner");r.setAttribute("role","status");let o=k("span","oc-sdk-spinner-ring");o.setAttribute("aria-hidden","true");let s=k("span");r.append(o,s),e.append(r);let i=()=>{r.dataset.size=n.size??"default",te(s,n.label),s.hidden=!n.label,r.setAttribute("aria-label",n.label??"Loading")};return i(),{update:(a)=>{n={...n,...a},i()},dispose:()=>{r.remove()}}};var $c=h(()=>{Ae();ye()});var hs=(e,t)=>{z(q);let n=t,r=k("div","oc-sdk oc-sdk-banner"),o=k("div","oc-sdk-banner-text"),s=k("div","oc-sdk-banner-title"),i=k("div","oc-sdk-banner-body"),a=k("div","oc-sdk-banner-action");o.append(s,i),r.append(o,a),e.append(r);let c=null,u=()=>{if(r.dataset.tone=n.tone,r.setAttribute("role",n.tone==="error"||n.tone==="warning"?"alert":"status"),te(s,n.title),te(i,n.body),i.hidden=!n.body,a.hidden=!n.action,!n.action){c?.dispose(),c=null;return}let l={label:n.action.label,onClick:n.action.onClick};if(c)c.update(l);else c=Ye(a,{...l,variant:"outline",size:"xs"})};return u(),{update:(l)=>{n={...n,...l},u()},dispose:()=>{c?.dispose(),c=null,r.remove()}}};var Gc=h(()=>{Kt();Ae();ye()});var Hc=h(()=>{Ae();ye()});var hp=(e)=>Number.isFinite(e)?Math.min(100,Math.max(0,Math.floor(e))):0,ys=(e,t)=>{z(q);let n=t,r=k("div","oc-sdk oc-sdk-progress"),o=k("div","oc-sdk-progress-label"),s=k("span"),i=k("span","oc-sdk-progress-value"),a=k("span"),c=Be("check",14);i.append(c,a),o.append(s,i);let u=k("div","oc-sdk-progress-track");u.setAttribute("role","progressbar"),u.setAttribute("aria-valuemin","0"),u.setAttribute("aria-valuemax","100");let l=k("div","oc-sdk-progress-fill");u.append(l),r.append(o,u),e.append(r);let m=()=>{let E=hp(n.value);if(qt(l,n.tone),l.style.transform=`scaleX(${E/100})`,u.setAttribute("aria-valuenow",String(E)),n.label)u.setAttribute("aria-label",n.label);else u.removeAttribute("aria-label");te(s,n.label),te(a,`${E}%`);let p=E===100&&(!n.tone||n.tone==="neutral");$e(r,"data-done",p?"true":null),c.style.display=p?"":"none",o.hidden=!n.label};return m(),{update:(E)=>{n={...n,...E},m()},dispose:()=>{r.remove()}}};var Bc=h(()=>{Jn();Ae();Ct();ye()});var Xc=(e)=>e.filter((t)=>!("separator"in t)),yp=0,As=(e,t)=>{z(q);let n=t,r=`oc-sdk-menu-${yp+=1}`,o=k("div","oc-sdk oc-sdk-menu");e.append(o);let s=k("div","oc-sdk oc-sdk-popup");s.setAttribute("role","menu"),s.tabIndex=-1;let i=null,a=null,c=Ye(o,{label:n.label,variant:n.variant,size:n.size,onClick:()=>{if(i)E();else p()}}),u=o.querySelector("button");u?.setAttribute("aria-haspopup","menu");let l=(T)=>{a=T,Kn(s,s,r,T)},m=()=>{ze(s);for(let T of n.items){if("separator"in T){let R=k("div","oc-sdk-separator");R.dataset.labeled="false",s.append(R);continue}s.append(Vn(r,"menuitem",T,{hover:()=>l(T.id),pick:()=>S(T.id)}))}l(Xc(n.items).some((T)=>T.id===a)?a:null)},E=()=>{let T=i;i=null,T?.(),a=null,u?.setAttribute("aria-expanded","false")},p=()=>{if(i||!u)return;m(),i=qn(o,u,s,E),u.setAttribute("aria-expanded","true"),s.focus()},S=(T)=>{E(),u?.focus(),n.onSelect(T)},x=(T)=>{let R=je(T);if(R)T.preventDefault(),l(Je(Xc(n.items),a,R));else if(T.key==="Enter"||T.key===" "){if(T.preventDefault(),a)S(a)}else if(T.key==="Escape")T.preventDefault(),E(),u?.focus()},O=(T)=>{if(i&&!(T.relatedTarget instanceof Node&&o.contains(T.relatedTarget)))E()};return s.addEventListener("keydown",x),o.addEventListener("focusout",O),{update:(T)=>{if(n={...n,...T},c.update({label:n.label,variant:n.variant,size:n.size}),i)m()},dispose:()=>{E(),s.removeEventListener("keydown",x),o.removeEventListener("focusout",O),c.dispose(),o.remove()}}};var jc=h(()=>{Kt();Ae();ps();fs();ye()});var Fc=h(()=>{Ae();ye()});var Rs=h(()=>{Tc();ye();Kt();bc();Cc();Mc();Uc();Nc();Jn();Lc();Dc();$c();Gc();Hc();Bc();jc();Fc()});var I,Qe=null,Qn,Wc=()=>{let[e,t]=B(Qe);return J(()=>{if(Qn.add(t),Qe)t(Qe);return()=>{Qn.delete(t)}},[]),e};var Ie=h(()=>{Zo();Rs();xe();I=Qo(),Qn=new Set;I.onReady((e)=>{Qe=e,es(e,document.documentElement);for(let t of Qn)t(e)});I.onItem((e)=>{if(!Qe||Qe.item===e)return;Qe={...Qe,item:e};for(let t of Qn)t(Qe)})});var Vc=(e,t)=>JSON.stringify({query:e,variables:t});var me,H=async(e,t)=>{let n;try{n=await I.request({method:"POST",path:"/graphql",body:Vc(e,t)})}catch(o){if(o instanceof A){if(o.code==="DISCONNECTED"||o.code==="NO_INTEGRATION")throw new me("disconnected","Linear is not connected.");throw new me("network",o.message||"Could not reach Linear.")}throw new me("network",o instanceof Error?o.message:"Could not reach Linear.")}let r;try{r=JSON.parse(n.body)}catch{throw new me("network",`Linear answered with status ${n.status}.`)}if(n.status===401)throw new me("disconnected","Linear sign-in expired.");if(r.errors?.length){let o=r.errors[0],s=o.extensions?.code==="RATELIMITED"||o.extensions?.type==="ratelimited";throw new me(s?"rate-limited":"graphql",o.message)}if(!r.data)throw new me("graphql","Linear returned no data.");return r.data};var Ce=h(()=>{Zo();Ie();me=class me extends Error{kind;constructor(e,t){super(t);this.kind=e}}});var Zn=`
  query Viewer {
    viewer { id name displayName avatarUrl avatarBackgroundColor email organization { id name urlKey } teams(first: 50) { nodes { id } } }
  }
`,Kc=`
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
`,qc=`
  query WorkflowStates($after: String) {
    workflowStates(first: 250, after: $after) {
      nodes { id name type color position team { id } }
      pageInfo { hasNextPage endCursor }
    }
  }
`,zc=`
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
`,Yc=`
  query ProjectMilestones($projectId: String!) {
    project(id: $projectId) {
      id
      projectMilestones(first: 250) { nodes { id name sortOrder } }
    }
  }
`,Fe=`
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
`,Jc=`
  query StatusCounts($filter: IssueFilter, $after: String) {
    issues(first: 250, after: $after, filter: $filter) {
      nodes { state { id name type color position } team { id } }
      pageInfo { hasNextPage endCursor }
    }
  }
`,Qc=`
  query StatusMine($filter: IssueFilter) {
    issues(first: 50, filter: $filter) {
      nodes { id identifier title url priority updatedAt state { id name type color position } team { id key } project { id name } }
      pageInfo { hasNextPage endCursor }
    }
  }
`,zt=(e)=>`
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
`,Is=`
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
`,Zc=`
  query RepoAttachments($url: String!) {
    attachments(first: 100, filter: { url: { contains: $url } }) {
      nodes { url issue { id identifier team { id } project { id } } }
    }
  }
`,el=`
  query SearchProjects($term: String!) {
    searchProjects(term: $term, first: 20) { nodes { 
  id name slugId url icon color health progress startDate targetDate updatedAt
  status { id name type color }
  lead { id name displayName avatarUrl avatarBackgroundColor }
  teams(first: 10) { nodes { id key name } }
 } }
  }
`,tl=`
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
`,Yt=`
  mutation IssueRelationCreate($input: IssueRelationCreateInput!) {
    issueRelationCreate(input: $input) { success }
  }
`,nl=`
  mutation DocumentCreate($input: DocumentCreateInput!) {
    documentCreate(input: $input) { success document { id title url updatedAt } }
  }
`,rl=`
  mutation DocumentUpdate($id: String!, $input: DocumentUpdateInput!) {
    documentUpdate(id: $id, input: $input) { success document { id title url updatedAt } }
  }
`,ol=`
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
`,sl=`
  mutation CommentCreate($input: CommentCreateInput!) {
    commentCreate(input: $input) { success comment { id body createdAt url user { id name displayName avatarUrl avatarBackgroundColor } } }
  }
`,il=(e)=>`
  mutation NotificationsMarkRead($readAt: DateTime!) {
    ${e.map((t,n)=>`n${n}: notificationUpdate(id: ${JSON.stringify(t)}, input: { readAt: $readAt }) { success }`).join(`
    `)}
  }
`,YO;var Ue=h(()=>{YO={VIEWER:`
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
`,ISSUES_BY_IDENTIFIER:zt(["ENG-1","ENG-2"]),ISSUES_BY_KEYS:`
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
`,NOTIFICATIONS_MARK_READ:il(["n1","n2"])}});var we=(e)=>{let t=e instanceof Error?e.message:String(e);if(e instanceof me&&e.kind==="disconnected")return"Linear is not connected. Connect it in OpenChamber, then try again.";if(e instanceof me&&e.kind==="rate-limited")return"Linear is limiting requests. Wait a minute, then try again.";if(/scope|permission|forbidden|not authori[sz]ed|access denied/i.test(t))return"Linear refused the change: this connection can read but not write. Reconnect Linear in OpenChamber's settings and allow write access.";return t||"Linear did not save the change."},Ap=(e)=>typeof e==="object"&&e!==null&&Array.isArray(e.issues),al=(e,t)=>Ui((n,r)=>{if((n.startsWith("issues:")||n.startsWith("view-issues:"))&&Ap(r)&&r.issues.some((o)=>o.id===e)){let{description:o,...s}=t;return{...r,issues:r.issues.map((i)=>i.id===e?{...i,...s}:i)}}if(n.startsWith("block:")&&r instanceof Map){let o=!1,s=new Map;for(let[i,a]of r)if(a.id!==e)s.set(i,a);else{let{description:c,...u}=t;s.set(i,{...a,...u}),o=!0}return o?s:r}if(n.startsWith("child-issues:")&&r instanceof Map){let o=!1,s=new Map;for(let[i,a]of r){if(!a.some((l)=>l.id===e)){s.set(i,a);continue}let{description:c,...u}=t;s.set(i,a.map((l)=>l.id===e?{...l,...u}:l)),o=!0}return o?s:r}if(n.startsWith("issue:")&&typeof r==="object"&&r!==null&&r.id===e){let{team:o,...s}=t;return{...r,...s}}return r}),Rp=(e)=>{if(!e.issueUpdate.success||!e.issueUpdate.issue)throw new me("graphql","Linear did not save the change.");return e.issueUpdate.issue},er,Ip=(e,t)=>{let r=(er.get(e)??Promise.resolve()).then(t,t),o=r.then(()=>{return},()=>{return});return er.set(e,o),o.then(()=>{if(er.get(e)===o)er.delete(e)}),r},St=async(e,t)=>{let n=al(e.id,t.patch);try{let r=await Ip(e.id,async()=>Rp(await H(tl,{id:e.id,input:t.input})));if("projectMilestoneId"in t.input&&(r.projectMilestone?.id??null)!==(t.input.projectMilestoneId??null))throw new me("graphql",`Linear did not keep that milestone on ${e.identifier}. It may belong to another project, or the issue's project does not take milestones.`);al(e.id,{...r,...t.patch});let o=(s)=>setTimeout(s,1200);if(o(()=>At(`issue:${e.identifier}`)),"stateId"in t.input)X("children:");if("projectMilestoneId"in t.input||"projectId"in t.input){let s=()=>{X("issues:"),X("view-issues:"),X("milestone-counts:")};s(),o(s)}if("parentId"in t.input)X("issues:"),X("view-issues:"),X("children:");if(["releaseIds","addedReleaseIds","removedReleaseIds"].some((s)=>(s in t.input)))X("extras:"),X("issue-releases:");return r}catch(r){throw n(),r}},cl=async(e)=>{let t=await H(ol,{input:e});if(!t.issueCreate.success||!t.issueCreate.issue)throw new me("graphql","Linear did not create the issue.");if(X("issues:"),X("view-issues:"),"parentId"in e)X("children:");return t.issueCreate.issue},ll=async(e,t)=>{let n=await H(nl,{input:{issueId:e.id,...t}});if(!n.documentCreate.success)throw new me("graphql","Linear did not create the document.");return At(`issue:${e.identifier}`),n.documentCreate.document},dl=async(e,t,n)=>{let r=await H(rl,{id:t,input:n});if(!r.documentUpdate.success)throw new me("graphql","Linear did not update the document.");return At(`issue:${e.identifier}`),At(`document:${t}`),r.documentUpdate.document},ul=async(e,t)=>{if(!(await H(sl,{input:{issueId:e.id,body:t}})).commentCreate.success)throw new me("graphql","Linear did not save the comment.");At(`issue:${e.identifier}`)};var Ze=h(()=>{Le();Ce();Ue();er=new Map});var gl=()=>{};var bp="plan",kp=(e)=>{if(typeof e!=="object"||e===null)return!1;let t=e;return["id","directory","sessionDirectory","sessionId","identifier","sessionTitle"].every((n)=>typeof t[n]==="string")&&typeof t.createdAt==="number"},Tl=(e)=>Array.isArray(e?.handoffs)?e.handoffs.filter(kp):[],hl=(e,t)=>{if(t&&(t.archivedAt!==null||t.activity==="running"||t.activity==="retrying"))return!1;return e.plan||t?.agent===bp},Cp,wp=1e5,yl=(e)=>e.replace(/^\s*#[ \t]+[^\n]*\n+/,""),Al=(e,t,n)=>{let r=yl(t.trim()).trim(),o=n?`${r}

**Full plan:** [Read the full plan document](${n})`:r,s=(e??"").replace(Cp,"").trimEnd(),i=`---
## Plan

${o}`,a=s?`${s}

${i}`:i;return a.length>wp?null:a},rr=6500,Rl=(e)=>e.length>rr,Pp=(e)=>{if(e.length<=rr)return e;let t=e.slice(0,rr-1),n=t.lastIndexOf(`

`),r=t.lastIndexOf(" "),o=n>rr/2?n:r;return`${t.slice(0,o>0?o:t.length).trimEnd()}…`},Il=(e)=>Pp(yl(e.trim()).trim()),Jt=(e)=>`${e.id}@${e.createdAt}`,or="The last reply in that session is not a plan. Ask the session to repeat the final plan in full, then try again.";var Qt=h(()=>{gl();Cp=/\n*(?:^|\n)---\n+(?:## Plan|\*\*Plan from OpenChamber session:[^\n]*)\n[\s\S]*$/});var Yx,Mp=(e,t)=>typeof e==="string"?e.replace(/\s+/g," ").trim().slice(0,t):"",sr=(e,t)=>{if(e===null||t.length===0)return null;let n=t[0];for(let r of t)if(Math.abs(r-e)<Math.abs(n-e)||Math.abs(r-e)===Math.abs(n-e)&&r>n)n=r;return n},Ol=(e,t,n)=>[e.description,e.repository?`Target repository: \`${e.repository}\``:"",e.acceptance?`## Acceptance criteria

${e.acceptance}`:"",`Split out of ${t} by the plan in "${Mp(n,120)}". Created by Linear+.`].filter(Boolean).join(`

---

`),xl=120000,ir=(e)=>{if(typeof e!=="object"||e===null)return!1;let t=e;return["sessionId","identifier","directory","sessionTitle","state"].every((n)=>typeof t[n]==="string")&&typeof t.extras==="object"&&t.extras!==null&&Array.isArray(t.extras.issues)},ar=(e,t=Date.now())=>e.extras.issues.length>0&&(e.state==="pending"||e.state==="failed"||e.state==="claimed"&&t-(e.claimedAt??0)>120000),cr=(e,t)=>{let n=[];if(e.estimateSet!==void 0&&e.estimateSet!==null)n.push(`set the estimate of ${e.identifier} to ${t(e.estimateSet)}`);let r=e.created??[];if(r.length)n.push(`created ${r.length===1?r[0]:`${r.slice(0,-1).join(", ")} and ${r.at(-1)}`} for ${e.identifier}`);return n.length?n.join("; "):`nothing to change on ${e.identifier}`};var st=h(()=>{Yx=new RegExp("```linear-plan[^\\n]*\\n([\\s\\S]*?)```","g")});var Qx,bl=(e)=>{if(typeof e!=="object"||e===null)return!1;let t=e;return(t.recommendation==="workflow"||t.recommendation==="single"||t.recommendation==="lead")&&typeof t.reason==="string"&&Array.isArray(t.units)&&t.units.every((n)=>typeof n==="string")};var kl=h(()=>{Qx=new RegExp("```linear-workflow[^\\n]*\\n([\\s\\S]*?)```","g")});var Zt=(e,t=new Date)=>{if(!e)return"";let n=/^\d{4}-\d{2}-\d{2}$/.test(e)?new Date(`${e}T00:00:00`):new Date(e);if(Number.isNaN(n.getTime()))return"";let r=n.getFullYear()===t.getFullYear();return n.toLocaleDateString("en-US",{month:"short",day:"numeric",...r?{}:{year:"numeric"}})},Cl=(e,t=new Date)=>{if(!e)return null;let n=new Date(/^\d{4}-\d{2}-\d{2}$/.test(e)?`${e}T00:00:00`:e);if(Number.isNaN(n.getTime()))return null;let r=new Date(t.getFullYear(),t.getMonth(),t.getDate()).getTime();return Math.round((n.getTime()-r)/86400000)},en=(e)=>`${Math.floor(Math.max(0,Math.min(1,e))*100)}%`,lr,dr,vp,ur=(e,t)=>{if(e===null||e===void 0||t==="notUsed")return null;if(t==="tShirt")return vp[e]??String(e);return String(e)};var Tt=h(()=>{lr={onTrack:"On track",atRisk:"At risk",offTrack:"Off track"},dr={onTrack:"success",atRisk:"warning",offTrack:"error"},vp={0:"0",1:"XS",2:"S",3:"M",5:"L",8:"XL",13:"XXL",21:"XXXL"}});var pr=h(()=>{Tt()});var fr=(e)=>e===0?5:e;var Os=()=>{};var wl,Pl=(e,t)=>wl.indexOf(e.type)-wl.indexOf(t.type)||e.position-t.position,xs=(e)=>`${e.type}|${e.name}`,Ml;var mr=h(()=>{Os();wl=["triage","backlog","unstarted","started","completed","canceled","duplicate"],Ml=["No priority","Urgent","High","Medium","Low"]});var Up=(e)=>[...e??[]].sort(Pl),Np=(e,t,n=e)=>{let r=t?.trim().toLowerCase();return(r?n.find((o)=>o.name.trim().toLowerCase()===r):void 0)??e.find((o)=>/^in progress$/i.test(o.name.trim()))??e.find((o)=>/progress|doing|working|development|started/i.test(o.name))??e.find((o)=>!/block|hold|pause|wait|stuck/i.test(o.name))??e[0]??null},vl=(e)=>/plan/i.test(e.name),Lp=(e)=>Up(e).filter((t)=>t.type==="started"&&!vl(t)),Ul=(e,t,n)=>{if(["completed","canceled","duplicate"].includes(e.state.type))return null;if(e.state.type==="started"&&!vl(e.state))return null;return Np(Lp(t),n)},Dp,$p=(e)=>{let t=e?Dp[e.issueEstimationType]:void 0;if(!t)return[];return[...e.issueEstimationAllowZero?[0]:[],...t.base,...e.issueEstimationExtended?t.extended:[]]},_r=(e)=>$p({issueEstimationType:e.issueEstimationType??"notUsed",issueEstimationAllowZero:e.issueEstimationAllowZero??!1,issueEstimationExtended:e.issueEstimationExtended??!1});var Er=h(()=>{mr();Dp={exponential:{base:[1,2,4,8,16],extended:[32,64]},fibonacci:{base:[1,2,3,5,8],extended:[13,21]},linear:{base:[1,2,3,4,5],extended:[6,7]},tShirt:{base:[1,2,3,5,8],extended:[13,21]}}});var bs=(e)=>{let t=new Map;for(let n of e){let[r,o]=n.split("-"),s=t.get(r)??[];s.push(Number(o)),t.set(r,s)}return{or:[...t].map(([n,r])=>({and:[{team:{key:{eqIgnoreCase:n}}},{number:{in:r}}]}))}};var ks=()=>{};var Sr,Gp=(e)=>{let t=2166136261;for(let n=0;n<e.length;n+=1)t^=e.charCodeAt(n),t=Math.imul(t,16777619)>>>0;return t.toString(36)},tn=(e)=>e.replace(/\/+$/,""),rn=(e)=>tn(e).split("/").pop()??"",Hp=(e)=>e?.match(/^ref:\s*refs\/heads\/(.+?)\s*$/m)?.[1]||null,Bp=(e)=>{let t=e.trim().replace(/\.git$/,"").replace(/\/+$/,""),n=t.match(/^[^@/\s]+@([^:/\s]+):(?!\d+\/)(.+)$/);if(n)return{host:n[1].toLowerCase(),path:n[2]};let r=t.match(/^[a-z+]+:\/\/(?:[^@/]+@)?([^:/]+)(?::\d+)?\/(.+)$/i);if(r)return{host:r[1].toLowerCase(),path:r[2]};return null},Xp=(e)=>{if(!e)return null;let t=e.match(/\[remote "origin"\][^[]*?^\s*url\s*=\s*(\S+)/m)?.[1],n=e.match(/^\s*url\s*=\s*(\S+)/m)?.[1],r=t??n;return r?Bp(r):null},Cs=(e)=>{let t=e.match(/^https?:\/\/([^/]+)\/(.+?)\/-\/merge_requests\/\d+/i);if(t)return{host:t[1].toLowerCase(),path:t[2]};let n=e.match(/^https?:\/\/([^/]+)\/([^/]+\/[^/]+)\/pull\/\d+/i);if(n)return{host:n[1].toLowerCase(),path:n[2]};return null},jp,Gl=async(e,t)=>{let n=tn(t),r=(await e.listProjects().catch(()=>{return}))?.projects??[],o=r.find((E)=>tn(E.directory)===n)??null,s=null;for(let E of o?[o]:r){let S=((await e.listWorktrees(E.id).catch(()=>{return}))?.worktrees??[]).find((x)=>tn(x.directory)===n);if(S){o=E,s=S.branch||null;break}}if(!s)s=Hp(await e.readFile(".git/HEAD"));let i=o?`p:${o.id}`:`d:${Gp(n)}`,c=[...o?(await e.listSessions(o.id).catch(()=>{return}))?.sessions??[]:[]].sort((E,p)=>p.updatedAt-E.updatedAt),u=[],l=null;for(let E of c){for(let p of E.links??[]){let S=p.url.match(jp)?.[1]?.toUpperCase();if(S&&!u.includes(S))u.push(S);if(!l&&p.kind==="change")l=Cs(p.url)}for(let p of E.items){let S=p.data,x=typeof S?.identifier==="string"?S.identifier.toUpperCase():null;if(x&&!u.includes(x))u.push(x)}}let m=Xp(await e.readFile(".git/config"));if(m)await e.setRepo(i,m).catch(()=>{return});else m=await e.getRepo(i).catch(()=>null)??l;return{key:i,ocProjectId:o?.id??null,projectDirectory:o?tn(o.directory):n,directory:n,branch:s,repo:m,linkedIssues:u.slice(0,20)}},Hl=(e,t)=>{let n=[];for(let r of e.matchAll(/(?:^|[^A-Za-z0-9])([A-Za-z][A-Za-z0-9]{0,6})-(\d+)(?![A-Za-z0-9])/g)){let o=r[1].toUpperCase(),s=`${o}-${r[2]}`;if(t.has(o)&&!n.includes(s))n.push(s)}return n},nn=(e)=>e.toLowerCase().replace(/[^a-z0-9]/g,""),Nl,Fp=(e)=>{let t=[],n=(i,a,c)=>{if(nn(i).length>=2&&!t.some((u)=>nn(u.text)===nn(i)))t.push({text:i,weight:a,label:c})},r=rn(e.projectDirectory),o=e.repo?rn(e.repo.path):"";if(n(r,1,`folder name "${r}"`),o)n(o,1,`repository "${o}"`);for(let i of[r,o].join("-").split(/[-_.\s]+/))if(i.length>=2&&!Nl.has(i.toLowerCase()))n(i,0.8,`the word "${i}" in the repository name`);let s=e.repo?e.repo.path.split("/").slice(0,-1).reverse():[];for(let i of s)if(!Nl.has(i.toLowerCase()))n(i,0.7,`repository group "${i}"`);return t},Wp=(e,t)=>{let n=nn(e),r=nn(t);if(n.length<3||r.length<3)return 0;if(n===r)return 3;if(n.startsWith(r)||r.startsWith(n))return 2;if(n.includes(r)||r.includes(n))return 1;return 0},Ll=(e,t,n=1.4)=>{let r=null;for(let o of t)for(let s of e){let i=Wp(o.name,s.text)*s.weight;if(o.key&&o.key.toLowerCase()===s.text.toLowerCase()&&o.key.length>=2)i=Math.max(i,2.5*s.weight);if(i>=n&&(!r||i>r.score))r={item:o,score:i,label:s.label}}return r},Vp=(e)=>e.status.type!=="completed"&&e.status.type!=="canceled",Kp=(e,t)=>{if(e.directory===e.projectDirectory)return null;let n=rn(e.directory),r=rn(e.projectDirectory),o=r&&n.toLowerCase().startsWith(`${r.toLowerCase()}-`)?n.slice(r.length+1):n,s=Hl(o,t)[0];return s&&o.toUpperCase().startsWith(s)?s:null},qp=async(e,t,n)=>{let r=t.branch?Hl(t.branch,n).slice(0,3):[],o=Kp(t,n),s=t.linkedIssues.slice(0,1),i=[...new Set([...r,...o?[o]:[],...s])];if(!i.length)return null;let a=await e.issuesByIdentifier(i).catch(()=>[]);for(let c of i){let u=a.find((l)=>l.identifier===c);if(u)return{identifier:u.identifier,title:u.title,url:u.url,teamKey:u.team.key,projectName:u.project?.name??null,from:r.includes(c)?"branch":c===o?"worktree":"session"}}return null},Dl=(...e)=>e.flatMap((t)=>Array.isArray(t)?t:t===void 0?[]:[t]).filter((t)=>typeof t==="string"),$l=(e)=>[...new Set(e)],zp=async(e,t,n)=>{let r;try{r=JSON.parse(t)}catch{return null}let o=Dl(r.teams,r.team).map((i)=>n.find((a)=>a.id===i||a.key.toLowerCase()===i.toLowerCase())?.id).filter((i)=>Boolean(i)),s=[];for(let i of Dl(r.projects,r.project)){let a=i.trim(),c=a.match(/linear\.app\/[^/]+\/project\/([^/?#]+)/i)?.[1]?.split("-").pop(),l=(await e.projectsByIds([c??a]).catch(()=>[]))[0]??(await e.searchProjects(a).catch(()=>[])).find((m)=>m.name.toLowerCase()===a.toLowerCase());if(l)s.push(l.id)}return o.length||s.length?{teamIds:$l(o),projectIds:$l(s)}:null},Bl=async(e,t,n)=>{let r=new Set(n.map((m)=>m.key.toUpperCase())),o=await qp(e,t,r),s=(m)=>({...m,work:o}),i=await e.getMapping(t.key);if(i&&(i.linearProjectIds.length||i.teamIds.length))return s({source:"mapping",inferred:!1,evidence:"saved for this folder",teamIds:i.teamIds,projectIds:i.linearProjectIds,mapping:i});let a=await e.readFile(".linear.json");if(a){let m=await zp(e,a,n);if(m)return s({source:"config",inferred:!1,evidence:".linear.json",...m,mapping:null})}if(t.repo){let m=await e.repoAttachments(`${t.repo.host}/${t.repo.path}/`).catch(()=>[]),E=new Map;for(let x of m)if(x.issue)E.set(x.issue.id,{team:x.issue.team.id,project:x.issue.project?.id??null});let p=new Map;for(let{team:x}of E.values())p.set(x,(p.get(x)??0)+1);let S=[...p.entries()].sort((x,O)=>O[1]-x[1])[0];if(S&&S[1]>=3){let x=new Map;for(let{team:R,project:w}of E.values())if(R===S[0]&&w)x.set(w,(x.get(w)??0)+1);let O=[...x.entries()].sort((R,w)=>w[1]-R[1])[0],T=O&&O[1]>=3&&O[1]/S[1]>=0.6?[O[0]]:[];return s({source:"repo",inferred:!0,evidence:`${S[1]} issues with merge requests in ${rn(t.repo.path)}`,teamIds:[S[0]],projectIds:T,mapping:null})}}let c=Fp(t),u=Ll(c,n);if(u)return s({source:"name",inferred:!0,evidence:u.label,teamIds:[u.item.id],projectIds:[],mapping:null});let l=c[0]?.text;if(l){let m=(await e.searchProjects(l).catch(()=>[])).filter(Vp),E=Ll(c,m,2);if(E)return s({source:"name",inferred:!0,evidence:E.label,teamIds:[],projectIds:[E.item.id],mapping:null})}return s({source:"none",inferred:!1,evidence:"",teamIds:[],projectIds:[],mapping:null})};var ws=h(()=>{Sr={source:"none",inferred:!1,evidence:"",teamIds:[],projectIds:[],mapping:null,work:null},jp=/linear\.app\/[^/\s]+\/issue\/([A-Za-z][A-Za-z0-9]{0,6}-\d+)/i,Nl=new Set(["api","app","apps","web","ui","service","services","svc","server","client","helm","chart","charts","terraform","tf","infra","argo","deploy","config","lib","libs","sdk","core","backend","frontend","mobile","ios","android","worker","shared","common","util","utils","tools","tool","kit","test","tests","docs","demo","example","examples","sandbox","extension","extensions"])});var Yp,Jp,Ps=(e)=>{let t=Cs(e);if(t)return t;try{let n=new URL(e),r=n.hostname.toLowerCase(),o=n.pathname.replace(/^\/+|\/+$/g,"").replace(/\.git$/,"");if(/^api\/v\d+\/projects\/\d+/i.test(o)||/\/packages\//i.test(o)||/[()\[\]{}<>]/.test(o))return null;if(r==="gitlab.com"){let s=o.indexOf("/-/");if(s>=0)o=o.slice(0,s);return o.split("/").length>=2?{host:r,path:o}:null}if(r==="github.com"){let s=o.split("/");return s.length>=2?{host:r,path:s.slice(0,2).join("/")}:null}}catch{return null}return null},gr=(e)=>`${e.host}/${e.path}`,Qp=(e)=>{let t=new Map;for(let n of e.attachments?.nodes??[]){let r=Ps(n.url);if(r)t.set(gr(r),r)}return[...t.values()]},Zp=(e,t)=>{let n=[];for(let r of e.matchAll(Yp)){let o=r[1].toUpperCase();if(o!==t.toUpperCase()&&!n.includes(o))n.push(o);if(n.length>=25)break}return n},Ms=async(e,t)=>{if(Jp.test(e))return e;let n=Zp(e,t.identifier);if(!n.length)return e;let r=await H(Is,{filter:bs(n)}),o=new Map;for(let u of[...t.links?.nodes??[],...t.attachments?.nodes??[]]){let l=Ps(u.url);if(l)o.set(gr(l),l)}let s=n.flatMap((u)=>{let l=r.issues.nodes.find((E)=>E.identifier.toUpperCase()===u);if(!l)return[];let m=Qp(l).filter((E)=>!o.has(gr(E)));return m.length?[{issue:l,repositories:m}]:[]});if(!s.length)return e;let i=["## Related repositories","",...s.map(({issue:u,repositories:l})=>`- [${u.identifier}](${u.url}): ${l.map((m)=>`\`${gr(m)}\``).join(", ")}`)].join(`
`),a=e.trim(),c=a.indexOf(`
`);if(/^#[ \t]+/.test(a)&&c>0)return`${a.slice(0,c)}

${i}

${a.slice(c).trimStart()}`;return`${i}

${a}`};var vs=h(()=>{ks();ws();Ce();Ue();Yp=/(?:^|[^A-Za-z0-9])([A-Za-z][A-Za-z0-9]{0,6}-\d{1,9})(?![A-Za-z0-9])/g,Jp=/^## Related repositories$/m});var jl=h(()=>{ks();pr();Ce();vs();Ue()});var ht=async(e)=>{try{let t=await I.storage.get(e);return t===void 0||t===null?null:t}catch{return null}},Us=async(e,t)=>{try{return await I.storage.set(e,t),!0}catch{return!1}},Wl=(e)=>typeof e==="object"&&e!==null&&Array.isArray(e.linearProjectIds)&&Array.isArray(e.teamIds),Vl=async(e)=>{let t=await ht(`map:${e}`);return Wl(t)?t:null},Tr=async(e,t)=>{let n=await Us(`map:${e}`,t);return await Ls(),n},Kl=async(e)=>{try{await I.storage.delete(`map:${e}`)}catch{}Ls()},Ns=async(e)=>{let t=await ht(`repo:${e}`);return t&&typeof t.host==="string"&&typeof t.path==="string"?t:null},ql=async(e,t)=>{let n=await Ns(e);if(n?.host!==t.host||n.path!==t.path)await Us(`repo:${e}`,t)},zl=async()=>await ht("pref:start-moves")!==!1,Yl=async()=>await ht("pref:assign-me")===!0,Jl=async(e)=>{let t=await ht(`pref:start-state:${e}`);return typeof t==="string"?t:null},Ql=(e,t)=>Us(`pref:start-state:${e}`,t),ef,tf=async()=>{let e=await ht("pref:agents"),t={};for(let n of ef){let r=e?.[n];if(typeof r==="string"&&r.trim())t[n]=r.trim()}if(e?.reviewMode==="mr"||e?.reviewMode==="auto")t.reviewMode=e.reviewMode;if(e?.finishComments==="draft")t.finishComments="draft";if(e?.postPlan===!0)t.postPlan=!0;return t},Ls=async(e={})=>{let t=[];try{t=await I.storage.keys()??[]}catch{return}let n={};for(let s of t.filter((i)=>i.startsWith("map:"))){let i=await ht(s);if(Wl(i)&&i.directory)n[i.directory]=i}let r=await tf(),o=Object.keys(r).length>0;if(e.allowEmpty===!1&&Object.keys(n).length===0&&!o)return;await Te(I,"PUT","/config",{body:o?{directories:n,defaults:r}:{directories:n},name:"Linear+"})},Fl=!1,Zl=async()=>{if(Fl)return;Fl=!0,await Ls({allowEmpty:!1})};var wt=h(()=>{Pe();Ie();ef=["planAgent","planModel","planEffort","buildAgent","buildModel","buildEffort","aiReviewers"]});var ed=h(()=>{Pe();Ie()});var Ds=(e)=>e.replace(/\/+$/,""),td=async(e)=>{if(!e)return null;try{let t=Ds(e),n=(await I.listProjects())?.projects??[],r=n.find((o)=>Ds(o.directory)===t);if(r)return r;for(let o of n)if(((await I.listWorktrees(o.id))?.worktrees??[]).some((i)=>Ds(i.directory)===t))return o}catch{}return null},nd=async(e)=>{try{await I.openSession(e)}catch{}};var $s=h(()=>{Pe();Ie();pr();et();Tt();Er();st();jl();Le();wt();Ze();ed()});var rd=async(e)=>{let t=await Te(I,"GET","/handoffs",{query:{directory:e},name:"Linear+"});if(t.ok===!1)return[];let n=Tl(t);if(!n.length)return n;let r=[];try{let o=await td(e);if(o)r=(await I.listSessions(o.id))?.sessions??[]}catch{}return n.filter((o)=>hl(o,r.find((s)=>s.id===o.sessionId)))},od=async(e)=>(await Te(I,"POST","/handoffs",{body:{id:e,action:"dismiss"},name:"Linear+"})).ok!==!1,sd=async(e)=>{let t=await Te(I,"POST","/handoff",{body:{sessionId:e.source.sessionId,sessionDirectory:e.source.directory,sessionTitle:e.source.title,identifier:e.identifier,issueTitle:e.issueTitle,...e.force?{force:!0}:{},...e.model?{model:e.model}:{},...e.variant?{variant:e.variant}:{},...e.planText?{planText:e.planText}:{}},name:"Linear+"});if(t.ok===!1||typeof t.sessionId!=="string")throw Error(t.error??"The Linear+ service did not start the build.");return{sessionId:t.sessionId,directory:typeof t.directory==="string"?t.directory:e.source.directory}},on=async(e)=>{let t=await Te(I,"POST","/handoff",{body:{mode:"preview",sessionId:e.source.sessionId,sessionDirectory:e.source.directory,identifier:e.identifier,...e.planText?{planText:e.planText}:{}},name:"Linear+"});if(t.ok===!1||typeof t.plan!=="string")throw Error(t.error??"The Linear+ service could not read the plan.");return{plan:t.plan,postPlan:t.postPlan===!0,earlier:t.earlier===!0,isPlan:t.isPlan!==!1,lead:t.lead===!0,workflow:bl(t.workflow)?t.workflow:null}},id=async(e)=>{let t=await Te(I,"GET","/handoffs",{query:{directory:e},name:"Linear+"}),n=t.ok===!1?[]:t.extras;return Array.isArray(n)?n.filter(ir):[]},Pt=async(e)=>{let t=await Te(I,"GET","/extras",{query:{sessionId:e},name:"Linear+"});return t.ok!==!1&&ir(t.extras)?t.extras:null},it=async(e)=>{let t=await Te(I,"POST","/handoffs",{body:e,name:"Linear+"});if(t.ok===!1)return null;if(e.action==="claim-extras"&&t.claimed!==!0)return null;return ir(t.state)?t.state:null};var et=h(()=>{Pe();Qt();Ie();st();kl();$s()});var Gs,ld=async(e,t)=>{if(t===null)return null;let n=(await H(Fe,{id:e})).issue,r=(s)=>ur(s,n.team.issueEstimationType)??String(s),o=n.estimate===null?sr(t,_r(n.team)):null;if(o===null)return{estimateSet:null,label:r};return await St(n,{input:{estimate:o},patch:{estimate:o}}),{estimateSet:o,label:r}},Mt=async(e,t,n={})=>{if(Gs.has(e.sessionId))return null;Gs.add(e.sessionId);try{let r=await it({sessionId:e.sessionId,action:"claim-extras"});if(!r)return null;let o=r.estimateDone===!0,s=r.estimateSet??null,i=[...r.created??[]],a=(c)=>String(c);try{let c=(await H(Fe,{id:r.identifier})).issue,u=c.team.states.nodes.find((S)=>S.type==="backlog")??c.team.states.nodes.find((S)=>S.type==="unstarted"),l=_r(c.team);if(a=(S)=>ur(S,c.team.issueEstimationType)??String(S),!o){let S=c.estimate===null?sr(r.extras.estimate,l):null;if(S!==null)await St(c,{input:{estimate:S},patch:{estimate:S}}),s=S;o=!0}let E=await Yl().catch(()=>!1)?t??(await H(Zn).catch(()=>null))?.viewer.id??null:null;for(let S of r.extras.issues.slice(i.length)){let x=sr(S.estimate,l),O=await cl({teamId:c.team.id,title:S.title,description:Ol(S,c.identifier,r.sessionTitle),...u?{stateId:u.id}:{},...c.project?{projectId:c.project.id}:{},...c.project&&n.projectMilestoneId?{projectMilestoneId:n.projectMilestoneId}:{},...typeof n.priority==="number"?{priority:n.priority}:{},...S.relationship==="child"?{parentId:c.id}:{},...x!==null?{estimate:x}:{},...E?{assigneeId:E}:{}});if(i.push(O.identifier),S.relationship==="blocks")await H(Yt,{input:{issueId:O.id,relatedIssueId:c.id,type:"blocks"}});else if(S.relationship==="blockedBy")await H(Yt,{input:{issueId:c.id,relatedIssueId:O.id,type:"blocks"}});else if(S.relationship!=="child")await H(Yt,{input:{issueId:O.id,relatedIssueId:c.id,type:"related"}})}return{state:await it({sessionId:r.sessionId,action:"extras-done",estimateDone:o,estimateSet:s,created:i})??{...r,state:"done",estimateDone:o,estimateSet:s,created:i},label:a}}catch(c){let u=we(c);return{state:await it({sessionId:r.sessionId,action:"extras-failed",estimateDone:o,estimateSet:s,created:i,error:u})??{...r,state:"failed",estimateDone:o,estimateSet:s,created:i,error:u},label:a}}}finally{Gs.delete(e.sessionId)}};var hr=h(()=>{Ce();Tt();et();Er();st();Ue();wt();Ze();Gs=new Set});var of=5,yr=null,sf,dd=(e,t)=>{let n=sf.get(t);if(n!==void 0)return n;let r=yr?.statesByTeam.get(e)?.filter((s)=>s.type==="started")??[],o=r.findIndex((s)=>s.id===t);return o<0?0.5:(o+1)/(r.length+1)},vt=()=>yr?.viewer.id??null,af=async()=>{let e=new Map,t=null;for(let n=0;n<of;n+=1){let r=await H(qc,{after:t});for(let{team:o,...s}of r.workflowStates.nodes){let i=e.get(o.id)??[];i.push(s),e.set(o.id,i)}if(!r.workflowStates.pageInfo.hasNextPage)break;t=r.workflowStates.pageInfo.endCursor}for(let n of e.values())n.sort((r,o)=>r.position-o.position);return e},ud=async()=>{let[e,t,n]=await Promise.all([H(Zn).then((r)=>r.viewer),H(Kc).then((r)=>r.teams.nodes),af()]);return t.sort((r,o)=>r.name.localeCompare(o.name)),yr={viewer:e,teams:t,teamsById:new Map(t.map((r)=>[r.id,r])),myTeamIds:new Set(e.teams?.nodes.map((r)=>r.id)??[]),statesByTeam:n},yr},pd="workspace",Hs=(e=!1)=>Xe(pd,ud,e),fd=()=>be(pd,ud);var Ut=h(()=>{Le();Ce();Ue();sf=new Map});var Ar=(e,t)=>t.document?`Added a concise plan to ${e}, with the full plan in a linked document`:`Added the plan to ${e}`,Nt=async(e,t,n=!1,r)=>{let{plan:o,isPlan:s}=await on({source:t,identifier:e.identifier,...r?{planText:r}:{}});if(!s&&!n)throw Error(or);let i=(await H(Fe,{id:e.identifier})).issue,a=await Ms(o,i).catch(()=>o),c=`${e.identifier} plan: ${i.title}`.slice(0,200),u=i.documents?.nodes.find((p)=>i.description?.includes(p.url))??i.documents?.nodes.find((p)=>p.title===c),l=Rl(a)?await(u?dl(i,u.id,{title:c,content:a}):ll(i,{title:c,content:a})):null,m=l?Il(a):a,E=Al(i.description,m,l?.url);if(E===null)throw Error(`The description of ${e.identifier} would be too long with the plan in it.`);return await St(i,{input:{description:E},patch:{description:E}}),{document:l}},Bs=(e)=>({sessionId:e.sessionId,directory:e.sessionDirectory,title:e.sessionTitle,agent:null,inWorktree:!0,updatedAt:e.createdAt}),cf=async(e,t,n)=>{let r=!1,o=!1,s=n.planText;try{let m=s??(await on({source:t,identifier:e.identifier})).plan,E=await Ms(m,e);if(E!==m)s=E}catch{}if(n.post){let m=await Nt(e,t,n.force,s);r=!0,o=Boolean(m.document)}let i=await Pt(t.sessionId).catch(()=>null);if(i&&i.extras.issues.length===0&&(i.state==="pending"||i.state==="claimed"))await Mt(i,vt()).catch(()=>null);let a=await sd({source:t,identifier:e.identifier,issueTitle:e.title,force:n.force,...n.model?{model:n.model}:{},...n.variant?{variant:n.variant}:{},...s?{planText:s}:{}}),c=n.state??Ul(e,e.team.states.nodes,n.lastState),u=!1,l=null;if(n.move&&c)try{await St(e,{input:{stateId:c.id},patch:{state:c}}),u=!0}catch(m){l=we(m)}return{sessionId:a.sessionId,target:c,moved:u,moveError:l,posted:r,postedDocument:o}},md=async(e)=>{let t=(await H(Fe,{id:e.identifier})).issue,[n,r]=await Promise.all([zl().catch(()=>!0),Jl(t.team.id).catch(()=>null)]),o=await cf(t,Bs(e),{move:n,post:e.postPlan===!0,lastState:r});if(o.moved&&o.target)Ql(t.team.id,o.target.name).catch(()=>{return});return{...o,issue:t}};var Rr=h(()=>{Qt();et();hr();vs();Ut();Ce();Er();Ue();wt();Ze()});$t();xe();var uu=(e)=>{if(!e||typeof e!=="object")return!1;let t=Object.getPrototypeOf(e);return t===Object.prototype||t===null},Ci=(e)=>JSON.stringify(e,(t,n)=>typeof n==="function"?"[fn]":n),pu=(e,t)=>{let n=e;for(let r of t){if(n===null||n===void 0)return;n=n[r]}return n},qr=(e,t)=>{let n=(r,o)=>{if(typeof r==="function")return(...s)=>{let i=pu(t.current,o);return typeof i==="function"?i(...s):void 0};if(Array.isArray(r))return r.map((s,i)=>n(s,[...o,i]));if(uu(r))return Object.fromEntries(Object.entries(r).map(([s,i])=>[s,n(i,[...o,s])]));return r};return n(e,[])};$t();$t();var fu=Symbol.for("pv"),mu=0;function _(e,t,n,r,o,s){t||(t={});var i,a,c=t;if("ref"in c&&typeof e!="function")for(a in c={},t)a=="ref"?i=t[a]:c[a]=t[a];var u={type:e,props:c,key:n,ref:i,__k:null,__:null,__b:0,__e:null,__c:null,constructor:fu,__v:--mu,__i:-1,__u:0};return(o||s)&&(u.__source=o,u.__self=s),W.vnode&&W.vnode(u),u}var wi=(...e)=>e.filter(Boolean).join(" "),zr=({tone:e,class:t})=>_("span",{class:wi("sui-dot",`sui-dot--${e}`,t)},void 0,!1,void 0,this),Pi=({children:e,class:t})=>_("span",{class:wi("sui-chip",t),children:e},void 0,!1,void 0,this);var Mi=(e,t)=>{let n=Ne(null),r=Ne(null),o=Ne(t);o.current=t;let s=Ci(t),i=Ne(!1);J(()=>{if(!n.current)return;return r.current=e(n.current,qr(o.current,o)),i.current=!0,()=>{r.current?.dispose(),r.current=null,i.current=!1}},[]);let a=Ne(s);return J(()=>{if(!i.current||a.current===s)return;a.current=s,r.current?.update(qr(o.current,o))},[s]),n};Pe();xe();Le();Pe();xe();Pe();Ie();Ce();Ue();Ze();var Op=(e)=>{if(typeof e!=="object"||e===null)return!1;let t=e;return typeof t.id==="string"&&typeof t.identifier==="string"&&typeof t.body==="string"},xp=(e)=>Array.isArray(e?.drafts)?e.drafts.filter(Op):[],pl=async(e)=>{let t=await Te(I,"GET","/drafts",{query:{directory:e},name:"Linear+"});return t.ok===!1?[]:xp(t)},fl=async(e,t)=>{let n=await H(zt([e.identifier])),r=Object.values(n).find((o)=>o!==null);if(!r)throw Error(`${e.identifier} was not found in Linear.`);await ul(r,t),await Te(I,"POST","/drafts",{body:{id:e.id,action:"posted"},name:"Linear+"})},ml=async(e)=>(await Te(I,"POST","/drafts",{body:{id:e.id,action:"discard"},name:"Linear+"})).ok!==!1;Ie();Rs();var Oe=(e,t="inline-flex")=>(n)=>{let r=Mi(e,n);return _("span",{ref:r,style:{display:t}},void 0,!1,void 0,this)},_e=Oe(Ye),tr=Oe(zn),gt=Oe(ds,"block"),xx=Oe(us,"block"),bx=Oe(_s),kx=Oe(As),Cx=Oe(Es),nr=Oe(Ts),ot=Oe(hs,"block"),wx=Oe(gs,"block"),_l=Oe(ys,"block"),Px=Oe(Ss,"block"),Mx=Oe(ms),El=Oe(Yn),vx=Oe(Yn,"block"),Ux=Oe(zn,"block");Ze();var Sl=({draft:e,onDone:t})=>{let[n,r]=B(!1),[o,s]=B(e.body),[i,a]=B(null),c=async()=>{a("post");try{await fl(e,o),await F(I,"success",`Posted the summary on ${e.identifier}`),t()}catch(l){await F(I,"error",`Could not post on ${e.identifier}: ${we(l)}`),a(null)}},u=async()=>{if(a("discard"),await ml(e))t();else await F(I,"error","Could not discard the draft. Try again."),a(null)};return _("div",{class:"lin-status-draft","data-draft":e.id,children:[_("div",{class:"lin-status-line lin-status-line--wrap",role:"button",tabIndex:0,"aria-expanded":n,onClick:()=>r(!n),onKeyDown:(l)=>{if(l.key==="Enter")r(!n)},children:[_("span",{class:"lin-status-label",title:e.sessionTitle,children:["Summary ready for ",_("span",{class:"sui-mono lin-status-ref",children:e.identifier},void 0,!1,void 0,this)]},void 0,!0,void 0,this),_("span",{class:"lin-status-actions",onClick:(l)=>l.stopPropagation(),children:[_(_e,{label:"Post",size:"xs",loading:i==="post",disabled:i!==null||!o.trim(),onClick:()=>{c()}},void 0,!1,void 0,this),_(_e,{label:"Discard",variant:"ghost",size:"xs",loading:i==="discard",disabled:i!==null,onClick:()=>{u()}},void 0,!1,void 0,this)]},void 0,!0,void 0,this)]},void 0,!0,void 0,this),n&&_(gt,{value:o,onChange:s,multiline:!0,rows:5,disabled:i!==null},void 0,!1,void 0,this)]},void 0,!0,void 0,this)};Pe();xe();Le();et();Ie();var ad=({blockers:e,accepted:t,onChange:n,action:r})=>{if(e.length===0)return null;let o=[...new Set(e.map((i)=>i.identifier))],s=e.map((i)=>`${i.blockedIdentifier?`${i.blockedIdentifier} is blocked by `:""}${i.identifier}: ${i.title} (${i.state.name}).`).join(" ");return _(Se,{children:[_(ot,{tone:"warning",title:`Unresolved ${o.length===1?"blocking issue":"blocking issues"}: ${o.join(", ")}`,body:s},void 0,!1,void 0,this),_(El,{label:r,description:"Proceed even though these blocking issues are not done.",checked:t,onChange:n},void 0,!1,void 0,this)]},void 0,!0,void 0,this)};Ce();Ue();var nf=new Set(["completed","canceled","duplicate"]),rf=(e,t)=>e.inverseRelations.nodes.filter((n)=>n.type==="blocks"&&!nf.has(n.issue.state.type)).map((n)=>({...n.issue,...t?{blockedIdentifier:t}:{}})),cd=async(e)=>{let t=(await H(Fe,{id:e})).issue;return rf(t)};Pe();xe();Le();et();Qt();Ie();st();Rr();Pe();xe();Le();et();Ie();mr();Le();Ce();Ue();var _d={state:{type:{nin:["completed","canceled","duplicate"]}}};var Ir=(e,t,n=!1)=>{let r=[];if(e.length){let o=[...e].sort();r.push({team:n?{or:[{id:{in:o}},{ancestors:{some:{id:{in:o}}}}]}:{id:{in:o}}})}if(t.length)r.push({project:{id:{in:[...t].sort()}}});if(!r.length)return null;return r.length===1?r[0]:{or:r}},Xs=(...e)=>{let t=e.filter((n)=>Boolean(n));return t.length===1?t[0]:{and:t}},Or={assigned:{assignee:{isMe:{eq:!0}}},created:{creator:{isMe:{eq:!0}}},subscribed:{subscribers:{some:{isMe:{eq:!0}}}}};var Ed=(e)=>be(e?`issue:${e}`:null,async()=>(await H(Fe,{id:e})).issue);xe();var Sd=({title:e,onClose:t,footer:n,wide:r,children:o})=>{let s=Ne(null);return J(()=>{let i=(c)=>{if(c.key!=="Escape")return;c.stopPropagation(),t()};window.addEventListener("keydown",i,!0);let a=setTimeout(()=>s.current?.querySelector('input, textarea, [role="combobox"], button.oc-sdk-trigger')?.focus(),30);return()=>{window.removeEventListener("keydown",i,!0),clearTimeout(a)}},[]),_("div",{class:"lin-modal-backdrop",onMouseDown:(i)=>{if(i.target===i.currentTarget)t()},children:_("div",{ref:s,class:r?"lin-modal lin-modal--wide":"lin-modal",role:"dialog","aria-modal":"true","aria-label":e,children:[_("h2",{class:"lin-modal-title",children:e},void 0,!1,void 0,this),_("div",{class:"lin-modal-body",children:o},void 0,!1,void 0,this),n&&_("div",{class:"lin-modal-foot",children:n},void 0,!1,void 0,this)]},void 0,!0,void 0,this)},void 0,!1,void 0,this)};hr();st();xe();Le();Ce();Ue();Le();Ce();Ue();var gd=new Map,Td=(e)=>{for(let t of e)gd.set(t.id,t);return e},hd=(e)=>gd.get(e);var xr=async(e)=>{if(!e.length)return[];let t=await H(zc,{after:null,filter:{id:{in:[...e].sort()}}});return Td(t.projects.nodes)},yd=async(e)=>{let t=await H(el,{term:e});return Td(t.searchProjects.nodes)};var br=(e)=>{let t=e.length?`projects:${[...e].sort().join(",")}`:null;return be(t,()=>xr(e))};var Ad=(e)=>be(e?`project-milestones:${e}`:null,async()=>[...(await H(Yc,{projectId:e})).project.projectMilestones.nodes].sort((n,r)=>n.sortOrder-r.sortOrder));Rr();Ze();var lf=[{id:"child",label:"Child of the planned issue"},{id:"blocks",label:"Blocks the planned issue"},{id:"blockedBy",label:"Blocked by the planned issue"},{id:"related",label:"Related follow-up"}],df=(e,t,n)=>`${e} ${e===1?t:n}`,uf=(e)=>e.charAt(0).toUpperCase()+e.slice(1),js="__none__",kr=({state:e,viewerId:t,onClose:n,onCreated:r,combined:o,buildGate:s,inline:i})=>{let[a,c]=B(e),[u,l]=B(e.extras.issues.map((j)=>({...j,relationship:j.relationship??"related"}))),[m,E]=B(!1),[p,S]=B(null),[x,O]=B(null),[T,R]=B(null),w=Ed(e.identifier),L=w.data?.project?.id??null,ie=Ad(L),ce=ie.data??[],le=Boolean(L&&ce.length>0),Y=x??w.data?.projectMilestone?.id??js,P=le&&Y!==js?Y:null,Q=T??String(w.data?.priority??0),Ee=w.loading||Boolean(L&&ie.loading),b=a.state==="failed"||(a.created?.length??0)>0,y=s?`Start build for ${a.identifier}`:o?`Write plan for ${a.identifier}`:`Review work items for ${a.identifier}`,C=(j,G)=>l((ae)=>ae.map((K,Z)=>Z===j?{...K,...G}:K)),Ge=async()=>{E(!0),S(null);try{let j=await it({sessionId:a.sessionId,action:a.state==="failed"?"retry-extras":"update-extras",...a.state==="failed"?{}:{issues:u}});if(!j)throw Error("Linear+ could not save the reviewed work items.");let G=null;if(o)G=await Nt({identifier:a.identifier},o.source,o.force,o.planText),o.onWritten?.(G),X("issue");let ae=await Mt(j,t,{projectMilestoneId:P,priority:Number(Q)});if(!ae)throw Error("Another Linear+ frame is writing these work items.");if(ae.state.state==="failed")throw c(ae.state),Error(ae.state.error??"Linear refused a work item.");let K=cr(ae.state,ae.label);if(await F(I,"success",o?`${G?.document?`Wrote a concise plan to ${a.identifier}, with the full plan in a linked document`:`Wrote the plan to ${a.identifier}`}. ${uf(K)}.`:`Plan for ${a.identifier}: ${K}.`),X("issue"),X("children:"),X("status-"),X("plan-extras"),s){n(),s.onContinue();return}r?.()}catch(j){S(we(j))}finally{E(!1)}},at=async()=>{if(!o)return;E(!0),S(null);try{let j=await Nt({identifier:a.identifier},o.source,o.force,o.planText);o.onWritten?.(j);let G=await ld(a.identifier,a.extras.estimate).catch(()=>null);X("issue"),await F(I,"success",`${Ar(a.identifier,j)}${G?.estimateSet!==null&&G?.estimateSet!==void 0?` and set its estimate to ${G.label(G.estimateSet)}`:""}`),n()}catch(j){S(we(j))}finally{E(!1)}},He=df(u.length,"Work Item","Work Items"),an=s?b?`Retry ${He} and Start Build`:`Create ${He} and Start Build`:b?o?`Write Plan and Retry ${He}`:"Retry Work Items":o?`Write Plan and Create ${He}`:`Create ${He}`,Lt=_(Se,{children:[_(_e,{label:"Cancel",variant:"ghost",size:"sm",disabled:m,onClick:n},void 0,!1,void 0,this),s&&_(_e,{label:"Start Build Without Creating",variant:"outline",size:"sm",disabled:m,onClick:()=>{n(),s.onSkip()}},void 0,!1,void 0,this),o&&_(_e,{label:"Write Plan Only",variant:"outline",size:"sm",disabled:m,onClick:()=>{at()}},void 0,!1,void 0,this),_(_e,{label:m?"Creating...":an,size:"sm",disabled:m||u.length===0||Ee,onClick:()=>{Ge()}},void 0,!1,void 0,this)]},void 0,!0,void 0,this),he=_(Se,{children:[_("div",{class:"sui-small sui-muted",children:[s&&`Starting the build also ${a.extras.estimate!==null?"sets its estimate and ":""}creates the work items below.`,o&&`Writing ${a.identifier}'s plan also ${a.extras.estimate!==null?"sets its estimate and ":""}creates the work items below.`," ","Child issues are required for the planned issue's acceptance criteria. Blocks and blockedBy create dependency relations. Related is for independent follow-up work. Nothing is created until you click the create button."]},void 0,!0,void 0,this),_(tr,{label:"Priority",value:Q,options:[0,1,2,3,4].map((j)=>({id:String(j),label:Ml[j]})),onChange:R,disabled:m},void 0,!1,void 0,this),le&&_(tr,{label:"Project milestone",value:Y,options:[{id:js,label:"No milestone"},...ce.map((j)=>({id:j.id,label:j.name}))],searchable:ce.length>=8,searchPlaceholder:"Find a milestone...",onChange:O,disabled:m},void 0,!1,void 0,this),b&&_(ot,{tone:"warning",title:"A previous write needs retry",body:"Retry keeps the original work items so an issue already created is never duplicated."},void 0,!1,void 0,this),u.map((j,G)=>_("section",{class:"lin-work-item",children:[_("div",{class:"lin-work-item-head",children:[_("strong",{children:["Work item ",G+1]},void 0,!0,void 0,this),_("span",{class:"sui-grow"},void 0,!1,void 0,this),!b&&_(_e,{label:"Remove",variant:"ghost",size:"xs",disabled:m,onClick:()=>l((ae)=>ae.filter((K,Z)=>Z!==G))},void 0,!1,void 0,this)]},void 0,!0,void 0,this),_(gt,{label:"Title",value:j.title,onChange:(ae)=>C(G,{title:ae}),disabled:b||m},void 0,!1,void 0,this),_(tr,{label:"Relationship",value:j.relationship??"related",options:lf,onChange:(ae)=>C(G,{relationship:ae}),disabled:b||m},void 0,!1,void 0,this),_(gt,{label:"Target repository",value:j.repository??"",onChange:(ae)=>C(G,{repository:ae}),placeholder:"gitlab.com/group/repository",mono:!0,disabled:b||m},void 0,!1,void 0,this),_(gt,{label:"Description",value:j.description,onChange:(ae)=>C(G,{description:ae}),multiline:!0,rows:3,disabled:b||m},void 0,!1,void 0,this),_(gt,{label:"Acceptance criteria",value:j.acceptance??"",onChange:(ae)=>C(G,{acceptance:ae}),multiline:!0,rows:2,disabled:b||m},void 0,!1,void 0,this)]},`${G}:${j.title}`,!0,void 0,this)),p&&_(ot,{tone:"error",title:o?"Could not write the plan and work items":"Could not create the work items",body:p},void 0,!1,void 0,this)]},void 0,!0,void 0,this);if(i)return _("section",{class:"lin-block-start lin-work-items-inline",role:"dialog","aria-label":y,children:[_("h3",{class:"lin-modal-title",children:y},void 0,!1,void 0,this),_("div",{class:"lin-stack",children:he},void 0,!1,void 0,this),_("div",{class:"lin-modal-foot",children:Lt},void 0,!1,void 0,this)]},void 0,!0,void 0,this);return _(Sd,{title:y,onClose:n,footer:Lt,children:_("div",{class:"lin-stack",children:he},void 0,!1,void 0,this)},void 0,!1,void 0,this)};Ut();Ze();var Rd=({identifier:e,source:t,label:n="Write Plan",doneLabel:r="Plan Written",size:o="sm",variant:s="outline",disabled:i,inline:a,onBusy:c})=>{let[u,l]=B(!1),[m,E]=B(!1),[p,S]=B(null),x=(T)=>{E(!0),X("issue")},O=async()=>{l(!0),c?.(!0);try{let T=await Pt(t.sessionId).catch(()=>null);if(T&&ar(T)){if(!(await on({source:t,identifier:e})).isPlan)throw Error(or);S(T);return}let R=await Nt({identifier:e},t);x(R),await F(I,"success",Ar(e,R))}catch(T){await F(I,"error",`Could not add the plan to ${e}: ${we(T)}`)}finally{l(!1),c?.(!1)}};return _(Se,{children:[_("span",{class:"lin-inline",title:`Adds the plan from ${t.title} to the end of ${e}'s description and starts nothing. If the plan proposes work items, you review and create them first. A plan added before is replaced.`,children:_(_e,{label:m?r:n,variant:s,size:o,loading:u,disabled:i||u,onClick:()=>{O()}},void 0,!1,void 0,this)},void 0,!1,void 0,this),p&&_(kr,{state:p,viewerId:vt(),inline:a,combined:{source:t,onWritten:x},onClose:()=>S(null),onCreated:()=>S(null)},void 0,!1,void 0,this)]},void 0,!0,void 0,this)};st();Rr();$s();Ut();Ze();var Id=({handoff:e,onDone:t})=>{let[n,r]=B(null),[o,s]=B([]),[i,a]=B(!1),[c,u]=B(null),l=async()=>{r("build");try{let p=await md(e);if(p.moveError)await F(I,"error",`Build started, but ${e.identifier} was not moved: ${p.moveError}`);if(await F(I,"success",`${p.postedDocument?"Added a concise plan and full plan document to the issue and started":p.posted?"Added the plan to the issue and started":"Started"} a build for ${e.identifier}${p.moved?` and moved it to ${p.target.name}`:""}.`),p.moved)X("status-");t(),await nd(p.sessionId)}catch(p){await F(I,"error",`Could not start the build: ${we(p)}`),r(null)}},m=async()=>{r("build");try{if(!i){let S=await cd(e.identifier);if(S.length){s(S),r(null);return}}let p=await Pt(e.sessionId).catch(()=>null);if(p&&ar(p)){u(p),r(null);return}await l()}catch(p){await F(I,"error",`Could not start the build: ${we(p)}`),r(null)}},E=async()=>{if(r("dismiss"),await od(e.id))t();else await F(I,"error","Could not dismiss the plan. Try again."),r(null)};return _("div",{class:"lin-status-draft","data-handoff":e.id,children:[_(ad,{blockers:o,accepted:i,onChange:a,action:"Start build anyway"},void 0,!1,void 0,this),_("div",{class:"lin-status-line lin-status-line--wrap lin-status-line--static",children:[_("span",{class:"lin-status-label",title:e.sessionTitle,children:["Plan ready for ",_("span",{class:"sui-mono lin-status-ref",children:e.identifier},void 0,!1,void 0,this)]},void 0,!0,void 0,this),_("span",{class:"lin-status-actions",children:[_(_e,{label:e.postPlan?"Write Plan and Build":"Start Build",size:"xs",loading:n==="build",disabled:n!==null||o.length>0&&!i,onClick:()=>{m()}},void 0,!1,void 0,this),_(Rd,{identifier:e.identifier,source:Bs(e),size:"xs",disabled:n!==null&&n!=="plan",onBusy:(p)=>r(p?"plan":null)},void 0,!1,void 0,this),_(_e,{label:"Dismiss",variant:"ghost",size:"xs",loading:n==="dismiss",disabled:n!==null,onClick:()=>{E()}},void 0,!1,void 0,this)]},void 0,!0,void 0,this)]},void 0,!0,void 0,this),c&&_(kr,{state:c,viewerId:vt(),buildGate:{onContinue:()=>{l()},onSkip:()=>{l()}},onClose:()=>u(null)},void 0,!1,void 0,this)]},void 0,!0,void 0,this)};Tt();xe();var Od=(e)=>{let t=e.trim().toLowerCase(),n=t.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/);if(n){let o=n[1].length===3?n[1].split("").map((s)=>s+s).join(""):n[1];return[parseInt(o.slice(0,2),16),parseInt(o.slice(2,4),16),parseInt(o.slice(4,6),16)]}let r=t.match(/^rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/);return r?[Number(r[1]),Number(r[2]),Number(r[3])]:null},xd=([e,t,n])=>{let r=(o)=>{let s=o/255;return s<=0.03928?s/12.92:((s+0.055)/1.055)**2.4};return 0.2126*r(e)+0.7152*r(t)+0.0722*r(n)},pf=(e,t)=>{let[n,r]=[xd(e),xd(t)].sort((o,s)=>s-o);return(n+0.05)/(r+0.05)};var bd=(e,t)=>{let n=Od(e),r=Od(t);if(!n||!r||pf(n,r)>=1.8)return e;return`color-mix(in srgb, ${e} 45%, var(--oc-fg))`};Ut();var kd=()=>typeof document>"u"?"":getComputedStyle(document.documentElement).getPropertyValue("--oc-bg"),ff=(e)=>{if(e>=0.999)return"M7 3.2a3.8 3.8 0 1 1 0 7.6a3.8 3.8 0 1 1 0-7.6z";let t=e*Math.PI*2,n=7+3.8*Math.sin(t),r=7-3.8*Math.cos(t);return`M7 7L7 3.2A3.8 3.8 0 ${e>0.5?1:0} 1 ${n.toFixed(2)} ${r.toFixed(2)}z`},Fs=({type:e,color:t,size:n=14,fill:r,teamId:o,stateId:s})=>{let i=t||"currentColor",a=dt(()=>bd(i,kd()),[i,kd()]),c={width:n,height:n,viewBox:"0 0 14 14","aria-hidden":!0,style:{flex:"none"}};switch(e){case"triage":return _("svg",{...c,children:[_("circle",{cx:"7",cy:"7",r:"6.25",fill:a},void 0,!1,void 0,this),_("path",{d:"M3.9 7h6.2M5.3 5.5 3.8 7l1.5 1.5M8.7 5.5 10.2 7 8.7 8.5",fill:"none",stroke:"var(--oc-bg)","stroke-width":"1.2","stroke-linecap":"round","stroke-linejoin":"round"},void 0,!1,void 0,this)]},void 0,!0,void 0,this);case"backlog":return _("svg",{...c,children:_("circle",{cx:"7",cy:"7",r:"5.5",fill:"none",stroke:a,"stroke-width":"1.5","stroke-dasharray":"1.2 2.1","stroke-linecap":"round"},void 0,!1,void 0,this)},void 0,!1,void 0,this);case"unstarted":return _("svg",{...c,children:_("circle",{cx:"7",cy:"7",r:"5.5",fill:"none",stroke:a,"stroke-width":"1.5"},void 0,!1,void 0,this)},void 0,!1,void 0,this);case"started":{let u=r??(o&&s?dd(o,s):0.5);return _("svg",{...c,children:[_("circle",{cx:"7",cy:"7",r:"5.5",fill:"none",stroke:a,"stroke-width":"1.5"},void 0,!1,void 0,this),_("path",{d:ff(u),fill:a},void 0,!1,void 0,this)]},void 0,!0,void 0,this)}case"completed":return _("svg",{...c,children:[_("circle",{cx:"7",cy:"7",r:"6.25",fill:a},void 0,!1,void 0,this),_("path",{d:"M4.3 7.2l1.9 1.9 3.5-3.7",fill:"none",stroke:"var(--oc-bg)","stroke-width":"1.5","stroke-linecap":"round","stroke-linejoin":"round"},void 0,!1,void 0,this)]},void 0,!0,void 0,this);case"canceled":case"duplicate":return _("svg",{...c,children:[_("circle",{cx:"7",cy:"7",r:"6.25",fill:a},void 0,!1,void 0,this),_("path",{d:"M4.8 4.8l4.4 4.4M9.2 4.8L4.8 9.2",fill:"none",stroke:"var(--oc-bg)","stroke-width":"1.5","stroke-linecap":"round"},void 0,!1,void 0,this)]},void 0,!0,void 0,this)}};Qt();Ie();Ce();Ie();var mf="open-target",_f="ext:linear-dashboard";var Ws=async(e)=>{try{await I.storage.set(mf,{...e,at:Date.now()})}catch{return!1}try{return await I.openSurface(_f),!0}catch{return!1}};xe();Le();Ce();et();Ue();var Ef={state:{type:{in:["triage","unstarted","started"]}}},Sf=4,gf=async(e)=>{let t=Xs(Ef,e),n=[],r=null;for(let o=0;o<Sf;o+=1){let s=await H(Jc,{filter:t,after:r});if(n.push(...s.issues.nodes),!s.issues.pageInfo.hasNextPage)return{nodes:n,capped:!1};r=s.issues.pageInfo.endCursor}return{nodes:n,capped:!0}},Tf=async(e)=>{let t=await H(Qc,{filter:Xs(_d,Or.assigned,e)});return{issues:t.issues.nodes,more:t.issues.pageInfo.hasNextPage}},Cd=(e)=>be(e?`status-counts:${JSON.stringify(e)}`:null,()=>gf(e)),sn=(e)=>be(e?`status-mine:${JSON.stringify(e)}`:null,()=>Tf(e)),wd=(e)=>be(e?`status-drafts:${e}`:null,()=>pl(e)),Pd=(e)=>be(e?`status-handoffs:${e}`:null,()=>rd(e));Pe();var Md=(e,t)=>({id:e.id,name:e.name,url:e.url,status:e.status.name,health:e.health,progress:e.progress,targetDate:e.targetDate,teams:e.teams.nodes.map((n)=>n.key),...t?{text:t}:{}});var Vs=(e)=>({identifier:e.identifier,title:e.title,state:e.state.name,url:e.url});Tt();Ie();pr();var hf=300000,vd=new Map,Ks=async(e)=>{let t=JSON.stringify(e),n=`${e.directory}|${Object.keys(e).sort().join(",")}`,r=vd.get(n);if(r&&r.signature===t&&Date.now()-r.at<hf)return;vd.set(n,{signature:t,at:Date.now()}),await Te(I,"POST","/snapshot",{body:e,name:"Linear+"})},Ud=(e,t,n,r,o=[])=>({directory:e,teamKeys:o.map((s)=>s.key),teams:t.map((s)=>({id:s.id,key:s.key,name:s.name})),projects:n.map((s)=>Md(s)),myIssues:r.map(Vs)});var yf="(none)";var Nd=(e,t,n)=>({directory:e||yf,assignedIssues:t.map(Vs),...n?{orgKey:n}:{}});wt();var Ld=({directory:e,workspace:t,state:n})=>{let r=[...n.detection.teamIds,...n.detection.projectIds],o=r.filter((m)=>t.teamsById.has(m)),s=r.filter((m)=>!t.teamsById.has(m)),i=br(s),a=sn(Ir(o,s));J(()=>{Zl()},[]);let c=o.map((m)=>t.teamsById.get(m)),u=(s.length===0||i.data!==void 0)&&a.data!==void 0,l=JSON.stringify([i.data?.map((m)=>[m.id,m.progress,m.health,m.status.name]),a.data?.issues.map((m)=>[m.identifier,m.state.name])]);return J(()=>{if(!n.detection.mapping||!u)return;Ks(Ud(e,c,i.data??[],a.data?.issues??[],t.teams))},[e,u,l,n.detection.mapping?.updatedAt]),null},Dd=({directory:e,orgKey:t})=>{let n=sn(Or.assigned),r=JSON.stringify(n.data?.issues.map((o)=>[o.identifier,o.title,o.state.name]));return J(()=>{if(n.data)Ks(Nd(e,n.data.issues,t))},[e,r,t]),null};Pe();xe();Le();et();Ie();hr();st();var Af=60000,Gd=(e)=>be(e?`plan-extras:${e}`:null,()=>id(e)),$d=new Map,Rf=(e,t)=>e.state==="pending"||e.state==="claimed"&&t-(e.claimedAt??0)>xl,Hd=({directory:e,viewerId:t})=>{let n=Gd(e);return J(()=>{let r=setInterval(()=>{if(document.visibilityState==="visible")n.refresh()},Af);return()=>clearInterval(r)},[e]),J(()=>{let r=Date.now();for(let o of n.data??[]){let s=`${o.sessionId}:${o.at}`;if(o.extras.issues.length>0)continue;if(!Rf(o,r)||$d.get(s)==="done")continue;Mt(o,t).then(async(i)=>{if(!i)return;$d.set(s,i.state.state==="done"?"done":"failed");let a=cr(i.state,i.label);if(i.state.state==="done")await F(I,"success",`Plan for ${o.identifier}: ${a}.`);else await F(I,"error",`Plan for ${o.identifier}: ${i.state.error??"a write failed"}. ${i.state.created?.length||(i.state.estimateSet??null)!==null?`Done so far: ${a}. `:""}Retry is in Work Status.`);X("issue"),X("status-"),n.refresh()})}},[n.data,t]),null},Bd=({directory:e})=>{let t=Gd(e),[n,r]=B(null),o=(t.data??[]).filter((i)=>i.state==="failed");if(!o.length)return null;let s=async(i)=>{if(r(i.sessionId),!await it({sessionId:i.sessionId,action:"retry-extras"}))await F(I,"error","Could not retry. Try again.");r(null),t.refresh()};return _(Se,{children:o.map((i)=>_("div",{class:"lin-status-draft","data-extras":i.sessionId,children:_("div",{class:"lin-status-line lin-status-line--wrap",children:[_("span",{class:"lin-status-label",title:i.error??"",children:["Plan for ",_("span",{class:"sui-mono lin-status-ref",children:i.identifier},void 0,!1,void 0,this),": estimate or issues not written"]},void 0,!0,void 0,this),_("span",{class:"lin-status-actions",children:_(_e,{label:"Retry",size:"xs",loading:n===i.sessionId,disabled:n!==null,onClick:()=>{s(i)}},void 0,!1,void 0,this)},void 0,!1,void 0,this)]},void 0,!0,void 0,this)},i.sessionId,!1,void 0,this))},void 0,!1,void 0,this)};Tt();mr();Os();var If={started:0,unstarted:1,triage:2,backlog:3},Cr=(e)=>If[e]??9,Xd=(e)=>{let t=new Map;for(let{state:n,team:r}of e){let o=xs(n),s=t.get(o);if(s)s.count+=1;else t.set(o,{key:o,name:n.name,type:n.type,color:n.color,position:n.position,count:1,teamId:r.id,stateId:n.id})}return[...t.values()].sort((n,r)=>Cr(n.type)-Cr(r.type)||n.position-r.position||n.name.localeCompare(r.name))},Of=6,jd=(e,t=Of)=>({shown:e.slice(0,t),hidden:e.slice(t)}),xf=5,Fd=(e,t=xf)=>[...e].sort((n,r)=>Cr(n.state.type)-Cr(r.state.type)||fr(n.priority)-fr(r.priority)||r.updatedAt.localeCompare(n.updatedAt)).slice(0,t),bf=(e,t=new Date)=>{let n=Cl(e,t);if(n===null)return null;if(n<0)return"ended";if(n===0)return"ends today";return n===1?"1 day left":`${n} days left`},Wd=(e,t,n=new Date)=>[t?`${t} cycle ${e.number}`:`Cycle ${e.number}`,en(e.progress),bf(e.endsAt,n)].filter(Boolean).join(" · ");Pe();xe();var Vd=(e,t,n,r,o)=>{let s=[...n,...r],i=e?.activeProjectId;return{...e??{},directory:t,linearProjectIds:r,teamIds:n,activeProjectId:s.length===1?s[0]:i&&s.includes(i)?i:s[0]??"all",finishComments:e?.finishComments??"off",updatedAt:o}};ws();Ie();Ce();Ue();wt();var kf=/^[A-Za-z][A-Za-z0-9]{0,6}-\d+$/,Kd={listProjects:()=>I.listProjects(),listWorktrees:(e)=>I.listWorktrees(e),listSessions:(e)=>I.listSessions(e),readFile:(e)=>I.readFile(e).then((t)=>t?.content??null,()=>null),getMapping:Vl,getRepo:Ns,setRepo:ql,issuesByIdentifier:async(e)=>{let t=e.filter((r)=>kf.test(r));if(!t.length)return[];let n=await H(zt(t));return Object.values(n).filter((r)=>Boolean(r))},repoAttachments:async(e)=>(await H(Zc,{url:e})).attachments.nodes,searchProjects:yd,projectsByIds:xr},qs=(e,t)=>e.teamsById.get(t)?.name??hd(t)?.name??"Unknown",qd=(e,t)=>{let[n,r]=B(null),[o,s]=B(Sr),[i,a]=B(!1),[c,u]=B(0),l=Ne(0);J(()=>{a(!1)},[e]),J(()=>{if(!t)return;let R=++l.current;if(!e){r(null),s(Sr),a(!0);return}(async()=>{let w=await Gl(Kd,e),L=await Bl(Kd,w,t.teams).catch(()=>Sr);if(R!==l.current)return;let ie=L.teamIds.filter((Y)=>t.teamsById.has(Y)),ce=L.projectIds.length?await xr(L.projectIds).catch(()=>[]):[],le=L.projectIds.filter((Y)=>ce.some((P)=>P.id===Y));if(R!==l.current)return;r(w),s({...L,teamIds:ie,projectIds:le}),a(!0)})()},[e,t,c]);let m=We(()=>u((R)=>R+1),[]),E=We(async(R,w)=>{if(!n)return!1;let L=Vd(o.mapping,n.projectDirectory,R,w,Date.now());s((ce)=>({...ce,source:"mapping",inferred:!1,evidence:"saved for this folder",teamIds:R,projectIds:w,mapping:L}));let ie=await Tr(n.key,L);if(!ie)await F(I,"error","Could not save this folder's choice. It applies until you reload.");return ie},[n,o]),p=We(async()=>{if(!await E(o.teamIds,o.projectIds))return;let R=t?[...o.teamIds,...o.projectIds].map((w)=>qs(t,w)).join(", "):"";await F(I,"success",R?`Pinned ${R} to this folder`:"Pinned to this folder")},[E,o,t]),S=We(async()=>{if(!n)return;await Kl(n.key),m()},[n,m]),x=We((R)=>{if(!n||!o.mapping)return;let w={...o.mapping,activeProjectId:R,updatedAt:Date.now()};s((L)=>({...L,mapping:w})),Tr(n.key,w)},[n,o]),O=We(async(R)=>{if(!n||!o.mapping)return!1;let w={...o.mapping,...R,updatedAt:Date.now()};s((ie)=>({...ie,mapping:w}));let L=await Tr(n.key,w);if(!L)await F(I,"error","Could not save the setting. It applies until you reload.");return L},[n,o]),T=o.teamIds.length+o.projectIds.length>0;return{place:n,detection:o,settled:i,mapped:T,refresh:m,save:E,pin:p,clear:S,setActive:x,update:O}};Ut();var Cf=3,wf=2,Yd="refresh",zs=new Set;I.onStatusControl((e)=>{if(e.id===Yd)for(let t of zs)t()});var Pf=(e)=>{let t=[...e.detection.teamIds,...e.detection.projectIds],n=e.detection.mapping?.activeProjectId??t[0]??"all";return n==="all"||!t.includes(n)?t:[n]},zd=(e)=>e.targetDate?`target ${Zt(e.targetDate)}`:"no target date",Mf=({projects:e})=>{if(e.length===1){let t=e[0],n=t.health?dr[t.health]:void 0;return _("div",{class:"lin-status-block",children:[_(_l,{label:t.name,value:t.progress*100,tone:n},void 0,!1,void 0,this),_("div",{class:"sui-row sui-small sui-muted",children:[t.health&&_(zr,{tone:dr[t.health]},void 0,!1,void 0,this),_("span",{children:[t.health?lr[t.health]:t.status.name,zd(t)].join(" · ")},void 0,!1,void 0,this)]},void 0,!0,void 0,this)]},void 0,!0,void 0,this)}return _("div",{class:"lin-status-block",children:e.slice(0,Cf).map((t)=>_("div",{class:"lin-status-project",title:`${t.name}: ${t.health?lr[t.health]:t.status.name}, ${zd(t)}`,children:[_(zr,{tone:t.health?dr[t.health]:"muted"},void 0,!1,void 0,this),_("span",{class:"lin-ellipsis sui-grow",children:t.name},void 0,!1,void 0,this),_("span",{class:"sui-muted sui-small",children:en(t.progress)},void 0,!1,void 0,this),_("span",{class:"sui-muted sui-small lin-status-date",children:t.targetDate?Zt(t.targetDate):""},void 0,!1,void 0,this)]},t.id,!0,void 0,this))},void 0,!1,void 0,this)},vf=(e,t,n)=>{let r=new Set(t.filter((o)=>e.teamsById.has(o)));for(let o of n)for(let s of o.teams.nodes)r.add(s.id);return[...r].map((o)=>e.teamsById.get(o)).filter((o)=>Boolean(o?.activeCycle))},Uf=({issue:e,onOpen:t})=>_("div",{class:"lin-status-line",role:"button",tabIndex:0,"data-issue":e.identifier,title:`${e.identifier} ${e.title} (${e.state.name})`,onClick:t,onKeyDown:(n)=>{if(n.key==="Enter")t()},children:[_(Fs,{type:e.state.type,color:e.state.color,teamId:e.team.id,stateId:e.state.id,size:13},void 0,!1,void 0,this),_("span",{class:"sui-mono sui-muted lin-status-key",children:e.identifier},void 0,!1,void 0,this),_("span",{class:"lin-ellipsis sui-grow",children:e.title},void 0,!1,void 0,this)]},void 0,!0,void 0,this),wr=({children:e,action:t})=>_("div",{class:"sui-row",children:[_("span",{class:"sui-muted sui-grow",children:e},void 0,!1,void 0,this),t&&_(_e,{label:t.label,variant:"outline",size:"xs",onClick:t.onClick},void 0,!1,void 0,this)]},void 0,!0,void 0,this),Nf=({directory:e,sessionId:t,workspace:n,state:r})=>{let o=Pf(r),s=o.filter((P)=>n.teamsById.has(P)),i=o.filter((P)=>!n.teamsById.has(P)),a=Ir(s,i),c=br(i),u=Cd(a),l=sn(a),m=wd(e),E=Pd(e),[p,S]=B(new Set),x=r.place?.key??"",O=vf(n,o,c.data??[]).slice(0,wf),T=dt(()=>jd(Xd(u.data?.nodes??[])),[u.data]),R=dt(()=>Fd(l.data?.issues??[]),[l.data]),w=(m.data??[]).filter((P)=>!p.has(Jt(P))),L=(E.data??[]).filter((P)=>(!t||P.sessionId===t)&&!p.has(Jt(P))),ie=async(P)=>{if(!await Ws({placeKey:x,issue:P}))await F(I,"info",`Open the Linear panel to see ${P}.`)},ce=i.length>0&&c.loading&&!c.data||u.loading&&!u.data||l.loading&&!l.data,le=[c.error,u.error,l.error].find((P)=>P!==void 0&&P!==null),Y=[c.data?.length?"project":"",O.length?"cycle":"",T.shown.length?"chips":"",R.length?"mine":"",L.length?"plans":"",w.length?"drafts":""].filter(Boolean);return _(Se,{children:[r.detection.inferred&&_("div",{class:"lin-status-hint sui-small",children:[_("span",{class:"sui-muted sui-grow lin-ellipsis",title:`Detected from ${r.detection.evidence}`,children:[Lf(n,r)," (detected from ",r.detection.evidence,")"]},void 0,!0,void 0,this),_(_e,{label:"Pin",variant:"outline",size:"xs",onClick:()=>{r.pin()}},void 0,!1,void 0,this)]},void 0,!0,void 0,this),L.map((P)=>_(Id,{handoff:P,onDone:()=>{S((Q)=>new Set(Q).add(Jt(P))),E.refresh()}},P.id,!1,void 0,this)),_(Bd,{directory:e},void 0,!1,void 0,this),w.map((P)=>_(Sl,{draft:P,onDone:()=>{S((Q)=>new Set(Q).add(Jt(P))),m.refresh()}},P.id,!1,void 0,this)),c.data?.length?_(Mf,{projects:c.data},void 0,!1,void 0,this):null,O.map((P)=>_("div",{class:"sui-small",children:Wd(P.activeCycle,O.length>1?P.key:null)},P.id,!1,void 0,this)),T.shown.length>0&&_("div",{class:"sui-row",children:[T.shown.map((P)=>_(Pi,{children:[_(Fs,{type:P.type,color:P.color,teamId:P.teamId,stateId:P.stateId,size:12},void 0,!1,void 0,this),P.count," ",P.name]},P.key,!0,void 0,this)),T.hidden.length>0&&_("span",{class:"sui-muted sui-small",title:T.hidden.map((P)=>`${P.count} ${P.name}`).join(", "),children:["+",T.hidden.length," more"]},void 0,!0,void 0,this),u.data?.capped&&_("span",{class:"sui-muted sui-small",children:["counted the first ",u.data.nodes.length.toLocaleString("en-US")]},void 0,!0,void 0,this)]},void 0,!0,void 0,this),R.length>0&&_("div",{class:"lin-status-block",children:[_("div",{class:"lin-subheading",children:["My issues",l.data?.more?" (first 50)":""]},void 0,!0,void 0,this),R.map((P)=>_(Uf,{issue:P,onOpen:()=>{ie(P.identifier)}},P.id,!1,void 0,this))]},void 0,!0,void 0,this),ce&&!Y.length&&_(nr,{size:"sm",label:"Loading Linear"},void 0,!1,void 0,this),le!==void 0&&!Y.length&&_(Df,{error:le},void 0,!1,void 0,this),!ce&&le===void 0&&!Y.length&&_(wr,{children:"Nothing open for this folder in Linear."},void 0,!1,void 0,this)]},void 0,!0,void 0,this)},Lf=(e,t)=>[...t.detection.teamIds,...t.detection.projectIds].map((n)=>qs(e,n)).join(", "),Df=({error:e})=>_(ot,{tone:"error",title:"Could not load Linear",body:e instanceof Error?e.message:String(e)},void 0,!1,void 0,this),Jd=()=>{let e=Wc(),t=fd(),n=e?.directory??null,r=qd(n,t.data),o=Ne(null),[s,i]=B(!1);J(()=>{let l=o.current;if(!l)return;let m=new ResizeObserver(()=>{I.setHeight(Math.ceil(l.getBoundingClientRect().height)).catch(()=>{return})});return m.observe(l),()=>m.disconnect()},[]);let a=We(()=>{X(""),r.refresh(),Hs(!0).then(()=>F(I,"success","Linear refreshed"),()=>F(I,"error","Could not refresh Linear. Check the connection and try again."))},[r.refresh]),c=Ne(a);c.current=a,J(()=>{let l=()=>c.current();return zs.add(l),()=>{zs.delete(l)}},[]),J(()=>{if(!e?.features?.statusControls){i(!1);return}let l=()=>I.setStatusControls([{kind:"button",id:Yd,label:"Refresh"}]).then(()=>i(!0),()=>i(!1));return l(),I.onDirectory(()=>{l()})},[e?.features?.statusControls]),J(()=>{let l=setInterval(()=>{if(document.visibilityState!=="visible")return;X("status-"),X("projects:"),Hs(!0).catch(()=>{return})},60000);return()=>clearInterval(l)},[]);let u=(()=>{if(!e)return _(nr,{size:"sm",label:"Loading"},void 0,!1,void 0,this);if(!n)return _(wr,{children:"Open a project to see its Linear work."},void 0,!1,void 0,this);if(t.error&&!t.data){let m=t.error instanceof me?t.error:new me("network",String(t.error));return m.kind==="disconnected"?_(wr,{action:{label:"Connect",onClick:()=>{I.oauthStart()}},children:"Linear is not connected."},void 0,!1,void 0,this):_(ot,{tone:"error",title:"Could not load Linear",body:m.message,action:{label:"Retry",onClick:()=>t.refresh()}},void 0,!1,void 0,this)}if(!t.data||!r.settled)return _(nr,{size:"sm",label:"Loading Linear"},void 0,!1,void 0,this);let l=_(Dd,{directory:n,orgKey:t.data.viewer.organization?.urlKey??null},void 0,!1,void 0,this);if(!r.mapped)return _(Se,{children:[l,_(wr,{action:{label:"Pick",onClick:()=>{$f(r.place?.key??"")}},children:"Pick a Linear project"},void 0,!1,void 0,this)]},void 0,!0,void 0,this);return _(Se,{children:[l,_(Ld,{directory:n,workspace:t.data,state:r},void 0,!1,void 0,this),_(Hd,{directory:n,viewerId:t.data.viewer.id},void 0,!1,void 0,this),_(Nf,{directory:n,sessionId:e.session?.id??null,workspace:t.data,state:r},void 0,!1,void 0,this)]},void 0,!0,void 0,this)})();return _("div",{class:"lin-status",ref:o,children:[u,!s&&e&&n&&r.settled&&_("div",{class:"lin-status-refresh",children:_(_e,{label:"Refresh",variant:"ghost",size:"xs",onClick:a},void 0,!1,void 0,this)},void 0,!1,void 0,this)]},void 0,!0,void 0,this)},$f=async(e)=>{if(!await Ws({placeKey:e,view:"picker"}))await F(I,"info","Open the Linear panel to pick a project.")};Ei(_(Jd,{},void 0,!1,void 0,this),document.getElementById("root"));})();
