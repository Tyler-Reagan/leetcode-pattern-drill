const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/400-B5WfoJxY.css","assets/700-Bwqbt05G.css","assets/MapView-DHSUO2yf.js","assets/path-Ht77js73.js","assets/path-YF1ekw5y.css","assets/MapView-acdOEaeK.css","assets/MapOutline-BYGpEAE7.js","assets/Cheatsheet-D_NQHl_N.js","assets/Cheatsheet-B4Vcuib5.css"])))=>i.map(i=>d[i]);
(function(){const f=document.createElement("link").relList;if(f&&f.supports&&f.supports("modulepreload"))return;for(const T of document.querySelectorAll('link[rel="modulepreload"]'))c(T);new MutationObserver(T=>{for(const A of T)if(A.type==="childList")for(const D of A.addedNodes)D.tagName==="LINK"&&D.rel==="modulepreload"&&c(D)}).observe(document,{childList:!0,subtree:!0});function d(T){const A={};return T.integrity&&(A.integrity=T.integrity),T.referrerPolicy&&(A.referrerPolicy=T.referrerPolicy),T.crossOrigin==="use-credentials"?A.credentials="include":T.crossOrigin==="anonymous"?A.credentials="omit":A.credentials="same-origin",A}function c(T){if(T.ep)return;T.ep=!0;const A=d(T);fetch(T.href,A)}})();function _l(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Uc={exports:{}},_r={};var dp;function jv(){if(dp)return _r;dp=1;var s=Symbol.for("react.transitional.element"),f=Symbol.for("react.fragment");function d(c,T,A){var D=null;if(A!==void 0&&(D=""+A),T.key!==void 0&&(D=""+T.key),"key"in T){A={};for(var L in T)L!=="key"&&(A[L]=T[L])}else A=T;return T=A.ref,{$$typeof:s,type:c,key:D,ref:T!==void 0?T:null,props:A}}return _r.Fragment=f,_r.jsx=d,_r.jsxs=d,_r}var fp;function zv(){return fp||(fp=1,Uc.exports=jv()),Uc.exports}var u=zv(),Hc={exports:{}},Sr={},Yc={exports:{}},Kc={};var hp;function Bv(){return hp||(hp=1,(function(s){function f(K,on){var J=K.length;K.push(on);n:for(;0<J;){var kn=J-1>>>1,Sn=K[kn];if(0<T(Sn,on))K[kn]=on,K[J]=Sn,J=kn;else break n}}function d(K){return K.length===0?null:K[0]}function c(K){if(K.length===0)return null;var on=K[0],J=K.pop();if(J!==on){K[0]=J;n:for(var kn=0,Sn=K.length,re=Sn>>>1;kn<re;){var pe=2*(kn+1)-1,rt=K[pe],g=pe+1,R=K[g];if(0>T(rt,J))g<Sn&&0>T(R,rt)?(K[kn]=R,K[g]=J,kn=g):(K[kn]=rt,K[pe]=J,kn=pe);else if(g<Sn&&0>T(R,J))K[kn]=R,K[g]=J,kn=g;else break n}}return on}function T(K,on){var J=K.sortIndex-on.sortIndex;return J!==0?J:K.id-on.id}if(s.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var A=performance;s.unstable_now=function(){return A.now()}}else{var D=Date,L=D.now();s.unstable_now=function(){return D.now()-L}}var q=[],U=[],j=1,v=null,x=3,H=!1,Y=!1,X=!1,$=!1,bn=typeof setTimeout=="function"?setTimeout:null,hn=typeof clearTimeout=="function"?clearTimeout:null,fn=typeof setImmediate<"u"?setImmediate:null;function On(K){for(var on=d(U);on!==null;){if(on.callback===null)c(U);else if(on.startTime<=K)c(U),on.sortIndex=on.expirationTime,f(q,on);else break;on=d(U)}}function Yn(K){if(X=!1,On(K),!Y)if(d(q)!==null)Y=!0,zn||(zn=!0,se());else{var on=d(U);on!==null&&oe(Yn,on.startTime-K)}}var zn=!1,rn=-1,pn=5,xn=-1;function _n(){return $?!0:!(s.unstable_now()-xn<pn)}function Xn(){if($=!1,zn){var K=s.unstable_now();xn=K;var on=!0;try{n:{Y=!1,X&&(X=!1,hn(rn),rn=-1),H=!0;var J=x;try{e:{for(On(K),v=d(q);v!==null&&!(v.expirationTime>K&&_n());){var kn=v.callback;if(typeof kn=="function"){v.callback=null,x=v.priorityLevel;var Sn=kn(v.expirationTime<=K);if(K=s.unstable_now(),typeof Sn=="function"){v.callback=Sn,On(K),on=!0;break e}v===d(q)&&c(q),On(K)}else c(q);v=d(q)}if(v!==null)on=!0;else{var re=d(U);re!==null&&oe(Yn,re.startTime-K),on=!1}}break n}finally{v=null,x=J,H=!1}on=void 0}}finally{on?se():zn=!1}}}var se;if(typeof fn=="function")se=function(){fn(Xn)};else if(typeof MessageChannel<"u"){var Ke=new MessageChannel,Oe=Ke.port2;Ke.port1.onmessage=Xn,se=function(){Oe.postMessage(null)}}else se=function(){bn(Xn,0)};function oe(K,on){rn=bn(function(){K(s.unstable_now())},on)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(K){K.callback=null},s.unstable_forceFrameRate=function(K){0>K||125<K?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):pn=0<K?Math.floor(1e3/K):5},s.unstable_getCurrentPriorityLevel=function(){return x},s.unstable_next=function(K){switch(x){case 1:case 2:case 3:var on=3;break;default:on=x}var J=x;x=on;try{return K()}finally{x=J}},s.unstable_requestPaint=function(){$=!0},s.unstable_runWithPriority=function(K,on){switch(K){case 1:case 2:case 3:case 4:case 5:break;default:K=3}var J=x;x=K;try{return on()}finally{x=J}},s.unstable_scheduleCallback=function(K,on,J){var kn=s.unstable_now();switch(typeof J=="object"&&J!==null?(J=J.delay,J=typeof J=="number"&&0<J?kn+J:kn):J=kn,K){case 1:var Sn=-1;break;case 2:Sn=250;break;case 5:Sn=1073741823;break;case 4:Sn=1e4;break;default:Sn=5e3}return Sn=J+Sn,K={id:j++,callback:on,priorityLevel:K,startTime:J,expirationTime:Sn,sortIndex:-1},J>kn?(K.sortIndex=J,f(U,K),d(q)===null&&K===d(U)&&(X?(hn(rn),rn=-1):X=!0,oe(Yn,J-kn))):(K.sortIndex=Sn,f(q,K),Y||H||(Y=!0,zn||(zn=!0,se()))),K},s.unstable_shouldYield=_n,s.unstable_wrapCallback=function(K){var on=x;return function(){var J=x;x=on;try{return K.apply(this,arguments)}finally{x=J}}}})(Kc)),Kc}var mp;function qv(){return mp||(mp=1,Yc.exports=Bv()),Yc.exports}var Gc={exports:{}},vn={};var pp;function Uv(){if(pp)return vn;pp=1;var s=Symbol.for("react.transitional.element"),f=Symbol.for("react.portal"),d=Symbol.for("react.fragment"),c=Symbol.for("react.strict_mode"),T=Symbol.for("react.profiler"),A=Symbol.for("react.consumer"),D=Symbol.for("react.context"),L=Symbol.for("react.forward_ref"),q=Symbol.for("react.suspense"),U=Symbol.for("react.memo"),j=Symbol.for("react.lazy"),v=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),H=Symbol.iterator;function Y(g){return g===null||typeof g!="object"?null:(g=H&&g[H]||g["@@iterator"],typeof g=="function"?g:null)}var X={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},$=Object.assign,bn={};function hn(g,R,ln){this.props=g,this.context=R,this.refs=bn,this.updater=ln||X}hn.prototype.isReactComponent={},hn.prototype.setState=function(g,R){if(typeof g!="object"&&typeof g!="function"&&g!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,g,R,"setState")},hn.prototype.forceUpdate=function(g){this.updater.enqueueForceUpdate(this,g,"forceUpdate")};function fn(){}fn.prototype=hn.prototype;function On(g,R,ln){this.props=g,this.context=R,this.refs=bn,this.updater=ln||X}var Yn=On.prototype=new fn;Yn.constructor=On,$(Yn,hn.prototype),Yn.isPureReactComponent=!0;var zn=Array.isArray;function rn(){}var pn={H:null,A:null,T:null,S:null},xn=Object.prototype.hasOwnProperty;function _n(g,R,ln){var Z=ln.ref;return{$$typeof:s,type:g,key:R,ref:Z!==void 0?Z:null,props:ln}}function Xn(g,R){return _n(g.type,R,g.props)}function se(g){return typeof g=="object"&&g!==null&&g.$$typeof===s}function Ke(g){var R={"=":"=0",":":"=2"};return"$"+g.replace(/[=:]/g,function(ln){return R[ln]})}var Oe=/\/+/g;function oe(g,R){return typeof g=="object"&&g!==null&&g.key!=null?Ke(""+g.key):R.toString(36)}function K(g){switch(g.status){case"fulfilled":return g.value;case"rejected":throw g.reason;default:switch(typeof g.status=="string"?g.then(rn,rn):(g.status="pending",g.then(function(R){g.status==="pending"&&(g.status="fulfilled",g.value=R)},function(R){g.status==="pending"&&(g.status="rejected",g.reason=R)})),g.status){case"fulfilled":return g.value;case"rejected":throw g.reason}}throw g}function on(g,R,ln,Z,un){var Cn=typeof g;(Cn==="undefined"||Cn==="boolean")&&(g=null);var Nn=!1;if(g===null)Nn=!0;else switch(Cn){case"bigint":case"string":case"number":Nn=!0;break;case"object":switch(g.$$typeof){case s:case f:Nn=!0;break;case j:return Nn=g._init,on(Nn(g._payload),R,ln,Z,un)}}if(Nn)return un=un(g),Nn=Z===""?"."+oe(g,0):Z,zn(un)?(ln="",Nn!=null&&(ln=Nn.replace(Oe,"$&/")+"/"),on(un,R,ln,"",function(Pe){return Pe})):un!=null&&(se(un)&&(un=Xn(un,ln+(un.key==null||g&&g.key===un.key?"":(""+un.key).replace(Oe,"$&/")+"/")+Nn)),R.push(un)),1;Nn=0;var nn=Z===""?".":Z+":";if(zn(g))for(var cn=0;cn<g.length;cn++)Z=g[cn],Cn=nn+oe(Z,cn),Nn+=on(Z,R,ln,Cn,un);else if(cn=Y(g),typeof cn=="function")for(g=cn.call(g),cn=0;!(Z=g.next()).done;)Z=Z.value,Cn=nn+oe(Z,cn++),Nn+=on(Z,R,ln,Cn,un);else if(Cn==="object"){if(typeof g.then=="function")return on(K(g),R,ln,Z,un);throw R=String(g),Error("Objects are not valid as a React child (found: "+(R==="[object Object]"?"object with keys {"+Object.keys(g).join(", ")+"}":R)+"). If you meant to render a collection of children, use an array instead.")}return Nn}function J(g,R,ln){if(g==null)return g;var Z=[],un=0;return on(g,Z,"","",function(Cn){return R.call(ln,Cn,un++)}),Z}function kn(g){if(g._status===-1){var R=g._result,ln=R();ln.then(function(Z){(g._status===0||g._status===-1)&&(g._status=1,g._result=Z,ln.status===void 0&&(ln.status="fulfilled",ln.value=Z))},function(Z){(g._status===0||g._status===-1)&&(g._status=2,g._result=Z,ln.status===void 0&&(ln.status="rejected",ln.reason=Z))}),g._status===-1&&(g._status=0,g._result=ln)}if(g._status===1)return g._result.default;throw g._result}var Sn=typeof reportError=="function"?reportError:function(g){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var R=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof g=="object"&&g!==null&&typeof g.message=="string"?String(g.message):String(g),error:g});if(!window.dispatchEvent(R))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",g);return}console.error(g)};function re(g){var R=pn.T,ln={};ln.types=R!==null?R.types:null,pn.T=ln;try{var Z=g(),un=pn.S;un!==null&&un(ln,Z),typeof Z=="object"&&Z!==null&&typeof Z.then=="function"&&Z.then(rn,Sn)}catch(Cn){Sn(Cn)}finally{R!==null&&ln.types!==null&&(R.types=ln.types),pn.T=R}}function pe(g){var R=pn.T;if(R!==null){var ln=R.types;ln===null?R.types=[g]:ln.indexOf(g)===-1&&ln.push(g)}else re(pe.bind(null,g))}var rt={map:J,forEach:function(g,R,ln){J(g,function(){R.apply(this,arguments)},ln)},count:function(g){var R=0;return J(g,function(){R++}),R},toArray:function(g){return J(g,function(R){return R})||[]},only:function(g){if(!se(g))throw Error("React.Children.only expected to receive a single React element child.");return g}};return vn.Activity=v,vn.Children=rt,vn.Component=hn,vn.Fragment=d,vn.Profiler=T,vn.PureComponent=On,vn.StrictMode=c,vn.Suspense=q,vn.ViewTransition=x,vn.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=pn,vn.__COMPILER_RUNTIME={__proto__:null,c:function(g){return pn.H.useMemoCache(g)}},vn.addTransitionType=pe,vn.cache=function(g){return function(){return g.apply(null,arguments)}},vn.cacheSignal=function(){return null},vn.cloneElement=function(g,R,ln){if(g==null)throw Error("The argument must be a React element, but you passed "+g+".");var Z=$({},g.props),un=g.key;if(R!=null)for(Cn in R.key!==void 0&&(un=""+R.key),R)!xn.call(R,Cn)||Cn==="key"||Cn==="__self"||Cn==="__source"||Cn==="ref"&&R.ref===void 0||(Z[Cn]=R[Cn]);var Cn=arguments.length-2;if(Cn===1)Z.children=ln;else if(1<Cn){for(var Nn=Array(Cn),nn=0;nn<Cn;nn++)Nn[nn]=arguments[nn+2];Z.children=Nn}return _n(g.type,un,Z)},vn.createContext=function(g){return g={$$typeof:D,_currentValue:g,_currentValue2:g,_threadCount:0,Provider:null,Consumer:null},g.Provider=g,g.Consumer={$$typeof:A,_context:g},g},vn.createElement=function(g,R,ln){var Z,un={},Cn=null;if(R!=null)for(Z in R.key!==void 0&&(Cn=""+R.key),R)xn.call(R,Z)&&Z!=="key"&&Z!=="__self"&&Z!=="__source"&&(un[Z]=R[Z]);var Nn=arguments.length-2;if(Nn===1)un.children=ln;else if(1<Nn){for(var nn=Array(Nn),cn=0;cn<Nn;cn++)nn[cn]=arguments[cn+2];un.children=nn}if(g&&g.defaultProps)for(Z in Nn=g.defaultProps,Nn)un[Z]===void 0&&(un[Z]=Nn[Z]);return _n(g,Cn,un)},vn.createRef=function(){return{current:null}},vn.forwardRef=function(g){return{$$typeof:L,render:g}},vn.isValidElement=se,vn.lazy=function(g){return{$$typeof:j,_payload:{_status:-1,_result:g},_init:kn}},vn.memo=function(g,R){return{$$typeof:U,type:g,compare:R===void 0?null:R}},vn.startTransition=re,vn.unstable_useCacheRefresh=function(){return pn.H.useCacheRefresh()},vn.use=function(g){return pn.H.use(g)},vn.useActionState=function(g,R,ln){return pn.H.useActionState(g,R,ln)},vn.useCallback=function(g,R){return pn.H.useCallback(g,R)},vn.useContext=function(g){return pn.H.useContext(g)},vn.useDebugValue=function(){},vn.useDeferredValue=function(g,R){return pn.H.useDeferredValue(g,R)},vn.useEffect=function(g,R){return pn.H.useEffect(g,R)},vn.useEffectEvent=function(g){return pn.H.useEffectEvent(g)},vn.useId=function(){return pn.H.useId()},vn.useImperativeHandle=function(g,R,ln){return pn.H.useImperativeHandle(g,R,ln)},vn.useInsertionEffect=function(g,R){return pn.H.useInsertionEffect(g,R)},vn.useLayoutEffect=function(g,R){return pn.H.useLayoutEffect(g,R)},vn.useMemo=function(g,R){return pn.H.useMemo(g,R)},vn.useOptimistic=function(g,R){return pn.H.useOptimistic(g,R)},vn.useReducer=function(g,R,ln){return pn.H.useReducer(g,R,ln)},vn.useRef=function(g){return pn.H.useRef(g)},vn.useState=function(g){return pn.H.useState(g)},vn.useSyncExternalStore=function(g,R,ln){return pn.H.useSyncExternalStore(g,R,ln)},vn.useTransition=function(){return pn.H.useTransition()},vn.version="19.3.1",vn}var gp;function ad(){return gp||(gp=1,Gc.exports=Uv()),Gc.exports}var Vc={exports:{}},Ye={};var vp;function Hv(){if(vp)return Ye;vp=1;var s=ad();function f(j){var v="https://react.dev/errors/"+j;if(1<arguments.length){v+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)v+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+j+"; visit "+v+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function d(){}var c={d:{f:d,r:function(){throw Error(f(522))},D:d,C:d,L:d,m:d,X:d,S:d,M:d},p:0,findDOMNode:null},T=Symbol.for("react.portal"),A=Symbol.for("react.recoverable"),D=Symbol.for("react.optimistic_key");function L(j,v,x){var H=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:T,key:H==null?null:H===D?D:""+H,children:j,containerInfo:v,implementation:x}}var q=s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function U(j,v){if(j==="font")return"";if(typeof v=="string")return v==="use-credentials"?v:""}return Ye.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=c,Ye.browser=function(j){return{$$typeof:A,_reason:j}},Ye.createPortal=function(j,v){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!v||v.nodeType!==1&&v.nodeType!==9&&v.nodeType!==11)throw Error(f(299));return L(j,v,null,x)},Ye.flushSync=function(j){var v=q.T,x=c.p;try{if(q.T=null,c.p=2,j)return j()}finally{q.T=v,c.p=x,c.d.f()}},Ye.preconnect=function(j,v){typeof j=="string"&&(v?(v=v.crossOrigin,v=typeof v=="string"?v==="use-credentials"?v:"":void 0):v=null,c.d.C(j,v))},Ye.prefetchDNS=function(j){typeof j=="string"&&c.d.D(j)},Ye.preinit=function(j,v){if(typeof j=="string"&&v&&typeof v.as=="string"){var x=v.as,H=U(x,v.crossOrigin),Y=typeof v.integrity=="string"?v.integrity:void 0,X=typeof v.fetchPriority=="string"?v.fetchPriority:void 0;x==="style"?c.d.S(j,typeof v.precedence=="string"?v.precedence:void 0,{crossOrigin:H,integrity:Y,fetchPriority:X}):x==="script"&&c.d.X(j,{crossOrigin:H,integrity:Y,fetchPriority:X,nonce:typeof v.nonce=="string"?v.nonce:void 0})}},Ye.preinitModule=function(j,v){if(typeof j=="string")if(typeof v=="object"&&v!==null){if(v.as==null||v.as==="script"){var x=U(v.as,v.crossOrigin);c.d.M(j,{crossOrigin:x,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0})}}else v==null&&c.d.M(j)},Ye.preload=function(j,v){if(typeof j=="string"&&typeof v=="object"&&v!==null&&typeof v.as=="string"){var x=v.as,H=U(x,v.crossOrigin);c.d.L(j,x,{crossOrigin:H,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,type:typeof v.type=="string"?v.type:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0,referrerPolicy:typeof v.referrerPolicy=="string"?v.referrerPolicy:void 0,imageSrcSet:typeof v.imageSrcSet=="string"?v.imageSrcSet:void 0,imageSizes:typeof v.imageSizes=="string"?v.imageSizes:void 0,media:typeof v.media=="string"?v.media:void 0})}},Ye.preloadModule=function(j,v){if(typeof j=="string")if(v){var x=U(v.as,v.crossOrigin);c.d.m(j,{as:typeof v.as=="string"&&v.as!=="script"?v.as:void 0,crossOrigin:x,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0})}else c.d.m(j)},Ye.requestFormReset=function(j){c.d.r(j)},Ye.unstable_batchedUpdates=function(j,v){return j(v)},Ye.useFormState=function(j,v,x){return q.H.useFormState(j,v,x)},Ye.useFormStatus=function(){return q.H.useHostTransitionStatus()},Ye.version="19.3.1",Ye}var bp;function Kp(){if(bp)return Vc.exports;bp=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(f){console.error(f)}}return s(),Vc.exports=Hv(),Vc.exports}var yp;function Yv(){if(yp)return Sr;yp=1;var s=qv(),f=ad(),d=Kp();function c(n){var e="https://react.dev/errors/"+n;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function T(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function A(n){for(var e=n,t=e;t&&!t.alternate;)e=t,(e.flags&4098)!==0&&(n=e.return),t=e.return;for(;e.return;)e=e.return;return e.tag===3?n:null}function D(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function L(n){if(n.tag===31){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function q(n){if(A(n)!==n)throw Error(c(188))}function U(n){var e=n.alternate;if(!e){if(e=A(n),e===null)throw Error(c(188));return e!==n?null:n}for(var t=n,a=e;;){var i=t.return;if(i===null)break;var l=i.alternate;if(l===null){if(a=i.return,a!==null){t=a;continue}break}if(i.child===l.child){for(l=i.child;l;){if(l===t)return q(i),n;if(l===a)return q(i),e;l=l.sibling}throw Error(c(188))}if(t.return!==a.return)t=i,a=l;else{for(var r=!1,o=i.child;o;){if(o===t){r=!0,t=i,a=l;break}if(o===a){r=!0,a=i,t=l;break}o=o.sibling}if(!r){for(o=l.child;o;){if(o===t){r=!0,t=l,a=i;break}if(o===a){r=!0,a=l,t=i;break}o=o.sibling}if(!r)throw Error(c(189))}}if(t.alternate!==a)throw Error(c(190))}if(t.tag!==3)throw Error(c(188));return t.stateNode.current===t?n:e}function j(n){var e=n.tag;if(e===5||e===26||e===27||e===6)return n;for(n=n.child;n!==null;){if(e=j(n),e!==null)return e;n=n.sibling}return null}function v(n,e,t,a,i,l){for(;n!==null;){if((n.tag===5||n.tag===27||n.tag===6)&&t(n,a,i,l)||(n.tag!==22||n.memoizedState===null)&&(e||n.tag!==5&&n.tag!==27)&&v(n.child,e,t,a,i,l))return!0;n=n.sibling}return!1}function x(n){for(n=n.return;n!==null;){if(n.tag===3||n.tag===5||n.tag===27)return n;n=n.return}return null}function H(n){var e=!1;for(n=n.return;n!==null&&(n.tag===4&&(e=!0),!(n.tag===3||n.tag===5||n.tag===27));)n=n.return;return e}function Y(n){var e=[null,null],t=x(n);return t===null||X(e,n,t.child,{foundSelf:!1}),e}function X(n,e,t,a){for(;t!==null;){if(t===e)a.foundSelf=!0;else if(t.tag===5||t.tag===27||t.tag===6){if(a.foundSelf)return n[1]=t,!0;n[0]=t}else if((t.tag!==22||t.memoizedState===null)&&X(n,e,t.child,a))return!0;t=t.sibling}return!1}function $(n){switch(n.tag){case 5:case 27:case 6:return n.stateNode;case 3:return n.stateNode.containerInfo;default:throw Error(c(559))}}var bn=null,hn=null;function fn(n,e,t){return n===t?!0:n===e?(bn=n,!0):!1}function On(n,e,t){return n===t?(hn=n,!1):n===e?(hn!==null&&(bn=n),!0):!1}function Yn(n){if(n===null)return null;do n=n===null?null:n.return;while(n&&n.tag!==5&&n.tag!==27&&n.tag!==3);return n||null}function zn(n,e,t){for(var a=0,i=n;i;i=t(i))a++;i=0;for(var l=e;l;l=t(l))i++;for(;0<a-i;)n=t(n),a--;for(;0<i-a;)e=t(e),i--;for(;a--;){if(n===e||e!==null&&n===e.alternate)return n;n=t(n),e=t(e)}return null}var rn=Object.assign,pn=Symbol.for("react.element"),xn=Symbol.for("react.transitional.element"),_n=Symbol.for("react.portal"),Xn=Symbol.for("react.fragment"),se=Symbol.for("react.strict_mode"),Ke=Symbol.for("react.profiler"),Oe=Symbol.for("react.consumer"),oe=Symbol.for("react.context"),K=Symbol.for("react.forward_ref"),on=Symbol.for("react.suspense"),J=Symbol.for("react.suspense_list"),kn=Symbol.for("react.memo"),Sn=Symbol.for("react.lazy"),re=Symbol.for("react.activity"),pe=Symbol.for("react.legacy_hidden"),rt=Symbol.for("react.memo_cache_sentinel"),g=Symbol.for("react.view_transition"),R=Symbol.for("react.recoverable"),ln=Symbol.iterator;function Z(n){return n===null||typeof n!="object"?null:(n=ln&&n[ln]||n["@@iterator"],typeof n=="function"?n:null)}var un=Symbol.for("react.client.reference");function Cn(n){if(n==null)return null;if(typeof n=="function")return n.$$typeof===un?null:n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case Xn:return"Fragment";case Ke:return"Profiler";case se:return"StrictMode";case on:return"Suspense";case J:return"SuspenseList";case re:return"Activity";case g:return"ViewTransition"}if(typeof n=="object")switch(n.$$typeof){case _n:return"Portal";case oe:return n.displayName||"Context";case Oe:return(n._context.displayName||"Context")+".Consumer";case K:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case kn:return e=n.displayName||null,e!==null?e:Cn(n.type)||"Memo";case Sn:e=n._payload,n=n._init;try{return Cn(n(e))}catch{}}return null}var Nn=Array.isArray,nn=f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,cn=d.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Pe={pending:!1,data:null,method:null,action:null},Wa=[],ga=-1;function pt(n){return{current:n}}function xe(n){0>ga||(n.current=Wa[ga],Wa[ga]=null,ga--)}function Wn(n,e){ga++,Wa[ga]=n.current,n.current=e}var gt=pt(null),va=pt(null),zt=pt(null),Oi=pt(null);function $a(n,e){switch(Wn(zt,e),Wn(va,n),Wn(gt,null),e.nodeType){case 9:case 11:n=(n=e.documentElement)&&(n=n.namespaceURI)?_m(n):0;break;default:if(n=e.tagName,e=e.namespaceURI)e=_m(e),n=Sm(e,n);else switch(n){case"svg":n=1;break;case"math":n=2;break;default:n=0}}xe(gt),Wn(gt,n)}function Fe(){xe(gt),xe(va),xe(zt)}function xi(n){var e=n.memoizedState;e!==null&&(hl._currentValue=e.memoizedState,Wn(Oi,n)),e=gt.current;var t=Sm(e,n.type);e!==t&&(Wn(va,n),Wn(gt,t))}function Nt(n){va.current===n&&(xe(gt),xe(va)),Oi.current===n&&(xe(Oi),hl._currentValue=Pe)}var ba,Sl;function Bt(n){if(ba===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);ba=e&&e[1]||"",Sl=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ba+n+Sl}var wl=!1;function Tl(n,e){if(!n||wl)return"";wl=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(e){var M=function(){throw Error()};if(Object.defineProperty(M.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(M,[])}catch(V){var b=V}Reflect.construct(n,[],M)}else{try{M.call()}catch(V){b=V}M=!1;try{var E=Object.getOwnPropertyDescriptor(n.prototype,"props");Object.defineProperty(n.prototype,"props",{configurable:!0,set:function(){throw Error()}}),M=!0,new n}finally{M&&(E!==void 0?Object.defineProperty(n.prototype,"props",E):delete n.prototype.props)}}}else{try{throw Error()}catch(V){b=V}(M=n())&&typeof M.catch=="function"&&M.catch(function(){})}}catch(V){if(V&&b&&typeof V.stack=="string")return[V.stack,b.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var l=a.DetermineComponentFrameRoot(),r=l[0],o=l[1];if(r&&o){var h=r.split(`
`),_=o.split(`
`);for(i=a=0;a<h.length&&!h[a].includes("DetermineComponentFrameRoot");)a++;for(;i<_.length&&!_[i].includes("DetermineComponentFrameRoot");)i++;if(a===h.length||i===_.length)for(a=h.length-1,i=_.length-1;1<=a&&0<=i&&h[a]!==_[i];)i--;for(;1<=a&&0<=i;a--,i--)if(h[a]!==_[i]){if(a!==1||i!==1)do if(a--,i--,0>i||h[a]!==_[i]){var O=`
`+h[a].replace(" at new "," at ");return n.displayName&&O.includes("<anonymous>")&&(O=O.replace("<anonymous>",n.displayName)),O}while(1<=a&&0<=i);break}}}finally{wl=!1,Error.prepareStackTrace=t}return(t=n?n.displayName||n.name:"")?Bt(t):""}function mo(n,e){switch(n.tag){case 26:case 27:case 5:return Bt(n.type);case 16:return Bt("Lazy");case 13:return n.child!==e&&e!==null?Bt("Suspense Fallback"):Bt("Suspense");case 19:return Bt("SuspenseList");case 0:case 15:return Tl(n.type,!1);case 11:return Tl(n.type.render,!1);case 1:return Tl(n.type,!0);case 31:return Bt("Activity");case 30:return Bt("ViewTransition");default:return""}}function xr(n){try{var e="",t=null;do e+=mo(n,t),t=n,n=n.return;while(n);return e}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var Ni=Object.prototype.hasOwnProperty,El=s.unstable_scheduleCallback,Ol=s.unstable_cancelCallback,po=s.unstable_shouldYield,xl=s.unstable_requestPaint,Ge=s.unstable_now,Nr=s.unstable_getCurrentPriorityLevel,Ar=s.unstable_ImmediatePriority,Nl=s.unstable_UserBlockingPriority,At=s.unstable_NormalPriority,m=s.unstable_LowPriority,C=s.unstable_IdlePriority,I=s.log,gn=s.unstable_setDisableYieldValue,ee=null,Bn=null;function P(n){if(typeof I=="function"&&gn(n),Bn&&typeof Bn.setStrictMode=="function")try{Bn.setStrictMode(ee,n)}catch{}}var G=Math.clz32?Math.clz32:fe,mn=Math.log,be=Math.LN2;function fe(n){return n>>>=0,n===0?32:31-(mn(n)/be|0)|0}var qt=256,ya=262144,_a=4194304;function Ft(n){var e=n&42;if(e!==0)return e;switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return n&-n;case 262144:case 524288:case 1048576:case 2097152:return n&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return n&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return n}}function Sa(n,e,t){var a=n.pendingLanes;if(a===0)return 0;var i=0,l=n.suspendedLanes,r=n.pingedLanes;n=n.warmLanes;var o=a&134217727;return o!==0?(a=o&~l,a!==0?i=Ft(a):(r&=o,r!==0?i=Ft(r):t||(t=o&~n,t!==0&&(i=Ft(t))))):(o=a&~l,o!==0?i=Ft(o):r!==0?i=Ft(r):t||(t=a&~n,t!==0&&(i=Ft(t)))),i===0?0:e!==0&&e!==i&&(e&l)===0&&(l=i&-i,t=e&-e,l>=t||l===32&&(t&4194048)!==0)?e:i}function ni(n,e){return(n.pendingLanes&~(n.suspendedLanes&~n.pingedLanes)&e)===0}function kr(n,e){(e&8)!==0&&(e|=e&32);var t=n.entangledLanes;if(t!==0)for(n=n.entanglements,t&=e;0<t;){var a=31-G(t),i=1<<a;e|=n[a],t&=~i}return e}function go(n,e){switch(n){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Al(){var n=_a;return _a<<=1,(_a&62914560)===0&&(_a=4194304),n}function wa(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function ei(n,e){n.pendingLanes|=e,e!==268435456&&(n.suspendedLanes=0,n.pingedLanes=0,n.warmLanes=0)}function vo(n,e,t,a,i,l){var r=n.pendingLanes;n.pendingLanes=t,n.suspendedLanes=0,n.pingedLanes=0,n.warmLanes=0,n.expiredLanes&=t,n.entangledLanes&=t,n.errorRecoveryDisabledLanes&=t,n.shellSuspendCounter=0;var o=n.entanglements,h=n.expirationTimes,_=n.hiddenUpdates;for(t=r&~t;0<t;){var O=31-G(t),M=1<<O;o[O]=0,h[O]=-1;var b=_[O];if(b!==null)for(_[O]=null,O=0;O<b.length;O++){var E=b[O];E!==null&&(E.lane&=-536870913)}t&=~M}a!==0&&Mr(n,a,0),l!==0&&i===0&&n.tag!==0&&(n.suspendedLanes|=l&~(r&~e))}function Mr(n,e,t){n.pendingLanes|=e,n.suspendedLanes&=~e;var a=31-G(e);n.entangledLanes|=e,n.entanglements[a]=n.entanglements[a]|1073741824|t&261930}function kt(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var a=31-G(t),i=1<<a;i&e|n[a]&e&&(n[a]|=e),t&=~i}}function kl(n,e){var t=e&-e;return t=(t&42)!==0?1:Ai(t),(t&(n.suspendedLanes|e))!==0?0:t}function Ai(n){switch(n){case 2:n=1;break;case 8:n=4;break;case 32:n=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:n=128;break;case 268435456:n=134217728;break;default:n=0}return n}function Ml(n){return n&=-n,2<n?8<n?(n&134217727)!==0?32:268435456:8:2}function Cr(){var n=cn.p;return n!==0?n:(n=window.event,n===void 0?32:ip(n.type))}function Dr(n,e){var t=cn.p;try{return cn.p=n,e()}finally{cn.p=t}}var We=Math.random().toString(36).slice(2),Ne="__reactFiber$"+We,z="__reactProps$"+We,tn="__reactContainer$"+We,Mn="__reactEvents$"+We,$n="__reactListeners$"+We,ge="__reactHandles$"+We,$e="__reactResources$"+We,nt="__reactMarker$"+We,Wt="__reactLoad$"+We;function ke(n){delete n[Ne],delete n[z],delete n[$n],delete n[ge]}function Me(n){var e;if(e=n[Ne])return e;for(var t=n.parentNode;t;){if(e=t[tn]||t[Ne]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=qm(n);n!==null;){if(t=n[Ne])return t;n=qm(n)}return e}n=t,t=n.parentNode}return null}function $t(n){if(n=n[Ne]||n[tn]){var e=n.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return n}return null}function Ta(n){var e=n.tag;if(e===5||e===26||e===27||e===6)return n.stateNode;throw Error(c(33))}function na(n){var e=n[$e];return e||(e=n[$e]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function ye(n){n[nt]=!0}function Rr(n){n[Wt]=void 0}var Lr=new Set,jr={};function vt(n,e){ea(n,e),ea(n+"Capture",e)}function ea(n,e){for(jr[n]=e,n=0;n<e.length;n++)Lr.add(e[n])}var bt=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),zr={},ki={};function yn(n){return Ni.call(ki,n)?!0:Ni.call(zr,n)?!1:bt.test(n)?ki[n]=!0:(zr[n]=!0,!1)}var qn=!1;function _e(){var n=qn;return qn=!1,n}function Kn(n,e,t){if(yn(e))if(t===null)n.removeAttribute(e);else{switch(typeof t){case"undefined":case"function":case"symbol":n.removeAttribute(e);return;case"boolean":var a=e.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){n.removeAttribute(e);return}}n.setAttribute(e,t)}}function ta(n,e,t){if(t===null)n.removeAttribute(e);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":n.removeAttribute(e);return}n.setAttribute(e,t)}}function Le(n,e,t,a){if(a===null)n.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":n.removeAttribute(t);return}n.setAttributeNS(e,t,a)}}function je(n){switch(typeof n){case"bigint":case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Mi(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Q(n,e,t){var a=Object.getOwnPropertyDescriptor(n.constructor.prototype,e);if(!n.hasOwnProperty(e)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var i=a.get,l=a.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return i.call(this)},set:function(r){t=""+r,l.call(this,r)}}),Object.defineProperty(n,e,{enumerable:a.enumerable}),{getValue:function(){return t},setValue:function(r){t=""+r},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function an(n){if(!n._valueTracker){var e=Mi(n)?"checked":"value";n._valueTracker=Q(n,e,""+n[e])}}function wn(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),a="";return n&&(a=Mi(n)?n.checked?"true":"false":n.value),n=a,n!==t?(e.setValue(n),!0):!1}var Gn=/[\n"\\]/g;function Jn(n){return n.replace(Gn,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function st(n,e,t,a,i,l,r,o){n.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?n.type=r:n.removeAttribute("type"),e!=null?r==="number"?(e===0&&n.value===""||n.value!=e)&&(n.value=""+je(e)):n.value!==""+je(e)&&(n.value=""+je(e)):r!=="submit"&&r!=="reset"||n.removeAttribute("value"),e!=null?r==="number"&&n.value==e?Cl(n,je(n.value)):Cl(n,je(e)):t!=null?Cl(n,je(t)):a!=null&&n.removeAttribute("value"),i==null&&l!=null&&(n.defaultChecked=!!l),i!=null&&(n.checked=i&&typeof i!="function"&&typeof i!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?n.name=""+je(o):n.removeAttribute("name")}function Br(n,e,t,a,i,l,r,o){if(l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"&&(n.type=l),e!=null||t!=null){if(!(l!=="submit"&&l!=="reset"||e!=null)){an(n);return}t=t!=null?""+je(t):"",e=e!=null?""+je(e):t,o||e===n.value||(n.value=e),n.defaultValue=e}a=a??i,a=typeof a!="function"&&typeof a!="symbol"&&!!a,n.checked=o?n.checked:!!a,n.defaultChecked=!!a,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(n.name=r),an(n)}function Cl(n,e){n.defaultValue!==""+e&&(n.defaultValue=""+e)}function Ci(n,e,t,a){if(n=n.options,e){e={};for(var i=0;i<t.length;i++)e["$"+t[i]]=!0;for(t=0;t<n.length;t++)i=e.hasOwnProperty("$"+n[t].value),n[t].selected!==i&&(n[t].selected=i),i&&a&&(n[t].defaultSelected=!0)}else{for(t=""+je(t),e=null,i=0;i<n.length;i++){if(n[i].value===t){n[i].selected=!0,a&&(n[i].defaultSelected=!0);return}e!==null||n[i].disabled||(e=n[i])}e!==null&&(e.selected=!0)}}function ud(n,e,t){if(e!=null&&(e=""+je(e),e!==n.value&&(n.value=e),t==null)){n.defaultValue!==e&&(n.defaultValue=e);return}n.defaultValue=t!=null?""+je(t):""}function cd(n,e,t,a){if(e==null){if(a!=null){if(t!=null)throw Error(c(92));if(Nn(a)){if(1<a.length)throw Error(c(93));a=a[0]}t=a}t==null&&(t=""),e=t}t=je(e),n.defaultValue=t,a=n.textContent,a===t&&a!==""&&a!==null&&(n.value=a),an(n)}function Di(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var ag=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function dd(n,e,t){var a=e.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?a?n.setProperty(e,""):e==="float"?n.cssFloat="":n[e]="":a?n.setProperty(e,t):typeof t!="number"||t===0||ag.has(e)?e==="float"?n.cssFloat=t:n[e]=(""+t).trim():n[e]=t+"px"}function fd(n,e,t){if(e!=null&&typeof e!="object")throw Error(c(62));if(n=n.style,t!=null){for(var a in t)!t.hasOwnProperty(a)||e!=null&&e.hasOwnProperty(a)||(a.indexOf("--")===0?n.setProperty(a,""):a==="float"?n.cssFloat="":n[a]="",qn=!0);for(var i in e)a=e[i],e.hasOwnProperty(i)&&t[i]!==a&&(dd(n,i,a),qn=!0)}else for(var l in e)e.hasOwnProperty(l)&&dd(n,l,e[l])}function bo(n){if(n.indexOf("-")===-1)return!1;switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ig=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),lg=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function qr(n){return lg.test(""+n)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":n}function Ut(){}var yo=null;function _o(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Ri=null,Li=null;function hd(n){var e=$t(n);if(e&&(n=e.stateNode)){var t=n[z]||null;n:switch(n=e.stateNode,e.type){case"input":if(st(n,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+Jn(""+e)+'"][type="radio"]'),e=0;e<t.length;e++){var a=t[e];if(a!==n&&a.form===n.form){var i=a[z]||null;if(!i)throw Error(c(90));st(a,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(e=0;e<t.length;e++)a=t[e],a.form===n.form&&wn(a)}break n;case"textarea":ud(n,t.value,t.defaultValue);break n;case"select":e=t.value,e!=null&&Ci(n,!!t.multiple,e,!1)}}}var So=!1;function md(n,e,t){if(So)return n(e,t);So=!0;try{var a=n(e);return a}finally{if(So=!1,(Ri!==null||Li!==null)&&(qs(),Ri&&(e=Ri,n=Li,Li=Ri=null,hd(e),n)))for(e=0;e<n.length;e++)hd(n[e])}}function Dl(n,e){var t=n.stateNode;if(t===null)return null;var a=t[z]||null;if(a===null)return null;t=a[e];n:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(n=n.type,a=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!a;break n;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(c(231,e,typeof t));return t}var aa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),wo=!1;if(aa)try{var Rl={};Object.defineProperty(Rl,"passive",{get:function(){wo=!0}}),window.addEventListener("test",Rl,Rl),window.removeEventListener("test",Rl,Rl)}catch{wo=!1}var Ea=null,To=null,Ur=null;function pd(){if(Ur)return Ur;var n,e=To,t=e.length,a,i="value"in Ea?Ea.value:Ea.textContent,l=i.length;for(n=0;n<t&&e[n]===i[n];n++);var r=t-n;for(a=1;a<=r&&e[t-a]===i[l-a];a++);return Ur=i.slice(n,1<a?1-a:void 0)}function Hr(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function Yr(){return!0}function gd(){return!1}function Ie(n){function e(t,a,i,l,r){this._reactName=t,this._targetInst=i,this.type=a,this.nativeEvent=l,this.target=r,this.currentTarget=null;for(var o in n)n.hasOwnProperty(o)&&(t=n[o],this[o]=t?t(l):l[o]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?Yr:gd,this.isPropagationStopped=gd,this}return rn(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Yr)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Yr)},persist:function(){},isPersistent:Yr}),e}var Oa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Kr=Ie(Oa),Ll=rn({},Oa,{view:0,detail:0}),rg=Ie(Ll),Eo,Oo,jl,Gr=rn({},Ll,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:No,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==jl&&(jl&&n.type==="mousemove"?(Eo=n.screenX-jl.screenX,Oo=n.screenY-jl.screenY):Oo=Eo=0,jl=n),Eo)},movementY:function(n){return"movementY"in n?n.movementY:Oo}}),vd=Ie(Gr),sg=rn({},Gr,{dataTransfer:0}),og=Ie(sg),ug=rn({},Ll,{relatedTarget:0}),xo=Ie(ug),cg=rn({},Oa,{animationName:0,elapsedTime:0,pseudoElement:0}),dg=Ie(cg),fg=rn({},Oa,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),hg=Ie(fg),mg=rn({},Oa,{data:0}),bd=Ie(mg),pg={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},gg={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},vg={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function bg(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=vg[n])?!!e[n]:!1}function No(){return bg}var yg=rn({},Ll,{key:function(n){if(n.key){var e=pg[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=Hr(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?gg[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:No,charCode:function(n){return n.type==="keypress"?Hr(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Hr(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),_g=Ie(yg),Sg=rn({},Gr,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),yd=Ie(Sg),wg=rn({},Oa,{submitter:0}),Tg=Ie(wg),Eg=rn({},Ll,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:No}),Og=Ie(Eg),xg=rn({},Oa,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ng=Ie(xg),Ag=rn({},Gr,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),kg=Ie(Ag),Mg=rn({},Oa,{newState:0,oldState:0,source:0}),Cg=Ie(Mg),Dg=[9,13,27,32],Ao=aa&&"CompositionEvent"in window,zl=null;aa&&"documentMode"in document&&(zl=document.documentMode);var Rg=aa&&"TextEvent"in window&&!zl,_d=aa&&(!Ao||zl&&8<zl&&11>=zl),Sd=" ",wd=!1;function Td(n,e){switch(n){case"keyup":return Dg.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ed(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var ji=!1;function Lg(n,e){switch(n){case"compositionend":return Ed(e);case"keypress":return e.which!==32?null:(wd=!0,Sd);case"textInput":return n=e.data,n===Sd&&wd?null:n;default:return null}}function jg(n,e){if(ji)return n==="compositionend"||!Ao&&Td(n,e)?(n=pd(),Ur=To=Ea=null,ji=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return _d&&e.locale!=="ko"?null:e.data;default:return null}}var zg={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Od(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!zg[n.type]:e==="textarea"}function xd(n,e,t,a){Ri?Li?Li.push(a):Li=[a]:Ri=a,e=Vs(e,"onChange"),0<e.length&&(t=new Kr("onChange","change",null,t,a),n.push({event:t,listeners:e}))}var Bl=null,ql=null;function Bg(n){mm(n,0)}function Vr(n){var e=Ta(n);if(wn(e))return n}function Nd(n,e){if(n==="change")return e}var Ad=!1;if(aa){var ko;if(aa){var Mo="oninput"in document;if(!Mo){var kd=document.createElement("div");kd.setAttribute("oninput","return;"),Mo=typeof kd.oninput=="function"}ko=Mo}else ko=!1;Ad=ko&&(!document.documentMode||9<document.documentMode)}function Md(){Bl&&(Bl.detachEvent("onpropertychange",Cd),ql=Bl=null)}function Cd(n){if(n.propertyName==="value"&&Vr(ql)){var e=[];xd(e,ql,n,_o(n)),md(Bg,e)}}function qg(n,e,t){n==="focusin"?(Md(),Bl=e,ql=t,Bl.attachEvent("onpropertychange",Cd)):n==="focusout"&&Md()}function Ug(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Vr(ql)}function Hg(n,e){if(n==="click")return Vr(e)}function Yg(n,e){if(n==="input"||n==="change")return Vr(e)}function Kg(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var ot=typeof Object.is=="function"?Object.is:Kg;function Ul(n,e){if(ot(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),a=Object.keys(e);if(t.length!==a.length)return!1;for(a=0;a<t.length;a++){var i=t[a];if(!Ni.call(e,i)||!ot(n[i],e[i]))return!1}return!0}function Co(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Dd(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Rd(n,e){var t=Dd(n);n=0;for(var a;t;){if(t.nodeType===3){if(a=n+t.textContent.length,n<=e&&a>=e)return{node:t,offset:e-n};n=a}n:{for(;t;){if(t.nextSibling){t=t.nextSibling;break n}t=t.parentNode}t=void 0}t=Dd(t)}}function Ld(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?Ld(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function jd(n){n=n!=null&&n.ownerDocument!=null&&n.ownerDocument.defaultView!=null?n.ownerDocument.defaultView:window;for(var e=Co(n.document);e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=Co(n.document)}return e}function Do(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}var Gg=aa&&"documentMode"in document&&11>=document.documentMode,zi=null,Ro=null,Hl=null,Lo=!1;function zd(n,e,t){var a=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Lo||zi==null||zi!==Co(a)||(a=zi,"selectionStart"in a&&Do(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Hl&&Ul(Hl,a)||(Hl=a,a=Vs(Ro,"onSelect"),0<a.length&&(e=new Kr("onSelect","select",null,e,t),n.push({event:e,listeners:a}),e.target=zi)))}function ti(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var Bi={animationend:ti("Animation","AnimationEnd"),animationiteration:ti("Animation","AnimationIteration"),animationstart:ti("Animation","AnimationStart"),transitionrun:ti("Transition","TransitionRun"),transitionstart:ti("Transition","TransitionStart"),transitioncancel:ti("Transition","TransitionCancel"),transitionend:ti("Transition","TransitionEnd")},jo={},Bd={};aa&&(Bd=document.createElement("div").style,"AnimationEvent"in window||(delete Bi.animationend.animation,delete Bi.animationiteration.animation,delete Bi.animationstart.animation),"TransitionEvent"in window||delete Bi.transitionend.transition);function ai(n){if(jo[n])return jo[n];if(!Bi[n])return n;var e=Bi[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in Bd)return jo[n]=e[t];return n}var qd=ai("animationend"),Ud=ai("animationiteration"),Hd=ai("animationstart"),Vg=ai("transitionrun"),Ig=ai("transitionstart"),Qg=ai("transitioncancel"),Yd=ai("transitionend"),Kd=new Map,zo="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");zo.push("scrollEnd");function Mt(n,e){Kd.set(n,e),vt(e,[n])}var Xg=0;function ia(n,e){if(n.name!=null&&n.name!=="auto")return n.name;if(e.autoName!==null)return e.autoName;n=Lt.identifierPrefix;var t=Xg++;return n="_"+n+"t_"+t.toString(32)+"_",e.autoName=n}function Gd(n){if(n==null||typeof n=="string")return n;var e=null,t=al;if(t!==null)for(var a=0;a<t.length;a++){var i=n[t[a]];if(i!=null){if(i==="none")return"none";e=e==null?i:e+(" "+i)}}return e??n.default}function la(n,e){return n=Gd(n),e=Gd(e),e==null?n==="auto"?null:n:e==="auto"?null:e}var Ir=typeof reportError=="function"?reportError:function(n){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof n=="object"&&n!==null&&typeof n.message=="string"?String(n.message):String(n),error:n});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",n);return}console.error(n)},yt=[],qi=0,Bo=0;function Qr(){for(var n=qi,e=Bo=qi=0;e<n;){var t=yt[e];yt[e++]=null;var a=yt[e];yt[e++]=null;var i=yt[e];yt[e++]=null;var l=yt[e];if(yt[e++]=null,a!==null&&i!==null){var r=a.pending;r===null?i.next=i:(i.next=r.next,r.next=i),a.pending=i}l!==0&&Vd(t,i,l)}}function Xr(n,e,t,a){yt[qi++]=n,yt[qi++]=e,yt[qi++]=t,yt[qi++]=a,Bo|=a,n.lanes|=a,n=n.alternate,n!==null&&(n.lanes|=a)}function qo(n,e,t,a){return Xr(n,e,t,a),Jr(n)}function ii(n,e){return Xr(n,null,null,e),Jr(n)}function Vd(n,e,t){n.lanes|=t;var a=n.alternate;a!==null&&(a.lanes|=t);for(var i=!1,l=n.return;l!==null;)l.childLanes|=t,a=l.alternate,a!==null&&(a.childLanes|=t),l.tag===22&&(n=l.stateNode,n===null||n._visibility&1||(i=!0)),n=l,l=l.return;return n.tag===3?(l=n.stateNode,i&&e!==null&&(i=31-G(t),n=l.hiddenUpdates,a=n[i],a===null?n[i]=[e]:a.push(e),e.lane=t|536870912),l):null}function Jr(n){if(50<or)throw or=0,Bs=null,Error(c(185));for(var e=n.return;e!==null;)n=e,e=n.return;return n.tag===3?n.stateNode:null}var Ui={};function Jg(n,e,t,a){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function et(n,e,t,a){return new Jg(n,e,t,a)}function Uo(n){return n=n.prototype,!(!n||!n.isReactComponent)}function ra(n,e){var t=n.alternate;return t===null?(t=et(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&1206910976,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t.refCleanup=n.refCleanup,t}function Id(n,e){n.flags&=1206910978;var t=n.alternate;return t===null?(n.childLanes=0,n.lanes=e,n.child=null,n.subtreeFlags=0,n.memoizedProps=null,n.memoizedState=null,n.updateQueue=null,n.dependencies=null,n.stateNode=null):(n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.subtreeFlags=0,n.deletions=null,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,n.type=t.type,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n}function Zr(n,e,t,a,i,l){var r=0;if(a=n,typeof a=="function")Uo(a)&&(r=1);else if(typeof a=="string")r=wv(n,t,gt.current)?26:n==="html"||n==="head"||n==="body"?27:5;else n:switch(a){case re:return n=et(31,t,e,i),n.elementType=re,n.lanes=l,n;case Xn:return li(t.children,i,l,e);case se:r=8,i|=24;break;case Ke:return n=et(12,t,e,i|2),n.elementType=Ke,n.lanes=l,n;case on:return n=et(13,t,e,i),n.elementType=on,n.lanes=l,n;case J:return n=et(19,t,e,i),n.elementType=J,n.lanes=l,n;case pe:case g:return n=i|32,n=et(30,t,e,n),n.elementType=g,n.lanes=l,n.stateNode={autoName:null,paired:null,clones:null,ref:null},n;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case oe:r=10;break n;case Oe:r=9;break n;case K:r=11;break n;case kn:r=14;break n;case Sn:r=16,a=null;break n}r=29,t=Error(c(130,n===null?"null":typeof n,"")),a=null}return e=et(r,t,e,i),e.elementType=n,e.type=a,e.lanes=l,e}function li(n,e,t,a){return n=et(7,n,a,e),n.lanes=t,n}function Ho(n,e,t){return n=et(6,n,null,e),n.lanes=t,n}function Qd(n){var e=et(18,null,null,0);return e.stateNode=n,e}function Yo(n,e,t){return e=et(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}var Xd=new WeakMap;function _t(n,e){if(typeof n=="object"&&n!==null){var t=Xd.get(n);return t!==void 0?t:(e={value:n,source:e,stack:xr(e)},Xd.set(n,e),e)}return{value:n,source:e,stack:xr(e)}}var Hi=[],Yi=0,Pr=null,Yl=0,St=[],wt=0,xa=null,Ht=1,Yt="";function sa(n,e){Hi[Yi++]=Yl,Hi[Yi++]=Pr,Pr=n,Yl=e}function Jd(n,e,t){St[wt++]=Ht,St[wt++]=Yt,St[wt++]=xa,xa=n;var a=Ht;n=Yt;var i=32-G(a)-1;a&=~(1<<i),t+=1;var l=32-G(e)+i;if(30<l){var r=i-i%5;l=(a&(1<<r)-1).toString(32),a>>=r,i-=r,Ht=1<<32-G(e)+i|t<<i|a,Yt=l+n}else Ht=1<<l|t<<i|a,Yt=n}function Fr(n){n.return!==null&&(sa(n,1),Jd(n,1,0))}function Ko(n){for(;n===Pr;)Pr=Hi[--Yi],Hi[Yi]=null,Yl=Hi[--Yi],Hi[Yi]=null;for(;n===xa;)xa=St[--wt],St[wt]=null,Yt=St[--wt],St[wt]=null,Ht=St[--wt],St[wt]=null}function Zd(n,e){St[wt++]=Ht,St[wt++]=Yt,St[wt++]=xa,Ht=e.id,Yt=e.overflow,xa=n}var Ce=null,ie=null,An=!1,Na=null,Tt=!1,Go=Error(c(519));function Aa(n){var e=Error(c(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Kl(_t(e,n)),Go}function Pd(n){var e=n.stateNode,t=n.type,a=n.memoizedProps;switch(e[Ne]=n,e[z]=a,t){case"dialog":Rn("cancel",e),Rn("close",e);break;case"iframe":case"object":case"embed":Rn("load",e);break;case"video":case"audio":for(t=0;t<cr.length;t++)Rn(cr[t],e);break;case"source":Rn("error",e);break;case"img":case"image":case"link":Rn("error",e),Rn("load",e);break;case"details":Rn("toggle",e);break;case"input":Rn("invalid",e),Br(e,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":Rn("invalid",e);break;case"textarea":Rn("invalid",e),cd(e,a.value,a.defaultValue,a.children)}t=a.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||e.textContent===""+t||a.suppressHydrationWarning===!0||bm(e.textContent,t)?(a.popover!=null&&(Rn("beforetoggle",e),Rn("toggle",e)),a.onScroll!=null&&Rn("scroll",e),a.onScrollEnd!=null&&Rn("scrollend",e),a.onClick!=null&&(e.onclick=Ut),e=!0):e=!1,e||Aa(n,!0)}function Wr(n){for(Ce=n.return;Ce;)switch(Ce.tag){case 5:case 31:case 13:Tt=!1;return;case 27:case 3:Tt=!0;return;default:Ce=Ce.return}}function Ki(n){if(n!==Ce)return!1;if(!An)return Wr(n),An=!0,!1;var e=n.tag,t;if((t=e!==3&&e!==27)&&((t=e===5)&&(t=n.type,t=!(t!=="form"&&t!=="button")||yc(n.type,n.memoizedProps)),t=!t),t&&ie&&Aa(n),Wr(n),e===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(c(317));ie=Bm(n)}else if(e===31){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(c(317));ie=Bm(n)}else e===27?(e=ie,Va(n.type)?(n=Ac,Ac=null,ie=n):ie=e):ie=Ce?Ot(n.stateNode.nextSibling):null;return!0}function ri(){ie=Ce=null,An=!1}function Vo(){var n=Na;return n!==null&&(it===null?it=n:it.push.apply(it,n),Na=null),n}function Kl(n){Na===null?Na=[n]:Na.push(n)}var Io=pt(null),si=null,oa=null;function ka(n,e,t){Wn(Io,e._currentValue),e._currentValue=t}function ua(n){n._currentValue=Io.current,xe(Io)}function $r(n,e,t){for(;n!==null;){var a=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,a!==null&&(a.childLanes|=e)):a!==null&&(a.childLanes&e)!==e&&(a.childLanes|=e),n===t)break;n=n.return}}function Qo(n,e,t,a){var i=n.child;for(i!==null&&(i.return=n);i!==null;){var l=i.dependencies;if(l!==null){var r=i.child;l=l.firstContext;n:for(;l!==null;){var o=l;l=i;for(var h=0;h<e.length;h++)if(o.context===e[h]){l.lanes|=t,o=l.alternate,o!==null&&(o.lanes|=t),$r(l.return,t,n),a||(r=null);break n}l=o.next}}else if(i.tag===18){if(r=i.return,r===null)throw Error(c(341));r.lanes|=t,l=r.alternate,l!==null&&(l.lanes|=t),$r(r,t,n),r=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=t,r=i.alternate,r!==null&&(r.lanes|=t),$r(i.return,t,n),r=i.child,r=r!==null?r.sibling:null):r=i.child;if(r!==null)r.return=i;else for(r=i;r!==null;){if(r===n){r=null;break}if(i=r.sibling,i!==null){i.return=r.return,r=i;break}r=r.return}i=r}}function oi(n,e,t,a){n=null;for(var i=e,l=!1;i!==null;){if(!l){if((i.flags&524288)!==0)l=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var r=i.alternate;if(r===null)throw Error(c(387));if(r=r.memoizedProps,r!==null){var o=i.type;ot(i.pendingProps.value,r.value)||(n!==null?n.push(o):n=[o])}}else if(i===Oi.current){if(r=i.alternate,r===null)throw Error(c(387));r.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(n!==null?n.push(hl):n=[hl])}i=i.return}return n!==null&&Qo(e,n,t,a),e.flags|=262144,n!==null}function ns(n){for(n=n.firstContext;n!==null;){if(!ot(n.context._currentValue,n.memoizedValue))return!0;n=n.next}return!1}function ui(n){si=n,oa=null,n=n.dependencies,n!==null&&(n.firstContext=null)}function ze(n){return Fd(si,n)}function es(n,e){return si===null&&ui(n),Fd(n,e)}function Fd(n,e){var t=e._currentValue;if(e={context:e,memoizedValue:t,next:null},oa===null){if(n===null)throw Error(c(308));oa=e,n.dependencies={lanes:0,firstContext:e},n.flags|=524288}else oa=oa.next=e;return t}var Zg=typeof AbortController<"u"?AbortController:function(){var n=[],e=this.signal={aborted:!1,addEventListener:function(t,a){n.push(a)}};this.abort=function(){e.aborted=!0,n.forEach(function(t){return t()})}},Pg=s.unstable_scheduleCallback,Fg=s.unstable_NormalPriority,Se={$$typeof:oe,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Xo(){return{controller:new Zg,data:new Map,refCount:0}}function Gl(n){n.refCount--,n.refCount===0&&Pg(Fg,function(){n.controller.abort()})}function Wd(n,e){if((n.pendingLanes&4194048)!==0){var t=n.transitionTypes;for(t===null&&(t=n.transitionTypes=[]),n=0;n<e.length;n++){var a=e[n];t.indexOf(a)===-1&&t.push(a)}}}var Vl=null;function Wg(n){var e=n.transitionTypes;return n.transitionTypes=null,e}var Il=null,Jo=0,ci=0,Gi=null;function $g(n,e){if(Il===null){var t=Il=[];Jo=0,ci=cc(),Gi={status:"pending",value:void 0,then:function(a){t.push(a)}}}return Jo++,e.then($d,$d),e}function $d(){if(--Jo===0&&(Vl=null,Il!==null)){Gi!==null&&(Gi.status="fulfilled");var n=Il;Il=null,ci=0,Gi=null;for(var e=0;e<n.length;e++)(0,n[e])()}}function n1(n,e){var t=[],a={status:"pending",value:null,reason:null,then:function(i){t.push(i)}};return n.then(function(){a.status="fulfilled",a.value=e;for(var i=0;i<t.length;i++)(0,t[i])(e)},function(i){for(a.status="rejected",a.reason=i,i=0;i<t.length;i++)(0,t[i])(void 0)}),a}var nf=nn.S;nn.S=function(n,e){if(Xh=Ge(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&$g(n,e),Vl!==null)for(var t=sl;t!==null;)Wd(t,Vl),t=t.next;if(t=n.types,t!==null){for(var a=sl;a!==null;)Wd(a,t),a=a.next;if(ci!==0){a=Vl,a===null&&(a=Vl=[]);for(var i=0;i<t.length;i++){var l=t[i];a.indexOf(l)===-1&&a.push(l)}}}nf!==null&&nf(n,e)};var di=pt(null);function Zo(){var n=di.current;return n!==null?n:te.pooledCache}function ts(n,e){e===null?Wn(di,di.current):Wn(di,e.pool)}function ef(){var n=Zo();return n===null?null:{parent:Se._currentValue,pool:n}}var Vi=Error(c(460)),Po=Error(c(474)),as=Error(c(542)),is={then:function(){}};function tf(n){return n=n.status,n==="fulfilled"||n==="rejected"}function af(n,e,t){switch(t=n[t],t===void 0?n.push(e):t!==e&&(e.then(Ut,Ut),e=t),e.status){case"fulfilled":return e.value;case"rejected":throw n=e.reason,rf(n),n===void 0&&!("reason"in e)?Error(c(600)):n;default:if(typeof e.status=="string")e.then(Ut,Ut);else{if(n=te,n!==null&&100<n.shellSuspendCounter)throw Error(c(482));n=e,n.status="pending",n.then(function(a){if(e.status==="pending"){var i=e;i.status="fulfilled",i.value=a}},function(a){if(e.status==="pending"){var i=e;i.status="rejected",i.reason=a}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw n=e.reason,rf(n),n}throw hi=e,Vi}}function fi(n){try{var e=n._init;return e(n._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(hi=t,Vi):t}}var hi=null;function lf(){if(hi===null)throw Error(c(459));var n=hi;return hi=null,n}function rf(n){if(n===Vi||n===as)throw Error(c(483))}var Ii=null,Ql=0;function ls(n){var e=Ql;return Ql+=1,Ii===null&&(Ii=[]),af(Ii,n,e)}function Ma(n,e){e=e.props.ref,n.ref=e!==void 0?e:null}function rs(n,e){throw e.$$typeof===pn?Error(c(525)):(n=Object.prototype.toString.call(e),Error(c(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)))}function sf(n){function e(y,p){if(n){var w=y.deletions;w===null?(y.deletions=[p],y.flags|=16):w.push(p)}}function t(y,p){if(!n)return null;for(;p!==null;)e(y,p),p=p.sibling;return null}function a(y){for(var p=new Map;y!==null;)y.key===null?p.set(y.index,y):p.set(y.key,y),y=y.sibling;return p}function i(y,p){return y=ra(y,p),y.index=0,y.sibling=null,y}function l(y,p,w){return y.index=w,n?(w=y.alternate,w!==null?(w=w.index,w<p?(y.flags|=2,p):w):(y.flags|=134217730,p)):(y.flags|=1048576,p)}function r(y){return n&&y.alternate===null&&(y.flags|=134217730),y}function o(y,p,w,k){return p===null||p.tag!==6?(p=Ho(w,y.mode,k),p.return=y,p):(p=i(p,w),p.return=y,p)}function h(y,p,w,k){var F=w.type;return F===Xn?(y=O(y,p,w.props.children,k,w.key),Ma(y,w),y):p!==null&&(p.elementType===F||typeof F=="object"&&F!==null&&F.$$typeof===Sn&&fi(F)===p.type)?(p=i(p,w.props),Ma(p,w),p.return=y,p):(p=Zr(w.type,w.key,w.props,null,y.mode,k),Ma(p,w),p.return=y,p)}function _(y,p,w,k){return p===null||p.tag!==4||p.stateNode.containerInfo!==w.containerInfo||p.stateNode.implementation!==w.implementation?(p=Yo(w,y.mode,k),p.return=y,p):(p=i(p,w.children||[]),p.return=y,p)}function O(y,p,w,k,F){return p===null||p.tag!==7?(p=li(w,y.mode,k,F),p.return=y,p):(p=i(p,w),p.return=y,p)}function M(y,p,w){if(typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint")return p=Ho(""+p,y.mode,w),p.return=y,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case xn:return w=Zr(p.type,p.key,p.props,null,y.mode,w),Ma(w,p),w.return=y,w;case _n:return p=Yo(p,y.mode,w),p.return=y,p;case Sn:return p=fi(p),M(y,p,w)}if(Nn(p)||Z(p))return p=li(p,y.mode,w,null),p.return=y,p;if(typeof p.then=="function")return M(y,ls(p),w);if(p.$$typeof===oe)return M(y,es(y,p),w);rs(y,p)}return null}function b(y,p,w,k){var F=p!==null?p.key:null;if(typeof w=="string"&&w!==""||typeof w=="number"||typeof w=="bigint")return F!==null?null:o(y,p,""+w,k);if(typeof w=="object"&&w!==null){switch(w.$$typeof){case xn:return w.key===F?h(y,p,w,k):null;case _n:return w.key===F?_(y,p,w,k):null;case Sn:return w=fi(w),b(y,p,w,k)}if(Nn(w)||Z(w))return F!==null?null:O(y,p,w,k,null);if(typeof w.then=="function")return b(y,p,ls(w),k);if(w.$$typeof===oe)return b(y,p,es(y,w),k);rs(y,w)}return null}function E(y,p,w,k,F){if(typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint")return y=y.get(w)||null,o(p,y,""+k,F);if(typeof k=="object"&&k!==null){switch(k.$$typeof){case xn:return y=y.get(k.key===null?w:k.key)||null,h(p,y,k,F);case _n:return y=y.get(k.key===null?w:k.key)||null,_(p,y,k,F);case Sn:return k=fi(k),E(y,p,w,k,F)}if(Nn(k)||Z(k))return y=y.get(w)||null,O(p,y,k,F,null);if(typeof k.then=="function")return E(y,p,w,ls(k),F);if(k.$$typeof===oe)return E(y,p,w,es(p,k),F);rs(p,k)}return null}function V(y,p,w,k){for(var F=null,jn=null,sn=p,dn=p=0,Ee=null;sn!==null&&dn<w.length;dn++){sn.index>dn?(Ee=sn,sn=null):Ee=sn.sibling;var Un=b(y,sn,w[dn],k);if(Un===null){sn===null&&(sn=Ee);break}n&&sn&&Un.alternate===null&&e(y,sn),p=l(Un,p,dn),jn===null?F=Un:jn.sibling=Un,jn=Un,sn=Ee}if(dn===w.length)return t(y,sn),An&&sa(y,dn),F;if(sn===null){for(;dn<w.length;dn++)sn=M(y,w[dn],k),sn!==null&&(p=l(sn,p,dn),jn===null?F=sn:jn.sibling=sn,jn=sn);return An&&sa(y,dn),F}for(sn=a(sn);dn<w.length;dn++)Ee=E(sn,y,dn,w[dn],k),Ee!==null&&(n&&(Un=Ee.alternate,Un!==null&&sn.delete(Un.key===null?dn:Un.key)),p=l(Ee,p,dn),jn===null?F=Ee:jn.sibling=Ee,jn=Ee);return n&&sn.forEach(function(Za){return e(y,Za)}),An&&sa(y,dn),F}function en(y,p,w,k){if(w==null)throw Error(c(151));for(var F=null,jn=null,sn=p,dn=p=0,Ee=null,Un=w.next();sn!==null&&!Un.done;dn++,Un=w.next()){sn.index>dn?(Ee=sn,sn=null):Ee=sn.sibling;var Za=b(y,sn,Un.value,k);if(Za===null){sn===null&&(sn=Ee);break}n&&sn&&Za.alternate===null&&e(y,sn),p=l(Za,p,dn),jn===null?F=Za:jn.sibling=Za,jn=Za,sn=Ee}if(Un.done)return t(y,sn),An&&sa(y,dn),F;if(sn===null){for(;!Un.done;dn++,Un=w.next())Un=M(y,Un.value,k),Un!==null&&(p=l(Un,p,dn),jn===null?F=Un:jn.sibling=Un,jn=Un);return An&&sa(y,dn),F}for(sn=a(sn);!Un.done;dn++,Un=w.next())Un=E(sn,y,dn,Un.value,k),Un!==null&&(n&&(Ee=Un.alternate,Ee!==null&&sn.delete(Ee.key===null?dn:Ee.key)),p=l(Un,p,dn),jn===null?F=Un:jn.sibling=Un,jn=Un);return n&&sn.forEach(function(Lv){return e(y,Lv)}),An&&sa(y,dn),F}function En(y,p,w,k){if(typeof w=="object"&&w!==null&&w.type===Xn&&w.key===null&&w.props.ref===void 0&&(w=w.props.children),typeof w=="object"&&w!==null){switch(w.$$typeof){case xn:n:{for(var F=w.key;p!==null;){if(p.key===F){if(F=w.type,F===Xn){if(p.tag===7){t(y,p.sibling),k=i(p,w.props.children),Ma(k,w),k.return=y,y=k;break n}}else if(p.elementType===F||typeof F=="object"&&F!==null&&F.$$typeof===Sn&&fi(F)===p.type){t(y,p.sibling),k=i(p,w.props),Ma(k,w),k.return=y,y=k;break n}t(y,p);break}else e(y,p);p=p.sibling}w.type===Xn?(k=li(w.props.children,y.mode,k,w.key),Ma(k,w),k.return=y,y=k):(k=Zr(w.type,w.key,w.props,null,y.mode,k),Ma(k,w),k.return=y,y=k)}return r(y);case _n:n:{for(F=w.key;p!==null;){if(p.key===F)if(p.tag===4&&p.stateNode.containerInfo===w.containerInfo&&p.stateNode.implementation===w.implementation){t(y,p.sibling),k=i(p,w.children||[]),k.return=y,y=k;break n}else{t(y,p);break}else e(y,p);p=p.sibling}k=Yo(w,y.mode,k),k.return=y,y=k}return r(y);case Sn:return w=fi(w),En(y,p,w,k)}if(Nn(w))return V(y,p,w,k);if(Z(w)){if(F=Z(w),typeof F!="function")throw Error(c(150));return w=F.call(w),en(y,p,w,k)}if(typeof w.then=="function")return En(y,p,ls(w),k);if(w.$$typeof===oe)return En(y,p,es(y,w),k);rs(y,w)}return typeof w=="string"&&w!==""||typeof w=="number"||typeof w=="bigint"?(w=""+w,p!==null&&p.tag===6?(t(y,p.sibling),k=i(p,w),k.return=y,y=k):(t(y,p),k=Ho(w,y.mode,k),k.return=y,y=k),r(y)):t(y,p)}return function(y,p,w,k){try{Ql=0;var F=En(y,p,w,k);return Ii=null,F}catch(sn){if(sn===Vi||sn===as)throw sn;var jn=et(29,sn,null,y.mode);return jn.lanes=k,jn.return=y,jn}}}var mi=sf(!0),of=sf(!1),Ca=!1;function Fo(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Wo(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,callbacks:null})}function Da(n){return{lane:n,tag:0,payload:null,callback:null,next:null}}function Ra(n,e,t){var a=n.updateQueue;if(a===null)return null;if(a=a.shared,(Vn&2)!==0){var i=a.pending;return i===null?e.next=e:(e.next=i.next,i.next=e),a.pending=e,e=Jr(n),Vd(n,null,t),e}return Xr(n,a,e,t),Jr(n)}function Xl(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194048)!==0)){var a=e.lanes;a&=n.pendingLanes,t|=a,e.lanes=t,kt(n,t)}}function $o(n,e){var t=n.updateQueue,a=n.alternate;if(a!==null&&(a=a.updateQueue,t===a)){var i=null,l=null;if(t=t.firstBaseUpdate,t!==null){do{var r={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};l===null?i=l=r:l=l.next=r,t=t.next}while(t!==null);l===null?i=l=e:l=l.next=e}else i=l=e;t={baseState:a.baseState,firstBaseUpdate:i,lastBaseUpdate:l,shared:a.shared,callbacks:a.callbacks},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}var nu=!1;function Jl(){if(nu){var n=Gi;if(n!==null)throw n}}function Zl(n,e,t,a){nu=!1;var i=n.updateQueue;Ca=!1;var l=i.firstBaseUpdate,r=i.lastBaseUpdate,o=i.shared.pending;if(o!==null){i.shared.pending=null;var h=o,_=h.next;h.next=null,r===null?l=_:r.next=_,r=h;var O=n.alternate;O!==null&&(O=O.updateQueue,o=O.lastBaseUpdate,o!==r&&(o===null?O.firstBaseUpdate=_:o.next=_,O.lastBaseUpdate=h))}if(l!==null){var M=i.baseState;r=0,O=_=h=null,o=l;do{var b=o.lane&-536870913,E=b!==o.lane;if(E?(Ln&b)===b:(a&b)===b){b!==0&&b===ci&&(nu=!0),O!==null&&(O=O.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});n:{var V=n,en=o;b=e;var En=t;switch(en.tag){case 1:if(V=en.payload,typeof V=="function"){M=V.call(En,M,b);break n}M=V;break n;case 3:V.flags=V.flags&-65537|128;case 0:if(V=en.payload,b=typeof V=="function"?V.call(En,M,b):V,b==null)break n;M=rn({},M,b);break n;case 2:Ca=!0}}b=o.callback,b!==null&&(n.flags|=64,E&&(n.flags|=8192),E=i.callbacks,E===null?i.callbacks=[b]:E.push(b))}else E={lane:b,tag:o.tag,payload:o.payload,callback:o.callback,next:null},O===null?(_=O=E,h=M):O=O.next=E,r|=b;if(o=o.next,o===null){if(o=i.shared.pending,o===null)break;E=o,o=E.next,E.next=null,i.lastBaseUpdate=E,i.shared.pending=null}}while(!0);O===null&&(h=M),i.baseState=h,i.firstBaseUpdate=_,i.lastBaseUpdate=O,l===null&&(i.shared.lanes=0),Ha|=r,n.lanes=r,n.memoizedState=M}}function uf(n,e){if(typeof n!="function")throw Error(c(191,n));n.call(e)}function cf(n,e){var t=n.callbacks;if(t!==null)for(n.callbacks=null,n=0;n<t.length;n++)uf(t[n],e)}var La=pt(null),ss=pt(0);function df(n,e){n=ma,Wn(ss,n),Wn(La,e),ma=n|e.baseLanes}function eu(){Wn(ss,ma),Wn(La,La.current)}function tu(){ma=ss.current,xe(La),xe(ss)}var Be=pt(null),Ve=null;function ja(n){var e=n.alternate;Wn(qe,qe.current&1),Wn(Be,n),Ve===null&&(e===null||La.current!==null||e.memoizedState!==null)&&(Ve=n)}function au(n){Wn(qe,qe.current),Wn(Be,n),Ve===null&&(Ve=n)}function ff(n){n.tag===22?(Wn(qe,qe.current),Wn(Be,n),Ve===null&&(Ve=n)):za()}function za(){Wn(qe,qe.current),Wn(Be,Be.current)}function ut(n){xe(Be),Ve===n&&(Ve=null),xe(qe)}var qe=pt(0);function Pl(n,e){Wn(Be,Be.current),Wn(qe,e)}function iu(n){xe(qe),xe(Be),Ve===n&&(Ve=null)}function os(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||xc(t)||Nc(t)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!=="independent"){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var ca=0,Tn=null,ne=null,we=null,us=!1,Qi=!1,pi=!1,cs=0,Fl=0,Xi=null,e1=0;function he(){throw Error(c(321))}function lu(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!ot(n[t],e[t]))return!1;return!0}function ru(n,e,t,a,i,l){return ca=l,Tn=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,nn.H=n===null||n.memoizedState===null?Zf:Pf,pi=!1,l=t(a,i),pi=!1,Qi&&(l=mf(e,t,a,i)),hf(n),l}function hf(n){nn.H=vs;var e=ne!==null&&ne.next!==null;if(ca=0,we=ne=Tn=null,us=!1,Fl=0,Xi=null,e)throw Error(c(300));n===null||Te||(n=n.dependencies,n!==null&&ns(n)&&(Te=!0))}function mf(n,e,t,a){Tn=n;var i=0;do{if(Qi&&(Xi=null),Fl=0,Qi=!1,25<=i)throw Error(c(301));if(i+=1,we=ne=null,n.updateQueue!=null){var l=n.updateQueue;l.lastEffect=null,l.events=null,l.stores=null,l.memoCache!=null&&(l.memoCache.index=0)}nn.H=u1,l=e(t,a)}while(Qi);return l}function t1(){var n=nn.H,e=n.useState()[0];return e=typeof e.then=="function"?Wl(e):e,n=n.useState()[0],(ne!==null?ne.memoizedState:null)!==n&&(Tn.flags|=1024),e}function su(){var n=cs!==0;return cs=0,n}function ou(n,e,t){e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~t}function uu(n){if(us){for(n=n.memoizedState;n!==null;){var e=n.queue;e!==null&&(e.pending=null),n=n.next}us=!1}ca=0,we=ne=Tn=null,Qi=!1,Fl=cs=0,Xi=null}function Qe(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return we===null?Tn.memoizedState=we=n:we=we.next=n,we}function ve(){if(ne===null){var n=Tn.alternate;n=n!==null?n.memoizedState:null}else n=ne.next;var e=we===null?Tn.memoizedState:we.next;if(e!==null)we=e,ne=n;else{if(n===null)throw Tn.alternate===null?Error(c(467)):Error(c(310));ne=n,n={memoizedState:ne.memoizedState,baseState:ne.baseState,baseQueue:ne.baseQueue,queue:ne.queue,next:null},we===null?Tn.memoizedState=we=n:we=we.next=n}return we}function ds(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Wl(n){var e=Fl;return Fl+=1,Xi===null&&(Xi=[]),n=af(Xi,n,e),e=Tn,(we===null?e.memoizedState:we.next)===null&&(e=e.alternate,nn.H=e===null||e.memoizedState===null?Zf:Pf),n}function fs(n){if(n!==null&&typeof n=="object"){if(typeof n.then=="function")return Wl(n);if(n.$$typeof===R)return;if(n.$$typeof===oe)return ze(n)}throw Error(c(438,String(n)))}function cu(n){var e=null,t=Tn.updateQueue;if(t!==null&&(e=t.memoCache),e==null){var a=Tn.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(e={data:a.data.map(function(i){return i.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),t===null&&(t=ds(),Tn.updateQueue=t),t.memoCache=e,t=e.data[e.index],t===void 0)for(t=e.data[e.index]=Array(n),a=0;a<n;a++)t[a]=rt;return e.index++,t}function da(n,e){return typeof e=="function"?e(n):e}function hs(n){var e=ve();return du(e,ne,n)}function du(n,e,t){var a=n.queue;if(a===null)throw Error(c(311));a.lastRenderedReducer=t;var i=n.baseQueue,l=a.pending;if(l!==null){if(i!==null){var r=i.next;i.next=l.next,l.next=r}e.baseQueue=i=l,a.pending=null}if(l=n.baseState,i===null)n.memoizedState=l;else{e=i.next;var o=r=null,h=null,_=e,O=!1;do{var M=_.lane&-536870913;if(M!==_.lane?(Ln&M)===M:(ca&M)===M){var b=_.revertLane;if(b===0)h!==null&&(h=h.next={lane:0,revertLane:0,gesture:null,action:_.action,hasEagerState:_.hasEagerState,eagerState:_.eagerState,next:null}),M===ci&&(O=!0);else if((ca&b)===b){_=_.next,b===ci&&(O=!0);continue}else M={lane:0,revertLane:_.revertLane,gesture:null,action:_.action,hasEagerState:_.hasEagerState,eagerState:_.eagerState,next:null},h===null?(o=h=M,r=l):h=h.next=M,Tn.lanes|=b,Ha|=b;M=_.action,pi&&t(l,M),l=_.hasEagerState?_.eagerState:t(l,M)}else b={lane:M,revertLane:_.revertLane,gesture:_.gesture,action:_.action,hasEagerState:_.hasEagerState,eagerState:_.eagerState,next:null},h===null?(o=h=b,r=l):h=h.next=b,Tn.lanes|=M,Ha|=M;_=_.next}while(_!==null&&_!==e);if(h===null?r=l:h.next=o,!ot(l,n.memoizedState)&&(Te=!0,O&&(t=Gi,t!==null)))throw t;n.memoizedState=l,n.baseState=r,n.baseQueue=h,a.lastRenderedState=l}return i===null&&(a.lanes=0),[n.memoizedState,a.dispatch]}function fu(n){var e=ve(),t=e.queue;if(t===null)throw Error(c(311));t.lastRenderedReducer=n;var a=t.dispatch,i=t.pending,l=e.memoizedState;if(i!==null){t.pending=null;var r=i=i.next;do l=n(l,r.action),r=r.next;while(r!==i);ot(l,e.memoizedState)||(Te=!0),e.memoizedState=l,e.baseQueue===null&&(e.baseState=l),t.lastRenderedState=l}return[l,a]}function pf(n,e,t){var a=Tn,i=ve(),l=An;if(l){if(t===void 0)throw Error(c(407));t=t()}else t=e();var r=!ot((ne||i).memoizedState,t);if(r&&(i.memoizedState=t,Te=!0),i=i.queue,pu(bf.bind(null,a,i,n),[n]),n=i.getSnapshot!==e||r||we!==null&&(we.memoizedState.tag&1)!==0,Ji(n?9:8,{destroy:void 0},vf.bind(null,a,i,t,e),null),n){if(a.flags|=2048,te===null)throw Error(c(349));l||(ca&127)!==0||gf(a,e,t)}return t}function gf(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Tn.updateQueue,e===null?(e=ds(),Tn.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function vf(n,e,t,a){e.value=t,e.getSnapshot=a,yf(e)&&_f(n)}function bf(n,e,t){return t(function(){yf(e)&&_f(n)})}function yf(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!ot(n,t)}catch{return!0}}function _f(n){var e=ii(n,2);e!==null&&lt(e,n,2)}function hu(n){var e=Qe();if(typeof n=="function"){var t=n;if(n=t(),pi){P(!0);try{t()}finally{P(!1)}}}return e.memoizedState=e.baseState=n,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:da,lastRenderedState:n},e}function Sf(n,e,t,a){return n.baseState=t,du(n,ne,typeof a=="function"?a:da)}function a1(n,e,t,a,i){if(gs(n))throw Error(c(485));if(n=e.action,n!==null){var l={payload:i,action:n,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){l.listeners.push(r)}};nn.T!==null?t(!0):l.isTransition=!1,a(l),t=e.pending,t===null?(l.next=e.pending=l,wf(e,l)):(l.next=t.next,e.pending=t.next=l)}}function wf(n,e){var t=e.action,a=e.payload,i=n.state;if(e.isTransition){var l=nn.T,r={};r.types=l!==null?l.types:null,nn.T=r;try{var o=t(i,a),h=nn.S;h!==null&&h(r,o),Tf(n,e,o)}catch(_){mu(n,e,_)}finally{l!==null&&r.types!==null&&(l.types=r.types),nn.T=l}}else try{l=t(i,a),Tf(n,e,l)}catch(_){mu(n,e,_)}}function Tf(n,e,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(a){Ef(n,e,a)},function(a){return mu(n,e,a)}):Ef(n,e,t)}function Ef(n,e,t){e.status="fulfilled",e.value=t,Of(e),n.state=t,e=n.pending,e!==null&&(t=e.next,t===e?n.pending=null:(t=t.next,e.next=t,wf(n,t)))}function mu(n,e,t){var a=n.pending;if(n.pending=null,a!==null){a=a.next;do e.status="rejected",e.reason=t,Of(e),e=e.next;while(e!==a)}n.action=null}function Of(n){n=n.listeners;for(var e=0;e<n.length;e++)(0,n[e])()}function xf(n,e){return e}function Nf(n,e){if(An){var t=te.formState;if(t!==null){n:{var a=Tn;if(An){if(ie){e:{for(var i=ie,l=Tt;i.nodeType!==8;){if(!l){i=null;break e}if(i=Ot(i.nextSibling),i===null){i=null;break e}}l=i.data,i=l==="F!"||l==="F"?i:null}if(i){ie=Ot(i.nextSibling),a=i.data==="F!";break n}}Aa(a)}a=!1}a&&(e=t[0])}}return t=Qe(),t.memoizedState=t.baseState=e,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:xf,lastRenderedState:e},t.queue=a,t=Qf.bind(null,Tn,a),a.dispatch=t,a=hu(!1),l=_u.bind(null,Tn,!1,a.queue),a=Qe(),i={state:e,dispatch:null,action:n,pending:null},a.queue=i,t=a1.bind(null,Tn,i,l,t),i.dispatch=t,a.memoizedState=n,[e,t,!1]}function Af(n){var e=ve();return kf(e,ne,n)}function kf(n,e,t){if(e=du(n,e,xf)[0],n=hs(da)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var a=Wl(e)}catch(r){throw r===Vi?as:r}else a=e;e=ve();var i=e.queue,l=i.dispatch;return t!==e.memoizedState&&(Tn.flags|=2048,Ji(9,{destroy:void 0},i1.bind(null,i,t),null)),[a,l,n]}function i1(n,e){n.action=e}function Mf(n){var e=ve(),t=ne;if(t!==null)return kf(e,t,n);ve(),e=e.memoizedState,t=ve();var a=t.queue.dispatch;return t.memoizedState=n,[e,a,!1]}function Ji(n,e,t,a){return n={tag:n,create:t,deps:a,inst:e,next:null},e=Tn.updateQueue,e===null&&(e=ds(),Tn.updateQueue=e),t=e.lastEffect,t===null?e.lastEffect=n.next=n:(a=t.next,t.next=n,n.next=a,e.lastEffect=n),n}function Cf(){return ve().memoizedState}function ms(n,e,t,a){var i=Qe();Tn.flags|=n,i.memoizedState=Ji(1|e,{destroy:void 0},t,a===void 0?null:a)}function ps(n,e,t,a){var i=ve();a=a===void 0?null:a;var l=i.memoizedState.inst;ne!==null&&a!==null&&lu(a,ne.memoizedState.deps)?i.memoizedState=Ji(e,l,t,a):(Tn.flags|=n,i.memoizedState=Ji(1|e,l,t,a))}function Df(n,e){ms(8390656,8,n,e)}function pu(n,e){ps(2048,8,n,e)}function l1(n){Tn.flags|=4;var e=Tn.updateQueue;if(e===null)e=ds(),Tn.updateQueue=e,e.events=[n];else{var t=e.events;t===null?e.events=[n]:t.push(n)}}function Rf(n){var e=ve().memoizedState;return l1({ref:e,nextImpl:n}),function(){if((Vn&2)!==0)throw Error(c(440));return e.impl.apply(void 0,arguments)}}function Lf(n,e){return ps(4,2,n,e)}function jf(n,e){return ps(4,4,n,e)}function zf(n,e){if(typeof e=="function"){n=n();var t=e(n);return function(){typeof t=="function"?t():e(null)}}if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function Bf(n,e,t){t=t!=null?t.concat([n]):null,ps(4,4,zf.bind(null,e,n),t)}function gu(){}function qf(n,e){var t=ve();e=e===void 0?null:e;var a=t.memoizedState;return e!==null&&lu(e,a[1])?a[0]:(t.memoizedState=[n,e],n)}function Uf(n,e){var t=ve();e=e===void 0?null:e;var a=t.memoizedState;if(e!==null&&lu(e,a[1]))return a[0];if(a=n(),pi){P(!0);try{n()}finally{P(!1)}}return t.memoizedState=[a,e],a}function vu(n,e,t){return t===void 0||(ca&1073741824)!==0&&(Ln&261930)===0?n.memoizedState=e:(n.memoizedState=t,n=Zh(),Tn.lanes|=n,Ha|=n,t)}function Hf(n,e,t,a){return ot(t,e)?t:La.current!==null?(n=vu(n,t,a),ot(n,e)||(Te=!0),n):(ca&106)===0||(ca&1073741824)!==0&&(Ln&261930)===0?(Te=!0,n.memoizedState=t):(n=Zh(),Tn.lanes|=n,Ha|=n,e)}function Yf(n,e,t,a,i){var l=cn.p;cn.p=l!==0&&8>l?l:8;var r=nn.T,o={};o.types=r!==null?r.types:null,nn.T=o,_u(n,!1,e,t);try{var h=i(),_=nn.S;if(_!==null&&_(o,h),h!==null&&typeof h=="object"&&typeof h.then=="function"){var O=n1(h,a);$l(n,e,O,ht(n))}else $l(n,e,a,ht(n))}catch(M){$l(n,e,{then:function(){},status:"rejected",reason:M},ht())}finally{cn.p=l,r!==null&&o.types!==null&&(r.types=o.types),nn.T=r}}function r1(){}function bu(n,e,t,a){if(n.tag!==5)throw Error(c(476));var i=Kf(n).queue;Yf(n,i,e,Pe,t===null?r1:function(){return Gf(n),t(a)})}function Kf(n){var e=n.memoizedState;if(e!==null)return e;e={memoizedState:Pe,baseState:Pe,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:da,lastRenderedState:Pe},next:null};var t={};return e.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:da,lastRenderedState:t},next:null},n.memoizedState=e,n=n.alternate,n!==null&&(n.memoizedState=e),e}function Gf(n){var e=Kf(n);e.next===null&&(e=n.alternate.memoizedState),$l(n,e.next.queue,{},ht())}function yu(){return ze(hl)}function Vf(){return ve().memoizedState}function If(){return ve().memoizedState}function s1(n){for(var e=n.return;e!==null;){switch(e.tag){case 24:case 3:var t=ht();n=Da(t);var a=Ra(e,n,t);a!==null&&(lt(a,e,t),Xl(a,e,t)),e={cache:Xo()},n.payload=e;return}e=e.return}}function o1(n,e,t){var a=ht();t={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},gs(n)?Xf(e,t):(t=qo(n,e,t,a),t!==null&&(lt(t,n,a),Jf(t,e,a)))}function Qf(n,e,t){var a=ht();$l(n,e,t,a)}function $l(n,e,t,a){var i={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(gs(n))Xf(e,i);else{var l=n.alternate;if(n.lanes===0&&(l===null||l.lanes===0)&&(l=e.lastRenderedReducer,l!==null))try{var r=e.lastRenderedState,o=l(r,t);if(i.hasEagerState=!0,i.eagerState=o,ot(o,r))return Xr(n,e,i,0),te===null&&Qr(),!1}catch{}if(t=qo(n,e,i,a),t!==null)return lt(t,n,a),Jf(t,e,a),!0}return!1}function _u(n,e,t,a){if(a={lane:2,revertLane:cc(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},gs(n)){if(e)throw Error(c(479))}else e=qo(n,t,a,2),e!==null&&lt(e,n,2)}function gs(n){var e=n.alternate;return n===Tn||e!==null&&e===Tn}function Xf(n,e){Qi=us=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function Jf(n,e,t){if((t&4194048)!==0){var a=e.lanes;a&=n.pendingLanes,t|=a,e.lanes=t,kt(n,t)}}var vs={readContext:ze,use:fs,useCallback:he,useContext:he,useEffect:he,useImperativeHandle:he,useLayoutEffect:he,useInsertionEffect:he,useMemo:he,useReducer:he,useRef:he,useState:he,useDebugValue:he,useDeferredValue:he,useTransition:he,useSyncExternalStore:he,useId:he,useHostTransitionStatus:he,useFormState:he,useActionState:he,useOptimistic:he,useMemoCache:he,useCacheRefresh:he,useEffectEvent:he},Zf={readContext:ze,use:fs,useCallback:function(n,e){return Qe().memoizedState=[n,e===void 0?null:e],n},useContext:ze,useEffect:Df,useImperativeHandle:function(n,e,t){t=t!=null?t.concat([n]):null,ms(4194308,4,zf.bind(null,e,n),t)},useLayoutEffect:function(n,e){return ms(4194308,4,n,e)},useInsertionEffect:function(n,e){ms(4,2,n,e)},useMemo:function(n,e){var t=Qe();e=e===void 0?null:e;var a=n();if(pi){P(!0);try{n()}finally{P(!1)}}return t.memoizedState=[a,e],a},useReducer:function(n,e,t){var a=Qe();if(t!==void 0){var i=t(e);if(pi){P(!0);try{t(e)}finally{P(!1)}}}else i=e;return a.memoizedState=a.baseState=i,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},a.queue=n,n=n.dispatch=o1.bind(null,Tn,n),[a.memoizedState,n]},useRef:function(n){var e=Qe();return n={current:n},e.memoizedState=n},useState:function(n){n=hu(n);var e=n.queue,t=Qf.bind(null,Tn,e);return e.dispatch=t,[n.memoizedState,t]},useDebugValue:gu,useDeferredValue:function(n,e){var t=Qe();return vu(t,n,e)},useTransition:function(){var n=hu(!1);return n=Yf.bind(null,Tn,n.queue,!0,!1),Qe().memoizedState=n,[!1,n]},useSyncExternalStore:function(n,e,t){var a=Tn,i=Qe();if(An){if(t===void 0)throw Error(c(407));t=t()}else{if(t=e(),te===null)throw Error(c(349));(Ln&127)!==0||gf(a,e,t)}i.memoizedState=t;var l={value:t,getSnapshot:e};return i.queue=l,Df(bf.bind(null,a,l,n),[n]),a.flags|=2048,Ji(9,{destroy:void 0},vf.bind(null,a,l,t,e),null),t},useId:function(){var n=Qe(),e=te.identifierPrefix;if(An){var t=Yt,a=Ht;t=(a&~(1<<32-G(a)-1)).toString(32)+t,e="_"+e+"R_"+t,t=cs++,0<t&&(e+="H"+t.toString(32)),e+="_"}else t=e1++,e="_"+e+"r_"+t.toString(32)+"_";return n.memoizedState=e},useHostTransitionStatus:yu,useFormState:Nf,useActionState:Nf,useOptimistic:function(n){var e=Qe();e.memoizedState=e.baseState=n;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=t,e=_u.bind(null,Tn,!0,t),t.dispatch=e,[n,e]},useMemoCache:cu,useCacheRefresh:function(){return Qe().memoizedState=s1.bind(null,Tn)},useEffectEvent:function(n){var e=Qe(),t={impl:n};return e.memoizedState=t,function(){if((Vn&2)!==0)throw Error(c(440));return t.impl.apply(void 0,arguments)}}},Pf={readContext:ze,use:fs,useCallback:qf,useContext:ze,useEffect:pu,useImperativeHandle:Bf,useInsertionEffect:Lf,useLayoutEffect:jf,useMemo:Uf,useReducer:hs,useRef:Cf,useState:function(){return hs(da)},useDebugValue:gu,useDeferredValue:function(n,e){var t=ve();return Hf(t,ne.memoizedState,n,e)},useTransition:function(){var n=hs(da)[0],e=ve().memoizedState;return[typeof n=="boolean"?n:Wl(n),e]},useSyncExternalStore:pf,useId:Vf,useHostTransitionStatus:yu,useFormState:Af,useActionState:Af,useOptimistic:function(n,e){var t=ve();return Sf(t,ne,n,e)},useMemoCache:cu,useCacheRefresh:If,useEffectEvent:Rf},u1={readContext:ze,use:fs,useCallback:qf,useContext:ze,useEffect:pu,useImperativeHandle:Bf,useInsertionEffect:Lf,useLayoutEffect:jf,useMemo:Uf,useReducer:fu,useRef:Cf,useState:function(){return fu(da)},useDebugValue:gu,useDeferredValue:function(n,e){var t=ve();return ne===null?vu(t,n,e):Hf(t,ne.memoizedState,n,e)},useTransition:function(){var n=fu(da)[0],e=ve().memoizedState;return[typeof n=="boolean"?n:Wl(n),e]},useSyncExternalStore:pf,useId:Vf,useHostTransitionStatus:yu,useFormState:Mf,useActionState:Mf,useOptimistic:function(n,e){var t=ve();return ne!==null?Sf(t,ne,n,e):(t.baseState=n,[n,t.queue.dispatch])},useMemoCache:cu,useCacheRefresh:If,useEffectEvent:Rf};function Su(n,e,t,a){e=n.memoizedState,t=t(a,e),t=t==null?e:rn({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var wu={enqueueSetState:function(n,e,t){n=n._reactInternals;var a=ht(),i=Da(a);i.payload=e,t!=null&&(i.callback=t),e=Ra(n,i,a),e!==null&&(lt(e,n,a),Xl(e,n,a))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var a=ht(),i=Da(a);i.tag=1,i.payload=e,t!=null&&(i.callback=t),e=Ra(n,i,a),e!==null&&(lt(e,n,a),Xl(e,n,a))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=ht(),a=Da(t);a.tag=2,e!=null&&(a.callback=e),e=Ra(n,a,t),e!==null&&(lt(e,n,t),Xl(e,n,t))}};function Ff(n,e,t,a,i,l,r){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(a,l,r):e.prototype&&e.prototype.isPureReactComponent?!Ul(t,a)||!Ul(i,l):!0}function Wf(n,e,t,a){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,a),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,a),e.state!==n&&wu.enqueueReplaceState(e,e.state,null)}function gi(n,e){var t=e;if("ref"in e){t={};for(var a in e)a!=="ref"&&(t[a]=e[a])}if(n=n.defaultProps){t===e&&(t=rn({},t));for(var i in n)t[i]===void 0&&(t[i]=n[i])}return t}function $f(n){Ir(n)}function nh(n){console.error(n)}function eh(n){Ir(n)}function bs(n,e){try{var t=n.onUncaughtError;t(e.value,{componentStack:e.stack})}catch(a){setTimeout(function(){throw a})}}function th(n,e,t){try{var a=n.onCaughtError;a(t.value,{componentStack:t.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function Tu(n,e,t){return t=Da(t),t.tag=3,t.payload={element:null},t.callback=function(){bs(n,e)},t}function ah(n){return n=Da(n),n.tag=3,n}function ih(n,e,t,a){var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var l=a.value;n.payload=function(){return i(l)},n.callback=function(){th(e,t,a)}}var r=t.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(n.callback=function(){th(e,t,a),typeof i!="function"&&(Ya===null?Ya=new Set([this]):Ya.add(this));var o=a.stack;this.componentDidCatch(a.value,{componentStack:o!==null?o:""})})}function c1(n,e,t,a,i){if(t.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(e=t.alternate,e!==null&&oi(e,t,i,!0),t=Be.current,t!==null){switch(t.tag){case 31:case 13:case 19:return Ve===null?Us():t.alternate===null&&me===0&&(me=3),t.flags&=-257,t.flags|=65536,t.lanes=i,a===is?t.flags|=16384:(e=t.updateQueue,e===null?t.updateQueue=new Set([a]):e.add(a),sc(n,a,i)),!1;case 22:return t.flags|=65536,a===is?t.flags|=16384:(e=t.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([a])},t.updateQueue=e):(t=e.retryQueue,t===null?e.retryQueue=new Set([a]):t.add(a)),sc(n,a,i)),!1}throw Error(c(435,t.tag))}return sc(n,a,i),Us(),!1}if(An)return e=Be.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=i,a!==Go&&(n=Error(c(422),{cause:a}),Kl(_t(n,t)))):(a!==Go&&(e=Error(c(423),{cause:a}),Kl(_t(e,t))),n=n.current.alternate,n.flags|=65536,i&=-i,n.lanes|=i,a=_t(a,t),i=Tu(n.stateNode,a,i),$o(n,i),me!==4&&(me=2)),!1;var l=Error(c(520),{cause:a});if(l=_t(l,t),sr===null?sr=[l]:sr.push(l),me!==4&&(me=2),e===null)return!0;a=_t(a,t),t=e;do{switch(t.tag){case 3:return t.flags|=65536,n=i&-i,t.lanes|=n,n=Tu(t.stateNode,a,n),$o(t,n),!1;case 1:if(e=t.type,l=t.stateNode,(t.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||l!==null&&typeof l.componentDidCatch=="function"&&(Ya===null||!Ya.has(l))))return t.flags|=65536,i&=-i,t.lanes|=i,i=ah(i),ih(i,n,t,a),$o(t,i),!1;break;case 22:if(t.memoizedState!==null)return t.flags|=65536,!1}t=t.return}while(t!==null);return!1}var Eu=Error(c(461)),Te=!1;function Ae(n,e,t,a){e.child=n===null?of(e,null,t,a):mi(e,n.child,t,a)}function lh(n,e,t,a,i){t=t.render;var l=e.ref;if("ref"in a){var r={};for(var o in a)o!=="ref"&&(r[o]=a[o])}else r=a;return ui(e),a=ru(n,e,t,r,l,i),o=su(),n!==null&&!Te?(ou(n,e,i),fa(n,e,i)):(An&&o&&Fr(e),e.flags|=1,Ae(n,e,a,i),e.child)}function rh(n,e,t,a,i){if(n===null){var l=t.type;return typeof l=="function"&&!Uo(l)&&l.defaultProps===void 0&&t.compare===null?(e.tag=15,e.type=l,sh(n,e,l,a,i)):(n=Zr(t.type,null,a,e,e.mode,i),n.ref=e.ref,n.return=e,e.child=n)}if(l=n.child,!Du(n,i)){var r=l.memoizedProps;if(t=t.compare,t=t!==null?t:Ul,t(r,a)&&n.ref===e.ref)return fa(n,e,i)}return e.flags|=1,n=ra(l,a),n.ref=e.ref,n.return=e,e.child=n}function sh(n,e,t,a,i){if(n!==null){var l=n.memoizedProps;if(Ul(l,a)&&n.ref===e.ref)if(Te=!1,e.pendingProps=a=l,Du(n,i))(n.flags&131072)!==0&&(Te=!0);else return e.lanes=n.lanes,fa(n,e,i)}return Ou(n,e,t,a,i)}function oh(n,e,t,a){var i=a.children,l=n!==null?n.memoizedState:null;if(n===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((e.flags&128)!==0){if(l=l!==null?l.baseLanes|t:t,n!==null){for(a=e.child=n.child,i=0;a!==null;)i=i|a.lanes|a.childLanes,a=a.sibling;a=i&~l}else a=0,e.child=null;return uh(n,e,l,t,a)}if((t&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},n!==null&&ts(e,l!==null?l.cachePool:null),l!==null?df(e,l):eu(),ff(e);else return a=e.lanes=536870912,uh(n,e,l!==null?l.baseLanes|t:t,t,a)}else l!==null?(ts(e,l.cachePool),df(e,l),za(),e.memoizedState=null):(n!==null&&ts(e,null),eu(),za());return Ae(n,e,i,t),e.child}function nr(n,e){return n!==null&&n.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function uh(n,e,t,a,i){var l=Zo();return l=l===null?null:{parent:Se._currentValue,pool:l},e.memoizedState={baseLanes:t,cachePool:l},n!==null&&ts(e,null),eu(),ff(e),n!==null&&oi(n,e,a,!0),e.childLanes=i,null}function ys(n,e){return e=_s({mode:e.mode,children:e.children},n.mode),e.ref=n.ref,n.child=e,e.return=n,e}function ch(n,e,t){return mi(e,n.child,null,t),n=ys(e,e.pendingProps),n.flags|=2,ut(e),e.memoizedState=null,n}function d1(n,e,t){var a=e.pendingProps,i=(e.flags&128)!==0;if(e.flags&=-129,n===null){if(An){if(a.mode==="hidden")return n=ys(e,a),e.lanes=536870912,n.memoizedState={baseLanes:0,cachePool:null},nr(null,n);if(au(e),(n=ie)?(n=zm(n,Tt),n=n!==null&&n.data==="&"?n:null,n!==null&&(e.memoizedState={dehydrated:n,treeContext:xa!==null?{id:Ht,overflow:Yt}:null,retryLane:536870912,hydrationErrors:null},t=Qd(n),t.return=e,e.child=t,Ce=e,ie=null)):n=null,n===null)throw Aa(e);return e.lanes=536870912,null}return ys(e,a)}var l=n.memoizedState;if(l!==null){var r=l.dehydrated;if(au(e),i)if(e.flags&256)e.flags&=-257,e=ch(n,e,t);else if(e.memoizedState!==null)e.child=n.child,e.flags|=128,e=null;else throw Error(c(558));else if(Te||oi(n,e,t,!1),i=(t&n.childLanes)!==0,Te||i){if(La.current===null){if(a=te,a!==null&&(r=kl(a,t),r!==0&&r!==l.retryLane))throw l.retryLane=r,ii(n,r),lt(a,n,r),Eu;Us()}e=ch(n,e,t)}else n=l.treeContext,ie=Ot(r.nextSibling),Ce=e,An=!0,Na=null,Tt=!1,n!==null&&Zd(e,n),e=ys(e,a),e.flags|=134221824;return e}return n=ra(n.child,{mode:a.mode,children:a.children}),n.ref=e.ref,e.child=n,n.return=e,n}function Zi(n,e){var t=e.ref;if(t===null)n!==null&&n.ref!==null&&(e.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(c(284));(n===null||n.ref!==t)&&(e.flags|=4194816)}}function Ou(n,e,t,a,i){return ui(e),t=ru(n,e,t,a,void 0,i),a=su(),n!==null&&!Te?(ou(n,e,i),fa(n,e,i)):(An&&a&&Fr(e),e.flags|=1,Ae(n,e,t,i),e.child)}function dh(n,e,t,a,i,l){return ui(e),e.updateQueue=null,t=mf(e,a,t,i),hf(n),a=su(),n!==null&&!Te?(ou(n,e,l),fa(n,e,l)):(An&&a&&Fr(e),e.flags|=1,Ae(n,e,t,l),e.child)}function fh(n,e,t,a,i){if(ui(e),e.stateNode===null){var l=Ui,r=t.contextType;typeof r=="object"&&r!==null&&(l=ze(r)),l=new t(a,l),e.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,l.updater=wu,e.stateNode=l,l._reactInternals=e,l=e.stateNode,l.props=a,l.state=e.memoizedState,l.refs={},Fo(e),r=t.contextType,l.context=typeof r=="object"&&r!==null?ze(r):Ui,l.state=e.memoizedState,r=t.getDerivedStateFromProps,typeof r=="function"&&(Su(e,t,r,a),l.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(r=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),r!==l.state&&wu.enqueueReplaceState(l,l.state,null),Zl(e,a,l,i),Jl(),l.state=e.memoizedState),typeof l.componentDidMount=="function"&&(e.flags|=4194308),a=!0}else if(n===null){l=e.stateNode;var o=e.memoizedProps,h=gi(t,o);l.props=h;var _=l.context,O=t.contextType;r=Ui,typeof O=="object"&&O!==null&&(r=ze(O));var M=t.getDerivedStateFromProps;O=typeof M=="function"||typeof l.getSnapshotBeforeUpdate=="function",o=e.pendingProps!==o,O||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(o||_!==r)&&Wf(e,l,a,r),Ca=!1;var b=e.memoizedState;l.state=b,Zl(e,a,l,i),Jl(),_=e.memoizedState,o||b!==_||Ca?(typeof M=="function"&&(Su(e,t,M,a),_=e.memoizedState),(h=Ca||Ff(e,t,h,a,b,_,r))?(O||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount()),typeof l.componentDidMount=="function"&&(e.flags|=4194308)):(typeof l.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=a,e.memoizedState=_),l.props=a,l.state=_,l.context=r,a=h):(typeof l.componentDidMount=="function"&&(e.flags|=4194308),a=!1)}else{l=e.stateNode,Wo(n,e),r=e.memoizedProps,O=gi(t,r),l.props=O,M=e.pendingProps,b=l.context,_=t.contextType,h=Ui,typeof _=="object"&&_!==null&&(h=ze(_)),o=t.getDerivedStateFromProps,(_=typeof o=="function"||typeof l.getSnapshotBeforeUpdate=="function")||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(r!==M||b!==h)&&Wf(e,l,a,h),Ca=!1,b=e.memoizedState,l.state=b,Zl(e,a,l,i),Jl();var E=e.memoizedState;r!==M||b!==E||Ca||n!==null&&n.dependencies!==null&&ns(n.dependencies)?(typeof o=="function"&&(Su(e,t,o,a),E=e.memoizedState),(O=Ca||Ff(e,t,O,a,b,E,h)||n!==null&&n.dependencies!==null&&ns(n.dependencies))?(_||typeof l.UNSAFE_componentWillUpdate!="function"&&typeof l.componentWillUpdate!="function"||(typeof l.componentWillUpdate=="function"&&l.componentWillUpdate(a,E,h),typeof l.UNSAFE_componentWillUpdate=="function"&&l.UNSAFE_componentWillUpdate(a,E,h)),typeof l.componentDidUpdate=="function"&&(e.flags|=4),typeof l.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof l.componentDidUpdate!="function"||r===n.memoizedProps&&b===n.memoizedState||(e.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||r===n.memoizedProps&&b===n.memoizedState||(e.flags|=1024),e.memoizedProps=a,e.memoizedState=E),l.props=a,l.state=E,l.context=h,a=O):(typeof l.componentDidUpdate!="function"||r===n.memoizedProps&&b===n.memoizedState||(e.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||r===n.memoizedProps&&b===n.memoizedState||(e.flags|=1024),a=!1)}return l=a,Zi(n,e),a=(e.flags&128)!==0,l||a?(l=e.stateNode,t=a&&typeof t.getDerivedStateFromError!="function"?null:l.render(),e.flags|=1,n!==null&&a?(e.child=mi(e,n.child,null,i),e.child=mi(e,null,t,i)):Ae(n,e,t,i),e.memoizedState=l.state,n=e.child):n=fa(n,e,i),n}function hh(n,e,t,a){return ri(),e.flags|=256,Ae(n,e,t,a),e.child}var xu={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Nu(n){return{baseLanes:n,cachePool:ef()}}function Au(n,e,t){return n=n!==null?n.childLanes&~t:0,e&&(n|=ft),n}function mh(n,e,t){var a=e.pendingProps,i=!1,l=(e.flags&128)!==0,r;if((r=l)||(r=n!==null&&n.memoizedState===null?!1:(qe.current&2)!==0),r&&(i=!0,e.flags&=-129),r=(e.flags&32)!==0,e.flags&=-33,n===null){if(An){if(i?ja(e):za(),(n=ie)?(n=zm(n,Tt),n=n!==null&&n.data!=="&"?n:null,n!==null&&(e.memoizedState={dehydrated:n,treeContext:xa!==null?{id:Ht,overflow:Yt}:null,retryLane:536870912,hydrationErrors:null},t=Qd(n),t.return=e,e.child=t,Ce=e,ie=null)):n=null,n===null)throw Aa(e);return Nc(n)?e.lanes=32:e.lanes=536870912,null}return l=a.children,a=a.fallback,i?(za(),i=e.mode,l=_s({mode:"hidden",children:l},i),a=li(a,i,t,null),l.return=e,a.return=e,l.sibling=a,e.child=l,a=e.child,a.memoizedState=Nu(t),a.childLanes=Au(n,r,t),e.memoizedState=xu,nr(null,a)):(ja(e),ku(e,l))}var o=n.memoizedState;if(o!==null){var h=o.dehydrated;if(h!==null)return f1(n,e,l,r,a,h,o,t)}return i?(za(),i=a.fallback,l=e.mode,o=n.child,h=o.sibling,a=ra(o,{mode:"hidden",children:a.children}),a.subtreeFlags=o.subtreeFlags&1206910976,h!==null?i=ra(h,i):(i=li(i,l,t,null),i.flags|=2),i.return=e,a.return=e,a.sibling=i,e.child=a,nr(null,a),a=e.child,i=n.child.memoizedState,i===null?i=Nu(t):(l=i.cachePool,l!==null?(o=Se._currentValue,l=l.parent!==o?{parent:o,pool:o}:l):l=ef(),i={baseLanes:i.baseLanes|t,cachePool:l}),a.memoizedState=i,a.childLanes=Au(n,r,t),e.memoizedState=xu,nr(n.child,a)):(ja(e),t=n.child,n=t.sibling,t=ra(t,{mode:"visible",children:a.children}),t.return=e,t.sibling=null,n!==null&&(r=e.deletions,r===null?(e.deletions=[n],e.flags|=16):r.push(n)),e.child=t,e.memoizedState=null,t)}function ku(n,e){return e=_s({mode:"visible",children:e},n.mode),e.return=n,n.child=e}function _s(n,e){return n=et(22,n,null,e),n.lanes=0,n}function Ss(n,e,t){return mi(e,n.child,null,t),n=ku(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function f1(n,e,t,a,i,l,r,o){if(t)return e.flags&256?(ja(e),e.flags&=-257,Ss(n,e,o)):e.memoizedState!==null?(za(),e.child=n.child,e.flags|=128,null):(za(),l=i.fallback,r=e.mode,i=_s({mode:"visible",children:i.children},r),l=li(l,r,o,null),l.flags|=2,i.return=e,l.return=e,i.sibling=l,e.child=i,mi(e,n.child,null,o),i=e.child,i.memoizedState=Nu(o),i.childLanes=Au(n,a,o),e.memoizedState=xu,nr(null,i));if(ja(e),Nc(l)){if(a=l.nextSibling&&l.nextSibling.dataset,a)var h=a.dgst;return a=h,a!==""&&(i=Error(c(419)),i.stack="",i.digest=a,Kl({value:i,source:null,stack:null})),Ss(n,e,o)}if(Te||oi(n,e,o,!1),a=(o&n.childLanes)!==0,Te||a){if(La.current!==null)return Ss(n,e,o);if(a=te,a!==null&&(i=kl(a,o),i!==0&&i!==r.retryLane))throw r.retryLane=i,ii(n,i),lt(a,n,i),Eu;return xc(l)||Us(),Ss(n,e,o)}return xc(l)?(e.flags|=192,e.child=n.child,null):(n=r.treeContext,ie=Ot(l.nextSibling),Ce=e,An=!0,Na=null,Tt=!1,n!==null&&Zd(e,n),e=ku(e,i.children),e.flags|=134221824,e)}function ph(n,e,t){n.lanes|=e;var a=n.alternate;a!==null&&(a.lanes|=e),$r(n.return,e,t)}function gh(n){for(var e=null;n!==null;){var t=n.alternate;t!==null&&os(t)===null&&(e=n),n=n.sibling}return e}function ws(n,e,t,a,i,l){var r=n.memoizedState;r===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:a,tail:t,tailMode:i,treeForkCount:l}:(r.isBackwards=e,r.rendering=null,r.renderingStartTime=0,r.last=a,r.tail=t,r.tailMode=i,r.treeForkCount=l)}function Mu(n){var e=n.child;for(n.child=null;e!==null;){var t=e.sibling;e.sibling=n.child,n.child=e,e=t}}function Cu(n,e,t){var a=e.pendingProps,i=a.revealOrder,l=a.tail;a=a.children;var r=qe.current;if(e.flags&128)return Pl(e,r),null;var o=(r&2)!==0;if(o?(r=r&1|2,e.flags|=128):r&=1,Pl(e,r),i==="backwards"&&n!==null?(Mu(n),Ae(n,e,a,t),Mu(n)):Ae(n,e,a,t),a=An?Yl:0,!o&&n!==null&&(n.flags&128)!==0)n:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&ph(n,t,e);else if(n.tag===19)ph(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break n;for(;n.sibling===null;){if(n.return===null||n.return===e)break n;n=n.return}n.sibling.return=n.return,n=n.sibling}switch(i){case"backwards":t=gh(e.child),t===null?(i=e.child,e.child=null):(i=t.sibling,t.sibling=null,Mu(e)),ws(e,!0,i,null,l,a);break;case"unstable_legacy-backwards":for(t=null,i=e.child,e.child=null;i!==null;){if(n=i.alternate,n!==null&&os(n)===null){e.child=i;break}n=i.sibling,i.sibling=t,t=i,i=n}ws(e,!0,t,null,l,a);break;case"together":ws(e,!1,null,null,void 0,a);break;case"independent":e.memoizedState=null;break;default:t=gh(e.child),t===null?(i=e.child,e.child=null):(i=t.sibling,t.sibling=null),ws(e,!1,i,t,l,a)}return e.child}function vh(n,e,t){var a=e.pendingProps;return ka(e,e.type,a.value),Ae(n,e,a.children,t),e.child}function fa(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),Ha|=e.lanes,(t&e.childLanes)===0)if(n!==null){if(oi(n,e,t,!1),(t&e.childLanes)===0)return null}else return null;if(n!==null&&e.child!==n.child)throw Error(c(153));if(e.child!==null){for(n=e.child,t=ra(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=ra(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function Du(n,e){return(n.lanes&e)!==0?!0:(n=n.dependencies,!!(n!==null&&ns(n)))}function h1(n,e,t){switch(e.tag){case 3:$a(e,e.stateNode.containerInfo),ka(e,Se,n.memoizedState.cache),ri();break;case 27:case 5:xi(e);break;case 4:$a(e,e.stateNode.containerInfo);break;case 10:ka(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,au(e),null;break;case 13:var a=e.memoizedState;if(a!==null){if(a.dehydrated!==null)return ja(e),e.flags|=128,null;a=oi(n,e,t,!1);var i=e.child.childLanes;return a||(t&i)!==0?mh(n,e,t):(ja(e),n=fa(n,e,t),n!==null?n.sibling:null)}ja(e);break;case 19:if(e.flags&128)return Cu(n,e,t);if(i=(n.flags&128)!==0,a=(t&e.childLanes)!==0,a||(oi(n,e,t,!1),a=(t&e.childLanes)!==0),i){if(a)return Cu(n,e,t);e.flags|=128}if(i=e.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Pl(e,qe.current),a)break;return null;case 22:return e.lanes=0,oh(n,e,t,e.pendingProps);case 24:ka(e,Se,n.memoizedState.cache)}return fa(n,e,t)}function bh(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps)Te=!0;else{if(!Du(n,t)&&(e.flags&128)===0)return Te=!1,h1(n,e,t);Te=(n.flags&131072)!==0}else Te=!1,An&&(e.flags&1048576)!==0&&Jd(e,Yl,e.index);switch(e.lanes=0,e.tag){case 16:n:{var a=e.pendingProps;if(n=fi(e.elementType),e.type=n,typeof n=="function")Uo(n)?(a=gi(n,a),e.tag=1,e=fh(null,e,n,a,t)):(e.tag=0,e=Ou(null,e,n,a,t));else{if(n!=null){var i=n.$$typeof;if(i===K){e.tag=11,e=lh(null,e,n,a,t);break n}else if(i===kn){e.tag=14,e=rh(null,e,n,a,t);break n}else if(i===oe){e.tag=10,e.type=n,e=vh(null,e,t);break n}}throw e=Cn(n)||n,Error(c(306,e,""))}}return e;case 0:return Ou(n,e,e.type,e.pendingProps,t);case 1:return a=e.type,i=gi(a,e.pendingProps),fh(n,e,a,i,t);case 3:n:{if($a(e,e.stateNode.containerInfo),n===null)throw Error(c(387));a=e.pendingProps;var l=e.memoizedState;i=l.element,Wo(n,e),Zl(e,a,null,t);var r=e.memoizedState;if(a=r.cache,ka(e,Se,a),a!==l.cache&&Qo(e,[Se],t,!0),Jl(),a=r.element,l.isDehydrated)if(l={element:a,isDehydrated:!1,cache:r.cache},e.updateQueue.baseState=l,e.memoizedState=l,e.flags&256){e=hh(n,e,a,t);break n}else if(a!==i){i=_t(Error(c(424)),e),Kl(i),e=hh(n,e,a,t);break n}else for(n=e.stateNode.containerInfo,n.nodeType===9?n=n.body:n=n.nodeName==="HTML"?n.ownerDocument.body:n,ie=Ot(n.firstChild),Ce=e,An=!0,Na=null,Tt=!0,t=of(e,null,a,t),e.child=t;t;)t.flags=t.flags&-3|134221824,t=t.sibling;else{if(ri(),a===i){e=fa(n,e,t);break n}Ae(n,e,a,t)}e=e.child}return e;case 26:return Zi(n,e),n===null?(t=Gm(e.type,null,e.pendingProps,null))?e.memoizedState=t:An||(e.stateNode=wm(e.type,e.pendingProps,zt.current,e)):e.memoizedState=Gm(e.type,n.memoizedProps,e.pendingProps,n.memoizedState),null;case 27:return xi(e),n===null&&An&&(a=e.stateNode=Um(e.type,e.pendingProps,zt.current),Ce=e,Tt=!0,i=ie,Va(e.type)?(Ac=i,ie=Ot(a.firstChild)):ie=i),Ae(n,e,e.pendingProps.children,t),Zi(n,e),n===null&&(e.flags|=4194304),e.child;case 5:return n===null&&An&&((i=a=ie)&&(a=sv(a,e.type,e.pendingProps,Tt),a!==null?(e.stateNode=a,Ce=e,ie=Ot(a.firstChild),Tt=!1,i=!0):i=!1),i||Aa(e)),xi(e),i=e.type,l=e.pendingProps,r=n!==null?n.memoizedProps:null,a=l.children,yc(i,l)?a=null:r!==null&&yc(i,r)&&(e.flags|=32),e.memoizedState!==null&&(i=ru(n,e,t1,null,null,t),hl._currentValue=i),Zi(n,e),Ae(n,e,a,t),e.child;case 6:return n===null&&An&&((n=t=ie)&&(t=ov(t,e.pendingProps,Tt),t!==null?(e.stateNode=t,Ce=e,ie=null,n=!0):n=!1),n||Aa(e)),null;case 13:return mh(n,e,t);case 4:return $a(e,e.stateNode.containerInfo),a=e.pendingProps,n===null?e.child=mi(e,null,a,t):Ae(n,e,a,t),e.child;case 11:return lh(n,e,e.type,e.pendingProps,t);case 7:return a=e.pendingProps,Zi(n,e),Ae(n,e,a,t),e.child;case 8:return Ae(n,e,e.pendingProps.children,t),e.child;case 12:return Ae(n,e,e.pendingProps.children,t),e.child;case 10:return vh(n,e,t);case 9:return i=e.type._context,a=e.pendingProps.children,ui(e),i=ze(i),a=a(i),e.flags|=1,Ae(n,e,a,t),e.child;case 14:return rh(n,e,e.type,e.pendingProps,t);case 15:return sh(n,e,e.type,e.pendingProps,t);case 19:return Cu(n,e,t);case 31:return d1(n,e,t);case 22:return oh(n,e,t,e.pendingProps);case 24:return ui(e),a=ze(Se),n===null?(i=Zo(),i===null&&(i=te,l=Xo(),i.pooledCache=l,l.refCount++,l!==null&&(i.pooledCacheLanes|=t),i=l),e.memoizedState={parent:a,cache:i},Fo(e),ka(e,Se,i)):((n.lanes&t)!==0&&(Wo(n,e),Zl(e,null,null,t),Jl()),i=n.memoizedState,l=e.memoizedState,i.parent!==a?(i={parent:a,cache:a},e.memoizedState=i,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=i),ka(e,Se,a)):(a=l.cache,ka(e,Se,a),a!==i.cache&&Qo(e,[Se],t,!0))),Ae(n,e,e.pendingProps.children,t),e.child;case 30:return e.stateNode===null&&(e.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=e.pendingProps,a.name!=null&&a.name!=="auto"?e.flags|=n===null?18882560:18874368:An&&Fr(e),n!==null&&n.memoizedProps.name!==a.name?e.flags|=4194816:Zi(n,e),Ae(n,e,a.children,t),e.child;case 29:throw e.pendingProps}throw Error(c(156,e.tag))}function ha(n){n.flags|=4}function Ru(n,e,t,a,i){var l;if((l=(n.mode&32)!==0)&&(l=t===null?Xm(e,a):Xm(e,a)&&(a.src!==t.src||a.srcSet!==t.srcSet)),l){if(n.flags|=16777216,(i&335544128)===i)if(n.stateNode.complete)n.flags|=8192;else if($h())n.flags|=8192;else throw hi=is,Po}else n.flags&=-16777217}function yh(n,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)n.flags&=-16777217;else if(n.flags|=16777216,!Jm(e))if($h())n.flags|=8192;else throw hi=is,Po}function Ts(n,e){e!==null&&(n.flags|=4),n.flags&16384&&(e=n.tag!==22?Al():536870912,n.lanes|=e,nl|=e)}function er(n,e){if(!An)switch(n.tailMode){case"visible":break;case"collapsed":for(var t=n.tail,a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:a.sibling=null;break;default:for(e=n.tail,t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null}}function le(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,a=0;if(e)for(var i=n.child;i!==null;)t|=i.lanes|i.childLanes,a|=i.subtreeFlags&1206910976,a|=i.flags&1206910976,i.return=n,i=i.sibling;else for(i=n.child;i!==null;)t|=i.lanes|i.childLanes,a|=i.subtreeFlags,a|=i.flags,i.return=n,i=i.sibling;return n.subtreeFlags|=a,n.childLanes=t,e}function m1(n,e,t){var a=e.pendingProps;switch(Ko(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return le(e),null;case 1:return le(e),null;case 3:return t=e.stateNode,a=null,n!==null&&(a=n.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),ua(Se),Fe(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(n===null||n.child===null)&&(Ki(e)?ha(e):n===null||n.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,Vo())),le(e),null;case 26:var i=e.type,l=e.memoizedState;return n===null?(ha(e),l!==null?(le(e),yh(e,l)):(le(e),Ru(e,i,null,a,t))):l?l!==n.memoizedState?(ha(e),le(e),yh(e,l)):(le(e),e.flags&=-16777217):(n=n.memoizedProps,n!==a&&ha(e),le(e),Ru(e,i,n,a,t)),null;case 27:if(Nt(e),t=zt.current,i=e.type,n!==null&&e.stateNode!=null)n.memoizedProps!==a&&ha(e);else{if(!a){if(e.stateNode===null)throw Error(c(166));return le(e),e.subtreeFlags&=-33554433,null}n=gt.current,Ki(e)?Pd(e):(n=Um(i,a,t),e.stateNode=n,ha(e))}return le(e),e.subtreeFlags&=-33554433,null;case 5:if(Nt(e),i=e.type,n!==null&&e.stateNode!=null)n.memoizedProps!==a&&ha(e);else{if(!a){if(e.stateNode===null)throw Error(c(166));return le(e),e.subtreeFlags&=-33554433,null}if(l=gt.current,Ki(e))Pd(e);else{var r=fr(zt.current);switch(l){case 1:l=r.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:l=r.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":l=r.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":l=r.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":l=r.createElement("div"),l.innerHTML="<script><\/script>",l=l.removeChild(l.firstChild);break;case"select":l=typeof a.is=="string"?r.createElement("select",{is:a.is}):r.createElement("select"),a.multiple?l.multiple=!0:a.size&&(l.size=a.size);break;default:l=typeof a.is=="string"?r.createElement(i,{is:a.is}):r.createElement(i)}}l[Ne]=e,l[z]=a;n:for(r=e.child;r!==null;){if(r.tag===5||r.tag===6)l.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===e)break n;for(;r.sibling===null;){if(r.return===null||r.return===e)break n;r=r.return}r.sibling.return=r.return,r=r.sibling}e.stateNode=l;n:switch(He(l,i,a),i){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break n;case"img":a=!0;break n;default:a=!1}a&&ha(e)}}return le(e),e.subtreeFlags&=-33554433,Ru(e,e.type,n===null?null:n.memoizedProps,e.pendingProps,t),null;case 6:if(n&&e.stateNode!=null)n.memoizedProps!==a&&ha(e);else{if(typeof a!="string"&&e.stateNode===null)throw Error(c(166));if(n=zt.current,Ki(e)){if(n=e.stateNode,t=e.memoizedProps,a=null,i=Ce,i!==null)switch(i.tag){case 27:case 5:a=i.memoizedProps}n[Ne]=e,n=!!(n.nodeValue===t||a!==null&&a.suppressHydrationWarning===!0||bm(n.nodeValue,t)),n||Aa(e,!0)}else n=fr(n).createTextNode(a),n[Ne]=e,e.stateNode=n}return le(e),null;case 31:if(t=e.memoizedState,n===null||n.memoizedState!==null){if(a=Ki(e),t!==null){if(n===null){if(!a)throw Error(c(318));if(n=e.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(c(557));n[Ne]=e}else ri(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;le(e),n=!1}else t=Vo(),n!==null&&n.memoizedState!==null&&(n.memoizedState.hydrationErrors=t),n=!0;if(!n)return e.flags&256?(ut(e),e):(ut(e),null);if((e.flags&128)!==0)throw Error(c(558))}return le(e),null;case 13:if(a=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(i=Ki(e),a!==null&&a.dehydrated!==null){if(n===null){if(!i)throw Error(c(318));if(i=e.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(c(317));i[Ne]=e}else ri(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;le(e),i=!1}else i=Vo(),n!==null&&n.memoizedState!==null&&(n.memoizedState.hydrationErrors=i),i=!0;if(!i)return e.flags&256?(ut(e),e):(ut(e),null)}return ut(e),(e.flags&128)!==0?(e.lanes=t,e):(t=a!==null,n=n!==null&&n.memoizedState!==null,t&&(a=e.child,i=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(i=a.alternate.memoizedState.cachePool.pool),l=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(l=a.memoizedState.cachePool.pool),l!==i&&(a.flags|=2048)),t!==n&&t&&(e.child.flags|=8192),Ts(e,e.updateQueue),le(e),null);case 4:return Fe(),n===null&&mc(e.stateNode.containerInfo),e.flags|=67108864,le(e),null;case 10:return ua(e.type),le(e),null;case 19:if(iu(e),a=e.memoizedState,a===null)return le(e),null;if(i=(e.flags&128)!==0,l=a.rendering,l===null)if(i)er(a,!1);else{if(me!==0||n!==null&&(n.flags&128)!==0)for(n=e.child;n!==null;){if(l=os(n),l!==null){for(e.flags|=128,er(a,!1),n=l.updateQueue,e.updateQueue=n,Ts(e,n),e.subtreeFlags=0,n=t,t=e.child;t!==null;)Id(t,n),t=t.sibling;return Pl(e,qe.current&1|2),An&&sa(e,a.treeForkCount),e.child}n=n.sibling}a.tail!==null&&Ge()>js&&(e.flags|=128,i=!0,er(a,!1),e.lanes=4194304)}else{if(!i)if(n=os(l),n!==null){if(e.flags|=128,i=!0,n=n.updateQueue,e.updateQueue=n,Ts(e,n),er(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!l.alternate&&!An)return le(e),null}else 2*Ge()-a.renderingStartTime>js&&t!==536870912&&(e.flags|=128,i=!0,er(a,!1),e.lanes=4194304);a.isBackwards?(l.sibling=e.child,e.child=l):(n=a.last,n!==null?n.sibling=l:e.child=l,a.last=l)}if(a.tail!==null){n=a.tail;n:{for(t=n;t!==null;){if(t.alternate!==null){t=!1;break n}t=t.sibling}t=!0}return a.rendering=n,a.tail=n.sibling,a.renderingStartTime=Ge(),n.sibling=null,l=qe.current,l=i?l&1|2:l&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!t||An?Pl(e,l):(t=l,Wn(Be,e),Wn(qe,t),Ve===null&&(Ve=e)),An&&sa(e,a.treeForkCount),n}return le(e),null;case 22:case 23:return ut(e),tu(),a=e.memoizedState!==null,n!==null?n.memoizedState!==null!==a&&(e.flags|=8192):a&&(e.flags|=8192),a?(t&536870912)!==0&&(e.flags&128)===0&&(le(e),e.subtreeFlags&6&&(e.flags|=8192)):le(e),t=e.updateQueue,t!==null&&Ts(e,t.retryQueue),t=null,n!==null&&n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),a=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),a!==t&&(e.flags|=2048),n!==null&&xe(di),null;case 24:return t=null,n!==null&&(t=n.memoizedState.cache),e.memoizedState.cache!==t&&(e.flags|=2048),ua(Se),le(e),null;case 25:return null;case 30:return e.flags|=33554432,le(e),null}throw Error(c(156,e.tag))}function p1(n,e){switch(Ko(e),e.tag){case 1:return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return ua(Se),Fe(),n=e.flags,(n&65536)!==0&&(n&128)===0?(e.flags=n&-65537|128,e):null;case 26:case 27:case 5:return Nt(e),null;case 31:if(e.memoizedState!==null){if(ut(e),e.alternate===null)throw Error(c(340));ri()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 13:if(ut(e),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(c(340));ri()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return iu(e),n=e.flags,n&65536?(e.flags=n&-65537|128,n=e.memoizedState,n!==null&&(n.rendering=null,n.tail=null),e.flags|=4,e):null;case 4:return Fe(),null;case 10:return ua(e.type),null;case 22:case 23:return ut(e),tu(),n!==null&&xe(di),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 24:return ua(Se),null;case 25:return null;default:return null}}function _h(n,e){switch(Ko(e),e.tag){case 3:ua(Se),Fe();break;case 26:case 27:case 5:Nt(e);break;case 4:Fe();break;case 31:e.memoizedState!==null&&ut(e);break;case 13:ut(e);break;case 19:iu(e);break;case 10:ua(e.type);break;case 22:case 23:ut(e),tu(),n!==null&&xe(di);break;case 24:ua(Se)}}function tr(n,e){try{var t=e.updateQueue,a=t!==null?t.lastEffect:null;if(a!==null){var i=a.next;t=i;do{if((t.tag&n)===n){a=void 0;var l=t.create,r=t.inst;a=l(),r.destroy=a}t=t.next}while(t!==i)}}catch(o){Pn(e,e.return,o)}}function Ba(n,e,t){try{var a=e.updateQueue,i=a!==null?a.lastEffect:null;if(i!==null){var l=i.next;a=l;do{if((a.tag&n)===n){var r=a.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,i=e;var h=t,_=o;try{_()}catch(O){Pn(i,h,O)}}}a=a.next}while(a!==l)}}catch(O){Pn(e,e.return,O)}}function Sh(n){var e=n.updateQueue;if(e!==null){var t=n.stateNode;try{cf(e,t)}catch(a){Pn(n,n.return,a)}}}function wh(n,e,t){t.props=gi(n.type,n.memoizedProps),t.state=n.memoizedState;try{t.componentWillUnmount()}catch(a){Pn(n,e,a)}}function Kt(n,e){try{var t=n.ref;if(t!==null){switch(n.tag){case 26:case 27:case 5:var a=n.stateNode;break;case 30:var i=n.stateNode,l=ia(n.memoizedProps,i);(i.ref===null||i.ref.name!==l)&&(i.ref=km(l)),a=i.ref;break;case 7:if(n.stateNode===null){var r=new mt(n);v(n.child,!1,lv,r,void 0,void 0),n.stateNode=r}a=n.stateNode;break;default:a=n.stateNode}typeof t=="function"?n.refCleanup=t(a):t.current=a}}catch(o){Pn(n,e,o)}}function Ue(n,e){var t=n.ref,a=n.refCleanup;if(t!==null)if(typeof a=="function")try{a()}catch(i){Pn(n,e,i)}finally{n.refCleanup=null,n=n.alternate,n!=null&&(n.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(i){Pn(n,e,i)}else t.current=null}function Es(n,e){if((n.tag===5||n.tag===27||n.tag===6)&&n.alternate===null&&e!==null)for(var t=0;t<e.length;t++)jm(n.stateNode,e[t])}function Th(n){for(var e=n.return;e!==null&&(ju(e)&&jm(n.stateNode,e.stateNode),!Lu(e));)e=e.return}function ar(n){for(var e=n.return;e!==null&&(ju(e)&&rv(n.stateNode,e.stateNode),!Lu(e));)e=e.return}function Lu(n){return n.tag===5||n.tag===3||n.tag===27}function ju(n){return n&&n.tag===7&&n.stateNode!==null}function zu(n){var e=n.type,t=n.memoizedProps,a=n.stateNode;try{n:switch(e){case"button":case"input":case"select":case"textarea":t.autoFocus&&a.focus();break n;case"img":t.src?a.src=t.src:t.srcSet&&(a.srcset=t.srcSet)}}catch(i){Pn(n,n.return,i)}}function Bu(n,e,t){try{var a=n.stateNode;Y1(a,n.type,t,e),a[z]=e}catch(i){Pn(n,n.return,i)}}function Eh(n){return n.tag===5||n.tag===3||n.tag===26||n.tag===27&&Va(n.type)||n.tag===4}function qu(n){n:for(;;){for(;n.sibling===null;){if(n.return===null||Eh(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.tag===27&&Va(n.type)||n.flags&2||n.child===null||n.tag===4)continue n;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Uu(n,e,t,a){var i=n.tag;if(i===5||i===6)i=n.stateNode,e?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(i,e):(e=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,e.appendChild(i),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Ut)),Es(n,a),qn=!0;else if(i!==4&&(i===27&&(Es(n,a),a=null,Va(n.type)&&(t=n.stateNode,e=null)),n=n.child,n!==null))for(Uu(n,e,t,a),n=n.sibling;n!==null;)Uu(n,e,t,a),n=n.sibling}function Os(n,e,t,a){var i=n.tag;if(i===5||i===6)i=n.stateNode,e?t.insertBefore(i,e):t.appendChild(i),Es(n,a),qn=!0;else if(i!==4&&(i===27&&(Es(n,a),a=null,Va(n.type)&&(t=n.stateNode)),n=n.child,n!==null))for(Os(n,e,t,a),n=n.sibling;n!==null;)Os(n,e,t,a),n=n.sibling}function Oh(n){var e=n.stateNode,t=n.memoizedProps;try{for(var a=n.type,i=e.attributes;i.length;)e.removeAttributeNode(i[0]);He(e,a,t),e[Ne]=n,e[z]=t}catch(l){Pn(n,n.return,l)}}var xs=!1,ct=null;function xh(n){(n.tag===30||(n.subtreeFlags&33554432)!==0)&&(xs=!0)}var Gt=null;function Nh(){var n=Gt;return Gt=null,n}var tt=0;function Pi(n,e,t,a,i){return tt=0,Ah(n.child,e,t,a,i)}function Ah(n,e,t,a,i){for(var l=!1;n!==null;){if(n.tag===5){var r=n.stateNode;if(a!==null){var o=wc(r);a.push(o),o.view&&(l=!0)}else l||wc(r).view&&(l=!0);xs=!0,Nm(r,tt===0?e:e+"_"+tt,t),tt++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&i||Ah(n.child,e,t,a,i)&&(l=!0));n=n.sibling}return l}function Vt(n,e){for(;n!==null;)n.tag===5?Am(n.stateNode,n.memoizedProps):(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&e||Vt(n.child,e)),n=n.sibling}function Ns(n){if((n.subtreeFlags&18874368)!==0)for(n=n.child;n!==null;){if((n.tag!==22||n.memoizedState===null)&&(Ns(n),n.tag===30&&(n.flags&18874368)!==0&&n.stateNode.paired)){var e=n.memoizedProps;if(e.name==null||e.name==="auto")throw Error(c(544));var t=e.name;e=la(e.default,e.share),e!=="none"&&(Pi(n,t,e,null,!1)||Vt(n.child,!1))}n=n.sibling}}function Hu(n,e){if(n.tag===30){var t=n.stateNode,a=n.memoizedProps,i=ia(a,t),l=la(a.default,t.paired?a.share:a.enter);l!=="none"?Pi(n,i,l,null,!1)?(Ns(n),t.paired||e||il(n,a.onEnter)):Vt(n.child,!1):Ns(n)}else if((n.subtreeFlags&33554432)!==0)for(n=n.child;n!==null;)Hu(n,e),n=n.sibling;else Ns(n)}function Yu(n){if(ct!==null&&ct.size!==0){var e=ct;if((n.subtreeFlags&18874368)!==0)for(n=n.child;n!==null;){if(n.tag!==22||n.memoizedState===null){if(n.tag===30&&(n.flags&18874368)!==0){var t=n.memoizedProps,a=t.name;if(a!=null&&a!=="auto"){var i=e.get(a);if(i!==void 0){var l=la(t.default,t.share);if(l!=="none"&&(Pi(n,a,l,null,!1)?(l=n.stateNode,i.paired=l,l.paired=i,il(n,t.onShare)):Vt(n.child,!1)),e.delete(a),e.size===0)break}}}Yu(n)}n=n.sibling}}}function Ku(n){if(n.tag===30){var e=n.memoizedProps,t=ia(e,n.stateNode),a=ct!==null?ct.get(t):void 0,i=la(e.default,a!==void 0?e.share:e.exit);i!=="none"&&(Pi(n,t,i,null,!1)?a!==void 0?(i=n.stateNode,a.paired=i,i.paired=a,ct.delete(t),il(n,e.onShare)):il(n,e.onExit):Vt(n.child,!1)),ct!==null&&Yu(n)}else if((n.subtreeFlags&33554432)!==0)for(n=n.child;n!==null;)Ku(n),n=n.sibling;else ct!==null&&Yu(n)}function kh(n){for(n=n.child;n!==null;){if(n.tag===30){var e=n.memoizedProps,t=ia(e,n.stateNode);e=la(e.default,e.update),n.flags&=-5,e!=="none"&&Pi(n,t,e,n.memoizedState=[],!1)}else(n.subtreeFlags&33554432)!==0&&kh(n);n=n.sibling}}function Gu(n){if((n.subtreeFlags&18874368)!==0)for(n=n.child;n!==null;){if(n.tag!==22||n.memoizedState===null){if(n.tag===30&&(n.flags&18874368)!==0){var e=n.stateNode;e.paired!==null&&(e.paired=null,Vt(n.child,!1))}Gu(n)}n=n.sibling}}function As(n){if(n.tag===30)n.stateNode.paired=null,Vt(n.child,!1),Gu(n);else if((n.subtreeFlags&33554432)!==0)for(n=n.child;n!==null;)As(n),n=n.sibling;else Gu(n)}function Mh(n){for(n=n.child;n!==null;)n.tag===30?Vt(n.child,!1):(n.subtreeFlags&33554432)!==0&&Mh(n),n=n.sibling}function Vu(n,e,t,a,i,l,r){for(var o=!1;e!==null;){if(e.tag===5){var h=e.stateNode;if(l!==null&&tt<l.length){var _=l[tt],O=wc(h);(_.view||O.view)&&(o=!0);var M;if(M=(n.flags&4)===0)if(O.clip)M=!0;else{M=_.rect;var b=O.rect;M=M.y!==b.y||M.x!==b.x||M.height!==b.height||M.width!==b.width}M&&(n.flags|=4),O.abs?O=!_.abs:(_=_.rect,O=O.rect,O=_.height!==O.height||_.width!==O.width),O&&(n.flags|=32)}else n.flags|=32;(n.flags&4)!==0&&Nm(h,tt===0?t:t+"_"+tt,i),o&&(n.flags&4)!==0||(Gt===null&&(Gt=[]),Gt.push(h,tt===0?a:a+"_"+tt,e.memoizedProps)),tt++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&r?n.flags|=e.flags&32:Vu(n,e.child,t,a,i,l,r)&&(o=!0));e=e.sibling}return o}function Ch(n,e){for(n=n.child;n!==null;){if(n.tag===30){var t=n.memoizedProps,a=n.stateNode,i=ia(t,a),l=la(t.default,t.update),r;r=n.memoizedState,n.memoizedState=null,a=n;var o=n.child;tt=0,i=Vu(a,o,i,i,l,r,!1),(n.flags&4)!==0&&i&&il(n,t.onUpdate)}else(n.subtreeFlags&33554432)!==0&&Ch(n);n=n.sibling}}var De=!1,Qn=!1,It=!1,Iu=!1,Dh=typeof WeakSet=="function"?WeakSet:Set,Re=null,Qt=!1,ir=!1,ks=!1,Qu=!1;function g1(n,e,t){if(n=n.containerInfo,vc=ml,n=jd(n),Do(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else n:{a=(a=n.ownerDocument)&&a.defaultView||window;var i=a.getSelection&&a.getSelection();if(i&&i.rangeCount!==0){a=i.anchorNode;var l=i.anchorOffset,r=i.focusNode;i=i.focusOffset;try{a.nodeType,r.nodeType}catch{a=null;break n}var o=0,h=-1,_=-1,O=0,M=0,b=n,E=null;e:for(;;){for(var V;b!==a||l!==0&&b.nodeType!==3||(h=o+l),b!==r||i!==0&&b.nodeType!==3||(_=o+i),b.nodeType===3&&(o+=b.nodeValue.length),(V=b.firstChild)!==null;)E=b,b=V;for(;;){if(b===n)break e;if(E===a&&++O===l&&(h=o),E===r&&++M===i&&(_=o),(V=b.nextSibling)!==null)break;b=E,E=b.parentNode}b=V}a=h===-1||_===-1?null:{start:h,end:_}}else a=null}a=a||{start:0,end:0}}else a=null;for(bc={focusedElem:n,selectionRange:a},ml=!1,t=(t&335544064)===t,Re=e,e=t?9270:1024;Re!==null;){if(n=Re,t&&(a=n.deletions,a!==null))for(l=0;l<a.length;l++)t&&Ku(a[l]);if(n.alternate===null&&(n.flags&2)!==0)t&&xh(n),Ms(t);else{if(n.tag===22){if(a=n.alternate,n.memoizedState!==null){a!==null&&a.memoizedState===null&&t&&Ku(a),Ms(t);continue}else if(a!==null&&a.memoizedState!==null){t&&xh(n),Ms(t);continue}}a=n.child,(n.subtreeFlags&e)!==0&&a!==null?(a.return=n,Re=a):(t&&kh(n),Ms(t))}}ct=null}function Ms(n){for(;Re!==null;){var e=Re,t=n,a=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 15:break;case 1:if((i&1024)!==0&&a!==null){t=void 0,i=a.memoizedProps,a=a.memoizedState;var l=e.stateNode;try{var r=gi(e.type,i);t=l.getSnapshotBeforeUpdate(r,a),l.__reactInternalSnapshotBeforeUpdate=t}catch(o){Pn(e,e.return,o)}}break;case 3:if((i&1024)!==0){if(a=e.stateNode.containerInfo,t=a.nodeType,t===9)Oc(a);else if(t===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":Oc(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:t&&a!==null&&(t=ia(a.memoizedProps,a.stateNode),i=e.memoizedProps,i=la(i.default,i.update),i!=="none"&&Pi(a,t,i,a.memoizedState=[],!0));break;default:if((i&1024)!==0)throw Error(c(163))}if(a=e.sibling,a!==null){a.return=e.return,Re=a;break}Re=e.return}}function Rh(n,e,t){var a=t.flags;switch(t.tag){case 0:case 11:case 15:Xt(n,t),a&4&&tr(5,t);break;case 1:if(Xt(n,t),a&4)if(n=t.stateNode,e===null)try{n.componentDidMount()}catch(r){Pn(t,t.return,r)}else{var i=gi(t.type,e.memoizedProps);e=e.memoizedState;try{n.componentDidUpdate(i,e,n.__reactInternalSnapshotBeforeUpdate)}catch(r){Pn(t,t.return,r)}}a&64&&Sh(t),a&512&&Kt(t,t.return);break;case 3:if(Xt(n,t),a&64&&(n=t.updateQueue,n!==null)){if(e=null,t.child!==null)switch(t.child.tag){case 27:case 5:e=t.child.stateNode;break;case 1:e=t.child.stateNode}try{cf(n,e)}catch(r){Pn(t,t.return,r)}}break;case 27:e===null&&a&4&&Oh(t);case 26:case 5:Xt(n,t),e===null&&a&4&&zu(t),a&512&&Kt(t,t.return);break;case 12:Xt(n,t);break;case 31:Xt(n,t),a&4&&Bh(n,t);break;case 13:Xt(n,t),a&4&&qh(n,t),a&64&&(n=t.memoizedState,n!==null&&(n=n.dehydrated,n!==null&&(t=A1.bind(null,t),uv(n,t))));break;case 22:if(a=t.memoizedState!==null||De,!a){var l=e!==null&&e.memoizedState!==null||Qn;e=De,i=Qn,De=a,(Qn=l)&&!i?(a=2,(t.subtreeFlags&8772)!==0&&(a|=1),Rt(n,t,a)):Xt(n,t),De=e,Qn=i}break;case 30:Xt(n,t),a&512&&Kt(t,t.return);break;case 7:a&512&&Kt(t,t.return);default:Xt(n,t)}}function Xu(n,e){for(n=n.child;n!==null;)Lh(n,e),n=n.sibling}function Lh(n,e){switch(n.tag){case 5:case 26:try{var t=n.stateNode;if(e){var a=t.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var i=n.stateNode,l=n.memoizedProps.style,r=l!=null&&l.hasOwnProperty("display")?l.display:null;i.style.display=r==null||typeof r=="boolean"?"":(""+r).trim()}}catch(h){Pn(n,n.return,h)}Ju(n,e);break;case 6:try{n.stateNode.nodeValue=e?"":n.memoizedProps,qn=!0}catch(h){Pn(n,n.return,h)}break;case 18:try{var o=n.stateNode;e?xm(o,!0):xm(n.stateNode,!1)}catch(h){Pn(n,n.return,h)}break;case 22:case 23:n.memoizedState===null&&Xu(n,e);break;default:Xu(n,e)}}function Ju(n,e){if(n.subtreeFlags&67108864)for(n=n.child;n!==null;){n:{var t=n,a=e;switch(t.tag){case 4:Lh(t,a);break n;case 22:t.memoizedState===null&&Ju(t,a);break n;default:Ju(t,a)}}n=n.sibling}}function jh(n){var e=n.alternate;e!==null&&(n.alternate=null,jh(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&ke(e)),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}var ue=null,at=!1;function Ct(n,e,t){for(t=t.child;t!==null;)zh(n,e,t),t=t.sibling}function zh(n,e,t){if(Bn&&typeof Bn.onCommitFiberUnmount=="function")try{Bn.onCommitFiberUnmount(ee,t)}catch{}switch(t.tag){case 26:Qn||Ue(t,e),Ct(n,e,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&!Qn&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:Qn||Ue(t,e),ar(t);var a=ue,i=at;Va(t.type)&&(ue=t.stateNode,at=!1),Ct(n,e,t),Hm(t.stateNode,t.type,t.memoizedProps),ue=a,at=i;break;case 5:Qn||Ue(t,e),ar(t);case 6:if(t.tag===6&&ar(t),a=ue,i=at,ue=null,Ct(n,e,t),ue=a,at=i,ue!==null)if(at)try{(ue.nodeType===9?ue.body:ue.nodeName==="HTML"?ue.ownerDocument.body:ue).removeChild(t.stateNode),qn=!0}catch(l){Pn(t,e,l)}else try{ue.removeChild(t.stateNode),qn=!0}catch(l){Pn(t,e,l)}break;case 18:ue!==null&&(at?(n=ue,Om(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.stateNode),pl(n)):Om(ue,t.stateNode));break;case 4:a=ue,i=at,ue=t.stateNode.containerInfo,at=!0,Ct(n,e,t),ue=a,at=i;break;case 0:case 11:case 14:case 15:Ba(2,t,e),Qn||Ba(4,t,e),Ct(n,e,t);break;case 1:Qn||(Ue(t,e),a=t.stateNode,typeof a.componentWillUnmount=="function"&&wh(t,e,a)),Ct(n,e,t);break;case 21:Ct(n,e,t);break;case 22:Qn=(a=Qn)||t.memoizedState!==null,Ct(n,e,t),Qn=a;break;case 30:Ue(t,e),Ct(n,e,t);break;case 7:Qn||Ue(t,e),Ct(n,e,t);break;default:Ct(n,e,t)}}function Bh(n,e){if(e.memoizedState===null&&(n=e.alternate,n!==null&&(n=n.memoizedState,n!==null))){n=n.dehydrated;try{pl(n)}catch(t){Pn(e,e.return,t)}}}function qh(n,e){if(e.memoizedState===null&&(n=e.alternate,n!==null&&(n=n.memoizedState,n!==null&&(n=n.dehydrated,n!==null))))try{pl(n)}catch(t){Pn(e,e.return,t)}}function v1(n){switch(n.tag){case 31:case 13:case 19:var e=n.stateNode;return e===null&&(e=n.stateNode=new Dh),e;case 22:return n=n.stateNode,e=n._retryCache,e===null&&(e=n._retryCache=new Dh),e;default:throw Error(c(435,n.tag))}}function Cs(n,e){var t=v1(n);e.forEach(function(a){if(!t.has(a)){t.add(a);var i=k1.bind(null,n,a);a.then(i,i)}})}function Xe(n,e,t){var a=e.deletions;if(a!==null)for(var i=0;i<a.length;i++){var l=a[i],r=n,o=e,h=o;n:for(;h!==null;){switch(h.tag){case 27:if(Va(h.type)){ue=h.stateNode,at=!1;break n}break;case 5:ue=h.stateNode,at=!1;break n;case 3:case 4:ue=h.stateNode.containerInfo,at=!0;break n}h=h.return}if(ue===null)throw Error(c(160));zh(r,o,l),ue=null,at=!1,r=l.alternate,r!==null&&(r.return=null),l.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)Uh(e,n,t),e=e.sibling}var Dt=null;function Uh(n,e,t){var a=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(i&4&&(a=n.updateQueue,a=a!==null?a.events:null,a!==null))for(var l=0;l<a.length;l++){var r=a[l];r.ref.impl=r.nextImpl}Xe(e,n,t),Je(n),i&4&&(Ba(3,n,n.return),tr(3,n),Ba(5,n,n.return));break;case 1:Xe(e,n,t),Je(n),i&512&&(Qn||a===null||Ue(a,a.return)),i&64&&De&&(n=n.updateQueue,n!==null&&(e=n.callbacks,e!==null&&(t=n.shared.hiddenCallbacks,n.shared.hiddenCallbacks=t===null?e:t.concat(e))));break;case 26:if(l=Dt,Xe(e,n,t),Je(n),i&512&&(Qn||a===null||Ue(a,a.return)),i&4)if(i=a!==null?a.memoizedState:null,t=n.memoizedState,a===null)if(t===null)if(n.stateNode===null)if(De)n.stateNode=wm(n.type,n.memoizedProps,e.containerInfo,n);else{n:{e=n.type,t=n.memoizedProps,i=l.ownerDocument||l;e:switch(e){case"title":a=i.getElementsByTagName("title")[0],(!a||a[nt]||a[Ne]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=i.createElement(e),i.head.insertBefore(a,i.querySelector("head > title"))),He(a,e,t),a[Ne]=n,ye(a),e=a;break n;case"link":if(l=Qm("link","href",i).get(e+(t.href||""))){for(r=0;r<l.length;r++)if(a=l[r],a.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&a.getAttribute("rel")===(t.rel==null?null:t.rel)&&a.getAttribute("title")===(t.title==null?null:t.title)&&a.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){l.splice(r,1);break e}}a=i.createElement(e),He(a,e,t),i.head.appendChild(a);break;case"meta":if(l=Qm("meta","content",i).get(e+(t.content||""))){for(r=0;r<l.length;r++)if(a=l[r],a.getAttribute("content")===(t.content==null?null:""+t.content)&&a.getAttribute("name")===(t.name==null?null:t.name)&&a.getAttribute("property")===(t.property==null?null:t.property)&&a.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&a.getAttribute("charset")===(t.charSet==null?null:t.charSet)){l.splice(r,1);break e}}a=i.createElement(e),He(a,e,t),i.head.appendChild(a);break;default:throw Error(c(468,e))}a[Ne]=n,ye(a),e=a}n.stateNode=e}else De||Dc(l,n.type,n.stateNode);else n.stateNode=Im(l,t,n.memoizedProps);else i!==t?(i===null?(e=a.stateNode,e===null||Qn||e.parentNode.removeChild(e)):i.count--,t===null?De||Dc(l,n.type,n.stateNode):Im(l,t,n.memoizedProps)):t===null&&n.stateNode!==null&&Bu(n,n.memoizedProps,a.memoizedProps);break;case 27:Xe(e,n,t),Je(n),i&512&&(Qn||a===null||Ue(a,a.return)),a!==null&&i&4&&Bu(n,n.memoizedProps,a.memoizedProps);break;case 5:if(l=It,It=!1,Xe(e,n,t),It=l,Je(n),i&512&&(Qn||a===null||Ue(a,a.return)),n.flags&32){e=n.stateNode;try{Di(e,""),qn=!0}catch(O){Pn(n,n.return,O)}}i&4&&n.stateNode!=null&&(e=n.memoizedProps,Bu(n,e,a!==null?a.memoizedProps:e)),i&1024&&(Iu=!0);break;case 6:if(Xe(e,n,t),Je(n),i&4){if(n.stateNode===null)throw Error(c(162));e=n.memoizedProps,t=n.stateNode;try{t.nodeValue=e,qn=!0}catch(O){Pn(n,n.return,O)}}break;case 3:if(qn=!1,Qs=null,l=Dt,Dt=hr(e.containerInfo),Xe(e,n,t),Dt=l,Je(n),i&4&&a!==null&&a.memoizedState.isDehydrated)try{pl(e.containerInfo)}catch(O){Pn(n,n.return,O)}Iu&&(Iu=!1,Hh(n)),qn=!1;break;case 4:i=It,It=De,a=_e(),l=Dt,Dt=hr(n.stateNode.containerInfo),Xe(e,n,t),Je(n),Dt=l,qn&&ir&&(ks=!0),qn=a,It=i;break;case 12:Xe(e,n,t),Je(n);break;case 31:Xe(e,n,t),Je(n),i&4&&(e=n.updateQueue,e!==null&&(n.updateQueue=null,Cs(n,e)));break;case 13:Xe(e,n,t),Je(n),n.child.flags&8192&&n.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Ls=Ge()),i&4&&(e=n.updateQueue,e!==null&&(n.updateQueue=null,Cs(n,e)));break;case 22:l=n.memoizedState!==null,r=a!==null&&a.memoizedState!==null;var o=De,h=Qn,_=It;De=o||l,It=_||l,Qn=h||r,Xe(e,n,t),Qn=h,It=_,De=o,Je(n),i&8192&&(e=n.stateNode,e._visibility=l?e._visibility&-2:e._visibility|1,!l||a===null||r||De||Qn||(e=r||Qn,t=De,a=Qn,De=l||De,Qn=e,qa(n,2),De=t,Qn=a),!l&&It||Xu(n,l)),i&4&&(e=n.updateQueue,e!==null&&(t=e.retryQueue,t!==null&&(e.retryQueue=null,Cs(n,t))));break;case 19:Xe(e,n,t),Je(n),i&4&&(e=n.updateQueue,e!==null&&(n.updateQueue=null,Cs(n,e)));break;case 30:i&512&&(Qn||a===null||Ue(a,a.return)),i=_e(),l=ir,r=(t&335544064)===t,o=n.memoizedProps,ir=r&&la(o.default,o.update)!=="none",Xe(e,n,t),Je(n),r&&a!==null&&qn&&(n.flags|=4),ir=l,qn=i;break;case 21:break;case 7:i&512&&(Qn||a===null||Ue(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=n);default:Xe(e,n,t),Je(n)}}function Je(n){var e=n.flags;if(e&2){try{for(var t,a=n.return;a!==null;){if(Eh(a)){t=a;break}a=a.return}a=null;for(var i=n.return;i!==null;){if(ju(i)){var l=i.stateNode;a===null?a=[l]:a.push(l)}if(Lu(i))break;i=i.return}var r=a;if(t==null)throw Error(c(160));switch(t.tag){case 27:var o=t.stateNode,h=qu(n);Os(n,h,o,r);break;case 5:var _=t.stateNode;t.flags&32&&(Di(_,""),t.flags&=-33);var O=qu(n);Os(n,O,_,r);break;case 3:case 4:var M=t.stateNode.containerInfo,b=qu(n);Uu(n,b,M,r);break;default:throw Error(c(161))}}catch(E){Pn(n,n.return,E)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function Hh(n){if(n.subtreeFlags&1024)for(n=n.child;n!==null;){var e=n;Hh(e),e.tag===5&&e.flags&1024&&(e=e.stateNode,ml=!0,e.reset(),ml=!1),n=n.sibling}}function Fi(n,e){if(e.subtreeFlags&9270)for(e=e.child;e!==null;)Yh(e,n),e=e.sibling;else Ch(e)}function Yh(n,e){var t=n.alternate;if(t===null)Hu(n,!1);else switch(n.tag){case 3:if(Qu=Qt=!1,Nh(),Fi(e,n),!Qt&&!ks){if(n=Gt,n!==null)for(var a=0;a<n.length;a+=3){t=n[a];var i=n[a+1];Am(t,n[a+2]),t=t.ownerDocument.documentElement,t!==null&&t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+i+")"})}n=e.containerInfo,n=n.nodeType===9?n.documentElement:n.ownerDocument.documentElement,n!==null&&n.style.viewTransitionName===""&&(n.style.viewTransitionName="none",n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),n.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Qu=!0}Gt=null;break;case 5:Fi(e,n);break;case 4:a=Qt,Qt=!1,Fi(e,n),Qt&&(ks=!0),Qt=a;break;case 22:n.memoizedState===null&&(t.memoizedState!==null?Hu(n,!1):Fi(e,n));break;case 30:a=Qt,i=Nh(),Qt=!1,Fi(e,n),Qt&&(n.flags|=4);var l=n.memoizedProps,r=n.stateNode;e=ia(l,r),r=ia(t.memoizedProps,r);var o=la(l.default,l.update);o==="none"?e=!1:(l=t.memoizedState,t.memoizedState=null,t=n.child,tt=0,e=Vu(n,t,e,r,o,l,!0),tt!==(l===null?0:l.length)&&(n.flags|=32)),(n.flags&4)!==0&&e?(il(n,n.memoizedProps.onUpdate),Gt=i):i!==null&&(i.push.apply(i,Gt),Gt=i),Qt=(n.flags&32)!==0?!0:a;break;default:Fi(e,n)}}function Xt(n,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)Rh(n,e.alternate,e),e=e.sibling}function qa(n,e){for(n=n.child;n!==null;){var t=n,a=e;switch(t.tag){case 0:case 11:case 14:case 15:Ba(4,t,t.return),qa(t,a);break;case 1:Ue(t,t.return);var i=t.stateNode;typeof i.componentWillUnmount=="function"&&wh(t,t.return,i),qa(t,a);break;case 27:(a&2)!==0&&Hm(t.stateNode,t.type,t.memoizedProps);case 5:Ue(t,t.return),t.tag!==5&&t.tag!==27||ar(t),qa(t,a);break;case 6:ar(t);break;case 26:Ue(t,t.return),i=t.stateNode,t.memoizedState!==null||i===null||Qn||i.parentNode.removeChild(i),qa(t,a);break;case 22:t.memoizedState===null&&qa(t,a);break;case 30:Ue(t,t.return),qa(t,a);break;case 7:Ue(t,t.return);default:qa(t,a)}n=n.sibling}}function Rt(n,e,t){for(t=(e.subtreeFlags&8772)!==0?t:t&-2,e=e.child;e!==null;){var a=e.alternate,i=n,l=e,r=l.flags,o=(t&1)!==0;switch(l.tag){case 0:case 11:case 15:Rt(i,l,t),tr(4,l);break;case 1:if(Rt(i,l,t),a=l,i=a.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(O){Pn(a,a.return,O)}if(a=l,i=a.updateQueue,i!==null){var h=a.stateNode;try{var _=i.shared.hiddenCallbacks;if(_!==null)for(i.shared.hiddenCallbacks=null,i=0;i<_.length;i++)uf(_[i],h)}catch(O){Pn(a,a.return,O)}}o&&r&64&&Sh(l),Kt(l,l.return);break;case 27:(t&2)!==0&&Oh(l);case 5:l.tag!==5&&l.tag!==27||Th(l),Rt(i,l,t),o&&a===null&&r&4&&zu(l),Kt(l,l.return);break;case 6:Th(l);break;case 26:h=l.stateNode,l.memoizedState!==null||h===null||De||Dc(hr(h.ownerDocument),l.type,h),Rt(i,l,t),o&&a===null&&r&4&&zu(l),Kt(l,l.return);break;case 12:Rt(i,l,t);break;case 31:Rt(i,l,t),o&&r&4&&Bh(i,l);break;case 13:Rt(i,l,t),o&&r&4&&qh(i,l);break;case 22:l.memoizedState===null&&Rt(i,l,t),Kt(l,l.return);break;case 30:Rt(i,l,t),Kt(l,l.return);break;case 7:Kt(l,l.return);default:Rt(i,l,t)}e=e.sibling}}function Zu(n,e){var t=null;n!==null&&n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),n=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),n!==t&&(n!=null&&n.refCount++,t!=null&&Gl(t))}function Pu(n,e){n=null,e.alternate!==null&&(n=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==n&&(e.refCount++,n!=null&&Gl(n))}function Et(n,e,t,a){var i=(t&335544064)===t;if(e.subtreeFlags&(i?10262:10256))for(e=e.child;e!==null;)Kh(n,e,t,a),e=e.sibling;else i&&Mh(e)}function Kh(n,e,t,a){var i=(t&335544064)===t;i&&e.alternate===null&&e.return!==null&&e.return.alternate!==null&&As(e);var l=e.flags;switch(e.tag){case 0:case 11:case 15:Et(n,e,t,a),l&2048&&tr(9,e);break;case 1:Et(n,e,t,a);break;case 3:Et(n,e,t,a),i&&Qu&&(n=n.containerInfo,n=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,n.style.viewTransitionName==="root"&&(n.style.viewTransitionName=""),n=n.ownerDocument.documentElement,n!==null&&n.style.viewTransitionName==="none"&&(n.style.viewTransitionName="")),l&2048&&(l=null,e.alternate!==null&&(l=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==l&&(e.refCount++,l!=null&&Gl(l)));break;case 12:if(l&2048){Et(n,e,t,a),l=e.stateNode;try{var r=e.memoizedProps,o=r.id,h=r.onPostCommit;typeof h=="function"&&h(o,e.alternate===null?"mount":"update",l.passiveEffectDuration,-0)}catch(_){Pn(e,e.return,_)}}else Et(n,e,t,a);break;case 31:Et(n,e,t,a);break;case 13:Et(n,e,t,a);break;case 23:break;case 22:r=e.stateNode,o=e.alternate,e.memoizedState!==null?(i&&o!==null&&o.memoizedState===null&&As(o),r._visibility&2?Et(n,e,t,a):lr(n,e)):(i&&o!==null&&o.memoizedState!==null&&As(e),r._visibility&2?Et(n,e,t,a):(r._visibility|=2,Wi(n,e,t,a,(e.subtreeFlags&10256)!==0||!1))),l&2048&&Zu(o,e);break;case 24:Et(n,e,t,a),l&2048&&Pu(e.alternate,e);break;case 30:i&&(l=e.alternate,l!==null&&(Vt(l.child,!0),Vt(e.child,!0))),Et(n,e,t,a);break;default:Et(n,e,t,a)}}function Wi(n,e,t,a,i){for(i=i&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var l=n,r=e,o=t,h=a,_=r.flags;switch(r.tag){case 0:case 11:case 15:Wi(l,r,o,h,i),tr(8,r);break;case 23:break;case 22:var O=r.stateNode;r.memoizedState!==null?O._visibility&2?Wi(l,r,o,h,i):lr(l,r):(O._visibility|=2,Wi(l,r,o,h,i)),i&&_&2048&&Zu(r.alternate,r);break;case 24:Wi(l,r,o,h,i),i&&_&2048&&Pu(r.alternate,r);break;default:Wi(l,r,o,h,i)}e=e.sibling}}function lr(n,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var t=n,a=e,i=a.flags;switch(a.tag){case 22:lr(t,a),i&2048&&Zu(a.alternate,a);break;case 24:lr(t,a),i&2048&&Pu(a.alternate,a);break;default:lr(t,a)}e=e.sibling}}var vi=8192;function bi(n,e,t){if(n.subtreeFlags&vi)for(n=n.child;n!==null;)Gh(n,e,t),n=n.sibling}function Gh(n,e,t){switch(n.tag){case 26:bi(n,e,t),n.flags&vi&&(n.memoizedState!==null?Tv(t,Dt,n.memoizedState,n.memoizedProps):(n=n.stateNode,(e&335544128)===e&&Pm(t,n)));break;case 5:bi(n,e,t),n.flags&vi&&(n=n.stateNode,(e&335544128)===e&&Pm(t,n));break;case 3:case 4:var a=Dt;Dt=hr(n.stateNode.containerInfo),bi(n,e,t),Dt=a;break;case 22:n.memoizedState===null&&(a=n.alternate,a!==null&&a.memoizedState!==null?(a=vi,vi=16777216,bi(n,e,t),vi=a):bi(n,e,t));break;case 30:if((n.flags&vi)!==0&&(a=n.memoizedProps.name,a!=null&&a!=="auto")){var i=n.stateNode;i.paired=null,ct===null&&(ct=new Map),ct.set(a,i)}bi(n,e,t);break;default:bi(n,e,t)}}function Vh(n){var e=n.alternate;if(e!==null&&(n=e.child,n!==null)){e.child=null;do e=n.sibling,n.sibling=null,n=e;while(n!==null)}}function rr(n){var e=n.deletions;if((n.flags&16)!==0){if(e!==null)for(var t=0;t<e.length;t++){var a=e[t];Re=a,Qh(a,n)}Vh(n)}if(n.subtreeFlags&10256)for(n=n.child;n!==null;)Ih(n),n=n.sibling}function Ih(n){switch(n.tag){case 0:case 11:case 15:rr(n),n.flags&2048&&Ba(9,n,n.return);break;case 3:rr(n);break;case 12:rr(n);break;case 22:var e=n.stateNode;n.memoizedState!==null&&e._visibility&2&&(n.return===null||n.return.tag!==13)?(e._visibility&=-3,Ds(n)):rr(n);break;default:rr(n)}}function Ds(n){var e=n.deletions;if((n.flags&16)!==0){if(e!==null)for(var t=0;t<e.length;t++){var a=e[t];Re=a,Qh(a,n)}Vh(n)}for(n=n.child;n!==null;){switch(e=n,e.tag){case 0:case 11:case 15:Ba(8,e,e.return),Ds(e);break;case 22:t=e.stateNode,t._visibility&2&&(t._visibility&=-3,Ds(e));break;default:Ds(e)}n=n.sibling}}function Qh(n,e){for(;Re!==null;){var t=Re;switch(t.tag){case 0:case 11:case 15:Ba(8,t,e);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var a=t.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Gl(t.memoizedState.cache)}if(a=t.child,a!==null)a.return=t,Re=a;else n:for(t=n;Re!==null;){a=Re;var i=a.sibling,l=a.return;if(jh(a),a===t){Re=null;break n}if(i!==null){i.return=l,Re=i;break n}Re=l}}}var b1={getCacheForType:function(n){var e=ze(Se),t=e.data.get(n);return t===void 0&&(t=n(),e.data.set(n,t)),t},cacheSignal:function(){return ze(Se).controller.signal}},y1=typeof WeakMap=="function"?WeakMap:Map,Vn=0,te=null,Dn=null,Ln=0,Zn=0,dt=null,Ua=!1,$i=!1,Fu=!1,ma=0,me=0,Ha=0,yi=0,Rs=0,ft=0,nl=0,sr=null,it=null,Wu=!1,Ls=0,Xh=0,js=1/0,zs=null,Ya=null,ce=0,Lt=null,_i=null,Jt=0,$u=0,nc=null,Jh=null,el=null,tl=null,al=null,or=0,Bs=null;function ht(){return(Vn&2)!==0&&Ln!==0?Ln&-Ln:nn.T!==null?cc():Cr()}function Zh(){if(ft===0)if((Ln&536870912)===0||An){var n=ya;ya<<=1,(ya&3932160)===0&&(ya=262144),ft=n}else ft=536870912;return n=Be.current,n!==null&&(n.flags|=32),ft}function il(n,e){if(e!=null){var t=n.stateNode,a=t.ref;a===null&&(a=t.ref=km(ia(n.memoizedProps,t))),tl===null&&(tl=[]),tl.push(e.bind(null,a))}}function lt(n,e,t){(n===te&&(Zn===2||Zn===9)||n.cancelPendingCommit!==null)&&(ll(n,0),Ka(n,Ln,ft,!1)),ei(n,t),((Vn&2)===0||n!==te)&&(n===te&&((Vn&2)===0&&(yi|=t),me===4&&Ka(n,Ln,ft,!1)),Zt(n))}function Ph(n,e,t){if((Vn&6)!==0)throw Error(c(327));var a=!t&&(e&127)===0&&(e&n.expiredLanes)===0||ni(n,e),i=a?w1(n,e):tc(n,e,!0),l=a;do{if(i===0){$i&&!a&&Ka(n,e,0,!1);break}else{if(t=n.current.alternate,l&&!_1(t)){i=tc(n,e,!1),l=!1;continue}if(i===2){if(l=e,n.errorRecoveryDisabledLanes&l)var r=0;else r=n.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){e=r;n:{var o=n;i=sr;var h=o.current.memoizedState.isDehydrated;if(h&&(ll(o,r).flags|=256),r=tc(o,r,!1),r!==2&&r!==6){if(Fu&&!h){o.errorRecoveryDisabledLanes|=l,yi|=l,i=4;break n}l=it,it=i,l!==null&&(it===null?it=l:it.push.apply(it,l))}i=r}if(l=!1,i!==2)continue}}if(i===1){ll(n,0),Ka(n,e,0,!0);break}n:{switch(a=n,l=i,l){case 0:case 1:throw Error(c(345));case 4:if((e&4194048)!==e&&(e&62914560)!==e)break;case 6:Ka(a,e,ft,!Ua);break n;case 2:it=null;break;case 3:case 5:break;default:throw Error(c(329))}if((e&62914560)===e&&(i=Ls+300-Ge(),10<i)){if(Ka(a,e,ft,!Ua),Sa(a,0,!0)!==0)break n;Jt=e,a.timeoutHandle=Sc(Fh.bind(null,a,t,it,zs,Wu,e,ft,yi,nl,Ua,l,"Throttled",-0,0),i);break n}Fh(a,t,it,zs,Wu,e,ft,yi,nl,Ua,l,null,-0,0)}}break}while(!0);Zt(n)}function Fh(n,e,t,a,i,l,r,o,h,_,O,M,b,E){n.timeoutHandle=-1;var V=e.subtreeFlags,en=(l&335544064)===l;if(M=null,(en||V&8192||(V&16785408)===16785408)&&(M={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ut},ct=null,Gh(e,l,M),en&&(V=M,en=n.containerInfo,en=(en.nodeType===9?en:en.ownerDocument).__reactViewTransition,en!=null&&(V.count++,V.waitingForViewTransition=!0,V=gr.bind(V),en.finished.then(V,V))),V=(l&62914560)===l?Ls-Ge():(l&4194048)===l?Xh-Ge():0,V=Ev(M,V),V!==null)){Jt=l,n.cancelPendingCommit=V(lm.bind(null,n,e,l,t,a,i,r,o,h,_,O,M,null,b,E)),Ka(n,l,r,!_);return}lm(n,e,l,t,a,i,r,o,h,_,O,M)}function _1(n){for(var e=n;;){var t=e.tag;if((t===0||t===11||t===15)&&e.flags&16384&&(t=e.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var a=0;a<t.length;a++){var i=t[a],l=i.getSnapshot;i=i.value;try{if(!ot(l(),i))return!1}catch{return!1}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Ka(n,e,t,a){e=kr(n,e),e&=~Rs,e&=~yi,n.suspendedLanes|=e,n.pingedLanes&=~e,a&&(n.warmLanes|=e),a=n.expirationTimes;for(var i=e;0<i;){var l=31-G(i),r=1<<l;a[l]=-1,i&=~r}t!==0&&Mr(n,t,e)}function qs(){return(Vn&6)===0?(ur(0),!1):!0}function ec(){if(Dn!==null){if(Zn===0)var n=Dn.return;else n=Dn,oa=si=null,uu(n),Ii=null,Ql=0,n=Dn;for(;n!==null;)_h(n.alternate,n),n=n.return;Dn=null}}function ll(n,e){var t=n.timeoutHandle;return t!==-1&&(n.timeoutHandle=-1,V1(t)),t=n.cancelPendingCommit,t!==null&&(n.cancelPendingCommit=null,t()),Jt=0,ec(),te=n,Dn=t=ra(n.current,null),Ln=e,Zn=0,dt=null,Ua=!1,$i=ni(n,e),Fu=!1,nl=ft=Rs=yi=Ha=me=0,it=sr=null,Wu=!1,ma=kr(n,e),Qr(),t}function Wh(n,e){Tn=null,nn.H=vs,e===Vi||e===as?(e=lf(),Zn=3):e===Po?(e=lf(),Zn=4):Zn=e===Eu?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,dt=e,Dn===null&&(me=1,bs(n,_t(e,n.current)))}function $h(){var n=Be.current;return n===null?!0:(Ln&4194048)===Ln?Ve===null:(Ln&62914560)===Ln||(Ln&536870912)!==0?n===Ve:!1}function nm(){var n=nn.H;return nn.H=vs,n===null?vs:n}function em(){var n=nn.A;return nn.A=b1,n}function Us(){me=4,Ua||(Ln&4194048)!==Ln&&Be.current!==null||($i=!0),(Ha&134217727)===0&&(yi&134217727)===0||te===null||Ka(te,Ln,ft,!1)}function tc(n,e,t){var a=Vn;Vn|=2;var i=nm(),l=em();(te!==n||Ln!==e)&&(zs=null,ll(n,e)),e=!1;var r=me;n:do try{if(Zn!==0&&Dn!==null){var o=Dn,h=dt;switch(Zn){case 8:ec(),r=6;break n;case 3:case 2:case 9:case 6:Be.current===null&&(e=!0);var _=Zn;if(Zn=0,dt=null,rl(n,o,h,_),t&&$i){r=0;break n}break;default:_=Zn,Zn=0,dt=null,rl(n,o,h,_)}}S1(),r=me;break}catch(O){Wh(n,O)}while(!0);return e&&n.shellSuspendCounter++,oa=si=null,Vn=a,nn.H=i,nn.A=l,Dn===null&&(te=null,Ln=0,Qr()),r}function S1(){for(;Dn!==null;)tm(Dn)}function w1(n,e){var t=Vn;Vn|=2;var a=nm(),i=em();te!==n||Ln!==e?(zs=null,js=Ge()+500,ll(n,e)):$i=ni(n,e);n:do try{if(Zn!==0&&Dn!==null){e=Dn;var l=dt;e:switch(Zn){case 1:Zn=0,dt=null,rl(n,e,l,1);break;case 2:case 9:if(tf(l)){Zn=0,dt=null,am(e);break}e=function(){Zn!==2&&Zn!==9||te!==n||(Zn=7),Zt(n)},l.then(e,e);break n;case 3:Zn=7;break n;case 4:Zn=5;break n;case 7:tf(l)?(Zn=0,dt=null,am(e)):(Zn=0,dt=null,rl(n,e,l,7));break;case 5:var r=null;switch(Dn.tag){case 26:r=Dn.memoizedState;case 5:case 27:var o=Dn;if(r?Jm(r):o.stateNode.complete){Zn=0,dt=null;var h=o.sibling;if(h!==null)Dn=h;else{var _=o.return;_!==null?(Dn=_,Hs(_)):Dn=null}break e}}Zn=0,dt=null,rl(n,e,l,5);break;case 6:Zn=0,dt=null,rl(n,e,l,6);break;case 8:ec(),me=6;break n;default:throw Error(c(462))}}T1();break}catch(O){Wh(n,O)}while(!0);return oa=si=null,nn.H=a,nn.A=i,Vn=t,Dn!==null?0:(te=null,Ln=0,Qr(),me)}function T1(){for(;Dn!==null&&!po();)tm(Dn)}function tm(n){var e=bh(n.alternate,n,ma);n.memoizedProps=n.pendingProps,e===null?Hs(n):Dn=e}function am(n){var e=n,t=e.alternate;switch(e.tag){case 15:case 0:e=dh(t,e,e.pendingProps,e.type,void 0,Ln);break;case 11:e=dh(t,e,e.pendingProps,e.type.render,e.ref,Ln);break;case 5:uu(e);var a=e;a===Ce&&(An?(Wr(a),a.tag===5&&a.stateNode!=null&&(ie=a.stateNode)):(Wr(a),An=!0));default:_h(t,e),e=Dn=Id(e,ma),e=bh(t,e,ma)}n.memoizedProps=n.pendingProps,e===null?Hs(n):Dn=e}function rl(n,e,t,a){oa=si=null,uu(e),Ii=null,Ql=0;var i=e.return;try{if(c1(n,i,e,t,Ln)){me=1,bs(n,_t(t,n.current)),Dn=null;return}}catch(l){if(i!==null)throw Dn=i,l;me=1,bs(n,_t(t,n.current)),Dn=null;return}e.flags&32768?(An||a===1?n=!0:$i||(Ln&536870912)!==0?n=!1:(Ua=n=!0,(a===2||a===9||a===3||a===6)&&(a=Be.current,a!==null&&a.tag===13&&(a.flags|=16384))),im(e,n)):Hs(e)}function Hs(n){var e=n;do{if((e.flags&32768)!==0){im(e,Ua);return}n=e.return;var t=m1(e.alternate,e,ma);if(t!==null){Dn=t;return}if(e=e.sibling,e!==null){Dn=e;return}Dn=e=n}while(e!==null);me===0&&(me=5)}function im(n,e){do{var t=p1(n.alternate,n);if(t!==null){t.flags&=32767,Dn=t;return}if(t=n.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!e&&(n=n.sibling,n!==null)){Dn=n;return}Dn=n=t}while(n!==null);me=6,Dn=null}function lm(n,e,t,a,i,l,r,o,h,_,O,M){n.cancelPendingCommit=null;do Ys();while(ce!==0);if((Vn&6)!==0)throw Error(c(327));if(e!==null){if(e===n.current)throw Error(c(177));n===te&&(Dn=te=null,Ln=0),_i=e,Lt=n,Jt=t,nc=i,Jh=a,E1(n,e,t,r,o,h,M)}}function E1(n,e,t,a,i,l,r){var o=e.lanes|e.childLanes;if($u=o,o|=Bo,vo(n,t,o,a,i,l),tl=null,(t&335544064)===t?(al=Wg(n),a=10262):(al=null,a=10256),(e.subtreeFlags&a)!==0||(e.flags&a)!==0?(n.callbackNode=null,n.callbackPriority=0,M1(At,function(){return rc(),null})):(n.callbackNode=null,n.callbackPriority=0),xs=!1,a=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||a){a=nn.T,nn.T=null,i=cn.p,cn.p=2,l=Vn,Vn|=4;try{g1(n,e,t)}finally{Vn=l,cn.p=i,nn.T=a}}ce=1,xs?el=P1(r,n.containerInfo,al,ac,ic,x1,lc,rc,O1):(ac(),ic(),lc())}function O1(n){if(ce!==0){var e=Lt.onRecoverableError;e(n,{componentStack:null})}}function x1(){ce===3&&(ce=0,Yh(_i,Lt),ce=4)}function ac(){if(ce===1){ce=0;var n=Lt,e=_i,t=Jt,a=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||a){a=nn.T,nn.T=null;var i=cn.p;cn.p=2;var l=Vn;Vn|=4;try{ir=ks=!1,Uh(e,n,t),t=bc;var r=jd(n.containerInfo),o=t.focusedElem,h=t.selectionRange;if(r!==o&&o&&o.ownerDocument&&Ld(o.ownerDocument.documentElement,o)){if(h!==null&&Do(o)){var _=h.start,O=h.end;if(O===void 0&&(O=_),"selectionStart"in o)o.selectionStart=_,o.selectionEnd=Math.min(O,o.value.length);else{var M=o.ownerDocument||document,b=M&&M.defaultView||window;if(b.getSelection){var E=b.getSelection(),V=o.textContent.length,en=Math.min(h.start,V),En=h.end===void 0?en:Math.min(h.end,V);!E.extend&&en>En&&(r=En,En=en,en=r);var y=Rd(o,en),p=Rd(o,En);if(y&&p&&(E.rangeCount!==1||E.anchorNode!==y.node||E.anchorOffset!==y.offset||E.focusNode!==p.node||E.focusOffset!==p.offset)){var w=M.createRange();w.setStart(y.node,y.offset),E.removeAllRanges(),en>En?(E.addRange(w),E.extend(p.node,p.offset)):(w.setEnd(p.node,p.offset),E.addRange(w))}}}}for(M=[],E=o;E=E.parentNode;)E.nodeType===1&&M.push({element:E,left:E.scrollLeft,top:E.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<M.length;o++){var k=M[o];k.element.scrollLeft=k.left,k.element.scrollTop=k.top}}ml=!!vc,bc=vc=null}finally{Vn=l,cn.p=i,nn.T=a}}n.current=e,ce=2}}function ic(){if(ce===2){ce=0;var n=Lt,e=_i,t=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||t){t=nn.T,nn.T=null;var a=cn.p;cn.p=2;var i=Vn;Vn|=4;try{Rh(n,e.alternate,e)}finally{Vn=i,cn.p=a,nn.T=t}}ce=3}}function lc(){if(ce===4||ce===3){ce=0;var n=el;el=null,xl();var e=Lt,t=_i,a=Jt,i=Jh,l=(a&335544064)===a?10262:10256;if((t.subtreeFlags&l)!==0||(t.flags&l)!==0?ce=5:(ce=0,_i=Lt=null,rm(e,e.pendingLanes)),l=e.pendingLanes,l===0&&(Ya=null),Ml(a),t=t.stateNode,Bn&&typeof Bn.onCommitFiberRoot=="function")try{Bn.onCommitFiberRoot(ee,t,void 0,(t.current.flags&128)===128)}catch{}if(i!==null){t=nn.T,l=cn.p,cn.p=2,nn.T=null;try{for(var r=e.onRecoverableError,o=0;o<i.length;o++){var h=i[o];r(h.value,{componentStack:h.stack})}}finally{nn.T=t,cn.p=l}}if(i=tl,r=al,al=null,i!==null&&(tl=null,r===null&&(r=[]),n!==null))for(h=0;h<i.length;h++)t=(0,i[h])(r),t!==void 0&&n.finished.finally(t);(Jt&3)!==0&&Ys(),Zt(e),l=e.pendingLanes,(a&261930)!==0&&(l&42)!==0?e===Bs?or++:(or=0,Bs=e):(or=0,Bs=null),ur(0)}}function rm(n,e){(n.pooledCacheLanes&=e)===0&&(e=n.pooledCache,e!=null&&(n.pooledCache=null,Gl(e)))}function Ys(){return el!==null&&(el.skipTransition(),el=null),ac(),ic(),lc(),rc()}function rc(){if(ce!==5)return!1;var n=Lt,e=$u;$u=0;var t=Ml(Jt),a=nn.T,i=cn.p;try{cn.p=32>t?32:t,nn.T=null,t=nc,nc=null;var l=Lt,r=Jt;if(ce=0,_i=Lt=null,Jt=0,(Vn&6)!==0)throw Error(c(331));var o=Vn;if(Vn|=4,Ih(l.current),Kh(l,l.current,r,t),Vn=o,ur(0,!1),Bn&&typeof Bn.onPostCommitFiberRoot=="function")try{Bn.onPostCommitFiberRoot(ee,l)}catch{}return!0}finally{cn.p=i,nn.T=a,rm(n,e)}}function sm(n,e,t){e=_t(t,e),e=Tu(n.stateNode,e,2),n=Ra(n,e,2),n!==null&&(ei(n,2),Zt(n))}function Pn(n,e,t){if(n.tag===3)sm(n,n,t);else for(;e!==null;){if(e.tag===3){sm(e,n,t);break}else if(e.tag===1){var a=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(Ya===null||!Ya.has(a))){n=_t(t,n),t=ah(2),a=Ra(e,t,2),a!==null&&(ih(t,a,e,n),ei(a,2),Zt(a));break}}e=e.return}}function sc(n,e,t){var a=n.pingCache;if(a===null){a=n.pingCache=new y1;var i=new Set;a.set(e,i)}else i=a.get(e),i===void 0&&(i=new Set,a.set(e,i));i.has(t)||(Fu=!0,i.add(t),n=N1.bind(null,n,e,t),e.then(n,n))}function N1(n,e,t){var a=n.pingCache;a!==null&&a.delete(e),n.pingedLanes|=n.suspendedLanes&t,n.warmLanes&=~t,te===n&&(Ln&t)===t&&((me===4||me===3&&(Ln&62914560)===Ln&&300>Ge()-Ls)&&(Vn&2)===0?ll(n,0):Rs|=t,nl===Ln&&(nl=0)),Zt(n)}function om(n,e){e===0&&(e=Al()),n=ii(n,e),n!==null&&(ei(n,e),Zt(n))}function A1(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),om(n,t)}function k1(n,e){var t=0;switch(n.tag){case 31:case 13:var a=n.stateNode,i=n.memoizedState;i!==null&&(t=i.retryLane);break;case 19:a=n.stateNode;break;case 22:a=n.stateNode._retryCache;break;default:throw Error(c(314))}a!==null&&a.delete(e),om(n,t)}function M1(n,e){return El(n,e)}var sl=null,ol=null,oc=!1,Ks=!1,uc=!1,Ga=0;function Zt(n){n!==ol&&n.next===null&&(ol===null?sl=ol=n:ol=ol.next=n),Ks=!0,oc||(oc=!0,D1())}function ur(n,e){if(!uc&&Ks){uc=!0;do for(var t=!1,a=sl;a!==null;){if(n!==0){var i=a.pendingLanes;if(i===0)var l=0;else{var r=a.suspendedLanes,o=a.pingedLanes;l=(1<<31-G(42|n)+1)-1,l&=i&~(r&~o),l=l&201326741?l&201326741|1:l?l|2:0}l!==0&&(t=!0,fm(a,l))}else l=Ln,l=Sa(a,a===te?l:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(l&3)===0||ni(a,l)||(t=!0,fm(a,l));a=a.next}while(t);uc=!1}}function C1(){um()}function um(){Ks=oc=!1;var n=0;Ga!==0&&G1()&&(n=Ga);for(var e=Ge(),t=null,a=sl;a!==null;){var i=a.next,l=cm(a,e);l===0?(a.next=null,t===null?sl=i:t.next=i,i===null&&(ol=t)):(t=a,(n!==0||(l&3)!==0)&&(Ks=!0)),a=i}ce!==0&&ce!==5||ur(n),Ga!==0&&(Ga=0)}function cm(n,e){for(var t=n.suspendedLanes,a=n.pingedLanes,i=n.expirationTimes,l=n.pendingLanes&-62914561;0<l;){var r=31-G(l),o=1<<r,h=i[r];h===-1?((o&t)===0||(o&a)!==0)&&(i[r]=go(o,e)):h<=e&&(n.expiredLanes|=o),l&=~o}if(e=te,t=Ln,t=Sa(n,n===e?t:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),a=n.callbackNode,t===0||n===e&&(Zn===2||Zn===9)||n.cancelPendingCommit!==null)return a!==null&&a!==null&&Ol(a),n.callbackNode=null,n.callbackPriority=0;if((t&3)===0||ni(n,t)){if(e=t&-t,e===n.callbackPriority)return e;switch(a!==null&&Ol(a),Ml(t)){case 2:case 8:t=Nl;break;case 32:t=At;break;case 268435456:t=C;break;default:t=At}return a=dm.bind(null,n),t=El(t,a),n.callbackPriority=e,n.callbackNode=t,e}return a!==null&&a!==null&&Ol(a),n.callbackPriority=2,n.callbackNode=null,2}function dm(n,e){if(ce!==0&&ce!==5)return n.callbackNode=null,n.callbackPriority=0,null;var t=n.callbackNode;if(Ys()&&n.callbackNode!==t)return null;var a=Ln;return a=Sa(n,n===te?a:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),a===0?null:(Ph(n,a,e),cm(n,Ge()),n.callbackNode!=null&&n.callbackNode===t?dm.bind(null,n):null)}function fm(n,e){if(Ys())return null;Ph(n,e,!0)}function D1(){I1(function(){(Vn&6)!==0?El(Ar,C1):um()})}function cc(){if(Ga===0){var n=ci;n===0&&(n=qt,qt<<=1,(qt&261888)===0&&(qt=256)),Ga=n}return Ga}function hm(n){return n==null||typeof n=="symbol"||typeof n=="boolean"?null:typeof n=="function"?n:qr(n)}function R1(n,e,t,a,i){if(e==="submit"&&t&&t.stateNode===i){var l=hm((i[z]||null).action),r=a.submitter;r&&(e=(e=r[z]||null)?hm(e.formAction):r.getAttribute("formAction"),e!==null&&(l=e,r=null));var o=new Kr("action","action",null,a,i);n.push({event:o,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(Ga!==0){var h=new FormData(i,r);bu(t,{pending:!0,data:h,method:i.method,action:l},null,h)}}else typeof l=="function"&&(o.preventDefault(),h=new FormData(i,r),bu(t,{pending:!0,data:h,method:i.method,action:l},l,h))},currentTarget:i}]})}}for(var dc=0;dc<zo.length;dc++){var fc=zo[dc],L1=fc.toLowerCase(),j1=fc[0].toUpperCase()+fc.slice(1);Mt(L1,"on"+j1)}Mt(qd,"onAnimationEnd"),Mt(Ud,"onAnimationIteration"),Mt(Hd,"onAnimationStart"),Mt("dblclick","onDoubleClick"),Mt("focusin","onFocus"),Mt("focusout","onBlur"),Mt(Vg,"onTransitionRun"),Mt(Ig,"onTransitionStart"),Mt(Qg,"onTransitionCancel"),Mt(Yd,"onTransitionEnd"),ea("onMouseEnter",["mouseout","mouseover"]),ea("onMouseLeave",["mouseout","mouseover"]),ea("onPointerEnter",["pointerout","pointerover"]),ea("onPointerLeave",["pointerout","pointerover"]),vt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),vt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),vt("onBeforeInput",["compositionend","keypress","textInput","paste"]),vt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),vt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),vt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var cr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),z1=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(cr));function mm(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var a=n[t],i=a.event;a=a.listeners;n:{var l=void 0;if(e)for(var r=a.length-1;0<=r;r--){var o=a[r],h=o.instance,_=o.currentTarget;if(o=o.listener,h!==l&&i.isPropagationStopped())break n;l=o,i.currentTarget=_;try{l(i)}catch(O){Ir(O)}i.currentTarget=null,l=h}else for(r=0;r<a.length;r++){if(o=a[r],h=o.instance,_=o.currentTarget,o=o.listener,h!==l&&i.isPropagationStopped())break n;l=o,i.currentTarget=_;try{l(i)}catch(O){Ir(O)}i.currentTarget=null,l=h}}}}function Rn(n,e){var t=e[Mn];t===void 0&&(t=e[Mn]=new Set);var a=n+"__bubble";t.has(a)||(pm(e,n,2,!1),t.add(a))}function hc(n,e,t){var a=0;e&&(a|=4),pm(t,n,a,e)}var Gs="_reactListening"+Math.random().toString(36).slice(2);function mc(n){if(!n[Gs]){n[Gs]=!0,Lr.forEach(function(t){t!=="selectionchange"&&(z1.has(t)||hc(t,!1,n),hc(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Gs]||(e[Gs]=!0,hc("selectionchange",!1,e))}}function pm(n,e,t,a){switch(ip(e)){case 2:var i=Av;break;case 8:i=kv;break;default:i=Lc}t=i.bind(null,e,t,n),i=void 0,!wo||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(i=!0),a?i!==void 0?n.addEventListener(e,t,{capture:!0,passive:i}):n.addEventListener(e,t,!0):i!==void 0?n.addEventListener(e,t,{passive:i}):n.addEventListener(e,t,!1)}function pc(n,e,t,a,i){var l=a;if((e&1)===0&&(e&2)===0&&a!==null)n:for(;;){if(a===null)return;var r=a.tag;if(r===3||r===4){var o=a.stateNode.containerInfo;if(o===i)break;if(r===4)for(r=a.return;r!==null;){var h=r.tag;if((h===3||h===4)&&r.stateNode.containerInfo===i)return;r=r.return}for(;o!==null;){if(r=Me(o),r===null)return;if(h=r.tag,h===5||h===6||h===26||h===27){a=l=r;continue n}o=o.parentNode}}a=a.return}md(function(){var _=l,O=_o(t),M=[];n:{var b=Kd.get(n);if(b!==void 0){var E=Kr,V=n;switch(n){case"keypress":if(Hr(t)===0)break n;case"keydown":case"keyup":E=_g;break;case"focusin":V="focus",E=xo;break;case"focusout":V="blur",E=xo;break;case"beforeblur":case"afterblur":E=xo;break;case"click":if(t.button===2)break n;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":E=vd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":E=og;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":E=Og;break;case qd:case Ud:case Hd:E=dg;break;case Yd:E=Ng;break;case"scroll":case"scrollend":E=rg;break;case"wheel":E=kg;break;case"copy":case"cut":case"paste":E=hg;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":E=yd;break;case"submit":E=Tg;break;case"toggle":case"beforetoggle":E=Cg}var en=(e&4)!==0,En=!en&&(n==="scroll"||n==="scrollend"),y=en?b!==null?b+"Capture":null:b;en=[];for(var p=_,w;p!==null;){var k=p;if(w=k.stateNode,k=k.tag,k!==5&&k!==26&&k!==27||w===null||y===null||(k=Dl(p,y),k!=null&&en.push(dr(p,k,w))),En)break;p=p.return}0<en.length&&(b=new E(b,V,null,t,O),M.push({event:b,listeners:en}))}}if((e&7)===0){n:{if(E=n==="mouseover"||n==="pointerover",b=n==="mouseout"||n==="pointerout",E&&t!==yo&&(V=t.relatedTarget||t.fromElement)&&(Me(V)||V[tn]))break n;(b||E)&&(V=O.window===O?O:(E=O.ownerDocument)?E.defaultView||E.parentWindow:window,b?(E=t.relatedTarget||t.toElement,b=_,E=E?Me(E):null,E!==null&&(En=A(E),en=E.tag,E!==En||en!==5&&en!==27&&en!==6)&&(E=null)):(b=null,E=_),b!==E&&(en=vd,k="onMouseLeave",y="onMouseEnter",p="mouse",(n==="pointerout"||n==="pointerover")&&(en=yd,k="onPointerLeave",y="onPointerEnter",p="pointer"),En=b==null?V:Ta(b),w=E==null?V:Ta(E),V=new en(k,p+"leave",b,t,O),V.target=En,V.relatedTarget=w,k=null,Me(O)===_&&(en=new en(y,p+"enter",E,t,O),en.target=w,en.relatedTarget=En,k=en),En=k,en=b&&E?zn(b,E,B1):null,b!==null&&gm(M,V,b,en,!1),E!==null&&En!==null&&gm(M,En,E,en,!0)))}n:{if(b=_?Ta(_):window,E=b.nodeName&&b.nodeName.toLowerCase(),E==="select"||E==="input"&&b.type==="file")var F=Nd;else if(Od(b))if(Ad)F=Yg;else{F=Ug;var jn=qg}else E=b.nodeName,!E||E.toLowerCase()!=="input"||b.type!=="checkbox"&&b.type!=="radio"?_&&bo(_.elementType)&&(F=Nd):F=Hg;if(F&&(F=F(n,_))){xd(M,F,t,O);break n}jn&&jn(n,b,_)}switch(jn=_?Ta(_):window,n){case"focusin":(Od(jn)||jn.contentEditable==="true")&&(zi=jn,Ro=_,Hl=null);break;case"focusout":Hl=Ro=zi=null;break;case"mousedown":Lo=!0;break;case"contextmenu":case"mouseup":case"dragend":Lo=!1,zd(M,t,O);break;case"selectionchange":if(Gg)break;case"keydown":case"keyup":zd(M,t,O)}var sn;if(Ao)n:{switch(n){case"compositionstart":var dn="onCompositionStart";break n;case"compositionend":dn="onCompositionEnd";break n;case"compositionupdate":dn="onCompositionUpdate";break n}dn=void 0}else ji?Td(n,t)&&(dn="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(dn="onCompositionStart");dn&&(_d&&t.locale!=="ko"&&(ji||dn!=="onCompositionStart"?dn==="onCompositionEnd"&&ji&&(sn=pd()):(Ea=O,To="value"in Ea?Ea.value:Ea.textContent,ji=!0)),jn=Vs(_,dn),0<jn.length&&(dn=new bd(dn,n,null,t,O),M.push({event:dn,listeners:jn}),sn?dn.data=sn:(sn=Ed(t),sn!==null&&(dn.data=sn)))),(sn=Rg?Lg(n,t):jg(n,t))&&(dn=Vs(_,"onBeforeInput"),0<dn.length&&(jn=new bd("onBeforeInput","beforeinput",null,t,O),M.push({event:jn,listeners:dn}),jn.data=sn)),R1(M,n,_,t,O)}mm(M,e)})}function dr(n,e,t){return{instance:n,listener:e,currentTarget:t}}function Vs(n,e){for(var t=e+"Capture",a=[];n!==null;){var i=n,l=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||l===null||(i=Dl(n,t),i!=null&&a.unshift(dr(n,i,l)),i=Dl(n,e),i!=null&&a.push(dr(n,i,l))),n.tag===3)return a;n=n.return}return[]}function B1(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5&&n.tag!==27);return n||null}function gm(n,e,t,a,i){for(var l=e._reactName,r=[];t!==null&&t!==a;){var o=t,h=o.alternate,_=o.stateNode;if(o=o.tag,h!==null&&h===a)break;o!==5&&o!==26&&o!==27||_===null||(h=_,i?(_=Dl(t,l),_!=null&&r.unshift(dr(t,_,h))):i||(_=Dl(t,l),_!=null&&r.push(dr(t,_,h)))),t=t.return}r.length!==0&&n.push({event:e,listeners:r})}var q1=/\r\n?/g,U1=/\u0000|\uFFFD/g;function vm(n){return(typeof n=="string"?n:""+n).replace(q1,`
`).replace(U1,"")}function bm(n,e){return e=vm(e),vm(n)===e}function Fn(n,e,t,a,i,l){switch(t){case"children":if(typeof a=="string")e==="body"||e==="textarea"&&a===""||Di(n,a);else if(typeof a=="number"||typeof a=="bigint")e!=="body"&&Di(n,""+a);else return;break;case"className":ta(n,"class",a);break;case"tabIndex":ta(n,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":ta(n,t,a);break;case"style":fd(n,a,l);return;case"data":if(e!=="object"){ta(n,"data",a);break}case"src":case"href":if(a===""&&(e!=="a"||t!=="href")){n.removeAttribute(t);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){n.removeAttribute(t);break}a=qr(a),n.setAttribute(t,a);break;case"action":case"formAction":if(typeof a=="function"){n.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof l=="function"&&(t==="formAction"?(e!=="input"&&Fn(n,e,"name",i.name,i,null),Fn(n,e,"formEncType",i.formEncType,i,null),Fn(n,e,"formMethod",i.formMethod,i,null),Fn(n,e,"formTarget",i.formTarget,i,null)):(Fn(n,e,"encType",i.encType,i,null),Fn(n,e,"method",i.method,i,null),Fn(n,e,"target",i.target,i,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){n.removeAttribute(t);break}a=qr(a),n.setAttribute(t,a);break;case"onClick":a!=null&&(n.onclick=Ut);return;case"onScroll":a!=null&&Rn("scroll",n);return;case"onScrollEnd":a!=null&&Rn("scrollend",n);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(c(61));if(t=a.__html,t!=null){if(i.children!=null)throw Error(c(60));l?.__html!==t&&(n.innerHTML=t)}}break;case"multiple":n.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":n.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){n.removeAttribute("xlink:href");break}t=qr(a),n.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?n.setAttribute(t,a):n.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?n.setAttribute(t,""):n.removeAttribute(t);break;case"capture":case"download":a===!0?n.setAttribute(t,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?n.setAttribute(t,a):n.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?n.setAttribute(t,a):n.removeAttribute(t);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?n.removeAttribute(t):n.setAttribute(t,a);break;case"popover":Rn("beforetoggle",n),Rn("toggle",n),Kn(n,"popover",a);break;case"xlinkActuate":Le(n,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":Le(n,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":Le(n,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":Le(n,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":Le(n,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":Le(n,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":Le(n,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":Le(n,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":Le(n,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Kn(n,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")t=ig.get(t)||t,Kn(n,t,a);else return}qn=!0}function gc(n,e,t,a,i,l){switch(t){case"style":fd(n,a,l);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(c(61));if(t=a.__html,t!=null){if(i.children!=null)throw Error(c(60));l?.__html!==t&&(n.innerHTML=t)}}break;case"children":if(typeof a=="string")Di(n,a);else if(typeof a=="number"||typeof a=="bigint")Di(n,""+a);else return;break;case"onScroll":a!=null&&Rn("scroll",n);return;case"onScrollEnd":a!=null&&Rn("scrollend",n);return;case"onClick":a!=null&&(n.onclick=Ut);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!jr.hasOwnProperty(t))n:{if(t[0]==="o"&&t[1]==="n"&&(i=t.endsWith("Capture"),l=t.slice(2,i?t.length-7:void 0),e=n[z]||null,e=e!=null?e[t]:null,typeof e=="function"&&n.removeEventListener(l,e,i),typeof a=="function")){typeof e!="function"&&e!==null&&(t in n?n[t]=null:n.hasAttribute(t)&&n.removeAttribute(t)),n.addEventListener(l,a,i);break n}qn=!0,t in n?n[t]=a:a===!0?n.setAttribute(t,""):Kn(n,t,a)}return}qn=!0}function He(n,e,t){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Rn("error",n),Rn("load",n);var a=!1,i=!1,l;for(l in t)if(t.hasOwnProperty(l)){var r=t[l];if(r!=null)switch(l){case"src":a=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(c(137,e));default:Fn(n,e,l,r,t,null)}}i&&Fn(n,e,"srcSet",t.srcSet,t,null),a&&Fn(n,e,"src",t.src,t,null);return;case"input":Rn("invalid",n);var o=l=r=i=null,h=null,_=null;for(a in t)if(t.hasOwnProperty(a)){var O=t[a];if(O!=null)switch(a){case"name":i=O;break;case"type":r=O;break;case"checked":h=O;break;case"defaultChecked":_=O;break;case"value":l=O;break;case"defaultValue":o=O;break;case"children":case"dangerouslySetInnerHTML":if(O!=null)throw Error(c(137,e));break;default:Fn(n,e,a,O,t,null)}}Br(n,l,o,h,_,r,i,!1);return;case"select":Rn("invalid",n),a=r=l=null;for(i in t)if(t.hasOwnProperty(i)&&(o=t[i],o!=null))switch(i){case"value":l=o;break;case"defaultValue":r=o;break;case"multiple":a=o;default:Fn(n,e,i,o,t,null)}e=l,t=r,n.multiple=!!a,e!=null?Ci(n,!!a,e,!1):t!=null&&Ci(n,!!a,t,!0);return;case"textarea":Rn("invalid",n),l=i=a=null;for(r in t)if(t.hasOwnProperty(r)&&(o=t[r],o!=null))switch(r){case"value":a=o;break;case"defaultValue":i=o;break;case"children":l=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(c(91));break;default:Fn(n,e,r,o,t,null)}cd(n,a,i,l);return;case"option":for(h in t)t.hasOwnProperty(h)&&(a=t[h],a!=null)&&(h==="selected"?n.selected=a&&typeof a!="function"&&typeof a!="symbol":Fn(n,e,h,a,t,null));return;case"dialog":Rn("beforetoggle",n),Rn("toggle",n),Rn("cancel",n),Rn("close",n);break;case"iframe":case"object":Rn("load",n);break;case"video":case"audio":for(a=0;a<cr.length;a++)Rn(cr[a],n);break;case"image":Rn("error",n),Rn("load",n);break;case"details":Rn("toggle",n);break;case"embed":case"source":case"link":Rn("error",n),Rn("load",n);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(_ in t)if(t.hasOwnProperty(_)&&(a=t[_],a!=null))switch(_){case"children":case"dangerouslySetInnerHTML":throw Error(c(137,e));default:Fn(n,e,_,a,t,null)}return;default:if(bo(e)){for(O in t)t.hasOwnProperty(O)&&(a=t[O],a!==void 0&&gc(n,e,O,a,t,void 0));return}}for(o in t)t.hasOwnProperty(o)&&(a=t[o],a!=null&&Fn(n,e,o,a,t,null))}var H1={};function Y1(n,e,t,a){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,l=null,r=null,o=null,h=null,_=null,O=null;for(E in t){var M=t[E];if(t.hasOwnProperty(E)&&M!=null)switch(E){case"checked":break;case"value":break;case"defaultValue":h=M;default:a.hasOwnProperty(E)||Fn(n,e,E,null,a,M)}}for(var b in a){var E=a[b];if(M=t[b],a.hasOwnProperty(b)&&(E!=null||M!=null))switch(b){case"type":E!==M&&(qn=!0),l=E;break;case"name":E!==M&&(qn=!0),i=E;break;case"checked":E!==M&&(qn=!0),_=E;break;case"defaultChecked":E!==M&&(qn=!0),O=E;break;case"value":E!==M&&(qn=!0),r=E;break;case"defaultValue":E!==M&&(qn=!0),o=E;break;case"children":case"dangerouslySetInnerHTML":if(E!=null)throw Error(c(137,e));break;default:E!==M&&Fn(n,e,b,E,a,M)}}st(n,r,o,h,_,O,l,i);return;case"select":E=r=o=b=null;for(l in t)if(h=t[l],t.hasOwnProperty(l)&&h!=null)switch(l){case"value":break;case"multiple":E=h;default:a.hasOwnProperty(l)||Fn(n,e,l,null,a,h)}for(i in a)if(l=a[i],h=t[i],a.hasOwnProperty(i)&&(l!=null||h!=null))switch(i){case"value":l!==h&&(qn=!0),b=l;break;case"defaultValue":l!==h&&(qn=!0),o=l;break;case"multiple":l!==h&&(qn=!0),r=l;default:l!==h&&Fn(n,e,i,l,a,h)}e=o,t=r,a=E,b!=null?Ci(n,!!t,b,!1):!!a!=!!t&&(e!=null?Ci(n,!!t,e,!0):Ci(n,!!t,t?[]:"",!1));return;case"textarea":E=b=null;for(o in t)if(i=t[o],t.hasOwnProperty(o)&&i!=null&&!a.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:Fn(n,e,o,null,a,i)}for(r in a)if(i=a[r],l=t[r],a.hasOwnProperty(r)&&(i!=null||l!=null))switch(r){case"value":i!==l&&(qn=!0),b=i;break;case"defaultValue":i!==l&&(qn=!0),E=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(c(91));break;default:i!==l&&Fn(n,e,r,i,a,l)}ud(n,b,E);return;case"option":for(var V in t)b=t[V],t.hasOwnProperty(V)&&b!=null&&!a.hasOwnProperty(V)&&(V==="selected"?n.selected=!1:Fn(n,e,V,null,a,b));for(h in a)b=a[h],E=t[h],a.hasOwnProperty(h)&&b!==E&&(b!=null||E!=null)&&(h==="selected"?(b!==E&&(qn=!0),n.selected=b&&typeof b!="function"&&typeof b!="symbol"):Fn(n,e,h,b,a,E));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var en in t)b=t[en],t.hasOwnProperty(en)&&b!=null&&!a.hasOwnProperty(en)&&Fn(n,e,en,null,a,b);for(_ in a)if(b=a[_],E=t[_],a.hasOwnProperty(_)&&b!==E&&(b!=null||E!=null))switch(_){case"children":case"dangerouslySetInnerHTML":if(b!=null)throw Error(c(137,e));break;default:Fn(n,e,_,b,a,E)}return;default:if(bo(e)){for(var En in t)b=t[En],t.hasOwnProperty(En)&&b!==void 0&&!a.hasOwnProperty(En)&&gc(n,e,En,void 0,a,b);for(O in a)b=a[O],E=t[O],!a.hasOwnProperty(O)||b===E||b===void 0&&E===void 0||gc(n,e,O,b,a,E);return}}for(var y in t)b=t[y],t.hasOwnProperty(y)&&b!=null&&!a.hasOwnProperty(y)&&Fn(n,e,y,null,a,b);for(M in a)b=a[M],E=t[M],!a.hasOwnProperty(M)||b===E||b==null&&E==null||Fn(n,e,M,b,a,E)}function ym(n){switch(n){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function K1(){if(typeof performance.getEntriesByType=="function"){for(var n=0,e=0,t=performance.getEntriesByType("resource"),a=0;a<t.length;a++){var i=t[a],l=i.transferSize,r=i.initiatorType,o=i.duration;if(l&&o&&ym(r)){for(r=0,o=i.responseEnd,a+=1;a<t.length;a++){var h=t[a],_=h.startTime;if(_>o)break;var O=h.transferSize,M=h.initiatorType;O&&ym(M)&&(h=h.responseEnd,r+=O*(h<o?1:(o-_)/(h-_)))}if(--a,e+=8*(l+r)/(i.duration/1e3),n++,10<n)break}}if(0<n)return e/n/1e6}return navigator.connection&&(n=navigator.connection.downlink,typeof n=="number")?n:5}var vc=null,bc=null;function fr(n){return n.nodeType===9?n:n.ownerDocument}function _m(n){switch(n){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Sm(n,e){if(n===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return n===1&&e==="foreignObject"?0:n}function wm(n,e,t,a){return t=fr(t).createElement(n),t[Ne]=a,t[z]=e,He(t,n,e),ye(t),t}function yc(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var _c=null;function G1(){var n=window.event;return n&&n.type==="popstate"?n===_c?!1:(_c=n,!0):(_c=null,!1)}var Sc=typeof setTimeout=="function"?setTimeout:void 0,V1=typeof clearTimeout=="function"?clearTimeout:void 0,Tm=typeof Promise=="function"?Promise:void 0,Em=typeof requestAnimationFrame=="function"?requestAnimationFrame:Sc,I1=typeof queueMicrotask=="function"?queueMicrotask:typeof Tm<"u"?function(n){return Tm.resolve(null).then(n).catch(Q1)}:Sc;function Q1(n){setTimeout(function(){throw n})}function Va(n){return n==="head"}function Om(n,e){var t=e,a=0;do{var i=t.nextSibling;if(n.removeChild(t),i&&i.nodeType===8)if(t=i.data,t==="/$"||t==="/&"){if(a===0){n.removeChild(i),pl(e);return}a--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")a++;else if(t==="html")kc(n.ownerDocument.documentElement);else if(t==="head"){t=n.ownerDocument.head,kc(t);for(var l=t.firstChild;l;){var r=l.nextSibling,o=l.nodeName;l[nt]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&l.rel.toLowerCase()==="stylesheet"||t.removeChild(l),l=r}}else t==="body"&&kc(n.ownerDocument.body);t=i}while(t);pl(e)}function xm(n,e){var t=n;n=0;do{var a=t.nextSibling;if(t.nodeType===1?e?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(e?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),a&&a.nodeType===8)if(t=a.data,t==="/$"){if(n===0)break;n--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||n++;t=a}while(t)}function Nm(n,e,t){if(e=CSS.escape(e)!==e?"r-"+btoa(e).replace(/=/g,""):e,n.style.viewTransitionName=e,t!=null&&(n.style.viewTransitionClass=t),t=getComputedStyle(n),t.display==="inline"){if(e=n.getClientRects(),e.length===1)var a=1;else for(var i=a=0;i<e.length;i++){var l=e[i];0<l.width&&0<l.height&&a++}a===1&&(n=n.style,n.display=e.length===1?"inline-block":"block",n.marginTop="-"+t.paddingTop,n.marginBottom="-"+t.paddingBottom)}}function Am(n,e){n=n.style,e=e.style;var t=e!=null?e.hasOwnProperty("viewTransitionName")?e.viewTransitionName:e.hasOwnProperty("view-transition-name")?e["view-transition-name"]:null:null;n.viewTransitionName=t==null||typeof t=="boolean"?"":(""+t).trim(),t=e!=null?e.hasOwnProperty("viewTransitionClass")?e.viewTransitionClass:e.hasOwnProperty("view-transition-class")?e["view-transition-class"]:null:null,n.viewTransitionClass=t==null||typeof t=="boolean"?"":(""+t).trim(),n.display==="inline-block"&&(e==null?n.display=n.margin="":(t=e.display,n.display=t==null||typeof t=="boolean"?"":t,t=e.margin,t!=null?n.margin=t:(t=e.hasOwnProperty("marginTop")?e.marginTop:e["margin-top"],n.marginTop=t==null||typeof t=="boolean"?"":t,e=e.hasOwnProperty("marginBottom")?e.marginBottom:e["margin-bottom"],n.marginBottom=e==null||typeof e=="boolean"?"":e)))}function X1(n,e,t){return t=t.ownerDocument.defaultView,{rect:n,abs:e.position==="absolute"||e.position==="fixed",clip:e.clipPath!=="none"||e.overflow!=="visible"||e.filter!=="none"||e.mask!=="none"||e.mask!=="none"||e.borderRadius!=="0px",view:0<=n.bottom&&0<=n.right&&n.top<=t.innerHeight&&n.left<=t.innerWidth}}function wc(n){var e=n.getBoundingClientRect(),t=getComputedStyle(n);return X1(e,t,n)}function J1(n){return n.documentElement.clientHeight}function Z1(n){this.addEventListener("load",n),this.addEventListener("error",n)}function P1(n,e,t,a,i,l,r,o,h){var _=e.nodeType===9?e:e.ownerDocument;try{var O=_.startViewTransition({update:function(){var b=_.defaultView,E=b.navigation&&b.navigation.transition,V=_.fonts.status;a();var en=[];if(V==="loaded"&&(J1(_),_.fonts.status==="loading"&&en.push(_.fonts.ready)),V=en.length,n!==null)for(var En=n.suspenseyImages,y=0,p=0;p<En.length;p++){var w=En[p];if(!w.complete){var k=w.getBoundingClientRect();if(0<k.bottom&&0<k.right&&k.top<b.innerHeight&&k.left<b.innerWidth){if(y+=Zm(w),y>Xs){en.length=V;break}w=new Promise(Z1.bind(w)),en.push(w)}}}if(0<en.length)return b=Promise.race([Promise.all(en),new Promise(function(F){return setTimeout(F,500)})]).then(i,i),(E?Promise.allSettled([E.finished,b]):b).then(l,l);if(i(),E)return E.finished.then(l,l);l()},types:t});_.__reactViewTransition=O;var M=[];return O.ready.then(function(){for(var b=_.documentElement.getAnimations({subtree:!0}),E=0;E<b.length;E++){var V=b[E],en=V.effect,En=en.pseudoElement;if(En!=null&&En.startsWith("::view-transition")){M.push(V),V=en.getKeyframes();for(var y=En=void 0,p=!0,w=0;w<V.length;w++){var k=V[w],F=k.width;if(En===void 0)En=F;else if(En!==F){p=!1;break}if(F=k.height,y===void 0)y=F;else if(y!==F){p=!1;break}delete k.width,delete k.height,k.transform==="none"&&delete k.transform}p&&En!==void 0&&y!==void 0&&(en.setKeyframes(V),p=getComputedStyle(en.target,en.pseudoElement),p.width!==En||p.height!==y)&&(p=V[0],p.width=En,p.height=y,p=V[V.length-1],p.width=En,p.height=y,en.setKeyframes(V))}}r()},function(b){_.__reactViewTransition===O&&(_.__reactViewTransition=null);try{typeof b=="object"&&b!==null&&b.name==="InvalidStateError"&&(b.message==="View transition was skipped because document visibility state is hidden."||b.message==="Skipping view transition because document visibility state has become hidden."||b.message==="Skipping view transition because viewport size changed."||b.message==="Transition was aborted because of invalid state")&&(b=null),b!==null&&h(b)}finally{a(),i(),r()}}),O.finished.finally(function(){for(var b=0;b<M.length;b++)M[b].cancel();_.__reactViewTransition===O&&(_.__reactViewTransition=null),o()}),O}catch{return a(),i(),r(),null}}function Si(n,e){this._scope=document.documentElement,this._selector="::view-transition-"+n+"("+e+")"}Si.prototype.animate=function(n,e){return e=typeof e=="number"?{duration:e}:rn({},e),e.pseudoElement=this._selector,this._scope.animate(n,e)},Si.prototype.getAnimations=function(){for(var n=this._scope,e=this._selector,t=n.getAnimations({subtree:!0}),a=[],i=0;i<t.length;i++){var l=t[i].effect;l!==null&&l.target===n&&l.pseudoElement===e&&a.push(t[i])}return a},Si.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function km(n){return{name:n,group:new Si("group",n),imagePair:new Si("image-pair",n),old:new Si("old",n),new:new Si("new",n)}}function mt(n){this._fragmentFiber=n,this._observers=this._eventListeners=null}mt.prototype.addEventListener=function(n,e,t){var a=null,i=null;if(!(t!=null&&typeof t!="boolean"&&(a=t.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var l=this._eventListeners;if(Cm(l,n,e,t)===-1){var r=this,o=e;t!=null&&typeof t!="boolean"&&t.once===!0&&(o=function(h){r.removeEventListener(n,e,t),typeof e=="function"?e.call(this,h):e.handleEvent(h)}),a!==null&&(i=r.removeEventListener.bind(r,n,e,t),a.addEventListener("abort",i,{once:!0}),i=a.removeEventListener.bind(a,"abort",i)),a=ul(t),l.push({type:n,listener:e,optionsOrUseCapture:t,attachedListener:o,cleanup:i}),v(this._fragmentFiber.child,!1,F1,n,o,a)}this._eventListeners=l}};function F1(n,e,t,a){return $(n).addEventListener(e,t,a),!1}mt.prototype.removeEventListener=function(n,e,t){var a=this._eventListeners;if(a!==null&&(e=Cm(a,n,e,t),e!==-1)){var i=a[e];t=i.attachedListener;var l=i.cleanup;i=ul(i.optionsOrUseCapture),v(this._fragmentFiber.child,!1,W1,n,t,i),a.splice(e,1),l!==null&&l()}};function W1(n,e,t,a){return $(n).removeEventListener(e,t,a),!1}function ul(n){return n!=null&&typeof n!="boolean"&&(n.once===!0||n.signal instanceof AbortSignal)?{capture:n.capture,passive:n.passive}:n}function Mm(n){return n==null?"c=0":typeof n=="boolean"?"c="+(n?"1":"0"):"c="+(n.capture?"1":"0")}function Cm(n,e,t,a){if(n.length===0)return-1;a=Mm(a);for(var i=0;i<n.length;i++){var l=n[i];if(l.type===e&&l.listener===t&&Mm(l.optionsOrUseCapture)===a)return i}return-1}mt.prototype.dispatchEvent=function(n){var e=x(this._fragmentFiber);if(e===null)return!0;e=$(e);var t=this._eventListeners;if(t!==null&&0<t.length||!n.bubbles){var a=e.nodeType===9?e.createComment(""):document.createTextNode("");if(t)for(var i=0;i<t.length;i++){var l=t[i];a.addEventListener(l.type,l.attachedListener,ul(l.optionsOrUseCapture))}if(e.appendChild(a),n=a.dispatchEvent(n),t)for(i=0;i<t.length;i++)l=t[i],a.removeEventListener(l.type,l.attachedListener,ul(l.optionsOrUseCapture));return e.removeChild(a),n}return e.dispatchEvent(n)},mt.prototype.focus=function(n){v(this._fragmentFiber.child,!0,Dm,n,void 0,void 0)};function Dm(n,e){return n.tag===6?!1:(n=$(n),cv(n,e))}mt.prototype.focusLast=function(n){var e=[];v(this._fragmentFiber.child,!0,Tc,e,void 0,void 0);for(var t=e.length-1;0<=t&&!Dm(e[t],n);t--);};function Tc(n,e){return e.push(n),!1}mt.prototype.blur=function(){var n=x(this._fragmentFiber);n!==null&&(n=$(n),n=fr(n).activeElement,n!==null&&v(this._fragmentFiber.child,!1,$1,n,void 0,void 0))};function $1(n,e){return n.tag===6?!1:(n=$(n),n===e||n.contains(e)?(e.blur(),!0):!1)}mt.prototype.observeUsing=function(n){this._observers===null&&(this._observers=new Set),this._observers.add(n),v(this._fragmentFiber.child,!1,nv,n,void 0,void 0)};function nv(n,e){return n.tag===6||(n=$(n),e.observe(n)),!1}mt.prototype.unobserveUsing=function(n){var e=this._observers;if(e!==null&&e.has(n)){e.delete(n),v(this._fragmentFiber.child,!1,ev,n,void 0,void 0);for(var t=e=0;t<jt.length;t++){var a=jt[t];a.fragmentInstance===this&&a.observer===n?n.unobserve(a.instance):jt[e++]=a}jt.length=e}};function ev(n,e){return n.tag===6||(n=$(n),e.unobserve(n)),!1}var jt=[],Ec=!1;function tv(n,e,t){jt.push({fragmentInstance:n,observer:e,instance:t}),Ec||(Ec=!0,dv(function(){Ec=!1;var a=jt;jt=[];for(var i=0;i<a.length;i++){var l=a[i];l.observer.unobserve(l.instance)}}))}mt.prototype.getClientRects=function(){var n=[];return v(this._fragmentFiber.child,!1,av,n,void 0,void 0),n};function av(n,e){if(n.tag===6){n=n.stateNode;var t=n.ownerDocument.createRange();t.selectNodeContents(n),e.push.apply(e,t.getClientRects())}else n=$(n),e.push.apply(e,n.getClientRects());return!1}mt.prototype.getRootNode=function(n){var e=x(this._fragmentFiber);return e===null?this:$(e).getRootNode(n)},mt.prototype.compareDocumentPosition=function(n){var e=x(this._fragmentFiber);if(e===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var t=[];v(this._fragmentFiber.child,!1,Tc,t,void 0,void 0);var a=$(e);if(t.length===0){if(t=a,H(this._fragmentFiber)){n:{for(e=this._fragmentFiber.return;e!==null;){if(e.tag===4){e=e.stateNode.containerInfo;break n}if(e.tag===3||e.tag===5||e.tag===27)break;e=e.return}e=null}e!=null&&(t=e)}e=this._fragmentFiber;var i=a=t.compareDocumentPosition(n);return t===n?i=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(t=Y(e)[1],t===null?i=Node.DOCUMENT_POSITION_PRECEDING:(n=$(t).compareDocumentPosition(n),i=n===0||n&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}e=$(t[0]),i=$(t[t.length-1]);var l=H(this._fragmentFiber)?e.parentElement:a;if(l==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=l.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_CONTAINED_BY,l=l.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var r=e.compareDocumentPosition(n),o=i.compareDocumentPosition(n),h=r&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=a&&l&&r&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,e=a&&e===n||l&&i===n||h||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&e===n||!l&&i===n?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:r,e&Node.DOCUMENT_POSITION_DISCONNECTED||e&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||iv(e,this._fragmentFiber,t[0],t[t.length-1],n)?e:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function iv(n,e,t,a,i){var l=Me(i);if(n&Node.DOCUMENT_POSITION_CONTAINED_BY){if(t=!!l)n:{for(;l!==null;){if(l.tag===7&&(l===e||l.alternate===e)){t=!0;break n}l=l.return}t=!1}return t}if(n&Node.DOCUMENT_POSITION_CONTAINS){if(l===null)return l=i.ownerDocument,i===l||i===l.documentElement||i===l.body;n:{for(l=e,e=x(e);l!==null;){if(!(l.tag!==5&&l.tag!==3&&l.tag!==27||l!==e&&l.alternate!==e)){l=!0;break n}l=l.return}l=!1}return l}return n&Node.DOCUMENT_POSITION_PRECEDING?((e=!!l)&&!(e=l===t)&&(e=zn(t,l,Yn),e===null?e=!1:(v(e,!0,fn,l,t),l=bn,bn=null,e=l!==null)),e):n&Node.DOCUMENT_POSITION_FOLLOWING?((e=!!l)&&!(e=l===a)&&(e=zn(a,l,Yn),e===null?e=!1:(v(e,!0,On,l,a),l=bn,hn=bn=null,e=l!==null)),e):!1}function Rm(n,e){var t=n.ownerDocument.createRange();t.selectNodeContents(n),n=t.getBoundingClientRect(),window.scrollTo(window.scrollX+n.left,e?window.scrollY+n.top:window.scrollY+n.bottom-window.innerHeight)}mt.prototype.scrollIntoView=function(n){if(typeof n=="object")throw Error(c(566));var e=[];v(this._fragmentFiber.child,!1,Tc,e,void 0,void 0);var t=n!==!1;if(e.length===0){var a=Y(this._fragmentFiber);if(a=t?a[1]||a[0]||x(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){n=$(a),Rm(n,t);return}if(a=$(a),a.nodeType!==9){if(a.nodeType===11){t="host"in a?a.host:null,t!==null&&t.scrollIntoView(n);return}a.scrollIntoView(n)}}for(a=t?e.length-1:0;a!==(t?-1:e.length);){var i=e[a];i.tag===6?(i=$(i),Rm(i,t)):$(i).scrollIntoView(n),a+=t?-1:1}};function lv(n,e){return n=$(n),Lm(n,e),!1}function Lm(n,e){n.reactFragments==null&&(n.reactFragments=new Set),n.reactFragments.add(e)}function jm(n,e){var t=e._eventListeners;if(t!==null)for(var a=0;a<t.length;a++){var i=t[a];n.addEventListener(i.type,i.attachedListener,ul(i.optionsOrUseCapture))}n.nodeType!==3&&(t=e._observers,t!==null&&t.forEach(function(l){for(var r=0,o=0;o<jt.length;o++){var h=jt[o];(h.fragmentInstance!==e||h.observer!==l||h.instance!==n)&&(jt[r++]=h)}jt.length=r,l.observe(n)}),Lm(n,e))}function rv(n,e){var t=e._eventListeners;if(t!==null)for(var a=0;a<t.length;a++){var i=t[a];n.removeEventListener(i.type,i.attachedListener,ul(i.optionsOrUseCapture))}n.nodeType!==3&&(t=e._observers,t!==null&&t.forEach(function(l){typeof l.rootMargin=="string"?tv(e,l,n):l.unobserve(n)}),n.reactFragments!=null&&n.reactFragments.delete(e))}function Oc(n){var e=n.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var t=e;switch(e=e.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":Oc(t),ke(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}n.removeChild(t)}}function sv(n,e,t,a){for(;n.nodeType===1;){var i=t;if(n.nodeName.toLowerCase()!==e.toLowerCase()){if(!a&&(n.nodeName!=="INPUT"||n.type!=="hidden"))break}else if(a){if(!n[nt])switch(e){case"meta":if(!n.hasAttribute("itemprop"))break;return n;case"link":if(l=n.getAttribute("rel"),l==="stylesheet"&&n.hasAttribute("data-precedence"))break;if(l!==i.rel||n.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||n.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||n.getAttribute("title")!==(i.title==null?null:i.title))break;return n;case"style":if(n.hasAttribute("data-precedence"))break;return n;case"script":if(l=n.getAttribute("src"),(l!==(i.src==null?null:i.src)||n.getAttribute("type")!==(i.type==null?null:i.type)||n.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&l&&n.hasAttribute("async")&&!n.hasAttribute("itemprop"))break;return n;default:return n}}else if(e==="input"&&n.type==="hidden"){var l=i.name==null?null:""+i.name;if(i.type==="hidden"&&n.getAttribute("name")===l)return n}else return n;if(n=Ot(n.nextSibling),n===null)break}return null}function ov(n,e,t){if(e==="")return null;for(;n.nodeType!==3;)if((n.nodeType!==1||n.nodeName!=="INPUT"||n.type!=="hidden")&&!t||(n=Ot(n.nextSibling),n===null))return null;return n}function zm(n,e){for(;n.nodeType!==8;)if((n.nodeType!==1||n.nodeName!=="INPUT"||n.type!=="hidden")&&!e||(n=Ot(n.nextSibling),n===null))return null;return n}function xc(n){return n.data==="$?"||n.data==="$~"}function Nc(n){return n.data==="$!"||n.data==="$?"&&n.ownerDocument.readyState!=="loading"}function uv(n,e){var t=n.ownerDocument;if(n.data==="$~")n._reactRetry=e;else if(n.data!=="$?"||t.readyState!=="loading")e();else{var a=function(){e(),t.removeEventListener("DOMContentLoaded",a)};t.addEventListener("DOMContentLoaded",a),n._reactRetry=a}}function Ot(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return n}var Ac=null;function Bm(n){n=n.nextSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"||t==="/&"){if(e===0)return Ot(n.nextSibling);e--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||e++}n=n.nextSibling}return null}function qm(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(e===0)return n;e--}else t!=="/$"&&t!=="/&"||e++}n=n.previousSibling}return null}function cv(n,e){function t(){a=!0}if(n.ownerDocument.activeElement===n)return!0;var a=!1;try{n.ownerDocument.addEventListener("focus",t,!0),(n.focus||HTMLElement.prototype.focus).call(n,e)}finally{n.ownerDocument.removeEventListener("focus",t,!0)}return a}function dv(n){Em(function(){Em(function(e){return n(e)})})}function Um(n,e,t){switch(e=fr(t),n){case"html":if(n=e.documentElement,!n)throw Error(c(452));return n;case"head":if(n=e.head,!n)throw Error(c(453));return n;case"body":if(n=e.body,!n)throw Error(c(454));return n;default:throw Error(c(451))}}function Hm(n,e,t){for(var a in t){var i=t[a];t.hasOwnProperty(a)&&i!=null&&Fn(n,e,a,null,H1,i)}t.dangerouslySetInnerHTML!=null&&(n.textContent=""),n.onclick===Ut&&(n.onclick=null),ke(n)}function kc(n){for(var e=n.attributes;e.length;)n.removeAttributeNode(e[0]);ke(n)}var xt=new Map,Ym=new Set;function hr(n){if(typeof n.getRootNode=="function"){var e=n.getRootNode();if(e.nodeType===9||e.nodeType===11)return e}return n.nodeType===9?n:n.ownerDocument}var pa=cn.d;cn.d={f:fv,r:hv,D:mv,C:pv,L:gv,m:vv,X:yv,S:bv,M:_v};function fv(){var n=pa.f(),e=qs();return n||e}function hv(n){var e=$t(n);e!==null&&e.tag===5&&e.type==="form"?Gf(e):pa.r(n)}var cl=typeof document>"u"?null:document;function Km(n,e,t){var a=cl;if(a&&typeof e=="string"&&e){var i=Jn(e);i='link[rel="'+n+'"][href="'+i+'"]',typeof t=="string"&&(i+='[crossorigin="'+t+'"]'),Ym.has(i)||(Ym.add(i),n={rel:n,crossOrigin:t,href:e},a.querySelector(i)===null&&(e=a.createElement("link"),He(e,"link",n),ye(e),a.head.appendChild(e)))}}function mv(n){pa.D(n),Km("dns-prefetch",n,null)}function pv(n,e){pa.C(n,e),Km("preconnect",n,e)}function gv(n,e,t){pa.L(n,e,t);var a=cl;if(a&&n&&e){var i='link[rel="preload"][as="'+Jn(e)+'"]';e==="image"&&t&&t.imageSrcSet?(i+='[imagesrcset="'+Jn(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(i+='[imagesizes="'+Jn(t.imageSizes)+'"]')):i+='[href="'+Jn(n)+'"]';var l=i;switch(e){case"style":l=dl(n);break;case"script":l=fl(n)}if(!(xt.has(l)||(n=rn({rel:"preload",href:e==="image"&&t&&t.imageSrcSet?void 0:n,as:e},t),xt.set(l,n),a.querySelector(i)!==null||e==="style"&&a.querySelector(mr(l))||e==="script"&&a.querySelector(pr(l))))){var r=a.createElement("link");He(r,"link",n),e==="style"&&(r[Wt]=!0,r.onload=r.onerror=function(){Rr(r)}),ye(r),a.head.appendChild(r)}}}function vv(n,e){pa.m(n,e);var t=cl;if(t&&n){var a=e&&typeof e.as=="string"?e.as:"script",i='link[rel="modulepreload"][as="'+Jn(a)+'"][href="'+Jn(n)+'"]',l=i;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":l=fl(n)}if(!xt.has(l)&&(n=rn({rel:"modulepreload",href:n},e),xt.set(l,n),t.querySelector(i)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(pr(l)))return}a=t.createElement("link"),He(a,"link",n),ye(a),t.head.appendChild(a)}}}function bv(n,e,t){pa.S(n,e,t);var a=cl;if(a&&n){var i=na(a).hoistableStyles,l=dl(n);e=e||"default";var r=i.get(l);if(!r){var o={loading:0,preload:null};if(r=a.querySelector(mr(l)))o.loading=5;else{n=rn({rel:"stylesheet",href:n,"data-precedence":e},t),(t=xt.get(l))&&Mc(n,t);var h=r=a.createElement("link");ye(h),He(h,"link",n),h._p=new Promise(function(_,O){h.onload=_,h.onerror=O}),h.addEventListener("load",function(){o.loading|=1}),h.addEventListener("error",function(){o.loading|=2}),o.loading|=4,Is(r,e,a)}r={type:"stylesheet",instance:r,count:1,state:o},i.set(l,r)}}}function yv(n,e){pa.X(n,e);var t=cl;if(t&&n){var a=na(t).hoistableScripts,i=fl(n),l=a.get(i);l||(l=t.querySelector(pr(i)),l||(n=rn({src:n,async:!0},e),(e=xt.get(i))&&Cc(n,e),l=t.createElement("script"),ye(l),He(l,"link",n),t.head.appendChild(l)),l={type:"script",instance:l,count:1,state:null},a.set(i,l))}}function _v(n,e){pa.M(n,e);var t=cl;if(t&&n){var a=na(t).hoistableScripts,i=fl(n),l=a.get(i);l||(l=t.querySelector(pr(i)),l||(n=rn({src:n,async:!0,type:"module"},e),(e=xt.get(i))&&Cc(n,e),l=t.createElement("script"),ye(l),He(l,"link",n),t.head.appendChild(l)),l={type:"script",instance:l,count:1,state:null},a.set(i,l))}}function Gm(n,e,t,a){var i=(i=zt.current)?hr(i):null;if(!i)throw Error(c(446));switch(n){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(t=dl(t.href),e=na(i).hoistableStyles,a=e.get(t),a||(a={type:"style",instance:null,count:0,state:null},e.set(t,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){n=dl(t.href);var l=na(i).hoistableStyles,r=l.get(n);if(r||(i=i.ownerDocument||i,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},l.set(n,r),(l=i.querySelector(mr(n)))?l._p||(r.instance=l,r.state.loading=5):(l=xt.get(n),l||(l={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},xt.set(n,l)),Sv(i,n,l,r.state))),e&&a===null)throw Error(c(528,""));return r}if(e&&a!==null)throw Error(c(529,""));return null;case"script":return e=t.async,t=t.src,typeof t=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(t=fl(t),e=na(i).hoistableScripts,a=e.get(t),a||(a={type:"script",instance:null,count:0,state:null},e.set(t,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(c(444,n))}}function dl(n){return'href="'+Jn(n)+'"'}function mr(n){return'link[rel="stylesheet"]['+n+"]"}function Vm(n){return rn({},n,{"data-precedence":n.precedence,precedence:null})}function Sv(n,e,t,a){if(e=n.querySelector('link[rel="preload"][as="style"]['+e+"]")){if(e[Wt]!==!0){a.loading=1;return}}else e=n.createElement("link"),e[Wt]=!0,e.onload=e.onerror=Rr.bind(null,e),He(e,"link",t),ye(e),n.head.appendChild(e);a.preload=e,e.addEventListener("load",function(){return a.loading|=1}),e.addEventListener("error",function(){return a.loading|=2})}function fl(n){return'[src="'+Jn(n)+'"]'}function pr(n){return"script[async]"+n}function Im(n,e,t){if(e.count++,e.instance===null)switch(e.type){case"style":var a=n.querySelector('style[data-href~="'+Jn(t.href)+'"]');if(a)return e.instance=a,ye(a),a;var i=rn({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return a=(n.ownerDocument||n).createElement("style"),ye(a),He(a,"style",i),Is(a,t.precedence,n),e.instance=a;case"stylesheet":i=dl(t.href);var l=n.querySelector(mr(i));if(l)return e.state.loading|=4,e.instance=l,ye(l),l;a=Vm(t),(i=xt.get(i))&&Mc(a,i),l=(n.ownerDocument||n).createElement("link"),ye(l);var r=l;return r._p=new Promise(function(o,h){r.onload=o,r.onerror=h}),He(l,"link",a),e.state.loading|=4,Is(l,t.precedence,n),e.instance=l;case"script":return l=fl(t.src),(i=n.querySelector(pr(l)))?(e.instance=i,ye(i),i):(a=t,(i=xt.get(l))&&(a=rn({},t),Cc(a,i)),n=n.ownerDocument||n,i=n.createElement("script"),ye(i),He(i,"link",a),n.head.appendChild(i),e.instance=i);case"void":return null;default:throw Error(c(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(a=e.instance,e.state.loading|=4,Is(a,t.precedence,n));return e.instance}function Is(n,e,t){for(var a=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=a.length?a[a.length-1]:null,l=i,r=0;r<a.length;r++){var o=a[r];if(o.dataset.precedence===e)l=o;else if(l!==i)break}l?l.parentNode.insertBefore(n,l.nextSibling):(e=t.nodeType===9?t.head:t,e.insertBefore(n,e.firstChild))}function Mc(n,e){n.crossOrigin==null&&(n.crossOrigin=e.crossOrigin),n.referrerPolicy==null&&(n.referrerPolicy=e.referrerPolicy),n.title==null&&(n.title=e.title)}function Cc(n,e){n.crossOrigin==null&&(n.crossOrigin=e.crossOrigin),n.referrerPolicy==null&&(n.referrerPolicy=e.referrerPolicy),n.integrity==null&&(n.integrity=e.integrity)}var Qs=null;function Qm(n,e,t){if(Qs===null){var a=new Map,i=Qs=new Map;i.set(t,a)}else i=Qs,a=i.get(t),a||(a=new Map,i.set(t,a));if(a.has(n))return a;for(a.set(n,null),t=t.getElementsByTagName(n),i=0;i<t.length;i++){var l=t[i];if(!(l[nt]||l[Ne]||n==="link"&&l.getAttribute("rel")==="stylesheet")&&l.namespaceURI!=="http://www.w3.org/2000/svg"){var r=l.getAttribute(e)||"";r=n+r;var o=a.get(r);o?o.push(l):a.set(r,[l])}}return a}function Dc(n,e,t){n=n.ownerDocument||n,n.head.insertBefore(t,e==="title"?n.querySelector("head > title"):null)}function wv(n,e,t){if(t===1||e.itemProp!=null)return!1;switch(n){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(n=e.disabled,typeof e.precedence=="string"&&n==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function Xm(n,e){return n==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function Jm(n){return!(n.type==="stylesheet"&&(n.state.loading&3)===0)}function Zm(n){return(n.width||100)*(n.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Pm(n,e){typeof e.decode=="function"&&(n.imgCount++,e.complete||(n.imgBytes+=Zm(e),n.suspenseyImages.push(e)),n=Ov.bind(n),e.decode().then(n,n))}function Tv(n,e,t,a){if(t.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var i=dl(a.href),l=e.querySelector(mr(i));if(l){e=l._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(n.count++,n=gr.bind(n),e.then(n,n)),t.state.loading|=4,t.instance=l,ye(l);return}l=e.ownerDocument||e,a=Vm(a),(i=xt.get(i))&&Mc(a,i),l=l.createElement("link"),ye(l);var r=l;r._p=new Promise(function(o,h){r.onload=o,r.onerror=h}),He(l,"link",a),t.instance=l}n.stylesheets===null&&(n.stylesheets=new Map),n.stylesheets.set(t,e),(e=t.state.preload)&&(t.state.loading&3)===0&&(n.count++,t=gr.bind(n),e.addEventListener("load",t),e.addEventListener("error",t))}}var Xs=0;function Ev(n,e){return n.stylesheets&&n.count===0&&Zs(n,n.stylesheets),0<n.count||0<n.imgCount?function(t){var a=setTimeout(function(){if(n.stylesheets&&Zs(n,n.stylesheets),n.unsuspend){var l=n.unsuspend;n.unsuspend=null,l()}},6e4+e);0<n.imgBytes&&Xs===0&&(Xs=62500*K1());var i=setTimeout(function(){if(n.waitingForImages=!1,n.count===0&&(n.stylesheets&&Zs(n,n.stylesheets),n.unsuspend)){var l=n.unsuspend;n.unsuspend=null,l()}},(n.imgBytes>Xs?50:800)+e);return n.unsuspend=t,function(){n.unsuspend=null,clearTimeout(a),clearTimeout(i)}}:null}function Fm(n){if(n.count===0&&(n.imgCount===0||!n.waitingForImages)){if(n.stylesheets)Zs(n,n.stylesheets);else if(n.unsuspend){var e=n.unsuspend;n.unsuspend=null,e()}}}function gr(){this.count--,Fm(this)}function Ov(){this.imgCount--,Fm(this)}var Js=null;function Zs(n,e){n.stylesheets=null,n.unsuspend!==null&&(n.count++,Js=new Map,e.forEach(xv,n),Js=null,gr.call(n))}function xv(n,e){if(!(e.state.loading&4)){var t=Js.get(n);if(t)var a=t.get(null);else{t=new Map,Js.set(n,t);for(var i=n.querySelectorAll("link[data-precedence],style[data-precedence]"),l=0;l<i.length;l++){var r=i[l];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(t.set(r.dataset.precedence,r),a=r)}a&&t.set(null,a)}i=e.instance,r=i.getAttribute("data-precedence"),l=t.get(r)||a,l===a&&t.set(null,i),t.set(r,i),this.count++,a=gr.bind(this),i.addEventListener("load",a),i.addEventListener("error",a),l?l.parentNode.insertBefore(i,l.nextSibling):(n=n.nodeType===9?n.head:n,n.insertBefore(i,n.firstChild)),e.state.loading|=4}}var hl={$$typeof:oe,Provider:null,Consumer:null,_currentValue:Pe,_currentValue2:Pe,_threadCount:0};function Nv(n,e,t,a,i,l,r,o,h){this.tag=1,this.containerInfo=n,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=wa(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=wa(0),this.hiddenUpdates=wa(null),this.identifierPrefix=a,this.onUncaughtError=i,this.onCaughtError=l,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=h,this.transitionTypes=null,this.incompleteTransitions=new Map}function Wm(n,e,t,a,i,l,r,o,h,_,O,M){return n=new Nv(n,e,t,r,h,_,O,M,o),e=1,l===!0&&(e|=24),l=et(3,null,null,e),n.current=l,l.stateNode=n,e=Xo(),e.refCount++,n.pooledCache=e,e.refCount++,l.memoizedState={element:a,isDehydrated:t,cache:e},Fo(l),n}function $m(n){return n?(n=Ui,n):Ui}function np(n,e,t,a,i,l){i=$m(i),a.context===null?a.context=i:a.pendingContext=i,a=Da(e),a.payload={element:t},l=l===void 0?null:l,l!==null&&(a.callback=l),t=Ra(n,a,e),t!==null&&(lt(t,n,e),Xl(t,n,e))}function ep(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function Rc(n,e){ep(n,e),(n=n.alternate)&&ep(n,e)}function tp(n){if(n.tag===13||n.tag===31){var e=ii(n,67108864);e!==null&&lt(e,n,67108864),Rc(n,67108864)}}function ap(n){if(n.tag===13||n.tag===31){var e=ht();e=Ai(e);var t=ii(n,e);t!==null&&lt(t,n,e),Rc(n,e)}}var ml=!0;function Av(n,e,t,a){var i=nn.T;nn.T=null;var l=cn.p;try{cn.p=2,Lc(n,e,t,a)}finally{cn.p=l,nn.T=i}}function kv(n,e,t,a){var i=nn.T;nn.T=null;var l=cn.p;try{cn.p=8,Lc(n,e,t,a)}finally{cn.p=l,nn.T=i}}function Lc(n,e,t,a){if(ml){var i=jc(a);if(i===null)pc(n,e,a,Ps,t),lp(n,a);else if(Cv(i,n,e,t,a))a.stopPropagation();else if(lp(n,a),e&4&&-1<Mv.indexOf(n)){for(;i!==null;){var l=$t(i);if(l!==null)switch(l.tag){case 3:if(l=l.stateNode,l.current.memoizedState.isDehydrated){var r=Ft(l.pendingLanes);if(r!==0){var o=l;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var h=1<<31-G(r);o.entanglements[1]|=h,r&=~h}Zt(l),(Vn&6)===0&&(js=Ge()+500,ur(0))}}break;case 31:case 13:o=ii(l,2),o!==null&&lt(o,l,2),qs(),Rc(l,2)}if(l=jc(a),l===null&&pc(n,e,a,Ps,t),l===i)break;i=l}i!==null&&a.stopPropagation()}else pc(n,e,a,null,t)}}function jc(n){return n=_o(n),zc(n)}var Ps=null;function zc(n){if(Ps=null,n=Me(n),n!==null){var e=A(n);if(e===null)n=null;else{var t=e.tag;if(t===13){if(n=D(e),n!==null)return n;n=null}else if(t===31){if(n=L(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null)}}return Ps=n,null}function ip(n){switch(n){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Nr()){case Ar:return 2;case Nl:return 8;case At:case m:return 32;case C:return 268435456;default:return 32}default:return 32}}var Bc=!1,Ia=null,Qa=null,Xa=null,vr=new Map,br=new Map,Ja=[],Mv="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function lp(n,e){switch(n){case"focusin":case"focusout":Ia=null;break;case"dragenter":case"dragleave":Qa=null;break;case"mouseover":case"mouseout":Xa=null;break;case"pointerover":case"pointerout":vr.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":br.delete(e.pointerId)}}function yr(n,e,t,a,i,l){return n===null||n.nativeEvent!==l?(n={blockedOn:e,domEventName:t,eventSystemFlags:a,nativeEvent:l,targetContainers:[i]},e!==null&&(e=$t(e),e!==null&&tp(e)),n):(n.eventSystemFlags|=a,e=n.targetContainers,i!==null&&e.indexOf(i)===-1&&e.push(i),n)}function Cv(n,e,t,a,i){switch(e){case"focusin":return Ia=yr(Ia,n,e,t,a,i),!0;case"dragenter":return Qa=yr(Qa,n,e,t,a,i),!0;case"mouseover":return Xa=yr(Xa,n,e,t,a,i),!0;case"pointerover":var l=i.pointerId;return vr.set(l,yr(vr.get(l)||null,n,e,t,a,i)),!0;case"gotpointercapture":return l=i.pointerId,br.set(l,yr(br.get(l)||null,n,e,t,a,i)),!0}return!1}function rp(n){var e=Me(n.target);if(e!==null){var t=A(e);if(t!==null){if(e=t.tag,e===13){if(e=D(t),e!==null){n.blockedOn=e,Dr(n.priority,function(){ap(t)});return}}else if(e===31){if(e=L(t),e!==null){n.blockedOn=e,Dr(n.priority,function(){ap(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Fs(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=jc(n.nativeEvent);if(t===null){t=n.nativeEvent;var a=new t.constructor(t.type,t);yo=a,t.target.dispatchEvent(a),yo=null}else return e=$t(t),e!==null&&tp(e),n.blockedOn=t,!1;e.shift()}return!0}function sp(n,e,t){Fs(n)&&t.delete(e)}function Dv(){Bc=!1,Ia!==null&&Fs(Ia)&&(Ia=null),Qa!==null&&Fs(Qa)&&(Qa=null),Xa!==null&&Fs(Xa)&&(Xa=null),vr.forEach(sp),br.forEach(sp)}function Ws(n,e){n.blockedOn===e&&(n.blockedOn=null,Bc||(Bc=!0,s.unstable_scheduleCallback(s.unstable_NormalPriority,Dv)))}var $s=null;function op(n){$s!==n&&($s=n,s.unstable_scheduleCallback(s.unstable_NormalPriority,function(){$s===n&&($s=null);for(var e=0;e<n.length;e+=3){var t=n[e],a=n[e+1],i=n[e+2];if(typeof a!="function"){if(zc(a||t)===null)continue;break}var l=$t(t);l!==null&&(n.splice(e,3),e-=3,bu(l,{pending:!0,data:i,method:t.method,action:a},a,i))}}))}function pl(n){function e(h){return Ws(h,n)}Ia!==null&&Ws(Ia,n),Qa!==null&&Ws(Qa,n),Xa!==null&&Ws(Xa,n),vr.forEach(e),br.forEach(e);for(var t=0;t<Ja.length;t++){var a=Ja[t];a.blockedOn===n&&(a.blockedOn=null)}for(;0<Ja.length&&(t=Ja[0],t.blockedOn===null);)rp(t),t.blockedOn===null&&Ja.shift();if(t=(n.ownerDocument||n).$$reactFormReplay,t!=null)for(a=0;a<t.length;a+=3){var i=t[a],l=t[a+1],r=i[z]||null;if(typeof l=="function")r||op(t);else if(r){var o=null;if(l&&l.hasAttribute("formAction")){if(i=l,r=l[z]||null)o=r.formAction;else if(zc(i)!==null)continue}else o=r.action;typeof o=="function"?t[a+1]=o:(t.splice(a,3),a-=3),op(t)}}}function up(){function n(l){l.canIntercept&&l.info==="react-transition"&&l.intercept({handler:function(){return new Promise(function(r){return i=r})},focusReset:"manual",scroll:"manual"})}function e(){i!==null&&(i(),i=null),a||setTimeout(t,20)}function t(){if(!a&&!navigation.transition){var l=navigation.currentEntry;l&&l.url!=null&&navigation.navigate(l.url,{state:l.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,i=null;return navigation.addEventListener("navigate",n),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(t,100),function(){a=!0,navigation.removeEventListener("navigate",n),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),i!==null&&(i(),i=null)}}}function qc(n){this._internalRoot=n}no.prototype.render=qc.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(c(409));var t=e.current,a=ht();np(t,a,n,e,null,null)},no.prototype.unmount=qc.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;np(n.current,2,null,n,null,null),qs(),e[tn]=null}};function no(n){this._internalRoot=n}no.prototype.unstable_scheduleHydration=function(n){if(n){var e=Cr();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Ja.length&&e!==0&&e<Ja[t].priority;t++);Ja.splice(t,0,n),t===0&&rp(n)}};var cp=f.version;if(cp!=="19.3.1")throw Error(c(527,cp,"19.3.1"));cn.findDOMNode=function(n){var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(c(188)):(n=Object.keys(n).join(","),Error(c(268,n)));return n=U(e),n=n!==null?j(n):null,n=n===null?null:n.stateNode,n};var Rv={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:nn,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var eo=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!eo.isDisabled&&eo.supportsFiber)try{ee=eo.inject(Rv),Bn=eo}catch{}}return Sr.createRoot=function(n,e){if(!T(n))throw Error(c(299));var t=!1,a="",i=$f,l=nh,r=eh;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(a=e.identifierPrefix),e.onUncaughtError!==void 0&&(i=e.onUncaughtError),e.onCaughtError!==void 0&&(l=e.onCaughtError),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Wm(n,1,!1,null,null,t,a,null,i,l,r,up),n[tn]=e.current,mc(n),new qc(e)},Sr.hydrateRoot=function(n,e,t){if(!T(n))throw Error(c(299));var a=!1,i="",l=$f,r=nh,o=eh,h=null;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(l=t.onUncaughtError),t.onCaughtError!==void 0&&(r=t.onCaughtError),t.onRecoverableError!==void 0&&(o=t.onRecoverableError),t.formState!==void 0&&(h=t.formState)),e=Wm(n,1,!0,e,t??null,a,i,h,l,r,o,up),e.context=$m(null),t=e.current,a=ht(),a=Ai(a),i=Da(a),i.callback=null,Ra(t,i,a),t=a,e.current.lanes=t,ei(e,t),Zt(e),n[tn]=e.current,mc(n),new no(e)},Sr.version="19.3.1",Sr}var _p;function Kv(){if(_p)return Hc.exports;_p=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(f){console.error(f)}}return s(),Hc.exports=Yv(),Hc.exports}var Gv=Kv();const Vv=_l(Gv);var B=ad();const uo=_l(B),id=["python","javascript","java","cpp"];function Iv(){try{const s=localStorage.getItem("selectedLanguage");return s&&id.includes(s)?s:"python"}catch{return"python"}}const Gp=B.createContext(void 0),Qv=({children:s})=>{const[f,d]=B.useState(Iv);return B.useEffect(()=>{try{localStorage.setItem("selectedLanguage",f)}catch{}},[f]),u.jsx(Gp.Provider,{value:{selectedLanguage:f,setSelectedLanguage:d},children:s})};function Vp(){const s=B.useContext(Gp);if(s===void 0)throw new Error("useLanguage must be used within a LanguageProvider");return s}const Ip=B.createContext(void 0);function Xv({children:s}){const[f,d]=B.useState(!1),c=()=>d(!0),T=()=>d(!1),A=()=>d(!f);return u.jsx(Ip.Provider,{value:{isSidebarOpen:f,showSidebar:c,hideSidebar:T,toggleSidebar:A},children:s})}function ld(){const s=B.useContext(Ip);if(s===void 0)throw new Error("useSidebar must be used within SidebarProvider");return s}const Qp=B.createContext(void 0);function Jv({children:s}){const[f,d]=B.useState("finder");return u.jsx(Qp.Provider,{value:{view:f,setView:d},children:s})}function fo(){const s=B.useContext(Qp);if(s===void 0)throw new Error("useView must be used within ViewProvider");return s}const Zv="_topbar_1gvoe_1",Pv="_container_1gvoe_17",Fv="_leading_1gvoe_50",Wv="_visuallyHidden_1gvoe_60",$v="_wordmark_1gvoe_72",n0="_title_1gvoe_89",e0="_segmented_1gvoe_128",t0="_segment_1gvoe_128",a0="_tools_1gvoe_204",i0="_select_1gvoe_222",l0="_selectChevron_1gvoe_266",r0="_iconLink_1gvoe_282",s0="_hamburger_1gvoe_311",o0="_inactive_1gvoe_321",u0="_hamburgerIcon_1gvoe_331",c0="_hamburgerTop_1gvoe_341",d0="_open_1gvoe_344",f0="_hamburgerMiddle_1gvoe_348",h0="_hamburgerBottom_1gvoe_355",de={topbar:Zv,container:Pv,leading:Fv,visuallyHidden:Wv,wordmark:$v,title:n0,segmented:e0,segment:t0,tools:a0,select:i0,selectChevron:l0,iconLink:r0,hamburger:s0,inactive:o0,hamburgerIcon:u0,hamburgerTop:c0,open:d0,hamburgerMiddle:f0,hamburgerBottom:h0};function Hn(...s){let f="";for(const d of s)if(d){if(typeof d=="string"||typeof d=="number")f+=(f&&" ")+d;else if(Array.isArray(d)){const c=Hn(...d);c&&(f+=(f&&" ")+c)}else if(typeof d=="object")for(const c in d)d[c]&&(f+=(f&&" ")+c)}return f}function rd(){const s=document.documentElement,f=getComputedStyle(s).getPropertyValue("--navbar-height");return parseFloat(f)||76}function ho(s,f=0){const d=document.querySelector(s);if(!d)return;const c=d.getBoundingClientRect().top+window.scrollY,T=window.matchMedia("(prefers-reduced-motion: reduce)").matches;window.scrollTo({top:Math.max(0,c-f),behavior:T?"auto":"smooth"})}const m0=2,p0=2e3;let ed=0;function sd(){cancelAnimationFrame(ed)}function g0(s,f){sd();const d=performance.now();let c=-1,T=0;const A=()=>{const D=document.querySelector(s);if(D){const q=D.getBoundingClientRect().top+window.scrollY;T=q===c?T+1:0,c=q}const L=performance.now()-d>p0;if(T>=m0||L){ho(s,f);return}ed=requestAnimationFrame(A)};ed=requestAnimationFrame(A)}const v0="modulepreload",b0=function(s){return"/leetcode-pattern-drill/"+s},Sp={},Er=function(f,d,c){let T=Promise.resolve();if(d&&d.length>0){let q=function(U){return Promise.all(U.map(j=>Promise.resolve(j).then(v=>({status:"fulfilled",value:v}),v=>({status:"rejected",reason:v}))))};document.getElementsByTagName("link");const D=document.querySelector("meta[property=csp-nonce]"),L=D?.nonce||D?.getAttribute("nonce");T=q(d.map(U=>{if(U=b0(U),U in Sp)return;Sp[U]=!0;const j=U.endsWith(".css"),v=j?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${U}"]${v}`))return;const x=document.createElement("link");if(x.rel=j?"stylesheet":v0,j||(x.as="script"),x.crossOrigin="",x.href=U,L&&x.setAttribute("nonce",L),document.head.appendChild(x),j)return new Promise((H,Y)=>{x.addEventListener("load",H),x.addEventListener("error",()=>Y(new Error(`Unable to preload CSS for ${U}`)))})}))}function A(D){const L=new Event("vite:preloadError",{cancelable:!0});if(L.payload=D,window.dispatchEvent(L),!L.defaultPrevented)throw D}return T.then(D=>{for(const L of D||[])L.status==="rejected"&&A(L.reason);return f().catch(A)})},y0="_button_1ebwq_1",_0={button:y0},S0="dyslexic-font";function wp(){Er(()=>Promise.resolve({}),__vite__mapDeps([0])),Er(()=>Promise.resolve({}),__vite__mapDeps([1]))}function w0(){const[s,f]=B.useState(!1);B.useEffect(()=>{const c=document.documentElement.getAttribute("data-font")==="dyslexic";c&&wp(),f(c)},[]);const d=()=>{const c=!s;f(c),c?(wp(),document.documentElement.setAttribute("data-font","dyslexic")):document.documentElement.removeAttribute("data-font"),document.documentElement.dispatchEvent(new Event("fontChange"));try{localStorage.setItem(S0,c?"1":"0")}catch{}};return u.jsx("button",{type:"button",className:_0.button,"aria-pressed":s,"aria-label":"OpenDyslexic font",title:"Use the OpenDyslexic font",onClick:d,children:"Aa"})}const T0="_container_1j9je_1",E0="_input_1j9je_7",O0="_label_1j9je_18",x0="_indicator_1j9je_41",N0="_sun_1j9je_65",A0="_moon_1j9je_72",gl={container:T0,input:E0,label:O0,indicator:x0,sun:N0,moon:A0},k0="theme";function Tp(){document.documentElement.dispatchEvent(new Event("themeChange"))}function M0(){const[s,f]=B.useState("dark");B.useEffect(()=>{const c=document.documentElement.getAttribute("data-theme")==="light"?"light":"dark";f(c),Tp()},[]);const d=()=>{const c=s==="light"?"dark":"light";f(c),document.documentElement.setAttribute("data-theme",c);try{localStorage.setItem(k0,c)}catch{}Tp()};return u.jsxs("div",{className:gl.container,children:[u.jsx("input",{className:gl.input,"aria-label":"Light theme",role:"switch",id:"theme-switch",type:"checkbox",checked:s==="light",onChange:d}),u.jsx("label",{className:gl.label,htmlFor:"theme-switch",title:"Toggle light theme",children:u.jsxs("span",{className:gl.indicator,children:[u.jsx("svg",{className:gl.moon,viewBox:"0 0 16 16","aria-hidden":"true",children:u.jsx("path",{d:"M13 9.5A5.5 5.5 0 0 1 6.5 3a5.5 5.5 0 1 0 6.5 6.5Z"})}),u.jsxs("svg",{className:gl.sun,viewBox:"0 0 16 16","aria-hidden":"true",children:[u.jsx("circle",{cx:"8",cy:"8",r:"2.75"}),u.jsx("path",{d:"M8 1.5v1.75M8 12.75v1.75M1.5 8h1.75M12.75 8h1.75M3.4 3.4l1.25 1.25M11.35 11.35l1.25 1.25M3.4 12.6l1.25-1.25M11.35 4.65l1.25-1.25"})]})]})})]})}function C0(){return u.jsx("svg",{viewBox:"0 0 128 128",children:u.jsxs("g",{fill:"var(--svg-github-fill)",children:[u.jsx("path",{clipRule:"evenodd",fillRule:"evenodd",d:"M64 5.103c-33.347 0-60.388 27.035-60.388 60.388 0 26.682 17.303 49.317 41.297 57.303 3.017.56 4.125-1.31 4.125-2.905 0-1.44-.056-6.197-.082-11.243-16.8 3.653-20.345-7.125-20.345-7.125-2.747-6.98-6.705-8.836-6.705-8.836-5.48-3.748.413-3.67.413-3.67 6.063.425 9.257 6.223 9.257 6.223 5.386 9.23 14.127 6.562 17.573 5.02.542-3.903 2.107-6.568 3.834-8.076-13.413-1.525-27.514-6.704-27.514-29.843 0-6.593 2.36-11.98 6.223-16.21-.628-1.52-2.695-7.662.584-15.98 0 0 5.07-1.623 16.61 6.19C53.7 35 58.867 34.327 64 34.304c5.13.023 10.3.694 15.127 2.033 11.526-7.813 16.59-6.19 16.59-6.19 3.287 8.317 1.22 14.46.593 15.98 3.872 4.23 6.215 9.617 6.215 16.21 0 23.194-14.127 28.3-27.574 29.796 2.167 1.874 4.097 5.55 4.097 11.183 0 8.08-.07 14.583-.07 16.572 0 1.607 1.088 3.49 4.148 2.897 23.98-7.994 41.263-30.622 41.263-57.294C124.388 32.14 97.35 5.104 64 5.104z"}),u.jsx("path",{d:"M26.484 91.806c-.133.3-.605.39-1.035.185-.44-.196-.685-.605-.543-.906.13-.31.603-.395 1.04-.188.44.197.69.61.537.91zm2.446 2.729c-.287.267-.85.143-1.232-.28-.396-.42-.47-.983-.177-1.254.298-.266.844-.14 1.24.28.394.426.472.984.17 1.255zm2.382 3.477c-.37.258-.976.017-1.35-.52-.37-.538-.37-1.183.01-1.44.373-.258.97-.025 1.35.507.368.545.368 1.19-.01 1.452zm3.261 3.361c-.33.365-1.036.267-1.552-.23-.527-.487-.674-1.18-.343-1.544.336-.366 1.045-.264 1.564.23.527.486.686 1.18.333 1.543zm4.5 1.951c-.147.473-.825.688-1.51.486-.683-.207-1.13-.76-.99-1.238.14-.477.823-.7 1.512-.485.683.206 1.13.756.988 1.237m4.943.361c.017.498-.563.91-1.28.92-.723.017-1.308-.387-1.315-.877 0-.503.568-.91 1.29-.924.717-.013 1.306.387 1.306.88zm4.598-.782c.086.485-.413.984-1.126 1.117-.7.13-1.35-.172-1.44-.653-.086-.498.422-.997 1.122-1.126.714-.123 1.354.17 1.444.663zm0 0"})]})})}const D0=[{id:"finder",label:"Pattern Finder"},{id:"pareto",label:"Pareto Set"},{id:"cheatsheet",label:"Reference"}],R0={python:"Python",javascript:"JavaScript",java:"Java",cpp:"C++"};function L0({forwardedRef:s}){const f=B.useRef(null),{isSidebarOpen:d,showSidebar:c,hideSidebar:T,toggleSidebar:A}=ld(),{view:D,setView:L}=fo(),{selectedLanguage:q,setSelectedLanguage:U}=Vp();B.useLayoutEffect(()=>{if(!f.current)return;const Y=new ResizeObserver(X=>{for(const $ of X){const bn=$.borderBoxSize[0].blockSize;document.documentElement.style.setProperty("--topbar-height",`${bn}px`)}});return Y.observe(f.current),()=>Y.disconnect()},[]);const j=Y=>{Y.preventDefault(),window.history.replaceState({},"",window.location.pathname),ho("main",rd()-2)},v=()=>A(),x=Y=>{Y!==D&&(sd(),L(Y),Y==="finder"?T():window.matchMedia("(max-width: 768px)").matches||c(),window.scrollTo({top:0}))},H=Y=>{U(Y.target.value)};return u.jsx("header",{ref:f,className:de.topbar,children:u.jsxs("div",{className:de.container,children:[u.jsxs("div",{className:de.leading,children:[u.jsxs("button",{ref:s,type:"button",className:Hn(de.hamburger,D==="finder"&&de.inactive),onClick:v,"aria-label":d?"Hide sections":"Show sections","aria-expanded":d,"aria-controls":"sidebar-sections",children:[u.jsx("span",{className:Hn(de.hamburgerIcon,de.hamburgerTop,d&&de.open)}),u.jsx("span",{className:Hn(de.hamburgerIcon,de.hamburgerMiddle,d&&de.open)}),u.jsx("span",{className:Hn(de.hamburgerIcon,de.hamburgerBottom,d&&de.open)})]}),u.jsx("div",{className:de.segmented,role:"group","aria-label":"View",children:D0.map(({id:Y,label:X})=>u.jsx("button",{type:"button",className:de.segment,"aria-pressed":D===Y,onClick:()=>x(Y),children:X},Y))})]}),u.jsx("a",{href:"/leetcode-pattern-drill/",className:de.wordmark,onClick:j,children:u.jsx("h1",{className:de.title,children:"Pattern Drill"})}),u.jsxs("div",{className:de.tools,children:[u.jsxs("label",{className:de.select,children:[u.jsx("span",{className:de.visuallyHidden,children:"Template language"}),u.jsx("select",{value:q,onChange:H,children:id.map(Y=>u.jsx("option",{value:Y,children:R0[Y]},Y))}),u.jsx("svg",{className:de.selectChevron,viewBox:"0 0 12 12","aria-hidden":"true",children:u.jsx("path",{d:"M2.5 4.5 6 8l3.5-3.5"})})]}),u.jsx(w0,{}),u.jsx(M0,{}),u.jsx("a",{href:"https://github.com/Tyler-Reagan/leetcode-pattern-drill","aria-label":"GitHub source",className:de.iconLink,target:"_blank",rel:"noopener noreferrer",children:u.jsx(C0,{})})]})]})})}const j0="_sidebar_u19dm_1",z0="_exit_u19dm_17",B0="_hide_u19dm_20",q0="_heading_u19dm_29",U0="_scrollContainer_u19dm_41",wr={sidebar:j0,exit:z0,hide:B0,heading:q0,scrollContainer:U0};var to={},Ep;function H0(){if(Ep)return to;Ep=1,to.match=A,to.parse=D;var s=/(?:(only|not)?\s*([^\s\(\)]+)(?:\s*and)?\s*)?(.+)?/i,f=/\(\s*([^\s\:\)]+)\s*(?:\:\s*([^\s\)]+))?\s*\)/,d=/^(?:(min|max)-)?(.+)/,c=/(em|rem|px|cm|mm|in|pt|pc)?$/,T=/(dpi|dpcm|dppx)?$/;function A(j,v){return D(j).some(function(x){var H=x.inverse,Y=x.type==="all"||v.type===x.type;if(Y&&H||!(Y||H))return!1;var X=x.expressions.every(function($){var bn=$.feature,hn=$.modifier,fn=$.value,On=v[bn];if(!On)return!1;switch(bn){case"orientation":case"scan":return On.toLowerCase()===fn.toLowerCase();case"width":case"height":case"device-width":case"device-height":fn=U(fn),On=U(On);break;case"resolution":fn=q(fn),On=q(On);break;case"aspect-ratio":case"device-aspect-ratio":case"device-pixel-ratio":fn=L(fn),On=L(On);break;case"grid":case"color":case"color-index":case"monochrome":fn=parseInt(fn,10)||1,On=parseInt(On,10)||0;break}switch(hn){case"min":return On>=fn;case"max":return On<=fn;default:return On===fn}});return X&&!H||!X&&H})}function D(j){return j.split(",").map(function(v){v=v.trim();var x=v.match(s),H=x[1],Y=x[2],X=x[3]||"",$={};return $.inverse=!!H&&H.toLowerCase()==="not",$.type=Y?Y.toLowerCase():"all",X=X.match(/\([^\)]+\)/g)||[],$.expressions=X.map(function(bn){var hn=bn.match(f),fn=hn[1].toLowerCase().match(d);return{modifier:fn[1],feature:fn[2],value:hn[2]}}),$})}function L(j){var v=Number(j),x;return v||(x=j.match(/^(\d+)\s*\/\s*(\d+)$/),v=x[1]/x[2]),v}function q(j){var v=parseFloat(j),x=String(j).match(T)[1];switch(x){case"dpcm":return v/2.54;case"dppx":return v*96;default:return v}}function U(j){var v=parseFloat(j),x=String(j).match(c)[1];switch(x){case"em":return v*16;case"rem":return v*16;case"cm":return v*96/2.54;case"mm":return v*96/2.54/10;case"in":return v*96;case"pt":return v*72;case"pc":return v*72/12;default:return v}}return to}var Ic,Op;function Y0(){if(Op)return Ic;Op=1;var s=H0().match,f=typeof window<"u"?window.matchMedia:null;function d(T,A,D){var L=this,q;f&&!D&&(q=f.call(window,T)),q?(this.matches=q.matches,this.media=q.media,q.addListener(v)):(this.matches=s(T,A),this.media=T),this.addListener=U,this.removeListener=j,this.dispose=x;function U(H){q&&q.addListener(H)}function j(H){q&&q.removeListener(H)}function v(H){L.matches=H.matches,L.media=H.media}function x(){q&&q.removeListener(v)}}function c(T,A,D){return new d(T,A,D)}return Ic=c,Ic}var K0=Y0();const G0=_l(K0);var V0=/[A-Z]/g,I0=/^ms-/,Qc={};function Q0(s){return"-"+s.toLowerCase()}function Xp(s){if(Qc.hasOwnProperty(s))return Qc[s];var f=s.replace(V0,Q0);return Qc[s]=I0.test(f)?"-"+f:f}function X0(s,f){if(s===f)return!0;if(!s||!f)return!1;const d=Object.keys(s),c=Object.keys(f),T=d.length;if(c.length!==T)return!1;for(let A=0;A<T;A++){const D=d[A];if(s[D]!==f[D]||!Object.prototype.hasOwnProperty.call(f,D))return!1}return!0}var Xc={exports:{}},Jc,xp;function J0(){if(xp)return Jc;xp=1;var s="SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";return Jc=s,Jc}var Zc,Np;function Z0(){if(Np)return Zc;Np=1;var s=J0();function f(){}function d(){}return d.resetWarningCache=f,Zc=function(){function c(D,L,q,U,j,v){if(v!==s){var x=new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");throw x.name="Invariant Violation",x}}c.isRequired=c;function T(){return c}var A={array:c,bigint:c,bool:c,func:c,number:c,object:c,string:c,symbol:c,any:c,arrayOf:T,element:c,elementType:c,instanceOf:T,node:c,objectOf:T,oneOf:T,oneOfType:T,shape:T,exact:T,checkPropTypes:d,resetWarningCache:f};return A.PropTypes=A,A},Zc}var Ap;function P0(){return Ap||(Ap=1,Xc.exports=Z0()()),Xc.exports}var F0=P0();const In=_l(F0),Ze=In.oneOfType([In.string,In.number]),Jp={all:In.bool,grid:In.bool,aural:In.bool,braille:In.bool,handheld:In.bool,print:In.bool,projection:In.bool,screen:In.bool,tty:In.bool,tv:In.bool,embossed:In.bool},W0={orientation:In.oneOf(["portrait","landscape"]),scan:In.oneOf(["progressive","interlace"]),aspectRatio:In.string,deviceAspectRatio:In.string,height:Ze,deviceHeight:Ze,width:Ze,deviceWidth:Ze,color:In.bool,colorIndex:In.bool,monochrome:In.bool,resolution:Ze,type:Object.keys(Jp)},{type:aO,...$0}=W0,nb={minAspectRatio:In.string,maxAspectRatio:In.string,minDeviceAspectRatio:In.string,maxDeviceAspectRatio:In.string,minHeight:Ze,maxHeight:Ze,minDeviceHeight:Ze,maxDeviceHeight:Ze,minWidth:Ze,maxWidth:Ze,minDeviceWidth:Ze,maxDeviceWidth:Ze,minColor:In.number,maxColor:In.number,minColorIndex:In.number,maxColorIndex:In.number,minMonochrome:In.number,maxMonochrome:In.number,minResolution:Ze,maxResolution:Ze,...$0},eb={...Jp,...nb};var tb={all:eb};const ab=s=>`not ${s}`,ib=(s,f)=>{const d=Xp(s);return typeof f=="number"&&(f=`${f}px`),f===!0?d:f===!1?ab(d):`(${d}: ${f})`},lb=s=>s.join(" and "),rb=s=>{const f=[];return Object.keys(tb.all).forEach(d=>{const c=s[d];c!=null&&f.push(ib(d,c))}),lb(f)},sb=B.createContext(void 0),ob=s=>s.query||rb(s),kp=s=>s?Object.keys(s).reduce((d,c)=>(d[Xp(c)]=s[c],d),{}):void 0,Zp=()=>{const s=B.useRef(!1);return B.useEffect(()=>{s.current=!0},[]),s.current},ub=s=>{const f=B.useContext(sb),d=()=>kp(s)||kp(f),[c,T]=B.useState(d);return B.useEffect(()=>{const A=d();X0(c,A)||T(A)},[s,f]),c},cb=s=>{const f=()=>ob(s),[d,c]=B.useState(f);return B.useEffect(()=>{const T=f();d!==T&&c(T)},[s]),d},db=(s,f)=>{const d=()=>G0(s,f||{},!!f),[c,T]=B.useState(d),A=Zp();return B.useEffect(()=>{if(A){const D=d();return T(D),()=>{D&&D.dispose()}}},[s,f]),c},fb=s=>{const[f,d]=B.useState(s.matches);return B.useEffect(()=>{const c=T=>{d(T.matches)};return s.addListener(c),d(s.matches),()=>{s.removeListener(c)}},[s]),f},Pp=(s,f,d)=>{const c=ub(f),T=cb(s);if(!T)throw new Error("Invalid or missing MediaQuery!");const A=db(T,c),D=fb(A),L=Zp();return B.useEffect(()=>{L&&d&&d(D)},[D]),B.useEffect(()=>()=>{A&&A.dispose()},[]),D};function Fp(s,f){B.useEffect(()=>{const d=c=>{const T=c.target;(Array.isArray(s)?s:[s]).every(L=>L.current&&!L.current.contains(T))&&f()};return document.addEventListener("mousedown",d),()=>document.removeEventListener("mousedown",d)},[s,f])}const hb="_accordion_mpgt4_1",mb="_button_mpgt4_7",pb="_open_mpgt4_42",gb="_leaf_mpgt4_46",vb="_hint_mpgt4_51",bb="_content_mpgt4_64",Fa={accordion:hb,button:mb,open:pb,leaf:gb,hint:vb,content:bb};function yb(s){const f=parseFloat(s);return!isNaN(f)&&isFinite(f)}function Mp(s){return typeof s=="string"&&s[s.length-1]==="%"&&yb(s.substring(0,s.length-1))}function Pc(s,f,d){f===0&&!d&&s?.style&&s?.children.length>0&&(s.style.display="none")}function _b(s,f){f===0&&s?.style&&(s.style.display="")}const Sb={animating:"rah-animating",animatingUp:"rah-animating--up",animatingDown:"rah-animating--down",animatingToHeightZero:"rah-animating--to-height-zero",animatingToHeightAuto:"rah-animating--to-height-auto",animatingToHeightSpecific:"rah-animating--to-height-specific",static:"rah-static",staticHeightZero:"rah-static--height-zero",staticHeightAuto:"rah-static--height-auto",staticHeightSpecific:"rah-static--height-specific"};function Cp(s,f){return[s.static,f===0&&s.staticHeightZero,typeof f=="number"&&f>0?s.staticHeightSpecific:null,f==="auto"&&s.staticHeightAuto].filter(d=>d).join(" ")}const wb=["animateOpacity","animationStateClasses","applyInlineTransitions","children","className","contentClassName","contentRef","delay","duration","easing","height","onHeightAnimationEnd","onHeightAnimationStart","style","disableDisplayNone"],Tb=uo.forwardRef((s,f)=>{const{animateOpacity:d=!1,animationStateClasses:c={},applyInlineTransitions:T=!0,children:A,className:D="",contentClassName:L,delay:q=0,disableDisplayNone:U=!1,duration:j=500,easing:v="ease",height:x,onHeightAnimationEnd:H,onHeightAnimationStart:Y,style:X,contentRef:$}=s,bn={...s};wb.forEach(R=>{delete bn[R]});const hn=B.useRef(x),fn=B.useRef(null),On=B.useRef(void 0),Yn=B.useRef(void 0),zn=B.useRef({...Sb,...c}),rn=typeof window<"u",pn=B.useRef(rn&&window.matchMedia?window.matchMedia("(prefers-reduced-motion)").matches:!1),xn=pn.current?0:q,_n=pn.current?0:j;let Xn=x,se="visible";typeof x=="number"?(Xn=x<0?0:x,se="hidden"):Mp(Xn)&&(Xn=x==="0%"?0:x,se="hidden");const[Ke,Oe]=B.useState(Xn),[oe,K]=B.useState(se),[on,J]=B.useState(!1),[kn,Sn]=B.useState(Cp(zn.current,x));B.useEffect(()=>{Pc(fn.current,Ke,U)},[]),B.useEffect(()=>{if(x!==hn.current&&fn.current){_b(fn.current,hn.current),fn.current.style.overflow="hidden";const R=fn.current.offsetHeight;fn.current.style.overflow="";const ln=_n+xn;let Z,un,Cn="hidden",Nn;const nn=hn.current==="auto";typeof x=="number"?(Z=x<0?0:x,un=Z):Mp(x)?(Z=x==="0%"?0:x,un=Z):(Z=R,un="auto",Cn=void 0),nn&&(un=Z,Z=R);const cn=[zn.current.animating,(hn.current==="auto"||x<hn.current)&&zn.current.animatingUp,(x==="auto"||x>hn.current)&&zn.current.animatingDown,un===0&&zn.current.animatingToHeightZero,un==="auto"&&zn.current.animatingToHeightAuto,typeof un=="number"&&un>0?zn.current.animatingToHeightSpecific:null].filter(Wa=>Wa).join(" "),Pe=Cp(zn.current,un);Oe(Z),K("hidden"),J(!nn),Sn(cn),clearTimeout(Yn.current),clearTimeout(On.current),nn?(Nn=!0,Yn.current=setTimeout(()=>{Oe(un),K(Cn),J(Nn),Y?.(un),On.current=setTimeout(()=>{J(!1),Sn(Pe),Pc(fn.current,un,U),H?.(un)},ln)},50)):(Y?.(Z),Yn.current=setTimeout(()=>{Oe(un),K(Cn),J(!1),Sn(Pe),x!=="auto"&&Pc(fn.current,Z,U),H?.(Z)},ln))}return hn.current=Xn,()=>{clearTimeout(Yn.current),clearTimeout(On.current)}},[x]);const re={...X,height:Ke,overflow:oe||X?.overflow};on&&T&&(re.transition=`height ${_n}ms ${v} ${xn}ms`,X?.transition&&(re.transition=`${X.transition}, ${re.transition}`),re.WebkitTransition=re.transition);const pe={};d&&(pe.transition=`opacity ${_n}ms ${v} ${xn}ms`,pe.WebkitTransition=pe.transition,Ke===0&&(pe.opacity=0));const g=typeof bn["aria-hidden"]<"u"?bn["aria-hidden"]:x===0;return uo.createElement("div",{...bn,"aria-hidden":g,className:`${kn} ${D}`,style:re,ref:f},uo.createElement("div",{className:L,style:pe,ref:R=>{fn.current=R,$&&($.current=R)}},A))});function Eb(){return u.jsx("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"black",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:u.jsx("polyline",{points:"6 9 12 15 18 9"})})}const co="pd-nav-link";function Wp(s,f){const{view:d,setView:c}=fo(),[T,A]=B.useState(()=>window.location.hash);return B.useEffect(()=>{const q=()=>A(window.location.hash);return window.addEventListener(co,q),window.addEventListener("hashchange",q),()=>{window.removeEventListener(co,q),window.removeEventListener("hashchange",q)}},[]),{isCurrent:d!=="finder"&&T===s,onClick:q=>{q.preventDefault(),window.history.replaceState({},"",s),window.dispatchEvent(new Event(co)),f?.(),sd();const U=rd()-2;d==="finder"?(c("cheatsheet"),g0(s,U)):ho(s,U)}}}function Ob({title:s,children:f}){const[d,c]=B.useState(!1),T=d?"auto":0,A=Hn(Fa.button,d&&Fa.open),D=()=>c(!d);return u.jsxs("div",{className:Fa.accordion,children:[u.jsxs("button",{type:"button",className:A,onClick:D,"aria-expanded":d,children:[u.jsx("span",{children:s}),u.jsx(Eb,{})]}),u.jsx(Tb,{animateOpacity:!0,height:T,duration:400,children:u.jsx("div",{className:Fa.content,children:f})})]})}function xb({href:s,title:f,hint:d}){const{isCurrent:c,onClick:T}=Wp(s);return u.jsx("div",{className:Fa.accordion,children:u.jsxs("a",{href:s,"data-toc-link":!0,className:Hn(Fa.button,Fa.leaf),"aria-current":c?"location":void 0,"aria-keyshortcuts":d,onClick:T,children:[u.jsx("span",{children:f}),d&&u.jsx("span",{className:Fa.hint,"aria-hidden":"true",children:d})]})})}const Nb="_linkWrapper_lvxoz_1",Ab="_link_lvxoz_1",Dp={linkWrapper:Nb,link:Ab},kb="_tooltip_cgi4r_1",Mb="_exit_cgi4r_15",Cb="_text_cgi4r_28",Fc={tooltip:kb,exit:Mb,text:Cb};var Db=Kp();const Rb=_l(Db);function Lb({anchorRef:s,content:f,showTooltip:d}){const c=B.useRef(null),[T,A]=B.useState(null),[D,L]=B.useState(!1),q=Hn(Fc.tooltip,!d&&Fc.exit),U=()=>L(!1),j=()=>{d||L(!0)};return B.useEffect(()=>{if(!d||!s.current)return;const v=s.current.getBoundingClientRect(),x=c.current?.offsetHeight??0,H=v.left+window.scrollX,Y=v.top+window.scrollY-x-4;A({top:Y,left:H})},[d]),(d||!D)&&s.current&&Rb.createPortal(u.jsx("div",{ref:c,className:q,style:T??{},onAnimationStart:U,onAnimationEnd:j,children:u.jsx("span",{className:Fc.text,children:f})}),document.body)}function jb({href:s,description:f}){const d=B.useRef(null),[c,T]=B.useState(!1),A=B.useRef(void 0),D=()=>{clearTimeout(A.current),T(!1)},{isCurrent:L,onClick:q}=Wp(s,D),U=()=>{clearTimeout(A.current),A.current=setTimeout(()=>T(!0),700)};return B.useEffect(()=>()=>clearTimeout(A.current),[]),u.jsxs("div",{className:Dp.linkWrapper,children:[u.jsx("a",{ref:d,href:s,className:Dp.link,onClick:q,"data-toc-link":!0,"aria-current":L?"location":void 0,"aria-description":f,onMouseEnter:U,onMouseLeave:D,children:f}),u.jsx(Lb,{anchorRef:d,content:f,showTooltip:c})]})}function zb({entries:s}){return u.jsx(u.Fragment,{children:s.map(f=>f.links?u.jsx(Ob,{title:f.title,children:f.links.map(d=>u.jsx(jb,{href:d.href,description:d.label},d.href))},f.title):f.href?u.jsx(xb,{href:f.href,title:f.title,hint:f.hint},f.href):null)})}const Bb=[{title:"Big O",links:[{href:"#bigo-chart",label:"Time/Space Complexities"},{href:"#bigo-data-structure-operations-table",label:"Data Structure Operations"},{href:"#bigo-sorting-algorithms-table",label:"Sorting Algorithms"}]},{title:"Array",links:[{href:"#array-two-pointers-one-input",label:"two pointers: one input, opposite ends"},{href:"#array-two-pointers-two-inputs",label:"two pointers: two inputs, exhaust both"},{href:"#array-two-pointers-fast-slow-inplace",label:"two pointers: read/write in place"},{href:"#array-sliding-window",label:"sliding window"},{href:"#array-sliding-window-exactly-k",label:"sliding window: exactly K"},{href:"#array-prefix-sum",label:"prefix sum"},{href:"#array-string-building",label:"efficient string building"},{href:"#array-sort-first",label:"sort first, then scan (intervals)"}]},{title:"Hash Map",links:[{href:"#hashmap-find-number-of-subarrays",label:"find number of subarrays that fit an exact criteria"},{href:"#hashmap-sliding-window",label:"sliding window"},{href:"#hashmap-frequency",label:"hash map: frequency & complement lookup"}]},{title:"Linked List",links:[{href:"#linkedlist-fast-and-slow-pointer",label:"fast and slow pointer"},{href:"#linkedlist-reverse",label:"reverse linked list"},{href:"#linkedlist-merge-sorted",label:"merge two sorted lists"},{href:"#linkedlist-split-reverse-merge",label:"split, reverse second half, merge"}]},{title:"Stack",links:[{href:"#stack-matching",label:"stack: matching and saved state"},{href:"#stack-monotonic-increasing",label:"monotonic increasing stack"},{href:"#stack-monotonic-decreasing",label:"monotonic decreasing stack"}]},{title:"Queue",links:[{href:"#queue-monotonic-deque",label:"monotonic deque (sliding window max)"},{href:"#queue-design",label:"rolling queue (expire by window)"}]},{title:"Binary Tree",links:[{href:"#tree-dfs-recursive",label:"DFS (recursive)"},{href:"#tree-dfs-iterative",label:"DFS (iterative)"},{href:"#tree-bfs",label:"BFS"},{href:"#tree-bst-walk",label:"BST walk (search / insert / LCA)"}]},{title:"Graph",links:[{href:"#graph-dfs-recursive",label:"DFS (recursive)"},{href:"#graph-dfs-iterative",label:"DFS (iterative)"},{href:"#graph-bfs",label:"BFS"},{href:"#graph-multi-source-bfs",label:"Multi-source BFS"},{href:"#graph-dijkstra",label:"Dijkstra (shortest path)"},{href:"#graph-bellman-ford",label:"Bellman-Ford (shortest path)"},{href:"#graph-kahn",label:"Kahn (topological sort)"},{href:"#graph-kruskal",label:"Kruskal (mst)"},{href:"#graph-prim",label:"Prim (mst)"}]},{title:"Heap",links:[{href:"#heap-find-top-k-elements",label:"find top k elements with heap"},{href:"#heap-merge-k",label:"merge K sorted lists"},{href:"#heap-two-heaps",label:"two heaps (running median)"}]},{title:"Binary Search",links:[{href:"#binarysearch-binary-search",label:"binary search"},{href:"#binarysearch-duplicate-elements-left-insertion",label:"duplicate elements, left-most insertion point"},{href:"#binarysearch-duplicate-elements-right-insertion",label:"duplicate elements, right-most insertion point"},{href:"#binarysearch-greedy-minimum",label:"greedy (minimum)"},{href:"#binarysearch-greedy-maximum",label:"greedy (maximum)"}]},{title:"Backtracking",links:[{href:"#backtracking-backtracking",label:"backtracking"},{href:"#backtracking-pruning",label:"backtracking with pruning"}]},{title:"Dynamic Programming",links:[{href:"#dp-1d-variants",label:"1D DP variants"},{href:"#dp-top-down",label:"top-down DP"},{href:"#dp-bottom-up",label:"bottom-up DP"},{href:"#dp-kadane",label:"Kadane (max-sum subarray)"},{href:"#dp-unbounded-knapsack",label:"unbounded knapsack"},{href:"#dp-01-knapsack",label:"0/1 knapsack"},{href:"#dp-sequence-1d",label:"1D sequence DP (LIS)"},{href:"#dp-sequence-2d",label:"2D two-sequence DP (LCS)"}]},{title:"Greedy",links:[{href:"#greedy",label:"greedy (single-pass exchange)"}]},{title:"Bit Manipulation",links:[{href:"#bitmanipulation-test-kth-bit",label:"test kth bit"},{href:"#bitmanipulation-set-kth-bit",label:"set kth bit"},{href:"#bitmanipulation-clear-kth-bit",label:"clear kth bit"},{href:"#bitmanipulation-get-rightmost-bit",label:"get rightmost bit"},{href:"#bitmanipulation-count-set-bits",label:"count set bits"},{href:"#bitmanipulation-multiply-power-of-two",label:"multiply by 2^k"},{href:"#bitmanipulation-divide-power-of-two",label:"divide by 2^k"},{href:"#bitmanipulation-check-power-of-two",label:"check if number is power of 2"},{href:"#bitmanipulation-swap-variables",label:"swap two variables"}]},{title:"Matrix",links:[{href:"#matrix-create-copy",label:"create / copy"},{href:"#matrix-diagonals",label:"main / anti diagonals"},{href:"#matrix-rotate-transpose",label:"rotate / transpose"}]},{title:"Data Structures",links:[{href:"#ds-array",label:"array"},{href:"#ds-hash-map",label:"hashmap"},{href:"#ds-linked-list",label:"linked list"},{href:"#ds-doubly-linked-list",label:"doubly linked list"},{href:"#ds-binary-tree",label:"binary tree"},{href:"#ds-binary-search-tree",label:"binary search tree"},{href:"#ds-graph",label:"graph"},{href:"#ds-union-find",label:"union find"},{href:"#ds-union-find-optimized",label:"union find optimized"},{href:"#ds-trie",label:"trie"},{href:"#ds-lru-cache",label:"LRU cache (hash map + doubly linked list)"}]},{title:"Sorting Algorithms",links:[{href:"#sort-bubble",label:"bubble sort"},{href:"#sort-selection",label:"selection sort"},{href:"#sort-insertion",label:"insertion sort"},{href:"#sort-shell",label:"shell sort"},{href:"#sort-merge",label:"mergesort"},{href:"#sort-quick",label:"quicksort"},{href:"#sort-tim",label:"timsort"},{href:"#sort-heap",label:"heapsort"},{href:"#sort-counting",label:"counting sort"},{href:"#sort-bucket",label:"bucket sort"},{href:"#sort-radix",label:"radix sort"},{href:"#sort-cube",label:"cubesort"},{href:"#sort-bogo",label:"bogo sort"},{href:"#sort-pancake",label:"pancake sort"},{href:"#sort-sleep",label:"sleep sort"}]}],qb={E:"Easy",M:"Medium",H:"Hard"},Pt=([s,f,d,c,T,A])=>({n:s,lc:f,name:d,slug:c,difficulty:qb[T],ask:A}),Pa=[{id:"arrays-hashing",name:"Arrays & Hashing",why:"Trade memory for lookups. The first move on most problems.",problems:[[1,217,"Contains Duplicate","contains-duplicate","E","Does any value appear at least twice in the array?"],[2,242,"Valid Anagram","valid-anagram","E","Are two strings made of exactly the same letters?"],[3,1,"Two Sum","two-sum","E","Find the two numbers in an array that add up to a target."],[4,49,"Group Anagrams","group-anagrams","M","Group the strings that are anagrams of each other."],[5,347,"Top K Frequent Elements","top-k-frequent-elements","M","Return the k values that appear most often."],[6,36,"Valid Sudoku","valid-sudoku","M","Is a partly filled 9×9 board free of repeats in every row, column and box?"],[7,238,"Product of Array Except Self","product-of-array-except-self","M","For each index, the product of every other element, without division."],[8,128,"Longest Consecutive Sequence","longest-consecutive-sequence","M","Length of the longest run of consecutive integers, in O(n)."]].map(s=>Pt(s))},{id:"two-pointers",name:"Two Pointers",why:"Turn a nested loop into one pass from both ends.",problems:[[9,125,"Valid Palindrome","valid-palindrome","E","Is the string a palindrome, ignoring case and non-alphanumerics?"],[10,167,"Two Sum II - Input Array Is Sorted","two-sum-ii-input-array-is-sorted","M","Two Sum on a sorted array, using constant extra space."],[11,15,"3Sum","3sum","M","Find all unique triplets that sum to zero."],[12,11,"Container With Most Water","container-with-most-water","M","Pick two lines that, with the x-axis, hold the most water."]].map(s=>Pt(s))},{id:"sliding-window",name:"Sliding Window",why:"Grow right, shrink left, keep the window valid.",problems:[[13,121,"Best Time to Buy and Sell Stock","best-time-to-buy-and-sell-stock","E","Maximum profit from one buy followed by one sell."],[14,3,"Longest Substring Without Repeating Characters","longest-substring-without-repeating-characters","M","Length of the longest substring with no repeated characters."],[15,424,"Longest Repeating Character Replacement","longest-repeating-character-replacement","M","Longest substring that can become one repeated letter with at most k changes."]].map(s=>Pt(s))},{id:"stack",name:"Stack",why:"The most recent unresolved thing is the next one to resolve.",problems:[[16,20,"Valid Parentheses","valid-parentheses","E","Are all brackets closed in the right order?"],[17,155,"Min Stack","min-stack","M","Design a stack that returns its minimum in constant time."],[18,739,"Daily Temperatures","daily-temperatures","M","For each day, how many days until a warmer one?"]].map(s=>Pt(s))},{id:"binary-search",name:"Binary Search",why:"Discard half the space per step, even when the array is rotated.",problems:[[19,704,"Binary Search","binary-search","E","Find a target in a sorted array in O(log n)."],[20,153,"Find Minimum in Rotated Sorted Array","find-minimum-in-rotated-sorted-array","M","Find the smallest value in a sorted array rotated at an unknown point."],[21,33,"Search in Rotated Sorted Array","search-in-rotated-sorted-array","M","Find a target in a rotated sorted array in O(log n)."]].map(s=>Pt(s))},{id:"linked-list",name:"Linked List",why:"Pointer surgery: dummy heads, fast and slow, reversal.",problems:[[22,206,"Reverse Linked List","reverse-linked-list","E","Reverse a singly linked list."],[23,21,"Merge Two Sorted Lists","merge-two-sorted-lists","E","Merge two sorted lists into one sorted list."],[24,143,"Reorder List","reorder-list","M","Reorder L0 → L1 → … → Ln into L0 → Ln → L1 → Ln-1 → …, in place."],[25,19,"Remove Nth Node From End of List","remove-nth-node-from-end-of-list","M","Remove the nth node from the end of a list in one pass."],[26,141,"Linked List Cycle","linked-list-cycle","E","Does a linked list contain a cycle?"],[27,146,"LRU Cache","lru-cache","M","Design a cache that evicts the least recently used key, with O(1) operations."]].map(s=>Pt(s))},{id:"tree-recursion",name:"Tree Recursion",why:"Solve the subtree, then combine at the node.",problems:[[28,226,"Invert Binary Tree","invert-binary-tree","E","Mirror a binary tree left to right."],[29,104,"Maximum Depth of Binary Tree","maximum-depth-of-binary-tree","E","How many levels deep is a binary tree?"],[30,543,"Diameter of Binary Tree","diameter-of-binary-tree","E","Length of the longest path between any two nodes in a tree."],[31,110,"Balanced Binary Tree","balanced-binary-tree","E","Do all nodes have left and right subtree heights that differ by at most one?"],[32,100,"Same Tree","same-tree","E","Are two binary trees identical in shape and values?"],[33,572,"Subtree of Another Tree","subtree-of-another-tree","E","Does one tree appear as a subtree of another?"]].map(s=>Pt(s))},{id:"tree-traversal-bst",name:"Traversal & BST",why:"Pick the traversal that carries the state you need.",problems:[[34,235,"Lowest Common Ancestor of a Binary Search Tree","lowest-common-ancestor-of-a-binary-search-tree","M","Find the lowest common ancestor of two nodes in a binary search tree."],[35,102,"Binary Tree Level Order Traversal","binary-tree-level-order-traversal","M","Return the node values level by level."],[36,199,"Binary Tree Right Side View","binary-tree-right-side-view","M","Which nodes are visible when looking at a tree from the right?"],[37,1448,"Count Good Nodes in Binary Tree","count-good-nodes-in-binary-tree","M","Count the nodes that are no smaller than any ancestor on their path from the root."],[38,98,"Validate Binary Search Tree","validate-binary-search-tree","M","Is a binary tree a valid binary search tree?"],[39,230,"Kth Smallest Element in a BST","kth-smallest-element-in-a-bst","M","Return the kth smallest value in a binary search tree."]].map(s=>Pt(s))},{id:"heap",name:"Heap",why:"Keep only the k best, or always the next best.",problems:[[40,703,"Kth Largest Element in a Stream","kth-largest-element-in-a-stream","E","Return the kth largest value each time a new number arrives."],[41,1046,"Last Stone Weight","last-stone-weight","E","Repeatedly smash the two heaviest stones together; what weight is left?"],[42,215,"Kth Largest Element in an Array","kth-largest-element-in-an-array","M","Return the kth largest element of an unsorted array."]].map(s=>Pt(s))},{id:"graphs",name:"Graphs",why:"Flood fill the grid, clone with a map, order with indegrees.",problems:[[43,200,"Number of Islands","number-of-islands","M","Count the islands in a grid of land and water."],[44,695,"Max Area of Island","max-area-of-island","M","Find the area of the largest island in a grid."],[45,133,"Clone Graph","clone-graph","M","Make a deep copy of a connected undirected graph."],[46,417,"Pacific Atlantic Water Flow","pacific-atlantic-water-flow","M","Which cells can send water to both the Pacific and the Atlantic?"],[47,130,"Surrounded Regions","surrounded-regions","M","Capture every region of O's completely surrounded by X's."],[48,207,"Course Schedule","course-schedule","M","Can all courses be finished, given their prerequisites?"],[49,210,"Course Schedule II","course-schedule-ii","M","Return a valid order to take all courses, if one exists."]].map(s=>Pt(s))}],Tr=Pa.flatMap(s=>s.problems),Ub=s=>`https://leetcode.com/problems/${s}/`,ao={total:Tr.length,patterns:Pa.length,easy:Tr.filter(s=>s.difficulty==="Easy").length,medium:Tr.filter(s=>s.difficulty==="Medium").length,hard:Tr.filter(s=>s.difficulty==="Hard").length},Hb="_root_d9jt8_1",Yb="_h2_d9jt8_25",Kb="_h3_d9jt8_35",Gb="_lede_d9jt8_45",Vb="_origin_d9jt8_52",Ib="_srOnly_d9jt8_59",Qb="_ext_d9jt8_71",Xb="_diff_d9jt8_83",Jb="_pips_d9jt8_96",Zb="_pip_d9jt8_96",Pb="_pipOn_d9jt8_108",Fb="_easy_d9jt8_112",Wb="_medium_d9jt8_116",$b="_hard_d9jt8_120",ny="_primary_d9jt8_124",ey="_ghost_d9jt8_148",ty="_a_d9jt8_167",ay="_aHead_d9jt8_176",iy="_aStats_d9jt8_181",ly="_aIndex_d9jt8_223",ry="_aSection_d9jt8_249",sy="_aStrip_d9jt8_255",oy="_aCount_d9jt8_280",uy="_aRows_d9jt8_289",cy="_aRow_d9jt8_289",dy="_aNum_d9jt8_312",fy="_aLc_d9jt8_325",hy="_aText_d9jt8_349",my="_aLink_d9jt8_355",py="_aMove_d9jt8_366",ae={root:Hb,h2:Yb,h3:Kb,lede:Gb,origin:Vb,srOnly:Ib,ext:Qb,diff:Xb,pips:Jb,pip:Zb,pipOn:Pb,easy:Fb,medium:Wb,hard:$b,primary:ny,ghost:ey,a:ty,aHead:ay,aStats:iy,aIndex:ly,aSection:ry,aStrip:sy,aCount:oy,aRows:uy,aRow:cy,aNum:dy,aLc:fy,aText:hy,aLink:my,aMove:py},gy="A curated list of LeetCode and data structure/algorithm problems designed around the 80/20 rule, focusing on high-impact topics that deliver 90–95% of the results needed for software engineering coding interviews.",Ti=s=>`pareto-${s}`,vy="Credit to Aman Manazir for coming up with this list.";function by(){return u.jsx("svg",{className:ae.ext,viewBox:"0 0 12 12","aria-hidden":"true",children:u.jsx("path",{d:"M4.5 2.5h5v5M9.5 2.5 3 9"})})}const yy={Easy:1,Medium:2,Hard:3};function _y({d:s,label:f=!0}){return u.jsxs("span",{className:Hn(ae.diff,ae[s.toLowerCase()]),children:[u.jsx("span",{className:ae.pips,"aria-hidden":"true",children:[1,2,3].map(d=>u.jsx("span",{className:Hn(ae.pip,d<=yy[s]&&ae.pipOn)},d))}),u.jsx("span",{className:f?ae.diffLabel:ae.srOnly,children:s})]})}const Sy="1234567890",wy=Pa.map((s,f)=>({title:s.name,href:`#${Ti(s.id)}`,hint:Sy[f]}));function Ty({hamburgerButtonRef:s}){const f=B.useRef(null),{isSidebarOpen:d,showSidebar:c,hideSidebar:T}=ld(),{view:A}=fo(),[D,L]=B.useState(()=>!d),q=A==="pareto"?"Pareto Set":"Reference",U=Hn(wr.sidebar,!d&&wr.exit,!d&&D&&wr.hide),j=X=>{X&&d?T():!X&&!d&&A!=="finder"&&c()};B.useEffect(()=>{A==="finder"&&d&&T()},[A,d,T]);const v=Pp({maxWidth:768},void 0,j),x=()=>{v&&d&&T()},H=()=>L(!1),Y=()=>{d||L(!0)};return Fp([f,s],x),u.jsxs("nav",{ref:f,id:"sidebar-sections","aria-label":`${q} sections`,className:U,onAnimationStart:H,onAnimationEndCapture:Y,children:[u.jsx("h2",{className:wr.heading,children:q}),u.jsx("div",{className:wr.scrollContainer,children:u.jsx(zb,{entries:A==="pareto"?wy:Bb})})]})}function Ey(){const s=B.useRef(null);return u.jsxs("div",{id:"AppBar",children:[u.jsx(L0,{forwardedRef:s}),u.jsx(Ty,{hamburgerButtonRef:s})]})}const Oy="_main_bsmjw_1",xy="_sidebarHidden_bsmjw_12",Rp={main:Oy,sidebarHidden:xy},Ny="_finder_1eurr_1",Ay="_mapMode_1eurr_15",ky="_log_1eurr_42",My="_logHead_1eurr_51",Cy="_logHint_1eurr_61",Dy="_logRows_1eurr_67",Ry="_row_1eurr_79",Ly="_rowNum_1eurr_93",jy="_rowBack_1eurr_97",zy="_rowNumDashed_1eurr_119",By="_rowText_1eurr_123",qy="_rowQuestion_1eurr_130",Uy="_rowCue_1eurr_140",Hy="_rowLive_1eurr_157",Yy="_rowReady_1eurr_167",Ky="_rowCurrent_1eurr_171",Gy="_rowResult_1eurr_172",Vy="_rowFault_1eurr_187",Iy="_nextWrap_1eurr_195",Qy="_nextCheck_1eurr_199",Xy="_nextLabel_1eurr_210",Jy="_line_1eurr_218",Zy="_stops_1eurr_222",Py="_stop_1eurr_222",Fy="_dashedNext_1eurr_251",Wy="_dot_1eurr_255",$y="_answered_1eurr_265",n_="_current_1eurr_269",e_="_reached_1eurr_270",t_="_end_1eurr_274",a_="_fault_1eurr_279",i_="_stopInner_1eurr_284",l_="_stopButton_1eurr_285",r_="_cue_1eurr_303",s_="_card_1eurr_313",o_="_strip_1eurr_328",u_="_stripEnd_1eurr_348",c_="_mapStatus_1eurr_359",d_="_seg_1eurr_372",f_="_segButton_1eurr_381",h_="_segOn_1eurr_410",m_="_mapFallback_1eurr_416",p_="_stripTitle_1eurr_420",g_="_stripValue_1eurr_430",v_="_timer_1eurr_436",b_="_cells_1eurr_443",y_="_cell_1eurr_443",__="_colon_1eurr_449",S_="_signCell_1eurr_474",w_="_timerCaption_1eurr_495",T_="_idle_1eurr_505",E_="_ok_1eurr_509",O_="_warn_1eurr_513",x_="_over_1eurr_520",N_="_body_1eurr_532",A_="_question_1eurr_546",k_="_resultName_1eurr_547",M_="_lead_1eurr_563",C_="_actions_1eurr_575",D_="_actionsPair_1eurr_581",R_="_primary_1eurr_585",L_="_kbd_1eurr_618",j_="_options_1eurr_623",z_="_option_1eurr_623",B_="_optionCue_1eurr_669",q_="_footer_1eurr_692",U_="_plain_1eurr_704",H_="_fields_1eurr_744",Y_="_field_1eurr_744",K_="_figure_1eurr_775",G_="_okNote_1eurr_783",V_="_overNote_1eurr_787",I_="_summary_1eurr_792",Q_="_templates_1eurr_803",X_="_note_1eurr_812",J_="_commonProblems_1eurr_817",Z_="_commonProblemsLoose_1eurr_842",P_="_commonProblemsNote_1eurr_847",F_="_commonProblemsNum_1eurr_853",W_="_docsLink_1eurr_859",$_="_srOnly_1eurr_870",nS="_turn_1eurr_1",eS="_cpNum_1eurr_912",tS="_cpLoose_1eurr_918",aS="_cpTiles_1eurr_922",iS="_cpTile_1eurr_922",lS="_toggleLabel_1eurr_940",rS="_toggleHidden_1eurr_947",N={finder:Ny,mapMode:Ay,log:ky,logHead:My,logHint:Cy,logRows:Dy,row:Ry,rowNum:Ly,rowBack:jy,rowNumDashed:zy,rowText:By,rowQuestion:qy,rowCue:Uy,rowLive:Hy,rowReady:Yy,rowCurrent:Ky,rowResult:Gy,rowFault:Vy,nextWrap:Iy,nextCheck:Qy,nextLabel:Xy,line:Jy,stops:Zy,stop:Py,dashedNext:Fy,dot:Wy,answered:$y,current:n_,reached:e_,end:t_,fault:a_,stopInner:i_,stopButton:l_,cue:r_,card:s_,strip:o_,stripEnd:u_,mapStatus:c_,seg:d_,segButton:f_,segOn:h_,mapFallback:m_,stripTitle:p_,stripValue:g_,timer:v_,cells:b_,cell:y_,colon:__,signCell:S_,timerCaption:w_,idle:T_,ok:E_,warn:O_,over:x_,body:N_,question:A_,resultName:k_,lead:M_,actions:C_,actionsPair:D_,primary:R_,kbd:L_,options:j_,option:z_,optionCue:B_,footer:q_,plain:U_,fields:H_,field:Y_,figure:K_,okNote:G_,overNote:V_,summary:I_,templates:Q_,note:X_,commonProblems:J_,commonProblemsLoose:Z_,commonProblemsNote:P_,commonProblemsNum:F_,docsLink:W_,srOnly:$_,turn:nS,cpNum:eS,cpLoose:tS,cpTiles:aS,cpTile:iS,toggleLabel:lS,toggleHidden:rS},S=(s,f,d,c=!1)=>c?{lc:s,name:f,slug:d,loose:c}:{lc:s,name:f,slug:d},Ei={rootId:"q-input",nodes:{"q-input":{id:"q-input",question:"What does the problem give you?",options:[{cue:"an array, a string, or a 2D board of values",next:"q-array"},{cue:"a linked list",next:"q-list"},{cue:"a binary tree or BST",next:"q-tree"},{cue:"a graph, edges, prerequisites, or a grid of cells you move between",next:"q-graph"},{cue:"a data stream, or a design-a-class prompt",next:"q-design"},{cue:"an integer n, or work done on its individual bits",next:"q-number"}]},"q-array":{id:"q-array",question:"What does it ask about the array or string?",options:[{cue:"a contiguous subarray or substring, or range sums or products",next:"q-subarray"},{cue:"a pair or triplet that hits a target or scores best, a palindrome, or an in-place edit",next:"q-pointers"},{cue:"searching a sorted or rotated array, or the smallest or largest value that works",next:"q-search"},{cue:"the next greater or smaller element of each item",next:"q-mono"},{cue:"counts, duplicates, membership, top K or repeated largest, brackets, words",next:"q-lookup"},{cue:"choices over elements: generate them all, or find the best or count the ways",next:"q-choices"},{cue:"intervals with a start and an end",next:"sort-first"}]},"q-subarray":{id:"q-subarray",question:"What does it want from the subarray or substring?",options:[{cue:"sum or average of each size-K window",next:"sliding-window-fixed"},{cue:"longest or shortest window that meets a rule",next:"q-window-variable"},{cue:"count subarrays with exactly K distinct or odd",next:"sliding-window-exactly-k"},{cue:"a sum or product over a range: equal to K, between i and j, or everything except one index",next:"q-prefix"},{cue:"maximum sum subarray of any length",next:"dp-kadane"},{cue:"max or min inside each size-K window",next:"monotonic-deque"}]},"q-window-variable":{id:"q-window-variable",question:"What does the window rule check?",options:[{cue:"sum or product vs a target, with non-negative numbers",next:"sliding-window-variable"},{cue:"which characters the window holds, and how many of each",next:"hashmap-sliding-window"}]},"q-prefix":{id:"q-prefix",question:"What kind of range-total question?",options:[{cue:"many queries for the sum between index i and j",next:"prefix-sum-range"},{cue:"for each index, a total of everything except that index",next:"prefix-sum-range"},{cue:"count or longest subarrays with sum K, when values can be negative",next:"prefix-sum-hashmap"}]},"q-pointers":{id:"q-pointers",question:"What kind of pair, check, or edit?",options:[{cue:"a pair or triplet that hits a target, when the array is sorted or the values matter, not their positions",next:"two-pointers-converging"},{cue:"a palindrome or other mirror-image check",next:"two-pointers-converging"},{cue:"the best pair where how far apart they are is part of the score",next:"two-pointers-converging"},{cue:"the largest rise from an earlier element to a later one",next:"dp-kadane"},{cue:"walking two separate inputs together",next:"two-pointers-two-inputs"},{cue:"rewriting the array in place, keeping some elements and moving or dropping the rest",next:"two-pointers-fast-slow-inplace"},{cue:"two numbers that hit a target in an unsorted array, returning their original positions",next:"hashmap-frequency"}]},"q-search":{id:"q-search",question:"What are you searching for?",options:[{cue:"a given value, or the minimum, in a sorted or rotated array",next:"binary-search-classic"},{cue:"first position of X, or where to insert X",next:"binary-search-left-bound"},{cue:"last position of X, or count of elements <= X",next:"binary-search-right-bound"},{cue:"smallest capacity or speed that works (minimize the max)",next:"binary-search-answer-minimize"},{cue:"largest distance or size that works (maximize the min)",next:"binary-search-answer-maximize"}]},"q-mono":{id:"q-mono",question:"What do you need for each element?",options:[{cue:"the next greater element for each item",next:"monotonic-stack-decreasing"},{cue:"the next smaller element for each item",next:"monotonic-stack-increasing"},{cue:"max or min inside each size-K window",next:"monotonic-deque"}]},"q-lookup":{id:"q-lookup",question:"What do you need to do with the data?",options:[{cue:"counting or grouping items that match",next:"hashmap-frequency"},{cue:"whether a value, or the value next to it, is present, in linear time",next:"hashmap-frequency"},{cue:"the K best items, or the Kth one, by size or frequency",next:"heap-top-k"},{cue:"repeatedly take the largest values, combine them, and put the result back",next:"heap-top-k"},{cue:"matching or nested structure, where the last thing opened closes first",next:"stack-matching"},{cue:"prefix lookups over a word list",next:"trie"},{cue:"building an output string piece by piece",next:"string-building"},{cue:"operating on the bits of numbers",next:"bit-manipulation"}]},"q-choices":{id:"q-choices",question:"What are you trying to do with the choices?",options:[{cue:"generate every subset, permutation, or combination",next:"q-backtrack"},{cue:"best cost, or number of ways, over the choices",next:"q-dp"},{cue:"a locally best move each step is enough",next:"greedy"}]},"q-backtrack":{id:"q-backtrack",question:"Can a partial choice be rejected early?",options:[{cue:"no, every candidate has to be generated",next:"backtracking"},{cue:"yes, a constraint lets you reject a partial choice early",next:"backtracking-pruning"}]},"q-dp":{id:"q-dp",question:"What do the choices look like?",options:[{cue:"items you can reuse any number of times",next:"dp-unbounded-knapsack"},{cue:"each item can be used at most once",next:"dp-01-knapsack"},{cue:"ordering or matching within one or two sequences",next:"dp-sequences"},{cue:"something else, where each state depends on earlier states",next:"q-dp-style"}]},"q-dp-style":{id:"q-dp-style",question:"Which way is the recurrence easier to write?",options:[{cue:"recurse from a state and cache the result",next:"dp-top-down"},{cue:"fill dp[i] or dp[r][c] from earlier cells",next:"dp-bottom-up"}]},"q-list":{id:"q-list",question:"What do you do with the list?",options:[{cue:"a cycle, the middle, or a position counted from the end",next:"linked-list-fast-slow"},{cue:"interleave or compare the front half with the back half",next:"linked-list-split-reverse-merge"},{cue:"reverse the list, a sublist, or k-groups",next:"linked-list-reverse"},{cue:"merge two sorted lists",next:"linked-list-merge-sorted"},{cue:"merge K sorted lists",next:"heap-merge-k"}]},"q-tree":{id:"q-tree",question:"What does it ask about the tree?",options:[{cue:"what the tree looks like level by level, or from one side",next:"tree-bfs"},{cue:"a measure of the whole tree, like its height, balance, or longest path",next:"tree-dfs-recursive"},{cue:"a change made at every node, or whether two trees match or one appears inside the other",next:"tree-dfs-recursive"},{cue:"a check at each node against its ancestors on the path from the root",next:"tree-dfs-recursive"},{cue:"find, insert, or delete a value in a BST, or the lowest node above two given nodes",next:"bst-walk"},{cue:"a BST's values in sorted order, one at a time or up to the kth",next:"tree-dfs-iterative"}]},"q-graph":{id:"q-graph",question:"What does it ask about the graph or grid?",options:[{cue:"everything connected to a start: count regions, measure them, or copy them",next:"graph-dfs"},{cue:"which cells connect to the edge of the grid",next:"graph-dfs"},{cue:"shortest path or minimum steps",next:"q-shortest"},{cue:"an order that respects prerequisites, or proof that none exists",next:"topological-sort"},{cue:"whether two items are already in the same group, or an edge closes an undirected cycle",next:"union-find"},{cue:"minimum cost to connect all points",next:"mst"},{cue:"a grid where you can only move right or down",next:"q-dp"}]},"q-shortest":{id:"q-shortest",question:"What kind of shortest path?",options:[{cue:"unweighted edges, from one start",next:"graph-bfs-shortest-path"},{cue:"spreads from many sources at once",next:"multi-source-bfs"},{cue:"weighted edges",next:"shortest-path-weighted"}]},"q-design":{id:"q-design",question:"What must the structure support?",options:[{cue:"median of a data stream",next:"two-heaps"},{cue:"the Kth largest of the values so far, after each new value",next:"heap-top-k"},{cue:"only the items from a recent time span or the last N arrivals, or a fixed-size queue",next:"queue-design"},{cue:"constant-time lookup plus keeping items ordered by when they were last used",next:"design-hashmap-linked-list"},{cue:"storing words so prefix and exact lookups are fast",next:"trie"},{cue:"a stack that also answers a question about its contents, like its minimum, in constant time",next:"stack-matching"},{cue:"stepping back through a history of actions",next:"stack-matching"}]},"q-number":{id:"q-number",question:"What does it ask about n?",options:[{cue:"bit-level properties of n",next:"bit-manipulation"},{cue:"the nth term defined by earlier terms",next:"q-dp"},{cue:"the largest x whose square is still at most n",next:"binary-search-answer-maximize"},{cue:"guess the number in 1..n",next:"binary-search-classic"}]}},leaves:{"two-pointers-converging":{id:"two-pointers-converging",name:"Two pointers, converging",pattern:"Two Pointers",summary:"Sorted array pairs/triplets, palindromes, in-place reversal. Start at both ends and move the pointer whose side cannot be part of the answer.",docsUrl:"https://resources.devweekends.com/dsa-patterns/two-pointers",problems:[S(167,"Two Sum II - Input Array Is Sorted","two-sum-ii-input-array-is-sorted"),S(15,"3Sum","3sum"),S(11,"Container With Most Water","container-with-most-water"),S(125,"Valid Palindrome","valid-palindrome")],templateIds:["two-pointers-one-input"]},"two-pointers-two-inputs":{id:"two-pointers-two-inputs",name:"Two pointers, two inputs",pattern:"Two Pointers",summary:"Merge sorted arrays, subsequence checks. One pointer per input; advance the one whose element is consumed.",docsUrl:"https://resources.devweekends.com/dsa-patterns/two-pointers",problems:[S(88,"Merge Sorted Array","merge-sorted-array"),S(392,"Is Subsequence","is-subsequence"),S(986,"Interval List Intersections","interval-list-intersections")],templateIds:["two-pointers-two-inputs"]},"two-pointers-fast-slow-inplace":{id:"two-pointers-fast-slow-inplace",name:"Two pointers, read/write in place",pattern:"Two Pointers",summary:"Remove duplicates, move zeroes, partition in O(1) space. A fast pointer reads every element; a slow pointer marks where the next kept element is written.",docsUrl:"https://resources.devweekends.com/dsa-patterns/two-pointers",problems:[S(26,"Remove Duplicates from Sorted Array","remove-duplicates-from-sorted-array"),S(283,"Move Zeroes","move-zeroes"),S(27,"Remove Element","remove-element"),S(75,"Sort Colors","sort-colors")],templateIds:["two-pointers-fast-slow-inplace"]},"sliding-window-fixed":{id:"sliding-window-fixed",name:"Sliding window, fixed size",pattern:"Sliding Window",summary:"Every window of exactly K elements. Add the entering element and remove the leaving one so each step is O(1).",docsUrl:"https://resources.devweekends.com/dsa-patterns/sliding-window",problems:[S(643,"Maximum Average Subarray I","maximum-average-subarray-i"),S(1456,"Maximum Number of Vowels in a Substring of Given Length","maximum-number-of-vowels-in-a-substring-of-given-length")],templateIds:["sliding-window"]},"sliding-window-variable":{id:"sliding-window-variable",name:"Sliding window, variable size",pattern:"Sliding Window",summary:"Longest/shortest subarray meeting a sum-style rule with non-negative values. Expand right, shrink left while the window is invalid (or while valid, for shortest).",docsUrl:"https://resources.devweekends.com/dsa-patterns/sliding-window",problems:[S(209,"Minimum Size Subarray Sum","minimum-size-subarray-sum"),S(713,"Subarray Product Less Than K","subarray-product-less-than-k"),S(1004,"Max Consecutive Ones III","max-consecutive-ones-iii")],templateIds:["sliding-window"]},"sliding-window-exactly-k":{id:"sliding-window-exactly-k",name:"Sliding window, exactly K",pattern:"Sliding Window",summary:'"Exactly K" is not monotonic, so count it as atMost(K) - atMost(K-1), each a standard variable window.',docsUrl:"https://resources.devweekends.com/dsa-patterns/sliding-window",problems:[S(992,"Subarrays with K Different Integers","subarrays-with-k-different-integers"),S(1248,"Count Number of Nice Subarrays","count-number-of-nice-subarrays"),S(930,"Binary Subarrays With Sum","binary-subarrays-with-sum")],templateIds:["sliding-window-exactly-k"]},"prefix-sum-range":{id:"prefix-sum-range",name:"Prefix sum, range queries",pattern:"Prefix Sum",summary:"Range totals on a fixed array, or for each index the total of everything before and after it. Precompute prefix (and suffix) sums or products; each answer is then O(1), e.g. prefix[j+1] - prefix[i].",docsUrl:"https://resources.devweekends.com/dsa-patterns/prefix-sum",problems:[S(303,"Range Sum Query - Immutable","range-sum-query-immutable"),S(304,"Range Sum Query 2D - Immutable","range-sum-query-2d-immutable"),S(238,"Product of Array Except Self","product-of-array-except-self"),S(724,"Find Pivot Index","find-pivot-index")],templateIds:["prefix-sum"]},"prefix-sum-hashmap":{id:"prefix-sum-hashmap",name:"Prefix sum, hash map",pattern:"Prefix Sum",summary:"Count or find subarrays with sum K when negatives break sliding window. Store prefix-sum counts (seeded with {0: 1}) and look up prefix - K.",docsUrl:"https://resources.devweekends.com/dsa-patterns/prefix-sum",problems:[S(560,"Subarray Sum Equals K","subarray-sum-equals-k"),S(525,"Contiguous Array","contiguous-array"),S(974,"Subarray Sums Divisible by K","subarray-sums-divisible-by-k")],templateIds:["hashmap-find-number-of-subarrays"]},"string-building":{id:"string-building",name:"String building",pattern:"String",summary:"Producing a new string piece by piece. Append to a list or builder and join once at the end; repeated concatenation is O(n^2).",docsUrl:"https://resources.devweekends.com/dsa-patterns/stack",problems:[S(151,"Reverse Words in a String","reverse-words-in-a-string"),S(443,"String Compression","string-compression"),S(1768,"Merge Strings Alternately","merge-strings-alternately")],templateIds:["string-building"]},"binary-search-classic":{id:"binary-search-classic",name:"Binary search, find target",pattern:"Binary Search",summary:"Find an exact value in a sorted (or rotated) space. Halve the range each step by comparing the middle with the target.",docsUrl:"https://resources.devweekends.com/dsa-patterns/binary-search",problems:[S(704,"Binary Search","binary-search"),S(153,"Find Minimum in Rotated Sorted Array","find-minimum-in-rotated-sorted-array"),S(33,"Search in Rotated Sorted Array","search-in-rotated-sorted-array"),S(74,"Search a 2D Matrix","search-a-2d-matrix")],templateIds:["binary-search"]},"binary-search-left-bound":{id:"binary-search-left-bound",name:"Binary search, left bound",pattern:"Binary Search",summary:"First position of X or its insertion point. Keep searching left when nums[mid] >= X to land on the leftmost index.",docsUrl:"https://resources.devweekends.com/dsa-patterns/binary-search",problems:[S(35,"Search Insert Position","search-insert-position"),S(278,"First Bad Version","first-bad-version"),S(34,"Find First and Last Position of Element in Sorted Array","find-first-and-last-position-of-element-in-sorted-array")],templateIds:["binary-search-left-insertion"]},"binary-search-right-bound":{id:"binary-search-right-bound",name:"Binary search, right bound",pattern:"Binary Search",summary:"Last position of X, or count of elements <= X. Search for the insertion point after every copy of X (go right when nums[mid] <= X).",docsUrl:"https://resources.devweekends.com/dsa-patterns/binary-search",problems:[S(34,"Find First and Last Position of Element in Sorted Array","find-first-and-last-position-of-element-in-sorted-array"),S(744,"Find Smallest Letter Greater Than Target","find-smallest-letter-greater-than-target")],templateIds:["binary-search-right-insertion"]},"binary-search-answer-minimize":{id:"binary-search-answer-minimize",name:"Binary search on answer, minimum",pattern:"Binary Search",summary:"Smallest value that still works (min capacity, min speed, minimize the max). Binary search the answer range with a greedy feasibility check.",docsUrl:"https://resources.devweekends.com/dsa-patterns/binary-search",problems:[S(875,"Koko Eating Bananas","koko-eating-bananas"),S(1011,"Capacity To Ship Packages Within D Days","capacity-to-ship-packages-within-d-days"),S(410,"Split Array Largest Sum","split-array-largest-sum")],templateIds:["binary-search-greedy-minimum"]},"binary-search-answer-maximize":{id:"binary-search-answer-maximize",name:"Binary search on answer, maximum",pattern:"Binary Search",summary:"Largest value that still works (maximize the minimum distance). Binary search the answer range, keeping the best feasible value.",docsUrl:"https://resources.devweekends.com/dsa-patterns/binary-search",problems:[S(69,"Sqrt(x)","sqrtx"),S(1552,"Magnetic Force Between Two Balls","magnetic-force-between-two-balls"),S(2226,"Maximum Candies Allocated to K Children","maximum-candies-allocated-to-k-children")],templateIds:["binary-search-greedy-maximum"]},"sort-first":{id:"sort-first",name:"Sort first, then scan",pattern:"Sorting",summary:"Intervals, meetings, or anything easier in order. Sort (often by start or end), then apply a linear scan, greedy, heap, or two pointers.",docsUrl:"https://resources.devweekends.com/dsa-patterns/sorting",problems:[S(56,"Merge Intervals","merge-intervals"),S(435,"Non-overlapping Intervals","non-overlapping-intervals"),S(57,"Insert Interval","insert-interval")],templateIds:["sort-first"]},"hashmap-frequency":{id:"hashmap-frequency",name:"Hash map, lookup and frequency",pattern:"Hash Map",summary:"Counting, duplicates, anagrams, grouping, or unsorted two-sum. Store counts or complements so each lookup is O(1).",docsUrl:"https://resources.devweekends.com/dsa-patterns/hashmap",problems:[S(1,"Two Sum","two-sum"),S(217,"Contains Duplicate","contains-duplicate"),S(242,"Valid Anagram","valid-anagram"),S(49,"Group Anagrams","group-anagrams"),S(36,"Valid Sudoku","valid-sudoku"),S(128,"Longest Consecutive Sequence","longest-consecutive-sequence")],templateIds:["hashmap-frequency"]},"hashmap-sliding-window":{id:"hashmap-sliding-window",name:"Sliding window, hash map",pattern:"Sliding Window",summary:"Substring with no repeats, at most K distinct, or containing all of T. A frequency map tracks the window so you know when to shrink.",docsUrl:"https://resources.devweekends.com/dsa-patterns/sliding-window",problems:[S(3,"Longest Substring Without Repeating Characters","longest-substring-without-repeating-characters"),S(76,"Minimum Window Substring","minimum-window-substring"),S(424,"Longest Repeating Character Replacement","longest-repeating-character-replacement")],templateIds:["hashmap-sliding-window"]},"stack-matching":{id:"stack-matching",name:"Stack, matching and saved state",pattern:"Stack",summary:"Brackets, expression evaluation, path simplification, undo, or a stack that also tracks extra state. Push openings, or state alongside each value; pop when the match arrives or to restore earlier state.",docsUrl:"https://resources.devweekends.com/dsa-patterns/stack",problems:[S(20,"Valid Parentheses","valid-parentheses"),S(71,"Simplify Path","simplify-path"),S(155,"Min Stack","min-stack"),S(150,"Evaluate Reverse Polish Notation","evaluate-reverse-polish-notation")],templateIds:["stack-matching"]},"monotonic-stack-increasing":{id:"monotonic-stack-increasing",name:"Monotonic stack, increasing",pattern:"Monotonic Stack",summary:"Next/previous smaller element. Keep the stack increasing; a smaller arrival pops and resolves the taller entries.",docsUrl:"https://resources.devweekends.com/dsa-patterns/monotonic-stack",problems:[S(84,"Largest Rectangle in Histogram","largest-rectangle-in-histogram"),S(85,"Maximal Rectangle","maximal-rectangle")],templateIds:["stack-monotonic-increasing"]},"monotonic-stack-decreasing":{id:"monotonic-stack-decreasing",name:"Monotonic stack, decreasing",pattern:"Monotonic Stack",summary:"Next/previous greater element. Keep the stack decreasing; a larger arrival pops and resolves the smaller entries.",docsUrl:"https://resources.devweekends.com/dsa-patterns/monotonic-stack",problems:[S(739,"Daily Temperatures","daily-temperatures"),S(496,"Next Greater Element I","next-greater-element-i"),S(503,"Next Greater Element II","next-greater-element-ii"),S(901,"Online Stock Span","online-stock-span")],templateIds:["stack-monotonic-decreasing"]},"monotonic-deque":{id:"monotonic-deque",name:"Monotonic deque",pattern:"Monotonic Deque",summary:"Max or min of every window of size K. Keep a deque of indices in monotonic order; drop expired indices from the front.",docsUrl:"https://resources.devweekends.com/dsa-patterns/queue",problems:[S(239,"Sliding Window Maximum","sliding-window-maximum"),S(1438,"Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit","longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit")],templateIds:["queue-monotonic-deque"]},"queue-design":{id:"queue-design",name:"Queue design",pattern:"Queue",summary:"Rolling windows over recent items, rate limiting, fixed-size queues. FIFO of values or timestamps, evicting from the front as they expire.",docsUrl:"https://resources.devweekends.com/dsa-patterns/queue",problems:[S(933,"Number of Recent Calls","number-of-recent-calls"),S(622,"Design Circular Queue","design-circular-queue"),S(346,"Moving Average from Data Stream","moving-average-from-data-stream")],templateIds:["queue-design"]},"design-hashmap-linked-list":{id:"design-hashmap-linked-list",name:"Hash map + doubly linked list",pattern:"Design",summary:"Constant-time lookup plus constant-time reordering or eviction by recency. A hash map finds a key's node; a doubly linked list keeps items in recency order, oldest at one end.",docsUrl:"https://resources.devweekends.com/dsa-patterns/linked-list",problems:[S(146,"LRU Cache","lru-cache"),S(460,"LFU Cache","lfu-cache",!0)],templateIds:["ds-lru-cache"]},"heap-top-k":{id:"heap-top-k",name:"Heap, top K and repeated max",pattern:"Heap",summary:"K largest, K most frequent, Kth element (also in a stream), or taking the current largest again and again. A min-heap of size K for top K; a max-heap of everything when you must keep pulling the largest.",docsUrl:"https://resources.devweekends.com/dsa-patterns/heap",problems:[S(215,"Kth Largest Element in an Array","kth-largest-element-in-an-array"),S(347,"Top K Frequent Elements","top-k-frequent-elements"),S(703,"Kth Largest Element in a Stream","kth-largest-element-in-a-stream"),S(1046,"Last Stone Weight","last-stone-weight"),S(973,"K Closest Points to Origin","k-closest-points-to-origin")],templateIds:["heap-find-top-k-elements"]},"heap-merge-k":{id:"heap-merge-k",name:"Heap, merge K sorted",pattern:"Heap",summary:"Merge K sorted lists or streams. Push each head into a min-heap; pop the smallest and push its successor.",docsUrl:"https://resources.devweekends.com/dsa-patterns/heap",problems:[S(23,"Merge k Sorted Lists","merge-k-sorted-lists"),S(378,"Kth Smallest Element in a Sorted Matrix","kth-smallest-element-in-a-sorted-matrix"),S(373,"Find K Pairs with Smallest Sums","find-k-pairs-with-smallest-sums"),S(1046,"Last Stone Weight","last-stone-weight",!0)],templateIds:["heap-merge-k"]},"two-heaps":{id:"two-heaps",name:"Two heaps",pattern:"Heap",summary:"Running median of a stream. A max-heap holds the lower half and a min-heap the upper half, rebalanced so sizes differ by at most one.",docsUrl:"https://resources.devweekends.com/dsa-patterns/heap",problems:[S(295,"Find Median from Data Stream","find-median-from-data-stream"),S(480,"Sliding Window Median","sliding-window-median")],templateIds:["heap-two-heaps"]},trie:{id:"trie",name:"Trie",pattern:"Trie",summary:"Prefix matching, autocomplete, word dictionaries. Store words character by character in a tree so prefix lookups cost O(length).",docsUrl:"https://resources.devweekends.com/dsa-patterns/trie",problems:[S(208,"Implement Trie (Prefix Tree)","implement-trie-prefix-tree"),S(211,"Design Add and Search Words Data Structure","design-add-and-search-words-data-structure"),S(212,"Word Search II","word-search-ii")],templateIds:["ds-trie"]},"linked-list-fast-slow":{id:"linked-list-fast-slow",name:"Linked list, fast and slow pointers",pattern:"Linked List",summary:"Cycle detection, middle node, Nth from end. Move one pointer twice as fast (Floyd's) or give one a head start.",docsUrl:"https://resources.devweekends.com/dsa-patterns/linked-list",problems:[S(141,"Linked List Cycle","linked-list-cycle"),S(876,"Middle of the Linked List","middle-of-the-linked-list"),S(19,"Remove Nth Node From End of List","remove-nth-node-from-end-of-list"),S(142,"Linked List Cycle II","linked-list-cycle-ii")],templateIds:["linkedlist-fast-and-slow-pointer"]},"linked-list-reverse":{id:"linked-list-reverse",name:"Linked list, reverse",pattern:"Linked List",summary:"Reverse a whole list, a sublist, or k-groups. Walk with prev/curr/next and flip each pointer.",docsUrl:"https://resources.devweekends.com/dsa-patterns/linked-list",problems:[S(206,"Reverse Linked List","reverse-linked-list"),S(92,"Reverse Linked List II","reverse-linked-list-ii"),S(25,"Reverse Nodes in k-Group","reverse-nodes-in-k-group")],templateIds:["linkedlist-reverse"]},"linked-list-merge-sorted":{id:"linked-list-merge-sorted",name:"Linked list, merge sorted",pattern:"Linked List",summary:"Merge two sorted lists. Use a dummy head and always attach the smaller of the two current nodes.",docsUrl:"https://resources.devweekends.com/dsa-patterns/linked-list",problems:[S(21,"Merge Two Sorted Lists","merge-two-sorted-lists"),S(148,"Sort List","sort-list")],templateIds:["linkedlist-merge-sorted"]},"linked-list-split-reverse-merge":{id:"linked-list-split-reverse-merge",name:"Linked list, split, reverse, merge",pattern:"Linked List",summary:"Interleave or compare the two halves of a list. Find the middle with fast and slow pointers, reverse the second half, then merge or compare it with the first.",docsUrl:"https://resources.devweekends.com/dsa-patterns/linked-list",problems:[S(143,"Reorder List","reorder-list"),S(234,"Palindrome Linked List","palindrome-linked-list"),S(2130,"Maximum Twin Sum of a Linked List","maximum-twin-sum-of-a-linked-list")],templateIds:["linkedlist-split-reverse-merge"]},"tree-dfs-recursive":{id:"tree-dfs-recursive",name:"Tree DFS, recursive",pattern:"DFS",summary:"Anything computed at each node from its children, or checked against values passed down from its ancestors. Recurse into each child; combine answers on the way up, or pass bounds and running values down.",docsUrl:"https://resources.devweekends.com/dsa-patterns/dfs",problems:[S(226,"Invert Binary Tree","invert-binary-tree"),S(104,"Maximum Depth of Binary Tree","maximum-depth-of-binary-tree"),S(543,"Diameter of Binary Tree","diameter-of-binary-tree"),S(110,"Balanced Binary Tree","balanced-binary-tree"),S(100,"Same Tree","same-tree"),S(572,"Subtree of Another Tree","subtree-of-another-tree"),S(235,"Lowest Common Ancestor of a Binary Search Tree","lowest-common-ancestor-of-a-binary-search-tree",!0),S(1448,"Count Good Nodes in Binary Tree","count-good-nodes-in-binary-tree"),S(98,"Validate Binary Search Tree","validate-binary-search-tree")],templateIds:["tree-dfs-recursive"]},"tree-dfs-iterative":{id:"tree-dfs-iterative",name:"Tree DFS, iterative",pattern:"DFS",summary:"Traversals you must pause, or trees too deep to recurse. Replace recursion with an explicit stack, often for an in-order walk you can pause.",docsUrl:"https://resources.devweekends.com/dsa-patterns/dfs",problems:[S(173,"Binary Search Tree Iterator","binary-search-tree-iterator"),S(230,"Kth Smallest Element in a BST","kth-smallest-element-in-a-bst"),S(94,"Binary Tree Inorder Traversal","binary-tree-inorder-traversal")],templateIds:["tree-dfs-iterative"]},"bst-walk":{id:"bst-walk",name:"BST, walk by ordering",pattern:"Binary Search Tree",summary:"Search, insert, delete, or a lowest common ancestor in a BST. Compare with the node and step to the one child that can hold the answer: O(height), no full traversal.",docsUrl:"https://resources.devweekends.com/dsa-patterns/dfs",problems:[S(235,"Lowest Common Ancestor of a Binary Search Tree","lowest-common-ancestor-of-a-binary-search-tree"),S(700,"Search in a Binary Search Tree","search-in-a-binary-search-tree"),S(701,"Insert into a Binary Search Tree","insert-into-a-binary-search-tree"),S(450,"Delete Node in a BST","delete-node-in-a-bst")],templateIds:["tree-bst-walk"]},"tree-bfs":{id:"tree-bfs",name:"Tree BFS, level order",pattern:"BFS",summary:"Anything computed per level. Process the queue one level at a time using its size as a snapshot.",docsUrl:"https://resources.devweekends.com/dsa-patterns/bfs",problems:[S(102,"Binary Tree Level Order Traversal","binary-tree-level-order-traversal"),S(199,"Binary Tree Right Side View","binary-tree-right-side-view"),S(103,"Binary Tree Zigzag Level Order Traversal","binary-tree-zigzag-level-order-traversal")],templateIds:["tree-bfs"]},"graph-dfs":{id:"graph-dfs",name:"Graph DFS",pattern:"DFS",summary:"Connected components, region sizes, copying a structure, or which cells connect to the border. Explore fully from each unvisited node (or from every border cell), marking visited.",docsUrl:"https://resources.devweekends.com/dsa-patterns/dfs",problems:[S(200,"Number of Islands","number-of-islands"),S(695,"Max Area of Island","max-area-of-island"),S(133,"Clone Graph","clone-graph"),S(417,"Pacific Atlantic Water Flow","pacific-atlantic-water-flow"),S(130,"Surrounded Regions","surrounded-regions")],templateIds:["graph-dfs-recursive","graph-dfs-iterative"]},"graph-bfs-shortest-path":{id:"graph-bfs-shortest-path",name:"Graph BFS, shortest path",pattern:"BFS",summary:"Fewest steps in an unweighted graph or grid. BFS from the start; the level at which you reach the target is the distance.",docsUrl:"https://resources.devweekends.com/dsa-patterns/bfs",problems:[S(127,"Word Ladder","word-ladder"),S(1091,"Shortest Path in Binary Matrix","shortest-path-in-binary-matrix"),S(752,"Open the Lock","open-the-lock")],templateIds:["graph-bfs"]},"multi-source-bfs":{id:"multi-source-bfs",name:"Multi-source BFS",pattern:"BFS",summary:"Something spreads from many cells at once. Enqueue every source first, then run one BFS.",docsUrl:"https://resources.devweekends.com/dsa-patterns/bfs",problems:[S(994,"Rotting Oranges","rotting-oranges"),S(542,"01 Matrix","01-matrix"),S(417,"Pacific Atlantic Water Flow","pacific-atlantic-water-flow",!0),S(130,"Surrounded Regions","surrounded-regions",!0)],templateIds:["graph-multi-source-bfs"]},"shortest-path-weighted":{id:"shortest-path-weighted",name:"Shortest path, weighted",pattern:"Graph Algorithms",summary:"Shortest path with edge weights. Dijkstra (min-heap) for non-negative weights; Bellman-Ford for negatives or at most K edges.",docsUrl:"https://resources.devweekends.com/dsa-patterns/graph-algorithms",problems:[S(743,"Network Delay Time","network-delay-time"),S(787,"Cheapest Flights Within K Stops","cheapest-flights-within-k-stops"),S(1631,"Path With Minimum Effort","path-with-minimum-effort")],templateIds:["graph-dijkstra","graph-bellman-ford"]},"topological-sort":{id:"topological-sort",name:"Topological sort",pattern:"Graph Algorithms",summary:"Ordering with dependencies, or detecting that none exists. Kahn's algorithm: repeatedly take nodes with in-degree 0.",docsUrl:"https://resources.devweekends.com/dsa-patterns/graph-algorithms",problems:[S(207,"Course Schedule","course-schedule"),S(210,"Course Schedule II","course-schedule-ii")],templateIds:["graph-kahn"]},"union-find":{id:"union-find",name:"Union-find",pattern:"Union Find",summary:"Are two items in the same group, merging groups, redundant edges (undirected cycles). Keep a parent array with path compression and union by rank.",docsUrl:"https://resources.devweekends.com/dsa-patterns/union-find",problems:[S(684,"Redundant Connection","redundant-connection"),S(721,"Accounts Merge","accounts-merge"),S(547,"Number of Provinces","number-of-provinces")],templateIds:["ds-union-find","ds-union-find-optimized"]},mst:{id:"mst",name:"Minimum spanning tree",pattern:"Graph Algorithms",summary:"Minimum cost to connect all points. Kruskal (sort edges + Union Find) or Prim (grow from a node with a min-heap).",docsUrl:"https://resources.devweekends.com/dsa-patterns/graph-algorithms",problems:[S(1584,"Min Cost to Connect All Points","min-cost-to-connect-all-points")],templateIds:["graph-kruskal","graph-prim"]},backtracking:{id:"backtracking",name:"Backtracking",pattern:"Backtracking",summary:"Generate all subsets, permutations, or combinations. Choose, recurse, un-choose, recording each complete candidate.",docsUrl:"https://resources.devweekends.com/dsa-patterns/backtracking",problems:[S(78,"Subsets","subsets"),S(46,"Permutations","permutations"),S(77,"Combinations","combinations"),S(39,"Combination Sum","combination-sum")],templateIds:["backtracking"]},"backtracking-pruning":{id:"backtracking-pruning",name:"Backtracking, pruning",pattern:"Backtracking",summary:"Constraint puzzles where a partial choice can be checked early. Backtrack, but reject a partial choice as soon as it breaks a constraint.",docsUrl:"https://resources.devweekends.com/dsa-patterns/backtracking",problems:[S(51,"N-Queens","n-queens"),S(37,"Sudoku Solver","sudoku-solver"),S(79,"Word Search","word-search")],templateIds:["backtracking-pruning"]},"dp-top-down":{id:"dp-top-down",name:"DP, top-down",pattern:"Dynamic Programming",summary:"Overlapping subproblems where the recursion is the natural statement. Write the recursive choice, then cache results by state.",docsUrl:"https://resources.devweekends.com/dsa-patterns/dynamic-programming",problems:[S(139,"Word Break","word-break"),S(91,"Decode Ways","decode-ways")],templateIds:["dp-top-down"]},"dp-bottom-up":{id:"dp-bottom-up",name:"DP, bottom-up",pattern:"Dynamic Programming",summary:"Each state depends on earlier indices or neighbor cells. Fill a dp table from the base cases forward.",docsUrl:"https://resources.devweekends.com/dsa-patterns/dynamic-programming",problems:[S(198,"House Robber","house-robber"),S(62,"Unique Paths","unique-paths"),S(64,"Minimum Path Sum","minimum-path-sum"),S(70,"Climbing Stairs","climbing-stairs")],templateIds:["dp-bottom-up"]},"dp-kadane":{id:"dp-kadane",name:"Kadane's algorithm",pattern:"Dynamic Programming",summary:"Maximum sum subarray, or the best gain of a later value over an earlier one. At each element, either extend the running best or restart from it (for a gain, track the lowest value so far); keep the best seen.",docsUrl:"https://resources.devweekends.com/dsa-patterns/dynamic-programming",problems:[S(53,"Maximum Subarray","maximum-subarray"),S(152,"Maximum Product Subarray","maximum-product-subarray"),S(918,"Maximum Sum Circular Subarray","maximum-sum-circular-subarray"),S(121,"Best Time to Buy and Sell Stock","best-time-to-buy-and-sell-stock")],templateIds:["dp-kadane"]},"dp-unbounded-knapsack":{id:"dp-unbounded-knapsack",name:"Unbounded knapsack",pattern:"Dynamic Programming",summary:"Items reusable any number of times: fewest items, or number of ways, to reach a total. 1D dp over the target, looping capacity forward.",docsUrl:"https://resources.devweekends.com/dsa-patterns/dynamic-programming",problems:[S(322,"Coin Change","coin-change"),S(518,"Coin Change II","coin-change-ii"),S(279,"Perfect Squares","perfect-squares")],templateIds:["dp-unbounded-knapsack"]},"dp-01-knapsack":{id:"dp-01-knapsack",name:"0/1 knapsack",pattern:"Dynamic Programming",summary:"Each item used at most once: can a subset, or how many subsets, reach a total. dp over capacity, looping capacity backwards per item.",docsUrl:"https://resources.devweekends.com/dsa-patterns/dynamic-programming",problems:[S(416,"Partition Equal Subset Sum","partition-equal-subset-sum"),S(494,"Target Sum","target-sum"),S(474,"Ones and Zeroes","ones-and-zeroes")],templateIds:["dp-01-knapsack"]},"dp-sequences":{id:"dp-sequences",name:"DP, sequences",pattern:"Dynamic Programming",summary:"Longest increasing or common subsequence, edit distance. dp[i] over one sequence or dp[i][j] over prefixes of two.",docsUrl:"https://resources.devweekends.com/dsa-patterns/dynamic-programming",problems:[S(300,"Longest Increasing Subsequence","longest-increasing-subsequence"),S(1143,"Longest Common Subsequence","longest-common-subsequence"),S(72,"Edit Distance","edit-distance")],templateIds:["dp-sequence-1d","dp-sequence-2d"]},greedy:{id:"greedy",name:"Greedy",pattern:"Greedy",summary:"Take the locally best move in one pass when an exchange argument shows it is never worse.",docsUrl:"https://resources.devweekends.com/dsa-patterns/greedy",problems:[S(121,"Best Time to Buy and Sell Stock","best-time-to-buy-and-sell-stock",!0),S(55,"Jump Game","jump-game"),S(134,"Gas Station","gas-station"),S(763,"Partition Labels","partition-labels")],templateIds:["greedy"]},"bit-manipulation":{id:"bit-manipulation",name:"Bit manipulation",pattern:"Bit Manipulation",summary:"Single number among pairs, set bits, powers of two. Use XOR, masks, and shifts to work on bits directly in O(1) space.",docsUrl:"https://resources.devweekends.com/dsa-patterns/bit-manipulation",problems:[S(136,"Single Number","single-number"),S(191,"Number of 1 Bits","number-of-1-bits"),S(231,"Power of Two","power-of-two"),S(338,"Counting Bits","counting-bits")],templateIds:["bitmanipulation-test-kth-bit","bitmanipulation-set-kth-bit","bitmanipulation-clear-kth-bit","bitmanipulation-toggle-kth-bit","bitmanipulation-get-rightmost-bit","bitmanipulation-count-set-bits","bitmanipulation-multiply-power-of-two","bitmanipulation-divide-power-of-two","bitmanipulation-check-power-of-two","bitmanipulation-swap-variables"]}}},Wc=s=>String(s).padStart(2,"0");function sS({run:s}){const{started:f,steps:d,leaf:c,node:T}=s,A=d.length+1,D=f&&!c&&!T;return u.jsxs("nav",{className:N.log,"aria-label":"Your path so far",children:[u.jsxs("header",{className:N.logHead,children:[u.jsxs("p",{className:N.stripTitle,children:["Path log",u.jsxs("span",{className:N.stripValue,children:[d.length," answered"]})]}),u.jsx("p",{className:N.logHint,children:d.length>0?"Click a step to go back to that check.":"Each answer is written here as you go."})]}),u.jsxs("ol",{className:N.logRows,children:[d.map((L,q)=>u.jsx("li",{children:u.jsxs("button",{type:"button",className:N.row,"aria-label":`Back to question ${q+1}: ${L.question} You picked: ${L.option.cue}`,onClick:()=>s.backtrackTo(q),children:[u.jsx("span",{className:N.rowNum,"aria-hidden":"true",children:Wc(q+1)}),u.jsxs("span",{className:N.rowText,children:[u.jsx("span",{className:N.rowQuestion,children:L.question}),u.jsx("span",{className:N.rowCue,children:L.option.cue})]}),u.jsx("span",{className:N.rowBack,"aria-hidden":"true",children:"Back"})]})},q)),!f&&u.jsx("li",{children:u.jsxs("div",{className:Hn(N.row,N.rowReady),children:[u.jsx("span",{className:N.rowNum,"aria-hidden":"true",children:"01"}),u.jsxs("span",{className:N.rowText,children:[u.jsx("span",{className:N.rowQuestion,children:"Ready"}),u.jsx("span",{className:N.rowLive,children:Ei.nodes[Ei.rootId].question})]})]})}),f&&T&&u.jsx("li",{"aria-current":"step",children:u.jsxs("div",{className:Hn(N.row,N.rowCurrent),children:[u.jsx("span",{className:N.rowNum,"aria-hidden":"true",children:Wc(A)}),u.jsxs("span",{className:N.rowText,children:[u.jsxs("span",{className:N.rowQuestion,children:["Now, check ",A]}),u.jsx("span",{className:N.rowLive,children:T.question})]})]})}),c&&u.jsx("li",{"aria-current":"step",children:u.jsxs("div",{className:Hn(N.row,N.rowResult),children:[u.jsx("span",{className:N.rowNum,"aria-hidden":"true",children:"="}),u.jsxs("span",{className:N.rowText,children:[u.jsxs("span",{className:N.rowQuestion,children:["Result, ",c.pattern]}),u.jsx("span",{className:N.rowLive,children:c.name})]})]})}),D&&u.jsx("li",{"aria-current":"step",children:u.jsxs("div",{className:Hn(N.row,N.rowFault),children:[u.jsx("span",{className:N.rowNum,"aria-hidden":"true",children:"!"}),u.jsxs("span",{className:N.rowText,children:[u.jsx("span",{className:N.rowQuestion,children:"Fault"}),u.jsx("span",{className:N.rowLive,children:"This path leads nowhere"})]})]})}),!c&&!D&&u.jsx("li",{className:N.nextWrap,"aria-hidden":"true",children:u.jsxs("div",{className:N.nextCheck,children:[u.jsx("span",{className:Hn(N.rowNum,N.rowNumDashed),children:Wc(A+1)}),u.jsx("span",{className:N.nextLabel,children:"Next check appears here"})]})})]})]})}const oS=`def backtrack(curr, OTHER_ARGUMENTS...):
    if (BASE_CASE):
        # TODO: modify answer
        return

    ans = 0

    for (ITERATE_OVER_INPUT):
        # TODO: modify current state
        ans += backtrack(curr, OTHER_ARGUMENTS...)
        # TODO: undo modification of current state

    return ans
`,uS=`const backtrack = (curr, OTHER_ARGUMENTS...) => {
    if (BASE_CASE) {
        // TODO: modify answer
        return
    }

    let ans = 0

    for (ITERATE_OVER_INPUT) {
        // TODO: modify current state
        ans += backtrack(curr, OTHER_ARGUMENTS...)
        // TODO: undo modification of current state
    }

    return ans
}
`,cS=`public int backtrack(STATE curr, OTHER_ARGUMENTS...) {
    if (BASE_CASE) {
        // TODO: modify answer
        return 0;
    }

    int ans = 0;

    for (ITERATE_OVER_INPUT) {
        // TODO: modify current state
        ans += backtrack(curr, OTHER_ARGUMENTS...);
        // TODO: undo modification of current state
    }

    return ans;
}
`,dS=`int backtrack(STATE curr, OTHER_ARGUMENTS...) {
    if (BASE_CASE) {
        // TODO: modify answer
        return 0;
    }

    int ans = 0;

    for (ITERATE_OVER_INPUT) {
        // TODO: modify current state
        ans += backtrack(curr, OTHER_ARGUMENTS...);
        // TODO: undo modification of current state
    }

    return ans;
}
`,fS=`def fn(candidates):
    ans = []

    def backtrack(curr, state):
        if BASE_CASE:
            ans.append(list(curr))
            return

        for choice in candidates:
            if not is_valid(choice, state):
                continue

            # TODO: apply choice to curr and state
            curr.append(choice)
            backtrack(curr, state)
            # TODO: undo choice from curr and state
            curr.pop()

    backtrack([], INITIAL_STATE)
    return ans
`,hS=`const fn = (candidates) => {
    const ans = []

    const backtrack = (curr, state) => {
        if (BASE_CASE) {
            ans.push([...curr])
            return
        }

        for (const choice of candidates) {
            if (!isValid(choice, state)) {
                continue
            }

            // TODO: apply choice to curr and state
            curr.push(choice)
            backtrack(curr, state)
            // TODO: undo choice from curr and state
            curr.pop()
        }
    }

    backtrack([], INITIAL_STATE)
    return ans
}
`,mS=`import java.util.ArrayList;
import java.util.List;


public List<List<Integer>> fn(int[] candidates) {
    List<List<Integer>> ans = new ArrayList<>();
    backtrack(new ArrayList<>(), INITIAL_STATE, candidates, ans);
    return ans;
}

private void backtrack(
    List<Integer> curr, STATE state, int[] candidates, List<List<Integer>> ans
) {
    if (BASE_CASE) {
        ans.add(new ArrayList<>(curr));
        return;
    }

    for (int choice : candidates) {
        if (!isValid(choice, state)) {
            continue;
        }

        // TODO: apply choice to curr and state
        curr.add(choice);
        backtrack(curr, state, candidates, ans);
        // TODO: undo choice from curr and state
        curr.remove(curr.size() - 1);
    }
}
`,pS=`#include <vector>

using namespace std;


void backtrack(
    vector<int>& curr, STATE& state, vector<int>& candidates, vector<vector<int>>& ans
) {
    if (BASE_CASE) {
        ans.push_back(curr);
        return;
    }

    for (int choice : candidates) {
        if (!isValid(choice, state)) {
            continue;
        }

        // TODO: apply choice to curr and state
        curr.push_back(choice);
        backtrack(curr, state, candidates, ans);
        // TODO: undo choice from curr and state
        curr.pop_back();
    }
}
`,gS=`def fn(arr, target):
    left = 0
    right = len(arr) - 1

    while left <= right:
        mid = (left + right) // 2

        if arr[mid] == target:
            # TODO: logic
            return
        if arr[mid] > target:
            right = mid - 1
        else:
            left = mid + 1

    return left
`,vS=`const fn = (arr, target) => {
    let left = 0
    let right = arr.length - 1

    while (left <= right) {
        let mid = Math.floor((left + right) / 2)

        if (arr[mid] == target) {
            // TODO: logic
            return
        }

        if (arr[mid] > target) {
            right = mid - 1
        } else {
            left = mid + 1
        }
    }

    return left
}
`,bS=`public int fn(int[] arr, int target) {
    int left = 0;
    int right = arr.length - 1;

    while (left <= right) {
        int mid = left + (right - left) / 2;

        if (arr[mid] == target) {
            // TODO: logic
            return mid;
        }
        if (arr[mid] > target) {
            right = mid - 1;
        } else {
            left = mid + 1;
        }
    }

    return left;
}
`,yS=`#include <vector>

using namespace std;


int fn(vector<int>& arr, int target) {
    int left = 0;
    int right = arr.size() - 1;

    while (left <= right) {
        int mid = left + (right - left) / 2;

        if (arr[mid] == target) {
            // TODO: logic
            return mid;
        }
        if (arr[mid] > target) {
            right = mid - 1;
        } else {
            left = mid + 1;
        }
    }

    return left;
}
`,_S=`def fn(arr):
    def check(x):
        return BOOLEAN

    left = MINIMUM_POSSIBLE_ANSWER
    right = MAXIMUM_POSSIBLE_ANSWER

    while left <= right:
        mid = (left + right) // 2

        if check(mid):
            left = mid + 1
        else:
            right = mid - 1

    return right
`,SS=`const fn = (arr) => {
    const check = (x) => {
        return BOOLEAN
    }

    let left = MINIMUM_POSSIBLE_ANSWER
    let right = MAXMIMUM_POSSIBLE_ANSWER

    while (left <= right) {
        let mid = Math.floor((left + right) / 2)

        if (check(mid)) {
            left = mid + 1
        } else {
            right = mid - 1
        }
    }

    return right
}
`,wS=`public int fn(int[] arr) {
    int left = MINIMUM_POSSIBLE_ANSWER;
    int right = MAXIMUM_POSSIBLE_ANSWER;

    while (left <= right) {
        int mid = left + (right - left) / 2;

        if (check(mid)) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return right;
}

public boolean check(int x) {
    return BOOLEAN
}
`,TS=`#include <vector>

using namespace std;


bool check(int x) {
    return BOOLEAN;
}

int fn(vector<int>& arr) {
    int left = MINIMUM_POSSIBLE_ANSWER;
    int right = MAXIMUM_POSSIBLE_ANSWER;

    while (left <= right) {
        int mid = left + (right - left) / 2;

        if (check(mid)) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return right;
}
`,ES=`def fn(arr):
    def check(x):
        return BOOLEAN

    left = MINIMUM_POSSIBLE_ANSWER
    right = MAXIMUM_POSSIBLE_ANSWER

    while left <= right:
        mid = (left + right) // 2

        if check(mid):
            right = mid - 1
        else:
            left = mid + 1

    return left
`,OS=`const fn = (arr) => {
    const check = (x) => {
        return BOOLEAN
    }

    let left = MINIMUM_POSSIBLE_ANSWER
    let right = MAXMIMUM_POSSIBLE_ANSWER

    while (left <= right) {
        let mid = Math.floor((left + right) / 2)

        if (check(mid)) {
            right = mid - 1
        } else {
            left = mid + 1
        }
    }

    return left
}
`,xS=`public int fn(int[] arr) {
    int left = MINIMUM_POSSIBLE_ANSWER;
    int right = MAXIMUM_POSSIBLE_ANSWER;

    while (left <= right) {
        int mid = left + (right - left) / 2;

        if (check(mid)) {
            right = mid - 1;
        } else {
            left = mid + 1;
        }
    }

    return left;
}

public boolean check(int x) {
    return BOOLEAN
}
`,NS=`#include <vector>

using namespace std;


bool check(int x) {
    return BOOLEAN;
}

int fn(vector<int>& arr) {
    int left = MINIMUM_POSSIBLE_ANSWER;
    int right = MAXIMUM_POSSIBLE_ANSWER;

    while (left <= right) {
        int mid = left + (right - left) / 2;

        if (check(mid)) {
            right = mid - 1;
        } else {
            left = mid + 1;
        }
    }

    return left;
}
`,AS=`def fn(arr, target):
    left = 0
    right = len(arr)

    while left < right:
        mid = (left + right) // 2

        if arr[mid] >= target:
            right = mid
        else:
            left = mid + 1

    return left
`,kS=`const fn = (arr, target) => {
    let left = 0
    let right = arr.length

    while (left < right) {
        let mid = Math.floor((left + right) / 2)

        if (arr[mid] >= target) {
            right = mid
        } else {
            left = mid + 1
        }
    }

    return left
}
`,MS=`public int fn(int[] arr, int target) {
    int left = 0;
    int right = arr.length;

    while (left < right) {
        int mid = left + (right - left) / 2;

        if (arr[mid] >= target) {
            right = mid;
        } else {
            left = mid + 1;
        }
    }

    return left;
}
`,CS=`#include <vector>

using namespace std;


int fn(vector<int>& arr, int target) {
    int left = 0;
    int right = arr.size();

    while (left < right) {
        int mid = left + (right - left) / 2;

        if (arr[mid] >= target) {
            right = mid;
        } else {
            left = mid + 1;
        }
    }

    return left;
}
`,DS=`def fn(arr, target):
    left = 0
    right = len(arr)

    while left < right:
        mid = (left + right) // 2

        if arr[mid] > target:
            right = mid
        else:
            left = mid + 1

    return left
`,RS=`const fn = (arr, target) => {
    let left = 0
    let right = arr.length

    while (left < right) {
        let mid = Math.floor((left + right) / 2)

        if (arr[mid] > target) {
            right = mid
        } else {
            left = mid + 1
        }
    }

    return left
}
`,LS=`public int fn(int[] arr, int target) {
    int left = 0;
    int right = arr.length;

    while (left < right) {
        int mid = left + (right - left) / 2;

        if (arr[mid] > target) {
            right = mid;
        } else {
            left = mid + 1;
        }
    }

    return left;
}
`,jS=`#include <vector>

using namespace std;


int fn(vector<int>& arr, int target) {
    int left = 0;
    int right = arr.size();

    while (left < right) {
        int mid = left + (right - left) / 2;

        if (arr[mid] > target) {
            right = mid;
        } else {
            left = mid + 1;
        }
    }

    return left;
}
`,zS=`def is_power_of_two(num: int) -> bool:
    return (num & (num - 1)) == 0
`,BS=`const isPowerOfTwo = (num) => {
    return (num & (num - 1)) === 0
}
`,qS=`public boolean isPowerOfTwo(int num) {
    return (num & (num - 1)) == 0;
}
`,US=`bool is_power_of_two(int num) {
    return (num & (num - 1)) == 0;
}
`,HS=`def clear_kth_bit(num: int, k: int) -> int:
    return num & ~(1 << k)
`,YS=`const clearKthBit = (num, k) => {
    return num & ~(1 << k)
}
`,KS=`public int clearKthBit(int num, int k) {
    return num & ~(1 << k);
}
`,GS=`int clear_kth_bit(int num, int k) {
    return num & ~(1 << k);
}
`,VS=`def count_set_bits(num: int) -> int:
    return bin(num).count('1')
`,IS=`const countSetBits = (num) => {
    return num.toString(2).split('1').length - 1
}
`,QS=`public int countSetBits(int num) {
    int count = 0;

    while (num > 0) {
        count += num & 1;
        num >>= 1;
    }

    return count;
}
`,XS=`int count_set_bits(int num) {
    int count = 0;

    while (num) {
        count += num & 1;
        num >>= 1;
    }

    return count;
}
`,JS=`def divide_by_power_of_two(num: int, k: int) -> int:
    return num >> k
`,ZS=`const divideByPowerOfTwo = (num, k) => {
    return num >> k;
}
`,PS=`public int divideByPowerOfTwo(int num, int k) {
    return num >> k;
}
`,FS=`int divide_by_power_of_two(int num, int k) {
    return num >> k;
}
`,WS=`def get_rightmost_set_bit(num: int) -> int:
    return num & -num
`,$S=`const getRightmostSetBit = (num) => {
    return num & -num
}
`,n2=`public int getRightmostSetBit(int num) {
    return num & -num;
}
`,e2=`int get_rightmost_set_bit(int num) {
    return num & -num;
}
`,t2=`def multiply_by_power_of_two(num: int, k: int) -> int:
    return num << k
`,a2=`const multiplyByPowerOfTwo = (num, k) => {
    return num << k
}
`,i2=`public int multiplyByPowerOfTwo(int num, int k) {
    return num << k;
}
`,l2=`int multiply_by_power_of_two(int num, int k) {
    return num << k;
}
`,r2=`def set_kth_bit(num: int, k: int) -> int:
    return num | (1 << k)
`,s2=`const setKthBit = (num, k) => {
    return num | (1 << k)
}
`,o2=`public int setKthBit(int num, int k) {
    return num | (1 << k);
}
`,u2=`int set_kth_bit(int num, int k) {
    return num | (1 << k);
}
`,c2=`def swap_variables(num1: int, num2: int) -> tuple:
    num1 ^= num2
    num2 ^= num1
    num1 ^= num2
    return num1, num2
`,d2=`const swapVariables = (num1, num2) => {
    num1 ^= num2
    num2 ^= num1
    num1 ^= num2
    return [num1, num2]
}
`,f2=`public int[] swapVariables(int num1, int num2) {
    num1 ^= num2;
    num2 ^= num1;
    num1 ^= num2;
    return new int[] { num1, num2 };
}
`,h2=`#include <tuple>

using namespace std;


tuple<int, int> swap_variables(int num1, int num2) {
    num1 ^= num2;
    num2 ^= num1;
    num1 ^= num2;
    return std::make_tuple(num1, num2);
}
`,m2=`def test_kth_bit(num: int, k: int) -> bool:
    return num & (1 << k) != 0
`,p2=`const testKthBit = (num, k) => {
    return num & (1 << k) !== 0
}
`,g2=`public boolean testKthBit(int num, int k) {
    return (num & (1 << k)) != 0;
}
`,v2=`bool test_kth_bit(int num, int k) {
    return (num & (1 << k)) != 0;
}
`,b2=`def toggle_kth_bit(num: int, k: int) -> int:
    return num ^ (1 << k)
`,y2=`const toggleKthBit = (num, k) => {
    return num ^ (1 << k)
}
`,_2=`public int toggleKthBit(int num, int k) {
    return num ^ (1 << k);
}
`,S2=`int toggle_kth_bit(int num, int k) {
    return num ^ (1 << k);
}
`,w2=`def fn(weights, values, capacity):
    dp = [0] * (capacity + 1)

    for w, v in zip(weights, values):
        # iterate capacity backward so each item is used at most once
        for c in range(capacity, w - 1, -1):
            # TODO: transition (max value, |= for subset sum, or += for count)
            dp[c] = max(dp[c], dp[c - w] + v)

    return dp[capacity]
`,T2=`const fn = (weights, values, capacity) => {
    const dp = new Array(capacity + 1).fill(0)

    for (let i = 0; i < weights.length; i++) {
        const w = weights[i]
        const v = values[i]
        // iterate capacity backward so each item is used at most once
        for (let c = capacity; c >= w; c--) {
            // TODO: transition (max value, ||= for subset sum, or += for count)
            dp[c] = Math.max(dp[c], dp[c - w] + v)
        }
    }

    return dp[capacity]
}
`,E2=`public int fn(int[] weights, int[] values, int capacity) {
    int[] dp = new int[capacity + 1];

    for (int i = 0; i < weights.length; i++) {
        int w = weights[i];
        int v = values[i];
        // iterate capacity backward so each item is used at most once
        for (int c = capacity; c >= w; c--) {
            // TODO: transition (max value, |= for subset sum, or += for count)
            dp[c] = Math.max(dp[c], dp[c - w] + v);
        }
    }

    return dp[capacity];
}
`,O2=`#include <algorithm>
#include <vector>

using namespace std;


int fn(vector<int>& weights, vector<int>& values, int capacity) {
    vector<int> dp(capacity + 1, 0);

    for (int i = 0; i < (int)weights.size(); i++) {
        int w = weights[i];
        int v = values[i];
        // iterate capacity backward so each item is used at most once
        for (int c = capacity; c >= w; c--) {
            // TODO: transition (max value, |= for subset sum, or += for count)
            dp[c] = max(dp[c], dp[c - w] + v);
        }
    }

    return dp[capacity];
}
`,x2=`def fn(arr):
    if BASE_CASE:
        return 0

    dp = [BASE_CASE] * (STATE_FOR_WHOLE_INPUT + 1)

    for STATE in range(SMALLEST_SUBPROBLEM, STATE_FOR_WHOLE_INPUT + 1):
        if BASE_CASE:
            dp[STATE] = BASE_CASE
        else:
            dp[STATE] = RECURRENCE_RELATION(STATE)

    return dp[STATE_FOR_WHOLE_INPUT]
`,N2=`const fn = (arr) => {
    const dp = new Array(STATE_FOR_WHOLE_INPUT + 1).fill(BASE_CASE)

    for (let state = SMALLEST_SUBPROBLEM; state <= STATE_FOR_WHOLE_INPUT; state++) {
        if (BASE_CASE) {
            dp[state] = BASE_CASE
        } else {
            dp[state] = RECURRENCE_RELATION(state)
        }
    }

    return dp[STATE_FOR_WHOLE_INPUT]
}
`,A2=`import java.util.Arrays;


public int fn(int[] arr) {
    if (BASE_CASE) {
        return 0;
    }

    int[] dp = new int[STATE_FOR_WHOLE_INPUT + 1];
    Arrays.fill(dp, BASE_CASE);

    for (int STATE = SMALLEST_SUBPROBLEM; STATE <= STATE_FOR_WHOLE_INPUT; STATE++) {
        if (BASE_CASE) {
            dp[STATE] = BASE_CASE;
        } else {
            dp[STATE] = RECURRENCE_RELATION(STATE);
        }
    }

    return dp[STATE_FOR_WHOLE_INPUT];
}
`,k2=`#include <vector>
#include <algorithm>

using namespace std;


int fn(int arr[], int size) {
    if (BASE_CASE) {
        return 0;
    }

    vector<int> dp(STATE_FOR_WHOLE_INPUT + 1, BASE_CASE);

    for (int state = SMALLEST_SUBPROBLEM; state <= STATE_FOR_WHOLE_INPUT; ++state) {
        if (BASE_CASE) {
            dp[state] = BASE_CASE;
        } else {
            dp[state] = RECURRENCE_RELATION(state);
        }
    }

    return dp[STATE_FOR_WHOLE_INPUT];
}
`,M2=`def kadane(arr: list[int]) -> int:
    curr_sub = max_sub = arr[0]

    for num in arr[1:]:
        curr_sub = max(curr_sub + num, num)
        max_sub = max(max_sub, curr_sub)

    return max_sub
`,C2=`const kadane = (arr) => {
    let currSub = arr[0]
    let maxSub = arr[0]

    for (let i = 1; i < arr.length; i++) {
        currSub = Math.max(currSub + arr[i], arr[i])
        maxSub = Math.max(maxSub, currSub)
    }

    return maxSub
}
`,D2=`public int kadane(int[] arr) {
    int currSub = arr[0];
    int maxSub = arr[0];

    for (int i = 1; i < arr.length; i++) {
        currSub = Math.max(currSub + arr[i], arr[i]);
        maxSub = Math.max(maxSub, currSub);
    }

    return maxSub;
}
`,R2=`#include <vector>
#include <algorithm>

using namespace std;


int kadane(vector<int>& arr) {
    int curr_sub = arr[0];
    int max_sub = arr[0];

    for (size_t i = 1; i < arr.size(); ++i) {
        curr_sub = max(curr_sub + arr[i], arr[i]);
        max_sub = max(max_sub, curr_sub);
    }

    return max_sub;
}
`,L2=`def fn(arr):
    n = len(arr)
    if n == 0:
        return 0

    dp = [1] * n

    for i in range(n):
        for j in range(i):
            if CONDITION(arr[j], arr[i]):
                # TODO: transition extending subsequence ending at j
                dp[i] = max(dp[i], dp[j] + 1)

    return max(dp)
`,j2=`const fn = (arr) => {
    const n = arr.length
    if (n === 0) return 0

    const dp = new Array(n).fill(1)
    let ans = 1

    for (let i = 0; i < n; i++) {
        for (let j = 0; j < i; j++) {
            if (CONDITION(arr[j], arr[i])) {
                // TODO: transition extending subsequence ending at j
                dp[i] = Math.max(dp[i], dp[j] + 1)
            }
        }
        ans = Math.max(ans, dp[i])
    }

    return ans
}
`,z2=`import java.util.Arrays;


public int fn(int[] arr) {
    int n = arr.length;
    if (n == 0) return 0;

    int[] dp = new int[n];
    Arrays.fill(dp, 1);
    int ans = 1;

    for (int i = 0; i < n; i++) {
        for (int j = 0; j < i; j++) {
            if (CONDITION(arr[j], arr[i])) {
                // TODO: transition extending subsequence ending at j
                dp[i] = Math.max(dp[i], dp[j] + 1);
            }
        }
        ans = Math.max(ans, dp[i]);
    }

    return ans;
}
`,B2=`#include <algorithm>
#include <vector>

using namespace std;


int fn(vector<int>& arr) {
    int n = arr.size();
    if (n == 0) return 0;

    vector<int> dp(n, 1);
    int ans = 1;

    for (int i = 0; i < n; i++) {
        for (int j = 0; j < i; j++) {
            if (CONDITION(arr[j], arr[i])) {
                // TODO: transition extending subsequence ending at j
                dp[i] = max(dp[i], dp[j] + 1);
            }
        }
        ans = max(ans, dp[i]);
    }

    return ans;
}
`,q2=`def fn(s1, s2):
    m, n = len(s1), len(s2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]

    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if s1[i - 1] == s2[j - 1]:
                # TODO: match transition
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                # TODO: mismatch transition (LCS max or edit distance min)
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])

    return dp[m][n]
`,U2=`const fn = (s1, s2) => {
    const m = s1.length
    const n = s2.length
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0))

    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            if (s1[i - 1] === s2[j - 1]) {
                // TODO: match transition
                dp[i][j] = dp[i - 1][j - 1] + 1
            } else {
                // TODO: mismatch transition (LCS max or edit distance min)
                dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1])
            }
        }
    }

    return dp[m][n]
}
`,H2=`public int fn(String s1, String s2) {
    int m = s1.length();
    int n = s2.length();
    int[][] dp = new int[m + 1][n + 1];

    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (s1.charAt(i - 1) == s2.charAt(j - 1)) {
                // TODO: match transition
                dp[i][j] = dp[i - 1][j - 1] + 1;
            } else {
                // TODO: mismatch transition (LCS max or edit distance min)
                dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
            }
        }
    }

    return dp[m][n];
}
`,Y2=`#include <algorithm>
#include <string>
#include <vector>

using namespace std;


int fn(const string& s1, const string& s2) {
    int m = s1.size();
    int n = s2.size();
    vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));

    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (s1[i - 1] == s2[j - 1]) {
                // TODO: match transition
                dp[i][j] = dp[i - 1][j - 1] + 1;
            } else {
                // TODO: mismatch transition (LCS max or edit distance min)
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]);
            }
        }
    }

    return dp[m][n];
}
`,K2=`def fn(arr):
    @cache
    def dp(STATE):
        if BASE_CASE:
            return 0
        return RECURRENCE_RELATION(STATE)

    return dp(STATE_FOR_WHOLE_INPUT)
`,G2=`const fn = (arr) => {
    const dp = (STATE) => {
        if (BASE_CASE) {
            return 0
        }

        if (memo[STATE] != -1) {
            return memo[STATE]
        }

        let ans = RECURRENCE_RELATION(STATE)
        memo[STATE] = ans

        return ans
    }

    let memo = ARRAY_SIZED_ACCORDING_TO_STATE

    return dp(STATE_FOR_WHOLE_INPUT)
}
`,V2=`import java.util.HashMap;
import java.util.Map;


Map<STATE, Integer> memo = new HashMap<>();

public int fn(int[] arr) {
    return dp(STATE_FOR_WHOLE_INPUT, arr);
}

public int dp(STATE, int[] arr) {
    if (BASE_CASE) {
        return 0;
    }

    if (memo.contains(STATE)) {
        return memo.get(STATE);
    }

    int ans = RECURRENCE_RELATION(STATE);
    memo.put(STATE, ans);
    return ans;
}
`,I2=`#include <unordered_map>

using namespace std;


unordered_map<STATE, int> memo;

int fn(vector<int>& arr) {
    return dp(STATE_FOR_WHOLE_INPUT, arr);
}

int dp(STATE, vector<int>& arr) {
    if (BASE_CASE) {
        return 0;
    }

    if (memo.find(STATE) != memo.end()) {
        return memo[STATE];
    }

    int ans = RECURRENCE_RELATION(STATE);
    memo[STATE] = ans;
    return ans;
}
`,Q2=`def fn(weights, values, target):
    dp = [0] * (target + 1)

    for w, v in zip(weights, values):
        # iterate capacity forward so each item can be reused
        for c in range(w, target + 1):
            # TODO: transition (max value, min coins, or += for count)
            dp[c] = max(dp[c], dp[c - w] + v)

    return dp[target]
`,X2=`const fn = (weights, values, target) => {
    const dp = new Array(target + 1).fill(0)

    for (let i = 0; i < weights.length; i++) {
        const w = weights[i]
        const v = values[i]
        // iterate capacity forward so each item can be reused
        for (let c = w; c <= target; c++) {
            // TODO: transition (max value, min coins, or += for count)
            dp[c] = Math.max(dp[c], dp[c - w] + v)
        }
    }

    return dp[target]
}
`,J2=`public int fn(int[] weights, int[] values, int target) {
    int[] dp = new int[target + 1];

    for (int i = 0; i < weights.length; i++) {
        int w = weights[i];
        int v = values[i];
        // iterate capacity forward so each item can be reused
        for (int c = w; c <= target; c++) {
            // TODO: transition (max value, min coins, or += for count)
            dp[c] = Math.max(dp[c], dp[c - w] + v);
        }
    }

    return dp[target];
}
`,Z2=`#include <algorithm>
#include <vector>

using namespace std;


int fn(vector<int>& weights, vector<int>& values, int target) {
    vector<int> dp(target + 1, 0);

    for (int i = 0; i < (int)weights.size(); i++) {
        int w = weights[i];
        int v = values[i];
        // iterate capacity forward so each item can be reused
        for (int c = w; c <= target; c++) {
            // TODO: transition (max value, min coins, or += for count)
            dp[c] = max(dp[c], dp[c - w] + v);
        }
    }

    return dp[target];
}
`,P2=`from typing import Any


class HashMap:
    def __init__(self) -> None:
        self.size = 100000
        self.bucket = [None] * self.size

    def _hash(self, key: int) -> int:
        return hash(key) % self.size

    def __setitem__(self, key: int, value: Any) -> None:
        self.bucket[self._hash(key)] = value

    def __getitem__(self, key: int) -> Any:
        return self.bucket[self._hash(key)]

    def __delitem__(self, key: int) -> None:
        self.bucket[self._hash(key)] = None
`,F2=`class HashMap {
    constructor() {
        this.size = 100000
        this.bucket = new Array(this.size).fill(null)
    }

    _hash(key) {
        return key % this.size
    }

    setItem(key, value) {
        this.bucket[this._hash(key)] = value
    }

    getItem(key) {
        return this.bucket[this._hash(key)]
    }

    deleteItem(key) {
        this.bucket[this._hash(key)] = null
    }
}
`,W2=`public class HashMap {
    private int size;
    private Object[] bucket;

    public HashMap() {
        size = 100000;
        bucket = new Object[size];
    }

    private int hash(int key) {
        return key % size;
    }

    public void put(int key, Object value) {
        bucket[hash(key)] = value;
    }

    public Object get(int key) {
        return bucket[hash(key)];
    }

    public void remove(int key) {
        bucket[hash(key)] = null;
    }
}
`,$2=`#include <iostream>
#include <vector>

using namespace std;


template<typename KeyType, typename ValueType>
class HashMap {
private:
    const size_t size = 100000;
    vector<pair<KeyType, ValueType>> buckets[size];

    size_t hash(const KeyType& key) {
        return hash<KeyType>{}(key) % size;
    }

public:
    HashMap() {}

    void setItem(const KeyType& key, const ValueType& value) {
        size_t index = hash(key);

        for (auto& pair : buckets[index]) {
            if (pair.first == key) {
                pair.second = value;
                return;
            }
        }

        buckets[index].emplace_back(key, value);
    }

    ValueType& getItem(const KeyType& key) {
        size_t index = hash(key);

        for (auto& pair : buckets[index]) {
            if (pair.first == key) {
                return pair.second;
            }
        }

        throw out_of_range("Key not found");
    }

    void delItem(const KeyType& key) {
        size_t index = hash(key);

        for (auto it = buckets[index].begin(); it != buckets[index].end(); ++it) {
            if (it->first == key) {
                buckets[index].erase(it);
                return;
            }
        }
    }
};
`,nw=`class Node:
    def __init__(self, key=0, val=0):
        self.key = key
        self.val = val
        self.prev = None
        self.next = None


class LRUCache:
    def __init__(self, capacity):
        self.capacity = capacity
        self.cache = {}
        self.head = Node()
        self.tail = Node()
        self.head.next = self.tail
        self.tail.prev = self.head

    def _remove(self, node):
        node.prev.next = node.next
        node.next.prev = node.prev

    def _add_to_front(self, node):
        node.prev = self.head
        node.next = self.head.next
        self.head.next.prev = node
        self.head.next = node

    def get(self, key):
        if key not in self.cache:
            return -1
        node = self.cache[key]
        self._remove(node)
        self._add_to_front(node)
        return node.val

    def put(self, key, val):
        if key in self.cache:
            self._remove(self.cache[key])
        node = Node(key, val)
        self.cache[key] = node
        self._add_to_front(node)

        if len(self.cache) > self.capacity:
            lru = self.tail.prev
            self._remove(lru)
            del self.cache[lru.key]
`,ew=`class Node {
    constructor(key = 0, val = 0) {
        this.key = key
        this.val = val
        this.prev = null
        this.next = null
    }
}

class LRUCache {
    constructor(capacity) {
        this.capacity = capacity
        this.cache = new Map()
        this.head = new Node()
        this.tail = new Node()
        this.head.next = this.tail
        this.tail.prev = this.head
    }

    _remove(node) {
        node.prev.next = node.next
        node.next.prev = node.prev
    }

    _addToFront(node) {
        node.prev = this.head
        node.next = this.head.next
        this.head.next.prev = node
        this.head.next = node
    }

    get(key) {
        if (!this.cache.has(key)) return -1
        const node = this.cache.get(key)
        this._remove(node)
        this._addToFront(node)
        return node.val
    }

    put(key, val) {
        if (this.cache.has(key)) {
            this._remove(this.cache.get(key))
        }
        const node = new Node(key, val)
        this.cache.set(key, node)
        this._addToFront(node)

        if (this.cache.size > this.capacity) {
            const lru = this.tail.prev
            this._remove(lru)
            this.cache.delete(lru.key)
        }
    }
}
`,tw=`import java.util.HashMap;
import java.util.Map;


class LRUCache {
    private static class Node {
        int key;
        int val;
        Node prev;
        Node next;

        Node(int key, int val) {
            this.key = key;
            this.val = val;
        }
    }

    private final int capacity;
    private final Map<Integer, Node> cache;
    private final Node head;
    private final Node tail;

    public LRUCache(int capacity) {
        this.capacity = capacity;
        this.cache = new HashMap<>();
        this.head = new Node(0, 0);
        this.tail = new Node(0, 0);
        head.next = tail;
        tail.prev = head;
    }

    private void remove(Node node) {
        node.prev.next = node.next;
        node.next.prev = node.prev;
    }

    private void addToFront(Node node) {
        node.prev = head;
        node.next = head.next;
        head.next.prev = node;
        head.next = node;
    }

    public int get(int key) {
        if (!cache.containsKey(key)) return -1;
        Node node = cache.get(key);
        remove(node);
        addToFront(node);
        return node.val;
    }

    public void put(int key, int val) {
        if (cache.containsKey(key)) {
            remove(cache.get(key));
        }
        Node node = new Node(key, val);
        cache.put(key, node);
        addToFront(node);

        if (cache.size() > capacity) {
            Node lru = tail.prev;
            remove(lru);
            cache.remove(lru.key);
        }
    }
}
`,aw=`#include <unordered_map>

using namespace std;


class LRUCache {
private:
    struct Node {
        int key;
        int val;
        Node* prev;
        Node* next;
        Node(int k = 0, int v = 0) : key(k), val(v), prev(nullptr), next(nullptr) {}
    };

    int capacity;
    unordered_map<int, Node*> cache;
    Node* head;
    Node* tail;

    void remove(Node* node) {
        node->prev->next = node->next;
        node->next->prev = node->prev;
    }

    void addToFront(Node* node) {
        node->prev = head;
        node->next = head->next;
        head->next->prev = node;
        head->next = node;
    }

public:
    LRUCache(int capacity) : capacity(capacity) {
        head = new Node();
        tail = new Node();
        head->next = tail;
        tail->prev = head;
    }

    int get(int key) {
        if (!cache.count(key)) return -1;
        Node* node = cache[key];
        remove(node);
        addToFront(node);
        return node->val;
    }

    void put(int key, int val) {
        if (cache.count(key)) {
            Node* old = cache[key];
            remove(old);
            delete old;
        }
        Node* node = new Node(key, val);
        cache[key] = node;
        addToFront(node);

        if ((int)cache.size() > capacity) {
            Node* lru = tail->prev;
            remove(lru);
            cache.erase(lru->key);
            delete lru;
        }
    }
};
`,iw=`class TrieNode:
    def __init__(self) -> None:
        self.children = {}
        self.is_word = False


class Trie:
    def __init__(self) -> None:
        self.root = TrieNode()

    def build(self, words: list[str]) -> None:
        for word in words:
            self.insert(word)

    def insert(self, word: str) -> None:
        node = self.root

        for char in word:
            if char not in node.children:
                node.children[char] = TrieNode()
            node = node.children[char]

        node.is_word = True

    def search(self, word: str) -> bool:
        node = self.root

        for char in word:
            if char not in node.children:
                return False
            node = node.children[char]

        return node.is_word

    def starts_with(self, prefix: str) -> bool:
        node = self.root

        for char in prefix:
            if char not in node.children:
                return False
            node = node.children[char]

        return True

    def collect_words(self, node: TrieNode, prefix: str) -> list[str]:
        words = []

        if node.is_word:
            words.append(prefix)

        for char, child_node in node.children.items():
            words.extend(self.collect_words(child_node, prefix + char))

        return words

    def __repr__(self) -> str:
        return 'Trie:\\n' + self._print_trie(self.root)

    def _print_trie(self, node: TrieNode | None, level: int = 0, prefix: str = '') -> str:
        output = ''
        prefix_str = '    ' * level + prefix

        if not node:
            return output

        if node.is_word:
            output += prefix_str + ' ├─ ' + '(*)' + '\\n'

        for i, (char, child_node) in enumerate(node.children.items()):
            is_last = i == len(node.children) - 1
            marker = '└─ ' if is_last else '├─ '
            output += prefix_str + marker + char + '\\n'
            output += self._print_trie(child_node, level + 1, '    │' if not is_last else '     ')

        return output
`,lw=`class TrieNode {
    constructor() {
        this.children = {}
        this.isWord = false
    }
}

class Trie {
    constructor() {
        this.root = new TrieNode()
    }

    build(words) {
        for (const word of words) {
            this.insert(word)
        }
    }

    insert(word) {
        let node = this.root

        for (const char of word) {
            if (!(char in node.children)) {
                node.children[char] = new TrieNode()
            }
            node = node.children[char]
        }

        node.isWord = true
    }

    search(word) {
        let node = this.root

        for (const char of word) {
            if (!(char in node.children)) {
                return false
            }
            node = node.children[char]
        }

        return node.isWord
    }

    startsWith(prefix) {
        let node = this.root

        for (const char of prefix) {
            if (!(char in node.children)) {
                return false
            }
            node = node.children[char]
        }

        return true
    }

    collectWords(node, prefix) {
        const words = []

        if (node.isWord) {
            words.push(prefix)
        }

        for (const [char, childNode] of Object.entries(node.children)) {
            words.push(...this.collectWords(childNode, prefix + char))
        }

        return words
    }

    toString() {
        return 'Trie:\\n' + this._printTrie(this.root)
    }

    _printTrie(node, level = 0, prefix = '') {
        let output = ''
        const prefixStr = '    '.repeat(level) + prefix

        if (!node) {
            return output
        }

        if (node.isWord) {
            output += prefixStr + ' ├─ ' + '(*)' + '\\n'
        }

        const children = Object.entries(node.children)
        children.forEach(([char, childNode], i) => {
            const isLast = i === children.length - 1
            const marker = isLast ? '└─ ' : '├─ '
            output += prefixStr + marker + char + '\\n'
            output += this._printTrie(childNode, level + 1, isLast ? '     ' : '    │')
        })

        return output
    }
}
`,rw=`import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;


class TrieNode {
    Map<Character, TrieNode> children;
    boolean isWord;

    public TrieNode() {
        this.children = new HashMap<>();
        this.isWord = false;
    }
}

class Trie {
    TrieNode root;

    public Trie() {
        this.root = new TrieNode();
    }

    public void build(String[] words) {
        for (String word : words) {
            insert(word);
        }
    }

    public void insert(String word) {
        TrieNode node = root;

        for (char ch : word.toCharArray()) {
            if (!node.children.containsKey(ch)) {
                node.children.put(ch, new TrieNode());
            }
            node = node.children.get(ch);
        }

        node.isWord = true;
    }

    public boolean search(String word) {
        TrieNode node = root;

        for (char ch : word.toCharArray()) {
            if (!node.children.containsKey(ch)) {
                return false;
            }
            node = node.children.get(ch);
        }

        return node.isWord;
    }

    public boolean startsWith(String prefix) {
        TrieNode node = root;

        for (char ch : prefix.toCharArray()) {
            if (!node.children.containsKey(ch)) {
                return false;
            }
            node = node.children.get(ch);
        }

        return true;
    }

    public List<String> collectWords(TrieNode node, String prefix) {
        List<String> words = new ArrayList<>();

        if (node.isWord) {
            words.add(prefix);
        }

        for (Map.Entry<Character, TrieNode> entry : node.children.entrySet()) {
            words.addAll(collectWords(entry.getValue(), prefix + entry.getKey()));
        }

        return words;
    }

    @Override
    public String toString() {
        return "Trie:\\n" + printTrie(root, 0, null);
    }

    private String printTrie(TrieNode node, int level, String prefix) {
        StringBuilder output = new StringBuilder();
        String prefixStr = "\\t".repeat(level) + prefix;

        if (node == null) {
            return output.toString();
        }

        if (node.isWord) {
            output.append(prefixStr).append(" ├─ ").append("(*)").append("\\n");
        }

        int i = 0;

        for (Map.Entry<Character, TrieNode> entry : node.children.entrySet()) {
            boolean isLast = i == node.children.size() - 1;
            String marker = isLast ? "└─ " : "├─ ";
            output.append(prefixStr).append(marker).append(entry.getKey()).append("\\n");
            output.append(printTrie(entry.getValue(), level + 1, isLast ? "    │" : "     "));
            i++;
        }

        return output.toString();
    }
}
`,sw=`#include <iostream>
#include <unordered_map>
#include <vector>
#include <memory>

using namespace std;


class TrieNode {
public:
    unordered_map<char, shared_ptr<TrieNode>> children;
    bool is_word;

    TrieNode() : is_word(false) {}
};

class Trie {
private:
    shared_ptr<TrieNode> root;

public:
    Trie() : root(make_shared<TrieNode>()) {}

    void build(const vector<string>& words) {
        for (const auto& word : words) {
            insert(word);
        }
    }

    void insert(const string& word) {
        shared_ptr<TrieNode> node = root;

        for (char ch : word) {
            if (node->children.find(ch) == node->children.end()) {
                node->children[ch] = make_shared<TrieNode>();
            }
            node = node->children[ch];
        }

        node->is_word = true;
    }

    bool search(const string& word) {
        shared_ptr<TrieNode> node = root;

        for (char ch : word) {
            if (node->children.find(ch) == node->children.end()) {
                return false;
            }
            node = node->children[ch];
        }

        return node->is_word;
    }

    bool startsWith(const string& prefix) {
        shared_ptr<TrieNode> node = root;

        for (char ch : prefix) {
            if (node->children.find(ch) == node->children.end()) {
                return false;
            }
            node = node->children[ch];
        }

        return true;
    }

    vector<string> collectWords(shared_ptr<TrieNode> node, const string& prefix) {
        vector<string> words;

        if (node->is_word) {
            words.push_back(prefix);
        }

        for (const auto& [ch, childNode] : node->children) {
            auto childWords = collectWords(childNode, prefix + ch);
            words.insert(words.end(), childWords.begin(), childWords.end());
        }

        return words;
    }

    vector<string> collectWords() {
        return collectWords(root, "");
    }
};
`,ow=`class UnionFind:
    def __init__(self, n: int) -> None:
        self.root = list(range(n))

    def find(self, a: int) -> int:
        return a if a == self.root[a] else self.find(self.root[a])

    def union(self, a: int, b: int) -> None:
        self.root[self.find(a)] = self.find(b)

    def connected(self, a: int, b: int) -> bool:
        return self.find(a) == self.find(b)

    def __repr__(self) -> str:
        n = len(self.root)
        lines = []
        components = {}

        for i in range(n):
            root = self.find(i)

            if root not in components:
                components[root] = []

            components[root].append(i)

        for component in components.values():
            lines.append(' - '.join(f'({node})' for node in component))

        return '\\n'.join(lines)
`,uw=`class UnionFind {
    constructor(n) {
        this.root = [...Array(n).keys()]
    }

    find(a) {
        return a === this.root[a] ? a : this.find(this.root[a])
    }

    union(a, b) {
        this.root[this.find(a)] = this.find(b)
    }

    connected(a, b) {
        return this.find(a) === this.find(b)
    }

    toString() {
        const n = this.root.length
        const lines = []
        const components = {}

        for (let i = 0; i < n; i++) {
            const root = this.find(i)

            if (!(root in components)) {
                components[root] = []
            }

            components[root].push(i)
        }

        for (const component of Object.values(components)) {
            lines.push(\`(\${component.join(' - ')})\`)
        }

        return lines.join('\\n')
    }
}
`,cw=`import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;


public class UnionFind {
    private int[] root;

    public UnionFind(int n) {
        this.root = new int[n];
        for (int i = 0; i < n; i++) {
            this.root[i] = i;
        }
    }

    public int find(int a) {
        if (a == root[a]) {
            return a;
        }
        return root[a] = find(root[a]);
    }

    public void union(int a, int b) {
        root[find(a)] = find(b);
    }

    public boolean connected(int a, int b) {
        return find(a) == find(b);
    }

    @Override
    public String toString() {
        int n = root.length;
        List<List<Integer>> components = new ArrayList<>();
        Map<Integer, List<Integer>> componentMap = new HashMap<>();

        for (int i = 0; i < n; i++) {
            int root = find(i);

            if (!componentMap.containsKey(root)) {
                componentMap.put(root, new ArrayList<>());
            }

            componentMap.get(root).add(i);
        }

        StringBuilder sb = new StringBuilder();

        for (List<Integer> component : componentMap.values()) {
            sb.append(" - ").append(component);
        }

        return sb.toString();
    }
}
`,dw=`#include <iostream>
#include <string>
#include <vector>

using namespace std;


class UnionFind {
private:
    vector<int> root;

public:
    UnionFind(int n) : root(n) {
        for (int i = 0; i < n; ++i) {
            root[i] = i;
        }
    }

    int find(int a) {
        return a == root[a] ? a : root[a] = find(root[a]);
    }

    void unionSets(int a, int b) {
        root[find(a)] = find(b);
    }

    bool connected(int a, int b) {
        return find(a) == find(b);
    }

    string toString() {
        int n = root.size();
        vector<vector<int>> components(n);

        for (int i = 0; i < n; ++i) {
            components[find(i)].push_back(i);
        }

        string result;

        for (const auto& component : components) {
            if (!component.empty()) {
                for (int node : component) {
                    result += "(" + to_string(node) + ") - ";
                }
                result.pop_back();
                result.pop_back();
                result += "\\n";
            }
        }

        return result;
    }
};
`,fw=`class UnionFind:
    def __init__(self, n: int) -> None:
        self.root = list(range(n))
        self.rank = [1] * n

    def find(self, a: int) -> int:
        return a if a == self.root[a] else self.find(self.root[a])

    def union(self, a: int, b: int) -> None:
        root_a = self.find(a)
        root_b = self.find(b)

        if root_a != root_b:
            if self.rank[root_a] < self.rank[root_b]:
                self.root[root_a] = root_b
            elif self.rank[root_a] > self.rank[root_b]:
                self.root[root_b] = root_a
            else:
                self.root[root_b] = root_a
                self.rank[root_a] += 1

    def connected(self, a: int, b: int) -> bool:
        return self.find(a) == self.find(b)

    def __repr__(self) -> str:
        n = len(self.root)
        lines = []
        components = {}

        for i in range(n):
            root = self.find(i)

            if root not in components:
                components[root] = []

            components[root].append(i)

        for component in components.values():
            lines.append(' - '.join(f'({node})' for node in component))

        return '\\n'.join(lines)
`,hw=`class UnionFind {
    constructor(n) {
        this.root = [...Array(n).keys()]
        this.rank = Array(n).fill(1)
    }

    find(a) {
        return a === this.root[a] ? a : this.find(this.root[a])
    }

    union(a, b) {
        const rootA = this.find(a)
        const rootB = this.find(b)

        if (rootA !== rootB) {
            if (this.rank[rootA] < this.rank[rootB]) {
                this.root[rootA] = rootB
            } else if (this.rank[rootA] > this.rank[rootB]) {
                this.root[rootB] = rootA
            } else {
                this.root[rootB] = rootA
                this.rank[rootA]++
            }
        }
    }

    connected(a, b) {
        return this.find(a) === this.find(b)
    }

    toString() {
        const n = this.root.length
        const lines = []
        const components = {}

        for (let i = 0; i < n; i++) {
            const root = this.find(i)

            if (!(root in components)) {
                components[root] = []
            }

            components[root].push(i)
        }

        for (const component of Object.values(components)) {
            lines.push(component.map(node => \`(\${node})\`).join(' - '))
        }

        return lines.join('\\n')
    }
}
`,mw=`import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;


class UnionFind {
    int[] root;
    int[] rank;

    public UnionFind(int n) {
        this.root = new int[n];
        this.rank = new int[n];

        for (int i = 0; i < n; i++) {
            this.root[i] = i;
            this.rank[i] = 1;
        }
    }

    public int find(int a) {
        if (a == root[a]) {
            return a;
        }
        return root[a] = find(root[a]);
    }

    public void union(int a, int b) {
        int rootA = find(a);
        int rootB = find(b);

        if (rootA != rootB) {
            if (rank[rootA] < rank[rootB]) {
                root[rootA] = rootB;
            } else if (rank[rootA] > rank[rootB]) {
                root[rootB] = rootA;
            } else {
                root[rootB] = rootA;
                rank[rootA]++;
            }
        }
    }

    public boolean connected(int a, int b) {
        return find(a) == find(b);
    }

    @Override
    public String toString() {
        int n = root.length;
        Map<Integer, List<Integer>> componentMap = new HashMap<>();

        for (int i = 0; i < n; i++) {
            int root = find(i);

            if (!componentMap.containsKey(root)) {
                componentMap.put(root, new ArrayList<>());
            }

            componentMap.get(root).add(i);
        }

        StringBuilder sb = new StringBuilder();

        for (List<Integer> component : componentMap.values()) {
            sb.append(" - ").append(component);
        }

        return sb.toString();
    }
}
`,pw=`#include <iostream>
#include <string>
#include <vector>

using namespace std;


class UnionFind {
private:
    vector<int> root;
    vector<int> rank;

public:
    UnionFind(int n) : root(n), rank(n, 1) {
        for (int i = 0; i < n; ++i) {
            root[i] = i;
        }
    }

    int find(int a) {
        return a == root[a] ? a : root[a] = find(root[a]);
    }

    void unionSets(int a, int b) {
        int rootA = find(a);
        int rootB = find(b);

        if (rootA != rootB) {
            if (rank[rootA] < rank[rootB]) {
                root[rootA] = rootB;
            } else if (rank[rootA] > rank[rootB]) {
                root[rootB] = rootA;
            } else {
                root[rootB] = rootA;
                rank[rootA]++;
            }
        }
    }

    bool connected(int a, int b) {
        return find(a) == find(b);
    }

    string toString() {
        int n = root.size();
        vector<vector<int>> components(n);

        for (int i = 0; i < n; ++i) {
            components[find(i)].push_back(i);
        }

        string result;

        for (const auto& component : components) {
            if (!component.empty()) {
                for (int node : component) {
                    result += "(" + to_string(node) + ") - ";
                }
                result.pop_back();
                result.pop_back();
                result += "\\n";
            }
        }

        return result;
    }
};
`,gw=`def bellman_ford(n: int, edges: list[tuple[int, int, int]], source: int) -> list[int]:
    distances = [float('inf')] * n
    distances[source] = 0

    for _ in range(n - 1):
        for u, v, w in edges:
            if distances[u] != float('inf') and distances[u] + w < distances[v]:
                distances[v] = distances[u] + w

    for u, v, w in edges:
        if distances[u] != float('inf') and distances[u] + w < distances[v]:
            return []

    return distances
`,vw=`const bellmanFord = (n, edges, source) => {
    let distances = new Array(n).fill(Infinity)
    distances[source] = 0

    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < edges.length; j++) {
            let [u, v, w] = edges[j]

            if (distances[u] !== Infinity && distances[u] + w < distances[v]) {
                distances[v] = distances[u] + w
            }
        }
    }

    for (let i = 0; i < edges.length; i++) {
        let [u, v, w] = edges[i]

        if (distances[u] !== Infinity && distances[u] + w < distances[v]) {
            return []
        }
    }

    return distances
}
`,bw=`import java.util.Arrays;
import java.util.List;


public int[] bellmanFord(int n, List<int[]> edges, int source) {
    int[] distances = new int[n];
    Arrays.fill(distances, Integer.MAX_VALUE);
    distances[source] = 0;

    for (int i = 0; i < n - 1; i++) {
        for (int[] edge : edges) {
            int u = edge[0];
            int v = edge[1];
            int w = edge[2];

            if (distances[u] != Integer.MAX_VALUE && distances[u] + w < distances[v]) {
                distances[v] = distances[u] + w;
            }
        }
    }

    for (int[] edge : edges) {
        int u = edge[0];
        int v = edge[1];
        int w = edge[2];

        if (distances[u] != Integer.MAX_VALUE && distances[u] + w < distances[v]) {
            return new int[]{};
        }
    }

    return distances;
}
`,yw=`#include <vector>
#include <utility>
#include <limits>

using namespace std;


vector<int> bellman_ford(int n, vector<pair<pair<int, int>, int>>& edges, int source) {
    vector<int> distances(n, numeric_limits<int>::max());
    distances[source] = 0;

    for (int i = 0; i < n - 1; ++i) {
        for (const auto& edge : edges) {
            int u = edge.first.first;
            int v = edge.first.second;
            int w = edge.second;

            if (distances[u] != numeric_limits<int>::max() && distances[u] + w < distances[v]) {
                distances[v] = distances[u] + w;
            }
        }
    }

    for (const auto& edge : edges) {
        int u = edge.first.first;
        int v = edge.first.second;
        int w = edge.second;

        if (distances[u] != numeric_limits<int>::max() && distances[u] + w < distances[v]) {
            return vector<int>();
        }
    }

    return distances;
}
`,_w=`from collections import deque


def fn(graph):
    que = deque([START_NODE])
    seen = {START_NODE}
    ans = 0

    while que:
        node = que.popleft()
        # TODO: logic
        for neighbor in graph[node]:
            if neighbor not in seen:
                seen.add(neighbor)
                que.append(neighbor)

    return ans
`,Sw=`const fn = (graph) => {
    let que = [START_NODE]
    let seen = new Set([START_NODE])
    let ans = 0

    while (que.length) {
        let currentLength = que.length
        let nextQue = []

        for (let i = 0; i < currentLength; i++) {
            let node = que[i]
            // TODO: logic
            for (const neighbor of graph[node]) {
                if (!seen.has(neighbor)) {
                    seen.add(neighbor)
                    nextQue.push(neighbor)
                }
            }
        }

        que = nextQue
    }

    return ans
}
`,ww=`import java.util.ArrayList;
import java.util.HashSet;
import java.util.LinkedList;
import java.util.List;
import java.util.Map;
import java.util.Queue;
import java.util.Set;


public int fn(int[][] graph) {
    Queue<Integer> que = new LinkedList<>();
    Set<Integer> seen = new HashSet<>();
    que.offer(START_NODE);
    seen.add(START_NODE);
    int ans = 0;

    while (!que.isEmpty()) {
        int node = que.remove();
        // TODO: Logic
        for (int neighbor: graph[node]) {
            if (!seen.contains(neighbor)) {
                seen.add(neighbor);
                que.add(neighbor);
            }
        }
    }

    return ans;
}
`,Tw=`#include <queue>
#include <unordered_set>
#include <vector>

using namespace std;


int fn(vector<vector<int>>& graph) {
    queue<int> que;
    unordered_set<int> seen;
    que.push(START_NODE);
    seen.insert(START_NODE);
    int ans = 0;

    while (!que.empty()) {
        int node = que.front();
        que.pop();
        // TODO: logic
        for (int neighbor: graph[node]) {
            if (seen.find(neighbor) == seen.end()) {
                seen.insert(neighbor);
                que.push(neighbor);
            }
        }
    }
}
`,Ew=`from collections import deque


def fn(grid):
    rows, cols = len(grid), len(grid[0])
    que = deque()
    dist = [[-1] * cols for _ in range(rows)]

    # every source starts at distance 0, all in the queue before the first pop
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == SOURCE:
                dist[r][c] = 0
                que.append((r, c))

    while que:
        r, c = que.popleft()
        # TODO: logic
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            # TODO: skip cells that can't be entered
            if 0 <= nr < rows and 0 <= nc < cols and dist[nr][nc] == -1:
                dist[nr][nc] = dist[r][c] + 1
                que.append((nr, nc))

    return dist
`,Ow=`const fn = (grid) => {
    const rows = grid.length
    const cols = grid[0].length
    const dist = Array.from({ length: rows }, () => new Array(cols).fill(-1))
    const que = []

    // every source starts at distance 0, all in the queue before the first pop
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (grid[r][c] === SOURCE) {
                dist[r][c] = 0
                que.push([r, c])
            }
        }
    }

    const directions = [[1, 0], [-1, 0], [0, 1], [0, -1]]

    for (let head = 0; head < que.length; head++) {
        const [r, c] = que[head]
        // TODO: logic
        for (const [dr, dc] of directions) {
            const nr = r + dr
            const nc = c + dc
            // TODO: skip cells that can't be entered
            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && dist[nr][nc] === -1) {
                dist[nr][nc] = dist[r][c] + 1
                que.push([nr, nc])
            }
        }
    }

    return dist
}
`,xw=`import java.util.Arrays;
import java.util.LinkedList;
import java.util.Queue;


public int[][] fn(int[][] grid) {
    int rows = grid.length;
    int cols = grid[0].length;
    int[][] dist = new int[rows][cols];
    Queue<int[]> que = new LinkedList<>();
    int[][] directions = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};

    // every source starts at distance 0, all in the queue before the first pop
    for (int r = 0; r < rows; r++) {
        Arrays.fill(dist[r], -1);
        for (int c = 0; c < cols; c++) {
            if (grid[r][c] == SOURCE) {
                dist[r][c] = 0;
                que.offer(new int[]{r, c});
            }
        }
    }

    while (!que.isEmpty()) {
        int[] cell = que.remove();
        int r = cell[0];
        int c = cell[1];
        // TODO: Logic
        for (int[] d: directions) {
            int nr = r + d[0];
            int nc = c + d[1];
            // TODO: skip cells that can't be entered
            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && dist[nr][nc] == -1) {
                dist[nr][nc] = dist[r][c] + 1;
                que.offer(new int[]{nr, nc});
            }
        }
    }

    return dist;
}
`,Nw=`#include <queue>
#include <utility>
#include <vector>

using namespace std;


vector<vector<int>> fn(vector<vector<int>>& grid) {
    int rows = grid.size();
    int cols = grid[0].size();
    vector<vector<int>> dist(rows, vector<int>(cols, -1));
    queue<pair<int, int>> que;
    int directions[4][2] = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};

    // every source starts at distance 0, all in the queue before the first pop
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (grid[r][c] == SOURCE) {
                dist[r][c] = 0;
                que.push({r, c});
            }
        }
    }

    while (!que.empty()) {
        auto [r, c] = que.front();
        que.pop();
        // TODO: logic
        for (auto& d: directions) {
            int nr = r + d[0];
            int nc = c + d[1];
            // TODO: skip cells that can't be entered
            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && dist[nr][nc] == -1) {
                dist[nr][nc] = dist[r][c] + 1;
                que.push({nr, nc});
            }
        }
    }

    return dist;
}
`,Aw=`def fn(graph):
    stack = [START_NODE]
    seen = {START_NODE}
    ans = 0

    while stack:
        node = stack.pop()
        # TODO: logic
        for neighbor in graph[node]:
            if neighbor not in seen:
                seen.add(neighbor)
                stack.append(neighbor)

    return ans
`,kw=`const fn = (graph) => {
    let stack = [START_NODE]
    let seen = new Set([START_NODE])
    let ans = 0

    while (stack.length) {
        let node = stack.pop()
        // TODO: logic
        for (const neighbor of graph[node]) {
            if (!seen.has(neighbor)) {
                seen.add(neighbor)
                stack.push(neighbor)
            }
        }
    }

    return ans
}
`,Mw=`import java.util.Stack;
import java.util.HashSet;
import java.util.Set;


public int fn(int[][] graph) {
    Stack<Integer> stack = new Stack<>();
    Set<Integer> seen = new HashSet<>();
    stack.push(START_NODE);
    seen.add(START_NODE);
    int ans = 0;

    while (!stack.empty()) {
        int node = stack.pop();
        // TODO: logic
        for (int neighbor: graph[node]) {
            if (!seen.contains(neighbor)) {
                seen.add(neighbor);
                stack.push(neighbor);
            }
        }
    }

    return ans;
}
`,Cw=`#include <stack>
#include <unordered_set>
#include <vector>

using namespace std;


int fn(vector<vector<int>>& graph) {
    stack<int> stack;
    unordered_set<int> seen;
    stack.push(START_NODE);
    seen.insert(START_NODE);
    int ans = 0;

    while (!stack.empty()) {
        int node = stack.top();
        stack.pop();
        // TODO: logic
        for (int neighbor: graph[node]) {
            if (seen.find(neighbor) == seen.end()) {
                seen.insert(neighbor);
                stack.push(neighbor);
            }
        }
    }
}
`,Dw=`def fn(graph):
    def dfs(node):
        ans = 0
        # TODO: logic
        for neighbor in graph[node]:
            if neighbor not in seen:
                seen.add(neighbor)
                ans += dfs(neighbor)

        return ans

    seen = {START_NODE}

    return dfs(START_NODE)
`,Rw=`const fn = (graph) => {
    const dfs = (node) => {
        let ans = 0
        // TODO: logic
        for (const neighbor of graph[node]) {
            if (!seen.has(neighbor)) {
                seen.add(neighbor)
                ans += dfs(neighbor)
            }
        }

        return ans
    }

    let seen = new Set([START_NODE])

    return dfs(START_NODE)
}
`,Lw=`import java.util.HashSet;
import java.util.Set;


Set<Integer> seen = new HashSet<>();

public int fn(int[][] graph) {
    seen.add(START_NODE);
    return dfs(START_NODE, graph);
}

public int dfs(int node, int[][] graph) {
    int ans = 0;
    // TODO: logic
    for (int neighbor: graph[node]) {
        if (!seen.contains(neighbor)) {
            seen.add(neighbor);
            ans += dfs(neighbor, graph);
        }
    }

    return ans;
}
`,jw=`#include <unordered_set>
#include <vector>

using namespace std;


unordered_set<int> seen;

int fn(vector<vector<int>>& graph) {
    seen.insert(START_NODE);
    return dfs(START_NODE, graph);
}

int dfs(int node, vector<vector<int>>& graph) {
    int ans = 0;
    // TODO: logic
    for (int neighbor: graph[node]) {
        if (seen.find(neighbor) == seen.end()) {
            seen.insert(neighbor);
            ans += dfs(neighbor, graph);
        }
    }

    return ans;
}
`,zw=`from heapq import heappop, heappush


def dijkstras(graph: list[list[tuple[int, int]]], source: int) -> list[int]:
    n = len(graph)
    distances = [float('inf')] * n
    distances[source] = 0
    heap = [(0, source)]

    while heap:
        curr_dist, node = heappop(heap)

        if curr_dist > distances[node]:
            continue

        for neighbor, weight in graph[node]:
            dist = curr_dist + weight

            if dist < distances[neighbor]:
                distances[neighbor] = dist
                heappush(heap, (dist, neighbor))

    return distances
`,Bw=`/*
    JavaScript lacks built-in support for heaps.
    Try using a language that doesn't hate you, like Python.
*/
`,qw=`import java.util.Arrays;
import java.util.Comparator;
import java.util.PriorityQueue;
import java.util.Queue;
import java.util.List;


public int[] dijkstras(List<List<int[]>> graph, int source) {
    int n = graph.size();
    int[] distances = new int[n];
    Arrays.fill(distances, Integer.MAX_VALUE);
    distances[source] = 0;

    PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[1]));
    pq.offer(new int[]{source, 0});

    while (!pq.isEmpty()) {
        int[] curr = pq.poll();
        int node = curr[0];
        int dist = curr[1];

        if (dist > distances[node]) {
            continue;
        }

        for (int[] edge : graph.get(node)) {
            int neighbor = edge[0];
            int weight = edge[1];
            int newDist = dist + weight;

            if (newDist < distances[neighbor]) {
                distances[neighbor] = newDist;
                pq.offer(new int[]{neighbor, newDist});
            }
        }
    }

    return distances;
}
`,Uw=`#include <limits>
#include <queue>
#include <utility>
#include <vector>

using namespace std;


vector<int> dijkstra(vector<vector<pair<int, int>>>& graph, int source) {
    int n = graph.size();
    vector<int> distances(n, INT_MAX);
    distances[source] = 0;

    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> heap;
    heap.push({0, source});

    while (!heap.empty()) {
        int currDist = heap.top().first;
        int node = heap.top().second;
        heap.pop();

        if (currDist > distances[node]) {
            continue;
        }

        for (pair<int, int> edge : graph[node]) {
            int neighbor = edge.first;
            int weight = edge.second;
            int dist = currDist + weight;

            if (dist < distances[neighbor]) {
                distances[neighbor] = dist;
                heap.push({dist, neighbor});
            }
        }
    }

    return distances;
}
`,Hw=`from collections import defaultdict, deque


def kahn_topological_sort(graph: dict[int, list[int]]) -> list[int]:
    result = []
    indegree = defaultdict(int)

    for vertices in graph.values():
        for v in vertices:
            indegree[v] += 1

    que = deque([node for node in graph if not indegree[node]])

    while que:
        node = que.popleft()
        result.append(node)

        for neighbor in graph[node]:
            indegree[neighbor] -= 1

            if not indegree[neighbor]:
                que.append(neighbor)

    return result if len(result) == len(graph) else []
`,Yw=`const kahnTopologicalSort = (graph) => {
    const result = []
    const queue = []
    const indegree = new Map()

    for (let nodes of Object.values(graph)) {
        for (let node of nodes) {
            if (indegree.has(node)) {
                indegree.set(node, indegree.get(node) + 1)
            } else {
                indegree.set(node, 1)
            }
        }
    }

    for (let node of Object.keys(graph)) {
        if (!indegree.has(node)) {
            queue.push(node)
        }
    }

    while (queue.length > 0) {
        const node = queue.shift()
        result.push(node)

        if (graph[node]) {
            for (let neighbor of graph[node]) {
                indegree.set(neighbor, indegree.get(neighbor) - 1)

                if (indegree.get(neighbor) === 0) {
                    queue.push(neighbor)
                }
            }
        }
    }

    return result.length === Object.keys(graph).length ? result : []
}
`,Kw=`import java.util.ArrayList;
import java.util.HashMap;
import java.util.LinkedList;
import java.util.List;
import java.util.Map;
import java.util.Queue;


public static List<Integer> kahnTopologicalSort(Map<Integer, List<Integer>> graph) {
    List<Integer> result = new ArrayList<>();
    Map<Integer, Integer> indegree = new HashMap<>();
    Queue<Integer> que = new LinkedList<>();

    for (List<Integer> vertices : graph.values()) {
        for (int v : vertices) {
            indegree.put(v, indegree.getOrDefault(v, 0) + 1);
        }
    }

    for (Integer node : graph.keySet()) {
        if (!indegree.containsKey(node)) {
            que.offer(node);
        }
    }

    while (!que.isEmpty()) {
        int node = que.poll();
        result.add(node);

        if (graph.containsKey(node)) {
            for (int neighbor : graph.get(node)) {
                indegree.put(neighbor, indegree.get(neighbor) - 1);

                if (indegree.get(neighbor) == 0) {
                    que.offer(neighbor);
                }
            }
        }
    }

    if (result.size() != graph.size()) {
        return new ArrayList<>();
    }

    return result;
}
`,Gw=`#include <vector>
#include <unordered_map>
#include <queue>

using namespace std;


vector<int> kahn_topological_sort(unordered_map<int, vector<int>>& graph) {
    vector<int> result;
    unordered_map<int, int> indegree;

    for (auto& [node, neighbors] : graph) {
        for (int neighbor : neighbors) {
            indegree[neighbor]++;
        }
    }

    queue<int> que;

    for (auto& [node, _] : graph) {
        if (indegree[node] == 0) {
            que.push(node);
        }
    }

    while (!que.empty()) {
        int node = que.front();
        que.pop();
        result.push_back(node);

        for (int neighbor : graph[node]) {
            indegree[neighbor]--;
            if (indegree[neighbor] == 0) {
                que.push(neighbor);
            }
        }
    }

    return (result.size() == graph.size()) ? result : vector<int>();
}
`,Vw=`def kruskal_mst(n: int, edges: list[tuple[int, int, int]]) -> list[tuple[int, int, int]]:
    mst = []
    uf = UnionFind(n)
    edges.sort()

    for w, u, v in edges:
        if not uf.connected(u, v):
            uf.union(u, v)
            mst.append((w, u, v))

    return mst
`,Iw=`const kruskalMst = (n, edges) => {
    let mst = []
    let uf = new UnionFind(n)

    edges.sort((a, b) => a[0] - b[0])

    for (let i = 0; i < edges.length; i++) {
        let [w, u, v] = edges[i]

        if (!uf.connected(u, v)) {
            uf.union(u, v)
            mst.push([w, u, v])
        }
    }

    return mst
}
`,Qw=`import java.util.ArrayList;
import java.util.Collections;
import java.util.List;


public List<int[]> kruskalMST(int n, List<int[]> edges) {
    List<int[]> mst = new ArrayList<>();
    UnionFind uf = new UnionFind(n);
    Collections.sort(edges, (a, b) -> Integer.compare(a[0], b[0]));

    for (int[] edge : edges) {
        int weight = edge[0];
        int u = edge[1];
        int v = edge[2];

        if (!uf.connected(u, v)) {
            uf.union(u, v);
            mst.add(edge);
        }
    }

    return mst;
}
`,Xw=`#include <vector>
#include <algorithm>

using namespace std;


vector<tuple<int, int, int>> kruskal_mst(int n, vector<tuple<int, int, int>>& edges) {
    vector<tuple<int, int, int>> mst;
    UnionFind uf(n);
    sort(edges.begin(), edges.end());

    for (auto& [w, u, v] : edges) {
        if (!uf.connected(u, v)) {
            uf.unionNodes(u, v);
            mst.emplace_back(w, u, v);
        }
    }

    return mst;
}
`,Jw=`from heapq import heappop


def prim_mst(n: int, edges: list[tuple[int, int, int]]) -> list[tuple[int, int, int]]:
    mst = []
    uf = UnionFind(n)
    edges.sort()

    while edges:
        w, u, v = heappop(edges)

        if not uf.connected(u, v):
            uf.union(u, v)
            mst.append((w, u, v))

    return mst
`,Zw=`/*
    JavaScript lacks built-in support for heaps.
    Try using a language that doesn't hate you, like Python.
*/
`,Pw=`import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.PriorityQueue;


public List<int[]> primMST(int n, List<int[]> edges) {
    List<int[]> mst = new ArrayList<>();
    UnionFind uf = new UnionFind(n);
    PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(edge -> edge[0]));

    for (int[] edge : edges) {
        pq.offer(edge);
    }

    while (!pq.isEmpty()) {
        int[] edge = pq.poll();
        int w = edge[0];
        int u = edge[1];
        int v = edge[2];

        if (!uf.connected(u, v)) {
            uf.union(u, v);
            mst.add(edge);
        }
    }

    return mst;
}
`,Fw=`#include <vector>
#include <queue>
#include <algorithm>

using namespace std;


vector<tuple<int, int, int>> prim_mst(int n, vector<tuple<int, int, int>>& edges) {
    vector<tuple<int, int, int>> mst;
    UnionFind uf(n);
    make_heap(edges.begin(), edges.end());

    while (!edges.empty()) {
        auto [w, u, v] = edges.front();
        pop_heap(edges.begin(), edges.end());
        edges.pop_back();

        if (!uf.connected(u, v)) {
            uf.unionNodes(u, v);
            mst.emplace_back(w, u, v);
        }
    }

    return mst;
}
`,Ww=`def fn(arr):
    best = 0

    for i, val in enumerate(arr):
        if i > best:
            # TODO: unreachable or invariant broken, fail or reset
            return False

        # TODO: take locally best move
        best = max(best, i + val)

    return True
`,$w=`const fn = (arr) => {
    let best = 0

    for (let i = 0; i < arr.length; i++) {
        if (i > best) {
            // TODO: unreachable or invariant broken, fail or reset
            return false
        }

        // TODO: take locally best move
        best = Math.max(best, i + arr[i])
    }

    return true
}
`,nT=`public boolean fn(int[] arr) {
    int best = 0;

    for (int i = 0; i < arr.length; i++) {
        if (i > best) {
            // TODO: unreachable or invariant broken, fail or reset
            return false;
        }

        // TODO: take locally best move
        best = Math.max(best, i + arr[i]);
    }

    return true;
}
`,eT=`#include <algorithm>
#include <vector>

using namespace std;


bool fn(vector<int>& arr) {
    int best = 0;

    for (int i = 0; i < (int)arr.size(); i++) {
        if (i > best) {
            // TODO: unreachable or invariant broken, fail or reset
            return false;
        }

        // TODO: take locally best move
        best = max(best, i + arr[i]);
    }

    return true;
}
`,tT=`from collections import defaultdict


def fn(arr, k):
    counts = defaultdict(int)
    counts[0] = 1
    ans = curr = 0

    for num in arr:
        # TODO: logic to change curr
        ans += counts[curr - k]
        counts[curr] += 1

    return ans
`,aT=`const fn = (arr, k) => {
    let counts = new Map()
    counts.set(0, 1)
    let ans = 0
    let curr = 0

    for (const num of arr) {
        // TODO: logic to change curr
        ans += counts.get(curr - k) || 0
        counts.set(curr, (counts.get(curr) || 0) + 1)
    }

    return ans
}
`,iT=`import java.util.HashMap;
import java.util.Map;


public int fn(int[] arr, int k) {
    Map<Integer, Integer> counts = new HashMap<>();
    counts.put(0, 1);
    int ans = 0;
    int curr = 0;

    for (int num: arr) {
        // TODO: logic to change curr
        ans += counts.getOrDefault(curr - k, 0);
        counts.put(curr, counts.getOrDefault(curr, 0) + 1);
    }

    return ans;
}
`,lT=`#include <vector>
#include <unordered_map>

using namespace std;


int fn(vector<int>& arr, int k) {
    unordered_map<int, int> counts;
    counts[0] = 1;
    int ans = 0;
    int curr = 0;

    for (int num : arr) {
        // TODO: logic to change curr
        ans += counts[curr - k];
        counts[curr]++;
    }

    return ans;
}
`,rT=`from collections import defaultdict


def fn(arr, target):
    counts = defaultdict(int)
    seen = {}
    ans = 0

    for i, x in enumerate(arr):
        complement = target - x
        if complement in seen:
            # TODO: handle complement match (e.g. return [seen[complement], i])
            ans += counts[complement]

        # TODO: record x in seen / counts
        seen[x] = i
        counts[x] += 1

    return ans
`,sT=`const fn = (arr, target) => {
    const counts = new Map()
    const seen = new Map()
    let ans = 0

    for (let i = 0; i < arr.length; i++) {
        const x = arr[i]
        const complement = target - x
        if (seen.has(complement)) {
            // TODO: handle complement match (e.g. return [seen.get(complement), i])
            ans += counts.get(complement)
        }

        // TODO: record x in seen / counts
        seen.set(x, i)
        counts.set(x, (counts.get(x) || 0) + 1)
    }

    return ans
}
`,oT=`import java.util.HashMap;
import java.util.Map;


public int fn(int[] arr, int target) {
    Map<Integer, Integer> counts = new HashMap<>();
    Map<Integer, Integer> seen = new HashMap<>();
    int ans = 0;

    for (int i = 0; i < arr.length; i++) {
        int x = arr[i];
        int complement = target - x;
        if (seen.containsKey(complement)) {
            // TODO: handle complement match (e.g. return new int[]{seen.get(complement), i})
            ans += counts.get(complement);
        }

        // TODO: record x in seen / counts
        seen.put(x, i);
        counts.merge(x, 1, Integer::sum);
    }

    return ans;
}
`,uT=`#include <unordered_map>
#include <vector>

using namespace std;


int fn(vector<int>& arr, int target) {
    unordered_map<int, int> counts;
    unordered_map<int, int> seen;
    int ans = 0;

    for (int i = 0; i < (int)arr.size(); i++) {
        int x = arr[i];
        int complement = target - x;
        if (seen.count(complement)) {
            // TODO: handle complement match (e.g. return {seen[complement], i})
            ans += counts[complement];
        }

        // TODO: record x in seen / counts
        seen[x] = i;
        counts[x]++;
    }

    return ans;
}
`,cT=`def fn(arr):
    window = set()
    ans = 0
    left = 0

    for right, ELEMENT in enumerate(arr):
        # TODO: add arr[right] to window

        while WINDOW_CONDITION_BROKEN:
            # TODO: remove arr[left] from window
            left += 1

        # TODO: update ans

    return ans
`,dT=`function fn(arr) {
    let window = new Set()
    let ans = 0
    let left = 0

    for (let right = 0; right < arr.length; right++) {
        // TODO: add arr[right] to window

        while (WINDOW_CONDITION_BROKEN) {
            // TODO: remove arr[left] from window
            left += 1
        }

        // TODO: update ans
    }

    return ans
}
`,fT=`import java.util.HashSet;
import java.util.Set;


public int fn(int[] arr) {
    Set<Integer> window = new HashSet<>();
    int ans = 0;
    int left = 0;

    for (int right = 0; right < arr.length; right++) {
        // TODO: add arr[right] to window

        while (WINDOW_CONDITION_BROKEN) {
            // TODO: remove arr[left] from window
            left++;
        }

        // TODO: update ans
    }

    return ans;
}
`,hT=`#include <vector>
#include <unordered_set>

using namespace std;


int fn(vector<int>& arr) {
    unordered_set<int> window;
    int ans = 0;
    int left = 0;

    for (int right = 0; right < arr.size(); right++) {
        // TODO: add arr[right] to window

        while (WINDOW_CONDITION_BROKEN) {
            // TODO: remove arr[left] from window
            left++;
        }

        // TODO: update ans
    }

    return ans;
}
`,mT=`from heapq import heappop, heappush


def fn(arr, k):
    heap = []

    for num in arr:
        # TODO: logic to push onto heap according to problem's criteria
        heappush(heap, (CRITERIA, num))

        if len(heap) > k:
            heappop(heap)

    return [num for num in heap]
`,pT=`/*
    JavaScript lacks built-in support for heaps.
    Try using a language that doesn't hate you, like Python.
*/
`,gT=`import java.util.PriorityQueue;


public int[] fn(int[] arr, int k) {
    PriorityQueue<Integer> heap = new PriorityQueue<>(CRITERIA);

    for (int num: arr) {
        // TODO: logic to push onto heap according to problem's criteria
        heap.add(num);

        if (heap.size() > k) {
            heap.remove();
        }
    }

    int[] ans = new int[k];

    for (int i = 0; i < k; i++) {
        ans[i] = heap.remove();
    }

    return ans;
}
`,vT=`#include <vector>
#include <queue>

using namespace std;


vector<int> fn(vector<int>& arr, int k) {
    priority_queue<int, vector<int>, greater<int>> min_heap;
    vector<int> result;

    for (int num : arr) {
        // TODO: logic to push onto heap according to problem's criteria
        min_heap.push(num);

        if (min_heap.size() > k) {
            min_heap.pop();
        }
    }

    while (!min_heap.empty()) {
        result.push_back(min_heap.top());
        min_heap.pop();
    }

    return result;
}
`,bT=`from heapq import heappop, heappush


def fn(lists):
    heap = []
    for i, node in enumerate(lists):
        if node:
            heappush(heap, (node.val, i, node))

    dummy = ListNode()
    tail = dummy

    while heap:
        _, i, node = heappop(heap)
        tail.next = node
        tail = tail.next
        if node.next:
            heappush(heap, (node.next.val, i, node.next))

    return dummy.next
`,yT=`// LeetCode provides MinPriorityQueue / MaxPriorityQueue
const fn = (lists) => {
    const heap = new MinPriorityQueue((node) => node.val)
    for (const node of lists) {
        if (node) heap.enqueue(node)
    }

    const dummy = new ListNode()
    let tail = dummy

    while (!heap.isEmpty()) {
        const node = heap.dequeue()
        tail.next = node
        tail = tail.next
        if (node.next) heap.enqueue(node.next)
    }

    return dummy.next
}
`,_T=`import java.util.Comparator;
import java.util.PriorityQueue;


public ListNode fn(ListNode[] lists) {
    PriorityQueue<ListNode> heap = new PriorityQueue<>(Comparator.comparingInt(n -> n.val));
    for (ListNode node : lists) {
        if (node != null) heap.offer(node);
    }

    ListNode dummy = new ListNode(0);
    ListNode tail = dummy;

    while (!heap.isEmpty()) {
        ListNode node = heap.poll();
        tail.next = node;
        tail = tail.next;
        if (node.next != null) heap.offer(node.next);
    }

    return dummy.next;
}
`,ST=`#include <queue>
#include <vector>

using namespace std;


ListNode* fn(vector<ListNode*>& lists) {
    auto cmp = [](ListNode* a, ListNode* b) { return a->val > b->val; };
    priority_queue<ListNode*, vector<ListNode*>, decltype(cmp)> heap(cmp);

    for (ListNode* node : lists) {
        if (node) heap.push(node);
    }

    ListNode dummy(0);
    ListNode* tail = &dummy;

    while (!heap.empty()) {
        ListNode* node = heap.top();
        heap.pop();
        tail->next = node;
        tail = tail->next;
        if (node->next) heap.push(node->next);
    }

    return dummy.next;
}
`,wT=`from heapq import heappop, heappush


class MedianFinder:
    def __init__(self):
        self.small = []  # max-heap (negated values)
        self.large = []  # min-heap

    def add_num(self, num):
        heappush(self.small, -num)
        heappush(self.large, -heappop(self.small))

        if len(self.large) > len(self.small):
            heappush(self.small, -heappop(self.large))

    def find_median(self):
        if len(self.small) > len(self.large):
            return -self.small[0]
        return (-self.small[0] + self.large[0]) / 2
`,TT=`// LeetCode provides MinPriorityQueue / MaxPriorityQueue
class MedianFinder {
    constructor() {
        this.small = new MaxPriorityQueue()
        this.large = new MinPriorityQueue()
    }

    addNum(num) {
        this.small.enqueue(num)
        this.large.enqueue(this.small.dequeue())

        if (this.large.size() > this.small.size()) {
            this.small.enqueue(this.large.dequeue())
        }
    }

    findMedian() {
        if (this.small.size() > this.large.size()) {
            return this.small.front()
        }
        return (this.small.front() + this.large.front()) / 2
    }
}
`,ET=`import java.util.Collections;
import java.util.PriorityQueue;


class MedianFinder {
    private final PriorityQueue<Integer> small;
    private final PriorityQueue<Integer> large;

    public MedianFinder() {
        this.small = new PriorityQueue<>(Collections.reverseOrder());
        this.large = new PriorityQueue<>();
    }

    public void addNum(int num) {
        small.offer(num);
        large.offer(small.poll());

        if (large.size() > small.size()) {
            small.offer(large.poll());
        }
    }

    public double findMedian() {
        if (small.size() > large.size()) {
            return small.peek();
        }
        return (small.peek() + large.peek()) / 2.0;
    }
}
`,OT=`#include <functional>
#include <queue>
#include <vector>

using namespace std;


class MedianFinder {
private:
    priority_queue<int> small;
    priority_queue<int, vector<int>, greater<int>> large;

public:
    void addNum(int num) {
        small.push(num);
        large.push(small.top());
        small.pop();

        if (large.size() > small.size()) {
            small.push(large.top());
            large.pop();
        }
    }

    double findMedian() {
        if (small.size() > large.size()) {
            return small.top();
        }
        return (small.top() + large.top()) / 2.0;
    }
};
`,xT=`def fn(head):
    slow = head
    fast = head
    ans = 0

    while fast and fast.next:
        # TODO: logic
        slow = slow.next
        fast = fast.next.next

    return ans
`,NT=`const fn = (head) => {
    let ans = 0
    let slow = head
    let fast = head

    while (fast && fast.next) {
        // TODO: logic
        slow = slow.next
        fast = fast.next.next
    }

    return ans
}
`,AT=`public int fn(ListNode head) {
    ListNode slow = head;
    ListNode fast = head;
    int ans = 0;

    while (fast != null && fast.next != null) {
        // TODO: logic
        slow = slow.next;
        fast = fast.next.next;
    }

    return ans;
}
`,kT=`int fn(ListNode* head) {
    ListNode* slow = head;
    ListNode* fast = head;
    int ans = 0;

    while (fast && fast->next) {
        // TODO: logic
        slow = slow->next;
        fast = fast->next->next;
    }

    return ans;
}
`,MT=`def fn(l1, l2):
    dummy = ListNode()
    tail = dummy

    while l1 and l2:
        if l1.val <= l2.val:
            tail.next = l1
            l1 = l1.next
        else:
            tail.next = l2
            l2 = l2.next
        tail = tail.next

    tail.next = l1 or l2
    return dummy.next
`,CT=`const fn = (l1, l2) => {
    const dummy = new ListNode()
    let tail = dummy

    while (l1 && l2) {
        if (l1.val <= l2.val) {
            tail.next = l1
            l1 = l1.next
        } else {
            tail.next = l2
            l2 = l2.next
        }
        tail = tail.next
    }

    tail.next = l1 || l2
    return dummy.next
}
`,DT=`public ListNode fn(ListNode l1, ListNode l2) {
    ListNode dummy = new ListNode(0);
    ListNode tail = dummy;

    while (l1 != null && l2 != null) {
        if (l1.val <= l2.val) {
            tail.next = l1;
            l1 = l1.next;
        } else {
            tail.next = l2;
            l2 = l2.next;
        }
        tail = tail.next;
    }

    tail.next = (l1 != null) ? l1 : l2;
    return dummy.next;
}
`,RT=`ListNode* fn(ListNode* l1, ListNode* l2) {
    ListNode dummy(0);
    ListNode* tail = &dummy;

    while (l1 && l2) {
        if (l1->val <= l2->val) {
            tail->next = l1;
            l1 = l1->next;
        } else {
            tail->next = l2;
            l2 = l2->next;
        }
        tail = tail->next;
    }

    tail->next = l1 ? l1 : l2;
    return dummy.next;
}
`,LT=`def fn(head):
    prev = None
    curr = head

    while curr:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt

    return prev
`,jT=`const fn = (head) => {
    let prev = null
    let curr = head

    while (curr) {
        let next = curr.next
        curr.next = prev
        prev = curr
        curr = next
    }

    return prev
}
`,zT=`public ListNode fn(ListNode head) {
    ListNode curr = head;
    ListNode prev = null;

    while (curr != null) {
        ListNode nextNode = curr.next;
        curr.next = prev;
        prev = curr;
        curr = nextNode;
    }

    return prev;
}
`,BT=`ListNode* fn(ListNode* head) {
    ListNode* prev = nullptr;
    ListNode* curr = head;

    while (curr) {
        ListNode* nxt = curr->next;
        curr->next = prev;
        prev = curr;
        curr = nxt;
    }

    return prev;
}
`,qT=`def fn(head):
    if not head or not head.next:
        return

    # 1. find middle and split into two halves
    slow, fast = head, head.next
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next

    second = slow.next
    slow.next = None

    # 2. reverse the second half
    prev = None
    while second:
        nxt = second.next
        second.next = prev
        prev = second
        second = nxt

    # 3. interleave (or compare) first and reversed second
    first, second = head, prev
    while second:
        tmp1, tmp2 = first.next, second.next
        first.next = second
        second.next = tmp1
        first, second = tmp1, tmp2
`,UT=`const fn = (head) => {
    if (!head || !head.next) return

    // 1. find middle and split into two halves
    let slow = head
    let fast = head.next
    while (fast && fast.next) {
        slow = slow.next
        fast = fast.next.next
    }

    let second = slow.next
    slow.next = null

    // 2. reverse the second half
    let prev = null
    while (second) {
        const nxt = second.next
        second.next = prev
        prev = second
        second = nxt
    }

    // 3. interleave (or compare) first and reversed second
    let first = head
    second = prev
    while (second) {
        const tmp1 = first.next
        const tmp2 = second.next
        first.next = second
        second.next = tmp1
        first = tmp1
        second = tmp2
    }
}
`,HT=`public void fn(ListNode head) {
    if (head == null || head.next == null) return;

    // 1. find middle and split into two halves
    ListNode slow = head;
    ListNode fast = head.next;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
    }

    ListNode second = slow.next;
    slow.next = null;

    // 2. reverse the second half
    ListNode prev = null;
    while (second != null) {
        ListNode nxt = second.next;
        second.next = prev;
        prev = second;
        second = nxt;
    }

    // 3. interleave (or compare) first and reversed second
    ListNode first = head;
    second = prev;
    while (second != null) {
        ListNode tmp1 = first.next;
        ListNode tmp2 = second.next;
        first.next = second;
        second.next = tmp1;
        first = tmp1;
        second = tmp2;
    }
}
`,YT=`void fn(ListNode* head) {
    if (!head || !head->next) return;

    // 1. find middle and split into two halves
    ListNode* slow = head;
    ListNode* fast = head->next;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
    }

    ListNode* second = slow->next;
    slow->next = nullptr;

    // 2. reverse the second half
    ListNode* prev = nullptr;
    while (second) {
        ListNode* nxt = second->next;
        second->next = prev;
        prev = second;
        second = nxt;
    }

    // 3. interleave (or compare) first and reversed second
    ListNode* first = head;
    second = prev;
    while (second) {
        ListNode* tmp1 = first->next;
        ListNode* tmp2 = second->next;
        first->next = second;
        second->next = tmp1;
        first = tmp1;
        second = tmp2;
    }
}
`,KT=`def fn(arr):
    n = len(arr)
    prefix = [arr[0]]

    for i in range(1, n):
        prefix.append(prefix[-1] + arr[i])

    return prefix
`,GT=`const fn = (arr) => {
    let prefix = [arr[0]]

    for (let i = 1; i < arr.length; i++) {
        prefix.push(prefix[prefix.length - 1] + arr[i])
    }

    return prefix
}
`,VT=`import java.util.ArrayList;
import java.util.List;


public int[] fn(int[] arr) {
    int n = arr.length;
    int[] prefix = new int[n];
    prefix[0] = arr[0];

    for (int i = 1; i < n; i++) {
        prefix[i] = prefix[i - 1] + arr[i];
    }

    return prefix;
}
`,IT=`#include <iostream>
#include <vector>

using namespace std;


vector<int> fn(vector<int>& arr) {
    int n = arr.size();
    vector<int> prefix;
    prefix.push_back(arr[0]);

    for (int i = 1; i < n; ++i) {
        prefix.push_back(prefix.back() + arr[i]);
    }

    return prefix;
}
`,QT=`from collections import deque


class RollingQueue:
    def __init__(self, window):
        self.window = window
        self.que = deque()

    def push(self, timestamp):
        self.que.append(timestamp)

        # TODO: adjust eviction rule (time span vs fixed capacity)
        while self.que and self.que[0] < timestamp - self.window:
            self.que.popleft()

        return len(self.que)
`,XT=`class RollingQueue {
    constructor(window) {
        this.window = window
        this.que = []
        this.head = 0
    }

    push(timestamp) {
        this.que.push(timestamp)

        // TODO: adjust eviction rule (time span vs fixed capacity)
        while (this.head < this.que.length && this.que[this.head] < timestamp - this.window) {
            this.head++
        }

        return this.que.length - this.head
    }
}
`,JT=`import java.util.ArrayDeque;
import java.util.Deque;


class RollingQueue {
    private final int window;
    private final Deque<Integer> que;

    public RollingQueue(int window) {
        this.window = window;
        this.que = new ArrayDeque<>();
    }

    public int push(int timestamp) {
        que.offerLast(timestamp);

        // TODO: adjust eviction rule (time span vs fixed capacity)
        while (!que.isEmpty() && que.peekFirst() < timestamp - window) {
            que.pollFirst();
        }

        return que.size();
    }
}
`,ZT=`#include <queue>

using namespace std;


class RollingQueue {
private:
    int window;
    queue<int> que;

public:
    RollingQueue(int window) : window(window) {}

    int push(int timestamp) {
        que.push(timestamp);

        // TODO: adjust eviction rule (time span vs fixed capacity)
        while (!que.empty() && que.front() < timestamp - window) {
            que.pop();
        }

        return que.size();
    }
};
`,PT=`from collections import deque


def fn(arr, k):
    dq = deque()
    ans = []

    for i, num in enumerate(arr):
        # TODO: flip <= to >= for sliding window minimum
        while dq and arr[dq[-1]] <= num:
            dq.pop()
        dq.append(i)

        if dq[0] <= i - k:
            dq.popleft()

        if i >= k - 1:
            ans.append(arr[dq[0]])

    return ans
`,FT=`const fn = (arr, k) => {
    const dq = []
    let head = 0
    const ans = []

    for (let i = 0; i < arr.length; i++) {
        // TODO: flip <= to >= for sliding window minimum
        while (dq.length > head && arr[dq[dq.length - 1]] <= arr[i]) {
            dq.pop()
        }
        dq.push(i)

        if (dq[head] <= i - k) {
            head++
        }

        if (i >= k - 1) {
            ans.push(arr[dq[head]])
        }
    }

    return ans
}
`,WT=`import java.util.ArrayDeque;
import java.util.Deque;


public int[] fn(int[] arr, int k) {
    Deque<Integer> dq = new ArrayDeque<>();
    int[] ans = new int[arr.length - k + 1];

    for (int i = 0; i < arr.length; i++) {
        // TODO: flip <= to >= for sliding window minimum
        while (!dq.isEmpty() && arr[dq.peekLast()] <= arr[i]) {
            dq.pollLast();
        }
        dq.offerLast(i);

        if (dq.peekFirst() <= i - k) {
            dq.pollFirst();
        }

        if (i >= k - 1) {
            ans[i - k + 1] = arr[dq.peekFirst()];
        }
    }

    return ans;
}
`,$T=`#include <deque>
#include <vector>

using namespace std;


vector<int> fn(vector<int>& arr, int k) {
    deque<int> dq;
    vector<int> ans;

    for (int i = 0; i < (int)arr.size(); i++) {
        // TODO: flip <= to >= for sliding window minimum
        while (!dq.empty() && arr[dq.back()] <= arr[i]) {
            dq.pop_back();
        }
        dq.push_back(i);

        if (dq.front() <= i - k) {
            dq.pop_front();
        }

        if (i >= k - 1) {
            ans.push_back(arr[dq.front()]);
        }
    }

    return ans;
}
`,nE=`def fn(arr):
    n = len(arr)
    window = 0
    left = 0
    ans = 0

    for right in range(n):
        # TODO: add arr[right] to window

        while WINDOW_CONDITION_BROKEN:
            # TODO: remove arr[left] from window
            left += 1

        # TODO: update ans

    return ans
`,eE=`const fn = (arr) => {
    let window = 0
    let ans = 0
    let left = 0

    for (let right = 0; right < arr.length; right++) {
        // TODO: add arr[right] to window

        while (WINDOW_CONDITION_BROKEN) {
            // TODO: remove arr[left] from window
            left++
        }

        // TODO: update ans
    }

    return ans
}
`,tE=`public int fn(int[] arr) {
    int n = arr.length;
    int window = 0;
    int left = 0;
    int ans = 0;

    for (int right = 0; right < arr.length; right++) {
        // TODO: add arr[right] to window

        while (WINDOW_CONDITION_BROKEN) {
            // TODO: remove arr[left] from window
            left++;
        }

        // TODO: update ans
    }

    return ans;
}
`,aE=`#include <vector>

using namespace std;


int fn(vector<int>& arr) {
    int n = arr.size();
    int window = 0;
    int left = 0;
    int ans = 0;

    for (int right = 0; right < n; right++) {
        // TODO: add arr[right] to window

        while (WINDOW_CONDITION_BROKEN) {
            // TODO: remove arr[left] from window
            left++;
        }

        // TODO: update ans
    }

    return ans;
}
`,iE=`from collections import defaultdict


def fn(arr, k):
    def at_most(limit):
        if limit < 0:
            return 0
        counts = defaultdict(int)
        left = 0
        ans = 0

        for right, num in enumerate(arr):
            # TODO: add num to window state
            counts[num] += 1

            while WINDOW_EXCEEDS_LIMIT:
                # TODO: remove arr[left] from window state
                counts[arr[left]] -= 1
                if counts[arr[left]] == 0:
                    del counts[arr[left]]
                left += 1

            ans += right - left + 1

        return ans

    return at_most(k) - at_most(k - 1)
`,lE=`const fn = (arr, k) => {
    const atMost = (limit) => {
        if (limit < 0) return 0
        const counts = new Map()
        let left = 0
        let ans = 0

        for (let right = 0; right < arr.length; right++) {
            // TODO: add arr[right] to window state
            counts.set(arr[right], (counts.get(arr[right]) || 0) + 1)

            while (WINDOW_EXCEEDS_LIMIT) {
                // TODO: remove arr[left] from window state
                const next = counts.get(arr[left]) - 1
                if (next === 0) counts.delete(arr[left])
                else counts.set(arr[left], next)
                left++
            }

            ans += right - left + 1
        }

        return ans
    }

    return atMost(k) - atMost(k - 1)
}
`,rE=`import java.util.HashMap;
import java.util.Map;


public int fn(int[] arr, int k) {
    return atMost(arr, k) - atMost(arr, k - 1);
}

private int atMost(int[] arr, int limit) {
    if (limit < 0) return 0;
    Map<Integer, Integer> counts = new HashMap<>();
    int left = 0;
    int ans = 0;

    for (int right = 0; right < arr.length; right++) {
        // TODO: add arr[right] to window state
        counts.merge(arr[right], 1, Integer::sum);

        while (WINDOW_EXCEEDS_LIMIT) {
            // TODO: remove arr[left] from window state
            int next = counts.get(arr[left]) - 1;
            if (next == 0) counts.remove(arr[left]);
            else counts.put(arr[left], next);
            left++;
        }

        ans += right - left + 1;
    }

    return ans;
}
`,sE=`#include <unordered_map>
#include <vector>

using namespace std;


int atMost(vector<int>& arr, int limit) {
    if (limit < 0) return 0;
    unordered_map<int, int> counts;
    int left = 0;
    int ans = 0;

    for (int right = 0; right < (int)arr.size(); right++) {
        // TODO: add arr[right] to window state
        counts[arr[right]]++;

        while (WINDOW_EXCEEDS_LIMIT) {
            // TODO: remove arr[left] from window state
            if (--counts[arr[left]] == 0) {
                counts.erase(arr[left]);
            }
            left++;
        }

        ans += right - left + 1;
    }

    return ans;
}

int fn(vector<int>& arr, int k) {
    return atMost(arr, k) - atMost(arr, k - 1);
}
`,oE=`def fn(intervals):
    intervals.sort(key=lambda x: x[0])
    merged = []

    for start, end in intervals:
        if merged and start <= merged[-1][1]:
            # TODO: handle overlap (merge or drop)
            merged[-1][1] = max(merged[-1][1], end)
        else:
            merged.append([start, end])

    return merged
`,uE=`const fn = (intervals) => {
    intervals.sort((a, b) => a[0] - b[0])
    const merged = []

    for (const [start, end] of intervals) {
        if (merged.length && start <= merged[merged.length - 1][1]) {
            // TODO: handle overlap (merge or drop)
            merged[merged.length - 1][1] = Math.max(merged[merged.length - 1][1], end)
        } else {
            merged.push([start, end])
        }
    }

    return merged
}
`,cE=`import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;


public int[][] fn(int[][] intervals) {
    Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
    List<int[]> merged = new ArrayList<>();

    for (int[] interval : intervals) {
        if (!merged.isEmpty() && interval[0] <= merged.get(merged.size() - 1)[1]) {
            // TODO: handle overlap (merge or drop)
            int[] last = merged.get(merged.size() - 1);
            last[1] = Math.max(last[1], interval[1]);
        } else {
            merged.add(new int[]{interval[0], interval[1]});
        }
    }

    return merged.toArray(new int[merged.size()][]);
}
`,dE=`#include <algorithm>
#include <vector>

using namespace std;


vector<vector<int>> fn(vector<vector<int>>& intervals) {
    sort(intervals.begin(), intervals.end());
    vector<vector<int>> merged;

    for (const auto& interval : intervals) {
        if (!merged.empty() && interval[0] <= merged.back()[1]) {
            // TODO: handle overlap (merge or drop)
            merged.back()[1] = max(merged.back()[1], interval[1]);
        } else {
            merged.push_back(interval);
        }
    }

    return merged;
}
`,fE=`def fn(s):
    matching = {')': '(', ']': '[', '}': '{'}
    stack = []

    for ch in s:
        if ch in matching:
            # TODO: check saved state or matching top before popping
            if not stack or stack[-1] != matching[ch]:
                return False
            stack.pop()
        else:
            # TODO: push token (or (val, extra_state) pair)
            stack.append(ch)

    return not stack
`,hE=`const fn = (s) => {
    const matching = { ')': '(', ']': '[', '}': '{' }
    const stack = []

    for (const ch of s) {
        if (ch in matching) {
            // TODO: check saved state or matching top before popping
            if (!stack.length || stack[stack.length - 1] !== matching[ch]) {
                return false
            }
            stack.pop()
        } else {
            // TODO: push token (or [val, extraState] pair)
            stack.push(ch)
        }
    }

    return stack.length === 0
}
`,mE=`import java.util.ArrayDeque;
import java.util.Deque;
import java.util.Map;


public boolean fn(String s) {
    Map<Character, Character> matching = Map.of(')', '(', ']', '[', '}', '{');
    Deque<Character> stack = new ArrayDeque<>();

    for (char ch : s.toCharArray()) {
        if (matching.containsKey(ch)) {
            // TODO: check saved state or matching top before popping
            if (stack.isEmpty() || !stack.peek().equals(matching.get(ch))) {
                return false;
            }
            stack.pop();
        } else {
            // TODO: push token (or val + extra state)
            stack.push(ch);
        }
    }

    return stack.isEmpty();
}
`,pE=`#include <stack>
#include <string>
#include <unordered_map>

using namespace std;


bool fn(const string& s) {
    unordered_map<char, char> matching = {{')', '('}, {']', '['}, {'}', '{'}};
    stack<char> st;

    for (char ch : s) {
        if (matching.count(ch)) {
            // TODO: check saved state or matching top before popping
            if (st.empty() || st.top() != matching[ch]) {
                return false;
            }
            st.pop();
        } else {
            // TODO: push token (or {val, extra_state} pair)
            st.push(ch);
        }
    }

    return st.empty();
}
`,gE=`def fn(arr):
    stack = []
    ans = 0

    for num in arr:
        while stack and stack[-1] < num:
            # TODO: logic
            stack.pop()
        stack.append(num)

    return ans
`,vE=`const fn = (arr) => {
    let stack = []
    let ans = 0

    for (const num of arr) {
        while (stack.length && stack[stack.length - 1] < num) {
            // TODO: logic
            stack.pop()
        }

        stack.push(num)
    }

    return ans
}
`,bE=`import java.util.Stack;


public int fn(int[] arr) {
    Stack<Integer> stack = new Stack<>();
    int ans = 0;

    for (int num : arr) {
        while (!stack.isEmpty() && stack.peek() < num) {
            // TODO: logic
            stack.pop();
        }
        stack.push(num);
    }

    return ans;
}
`,yE=`#include <stack>
#include <vector>

using namespace std;


int fn(vector<int>& arr) {
    stack<int> stack;
    int ans = 0;

    for (int num : arr) {
        while (!stack.empty() && stack.top() < num) {
            // TODO: logic
            stack.pop();
        }
        stack.push(num);
    }

    return ans;
}
`,_E=`def fn(arr):
    stack = []
    ans = 0

    for num in arr:
        while stack and stack[-1] > num:
            # TODO: logic
            stack.pop()
        stack.append(num)

    return ans
`,SE=`const fn = (arr) => {
    let stack = []
    let ans = 0

    for (const num of arr) {
        while (stack.length && stack[stack.length - 1] > num) {
            // TODO: logic
            stack.pop()
        }

        stack.push(num)
    }

    return ans
}
`,wE=`import java.util.Stack;


public int fn(int[] arr) {
    Stack<Integer> stack = new Stack<>();
    int ans = 0;

    for (int num : arr) {
        while (!stack.isEmpty() && stack.peek() > num) {
            // TODO: logic
            stack.pop();
        }
        stack.push(num);
    }

    return ans;
}
`,TE=`#include <stack>
#include <vector>

using namespace std;


int fn(vector<int>& arr) {
    stack<int> stack;
    int ans = 0;

    for (int num : arr) {
        while (!stack.empty() && stack.top() > num) {
            // TODO: logic
            stack.pop();
        }
        stack.push(num);
    }

    return ans;
}
`,EE=`def fn(strs: list[str]):
    ans = []

    for char in strs:
        ans.append(char)

    return ''.join(ans)
`,OE=`const fn = (arr) => {
    let ans = []

    for (const c of arr) {
        ans.push(c)
    }

    return ans.join('')
}

const fn = (arr) => {
    let ans = ''

    for (const c of arr) {
        ans += c
    }

    return ans
}
`,xE=`public String fn(char[] strs) {
    StringBuilder sb = new StringBuilder();

    for (char c: strs) {
        sb.append(c);
    }

    return sb.toString();
}
`,NE=`string fn(vector<char>& arr) {
    return string(arr.begin(), arr.end())
}
`,AE=`from collections import deque


def fn(root):
    que = deque([root])
    ans = 0

    while que:
        current_length = len(que)
        # TODO: logic for current level
        for _ in range(current_length):
            node = que.popleft()
            # TODO: logic
            if node.left:
                que.append(node.left)
            if node.right:
                que.append(node.right)

    return ans
`,kE=`const fn = (root) => {
    let que = [root]
    let ans = 0

    while (que.length) {
        let currentLength = que.length
        let nextQue = []
        // TODO: logic for current level

        for (let i = 0; i < currentLength; i++) {
            let node = que[i]
            // TODO: logic
            if (node.left) {
                nextQue.push(node.left)
            }
            if (node.right) {
                nextQue.push(node.right)
            }
        }

        que = nextQue
    }

    return ans
}
`,ME=`import java.util.LinkedList;
import java.util.Queue;


public int fn(TreeNode root) {
    Queue<TreeNode> que = new LinkedList<>();
    que.add(root);
    int ans = 0;

    while (!que.isEmpty()) {
        int currentLength = que.size();
        // TODO: logic for current level
        for (int i = 0; i < currentLength; i++) {
            TreeNode node = que.remove();
            // TODO: logic
            if (node.left != null) {
                que.add(node.left);
            }
            if (node.right != null) {
                que.add(node.right);
            }
        }
    }

    return ans;
}
`,CE=`#include <queue>

using namespace std;


int fn(TreeNode* root) {
    queue<TreeNode*> que;
    que.push(root);
    int ans = 0;

    while (!que.empty()) {
        int currentLength = que.size();
        // TODO: logic for current level

        for (int i = 0; i < currentLength; i++) {
            TreeNode* node = que.front();
            que.pop();
            // TODO: logic
            if (node->left != nullptr) {
                que.push(node->left);
            }
            if (node->right != nullptr) {
                que.push(node->right);
            }
        }
    }

    return ans;
}
`,DE=`def fn(root, target):
    curr = root

    while curr:
        if target < curr.val:
            curr = curr.left
        elif target > curr.val:
            curr = curr.right
        else:
            # TODO: found match (or split point for LCA)
            return curr

    return None
`,RE=`const fn = (root, target) => {
    let curr = root

    while (curr) {
        if (target < curr.val) {
            curr = curr.left
        } else if (target > curr.val) {
            curr = curr.right
        } else {
            // TODO: found match (or split point for LCA)
            return curr
        }
    }

    return null
}
`,LE=`public TreeNode fn(TreeNode root, int target) {
    TreeNode curr = root;

    while (curr != null) {
        if (target < curr.val) {
            curr = curr.left;
        } else if (target > curr.val) {
            curr = curr.right;
        } else {
            // TODO: found match (or split point for LCA)
            return curr;
        }
    }

    return null;
}
`,jE=`TreeNode* fn(TreeNode* root, int target) {
    TreeNode* curr = root;

    while (curr) {
        if (target < curr->val) {
            curr = curr->left;
        } else if (target > curr->val) {
            curr = curr->right;
        } else {
            // TODO: found match (or split point for LCA)
            return curr;
        }
    }

    return nullptr;
}
`,zE=`def dfs(root):
    stack = [root]
    ans = 0

    while stack:
        node = stack.pop()
        # TODO: logic
        if node.left:
            stack.append(node.left)
        if node.right:
            stack.append(node.right)

    return ans
`,BE=`const dfs = (root) => {
    let stack = [root]
    let ans = 0

    while (stack.length) {
        let node = stack.pop()
        // TODO: logic
        if (node.left) {
            stack.push(node.left)
        }
        if (node.right) {
            stack.push(node.right)
        }
    }

    return ans
}
`,qE=`import java.util.Stack;


public int dfs(TreeNode root) {
    Stack<TreeNode> stack = new Stack<>();
    stack.push(root);
    int ans = 0;

    while (!stack.isEmpty()) {
        TreeNode node = stack.pop();
        // TODO: logic
        if (node.left != null) {
            stack.push(node.left);
        }
        if (node.right != null) {
            stack.push(node.right);
        }
    }

    return ans;
}
`,UE=`#include <stack>

using namespace std;


int dfs(TreeNode* root) {
    stack<TreeNode*> stack;
    stack.push(root);
    int ans = 0;

    while (!stack.empty()) {
        TreeNode* node = stack.top();
        stack.pop();
        // TODO: logic
        if (node->left) {
            stack.push(node->left);
        }
        if (node->right) {
            stack.push(node->right);
        }
    }

    return ans;
}
`,HE=`def dfs(root):
    if not root:
        return

    ans = 0

    # TODO: logic
    dfs(root.left)
    dfs(root.right)

    return ans
`,YE=`const dfs = (root) => {
    if (!root) {
        return
    }

    let ans = 0

    // TODO: logic
    dfs(root.left)
    dfs(root.right)

    return ans
}
`,KE=`public int dfs(TreeNode root) {
    if (root == null) {
        return 0;
    }

    int ans = 0;

    // TODO: logic
    ans += dfs(root.left);
    ans += dfs(root.right);

    return ans;
}
`,GE=`int dfs(TreeNode* root) {
    if (root == nullptr) {
        return 0;
    }

    int ans = 0;

    // TODO: logic
    dfs(root.left);
    dfs(root.right);

    return ans;
}
`,VE=`def fn(arr):
    write = 0

    for read in range(len(arr)):
        if KEEP_CONDITION:
            # TODO: decide whether arr[read] stays
            arr[write] = arr[read]
            write += 1

    return write
`,IE=`const fn = (arr) => {
    let write = 0

    for (let read = 0; read < arr.length; read++) {
        if (KEEP_CONDITION) {
            // TODO: decide whether arr[read] stays
            arr[write] = arr[read]
            write++
        }
    }

    return write
}
`,QE=`public int fn(int[] arr) {
    int write = 0;

    for (int read = 0; read < arr.length; read++) {
        if (KEEP_CONDITION) {
            // TODO: decide whether arr[read] stays
            arr[write] = arr[read];
            write++;
        }
    }

    return write;
}
`,XE=`#include <vector>

using namespace std;


int fn(vector<int>& arr) {
    int write = 0;

    for (int read = 0; read < (int)arr.size(); read++) {
        if (KEEP_CONDITION) {
            // TODO: decide whether arr[read] stays
            arr[write] = arr[read];
            write++;
        }
    }

    return write;
}
`,JE=`def fn(arr):
    ans = 0
    left = 0
    right = len(arr) - 1

    while left < right:
        # TODO: logic with left and right
        if CONDITION:
            left += 1
        else:
            right -= 1

    return ans
`,ZE=`const fn = (arr) => {
    let ans = 0
    let left = 0
    let right = arr.length - 1

    while (left < right) {
        // TODO: logic with left and right
        if (CONDITION) {
            left++
        } else {
            right--
        }
    }

    return ans
}
`,PE=`public int fn(int[] arr) {
    int ans = 0;
    int left = 0;
    int right = arr.length - 1;

    while (left < right) {
        // TODO: logic with left and right
        if (CONDITION) {
            left++;
        } else {
            right--;
        }
    }

    return ans;
}
`,FE=`#include <vector>

using namespace std;


int fn(vector<int>& arr) {
    int ans = 0;
    int left = 0;
    int right = arr.size() - 1;

    while (left < right) {
        // TODO: logic with left and right
        if (CONDITION) {
            left++;
        } else {
            right--;
        }
    }

    return ans;
}
`,WE=`def fn(arr1, arr2):
    i = 0
    j = 0
    ans = 0

    while i < len(arr1) and j < len(arr2):
        # TODO: logic
        if CONDITION:
            i += 1
        else:
            j += 1

    while i < len(arr1):
        # TODO: logic
        i += 1

    while j < len(arr2):
        # TODO: logic
        j += 1

    return ans
`,$E=`let fn = (arr1, arr2) => {
    let ans = 0
    let i = 0
    let j = 0

    while (i < arr1.length && j < arr2.length) {
        // TODO: logic
        if (CONDITION) {
            i++
        } else {
            j++
        }
    }

    while (i < arr1.length) {
        // TODO: logic
        i++
    }

    while (j < arr2.length) {
        // TODO: logic
        j++
    }

    return ans
}
`,n3=`public int fn(int[] arr1, int[] arr2) {
    int i = 0;
    int j = 0;
    int ans = 0;

    while (i < arr1.length && j < arr2.length) {
        // TODO: logic
        if (CONDITION) {
            i++;
        } else {
            j++;
        }
    }

    while (i < arr1.length) {
        // TODO: logic
        i++;
    }

    while (j < arr2.length) {
        // TODO: logic
        j++;
    }

    return ans;
}
`,e3=`#include <vector>

using namespace std;


int fn(vector<int>& arr1, vector<int>& arr2) {
    int i = 0;
    int j = 0;
    int ans = 0;

    while (i < arr1.size() && j < arr2.size()) {
        // TODO: logic
        if (CONDITION) {
            i++;
        } else {
            j++;
        }
    }

    while (i < arr1.size()) {
        // TODO: logic
        i++;
    }

    while (j < arr2.size()) {
        // TODO: logic
        j++;
    }

    return ans;
}
`,W=(s,f,d,c,T)=>({title:s,code:{python:f,javascript:d,java:c,cpp:T}}),t3={backtracking:W("backtracking",oS,uS,cS,dS),"backtracking-pruning":W("backtracking with pruning",fS,hS,mS,pS),"binary-search":W("binary search",gS,vS,bS,yS),"binary-search-greedy-maximum":W("greedy (maximum)",_S,SS,wS,TS),"binary-search-greedy-minimum":W("greedy (minimum)",ES,OS,xS,NS),"binary-search-left-insertion":W("duplicate elements, left-most insertion point",AS,kS,MS,CS),"binary-search-right-insertion":W("duplicate elements, right-most insertion point",DS,RS,LS,jS),"bitmanipulation-check-power-of-two":W("check if number is power of 2",zS,BS,qS,US),"bitmanipulation-clear-kth-bit":W("clear kth bit",HS,YS,KS,GS),"bitmanipulation-count-set-bits":W("count set bits",VS,IS,QS,XS),"bitmanipulation-divide-power-of-two":W("divide by 2^k",JS,ZS,PS,FS),"bitmanipulation-get-rightmost-bit":W("get rightmost bit",WS,$S,n2,e2),"bitmanipulation-multiply-power-of-two":W("multiply by 2^k",t2,a2,i2,l2),"bitmanipulation-set-kth-bit":W("set kth bit",r2,s2,o2,u2),"bitmanipulation-swap-variables":W("swap two variables",c2,d2,f2,h2),"bitmanipulation-test-kth-bit":W("test kth-bit",m2,p2,g2,v2),"bitmanipulation-toggle-kth-bit":W("toggle kth bit",b2,y2,_2,S2),"dp-01-knapsack":W("0/1 knapsack",w2,T2,E2,O2),"dp-bottom-up":W("DP bottom-up",x2,N2,A2,k2),"dp-kadane":W("Kadane (max-sum subarray)",M2,C2,D2,R2),"dp-sequence-1d":W("1D sequence DP (LIS)",L2,j2,z2,B2),"dp-sequence-2d":W("2D two-sequence DP (LCS)",q2,U2,H2,Y2),"dp-top-down":W("DP top-down",K2,G2,V2,I2),"dp-unbounded-knapsack":W("unbounded knapsack",Q2,X2,J2,Z2),"ds-hash-map":W("hash map",P2,F2,W2,$2),"ds-lru-cache":W("LRU cache (hash map + doubly linked list)",nw,ew,tw,aw),"ds-trie":W("trie",iw,lw,rw,sw),"ds-union-find":W("union find",ow,uw,cw,dw),"ds-union-find-optimized":W("union find optimized",fw,hw,mw,pw),"graph-bellman-ford":W("Bellman-Ford (shortest path)",gw,vw,bw,yw),"graph-bfs":W("BFS",_w,Sw,ww,Tw),"graph-dfs-iterative":W("DFS (iterative)",Aw,kw,Mw,Cw),"graph-dfs-recursive":W("DFS (recursive)",Dw,Rw,Lw,jw),"graph-dijkstra":W("Dijkstra (shortest path)",zw,Bw,qw,Uw),"graph-kahn":W("Kahn (topological sort)",Hw,Yw,Kw,Gw),"graph-kruskal":W("Kruskal (mst)",Vw,Iw,Qw,Xw),"graph-multi-source-bfs":W("multi-source BFS",Ew,Ow,xw,Nw),"graph-prim":W("Prim (mst)",Jw,Zw,Pw,Fw),greedy:W("greedy (single-pass exchange)",Ww,$w,nT,eT),"hashmap-find-number-of-subarrays":W("find number of subarrays that fit an exact criteria",tT,aT,iT,lT),"hashmap-frequency":W("hash map: frequency & complement lookup",rT,sT,oT,uT),"hashmap-sliding-window":W("sliding window",cT,dT,fT,hT),"heap-find-top-k-elements":W("find top k elements",mT,pT,gT,vT),"heap-merge-k":W("merge K sorted lists",bT,yT,_T,ST),"heap-two-heaps":W("two heaps (running median)",wT,TT,ET,OT),"linkedlist-fast-and-slow-pointer":W("fast and slow pointer",xT,NT,AT,kT),"linkedlist-merge-sorted":W("merge two sorted lists",MT,CT,DT,RT),"linkedlist-reverse":W("reverse linked list",LT,jT,zT,BT),"linkedlist-split-reverse-merge":W("split, reverse second half, merge",qT,UT,HT,YT),"prefix-sum":W("prefix sum",KT,GT,VT,IT),"queue-design":W("rolling queue (expire by window)",QT,XT,JT,ZT),"queue-monotonic-deque":W("monotonic deque (sliding window max)",PT,FT,WT,$T),"sliding-window":W("sliding window",nE,eE,tE,aE),"sliding-window-exactly-k":W("sliding window: exactly K",iE,lE,rE,sE),"sort-first":W("sort first, then scan (intervals)",oE,uE,cE,dE),"stack-matching":W("stack: matching and saved state",fE,hE,mE,pE),"stack-monotonic-decreasing":W("monotonic decreasing stack",gE,vE,bE,yE),"stack-monotonic-increasing":W("monotonic increasing stack",_E,SE,wE,TE),"string-building":W("efficient string building",EE,OE,xE,NE),"tree-bfs":W("BFS",AE,kE,ME,CE),"tree-bst-walk":W("BST walk (search / insert / LCA)",DE,RE,LE,jE),"tree-dfs-iterative":W("DFS (iterative)",zE,BE,qE,UE),"tree-dfs-recursive":W("DFS (recursive)",HE,YE,KE,GE),"two-pointers-fast-slow-inplace":W("two pointers: read/write in place",VE,IE,QE,XE),"two-pointers-one-input":W("two pointers: one input, opposite ends",JE,ZE,PE,FE),"two-pointers-two-inputs":W("two pointers: two inputs, exhaust both",WE,$E,n3,e3)};function a3(s){const f=Ei.leaves[s];return f?f.templateIds.map(d=>t3[d]).filter(d=>!!d):[]}const i3="_container_15mmp_1",l3="_buttonContainer_15mmp_15",r3="_tabButtonContainer_15mmp_24",s3="_tabButton_15mmp_24",io={container:i3,buttonContainer:l3,tabButtonContainer:r3,tabButton:s3},o3="_code_10mye_1",u3="_line_10mye_14",Lp={code:o3,line:u3};var $c,jp;function c3(){if(jp)return $c;jp=1;function s(m){return m instanceof Map?m.clear=m.delete=m.set=function(){throw new Error("map is read-only")}:m instanceof Set&&(m.add=m.clear=m.delete=function(){throw new Error("set is read-only")}),Object.freeze(m),Object.getOwnPropertyNames(m).forEach(C=>{const I=m[C],gn=typeof I;(gn==="object"||gn==="function")&&!Object.isFrozen(I)&&s(I)}),m}class f{constructor(C){C.data===void 0&&(C.data={}),this.data=C.data,this.isMatchIgnored=!1}ignoreMatch(){this.isMatchIgnored=!0}}function d(m){return m.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;")}function c(m,...C){const I=Object.create(null);for(const gn in m)I[gn]=m[gn];return C.forEach(function(gn){for(const ee in gn)I[ee]=gn[ee]}),I}const T="</span>",A=m=>!!m.scope,D=(m,{prefix:C})=>{if(m.startsWith("language:"))return m.replace("language:","language-");if(m.includes(".")){const I=m.split(".");return[`${C}${I.shift()}`,...I.map((gn,ee)=>`${gn}${"_".repeat(ee+1)}`)].join(" ")}return`${C}${m}`};class L{constructor(C,I){this.buffer="",this.classPrefix=I.classPrefix,C.walk(this)}addText(C){this.buffer+=d(C)}openNode(C){if(!A(C))return;const I=D(C.scope,{prefix:this.classPrefix});this.span(I)}closeNode(C){A(C)&&(this.buffer+=T)}value(){return this.buffer}span(C){this.buffer+=`<span class="${C}">`}}const q=(m={})=>{const C={children:[]};return Object.assign(C,m),C};class U{constructor(){this.rootNode=q(),this.stack=[this.rootNode]}get top(){return this.stack[this.stack.length-1]}get root(){return this.rootNode}add(C){this.top.children.push(C)}openNode(C){const I=q({scope:C});this.add(I),this.stack.push(I)}closeNode(){if(this.stack.length>1)return this.stack.pop()}closeAllNodes(){for(;this.closeNode(););}toJSON(){return JSON.stringify(this.rootNode,null,4)}walk(C){return this.constructor._walk(C,this.rootNode)}static _walk(C,I){return typeof I=="string"?C.addText(I):I.children&&(C.openNode(I),I.children.forEach(gn=>this._walk(C,gn)),C.closeNode(I)),C}static _collapse(C){typeof C!="string"&&C.children&&(C.children.every(I=>typeof I=="string")?C.children=[C.children.join("")]:C.children.forEach(I=>{U._collapse(I)}))}}class j extends U{constructor(C){super(),this.options=C}addText(C){C!==""&&this.add(C)}startScope(C){this.openNode(C)}endScope(){this.closeNode()}__addSublanguage(C,I){const gn=C.root;I&&(gn.scope=`language:${I}`),this.add(gn)}toHTML(){return new L(this,this.options).value()}finalize(){return this.closeAllNodes(),!0}}function v(m){return m?typeof m=="string"?m:m.source:null}function x(m){return X("(?=",m,")")}function H(m){return X("(?:",m,")*")}function Y(m){return X("(?:",m,")?")}function X(...m){return m.map(I=>v(I)).join("")}function $(m){const C=m[m.length-1];return typeof C=="object"&&C.constructor===Object?(m.splice(m.length-1,1),C):{}}function bn(...m){return"("+($(m).capture?"":"?:")+m.map(gn=>v(gn)).join("|")+")"}function hn(m){return new RegExp(m.toString()+"|").exec("").length-1}function fn(m,C){const I=m&&m.exec(C);return I&&I.index===0}const On=new RegExp(bn(/\[(?:[^\\\]]|\\.)*\]/,/\(\?<(?![=!])[^>]+>/,/\(\?'[^']+'/,/\(\??/,/\\([1-9][0-9]*)/,/\\./));function Yn(m,{joinWith:C}){let I=0;return m.map(gn=>{I+=1;const ee=I;let Bn=v(gn),P="";for(;Bn.length>0;){const G=On.exec(Bn);if(!G){P+=Bn;break}P+=Bn.substring(0,G.index),Bn=Bn.substring(G.index+G[0].length),G[0][0]==="\\"&&G[1]?P+="\\"+String(Number(G[1])+ee):(P+=G[0],(G[0]==="("||/^\(\?[<']/.test(G[0]))&&I++)}return P}).map(gn=>`(${gn})`).join(C)}const zn=/\b\B/,rn="[a-zA-Z]\\w*",pn="[a-zA-Z_]\\w*",xn="\\b\\d+(\\.\\d+)?",_n="(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",Xn="\\b(0b[01]+)",se="!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",Ke=(m={})=>{const C=/^#![ ]*\//;return m.binary&&(m.begin=X(C,/.*\b/,m.binary,/\b.*/)),c({scope:"meta",begin:C,end:/$/,relevance:0,"on:begin":(I,gn)=>{I.index!==0&&gn.ignoreMatch()}},m)},Oe={begin:"\\\\[\\s\\S]",relevance:0},oe={scope:"string",begin:"'",end:"'",illegal:"\\n",contains:[Oe]},K={scope:"string",begin:'"',end:'"',illegal:"\\n",contains:[Oe]},on={begin:/\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/},J=function(m,C,I={}){const gn=c({scope:"comment",begin:m,end:C,contains:[]},I);gn.contains.push({scope:"doctag",begin:"[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",end:/(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,excludeBegin:!0,relevance:0});const ee=bn("I","a","is","so","us","to","at","if","in","it","on",/[A-Za-z]+['](d|ve|re|ll|t|s|n)/,/[A-Za-z]+[-][a-z]+/,/[A-Za-z][a-z]{2,}/);return gn.contains.push({begin:X(/[ ]+/,"(",ee,/[.]?[:]?([.][ ]|[ ])/,"){3}")}),gn},kn=J("//","$"),Sn=J("/\\*","\\*/"),re=J("#","$"),pe={scope:"number",begin:xn,relevance:0},rt={scope:"number",begin:_n,relevance:0},g={scope:"number",begin:Xn,relevance:0},R={scope:"regexp",begin:/\/(?=[^/\n]*\/)/,end:/\/[gimuy]*/,contains:[Oe,{begin:/\[/,end:/\]/,relevance:0,contains:[Oe]}]},ln={scope:"title",begin:rn,relevance:0},Z={scope:"title",begin:pn,relevance:0},un={begin:"\\.\\s*"+pn,relevance:0};var Nn=Object.freeze({__proto__:null,APOS_STRING_MODE:oe,BACKSLASH_ESCAPE:Oe,BINARY_NUMBER_MODE:g,BINARY_NUMBER_RE:Xn,COMMENT:J,C_BLOCK_COMMENT_MODE:Sn,C_LINE_COMMENT_MODE:kn,C_NUMBER_MODE:rt,C_NUMBER_RE:_n,END_SAME_AS_BEGIN:function(m){return Object.assign(m,{"on:begin":(C,I)=>{I.data._beginMatch=C[1]},"on:end":(C,I)=>{I.data._beginMatch!==C[1]&&I.ignoreMatch()}})},HASH_COMMENT_MODE:re,IDENT_RE:rn,MATCH_NOTHING_RE:zn,METHOD_GUARD:un,NUMBER_MODE:pe,NUMBER_RE:xn,PHRASAL_WORDS_MODE:on,QUOTE_STRING_MODE:K,REGEXP_MODE:R,RE_STARTERS_RE:se,SHEBANG:Ke,TITLE_MODE:ln,UNDERSCORE_IDENT_RE:pn,UNDERSCORE_TITLE_MODE:Z});function nn(m,C){m.input[m.index-1]==="."&&C.ignoreMatch()}function cn(m,C){m.className!==void 0&&(m.scope=m.className,delete m.className)}function Pe(m,C){C&&m.beginKeywords&&(m.begin="\\b("+m.beginKeywords.split(" ").join("|")+")(?!\\.)(?=\\b|\\s)",m.__beforeBegin=nn,m.keywords=m.keywords||m.beginKeywords,delete m.beginKeywords,m.relevance===void 0&&(m.relevance=0))}function Wa(m,C){Array.isArray(m.illegal)&&(m.illegal=bn(...m.illegal))}function ga(m,C){if(m.match){if(m.begin||m.end)throw new Error("begin & end are not supported with match");m.begin=m.match,delete m.match}}function pt(m,C){m.relevance===void 0&&(m.relevance=1)}const xe=(m,C)=>{if(!m.beforeMatch)return;if(m.starts)throw new Error("beforeMatch cannot be used with starts");const I=Object.assign({},m);Object.keys(m).forEach(gn=>{delete m[gn]}),m.keywords=I.keywords,m.begin=X(I.beforeMatch,x(I.begin)),m.starts={relevance:0,contains:[Object.assign(I,{endsParent:!0})]},m.relevance=0,delete I.beforeMatch},Wn=["of","and","for","in","not","or","if","then","parent","list","value"],gt="keyword";function va(m,C,I=gt){const gn=Object.create(null);return typeof m=="string"?ee(I,m.split(" ")):Array.isArray(m)?ee(I,m):Object.keys(m).forEach(function(Bn){Object.assign(gn,va(m[Bn],C,Bn))}),gn;function ee(Bn,P){C&&(P=P.map(G=>G.toLowerCase())),P.forEach(function(G){const mn=G.split("|");gn[mn[0]]=[Bn,zt(mn[0],mn[1])]})}}function zt(m,C){return C?Number(C):Oi(m)?0:1}function Oi(m){return Wn.includes(m.toLowerCase())}const $a={},Fe=m=>{console.error(m)},xi=(m,...C)=>{console.log(`WARN: ${m}`,...C)},Nt=(m,C)=>{$a[`${m}/${C}`]||(console.log(`Deprecated as of ${m}. ${C}`),$a[`${m}/${C}`]=!0)},ba=new Error;function Sl(m,C,{key:I}){let gn=0;const ee=m[I],Bn={},P={};for(let G=1;G<=C.length;G++)P[G+gn]=ee[G],Bn[G+gn]=!0,gn+=hn(C[G-1]);m[I]=P,m[I]._emit=Bn,m[I]._multi=!0}function Bt(m){if(Array.isArray(m.begin)){if(m.skip||m.excludeBegin||m.returnBegin)throw Fe("skip, excludeBegin, returnBegin not compatible with beginScope: {}"),ba;if(typeof m.beginScope!="object"||m.beginScope===null)throw Fe("beginScope must be object"),ba;Sl(m,m.begin,{key:"beginScope"}),m.begin=Yn(m.begin,{joinWith:""})}}function wl(m){if(Array.isArray(m.end)){if(m.skip||m.excludeEnd||m.returnEnd)throw Fe("skip, excludeEnd, returnEnd not compatible with endScope: {}"),ba;if(typeof m.endScope!="object"||m.endScope===null)throw Fe("endScope must be object"),ba;Sl(m,m.end,{key:"endScope"}),m.end=Yn(m.end,{joinWith:""})}}function Tl(m){m.scope&&typeof m.scope=="object"&&m.scope!==null&&(m.beginScope=m.scope,delete m.scope)}function mo(m){Tl(m),typeof m.beginScope=="string"&&(m.beginScope={_wrap:m.beginScope}),typeof m.endScope=="string"&&(m.endScope={_wrap:m.endScope}),Bt(m),wl(m)}function xr(m){function C(P,G){return new RegExp(v(P),"m"+(m.case_insensitive?"i":"")+(m.unicodeRegex?"u":"")+(G?"g":""))}class I{constructor(){this.matchIndexes={},this.regexes=[],this.matchAt=1,this.position=0}addRule(G,mn){mn.position=this.position++,this.matchIndexes[this.matchAt]=mn,this.regexes.push([mn,G]),this.matchAt+=hn(G)+1}compile(){this.regexes.length===0&&(this.exec=()=>null);const G=this.regexes.map(mn=>mn[1]);this.matcherRe=C(Yn(G,{joinWith:"|"}),!0),this.lastIndex=0}exec(G){this.matcherRe.lastIndex=this.lastIndex;const mn=this.matcherRe.exec(G);if(!mn)return null;const be=mn.findIndex((qt,ya)=>ya>0&&qt!==void 0),fe=this.matchIndexes[be];return mn.splice(0,be),Object.assign(mn,fe)}}class gn{constructor(){this.rules=[],this.multiRegexes=[],this.count=0,this.lastIndex=0,this.regexIndex=0}getMatcher(G){if(this.multiRegexes[G])return this.multiRegexes[G];const mn=new I;return this.rules.slice(G).forEach(([be,fe])=>mn.addRule(be,fe)),mn.compile(),this.multiRegexes[G]=mn,mn}resumingScanAtSamePosition(){return this.regexIndex!==0}considerAll(){this.regexIndex=0}addRule(G,mn){this.rules.push([G,mn]),mn.type==="begin"&&this.count++}exec(G){const mn=this.getMatcher(this.regexIndex);mn.lastIndex=this.lastIndex;let be=mn.exec(G);if(this.resumingScanAtSamePosition()&&!(be&&be.index===this.lastIndex)){const fe=this.getMatcher(0);fe.lastIndex=this.lastIndex+1,be=fe.exec(G)}return be&&(this.regexIndex+=be.position+1,this.regexIndex===this.count&&this.considerAll()),be}}function ee(P){const G=new gn;return P.contains.forEach(mn=>G.addRule(mn.begin,{rule:mn,type:"begin"})),P.terminatorEnd&&G.addRule(P.terminatorEnd,{type:"end"}),P.illegal&&G.addRule(P.illegal,{type:"illegal"}),G}function Bn(P,G){const mn=P;if(P.isCompiled)return mn;[cn,ga,mo,xe].forEach(fe=>fe(P,G)),m.compilerExtensions.forEach(fe=>fe(P,G)),P.__beforeBegin=null,[Pe,Wa,pt].forEach(fe=>fe(P,G)),P.isCompiled=!0;let be=null;return typeof P.keywords=="object"&&P.keywords.$pattern&&(P.keywords=Object.assign({},P.keywords),be=P.keywords.$pattern,delete P.keywords.$pattern),be=be||/\w+/,P.keywords&&(P.keywords=va(P.keywords,m.case_insensitive)),mn.keywordPatternRe=C(be,!0),G&&(P.begin||(P.begin=/\B|\b/),mn.beginRe=C(mn.begin),!P.end&&!P.endsWithParent&&(P.end=/\B|\b/),P.end&&(mn.endRe=C(mn.end)),mn.terminatorEnd=v(mn.end)||"",P.endsWithParent&&G.terminatorEnd&&(mn.terminatorEnd+=(P.end?"|":"")+G.terminatorEnd)),P.illegal&&(mn.illegalRe=C(P.illegal)),P.contains||(P.contains=[]),P.contains=[].concat(...P.contains.map(function(fe){return El(fe==="self"?P:fe)})),P.contains.forEach(function(fe){Bn(fe,mn)}),P.starts&&Bn(P.starts,G),mn.matcher=ee(mn),mn}if(m.compilerExtensions||(m.compilerExtensions=[]),m.contains&&m.contains.includes("self"))throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");return m.classNameAliases=c(m.classNameAliases||{}),Bn(m)}function Ni(m){return m?m.endsWithParent||Ni(m.starts):!1}function El(m){return m.variants&&!m.cachedVariants&&(m.cachedVariants=m.variants.map(function(C){return c(m,{variants:null},C)})),m.cachedVariants?m.cachedVariants:Ni(m)?c(m,{starts:m.starts?c(m.starts):null}):Object.isFrozen(m)?c(m):m}var Ol="11.12.0";class po extends Error{constructor(C,I){super(C),this.name="HTMLInjectionError",this.html=I}}const xl=d,Ge=c,Nr=Symbol("nomatch"),Ar=7,Nl=function(m){const C=Object.create(null),I=Object.create(null),gn=[];let ee=!0;const Bn="Could not find the language '{}', did you forget to load/include a language module?",P={disableAutodetect:!0,name:"Plain text",contains:[]};let G={ignoreUnescapedHTML:!1,throwUnescapedHTML:!1,noHighlightRe:/^(no-?highlight)$/i,languageDetectRe:/\blang(?:uage)?-([\w-]+)\b/i,classPrefix:"hljs-",cssSelector:"pre code",languages:null,__emitter:j};function mn(z){return G.noHighlightRe.test(z)}function be(z){let tn=z.className+" ";tn+=z.parentNode?z.parentNode.className:"";const Mn=G.languageDetectRe.exec(tn);if(Mn){const $n=kt(Mn[1]);return $n||(xi(Bn.replace("{}",Mn[1])),xi("Falling back to no-highlight mode for this block.",z)),$n?Mn[1]:"no-highlight"}return tn.split(/\s+/).find($n=>mn($n)||kt($n))}function fe(z,tn,Mn){let $n="",ge="";typeof tn=="object"?($n=z,Mn=tn.ignoreIllegals,ge=tn.language):(Nt("10.7.0","highlight(lang, code, ...args) has been deprecated."),Nt("10.7.0",`Please use highlight(code, options) instead.
https://github.com/highlightjs/highlight.js/issues/2277`),ge=z,$n=tn),Mn===void 0&&(Mn=!0);const $e={code:$n,language:ge};We("before:highlight",$e);const nt=$e.result?$e.result:qt($e.language,$e.code,Mn);return nt.code=$e.code,We("after:highlight",nt),nt}function qt(z,tn,Mn,$n){const ge=Object.create(null);function $e(Q,an){return Q.keywords[an]}function nt(){if(!yn.keywords){_e.addText(Kn);return}let Q=0;yn.keywordPatternRe.lastIndex=0;let an=yn.keywordPatternRe.exec(Kn),wn="";for(;an;){wn+=Kn.substring(Q,an.index);const Gn=bt.case_insensitive?an[0].toLowerCase():an[0],Jn=$e(yn,Gn);if(Jn){const[st,Br]=Jn;if(_e.addText(wn),wn="",ge[Gn]=(ge[Gn]||0)+1,ge[Gn]<=Ar&&(ta+=Br),st.startsWith("_"))wn+=an[0];else{const Cl=bt.classNameAliases[st]||st;Me(an[0],Cl)}}else wn+=an[0];Q=yn.keywordPatternRe.lastIndex,an=yn.keywordPatternRe.exec(Kn)}wn+=Kn.substring(Q),_e.addText(wn)}function Wt(){if(Kn==="")return;let Q=null;if(typeof yn.subLanguage=="string"){if(!C[yn.subLanguage]){_e.addText(Kn);return}Q=qt(yn.subLanguage,Kn,!0,qn[yn.subLanguage]),qn[yn.subLanguage]=Q._top}else Q=_a(Kn,yn.subLanguage.length?yn.subLanguage:null);yn.relevance>0&&(ta+=Q.relevance),_e.__addSublanguage(Q._emitter,Q.language)}function ke(){yn.subLanguage!=null?Wt():nt(),Kn=""}function Me(Q,an){Q!==""&&(_e.startScope(an),_e.addText(Q),_e.endScope())}function $t(Q,an){let wn=1;const Gn=an.length-1;for(;wn<=Gn;){if(!Q._emit[wn]){wn++;continue}const Jn=bt.classNameAliases[Q[wn]]||Q[wn],st=an[wn];Jn?Me(st,Jn):(Kn=st,nt(),Kn=""),wn++}}function Ta(Q,an){return Q.scope&&typeof Q.scope=="string"&&_e.openNode(bt.classNameAliases[Q.scope]||Q.scope),Q.beginScope&&(Q.beginScope._wrap?(Me(Kn,bt.classNameAliases[Q.beginScope._wrap]||Q.beginScope._wrap),Kn=""):Q.beginScope._multi&&($t(Q.beginScope,an),Kn="")),yn=Object.create(Q,{parent:{value:yn}}),yn}function na(Q,an,wn){let Gn=fn(Q.endRe,wn);if(Gn){if(Q["on:end"]){const Jn=new f(Q);Q["on:end"](an,Jn),Jn.isMatchIgnored&&(Gn=!1)}if(Gn){for(;Q.endsParent&&Q.parent;)Q=Q.parent;return Q}}if(Q.endsWithParent)return na(Q.parent,an,wn)}function ye(Q){return yn.matcher.regexIndex===0?(Kn+=Q[0],1):(Mi=!0,0)}function Rr(Q){const an=Q[0],wn=Q.rule,Gn=new f(wn),Jn=[wn.__beforeBegin,wn["on:begin"]];for(const st of Jn)if(st&&(st(Q,Gn),Gn.isMatchIgnored))return ye(an);return wn.skip?Kn+=an:(wn.excludeBegin&&(Kn+=an),ke(),!wn.returnBegin&&!wn.excludeBegin&&(Kn=an)),Ta(wn,Q),wn.returnBegin?0:an.length}function Lr(Q){const an=Q[0],wn=tn.substring(Q.index),Gn=na(yn,Q,wn);if(!Gn)return Nr;const Jn=yn;yn.endScope&&yn.endScope._wrap?(ke(),Me(an,yn.endScope._wrap)):yn.endScope&&yn.endScope._multi?(ke(),$t(yn.endScope,Q)):Jn.skip?Kn+=an:(Jn.returnEnd||Jn.excludeEnd||(Kn+=an),ke(),Jn.excludeEnd&&(Kn=an));do yn.scope&&_e.closeNode(),!yn.skip&&!yn.subLanguage&&(ta+=yn.relevance),yn=yn.parent;while(yn!==Gn.parent);return Gn.starts&&Ta(Gn.starts,Q),Jn.returnEnd?0:an.length}function jr(){const Q=[];for(let an=yn;an!==bt;an=an.parent)an.scope&&Q.unshift(an.scope);Q.forEach(an=>_e.openNode(an))}let vt={};function ea(Q,an){const wn=an&&an[0];if(Kn+=Q,wn==null)return ke(),0;if(vt.type==="begin"&&an.type==="end"&&vt.index===an.index&&wn===""){if(Kn+=tn.slice(an.index,an.index+1),!ee){const Gn=new Error(`0 width match regex (${z})`);throw Gn.languageName=z,Gn.badRule=vt.rule,Gn}return 1}if(vt=an,an.type==="begin")return Rr(an);if(an.type==="illegal"&&!Mn){const Gn=new Error('Illegal lexeme "'+wn+'" for mode "'+(yn.scope||"<unnamed>")+'"');throw Gn.mode=yn,Gn}else if(an.type==="end"){const Gn=Lr(an);if(Gn!==Nr)return Gn}if(an.type==="illegal"&&wn==="")return an.index===tn.length||(Kn+=`
`),1;if(je>1e5&&je>an.index*3)throw new Error("potential infinite loop, way more iterations than matches");return Kn+=wn,wn.length}const bt=kt(z);if(!bt)throw Fe(Bn.replace("{}",z)),new Error('Unknown language: "'+z+'"');const zr=xr(bt);let ki="",yn=$n||zr;const qn={},_e=new G.__emitter(G);jr();let Kn="",ta=0,Le=0,je=0,Mi=!1;try{if(bt.__emitTokens)bt.__emitTokens(tn,_e);else{for(yn.matcher.considerAll();;){je++,Mi?Mi=!1:yn.matcher.considerAll(),yn.matcher.lastIndex=Le;const Q=yn.matcher.exec(tn);if(!Q)break;const an=tn.substring(Le,Q.index),wn=ea(an,Q);Le=Q.index+wn}ea(tn.substring(Le))}return _e.finalize(),ki=_e.toHTML(),{language:z,value:ki,relevance:ta,illegal:!1,_emitter:_e,_top:yn}}catch(Q){if(Q.message&&Q.message.includes("Illegal"))return{language:z,value:xl(tn),illegal:!0,relevance:0,_illegalBy:{message:Q.message,index:Le,context:tn.slice(Le-100,Le+100),mode:Q.mode,resultSoFar:ki},_emitter:_e};if(ee)return{language:z,value:xl(tn),illegal:!1,relevance:0,errorRaised:Q,_emitter:_e,_top:yn};throw Q}}function ya(z){const tn={value:xl(z),illegal:!1,relevance:0,_top:P,_emitter:new G.__emitter(G)};return tn._emitter.addText(z),tn}function _a(z,tn){tn=tn||G.languages||Object.keys(C);const Mn=ya(z),$n=tn.filter(kt).filter(Ai).map(ke=>qt(ke,z,!1));$n.unshift(Mn);const ge=$n.sort((ke,Me)=>{if(ke.relevance!==Me.relevance)return Me.relevance-ke.relevance;if(ke.language&&Me.language){if(kt(ke.language).supersetOf===Me.language)return 1;if(kt(Me.language).supersetOf===ke.language)return-1}return 0}),[$e,nt]=ge,Wt=$e;return Wt.secondBest=nt,Wt}function Ft(z,tn,Mn){const $n=tn&&I[tn]||Mn;z.classList.add("hljs"),z.classList.add(`language-${$n}`)}function Sa(z){let tn=null;const Mn=be(z);if(mn(Mn))return;if(We("before:highlightElement",{el:z,language:Mn}),z.dataset.highlighted){console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.",z);return}if(z.children.length>0&&(G.ignoreUnescapedHTML||(console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."),console.warn("https://github.com/highlightjs/highlight.js/wiki/security"),console.warn("The element with unescaped HTML:"),console.warn(z)),G.throwUnescapedHTML))throw new po("One of your code blocks includes unescaped HTML.",z.innerHTML);tn=z;const $n=tn.textContent,ge=Mn?fe($n,{language:Mn,ignoreIllegals:!0}):_a($n);z.innerHTML=ge.value,z.dataset.highlighted="yes",Ft(z,Mn,ge.language),z.result={language:ge.language,re:ge.relevance,relevance:ge.relevance},ge.secondBest&&(z.secondBest={language:ge.secondBest.language,relevance:ge.secondBest.relevance}),We("after:highlightElement",{el:z,result:ge,text:$n})}function ni(z){G=Ge(G,z)}const kr=()=>{wa(),Nt("10.6.0","initHighlighting() deprecated.  Use highlightAll() now.")};function go(){wa(),Nt("10.6.0","initHighlightingOnLoad() deprecated.  Use highlightAll() now.")}let Al=!1;function wa(){function z(){wa()}if(document.readyState==="loading"){Al||window.addEventListener("DOMContentLoaded",z,!1),Al=!0;return}document.querySelectorAll(G.cssSelector).forEach(Sa)}function ei(z,tn){let Mn=null;try{Mn=tn(m)}catch($n){if(Fe("Language definition for '{}' could not be registered.".replace("{}",z)),ee)Fe($n);else throw $n;Mn=P}Mn.name||(Mn.name=z),C[z]=Mn,Mn.rawDefinition=tn.bind(null,m),Mn.aliases&&kl(Mn.aliases,{languageName:z})}function vo(z){delete C[z];for(const tn of Object.keys(I))I[tn]===z&&delete I[tn]}function Mr(){return Object.keys(C)}function kt(z){return z=(z||"").toLowerCase(),C[z]||C[I[z]]}function kl(z,{languageName:tn}){typeof z=="string"&&(z=[z]),z.forEach(Mn=>{I[Mn.toLowerCase()]=tn})}function Ai(z){const tn=kt(z);return tn&&!tn.disableAutodetect}function Ml(z){z["before:highlightBlock"]&&!z["before:highlightElement"]&&(z["before:highlightElement"]=tn=>{z["before:highlightBlock"](Object.assign({block:tn.el},tn))}),z["after:highlightBlock"]&&!z["after:highlightElement"]&&(z["after:highlightElement"]=tn=>{z["after:highlightBlock"](Object.assign({block:tn.el},tn))})}function Cr(z){Ml(z),gn.push(z)}function Dr(z){const tn=gn.indexOf(z);tn!==-1&&gn.splice(tn,1)}function We(z,tn){const Mn=z;gn.forEach(function($n){$n[Mn]&&$n[Mn](tn)})}function Ne(z){return Nt("10.7.0","highlightBlock will be removed entirely in v12.0"),Nt("10.7.0","Please use highlightElement now."),Sa(z)}Object.assign(m,{highlight:fe,highlightAuto:_a,highlightAll:wa,highlightElement:Sa,highlightBlock:Ne,configure:ni,initHighlighting:kr,initHighlightingOnLoad:go,registerLanguage:ei,unregisterLanguage:vo,listLanguages:Mr,getLanguage:kt,registerAliases:kl,autoDetection:Ai,inherit:Ge,addPlugin:Cr,removePlugin:Dr}),m.debugMode=function(){ee=!1},m.safeMode=function(){ee=!0},m.versionString=Ol,m.regex={concat:X,lookahead:x,either:bn,optional:Y,anyNumberOfTimes:H};for(const z in Nn)typeof Nn[z]=="object"&&s(Nn[z]);return Object.assign(m,Nn),m},At=Nl({});return At.newInstance=()=>Nl({}),$c=At,At.HighlightJS=At,At.default=At,$c}var d3=c3();const Or=_l(d3),zp="[A-Za-z$_][0-9A-Za-z$_]*",f3=["as","in","of","if","for","while","finally","var","new","function","do","return","void","else","break","catch","instanceof","with","throw","case","default","try","switch","continue","typeof","delete","let","yield","const","class","debugger","async","await","static","import","from","export","extends","using"],h3=["true","false","null","undefined","NaN","Infinity"],$p=["Object","Function","Boolean","Symbol","Math","Date","Number","BigInt","String","RegExp","Array","Float32Array","Float64Array","Int8Array","Uint8Array","Uint8ClampedArray","Int16Array","Int32Array","Uint16Array","Uint32Array","BigInt64Array","BigUint64Array","Set","Map","WeakSet","WeakMap","ArrayBuffer","SharedArrayBuffer","Atomics","DataView","JSON","Promise","Generator","GeneratorFunction","AsyncFunction","Reflect","Proxy","Intl","WebAssembly"],ng=["Error","EvalError","InternalError","RangeError","ReferenceError","SyntaxError","TypeError","URIError"],eg=["setInterval","setTimeout","clearInterval","clearTimeout","require","exports","eval","isFinite","isNaN","parseFloat","parseInt","decodeURI","decodeURIComponent","encodeURI","encodeURIComponent","escape","unescape"],m3=["arguments","this","super","console","window","document","localStorage","sessionStorage","module","self","global"],p3=[].concat(eg,$p,ng);function g3(s){const f=s.regex,d=(J,{after:kn})=>{const Sn="</"+J[0].slice(1);return J.input.indexOf(Sn,kn)!==-1},c=zp,T={begin:"<>",end:"</>"},A=/<[A-Za-z0-9\\._:-]+\s*\/>/,D={begin:/<[A-Za-z0-9\\._:-]+/,end:/\/[A-Za-z0-9\\._:-]+>|\/>/,isTrulyOpeningTag:(J,kn)=>{const Sn=J[0].length+J.index,re=J.input[Sn];if(re==="<"||re===","){kn.ignoreMatch();return}re===">"&&(d(J,{after:Sn})||kn.ignoreMatch());let pe;const rt=J.input.substring(Sn);if(pe=rt.match(/^\s*=/)){kn.ignoreMatch();return}if((pe=rt.match(/^\s+extends\s+/))&&pe.index===0){kn.ignoreMatch();return}}},L={$pattern:zp,keyword:f3,literal:h3,built_in:p3,"variable.language":m3},q="[0-9](_?[0-9])*",U=`\\.(${q})`,j="0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",v={className:"number",variants:[{begin:`(\\b(${j})((${U})|\\.)?|(${U}))[eE][+-]?(${q})\\b`},{begin:`\\b(${j})\\b((${U})\\b|\\.)?|(${U})\\b`},{begin:"\\b(0|[1-9](_?[0-9])*)n\\b"},{begin:"\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"},{begin:"\\b0[bB][0-1](_?[0-1])*n?\\b"},{begin:"\\b0[oO][0-7](_?[0-7])*n?\\b"},{begin:"\\b0[0-7]+n?\\b"}],relevance:0},x={className:"subst",begin:"\\$\\{",end:"\\}",keywords:L,contains:[]},H={begin:".?html`",end:"",starts:{end:"`",returnEnd:!1,contains:[s.BACKSLASH_ESCAPE,x],subLanguage:"xml"}},Y={begin:".?css`",end:"",starts:{end:"`",returnEnd:!1,contains:[s.BACKSLASH_ESCAPE,x],subLanguage:"css"}},X={begin:".?gql`",end:"",starts:{end:"`",returnEnd:!1,contains:[s.BACKSLASH_ESCAPE,x],subLanguage:"graphql"}},$={className:"string",begin:"`",end:"`",contains:[s.BACKSLASH_ESCAPE,x]},hn={className:"comment",variants:[s.COMMENT(/\/\*\*(?!\/)/,"\\*/",{relevance:0,contains:[{begin:"(?=@[A-Za-z]+)",relevance:0,contains:[{className:"doctag",begin:"@[A-Za-z]+"},{className:"type",begin:"\\{",end:"\\}",excludeEnd:!0,excludeBegin:!0,relevance:0},{className:"variable",begin:c+"(?=\\s*(-)|$)",endsParent:!0,relevance:0},{begin:/(?=[^\n])\s/,relevance:0}]}]}),s.C_BLOCK_COMMENT_MODE,s.C_LINE_COMMENT_MODE]},fn=[s.APOS_STRING_MODE,s.QUOTE_STRING_MODE,H,Y,X,$,{match:/\$\d+/},v];x.contains=fn.concat({begin:/\{/,end:/\}/,keywords:L,contains:["self"].concat(fn)});const On=[].concat(hn,x.contains),Yn=On.concat([{begin:/(\s*)\(/,end:/\)/,keywords:L,contains:["self"].concat(On)}]),zn={className:"params",begin:/(\s*)\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:L,contains:Yn},rn={variants:[{match:[/class/,/\s+/,c,/\s+/,/extends/,/\s+/,f.concat(c,"(",f.concat(/\./,c),")*")],scope:{1:"keyword",3:"title.class",5:"keyword",7:"title.class.inherited"}},{match:[/class/,/\s+/,c],scope:{1:"keyword",3:"title.class"}}]},pn={relevance:0,match:f.either(/\bJSON/,/\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/,/\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/,/\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),className:"title.class",keywords:{_:[...$p,...ng]}},xn={label:"use_strict",className:"meta",relevance:10,begin:/^\s*['"]use (strict|asm)['"]/},_n={variants:[{match:[/function/,/\s+/,c,/(?=\s*\()/]},{match:[/function/,/\s*(?=\()/]}],className:{1:"keyword",3:"title.function"},label:"func.def",contains:[zn],illegal:/%/},Xn={relevance:0,match:/\b[A-Z][A-Z_0-9]+\b/,className:"variable.constant"};function se(J){return f.concat("(?!",J.join("|"),")")}const Ke={match:f.concat(/\b/,se([...eg,"super","import","await"].map(J=>`${J}\\s*\\(`)),c,f.lookahead(/\s*\(/)),className:"title.function",relevance:0},Oe={begin:f.concat(/\./,f.lookahead(f.concat(c,/(?![0-9A-Za-z$_(])/))),end:c,excludeBegin:!0,keywords:"prototype",className:"property",relevance:0},oe={match:[/get|set/,/\s+/,c,/(?=\()/],className:{1:"keyword",3:"title.function"},contains:[{begin:/\(\)/},zn]},K="(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|"+s.UNDERSCORE_IDENT_RE+")\\s*=>",on={match:[/const|var|let/,/\s+/,c,/\s*/,/=\s*/,/(async\s*)?/,f.lookahead(K)],keywords:"async",className:{1:"keyword",3:"title.function"},contains:[zn]};return{name:"JavaScript",aliases:["js","jsx","mjs","cjs"],keywords:L,exports:{PARAMS_CONTAINS:Yn,CLASS_REFERENCE:pn},illegal:/#(?![$_A-Za-z])/,contains:[s.SHEBANG({label:"shebang",binary:"node",relevance:5}),xn,s.APOS_STRING_MODE,s.QUOTE_STRING_MODE,H,Y,X,$,hn,{match:/\$\d+/},v,pn,{scope:"attr",match:c+f.lookahead(":"),relevance:0},on,{begin:"("+s.RE_STARTERS_RE+"|\\b(case|return|throw)\\b)\\s*",keywords:"return throw case",relevance:0,contains:[hn,s.REGEXP_MODE,{className:"function",begin:K,returnBegin:!0,end:"\\s*=>",contains:[{className:"params",variants:[{begin:s.UNDERSCORE_IDENT_RE,relevance:0},{className:null,begin:/\(\s*\)/,skip:!0},{begin:/(\s*)\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:L,contains:Yn}]}]},{begin:/,/,relevance:0},{match:/\s+/,relevance:0},{variants:[{begin:T.begin,end:T.end},{match:A},{begin:D.begin,"on:begin":D.isTrulyOpeningTag,end:D.end}],subLanguage:"xml",contains:[{begin:D.begin,end:D.end,skip:!0,contains:["self"]}]}]},_n,{beginKeywords:"while if switch catch for"},{begin:"\\b(?!function)"+s.UNDERSCORE_IDENT_RE+"\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",returnBegin:!0,label:"func.def",contains:[zn,s.inherit(s.TITLE_MODE,{begin:c,className:"title.function"})]},{match:/\.\.\./,relevance:0},Oe,{match:"\\$"+c,relevance:0},{match:[/\bconstructor(?=\s*\()/],className:{1:"title.function"},contains:[zn]},Ke,Xn,rn,oe,{match:/\$[(.]/}]}}var vl="[0-9](_*[0-9])*",lo=`\\.(${vl})`,ro="[0-9a-fA-F](_*[0-9a-fA-F])*",Bp={className:"number",variants:[{begin:`(\\b(${vl})((${lo})|\\.)?|(${lo}))[eE][+-]?(${vl})[fFdD]?\\b`},{begin:`\\b(${vl})((${lo})[fFdD]?\\b|\\.([fFdD]\\b)?)`},{begin:`(${lo})[fFdD]?\\b`},{begin:`\\b(${vl})[fFdD]\\b`},{begin:`\\b0[xX]((${ro})\\.?|(${ro})?\\.(${ro}))[pP][+-]?(${vl})[fFdD]?\\b`},{begin:"\\b(0|[1-9](_*[0-9])*)[lL]?\\b"},{begin:`\\b0[xX](${ro})[lL]?\\b`},{begin:"\\b0(_*[0-7])*[lL]?\\b"},{begin:"\\b0[bB][01](_*[01])*[lL]?\\b"}],relevance:0};function tg(s,f,d){return d===-1?"":s.replace(f,c=>tg(s,f,d-1))}function v3(s){const f=s.regex,d="[À-ʸa-zA-Z_$][À-ʸa-zA-Z_$0-9]*",c="(?:(?:\\s*\\[\\s*])+)?",T=d+"<@@@>"+c,D="(?:"+("\\?(?:\\s+(?:extends|super)\\s+"+T+")?")+"|"+T+")",L=tg("(?:\\s*<\\s*"+D+"(?:\\s*,\\s*"+D+")*\\s*>)?",/<@@@>/g,2),x={keyword:["synchronized","abstract","private","var","static","if","const ","for","while","strictfp","finally","protected","import","native","final","void","enum","else","break","transient","catch","instanceof","volatile","case","assert","package","default","public","try","switch","continue","throws","protected","public","private","module","requires","exports","do","sealed","yield","permits","goto","when"],literal:["false","true","null"],type:["char","boolean","long","float","int","byte","short","double"],built_in:["super","this"]},H={className:"meta",begin:"@"+d,contains:[{begin:/\(/,end:/\)/,contains:["self"]}]},Y={className:"params",begin:/\(/,end:/\)/,keywords:x,relevance:0,contains:[s.C_BLOCK_COMMENT_MODE],endsParent:!0};return{name:"Java",aliases:["jsp"],keywords:x,illegal:/<\/|#/,contains:[s.COMMENT("/\\*\\*","\\*/",{relevance:0,contains:[{begin:/\w+@/,relevance:0},{className:"doctag",begin:"@[A-Za-z]+"}]}),{begin:/import java\.[a-z]+\./,keywords:"import",relevance:2},s.C_LINE_COMMENT_MODE,s.C_BLOCK_COMMENT_MODE,{begin:/"""/,end:/"""/,className:"string",contains:[s.BACKSLASH_ESCAPE]},s.APOS_STRING_MODE,s.QUOTE_STRING_MODE,{match:[/\b(?:class|interface|enum|extends|implements|new)/,/\s+/,d],className:{1:"keyword",3:"title.class"}},{match:/non-sealed/,scope:"keyword"},{beginKeywords:"new throw return else yield assert",relevance:0},{begin:[d,f.concat(L,c,/\s+/),d,c,/\s*/,/=(?!=)/],className:{1:"type",3:"variable",6:"operator"}},{begin:[/record/,/\s+/,d],className:{1:"keyword",3:"title.class"},contains:[Y,s.C_LINE_COMMENT_MODE,s.C_BLOCK_COMMENT_MODE]},{begin:[d,f.concat(L,c,/\s+/),d,/\s*(?=\()/],className:{1:"type",3:"title.function"},keywords:x,contains:[{className:"params",begin:/\(/,end:/\)/,keywords:x,relevance:0,contains:[H,s.APOS_STRING_MODE,s.QUOTE_STRING_MODE,Bp,s.C_BLOCK_COMMENT_MODE]},s.C_LINE_COMMENT_MODE,s.C_BLOCK_COMMENT_MODE]},Bp,H]}}function b3(s){const f=s.regex,d=s.COMMENT("//","$",{contains:[{begin:/\\\n/}]}),c="decltype\\(auto\\)",T="[a-zA-Z_]\\w*::",D="(?!struct)("+c+"|"+f.optional(T)+"[a-zA-Z_]\\w*"+f.optional("<[^<>]+>")+")",L={className:"type",begin:"\\b[a-z\\d_]*_t\\b"},U={className:"string",variants:[{begin:'(u8?|U|L)?"',end:'"',illegal:"\\n",contains:[s.BACKSLASH_ESCAPE]},{begin:"(u8?|U|L)?'("+"\\\\(x[0-9A-Fa-f]{2}|u[0-9A-Fa-f]{4,8}|[0-7]{3}|\\S)"+"|.)",end:"'",illegal:"."},s.END_SAME_AS_BEGIN({begin:/(?:u8?|U|L)?R"([^()\\\s"]{0,16})\(/,end:/\)([^()\\\s"]{0,16})"/})]},j={className:"number",variants:[{begin:"[+-]?(?:(?:\\b[0-9](?:'?[0-9])*\\.(?:[0-9](?:'?[0-9])*)?|\\.[0-9](?:'?[0-9])*)(?:[Ee][+-]?[0-9](?:'?[0-9])*)?|\\b[0-9](?:'?[0-9])*[Ee][+-]?[0-9](?:'?[0-9])*|\\b0[Xx](?:[0-9A-Fa-f](?:'?[0-9A-Fa-f])*(?:\\.(?:[0-9A-Fa-f](?:'?[0-9A-Fa-f])*)?)?|\\.[0-9A-Fa-f](?:'?[0-9A-Fa-f])*)[Pp][+-]?[0-9](?:'?[0-9])*)(?:[Ff](?:16|32|64|128)?|(BF|bf)16|[Ll]|)"},{begin:"[+-]?\\b(?:0[Bb][01](?:'?[01])*|0[Xx][0-9A-Fa-f](?:'?[0-9A-Fa-f])*|0(?:'?[0-7])*|[1-9](?:'?[0-9])*)(?:[Uu](?:LL?|ll?)|[Uu][Zz]?|(?:LL?|ll?)[Uu]?|[Zz][Uu]|)"}],relevance:0},v={scope:"meta",begin:/#\s*include\b/,end:/$/,keywords:{keyword:"include"},contains:[{begin:/\\\n/},U,{scope:"string",begin:/<.*?>/},d,s.C_BLOCK_COMMENT_MODE]},x={className:"meta",begin:/#\s*[a-z]+\b/,end:/$/,keywords:{keyword:"if else elif endif define undef warning error line pragma _Pragma ifdef ifndef include"},contains:[{begin:/\\\n/,relevance:0},s.inherit(U,{className:"string"}),d,s.C_BLOCK_COMMENT_MODE]},H=[v,x],Y={className:"title",begin:f.optional(T)+s.IDENT_RE,relevance:0},X=f.optional(T)+s.IDENT_RE+"\\s*\\(",$=12,bn=["alignas","alignof","and","and_eq","asm","atomic_cancel","atomic_commit","atomic_noexcept","auto","bitand","bitor","break","case","catch","class","co_await","co_return","co_yield","compl","concept","const_cast|10","consteval","constexpr","constinit","continue","decltype","default","delete","do","dynamic_cast|10","else","enum","explicit","export","extern","false","final","for","friend","goto","if","import","inline","module","mutable","namespace","new","noexcept","not","not_eq","nullptr","operator","or","or_eq","override","private","protected","public","reflexpr","register","reinterpret_cast|10","requires","return","sizeof","static_assert","static_cast|10","struct","switch","synchronized","template","this","thread_local","throw","transaction_safe","transaction_safe_dynamic","true","try","typedef","typeid","typename","union","using","virtual","volatile","while","xor","xor_eq"],hn=["bool","char","char16_t","char32_t","char8_t","double","float","int","long","short","void","wchar_t","unsigned","signed","const","static"],fn=["any","auto_ptr","barrier","binary_semaphore","bitset","complex","condition_variable","condition_variable_any","counting_semaphore","deque","false_type","flat_map","flat_set","future","imaginary","initializer_list","istringstream","jthread","latch","lock_guard","multimap","multiset","mutex","optional","ostringstream","packaged_task","pair","promise","priority_queue","queue","recursive_mutex","recursive_timed_mutex","scoped_lock","set","shared_future","shared_lock","shared_mutex","shared_timed_mutex","shared_ptr","stack","string_view","stringstream","timed_mutex","thread","true_type","tuple","unique_lock","unique_ptr","unordered_map","unordered_multimap","unordered_multiset","unordered_set","variant","vector","weak_ptr","wstring","wstring_view"],On=["abort","abs","acos","apply","as_const","asin","atan","atan2","calloc","ceil","cerr","cin","clog","cos","cosh","cout","declval","endl","exchange","exit","exp","fabs","floor","fmod","forward","fprintf","fputs","free","frexp","fscanf","future","invoke","isalnum","isalpha","iscntrl","isdigit","isgraph","islower","isprint","ispunct","isspace","isupper","isxdigit","labs","launder","ldexp","log","log10","make_pair","make_shared","make_shared_for_overwrite","make_tuple","make_unique","malloc","memchr","memcmp","memcpy","memset","modf","move","pow","printf","putchar","puts","realloc","scanf","sin","sinh","snprintf","sprintf","sqrt","sscanf","std","stderr","stdin","stdout","strcat","strchr","strcmp","strcpy","strcspn","strlen","strncat","strncmp","strncpy","strpbrk","strrchr","strspn","strstr","swap","tan","tanh","terminate","to_underlying","tolower","toupper","vfprintf","visit","vprintf","vsprintf"],rn={type:hn,keyword:bn,literal:["NULL","false","nullopt","nullptr","true"],built_in:["_Pragma"],_type_hints:fn},pn={className:"function.dispatch",relevance:0,keywords:{_hint:On},begin:f.concat(/\b/,`(?!${bn.join("|")})`,s.IDENT_RE,f.lookahead(/(<[^<>]+>|)\s*\(/))},xn=[pn,...H,L,d,s.C_BLOCK_COMMENT_MODE,j,U],_n={variants:[{begin:/=/,end:/;/},{begin:/\(/,end:/\)/},{beginKeywords:"new throw return else",end:/;/}],keywords:rn,contains:xn.concat([{begin:/\(/,end:/\)/,keywords:rn,contains:xn.concat(["self"]),relevance:0}]),relevance:0},Xn={className:"function",begin:"("+D+"[\\*&\\s]+){1,"+$+"}"+X,returnBegin:!0,end:/[{;=]/,excludeEnd:!0,keywords:rn,illegal:/[^\w\s\*&:<>.]/,contains:[{begin:c,keywords:rn,relevance:0},{begin:X,returnBegin:!0,contains:[Y],relevance:0},{begin:/::/,relevance:0},{begin:/:/,endsWithParent:!0,contains:[U,j]},{relevance:0,match:/,/},{className:"params",begin:/\(/,end:/\)/,keywords:rn,relevance:0,contains:[d,s.C_BLOCK_COMMENT_MODE,U,j,L,{begin:/\(/,end:/\)/,keywords:rn,relevance:0,contains:["self",d,s.C_BLOCK_COMMENT_MODE,U,j,L]}]},L,d,s.C_BLOCK_COMMENT_MODE,...H]};return{name:"C++",aliases:["cc","c++","h++","hpp","hh","hxx","cxx"],keywords:rn,illegal:"</",classNameAliases:{"function.dispatch":"built_in"},contains:[].concat(_n,Xn,pn,xn,[...H,{begin:"\\b(deque|list|queue|priority_queue|pair|stack|vector|map|set|bitset|multiset|multimap|unordered_map|unordered_set|unordered_multiset|unordered_multimap|array|tuple|optional|variant|function|flat_map|flat_set)\\s*<(?!<)",end:">",keywords:rn,contains:["self",L]},{begin:s.IDENT_RE+"::",keywords:rn},{match:[/\b(?:enum(?:\s+(?:class|struct))?|class|struct|union)/,/\s+/,/\w+/],className:{1:"keyword",3:"title.class"}}])}}function y3(s){const f=s.regex,d=new RegExp("[\\p{XID_Start}_]\\p{XID_Continue}*","u"),c=["and","as","assert","async","await","break","case","class","continue","def","del","elif","else","except","finally","for","from","global","if","import","in","is","lambda","match","nonlocal|10","not","or","pass","raise","return","try","while","with","yield"],T=/[-+*\/%=<>&|^~]|\*\*?|\/\/?|<<=?|>>=?|\+=|-=|\*=|\/=|%=|@|<|>/,A=["bool","complex","dict","float","frozenset","int","list","set","str","tuple"],D=["add_vertex","add","append","backtrack","bit_length","clear","collect_words","connected","counting_sort","defaultdict","deque","dfs","dp","extend","find_max_index","find","heapify","heappop","heappush","insert","insertion_sort","join","ListNode","merge_sort","pop","popleft","print_trie","quick_sort","RECURRENCE_RELATION","remove","shuffle","sort","TreeNode","TrieNode","union","UnionFind","update"],L=["BASE_CASE","BOOLEAN","CONDITION","CRITERIA","ITERATE_OVER_INPUT","MAXIMUM_POSSIBLE_ANSWER","MINIMUM_POSSIBLE_ANSWER","OTHER_ARGUMENTS","SMALLEST_SUBPROBLEM","START_NODE","STATE_FOR_WHOLE_INPUT","STATE","WINDOW_CONDITION_BROKEN"],q=["__import__","abs","all","any","ascii","bin","bool","breakpoint","bytearray","bytes","callable","chr","classmethod","compile","complex","delattr","dict","dir","divmod","enumerate","eval","exec","filter","float","format","frozenset","getattr","globals","hasattr","hash","help","hex","id","input","int","isinstance","issubclass","iter","len","list","locals","map","max","memoryview","min","next","object","oct","open","ord","pow","print","property","range","repr","reversed","round","set","setattr","slice","sorted","staticmethod","str","sum","super","tuple","type","vars","zip",...D],U=["__debug__","Ellipsis","False","None","NotImplemented","True",...L],j=["Any","Callable","Coroutine","Dict","List","Literal","Generic","Optional","Sequence","Set","Tuple","Type","Union",...A],v={$pattern:/[A-Za-z]\w+|__\w+__/,keyword:c,built_in:q,literal:U,type:j},x={className:"meta",begin:/^(>>>|\.\.\.) /},H={className:"subst",begin:/\{/,end:/\}/,keywords:v,illegal:/#/},Y={begin:/\{\{/,relevance:0},X={className:"string",contains:[s.BACKSLASH_ESCAPE],variants:[{begin:/([uU]|[bB]|[rR]|[bB][rR]|[rR][bB])?'''/,end:/'''/,contains:[s.BACKSLASH_ESCAPE,x],relevance:10},{begin:/([uU]|[bB]|[rR]|[bB][rR]|[rR][bB])?'''/,end:/'''/,contains:[s.BACKSLASH_ESCAPE,x],relevance:10},{begin:/([fF][rR]|[rR][fF]|[fF])'''/,end:/'''/,contains:[s.BACKSLASH_ESCAPE,x,Y,H]},{begin:/([fF][rR]|[rR][fF]|[fF])'''/,end:/'''/,contains:[s.BACKSLASH_ESCAPE,x,Y,H]},{begin:/([uU]|[rR])'/,end:/'/,relevance:10},{begin:/([uU]|[rR])'/,end:/'/,relevance:10},{begin:/([bB]|[bB][rR]|[rR][bB])'/,end:/'/},{begin:/([bB]|[bB][rR]|[rR][bB])'/,end:/'/},{begin:/([fF][rR]|[rR][fF]|[fF])'/,end:/'/,contains:[s.BACKSLASH_ESCAPE,Y,H]},{begin:/([fF][rR]|[rR][fF]|[fF])'/,end:/'/,contains:[s.BACKSLASH_ESCAPE,Y,H]},s.APOS_STRING_MODE,s.QUOTE_STRING_MODE]},$="[0-9](_?[0-9])*",bn=`(\\b(${$}))?\\.(${$})|\\b(${$})\\.`,hn=`\\b|${c.join("|")}`,fn={className:"number",relevance:0,variants:[{begin:`(\\b(${$})|(${bn}))[eE][+-]?(${$})[jJ]?(?=${hn})`},{begin:`(${bn})[jJ]?`},{begin:`\\b([1-9](_?[0-9])*|0+(_?0)*)[lLjJ]?(?=${hn})`},{begin:`\\b0[bB](_?[01])+[lL]?(?=${hn})`},{begin:`\\b0[oO](_?[0-7])+[lL]?(?=${hn})`},{begin:`\\b0[xX](_?[0-9a-fA-F])+[lL]?(?=${hn})`},{begin:`\\b(${$})[jJ](?=${hn})`}]},On={className:"comment",begin:f.lookahead(/# type:/),end:/$/,keywords:v,contains:[{begin:/# type:/},{begin:/#/,end:/\b\B/,endsWithParent:!0}]},Yn={className:"params",variants:[{className:"",begin:/\(\s*\)/,skip:!0},{begin:/\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:v,contains:["self",x,fn,X,s.HASH_COMMENT_MODE,{scope:"params.operator",match:T},{scope:"params.comma",match:","},{scope:"params.self",match:/self/}]}]};return H.contains=[X,fn,x],{name:"Python",aliases:["py","gyp","ipython"],unicodeRegex:!0,keywords:v,illegal:/(<\/|\?)|=>/,contains:[x,fn,{begin:/\bself\b/},{beginKeywords:"if",relevance:0},X,On,s.HASH_COMMENT_MODE,{match:[/\bdef/,/\s+/,d],scope:{1:"keyword.def",3:"title.function"},contains:[Yn]},{variants:[{match:[/\bclass/,/\s+/,d,/\s*/,/\(\s*/,d,/\s*\)/]},{match:[/\bclass/,/\s+/,d]}],scope:{1:"keyword.class",3:"title.class",6:"title.class.inherited"}},{className:"meta",begin:/^[\t ]*@/,end:/(?=#)|$/,contains:[fn,Yn,X]},{scope:"operator",match:T}]}}Or.registerLanguage("python",y3);Or.registerLanguage("javascript",g3);Or.registerLanguage("java",v3);Or.registerLanguage("cpp",b3);function _3({code:s,language:f}){const d=B.useRef(null),[c,T]=B.useState(""),[A,D]=B.useState(""),L=Hn("hljs",f,Lp.code),q=()=>{if(d.current){const X=s.split(`
`).map(($,bn)=>{const hn=Or.highlight($,{language:f}).value;return`<span class=${Lp.line} data-line-number=${bn+1}>${hn}</span>`}).join("");D(X)}},U=()=>{d.current?.querySelectorAll("span[data-line-number]")?.forEach(X=>X.addEventListener("click",x))},j=()=>{d.current?.querySelectorAll("span[data-line-number]")?.forEach(X=>X.removeEventListener("click",x))},v=()=>{d.current?.querySelector(`span[data-line-number="${c}"]`)?.removeAttribute("focused")},x=H=>{const Y=H.currentTarget,X=Y.getAttribute("data-line-number")??"";v(),X===c?T(""):(Y.setAttribute("focused",""),T(X))};return Fp(d,v),B.useEffect(()=>(q(),U(),()=>j()),[s,A,c]),u.jsx("pre",{ref:d,children:u.jsx("code",{className:L,dangerouslySetInnerHTML:{__html:A}})})}const S3="_copyButton_1k9b5_1",w3="_copySvg_1k9b5_30",T3="_checkSvg_1k9b5_37",E3="_checkSvgPath_1k9b5_42",O3="_enter_1k9b5_53",x3="_exit_1k9b5_57",wi={copyButton:S3,copySvg:w3,checkSvg:T3,checkSvgPath:E3,enter:O3,exit:x3};function N3({onClick:s}){const[f,d]=B.useState("show"),[c,T]=B.useState("hide"),A=Hn(wi.copySvg,f==="enter"&&wi.enter,f==="exit"&&wi.exit),D=Hn(wi.checkSvg,c==="exit"&&wi.exit),L=Hn(wi.checkSvgPath),q=()=>{f==="show"&&c==="hide"&&(d("exit"),s())},U=()=>{f==="enter"&&d("show"),f==="exit"&&(d("hide"),T("show"))},j=()=>{c==="show"&&setTimeout(()=>{T("exit")},500),c==="exit"&&(T("hide"),d("enter"))},v=()=>f!=="hide"&&u.jsx("svg",{className:A,viewBox:"0 0 512 512",onAnimationEnd:U,children:u.jsx("path",{d:"M64 464H288c8.8 0 16-7.2 16-16V384h48v64c0 35.3-28.7 64-64 64H64c-35.3 0-64-28.7-64-64V224c0-35.3 28.7-64 64-64h64v48H64c-8.8 0-16 7.2-16 16V448c0 8.8 7.2 16 16 16zM224 304H448c8.8 0 16-7.2 16-16V64c0-8.8-7.2-16-16-16H224c-8.8 0-16 7.2-16 16V288c0 8.8 7.2 16 16 16zm-64-16V64c0-35.3 28.7-64 64-64H448c35.3 0 64 28.7 64 64V288c0 35.3-28.7 64-64 64H224c-35.3 0-64-28.7-64-64z"})}),x=()=>c!=="hide"&&u.jsx("svg",{className:D,viewBox:"0 0 16 16",onAnimationEnd:j,children:u.jsx("path",{className:L,d:"M3.428571,9.14285714 L6.85714286,12.57142857 L12.5714286,3.42857143"})});return u.jsxs("button",{type:"button","aria-label":c==="hide"?"Copy code":"Copied",title:"Copy code",className:wi.copyButton,onClick:q,children:[v(),x()]})}function A3(){return u.jsxs("svg",{viewBox:"0 0 128 128",children:[u.jsxs("linearGradient",{id:"python_svg__a",x1:70.252,x2:170.659,y1:1237.476,y2:1151.089,gradientTransform:"matrix(.563 0 0 -.568 -29.215 707.817)",gradientUnits:"userSpaceOnUse",children:[u.jsx("stop",{offset:0,stopColor:"#5A9FD4"}),u.jsx("stop",{offset:1,stopColor:"#306998"})]}),u.jsxs("linearGradient",{id:"python_svg__b",x1:209.474,x2:173.62,y1:1098.811,y2:1149.537,gradientTransform:"matrix(.563 0 0 -.568 -29.215 707.817)",gradientUnits:"userSpaceOnUse",children:[u.jsx("stop",{offset:0,stopColor:"#FFD43B"}),u.jsx("stop",{offset:1,stopColor:"#FFE873"})]}),u.jsx("path",{fill:"url(#python_svg__a)",d:"M63.391 1.988c-4.222.02-8.252.379-11.8 1.007-10.45 1.846-12.346 5.71-12.346 12.837v9.411h24.693v3.137H29.977c-7.176 0-13.46 4.313-15.426 12.521-2.268 9.405-2.368 15.275 0 25.096 1.755 7.311 5.947 12.519 13.124 12.519h8.491V67.234c0-8.151 7.051-15.34 15.426-15.34h24.665c6.866 0 12.346-5.654 12.346-12.548V15.833c0-6.693-5.646-11.72-12.346-12.837-4.244-.706-8.645-1.027-12.866-1.008M50.037 9.557c2.55 0 4.634 2.117 4.634 4.721 0 2.593-2.083 4.69-4.634 4.69-2.56 0-4.633-2.097-4.633-4.69-.001-2.604 2.073-4.721 4.633-4.721",transform:"translate(0 10.26)"}),u.jsx("path",{fill:"url(#python_svg__b)",d:"M91.682 28.38v10.966c0 8.5-7.208 15.655-15.426 15.655H51.591c-6.756 0-12.346 5.783-12.346 12.549v23.515c0 6.691 5.818 10.628 12.346 12.547 7.816 2.297 15.312 2.713 24.665 0 6.216-1.801 12.346-5.423 12.346-12.547v-9.412H63.938v-3.138h37.012c7.176 0 9.852-5.005 12.348-12.519 2.578-7.735 2.467-15.174 0-25.096-1.774-7.145-5.161-12.521-12.348-12.521h-9.268zM77.809 87.927c2.561 0 4.634 2.097 4.634 4.692 0 2.602-2.074 4.719-4.634 4.719-2.55 0-4.633-2.117-4.633-4.719 0-2.595 2.083-4.692 4.633-4.692",transform:"translate(0 10.26)"}),u.jsxs("radialGradient",{id:"python_svg__c",cx:1825.678,cy:444.45,r:26.743,gradientTransform:"matrix(0 -.24 -1.055 0 532.979 557.576)",gradientUnits:"userSpaceOnUse",children:[u.jsx("stop",{offset:0,stopColor:"#B8B8B8",stopOpacity:.498}),u.jsx("stop",{offset:1,stopColor:"#7F7F7F",stopOpacity:0})]}),u.jsx("path",{fill:"url(#python_svg__c)",d:"M97.309 119.597c0 3.543-14.816 6.416-33.091 6.416-18.276 0-33.092-2.873-33.092-6.416s14.815-6.417 33.092-6.417c18.275 0 33.091 2.872 33.091 6.417",opacity:.444})]})}function k3(){return u.jsxs("svg",{viewBox:"0 0 128 128",children:[u.jsx("path",{fill:"#F0DB4F",d:"M1.408 1.408h125.184v125.185H1.408z"}),u.jsx("path",{fill:"#323330",d:"M116.347 96.736c-.917-5.711-4.641-10.508-15.672-14.981-3.832-1.761-8.104-3.022-9.377-5.926-.452-1.69-.512-2.642-.226-3.665.821-3.32 4.784-4.355 7.925-3.403 2.023.678 3.938 2.237 5.093 4.724 5.402-3.498 5.391-3.475 9.163-5.879-1.381-2.141-2.118-3.129-3.022-4.045-3.249-3.629-7.676-5.498-14.756-5.355l-3.688.477c-3.534.893-6.902 2.748-8.877 5.235-5.926 6.724-4.236 18.492 2.975 23.335 7.104 5.332 17.54 6.545 18.873 11.531 1.297 6.104-4.486 8.08-10.234 7.378-4.236-.881-6.592-3.034-9.139-6.949-4.688 2.713-4.688 2.713-9.508 5.485 1.143 2.499 2.344 3.63 4.26 5.795 9.068 9.198 31.76 8.746 35.83-5.176.165-.478 1.261-3.666.38-8.581M69.462 58.943H57.753l-.048 30.272c0 6.438.333 12.34-.714 14.149-1.713 3.558-6.152 3.117-8.175 2.427-2.059-1.012-3.106-2.451-4.319-4.485-.333-.584-.583-1.036-.667-1.071l-9.52 5.83c1.583 3.249 3.915 6.069 6.902 7.901 4.462 2.678 10.459 3.499 16.731 2.059 4.082-1.189 7.604-3.652 9.448-7.401 2.666-4.915 2.094-10.864 2.07-17.444.06-10.735.001-21.468.001-32.237"})]})}function M3(){return u.jsxs("svg",{id:"Layer_1",x:"0px",y:"0px",width:"306px",height:"344.35px",viewBox:"0 0 306 344.35",enableBackground:"new 0 0 306 344.35",children:[u.jsx("path",{fill:"#00599C",d:"M302.107,258.262c2.401-4.159,3.893-8.845,3.893-13.053V99.14c0-4.208-1.49-8.893-3.892-13.052L153,172.175L302.107,258.262z"}),u.jsx("path",{fill:"#004482",d:"M166.25,341.193l126.5-73.034c3.644-2.104,6.956-5.737,9.357-9.897L153,172.175L3.893,258.263c2.401,4.159,5.714,7.793,9.357,9.896l126.5,73.034C147.037,345.401,158.963,345.401,166.25,341.193z"}),u.jsx("path",{fill:"#659AD2",d:"M302.108,86.087c-2.402-4.16-5.715-7.793-9.358-9.897L166.25,3.156c-7.287-4.208-19.213-4.208-26.5,0L13.25,76.19C5.962,80.397,0,90.725,0,99.14v146.069c0,4.208,1.491,8.894,3.893,13.053L153,172.175L302.108,86.087z"}),u.jsx("g",{children:u.jsx("path",{fill:"#FFFFFF",d:"M153,274.175c-56.243,0-102-45.757-102-102s45.757-102,102-102c36.292,0,70.139,19.53,88.331,50.968l-44.143,25.544c-9.105-15.736-26.038-25.512-44.188-25.512c-28.122,0-51,22.878-51,51c0,28.121,22.878,51,51,51c18.152,0,35.085-9.776,44.191-25.515l44.143,25.543C223.142,254.644,189.294,274.175,153,274.175z"})}),u.jsx("g",{children:u.jsx("polygon",{fill:"#FFFFFF",points:"255,166.508 243.666,166.508 243.666,155.175 232.334,155.175 232.334,166.508 221,166.508221,177.841 232.334,177.841 232.334,189.175 243.666,189.175 243.666,177.841 255,177.841 	"})}),u.jsx("g",{children:u.jsx("polygon",{fill:"#FFFFFF",points:"297.5,166.508 286.166,166.508 286.166,155.175 274.834,155.175 274.834,166.508 263.5,166.508263.5,177.841 274.834,177.841 274.834,189.175 286.166,189.175 286.166,177.841 297.5,177.841 	"})})]})}function C3(){return u.jsxs("svg",{height:"800px",width:"800px",id:"Layer_1",viewBox:"0 0 511.998 511.998",children:[u.jsxs("g",{children:[u.jsx("path",{fill:"#DB380E",d:"M253.464,94.869c-23.658,16.639-50.471,35.498-64.838,66.699c-24.954,54.435,51.062,113.812,54.311,116.313c0.755,0.581,1.659,0.871,2.56,0.871c0.957,0,1.915-0.327,2.693-0.979c1.509-1.262,1.937-3.406,1.031-5.152c-0.275-0.53-27.561-53.53-26.547-91.552c0.359-13.243,18.892-28.266,38.512-44.171c17.97-14.568,38.34-31.079,50.258-50.394c26.164-42.516-2.916-84.322-3.213-84.74c-1.155-1.622-3.287-2.209-5.11-1.41c-1.821,0.804-2.83,2.773-2.414,4.72c0.059,0.277,5.714,27.923-10.022,56.406C284.203,73.25,269.959,83.268,253.464,94.869z"}),u.jsx("path",{fill:"#DB380E",d:"M353.137,113.617c1.669-1.257,2.159-3.55,1.15-5.38c-1.011-1.83-3.211-2.637-5.165-1.895c-4.019,1.528-98.416,37.915-98.416,81.88c0,30.307,12.946,46.317,22.399,58.009c3.708,4.586,6.909,8.546,7.964,11.927c2.97,9.743-4.066,27.353-7.025,33.317c-0.853,1.714-0.435,3.792,1.016,5.044c0.784,0.677,1.763,1.021,2.743,1.021c0.834,0,1.672-0.248,2.396-0.752c1.623-1.128,39.667-28.026,32.844-60.433c-2.542-12.318-8.595-21.318-13.936-29.26c-8.274-12.305-14.25-21.193-5.184-37.609C304.545,150.338,352.65,113.981,353.137,113.617z"})]}),u.jsxs("g",{children:[u.jsx("path",{fill:"#73A1FB",d:"M107.418,298.236c-1.618,4.845-0.854,9.651,2.207,13.903c10.233,14.207,46.48,22.029,102.068,22.029c0.003,0,0.005,0,0.007,0c7.532,0,15.484-0.148,23.629-0.44c88.875-3.181,121.839-30.869,123.199-32.046c1.482-1.283,1.878-3.419,0.957-5.147c-0.922-1.727-2.909-2.595-4.808-2.072c-31.301,8.546-89.748,11.58-130.288,11.58c-45.363,0-68.465-3.268-74.121-5.681c2.902-3.985,20.802-11.101,42.983-15.464c2.12-0.416,3.577-2.374,3.367-4.524s-2.016-3.79-4.177-3.79C179.439,276.584,114.234,277.628,107.418,298.236z"}),u.jsx("path",{fill:"#73A1FB",d:"M404.812,269.718c-18.331,0-35.714,9.188-36.446,9.577c-1.695,0.908-2.555,2.852-2.09,4.72c0.467,1.865,2.144,3.176,4.067,3.178c0.389,0,39.102,0.317,42.608,22.436c3.106,19.082-36.629,50-52.202,60.304c-1.682,1.113-2.335,3.263-1.554,5.123c0.665,1.583,2.206,2.573,3.868,2.573c0.29,0,0.584-0.03,0.876-0.092c3.696-0.791,90.406-19.899,81.238-70.384C439.584,276.213,420.138,269.718,404.812,269.718z"}),u.jsx("path",{fill:"#73A1FB",d:"M345.347,363.755c0.302-1.617-0.371-3.262-1.717-4.207l-20.791-14.563c-1.014-0.71-2.295-0.933-3.485-0.618c-0.217,0.055-21.959,5.771-53.525,9.276c-12.528,1.405-26.56,2.147-40.582,2.147c-31.558,0-52.192-3.708-55.197-6.428c-0.398-0.764-0.272-1.111-0.201-1.304c0.546-1.518,3.472-3.322,5.358-4.036c2.083-0.771,3.206-3.033,2.558-5.157c-0.646-2.127-2.837-3.378-4.999-2.859c-20.856,5.033-31.054,12.071-30.312,20.918c1.318,15.686,37.65,23.737,68.365,25.865c4.417,0.302,9.194,0.455,14.195,0.455c0.003,0,0.005,0,0.008,0c51.074,0,116.55-16.025,117.204-16.188C343.825,366.666,345.044,365.375,345.347,363.755z"}),u.jsx("path",{fill:"#73A1FB",d:"M188.602,397.419c1.575-1.024,2.273-2.971,1.714-4.764c-0.557-1.793-2.234-2.971-4.118-2.946c-2.795,0.074-27.349,1.182-29.068,16.815c-0.52,4.672,0.818,8.941,3.979,12.686c8.816,10.448,32.614,16.658,72.741,18.984c4.747,0.285,9.569,0.428,14.334,0.428c51.015,0,85.373-15.973,86.812-16.653c1.395-0.66,2.315-2.031,2.397-3.571s-0.687-3.001-2.003-3.806l-26.275-16.04c-0.912-0.556-2.003-0.74-3.043-0.527c-0.166,0.035-16.849,3.495-42.026,6.913c-4.764,0.648-10.73,0.977-17.73,0.977c-25.15,0-53.124-4.109-58.489-6.8C187.749,398.613,187.848,397.975,188.602,397.419z"}),u.jsx("path",{fill:"#73A1FB",d:"M224.408,486.85c116.854-0.099,179.571-20.88,191.653-33.957c4.277-4.626,4.739-9.006,4.376-11.867c-0.898-7.04-7.311-11.35-8.038-11.818c-1.754-1.128-4.108-0.833-5.476,0.745c-1.365,1.578-1.397,3.884-0.027,5.461c0.737,0.948,1.163,2.535-0.992,4.692c-4.83,4.511-53.545,18.204-134.656,22.318c-11.111,0.577-22.765,0.871-34.636,0.873c-72.623,0-125.772-9.948-132.749-15.744c2.689-3.864,21.489-10.037,41.482-13.529c2.253-0.393,3.775-2.516,3.426-4.776c-0.349-2.259-2.432-3.814-4.709-3.519c-0.564,0.077-2.478,0.191-4.694,0.327c-32.988,2.014-71.109,6.503-73.098,23.5c-0.604,5.179,0.935,9.881,4.576,13.973c8.909,10.01,34.516,23.319,153.558,23.319C224.406,486.85,224.406,486.85,224.408,486.85z"}),u.jsx("path",{fill:"#73A1FB",d:"M439.013,456.578c-1.652-0.764-3.604-0.378-4.836,0.952c-0.171,0.185-17.74,18.556-70.564,29.344c-20.223,4.052-58.183,6.107-112.826,6.107c-54.745,0-106.838-2.154-107.357-2.176c-2.176-0.106-4.037,1.476-4.333,3.618c-0.297,2.14,1.083,4.158,3.184,4.658c0.542,0.128,55.135,12.918,129.779,12.918c35.801,0,70.639-2.907,103.548-8.645c61.361-10.757,65.657-41.183,65.81-42.473C441.632,459.078,440.662,457.342,439.013,456.578z"})]})]})}const D3={python:A3,javascript:k3,java:C3,cpp:M3},R3={python:{short:"Py",full:"Python"},javascript:{short:"JS",full:"JavaScript"},java:{short:"Java",full:"Java"},cpp:{short:"C++",full:"C++"}};function td({title:s,children:f}){const{selectedLanguage:d,setSelectedLanguage:c}=Vp(),T=B.Children.toArray(f),A=T.findIndex(x=>x.props.language===d),D=A===-1?0:A,L=T[D]?.props.code??"",q=T[D]?.props.language,U=x=>{c(T[x].props.language)},j=()=>navigator.clipboard.writeText(L),v=()=>T.map((x,H)=>{const Y=D3[x.props.language],{short:X,full:$}=R3[x.props.language];return u.jsxs("button",{type:"button",role:"tab","aria-label":`${$} code`,"aria-selected":H===D,className:io.tabButton,onClick:()=>U(H),children:[u.jsx(Y,{}),u.jsx("span",{children:X})]},H)});return u.jsxs("div",{className:io.container,children:[u.jsx("h3",{children:s}),u.jsxs("div",{className:io.buttonContainer,children:[u.jsx("div",{role:"tablist",className:io.tabButtonContainer,children:v()}),u.jsx(N3,{onClick:j})]}),u.jsx("div",{role:"tabpanel",className:"tabs-content",children:u.jsx(_3,{code:L,language:q})})]})}td.Tab=s=>u.jsx(u.Fragment,{children:s});function bl({children:s}){return u.jsx("kbd",{className:N.kbd,"aria-hidden":"true",children:s})}function od({mode:s,onMode:f}){return u.jsx("div",{className:N.seg,role:"group","aria-label":"View","aria-keyshortcuts":"M",children:["flow","map"].map(d=>u.jsx("button",{type:"button",className:Hn(N.segButton,s===d&&N.segOn),"aria-pressed":s===d,onClick:()=>f(d),children:d==="flow"?"Flow":"Map"},d))})}function qp({leaf:s}){return u.jsx("a",{className:N.docsLink,href:s.docsUrl,target:"_blank",rel:"noreferrer",children:"Read the docs for this pattern"})}const L3=new Set(Tr.map(s=>s.lc));function j3(s){const f=d=>d.loose?2:L3.has(d.lc)?0:1;return[...s.problems].sort((d,c)=>f(d)-f(c))}function Up({open:s,show:f,hide:d}){return u.jsxs("span",{className:N.toggleLabel,children:[u.jsx("span",{"aria-hidden":s,className:s?N.toggleHidden:void 0,children:f}),u.jsx("span",{"aria-hidden":!s,className:s?void 0:N.toggleHidden,children:d})]})}function z3({leaf:s}){const f=j3(s);return u.jsxs("div",{className:N.commonProblems,children:[u.jsxs("h4",{children:["Common problems ",u.jsx("span",{children:"examples, not the full set"})]}),u.jsx("ul",{className:N.cpTiles,children:f.map(d=>u.jsxs("li",{className:Hn(N.cpTile,d.loose&&N.cpLoose),children:[u.jsxs("span",{className:N.cpNum,children:["LC ",d.lc,d.loose&&"*"]}),u.jsx("a",{href:`https://leetcode.com/problems/${d.slug}/`,target:"_blank",rel:"noreferrer",children:d.name})]},d.lc))}),f.some(d=>d.loose)&&u.jsx("p",{className:N.commonProblemsNote,children:"* a looser fit: the pattern works, but most people reach for another one first"})]})}function B3({leaf:s}){const f=a3(s.id);return f.length===0?u.jsxs("div",{className:Hn(N.templates,N.note),children:[u.jsxs("p",{children:[u.jsx("strong",{children:"No template yet"})," for this pattern variant."]}),u.jsx("p",{children:s.summary}),u.jsx(qp,{leaf:s})]}):u.jsxs("div",{className:N.templates,children:[f.map((d,c)=>u.jsx(td,{title:d.title,children:id.map(T=>u.jsx(td.Tab,{language:T,code:d.code[T]},T))},`${s.id}-${c}`)),u.jsx(qp,{leaf:s})]})}function q3(s){return s.started?s.leaf?u.jsxs(u.Fragment,{children:["Run complete, ",u.jsx("b",{children:s.leaf.name})]}):u.jsxs(u.Fragment,{children:["Run paused, ",u.jsxs("b",{children:["check ",s.steps.length+1]})]}):u.jsxs(u.Fragment,{children:["No run, ",u.jsx("b",{children:"clock not started"})]})}function iO({run:s,detail:f}){return u.jsxs("header",{className:N.strip,children:[u.jsxs("p",{className:N.stripTitle,children:["Map",u.jsx("span",{className:N.stripValue,children:f})]}),u.jsxs("div",{className:N.stripEnd,children:[u.jsx("span",{className:N.mapStatus,role:"status",children:q3(s)}),u.jsx(od,{mode:s.mode,onMode:s.setMode})]})]})}const U3=100;function H3(s){const f=B.useRef(0),d=B.useRef(null),[c,T]=B.useState(0),[A,D]=B.useState(!1),L=()=>{const X=d.current===null?0:performance.now()-d.current;return f.current+X},q=X=>Math.floor(X/1e3)*1e3;B.useEffect(()=>{if(!A)return;const X=setInterval(()=>{const $=q(L());T(bn=>bn===$?bn:$)},U3);return()=>clearInterval(X)},[A]);const U=B.useCallback(()=>{f.current=0,d.current=performance.now(),T(0),D(!0)},[]),j=B.useCallback(()=>{d.current!==null&&(f.current=L(),d.current=null),T(f.current),D(!1)},[]),v=B.useCallback(()=>{d.current===null&&(d.current=performance.now()),T(q(L())),D(!0)},[]),x=B.useCallback(()=>{f.current=0,d.current=null,T(0),D(!1)},[]),H=s-c,Y=c>=s;return{elapsedMs:c,remainingMs:H,overtimeMs:Y?c-s:0,isOvertime:Y,isRunning:A,start:U,stop:j,resume:v,reset:x}}const Hp=30,Y3=10;function K3(s){return s.isContentEditable||["INPUT","TEXTAREA","SELECT","OPTION"].includes(s.tagName)?!0:s.closest('input, textarea, select, [role="listbox"], [role="combobox"]')!==null}const G3=s=>String(s).padStart(2,"0");function yl(s){const f=Math.max(0,s);return`${Math.floor(f/60)}:${G3(f%60)}`}function V3(){const s=H3(Hp*1e3),[f,d]=B.useState(!1),[c,T]=B.useState([]),[A,D]=B.useState(!1),[L,q]=B.useState(!1),[U,j]=B.useState("flow"),v=B.useRef(null),x=c.length>0?c[c.length-1].option.next:Ei.rootId,H=f?Ei.leaves[x]:void 0,Y=f?Ei.nodes[x]:void 0;B.useEffect(()=>{v.current?.focus()},[f,x,U]);const X=B.useCallback(()=>{d(!0),s.start()},[s]),$=B.useCallback(xn=>{Y&&(T(_n=>[..._n,{question:Y.question,option:xn}]),Ei.leaves[xn.next]&&s.stop())},[Y,s]),bn=B.useCallback(xn=>{xn<0||xn>=c.length||(T(c.slice(0,xn)),D(!1),q(!1),H&&s.resume())},[c,H,s]),hn=B.useCallback(()=>bn(c.length-1),[bn,c.length]),fn=B.useCallback(()=>D(xn=>!xn),[]),On=B.useCallback(()=>q(xn=>!xn),[]),Yn=B.useCallback(xn=>{xn!==U&&(j(xn),!(!f||H)&&(xn==="map"?s.stop():s.resume()))},[U,f,H,s]),zn=B.useCallback(()=>Yn(U==="flow"?"map":"flow"),[Yn,U]),rn=B.useCallback(()=>{s.reset(),d(!1),T([]),D(!1),q(!1)},[s]);B.useEffect(()=>{const xn=_n=>{if(_n.metaKey||_n.ctrlKey||_n.altKey)return;const Xn=_n.target;if(!(Xn&&K3(Xn))){if(_n.key==="m"||_n.key==="M")return _n.repeat?void 0:zn();if(U==="flow"){if(_n.key==="Escape")return rn();if(_n.key==="Backspace"&&f&&c.length>0)return _n.preventDefault(),hn();if(_n.key==="Enter"&&!f&&Xn?.tagName!=="BUTTON")return X();if((_n.key==="t"||_n.key==="T")&&H)return fn();if((_n.key==="p"||_n.key==="P")&&H)return On();if(/^[1-9]$/.test(_n.key)&&Y){const se=Y.options[Number(_n.key)-1];se&&$(se)}}}};return window.addEventListener("keydown",xn),()=>window.removeEventListener("keydown",xn)},[U,f,c.length,Y,H,$,hn,rn,X,fn,On,zn]);const pn=Math.max(0,Math.ceil(s.remainingMs/1e3));return{budget:Hp,mode:U,setMode:Yn,toggleMode:zn,started:f,steps:c,currentId:x,node:Y,leaf:H,isOvertime:s.isOvertime,isWarn:!s.isOvertime&&pn<=Y3,elapsedSeconds:Math.floor(s.elapsedMs/1e3),remainingSeconds:pn,overSeconds:Math.floor(s.overtimeMs/1e3),showTemplate:A,toggleTemplate:fn,showProblems:L,toggleProblems:On,stageRef:v,start:X,pick:$,backtrack:hn,backtrackTo:bn,reset:rn}}const I3=B.lazy(()=>Er(()=>import("./MapView-DHSUO2yf.js"),__vite__mapDeps([2,3,4,5]))),Q3=B.lazy(()=>Er(()=>import("./MapOutline-BYGpEAE7.js"),__vite__mapDeps([6,3,4]))),X3={maxWidth:760};function so({text:s,sign:f,tone:d,caption:c,label:T}){return u.jsxs("div",{className:Hn(N.timer,N[d]),role:"timer","aria-live":"off","aria-label":T,children:[u.jsxs("span",{className:N.cells,"aria-hidden":"true",children:[u.jsx("span",{className:Hn(N.cell,N.signCell),children:f?"+":""}),s.split("").map((A,D)=>A===":"?u.jsx("span",{className:N.colon,children:":"},D):u.jsx("span",{className:N.cell,children:A},D))]}),u.jsx("span",{className:N.timerCaption,"aria-hidden":"true",children:c})]})}function J3({run:s}){if(!s.started){const d=yl(s.budget);return u.jsx(so,{text:d,sign:!1,tone:"idle",caption:"budget",label:`Budget ${d}`})}if(s.leaf){const d=yl(s.elapsedSeconds);return u.jsx(so,{text:d,sign:!1,tone:s.isOvertime?"over":"ok",caption:"taken",label:`Time taken ${d}`})}if(s.isOvertime){const d=yl(s.overSeconds);return u.jsx(so,{text:d,sign:!0,tone:"over",caption:"over budget",label:`${d} over budget`})}const f=yl(s.remainingSeconds);return u.jsx(so,{text:f,sign:!1,tone:s.isWarn?"warn":"ok",caption:"left",label:`${f} left`})}function Z3({run:s}){const{started:f,steps:d,leaf:c,node:T}=s,A=f&&!c&&!T,D=!c&&!A;return u.jsx("nav",{className:N.line,"aria-label":"Your path so far",children:u.jsxs("ol",{className:N.stops,children:[d.map((L,q)=>u.jsx("li",{className:Hn(N.stop,N.answered),children:u.jsxs("button",{type:"button",className:N.stopButton,title:`${L.question} ${L.option.cue}`,"aria-label":`Back to question ${q+1}: ${L.question} You picked: ${L.option.cue}`,onClick:()=>s.backtrackTo(q),children:[u.jsx("span",{className:N.dot,"aria-hidden":"true"}),u.jsx("span",{className:N.cue,children:L.option.cue})]})},q)),D&&u.jsx("li",{className:Hn(N.stop,N.current,N.dashedNext),"aria-current":"step",children:u.jsxs("span",{className:N.stopInner,children:[u.jsx("span",{className:N.dot,"aria-hidden":"true"}),u.jsx("span",{className:N.srOnly,children:f?`Question ${d.length+1}, current`:"Ready to start"})]})}),c&&u.jsx("li",{className:Hn(N.stop,N.reached),"aria-current":"step",children:u.jsxs("span",{className:N.stopInner,children:[u.jsx("span",{className:N.dot,"aria-hidden":"true"}),u.jsxs("span",{className:N.srOnly,children:["Result: ",c.name]})]})}),D&&u.jsx("li",{className:Hn(N.stop,N.end),"aria-hidden":"true",children:u.jsx("span",{className:N.stopInner,children:u.jsx("span",{className:N.dot})})}),A&&u.jsx("li",{className:Hn(N.stop,N.fault),"aria-current":"step",children:u.jsxs("span",{className:N.stopInner,children:[u.jsx("span",{className:N.dot,"aria-hidden":"true"}),u.jsx("span",{className:N.srOnly,children:"This path leads nowhere"})]})})]})})}function oo({label:s,value:f,run:d}){return u.jsxs("header",{className:N.strip,children:[u.jsxs("p",{className:N.stripTitle,children:[s,u.jsx("span",{className:N.stripValue,children:f})]}),u.jsxs("div",{className:N.stripEnd,children:[u.jsx(od,{mode:d.mode,onMode:d.setMode}),u.jsx(J3,{run:d})]})]})}function nd({run:s}){return u.jsxs("footer",{className:N.footer,children:[s.started&&(s.node||s.leaf)&&u.jsxs("button",{type:"button",className:N.plain,onClick:s.backtrack,disabled:s.steps.length===0,"aria-keyshortcuts":"Backspace",children:["Backtrack ",u.jsx(bl,{children:"Bksp"})]}),u.jsxs("button",{type:"button",className:N.plain,onClick:s.reset,"aria-keyshortcuts":"Escape",children:["Reset ",u.jsx(bl,{children:"Esc"})]})]})}function P3({run:s}){return u.jsx("section",{className:Hn(N.card,N.mapFallback),"aria-label":"Map","aria-busy":"true",children:u.jsxs("header",{className:N.strip,children:[u.jsxs("p",{className:N.stripTitle,children:["Map",u.jsx("span",{className:N.stripValue,children:"Loading"})]}),u.jsx("div",{className:N.stripEnd,children:u.jsx(od,{mode:s.mode,onMode:s.setMode})})]})})}function F3(){const s=V3(),f=Pp(X3),d=()=>u.jsxs(u.Fragment,{children:[u.jsx(oo,{run:s,label:"Procedure",value:"Ready"}),u.jsxs("div",{className:N.body,children:[u.jsxs("h2",{ref:s.stageRef,tabIndex:-1,className:N.question,children:["Name the pattern in ",s.budget," seconds"]}),u.jsx("p",{className:N.lead,children:"Open the problem, then pick the cue that sounds most like it. Overtime is shown, not enforced."}),u.jsx("div",{className:N.actions,children:u.jsxs("button",{type:"button",className:N.primary,onClick:s.start,"aria-keyshortcuts":"Enter",children:["Start ",u.jsx(bl,{children:"Enter"})]})})]},"idle")]}),c=L=>u.jsxs(u.Fragment,{children:[u.jsx(oo,{run:s,label:"Procedure",value:`Q${s.steps.length+1}`}),u.jsxs("div",{className:N.body,children:[u.jsx("h2",{ref:s.stageRef,tabIndex:-1,className:N.question,children:L.question}),u.jsx("ol",{className:N.options,children:L.options.map((q,U)=>u.jsx("li",{children:u.jsxs("button",{type:"button",className:N.option,onClick:()=>s.pick(q),"aria-keyshortcuts":U<9?String(U+1):void 0,children:[U<9&&u.jsx(bl,{children:U+1}),u.jsx("span",{className:N.optionCue,children:q.cue})]})},q.cue))})]},L.id),u.jsx(nd,{run:s})]}),T=L=>{const q=yl(s.elapsedSeconds);return u.jsxs(u.Fragment,{children:[u.jsxs("p",{className:N.srOnly,role:"status","aria-live":"polite",children:["Pattern found: ",L.name,", ",L.pattern,". Time taken ",q,"."]}),u.jsx(oo,{run:s,label:"Memory item",value:"Result"}),u.jsxs("div",{className:N.body,children:[u.jsx("h2",{ref:s.stageRef,tabIndex:-1,className:N.resultName,children:L.name}),u.jsxs("dl",{className:N.fields,children:[u.jsxs("div",{className:N.field,children:[u.jsx("dt",{children:"Pattern"}),u.jsx("dd",{children:L.pattern})]}),u.jsxs("div",{className:N.field,children:[u.jsx("dt",{children:"Time taken"}),u.jsxs("dd",{children:[u.jsx("span",{className:N.figure,children:q}),s.isOvertime?u.jsxs("span",{className:N.overNote,children:["+",yl(s.overSeconds)," over the ",s.budget,"s budget"]}):u.jsxs("span",{className:N.okNote,children:["within the ",s.budget,"s budget"]})]})]})]}),u.jsx("p",{className:N.summary,children:L.summary}),u.jsxs("div",{className:Hn(N.actions,N.actionsPair),children:[u.jsxs("button",{type:"button",className:N.primary,"aria-expanded":s.showTemplate,"aria-keyshortcuts":"T",onClick:s.toggleTemplate,children:[u.jsx(Up,{open:s.showTemplate,show:"View template",hide:"Hide template"})," ",u.jsx(bl,{children:"T"})]}),u.jsxs("button",{type:"button",className:N.primary,"aria-expanded":s.showProblems,"aria-keyshortcuts":"P",onClick:s.toggleProblems,children:[u.jsx(Up,{open:s.showProblems,show:"View problems",hide:"Hide problems"})," ",u.jsx(bl,{children:"P"})]})]}),s.showTemplate&&u.jsx(B3,{leaf:L}),s.showProblems&&u.jsx(z3,{leaf:L})]},L.id),u.jsx(nd,{run:s})]})},A=()=>u.jsxs(u.Fragment,{children:[u.jsx(oo,{run:s,label:"Procedure",value:"Fault"}),u.jsxs("div",{className:N.body,children:[u.jsx("h2",{ref:s.stageRef,tabIndex:-1,className:N.question,children:"This path leads nowhere"}),u.jsx("p",{className:N.lead,children:"The cue you picked has no next check. Reset and run the procedure again."})]},"broken"),u.jsx(nd,{run:s})]});let D;return s.started?s.leaf?D=T(s.leaf):s.node?D=c(s.node):D=A():D=d(),s.mode==="map"?u.jsx("div",{className:Hn(N.finder,N.mapMode),children:u.jsx(B.Suspense,{fallback:u.jsx(P3,{run:s}),children:f?u.jsx(Q3,{run:s}):u.jsx(I3,{run:s})})}):u.jsxs("div",{className:N.finder,children:[f?u.jsx(Z3,{run:s}):u.jsx(sS,{run:s}),u.jsx("section",{className:N.card,"aria-label":"Procedure",children:D})]})}const W3="1234567890",Yp=s=>{const f=`#${Ti(s)}`;window.location.hash!==f&&(window.history.replaceState({},"",f),window.dispatchEvent(new Event(co)))};function $3(){const s=f=>{Yp(f),ho(`#${Ti(f)}`,rd()-2)};return B.useEffect(()=>{const f=new Set,d=new IntersectionObserver(c=>{for(const A of c){const D=A.target.id.replace("pareto-","");A.isIntersecting?f.add(D):f.delete(D)}const T=Pa.find(A=>f.has(A.id));T&&Yp(T.id)},{rootMargin:"-25% 0px -65% 0px"});return Pa.forEach(c=>{const T=document.getElementById(Ti(c.id));T&&d.observe(T)}),()=>d.disconnect()},[]),B.useEffect(()=>{const f=d=>{const c=d.target;if(c.closest("input, textarea, select, [contenteditable]")||d.metaKey||d.ctrlKey||d.altKey)return;const T=W3.indexOf(d.key);T>=0&&T<Pa.length&&(c.closest("#sidebar-sections")&&c.blur(),s(Pa[T].id))};return window.addEventListener("keydown",f),()=>window.removeEventListener("keydown",f)},[]),u.jsx("div",{className:ae.root,children:u.jsxs("div",{className:ae.a,children:[u.jsxs("header",{className:ae.aHead,children:[u.jsx("h2",{className:ae.h2,children:"The Pareto Set"}),u.jsx("p",{className:ae.lede,children:gy}),u.jsx("p",{className:ae.origin,children:vy}),u.jsxs("dl",{className:ae.aStats,children:[u.jsxs("div",{children:[u.jsx("dt",{children:"Problems"}),u.jsx("dd",{children:ao.total})]}),u.jsxs("div",{children:[u.jsx("dt",{children:"Patterns"}),u.jsx("dd",{children:ao.patterns})]}),u.jsxs("div",{children:[u.jsx("dt",{children:"Easy"}),u.jsx("dd",{children:ao.easy})]}),u.jsxs("div",{children:[u.jsx("dt",{children:"Medium"}),u.jsx("dd",{children:ao.medium})]})]})]}),Pa.map(f=>u.jsxs("section",{id:Ti(f.id),className:ae.aSection,"aria-labelledby":`${Ti(f.id)}-h`,children:[u.jsxs("div",{className:ae.aStrip,children:[u.jsx("h3",{id:`${Ti(f.id)}-h`,className:ae.h3,children:f.name}),u.jsx("p",{children:f.why}),u.jsxs("span",{className:ae.aCount,children:[f.problems.length," problems"]})]}),u.jsx("ol",{className:ae.aRows,children:f.problems.map(d=>u.jsxs("li",{className:ae.aRow,children:[u.jsx("span",{className:ae.aNum,children:d.n}),u.jsxs("span",{className:ae.aText,children:[u.jsxs("a",{href:Ub(d.slug),target:"_blank",rel:"noopener noreferrer",className:ae.aLink,children:[d.name,u.jsx("span",{className:ae.srOnly,children:" on LeetCode (opens in a new tab)"})]}),u.jsx("span",{className:ae.aMove,children:d.ask})]}),u.jsxs("span",{className:ae.aLc,children:["LC ",d.lc]}),u.jsx(_y,{d:d.difficulty}),u.jsx(by,{})]},d.slug))})]},f.id))]})})}const nO=B.lazy(()=>Er(()=>import("./Cheatsheet-D_NQHl_N.js"),__vite__mapDeps([7,8])));function eO(){const{isSidebarOpen:s}=ld(),{view:f}=fo(),d=Hn(Rp.main,(!s||f==="finder")&&Rp.sidebarHidden);return u.jsx("main",{className:d,children:f==="finder"?u.jsx(F3,{}):f==="pareto"?u.jsx($3,{}):u.jsx(B.Suspense,{fallback:null,children:u.jsx(nO,{})})})}function tO(){return u.jsx(uo.StrictMode,{children:u.jsx(Xv,{children:u.jsx(Qv,{children:u.jsx(Jv,{children:u.jsxs("div",{className:"App",children:[u.jsx(Ey,{}),u.jsx(eO,{})]})})})})})}Vv.createRoot(document.getElementById("root")).render(u.jsx(tO,{}));export{BT as $,NE as A,oE as B,uE as C,cE as D,dE as E,tT as F,aT as G,iT as H,lT as I,cT as J,dT as K,fT as L,hT as M,rT as N,sT as O,KT as P,oT as Q,uT as R,nE as S,td as T,xT as U,NT as V,AT as W,kT as X,LT as Y,jT as Z,zT as _,JE as a,Uw as a$,MT as a0,CT as a1,DT as a2,RT as a3,qT as a4,UT as a5,HT as a6,YT as a7,fE as a8,hE as a9,AE as aA,kE as aB,ME as aC,CE as aD,DE as aE,RE as aF,LE as aG,jE as aH,Dw as aI,Rw as aJ,Lw as aK,jw as aL,Aw as aM,kw as aN,Mw as aO,Cw as aP,_w as aQ,Sw as aR,ww as aS,Tw as aT,Ew as aU,Ow as aV,xw as aW,Nw as aX,zw as aY,Bw as aZ,qw as a_,mE as aa,pE as ab,_E as ac,SE as ad,wE as ae,TE as af,gE as ag,vE as ah,bE as ai,yE as aj,PT as ak,FT as al,WT as am,$T as an,QT as ao,XT as ap,JT as aq,ZT as ar,HE as as,YE as at,KE as au,GE as av,zE as aw,BE as ax,qE as ay,UE as az,ZE as b,k2 as b$,gw as b0,vw as b1,bw as b2,yw as b3,Hw as b4,Yw as b5,Kw as b6,Gw as b7,Vw as b8,Iw as b9,DS as bA,RS as bB,LS as bC,jS as bD,ES as bE,OS as bF,xS as bG,NS as bH,_S as bI,SS as bJ,wS as bK,TS as bL,oS as bM,uS as bN,cS as bO,dS as bP,fS as bQ,hS as bR,mS as bS,pS as bT,K2 as bU,G2 as bV,V2 as bW,I2 as bX,x2 as bY,N2 as bZ,A2 as b_,Qw as ba,Xw as bb,Jw as bc,Zw as bd,Pw as be,Fw as bf,mT as bg,pT as bh,gT as bi,vT as bj,bT as bk,yT as bl,_T as bm,ST as bn,wT as bo,TT as bp,ET as bq,OT as br,gS as bs,vS as bt,bS as bu,yS as bv,AS as bw,kS as bx,MS as by,CS as bz,PE as c,h2 as c$,M2 as c0,C2 as c1,D2 as c2,R2 as c3,Q2 as c4,X2 as c5,J2 as c6,Z2 as c7,w2 as c8,T2 as c9,b2 as cA,y2 as cB,_2 as cC,S2 as cD,WS as cE,$S as cF,n2 as cG,e2 as cH,VS as cI,IS as cJ,QS as cK,XS as cL,t2 as cM,a2 as cN,i2 as cO,l2 as cP,JS as cQ,ZS as cR,PS as cS,FS as cT,zS as cU,BS as cV,qS as cW,US as cX,c2 as cY,d2 as cZ,f2 as c_,E2 as ca,O2 as cb,L2 as cc,j2 as cd,z2 as ce,B2 as cf,q2 as cg,U2 as ch,H2 as ci,Y2 as cj,Ww as ck,$w as cl,nT as cm,eT as cn,m2 as co,p2 as cp,g2 as cq,v2 as cr,r2 as cs,s2 as ct,o2 as cu,u2 as cv,HS as cw,YS as cx,KS as cy,GS as cz,FE as d,P2 as d0,F2 as d1,W2 as d2,$2 as d3,ow as d4,uw as d5,cw as d6,dw as d7,fw as d8,hw as d9,mw as da,pw as db,iw as dc,lw as dd,rw as de,sw as df,nw as dg,ew as dh,tw as di,aw as dj,Ei as dk,ad as dl,uo as dm,B as dn,Hn as dp,iO as dq,bl as dr,a3 as ds,B3 as dt,WE as e,$E as f,n3 as g,e3 as h,VE as i,u as j,IE as k,QE as l,XE as m,eE as n,tE as o,aE as p,iE as q,lE as r,rE as s,sE as t,GT as u,VT as v,IT as w,EE as x,OE as y,xE as z};
