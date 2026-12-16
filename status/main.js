(()=>{var A=(e,t,n)=>()=>{if(e)try{t=e(e=0)}catch(r){n=[r]}if(n)throw n[0];return t};function Je(e){e&&e.parentNode&&e.remove()}function Ht(e,t,n,r,o){var s={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:gt,__v:o||++ss,__i:-1,__u:0};return!o&&G.vnode&&G.vnode(s),s}function fe(e){return e.children}function jt(e,t){this.props=e,this.context=t,this.__g=0}function We(e,t){if(t==null)return e.__&&We(e.__,e.__i+1);for(var n;t<e.__k.length;t++)if((n=e.__k[t])&&n.__e)return n.__e;return typeof e.type!="function"||e.props.__P?null:We(e)}function ol(e){var t,n=e.__v,r=n.__e,o=[],s=[],i=e.__P;i&&((t=Ye({constructor:gt},n)).__v=n.__v+1,G.vnode&&G.vnode(t),Yn(i,t,n,e.__n,i.namespaceURI,32&n.__u?[r]:null,o,r||We(n),32&n.__u,s),t.__v=n.__v,t.__.__k[t.__i]=t,ms(o,t,s),n.__=n.__e=null,t.__e!=r&&ls(t))}function ls(e){if((e=e.__)&&e.__c&&!e.props.__P)return e.__e=null,e.__k.some(function(t){return t&&(e.__e=t.__e)}),ls(e)}function rs(e){(8&e.__g||(e.__g|=8,Xe.push(e),Ft++))&&Kn==G.debounceRendering||((Kn=G.debounceRendering)||queueMicrotask)(ds)}function ds(){try{for(var e,t=1;Xe.length;)Xe.length>t&&Xe.sort(is),e=Xe.shift(),t=Xe.length,8&e.__g&&ol(e)}finally{(Ft=Xe.length)&&(Kn||queueMicrotask)(ds)}}function us(e,t,n,r,o,s,i,a,u,f,l){var E,_,d,S,y,O,T=r.__k||Xt,x=t.length;for(u=sl(n,t,T,u,x),E=0;E<x;E++)(d=n.__k[E])!=null&&(_=~d.__i&&T[d.__i]||Vt,d.__i=E,O=Yn(e,d,_,o,s,i,a,u,f,l),S=d.__e,(_.ref!=d.ref||8&_.__u)&&(_.ref&&Qn(_.ref,null,d,_),d.ref&&l.push(d.ref,d.__c||S,d)),y=y||S,4&d.__u?(u=ps(d,u,e,!_.__v),_.__e&&(_.__e=null)):typeof d.type=="function"&&O!==void 0?u=O:S&&(u=S.nextSibling),d.__u&=-21);return n.__e=y,u}function sl(e,t,n,r,o){var s,i,a,u,f,l,E,_,d,S=n.length,y=S,O=0,T=0,x=e.__k=Array(o);for(s=0;s<o;s++)(i=t[s])!=null&&typeof i!="boolean"&&typeof i!="function"?(typeof i!="object"||i.constructor===String?i=x[s]=Ht(null,i):Jn(i)?i=x[s]=Ht(fe,{children:i}):i.constructor===gt&&i.__b?i=x[s]=Ht(i.type,i.props,i.key,i.ref,i.__v):x[s]=i,u=s+O,i.__=e,i.__b=e.__b+1,a=null,~(f=i.__i=il(i,n,u,y))&&(y--,(a=n[f])&&(a.__u|=2)),a&&a.__v?(i.__u|=16,f==u-1?O--:f==u+1?O++:f!=u&&(f>u?O--:O++,T=1)):(~f||(o>S?O--:o<S&&O++),typeof i.type!="function"&&(i.__u|=4))):x[s]=null;if(T){for(l=[],E=[],s=0;s<o;s++)if((i=x[s])&&16&i.__u){for(O=0,_=l.length;O<_;)l[d=O+_>>1]<i.__i?O=d+1:_=d;l[O]=i.__i,E[s]=O+1}for(O=l.length;s--;)E[s]&&(E[s]==O?O--:x[s].__u|=4)}if(y)for(s=0;s<S;s++)!(a=n[s])||2&a.__u||(a.__e==r&&(r=We(a)),Zn(a,a));return r}function ps(e,t,n,r){var o,s,i,a;if(typeof e.type=="function"){if(e.props.__P)return t;if(o=e.__k)for(s=0;s<o.length;s++)o[s]&&(o[s].__=e,t=ps(o[s],t,n,!1));return t}for(t&&!t.parentNode&&(t=We(e))&&!t.parentNode&&(t=null),i=e.__e,a=t;a&&a.nodeType==8;)a=a.nextSibling;for(i!=a&&(!r&&n.moveBefore&&i.parentNode?n.moveBefore(i,t):n.insertBefore(i,t||null)),t=i;(t=t&&t.nextSibling)&&t.nodeType==8&&!t.data.startsWith("$s"););return t}function il(e,t,n,r){var o,{key:s,type:i}=e,a=t[n],u=a&&!(2&a.__u);if(a===null&&s==null||u&&s==a.key&&i==a.type)return n;if(r>(u?1:0)){for(o=n-1;o>=0;o--)if((a=t[o])&&!(2&a.__u)&&s==a.key&&i==a.type)return o;for(o=n+1;o<t.length;o++)if((a=t[o])&&!(2&a.__u)&&s==a.key&&i==a.type)return o}return-1}function os(e,t,n){n==null&&(n=""),t[0]=="-"?e.setProperty(t,n):e[t]=n}function $t(e,t,n,r,o){var s,i;if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof r=="string"&&(e.style.cssText=r=""),r)for(t in r)n&&t in n||os(e.style,t);if(n)for(t in n)r&&n[t]==r[t]||os(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")typeof n!="function"&&(n=null),typeof r!="function"&&(r=null),(e.__e||(e.__e={}))[t]=n,n&&r||(i=zn[t]||(zn[t]=al(t)),(e.__a||(e.__a={}))[t]=qn,s=t!=(t=t.replace(as,"$1")),(t=t.slice(2))[0]<"a"&&(t=t.toLowerCase()),n?e.addEventListener(t,i,s):e.removeEventListener(t,i,s));else{if(o=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{return void(e[t]=n==null?"":n)}catch(a){}if(typeof n=="function")return;n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n)}}function al(e){return function(t){var n=this.__e;if(n){if(n=n[e],t[Gt]==null)t[Gt]=qn++;else if(t[Gt]<this.__a[e])return;return n(G.event?G.event(t):t)}}}function Yn(e,t,n,r,o,s,i,a,u,f){var l,E,_,d,S,y,O,T,x,w,P,ee,le,pe,X,b,Y,te,g=t.type;if(t.constructor!==gt)return null;128&n.__u&&(u=32&n.__u,l=n.__c.__z)&&(t.__u|=u,E=s=[],l.nodeType==8?a=Bt(l,s):s.push(l),a=s[0]||a),(l=G.__b)&&l(t);e:if(typeof g=="function"){_=i.length;try{if(T=t.props,x=(l=g.prototype)&&l.render,w=(l=g.contextType)&&r[l.__c],P=l?w?w.props.value:l.__:r,(d=n.__c)?(t.__c=d,2&d.__g&&(d.__g|=1)):(x?t.__c=d=new g(T,P):(t.__c=d=new jt(T,P),d.constructor=g,d.render=ll),w&&w.sub(d),d.state||(d.state={}),d.__n=r,d.__g|=8,d.__h=[],d.__k=[]),x&&(d.__s||(d.__s=d.state),g.getDerivedStateFromProps&&(d.__s==d.state&&(d.__s=Ye({},d.__s)),Ye(d.__s,g.getDerivedStateFromProps(T,d.__s)))),S=d.props,y=d.state,d.__v=t,n.__c){if(T!==S&&x&&!g.getDerivedStateFromProps&&d.componentWillReceiveProps&&d.componentWillReceiveProps(T,P),t.__v==n.__v&&!(8&d.__g)||!(4&d.__g)&&d.shouldComponentUpdate&&d.shouldComponentUpdate(T,d.__s,P)===!1){t.__v!=n.__v&&(d.props=T,d.state=d.__s,d.__g&=-9),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(h){h&&(h.__=t)}),Xt.push.apply(d.__h,d.__k),d.__k=[],d.__h.length&&i.push(d),a=We(n);break e}d.componentWillUpdate&&d.componentWillUpdate(T,d.__s,P),x&&d.componentDidUpdate&&d.__h.push(function(){d.componentDidUpdate(S,y,O)})}else x&&!g.getDerivedStateFromProps&&d.componentWillMount&&d.componentWillMount(),x&&d.componentDidMount&&d.__h.push(d.componentDidMount);d.context=P,d.props=T,d.__P=e,d.__g&=-5,ee=G.__r,le=x?25:0;do d.__g&=-9,ee&&ee(t),l=d.render(d.props,d.state=d.__s,d.context);while(8&d.__g&&++le<25);x&&(Xt.push.apply(d.__h,d.__k),d.__k=[]),d.state=d.__s,d.getChildContext&&(r=Ye({},r,d.getChildContext())),x&&n.__c&&d.getSnapshotBeforeUpdate&&(O=d.getSnapshotBeforeUpdate(S,y)),pe=l&&l.type===fe&&l.key==null?l.props.children:l,T.__P&&(l=a,o=(e=T.__P).namespaceURI,u=s=null,n.props&&n.props.__P!=e&&(n.__k.some(function(h){h&&Zn(h,h)}),n.__k=null),a=n.__k?We(n,0):null),a=us(e,Jn(pe)?pe:[pe],t,n,r,o,s,i,a,u,f),T.__P&&(t.__e=null,a=l),t.__u&=-161,E&&E.some(Je),d.__h.length&&i.push(d),1&d.__g&&(d.__g&=-4)}catch(h){if(i.length=_,t.__v=null,u||s)if(h&&h.then){if(t.__u|=128|u,s){for(~(Y=s.indexOf(a||void 0))||(Y=s.length);(te=s[Y-1])&&te.nodeType==8;)Y--;for(;Y<s.length;Y++)if(te=s[Y])if(s[Y]=null,X){if(te==b)break}else{if(te.nodeType!=8)break;te.data.startsWith("$s")&&(b=Bt(X=te))}}if(!X){for(;a&&a.nodeType==8&&a.nextSibling;)a=a.nextSibling;X=a}(l=Bt(X=t.__c.__z||(t.__c.__z=X)))?(t.__e=X,a=l):t.__e=a,a=a&&a.nextSibling}else s&&s.some(Je);else t.__e=n.__e;t.__k||(t.__k=n.__k||[]),h&&h.then||fs(t),G.__e(h,t,n)}}else a=t.__e=cl(n.__e,t,n,r,o,s,i,u,f,e);return(l=G.diffed)&&l(t),a}function Bt(e,t){if(e&&e.nodeType==8&&e.data.startsWith("$s"))for(var n=1;e=e.nextSibling;){if(e.nodeType==8){if(e.data.startsWith("$s"))n++;else if(e.data.startsWith("/$s")&&!--n)return e}t&&t.push(e)}}function fs(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some(fs))}function ms(e,t,n){for(var r=0;r<n.length;)Qn(n[r++],n[r++],n[r++]);G.__c&&G.__c(t,e),e.some(function(o){try{e=o.__h,o.__h=[],e.some(function(s){s.call(o)})}catch(s){G.__e(s,o.__v)}})}function cl(e,t,n,r,o,s,i,a,u,f){var l,E,_,d,S,y,O,T,x=n.props||Vt,{props:w,type:P}=t;if(P=="svg"?o="http://www.w3.org/2000/svg":P=="math"?o="http://www.w3.org/1998/Math/MathML":o||(o="http://www.w3.org/1999/xhtml"),s){for(l=0;l<s.length;l++)if((S=s[l])&&(P?S.localName==P:S.nodeType==3)){e=S,s[l]=null;break}}if(!e){if(T=f.ownerDocument||document,!P)return T.createTextNode(w);e=T.createElementNS(o,P,w.is?w:f),a&&(G.__m&&G.__m(t,s),a=!1),s=null}if(P){if(f=P=="template"&&e.content||e,s=P=="textarea"&&w.defaultValue!=null?null:s&&cs.call(f.childNodes),!a&&s)for(x={},l=0;l<e.attributes.length;l++)x[(S=e.attributes[l]).name]=S.value;for(l in x)S=x[l],l=="dangerouslySetInnerHTML"?_=S:l=="children"||(l in w)||l=="value"&&("defaultValue"in w)||l=="checked"&&("defaultChecked"in w)||$t(e,l,null,S,o);for(l in w)S=w[l],l=="children"?d=S:l=="dangerouslySetInnerHTML"?E=S:l=="value"?y=S:l=="checked"?O=S:a&&typeof S!="function"||x[l]===S||$t(e,l,S,x[l],o);E?(a||_&&(E.__html==_.__html||E.__html==e.innerHTML)||(e.innerHTML=E.__html),t.__k=[]):(_&&(e.textContent=""),(P=="foreignObject"||o=="http://www.w3.org/1998/Math/MathML"&&rl.test(P))&&(o="http://www.w3.org/1999/xhtml"),us(f,Jn(d)?d:[d],t,n,r,o,s,i,s?s[0]:n.__k&&We(n,0),a,u),s&&s.some(Je)),a&&P!="textarea"||(l="value",P=="progress"&&y==null?e.removeAttribute(l):y==null||y===e[l]&&(P!="progress"||y)||$t(e,l,y,x[l],o),l="checked",O!=null&&O!=e[l]&&$t(e,l,O,x[l],o))}else x===w||a&&e.data==w||(e.data=w);return e}function Qn(e,t,n,r){try{typeof e=="function"?t?t.__x=e(t)||1:r&&(r=r.__c||r.__e)&&(t=r.__x)&&(r.__x=null,typeof t=="function"?t():e(null)):e.current=t}catch(o){G.__e(o,n)}}function Zn(e,t,n){var r,o,s,i;if(G.unmount&&G.unmount(e),!(r=e.ref)||r.current&&r.current!=e.__e||Qn(r,null,t,e),r=e.__c){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(a){G.__e(a,t)}r.__P=r.__n=null}if(r=e.__k)for(i=0;i<r.length;i++)r[i]&&Zn(r[i],t,typeof e.type!="function"||n&&!e.props.__P);!n&&(r=e.__c)&&(r=r.__z)&&(o=Bt(r,s=[]))&&(r==e.__e&&s.some(Je),Je(o),Je(r)),n||Je(e.__e),e.__e=e.__c=e.__=null}function ll(e,t,n){return this.constructor(e,n)}function _s(e,t){var n,r,o,s;G.__&&G.__(e,t),t.nodeType==9&&(t=t.documentElement),r=(n=e&&32&e.__u)?null:t.__k,t.__k=Ht(fe,{children:[e]}),o=[],s=[],Yn(t,t.__k,r||Vt,Vt,t.namespaceURI,r?null:t.firstChild?cs.call(t.childNodes):null,o,r?r.__e:t.firstChild,n,s),ms(o,t.__k,s),t.__k.props.children=null}var G,ss,tl,Xe,Kn,Ft,is,Gt,as,qn,zn,nl,gt,Vt,Xt,rl,Jn,cs,Ye;var ht=A(()=>{gt=Symbol.for("pv"),Vt={},Xt=[],rl=/^m(i|n|o|s|text|space)$/,Jn=Array.isArray,cs=Xt.slice,Ye=Object.assign;G={__e:function(e,t,n,r){for(var o,s,i;t=t.__;)if((o=t.__c)&&!(1&o.__g)){o.__g|=4;try{if((i=(s=o.constructor)&&s.getDerivedStateFromError)&&o.setState(s.getDerivedStateFromError(e)),o.componentDidCatch&&(o.componentDidCatch(e,r||{}),i=1),i&&8&o.__g)return void(o.__g|=2)}catch(a){e=a}}throw Ft=0,e}},ss=0,tl=function(e){return e!=null&&e.constructor===gt},jt.prototype.setState=function(e,t){var n=this.__s;n&&n!=this.state||(n=this.__s=Ye({},this.state)),typeof e=="function"&&(e=e(Ye({},n),this.props)),e&&(Ye(n,e),this.__v&&(t&&this.__k.push(t),rs(this)))},jt.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),rs(this))},jt.prototype.render=fe,Xe=[],Ft=0,is=function(e,t){return e.__v.__b-t.__v.__b},Gt=Symbol(),as=/(PointerCapture)$|Capture$/i,qn=0,zn={},nl=0});function or(e,t){se.__h&&se.__h(ae,e,xt||t),xt=0;var n=ae.__H||(ae.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function D(e){return xt=1,dl(ks,e)}function dl(e,t,n){var r=or(yt++,2);if(r.t=e,!r.__c&&(r.__=[n?n(t):ks(void 0,t),function(s){var i=(r.__N||r.__)[0],a=r.t(i,s);tr(i,a)||(r.__N=[a,r.__[1]],r.__c.setState({}))}],r.__c=ae,!ae.__f)){ae.__f=!0;var o=ae.shouldComponentUpdate;ae.shouldComponentUpdate=function(s,i,a){var u=this.__H;if(!u)return!0;var f=!1,l=this.props!=s;if(u.__.some(function(_){_.__N&&(f=!0,tr(_.__[0],_.__N[0])||(l=!0))}),o){var E=o.call(this,s,i,a);return f?E||l:E}return!f||l}}return r.__}function V(e,t){var n=or(yt++,3);!se.__s&&bs(n.__H,t)&&(n.__P=!0,n.__=e,n.u=t,ae.__H.__h.push(n))}function Re(e){return xt=5,Qe(function(){return{current:e}},[])}function Qe(e,t){var n=or(yt++,7);return bs(n.__H,t)&&(n.__=e(),n.__H=t),n.__}function De(e,t){return xt=8,Qe(function(){return e},t)}function ul(){var e;do{for(;e=nr.shift();)try{Tt(e)}catch(n){se.__e(n,{__:(e=e.__P)&&e.__v})}for(;e=Is.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(Tt),t.__h.some(rr),t.__h=[]}catch(n){t.__h=[],se.__e(n,e.__v)}}}while(nr.length)}function pl(e){var t,n=function(){clearTimeout(r),Rs&&cancelAnimationFrame(t),setTimeout(e)},r=setTimeout(n,35);Rs&&(t=requestAnimationFrame(n))}function As(e){e!=1&&Es==se.requestAnimationFrame||((Es=se.requestAnimationFrame)||pl)(ul)}function Tt(e){var t=ae,n=e.__c;typeof n=="function"&&(e.__c=void 0,n()),ae=t}function rr(e){var t=ae;e.__c=e.__(),ae=t}function bs(e,t){return!e||e.length!=t.length||t.some(function(n,r){return!tr(n,e[r])})}function ks(e,t){return typeof t=="function"?t(e):t}var yt,ae,er,Es,tr,xt=0,Is,nr,se,Ss,gs,hs,Ts,ys,xs,Rs;var ge=A(()=>{ht();tr=Object.is,Is=[],nr=[],se=G,Ss=se.__b,gs=se.__r,hs=se.diffed,Ts=se.__c,ys=se.unmount,xs=se.__;se.__b=function(e){ae=null,Ss&&Ss(e)},se.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),xs&&xs(e,t)},se.__r=function(e){gs&&gs(e),yt=0;var t=(ae=e.__c).__H;t&&(er==ae?ae.__h=[]:(t.__h.some(Tt),t.__h.some(rr),yt=0),t.__h=[],t.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0})),er=ae},se.diffed=function(e){hs&&hs(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&As(Is.push(t)),t.__H.__.some(function(n){n.u&&(n.__H=n.u)})),er=ae=null},se.__c=function(e,t){t.some(function(n){try{n.__h.some(Tt),n.__h=n.__h.filter(function(r){return!r.__||rr(r)})}catch(r){n.__h=[function(){throw r}]}}),Ts&&Ts(e,t)},se.unmount=function(e){ys&&ys(e);var t,n,r=e.__c;r&&r.__H&&(r.__H.__.some(function(o){try{if(o.__P&&o.__c){if(n===void 0){for(n=e.__;n&&(!n.__c||!n.__c.__P);)n=n.__;n=n&&n.__c}o.__P=n,As(nr.push(o))}else Tt(o)}catch(s){t=s}}),r.__H=void 0,t&&se.__e(t,r.__v))};Rs=typeof requestAnimationFrame=="function"});var Ps=()=>{};async function de(e,t,n,r={}){let o=r.name??"extension",s={};for(let[i,a]of Object.entries(r.query??{}))if(a)s[i]=a;try{let i=await e.serviceRequest({method:t,path:n,...Object.keys(s).length?{query:s}:{},...r.body!==void 0?{body:JSON.stringify(r.body)}:{}}),a;try{a=JSON.parse(i.body)}catch{return{ok:!1,error:`The ${o} service answered something unreadable.`,code:"failed"}}if(i.status>=400&&a.ok===void 0)return{ok:!1,error:String(a.message??`Error ${i.status}`),code:"failed"};return a}catch(i){let a=i.code;if(a==="NO_SERVICE")return{ok:!1,error:`Approve the ${o} service in Settings > Extensions.`,code:"failed"};if(a==="SERVICE_FAILED")return{ok:!1,error:`The ${o} service did not start. Try again.`,code:"failed"};return{ok:!1,error:i instanceof Error?i.message:`Could not reach the ${o} service.`,code:"failed"}}}async function H(e,t,n,r={}){try{await e.toast({kind:t,message:n,...r.dismiss?{dismiss:!0}:{}})}catch{}}var Ie=A(()=>{Ps()});var st,gl=30000,ar=(e)=>{let t=st.get(e);if(!t)t={at:0,listeners:new Set,revision:0},st.set(e,t);return t},Wt=(e)=>{for(let t of e.listeners)t()},Ue=(e,t,n=!1)=>{let r=ar(e);if(r.promise)return r.promise;if(!n&&r.value!==void 0&&Date.now()-r.at<gl)return Promise.resolve(r.value);let o=r.revision,s=t().then((i)=>{if(r.revision!==o)return r.at=0,r.value;return r.value=i,r.error=void 0,r.at=Date.now(),i},(i)=>{throw r.error=i,i}).finally(()=>{r.promise=void 0,Wt(r)});return r.promise=s,Wt(r),s},Ms=(e)=>{let t=[];for(let[n,r]of st){if(r.value===void 0)continue;let o=e(n,r.value);if(o===r.value)continue;t.push([r,r.value]),r.value=o,r.revision+=1,Wt(r)}return()=>{for(let[n,r]of t)n.value=r,n.revision+=1,Wt(n)}},it=(e)=>{let t=st.get(e);if(!t)return;if(t.at=0,t.listeners.size>0&&t.fetcher)Ue(e,t.fetcher,!0).catch(()=>{return})},j=(e)=>{for(let[t,n]of st){if(!t.startsWith(e))continue;if(n.at=0,n.listeners.size>0&&n.fetcher)Ue(t,n.fetcher,!0).catch(()=>{return})}},Ce=(e,t)=>{let[,n]=D(0);V(()=>{if(!e)return;let o=ar(e);o.fetcher=t;let s=()=>n((i)=>i+1);return o.listeners.add(s),Ue(e,t).catch(()=>{return}),()=>{o.listeners.delete(s)}},[e]),V(()=>{if(!e)return;let o=()=>{if(typeof document<"u"&&document.visibilityState==="hidden")return;let s=ar(e);if(Date.now()-s.at<15000||!s.fetcher)return;Ue(e,s.fetcher,!0).catch(()=>{return})};if(typeof window<"u")window.addEventListener("focus",o);if(typeof document<"u")document.addEventListener("visibilitychange",o);return()=>{if(typeof window<"u")window.removeEventListener("focus",o);if(typeof document<"u")document.removeEventListener("visibilitychange",o)}},[e]);let r=e?st.get(e):void 0;return{data:r?.value,error:r?.error,loading:Boolean(r?.promise)||e!==null&&r?.value===void 0&&r?.error===void 0,refresh:()=>{if(e)Ue(e,t,!0).catch(()=>{return})}}};var ve=A(()=>{ge();st=new Map});var U="openchamber.sdk",N=1;var Kt=()=>{};function lr(e){let t=e.documentElement;if(t.hasAttribute("data-oc-scrollbar-activity"))return;t.setAttribute("data-oc-scrollbar-activity","");let n=new WeakMap;e.addEventListener("scroll",(r)=>{let o=r.target===e?t:r.target;if(!(o instanceof Element))return;if(!o.hasAttribute("data-oc-scrolling"))o.setAttribute("data-oc-scrolling","");let s=n.get(o);if(s!==void 0)clearTimeout(s);n.set(o,setTimeout(()=>{n.delete(o),o.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var cr=`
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
`,hl;var zt=A(()=>{hl=`(${lr.toString()})(document);`});var dr=128,ur=65536;var qt=128,Jt=65536;var pr=()=>{};var Ds,Us=(e)=>Object(e)===e&&!Array.isArray(e),fr=(e,t)=>Object.keys(e).every((n)=>t.includes(n)),Ns=(e)=>String(e)===e&&e.length>=1&&e.length<=60,Ls=(e)=>String(e)===e&&e.length>=1&&e.length<=80,$s=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let t=new Set;for(let n of e){if(!Us(n)||!Ds.test(n.id)||!Ns(n.label))return!1;if(n.disabled!==void 0&&n.disabled!==!0&&n.disabled!==!1)return!1;if(t.has(n.id))return!1;if(t.add(n.id),n.kind==="button"){if(!fr(n,["kind","id","label","disabled"]))return!1;continue}if(n.kind!=="select"||!fr(n,["kind","id","label","value","options","disabled"]))return!1;if(!Ls(n.value)||!Array.isArray(n.options)||n.options.length<1||n.options.length>16)return!1;let r=new Set;for(let o of n.options){if(!Us(o)||!fr(o,["value","label"])||!Ls(o.value)||!Ns(o.label)||r.has(o.value))return!1;r.add(o.value)}if(!r.has(n.value))return!1}return!0};var mr=A(()=>{Ds=/^[a-z][a-z0-9-]{0,39}$/});var _r=()=>{};var Gs=()=>{};var Hs,Fu;var js=A(()=>{_r();Hs=["{id}","{segment}","{segments+}"],Fu=new Set(Hs)});var Bs,Xu;var Fs=A(()=>{Bs=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"],Xu=new Set(Bs)});var Vs=()=>{};var Yt=20000000,Qt=256,Er=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,Xs=(e,t)=>{if(e.path!==t.path||e.readOnly!==t.readOnly)return!1;if(e.encoding==="text"||t.encoding==="text")return e.encoding==="text"&&t.encoding==="text"&&e.content===t.content;if(e.bytes.byteLength!==t.bytes.byteLength)return!1;for(let n=0;n<e.bytes.byteLength;n+=1)if(e.bytes[n]!==t.bytes[n])return!1;return!0};var Sr=()=>{};var Ws,Ks,zs=(e,t=0,n={remaining:16000})=>{if(--n.remaining<0||t>=32)return!1;if(e===null)return!0;let r=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let o of r)if(!zs(o,t+1,n))return!1;return!0},gr=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((t)=>/^(0|[1-9]\d*)$/.test(t)&&Number(t)<e.length)&&e.every(gr);if(Object(e)===e){let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype)&&Object.values(e).every(gr)}return String(e)===e||Number.isFinite(e)},hr=(e)=>{try{if(String(e.id)!==e.id||!Ws.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!Ks.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!zs(e.data)||!gr(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var Tr=A(()=>{Ws=/^[A-Za-z0-9_-]{1,80}$/,Ks=["left","right","top","bottom"]});var xr=2000,Js,Rr=(e)=>Boolean(e&&"sessionId"in e),Ar=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e)),Ys,Ir=(e)=>Ys.test(e),Zt=500,en=32000,Qs=16000,Zs=128,ei=200,ti=2000,ni=16000,ri=80,oi=200,si=16000,ii=2000,br=20000,tn=1024,nn=2000000,rn=64000,on=8000,kr=4000,Or=960000,ai=999,ci=1e4,Rt=500,li,di,yl,ui=(e)=>yl.has(e),pi=(e)=>e&&ui(e)?e:"HOST_REJECTED",at=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(at);if(Object(e)===e)return Object.values(e).every(at);return!1},fi=(e)=>at(e)&&JSON.stringify(e).length<=si,qs=(e)=>e?.trim().slice(0,oi)??"",ct=(e)=>{let t=e.id.trim().slice(0,Zs),n=e.title.trim().slice(0,ei),r=e.url.trim().slice(0,ti),o=e.text?.trim().slice(0,ni),s=e.author?.trim().slice(0,ri),i=e.kind==="pull"?"pull":"issue",a={providerId:e.providerId.trim(),id:t,title:n||t,url:r,kind:i};if(o)a.text=o;if(s)a.author=s;if(i==="pull"){let u=qs(e.branches?.head),f=qs(e.branches?.base);if(u&&f)a.branches={head:u,base:f}}if(fi(e.data))a.data=e.data;return a},wr=(e)=>{let t=ct(e);if(e.projectId)t.projectId=e.projectId;if(e.navigation)t.navigation=e.navigation;if(e.worktree)t.worktree=e.worktree;return t},Cr=(e)=>{let t={text:e.text.trim().slice(0,Qs)};if(e.send)t.send=!0;return t},vr=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(ai,Math.max(0,Math.round(e)))},Pr=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(ci,Math.max(0,Math.ceil(e)))},lt=(e)=>e.length>0&&e.length<=tn&&!e.includes("\x00")&&!e.includes("\\"),sn=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>ii)return!1;return!e.split("/").some((n)=>n==="."||n==="..")},xl,Mr=(e)=>Boolean(e&&"status"in e&&xl.has(String(e.status))&&!("body"in e)),an=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),Ur=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),Nr=(e)=>Boolean(e&&"written"in e&&e.written===!0),Lr=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),Rl,Dr=(e)=>Boolean(e&&"kind"in e&&"size"in e&&Rl.has(String(e.kind))&&Number.isFinite(e.size)),$r=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),Al,Il=(e)=>Object(e)===e?e:null,yr=(e)=>String(e)===e&&e.length>0,bl=(e)=>{if(!yr(e.id))return null;if(e.ok===!0){let t={channel:U,v:N,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)t.payload=e.payload;return t}if(e.ok===!1&&yr(e.error))return{channel:U,v:N,type:"result",id:e.id,ok:!1,error:e.error,code:pi(yr(e.code)?e.code:void 0)};return null},Gr=(e)=>{let t=Il(e);if(!t||t.channel!==U||t.v!==N)return null;if(t.type==="result")return bl(t);if(!Al.has(String(t.type))||Object(t.payload)!==t.payload)return null;return t};var cn=A(()=>{Kt();Js=["file","directory","other","missing"],Ys=/^[0-9a-f]{7,64}$/i,li=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],di=["stopped","starting","ready","failed"],yl=new Set(li),xl=new Set(di),Rl=new Set(Js),Al=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late"])});var mi=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),kl=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s",v,_i=()=>Promise.reject(new v("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),ln=()=>Promise.reject(new v("BAD_PATH",`File path must be 1 to ${tn} characters without NUL or backslash.`)),dn=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new v("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},M=(e)=>(e.value+=1,`oc-${e.value}`),Hr=(e={})=>{let t=e.target??("window"in globalThis?window:null);if(!t)throw new v("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let n=e.acceptSource??((c)=>c===t.parent),r=e.requestTimeoutMs??br,o=new Set,s=new Set,i=new Set,a=new Set,u=new Set,f=new Set,l=new Set,E=new Set,_=new Set,d=new Set,S=new Set,y=new Set,O=[],T=null,x=null,w=new Set,P=new Set,ee=null,le=null,pe=!1,X=new Map,b=new Map,Y=new Map,te=!1,g={value:0},h=null,Le=null,Et=!1,St=!1,Xo=null,Wo=(c)=>{if(!c)return null;return{sessionId:c.id,phase:c.busy?"started":"completed"}},xe=(c)=>{t.parent.postMessage(c,"*")},Ko=()=>{if(te||t.parent===t||y.size===0||h?.features?.lateGenerateResults!==!0)return;xe({channel:U,v:N,type:"generate-late-listen"})},J=(c,p)=>{for(let k of c)try{k(p)}catch(C){console.error(C)}},zo=(c)=>{if(!(c instanceof MessageEvent))return;if(!n(c.source))return;let p=Gr(c.data);if(!p)return;if(p.type==="workspace"){let C=b.get(p.payload.subscriptionId);if(C)J([C],p.payload.snapshot);return}if(p.type==="shells"){let C=Y.get(p.payload.subscriptionId);if(C)J([C],p.payload.snapshot);return}if(p.type==="ready"){if(h=p.payload,Le=Wo(p.payload.session),J(o,p.payload),J(s,p.payload.directory),J(i,p.payload.session),Le)J(a,Le);if(J(u,p.payload.connection),J(f,p.payload.settings),J(l,p.payload.item),p.payload.block)J(E,p.payload.block);Ko();return}if(p.type==="service-event"){J(_,p.payload);return}if(p.type==="generate-late"){if(y.size===0)O.push(p.payload);else J(y,p.payload);return}if(p.type==="directory"){if(h)h={...h,directory:p.payload.directory};J(s,p.payload.directory);return}if(p.type==="session"){if(h)h={...h,session:p.payload.session};if(!p.payload.session)Le=null;else if(Le?.sessionId!==p.payload.session.id)Le=Wo(p.payload.session);J(i,p.payload.session);return}if(p.type==="session-lifecycle"){Le=p.payload,J(a,p.payload);return}if(p.type==="connection"){if(h)h={...h,connection:p.payload.connection};J(u,p.payload.connection);return}if(p.type==="settings"){if(h)h={...h,settings:p.payload.settings};J(f,p.payload.settings);return}if(p.type==="item"){if(h)h={...h,item:p.payload.item};J(l,p.payload.item);return}if(p.type==="status-control-event"){J(d,p.payload);return}if(p.type==="popover-closed"){J(S,p.payload);return}if(p.type==="action"){let C=(W)=>{if(!te)xe({channel:U,v:N,type:"action-result",id:p.id,payload:W})},z=x;if(!z){C({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>z(p.payload)).then(()=>C({ok:!0}),(W)=>{let oe=(W instanceof Error?W.message:String(W)).trim();C({ok:!1,error:(oe||"Action failed.").slice(0,Rt)})});return}if(p.type==="file-open"){let C=p.payload;if(le&&Xs(le,C))return;le=C,J(w,p.payload);return}if(p.type==="file-saved"){J(P,p.payload.version);return}if(p.type==="file-snapshot"){let C=(oe)=>{if(!te)xe({channel:U,v:N,type:"file-snapshot-result",id:p.id,payload:oe})},z=(oe)=>C({error:(oe.trim()||"Could not read the edited file.").slice(0,Rt)}),W=ee;if(!W){z("This extension does not edit files.");return}Promise.resolve().then(()=>W(p.payload.purpose)).then((oe)=>{if(Er(oe)>Yt){z(`The file is over ${Yt} ${"bytes"in oe?"bytes":"characters"}.`);return}if(oe.version.length>Qt){z(`The snapshot version is over ${Qt} characters.`);return}C({snapshot:"bytes"in oe?{bytes:oe.bytes,version:oe.version}:{content:oe.content,version:oe.version}})},(oe)=>z(oe instanceof Error?oe.message:String(oe)));return}if(p.type==="resolve"){let C=(W)=>{xe({channel:U,v:N,type:"resolve-result",id:p.id,payload:W})},z=T;if(!z){C({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>z(p.payload)).then((W)=>C({item:W?ct(W):null}),(W)=>{let oe=(W instanceof Error?W.message:String(W)).trim();C({error:(oe||"Command failed.").slice(0,Rt)})});return}let k=X.get(p.id);if(!k)return;if(clearTimeout(k.timer),X.delete(p.id),p.ok){k.resolve(p.payload);return}k.reject(new v(p.code,p.error))};t.addEventListener("message",zo),xe({channel:U,v:N,type:"hello"});let Se=(c,p=r)=>{if(te||t.parent===t)return Promise.reject(new v("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((k,C)=>{let z=setTimeout(()=>{X.delete(c.id),C(new v("HOST_TIMEOUT","Host did not answer in time."))},p);X.set(c.id,{resolve:k,reject:C,timer:z}),xe(c)})},ne=(c)=>Se(c).then(()=>{return}),re={channel:U,v:N},Vn=(c)=>{if(!te&&t.parent!==t)xe(c)},qo=()=>Vn({...re,type:"file-save"}),Jo=(c)=>{if(!mi(c)||!kl(c))return;c.preventDefault(),qo()},Yo=(c)=>{if(!mi(c)||c.key!=="Escape"||h?.surface!=="popover"||!h.popover)return;c.preventDefault(),ts(h.popover.id,"escape").catch(()=>{return})},Nt=()=>{let c=h?.surface==="popover"?h.popover:void 0;if(!c)return;let p=Et||St;if(Xo===p)return;Xo=p,ns(c.id,p).catch(()=>{return})},Lt=()=>{if(h?.surface!=="popover"||Et)return;Et=!0,Nt()},Qo=(c)=>{if(h?.surface!=="popover"||c.relatedTarget!==null||!Et)return;Et=!1,Nt()},Zo=()=>{if(h?.surface!=="popover"||St)return;St=!0,Nt()},es=()=>{if(h?.surface!=="popover"||!St)return;St=!1,Nt()},Pe=(c,p=1024)=>{if(!c.trim()||c.length>p)throw new v("HOST_REJECTED",`Identity must contain 1 to ${p} characters.`)},Xn=async(c)=>{if(c.kind!=="projects")Pe(c.projectId);let p=await Se({...re,type:"workspace-read",id:M(g),payload:c});if(!p||!("kind"in p)||!("state"in p)||p.kind!==c.kind)throw new v("HOST_REJECTED","Host did not return workspace data.");return p},Wn=async(c,p)=>{if(c.kind!=="projects")Pe(c.projectId);let k=M(g);b.set(k,p);try{await ne({...re,type:"workspace-subscribe",id:M(g),payload:{subscriptionId:k,query:c}})}catch(C){if(b.delete(k),!te)xe({...re,type:"workspace-unsubscribe",id:M(g),payload:{subscriptionId:k}});throw C}return()=>{if(!b.delete(k)||te)return;xe({...re,type:"workspace-unsubscribe",id:M(g),payload:{subscriptionId:k}})}},el=async(c,p)=>{if(c.kind==="session")Pe(c.sessionId);if(c.kind==="project")Pe(c.projectId);let k=M(g);Y.set(k,p);try{await ne({...re,type:"shells-subscribe",id:M(g),payload:{subscriptionId:k,scope:c}})}catch(C){if(Y.delete(k),!te)xe({...re,type:"shells-unsubscribe",id:M(g),payload:{subscriptionId:k}});throw C}return()=>{if(!Y.delete(k)||te)return;xe({...re,type:"shells-unsubscribe",id:M(g),payload:{subscriptionId:k}})}},Dt=async(c)=>{if("key"in c&&(c.key.length===0||c.key.length>dr))throw new v("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(c.op==="set"&&!at(c.value))throw new v("HOST_REJECTED","Storage values must be JSON.");if(c.op==="set"&&new TextEncoder().encode(JSON.stringify(c.value)).length>ur)throw new v("HOST_REJECTED","Storage value exceeds 64 KiB.");if(c.scope==="device"&&h?.features?.deviceStorage!==!0)throw new v("UNSUPPORTED","This host does not support device storage.");let p=await Se({...re,type:"storage",id:M(g),payload:c});if(!p||!("storage"in p)||p.op!==c.op)throw new v("HOST_REJECTED","Host did not return storage data.");return p},ts=(c,p)=>h?.features?.popovers!==!0&&!(h?.surface==="popover"&&h.popover?.id===c)?Promise.reject(new v("UNSUPPORTED","This host does not support popovers.")):ne({...re,type:"popover-close",id:M(g),payload:p?{id:c,reason:p}:{id:c}}),ns=(c,p)=>h?.features?.popovers!==!0&&!(h?.surface==="popover"&&h.popover?.id===c)?Promise.reject(new v("UNSUPPORTED","This host does not support popovers.")):ne({...re,type:"popover-anchor",id:M(g),payload:{id:c,active:p}});return t.addEventListener("keydown",Yo,!0),t.addEventListener("pointerover",Lt),t.addEventListener("pointermove",Lt),t.addEventListener("pointerout",Qo),t.addEventListener("focus",Zo),t.addEventListener("blur",es),{onAction:(c)=>(x=c,()=>{if(x===c)x=null}),listProjects:async()=>{let c=await Xn({kind:"projects"});if(c.kind!=="projects")throw new v("HOST_REJECTED","Expected projects.");return c},listWorktrees:async(c)=>{let p=await Xn({kind:"worktrees",projectId:c});if(p.kind!=="worktrees")throw new v("HOST_REJECTED","Expected worktrees.");return p},listSessions:async(c)=>{let p=await Xn({kind:"sessions",projectId:c});if(p.kind!=="sessions")throw new v("HOST_REJECTED","Expected sessions.");return p},onProjects:(c)=>Wn({kind:"projects"},(p)=>{if(p.kind==="projects")c(p)}),onWorktrees:(c,p)=>Wn({kind:"worktrees",projectId:c},(k)=>{if(k.kind==="worktrees")p(k)}),onSessions:(c,p)=>Wn({kind:"sessions",projectId:c},(k)=>{if(k.kind==="sessions")p(k)}),onRunningShells:(c,p)=>el(c,p),readShellOutput:async(c,p)=>{Pe(c,qt);let k=p?.cursor;if(k!==void 0&&(!Number.isInteger(k)||k<0))throw new v("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let C=p?.tailBytes;if(C!==void 0&&(!Number.isInteger(C)||C<1||C>Jt))throw new v("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${Jt}.`);let W=await Se({...re,type:"shell-output",id:M(g),payload:{shellId:c,cursor:k,tailBytes:C}});if(!W||typeof W.output!=="string"||!Number.isFinite(W.cursor))throw new v("HOST_REJECTED","Host did not return shell output.");return W},stopShell:async(c)=>{if(Pe(c,qt),(await Se({...re,type:"shell-stop",id:M(g),payload:{shellId:c}}))?.stopped!==!0)throw new v("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(c)=>{Pe(c),await ne({...re,type:"open-session",id:M(g),payload:{sessionId:c}})},storage:{get:async(c,p)=>{let k=dn(p),C={op:"get",key:c};if(k)C.scope=k;let z=await Dt(C);return z.op==="get"&&z.found?z.value:void 0},set:async(c,p,k)=>{let C=dn(k),z={op:"set",key:c,value:p};if(C)z.scope=C;await Dt(z)},delete:async(c,p)=>{let k=dn(p),C={op:"delete",key:c};if(k)C.scope=k;await Dt(C)},keys:async(c)=>{let p=dn(c),k={op:"keys"};if(p)k.scope=p;let C=await Dt(k);if(C.op!=="keys")throw new v("HOST_REJECTED","Expected storage keys.");return C.keys}},onReady:(c)=>{if(o.add(c),h)c(h);return()=>{o.delete(c)}},onDirectory:(c)=>{if(s.add(c),h)c(h.directory);return()=>{s.delete(c)}},onSession:(c)=>{if(i.add(c),h)c(h.session);return()=>{i.delete(c)}},onSessionLifecycle:(c)=>{if(a.add(c),Le)c(Le);return()=>{a.delete(c)}},onConnection:(c)=>{if(u.add(c),h)c(h.connection);return()=>{u.delete(c)}},onSettings:(c)=>{if(f.add(c),h)c(h.settings);return()=>{f.delete(c)}},onItem:(c)=>{if(l.add(c),h)c(h.item);return()=>{l.delete(c)}},onBlock:(c)=>{if(E.add(c),h?.block)c(h.block);return()=>{E.delete(c)}},onServiceEvent:(c)=>(_.add(c),()=>{_.delete(c)}),onStatusControl:(c)=>(d.add(c),()=>{d.delete(c)}),onPopoverClosed:(c)=>(S.add(c),()=>{S.delete(c)}),setStatusControls:(c)=>{if(h?.features?.statusControls!==!0)return Promise.reject(new v("UNSUPPORTED","This host does not support status controls."));if(!$s(c))return Promise.reject(new v("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return ne({...re,type:"status-controls",id:M(g),payload:{controls:c}})},openPopover:(c)=>{if(h?.features?.popovers!==!0)return Promise.reject(new v("UNSUPPORTED","This host does not support popovers."));if(!hr(c))return Promise.reject(new v("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return ne({...re,type:"popover-open",id:M(g),payload:c})},closePopover:ts,setPopoverAnchorActive:ns,onResolve:(c)=>(T=c,()=>{if(T===c)T=null}),toast:(c)=>{let p=c.message.trim();if(!p||p.length>Zt)return Promise.reject(new v("HOST_REJECTED",`Toast message must contain 1 to ${Zt} characters.`));if(c.copy&&c.copy!==!0&&(!c.copy.text.length||c.copy.text.length>en))return Promise.reject(new v("HOST_REJECTED",`Toast copy text must contain 1 to ${en} characters.`));return ne({channel:U,v:N,type:"toast",id:M(g),payload:{...c,message:p}})},openUrl:(c)=>ne({channel:U,v:N,type:"open-url",id:M(g),payload:{url:c}}),openCommit:(c)=>Ir(c)?ne({channel:U,v:N,type:"open-commit",id:M(g),payload:{sha:c}}):Promise.reject(new v("HOST_REJECTED","Commit id must be 7 to 64 hex characters.")),answerBlock:(c)=>ne({channel:U,v:N,type:"block-answer",id:M(g),payload:{text:c.trim().slice(0,xr)}}),openSurface:(c)=>ne({channel:U,v:N,type:"open-surface",id:M(g),payload:{surfaceId:c}}),writeClipboard:(c)=>ne({channel:U,v:N,type:"clipboard-write",id:M(g),payload:{text:c}}),compose:(c)=>ne({channel:U,v:N,type:"compose",id:M(g),payload:c}),attach:(c)=>ne({channel:U,v:N,type:"attach",id:M(g),payload:ct(c)}),startSession:async(c)=>{if(c.projectId!==void 0)Pe(c.projectId);let p=c.worktree;if(p&&p!==!0)if(p.kind==="existing")Pe(p.directory);else{if(p.name!==void 0)Pe(p.name,200);if(p.baseBranch!==void 0)Pe(p.baseBranch,200)}let k=await Se({channel:U,v:N,type:"start-session",id:M(g),payload:wr(c)},e.requestTimeoutMs??180000);if(!Rr(k))throw new v("HOST_REJECTED","Host did not return a session.");return k},prompt:(c)=>Se({channel:U,v:N,type:"prompt",id:M(g),payload:Cr(c)}).then((p)=>{if(!Ar(p))throw new v("HOST_REJECTED","Host did not return a prompt result.");return p}),sessionLink:(c)=>ne({channel:U,v:N,type:"session-link",id:M(g),payload:ct(c)}),close:()=>ne({channel:U,v:N,type:"close",id:M(g)}),oauthStart:()=>ne({channel:U,v:N,type:"oauth-start",id:M(g)}),oauthDisconnect:()=>ne({channel:U,v:N,type:"oauth-disconnect",id:M(g)}),request:(c)=>(sn(c.path)?Se({channel:U,v:N,type:"request",id:M(g),payload:c}):_i()).then((p)=>{if(!an(p))throw new v("HOST_REJECTED","Host request result was empty.");return p}),serviceRequest:(c)=>(sn(c.path)?Se({channel:U,v:N,type:"service-request",id:M(g),payload:c}):_i()).then((p)=>{if(!an(p))throw new v("HOST_REJECTED","Host service request result was empty.");return p}),serviceStatus:()=>Se({channel:U,v:N,type:"service-status",id:M(g)}).then((c)=>{if(!Mr(c))throw new v("HOST_REJECTED","Host did not return service status.");return c}),readFile:(c)=>(lt(c)?Se({channel:U,v:N,type:"file-read",id:M(g),payload:{path:c}}):ln()).then((p)=>{if(!Ur(p))throw new v("HOST_REJECTED","Host did not return file content.");return p}),writeFile:(c,p)=>{if(!lt(c))return ln();if(p.length>nn)return Promise.reject(new v("FILE_TOO_LARGE",`Content is over ${nn} characters.`));return Se({channel:U,v:N,type:"file-write",id:M(g),payload:{path:c,content:p}}).then((k)=>{if(!Nr(k))throw new v("HOST_REJECTED","Host did not confirm the write.");return k})},listDir:(c)=>(lt(c)?Se({channel:U,v:N,type:"file-list",id:M(g),payload:{path:c}}):ln()).then((p)=>{if(!Lr(p))throw new v("HOST_REJECTED","Host did not return directory entries.");return p}),stat:(c)=>(lt(c)?Se({channel:U,v:N,type:"file-stat",id:M(g),payload:{path:c}}):ln()).then((p)=>{if(!Dr(p))throw new v("HOST_REJECTED","Host did not return file status.");return p}),generate:(c)=>{let p=c.prompt.trim(),k=c.system?.trim();if(p.length===0||p.length>rn)return Promise.reject(new v("HOST_REJECTED",`Prompt must be 1 to ${rn} characters.`));if(k!==void 0&&(k.length===0||k.length>on))return Promise.reject(new v("HOST_REJECTED",`System prompt must be 1 to ${on} characters.`));let C=c.maxOutputTokens===void 0?void 0:Math.min(kr,Math.max(1,Math.floor(c.maxOutputTokens)));if(C!==void 0&&!Number.isFinite(C))return Promise.reject(new v("HOST_REJECTED","maxOutputTokens must be a number."));let z={prompt:p};if(k!==void 0)z.system=k;if(C!==void 0)z.maxOutputTokens=C;return Se({channel:U,v:N,type:"generate",id:M(g),payload:z},e.requestTimeoutMs??Or).then((W)=>{if(!$r(W))throw new v("HOST_REJECTED","Host did not return generated text.");return W})},onLateGenerateResult:(c)=>{y.add(c);for(let p of O.splice(0))J([c],p);return Ko(),()=>{y.delete(c)}},setBadge:(c)=>ne({channel:U,v:N,type:"badge",id:M(g),payload:{count:vr(c)}}),setHeight:(c)=>ne({channel:U,v:N,type:"resize",id:M(g),payload:{height:Pr(c)}}),onFileOpen:(c)=>{if(w.add(c),!pe)pe=!0,t.addEventListener("keydown",Jo,!0);if(le)c(le);return()=>{w.delete(c)}},onFileSnapshot:(c)=>(ee=c,()=>{if(ee===c)ee=null}),onFileSaved:(c)=>(P.add(c),()=>{P.delete(c)}),reportFileChange:(c)=>Vn({...re,type:"file-change",payload:{dirty:c.dirty,edited:c.edited}}),requestFileSave:qo,reportFileUnsupported:()=>Vn({...re,type:"file-unsupported"}),dispose:()=>{for(let c of b.keys())xe({...re,type:"workspace-unsubscribe",id:M(g),payload:{subscriptionId:c}});b.clear();for(let c of Y.keys())xe({...re,type:"shells-unsubscribe",id:M(g),payload:{subscriptionId:c}});if(Y.clear(),te=!0,T=null,x=null,ee=null,w.clear(),P.clear(),pe)t.removeEventListener("keydown",Jo,!0);t.removeEventListener("message",zo),t.removeEventListener("keydown",Yo,!0),t.removeEventListener("pointerover",Lt),t.removeEventListener("pointermove",Lt),t.removeEventListener("pointerout",Qo),t.removeEventListener("focus",Zo),t.removeEventListener("blur",es);for(let c of X.values())clearTimeout(c.timer),c.reject(new v("HOST_UNAVAILABLE","Host client was disposed."));X.clear(),o.clear(),s.clear(),i.clear(),a.clear(),u.clear(),f.clear(),l.clear(),E.clear(),_.clear(),d.clear(),S.clear(),y.clear(),O.length=0}}};var Ei=A(()=>{Kt();mr();Tr();Sr();cn();pr();v=class v extends Error{code;constructor(e,t){super(t);this.name="HostRequestError",this.code=e}}});var Si,ip;var gi=A(()=>{Si=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"],ip=new Set(Si)});var hi,cp;var Ti=A(()=>{hi=["none","agent","user"],cp=new Set(hi)});var jr=A(()=>{Kt();zt();pr();mr();_r();Gs();js();Fs();Vs();Sr();Ei();Tr();cn();cn();gi();Ti()});var Ol,wl,yi=(e,t)=>{t.style.colorScheme=e.mode;for(let[n,r]of Ol)t.style.setProperty(n,e.tokens[r]);for(let[n,r,o]of wl){let s=e.tokens[o]??"";t.style.setProperty(n,s),t.style.setProperty(r,s)}t.style.setProperty("font-family",e.tokens.font),t.style.setProperty("font-size","0.875rem"),t.style.setProperty("line-height","1.45"),t.style.setProperty("color",e.tokens.foreground)},Br=(e,t)=>{if(yi(e.theme,t),t.dataset)t.dataset.ocSurface=e.surface,t.dataset.ocTheme=e.theme.mode};var xi=A(()=>{Ol=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],wl=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]]});var Cl,q=(e,t)=>`var(--${e}, var(--oc-${Cl[e]}, ${t}))`,Ge,pn,dt,be,Q,vl,Ze,he,et,Fr,Vr,$e,Xr,Wr,Pl,Kr,bi,zr,Ri,Z=(e,t,n="transparent")=>`color-mix(in srgb, ${e} ${t}%, ${n})`,Ai,qr=(e,t="0.5px")=>`box-shadow: inset 0 0 0 ${t} ${e}, var(--oc-sdk-field-lift);`,Jr="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",Ii="box-shadow: var(--oc-sdk-lit);",Yr,Ml,un=(e)=>{let t=q(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${t}; --oc-sdk-tone-text: ${q(`${e}-text`,"inherit")}; }`},Ul=`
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
`,ki,B;var me=A(()=>{zt();Cl={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},Ge=q("surface-background","transparent"),pn=q("surface-elevated","transparent"),dt=q("surface-elevated-foreground","inherit"),be=q("surface-foreground","inherit"),Q=q("surface-muted-foreground","gray"),vl=q("surface-muted","transparent"),Ze=q("interactive-border","currentColor"),he=q("interactive-hover","transparent"),et=q("interactive-active","transparent"),Fr=q("interactive-selection","transparent"),Vr=q("interactive-selection-foreground","inherit"),$e=q("primary","currentColor"),Xr=q("primary-text","inherit"),Wr=q("error-text","inherit"),Pl=q("font-sans","inherit"),Kr=q("font-mono","monospace"),bi=q("radius","9px"),zr=`calc(${bi} - 2px)`,Ri=`calc(${bi} - 4px)`,Ai=`background-image: linear-gradient(${he}, ${he});`,Yr=`inset 0 0.5px 0 0 ${Z(be,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,Ml=`
:root {
  --oc-sdk-edge: ${Z(be,16)};
  --oc-sdk-field-bg: ${pn};
  --oc-sdk-raised-bg: ${Ge};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${Z(be,14)};
  --oc-sdk-field-bg: ${Z(Ge,50,pn)};
  --oc-sdk-raised-bg: ${pn};
  --oc-sdk-field-lift: ${Yr};
  --oc-sdk-raised-lift: ${Yr};
  --oc-sdk-lit: ${Yr};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,ki=`${Ml}
.oc-sdk { color: ${be}; font-family: ${Pl}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${Ai} }
.oc-sdk-mono { font-family: ${Kr}; }
.oc-sdk-muted { color: ${Q}; }
${un("success")}${un("warning")}${un("error")}${un("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${$e}; --oc-sdk-tone-text: ${Xr}; }

.oc-sdk-btn { border-radius: ${zr}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${Ri}; }
.oc-sdk-btn[data-variant="default"] { color: ${Xr}; background: ${Z($e,10,Ge)}; border-color: ${Z($e,12)}; ${Ii} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${Z($e,16,Ge)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${Z($e,22,Ge)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${vl}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${he}, ${he}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${et}, ${et}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${dt}; ${Jr} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${he}, ${he}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${et}, ${et}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${he}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${et}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${q("status-error","red")}; color: ${Wr}; background: ${Z("var(--oc-sdk-tone)",7,Ge)}; border-color: ${Z("var(--oc-sdk-tone)",12)}; ${Ii} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${Z("var(--oc-sdk-tone)",9,Ge)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${Z("var(--oc-sdk-tone)",11,Ge)}; box-shadow: none; }

.oc-sdk-field-note { color: ${Q}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${Wr}; }
.oc-sdk-input { border-radius: ${zr}; background: var(--oc-sdk-field-bg); color: ${dt}; ${qr("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${Q}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${he}, ${he}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${qr(Z(be,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${qr(q("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${Kr}; }

.oc-sdk-search-icon { color: ${Q}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${$e}; }
.oc-sdk-search-clear { border-radius: ${Ri}; color: ${Q}; }
.oc-sdk-search-clear:hover { background: ${he}; color: ${be}; }

.oc-sdk-trigger { border-radius: ${zr}; background: var(--oc-sdk-raised-bg); color: ${dt}; ${Jr} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${he}, ${he}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${et}, ${et}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${Q}; }
.oc-sdk-trigger-chevron { color: ${Q}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${dt}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${pn}; background-clip: padding-box; color: ${dt}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${he}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${Fr}; color: ${Vr}; }
.oc-sdk-option-check { color: ${be}; }
.oc-sdk-option[data-destructive="true"] { color: ${Wr}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${Z(q("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${Q}; }
.oc-sdk-popup-empty { color: ${Q}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${Ze}; border-radius: 4px; color: ${be}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${Z(be,60,Ze)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${Ze}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${Ge}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${$e}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(16px); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${Ai} }
.oc-sdk-check-desc { color: ${Q}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${Z(be,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${Q}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${be}; }
.oc-sdk-tab[aria-selected="true"] { color: ${Vr}; background: ${Fr}; border-color: ${Ze}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${dt}; background: var(--oc-sdk-raised-bg); ${Jr} }
.oc-sdk-tab-count { color: ${Q}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${Z(be,6)}; color: ${Q}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${Z("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${he}; }
.oc-sdk-row[aria-selected="true"] { background: ${Fr}; color: ${Vr}; }
.oc-sdk-row-lead { font-family: ${Kr}; color: ${Q}; }
.oc-sdk-row-sub { color: ${Q}; }
.oc-sdk-row-meta { color: ${Q}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${Q}; }

.oc-sdk-empty-body { color: ${Q}; }

.oc-sdk-spinner { color: ${Q}; }
.oc-sdk-spinner-ring { border-color: ${Ze}; border-top-color: ${$e}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${Z("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${Q}; }

.oc-sdk-separator { color: ${Q}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${Z(Ze,40)}; }

.oc-sdk-progress-label { color: ${Q}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${Z(be,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${$e}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${q("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${q("success-text","inherit")}; }

.oc-sdk-text a { color: ${Xr}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${Z(Ze,60)}; }
`,B=`
${cr}
${Ul}
${ki}`});var Oi="oc-sdk-ui-style",He=(e)=>{while(e.firstChild)e.removeChild(e.firstChild)},F=(e)=>{let t=document.getElementById(Oi);if(t instanceof HTMLStyleElement){if(t.textContent!==e)t.textContent=e;return}lr(document);let n=document.createElement("style");n.id=Oi,n.textContent=e,document.head.appendChild(n)},I=(e,t)=>{let n=document.createElement(e);if(t)n.className=t;return n},Te=(e)=>{let t=I("button",e);return t.type="button",t},K=(e,t)=>{let n=t??"";if(e.textContent!==n)e.textContent=n},ke=(e,t,n)=>{if(n===void 0||n===null||n==="")e.removeAttribute(t);else if(e.getAttribute(t)!==n)e.setAttribute(t,n)},wi=(e,t)=>{let n=(r)=>{if(r.target instanceof Node&&e.contains(r.target))return;t()};return document.addEventListener("pointerdown",n,!0),()=>{document.removeEventListener("pointerdown",n,!0)}};var ue=A(()=>{zt()});var Nl=()=>{let e=document.createElement("span");return e.className="oc-sdk-spinner-ring",e.setAttribute("aria-hidden","true"),e},je=(e,t)=>{F(B);let n=t,r=Te("oc-sdk oc-sdk-btn"),o=Nl(),s=document.createElement("span");r.append(s),e.append(r);let i=()=>{if(r.dataset.variant=n.variant??"default",r.dataset.size=n.size??"default",r.disabled=Boolean(n.disabled)||Boolean(n.loading),r.dataset.loading=n.loading?"true":"false",r.setAttribute("aria-busy",n.loading?"true":"false"),n.loading&&o.parentNode!==r)r.prepend(o);else if(!n.loading&&o.parentNode===r)o.remove();K(s,n.label)},a=()=>{if(n.disabled||n.loading)return;n.onClick()};return r.addEventListener("click",a),i(),{update:(u)=>{n={...n,...u},i()},dispose:()=>{r.removeEventListener("click",a),r.remove()}}};var At=A(()=>{ue();me()});var Qr=(e,t)=>{F(B);let n=t,r=I("label","oc-sdk oc-sdk-field"),o=I("span","oc-sdk-field-label"),s=n.multiline?I("textarea","oc-sdk-input"):I("input","oc-sdk-input"),i=I("span","oc-sdk-field-note");r.append(o,s,i),e.append(r);let a=()=>{if(K(o,n.label),o.hidden=!n.label,s instanceof HTMLInputElement)s.type=n.password?"password":"text";else s.rows=n.rows??3;if(s.value!==n.value)s.value=n.value;s.disabled=Boolean(n.disabled),ke(s,"placeholder",n.placeholder),s.dataset.mono=n.mono?"true":"false";let f=Boolean(n.error);r.dataset.invalid=f?"true":"false",s.setAttribute("aria-invalid",f?"true":"false");let l=n.error??n.helper??"";K(i,l),i.hidden=l===""},u=()=>{n.onChange(s.value)};return s.addEventListener("input",u),a(),{update:(f)=>{n={...n,...f},a()},dispose:()=>{s.removeEventListener("input",u),r.remove()}}};var Ci=A(()=>{ue();me()});var Ll,Me=(e,t,n)=>{let r=document.createElementNS("http://www.w3.org/2000/svg","svg");if(r.setAttribute("viewBox","0 0 24 24"),r.setAttribute("width",String(t)),r.setAttribute("height",String(t)),r.setAttribute("aria-hidden","true"),r.setAttribute("fill","currentColor"),n)r.setAttribute("class",n);let o=document.createElementNS("http://www.w3.org/2000/svg","path");return o.setAttribute("d",Ll[e]),r.append(o),r};var ut=A(()=>{Ll={search:"M18.031 16.617l4.283 4.282-1.415 1.415-4.282-4.283A8.96 8.96 0 0 1 11 20c-4.968 0-9-4.032-9-9s4.032-9 9-9 9 4.032 9 9a8.96 8.96 0 0 1-1.969 5.617zm-2.006-.742A6.977 6.977 0 0 0 18 11c0-3.868-3.133-7-7-7-3.868 0-7 3.132-7 7 0 3.867 3.132 7 7 7a6.977 6.977 0 0 0 4.875-1.975l.15-.15z",chevron:"M12 13.172l4.95-4.95 1.414 1.414L12 16 5.636 9.636 7.05 8.222z",check:"M10 15.172l9.192-9.193 1.415 1.414L10 18l-6.364-6.364 1.414-1.414z",close:"M12 10.586l4.95-4.95 1.414 1.414-4.95 4.95 4.95 4.95-1.414 1.414-4.95-4.95-4.95 4.95-1.414-1.414 4.95-4.95-4.95-4.95L7.05 5.636z"}});var Zr=(e,t)=>{F(B);let n=t,r=I("div","oc-sdk oc-sdk-search"),o=I("input","oc-sdk-input");o.type="text",o.spellcheck=!1,o.autocomplete="off",o.setAttribute("role","searchbox");let s=Te("oc-sdk-search-clear");s.append(Me("close",14)),s.tabIndex=-1,r.append(Me("search",16,"oc-sdk-search-icon"),o,s),e.append(r);let i=()=>{let l=n.placeholder??"Search";if(ke(o,"placeholder",l),o.setAttribute("aria-label",n.label??l),s.setAttribute("aria-label","Clear search"),o.value!==n.value)o.value=n.value;r.dataset.active=n.value.trim()===""?"false":"true"},a=()=>{if(n.value!=="")n.onChange("");o.focus()},u=()=>{n.onChange(o.value)},f=(l)=>{if(l.key==="Escape"&&o.value!=="")l.preventDefault(),a()};if(o.addEventListener("input",u),o.addEventListener("keydown",f),s.addEventListener("click",a),i(),n.autofocus)o.focus();return{update:(l)=>{n={...n,...l},i()},dispose:()=>{o.removeEventListener("input",u),o.removeEventListener("keydown",f),s.removeEventListener("click",a),r.remove()}}};var vi=A(()=>{ue();ut();me()});var Ne=(e,t="vertical")=>{let[n,r]=t==="vertical"?["ArrowDown","ArrowUp"]:["ArrowRight","ArrowLeft"];if(e.key===n||e.ctrlKey&&e.key.toLowerCase()==="n")return"next";if(e.key===r||e.ctrlKey&&e.key.toLowerCase()==="p")return"previous";if(e.key==="Home")return"first";if(e.key==="End")return"last";return null},Be=(e,t,n)=>{let r=e.filter((u)=>!u.disabled);if(r.length===0)return null;let o=r[0],s=r[r.length-1];if(n==="first"||!o||!s)return o?.id??null;if(n==="last")return s.id;let i=r.findIndex((u)=>u.id===t);if(i===-1)return n==="next"?o.id:s.id;return r[Math.min(r.length-1,Math.max(0,i+(n==="next"?1:-1)))]?.id??null};var Pi=(e,t)=>`${e}-${t??""}`,fn=(e,t,n,r)=>{let o=Te("oc-sdk-option");if(o.id=Pi(e,n.id),o.setAttribute("role",t),o.tabIndex=-1,o.disabled=Boolean(n.disabled),t==="option")o.setAttribute("aria-selected",n.selected?"true":"false");o.dataset.destructive=n.destructive?"true":"false";let s=I("span","oc-sdk-option-label");if(s.textContent=n.label,o.append(s),n.hint){let i=I("span","oc-sdk-option-hint");i.textContent=n.hint,o.append(i)}if(t==="option"){o.dataset.mark="check";let i=I("span","oc-sdk-option-check");i.append(Me("check",14)),o.append(i)}return o.addEventListener("pointerenter",r.hover),o.addEventListener("click",r.pick),o},mn=(e,t,n,r)=>{let o=Pi(n,r);for(let s of Array.from(e.children))if(s instanceof HTMLElement&&s.classList.contains("oc-sdk-option"))s.dataset.active=s.id===o?"true":"false";ke(t,"aria-activedescendant",r?o:null),e.querySelector('[data-active="true"]')?.scrollIntoView({block:"nearest"})};var eo=A(()=>{ue();ut()});var Dl=(e,t)=>{let n=t.getBoundingClientRect();e.style.minWidth=`${Math.round(n.width)}px`,e.style.left=`${Math.round(n.left)}px`,e.style.top=`${Math.round(n.bottom+4)}px`;let r=e.offsetHeight,o=window.innerHeight-n.bottom-8;if(r>o&&n.top-8>o)e.style.top=`${Math.max(8,Math.round(n.top-4-r))}px`;let s=n.left+e.offsetWidth-window.innerWidth+8;if(s>0)e.style.left=`${Math.max(8,Math.round(n.left-s))}px`},_n=(e,t,n,r)=>{e.append(n),Dl(n,t);let o=wi(e,r),s=()=>{r()},i=(a)=>{if(a.target instanceof Node&&n.contains(a.target))return;r()};return window.addEventListener("resize",s),window.addEventListener("scroll",i,!0),()=>{o(),window.removeEventListener("resize",s),window.removeEventListener("scroll",i,!0),n.remove()}};var to=A(()=>{ue()});var Mi=(e,t)=>{let n=t.trim().toLowerCase();if(!n)return[...e];return e.filter((r)=>r.label.toLowerCase().includes(n)||r.id.toLowerCase().includes(n))},$l=0,En=(e,t)=>{F(B);let n=t,r=`oc-sdk-select-${$l+=1}`,o=I("div","oc-sdk oc-sdk-select"),s=I("span","oc-sdk-field-label");s.id=`${r}-label`;let i=Te("oc-sdk-trigger");i.setAttribute("aria-haspopup","listbox"),i.setAttribute("aria-labelledby",s.id);let a=I("span","oc-sdk-trigger-value");i.append(a,Me("chevron",14,"oc-sdk-trigger-chevron")),o.append(s,i),e.append(o);let u="",f=null,l=null,E=I("div","oc-sdk oc-sdk-popup"),_=I("div","oc-sdk-popup-search"),d=I("input","oc-sdk-input");d.type="text",d.autocomplete="off",_.append(d);let S=I("div");S.setAttribute("role","listbox"),S.tabIndex=-1,E.append(S);let y=()=>Mi(n.options,n.searchable?u:""),O=()=>n.searchable?d:S,T=(g)=>{f=g,mn(S,O(),r,g)},x=()=>{He(S);let g=y();if(g.length===0){let h=I("div","oc-sdk-popup-empty");h.textContent="No matches",S.append(h)}for(let h of g)S.append(fn(r,"option",{...h,selected:h.id===n.value},{hover:()=>T(h.id),pick:()=>ee(h.id)}));T(g.some((h)=>h.id===f)?f:g[0]?.id??null)},w=()=>{let g=l;l=null,g?.(),u="",d.value="",i.setAttribute("aria-expanded","false")},P=()=>{if(l||n.disabled)return;if(f=n.value,d.placeholder=n.searchPlaceholder??"Search",n.searchable)E.prepend(_);else _.remove();x(),l=_n(o,i,E,w),i.setAttribute("aria-expanded","true"),O().focus()},ee=(g)=>{if(w(),i.focus(),g!==n.value)n.onChange(g)},le=()=>{if(l)w();else P()},pe=(g)=>{if(!l&&Ne(g))g.preventDefault(),P()},X=(g)=>{let h=Ne(g);if(h)g.preventDefault(),T(Be(y(),f,h));else if(g.key==="Enter"){if(g.preventDefault(),f)ee(f)}else if(g.key==="Escape")g.preventDefault(),w(),i.focus();else if(n.searchable&&g.target!==d&&g.key.length===1&&!g.ctrlKey&&!g.metaKey)d.focus()},b=()=>{u=d.value,x()},Y=(g)=>{if(l&&!(g.relatedTarget instanceof Node&&o.contains(g.relatedTarget)))w()},te=()=>{K(s,n.label),s.hidden=!n.label;let g=n.options.find((h)=>h.id===n.value);if(K(a,g?.label??n.placeholder??"Select"),a.dataset.empty=g?"false":"true",i.disabled=Boolean(n.disabled),l)x()};return i.addEventListener("click",le),i.addEventListener("keydown",pe),E.addEventListener("keydown",X),d.addEventListener("input",b),o.addEventListener("focusout",Y),te(),{update:(g)=>{n={...n,...g},te()},dispose:()=>{w(),i.removeEventListener("click",le),i.removeEventListener("keydown",pe),E.removeEventListener("keydown",X),d.removeEventListener("input",b),o.removeEventListener("focusout",Y),o.remove()}}};var Ui=A(()=>{ue();ut();eo();to();me()});var Ni=(e,t,n)=>{F(B);let r=t,o=Te("oc-sdk oc-sdk-check");o.setAttribute("role",n);let s=I("span",n==="switch"?"oc-sdk-check-thumb":"oc-sdk-check-box");if(n==="checkbox")s.append(Me("check",12));let i=I("span","oc-sdk-check-text"),a=I("span","oc-sdk-check-label"),u=I("span","oc-sdk-check-desc");i.append(a,u),o.append(s,i),e.append(o);let f=()=>{o.setAttribute("aria-checked",r.checked?"true":"false"),o.disabled=Boolean(r.disabled),K(a,r.label),K(u,r.description),u.hidden=!r.description},l=()=>{if(!r.disabled)r.onChange(!r.checked)};return o.addEventListener("click",l),f(),{update:(E)=>{r={...r,...E},f()},dispose:()=>{o.removeEventListener("click",l),o.remove()}}},no=(e,t)=>Ni(e,t,"checkbox"),Sn=(e,t)=>Ni(e,t,"switch");var Li=A(()=>{ue();ut();me()});var ro=(e,t)=>{F(B);let n=t,r=I("div","oc-sdk oc-sdk-tabs");r.setAttribute("role","tablist"),e.append(r);let o=()=>{He(r),r.dataset.track=n.trackBackground?"true":"false";for(let i of n.items){let a=Te("oc-sdk-tab");a.setAttribute("role","tab");let u=i.id===n.activeId;a.setAttribute("aria-selected",u?"true":"false"),a.tabIndex=u?0:-1,a.dataset.id=i.id;let f=I("span");if(f.textContent=i.label,a.append(f),i.count!==void 0){let l=I("span","oc-sdk-tab-count");l.textContent=String(i.count),a.append(l)}a.addEventListener("click",()=>{if(i.id!==n.activeId)n.onChange(i.id)}),r.append(a)}},s=(i)=>{let a=Ne(i,"horizontal");if(!a)return;let u=Be(n.items,n.activeId,a);if(u&&u!==n.activeId){i.preventDefault(),n.onChange(u);let f=r.querySelector(`[data-id="${CSS.escape(u)}"]`);if(f instanceof HTMLElement)f.focus()}};return r.addEventListener("keydown",s),o(),{update:(i)=>{n={...n,...i},o()},dispose:()=>{r.removeEventListener("keydown",s),r.remove()}}};var Di=A(()=>{ue();me()});var It=(e,t)=>{ke(e,"data-tone",t&&t!=="neutral"?t:null)},oo=(e,t)=>{F(B);let n=t,r=I("span","oc-sdk oc-sdk-badge");e.append(r);let o=()=>{K(r,n.label),It(r,n.tone)};return o(),{update:(s)=>{n={...n,...s},o()},dispose:()=>{r.remove()}}};var gn=A(()=>{ue();me()});var Gl=0,so=(e,t)=>{F(B);let n=t,r=`oc-sdk-list-${Gl+=1}`,o=I("div","oc-sdk oc-sdk-list");o.setAttribute("role","listbox"),o.tabIndex=0,e.append(o);let s=null,i=(E)=>`${r}-${E}`,a=(E)=>{s=E;for(let _ of Array.from(o.children))if(_ instanceof HTMLElement)_.dataset.active=_.id===i(E??"")?"true":"false";ke(o,"aria-activedescendant",E?i(E):null),o.querySelector('[data-active="true"]')?.scrollIntoView({block:"nearest"})},u=(E,_)=>{let d=I("span",E);return d.textContent=_,d},f=()=>{if(He(o),ke(o,"aria-label",n.ariaLabel),n.items.length===0){o.append(u("oc-sdk-list-empty",n.emptyText??"Nothing here")),a(null);return}for(let _ of n.items){let d=Te("oc-sdk-row");if(d.id=i(_.id),d.setAttribute("role","option"),d.setAttribute("aria-selected",_.id===n.selectedId?"true":"false"),d.disabled=Boolean(_.disabled),d.tabIndex=-1,_.leading)d.append(u("oc-sdk-row-lead",_.leading));let S=I("span","oc-sdk-row-main");if(S.append(u("oc-sdk-row-title",_.title)),_.subtitle)S.append(u("oc-sdk-row-sub",_.subtitle));if(d.append(S),_.badge){let y=u("oc-sdk-badge",_.badge.label);It(y,_.badge.tone),d.append(y)}if(_.meta)d.append(u("oc-sdk-row-meta",_.meta));d.addEventListener("click",()=>n.onSelect(_.id)),o.append(d)}let E=n.items.some((_)=>_.id===s&&!_.disabled);a(E?s:n.selectedId??null)},l=(E)=>{let _=Ne(E);if(_){E.preventDefault(),a(Be(n.items,s,_));return}if((E.key==="Enter"||E.key===" ")&&s)E.preventDefault(),n.onSelect(s)};return o.addEventListener("keydown",l),f(),{update:(E)=>{n={...n,...E},f()},dispose:()=>{o.removeEventListener("keydown",l),o.remove()}}};var $i=A(()=>{gn();ue();me()});var io=(e,t)=>{F(B);let n=t,r=I("div","oc-sdk oc-sdk-empty"),o=I("h2","oc-sdk-empty-title"),s=I("p","oc-sdk-empty-body"),i=I("div","oc-sdk-empty-action");r.append(o,s,i),e.append(r);let a=null,u=()=>{if(K(o,n.title),K(s,n.body),s.hidden=!n.body,i.hidden=!n.action,!n.action){a?.dispose(),a=null;return}let f={label:n.action.label,onClick:n.action.onClick};if(a)a.update(f);else a=je(i,{...f,variant:"outline",size:"sm"})};return u(),{update:(f)=>{n={...n,...f},u()},dispose:()=>{a?.dispose(),a=null,r.remove()}}};var Gi=A(()=>{At();ue();me()});var ao=(e,t={})=>{F(B);let n=t,r=I("span","oc-sdk oc-sdk-spinner");r.setAttribute("role","status");let o=I("span","oc-sdk-spinner-ring");o.setAttribute("aria-hidden","true");let s=I("span");r.append(o,s),e.append(r);let i=()=>{r.dataset.size=n.size??"default",K(s,n.label),s.hidden=!n.label,r.setAttribute("aria-label",n.label??"Loading")};return i(),{update:(a)=>{n={...n,...a},i()},dispose:()=>{r.remove()}}};var Hi=A(()=>{ue();me()});var co=(e,t)=>{F(B);let n=t,r=I("div","oc-sdk oc-sdk-banner"),o=I("div","oc-sdk-banner-text"),s=I("div","oc-sdk-banner-title"),i=I("div","oc-sdk-banner-body"),a=I("div","oc-sdk-banner-action");o.append(s,i),r.append(o,a),e.append(r);let u=null,f=()=>{if(r.dataset.tone=n.tone,r.setAttribute("role",n.tone==="error"||n.tone==="warning"?"alert":"status"),K(s,n.title),K(i,n.body),i.hidden=!n.body,a.hidden=!n.action,!n.action){u?.dispose(),u=null;return}let l={label:n.action.label,onClick:n.action.onClick};if(u)u.update(l);else u=je(a,{...l,variant:"outline",size:"xs"})};return f(),{update:(l)=>{n={...n,...l},f()},dispose:()=>{u?.dispose(),u=null,r.remove()}}};var ji=A(()=>{At();ue();me()});var Bi=A(()=>{ue();me()});var Hl=(e)=>Number.isFinite(e)?Math.min(100,Math.max(0,Math.floor(e))):0,lo=(e,t)=>{F(B);let n=t,r=I("div","oc-sdk oc-sdk-progress"),o=I("div","oc-sdk-progress-label"),s=I("span"),i=I("span","oc-sdk-progress-value"),a=I("span"),u=Me("check",14);i.append(u,a),o.append(s,i);let f=I("div","oc-sdk-progress-track");f.setAttribute("role","progressbar"),f.setAttribute("aria-valuemin","0"),f.setAttribute("aria-valuemax","100");let l=I("div","oc-sdk-progress-fill");f.append(l),r.append(o,f),e.append(r);let E=()=>{let _=Hl(n.value);if(It(l,n.tone),l.style.transform=`scaleX(${_/100})`,f.setAttribute("aria-valuenow",String(_)),n.label)f.setAttribute("aria-label",n.label);else f.removeAttribute("aria-label");K(s,n.label),K(a,`${_}%`);let d=_===100&&(!n.tone||n.tone==="neutral");ke(r,"data-done",d?"true":null),u.style.display=d?"":"none",o.hidden=!n.label};return E(),{update:(_)=>{n={...n,..._},E()},dispose:()=>{r.remove()}}};var Fi=A(()=>{gn();ue();ut();me()});var Vi=(e)=>e.filter((t)=>!("separator"in t)),jl=0,uo=(e,t)=>{F(B);let n=t,r=`oc-sdk-menu-${jl+=1}`,o=I("div","oc-sdk oc-sdk-menu");e.append(o);let s=I("div","oc-sdk oc-sdk-popup");s.setAttribute("role","menu"),s.tabIndex=-1;let i=null,a=null,u=je(o,{label:n.label,variant:n.variant,size:n.size,onClick:()=>{if(i)_();else d()}}),f=o.querySelector("button");f?.setAttribute("aria-haspopup","menu");let l=(T)=>{a=T,mn(s,s,r,T)},E=()=>{He(s);for(let T of n.items){if("separator"in T){let x=I("div","oc-sdk-separator");x.dataset.labeled="false",s.append(x);continue}s.append(fn(r,"menuitem",T,{hover:()=>l(T.id),pick:()=>S(T.id)}))}l(Vi(n.items).some((T)=>T.id===a)?a:null)},_=()=>{let T=i;i=null,T?.(),a=null,f?.setAttribute("aria-expanded","false")},d=()=>{if(i||!f)return;E(),i=_n(o,f,s,_),f.setAttribute("aria-expanded","true"),s.focus()},S=(T)=>{_(),f?.focus(),n.onSelect(T)},y=(T)=>{let x=Ne(T);if(x)T.preventDefault(),l(Be(Vi(n.items),a,x));else if(T.key==="Enter"||T.key===" "){if(T.preventDefault(),a)S(a)}else if(T.key==="Escape")T.preventDefault(),_(),f?.focus()},O=(T)=>{if(i&&!(T.relatedTarget instanceof Node&&o.contains(T.relatedTarget)))_()};return s.addEventListener("keydown",y),o.addEventListener("focusout",O),{update:(T)=>{if(n={...n,...T},u.update({label:n.label,variant:n.variant,size:n.size}),i)E()},dispose:()=>{_(),s.removeEventListener("keydown",y),o.removeEventListener("focusout",O),u.dispose(),o.remove()}}};var Xi=A(()=>{At();ue();eo();to();me()});var Wi=A(()=>{ue();me()});var po=A(()=>{xi();me();At();Ci();vi();Ui();Li();Di();gn();$i();Gi();Hi();ji();Bi();Fi();Xi();Wi()});var R,Fe=null,hn,Ki=()=>{let[e,t]=D(Fe);return V(()=>{if(hn.add(t),Fe)t(Fe);return()=>{hn.delete(t)}},[]),e};var _e=A(()=>{jr();po();ge();R=Hr(),hn=new Set;R.onReady((e)=>{Fe=e,Br(e,document.documentElement);for(let t of hn)t(e)});R.onItem((e)=>{if(!Fe||Fe.item===e)return;Fe={...Fe,item:e};for(let t of hn)t(Fe)})});var zi=(e,t)=>JSON.stringify({query:e,variables:t});var ie,L=async(e,t)=>{let n;try{n=await R.request({method:"POST",path:"/graphql",body:zi(e,t)})}catch(o){if(o instanceof v){if(o.code==="DISCONNECTED"||o.code==="NO_INTEGRATION")throw new ie("disconnected","Linear is not connected.");throw new ie("network",o.message||"Could not reach Linear.")}throw new ie("network",o instanceof Error?o.message:"Could not reach Linear.")}let r;try{r=JSON.parse(n.body)}catch{throw new ie("network",`Linear answered with status ${n.status}.`)}if(n.status===401)throw new ie("disconnected","Linear sign-in expired.");if(r.errors?.length){let o=r.errors[0],s=o.extensions?.code==="RATELIMITED"||o.extensions?.type==="ratelimited";throw new ie(s?"rate-limited":"graphql",o.message)}if(!r.data)throw new ie("graphql","Linear returned no data.");return r.data};var ye=A(()=>{jr();_e();ie=class ie extends Error{kind;constructor(e,t){super(t);this.kind=e}}});var qi=`
  query Viewer {
    viewer { id name displayName avatarUrl avatarBackgroundColor email organization { id name urlKey } teams(first: 50) { nodes { id } } }
  }
`,Ji=`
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
`,Yi=`
  query WorkflowStates($after: String) {
    workflowStates(first: 250, after: $after) {
      nodes { id name type color position team { id } }
      pageInfo { hasNextPage endCursor }
    }
  }
`,Qi=`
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
`,tt=`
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
`,Zi=`
  query StatusCounts($filter: IssueFilter, $after: String) {
    issues(first: 250, after: $after, filter: $filter) {
      nodes { state { id name type color position } team { id } }
      pageInfo { hasNextPage endCursor }
    }
  }
`,ea=`
  query StatusMine($filter: IssueFilter) {
    issues(first: 50, filter: $filter) {
      nodes { id identifier title url priority updatedAt state { id name type color position } team { id key } project { id name } }
      pageInfo { hasNextPage endCursor }
    }
  }
`,bt=(e)=>`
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
`,fo=`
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
`,ta=`
  query RepoAttachments($url: String!) {
    attachments(first: 100, filter: { url: { contains: $url } }) {
      nodes { url issue { id identifier team { id } project { id } } }
    }
  }
`,na=`
  query SearchProjects($term: String!) {
    searchProjects(term: $term, first: 20) { nodes { 
  id name slugId url icon color health progress startDate targetDate updatedAt
  status { id name type color }
  lead { id name displayName avatarUrl avatarBackgroundColor }
  teams(first: 10) { nodes { id key name } }
 } }
  }
`,ra=`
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
`,kt=`
  mutation IssueRelationCreate($input: IssueRelationCreateInput!) {
    issueRelationCreate(input: $input) { success }
  }
`,oa=`
  mutation DocumentCreate($input: DocumentCreateInput!) {
    documentCreate(input: $input) { success document { id title url updatedAt } }
  }
`,sa=`
  mutation DocumentUpdate($id: String!, $input: DocumentUpdateInput!) {
    documentUpdate(id: $id, input: $input) { success document { id title url updatedAt } }
  }
`,ia=`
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
`,aa=`
  mutation CommentCreate($input: CommentCreateInput!) {
    commentCreate(input: $input) { success comment { id body createdAt url user { id name displayName avatarUrl avatarBackgroundColor } } }
  }
`,ca=(e)=>`
  mutation NotificationsMarkRead($readAt: DateTime!) {
    ${e.map((t,n)=>`n${n}: notificationUpdate(id: ${JSON.stringify(t)}, input: { readAt: $readAt }) { success }`).join(`
    `)}
  }
`,tT;var Oe=A(()=>{tT={VIEWER:`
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
`,ISSUES_BY_IDENTIFIER:bt(["ENG-1","ENG-2"]),ISSUES_BY_KEYS:`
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
`,NOTIFICATIONS_MARK_READ:ca(["n1","n2"])}});var we=(e)=>{let t=e instanceof Error?e.message:String(e);if(e instanceof ie&&e.kind==="disconnected")return"Linear is not connected. Connect it in OpenChamber, then try again.";if(e instanceof ie&&e.kind==="rate-limited")return"Linear is limiting requests. Wait a minute, then try again.";if(/scope|permission|forbidden|not authori[sz]ed|access denied/i.test(t))return"Linear refused the change: this connection can read but not write. Reconnect Linear in OpenChamber's settings and allow write access.";return t||"Linear did not save the change."},Bl=(e)=>typeof e==="object"&&e!==null&&Array.isArray(e.issues),la=(e,t)=>Ms((n,r)=>{if((n.startsWith("issues:")||n.startsWith("view-issues:"))&&Bl(r)&&r.issues.some((o)=>o.id===e)){let{description:o,...s}=t;return{...r,issues:r.issues.map((i)=>i.id===e?{...i,...s}:i)}}if(n.startsWith("block:")&&r instanceof Map){let o=!1,s=new Map;for(let[i,a]of r)if(a.id!==e)s.set(i,a);else{let{description:u,...f}=t;s.set(i,{...a,...f}),o=!0}return o?s:r}if(n.startsWith("child-issues:")&&r instanceof Map){let o=!1,s=new Map;for(let[i,a]of r){if(!a.some((l)=>l.id===e)){s.set(i,a);continue}let{description:u,...f}=t;s.set(i,a.map((l)=>l.id===e?{...l,...f}:l)),o=!0}return o?s:r}if(n.startsWith("issue:")&&typeof r==="object"&&r!==null&&r.id===e){let{team:o,...s}=t;return{...r,...s}}return r}),Fl=(e)=>{if(!e.issueUpdate.success||!e.issueUpdate.issue)throw new ie("graphql","Linear did not save the change.");return e.issueUpdate.issue},Tn,Vl=(e,t)=>{let r=(Tn.get(e)??Promise.resolve()).then(t,t),o=r.then(()=>{return},()=>{return});return Tn.set(e,o),o.then(()=>{if(Tn.get(e)===o)Tn.delete(e)}),r},pt=async(e,t)=>{let n=la(e.id,t.patch);try{let r=await Vl(e.id,async()=>Fl(await L(ra,{id:e.id,input:t.input})));if("projectMilestoneId"in t.input&&(r.projectMilestone?.id??null)!==(t.input.projectMilestoneId??null))throw new ie("graphql",`Linear did not keep that milestone on ${e.identifier}. It may belong to another project, or the issue's project does not take milestones.`);la(e.id,{...r,...t.patch});let o=(s)=>setTimeout(s,1200);if(o(()=>it(`issue:${e.identifier}`)),"stateId"in t.input)j("children:");if("projectMilestoneId"in t.input||"projectId"in t.input){let s=()=>{j("issues:"),j("view-issues:"),j("milestone-counts:")};s(),o(s)}if("parentId"in t.input)j("issues:"),j("view-issues:"),j("children:");if(["releaseIds","addedReleaseIds","removedReleaseIds"].some((s)=>(s in t.input)))j("extras:"),j("issue-releases:");return r}catch(r){throw n(),r}},da=async(e)=>{let t=await L(ia,{input:e});if(!t.issueCreate.success||!t.issueCreate.issue)throw new ie("graphql","Linear did not create the issue.");if(j("issues:"),j("view-issues:"),"parentId"in e)j("children:");return t.issueCreate.issue},ua=async(e,t)=>{let n=await L(oa,{input:{issueId:e.id,...t}});if(!n.documentCreate.success)throw new ie("graphql","Linear did not create the document.");return it(`issue:${e.identifier}`),n.documentCreate.document},pa=async(e,t,n)=>{let r=await L(sa,{id:t,input:n});if(!r.documentUpdate.success)throw new ie("graphql","Linear did not update the document.");return it(`issue:${e.identifier}`),it(`document:${t}`),r.documentUpdate.document},fa=async(e,t)=>{if(!(await L(aa,{input:{issueId:e.id,body:t}})).commentCreate.success)throw new ie("graphql","Linear did not save the comment.");it(`issue:${e.identifier}`)};var Ve=A(()=>{ve();ye();Oe();Tn=new Map});var ya=()=>{};var Kl="plan",zl=(e)=>{if(typeof e!=="object"||e===null)return!1;let t=e;return["id","directory","sessionDirectory","sessionId","identifier","sessionTitle"].every((n)=>typeof t[n]==="string")&&typeof t.createdAt==="number"},xa=(e)=>Array.isArray(e?.handoffs)?e.handoffs.filter(zl):[],Ra=(e,t)=>{if(t&&(t.archivedAt!==null||t.activity==="running"||t.activity==="retrying"))return!1;return e.plan||t?.agent===Kl},ql,Jl=1e5,Aa=(e)=>e.replace(/^\s*#[ \t]+[^\n]*\n+/,""),Ia=(e,t,n)=>{let r=Aa(t.trim()).trim(),o=n?`${r}

**Full plan:** [Read the full plan document](${n})`:r,s=(e??"").replace(ql,"").trimEnd(),i=`---
## Plan

${o}`,a=s?`${s}

${i}`:i;return a.length>Jl?null:a},xn=6500,ba=(e)=>e.length>xn,Yl=(e)=>{if(e.length<=xn)return e;let t=e.slice(0,xn-1),n=t.lastIndexOf(`

`),r=t.lastIndexOf(" "),o=n>xn/2?n:r;return`${t.slice(0,o>0?o:t.length).trimEnd()}…`},ka=(e)=>Yl(Aa(e.trim()).trim()),Ot=(e)=>`${e.id}@${e.createdAt}`,Oa="The last reply in that session is not a plan. Ask the session to repeat the final plan in full, then try again.";var Rn=A(()=>{ya();ql=/\n*(?:^|\n)---\n+(?:## Plan|\*\*Plan from OpenChamber session:[^\n]*)\n[\s\S]*$/});var ty,Ql=(e,t)=>typeof e==="string"?e.replace(/\s+/g," ").trim().slice(0,t):"",mo=(e,t)=>{if(e===null||t.length===0)return null;let n=t[0];for(let r of t)if(Math.abs(r-e)<Math.abs(n-e)||Math.abs(r-e)===Math.abs(n-e)&&r>n)n=r;return n},wa=(e,t,n)=>[e.description,e.repository?`Target repository: \`${e.repository}\``:"",e.acceptance?`## Acceptance criteria

${e.acceptance}`:"",`Split out of ${t} by the plan in "${Ql(n,120)}". Created by Linear+.`].filter(Boolean).join(`

---

`),Ca=120000,An=(e)=>{if(typeof e!=="object"||e===null)return!1;let t=e;return["sessionId","identifier","directory","sessionTitle","state"].every((n)=>typeof t[n]==="string")&&typeof t.extras==="object"&&t.extras!==null&&Array.isArray(t.extras.issues)},In=(e,t)=>{let n=[];if(e.estimateSet!==void 0&&e.estimateSet!==null)n.push(`set the estimate of ${e.identifier} to ${t(e.estimateSet)}`);let r=e.created??[];if(r.length)n.push(`created ${r.length===1?r[0]:`${r.slice(0,-1).join(", ")} and ${r.at(-1)}`} for ${e.identifier}`);return n.length?n.join("; "):`nothing to change on ${e.identifier}`};var ft=A(()=>{ty=new RegExp("```linear-plan[^\\n]*\\n([\\s\\S]*?)```","g")});var ry,va=(e)=>{if(typeof e!=="object"||e===null)return!1;let t=e;return(t.recommendation==="workflow"||t.recommendation==="single"||t.recommendation==="lead")&&typeof t.reason==="string"&&Array.isArray(t.units)&&t.units.every((n)=>typeof n==="string")};var Pa=A(()=>{ry=new RegExp("```linear-workflow[^\\n]*\\n([\\s\\S]*?)```","g")});var wt=(e,t=new Date)=>{if(!e)return"";let n=/^\d{4}-\d{2}-\d{2}$/.test(e)?new Date(`${e}T00:00:00`):new Date(e);if(Number.isNaN(n.getTime()))return"";let r=n.getFullYear()===t.getFullYear();return n.toLocaleDateString("en-US",{month:"short",day:"numeric",...r?{}:{year:"numeric"}})},Ma=(e,t=new Date)=>{if(!e)return null;let n=new Date(/^\d{4}-\d{2}-\d{2}$/.test(e)?`${e}T00:00:00`:e);if(Number.isNaN(n.getTime()))return null;let r=new Date(t.getFullYear(),t.getMonth(),t.getDate()).getTime();return Math.round((n.getTime()-r)/86400000)},Ct=(e)=>`${Math.floor(Math.max(0,Math.min(1,e))*100)}%`,bn,kn,Zl,_o=(e,t)=>{if(e===null||e===void 0||t==="notUsed")return null;if(t==="tShirt")return Zl[e]??String(e);return String(e)};var rt=A(()=>{bn={onTrack:"On track",atRisk:"At risk",offTrack:"Off track"},kn={onTrack:"success",atRisk:"warning",offTrack:"error"},Zl={0:"0",1:"XS",2:"S",3:"M",5:"L",8:"XL",13:"XXL",21:"XXXL"}});var On=A(()=>{rt()});var wn=(e)=>e===0?5:e;var Eo=()=>{};var Ua,Na=(e,t)=>Ua.indexOf(e.type)-Ua.indexOf(t.type)||e.position-t.position,So=(e)=>`${e.type}|${e.name}`;var go=A(()=>{Eo();Ua=["triage","backlog","unstarted","started","completed","canceled","duplicate"]});var ed=(e)=>[...e??[]].sort(Na),td=(e,t,n=e)=>{let r=t?.trim().toLowerCase();return(r?n.find((o)=>o.name.trim().toLowerCase()===r):void 0)??e.find((o)=>/^in progress$/i.test(o.name.trim()))??e.find((o)=>/progress|doing|working|development|started/i.test(o.name))??e.find((o)=>!/block|hold|pause|wait|stuck/i.test(o.name))??e[0]??null},La=(e)=>/plan/i.test(e.name),nd=(e)=>ed(e).filter((t)=>t.type==="started"&&!La(t)),Da=(e,t,n)=>{if(["completed","canceled","duplicate"].includes(e.state.type))return null;if(e.state.type==="started"&&!La(e.state))return null;return td(nd(t),n)},rd,od=(e)=>{let t=e?rd[e.issueEstimationType]:void 0;if(!t)return[];return[...e.issueEstimationAllowZero?[0]:[],...t.base,...e.issueEstimationExtended?t.extended:[]]},ho=(e)=>od({issueEstimationType:e.issueEstimationType??"notUsed",issueEstimationAllowZero:e.issueEstimationAllowZero??!1,issueEstimationExtended:e.issueEstimationExtended??!1});var Cn=A(()=>{go();rd={exponential:{base:[1,2,4,8,16],extended:[32,64]},fibonacci:{base:[1,2,3,5,8],extended:[13,21]},linear:{base:[1,2,3,4,5],extended:[6,7]},tShirt:{base:[1,2,3,5,8],extended:[13,21]}}});var To=(e)=>{let t=new Map;for(let n of e){let[r,o]=n.split("-"),s=t.get(r)??[];s.push(Number(o)),t.set(r,s)}return{or:[...t].map(([n,r])=>({and:[{team:{key:{eqIgnoreCase:n}}},{number:{in:r}}]}))}};var yo=()=>{};var vn,sd=(e)=>{let t=2166136261;for(let n=0;n<e.length;n+=1)t^=e.charCodeAt(n),t=Math.imul(t,16777619)>>>0;return t.toString(36)},vt=(e)=>e.replace(/\/+$/,""),Mt=(e)=>vt(e).split("/").pop()??"",id=(e)=>e?.match(/^ref:\s*refs\/heads\/(.+?)\s*$/m)?.[1]||null,ad=(e)=>{let t=e.trim().replace(/\.git$/,"").replace(/\/+$/,""),n=t.match(/^[^@/\s]+@([^:/\s]+):(?!\d+\/)(.+)$/);if(n)return{host:n[1].toLowerCase(),path:n[2]};let r=t.match(/^[a-z+]+:\/\/(?:[^@/]+@)?([^:/]+)(?::\d+)?\/(.+)$/i);if(r)return{host:r[1].toLowerCase(),path:r[2]};return null},cd=(e)=>{if(!e)return null;let t=e.match(/\[remote "origin"\][^[]*?^\s*url\s*=\s*(\S+)/m)?.[1],n=e.match(/^\s*url\s*=\s*(\S+)/m)?.[1],r=t??n;return r?ad(r):null},xo=(e)=>{let t=e.match(/^https?:\/\/([^/]+)\/(.+?)\/-\/merge_requests\/\d+/i);if(t)return{host:t[1].toLowerCase(),path:t[2]};let n=e.match(/^https?:\/\/([^/]+)\/([^/]+\/[^/]+)\/pull\/\d+/i);if(n)return{host:n[1].toLowerCase(),path:n[2]};return null},ld,Ba=async(e,t)=>{let n=vt(t),r=(await e.listProjects().catch(()=>{return}))?.projects??[],o=r.find((_)=>vt(_.directory)===n)??null,s=null;for(let _ of o?[o]:r){let S=((await e.listWorktrees(_.id).catch(()=>{return}))?.worktrees??[]).find((y)=>vt(y.directory)===n);if(S){o=_,s=S.branch||null;break}}if(!s)s=id(await e.readFile(".git/HEAD"));let i=o?`p:${o.id}`:`d:${sd(n)}`,u=[...o?(await e.listSessions(o.id).catch(()=>{return}))?.sessions??[]:[]].sort((_,d)=>d.updatedAt-_.updatedAt),f=[],l=null;for(let _ of u){for(let d of _.links??[]){let S=d.url.match(ld)?.[1]?.toUpperCase();if(S&&!f.includes(S))f.push(S);if(!l&&d.kind==="change")l=xo(d.url)}for(let d of _.items){let S=d.data,y=typeof S?.identifier==="string"?S.identifier.toUpperCase():null;if(y&&!f.includes(y))f.push(y)}}let E=cd(await e.readFile(".git/config"));if(E)await e.setRepo(i,E).catch(()=>{return});else E=await e.getRepo(i).catch(()=>null)??l;return{key:i,ocProjectId:o?.id??null,projectDirectory:o?vt(o.directory):n,directory:n,branch:s,repo:E,linkedIssues:f.slice(0,20)}},Fa=(e,t)=>{let n=[];for(let r of e.matchAll(/(?:^|[^A-Za-z0-9])([A-Za-z][A-Za-z0-9]{0,6})-(\d+)(?![A-Za-z0-9])/g)){let o=r[1].toUpperCase(),s=`${o}-${r[2]}`;if(t.has(o)&&!n.includes(s))n.push(s)}return n},Pt=(e)=>e.toLowerCase().replace(/[^a-z0-9]/g,""),$a,dd=(e)=>{let t=[],n=(i,a,u)=>{if(Pt(i).length>=2&&!t.some((f)=>Pt(f.text)===Pt(i)))t.push({text:i,weight:a,label:u})},r=Mt(e.projectDirectory),o=e.repo?Mt(e.repo.path):"";if(n(r,1,`folder name "${r}"`),o)n(o,1,`repository "${o}"`);for(let i of[r,o].join("-").split(/[-_.\s]+/))if(i.length>=2&&!$a.has(i.toLowerCase()))n(i,0.8,`the word "${i}" in the repository name`);let s=e.repo?e.repo.path.split("/").slice(0,-1).reverse():[];for(let i of s)if(!$a.has(i.toLowerCase()))n(i,0.7,`repository group "${i}"`);return t},ud=(e,t)=>{let n=Pt(e),r=Pt(t);if(n.length<3||r.length<3)return 0;if(n===r)return 3;if(n.startsWith(r)||r.startsWith(n))return 2;if(n.includes(r)||r.includes(n))return 1;return 0},Ga=(e,t,n=1.4)=>{let r=null;for(let o of t)for(let s of e){let i=ud(o.name,s.text)*s.weight;if(o.key&&o.key.toLowerCase()===s.text.toLowerCase()&&o.key.length>=2)i=Math.max(i,2.5*s.weight);if(i>=n&&(!r||i>r.score))r={item:o,score:i,label:s.label}}return r},pd=(e)=>e.status.type!=="completed"&&e.status.type!=="canceled",fd=(e,t)=>{if(e.directory===e.projectDirectory)return null;let n=Mt(e.directory),r=Mt(e.projectDirectory),o=r&&n.toLowerCase().startsWith(`${r.toLowerCase()}-`)?n.slice(r.length+1):n,s=Fa(o,t)[0];return s&&o.toUpperCase().startsWith(s)?s:null},md=async(e,t,n)=>{let r=t.branch?Fa(t.branch,n).slice(0,3):[],o=fd(t,n),s=t.linkedIssues.slice(0,1),i=[...new Set([...r,...o?[o]:[],...s])];if(!i.length)return null;let a=await e.issuesByIdentifier(i).catch(()=>[]);for(let u of i){let f=a.find((l)=>l.identifier===u);if(f)return{identifier:f.identifier,title:f.title,url:f.url,teamKey:f.team.key,projectName:f.project?.name??null,from:r.includes(u)?"branch":u===o?"worktree":"session"}}return null},Ha=(...e)=>e.flatMap((t)=>Array.isArray(t)?t:t===void 0?[]:[t]).filter((t)=>typeof t==="string"),ja=(e)=>[...new Set(e)],_d=async(e,t,n)=>{let r;try{r=JSON.parse(t)}catch{return null}let o=Ha(r.teams,r.team).map((i)=>n.find((a)=>a.id===i||a.key.toLowerCase()===i.toLowerCase())?.id).filter((i)=>Boolean(i)),s=[];for(let i of Ha(r.projects,r.project)){let a=i.trim(),u=a.match(/linear\.app\/[^/]+\/project\/([^/?#]+)/i)?.[1]?.split("-").pop(),l=(await e.projectsByIds([u??a]).catch(()=>[]))[0]??(await e.searchProjects(a).catch(()=>[])).find((E)=>E.name.toLowerCase()===a.toLowerCase());if(l)s.push(l.id)}return o.length||s.length?{teamIds:ja(o),projectIds:ja(s)}:null},Va=async(e,t,n)=>{let r=new Set(n.map((E)=>E.key.toUpperCase())),o=await md(e,t,r),s=(E)=>({...E,work:o}),i=await e.getMapping(t.key);if(i&&(i.linearProjectIds.length||i.teamIds.length))return s({source:"mapping",inferred:!1,evidence:"saved for this folder",teamIds:i.teamIds,projectIds:i.linearProjectIds,mapping:i});let a=await e.readFile(".linear.json");if(a){let E=await _d(e,a,n);if(E)return s({source:"config",inferred:!1,evidence:".linear.json",...E,mapping:null})}if(t.repo){let E=await e.repoAttachments(`${t.repo.host}/${t.repo.path}/`).catch(()=>[]),_=new Map;for(let y of E)if(y.issue)_.set(y.issue.id,{team:y.issue.team.id,project:y.issue.project?.id??null});let d=new Map;for(let{team:y}of _.values())d.set(y,(d.get(y)??0)+1);let S=[...d.entries()].sort((y,O)=>O[1]-y[1])[0];if(S&&S[1]>=3){let y=new Map;for(let{team:x,project:w}of _.values())if(x===S[0]&&w)y.set(w,(y.get(w)??0)+1);let O=[...y.entries()].sort((x,w)=>w[1]-x[1])[0],T=O&&O[1]>=3&&O[1]/S[1]>=0.6?[O[0]]:[];return s({source:"repo",inferred:!0,evidence:`${S[1]} issues with merge requests in ${Mt(t.repo.path)}`,teamIds:[S[0]],projectIds:T,mapping:null})}}let u=dd(t),f=Ga(u,n);if(f)return s({source:"name",inferred:!0,evidence:f.label,teamIds:[f.item.id],projectIds:[],mapping:null});let l=u[0]?.text;if(l){let E=(await e.searchProjects(l).catch(()=>[])).filter(pd),_=Ga(u,E,2);if(_)return s({source:"name",inferred:!0,evidence:_.label,teamIds:[],projectIds:[_.item.id],mapping:null})}return s({source:"none",inferred:!1,evidence:"",teamIds:[],projectIds:[],mapping:null})};var Ro=A(()=>{vn={source:"none",inferred:!1,evidence:"",teamIds:[],projectIds:[],mapping:null,work:null},ld=/linear\.app\/[^/\s]+\/issue\/([A-Za-z][A-Za-z0-9]{0,6}-\d+)/i,$a=new Set(["api","app","apps","web","ui","service","services","svc","server","client","helm","chart","charts","terraform","tf","infra","argo","deploy","config","lib","libs","sdk","core","backend","frontend","mobile","ios","android","worker","shared","common","util","utils","tools","tool","kit","test","tests","docs","demo","example","examples","sandbox","extension","extensions"])});var Ed,Sd,Ao=(e)=>{let t=xo(e);if(t)return t;try{let n=new URL(e),r=n.hostname.toLowerCase(),o=n.pathname.replace(/^\/+|\/+$/g,"").replace(/\.git$/,"");if(/^api\/v\d+\/projects\/\d+/i.test(o)||/\/packages\//i.test(o)||/[()\[\]{}<>]/.test(o))return null;if(r==="gitlab.com"){let s=o.indexOf("/-/");if(s>=0)o=o.slice(0,s);return o.split("/").length>=2?{host:r,path:o}:null}if(r==="github.com"){let s=o.split("/");return s.length>=2?{host:r,path:s.slice(0,2).join("/")}:null}}catch{return null}return null},Pn=(e)=>`${e.host}/${e.path}`,gd=(e)=>{let t=new Map;for(let n of e.attachments?.nodes??[]){let r=Ao(n.url);if(r)t.set(Pn(r),r)}return[...t.values()]},hd=(e,t)=>{let n=[];for(let r of e.matchAll(Ed)){let o=r[1].toUpperCase();if(o!==t.toUpperCase()&&!n.includes(o))n.push(o);if(n.length>=25)break}return n},Io=async(e,t)=>{if(Sd.test(e))return e;let n=hd(e,t.identifier);if(!n.length)return e;let r=await L(fo,{filter:To(n)}),o=new Map;for(let f of[...t.links?.nodes??[],...t.attachments?.nodes??[]]){let l=Ao(f.url);if(l)o.set(Pn(l),l)}let s=n.flatMap((f)=>{let l=r.issues.nodes.find((_)=>_.identifier.toUpperCase()===f);if(!l)return[];let E=gd(l).filter((_)=>!o.has(Pn(_)));return E.length?[{issue:l,repositories:E}]:[]});if(!s.length)return e;let i=["## Related repositories","",...s.map(({issue:f,repositories:l})=>`- [${f.identifier}](${f.url}): ${l.map((E)=>`\`${Pn(E)}\``).join(", ")}`)].join(`
`),a=e.trim(),u=a.indexOf(`
`);if(/^#[ \t]+/.test(a)&&u>0)return`${a.slice(0,u)}

${i}

${a.slice(u).trimStart()}`;return`${i}

${a}`};var bo=A(()=>{yo();Ro();ye();Oe();Ed=/(?:^|[^A-Za-z0-9])([A-Za-z][A-Za-z0-9]{0,6}-\d{1,9})(?![A-Za-z0-9])/g,Sd=/^## Related repositories$/m});var Wa=A(()=>{yo();On();ye();bo();Oe()});var ot=async(e)=>{try{let t=await R.storage.get(e);return t===void 0||t===null?null:t}catch{return null}},ko=async(e,t)=>{try{return await R.storage.set(e,t),!0}catch{return!1}},za=(e)=>typeof e==="object"&&e!==null&&Array.isArray(e.linearProjectIds)&&Array.isArray(e.teamIds),qa=async(e)=>{let t=await ot(`map:${e}`);return za(t)?t:null},Mn=async(e,t)=>{let n=await ko(`map:${e}`,t);return await wo(),n},Ja=async(e)=>{try{await R.storage.delete(`map:${e}`)}catch{}wo()},Oo=async(e)=>{let t=await ot(`repo:${e}`);return t&&typeof t.host==="string"&&typeof t.path==="string"?t:null},Ya=async(e,t)=>{let n=await Oo(e);if(n?.host!==t.host||n.path!==t.path)await ko(`repo:${e}`,t)},Qa=async()=>await ot("pref:start-moves")!==!1,Za=async()=>await ot("pref:assign-me")===!0,ec=async(e)=>{let t=await ot(`pref:start-state:${e}`);return typeof t==="string"?t:null},tc=(e,t)=>ko(`pref:start-state:${e}`,t),Td,yd=async()=>{let e=await ot("pref:agents"),t={};for(let n of Td){let r=e?.[n];if(typeof r==="string"&&r.trim())t[n]=r.trim()}if(e?.reviewMode==="mr"||e?.reviewMode==="auto")t.reviewMode=e.reviewMode;if(e?.finishComments==="draft")t.finishComments="draft";if(e?.postPlan===!0)t.postPlan=!0;return t},wo=async(e={})=>{let t=[];try{t=await R.storage.keys()??[]}catch{return}let n={};for(let s of t.filter((i)=>i.startsWith("map:"))){let i=await ot(s);if(za(i)&&i.directory)n[i.directory]=i}let r=await yd(),o=Object.keys(r).length>0;if(e.allowEmpty===!1&&Object.keys(n).length===0&&!o)return;await de(R,"PUT","/config",{body:o?{directories:n,defaults:r}:{directories:n},name:"Linear+"})},Ka=!1,nc=async()=>{if(Ka)return;Ka=!0,await wo({allowEmpty:!1})};var mt=A(()=>{Ie();_e();Td=["planAgent","planModel","buildAgent","buildModel","aiReviewers"]});var rc=A(()=>{Ie();_e()});var Co=(e)=>e.replace(/\/+$/,""),oc=async(e)=>{if(!e)return null;try{let t=Co(e),n=(await R.listProjects())?.projects??[],r=n.find((o)=>Co(o.directory)===t);if(r)return r;for(let o of n)if(((await R.listWorktrees(o.id))?.worktrees??[]).some((i)=>Co(i.directory)===t))return o}catch{}return null},sc=async(e)=>{try{await R.openSession(e)}catch{}};var vo=A(()=>{_e();On();ze();rt();Cn();ft();Wa();ve();mt();Ve();rc()});var ic=async(e)=>{let t=await de(R,"GET","/handoffs",{query:{directory:e},name:"Linear+"});if(t.ok===!1)return[];let n=xa(t);if(!n.length)return n;let r=[];try{let o=await oc(e);if(o)r=(await R.listSessions(o.id))?.sessions??[]}catch{}return n.filter((o)=>Ra(o,r.find((s)=>s.id===o.sessionId)))},ac=async(e)=>(await de(R,"POST","/handoffs",{body:{id:e,action:"dismiss"},name:"Linear+"})).ok!==!1,cc=async(e)=>{let t=await de(R,"POST","/handoff",{body:{sessionId:e.source.sessionId,sessionDirectory:e.source.directory,sessionTitle:e.source.title,identifier:e.identifier,issueTitle:e.issueTitle,...e.force?{force:!0}:{},...e.model?{model:e.model}:{},...e.planText?{planText:e.planText}:{}},name:"Linear+"});if(t.ok===!1||typeof t.sessionId!=="string")throw Error(t.error??"The Linear+ service did not start the build.");return{sessionId:t.sessionId,directory:typeof t.directory==="string"?t.directory:e.source.directory}},Po=async(e)=>{let t=await de(R,"POST","/handoff",{body:{mode:"preview",sessionId:e.source.sessionId,sessionDirectory:e.source.directory,identifier:e.identifier,...e.planText?{planText:e.planText}:{}},name:"Linear+"});if(t.ok===!1||typeof t.plan!=="string")throw Error(t.error??"The Linear+ service could not read the plan.");return{plan:t.plan,postPlan:t.postPlan===!0,earlier:t.earlier===!0,isPlan:t.isPlan!==!1,lead:t.lead===!0,workflow:va(t.workflow)?t.workflow:null}},lc=async(e)=>{let t=await de(R,"GET","/handoffs",{query:{directory:e},name:"Linear+"}),n=t.ok===!1?[]:t.extras;return Array.isArray(n)?n.filter(An):[]},dc=async(e)=>{let t=await de(R,"GET","/extras",{query:{sessionId:e},name:"Linear+"});return t.ok!==!1&&An(t.extras)?t.extras:null},qe=async(e)=>{let t=await de(R,"POST","/handoffs",{body:e,name:"Linear+"});if(t.ok===!1)return null;if(e.action==="claim-extras"&&t.claimed!==!0)return null;return An(t.state)?t.state:null};var ze=A(()=>{Ie();Rn();_e();ft();Pa();vo()});var Mo,_t=async(e,t)=>{if(Mo.has(e.sessionId))return null;Mo.add(e.sessionId);try{let n=await qe({sessionId:e.sessionId,action:"claim-extras"});if(!n)return null;let r=n.estimateDone===!0,o=n.estimateSet??null,s=[...n.created??[]],i=(a)=>String(a);try{let a=(await L(tt,{id:n.identifier})).issue,u=a.team.states.nodes.find((_)=>_.type==="backlog")??a.team.states.nodes.find((_)=>_.type==="unstarted"),f=ho(a.team);if(i=(_)=>_o(_,a.team.issueEstimationType)??String(_),!r){let _=a.estimate===null?mo(n.extras.estimate,f):null;if(_!==null)await pt(a,{input:{estimate:_},patch:{estimate:_}}),o=_;r=!0}let l=t&&await Za().catch(()=>!1)?t:null;for(let _ of n.extras.issues.slice(s.length)){let d=mo(_.estimate,f),S=await da({teamId:a.team.id,title:_.title,description:wa(_,a.identifier,n.sessionTitle),...u?{stateId:u.id}:{},...a.project?{projectId:a.project.id}:{},..._.relationship==="child"?{parentId:a.id}:{},...d!==null?{estimate:d}:{},...l?{assigneeId:l}:{}});if(s.push(S.identifier),_.relationship==="blocks")await L(kt,{input:{issueId:S.id,relatedIssueId:a.id,type:"blocks"}});else if(_.relationship==="blockedBy")await L(kt,{input:{issueId:a.id,relatedIssueId:S.id,type:"blocks"}});else if(_.relationship!=="child")await L(kt,{input:{issueId:S.id,relatedIssueId:a.id,type:"related"}})}return{state:await qe({sessionId:n.sessionId,action:"extras-done",estimateDone:r,estimateSet:o,created:s})??{...n,state:"done",estimateDone:r,estimateSet:o,created:s},label:i}}catch(a){let u=we(a);return{state:await qe({sessionId:n.sessionId,action:"extras-failed",estimateDone:r,estimateSet:o,created:s,error:u})??{...n,state:"failed",estimateDone:r,estimateSet:o,created:s,error:u},label:i}}}finally{Mo.delete(e.sessionId)}};var Un=A(()=>{ye();rt();ze();Cn();ft();Oe();mt();Ve();Mo=new Set});var Ad=5,Nn=null,Id,fc=(e,t)=>{let n=Id.get(t);if(n!==void 0)return n;let r=Nn?.statesByTeam.get(e)?.filter((s)=>s.type==="started")??[],o=r.findIndex((s)=>s.id===t);return o<0?0.5:(o+1)/(r.length+1)},mc=()=>Nn?.viewer.id??null,bd=async()=>{let e=new Map,t=null;for(let n=0;n<Ad;n+=1){let r=await L(Yi,{after:t});for(let{team:o,...s}of r.workflowStates.nodes){let i=e.get(o.id)??[];i.push(s),e.set(o.id,i)}if(!r.workflowStates.pageInfo.hasNextPage)break;t=r.workflowStates.pageInfo.endCursor}for(let n of e.values())n.sort((r,o)=>r.position-o.position);return e},_c=async()=>{let[e,t,n]=await Promise.all([L(qi).then((r)=>r.viewer),L(Ji).then((r)=>r.teams.nodes),bd()]);return t.sort((r,o)=>r.name.localeCompare(o.name)),Nn={viewer:e,teams:t,teamsById:new Map(t.map((r)=>[r.id,r])),myTeamIds:new Set(e.teams?.nodes.map((r)=>r.id)??[]),statesByTeam:n},Nn},Ec="workspace",Uo=(e=!1)=>Ue(Ec,_c,e),Sc=()=>Ce(Ec,_c);var Ln=A(()=>{ve();ye();Oe();Id=new Map});var No=async(e,t,n=!1,r)=>{let{plan:o,isPlan:s}=await Po({source:t,identifier:e.identifier,...r?{planText:r}:{}});if(!s&&!n)throw Error(Oa);let i=(await L(tt,{id:e.identifier})).issue,a=await Io(o,i).catch(()=>o),u=`${e.identifier} plan: ${i.title}`.slice(0,200),f=i.documents?.nodes.find((d)=>i.description?.includes(d.url))??i.documents?.nodes.find((d)=>d.title===u),l=ba(a)?await(f?pa(i,f.id,{title:u,content:a}):ua(i,{title:u,content:a})):null,E=l?ka(a):a,_=Ia(i.description,E,l?.url);if(_===null)throw Error(`The description of ${e.identifier} would be too long with the plan in it.`);return await pt(i,{input:{description:_},patch:{description:_}}),{document:l}},Lo=(e)=>({sessionId:e.sessionId,directory:e.sessionDirectory,title:e.sessionTitle,agent:null,inWorktree:!0,updatedAt:e.createdAt}),kd=async(e,t,n)=>{let r=!1,o=!1,s=n.planText;try{let E=s??(await Po({source:t,identifier:e.identifier})).plan,_=await Io(E,e);if(_!==E)s=_}catch{}if(n.post){let E=await No(e,t,n.force,s);r=!0,o=Boolean(E.document)}let i=await dc(t.sessionId).catch(()=>null);if(i&&i.extras.issues.length===0&&(i.state==="pending"||i.state==="claimed"))await _t(i,mc()).catch(()=>null);let a=await cc({source:t,identifier:e.identifier,issueTitle:e.title,force:n.force,...n.model?{model:n.model}:{},...s?{planText:s}:{}}),u=n.state??Da(e,e.team.states.nodes,n.lastState),f=!1,l=null;if(n.move&&u)try{await pt(e,{input:{stateId:u.id},patch:{state:u}}),f=!0}catch(E){l=we(E)}return{sessionId:a.sessionId,target:u,moved:f,moveError:l,posted:r,postedDocument:o}},gc=async(e)=>{let t=(await L(tt,{id:e.identifier})).issue,[n,r]=await Promise.all([Qa().catch(()=>!0),ec(t.team.id).catch(()=>null)]),o=await kd(t,Lo(e),{move:n,post:e.postPlan===!0,lastState:r});if(o.moved&&o.target)tc(t.team.id,o.target.name).catch(()=>{return});return{...o,issue:t}};var Do=A(()=>{Rn();ze();Un();bo();Ln();ye();Cn();Oe();mt();Ve()});ht();ge();var fl=(e)=>{if(!e||typeof e!=="object")return!1;let t=Object.getPrototypeOf(e);return t===Object.prototype||t===null},Os=(e)=>JSON.stringify(e,(t,n)=>typeof n==="function"?"[fn]":n),ml=(e,t)=>{let n=e;for(let r of t){if(n===null||n===void 0)return;n=n[r]}return n},sr=(e,t)=>{let n=(r,o)=>{if(typeof r==="function")return(...s)=>{let i=ml(t.current,o);return typeof i==="function"?i(...s):void 0};if(Array.isArray(r))return r.map((s,i)=>n(s,[...o,i]));if(fl(r))return Object.fromEntries(Object.entries(r).map(([s,i])=>[s,n(i,[...o,s])]));return r};return n(e,[])};ht();ht();var _l=Symbol.for("pv"),El=0;function m(e,t,n,r,o,s){t||(t={});var i,a,u=t;if("ref"in u&&typeof e!="function")for(a in u={},t)a=="ref"?i=t[a]:u[a]=t[a];var f={type:e,props:u,key:n,ref:i,__k:null,__:null,__b:0,__e:null,__c:null,constructor:_l,__v:--El,__i:-1,__u:0};return(o||s)&&(f.__source=o,f.__self=s),G.vnode&&G.vnode(f),f}var ws=(...e)=>e.filter(Boolean).join(" "),ir=({tone:e,class:t})=>m("span",{class:ws("sui-dot",`sui-dot--${e}`,t)},void 0,!1,void 0,this),Cs=({children:e,class:t})=>m("span",{class:ws("sui-chip",t),children:e},void 0,!1,void 0,this);var vs=(e,t)=>{let n=Re(null),r=Re(null),o=Re(t);o.current=t;let s=Os(t),i=Re(!1);V(()=>{if(!n.current)return;return r.current=e(n.current,sr(o.current,o)),i.current=!0,()=>{r.current?.dispose(),r.current=null,i.current=!1}},[]);let a=Re(s);return V(()=>{if(!i.current||a.current===s)return;a.current=s,r.current?.update(sr(o.current,o))},[s]),n};Ie();ge();ve();Ie();ge();Ie();_e();ye();Oe();Ve();var Xl=(e)=>{if(typeof e!=="object"||e===null)return!1;let t=e;return typeof t.id==="string"&&typeof t.identifier==="string"&&typeof t.body==="string"},Wl=(e)=>Array.isArray(e?.drafts)?e.drafts.filter(Xl):[],ma=async(e)=>{let t=await de(R,"GET","/drafts",{query:{directory:e},name:"Linear+"});return t.ok===!1?[]:Wl(t)},_a=async(e,t)=>{let n=await L(bt([e.identifier])),r=Object.values(n).find((o)=>o!==null);if(!r)throw Error(`${e.identifier} was not found in Linear.`);await fa(r,t),await de(R,"POST","/drafts",{body:{id:e.id,action:"posted"},name:"Linear+"})},Ea=async(e)=>(await de(R,"POST","/drafts",{body:{id:e.id,action:"discard"},name:"Linear+"})).ok!==!1;_e();po();var Ee=(e,t="inline-flex")=>(n)=>{let r=vs(e,n);return m("span",{ref:r,style:{display:t}},void 0,!1,void 0,this)},ce=Ee(je),Sa=Ee(En),nt=Ee(Qr,"block"),vT=Ee(Zr,"block"),PT=Ee(ro),MT=Ee(uo),UT=Ee(oo),yn=Ee(ao),Ke=Ee(co,"block"),NT=Ee(io,"block"),ga=Ee(lo,"block"),LT=Ee(so,"block"),DT=Ee(no),ha=Ee(Sn),$T=Ee(Sn,"block"),GT=Ee(En,"block");Ve();var Ta=({draft:e,onDone:t})=>{let[n,r]=D(!1),[o,s]=D(e.body),[i,a]=D(null),u=async()=>{a("post");try{await _a(e,o),await H(R,"success",`Posted the summary on ${e.identifier}`),t()}catch(l){await H(R,"error",`Could not post on ${e.identifier}: ${we(l)}`),a(null)}},f=async()=>{if(a("discard"),await Ea(e))t();else await H(R,"error","Could not discard the draft. Try again."),a(null)};return m("div",{class:"lin-status-draft","data-draft":e.id,children:[m("div",{class:"lin-status-line lin-status-line--wrap",role:"button",tabIndex:0,"aria-expanded":n,onClick:()=>r(!n),onKeyDown:(l)=>{if(l.key==="Enter")r(!n)},children:[m("span",{class:"lin-status-label",title:e.sessionTitle,children:["Summary ready for ",m("span",{class:"sui-mono lin-status-ref",children:e.identifier},void 0,!1,void 0,this)]},void 0,!0,void 0,this),m("span",{class:"lin-status-actions",onClick:(l)=>l.stopPropagation(),children:[m(ce,{label:"Post",size:"xs",loading:i==="post",disabled:i!==null||!o.trim(),onClick:()=>{u()}},void 0,!1,void 0,this),m(ce,{label:"Discard",variant:"ghost",size:"xs",loading:i==="discard",disabled:i!==null,onClick:()=>{f()}},void 0,!1,void 0,this)]},void 0,!0,void 0,this)]},void 0,!0,void 0,this),n&&m(nt,{value:o,onChange:s,multiline:!0,rows:5,disabled:i!==null},void 0,!1,void 0,this)]},void 0,!0,void 0,this)};Ie();ge();ve();ze();_e();var uc=({blockers:e,accepted:t,onChange:n,action:r})=>{if(e.length===0)return null;let o=[...new Set(e.map((i)=>i.identifier))],s=e.map((i)=>`${i.blockedIdentifier?`${i.blockedIdentifier} is blocked by `:""}${i.identifier}: ${i.title} (${i.state.name}).`).join(" ");return m(fe,{children:[m(Ke,{tone:"warning",title:`Unresolved ${o.length===1?"blocking issue":"blocking issues"}: ${o.join(", ")}`,body:s},void 0,!1,void 0,this),m(ha,{label:r,description:"Proceed even though these blocking issues are not done.",checked:t,onChange:n},void 0,!1,void 0,this)]},void 0,!0,void 0,this)};ye();Oe();var xd=new Set(["completed","canceled","duplicate"]),Rd=(e,t)=>e.inverseRelations.nodes.filter((n)=>n.type==="blocks"&&!xd.has(n.issue.state.type)).map((n)=>({...n.issue,...t?{blockedIdentifier:t}:{}})),pc=async(e)=>{let t=(await L(tt,{id:e})).issue;return Rd(t)};Ie();ge();ve();_e();Do();Ve();var hc=({identifier:e,source:t,label:n="Write Plan",doneLabel:r="Plan Written",size:o="sm",variant:s="outline",disabled:i,onBusy:a})=>{let[u,f]=D(!1),[l,E]=D(!1),_=async()=>{f(!0),a?.(!0);try{let d=await No({identifier:e},t);E(!0),j("issue"),await H(R,"success",d.document?`Added a concise plan to ${e}, with the full plan in a linked document`:`Added the plan to ${e}`)}catch(d){await H(R,"error",`Could not add the plan to ${e}: ${we(d)}`)}finally{f(!1),a?.(!1)}};return m("span",{class:"lin-inline",title:`Adds the plan from ${t.title} to the end of ${e}'s description and starts nothing. A plan added before is replaced.`,children:m(ce,{label:l?r:n,variant:s,size:o,loading:u,disabled:i||u,onClick:()=>{_()}},void 0,!1,void 0,this)},void 0,!1,void 0,this)};Do();vo();Ve();var Tc=({handoff:e,onDone:t})=>{let[n,r]=D(null),[o,s]=D([]),[i,a]=D(!1),u=async()=>{r("build");try{if(!i){let E=await pc(e.identifier);if(E.length){s(E),r(null);return}}let l=await gc(e);if(l.moveError)await H(R,"error",`Build started, but ${e.identifier} was not moved: ${l.moveError}`);if(await H(R,"success",`${l.postedDocument?"Added a concise plan and full plan document to the issue and started":l.posted?"Added the plan to the issue and started":"Started"} a build for ${e.identifier}${l.moved?` and moved it to ${l.target.name}`:""}`),l.moved)j("status-");t(),await sc(l.sessionId)}catch(l){await H(R,"error",`Could not start the build: ${we(l)}`),r(null)}},f=async()=>{if(r("dismiss"),await ac(e.id))t();else await H(R,"error","Could not dismiss the plan. Try again."),r(null)};return m("div",{class:"lin-status-draft","data-handoff":e.id,children:[m(uc,{blockers:o,accepted:i,onChange:a,action:"Start build anyway"},void 0,!1,void 0,this),m("div",{class:"lin-status-line lin-status-line--wrap lin-status-line--static",children:[m("span",{class:"lin-status-label",title:e.sessionTitle,children:["Plan ready for ",m("span",{class:"sui-mono lin-status-ref",children:e.identifier},void 0,!1,void 0,this)]},void 0,!0,void 0,this),m("span",{class:"lin-status-actions",children:[m(ce,{label:e.postPlan?"Write Plan and Build":"Start Build",size:"xs",loading:n==="build",disabled:n!==null||o.length>0&&!i,onClick:()=>{u()}},void 0,!1,void 0,this),m(hc,{identifier:e.identifier,source:Lo(e),size:"xs",disabled:n!==null&&n!=="plan",onBusy:(l)=>r(l?"plan":null)},void 0,!1,void 0,this),m(ce,{label:"Dismiss",variant:"ghost",size:"xs",loading:n==="dismiss",disabled:n!==null,onClick:()=>{f()}},void 0,!1,void 0,this)]},void 0,!0,void 0,this)]},void 0,!0,void 0,this)]},void 0,!0,void 0,this)};var yc={state:{type:{nin:["completed","canceled","duplicate"]}}};var Dn=(e,t,n=!1)=>{let r=[];if(e.length){let o=[...e].sort();r.push({team:n?{or:[{id:{in:o}},{ancestors:{some:{id:{in:o}}}}]}:{id:{in:o}}})}if(t.length)r.push({project:{id:{in:[...t].sort()}}});if(!r.length)return null;return r.length===1?r[0]:{or:r}},$o=(...e)=>{let t=e.filter((n)=>Boolean(n));return t.length===1?t[0]:{and:t}},$n={assigned:{assignee:{isMe:{eq:!0}}},created:{creator:{isMe:{eq:!0}}},subscribed:{subscribers:{some:{isMe:{eq:!0}}}}};rt();ge();var xc=(e)=>{let t=e.trim().toLowerCase(),n=t.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/);if(n){let o=n[1].length===3?n[1].split("").map((s)=>s+s).join(""):n[1];return[parseInt(o.slice(0,2),16),parseInt(o.slice(2,4),16),parseInt(o.slice(4,6),16)]}let r=t.match(/^rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/);return r?[Number(r[1]),Number(r[2]),Number(r[3])]:null},Rc=([e,t,n])=>{let r=(o)=>{let s=o/255;return s<=0.03928?s/12.92:((s+0.055)/1.055)**2.4};return 0.2126*r(e)+0.7152*r(t)+0.0722*r(n)},Od=(e,t)=>{let[n,r]=[Rc(e),Rc(t)].sort((o,s)=>s-o);return(n+0.05)/(r+0.05)};var Ac=(e,t)=>{let n=xc(e),r=xc(t);if(!n||!r||Od(n,r)>=1.8)return e;return`color-mix(in srgb, ${e} 45%, var(--oc-fg))`};Ln();var Ic=()=>typeof document>"u"?"":getComputedStyle(document.documentElement).getPropertyValue("--oc-bg"),wd=(e)=>{if(e>=0.999)return"M7 3.2a3.8 3.8 0 1 1 0 7.6a3.8 3.8 0 1 1 0-7.6z";let t=e*Math.PI*2,n=7+3.8*Math.sin(t),r=7-3.8*Math.cos(t);return`M7 7L7 3.2A3.8 3.8 0 ${e>0.5?1:0} 1 ${n.toFixed(2)} ${r.toFixed(2)}z`},Go=({type:e,color:t,size:n=14,fill:r,teamId:o,stateId:s})=>{let i=t||"currentColor",a=Qe(()=>Ac(i,Ic()),[i,Ic()]),u={width:n,height:n,viewBox:"0 0 14 14","aria-hidden":!0,style:{flex:"none"}};switch(e){case"triage":return m("svg",{...u,children:[m("circle",{cx:"7",cy:"7",r:"6.25",fill:a},void 0,!1,void 0,this),m("path",{d:"M3.9 7h6.2M5.3 5.5 3.8 7l1.5 1.5M8.7 5.5 10.2 7 8.7 8.5",fill:"none",stroke:"var(--oc-bg)","stroke-width":"1.2","stroke-linecap":"round","stroke-linejoin":"round"},void 0,!1,void 0,this)]},void 0,!0,void 0,this);case"backlog":return m("svg",{...u,children:m("circle",{cx:"7",cy:"7",r:"5.5",fill:"none",stroke:a,"stroke-width":"1.5","stroke-dasharray":"1.2 2.1","stroke-linecap":"round"},void 0,!1,void 0,this)},void 0,!1,void 0,this);case"unstarted":return m("svg",{...u,children:m("circle",{cx:"7",cy:"7",r:"5.5",fill:"none",stroke:a,"stroke-width":"1.5"},void 0,!1,void 0,this)},void 0,!1,void 0,this);case"started":{let f=r??(o&&s?fc(o,s):0.5);return m("svg",{...u,children:[m("circle",{cx:"7",cy:"7",r:"5.5",fill:"none",stroke:a,"stroke-width":"1.5"},void 0,!1,void 0,this),m("path",{d:wd(f),fill:a},void 0,!1,void 0,this)]},void 0,!0,void 0,this)}case"completed":return m("svg",{...u,children:[m("circle",{cx:"7",cy:"7",r:"6.25",fill:a},void 0,!1,void 0,this),m("path",{d:"M4.3 7.2l1.9 1.9 3.5-3.7",fill:"none",stroke:"var(--oc-bg)","stroke-width":"1.5","stroke-linecap":"round","stroke-linejoin":"round"},void 0,!1,void 0,this)]},void 0,!0,void 0,this);case"canceled":case"duplicate":return m("svg",{...u,children:[m("circle",{cx:"7",cy:"7",r:"6.25",fill:a},void 0,!1,void 0,this),m("path",{d:"M4.8 4.8l4.4 4.4M9.2 4.8L4.8 9.2",fill:"none",stroke:"var(--oc-bg)","stroke-width":"1.5","stroke-linecap":"round"},void 0,!1,void 0,this)]},void 0,!0,void 0,this)}};Rn();_e();ye();_e();var Cd="open-target",vd="ext:linear-dashboard";var Ho=async(e)=>{try{await R.storage.set(Cd,{...e,at:Date.now()})}catch{return!1}try{return await R.openSurface(vd),!0}catch{return!1}};ge();ve();ye();Oe();ve();ye();Oe();var bc=new Map,kc=(e)=>{for(let t of e)bc.set(t.id,t);return e},Oc=(e)=>bc.get(e);var Gn=async(e)=>{if(!e.length)return[];let t=await L(Qi,{after:null,filter:{id:{in:[...e].sort()}}});return kc(t.projects.nodes)},wc=async(e)=>{let t=await L(na,{term:e});return kc(t.searchProjects.nodes)};var Hn=(e)=>{let t=e.length?`projects:${[...e].sort().join(",")}`:null;return Ce(t,()=>Gn(e))};ge();ve();ye();ze();Oe();var Pd={state:{type:{in:["triage","unstarted","started"]}}},Md=4,Ud=async(e)=>{let t=$o(Pd,e),n=[],r=null;for(let o=0;o<Md;o+=1){let s=await L(Zi,{filter:t,after:r});if(n.push(...s.issues.nodes),!s.issues.pageInfo.hasNextPage)return{nodes:n,capped:!1};r=s.issues.pageInfo.endCursor}return{nodes:n,capped:!0}},Nd=async(e)=>{let t=await L(ea,{filter:$o(yc,$n.assigned,e)});return{issues:t.issues.nodes,more:t.issues.pageInfo.hasNextPage}},Cc=(e)=>Ce(e?`status-counts:${JSON.stringify(e)}`:null,()=>Ud(e)),Ut=(e)=>Ce(e?`status-mine:${JSON.stringify(e)}`:null,()=>Nd(e)),vc=(e)=>Ce(e?`status-drafts:${e}`:null,()=>ma(e)),Pc=(e)=>Ce(e?`status-handoffs:${e}`:null,()=>ic(e));Ie();var Mc=(e,t)=>({id:e.id,name:e.name,url:e.url,status:e.status.name,health:e.health,progress:e.progress,targetDate:e.targetDate,teams:e.teams.nodes.map((n)=>n.key),...t?{text:t}:{}});var jo=(e)=>({identifier:e.identifier,title:e.title,state:e.state.name,url:e.url});rt();_e();On();var Ld=300000,Uc=new Map,Bo=async(e)=>{let t=JSON.stringify(e),n=`${e.directory}|${Object.keys(e).sort().join(",")}`,r=Uc.get(n);if(r&&r.signature===t&&Date.now()-r.at<Ld)return;Uc.set(n,{signature:t,at:Date.now()}),await de(R,"POST","/snapshot",{body:e,name:"Linear+"})},Nc=(e,t,n,r,o=[])=>({directory:e,teamKeys:o.map((s)=>s.key),teams:t.map((s)=>({id:s.id,key:s.key,name:s.name})),projects:n.map((s)=>Mc(s)),myIssues:r.map(jo)});var Dd="(none)";var Lc=(e,t,n)=>({directory:e||Dd,assignedIssues:t.map(jo),...n?{orgKey:n}:{}});mt();var Dc=({directory:e,workspace:t,state:n})=>{let r=[...n.detection.teamIds,...n.detection.projectIds],o=r.filter((E)=>t.teamsById.has(E)),s=r.filter((E)=>!t.teamsById.has(E)),i=Hn(s),a=Ut(Dn(o,s));V(()=>{nc()},[]);let u=o.map((E)=>t.teamsById.get(E)),f=(s.length===0||i.data!==void 0)&&a.data!==void 0,l=JSON.stringify([i.data?.map((E)=>[E.id,E.progress,E.health,E.status.name]),a.data?.issues.map((E)=>[E.identifier,E.state.name])]);return V(()=>{if(!n.detection.mapping||!f)return;Bo(Nc(e,u,i.data??[],a.data?.issues??[],t.teams))},[e,f,l,n.detection.mapping?.updatedAt]),null},$c=({directory:e,orgKey:t})=>{let n=Ut($n.assigned),r=JSON.stringify(n.data?.issues.map((o)=>[o.identifier,o.title,o.state.name]));return V(()=>{if(n.data)Bo(Lc(e,n.data.issues,t))},[e,r,t]),null};Ie();ge();ve();ze();_e();Un();ft();var $d=60000,jn=(e)=>Ce(e?`plan-extras:${e}`:null,()=>lc(e)),Gc=new Map,Gd=(e,t)=>e.state==="pending"||e.state==="claimed"&&t-(e.claimedAt??0)>Ca,Hc=({directory:e,viewerId:t})=>{let n=jn(e);return V(()=>{let r=setInterval(()=>{if(document.visibilityState==="visible")n.refresh()},$d);return()=>clearInterval(r)},[e]),V(()=>{let r=Date.now();for(let o of n.data??[]){let s=`${o.sessionId}:${o.at}`;if(o.extras.issues.length>0)continue;if(!Gd(o,r)||Gc.get(s)==="done")continue;_t(o,t).then(async(i)=>{if(!i)return;Gc.set(s,i.state.state==="done"?"done":"failed");let a=In(i.state,i.label);if(i.state.state==="done")await H(R,"success",`Plan for ${o.identifier}: ${a}.`);else await H(R,"error",`Plan for ${o.identifier}: ${i.state.error??"a write failed"}. ${i.state.created?.length||(i.state.estimateSet??null)!==null?`Done so far: ${a}. `:""}Retry is in Work Status.`);j("issue"),j("status-"),n.refresh()})}},[n.data,t]),null},jc=({directory:e})=>{let t=jn(e),[n,r]=D(null),o=(t.data??[]).filter((i)=>i.state==="failed");if(!o.length)return null;let s=async(i)=>{if(r(i.sessionId),!await qe({sessionId:i.sessionId,action:"retry-extras"}))await H(R,"error","Could not retry. Try again.");r(null),t.refresh()};return m(fe,{children:o.map((i)=>m("div",{class:"lin-status-draft","data-extras":i.sessionId,children:m("div",{class:"lin-status-line lin-status-line--wrap",children:[m("span",{class:"lin-status-label",title:i.error??"",children:["Plan for ",m("span",{class:"sui-mono lin-status-ref",children:i.identifier},void 0,!1,void 0,this),": estimate or issues not written"]},void 0,!0,void 0,this),m("span",{class:"lin-status-actions",children:m(ce,{label:"Retry",size:"xs",loading:n===i.sessionId,disabled:n!==null,onClick:()=>{s(i)}},void 0,!1,void 0,this)},void 0,!1,void 0,this)]},void 0,!0,void 0,this)},i.sessionId,!1,void 0,this))},void 0,!1,void 0,this)};Ie();ge();ve();ze();_e();Un();ft();Ve();ge();var Bc=({title:e,onClose:t,footer:n,wide:r,children:o})=>{let s=Re(null);return V(()=>{let i=(u)=>{if(u.key!=="Escape")return;u.stopPropagation(),t()};window.addEventListener("keydown",i,!0);let a=setTimeout(()=>s.current?.querySelector('input, textarea, [role="combobox"], button.oc-sdk-trigger')?.focus(),30);return()=>{window.removeEventListener("keydown",i,!0),clearTimeout(a)}},[]),m("div",{class:"lin-modal-backdrop",onMouseDown:(i)=>{if(i.target===i.currentTarget)t()},children:m("div",{ref:s,class:r?"lin-modal lin-modal--wide":"lin-modal",role:"dialog","aria-modal":"true","aria-label":e,children:[m("h2",{class:"lin-modal-title",children:e},void 0,!1,void 0,this),m("div",{class:"lin-modal-body",children:o},void 0,!1,void 0,this),n&&m("div",{class:"lin-modal-foot",children:n},void 0,!1,void 0,this)]},void 0,!0,void 0,this)},void 0,!1,void 0,this)};var Hd=[{id:"child",label:"Child of the planned issue"},{id:"blocks",label:"Blocks the planned issue"},{id:"blockedBy",label:"Blocked by the planned issue"},{id:"related",label:"Related follow-up"}],jd=({state:e,viewerId:t,onClose:n,onCreated:r})=>{let[o,s]=D(e.extras.issues.map((d)=>({...d,relationship:d.relationship??"related"}))),[i,a]=D(!1),[u,f]=D(null),l=e.state==="failed"||(e.created?.length??0)>0,E=(d,S)=>s((y)=>y.map((O,T)=>T===d?{...O,...S}:O)),_=async()=>{a(!0),f(null);try{let d=await qe({sessionId:e.sessionId,action:e.state==="failed"?"retry-extras":"update-extras",...e.state==="failed"?{}:{issues:o}});if(!d)throw Error("Linear+ could not save the reviewed work items.");let S=await _t(d,t);if(!S)throw Error("Another Linear+ frame is writing these work items.");if(S.state.state==="failed")throw Error(S.state.error??"Linear refused a work item.");await H(R,"success",`Plan for ${e.identifier}: ${In(S.state,S.label)}.`),j("issue"),j("children:"),j("status-"),r()}catch(d){f(we(d))}finally{a(!1)}};return m(Bc,{title:`Review work items for ${e.identifier}`,onClose:n,footer:m(fe,{children:[m(ce,{label:"Cancel",variant:"ghost",size:"sm",disabled:i,onClick:n},void 0,!1,void 0,this),m(ce,{label:i?"Creating...":l?"Retry Work Items":`Create ${o.length} ${o.length===1?"Work Item":"Work Items"}`,size:"sm",disabled:i||o.length===0,onClick:()=>{_()}},void 0,!1,void 0,this)]},void 0,!0,void 0,this),children:m("div",{class:"lin-stack",children:[m("div",{class:"sui-small sui-muted",children:"Child issues are required for the planned issue's acceptance criteria. Blocks and blockedBy create dependency relations. Related is for independent follow-up work. Nothing is created until you click the create button."},void 0,!1,void 0,this),l&&m(Ke,{tone:"warning",title:"A previous write needs retry",body:"Retry keeps the original work items so an issue already created is never duplicated."},void 0,!1,void 0,this),o.map((d,S)=>m("section",{class:"lin-work-item",children:[m("div",{class:"lin-work-item-head",children:[m("strong",{children:["Work item ",S+1]},void 0,!0,void 0,this),m("span",{class:"sui-grow"},void 0,!1,void 0,this),!l&&m(ce,{label:"Remove",variant:"ghost",size:"xs",disabled:i,onClick:()=>s((y)=>y.filter((O,T)=>T!==S))},void 0,!1,void 0,this)]},void 0,!0,void 0,this),m(nt,{label:"Title",value:d.title,onChange:(y)=>E(S,{title:y}),disabled:l||i},void 0,!1,void 0,this),m(Sa,{label:"Relationship",value:d.relationship??"related",options:Hd,onChange:(y)=>E(S,{relationship:y}),disabled:l||i},void 0,!1,void 0,this),m(nt,{label:"Target repository",value:d.repository??"",onChange:(y)=>E(S,{repository:y}),placeholder:"gitlab.com/group/repository",mono:!0,disabled:l||i},void 0,!1,void 0,this),m(nt,{label:"Description",value:d.description,onChange:(y)=>E(S,{description:y}),multiline:!0,rows:3,disabled:l||i},void 0,!1,void 0,this),m(nt,{label:"Acceptance criteria",value:d.acceptance??"",onChange:(y)=>E(S,{acceptance:y}),multiline:!0,rows:2,disabled:l||i},void 0,!1,void 0,this)]},`${S}:${d.title}`,!0,void 0,this)),u&&m(Ke,{tone:"error",title:"Could not create the work items",body:u},void 0,!1,void 0,this)]},void 0,!0,void 0,this)},void 0,!1,void 0,this)},Fc=({directory:e,viewerId:t})=>{let n=jn(e),[r,o]=D(null),s=(n.data??[]).filter((i)=>i.state==="pending"&&i.extras.issues.length>0);return m(fe,{children:[s.map((i)=>m("div",{class:"lin-status-draft","data-review-extras":i.sessionId,children:m("div",{class:"lin-status-line lin-status-line--wrap",children:[m("span",{class:"lin-status-label",children:["Plan for ",m("span",{class:"sui-mono lin-status-ref",children:i.identifier},void 0,!1,void 0,this),": ",i.extras.issues.length," proposed work ",i.extras.issues.length===1?"item":"items"]},void 0,!0,void 0,this),m("span",{class:"lin-status-actions",children:m(ce,{label:"Review Work Items",size:"xs",onClick:()=>o(i)},void 0,!1,void 0,this)},void 0,!1,void 0,this)]},void 0,!0,void 0,this)},i.sessionId,!1,void 0,this)),r&&m(jd,{state:r,viewerId:t,onClose:()=>o(null),onCreated:()=>{o(null),n.refresh()}},void 0,!1,void 0,this)]},void 0,!0,void 0,this)};rt();go();Eo();var Bd={started:0,unstarted:1,triage:2,backlog:3},Bn=(e)=>Bd[e]??9,Vc=(e)=>{let t=new Map;for(let{state:n,team:r}of e){let o=So(n),s=t.get(o);if(s)s.count+=1;else t.set(o,{key:o,name:n.name,type:n.type,color:n.color,position:n.position,count:1,teamId:r.id,stateId:n.id})}return[...t.values()].sort((n,r)=>Bn(n.type)-Bn(r.type)||n.position-r.position||n.name.localeCompare(r.name))},Fd=6,Xc=(e,t=Fd)=>({shown:e.slice(0,t),hidden:e.slice(t)}),Vd=5,Wc=(e,t=Vd)=>[...e].sort((n,r)=>Bn(n.state.type)-Bn(r.state.type)||wn(n.priority)-wn(r.priority)||r.updatedAt.localeCompare(n.updatedAt)).slice(0,t),Xd=(e,t=new Date)=>{let n=Ma(e,t);if(n===null)return null;if(n<0)return"ended";if(n===0)return"ends today";return n===1?"1 day left":`${n} days left`},Kc=(e,t,n=new Date)=>[t?`${t} cycle ${e.number}`:`Cycle ${e.number}`,Ct(e.progress),Xd(e.endsAt,n)].filter(Boolean).join(" · ");Ie();ge();var zc=(e,t,n,r,o)=>{let s=[...n,...r],i=e?.activeProjectId;return{...e??{},directory:t,linearProjectIds:r,teamIds:n,activeProjectId:s.length===1?s[0]:i&&s.includes(i)?i:s[0]??"all",finishComments:e?.finishComments??"off",updatedAt:o}};Ro();_e();ye();Oe();mt();var Wd=/^[A-Za-z][A-Za-z0-9]{0,6}-\d+$/,qc={listProjects:()=>R.listProjects(),listWorktrees:(e)=>R.listWorktrees(e),listSessions:(e)=>R.listSessions(e),readFile:(e)=>R.readFile(e).then((t)=>t?.content??null,()=>null),getMapping:qa,getRepo:Oo,setRepo:Ya,issuesByIdentifier:async(e)=>{let t=e.filter((r)=>Wd.test(r));if(!t.length)return[];let n=await L(bt(t));return Object.values(n).filter((r)=>Boolean(r))},repoAttachments:async(e)=>(await L(ta,{url:e})).attachments.nodes,searchProjects:wc,projectsByIds:Gn},Fo=(e,t)=>e.teamsById.get(t)?.name??Oc(t)?.name??"Unknown",Jc=(e,t)=>{let[n,r]=D(null),[o,s]=D(vn),[i,a]=D(!1),[u,f]=D(0),l=Re(0);V(()=>{a(!1)},[e]),V(()=>{if(!t)return;let x=++l.current;if(!e){r(null),s(vn),a(!0);return}(async()=>{let w=await Ba(qc,e),P=await Va(qc,w,t.teams).catch(()=>vn);if(x!==l.current)return;let ee=P.teamIds.filter((X)=>t.teamsById.has(X)),le=P.projectIds.length?await Gn(P.projectIds).catch(()=>[]):[],pe=P.projectIds.filter((X)=>le.some((b)=>b.id===X));if(x!==l.current)return;r(w),s({...P,teamIds:ee,projectIds:pe}),a(!0)})()},[e,t,u]);let E=De(()=>f((x)=>x+1),[]),_=De(async(x,w)=>{if(!n)return!1;let P=zc(o.mapping,n.projectDirectory,x,w,Date.now());s((le)=>({...le,source:"mapping",inferred:!1,evidence:"saved for this folder",teamIds:x,projectIds:w,mapping:P}));let ee=await Mn(n.key,P);if(!ee)await H(R,"error","Could not save this folder's choice. It applies until you reload.");return ee},[n,o]),d=De(async()=>{if(!await _(o.teamIds,o.projectIds))return;let x=t?[...o.teamIds,...o.projectIds].map((w)=>Fo(t,w)).join(", "):"";await H(R,"success",x?`Pinned ${x} to this folder`:"Pinned to this folder")},[_,o,t]),S=De(async()=>{if(!n)return;await Ja(n.key),E()},[n,E]),y=De((x)=>{if(!n||!o.mapping)return;let w={...o.mapping,activeProjectId:x,updatedAt:Date.now()};s((P)=>({...P,mapping:w})),Mn(n.key,w)},[n,o]),O=De(async(x)=>{if(!n||!o.mapping)return!1;let w={...o.mapping,...x,updatedAt:Date.now()};s((ee)=>({...ee,mapping:w}));let P=await Mn(n.key,w);if(!P)await H(R,"error","Could not save the setting. It applies until you reload.");return P},[n,o]),T=o.teamIds.length+o.projectIds.length>0;return{place:n,detection:o,settled:i,mapped:T,refresh:E,save:_,pin:d,clear:S,setActive:y,update:O}};Ln();var Kd=3,zd=2,Qc="refresh",Vo=new Set;R.onStatusControl((e)=>{if(e.id===Qc)for(let t of Vo)t()});var qd=(e)=>{let t=[...e.detection.teamIds,...e.detection.projectIds],n=e.detection.mapping?.activeProjectId??t[0]??"all";return n==="all"||!t.includes(n)?t:[n]},Yc=(e)=>e.targetDate?`target ${wt(e.targetDate)}`:"no target date",Jd=({projects:e})=>{if(e.length===1){let t=e[0],n=t.health?kn[t.health]:void 0;return m("div",{class:"lin-status-block",children:[m(ga,{label:t.name,value:t.progress*100,tone:n},void 0,!1,void 0,this),m("div",{class:"sui-row sui-small sui-muted",children:[t.health&&m(ir,{tone:kn[t.health]},void 0,!1,void 0,this),m("span",{children:[t.health?bn[t.health]:t.status.name,Yc(t)].join(" · ")},void 0,!1,void 0,this)]},void 0,!0,void 0,this)]},void 0,!0,void 0,this)}return m("div",{class:"lin-status-block",children:e.slice(0,Kd).map((t)=>m("div",{class:"lin-status-project",title:`${t.name}: ${t.health?bn[t.health]:t.status.name}, ${Yc(t)}`,children:[m(ir,{tone:t.health?kn[t.health]:"muted"},void 0,!1,void 0,this),m("span",{class:"lin-ellipsis sui-grow",children:t.name},void 0,!1,void 0,this),m("span",{class:"sui-muted sui-small",children:Ct(t.progress)},void 0,!1,void 0,this),m("span",{class:"sui-muted sui-small lin-status-date",children:t.targetDate?wt(t.targetDate):""},void 0,!1,void 0,this)]},t.id,!0,void 0,this))},void 0,!1,void 0,this)},Yd=(e,t,n)=>{let r=new Set(t.filter((o)=>e.teamsById.has(o)));for(let o of n)for(let s of o.teams.nodes)r.add(s.id);return[...r].map((o)=>e.teamsById.get(o)).filter((o)=>Boolean(o?.activeCycle))},Qd=({issue:e,onOpen:t})=>m("div",{class:"lin-status-line",role:"button",tabIndex:0,"data-issue":e.identifier,title:`${e.identifier} ${e.title} (${e.state.name})`,onClick:t,onKeyDown:(n)=>{if(n.key==="Enter")t()},children:[m(Go,{type:e.state.type,color:e.state.color,teamId:e.team.id,stateId:e.state.id,size:13},void 0,!1,void 0,this),m("span",{class:"sui-mono sui-muted lin-status-key",children:e.identifier},void 0,!1,void 0,this),m("span",{class:"lin-ellipsis sui-grow",children:e.title},void 0,!1,void 0,this)]},void 0,!0,void 0,this),Fn=({children:e,action:t})=>m("div",{class:"sui-row",children:[m("span",{class:"sui-muted sui-grow",children:e},void 0,!1,void 0,this),t&&m(ce,{label:t.label,variant:"outline",size:"xs",onClick:t.onClick},void 0,!1,void 0,this)]},void 0,!0,void 0,this),Zd=({directory:e,sessionId:t,workspace:n,state:r})=>{let o=qd(r),s=o.filter((b)=>n.teamsById.has(b)),i=o.filter((b)=>!n.teamsById.has(b)),a=Dn(s,i),u=Hn(i),f=Cc(a),l=Ut(a),E=vc(e),_=Pc(e),[d,S]=D(new Set),y=r.place?.key??"",O=Yd(n,o,u.data??[]).slice(0,zd),T=Qe(()=>Xc(Vc(f.data?.nodes??[])),[f.data]),x=Qe(()=>Wc(l.data?.issues??[]),[l.data]),w=(E.data??[]).filter((b)=>!d.has(Ot(b))),P=(_.data??[]).filter((b)=>(!t||b.sessionId===t)&&!d.has(Ot(b))),ee=async(b)=>{if(!await Ho({placeKey:y,issue:b}))await H(R,"info",`Open the Linear panel to see ${b}.`)},le=i.length>0&&u.loading&&!u.data||f.loading&&!f.data||l.loading&&!l.data,pe=[u.error,f.error,l.error].find((b)=>b!==void 0&&b!==null),X=[u.data?.length?"project":"",O.length?"cycle":"",T.shown.length?"chips":"",x.length?"mine":"",P.length?"plans":"",w.length?"drafts":""].filter(Boolean);return m(fe,{children:[r.detection.inferred&&m("div",{class:"lin-status-hint sui-small",children:[m("span",{class:"sui-muted sui-grow lin-ellipsis",title:`Detected from ${r.detection.evidence}`,children:[eu(n,r)," (detected from ",r.detection.evidence,")"]},void 0,!0,void 0,this),m(ce,{label:"Pin",variant:"outline",size:"xs",onClick:()=>{r.pin()}},void 0,!1,void 0,this)]},void 0,!0,void 0,this),P.map((b)=>m(Tc,{handoff:b,onDone:()=>{S((Y)=>new Set(Y).add(Ot(b))),_.refresh()}},b.id,!1,void 0,this)),m(Fc,{directory:e,viewerId:n.viewer.id},void 0,!1,void 0,this),m(jc,{directory:e},void 0,!1,void 0,this),w.map((b)=>m(Ta,{draft:b,onDone:()=>{S((Y)=>new Set(Y).add(Ot(b))),E.refresh()}},b.id,!1,void 0,this)),u.data?.length?m(Jd,{projects:u.data},void 0,!1,void 0,this):null,O.map((b)=>m("div",{class:"sui-small",children:Kc(b.activeCycle,O.length>1?b.key:null)},b.id,!1,void 0,this)),T.shown.length>0&&m("div",{class:"sui-row",children:[T.shown.map((b)=>m(Cs,{children:[m(Go,{type:b.type,color:b.color,teamId:b.teamId,stateId:b.stateId,size:12},void 0,!1,void 0,this),b.count," ",b.name]},b.key,!0,void 0,this)),T.hidden.length>0&&m("span",{class:"sui-muted sui-small",title:T.hidden.map((b)=>`${b.count} ${b.name}`).join(", "),children:["+",T.hidden.length," more"]},void 0,!0,void 0,this),f.data?.capped&&m("span",{class:"sui-muted sui-small",children:["counted the first ",f.data.nodes.length.toLocaleString("en-US")]},void 0,!0,void 0,this)]},void 0,!0,void 0,this),x.length>0&&m("div",{class:"lin-status-block",children:[m("div",{class:"lin-subheading",children:["My issues",l.data?.more?" (first 50)":""]},void 0,!0,void 0,this),x.map((b)=>m(Qd,{issue:b,onOpen:()=>{ee(b.identifier)}},b.id,!1,void 0,this))]},void 0,!0,void 0,this),le&&!X.length&&m(yn,{size:"sm",label:"Loading Linear"},void 0,!1,void 0,this),pe!==void 0&&!X.length&&m(tu,{error:pe},void 0,!1,void 0,this),!le&&pe===void 0&&!X.length&&m(Fn,{children:"Nothing open for this folder in Linear."},void 0,!1,void 0,this)]},void 0,!0,void 0,this)},eu=(e,t)=>[...t.detection.teamIds,...t.detection.projectIds].map((n)=>Fo(e,n)).join(", "),tu=({error:e})=>m(Ke,{tone:"error",title:"Could not load Linear",body:e instanceof Error?e.message:String(e)},void 0,!1,void 0,this),Zc=()=>{let e=Ki(),t=Sc(),n=e?.directory??null,r=Jc(n,t.data),o=Re(null),[s,i]=D(!1);V(()=>{let l=o.current;if(!l)return;let E=new ResizeObserver(()=>{R.setHeight(Math.ceil(l.getBoundingClientRect().height)).catch(()=>{return})});return E.observe(l),()=>E.disconnect()},[]);let a=De(()=>{j(""),r.refresh(),Uo(!0).then(()=>H(R,"success","Linear refreshed"),()=>H(R,"error","Could not refresh Linear. Check the connection and try again."))},[r.refresh]),u=Re(a);u.current=a,V(()=>{let l=()=>u.current();return Vo.add(l),()=>{Vo.delete(l)}},[]),V(()=>{if(!e?.features?.statusControls){i(!1);return}let l=()=>R.setStatusControls([{kind:"button",id:Qc,label:"Refresh"}]).then(()=>i(!0),()=>i(!1));return l(),R.onDirectory(()=>{l()})},[e?.features?.statusControls]),V(()=>{let l=setInterval(()=>{if(document.visibilityState!=="visible")return;j("status-"),j("projects:"),Uo(!0).catch(()=>{return})},60000);return()=>clearInterval(l)},[]);let f=(()=>{if(!e)return m(yn,{size:"sm",label:"Loading"},void 0,!1,void 0,this);if(!n)return m(Fn,{children:"Open a project to see its Linear work."},void 0,!1,void 0,this);if(t.error&&!t.data){let E=t.error instanceof ie?t.error:new ie("network",String(t.error));return E.kind==="disconnected"?m(Fn,{action:{label:"Connect",onClick:()=>{R.oauthStart()}},children:"Linear is not connected."},void 0,!1,void 0,this):m(Ke,{tone:"error",title:"Could not load Linear",body:E.message,action:{label:"Retry",onClick:()=>t.refresh()}},void 0,!1,void 0,this)}if(!t.data||!r.settled)return m(yn,{size:"sm",label:"Loading Linear"},void 0,!1,void 0,this);let l=m($c,{directory:n,orgKey:t.data.viewer.organization?.urlKey??null},void 0,!1,void 0,this);if(!r.mapped)return m(fe,{children:[l,m(Fn,{action:{label:"Pick",onClick:()=>{nu(r.place?.key??"")}},children:"Pick a Linear project"},void 0,!1,void 0,this)]},void 0,!0,void 0,this);return m(fe,{children:[l,m(Dc,{directory:n,workspace:t.data,state:r},void 0,!1,void 0,this),m(Hc,{directory:n,viewerId:t.data.viewer.id},void 0,!1,void 0,this),m(Zd,{directory:n,sessionId:e.session?.id??null,workspace:t.data,state:r},void 0,!1,void 0,this)]},void 0,!0,void 0,this)})();return m("div",{class:"lin-status",ref:o,children:[f,!s&&e&&n&&r.settled&&m("div",{class:"lin-status-refresh",children:m(ce,{label:"Refresh",variant:"ghost",size:"xs",onClick:a},void 0,!1,void 0,this)},void 0,!1,void 0,this)]},void 0,!0,void 0,this)},nu=async(e)=>{if(!await Ho({placeKey:e,view:"picker"}))await H(R,"info","Open the Linear panel to pick a project.")};_s(m(Zc,{},void 0,!1,void 0,this),document.getElementById("root"));})();
