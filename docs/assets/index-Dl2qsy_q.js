const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/400-B5WfoJxY.css","assets/700-Bwqbt05G.css","assets/MapView-CXQ1pAGb.js","assets/path-Dp_yT0Hf.js","assets/path-YF1ekw5y.css","assets/MapView-acdOEaeK.css","assets/MapOutline-N8ojAK1v.js","assets/Cheatsheet-DeKUxqH8.js","assets/Cheatsheet-B4Vcuib5.css"])))=>i.map(i=>d[i]);
(function(){const d=document.createElement("link").relList;if(d&&d.supports&&d.supports("modulepreload"))return;for(const x of document.querySelectorAll('link[rel="modulepreload"]'))c(x);new MutationObserver(x=>{for(const A of x)if(A.type==="childList")for(const R of A.addedNodes)R.tagName==="LINK"&&R.rel==="modulepreload"&&c(R)}).observe(document,{childList:!0,subtree:!0});function f(x){const A={};return x.integrity&&(A.integrity=x.integrity),x.referrerPolicy&&(A.referrerPolicy=x.referrerPolicy),x.crossOrigin==="use-credentials"?A.credentials="include":x.crossOrigin==="anonymous"?A.credentials="omit":A.credentials="same-origin",A}function c(x){if(x.ep)return;x.ep=!0;const A=f(x);fetch(x.href,A)}})();function wr(l){return l&&l.__esModule&&Object.prototype.hasOwnProperty.call(l,"default")?l.default:l}var Uc={exports:{}},ws={};var fp;function jb(){if(fp)return ws;fp=1;var l=Symbol.for("react.transitional.element"),d=Symbol.for("react.fragment");function f(c,x,A){var R=null;if(A!==void 0&&(R=""+A),x.key!==void 0&&(R=""+x.key),"key"in x){A={};for(var L in x)L!=="key"&&(A[L]=x[L])}else A=x;return x=A.ref,{$$typeof:l,type:c,key:R,ref:x!==void 0?x:null,props:A}}return ws.Fragment=d,ws.jsx=f,ws.jsxs=f,ws}var dp;function Db(){return dp||(dp=1,Uc.exports=jb()),Uc.exports}var u=Db(),Hc={exports:{}},_s={},Yc={exports:{}},Gc={};var hp;function qb(){return hp||(hp=1,(function(l){function d(G,le){var J=G.length;G.push(le);e:for(;0<J;){var Ae=J-1>>>1,we=G[Ae];if(0<x(we,le))G[Ae]=le,G[J]=we,J=Ae;else break e}}function f(G){return G.length===0?null:G[0]}function c(G){if(G.length===0)return null;var le=G[0],J=G.pop();if(J!==le){G[0]=J;e:for(var Ae=0,we=G.length,sn=we>>>1;Ae<sn;){var pn=2*(Ae+1)-1,st=G[pn],g=pn+1,z=G[g];if(0>x(st,J))g<we&&0>x(z,st)?(G[Ae]=z,G[g]=J,Ae=g):(G[Ae]=st,G[pn]=J,Ae=pn);else if(g<we&&0>x(z,J))G[Ae]=z,G[g]=J,Ae=g;else break e}}return le}function x(G,le){var J=G.sortIndex-le.sortIndex;return J!==0?J:G.id-le.id}if(l.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var A=performance;l.unstable_now=function(){return A.now()}}else{var R=Date,L=R.now();l.unstable_now=function(){return R.now()-L}}var B=[],U=[],j=1,b=null,N=3,H=!1,Y=!1,X=!1,$=!1,be=typeof setTimeout=="function"?setTimeout:null,de=typeof clearTimeout=="function"?clearTimeout:null,fe=typeof setImmediate<"u"?setImmediate:null;function Ee(G){for(var le=f(U);le!==null;){if(le.callback===null)c(U);else if(le.startTime<=G)c(U),le.sortIndex=le.expirationTime,d(B,le);else break;le=f(U)}}function He(G){if(X=!1,Ee(G),!Y)if(f(B)!==null)Y=!0,je||(je=!0,ln());else{var le=f(U);le!==null&&on(He,le.startTime-G)}}var je=!1,re=-1,me=5,Te=-1;function ye(){return $?!0:!(l.unstable_now()-Te<me)}function Qe(){if($=!1,je){var G=l.unstable_now();Te=G;var le=!0;try{e:{Y=!1,X&&(X=!1,de(re),re=-1),H=!0;var J=N;try{n:{for(Ee(G),b=f(B);b!==null&&!(b.expirationTime>G&&ye());){var Ae=b.callback;if(typeof Ae=="function"){b.callback=null,N=b.priorityLevel;var we=Ae(b.expirationTime<=G);if(G=l.unstable_now(),typeof we=="function"){b.callback=we,Ee(G),le=!0;break n}b===f(B)&&c(B),Ee(G)}else c(B);b=f(B)}if(b!==null)le=!0;else{var sn=f(U);sn!==null&&on(He,sn.startTime-G),le=!1}}break e}finally{b=null,N=J,H=!1}le=void 0}}finally{le?ln():je=!1}}}var ln;if(typeof fe=="function")ln=function(){fe(Qe)};else if(typeof MessageChannel<"u"){var Gn=new MessageChannel,Tn=Gn.port2;Gn.port1.onmessage=Qe,ln=function(){Tn.postMessage(null)}}else ln=function(){be(Qe,0)};function on(G,le){re=be(function(){G(l.unstable_now())},le)}l.unstable_IdlePriority=5,l.unstable_ImmediatePriority=1,l.unstable_LowPriority=4,l.unstable_NormalPriority=3,l.unstable_Profiling=null,l.unstable_UserBlockingPriority=2,l.unstable_cancelCallback=function(G){G.callback=null},l.unstable_forceFrameRate=function(G){0>G||125<G?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):me=0<G?Math.floor(1e3/G):5},l.unstable_getCurrentPriorityLevel=function(){return N},l.unstable_next=function(G){switch(N){case 1:case 2:case 3:var le=3;break;default:le=N}var J=N;N=le;try{return G()}finally{N=J}},l.unstable_requestPaint=function(){$=!0},l.unstable_runWithPriority=function(G,le){switch(G){case 1:case 2:case 3:case 4:case 5:break;default:G=3}var J=N;N=G;try{return le()}finally{N=J}},l.unstable_scheduleCallback=function(G,le,J){var Ae=l.unstable_now();switch(typeof J=="object"&&J!==null?(J=J.delay,J=typeof J=="number"&&0<J?Ae+J:Ae):J=Ae,G){case 1:var we=-1;break;case 2:we=250;break;case 5:we=1073741823;break;case 4:we=1e4;break;default:we=5e3}return we=J+we,G={id:j++,callback:le,priorityLevel:G,startTime:J,expirationTime:we,sortIndex:-1},J>Ae?(G.sortIndex=J,d(U,G),f(B)===null&&G===f(U)&&(X?(de(re),re=-1):X=!0,on(He,J-Ae))):(G.sortIndex=we,d(B,G),Y||H||(Y=!0,je||(je=!0,ln()))),G},l.unstable_shouldYield=ye,l.unstable_wrapCallback=function(G){var le=N;return function(){var J=N;N=le;try{return G.apply(this,arguments)}finally{N=J}}}})(Gc)),Gc}var mp;function Bb(){return mp||(mp=1,Yc.exports=qb()),Yc.exports}var Vc={exports:{}},ge={};var pp;function Ub(){if(pp)return ge;pp=1;var l=Symbol.for("react.transitional.element"),d=Symbol.for("react.portal"),f=Symbol.for("react.fragment"),c=Symbol.for("react.strict_mode"),x=Symbol.for("react.profiler"),A=Symbol.for("react.consumer"),R=Symbol.for("react.context"),L=Symbol.for("react.forward_ref"),B=Symbol.for("react.suspense"),U=Symbol.for("react.memo"),j=Symbol.for("react.lazy"),b=Symbol.for("react.activity"),N=Symbol.for("react.view_transition"),H=Symbol.iterator;function Y(g){return g===null||typeof g!="object"?null:(g=H&&g[H]||g["@@iterator"],typeof g=="function"?g:null)}var X={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},$=Object.assign,be={};function de(g,z,ie){this.props=g,this.context=z,this.refs=be,this.updater=ie||X}de.prototype.isReactComponent={},de.prototype.setState=function(g,z){if(typeof g!="object"&&typeof g!="function"&&g!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,g,z,"setState")},de.prototype.forceUpdate=function(g){this.updater.enqueueForceUpdate(this,g,"forceUpdate")};function fe(){}fe.prototype=de.prototype;function Ee(g,z,ie){this.props=g,this.context=z,this.refs=be,this.updater=ie||X}var He=Ee.prototype=new fe;He.constructor=Ee,$(He,de.prototype),He.isPureReactComponent=!0;var je=Array.isArray;function re(){}var me={H:null,A:null,T:null,S:null},Te=Object.prototype.hasOwnProperty;function ye(g,z,ie){var Z=ie.ref;return{$$typeof:l,type:g,key:z,ref:Z!==void 0?Z:null,props:ie}}function Qe(g,z){return ye(g.type,z,g.props)}function ln(g){return typeof g=="object"&&g!==null&&g.$$typeof===l}function Gn(g){var z={"=":"=0",":":"=2"};return"$"+g.replace(/[=:]/g,function(ie){return z[ie]})}var Tn=/\/+/g;function on(g,z){return typeof g=="object"&&g!==null&&g.key!=null?Gn(""+g.key):z.toString(36)}function G(g){switch(g.status){case"fulfilled":return g.value;case"rejected":throw g.reason;default:switch(typeof g.status=="string"?g.then(re,re):(g.status="pending",g.then(function(z){g.status==="pending"&&(g.status="fulfilled",g.value=z)},function(z){g.status==="pending"&&(g.status="rejected",g.reason=z)})),g.status){case"fulfilled":return g.value;case"rejected":throw g.reason}}throw g}function le(g,z,ie,Z,oe){var Me=typeof g;(Me==="undefined"||Me==="boolean")&&(g=null);var Ne=!1;if(g===null)Ne=!0;else switch(Me){case"bigint":case"string":case"number":Ne=!0;break;case"object":switch(g.$$typeof){case l:case d:Ne=!0;break;case j:return Ne=g._init,le(Ne(g._payload),z,ie,Z,oe)}}if(Ne)return oe=oe(g),Ne=Z===""?"."+on(g,0):Z,je(oe)?(ie="",Ne!=null&&(ie=Ne.replace(Tn,"$&/")+"/"),le(oe,z,ie,"",function(Pn){return Pn})):oe!=null&&(ln(oe)&&(oe=Qe(oe,ie+(oe.key==null||g&&g.key===oe.key?"":(""+oe.key).replace(Tn,"$&/")+"/")+Ne)),z.push(oe)),1;Ne=0;var ee=Z===""?".":Z+":";if(je(g))for(var ue=0;ue<g.length;ue++)Z=g[ue],Me=ee+on(Z,ue),Ne+=le(Z,z,ie,Me,oe);else if(ue=Y(g),typeof ue=="function")for(g=ue.call(g),ue=0;!(Z=g.next()).done;)Z=Z.value,Me=ee+on(Z,ue++),Ne+=le(Z,z,ie,Me,oe);else if(Me==="object"){if(typeof g.then=="function")return le(G(g),z,ie,Z,oe);throw z=String(g),Error("Objects are not valid as a React child (found: "+(z==="[object Object]"?"object with keys {"+Object.keys(g).join(", ")+"}":z)+"). If you meant to render a collection of children, use an array instead.")}return Ne}function J(g,z,ie){if(g==null)return g;var Z=[],oe=0;return le(g,Z,"","",function(Me){return z.call(ie,Me,oe++)}),Z}function Ae(g){if(g._status===-1){var z=g._result,ie=z();ie.then(function(Z){(g._status===0||g._status===-1)&&(g._status=1,g._result=Z,ie.status===void 0&&(ie.status="fulfilled",ie.value=Z))},function(Z){(g._status===0||g._status===-1)&&(g._status=2,g._result=Z,ie.status===void 0&&(ie.status="rejected",ie.reason=Z))}),g._status===-1&&(g._status=0,g._result=ie)}if(g._status===1)return g._result.default;throw g._result}var we=typeof reportError=="function"?reportError:function(g){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var z=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof g=="object"&&g!==null&&typeof g.message=="string"?String(g.message):String(g),error:g});if(!window.dispatchEvent(z))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",g);return}console.error(g)};function sn(g){var z=me.T,ie={};ie.types=z!==null?z.types:null,me.T=ie;try{var Z=g(),oe=me.S;oe!==null&&oe(ie,Z),typeof Z=="object"&&Z!==null&&typeof Z.then=="function"&&Z.then(re,we)}catch(Me){we(Me)}finally{z!==null&&ie.types!==null&&(z.types=ie.types),me.T=z}}function pn(g){var z=me.T;if(z!==null){var ie=z.types;ie===null?z.types=[g]:ie.indexOf(g)===-1&&ie.push(g)}else sn(pn.bind(null,g))}var st={map:J,forEach:function(g,z,ie){J(g,function(){z.apply(this,arguments)},ie)},count:function(g){var z=0;return J(g,function(){z++}),z},toArray:function(g){return J(g,function(z){return z})||[]},only:function(g){if(!ln(g))throw Error("React.Children.only expected to receive a single React element child.");return g}};return ge.Activity=b,ge.Children=st,ge.Component=de,ge.Fragment=f,ge.Profiler=x,ge.PureComponent=Ee,ge.StrictMode=c,ge.Suspense=B,ge.ViewTransition=N,ge.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=me,ge.__COMPILER_RUNTIME={__proto__:null,c:function(g){return me.H.useMemoCache(g)}},ge.addTransitionType=pn,ge.cache=function(g){return function(){return g.apply(null,arguments)}},ge.cacheSignal=function(){return null},ge.cloneElement=function(g,z,ie){if(g==null)throw Error("The argument must be a React element, but you passed "+g+".");var Z=$({},g.props),oe=g.key;if(z!=null)for(Me in z.key!==void 0&&(oe=""+z.key),z)!Te.call(z,Me)||Me==="key"||Me==="__self"||Me==="__source"||Me==="ref"&&z.ref===void 0||(Z[Me]=z[Me]);var Me=arguments.length-2;if(Me===1)Z.children=ie;else if(1<Me){for(var Ne=Array(Me),ee=0;ee<Me;ee++)Ne[ee]=arguments[ee+2];Z.children=Ne}return ye(g.type,oe,Z)},ge.createContext=function(g){return g={$$typeof:R,_currentValue:g,_currentValue2:g,_threadCount:0,Provider:null,Consumer:null},g.Provider=g,g.Consumer={$$typeof:A,_context:g},g},ge.createElement=function(g,z,ie){var Z,oe={},Me=null;if(z!=null)for(Z in z.key!==void 0&&(Me=""+z.key),z)Te.call(z,Z)&&Z!=="key"&&Z!=="__self"&&Z!=="__source"&&(oe[Z]=z[Z]);var Ne=arguments.length-2;if(Ne===1)oe.children=ie;else if(1<Ne){for(var ee=Array(Ne),ue=0;ue<Ne;ue++)ee[ue]=arguments[ue+2];oe.children=ee}if(g&&g.defaultProps)for(Z in Ne=g.defaultProps,Ne)oe[Z]===void 0&&(oe[Z]=Ne[Z]);return ye(g,Me,oe)},ge.createRef=function(){return{current:null}},ge.forwardRef=function(g){return{$$typeof:L,render:g}},ge.isValidElement=ln,ge.lazy=function(g){return{$$typeof:j,_payload:{_status:-1,_result:g},_init:Ae}},ge.memo=function(g,z){return{$$typeof:U,type:g,compare:z===void 0?null:z}},ge.startTransition=sn,ge.unstable_useCacheRefresh=function(){return me.H.useCacheRefresh()},ge.use=function(g){return me.H.use(g)},ge.useActionState=function(g,z,ie){return me.H.useActionState(g,z,ie)},ge.useCallback=function(g,z){return me.H.useCallback(g,z)},ge.useContext=function(g){return me.H.useContext(g)},ge.useDebugValue=function(){},ge.useDeferredValue=function(g,z){return me.H.useDeferredValue(g,z)},ge.useEffect=function(g,z){return me.H.useEffect(g,z)},ge.useEffectEvent=function(g){return me.H.useEffectEvent(g)},ge.useId=function(){return me.H.useId()},ge.useImperativeHandle=function(g,z,ie){return me.H.useImperativeHandle(g,z,ie)},ge.useInsertionEffect=function(g,z){return me.H.useInsertionEffect(g,z)},ge.useLayoutEffect=function(g,z){return me.H.useLayoutEffect(g,z)},ge.useMemo=function(g,z){return me.H.useMemo(g,z)},ge.useOptimistic=function(g,z){return me.H.useOptimistic(g,z)},ge.useReducer=function(g,z,ie){return me.H.useReducer(g,z,ie)},ge.useRef=function(g){return me.H.useRef(g)},ge.useState=function(g){return me.H.useState(g)},ge.useSyncExternalStore=function(g,z,ie){return me.H.useSyncExternalStore(g,z,ie)},ge.useTransition=function(){return me.H.useTransition()},ge.version="19.3.1",ge}var gp;function af(){return gp||(gp=1,Vc.exports=Ub()),Vc.exports}var Kc={exports:{}},Yn={};var bp;function Hb(){if(bp)return Yn;bp=1;var l=af();function d(j){var b="https://react.dev/errors/"+j;if(1<arguments.length){b+="?args[]="+encodeURIComponent(arguments[1]);for(var N=2;N<arguments.length;N++)b+="&args[]="+encodeURIComponent(arguments[N])}return"Minified React error #"+j+"; visit "+b+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function f(){}var c={d:{f,r:function(){throw Error(d(522))},D:f,C:f,L:f,m:f,X:f,S:f,M:f},p:0,findDOMNode:null},x=Symbol.for("react.portal"),A=Symbol.for("react.recoverable"),R=Symbol.for("react.optimistic_key");function L(j,b,N){var H=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:x,key:H==null?null:H===R?R:""+H,children:j,containerInfo:b,implementation:N}}var B=l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function U(j,b){if(j==="font")return"";if(typeof b=="string")return b==="use-credentials"?b:""}return Yn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=c,Yn.browser=function(j){return{$$typeof:A,_reason:j}},Yn.createPortal=function(j,b){var N=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!b||b.nodeType!==1&&b.nodeType!==9&&b.nodeType!==11)throw Error(d(299));return L(j,b,null,N)},Yn.flushSync=function(j){var b=B.T,N=c.p;try{if(B.T=null,c.p=2,j)return j()}finally{B.T=b,c.p=N,c.d.f()}},Yn.preconnect=function(j,b){typeof j=="string"&&(b?(b=b.crossOrigin,b=typeof b=="string"?b==="use-credentials"?b:"":void 0):b=null,c.d.C(j,b))},Yn.prefetchDNS=function(j){typeof j=="string"&&c.d.D(j)},Yn.preinit=function(j,b){if(typeof j=="string"&&b&&typeof b.as=="string"){var N=b.as,H=U(N,b.crossOrigin),Y=typeof b.integrity=="string"?b.integrity:void 0,X=typeof b.fetchPriority=="string"?b.fetchPriority:void 0;N==="style"?c.d.S(j,typeof b.precedence=="string"?b.precedence:void 0,{crossOrigin:H,integrity:Y,fetchPriority:X}):N==="script"&&c.d.X(j,{crossOrigin:H,integrity:Y,fetchPriority:X,nonce:typeof b.nonce=="string"?b.nonce:void 0})}},Yn.preinitModule=function(j,b){if(typeof j=="string")if(typeof b=="object"&&b!==null){if(b.as==null||b.as==="script"){var N=U(b.as,b.crossOrigin);c.d.M(j,{crossOrigin:N,integrity:typeof b.integrity=="string"?b.integrity:void 0,nonce:typeof b.nonce=="string"?b.nonce:void 0,fetchPriority:typeof b.fetchPriority=="string"?b.fetchPriority:void 0})}}else b==null&&c.d.M(j)},Yn.preload=function(j,b){if(typeof j=="string"&&typeof b=="object"&&b!==null&&typeof b.as=="string"){var N=b.as,H=U(N,b.crossOrigin);c.d.L(j,N,{crossOrigin:H,integrity:typeof b.integrity=="string"?b.integrity:void 0,nonce:typeof b.nonce=="string"?b.nonce:void 0,type:typeof b.type=="string"?b.type:void 0,fetchPriority:typeof b.fetchPriority=="string"?b.fetchPriority:void 0,referrerPolicy:typeof b.referrerPolicy=="string"?b.referrerPolicy:void 0,imageSrcSet:typeof b.imageSrcSet=="string"?b.imageSrcSet:void 0,imageSizes:typeof b.imageSizes=="string"?b.imageSizes:void 0,media:typeof b.media=="string"?b.media:void 0})}},Yn.preloadModule=function(j,b){if(typeof j=="string")if(b){var N=U(b.as,b.crossOrigin);c.d.m(j,{as:typeof b.as=="string"&&b.as!=="script"?b.as:void 0,crossOrigin:N,integrity:typeof b.integrity=="string"?b.integrity:void 0,nonce:typeof b.nonce=="string"?b.nonce:void 0,fetchPriority:typeof b.fetchPriority=="string"?b.fetchPriority:void 0})}else c.d.m(j)},Yn.requestFormReset=function(j){c.d.r(j)},Yn.unstable_batchedUpdates=function(j,b){return j(b)},Yn.useFormState=function(j,b,N){return B.H.useFormState(j,b,N)},Yn.useFormStatus=function(){return B.H.useHostTransitionStatus()},Yn.version="19.3.1",Yn}var vp;function Gp(){if(vp)return Kc.exports;vp=1;function l(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l)}catch(d){console.error(d)}}return l(),Kc.exports=Hb(),Kc.exports}var yp;function Yb(){if(yp)return _s;yp=1;var l=Bb(),d=af(),f=Gp();function c(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function x(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function A(e){for(var n=e,t=n;t&&!t.alternate;)n=t,(n.flags&4098)!==0&&(e=n.return),t=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function R(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function L(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function B(e){if(A(e)!==e)throw Error(c(188))}function U(e){var n=e.alternate;if(!n){if(n=A(e),n===null)throw Error(c(188));return n!==e?null:e}for(var t=e,a=n;;){var i=t.return;if(i===null)break;var r=i.alternate;if(r===null){if(a=i.return,a!==null){t=a;continue}break}if(i.child===r.child){for(r=i.child;r;){if(r===t)return B(i),e;if(r===a)return B(i),n;r=r.sibling}throw Error(c(188))}if(t.return!==a.return)t=i,a=r;else{for(var s=!1,o=i.child;o;){if(o===t){s=!0,t=i,a=r;break}if(o===a){s=!0,a=i,t=r;break}o=o.sibling}if(!s){for(o=r.child;o;){if(o===t){s=!0,t=r,a=i;break}if(o===a){s=!0,a=r,t=i;break}o=o.sibling}if(!s)throw Error(c(189))}}if(t.alternate!==a)throw Error(c(190))}if(t.tag!==3)throw Error(c(188));return t.stateNode.current===t?e:n}function j(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=j(e),n!==null)return n;e=e.sibling}return null}function b(e,n,t,a,i,r){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&t(e,a,i,r)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&b(e.child,n,t,a,i,r))return!0;e=e.sibling}return!1}function N(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function H(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function Y(e){var n=[null,null],t=N(e);return t===null||X(n,e,t.child,{foundSelf:!1}),n}function X(e,n,t,a){for(;t!==null;){if(t===n)a.foundSelf=!0;else if(t.tag===5||t.tag===27||t.tag===6){if(a.foundSelf)return e[1]=t,!0;e[0]=t}else if((t.tag!==22||t.memoizedState===null)&&X(e,n,t.child,a))return!0;t=t.sibling}return!1}function $(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(c(559))}}var be=null,de=null;function fe(e,n,t){return e===t?!0:e===n?(be=e,!0):!1}function Ee(e,n,t){return e===t?(de=e,!1):e===n?(de!==null&&(be=e),!0):!1}function He(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function je(e,n,t){for(var a=0,i=e;i;i=t(i))a++;i=0;for(var r=n;r;r=t(r))i++;for(;0<a-i;)e=t(e),a--;for(;0<i-a;)n=t(n),i--;for(;a--;){if(e===n||n!==null&&e===n.alternate)return e;e=t(e),n=t(n)}return null}var re=Object.assign,me=Symbol.for("react.element"),Te=Symbol.for("react.transitional.element"),ye=Symbol.for("react.portal"),Qe=Symbol.for("react.fragment"),ln=Symbol.for("react.strict_mode"),Gn=Symbol.for("react.profiler"),Tn=Symbol.for("react.consumer"),on=Symbol.for("react.context"),G=Symbol.for("react.forward_ref"),le=Symbol.for("react.suspense"),J=Symbol.for("react.suspense_list"),Ae=Symbol.for("react.memo"),we=Symbol.for("react.lazy"),sn=Symbol.for("react.activity"),pn=Symbol.for("react.legacy_hidden"),st=Symbol.for("react.memo_cache_sentinel"),g=Symbol.for("react.view_transition"),z=Symbol.for("react.recoverable"),ie=Symbol.iterator;function Z(e){return e===null||typeof e!="object"?null:(e=ie&&e[ie]||e["@@iterator"],typeof e=="function"?e:null)}var oe=Symbol.for("react.client.reference");function Me(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===oe?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Qe:return"Fragment";case Gn:return"Profiler";case ln:return"StrictMode";case le:return"Suspense";case J:return"SuspenseList";case sn:return"Activity";case g:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case ye:return"Portal";case on:return e.displayName||"Context";case Tn:return(e._context.displayName||"Context")+".Consumer";case G:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Ae:return n=e.displayName||null,n!==null?n:Me(e.type)||"Memo";case we:n=e._payload,e=e._init;try{return Me(e(n))}catch{}}return null}var Ne=Array.isArray,ee=d.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ue=f.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Pn={pending:!1,data:null,method:null,action:null},Wa=[],ga=-1;function pt(e){return{current:e}}function Nn(e){0>ga||(e.current=Wa[ga],Wa[ga]=null,ga--)}function Fe(e,n){ga++,Wa[ga]=e.current,e.current=n}var gt=pt(null),ba=pt(null),Dt=pt(null),Ti=pt(null);function $a(e,n){switch(Fe(Dt,n),Fe(ba,e),Fe(gt,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?wm(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=wm(n),e=_m(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Nn(gt),Fe(gt,e)}function Fn(){Nn(gt),Nn(ba),Nn(Dt)}function Ni(e){var n=e.memoizedState;n!==null&&(hr._currentValue=n.memoizedState,Fe(Ti,e)),n=gt.current;var t=_m(n,e.type);n!==t&&(Fe(ba,e),Fe(gt,t))}function kt(e){ba.current===e&&(Nn(gt),Nn(ba)),Ti.current===e&&(Nn(Ti),hr._currentValue=Pn)}var va,_r;function qt(e){if(va===void 0)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);va=n&&n[1]||"",_r=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+va+e+_r}var Sr=!1;function xr(e,n){if(!e||Sr)return"";Sr=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(n){var M=function(){throw Error()};if(Object.defineProperty(M.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(M,[])}catch(K){var v=K}Reflect.construct(e,[],M)}else{try{M.call()}catch(K){v=K}M=!1;try{var E=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),M=!0,new e}finally{M&&(E!==void 0?Object.defineProperty(e.prototype,"props",E):delete e.prototype.props)}}}else{try{throw Error()}catch(K){v=K}(M=e())&&typeof M.catch=="function"&&M.catch(function(){})}}catch(K){if(K&&v&&typeof K.stack=="string")return[K.stack,v.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var r=a.DetermineComponentFrameRoot(),s=r[0],o=r[1];if(s&&o){var h=s.split(`
`),w=o.split(`
`);for(i=a=0;a<h.length&&!h[a].includes("DetermineComponentFrameRoot");)a++;for(;i<w.length&&!w[i].includes("DetermineComponentFrameRoot");)i++;if(a===h.length||i===w.length)for(a=h.length-1,i=w.length-1;1<=a&&0<=i&&h[a]!==w[i];)i--;for(;1<=a&&0<=i;a--,i--)if(h[a]!==w[i]){if(a!==1||i!==1)do if(a--,i--,0>i||h[a]!==w[i]){var T=`
`+h[a].replace(" at new "," at ");return e.displayName&&T.includes("<anonymous>")&&(T=T.replace("<anonymous>",e.displayName)),T}while(1<=a&&0<=i);break}}}finally{Sr=!1,Error.prepareStackTrace=t}return(t=e?e.displayName||e.name:"")?qt(t):""}function mo(e,n){switch(e.tag){case 26:case 27:case 5:return qt(e.type);case 16:return qt("Lazy");case 13:return e.child!==n&&n!==null?qt("Suspense Fallback"):qt("Suspense");case 19:return qt("SuspenseList");case 0:case 15:return xr(e.type,!1);case 11:return xr(e.type.render,!1);case 1:return xr(e.type,!0);case 31:return qt("Activity");case 30:return qt("ViewTransition");default:return""}}function Ns(e){try{var n="",t=null;do n+=mo(e,t),t=e,e=e.return;while(e);return n}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var ki=Object.prototype.hasOwnProperty,Er=l.unstable_scheduleCallback,Tr=l.unstable_cancelCallback,po=l.unstable_shouldYield,Nr=l.unstable_requestPaint,Vn=l.unstable_now,ks=l.unstable_getCurrentPriorityLevel,As=l.unstable_ImmediatePriority,kr=l.unstable_UserBlockingPriority,At=l.unstable_NormalPriority,m=l.unstable_LowPriority,C=l.unstable_IdlePriority,I=l.log,pe=l.unstable_setDisableYieldValue,en=null,De=null;function P(e){if(typeof I=="function"&&pe(e),De&&typeof De.setStrictMode=="function")try{De.setStrictMode(en,e)}catch{}}var V=Math.clz32?Math.clz32:dn,he=Math.log,vn=Math.LN2;function dn(e){return e>>>=0,e===0?32:31-(he(e)/vn|0)|0}var Bt=256,ya=262144,wa=4194304;function Ft(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function _a(e,n,t){var a=e.pendingLanes;if(a===0)return 0;var i=0,r=e.suspendedLanes,s=e.pingedLanes;e=e.warmLanes;var o=a&134217727;return o!==0?(a=o&~r,a!==0?i=Ft(a):(s&=o,s!==0?i=Ft(s):t||(t=o&~e,t!==0&&(i=Ft(t))))):(o=a&~r,o!==0?i=Ft(o):s!==0?i=Ft(s):t||(t=a&~e,t!==0&&(i=Ft(t)))),i===0?0:n!==0&&n!==i&&(n&r)===0&&(r=i&-i,t=n&-n,r>=t||r===32&&(t&4194048)!==0)?n:i}function ei(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function Os(e,n){(n&8)!==0&&(n|=n&32);var t=e.entangledLanes;if(t!==0)for(e=e.entanglements,t&=n;0<t;){var a=31-V(t),i=1<<a;n|=e[a],t&=~i}return n}function go(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ar(){var e=wa;return wa<<=1,(wa&62914560)===0&&(wa=4194304),e}function Sa(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function ni(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function bo(e,n,t,a,i,r){var s=e.pendingLanes;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=t,e.entangledLanes&=t,e.errorRecoveryDisabledLanes&=t,e.shellSuspendCounter=0;var o=e.entanglements,h=e.expirationTimes,w=e.hiddenUpdates;for(t=s&~t;0<t;){var T=31-V(t),M=1<<T;o[T]=0,h[T]=-1;var v=w[T];if(v!==null)for(w[T]=null,T=0;T<v.length;T++){var E=v[T];E!==null&&(E.lane&=-536870913)}t&=~M}a!==0&&Ms(e,a,0),r!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=r&~(s&~n))}function Ms(e,n,t){e.pendingLanes|=n,e.suspendedLanes&=~n;var a=31-V(n);e.entangledLanes|=n,e.entanglements[a]=e.entanglements[a]|1073741824|t&261930}function Ot(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var a=31-V(t),i=1<<a;i&n|e[a]&n&&(e[a]|=n),t&=~i}}function Or(e,n){var t=n&-n;return t=(t&42)!==0?1:Ai(t),(t&(e.suspendedLanes|n))!==0?0:t}function Ai(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Mr(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Cs(){var e=ue.p;return e!==0?e:(e=window.event,e===void 0?32:ip(e.type))}function Rs(e,n){var t=ue.p;try{return ue.p=e,n()}finally{ue.p=t}}var Wn=Math.random().toString(36).slice(2),kn="__reactFiber$"+Wn,D="__reactProps$"+Wn,te="__reactContainer$"+Wn,Oe="__reactEvents$"+Wn,We="__reactListeners$"+Wn,gn="__reactHandles$"+Wn,$n="__reactResources$"+Wn,et="__reactMarker$"+Wn,Wt="__reactLoad$"+Wn;function On(e){delete e[kn],delete e[D],delete e[We],delete e[gn]}function Mn(e){var n;if(n=e[kn])return n;for(var t=e.parentNode;t;){if(n=t[te]||t[kn]){if(t=n.alternate,n.child!==null||t!==null&&t.child!==null)for(e=Bm(e);e!==null;){if(t=e[kn])return t;e=Bm(e)}return n}e=t,t=e.parentNode}return null}function $t(e){if(e=e[kn]||e[te]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function xa(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(c(33))}function ea(e){var n=e[$n];return n||(n=e[$n]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function yn(e){e[et]=!0}function zs(e){e[Wt]=void 0}var Ls=new Set,js={};function bt(e,n){na(e,n),na(e+"Capture",n)}function na(e,n){for(js[e]=n,e=0;e<n.length;e++)Ls.add(n[e])}var vt=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Ds={},Oi={};function ve(e){return ki.call(Oi,e)?!0:ki.call(Ds,e)?!1:vt.test(e)?Oi[e]=!0:(Ds[e]=!0,!1)}var qe=!1;function wn(){var e=qe;return qe=!1,e}function Ye(e,n,t){if(ve(n))if(t===null)e.removeAttribute(n);else{switch(typeof t){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var a=n.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,t)}}function ta(e,n,t){if(t===null)e.removeAttribute(n);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,t)}}function Ln(e,n,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttributeNS(n,t,a)}}function jn(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Mi(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Q(e,n,t){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var i=a.get,r=a.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return i.call(this)},set:function(s){t=""+s,r.call(this,s)}}),Object.defineProperty(e,n,{enumerable:a.enumerable}),{getValue:function(){return t},setValue:function(s){t=""+s},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function ae(e){if(!e._valueTracker){var n=Mi(e)?"checked":"value";e._valueTracker=Q(e,n,""+e[n])}}function _e(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue(),a="";return e&&(a=Mi(e)?e.checked?"true":"false":e.value),e=a,e!==t?(n.setValue(e),!0):!1}var Ge=/[\n"\\]/g;function Xe(e){return e.replace(Ge,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function lt(e,n,t,a,i,r,s,o){e.name="",s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?e.type=s:e.removeAttribute("type"),n!=null?s==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+jn(n)):e.value!==""+jn(n)&&(e.value=""+jn(n)):s!=="submit"&&s!=="reset"||e.removeAttribute("value"),n!=null?s==="number"&&e.value==n?Cr(e,jn(e.value)):Cr(e,jn(n)):t!=null?Cr(e,jn(t)):a!=null&&e.removeAttribute("value"),i==null&&r!=null&&(e.defaultChecked=!!r),i!=null&&(e.checked=i&&typeof i!="function"&&typeof i!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+jn(o):e.removeAttribute("name")}function qs(e,n,t,a,i,r,s,o){if(r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.type=r),n!=null||t!=null){if(!(r!=="submit"&&r!=="reset"||n!=null)){ae(e);return}t=t!=null?""+jn(t):"",n=n!=null?""+jn(n):t,o||n===e.value||(e.value=n),e.defaultValue=n}a=a??i,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=o?e.checked:!!a,e.defaultChecked=!!a,s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(e.name=s),ae(e)}function Cr(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function Ci(e,n,t,a){if(e=e.options,n){n={};for(var i=0;i<t.length;i++)n["$"+t[i]]=!0;for(t=0;t<e.length;t++)i=n.hasOwnProperty("$"+e[t].value),e[t].selected!==i&&(e[t].selected=i),i&&a&&(e[t].defaultSelected=!0)}else{for(t=""+jn(t),n=null,i=0;i<e.length;i++){if(e[i].value===t){e[i].selected=!0,a&&(e[i].defaultSelected=!0);return}n!==null||e[i].disabled||(n=e[i])}n!==null&&(n.selected=!0)}}function cf(e,n,t){if(n!=null&&(n=""+jn(n),n!==e.value&&(e.value=n),t==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=t!=null?""+jn(t):""}function ff(e,n,t,a){if(n==null){if(a!=null){if(t!=null)throw Error(c(92));if(Ne(a)){if(1<a.length)throw Error(c(93));a=a[0]}t=a}t==null&&(t=""),n=t}t=jn(n),e.defaultValue=t,a=e.textContent,a===t&&a!==""&&a!==null&&(e.value=a),ae(e)}function Ri(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=n;return}}e.textContent=n}var ag=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function df(e,n,t){var a=n.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?a?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":a?e.setProperty(n,t):typeof t!="number"||t===0||ag.has(n)?n==="float"?e.cssFloat=t:e[n]=(""+t).trim():e[n]=t+"px"}function hf(e,n,t){if(n!=null&&typeof n!="object")throw Error(c(62));if(e=e.style,t!=null){for(var a in t)!t.hasOwnProperty(a)||n!=null&&n.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="",qe=!0);for(var i in n)a=n[i],n.hasOwnProperty(i)&&t[i]!==a&&(df(e,i,a),qe=!0)}else for(var r in n)n.hasOwnProperty(r)&&df(e,r,n[r])}function vo(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ig=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),rg=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Bs(e){return rg.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Ut(){}var yo=null;function wo(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var zi=null,Li=null;function mf(e){var n=$t(e);if(n&&(e=n.stateNode)){var t=e[D]||null;e:switch(e=n.stateNode,n.type){case"input":if(lt(e,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),n=t.name,t.type==="radio"&&n!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+Xe(""+n)+'"][type="radio"]'),n=0;n<t.length;n++){var a=t[n];if(a!==e&&a.form===e.form){var i=a[D]||null;if(!i)throw Error(c(90));lt(a,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(n=0;n<t.length;n++)a=t[n],a.form===e.form&&_e(a)}break e;case"textarea":cf(e,t.value,t.defaultValue);break e;case"select":n=t.value,n!=null&&Ci(e,!!t.multiple,n,!1)}}}var _o=!1;function pf(e,n,t){if(_o)return e(n,t);_o=!0;try{var a=e(n);return a}finally{if(_o=!1,(zi!==null||Li!==null)&&(Bl(),zi&&(n=zi,e=Li,Li=zi=null,mf(n),e)))for(n=0;n<e.length;n++)mf(e[n])}}function Rr(e,n){var t=e.stateNode;if(t===null)return null;var a=t[D]||null;if(a===null)return null;t=a[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(c(231,n,typeof t));return t}var aa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),So=!1;if(aa)try{var zr={};Object.defineProperty(zr,"passive",{get:function(){So=!0}}),window.addEventListener("test",zr,zr),window.removeEventListener("test",zr,zr)}catch{So=!1}var Ea=null,xo=null,Us=null;function gf(){if(Us)return Us;var e,n=xo,t=n.length,a,i="value"in Ea?Ea.value:Ea.textContent,r=i.length;for(e=0;e<t&&n[e]===i[e];e++);var s=t-e;for(a=1;a<=s&&n[t-a]===i[r-a];a++);return Us=i.slice(e,1<a?1-a:void 0)}function Hs(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Ys(){return!0}function bf(){return!1}function In(e){function n(t,a,i,r,s){this._reactName=t,this._targetInst=i,this.type=a,this.nativeEvent=r,this.target=s,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(r):r[o]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?Ys:bf,this.isPropagationStopped=bf,this}return re(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Ys)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Ys)},persist:function(){},isPersistent:Ys}),n}var Ta={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Gs=In(Ta),Lr=re({},Ta,{view:0,detail:0}),sg=In(Lr),Eo,To,jr,Vs=re({},Lr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ko,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==jr&&(jr&&e.type==="mousemove"?(Eo=e.screenX-jr.screenX,To=e.screenY-jr.screenY):To=Eo=0,jr=e),Eo)},movementY:function(e){return"movementY"in e?e.movementY:To}}),vf=In(Vs),lg=re({},Vs,{dataTransfer:0}),og=In(lg),ug=re({},Lr,{relatedTarget:0}),No=In(ug),cg=re({},Ta,{animationName:0,elapsedTime:0,pseudoElement:0}),fg=In(cg),dg=re({},Ta,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),hg=In(dg),mg=re({},Ta,{data:0}),yf=In(mg),pg={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},gg={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},bg={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function vg(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=bg[e])?!!n[e]:!1}function ko(){return vg}var yg=re({},Lr,{key:function(e){if(e.key){var n=pg[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Hs(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?gg[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ko,charCode:function(e){return e.type==="keypress"?Hs(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Hs(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),wg=In(yg),_g=re({},Vs,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),wf=In(_g),Sg=re({},Ta,{submitter:0}),xg=In(Sg),Eg=re({},Lr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ko}),Tg=In(Eg),Ng=re({},Ta,{propertyName:0,elapsedTime:0,pseudoElement:0}),kg=In(Ng),Ag=re({},Vs,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Og=In(Ag),Mg=re({},Ta,{newState:0,oldState:0,source:0}),Cg=In(Mg),Rg=[9,13,27,32],Ao=aa&&"CompositionEvent"in window,Dr=null;aa&&"documentMode"in document&&(Dr=document.documentMode);var zg=aa&&"TextEvent"in window&&!Dr,_f=aa&&(!Ao||Dr&&8<Dr&&11>=Dr),Sf=" ",xf=!1;function Ef(e,n){switch(e){case"keyup":return Rg.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Tf(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var ji=!1;function Lg(e,n){switch(e){case"compositionend":return Tf(n);case"keypress":return n.which!==32?null:(xf=!0,Sf);case"textInput":return e=n.data,e===Sf&&xf?null:e;default:return null}}function jg(e,n){if(ji)return e==="compositionend"||!Ao&&Ef(e,n)?(e=gf(),Us=xo=Ea=null,ji=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return _f&&n.locale!=="ko"?null:n.data;default:return null}}var Dg={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Nf(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!Dg[e.type]:n==="textarea"}function kf(e,n,t,a){zi?Li?Li.push(a):Li=[a]:zi=a,n=Kl(n,"onChange"),0<n.length&&(t=new Gs("onChange","change",null,t,a),e.push({event:t,listeners:n}))}var qr=null,Br=null;function qg(e){mm(e,0)}function Ks(e){var n=xa(e);if(_e(n))return e}function Af(e,n){if(e==="change")return n}var Of=!1;if(aa){var Oo;if(aa){var Mo="oninput"in document;if(!Mo){var Mf=document.createElement("div");Mf.setAttribute("oninput","return;"),Mo=typeof Mf.oninput=="function"}Oo=Mo}else Oo=!1;Of=Oo&&(!document.documentMode||9<document.documentMode)}function Cf(){qr&&(qr.detachEvent("onpropertychange",Rf),Br=qr=null)}function Rf(e){if(e.propertyName==="value"&&Ks(Br)){var n=[];kf(n,Br,e,wo(e)),pf(qg,n)}}function Bg(e,n,t){e==="focusin"?(Cf(),qr=n,Br=t,qr.attachEvent("onpropertychange",Rf)):e==="focusout"&&Cf()}function Ug(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ks(Br)}function Hg(e,n){if(e==="click")return Ks(n)}function Yg(e,n){if(e==="input"||e==="change")return Ks(n)}function Gg(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var ot=typeof Object.is=="function"?Object.is:Gg;function Ur(e,n){if(ot(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),a=Object.keys(n);if(t.length!==a.length)return!1;for(a=0;a<t.length;a++){var i=t[a];if(!ki.call(n,i)||!ot(e[i],n[i]))return!1}return!0}function Co(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function zf(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Lf(e,n){var t=zf(e);e=0;for(var a;t;){if(t.nodeType===3){if(a=e+t.textContent.length,e<=n&&a>=n)return{node:t,offset:n-e};e=a}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=zf(t)}}function jf(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?jf(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Df(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=Co(e.document);n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=Co(e.document)}return n}function Ro(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var Vg=aa&&"documentMode"in document&&11>=document.documentMode,Di=null,zo=null,Hr=null,Lo=!1;function qf(e,n,t){var a=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Lo||Di==null||Di!==Co(a)||(a=Di,"selectionStart"in a&&Ro(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Hr&&Ur(Hr,a)||(Hr=a,a=Kl(zo,"onSelect"),0<a.length&&(n=new Gs("onSelect","select",null,n,t),e.push({event:n,listeners:a}),n.target=Di)))}function ti(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}var qi={animationend:ti("Animation","AnimationEnd"),animationiteration:ti("Animation","AnimationIteration"),animationstart:ti("Animation","AnimationStart"),transitionrun:ti("Transition","TransitionRun"),transitionstart:ti("Transition","TransitionStart"),transitioncancel:ti("Transition","TransitionCancel"),transitionend:ti("Transition","TransitionEnd")},jo={},Bf={};aa&&(Bf=document.createElement("div").style,"AnimationEvent"in window||(delete qi.animationend.animation,delete qi.animationiteration.animation,delete qi.animationstart.animation),"TransitionEvent"in window||delete qi.transitionend.transition);function ai(e){if(jo[e])return jo[e];if(!qi[e])return e;var n=qi[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in Bf)return jo[e]=n[t];return e}var Uf=ai("animationend"),Hf=ai("animationiteration"),Yf=ai("animationstart"),Kg=ai("transitionrun"),Ig=ai("transitionstart"),Qg=ai("transitioncancel"),Gf=ai("transitionend"),Vf=new Map,Do="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Do.push("scrollEnd");function Mt(e,n){Vf.set(e,n),bt(n,[e])}var Xg=0;function ia(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=Lt.identifierPrefix;var t=Xg++;return e="_"+e+"t_"+t.toString(32)+"_",n.autoName=e}function Kf(e){if(e==null||typeof e=="string")return e;var n=null,t=ar;if(t!==null)for(var a=0;a<t.length;a++){var i=e[t[a]];if(i!=null){if(i==="none")return"none";n=n==null?i:n+(" "+i)}}return n??e.default}function ra(e,n){return e=Kf(e),n=Kf(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var Is=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},yt=[],Bi=0,qo=0;function Qs(){for(var e=Bi,n=qo=Bi=0;n<e;){var t=yt[n];yt[n++]=null;var a=yt[n];yt[n++]=null;var i=yt[n];yt[n++]=null;var r=yt[n];if(yt[n++]=null,a!==null&&i!==null){var s=a.pending;s===null?i.next=i:(i.next=s.next,s.next=i),a.pending=i}r!==0&&If(t,i,r)}}function Xs(e,n,t,a){yt[Bi++]=e,yt[Bi++]=n,yt[Bi++]=t,yt[Bi++]=a,qo|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function Bo(e,n,t,a){return Xs(e,n,t,a),Js(e)}function ii(e,n){return Xs(e,null,null,n),Js(e)}function If(e,n,t){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t);for(var i=!1,r=e.return;r!==null;)r.childLanes|=t,a=r.alternate,a!==null&&(a.childLanes|=t),r.tag===22&&(e=r.stateNode,e===null||e._visibility&1||(i=!0)),e=r,r=r.return;return e.tag===3?(r=e.stateNode,i&&n!==null&&(i=31-V(t),e=r.hiddenUpdates,a=e[i],a===null?e[i]=[n]:a.push(n),n.lane=t|536870912),r):null}function Js(e){if(50<os)throw os=0,ql=null,Error(c(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var Ui={};function Jg(e,n,t,a){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function nt(e,n,t,a){return new Jg(e,n,t,a)}function Uo(e){return e=e.prototype,!(!e||!e.isReactComponent)}function sa(e,n){var t=e.alternate;return t===null?(t=nt(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&1206910976,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t.refCleanup=e.refCleanup,t}function Qf(e,n){e.flags&=1206910978;var t=e.alternate;return t===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=t.childLanes,e.lanes=t.lanes,e.child=t.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=t.memoizedProps,e.memoizedState=t.memoizedState,e.updateQueue=t.updateQueue,e.type=t.type,n=t.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function Zs(e,n,t,a,i,r){var s=0;if(a=e,typeof a=="function")Uo(a)&&(s=1);else if(typeof a=="string")s=Sb(e,t,gt.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(a){case sn:return e=nt(31,t,n,i),e.elementType=sn,e.lanes=r,e;case Qe:return ri(t.children,i,r,n);case ln:s=8,i|=24;break;case Gn:return e=nt(12,t,n,i|2),e.elementType=Gn,e.lanes=r,e;case le:return e=nt(13,t,n,i),e.elementType=le,e.lanes=r,e;case J:return e=nt(19,t,n,i),e.elementType=J,e.lanes=r,e;case pn:case g:return e=i|32,e=nt(30,t,n,e),e.elementType=g,e.lanes=r,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case on:s=10;break e;case Tn:s=9;break e;case G:s=11;break e;case Ae:s=14;break e;case we:s=16,a=null;break e}s=29,t=Error(c(130,e===null?"null":typeof e,"")),a=null}return n=nt(s,t,n,i),n.elementType=e,n.type=a,n.lanes=r,n}function ri(e,n,t,a){return e=nt(7,e,a,n),e.lanes=t,e}function Ho(e,n,t){return e=nt(6,e,null,n),e.lanes=t,e}function Xf(e){var n=nt(18,null,null,0);return n.stateNode=e,n}function Yo(e,n,t){return n=nt(4,e.children!==null?e.children:[],e.key,n),n.lanes=t,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var Jf=new WeakMap;function wt(e,n){if(typeof e=="object"&&e!==null){var t=Jf.get(e);return t!==void 0?t:(n={value:e,source:n,stack:Ns(n)},Jf.set(e,n),n)}return{value:e,source:n,stack:Ns(n)}}var Hi=[],Yi=0,Ps=null,Yr=0,_t=[],St=0,Na=null,Ht=1,Yt="";function la(e,n){Hi[Yi++]=Yr,Hi[Yi++]=Ps,Ps=e,Yr=n}function Zf(e,n,t){_t[St++]=Ht,_t[St++]=Yt,_t[St++]=Na,Na=e;var a=Ht;e=Yt;var i=32-V(a)-1;a&=~(1<<i),t+=1;var r=32-V(n)+i;if(30<r){var s=i-i%5;r=(a&(1<<s)-1).toString(32),a>>=s,i-=s,Ht=1<<32-V(n)+i|t<<i|a,Yt=r+e}else Ht=1<<r|t<<i|a,Yt=e}function Fs(e){e.return!==null&&(la(e,1),Zf(e,1,0))}function Go(e){for(;e===Ps;)Ps=Hi[--Yi],Hi[Yi]=null,Yr=Hi[--Yi],Hi[Yi]=null;for(;e===Na;)Na=_t[--St],_t[St]=null,Yt=_t[--St],_t[St]=null,Ht=_t[--St],_t[St]=null}function Pf(e,n){_t[St++]=Ht,_t[St++]=Yt,_t[St++]=Na,Ht=n.id,Yt=n.overflow,Na=e}var Cn=null,an=null,ke=!1,ka=null,xt=!1,Vo=Error(c(519));function Aa(e){var n=Error(c(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Gr(wt(n,e)),Vo}function Ff(e){var n=e.stateNode,t=e.type,a=e.memoizedProps;switch(n[kn]=e,n[D]=a,t){case"dialog":Re("cancel",n),Re("close",n);break;case"iframe":case"object":case"embed":Re("load",n);break;case"video":case"audio":for(t=0;t<cs.length;t++)Re(cs[t],n);break;case"source":Re("error",n);break;case"img":case"image":case"link":Re("error",n),Re("load",n);break;case"details":Re("toggle",n);break;case"input":Re("invalid",n),qs(n,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":Re("invalid",n);break;case"textarea":Re("invalid",n),ff(n,a.value,a.defaultValue,a.children)}t=a.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||n.textContent===""+t||a.suppressHydrationWarning===!0||vm(n.textContent,t)?(a.popover!=null&&(Re("beforetoggle",n),Re("toggle",n)),a.onScroll!=null&&Re("scroll",n),a.onScrollEnd!=null&&Re("scrollend",n),a.onClick!=null&&(n.onclick=Ut),n=!0):n=!1,n||Aa(e,!0)}function Ws(e){for(Cn=e.return;Cn;)switch(Cn.tag){case 5:case 31:case 13:xt=!1;return;case 27:case 3:xt=!0;return;default:Cn=Cn.return}}function Gi(e){if(e!==Cn)return!1;if(!ke)return Ws(e),ke=!0,!1;var n=e.tag,t;if((t=n!==3&&n!==27)&&((t=n===5)&&(t=e.type,t=!(t!=="form"&&t!=="button")||yc(e.type,e.memoizedProps)),t=!t),t&&an&&Aa(e),Ws(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(317));an=qm(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(317));an=qm(e)}else n===27?(n=an,Ka(e.type)?(e=Ac,Ac=null,an=e):an=n):an=Cn?Tt(e.stateNode.nextSibling):null;return!0}function si(){an=Cn=null,ke=!1}function Ko(){var e=ka;return e!==null&&(it===null?it=e:it.push.apply(it,e),ka=null),e}function Gr(e){ka===null?ka=[e]:ka.push(e)}var Io=pt(null),li=null,oa=null;function Oa(e,n,t){Fe(Io,n._currentValue),n._currentValue=t}function ua(e){e._currentValue=Io.current,Nn(Io)}function $s(e,n,t){for(;e!==null;){var a=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,a!==null&&(a.childLanes|=n)):a!==null&&(a.childLanes&n)!==n&&(a.childLanes|=n),e===t)break;e=e.return}}function Qo(e,n,t,a){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var r=i.dependencies;if(r!==null){var s=i.child;r=r.firstContext;e:for(;r!==null;){var o=r;r=i;for(var h=0;h<n.length;h++)if(o.context===n[h]){r.lanes|=t,o=r.alternate,o!==null&&(o.lanes|=t),$s(r.return,t,e),a||(s=null);break e}r=o.next}}else if(i.tag===18){if(s=i.return,s===null)throw Error(c(341));s.lanes|=t,r=s.alternate,r!==null&&(r.lanes|=t),$s(s,t,e),s=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=t,s=i.alternate,s!==null&&(s.lanes|=t),$s(i.return,t,e),s=i.child,s=s!==null?s.sibling:null):s=i.child;if(s!==null)s.return=i;else for(s=i;s!==null;){if(s===e){s=null;break}if(i=s.sibling,i!==null){i.return=s.return,s=i;break}s=s.return}i=s}}function oi(e,n,t,a){e=null;for(var i=n,r=!1;i!==null;){if(!r){if((i.flags&524288)!==0)r=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var s=i.alternate;if(s===null)throw Error(c(387));if(s=s.memoizedProps,s!==null){var o=i.type;ot(i.pendingProps.value,s.value)||(e!==null?e.push(o):e=[o])}}else if(i===Ti.current){if(s=i.alternate,s===null)throw Error(c(387));s.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e!==null?e.push(hr):e=[hr])}i=i.return}return e!==null&&Qo(n,e,t,a),n.flags|=262144,e!==null}function el(e){for(e=e.firstContext;e!==null;){if(!ot(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ui(e){li=e,oa=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Dn(e){return Wf(li,e)}function nl(e,n){return li===null&&ui(e),Wf(e,n)}function Wf(e,n){var t=n._currentValue;if(n={context:n,memoizedValue:t,next:null},oa===null){if(e===null)throw Error(c(308));oa=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else oa=oa.next=n;return t}var Zg=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(t,a){e.push(a)}};this.abort=function(){n.aborted=!0,e.forEach(function(t){return t()})}},Pg=l.unstable_scheduleCallback,Fg=l.unstable_NormalPriority,_n={$$typeof:on,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Xo(){return{controller:new Zg,data:new Map,refCount:0}}function Vr(e){e.refCount--,e.refCount===0&&Pg(Fg,function(){e.controller.abort()})}function $f(e,n){if((e.pendingLanes&4194048)!==0){var t=e.transitionTypes;for(t===null&&(t=e.transitionTypes=[]),e=0;e<n.length;e++){var a=n[e];t.indexOf(a)===-1&&t.push(a)}}}var Kr=null;function Wg(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var Ir=null,Jo=0,ci=0,Vi=null;function $g(e,n){if(Ir===null){var t=Ir=[];Jo=0,ci=cc(),Vi={status:"pending",value:void 0,then:function(a){t.push(a)}}}return Jo++,n.then(ed,ed),n}function ed(){if(--Jo===0&&(Kr=null,Ir!==null)){Vi!==null&&(Vi.status="fulfilled");var e=Ir;Ir=null,ci=0,Vi=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function e1(e,n){var t=[],a={status:"pending",value:null,reason:null,then:function(i){t.push(i)}};return e.then(function(){a.status="fulfilled",a.value=n;for(var i=0;i<t.length;i++)(0,t[i])(n)},function(i){for(a.status="rejected",a.reason=i,i=0;i<t.length;i++)(0,t[i])(void 0)}),a}var nd=ee.S;ee.S=function(e,n){if(Xh=Vn(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&$g(e,n),Kr!==null)for(var t=lr;t!==null;)$f(t,Kr),t=t.next;if(t=e.types,t!==null){for(var a=lr;a!==null;)$f(a,t),a=a.next;if(ci!==0){a=Kr,a===null&&(a=Kr=[]);for(var i=0;i<t.length;i++){var r=t[i];a.indexOf(r)===-1&&a.push(r)}}}nd!==null&&nd(e,n)};var fi=pt(null);function Zo(){var e=fi.current;return e!==null?e:nn.pooledCache}function tl(e,n){n===null?Fe(fi,fi.current):Fe(fi,n.pool)}function td(){var e=Zo();return e===null?null:{parent:_n._currentValue,pool:e}}var Ki=Error(c(460)),Po=Error(c(474)),al=Error(c(542)),il={then:function(){}};function ad(e){return e=e.status,e==="fulfilled"||e==="rejected"}function id(e,n,t){switch(t=e[t],t===void 0?e.push(n):t!==n&&(n.then(Ut,Ut),n=t),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,sd(e),e===void 0&&!("reason"in n)?Error(c(600)):e;default:if(typeof n.status=="string")n.then(Ut,Ut);else{if(e=nn,e!==null&&100<e.shellSuspendCounter)throw Error(c(482));e=n,e.status="pending",e.then(function(a){if(n.status==="pending"){var i=n;i.status="fulfilled",i.value=a}},function(a){if(n.status==="pending"){var i=n;i.status="rejected",i.reason=a}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,sd(e),e}throw hi=n,Ki}}function di(e){try{var n=e._init;return n(e._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(hi=t,Ki):t}}var hi=null;function rd(){if(hi===null)throw Error(c(459));var e=hi;return hi=null,e}function sd(e){if(e===Ki||e===al)throw Error(c(483))}var Ii=null,Qr=0;function rl(e){var n=Qr;return Qr+=1,Ii===null&&(Ii=[]),id(Ii,e,n)}function Ma(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function sl(e,n){throw n.$$typeof===me?Error(c(525)):(e=Object.prototype.toString.call(n),Error(c(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function ld(e){function n(y,p){if(e){var S=y.deletions;S===null?(y.deletions=[p],y.flags|=16):S.push(p)}}function t(y,p){if(!e)return null;for(;p!==null;)n(y,p),p=p.sibling;return null}function a(y){for(var p=new Map;y!==null;)y.key===null?p.set(y.index,y):p.set(y.key,y),y=y.sibling;return p}function i(y,p){return y=sa(y,p),y.index=0,y.sibling=null,y}function r(y,p,S){return y.index=S,e?(S=y.alternate,S!==null?(S=S.index,S<p?(y.flags|=2,p):S):(y.flags|=134217730,p)):(y.flags|=1048576,p)}function s(y){return e&&y.alternate===null&&(y.flags|=134217730),y}function o(y,p,S,O){return p===null||p.tag!==6?(p=Ho(S,y.mode,O),p.return=y,p):(p=i(p,S),p.return=y,p)}function h(y,p,S,O){var F=S.type;return F===Qe?(y=T(y,p,S.props.children,O,S.key),Ma(y,S),y):p!==null&&(p.elementType===F||typeof F=="object"&&F!==null&&F.$$typeof===we&&di(F)===p.type)?(p=i(p,S.props),Ma(p,S),p.return=y,p):(p=Zs(S.type,S.key,S.props,null,y.mode,O),Ma(p,S),p.return=y,p)}function w(y,p,S,O){return p===null||p.tag!==4||p.stateNode.containerInfo!==S.containerInfo||p.stateNode.implementation!==S.implementation?(p=Yo(S,y.mode,O),p.return=y,p):(p=i(p,S.children||[]),p.return=y,p)}function T(y,p,S,O,F){return p===null||p.tag!==7?(p=ri(S,y.mode,O,F),p.return=y,p):(p=i(p,S),p.return=y,p)}function M(y,p,S){if(typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint")return p=Ho(""+p,y.mode,S),p.return=y,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case Te:return S=Zs(p.type,p.key,p.props,null,y.mode,S),Ma(S,p),S.return=y,S;case ye:return p=Yo(p,y.mode,S),p.return=y,p;case we:return p=di(p),M(y,p,S)}if(Ne(p)||Z(p))return p=ri(p,y.mode,S,null),p.return=y,p;if(typeof p.then=="function")return M(y,rl(p),S);if(p.$$typeof===on)return M(y,nl(y,p),S);sl(y,p)}return null}function v(y,p,S,O){var F=p!==null?p.key:null;if(typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint")return F!==null?null:o(y,p,""+S,O);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Te:return S.key===F?h(y,p,S,O):null;case ye:return S.key===F?w(y,p,S,O):null;case we:return S=di(S),v(y,p,S,O)}if(Ne(S)||Z(S))return F!==null?null:T(y,p,S,O,null);if(typeof S.then=="function")return v(y,p,rl(S),O);if(S.$$typeof===on)return v(y,p,nl(y,S),O);sl(y,S)}return null}function E(y,p,S,O,F){if(typeof O=="string"&&O!==""||typeof O=="number"||typeof O=="bigint")return y=y.get(S)||null,o(p,y,""+O,F);if(typeof O=="object"&&O!==null){switch(O.$$typeof){case Te:return y=y.get(O.key===null?S:O.key)||null,h(p,y,O,F);case ye:return y=y.get(O.key===null?S:O.key)||null,w(p,y,O,F);case we:return O=di(O),E(y,p,S,O,F)}if(Ne(O)||Z(O))return y=y.get(S)||null,T(p,y,O,F,null);if(typeof O.then=="function")return E(y,p,S,rl(O),F);if(O.$$typeof===on)return E(y,p,S,nl(p,O),F);sl(p,O)}return null}function K(y,p,S,O){for(var F=null,Le=null,se=p,ce=p=0,En=null;se!==null&&ce<S.length;ce++){se.index>ce?(En=se,se=null):En=se.sibling;var Be=v(y,se,S[ce],O);if(Be===null){se===null&&(se=En);break}e&&se&&Be.alternate===null&&n(y,se),p=r(Be,p,ce),Le===null?F=Be:Le.sibling=Be,Le=Be,se=En}if(ce===S.length)return t(y,se),ke&&la(y,ce),F;if(se===null){for(;ce<S.length;ce++)se=M(y,S[ce],O),se!==null&&(p=r(se,p,ce),Le===null?F=se:Le.sibling=se,Le=se);return ke&&la(y,ce),F}for(se=a(se);ce<S.length;ce++)En=E(se,y,ce,S[ce],O),En!==null&&(e&&(Be=En.alternate,Be!==null&&se.delete(Be.key===null?ce:Be.key)),p=r(En,p,ce),Le===null?F=En:Le.sibling=En,Le=En);return e&&se.forEach(function(Za){return n(y,Za)}),ke&&la(y,ce),F}function ne(y,p,S,O){if(S==null)throw Error(c(151));for(var F=null,Le=null,se=p,ce=p=0,En=null,Be=S.next();se!==null&&!Be.done;ce++,Be=S.next()){se.index>ce?(En=se,se=null):En=se.sibling;var Za=v(y,se,Be.value,O);if(Za===null){se===null&&(se=En);break}e&&se&&Za.alternate===null&&n(y,se),p=r(Za,p,ce),Le===null?F=Za:Le.sibling=Za,Le=Za,se=En}if(Be.done)return t(y,se),ke&&la(y,ce),F;if(se===null){for(;!Be.done;ce++,Be=S.next())Be=M(y,Be.value,O),Be!==null&&(p=r(Be,p,ce),Le===null?F=Be:Le.sibling=Be,Le=Be);return ke&&la(y,ce),F}for(se=a(se);!Be.done;ce++,Be=S.next())Be=E(se,y,ce,Be.value,O),Be!==null&&(e&&(En=Be.alternate,En!==null&&se.delete(En.key===null?ce:En.key)),p=r(Be,p,ce),Le===null?F=Be:Le.sibling=Be,Le=Be);return e&&se.forEach(function(Lb){return n(y,Lb)}),ke&&la(y,ce),F}function xe(y,p,S,O){if(typeof S=="object"&&S!==null&&S.type===Qe&&S.key===null&&S.props.ref===void 0&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case Te:e:{for(var F=S.key;p!==null;){if(p.key===F){if(F=S.type,F===Qe){if(p.tag===7){t(y,p.sibling),O=i(p,S.props.children),Ma(O,S),O.return=y,y=O;break e}}else if(p.elementType===F||typeof F=="object"&&F!==null&&F.$$typeof===we&&di(F)===p.type){t(y,p.sibling),O=i(p,S.props),Ma(O,S),O.return=y,y=O;break e}t(y,p);break}else n(y,p);p=p.sibling}S.type===Qe?(O=ri(S.props.children,y.mode,O,S.key),Ma(O,S),O.return=y,y=O):(O=Zs(S.type,S.key,S.props,null,y.mode,O),Ma(O,S),O.return=y,y=O)}return s(y);case ye:e:{for(F=S.key;p!==null;){if(p.key===F)if(p.tag===4&&p.stateNode.containerInfo===S.containerInfo&&p.stateNode.implementation===S.implementation){t(y,p.sibling),O=i(p,S.children||[]),O.return=y,y=O;break e}else{t(y,p);break}else n(y,p);p=p.sibling}O=Yo(S,y.mode,O),O.return=y,y=O}return s(y);case we:return S=di(S),xe(y,p,S,O)}if(Ne(S))return K(y,p,S,O);if(Z(S)){if(F=Z(S),typeof F!="function")throw Error(c(150));return S=F.call(S),ne(y,p,S,O)}if(typeof S.then=="function")return xe(y,p,rl(S),O);if(S.$$typeof===on)return xe(y,p,nl(y,S),O);sl(y,S)}return typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint"?(S=""+S,p!==null&&p.tag===6?(t(y,p.sibling),O=i(p,S),O.return=y,y=O):(t(y,p),O=Ho(S,y.mode,O),O.return=y,y=O),s(y)):t(y,p)}return function(y,p,S,O){try{Qr=0;var F=xe(y,p,S,O);return Ii=null,F}catch(se){if(se===Ki||se===al)throw se;var Le=nt(29,se,null,y.mode);return Le.lanes=O,Le.return=y,Le}}}var mi=ld(!0),od=ld(!1),Ca=!1;function Fo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Wo(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ra(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function za(e,n,t){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,(Ve&2)!==0){var i=a.pending;return i===null?n.next=n:(n.next=i.next,i.next=n),a.pending=n,n=Js(e),If(e,null,t),n}return Xs(e,a,n,t),Js(e)}function Xr(e,n,t){if(n=n.updateQueue,n!==null&&(n=n.shared,(t&4194048)!==0)){var a=n.lanes;a&=e.pendingLanes,t|=a,n.lanes=t,Ot(e,t)}}function $o(e,n){var t=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,t===a)){var i=null,r=null;if(t=t.firstBaseUpdate,t!==null){do{var s={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};r===null?i=r=s:r=r.next=s,t=t.next}while(t!==null);r===null?i=r=n:r=r.next=n}else i=r=n;t={baseState:a.baseState,firstBaseUpdate:i,lastBaseUpdate:r,shared:a.shared,callbacks:a.callbacks},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=n:e.next=n,t.lastBaseUpdate=n}var eu=!1;function Jr(){if(eu){var e=Vi;if(e!==null)throw e}}function Zr(e,n,t,a){eu=!1;var i=e.updateQueue;Ca=!1;var r=i.firstBaseUpdate,s=i.lastBaseUpdate,o=i.shared.pending;if(o!==null){i.shared.pending=null;var h=o,w=h.next;h.next=null,s===null?r=w:s.next=w,s=h;var T=e.alternate;T!==null&&(T=T.updateQueue,o=T.lastBaseUpdate,o!==s&&(o===null?T.firstBaseUpdate=w:o.next=w,T.lastBaseUpdate=h))}if(r!==null){var M=i.baseState;s=0,T=w=h=null,o=r;do{var v=o.lane&-536870913,E=v!==o.lane;if(E?(ze&v)===v:(a&v)===v){v!==0&&v===ci&&(eu=!0),T!==null&&(T=T.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});e:{var K=e,ne=o;v=n;var xe=t;switch(ne.tag){case 1:if(K=ne.payload,typeof K=="function"){M=K.call(xe,M,v);break e}M=K;break e;case 3:K.flags=K.flags&-65537|128;case 0:if(K=ne.payload,v=typeof K=="function"?K.call(xe,M,v):K,v==null)break e;M=re({},M,v);break e;case 2:Ca=!0}}v=o.callback,v!==null&&(e.flags|=64,E&&(e.flags|=8192),E=i.callbacks,E===null?i.callbacks=[v]:E.push(v))}else E={lane:v,tag:o.tag,payload:o.payload,callback:o.callback,next:null},T===null?(w=T=E,h=M):T=T.next=E,s|=v;if(o=o.next,o===null){if(o=i.shared.pending,o===null)break;E=o,o=E.next,E.next=null,i.lastBaseUpdate=E,i.shared.pending=null}}while(!0);T===null&&(h=M),i.baseState=h,i.firstBaseUpdate=w,i.lastBaseUpdate=T,r===null&&(i.shared.lanes=0),Ha|=s,e.lanes=s,e.memoizedState=M}}function ud(e,n){if(typeof e!="function")throw Error(c(191,e));e.call(n)}function cd(e,n){var t=e.callbacks;if(t!==null)for(e.callbacks=null,e=0;e<t.length;e++)ud(t[e],n)}var La=pt(null),ll=pt(0);function fd(e,n){e=ma,Fe(ll,e),Fe(La,n),ma=e|n.baseLanes}function nu(){Fe(ll,ma),Fe(La,La.current)}function tu(){ma=ll.current,Nn(La),Nn(ll)}var qn=pt(null),Kn=null;function ja(e){var n=e.alternate;Fe(Bn,Bn.current&1),Fe(qn,e),Kn===null&&(n===null||La.current!==null||n.memoizedState!==null)&&(Kn=e)}function au(e){Fe(Bn,Bn.current),Fe(qn,e),Kn===null&&(Kn=e)}function dd(e){e.tag===22?(Fe(Bn,Bn.current),Fe(qn,e),Kn===null&&(Kn=e)):Da()}function Da(){Fe(Bn,Bn.current),Fe(qn,qn.current)}function ut(e){Nn(qn),Kn===e&&(Kn=null),Nn(Bn)}var Bn=pt(0);function Pr(e,n){Fe(qn,qn.current),Fe(Bn,n)}function iu(e){Nn(Bn),Nn(qn),Kn===e&&(Kn=null)}function ol(e){for(var n=e;n!==null;){if(n.tag===13){var t=n.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||Nc(t)||kc(t)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ca=0,Se=null,$e=null,Sn=null,ul=!1,Qi=!1,pi=!1,cl=0,Fr=0,Xi=null,n1=0;function hn(){throw Error(c(321))}function ru(e,n){if(n===null)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!ot(e[t],n[t]))return!1;return!0}function su(e,n,t,a,i,r){return ca=r,Se=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,ee.H=e===null||e.memoizedState===null?Zd:Pd,pi=!1,r=t(a,i),pi=!1,Qi&&(r=md(n,t,a,i)),hd(e),r}function hd(e){ee.H=bl;var n=$e!==null&&$e.next!==null;if(ca=0,Sn=$e=Se=null,ul=!1,Fr=0,Xi=null,n)throw Error(c(300));e===null||xn||(e=e.dependencies,e!==null&&el(e)&&(xn=!0))}function md(e,n,t,a){Se=e;var i=0;do{if(Qi&&(Xi=null),Fr=0,Qi=!1,25<=i)throw Error(c(301));if(i+=1,Sn=$e=null,e.updateQueue!=null){var r=e.updateQueue;r.lastEffect=null,r.events=null,r.stores=null,r.memoCache!=null&&(r.memoCache.index=0)}ee.H=u1,r=n(t,a)}while(Qi);return r}function t1(){var e=ee.H,n=e.useState()[0];return n=typeof n.then=="function"?Wr(n):n,e=e.useState()[0],($e!==null?$e.memoizedState:null)!==e&&(Se.flags|=1024),n}function lu(){var e=cl!==0;return cl=0,e}function ou(e,n,t){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~t}function uu(e){if(ul){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}ul=!1}ca=0,Sn=$e=Se=null,Qi=!1,Fr=cl=0,Xi=null}function Qn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Sn===null?Se.memoizedState=Sn=e:Sn=Sn.next=e,Sn}function bn(){if($e===null){var e=Se.alternate;e=e!==null?e.memoizedState:null}else e=$e.next;var n=Sn===null?Se.memoizedState:Sn.next;if(n!==null)Sn=n,$e=e;else{if(e===null)throw Se.alternate===null?Error(c(467)):Error(c(310));$e=e,e={memoizedState:$e.memoizedState,baseState:$e.baseState,baseQueue:$e.baseQueue,queue:$e.queue,next:null},Sn===null?Se.memoizedState=Sn=e:Sn=Sn.next=e}return Sn}function fl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Wr(e){var n=Fr;return Fr+=1,Xi===null&&(Xi=[]),e=id(Xi,e,n),n=Se,(Sn===null?n.memoizedState:Sn.next)===null&&(n=n.alternate,ee.H=n===null||n.memoizedState===null?Zd:Pd),e}function dl(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Wr(e);if(e.$$typeof===z)return;if(e.$$typeof===on)return Dn(e)}throw Error(c(438,String(e)))}function cu(e){var n=null,t=Se.updateQueue;if(t!==null&&(n=t.memoCache),n==null){var a=Se.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(n={data:a.data.map(function(i){return i.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),t===null&&(t=fl(),Se.updateQueue=t),t.memoCache=n,t=n.data[n.index],t===void 0)for(t=n.data[n.index]=Array(e),a=0;a<e;a++)t[a]=st;return n.index++,t}function fa(e,n){return typeof n=="function"?n(e):n}function hl(e){var n=bn();return fu(n,$e,e)}function fu(e,n,t){var a=e.queue;if(a===null)throw Error(c(311));a.lastRenderedReducer=t;var i=e.baseQueue,r=a.pending;if(r!==null){if(i!==null){var s=i.next;i.next=r.next,r.next=s}n.baseQueue=i=r,a.pending=null}if(r=e.baseState,i===null)e.memoizedState=r;else{n=i.next;var o=s=null,h=null,w=n,T=!1;do{var M=w.lane&-536870913;if(M!==w.lane?(ze&M)===M:(ca&M)===M){var v=w.revertLane;if(v===0)h!==null&&(h=h.next={lane:0,revertLane:0,gesture:null,action:w.action,hasEagerState:w.hasEagerState,eagerState:w.eagerState,next:null}),M===ci&&(T=!0);else if((ca&v)===v){w=w.next,v===ci&&(T=!0);continue}else M={lane:0,revertLane:w.revertLane,gesture:null,action:w.action,hasEagerState:w.hasEagerState,eagerState:w.eagerState,next:null},h===null?(o=h=M,s=r):h=h.next=M,Se.lanes|=v,Ha|=v;M=w.action,pi&&t(r,M),r=w.hasEagerState?w.eagerState:t(r,M)}else v={lane:M,revertLane:w.revertLane,gesture:w.gesture,action:w.action,hasEagerState:w.hasEagerState,eagerState:w.eagerState,next:null},h===null?(o=h=v,s=r):h=h.next=v,Se.lanes|=M,Ha|=M;w=w.next}while(w!==null&&w!==n);if(h===null?s=r:h.next=o,!ot(r,e.memoizedState)&&(xn=!0,T&&(t=Vi,t!==null)))throw t;e.memoizedState=r,e.baseState=s,e.baseQueue=h,a.lastRenderedState=r}return i===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function du(e){var n=bn(),t=n.queue;if(t===null)throw Error(c(311));t.lastRenderedReducer=e;var a=t.dispatch,i=t.pending,r=n.memoizedState;if(i!==null){t.pending=null;var s=i=i.next;do r=e(r,s.action),s=s.next;while(s!==i);ot(r,n.memoizedState)||(xn=!0),n.memoizedState=r,n.baseQueue===null&&(n.baseState=r),t.lastRenderedState=r}return[r,a]}function pd(e,n,t){var a=Se,i=bn(),r=ke;if(r){if(t===void 0)throw Error(c(407));t=t()}else t=n();var s=!ot(($e||i).memoizedState,t);if(s&&(i.memoizedState=t,xn=!0),i=i.queue,pu(vd.bind(null,a,i,e),[e]),e=i.getSnapshot!==n||s||Sn!==null&&(Sn.memoizedState.tag&1)!==0,Ji(e?9:8,{destroy:void 0},bd.bind(null,a,i,t,n),null),e){if(a.flags|=2048,nn===null)throw Error(c(349));r||(ca&127)!==0||gd(a,n,t)}return t}function gd(e,n,t){e.flags|=16384,e={getSnapshot:n,value:t},n=Se.updateQueue,n===null?(n=fl(),Se.updateQueue=n,n.stores=[e]):(t=n.stores,t===null?n.stores=[e]:t.push(e))}function bd(e,n,t,a){n.value=t,n.getSnapshot=a,yd(n)&&wd(e)}function vd(e,n,t){return t(function(){yd(n)&&wd(e)})}function yd(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!ot(e,t)}catch{return!0}}function wd(e){var n=ii(e,2);n!==null&&rt(n,e,2)}function hu(e){var n=Qn();if(typeof e=="function"){var t=e;if(e=t(),pi){P(!0);try{t()}finally{P(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:fa,lastRenderedState:e},n}function _d(e,n,t,a){return e.baseState=t,fu(e,$e,typeof a=="function"?a:fa)}function a1(e,n,t,a,i){if(gl(e))throw Error(c(485));if(e=n.action,e!==null){var r={payload:i,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(s){r.listeners.push(s)}};ee.T!==null?t(!0):r.isTransition=!1,a(r),t=n.pending,t===null?(r.next=n.pending=r,Sd(n,r)):(r.next=t.next,n.pending=t.next=r)}}function Sd(e,n){var t=n.action,a=n.payload,i=e.state;if(n.isTransition){var r=ee.T,s={};s.types=r!==null?r.types:null,ee.T=s;try{var o=t(i,a),h=ee.S;h!==null&&h(s,o),xd(e,n,o)}catch(w){mu(e,n,w)}finally{r!==null&&s.types!==null&&(r.types=s.types),ee.T=r}}else try{r=t(i,a),xd(e,n,r)}catch(w){mu(e,n,w)}}function xd(e,n,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(a){Ed(e,n,a)},function(a){return mu(e,n,a)}):Ed(e,n,t)}function Ed(e,n,t){n.status="fulfilled",n.value=t,Td(n),e.state=t,n=e.pending,n!==null&&(t=n.next,t===n?e.pending=null:(t=t.next,n.next=t,Sd(e,t)))}function mu(e,n,t){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do n.status="rejected",n.reason=t,Td(n),n=n.next;while(n!==a)}e.action=null}function Td(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function Nd(e,n){return n}function kd(e,n){if(ke){var t=nn.formState;if(t!==null){e:{var a=Se;if(ke){if(an){n:{for(var i=an,r=xt;i.nodeType!==8;){if(!r){i=null;break n}if(i=Tt(i.nextSibling),i===null){i=null;break n}}r=i.data,i=r==="F!"||r==="F"?i:null}if(i){an=Tt(i.nextSibling),a=i.data==="F!";break e}}Aa(a)}a=!1}a&&(n=t[0])}}return t=Qn(),t.memoizedState=t.baseState=n,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Nd,lastRenderedState:n},t.queue=a,t=Qd.bind(null,Se,a),a.dispatch=t,a=hu(!1),r=wu.bind(null,Se,!1,a.queue),a=Qn(),i={state:n,dispatch:null,action:e,pending:null},a.queue=i,t=a1.bind(null,Se,i,r,t),i.dispatch=t,a.memoizedState=e,[n,t,!1]}function Ad(e){var n=bn();return Od(n,$e,e)}function Od(e,n,t){if(n=fu(e,n,Nd)[0],e=hl(fa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var a=Wr(n)}catch(s){throw s===Ki?al:s}else a=n;n=bn();var i=n.queue,r=i.dispatch;return t!==n.memoizedState&&(Se.flags|=2048,Ji(9,{destroy:void 0},i1.bind(null,i,t),null)),[a,r,e]}function i1(e,n){e.action=n}function Md(e){var n=bn(),t=$e;if(t!==null)return Od(n,t,e);bn(),n=n.memoizedState,t=bn();var a=t.queue.dispatch;return t.memoizedState=e,[n,a,!1]}function Ji(e,n,t,a){return e={tag:e,create:t,deps:a,inst:n,next:null},n=Se.updateQueue,n===null&&(n=fl(),Se.updateQueue=n),t=n.lastEffect,t===null?n.lastEffect=e.next=e:(a=t.next,t.next=e,e.next=a,n.lastEffect=e),e}function Cd(){return bn().memoizedState}function ml(e,n,t,a){var i=Qn();Se.flags|=e,i.memoizedState=Ji(1|n,{destroy:void 0},t,a===void 0?null:a)}function pl(e,n,t,a){var i=bn();a=a===void 0?null:a;var r=i.memoizedState.inst;$e!==null&&a!==null&&ru(a,$e.memoizedState.deps)?i.memoizedState=Ji(n,r,t,a):(Se.flags|=e,i.memoizedState=Ji(1|n,r,t,a))}function Rd(e,n){ml(8390656,8,e,n)}function pu(e,n){pl(2048,8,e,n)}function r1(e){Se.flags|=4;var n=Se.updateQueue;if(n===null)n=fl(),Se.updateQueue=n,n.events=[e];else{var t=n.events;t===null?n.events=[e]:t.push(e)}}function zd(e){var n=bn().memoizedState;return r1({ref:n,nextImpl:e}),function(){if((Ve&2)!==0)throw Error(c(440));return n.impl.apply(void 0,arguments)}}function Ld(e,n){return pl(4,2,e,n)}function jd(e,n){return pl(4,4,e,n)}function Dd(e,n){if(typeof n=="function"){e=e();var t=n(e);return function(){typeof t=="function"?t():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function qd(e,n,t){t=t!=null?t.concat([e]):null,pl(4,4,Dd.bind(null,n,e),t)}function gu(){}function Bd(e,n){var t=bn();n=n===void 0?null:n;var a=t.memoizedState;return n!==null&&ru(n,a[1])?a[0]:(t.memoizedState=[e,n],e)}function Ud(e,n){var t=bn();n=n===void 0?null:n;var a=t.memoizedState;if(n!==null&&ru(n,a[1]))return a[0];if(a=e(),pi){P(!0);try{e()}finally{P(!1)}}return t.memoizedState=[a,n],a}function bu(e,n,t){return t===void 0||(ca&1073741824)!==0&&(ze&261930)===0?e.memoizedState=n:(e.memoizedState=t,e=Zh(),Se.lanes|=e,Ha|=e,t)}function Hd(e,n,t,a){return ot(t,n)?t:La.current!==null?(e=bu(e,t,a),ot(e,n)||(xn=!0),e):(ca&106)===0||(ca&1073741824)!==0&&(ze&261930)===0?(xn=!0,e.memoizedState=t):(e=Zh(),Se.lanes|=e,Ha|=e,n)}function Yd(e,n,t,a,i){var r=ue.p;ue.p=r!==0&&8>r?r:8;var s=ee.T,o={};o.types=s!==null?s.types:null,ee.T=o,wu(e,!1,n,t);try{var h=i(),w=ee.S;if(w!==null&&w(o,h),h!==null&&typeof h=="object"&&typeof h.then=="function"){var T=e1(h,a);$r(e,n,T,ht(e))}else $r(e,n,a,ht(e))}catch(M){$r(e,n,{then:function(){},status:"rejected",reason:M},ht())}finally{ue.p=r,s!==null&&o.types!==null&&(s.types=o.types),ee.T=s}}function s1(){}function vu(e,n,t,a){if(e.tag!==5)throw Error(c(476));var i=Gd(e).queue;Yd(e,i,n,Pn,t===null?s1:function(){return Vd(e),t(a)})}function Gd(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:Pn,baseState:Pn,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:fa,lastRenderedState:Pn},next:null};var t={};return n.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:fa,lastRenderedState:t},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function Vd(e){var n=Gd(e);n.next===null&&(n=e.alternate.memoizedState),$r(e,n.next.queue,{},ht())}function yu(){return Dn(hr)}function Kd(){return bn().memoizedState}function Id(){return bn().memoizedState}function l1(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var t=ht();e=Ra(t);var a=za(n,e,t);a!==null&&(rt(a,n,t),Xr(a,n,t)),n={cache:Xo()},e.payload=n;return}n=n.return}}function o1(e,n,t){var a=ht();t={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},gl(e)?Xd(n,t):(t=Bo(e,n,t,a),t!==null&&(rt(t,e,a),Jd(t,n,a)))}function Qd(e,n,t){var a=ht();$r(e,n,t,a)}function $r(e,n,t,a){var i={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(gl(e))Xd(n,i);else{var r=e.alternate;if(e.lanes===0&&(r===null||r.lanes===0)&&(r=n.lastRenderedReducer,r!==null))try{var s=n.lastRenderedState,o=r(s,t);if(i.hasEagerState=!0,i.eagerState=o,ot(o,s))return Xs(e,n,i,0),nn===null&&Qs(),!1}catch{}if(t=Bo(e,n,i,a),t!==null)return rt(t,e,a),Jd(t,n,a),!0}return!1}function wu(e,n,t,a){if(a={lane:2,revertLane:cc(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},gl(e)){if(n)throw Error(c(479))}else n=Bo(e,t,a,2),n!==null&&rt(n,e,2)}function gl(e){var n=e.alternate;return e===Se||n!==null&&n===Se}function Xd(e,n){Qi=ul=!0;var t=e.pending;t===null?n.next=n:(n.next=t.next,t.next=n),e.pending=n}function Jd(e,n,t){if((t&4194048)!==0){var a=n.lanes;a&=e.pendingLanes,t|=a,n.lanes=t,Ot(e,t)}}var bl={readContext:Dn,use:dl,useCallback:hn,useContext:hn,useEffect:hn,useImperativeHandle:hn,useLayoutEffect:hn,useInsertionEffect:hn,useMemo:hn,useReducer:hn,useRef:hn,useState:hn,useDebugValue:hn,useDeferredValue:hn,useTransition:hn,useSyncExternalStore:hn,useId:hn,useHostTransitionStatus:hn,useFormState:hn,useActionState:hn,useOptimistic:hn,useMemoCache:hn,useCacheRefresh:hn,useEffectEvent:hn},Zd={readContext:Dn,use:dl,useCallback:function(e,n){return Qn().memoizedState=[e,n===void 0?null:n],e},useContext:Dn,useEffect:Rd,useImperativeHandle:function(e,n,t){t=t!=null?t.concat([e]):null,ml(4194308,4,Dd.bind(null,n,e),t)},useLayoutEffect:function(e,n){return ml(4194308,4,e,n)},useInsertionEffect:function(e,n){ml(4,2,e,n)},useMemo:function(e,n){var t=Qn();n=n===void 0?null:n;var a=e();if(pi){P(!0);try{e()}finally{P(!1)}}return t.memoizedState=[a,n],a},useReducer:function(e,n,t){var a=Qn();if(t!==void 0){var i=t(n);if(pi){P(!0);try{t(n)}finally{P(!1)}}}else i=n;return a.memoizedState=a.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},a.queue=e,e=e.dispatch=o1.bind(null,Se,e),[a.memoizedState,e]},useRef:function(e){var n=Qn();return e={current:e},n.memoizedState=e},useState:function(e){e=hu(e);var n=e.queue,t=Qd.bind(null,Se,n);return n.dispatch=t,[e.memoizedState,t]},useDebugValue:gu,useDeferredValue:function(e,n){var t=Qn();return bu(t,e,n)},useTransition:function(){var e=hu(!1);return e=Yd.bind(null,Se,e.queue,!0,!1),Qn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,t){var a=Se,i=Qn();if(ke){if(t===void 0)throw Error(c(407));t=t()}else{if(t=n(),nn===null)throw Error(c(349));(ze&127)!==0||gd(a,n,t)}i.memoizedState=t;var r={value:t,getSnapshot:n};return i.queue=r,Rd(vd.bind(null,a,r,e),[e]),a.flags|=2048,Ji(9,{destroy:void 0},bd.bind(null,a,r,t,n),null),t},useId:function(){var e=Qn(),n=nn.identifierPrefix;if(ke){var t=Yt,a=Ht;t=(a&~(1<<32-V(a)-1)).toString(32)+t,n="_"+n+"R_"+t,t=cl++,0<t&&(n+="H"+t.toString(32)),n+="_"}else t=n1++,n="_"+n+"r_"+t.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:yu,useFormState:kd,useActionState:kd,useOptimistic:function(e){var n=Qn();n.memoizedState=n.baseState=e;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=t,n=wu.bind(null,Se,!0,t),t.dispatch=n,[e,n]},useMemoCache:cu,useCacheRefresh:function(){return Qn().memoizedState=l1.bind(null,Se)},useEffectEvent:function(e){var n=Qn(),t={impl:e};return n.memoizedState=t,function(){if((Ve&2)!==0)throw Error(c(440));return t.impl.apply(void 0,arguments)}}},Pd={readContext:Dn,use:dl,useCallback:Bd,useContext:Dn,useEffect:pu,useImperativeHandle:qd,useInsertionEffect:Ld,useLayoutEffect:jd,useMemo:Ud,useReducer:hl,useRef:Cd,useState:function(){return hl(fa)},useDebugValue:gu,useDeferredValue:function(e,n){var t=bn();return Hd(t,$e.memoizedState,e,n)},useTransition:function(){var e=hl(fa)[0],n=bn().memoizedState;return[typeof e=="boolean"?e:Wr(e),n]},useSyncExternalStore:pd,useId:Kd,useHostTransitionStatus:yu,useFormState:Ad,useActionState:Ad,useOptimistic:function(e,n){var t=bn();return _d(t,$e,e,n)},useMemoCache:cu,useCacheRefresh:Id,useEffectEvent:zd},u1={readContext:Dn,use:dl,useCallback:Bd,useContext:Dn,useEffect:pu,useImperativeHandle:qd,useInsertionEffect:Ld,useLayoutEffect:jd,useMemo:Ud,useReducer:du,useRef:Cd,useState:function(){return du(fa)},useDebugValue:gu,useDeferredValue:function(e,n){var t=bn();return $e===null?bu(t,e,n):Hd(t,$e.memoizedState,e,n)},useTransition:function(){var e=du(fa)[0],n=bn().memoizedState;return[typeof e=="boolean"?e:Wr(e),n]},useSyncExternalStore:pd,useId:Kd,useHostTransitionStatus:yu,useFormState:Md,useActionState:Md,useOptimistic:function(e,n){var t=bn();return $e!==null?_d(t,$e,e,n):(t.baseState=e,[e,t.queue.dispatch])},useMemoCache:cu,useCacheRefresh:Id,useEffectEvent:zd};function _u(e,n,t,a){n=e.memoizedState,t=t(a,n),t=t==null?n:re({},n,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var Su={enqueueSetState:function(e,n,t){e=e._reactInternals;var a=ht(),i=Ra(a);i.payload=n,t!=null&&(i.callback=t),n=za(e,i,a),n!==null&&(rt(n,e,a),Xr(n,e,a))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var a=ht(),i=Ra(a);i.tag=1,i.payload=n,t!=null&&(i.callback=t),n=za(e,i,a),n!==null&&(rt(n,e,a),Xr(n,e,a))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=ht(),a=Ra(t);a.tag=2,n!=null&&(a.callback=n),n=za(e,a,t),n!==null&&(rt(n,e,t),Xr(n,e,t))}};function Fd(e,n,t,a,i,r,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,r,s):n.prototype&&n.prototype.isPureReactComponent?!Ur(t,a)||!Ur(i,r):!0}function Wd(e,n,t,a){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(t,a),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(t,a),n.state!==e&&Su.enqueueReplaceState(n,n.state,null)}function gi(e,n){var t=n;if("ref"in n){t={};for(var a in n)a!=="ref"&&(t[a]=n[a])}if(e=e.defaultProps){t===n&&(t=re({},t));for(var i in e)t[i]===void 0&&(t[i]=e[i])}return t}function $d(e){Is(e)}function eh(e){console.error(e)}function nh(e){Is(e)}function vl(e,n){try{var t=e.onUncaughtError;t(n.value,{componentStack:n.stack})}catch(a){setTimeout(function(){throw a})}}function th(e,n,t){try{var a=e.onCaughtError;a(t.value,{componentStack:t.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function xu(e,n,t){return t=Ra(t),t.tag=3,t.payload={element:null},t.callback=function(){vl(e,n)},t}function ah(e){return e=Ra(e),e.tag=3,e}function ih(e,n,t,a){var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=a.value;e.payload=function(){return i(r)},e.callback=function(){th(n,t,a)}}var s=t.stateNode;s!==null&&typeof s.componentDidCatch=="function"&&(e.callback=function(){th(n,t,a),typeof i!="function"&&(Ya===null?Ya=new Set([this]):Ya.add(this));var o=a.stack;this.componentDidCatch(a.value,{componentStack:o!==null?o:""})})}function c1(e,n,t,a,i){if(t.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(n=t.alternate,n!==null&&oi(n,t,i,!0),t=qn.current,t!==null){switch(t.tag){case 31:case 13:case 19:return Kn===null?Ul():t.alternate===null&&mn===0&&(mn=3),t.flags&=-257,t.flags|=65536,t.lanes=i,a===il?t.flags|=16384:(n=t.updateQueue,n===null?t.updateQueue=new Set([a]):n.add(a),lc(e,a,i)),!1;case 22:return t.flags|=65536,a===il?t.flags|=16384:(n=t.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([a])},t.updateQueue=n):(t=n.retryQueue,t===null?n.retryQueue=new Set([a]):t.add(a)),lc(e,a,i)),!1}throw Error(c(435,t.tag))}return lc(e,a,i),Ul(),!1}if(ke)return n=qn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=i,a!==Vo&&(e=Error(c(422),{cause:a}),Gr(wt(e,t)))):(a!==Vo&&(n=Error(c(423),{cause:a}),Gr(wt(n,t))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,a=wt(a,t),i=xu(e.stateNode,a,i),$o(e,i),mn!==4&&(mn=2)),!1;var r=Error(c(520),{cause:a});if(r=wt(r,t),ls===null?ls=[r]:ls.push(r),mn!==4&&(mn=2),n===null)return!0;a=wt(a,t),t=n;do{switch(t.tag){case 3:return t.flags|=65536,e=i&-i,t.lanes|=e,e=xu(t.stateNode,a,e),$o(t,e),!1;case 1:if(n=t.type,r=t.stateNode,(t.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||r!==null&&typeof r.componentDidCatch=="function"&&(Ya===null||!Ya.has(r))))return t.flags|=65536,i&=-i,t.lanes|=i,i=ah(i),ih(i,e,t,a),$o(t,i),!1;break;case 22:if(t.memoizedState!==null)return t.flags|=65536,!1}t=t.return}while(t!==null);return!1}var Eu=Error(c(461)),xn=!1;function An(e,n,t,a){n.child=e===null?od(n,null,t,a):mi(n,e.child,t,a)}function rh(e,n,t,a,i){t=t.render;var r=n.ref;if("ref"in a){var s={};for(var o in a)o!=="ref"&&(s[o]=a[o])}else s=a;return ui(n),a=su(e,n,t,s,r,i),o=lu(),e!==null&&!xn?(ou(e,n,i),da(e,n,i)):(ke&&o&&Fs(n),n.flags|=1,An(e,n,a,i),n.child)}function sh(e,n,t,a,i){if(e===null){var r=t.type;return typeof r=="function"&&!Uo(r)&&r.defaultProps===void 0&&t.compare===null?(n.tag=15,n.type=r,lh(e,n,r,a,i)):(e=Zs(t.type,null,a,n,n.mode,i),e.ref=n.ref,e.return=n,n.child=e)}if(r=e.child,!Ru(e,i)){var s=r.memoizedProps;if(t=t.compare,t=t!==null?t:Ur,t(s,a)&&e.ref===n.ref)return da(e,n,i)}return n.flags|=1,e=sa(r,a),e.ref=n.ref,e.return=n,n.child=e}function lh(e,n,t,a,i){if(e!==null){var r=e.memoizedProps;if(Ur(r,a)&&e.ref===n.ref)if(xn=!1,n.pendingProps=a=r,Ru(e,i))(e.flags&131072)!==0&&(xn=!0);else return n.lanes=e.lanes,da(e,n,i)}return Tu(e,n,t,a,i)}function oh(e,n,t,a){var i=a.children,r=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((n.flags&128)!==0){if(r=r!==null?r.baseLanes|t:t,e!==null){for(a=n.child=e.child,i=0;a!==null;)i=i|a.lanes|a.childLanes,a=a.sibling;a=i&~r}else a=0,n.child=null;return uh(e,n,r,t,a)}if((t&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&tl(n,r!==null?r.cachePool:null),r!==null?fd(n,r):nu(),dd(n);else return a=n.lanes=536870912,uh(e,n,r!==null?r.baseLanes|t:t,t,a)}else r!==null?(tl(n,r.cachePool),fd(n,r),Da(),n.memoizedState=null):(e!==null&&tl(n,null),nu(),Da());return An(e,n,i,t),n.child}function es(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function uh(e,n,t,a,i){var r=Zo();return r=r===null?null:{parent:_n._currentValue,pool:r},n.memoizedState={baseLanes:t,cachePool:r},e!==null&&tl(n,null),nu(),dd(n),e!==null&&oi(e,n,a,!0),n.childLanes=i,null}function yl(e,n){return n=wl({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function ch(e,n,t){return mi(n,e.child,null,t),e=yl(n,n.pendingProps),e.flags|=2,ut(n),n.memoizedState=null,e}function f1(e,n,t){var a=n.pendingProps,i=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(ke){if(a.mode==="hidden")return e=yl(n,a),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},es(null,e);if(au(n),(e=an)?(e=Dm(e,xt),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Na!==null?{id:Ht,overflow:Yt}:null,retryLane:536870912,hydrationErrors:null},t=Xf(e),t.return=n,n.child=t,Cn=n,an=null)):e=null,e===null)throw Aa(n);return n.lanes=536870912,null}return yl(n,a)}var r=e.memoizedState;if(r!==null){var s=r.dehydrated;if(au(n),i)if(n.flags&256)n.flags&=-257,n=ch(e,n,t);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(c(558));else if(xn||oi(e,n,t,!1),i=(t&e.childLanes)!==0,xn||i){if(La.current===null){if(a=nn,a!==null&&(s=Or(a,t),s!==0&&s!==r.retryLane))throw r.retryLane=s,ii(e,s),rt(a,e,s),Eu;Ul()}n=ch(e,n,t)}else e=r.treeContext,an=Tt(s.nextSibling),Cn=n,ke=!0,ka=null,xt=!1,e!==null&&Pf(n,e),n=yl(n,a),n.flags|=134221824;return n}return e=sa(e.child,{mode:a.mode,children:a.children}),e.ref=n.ref,n.child=e,e.return=n,e}function Zi(e,n){var t=n.ref;if(t===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(c(284));(e===null||e.ref!==t)&&(n.flags|=4194816)}}function Tu(e,n,t,a,i){return ui(n),t=su(e,n,t,a,void 0,i),a=lu(),e!==null&&!xn?(ou(e,n,i),da(e,n,i)):(ke&&a&&Fs(n),n.flags|=1,An(e,n,t,i),n.child)}function fh(e,n,t,a,i,r){return ui(n),n.updateQueue=null,t=md(n,a,t,i),hd(e),a=lu(),e!==null&&!xn?(ou(e,n,r),da(e,n,r)):(ke&&a&&Fs(n),n.flags|=1,An(e,n,t,r),n.child)}function dh(e,n,t,a,i){if(ui(n),n.stateNode===null){var r=Ui,s=t.contextType;typeof s=="object"&&s!==null&&(r=Dn(s)),r=new t(a,r),n.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=Su,n.stateNode=r,r._reactInternals=n,r=n.stateNode,r.props=a,r.state=n.memoizedState,r.refs={},Fo(n),s=t.contextType,r.context=typeof s=="object"&&s!==null?Dn(s):Ui,r.state=n.memoizedState,s=t.getDerivedStateFromProps,typeof s=="function"&&(_u(n,t,s,a),r.state=n.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(s=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),s!==r.state&&Su.enqueueReplaceState(r,r.state,null),Zr(n,a,r,i),Jr(),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308),a=!0}else if(e===null){r=n.stateNode;var o=n.memoizedProps,h=gi(t,o);r.props=h;var w=r.context,T=t.contextType;s=Ui,typeof T=="object"&&T!==null&&(s=Dn(T));var M=t.getDerivedStateFromProps;T=typeof M=="function"||typeof r.getSnapshotBeforeUpdate=="function",o=n.pendingProps!==o,T||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(o||w!==s)&&Wd(n,r,a,s),Ca=!1;var v=n.memoizedState;r.state=v,Zr(n,a,r,i),Jr(),w=n.memoizedState,o||v!==w||Ca?(typeof M=="function"&&(_u(n,t,M,a),w=n.memoizedState),(h=Ca||Fd(n,t,h,a,v,w,s))?(T||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount()),typeof r.componentDidMount=="function"&&(n.flags|=4194308)):(typeof r.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=a,n.memoizedState=w),r.props=a,r.state=w,r.context=s,a=h):(typeof r.componentDidMount=="function"&&(n.flags|=4194308),a=!1)}else{r=n.stateNode,Wo(e,n),s=n.memoizedProps,T=gi(t,s),r.props=T,M=n.pendingProps,v=r.context,w=t.contextType,h=Ui,typeof w=="object"&&w!==null&&(h=Dn(w)),o=t.getDerivedStateFromProps,(w=typeof o=="function"||typeof r.getSnapshotBeforeUpdate=="function")||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(s!==M||v!==h)&&Wd(n,r,a,h),Ca=!1,v=n.memoizedState,r.state=v,Zr(n,a,r,i),Jr();var E=n.memoizedState;s!==M||v!==E||Ca||e!==null&&e.dependencies!==null&&el(e.dependencies)?(typeof o=="function"&&(_u(n,t,o,a),E=n.memoizedState),(T=Ca||Fd(n,t,T,a,v,E,h)||e!==null&&e.dependencies!==null&&el(e.dependencies))?(w||typeof r.UNSAFE_componentWillUpdate!="function"&&typeof r.componentWillUpdate!="function"||(typeof r.componentWillUpdate=="function"&&r.componentWillUpdate(a,E,h),typeof r.UNSAFE_componentWillUpdate=="function"&&r.UNSAFE_componentWillUpdate(a,E,h)),typeof r.componentDidUpdate=="function"&&(n.flags|=4),typeof r.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof r.componentDidUpdate!="function"||s===e.memoizedProps&&v===e.memoizedState||(n.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&v===e.memoizedState||(n.flags|=1024),n.memoizedProps=a,n.memoizedState=E),r.props=a,r.state=E,r.context=h,a=T):(typeof r.componentDidUpdate!="function"||s===e.memoizedProps&&v===e.memoizedState||(n.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&v===e.memoizedState||(n.flags|=1024),a=!1)}return r=a,Zi(e,n),a=(n.flags&128)!==0,r||a?(r=n.stateNode,t=a&&typeof t.getDerivedStateFromError!="function"?null:r.render(),n.flags|=1,e!==null&&a?(n.child=mi(n,e.child,null,i),n.child=mi(n,null,t,i)):An(e,n,t,i),n.memoizedState=r.state,e=n.child):e=da(e,n,i),e}function hh(e,n,t,a){return si(),n.flags|=256,An(e,n,t,a),n.child}var Nu={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function ku(e){return{baseLanes:e,cachePool:td()}}function Au(e,n,t){return e=e!==null?e.childLanes&~t:0,n&&(e|=dt),e}function mh(e,n,t){var a=n.pendingProps,i=!1,r=(n.flags&128)!==0,s;if((s=r)||(s=e!==null&&e.memoizedState===null?!1:(Bn.current&2)!==0),s&&(i=!0,n.flags&=-129),s=(n.flags&32)!==0,n.flags&=-33,e===null){if(ke){if(i?ja(n):Da(),(e=an)?(e=Dm(e,xt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Na!==null?{id:Ht,overflow:Yt}:null,retryLane:536870912,hydrationErrors:null},t=Xf(e),t.return=n,n.child=t,Cn=n,an=null)):e=null,e===null)throw Aa(n);return kc(e)?n.lanes=32:n.lanes=536870912,null}return r=a.children,a=a.fallback,i?(Da(),i=n.mode,r=wl({mode:"hidden",children:r},i),a=ri(a,i,t,null),r.return=n,a.return=n,r.sibling=a,n.child=r,a=n.child,a.memoizedState=ku(t),a.childLanes=Au(e,s,t),n.memoizedState=Nu,es(null,a)):(ja(n),Ou(n,r))}var o=e.memoizedState;if(o!==null){var h=o.dehydrated;if(h!==null)return d1(e,n,r,s,a,h,o,t)}return i?(Da(),i=a.fallback,r=n.mode,o=e.child,h=o.sibling,a=sa(o,{mode:"hidden",children:a.children}),a.subtreeFlags=o.subtreeFlags&1206910976,h!==null?i=sa(h,i):(i=ri(i,r,t,null),i.flags|=2),i.return=n,a.return=n,a.sibling=i,n.child=a,es(null,a),a=n.child,i=e.child.memoizedState,i===null?i=ku(t):(r=i.cachePool,r!==null?(o=_n._currentValue,r=r.parent!==o?{parent:o,pool:o}:r):r=td(),i={baseLanes:i.baseLanes|t,cachePool:r}),a.memoizedState=i,a.childLanes=Au(e,s,t),n.memoizedState=Nu,es(e.child,a)):(ja(n),t=e.child,e=t.sibling,t=sa(t,{mode:"visible",children:a.children}),t.return=n,t.sibling=null,e!==null&&(s=n.deletions,s===null?(n.deletions=[e],n.flags|=16):s.push(e)),n.child=t,n.memoizedState=null,t)}function Ou(e,n){return n=wl({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function wl(e,n){return e=nt(22,e,null,n),e.lanes=0,e}function _l(e,n,t){return mi(n,e.child,null,t),e=Ou(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function d1(e,n,t,a,i,r,s,o){if(t)return n.flags&256?(ja(n),n.flags&=-257,_l(e,n,o)):n.memoizedState!==null?(Da(),n.child=e.child,n.flags|=128,null):(Da(),r=i.fallback,s=n.mode,i=wl({mode:"visible",children:i.children},s),r=ri(r,s,o,null),r.flags|=2,i.return=n,r.return=n,i.sibling=r,n.child=i,mi(n,e.child,null,o),i=n.child,i.memoizedState=ku(o),i.childLanes=Au(e,a,o),n.memoizedState=Nu,es(null,i));if(ja(n),kc(r)){if(a=r.nextSibling&&r.nextSibling.dataset,a)var h=a.dgst;return a=h,a!==""&&(i=Error(c(419)),i.stack="",i.digest=a,Gr({value:i,source:null,stack:null})),_l(e,n,o)}if(xn||oi(e,n,o,!1),a=(o&e.childLanes)!==0,xn||a){if(La.current!==null)return _l(e,n,o);if(a=nn,a!==null&&(i=Or(a,o),i!==0&&i!==s.retryLane))throw s.retryLane=i,ii(e,i),rt(a,e,i),Eu;return Nc(r)||Ul(),_l(e,n,o)}return Nc(r)?(n.flags|=192,n.child=e.child,null):(e=s.treeContext,an=Tt(r.nextSibling),Cn=n,ke=!0,ka=null,xt=!1,e!==null&&Pf(n,e),n=Ou(n,i.children),n.flags|=134221824,n)}function ph(e,n,t){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n),$s(e.return,n,t)}function gh(e){for(var n=null;e!==null;){var t=e.alternate;t!==null&&ol(t)===null&&(n=e),e=e.sibling}return n}function Sl(e,n,t,a,i,r){var s=e.memoizedState;s===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:a,tail:t,tailMode:i,treeForkCount:r}:(s.isBackwards=n,s.rendering=null,s.renderingStartTime=0,s.last=a,s.tail=t,s.tailMode=i,s.treeForkCount=r)}function Mu(e){var n=e.child;for(e.child=null;n!==null;){var t=n.sibling;n.sibling=e.child,e.child=n,n=t}}function Cu(e,n,t){var a=n.pendingProps,i=a.revealOrder,r=a.tail;a=a.children;var s=Bn.current;if(n.flags&128)return Pr(n,s),null;var o=(s&2)!==0;if(o?(s=s&1|2,n.flags|=128):s&=1,Pr(n,s),i==="backwards"&&e!==null?(Mu(e),An(e,n,a,t),Mu(e)):An(e,n,a,t),a=ke?Yr:0,!o&&e!==null&&(e.flags&128)!==0)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&ph(e,t,n);else if(e.tag===19)ph(e,t,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case"backwards":t=gh(n.child),t===null?(i=n.child,n.child=null):(i=t.sibling,t.sibling=null,Mu(n)),Sl(n,!0,i,null,r,a);break;case"unstable_legacy-backwards":for(t=null,i=n.child,n.child=null;i!==null;){if(e=i.alternate,e!==null&&ol(e)===null){n.child=i;break}e=i.sibling,i.sibling=t,t=i,i=e}Sl(n,!0,t,null,r,a);break;case"together":Sl(n,!1,null,null,void 0,a);break;case"independent":n.memoizedState=null;break;default:t=gh(n.child),t===null?(i=n.child,n.child=null):(i=t.sibling,t.sibling=null),Sl(n,!1,i,t,r,a)}return n.child}function bh(e,n,t){var a=n.pendingProps;return Oa(n,n.type,a.value),An(e,n,a.children,t),n.child}function da(e,n,t){if(e!==null&&(n.dependencies=e.dependencies),Ha|=n.lanes,(t&n.childLanes)===0)if(e!==null){if(oi(e,n,t,!1),(t&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(c(153));if(n.child!==null){for(e=n.child,t=sa(e,e.pendingProps),n.child=t,t.return=n;e.sibling!==null;)e=e.sibling,t=t.sibling=sa(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function Ru(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&el(e)))}function h1(e,n,t){switch(n.tag){case 3:$a(n,n.stateNode.containerInfo),Oa(n,_n,e.memoizedState.cache),si();break;case 27:case 5:Ni(n);break;case 4:$a(n,n.stateNode.containerInfo);break;case 10:Oa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,au(n),null;break;case 13:var a=n.memoizedState;if(a!==null){if(a.dehydrated!==null)return ja(n),n.flags|=128,null;a=oi(e,n,t,!1);var i=n.child.childLanes;return a||(t&i)!==0?mh(e,n,t):(ja(n),e=da(e,n,t),e!==null?e.sibling:null)}ja(n);break;case 19:if(n.flags&128)return Cu(e,n,t);if(i=(e.flags&128)!==0,a=(t&n.childLanes)!==0,a||(oi(e,n,t,!1),a=(t&n.childLanes)!==0),i){if(a)return Cu(e,n,t);n.flags|=128}if(i=n.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Pr(n,Bn.current),a)break;return null;case 22:return n.lanes=0,oh(e,n,t,n.pendingProps);case 24:Oa(n,_n,e.memoizedState.cache)}return da(e,n,t)}function vh(e,n,t){if(e!==null)if(e.memoizedProps!==n.pendingProps)xn=!0;else{if(!Ru(e,t)&&(n.flags&128)===0)return xn=!1,h1(e,n,t);xn=(e.flags&131072)!==0}else xn=!1,ke&&(n.flags&1048576)!==0&&Zf(n,Yr,n.index);switch(n.lanes=0,n.tag){case 16:e:{var a=n.pendingProps;if(e=di(n.elementType),n.type=e,typeof e=="function")Uo(e)?(a=gi(e,a),n.tag=1,n=dh(null,n,e,a,t)):(n.tag=0,n=Tu(null,n,e,a,t));else{if(e!=null){var i=e.$$typeof;if(i===G){n.tag=11,n=rh(null,n,e,a,t);break e}else if(i===Ae){n.tag=14,n=sh(null,n,e,a,t);break e}else if(i===on){n.tag=10,n.type=e,n=bh(null,n,t);break e}}throw n=Me(e)||e,Error(c(306,n,""))}}return n;case 0:return Tu(e,n,n.type,n.pendingProps,t);case 1:return a=n.type,i=gi(a,n.pendingProps),dh(e,n,a,i,t);case 3:e:{if($a(n,n.stateNode.containerInfo),e===null)throw Error(c(387));a=n.pendingProps;var r=n.memoizedState;i=r.element,Wo(e,n),Zr(n,a,null,t);var s=n.memoizedState;if(a=s.cache,Oa(n,_n,a),a!==r.cache&&Qo(n,[_n],t,!0),Jr(),a=s.element,r.isDehydrated)if(r={element:a,isDehydrated:!1,cache:s.cache},n.updateQueue.baseState=r,n.memoizedState=r,n.flags&256){n=hh(e,n,a,t);break e}else if(a!==i){i=wt(Error(c(424)),n),Gr(i),n=hh(e,n,a,t);break e}else for(e=n.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,an=Tt(e.firstChild),Cn=n,ke=!0,ka=null,xt=!0,t=od(n,null,a,t),n.child=t;t;)t.flags=t.flags&-3|134221824,t=t.sibling;else{if(si(),a===i){n=da(e,n,t);break e}An(e,n,a,t)}n=n.child}return n;case 26:return Zi(e,n),e===null?(t=Vm(n.type,null,n.pendingProps,null))?n.memoizedState=t:ke||(n.stateNode=Sm(n.type,n.pendingProps,Dt.current,n)):n.memoizedState=Vm(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return Ni(n),e===null&&ke&&(a=n.stateNode=Um(n.type,n.pendingProps,Dt.current),Cn=n,xt=!0,i=an,Ka(n.type)?(Ac=i,an=Tt(a.firstChild)):an=i),An(e,n,n.pendingProps.children,t),Zi(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&ke&&((i=a=an)&&(a=lb(a,n.type,n.pendingProps,xt),a!==null?(n.stateNode=a,Cn=n,an=Tt(a.firstChild),xt=!1,i=!0):i=!1),i||Aa(n)),Ni(n),i=n.type,r=n.pendingProps,s=e!==null?e.memoizedProps:null,a=r.children,yc(i,r)?a=null:s!==null&&yc(i,s)&&(n.flags|=32),n.memoizedState!==null&&(i=su(e,n,t1,null,null,t),hr._currentValue=i),Zi(e,n),An(e,n,a,t),n.child;case 6:return e===null&&ke&&((e=t=an)&&(t=ob(t,n.pendingProps,xt),t!==null?(n.stateNode=t,Cn=n,an=null,e=!0):e=!1),e||Aa(n)),null;case 13:return mh(e,n,t);case 4:return $a(n,n.stateNode.containerInfo),a=n.pendingProps,e===null?n.child=mi(n,null,a,t):An(e,n,a,t),n.child;case 11:return rh(e,n,n.type,n.pendingProps,t);case 7:return a=n.pendingProps,Zi(e,n),An(e,n,a,t),n.child;case 8:return An(e,n,n.pendingProps.children,t),n.child;case 12:return An(e,n,n.pendingProps.children,t),n.child;case 10:return bh(e,n,t);case 9:return i=n.type._context,a=n.pendingProps.children,ui(n),i=Dn(i),a=a(i),n.flags|=1,An(e,n,a,t),n.child;case 14:return sh(e,n,n.type,n.pendingProps,t);case 15:return lh(e,n,n.type,n.pendingProps,t);case 19:return Cu(e,n,t);case 31:return f1(e,n,t);case 22:return oh(e,n,t,n.pendingProps);case 24:return ui(n),a=Dn(_n),e===null?(i=Zo(),i===null&&(i=nn,r=Xo(),i.pooledCache=r,r.refCount++,r!==null&&(i.pooledCacheLanes|=t),i=r),n.memoizedState={parent:a,cache:i},Fo(n),Oa(n,_n,i)):((e.lanes&t)!==0&&(Wo(e,n),Zr(n,null,null,t),Jr()),i=e.memoizedState,r=n.memoizedState,i.parent!==a?(i={parent:a,cache:a},n.memoizedState=i,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=i),Oa(n,_n,a)):(a=r.cache,Oa(n,_n,a),a!==i.cache&&Qo(n,[_n],t,!0))),An(e,n,n.pendingProps.children,t),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=n.pendingProps,a.name!=null&&a.name!=="auto"?n.flags|=e===null?18882560:18874368:ke&&Fs(n),e!==null&&e.memoizedProps.name!==a.name?n.flags|=4194816:Zi(e,n),An(e,n,a.children,t),n.child;case 29:throw n.pendingProps}throw Error(c(156,n.tag))}function ha(e){e.flags|=4}function zu(e,n,t,a,i){var r;if((r=(e.mode&32)!==0)&&(r=t===null?Xm(n,a):Xm(n,a)&&(a.src!==t.src||a.srcSet!==t.srcSet)),r){if(e.flags|=16777216,(i&335544128)===i)if(e.stateNode.complete)e.flags|=8192;else if($h())e.flags|=8192;else throw hi=il,Po}else e.flags&=-16777217}function yh(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Jm(n))if($h())e.flags|=8192;else throw hi=il,Po}function xl(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?Ar():536870912,e.lanes|=n,er|=n)}function ns(e,n){if(!ke)switch(e.tailMode){case"visible":break;case"collapsed":for(var t=e.tail,a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null;break;default:for(n=e.tail,t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e.tail=null:t.sibling=null}}function rn(e){var n=e.alternate!==null&&e.alternate.child===e.child,t=0,a=0;if(n)for(var i=e.child;i!==null;)t|=i.lanes|i.childLanes,a|=i.subtreeFlags&1206910976,a|=i.flags&1206910976,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)t|=i.lanes|i.childLanes,a|=i.subtreeFlags,a|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=a,e.childLanes=t,n}function m1(e,n,t){var a=n.pendingProps;switch(Go(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return rn(n),null;case 1:return rn(n),null;case 3:return t=n.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ua(_n),Fn(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(e===null||e.child===null)&&(Gi(n)?ha(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Ko())),rn(n),null;case 26:var i=n.type,r=n.memoizedState;return e===null?(ha(n),r!==null?(rn(n),yh(n,r)):(rn(n),zu(n,i,null,a,t))):r?r!==e.memoizedState?(ha(n),rn(n),yh(n,r)):(rn(n),n.flags&=-16777217):(e=e.memoizedProps,e!==a&&ha(n),rn(n),zu(n,i,e,a,t)),null;case 27:if(kt(n),t=Dt.current,i=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==a&&ha(n);else{if(!a){if(n.stateNode===null)throw Error(c(166));return rn(n),n.subtreeFlags&=-33554433,null}e=gt.current,Gi(n)?Ff(n):(e=Um(i,a,t),n.stateNode=e,ha(n))}return rn(n),n.subtreeFlags&=-33554433,null;case 5:if(kt(n),i=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==a&&ha(n);else{if(!a){if(n.stateNode===null)throw Error(c(166));return rn(n),n.subtreeFlags&=-33554433,null}if(r=gt.current,Gi(n))Ff(n);else{var s=ds(Dt.current);switch(r){case 1:r=s.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:r=s.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":r=s.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":r=s.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":r=s.createElement("div"),r.innerHTML="<script><\/script>",r=r.removeChild(r.firstChild);break;case"select":r=typeof a.is=="string"?s.createElement("select",{is:a.is}):s.createElement("select"),a.multiple?r.multiple=!0:a.size&&(r.size=a.size);break;default:r=typeof a.is=="string"?s.createElement(i,{is:a.is}):s.createElement(i)}}r[kn]=n,r[D]=a;e:for(s=n.child;s!==null;){if(s.tag===5||s.tag===6)r.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===n)break e;for(;s.sibling===null;){if(s.return===null||s.return===n)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}n.stateNode=r;e:switch(Hn(r,i,a),i){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&ha(n)}}return rn(n),n.subtreeFlags&=-33554433,zu(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,t),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==a&&ha(n);else{if(typeof a!="string"&&n.stateNode===null)throw Error(c(166));if(e=Dt.current,Gi(n)){if(e=n.stateNode,t=n.memoizedProps,a=null,i=Cn,i!==null)switch(i.tag){case 27:case 5:a=i.memoizedProps}e[kn]=n,e=!!(e.nodeValue===t||a!==null&&a.suppressHydrationWarning===!0||vm(e.nodeValue,t)),e||Aa(n,!0)}else e=ds(e).createTextNode(a),e[kn]=n,n.stateNode=e}return rn(n),null;case 31:if(t=n.memoizedState,e===null||e.memoizedState!==null){if(a=Gi(n),t!==null){if(e===null){if(!a)throw Error(c(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(557));e[kn]=n}else si(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;rn(n),e=!1}else t=Ko(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=t),e=!0;if(!e)return n.flags&256?(ut(n),n):(ut(n),null);if((n.flags&128)!==0)throw Error(c(558))}return rn(n),null;case 13:if(a=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=Gi(n),a!==null&&a.dehydrated!==null){if(e===null){if(!i)throw Error(c(318));if(i=n.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(c(317));i[kn]=n}else si(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;rn(n),i=!1}else i=Ko(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return n.flags&256?(ut(n),n):(ut(n),null)}return ut(n),(n.flags&128)!==0?(n.lanes=t,n):(t=a!==null,e=e!==null&&e.memoizedState!==null,t&&(a=n.child,i=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(i=a.alternate.memoizedState.cachePool.pool),r=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(r=a.memoizedState.cachePool.pool),r!==i&&(a.flags|=2048)),t!==e&&t&&(n.child.flags|=8192),xl(n,n.updateQueue),rn(n),null);case 4:return Fn(),e===null&&mc(n.stateNode.containerInfo),n.flags|=67108864,rn(n),null;case 10:return ua(n.type),rn(n),null;case 19:if(iu(n),a=n.memoizedState,a===null)return rn(n),null;if(i=(n.flags&128)!==0,r=a.rendering,r===null)if(i)ns(a,!1);else{if(mn!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(r=ol(e),r!==null){for(n.flags|=128,ns(a,!1),e=r.updateQueue,n.updateQueue=e,xl(n,e),n.subtreeFlags=0,e=t,t=n.child;t!==null;)Qf(t,e),t=t.sibling;return Pr(n,Bn.current&1|2),ke&&la(n,a.treeForkCount),n.child}e=e.sibling}a.tail!==null&&Vn()>jl&&(n.flags|=128,i=!0,ns(a,!1),n.lanes=4194304)}else{if(!i)if(e=ol(r),e!==null){if(n.flags|=128,i=!0,e=e.updateQueue,n.updateQueue=e,xl(n,e),ns(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!r.alternate&&!ke)return rn(n),null}else 2*Vn()-a.renderingStartTime>jl&&t!==536870912&&(n.flags|=128,i=!0,ns(a,!1),n.lanes=4194304);a.isBackwards?(r.sibling=n.child,n.child=r):(e=a.last,e!==null?e.sibling=r:n.child=r,a.last=r)}if(a.tail!==null){e=a.tail;e:{for(t=e;t!==null;){if(t.alternate!==null){t=!1;break e}t=t.sibling}t=!0}return a.rendering=e,a.tail=e.sibling,a.renderingStartTime=Vn(),e.sibling=null,r=Bn.current,r=i?r&1|2:r&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!t||ke?Pr(n,r):(t=r,Fe(qn,n),Fe(Bn,t),Kn===null&&(Kn=n)),ke&&la(n,a.treeForkCount),e}return rn(n),null;case 22:case 23:return ut(n),tu(),a=n.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(n.flags|=8192):a&&(n.flags|=8192),a?(t&536870912)!==0&&(n.flags&128)===0&&(rn(n),n.subtreeFlags&6&&(n.flags|=8192)):rn(n),t=n.updateQueue,t!==null&&xl(n,t.retryQueue),t=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),a=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(a=n.memoizedState.cachePool.pool),a!==t&&(n.flags|=2048),e!==null&&Nn(fi),null;case 24:return t=null,e!==null&&(t=e.memoizedState.cache),n.memoizedState.cache!==t&&(n.flags|=2048),ua(_n),rn(n),null;case 25:return null;case 30:return n.flags|=33554432,rn(n),null}throw Error(c(156,n.tag))}function p1(e,n){switch(Go(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return ua(_n),Fn(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return kt(n),null;case 31:if(n.memoizedState!==null){if(ut(n),n.alternate===null)throw Error(c(340));si()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(ut(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(c(340));si()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return iu(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return Fn(),null;case 10:return ua(n.type),null;case 22:case 23:return ut(n),tu(),e!==null&&Nn(fi),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return ua(_n),null;case 25:return null;default:return null}}function wh(e,n){switch(Go(n),n.tag){case 3:ua(_n),Fn();break;case 26:case 27:case 5:kt(n);break;case 4:Fn();break;case 31:n.memoizedState!==null&&ut(n);break;case 13:ut(n);break;case 19:iu(n);break;case 10:ua(n.type);break;case 22:case 23:ut(n),tu(),e!==null&&Nn(fi);break;case 24:ua(_n)}}function ts(e,n){try{var t=n.updateQueue,a=t!==null?t.lastEffect:null;if(a!==null){var i=a.next;t=i;do{if((t.tag&e)===e){a=void 0;var r=t.create,s=t.inst;a=r(),s.destroy=a}t=t.next}while(t!==i)}}catch(o){Ze(n,n.return,o)}}function qa(e,n,t){try{var a=n.updateQueue,i=a!==null?a.lastEffect:null;if(i!==null){var r=i.next;a=r;do{if((a.tag&e)===e){var s=a.inst,o=s.destroy;if(o!==void 0){s.destroy=void 0,i=n;var h=t,w=o;try{w()}catch(T){Ze(i,h,T)}}}a=a.next}while(a!==r)}}catch(T){Ze(n,n.return,T)}}function _h(e){var n=e.updateQueue;if(n!==null){var t=e.stateNode;try{cd(n,t)}catch(a){Ze(e,e.return,a)}}}function Sh(e,n,t){t.props=gi(e.type,e.memoizedProps),t.state=e.memoizedState;try{t.componentWillUnmount()}catch(a){Ze(e,n,a)}}function Gt(e,n){try{var t=e.ref;if(t!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:var i=e.stateNode,r=ia(e.memoizedProps,i);(i.ref===null||i.ref.name!==r)&&(i.ref=Om(r)),a=i.ref;break;case 7:if(e.stateNode===null){var s=new mt(e);b(e.child,!1,rb,s,void 0,void 0),e.stateNode=s}a=e.stateNode;break;default:a=e.stateNode}typeof t=="function"?e.refCleanup=t(a):t.current=a}}catch(o){Ze(e,n,o)}}function Un(e,n){var t=e.ref,a=e.refCleanup;if(t!==null)if(typeof a=="function")try{a()}catch(i){Ze(e,n,i)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(i){Ze(e,n,i)}else t.current=null}function El(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var t=0;t<n.length;t++)jm(e.stateNode,n[t])}function xh(e){for(var n=e.return;n!==null&&(ju(n)&&jm(e.stateNode,n.stateNode),!Lu(n));)n=n.return}function as(e){for(var n=e.return;n!==null&&(ju(n)&&sb(e.stateNode,n.stateNode),!Lu(n));)n=n.return}function Lu(e){return e.tag===5||e.tag===3||e.tag===27}function ju(e){return e&&e.tag===7&&e.stateNode!==null}function Du(e){var n=e.type,t=e.memoizedProps,a=e.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":t.autoFocus&&a.focus();break e;case"img":t.src?a.src=t.src:t.srcSet&&(a.srcset=t.srcSet)}}catch(i){Ze(e,e.return,i)}}function qu(e,n,t){try{var a=e.stateNode;Y1(a,e.type,t,n),a[D]=n}catch(i){Ze(e,e.return,i)}}function Eh(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ka(e.type)||e.tag===4}function Bu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Eh(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ka(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Uu(e,n,t,a){var i=e.tag;if(i===5||i===6)i=e.stateNode,n?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(i,n):(n=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,n.appendChild(i),t=t._reactRootContainer,t!=null||n.onclick!==null||(n.onclick=Ut)),El(e,a),qe=!0;else if(i!==4&&(i===27&&(El(e,a),a=null,Ka(e.type)&&(t=e.stateNode,n=null)),e=e.child,e!==null))for(Uu(e,n,t,a),e=e.sibling;e!==null;)Uu(e,n,t,a),e=e.sibling}function Tl(e,n,t,a){var i=e.tag;if(i===5||i===6)i=e.stateNode,n?t.insertBefore(i,n):t.appendChild(i),El(e,a),qe=!0;else if(i!==4&&(i===27&&(El(e,a),a=null,Ka(e.type)&&(t=e.stateNode)),e=e.child,e!==null))for(Tl(e,n,t,a),e=e.sibling;e!==null;)Tl(e,n,t,a),e=e.sibling}function Th(e){var n=e.stateNode,t=e.memoizedProps;try{for(var a=e.type,i=n.attributes;i.length;)n.removeAttributeNode(i[0]);Hn(n,a,t),n[kn]=e,n[D]=t}catch(r){Ze(e,e.return,r)}}var Nl=!1,ct=null;function Nh(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Nl=!0)}var Vt=null;function kh(){var e=Vt;return Vt=null,e}var tt=0;function Pi(e,n,t,a,i){return tt=0,Ah(e.child,n,t,a,i)}function Ah(e,n,t,a,i){for(var r=!1;e!==null;){if(e.tag===5){var s=e.stateNode;if(a!==null){var o=Sc(s);a.push(o),o.view&&(r=!0)}else r||Sc(s).view&&(r=!0);Nl=!0,km(s,tt===0?n:n+"_"+tt,t),tt++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&i||Ah(e.child,n,t,a,i)&&(r=!0));e=e.sibling}return r}function Kt(e,n){for(;e!==null;)e.tag===5?Am(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||Kt(e.child,n)),e=e.sibling}function kl(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(kl(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(c(544));var t=n.name;n=ra(n.default,n.share),n!=="none"&&(Pi(e,t,n,null,!1)||Kt(e.child,!1))}e=e.sibling}}function Hu(e,n){if(e.tag===30){var t=e.stateNode,a=e.memoizedProps,i=ia(a,t),r=ra(a.default,t.paired?a.share:a.enter);r!=="none"?Pi(e,i,r,null,!1)?(kl(e),t.paired||n||ir(e,a.onEnter)):Kt(e.child,!1):kl(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Hu(e,n),e=e.sibling;else kl(e)}function Yu(e){if(ct!==null&&ct.size!==0){var n=ct;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.memoizedProps,a=t.name;if(a!=null&&a!=="auto"){var i=n.get(a);if(i!==void 0){var r=ra(t.default,t.share);if(r!=="none"&&(Pi(e,a,r,null,!1)?(r=e.stateNode,i.paired=r,r.paired=i,ir(e,t.onShare)):Kt(e.child,!1)),n.delete(a),n.size===0)break}}}Yu(e)}e=e.sibling}}}function Gu(e){if(e.tag===30){var n=e.memoizedProps,t=ia(n,e.stateNode),a=ct!==null?ct.get(t):void 0,i=ra(n.default,a!==void 0?n.share:n.exit);i!=="none"&&(Pi(e,t,i,null,!1)?a!==void 0?(i=e.stateNode,a.paired=i,i.paired=a,ct.delete(t),ir(e,n.onShare)):ir(e,n.onExit):Kt(e.child,!1)),ct!==null&&Yu(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Gu(e),e=e.sibling;else ct!==null&&Yu(e)}function Oh(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,t=ia(n,e.stateNode);n=ra(n.default,n.update),e.flags&=-5,n!=="none"&&Pi(e,t,n,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Oh(e);e=e.sibling}}function Vu(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.stateNode;n.paired!==null&&(n.paired=null,Kt(e.child,!1))}Vu(e)}e=e.sibling}}function Al(e){if(e.tag===30)e.stateNode.paired=null,Kt(e.child,!1),Vu(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Al(e),e=e.sibling;else Vu(e)}function Mh(e){for(e=e.child;e!==null;)e.tag===30?Kt(e.child,!1):(e.subtreeFlags&33554432)!==0&&Mh(e),e=e.sibling}function Ku(e,n,t,a,i,r,s){for(var o=!1;n!==null;){if(n.tag===5){var h=n.stateNode;if(r!==null&&tt<r.length){var w=r[tt],T=Sc(h);(w.view||T.view)&&(o=!0);var M;if(M=(e.flags&4)===0)if(T.clip)M=!0;else{M=w.rect;var v=T.rect;M=M.y!==v.y||M.x!==v.x||M.height!==v.height||M.width!==v.width}M&&(e.flags|=4),T.abs?T=!w.abs:(w=w.rect,T=T.rect,T=w.height!==T.height||w.width!==T.width),T&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&km(h,tt===0?t:t+"_"+tt,i),o&&(e.flags&4)!==0||(Vt===null&&(Vt=[]),Vt.push(h,tt===0?a:a+"_"+tt,n.memoizedProps)),tt++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&s?e.flags|=n.flags&32:Ku(e,n.child,t,a,i,r,s)&&(o=!0));n=n.sibling}return o}function Ch(e,n){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,a=e.stateNode,i=ia(t,a),r=ra(t.default,t.update),s;s=e.memoizedState,e.memoizedState=null,a=e;var o=e.child;tt=0,i=Ku(a,o,i,i,r,s,!1),(e.flags&4)!==0&&i&&ir(e,t.onUpdate)}else(e.subtreeFlags&33554432)!==0&&Ch(e);e=e.sibling}}var Rn=!1,Ie=!1,It=!1,Iu=!1,Rh=typeof WeakSet=="function"?WeakSet:Set,zn=null,Qt=!1,is=!1,Ol=!1,Qu=!1;function g1(e,n,t){if(e=e.containerInfo,bc=mr,e=Df(e),Ro(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var i=a.getSelection&&a.getSelection();if(i&&i.rangeCount!==0){a=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{a.nodeType,s.nodeType}catch{a=null;break e}var o=0,h=-1,w=-1,T=0,M=0,v=e,E=null;n:for(;;){for(var K;v!==a||r!==0&&v.nodeType!==3||(h=o+r),v!==s||i!==0&&v.nodeType!==3||(w=o+i),v.nodeType===3&&(o+=v.nodeValue.length),(K=v.firstChild)!==null;)E=v,v=K;for(;;){if(v===e)break n;if(E===a&&++T===r&&(h=o),E===s&&++M===i&&(w=o),(K=v.nextSibling)!==null)break;v=E,E=v.parentNode}v=K}a=h===-1||w===-1?null:{start:h,end:w}}else a=null}a=a||{start:0,end:0}}else a=null;for(vc={focusedElem:e,selectionRange:a},mr=!1,t=(t&335544064)===t,zn=n,n=t?9270:1024;zn!==null;){if(e=zn,t&&(a=e.deletions,a!==null))for(r=0;r<a.length;r++)t&&Gu(a[r]);if(e.alternate===null&&(e.flags&2)!==0)t&&Nh(e),Ml(t);else{if(e.tag===22){if(a=e.alternate,e.memoizedState!==null){a!==null&&a.memoizedState===null&&t&&Gu(a),Ml(t);continue}else if(a!==null&&a.memoizedState!==null){t&&Nh(e),Ml(t);continue}}a=e.child,(e.subtreeFlags&n)!==0&&a!==null?(a.return=e,zn=a):(t&&Oh(e),Ml(t))}}ct=null}function Ml(e){for(;zn!==null;){var n=zn,t=e,a=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((i&1024)!==0&&a!==null){t=void 0,i=a.memoizedProps,a=a.memoizedState;var r=n.stateNode;try{var s=gi(n.type,i);t=r.getSnapshotBeforeUpdate(s,a),r.__reactInternalSnapshotBeforeUpdate=t}catch(o){Ze(n,n.return,o)}}break;case 3:if((i&1024)!==0){if(a=n.stateNode.containerInfo,t=a.nodeType,t===9)Tc(a);else if(t===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":Tc(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:t&&a!==null&&(t=ia(a.memoizedProps,a.stateNode),i=n.memoizedProps,i=ra(i.default,i.update),i!=="none"&&Pi(a,t,i,a.memoizedState=[],!0));break;default:if((i&1024)!==0)throw Error(c(163))}if(a=n.sibling,a!==null){a.return=n.return,zn=a;break}zn=n.return}}function zh(e,n,t){var a=t.flags;switch(t.tag){case 0:case 11:case 15:Xt(e,t),a&4&&ts(5,t);break;case 1:if(Xt(e,t),a&4)if(e=t.stateNode,n===null)try{e.componentDidMount()}catch(s){Ze(t,t.return,s)}else{var i=gi(t.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(i,n,e.__reactInternalSnapshotBeforeUpdate)}catch(s){Ze(t,t.return,s)}}a&64&&_h(t),a&512&&Gt(t,t.return);break;case 3:if(Xt(e,t),a&64&&(e=t.updateQueue,e!==null)){if(n=null,t.child!==null)switch(t.child.tag){case 27:case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}try{cd(e,n)}catch(s){Ze(t,t.return,s)}}break;case 27:n===null&&a&4&&Th(t);case 26:case 5:Xt(e,t),n===null&&a&4&&Du(t),a&512&&Gt(t,t.return);break;case 12:Xt(e,t);break;case 31:Xt(e,t),a&4&&qh(e,t);break;case 13:Xt(e,t),a&4&&Bh(e,t),a&64&&(e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(t=A1.bind(null,t),ub(e,t))));break;case 22:if(a=t.memoizedState!==null||Rn,!a){var r=n!==null&&n.memoizedState!==null||Ie;n=Rn,i=Ie,Rn=a,(Ie=r)&&!i?(a=2,(t.subtreeFlags&8772)!==0&&(a|=1),zt(e,t,a)):Xt(e,t),Rn=n,Ie=i}break;case 30:Xt(e,t),a&512&&Gt(t,t.return);break;case 7:a&512&&Gt(t,t.return);default:Xt(e,t)}}function Xu(e,n){for(e=e.child;e!==null;)Lh(e,n),e=e.sibling}function Lh(e,n){switch(e.tag){case 5:case 26:try{var t=e.stateNode;if(n){var a=t.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var i=e.stateNode,r=e.memoizedProps.style,s=r!=null&&r.hasOwnProperty("display")?r.display:null;i.style.display=s==null||typeof s=="boolean"?"":(""+s).trim()}}catch(h){Ze(e,e.return,h)}Ju(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,qe=!0}catch(h){Ze(e,e.return,h)}break;case 18:try{var o=e.stateNode;n?Nm(o,!0):Nm(e.stateNode,!1)}catch(h){Ze(e,e.return,h)}break;case 22:case 23:e.memoizedState===null&&Xu(e,n);break;default:Xu(e,n)}}function Ju(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var t=e,a=n;switch(t.tag){case 4:Lh(t,a);break e;case 22:t.memoizedState===null&&Ju(t,a);break e;default:Ju(t,a)}}e=e.sibling}}function jh(e){var n=e.alternate;n!==null&&(e.alternate=null,jh(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&On(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var un=null,at=!1;function Ct(e,n,t){for(t=t.child;t!==null;)Dh(e,n,t),t=t.sibling}function Dh(e,n,t){if(De&&typeof De.onCommitFiberUnmount=="function")try{De.onCommitFiberUnmount(en,t)}catch{}switch(t.tag){case 26:Ie||Un(t,n),Ct(e,n,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&!Ie&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:Ie||Un(t,n),as(t);var a=un,i=at;Ka(t.type)&&(un=t.stateNode,at=!1),Ct(e,n,t),Hm(t.stateNode,t.type,t.memoizedProps),un=a,at=i;break;case 5:Ie||Un(t,n),as(t);case 6:if(t.tag===6&&as(t),a=un,i=at,un=null,Ct(e,n,t),un=a,at=i,un!==null)if(at)try{(un.nodeType===9?un.body:un.nodeName==="HTML"?un.ownerDocument.body:un).removeChild(t.stateNode),qe=!0}catch(r){Ze(t,n,r)}else try{un.removeChild(t.stateNode),qe=!0}catch(r){Ze(t,n,r)}break;case 18:un!==null&&(at?(e=un,Tm(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,t.stateNode),pr(e)):Tm(un,t.stateNode));break;case 4:a=un,i=at,un=t.stateNode.containerInfo,at=!0,Ct(e,n,t),un=a,at=i;break;case 0:case 11:case 14:case 15:qa(2,t,n),Ie||qa(4,t,n),Ct(e,n,t);break;case 1:Ie||(Un(t,n),a=t.stateNode,typeof a.componentWillUnmount=="function"&&Sh(t,n,a)),Ct(e,n,t);break;case 21:Ct(e,n,t);break;case 22:Ie=(a=Ie)||t.memoizedState!==null,Ct(e,n,t),Ie=a;break;case 30:Un(t,n),Ct(e,n,t);break;case 7:Ie||Un(t,n),Ct(e,n,t);break;default:Ct(e,n,t)}}function qh(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{pr(e)}catch(t){Ze(n,n.return,t)}}}function Bh(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{pr(e)}catch(t){Ze(n,n.return,t)}}function b1(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new Rh),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new Rh),n;default:throw Error(c(435,e.tag))}}function Cl(e,n){var t=b1(e);n.forEach(function(a){if(!t.has(a)){t.add(a);var i=O1.bind(null,e,a);a.then(i,i)}})}function Xn(e,n,t){var a=n.deletions;if(a!==null)for(var i=0;i<a.length;i++){var r=a[i],s=e,o=n,h=o;e:for(;h!==null;){switch(h.tag){case 27:if(Ka(h.type)){un=h.stateNode,at=!1;break e}break;case 5:un=h.stateNode,at=!1;break e;case 3:case 4:un=h.stateNode.containerInfo,at=!0;break e}h=h.return}if(un===null)throw Error(c(160));Dh(s,o,r),un=null,at=!1,s=r.alternate,s!==null&&(s.return=null),r.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Uh(n,e,t),n=n.sibling}var Rt=null;function Uh(e,n,t){var a=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(i&4&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(var r=0;r<a.length;r++){var s=a[r];s.ref.impl=s.nextImpl}Xn(n,e,t),Jn(e),i&4&&(qa(3,e,e.return),ts(3,e),qa(5,e,e.return));break;case 1:Xn(n,e,t),Jn(e),i&512&&(Ie||a===null||Un(a,a.return)),i&64&&Rn&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(t=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=t===null?n:t.concat(n))));break;case 26:if(r=Rt,Xn(n,e,t),Jn(e),i&512&&(Ie||a===null||Un(a,a.return)),i&4)if(i=a!==null?a.memoizedState:null,t=e.memoizedState,a===null)if(t===null)if(e.stateNode===null)if(Rn)e.stateNode=Sm(e.type,e.memoizedProps,n.containerInfo,e);else{e:{n=e.type,t=e.memoizedProps,i=r.ownerDocument||r;n:switch(n){case"title":a=i.getElementsByTagName("title")[0],(!a||a[et]||a[kn]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=i.createElement(n),i.head.insertBefore(a,i.querySelector("head > title"))),Hn(a,n,t),a[kn]=e,yn(a),n=a;break e;case"link":if(r=Qm("link","href",i).get(n+(t.href||""))){for(s=0;s<r.length;s++)if(a=r[s],a.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&a.getAttribute("rel")===(t.rel==null?null:t.rel)&&a.getAttribute("title")===(t.title==null?null:t.title)&&a.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){r.splice(s,1);break n}}a=i.createElement(n),Hn(a,n,t),i.head.appendChild(a);break;case"meta":if(r=Qm("meta","content",i).get(n+(t.content||""))){for(s=0;s<r.length;s++)if(a=r[s],a.getAttribute("content")===(t.content==null?null:""+t.content)&&a.getAttribute("name")===(t.name==null?null:t.name)&&a.getAttribute("property")===(t.property==null?null:t.property)&&a.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&a.getAttribute("charset")===(t.charSet==null?null:t.charSet)){r.splice(s,1);break n}}a=i.createElement(n),Hn(a,n,t),i.head.appendChild(a);break;default:throw Error(c(468,n))}a[kn]=e,yn(a),n=a}e.stateNode=n}else Rn||Rc(r,e.type,e.stateNode);else e.stateNode=Im(r,t,e.memoizedProps);else i!==t?(i===null?(n=a.stateNode,n===null||Ie||n.parentNode.removeChild(n)):i.count--,t===null?Rn||Rc(r,e.type,e.stateNode):Im(r,t,e.memoizedProps)):t===null&&e.stateNode!==null&&qu(e,e.memoizedProps,a.memoizedProps);break;case 27:Xn(n,e,t),Jn(e),i&512&&(Ie||a===null||Un(a,a.return)),a!==null&&i&4&&qu(e,e.memoizedProps,a.memoizedProps);break;case 5:if(r=It,It=!1,Xn(n,e,t),It=r,Jn(e),i&512&&(Ie||a===null||Un(a,a.return)),e.flags&32){n=e.stateNode;try{Ri(n,""),qe=!0}catch(T){Ze(e,e.return,T)}}i&4&&e.stateNode!=null&&(n=e.memoizedProps,qu(e,n,a!==null?a.memoizedProps:n)),i&1024&&(Iu=!0);break;case 6:if(Xn(n,e,t),Jn(e),i&4){if(e.stateNode===null)throw Error(c(162));n=e.memoizedProps,t=e.stateNode;try{t.nodeValue=n,qe=!0}catch(T){Ze(e,e.return,T)}}break;case 3:if(qe=!1,Ql=null,r=Rt,Rt=hs(n.containerInfo),Xn(n,e,t),Rt=r,Jn(e),i&4&&a!==null&&a.memoizedState.isDehydrated)try{pr(n.containerInfo)}catch(T){Ze(e,e.return,T)}Iu&&(Iu=!1,Hh(e)),qe=!1;break;case 4:i=It,It=Rn,a=wn(),r=Rt,Rt=hs(e.stateNode.containerInfo),Xn(n,e,t),Jn(e),Rt=r,qe&&is&&(Ol=!0),qe=a,It=i;break;case 12:Xn(n,e,t),Jn(e);break;case 31:Xn(n,e,t),Jn(e),i&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Cl(e,n)));break;case 13:Xn(n,e,t),Jn(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Ll=Vn()),i&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Cl(e,n)));break;case 22:r=e.memoizedState!==null,s=a!==null&&a.memoizedState!==null;var o=Rn,h=Ie,w=It;Rn=o||r,It=w||r,Ie=h||s,Xn(n,e,t),Ie=h,It=w,Rn=o,Jn(e),i&8192&&(n=e.stateNode,n._visibility=r?n._visibility&-2:n._visibility|1,!r||a===null||s||Rn||Ie||(n=s||Ie,t=Rn,a=Ie,Rn=r||Rn,Ie=n,Ba(e,2),Rn=t,Ie=a),!r&&It||Xu(e,r)),i&4&&(n=e.updateQueue,n!==null&&(t=n.retryQueue,t!==null&&(n.retryQueue=null,Cl(e,t))));break;case 19:Xn(n,e,t),Jn(e),i&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Cl(e,n)));break;case 30:i&512&&(Ie||a===null||Un(a,a.return)),i=wn(),r=is,s=(t&335544064)===t,o=e.memoizedProps,is=s&&ra(o.default,o.update)!=="none",Xn(n,e,t),Jn(e),s&&a!==null&&qe&&(e.flags|=4),is=r,qe=i;break;case 21:break;case 7:i&512&&(Ie||a===null||Un(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=e);default:Xn(n,e,t),Jn(e)}}function Jn(e){var n=e.flags;if(n&2){try{for(var t,a=e.return;a!==null;){if(Eh(a)){t=a;break}a=a.return}a=null;for(var i=e.return;i!==null;){if(ju(i)){var r=i.stateNode;a===null?a=[r]:a.push(r)}if(Lu(i))break;i=i.return}var s=a;if(t==null)throw Error(c(160));switch(t.tag){case 27:var o=t.stateNode,h=Bu(e);Tl(e,h,o,s);break;case 5:var w=t.stateNode;t.flags&32&&(Ri(w,""),t.flags&=-33);var T=Bu(e);Tl(e,T,w,s);break;case 3:case 4:var M=t.stateNode.containerInfo,v=Bu(e);Uu(e,v,M,s);break;default:throw Error(c(161))}}catch(E){Ze(e,e.return,E)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function Hh(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;Hh(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,mr=!0,n.reset(),mr=!1),e=e.sibling}}function Fi(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Yh(n,e),n=n.sibling;else Ch(n)}function Yh(e,n){var t=e.alternate;if(t===null)Hu(e,!1);else switch(e.tag){case 3:if(Qu=Qt=!1,kh(),Fi(n,e),!Qt&&!Ol){if(e=Vt,e!==null)for(var a=0;a<e.length;a+=3){t=e[a];var i=e[a+1];Am(t,e[a+2]),t=t.ownerDocument.documentElement,t!==null&&t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+i+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Qu=!0}Vt=null;break;case 5:Fi(n,e);break;case 4:a=Qt,Qt=!1,Fi(n,e),Qt&&(Ol=!0),Qt=a;break;case 22:e.memoizedState===null&&(t.memoizedState!==null?Hu(e,!1):Fi(n,e));break;case 30:a=Qt,i=kh(),Qt=!1,Fi(n,e),Qt&&(e.flags|=4);var r=e.memoizedProps,s=e.stateNode;n=ia(r,s),s=ia(t.memoizedProps,s);var o=ra(r.default,r.update);o==="none"?n=!1:(r=t.memoizedState,t.memoizedState=null,t=e.child,tt=0,n=Ku(e,t,n,s,o,r,!0),tt!==(r===null?0:r.length)&&(e.flags|=32)),(e.flags&4)!==0&&n?(ir(e,e.memoizedProps.onUpdate),Vt=i):i!==null&&(i.push.apply(i,Vt),Vt=i),Qt=(e.flags&32)!==0?!0:a;break;default:Fi(n,e)}}function Xt(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)zh(e,n.alternate,n),n=n.sibling}function Ba(e,n){for(e=e.child;e!==null;){var t=e,a=n;switch(t.tag){case 0:case 11:case 14:case 15:qa(4,t,t.return),Ba(t,a);break;case 1:Un(t,t.return);var i=t.stateNode;typeof i.componentWillUnmount=="function"&&Sh(t,t.return,i),Ba(t,a);break;case 27:(a&2)!==0&&Hm(t.stateNode,t.type,t.memoizedProps);case 5:Un(t,t.return),t.tag!==5&&t.tag!==27||as(t),Ba(t,a);break;case 6:as(t);break;case 26:Un(t,t.return),i=t.stateNode,t.memoizedState!==null||i===null||Ie||i.parentNode.removeChild(i),Ba(t,a);break;case 22:t.memoizedState===null&&Ba(t,a);break;case 30:Un(t,t.return),Ba(t,a);break;case 7:Un(t,t.return);default:Ba(t,a)}e=e.sibling}}function zt(e,n,t){for(t=(n.subtreeFlags&8772)!==0?t:t&-2,n=n.child;n!==null;){var a=n.alternate,i=e,r=n,s=r.flags,o=(t&1)!==0;switch(r.tag){case 0:case 11:case 15:zt(i,r,t),ts(4,r);break;case 1:if(zt(i,r,t),a=r,i=a.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(T){Ze(a,a.return,T)}if(a=r,i=a.updateQueue,i!==null){var h=a.stateNode;try{var w=i.shared.hiddenCallbacks;if(w!==null)for(i.shared.hiddenCallbacks=null,i=0;i<w.length;i++)ud(w[i],h)}catch(T){Ze(a,a.return,T)}}o&&s&64&&_h(r),Gt(r,r.return);break;case 27:(t&2)!==0&&Th(r);case 5:r.tag!==5&&r.tag!==27||xh(r),zt(i,r,t),o&&a===null&&s&4&&Du(r),Gt(r,r.return);break;case 6:xh(r);break;case 26:h=r.stateNode,r.memoizedState!==null||h===null||Rn||Rc(hs(h.ownerDocument),r.type,h),zt(i,r,t),o&&a===null&&s&4&&Du(r),Gt(r,r.return);break;case 12:zt(i,r,t);break;case 31:zt(i,r,t),o&&s&4&&qh(i,r);break;case 13:zt(i,r,t),o&&s&4&&Bh(i,r);break;case 22:r.memoizedState===null&&zt(i,r,t),Gt(r,r.return);break;case 30:zt(i,r,t),Gt(r,r.return);break;case 7:Gt(r,r.return);default:zt(i,r,t)}n=n.sibling}}function Zu(e,n){var t=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==t&&(e!=null&&e.refCount++,t!=null&&Vr(t))}function Pu(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Vr(e))}function Et(e,n,t,a){var i=(t&335544064)===t;if(n.subtreeFlags&(i?10262:10256))for(n=n.child;n!==null;)Gh(e,n,t,a),n=n.sibling;else i&&Mh(n)}function Gh(e,n,t,a){var i=(t&335544064)===t;i&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Al(n);var r=n.flags;switch(n.tag){case 0:case 11:case 15:Et(e,n,t,a),r&2048&&ts(9,n);break;case 1:Et(e,n,t,a);break;case 3:Et(e,n,t,a),i&&Qu&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),r&2048&&(r=null,n.alternate!==null&&(r=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==r&&(n.refCount++,r!=null&&Vr(r)));break;case 12:if(r&2048){Et(e,n,t,a),r=n.stateNode;try{var s=n.memoizedProps,o=s.id,h=s.onPostCommit;typeof h=="function"&&h(o,n.alternate===null?"mount":"update",r.passiveEffectDuration,-0)}catch(w){Ze(n,n.return,w)}}else Et(e,n,t,a);break;case 31:Et(e,n,t,a);break;case 13:Et(e,n,t,a);break;case 23:break;case 22:s=n.stateNode,o=n.alternate,n.memoizedState!==null?(i&&o!==null&&o.memoizedState===null&&Al(o),s._visibility&2?Et(e,n,t,a):rs(e,n)):(i&&o!==null&&o.memoizedState!==null&&Al(n),s._visibility&2?Et(e,n,t,a):(s._visibility|=2,Wi(e,n,t,a,(n.subtreeFlags&10256)!==0||!1))),r&2048&&Zu(o,n);break;case 24:Et(e,n,t,a),r&2048&&Pu(n.alternate,n);break;case 30:i&&(r=n.alternate,r!==null&&(Kt(r.child,!0),Kt(n.child,!0))),Et(e,n,t,a);break;default:Et(e,n,t,a)}}function Wi(e,n,t,a,i){for(i=i&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var r=e,s=n,o=t,h=a,w=s.flags;switch(s.tag){case 0:case 11:case 15:Wi(r,s,o,h,i),ts(8,s);break;case 23:break;case 22:var T=s.stateNode;s.memoizedState!==null?T._visibility&2?Wi(r,s,o,h,i):rs(r,s):(T._visibility|=2,Wi(r,s,o,h,i)),i&&w&2048&&Zu(s.alternate,s);break;case 24:Wi(r,s,o,h,i),i&&w&2048&&Pu(s.alternate,s);break;default:Wi(r,s,o,h,i)}n=n.sibling}}function rs(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var t=e,a=n,i=a.flags;switch(a.tag){case 22:rs(t,a),i&2048&&Zu(a.alternate,a);break;case 24:rs(t,a),i&2048&&Pu(a.alternate,a);break;default:rs(t,a)}n=n.sibling}}var bi=8192;function vi(e,n,t){if(e.subtreeFlags&bi)for(e=e.child;e!==null;)Vh(e,n,t),e=e.sibling}function Vh(e,n,t){switch(e.tag){case 26:vi(e,n,t),e.flags&bi&&(e.memoizedState!==null?xb(t,Rt,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&Pm(t,e)));break;case 5:vi(e,n,t),e.flags&bi&&(e=e.stateNode,(n&335544128)===n&&Pm(t,e));break;case 3:case 4:var a=Rt;Rt=hs(e.stateNode.containerInfo),vi(e,n,t),Rt=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=bi,bi=16777216,vi(e,n,t),bi=a):vi(e,n,t));break;case 30:if((e.flags&bi)!==0&&(a=e.memoizedProps.name,a!=null&&a!=="auto")){var i=e.stateNode;i.paired=null,ct===null&&(ct=new Map),ct.set(a,i)}vi(e,n,t);break;default:vi(e,n,t)}}function Kh(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function ss(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var t=0;t<n.length;t++){var a=n[t];zn=a,Qh(a,e)}Kh(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Ih(e),e=e.sibling}function Ih(e){switch(e.tag){case 0:case 11:case 15:ss(e),e.flags&2048&&qa(9,e,e.return);break;case 3:ss(e);break;case 12:ss(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Rl(e)):ss(e);break;default:ss(e)}}function Rl(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var t=0;t<n.length;t++){var a=n[t];zn=a,Qh(a,e)}Kh(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:qa(8,n,n.return),Rl(n);break;case 22:t=n.stateNode,t._visibility&2&&(t._visibility&=-3,Rl(n));break;default:Rl(n)}e=e.sibling}}function Qh(e,n){for(;zn!==null;){var t=zn;switch(t.tag){case 0:case 11:case 15:qa(8,t,n);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var a=t.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Vr(t.memoizedState.cache)}if(a=t.child,a!==null)a.return=t,zn=a;else e:for(t=e;zn!==null;){a=zn;var i=a.sibling,r=a.return;if(jh(a),a===t){zn=null;break e}if(i!==null){i.return=r,zn=i;break e}zn=r}}}var v1={getCacheForType:function(e){var n=Dn(_n),t=n.data.get(e);return t===void 0&&(t=e(),n.data.set(e,t)),t},cacheSignal:function(){return Dn(_n).controller.signal}},y1=typeof WeakMap=="function"?WeakMap:Map,Ve=0,nn=null,Ce=null,ze=0,Je=0,ft=null,Ua=!1,$i=!1,Fu=!1,ma=0,mn=0,Ha=0,yi=0,zl=0,dt=0,er=0,ls=null,it=null,Wu=!1,Ll=0,Xh=0,jl=1/0,Dl=null,Ya=null,cn=0,Lt=null,wi=null,Jt=0,$u=0,ec=null,Jh=null,nr=null,tr=null,ar=null,os=0,ql=null;function ht(){return(Ve&2)!==0&&ze!==0?ze&-ze:ee.T!==null?cc():Cs()}function Zh(){if(dt===0)if((ze&536870912)===0||ke){var e=ya;ya<<=1,(ya&3932160)===0&&(ya=262144),dt=e}else dt=536870912;return e=qn.current,e!==null&&(e.flags|=32),dt}function ir(e,n){if(n!=null){var t=e.stateNode,a=t.ref;a===null&&(a=t.ref=Om(ia(e.memoizedProps,t))),tr===null&&(tr=[]),tr.push(n.bind(null,a))}}function rt(e,n,t){(e===nn&&(Je===2||Je===9)||e.cancelPendingCommit!==null)&&(rr(e,0),Ga(e,ze,dt,!1)),ni(e,t),((Ve&2)===0||e!==nn)&&(e===nn&&((Ve&2)===0&&(yi|=t),mn===4&&Ga(e,ze,dt,!1)),Zt(e))}function Ph(e,n,t){if((Ve&6)!==0)throw Error(c(327));var a=!t&&(n&127)===0&&(n&e.expiredLanes)===0||ei(e,n),i=a?S1(e,n):tc(e,n,!0),r=a;do{if(i===0){$i&&!a&&Ga(e,n,0,!1);break}else{if(t=e.current.alternate,r&&!w1(t)){i=tc(e,n,!1),r=!1;continue}if(i===2){if(r=n,e.errorRecoveryDisabledLanes&r)var s=0;else s=e.pendingLanes&-536870913,s=s!==0?s:s&536870912?536870912:0;if(s!==0){n=s;e:{var o=e;i=ls;var h=o.current.memoizedState.isDehydrated;if(h&&(rr(o,s).flags|=256),s=tc(o,s,!1),s!==2&&s!==6){if(Fu&&!h){o.errorRecoveryDisabledLanes|=r,yi|=r,i=4;break e}r=it,it=i,r!==null&&(it===null?it=r:it.push.apply(it,r))}i=s}if(r=!1,i!==2)continue}}if(i===1){rr(e,0),Ga(e,n,0,!0);break}e:{switch(a=e,r=i,r){case 0:case 1:throw Error(c(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Ga(a,n,dt,!Ua);break e;case 2:it=null;break;case 3:case 5:break;default:throw Error(c(329))}if((n&62914560)===n&&(i=Ll+300-Vn(),10<i)){if(Ga(a,n,dt,!Ua),_a(a,0,!0)!==0)break e;Jt=n,a.timeoutHandle=_c(Fh.bind(null,a,t,it,Dl,Wu,n,dt,yi,er,Ua,r,"Throttled",-0,0),i);break e}Fh(a,t,it,Dl,Wu,n,dt,yi,er,Ua,r,null,-0,0)}}break}while(!0);Zt(e)}function Fh(e,n,t,a,i,r,s,o,h,w,T,M,v,E){e.timeoutHandle=-1;var K=n.subtreeFlags,ne=(r&335544064)===r;if(M=null,(ne||K&8192||(K&16785408)===16785408)&&(M={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ut},ct=null,Vh(n,r,M),ne&&(K=M,ne=e.containerInfo,ne=(ne.nodeType===9?ne:ne.ownerDocument).__reactViewTransition,ne!=null&&(K.count++,K.waitingForViewTransition=!0,K=gs.bind(K),ne.finished.then(K,K))),K=(r&62914560)===r?Ll-Vn():(r&4194048)===r?Xh-Vn():0,K=Eb(M,K),K!==null)){Jt=r,e.cancelPendingCommit=K(rm.bind(null,e,n,r,t,a,i,s,o,h,w,T,M,null,v,E)),Ga(e,r,s,!w);return}rm(e,n,r,t,a,i,s,o,h,w,T,M)}function w1(e){for(var n=e;;){var t=n.tag;if((t===0||t===11||t===15)&&n.flags&16384&&(t=n.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var a=0;a<t.length;a++){var i=t[a],r=i.getSnapshot;i=i.value;try{if(!ot(r(),i))return!1}catch{return!1}}if(t=n.child,n.subtreeFlags&16384&&t!==null)t.return=n,n=t;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ga(e,n,t,a){n=Os(e,n),n&=~zl,n&=~yi,e.suspendedLanes|=n,e.pingedLanes&=~n,a&&(e.warmLanes|=n),a=e.expirationTimes;for(var i=n;0<i;){var r=31-V(i),s=1<<r;a[r]=-1,i&=~s}t!==0&&Ms(e,t,n)}function Bl(){return(Ve&6)===0?(us(0),!1):!0}function nc(){if(Ce!==null){if(Je===0)var e=Ce.return;else e=Ce,oa=li=null,uu(e),Ii=null,Qr=0,e=Ce;for(;e!==null;)wh(e.alternate,e),e=e.return;Ce=null}}function rr(e,n){var t=e.timeoutHandle;return t!==-1&&(e.timeoutHandle=-1,K1(t)),t=e.cancelPendingCommit,t!==null&&(e.cancelPendingCommit=null,t()),Jt=0,nc(),nn=e,Ce=t=sa(e.current,null),ze=n,Je=0,ft=null,Ua=!1,$i=ei(e,n),Fu=!1,er=dt=zl=yi=Ha=mn=0,it=ls=null,Wu=!1,ma=Os(e,n),Qs(),t}function Wh(e,n){Se=null,ee.H=bl,n===Ki||n===al?(n=rd(),Je=3):n===Po?(n=rd(),Je=4):Je=n===Eu?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ft=n,Ce===null&&(mn=1,vl(e,wt(n,e.current)))}function $h(){var e=qn.current;return e===null?!0:(ze&4194048)===ze?Kn===null:(ze&62914560)===ze||(ze&536870912)!==0?e===Kn:!1}function em(){var e=ee.H;return ee.H=bl,e===null?bl:e}function nm(){var e=ee.A;return ee.A=v1,e}function Ul(){mn=4,Ua||(ze&4194048)!==ze&&qn.current!==null||($i=!0),(Ha&134217727)===0&&(yi&134217727)===0||nn===null||Ga(nn,ze,dt,!1)}function tc(e,n,t){var a=Ve;Ve|=2;var i=em(),r=nm();(nn!==e||ze!==n)&&(Dl=null,rr(e,n)),n=!1;var s=mn;e:do try{if(Je!==0&&Ce!==null){var o=Ce,h=ft;switch(Je){case 8:nc(),s=6;break e;case 3:case 2:case 9:case 6:qn.current===null&&(n=!0);var w=Je;if(Je=0,ft=null,sr(e,o,h,w),t&&$i){s=0;break e}break;default:w=Je,Je=0,ft=null,sr(e,o,h,w)}}_1(),s=mn;break}catch(T){Wh(e,T)}while(!0);return n&&e.shellSuspendCounter++,oa=li=null,Ve=a,ee.H=i,ee.A=r,Ce===null&&(nn=null,ze=0,Qs()),s}function _1(){for(;Ce!==null;)tm(Ce)}function S1(e,n){var t=Ve;Ve|=2;var a=em(),i=nm();nn!==e||ze!==n?(Dl=null,jl=Vn()+500,rr(e,n)):$i=ei(e,n);e:do try{if(Je!==0&&Ce!==null){n=Ce;var r=ft;n:switch(Je){case 1:Je=0,ft=null,sr(e,n,r,1);break;case 2:case 9:if(ad(r)){Je=0,ft=null,am(n);break}n=function(){Je!==2&&Je!==9||nn!==e||(Je=7),Zt(e)},r.then(n,n);break e;case 3:Je=7;break e;case 4:Je=5;break e;case 7:ad(r)?(Je=0,ft=null,am(n)):(Je=0,ft=null,sr(e,n,r,7));break;case 5:var s=null;switch(Ce.tag){case 26:s=Ce.memoizedState;case 5:case 27:var o=Ce;if(s?Jm(s):o.stateNode.complete){Je=0,ft=null;var h=o.sibling;if(h!==null)Ce=h;else{var w=o.return;w!==null?(Ce=w,Hl(w)):Ce=null}break n}}Je=0,ft=null,sr(e,n,r,5);break;case 6:Je=0,ft=null,sr(e,n,r,6);break;case 8:nc(),mn=6;break e;default:throw Error(c(462))}}x1();break}catch(T){Wh(e,T)}while(!0);return oa=li=null,ee.H=a,ee.A=i,Ve=t,Ce!==null?0:(nn=null,ze=0,Qs(),mn)}function x1(){for(;Ce!==null&&!po();)tm(Ce)}function tm(e){var n=vh(e.alternate,e,ma);e.memoizedProps=e.pendingProps,n===null?Hl(e):Ce=n}function am(e){var n=e,t=n.alternate;switch(n.tag){case 15:case 0:n=fh(t,n,n.pendingProps,n.type,void 0,ze);break;case 11:n=fh(t,n,n.pendingProps,n.type.render,n.ref,ze);break;case 5:uu(n);var a=n;a===Cn&&(ke?(Ws(a),a.tag===5&&a.stateNode!=null&&(an=a.stateNode)):(Ws(a),ke=!0));default:wh(t,n),n=Ce=Qf(n,ma),n=vh(t,n,ma)}e.memoizedProps=e.pendingProps,n===null?Hl(e):Ce=n}function sr(e,n,t,a){oa=li=null,uu(n),Ii=null,Qr=0;var i=n.return;try{if(c1(e,i,n,t,ze)){mn=1,vl(e,wt(t,e.current)),Ce=null;return}}catch(r){if(i!==null)throw Ce=i,r;mn=1,vl(e,wt(t,e.current)),Ce=null;return}n.flags&32768?(ke||a===1?e=!0:$i||(ze&536870912)!==0?e=!1:(Ua=e=!0,(a===2||a===9||a===3||a===6)&&(a=qn.current,a!==null&&a.tag===13&&(a.flags|=16384))),im(n,e)):Hl(n)}function Hl(e){var n=e;do{if((n.flags&32768)!==0){im(n,Ua);return}e=n.return;var t=m1(n.alternate,n,ma);if(t!==null){Ce=t;return}if(n=n.sibling,n!==null){Ce=n;return}Ce=n=e}while(n!==null);mn===0&&(mn=5)}function im(e,n){do{var t=p1(e.alternate,e);if(t!==null){t.flags&=32767,Ce=t;return}if(t=e.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!n&&(e=e.sibling,e!==null)){Ce=e;return}Ce=e=t}while(e!==null);mn=6,Ce=null}function rm(e,n,t,a,i,r,s,o,h,w,T,M){e.cancelPendingCommit=null;do Yl();while(cn!==0);if((Ve&6)!==0)throw Error(c(327));if(n!==null){if(n===e.current)throw Error(c(177));e===nn&&(Ce=nn=null,ze=0),wi=n,Lt=e,Jt=t,ec=i,Jh=a,E1(e,n,t,s,o,h,M)}}function E1(e,n,t,a,i,r,s){var o=n.lanes|n.childLanes;if($u=o,o|=qo,bo(e,t,o,a,i,r),tr=null,(t&335544064)===t?(ar=Wg(e),a=10262):(ar=null,a=10256),(n.subtreeFlags&a)!==0||(n.flags&a)!==0?(e.callbackNode=null,e.callbackPriority=0,M1(At,function(){return sc(),null})):(e.callbackNode=null,e.callbackPriority=0),Nl=!1,a=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||a){a=ee.T,ee.T=null,i=ue.p,ue.p=2,r=Ve,Ve|=4;try{g1(e,n,t)}finally{Ve=r,ue.p=i,ee.T=a}}cn=1,Nl?nr=P1(s,e.containerInfo,ar,ac,ic,N1,rc,sc,T1):(ac(),ic(),rc())}function T1(e){if(cn!==0){var n=Lt.onRecoverableError;n(e,{componentStack:null})}}function N1(){cn===3&&(cn=0,Yh(wi,Lt),cn=4)}function ac(){if(cn===1){cn=0;var e=Lt,n=wi,t=Jt,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=ee.T,ee.T=null;var i=ue.p;ue.p=2;var r=Ve;Ve|=4;try{is=Ol=!1,Uh(n,e,t),t=vc;var s=Df(e.containerInfo),o=t.focusedElem,h=t.selectionRange;if(s!==o&&o&&o.ownerDocument&&jf(o.ownerDocument.documentElement,o)){if(h!==null&&Ro(o)){var w=h.start,T=h.end;if(T===void 0&&(T=w),"selectionStart"in o)o.selectionStart=w,o.selectionEnd=Math.min(T,o.value.length);else{var M=o.ownerDocument||document,v=M&&M.defaultView||window;if(v.getSelection){var E=v.getSelection(),K=o.textContent.length,ne=Math.min(h.start,K),xe=h.end===void 0?ne:Math.min(h.end,K);!E.extend&&ne>xe&&(s=xe,xe=ne,ne=s);var y=Lf(o,ne),p=Lf(o,xe);if(y&&p&&(E.rangeCount!==1||E.anchorNode!==y.node||E.anchorOffset!==y.offset||E.focusNode!==p.node||E.focusOffset!==p.offset)){var S=M.createRange();S.setStart(y.node,y.offset),E.removeAllRanges(),ne>xe?(E.addRange(S),E.extend(p.node,p.offset)):(S.setEnd(p.node,p.offset),E.addRange(S))}}}}for(M=[],E=o;E=E.parentNode;)E.nodeType===1&&M.push({element:E,left:E.scrollLeft,top:E.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<M.length;o++){var O=M[o];O.element.scrollLeft=O.left,O.element.scrollTop=O.top}}mr=!!bc,vc=bc=null}finally{Ve=r,ue.p=i,ee.T=a}}e.current=n,cn=2}}function ic(){if(cn===2){cn=0;var e=Lt,n=wi,t=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||t){t=ee.T,ee.T=null;var a=ue.p;ue.p=2;var i=Ve;Ve|=4;try{zh(e,n.alternate,n)}finally{Ve=i,ue.p=a,ee.T=t}}cn=3}}function rc(){if(cn===4||cn===3){cn=0;var e=nr;nr=null,Nr();var n=Lt,t=wi,a=Jt,i=Jh,r=(a&335544064)===a?10262:10256;if((t.subtreeFlags&r)!==0||(t.flags&r)!==0?cn=5:(cn=0,wi=Lt=null,sm(n,n.pendingLanes)),r=n.pendingLanes,r===0&&(Ya=null),Mr(a),t=t.stateNode,De&&typeof De.onCommitFiberRoot=="function")try{De.onCommitFiberRoot(en,t,void 0,(t.current.flags&128)===128)}catch{}if(i!==null){t=ee.T,r=ue.p,ue.p=2,ee.T=null;try{for(var s=n.onRecoverableError,o=0;o<i.length;o++){var h=i[o];s(h.value,{componentStack:h.stack})}}finally{ee.T=t,ue.p=r}}if(i=tr,s=ar,ar=null,i!==null&&(tr=null,s===null&&(s=[]),e!==null))for(h=0;h<i.length;h++)t=(0,i[h])(s),t!==void 0&&e.finished.finally(t);(Jt&3)!==0&&Yl(),Zt(n),r=n.pendingLanes,(a&261930)!==0&&(r&42)!==0?n===ql?os++:(os=0,ql=n):(os=0,ql=null),us(0)}}function sm(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,Vr(n)))}function Yl(){return nr!==null&&(nr.skipTransition(),nr=null),ac(),ic(),rc(),sc()}function sc(){if(cn!==5)return!1;var e=Lt,n=$u;$u=0;var t=Mr(Jt),a=ee.T,i=ue.p;try{ue.p=32>t?32:t,ee.T=null,t=ec,ec=null;var r=Lt,s=Jt;if(cn=0,wi=Lt=null,Jt=0,(Ve&6)!==0)throw Error(c(331));var o=Ve;if(Ve|=4,Ih(r.current),Gh(r,r.current,s,t),Ve=o,us(0,!1),De&&typeof De.onPostCommitFiberRoot=="function")try{De.onPostCommitFiberRoot(en,r)}catch{}return!0}finally{ue.p=i,ee.T=a,sm(e,n)}}function lm(e,n,t){n=wt(t,n),n=xu(e.stateNode,n,2),e=za(e,n,2),e!==null&&(ni(e,2),Zt(e))}function Ze(e,n,t){if(e.tag===3)lm(e,e,t);else for(;n!==null;){if(n.tag===3){lm(n,e,t);break}else if(n.tag===1){var a=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(Ya===null||!Ya.has(a))){e=wt(t,e),t=ah(2),a=za(n,t,2),a!==null&&(ih(t,a,n,e),ni(a,2),Zt(a));break}}n=n.return}}function lc(e,n,t){var a=e.pingCache;if(a===null){a=e.pingCache=new y1;var i=new Set;a.set(n,i)}else i=a.get(n),i===void 0&&(i=new Set,a.set(n,i));i.has(t)||(Fu=!0,i.add(t),e=k1.bind(null,e,n,t),n.then(e,e))}function k1(e,n,t){var a=e.pingCache;a!==null&&a.delete(n),e.pingedLanes|=e.suspendedLanes&t,e.warmLanes&=~t,nn===e&&(ze&t)===t&&((mn===4||mn===3&&(ze&62914560)===ze&&300>Vn()-Ll)&&(Ve&2)===0?rr(e,0):zl|=t,er===ze&&(er=0)),Zt(e)}function om(e,n){n===0&&(n=Ar()),e=ii(e,n),e!==null&&(ni(e,n),Zt(e))}function A1(e){var n=e.memoizedState,t=0;n!==null&&(t=n.retryLane),om(e,t)}function O1(e,n){var t=0;switch(e.tag){case 31:case 13:var a=e.stateNode,i=e.memoizedState;i!==null&&(t=i.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(c(314))}a!==null&&a.delete(n),om(e,t)}function M1(e,n){return Er(e,n)}var lr=null,or=null,oc=!1,Gl=!1,uc=!1,Va=0;function Zt(e){e!==or&&e.next===null&&(or===null?lr=or=e:or=or.next=e),Gl=!0,oc||(oc=!0,R1())}function us(e,n){if(!uc&&Gl){uc=!0;do for(var t=!1,a=lr;a!==null;){if(e!==0){var i=a.pendingLanes;if(i===0)var r=0;else{var s=a.suspendedLanes,o=a.pingedLanes;r=(1<<31-V(42|e)+1)-1,r&=i&~(s&~o),r=r&201326741?r&201326741|1:r?r|2:0}r!==0&&(t=!0,dm(a,r))}else r=ze,r=_a(a,a===nn?r:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(r&3)===0||ei(a,r)||(t=!0,dm(a,r));a=a.next}while(t);uc=!1}}function C1(){um()}function um(){Gl=oc=!1;var e=0;Va!==0&&V1()&&(e=Va);for(var n=Vn(),t=null,a=lr;a!==null;){var i=a.next,r=cm(a,n);r===0?(a.next=null,t===null?lr=i:t.next=i,i===null&&(or=t)):(t=a,(e!==0||(r&3)!==0)&&(Gl=!0)),a=i}cn!==0&&cn!==5||us(e),Va!==0&&(Va=0)}function cm(e,n){for(var t=e.suspendedLanes,a=e.pingedLanes,i=e.expirationTimes,r=e.pendingLanes&-62914561;0<r;){var s=31-V(r),o=1<<s,h=i[s];h===-1?((o&t)===0||(o&a)!==0)&&(i[s]=go(o,n)):h<=n&&(e.expiredLanes|=o),r&=~o}if(n=nn,t=ze,t=_a(e,e===n?t:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,t===0||e===n&&(Je===2||Je===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&Tr(a),e.callbackNode=null,e.callbackPriority=0;if((t&3)===0||ei(e,t)){if(n=t&-t,n===e.callbackPriority)return n;switch(a!==null&&Tr(a),Mr(t)){case 2:case 8:t=kr;break;case 32:t=At;break;case 268435456:t=C;break;default:t=At}return a=fm.bind(null,e),t=Er(t,a),e.callbackPriority=n,e.callbackNode=t,n}return a!==null&&a!==null&&Tr(a),e.callbackPriority=2,e.callbackNode=null,2}function fm(e,n){if(cn!==0&&cn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var t=e.callbackNode;if(Yl()&&e.callbackNode!==t)return null;var a=ze;return a=_a(e,e===nn?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(Ph(e,a,n),cm(e,Vn()),e.callbackNode!=null&&e.callbackNode===t?fm.bind(null,e):null)}function dm(e,n){if(Yl())return null;Ph(e,n,!0)}function R1(){I1(function(){(Ve&6)!==0?Er(As,C1):um()})}function cc(){if(Va===0){var e=ci;e===0&&(e=Bt,Bt<<=1,(Bt&261888)===0&&(Bt=256)),Va=e}return Va}function hm(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Bs(e)}function z1(e,n,t,a,i){if(n==="submit"&&t&&t.stateNode===i){var r=hm((i[D]||null).action),s=a.submitter;s&&(n=(n=s[D]||null)?hm(n.formAction):s.getAttribute("formAction"),n!==null&&(r=n,s=null));var o=new Gs("action","action",null,a,i);e.push({event:o,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(Va!==0){var h=new FormData(i,s);vu(t,{pending:!0,data:h,method:i.method,action:r},null,h)}}else typeof r=="function"&&(o.preventDefault(),h=new FormData(i,s),vu(t,{pending:!0,data:h,method:i.method,action:r},r,h))},currentTarget:i}]})}}for(var fc=0;fc<Do.length;fc++){var dc=Do[fc],L1=dc.toLowerCase(),j1=dc[0].toUpperCase()+dc.slice(1);Mt(L1,"on"+j1)}Mt(Uf,"onAnimationEnd"),Mt(Hf,"onAnimationIteration"),Mt(Yf,"onAnimationStart"),Mt("dblclick","onDoubleClick"),Mt("focusin","onFocus"),Mt("focusout","onBlur"),Mt(Kg,"onTransitionRun"),Mt(Ig,"onTransitionStart"),Mt(Qg,"onTransitionCancel"),Mt(Gf,"onTransitionEnd"),na("onMouseEnter",["mouseout","mouseover"]),na("onMouseLeave",["mouseout","mouseover"]),na("onPointerEnter",["pointerout","pointerover"]),na("onPointerLeave",["pointerout","pointerover"]),bt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),bt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),bt("onBeforeInput",["compositionend","keypress","textInput","paste"]),bt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),bt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),bt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var cs="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),D1=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(cs));function mm(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var a=e[t],i=a.event;a=a.listeners;e:{var r=void 0;if(n)for(var s=a.length-1;0<=s;s--){var o=a[s],h=o.instance,w=o.currentTarget;if(o=o.listener,h!==r&&i.isPropagationStopped())break e;r=o,i.currentTarget=w;try{r(i)}catch(T){Is(T)}i.currentTarget=null,r=h}else for(s=0;s<a.length;s++){if(o=a[s],h=o.instance,w=o.currentTarget,o=o.listener,h!==r&&i.isPropagationStopped())break e;r=o,i.currentTarget=w;try{r(i)}catch(T){Is(T)}i.currentTarget=null,r=h}}}}function Re(e,n){var t=n[Oe];t===void 0&&(t=n[Oe]=new Set);var a=e+"__bubble";t.has(a)||(pm(n,e,2,!1),t.add(a))}function hc(e,n,t){var a=0;n&&(a|=4),pm(t,e,a,n)}var Vl="_reactListening"+Math.random().toString(36).slice(2);function mc(e){if(!e[Vl]){e[Vl]=!0,Ls.forEach(function(t){t!=="selectionchange"&&(D1.has(t)||hc(t,!1,e),hc(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Vl]||(n[Vl]=!0,hc("selectionchange",!1,n))}}function pm(e,n,t,a){switch(ip(n)){case 2:var i=Ab;break;case 8:i=Ob;break;default:i=Lc}t=i.bind(null,n,t,e),i=void 0,!So||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(i=!0),a?i!==void 0?e.addEventListener(n,t,{capture:!0,passive:i}):e.addEventListener(n,t,!0):i!==void 0?e.addEventListener(n,t,{passive:i}):e.addEventListener(n,t,!1)}function pc(e,n,t,a,i){var r=a;if((n&1)===0&&(n&2)===0&&a!==null)e:for(;;){if(a===null)return;var s=a.tag;if(s===3||s===4){var o=a.stateNode.containerInfo;if(o===i)break;if(s===4)for(s=a.return;s!==null;){var h=s.tag;if((h===3||h===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;o!==null;){if(s=Mn(o),s===null)return;if(h=s.tag,h===5||h===6||h===26||h===27){a=r=s;continue e}o=o.parentNode}}a=a.return}pf(function(){var w=r,T=wo(t),M=[];e:{var v=Vf.get(e);if(v!==void 0){var E=Gs,K=e;switch(e){case"keypress":if(Hs(t)===0)break e;case"keydown":case"keyup":E=wg;break;case"focusin":K="focus",E=No;break;case"focusout":K="blur",E=No;break;case"beforeblur":case"afterblur":E=No;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":E=vf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":E=og;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":E=Tg;break;case Uf:case Hf:case Yf:E=fg;break;case Gf:E=kg;break;case"scroll":case"scrollend":E=sg;break;case"wheel":E=Og;break;case"copy":case"cut":case"paste":E=hg;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":E=wf;break;case"submit":E=xg;break;case"toggle":case"beforetoggle":E=Cg}var ne=(n&4)!==0,xe=!ne&&(e==="scroll"||e==="scrollend"),y=ne?v!==null?v+"Capture":null:v;ne=[];for(var p=w,S;p!==null;){var O=p;if(S=O.stateNode,O=O.tag,O!==5&&O!==26&&O!==27||S===null||y===null||(O=Rr(p,y),O!=null&&ne.push(fs(p,O,S))),xe)break;p=p.return}0<ne.length&&(v=new E(v,K,null,t,T),M.push({event:v,listeners:ne}))}}if((n&7)===0){e:{if(E=e==="mouseover"||e==="pointerover",v=e==="mouseout"||e==="pointerout",E&&t!==yo&&(K=t.relatedTarget||t.fromElement)&&(Mn(K)||K[te]))break e;(v||E)&&(K=T.window===T?T:(E=T.ownerDocument)?E.defaultView||E.parentWindow:window,v?(E=t.relatedTarget||t.toElement,v=w,E=E?Mn(E):null,E!==null&&(xe=A(E),ne=E.tag,E!==xe||ne!==5&&ne!==27&&ne!==6)&&(E=null)):(v=null,E=w),v!==E&&(ne=vf,O="onMouseLeave",y="onMouseEnter",p="mouse",(e==="pointerout"||e==="pointerover")&&(ne=wf,O="onPointerLeave",y="onPointerEnter",p="pointer"),xe=v==null?K:xa(v),S=E==null?K:xa(E),K=new ne(O,p+"leave",v,t,T),K.target=xe,K.relatedTarget=S,O=null,Mn(T)===w&&(ne=new ne(y,p+"enter",E,t,T),ne.target=S,ne.relatedTarget=xe,O=ne),xe=O,ne=v&&E?je(v,E,q1):null,v!==null&&gm(M,K,v,ne,!1),E!==null&&xe!==null&&gm(M,xe,E,ne,!0)))}e:{if(v=w?xa(w):window,E=v.nodeName&&v.nodeName.toLowerCase(),E==="select"||E==="input"&&v.type==="file")var F=Af;else if(Nf(v))if(Of)F=Yg;else{F=Ug;var Le=Bg}else E=v.nodeName,!E||E.toLowerCase()!=="input"||v.type!=="checkbox"&&v.type!=="radio"?w&&vo(w.elementType)&&(F=Af):F=Hg;if(F&&(F=F(e,w))){kf(M,F,t,T);break e}Le&&Le(e,v,w)}switch(Le=w?xa(w):window,e){case"focusin":(Nf(Le)||Le.contentEditable==="true")&&(Di=Le,zo=w,Hr=null);break;case"focusout":Hr=zo=Di=null;break;case"mousedown":Lo=!0;break;case"contextmenu":case"mouseup":case"dragend":Lo=!1,qf(M,t,T);break;case"selectionchange":if(Vg)break;case"keydown":case"keyup":qf(M,t,T)}var se;if(Ao)e:{switch(e){case"compositionstart":var ce="onCompositionStart";break e;case"compositionend":ce="onCompositionEnd";break e;case"compositionupdate":ce="onCompositionUpdate";break e}ce=void 0}else ji?Ef(e,t)&&(ce="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(ce="onCompositionStart");ce&&(_f&&t.locale!=="ko"&&(ji||ce!=="onCompositionStart"?ce==="onCompositionEnd"&&ji&&(se=gf()):(Ea=T,xo="value"in Ea?Ea.value:Ea.textContent,ji=!0)),Le=Kl(w,ce),0<Le.length&&(ce=new yf(ce,e,null,t,T),M.push({event:ce,listeners:Le}),se?ce.data=se:(se=Tf(t),se!==null&&(ce.data=se)))),(se=zg?Lg(e,t):jg(e,t))&&(ce=Kl(w,"onBeforeInput"),0<ce.length&&(Le=new yf("onBeforeInput","beforeinput",null,t,T),M.push({event:Le,listeners:ce}),Le.data=se)),z1(M,e,w,t,T)}mm(M,n)})}function fs(e,n,t){return{instance:e,listener:n,currentTarget:t}}function Kl(e,n){for(var t=n+"Capture",a=[];e!==null;){var i=e,r=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||r===null||(i=Rr(e,t),i!=null&&a.unshift(fs(e,i,r)),i=Rr(e,n),i!=null&&a.push(fs(e,i,r))),e.tag===3)return a;e=e.return}return[]}function q1(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function gm(e,n,t,a,i){for(var r=n._reactName,s=[];t!==null&&t!==a;){var o=t,h=o.alternate,w=o.stateNode;if(o=o.tag,h!==null&&h===a)break;o!==5&&o!==26&&o!==27||w===null||(h=w,i?(w=Rr(t,r),w!=null&&s.unshift(fs(t,w,h))):i||(w=Rr(t,r),w!=null&&s.push(fs(t,w,h)))),t=t.return}s.length!==0&&e.push({event:n,listeners:s})}var B1=/\r\n?/g,U1=/\u0000|\uFFFD/g;function bm(e){return(typeof e=="string"?e:""+e).replace(B1,`
`).replace(U1,"")}function vm(e,n){return n=bm(n),bm(e)===n}function Pe(e,n,t,a,i,r){switch(t){case"children":if(typeof a=="string")n==="body"||n==="textarea"&&a===""||Ri(e,a);else if(typeof a=="number"||typeof a=="bigint")n!=="body"&&Ri(e,""+a);else return;break;case"className":ta(e,"class",a);break;case"tabIndex":ta(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":ta(e,t,a);break;case"style":hf(e,a,r);return;case"data":if(n!=="object"){ta(e,"data",a);break}case"src":case"href":if(a===""&&(n!=="a"||t!=="href")){e.removeAttribute(t);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(t);break}a=Bs(a),e.setAttribute(t,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof r=="function"&&(t==="formAction"?(n!=="input"&&Pe(e,n,"name",i.name,i,null),Pe(e,n,"formEncType",i.formEncType,i,null),Pe(e,n,"formMethod",i.formMethod,i,null),Pe(e,n,"formTarget",i.formTarget,i,null)):(Pe(e,n,"encType",i.encType,i,null),Pe(e,n,"method",i.method,i,null),Pe(e,n,"target",i.target,i,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(t);break}a=Bs(a),e.setAttribute(t,a);break;case"onClick":a!=null&&(e.onclick=Ut);return;case"onScroll":a!=null&&Re("scroll",e);return;case"onScrollEnd":a!=null&&Re("scrollend",e);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(c(61));if(t=a.__html,t!=null){if(i.children!=null)throw Error(c(60));r?.__html!==t&&(e.innerHTML=t)}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}t=Bs(a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,a):e.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,""):e.removeAttribute(t);break;case"capture":case"download":a===!0?e.setAttribute(t,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,a):e.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(t,a):e.removeAttribute(t);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(t):e.setAttribute(t,a);break;case"popover":Re("beforetoggle",e),Re("toggle",e),Ye(e,"popover",a);break;case"xlinkActuate":Ln(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":Ln(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":Ln(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":Ln(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":Ln(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":Ln(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":Ln(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":Ln(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":Ln(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Ye(e,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")t=ig.get(t)||t,Ye(e,t,a);else return}qe=!0}function gc(e,n,t,a,i,r){switch(t){case"style":hf(e,a,r);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(c(61));if(t=a.__html,t!=null){if(i.children!=null)throw Error(c(60));r?.__html!==t&&(e.innerHTML=t)}}break;case"children":if(typeof a=="string")Ri(e,a);else if(typeof a=="number"||typeof a=="bigint")Ri(e,""+a);else return;break;case"onScroll":a!=null&&Re("scroll",e);return;case"onScrollEnd":a!=null&&Re("scrollend",e);return;case"onClick":a!=null&&(e.onclick=Ut);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!js.hasOwnProperty(t))e:{if(t[0]==="o"&&t[1]==="n"&&(i=t.endsWith("Capture"),r=t.slice(2,i?t.length-7:void 0),n=e[D]||null,n=n!=null?n[t]:null,typeof n=="function"&&e.removeEventListener(r,n,i),typeof a=="function")){typeof n!="function"&&n!==null&&(t in e?e[t]=null:e.hasAttribute(t)&&e.removeAttribute(t)),e.addEventListener(r,a,i);break e}qe=!0,t in e?e[t]=a:a===!0?e.setAttribute(t,""):Ye(e,t,a)}return}qe=!0}function Hn(e,n,t){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Re("error",e),Re("load",e);var a=!1,i=!1,r;for(r in t)if(t.hasOwnProperty(r)){var s=t[r];if(s!=null)switch(r){case"src":a=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(c(137,n));default:Pe(e,n,r,s,t,null)}}i&&Pe(e,n,"srcSet",t.srcSet,t,null),a&&Pe(e,n,"src",t.src,t,null);return;case"input":Re("invalid",e);var o=r=s=i=null,h=null,w=null;for(a in t)if(t.hasOwnProperty(a)){var T=t[a];if(T!=null)switch(a){case"name":i=T;break;case"type":s=T;break;case"checked":h=T;break;case"defaultChecked":w=T;break;case"value":r=T;break;case"defaultValue":o=T;break;case"children":case"dangerouslySetInnerHTML":if(T!=null)throw Error(c(137,n));break;default:Pe(e,n,a,T,t,null)}}qs(e,r,o,h,w,s,i,!1);return;case"select":Re("invalid",e),a=s=r=null;for(i in t)if(t.hasOwnProperty(i)&&(o=t[i],o!=null))switch(i){case"value":r=o;break;case"defaultValue":s=o;break;case"multiple":a=o;default:Pe(e,n,i,o,t,null)}n=r,t=s,e.multiple=!!a,n!=null?Ci(e,!!a,n,!1):t!=null&&Ci(e,!!a,t,!0);return;case"textarea":Re("invalid",e),r=i=a=null;for(s in t)if(t.hasOwnProperty(s)&&(o=t[s],o!=null))switch(s){case"value":a=o;break;case"defaultValue":i=o;break;case"children":r=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(c(91));break;default:Pe(e,n,s,o,t,null)}ff(e,a,i,r);return;case"option":for(h in t)t.hasOwnProperty(h)&&(a=t[h],a!=null)&&(h==="selected"?e.selected=a&&typeof a!="function"&&typeof a!="symbol":Pe(e,n,h,a,t,null));return;case"dialog":Re("beforetoggle",e),Re("toggle",e),Re("cancel",e),Re("close",e);break;case"iframe":case"object":Re("load",e);break;case"video":case"audio":for(a=0;a<cs.length;a++)Re(cs[a],e);break;case"image":Re("error",e),Re("load",e);break;case"details":Re("toggle",e);break;case"embed":case"source":case"link":Re("error",e),Re("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(w in t)if(t.hasOwnProperty(w)&&(a=t[w],a!=null))switch(w){case"children":case"dangerouslySetInnerHTML":throw Error(c(137,n));default:Pe(e,n,w,a,t,null)}return;default:if(vo(n)){for(T in t)t.hasOwnProperty(T)&&(a=t[T],a!==void 0&&gc(e,n,T,a,t,void 0));return}}for(o in t)t.hasOwnProperty(o)&&(a=t[o],a!=null&&Pe(e,n,o,a,t,null))}var H1={};function Y1(e,n,t,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,r=null,s=null,o=null,h=null,w=null,T=null;for(E in t){var M=t[E];if(t.hasOwnProperty(E)&&M!=null)switch(E){case"checked":break;case"value":break;case"defaultValue":h=M;default:a.hasOwnProperty(E)||Pe(e,n,E,null,a,M)}}for(var v in a){var E=a[v];if(M=t[v],a.hasOwnProperty(v)&&(E!=null||M!=null))switch(v){case"type":E!==M&&(qe=!0),r=E;break;case"name":E!==M&&(qe=!0),i=E;break;case"checked":E!==M&&(qe=!0),w=E;break;case"defaultChecked":E!==M&&(qe=!0),T=E;break;case"value":E!==M&&(qe=!0),s=E;break;case"defaultValue":E!==M&&(qe=!0),o=E;break;case"children":case"dangerouslySetInnerHTML":if(E!=null)throw Error(c(137,n));break;default:E!==M&&Pe(e,n,v,E,a,M)}}lt(e,s,o,h,w,T,r,i);return;case"select":E=s=o=v=null;for(r in t)if(h=t[r],t.hasOwnProperty(r)&&h!=null)switch(r){case"value":break;case"multiple":E=h;default:a.hasOwnProperty(r)||Pe(e,n,r,null,a,h)}for(i in a)if(r=a[i],h=t[i],a.hasOwnProperty(i)&&(r!=null||h!=null))switch(i){case"value":r!==h&&(qe=!0),v=r;break;case"defaultValue":r!==h&&(qe=!0),o=r;break;case"multiple":r!==h&&(qe=!0),s=r;default:r!==h&&Pe(e,n,i,r,a,h)}n=o,t=s,a=E,v!=null?Ci(e,!!t,v,!1):!!a!=!!t&&(n!=null?Ci(e,!!t,n,!0):Ci(e,!!t,t?[]:"",!1));return;case"textarea":E=v=null;for(o in t)if(i=t[o],t.hasOwnProperty(o)&&i!=null&&!a.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:Pe(e,n,o,null,a,i)}for(s in a)if(i=a[s],r=t[s],a.hasOwnProperty(s)&&(i!=null||r!=null))switch(s){case"value":i!==r&&(qe=!0),v=i;break;case"defaultValue":i!==r&&(qe=!0),E=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(c(91));break;default:i!==r&&Pe(e,n,s,i,a,r)}cf(e,v,E);return;case"option":for(var K in t)v=t[K],t.hasOwnProperty(K)&&v!=null&&!a.hasOwnProperty(K)&&(K==="selected"?e.selected=!1:Pe(e,n,K,null,a,v));for(h in a)v=a[h],E=t[h],a.hasOwnProperty(h)&&v!==E&&(v!=null||E!=null)&&(h==="selected"?(v!==E&&(qe=!0),e.selected=v&&typeof v!="function"&&typeof v!="symbol"):Pe(e,n,h,v,a,E));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ne in t)v=t[ne],t.hasOwnProperty(ne)&&v!=null&&!a.hasOwnProperty(ne)&&Pe(e,n,ne,null,a,v);for(w in a)if(v=a[w],E=t[w],a.hasOwnProperty(w)&&v!==E&&(v!=null||E!=null))switch(w){case"children":case"dangerouslySetInnerHTML":if(v!=null)throw Error(c(137,n));break;default:Pe(e,n,w,v,a,E)}return;default:if(vo(n)){for(var xe in t)v=t[xe],t.hasOwnProperty(xe)&&v!==void 0&&!a.hasOwnProperty(xe)&&gc(e,n,xe,void 0,a,v);for(T in a)v=a[T],E=t[T],!a.hasOwnProperty(T)||v===E||v===void 0&&E===void 0||gc(e,n,T,v,a,E);return}}for(var y in t)v=t[y],t.hasOwnProperty(y)&&v!=null&&!a.hasOwnProperty(y)&&Pe(e,n,y,null,a,v);for(M in a)v=a[M],E=t[M],!a.hasOwnProperty(M)||v===E||v==null&&E==null||Pe(e,n,M,v,a,E)}function ym(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function G1(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,t=performance.getEntriesByType("resource"),a=0;a<t.length;a++){var i=t[a],r=i.transferSize,s=i.initiatorType,o=i.duration;if(r&&o&&ym(s)){for(s=0,o=i.responseEnd,a+=1;a<t.length;a++){var h=t[a],w=h.startTime;if(w>o)break;var T=h.transferSize,M=h.initiatorType;T&&ym(M)&&(h=h.responseEnd,s+=T*(h<o?1:(o-w)/(h-w)))}if(--a,n+=8*(r+s)/(i.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var bc=null,vc=null;function ds(e){return e.nodeType===9?e:e.ownerDocument}function wm(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function _m(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function Sm(e,n,t,a){return t=ds(t).createElement(e),t[kn]=a,t[D]=n,Hn(t,e,n),yn(t),t}function yc(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var wc=null;function V1(){var e=window.event;return e&&e.type==="popstate"?e===wc?!1:(wc=e,!0):(wc=null,!1)}var _c=typeof setTimeout=="function"?setTimeout:void 0,K1=typeof clearTimeout=="function"?clearTimeout:void 0,xm=typeof Promise=="function"?Promise:void 0,Em=typeof requestAnimationFrame=="function"?requestAnimationFrame:_c,I1=typeof queueMicrotask=="function"?queueMicrotask:typeof xm<"u"?function(e){return xm.resolve(null).then(e).catch(Q1)}:_c;function Q1(e){setTimeout(function(){throw e})}function Ka(e){return e==="head"}function Tm(e,n){var t=n,a=0;do{var i=t.nextSibling;if(e.removeChild(t),i&&i.nodeType===8)if(t=i.data,t==="/$"||t==="/&"){if(a===0){e.removeChild(i),pr(n);return}a--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")a++;else if(t==="html")Oc(e.ownerDocument.documentElement);else if(t==="head"){t=e.ownerDocument.head,Oc(t);for(var r=t.firstChild;r;){var s=r.nextSibling,o=r.nodeName;r[et]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&r.rel.toLowerCase()==="stylesheet"||t.removeChild(r),r=s}}else t==="body"&&Oc(e.ownerDocument.body);t=i}while(t);pr(n)}function Nm(e,n){var t=e;e=0;do{var a=t.nextSibling;if(t.nodeType===1?n?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(n?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),a&&a.nodeType===8)if(t=a.data,t==="/$"){if(e===0)break;e--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||e++;t=a}while(t)}function km(e,n,t){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,t!=null&&(e.style.viewTransitionClass=t),t=getComputedStyle(e),t.display==="inline"){if(n=e.getClientRects(),n.length===1)var a=1;else for(var i=a=0;i<n.length;i++){var r=n[i];0<r.width&&0<r.height&&a++}a===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+t.paddingTop,e.marginBottom="-"+t.paddingBottom)}}function Am(e,n){e=e.style,n=n.style;var t=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=t==null||typeof t=="boolean"?"":(""+t).trim(),t=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=t==null||typeof t=="boolean"?"":(""+t).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(t=n.display,e.display=t==null||typeof t=="boolean"?"":t,t=n.margin,t!=null?e.margin=t:(t=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=t==null||typeof t=="boolean"?"":t,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function X1(e,n,t){return t=t.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=t.innerHeight&&e.left<=t.innerWidth}}function Sc(e){var n=e.getBoundingClientRect(),t=getComputedStyle(e);return X1(n,t,e)}function J1(e){return e.documentElement.clientHeight}function Z1(e){this.addEventListener("load",e),this.addEventListener("error",e)}function P1(e,n,t,a,i,r,s,o,h){var w=n.nodeType===9?n:n.ownerDocument;try{var T=w.startViewTransition({update:function(){var v=w.defaultView,E=v.navigation&&v.navigation.transition,K=w.fonts.status;a();var ne=[];if(K==="loaded"&&(J1(w),w.fonts.status==="loading"&&ne.push(w.fonts.ready)),K=ne.length,e!==null)for(var xe=e.suspenseyImages,y=0,p=0;p<xe.length;p++){var S=xe[p];if(!S.complete){var O=S.getBoundingClientRect();if(0<O.bottom&&0<O.right&&O.top<v.innerHeight&&O.left<v.innerWidth){if(y+=Zm(S),y>Xl){ne.length=K;break}S=new Promise(Z1.bind(S)),ne.push(S)}}}if(0<ne.length)return v=Promise.race([Promise.all(ne),new Promise(function(F){return setTimeout(F,500)})]).then(i,i),(E?Promise.allSettled([E.finished,v]):v).then(r,r);if(i(),E)return E.finished.then(r,r);r()},types:t});w.__reactViewTransition=T;var M=[];return T.ready.then(function(){for(var v=w.documentElement.getAnimations({subtree:!0}),E=0;E<v.length;E++){var K=v[E],ne=K.effect,xe=ne.pseudoElement;if(xe!=null&&xe.startsWith("::view-transition")){M.push(K),K=ne.getKeyframes();for(var y=xe=void 0,p=!0,S=0;S<K.length;S++){var O=K[S],F=O.width;if(xe===void 0)xe=F;else if(xe!==F){p=!1;break}if(F=O.height,y===void 0)y=F;else if(y!==F){p=!1;break}delete O.width,delete O.height,O.transform==="none"&&delete O.transform}p&&xe!==void 0&&y!==void 0&&(ne.setKeyframes(K),p=getComputedStyle(ne.target,ne.pseudoElement),p.width!==xe||p.height!==y)&&(p=K[0],p.width=xe,p.height=y,p=K[K.length-1],p.width=xe,p.height=y,ne.setKeyframes(K))}}s()},function(v){w.__reactViewTransition===T&&(w.__reactViewTransition=null);try{typeof v=="object"&&v!==null&&v.name==="InvalidStateError"&&(v.message==="View transition was skipped because document visibility state is hidden."||v.message==="Skipping view transition because document visibility state has become hidden."||v.message==="Skipping view transition because viewport size changed."||v.message==="Transition was aborted because of invalid state")&&(v=null),v!==null&&h(v)}finally{a(),i(),s()}}),T.finished.finally(function(){for(var v=0;v<M.length;v++)M[v].cancel();w.__reactViewTransition===T&&(w.__reactViewTransition=null),o()}),T}catch{return a(),i(),s(),null}}function _i(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}_i.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:re({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)},_i.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,t=e.getAnimations({subtree:!0}),a=[],i=0;i<t.length;i++){var r=t[i].effect;r!==null&&r.target===e&&r.pseudoElement===n&&a.push(t[i])}return a},_i.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Om(e){return{name:e,group:new _i("group",e),imagePair:new _i("image-pair",e),old:new _i("old",e),new:new _i("new",e)}}function mt(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}mt.prototype.addEventListener=function(e,n,t){var a=null,i=null;if(!(t!=null&&typeof t!="boolean"&&(a=t.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var r=this._eventListeners;if(Cm(r,e,n,t)===-1){var s=this,o=n;t!=null&&typeof t!="boolean"&&t.once===!0&&(o=function(h){s.removeEventListener(e,n,t),typeof n=="function"?n.call(this,h):n.handleEvent(h)}),a!==null&&(i=s.removeEventListener.bind(s,e,n,t),a.addEventListener("abort",i,{once:!0}),i=a.removeEventListener.bind(a,"abort",i)),a=ur(t),r.push({type:e,listener:n,optionsOrUseCapture:t,attachedListener:o,cleanup:i}),b(this._fragmentFiber.child,!1,F1,e,o,a)}this._eventListeners=r}};function F1(e,n,t,a){return $(e).addEventListener(n,t,a),!1}mt.prototype.removeEventListener=function(e,n,t){var a=this._eventListeners;if(a!==null&&(n=Cm(a,e,n,t),n!==-1)){var i=a[n];t=i.attachedListener;var r=i.cleanup;i=ur(i.optionsOrUseCapture),b(this._fragmentFiber.child,!1,W1,e,t,i),a.splice(n,1),r!==null&&r()}};function W1(e,n,t,a){return $(e).removeEventListener(n,t,a),!1}function ur(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Mm(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Cm(e,n,t,a){if(e.length===0)return-1;a=Mm(a);for(var i=0;i<e.length;i++){var r=e[i];if(r.type===n&&r.listener===t&&Mm(r.optionsOrUseCapture)===a)return i}return-1}mt.prototype.dispatchEvent=function(e){var n=N(this._fragmentFiber);if(n===null)return!0;n=$(n);var t=this._eventListeners;if(t!==null&&0<t.length||!e.bubbles){var a=n.nodeType===9?n.createComment(""):document.createTextNode("");if(t)for(var i=0;i<t.length;i++){var r=t[i];a.addEventListener(r.type,r.attachedListener,ur(r.optionsOrUseCapture))}if(n.appendChild(a),e=a.dispatchEvent(e),t)for(i=0;i<t.length;i++)r=t[i],a.removeEventListener(r.type,r.attachedListener,ur(r.optionsOrUseCapture));return n.removeChild(a),e}return n.dispatchEvent(e)},mt.prototype.focus=function(e){b(this._fragmentFiber.child,!0,Rm,e,void 0,void 0)};function Rm(e,n){return e.tag===6?!1:(e=$(e),cb(e,n))}mt.prototype.focusLast=function(e){var n=[];b(this._fragmentFiber.child,!0,xc,n,void 0,void 0);for(var t=n.length-1;0<=t&&!Rm(n[t],e);t--);};function xc(e,n){return n.push(e),!1}mt.prototype.blur=function(){var e=N(this._fragmentFiber);e!==null&&(e=$(e),e=ds(e).activeElement,e!==null&&b(this._fragmentFiber.child,!1,$1,e,void 0,void 0))};function $1(e,n){return e.tag===6?!1:(e=$(e),e===n||e.contains(n)?(n.blur(),!0):!1)}mt.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),b(this._fragmentFiber.child,!1,eb,e,void 0,void 0)};function eb(e,n){return e.tag===6||(e=$(e),n.observe(e)),!1}mt.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),b(this._fragmentFiber.child,!1,nb,e,void 0,void 0);for(var t=n=0;t<jt.length;t++){var a=jt[t];a.fragmentInstance===this&&a.observer===e?e.unobserve(a.instance):jt[n++]=a}jt.length=n}};function nb(e,n){return e.tag===6||(e=$(e),n.unobserve(e)),!1}var jt=[],Ec=!1;function tb(e,n,t){jt.push({fragmentInstance:e,observer:n,instance:t}),Ec||(Ec=!0,fb(function(){Ec=!1;var a=jt;jt=[];for(var i=0;i<a.length;i++){var r=a[i];r.observer.unobserve(r.instance)}}))}mt.prototype.getClientRects=function(){var e=[];return b(this._fragmentFiber.child,!1,ab,e,void 0,void 0),e};function ab(e,n){if(e.tag===6){e=e.stateNode;var t=e.ownerDocument.createRange();t.selectNodeContents(e),n.push.apply(n,t.getClientRects())}else e=$(e),n.push.apply(n,e.getClientRects());return!1}mt.prototype.getRootNode=function(e){var n=N(this._fragmentFiber);return n===null?this:$(n).getRootNode(e)},mt.prototype.compareDocumentPosition=function(e){var n=N(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var t=[];b(this._fragmentFiber.child,!1,xc,t,void 0,void 0);var a=$(n);if(t.length===0){if(t=a,H(this._fragmentFiber)){e:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break e}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(t=n)}n=this._fragmentFiber;var i=a=t.compareDocumentPosition(e);return t===e?i=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(t=Y(n)[1],t===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=$(t).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=$(t[0]),i=$(t[t.length-1]);var r=H(this._fragmentFiber)?n.parentElement:a;if(r==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=r.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,r=r.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var s=n.compareDocumentPosition(e),o=i.compareDocumentPosition(e),h=s&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=a&&r&&s&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,n=a&&n===e||r&&i===e||h||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&n===e||!r&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:s,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||ib(n,this._fragmentFiber,t[0],t[t.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function ib(e,n,t,a,i){var r=Mn(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(t=!!r)e:{for(;r!==null;){if(r.tag===7&&(r===n||r.alternate===n)){t=!0;break e}r=r.return}t=!1}return t}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(r===null)return r=i.ownerDocument,i===r||i===r.documentElement||i===r.body;e:{for(r=n,n=N(n);r!==null;){if(!(r.tag!==5&&r.tag!==3&&r.tag!==27||r!==n&&r.alternate!==n)){r=!0;break e}r=r.return}r=!1}return r}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!r)&&!(n=r===t)&&(n=je(t,r,He),n===null?n=!1:(b(n,!0,fe,r,t),r=be,be=null,n=r!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!r)&&!(n=r===a)&&(n=je(a,r,He),n===null?n=!1:(b(n,!0,Ee,r,a),r=be,de=be=null,n=r!==null)),n):!1}function zm(e,n){var t=e.ownerDocument.createRange();t.selectNodeContents(e),e=t.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}mt.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(c(566));var n=[];b(this._fragmentFiber.child,!1,xc,n,void 0,void 0);var t=e!==!1;if(n.length===0){var a=Y(this._fragmentFiber);if(a=t?a[1]||a[0]||N(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){e=$(a),zm(e,t);return}if(a=$(a),a.nodeType!==9){if(a.nodeType===11){t="host"in a?a.host:null,t!==null&&t.scrollIntoView(e);return}a.scrollIntoView(e)}}for(a=t?n.length-1:0;a!==(t?-1:n.length);){var i=n[a];i.tag===6?(i=$(i),zm(i,t)):$(i).scrollIntoView(e),a+=t?-1:1}};function rb(e,n){return e=$(e),Lm(e,n),!1}function Lm(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function jm(e,n){var t=n._eventListeners;if(t!==null)for(var a=0;a<t.length;a++){var i=t[a];e.addEventListener(i.type,i.attachedListener,ur(i.optionsOrUseCapture))}e.nodeType!==3&&(t=n._observers,t!==null&&t.forEach(function(r){for(var s=0,o=0;o<jt.length;o++){var h=jt[o];(h.fragmentInstance!==n||h.observer!==r||h.instance!==e)&&(jt[s++]=h)}jt.length=s,r.observe(e)}),Lm(e,n))}function sb(e,n){var t=n._eventListeners;if(t!==null)for(var a=0;a<t.length;a++){var i=t[a];e.removeEventListener(i.type,i.attachedListener,ur(i.optionsOrUseCapture))}e.nodeType!==3&&(t=n._observers,t!==null&&t.forEach(function(r){typeof r.rootMargin=="string"?tb(n,r,e):r.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function Tc(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var t=n;switch(n=n.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":Tc(t),On(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}e.removeChild(t)}}function lb(e,n,t,a){for(;e.nodeType===1;){var i=t;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[et])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(r=e.getAttribute("rel"),r==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(r!==i.rel||e.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute("title")!==(i.title==null?null:i.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(r=e.getAttribute("src"),(r!==(i.src==null?null:i.src)||e.getAttribute("type")!==(i.type==null?null:i.type)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&r&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var r=i.name==null?null:""+i.name;if(i.type==="hidden"&&e.getAttribute("name")===r)return e}else return e;if(e=Tt(e.nextSibling),e===null)break}return null}function ob(e,n,t){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Tt(e.nextSibling),e===null))return null;return e}function Dm(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Tt(e.nextSibling),e===null))return null;return e}function Nc(e){return e.data==="$?"||e.data==="$~"}function kc(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function ub(e,n){var t=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||t.readyState!=="loading")n();else{var a=function(){n(),t.removeEventListener("DOMContentLoaded",a)};t.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function Tt(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var Ac=null;function qm(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"||t==="/&"){if(n===0)return Tt(e.nextSibling);n--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||n++}e=e.nextSibling}return null}function Bm(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(n===0)return e;n--}else t!=="/$"&&t!=="/&"||n++}e=e.previousSibling}return null}function cb(e,n){function t(){a=!0}if(e.ownerDocument.activeElement===e)return!0;var a=!1;try{e.ownerDocument.addEventListener("focus",t,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",t,!0)}return a}function fb(e){Em(function(){Em(function(n){return e(n)})})}function Um(e,n,t){switch(n=ds(t),e){case"html":if(e=n.documentElement,!e)throw Error(c(452));return e;case"head":if(e=n.head,!e)throw Error(c(453));return e;case"body":if(e=n.body,!e)throw Error(c(454));return e;default:throw Error(c(451))}}function Hm(e,n,t){for(var a in t){var i=t[a];t.hasOwnProperty(a)&&i!=null&&Pe(e,n,a,null,H1,i)}t.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Ut&&(e.onclick=null),On(e)}function Oc(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);On(e)}var Nt=new Map,Ym=new Set;function hs(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var pa=ue.d;ue.d={f:db,r:hb,D:mb,C:pb,L:gb,m:bb,X:yb,S:vb,M:wb};function db(){var e=pa.f(),n=Bl();return e||n}function hb(e){var n=$t(e);n!==null&&n.tag===5&&n.type==="form"?Vd(n):pa.r(e)}var cr=typeof document>"u"?null:document;function Gm(e,n,t){var a=cr;if(a&&typeof n=="string"&&n){var i=Xe(n);i='link[rel="'+e+'"][href="'+i+'"]',typeof t=="string"&&(i+='[crossorigin="'+t+'"]'),Ym.has(i)||(Ym.add(i),e={rel:e,crossOrigin:t,href:n},a.querySelector(i)===null&&(n=a.createElement("link"),Hn(n,"link",e),yn(n),a.head.appendChild(n)))}}function mb(e){pa.D(e),Gm("dns-prefetch",e,null)}function pb(e,n){pa.C(e,n),Gm("preconnect",e,n)}function gb(e,n,t){pa.L(e,n,t);var a=cr;if(a&&e&&n){var i='link[rel="preload"][as="'+Xe(n)+'"]';n==="image"&&t&&t.imageSrcSet?(i+='[imagesrcset="'+Xe(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(i+='[imagesizes="'+Xe(t.imageSizes)+'"]')):i+='[href="'+Xe(e)+'"]';var r=i;switch(n){case"style":r=fr(e);break;case"script":r=dr(e)}if(!(Nt.has(r)||(e=re({rel:"preload",href:n==="image"&&t&&t.imageSrcSet?void 0:e,as:n},t),Nt.set(r,e),a.querySelector(i)!==null||n==="style"&&a.querySelector(ms(r))||n==="script"&&a.querySelector(ps(r))))){var s=a.createElement("link");Hn(s,"link",e),n==="style"&&(s[Wt]=!0,s.onload=s.onerror=function(){zs(s)}),yn(s),a.head.appendChild(s)}}}function bb(e,n){pa.m(e,n);var t=cr;if(t&&e){var a=n&&typeof n.as=="string"?n.as:"script",i='link[rel="modulepreload"][as="'+Xe(a)+'"][href="'+Xe(e)+'"]',r=i;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":r=dr(e)}if(!Nt.has(r)&&(e=re({rel:"modulepreload",href:e},n),Nt.set(r,e),t.querySelector(i)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(ps(r)))return}a=t.createElement("link"),Hn(a,"link",e),yn(a),t.head.appendChild(a)}}}function vb(e,n,t){pa.S(e,n,t);var a=cr;if(a&&e){var i=ea(a).hoistableStyles,r=fr(e);n=n||"default";var s=i.get(r);if(!s){var o={loading:0,preload:null};if(s=a.querySelector(ms(r)))o.loading=5;else{e=re({rel:"stylesheet",href:e,"data-precedence":n},t),(t=Nt.get(r))&&Mc(e,t);var h=s=a.createElement("link");yn(h),Hn(h,"link",e),h._p=new Promise(function(w,T){h.onload=w,h.onerror=T}),h.addEventListener("load",function(){o.loading|=1}),h.addEventListener("error",function(){o.loading|=2}),o.loading|=4,Il(s,n,a)}s={type:"stylesheet",instance:s,count:1,state:o},i.set(r,s)}}}function yb(e,n){pa.X(e,n);var t=cr;if(t&&e){var a=ea(t).hoistableScripts,i=dr(e),r=a.get(i);r||(r=t.querySelector(ps(i)),r||(e=re({src:e,async:!0},n),(n=Nt.get(i))&&Cc(e,n),r=t.createElement("script"),yn(r),Hn(r,"link",e),t.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},a.set(i,r))}}function wb(e,n){pa.M(e,n);var t=cr;if(t&&e){var a=ea(t).hoistableScripts,i=dr(e),r=a.get(i);r||(r=t.querySelector(ps(i)),r||(e=re({src:e,async:!0,type:"module"},n),(n=Nt.get(i))&&Cc(e,n),r=t.createElement("script"),yn(r),Hn(r,"link",e),t.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},a.set(i,r))}}function Vm(e,n,t,a){var i=(i=Dt.current)?hs(i):null;if(!i)throw Error(c(446));switch(e){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(t=fr(t.href),n=ea(i).hoistableStyles,a=n.get(t),a||(a={type:"style",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){e=fr(t.href);var r=ea(i).hoistableStyles,s=r.get(e);if(s||(i=i.ownerDocument||i,s={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},r.set(e,s),(r=i.querySelector(ms(e)))?r._p||(s.instance=r,s.state.loading=5):(r=Nt.get(e),r||(r={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},Nt.set(e,r)),_b(i,e,r,s.state))),n&&a===null)throw Error(c(528,""));return s}if(n&&a!==null)throw Error(c(529,""));return null;case"script":return n=t.async,t=t.src,typeof t=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(t=dr(t),n=ea(i).hoistableScripts,a=n.get(t),a||(a={type:"script",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(c(444,e))}}function fr(e){return'href="'+Xe(e)+'"'}function ms(e){return'link[rel="stylesheet"]['+e+"]"}function Km(e){return re({},e,{"data-precedence":e.precedence,precedence:null})}function _b(e,n,t,a){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Wt]!==!0){a.loading=1;return}}else n=e.createElement("link"),n[Wt]=!0,n.onload=n.onerror=zs.bind(null,n),Hn(n,"link",t),yn(n),e.head.appendChild(n);a.preload=n,n.addEventListener("load",function(){return a.loading|=1}),n.addEventListener("error",function(){return a.loading|=2})}function dr(e){return'[src="'+Xe(e)+'"]'}function ps(e){return"script[async]"+e}function Im(e,n,t){if(n.count++,n.instance===null)switch(n.type){case"style":var a=e.querySelector('style[data-href~="'+Xe(t.href)+'"]');if(a)return n.instance=a,yn(a),a;var i=re({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),yn(a),Hn(a,"style",i),Il(a,t.precedence,e),n.instance=a;case"stylesheet":i=fr(t.href);var r=e.querySelector(ms(i));if(r)return n.state.loading|=4,n.instance=r,yn(r),r;a=Km(t),(i=Nt.get(i))&&Mc(a,i),r=(e.ownerDocument||e).createElement("link"),yn(r);var s=r;return s._p=new Promise(function(o,h){s.onload=o,s.onerror=h}),Hn(r,"link",a),n.state.loading|=4,Il(r,t.precedence,e),n.instance=r;case"script":return r=dr(t.src),(i=e.querySelector(ps(r)))?(n.instance=i,yn(i),i):(a=t,(i=Nt.get(r))&&(a=re({},t),Cc(a,i)),e=e.ownerDocument||e,i=e.createElement("script"),yn(i),Hn(i,"link",a),e.head.appendChild(i),n.instance=i);case"void":return null;default:throw Error(c(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(a=n.instance,n.state.loading|=4,Il(a,t.precedence,e));return n.instance}function Il(e,n,t){for(var a=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=a.length?a[a.length-1]:null,r=i,s=0;s<a.length;s++){var o=a[s];if(o.dataset.precedence===n)r=o;else if(r!==i)break}r?r.parentNode.insertBefore(e,r.nextSibling):(n=t.nodeType===9?t.head:t,n.insertBefore(e,n.firstChild))}function Mc(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function Cc(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var Ql=null;function Qm(e,n,t){if(Ql===null){var a=new Map,i=Ql=new Map;i.set(t,a)}else i=Ql,a=i.get(t),a||(a=new Map,i.set(t,a));if(a.has(e))return a;for(a.set(e,null),t=t.getElementsByTagName(e),i=0;i<t.length;i++){var r=t[i];if(!(r[et]||r[kn]||e==="link"&&r.getAttribute("rel")==="stylesheet")&&r.namespaceURI!=="http://www.w3.org/2000/svg"){var s=r.getAttribute(n)||"";s=e+s;var o=a.get(s);o?o.push(r):a.set(s,[r])}}return a}function Rc(e,n,t){e=e.ownerDocument||e,e.head.insertBefore(t,n==="title"?e.querySelector("head > title"):null)}function Sb(e,n,t){if(t===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(e=n.disabled,typeof n.precedence=="string"&&e==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Xm(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Jm(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Zm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Pm(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=Zm(n),e.suspenseyImages.push(n)),e=Tb.bind(e),n.decode().then(e,e))}function xb(e,n,t,a){if(t.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var i=fr(a.href),r=n.querySelector(ms(i));if(r){n=r._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=gs.bind(e),n.then(e,e)),t.state.loading|=4,t.instance=r,yn(r);return}r=n.ownerDocument||n,a=Km(a),(i=Nt.get(i))&&Mc(a,i),r=r.createElement("link"),yn(r);var s=r;s._p=new Promise(function(o,h){s.onload=o,s.onerror=h}),Hn(r,"link",a),t.instance=r}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(t,n),(n=t.state.preload)&&(t.state.loading&3)===0&&(e.count++,t=gs.bind(e),n.addEventListener("load",t),n.addEventListener("error",t))}}var Xl=0;function Eb(e,n){return e.stylesheets&&e.count===0&&Zl(e,e.stylesheets),0<e.count||0<e.imgCount?function(t){var a=setTimeout(function(){if(e.stylesheets&&Zl(e,e.stylesheets),e.unsuspend){var r=e.unsuspend;e.unsuspend=null,r()}},6e4+n);0<e.imgBytes&&Xl===0&&(Xl=62500*G1());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Zl(e,e.stylesheets),e.unsuspend)){var r=e.unsuspend;e.unsuspend=null,r()}},(e.imgBytes>Xl?50:800)+n);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(i)}}:null}function Fm(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Zl(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function gs(){this.count--,Fm(this)}function Tb(){this.imgCount--,Fm(this)}var Jl=null;function Zl(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Jl=new Map,n.forEach(Nb,e),Jl=null,gs.call(e))}function Nb(e,n){if(!(n.state.loading&4)){var t=Jl.get(e);if(t)var a=t.get(null);else{t=new Map,Jl.set(e,t);for(var i=e.querySelectorAll("link[data-precedence],style[data-precedence]"),r=0;r<i.length;r++){var s=i[r];(s.nodeName==="LINK"||s.getAttribute("media")!=="not all")&&(t.set(s.dataset.precedence,s),a=s)}a&&t.set(null,a)}i=n.instance,s=i.getAttribute("data-precedence"),r=t.get(s)||a,r===a&&t.set(null,i),t.set(s,i),this.count++,a=gs.bind(this),i.addEventListener("load",a),i.addEventListener("error",a),r?r.parentNode.insertBefore(i,r.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),n.state.loading|=4}}var hr={$$typeof:on,Provider:null,Consumer:null,_currentValue:Pn,_currentValue2:Pn,_threadCount:0};function kb(e,n,t,a,i,r,s,o,h){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Sa(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Sa(0),this.hiddenUpdates=Sa(null),this.identifierPrefix=a,this.onUncaughtError=i,this.onCaughtError=r,this.onRecoverableError=s,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=h,this.transitionTypes=null,this.incompleteTransitions=new Map}function Wm(e,n,t,a,i,r,s,o,h,w,T,M){return e=new kb(e,n,t,s,h,w,T,M,o),n=1,r===!0&&(n|=24),r=nt(3,null,null,n),e.current=r,r.stateNode=e,n=Xo(),n.refCount++,e.pooledCache=n,n.refCount++,r.memoizedState={element:a,isDehydrated:t,cache:n},Fo(r),e}function $m(e){return e?(e=Ui,e):Ui}function ep(e,n,t,a,i,r){i=$m(i),a.context===null?a.context=i:a.pendingContext=i,a=Ra(n),a.payload={element:t},r=r===void 0?null:r,r!==null&&(a.callback=r),t=za(e,a,n),t!==null&&(rt(t,e,n),Xr(t,e,n))}function np(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<n?t:n}}function zc(e,n){np(e,n),(e=e.alternate)&&np(e,n)}function tp(e){if(e.tag===13||e.tag===31){var n=ii(e,67108864);n!==null&&rt(n,e,67108864),zc(e,67108864)}}function ap(e){if(e.tag===13||e.tag===31){var n=ht();n=Ai(n);var t=ii(e,n);t!==null&&rt(t,e,n),zc(e,n)}}var mr=!0;function Ab(e,n,t,a){var i=ee.T;ee.T=null;var r=ue.p;try{ue.p=2,Lc(e,n,t,a)}finally{ue.p=r,ee.T=i}}function Ob(e,n,t,a){var i=ee.T;ee.T=null;var r=ue.p;try{ue.p=8,Lc(e,n,t,a)}finally{ue.p=r,ee.T=i}}function Lc(e,n,t,a){if(mr){var i=jc(a);if(i===null)pc(e,n,a,Pl,t),rp(e,a);else if(Cb(i,e,n,t,a))a.stopPropagation();else if(rp(e,a),n&4&&-1<Mb.indexOf(e)){for(;i!==null;){var r=$t(i);if(r!==null)switch(r.tag){case 3:if(r=r.stateNode,r.current.memoizedState.isDehydrated){var s=Ft(r.pendingLanes);if(s!==0){var o=r;for(o.pendingLanes|=2,o.entangledLanes|=2;s;){var h=1<<31-V(s);o.entanglements[1]|=h,s&=~h}Zt(r),(Ve&6)===0&&(jl=Vn()+500,us(0))}}break;case 31:case 13:o=ii(r,2),o!==null&&rt(o,r,2),Bl(),zc(r,2)}if(r=jc(a),r===null&&pc(e,n,a,Pl,t),r===i)break;i=r}i!==null&&a.stopPropagation()}else pc(e,n,a,null,t)}}function jc(e){return e=wo(e),Dc(e)}var Pl=null;function Dc(e){if(Pl=null,e=Mn(e),e!==null){var n=A(e);if(n===null)e=null;else{var t=n.tag;if(t===13){if(e=R(n),e!==null)return e;e=null}else if(t===31){if(e=L(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return Pl=e,null}function ip(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(ks()){case As:return 2;case kr:return 8;case At:case m:return 32;case C:return 268435456;default:return 32}default:return 32}}var qc=!1,Ia=null,Qa=null,Xa=null,bs=new Map,vs=new Map,Ja=[],Mb="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function rp(e,n){switch(e){case"focusin":case"focusout":Ia=null;break;case"dragenter":case"dragleave":Qa=null;break;case"mouseover":case"mouseout":Xa=null;break;case"pointerover":case"pointerout":bs.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":vs.delete(n.pointerId)}}function ys(e,n,t,a,i,r){return e===null||e.nativeEvent!==r?(e={blockedOn:n,domEventName:t,eventSystemFlags:a,nativeEvent:r,targetContainers:[i]},n!==null&&(n=$t(n),n!==null&&tp(n)),e):(e.eventSystemFlags|=a,n=e.targetContainers,i!==null&&n.indexOf(i)===-1&&n.push(i),e)}function Cb(e,n,t,a,i){switch(n){case"focusin":return Ia=ys(Ia,e,n,t,a,i),!0;case"dragenter":return Qa=ys(Qa,e,n,t,a,i),!0;case"mouseover":return Xa=ys(Xa,e,n,t,a,i),!0;case"pointerover":var r=i.pointerId;return bs.set(r,ys(bs.get(r)||null,e,n,t,a,i)),!0;case"gotpointercapture":return r=i.pointerId,vs.set(r,ys(vs.get(r)||null,e,n,t,a,i)),!0}return!1}function sp(e){var n=Mn(e.target);if(n!==null){var t=A(n);if(t!==null){if(n=t.tag,n===13){if(n=R(t),n!==null){e.blockedOn=n,Rs(e.priority,function(){ap(t)});return}}else if(n===31){if(n=L(t),n!==null){e.blockedOn=n,Rs(e.priority,function(){ap(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Fl(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=jc(e.nativeEvent);if(t===null){t=e.nativeEvent;var a=new t.constructor(t.type,t);yo=a,t.target.dispatchEvent(a),yo=null}else return n=$t(t),n!==null&&tp(n),e.blockedOn=t,!1;n.shift()}return!0}function lp(e,n,t){Fl(e)&&t.delete(n)}function Rb(){qc=!1,Ia!==null&&Fl(Ia)&&(Ia=null),Qa!==null&&Fl(Qa)&&(Qa=null),Xa!==null&&Fl(Xa)&&(Xa=null),bs.forEach(lp),vs.forEach(lp)}function Wl(e,n){e.blockedOn===n&&(e.blockedOn=null,qc||(qc=!0,l.unstable_scheduleCallback(l.unstable_NormalPriority,Rb)))}var $l=null;function op(e){$l!==e&&($l=e,l.unstable_scheduleCallback(l.unstable_NormalPriority,function(){$l===e&&($l=null);for(var n=0;n<e.length;n+=3){var t=e[n],a=e[n+1],i=e[n+2];if(typeof a!="function"){if(Dc(a||t)===null)continue;break}var r=$t(t);r!==null&&(e.splice(n,3),n-=3,vu(r,{pending:!0,data:i,method:t.method,action:a},a,i))}}))}function pr(e){function n(h){return Wl(h,e)}Ia!==null&&Wl(Ia,e),Qa!==null&&Wl(Qa,e),Xa!==null&&Wl(Xa,e),bs.forEach(n),vs.forEach(n);for(var t=0;t<Ja.length;t++){var a=Ja[t];a.blockedOn===e&&(a.blockedOn=null)}for(;0<Ja.length&&(t=Ja[0],t.blockedOn===null);)sp(t),t.blockedOn===null&&Ja.shift();if(t=(e.ownerDocument||e).$$reactFormReplay,t!=null)for(a=0;a<t.length;a+=3){var i=t[a],r=t[a+1],s=i[D]||null;if(typeof r=="function")s||op(t);else if(s){var o=null;if(r&&r.hasAttribute("formAction")){if(i=r,s=r[D]||null)o=s.formAction;else if(Dc(i)!==null)continue}else o=s.action;typeof o=="function"?t[a+1]=o:(t.splice(a,3),a-=3),op(t)}}}function up(){function e(r){r.canIntercept&&r.info==="react-transition"&&r.intercept({handler:function(){return new Promise(function(s){return i=s})},focusReset:"manual",scroll:"manual"})}function n(){i!==null&&(i(),i=null),a||setTimeout(t,20)}function t(){if(!a&&!navigation.transition){var r=navigation.currentEntry;r&&r.url!=null&&navigation.navigate(r.url,{state:r.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,i=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(t,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),i!==null&&(i(),i=null)}}}function Bc(e){this._internalRoot=e}eo.prototype.render=Bc.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(c(409));var t=n.current,a=ht();ep(t,a,e,n,null,null)},eo.prototype.unmount=Bc.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;ep(e.current,2,null,e,null,null),Bl(),n[te]=null}};function eo(e){this._internalRoot=e}eo.prototype.unstable_scheduleHydration=function(e){if(e){var n=Cs();e={blockedOn:null,target:e,priority:n};for(var t=0;t<Ja.length&&n!==0&&n<Ja[t].priority;t++);Ja.splice(t,0,e),t===0&&sp(e)}};var cp=d.version;if(cp!=="19.3.1")throw Error(c(527,cp,"19.3.1"));ue.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(c(188)):(e=Object.keys(e).join(","),Error(c(268,e)));return e=U(n),e=e!==null?j(e):null,e=e===null?null:e.stateNode,e};var zb={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:ee,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var no=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!no.isDisabled&&no.supportsFiber)try{en=no.inject(zb),De=no}catch{}}return _s.createRoot=function(e,n){if(!x(e))throw Error(c(299));var t=!1,a="",i=$d,r=eh,s=nh;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(i=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(s=n.onRecoverableError)),n=Wm(e,1,!1,null,null,t,a,null,i,r,s,up),e[te]=n.current,mc(e),new Bc(n)},_s.hydrateRoot=function(e,n,t){if(!x(e))throw Error(c(299));var a=!1,i="",r=$d,s=eh,o=nh,h=null;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(r=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(o=t.onRecoverableError),t.formState!==void 0&&(h=t.formState)),n=Wm(e,1,!0,n,t??null,a,i,h,r,s,o,up),n.context=$m(null),t=n.current,a=ht(),a=Ai(a),i=Ra(a),i.callback=null,za(t,i,a),t=a,n.current.lanes=t,ni(n,t),Zt(n),e[te]=n.current,mc(e),new eo(n)},_s.version="19.3.1",_s}var wp;function Gb(){if(wp)return Hc.exports;wp=1;function l(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l)}catch(d){console.error(d)}}return l(),Hc.exports=Yb(),Hc.exports}var Vb=Gb();const Kb=wr(Vb);var q=af();const uo=wr(q),rf=["python","javascript","java","cpp"];function Ib(){try{const l=localStorage.getItem("selectedLanguage");return l&&rf.includes(l)?l:"python"}catch{return"python"}}const Vp=q.createContext(void 0),Qb=({children:l})=>{const[d,f]=q.useState(Ib);return q.useEffect(()=>{try{localStorage.setItem("selectedLanguage",d)}catch{}},[d]),u.jsx(Vp.Provider,{value:{selectedLanguage:d,setSelectedLanguage:f},children:l})};function Kp(){const l=q.useContext(Vp);if(l===void 0)throw new Error("useLanguage must be used within a LanguageProvider");return l}const Ip=q.createContext(void 0);function Xb({children:l}){const[d,f]=q.useState(!1),c=()=>f(!0),x=()=>f(!1),A=()=>f(!d);return u.jsx(Ip.Provider,{value:{isSidebarOpen:d,showSidebar:c,hideSidebar:x,toggleSidebar:A},children:l})}function sf(){const l=q.useContext(Ip);if(l===void 0)throw new Error("useSidebar must be used within SidebarProvider");return l}const Qp=q.createContext(void 0);function Jb({children:l}){const[d,f]=q.useState("finder");return u.jsx(Qp.Provider,{value:{view:d,setView:f},children:l})}function fo(){const l=q.useContext(Qp);if(l===void 0)throw new Error("useView must be used within ViewProvider");return l}const Zb="_topbar_1gvoe_1",Pb="_container_1gvoe_17",Fb="_leading_1gvoe_50",Wb="_visuallyHidden_1gvoe_60",$b="_wordmark_1gvoe_72",ev="_title_1gvoe_89",nv="_segmented_1gvoe_128",tv="_segment_1gvoe_128",av="_tools_1gvoe_204",iv="_select_1gvoe_222",rv="_selectChevron_1gvoe_266",sv="_iconLink_1gvoe_282",lv="_hamburger_1gvoe_311",ov="_inactive_1gvoe_321",uv="_hamburgerIcon_1gvoe_331",cv="_hamburgerTop_1gvoe_341",fv="_open_1gvoe_344",dv="_hamburgerMiddle_1gvoe_348",hv="_hamburgerBottom_1gvoe_355",fn={topbar:Zb,container:Pb,leading:Fb,visuallyHidden:Wb,wordmark:$b,title:ev,segmented:nv,segment:tv,tools:av,select:iv,selectChevron:rv,iconLink:sv,hamburger:lv,inactive:ov,hamburgerIcon:uv,hamburgerTop:cv,open:fv,hamburgerMiddle:dv,hamburgerBottom:hv};function Ue(...l){let d="";for(const f of l)if(f){if(typeof f=="string"||typeof f=="number")d+=(d&&" ")+f;else if(Array.isArray(f)){const c=Ue(...f);c&&(d+=(d&&" ")+c)}else if(typeof f=="object")for(const c in f)f[c]&&(d+=(d&&" ")+c)}return d}function lf(){const l=document.documentElement,d=getComputedStyle(l).getPropertyValue("--navbar-height");return parseFloat(d)||76}function ho(l,d=0){const f=document.querySelector(l);if(!f)return;const c=f.getBoundingClientRect().top+window.scrollY,x=window.matchMedia("(prefers-reduced-motion: reduce)").matches;window.scrollTo({top:Math.max(0,c-d),behavior:x?"auto":"smooth"})}const mv=2,pv=2e3;let nf=0;function of(){cancelAnimationFrame(nf)}function gv(l,d){of();const f=performance.now();let c=-1,x=0;const A=()=>{const R=document.querySelector(l);if(R){const B=R.getBoundingClientRect().top+window.scrollY;x=B===c?x+1:0,c=B}const L=performance.now()-f>pv;if(x>=mv||L){ho(l,d);return}nf=requestAnimationFrame(A)};nf=requestAnimationFrame(A)}const bv="modulepreload",vv=function(l){return"/leetcode-pattern-drill/"+l},_p={},Es=function(d,f,c){let x=Promise.resolve();if(f&&f.length>0){let B=function(U){return Promise.all(U.map(j=>Promise.resolve(j).then(b=>({status:"fulfilled",value:b}),b=>({status:"rejected",reason:b}))))};document.getElementsByTagName("link");const R=document.querySelector("meta[property=csp-nonce]"),L=R?.nonce||R?.getAttribute("nonce");x=B(f.map(U=>{if(U=vv(U),U in _p)return;_p[U]=!0;const j=U.endsWith(".css"),b=j?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${U}"]${b}`))return;const N=document.createElement("link");if(N.rel=j?"stylesheet":bv,j||(N.as="script"),N.crossOrigin="",N.href=U,L&&N.setAttribute("nonce",L),document.head.appendChild(N),j)return new Promise((H,Y)=>{N.addEventListener("load",H),N.addEventListener("error",()=>Y(new Error(`Unable to preload CSS for ${U}`)))})}))}function A(R){const L=new Event("vite:preloadError",{cancelable:!0});if(L.payload=R,window.dispatchEvent(L),!L.defaultPrevented)throw R}return x.then(R=>{for(const L of R||[])L.status==="rejected"&&A(L.reason);return d().catch(A)})},yv="_button_1ebwq_1",wv={button:yv},_v="dyslexic-font";function Sp(){Es(()=>Promise.resolve({}),__vite__mapDeps([0])),Es(()=>Promise.resolve({}),__vite__mapDeps([1]))}function Sv(){const[l,d]=q.useState(!1);q.useEffect(()=>{const c=document.documentElement.getAttribute("data-font")==="dyslexic";c&&Sp(),d(c)},[]);const f=()=>{const c=!l;d(c),c?(Sp(),document.documentElement.setAttribute("data-font","dyslexic")):document.documentElement.removeAttribute("data-font"),document.documentElement.dispatchEvent(new Event("fontChange"));try{localStorage.setItem(_v,c?"1":"0")}catch{}};return u.jsx("button",{type:"button",className:wv.button,"aria-pressed":l,"aria-label":"OpenDyslexic font",title:"Use the OpenDyslexic font",onClick:f,children:"Aa"})}const xv="_container_1j9je_1",Ev="_input_1j9je_7",Tv="_label_1j9je_18",Nv="_indicator_1j9je_41",kv="_sun_1j9je_65",Av="_moon_1j9je_72",gr={container:xv,input:Ev,label:Tv,indicator:Nv,sun:kv,moon:Av},Ov="theme";function xp(){document.documentElement.dispatchEvent(new Event("themeChange"))}function Mv(){const[l,d]=q.useState("dark");q.useEffect(()=>{const c=document.documentElement.getAttribute("data-theme")==="light"?"light":"dark";d(c),xp()},[]);const f=()=>{const c=l==="light"?"dark":"light";d(c),document.documentElement.setAttribute("data-theme",c);try{localStorage.setItem(Ov,c)}catch{}xp()};return u.jsxs("div",{className:gr.container,children:[u.jsx("input",{className:gr.input,"aria-label":"Light theme",role:"switch",id:"theme-switch",type:"checkbox",checked:l==="light",onChange:f}),u.jsx("label",{className:gr.label,htmlFor:"theme-switch",title:"Toggle light theme",children:u.jsxs("span",{className:gr.indicator,children:[u.jsx("svg",{className:gr.moon,viewBox:"0 0 16 16","aria-hidden":"true",children:u.jsx("path",{d:"M13 9.5A5.5 5.5 0 0 1 6.5 3a5.5 5.5 0 1 0 6.5 6.5Z"})}),u.jsxs("svg",{className:gr.sun,viewBox:"0 0 16 16","aria-hidden":"true",children:[u.jsx("circle",{cx:"8",cy:"8",r:"2.75"}),u.jsx("path",{d:"M8 1.5v1.75M8 12.75v1.75M1.5 8h1.75M12.75 8h1.75M3.4 3.4l1.25 1.25M11.35 11.35l1.25 1.25M3.4 12.6l1.25-1.25M11.35 4.65l1.25-1.25"})]})]})})]})}function Cv(){return u.jsx("svg",{viewBox:"0 0 128 128",children:u.jsxs("g",{fill:"var(--svg-github-fill)",children:[u.jsx("path",{clipRule:"evenodd",fillRule:"evenodd",d:"M64 5.103c-33.347 0-60.388 27.035-60.388 60.388 0 26.682 17.303 49.317 41.297 57.303 3.017.56 4.125-1.31 4.125-2.905 0-1.44-.056-6.197-.082-11.243-16.8 3.653-20.345-7.125-20.345-7.125-2.747-6.98-6.705-8.836-6.705-8.836-5.48-3.748.413-3.67.413-3.67 6.063.425 9.257 6.223 9.257 6.223 5.386 9.23 14.127 6.562 17.573 5.02.542-3.903 2.107-6.568 3.834-8.076-13.413-1.525-27.514-6.704-27.514-29.843 0-6.593 2.36-11.98 6.223-16.21-.628-1.52-2.695-7.662.584-15.98 0 0 5.07-1.623 16.61 6.19C53.7 35 58.867 34.327 64 34.304c5.13.023 10.3.694 15.127 2.033 11.526-7.813 16.59-6.19 16.59-6.19 3.287 8.317 1.22 14.46.593 15.98 3.872 4.23 6.215 9.617 6.215 16.21 0 23.194-14.127 28.3-27.574 29.796 2.167 1.874 4.097 5.55 4.097 11.183 0 8.08-.07 14.583-.07 16.572 0 1.607 1.088 3.49 4.148 2.897 23.98-7.994 41.263-30.622 41.263-57.294C124.388 32.14 97.35 5.104 64 5.104z"}),u.jsx("path",{d:"M26.484 91.806c-.133.3-.605.39-1.035.185-.44-.196-.685-.605-.543-.906.13-.31.603-.395 1.04-.188.44.197.69.61.537.91zm2.446 2.729c-.287.267-.85.143-1.232-.28-.396-.42-.47-.983-.177-1.254.298-.266.844-.14 1.24.28.394.426.472.984.17 1.255zm2.382 3.477c-.37.258-.976.017-1.35-.52-.37-.538-.37-1.183.01-1.44.373-.258.97-.025 1.35.507.368.545.368 1.19-.01 1.452zm3.261 3.361c-.33.365-1.036.267-1.552-.23-.527-.487-.674-1.18-.343-1.544.336-.366 1.045-.264 1.564.23.527.486.686 1.18.333 1.543zm4.5 1.951c-.147.473-.825.688-1.51.486-.683-.207-1.13-.76-.99-1.238.14-.477.823-.7 1.512-.485.683.206 1.13.756.988 1.237m4.943.361c.017.498-.563.91-1.28.92-.723.017-1.308-.387-1.315-.877 0-.503.568-.91 1.29-.924.717-.013 1.306.387 1.306.88zm4.598-.782c.086.485-.413.984-1.126 1.117-.7.13-1.35-.172-1.44-.653-.086-.498.422-.997 1.122-1.126.714-.123 1.354.17 1.444.663zm0 0"})]})})}const Rv=[{id:"finder",label:"Pattern Finder"},{id:"pareto",label:"Pareto Set"},{id:"cheatsheet",label:"Reference"}],zv={python:"Python",javascript:"JavaScript",java:"Java",cpp:"C++"};function Lv({forwardedRef:l}){const d=q.useRef(null),{isSidebarOpen:f,showSidebar:c,hideSidebar:x,toggleSidebar:A}=sf(),{view:R,setView:L}=fo(),{selectedLanguage:B,setSelectedLanguage:U}=Kp();q.useLayoutEffect(()=>{if(!d.current)return;const Y=new ResizeObserver(X=>{for(const $ of X){const be=$.borderBoxSize[0].blockSize;document.documentElement.style.setProperty("--topbar-height",`${be}px`)}});return Y.observe(d.current),()=>Y.disconnect()},[]);const j=Y=>{Y.preventDefault(),window.history.replaceState({},"",window.location.pathname),ho("main",lf()-2)},b=()=>A(),N=Y=>{Y!==R&&(of(),L(Y),Y==="finder"?x():window.matchMedia("(max-width: 768px)").matches||c(),window.scrollTo({top:0}))},H=Y=>{U(Y.target.value)};return u.jsx("header",{ref:d,className:fn.topbar,children:u.jsxs("div",{className:fn.container,children:[u.jsxs("div",{className:fn.leading,children:[u.jsxs("button",{ref:l,type:"button",className:Ue(fn.hamburger,R==="finder"&&fn.inactive),onClick:b,"aria-label":f?"Hide sections":"Show sections","aria-expanded":f,"aria-controls":"sidebar-sections",children:[u.jsx("span",{className:Ue(fn.hamburgerIcon,fn.hamburgerTop,f&&fn.open)}),u.jsx("span",{className:Ue(fn.hamburgerIcon,fn.hamburgerMiddle,f&&fn.open)}),u.jsx("span",{className:Ue(fn.hamburgerIcon,fn.hamburgerBottom,f&&fn.open)})]}),u.jsx("div",{className:fn.segmented,role:"group","aria-label":"View",children:Rv.map(({id:Y,label:X})=>u.jsx("button",{type:"button",className:fn.segment,"aria-pressed":R===Y,onClick:()=>N(Y),children:X},Y))})]}),u.jsx("a",{href:"/leetcode-pattern-drill/",className:fn.wordmark,onClick:j,children:u.jsx("h1",{className:fn.title,children:"Pattern Drill"})}),u.jsxs("div",{className:fn.tools,children:[u.jsxs("label",{className:fn.select,children:[u.jsx("span",{className:fn.visuallyHidden,children:"Template language"}),u.jsx("select",{value:B,onChange:H,children:rf.map(Y=>u.jsx("option",{value:Y,children:zv[Y]},Y))}),u.jsx("svg",{className:fn.selectChevron,viewBox:"0 0 12 12","aria-hidden":"true",children:u.jsx("path",{d:"M2.5 4.5 6 8l3.5-3.5"})})]}),u.jsx(Sv,{}),u.jsx(Mv,{}),u.jsx("a",{href:"https://github.com/Tyler-Reagan/leetcode-pattern-drill","aria-label":"GitHub source",className:fn.iconLink,target:"_blank",rel:"noopener noreferrer",children:u.jsx(Cv,{})})]})]})})}const jv="_sidebar_u19dm_1",Dv="_exit_u19dm_17",qv="_hide_u19dm_20",Bv="_heading_u19dm_29",Uv="_scrollContainer_u19dm_41",Ss={sidebar:jv,exit:Dv,hide:qv,heading:Bv,scrollContainer:Uv};var to={},Ep;function Hv(){if(Ep)return to;Ep=1,to.match=A,to.parse=R;var l=/(?:(only|not)?\s*([^\s\(\)]+)(?:\s*and)?\s*)?(.+)?/i,d=/\(\s*([^\s\:\)]+)\s*(?:\:\s*([^\s\)]+))?\s*\)/,f=/^(?:(min|max)-)?(.+)/,c=/(em|rem|px|cm|mm|in|pt|pc)?$/,x=/(dpi|dpcm|dppx)?$/;function A(j,b){return R(j).some(function(N){var H=N.inverse,Y=N.type==="all"||b.type===N.type;if(Y&&H||!(Y||H))return!1;var X=N.expressions.every(function($){var be=$.feature,de=$.modifier,fe=$.value,Ee=b[be];if(!Ee)return!1;switch(be){case"orientation":case"scan":return Ee.toLowerCase()===fe.toLowerCase();case"width":case"height":case"device-width":case"device-height":fe=U(fe),Ee=U(Ee);break;case"resolution":fe=B(fe),Ee=B(Ee);break;case"aspect-ratio":case"device-aspect-ratio":case"device-pixel-ratio":fe=L(fe),Ee=L(Ee);break;case"grid":case"color":case"color-index":case"monochrome":fe=parseInt(fe,10)||1,Ee=parseInt(Ee,10)||0;break}switch(de){case"min":return Ee>=fe;case"max":return Ee<=fe;default:return Ee===fe}});return X&&!H||!X&&H})}function R(j){return j.split(",").map(function(b){b=b.trim();var N=b.match(l),H=N[1],Y=N[2],X=N[3]||"",$={};return $.inverse=!!H&&H.toLowerCase()==="not",$.type=Y?Y.toLowerCase():"all",X=X.match(/\([^\)]+\)/g)||[],$.expressions=X.map(function(be){var de=be.match(d),fe=de[1].toLowerCase().match(f);return{modifier:fe[1],feature:fe[2],value:de[2]}}),$})}function L(j){var b=Number(j),N;return b||(N=j.match(/^(\d+)\s*\/\s*(\d+)$/),b=N[1]/N[2]),b}function B(j){var b=parseFloat(j),N=String(j).match(x)[1];switch(N){case"dpcm":return b/2.54;case"dppx":return b*96;default:return b}}function U(j){var b=parseFloat(j),N=String(j).match(c)[1];switch(N){case"em":return b*16;case"rem":return b*16;case"cm":return b*96/2.54;case"mm":return b*96/2.54/10;case"in":return b*96;case"pt":return b*72;case"pc":return b*72/12;default:return b}}return to}var Ic,Tp;function Yv(){if(Tp)return Ic;Tp=1;var l=Hv().match,d=typeof window<"u"?window.matchMedia:null;function f(x,A,R){var L=this,B;d&&!R&&(B=d.call(window,x)),B?(this.matches=B.matches,this.media=B.media,B.addListener(b)):(this.matches=l(x,A),this.media=x),this.addListener=U,this.removeListener=j,this.dispose=N;function U(H){B&&B.addListener(H)}function j(H){B&&B.removeListener(H)}function b(H){L.matches=H.matches,L.media=H.media}function N(){B&&B.removeListener(b)}}function c(x,A,R){return new f(x,A,R)}return Ic=c,Ic}var Gv=Yv();const Vv=wr(Gv);var Kv=/[A-Z]/g,Iv=/^ms-/,Qc={};function Qv(l){return"-"+l.toLowerCase()}function Xp(l){if(Qc.hasOwnProperty(l))return Qc[l];var d=l.replace(Kv,Qv);return Qc[l]=Iv.test(d)?"-"+d:d}function Xv(l,d){if(l===d)return!0;if(!l||!d)return!1;const f=Object.keys(l),c=Object.keys(d),x=f.length;if(c.length!==x)return!1;for(let A=0;A<x;A++){const R=f[A];if(l[R]!==d[R]||!Object.prototype.hasOwnProperty.call(d,R))return!1}return!0}var Xc={exports:{}},Jc,Np;function Jv(){if(Np)return Jc;Np=1;var l="SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";return Jc=l,Jc}var Zc,kp;function Zv(){if(kp)return Zc;kp=1;var l=Jv();function d(){}function f(){}return f.resetWarningCache=d,Zc=function(){function c(R,L,B,U,j,b){if(b!==l){var N=new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");throw N.name="Invariant Violation",N}}c.isRequired=c;function x(){return c}var A={array:c,bigint:c,bool:c,func:c,number:c,object:c,string:c,symbol:c,any:c,arrayOf:x,element:c,elementType:c,instanceOf:x,node:c,objectOf:x,oneOf:x,oneOfType:x,shape:x,exact:x,checkPropTypes:f,resetWarningCache:d};return A.PropTypes=A,A},Zc}var Ap;function Pv(){return Ap||(Ap=1,Xc.exports=Zv()()),Xc.exports}var Fv=Pv();const Ke=wr(Fv),Zn=Ke.oneOfType([Ke.string,Ke.number]),Jp={all:Ke.bool,grid:Ke.bool,aural:Ke.bool,braille:Ke.bool,handheld:Ke.bool,print:Ke.bool,projection:Ke.bool,screen:Ke.bool,tty:Ke.bool,tv:Ke.bool,embossed:Ke.bool},Wv={orientation:Ke.oneOf(["portrait","landscape"]),scan:Ke.oneOf(["progressive","interlace"]),aspectRatio:Ke.string,deviceAspectRatio:Ke.string,height:Zn,deviceHeight:Zn,width:Zn,deviceWidth:Zn,color:Ke.bool,colorIndex:Ke.bool,monochrome:Ke.bool,resolution:Zn,type:Object.keys(Jp)},{type:aT,...$v}=Wv,e0={minAspectRatio:Ke.string,maxAspectRatio:Ke.string,minDeviceAspectRatio:Ke.string,maxDeviceAspectRatio:Ke.string,minHeight:Zn,maxHeight:Zn,minDeviceHeight:Zn,maxDeviceHeight:Zn,minWidth:Zn,maxWidth:Zn,minDeviceWidth:Zn,maxDeviceWidth:Zn,minColor:Ke.number,maxColor:Ke.number,minColorIndex:Ke.number,maxColorIndex:Ke.number,minMonochrome:Ke.number,maxMonochrome:Ke.number,minResolution:Zn,maxResolution:Zn,...$v},n0={...Jp,...e0};var t0={all:n0};const a0=l=>`not ${l}`,i0=(l,d)=>{const f=Xp(l);return typeof d=="number"&&(d=`${d}px`),d===!0?f:d===!1?a0(f):`(${f}: ${d})`},r0=l=>l.join(" and "),s0=l=>{const d=[];return Object.keys(t0.all).forEach(f=>{const c=l[f];c!=null&&d.push(i0(f,c))}),r0(d)},l0=q.createContext(void 0),o0=l=>l.query||s0(l),Op=l=>l?Object.keys(l).reduce((f,c)=>(f[Xp(c)]=l[c],f),{}):void 0,Zp=()=>{const l=q.useRef(!1);return q.useEffect(()=>{l.current=!0},[]),l.current},u0=l=>{const d=q.useContext(l0),f=()=>Op(l)||Op(d),[c,x]=q.useState(f);return q.useEffect(()=>{const A=f();Xv(c,A)||x(A)},[l,d]),c},c0=l=>{const d=()=>o0(l),[f,c]=q.useState(d);return q.useEffect(()=>{const x=d();f!==x&&c(x)},[l]),f},f0=(l,d)=>{const f=()=>Vv(l,d||{},!!d),[c,x]=q.useState(f),A=Zp();return q.useEffect(()=>{if(A){const R=f();return x(R),()=>{R&&R.dispose()}}},[l,d]),c},d0=l=>{const[d,f]=q.useState(l.matches);return q.useEffect(()=>{const c=x=>{f(x.matches)};return l.addListener(c),f(l.matches),()=>{l.removeListener(c)}},[l]),d},Pp=(l,d,f)=>{const c=u0(d),x=c0(l);if(!x)throw new Error("Invalid or missing MediaQuery!");const A=f0(x,c),R=d0(A),L=Zp();return q.useEffect(()=>{L&&f&&f(R)},[R]),q.useEffect(()=>()=>{A&&A.dispose()},[]),R};function Fp(l,d){q.useEffect(()=>{const f=c=>{const x=c.target;(Array.isArray(l)?l:[l]).every(L=>L.current&&!L.current.contains(x))&&d()};return document.addEventListener("mousedown",f),()=>document.removeEventListener("mousedown",f)},[l,d])}const h0="_accordion_mpgt4_1",m0="_button_mpgt4_7",p0="_open_mpgt4_42",g0="_leaf_mpgt4_46",b0="_hint_mpgt4_51",v0="_content_mpgt4_64",Fa={accordion:h0,button:m0,open:p0,leaf:g0,hint:b0,content:v0};function y0(l){const d=parseFloat(l);return!isNaN(d)&&isFinite(d)}function Mp(l){return typeof l=="string"&&l[l.length-1]==="%"&&y0(l.substring(0,l.length-1))}function Pc(l,d,f){d===0&&!f&&l?.style&&l?.children.length>0&&(l.style.display="none")}function w0(l,d){d===0&&l?.style&&(l.style.display="")}const _0={animating:"rah-animating",animatingUp:"rah-animating--up",animatingDown:"rah-animating--down",animatingToHeightZero:"rah-animating--to-height-zero",animatingToHeightAuto:"rah-animating--to-height-auto",animatingToHeightSpecific:"rah-animating--to-height-specific",static:"rah-static",staticHeightZero:"rah-static--height-zero",staticHeightAuto:"rah-static--height-auto",staticHeightSpecific:"rah-static--height-specific"};function Cp(l,d){return[l.static,d===0&&l.staticHeightZero,typeof d=="number"&&d>0?l.staticHeightSpecific:null,d==="auto"&&l.staticHeightAuto].filter(f=>f).join(" ")}const S0=["animateOpacity","animationStateClasses","applyInlineTransitions","children","className","contentClassName","contentRef","delay","duration","easing","height","onHeightAnimationEnd","onHeightAnimationStart","style","disableDisplayNone"],x0=uo.forwardRef((l,d)=>{const{animateOpacity:f=!1,animationStateClasses:c={},applyInlineTransitions:x=!0,children:A,className:R="",contentClassName:L,delay:B=0,disableDisplayNone:U=!1,duration:j=500,easing:b="ease",height:N,onHeightAnimationEnd:H,onHeightAnimationStart:Y,style:X,contentRef:$}=l,be={...l};S0.forEach(z=>{delete be[z]});const de=q.useRef(N),fe=q.useRef(null),Ee=q.useRef(void 0),He=q.useRef(void 0),je=q.useRef({..._0,...c}),re=typeof window<"u",me=q.useRef(re&&window.matchMedia?window.matchMedia("(prefers-reduced-motion)").matches:!1),Te=me.current?0:B,ye=me.current?0:j;let Qe=N,ln="visible";typeof N=="number"?(Qe=N<0?0:N,ln="hidden"):Mp(Qe)&&(Qe=N==="0%"?0:N,ln="hidden");const[Gn,Tn]=q.useState(Qe),[on,G]=q.useState(ln),[le,J]=q.useState(!1),[Ae,we]=q.useState(Cp(je.current,N));q.useEffect(()=>{Pc(fe.current,Gn,U)},[]),q.useEffect(()=>{if(N!==de.current&&fe.current){w0(fe.current,de.current),fe.current.style.overflow="hidden";const z=fe.current.offsetHeight;fe.current.style.overflow="";const ie=ye+Te;let Z,oe,Me="hidden",Ne;const ee=de.current==="auto";typeof N=="number"?(Z=N<0?0:N,oe=Z):Mp(N)?(Z=N==="0%"?0:N,oe=Z):(Z=z,oe="auto",Me=void 0),ee&&(oe=Z,Z=z);const ue=[je.current.animating,(de.current==="auto"||N<de.current)&&je.current.animatingUp,(N==="auto"||N>de.current)&&je.current.animatingDown,oe===0&&je.current.animatingToHeightZero,oe==="auto"&&je.current.animatingToHeightAuto,typeof oe=="number"&&oe>0?je.current.animatingToHeightSpecific:null].filter(Wa=>Wa).join(" "),Pn=Cp(je.current,oe);Tn(Z),G("hidden"),J(!ee),we(ue),clearTimeout(He.current),clearTimeout(Ee.current),ee?(Ne=!0,He.current=setTimeout(()=>{Tn(oe),G(Me),J(Ne),Y?.(oe),Ee.current=setTimeout(()=>{J(!1),we(Pn),Pc(fe.current,oe,U),H?.(oe)},ie)},50)):(Y?.(Z),He.current=setTimeout(()=>{Tn(oe),G(Me),J(!1),we(Pn),N!=="auto"&&Pc(fe.current,Z,U),H?.(Z)},ie))}return de.current=Qe,()=>{clearTimeout(He.current),clearTimeout(Ee.current)}},[N]);const sn={...X,height:Gn,overflow:on||X?.overflow};le&&x&&(sn.transition=`height ${ye}ms ${b} ${Te}ms`,X?.transition&&(sn.transition=`${X.transition}, ${sn.transition}`),sn.WebkitTransition=sn.transition);const pn={};f&&(pn.transition=`opacity ${ye}ms ${b} ${Te}ms`,pn.WebkitTransition=pn.transition,Gn===0&&(pn.opacity=0));const g=typeof be["aria-hidden"]<"u"?be["aria-hidden"]:N===0;return uo.createElement("div",{...be,"aria-hidden":g,className:`${Ae} ${R}`,style:sn,ref:d},uo.createElement("div",{className:L,style:pn,ref:z=>{fe.current=z,$&&($.current=z)}},A))});function E0(){return u.jsx("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"black",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:u.jsx("polyline",{points:"6 9 12 15 18 9"})})}const co="pd-nav-link";function Wp(l,d){const{view:f,setView:c}=fo(),[x,A]=q.useState(()=>window.location.hash);return q.useEffect(()=>{const B=()=>A(window.location.hash);return window.addEventListener(co,B),window.addEventListener("hashchange",B),()=>{window.removeEventListener(co,B),window.removeEventListener("hashchange",B)}},[]),{isCurrent:f!=="finder"&&x===l,onClick:B=>{B.preventDefault(),window.history.replaceState({},"",l),window.dispatchEvent(new Event(co)),d?.(),of();const U=lf()-2;f==="finder"?(c("cheatsheet"),gv(l,U)):ho(l,U)}}}function T0({title:l,children:d}){const[f,c]=q.useState(!1),x=f?"auto":0,A=Ue(Fa.button,f&&Fa.open),R=()=>c(!f);return u.jsxs("div",{className:Fa.accordion,children:[u.jsxs("button",{type:"button",className:A,onClick:R,"aria-expanded":f,children:[u.jsx("span",{children:l}),u.jsx(E0,{})]}),u.jsx(x0,{animateOpacity:!0,height:x,duration:400,children:u.jsx("div",{className:Fa.content,children:d})})]})}function N0({href:l,title:d,hint:f}){const{isCurrent:c,onClick:x}=Wp(l);return u.jsx("div",{className:Fa.accordion,children:u.jsxs("a",{href:l,"data-toc-link":!0,className:Ue(Fa.button,Fa.leaf),"aria-current":c?"location":void 0,"aria-keyshortcuts":f,onClick:x,children:[u.jsx("span",{children:d}),f&&u.jsx("span",{className:Fa.hint,"aria-hidden":"true",children:f})]})})}const k0="_linkWrapper_lvxoz_1",A0="_link_lvxoz_1",Rp={linkWrapper:k0,link:A0},O0="_tooltip_cgi4r_1",M0="_exit_cgi4r_15",C0="_text_cgi4r_28",Fc={tooltip:O0,exit:M0,text:C0};var R0=Gp();const z0=wr(R0);function L0({anchorRef:l,content:d,showTooltip:f}){const c=q.useRef(null),[x,A]=q.useState(null),[R,L]=q.useState(!1),B=Ue(Fc.tooltip,!f&&Fc.exit),U=()=>L(!1),j=()=>{f||L(!0)};return q.useEffect(()=>{if(!f||!l.current)return;const b=l.current.getBoundingClientRect(),N=c.current?.offsetHeight??0,H=b.left+window.scrollX,Y=b.top+window.scrollY-N-4;A({top:Y,left:H})},[f]),(f||!R)&&l.current&&z0.createPortal(u.jsx("div",{ref:c,className:B,style:x??{},onAnimationStart:U,onAnimationEnd:j,children:u.jsx("span",{className:Fc.text,children:d})}),document.body)}function j0({href:l,description:d}){const f=q.useRef(null),[c,x]=q.useState(!1),A=q.useRef(void 0),R=()=>{clearTimeout(A.current),x(!1)},{isCurrent:L,onClick:B}=Wp(l,R),U=()=>{clearTimeout(A.current),A.current=setTimeout(()=>x(!0),700)};return q.useEffect(()=>()=>clearTimeout(A.current),[]),u.jsxs("div",{className:Rp.linkWrapper,children:[u.jsx("a",{ref:f,href:l,className:Rp.link,onClick:B,"data-toc-link":!0,"aria-current":L?"location":void 0,"aria-description":d,onMouseEnter:U,onMouseLeave:R,children:d}),u.jsx(L0,{anchorRef:f,content:d,showTooltip:c})]})}function D0({entries:l}){return u.jsx(u.Fragment,{children:l.map(d=>d.links?u.jsx(T0,{title:d.title,children:d.links.map(f=>u.jsx(j0,{href:f.href,description:f.label},f.href))},d.title):d.href?u.jsx(N0,{href:d.href,title:d.title,hint:d.hint},d.href):null)})}const q0=[{title:"Big O",links:[{href:"#bigo-chart",label:"Time/Space Complexities"},{href:"#bigo-data-structure-operations-table",label:"Data Structure Operations"},{href:"#bigo-sorting-algorithms-table",label:"Sorting Algorithms"}]},{title:"Array",links:[{href:"#array-two-pointers-one-input",label:"two pointers: one input, opposite ends"},{href:"#array-two-pointers-two-inputs",label:"two pointers: two inputs, exhaust both"},{href:"#array-two-pointers-fast-slow-inplace",label:"two pointers: read/write in place"},{href:"#array-sliding-window",label:"sliding window"},{href:"#array-sliding-window-exactly-k",label:"sliding window: exactly K"},{href:"#array-prefix-sum",label:"prefix sum"},{href:"#array-string-building",label:"efficient string building"},{href:"#array-sort-first",label:"sort first, then scan (intervals)"}]},{title:"Hash Map",links:[{href:"#hashmap-find-number-of-subarrays",label:"find number of subarrays that fit an exact criteria"},{href:"#hashmap-sliding-window",label:"sliding window"},{href:"#hashmap-frequency",label:"hash map: frequency & complement lookup"}]},{title:"Linked List",links:[{href:"#linkedlist-fast-and-slow-pointer",label:"fast and slow pointer"},{href:"#linkedlist-reverse",label:"reverse linked list"},{href:"#linkedlist-merge-sorted",label:"merge two sorted lists"},{href:"#linkedlist-split-reverse-merge",label:"split, reverse second half, merge"}]},{title:"Stack",links:[{href:"#stack-matching",label:"stack: matching and saved state"},{href:"#stack-monotonic-increasing",label:"monotonic increasing stack"},{href:"#stack-monotonic-decreasing",label:"monotonic decreasing stack"}]},{title:"Queue",links:[{href:"#queue-monotonic-deque",label:"monotonic deque (sliding window max)"},{href:"#queue-design",label:"rolling queue (expire by window)"}]},{title:"Binary Tree",links:[{href:"#tree-dfs-recursive",label:"DFS (recursive)"},{href:"#tree-dfs-iterative",label:"DFS (iterative, in-order)"},{href:"#tree-bfs",label:"BFS"},{href:"#tree-bst-walk",label:"BST walk (search / insert / LCA)"}]},{title:"Graph",links:[{href:"#graph-dfs-recursive",label:"DFS (recursive)"},{href:"#graph-dfs-iterative",label:"DFS (iterative)"},{href:"#graph-bfs",label:"BFS"},{href:"#graph-multi-source-bfs",label:"Multi-source BFS"},{href:"#graph-dijkstra",label:"Dijkstra (shortest path)"},{href:"#graph-bellman-ford",label:"Bellman-Ford (shortest path)"},{href:"#graph-kahn",label:"Kahn (topological sort)"},{href:"#graph-kruskal",label:"Kruskal (mst)"},{href:"#graph-prim",label:"Prim (mst)"}]},{title:"Heap",links:[{href:"#heap-find-top-k-elements",label:"find top k elements with heap"},{href:"#heap-merge-k",label:"merge K sorted lists"},{href:"#heap-two-heaps",label:"two heaps (running median)"}]},{title:"Binary Search",links:[{href:"#binarysearch-binary-search",label:"binary search"},{href:"#binarysearch-duplicate-elements-left-insertion",label:"duplicate elements, left-most insertion point"},{href:"#binarysearch-duplicate-elements-right-insertion",label:"duplicate elements, right-most insertion point"},{href:"#binarysearch-greedy-minimum",label:"greedy (minimum)"},{href:"#binarysearch-greedy-maximum",label:"greedy (maximum)"}]},{title:"Backtracking",links:[{href:"#backtracking-backtracking",label:"backtracking"},{href:"#backtracking-pruning",label:"backtracking with pruning"}]},{title:"Dynamic Programming",links:[{href:"#dp-1d-variants",label:"1D DP variants"},{href:"#dp-top-down",label:"top-down DP"},{href:"#dp-bottom-up",label:"bottom-up DP"},{href:"#dp-kadane",label:"Kadane (max-sum subarray)"},{href:"#dp-unbounded-knapsack",label:"unbounded knapsack"},{href:"#dp-01-knapsack",label:"0/1 knapsack"},{href:"#dp-sequence-1d",label:"1D sequence DP (LIS)"},{href:"#dp-sequence-2d",label:"2D two-sequence DP (LCS)"}]},{title:"Greedy",links:[{href:"#greedy",label:"greedy (single-pass exchange)"}]},{title:"Bit Manipulation",links:[{href:"#bitmanipulation-test-kth-bit",label:"test kth bit"},{href:"#bitmanipulation-set-kth-bit",label:"set kth bit"},{href:"#bitmanipulation-clear-kth-bit",label:"clear kth bit"},{href:"#bitmanipulation-get-rightmost-bit",label:"get rightmost bit"},{href:"#bitmanipulation-count-set-bits",label:"count set bits"},{href:"#bitmanipulation-multiply-power-of-two",label:"multiply by 2^k"},{href:"#bitmanipulation-divide-power-of-two",label:"divide by 2^k"},{href:"#bitmanipulation-check-power-of-two",label:"check if number is power of 2"},{href:"#bitmanipulation-swap-variables",label:"swap two variables"}]},{title:"Matrix",links:[{href:"#matrix-create-copy",label:"create / copy"},{href:"#matrix-diagonals",label:"main / anti diagonals"},{href:"#matrix-rotate-transpose",label:"rotate / transpose"}]},{title:"Data Structures",links:[{href:"#ds-array",label:"array"},{href:"#ds-hash-map",label:"hashmap"},{href:"#ds-linked-list",label:"linked list"},{href:"#ds-doubly-linked-list",label:"doubly linked list"},{href:"#ds-binary-tree",label:"binary tree"},{href:"#ds-binary-search-tree",label:"binary search tree"},{href:"#ds-graph",label:"graph"},{href:"#ds-union-find",label:"union find"},{href:"#ds-union-find-optimized",label:"union find optimized"},{href:"#ds-trie",label:"trie"},{href:"#ds-lru-cache",label:"LRU cache (hash map + doubly linked list)"}]},{title:"Sorting Algorithms",links:[{href:"#sort-bubble",label:"bubble sort"},{href:"#sort-selection",label:"selection sort"},{href:"#sort-insertion",label:"insertion sort"},{href:"#sort-shell",label:"shell sort"},{href:"#sort-merge",label:"mergesort"},{href:"#sort-quick",label:"quicksort"},{href:"#sort-tim",label:"timsort"},{href:"#sort-heap",label:"heapsort"},{href:"#sort-counting",label:"counting sort"},{href:"#sort-bucket",label:"bucket sort"},{href:"#sort-radix",label:"radix sort"},{href:"#sort-cube",label:"cubesort"},{href:"#sort-bogo",label:"bogo sort"},{href:"#sort-pancake",label:"pancake sort"},{href:"#sort-sleep",label:"sleep sort"}]}],B0={E:"Easy",M:"Medium",H:"Hard"},Pt=([l,d,f,c,x,A])=>({n:l,lc:d,name:f,slug:c,difficulty:B0[x],ask:A}),Pa=[{id:"arrays-hashing",name:"Arrays & Hashing",why:"Trade memory for lookups. The first move on most problems.",problems:[[1,217,"Contains Duplicate","contains-duplicate","E","Does any value appear at least twice in the array?"],[2,242,"Valid Anagram","valid-anagram","E","Are two strings made of exactly the same letters?"],[3,1,"Two Sum","two-sum","E","Find the two numbers in an array that add up to a target."],[4,49,"Group Anagrams","group-anagrams","M","Group the strings that are anagrams of each other."],[5,347,"Top K Frequent Elements","top-k-frequent-elements","M","Return the k values that appear most often."],[6,36,"Valid Sudoku","valid-sudoku","M","Is a partly filled 9×9 board free of repeats in every row, column and box?"],[7,238,"Product of Array Except Self","product-of-array-except-self","M","For each index, the product of every other element, without division."],[8,128,"Longest Consecutive Sequence","longest-consecutive-sequence","M","Length of the longest run of consecutive integers, in O(n)."]].map(l=>Pt(l))},{id:"two-pointers",name:"Two Pointers",why:"Turn a nested loop into one pass from both ends.",problems:[[9,125,"Valid Palindrome","valid-palindrome","E","Is the string a palindrome, ignoring case and non-alphanumerics?"],[10,167,"Two Sum II - Input Array Is Sorted","two-sum-ii-input-array-is-sorted","M","Two Sum on a sorted array, using constant extra space."],[11,15,"3Sum","3sum","M","Find all unique triplets that sum to zero."],[12,11,"Container With Most Water","container-with-most-water","M","Pick two lines that, with the x-axis, hold the most water."]].map(l=>Pt(l))},{id:"sliding-window",name:"Sliding Window",why:"Grow right, shrink left, keep the window valid.",problems:[[13,121,"Best Time to Buy and Sell Stock","best-time-to-buy-and-sell-stock","E","Maximum profit from one buy followed by one sell."],[14,3,"Longest Substring Without Repeating Characters","longest-substring-without-repeating-characters","M","Length of the longest substring with no repeated characters."],[15,424,"Longest Repeating Character Replacement","longest-repeating-character-replacement","M","Longest substring that can become one repeated letter with at most k changes."]].map(l=>Pt(l))},{id:"stack",name:"Stack",why:"The most recent unresolved thing is the next one to resolve.",problems:[[16,20,"Valid Parentheses","valid-parentheses","E","Are all brackets closed in the right order?"],[17,155,"Min Stack","min-stack","M","Design a stack that returns its minimum in constant time."],[18,739,"Daily Temperatures","daily-temperatures","M","For each day, how many days until a warmer one?"]].map(l=>Pt(l))},{id:"binary-search",name:"Binary Search",why:"Discard half the space per step, even when the array is rotated.",problems:[[19,704,"Binary Search","binary-search","E","Find a target in a sorted array in O(log n)."],[20,153,"Find Minimum in Rotated Sorted Array","find-minimum-in-rotated-sorted-array","M","Find the smallest value in a sorted array rotated at an unknown point."],[21,33,"Search in Rotated Sorted Array","search-in-rotated-sorted-array","M","Find a target in a rotated sorted array in O(log n)."]].map(l=>Pt(l))},{id:"linked-list",name:"Linked List",why:"Pointer surgery: dummy heads, fast and slow, reversal.",problems:[[22,206,"Reverse Linked List","reverse-linked-list","E","Reverse a singly linked list."],[23,21,"Merge Two Sorted Lists","merge-two-sorted-lists","E","Merge two sorted lists into one sorted list."],[24,143,"Reorder List","reorder-list","M","Reorder L0 → L1 → … → Ln into L0 → Ln → L1 → Ln-1 → …, in place."],[25,19,"Remove Nth Node From End of List","remove-nth-node-from-end-of-list","M","Remove the nth node from the end of a list in one pass."],[26,141,"Linked List Cycle","linked-list-cycle","E","Does a linked list contain a cycle?"],[27,146,"LRU Cache","lru-cache","M","Design a cache that evicts the least recently used key, with O(1) operations."]].map(l=>Pt(l))},{id:"tree-recursion",name:"Tree Recursion",why:"Solve the subtree, then combine at the node.",problems:[[28,226,"Invert Binary Tree","invert-binary-tree","E","Mirror a binary tree left to right."],[29,104,"Maximum Depth of Binary Tree","maximum-depth-of-binary-tree","E","How many levels deep is a binary tree?"],[30,543,"Diameter of Binary Tree","diameter-of-binary-tree","E","Length of the longest path between any two nodes in a tree."],[31,110,"Balanced Binary Tree","balanced-binary-tree","E","Do all nodes have left and right subtree heights that differ by at most one?"],[32,100,"Same Tree","same-tree","E","Are two binary trees identical in shape and values?"],[33,572,"Subtree of Another Tree","subtree-of-another-tree","E","Does one tree appear as a subtree of another?"]].map(l=>Pt(l))},{id:"tree-traversal-bst",name:"Traversal & BST",why:"Pick the traversal that carries the state you need.",problems:[[34,235,"Lowest Common Ancestor of a Binary Search Tree","lowest-common-ancestor-of-a-binary-search-tree","M","Find the lowest common ancestor of two nodes in a binary search tree."],[35,102,"Binary Tree Level Order Traversal","binary-tree-level-order-traversal","M","Return the node values level by level."],[36,199,"Binary Tree Right Side View","binary-tree-right-side-view","M","Which nodes are visible when looking at a tree from the right?"],[37,1448,"Count Good Nodes in Binary Tree","count-good-nodes-in-binary-tree","M","Count the nodes that are no smaller than any ancestor on their path from the root."],[38,98,"Validate Binary Search Tree","validate-binary-search-tree","M","Is a binary tree a valid binary search tree?"],[39,230,"Kth Smallest Element in a BST","kth-smallest-element-in-a-bst","M","Return the kth smallest value in a binary search tree."]].map(l=>Pt(l))},{id:"heap",name:"Heap",why:"Keep only the k best, or always the next best.",problems:[[40,703,"Kth Largest Element in a Stream","kth-largest-element-in-a-stream","E","Return the kth largest value each time a new number arrives."],[41,1046,"Last Stone Weight","last-stone-weight","E","Repeatedly smash the two heaviest stones together; what weight is left?"],[42,215,"Kth Largest Element in an Array","kth-largest-element-in-an-array","M","Return the kth largest element of an unsorted array."]].map(l=>Pt(l))},{id:"graphs",name:"Graphs",why:"Flood fill the grid, clone with a map, order with indegrees.",problems:[[43,200,"Number of Islands","number-of-islands","M","Count the islands in a grid of land and water."],[44,695,"Max Area of Island","max-area-of-island","M","Find the area of the largest island in a grid."],[45,133,"Clone Graph","clone-graph","M","Make a deep copy of a connected undirected graph."],[46,417,"Pacific Atlantic Water Flow","pacific-atlantic-water-flow","M","Which cells can send water to both the Pacific and the Atlantic?"],[47,130,"Surrounded Regions","surrounded-regions","M","Capture every region of O's completely surrounded by X's."],[48,207,"Course Schedule","course-schedule","M","Can all courses be finished, given their prerequisites?"],[49,210,"Course Schedule II","course-schedule-ii","M","Return a valid order to take all courses, if one exists."]].map(l=>Pt(l))}],xs=Pa.flatMap(l=>l.problems),U0=l=>`https://leetcode.com/problems/${l}/`,ao={total:xs.length,patterns:Pa.length,easy:xs.filter(l=>l.difficulty==="Easy").length,medium:xs.filter(l=>l.difficulty==="Medium").length,hard:xs.filter(l=>l.difficulty==="Hard").length},H0="_root_d9jt8_1",Y0="_h2_d9jt8_25",G0="_h3_d9jt8_35",V0="_lede_d9jt8_45",K0="_origin_d9jt8_52",I0="_srOnly_d9jt8_59",Q0="_ext_d9jt8_71",X0="_diff_d9jt8_83",J0="_pips_d9jt8_96",Z0="_pip_d9jt8_96",P0="_pipOn_d9jt8_108",F0="_easy_d9jt8_112",W0="_medium_d9jt8_116",$0="_hard_d9jt8_120",ey="_primary_d9jt8_124",ny="_ghost_d9jt8_148",ty="_a_d9jt8_167",ay="_aHead_d9jt8_176",iy="_aStats_d9jt8_181",ry="_aIndex_d9jt8_223",sy="_aSection_d9jt8_249",ly="_aStrip_d9jt8_255",oy="_aCount_d9jt8_280",uy="_aRows_d9jt8_289",cy="_aRow_d9jt8_289",fy="_aNum_d9jt8_312",dy="_aLc_d9jt8_325",hy="_aText_d9jt8_349",my="_aLink_d9jt8_355",py="_aMove_d9jt8_366",tn={root:H0,h2:Y0,h3:G0,lede:V0,origin:K0,srOnly:I0,ext:Q0,diff:X0,pips:J0,pip:Z0,pipOn:P0,easy:F0,medium:W0,hard:$0,primary:ey,ghost:ny,a:ty,aHead:ay,aStats:iy,aIndex:ry,aSection:sy,aStrip:ly,aCount:oy,aRows:uy,aRow:cy,aNum:fy,aLc:dy,aText:hy,aLink:my,aMove:py},gy="A curated list of LeetCode and data structure/algorithm problems designed around the 80/20 rule, focusing on high-impact topics that deliver 90–95% of the results needed for software engineering coding interviews.",xi=l=>`pareto-${l}`,by="Credit to Aman Manazir for coming up with this list.";function vy(){return u.jsx("svg",{className:tn.ext,viewBox:"0 0 12 12","aria-hidden":"true",children:u.jsx("path",{d:"M4.5 2.5h5v5M9.5 2.5 3 9"})})}const yy={Easy:1,Medium:2,Hard:3};function wy({d:l,label:d=!0}){return u.jsxs("span",{className:Ue(tn.diff,tn[l.toLowerCase()]),children:[u.jsx("span",{className:tn.pips,"aria-hidden":"true",children:[1,2,3].map(f=>u.jsx("span",{className:Ue(tn.pip,f<=yy[l]&&tn.pipOn)},f))}),u.jsx("span",{className:d?tn.diffLabel:tn.srOnly,children:l})]})}const _y="1234567890",Sy=Pa.map((l,d)=>({title:l.name,href:`#${xi(l.id)}`,hint:_y[d]}));function xy({hamburgerButtonRef:l}){const d=q.useRef(null),{isSidebarOpen:f,showSidebar:c,hideSidebar:x}=sf(),{view:A}=fo(),[R,L]=q.useState(()=>!f),B=A==="pareto"?"Pareto Set":"Reference",U=Ue(Ss.sidebar,!f&&Ss.exit,!f&&R&&Ss.hide),j=X=>{X&&f?x():!X&&!f&&A!=="finder"&&c()};q.useEffect(()=>{A==="finder"&&f&&x()},[A,f,x]);const b=Pp({maxWidth:768},void 0,j),N=()=>{b&&f&&x()},H=()=>L(!1),Y=()=>{f||L(!0)};return Fp([d,l],N),u.jsxs("nav",{ref:d,id:"sidebar-sections","aria-label":`${B} sections`,className:U,onAnimationStart:H,onAnimationEndCapture:Y,children:[u.jsx("h2",{className:Ss.heading,children:B}),u.jsx("div",{className:Ss.scrollContainer,children:u.jsx(D0,{entries:A==="pareto"?Sy:q0})})]})}function Ey(){const l=q.useRef(null);return u.jsxs("div",{id:"AppBar",children:[u.jsx(Lv,{forwardedRef:l}),u.jsx(xy,{hamburgerButtonRef:l})]})}const Ty="_main_bsmjw_1",Ny="_sidebarHidden_bsmjw_12",zp={main:Ty,sidebarHidden:Ny},ky="_finder_1eurr_1",Ay="_mapMode_1eurr_15",Oy="_log_1eurr_42",My="_logHead_1eurr_51",Cy="_logHint_1eurr_61",Ry="_logRows_1eurr_67",zy="_row_1eurr_79",Ly="_rowNum_1eurr_93",jy="_rowBack_1eurr_97",Dy="_rowNumDashed_1eurr_119",qy="_rowText_1eurr_123",By="_rowQuestion_1eurr_130",Uy="_rowCue_1eurr_140",Hy="_rowLive_1eurr_157",Yy="_rowReady_1eurr_167",Gy="_rowCurrent_1eurr_171",Vy="_rowResult_1eurr_172",Ky="_rowFault_1eurr_187",Iy="_nextWrap_1eurr_195",Qy="_nextCheck_1eurr_199",Xy="_nextLabel_1eurr_210",Jy="_line_1eurr_218",Zy="_stops_1eurr_222",Py="_stop_1eurr_222",Fy="_dashedNext_1eurr_251",Wy="_dot_1eurr_255",$y="_answered_1eurr_265",ew="_current_1eurr_269",nw="_reached_1eurr_270",tw="_end_1eurr_274",aw="_fault_1eurr_279",iw="_stopInner_1eurr_284",rw="_stopButton_1eurr_285",sw="_cue_1eurr_303",lw="_card_1eurr_313",ow="_strip_1eurr_328",uw="_stripEnd_1eurr_348",cw="_mapStatus_1eurr_359",fw="_seg_1eurr_372",dw="_segButton_1eurr_381",hw="_segOn_1eurr_410",mw="_mapFallback_1eurr_416",pw="_stripTitle_1eurr_420",gw="_stripValue_1eurr_430",bw="_timer_1eurr_436",vw="_cells_1eurr_443",yw="_cell_1eurr_443",ww="_colon_1eurr_449",_w="_signCell_1eurr_474",Sw="_timerCaption_1eurr_495",xw="_idle_1eurr_505",Ew="_ok_1eurr_509",Tw="_warn_1eurr_513",Nw="_over_1eurr_520",kw="_body_1eurr_532",Aw="_question_1eurr_546",Ow="_resultName_1eurr_547",Mw="_lead_1eurr_563",Cw="_actions_1eurr_575",Rw="_actionsPair_1eurr_581",zw="_primary_1eurr_585",Lw="_kbd_1eurr_618",jw="_options_1eurr_623",Dw="_option_1eurr_623",qw="_optionCue_1eurr_669",Bw="_footer_1eurr_692",Uw="_plain_1eurr_704",Hw="_fields_1eurr_744",Yw="_field_1eurr_744",Gw="_figure_1eurr_775",Vw="_okNote_1eurr_783",Kw="_overNote_1eurr_787",Iw="_summary_1eurr_792",Qw="_templates_1eurr_803",Xw="_note_1eurr_812",Jw="_commonProblems_1eurr_817",Zw="_commonProblemsLoose_1eurr_842",Pw="_commonProblemsNote_1eurr_847",Fw="_commonProblemsNum_1eurr_853",Ww="_docsLink_1eurr_859",$w="_srOnly_1eurr_870",e_="_turn_1eurr_1",n_="_cpNum_1eurr_912",t_="_cpLoose_1eurr_918",a_="_cpTiles_1eurr_922",i_="_cpTile_1eurr_922",r_="_toggleLabel_1eurr_940",s_="_toggleHidden_1eurr_947",k={finder:ky,mapMode:Ay,log:Oy,logHead:My,logHint:Cy,logRows:Ry,row:zy,rowNum:Ly,rowBack:jy,rowNumDashed:Dy,rowText:qy,rowQuestion:By,rowCue:Uy,rowLive:Hy,rowReady:Yy,rowCurrent:Gy,rowResult:Vy,rowFault:Ky,nextWrap:Iy,nextCheck:Qy,nextLabel:Xy,line:Jy,stops:Zy,stop:Py,dashedNext:Fy,dot:Wy,answered:$y,current:ew,reached:nw,end:tw,fault:aw,stopInner:iw,stopButton:rw,cue:sw,card:lw,strip:ow,stripEnd:uw,mapStatus:cw,seg:fw,segButton:dw,segOn:hw,mapFallback:mw,stripTitle:pw,stripValue:gw,timer:bw,cells:vw,cell:yw,colon:ww,signCell:_w,timerCaption:Sw,idle:xw,ok:Ew,warn:Tw,over:Nw,body:kw,question:Aw,resultName:Ow,lead:Mw,actions:Cw,actionsPair:Rw,primary:zw,kbd:Lw,options:jw,option:Dw,optionCue:qw,footer:Bw,plain:Uw,fields:Hw,field:Yw,figure:Gw,okNote:Vw,overNote:Kw,summary:Iw,templates:Qw,note:Xw,commonProblems:Jw,commonProblemsLoose:Zw,commonProblemsNote:Pw,commonProblemsNum:Fw,docsLink:Ww,srOnly:$w,turn:e_,cpNum:n_,cpLoose:t_,cpTiles:a_,cpTile:i_,toggleLabel:r_,toggleHidden:s_},_=(l,d,f,c=!1)=>c?{lc:l,name:d,slug:f,loose:c}:{lc:l,name:d,slug:f},Ei={rootId:"q-input",nodes:{"q-input":{id:"q-input",question:"What does the problem give you?",options:[{cue:"an array, a string, or a 2D board of values",next:"q-array"},{cue:"a linked list",next:"q-list"},{cue:"a binary tree or BST",next:"q-tree"},{cue:"a graph, edges, prerequisites, or a grid of cells you move between",next:"q-graph"},{cue:"a data stream, or a design-a-class prompt",next:"q-design"},{cue:"an integer n, or work done on its individual bits",next:"q-number"}]},"q-array":{id:"q-array",question:"What does it ask about the array or string?",options:[{cue:"a contiguous subarray or substring, or range sums or products",next:"q-subarray"},{cue:"a pair or triplet that hits a target or scores best, a palindrome, or an in-place edit",next:"q-pointers"},{cue:"searching a sorted or rotated array, or the smallest or largest value that works",next:"q-search"},{cue:"the next greater or smaller element of each item",next:"q-mono"},{cue:"counts, duplicates, membership, top K or repeated largest, brackets, words",next:"q-lookup"},{cue:"choices over elements: generate them all, or find the best or count the ways",next:"q-choices"},{cue:"intervals with a start and an end",next:"sort-first"}]},"q-subarray":{id:"q-subarray",question:"What does it want from the subarray or substring?",options:[{cue:"sum or average of each size-K window",next:"sliding-window-fixed"},{cue:"longest or shortest window that meets a rule",next:"q-window-variable"},{cue:"count subarrays with exactly K distinct or odd",next:"sliding-window-exactly-k"},{cue:"a sum or product over a range: equal to K, between i and j, or everything except one index",next:"q-prefix"},{cue:"maximum sum subarray of any length",next:"dp-kadane"},{cue:"max or min inside each size-K window",next:"monotonic-deque"}]},"q-window-variable":{id:"q-window-variable",question:"What does the window rule check?",options:[{cue:"sum or product vs a target, with non-negative numbers",next:"sliding-window-variable"},{cue:"which characters the window holds, and how many of each",next:"hashmap-sliding-window"}]},"q-prefix":{id:"q-prefix",question:"What kind of range-total question?",options:[{cue:"many queries for the sum between index i and j",next:"prefix-sum-range"},{cue:"for each index, a total of everything except that index",next:"prefix-sum-range"},{cue:"count or longest subarrays with sum K, when values can be negative",next:"prefix-sum-hashmap"}]},"q-pointers":{id:"q-pointers",question:"What kind of pair, check, or edit?",options:[{cue:"a pair or triplet that hits a target, when the array is sorted or the values matter, not their positions",next:"two-pointers-converging"},{cue:"a palindrome or other mirror-image check",next:"two-pointers-converging"},{cue:"the best pair where how far apart they are is part of the score",next:"two-pointers-converging"},{cue:"the largest rise from an earlier element to a later one",next:"dp-kadane"},{cue:"walking two separate inputs together",next:"two-pointers-two-inputs"},{cue:"rewriting the array in place, keeping some elements and moving or dropping the rest",next:"two-pointers-fast-slow-inplace"},{cue:"two numbers that hit a target in an unsorted array, returning their original positions",next:"hashmap-frequency"}]},"q-search":{id:"q-search",question:"What are you searching for?",options:[{cue:"a given value, or the minimum, in a sorted or rotated array",next:"binary-search-classic"},{cue:"first position of X, or where to insert X",next:"binary-search-left-bound"},{cue:"last position of X, or count of elements <= X",next:"binary-search-right-bound"},{cue:"smallest capacity or speed that works (minimize the max)",next:"binary-search-answer-minimize"},{cue:"largest distance or size that works (maximize the min)",next:"binary-search-answer-maximize"}]},"q-mono":{id:"q-mono",question:"What do you need for each element?",options:[{cue:"the next greater element for each item",next:"monotonic-stack-decreasing"},{cue:"the next smaller element for each item",next:"monotonic-stack-increasing"},{cue:"max or min inside each size-K window",next:"monotonic-deque"}]},"q-lookup":{id:"q-lookup",question:"What do you need to do with the data?",options:[{cue:"counting or grouping items that match",next:"hashmap-frequency"},{cue:"whether a value, or the value next to it, is present, in linear time",next:"hashmap-frequency"},{cue:"the K best items, or the Kth one, by size or frequency",next:"heap-top-k"},{cue:"repeatedly take the largest values, combine them, and put the result back",next:"heap-top-k"},{cue:"matching or nested structure, where the last thing opened closes first",next:"stack-matching"},{cue:"prefix lookups over a word list",next:"trie"},{cue:"building an output string piece by piece",next:"string-building"},{cue:"operating on the bits of numbers",next:"bit-manipulation"}]},"q-choices":{id:"q-choices",question:"What are you trying to do with the choices?",options:[{cue:"generate every subset, permutation, or combination",next:"q-backtrack"},{cue:"best cost, or number of ways, over the choices",next:"q-dp"},{cue:"a locally best move each step is enough",next:"greedy"}]},"q-backtrack":{id:"q-backtrack",question:"Can a partial choice be rejected early?",options:[{cue:"no, every candidate has to be generated",next:"backtracking"},{cue:"yes, a constraint lets you reject a partial choice early",next:"backtracking-pruning"}]},"q-dp":{id:"q-dp",question:"What do the choices look like?",options:[{cue:"items you can reuse any number of times",next:"dp-unbounded-knapsack"},{cue:"each item can be used at most once",next:"dp-01-knapsack"},{cue:"ordering or matching within one or two sequences",next:"dp-sequences"},{cue:"something else, where each state depends on earlier states",next:"q-dp-style"}]},"q-dp-style":{id:"q-dp-style",question:"Which way is the recurrence easier to write?",options:[{cue:"recurse from a state and cache the result",next:"dp-top-down"},{cue:"fill dp[i] or dp[r][c] from earlier cells",next:"dp-bottom-up"}]},"q-list":{id:"q-list",question:"What do you do with the list?",options:[{cue:"a cycle, the middle, or a position counted from the end",next:"linked-list-fast-slow"},{cue:"interleave or compare the front half with the back half",next:"linked-list-split-reverse-merge"},{cue:"reverse the list, a sublist, or k-groups",next:"linked-list-reverse"},{cue:"merge two sorted lists",next:"linked-list-merge-sorted"},{cue:"merge K sorted lists",next:"heap-merge-k"}]},"q-tree":{id:"q-tree",question:"What does it ask about the tree?",options:[{cue:"what the tree looks like level by level, or from one side",next:"tree-bfs"},{cue:"a measure of the whole tree, like its height, balance, or longest path",next:"tree-dfs-recursive"},{cue:"a change made at every node, or whether two trees match or one appears inside the other",next:"tree-dfs-recursive"},{cue:"a check at each node against its ancestors on the path from the root",next:"tree-dfs-recursive"},{cue:"find, insert, or delete a value in a BST, or the lowest node above two given nodes",next:"bst-walk"},{cue:"a BST's values in sorted order, one at a time or up to the kth",next:"tree-dfs-iterative"}]},"q-graph":{id:"q-graph",question:"What does it ask about the graph or grid?",options:[{cue:"everything connected to a start: count regions, measure them, or copy them",next:"graph-dfs"},{cue:"which cells connect to the edge of the grid",next:"graph-dfs"},{cue:"shortest path or minimum steps",next:"q-shortest"},{cue:"an order that respects prerequisites, or proof that none exists",next:"topological-sort"},{cue:"whether two items are already in the same group, or an edge closes an undirected cycle",next:"union-find"},{cue:"minimum cost to connect all points",next:"mst"},{cue:"a grid where you can only move right or down",next:"q-dp"}]},"q-shortest":{id:"q-shortest",question:"What kind of shortest path?",options:[{cue:"unweighted edges, from one start",next:"graph-bfs-shortest-path"},{cue:"spreads from many sources at once",next:"multi-source-bfs"},{cue:"weighted edges",next:"shortest-path-weighted"}]},"q-design":{id:"q-design",question:"What must the structure support?",options:[{cue:"median of a data stream",next:"two-heaps"},{cue:"the Kth largest of the values so far, after each new value",next:"heap-top-k"},{cue:"only the items from a recent time span or the last N arrivals, or a fixed-size queue",next:"queue-design"},{cue:"constant-time lookup plus keeping items ordered by when they were last used",next:"design-hashmap-linked-list"},{cue:"storing words so prefix and exact lookups are fast",next:"trie"},{cue:"a stack that also answers a question about its contents, like its minimum, in constant time",next:"stack-matching"},{cue:"stepping back through a history of actions",next:"stack-matching"}]},"q-number":{id:"q-number",question:"What does it ask about n?",options:[{cue:"bit-level properties of n",next:"bit-manipulation"},{cue:"the nth term defined by earlier terms",next:"q-dp"},{cue:"the largest x whose square is still at most n",next:"binary-search-answer-maximize"},{cue:"guess the number in 1..n",next:"binary-search-classic"}]}},leaves:{"two-pointers-converging":{id:"two-pointers-converging",name:"Two pointers, converging",pattern:"Two Pointers",summary:"Sorted array pairs/triplets, palindromes, in-place reversal. Start at both ends and move the pointer whose side cannot be part of the answer.",docsUrl:"https://resources.devweekends.com/dsa-patterns/two-pointers",problems:[_(167,"Two Sum II - Input Array Is Sorted","two-sum-ii-input-array-is-sorted"),_(15,"3Sum","3sum"),_(11,"Container With Most Water","container-with-most-water"),_(125,"Valid Palindrome","valid-palindrome")],templateIds:["two-pointers-one-input"]},"two-pointers-two-inputs":{id:"two-pointers-two-inputs",name:"Two pointers, two inputs",pattern:"Two Pointers",summary:"Merge sorted arrays, subsequence checks. One pointer per input; advance the one whose element is consumed.",docsUrl:"https://resources.devweekends.com/dsa-patterns/two-pointers",problems:[_(88,"Merge Sorted Array","merge-sorted-array"),_(392,"Is Subsequence","is-subsequence"),_(986,"Interval List Intersections","interval-list-intersections")],templateIds:["two-pointers-two-inputs"]},"two-pointers-fast-slow-inplace":{id:"two-pointers-fast-slow-inplace",name:"Two pointers, read/write in place",pattern:"Two Pointers",summary:"Remove duplicates, move zeroes, partition in O(1) space. A fast pointer reads every element; a slow pointer marks where the next kept element is written.",docsUrl:"https://resources.devweekends.com/dsa-patterns/two-pointers",problems:[_(26,"Remove Duplicates from Sorted Array","remove-duplicates-from-sorted-array"),_(283,"Move Zeroes","move-zeroes"),_(27,"Remove Element","remove-element"),_(75,"Sort Colors","sort-colors")],templateIds:["two-pointers-fast-slow-inplace"]},"sliding-window-fixed":{id:"sliding-window-fixed",name:"Sliding window, fixed size",pattern:"Sliding Window",summary:"Every window of exactly K elements. Add the entering element and remove the leaving one so each step is O(1).",docsUrl:"https://resources.devweekends.com/dsa-patterns/sliding-window",problems:[_(643,"Maximum Average Subarray I","maximum-average-subarray-i"),_(1456,"Maximum Number of Vowels in a Substring of Given Length","maximum-number-of-vowels-in-a-substring-of-given-length")],templateIds:["sliding-window"]},"sliding-window-variable":{id:"sliding-window-variable",name:"Sliding window, variable size",pattern:"Sliding Window",summary:"Longest/shortest subarray meeting a sum-style rule with non-negative values. Expand right, shrink left while the window is invalid (or while valid, for shortest).",docsUrl:"https://resources.devweekends.com/dsa-patterns/sliding-window",problems:[_(209,"Minimum Size Subarray Sum","minimum-size-subarray-sum"),_(713,"Subarray Product Less Than K","subarray-product-less-than-k"),_(1004,"Max Consecutive Ones III","max-consecutive-ones-iii")],templateIds:["sliding-window"]},"sliding-window-exactly-k":{id:"sliding-window-exactly-k",name:"Sliding window, exactly K",pattern:"Sliding Window",summary:'"Exactly K" is not monotonic, so count it as atMost(K) - atMost(K-1), each a standard variable window.',docsUrl:"https://resources.devweekends.com/dsa-patterns/sliding-window",problems:[_(992,"Subarrays with K Different Integers","subarrays-with-k-different-integers"),_(1248,"Count Number of Nice Subarrays","count-number-of-nice-subarrays"),_(930,"Binary Subarrays With Sum","binary-subarrays-with-sum")],templateIds:["sliding-window-exactly-k"]},"prefix-sum-range":{id:"prefix-sum-range",name:"Prefix sum, range queries",pattern:"Prefix Sum",summary:"Range totals on a fixed array, or for each index the total of everything before and after it. Precompute prefix (and suffix) sums or products; each answer is then O(1), e.g. prefix[j+1] - prefix[i].",docsUrl:"https://resources.devweekends.com/dsa-patterns/prefix-sum",problems:[_(303,"Range Sum Query - Immutable","range-sum-query-immutable"),_(304,"Range Sum Query 2D - Immutable","range-sum-query-2d-immutable"),_(238,"Product of Array Except Self","product-of-array-except-self"),_(724,"Find Pivot Index","find-pivot-index")],templateIds:["prefix-sum"]},"prefix-sum-hashmap":{id:"prefix-sum-hashmap",name:"Prefix sum, hash map",pattern:"Prefix Sum",summary:"Count or find subarrays with sum K when negatives break sliding window. Store prefix-sum counts (seeded with {0: 1}) and look up prefix - K.",docsUrl:"https://resources.devweekends.com/dsa-patterns/prefix-sum",problems:[_(560,"Subarray Sum Equals K","subarray-sum-equals-k"),_(525,"Contiguous Array","contiguous-array"),_(974,"Subarray Sums Divisible by K","subarray-sums-divisible-by-k")],templateIds:["hashmap-find-number-of-subarrays"]},"string-building":{id:"string-building",name:"String building",pattern:"String",summary:"Producing a new string piece by piece. Append to a list or builder and join once at the end; repeated concatenation is O(n^2).",docsUrl:"https://resources.devweekends.com/dsa-patterns/stack",problems:[_(151,"Reverse Words in a String","reverse-words-in-a-string"),_(443,"String Compression","string-compression"),_(1768,"Merge Strings Alternately","merge-strings-alternately")],templateIds:["string-building"]},"binary-search-classic":{id:"binary-search-classic",name:"Binary search, find target",pattern:"Binary Search",summary:"Find an exact value in a sorted (or rotated) space. Halve the range each step by comparing the middle with the target.",docsUrl:"https://resources.devweekends.com/dsa-patterns/binary-search",problems:[_(704,"Binary Search","binary-search"),_(153,"Find Minimum in Rotated Sorted Array","find-minimum-in-rotated-sorted-array"),_(33,"Search in Rotated Sorted Array","search-in-rotated-sorted-array"),_(74,"Search a 2D Matrix","search-a-2d-matrix")],templateIds:["binary-search"]},"binary-search-left-bound":{id:"binary-search-left-bound",name:"Binary search, left bound",pattern:"Binary Search",summary:"First position of X or its insertion point. Keep searching left when nums[mid] >= X to land on the leftmost index.",docsUrl:"https://resources.devweekends.com/dsa-patterns/binary-search",problems:[_(35,"Search Insert Position","search-insert-position"),_(278,"First Bad Version","first-bad-version"),_(34,"Find First and Last Position of Element in Sorted Array","find-first-and-last-position-of-element-in-sorted-array")],templateIds:["binary-search-left-insertion"]},"binary-search-right-bound":{id:"binary-search-right-bound",name:"Binary search, right bound",pattern:"Binary Search",summary:"Last position of X, or count of elements <= X. Search for the insertion point after every copy of X (go right when nums[mid] <= X).",docsUrl:"https://resources.devweekends.com/dsa-patterns/binary-search",problems:[_(34,"Find First and Last Position of Element in Sorted Array","find-first-and-last-position-of-element-in-sorted-array"),_(744,"Find Smallest Letter Greater Than Target","find-smallest-letter-greater-than-target")],templateIds:["binary-search-right-insertion"]},"binary-search-answer-minimize":{id:"binary-search-answer-minimize",name:"Binary search on answer, minimum",pattern:"Binary Search",summary:"Smallest value that still works (min capacity, min speed, minimize the max). Binary search the answer range with a greedy feasibility check.",docsUrl:"https://resources.devweekends.com/dsa-patterns/binary-search",problems:[_(875,"Koko Eating Bananas","koko-eating-bananas"),_(1011,"Capacity To Ship Packages Within D Days","capacity-to-ship-packages-within-d-days"),_(410,"Split Array Largest Sum","split-array-largest-sum")],templateIds:["binary-search-greedy-minimum"]},"binary-search-answer-maximize":{id:"binary-search-answer-maximize",name:"Binary search on answer, maximum",pattern:"Binary Search",summary:"Largest value that still works (maximize the minimum distance). Binary search the answer range, keeping the best feasible value.",docsUrl:"https://resources.devweekends.com/dsa-patterns/binary-search",problems:[_(69,"Sqrt(x)","sqrtx"),_(1552,"Magnetic Force Between Two Balls","magnetic-force-between-two-balls"),_(2226,"Maximum Candies Allocated to K Children","maximum-candies-allocated-to-k-children")],templateIds:["binary-search-greedy-maximum"]},"sort-first":{id:"sort-first",name:"Sort first, then scan",pattern:"Sorting",summary:"Intervals, meetings, or anything easier in order. Sort (often by start or end), then apply a linear scan, greedy, heap, or two pointers.",docsUrl:"https://resources.devweekends.com/dsa-patterns/sorting",problems:[_(56,"Merge Intervals","merge-intervals"),_(435,"Non-overlapping Intervals","non-overlapping-intervals"),_(57,"Insert Interval","insert-interval")],templateIds:["sort-first"]},"hashmap-frequency":{id:"hashmap-frequency",name:"Hash map, lookup and frequency",pattern:"Hash Map",summary:"Counting, duplicates, anagrams, grouping, or unsorted two-sum. Store counts or complements so each lookup is O(1).",docsUrl:"https://resources.devweekends.com/dsa-patterns/hashmap",problems:[_(1,"Two Sum","two-sum"),_(217,"Contains Duplicate","contains-duplicate"),_(242,"Valid Anagram","valid-anagram"),_(49,"Group Anagrams","group-anagrams"),_(36,"Valid Sudoku","valid-sudoku"),_(128,"Longest Consecutive Sequence","longest-consecutive-sequence")],templateIds:["hashmap-frequency"]},"hashmap-sliding-window":{id:"hashmap-sliding-window",name:"Sliding window, hash map",pattern:"Sliding Window",summary:"Substring with no repeats, at most K distinct, or containing all of T. A frequency map tracks the window so you know when to shrink.",docsUrl:"https://resources.devweekends.com/dsa-patterns/sliding-window",problems:[_(3,"Longest Substring Without Repeating Characters","longest-substring-without-repeating-characters"),_(76,"Minimum Window Substring","minimum-window-substring"),_(424,"Longest Repeating Character Replacement","longest-repeating-character-replacement")],templateIds:["hashmap-sliding-window"]},"stack-matching":{id:"stack-matching",name:"Stack, matching and saved state",pattern:"Stack",summary:"Brackets, expression evaluation, path simplification, undo, or a stack that also tracks extra state. Push openings, or state alongside each value; pop when the match arrives or to restore earlier state.",docsUrl:"https://resources.devweekends.com/dsa-patterns/stack",problems:[_(20,"Valid Parentheses","valid-parentheses"),_(71,"Simplify Path","simplify-path"),_(155,"Min Stack","min-stack"),_(150,"Evaluate Reverse Polish Notation","evaluate-reverse-polish-notation")],templateIds:["stack-matching"]},"monotonic-stack-increasing":{id:"monotonic-stack-increasing",name:"Monotonic stack, increasing",pattern:"Monotonic Stack",summary:"Next/previous smaller element. Keep the stack increasing; a smaller arrival pops and resolves the taller entries.",docsUrl:"https://resources.devweekends.com/dsa-patterns/monotonic-stack",problems:[_(84,"Largest Rectangle in Histogram","largest-rectangle-in-histogram"),_(85,"Maximal Rectangle","maximal-rectangle")],templateIds:["stack-monotonic-increasing"]},"monotonic-stack-decreasing":{id:"monotonic-stack-decreasing",name:"Monotonic stack, decreasing",pattern:"Monotonic Stack",summary:"Next/previous greater element. Keep the stack decreasing; a larger arrival pops and resolves the smaller entries.",docsUrl:"https://resources.devweekends.com/dsa-patterns/monotonic-stack",problems:[_(739,"Daily Temperatures","daily-temperatures"),_(496,"Next Greater Element I","next-greater-element-i"),_(503,"Next Greater Element II","next-greater-element-ii"),_(901,"Online Stock Span","online-stock-span")],templateIds:["stack-monotonic-decreasing"]},"monotonic-deque":{id:"monotonic-deque",name:"Monotonic deque",pattern:"Monotonic Deque",summary:"Max or min of every window of size K. Keep a deque of indices in monotonic order; drop expired indices from the front.",docsUrl:"https://resources.devweekends.com/dsa-patterns/queue",problems:[_(239,"Sliding Window Maximum","sliding-window-maximum"),_(1438,"Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit","longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit")],templateIds:["queue-monotonic-deque"]},"queue-design":{id:"queue-design",name:"Queue design",pattern:"Queue",summary:"Rolling windows over recent items, rate limiting, fixed-size queues. FIFO of values or timestamps, evicting from the front as they expire.",docsUrl:"https://resources.devweekends.com/dsa-patterns/queue",problems:[_(933,"Number of Recent Calls","number-of-recent-calls"),_(622,"Design Circular Queue","design-circular-queue"),_(346,"Moving Average from Data Stream","moving-average-from-data-stream")],templateIds:["queue-design"]},"design-hashmap-linked-list":{id:"design-hashmap-linked-list",name:"Hash map + doubly linked list",pattern:"Design",summary:"Constant-time lookup plus constant-time reordering or eviction by recency. A hash map finds a key's node; a doubly linked list keeps items in recency order, oldest at one end.",docsUrl:"https://resources.devweekends.com/dsa-patterns/linked-list",problems:[_(146,"LRU Cache","lru-cache"),_(460,"LFU Cache","lfu-cache",!0)],templateIds:["ds-lru-cache"]},"heap-top-k":{id:"heap-top-k",name:"Heap, top K and repeated max",pattern:"Heap",summary:"K largest, K most frequent, Kth element (also in a stream), or taking the current largest again and again. A min-heap of size K for top K; a max-heap of everything when you must keep pulling the largest.",docsUrl:"https://resources.devweekends.com/dsa-patterns/heap",problems:[_(215,"Kth Largest Element in an Array","kth-largest-element-in-an-array"),_(347,"Top K Frequent Elements","top-k-frequent-elements"),_(703,"Kth Largest Element in a Stream","kth-largest-element-in-a-stream"),_(1046,"Last Stone Weight","last-stone-weight"),_(973,"K Closest Points to Origin","k-closest-points-to-origin")],templateIds:["heap-find-top-k-elements"]},"heap-merge-k":{id:"heap-merge-k",name:"Heap, merge K sorted",pattern:"Heap",summary:"Merge K sorted lists or streams. Push each head into a min-heap; pop the smallest and push its successor.",docsUrl:"https://resources.devweekends.com/dsa-patterns/heap",problems:[_(23,"Merge k Sorted Lists","merge-k-sorted-lists"),_(378,"Kth Smallest Element in a Sorted Matrix","kth-smallest-element-in-a-sorted-matrix"),_(373,"Find K Pairs with Smallest Sums","find-k-pairs-with-smallest-sums"),_(1046,"Last Stone Weight","last-stone-weight",!0)],templateIds:["heap-merge-k"]},"two-heaps":{id:"two-heaps",name:"Two heaps",pattern:"Heap",summary:"Running median of a stream. A max-heap holds the lower half and a min-heap the upper half, rebalanced so sizes differ by at most one.",docsUrl:"https://resources.devweekends.com/dsa-patterns/heap",problems:[_(295,"Find Median from Data Stream","find-median-from-data-stream"),_(480,"Sliding Window Median","sliding-window-median")],templateIds:["heap-two-heaps"]},trie:{id:"trie",name:"Trie",pattern:"Trie",summary:"Prefix matching, autocomplete, word dictionaries. Store words character by character in a tree so prefix lookups cost O(length).",docsUrl:"https://resources.devweekends.com/dsa-patterns/trie",problems:[_(208,"Implement Trie (Prefix Tree)","implement-trie-prefix-tree"),_(211,"Design Add and Search Words Data Structure","design-add-and-search-words-data-structure"),_(212,"Word Search II","word-search-ii")],templateIds:["ds-trie"]},"linked-list-fast-slow":{id:"linked-list-fast-slow",name:"Linked list, fast and slow pointers",pattern:"Linked List",summary:"Cycle detection, middle node, Nth from end. Move one pointer twice as fast (Floyd's) or give one a head start.",docsUrl:"https://resources.devweekends.com/dsa-patterns/linked-list",problems:[_(141,"Linked List Cycle","linked-list-cycle"),_(876,"Middle of the Linked List","middle-of-the-linked-list"),_(19,"Remove Nth Node From End of List","remove-nth-node-from-end-of-list"),_(142,"Linked List Cycle II","linked-list-cycle-ii")],templateIds:["linkedlist-fast-and-slow-pointer"]},"linked-list-reverse":{id:"linked-list-reverse",name:"Linked list, reverse",pattern:"Linked List",summary:"Reverse a whole list, a sublist, or k-groups. Walk with prev/curr/next and flip each pointer.",docsUrl:"https://resources.devweekends.com/dsa-patterns/linked-list",problems:[_(206,"Reverse Linked List","reverse-linked-list"),_(92,"Reverse Linked List II","reverse-linked-list-ii"),_(25,"Reverse Nodes in k-Group","reverse-nodes-in-k-group")],templateIds:["linkedlist-reverse"]},"linked-list-merge-sorted":{id:"linked-list-merge-sorted",name:"Linked list, merge sorted",pattern:"Linked List",summary:"Merge two sorted lists. Use a dummy head and always attach the smaller of the two current nodes.",docsUrl:"https://resources.devweekends.com/dsa-patterns/linked-list",problems:[_(21,"Merge Two Sorted Lists","merge-two-sorted-lists"),_(148,"Sort List","sort-list")],templateIds:["linkedlist-merge-sorted"]},"linked-list-split-reverse-merge":{id:"linked-list-split-reverse-merge",name:"Linked list, split, reverse, merge",pattern:"Linked List",summary:"Interleave or compare the two halves of a list. Find the middle with fast and slow pointers, reverse the second half, then merge or compare it with the first.",docsUrl:"https://resources.devweekends.com/dsa-patterns/linked-list",problems:[_(143,"Reorder List","reorder-list"),_(234,"Palindrome Linked List","palindrome-linked-list"),_(2130,"Maximum Twin Sum of a Linked List","maximum-twin-sum-of-a-linked-list")],templateIds:["linkedlist-split-reverse-merge"]},"tree-dfs-recursive":{id:"tree-dfs-recursive",name:"Tree DFS, recursive",pattern:"DFS",summary:"Anything computed at each node from its children, or checked against values passed down from its ancestors. Recurse into each child; combine answers on the way up, or pass bounds and running values down.",docsUrl:"https://resources.devweekends.com/dsa-patterns/dfs",problems:[_(226,"Invert Binary Tree","invert-binary-tree"),_(104,"Maximum Depth of Binary Tree","maximum-depth-of-binary-tree"),_(543,"Diameter of Binary Tree","diameter-of-binary-tree"),_(110,"Balanced Binary Tree","balanced-binary-tree"),_(100,"Same Tree","same-tree"),_(572,"Subtree of Another Tree","subtree-of-another-tree"),_(235,"Lowest Common Ancestor of a Binary Search Tree","lowest-common-ancestor-of-a-binary-search-tree",!0),_(1448,"Count Good Nodes in Binary Tree","count-good-nodes-in-binary-tree"),_(98,"Validate Binary Search Tree","validate-binary-search-tree")],templateIds:["tree-dfs-recursive"]},"tree-dfs-iterative":{id:"tree-dfs-iterative",name:"Tree DFS, iterative",pattern:"DFS",summary:"Traversals you must pause, or trees too deep to recurse. Replace recursion with an explicit stack, often for an in-order walk you can pause.",docsUrl:"https://resources.devweekends.com/dsa-patterns/dfs",problems:[_(173,"Binary Search Tree Iterator","binary-search-tree-iterator"),_(230,"Kth Smallest Element in a BST","kth-smallest-element-in-a-bst"),_(94,"Binary Tree Inorder Traversal","binary-tree-inorder-traversal")],templateIds:["tree-dfs-iterative"]},"bst-walk":{id:"bst-walk",name:"BST, walk by ordering",pattern:"Binary Search Tree",summary:"Search, insert, delete, or a lowest common ancestor in a BST. Compare with the node and step to the one child that can hold the answer: O(height), no full traversal.",docsUrl:"https://resources.devweekends.com/dsa-patterns/dfs",problems:[_(235,"Lowest Common Ancestor of a Binary Search Tree","lowest-common-ancestor-of-a-binary-search-tree"),_(700,"Search in a Binary Search Tree","search-in-a-binary-search-tree"),_(701,"Insert into a Binary Search Tree","insert-into-a-binary-search-tree"),_(450,"Delete Node in a BST","delete-node-in-a-bst")],templateIds:["tree-bst-walk"]},"tree-bfs":{id:"tree-bfs",name:"Tree BFS, level order",pattern:"BFS",summary:"Anything computed per level. Process the queue one level at a time using its size as a snapshot.",docsUrl:"https://resources.devweekends.com/dsa-patterns/bfs",problems:[_(102,"Binary Tree Level Order Traversal","binary-tree-level-order-traversal"),_(199,"Binary Tree Right Side View","binary-tree-right-side-view"),_(103,"Binary Tree Zigzag Level Order Traversal","binary-tree-zigzag-level-order-traversal")],templateIds:["tree-bfs"]},"graph-dfs":{id:"graph-dfs",name:"Graph DFS",pattern:"DFS",summary:"Connected components, region sizes, copying a structure, or which cells connect to the border. Explore fully from each unvisited node (or from every border cell), marking visited.",docsUrl:"https://resources.devweekends.com/dsa-patterns/dfs",problems:[_(200,"Number of Islands","number-of-islands"),_(695,"Max Area of Island","max-area-of-island"),_(133,"Clone Graph","clone-graph"),_(417,"Pacific Atlantic Water Flow","pacific-atlantic-water-flow"),_(130,"Surrounded Regions","surrounded-regions")],templateIds:["graph-dfs-recursive","graph-dfs-iterative"]},"graph-bfs-shortest-path":{id:"graph-bfs-shortest-path",name:"Graph BFS, shortest path",pattern:"BFS",summary:"Fewest steps in an unweighted graph or grid. BFS from the start; the level at which you reach the target is the distance.",docsUrl:"https://resources.devweekends.com/dsa-patterns/bfs",problems:[_(127,"Word Ladder","word-ladder"),_(1091,"Shortest Path in Binary Matrix","shortest-path-in-binary-matrix"),_(752,"Open the Lock","open-the-lock")],templateIds:["graph-bfs"]},"multi-source-bfs":{id:"multi-source-bfs",name:"Multi-source BFS",pattern:"BFS",summary:"Something spreads from many cells at once. Enqueue every source first, then run one BFS.",docsUrl:"https://resources.devweekends.com/dsa-patterns/bfs",problems:[_(994,"Rotting Oranges","rotting-oranges"),_(542,"01 Matrix","01-matrix"),_(417,"Pacific Atlantic Water Flow","pacific-atlantic-water-flow",!0),_(130,"Surrounded Regions","surrounded-regions",!0)],templateIds:["graph-multi-source-bfs"]},"shortest-path-weighted":{id:"shortest-path-weighted",name:"Shortest path, weighted",pattern:"Graph Algorithms",summary:"Shortest path with edge weights. Dijkstra (min-heap) for non-negative weights; Bellman-Ford for negatives or at most K edges.",docsUrl:"https://resources.devweekends.com/dsa-patterns/graph-algorithms",problems:[_(743,"Network Delay Time","network-delay-time"),_(787,"Cheapest Flights Within K Stops","cheapest-flights-within-k-stops"),_(1631,"Path With Minimum Effort","path-with-minimum-effort")],templateIds:["graph-dijkstra","graph-bellman-ford"]},"topological-sort":{id:"topological-sort",name:"Topological sort",pattern:"Graph Algorithms",summary:"Ordering with dependencies, or detecting that none exists. Kahn's algorithm: repeatedly take nodes with in-degree 0.",docsUrl:"https://resources.devweekends.com/dsa-patterns/graph-algorithms",problems:[_(207,"Course Schedule","course-schedule"),_(210,"Course Schedule II","course-schedule-ii")],templateIds:["graph-kahn"]},"union-find":{id:"union-find",name:"Union-find",pattern:"Union Find",summary:"Are two items in the same group, merging groups, redundant edges (undirected cycles). Keep a parent array with path compression and union by rank.",docsUrl:"https://resources.devweekends.com/dsa-patterns/union-find",problems:[_(684,"Redundant Connection","redundant-connection"),_(721,"Accounts Merge","accounts-merge"),_(547,"Number of Provinces","number-of-provinces")],templateIds:["ds-union-find","ds-union-find-optimized"]},mst:{id:"mst",name:"Minimum spanning tree",pattern:"Graph Algorithms",summary:"Minimum cost to connect all points. Kruskal (sort edges + Union Find) or Prim (grow from a node with a min-heap).",docsUrl:"https://resources.devweekends.com/dsa-patterns/graph-algorithms",problems:[_(1584,"Min Cost to Connect All Points","min-cost-to-connect-all-points")],templateIds:["graph-kruskal","graph-prim"]},backtracking:{id:"backtracking",name:"Backtracking",pattern:"Backtracking",summary:"Generate all subsets, permutations, or combinations. Choose, recurse, un-choose, recording each complete candidate.",docsUrl:"https://resources.devweekends.com/dsa-patterns/backtracking",problems:[_(78,"Subsets","subsets"),_(46,"Permutations","permutations"),_(77,"Combinations","combinations"),_(39,"Combination Sum","combination-sum")],templateIds:["backtracking"]},"backtracking-pruning":{id:"backtracking-pruning",name:"Backtracking, pruning",pattern:"Backtracking",summary:"Constraint puzzles where a partial choice can be checked early. Backtrack, but reject a partial choice as soon as it breaks a constraint.",docsUrl:"https://resources.devweekends.com/dsa-patterns/backtracking",problems:[_(51,"N-Queens","n-queens"),_(37,"Sudoku Solver","sudoku-solver"),_(79,"Word Search","word-search")],templateIds:["backtracking-pruning"]},"dp-top-down":{id:"dp-top-down",name:"DP, top-down",pattern:"Dynamic Programming",summary:"Overlapping subproblems where the recursion is the natural statement. Write the recursive choice, then cache results by state.",docsUrl:"https://resources.devweekends.com/dsa-patterns/dynamic-programming",problems:[_(139,"Word Break","word-break"),_(91,"Decode Ways","decode-ways")],templateIds:["dp-top-down"]},"dp-bottom-up":{id:"dp-bottom-up",name:"DP, bottom-up",pattern:"Dynamic Programming",summary:"Each state depends on earlier indices or neighbor cells. Fill a dp table from the base cases forward.",docsUrl:"https://resources.devweekends.com/dsa-patterns/dynamic-programming",problems:[_(198,"House Robber","house-robber"),_(62,"Unique Paths","unique-paths"),_(64,"Minimum Path Sum","minimum-path-sum"),_(70,"Climbing Stairs","climbing-stairs")],templateIds:["dp-bottom-up"]},"dp-kadane":{id:"dp-kadane",name:"Kadane's algorithm",pattern:"Dynamic Programming",summary:"Maximum sum subarray, or the best gain of a later value over an earlier one. At each element, either extend the running best or restart from it (for a gain, track the lowest value so far); keep the best seen.",docsUrl:"https://resources.devweekends.com/dsa-patterns/dynamic-programming",problems:[_(53,"Maximum Subarray","maximum-subarray"),_(152,"Maximum Product Subarray","maximum-product-subarray"),_(918,"Maximum Sum Circular Subarray","maximum-sum-circular-subarray"),_(121,"Best Time to Buy and Sell Stock","best-time-to-buy-and-sell-stock")],templateIds:["dp-kadane"]},"dp-unbounded-knapsack":{id:"dp-unbounded-knapsack",name:"Unbounded knapsack",pattern:"Dynamic Programming",summary:"Items reusable any number of times: fewest items, or number of ways, to reach a total. 1D dp over the target, looping capacity forward.",docsUrl:"https://resources.devweekends.com/dsa-patterns/dynamic-programming",problems:[_(322,"Coin Change","coin-change"),_(518,"Coin Change II","coin-change-ii"),_(279,"Perfect Squares","perfect-squares")],templateIds:["dp-unbounded-knapsack"]},"dp-01-knapsack":{id:"dp-01-knapsack",name:"0/1 knapsack",pattern:"Dynamic Programming",summary:"Each item used at most once: can a subset, or how many subsets, reach a total. dp over capacity, looping capacity backwards per item.",docsUrl:"https://resources.devweekends.com/dsa-patterns/dynamic-programming",problems:[_(416,"Partition Equal Subset Sum","partition-equal-subset-sum"),_(494,"Target Sum","target-sum"),_(474,"Ones and Zeroes","ones-and-zeroes")],templateIds:["dp-01-knapsack"]},"dp-sequences":{id:"dp-sequences",name:"DP, sequences",pattern:"Dynamic Programming",summary:"Longest increasing or common subsequence, edit distance. dp[i] over one sequence or dp[i][j] over prefixes of two.",docsUrl:"https://resources.devweekends.com/dsa-patterns/dynamic-programming",problems:[_(300,"Longest Increasing Subsequence","longest-increasing-subsequence"),_(1143,"Longest Common Subsequence","longest-common-subsequence"),_(72,"Edit Distance","edit-distance")],templateIds:["dp-sequence-1d","dp-sequence-2d"]},greedy:{id:"greedy",name:"Greedy",pattern:"Greedy",summary:"Take the locally best move in one pass when an exchange argument shows it is never worse.",docsUrl:"https://resources.devweekends.com/dsa-patterns/greedy",problems:[_(121,"Best Time to Buy and Sell Stock","best-time-to-buy-and-sell-stock",!0),_(55,"Jump Game","jump-game"),_(134,"Gas Station","gas-station"),_(763,"Partition Labels","partition-labels")],templateIds:["greedy"]},"bit-manipulation":{id:"bit-manipulation",name:"Bit manipulation",pattern:"Bit Manipulation",summary:"Single number among pairs, set bits, powers of two. Use XOR, masks, and shifts to work on bits directly in O(1) space.",docsUrl:"https://resources.devweekends.com/dsa-patterns/bit-manipulation",problems:[_(136,"Single Number","single-number"),_(191,"Number of 1 Bits","number-of-1-bits"),_(231,"Power of Two","power-of-two"),_(338,"Counting Bits","counting-bits")],templateIds:["bitmanipulation-test-kth-bit","bitmanipulation-set-kth-bit","bitmanipulation-clear-kth-bit","bitmanipulation-toggle-kth-bit","bitmanipulation-get-rightmost-bit","bitmanipulation-count-set-bits","bitmanipulation-multiply-power-of-two","bitmanipulation-divide-power-of-two","bitmanipulation-check-power-of-two","bitmanipulation-swap-variables"]}}},Wc=l=>String(l).padStart(2,"0");function l_({run:l}){const{started:d,steps:f,leaf:c,node:x}=l,A=f.length+1,R=d&&!c&&!x;return u.jsxs("nav",{className:k.log,"aria-label":"Your path so far",children:[u.jsxs("header",{className:k.logHead,children:[u.jsxs("p",{className:k.stripTitle,children:["Path log",u.jsxs("span",{className:k.stripValue,children:[f.length," answered"]})]}),u.jsx("p",{className:k.logHint,children:f.length>0?"Click a step to go back to that check.":"Each answer is written here as you go."})]}),u.jsxs("ol",{className:k.logRows,children:[f.map((L,B)=>u.jsx("li",{children:u.jsxs("button",{type:"button",className:k.row,"aria-label":`Back to question ${B+1}: ${L.question} You picked: ${L.option.cue}`,onClick:()=>l.backtrackTo(B),children:[u.jsx("span",{className:k.rowNum,"aria-hidden":"true",children:Wc(B+1)}),u.jsxs("span",{className:k.rowText,children:[u.jsx("span",{className:k.rowQuestion,children:L.question}),u.jsx("span",{className:k.rowCue,children:L.option.cue})]}),u.jsx("span",{className:k.rowBack,"aria-hidden":"true",children:"Back"})]})},B)),!d&&u.jsx("li",{children:u.jsxs("div",{className:Ue(k.row,k.rowReady),children:[u.jsx("span",{className:k.rowNum,"aria-hidden":"true",children:"01"}),u.jsxs("span",{className:k.rowText,children:[u.jsx("span",{className:k.rowQuestion,children:"Ready"}),u.jsx("span",{className:k.rowLive,children:Ei.nodes[Ei.rootId].question})]})]})}),d&&x&&u.jsx("li",{"aria-current":"step",children:u.jsxs("div",{className:Ue(k.row,k.rowCurrent),children:[u.jsx("span",{className:k.rowNum,"aria-hidden":"true",children:Wc(A)}),u.jsxs("span",{className:k.rowText,children:[u.jsxs("span",{className:k.rowQuestion,children:["Now, check ",A]}),u.jsx("span",{className:k.rowLive,children:x.question})]})]})}),c&&u.jsx("li",{"aria-current":"step",children:u.jsxs("div",{className:Ue(k.row,k.rowResult),children:[u.jsx("span",{className:k.rowNum,"aria-hidden":"true",children:"="}),u.jsxs("span",{className:k.rowText,children:[u.jsxs("span",{className:k.rowQuestion,children:["Result, ",c.pattern]}),u.jsx("span",{className:k.rowLive,children:c.name})]})]})}),R&&u.jsx("li",{"aria-current":"step",children:u.jsxs("div",{className:Ue(k.row,k.rowFault),children:[u.jsx("span",{className:k.rowNum,"aria-hidden":"true",children:"!"}),u.jsxs("span",{className:k.rowText,children:[u.jsx("span",{className:k.rowQuestion,children:"Fault"}),u.jsx("span",{className:k.rowLive,children:"This path leads nowhere"})]})]})}),!c&&!R&&u.jsx("li",{className:k.nextWrap,"aria-hidden":"true",children:u.jsxs("div",{className:k.nextCheck,children:[u.jsx("span",{className:Ue(k.rowNum,k.rowNumDashed),children:Wc(A+1)}),u.jsx("span",{className:k.nextLabel,children:"Next check appears here"})]})})]})]})}const o_=`def fn(nums):
    ans = []
    path = []  # choices made so far

    def backtrack(start):
        if IS_COMPLETE:  # e.g. len(path) == k; for subsets, record every path and skip the return
            ans.append(path[:])  # copy: path keeps changing
            return

        for i in range(start, len(nums)):
            path.append(nums[i])  # choose
            backtrack(i + 1)  # explore; pass i to allow reuse, or loop from 0 with a used set for permutations
            path.pop()  # un-choose

    backtrack(0)
    return ans
`,u_=`const fn = (nums) => {
    const ans = []
    const path = [] // choices made so far

    const backtrack = (start) => {
        if (IS_COMPLETE) { // e.g. path.length === k; for subsets, record every path and skip the return
            ans.push([...path]) // copy: path keeps changing
            return
        }

        for (let i = start; i < nums.length; i++) {
            path.push(nums[i]) // choose
            backtrack(i + 1) // explore; pass i to allow reuse, or loop from 0 with a used set for permutations
            path.pop() // un-choose
        }
    }

    backtrack(0)
    return ans
}
`,c_=`import java.util.ArrayList;
import java.util.List;


public List<List<Integer>> fn(int[] nums) {
    List<List<Integer>> ans = new ArrayList<>();
    List<Integer> path = new ArrayList<>();  // choices made so far

    backtrack(0, nums, path, ans);
    return ans;
}

private void backtrack(int start, int[] nums, List<Integer> path, List<List<Integer>> ans) {
    if (IS_COMPLETE) {  // e.g. path.size() == k; for subsets, record every path and skip the return
        ans.add(new ArrayList<>(path));  // copy: path keeps changing
        return;
    }

    for (int i = start; i < nums.length; i++) {
        path.add(nums[i]);  // choose
        backtrack(i + 1, nums, path, ans);  // explore; pass i to allow reuse, or loop from 0 with a used set for permutations
        path.remove(path.size() - 1);  // un-choose
    }
}
`,f_=`#include <vector>

using namespace std;


void backtrack(int start, vector<int>& nums, vector<int>& path, vector<vector<int>>& ans) {
    if (IS_COMPLETE) {  // e.g. path.size() == k; for subsets, record every path and skip the return
        ans.push_back(path);  // copy: path keeps changing
        return;
    }

    for (int i = start; i < (int)nums.size(); i++) {
        path.push_back(nums[i]);  // choose
        backtrack(i + 1, nums, path, ans);  // explore; pass i to allow reuse, or loop from 0 with a used set for permutations
        path.pop_back();  // un-choose
    }
}

vector<vector<int>> fn(vector<int>& nums) {
    vector<vector<int>> ans;
    vector<int> path;  // choices made so far

    backtrack(0, nums, path, ans);
    return ans;
}
`,d_=`def fn(n):
    ans = []
    path = []  # choices made so far

    def backtrack():
        if IS_COMPLETE:  # e.g. len(path) == n
            ans.append(path[:])  # copy: path keeps changing
            return

        for choice in CHOICES:  # e.g. range(n)
            if not IS_VALID(choice):  # prune: this branch can't lead to an answer
                continue

            path.append(choice)  # TODO: also mark choice in any lookup sets
            backtrack()
            path.pop()  # TODO: and unmark it

    backtrack()
    return ans
`,h_=`const fn = (n) => {
    const ans = []
    const path = [] // choices made so far

    const backtrack = () => {
        if (IS_COMPLETE) { // e.g. path.length === n
            ans.push([...path]) // copy: path keeps changing
            return
        }

        for (const choice of CHOICES) { // e.g. Array(n).keys()
            if (!IS_VALID(choice)) { // prune: this branch can't lead to an answer
                continue
            }

            path.push(choice) // TODO: also mark choice in any lookup sets
            backtrack()
            path.pop() // TODO: and unmark it
        }
    }

    backtrack()
    return ans
}
`,m_=`import java.util.ArrayList;
import java.util.List;


public List<List<Integer>> fn(int n) {
    List<List<Integer>> ans = new ArrayList<>();
    List<Integer> path = new ArrayList<>();  // choices made so far

    backtrack(n, path, ans);
    return ans;
}

private void backtrack(int n, List<Integer> path, List<List<Integer>> ans) {
    if (IS_COMPLETE) {  // e.g. path.size() == n
        ans.add(new ArrayList<>(path));  // copy: path keeps changing
        return;
    }

    for (int choice : CHOICES) {  // e.g. range 0..n-1
        if (!IS_VALID(choice)) {  // prune: this branch can't lead to an answer
            continue;
        }

        path.add(choice);  // TODO: also mark choice in any lookup sets
        backtrack(n, path, ans);
        path.remove(path.size() - 1);  // TODO: and unmark it
    }
}
`,p_=`#include <vector>

using namespace std;


void backtrack(int n, vector<int>& path, vector<vector<int>>& ans) {
    if (IS_COMPLETE) {  // e.g. path.size() == n
        ans.push_back(path);  // copy: path keeps changing
        return;
    }

    for (int choice : CHOICES) {  // e.g. 0..n-1
        if (!IS_VALID(choice)) {  // prune: this branch can't lead to an answer
            continue;
        }

        path.push_back(choice);  // TODO: also mark choice in any lookup sets
        backtrack(n, path, ans);
        path.pop_back();  // TODO: and unmark it
    }
}

vector<vector<int>> fn(int n) {
    vector<vector<int>> ans;
    vector<int> path;  // choices made so far

    backtrack(n, path, ans);
    return ans;
}
`,g_=`def fn(arr, target):
    left = 0
    right = len(arr) - 1

    while left <= right:  # [left, right] still unsearched
        mid = (left + right) // 2

        if arr[mid] == target:
            return mid
        if arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1

    return -1  # not found; left is where target would be inserted
`,b_=`const fn = (arr, target) => {
    let left = 0
    let right = arr.length - 1

    while (left <= right) { // [left, right] still unsearched
        const mid = Math.floor((left + right) / 2)

        if (arr[mid] === target) {
            return mid
        }
        if (arr[mid] < target) {
            left = mid + 1
        } else {
            right = mid - 1
        }
    }

    return -1 // not found; left is where target would be inserted
}
`,v_=`public int fn(int[] arr, int target) {
    int left = 0;
    int right = arr.length - 1;

    while (left <= right) {  // [left, right] still unsearched
        int mid = left + (right - left) / 2;

        if (arr[mid] == target) {
            return mid;
        }
        if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return -1;  // not found; left is where target would be inserted
}
`,y_=`#include <vector>

using namespace std;


int fn(vector<int>& arr, int target) {
    int left = 0;
    int right = (int)arr.size() - 1;

    while (left <= right) {  // [left, right] still unsearched
        int mid = left + (right - left) / 2;

        if (arr[mid] == target) {
            return mid;
        }
        if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return -1;  // not found; left is where target would be inserted
}
`,w_=`def fn(arr):
    def works(x):  # as x grows: True, ..., True, False, ..., False
        return WORKS  # e.g. can the balls be placed at least x apart?

    left = SMALLEST_POSSIBLE
    right = LARGEST_POSSIBLE

    while left <= right:
        mid = (left + right) // 2

        if works(mid):
            left = mid + 1  # mid works; look for something larger
        else:
            right = mid - 1

    return right  # largest x that works
`,__=`const fn = (arr) => {
    const works = (x) => { // as x grows: true, ..., true, false, ..., false
        return WORKS // e.g. can the balls be placed at least x apart?
    }

    let left = SMALLEST_POSSIBLE
    let right = LARGEST_POSSIBLE

    while (left <= right) {
        const mid = Math.floor((left + right) / 2)

        if (works(mid)) {
            left = mid + 1 // mid works; look for something larger
        } else {
            right = mid - 1
        }
    }

    return right // largest x that works
}
`,S_=`public int fn(int[] arr) {
    int left = SMALLEST_POSSIBLE;
    int right = LARGEST_POSSIBLE;

    while (left <= right) {
        int mid = left + (right - left) / 2;

        if (works(arr, mid)) {
            left = mid + 1;  // mid works; look for something larger
        } else {
            right = mid - 1;
        }
    }

    return right;  // largest x that works
}

// as x grows: true, ..., true, false, ..., false
private boolean works(int[] arr, int x) {
    return WORKS;  // e.g. can the balls be placed at least x apart?
}
`,x_=`#include <vector>

using namespace std;


int fn(vector<int>& arr) {
    auto works = [&](int x) {  // as x grows: true, ..., true, false, ..., false
        return WORKS;  // e.g. can the balls be placed at least x apart?
    };

    int left = SMALLEST_POSSIBLE;
    int right = LARGEST_POSSIBLE;

    while (left <= right) {
        int mid = left + (right - left) / 2;

        if (works(mid)) {
            left = mid + 1;  // mid works; look for something larger
        } else {
            right = mid - 1;
        }
    }

    return right;  // largest x that works
}
`,E_=`def fn(arr):
    def works(x):  # as x grows: False, ..., False, True, ..., True
        return WORKS  # e.g. can every pile be eaten at speed x in time?

    left = SMALLEST_POSSIBLE
    right = LARGEST_POSSIBLE

    while left <= right:
        mid = (left + right) // 2

        if works(mid):
            right = mid - 1  # mid works; look for something smaller
        else:
            left = mid + 1

    return left  # smallest x that works
`,T_=`const fn = (arr) => {
    const works = (x) => { // as x grows: false, ..., false, true, ..., true
        return WORKS // e.g. can every pile be eaten at speed x in time?
    }

    let left = SMALLEST_POSSIBLE
    let right = LARGEST_POSSIBLE

    while (left <= right) {
        const mid = Math.floor((left + right) / 2)

        if (works(mid)) {
            right = mid - 1 // mid works; look for something smaller
        } else {
            left = mid + 1
        }
    }

    return left // smallest x that works
}
`,N_=`public int fn(int[] arr) {
    int left = SMALLEST_POSSIBLE;
    int right = LARGEST_POSSIBLE;

    while (left <= right) {
        int mid = left + (right - left) / 2;

        if (works(arr, mid)) {
            right = mid - 1;  // mid works; look for something smaller
        } else {
            left = mid + 1;
        }
    }

    return left;  // smallest x that works
}

// as x grows: false, ..., false, true, ..., true
private boolean works(int[] arr, int x) {
    return WORKS;  // e.g. can every pile be eaten at speed x in time?
}
`,k_=`#include <vector>

using namespace std;


int fn(vector<int>& arr) {
    auto works = [&](int x) {  // as x grows: false, ..., false, true, ..., true
        return WORKS;  // e.g. can every pile be eaten at speed x in time?
    };

    int left = SMALLEST_POSSIBLE;
    int right = LARGEST_POSSIBLE;

    while (left <= right) {
        int mid = left + (right - left) / 2;

        if (works(mid)) {
            right = mid - 1;  // mid works; look for something smaller
        } else {
            left = mid + 1;
        }
    }

    return left;  // smallest x that works
}
`,A_=`def fn(arr, target):  # first index i with arr[i] >= target
    left = 0
    right = len(arr)  # not len - 1: the answer can be len(arr)

    while left < right:
        mid = (left + right) // 2

        if arr[mid] >= target:
            right = mid  # mid may be the answer, so keep it
        else:
            left = mid + 1

    return left
`,O_=`const fn = (arr, target) => { // first index i with arr[i] >= target
    let left = 0
    let right = arr.length // not length - 1: the answer can be arr.length

    while (left < right) {
        const mid = Math.floor((left + right) / 2)

        if (arr[mid] >= target) {
            right = mid // mid may be the answer, so keep it
        } else {
            left = mid + 1
        }
    }

    return left
}
`,M_=`// first index i with arr[i] >= target
public int fn(int[] arr, int target) {
    int left = 0;
    int right = arr.length;  // not length - 1: the answer can be arr.length

    while (left < right) {
        int mid = left + (right - left) / 2;

        if (arr[mid] >= target) {
            right = mid;  // mid may be the answer, so keep it
        } else {
            left = mid + 1;
        }
    }

    return left;
}
`,C_=`#include <vector>

using namespace std;


int fn(vector<int>& arr, int target) {  // first index i with arr[i] >= target
    int left = 0;
    int right = arr.size();  // not size - 1: the answer can be arr.size()

    while (left < right) {
        int mid = left + (right - left) / 2;

        if (arr[mid] >= target) {
            right = mid;  // mid may be the answer, so keep it
        } else {
            left = mid + 1;
        }
    }

    return left;
}
`,R_=`def fn(arr, target):  # first index i with arr[i] > target; the last copy of target is at i - 1
    left = 0
    right = len(arr)  # not len - 1: the answer can be len(arr)

    while left < right:
        mid = (left + right) // 2

        if arr[mid] > target:
            right = mid  # mid may be the answer, so keep it
        else:
            left = mid + 1

    return left
`,z_=`const fn = (arr, target) => { // first index i with arr[i] > target; the last copy of target is at i - 1
    let left = 0
    let right = arr.length // not length - 1: the answer can be arr.length

    while (left < right) {
        const mid = Math.floor((left + right) / 2)

        if (arr[mid] > target) {
            right = mid // mid may be the answer, so keep it
        } else {
            left = mid + 1
        }
    }

    return left
}
`,L_=`// first index i with arr[i] > target; the last copy of target is at i - 1
public int fn(int[] arr, int target) {
    int left = 0;
    int right = arr.length;  // not length - 1: the answer can be arr.length

    while (left < right) {
        int mid = left + (right - left) / 2;

        if (arr[mid] > target) {
            right = mid;  // mid may be the answer, so keep it
        } else {
            left = mid + 1;
        }
    }

    return left;
}
`,j_=`#include <vector>

using namespace std;


int fn(vector<int>& arr, int target) {  // first index i with arr[i] > target; the last copy of target is at i - 1
    int left = 0;
    int right = arr.size();  // not size - 1: the answer can be arr.size()

    while (left < right) {
        int mid = left + (right - left) / 2;

        if (arr[mid] > target) {
            right = mid;  // mid may be the answer, so keep it
        } else {
            left = mid + 1;
        }
    }

    return left;
}
`,D_=`def is_power_of_two(num: int) -> bool:
    return (num & (num - 1)) == 0
`,q_=`const isPowerOfTwo = (num) => {
    return (num & (num - 1)) === 0
}
`,B_=`public boolean isPowerOfTwo(int num) {
    return (num & (num - 1)) == 0;
}
`,U_=`bool is_power_of_two(int num) {
    return (num & (num - 1)) == 0;
}
`,H_=`def clear_kth_bit(num: int, k: int) -> int:
    return num & ~(1 << k)
`,Y_=`const clearKthBit = (num, k) => {
    return num & ~(1 << k)
}
`,G_=`public int clearKthBit(int num, int k) {
    return num & ~(1 << k);
}
`,V_=`int clear_kth_bit(int num, int k) {
    return num & ~(1 << k);
}
`,K_=`def count_set_bits(num: int) -> int:
    return bin(num).count('1')
`,I_=`const countSetBits = (num) => {
    return num.toString(2).split('1').length - 1
}
`,Q_=`public int countSetBits(int num) {
    int count = 0;

    while (num > 0) {
        count += num & 1;
        num >>= 1;
    }

    return count;
}
`,X_=`int count_set_bits(int num) {
    int count = 0;

    while (num) {
        count += num & 1;
        num >>= 1;
    }

    return count;
}
`,J_=`def divide_by_power_of_two(num: int, k: int) -> int:
    return num >> k
`,Z_=`const divideByPowerOfTwo = (num, k) => {
    return num >> k;
}
`,P_=`public int divideByPowerOfTwo(int num, int k) {
    return num >> k;
}
`,F_=`int divide_by_power_of_two(int num, int k) {
    return num >> k;
}
`,W_=`def get_rightmost_set_bit(num: int) -> int:
    return num & -num
`,$_=`const getRightmostSetBit = (num) => {
    return num & -num
}
`,e2=`public int getRightmostSetBit(int num) {
    return num & -num;
}
`,n2=`int get_rightmost_set_bit(int num) {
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
`,r2=`int multiply_by_power_of_two(int num, int k) {
    return num << k;
}
`,s2=`def set_kth_bit(num: int, k: int) -> int:
    return num | (1 << k)
`,l2=`const setKthBit = (num, k) => {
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
`,f2=`const swapVariables = (num1, num2) => {
    num1 ^= num2
    num2 ^= num1
    num1 ^= num2
    return [num1, num2]
}
`,d2=`public int[] swapVariables(int num1, int num2) {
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
`,b2=`bool test_kth_bit(int num, int k) {
    return (num & (1 << k)) != 0;
}
`,v2=`def toggle_kth_bit(num: int, k: int) -> int:
    return num ^ (1 << k)
`,y2=`const toggleKthBit = (num, k) => {
    return num ^ (1 << k)
}
`,w2=`public int toggleKthBit(int num, int k) {
    return num ^ (1 << k);
}
`,_2=`int toggle_kth_bit(int num, int k) {
    return num ^ (1 << k);
}
`,S2=`# Slot          Can reach   Count ways   Max value
# NOTHING       False       0            -inf
# EMPTY         True        1            0
# EXTEND(r)     r           r            r + value
# MERGE(a, b)   a or b      a + b        max(a, b)


def fn(sizes, goal):
    best = [NOTHING] * (goal + 1)  # best[x] = answer for a total of exactly x
    best[0] = EMPTY  # total 0: choose nothing

    for size in sizes:
        for x in range(goal, size - 1, -1):  # backward: best[x - size] doesn't use this item yet, so it's used at most once
            best[x] = MERGE(best[x], EXTEND(best[x - size]))

    return best[goal]
`,x2=`// Slot          Can reach   Count ways   Max value
// NOTHING       false       0            -Infinity
// EMPTY         true        1            0
// EXTEND(r)     r           r            r + value
// MERGE(a, b)   a || b      a + b        Math.max(a, b)


const fn = (sizes, goal) => {
    const best = new Array(goal + 1).fill(NOTHING) // best[x] = answer for a total of exactly x
    best[0] = EMPTY // total 0: choose nothing

    for (const size of sizes) {
        for (let x = goal; x >= size; x--) { // backward: best[x - size] doesn't use this item yet, so it's used at most once
            best[x] = MERGE(best[x], EXTEND(best[x - size]))
        }
    }

    return best[goal]
}
`,E2=`import java.util.Arrays;


// Slot          Can reach   Count ways   Max value
// NOTHING       false (0)   0            -INF
// EMPTY         true (1)    1            0
// EXTEND(r)     r           r            r + value
// MERGE(a, b)   a or b      a + b        max(a, b)
// (best is int[]: for "can reach" store 0 / 1 and use max(a, b) as "or")

public int fn(int[] sizes, int goal) {
    final int INF = Integer.MAX_VALUE;
    int[] best = new int[goal + 1];  // best[x] = answer for a total of exactly x
    Arrays.fill(best, NOTHING);
    best[0] = EMPTY;  // total 0: choose nothing

    for (int size : sizes) {
        for (int x = goal; x >= size; x--) {  // backward: best[x - size] doesn't use this item yet, so it's used at most once
            // NOTHING can be INF / -INF: skip unreachable totals so EXTEND can't overflow (Python's -inf + value stays -inf)
            if (best[x - size] != INF && best[x - size] != -INF) {
                best[x] = MERGE(best[x], EXTEND(best[x - size]));
            }
        }
    }

    return best[goal];
}
`,T2=`#include <algorithm>
#include <vector>

using namespace std;

// Slot          Can reach   Count ways   Max value
// NOTHING       false       0            -INF
// EMPTY         true        1            0
// EXTEND(r)     r           r            r + value
// MERGE(a, b)   a || b      a + b        max(a, b)
//
// C++ ints overflow where Python's -inf + value stays -inf, so EXTEND is skipped
// whenever best[x - size] is still NOTHING (-INF + value would overflow).


int fn(vector<int>& sizes, int goal) {
    vector<int> best(goal + 1, NOTHING);  // best[x] = answer for a total of exactly x
    best[0] = EMPTY;  // total 0: choose nothing

    for (int size : sizes) {
        for (int x = goal; x >= size; x--) {  // backward: best[x - size] doesn't use this item yet, so it's used at most once
            if (best[x - size] != NOTHING) {  // guard: don't extend NOTHING (see above)
                best[x] = MERGE(best[x], EXTEND(best[x - size]));
            }
        }
    }

    return best[goal];
}
`,N2=`def fn(arr):
    n = len(arr)
    best = [0] * (n + 1)  # best[i] = answer for arr[:i], the first i elements
    best[0] = EMPTY  # answer for no elements

    for i in range(1, n + 1):  # smaller prefixes first, so everything best[i] reads is filled
        best[i] = RECURRENCE  # from best[i - 1], best[i - 2], ... or best[j] for j < i

    return best[n]
`,k2=`const fn = (arr) => {
    const n = arr.length
    const best = new Array(n + 1).fill(0) // best[i] = answer for arr[0..i-1], the first i elements
    best[0] = EMPTY // answer for no elements

    for (let i = 1; i <= n; i++) { // smaller prefixes first, so everything best[i] reads is filled
        best[i] = RECURRENCE // from best[i - 1], best[i - 2], ... or best[j] for j < i
    }

    return best[n]
}
`,A2=`public int fn(int[] arr) {
    int n = arr.length;
    int[] best = new int[n + 1];  // best[i] = answer for arr[0..i-1], the first i elements
    best[0] = EMPTY;  // answer for no elements

    for (int i = 1; i <= n; i++) {  // smaller prefixes first, so everything best[i] reads is filled
        best[i] = RECURRENCE;  // from best[i - 1], best[i - 2], ... or best[j] for j < i
    }

    return best[n];
}
`,O2=`#include <vector>
#include <algorithm>

using namespace std;


int fn(vector<int>& arr) {
    int n = arr.size();
    vector<int> best(n + 1, 0);  // best[i] = answer for arr[:i], the first i elements
    best[0] = EMPTY;  // answer for no elements

    for (int i = 1; i <= n; i++) {  // smaller prefixes first, so everything best[i] reads is filled
        best[i] = RECURRENCE;  // from best[i - 1], best[i - 2], ... or best[j] for j < i
    }

    return best[n];
}
`,M2=`def kadane(arr: list[int]) -> int:
    best_ending_here = best = arr[0]

    for num in arr[1:]:
        best_ending_here = max(best_ending_here + num, num)  # extend the run, or start over at num
        best = max(best, best_ending_here)

    return best
`,C2=`const kadane = (arr) => {
    let bestEndingHere = arr[0]
    let best = arr[0]

    for (let i = 1; i < arr.length; i++) {
        bestEndingHere = Math.max(bestEndingHere + arr[i], arr[i]) // extend the run, or start over at arr[i]
        best = Math.max(best, bestEndingHere)
    }

    return best
}
`,R2=`public int kadane(int[] arr) {
    int bestEndingHere = arr[0];
    int best = arr[0];

    for (int i = 1; i < arr.length; i++) {
        int num = arr[i];
        bestEndingHere = Math.max(bestEndingHere + num, num);  // extend the run, or start over at num
        best = Math.max(best, bestEndingHere);
    }

    return best;
}
`,z2=`#include <vector>
#include <algorithm>

using namespace std;


int kadane(vector<int>& arr) {
    int best_ending_here = arr[0];
    int best = arr[0];

    for (int i = 1; i < (int)arr.size(); i++) {
        best_ending_here = max(best_ending_here + arr[i], arr[i]);  // extend the run, or start over at arr[i]
        best = max(best, best_ending_here);
    }

    return best;
}
`,L2=`def fn(arr):
    if not arr:
        return 0

    best = [1] * len(arr)  # best[i] = longest valid subsequence ending at arr[i]

    for i in range(len(arr)):
        for j in range(i):
            if CAN_FOLLOW:  # can arr[i] come right after arr[j]? e.g. arr[j] < arr[i]
                best[i] = max(best[i], best[j] + 1)

    return max(best)
`,j2=`const fn = (arr) => {
    if (arr.length === 0) return 0

    const best = new Array(arr.length).fill(1) // best[i] = longest valid subsequence ending at arr[i]

    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < i; j++) {
            if (CAN_FOLLOW) { // can arr[i] come right after arr[j]? e.g. arr[j] < arr[i]
                best[i] = Math.max(best[i], best[j] + 1)
            }
        }
    }

    return Math.max(...best)
}
`,D2=`import java.util.Arrays;


public int fn(int[] arr) {
    if (arr.length == 0) return 0;

    int[] best = new int[arr.length];  // best[i] = longest valid subsequence ending at arr[i]
    Arrays.fill(best, 1);

    for (int i = 0; i < arr.length; i++) {
        for (int j = 0; j < i; j++) {
            if (CAN_FOLLOW) {  // can arr[i] come right after arr[j]? e.g. arr[j] < arr[i]
                best[i] = Math.max(best[i], best[j] + 1);
            }
        }
    }

    return Arrays.stream(best).max().getAsInt();
}
`,q2=`#include <algorithm>
#include <vector>

using namespace std;


int fn(vector<int>& arr) {
    if (arr.empty()) {
        return 0;
    }

    vector<int> best(arr.size(), 1);  // best[i] = longest valid subsequence ending at arr[i]

    for (int i = 0; i < (int)arr.size(); i++) {
        for (int j = 0; j < i; j++) {
            if (CAN_FOLLOW) {  // can arr[i] come right after arr[j]? e.g. arr[j] < arr[i]
                best[i] = max(best[i], best[j] + 1);
            }
        }
    }

    return *max_element(best.begin(), best.end());
}
`,B2=`def fn(s1, s2):
    m, n = len(s1), len(s2)
    best = [[0] * (n + 1) for _ in range(m + 1)]  # best[i][j] = answer for s1[:i] and s2[:j]; row and column 0 are empty prefixes

    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if s1[i - 1] == s2[j - 1]:  # last characters of the two prefixes
                best[i][j] = best[i - 1][j - 1] + 1
            else:
                best[i][j] = max(best[i - 1][j], best[i][j - 1])

    return best[m][n]
`,U2=`const fn = (s1, s2) => {
    const m = s1.length
    const n = s2.length
    const best = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0)) // best[i][j] = answer for s1[0..i-1] and s2[0..j-1]; row and column 0 are empty prefixes

    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            if (s1[i - 1] === s2[j - 1]) { // last characters of the two prefixes
                best[i][j] = best[i - 1][j - 1] + 1
            } else {
                best[i][j] = Math.max(best[i - 1][j], best[i][j - 1])
            }
        }
    }

    return best[m][n]
}
`,H2=`public int fn(String s1, String s2) {
    int m = s1.length();
    int n = s2.length();
    int[][] best = new int[m + 1][n + 1];  // best[i][j] = answer for s1[0..i-1] and s2[0..j-1]; row and column 0 are empty prefixes

    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (s1.charAt(i - 1) == s2.charAt(j - 1)) {  // last characters of the two prefixes
                best[i][j] = best[i - 1][j - 1] + 1;
            } else {
                best[i][j] = Math.max(best[i - 1][j], best[i][j - 1]);
            }
        }
    }

    return best[m][n];
}
`,Y2=`#include <algorithm>
#include <string>
#include <vector>

using namespace std;


int fn(const string& s1, const string& s2) {
    int m = s1.size();
    int n = s2.size();
    vector<vector<int>> best(m + 1, vector<int>(n + 1, 0));  // best[i][j] = answer for s1[:i] and s2[:j]; row and column 0 are empty prefixes

    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (s1[i - 1] == s2[j - 1]) {  // last characters of the two prefixes
                best[i][j] = best[i - 1][j - 1] + 1;
            } else {
                best[i][j] = max(best[i - 1][j], best[i][j - 1]);
            }
        }
    }

    return best[m][n];
}
`,G2=`from functools import cache


def fn(arr):
    @cache
    def best(i):  # best(i) = answer for arr[:i], the first i elements
        if i == 0:
            return EMPTY  # answer for no elements
        return RECURRENCE  # from best(i - 1), best(i - 2), ... or best(j) for j < i

    return best(len(arr))
`,V2=`const fn = (arr) => {
    const memo = new Map()

    const best = (i) => { // best(i) = answer for arr[0..i-1], the first i elements
        if (i === 0) {
            return EMPTY // answer for no elements
        }
        if (memo.has(i)) {
            return memo.get(i)
        }

        const ans = RECURRENCE // from best(i - 1), best(i - 2), ... or best(j) for j < i
        memo.set(i, ans)
        return ans
    }

    return best(arr.length)
}
`,K2=`import java.util.HashMap;
import java.util.Map;


Map<Integer, Integer> memo = new HashMap<>();

public int fn(int[] arr) {
    memo.clear();
    return best(arr.length, arr);
}

// best(i) = answer for arr[0..i-1], the first i elements
public int best(int i, int[] arr) {
    if (i == 0) {
        return EMPTY;  // answer for no elements
    }

    if (memo.containsKey(i)) {
        return memo.get(i);
    }

    int ans = RECURRENCE;  // from best(i - 1, arr), best(i - 2, arr), ... or best(j, arr) for j < i
    memo.put(i, ans);
    return ans;
}
`,I2=`#include <algorithm>
#include <unordered_map>
#include <vector>

using namespace std;


int best(int i, vector<int>& arr, unordered_map<int, int>& memo) {  // best(i) = answer for arr[:i], the first i elements
    if (i == 0) {
        return EMPTY;  // answer for no elements
    }

    if (memo.count(i)) {
        return memo[i];
    }

    int ans = RECURRENCE;  // from best(i - 1, ...), best(i - 2, ...), ... or best(j, ...) for j < i
    memo[i] = ans;
    return ans;
}

int fn(vector<int>& arr) {
    unordered_map<int, int> memo;
    return best(arr.size(), arr, memo);
}
`,Q2=`# Slot          Fewest items   Count ways   Max value
# NOTHING       inf            0            -inf
# EMPTY         0              1            0
# EXTEND(r)     r + 1          r            r + value
# MERGE(a, b)   min(a, b)      a + b        max(a, b)


def fn(sizes, goal):
    best = [NOTHING] * (goal + 1)  # best[x] = answer for a total of exactly x
    best[0] = EMPTY  # total 0: choose nothing

    for size in sizes:  # items outer: counts combinations, not orderings
        for x in range(size, goal + 1):  # forward: best[x - size] may already use this item, so it can repeat
            best[x] = MERGE(best[x], EXTEND(best[x - size]))

    return best[goal]
`,X2=`// Slot          Fewest items   Count ways   Max value
// NOTHING       Infinity       0            -Infinity
// EMPTY         0              1            0
// EXTEND(r)     r + 1          r            r + value
// MERGE(a, b)   Math.min(a, b) a + b        Math.max(a, b)


const fn = (sizes, goal) => {
    const best = new Array(goal + 1).fill(NOTHING) // best[x] = answer for a total of exactly x
    best[0] = EMPTY // total 0: choose nothing

    for (const size of sizes) { // items outer: counts combinations, not orderings
        for (let x = size; x <= goal; x++) { // forward: best[x - size] may already use this item, so it can repeat
            best[x] = MERGE(best[x], EXTEND(best[x - size]))
        }
    }

    return best[goal]
}
`,J2=`import java.util.Arrays;


// Slot          Fewest items   Count ways   Max value
// NOTHING       INF            0            -INF
// EMPTY         0              1            0
// EXTEND(r)     r + 1          r            r + value
// MERGE(a, b)   min(a, b)      a + b        max(a, b)

public int fn(int[] sizes, int goal) {
    final int INF = Integer.MAX_VALUE;
    int[] best = new int[goal + 1];  // best[x] = answer for a total of exactly x
    Arrays.fill(best, NOTHING);
    best[0] = EMPTY;  // total 0: choose nothing

    for (int size : sizes) {  // items outer: counts combinations, not orderings
        for (int x = size; x <= goal; x++) {  // forward: best[x - size] may already use this item, so it can repeat
            // NOTHING can be INF / -INF: skip unreachable totals so EXTEND can't overflow (Python's inf + 1 stays inf)
            if (best[x - size] != INF && best[x - size] != -INF) {
                best[x] = MERGE(best[x], EXTEND(best[x - size]));
            }
        }
    }

    return best[goal];
}
`,Z2=`#include <algorithm>
#include <vector>

using namespace std;

// Slot          Fewest items   Count ways   Max value
// NOTHING       INF            0            -INF
// EMPTY         0              1            0
// EXTEND(r)     r + 1          r            r + value
// MERGE(a, b)   min(a, b)      a + b        max(a, b)
//
// C++ ints overflow where Python's inf + 1 stays inf, so EXTEND is skipped
// whenever best[x - size] is still NOTHING (INF + 1 or -INF + value would overflow).


int fn(vector<int>& sizes, int goal) {
    vector<int> best(goal + 1, NOTHING);  // best[x] = answer for a total of exactly x
    best[0] = EMPTY;  // total 0: choose nothing

    for (int size : sizes) {  // items outer: counts combinations, not orderings
        for (int x = size; x <= goal; x++) {  // forward: best[x - size] may already use this item, so it can repeat
            if (best[x - size] != NOTHING) {  // guard: don't extend NOTHING (see above)
                best[x] = MERGE(best[x], EXTEND(best[x - size]));
            }
        }
    }

    return best[goal];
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
`,eS=`class Node:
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
`,nS=`class Node {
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
`,tS=`import java.util.HashMap;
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
`,aS=`#include <unordered_map>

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
`,iS=`class TrieNode:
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
`,rS=`class TrieNode {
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
`,sS=`import java.util.ArrayList;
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
`,lS=`#include <iostream>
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
`,oS=`class UnionFind:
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
`,uS=`class UnionFind {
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
`,cS=`import java.util.ArrayList;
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
`,fS=`#include <iostream>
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
`,dS=`class UnionFind:
    def __init__(self, n: int) -> None:
        self.root = list(range(n))
        self.rank = [1] * n

    def find(self, a: int) -> int:
        if self.root[a] != a:
            self.root[a] = self.find(self.root[a])  # path compression: point straight at the root
        return self.root[a]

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
`,hS=`class UnionFind {
    constructor(n) {
        this.root = [...Array(n).keys()]
        this.rank = Array(n).fill(1)
    }

    find(a) {
        if (this.root[a] !== a) {
            this.root[a] = this.find(this.root[a]) // path compression: point straight at the root
        }
        return this.root[a]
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
`,mS=`import java.util.ArrayList;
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
        if (root[a] != a) {
            root[a] = find(root[a]);  // path compression: point straight at the root
        }
        return root[a];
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
`,pS=`#include <iostream>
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
        if (root[a] != a) {
            root[a] = find(root[a]);  // path compression: point straight at the root
        }
        return root[a];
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
`,gS=`def bellman_ford(n: int, edges: list[tuple[int, int, int]], source: int) -> list[float] | None:  # edges = [(u, v, weight), ...]
    dist = [float('inf')] * n
    dist[source] = 0

    for _ in range(n - 1):  # after round r, dist covers paths of up to r edges; "at most k edges": k rounds, no cycle check
        prev = dist[:]  # read last round's values so each round adds at most one edge
        for u, v, weight in edges:
            if prev[u] + weight < dist[v]:
                dist[v] = prev[u] + weight

    for u, v, weight in edges:
        if dist[u] + weight < dist[v]:
            return None  # still improving after n - 1 rounds: negative cycle

    return dist
`,bS=`const bellmanFord = (n, edges, source) => { // edges = [[u, v, weight], ...]
    const dist = new Array(n).fill(Infinity)
    dist[source] = 0

    for (let round = 0; round < n - 1; round++) { // after round r, dist covers paths of up to r edges; "at most k edges": k rounds, no cycle check
        const prev = [...dist] // read last round's values so each round adds at most one edge
        for (const [u, v, weight] of edges) {
            if (prev[u] + weight < dist[v]) {
                dist[v] = prev[u] + weight
            }
        }
    }

    for (const [u, v, weight] of edges) {
        if (dist[u] + weight < dist[v]) {
            return null // still improving after n - 1 rounds: negative cycle
        }
    }

    return dist
}
`,vS=`import java.util.Arrays;
import java.util.List;


// edges = [{u, v, weight}, ...]; returns null on a negative cycle
public int[] bellmanFord(int n, List<int[]> edges, int source) {
    final int INF = Integer.MAX_VALUE;
    int[] dist = new int[n];
    Arrays.fill(dist, INF);
    dist[source] = 0;

    // after round r, dist covers paths of up to r edges; "at most k edges": k rounds, no cycle check
    for (int round = 0; round < n - 1; round++) {
        int[] prev = dist.clone();  // read last round's values so each round adds at most one edge
        for (int[] edge : edges) {
            int u = edge[0];
            int v = edge[1];
            int weight = edge[2];

            // != INF guard: INF + weight would overflow (Python's inf + x stays inf)
            if (prev[u] != INF && prev[u] + weight < dist[v]) {
                dist[v] = prev[u] + weight;
            }
        }
    }

    for (int[] edge : edges) {
        int u = edge[0];
        int v = edge[1];
        int weight = edge[2];

        if (dist[u] != INF && dist[u] + weight < dist[v]) {
            return null;  // still improving after n - 1 rounds: negative cycle
        }
    }

    return dist;
}
`,yS=`#include <climits>
#include <tuple>
#include <vector>

using namespace std;


// edges = {(u, v, weight), ...}; returns an empty vector (not an optional) when there is a negative cycle
vector<int> bellman_ford(int n, vector<tuple<int, int, int>>& edges, int source) {
    const int INF = INT_MAX;
    vector<int> dist(n, INF);
    dist[source] = 0;

    for (int i = 0; i < n - 1; i++) {  // after round r, dist covers paths of up to r edges; "at most k edges": k rounds, no cycle check
        vector<int> prev = dist;  // read last round's values so each round adds at most one edge
        for (auto& [u, v, weight] : edges) {
            // != INF guard: unlike Python's inf + weight, INT_MAX + weight would overflow
            if (prev[u] != INF && prev[u] + weight < dist[v]) {
                dist[v] = prev[u] + weight;
            }
        }
    }

    for (auto& [u, v, weight] : edges) {
        if (dist[u] != INF && dist[u] + weight < dist[v]) {  // same overflow guard
            return {};  // still improving after n - 1 rounds: negative cycle
        }
    }

    return dist;
}
`,wS=`from collections import deque


def fn(graph, start, target):  # graph[node] = list of neighbors
    queue = deque([start])
    seen = {start}  # mark when queued, not when popped, so nothing is queued twice
    steps = 0

    while queue:
        for _ in range(len(queue)):  # every node at distance steps
            node = queue.popleft()
            if node == target:
                return steps
            for neighbor in graph[node]:
                if neighbor not in seen:
                    seen.add(neighbor)
                    queue.append(neighbor)
        steps += 1

    return -1  # target unreachable
`,_S=`const fn = (graph, start, target) => { // graph[node] = list of neighbors
    const queue = [start]
    let head = 0 // queue[head..] is what's still waiting
    const seen = new Set([start]) // mark when queued, not when popped, so nothing is queued twice
    let steps = 0

    while (head < queue.length) {
        const levelEnd = queue.length // every node at distance steps
        while (head < levelEnd) {
            const node = queue[head++]
            if (node === target) {
                return steps
            }
            for (const neighbor of graph[node]) {
                if (!seen.has(neighbor)) {
                    seen.add(neighbor)
                    queue.push(neighbor)
                }
            }
        }
        steps++
    }

    return -1 // target unreachable
}
`,SS=`import java.util.HashSet;
import java.util.LinkedList;
import java.util.Queue;
import java.util.Set;


public int fn(int[][] graph, int start, int target) {  // graph[node] = list of neighbors
    Queue<Integer> queue = new LinkedList<>();
    queue.add(start);
    Set<Integer> seen = new HashSet<>();
    seen.add(start);  // mark when queued, not when popped, so nothing is queued twice
    int steps = 0;

    while (!queue.isEmpty()) {
        int levelSize = queue.size();  // every node at distance steps
        for (int i = 0; i < levelSize; i++) {
            int node = queue.remove();
            if (node == target) {
                return steps;
            }
            for (int neighbor : graph[node]) {
                if (!seen.contains(neighbor)) {
                    seen.add(neighbor);
                    queue.add(neighbor);
                }
            }
        }
        steps++;
    }

    return -1;  // target unreachable
}
`,xS=`#include <queue>
#include <unordered_set>
#include <vector>

using namespace std;


int fn(vector<vector<int>>& graph, int start, int target) {  // graph[node] = list of neighbors
    queue<int> que;
    que.push(start);
    unordered_set<int> seen = {start};  // mark when queued, not when popped, so nothing is queued twice
    int steps = 0;

    while (!que.empty()) {
        int level_size = que.size();  // every node at distance steps
        for (int i = 0; i < level_size; i++) {
            int node = que.front();
            que.pop();
            if (node == target) {
                return steps;
            }
            for (int neighbor : graph[node]) {
                if (!seen.count(neighbor)) {
                    seen.insert(neighbor);
                    que.push(neighbor);
                }
            }
        }
        steps++;
    }

    return -1;  // target unreachable
}
`,ES=`from collections import deque


def fn(grid):
    rows, cols = len(grid), len(grid[0])
    dist = [[-1] * cols for _ in range(rows)]  # -1 = not reached yet
    queue = deque()

    for r in range(rows):  # every source starts at distance 0, all queued before the first pop
        for c in range(cols):
            if IS_SOURCE:  # e.g. grid[r][c] == 2
                dist[r][c] = 0
                queue.append((r, c))

    while queue:
        r, c = queue.popleft()
        for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if not (0 <= nr < rows and 0 <= nc < cols) or dist[nr][nc] != -1:
                continue
            if CAN_ENTER:  # e.g. grid[nr][nc] == 1
                dist[nr][nc] = dist[r][c] + 1
                queue.append((nr, nc))

    return dist
`,TS=`const fn = (grid) => {
    const rows = grid.length
    const cols = grid[0].length
    const dist = Array.from({ length: rows }, () => new Array(cols).fill(-1)) // -1 = not reached yet
    const queue = []
    let head = 0 // queue[head..] is what's still waiting

    for (let r = 0; r < rows; r++) { // every source starts at distance 0, all queued before the first pop
        for (let c = 0; c < cols; c++) {
            if (IS_SOURCE) { // e.g. grid[r][c] === 2
                dist[r][c] = 0
                queue.push([r, c])
            }
        }
    }

    while (head < queue.length) {
        const [r, c] = queue[head++]
        for (const [nr, nc] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
            if (!(nr >= 0 && nr < rows && nc >= 0 && nc < cols) || dist[nr][nc] !== -1) {
                continue
            }
            if (CAN_ENTER) { // e.g. grid[nr][nc] === 1
                dist[nr][nc] = dist[r][c] + 1
                queue.push([nr, nc])
            }
        }
    }

    return dist
}
`,NS=`import java.util.Arrays;
import java.util.LinkedList;
import java.util.Queue;


public int[][] fn(int[][] grid) {
    int rows = grid.length;
    int cols = grid[0].length;
    int[][] dist = new int[rows][cols];  // -1 = not reached yet
    Queue<int[]> queue = new LinkedList<>();
    int[][] directions = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};

    for (int r = 0; r < rows; r++) {  // every source starts at distance 0, all queued before the first pop
        Arrays.fill(dist[r], -1);
        for (int c = 0; c < cols; c++) {
            if (IS_SOURCE) {  // e.g. grid[r][c] == 2
                dist[r][c] = 0;
                queue.offer(new int[]{r, c});
            }
        }
    }

    while (!queue.isEmpty()) {
        int[] cell = queue.remove();
        int r = cell[0];
        int c = cell[1];
        for (int[] d : directions) {
            int nr = r + d[0];
            int nc = c + d[1];
            if (nr < 0 || nr >= rows || nc < 0 || nc >= cols || dist[nr][nc] != -1) {
                continue;
            }
            if (CAN_ENTER) {  // e.g. grid[nr][nc] == 1
                dist[nr][nc] = dist[r][c] + 1;
                queue.offer(new int[]{nr, nc});
            }
        }
    }

    return dist;
}
`,kS=`#include <queue>
#include <utility>
#include <vector>

using namespace std;


vector<vector<int>> fn(vector<vector<int>>& grid) {
    int rows = grid.size();
    int cols = grid[0].size();
    vector<vector<int>> dist(rows, vector<int>(cols, -1));  // -1 = not reached yet
    queue<pair<int, int>> que;

    for (int r = 0; r < rows; r++) {  // every source starts at distance 0, all queued before the first pop
        for (int c = 0; c < cols; c++) {
            if (IS_SOURCE) {  // e.g. grid[r][c] == 2
                dist[r][c] = 0;
                que.push({r, c});
            }
        }
    }

    int directions[4][2] = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};

    while (!que.empty()) {
        auto [r, c] = que.front();
        que.pop();
        for (auto& d : directions) {
            int nr = r + d[0];
            int nc = c + d[1];
            if (!(0 <= nr && nr < rows && 0 <= nc && nc < cols) || dist[nr][nc] != -1) {
                continue;
            }
            if (CAN_ENTER) {  // e.g. grid[nr][nc] == 1
                dist[nr][nc] = dist[r][c] + 1;
                que.push({nr, nc});
            }
        }
    }

    return dist;
}
`,AS=`def fn(graph):  # graph[node] = list of neighbors, nodes 0..n-1
    seen = set()
    components = []

    for start in range(len(graph)):  # each unseen node starts a new component
        if start in seen:
            continue

        seen.add(start)
        stack = [start]
        size = 0  # TODO: or whatever each component reports

        while stack:
            node = stack.pop()
            size += 1
            for neighbor in graph[node]:
                if neighbor not in seen:
                    seen.add(neighbor)
                    stack.append(neighbor)

        components.append(size)

    return components  # len() = number of components, max() = largest
`,OS=`const fn = (graph) => { // graph[node] = list of neighbors, nodes 0..n-1
    const seen = new Set()
    const components = []

    for (let start = 0; start < graph.length; start++) { // each unseen node starts a new component
        if (seen.has(start)) {
            continue
        }

        seen.add(start)
        const stack = [start]
        let size = 0 // TODO: or whatever each component reports

        while (stack.length) {
            const node = stack.pop()
            size++
            for (const neighbor of graph[node]) {
                if (!seen.has(neighbor)) {
                    seen.add(neighbor)
                    stack.push(neighbor)
                }
            }
        }

        components.push(size)
    }

    return components // length = number of components, Math.max(...) = largest
}
`,MS=`import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.Stack;


public List<Integer> fn(int[][] graph) {  // graph[node] = list of neighbors, nodes 0..n-1
    Set<Integer> seen = new HashSet<>();
    List<Integer> components = new ArrayList<>();

    for (int start = 0; start < graph.length; start++) {  // each unseen node starts a new component
        if (seen.contains(start)) {
            continue;
        }

        seen.add(start);
        Stack<Integer> stack = new Stack<>();
        stack.push(start);
        int size = 0;  // TODO: or whatever each component reports

        while (!stack.isEmpty()) {
            int node = stack.pop();
            size++;
            for (int neighbor : graph[node]) {
                if (!seen.contains(neighbor)) {
                    seen.add(neighbor);
                    stack.push(neighbor);
                }
            }
        }

        components.add(size);
    }

    return components;  // size() = number of components, max = largest
}
`,CS=`#include <stack>
#include <unordered_set>
#include <vector>

using namespace std;


vector<int> fn(vector<vector<int>>& graph) {  // graph[node] = list of neighbors, nodes 0..n-1
    unordered_set<int> seen;
    vector<int> components;

    for (int start = 0; start < (int)graph.size(); start++) {  // each unseen node starts a new component
        if (seen.count(start)) {
            continue;
        }

        seen.insert(start);
        stack<int> stk;
        stk.push(start);
        int size = 0;  // TODO: or whatever each component reports

        while (!stk.empty()) {
            int node = stk.top();
            stk.pop();
            size++;
            for (int neighbor : graph[node]) {
                if (!seen.count(neighbor)) {
                    seen.insert(neighbor);
                    stk.push(neighbor);
                }
            }
        }

        components.push_back(size);
    }

    return components;  // size() = number of components, max element = largest
}
`,RS=`def fn(graph):  # graph[node] = list of neighbors, nodes 0..n-1
    seen = set()

    def dfs(node):  # returns the size of node's component
        size = 1  # TODO: or whatever each component reports
        for neighbor in graph[node]:
            if neighbor not in seen:
                seen.add(neighbor)
                size += dfs(neighbor)
        return size

    components = []
    for start in range(len(graph)):  # each unseen node starts a new component
        if start not in seen:
            seen.add(start)
            components.append(dfs(start))

    return components  # len() = number of components, max() = largest
`,zS=`const fn = (graph) => { // graph[node] = list of neighbors, nodes 0..n-1
    const seen = new Set()

    const dfs = (node) => { // returns the size of node's component
        let size = 1 // TODO: or whatever each component reports
        for (const neighbor of graph[node]) {
            if (!seen.has(neighbor)) {
                seen.add(neighbor)
                size += dfs(neighbor)
            }
        }
        return size
    }

    const components = []
    for (let start = 0; start < graph.length; start++) { // each unseen node starts a new component
        if (!seen.has(start)) {
            seen.add(start)
            components.push(dfs(start))
        }
    }

    return components // length = number of components, Math.max(...) = largest
}
`,LS=`import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;


public List<Integer> fn(int[][] graph) {  // graph[node] = list of neighbors, nodes 0..n-1
    Set<Integer> seen = new HashSet<>();
    List<Integer> components = new ArrayList<>();

    for (int start = 0; start < graph.length; start++) {  // each unseen node starts a new component
        if (!seen.contains(start)) {
            seen.add(start);
            components.add(dfs(start, graph, seen));
        }
    }

    return components;  // size() = number of components, max = largest
}

// returns the size of node's component
private int dfs(int node, int[][] graph, Set<Integer> seen) {
    int size = 1;  // TODO: or whatever each component reports
    for (int neighbor : graph[node]) {
        if (!seen.contains(neighbor)) {
            seen.add(neighbor);
            size += dfs(neighbor, graph, seen);
        }
    }
    return size;
}
`,jS=`#include <unordered_set>
#include <vector>

using namespace std;


int dfs(int node, vector<vector<int>>& graph, unordered_set<int>& seen) {  // returns the size of node's component
    int size = 1;  // TODO: or whatever each component reports
    for (int neighbor : graph[node]) {
        if (!seen.count(neighbor)) {
            seen.insert(neighbor);
            size += dfs(neighbor, graph, seen);
        }
    }
    return size;
}

vector<int> fn(vector<vector<int>>& graph) {  // graph[node] = list of neighbors, nodes 0..n-1
    unordered_set<int> seen;
    vector<int> components;

    for (int start = 0; start < (int)graph.size(); start++) {  // each unseen node starts a new component
        if (!seen.count(start)) {
            seen.insert(start);
            components.push_back(dfs(start, graph, seen));
        }
    }

    return components;  // size() = number of components, max element = largest
}
`,DS=`from heapq import heappop, heappush


def dijkstra(graph: list[list[tuple[int, int]]], source: int) -> list[float]:  # graph[node] = [(neighbor, weight), ...], weights >= 0
    dist = [float('inf')] * len(graph)
    dist[source] = 0
    heap = [(0, source)]

    while heap:
        d, node = heappop(heap)

        if d > dist[node]:
            continue  # stale entry: node was already reached by a shorter path

        for neighbor, weight in graph[node]:
            if d + weight < dist[neighbor]:
                dist[neighbor] = d + weight
                heappush(heap, (dist[neighbor], neighbor))

    return dist
`,qS=`class MinHeap { // entries are arrays ordered by entry[0], like Python's heapq tuples
    constructor() {
        this.items = []
    }

    size() {
        return this.items.length
    }

    push(entry) {
        this.items.push(entry)
        let i = this.items.length - 1
        while (i > 0) {
            const parent = (i - 1) >> 1
            if (this.items[parent][0] <= this.items[i][0]) break
            this.swap(i, parent)
            i = parent
        }
    }

    pop() {
        const top = this.items[0]
        const last = this.items.pop()
        if (this.items.length > 0) {
            this.items[0] = last
            let i = 0
            while (true) {
                const left = 2 * i + 1
                const right = left + 1
                let smallest = i
                if (left < this.items.length && this.items[left][0] < this.items[smallest][0]) smallest = left
                if (right < this.items.length && this.items[right][0] < this.items[smallest][0]) smallest = right
                if (smallest === i) break
                this.swap(i, smallest)
                i = smallest
            }
        }
        return top
    }

    swap(a, b) {
        [this.items[a], this.items[b]] = [this.items[b], this.items[a]]
    }
}


const dijkstra = (graph, source) => { // graph[node] = [[neighbor, weight], ...], weights >= 0
    const dist = new Array(graph.length).fill(Infinity)
    dist[source] = 0
    const heap = new MinHeap()
    heap.push([0, source])

    while (heap.size() > 0) {
        const [d, node] = heap.pop()

        if (d > dist[node]) {
            continue // stale entry: node was already reached by a shorter path
        }

        for (const [neighbor, weight] of graph[node]) {
            if (d + weight < dist[neighbor]) {
                dist[neighbor] = d + weight
                heap.push([dist[neighbor], neighbor])
            }
        }
    }

    return dist
}
`,BS=`import java.util.Arrays;
import java.util.List;
import java.util.PriorityQueue;


// graph.get(node) = [{neighbor, weight}, ...], weights >= 0
public int[] dijkstra(List<List<int[]>> graph, int source) {
    final int INF = Integer.MAX_VALUE;
    int[] dist = new int[graph.size()];
    Arrays.fill(dist, INF);
    dist[source] = 0;

    PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));  // {distance, node}
    heap.offer(new int[]{0, source});

    while (!heap.isEmpty()) {
        int[] top = heap.poll();
        int d = top[0];
        int node = top[1];

        if (d > dist[node]) {
            continue;  // stale entry: node was already reached by a shorter path
        }

        for (int[] edge : graph.get(node)) {
            int neighbor = edge[0];
            int weight = edge[1];

            // d is always finite here (only reached nodes are queued), so d + weight can't hit INF
            if (d + weight < dist[neighbor]) {
                dist[neighbor] = d + weight;
                heap.offer(new int[]{dist[neighbor], neighbor});
            }
        }
    }

    return dist;
}
`,US=`#include <climits>
#include <functional>
#include <queue>
#include <utility>
#include <vector>

using namespace std;


vector<int> dijkstra(vector<vector<pair<int, int>>>& graph, int source) {  // graph[node] = {(neighbor, weight), ...}, weights >= 0
    vector<int> dist(graph.size(), INT_MAX);
    dist[source] = 0;
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> heap;
    heap.push({0, source});

    while (!heap.empty()) {
        auto [d, node] = heap.top();
        heap.pop();

        if (d > dist[node]) {
            continue;  // stale entry: node was already reached by a shorter path
        }

        for (auto [neighbor, weight] : graph[node]) {
            if (d + weight < dist[neighbor]) {  // d is always finite here, so no overflow
                dist[neighbor] = d + weight;
                heap.push({dist[neighbor], neighbor});
            }
        }
    }

    return dist;
}
`,HS=`from collections import deque


def topological_sort(n: int, graph: list[list[int]]) -> list[int]:  # graph[node] = nodes it points to
    indegree = [0] * n  # edges coming into each node
    for node in range(n):
        for neighbor in graph[node]:
            indegree[neighbor] += 1

    queue = deque(node for node in range(n) if indegree[node] == 0)
    order = []

    while queue:
        node = queue.popleft()
        order.append(node)

        for neighbor in graph[node]:
            indegree[neighbor] -= 1
            if indegree[neighbor] == 0:  # everything pointing at it is already placed
                queue.append(neighbor)

    return order if len(order) == n else []  # shorter means a cycle blocked some nodes
`,YS=`const kahnTopologicalSort = (n, graph) => { // graph[node] = nodes it points to
    const indegree = new Array(n).fill(0) // edges coming into each node
    for (let node = 0; node < n; node++) {
        for (const neighbor of graph[node]) {
            indegree[neighbor]++
        }
    }

    const queue = []
    let head = 0 // queue[head..] is what's still waiting
    for (let node = 0; node < n; node++) {
        if (indegree[node] === 0) {
            queue.push(node)
        }
    }
    const order = []

    while (head < queue.length) {
        const node = queue[head++]
        order.push(node)

        for (const neighbor of graph[node]) {
            indegree[neighbor]--
            if (indegree[neighbor] === 0) { // everything pointing at it is already placed
                queue.push(neighbor)
            }
        }
    }

    return order.length === n ? order : [] // shorter means a cycle blocked some nodes
}
`,GS=`import java.util.ArrayList;
import java.util.LinkedList;
import java.util.List;
import java.util.Queue;


// graph.get(node) = nodes it points to
public static List<Integer> topologicalSort(int n, List<List<Integer>> graph) {
    int[] indegree = new int[n];  // edges coming into each node
    for (int node = 0; node < n; node++) {
        for (int neighbor : graph.get(node)) {
            indegree[neighbor]++;
        }
    }

    Queue<Integer> queue = new LinkedList<>();
    for (int node = 0; node < n; node++) {
        if (indegree[node] == 0) {
            queue.offer(node);
        }
    }
    List<Integer> order = new ArrayList<>();

    while (!queue.isEmpty()) {
        int node = queue.poll();
        order.add(node);

        for (int neighbor : graph.get(node)) {
            indegree[neighbor]--;
            if (indegree[neighbor] == 0) {  // everything pointing at it is already placed
                queue.offer(neighbor);
            }
        }
    }

    return order.size() == n ? order : new ArrayList<>();  // shorter means a cycle blocked some nodes
}
`,VS=`#include <queue>
#include <vector>

using namespace std;


vector<int> topological_sort(int n, vector<vector<int>>& graph) {  // graph[node] = nodes it points to
    vector<int> indegree(n, 0);  // edges coming into each node
    for (int node = 0; node < n; node++) {
        for (int neighbor : graph[node]) {
            indegree[neighbor]++;
        }
    }

    queue<int> que;
    for (int node = 0; node < n; node++) {
        if (indegree[node] == 0) {
            que.push(node);
        }
    }
    vector<int> order;

    while (!que.empty()) {
        int node = que.front();
        que.pop();
        order.push_back(node);

        for (int neighbor : graph[node]) {
            indegree[neighbor]--;
            if (indegree[neighbor] == 0) {  // everything pointing at it is already placed
                que.push(neighbor);
            }
        }
    }

    return (int)order.size() == n ? order : vector<int>();  // shorter means a cycle blocked some nodes
}
`,KS=`def kruskal(n: int, edges: list[tuple[int, int, int]]) -> list[tuple[int, int, int]]:  # edges = [(u, v, weight), ...]
    uf = UnionFind(n)
    mst = []

    for u, v, weight in sorted(edges, key=lambda edge: edge[2]):  # cheapest first
        if not uf.connected(u, v):  # skip edges that would close a cycle
            uf.union(u, v)
            mst.append((u, v, weight))

    return mst
`,IS=`const kruskalMst = (n, edges) => { // edges = [[u, v, weight], ...]
    const uf = new UnionFind(n)
    const mst = []

    for (const [u, v, weight] of [...edges].sort((a, b) => a[2] - b[2])) { // cheapest first
        if (!uf.connected(u, v)) { // skip edges that would close a cycle
            uf.union(u, v)
            mst.push([u, v, weight])
        }
    }

    return mst
}
`,QS=`import java.util.ArrayList;
import java.util.List;


// edges = [{u, v, weight}, ...]
public List<int[]> kruskal(int n, List<int[]> edges) {
    UnionFind uf = new UnionFind(n);
    List<int[]> mst = new ArrayList<>();

    List<int[]> sorted = new ArrayList<>(edges);
    sorted.sort((a, b) -> Integer.compare(a[2], b[2]));  // cheapest first

    for (int[] edge : sorted) {
        int u = edge[0];
        int v = edge[1];

        if (!uf.connected(u, v)) {  // skip edges that would close a cycle
            uf.union(u, v);
            mst.add(edge);
        }
    }

    return mst;
}
`,XS=`#include <algorithm>
#include <tuple>
#include <vector>

using namespace std;


vector<tuple<int, int, int>> kruskal(int n, vector<tuple<int, int, int>>& edges) {  // edges = {(u, v, weight), ...}
    UnionFind uf(n);
    vector<tuple<int, int, int>> mst;

    vector<tuple<int, int, int>> sorted_edges = edges;  // sort a copy, like Python's sorted()
    sort(sorted_edges.begin(), sorted_edges.end(), [](const auto& a, const auto& b) {
        return get<2>(a) < get<2>(b);  // cheapest first
    });

    for (auto& [u, v, weight] : sorted_edges) {
        if (!uf.connected(u, v)) {  // skip edges that would close a cycle
            uf.unionSets(u, v);
            mst.emplace_back(u, v, weight);
        }
    }

    return mst;
}
`,JS=`from heapq import heappop, heappush


def prim(n: int, graph: list[list[tuple[int, int]]]) -> list[tuple[int, int, int]]:  # graph[node] = [(neighbor, weight), ...], undirected
    in_tree = [False] * n
    heap = [(0, 0, -1)]  # (weight, node, parent); grow the tree from node 0
    mst = []

    while heap:
        weight, node, parent = heappop(heap)

        if in_tree[node]:
            continue  # already joined by a cheaper edge

        in_tree[node] = True
        if parent != -1:
            mst.append((parent, node, weight))

        for neighbor, edge_weight in graph[node]:
            if not in_tree[neighbor]:
                heappush(heap, (edge_weight, neighbor, node))

    return mst
`,ZS=`class MinHeap { // entries are arrays ordered by entry[0], like Python's heapq tuples
    constructor() {
        this.items = []
    }

    size() {
        return this.items.length
    }

    push(entry) {
        this.items.push(entry)
        let i = this.items.length - 1
        while (i > 0) {
            const parent = (i - 1) >> 1
            if (this.items[parent][0] <= this.items[i][0]) break
            this.swap(i, parent)
            i = parent
        }
    }

    pop() {
        const top = this.items[0]
        const last = this.items.pop()
        if (this.items.length > 0) {
            this.items[0] = last
            let i = 0
            while (true) {
                const left = 2 * i + 1
                const right = left + 1
                let smallest = i
                if (left < this.items.length && this.items[left][0] < this.items[smallest][0]) smallest = left
                if (right < this.items.length && this.items[right][0] < this.items[smallest][0]) smallest = right
                if (smallest === i) break
                this.swap(i, smallest)
                i = smallest
            }
        }
        return top
    }

    swap(a, b) {
        [this.items[a], this.items[b]] = [this.items[b], this.items[a]]
    }
}


const prim = (n, graph) => { // graph[node] = [[neighbor, weight], ...], undirected
    const inTree = new Array(n).fill(false)
    const heap = new MinHeap()
    heap.push([0, 0, -1]) // [weight, node, parent]; grow the tree from node 0
    const mst = []

    while (heap.size() > 0) {
        const [weight, node, parent] = heap.pop()

        if (inTree[node]) {
            continue // already joined by a cheaper edge
        }

        inTree[node] = true
        if (parent !== -1) {
            mst.push([parent, node, weight])
        }

        for (const [neighbor, edgeWeight] of graph[node]) {
            if (!inTree[neighbor]) {
                heap.push([edgeWeight, neighbor, node])
            }
        }
    }

    return mst
}
`,PS=`import java.util.ArrayList;
import java.util.List;
import java.util.PriorityQueue;


// graph.get(node) = [{neighbor, weight}, ...], undirected; returns edges as {parent, node, weight}
public List<int[]> prim(int n, List<List<int[]>> graph) {
    boolean[] inTree = new boolean[n];
    PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));  // {weight, node, parent}
    heap.offer(new int[]{0, 0, -1});  // grow the tree from node 0
    List<int[]> mst = new ArrayList<>();

    while (!heap.isEmpty()) {
        int[] top = heap.poll();
        int weight = top[0];
        int node = top[1];
        int parent = top[2];

        if (inTree[node]) {
            continue;  // already joined by a cheaper edge
        }

        inTree[node] = true;
        if (parent != -1) {
            mst.add(new int[]{parent, node, weight});
        }

        for (int[] edge : graph.get(node)) {
            int neighbor = edge[0];
            int edgeWeight = edge[1];
            if (!inTree[neighbor]) {
                heap.offer(new int[]{edgeWeight, neighbor, node});
            }
        }
    }

    return mst;
}
`,FS=`#include <functional>
#include <queue>
#include <tuple>
#include <utility>
#include <vector>

using namespace std;


vector<tuple<int, int, int>> prim(int n, vector<vector<pair<int, int>>>& graph) {  // graph[node] = {(neighbor, weight), ...}, undirected
    vector<bool> in_tree(n, false);
    priority_queue<tuple<int, int, int>, vector<tuple<int, int, int>>, greater<tuple<int, int, int>>> heap;
    heap.push({0, 0, -1});  // (weight, node, parent); grow the tree from node 0
    vector<tuple<int, int, int>> mst;

    while (!heap.empty()) {
        auto [weight, node, parent] = heap.top();
        heap.pop();

        if (in_tree[node]) {
            continue;  // already joined by a cheaper edge
        }

        in_tree[node] = true;
        if (parent != -1) {
            mst.emplace_back(parent, node, weight);
        }

        for (auto [neighbor, edge_weight] : graph[node]) {
            if (!in_tree[neighbor]) {
                heap.push({edge_weight, neighbor, node});
            }
        }
    }

    return mst;
}
`,WS=`def fn(nums):  # Jump Game: can you reach the last index?
    farthest = 0  # farthest index reachable so far

    for i, jump in enumerate(nums):
        if i > farthest:
            return False  # stuck: nothing reachable gets to i
        farthest = max(farthest, i + jump)

    return True
`,$S=`const fn = (nums) => { // Jump Game: can you reach the last index?
    let farthest = 0 // farthest index reachable so far

    for (let i = 0; i < nums.length; i++) {
        if (i > farthest) {
            return false // stuck: nothing reachable gets to i
        }
        farthest = Math.max(farthest, i + nums[i])
    }

    return true
}
`,ex=`public boolean fn(int[] nums) {  // Jump Game: can you reach the last index?
    int farthest = 0;  // farthest index reachable so far

    for (int i = 0; i < nums.length; i++) {
        if (i > farthest) {
            return false;  // stuck: nothing reachable gets to i
        }
        farthest = Math.max(farthest, i + nums[i]);
    }

    return true;
}
`,nx=`#include <algorithm>
#include <vector>

using namespace std;


bool fn(vector<int>& nums) {  // Jump Game: can you reach the last index?
    int farthest = 0;  // farthest index reachable so far

    for (int i = 0; i < (int)nums.size(); i++) {
        int jump = nums[i];
        if (i > farthest) {
            return false;  // stuck: nothing reachable gets to i
        }
        farthest = max(farthest, i + jump);
    }

    return true;
}
`,tx=`from collections import defaultdict


def fn(arr, k):
    prefix_counts = defaultdict(int)  # prefix sum -> how many times seen
    prefix_counts[0] = 1  # the empty prefix
    prefix = 0
    ans = 0

    for num in arr:
        prefix += num  # TODO: or whatever running value the problem uses
        ans += prefix_counts[prefix - k]  # subarrays ending here that sum to k
        prefix_counts[prefix] += 1

    return ans
`,ax=`const fn = (arr, k) => {
    const prefixCounts = new Map() // prefix sum -> how many times seen
    prefixCounts.set(0, 1) // the empty prefix
    let prefix = 0
    let ans = 0

    for (const num of arr) {
        prefix += num // TODO: or whatever running value the problem uses
        ans += prefixCounts.get(prefix - k) || 0 // subarrays ending here that sum to k
        prefixCounts.set(prefix, (prefixCounts.get(prefix) || 0) + 1)
    }

    return ans
}
`,ix=`import java.util.HashMap;
import java.util.Map;


public int fn(int[] arr, int k) {
    Map<Integer, Integer> prefixCounts = new HashMap<>();  // prefix sum -> how many times seen
    prefixCounts.put(0, 1);  // the empty prefix
    int prefix = 0;
    int ans = 0;

    for (int num : arr) {
        prefix += num;  // TODO: or whatever running value the problem uses
        ans += prefixCounts.getOrDefault(prefix - k, 0);  // subarrays ending here that sum to k
        prefixCounts.merge(prefix, 1, Integer::sum);
    }

    return ans;
}
`,rx=`#include <vector>
#include <unordered_map>

using namespace std;


int fn(vector<int>& arr, int k) {
    unordered_map<int, int> prefix_counts;  // prefix sum -> how many times seen
    prefix_counts[0] = 1;  // the empty prefix
    int prefix = 0;
    int ans = 0;

    for (int num : arr) {
        prefix += num;  // TODO: or whatever running value the problem uses
        ans += prefix_counts[prefix - k];  // subarrays ending here that sum to k
        prefix_counts[prefix]++;
    }

    return ans;
}
`,sx=`def fn(arr, target):
    counts = {}  # value -> occurrences so far
    ans = 0

    for num in arr:
        ans += counts.get(target - num, 0)  # pairs with an earlier value that sum to target
        counts[num] = counts.get(num, 0) + 1

    return ans
`,lx=`const fn = (arr, target) => {
    const counts = new Map() // value -> occurrences so far
    let ans = 0

    for (const num of arr) {
        ans += counts.get(target - num) || 0 // pairs with an earlier value that sum to target
        counts.set(num, (counts.get(num) || 0) + 1)
    }

    return ans
}
`,ox=`import java.util.HashMap;
import java.util.Map;


public int fn(int[] arr, int target) {
    Map<Integer, Integer> counts = new HashMap<>();  // value -> occurrences so far
    int ans = 0;

    for (int num : arr) {
        ans += counts.getOrDefault(target - num, 0);  // pairs with an earlier value that sum to target
        counts.merge(num, 1, Integer::sum);
    }

    return ans;
}
`,ux=`#include <unordered_map>
#include <vector>

using namespace std;


int fn(vector<int>& arr, int target) {
    unordered_map<int, int> counts;  // value -> occurrences so far
    int ans = 0;

    for (int num : arr) {
        auto it = counts.find(target - num);
        if (it != counts.end()) {
            ans += it->second;  // pairs with an earlier value that sum to target
        }
        counts[num]++;
    }

    return ans;
}
`,cx=`from collections import defaultdict


def fn(s):
    counts = defaultdict(int)  # char -> occurrences in s[left..right]
    left = 0
    ans = 0

    for right, char in enumerate(s):
        counts[char] += 1

        while WINDOW_INVALID:  # e.g. counts[char] > 1 for no repeats
            counts[s[left]] -= 1
            left += 1

        ans = max(ans, right - left + 1)

    return ans
`,fx=`function fn(s) {
    const counts = new Map() // char -> occurrences in s[left..right]
    let left = 0
    let ans = 0

    for (let right = 0; right < s.length; right++) {
        const char = s[right]
        counts.set(char, (counts.get(char) || 0) + 1)

        while (WINDOW_INVALID) { // e.g. counts.get(char) > 1 for no repeats
            counts.set(s[left], counts.get(s[left]) - 1)
            left += 1
        }

        ans = Math.max(ans, right - left + 1)
    }

    return ans
}
`,dx=`import java.util.HashMap;
import java.util.Map;


public int fn(String s) {
    Map<Character, Integer> counts = new HashMap<>();  // char -> occurrences in s[left..right]
    int left = 0;
    int ans = 0;

    for (int right = 0; right < s.length(); right++) {
        char ch = s.charAt(right);
        counts.merge(ch, 1, Integer::sum);

        while (WINDOW_INVALID) {  // e.g. counts.get(ch) > 1 for no repeats
            counts.merge(s.charAt(left), -1, Integer::sum);
            left++;
        }

        ans = Math.max(ans, right - left + 1);
    }

    return ans;
}
`,hx=`#include <algorithm>
#include <string>
#include <unordered_map>

using namespace std;


int fn(string s) {
    unordered_map<char, int> counts;  // char -> occurrences in s[left..right]
    int left = 0;
    int ans = 0;

    for (int right = 0; right < (int)s.size(); right++) {
        char ch = s[right];
        counts[ch]++;

        while (WINDOW_INVALID) {  // e.g. counts[ch] > 1 for no repeats
            counts[s[left]]--;
            left++;
        }

        ans = max(ans, right - left + 1);
    }

    return ans;
}
`,mx=`from heapq import heappop, heappush


def fn(arr, k):
    heap = []  # min-heap of the k best so far; heap[0] is the weakest of them

    for num in arr:
        heappush(heap, (PRIORITY, num))  # e.g. num, a frequency, or -distance
        if len(heap) > k:
            heappop(heap)  # drop the weakest so k remain

    return [num for _, num in heap]
`,px=`class MinHeap { // entries are arrays ordered by entry[0], like Python's heapq tuples
    constructor() {
        this.items = []
    }

    size() {
        return this.items.length
    }

    push(entry) {
        this.items.push(entry)
        let i = this.items.length - 1
        while (i > 0) {
            const parent = (i - 1) >> 1
            if (this.items[parent][0] <= this.items[i][0]) break
            this.swap(i, parent)
            i = parent
        }
    }

    pop() {
        const top = this.items[0]
        const last = this.items.pop()
        if (this.items.length > 0) {
            this.items[0] = last
            let i = 0
            while (true) {
                const left = 2 * i + 1
                const right = left + 1
                let smallest = i
                if (left < this.items.length && this.items[left][0] < this.items[smallest][0]) smallest = left
                if (right < this.items.length && this.items[right][0] < this.items[smallest][0]) smallest = right
                if (smallest === i) break
                this.swap(i, smallest)
                i = smallest
            }
        }
        return top
    }

    swap(a, b) {
        [this.items[a], this.items[b]] = [this.items[b], this.items[a]]
    }
}


const fn = (arr, k) => {
    const heap = new MinHeap() // the k best so far; the root is the weakest of them

    for (const num of arr) {
        heap.push([PRIORITY, num]) // e.g. num, a frequency, or -distance
        if (heap.size() > k) {
            heap.pop() // drop the weakest so k remain
        }
    }

    return heap.items.map(([, num]) => num)
}
`,gx=`import java.util.PriorityQueue;


public int[] fn(int[] arr, int k) {
    // min-heap of {priority, num}: the k best so far; heap.peek() is the weakest of them
    PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));

    for (int num : arr) {
        heap.offer(new int[]{PRIORITY, num});  // e.g. num, a frequency, or -distance
        if (heap.size() > k) {
            heap.poll();  // drop the weakest so k remain
        }
    }

    int[] ans = new int[heap.size()];
    int i = 0;
    for (int[] entry : heap) {
        ans[i++] = entry[1];
    }

    return ans;
}
`,bx=`#include <functional>
#include <queue>
#include <utility>
#include <vector>

using namespace std;


vector<int> fn(vector<int>& arr, int k) {
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> heap;  // min-heap of the k best so far; heap.top() is the weakest of them

    for (int num : arr) {
        heap.push({PRIORITY, num});  // e.g. num, a frequency, or -distance
        if ((int)heap.size() > k) {
            heap.pop();  // drop the weakest so k remain
        }
    }

    vector<int> ans;
    while (!heap.empty()) {
        ans.push_back(heap.top().second);
        heap.pop();
    }
    return ans;
}
`,vx=`from heapq import heappop, heappush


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
`,yx=`// LeetCode provides MinPriorityQueue / MaxPriorityQueue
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
`,wx=`import java.util.Comparator;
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
`,_x=`#include <queue>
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
`,Sx=`from heapq import heappop, heappush


class MedianFinder:
    def __init__(self):
        self.low = []  # lower half, as a max-heap (values negated)
        self.high = []  # upper half, as a min-heap

    def add_num(self, num):
        heappush(self.low, -num)
        heappush(self.high, -heappop(self.low))  # move low's largest up so every low <= every high

        if len(self.high) > len(self.low):  # keep low the same size or one larger
            heappush(self.low, -heappop(self.high))

    def find_median(self):
        if len(self.low) > len(self.high):
            return -self.low[0]
        return (-self.low[0] + self.high[0]) / 2
`,xx=`// LeetCode provides MinPriorityQueue / MaxPriorityQueue
class MedianFinder {
    constructor() {
        this.low = new MaxPriorityQueue() // lower half
        this.high = new MinPriorityQueue() // upper half
    }

    addNum(num) {
        this.low.enqueue(num)
        this.high.enqueue(this.low.dequeue()) // move low's largest up so every low <= every high

        if (this.high.size() > this.low.size()) { // keep low the same size or one larger
            this.low.enqueue(this.high.dequeue())
        }
    }

    findMedian() {
        if (this.low.size() > this.high.size()) {
            return this.low.front()
        }
        return (this.low.front() + this.high.front()) / 2
    }
}
`,Ex=`import java.util.Collections;
import java.util.PriorityQueue;


class MedianFinder {
    private final PriorityQueue<Integer> low;   // lower half, as a max-heap
    private final PriorityQueue<Integer> high;  // upper half, as a min-heap

    public MedianFinder() {
        this.low = new PriorityQueue<>(Collections.reverseOrder());
        this.high = new PriorityQueue<>();
    }

    public void addNum(int num) {
        low.offer(num);
        high.offer(low.poll());  // move low's largest up so every low <= every high

        if (high.size() > low.size()) {  // keep low the same size or one larger
            low.offer(high.poll());
        }
    }

    public double findMedian() {
        if (low.size() > high.size()) {
            return low.peek();
        }
        return (low.peek() + high.peek()) / 2.0;
    }
}
`,Tx=`#include <functional>
#include <queue>
#include <vector>

using namespace std;


class MedianFinder {
private:
    priority_queue<int> low;  // lower half, as a max-heap
    priority_queue<int, vector<int>, greater<int>> high;  // upper half, as a min-heap

public:
    void addNum(int num) {
        low.push(num);
        high.push(low.top());  // move low's largest up so every low <= every high
        low.pop();

        if (high.size() > low.size()) {  // keep low the same size or one larger
            low.push(high.top());
            high.pop();
        }
    }

    double findMedian() {
        if (low.size() > high.size()) {
            return low.top();
        }
        return (low.top() + high.top()) / 2.0;
    }
};
`,Nx=`def fn(head):
    slow = head
    fast = head

    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        # TODO: per-step check, e.g. slow is fast means there's a cycle

    return slow  # the middle node (the second one when the length is even)
`,kx=`const fn = (head) => {
    let slow = head
    let fast = head

    while (fast && fast.next) {
        slow = slow.next
        fast = fast.next.next
        // TODO: per-step check, e.g. slow === fast means there's a cycle
    }

    return slow // the middle node (the second one when the length is even)
}
`,Ax=`public ListNode fn(ListNode head) {
    ListNode slow = head;
    ListNode fast = head;

    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
        // TODO: per-step check, e.g. slow == fast means there's a cycle
    }

    return slow;  // the middle node (the second one when the length is even)
}
`,Ox=`using namespace std;


ListNode* fn(ListNode* head) {
    ListNode* slow = head;
    ListNode* fast = head;

    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
        // TODO: per-step check, e.g. slow == fast means there's a cycle
    }

    return slow;  // the middle node (the second one when the length is even)
}
`,Mx=`def fn(l1, l2):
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
`,Cx=`const fn = (l1, l2) => {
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
`,Rx=`public ListNode fn(ListNode l1, ListNode l2) {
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
`,zx=`ListNode* fn(ListNode* l1, ListNode* l2) {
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
`,Lx=`def fn(head):
    prev = None
    curr = head

    while curr:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt

    return prev
`,jx=`const fn = (head) => {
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
`,Dx=`public ListNode fn(ListNode head) {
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
`,qx=`ListNode* fn(ListNode* head) {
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
`,Bx=`def fn(head):
    if not head or not head.next:
        return

    # split: slow stops at the end of the first half
    slow, fast = head, head.next
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next

    second = slow.next
    slow.next = None

    # reverse the second half
    prev = None
    while second:
        nxt = second.next
        second.next = prev
        prev = second
        second = nxt

    # merge: alternate one node from each half
    first, second = head, prev
    while second:
        first_next, second_next = first.next, second.next
        first.next = second
        second.next = first_next
        first, second = first_next, second_next
`,Ux=`const fn = (head) => {
    if (!head || !head.next) return

    // split: slow stops at the end of the first half
    let slow = head
    let fast = head.next
    while (fast && fast.next) {
        slow = slow.next
        fast = fast.next.next
    }

    let second = slow.next
    slow.next = null

    // reverse the second half
    let prev = null
    while (second) {
        const nxt = second.next
        second.next = prev
        prev = second
        second = nxt
    }

    // merge: alternate one node from each half
    let first = head
    second = prev
    while (second) {
        const firstNext = first.next
        const secondNext = second.next
        first.next = second
        second.next = firstNext
        first = firstNext
        second = secondNext
    }
}
`,Hx=`public void fn(ListNode head) {
    if (head == null || head.next == null) return;

    // split: slow stops at the end of the first half
    ListNode slow = head;
    ListNode fast = head.next;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
    }

    ListNode second = slow.next;
    slow.next = null;

    // reverse the second half
    ListNode prev = null;
    while (second != null) {
        ListNode nxt = second.next;
        second.next = prev;
        prev = second;
        second = nxt;
    }

    // merge: alternate one node from each half
    ListNode first = head;
    second = prev;
    while (second != null) {
        ListNode firstNext = first.next;
        ListNode secondNext = second.next;
        first.next = second;
        second.next = firstNext;
        first = firstNext;
        second = secondNext;
    }
}
`,Yx=`using namespace std;


void fn(ListNode* head) {
    if (!head || !head->next) return;

    // split: slow stops at the end of the first half
    ListNode* slow = head;
    ListNode* fast = head->next;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
    }

    ListNode* second = slow->next;
    slow->next = nullptr;

    // reverse the second half
    ListNode* prev = nullptr;
    while (second) {
        ListNode* nxt = second->next;
        second->next = prev;
        prev = second;
        second = nxt;
    }

    // merge: alternate one node from each half
    ListNode* first = head;
    second = prev;
    while (second) {
        ListNode* first_next = first->next;
        ListNode* second_next = second->next;
        first->next = second;
        second->next = first_next;
        first = first_next;
        second = second_next;
    }
}
`,Gx=`def fn(arr):
    prefix = [0] * (len(arr) + 1)  # prefix[i] = sum of arr[:i]

    for i, num in enumerate(arr):
        prefix[i + 1] = prefix[i] + num

    # sum of arr[left..right], inclusive: prefix[right + 1] - prefix[left]
    return prefix
`,Vx=`const fn = (arr) => {
    const prefix = new Array(arr.length + 1).fill(0) // prefix[i] = sum of arr[0..i-1]

    for (let i = 0; i < arr.length; i++) {
        prefix[i + 1] = prefix[i] + arr[i]
    }

    // sum of arr[left..right], inclusive: prefix[right + 1] - prefix[left]
    return prefix
}
`,Kx=`public int[] fn(int[] arr) {
    int[] prefix = new int[arr.length + 1];  // prefix[i] = sum of arr[0..i-1]

    for (int i = 0; i < arr.length; i++) {
        prefix[i + 1] = prefix[i] + arr[i];
    }

    // sum of arr[left..right], inclusive: prefix[right + 1] - prefix[left]
    return prefix;
}
`,Ix=`#include <vector>

using namespace std;


vector<int> fn(vector<int>& arr) {
    vector<int> prefix(arr.size() + 1, 0);  // prefix[i] = sum of arr[:i]

    for (int i = 0; i < (int)arr.size(); i++) {
        prefix[i + 1] = prefix[i] + arr[i];
    }

    // sum of arr[left..right], inclusive: prefix[right + 1] - prefix[left]
    return prefix;
}
`,Qx=`from collections import deque


class RollingQueue:
    def __init__(self, window):
        self.window = window
        self.que = deque()

    def push(self, timestamp):
        self.que.append(timestamp)

        while self.que and self.que[0] < timestamp - self.window:
            self.que.popleft()

        return len(self.que)
`,Xx=`class RollingQueue {
    constructor(window) {
        this.window = window
        this.que = []
        this.head = 0
    }

    push(timestamp) {
        this.que.push(timestamp)

        while (this.head < this.que.length && this.que[this.head] < timestamp - this.window) {
            this.head++
        }

        return this.que.length - this.head
    }
}
`,Jx=`import java.util.ArrayDeque;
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

        while (!que.isEmpty() && que.peekFirst() < timestamp - window) {
            que.pollFirst();
        }

        return que.size();
    }
}
`,Zx=`#include <queue>

using namespace std;


class RollingQueue {
private:
    int window;
    queue<int> que;

public:
    RollingQueue(int window) : window(window) {}

    int push(int timestamp) {
        que.push(timestamp);

        while (!que.empty() && que.front() < timestamp - window) {
            que.pop();
        }

        return que.size();
    }
};
`,Px=`from collections import deque


def fn(arr, k):
    window = deque()  # indices; their values decrease front to back, so the front is the max
    ans = []

    for i, num in enumerate(arr):
        while window and arr[window[-1]] <= num:  # >= for the window min
            window.pop()  # can't be the max while num is in the window
        window.append(i)

        if window[0] <= i - k:
            window.popleft()  # front index slid out of the window

        if i >= k - 1:  # the first full window ends at index k - 1
            ans.append(arr[window[0]])

    return ans
`,Fx=`const fn = (arr, k) => {
    const window = [] // indices; their values decrease front to back, so the front is the max
    let head = 0 // window[head..] is the live deque
    const ans = []

    for (let i = 0; i < arr.length; i++) {
        while (window.length > head && arr[window[window.length - 1]] <= arr[i]) { // >= for the window min
            window.pop() // can't be the max while arr[i] is in the window
        }
        window.push(i)

        if (window[head] <= i - k) {
            head++ // front index slid out of the window
        }

        if (i >= k - 1) { // the first full window ends at index k - 1
            ans.push(arr[window[head]])
        }
    }

    return ans
}
`,Wx=`import java.util.ArrayDeque;
import java.util.Deque;


public int[] fn(int[] arr, int k) {
    Deque<Integer> window = new ArrayDeque<>();  // indices; their values decrease front to back, so the front is the max
    int[] ans = new int[arr.length - k + 1];

    for (int i = 0; i < arr.length; i++) {
        int num = arr[i];
        while (!window.isEmpty() && arr[window.peekLast()] <= num) {  // >= for the window min
            window.pollLast();  // can't be the max while num is in the window
        }
        window.offerLast(i);

        if (window.peekFirst() <= i - k) {
            window.pollFirst();  // front index slid out of the window
        }

        if (i >= k - 1) {  // the first full window ends at index k - 1
            ans[i - k + 1] = arr[window.peekFirst()];
        }
    }

    return ans;
}
`,$x=`#include <deque>
#include <vector>

using namespace std;


vector<int> fn(vector<int>& arr, int k) {
    deque<int> window;  // indices; their values decrease front to back, so the front is the max
    vector<int> ans;

    for (int i = 0; i < (int)arr.size(); i++) {
        while (!window.empty() && arr[window.back()] <= arr[i]) {  // >= for the window min
            window.pop_back();  // can't be the max while arr[i] is in the window
        }
        window.push_back(i);

        if (window.front() <= i - k) {
            window.pop_front();  // front index slid out of the window
        }

        if (i >= k - 1) {  // the first full window ends at index k - 1
            ans.push_back(arr[window.front()]);
        }
    }

    return ans;
}
`,e3=`def fn(arr):
    window = 0  # summary of arr[left..right]: a sum, a count, ...
    left = 0
    ans = 0

    for right in range(len(arr)):
        window += arr[right]

        while WINDOW_INVALID:  # e.g. window > k; fixed size k: right - left + 1 > k
            window -= arr[left]
            left += 1

        ans = max(ans, right - left + 1)  # TODO: or whatever ans tracks

    return ans
`,n3=`const fn = (arr) => {
    let window = 0 // summary of arr[left..right]: a sum, a count, ...
    let left = 0
    let ans = 0

    for (let right = 0; right < arr.length; right++) {
        window += arr[right]

        while (WINDOW_INVALID) { // e.g. window > k; fixed size k: right - left + 1 > k
            window -= arr[left]
            left++
        }

        ans = Math.max(ans, right - left + 1) // TODO: or whatever ans tracks
    }

    return ans
}
`,t3=`public int fn(int[] arr) {
    int window = 0;  // summary of arr[left..right]: a sum, a count, ...
    int left = 0;
    int ans = 0;

    for (int right = 0; right < arr.length; right++) {
        window += arr[right];

        while (WINDOW_INVALID) {  // e.g. window > k; fixed size k: right - left + 1 > k
            window -= arr[left];
            left++;
        }

        ans = Math.max(ans, right - left + 1);  // TODO: or whatever ans tracks
    }

    return ans;
}
`,a3=`#include <algorithm>
#include <vector>

using namespace std;


int fn(vector<int>& arr) {
    int window = 0;  // summary of arr[left..right]: a sum, a count, ...
    int left = 0;
    int ans = 0;

    for (int right = 0; right < (int)arr.size(); right++) {
        window += arr[right];

        while (WINDOW_INVALID) {  // e.g. window > k; fixed size k: right - left + 1 > k
            window -= arr[left];
            left++;
        }

        ans = max(ans, right - left + 1);  // TODO: or whatever ans tracks
    }

    return ans;
}
`,i3=`from collections import defaultdict


def fn(arr, k):
    def count_at_most(limit):  # subarrays whose window stays within limit
        if limit < 0:
            return 0

        counts = defaultdict(int)
        left = 0
        total = 0

        for right, num in enumerate(arr):
            counts[num] += 1

            while OVER_LIMIT:  # e.g. len(counts) > limit
                counts[arr[left]] -= 1
                if counts[arr[left]] == 0:
                    del counts[arr[left]]
                left += 1

            total += right - left + 1  # every valid window that ends at right

        return total

    return count_at_most(k) - count_at_most(k - 1)  # exactly k = at most k minus at most k - 1
`,r3=`const fn = (arr, k) => {
    const countAtMost = (limit) => { // subarrays whose window stays within limit
        if (limit < 0) return 0

        const counts = new Map()
        let left = 0
        let total = 0

        for (let right = 0; right < arr.length; right++) {
            counts.set(arr[right], (counts.get(arr[right]) || 0) + 1)

            while (OVER_LIMIT) { // e.g. counts.size > limit
                counts.set(arr[left], counts.get(arr[left]) - 1)
                if (counts.get(arr[left]) === 0) {
                    counts.delete(arr[left])
                }
                left++
            }

            total += right - left + 1 // every valid window that ends at right
        }

        return total
    }

    return countAtMost(k) - countAtMost(k - 1) // exactly k = at most k minus at most k - 1
}
`,s3=`import java.util.HashMap;
import java.util.Map;


public int fn(int[] arr, int k) {
    return countAtMost(arr, k) - countAtMost(arr, k - 1);  // exactly k = at most k minus at most k - 1
}

// subarrays whose window stays within limit
private int countAtMost(int[] arr, int limit) {
    if (limit < 0) return 0;

    Map<Integer, Integer> counts = new HashMap<>();
    int left = 0;
    int total = 0;

    for (int right = 0; right < arr.length; right++) {
        counts.merge(arr[right], 1, Integer::sum);

        while (OVER_LIMIT) {  // e.g. counts.size() > limit
            counts.merge(arr[left], -1, Integer::sum);
            if (counts.get(arr[left]) == 0) {
                counts.remove(arr[left]);
            }
            left++;
        }

        total += right - left + 1;  // every valid window that ends at right
    }

    return total;
}
`,l3=`#include <unordered_map>
#include <vector>

using namespace std;


int count_at_most(vector<int>& arr, int limit) {  // subarrays whose window stays within limit
    if (limit < 0) return 0;

    unordered_map<int, int> counts;
    int left = 0;
    int total = 0;

    for (int right = 0; right < (int)arr.size(); right++) {
        counts[arr[right]]++;

        while (OVER_LIMIT) {  // e.g. (int)counts.size() > limit
            counts[arr[left]]--;
            if (counts[arr[left]] == 0) {
                counts.erase(arr[left]);
            }
            left++;
        }

        total += right - left + 1;  // every valid window that ends at right
    }

    return total;
}

int fn(vector<int>& arr, int k) {
    return count_at_most(arr, k) - count_at_most(arr, k - 1);  // exactly k = at most k minus at most k - 1
}
`,o3=`def fn(intervals):
    intervals.sort(key=lambda x: x[0])
    merged = []

    for start, end in intervals:
        if merged and start <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1], end)
        else:
            merged.append([start, end])

    return merged
`,u3=`const fn = (intervals) => {
    intervals.sort((a, b) => a[0] - b[0])
    const merged = []

    for (const [start, end] of intervals) {
        if (merged.length && start <= merged[merged.length - 1][1]) {
            merged[merged.length - 1][1] = Math.max(merged[merged.length - 1][1], end)
        } else {
            merged.push([start, end])
        }
    }

    return merged
}
`,c3=`import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;


public int[][] fn(int[][] intervals) {
    Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
    List<int[]> merged = new ArrayList<>();

    for (int[] interval : intervals) {
        if (!merged.isEmpty() && interval[0] <= merged.get(merged.size() - 1)[1]) {
            int[] last = merged.get(merged.size() - 1);
            last[1] = Math.max(last[1], interval[1]);
        } else {
            merged.add(new int[]{interval[0], interval[1]});
        }
    }

    return merged.toArray(new int[merged.size()][]);
}
`,f3=`#include <algorithm>
#include <vector>

using namespace std;


vector<vector<int>> fn(vector<vector<int>>& intervals) {
    sort(intervals.begin(), intervals.end());
    vector<vector<int>> merged;

    for (const auto& interval : intervals) {
        if (!merged.empty() && interval[0] <= merged.back()[1]) {
            merged.back()[1] = max(merged.back()[1], interval[1]);
        } else {
            merged.push_back(interval);
        }
    }

    return merged;
}
`,d3=`def fn(s):
    matching = {')': '(', ']': '[', '}': '{'}
    stack = []

    for ch in s:
        if ch in matching:
            if not stack or stack[-1] != matching[ch]:
                return False
            stack.pop()
        else:
            stack.append(ch)

    return not stack
`,h3=`const fn = (s) => {
    const matching = { ')': '(', ']': '[', '}': '{' }
    const stack = []

    for (const ch of s) {
        if (ch in matching) {
            if (!stack.length || stack[stack.length - 1] !== matching[ch]) {
                return false
            }
            stack.pop()
        } else {
            stack.push(ch)
        }
    }

    return stack.length === 0
}
`,m3=`import java.util.ArrayDeque;
import java.util.Deque;
import java.util.Map;


public boolean fn(String s) {
    Map<Character, Character> matching = Map.of(')', '(', ']', '[', '}', '{');
    Deque<Character> stack = new ArrayDeque<>();

    for (char ch : s.toCharArray()) {
        if (matching.containsKey(ch)) {
            if (stack.isEmpty() || !stack.peek().equals(matching.get(ch))) {
                return false;
            }
            stack.pop();
        } else {
            stack.push(ch);
        }
    }

    return stack.isEmpty();
}
`,p3=`#include <stack>
#include <string>
#include <unordered_map>

using namespace std;


bool fn(const string& s) {
    unordered_map<char, char> matching = {{')', '('}, {']', '['}, {'}', '{'}};
    stack<char> st;

    for (char ch : s) {
        if (matching.count(ch)) {
            if (st.empty() || st.top() != matching[ch]) {
                return false;
            }
            st.pop();
        } else {
            st.push(ch);
        }
    }

    return st.empty();
}
`,g3=`def fn(arr):
    stack = []  # indices; their values decrease from bottom to top
    ans = [-1] * len(arr)  # ans[i] = next greater value after arr[i], or -1

    for i, num in enumerate(arr):
        while stack and arr[stack[-1]] < num:
            ans[stack.pop()] = num  # TODO: num is the first greater value after the popped index
        stack.append(i)

    return ans
`,b3=`const fn = (arr) => {
    const stack = [] // indices; their values decrease from bottom to top
    const ans = new Array(arr.length).fill(-1) // ans[i] = next greater value after arr[i], or -1

    for (let i = 0; i < arr.length; i++) {
        const num = arr[i]
        while (stack.length && arr[stack[stack.length - 1]] < num) {
            ans[stack.pop()] = num // TODO: num is the first greater value after the popped index
        }
        stack.push(i)
    }

    return ans
}
`,v3=`import java.util.Arrays;
import java.util.Stack;


public int[] fn(int[] arr) {
    Stack<Integer> stack = new Stack<>();  // indices; their values decrease from bottom to top
    int[] ans = new int[arr.length];  // ans[i] = next greater value after arr[i], or -1
    Arrays.fill(ans, -1);

    for (int i = 0; i < arr.length; i++) {
        int num = arr[i];
        while (!stack.isEmpty() && arr[stack.peek()] < num) {
            ans[stack.pop()] = num;  // TODO: num is the first greater value after the popped index
        }
        stack.push(i);
    }

    return ans;
}
`,y3=`#include <stack>
#include <vector>

using namespace std;


vector<int> fn(vector<int>& arr) {
    stack<int> stk;  // indices; their values decrease from bottom to top
    vector<int> ans(arr.size(), -1);  // ans[i] = next greater value after arr[i], or -1

    for (int i = 0; i < (int)arr.size(); i++) {
        while (!stk.empty() && arr[stk.top()] < arr[i]) {
            ans[stk.top()] = arr[i];  // TODO: arr[i] is the first greater value after the popped index
            stk.pop();
        }
        stk.push(i);
    }

    return ans;
}
`,w3=`def fn(arr):
    stack = []  # indices; their values increase from bottom to top
    ans = [-1] * len(arr)  # ans[i] = next smaller value after arr[i], or -1

    for i, num in enumerate(arr):
        while stack and arr[stack[-1]] > num:
            ans[stack.pop()] = num  # TODO: num is the first smaller value after the popped index
        stack.append(i)

    return ans
`,_3=`const fn = (arr) => {
    const stack = [] // indices; their values increase from bottom to top
    const ans = new Array(arr.length).fill(-1) // ans[i] = next smaller value after arr[i], or -1

    for (let i = 0; i < arr.length; i++) {
        const num = arr[i]
        while (stack.length && arr[stack[stack.length - 1]] > num) {
            ans[stack.pop()] = num // TODO: num is the first smaller value after the popped index
        }
        stack.push(i)
    }

    return ans
}
`,S3=`import java.util.Arrays;
import java.util.Stack;


public int[] fn(int[] arr) {
    Stack<Integer> stack = new Stack<>();  // indices; their values increase from bottom to top
    int[] ans = new int[arr.length];  // ans[i] = next smaller value after arr[i], or -1
    Arrays.fill(ans, -1);

    for (int i = 0; i < arr.length; i++) {
        int num = arr[i];
        while (!stack.isEmpty() && arr[stack.peek()] > num) {
            ans[stack.pop()] = num;  // TODO: num is the first smaller value after the popped index
        }
        stack.push(i);
    }

    return ans;
}
`,x3=`#include <stack>
#include <vector>

using namespace std;


vector<int> fn(vector<int>& arr) {
    stack<int> stk;  // indices; their values increase from bottom to top
    vector<int> ans(arr.size(), -1);  // ans[i] = next smaller value after arr[i], or -1

    for (int i = 0; i < (int)arr.size(); i++) {
        while (!stk.empty() && arr[stk.top()] > arr[i]) {
            ans[stk.top()] = arr[i];  // TODO: arr[i] is the first smaller value after the popped index
            stk.pop();
        }
        stk.push(i);
    }

    return ans;
}
`,E3=`def fn(s: str):
    parts = []

    for char in s:
        parts.append(char)  # TODO: append whatever piece belongs in the output

    return ''.join(parts)  # one O(n) join; += in a loop can be O(n^2)
`,T3=`const fn = (s) => {
    const parts = []

    for (const char of s) {
        parts.push(char) // TODO: append whatever piece belongs in the output
    }

    return parts.join('') // one O(n) join; += in a loop can be O(n^2)
}
`,N3=`public String fn(String s) {
    StringBuilder parts = new StringBuilder();

    for (char c : s.toCharArray()) {
        parts.append(c);  // TODO: append whatever piece belongs in the output
    }

    return parts.toString();  // one O(n) build; += on a String in a loop can be O(n^2)
}
`,k3=`#include <string>

using namespace std;


string fn(string s) {
    string parts;  // a std::string is mutable, so push_back is amortized O(1); no join needed

    for (char ch : s) {
        parts.push_back(ch);  // TODO: append whatever piece belongs in the output
    }

    return parts;
}
`,A3=`from collections import deque


def fn(root):
    if not root:
        return []

    queue = deque([root])
    ans = []

    while queue:
        level = []

        for _ in range(len(queue)):  # the queue holds exactly one level right now
            node = queue.popleft()
            level.append(node.val)
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)

        ans.append(level)  # TODO: or whatever each level contributes

    return ans
`,O3=`const fn = (root) => {
    if (!root) {
        return []
    }

    const queue = [root]
    let head = 0 // queue[head..] is what's still waiting
    const ans = []

    while (head < queue.length) {
        const level = []
        const levelEnd = queue.length // the queue holds exactly one level right now

        while (head < levelEnd) {
            const node = queue[head++]
            level.push(node.val)
            if (node.left) {
                queue.push(node.left)
            }
            if (node.right) {
                queue.push(node.right)
            }
        }

        ans.push(level) // TODO: or whatever each level contributes
    }

    return ans
}
`,M3=`import java.util.ArrayList;
import java.util.LinkedList;
import java.util.List;
import java.util.Queue;


public List<List<Integer>> fn(TreeNode root) {
    if (root == null) {
        return new ArrayList<>();
    }

    Queue<TreeNode> queue = new LinkedList<>();
    queue.add(root);
    List<List<Integer>> ans = new ArrayList<>();

    while (!queue.isEmpty()) {
        List<Integer> level = new ArrayList<>();
        int levelSize = queue.size();  // the queue holds exactly one level right now

        for (int i = 0; i < levelSize; i++) {
            TreeNode node = queue.remove();
            level.add(node.val);
            if (node.left != null) {
                queue.add(node.left);
            }
            if (node.right != null) {
                queue.add(node.right);
            }
        }

        ans.add(level);  // TODO: or whatever each level contributes
    }

    return ans;
}
`,C3=`#include <queue>
#include <vector>

using namespace std;


vector<vector<int>> fn(TreeNode* root) {
    if (root == nullptr) {
        return {};
    }

    queue<TreeNode*> que;
    que.push(root);
    vector<vector<int>> ans;

    while (!que.empty()) {
        vector<int> level;
        int level_size = que.size();  // the queue holds exactly one level right now

        for (int i = 0; i < level_size; i++) {
            TreeNode* node = que.front();
            que.pop();
            level.push_back(node->val);
            if (node->left != nullptr) {
                que.push(node->left);
            }
            if (node->right != nullptr) {
                que.push(node->right);
            }
        }

        ans.push_back(level);  // TODO: or whatever each level contributes
    }

    return ans;
}
`,R3=`def fn(root, target):
    curr = root

    while curr:
        if target < curr.val:
            curr = curr.left
        elif target > curr.val:
            curr = curr.right
        else:
            return curr

    return None
`,z3=`const fn = (root, target) => {
    let curr = root

    while (curr) {
        if (target < curr.val) {
            curr = curr.left
        } else if (target > curr.val) {
            curr = curr.right
        } else {
            return curr
        }
    }

    return null
}
`,L3=`public TreeNode fn(TreeNode root, int target) {
    TreeNode curr = root;

    while (curr != null) {
        if (target < curr.val) {
            curr = curr.left;
        } else if (target > curr.val) {
            curr = curr.right;
        } else {
            return curr;
        }
    }

    return null;
}
`,j3=`TreeNode* fn(TreeNode* root, int target) {
    TreeNode* curr = root;

    while (curr) {
        if (target < curr->val) {
            curr = curr->left;
        } else if (target > curr->val) {
            curr = curr->right;
        } else {
            return curr;
        }
    }

    return nullptr;
}
`,D3=`def fn(root):  # in-order: left subtree, node, right subtree
    stack = []
    node = root
    ans = []

    while stack or node:
        while node:  # go as far left as possible
            stack.append(node)
            node = node.left

        node = stack.pop()
        ans.append(node.val)  # TODO: visit node; a BST yields values in sorted order
        node = node.right

    return ans
`,q3=`const fn = (root) => { // in-order: left subtree, node, right subtree
    const stack = []
    let node = root
    const ans = []

    while (stack.length || node) {
        while (node) { // go as far left as possible
            stack.push(node)
            node = node.left
        }

        node = stack.pop()
        ans.push(node.val) // TODO: visit node; a BST yields values in sorted order
        node = node.right
    }

    return ans
}
`,B3=`import java.util.ArrayList;
import java.util.List;
import java.util.Stack;


public List<Integer> fn(TreeNode root) {  // in-order: left subtree, node, right subtree
    Stack<TreeNode> stack = new Stack<>();
    TreeNode node = root;
    List<Integer> ans = new ArrayList<>();

    while (!stack.isEmpty() || node != null) {
        while (node != null) {  // go as far left as possible
            stack.push(node);
            node = node.left;
        }

        node = stack.pop();
        ans.add(node.val);  // TODO: visit node; a BST yields values in sorted order
        node = node.right;
    }

    return ans;
}
`,U3=`#include <stack>
#include <vector>

using namespace std;


vector<int> fn(TreeNode* root) {  // in-order: left subtree, node, right subtree
    stack<TreeNode*> stk;
    TreeNode* node = root;
    vector<int> ans;

    while (!stk.empty() || node != nullptr) {
        while (node != nullptr) {  // go as far left as possible
            stk.push(node);
            node = node->left;
        }

        node = stk.top();
        stk.pop();
        ans.push_back(node->val);  // TODO: visit node; a BST yields values in sorted order
        node = node->right;
    }

    return ans;
}
`,H3=`def fn(root):
    def dfs(node):  # add parameters for values passed down, e.g. dfs(node, max_so_far)
        if not node:
            return EMPTY  # answer for an empty subtree

        left = dfs(node.left)
        right = dfs(node.right)

        return COMBINE  # this subtree's answer from node.val, left and right

    return dfs(root)
`,Y3=`const fn = (root) => {
    const dfs = (node) => { // add parameters for values passed down, e.g. dfs(node, maxSoFar)
        if (!node) {
            return EMPTY // answer for an empty subtree
        }

        const left = dfs(node.left)
        const right = dfs(node.right)

        return COMBINE // this subtree's answer from node.val, left and right
    }

    return dfs(root)
}
`,G3=`public int fn(TreeNode root) {
    return dfs(root);
}

// add parameters for values passed down, e.g. dfs(node, maxSoFar)
private int dfs(TreeNode node) {
    if (node == null) {
        return EMPTY;  // answer for an empty subtree
    }

    int left = dfs(node.left);
    int right = dfs(node.right);

    return COMBINE;  // this subtree's answer from node.val, left and right
}
`,V3=`using namespace std;


int dfs(TreeNode* node) {  // add parameters for values passed down, e.g. dfs(node, max_so_far)
    if (node == nullptr) {
        return EMPTY;  // answer for an empty subtree
    }

    int left = dfs(node->left);
    int right = dfs(node->right);

    return COMBINE;  // this subtree's answer from node->val, left and right
}

int fn(TreeNode* root) {
    return dfs(root);
}
`,K3=`def fn(arr):
    write = 0  # arr[:write] holds the elements kept so far

    for read in range(len(arr)):
        if KEEP:  # e.g. arr[read] != 0
            arr[write] = arr[read]
            write += 1

    return write  # new length
`,I3=`const fn = (arr) => {
    let write = 0 // arr[0..write-1] holds the elements kept so far

    for (let read = 0; read < arr.length; read++) {
        if (KEEP) { // e.g. arr[read] !== 0
            arr[write] = arr[read]
            write++
        }
    }

    return write // new length
}
`,Q3=`public int fn(int[] arr) {
    int write = 0;  // arr[0..write-1] holds the elements kept so far

    for (int read = 0; read < arr.length; read++) {
        if (KEEP) {  // e.g. arr[read] != 0
            arr[write] = arr[read];
            write++;
        }
    }

    return write;  // new length
}
`,X3=`#include <vector>

using namespace std;


int fn(vector<int>& arr) {
    int write = 0;  // arr[:write] holds the elements kept so far

    for (int read = 0; read < (int)arr.size(); read++) {
        if (KEEP) {  // e.g. arr[read] != 0
            arr[write] = arr[read];
            write++;
        }
    }

    return write;  // new length
}
`,J3=`def fn(arr):
    left = 0
    right = len(arr) - 1
    ans = 0

    while left < right:
        # TODO: use arr[left] and arr[right] to update ans
        if MOVE_LEFT:  # e.g. arr[left] + arr[right] < target
            left += 1
        else:
            right -= 1

    return ans
`,Z3=`const fn = (arr) => {
    let left = 0
    let right = arr.length - 1
    let ans = 0

    while (left < right) {
        // TODO: use arr[left] and arr[right] to update ans
        if (MOVE_LEFT) { // e.g. arr[left] + arr[right] < target
            left++
        } else {
            right--
        }
    }

    return ans
}
`,P3=`public int fn(int[] arr) {
    int left = 0;
    int right = arr.length - 1;
    int ans = 0;

    while (left < right) {
        // TODO: use arr[left] and arr[right] to update ans
        if (MOVE_LEFT) {  // e.g. arr[left] + arr[right] < target
            left++;
        } else {
            right--;
        }
    }

    return ans;
}
`,F3=`#include <vector>

using namespace std;


int fn(vector<int>& arr) {
    int left = 0;
    int right = (int)arr.size() - 1;
    int ans = 0;

    while (left < right) {
        // TODO: use arr[left] and arr[right] to update ans
        if (MOVE_LEFT) {  // e.g. arr[left] + arr[right] < target
            left++;
        } else {
            right--;
        }
    }

    return ans;
}
`,W3=`def fn(arr1, arr2):
    i = 0
    j = 0
    ans = 0

    while i < len(arr1) and j < len(arr2):
        # TODO: use arr1[i] and arr2[j] to update ans
        if TAKE_FROM_ARR1:  # e.g. arr1[i] <= arr2[j]
            i += 1
        else:
            j += 1

    while i < len(arr1):  # leftovers once arr2 runs out
        # TODO: use arr1[i]
        i += 1

    while j < len(arr2):  # leftovers once arr1 runs out
        # TODO: use arr2[j]
        j += 1

    return ans
`,$3=`let fn = (arr1, arr2) => {
    let i = 0
    let j = 0
    let ans = 0

    while (i < arr1.length && j < arr2.length) {
        // TODO: use arr1[i] and arr2[j] to update ans
        if (TAKE_FROM_ARR1) { // e.g. arr1[i] <= arr2[j]
            i++
        } else {
            j++
        }
    }

    while (i < arr1.length) { // leftovers once arr2 runs out
        // TODO: use arr1[i]
        i++
    }

    while (j < arr2.length) { // leftovers once arr1 runs out
        // TODO: use arr2[j]
        j++
    }

    return ans
}
`,eE=`public int fn(int[] arr1, int[] arr2) {
    int i = 0;
    int j = 0;
    int ans = 0;

    while (i < arr1.length && j < arr2.length) {
        // TODO: use arr1[i] and arr2[j] to update ans
        if (TAKE_FROM_ARR1) {  // e.g. arr1[i] <= arr2[j]
            i++;
        } else {
            j++;
        }
    }

    while (i < arr1.length) {  // leftovers once arr2 runs out
        // TODO: use arr1[i]
        i++;
    }

    while (j < arr2.length) {  // leftovers once arr1 runs out
        // TODO: use arr2[j]
        j++;
    }

    return ans;
}
`,nE=`#include <vector>

using namespace std;


int fn(vector<int>& arr1, vector<int>& arr2) {
    int i = 0;
    int j = 0;
    int ans = 0;

    while (i < (int)arr1.size() && j < (int)arr2.size()) {
        // TODO: use arr1[i] and arr2[j] to update ans
        if (TAKE_FROM_ARR1) {  // e.g. arr1[i] <= arr2[j]
            i++;
        } else {
            j++;
        }
    }

    while (i < (int)arr1.size()) {  // leftovers once arr2 runs out
        // TODO: use arr1[i]
        i++;
    }

    while (j < (int)arr2.size()) {  // leftovers once arr1 runs out
        // TODO: use arr2[j]
        j++;
    }

    return ans;
}
`,W=(l,d,f,c,x)=>({title:l,code:{python:d,javascript:f,java:c,cpp:x}}),tE={backtracking:W("backtracking",o_,u_,c_,f_),"backtracking-pruning":W("backtracking with pruning",d_,h_,m_,p_),"binary-search":W("binary search",g_,b_,v_,y_),"binary-search-greedy-maximum":W("greedy (maximum)",w_,__,S_,x_),"binary-search-greedy-minimum":W("greedy (minimum)",E_,T_,N_,k_),"binary-search-left-insertion":W("duplicate elements, left-most insertion point",A_,O_,M_,C_),"binary-search-right-insertion":W("duplicate elements, right-most insertion point",R_,z_,L_,j_),"bitmanipulation-check-power-of-two":W("check if number is power of 2",D_,q_,B_,U_),"bitmanipulation-clear-kth-bit":W("clear kth bit",H_,Y_,G_,V_),"bitmanipulation-count-set-bits":W("count set bits",K_,I_,Q_,X_),"bitmanipulation-divide-power-of-two":W("divide by 2^k",J_,Z_,P_,F_),"bitmanipulation-get-rightmost-bit":W("get rightmost bit",W_,$_,e2,n2),"bitmanipulation-multiply-power-of-two":W("multiply by 2^k",t2,a2,i2,r2),"bitmanipulation-set-kth-bit":W("set kth bit",s2,l2,o2,u2),"bitmanipulation-swap-variables":W("swap two variables",c2,f2,d2,h2),"bitmanipulation-test-kth-bit":W("test kth-bit",m2,p2,g2,b2),"bitmanipulation-toggle-kth-bit":W("toggle kth bit",v2,y2,w2,_2),"dp-01-knapsack":W("0/1 knapsack",S2,x2,E2,T2),"dp-bottom-up":W("DP bottom-up",N2,k2,A2,O2),"dp-kadane":W("Kadane (max-sum subarray)",M2,C2,R2,z2),"dp-sequence-1d":W("1D sequence DP (LIS)",L2,j2,D2,q2),"dp-sequence-2d":W("2D two-sequence DP (LCS)",B2,U2,H2,Y2),"dp-top-down":W("DP top-down",G2,V2,K2,I2),"dp-unbounded-knapsack":W("unbounded knapsack",Q2,X2,J2,Z2),"ds-hash-map":W("hash map",P2,F2,W2,$2),"ds-lru-cache":W("LRU cache (hash map + doubly linked list)",eS,nS,tS,aS),"ds-trie":W("trie",iS,rS,sS,lS),"ds-union-find":W("union find",oS,uS,cS,fS),"ds-union-find-optimized":W("union find optimized",dS,hS,mS,pS),"graph-bellman-ford":W("Bellman-Ford (shortest path)",gS,bS,vS,yS),"graph-bfs":W("BFS",wS,_S,SS,xS),"graph-dfs-iterative":W("DFS (iterative)",AS,OS,MS,CS),"graph-dfs-recursive":W("DFS (recursive)",RS,zS,LS,jS),"graph-dijkstra":W("Dijkstra (shortest path)",DS,qS,BS,US),"graph-kahn":W("Kahn (topological sort)",HS,YS,GS,VS),"graph-kruskal":W("Kruskal (mst)",KS,IS,QS,XS),"graph-multi-source-bfs":W("multi-source BFS",ES,TS,NS,kS),"graph-prim":W("Prim (mst)",JS,ZS,PS,FS),greedy:W("greedy (single-pass exchange)",WS,$S,ex,nx),"hashmap-find-number-of-subarrays":W("find number of subarrays that fit an exact criteria",tx,ax,ix,rx),"hashmap-frequency":W("hash map: frequency & complement lookup",sx,lx,ox,ux),"hashmap-sliding-window":W("sliding window",cx,fx,dx,hx),"heap-find-top-k-elements":W("find top k elements",mx,px,gx,bx),"heap-merge-k":W("merge K sorted lists",vx,yx,wx,_x),"heap-two-heaps":W("two heaps (running median)",Sx,xx,Ex,Tx),"linkedlist-fast-and-slow-pointer":W("fast and slow pointer",Nx,kx,Ax,Ox),"linkedlist-merge-sorted":W("merge two sorted lists",Mx,Cx,Rx,zx),"linkedlist-reverse":W("reverse linked list",Lx,jx,Dx,qx),"linkedlist-split-reverse-merge":W("split, reverse second half, merge",Bx,Ux,Hx,Yx),"prefix-sum":W("prefix sum",Gx,Vx,Kx,Ix),"queue-design":W("rolling queue (expire by window)",Qx,Xx,Jx,Zx),"queue-monotonic-deque":W("monotonic deque (sliding window max)",Px,Fx,Wx,$x),"sliding-window":W("sliding window",e3,n3,t3,a3),"sliding-window-exactly-k":W("sliding window: exactly K",i3,r3,s3,l3),"sort-first":W("sort first, then scan (intervals)",o3,u3,c3,f3),"stack-matching":W("stack: matching and saved state",d3,h3,m3,p3),"stack-monotonic-decreasing":W("monotonic decreasing stack",g3,b3,v3,y3),"stack-monotonic-increasing":W("monotonic increasing stack",w3,_3,S3,x3),"string-building":W("efficient string building",E3,T3,N3,k3),"tree-bfs":W("BFS",A3,O3,M3,C3),"tree-bst-walk":W("BST walk (search / insert / LCA)",R3,z3,L3,j3),"tree-dfs-iterative":W("DFS (iterative, in-order)",D3,q3,B3,U3),"tree-dfs-recursive":W("DFS (recursive)",H3,Y3,G3,V3),"two-pointers-fast-slow-inplace":W("two pointers: read/write in place",K3,I3,Q3,X3),"two-pointers-one-input":W("two pointers: one input, opposite ends",J3,Z3,P3,F3),"two-pointers-two-inputs":W("two pointers: two inputs, exhaust both",W3,$3,eE,nE)};function aE(l){const d=Ei.leaves[l];return d?d.templateIds.map(f=>tE[f]).filter(f=>!!f):[]}const iE="_container_15mmp_1",rE="_buttonContainer_15mmp_15",sE="_tabButtonContainer_15mmp_24",lE="_tabButton_15mmp_24",io={container:iE,buttonContainer:rE,tabButtonContainer:sE,tabButton:lE},oE="_code_10mye_1",uE="_line_10mye_14",Lp={code:oE,line:uE};var $c,jp;function cE(){if(jp)return $c;jp=1;function l(m){return m instanceof Map?m.clear=m.delete=m.set=function(){throw new Error("map is read-only")}:m instanceof Set&&(m.add=m.clear=m.delete=function(){throw new Error("set is read-only")}),Object.freeze(m),Object.getOwnPropertyNames(m).forEach(C=>{const I=m[C],pe=typeof I;(pe==="object"||pe==="function")&&!Object.isFrozen(I)&&l(I)}),m}class d{constructor(C){C.data===void 0&&(C.data={}),this.data=C.data,this.isMatchIgnored=!1}ignoreMatch(){this.isMatchIgnored=!0}}function f(m){return m.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;")}function c(m,...C){const I=Object.create(null);for(const pe in m)I[pe]=m[pe];return C.forEach(function(pe){for(const en in pe)I[en]=pe[en]}),I}const x="</span>",A=m=>!!m.scope,R=(m,{prefix:C})=>{if(m.startsWith("language:"))return m.replace("language:","language-");if(m.includes(".")){const I=m.split(".");return[`${C}${I.shift()}`,...I.map((pe,en)=>`${pe}${"_".repeat(en+1)}`)].join(" ")}return`${C}${m}`};class L{constructor(C,I){this.buffer="",this.classPrefix=I.classPrefix,C.walk(this)}addText(C){this.buffer+=f(C)}openNode(C){if(!A(C))return;const I=R(C.scope,{prefix:this.classPrefix});this.span(I)}closeNode(C){A(C)&&(this.buffer+=x)}value(){return this.buffer}span(C){this.buffer+=`<span class="${C}">`}}const B=(m={})=>{const C={children:[]};return Object.assign(C,m),C};class U{constructor(){this.rootNode=B(),this.stack=[this.rootNode]}get top(){return this.stack[this.stack.length-1]}get root(){return this.rootNode}add(C){this.top.children.push(C)}openNode(C){const I=B({scope:C});this.add(I),this.stack.push(I)}closeNode(){if(this.stack.length>1)return this.stack.pop()}closeAllNodes(){for(;this.closeNode(););}toJSON(){return JSON.stringify(this.rootNode,null,4)}walk(C){return this.constructor._walk(C,this.rootNode)}static _walk(C,I){return typeof I=="string"?C.addText(I):I.children&&(C.openNode(I),I.children.forEach(pe=>this._walk(C,pe)),C.closeNode(I)),C}static _collapse(C){typeof C!="string"&&C.children&&(C.children.every(I=>typeof I=="string")?C.children=[C.children.join("")]:C.children.forEach(I=>{U._collapse(I)}))}}class j extends U{constructor(C){super(),this.options=C}addText(C){C!==""&&this.add(C)}startScope(C){this.openNode(C)}endScope(){this.closeNode()}__addSublanguage(C,I){const pe=C.root;I&&(pe.scope=`language:${I}`),this.add(pe)}toHTML(){return new L(this,this.options).value()}finalize(){return this.closeAllNodes(),!0}}function b(m){return m?typeof m=="string"?m:m.source:null}function N(m){return X("(?=",m,")")}function H(m){return X("(?:",m,")*")}function Y(m){return X("(?:",m,")?")}function X(...m){return m.map(I=>b(I)).join("")}function $(m){const C=m[m.length-1];return typeof C=="object"&&C.constructor===Object?(m.splice(m.length-1,1),C):{}}function be(...m){return"("+($(m).capture?"":"?:")+m.map(pe=>b(pe)).join("|")+")"}function de(m){return new RegExp(m.toString()+"|").exec("").length-1}function fe(m,C){const I=m&&m.exec(C);return I&&I.index===0}const Ee=new RegExp(be(/\[(?:[^\\\]]|\\.)*\]/,/\(\?<(?![=!])[^>]+>/,/\(\?'[^']+'/,/\(\??/,/\\([1-9][0-9]*)/,/\\./));function He(m,{joinWith:C}){let I=0;return m.map(pe=>{I+=1;const en=I;let De=b(pe),P="";for(;De.length>0;){const V=Ee.exec(De);if(!V){P+=De;break}P+=De.substring(0,V.index),De=De.substring(V.index+V[0].length),V[0][0]==="\\"&&V[1]?P+="\\"+String(Number(V[1])+en):(P+=V[0],(V[0]==="("||/^\(\?[<']/.test(V[0]))&&I++)}return P}).map(pe=>`(${pe})`).join(C)}const je=/\b\B/,re="[a-zA-Z]\\w*",me="[a-zA-Z_]\\w*",Te="\\b\\d+(\\.\\d+)?",ye="(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",Qe="\\b(0b[01]+)",ln="!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",Gn=(m={})=>{const C=/^#![ ]*\//;return m.binary&&(m.begin=X(C,/.*\b/,m.binary,/\b.*/)),c({scope:"meta",begin:C,end:/$/,relevance:0,"on:begin":(I,pe)=>{I.index!==0&&pe.ignoreMatch()}},m)},Tn={begin:"\\\\[\\s\\S]",relevance:0},on={scope:"string",begin:"'",end:"'",illegal:"\\n",contains:[Tn]},G={scope:"string",begin:'"',end:'"',illegal:"\\n",contains:[Tn]},le={begin:/\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/},J=function(m,C,I={}){const pe=c({scope:"comment",begin:m,end:C,contains:[]},I);pe.contains.push({scope:"doctag",begin:"[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",end:/(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,excludeBegin:!0,relevance:0});const en=be("I","a","is","so","us","to","at","if","in","it","on",/[A-Za-z]+['](d|ve|re|ll|t|s|n)/,/[A-Za-z]+[-][a-z]+/,/[A-Za-z][a-z]{2,}/);return pe.contains.push({begin:X(/[ ]+/,"(",en,/[.]?[:]?([.][ ]|[ ])/,"){3}")}),pe},Ae=J("//","$"),we=J("/\\*","\\*/"),sn=J("#","$"),pn={scope:"number",begin:Te,relevance:0},st={scope:"number",begin:ye,relevance:0},g={scope:"number",begin:Qe,relevance:0},z={scope:"regexp",begin:/\/(?=[^/\n]*\/)/,end:/\/[gimuy]*/,contains:[Tn,{begin:/\[/,end:/\]/,relevance:0,contains:[Tn]}]},ie={scope:"title",begin:re,relevance:0},Z={scope:"title",begin:me,relevance:0},oe={begin:"\\.\\s*"+me,relevance:0};var Ne=Object.freeze({__proto__:null,APOS_STRING_MODE:on,BACKSLASH_ESCAPE:Tn,BINARY_NUMBER_MODE:g,BINARY_NUMBER_RE:Qe,COMMENT:J,C_BLOCK_COMMENT_MODE:we,C_LINE_COMMENT_MODE:Ae,C_NUMBER_MODE:st,C_NUMBER_RE:ye,END_SAME_AS_BEGIN:function(m){return Object.assign(m,{"on:begin":(C,I)=>{I.data._beginMatch=C[1]},"on:end":(C,I)=>{I.data._beginMatch!==C[1]&&I.ignoreMatch()}})},HASH_COMMENT_MODE:sn,IDENT_RE:re,MATCH_NOTHING_RE:je,METHOD_GUARD:oe,NUMBER_MODE:pn,NUMBER_RE:Te,PHRASAL_WORDS_MODE:le,QUOTE_STRING_MODE:G,REGEXP_MODE:z,RE_STARTERS_RE:ln,SHEBANG:Gn,TITLE_MODE:ie,UNDERSCORE_IDENT_RE:me,UNDERSCORE_TITLE_MODE:Z});function ee(m,C){m.input[m.index-1]==="."&&C.ignoreMatch()}function ue(m,C){m.className!==void 0&&(m.scope=m.className,delete m.className)}function Pn(m,C){C&&m.beginKeywords&&(m.begin="\\b("+m.beginKeywords.split(" ").join("|")+")(?!\\.)(?=\\b|\\s)",m.__beforeBegin=ee,m.keywords=m.keywords||m.beginKeywords,delete m.beginKeywords,m.relevance===void 0&&(m.relevance=0))}function Wa(m,C){Array.isArray(m.illegal)&&(m.illegal=be(...m.illegal))}function ga(m,C){if(m.match){if(m.begin||m.end)throw new Error("begin & end are not supported with match");m.begin=m.match,delete m.match}}function pt(m,C){m.relevance===void 0&&(m.relevance=1)}const Nn=(m,C)=>{if(!m.beforeMatch)return;if(m.starts)throw new Error("beforeMatch cannot be used with starts");const I=Object.assign({},m);Object.keys(m).forEach(pe=>{delete m[pe]}),m.keywords=I.keywords,m.begin=X(I.beforeMatch,N(I.begin)),m.starts={relevance:0,contains:[Object.assign(I,{endsParent:!0})]},m.relevance=0,delete I.beforeMatch},Fe=["of","and","for","in","not","or","if","then","parent","list","value"],gt="keyword";function ba(m,C,I=gt){const pe=Object.create(null);return typeof m=="string"?en(I,m.split(" ")):Array.isArray(m)?en(I,m):Object.keys(m).forEach(function(De){Object.assign(pe,ba(m[De],C,De))}),pe;function en(De,P){C&&(P=P.map(V=>V.toLowerCase())),P.forEach(function(V){const he=V.split("|");pe[he[0]]=[De,Dt(he[0],he[1])]})}}function Dt(m,C){return C?Number(C):Ti(m)?0:1}function Ti(m){return Fe.includes(m.toLowerCase())}const $a={},Fn=m=>{console.error(m)},Ni=(m,...C)=>{console.log(`WARN: ${m}`,...C)},kt=(m,C)=>{$a[`${m}/${C}`]||(console.log(`Deprecated as of ${m}. ${C}`),$a[`${m}/${C}`]=!0)},va=new Error;function _r(m,C,{key:I}){let pe=0;const en=m[I],De={},P={};for(let V=1;V<=C.length;V++)P[V+pe]=en[V],De[V+pe]=!0,pe+=de(C[V-1]);m[I]=P,m[I]._emit=De,m[I]._multi=!0}function qt(m){if(Array.isArray(m.begin)){if(m.skip||m.excludeBegin||m.returnBegin)throw Fn("skip, excludeBegin, returnBegin not compatible with beginScope: {}"),va;if(typeof m.beginScope!="object"||m.beginScope===null)throw Fn("beginScope must be object"),va;_r(m,m.begin,{key:"beginScope"}),m.begin=He(m.begin,{joinWith:""})}}function Sr(m){if(Array.isArray(m.end)){if(m.skip||m.excludeEnd||m.returnEnd)throw Fn("skip, excludeEnd, returnEnd not compatible with endScope: {}"),va;if(typeof m.endScope!="object"||m.endScope===null)throw Fn("endScope must be object"),va;_r(m,m.end,{key:"endScope"}),m.end=He(m.end,{joinWith:""})}}function xr(m){m.scope&&typeof m.scope=="object"&&m.scope!==null&&(m.beginScope=m.scope,delete m.scope)}function mo(m){xr(m),typeof m.beginScope=="string"&&(m.beginScope={_wrap:m.beginScope}),typeof m.endScope=="string"&&(m.endScope={_wrap:m.endScope}),qt(m),Sr(m)}function Ns(m){function C(P,V){return new RegExp(b(P),"m"+(m.case_insensitive?"i":"")+(m.unicodeRegex?"u":"")+(V?"g":""))}class I{constructor(){this.matchIndexes={},this.regexes=[],this.matchAt=1,this.position=0}addRule(V,he){he.position=this.position++,this.matchIndexes[this.matchAt]=he,this.regexes.push([he,V]),this.matchAt+=de(V)+1}compile(){this.regexes.length===0&&(this.exec=()=>null);const V=this.regexes.map(he=>he[1]);this.matcherRe=C(He(V,{joinWith:"|"}),!0),this.lastIndex=0}exec(V){this.matcherRe.lastIndex=this.lastIndex;const he=this.matcherRe.exec(V);if(!he)return null;const vn=he.findIndex((Bt,ya)=>ya>0&&Bt!==void 0),dn=this.matchIndexes[vn];return he.splice(0,vn),Object.assign(he,dn)}}class pe{constructor(){this.rules=[],this.multiRegexes=[],this.count=0,this.lastIndex=0,this.regexIndex=0}getMatcher(V){if(this.multiRegexes[V])return this.multiRegexes[V];const he=new I;return this.rules.slice(V).forEach(([vn,dn])=>he.addRule(vn,dn)),he.compile(),this.multiRegexes[V]=he,he}resumingScanAtSamePosition(){return this.regexIndex!==0}considerAll(){this.regexIndex=0}addRule(V,he){this.rules.push([V,he]),he.type==="begin"&&this.count++}exec(V){const he=this.getMatcher(this.regexIndex);he.lastIndex=this.lastIndex;let vn=he.exec(V);if(this.resumingScanAtSamePosition()&&!(vn&&vn.index===this.lastIndex)){const dn=this.getMatcher(0);dn.lastIndex=this.lastIndex+1,vn=dn.exec(V)}return vn&&(this.regexIndex+=vn.position+1,this.regexIndex===this.count&&this.considerAll()),vn}}function en(P){const V=new pe;return P.contains.forEach(he=>V.addRule(he.begin,{rule:he,type:"begin"})),P.terminatorEnd&&V.addRule(P.terminatorEnd,{type:"end"}),P.illegal&&V.addRule(P.illegal,{type:"illegal"}),V}function De(P,V){const he=P;if(P.isCompiled)return he;[ue,ga,mo,Nn].forEach(dn=>dn(P,V)),m.compilerExtensions.forEach(dn=>dn(P,V)),P.__beforeBegin=null,[Pn,Wa,pt].forEach(dn=>dn(P,V)),P.isCompiled=!0;let vn=null;return typeof P.keywords=="object"&&P.keywords.$pattern&&(P.keywords=Object.assign({},P.keywords),vn=P.keywords.$pattern,delete P.keywords.$pattern),vn=vn||/\w+/,P.keywords&&(P.keywords=ba(P.keywords,m.case_insensitive)),he.keywordPatternRe=C(vn,!0),V&&(P.begin||(P.begin=/\B|\b/),he.beginRe=C(he.begin),!P.end&&!P.endsWithParent&&(P.end=/\B|\b/),P.end&&(he.endRe=C(he.end)),he.terminatorEnd=b(he.end)||"",P.endsWithParent&&V.terminatorEnd&&(he.terminatorEnd+=(P.end?"|":"")+V.terminatorEnd)),P.illegal&&(he.illegalRe=C(P.illegal)),P.contains||(P.contains=[]),P.contains=[].concat(...P.contains.map(function(dn){return Er(dn==="self"?P:dn)})),P.contains.forEach(function(dn){De(dn,he)}),P.starts&&De(P.starts,V),he.matcher=en(he),he}if(m.compilerExtensions||(m.compilerExtensions=[]),m.contains&&m.contains.includes("self"))throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");return m.classNameAliases=c(m.classNameAliases||{}),De(m)}function ki(m){return m?m.endsWithParent||ki(m.starts):!1}function Er(m){return m.variants&&!m.cachedVariants&&(m.cachedVariants=m.variants.map(function(C){return c(m,{variants:null},C)})),m.cachedVariants?m.cachedVariants:ki(m)?c(m,{starts:m.starts?c(m.starts):null}):Object.isFrozen(m)?c(m):m}var Tr="11.12.0";class po extends Error{constructor(C,I){super(C),this.name="HTMLInjectionError",this.html=I}}const Nr=f,Vn=c,ks=Symbol("nomatch"),As=7,kr=function(m){const C=Object.create(null),I=Object.create(null),pe=[];let en=!0;const De="Could not find the language '{}', did you forget to load/include a language module?",P={disableAutodetect:!0,name:"Plain text",contains:[]};let V={ignoreUnescapedHTML:!1,throwUnescapedHTML:!1,noHighlightRe:/^(no-?highlight)$/i,languageDetectRe:/\blang(?:uage)?-([\w-]+)\b/i,classPrefix:"hljs-",cssSelector:"pre code",languages:null,__emitter:j};function he(D){return V.noHighlightRe.test(D)}function vn(D){let te=D.className+" ";te+=D.parentNode?D.parentNode.className:"";const Oe=V.languageDetectRe.exec(te);if(Oe){const We=Ot(Oe[1]);return We||(Ni(De.replace("{}",Oe[1])),Ni("Falling back to no-highlight mode for this block.",D)),We?Oe[1]:"no-highlight"}return te.split(/\s+/).find(We=>he(We)||Ot(We))}function dn(D,te,Oe){let We="",gn="";typeof te=="object"?(We=D,Oe=te.ignoreIllegals,gn=te.language):(kt("10.7.0","highlight(lang, code, ...args) has been deprecated."),kt("10.7.0",`Please use highlight(code, options) instead.
https://github.com/highlightjs/highlight.js/issues/2277`),gn=D,We=te),Oe===void 0&&(Oe=!0);const $n={code:We,language:gn};Wn("before:highlight",$n);const et=$n.result?$n.result:Bt($n.language,$n.code,Oe);return et.code=$n.code,Wn("after:highlight",et),et}function Bt(D,te,Oe,We){const gn=Object.create(null);function $n(Q,ae){return Q.keywords[ae]}function et(){if(!ve.keywords){wn.addText(Ye);return}let Q=0;ve.keywordPatternRe.lastIndex=0;let ae=ve.keywordPatternRe.exec(Ye),_e="";for(;ae;){_e+=Ye.substring(Q,ae.index);const Ge=vt.case_insensitive?ae[0].toLowerCase():ae[0],Xe=$n(ve,Ge);if(Xe){const[lt,qs]=Xe;if(wn.addText(_e),_e="",gn[Ge]=(gn[Ge]||0)+1,gn[Ge]<=As&&(ta+=qs),lt.startsWith("_"))_e+=ae[0];else{const Cr=vt.classNameAliases[lt]||lt;Mn(ae[0],Cr)}}else _e+=ae[0];Q=ve.keywordPatternRe.lastIndex,ae=ve.keywordPatternRe.exec(Ye)}_e+=Ye.substring(Q),wn.addText(_e)}function Wt(){if(Ye==="")return;let Q=null;if(typeof ve.subLanguage=="string"){if(!C[ve.subLanguage]){wn.addText(Ye);return}Q=Bt(ve.subLanguage,Ye,!0,qe[ve.subLanguage]),qe[ve.subLanguage]=Q._top}else Q=wa(Ye,ve.subLanguage.length?ve.subLanguage:null);ve.relevance>0&&(ta+=Q.relevance),wn.__addSublanguage(Q._emitter,Q.language)}function On(){ve.subLanguage!=null?Wt():et(),Ye=""}function Mn(Q,ae){Q!==""&&(wn.startScope(ae),wn.addText(Q),wn.endScope())}function $t(Q,ae){let _e=1;const Ge=ae.length-1;for(;_e<=Ge;){if(!Q._emit[_e]){_e++;continue}const Xe=vt.classNameAliases[Q[_e]]||Q[_e],lt=ae[_e];Xe?Mn(lt,Xe):(Ye=lt,et(),Ye=""),_e++}}function xa(Q,ae){return Q.scope&&typeof Q.scope=="string"&&wn.openNode(vt.classNameAliases[Q.scope]||Q.scope),Q.beginScope&&(Q.beginScope._wrap?(Mn(Ye,vt.classNameAliases[Q.beginScope._wrap]||Q.beginScope._wrap),Ye=""):Q.beginScope._multi&&($t(Q.beginScope,ae),Ye="")),ve=Object.create(Q,{parent:{value:ve}}),ve}function ea(Q,ae,_e){let Ge=fe(Q.endRe,_e);if(Ge){if(Q["on:end"]){const Xe=new d(Q);Q["on:end"](ae,Xe),Xe.isMatchIgnored&&(Ge=!1)}if(Ge){for(;Q.endsParent&&Q.parent;)Q=Q.parent;return Q}}if(Q.endsWithParent)return ea(Q.parent,ae,_e)}function yn(Q){return ve.matcher.regexIndex===0?(Ye+=Q[0],1):(Mi=!0,0)}function zs(Q){const ae=Q[0],_e=Q.rule,Ge=new d(_e),Xe=[_e.__beforeBegin,_e["on:begin"]];for(const lt of Xe)if(lt&&(lt(Q,Ge),Ge.isMatchIgnored))return yn(ae);return _e.skip?Ye+=ae:(_e.excludeBegin&&(Ye+=ae),On(),!_e.returnBegin&&!_e.excludeBegin&&(Ye=ae)),xa(_e,Q),_e.returnBegin?0:ae.length}function Ls(Q){const ae=Q[0],_e=te.substring(Q.index),Ge=ea(ve,Q,_e);if(!Ge)return ks;const Xe=ve;ve.endScope&&ve.endScope._wrap?(On(),Mn(ae,ve.endScope._wrap)):ve.endScope&&ve.endScope._multi?(On(),$t(ve.endScope,Q)):Xe.skip?Ye+=ae:(Xe.returnEnd||Xe.excludeEnd||(Ye+=ae),On(),Xe.excludeEnd&&(Ye=ae));do ve.scope&&wn.closeNode(),!ve.skip&&!ve.subLanguage&&(ta+=ve.relevance),ve=ve.parent;while(ve!==Ge.parent);return Ge.starts&&xa(Ge.starts,Q),Xe.returnEnd?0:ae.length}function js(){const Q=[];for(let ae=ve;ae!==vt;ae=ae.parent)ae.scope&&Q.unshift(ae.scope);Q.forEach(ae=>wn.openNode(ae))}let bt={};function na(Q,ae){const _e=ae&&ae[0];if(Ye+=Q,_e==null)return On(),0;if(bt.type==="begin"&&ae.type==="end"&&bt.index===ae.index&&_e===""){if(Ye+=te.slice(ae.index,ae.index+1),!en){const Ge=new Error(`0 width match regex (${D})`);throw Ge.languageName=D,Ge.badRule=bt.rule,Ge}return 1}if(bt=ae,ae.type==="begin")return zs(ae);if(ae.type==="illegal"&&!Oe){const Ge=new Error('Illegal lexeme "'+_e+'" for mode "'+(ve.scope||"<unnamed>")+'"');throw Ge.mode=ve,Ge}else if(ae.type==="end"){const Ge=Ls(ae);if(Ge!==ks)return Ge}if(ae.type==="illegal"&&_e==="")return ae.index===te.length||(Ye+=`
`),1;if(jn>1e5&&jn>ae.index*3)throw new Error("potential infinite loop, way more iterations than matches");return Ye+=_e,_e.length}const vt=Ot(D);if(!vt)throw Fn(De.replace("{}",D)),new Error('Unknown language: "'+D+'"');const Ds=Ns(vt);let Oi="",ve=We||Ds;const qe={},wn=new V.__emitter(V);js();let Ye="",ta=0,Ln=0,jn=0,Mi=!1;try{if(vt.__emitTokens)vt.__emitTokens(te,wn);else{for(ve.matcher.considerAll();;){jn++,Mi?Mi=!1:ve.matcher.considerAll(),ve.matcher.lastIndex=Ln;const Q=ve.matcher.exec(te);if(!Q)break;const ae=te.substring(Ln,Q.index),_e=na(ae,Q);Ln=Q.index+_e}na(te.substring(Ln))}return wn.finalize(),Oi=wn.toHTML(),{language:D,value:Oi,relevance:ta,illegal:!1,_emitter:wn,_top:ve}}catch(Q){if(Q.message&&Q.message.includes("Illegal"))return{language:D,value:Nr(te),illegal:!0,relevance:0,_illegalBy:{message:Q.message,index:Ln,context:te.slice(Ln-100,Ln+100),mode:Q.mode,resultSoFar:Oi},_emitter:wn};if(en)return{language:D,value:Nr(te),illegal:!1,relevance:0,errorRaised:Q,_emitter:wn,_top:ve};throw Q}}function ya(D){const te={value:Nr(D),illegal:!1,relevance:0,_top:P,_emitter:new V.__emitter(V)};return te._emitter.addText(D),te}function wa(D,te){te=te||V.languages||Object.keys(C);const Oe=ya(D),We=te.filter(Ot).filter(Ai).map(On=>Bt(On,D,!1));We.unshift(Oe);const gn=We.sort((On,Mn)=>{if(On.relevance!==Mn.relevance)return Mn.relevance-On.relevance;if(On.language&&Mn.language){if(Ot(On.language).supersetOf===Mn.language)return 1;if(Ot(Mn.language).supersetOf===On.language)return-1}return 0}),[$n,et]=gn,Wt=$n;return Wt.secondBest=et,Wt}function Ft(D,te,Oe){const We=te&&I[te]||Oe;D.classList.add("hljs"),D.classList.add(`language-${We}`)}function _a(D){let te=null;const Oe=vn(D);if(he(Oe))return;if(Wn("before:highlightElement",{el:D,language:Oe}),D.dataset.highlighted){console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.",D);return}if(D.children.length>0&&(V.ignoreUnescapedHTML||(console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."),console.warn("https://github.com/highlightjs/highlight.js/wiki/security"),console.warn("The element with unescaped HTML:"),console.warn(D)),V.throwUnescapedHTML))throw new po("One of your code blocks includes unescaped HTML.",D.innerHTML);te=D;const We=te.textContent,gn=Oe?dn(We,{language:Oe,ignoreIllegals:!0}):wa(We);D.innerHTML=gn.value,D.dataset.highlighted="yes",Ft(D,Oe,gn.language),D.result={language:gn.language,re:gn.relevance,relevance:gn.relevance},gn.secondBest&&(D.secondBest={language:gn.secondBest.language,relevance:gn.secondBest.relevance}),Wn("after:highlightElement",{el:D,result:gn,text:We})}function ei(D){V=Vn(V,D)}const Os=()=>{Sa(),kt("10.6.0","initHighlighting() deprecated.  Use highlightAll() now.")};function go(){Sa(),kt("10.6.0","initHighlightingOnLoad() deprecated.  Use highlightAll() now.")}let Ar=!1;function Sa(){function D(){Sa()}if(document.readyState==="loading"){Ar||window.addEventListener("DOMContentLoaded",D,!1),Ar=!0;return}document.querySelectorAll(V.cssSelector).forEach(_a)}function ni(D,te){let Oe=null;try{Oe=te(m)}catch(We){if(Fn("Language definition for '{}' could not be registered.".replace("{}",D)),en)Fn(We);else throw We;Oe=P}Oe.name||(Oe.name=D),C[D]=Oe,Oe.rawDefinition=te.bind(null,m),Oe.aliases&&Or(Oe.aliases,{languageName:D})}function bo(D){delete C[D];for(const te of Object.keys(I))I[te]===D&&delete I[te]}function Ms(){return Object.keys(C)}function Ot(D){return D=(D||"").toLowerCase(),C[D]||C[I[D]]}function Or(D,{languageName:te}){typeof D=="string"&&(D=[D]),D.forEach(Oe=>{I[Oe.toLowerCase()]=te})}function Ai(D){const te=Ot(D);return te&&!te.disableAutodetect}function Mr(D){D["before:highlightBlock"]&&!D["before:highlightElement"]&&(D["before:highlightElement"]=te=>{D["before:highlightBlock"](Object.assign({block:te.el},te))}),D["after:highlightBlock"]&&!D["after:highlightElement"]&&(D["after:highlightElement"]=te=>{D["after:highlightBlock"](Object.assign({block:te.el},te))})}function Cs(D){Mr(D),pe.push(D)}function Rs(D){const te=pe.indexOf(D);te!==-1&&pe.splice(te,1)}function Wn(D,te){const Oe=D;pe.forEach(function(We){We[Oe]&&We[Oe](te)})}function kn(D){return kt("10.7.0","highlightBlock will be removed entirely in v12.0"),kt("10.7.0","Please use highlightElement now."),_a(D)}Object.assign(m,{highlight:dn,highlightAuto:wa,highlightAll:Sa,highlightElement:_a,highlightBlock:kn,configure:ei,initHighlighting:Os,initHighlightingOnLoad:go,registerLanguage:ni,unregisterLanguage:bo,listLanguages:Ms,getLanguage:Ot,registerAliases:Or,autoDetection:Ai,inherit:Vn,addPlugin:Cs,removePlugin:Rs}),m.debugMode=function(){en=!1},m.safeMode=function(){en=!0},m.versionString=Tr,m.regex={concat:X,lookahead:N,either:be,optional:Y,anyNumberOfTimes:H};for(const D in Ne)typeof Ne[D]=="object"&&l(Ne[D]);return Object.assign(m,Ne),m},At=kr({});return At.newInstance=()=>kr({}),$c=At,At.HighlightJS=At,At.default=At,$c}var fE=cE();const Ts=wr(fE),Dp="[A-Za-z$_][0-9A-Za-z$_]*",dE=["as","in","of","if","for","while","finally","var","new","function","do","return","void","else","break","catch","instanceof","with","throw","case","default","try","switch","continue","typeof","delete","let","yield","const","class","debugger","async","await","static","import","from","export","extends","using"],hE=["true","false","null","undefined","NaN","Infinity"],$p=["Object","Function","Boolean","Symbol","Math","Date","Number","BigInt","String","RegExp","Array","Float32Array","Float64Array","Int8Array","Uint8Array","Uint8ClampedArray","Int16Array","Int32Array","Uint16Array","Uint32Array","BigInt64Array","BigUint64Array","Set","Map","WeakSet","WeakMap","ArrayBuffer","SharedArrayBuffer","Atomics","DataView","JSON","Promise","Generator","GeneratorFunction","AsyncFunction","Reflect","Proxy","Intl","WebAssembly"],eg=["Error","EvalError","InternalError","RangeError","ReferenceError","SyntaxError","TypeError","URIError"],ng=["setInterval","setTimeout","clearInterval","clearTimeout","require","exports","eval","isFinite","isNaN","parseFloat","parseInt","decodeURI","decodeURIComponent","encodeURI","encodeURIComponent","escape","unescape"],mE=["arguments","this","super","console","window","document","localStorage","sessionStorage","module","self","global"],pE=[].concat(ng,$p,eg);function gE(l){const d=l.regex,f=(J,{after:Ae})=>{const we="</"+J[0].slice(1);return J.input.indexOf(we,Ae)!==-1},c=Dp,x={begin:"<>",end:"</>"},A=/<[A-Za-z0-9\\._:-]+\s*\/>/,R={begin:/<[A-Za-z0-9\\._:-]+/,end:/\/[A-Za-z0-9\\._:-]+>|\/>/,isTrulyOpeningTag:(J,Ae)=>{const we=J[0].length+J.index,sn=J.input[we];if(sn==="<"||sn===","){Ae.ignoreMatch();return}sn===">"&&(f(J,{after:we})||Ae.ignoreMatch());let pn;const st=J.input.substring(we);if(pn=st.match(/^\s*=/)){Ae.ignoreMatch();return}if((pn=st.match(/^\s+extends\s+/))&&pn.index===0){Ae.ignoreMatch();return}}},L={$pattern:Dp,keyword:dE,literal:hE,built_in:pE,"variable.language":mE},B="[0-9](_?[0-9])*",U=`\\.(${B})`,j="0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",b={className:"number",variants:[{begin:`(\\b(${j})((${U})|\\.)?|(${U}))[eE][+-]?(${B})\\b`},{begin:`\\b(${j})\\b((${U})\\b|\\.)?|(${U})\\b`},{begin:"\\b(0|[1-9](_?[0-9])*)n\\b"},{begin:"\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"},{begin:"\\b0[bB][0-1](_?[0-1])*n?\\b"},{begin:"\\b0[oO][0-7](_?[0-7])*n?\\b"},{begin:"\\b0[0-7]+n?\\b"}],relevance:0},N={className:"subst",begin:"\\$\\{",end:"\\}",keywords:L,contains:[]},H={begin:".?html`",end:"",starts:{end:"`",returnEnd:!1,contains:[l.BACKSLASH_ESCAPE,N],subLanguage:"xml"}},Y={begin:".?css`",end:"",starts:{end:"`",returnEnd:!1,contains:[l.BACKSLASH_ESCAPE,N],subLanguage:"css"}},X={begin:".?gql`",end:"",starts:{end:"`",returnEnd:!1,contains:[l.BACKSLASH_ESCAPE,N],subLanguage:"graphql"}},$={className:"string",begin:"`",end:"`",contains:[l.BACKSLASH_ESCAPE,N]},de={className:"comment",variants:[l.COMMENT(/\/\*\*(?!\/)/,"\\*/",{relevance:0,contains:[{begin:"(?=@[A-Za-z]+)",relevance:0,contains:[{className:"doctag",begin:"@[A-Za-z]+"},{className:"type",begin:"\\{",end:"\\}",excludeEnd:!0,excludeBegin:!0,relevance:0},{className:"variable",begin:c+"(?=\\s*(-)|$)",endsParent:!0,relevance:0},{begin:/(?=[^\n])\s/,relevance:0}]}]}),l.C_BLOCK_COMMENT_MODE,l.C_LINE_COMMENT_MODE]},fe=[l.APOS_STRING_MODE,l.QUOTE_STRING_MODE,H,Y,X,$,{match:/\$\d+/},b];N.contains=fe.concat({begin:/\{/,end:/\}/,keywords:L,contains:["self"].concat(fe)});const Ee=[].concat(de,N.contains),He=Ee.concat([{begin:/(\s*)\(/,end:/\)/,keywords:L,contains:["self"].concat(Ee)}]),je={className:"params",begin:/(\s*)\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:L,contains:He},re={variants:[{match:[/class/,/\s+/,c,/\s+/,/extends/,/\s+/,d.concat(c,"(",d.concat(/\./,c),")*")],scope:{1:"keyword",3:"title.class",5:"keyword",7:"title.class.inherited"}},{match:[/class/,/\s+/,c],scope:{1:"keyword",3:"title.class"}}]},me={relevance:0,match:d.either(/\bJSON/,/\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/,/\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/,/\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),className:"title.class",keywords:{_:[...$p,...eg]}},Te={label:"use_strict",className:"meta",relevance:10,begin:/^\s*['"]use (strict|asm)['"]/},ye={variants:[{match:[/function/,/\s+/,c,/(?=\s*\()/]},{match:[/function/,/\s*(?=\()/]}],className:{1:"keyword",3:"title.function"},label:"func.def",contains:[je],illegal:/%/},Qe={relevance:0,match:/\b[A-Z][A-Z_0-9]+\b/,className:"variable.constant"};function ln(J){return d.concat("(?!",J.join("|"),")")}const Gn={match:d.concat(/\b/,ln([...ng,"super","import","await"].map(J=>`${J}\\s*\\(`)),c,d.lookahead(/\s*\(/)),className:"title.function",relevance:0},Tn={begin:d.concat(/\./,d.lookahead(d.concat(c,/(?![0-9A-Za-z$_(])/))),end:c,excludeBegin:!0,keywords:"prototype",className:"property",relevance:0},on={match:[/get|set/,/\s+/,c,/(?=\()/],className:{1:"keyword",3:"title.function"},contains:[{begin:/\(\)/},je]},G="(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|"+l.UNDERSCORE_IDENT_RE+")\\s*=>",le={match:[/const|var|let/,/\s+/,c,/\s*/,/=\s*/,/(async\s*)?/,d.lookahead(G)],keywords:"async",className:{1:"keyword",3:"title.function"},contains:[je]};return{name:"JavaScript",aliases:["js","jsx","mjs","cjs"],keywords:L,exports:{PARAMS_CONTAINS:He,CLASS_REFERENCE:me},illegal:/#(?![$_A-Za-z])/,contains:[l.SHEBANG({label:"shebang",binary:"node",relevance:5}),Te,l.APOS_STRING_MODE,l.QUOTE_STRING_MODE,H,Y,X,$,de,{match:/\$\d+/},b,me,{scope:"attr",match:c+d.lookahead(":"),relevance:0},le,{begin:"("+l.RE_STARTERS_RE+"|\\b(case|return|throw)\\b)\\s*",keywords:"return throw case",relevance:0,contains:[de,l.REGEXP_MODE,{className:"function",begin:G,returnBegin:!0,end:"\\s*=>",contains:[{className:"params",variants:[{begin:l.UNDERSCORE_IDENT_RE,relevance:0},{className:null,begin:/\(\s*\)/,skip:!0},{begin:/(\s*)\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:L,contains:He}]}]},{begin:/,/,relevance:0},{match:/\s+/,relevance:0},{variants:[{begin:x.begin,end:x.end},{match:A},{begin:R.begin,"on:begin":R.isTrulyOpeningTag,end:R.end}],subLanguage:"xml",contains:[{begin:R.begin,end:R.end,skip:!0,contains:["self"]}]}]},ye,{beginKeywords:"while if switch catch for"},{begin:"\\b(?!function)"+l.UNDERSCORE_IDENT_RE+"\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",returnBegin:!0,label:"func.def",contains:[je,l.inherit(l.TITLE_MODE,{begin:c,className:"title.function"})]},{match:/\.\.\./,relevance:0},Tn,{match:"\\$"+c,relevance:0},{match:[/\bconstructor(?=\s*\()/],className:{1:"title.function"},contains:[je]},Gn,Qe,re,on,{match:/\$[(.]/}]}}var br="[0-9](_*[0-9])*",ro=`\\.(${br})`,so="[0-9a-fA-F](_*[0-9a-fA-F])*",qp={className:"number",variants:[{begin:`(\\b(${br})((${ro})|\\.)?|(${ro}))[eE][+-]?(${br})[fFdD]?\\b`},{begin:`\\b(${br})((${ro})[fFdD]?\\b|\\.([fFdD]\\b)?)`},{begin:`(${ro})[fFdD]?\\b`},{begin:`\\b(${br})[fFdD]\\b`},{begin:`\\b0[xX]((${so})\\.?|(${so})?\\.(${so}))[pP][+-]?(${br})[fFdD]?\\b`},{begin:"\\b(0|[1-9](_*[0-9])*)[lL]?\\b"},{begin:`\\b0[xX](${so})[lL]?\\b`},{begin:"\\b0(_*[0-7])*[lL]?\\b"},{begin:"\\b0[bB][01](_*[01])*[lL]?\\b"}],relevance:0};function tg(l,d,f){return f===-1?"":l.replace(d,c=>tg(l,d,f-1))}function bE(l){const d=l.regex,f="[À-ʸa-zA-Z_$][À-ʸa-zA-Z_$0-9]*",c="(?:(?:\\s*\\[\\s*])+)?",x=f+"<@@@>"+c,R="(?:"+("\\?(?:\\s+(?:extends|super)\\s+"+x+")?")+"|"+x+")",L=tg("(?:\\s*<\\s*"+R+"(?:\\s*,\\s*"+R+")*\\s*>)?",/<@@@>/g,2),N={keyword:["synchronized","abstract","private","var","static","if","const ","for","while","strictfp","finally","protected","import","native","final","void","enum","else","break","transient","catch","instanceof","volatile","case","assert","package","default","public","try","switch","continue","throws","protected","public","private","module","requires","exports","do","sealed","yield","permits","goto","when"],literal:["false","true","null"],type:["char","boolean","long","float","int","byte","short","double"],built_in:["super","this"]},H={className:"meta",begin:"@"+f,contains:[{begin:/\(/,end:/\)/,contains:["self"]}]},Y={className:"params",begin:/\(/,end:/\)/,keywords:N,relevance:0,contains:[l.C_BLOCK_COMMENT_MODE],endsParent:!0};return{name:"Java",aliases:["jsp"],keywords:N,illegal:/<\/|#/,contains:[l.COMMENT("/\\*\\*","\\*/",{relevance:0,contains:[{begin:/\w+@/,relevance:0},{className:"doctag",begin:"@[A-Za-z]+"}]}),{begin:/import java\.[a-z]+\./,keywords:"import",relevance:2},l.C_LINE_COMMENT_MODE,l.C_BLOCK_COMMENT_MODE,{begin:/"""/,end:/"""/,className:"string",contains:[l.BACKSLASH_ESCAPE]},l.APOS_STRING_MODE,l.QUOTE_STRING_MODE,{match:[/\b(?:class|interface|enum|extends|implements|new)/,/\s+/,f],className:{1:"keyword",3:"title.class"}},{match:/non-sealed/,scope:"keyword"},{beginKeywords:"new throw return else yield assert",relevance:0},{begin:[f,d.concat(L,c,/\s+/),f,c,/\s*/,/=(?!=)/],className:{1:"type",3:"variable",6:"operator"}},{begin:[/record/,/\s+/,f],className:{1:"keyword",3:"title.class"},contains:[Y,l.C_LINE_COMMENT_MODE,l.C_BLOCK_COMMENT_MODE]},{begin:[f,d.concat(L,c,/\s+/),f,/\s*(?=\()/],className:{1:"type",3:"title.function"},keywords:N,contains:[{className:"params",begin:/\(/,end:/\)/,keywords:N,relevance:0,contains:[H,l.APOS_STRING_MODE,l.QUOTE_STRING_MODE,qp,l.C_BLOCK_COMMENT_MODE]},l.C_LINE_COMMENT_MODE,l.C_BLOCK_COMMENT_MODE]},qp,H]}}function vE(l){const d=l.regex,f=l.COMMENT("//","$",{contains:[{begin:/\\\n/}]}),c="decltype\\(auto\\)",x="[a-zA-Z_]\\w*::",R="(?!struct)("+c+"|"+d.optional(x)+"[a-zA-Z_]\\w*"+d.optional("<[^<>]+>")+")",L={className:"type",begin:"\\b[a-z\\d_]*_t\\b"},U={className:"string",variants:[{begin:'(u8?|U|L)?"',end:'"',illegal:"\\n",contains:[l.BACKSLASH_ESCAPE]},{begin:"(u8?|U|L)?'("+"\\\\(x[0-9A-Fa-f]{2}|u[0-9A-Fa-f]{4,8}|[0-7]{3}|\\S)"+"|.)",end:"'",illegal:"."},l.END_SAME_AS_BEGIN({begin:/(?:u8?|U|L)?R"([^()\\\s"]{0,16})\(/,end:/\)([^()\\\s"]{0,16})"/})]},j={className:"number",variants:[{begin:"[+-]?(?:(?:\\b[0-9](?:'?[0-9])*\\.(?:[0-9](?:'?[0-9])*)?|\\.[0-9](?:'?[0-9])*)(?:[Ee][+-]?[0-9](?:'?[0-9])*)?|\\b[0-9](?:'?[0-9])*[Ee][+-]?[0-9](?:'?[0-9])*|\\b0[Xx](?:[0-9A-Fa-f](?:'?[0-9A-Fa-f])*(?:\\.(?:[0-9A-Fa-f](?:'?[0-9A-Fa-f])*)?)?|\\.[0-9A-Fa-f](?:'?[0-9A-Fa-f])*)[Pp][+-]?[0-9](?:'?[0-9])*)(?:[Ff](?:16|32|64|128)?|(BF|bf)16|[Ll]|)"},{begin:"[+-]?\\b(?:0[Bb][01](?:'?[01])*|0[Xx][0-9A-Fa-f](?:'?[0-9A-Fa-f])*|0(?:'?[0-7])*|[1-9](?:'?[0-9])*)(?:[Uu](?:LL?|ll?)|[Uu][Zz]?|(?:LL?|ll?)[Uu]?|[Zz][Uu]|)"}],relevance:0},b={scope:"meta",begin:/#\s*include\b/,end:/$/,keywords:{keyword:"include"},contains:[{begin:/\\\n/},U,{scope:"string",begin:/<.*?>/},f,l.C_BLOCK_COMMENT_MODE]},N={className:"meta",begin:/#\s*[a-z]+\b/,end:/$/,keywords:{keyword:"if else elif endif define undef warning error line pragma _Pragma ifdef ifndef include"},contains:[{begin:/\\\n/,relevance:0},l.inherit(U,{className:"string"}),f,l.C_BLOCK_COMMENT_MODE]},H=[b,N],Y={className:"title",begin:d.optional(x)+l.IDENT_RE,relevance:0},X=d.optional(x)+l.IDENT_RE+"\\s*\\(",$=12,be=["alignas","alignof","and","and_eq","asm","atomic_cancel","atomic_commit","atomic_noexcept","auto","bitand","bitor","break","case","catch","class","co_await","co_return","co_yield","compl","concept","const_cast|10","consteval","constexpr","constinit","continue","decltype","default","delete","do","dynamic_cast|10","else","enum","explicit","export","extern","false","final","for","friend","goto","if","import","inline","module","mutable","namespace","new","noexcept","not","not_eq","nullptr","operator","or","or_eq","override","private","protected","public","reflexpr","register","reinterpret_cast|10","requires","return","sizeof","static_assert","static_cast|10","struct","switch","synchronized","template","this","thread_local","throw","transaction_safe","transaction_safe_dynamic","true","try","typedef","typeid","typename","union","using","virtual","volatile","while","xor","xor_eq"],de=["bool","char","char16_t","char32_t","char8_t","double","float","int","long","short","void","wchar_t","unsigned","signed","const","static"],fe=["any","auto_ptr","barrier","binary_semaphore","bitset","complex","condition_variable","condition_variable_any","counting_semaphore","deque","false_type","flat_map","flat_set","future","imaginary","initializer_list","istringstream","jthread","latch","lock_guard","multimap","multiset","mutex","optional","ostringstream","packaged_task","pair","promise","priority_queue","queue","recursive_mutex","recursive_timed_mutex","scoped_lock","set","shared_future","shared_lock","shared_mutex","shared_timed_mutex","shared_ptr","stack","string_view","stringstream","timed_mutex","thread","true_type","tuple","unique_lock","unique_ptr","unordered_map","unordered_multimap","unordered_multiset","unordered_set","variant","vector","weak_ptr","wstring","wstring_view"],Ee=["abort","abs","acos","apply","as_const","asin","atan","atan2","calloc","ceil","cerr","cin","clog","cos","cosh","cout","declval","endl","exchange","exit","exp","fabs","floor","fmod","forward","fprintf","fputs","free","frexp","fscanf","future","invoke","isalnum","isalpha","iscntrl","isdigit","isgraph","islower","isprint","ispunct","isspace","isupper","isxdigit","labs","launder","ldexp","log","log10","make_pair","make_shared","make_shared_for_overwrite","make_tuple","make_unique","malloc","memchr","memcmp","memcpy","memset","modf","move","pow","printf","putchar","puts","realloc","scanf","sin","sinh","snprintf","sprintf","sqrt","sscanf","std","stderr","stdin","stdout","strcat","strchr","strcmp","strcpy","strcspn","strlen","strncat","strncmp","strncpy","strpbrk","strrchr","strspn","strstr","swap","tan","tanh","terminate","to_underlying","tolower","toupper","vfprintf","visit","vprintf","vsprintf"],re={type:de,keyword:be,literal:["NULL","false","nullopt","nullptr","true"],built_in:["_Pragma"],_type_hints:fe},me={className:"function.dispatch",relevance:0,keywords:{_hint:Ee},begin:d.concat(/\b/,`(?!${be.join("|")})`,l.IDENT_RE,d.lookahead(/(<[^<>]+>|)\s*\(/))},Te=[me,...H,L,f,l.C_BLOCK_COMMENT_MODE,j,U],ye={variants:[{begin:/=/,end:/;/},{begin:/\(/,end:/\)/},{beginKeywords:"new throw return else",end:/;/}],keywords:re,contains:Te.concat([{begin:/\(/,end:/\)/,keywords:re,contains:Te.concat(["self"]),relevance:0}]),relevance:0},Qe={className:"function",begin:"("+R+"[\\*&\\s]+){1,"+$+"}"+X,returnBegin:!0,end:/[{;=]/,excludeEnd:!0,keywords:re,illegal:/[^\w\s\*&:<>.]/,contains:[{begin:c,keywords:re,relevance:0},{begin:X,returnBegin:!0,contains:[Y],relevance:0},{begin:/::/,relevance:0},{begin:/:/,endsWithParent:!0,contains:[U,j]},{relevance:0,match:/,/},{className:"params",begin:/\(/,end:/\)/,keywords:re,relevance:0,contains:[f,l.C_BLOCK_COMMENT_MODE,U,j,L,{begin:/\(/,end:/\)/,keywords:re,relevance:0,contains:["self",f,l.C_BLOCK_COMMENT_MODE,U,j,L]}]},L,f,l.C_BLOCK_COMMENT_MODE,...H]};return{name:"C++",aliases:["cc","c++","h++","hpp","hh","hxx","cxx"],keywords:re,illegal:"</",classNameAliases:{"function.dispatch":"built_in"},contains:[].concat(ye,Qe,me,Te,[...H,{begin:"\\b(deque|list|queue|priority_queue|pair|stack|vector|map|set|bitset|multiset|multimap|unordered_map|unordered_set|unordered_multiset|unordered_multimap|array|tuple|optional|variant|function|flat_map|flat_set)\\s*<(?!<)",end:">",keywords:re,contains:["self",L]},{begin:l.IDENT_RE+"::",keywords:re},{match:[/\b(?:enum(?:\s+(?:class|struct))?|class|struct|union)/,/\s+/,/\w+/],className:{1:"keyword",3:"title.class"}}])}}function yE(l){const d=l.regex,f=new RegExp("[\\p{XID_Start}_]\\p{XID_Continue}*","u"),c=["and","as","assert","async","await","break","case","class","continue","def","del","elif","else","except","finally","for","from","global","if","import","in","is","lambda","match","nonlocal|10","not","or","pass","raise","return","try","while","with","yield"],x=/[-+*\/%=<>&|^~]|\*\*?|\/\/?|<<=?|>>=?|\+=|-=|\*=|\/=|%=|@|<|>/,A=["bool","complex","dict","float","frozenset","int","list","set","str","tuple"],R=["add_vertex","add","append","backtrack","bit_length","clear","collect_words","connected","counting_sort","defaultdict","deque","dfs","dp","extend","find_max_index","find","heapify","heappop","heappush","insert","insertion_sort","join","ListNode","merge_sort","pop","popleft","print_trie","quick_sort","RECURRENCE_RELATION","remove","shuffle","sort","TreeNode","TrieNode","union","UnionFind","update"],L=["BASE_CASE","BOOLEAN","CONDITION","CRITERIA","ITERATE_OVER_INPUT","MAXIMUM_POSSIBLE_ANSWER","MINIMUM_POSSIBLE_ANSWER","OTHER_ARGUMENTS","SMALLEST_SUBPROBLEM","START_NODE","STATE_FOR_WHOLE_INPUT","STATE","WINDOW_CONDITION_BROKEN"],B=["__import__","abs","all","any","ascii","bin","bool","breakpoint","bytearray","bytes","callable","chr","classmethod","compile","complex","delattr","dict","dir","divmod","enumerate","eval","exec","filter","float","format","frozenset","getattr","globals","hasattr","hash","help","hex","id","input","int","isinstance","issubclass","iter","len","list","locals","map","max","memoryview","min","next","object","oct","open","ord","pow","print","property","range","repr","reversed","round","set","setattr","slice","sorted","staticmethod","str","sum","super","tuple","type","vars","zip",...R],U=["__debug__","Ellipsis","False","None","NotImplemented","True",...L],j=["Any","Callable","Coroutine","Dict","List","Literal","Generic","Optional","Sequence","Set","Tuple","Type","Union",...A],b={$pattern:/[A-Za-z]\w+|__\w+__/,keyword:c,built_in:B,literal:U,type:j},N={className:"meta",begin:/^(>>>|\.\.\.) /},H={className:"subst",begin:/\{/,end:/\}/,keywords:b,illegal:/#/},Y={begin:/\{\{/,relevance:0},X={className:"string",contains:[l.BACKSLASH_ESCAPE],variants:[{begin:/([uU]|[bB]|[rR]|[bB][rR]|[rR][bB])?'''/,end:/'''/,contains:[l.BACKSLASH_ESCAPE,N],relevance:10},{begin:/([uU]|[bB]|[rR]|[bB][rR]|[rR][bB])?'''/,end:/'''/,contains:[l.BACKSLASH_ESCAPE,N],relevance:10},{begin:/([fF][rR]|[rR][fF]|[fF])'''/,end:/'''/,contains:[l.BACKSLASH_ESCAPE,N,Y,H]},{begin:/([fF][rR]|[rR][fF]|[fF])'''/,end:/'''/,contains:[l.BACKSLASH_ESCAPE,N,Y,H]},{begin:/([uU]|[rR])'/,end:/'/,relevance:10},{begin:/([uU]|[rR])'/,end:/'/,relevance:10},{begin:/([bB]|[bB][rR]|[rR][bB])'/,end:/'/},{begin:/([bB]|[bB][rR]|[rR][bB])'/,end:/'/},{begin:/([fF][rR]|[rR][fF]|[fF])'/,end:/'/,contains:[l.BACKSLASH_ESCAPE,Y,H]},{begin:/([fF][rR]|[rR][fF]|[fF])'/,end:/'/,contains:[l.BACKSLASH_ESCAPE,Y,H]},l.APOS_STRING_MODE,l.QUOTE_STRING_MODE]},$="[0-9](_?[0-9])*",be=`(\\b(${$}))?\\.(${$})|\\b(${$})\\.`,de=`\\b|${c.join("|")}`,fe={className:"number",relevance:0,variants:[{begin:`(\\b(${$})|(${be}))[eE][+-]?(${$})[jJ]?(?=${de})`},{begin:`(${be})[jJ]?`},{begin:`\\b([1-9](_?[0-9])*|0+(_?0)*)[lLjJ]?(?=${de})`},{begin:`\\b0[bB](_?[01])+[lL]?(?=${de})`},{begin:`\\b0[oO](_?[0-7])+[lL]?(?=${de})`},{begin:`\\b0[xX](_?[0-9a-fA-F])+[lL]?(?=${de})`},{begin:`\\b(${$})[jJ](?=${de})`}]},Ee={className:"comment",begin:d.lookahead(/# type:/),end:/$/,keywords:b,contains:[{begin:/# type:/},{begin:/#/,end:/\b\B/,endsWithParent:!0}]},He={className:"params",variants:[{className:"",begin:/\(\s*\)/,skip:!0},{begin:/\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:b,contains:["self",N,fe,X,l.HASH_COMMENT_MODE,{scope:"params.operator",match:x},{scope:"params.comma",match:","},{scope:"params.self",match:/self/}]}]};return H.contains=[X,fe,N],{name:"Python",aliases:["py","gyp","ipython"],unicodeRegex:!0,keywords:b,illegal:/(<\/|\?)|=>/,contains:[N,fe,{begin:/\bself\b/},{beginKeywords:"if",relevance:0},X,Ee,l.HASH_COMMENT_MODE,{match:[/\bdef/,/\s+/,f],scope:{1:"keyword.def",3:"title.function"},contains:[He]},{variants:[{match:[/\bclass/,/\s+/,f,/\s*/,/\(\s*/,f,/\s*\)/]},{match:[/\bclass/,/\s+/,f]}],scope:{1:"keyword.class",3:"title.class",6:"title.class.inherited"}},{className:"meta",begin:/^[\t ]*@/,end:/(?=#)|$/,contains:[fe,He,X]},{scope:"operator",match:x}]}}Ts.registerLanguage("python",yE);Ts.registerLanguage("javascript",gE);Ts.registerLanguage("java",bE);Ts.registerLanguage("cpp",vE);function wE({code:l,language:d}){const f=q.useRef(null),[c,x]=q.useState(""),[A,R]=q.useState(""),L=Ue("hljs",d,Lp.code),B=()=>{if(f.current){const X=l.split(`
`).map(($,be)=>{const de=Ts.highlight($,{language:d}).value;return`<span class=${Lp.line} data-line-number=${be+1}>${de}</span>`}).join("");R(X)}},U=()=>{f.current?.querySelectorAll("span[data-line-number]")?.forEach(X=>X.addEventListener("click",N))},j=()=>{f.current?.querySelectorAll("span[data-line-number]")?.forEach(X=>X.removeEventListener("click",N))},b=()=>{f.current?.querySelector(`span[data-line-number="${c}"]`)?.removeAttribute("focused")},N=H=>{const Y=H.currentTarget,X=Y.getAttribute("data-line-number")??"";b(),X===c?x(""):(Y.setAttribute("focused",""),x(X))};return Fp(f,b),q.useEffect(()=>(B(),U(),()=>j()),[l,A,c]),u.jsx("pre",{ref:f,children:u.jsx("code",{className:L,dangerouslySetInnerHTML:{__html:A}})})}const _E="_copyButton_1k9b5_1",SE="_copySvg_1k9b5_30",xE="_checkSvg_1k9b5_37",EE="_checkSvgPath_1k9b5_42",TE="_enter_1k9b5_53",NE="_exit_1k9b5_57",Si={copyButton:_E,copySvg:SE,checkSvg:xE,checkSvgPath:EE,enter:TE,exit:NE};function kE({onClick:l}){const[d,f]=q.useState("show"),[c,x]=q.useState("hide"),A=Ue(Si.copySvg,d==="enter"&&Si.enter,d==="exit"&&Si.exit),R=Ue(Si.checkSvg,c==="exit"&&Si.exit),L=Ue(Si.checkSvgPath),B=()=>{d==="show"&&c==="hide"&&(f("exit"),l())},U=()=>{d==="enter"&&f("show"),d==="exit"&&(f("hide"),x("show"))},j=()=>{c==="show"&&setTimeout(()=>{x("exit")},500),c==="exit"&&(x("hide"),f("enter"))},b=()=>d!=="hide"&&u.jsx("svg",{className:A,viewBox:"0 0 512 512",onAnimationEnd:U,children:u.jsx("path",{d:"M64 464H288c8.8 0 16-7.2 16-16V384h48v64c0 35.3-28.7 64-64 64H64c-35.3 0-64-28.7-64-64V224c0-35.3 28.7-64 64-64h64v48H64c-8.8 0-16 7.2-16 16V448c0 8.8 7.2 16 16 16zM224 304H448c8.8 0 16-7.2 16-16V64c0-8.8-7.2-16-16-16H224c-8.8 0-16 7.2-16 16V288c0 8.8 7.2 16 16 16zm-64-16V64c0-35.3 28.7-64 64-64H448c35.3 0 64 28.7 64 64V288c0 35.3-28.7 64-64 64H224c-35.3 0-64-28.7-64-64z"})}),N=()=>c!=="hide"&&u.jsx("svg",{className:R,viewBox:"0 0 16 16",onAnimationEnd:j,children:u.jsx("path",{className:L,d:"M3.428571,9.14285714 L6.85714286,12.57142857 L12.5714286,3.42857143"})});return u.jsxs("button",{type:"button","aria-label":c==="hide"?"Copy code":"Copied",title:"Copy code",className:Si.copyButton,onClick:B,children:[b(),N()]})}function AE(){return u.jsxs("svg",{viewBox:"0 0 128 128",children:[u.jsxs("linearGradient",{id:"python_svg__a",x1:70.252,x2:170.659,y1:1237.476,y2:1151.089,gradientTransform:"matrix(.563 0 0 -.568 -29.215 707.817)",gradientUnits:"userSpaceOnUse",children:[u.jsx("stop",{offset:0,stopColor:"#5A9FD4"}),u.jsx("stop",{offset:1,stopColor:"#306998"})]}),u.jsxs("linearGradient",{id:"python_svg__b",x1:209.474,x2:173.62,y1:1098.811,y2:1149.537,gradientTransform:"matrix(.563 0 0 -.568 -29.215 707.817)",gradientUnits:"userSpaceOnUse",children:[u.jsx("stop",{offset:0,stopColor:"#FFD43B"}),u.jsx("stop",{offset:1,stopColor:"#FFE873"})]}),u.jsx("path",{fill:"url(#python_svg__a)",d:"M63.391 1.988c-4.222.02-8.252.379-11.8 1.007-10.45 1.846-12.346 5.71-12.346 12.837v9.411h24.693v3.137H29.977c-7.176 0-13.46 4.313-15.426 12.521-2.268 9.405-2.368 15.275 0 25.096 1.755 7.311 5.947 12.519 13.124 12.519h8.491V67.234c0-8.151 7.051-15.34 15.426-15.34h24.665c6.866 0 12.346-5.654 12.346-12.548V15.833c0-6.693-5.646-11.72-12.346-12.837-4.244-.706-8.645-1.027-12.866-1.008M50.037 9.557c2.55 0 4.634 2.117 4.634 4.721 0 2.593-2.083 4.69-4.634 4.69-2.56 0-4.633-2.097-4.633-4.69-.001-2.604 2.073-4.721 4.633-4.721",transform:"translate(0 10.26)"}),u.jsx("path",{fill:"url(#python_svg__b)",d:"M91.682 28.38v10.966c0 8.5-7.208 15.655-15.426 15.655H51.591c-6.756 0-12.346 5.783-12.346 12.549v23.515c0 6.691 5.818 10.628 12.346 12.547 7.816 2.297 15.312 2.713 24.665 0 6.216-1.801 12.346-5.423 12.346-12.547v-9.412H63.938v-3.138h37.012c7.176 0 9.852-5.005 12.348-12.519 2.578-7.735 2.467-15.174 0-25.096-1.774-7.145-5.161-12.521-12.348-12.521h-9.268zM77.809 87.927c2.561 0 4.634 2.097 4.634 4.692 0 2.602-2.074 4.719-4.634 4.719-2.55 0-4.633-2.117-4.633-4.719 0-2.595 2.083-4.692 4.633-4.692",transform:"translate(0 10.26)"}),u.jsxs("radialGradient",{id:"python_svg__c",cx:1825.678,cy:444.45,r:26.743,gradientTransform:"matrix(0 -.24 -1.055 0 532.979 557.576)",gradientUnits:"userSpaceOnUse",children:[u.jsx("stop",{offset:0,stopColor:"#B8B8B8",stopOpacity:.498}),u.jsx("stop",{offset:1,stopColor:"#7F7F7F",stopOpacity:0})]}),u.jsx("path",{fill:"url(#python_svg__c)",d:"M97.309 119.597c0 3.543-14.816 6.416-33.091 6.416-18.276 0-33.092-2.873-33.092-6.416s14.815-6.417 33.092-6.417c18.275 0 33.091 2.872 33.091 6.417",opacity:.444})]})}function OE(){return u.jsxs("svg",{viewBox:"0 0 128 128",children:[u.jsx("path",{fill:"#F0DB4F",d:"M1.408 1.408h125.184v125.185H1.408z"}),u.jsx("path",{fill:"#323330",d:"M116.347 96.736c-.917-5.711-4.641-10.508-15.672-14.981-3.832-1.761-8.104-3.022-9.377-5.926-.452-1.69-.512-2.642-.226-3.665.821-3.32 4.784-4.355 7.925-3.403 2.023.678 3.938 2.237 5.093 4.724 5.402-3.498 5.391-3.475 9.163-5.879-1.381-2.141-2.118-3.129-3.022-4.045-3.249-3.629-7.676-5.498-14.756-5.355l-3.688.477c-3.534.893-6.902 2.748-8.877 5.235-5.926 6.724-4.236 18.492 2.975 23.335 7.104 5.332 17.54 6.545 18.873 11.531 1.297 6.104-4.486 8.08-10.234 7.378-4.236-.881-6.592-3.034-9.139-6.949-4.688 2.713-4.688 2.713-9.508 5.485 1.143 2.499 2.344 3.63 4.26 5.795 9.068 9.198 31.76 8.746 35.83-5.176.165-.478 1.261-3.666.38-8.581M69.462 58.943H57.753l-.048 30.272c0 6.438.333 12.34-.714 14.149-1.713 3.558-6.152 3.117-8.175 2.427-2.059-1.012-3.106-2.451-4.319-4.485-.333-.584-.583-1.036-.667-1.071l-9.52 5.83c1.583 3.249 3.915 6.069 6.902 7.901 4.462 2.678 10.459 3.499 16.731 2.059 4.082-1.189 7.604-3.652 9.448-7.401 2.666-4.915 2.094-10.864 2.07-17.444.06-10.735.001-21.468.001-32.237"})]})}function ME(){return u.jsxs("svg",{id:"Layer_1",x:"0px",y:"0px",width:"306px",height:"344.35px",viewBox:"0 0 306 344.35",enableBackground:"new 0 0 306 344.35",children:[u.jsx("path",{fill:"#00599C",d:"M302.107,258.262c2.401-4.159,3.893-8.845,3.893-13.053V99.14c0-4.208-1.49-8.893-3.892-13.052L153,172.175L302.107,258.262z"}),u.jsx("path",{fill:"#004482",d:"M166.25,341.193l126.5-73.034c3.644-2.104,6.956-5.737,9.357-9.897L153,172.175L3.893,258.263c2.401,4.159,5.714,7.793,9.357,9.896l126.5,73.034C147.037,345.401,158.963,345.401,166.25,341.193z"}),u.jsx("path",{fill:"#659AD2",d:"M302.108,86.087c-2.402-4.16-5.715-7.793-9.358-9.897L166.25,3.156c-7.287-4.208-19.213-4.208-26.5,0L13.25,76.19C5.962,80.397,0,90.725,0,99.14v146.069c0,4.208,1.491,8.894,3.893,13.053L153,172.175L302.108,86.087z"}),u.jsx("g",{children:u.jsx("path",{fill:"#FFFFFF",d:"M153,274.175c-56.243,0-102-45.757-102-102s45.757-102,102-102c36.292,0,70.139,19.53,88.331,50.968l-44.143,25.544c-9.105-15.736-26.038-25.512-44.188-25.512c-28.122,0-51,22.878-51,51c0,28.121,22.878,51,51,51c18.152,0,35.085-9.776,44.191-25.515l44.143,25.543C223.142,254.644,189.294,274.175,153,274.175z"})}),u.jsx("g",{children:u.jsx("polygon",{fill:"#FFFFFF",points:"255,166.508 243.666,166.508 243.666,155.175 232.334,155.175 232.334,166.508 221,166.508221,177.841 232.334,177.841 232.334,189.175 243.666,189.175 243.666,177.841 255,177.841 	"})}),u.jsx("g",{children:u.jsx("polygon",{fill:"#FFFFFF",points:"297.5,166.508 286.166,166.508 286.166,155.175 274.834,155.175 274.834,166.508 263.5,166.508263.5,177.841 274.834,177.841 274.834,189.175 286.166,189.175 286.166,177.841 297.5,177.841 	"})})]})}function CE(){return u.jsxs("svg",{height:"800px",width:"800px",id:"Layer_1",viewBox:"0 0 511.998 511.998",children:[u.jsxs("g",{children:[u.jsx("path",{fill:"#DB380E",d:"M253.464,94.869c-23.658,16.639-50.471,35.498-64.838,66.699c-24.954,54.435,51.062,113.812,54.311,116.313c0.755,0.581,1.659,0.871,2.56,0.871c0.957,0,1.915-0.327,2.693-0.979c1.509-1.262,1.937-3.406,1.031-5.152c-0.275-0.53-27.561-53.53-26.547-91.552c0.359-13.243,18.892-28.266,38.512-44.171c17.97-14.568,38.34-31.079,50.258-50.394c26.164-42.516-2.916-84.322-3.213-84.74c-1.155-1.622-3.287-2.209-5.11-1.41c-1.821,0.804-2.83,2.773-2.414,4.72c0.059,0.277,5.714,27.923-10.022,56.406C284.203,73.25,269.959,83.268,253.464,94.869z"}),u.jsx("path",{fill:"#DB380E",d:"M353.137,113.617c1.669-1.257,2.159-3.55,1.15-5.38c-1.011-1.83-3.211-2.637-5.165-1.895c-4.019,1.528-98.416,37.915-98.416,81.88c0,30.307,12.946,46.317,22.399,58.009c3.708,4.586,6.909,8.546,7.964,11.927c2.97,9.743-4.066,27.353-7.025,33.317c-0.853,1.714-0.435,3.792,1.016,5.044c0.784,0.677,1.763,1.021,2.743,1.021c0.834,0,1.672-0.248,2.396-0.752c1.623-1.128,39.667-28.026,32.844-60.433c-2.542-12.318-8.595-21.318-13.936-29.26c-8.274-12.305-14.25-21.193-5.184-37.609C304.545,150.338,352.65,113.981,353.137,113.617z"})]}),u.jsxs("g",{children:[u.jsx("path",{fill:"#73A1FB",d:"M107.418,298.236c-1.618,4.845-0.854,9.651,2.207,13.903c10.233,14.207,46.48,22.029,102.068,22.029c0.003,0,0.005,0,0.007,0c7.532,0,15.484-0.148,23.629-0.44c88.875-3.181,121.839-30.869,123.199-32.046c1.482-1.283,1.878-3.419,0.957-5.147c-0.922-1.727-2.909-2.595-4.808-2.072c-31.301,8.546-89.748,11.58-130.288,11.58c-45.363,0-68.465-3.268-74.121-5.681c2.902-3.985,20.802-11.101,42.983-15.464c2.12-0.416,3.577-2.374,3.367-4.524s-2.016-3.79-4.177-3.79C179.439,276.584,114.234,277.628,107.418,298.236z"}),u.jsx("path",{fill:"#73A1FB",d:"M404.812,269.718c-18.331,0-35.714,9.188-36.446,9.577c-1.695,0.908-2.555,2.852-2.09,4.72c0.467,1.865,2.144,3.176,4.067,3.178c0.389,0,39.102,0.317,42.608,22.436c3.106,19.082-36.629,50-52.202,60.304c-1.682,1.113-2.335,3.263-1.554,5.123c0.665,1.583,2.206,2.573,3.868,2.573c0.29,0,0.584-0.03,0.876-0.092c3.696-0.791,90.406-19.899,81.238-70.384C439.584,276.213,420.138,269.718,404.812,269.718z"}),u.jsx("path",{fill:"#73A1FB",d:"M345.347,363.755c0.302-1.617-0.371-3.262-1.717-4.207l-20.791-14.563c-1.014-0.71-2.295-0.933-3.485-0.618c-0.217,0.055-21.959,5.771-53.525,9.276c-12.528,1.405-26.56,2.147-40.582,2.147c-31.558,0-52.192-3.708-55.197-6.428c-0.398-0.764-0.272-1.111-0.201-1.304c0.546-1.518,3.472-3.322,5.358-4.036c2.083-0.771,3.206-3.033,2.558-5.157c-0.646-2.127-2.837-3.378-4.999-2.859c-20.856,5.033-31.054,12.071-30.312,20.918c1.318,15.686,37.65,23.737,68.365,25.865c4.417,0.302,9.194,0.455,14.195,0.455c0.003,0,0.005,0,0.008,0c51.074,0,116.55-16.025,117.204-16.188C343.825,366.666,345.044,365.375,345.347,363.755z"}),u.jsx("path",{fill:"#73A1FB",d:"M188.602,397.419c1.575-1.024,2.273-2.971,1.714-4.764c-0.557-1.793-2.234-2.971-4.118-2.946c-2.795,0.074-27.349,1.182-29.068,16.815c-0.52,4.672,0.818,8.941,3.979,12.686c8.816,10.448,32.614,16.658,72.741,18.984c4.747,0.285,9.569,0.428,14.334,0.428c51.015,0,85.373-15.973,86.812-16.653c1.395-0.66,2.315-2.031,2.397-3.571s-0.687-3.001-2.003-3.806l-26.275-16.04c-0.912-0.556-2.003-0.74-3.043-0.527c-0.166,0.035-16.849,3.495-42.026,6.913c-4.764,0.648-10.73,0.977-17.73,0.977c-25.15,0-53.124-4.109-58.489-6.8C187.749,398.613,187.848,397.975,188.602,397.419z"}),u.jsx("path",{fill:"#73A1FB",d:"M224.408,486.85c116.854-0.099,179.571-20.88,191.653-33.957c4.277-4.626,4.739-9.006,4.376-11.867c-0.898-7.04-7.311-11.35-8.038-11.818c-1.754-1.128-4.108-0.833-5.476,0.745c-1.365,1.578-1.397,3.884-0.027,5.461c0.737,0.948,1.163,2.535-0.992,4.692c-4.83,4.511-53.545,18.204-134.656,22.318c-11.111,0.577-22.765,0.871-34.636,0.873c-72.623,0-125.772-9.948-132.749-15.744c2.689-3.864,21.489-10.037,41.482-13.529c2.253-0.393,3.775-2.516,3.426-4.776c-0.349-2.259-2.432-3.814-4.709-3.519c-0.564,0.077-2.478,0.191-4.694,0.327c-32.988,2.014-71.109,6.503-73.098,23.5c-0.604,5.179,0.935,9.881,4.576,13.973c8.909,10.01,34.516,23.319,153.558,23.319C224.406,486.85,224.406,486.85,224.408,486.85z"}),u.jsx("path",{fill:"#73A1FB",d:"M439.013,456.578c-1.652-0.764-3.604-0.378-4.836,0.952c-0.171,0.185-17.74,18.556-70.564,29.344c-20.223,4.052-58.183,6.107-112.826,6.107c-54.745,0-106.838-2.154-107.357-2.176c-2.176-0.106-4.037,1.476-4.333,3.618c-0.297,2.14,1.083,4.158,3.184,4.658c0.542,0.128,55.135,12.918,129.779,12.918c35.801,0,70.639-2.907,103.548-8.645c61.361-10.757,65.657-41.183,65.81-42.473C441.632,459.078,440.662,457.342,439.013,456.578z"})]})]})}const RE={python:AE,javascript:OE,java:CE,cpp:ME},zE={python:{short:"Py",full:"Python"},javascript:{short:"JS",full:"JavaScript"},java:{short:"Java",full:"Java"},cpp:{short:"C++",full:"C++"}};function tf({title:l,children:d}){const{selectedLanguage:f,setSelectedLanguage:c}=Kp(),x=q.Children.toArray(d),A=x.findIndex(N=>N.props.language===f),R=A===-1?0:A,L=x[R]?.props.code??"",B=x[R]?.props.language,U=N=>{c(x[N].props.language)},j=()=>navigator.clipboard.writeText(L),b=()=>x.map((N,H)=>{const Y=RE[N.props.language],{short:X,full:$}=zE[N.props.language];return u.jsxs("button",{type:"button",role:"tab","aria-label":`${$} code`,"aria-selected":H===R,className:io.tabButton,onClick:()=>U(H),children:[u.jsx(Y,{}),u.jsx("span",{children:X})]},H)});return u.jsxs("div",{className:io.container,children:[u.jsx("h3",{children:l}),u.jsxs("div",{className:io.buttonContainer,children:[u.jsx("div",{role:"tablist",className:io.tabButtonContainer,children:b()}),u.jsx(kE,{onClick:j})]}),u.jsx("div",{role:"tabpanel",className:"tabs-content",children:u.jsx(wE,{code:L,language:B})})]})}tf.Tab=l=>u.jsx(u.Fragment,{children:l});function vr({children:l}){return u.jsx("kbd",{className:k.kbd,"aria-hidden":"true",children:l})}function uf({mode:l,onMode:d}){return u.jsx("div",{className:k.seg,role:"group","aria-label":"View","aria-keyshortcuts":"M",children:["flow","map"].map(f=>u.jsx("button",{type:"button",className:Ue(k.segButton,l===f&&k.segOn),"aria-pressed":l===f,onClick:()=>d(f),children:f==="flow"?"Flow":"Map"},f))})}function Bp({leaf:l}){return u.jsx("a",{className:k.docsLink,href:l.docsUrl,target:"_blank",rel:"noreferrer",children:"Read the docs for this pattern"})}const LE=new Set(xs.map(l=>l.lc));function jE(l){const d=f=>f.loose?2:LE.has(f.lc)?0:1;return[...l.problems].sort((f,c)=>d(f)-d(c))}function Up({open:l,show:d,hide:f}){return u.jsxs("span",{className:k.toggleLabel,children:[u.jsx("span",{"aria-hidden":l,className:l?k.toggleHidden:void 0,children:d}),u.jsx("span",{"aria-hidden":!l,className:l?void 0:k.toggleHidden,children:f})]})}function DE({leaf:l}){const d=jE(l);return u.jsxs("div",{className:k.commonProblems,children:[u.jsxs("h4",{children:["Common problems ",u.jsx("span",{children:"examples, not the full set"})]}),u.jsx("ul",{className:k.cpTiles,children:d.map(f=>u.jsxs("li",{className:Ue(k.cpTile,f.loose&&k.cpLoose),children:[u.jsxs("span",{className:k.cpNum,children:["LC ",f.lc,f.loose&&"*"]}),u.jsx("a",{href:`https://leetcode.com/problems/${f.slug}/`,target:"_blank",rel:"noreferrer",children:f.name})]},f.lc))}),d.some(f=>f.loose)&&u.jsx("p",{className:k.commonProblemsNote,children:"* a looser fit: the pattern works, but most people reach for another one first"})]})}function qE({leaf:l}){const d=aE(l.id);return d.length===0?u.jsxs("div",{className:Ue(k.templates,k.note),children:[u.jsxs("p",{children:[u.jsx("strong",{children:"No template yet"})," for this pattern variant."]}),u.jsx("p",{children:l.summary}),u.jsx(Bp,{leaf:l})]}):u.jsxs("div",{className:k.templates,children:[d.map((f,c)=>u.jsx(tf,{title:f.title,children:rf.map(x=>u.jsx(tf.Tab,{language:x,code:f.code[x]},x))},`${l.id}-${c}`)),u.jsx(Bp,{leaf:l})]})}function BE(l){return l.started?l.leaf?u.jsxs(u.Fragment,{children:["Run complete, ",u.jsx("b",{children:l.leaf.name})]}):u.jsxs(u.Fragment,{children:["Run paused, ",u.jsxs("b",{children:["check ",l.steps.length+1]})]}):u.jsxs(u.Fragment,{children:["No run, ",u.jsx("b",{children:"clock not started"})]})}function iT({run:l,detail:d}){return u.jsxs("header",{className:k.strip,children:[u.jsxs("p",{className:k.stripTitle,children:["Map",u.jsx("span",{className:k.stripValue,children:d})]}),u.jsxs("div",{className:k.stripEnd,children:[u.jsx("span",{className:k.mapStatus,role:"status",children:BE(l)}),u.jsx(uf,{mode:l.mode,onMode:l.setMode})]})]})}const UE=100;function HE(l){const d=q.useRef(0),f=q.useRef(null),[c,x]=q.useState(0),[A,R]=q.useState(!1),L=()=>{const X=f.current===null?0:performance.now()-f.current;return d.current+X},B=X=>Math.floor(X/1e3)*1e3;q.useEffect(()=>{if(!A)return;const X=setInterval(()=>{const $=B(L());x(be=>be===$?be:$)},UE);return()=>clearInterval(X)},[A]);const U=q.useCallback(()=>{d.current=0,f.current=performance.now(),x(0),R(!0)},[]),j=q.useCallback(()=>{f.current!==null&&(d.current=L(),f.current=null),x(d.current),R(!1)},[]),b=q.useCallback(()=>{f.current===null&&(f.current=performance.now()),x(B(L())),R(!0)},[]),N=q.useCallback(()=>{d.current=0,f.current=null,x(0),R(!1)},[]),H=l-c,Y=c>=l;return{elapsedMs:c,remainingMs:H,overtimeMs:Y?c-l:0,isOvertime:Y,isRunning:A,start:U,stop:j,resume:b,reset:N}}const Hp=30,YE=10;function GE(l){return l.isContentEditable||["INPUT","TEXTAREA","SELECT","OPTION"].includes(l.tagName)?!0:l.closest('input, textarea, select, [role="listbox"], [role="combobox"]')!==null}const VE=l=>String(l).padStart(2,"0");function yr(l){const d=Math.max(0,l);return`${Math.floor(d/60)}:${VE(d%60)}`}function KE(){const l=HE(Hp*1e3),[d,f]=q.useState(!1),[c,x]=q.useState([]),[A,R]=q.useState(!1),[L,B]=q.useState(!1),[U,j]=q.useState("flow"),b=q.useRef(null),N=c.length>0?c[c.length-1].option.next:Ei.rootId,H=d?Ei.leaves[N]:void 0,Y=d?Ei.nodes[N]:void 0;q.useEffect(()=>{b.current?.focus()},[d,N,U]);const X=q.useCallback(()=>{f(!0),l.start()},[l]),$=q.useCallback(Te=>{Y&&(x(ye=>[...ye,{question:Y.question,option:Te}]),Ei.leaves[Te.next]&&l.stop())},[Y,l]),be=q.useCallback(Te=>{Te<0||Te>=c.length||(x(c.slice(0,Te)),R(!1),B(!1),H&&l.resume())},[c,H,l]),de=q.useCallback(()=>be(c.length-1),[be,c.length]),fe=q.useCallback(()=>R(Te=>!Te),[]),Ee=q.useCallback(()=>B(Te=>!Te),[]),He=q.useCallback(Te=>{Te!==U&&(j(Te),!(!d||H)&&(Te==="map"?l.stop():l.resume()))},[U,d,H,l]),je=q.useCallback(()=>He(U==="flow"?"map":"flow"),[He,U]),re=q.useCallback(()=>{l.reset(),f(!1),x([]),R(!1),B(!1)},[l]);q.useEffect(()=>{const Te=ye=>{if(ye.metaKey||ye.ctrlKey||ye.altKey)return;const Qe=ye.target;if(!(Qe&&GE(Qe))){if(ye.key==="m"||ye.key==="M")return ye.repeat?void 0:je();if(U==="flow"){if(ye.key==="Escape")return re();if(ye.key==="Backspace"&&d&&c.length>0)return ye.preventDefault(),de();if(ye.key==="Enter"&&!d&&Qe?.tagName!=="BUTTON")return X();if((ye.key==="t"||ye.key==="T")&&H)return fe();if((ye.key==="p"||ye.key==="P")&&H)return Ee();if(/^[1-9]$/.test(ye.key)&&Y){const ln=Y.options[Number(ye.key)-1];ln&&$(ln)}}}};return window.addEventListener("keydown",Te),()=>window.removeEventListener("keydown",Te)},[U,d,c.length,Y,H,$,de,re,X,fe,Ee,je]);const me=Math.max(0,Math.ceil(l.remainingMs/1e3));return{budget:Hp,mode:U,setMode:He,toggleMode:je,started:d,steps:c,currentId:N,node:Y,leaf:H,isOvertime:l.isOvertime,isWarn:!l.isOvertime&&me<=YE,elapsedSeconds:Math.floor(l.elapsedMs/1e3),remainingSeconds:me,overSeconds:Math.floor(l.overtimeMs/1e3),showTemplate:A,toggleTemplate:fe,showProblems:L,toggleProblems:Ee,stageRef:b,start:X,pick:$,backtrack:de,backtrackTo:be,reset:re}}const IE=q.lazy(()=>Es(()=>import("./MapView-CXQ1pAGb.js"),__vite__mapDeps([2,3,4,5]))),QE=q.lazy(()=>Es(()=>import("./MapOutline-N8ojAK1v.js"),__vite__mapDeps([6,3,4]))),XE={maxWidth:760};function lo({text:l,sign:d,tone:f,caption:c,label:x}){return u.jsxs("div",{className:Ue(k.timer,k[f]),role:"timer","aria-live":"off","aria-label":x,children:[u.jsxs("span",{className:k.cells,"aria-hidden":"true",children:[u.jsx("span",{className:Ue(k.cell,k.signCell),children:d?"+":""}),l.split("").map((A,R)=>A===":"?u.jsx("span",{className:k.colon,children:":"},R):u.jsx("span",{className:k.cell,children:A},R))]}),u.jsx("span",{className:k.timerCaption,"aria-hidden":"true",children:c})]})}function JE({run:l}){if(!l.started){const f=yr(l.budget);return u.jsx(lo,{text:f,sign:!1,tone:"idle",caption:"budget",label:`Budget ${f}`})}if(l.leaf){const f=yr(l.elapsedSeconds);return u.jsx(lo,{text:f,sign:!1,tone:l.isOvertime?"over":"ok",caption:"taken",label:`Time taken ${f}`})}if(l.isOvertime){const f=yr(l.overSeconds);return u.jsx(lo,{text:f,sign:!0,tone:"over",caption:"over budget",label:`${f} over budget`})}const d=yr(l.remainingSeconds);return u.jsx(lo,{text:d,sign:!1,tone:l.isWarn?"warn":"ok",caption:"left",label:`${d} left`})}function ZE({run:l}){const{started:d,steps:f,leaf:c,node:x}=l,A=d&&!c&&!x,R=!c&&!A;return u.jsx("nav",{className:k.line,"aria-label":"Your path so far",children:u.jsxs("ol",{className:k.stops,children:[f.map((L,B)=>u.jsx("li",{className:Ue(k.stop,k.answered),children:u.jsxs("button",{type:"button",className:k.stopButton,title:`${L.question} ${L.option.cue}`,"aria-label":`Back to question ${B+1}: ${L.question} You picked: ${L.option.cue}`,onClick:()=>l.backtrackTo(B),children:[u.jsx("span",{className:k.dot,"aria-hidden":"true"}),u.jsx("span",{className:k.cue,children:L.option.cue})]})},B)),R&&u.jsx("li",{className:Ue(k.stop,k.current,k.dashedNext),"aria-current":"step",children:u.jsxs("span",{className:k.stopInner,children:[u.jsx("span",{className:k.dot,"aria-hidden":"true"}),u.jsx("span",{className:k.srOnly,children:d?`Question ${f.length+1}, current`:"Ready to start"})]})}),c&&u.jsx("li",{className:Ue(k.stop,k.reached),"aria-current":"step",children:u.jsxs("span",{className:k.stopInner,children:[u.jsx("span",{className:k.dot,"aria-hidden":"true"}),u.jsxs("span",{className:k.srOnly,children:["Result: ",c.name]})]})}),R&&u.jsx("li",{className:Ue(k.stop,k.end),"aria-hidden":"true",children:u.jsx("span",{className:k.stopInner,children:u.jsx("span",{className:k.dot})})}),A&&u.jsx("li",{className:Ue(k.stop,k.fault),"aria-current":"step",children:u.jsxs("span",{className:k.stopInner,children:[u.jsx("span",{className:k.dot,"aria-hidden":"true"}),u.jsx("span",{className:k.srOnly,children:"This path leads nowhere"})]})})]})})}function oo({label:l,value:d,run:f}){return u.jsxs("header",{className:k.strip,children:[u.jsxs("p",{className:k.stripTitle,children:[l,u.jsx("span",{className:k.stripValue,children:d})]}),u.jsxs("div",{className:k.stripEnd,children:[u.jsx(uf,{mode:f.mode,onMode:f.setMode}),u.jsx(JE,{run:f})]})]})}function ef({run:l}){return u.jsxs("footer",{className:k.footer,children:[l.started&&(l.node||l.leaf)&&u.jsxs("button",{type:"button",className:k.plain,onClick:l.backtrack,disabled:l.steps.length===0,"aria-keyshortcuts":"Backspace",children:["Backtrack ",u.jsx(vr,{children:"Bksp"})]}),u.jsxs("button",{type:"button",className:k.plain,onClick:l.reset,"aria-keyshortcuts":"Escape",children:["Reset ",u.jsx(vr,{children:"Esc"})]})]})}function PE({run:l}){return u.jsx("section",{className:Ue(k.card,k.mapFallback),"aria-label":"Map","aria-busy":"true",children:u.jsxs("header",{className:k.strip,children:[u.jsxs("p",{className:k.stripTitle,children:["Map",u.jsx("span",{className:k.stripValue,children:"Loading"})]}),u.jsx("div",{className:k.stripEnd,children:u.jsx(uf,{mode:l.mode,onMode:l.setMode})})]})})}function FE(){const l=KE(),d=Pp(XE),f=()=>u.jsxs(u.Fragment,{children:[u.jsx(oo,{run:l,label:"Procedure",value:"Ready"}),u.jsxs("div",{className:k.body,children:[u.jsxs("h2",{ref:l.stageRef,tabIndex:-1,className:k.question,children:["Name the pattern in ",l.budget," seconds"]}),u.jsx("p",{className:k.lead,children:"Open the problem, then pick the cue that sounds most like it. Overtime is shown, not enforced."}),u.jsx("div",{className:k.actions,children:u.jsxs("button",{type:"button",className:k.primary,onClick:l.start,"aria-keyshortcuts":"Enter",children:["Start ",u.jsx(vr,{children:"Enter"})]})})]},"idle")]}),c=L=>u.jsxs(u.Fragment,{children:[u.jsx(oo,{run:l,label:"Procedure",value:`Q${l.steps.length+1}`}),u.jsxs("div",{className:k.body,children:[u.jsx("h2",{ref:l.stageRef,tabIndex:-1,className:k.question,children:L.question}),u.jsx("ol",{className:k.options,children:L.options.map((B,U)=>u.jsx("li",{children:u.jsxs("button",{type:"button",className:k.option,onClick:()=>l.pick(B),"aria-keyshortcuts":U<9?String(U+1):void 0,children:[U<9&&u.jsx(vr,{children:U+1}),u.jsx("span",{className:k.optionCue,children:B.cue})]})},B.cue))})]},L.id),u.jsx(ef,{run:l})]}),x=L=>{const B=yr(l.elapsedSeconds);return u.jsxs(u.Fragment,{children:[u.jsxs("p",{className:k.srOnly,role:"status","aria-live":"polite",children:["Pattern found: ",L.name,", ",L.pattern,". Time taken ",B,"."]}),u.jsx(oo,{run:l,label:"Memory item",value:"Result"}),u.jsxs("div",{className:k.body,children:[u.jsx("h2",{ref:l.stageRef,tabIndex:-1,className:k.resultName,children:L.name}),u.jsxs("dl",{className:k.fields,children:[u.jsxs("div",{className:k.field,children:[u.jsx("dt",{children:"Pattern"}),u.jsx("dd",{children:L.pattern})]}),u.jsxs("div",{className:k.field,children:[u.jsx("dt",{children:"Time taken"}),u.jsxs("dd",{children:[u.jsx("span",{className:k.figure,children:B}),l.isOvertime?u.jsxs("span",{className:k.overNote,children:["+",yr(l.overSeconds)," over the ",l.budget,"s budget"]}):u.jsxs("span",{className:k.okNote,children:["within the ",l.budget,"s budget"]})]})]})]}),u.jsx("p",{className:k.summary,children:L.summary}),u.jsxs("div",{className:Ue(k.actions,k.actionsPair),children:[u.jsxs("button",{type:"button",className:k.primary,"aria-expanded":l.showTemplate,"aria-keyshortcuts":"T",onClick:l.toggleTemplate,children:[u.jsx(Up,{open:l.showTemplate,show:"View template",hide:"Hide template"})," ",u.jsx(vr,{children:"T"})]}),u.jsxs("button",{type:"button",className:k.primary,"aria-expanded":l.showProblems,"aria-keyshortcuts":"P",onClick:l.toggleProblems,children:[u.jsx(Up,{open:l.showProblems,show:"View problems",hide:"Hide problems"})," ",u.jsx(vr,{children:"P"})]})]}),l.showTemplate&&u.jsx(qE,{leaf:L}),l.showProblems&&u.jsx(DE,{leaf:L})]},L.id),u.jsx(ef,{run:l})]})},A=()=>u.jsxs(u.Fragment,{children:[u.jsx(oo,{run:l,label:"Procedure",value:"Fault"}),u.jsxs("div",{className:k.body,children:[u.jsx("h2",{ref:l.stageRef,tabIndex:-1,className:k.question,children:"This path leads nowhere"}),u.jsx("p",{className:k.lead,children:"The cue you picked has no next check. Reset and run the procedure again."})]},"broken"),u.jsx(ef,{run:l})]});let R;return l.started?l.leaf?R=x(l.leaf):l.node?R=c(l.node):R=A():R=f(),l.mode==="map"?u.jsx("div",{className:Ue(k.finder,k.mapMode),children:u.jsx(q.Suspense,{fallback:u.jsx(PE,{run:l}),children:d?u.jsx(QE,{run:l}):u.jsx(IE,{run:l})})}):u.jsxs("div",{className:k.finder,children:[d?u.jsx(ZE,{run:l}):u.jsx(l_,{run:l}),u.jsx("section",{className:k.card,"aria-label":"Procedure",children:R})]})}const WE="1234567890",Yp=l=>{const d=`#${xi(l)}`;window.location.hash!==d&&(window.history.replaceState({},"",d),window.dispatchEvent(new Event(co)))};function $E(){const l=d=>{Yp(d),ho(`#${xi(d)}`,lf()-2)};return q.useEffect(()=>{const d=new Set,f=new IntersectionObserver(c=>{for(const A of c){const R=A.target.id.replace("pareto-","");A.isIntersecting?d.add(R):d.delete(R)}const x=Pa.find(A=>d.has(A.id));x&&Yp(x.id)},{rootMargin:"-25% 0px -65% 0px"});return Pa.forEach(c=>{const x=document.getElementById(xi(c.id));x&&f.observe(x)}),()=>f.disconnect()},[]),q.useEffect(()=>{const d=f=>{const c=f.target;if(c.closest("input, textarea, select, [contenteditable]")||f.metaKey||f.ctrlKey||f.altKey)return;const x=WE.indexOf(f.key);x>=0&&x<Pa.length&&(c.closest("#sidebar-sections")&&c.blur(),l(Pa[x].id))};return window.addEventListener("keydown",d),()=>window.removeEventListener("keydown",d)},[]),u.jsx("div",{className:tn.root,children:u.jsxs("div",{className:tn.a,children:[u.jsxs("header",{className:tn.aHead,children:[u.jsx("h2",{className:tn.h2,children:"The Pareto Set"}),u.jsx("p",{className:tn.lede,children:gy}),u.jsx("p",{className:tn.origin,children:by}),u.jsxs("dl",{className:tn.aStats,children:[u.jsxs("div",{children:[u.jsx("dt",{children:"Problems"}),u.jsx("dd",{children:ao.total})]}),u.jsxs("div",{children:[u.jsx("dt",{children:"Patterns"}),u.jsx("dd",{children:ao.patterns})]}),u.jsxs("div",{children:[u.jsx("dt",{children:"Easy"}),u.jsx("dd",{children:ao.easy})]}),u.jsxs("div",{children:[u.jsx("dt",{children:"Medium"}),u.jsx("dd",{children:ao.medium})]})]})]}),Pa.map(d=>u.jsxs("section",{id:xi(d.id),className:tn.aSection,"aria-labelledby":`${xi(d.id)}-h`,children:[u.jsxs("div",{className:tn.aStrip,children:[u.jsx("h3",{id:`${xi(d.id)}-h`,className:tn.h3,children:d.name}),u.jsx("p",{children:d.why}),u.jsxs("span",{className:tn.aCount,children:[d.problems.length," problems"]})]}),u.jsx("ol",{className:tn.aRows,children:d.problems.map(f=>u.jsxs("li",{className:tn.aRow,children:[u.jsx("span",{className:tn.aNum,children:f.n}),u.jsxs("span",{className:tn.aText,children:[u.jsxs("a",{href:U0(f.slug),target:"_blank",rel:"noopener noreferrer",className:tn.aLink,children:[f.name,u.jsx("span",{className:tn.srOnly,children:" on LeetCode (opens in a new tab)"})]}),u.jsx("span",{className:tn.aMove,children:f.ask})]}),u.jsxs("span",{className:tn.aLc,children:["LC ",f.lc]}),u.jsx(wy,{d:f.difficulty}),u.jsx(vy,{})]},f.slug))})]},d.id))]})})}const eT=q.lazy(()=>Es(()=>import("./Cheatsheet-DeKUxqH8.js"),__vite__mapDeps([7,8])));function nT(){const{isSidebarOpen:l}=sf(),{view:d}=fo(),f=Ue(zp.main,(!l||d==="finder")&&zp.sidebarHidden);return u.jsx("main",{className:f,children:d==="finder"?u.jsx(FE,{}):d==="pareto"?u.jsx($E,{}):u.jsx(q.Suspense,{fallback:null,children:u.jsx(eT,{})})})}function tT(){return u.jsx(uo.StrictMode,{children:u.jsx(Xb,{children:u.jsx(Qb,{children:u.jsx(Jb,{children:u.jsxs("div",{className:"App",children:[u.jsx(Ey,{}),u.jsx(nT,{})]})})})})})}Kb.createRoot(document.getElementById("root")).render(u.jsx(tT,{}));export{qx as $,k3 as A,o3 as B,u3 as C,c3 as D,f3 as E,tx as F,ax as G,ix as H,rx as I,cx as J,fx as K,dx as L,hx as M,sx as N,lx as O,Gx as P,ox as Q,ux as R,e3 as S,tf as T,Nx as U,kx as V,Ax as W,Ox as X,Lx as Y,jx as Z,Dx as _,J3 as a,US as a$,Mx as a0,Cx as a1,Rx as a2,zx as a3,Bx as a4,Ux as a5,Hx as a6,Yx as a7,d3 as a8,h3 as a9,A3 as aA,O3 as aB,M3 as aC,C3 as aD,R3 as aE,z3 as aF,L3 as aG,j3 as aH,RS as aI,zS as aJ,LS as aK,jS as aL,AS as aM,OS as aN,MS as aO,CS as aP,wS as aQ,_S as aR,SS as aS,xS as aT,ES as aU,TS as aV,NS as aW,kS as aX,DS as aY,qS as aZ,BS as a_,m3 as aa,p3 as ab,w3 as ac,_3 as ad,S3 as ae,x3 as af,g3 as ag,b3 as ah,v3 as ai,y3 as aj,Px as ak,Fx as al,Wx as am,$x as an,Qx as ao,Xx as ap,Jx as aq,Zx as ar,H3 as as,Y3 as at,G3 as au,V3 as av,D3 as aw,q3 as ax,B3 as ay,U3 as az,Z3 as b,O2 as b$,gS as b0,bS as b1,vS as b2,yS as b3,HS as b4,YS as b5,GS as b6,VS as b7,KS as b8,IS as b9,R_ as bA,z_ as bB,L_ as bC,j_ as bD,E_ as bE,T_ as bF,N_ as bG,k_ as bH,w_ as bI,__ as bJ,S_ as bK,x_ as bL,o_ as bM,u_ as bN,c_ as bO,f_ as bP,d_ as bQ,h_ as bR,m_ as bS,p_ as bT,G2 as bU,V2 as bV,K2 as bW,I2 as bX,N2 as bY,k2 as bZ,A2 as b_,QS as ba,XS as bb,JS as bc,ZS as bd,PS as be,FS as bf,mx as bg,px as bh,gx as bi,bx as bj,vx as bk,yx as bl,wx as bm,_x as bn,Sx as bo,xx as bp,Ex as bq,Tx as br,g_ as bs,b_ as bt,v_ as bu,y_ as bv,A_ as bw,O_ as bx,M_ as by,C_ as bz,P3 as c,h2 as c$,M2 as c0,C2 as c1,R2 as c2,z2 as c3,Q2 as c4,X2 as c5,J2 as c6,Z2 as c7,S2 as c8,x2 as c9,v2 as cA,y2 as cB,w2 as cC,_2 as cD,W_ as cE,$_ as cF,e2 as cG,n2 as cH,K_ as cI,I_ as cJ,Q_ as cK,X_ as cL,t2 as cM,a2 as cN,i2 as cO,r2 as cP,J_ as cQ,Z_ as cR,P_ as cS,F_ as cT,D_ as cU,q_ as cV,B_ as cW,U_ as cX,c2 as cY,f2 as cZ,d2 as c_,E2 as ca,T2 as cb,L2 as cc,j2 as cd,D2 as ce,q2 as cf,B2 as cg,U2 as ch,H2 as ci,Y2 as cj,WS as ck,$S as cl,ex as cm,nx as cn,m2 as co,p2 as cp,g2 as cq,b2 as cr,s2 as cs,l2 as ct,o2 as cu,u2 as cv,H_ as cw,Y_ as cx,G_ as cy,V_ as cz,F3 as d,P2 as d0,F2 as d1,W2 as d2,$2 as d3,oS as d4,uS as d5,cS as d6,fS as d7,dS as d8,hS as d9,mS as da,pS as db,iS as dc,rS as dd,sS as de,lS as df,eS as dg,nS as dh,tS as di,aS as dj,Ei as dk,af as dl,uo as dm,q as dn,Ue as dp,iT as dq,vr as dr,aE as ds,qE as dt,W3 as e,$3 as f,eE as g,nE as h,K3 as i,u as j,I3 as k,Q3 as l,X3 as m,n3 as n,t3 as o,a3 as p,i3 as q,r3 as r,s3 as s,l3 as t,Vx as u,Kx as v,Ix as w,E3 as x,T3 as y,N3 as z};
