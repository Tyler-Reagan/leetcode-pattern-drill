const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/400-B5WfoJxY.css","assets/700-Bwqbt05G.css","assets/MapView-BvRyTYzp.js","assets/path-f6D3PkVS.js","assets/path-YF1ekw5y.css","assets/MapView-acdOEaeK.css","assets/MapOutline-Cz7NPmbI.js","assets/Cheatsheet-Dja32uKf.js","assets/Cheatsheet-X19YR_Z7.css"])))=>i.map(i=>d[i]);
(function(){const d=document.createElement("link").relList;if(d&&d.supports&&d.supports("modulepreload"))return;for(const S of document.querySelectorAll('link[rel="modulepreload"]'))c(S);new MutationObserver(S=>{for(const O of S)if(O.type==="childList")for(const C of O.addedNodes)C.tagName==="LINK"&&C.rel==="modulepreload"&&c(C)}).observe(document,{childList:!0,subtree:!0});function f(S){const O={};return S.integrity&&(O.integrity=S.integrity),S.referrerPolicy&&(O.referrerPolicy=S.referrerPolicy),S.crossOrigin==="use-credentials"?O.credentials="include":S.crossOrigin==="anonymous"?O.credentials="omit":O.credentials="same-origin",O}function c(S){if(S.ep)return;S.ep=!0;const O=f(S);fetch(S.href,O)}})();function _r(l){return l&&l.__esModule&&Object.prototype.hasOwnProperty.call(l,"default")?l.default:l}var Gc={exports:{}},_s={};var mp;function qv(){if(mp)return _s;mp=1;var l=Symbol.for("react.transitional.element"),d=Symbol.for("react.fragment");function f(c,S,O){var C=null;if(O!==void 0&&(C=""+O),S.key!==void 0&&(C=""+S.key),"key"in S){O={};for(var R in S)R!=="key"&&(O[R]=S[R])}else O=S;return S=O.ref,{$$typeof:l,type:c,key:C,ref:S!==void 0?S:null,props:O}}return _s.Fragment=d,_s.jsx=f,_s.jsxs=f,_s}var pp;function Bv(){return pp||(pp=1,Gc.exports=qv()),Gc.exports}var u=Bv(),Yc={exports:{}},xs={},Ic={exports:{}},Vc={};var gp;function Hv(){return gp||(gp=1,(function(l){function d(Y,un){var P=Y.length;Y.push(un);n:for(;0<P;){var Mn=P-1>>>1,xn=Y[Mn];if(0<S(xn,un))Y[Mn]=un,Y[P]=xn,P=Mn;else break n}}function f(Y){return Y.length===0?null:Y[0]}function c(Y){if(Y.length===0)return null;var un=Y[0],P=Y.pop();if(P!==un){Y[0]=P;n:for(var Mn=0,xn=Y.length,le=xn>>>1;Mn<le;){var ge=2*(Mn+1)-1,lt=Y[ge],g=ge+1,j=Y[g];if(0>S(lt,P))g<xn&&0>S(j,lt)?(Y[Mn]=j,Y[g]=P,Mn=g):(Y[Mn]=lt,Y[ge]=P,Mn=ge);else if(g<xn&&0>S(j,P))Y[Mn]=j,Y[g]=P,Mn=g;else break n}}return un}function S(Y,un){var P=Y.sortIndex-un.sortIndex;return P!==0?P:Y.id-un.id}if(l.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var O=performance;l.unstable_now=function(){return O.now()}}else{var C=Date,R=C.now();l.unstable_now=function(){return C.now()-R}}var q=[],H=[],z=1,v=null,N=3,U=!1,G=!1,X=!1,nn=!1,gn=typeof setTimeout=="function"?setTimeout:null,mn=typeof clearTimeout=="function"?clearTimeout:null,hn=typeof setImmediate<"u"?setImmediate:null;function Nn(Y){for(var un=f(H);un!==null;){if(un.callback===null)c(H);else if(un.startTime<=Y)c(H),un.sortIndex=un.expirationTime,d(q,un);else break;un=f(H)}}function Yn(Y){if(X=!1,Nn(Y),!G)if(f(q)!==null)G=!0,qn||(qn=!0,oe());else{var un=f(H);un!==null&&ue(Yn,un.startTime-Y)}}var qn=!1,ln=-1,vn=5,kn=-1;function _n(){return nn?!0:!(l.unstable_now()-kn<vn)}function Jn(){if(nn=!1,qn){var Y=l.unstable_now();kn=Y;var un=!0;try{n:{G=!1,X&&(X=!1,mn(ln),ln=-1),U=!0;var P=N;try{e:{for(Nn(Y),v=f(q);v!==null&&!(v.expirationTime>Y&&_n());){var Mn=v.callback;if(typeof Mn=="function"){v.callback=null,N=v.priorityLevel;var xn=Mn(v.expirationTime<=Y);if(Y=l.unstable_now(),typeof xn=="function"){v.callback=xn,Nn(Y),un=!0;break e}v===f(q)&&c(q),Nn(Y)}else c(q);v=f(q)}if(v!==null)un=!0;else{var le=f(H);le!==null&&ue(Yn,le.startTime-Y),un=!1}}break n}finally{v=null,N=P,U=!1}un=void 0}}finally{un?oe():qn=!1}}}var oe;if(typeof hn=="function")oe=function(){hn(Jn)};else if(typeof MessageChannel<"u"){var Ie=new MessageChannel,Ne=Ie.port2;Ie.port1.onmessage=Jn,oe=function(){Ne.postMessage(null)}}else oe=function(){gn(Jn,0)};function ue(Y,un){ln=gn(function(){Y(l.unstable_now())},un)}l.unstable_IdlePriority=5,l.unstable_ImmediatePriority=1,l.unstable_LowPriority=4,l.unstable_NormalPriority=3,l.unstable_Profiling=null,l.unstable_UserBlockingPriority=2,l.unstable_cancelCallback=function(Y){Y.callback=null},l.unstable_forceFrameRate=function(Y){0>Y||125<Y?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):vn=0<Y?Math.floor(1e3/Y):5},l.unstable_getCurrentPriorityLevel=function(){return N},l.unstable_next=function(Y){switch(N){case 1:case 2:case 3:var un=3;break;default:un=N}var P=N;N=un;try{return Y()}finally{N=P}},l.unstable_requestPaint=function(){nn=!0},l.unstable_runWithPriority=function(Y,un){switch(Y){case 1:case 2:case 3:case 4:case 5:break;default:Y=3}var P=N;N=Y;try{return un()}finally{N=P}},l.unstable_scheduleCallback=function(Y,un,P){var Mn=l.unstable_now();switch(typeof P=="object"&&P!==null?(P=P.delay,P=typeof P=="number"&&0<P?Mn+P:Mn):P=Mn,Y){case 1:var xn=-1;break;case 2:xn=250;break;case 5:xn=1073741823;break;case 4:xn=1e4;break;default:xn=5e3}return xn=P+xn,Y={id:z++,callback:un,priorityLevel:Y,startTime:P,expirationTime:xn,sortIndex:-1},P>Mn?(Y.sortIndex=P,d(H,Y),f(q)===null&&Y===f(H)&&(X?(mn(ln),ln=-1):X=!0,ue(Yn,P-Mn))):(Y.sortIndex=xn,d(q,Y),G||U||(G=!0,qn||(qn=!0,oe()))),Y},l.unstable_shouldYield=_n,l.unstable_wrapCallback=function(Y){var un=N;return function(){var P=N;N=un;try{return Y.apply(this,arguments)}finally{N=P}}}})(Vc)),Vc}var vp;function Uv(){return vp||(vp=1,Ic.exports=Hv()),Ic.exports}var Kc={exports:{}},yn={};var bp;function Gv(){if(bp)return yn;bp=1;var l=Symbol.for("react.transitional.element"),d=Symbol.for("react.portal"),f=Symbol.for("react.fragment"),c=Symbol.for("react.strict_mode"),S=Symbol.for("react.profiler"),O=Symbol.for("react.consumer"),C=Symbol.for("react.context"),R=Symbol.for("react.forward_ref"),q=Symbol.for("react.suspense"),H=Symbol.for("react.memo"),z=Symbol.for("react.lazy"),v=Symbol.for("react.activity"),N=Symbol.for("react.view_transition"),U=Symbol.iterator;function G(g){return g===null||typeof g!="object"?null:(g=U&&g[U]||g["@@iterator"],typeof g=="function"?g:null)}var X={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},nn=Object.assign,gn={};function mn(g,j,sn){this.props=g,this.context=j,this.refs=gn,this.updater=sn||X}mn.prototype.isReactComponent={},mn.prototype.setState=function(g,j){if(typeof g!="object"&&typeof g!="function"&&g!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,g,j,"setState")},mn.prototype.forceUpdate=function(g){this.updater.enqueueForceUpdate(this,g,"forceUpdate")};function hn(){}hn.prototype=mn.prototype;function Nn(g,j,sn){this.props=g,this.context=j,this.refs=gn,this.updater=sn||X}var Yn=Nn.prototype=new hn;Yn.constructor=Nn,nn(Yn,mn.prototype),Yn.isPureReactComponent=!0;var qn=Array.isArray;function ln(){}var vn={H:null,A:null,T:null,S:null},kn=Object.prototype.hasOwnProperty;function _n(g,j,sn){var F=sn.ref;return{$$typeof:l,type:g,key:j,ref:F!==void 0?F:null,props:sn}}function Jn(g,j){return _n(g.type,j,g.props)}function oe(g){return typeof g=="object"&&g!==null&&g.$$typeof===l}function Ie(g){var j={"=":"=0",":":"=2"};return"$"+g.replace(/[=:]/g,function(sn){return j[sn]})}var Ne=/\/+/g;function ue(g,j){return typeof g=="object"&&g!==null&&g.key!=null?Ie(""+g.key):j.toString(36)}function Y(g){switch(g.status){case"fulfilled":return g.value;case"rejected":throw g.reason;default:switch(typeof g.status=="string"?g.then(ln,ln):(g.status="pending",g.then(function(j){g.status==="pending"&&(g.status="fulfilled",g.value=j)},function(j){g.status==="pending"&&(g.status="rejected",g.reason=j)})),g.status){case"fulfilled":return g.value;case"rejected":throw g.reason}}throw g}function un(g,j,sn,F,cn){var Ln=typeof g;(Ln==="undefined"||Ln==="boolean")&&(g=null);var On=!1;if(g===null)On=!0;else switch(Ln){case"bigint":case"string":case"number":On=!0;break;case"object":switch(g.$$typeof){case l:case d:On=!0;break;case z:return On=g._init,un(On(g._payload),j,sn,F,cn)}}if(On)return cn=cn(g),On=F===""?"."+ue(g,0):F,qn(cn)?(sn="",On!=null&&(sn=On.replace(Ne,"$&/")+"/"),un(cn,j,sn,"",function(Fe){return Fe})):cn!=null&&(oe(cn)&&(cn=Jn(cn,sn+(cn.key==null||g&&g.key===cn.key?"":(""+cn.key).replace(Ne,"$&/")+"/")+On)),j.push(cn)),1;On=0;var en=F===""?".":F+":";if(qn(g))for(var fn=0;fn<g.length;fn++)F=g[fn],Ln=en+ue(F,fn),On+=un(F,j,sn,Ln,cn);else if(fn=G(g),typeof fn=="function")for(g=fn.call(g),fn=0;!(F=g.next()).done;)F=F.value,Ln=en+ue(F,fn++),On+=un(F,j,sn,Ln,cn);else if(Ln==="object"){if(typeof g.then=="function")return un(Y(g),j,sn,F,cn);throw j=String(g),Error("Objects are not valid as a React child (found: "+(j==="[object Object]"?"object with keys {"+Object.keys(g).join(", ")+"}":j)+"). If you meant to render a collection of children, use an array instead.")}return On}function P(g,j,sn){if(g==null)return g;var F=[],cn=0;return un(g,F,"","",function(Ln){return j.call(sn,Ln,cn++)}),F}function Mn(g){if(g._status===-1){var j=g._result,sn=j();sn.then(function(F){(g._status===0||g._status===-1)&&(g._status=1,g._result=F,sn.status===void 0&&(sn.status="fulfilled",sn.value=F))},function(F){(g._status===0||g._status===-1)&&(g._status=2,g._result=F,sn.status===void 0&&(sn.status="rejected",sn.reason=F))}),g._status===-1&&(g._status=0,g._result=sn)}if(g._status===1)return g._result.default;throw g._result}var xn=typeof reportError=="function"?reportError:function(g){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var j=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof g=="object"&&g!==null&&typeof g.message=="string"?String(g.message):String(g),error:g});if(!window.dispatchEvent(j))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",g);return}console.error(g)};function le(g){var j=vn.T,sn={};sn.types=j!==null?j.types:null,vn.T=sn;try{var F=g(),cn=vn.S;cn!==null&&cn(sn,F),typeof F=="object"&&F!==null&&typeof F.then=="function"&&F.then(ln,xn)}catch(Ln){xn(Ln)}finally{j!==null&&sn.types!==null&&(j.types=sn.types),vn.T=j}}function ge(g){var j=vn.T;if(j!==null){var sn=j.types;sn===null?j.types=[g]:sn.indexOf(g)===-1&&sn.push(g)}else le(ge.bind(null,g))}var lt={map:P,forEach:function(g,j,sn){P(g,function(){j.apply(this,arguments)},sn)},count:function(g){var j=0;return P(g,function(){j++}),j},toArray:function(g){return P(g,function(j){return j})||[]},only:function(g){if(!oe(g))throw Error("React.Children.only expected to receive a single React element child.");return g}};return yn.Activity=v,yn.Children=lt,yn.Component=mn,yn.Fragment=f,yn.Profiler=S,yn.PureComponent=Nn,yn.StrictMode=c,yn.Suspense=q,yn.ViewTransition=N,yn.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=vn,yn.__COMPILER_RUNTIME={__proto__:null,c:function(g){return vn.H.useMemoCache(g)}},yn.addTransitionType=ge,yn.cache=function(g){return function(){return g.apply(null,arguments)}},yn.cacheSignal=function(){return null},yn.cloneElement=function(g,j,sn){if(g==null)throw Error("The argument must be a React element, but you passed "+g+".");var F=nn({},g.props),cn=g.key;if(j!=null)for(Ln in j.key!==void 0&&(cn=""+j.key),j)!kn.call(j,Ln)||Ln==="key"||Ln==="__self"||Ln==="__source"||Ln==="ref"&&j.ref===void 0||(F[Ln]=j[Ln]);var Ln=arguments.length-2;if(Ln===1)F.children=sn;else if(1<Ln){for(var On=Array(Ln),en=0;en<Ln;en++)On[en]=arguments[en+2];F.children=On}return _n(g.type,cn,F)},yn.createContext=function(g){return g={$$typeof:C,_currentValue:g,_currentValue2:g,_threadCount:0,Provider:null,Consumer:null},g.Provider=g,g.Consumer={$$typeof:O,_context:g},g},yn.createElement=function(g,j,sn){var F,cn={},Ln=null;if(j!=null)for(F in j.key!==void 0&&(Ln=""+j.key),j)kn.call(j,F)&&F!=="key"&&F!=="__self"&&F!=="__source"&&(cn[F]=j[F]);var On=arguments.length-2;if(On===1)cn.children=sn;else if(1<On){for(var en=Array(On),fn=0;fn<On;fn++)en[fn]=arguments[fn+2];cn.children=en}if(g&&g.defaultProps)for(F in On=g.defaultProps,On)cn[F]===void 0&&(cn[F]=On[F]);return _n(g,Ln,cn)},yn.createRef=function(){return{current:null}},yn.forwardRef=function(g){return{$$typeof:R,render:g}},yn.isValidElement=oe,yn.lazy=function(g){return{$$typeof:z,_payload:{_status:-1,_result:g},_init:Mn}},yn.memo=function(g,j){return{$$typeof:H,type:g,compare:j===void 0?null:j}},yn.startTransition=le,yn.unstable_useCacheRefresh=function(){return vn.H.useCacheRefresh()},yn.use=function(g){return vn.H.use(g)},yn.useActionState=function(g,j,sn){return vn.H.useActionState(g,j,sn)},yn.useCallback=function(g,j){return vn.H.useCallback(g,j)},yn.useContext=function(g){return vn.H.useContext(g)},yn.useDebugValue=function(){},yn.useDeferredValue=function(g,j){return vn.H.useDeferredValue(g,j)},yn.useEffect=function(g,j){return vn.H.useEffect(g,j)},yn.useEffectEvent=function(g){return vn.H.useEffectEvent(g)},yn.useId=function(){return vn.H.useId()},yn.useImperativeHandle=function(g,j,sn){return vn.H.useImperativeHandle(g,j,sn)},yn.useInsertionEffect=function(g,j){return vn.H.useInsertionEffect(g,j)},yn.useLayoutEffect=function(g,j){return vn.H.useLayoutEffect(g,j)},yn.useMemo=function(g,j){return vn.H.useMemo(g,j)},yn.useOptimistic=function(g,j){return vn.H.useOptimistic(g,j)},yn.useReducer=function(g,j,sn){return vn.H.useReducer(g,j,sn)},yn.useRef=function(g){return vn.H.useRef(g)},yn.useState=function(g){return vn.H.useState(g)},yn.useSyncExternalStore=function(g,j,sn){return vn.H.useSyncExternalStore(g,j,sn)},yn.useTransition=function(){return vn.H.useTransition()},yn.version="19.3.1",yn}var yp;function lf(){return yp||(yp=1,Kc.exports=Gv()),Kc.exports}var Qc={exports:{}},Ye={};var wp;function Yv(){if(wp)return Ye;wp=1;var l=lf();function d(z){var v="https://react.dev/errors/"+z;if(1<arguments.length){v+="?args[]="+encodeURIComponent(arguments[1]);for(var N=2;N<arguments.length;N++)v+="&args[]="+encodeURIComponent(arguments[N])}return"Minified React error #"+z+"; visit "+v+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function f(){}var c={d:{f,r:function(){throw Error(d(522))},D:f,C:f,L:f,m:f,X:f,S:f,M:f},p:0,findDOMNode:null},S=Symbol.for("react.portal"),O=Symbol.for("react.recoverable"),C=Symbol.for("react.optimistic_key");function R(z,v,N){var U=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:S,key:U==null?null:U===C?C:""+U,children:z,containerInfo:v,implementation:N}}var q=l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function H(z,v){if(z==="font")return"";if(typeof v=="string")return v==="use-credentials"?v:""}return Ye.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=c,Ye.browser=function(z){return{$$typeof:O,_reason:z}},Ye.createPortal=function(z,v){var N=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!v||v.nodeType!==1&&v.nodeType!==9&&v.nodeType!==11)throw Error(d(299));return R(z,v,null,N)},Ye.flushSync=function(z){var v=q.T,N=c.p;try{if(q.T=null,c.p=2,z)return z()}finally{q.T=v,c.p=N,c.d.f()}},Ye.preconnect=function(z,v){typeof z=="string"&&(v?(v=v.crossOrigin,v=typeof v=="string"?v==="use-credentials"?v:"":void 0):v=null,c.d.C(z,v))},Ye.prefetchDNS=function(z){typeof z=="string"&&c.d.D(z)},Ye.preinit=function(z,v){if(typeof z=="string"&&v&&typeof v.as=="string"){var N=v.as,U=H(N,v.crossOrigin),G=typeof v.integrity=="string"?v.integrity:void 0,X=typeof v.fetchPriority=="string"?v.fetchPriority:void 0;N==="style"?c.d.S(z,typeof v.precedence=="string"?v.precedence:void 0,{crossOrigin:U,integrity:G,fetchPriority:X}):N==="script"&&c.d.X(z,{crossOrigin:U,integrity:G,fetchPriority:X,nonce:typeof v.nonce=="string"?v.nonce:void 0})}},Ye.preinitModule=function(z,v){if(typeof z=="string")if(typeof v=="object"&&v!==null){if(v.as==null||v.as==="script"){var N=H(v.as,v.crossOrigin);c.d.M(z,{crossOrigin:N,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0})}}else v==null&&c.d.M(z)},Ye.preload=function(z,v){if(typeof z=="string"&&typeof v=="object"&&v!==null&&typeof v.as=="string"){var N=v.as,U=H(N,v.crossOrigin);c.d.L(z,N,{crossOrigin:U,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,type:typeof v.type=="string"?v.type:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0,referrerPolicy:typeof v.referrerPolicy=="string"?v.referrerPolicy:void 0,imageSrcSet:typeof v.imageSrcSet=="string"?v.imageSrcSet:void 0,imageSizes:typeof v.imageSizes=="string"?v.imageSizes:void 0,media:typeof v.media=="string"?v.media:void 0})}},Ye.preloadModule=function(z,v){if(typeof z=="string")if(v){var N=H(v.as,v.crossOrigin);c.d.m(z,{as:typeof v.as=="string"&&v.as!=="script"?v.as:void 0,crossOrigin:N,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0})}else c.d.m(z)},Ye.requestFormReset=function(z){c.d.r(z)},Ye.unstable_batchedUpdates=function(z,v){return z(v)},Ye.useFormState=function(z,v,N){return q.H.useFormState(z,v,N)},Ye.useFormStatus=function(){return q.H.useHostTransitionStatus()},Ye.version="19.3.1",Ye}var _p;function Vp(){if(_p)return Qc.exports;_p=1;function l(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l)}catch(d){console.error(d)}}return l(),Qc.exports=Yv(),Qc.exports}var xp;function Iv(){if(xp)return xs;xp=1;var l=Uv(),d=lf(),f=Vp();function c(n){var e="https://react.dev/errors/"+n;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function S(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function O(n){for(var e=n,t=e;t&&!t.alternate;)e=t,(e.flags&4098)!==0&&(n=e.return),t=e.return;for(;e.return;)e=e.return;return e.tag===3?n:null}function C(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function R(n){if(n.tag===31){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function q(n){if(O(n)!==n)throw Error(c(188))}function H(n){var e=n.alternate;if(!e){if(e=O(n),e===null)throw Error(c(188));return e!==n?null:n}for(var t=n,a=e;;){var i=t.return;if(i===null)break;var r=i.alternate;if(r===null){if(a=i.return,a!==null){t=a;continue}break}if(i.child===r.child){for(r=i.child;r;){if(r===t)return q(i),n;if(r===a)return q(i),e;r=r.sibling}throw Error(c(188))}if(t.return!==a.return)t=i,a=r;else{for(var s=!1,o=i.child;o;){if(o===t){s=!0,t=i,a=r;break}if(o===a){s=!0,a=i,t=r;break}o=o.sibling}if(!s){for(o=r.child;o;){if(o===t){s=!0,t=r,a=i;break}if(o===a){s=!0,a=r,t=i;break}o=o.sibling}if(!s)throw Error(c(189))}}if(t.alternate!==a)throw Error(c(190))}if(t.tag!==3)throw Error(c(188));return t.stateNode.current===t?n:e}function z(n){var e=n.tag;if(e===5||e===26||e===27||e===6)return n;for(n=n.child;n!==null;){if(e=z(n),e!==null)return e;n=n.sibling}return null}function v(n,e,t,a,i,r){for(;n!==null;){if((n.tag===5||n.tag===27||n.tag===6)&&t(n,a,i,r)||(n.tag!==22||n.memoizedState===null)&&(e||n.tag!==5&&n.tag!==27)&&v(n.child,e,t,a,i,r))return!0;n=n.sibling}return!1}function N(n){for(n=n.return;n!==null;){if(n.tag===3||n.tag===5||n.tag===27)return n;n=n.return}return null}function U(n){var e=!1;for(n=n.return;n!==null&&(n.tag===4&&(e=!0),!(n.tag===3||n.tag===5||n.tag===27));)n=n.return;return e}function G(n){var e=[null,null],t=N(n);return t===null||X(e,n,t.child,{foundSelf:!1}),e}function X(n,e,t,a){for(;t!==null;){if(t===e)a.foundSelf=!0;else if(t.tag===5||t.tag===27||t.tag===6){if(a.foundSelf)return n[1]=t,!0;n[0]=t}else if((t.tag!==22||t.memoizedState===null)&&X(n,e,t.child,a))return!0;t=t.sibling}return!1}function nn(n){switch(n.tag){case 5:case 27:case 6:return n.stateNode;case 3:return n.stateNode.containerInfo;default:throw Error(c(559))}}var gn=null,mn=null;function hn(n,e,t){return n===t?!0:n===e?(gn=n,!0):!1}function Nn(n,e,t){return n===t?(mn=n,!1):n===e?(mn!==null&&(gn=n),!0):!1}function Yn(n){if(n===null)return null;do n=n===null?null:n.return;while(n&&n.tag!==5&&n.tag!==27&&n.tag!==3);return n||null}function qn(n,e,t){for(var a=0,i=n;i;i=t(i))a++;i=0;for(var r=e;r;r=t(r))i++;for(;0<a-i;)n=t(n),a--;for(;0<i-a;)e=t(e),i--;for(;a--;){if(n===e||e!==null&&n===e.alternate)return n;n=t(n),e=t(e)}return null}var ln=Object.assign,vn=Symbol.for("react.element"),kn=Symbol.for("react.transitional.element"),_n=Symbol.for("react.portal"),Jn=Symbol.for("react.fragment"),oe=Symbol.for("react.strict_mode"),Ie=Symbol.for("react.profiler"),Ne=Symbol.for("react.consumer"),ue=Symbol.for("react.context"),Y=Symbol.for("react.forward_ref"),un=Symbol.for("react.suspense"),P=Symbol.for("react.suspense_list"),Mn=Symbol.for("react.memo"),xn=Symbol.for("react.lazy"),le=Symbol.for("react.activity"),ge=Symbol.for("react.legacy_hidden"),lt=Symbol.for("react.memo_cache_sentinel"),g=Symbol.for("react.view_transition"),j=Symbol.for("react.recoverable"),sn=Symbol.iterator;function F(n){return n===null||typeof n!="object"?null:(n=sn&&n[sn]||n["@@iterator"],typeof n=="function"?n:null)}var cn=Symbol.for("react.client.reference");function Ln(n){if(n==null)return null;if(typeof n=="function")return n.$$typeof===cn?null:n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case Jn:return"Fragment";case Ie:return"Profiler";case oe:return"StrictMode";case un:return"Suspense";case P:return"SuspenseList";case le:return"Activity";case g:return"ViewTransition"}if(typeof n=="object")switch(n.$$typeof){case _n:return"Portal";case ue:return n.displayName||"Context";case Ne:return(n._context.displayName||"Context")+".Consumer";case Y:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case Mn:return e=n.displayName||null,e!==null?e:Ln(n.type)||"Memo";case xn:e=n._payload,n=n._init;try{return Ln(n(e))}catch{}}return null}var On=Array.isArray,en=d.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,fn=f.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Fe={pending:!1,data:null,method:null,action:null},$a=[],va=-1;function gt(n){return{current:n}}function ke(n){0>va||(n.current=$a[va],$a[va]=null,va--)}function $n(n,e){va++,$a[va]=n.current,n.current=e}var vt=gt(null),ba=gt(null),qt=gt(null),Ni=gt(null);function ni(n,e){switch($n(qt,e),$n(ba,n),$n(vt,null),e.nodeType){case 9:case 11:n=(n=e.documentElement)&&(n=n.namespaceURI)?Sm(n):0;break;default:if(n=e.tagName,e=e.namespaceURI)e=Sm(e),n=Em(e,n);else switch(n){case"svg":n=1;break;case"math":n=2;break;default:n=0}}ke(vt),$n(vt,n)}function We(){ke(vt),ke(ba),ke(qt)}function ki(n){var e=n.memoizedState;e!==null&&(mr._currentValue=e.memoizedState,$n(Ni,n)),e=vt.current;var t=Em(e,n.type);e!==t&&($n(ba,n),$n(vt,t))}function Ot(n){ba.current===n&&(ke(vt),ke(ba)),Ni.current===n&&(ke(Ni),mr._currentValue=Fe)}var ya,xr;function Bt(n){if(ya===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);ya=e&&e[1]||"",xr=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ya+n+xr}var Sr=!1;function Er(n,e){if(!n||Sr)return"";Sr=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(e){var M=function(){throw Error()};if(Object.defineProperty(M.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(M,[])}catch(V){var y=V}Reflect.construct(n,[],M)}else{try{M.call()}catch(V){y=V}M=!1;try{var E=Object.getOwnPropertyDescriptor(n.prototype,"props");Object.defineProperty(n.prototype,"props",{configurable:!0,set:function(){throw Error()}}),M=!0,new n}finally{M&&(E!==void 0?Object.defineProperty(n.prototype,"props",E):delete n.prototype.props)}}}else{try{throw Error()}catch(V){y=V}(M=n())&&typeof M.catch=="function"&&M.catch(function(){})}}catch(V){if(V&&y&&typeof V.stack=="string")return[V.stack,y.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var r=a.DetermineComponentFrameRoot(),s=r[0],o=r[1];if(s&&o){var h=s.split(`
`),_=o.split(`
`);for(i=a=0;a<h.length&&!h[a].includes("DetermineComponentFrameRoot");)a++;for(;i<_.length&&!_[i].includes("DetermineComponentFrameRoot");)i++;if(a===h.length||i===_.length)for(a=h.length-1,i=_.length-1;1<=a&&0<=i&&h[a]!==_[i];)i--;for(;1<=a&&0<=i;a--,i--)if(h[a]!==_[i]){if(a!==1||i!==1)do if(a--,i--,0>i||h[a]!==_[i]){var T=`
`+h[a].replace(" at new "," at ");return n.displayName&&T.includes("<anonymous>")&&(T=T.replace("<anonymous>",n.displayName)),T}while(1<=a&&0<=i);break}}}finally{Sr=!1,Error.prepareStackTrace=t}return(t=n?n.displayName||n.name:"")?Bt(t):""}function go(n,e){switch(n.tag){case 26:case 27:case 5:return Bt(n.type);case 16:return Bt("Lazy");case 13:return n.child!==e&&e!==null?Bt("Suspense Fallback"):Bt("Suspense");case 19:return Bt("SuspenseList");case 0:case 15:return Er(n.type,!1);case 11:return Er(n.type.render,!1);case 1:return Er(n.type,!0);case 31:return Bt("Activity");case 30:return Bt("ViewTransition");default:return""}}function Os(n){try{var e="",t=null;do e+=go(n,t),t=n,n=n.return;while(n);return e}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var Oi=Object.prototype.hasOwnProperty,Tr=l.unstable_scheduleCallback,Nr=l.unstable_cancelCallback,vo=l.unstable_shouldYield,kr=l.unstable_requestPaint,Ve=l.unstable_now,As=l.unstable_getCurrentPriorityLevel,Ms=l.unstable_ImmediatePriority,Or=l.unstable_UserBlockingPriority,At=l.unstable_NormalPriority,m=l.unstable_LowPriority,L=l.unstable_IdlePriority,K=l.log,bn=l.unstable_setDisableYieldValue,te=null,Bn=null;function W(n){if(typeof K=="function"&&bn(n),Bn&&typeof Bn.setStrictMode=="function")try{Bn.setStrictMode(te,n)}catch{}}var I=Math.clz32?Math.clz32:he,pn=Math.log,ye=Math.LN2;function he(n){return n>>>=0,n===0?32:31-(pn(n)/ye|0)|0}var Ht=256,wa=262144,_a=4194304;function Wt(n){var e=n&42;if(e!==0)return e;switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return n&-n;case 262144:case 524288:case 1048576:case 2097152:return n&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return n&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return n}}function xa(n,e,t){var a=n.pendingLanes;if(a===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes;n=n.warmLanes;var o=a&134217727;return o!==0?(a=o&~r,a!==0?i=Wt(a):(s&=o,s!==0?i=Wt(s):t||(t=o&~n,t!==0&&(i=Wt(t))))):(o=a&~r,o!==0?i=Wt(o):s!==0?i=Wt(s):t||(t=a&~n,t!==0&&(i=Wt(t)))),i===0?0:e!==0&&e!==i&&(e&r)===0&&(r=i&-i,t=e&-e,r>=t||r===32&&(t&4194048)!==0)?e:i}function ei(n,e){return(n.pendingLanes&~(n.suspendedLanes&~n.pingedLanes)&e)===0}function Cs(n,e){(e&8)!==0&&(e|=e&32);var t=n.entangledLanes;if(t!==0)for(n=n.entanglements,t&=e;0<t;){var a=31-I(t),i=1<<a;e|=n[a],t&=~i}return e}function bo(n,e){switch(n){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ar(){var n=_a;return _a<<=1,(_a&62914560)===0&&(_a=4194304),n}function Sa(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function ti(n,e){n.pendingLanes|=e,e!==268435456&&(n.suspendedLanes=0,n.pingedLanes=0,n.warmLanes=0)}function yo(n,e,t,a,i,r){var s=n.pendingLanes;n.pendingLanes=t,n.suspendedLanes=0,n.pingedLanes=0,n.warmLanes=0,n.expiredLanes&=t,n.entangledLanes&=t,n.errorRecoveryDisabledLanes&=t,n.shellSuspendCounter=0;var o=n.entanglements,h=n.expirationTimes,_=n.hiddenUpdates;for(t=s&~t;0<t;){var T=31-I(t),M=1<<T;o[T]=0,h[T]=-1;var y=_[T];if(y!==null)for(_[T]=null,T=0;T<y.length;T++){var E=y[T];E!==null&&(E.lane&=-536870913)}t&=~M}a!==0&&Ls(n,a,0),r!==0&&i===0&&n.tag!==0&&(n.suspendedLanes|=r&~(s&~e))}function Ls(n,e,t){n.pendingLanes|=e,n.suspendedLanes&=~e;var a=31-I(e);n.entangledLanes|=e,n.entanglements[a]=n.entanglements[a]|1073741824|t&261930}function Mt(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var a=31-I(t),i=1<<a;i&e|n[a]&e&&(n[a]|=e),t&=~i}}function Mr(n,e){var t=e&-e;return t=(t&42)!==0?1:Ai(t),(t&(n.suspendedLanes|e))!==0?0:t}function Ai(n){switch(n){case 2:n=1;break;case 8:n=4;break;case 32:n=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:n=128;break;case 268435456:n=134217728;break;default:n=0}return n}function Cr(n){return n&=-n,2<n?8<n?(n&134217727)!==0?32:268435456:8:2}function Rs(){var n=fn.p;return n!==0?n:(n=window.event,n===void 0?32:lp(n.type))}function js(n,e){var t=fn.p;try{return fn.p=n,e()}finally{fn.p=t}}var $e=Math.random().toString(36).slice(2),Oe="__reactFiber$"+$e,D="__reactProps$"+$e,an="__reactContainer$"+$e,Cn="__reactEvents$"+$e,ne="__reactListeners$"+$e,ve="__reactHandles$"+$e,nt="__reactResources$"+$e,et="__reactMarker$"+$e,$t="__reactLoad$"+$e;function Me(n){delete n[Oe],delete n[D],delete n[ne],delete n[ve]}function Ce(n){var e;if(e=n[Oe])return e;for(var t=n.parentNode;t;){if(e=t[an]||t[Oe]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=Gm(n);n!==null;){if(t=n[Oe])return t;n=Gm(n)}return e}n=t,t=n.parentNode}return null}function na(n){if(n=n[Oe]||n[an]){var e=n.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return n}return null}function Ea(n){var e=n.tag;if(e===5||e===26||e===27||e===6)return n.stateNode;throw Error(c(33))}function ea(n){var e=n[nt];return e||(e=n[nt]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function we(n){n[et]=!0}function zs(n){n[$t]=void 0}var Ds=new Set,qs={};function bt(n,e){ta(n,e),ta(n+"Capture",e)}function ta(n,e){for(qs[n]=e,n=0;n<e.length;n++)Ds.add(e[n])}var yt=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Bs={},Mi={};function wn(n){return Oi.call(Mi,n)?!0:Oi.call(Bs,n)?!1:yt.test(n)?Mi[n]=!0:(Bs[n]=!0,!1)}var Hn=!1;function _e(){var n=Hn;return Hn=!1,n}function In(n,e,t){if(wn(e))if(t===null)n.removeAttribute(e);else{switch(typeof t){case"undefined":case"function":case"symbol":n.removeAttribute(e);return;case"boolean":var a=e.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){n.removeAttribute(e);return}}n.setAttribute(e,t)}}function aa(n,e,t){if(t===null)n.removeAttribute(e);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":n.removeAttribute(e);return}n.setAttribute(e,t)}}function ze(n,e,t,a){if(a===null)n.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":n.removeAttribute(t);return}n.setAttributeNS(e,t,a)}}function De(n){switch(typeof n){case"bigint":case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Ci(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Q(n,e,t){var a=Object.getOwnPropertyDescriptor(n.constructor.prototype,e);if(!n.hasOwnProperty(e)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var i=a.get,r=a.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return i.call(this)},set:function(s){t=""+s,r.call(this,s)}}),Object.defineProperty(n,e,{enumerable:a.enumerable}),{getValue:function(){return t},setValue:function(s){t=""+s},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function rn(n){if(!n._valueTracker){var e=Ci(n)?"checked":"value";n._valueTracker=Q(n,e,""+n[e])}}function Sn(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),a="";return n&&(a=Ci(n)?n.checked?"true":"false":n.value),n=a,n!==t?(e.setValue(n),!0):!1}var Vn=/[\n"\\]/g;function Zn(n){return n.replace(Vn,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function ot(n,e,t,a,i,r,s,o){n.name="",s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?n.type=s:n.removeAttribute("type"),e!=null?s==="number"?(e===0&&n.value===""||n.value!=e)&&(n.value=""+De(e)):n.value!==""+De(e)&&(n.value=""+De(e)):s!=="submit"&&s!=="reset"||n.removeAttribute("value"),e!=null?s==="number"&&n.value==e?Lr(n,De(n.value)):Lr(n,De(e)):t!=null?Lr(n,De(t)):a!=null&&n.removeAttribute("value"),i==null&&r!=null&&(n.defaultChecked=!!r),i!=null&&(n.checked=i&&typeof i!="function"&&typeof i!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?n.name=""+De(o):n.removeAttribute("name")}function Hs(n,e,t,a,i,r,s,o){if(r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(n.type=r),e!=null||t!=null){if(!(r!=="submit"&&r!=="reset"||e!=null)){rn(n);return}t=t!=null?""+De(t):"",e=e!=null?""+De(e):t,o||e===n.value||(n.value=e),n.defaultValue=e}a=a??i,a=typeof a!="function"&&typeof a!="symbol"&&!!a,n.checked=o?n.checked:!!a,n.defaultChecked=!!a,s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(n.name=s),rn(n)}function Lr(n,e){n.defaultValue!==""+e&&(n.defaultValue=""+e)}function Li(n,e,t,a){if(n=n.options,e){e={};for(var i=0;i<t.length;i++)e["$"+t[i]]=!0;for(t=0;t<n.length;t++)i=e.hasOwnProperty("$"+n[t].value),n[t].selected!==i&&(n[t].selected=i),i&&a&&(n[t].defaultSelected=!0)}else{for(t=""+De(t),e=null,i=0;i<n.length;i++){if(n[i].value===t){n[i].selected=!0,a&&(n[i].defaultSelected=!0);return}e!==null||n[i].disabled||(e=n[i])}e!==null&&(e.selected=!0)}}function hf(n,e,t){if(e!=null&&(e=""+De(e),e!==n.value&&(n.value=e),t==null)){n.defaultValue!==e&&(n.defaultValue=e);return}n.defaultValue=t!=null?""+De(t):""}function mf(n,e,t,a){if(e==null){if(a!=null){if(t!=null)throw Error(c(92));if(On(a)){if(1<a.length)throw Error(c(93));a=a[0]}t=a}t==null&&(t=""),e=t}t=De(e),n.defaultValue=t,a=n.textContent,a===t&&a!==""&&a!==null&&(n.value=a),rn(n)}function Ri(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var rg=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function pf(n,e,t){var a=e.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?a?n.setProperty(e,""):e==="float"?n.cssFloat="":n[e]="":a?n.setProperty(e,t):typeof t!="number"||t===0||rg.has(e)?e==="float"?n.cssFloat=t:n[e]=(""+t).trim():n[e]=t+"px"}function gf(n,e,t){if(e!=null&&typeof e!="object")throw Error(c(62));if(n=n.style,t!=null){for(var a in t)!t.hasOwnProperty(a)||e!=null&&e.hasOwnProperty(a)||(a.indexOf("--")===0?n.setProperty(a,""):a==="float"?n.cssFloat="":n[a]="",Hn=!0);for(var i in e)a=e[i],e.hasOwnProperty(i)&&t[i]!==a&&(pf(n,i,a),Hn=!0)}else for(var r in e)e.hasOwnProperty(r)&&pf(n,r,e[r])}function wo(n){if(n.indexOf("-")===-1)return!1;switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var sg=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),lg=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Us(n){return lg.test(""+n)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":n}function Ut(){}var _o=null;function xo(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var ji=null,zi=null;function vf(n){var e=na(n);if(e&&(n=e.stateNode)){var t=n[D]||null;n:switch(n=e.stateNode,e.type){case"input":if(ot(n,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+Zn(""+e)+'"][type="radio"]'),e=0;e<t.length;e++){var a=t[e];if(a!==n&&a.form===n.form){var i=a[D]||null;if(!i)throw Error(c(90));ot(a,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(e=0;e<t.length;e++)a=t[e],a.form===n.form&&Sn(a)}break n;case"textarea":hf(n,t.value,t.defaultValue);break n;case"select":e=t.value,e!=null&&Li(n,!!t.multiple,e,!1)}}}var So=!1;function bf(n,e,t){if(So)return n(e,t);So=!0;try{var a=n(e);return a}finally{if(So=!1,(ji!==null||zi!==null)&&(Ul(),ji&&(e=ji,n=zi,zi=ji=null,vf(e),n)))for(e=0;e<n.length;e++)vf(n[e])}}function Rr(n,e){var t=n.stateNode;if(t===null)return null;var a=t[D]||null;if(a===null)return null;t=a[e];n:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(n=n.type,a=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!a;break n;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(c(231,e,typeof t));return t}var ia=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Eo=!1;if(ia)try{var jr={};Object.defineProperty(jr,"passive",{get:function(){Eo=!0}}),window.addEventListener("test",jr,jr),window.removeEventListener("test",jr,jr)}catch{Eo=!1}var Ta=null,To=null,Gs=null;function yf(){if(Gs)return Gs;var n,e=To,t=e.length,a,i="value"in Ta?Ta.value:Ta.textContent,r=i.length;for(n=0;n<t&&e[n]===i[n];n++);var s=t-n;for(a=1;a<=s&&e[t-a]===i[r-a];a++);return Gs=i.slice(n,1<a?1-a:void 0)}function Ys(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function Is(){return!0}function wf(){return!1}function Qe(n){function e(t,a,i,r,s){this._reactName=t,this._targetInst=i,this.type=a,this.nativeEvent=r,this.target=s,this.currentTarget=null;for(var o in n)n.hasOwnProperty(o)&&(t=n[o],this[o]=t?t(r):r[o]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?Is:wf,this.isPropagationStopped=wf,this}return ln(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Is)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Is)},persist:function(){},isPersistent:Is}),e}var Na={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Vs=Qe(Na),zr=ln({},Na,{view:0,detail:0}),og=Qe(zr),No,ko,Dr,Ks=ln({},zr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ao,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Dr&&(Dr&&n.type==="mousemove"?(No=n.screenX-Dr.screenX,ko=n.screenY-Dr.screenY):ko=No=0,Dr=n),No)},movementY:function(n){return"movementY"in n?n.movementY:ko}}),_f=Qe(Ks),ug=ln({},Ks,{dataTransfer:0}),cg=Qe(ug),fg=ln({},zr,{relatedTarget:0}),Oo=Qe(fg),dg=ln({},Na,{animationName:0,elapsedTime:0,pseudoElement:0}),hg=Qe(dg),mg=ln({},Na,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),pg=Qe(mg),gg=ln({},Na,{data:0}),xf=Qe(gg),vg={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},bg={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},yg={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function wg(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=yg[n])?!!e[n]:!1}function Ao(){return wg}var _g=ln({},zr,{key:function(n){if(n.key){var e=vg[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=Ys(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?bg[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ao,charCode:function(n){return n.type==="keypress"?Ys(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Ys(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),xg=Qe(_g),Sg=ln({},Ks,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Sf=Qe(Sg),Eg=ln({},Na,{submitter:0}),Tg=Qe(Eg),Ng=ln({},zr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ao}),kg=Qe(Ng),Og=ln({},Na,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ag=Qe(Og),Mg=ln({},Ks,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),Cg=Qe(Mg),Lg=ln({},Na,{newState:0,oldState:0,source:0}),Rg=Qe(Lg),jg=[9,13,27,32],Mo=ia&&"CompositionEvent"in window,qr=null;ia&&"documentMode"in document&&(qr=document.documentMode);var zg=ia&&"TextEvent"in window&&!qr,Ef=ia&&(!Mo||qr&&8<qr&&11>=qr),Tf=" ",Nf=!1;function kf(n,e){switch(n){case"keyup":return jg.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Of(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Di=!1;function Dg(n,e){switch(n){case"compositionend":return Of(e);case"keypress":return e.which!==32?null:(Nf=!0,Tf);case"textInput":return n=e.data,n===Tf&&Nf?null:n;default:return null}}function qg(n,e){if(Di)return n==="compositionend"||!Mo&&kf(n,e)?(n=yf(),Gs=To=Ta=null,Di=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Ef&&e.locale!=="ko"?null:e.data;default:return null}}var Bg={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Af(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!Bg[n.type]:e==="textarea"}function Mf(n,e,t,a){ji?zi?zi.push(a):zi=[a]:ji=a,e=Ql(e,"onChange"),0<e.length&&(t=new Vs("onChange","change",null,t,a),n.push({event:t,listeners:e}))}var Br=null,Hr=null;function Hg(n){vm(n,0)}function Qs(n){var e=Ea(n);if(Sn(e))return n}function Cf(n,e){if(n==="change")return e}var Lf=!1;if(ia){var Co;if(ia){var Lo="oninput"in document;if(!Lo){var Rf=document.createElement("div");Rf.setAttribute("oninput","return;"),Lo=typeof Rf.oninput=="function"}Co=Lo}else Co=!1;Lf=Co&&(!document.documentMode||9<document.documentMode)}function jf(){Br&&(Br.detachEvent("onpropertychange",zf),Hr=Br=null)}function zf(n){if(n.propertyName==="value"&&Qs(Hr)){var e=[];Mf(e,Hr,n,xo(n)),bf(Hg,e)}}function Ug(n,e,t){n==="focusin"?(jf(),Br=e,Hr=t,Br.attachEvent("onpropertychange",zf)):n==="focusout"&&jf()}function Gg(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Qs(Hr)}function Yg(n,e){if(n==="click")return Qs(e)}function Ig(n,e){if(n==="input"||n==="change")return Qs(e)}function Vg(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var ut=typeof Object.is=="function"?Object.is:Vg;function Ur(n,e){if(ut(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),a=Object.keys(e);if(t.length!==a.length)return!1;for(a=0;a<t.length;a++){var i=t[a];if(!Oi.call(e,i)||!ut(n[i],e[i]))return!1}return!0}function Ro(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Df(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function qf(n,e){var t=Df(n);n=0;for(var a;t;){if(t.nodeType===3){if(a=n+t.textContent.length,n<=e&&a>=e)return{node:t,offset:e-n};n=a}n:{for(;t;){if(t.nextSibling){t=t.nextSibling;break n}t=t.parentNode}t=void 0}t=Df(t)}}function Bf(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?Bf(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function Hf(n){n=n!=null&&n.ownerDocument!=null&&n.ownerDocument.defaultView!=null?n.ownerDocument.defaultView:window;for(var e=Ro(n.document);e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=Ro(n.document)}return e}function jo(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}var Kg=ia&&"documentMode"in document&&11>=document.documentMode,qi=null,zo=null,Gr=null,Do=!1;function Uf(n,e,t){var a=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Do||qi==null||qi!==Ro(a)||(a=qi,"selectionStart"in a&&jo(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Gr&&Ur(Gr,a)||(Gr=a,a=Ql(zo,"onSelect"),0<a.length&&(e=new Vs("onSelect","select",null,e,t),n.push({event:e,listeners:a}),e.target=qi)))}function ai(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var Bi={animationend:ai("Animation","AnimationEnd"),animationiteration:ai("Animation","AnimationIteration"),animationstart:ai("Animation","AnimationStart"),transitionrun:ai("Transition","TransitionRun"),transitionstart:ai("Transition","TransitionStart"),transitioncancel:ai("Transition","TransitionCancel"),transitionend:ai("Transition","TransitionEnd")},qo={},Gf={};ia&&(Gf=document.createElement("div").style,"AnimationEvent"in window||(delete Bi.animationend.animation,delete Bi.animationiteration.animation,delete Bi.animationstart.animation),"TransitionEvent"in window||delete Bi.transitionend.transition);function ii(n){if(qo[n])return qo[n];if(!Bi[n])return n;var e=Bi[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in Gf)return qo[n]=e[t];return n}var Yf=ii("animationend"),If=ii("animationiteration"),Vf=ii("animationstart"),Qg=ii("transitionrun"),Xg=ii("transitionstart"),Jg=ii("transitioncancel"),Kf=ii("transitionend"),Qf=new Map,Bo="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Bo.push("scrollEnd");function Ct(n,e){Qf.set(n,e),bt(e,[n])}var Zg=0;function ra(n,e){if(n.name!=null&&n.name!=="auto")return n.name;if(e.autoName!==null)return e.autoName;n=zt.identifierPrefix;var t=Zg++;return n="_"+n+"t_"+t.toString(32)+"_",e.autoName=n}function Xf(n){if(n==null||typeof n=="string")return n;var e=null,t=ir;if(t!==null)for(var a=0;a<t.length;a++){var i=n[t[a]];if(i!=null){if(i==="none")return"none";e=e==null?i:e+(" "+i)}}return e??n.default}function sa(n,e){return n=Xf(n),e=Xf(e),e==null?n==="auto"?null:n:e==="auto"?null:e}var Xs=typeof reportError=="function"?reportError:function(n){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof n=="object"&&n!==null&&typeof n.message=="string"?String(n.message):String(n),error:n});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",n);return}console.error(n)},wt=[],Hi=0,Ho=0;function Js(){for(var n=Hi,e=Ho=Hi=0;e<n;){var t=wt[e];wt[e++]=null;var a=wt[e];wt[e++]=null;var i=wt[e];wt[e++]=null;var r=wt[e];if(wt[e++]=null,a!==null&&i!==null){var s=a.pending;s===null?i.next=i:(i.next=s.next,s.next=i),a.pending=i}r!==0&&Jf(t,i,r)}}function Zs(n,e,t,a){wt[Hi++]=n,wt[Hi++]=e,wt[Hi++]=t,wt[Hi++]=a,Ho|=a,n.lanes|=a,n=n.alternate,n!==null&&(n.lanes|=a)}function Uo(n,e,t,a){return Zs(n,e,t,a),Ps(n)}function ri(n,e){return Zs(n,null,null,e),Ps(n)}function Jf(n,e,t){n.lanes|=t;var a=n.alternate;a!==null&&(a.lanes|=t);for(var i=!1,r=n.return;r!==null;)r.childLanes|=t,a=r.alternate,a!==null&&(a.childLanes|=t),r.tag===22&&(n=r.stateNode,n===null||n._visibility&1||(i=!0)),n=r,r=r.return;return n.tag===3?(r=n.stateNode,i&&e!==null&&(i=31-I(t),n=r.hiddenUpdates,a=n[i],a===null?n[i]=[e]:a.push(e),e.lane=t|536870912),r):null}function Ps(n){if(50<us)throw us=0,Hl=null,Error(c(185));for(var e=n.return;e!==null;)n=e,e=n.return;return n.tag===3?n.stateNode:null}var Ui={};function Pg(n,e,t,a){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function tt(n,e,t,a){return new Pg(n,e,t,a)}function Go(n){return n=n.prototype,!(!n||!n.isReactComponent)}function la(n,e){var t=n.alternate;return t===null?(t=tt(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&1206910976,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t.refCleanup=n.refCleanup,t}function Zf(n,e){n.flags&=1206910978;var t=n.alternate;return t===null?(n.childLanes=0,n.lanes=e,n.child=null,n.subtreeFlags=0,n.memoizedProps=null,n.memoizedState=null,n.updateQueue=null,n.dependencies=null,n.stateNode=null):(n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.subtreeFlags=0,n.deletions=null,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,n.type=t.type,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n}function Fs(n,e,t,a,i,r){var s=0;if(a=n,typeof a=="function")Go(a)&&(s=1);else if(typeof a=="string")s=Ev(n,t,vt.current)?26:n==="html"||n==="head"||n==="body"?27:5;else n:switch(a){case le:return n=tt(31,t,e,i),n.elementType=le,n.lanes=r,n;case Jn:return si(t.children,i,r,e);case oe:s=8,i|=24;break;case Ie:return n=tt(12,t,e,i|2),n.elementType=Ie,n.lanes=r,n;case un:return n=tt(13,t,e,i),n.elementType=un,n.lanes=r,n;case P:return n=tt(19,t,e,i),n.elementType=P,n.lanes=r,n;case ge:case g:return n=i|32,n=tt(30,t,e,n),n.elementType=g,n.lanes=r,n.stateNode={autoName:null,paired:null,clones:null,ref:null},n;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case ue:s=10;break n;case Ne:s=9;break n;case Y:s=11;break n;case Mn:s=14;break n;case xn:s=16,a=null;break n}s=29,t=Error(c(130,n===null?"null":typeof n,"")),a=null}return e=tt(s,t,e,i),e.elementType=n,e.type=a,e.lanes=r,e}function si(n,e,t,a){return n=tt(7,n,a,e),n.lanes=t,n}function Yo(n,e,t){return n=tt(6,n,null,e),n.lanes=t,n}function Pf(n){var e=tt(18,null,null,0);return e.stateNode=n,e}function Io(n,e,t){return e=tt(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}var Ff=new WeakMap;function _t(n,e){if(typeof n=="object"&&n!==null){var t=Ff.get(n);return t!==void 0?t:(e={value:n,source:e,stack:Os(e)},Ff.set(n,e),e)}return{value:n,source:e,stack:Os(e)}}var Gi=[],Yi=0,Ws=null,Yr=0,xt=[],St=0,ka=null,Gt=1,Yt="";function oa(n,e){Gi[Yi++]=Yr,Gi[Yi++]=Ws,Ws=n,Yr=e}function Wf(n,e,t){xt[St++]=Gt,xt[St++]=Yt,xt[St++]=ka,ka=n;var a=Gt;n=Yt;var i=32-I(a)-1;a&=~(1<<i),t+=1;var r=32-I(e)+i;if(30<r){var s=i-i%5;r=(a&(1<<s)-1).toString(32),a>>=s,i-=s,Gt=1<<32-I(e)+i|t<<i|a,Yt=r+n}else Gt=1<<r|t<<i|a,Yt=n}function $s(n){n.return!==null&&(oa(n,1),Wf(n,1,0))}function Vo(n){for(;n===Ws;)Ws=Gi[--Yi],Gi[Yi]=null,Yr=Gi[--Yi],Gi[Yi]=null;for(;n===ka;)ka=xt[--St],xt[St]=null,Yt=xt[--St],xt[St]=null,Gt=xt[--St],xt[St]=null}function $f(n,e){xt[St++]=Gt,xt[St++]=Yt,xt[St++]=ka,Gt=e.id,Yt=e.overflow,ka=n}var Le=null,re=null,An=!1,Oa=null,Et=!1,Ko=Error(c(519));function Aa(n){var e=Error(c(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ir(_t(e,n)),Ko}function nd(n){var e=n.stateNode,t=n.type,a=n.memoizedProps;switch(e[Oe]=n,e[D]=a,t){case"dialog":jn("cancel",e),jn("close",e);break;case"iframe":case"object":case"embed":jn("load",e);break;case"video":case"audio":for(t=0;t<fs.length;t++)jn(fs[t],e);break;case"source":jn("error",e);break;case"img":case"image":case"link":jn("error",e),jn("load",e);break;case"details":jn("toggle",e);break;case"input":jn("invalid",e),Hs(e,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":jn("invalid",e);break;case"textarea":jn("invalid",e),mf(e,a.value,a.defaultValue,a.children)}t=a.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||e.textContent===""+t||a.suppressHydrationWarning===!0||_m(e.textContent,t)?(a.popover!=null&&(jn("beforetoggle",e),jn("toggle",e)),a.onScroll!=null&&jn("scroll",e),a.onScrollEnd!=null&&jn("scrollend",e),a.onClick!=null&&(e.onclick=Ut),e=!0):e=!1,e||Aa(n,!0)}function nl(n){for(Le=n.return;Le;)switch(Le.tag){case 5:case 31:case 13:Et=!1;return;case 27:case 3:Et=!0;return;default:Le=Le.return}}function Ii(n){if(n!==Le)return!1;if(!An)return nl(n),An=!0,!1;var e=n.tag,t;if((t=e!==3&&e!==27)&&((t=e===5)&&(t=n.type,t=!(t!=="form"&&t!=="button")||_c(n.type,n.memoizedProps)),t=!t),t&&re&&Aa(n),nl(n),e===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(c(317));re=Um(n)}else if(e===31){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(c(317));re=Um(n)}else e===27?(e=re,Ka(n.type)?(n=Mc,Mc=null,re=n):re=e):re=Le?Nt(n.stateNode.nextSibling):null;return!0}function li(){re=Le=null,An=!1}function Qo(){var n=Oa;return n!==null&&(rt===null?rt=n:rt.push.apply(rt,n),Oa=null),n}function Ir(n){Oa===null?Oa=[n]:Oa.push(n)}var Xo=gt(null),oi=null,ua=null;function Ma(n,e,t){$n(Xo,e._currentValue),e._currentValue=t}function ca(n){n._currentValue=Xo.current,ke(Xo)}function el(n,e,t){for(;n!==null;){var a=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,a!==null&&(a.childLanes|=e)):a!==null&&(a.childLanes&e)!==e&&(a.childLanes|=e),n===t)break;n=n.return}}function Jo(n,e,t,a){var i=n.child;for(i!==null&&(i.return=n);i!==null;){var r=i.dependencies;if(r!==null){var s=i.child;r=r.firstContext;n:for(;r!==null;){var o=r;r=i;for(var h=0;h<e.length;h++)if(o.context===e[h]){r.lanes|=t,o=r.alternate,o!==null&&(o.lanes|=t),el(r.return,t,n),a||(s=null);break n}r=o.next}}else if(i.tag===18){if(s=i.return,s===null)throw Error(c(341));s.lanes|=t,r=s.alternate,r!==null&&(r.lanes|=t),el(s,t,n),s=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=t,s=i.alternate,s!==null&&(s.lanes|=t),el(i.return,t,n),s=i.child,s=s!==null?s.sibling:null):s=i.child;if(s!==null)s.return=i;else for(s=i;s!==null;){if(s===n){s=null;break}if(i=s.sibling,i!==null){i.return=s.return,s=i;break}s=s.return}i=s}}function ui(n,e,t,a){n=null;for(var i=e,r=!1;i!==null;){if(!r){if((i.flags&524288)!==0)r=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var s=i.alternate;if(s===null)throw Error(c(387));if(s=s.memoizedProps,s!==null){var o=i.type;ut(i.pendingProps.value,s.value)||(n!==null?n.push(o):n=[o])}}else if(i===Ni.current){if(s=i.alternate,s===null)throw Error(c(387));s.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(n!==null?n.push(mr):n=[mr])}i=i.return}return n!==null&&Jo(e,n,t,a),e.flags|=262144,n!==null}function tl(n){for(n=n.firstContext;n!==null;){if(!ut(n.context._currentValue,n.memoizedValue))return!0;n=n.next}return!1}function ci(n){oi=n,ua=null,n=n.dependencies,n!==null&&(n.firstContext=null)}function qe(n){return ed(oi,n)}function al(n,e){return oi===null&&ci(n),ed(n,e)}function ed(n,e){var t=e._currentValue;if(e={context:e,memoizedValue:t,next:null},ua===null){if(n===null)throw Error(c(308));ua=e,n.dependencies={lanes:0,firstContext:e},n.flags|=524288}else ua=ua.next=e;return t}var Fg=typeof AbortController<"u"?AbortController:function(){var n=[],e=this.signal={aborted:!1,addEventListener:function(t,a){n.push(a)}};this.abort=function(){e.aborted=!0,n.forEach(function(t){return t()})}},Wg=l.unstable_scheduleCallback,$g=l.unstable_NormalPriority,xe={$$typeof:ue,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Zo(){return{controller:new Fg,data:new Map,refCount:0}}function Vr(n){n.refCount--,n.refCount===0&&Wg($g,function(){n.controller.abort()})}function td(n,e){if((n.pendingLanes&4194048)!==0){var t=n.transitionTypes;for(t===null&&(t=n.transitionTypes=[]),n=0;n<e.length;n++){var a=e[n];t.indexOf(a)===-1&&t.push(a)}}}var Kr=null;function n1(n){var e=n.transitionTypes;return n.transitionTypes=null,e}var Qr=null,Po=0,fi=0,Vi=null;function e1(n,e){if(Qr===null){var t=Qr=[];Po=0,fi=dc(),Vi={status:"pending",value:void 0,then:function(a){t.push(a)}}}return Po++,e.then(ad,ad),e}function ad(){if(--Po===0&&(Kr=null,Qr!==null)){Vi!==null&&(Vi.status="fulfilled");var n=Qr;Qr=null,fi=0,Vi=null;for(var e=0;e<n.length;e++)(0,n[e])()}}function t1(n,e){var t=[],a={status:"pending",value:null,reason:null,then:function(i){t.push(i)}};return n.then(function(){a.status="fulfilled",a.value=e;for(var i=0;i<t.length;i++)(0,t[i])(e)},function(i){for(a.status="rejected",a.reason=i,i=0;i<t.length;i++)(0,t[i])(void 0)}),a}var id=en.S;en.S=function(n,e){if(Ph=Ve(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&e1(n,e),Kr!==null)for(var t=or;t!==null;)td(t,Kr),t=t.next;if(t=n.types,t!==null){for(var a=or;a!==null;)td(a,t),a=a.next;if(fi!==0){a=Kr,a===null&&(a=Kr=[]);for(var i=0;i<t.length;i++){var r=t[i];a.indexOf(r)===-1&&a.push(r)}}}id!==null&&id(n,e)};var di=gt(null);function Fo(){var n=di.current;return n!==null?n:ae.pooledCache}function il(n,e){e===null?$n(di,di.current):$n(di,e.pool)}function rd(){var n=Fo();return n===null?null:{parent:xe._currentValue,pool:n}}var Ki=Error(c(460)),Wo=Error(c(474)),rl=Error(c(542)),sl={then:function(){}};function sd(n){return n=n.status,n==="fulfilled"||n==="rejected"}function ld(n,e,t){switch(t=n[t],t===void 0?n.push(e):t!==e&&(e.then(Ut,Ut),e=t),e.status){case"fulfilled":return e.value;case"rejected":throw n=e.reason,ud(n),n===void 0&&!("reason"in e)?Error(c(600)):n;default:if(typeof e.status=="string")e.then(Ut,Ut);else{if(n=ae,n!==null&&100<n.shellSuspendCounter)throw Error(c(482));n=e,n.status="pending",n.then(function(a){if(e.status==="pending"){var i=e;i.status="fulfilled",i.value=a}},function(a){if(e.status==="pending"){var i=e;i.status="rejected",i.reason=a}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw n=e.reason,ud(n),n}throw mi=e,Ki}}function hi(n){try{var e=n._init;return e(n._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(mi=t,Ki):t}}var mi=null;function od(){if(mi===null)throw Error(c(459));var n=mi;return mi=null,n}function ud(n){if(n===Ki||n===rl)throw Error(c(483))}var Qi=null,Xr=0;function ll(n){var e=Xr;return Xr+=1,Qi===null&&(Qi=[]),ld(Qi,n,e)}function Ca(n,e){e=e.props.ref,n.ref=e!==void 0?e:null}function ol(n,e){throw e.$$typeof===vn?Error(c(525)):(n=Object.prototype.toString.call(e),Error(c(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)))}function cd(n){function e(w,p){if(n){var x=w.deletions;x===null?(w.deletions=[p],w.flags|=16):x.push(p)}}function t(w,p){if(!n)return null;for(;p!==null;)e(w,p),p=p.sibling;return null}function a(w){for(var p=new Map;w!==null;)w.key===null?p.set(w.index,w):p.set(w.key,w),w=w.sibling;return p}function i(w,p){return w=la(w,p),w.index=0,w.sibling=null,w}function r(w,p,x){return w.index=x,n?(x=w.alternate,x!==null?(x=x.index,x<p?(w.flags|=2,p):x):(w.flags|=134217730,p)):(w.flags|=1048576,p)}function s(w){return n&&w.alternate===null&&(w.flags|=134217730),w}function o(w,p,x,A){return p===null||p.tag!==6?(p=Yo(x,w.mode,A),p.return=w,p):(p=i(p,x),p.return=w,p)}function h(w,p,x,A){var $=x.type;return $===Jn?(w=T(w,p,x.props.children,A,x.key),Ca(w,x),w):p!==null&&(p.elementType===$||typeof $=="object"&&$!==null&&$.$$typeof===xn&&hi($)===p.type)?(p=i(p,x.props),Ca(p,x),p.return=w,p):(p=Fs(x.type,x.key,x.props,null,w.mode,A),Ca(p,x),p.return=w,p)}function _(w,p,x,A){return p===null||p.tag!==4||p.stateNode.containerInfo!==x.containerInfo||p.stateNode.implementation!==x.implementation?(p=Io(x,w.mode,A),p.return=w,p):(p=i(p,x.children||[]),p.return=w,p)}function T(w,p,x,A,$){return p===null||p.tag!==7?(p=si(x,w.mode,A,$),p.return=w,p):(p=i(p,x),p.return=w,p)}function M(w,p,x){if(typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint")return p=Yo(""+p,w.mode,x),p.return=w,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case kn:return x=Fs(p.type,p.key,p.props,null,w.mode,x),Ca(x,p),x.return=w,x;case _n:return p=Io(p,w.mode,x),p.return=w,p;case xn:return p=hi(p),M(w,p,x)}if(On(p)||F(p))return p=si(p,w.mode,x,null),p.return=w,p;if(typeof p.then=="function")return M(w,ll(p),x);if(p.$$typeof===ue)return M(w,al(w,p),x);ol(w,p)}return null}function y(w,p,x,A){var $=p!==null?p.key:null;if(typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint")return $!==null?null:o(w,p,""+x,A);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case kn:return x.key===$?h(w,p,x,A):null;case _n:return x.key===$?_(w,p,x,A):null;case xn:return x=hi(x),y(w,p,x,A)}if(On(x)||F(x))return $!==null?null:T(w,p,x,A,null);if(typeof x.then=="function")return y(w,p,ll(x),A);if(x.$$typeof===ue)return y(w,p,al(w,x),A);ol(w,x)}return null}function E(w,p,x,A,$){if(typeof A=="string"&&A!==""||typeof A=="number"||typeof A=="bigint")return w=w.get(x)||null,o(p,w,""+A,$);if(typeof A=="object"&&A!==null){switch(A.$$typeof){case kn:return w=w.get(A.key===null?x:A.key)||null,h(p,w,A,$);case _n:return w=w.get(A.key===null?x:A.key)||null,_(p,w,A,$);case xn:return A=hi(A),E(w,p,x,A,$)}if(On(A)||F(A))return w=w.get(x)||null,T(p,w,A,$,null);if(typeof A.then=="function")return E(w,p,x,ll(A),$);if(A.$$typeof===ue)return E(w,p,x,al(p,A),$);ol(p,A)}return null}function V(w,p,x,A){for(var $=null,Dn=null,on=p,dn=p=0,Te=null;on!==null&&dn<x.length;dn++){on.index>dn?(Te=on,on=null):Te=on.sibling;var Un=y(w,on,x[dn],A);if(Un===null){on===null&&(on=Te);break}n&&on&&Un.alternate===null&&e(w,on),p=r(Un,p,dn),Dn===null?$=Un:Dn.sibling=Un,Dn=Un,on=Te}if(dn===x.length)return t(w,on),An&&oa(w,dn),$;if(on===null){for(;dn<x.length;dn++)on=M(w,x[dn],A),on!==null&&(p=r(on,p,dn),Dn===null?$=on:Dn.sibling=on,Dn=on);return An&&oa(w,dn),$}for(on=a(on);dn<x.length;dn++)Te=E(on,w,dn,x[dn],A),Te!==null&&(n&&(Un=Te.alternate,Un!==null&&on.delete(Un.key===null?dn:Un.key)),p=r(Te,p,dn),Dn===null?$=Te:Dn.sibling=Te,Dn=Te);return n&&on.forEach(function(Pa){return e(w,Pa)}),An&&oa(w,dn),$}function tn(w,p,x,A){if(x==null)throw Error(c(151));for(var $=null,Dn=null,on=p,dn=p=0,Te=null,Un=x.next();on!==null&&!Un.done;dn++,Un=x.next()){on.index>dn?(Te=on,on=null):Te=on.sibling;var Pa=y(w,on,Un.value,A);if(Pa===null){on===null&&(on=Te);break}n&&on&&Pa.alternate===null&&e(w,on),p=r(Pa,p,dn),Dn===null?$=Pa:Dn.sibling=Pa,Dn=Pa,on=Te}if(Un.done)return t(w,on),An&&oa(w,dn),$;if(on===null){for(;!Un.done;dn++,Un=x.next())Un=M(w,Un.value,A),Un!==null&&(p=r(Un,p,dn),Dn===null?$=Un:Dn.sibling=Un,Dn=Un);return An&&oa(w,dn),$}for(on=a(on);!Un.done;dn++,Un=x.next())Un=E(on,w,dn,Un.value,A),Un!==null&&(n&&(Te=Un.alternate,Te!==null&&on.delete(Te.key===null?dn:Te.key)),p=r(Un,p,dn),Dn===null?$=Un:Dn.sibling=Un,Dn=Un);return n&&on.forEach(function(Dv){return e(w,Dv)}),An&&oa(w,dn),$}function Tn(w,p,x,A){if(typeof x=="object"&&x!==null&&x.type===Jn&&x.key===null&&x.props.ref===void 0&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case kn:n:{for(var $=x.key;p!==null;){if(p.key===$){if($=x.type,$===Jn){if(p.tag===7){t(w,p.sibling),A=i(p,x.props.children),Ca(A,x),A.return=w,w=A;break n}}else if(p.elementType===$||typeof $=="object"&&$!==null&&$.$$typeof===xn&&hi($)===p.type){t(w,p.sibling),A=i(p,x.props),Ca(A,x),A.return=w,w=A;break n}t(w,p);break}else e(w,p);p=p.sibling}x.type===Jn?(A=si(x.props.children,w.mode,A,x.key),Ca(A,x),A.return=w,w=A):(A=Fs(x.type,x.key,x.props,null,w.mode,A),Ca(A,x),A.return=w,w=A)}return s(w);case _n:n:{for($=x.key;p!==null;){if(p.key===$)if(p.tag===4&&p.stateNode.containerInfo===x.containerInfo&&p.stateNode.implementation===x.implementation){t(w,p.sibling),A=i(p,x.children||[]),A.return=w,w=A;break n}else{t(w,p);break}else e(w,p);p=p.sibling}A=Io(x,w.mode,A),A.return=w,w=A}return s(w);case xn:return x=hi(x),Tn(w,p,x,A)}if(On(x))return V(w,p,x,A);if(F(x)){if($=F(x),typeof $!="function")throw Error(c(150));return x=$.call(x),tn(w,p,x,A)}if(typeof x.then=="function")return Tn(w,p,ll(x),A);if(x.$$typeof===ue)return Tn(w,p,al(w,x),A);ol(w,x)}return typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint"?(x=""+x,p!==null&&p.tag===6?(t(w,p.sibling),A=i(p,x),A.return=w,w=A):(t(w,p),A=Yo(x,w.mode,A),A.return=w,w=A),s(w)):t(w,p)}return function(w,p,x,A){try{Xr=0;var $=Tn(w,p,x,A);return Qi=null,$}catch(on){if(on===Ki||on===rl)throw on;var Dn=tt(29,on,null,w.mode);return Dn.lanes=A,Dn.return=w,Dn}}}var pi=cd(!0),fd=cd(!1),La=!1;function $o(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function nu(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,callbacks:null})}function Ra(n){return{lane:n,tag:0,payload:null,callback:null,next:null}}function ja(n,e,t){var a=n.updateQueue;if(a===null)return null;if(a=a.shared,(Kn&2)!==0){var i=a.pending;return i===null?e.next=e:(e.next=i.next,i.next=e),a.pending=e,e=Ps(n),Jf(n,null,t),e}return Zs(n,a,e,t),Ps(n)}function Jr(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194048)!==0)){var a=e.lanes;a&=n.pendingLanes,t|=a,e.lanes=t,Mt(n,t)}}function eu(n,e){var t=n.updateQueue,a=n.alternate;if(a!==null&&(a=a.updateQueue,t===a)){var i=null,r=null;if(t=t.firstBaseUpdate,t!==null){do{var s={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};r===null?i=r=s:r=r.next=s,t=t.next}while(t!==null);r===null?i=r=e:r=r.next=e}else i=r=e;t={baseState:a.baseState,firstBaseUpdate:i,lastBaseUpdate:r,shared:a.shared,callbacks:a.callbacks},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}var tu=!1;function Zr(){if(tu){var n=Vi;if(n!==null)throw n}}function Pr(n,e,t,a){tu=!1;var i=n.updateQueue;La=!1;var r=i.firstBaseUpdate,s=i.lastBaseUpdate,o=i.shared.pending;if(o!==null){i.shared.pending=null;var h=o,_=h.next;h.next=null,s===null?r=_:s.next=_,s=h;var T=n.alternate;T!==null&&(T=T.updateQueue,o=T.lastBaseUpdate,o!==s&&(o===null?T.firstBaseUpdate=_:o.next=_,T.lastBaseUpdate=h))}if(r!==null){var M=i.baseState;s=0,T=_=h=null,o=r;do{var y=o.lane&-536870913,E=y!==o.lane;if(E?(zn&y)===y:(a&y)===y){y!==0&&y===fi&&(tu=!0),T!==null&&(T=T.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});n:{var V=n,tn=o;y=e;var Tn=t;switch(tn.tag){case 1:if(V=tn.payload,typeof V=="function"){M=V.call(Tn,M,y);break n}M=V;break n;case 3:V.flags=V.flags&-65537|128;case 0:if(V=tn.payload,y=typeof V=="function"?V.call(Tn,M,y):V,y==null)break n;M=ln({},M,y);break n;case 2:La=!0}}y=o.callback,y!==null&&(n.flags|=64,E&&(n.flags|=8192),E=i.callbacks,E===null?i.callbacks=[y]:E.push(y))}else E={lane:y,tag:o.tag,payload:o.payload,callback:o.callback,next:null},T===null?(_=T=E,h=M):T=T.next=E,s|=y;if(o=o.next,o===null){if(o=i.shared.pending,o===null)break;E=o,o=E.next,E.next=null,i.lastBaseUpdate=E,i.shared.pending=null}}while(!0);T===null&&(h=M),i.baseState=h,i.firstBaseUpdate=_,i.lastBaseUpdate=T,r===null&&(i.shared.lanes=0),Ga|=s,n.lanes=s,n.memoizedState=M}}function dd(n,e){if(typeof n!="function")throw Error(c(191,n));n.call(e)}function hd(n,e){var t=n.callbacks;if(t!==null)for(n.callbacks=null,n=0;n<t.length;n++)dd(t[n],e)}var za=gt(null),ul=gt(0);function md(n,e){n=pa,$n(ul,n),$n(za,e),pa=n|e.baseLanes}function au(){$n(ul,pa),$n(za,za.current)}function iu(){pa=ul.current,ke(za),ke(ul)}var Be=gt(null),Ke=null;function Da(n){var e=n.alternate;$n(He,He.current&1),$n(Be,n),Ke===null&&(e===null||za.current!==null||e.memoizedState!==null)&&(Ke=n)}function ru(n){$n(He,He.current),$n(Be,n),Ke===null&&(Ke=n)}function pd(n){n.tag===22?($n(He,He.current),$n(Be,n),Ke===null&&(Ke=n)):qa()}function qa(){$n(He,He.current),$n(Be,Be.current)}function ct(n){ke(Be),Ke===n&&(Ke=null),ke(He)}var He=gt(0);function Fr(n,e){$n(Be,Be.current),$n(He,e)}function su(n){ke(He),ke(Be),Ke===n&&(Ke=null)}function cl(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||Oc(t)||Ac(t)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!=="independent"){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var fa=0,En=null,ee=null,Se=null,fl=!1,Xi=!1,gi=!1,dl=0,Wr=0,Ji=null,a1=0;function me(){throw Error(c(321))}function lu(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!ut(n[t],e[t]))return!1;return!0}function ou(n,e,t,a,i,r){return fa=r,En=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,en.H=n===null||n.memoizedState===null?Wd:$d,gi=!1,r=t(a,i),gi=!1,Xi&&(r=vd(e,t,a,i)),gd(n),r}function gd(n){en.H=yl;var e=ee!==null&&ee.next!==null;if(fa=0,Se=ee=En=null,fl=!1,Wr=0,Ji=null,e)throw Error(c(300));n===null||Ee||(n=n.dependencies,n!==null&&tl(n)&&(Ee=!0))}function vd(n,e,t,a){En=n;var i=0;do{if(Xi&&(Ji=null),Wr=0,Xi=!1,25<=i)throw Error(c(301));if(i+=1,Se=ee=null,n.updateQueue!=null){var r=n.updateQueue;r.lastEffect=null,r.events=null,r.stores=null,r.memoCache!=null&&(r.memoCache.index=0)}en.H=f1,r=e(t,a)}while(Xi);return r}function i1(){var n=en.H,e=n.useState()[0];return e=typeof e.then=="function"?$r(e):e,n=n.useState()[0],(ee!==null?ee.memoizedState:null)!==n&&(En.flags|=1024),e}function uu(){var n=dl!==0;return dl=0,n}function cu(n,e,t){e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~t}function fu(n){if(fl){for(n=n.memoizedState;n!==null;){var e=n.queue;e!==null&&(e.pending=null),n=n.next}fl=!1}fa=0,Se=ee=En=null,Xi=!1,Wr=dl=0,Ji=null}function Xe(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Se===null?En.memoizedState=Se=n:Se=Se.next=n,Se}function be(){if(ee===null){var n=En.alternate;n=n!==null?n.memoizedState:null}else n=ee.next;var e=Se===null?En.memoizedState:Se.next;if(e!==null)Se=e,ee=n;else{if(n===null)throw En.alternate===null?Error(c(467)):Error(c(310));ee=n,n={memoizedState:ee.memoizedState,baseState:ee.baseState,baseQueue:ee.baseQueue,queue:ee.queue,next:null},Se===null?En.memoizedState=Se=n:Se=Se.next=n}return Se}function hl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function $r(n){var e=Wr;return Wr+=1,Ji===null&&(Ji=[]),n=ld(Ji,n,e),e=En,(Se===null?e.memoizedState:Se.next)===null&&(e=e.alternate,en.H=e===null||e.memoizedState===null?Wd:$d),n}function ml(n){if(n!==null&&typeof n=="object"){if(typeof n.then=="function")return $r(n);if(n.$$typeof===j)return;if(n.$$typeof===ue)return qe(n)}throw Error(c(438,String(n)))}function du(n){var e=null,t=En.updateQueue;if(t!==null&&(e=t.memoCache),e==null){var a=En.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(e={data:a.data.map(function(i){return i.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),t===null&&(t=hl(),En.updateQueue=t),t.memoCache=e,t=e.data[e.index],t===void 0)for(t=e.data[e.index]=Array(n),a=0;a<n;a++)t[a]=lt;return e.index++,t}function da(n,e){return typeof e=="function"?e(n):e}function pl(n){var e=be();return hu(e,ee,n)}function hu(n,e,t){var a=n.queue;if(a===null)throw Error(c(311));a.lastRenderedReducer=t;var i=n.baseQueue,r=a.pending;if(r!==null){if(i!==null){var s=i.next;i.next=r.next,r.next=s}e.baseQueue=i=r,a.pending=null}if(r=n.baseState,i===null)n.memoizedState=r;else{e=i.next;var o=s=null,h=null,_=e,T=!1;do{var M=_.lane&-536870913;if(M!==_.lane?(zn&M)===M:(fa&M)===M){var y=_.revertLane;if(y===0)h!==null&&(h=h.next={lane:0,revertLane:0,gesture:null,action:_.action,hasEagerState:_.hasEagerState,eagerState:_.eagerState,next:null}),M===fi&&(T=!0);else if((fa&y)===y){_=_.next,y===fi&&(T=!0);continue}else M={lane:0,revertLane:_.revertLane,gesture:null,action:_.action,hasEagerState:_.hasEagerState,eagerState:_.eagerState,next:null},h===null?(o=h=M,s=r):h=h.next=M,En.lanes|=y,Ga|=y;M=_.action,gi&&t(r,M),r=_.hasEagerState?_.eagerState:t(r,M)}else y={lane:M,revertLane:_.revertLane,gesture:_.gesture,action:_.action,hasEagerState:_.hasEagerState,eagerState:_.eagerState,next:null},h===null?(o=h=y,s=r):h=h.next=y,En.lanes|=M,Ga|=M;_=_.next}while(_!==null&&_!==e);if(h===null?s=r:h.next=o,!ut(r,n.memoizedState)&&(Ee=!0,T&&(t=Vi,t!==null)))throw t;n.memoizedState=r,n.baseState=s,n.baseQueue=h,a.lastRenderedState=r}return i===null&&(a.lanes=0),[n.memoizedState,a.dispatch]}function mu(n){var e=be(),t=e.queue;if(t===null)throw Error(c(311));t.lastRenderedReducer=n;var a=t.dispatch,i=t.pending,r=e.memoizedState;if(i!==null){t.pending=null;var s=i=i.next;do r=n(r,s.action),s=s.next;while(s!==i);ut(r,e.memoizedState)||(Ee=!0),e.memoizedState=r,e.baseQueue===null&&(e.baseState=r),t.lastRenderedState=r}return[r,a]}function bd(n,e,t){var a=En,i=be(),r=An;if(r){if(t===void 0)throw Error(c(407));t=t()}else t=e();var s=!ut((ee||i).memoizedState,t);if(s&&(i.memoizedState=t,Ee=!0),i=i.queue,vu(_d.bind(null,a,i,n),[n]),n=i.getSnapshot!==e||s||Se!==null&&(Se.memoizedState.tag&1)!==0,Zi(n?9:8,{destroy:void 0},wd.bind(null,a,i,t,e),null),n){if(a.flags|=2048,ae===null)throw Error(c(349));r||(fa&127)!==0||yd(a,e,t)}return t}function yd(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=En.updateQueue,e===null?(e=hl(),En.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function wd(n,e,t,a){e.value=t,e.getSnapshot=a,xd(e)&&Sd(n)}function _d(n,e,t){return t(function(){xd(e)&&Sd(n)})}function xd(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!ut(n,t)}catch{return!0}}function Sd(n){var e=ri(n,2);e!==null&&st(e,n,2)}function pu(n){var e=Xe();if(typeof n=="function"){var t=n;if(n=t(),gi){W(!0);try{t()}finally{W(!1)}}}return e.memoizedState=e.baseState=n,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:da,lastRenderedState:n},e}function Ed(n,e,t,a){return n.baseState=t,hu(n,ee,typeof a=="function"?a:da)}function r1(n,e,t,a,i){if(bl(n))throw Error(c(485));if(n=e.action,n!==null){var r={payload:i,action:n,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(s){r.listeners.push(s)}};en.T!==null?t(!0):r.isTransition=!1,a(r),t=e.pending,t===null?(r.next=e.pending=r,Td(e,r)):(r.next=t.next,e.pending=t.next=r)}}function Td(n,e){var t=e.action,a=e.payload,i=n.state;if(e.isTransition){var r=en.T,s={};s.types=r!==null?r.types:null,en.T=s;try{var o=t(i,a),h=en.S;h!==null&&h(s,o),Nd(n,e,o)}catch(_){gu(n,e,_)}finally{r!==null&&s.types!==null&&(r.types=s.types),en.T=r}}else try{r=t(i,a),Nd(n,e,r)}catch(_){gu(n,e,_)}}function Nd(n,e,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(a){kd(n,e,a)},function(a){return gu(n,e,a)}):kd(n,e,t)}function kd(n,e,t){e.status="fulfilled",e.value=t,Od(e),n.state=t,e=n.pending,e!==null&&(t=e.next,t===e?n.pending=null:(t=t.next,e.next=t,Td(n,t)))}function gu(n,e,t){var a=n.pending;if(n.pending=null,a!==null){a=a.next;do e.status="rejected",e.reason=t,Od(e),e=e.next;while(e!==a)}n.action=null}function Od(n){n=n.listeners;for(var e=0;e<n.length;e++)(0,n[e])()}function Ad(n,e){return e}function Md(n,e){if(An){var t=ae.formState;if(t!==null){n:{var a=En;if(An){if(re){e:{for(var i=re,r=Et;i.nodeType!==8;){if(!r){i=null;break e}if(i=Nt(i.nextSibling),i===null){i=null;break e}}r=i.data,i=r==="F!"||r==="F"?i:null}if(i){re=Nt(i.nextSibling),a=i.data==="F!";break n}}Aa(a)}a=!1}a&&(e=t[0])}}return t=Xe(),t.memoizedState=t.baseState=e,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ad,lastRenderedState:e},t.queue=a,t=Zd.bind(null,En,a),a.dispatch=t,a=pu(!1),r=xu.bind(null,En,!1,a.queue),a=Xe(),i={state:e,dispatch:null,action:n,pending:null},a.queue=i,t=r1.bind(null,En,i,r,t),i.dispatch=t,a.memoizedState=n,[e,t,!1]}function Cd(n){var e=be();return Ld(e,ee,n)}function Ld(n,e,t){if(e=hu(n,e,Ad)[0],n=pl(da)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var a=$r(e)}catch(s){throw s===Ki?rl:s}else a=e;e=be();var i=e.queue,r=i.dispatch;return t!==e.memoizedState&&(En.flags|=2048,Zi(9,{destroy:void 0},s1.bind(null,i,t),null)),[a,r,n]}function s1(n,e){n.action=e}function Rd(n){var e=be(),t=ee;if(t!==null)return Ld(e,t,n);be(),e=e.memoizedState,t=be();var a=t.queue.dispatch;return t.memoizedState=n,[e,a,!1]}function Zi(n,e,t,a){return n={tag:n,create:t,deps:a,inst:e,next:null},e=En.updateQueue,e===null&&(e=hl(),En.updateQueue=e),t=e.lastEffect,t===null?e.lastEffect=n.next=n:(a=t.next,t.next=n,n.next=a,e.lastEffect=n),n}function jd(){return be().memoizedState}function gl(n,e,t,a){var i=Xe();En.flags|=n,i.memoizedState=Zi(1|e,{destroy:void 0},t,a===void 0?null:a)}function vl(n,e,t,a){var i=be();a=a===void 0?null:a;var r=i.memoizedState.inst;ee!==null&&a!==null&&lu(a,ee.memoizedState.deps)?i.memoizedState=Zi(e,r,t,a):(En.flags|=n,i.memoizedState=Zi(1|e,r,t,a))}function zd(n,e){gl(8390656,8,n,e)}function vu(n,e){vl(2048,8,n,e)}function l1(n){En.flags|=4;var e=En.updateQueue;if(e===null)e=hl(),En.updateQueue=e,e.events=[n];else{var t=e.events;t===null?e.events=[n]:t.push(n)}}function Dd(n){var e=be().memoizedState;return l1({ref:e,nextImpl:n}),function(){if((Kn&2)!==0)throw Error(c(440));return e.impl.apply(void 0,arguments)}}function qd(n,e){return vl(4,2,n,e)}function Bd(n,e){return vl(4,4,n,e)}function Hd(n,e){if(typeof e=="function"){n=n();var t=e(n);return function(){typeof t=="function"?t():e(null)}}if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function Ud(n,e,t){t=t!=null?t.concat([n]):null,vl(4,4,Hd.bind(null,e,n),t)}function bu(){}function Gd(n,e){var t=be();e=e===void 0?null:e;var a=t.memoizedState;return e!==null&&lu(e,a[1])?a[0]:(t.memoizedState=[n,e],n)}function Yd(n,e){var t=be();e=e===void 0?null:e;var a=t.memoizedState;if(e!==null&&lu(e,a[1]))return a[0];if(a=n(),gi){W(!0);try{n()}finally{W(!1)}}return t.memoizedState=[a,e],a}function yu(n,e,t){return t===void 0||(fa&1073741824)!==0&&(zn&261930)===0?n.memoizedState=e:(n.memoizedState=t,n=Wh(),En.lanes|=n,Ga|=n,t)}function Id(n,e,t,a){return ut(t,e)?t:za.current!==null?(n=yu(n,t,a),ut(n,e)||(Ee=!0),n):(fa&106)===0||(fa&1073741824)!==0&&(zn&261930)===0?(Ee=!0,n.memoizedState=t):(n=Wh(),En.lanes|=n,Ga|=n,e)}function Vd(n,e,t,a,i){var r=fn.p;fn.p=r!==0&&8>r?r:8;var s=en.T,o={};o.types=s!==null?s.types:null,en.T=o,xu(n,!1,e,t);try{var h=i(),_=en.S;if(_!==null&&_(o,h),h!==null&&typeof h=="object"&&typeof h.then=="function"){var T=t1(h,a);ns(n,e,T,mt(n))}else ns(n,e,a,mt(n))}catch(M){ns(n,e,{then:function(){},status:"rejected",reason:M},mt())}finally{fn.p=r,s!==null&&o.types!==null&&(s.types=o.types),en.T=s}}function o1(){}function wu(n,e,t,a){if(n.tag!==5)throw Error(c(476));var i=Kd(n).queue;Vd(n,i,e,Fe,t===null?o1:function(){return Qd(n),t(a)})}function Kd(n){var e=n.memoizedState;if(e!==null)return e;e={memoizedState:Fe,baseState:Fe,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:da,lastRenderedState:Fe},next:null};var t={};return e.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:da,lastRenderedState:t},next:null},n.memoizedState=e,n=n.alternate,n!==null&&(n.memoizedState=e),e}function Qd(n){var e=Kd(n);e.next===null&&(e=n.alternate.memoizedState),ns(n,e.next.queue,{},mt())}function _u(){return qe(mr)}function Xd(){return be().memoizedState}function Jd(){return be().memoizedState}function u1(n){for(var e=n.return;e!==null;){switch(e.tag){case 24:case 3:var t=mt();n=Ra(t);var a=ja(e,n,t);a!==null&&(st(a,e,t),Jr(a,e,t)),e={cache:Zo()},n.payload=e;return}e=e.return}}function c1(n,e,t){var a=mt();t={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},bl(n)?Pd(e,t):(t=Uo(n,e,t,a),t!==null&&(st(t,n,a),Fd(t,e,a)))}function Zd(n,e,t){var a=mt();ns(n,e,t,a)}function ns(n,e,t,a){var i={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(bl(n))Pd(e,i);else{var r=n.alternate;if(n.lanes===0&&(r===null||r.lanes===0)&&(r=e.lastRenderedReducer,r!==null))try{var s=e.lastRenderedState,o=r(s,t);if(i.hasEagerState=!0,i.eagerState=o,ut(o,s))return Zs(n,e,i,0),ae===null&&Js(),!1}catch{}if(t=Uo(n,e,i,a),t!==null)return st(t,n,a),Fd(t,e,a),!0}return!1}function xu(n,e,t,a){if(a={lane:2,revertLane:dc(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},bl(n)){if(e)throw Error(c(479))}else e=Uo(n,t,a,2),e!==null&&st(e,n,2)}function bl(n){var e=n.alternate;return n===En||e!==null&&e===En}function Pd(n,e){Xi=fl=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function Fd(n,e,t){if((t&4194048)!==0){var a=e.lanes;a&=n.pendingLanes,t|=a,e.lanes=t,Mt(n,t)}}var yl={readContext:qe,use:ml,useCallback:me,useContext:me,useEffect:me,useImperativeHandle:me,useLayoutEffect:me,useInsertionEffect:me,useMemo:me,useReducer:me,useRef:me,useState:me,useDebugValue:me,useDeferredValue:me,useTransition:me,useSyncExternalStore:me,useId:me,useHostTransitionStatus:me,useFormState:me,useActionState:me,useOptimistic:me,useMemoCache:me,useCacheRefresh:me,useEffectEvent:me},Wd={readContext:qe,use:ml,useCallback:function(n,e){return Xe().memoizedState=[n,e===void 0?null:e],n},useContext:qe,useEffect:zd,useImperativeHandle:function(n,e,t){t=t!=null?t.concat([n]):null,gl(4194308,4,Hd.bind(null,e,n),t)},useLayoutEffect:function(n,e){return gl(4194308,4,n,e)},useInsertionEffect:function(n,e){gl(4,2,n,e)},useMemo:function(n,e){var t=Xe();e=e===void 0?null:e;var a=n();if(gi){W(!0);try{n()}finally{W(!1)}}return t.memoizedState=[a,e],a},useReducer:function(n,e,t){var a=Xe();if(t!==void 0){var i=t(e);if(gi){W(!0);try{t(e)}finally{W(!1)}}}else i=e;return a.memoizedState=a.baseState=i,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},a.queue=n,n=n.dispatch=c1.bind(null,En,n),[a.memoizedState,n]},useRef:function(n){var e=Xe();return n={current:n},e.memoizedState=n},useState:function(n){n=pu(n);var e=n.queue,t=Zd.bind(null,En,e);return e.dispatch=t,[n.memoizedState,t]},useDebugValue:bu,useDeferredValue:function(n,e){var t=Xe();return yu(t,n,e)},useTransition:function(){var n=pu(!1);return n=Vd.bind(null,En,n.queue,!0,!1),Xe().memoizedState=n,[!1,n]},useSyncExternalStore:function(n,e,t){var a=En,i=Xe();if(An){if(t===void 0)throw Error(c(407));t=t()}else{if(t=e(),ae===null)throw Error(c(349));(zn&127)!==0||yd(a,e,t)}i.memoizedState=t;var r={value:t,getSnapshot:e};return i.queue=r,zd(_d.bind(null,a,r,n),[n]),a.flags|=2048,Zi(9,{destroy:void 0},wd.bind(null,a,r,t,e),null),t},useId:function(){var n=Xe(),e=ae.identifierPrefix;if(An){var t=Yt,a=Gt;t=(a&~(1<<32-I(a)-1)).toString(32)+t,e="_"+e+"R_"+t,t=dl++,0<t&&(e+="H"+t.toString(32)),e+="_"}else t=a1++,e="_"+e+"r_"+t.toString(32)+"_";return n.memoizedState=e},useHostTransitionStatus:_u,useFormState:Md,useActionState:Md,useOptimistic:function(n){var e=Xe();e.memoizedState=e.baseState=n;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=t,e=xu.bind(null,En,!0,t),t.dispatch=e,[n,e]},useMemoCache:du,useCacheRefresh:function(){return Xe().memoizedState=u1.bind(null,En)},useEffectEvent:function(n){var e=Xe(),t={impl:n};return e.memoizedState=t,function(){if((Kn&2)!==0)throw Error(c(440));return t.impl.apply(void 0,arguments)}}},$d={readContext:qe,use:ml,useCallback:Gd,useContext:qe,useEffect:vu,useImperativeHandle:Ud,useInsertionEffect:qd,useLayoutEffect:Bd,useMemo:Yd,useReducer:pl,useRef:jd,useState:function(){return pl(da)},useDebugValue:bu,useDeferredValue:function(n,e){var t=be();return Id(t,ee.memoizedState,n,e)},useTransition:function(){var n=pl(da)[0],e=be().memoizedState;return[typeof n=="boolean"?n:$r(n),e]},useSyncExternalStore:bd,useId:Xd,useHostTransitionStatus:_u,useFormState:Cd,useActionState:Cd,useOptimistic:function(n,e){var t=be();return Ed(t,ee,n,e)},useMemoCache:du,useCacheRefresh:Jd,useEffectEvent:Dd},f1={readContext:qe,use:ml,useCallback:Gd,useContext:qe,useEffect:vu,useImperativeHandle:Ud,useInsertionEffect:qd,useLayoutEffect:Bd,useMemo:Yd,useReducer:mu,useRef:jd,useState:function(){return mu(da)},useDebugValue:bu,useDeferredValue:function(n,e){var t=be();return ee===null?yu(t,n,e):Id(t,ee.memoizedState,n,e)},useTransition:function(){var n=mu(da)[0],e=be().memoizedState;return[typeof n=="boolean"?n:$r(n),e]},useSyncExternalStore:bd,useId:Xd,useHostTransitionStatus:_u,useFormState:Rd,useActionState:Rd,useOptimistic:function(n,e){var t=be();return ee!==null?Ed(t,ee,n,e):(t.baseState=n,[n,t.queue.dispatch])},useMemoCache:du,useCacheRefresh:Jd,useEffectEvent:Dd};function Su(n,e,t,a){e=n.memoizedState,t=t(a,e),t=t==null?e:ln({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var Eu={enqueueSetState:function(n,e,t){n=n._reactInternals;var a=mt(),i=Ra(a);i.payload=e,t!=null&&(i.callback=t),e=ja(n,i,a),e!==null&&(st(e,n,a),Jr(e,n,a))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var a=mt(),i=Ra(a);i.tag=1,i.payload=e,t!=null&&(i.callback=t),e=ja(n,i,a),e!==null&&(st(e,n,a),Jr(e,n,a))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=mt(),a=Ra(t);a.tag=2,e!=null&&(a.callback=e),e=ja(n,a,t),e!==null&&(st(e,n,t),Jr(e,n,t))}};function nh(n,e,t,a,i,r,s){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(a,r,s):e.prototype&&e.prototype.isPureReactComponent?!Ur(t,a)||!Ur(i,r):!0}function eh(n,e,t,a){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,a),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,a),e.state!==n&&Eu.enqueueReplaceState(e,e.state,null)}function vi(n,e){var t=e;if("ref"in e){t={};for(var a in e)a!=="ref"&&(t[a]=e[a])}if(n=n.defaultProps){t===e&&(t=ln({},t));for(var i in n)t[i]===void 0&&(t[i]=n[i])}return t}function th(n){Xs(n)}function ah(n){console.error(n)}function ih(n){Xs(n)}function wl(n,e){try{var t=n.onUncaughtError;t(e.value,{componentStack:e.stack})}catch(a){setTimeout(function(){throw a})}}function rh(n,e,t){try{var a=n.onCaughtError;a(t.value,{componentStack:t.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function Tu(n,e,t){return t=Ra(t),t.tag=3,t.payload={element:null},t.callback=function(){wl(n,e)},t}function sh(n){return n=Ra(n),n.tag=3,n}function lh(n,e,t,a){var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=a.value;n.payload=function(){return i(r)},n.callback=function(){rh(e,t,a)}}var s=t.stateNode;s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){rh(e,t,a),typeof i!="function"&&(Ya===null?Ya=new Set([this]):Ya.add(this));var o=a.stack;this.componentDidCatch(a.value,{componentStack:o!==null?o:""})})}function d1(n,e,t,a,i){if(t.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(e=t.alternate,e!==null&&ui(e,t,i,!0),t=Be.current,t!==null){switch(t.tag){case 31:case 13:case 19:return Ke===null?Gl():t.alternate===null&&pe===0&&(pe=3),t.flags&=-257,t.flags|=65536,t.lanes=i,a===sl?t.flags|=16384:(e=t.updateQueue,e===null?t.updateQueue=new Set([a]):e.add(a),uc(n,a,i)),!1;case 22:return t.flags|=65536,a===sl?t.flags|=16384:(e=t.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([a])},t.updateQueue=e):(t=e.retryQueue,t===null?e.retryQueue=new Set([a]):t.add(a)),uc(n,a,i)),!1}throw Error(c(435,t.tag))}return uc(n,a,i),Gl(),!1}if(An)return e=Be.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=i,a!==Ko&&(n=Error(c(422),{cause:a}),Ir(_t(n,t)))):(a!==Ko&&(e=Error(c(423),{cause:a}),Ir(_t(e,t))),n=n.current.alternate,n.flags|=65536,i&=-i,n.lanes|=i,a=_t(a,t),i=Tu(n.stateNode,a,i),eu(n,i),pe!==4&&(pe=2)),!1;var r=Error(c(520),{cause:a});if(r=_t(r,t),os===null?os=[r]:os.push(r),pe!==4&&(pe=2),e===null)return!0;a=_t(a,t),t=e;do{switch(t.tag){case 3:return t.flags|=65536,n=i&-i,t.lanes|=n,n=Tu(t.stateNode,a,n),eu(t,n),!1;case 1:if(e=t.type,r=t.stateNode,(t.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||r!==null&&typeof r.componentDidCatch=="function"&&(Ya===null||!Ya.has(r))))return t.flags|=65536,i&=-i,t.lanes|=i,i=sh(i),lh(i,n,t,a),eu(t,i),!1;break;case 22:if(t.memoizedState!==null)return t.flags|=65536,!1}t=t.return}while(t!==null);return!1}var Nu=Error(c(461)),Ee=!1;function Ae(n,e,t,a){e.child=n===null?fd(e,null,t,a):pi(e,n.child,t,a)}function oh(n,e,t,a,i){t=t.render;var r=e.ref;if("ref"in a){var s={};for(var o in a)o!=="ref"&&(s[o]=a[o])}else s=a;return ci(e),a=ou(n,e,t,s,r,i),o=uu(),n!==null&&!Ee?(cu(n,e,i),ha(n,e,i)):(An&&o&&$s(e),e.flags|=1,Ae(n,e,a,i),e.child)}function uh(n,e,t,a,i){if(n===null){var r=t.type;return typeof r=="function"&&!Go(r)&&r.defaultProps===void 0&&t.compare===null?(e.tag=15,e.type=r,ch(n,e,r,a,i)):(n=Fs(t.type,null,a,e,e.mode,i),n.ref=e.ref,n.return=e,e.child=n)}if(r=n.child,!ju(n,i)){var s=r.memoizedProps;if(t=t.compare,t=t!==null?t:Ur,t(s,a)&&n.ref===e.ref)return ha(n,e,i)}return e.flags|=1,n=la(r,a),n.ref=e.ref,n.return=e,e.child=n}function ch(n,e,t,a,i){if(n!==null){var r=n.memoizedProps;if(Ur(r,a)&&n.ref===e.ref)if(Ee=!1,e.pendingProps=a=r,ju(n,i))(n.flags&131072)!==0&&(Ee=!0);else return e.lanes=n.lanes,ha(n,e,i)}return ku(n,e,t,a,i)}function fh(n,e,t,a){var i=a.children,r=n!==null?n.memoizedState:null;if(n===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((e.flags&128)!==0){if(r=r!==null?r.baseLanes|t:t,n!==null){for(a=e.child=n.child,i=0;a!==null;)i=i|a.lanes|a.childLanes,a=a.sibling;a=i&~r}else a=0,e.child=null;return dh(n,e,r,t,a)}if((t&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},n!==null&&il(e,r!==null?r.cachePool:null),r!==null?md(e,r):au(),pd(e);else return a=e.lanes=536870912,dh(n,e,r!==null?r.baseLanes|t:t,t,a)}else r!==null?(il(e,r.cachePool),md(e,r),qa(),e.memoizedState=null):(n!==null&&il(e,null),au(),qa());return Ae(n,e,i,t),e.child}function es(n,e){return n!==null&&n.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function dh(n,e,t,a,i){var r=Fo();return r=r===null?null:{parent:xe._currentValue,pool:r},e.memoizedState={baseLanes:t,cachePool:r},n!==null&&il(e,null),au(),pd(e),n!==null&&ui(n,e,a,!0),e.childLanes=i,null}function _l(n,e){return e=xl({mode:e.mode,children:e.children},n.mode),e.ref=n.ref,n.child=e,e.return=n,e}function hh(n,e,t){return pi(e,n.child,null,t),n=_l(e,e.pendingProps),n.flags|=2,ct(e),e.memoizedState=null,n}function h1(n,e,t){var a=e.pendingProps,i=(e.flags&128)!==0;if(e.flags&=-129,n===null){if(An){if(a.mode==="hidden")return n=_l(e,a),e.lanes=536870912,n.memoizedState={baseLanes:0,cachePool:null},es(null,n);if(ru(e),(n=re)?(n=Hm(n,Et),n=n!==null&&n.data==="&"?n:null,n!==null&&(e.memoizedState={dehydrated:n,treeContext:ka!==null?{id:Gt,overflow:Yt}:null,retryLane:536870912,hydrationErrors:null},t=Pf(n),t.return=e,e.child=t,Le=e,re=null)):n=null,n===null)throw Aa(e);return e.lanes=536870912,null}return _l(e,a)}var r=n.memoizedState;if(r!==null){var s=r.dehydrated;if(ru(e),i)if(e.flags&256)e.flags&=-257,e=hh(n,e,t);else if(e.memoizedState!==null)e.child=n.child,e.flags|=128,e=null;else throw Error(c(558));else if(Ee||ui(n,e,t,!1),i=(t&n.childLanes)!==0,Ee||i){if(za.current===null){if(a=ae,a!==null&&(s=Mr(a,t),s!==0&&s!==r.retryLane))throw r.retryLane=s,ri(n,s),st(a,n,s),Nu;Gl()}e=hh(n,e,t)}else n=r.treeContext,re=Nt(s.nextSibling),Le=e,An=!0,Oa=null,Et=!1,n!==null&&$f(e,n),e=_l(e,a),e.flags|=134221824;return e}return n=la(n.child,{mode:a.mode,children:a.children}),n.ref=e.ref,e.child=n,n.return=e,n}function Pi(n,e){var t=e.ref;if(t===null)n!==null&&n.ref!==null&&(e.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(c(284));(n===null||n.ref!==t)&&(e.flags|=4194816)}}function ku(n,e,t,a,i){return ci(e),t=ou(n,e,t,a,void 0,i),a=uu(),n!==null&&!Ee?(cu(n,e,i),ha(n,e,i)):(An&&a&&$s(e),e.flags|=1,Ae(n,e,t,i),e.child)}function mh(n,e,t,a,i,r){return ci(e),e.updateQueue=null,t=vd(e,a,t,i),gd(n),a=uu(),n!==null&&!Ee?(cu(n,e,r),ha(n,e,r)):(An&&a&&$s(e),e.flags|=1,Ae(n,e,t,r),e.child)}function ph(n,e,t,a,i){if(ci(e),e.stateNode===null){var r=Ui,s=t.contextType;typeof s=="object"&&s!==null&&(r=qe(s)),r=new t(a,r),e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=Eu,e.stateNode=r,r._reactInternals=e,r=e.stateNode,r.props=a,r.state=e.memoizedState,r.refs={},$o(e),s=t.contextType,r.context=typeof s=="object"&&s!==null?qe(s):Ui,r.state=e.memoizedState,s=t.getDerivedStateFromProps,typeof s=="function"&&(Su(e,t,s,a),r.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(s=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),s!==r.state&&Eu.enqueueReplaceState(r,r.state,null),Pr(e,a,r,i),Zr(),r.state=e.memoizedState),typeof r.componentDidMount=="function"&&(e.flags|=4194308),a=!0}else if(n===null){r=e.stateNode;var o=e.memoizedProps,h=vi(t,o);r.props=h;var _=r.context,T=t.contextType;s=Ui,typeof T=="object"&&T!==null&&(s=qe(T));var M=t.getDerivedStateFromProps;T=typeof M=="function"||typeof r.getSnapshotBeforeUpdate=="function",o=e.pendingProps!==o,T||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(o||_!==s)&&eh(e,r,a,s),La=!1;var y=e.memoizedState;r.state=y,Pr(e,a,r,i),Zr(),_=e.memoizedState,o||y!==_||La?(typeof M=="function"&&(Su(e,t,M,a),_=e.memoizedState),(h=La||nh(e,t,h,a,y,_,s))?(T||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount()),typeof r.componentDidMount=="function"&&(e.flags|=4194308)):(typeof r.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=a,e.memoizedState=_),r.props=a,r.state=_,r.context=s,a=h):(typeof r.componentDidMount=="function"&&(e.flags|=4194308),a=!1)}else{r=e.stateNode,nu(n,e),s=e.memoizedProps,T=vi(t,s),r.props=T,M=e.pendingProps,y=r.context,_=t.contextType,h=Ui,typeof _=="object"&&_!==null&&(h=qe(_)),o=t.getDerivedStateFromProps,(_=typeof o=="function"||typeof r.getSnapshotBeforeUpdate=="function")||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(s!==M||y!==h)&&eh(e,r,a,h),La=!1,y=e.memoizedState,r.state=y,Pr(e,a,r,i),Zr();var E=e.memoizedState;s!==M||y!==E||La||n!==null&&n.dependencies!==null&&tl(n.dependencies)?(typeof o=="function"&&(Su(e,t,o,a),E=e.memoizedState),(T=La||nh(e,t,T,a,y,E,h)||n!==null&&n.dependencies!==null&&tl(n.dependencies))?(_||typeof r.UNSAFE_componentWillUpdate!="function"&&typeof r.componentWillUpdate!="function"||(typeof r.componentWillUpdate=="function"&&r.componentWillUpdate(a,E,h),typeof r.UNSAFE_componentWillUpdate=="function"&&r.UNSAFE_componentWillUpdate(a,E,h)),typeof r.componentDidUpdate=="function"&&(e.flags|=4),typeof r.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof r.componentDidUpdate!="function"||s===n.memoizedProps&&y===n.memoizedState||(e.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||s===n.memoizedProps&&y===n.memoizedState||(e.flags|=1024),e.memoizedProps=a,e.memoizedState=E),r.props=a,r.state=E,r.context=h,a=T):(typeof r.componentDidUpdate!="function"||s===n.memoizedProps&&y===n.memoizedState||(e.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||s===n.memoizedProps&&y===n.memoizedState||(e.flags|=1024),a=!1)}return r=a,Pi(n,e),a=(e.flags&128)!==0,r||a?(r=e.stateNode,t=a&&typeof t.getDerivedStateFromError!="function"?null:r.render(),e.flags|=1,n!==null&&a?(e.child=pi(e,n.child,null,i),e.child=pi(e,null,t,i)):Ae(n,e,t,i),e.memoizedState=r.state,n=e.child):n=ha(n,e,i),n}function gh(n,e,t,a){return li(),e.flags|=256,Ae(n,e,t,a),e.child}var Ou={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Au(n){return{baseLanes:n,cachePool:rd()}}function Mu(n,e,t){return n=n!==null?n.childLanes&~t:0,e&&(n|=ht),n}function vh(n,e,t){var a=e.pendingProps,i=!1,r=(e.flags&128)!==0,s;if((s=r)||(s=n!==null&&n.memoizedState===null?!1:(He.current&2)!==0),s&&(i=!0,e.flags&=-129),s=(e.flags&32)!==0,e.flags&=-33,n===null){if(An){if(i?Da(e):qa(),(n=re)?(n=Hm(n,Et),n=n!==null&&n.data!=="&"?n:null,n!==null&&(e.memoizedState={dehydrated:n,treeContext:ka!==null?{id:Gt,overflow:Yt}:null,retryLane:536870912,hydrationErrors:null},t=Pf(n),t.return=e,e.child=t,Le=e,re=null)):n=null,n===null)throw Aa(e);return Ac(n)?e.lanes=32:e.lanes=536870912,null}return r=a.children,a=a.fallback,i?(qa(),i=e.mode,r=xl({mode:"hidden",children:r},i),a=si(a,i,t,null),r.return=e,a.return=e,r.sibling=a,e.child=r,a=e.child,a.memoizedState=Au(t),a.childLanes=Mu(n,s,t),e.memoizedState=Ou,es(null,a)):(Da(e),Cu(e,r))}var o=n.memoizedState;if(o!==null){var h=o.dehydrated;if(h!==null)return m1(n,e,r,s,a,h,o,t)}return i?(qa(),i=a.fallback,r=e.mode,o=n.child,h=o.sibling,a=la(o,{mode:"hidden",children:a.children}),a.subtreeFlags=o.subtreeFlags&1206910976,h!==null?i=la(h,i):(i=si(i,r,t,null),i.flags|=2),i.return=e,a.return=e,a.sibling=i,e.child=a,es(null,a),a=e.child,i=n.child.memoizedState,i===null?i=Au(t):(r=i.cachePool,r!==null?(o=xe._currentValue,r=r.parent!==o?{parent:o,pool:o}:r):r=rd(),i={baseLanes:i.baseLanes|t,cachePool:r}),a.memoizedState=i,a.childLanes=Mu(n,s,t),e.memoizedState=Ou,es(n.child,a)):(Da(e),t=n.child,n=t.sibling,t=la(t,{mode:"visible",children:a.children}),t.return=e,t.sibling=null,n!==null&&(s=e.deletions,s===null?(e.deletions=[n],e.flags|=16):s.push(n)),e.child=t,e.memoizedState=null,t)}function Cu(n,e){return e=xl({mode:"visible",children:e},n.mode),e.return=n,n.child=e}function xl(n,e){return n=tt(22,n,null,e),n.lanes=0,n}function Sl(n,e,t){return pi(e,n.child,null,t),n=Cu(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function m1(n,e,t,a,i,r,s,o){if(t)return e.flags&256?(Da(e),e.flags&=-257,Sl(n,e,o)):e.memoizedState!==null?(qa(),e.child=n.child,e.flags|=128,null):(qa(),r=i.fallback,s=e.mode,i=xl({mode:"visible",children:i.children},s),r=si(r,s,o,null),r.flags|=2,i.return=e,r.return=e,i.sibling=r,e.child=i,pi(e,n.child,null,o),i=e.child,i.memoizedState=Au(o),i.childLanes=Mu(n,a,o),e.memoizedState=Ou,es(null,i));if(Da(e),Ac(r)){if(a=r.nextSibling&&r.nextSibling.dataset,a)var h=a.dgst;return a=h,a!==""&&(i=Error(c(419)),i.stack="",i.digest=a,Ir({value:i,source:null,stack:null})),Sl(n,e,o)}if(Ee||ui(n,e,o,!1),a=(o&n.childLanes)!==0,Ee||a){if(za.current!==null)return Sl(n,e,o);if(a=ae,a!==null&&(i=Mr(a,o),i!==0&&i!==s.retryLane))throw s.retryLane=i,ri(n,i),st(a,n,i),Nu;return Oc(r)||Gl(),Sl(n,e,o)}return Oc(r)?(e.flags|=192,e.child=n.child,null):(n=s.treeContext,re=Nt(r.nextSibling),Le=e,An=!0,Oa=null,Et=!1,n!==null&&$f(e,n),e=Cu(e,i.children),e.flags|=134221824,e)}function bh(n,e,t){n.lanes|=e;var a=n.alternate;a!==null&&(a.lanes|=e),el(n.return,e,t)}function yh(n){for(var e=null;n!==null;){var t=n.alternate;t!==null&&cl(t)===null&&(e=n),n=n.sibling}return e}function El(n,e,t,a,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:a,tail:t,tailMode:i,treeForkCount:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=a,s.tail=t,s.tailMode=i,s.treeForkCount=r)}function Lu(n){var e=n.child;for(n.child=null;e!==null;){var t=e.sibling;e.sibling=n.child,n.child=e,e=t}}function Ru(n,e,t){var a=e.pendingProps,i=a.revealOrder,r=a.tail;a=a.children;var s=He.current;if(e.flags&128)return Fr(e,s),null;var o=(s&2)!==0;if(o?(s=s&1|2,e.flags|=128):s&=1,Fr(e,s),i==="backwards"&&n!==null?(Lu(n),Ae(n,e,a,t),Lu(n)):Ae(n,e,a,t),a=An?Yr:0,!o&&n!==null&&(n.flags&128)!==0)n:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&bh(n,t,e);else if(n.tag===19)bh(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break n;for(;n.sibling===null;){if(n.return===null||n.return===e)break n;n=n.return}n.sibling.return=n.return,n=n.sibling}switch(i){case"backwards":t=yh(e.child),t===null?(i=e.child,e.child=null):(i=t.sibling,t.sibling=null,Lu(e)),El(e,!0,i,null,r,a);break;case"unstable_legacy-backwards":for(t=null,i=e.child,e.child=null;i!==null;){if(n=i.alternate,n!==null&&cl(n)===null){e.child=i;break}n=i.sibling,i.sibling=t,t=i,i=n}El(e,!0,t,null,r,a);break;case"together":El(e,!1,null,null,void 0,a);break;case"independent":e.memoizedState=null;break;default:t=yh(e.child),t===null?(i=e.child,e.child=null):(i=t.sibling,t.sibling=null),El(e,!1,i,t,r,a)}return e.child}function wh(n,e,t){var a=e.pendingProps;return Ma(e,e.type,a.value),Ae(n,e,a.children,t),e.child}function ha(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),Ga|=e.lanes,(t&e.childLanes)===0)if(n!==null){if(ui(n,e,t,!1),(t&e.childLanes)===0)return null}else return null;if(n!==null&&e.child!==n.child)throw Error(c(153));if(e.child!==null){for(n=e.child,t=la(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=la(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function ju(n,e){return(n.lanes&e)!==0?!0:(n=n.dependencies,!!(n!==null&&tl(n)))}function p1(n,e,t){switch(e.tag){case 3:ni(e,e.stateNode.containerInfo),Ma(e,xe,n.memoizedState.cache),li();break;case 27:case 5:ki(e);break;case 4:ni(e,e.stateNode.containerInfo);break;case 10:Ma(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,ru(e),null;break;case 13:var a=e.memoizedState;if(a!==null){if(a.dehydrated!==null)return Da(e),e.flags|=128,null;a=ui(n,e,t,!1);var i=e.child.childLanes;return a||(t&i)!==0?vh(n,e,t):(Da(e),n=ha(n,e,t),n!==null?n.sibling:null)}Da(e);break;case 19:if(e.flags&128)return Ru(n,e,t);if(i=(n.flags&128)!==0,a=(t&e.childLanes)!==0,a||(ui(n,e,t,!1),a=(t&e.childLanes)!==0),i){if(a)return Ru(n,e,t);e.flags|=128}if(i=e.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Fr(e,He.current),a)break;return null;case 22:return e.lanes=0,fh(n,e,t,e.pendingProps);case 24:Ma(e,xe,n.memoizedState.cache)}return ha(n,e,t)}function _h(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps)Ee=!0;else{if(!ju(n,t)&&(e.flags&128)===0)return Ee=!1,p1(n,e,t);Ee=(n.flags&131072)!==0}else Ee=!1,An&&(e.flags&1048576)!==0&&Wf(e,Yr,e.index);switch(e.lanes=0,e.tag){case 16:n:{var a=e.pendingProps;if(n=hi(e.elementType),e.type=n,typeof n=="function")Go(n)?(a=vi(n,a),e.tag=1,e=ph(null,e,n,a,t)):(e.tag=0,e=ku(null,e,n,a,t));else{if(n!=null){var i=n.$$typeof;if(i===Y){e.tag=11,e=oh(null,e,n,a,t);break n}else if(i===Mn){e.tag=14,e=uh(null,e,n,a,t);break n}else if(i===ue){e.tag=10,e.type=n,e=wh(null,e,t);break n}}throw e=Ln(n)||n,Error(c(306,e,""))}}return e;case 0:return ku(n,e,e.type,e.pendingProps,t);case 1:return a=e.type,i=vi(a,e.pendingProps),ph(n,e,a,i,t);case 3:n:{if(ni(e,e.stateNode.containerInfo),n===null)throw Error(c(387));a=e.pendingProps;var r=e.memoizedState;i=r.element,nu(n,e),Pr(e,a,null,t);var s=e.memoizedState;if(a=s.cache,Ma(e,xe,a),a!==r.cache&&Jo(e,[xe],t,!0),Zr(),a=s.element,r.isDehydrated)if(r={element:a,isDehydrated:!1,cache:s.cache},e.updateQueue.baseState=r,e.memoizedState=r,e.flags&256){e=gh(n,e,a,t);break n}else if(a!==i){i=_t(Error(c(424)),e),Ir(i),e=gh(n,e,a,t);break n}else for(n=e.stateNode.containerInfo,n.nodeType===9?n=n.body:n=n.nodeName==="HTML"?n.ownerDocument.body:n,re=Nt(n.firstChild),Le=e,An=!0,Oa=null,Et=!0,t=fd(e,null,a,t),e.child=t;t;)t.flags=t.flags&-3|134221824,t=t.sibling;else{if(li(),a===i){e=ha(n,e,t);break n}Ae(n,e,a,t)}e=e.child}return e;case 26:return Pi(n,e),n===null?(t=Qm(e.type,null,e.pendingProps,null))?e.memoizedState=t:An||(e.stateNode=Tm(e.type,e.pendingProps,qt.current,e)):e.memoizedState=Qm(e.type,n.memoizedProps,e.pendingProps,n.memoizedState),null;case 27:return ki(e),n===null&&An&&(a=e.stateNode=Ym(e.type,e.pendingProps,qt.current),Le=e,Et=!0,i=re,Ka(e.type)?(Mc=i,re=Nt(a.firstChild)):re=i),Ae(n,e,e.pendingProps.children,t),Pi(n,e),n===null&&(e.flags|=4194304),e.child;case 5:return n===null&&An&&((i=a=re)&&(a=uv(a,e.type,e.pendingProps,Et),a!==null?(e.stateNode=a,Le=e,re=Nt(a.firstChild),Et=!1,i=!0):i=!1),i||Aa(e)),ki(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,a=r.children,_c(i,r)?a=null:s!==null&&_c(i,s)&&(e.flags|=32),e.memoizedState!==null&&(i=ou(n,e,i1,null,null,t),mr._currentValue=i),Pi(n,e),Ae(n,e,a,t),e.child;case 6:return n===null&&An&&((n=t=re)&&(t=cv(t,e.pendingProps,Et),t!==null?(e.stateNode=t,Le=e,re=null,n=!0):n=!1),n||Aa(e)),null;case 13:return vh(n,e,t);case 4:return ni(e,e.stateNode.containerInfo),a=e.pendingProps,n===null?e.child=pi(e,null,a,t):Ae(n,e,a,t),e.child;case 11:return oh(n,e,e.type,e.pendingProps,t);case 7:return a=e.pendingProps,Pi(n,e),Ae(n,e,a,t),e.child;case 8:return Ae(n,e,e.pendingProps.children,t),e.child;case 12:return Ae(n,e,e.pendingProps.children,t),e.child;case 10:return wh(n,e,t);case 9:return i=e.type._context,a=e.pendingProps.children,ci(e),i=qe(i),a=a(i),e.flags|=1,Ae(n,e,a,t),e.child;case 14:return uh(n,e,e.type,e.pendingProps,t);case 15:return ch(n,e,e.type,e.pendingProps,t);case 19:return Ru(n,e,t);case 31:return h1(n,e,t);case 22:return fh(n,e,t,e.pendingProps);case 24:return ci(e),a=qe(xe),n===null?(i=Fo(),i===null&&(i=ae,r=Zo(),i.pooledCache=r,r.refCount++,r!==null&&(i.pooledCacheLanes|=t),i=r),e.memoizedState={parent:a,cache:i},$o(e),Ma(e,xe,i)):((n.lanes&t)!==0&&(nu(n,e),Pr(e,null,null,t),Zr()),i=n.memoizedState,r=e.memoizedState,i.parent!==a?(i={parent:a,cache:a},e.memoizedState=i,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=i),Ma(e,xe,a)):(a=r.cache,Ma(e,xe,a),a!==i.cache&&Jo(e,[xe],t,!0))),Ae(n,e,e.pendingProps.children,t),e.child;case 30:return e.stateNode===null&&(e.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=e.pendingProps,a.name!=null&&a.name!=="auto"?e.flags|=n===null?18882560:18874368:An&&$s(e),n!==null&&n.memoizedProps.name!==a.name?e.flags|=4194816:Pi(n,e),Ae(n,e,a.children,t),e.child;case 29:throw e.pendingProps}throw Error(c(156,e.tag))}function ma(n){n.flags|=4}function zu(n,e,t,a,i){var r;if((r=(n.mode&32)!==0)&&(r=t===null?Pm(e,a):Pm(e,a)&&(a.src!==t.src||a.srcSet!==t.srcSet)),r){if(n.flags|=16777216,(i&335544128)===i)if(n.stateNode.complete)n.flags|=8192;else if(tm())n.flags|=8192;else throw mi=sl,Wo}else n.flags&=-16777217}function xh(n,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)n.flags&=-16777217;else if(n.flags|=16777216,!Fm(e))if(tm())n.flags|=8192;else throw mi=sl,Wo}function Tl(n,e){e!==null&&(n.flags|=4),n.flags&16384&&(e=n.tag!==22?Ar():536870912,n.lanes|=e,er|=e)}function ts(n,e){if(!An)switch(n.tailMode){case"visible":break;case"collapsed":for(var t=n.tail,a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:a.sibling=null;break;default:for(e=n.tail,t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null}}function se(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,a=0;if(e)for(var i=n.child;i!==null;)t|=i.lanes|i.childLanes,a|=i.subtreeFlags&1206910976,a|=i.flags&1206910976,i.return=n,i=i.sibling;else for(i=n.child;i!==null;)t|=i.lanes|i.childLanes,a|=i.subtreeFlags,a|=i.flags,i.return=n,i=i.sibling;return n.subtreeFlags|=a,n.childLanes=t,e}function g1(n,e,t){var a=e.pendingProps;switch(Vo(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return se(e),null;case 1:return se(e),null;case 3:return t=e.stateNode,a=null,n!==null&&(a=n.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),ca(xe),We(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(n===null||n.child===null)&&(Ii(e)?ma(e):n===null||n.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,Qo())),se(e),null;case 26:var i=e.type,r=e.memoizedState;return n===null?(ma(e),r!==null?(se(e),xh(e,r)):(se(e),zu(e,i,null,a,t))):r?r!==n.memoizedState?(ma(e),se(e),xh(e,r)):(se(e),e.flags&=-16777217):(n=n.memoizedProps,n!==a&&ma(e),se(e),zu(e,i,n,a,t)),null;case 27:if(Ot(e),t=qt.current,i=e.type,n!==null&&e.stateNode!=null)n.memoizedProps!==a&&ma(e);else{if(!a){if(e.stateNode===null)throw Error(c(166));return se(e),e.subtreeFlags&=-33554433,null}n=vt.current,Ii(e)?nd(e):(n=Ym(i,a,t),e.stateNode=n,ma(e))}return se(e),e.subtreeFlags&=-33554433,null;case 5:if(Ot(e),i=e.type,n!==null&&e.stateNode!=null)n.memoizedProps!==a&&ma(e);else{if(!a){if(e.stateNode===null)throw Error(c(166));return se(e),e.subtreeFlags&=-33554433,null}if(r=vt.current,Ii(e))nd(e);else{var s=hs(qt.current);switch(r){case 1:r=s.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:r=s.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":r=s.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":r=s.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":r=s.createElement("div"),r.innerHTML="<script><\/script>",r=r.removeChild(r.firstChild);break;case"select":r=typeof a.is=="string"?s.createElement("select",{is:a.is}):s.createElement("select"),a.multiple?r.multiple=!0:a.size&&(r.size=a.size);break;default:r=typeof a.is=="string"?s.createElement(i,{is:a.is}):s.createElement(i)}}r[Oe]=e,r[D]=a;n:for(s=e.child;s!==null;){if(s.tag===5||s.tag===6)r.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===e)break n;for(;s.sibling===null;){if(s.return===null||s.return===e)break n;s=s.return}s.sibling.return=s.return,s=s.sibling}e.stateNode=r;n:switch(Ge(r,i,a),i){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break n;case"img":a=!0;break n;default:a=!1}a&&ma(e)}}return se(e),e.subtreeFlags&=-33554433,zu(e,e.type,n===null?null:n.memoizedProps,e.pendingProps,t),null;case 6:if(n&&e.stateNode!=null)n.memoizedProps!==a&&ma(e);else{if(typeof a!="string"&&e.stateNode===null)throw Error(c(166));if(n=qt.current,Ii(e)){if(n=e.stateNode,t=e.memoizedProps,a=null,i=Le,i!==null)switch(i.tag){case 27:case 5:a=i.memoizedProps}n[Oe]=e,n=!!(n.nodeValue===t||a!==null&&a.suppressHydrationWarning===!0||_m(n.nodeValue,t)),n||Aa(e,!0)}else n=hs(n).createTextNode(a),n[Oe]=e,e.stateNode=n}return se(e),null;case 31:if(t=e.memoizedState,n===null||n.memoizedState!==null){if(a=Ii(e),t!==null){if(n===null){if(!a)throw Error(c(318));if(n=e.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(c(557));n[Oe]=e}else li(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;se(e),n=!1}else t=Qo(),n!==null&&n.memoizedState!==null&&(n.memoizedState.hydrationErrors=t),n=!0;if(!n)return e.flags&256?(ct(e),e):(ct(e),null);if((e.flags&128)!==0)throw Error(c(558))}return se(e),null;case 13:if(a=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(i=Ii(e),a!==null&&a.dehydrated!==null){if(n===null){if(!i)throw Error(c(318));if(i=e.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(c(317));i[Oe]=e}else li(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;se(e),i=!1}else i=Qo(),n!==null&&n.memoizedState!==null&&(n.memoizedState.hydrationErrors=i),i=!0;if(!i)return e.flags&256?(ct(e),e):(ct(e),null)}return ct(e),(e.flags&128)!==0?(e.lanes=t,e):(t=a!==null,n=n!==null&&n.memoizedState!==null,t&&(a=e.child,i=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(i=a.alternate.memoizedState.cachePool.pool),r=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(r=a.memoizedState.cachePool.pool),r!==i&&(a.flags|=2048)),t!==n&&t&&(e.child.flags|=8192),Tl(e,e.updateQueue),se(e),null);case 4:return We(),n===null&&gc(e.stateNode.containerInfo),e.flags|=67108864,se(e),null;case 10:return ca(e.type),se(e),null;case 19:if(su(e),a=e.memoizedState,a===null)return se(e),null;if(i=(e.flags&128)!==0,r=a.rendering,r===null)if(i)ts(a,!1);else{if(pe!==0||n!==null&&(n.flags&128)!==0)for(n=e.child;n!==null;){if(r=cl(n),r!==null){for(e.flags|=128,ts(a,!1),n=r.updateQueue,e.updateQueue=n,Tl(e,n),e.subtreeFlags=0,n=t,t=e.child;t!==null;)Zf(t,n),t=t.sibling;return Fr(e,He.current&1|2),An&&oa(e,a.treeForkCount),e.child}n=n.sibling}a.tail!==null&&Ve()>ql&&(e.flags|=128,i=!0,ts(a,!1),e.lanes=4194304)}else{if(!i)if(n=cl(r),n!==null){if(e.flags|=128,i=!0,n=n.updateQueue,e.updateQueue=n,Tl(e,n),ts(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!r.alternate&&!An)return se(e),null}else 2*Ve()-a.renderingStartTime>ql&&t!==536870912&&(e.flags|=128,i=!0,ts(a,!1),e.lanes=4194304);a.isBackwards?(r.sibling=e.child,e.child=r):(n=a.last,n!==null?n.sibling=r:e.child=r,a.last=r)}if(a.tail!==null){n=a.tail;n:{for(t=n;t!==null;){if(t.alternate!==null){t=!1;break n}t=t.sibling}t=!0}return a.rendering=n,a.tail=n.sibling,a.renderingStartTime=Ve(),n.sibling=null,r=He.current,r=i?r&1|2:r&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!t||An?Fr(e,r):(t=r,$n(Be,e),$n(He,t),Ke===null&&(Ke=e)),An&&oa(e,a.treeForkCount),n}return se(e),null;case 22:case 23:return ct(e),iu(),a=e.memoizedState!==null,n!==null?n.memoizedState!==null!==a&&(e.flags|=8192):a&&(e.flags|=8192),a?(t&536870912)!==0&&(e.flags&128)===0&&(se(e),e.subtreeFlags&6&&(e.flags|=8192)):se(e),t=e.updateQueue,t!==null&&Tl(e,t.retryQueue),t=null,n!==null&&n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),a=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),a!==t&&(e.flags|=2048),n!==null&&ke(di),null;case 24:return t=null,n!==null&&(t=n.memoizedState.cache),e.memoizedState.cache!==t&&(e.flags|=2048),ca(xe),se(e),null;case 25:return null;case 30:return e.flags|=33554432,se(e),null}throw Error(c(156,e.tag))}function v1(n,e){switch(Vo(e),e.tag){case 1:return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return ca(xe),We(),n=e.flags,(n&65536)!==0&&(n&128)===0?(e.flags=n&-65537|128,e):null;case 26:case 27:case 5:return Ot(e),null;case 31:if(e.memoizedState!==null){if(ct(e),e.alternate===null)throw Error(c(340));li()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 13:if(ct(e),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(c(340));li()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return su(e),n=e.flags,n&65536?(e.flags=n&-65537|128,n=e.memoizedState,n!==null&&(n.rendering=null,n.tail=null),e.flags|=4,e):null;case 4:return We(),null;case 10:return ca(e.type),null;case 22:case 23:return ct(e),iu(),n!==null&&ke(di),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 24:return ca(xe),null;case 25:return null;default:return null}}function Sh(n,e){switch(Vo(e),e.tag){case 3:ca(xe),We();break;case 26:case 27:case 5:Ot(e);break;case 4:We();break;case 31:e.memoizedState!==null&&ct(e);break;case 13:ct(e);break;case 19:su(e);break;case 10:ca(e.type);break;case 22:case 23:ct(e),iu(),n!==null&&ke(di);break;case 24:ca(xe)}}function as(n,e){try{var t=e.updateQueue,a=t!==null?t.lastEffect:null;if(a!==null){var i=a.next;t=i;do{if((t.tag&n)===n){a=void 0;var r=t.create,s=t.inst;a=r(),s.destroy=a}t=t.next}while(t!==i)}}catch(o){Fn(e,e.return,o)}}function Ba(n,e,t){try{var a=e.updateQueue,i=a!==null?a.lastEffect:null;if(i!==null){var r=i.next;a=r;do{if((a.tag&n)===n){var s=a.inst,o=s.destroy;if(o!==void 0){s.destroy=void 0,i=e;var h=t,_=o;try{_()}catch(T){Fn(i,h,T)}}}a=a.next}while(a!==r)}}catch(T){Fn(e,e.return,T)}}function Eh(n){var e=n.updateQueue;if(e!==null){var t=n.stateNode;try{hd(e,t)}catch(a){Fn(n,n.return,a)}}}function Th(n,e,t){t.props=vi(n.type,n.memoizedProps),t.state=n.memoizedState;try{t.componentWillUnmount()}catch(a){Fn(n,e,a)}}function It(n,e){try{var t=n.ref;if(t!==null){switch(n.tag){case 26:case 27:case 5:var a=n.stateNode;break;case 30:var i=n.stateNode,r=ra(n.memoizedProps,i);(i.ref===null||i.ref.name!==r)&&(i.ref=Lm(r)),a=i.ref;break;case 7:if(n.stateNode===null){var s=new pt(n);v(n.child,!1,lv,s,void 0,void 0),n.stateNode=s}a=n.stateNode;break;default:a=n.stateNode}typeof t=="function"?n.refCleanup=t(a):t.current=a}}catch(o){Fn(n,e,o)}}function Ue(n,e){var t=n.ref,a=n.refCleanup;if(t!==null)if(typeof a=="function")try{a()}catch(i){Fn(n,e,i)}finally{n.refCleanup=null,n=n.alternate,n!=null&&(n.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(i){Fn(n,e,i)}else t.current=null}function Nl(n,e){if((n.tag===5||n.tag===27||n.tag===6)&&n.alternate===null&&e!==null)for(var t=0;t<e.length;t++)Bm(n.stateNode,e[t])}function Nh(n){for(var e=n.return;e!==null&&(qu(e)&&Bm(n.stateNode,e.stateNode),!Du(e));)e=e.return}function is(n){for(var e=n.return;e!==null&&(qu(e)&&ov(n.stateNode,e.stateNode),!Du(e));)e=e.return}function Du(n){return n.tag===5||n.tag===3||n.tag===27}function qu(n){return n&&n.tag===7&&n.stateNode!==null}function Bu(n){var e=n.type,t=n.memoizedProps,a=n.stateNode;try{n:switch(e){case"button":case"input":case"select":case"textarea":t.autoFocus&&a.focus();break n;case"img":t.src?a.src=t.src:t.srcSet&&(a.srcset=t.srcSet)}}catch(i){Fn(n,n.return,i)}}function Hu(n,e,t){try{var a=n.stateNode;I1(a,n.type,t,e),a[D]=e}catch(i){Fn(n,n.return,i)}}function kh(n){return n.tag===5||n.tag===3||n.tag===26||n.tag===27&&Ka(n.type)||n.tag===4}function Uu(n){n:for(;;){for(;n.sibling===null;){if(n.return===null||kh(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.tag===27&&Ka(n.type)||n.flags&2||n.child===null||n.tag===4)continue n;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Gu(n,e,t,a){var i=n.tag;if(i===5||i===6)i=n.stateNode,e?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(i,e):(e=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,e.appendChild(i),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Ut)),Nl(n,a),Hn=!0;else if(i!==4&&(i===27&&(Nl(n,a),a=null,Ka(n.type)&&(t=n.stateNode,e=null)),n=n.child,n!==null))for(Gu(n,e,t,a),n=n.sibling;n!==null;)Gu(n,e,t,a),n=n.sibling}function kl(n,e,t,a){var i=n.tag;if(i===5||i===6)i=n.stateNode,e?t.insertBefore(i,e):t.appendChild(i),Nl(n,a),Hn=!0;else if(i!==4&&(i===27&&(Nl(n,a),a=null,Ka(n.type)&&(t=n.stateNode)),n=n.child,n!==null))for(kl(n,e,t,a),n=n.sibling;n!==null;)kl(n,e,t,a),n=n.sibling}function Oh(n){var e=n.stateNode,t=n.memoizedProps;try{for(var a=n.type,i=e.attributes;i.length;)e.removeAttributeNode(i[0]);Ge(e,a,t),e[Oe]=n,e[D]=t}catch(r){Fn(n,n.return,r)}}var Ol=!1,ft=null;function Ah(n){(n.tag===30||(n.subtreeFlags&33554432)!==0)&&(Ol=!0)}var Vt=null;function Mh(){var n=Vt;return Vt=null,n}var at=0;function Fi(n,e,t,a,i){return at=0,Ch(n.child,e,t,a,i)}function Ch(n,e,t,a,i){for(var r=!1;n!==null;){if(n.tag===5){var s=n.stateNode;if(a!==null){var o=Ec(s);a.push(o),o.view&&(r=!0)}else r||Ec(s).view&&(r=!0);Ol=!0,Mm(s,at===0?e:e+"_"+at,t),at++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&i||Ch(n.child,e,t,a,i)&&(r=!0));n=n.sibling}return r}function Kt(n,e){for(;n!==null;)n.tag===5?Cm(n.stateNode,n.memoizedProps):(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&e||Kt(n.child,e)),n=n.sibling}function Al(n){if((n.subtreeFlags&18874368)!==0)for(n=n.child;n!==null;){if((n.tag!==22||n.memoizedState===null)&&(Al(n),n.tag===30&&(n.flags&18874368)!==0&&n.stateNode.paired)){var e=n.memoizedProps;if(e.name==null||e.name==="auto")throw Error(c(544));var t=e.name;e=sa(e.default,e.share),e!=="none"&&(Fi(n,t,e,null,!1)||Kt(n.child,!1))}n=n.sibling}}function Yu(n,e){if(n.tag===30){var t=n.stateNode,a=n.memoizedProps,i=ra(a,t),r=sa(a.default,t.paired?a.share:a.enter);r!=="none"?Fi(n,i,r,null,!1)?(Al(n),t.paired||e||rr(n,a.onEnter)):Kt(n.child,!1):Al(n)}else if((n.subtreeFlags&33554432)!==0)for(n=n.child;n!==null;)Yu(n,e),n=n.sibling;else Al(n)}function Iu(n){if(ft!==null&&ft.size!==0){var e=ft;if((n.subtreeFlags&18874368)!==0)for(n=n.child;n!==null;){if(n.tag!==22||n.memoizedState===null){if(n.tag===30&&(n.flags&18874368)!==0){var t=n.memoizedProps,a=t.name;if(a!=null&&a!=="auto"){var i=e.get(a);if(i!==void 0){var r=sa(t.default,t.share);if(r!=="none"&&(Fi(n,a,r,null,!1)?(r=n.stateNode,i.paired=r,r.paired=i,rr(n,t.onShare)):Kt(n.child,!1)),e.delete(a),e.size===0)break}}}Iu(n)}n=n.sibling}}}function Vu(n){if(n.tag===30){var e=n.memoizedProps,t=ra(e,n.stateNode),a=ft!==null?ft.get(t):void 0,i=sa(e.default,a!==void 0?e.share:e.exit);i!=="none"&&(Fi(n,t,i,null,!1)?a!==void 0?(i=n.stateNode,a.paired=i,i.paired=a,ft.delete(t),rr(n,e.onShare)):rr(n,e.onExit):Kt(n.child,!1)),ft!==null&&Iu(n)}else if((n.subtreeFlags&33554432)!==0)for(n=n.child;n!==null;)Vu(n),n=n.sibling;else ft!==null&&Iu(n)}function Lh(n){for(n=n.child;n!==null;){if(n.tag===30){var e=n.memoizedProps,t=ra(e,n.stateNode);e=sa(e.default,e.update),n.flags&=-5,e!=="none"&&Fi(n,t,e,n.memoizedState=[],!1)}else(n.subtreeFlags&33554432)!==0&&Lh(n);n=n.sibling}}function Ku(n){if((n.subtreeFlags&18874368)!==0)for(n=n.child;n!==null;){if(n.tag!==22||n.memoizedState===null){if(n.tag===30&&(n.flags&18874368)!==0){var e=n.stateNode;e.paired!==null&&(e.paired=null,Kt(n.child,!1))}Ku(n)}n=n.sibling}}function Ml(n){if(n.tag===30)n.stateNode.paired=null,Kt(n.child,!1),Ku(n);else if((n.subtreeFlags&33554432)!==0)for(n=n.child;n!==null;)Ml(n),n=n.sibling;else Ku(n)}function Rh(n){for(n=n.child;n!==null;)n.tag===30?Kt(n.child,!1):(n.subtreeFlags&33554432)!==0&&Rh(n),n=n.sibling}function Qu(n,e,t,a,i,r,s){for(var o=!1;e!==null;){if(e.tag===5){var h=e.stateNode;if(r!==null&&at<r.length){var _=r[at],T=Ec(h);(_.view||T.view)&&(o=!0);var M;if(M=(n.flags&4)===0)if(T.clip)M=!0;else{M=_.rect;var y=T.rect;M=M.y!==y.y||M.x!==y.x||M.height!==y.height||M.width!==y.width}M&&(n.flags|=4),T.abs?T=!_.abs:(_=_.rect,T=T.rect,T=_.height!==T.height||_.width!==T.width),T&&(n.flags|=32)}else n.flags|=32;(n.flags&4)!==0&&Mm(h,at===0?t:t+"_"+at,i),o&&(n.flags&4)!==0||(Vt===null&&(Vt=[]),Vt.push(h,at===0?a:a+"_"+at,e.memoizedProps)),at++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&s?n.flags|=e.flags&32:Qu(n,e.child,t,a,i,r,s)&&(o=!0));e=e.sibling}return o}function jh(n,e){for(n=n.child;n!==null;){if(n.tag===30){var t=n.memoizedProps,a=n.stateNode,i=ra(t,a),r=sa(t.default,t.update),s;s=n.memoizedState,n.memoizedState=null,a=n;var o=n.child;at=0,i=Qu(a,o,i,i,r,s,!1),(n.flags&4)!==0&&i&&rr(n,t.onUpdate)}else(n.subtreeFlags&33554432)!==0&&jh(n);n=n.sibling}}var Re=!1,Xn=!1,Qt=!1,Xu=!1,zh=typeof WeakSet=="function"?WeakSet:Set,je=null,Xt=!1,rs=!1,Cl=!1,Ju=!1;function b1(n,e,t){if(n=n.containerInfo,yc=pr,n=Hf(n),jo(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else n:{a=(a=n.ownerDocument)&&a.defaultView||window;var i=a.getSelection&&a.getSelection();if(i&&i.rangeCount!==0){a=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{a.nodeType,s.nodeType}catch{a=null;break n}var o=0,h=-1,_=-1,T=0,M=0,y=n,E=null;e:for(;;){for(var V;y!==a||r!==0&&y.nodeType!==3||(h=o+r),y!==s||i!==0&&y.nodeType!==3||(_=o+i),y.nodeType===3&&(o+=y.nodeValue.length),(V=y.firstChild)!==null;)E=y,y=V;for(;;){if(y===n)break e;if(E===a&&++T===r&&(h=o),E===s&&++M===i&&(_=o),(V=y.nextSibling)!==null)break;y=E,E=y.parentNode}y=V}a=h===-1||_===-1?null:{start:h,end:_}}else a=null}a=a||{start:0,end:0}}else a=null;for(wc={focusedElem:n,selectionRange:a},pr=!1,t=(t&335544064)===t,je=e,e=t?9270:1024;je!==null;){if(n=je,t&&(a=n.deletions,a!==null))for(r=0;r<a.length;r++)t&&Vu(a[r]);if(n.alternate===null&&(n.flags&2)!==0)t&&Ah(n),Ll(t);else{if(n.tag===22){if(a=n.alternate,n.memoizedState!==null){a!==null&&a.memoizedState===null&&t&&Vu(a),Ll(t);continue}else if(a!==null&&a.memoizedState!==null){t&&Ah(n),Ll(t);continue}}a=n.child,(n.subtreeFlags&e)!==0&&a!==null?(a.return=n,je=a):(t&&Lh(n),Ll(t))}}ft=null}function Ll(n){for(;je!==null;){var e=je,t=n,a=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 15:break;case 1:if((i&1024)!==0&&a!==null){t=void 0,i=a.memoizedProps,a=a.memoizedState;var r=e.stateNode;try{var s=vi(e.type,i);t=r.getSnapshotBeforeUpdate(s,a),r.__reactInternalSnapshotBeforeUpdate=t}catch(o){Fn(e,e.return,o)}}break;case 3:if((i&1024)!==0){if(a=e.stateNode.containerInfo,t=a.nodeType,t===9)kc(a);else if(t===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":kc(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:t&&a!==null&&(t=ra(a.memoizedProps,a.stateNode),i=e.memoizedProps,i=sa(i.default,i.update),i!=="none"&&Fi(a,t,i,a.memoizedState=[],!0));break;default:if((i&1024)!==0)throw Error(c(163))}if(a=e.sibling,a!==null){a.return=e.return,je=a;break}je=e.return}}function Dh(n,e,t){var a=t.flags;switch(t.tag){case 0:case 11:case 15:Jt(n,t),a&4&&as(5,t);break;case 1:if(Jt(n,t),a&4)if(n=t.stateNode,e===null)try{n.componentDidMount()}catch(s){Fn(t,t.return,s)}else{var i=vi(t.type,e.memoizedProps);e=e.memoizedState;try{n.componentDidUpdate(i,e,n.__reactInternalSnapshotBeforeUpdate)}catch(s){Fn(t,t.return,s)}}a&64&&Eh(t),a&512&&It(t,t.return);break;case 3:if(Jt(n,t),a&64&&(n=t.updateQueue,n!==null)){if(e=null,t.child!==null)switch(t.child.tag){case 27:case 5:e=t.child.stateNode;break;case 1:e=t.child.stateNode}try{hd(n,e)}catch(s){Fn(t,t.return,s)}}break;case 27:e===null&&a&4&&Oh(t);case 26:case 5:Jt(n,t),e===null&&a&4&&Bu(t),a&512&&It(t,t.return);break;case 12:Jt(n,t);break;case 31:Jt(n,t),a&4&&Uh(n,t);break;case 13:Jt(n,t),a&4&&Gh(n,t),a&64&&(n=t.memoizedState,n!==null&&(n=n.dehydrated,n!==null&&(t=M1.bind(null,t),fv(n,t))));break;case 22:if(a=t.memoizedState!==null||Re,!a){var r=e!==null&&e.memoizedState!==null||Xn;e=Re,i=Xn,Re=a,(Xn=r)&&!i?(a=2,(t.subtreeFlags&8772)!==0&&(a|=1),jt(n,t,a)):Jt(n,t),Re=e,Xn=i}break;case 30:Jt(n,t),a&512&&It(t,t.return);break;case 7:a&512&&It(t,t.return);default:Jt(n,t)}}function Zu(n,e){for(n=n.child;n!==null;)qh(n,e),n=n.sibling}function qh(n,e){switch(n.tag){case 5:case 26:try{var t=n.stateNode;if(e){var a=t.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var i=n.stateNode,r=n.memoizedProps.style,s=r!=null&&r.hasOwnProperty("display")?r.display:null;i.style.display=s==null||typeof s=="boolean"?"":(""+s).trim()}}catch(h){Fn(n,n.return,h)}Pu(n,e);break;case 6:try{n.stateNode.nodeValue=e?"":n.memoizedProps,Hn=!0}catch(h){Fn(n,n.return,h)}break;case 18:try{var o=n.stateNode;e?Am(o,!0):Am(n.stateNode,!1)}catch(h){Fn(n,n.return,h)}break;case 22:case 23:n.memoizedState===null&&Zu(n,e);break;default:Zu(n,e)}}function Pu(n,e){if(n.subtreeFlags&67108864)for(n=n.child;n!==null;){n:{var t=n,a=e;switch(t.tag){case 4:qh(t,a);break n;case 22:t.memoizedState===null&&Pu(t,a);break n;default:Pu(t,a)}}n=n.sibling}}function Bh(n){var e=n.alternate;e!==null&&(n.alternate=null,Bh(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&Me(e)),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}var ce=null,it=!1;function Lt(n,e,t){for(t=t.child;t!==null;)Hh(n,e,t),t=t.sibling}function Hh(n,e,t){if(Bn&&typeof Bn.onCommitFiberUnmount=="function")try{Bn.onCommitFiberUnmount(te,t)}catch{}switch(t.tag){case 26:Xn||Ue(t,e),Lt(n,e,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&!Xn&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:Xn||Ue(t,e),is(t);var a=ce,i=it;Ka(t.type)&&(ce=t.stateNode,it=!1),Lt(n,e,t),Im(t.stateNode,t.type,t.memoizedProps),ce=a,it=i;break;case 5:Xn||Ue(t,e),is(t);case 6:if(t.tag===6&&is(t),a=ce,i=it,ce=null,Lt(n,e,t),ce=a,it=i,ce!==null)if(it)try{(ce.nodeType===9?ce.body:ce.nodeName==="HTML"?ce.ownerDocument.body:ce).removeChild(t.stateNode),Hn=!0}catch(r){Fn(t,e,r)}else try{ce.removeChild(t.stateNode),Hn=!0}catch(r){Fn(t,e,r)}break;case 18:ce!==null&&(it?(n=ce,Om(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.stateNode),gr(n)):Om(ce,t.stateNode));break;case 4:a=ce,i=it,ce=t.stateNode.containerInfo,it=!0,Lt(n,e,t),ce=a,it=i;break;case 0:case 11:case 14:case 15:Ba(2,t,e),Xn||Ba(4,t,e),Lt(n,e,t);break;case 1:Xn||(Ue(t,e),a=t.stateNode,typeof a.componentWillUnmount=="function"&&Th(t,e,a)),Lt(n,e,t);break;case 21:Lt(n,e,t);break;case 22:Xn=(a=Xn)||t.memoizedState!==null,Lt(n,e,t),Xn=a;break;case 30:Ue(t,e),Lt(n,e,t);break;case 7:Xn||Ue(t,e),Lt(n,e,t);break;default:Lt(n,e,t)}}function Uh(n,e){if(e.memoizedState===null&&(n=e.alternate,n!==null&&(n=n.memoizedState,n!==null))){n=n.dehydrated;try{gr(n)}catch(t){Fn(e,e.return,t)}}}function Gh(n,e){if(e.memoizedState===null&&(n=e.alternate,n!==null&&(n=n.memoizedState,n!==null&&(n=n.dehydrated,n!==null))))try{gr(n)}catch(t){Fn(e,e.return,t)}}function y1(n){switch(n.tag){case 31:case 13:case 19:var e=n.stateNode;return e===null&&(e=n.stateNode=new zh),e;case 22:return n=n.stateNode,e=n._retryCache,e===null&&(e=n._retryCache=new zh),e;default:throw Error(c(435,n.tag))}}function Rl(n,e){var t=y1(n);e.forEach(function(a){if(!t.has(a)){t.add(a);var i=C1.bind(null,n,a);a.then(i,i)}})}function Je(n,e,t){var a=e.deletions;if(a!==null)for(var i=0;i<a.length;i++){var r=a[i],s=n,o=e,h=o;n:for(;h!==null;){switch(h.tag){case 27:if(Ka(h.type)){ce=h.stateNode,it=!1;break n}break;case 5:ce=h.stateNode,it=!1;break n;case 3:case 4:ce=h.stateNode.containerInfo,it=!0;break n}h=h.return}if(ce===null)throw Error(c(160));Hh(s,o,r),ce=null,it=!1,s=r.alternate,s!==null&&(s.return=null),r.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)Yh(e,n,t),e=e.sibling}var Rt=null;function Yh(n,e,t){var a=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(i&4&&(a=n.updateQueue,a=a!==null?a.events:null,a!==null))for(var r=0;r<a.length;r++){var s=a[r];s.ref.impl=s.nextImpl}Je(e,n,t),Ze(n),i&4&&(Ba(3,n,n.return),as(3,n),Ba(5,n,n.return));break;case 1:Je(e,n,t),Ze(n),i&512&&(Xn||a===null||Ue(a,a.return)),i&64&&Re&&(n=n.updateQueue,n!==null&&(e=n.callbacks,e!==null&&(t=n.shared.hiddenCallbacks,n.shared.hiddenCallbacks=t===null?e:t.concat(e))));break;case 26:if(r=Rt,Je(e,n,t),Ze(n),i&512&&(Xn||a===null||Ue(a,a.return)),i&4)if(i=a!==null?a.memoizedState:null,t=n.memoizedState,a===null)if(t===null)if(n.stateNode===null)if(Re)n.stateNode=Tm(n.type,n.memoizedProps,e.containerInfo,n);else{n:{e=n.type,t=n.memoizedProps,i=r.ownerDocument||r;e:switch(e){case"title":a=i.getElementsByTagName("title")[0],(!a||a[et]||a[Oe]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=i.createElement(e),i.head.insertBefore(a,i.querySelector("head > title"))),Ge(a,e,t),a[Oe]=n,we(a),e=a;break n;case"link":if(r=Zm("link","href",i).get(e+(t.href||""))){for(s=0;s<r.length;s++)if(a=r[s],a.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&a.getAttribute("rel")===(t.rel==null?null:t.rel)&&a.getAttribute("title")===(t.title==null?null:t.title)&&a.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){r.splice(s,1);break e}}a=i.createElement(e),Ge(a,e,t),i.head.appendChild(a);break;case"meta":if(r=Zm("meta","content",i).get(e+(t.content||""))){for(s=0;s<r.length;s++)if(a=r[s],a.getAttribute("content")===(t.content==null?null:""+t.content)&&a.getAttribute("name")===(t.name==null?null:t.name)&&a.getAttribute("property")===(t.property==null?null:t.property)&&a.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&a.getAttribute("charset")===(t.charSet==null?null:t.charSet)){r.splice(s,1);break e}}a=i.createElement(e),Ge(a,e,t),i.head.appendChild(a);break;default:throw Error(c(468,e))}a[Oe]=n,we(a),e=a}n.stateNode=e}else Re||jc(r,n.type,n.stateNode);else n.stateNode=Jm(r,t,n.memoizedProps);else i!==t?(i===null?(e=a.stateNode,e===null||Xn||e.parentNode.removeChild(e)):i.count--,t===null?Re||jc(r,n.type,n.stateNode):Jm(r,t,n.memoizedProps)):t===null&&n.stateNode!==null&&Hu(n,n.memoizedProps,a.memoizedProps);break;case 27:Je(e,n,t),Ze(n),i&512&&(Xn||a===null||Ue(a,a.return)),a!==null&&i&4&&Hu(n,n.memoizedProps,a.memoizedProps);break;case 5:if(r=Qt,Qt=!1,Je(e,n,t),Qt=r,Ze(n),i&512&&(Xn||a===null||Ue(a,a.return)),n.flags&32){e=n.stateNode;try{Ri(e,""),Hn=!0}catch(T){Fn(n,n.return,T)}}i&4&&n.stateNode!=null&&(e=n.memoizedProps,Hu(n,e,a!==null?a.memoizedProps:e)),i&1024&&(Xu=!0);break;case 6:if(Je(e,n,t),Ze(n),i&4){if(n.stateNode===null)throw Error(c(162));e=n.memoizedProps,t=n.stateNode;try{t.nodeValue=e,Hn=!0}catch(T){Fn(n,n.return,T)}}break;case 3:if(Hn=!1,Jl=null,r=Rt,Rt=ms(e.containerInfo),Je(e,n,t),Rt=r,Ze(n),i&4&&a!==null&&a.memoizedState.isDehydrated)try{gr(e.containerInfo)}catch(T){Fn(n,n.return,T)}Xu&&(Xu=!1,Ih(n)),Hn=!1;break;case 4:i=Qt,Qt=Re,a=_e(),r=Rt,Rt=ms(n.stateNode.containerInfo),Je(e,n,t),Ze(n),Rt=r,Hn&&rs&&(Cl=!0),Hn=a,Qt=i;break;case 12:Je(e,n,t),Ze(n);break;case 31:Je(e,n,t),Ze(n),i&4&&(e=n.updateQueue,e!==null&&(n.updateQueue=null,Rl(n,e)));break;case 13:Je(e,n,t),Ze(n),n.child.flags&8192&&n.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Dl=Ve()),i&4&&(e=n.updateQueue,e!==null&&(n.updateQueue=null,Rl(n,e)));break;case 22:r=n.memoizedState!==null,s=a!==null&&a.memoizedState!==null;var o=Re,h=Xn,_=Qt;Re=o||r,Qt=_||r,Xn=h||s,Je(e,n,t),Xn=h,Qt=_,Re=o,Ze(n),i&8192&&(e=n.stateNode,e._visibility=r?e._visibility&-2:e._visibility|1,!r||a===null||s||Re||Xn||(e=s||Xn,t=Re,a=Xn,Re=r||Re,Xn=e,Ha(n,2),Re=t,Xn=a),!r&&Qt||Zu(n,r)),i&4&&(e=n.updateQueue,e!==null&&(t=e.retryQueue,t!==null&&(e.retryQueue=null,Rl(n,t))));break;case 19:Je(e,n,t),Ze(n),i&4&&(e=n.updateQueue,e!==null&&(n.updateQueue=null,Rl(n,e)));break;case 30:i&512&&(Xn||a===null||Ue(a,a.return)),i=_e(),r=rs,s=(t&335544064)===t,o=n.memoizedProps,rs=s&&sa(o.default,o.update)!=="none",Je(e,n,t),Ze(n),s&&a!==null&&Hn&&(n.flags|=4),rs=r,Hn=i;break;case 21:break;case 7:i&512&&(Xn||a===null||Ue(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=n);default:Je(e,n,t),Ze(n)}}function Ze(n){var e=n.flags;if(e&2){try{for(var t,a=n.return;a!==null;){if(kh(a)){t=a;break}a=a.return}a=null;for(var i=n.return;i!==null;){if(qu(i)){var r=i.stateNode;a===null?a=[r]:a.push(r)}if(Du(i))break;i=i.return}var s=a;if(t==null)throw Error(c(160));switch(t.tag){case 27:var o=t.stateNode,h=Uu(n);kl(n,h,o,s);break;case 5:var _=t.stateNode;t.flags&32&&(Ri(_,""),t.flags&=-33);var T=Uu(n);kl(n,T,_,s);break;case 3:case 4:var M=t.stateNode.containerInfo,y=Uu(n);Gu(n,y,M,s);break;default:throw Error(c(161))}}catch(E){Fn(n,n.return,E)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function Ih(n){if(n.subtreeFlags&1024)for(n=n.child;n!==null;){var e=n;Ih(e),e.tag===5&&e.flags&1024&&(e=e.stateNode,pr=!0,e.reset(),pr=!1),n=n.sibling}}function Wi(n,e){if(e.subtreeFlags&9270)for(e=e.child;e!==null;)Vh(e,n),e=e.sibling;else jh(e)}function Vh(n,e){var t=n.alternate;if(t===null)Yu(n,!1);else switch(n.tag){case 3:if(Ju=Xt=!1,Mh(),Wi(e,n),!Xt&&!Cl){if(n=Vt,n!==null)for(var a=0;a<n.length;a+=3){t=n[a];var i=n[a+1];Cm(t,n[a+2]),t=t.ownerDocument.documentElement,t!==null&&t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+i+")"})}n=e.containerInfo,n=n.nodeType===9?n.documentElement:n.ownerDocument.documentElement,n!==null&&n.style.viewTransitionName===""&&(n.style.viewTransitionName="none",n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),n.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Ju=!0}Vt=null;break;case 5:Wi(e,n);break;case 4:a=Xt,Xt=!1,Wi(e,n),Xt&&(Cl=!0),Xt=a;break;case 22:n.memoizedState===null&&(t.memoizedState!==null?Yu(n,!1):Wi(e,n));break;case 30:a=Xt,i=Mh(),Xt=!1,Wi(e,n),Xt&&(n.flags|=4);var r=n.memoizedProps,s=n.stateNode;e=ra(r,s),s=ra(t.memoizedProps,s);var o=sa(r.default,r.update);o==="none"?e=!1:(r=t.memoizedState,t.memoizedState=null,t=n.child,at=0,e=Qu(n,t,e,s,o,r,!0),at!==(r===null?0:r.length)&&(n.flags|=32)),(n.flags&4)!==0&&e?(rr(n,n.memoizedProps.onUpdate),Vt=i):i!==null&&(i.push.apply(i,Vt),Vt=i),Xt=(n.flags&32)!==0?!0:a;break;default:Wi(e,n)}}function Jt(n,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)Dh(n,e.alternate,e),e=e.sibling}function Ha(n,e){for(n=n.child;n!==null;){var t=n,a=e;switch(t.tag){case 0:case 11:case 14:case 15:Ba(4,t,t.return),Ha(t,a);break;case 1:Ue(t,t.return);var i=t.stateNode;typeof i.componentWillUnmount=="function"&&Th(t,t.return,i),Ha(t,a);break;case 27:(a&2)!==0&&Im(t.stateNode,t.type,t.memoizedProps);case 5:Ue(t,t.return),t.tag!==5&&t.tag!==27||is(t),Ha(t,a);break;case 6:is(t);break;case 26:Ue(t,t.return),i=t.stateNode,t.memoizedState!==null||i===null||Xn||i.parentNode.removeChild(i),Ha(t,a);break;case 22:t.memoizedState===null&&Ha(t,a);break;case 30:Ue(t,t.return),Ha(t,a);break;case 7:Ue(t,t.return);default:Ha(t,a)}n=n.sibling}}function jt(n,e,t){for(t=(e.subtreeFlags&8772)!==0?t:t&-2,e=e.child;e!==null;){var a=e.alternate,i=n,r=e,s=r.flags,o=(t&1)!==0;switch(r.tag){case 0:case 11:case 15:jt(i,r,t),as(4,r);break;case 1:if(jt(i,r,t),a=r,i=a.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(T){Fn(a,a.return,T)}if(a=r,i=a.updateQueue,i!==null){var h=a.stateNode;try{var _=i.shared.hiddenCallbacks;if(_!==null)for(i.shared.hiddenCallbacks=null,i=0;i<_.length;i++)dd(_[i],h)}catch(T){Fn(a,a.return,T)}}o&&s&64&&Eh(r),It(r,r.return);break;case 27:(t&2)!==0&&Oh(r);case 5:r.tag!==5&&r.tag!==27||Nh(r),jt(i,r,t),o&&a===null&&s&4&&Bu(r),It(r,r.return);break;case 6:Nh(r);break;case 26:h=r.stateNode,r.memoizedState!==null||h===null||Re||jc(ms(h.ownerDocument),r.type,h),jt(i,r,t),o&&a===null&&s&4&&Bu(r),It(r,r.return);break;case 12:jt(i,r,t);break;case 31:jt(i,r,t),o&&s&4&&Uh(i,r);break;case 13:jt(i,r,t),o&&s&4&&Gh(i,r);break;case 22:r.memoizedState===null&&jt(i,r,t),It(r,r.return);break;case 30:jt(i,r,t),It(r,r.return);break;case 7:It(r,r.return);default:jt(i,r,t)}e=e.sibling}}function Fu(n,e){var t=null;n!==null&&n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),n=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),n!==t&&(n!=null&&n.refCount++,t!=null&&Vr(t))}function Wu(n,e){n=null,e.alternate!==null&&(n=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==n&&(e.refCount++,n!=null&&Vr(n))}function Tt(n,e,t,a){var i=(t&335544064)===t;if(e.subtreeFlags&(i?10262:10256))for(e=e.child;e!==null;)Kh(n,e,t,a),e=e.sibling;else i&&Rh(e)}function Kh(n,e,t,a){var i=(t&335544064)===t;i&&e.alternate===null&&e.return!==null&&e.return.alternate!==null&&Ml(e);var r=e.flags;switch(e.tag){case 0:case 11:case 15:Tt(n,e,t,a),r&2048&&as(9,e);break;case 1:Tt(n,e,t,a);break;case 3:Tt(n,e,t,a),i&&Ju&&(n=n.containerInfo,n=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,n.style.viewTransitionName==="root"&&(n.style.viewTransitionName=""),n=n.ownerDocument.documentElement,n!==null&&n.style.viewTransitionName==="none"&&(n.style.viewTransitionName="")),r&2048&&(r=null,e.alternate!==null&&(r=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==r&&(e.refCount++,r!=null&&Vr(r)));break;case 12:if(r&2048){Tt(n,e,t,a),r=e.stateNode;try{var s=e.memoizedProps,o=s.id,h=s.onPostCommit;typeof h=="function"&&h(o,e.alternate===null?"mount":"update",r.passiveEffectDuration,-0)}catch(_){Fn(e,e.return,_)}}else Tt(n,e,t,a);break;case 31:Tt(n,e,t,a);break;case 13:Tt(n,e,t,a);break;case 23:break;case 22:s=e.stateNode,o=e.alternate,e.memoizedState!==null?(i&&o!==null&&o.memoizedState===null&&Ml(o),s._visibility&2?Tt(n,e,t,a):ss(n,e)):(i&&o!==null&&o.memoizedState!==null&&Ml(e),s._visibility&2?Tt(n,e,t,a):(s._visibility|=2,$i(n,e,t,a,(e.subtreeFlags&10256)!==0||!1))),r&2048&&Fu(o,e);break;case 24:Tt(n,e,t,a),r&2048&&Wu(e.alternate,e);break;case 30:i&&(r=e.alternate,r!==null&&(Kt(r.child,!0),Kt(e.child,!0))),Tt(n,e,t,a);break;default:Tt(n,e,t,a)}}function $i(n,e,t,a,i){for(i=i&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var r=n,s=e,o=t,h=a,_=s.flags;switch(s.tag){case 0:case 11:case 15:$i(r,s,o,h,i),as(8,s);break;case 23:break;case 22:var T=s.stateNode;s.memoizedState!==null?T._visibility&2?$i(r,s,o,h,i):ss(r,s):(T._visibility|=2,$i(r,s,o,h,i)),i&&_&2048&&Fu(s.alternate,s);break;case 24:$i(r,s,o,h,i),i&&_&2048&&Wu(s.alternate,s);break;default:$i(r,s,o,h,i)}e=e.sibling}}function ss(n,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var t=n,a=e,i=a.flags;switch(a.tag){case 22:ss(t,a),i&2048&&Fu(a.alternate,a);break;case 24:ss(t,a),i&2048&&Wu(a.alternate,a);break;default:ss(t,a)}e=e.sibling}}var bi=8192;function yi(n,e,t){if(n.subtreeFlags&bi)for(n=n.child;n!==null;)Qh(n,e,t),n=n.sibling}function Qh(n,e,t){switch(n.tag){case 26:yi(n,e,t),n.flags&bi&&(n.memoizedState!==null?Tv(t,Rt,n.memoizedState,n.memoizedProps):(n=n.stateNode,(e&335544128)===e&&$m(t,n)));break;case 5:yi(n,e,t),n.flags&bi&&(n=n.stateNode,(e&335544128)===e&&$m(t,n));break;case 3:case 4:var a=Rt;Rt=ms(n.stateNode.containerInfo),yi(n,e,t),Rt=a;break;case 22:n.memoizedState===null&&(a=n.alternate,a!==null&&a.memoizedState!==null?(a=bi,bi=16777216,yi(n,e,t),bi=a):yi(n,e,t));break;case 30:if((n.flags&bi)!==0&&(a=n.memoizedProps.name,a!=null&&a!=="auto")){var i=n.stateNode;i.paired=null,ft===null&&(ft=new Map),ft.set(a,i)}yi(n,e,t);break;default:yi(n,e,t)}}function Xh(n){var e=n.alternate;if(e!==null&&(n=e.child,n!==null)){e.child=null;do e=n.sibling,n.sibling=null,n=e;while(n!==null)}}function ls(n){var e=n.deletions;if((n.flags&16)!==0){if(e!==null)for(var t=0;t<e.length;t++){var a=e[t];je=a,Zh(a,n)}Xh(n)}if(n.subtreeFlags&10256)for(n=n.child;n!==null;)Jh(n),n=n.sibling}function Jh(n){switch(n.tag){case 0:case 11:case 15:ls(n),n.flags&2048&&Ba(9,n,n.return);break;case 3:ls(n);break;case 12:ls(n);break;case 22:var e=n.stateNode;n.memoizedState!==null&&e._visibility&2&&(n.return===null||n.return.tag!==13)?(e._visibility&=-3,jl(n)):ls(n);break;default:ls(n)}}function jl(n){var e=n.deletions;if((n.flags&16)!==0){if(e!==null)for(var t=0;t<e.length;t++){var a=e[t];je=a,Zh(a,n)}Xh(n)}for(n=n.child;n!==null;){switch(e=n,e.tag){case 0:case 11:case 15:Ba(8,e,e.return),jl(e);break;case 22:t=e.stateNode,t._visibility&2&&(t._visibility&=-3,jl(e));break;default:jl(e)}n=n.sibling}}function Zh(n,e){for(;je!==null;){var t=je;switch(t.tag){case 0:case 11:case 15:Ba(8,t,e);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var a=t.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Vr(t.memoizedState.cache)}if(a=t.child,a!==null)a.return=t,je=a;else n:for(t=n;je!==null;){a=je;var i=a.sibling,r=a.return;if(Bh(a),a===t){je=null;break n}if(i!==null){i.return=r,je=i;break n}je=r}}}var w1={getCacheForType:function(n){var e=qe(xe),t=e.data.get(n);return t===void 0&&(t=n(),e.data.set(n,t)),t},cacheSignal:function(){return qe(xe).controller.signal}},_1=typeof WeakMap=="function"?WeakMap:Map,Kn=0,ae=null,Rn=null,zn=0,Pn=0,dt=null,Ua=!1,nr=!1,$u=!1,pa=0,pe=0,Ga=0,wi=0,zl=0,ht=0,er=0,os=null,rt=null,nc=!1,Dl=0,Ph=0,ql=1/0,Bl=null,Ya=null,fe=0,zt=null,_i=null,Zt=0,ec=0,tc=null,Fh=null,tr=null,ar=null,ir=null,us=0,Hl=null;function mt(){return(Kn&2)!==0&&zn!==0?zn&-zn:en.T!==null?dc():Rs()}function Wh(){if(ht===0)if((zn&536870912)===0||An){var n=wa;wa<<=1,(wa&3932160)===0&&(wa=262144),ht=n}else ht=536870912;return n=Be.current,n!==null&&(n.flags|=32),ht}function rr(n,e){if(e!=null){var t=n.stateNode,a=t.ref;a===null&&(a=t.ref=Lm(ra(n.memoizedProps,t))),ar===null&&(ar=[]),ar.push(e.bind(null,a))}}function st(n,e,t){(n===ae&&(Pn===2||Pn===9)||n.cancelPendingCommit!==null)&&(sr(n,0),Ia(n,zn,ht,!1)),ti(n,t),((Kn&2)===0||n!==ae)&&(n===ae&&((Kn&2)===0&&(wi|=t),pe===4&&Ia(n,zn,ht,!1)),Pt(n))}function $h(n,e,t){if((Kn&6)!==0)throw Error(c(327));var a=!t&&(e&127)===0&&(e&n.expiredLanes)===0||ei(n,e),i=a?E1(n,e):ic(n,e,!0),r=a;do{if(i===0){nr&&!a&&Ia(n,e,0,!1);break}else{if(t=n.current.alternate,r&&!x1(t)){i=ic(n,e,!1),r=!1;continue}if(i===2){if(r=e,n.errorRecoveryDisabledLanes&r)var s=0;else s=n.pendingLanes&-536870913,s=s!==0?s:s&536870912?536870912:0;if(s!==0){e=s;n:{var o=n;i=os;var h=o.current.memoizedState.isDehydrated;if(h&&(sr(o,s).flags|=256),s=ic(o,s,!1),s!==2&&s!==6){if($u&&!h){o.errorRecoveryDisabledLanes|=r,wi|=r,i=4;break n}r=rt,rt=i,r!==null&&(rt===null?rt=r:rt.push.apply(rt,r))}i=s}if(r=!1,i!==2)continue}}if(i===1){sr(n,0),Ia(n,e,0,!0);break}n:{switch(a=n,r=i,r){case 0:case 1:throw Error(c(345));case 4:if((e&4194048)!==e&&(e&62914560)!==e)break;case 6:Ia(a,e,ht,!Ua);break n;case 2:rt=null;break;case 3:case 5:break;default:throw Error(c(329))}if((e&62914560)===e&&(i=Dl+300-Ve(),10<i)){if(Ia(a,e,ht,!Ua),xa(a,0,!0)!==0)break n;Zt=e,a.timeoutHandle=Sc(nm.bind(null,a,t,rt,Bl,nc,e,ht,wi,er,Ua,r,"Throttled",-0,0),i);break n}nm(a,t,rt,Bl,nc,e,ht,wi,er,Ua,r,null,-0,0)}}break}while(!0);Pt(n)}function nm(n,e,t,a,i,r,s,o,h,_,T,M,y,E){n.timeoutHandle=-1;var V=e.subtreeFlags,tn=(r&335544064)===r;if(M=null,(tn||V&8192||(V&16785408)===16785408)&&(M={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ut},ft=null,Qh(e,r,M),tn&&(V=M,tn=n.containerInfo,tn=(tn.nodeType===9?tn:tn.ownerDocument).__reactViewTransition,tn!=null&&(V.count++,V.waitingForViewTransition=!0,V=vs.bind(V),tn.finished.then(V,V))),V=(r&62914560)===r?Dl-Ve():(r&4194048)===r?Ph-Ve():0,V=Nv(M,V),V!==null)){Zt=r,n.cancelPendingCommit=V(om.bind(null,n,e,r,t,a,i,s,o,h,_,T,M,null,y,E)),Ia(n,r,s,!_);return}om(n,e,r,t,a,i,s,o,h,_,T,M)}function x1(n){for(var e=n;;){var t=e.tag;if((t===0||t===11||t===15)&&e.flags&16384&&(t=e.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var a=0;a<t.length;a++){var i=t[a],r=i.getSnapshot;i=i.value;try{if(!ut(r(),i))return!1}catch{return!1}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Ia(n,e,t,a){e=Cs(n,e),e&=~zl,e&=~wi,n.suspendedLanes|=e,n.pingedLanes&=~e,a&&(n.warmLanes|=e),a=n.expirationTimes;for(var i=e;0<i;){var r=31-I(i),s=1<<r;a[r]=-1,i&=~s}t!==0&&Ls(n,t,e)}function Ul(){return(Kn&6)===0?(cs(0),!1):!0}function ac(){if(Rn!==null){if(Pn===0)var n=Rn.return;else n=Rn,ua=oi=null,fu(n),Qi=null,Xr=0,n=Rn;for(;n!==null;)Sh(n.alternate,n),n=n.return;Rn=null}}function sr(n,e){var t=n.timeoutHandle;return t!==-1&&(n.timeoutHandle=-1,Q1(t)),t=n.cancelPendingCommit,t!==null&&(n.cancelPendingCommit=null,t()),Zt=0,ac(),ae=n,Rn=t=la(n.current,null),zn=e,Pn=0,dt=null,Ua=!1,nr=ei(n,e),$u=!1,er=ht=zl=wi=Ga=pe=0,rt=os=null,nc=!1,pa=Cs(n,e),Js(),t}function em(n,e){En=null,en.H=yl,e===Ki||e===rl?(e=od(),Pn=3):e===Wo?(e=od(),Pn=4):Pn=e===Nu?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,dt=e,Rn===null&&(pe=1,wl(n,_t(e,n.current)))}function tm(){var n=Be.current;return n===null?!0:(zn&4194048)===zn?Ke===null:(zn&62914560)===zn||(zn&536870912)!==0?n===Ke:!1}function am(){var n=en.H;return en.H=yl,n===null?yl:n}function im(){var n=en.A;return en.A=w1,n}function Gl(){pe=4,Ua||(zn&4194048)!==zn&&Be.current!==null||(nr=!0),(Ga&134217727)===0&&(wi&134217727)===0||ae===null||Ia(ae,zn,ht,!1)}function ic(n,e,t){var a=Kn;Kn|=2;var i=am(),r=im();(ae!==n||zn!==e)&&(Bl=null,sr(n,e)),e=!1;var s=pe;n:do try{if(Pn!==0&&Rn!==null){var o=Rn,h=dt;switch(Pn){case 8:ac(),s=6;break n;case 3:case 2:case 9:case 6:Be.current===null&&(e=!0);var _=Pn;if(Pn=0,dt=null,lr(n,o,h,_),t&&nr){s=0;break n}break;default:_=Pn,Pn=0,dt=null,lr(n,o,h,_)}}S1(),s=pe;break}catch(T){em(n,T)}while(!0);return e&&n.shellSuspendCounter++,ua=oi=null,Kn=a,en.H=i,en.A=r,Rn===null&&(ae=null,zn=0,Js()),s}function S1(){for(;Rn!==null;)rm(Rn)}function E1(n,e){var t=Kn;Kn|=2;var a=am(),i=im();ae!==n||zn!==e?(Bl=null,ql=Ve()+500,sr(n,e)):nr=ei(n,e);n:do try{if(Pn!==0&&Rn!==null){e=Rn;var r=dt;e:switch(Pn){case 1:Pn=0,dt=null,lr(n,e,r,1);break;case 2:case 9:if(sd(r)){Pn=0,dt=null,sm(e);break}e=function(){Pn!==2&&Pn!==9||ae!==n||(Pn=7),Pt(n)},r.then(e,e);break n;case 3:Pn=7;break n;case 4:Pn=5;break n;case 7:sd(r)?(Pn=0,dt=null,sm(e)):(Pn=0,dt=null,lr(n,e,r,7));break;case 5:var s=null;switch(Rn.tag){case 26:s=Rn.memoizedState;case 5:case 27:var o=Rn;if(s?Fm(s):o.stateNode.complete){Pn=0,dt=null;var h=o.sibling;if(h!==null)Rn=h;else{var _=o.return;_!==null?(Rn=_,Yl(_)):Rn=null}break e}}Pn=0,dt=null,lr(n,e,r,5);break;case 6:Pn=0,dt=null,lr(n,e,r,6);break;case 8:ac(),pe=6;break n;default:throw Error(c(462))}}T1();break}catch(T){em(n,T)}while(!0);return ua=oi=null,en.H=a,en.A=i,Kn=t,Rn!==null?0:(ae=null,zn=0,Js(),pe)}function T1(){for(;Rn!==null&&!vo();)rm(Rn)}function rm(n){var e=_h(n.alternate,n,pa);n.memoizedProps=n.pendingProps,e===null?Yl(n):Rn=e}function sm(n){var e=n,t=e.alternate;switch(e.tag){case 15:case 0:e=mh(t,e,e.pendingProps,e.type,void 0,zn);break;case 11:e=mh(t,e,e.pendingProps,e.type.render,e.ref,zn);break;case 5:fu(e);var a=e;a===Le&&(An?(nl(a),a.tag===5&&a.stateNode!=null&&(re=a.stateNode)):(nl(a),An=!0));default:Sh(t,e),e=Rn=Zf(e,pa),e=_h(t,e,pa)}n.memoizedProps=n.pendingProps,e===null?Yl(n):Rn=e}function lr(n,e,t,a){ua=oi=null,fu(e),Qi=null,Xr=0;var i=e.return;try{if(d1(n,i,e,t,zn)){pe=1,wl(n,_t(t,n.current)),Rn=null;return}}catch(r){if(i!==null)throw Rn=i,r;pe=1,wl(n,_t(t,n.current)),Rn=null;return}e.flags&32768?(An||a===1?n=!0:nr||(zn&536870912)!==0?n=!1:(Ua=n=!0,(a===2||a===9||a===3||a===6)&&(a=Be.current,a!==null&&a.tag===13&&(a.flags|=16384))),lm(e,n)):Yl(e)}function Yl(n){var e=n;do{if((e.flags&32768)!==0){lm(e,Ua);return}n=e.return;var t=g1(e.alternate,e,pa);if(t!==null){Rn=t;return}if(e=e.sibling,e!==null){Rn=e;return}Rn=e=n}while(e!==null);pe===0&&(pe=5)}function lm(n,e){do{var t=v1(n.alternate,n);if(t!==null){t.flags&=32767,Rn=t;return}if(t=n.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!e&&(n=n.sibling,n!==null)){Rn=n;return}Rn=n=t}while(n!==null);pe=6,Rn=null}function om(n,e,t,a,i,r,s,o,h,_,T,M){n.cancelPendingCommit=null;do Il();while(fe!==0);if((Kn&6)!==0)throw Error(c(327));if(e!==null){if(e===n.current)throw Error(c(177));n===ae&&(Rn=ae=null,zn=0),_i=e,zt=n,Zt=t,tc=i,Fh=a,N1(n,e,t,s,o,h,M)}}function N1(n,e,t,a,i,r,s){var o=e.lanes|e.childLanes;if(ec=o,o|=Ho,yo(n,t,o,a,i,r),ar=null,(t&335544064)===t?(ir=n1(n),a=10262):(ir=null,a=10256),(e.subtreeFlags&a)!==0||(e.flags&a)!==0?(n.callbackNode=null,n.callbackPriority=0,L1(At,function(){return oc(),null})):(n.callbackNode=null,n.callbackPriority=0),Ol=!1,a=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||a){a=en.T,en.T=null,i=fn.p,fn.p=2,r=Kn,Kn|=4;try{b1(n,e,t)}finally{Kn=r,fn.p=i,en.T=a}}fe=1,Ol?tr=W1(s,n.containerInfo,ir,rc,sc,O1,lc,oc,k1):(rc(),sc(),lc())}function k1(n){if(fe!==0){var e=zt.onRecoverableError;e(n,{componentStack:null})}}function O1(){fe===3&&(fe=0,Vh(_i,zt),fe=4)}function rc(){if(fe===1){fe=0;var n=zt,e=_i,t=Zt,a=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||a){a=en.T,en.T=null;var i=fn.p;fn.p=2;var r=Kn;Kn|=4;try{rs=Cl=!1,Yh(e,n,t),t=wc;var s=Hf(n.containerInfo),o=t.focusedElem,h=t.selectionRange;if(s!==o&&o&&o.ownerDocument&&Bf(o.ownerDocument.documentElement,o)){if(h!==null&&jo(o)){var _=h.start,T=h.end;if(T===void 0&&(T=_),"selectionStart"in o)o.selectionStart=_,o.selectionEnd=Math.min(T,o.value.length);else{var M=o.ownerDocument||document,y=M&&M.defaultView||window;if(y.getSelection){var E=y.getSelection(),V=o.textContent.length,tn=Math.min(h.start,V),Tn=h.end===void 0?tn:Math.min(h.end,V);!E.extend&&tn>Tn&&(s=Tn,Tn=tn,tn=s);var w=qf(o,tn),p=qf(o,Tn);if(w&&p&&(E.rangeCount!==1||E.anchorNode!==w.node||E.anchorOffset!==w.offset||E.focusNode!==p.node||E.focusOffset!==p.offset)){var x=M.createRange();x.setStart(w.node,w.offset),E.removeAllRanges(),tn>Tn?(E.addRange(x),E.extend(p.node,p.offset)):(x.setEnd(p.node,p.offset),E.addRange(x))}}}}for(M=[],E=o;E=E.parentNode;)E.nodeType===1&&M.push({element:E,left:E.scrollLeft,top:E.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<M.length;o++){var A=M[o];A.element.scrollLeft=A.left,A.element.scrollTop=A.top}}pr=!!yc,wc=yc=null}finally{Kn=r,fn.p=i,en.T=a}}n.current=e,fe=2}}function sc(){if(fe===2){fe=0;var n=zt,e=_i,t=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||t){t=en.T,en.T=null;var a=fn.p;fn.p=2;var i=Kn;Kn|=4;try{Dh(n,e.alternate,e)}finally{Kn=i,fn.p=a,en.T=t}}fe=3}}function lc(){if(fe===4||fe===3){fe=0;var n=tr;tr=null,kr();var e=zt,t=_i,a=Zt,i=Fh,r=(a&335544064)===a?10262:10256;if((t.subtreeFlags&r)!==0||(t.flags&r)!==0?fe=5:(fe=0,_i=zt=null,um(e,e.pendingLanes)),r=e.pendingLanes,r===0&&(Ya=null),Cr(a),t=t.stateNode,Bn&&typeof Bn.onCommitFiberRoot=="function")try{Bn.onCommitFiberRoot(te,t,void 0,(t.current.flags&128)===128)}catch{}if(i!==null){t=en.T,r=fn.p,fn.p=2,en.T=null;try{for(var s=e.onRecoverableError,o=0;o<i.length;o++){var h=i[o];s(h.value,{componentStack:h.stack})}}finally{en.T=t,fn.p=r}}if(i=ar,s=ir,ir=null,i!==null&&(ar=null,s===null&&(s=[]),n!==null))for(h=0;h<i.length;h++)t=(0,i[h])(s),t!==void 0&&n.finished.finally(t);(Zt&3)!==0&&Il(),Pt(e),r=e.pendingLanes,(a&261930)!==0&&(r&42)!==0?e===Hl?us++:(us=0,Hl=e):(us=0,Hl=null),cs(0)}}function um(n,e){(n.pooledCacheLanes&=e)===0&&(e=n.pooledCache,e!=null&&(n.pooledCache=null,Vr(e)))}function Il(){return tr!==null&&(tr.skipTransition(),tr=null),rc(),sc(),lc(),oc()}function oc(){if(fe!==5)return!1;var n=zt,e=ec;ec=0;var t=Cr(Zt),a=en.T,i=fn.p;try{fn.p=32>t?32:t,en.T=null,t=tc,tc=null;var r=zt,s=Zt;if(fe=0,_i=zt=null,Zt=0,(Kn&6)!==0)throw Error(c(331));var o=Kn;if(Kn|=4,Jh(r.current),Kh(r,r.current,s,t),Kn=o,cs(0,!1),Bn&&typeof Bn.onPostCommitFiberRoot=="function")try{Bn.onPostCommitFiberRoot(te,r)}catch{}return!0}finally{fn.p=i,en.T=a,um(n,e)}}function cm(n,e,t){e=_t(t,e),e=Tu(n.stateNode,e,2),n=ja(n,e,2),n!==null&&(ti(n,2),Pt(n))}function Fn(n,e,t){if(n.tag===3)cm(n,n,t);else for(;e!==null;){if(e.tag===3){cm(e,n,t);break}else if(e.tag===1){var a=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(Ya===null||!Ya.has(a))){n=_t(t,n),t=sh(2),a=ja(e,t,2),a!==null&&(lh(t,a,e,n),ti(a,2),Pt(a));break}}e=e.return}}function uc(n,e,t){var a=n.pingCache;if(a===null){a=n.pingCache=new _1;var i=new Set;a.set(e,i)}else i=a.get(e),i===void 0&&(i=new Set,a.set(e,i));i.has(t)||($u=!0,i.add(t),n=A1.bind(null,n,e,t),e.then(n,n))}function A1(n,e,t){var a=n.pingCache;a!==null&&a.delete(e),n.pingedLanes|=n.suspendedLanes&t,n.warmLanes&=~t,ae===n&&(zn&t)===t&&((pe===4||pe===3&&(zn&62914560)===zn&&300>Ve()-Dl)&&(Kn&2)===0?sr(n,0):zl|=t,er===zn&&(er=0)),Pt(n)}function fm(n,e){e===0&&(e=Ar()),n=ri(n,e),n!==null&&(ti(n,e),Pt(n))}function M1(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),fm(n,t)}function C1(n,e){var t=0;switch(n.tag){case 31:case 13:var a=n.stateNode,i=n.memoizedState;i!==null&&(t=i.retryLane);break;case 19:a=n.stateNode;break;case 22:a=n.stateNode._retryCache;break;default:throw Error(c(314))}a!==null&&a.delete(e),fm(n,t)}function L1(n,e){return Tr(n,e)}var or=null,ur=null,cc=!1,Vl=!1,fc=!1,Va=0;function Pt(n){n!==ur&&n.next===null&&(ur===null?or=ur=n:ur=ur.next=n),Vl=!0,cc||(cc=!0,j1())}function cs(n,e){if(!fc&&Vl){fc=!0;do for(var t=!1,a=or;a!==null;){if(n!==0){var i=a.pendingLanes;if(i===0)var r=0;else{var s=a.suspendedLanes,o=a.pingedLanes;r=(1<<31-I(42|n)+1)-1,r&=i&~(s&~o),r=r&201326741?r&201326741|1:r?r|2:0}r!==0&&(t=!0,pm(a,r))}else r=zn,r=xa(a,a===ae?r:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(r&3)===0||ei(a,r)||(t=!0,pm(a,r));a=a.next}while(t);fc=!1}}function R1(){dm()}function dm(){Vl=cc=!1;var n=0;Va!==0&&K1()&&(n=Va);for(var e=Ve(),t=null,a=or;a!==null;){var i=a.next,r=hm(a,e);r===0?(a.next=null,t===null?or=i:t.next=i,i===null&&(ur=t)):(t=a,(n!==0||(r&3)!==0)&&(Vl=!0)),a=i}fe!==0&&fe!==5||cs(n),Va!==0&&(Va=0)}function hm(n,e){for(var t=n.suspendedLanes,a=n.pingedLanes,i=n.expirationTimes,r=n.pendingLanes&-62914561;0<r;){var s=31-I(r),o=1<<s,h=i[s];h===-1?((o&t)===0||(o&a)!==0)&&(i[s]=bo(o,e)):h<=e&&(n.expiredLanes|=o),r&=~o}if(e=ae,t=zn,t=xa(n,n===e?t:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),a=n.callbackNode,t===0||n===e&&(Pn===2||Pn===9)||n.cancelPendingCommit!==null)return a!==null&&a!==null&&Nr(a),n.callbackNode=null,n.callbackPriority=0;if((t&3)===0||ei(n,t)){if(e=t&-t,e===n.callbackPriority)return e;switch(a!==null&&Nr(a),Cr(t)){case 2:case 8:t=Or;break;case 32:t=At;break;case 268435456:t=L;break;default:t=At}return a=mm.bind(null,n),t=Tr(t,a),n.callbackPriority=e,n.callbackNode=t,e}return a!==null&&a!==null&&Nr(a),n.callbackPriority=2,n.callbackNode=null,2}function mm(n,e){if(fe!==0&&fe!==5)return n.callbackNode=null,n.callbackPriority=0,null;var t=n.callbackNode;if(Il()&&n.callbackNode!==t)return null;var a=zn;return a=xa(n,n===ae?a:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),a===0?null:($h(n,a,e),hm(n,Ve()),n.callbackNode!=null&&n.callbackNode===t?mm.bind(null,n):null)}function pm(n,e){if(Il())return null;$h(n,e,!0)}function j1(){X1(function(){(Kn&6)!==0?Tr(Ms,R1):dm()})}function dc(){if(Va===0){var n=fi;n===0&&(n=Ht,Ht<<=1,(Ht&261888)===0&&(Ht=256)),Va=n}return Va}function gm(n){return n==null||typeof n=="symbol"||typeof n=="boolean"?null:typeof n=="function"?n:Us(n)}function z1(n,e,t,a,i){if(e==="submit"&&t&&t.stateNode===i){var r=gm((i[D]||null).action),s=a.submitter;s&&(e=(e=s[D]||null)?gm(e.formAction):s.getAttribute("formAction"),e!==null&&(r=e,s=null));var o=new Vs("action","action",null,a,i);n.push({event:o,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(Va!==0){var h=new FormData(i,s);wu(t,{pending:!0,data:h,method:i.method,action:r},null,h)}}else typeof r=="function"&&(o.preventDefault(),h=new FormData(i,s),wu(t,{pending:!0,data:h,method:i.method,action:r},r,h))},currentTarget:i}]})}}for(var hc=0;hc<Bo.length;hc++){var mc=Bo[hc],D1=mc.toLowerCase(),q1=mc[0].toUpperCase()+mc.slice(1);Ct(D1,"on"+q1)}Ct(Yf,"onAnimationEnd"),Ct(If,"onAnimationIteration"),Ct(Vf,"onAnimationStart"),Ct("dblclick","onDoubleClick"),Ct("focusin","onFocus"),Ct("focusout","onBlur"),Ct(Qg,"onTransitionRun"),Ct(Xg,"onTransitionStart"),Ct(Jg,"onTransitionCancel"),Ct(Kf,"onTransitionEnd"),ta("onMouseEnter",["mouseout","mouseover"]),ta("onMouseLeave",["mouseout","mouseover"]),ta("onPointerEnter",["pointerout","pointerover"]),ta("onPointerLeave",["pointerout","pointerover"]),bt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),bt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),bt("onBeforeInput",["compositionend","keypress","textInput","paste"]),bt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),bt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),bt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var fs="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),B1=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(fs));function vm(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var a=n[t],i=a.event;a=a.listeners;n:{var r=void 0;if(e)for(var s=a.length-1;0<=s;s--){var o=a[s],h=o.instance,_=o.currentTarget;if(o=o.listener,h!==r&&i.isPropagationStopped())break n;r=o,i.currentTarget=_;try{r(i)}catch(T){Xs(T)}i.currentTarget=null,r=h}else for(s=0;s<a.length;s++){if(o=a[s],h=o.instance,_=o.currentTarget,o=o.listener,h!==r&&i.isPropagationStopped())break n;r=o,i.currentTarget=_;try{r(i)}catch(T){Xs(T)}i.currentTarget=null,r=h}}}}function jn(n,e){var t=e[Cn];t===void 0&&(t=e[Cn]=new Set);var a=n+"__bubble";t.has(a)||(bm(e,n,2,!1),t.add(a))}function pc(n,e,t){var a=0;e&&(a|=4),bm(t,n,a,e)}var Kl="_reactListening"+Math.random().toString(36).slice(2);function gc(n){if(!n[Kl]){n[Kl]=!0,Ds.forEach(function(t){t!=="selectionchange"&&(B1.has(t)||pc(t,!1,n),pc(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Kl]||(e[Kl]=!0,pc("selectionchange",!1,e))}}function bm(n,e,t,a){switch(lp(e)){case 2:var i=Mv;break;case 8:i=Cv;break;default:i=Dc}t=i.bind(null,e,t,n),i=void 0,!Eo||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(i=!0),a?i!==void 0?n.addEventListener(e,t,{capture:!0,passive:i}):n.addEventListener(e,t,!0):i!==void 0?n.addEventListener(e,t,{passive:i}):n.addEventListener(e,t,!1)}function vc(n,e,t,a,i){var r=a;if((e&1)===0&&(e&2)===0&&a!==null)n:for(;;){if(a===null)return;var s=a.tag;if(s===3||s===4){var o=a.stateNode.containerInfo;if(o===i)break;if(s===4)for(s=a.return;s!==null;){var h=s.tag;if((h===3||h===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;o!==null;){if(s=Ce(o),s===null)return;if(h=s.tag,h===5||h===6||h===26||h===27){a=r=s;continue n}o=o.parentNode}}a=a.return}bf(function(){var _=r,T=xo(t),M=[];n:{var y=Qf.get(n);if(y!==void 0){var E=Vs,V=n;switch(n){case"keypress":if(Ys(t)===0)break n;case"keydown":case"keyup":E=xg;break;case"focusin":V="focus",E=Oo;break;case"focusout":V="blur",E=Oo;break;case"beforeblur":case"afterblur":E=Oo;break;case"click":if(t.button===2)break n;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":E=_f;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":E=cg;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":E=kg;break;case Yf:case If:case Vf:E=hg;break;case Kf:E=Ag;break;case"scroll":case"scrollend":E=og;break;case"wheel":E=Cg;break;case"copy":case"cut":case"paste":E=pg;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":E=Sf;break;case"submit":E=Tg;break;case"toggle":case"beforetoggle":E=Rg}var tn=(e&4)!==0,Tn=!tn&&(n==="scroll"||n==="scrollend"),w=tn?y!==null?y+"Capture":null:y;tn=[];for(var p=_,x;p!==null;){var A=p;if(x=A.stateNode,A=A.tag,A!==5&&A!==26&&A!==27||x===null||w===null||(A=Rr(p,w),A!=null&&tn.push(ds(p,A,x))),Tn)break;p=p.return}0<tn.length&&(y=new E(y,V,null,t,T),M.push({event:y,listeners:tn}))}}if((e&7)===0){n:{if(E=n==="mouseover"||n==="pointerover",y=n==="mouseout"||n==="pointerout",E&&t!==_o&&(V=t.relatedTarget||t.fromElement)&&(Ce(V)||V[an]))break n;(y||E)&&(V=T.window===T?T:(E=T.ownerDocument)?E.defaultView||E.parentWindow:window,y?(E=t.relatedTarget||t.toElement,y=_,E=E?Ce(E):null,E!==null&&(Tn=O(E),tn=E.tag,E!==Tn||tn!==5&&tn!==27&&tn!==6)&&(E=null)):(y=null,E=_),y!==E&&(tn=_f,A="onMouseLeave",w="onMouseEnter",p="mouse",(n==="pointerout"||n==="pointerover")&&(tn=Sf,A="onPointerLeave",w="onPointerEnter",p="pointer"),Tn=y==null?V:Ea(y),x=E==null?V:Ea(E),V=new tn(A,p+"leave",y,t,T),V.target=Tn,V.relatedTarget=x,A=null,Ce(T)===_&&(tn=new tn(w,p+"enter",E,t,T),tn.target=x,tn.relatedTarget=Tn,A=tn),Tn=A,tn=y&&E?qn(y,E,H1):null,y!==null&&ym(M,V,y,tn,!1),E!==null&&Tn!==null&&ym(M,Tn,E,tn,!0)))}n:{if(y=_?Ea(_):window,E=y.nodeName&&y.nodeName.toLowerCase(),E==="select"||E==="input"&&y.type==="file")var $=Cf;else if(Af(y))if(Lf)$=Ig;else{$=Gg;var Dn=Ug}else E=y.nodeName,!E||E.toLowerCase()!=="input"||y.type!=="checkbox"&&y.type!=="radio"?_&&wo(_.elementType)&&($=Cf):$=Yg;if($&&($=$(n,_))){Mf(M,$,t,T);break n}Dn&&Dn(n,y,_)}switch(Dn=_?Ea(_):window,n){case"focusin":(Af(Dn)||Dn.contentEditable==="true")&&(qi=Dn,zo=_,Gr=null);break;case"focusout":Gr=zo=qi=null;break;case"mousedown":Do=!0;break;case"contextmenu":case"mouseup":case"dragend":Do=!1,Uf(M,t,T);break;case"selectionchange":if(Kg)break;case"keydown":case"keyup":Uf(M,t,T)}var on;if(Mo)n:{switch(n){case"compositionstart":var dn="onCompositionStart";break n;case"compositionend":dn="onCompositionEnd";break n;case"compositionupdate":dn="onCompositionUpdate";break n}dn=void 0}else Di?kf(n,t)&&(dn="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(dn="onCompositionStart");dn&&(Ef&&t.locale!=="ko"&&(Di||dn!=="onCompositionStart"?dn==="onCompositionEnd"&&Di&&(on=yf()):(Ta=T,To="value"in Ta?Ta.value:Ta.textContent,Di=!0)),Dn=Ql(_,dn),0<Dn.length&&(dn=new xf(dn,n,null,t,T),M.push({event:dn,listeners:Dn}),on?dn.data=on:(on=Of(t),on!==null&&(dn.data=on)))),(on=zg?Dg(n,t):qg(n,t))&&(dn=Ql(_,"onBeforeInput"),0<dn.length&&(Dn=new xf("onBeforeInput","beforeinput",null,t,T),M.push({event:Dn,listeners:dn}),Dn.data=on)),z1(M,n,_,t,T)}vm(M,e)})}function ds(n,e,t){return{instance:n,listener:e,currentTarget:t}}function Ql(n,e){for(var t=e+"Capture",a=[];n!==null;){var i=n,r=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||r===null||(i=Rr(n,t),i!=null&&a.unshift(ds(n,i,r)),i=Rr(n,e),i!=null&&a.push(ds(n,i,r))),n.tag===3)return a;n=n.return}return[]}function H1(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5&&n.tag!==27);return n||null}function ym(n,e,t,a,i){for(var r=e._reactName,s=[];t!==null&&t!==a;){var o=t,h=o.alternate,_=o.stateNode;if(o=o.tag,h!==null&&h===a)break;o!==5&&o!==26&&o!==27||_===null||(h=_,i?(_=Rr(t,r),_!=null&&s.unshift(ds(t,_,h))):i||(_=Rr(t,r),_!=null&&s.push(ds(t,_,h)))),t=t.return}s.length!==0&&n.push({event:e,listeners:s})}var U1=/\r\n?/g,G1=/\u0000|\uFFFD/g;function wm(n){return(typeof n=="string"?n:""+n).replace(U1,`
`).replace(G1,"")}function _m(n,e){return e=wm(e),wm(n)===e}function Wn(n,e,t,a,i,r){switch(t){case"children":if(typeof a=="string")e==="body"||e==="textarea"&&a===""||Ri(n,a);else if(typeof a=="number"||typeof a=="bigint")e!=="body"&&Ri(n,""+a);else return;break;case"className":aa(n,"class",a);break;case"tabIndex":aa(n,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":aa(n,t,a);break;case"style":gf(n,a,r);return;case"data":if(e!=="object"){aa(n,"data",a);break}case"src":case"href":if(a===""&&(e!=="a"||t!=="href")){n.removeAttribute(t);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){n.removeAttribute(t);break}a=Us(a),n.setAttribute(t,a);break;case"action":case"formAction":if(typeof a=="function"){n.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof r=="function"&&(t==="formAction"?(e!=="input"&&Wn(n,e,"name",i.name,i,null),Wn(n,e,"formEncType",i.formEncType,i,null),Wn(n,e,"formMethod",i.formMethod,i,null),Wn(n,e,"formTarget",i.formTarget,i,null)):(Wn(n,e,"encType",i.encType,i,null),Wn(n,e,"method",i.method,i,null),Wn(n,e,"target",i.target,i,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){n.removeAttribute(t);break}a=Us(a),n.setAttribute(t,a);break;case"onClick":a!=null&&(n.onclick=Ut);return;case"onScroll":a!=null&&jn("scroll",n);return;case"onScrollEnd":a!=null&&jn("scrollend",n);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(c(61));if(t=a.__html,t!=null){if(i.children!=null)throw Error(c(60));r?.__html!==t&&(n.innerHTML=t)}}break;case"multiple":n.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":n.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){n.removeAttribute("xlink:href");break}t=Us(a),n.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?n.setAttribute(t,a):n.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?n.setAttribute(t,""):n.removeAttribute(t);break;case"capture":case"download":a===!0?n.setAttribute(t,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?n.setAttribute(t,a):n.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?n.setAttribute(t,a):n.removeAttribute(t);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?n.removeAttribute(t):n.setAttribute(t,a);break;case"popover":jn("beforetoggle",n),jn("toggle",n),In(n,"popover",a);break;case"xlinkActuate":ze(n,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":ze(n,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":ze(n,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":ze(n,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":ze(n,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":ze(n,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":ze(n,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":ze(n,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":ze(n,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":In(n,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")t=sg.get(t)||t,In(n,t,a);else return}Hn=!0}function bc(n,e,t,a,i,r){switch(t){case"style":gf(n,a,r);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(c(61));if(t=a.__html,t!=null){if(i.children!=null)throw Error(c(60));r?.__html!==t&&(n.innerHTML=t)}}break;case"children":if(typeof a=="string")Ri(n,a);else if(typeof a=="number"||typeof a=="bigint")Ri(n,""+a);else return;break;case"onScroll":a!=null&&jn("scroll",n);return;case"onScrollEnd":a!=null&&jn("scrollend",n);return;case"onClick":a!=null&&(n.onclick=Ut);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!qs.hasOwnProperty(t))n:{if(t[0]==="o"&&t[1]==="n"&&(i=t.endsWith("Capture"),r=t.slice(2,i?t.length-7:void 0),e=n[D]||null,e=e!=null?e[t]:null,typeof e=="function"&&n.removeEventListener(r,e,i),typeof a=="function")){typeof e!="function"&&e!==null&&(t in n?n[t]=null:n.hasAttribute(t)&&n.removeAttribute(t)),n.addEventListener(r,a,i);break n}Hn=!0,t in n?n[t]=a:a===!0?n.setAttribute(t,""):In(n,t,a)}return}Hn=!0}function Ge(n,e,t){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":jn("error",n),jn("load",n);var a=!1,i=!1,r;for(r in t)if(t.hasOwnProperty(r)){var s=t[r];if(s!=null)switch(r){case"src":a=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(c(137,e));default:Wn(n,e,r,s,t,null)}}i&&Wn(n,e,"srcSet",t.srcSet,t,null),a&&Wn(n,e,"src",t.src,t,null);return;case"input":jn("invalid",n);var o=r=s=i=null,h=null,_=null;for(a in t)if(t.hasOwnProperty(a)){var T=t[a];if(T!=null)switch(a){case"name":i=T;break;case"type":s=T;break;case"checked":h=T;break;case"defaultChecked":_=T;break;case"value":r=T;break;case"defaultValue":o=T;break;case"children":case"dangerouslySetInnerHTML":if(T!=null)throw Error(c(137,e));break;default:Wn(n,e,a,T,t,null)}}Hs(n,r,o,h,_,s,i,!1);return;case"select":jn("invalid",n),a=s=r=null;for(i in t)if(t.hasOwnProperty(i)&&(o=t[i],o!=null))switch(i){case"value":r=o;break;case"defaultValue":s=o;break;case"multiple":a=o;default:Wn(n,e,i,o,t,null)}e=r,t=s,n.multiple=!!a,e!=null?Li(n,!!a,e,!1):t!=null&&Li(n,!!a,t,!0);return;case"textarea":jn("invalid",n),r=i=a=null;for(s in t)if(t.hasOwnProperty(s)&&(o=t[s],o!=null))switch(s){case"value":a=o;break;case"defaultValue":i=o;break;case"children":r=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(c(91));break;default:Wn(n,e,s,o,t,null)}mf(n,a,i,r);return;case"option":for(h in t)t.hasOwnProperty(h)&&(a=t[h],a!=null)&&(h==="selected"?n.selected=a&&typeof a!="function"&&typeof a!="symbol":Wn(n,e,h,a,t,null));return;case"dialog":jn("beforetoggle",n),jn("toggle",n),jn("cancel",n),jn("close",n);break;case"iframe":case"object":jn("load",n);break;case"video":case"audio":for(a=0;a<fs.length;a++)jn(fs[a],n);break;case"image":jn("error",n),jn("load",n);break;case"details":jn("toggle",n);break;case"embed":case"source":case"link":jn("error",n),jn("load",n);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(_ in t)if(t.hasOwnProperty(_)&&(a=t[_],a!=null))switch(_){case"children":case"dangerouslySetInnerHTML":throw Error(c(137,e));default:Wn(n,e,_,a,t,null)}return;default:if(wo(e)){for(T in t)t.hasOwnProperty(T)&&(a=t[T],a!==void 0&&bc(n,e,T,a,t,void 0));return}}for(o in t)t.hasOwnProperty(o)&&(a=t[o],a!=null&&Wn(n,e,o,a,t,null))}var Y1={};function I1(n,e,t,a){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,r=null,s=null,o=null,h=null,_=null,T=null;for(E in t){var M=t[E];if(t.hasOwnProperty(E)&&M!=null)switch(E){case"checked":break;case"value":break;case"defaultValue":h=M;default:a.hasOwnProperty(E)||Wn(n,e,E,null,a,M)}}for(var y in a){var E=a[y];if(M=t[y],a.hasOwnProperty(y)&&(E!=null||M!=null))switch(y){case"type":E!==M&&(Hn=!0),r=E;break;case"name":E!==M&&(Hn=!0),i=E;break;case"checked":E!==M&&(Hn=!0),_=E;break;case"defaultChecked":E!==M&&(Hn=!0),T=E;break;case"value":E!==M&&(Hn=!0),s=E;break;case"defaultValue":E!==M&&(Hn=!0),o=E;break;case"children":case"dangerouslySetInnerHTML":if(E!=null)throw Error(c(137,e));break;default:E!==M&&Wn(n,e,y,E,a,M)}}ot(n,s,o,h,_,T,r,i);return;case"select":E=s=o=y=null;for(r in t)if(h=t[r],t.hasOwnProperty(r)&&h!=null)switch(r){case"value":break;case"multiple":E=h;default:a.hasOwnProperty(r)||Wn(n,e,r,null,a,h)}for(i in a)if(r=a[i],h=t[i],a.hasOwnProperty(i)&&(r!=null||h!=null))switch(i){case"value":r!==h&&(Hn=!0),y=r;break;case"defaultValue":r!==h&&(Hn=!0),o=r;break;case"multiple":r!==h&&(Hn=!0),s=r;default:r!==h&&Wn(n,e,i,r,a,h)}e=o,t=s,a=E,y!=null?Li(n,!!t,y,!1):!!a!=!!t&&(e!=null?Li(n,!!t,e,!0):Li(n,!!t,t?[]:"",!1));return;case"textarea":E=y=null;for(o in t)if(i=t[o],t.hasOwnProperty(o)&&i!=null&&!a.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:Wn(n,e,o,null,a,i)}for(s in a)if(i=a[s],r=t[s],a.hasOwnProperty(s)&&(i!=null||r!=null))switch(s){case"value":i!==r&&(Hn=!0),y=i;break;case"defaultValue":i!==r&&(Hn=!0),E=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(c(91));break;default:i!==r&&Wn(n,e,s,i,a,r)}hf(n,y,E);return;case"option":for(var V in t)y=t[V],t.hasOwnProperty(V)&&y!=null&&!a.hasOwnProperty(V)&&(V==="selected"?n.selected=!1:Wn(n,e,V,null,a,y));for(h in a)y=a[h],E=t[h],a.hasOwnProperty(h)&&y!==E&&(y!=null||E!=null)&&(h==="selected"?(y!==E&&(Hn=!0),n.selected=y&&typeof y!="function"&&typeof y!="symbol"):Wn(n,e,h,y,a,E));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var tn in t)y=t[tn],t.hasOwnProperty(tn)&&y!=null&&!a.hasOwnProperty(tn)&&Wn(n,e,tn,null,a,y);for(_ in a)if(y=a[_],E=t[_],a.hasOwnProperty(_)&&y!==E&&(y!=null||E!=null))switch(_){case"children":case"dangerouslySetInnerHTML":if(y!=null)throw Error(c(137,e));break;default:Wn(n,e,_,y,a,E)}return;default:if(wo(e)){for(var Tn in t)y=t[Tn],t.hasOwnProperty(Tn)&&y!==void 0&&!a.hasOwnProperty(Tn)&&bc(n,e,Tn,void 0,a,y);for(T in a)y=a[T],E=t[T],!a.hasOwnProperty(T)||y===E||y===void 0&&E===void 0||bc(n,e,T,y,a,E);return}}for(var w in t)y=t[w],t.hasOwnProperty(w)&&y!=null&&!a.hasOwnProperty(w)&&Wn(n,e,w,null,a,y);for(M in a)y=a[M],E=t[M],!a.hasOwnProperty(M)||y===E||y==null&&E==null||Wn(n,e,M,y,a,E)}function xm(n){switch(n){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function V1(){if(typeof performance.getEntriesByType=="function"){for(var n=0,e=0,t=performance.getEntriesByType("resource"),a=0;a<t.length;a++){var i=t[a],r=i.transferSize,s=i.initiatorType,o=i.duration;if(r&&o&&xm(s)){for(s=0,o=i.responseEnd,a+=1;a<t.length;a++){var h=t[a],_=h.startTime;if(_>o)break;var T=h.transferSize,M=h.initiatorType;T&&xm(M)&&(h=h.responseEnd,s+=T*(h<o?1:(o-_)/(h-_)))}if(--a,e+=8*(r+s)/(i.duration/1e3),n++,10<n)break}}if(0<n)return e/n/1e6}return navigator.connection&&(n=navigator.connection.downlink,typeof n=="number")?n:5}var yc=null,wc=null;function hs(n){return n.nodeType===9?n:n.ownerDocument}function Sm(n){switch(n){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Em(n,e){if(n===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return n===1&&e==="foreignObject"?0:n}function Tm(n,e,t,a){return t=hs(t).createElement(n),t[Oe]=a,t[D]=e,Ge(t,n,e),we(t),t}function _c(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var xc=null;function K1(){var n=window.event;return n&&n.type==="popstate"?n===xc?!1:(xc=n,!0):(xc=null,!1)}var Sc=typeof setTimeout=="function"?setTimeout:void 0,Q1=typeof clearTimeout=="function"?clearTimeout:void 0,Nm=typeof Promise=="function"?Promise:void 0,km=typeof requestAnimationFrame=="function"?requestAnimationFrame:Sc,X1=typeof queueMicrotask=="function"?queueMicrotask:typeof Nm<"u"?function(n){return Nm.resolve(null).then(n).catch(J1)}:Sc;function J1(n){setTimeout(function(){throw n})}function Ka(n){return n==="head"}function Om(n,e){var t=e,a=0;do{var i=t.nextSibling;if(n.removeChild(t),i&&i.nodeType===8)if(t=i.data,t==="/$"||t==="/&"){if(a===0){n.removeChild(i),gr(e);return}a--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")a++;else if(t==="html")Cc(n.ownerDocument.documentElement);else if(t==="head"){t=n.ownerDocument.head,Cc(t);for(var r=t.firstChild;r;){var s=r.nextSibling,o=r.nodeName;r[et]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&r.rel.toLowerCase()==="stylesheet"||t.removeChild(r),r=s}}else t==="body"&&Cc(n.ownerDocument.body);t=i}while(t);gr(e)}function Am(n,e){var t=n;n=0;do{var a=t.nextSibling;if(t.nodeType===1?e?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(e?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),a&&a.nodeType===8)if(t=a.data,t==="/$"){if(n===0)break;n--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||n++;t=a}while(t)}function Mm(n,e,t){if(e=CSS.escape(e)!==e?"r-"+btoa(e).replace(/=/g,""):e,n.style.viewTransitionName=e,t!=null&&(n.style.viewTransitionClass=t),t=getComputedStyle(n),t.display==="inline"){if(e=n.getClientRects(),e.length===1)var a=1;else for(var i=a=0;i<e.length;i++){var r=e[i];0<r.width&&0<r.height&&a++}a===1&&(n=n.style,n.display=e.length===1?"inline-block":"block",n.marginTop="-"+t.paddingTop,n.marginBottom="-"+t.paddingBottom)}}function Cm(n,e){n=n.style,e=e.style;var t=e!=null?e.hasOwnProperty("viewTransitionName")?e.viewTransitionName:e.hasOwnProperty("view-transition-name")?e["view-transition-name"]:null:null;n.viewTransitionName=t==null||typeof t=="boolean"?"":(""+t).trim(),t=e!=null?e.hasOwnProperty("viewTransitionClass")?e.viewTransitionClass:e.hasOwnProperty("view-transition-class")?e["view-transition-class"]:null:null,n.viewTransitionClass=t==null||typeof t=="boolean"?"":(""+t).trim(),n.display==="inline-block"&&(e==null?n.display=n.margin="":(t=e.display,n.display=t==null||typeof t=="boolean"?"":t,t=e.margin,t!=null?n.margin=t:(t=e.hasOwnProperty("marginTop")?e.marginTop:e["margin-top"],n.marginTop=t==null||typeof t=="boolean"?"":t,e=e.hasOwnProperty("marginBottom")?e.marginBottom:e["margin-bottom"],n.marginBottom=e==null||typeof e=="boolean"?"":e)))}function Z1(n,e,t){return t=t.ownerDocument.defaultView,{rect:n,abs:e.position==="absolute"||e.position==="fixed",clip:e.clipPath!=="none"||e.overflow!=="visible"||e.filter!=="none"||e.mask!=="none"||e.mask!=="none"||e.borderRadius!=="0px",view:0<=n.bottom&&0<=n.right&&n.top<=t.innerHeight&&n.left<=t.innerWidth}}function Ec(n){var e=n.getBoundingClientRect(),t=getComputedStyle(n);return Z1(e,t,n)}function P1(n){return n.documentElement.clientHeight}function F1(n){this.addEventListener("load",n),this.addEventListener("error",n)}function W1(n,e,t,a,i,r,s,o,h){var _=e.nodeType===9?e:e.ownerDocument;try{var T=_.startViewTransition({update:function(){var y=_.defaultView,E=y.navigation&&y.navigation.transition,V=_.fonts.status;a();var tn=[];if(V==="loaded"&&(P1(_),_.fonts.status==="loading"&&tn.push(_.fonts.ready)),V=tn.length,n!==null)for(var Tn=n.suspenseyImages,w=0,p=0;p<Tn.length;p++){var x=Tn[p];if(!x.complete){var A=x.getBoundingClientRect();if(0<A.bottom&&0<A.right&&A.top<y.innerHeight&&A.left<y.innerWidth){if(w+=Wm(x),w>Zl){tn.length=V;break}x=new Promise(F1.bind(x)),tn.push(x)}}}if(0<tn.length)return y=Promise.race([Promise.all(tn),new Promise(function($){return setTimeout($,500)})]).then(i,i),(E?Promise.allSettled([E.finished,y]):y).then(r,r);if(i(),E)return E.finished.then(r,r);r()},types:t});_.__reactViewTransition=T;var M=[];return T.ready.then(function(){for(var y=_.documentElement.getAnimations({subtree:!0}),E=0;E<y.length;E++){var V=y[E],tn=V.effect,Tn=tn.pseudoElement;if(Tn!=null&&Tn.startsWith("::view-transition")){M.push(V),V=tn.getKeyframes();for(var w=Tn=void 0,p=!0,x=0;x<V.length;x++){var A=V[x],$=A.width;if(Tn===void 0)Tn=$;else if(Tn!==$){p=!1;break}if($=A.height,w===void 0)w=$;else if(w!==$){p=!1;break}delete A.width,delete A.height,A.transform==="none"&&delete A.transform}p&&Tn!==void 0&&w!==void 0&&(tn.setKeyframes(V),p=getComputedStyle(tn.target,tn.pseudoElement),p.width!==Tn||p.height!==w)&&(p=V[0],p.width=Tn,p.height=w,p=V[V.length-1],p.width=Tn,p.height=w,tn.setKeyframes(V))}}s()},function(y){_.__reactViewTransition===T&&(_.__reactViewTransition=null);try{typeof y=="object"&&y!==null&&y.name==="InvalidStateError"&&(y.message==="View transition was skipped because document visibility state is hidden."||y.message==="Skipping view transition because document visibility state has become hidden."||y.message==="Skipping view transition because viewport size changed."||y.message==="Transition was aborted because of invalid state")&&(y=null),y!==null&&h(y)}finally{a(),i(),s()}}),T.finished.finally(function(){for(var y=0;y<M.length;y++)M[y].cancel();_.__reactViewTransition===T&&(_.__reactViewTransition=null),o()}),T}catch{return a(),i(),s(),null}}function xi(n,e){this._scope=document.documentElement,this._selector="::view-transition-"+n+"("+e+")"}xi.prototype.animate=function(n,e){return e=typeof e=="number"?{duration:e}:ln({},e),e.pseudoElement=this._selector,this._scope.animate(n,e)},xi.prototype.getAnimations=function(){for(var n=this._scope,e=this._selector,t=n.getAnimations({subtree:!0}),a=[],i=0;i<t.length;i++){var r=t[i].effect;r!==null&&r.target===n&&r.pseudoElement===e&&a.push(t[i])}return a},xi.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Lm(n){return{name:n,group:new xi("group",n),imagePair:new xi("image-pair",n),old:new xi("old",n),new:new xi("new",n)}}function pt(n){this._fragmentFiber=n,this._observers=this._eventListeners=null}pt.prototype.addEventListener=function(n,e,t){var a=null,i=null;if(!(t!=null&&typeof t!="boolean"&&(a=t.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var r=this._eventListeners;if(jm(r,n,e,t)===-1){var s=this,o=e;t!=null&&typeof t!="boolean"&&t.once===!0&&(o=function(h){s.removeEventListener(n,e,t),typeof e=="function"?e.call(this,h):e.handleEvent(h)}),a!==null&&(i=s.removeEventListener.bind(s,n,e,t),a.addEventListener("abort",i,{once:!0}),i=a.removeEventListener.bind(a,"abort",i)),a=cr(t),r.push({type:n,listener:e,optionsOrUseCapture:t,attachedListener:o,cleanup:i}),v(this._fragmentFiber.child,!1,$1,n,o,a)}this._eventListeners=r}};function $1(n,e,t,a){return nn(n).addEventListener(e,t,a),!1}pt.prototype.removeEventListener=function(n,e,t){var a=this._eventListeners;if(a!==null&&(e=jm(a,n,e,t),e!==-1)){var i=a[e];t=i.attachedListener;var r=i.cleanup;i=cr(i.optionsOrUseCapture),v(this._fragmentFiber.child,!1,nv,n,t,i),a.splice(e,1),r!==null&&r()}};function nv(n,e,t,a){return nn(n).removeEventListener(e,t,a),!1}function cr(n){return n!=null&&typeof n!="boolean"&&(n.once===!0||n.signal instanceof AbortSignal)?{capture:n.capture,passive:n.passive}:n}function Rm(n){return n==null?"c=0":typeof n=="boolean"?"c="+(n?"1":"0"):"c="+(n.capture?"1":"0")}function jm(n,e,t,a){if(n.length===0)return-1;a=Rm(a);for(var i=0;i<n.length;i++){var r=n[i];if(r.type===e&&r.listener===t&&Rm(r.optionsOrUseCapture)===a)return i}return-1}pt.prototype.dispatchEvent=function(n){var e=N(this._fragmentFiber);if(e===null)return!0;e=nn(e);var t=this._eventListeners;if(t!==null&&0<t.length||!n.bubbles){var a=e.nodeType===9?e.createComment(""):document.createTextNode("");if(t)for(var i=0;i<t.length;i++){var r=t[i];a.addEventListener(r.type,r.attachedListener,cr(r.optionsOrUseCapture))}if(e.appendChild(a),n=a.dispatchEvent(n),t)for(i=0;i<t.length;i++)r=t[i],a.removeEventListener(r.type,r.attachedListener,cr(r.optionsOrUseCapture));return e.removeChild(a),n}return e.dispatchEvent(n)},pt.prototype.focus=function(n){v(this._fragmentFiber.child,!0,zm,n,void 0,void 0)};function zm(n,e){return n.tag===6?!1:(n=nn(n),dv(n,e))}pt.prototype.focusLast=function(n){var e=[];v(this._fragmentFiber.child,!0,Tc,e,void 0,void 0);for(var t=e.length-1;0<=t&&!zm(e[t],n);t--);};function Tc(n,e){return e.push(n),!1}pt.prototype.blur=function(){var n=N(this._fragmentFiber);n!==null&&(n=nn(n),n=hs(n).activeElement,n!==null&&v(this._fragmentFiber.child,!1,ev,n,void 0,void 0))};function ev(n,e){return n.tag===6?!1:(n=nn(n),n===e||n.contains(e)?(e.blur(),!0):!1)}pt.prototype.observeUsing=function(n){this._observers===null&&(this._observers=new Set),this._observers.add(n),v(this._fragmentFiber.child,!1,tv,n,void 0,void 0)};function tv(n,e){return n.tag===6||(n=nn(n),e.observe(n)),!1}pt.prototype.unobserveUsing=function(n){var e=this._observers;if(e!==null&&e.has(n)){e.delete(n),v(this._fragmentFiber.child,!1,av,n,void 0,void 0);for(var t=e=0;t<Dt.length;t++){var a=Dt[t];a.fragmentInstance===this&&a.observer===n?n.unobserve(a.instance):Dt[e++]=a}Dt.length=e}};function av(n,e){return n.tag===6||(n=nn(n),e.unobserve(n)),!1}var Dt=[],Nc=!1;function iv(n,e,t){Dt.push({fragmentInstance:n,observer:e,instance:t}),Nc||(Nc=!0,hv(function(){Nc=!1;var a=Dt;Dt=[];for(var i=0;i<a.length;i++){var r=a[i];r.observer.unobserve(r.instance)}}))}pt.prototype.getClientRects=function(){var n=[];return v(this._fragmentFiber.child,!1,rv,n,void 0,void 0),n};function rv(n,e){if(n.tag===6){n=n.stateNode;var t=n.ownerDocument.createRange();t.selectNodeContents(n),e.push.apply(e,t.getClientRects())}else n=nn(n),e.push.apply(e,n.getClientRects());return!1}pt.prototype.getRootNode=function(n){var e=N(this._fragmentFiber);return e===null?this:nn(e).getRootNode(n)},pt.prototype.compareDocumentPosition=function(n){var e=N(this._fragmentFiber);if(e===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var t=[];v(this._fragmentFiber.child,!1,Tc,t,void 0,void 0);var a=nn(e);if(t.length===0){if(t=a,U(this._fragmentFiber)){n:{for(e=this._fragmentFiber.return;e!==null;){if(e.tag===4){e=e.stateNode.containerInfo;break n}if(e.tag===3||e.tag===5||e.tag===27)break;e=e.return}e=null}e!=null&&(t=e)}e=this._fragmentFiber;var i=a=t.compareDocumentPosition(n);return t===n?i=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(t=G(e)[1],t===null?i=Node.DOCUMENT_POSITION_PRECEDING:(n=nn(t).compareDocumentPosition(n),i=n===0||n&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}e=nn(t[0]),i=nn(t[t.length-1]);var r=U(this._fragmentFiber)?e.parentElement:a;if(r==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=r.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_CONTAINED_BY,r=r.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var s=e.compareDocumentPosition(n),o=i.compareDocumentPosition(n),h=s&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=a&&r&&s&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,e=a&&e===n||r&&i===n||h||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&e===n||!r&&i===n?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:s,e&Node.DOCUMENT_POSITION_DISCONNECTED||e&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||sv(e,this._fragmentFiber,t[0],t[t.length-1],n)?e:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function sv(n,e,t,a,i){var r=Ce(i);if(n&Node.DOCUMENT_POSITION_CONTAINED_BY){if(t=!!r)n:{for(;r!==null;){if(r.tag===7&&(r===e||r.alternate===e)){t=!0;break n}r=r.return}t=!1}return t}if(n&Node.DOCUMENT_POSITION_CONTAINS){if(r===null)return r=i.ownerDocument,i===r||i===r.documentElement||i===r.body;n:{for(r=e,e=N(e);r!==null;){if(!(r.tag!==5&&r.tag!==3&&r.tag!==27||r!==e&&r.alternate!==e)){r=!0;break n}r=r.return}r=!1}return r}return n&Node.DOCUMENT_POSITION_PRECEDING?((e=!!r)&&!(e=r===t)&&(e=qn(t,r,Yn),e===null?e=!1:(v(e,!0,hn,r,t),r=gn,gn=null,e=r!==null)),e):n&Node.DOCUMENT_POSITION_FOLLOWING?((e=!!r)&&!(e=r===a)&&(e=qn(a,r,Yn),e===null?e=!1:(v(e,!0,Nn,r,a),r=gn,mn=gn=null,e=r!==null)),e):!1}function Dm(n,e){var t=n.ownerDocument.createRange();t.selectNodeContents(n),n=t.getBoundingClientRect(),window.scrollTo(window.scrollX+n.left,e?window.scrollY+n.top:window.scrollY+n.bottom-window.innerHeight)}pt.prototype.scrollIntoView=function(n){if(typeof n=="object")throw Error(c(566));var e=[];v(this._fragmentFiber.child,!1,Tc,e,void 0,void 0);var t=n!==!1;if(e.length===0){var a=G(this._fragmentFiber);if(a=t?a[1]||a[0]||N(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){n=nn(a),Dm(n,t);return}if(a=nn(a),a.nodeType!==9){if(a.nodeType===11){t="host"in a?a.host:null,t!==null&&t.scrollIntoView(n);return}a.scrollIntoView(n)}}for(a=t?e.length-1:0;a!==(t?-1:e.length);){var i=e[a];i.tag===6?(i=nn(i),Dm(i,t)):nn(i).scrollIntoView(n),a+=t?-1:1}};function lv(n,e){return n=nn(n),qm(n,e),!1}function qm(n,e){n.reactFragments==null&&(n.reactFragments=new Set),n.reactFragments.add(e)}function Bm(n,e){var t=e._eventListeners;if(t!==null)for(var a=0;a<t.length;a++){var i=t[a];n.addEventListener(i.type,i.attachedListener,cr(i.optionsOrUseCapture))}n.nodeType!==3&&(t=e._observers,t!==null&&t.forEach(function(r){for(var s=0,o=0;o<Dt.length;o++){var h=Dt[o];(h.fragmentInstance!==e||h.observer!==r||h.instance!==n)&&(Dt[s++]=h)}Dt.length=s,r.observe(n)}),qm(n,e))}function ov(n,e){var t=e._eventListeners;if(t!==null)for(var a=0;a<t.length;a++){var i=t[a];n.removeEventListener(i.type,i.attachedListener,cr(i.optionsOrUseCapture))}n.nodeType!==3&&(t=e._observers,t!==null&&t.forEach(function(r){typeof r.rootMargin=="string"?iv(e,r,n):r.unobserve(n)}),n.reactFragments!=null&&n.reactFragments.delete(e))}function kc(n){var e=n.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var t=e;switch(e=e.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":kc(t),Me(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}n.removeChild(t)}}function uv(n,e,t,a){for(;n.nodeType===1;){var i=t;if(n.nodeName.toLowerCase()!==e.toLowerCase()){if(!a&&(n.nodeName!=="INPUT"||n.type!=="hidden"))break}else if(a){if(!n[et])switch(e){case"meta":if(!n.hasAttribute("itemprop"))break;return n;case"link":if(r=n.getAttribute("rel"),r==="stylesheet"&&n.hasAttribute("data-precedence"))break;if(r!==i.rel||n.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||n.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||n.getAttribute("title")!==(i.title==null?null:i.title))break;return n;case"style":if(n.hasAttribute("data-precedence"))break;return n;case"script":if(r=n.getAttribute("src"),(r!==(i.src==null?null:i.src)||n.getAttribute("type")!==(i.type==null?null:i.type)||n.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&r&&n.hasAttribute("async")&&!n.hasAttribute("itemprop"))break;return n;default:return n}}else if(e==="input"&&n.type==="hidden"){var r=i.name==null?null:""+i.name;if(i.type==="hidden"&&n.getAttribute("name")===r)return n}else return n;if(n=Nt(n.nextSibling),n===null)break}return null}function cv(n,e,t){if(e==="")return null;for(;n.nodeType!==3;)if((n.nodeType!==1||n.nodeName!=="INPUT"||n.type!=="hidden")&&!t||(n=Nt(n.nextSibling),n===null))return null;return n}function Hm(n,e){for(;n.nodeType!==8;)if((n.nodeType!==1||n.nodeName!=="INPUT"||n.type!=="hidden")&&!e||(n=Nt(n.nextSibling),n===null))return null;return n}function Oc(n){return n.data==="$?"||n.data==="$~"}function Ac(n){return n.data==="$!"||n.data==="$?"&&n.ownerDocument.readyState!=="loading"}function fv(n,e){var t=n.ownerDocument;if(n.data==="$~")n._reactRetry=e;else if(n.data!=="$?"||t.readyState!=="loading")e();else{var a=function(){e(),t.removeEventListener("DOMContentLoaded",a)};t.addEventListener("DOMContentLoaded",a),n._reactRetry=a}}function Nt(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return n}var Mc=null;function Um(n){n=n.nextSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"||t==="/&"){if(e===0)return Nt(n.nextSibling);e--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||e++}n=n.nextSibling}return null}function Gm(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(e===0)return n;e--}else t!=="/$"&&t!=="/&"||e++}n=n.previousSibling}return null}function dv(n,e){function t(){a=!0}if(n.ownerDocument.activeElement===n)return!0;var a=!1;try{n.ownerDocument.addEventListener("focus",t,!0),(n.focus||HTMLElement.prototype.focus).call(n,e)}finally{n.ownerDocument.removeEventListener("focus",t,!0)}return a}function hv(n){km(function(){km(function(e){return n(e)})})}function Ym(n,e,t){switch(e=hs(t),n){case"html":if(n=e.documentElement,!n)throw Error(c(452));return n;case"head":if(n=e.head,!n)throw Error(c(453));return n;case"body":if(n=e.body,!n)throw Error(c(454));return n;default:throw Error(c(451))}}function Im(n,e,t){for(var a in t){var i=t[a];t.hasOwnProperty(a)&&i!=null&&Wn(n,e,a,null,Y1,i)}t.dangerouslySetInnerHTML!=null&&(n.textContent=""),n.onclick===Ut&&(n.onclick=null),Me(n)}function Cc(n){for(var e=n.attributes;e.length;)n.removeAttributeNode(e[0]);Me(n)}var kt=new Map,Vm=new Set;function ms(n){if(typeof n.getRootNode=="function"){var e=n.getRootNode();if(e.nodeType===9||e.nodeType===11)return e}return n.nodeType===9?n:n.ownerDocument}var ga=fn.d;fn.d={f:mv,r:pv,D:gv,C:vv,L:bv,m:yv,X:_v,S:wv,M:xv};function mv(){var n=ga.f(),e=Ul();return n||e}function pv(n){var e=na(n);e!==null&&e.tag===5&&e.type==="form"?Qd(e):ga.r(n)}var fr=typeof document>"u"?null:document;function Km(n,e,t){var a=fr;if(a&&typeof e=="string"&&e){var i=Zn(e);i='link[rel="'+n+'"][href="'+i+'"]',typeof t=="string"&&(i+='[crossorigin="'+t+'"]'),Vm.has(i)||(Vm.add(i),n={rel:n,crossOrigin:t,href:e},a.querySelector(i)===null&&(e=a.createElement("link"),Ge(e,"link",n),we(e),a.head.appendChild(e)))}}function gv(n){ga.D(n),Km("dns-prefetch",n,null)}function vv(n,e){ga.C(n,e),Km("preconnect",n,e)}function bv(n,e,t){ga.L(n,e,t);var a=fr;if(a&&n&&e){var i='link[rel="preload"][as="'+Zn(e)+'"]';e==="image"&&t&&t.imageSrcSet?(i+='[imagesrcset="'+Zn(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(i+='[imagesizes="'+Zn(t.imageSizes)+'"]')):i+='[href="'+Zn(n)+'"]';var r=i;switch(e){case"style":r=dr(n);break;case"script":r=hr(n)}if(!(kt.has(r)||(n=ln({rel:"preload",href:e==="image"&&t&&t.imageSrcSet?void 0:n,as:e},t),kt.set(r,n),a.querySelector(i)!==null||e==="style"&&a.querySelector(ps(r))||e==="script"&&a.querySelector(gs(r))))){var s=a.createElement("link");Ge(s,"link",n),e==="style"&&(s[$t]=!0,s.onload=s.onerror=function(){zs(s)}),we(s),a.head.appendChild(s)}}}function yv(n,e){ga.m(n,e);var t=fr;if(t&&n){var a=e&&typeof e.as=="string"?e.as:"script",i='link[rel="modulepreload"][as="'+Zn(a)+'"][href="'+Zn(n)+'"]',r=i;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":r=hr(n)}if(!kt.has(r)&&(n=ln({rel:"modulepreload",href:n},e),kt.set(r,n),t.querySelector(i)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(gs(r)))return}a=t.createElement("link"),Ge(a,"link",n),we(a),t.head.appendChild(a)}}}function wv(n,e,t){ga.S(n,e,t);var a=fr;if(a&&n){var i=ea(a).hoistableStyles,r=dr(n);e=e||"default";var s=i.get(r);if(!s){var o={loading:0,preload:null};if(s=a.querySelector(ps(r)))o.loading=5;else{n=ln({rel:"stylesheet",href:n,"data-precedence":e},t),(t=kt.get(r))&&Lc(n,t);var h=s=a.createElement("link");we(h),Ge(h,"link",n),h._p=new Promise(function(_,T){h.onload=_,h.onerror=T}),h.addEventListener("load",function(){o.loading|=1}),h.addEventListener("error",function(){o.loading|=2}),o.loading|=4,Xl(s,e,a)}s={type:"stylesheet",instance:s,count:1,state:o},i.set(r,s)}}}function _v(n,e){ga.X(n,e);var t=fr;if(t&&n){var a=ea(t).hoistableScripts,i=hr(n),r=a.get(i);r||(r=t.querySelector(gs(i)),r||(n=ln({src:n,async:!0},e),(e=kt.get(i))&&Rc(n,e),r=t.createElement("script"),we(r),Ge(r,"link",n),t.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},a.set(i,r))}}function xv(n,e){ga.M(n,e);var t=fr;if(t&&n){var a=ea(t).hoistableScripts,i=hr(n),r=a.get(i);r||(r=t.querySelector(gs(i)),r||(n=ln({src:n,async:!0,type:"module"},e),(e=kt.get(i))&&Rc(n,e),r=t.createElement("script"),we(r),Ge(r,"link",n),t.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},a.set(i,r))}}function Qm(n,e,t,a){var i=(i=qt.current)?ms(i):null;if(!i)throw Error(c(446));switch(n){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(t=dr(t.href),e=ea(i).hoistableStyles,a=e.get(t),a||(a={type:"style",instance:null,count:0,state:null},e.set(t,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){n=dr(t.href);var r=ea(i).hoistableStyles,s=r.get(n);if(s||(i=i.ownerDocument||i,s={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},r.set(n,s),(r=i.querySelector(ps(n)))?r._p||(s.instance=r,s.state.loading=5):(r=kt.get(n),r||(r={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},kt.set(n,r)),Sv(i,n,r,s.state))),e&&a===null)throw Error(c(528,""));return s}if(e&&a!==null)throw Error(c(529,""));return null;case"script":return e=t.async,t=t.src,typeof t=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(t=hr(t),e=ea(i).hoistableScripts,a=e.get(t),a||(a={type:"script",instance:null,count:0,state:null},e.set(t,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(c(444,n))}}function dr(n){return'href="'+Zn(n)+'"'}function ps(n){return'link[rel="stylesheet"]['+n+"]"}function Xm(n){return ln({},n,{"data-precedence":n.precedence,precedence:null})}function Sv(n,e,t,a){if(e=n.querySelector('link[rel="preload"][as="style"]['+e+"]")){if(e[$t]!==!0){a.loading=1;return}}else e=n.createElement("link"),e[$t]=!0,e.onload=e.onerror=zs.bind(null,e),Ge(e,"link",t),we(e),n.head.appendChild(e);a.preload=e,e.addEventListener("load",function(){return a.loading|=1}),e.addEventListener("error",function(){return a.loading|=2})}function hr(n){return'[src="'+Zn(n)+'"]'}function gs(n){return"script[async]"+n}function Jm(n,e,t){if(e.count++,e.instance===null)switch(e.type){case"style":var a=n.querySelector('style[data-href~="'+Zn(t.href)+'"]');if(a)return e.instance=a,we(a),a;var i=ln({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return a=(n.ownerDocument||n).createElement("style"),we(a),Ge(a,"style",i),Xl(a,t.precedence,n),e.instance=a;case"stylesheet":i=dr(t.href);var r=n.querySelector(ps(i));if(r)return e.state.loading|=4,e.instance=r,we(r),r;a=Xm(t),(i=kt.get(i))&&Lc(a,i),r=(n.ownerDocument||n).createElement("link"),we(r);var s=r;return s._p=new Promise(function(o,h){s.onload=o,s.onerror=h}),Ge(r,"link",a),e.state.loading|=4,Xl(r,t.precedence,n),e.instance=r;case"script":return r=hr(t.src),(i=n.querySelector(gs(r)))?(e.instance=i,we(i),i):(a=t,(i=kt.get(r))&&(a=ln({},t),Rc(a,i)),n=n.ownerDocument||n,i=n.createElement("script"),we(i),Ge(i,"link",a),n.head.appendChild(i),e.instance=i);case"void":return null;default:throw Error(c(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(a=e.instance,e.state.loading|=4,Xl(a,t.precedence,n));return e.instance}function Xl(n,e,t){for(var a=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=a.length?a[a.length-1]:null,r=i,s=0;s<a.length;s++){var o=a[s];if(o.dataset.precedence===e)r=o;else if(r!==i)break}r?r.parentNode.insertBefore(n,r.nextSibling):(e=t.nodeType===9?t.head:t,e.insertBefore(n,e.firstChild))}function Lc(n,e){n.crossOrigin==null&&(n.crossOrigin=e.crossOrigin),n.referrerPolicy==null&&(n.referrerPolicy=e.referrerPolicy),n.title==null&&(n.title=e.title)}function Rc(n,e){n.crossOrigin==null&&(n.crossOrigin=e.crossOrigin),n.referrerPolicy==null&&(n.referrerPolicy=e.referrerPolicy),n.integrity==null&&(n.integrity=e.integrity)}var Jl=null;function Zm(n,e,t){if(Jl===null){var a=new Map,i=Jl=new Map;i.set(t,a)}else i=Jl,a=i.get(t),a||(a=new Map,i.set(t,a));if(a.has(n))return a;for(a.set(n,null),t=t.getElementsByTagName(n),i=0;i<t.length;i++){var r=t[i];if(!(r[et]||r[Oe]||n==="link"&&r.getAttribute("rel")==="stylesheet")&&r.namespaceURI!=="http://www.w3.org/2000/svg"){var s=r.getAttribute(e)||"";s=n+s;var o=a.get(s);o?o.push(r):a.set(s,[r])}}return a}function jc(n,e,t){n=n.ownerDocument||n,n.head.insertBefore(t,e==="title"?n.querySelector("head > title"):null)}function Ev(n,e,t){if(t===1||e.itemProp!=null)return!1;switch(n){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(n=e.disabled,typeof e.precedence=="string"&&n==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function Pm(n,e){return n==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function Fm(n){return!(n.type==="stylesheet"&&(n.state.loading&3)===0)}function Wm(n){return(n.width||100)*(n.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function $m(n,e){typeof e.decode=="function"&&(n.imgCount++,e.complete||(n.imgBytes+=Wm(e),n.suspenseyImages.push(e)),n=kv.bind(n),e.decode().then(n,n))}function Tv(n,e,t,a){if(t.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var i=dr(a.href),r=e.querySelector(ps(i));if(r){e=r._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(n.count++,n=vs.bind(n),e.then(n,n)),t.state.loading|=4,t.instance=r,we(r);return}r=e.ownerDocument||e,a=Xm(a),(i=kt.get(i))&&Lc(a,i),r=r.createElement("link"),we(r);var s=r;s._p=new Promise(function(o,h){s.onload=o,s.onerror=h}),Ge(r,"link",a),t.instance=r}n.stylesheets===null&&(n.stylesheets=new Map),n.stylesheets.set(t,e),(e=t.state.preload)&&(t.state.loading&3)===0&&(n.count++,t=vs.bind(n),e.addEventListener("load",t),e.addEventListener("error",t))}}var Zl=0;function Nv(n,e){return n.stylesheets&&n.count===0&&Fl(n,n.stylesheets),0<n.count||0<n.imgCount?function(t){var a=setTimeout(function(){if(n.stylesheets&&Fl(n,n.stylesheets),n.unsuspend){var r=n.unsuspend;n.unsuspend=null,r()}},6e4+e);0<n.imgBytes&&Zl===0&&(Zl=62500*V1());var i=setTimeout(function(){if(n.waitingForImages=!1,n.count===0&&(n.stylesheets&&Fl(n,n.stylesheets),n.unsuspend)){var r=n.unsuspend;n.unsuspend=null,r()}},(n.imgBytes>Zl?50:800)+e);return n.unsuspend=t,function(){n.unsuspend=null,clearTimeout(a),clearTimeout(i)}}:null}function np(n){if(n.count===0&&(n.imgCount===0||!n.waitingForImages)){if(n.stylesheets)Fl(n,n.stylesheets);else if(n.unsuspend){var e=n.unsuspend;n.unsuspend=null,e()}}}function vs(){this.count--,np(this)}function kv(){this.imgCount--,np(this)}var Pl=null;function Fl(n,e){n.stylesheets=null,n.unsuspend!==null&&(n.count++,Pl=new Map,e.forEach(Ov,n),Pl=null,vs.call(n))}function Ov(n,e){if(!(e.state.loading&4)){var t=Pl.get(n);if(t)var a=t.get(null);else{t=new Map,Pl.set(n,t);for(var i=n.querySelectorAll("link[data-precedence],style[data-precedence]"),r=0;r<i.length;r++){var s=i[r];(s.nodeName==="LINK"||s.getAttribute("media")!=="not all")&&(t.set(s.dataset.precedence,s),a=s)}a&&t.set(null,a)}i=e.instance,s=i.getAttribute("data-precedence"),r=t.get(s)||a,r===a&&t.set(null,i),t.set(s,i),this.count++,a=vs.bind(this),i.addEventListener("load",a),i.addEventListener("error",a),r?r.parentNode.insertBefore(i,r.nextSibling):(n=n.nodeType===9?n.head:n,n.insertBefore(i,n.firstChild)),e.state.loading|=4}}var mr={$$typeof:ue,Provider:null,Consumer:null,_currentValue:Fe,_currentValue2:Fe,_threadCount:0};function Av(n,e,t,a,i,r,s,o,h){this.tag=1,this.containerInfo=n,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Sa(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Sa(0),this.hiddenUpdates=Sa(null),this.identifierPrefix=a,this.onUncaughtError=i,this.onCaughtError=r,this.onRecoverableError=s,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=h,this.transitionTypes=null,this.incompleteTransitions=new Map}function ep(n,e,t,a,i,r,s,o,h,_,T,M){return n=new Av(n,e,t,s,h,_,T,M,o),e=1,r===!0&&(e|=24),r=tt(3,null,null,e),n.current=r,r.stateNode=n,e=Zo(),e.refCount++,n.pooledCache=e,e.refCount++,r.memoizedState={element:a,isDehydrated:t,cache:e},$o(r),n}function tp(n){return n?(n=Ui,n):Ui}function ap(n,e,t,a,i,r){i=tp(i),a.context===null?a.context=i:a.pendingContext=i,a=Ra(e),a.payload={element:t},r=r===void 0?null:r,r!==null&&(a.callback=r),t=ja(n,a,e),t!==null&&(st(t,n,e),Jr(t,n,e))}function ip(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function zc(n,e){ip(n,e),(n=n.alternate)&&ip(n,e)}function rp(n){if(n.tag===13||n.tag===31){var e=ri(n,67108864);e!==null&&st(e,n,67108864),zc(n,67108864)}}function sp(n){if(n.tag===13||n.tag===31){var e=mt();e=Ai(e);var t=ri(n,e);t!==null&&st(t,n,e),zc(n,e)}}var pr=!0;function Mv(n,e,t,a){var i=en.T;en.T=null;var r=fn.p;try{fn.p=2,Dc(n,e,t,a)}finally{fn.p=r,en.T=i}}function Cv(n,e,t,a){var i=en.T;en.T=null;var r=fn.p;try{fn.p=8,Dc(n,e,t,a)}finally{fn.p=r,en.T=i}}function Dc(n,e,t,a){if(pr){var i=qc(a);if(i===null)vc(n,e,a,Wl,t),op(n,a);else if(Rv(i,n,e,t,a))a.stopPropagation();else if(op(n,a),e&4&&-1<Lv.indexOf(n)){for(;i!==null;){var r=na(i);if(r!==null)switch(r.tag){case 3:if(r=r.stateNode,r.current.memoizedState.isDehydrated){var s=Wt(r.pendingLanes);if(s!==0){var o=r;for(o.pendingLanes|=2,o.entangledLanes|=2;s;){var h=1<<31-I(s);o.entanglements[1]|=h,s&=~h}Pt(r),(Kn&6)===0&&(ql=Ve()+500,cs(0))}}break;case 31:case 13:o=ri(r,2),o!==null&&st(o,r,2),Ul(),zc(r,2)}if(r=qc(a),r===null&&vc(n,e,a,Wl,t),r===i)break;i=r}i!==null&&a.stopPropagation()}else vc(n,e,a,null,t)}}function qc(n){return n=xo(n),Bc(n)}var Wl=null;function Bc(n){if(Wl=null,n=Ce(n),n!==null){var e=O(n);if(e===null)n=null;else{var t=e.tag;if(t===13){if(n=C(e),n!==null)return n;n=null}else if(t===31){if(n=R(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null)}}return Wl=n,null}function lp(n){switch(n){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(As()){case Ms:return 2;case Or:return 8;case At:case m:return 32;case L:return 268435456;default:return 32}default:return 32}}var Hc=!1,Qa=null,Xa=null,Ja=null,bs=new Map,ys=new Map,Za=[],Lv="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function op(n,e){switch(n){case"focusin":case"focusout":Qa=null;break;case"dragenter":case"dragleave":Xa=null;break;case"mouseover":case"mouseout":Ja=null;break;case"pointerover":case"pointerout":bs.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":ys.delete(e.pointerId)}}function ws(n,e,t,a,i,r){return n===null||n.nativeEvent!==r?(n={blockedOn:e,domEventName:t,eventSystemFlags:a,nativeEvent:r,targetContainers:[i]},e!==null&&(e=na(e),e!==null&&rp(e)),n):(n.eventSystemFlags|=a,e=n.targetContainers,i!==null&&e.indexOf(i)===-1&&e.push(i),n)}function Rv(n,e,t,a,i){switch(e){case"focusin":return Qa=ws(Qa,n,e,t,a,i),!0;case"dragenter":return Xa=ws(Xa,n,e,t,a,i),!0;case"mouseover":return Ja=ws(Ja,n,e,t,a,i),!0;case"pointerover":var r=i.pointerId;return bs.set(r,ws(bs.get(r)||null,n,e,t,a,i)),!0;case"gotpointercapture":return r=i.pointerId,ys.set(r,ws(ys.get(r)||null,n,e,t,a,i)),!0}return!1}function up(n){var e=Ce(n.target);if(e!==null){var t=O(e);if(t!==null){if(e=t.tag,e===13){if(e=C(t),e!==null){n.blockedOn=e,js(n.priority,function(){sp(t)});return}}else if(e===31){if(e=R(t),e!==null){n.blockedOn=e,js(n.priority,function(){sp(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function $l(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=qc(n.nativeEvent);if(t===null){t=n.nativeEvent;var a=new t.constructor(t.type,t);_o=a,t.target.dispatchEvent(a),_o=null}else return e=na(t),e!==null&&rp(e),n.blockedOn=t,!1;e.shift()}return!0}function cp(n,e,t){$l(n)&&t.delete(e)}function jv(){Hc=!1,Qa!==null&&$l(Qa)&&(Qa=null),Xa!==null&&$l(Xa)&&(Xa=null),Ja!==null&&$l(Ja)&&(Ja=null),bs.forEach(cp),ys.forEach(cp)}function no(n,e){n.blockedOn===e&&(n.blockedOn=null,Hc||(Hc=!0,l.unstable_scheduleCallback(l.unstable_NormalPriority,jv)))}var eo=null;function fp(n){eo!==n&&(eo=n,l.unstable_scheduleCallback(l.unstable_NormalPriority,function(){eo===n&&(eo=null);for(var e=0;e<n.length;e+=3){var t=n[e],a=n[e+1],i=n[e+2];if(typeof a!="function"){if(Bc(a||t)===null)continue;break}var r=na(t);r!==null&&(n.splice(e,3),e-=3,wu(r,{pending:!0,data:i,method:t.method,action:a},a,i))}}))}function gr(n){function e(h){return no(h,n)}Qa!==null&&no(Qa,n),Xa!==null&&no(Xa,n),Ja!==null&&no(Ja,n),bs.forEach(e),ys.forEach(e);for(var t=0;t<Za.length;t++){var a=Za[t];a.blockedOn===n&&(a.blockedOn=null)}for(;0<Za.length&&(t=Za[0],t.blockedOn===null);)up(t),t.blockedOn===null&&Za.shift();if(t=(n.ownerDocument||n).$$reactFormReplay,t!=null)for(a=0;a<t.length;a+=3){var i=t[a],r=t[a+1],s=i[D]||null;if(typeof r=="function")s||fp(t);else if(s){var o=null;if(r&&r.hasAttribute("formAction")){if(i=r,s=r[D]||null)o=s.formAction;else if(Bc(i)!==null)continue}else o=s.action;typeof o=="function"?t[a+1]=o:(t.splice(a,3),a-=3),fp(t)}}}function dp(){function n(r){r.canIntercept&&r.info==="react-transition"&&r.intercept({handler:function(){return new Promise(function(s){return i=s})},focusReset:"manual",scroll:"manual"})}function e(){i!==null&&(i(),i=null),a||setTimeout(t,20)}function t(){if(!a&&!navigation.transition){var r=navigation.currentEntry;r&&r.url!=null&&navigation.navigate(r.url,{state:r.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,i=null;return navigation.addEventListener("navigate",n),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(t,100),function(){a=!0,navigation.removeEventListener("navigate",n),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),i!==null&&(i(),i=null)}}}function Uc(n){this._internalRoot=n}to.prototype.render=Uc.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(c(409));var t=e.current,a=mt();ap(t,a,n,e,null,null)},to.prototype.unmount=Uc.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;ap(n.current,2,null,n,null,null),Ul(),e[an]=null}};function to(n){this._internalRoot=n}to.prototype.unstable_scheduleHydration=function(n){if(n){var e=Rs();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Za.length&&e!==0&&e<Za[t].priority;t++);Za.splice(t,0,n),t===0&&up(n)}};var hp=d.version;if(hp!=="19.3.1")throw Error(c(527,hp,"19.3.1"));fn.findDOMNode=function(n){var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(c(188)):(n=Object.keys(n).join(","),Error(c(268,n)));return n=H(e),n=n!==null?z(n):null,n=n===null?null:n.stateNode,n};var zv={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:en,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ao=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ao.isDisabled&&ao.supportsFiber)try{te=ao.inject(zv),Bn=ao}catch{}}return xs.createRoot=function(n,e){if(!S(n))throw Error(c(299));var t=!1,a="",i=th,r=ah,s=ih;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(a=e.identifierPrefix),e.onUncaughtError!==void 0&&(i=e.onUncaughtError),e.onCaughtError!==void 0&&(r=e.onCaughtError),e.onRecoverableError!==void 0&&(s=e.onRecoverableError)),e=ep(n,1,!1,null,null,t,a,null,i,r,s,dp),n[an]=e.current,gc(n),new Uc(e)},xs.hydrateRoot=function(n,e,t){if(!S(n))throw Error(c(299));var a=!1,i="",r=th,s=ah,o=ih,h=null;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(r=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(o=t.onRecoverableError),t.formState!==void 0&&(h=t.formState)),e=ep(n,1,!0,e,t??null,a,i,h,r,s,o,dp),e.context=tp(null),t=e.current,a=mt(),a=Ai(a),i=Ra(a),i.callback=null,ja(t,i,a),t=a,e.current.lanes=t,ti(e,t),Pt(e),n[an]=e.current,gc(n),new to(e)},xs.version="19.3.1",xs}var Sp;function Vv(){if(Sp)return Yc.exports;Sp=1;function l(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l)}catch(d){console.error(d)}}return l(),Yc.exports=Iv(),Yc.exports}var Kv=Vv();const Qv=_r(Kv);var B=lf();const fo=_r(B),of=["python","javascript","java","cpp"];function Xv(){try{const l=localStorage.getItem("selectedLanguage");return l&&of.includes(l)?l:"python"}catch{return"python"}}const Kp=B.createContext(void 0),Jv=({children:l})=>{const[d,f]=B.useState(Xv);return B.useEffect(()=>{try{localStorage.setItem("selectedLanguage",d)}catch{}},[d]),u.jsx(Kp.Provider,{value:{selectedLanguage:d,setSelectedLanguage:f},children:l})};function Qp(){const l=B.useContext(Kp);if(l===void 0)throw new Error("useLanguage must be used within a LanguageProvider");return l}const Xp=B.createContext(void 0);function Zv({children:l}){const[d,f]=B.useState(!1),c=()=>f(!0),S=()=>f(!1),O=()=>f(!d);return u.jsx(Xp.Provider,{value:{isSidebarOpen:d,showSidebar:c,hideSidebar:S,toggleSidebar:O},children:l})}function uf(){const l=B.useContext(Xp);if(l===void 0)throw new Error("useSidebar must be used within SidebarProvider");return l}const Jp=B.createContext(void 0);function Pv({children:l}){const[d,f]=B.useState("finder");return u.jsx(Jp.Provider,{value:{view:d,setView:f},children:l})}function mo(){const l=B.useContext(Jp);if(l===void 0)throw new Error("useView must be used within ViewProvider");return l}const Fv="_topbar_1gvoe_1",Wv="_container_1gvoe_17",$v="_leading_1gvoe_50",nb="_visuallyHidden_1gvoe_60",eb="_wordmark_1gvoe_72",tb="_title_1gvoe_89",ab="_segmented_1gvoe_128",ib="_segment_1gvoe_128",rb="_tools_1gvoe_204",sb="_select_1gvoe_222",lb="_selectChevron_1gvoe_266",ob="_iconLink_1gvoe_282",ub="_hamburger_1gvoe_311",cb="_inactive_1gvoe_321",fb="_hamburgerIcon_1gvoe_331",db="_hamburgerTop_1gvoe_341",hb="_open_1gvoe_344",mb="_hamburgerMiddle_1gvoe_348",pb="_hamburgerBottom_1gvoe_355",de={topbar:Fv,container:Wv,leading:$v,visuallyHidden:nb,wordmark:eb,title:tb,segmented:ab,segment:ib,tools:rb,select:sb,selectChevron:lb,iconLink:ob,hamburger:ub,inactive:cb,hamburgerIcon:fb,hamburgerTop:db,open:hb,hamburgerMiddle:mb,hamburgerBottom:pb};function Gn(...l){let d="";for(const f of l)if(f){if(typeof f=="string"||typeof f=="number")d+=(d&&" ")+f;else if(Array.isArray(f)){const c=Gn(...f);c&&(d+=(d&&" ")+c)}else if(typeof f=="object")for(const c in f)f[c]&&(d+=(d&&" ")+c)}return d}function cf(){const l=document.documentElement,d=getComputedStyle(l).getPropertyValue("--navbar-height");return parseFloat(d)||76}function po(l,d=0){const f=document.querySelector(l);if(!f)return;const c=f.getBoundingClientRect().top+window.scrollY,S=window.matchMedia("(prefers-reduced-motion: reduce)").matches;window.scrollTo({top:Math.max(0,c-d),behavior:S?"auto":"smooth"})}const gb=2,vb=2e3;let af=0;function ff(){cancelAnimationFrame(af)}function bb(l,d){ff();const f=performance.now();let c=-1,S=0;const O=()=>{const C=document.querySelector(l);if(C){const q=C.getBoundingClientRect().top+window.scrollY;S=q===c?S+1:0,c=q}const R=performance.now()-f>vb;if(S>=gb||R){po(l,d);return}af=requestAnimationFrame(O)};af=requestAnimationFrame(O)}const yb="modulepreload",wb=function(l){return"/leetcode-pattern-drill/"+l},Ep={},Ns=function(d,f,c){let S=Promise.resolve();if(f&&f.length>0){let q=function(H){return Promise.all(H.map(z=>Promise.resolve(z).then(v=>({status:"fulfilled",value:v}),v=>({status:"rejected",reason:v}))))};document.getElementsByTagName("link");const C=document.querySelector("meta[property=csp-nonce]"),R=C?.nonce||C?.getAttribute("nonce");S=q(f.map(H=>{if(H=wb(H),H in Ep)return;Ep[H]=!0;const z=H.endsWith(".css"),v=z?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${H}"]${v}`))return;const N=document.createElement("link");if(N.rel=z?"stylesheet":yb,z||(N.as="script"),N.crossOrigin="",N.href=H,R&&N.setAttribute("nonce",R),document.head.appendChild(N),z)return new Promise((U,G)=>{N.addEventListener("load",U),N.addEventListener("error",()=>G(new Error(`Unable to preload CSS for ${H}`)))})}))}function O(C){const R=new Event("vite:preloadError",{cancelable:!0});if(R.payload=C,window.dispatchEvent(R),!R.defaultPrevented)throw C}return S.then(C=>{for(const R of C||[])R.status==="rejected"&&O(R.reason);return d().catch(O)})},_b="_button_1ebwq_1",xb={button:_b},Sb="dyslexic-font";function Tp(){Ns(()=>Promise.resolve({}),__vite__mapDeps([0])),Ns(()=>Promise.resolve({}),__vite__mapDeps([1]))}function Eb(){const[l,d]=B.useState(!1);B.useEffect(()=>{const c=document.documentElement.getAttribute("data-font")==="dyslexic";c&&Tp(),d(c)},[]);const f=()=>{const c=!l;d(c),c?(Tp(),document.documentElement.setAttribute("data-font","dyslexic")):document.documentElement.removeAttribute("data-font"),document.documentElement.dispatchEvent(new Event("fontChange"));try{localStorage.setItem(Sb,c?"1":"0")}catch{}};return u.jsx("button",{type:"button",className:xb.button,"aria-pressed":l,"aria-label":"OpenDyslexic font",title:"Use the OpenDyslexic font",onClick:f,children:"Aa"})}const Tb="_container_1j9je_1",Nb="_input_1j9je_7",kb="_label_1j9je_18",Ob="_indicator_1j9je_41",Ab="_sun_1j9je_65",Mb="_moon_1j9je_72",vr={container:Tb,input:Nb,label:kb,indicator:Ob,sun:Ab,moon:Mb},Cb="theme";function Np(){document.documentElement.dispatchEvent(new Event("themeChange"))}function Lb(){const[l,d]=B.useState("dark");B.useEffect(()=>{const c=document.documentElement.getAttribute("data-theme")==="light"?"light":"dark";d(c),Np()},[]);const f=()=>{const c=l==="light"?"dark":"light";d(c),document.documentElement.setAttribute("data-theme",c);try{localStorage.setItem(Cb,c)}catch{}Np()};return u.jsxs("div",{className:vr.container,children:[u.jsx("input",{className:vr.input,"aria-label":"Light theme",role:"switch",id:"theme-switch",type:"checkbox",checked:l==="light",onChange:f}),u.jsx("label",{className:vr.label,htmlFor:"theme-switch",title:"Toggle light theme",children:u.jsxs("span",{className:vr.indicator,children:[u.jsx("svg",{className:vr.moon,viewBox:"0 0 16 16","aria-hidden":"true",children:u.jsx("path",{d:"M13 9.5A5.5 5.5 0 0 1 6.5 3a5.5 5.5 0 1 0 6.5 6.5Z"})}),u.jsxs("svg",{className:vr.sun,viewBox:"0 0 16 16","aria-hidden":"true",children:[u.jsx("circle",{cx:"8",cy:"8",r:"2.75"}),u.jsx("path",{d:"M8 1.5v1.75M8 12.75v1.75M1.5 8h1.75M12.75 8h1.75M3.4 3.4l1.25 1.25M11.35 11.35l1.25 1.25M3.4 12.6l1.25-1.25M11.35 4.65l1.25-1.25"})]})]})})]})}function Rb(){return u.jsx("svg",{viewBox:"0 0 128 128",children:u.jsxs("g",{fill:"var(--svg-github-fill)",children:[u.jsx("path",{clipRule:"evenodd",fillRule:"evenodd",d:"M64 5.103c-33.347 0-60.388 27.035-60.388 60.388 0 26.682 17.303 49.317 41.297 57.303 3.017.56 4.125-1.31 4.125-2.905 0-1.44-.056-6.197-.082-11.243-16.8 3.653-20.345-7.125-20.345-7.125-2.747-6.98-6.705-8.836-6.705-8.836-5.48-3.748.413-3.67.413-3.67 6.063.425 9.257 6.223 9.257 6.223 5.386 9.23 14.127 6.562 17.573 5.02.542-3.903 2.107-6.568 3.834-8.076-13.413-1.525-27.514-6.704-27.514-29.843 0-6.593 2.36-11.98 6.223-16.21-.628-1.52-2.695-7.662.584-15.98 0 0 5.07-1.623 16.61 6.19C53.7 35 58.867 34.327 64 34.304c5.13.023 10.3.694 15.127 2.033 11.526-7.813 16.59-6.19 16.59-6.19 3.287 8.317 1.22 14.46.593 15.98 3.872 4.23 6.215 9.617 6.215 16.21 0 23.194-14.127 28.3-27.574 29.796 2.167 1.874 4.097 5.55 4.097 11.183 0 8.08-.07 14.583-.07 16.572 0 1.607 1.088 3.49 4.148 2.897 23.98-7.994 41.263-30.622 41.263-57.294C124.388 32.14 97.35 5.104 64 5.104z"}),u.jsx("path",{d:"M26.484 91.806c-.133.3-.605.39-1.035.185-.44-.196-.685-.605-.543-.906.13-.31.603-.395 1.04-.188.44.197.69.61.537.91zm2.446 2.729c-.287.267-.85.143-1.232-.28-.396-.42-.47-.983-.177-1.254.298-.266.844-.14 1.24.28.394.426.472.984.17 1.255zm2.382 3.477c-.37.258-.976.017-1.35-.52-.37-.538-.37-1.183.01-1.44.373-.258.97-.025 1.35.507.368.545.368 1.19-.01 1.452zm3.261 3.361c-.33.365-1.036.267-1.552-.23-.527-.487-.674-1.18-.343-1.544.336-.366 1.045-.264 1.564.23.527.486.686 1.18.333 1.543zm4.5 1.951c-.147.473-.825.688-1.51.486-.683-.207-1.13-.76-.99-1.238.14-.477.823-.7 1.512-.485.683.206 1.13.756.988 1.237m4.943.361c.017.498-.563.91-1.28.92-.723.017-1.308-.387-1.315-.877 0-.503.568-.91 1.29-.924.717-.013 1.306.387 1.306.88zm4.598-.782c.086.485-.413.984-1.126 1.117-.7.13-1.35-.172-1.44-.653-.086-.498.422-.997 1.122-1.126.714-.123 1.354.17 1.444.663zm0 0"})]})})}const jb=[{id:"finder",label:"Pattern Finder"},{id:"pareto",label:"Pareto Set"},{id:"cheatsheet",label:"Reference"}],zb={python:"Python",javascript:"JavaScript",java:"Java",cpp:"C++"};function Db({forwardedRef:l}){const d=B.useRef(null),{isSidebarOpen:f,showSidebar:c,hideSidebar:S,toggleSidebar:O}=uf(),{view:C,setView:R}=mo(),{selectedLanguage:q,setSelectedLanguage:H}=Qp();B.useLayoutEffect(()=>{if(!d.current)return;const G=new ResizeObserver(X=>{for(const nn of X){const gn=nn.borderBoxSize[0].blockSize;document.documentElement.style.setProperty("--topbar-height",`${gn}px`)}});return G.observe(d.current),()=>G.disconnect()},[]);const z=G=>{G.preventDefault(),window.history.replaceState({},"",window.location.pathname),po("main",cf()-2)},v=()=>O(),N=G=>{G!==C&&(ff(),R(G),G==="finder"?S():window.matchMedia("(max-width: 768px)").matches||c(),window.scrollTo({top:0}))},U=G=>{H(G.target.value)};return u.jsx("header",{ref:d,className:de.topbar,children:u.jsxs("div",{className:de.container,children:[u.jsxs("div",{className:de.leading,children:[u.jsxs("button",{ref:l,type:"button",className:Gn(de.hamburger,C==="finder"&&de.inactive),onClick:v,"aria-label":f?"Hide sections":"Show sections","aria-expanded":f,"aria-controls":"sidebar-sections",children:[u.jsx("span",{className:Gn(de.hamburgerIcon,de.hamburgerTop,f&&de.open)}),u.jsx("span",{className:Gn(de.hamburgerIcon,de.hamburgerMiddle,f&&de.open)}),u.jsx("span",{className:Gn(de.hamburgerIcon,de.hamburgerBottom,f&&de.open)})]}),u.jsx("div",{className:de.segmented,role:"group","aria-label":"View",children:jb.map(({id:G,label:X})=>u.jsx("button",{type:"button",className:de.segment,"aria-pressed":C===G,onClick:()=>N(G),children:X},G))})]}),u.jsx("a",{href:"/leetcode-pattern-drill/",className:de.wordmark,onClick:z,children:u.jsx("h1",{className:de.title,children:"Pattern Drill"})}),u.jsxs("div",{className:de.tools,children:[u.jsxs("label",{className:de.select,children:[u.jsx("span",{className:de.visuallyHidden,children:"Template language"}),u.jsx("select",{value:q,onChange:U,children:of.map(G=>u.jsx("option",{value:G,children:zb[G]},G))}),u.jsx("svg",{className:de.selectChevron,viewBox:"0 0 12 12","aria-hidden":"true",children:u.jsx("path",{d:"M2.5 4.5 6 8l3.5-3.5"})})]}),u.jsx(Eb,{}),u.jsx(Lb,{}),u.jsx("a",{href:"https://github.com/Tyler-Reagan/leetcode-pattern-drill","aria-label":"GitHub source",className:de.iconLink,target:"_blank",rel:"noopener noreferrer",children:u.jsx(Rb,{})})]})]})})}const qb="_sidebar_u19dm_1",Bb="_exit_u19dm_17",Hb="_hide_u19dm_20",Ub="_heading_u19dm_29",Gb="_scrollContainer_u19dm_41",Ss={sidebar:qb,exit:Bb,hide:Hb,heading:Ub,scrollContainer:Gb};var io={},kp;function Yb(){if(kp)return io;kp=1,io.match=O,io.parse=C;var l=/(?:(only|not)?\s*([^\s\(\)]+)(?:\s*and)?\s*)?(.+)?/i,d=/\(\s*([^\s\:\)]+)\s*(?:\:\s*([^\s\)]+))?\s*\)/,f=/^(?:(min|max)-)?(.+)/,c=/(em|rem|px|cm|mm|in|pt|pc)?$/,S=/(dpi|dpcm|dppx)?$/;function O(z,v){return C(z).some(function(N){var U=N.inverse,G=N.type==="all"||v.type===N.type;if(G&&U||!(G||U))return!1;var X=N.expressions.every(function(nn){var gn=nn.feature,mn=nn.modifier,hn=nn.value,Nn=v[gn];if(!Nn)return!1;switch(gn){case"orientation":case"scan":return Nn.toLowerCase()===hn.toLowerCase();case"width":case"height":case"device-width":case"device-height":hn=H(hn),Nn=H(Nn);break;case"resolution":hn=q(hn),Nn=q(Nn);break;case"aspect-ratio":case"device-aspect-ratio":case"device-pixel-ratio":hn=R(hn),Nn=R(Nn);break;case"grid":case"color":case"color-index":case"monochrome":hn=parseInt(hn,10)||1,Nn=parseInt(Nn,10)||0;break}switch(mn){case"min":return Nn>=hn;case"max":return Nn<=hn;default:return Nn===hn}});return X&&!U||!X&&U})}function C(z){return z.split(",").map(function(v){v=v.trim();var N=v.match(l),U=N[1],G=N[2],X=N[3]||"",nn={};return nn.inverse=!!U&&U.toLowerCase()==="not",nn.type=G?G.toLowerCase():"all",X=X.match(/\([^\)]+\)/g)||[],nn.expressions=X.map(function(gn){var mn=gn.match(d),hn=mn[1].toLowerCase().match(f);return{modifier:hn[1],feature:hn[2],value:mn[2]}}),nn})}function R(z){var v=Number(z),N;return v||(N=z.match(/^(\d+)\s*\/\s*(\d+)$/),v=N[1]/N[2]),v}function q(z){var v=parseFloat(z),N=String(z).match(S)[1];switch(N){case"dpcm":return v/2.54;case"dppx":return v*96;default:return v}}function H(z){var v=parseFloat(z),N=String(z).match(c)[1];switch(N){case"em":return v*16;case"rem":return v*16;case"cm":return v*96/2.54;case"mm":return v*96/2.54/10;case"in":return v*96;case"pt":return v*72;case"pc":return v*72/12;default:return v}}return io}var Xc,Op;function Ib(){if(Op)return Xc;Op=1;var l=Yb().match,d=typeof window<"u"?window.matchMedia:null;function f(S,O,C){var R=this,q;d&&!C&&(q=d.call(window,S)),q?(this.matches=q.matches,this.media=q.media,q.addListener(v)):(this.matches=l(S,O),this.media=S),this.addListener=H,this.removeListener=z,this.dispose=N;function H(U){q&&q.addListener(U)}function z(U){q&&q.removeListener(U)}function v(U){R.matches=U.matches,R.media=U.media}function N(){q&&q.removeListener(v)}}function c(S,O,C){return new f(S,O,C)}return Xc=c,Xc}var Vb=Ib();const Kb=_r(Vb);var Qb=/[A-Z]/g,Xb=/^ms-/,Jc={};function Jb(l){return"-"+l.toLowerCase()}function Zp(l){if(Jc.hasOwnProperty(l))return Jc[l];var d=l.replace(Qb,Jb);return Jc[l]=Xb.test(d)?"-"+d:d}function Zb(l,d){if(l===d)return!0;if(!l||!d)return!1;const f=Object.keys(l),c=Object.keys(d),S=f.length;if(c.length!==S)return!1;for(let O=0;O<S;O++){const C=f[O];if(l[C]!==d[C]||!Object.prototype.hasOwnProperty.call(d,C))return!1}return!0}var Zc={exports:{}},Pc,Ap;function Pb(){if(Ap)return Pc;Ap=1;var l="SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";return Pc=l,Pc}var Fc,Mp;function Fb(){if(Mp)return Fc;Mp=1;var l=Pb();function d(){}function f(){}return f.resetWarningCache=d,Fc=function(){function c(C,R,q,H,z,v){if(v!==l){var N=new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");throw N.name="Invariant Violation",N}}c.isRequired=c;function S(){return c}var O={array:c,bigint:c,bool:c,func:c,number:c,object:c,string:c,symbol:c,any:c,arrayOf:S,element:c,elementType:c,instanceOf:S,node:c,objectOf:S,oneOf:S,oneOfType:S,shape:S,exact:S,checkPropTypes:f,resetWarningCache:d};return O.PropTypes=O,O},Fc}var Cp;function Wb(){return Cp||(Cp=1,Zc.exports=Fb()()),Zc.exports}var $b=Wb();const Qn=_r($b),Pe=Qn.oneOfType([Qn.string,Qn.number]),Pp={all:Qn.bool,grid:Qn.bool,aural:Qn.bool,braille:Qn.bool,handheld:Qn.bool,print:Qn.bool,projection:Qn.bool,screen:Qn.bool,tty:Qn.bool,tv:Qn.bool,embossed:Qn.bool},n0={orientation:Qn.oneOf(["portrait","landscape"]),scan:Qn.oneOf(["progressive","interlace"]),aspectRatio:Qn.string,deviceAspectRatio:Qn.string,height:Pe,deviceHeight:Pe,width:Pe,deviceWidth:Pe,color:Qn.bool,colorIndex:Qn.bool,monochrome:Qn.bool,resolution:Pe,type:Object.keys(Pp)},{type:O4,...e0}=n0,t0={minAspectRatio:Qn.string,maxAspectRatio:Qn.string,minDeviceAspectRatio:Qn.string,maxDeviceAspectRatio:Qn.string,minHeight:Pe,maxHeight:Pe,minDeviceHeight:Pe,maxDeviceHeight:Pe,minWidth:Pe,maxWidth:Pe,minDeviceWidth:Pe,maxDeviceWidth:Pe,minColor:Qn.number,maxColor:Qn.number,minColorIndex:Qn.number,maxColorIndex:Qn.number,minMonochrome:Qn.number,maxMonochrome:Qn.number,minResolution:Pe,maxResolution:Pe,...e0},a0={...Pp,...t0};var i0={all:a0};const r0=l=>`not ${l}`,s0=(l,d)=>{const f=Zp(l);return typeof d=="number"&&(d=`${d}px`),d===!0?f:d===!1?r0(f):`(${f}: ${d})`},l0=l=>l.join(" and "),o0=l=>{const d=[];return Object.keys(i0.all).forEach(f=>{const c=l[f];c!=null&&d.push(s0(f,c))}),l0(d)},u0=B.createContext(void 0),c0=l=>l.query||o0(l),Lp=l=>l?Object.keys(l).reduce((f,c)=>(f[Zp(c)]=l[c],f),{}):void 0,Fp=()=>{const l=B.useRef(!1);return B.useEffect(()=>{l.current=!0},[]),l.current},f0=l=>{const d=B.useContext(u0),f=()=>Lp(l)||Lp(d),[c,S]=B.useState(f);return B.useEffect(()=>{const O=f();Zb(c,O)||S(O)},[l,d]),c},d0=l=>{const d=()=>c0(l),[f,c]=B.useState(d);return B.useEffect(()=>{const S=d();f!==S&&c(S)},[l]),f},h0=(l,d)=>{const f=()=>Kb(l,d||{},!!d),[c,S]=B.useState(f),O=Fp();return B.useEffect(()=>{if(O){const C=f();return S(C),()=>{C&&C.dispose()}}},[l,d]),c},m0=l=>{const[d,f]=B.useState(l.matches);return B.useEffect(()=>{const c=S=>{f(S.matches)};return l.addListener(c),f(l.matches),()=>{l.removeListener(c)}},[l]),d},Wp=(l,d,f)=>{const c=f0(d),S=d0(l);if(!S)throw new Error("Invalid or missing MediaQuery!");const O=h0(S,c),C=m0(O),R=Fp();return B.useEffect(()=>{R&&f&&f(C)},[C]),B.useEffect(()=>()=>{O&&O.dispose()},[]),C};function $p(l,d){B.useEffect(()=>{const f=c=>{const S=c.target;(Array.isArray(l)?l:[l]).every(R=>R.current&&!R.current.contains(S))&&d()};return document.addEventListener("mousedown",f),()=>document.removeEventListener("mousedown",f)},[l,d])}const p0="_accordion_mpgt4_1",g0="_button_mpgt4_7",v0="_open_mpgt4_42",b0="_leaf_mpgt4_46",y0="_hint_mpgt4_51",w0="_content_mpgt4_64",Wa={accordion:p0,button:g0,open:v0,leaf:b0,hint:y0,content:w0};function _0(l){const d=parseFloat(l);return!isNaN(d)&&isFinite(d)}function Rp(l){return typeof l=="string"&&l[l.length-1]==="%"&&_0(l.substring(0,l.length-1))}function Wc(l,d,f){d===0&&!f&&l?.style&&l?.children.length>0&&(l.style.display="none")}function x0(l,d){d===0&&l?.style&&(l.style.display="")}const S0={animating:"rah-animating",animatingUp:"rah-animating--up",animatingDown:"rah-animating--down",animatingToHeightZero:"rah-animating--to-height-zero",animatingToHeightAuto:"rah-animating--to-height-auto",animatingToHeightSpecific:"rah-animating--to-height-specific",static:"rah-static",staticHeightZero:"rah-static--height-zero",staticHeightAuto:"rah-static--height-auto",staticHeightSpecific:"rah-static--height-specific"};function jp(l,d){return[l.static,d===0&&l.staticHeightZero,typeof d=="number"&&d>0?l.staticHeightSpecific:null,d==="auto"&&l.staticHeightAuto].filter(f=>f).join(" ")}const E0=["animateOpacity","animationStateClasses","applyInlineTransitions","children","className","contentClassName","contentRef","delay","duration","easing","height","onHeightAnimationEnd","onHeightAnimationStart","style","disableDisplayNone"],T0=fo.forwardRef((l,d)=>{const{animateOpacity:f=!1,animationStateClasses:c={},applyInlineTransitions:S=!0,children:O,className:C="",contentClassName:R,delay:q=0,disableDisplayNone:H=!1,duration:z=500,easing:v="ease",height:N,onHeightAnimationEnd:U,onHeightAnimationStart:G,style:X,contentRef:nn}=l,gn={...l};E0.forEach(j=>{delete gn[j]});const mn=B.useRef(N),hn=B.useRef(null),Nn=B.useRef(void 0),Yn=B.useRef(void 0),qn=B.useRef({...S0,...c}),ln=typeof window<"u",vn=B.useRef(ln&&window.matchMedia?window.matchMedia("(prefers-reduced-motion)").matches:!1),kn=vn.current?0:q,_n=vn.current?0:z;let Jn=N,oe="visible";typeof N=="number"?(Jn=N<0?0:N,oe="hidden"):Rp(Jn)&&(Jn=N==="0%"?0:N,oe="hidden");const[Ie,Ne]=B.useState(Jn),[ue,Y]=B.useState(oe),[un,P]=B.useState(!1),[Mn,xn]=B.useState(jp(qn.current,N));B.useEffect(()=>{Wc(hn.current,Ie,H)},[]),B.useEffect(()=>{if(N!==mn.current&&hn.current){x0(hn.current,mn.current),hn.current.style.overflow="hidden";const j=hn.current.offsetHeight;hn.current.style.overflow="";const sn=_n+kn;let F,cn,Ln="hidden",On;const en=mn.current==="auto";typeof N=="number"?(F=N<0?0:N,cn=F):Rp(N)?(F=N==="0%"?0:N,cn=F):(F=j,cn="auto",Ln=void 0),en&&(cn=F,F=j);const fn=[qn.current.animating,(mn.current==="auto"||N<mn.current)&&qn.current.animatingUp,(N==="auto"||N>mn.current)&&qn.current.animatingDown,cn===0&&qn.current.animatingToHeightZero,cn==="auto"&&qn.current.animatingToHeightAuto,typeof cn=="number"&&cn>0?qn.current.animatingToHeightSpecific:null].filter($a=>$a).join(" "),Fe=jp(qn.current,cn);Ne(F),Y("hidden"),P(!en),xn(fn),clearTimeout(Yn.current),clearTimeout(Nn.current),en?(On=!0,Yn.current=setTimeout(()=>{Ne(cn),Y(Ln),P(On),G?.(cn),Nn.current=setTimeout(()=>{P(!1),xn(Fe),Wc(hn.current,cn,H),U?.(cn)},sn)},50)):(G?.(F),Yn.current=setTimeout(()=>{Ne(cn),Y(Ln),P(!1),xn(Fe),N!=="auto"&&Wc(hn.current,F,H),U?.(F)},sn))}return mn.current=Jn,()=>{clearTimeout(Yn.current),clearTimeout(Nn.current)}},[N]);const le={...X,height:Ie,overflow:ue||X?.overflow};un&&S&&(le.transition=`height ${_n}ms ${v} ${kn}ms`,X?.transition&&(le.transition=`${X.transition}, ${le.transition}`),le.WebkitTransition=le.transition);const ge={};f&&(ge.transition=`opacity ${_n}ms ${v} ${kn}ms`,ge.WebkitTransition=ge.transition,Ie===0&&(ge.opacity=0));const g=typeof gn["aria-hidden"]<"u"?gn["aria-hidden"]:N===0;return fo.createElement("div",{...gn,"aria-hidden":g,className:`${Mn} ${C}`,style:le,ref:d},fo.createElement("div",{className:R,style:ge,ref:j=>{hn.current=j,nn&&(nn.current=j)}},O))});function N0(){return u.jsx("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"black",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:u.jsx("polyline",{points:"6 9 12 15 18 9"})})}const ho="pd-nav-link";function ng(l,d){const{view:f,setView:c}=mo(),[S,O]=B.useState(()=>window.location.hash);return B.useEffect(()=>{const q=()=>O(window.location.hash);return window.addEventListener(ho,q),window.addEventListener("hashchange",q),()=>{window.removeEventListener(ho,q),window.removeEventListener("hashchange",q)}},[]),{isCurrent:f!=="finder"&&S===l,onClick:q=>{q.preventDefault(),window.history.replaceState({},"",l),window.dispatchEvent(new Event(ho)),d?.(),ff();const H=cf()-2;f==="finder"?(c("cheatsheet"),bb(l,H)):po(l,H)}}}function k0({title:l,children:d}){const[f,c]=B.useState(!1),S=f?"auto":0,O=Gn(Wa.button,f&&Wa.open),C=()=>c(!f);return u.jsxs("div",{className:Wa.accordion,children:[u.jsxs("button",{type:"button",className:O,onClick:C,"aria-expanded":f,children:[u.jsx("span",{children:l}),u.jsx(N0,{})]}),u.jsx(T0,{animateOpacity:!0,height:S,duration:400,children:u.jsx("div",{className:Wa.content,children:d})})]})}function O0({href:l,title:d,hint:f}){const{isCurrent:c,onClick:S}=ng(l);return u.jsx("div",{className:Wa.accordion,children:u.jsxs("a",{href:l,"data-toc-link":!0,className:Gn(Wa.button,Wa.leaf),"aria-current":c?"location":void 0,"aria-keyshortcuts":f,onClick:S,children:[u.jsx("span",{children:d}),f&&u.jsx("span",{className:Wa.hint,"aria-hidden":"true",children:f})]})})}const A0="_linkWrapper_lvxoz_1",M0="_link_lvxoz_1",zp={linkWrapper:A0,link:M0},C0="_tooltip_cgi4r_1",L0="_exit_cgi4r_15",R0="_text_cgi4r_28",$c={tooltip:C0,exit:L0,text:R0};var j0=Vp();const z0=_r(j0);function D0({anchorRef:l,content:d,showTooltip:f}){const c=B.useRef(null),[S,O]=B.useState(null),[C,R]=B.useState(!1),q=Gn($c.tooltip,!f&&$c.exit),H=()=>R(!1),z=()=>{f||R(!0)};return B.useEffect(()=>{if(!f||!l.current)return;const v=l.current.getBoundingClientRect(),N=c.current?.offsetHeight??0,U=v.left+window.scrollX,G=v.top+window.scrollY-N-4;O({top:G,left:U})},[f]),(f||!C)&&l.current&&z0.createPortal(u.jsx("div",{ref:c,className:q,style:S??{},onAnimationStart:H,onAnimationEnd:z,children:u.jsx("span",{className:$c.text,children:d})}),document.body)}function q0({href:l,description:d}){const f=B.useRef(null),[c,S]=B.useState(!1),O=B.useRef(void 0),C=()=>{clearTimeout(O.current),S(!1)},{isCurrent:R,onClick:q}=ng(l,C),H=()=>{clearTimeout(O.current),O.current=setTimeout(()=>S(!0),700)};return B.useEffect(()=>()=>clearTimeout(O.current),[]),u.jsxs("div",{className:zp.linkWrapper,children:[u.jsx("a",{ref:f,href:l,className:zp.link,onClick:q,"data-toc-link":!0,"aria-current":R?"location":void 0,"aria-description":d,onMouseEnter:H,onMouseLeave:C,children:d}),u.jsx(D0,{anchorRef:f,content:d,showTooltip:c})]})}function B0({entries:l}){return u.jsx(u.Fragment,{children:l.map(d=>d.links?u.jsx(k0,{title:d.title,children:d.links.map(f=>u.jsx(q0,{href:f.href,description:f.label},f.href))},d.title):d.href?u.jsx(O0,{href:d.href,title:d.title,hint:d.hint},d.href):null)})}const b=(l,d,f,c=!1)=>c?{lc:l,name:d,slug:f,loose:c}:{lc:l,name:d,slug:f},Ti={rootId:"q-input",nodes:{"q-input":{id:"q-input",question:"What does the problem give you?",options:[{cue:"an array, a string, or a 2D board of values",next:"q-array"},{cue:"a linked list",next:"q-list"},{cue:"a binary tree or BST",next:"q-tree"},{cue:"a graph, edges, prerequisites, or a grid of cells you move between",next:"q-graph"},{cue:"a data stream, or a design-a-class prompt",next:"q-design"},{cue:"an integer n, or work done on its individual bits",next:"q-number"}]},"q-array":{id:"q-array",question:"What does it ask about the array or string?",options:[{cue:"a contiguous subarray or substring, or range sums or products",next:"q-subarray"},{cue:"a pair or triplet that hits a target or scores best, a palindrome, or an in-place edit",next:"q-pointers"},{cue:"searching a sorted or rotated array, or the smallest or largest value that works",next:"q-search"},{cue:"the next greater or smaller element of each item",next:"q-mono"},{cue:"counts, duplicates, membership, top K or repeated largest, brackets, words",next:"q-lookup"},{cue:"choices over elements: generate them all, or find the best or count the ways",next:"q-choices"},{cue:"intervals with a start and an end",next:"q-intervals"},{cue:"walking a 2D matrix in a fixed order: spiral, layers, rotation, or diagonals",next:"matrix-traversal"}]},"q-intervals":{id:"q-intervals",question:"What about the intervals?",options:[{cue:"merge overlapping ones, or insert a new one",next:"sort-first"},{cue:"fewest to remove so none overlap, or fewest points that hit them all",next:"intervals-greedy-end"},{cue:"most that overlap at once, like rooms or vehicles needed",next:"intervals-max-overlap"}]},"q-subarray":{id:"q-subarray",question:"What does it want from the subarray or substring?",options:[{cue:"sum or average of each size-K window",next:"sliding-window-fixed"},{cue:"longest or shortest window that meets a rule",next:"q-window-variable"},{cue:"count subarrays with exactly K distinct or odd",next:"sliding-window-exactly-k"},{cue:"a sum or product over a range: equal to K, between i and j, or everything except one index",next:"q-prefix"},{cue:"maximum sum subarray of any length",next:"dp-kadane"},{cue:"max or min inside each size-K window",next:"monotonic-deque"},{cue:"the longest palindromic substring, or how many substrings are palindromes",next:"palindrome-expand-center"}]},"q-window-variable":{id:"q-window-variable",question:"What does the window rule check?",options:[{cue:"sum or product vs a target, with non-negative numbers",next:"sliding-window-variable"},{cue:"which characters the window holds, and how many of each",next:"hashmap-sliding-window"}]},"q-prefix":{id:"q-prefix",question:"What kind of range-total question?",options:[{cue:"many queries for the sum between index i and j",next:"prefix-sum-range"},{cue:"for each index, a total of everything except that index",next:"prefix-sum-range"},{cue:"count or longest subarrays with sum K, when values can be negative",next:"prefix-sum-hashmap"}]},"q-pointers":{id:"q-pointers",question:"What kind of pair, check, or edit?",options:[{cue:"a pair or triplet that hits a target, when the array is sorted or the values matter, not their positions",next:"two-pointers-converging"},{cue:"a palindrome or other mirror-image check",next:"two-pointers-converging"},{cue:"the longest palindromic substring, or how many substrings are palindromes",next:"palindrome-expand-center"},{cue:"the best pair where how far apart they are is part of the score",next:"two-pointers-converging"},{cue:"the largest rise from an earlier element to a later one",next:"dp-kadane"},{cue:"walking two separate inputs together",next:"two-pointers-two-inputs"},{cue:"rewriting the array in place, keeping some elements and moving or dropping the rest",next:"two-pointers-fast-slow-inplace"},{cue:"two numbers that hit a target in an unsorted array, returning their original positions",next:"hashmap-frequency"}]},"q-search":{id:"q-search",question:"What are you searching for?",options:[{cue:"a given value, or the minimum, in a sorted or rotated array",next:"binary-search-classic"},{cue:"first position of X, or where to insert X",next:"binary-search-left-bound"},{cue:"last position of X, or count of elements <= X",next:"binary-search-right-bound"},{cue:"smallest capacity or speed that works (minimize the max)",next:"binary-search-answer-minimize"},{cue:"largest distance or size that works (maximize the min)",next:"binary-search-answer-maximize"}]},"q-mono":{id:"q-mono",question:"What do you need for each element?",options:[{cue:"the next greater element for each item",next:"monotonic-stack-decreasing"},{cue:"the next smaller element for each item",next:"monotonic-stack-increasing"},{cue:"max or min inside each size-K window",next:"monotonic-deque"}]},"q-lookup":{id:"q-lookup",question:"What do you need to do with the data?",options:[{cue:"counting or grouping items that match",next:"hashmap-frequency"},{cue:"whether a value, or the value next to it, is present, in linear time",next:"hashmap-frequency"},{cue:"the K best items, or the Kth one, by size or frequency",next:"heap-top-k"},{cue:"repeatedly take the largest values, combine them, and put the result back",next:"heap-top-k"},{cue:"matching or nested structure, where the last thing opened closes first",next:"stack-matching"},{cue:"prefix lookups over a word list",next:"trie"},{cue:"building an output string piece by piece",next:"string-building"},{cue:"operating on the bits of numbers",next:"q-bits"}]},"q-bits":{id:"q-bits",question:"What do you do with the bits?",options:[{cue:"every value appears twice except one, or one number in 0..n is missing",next:"xor-cancel"},{cue:"test, set, clear or count bits, or check a power of two",next:"bit-manipulation"}]},"q-choices":{id:"q-choices",question:"What are you trying to do with the choices?",options:[{cue:"generate every subset, permutation, or combination",next:"q-backtrack"},{cue:"best cost, or number of ways, over the choices",next:"q-dp"},{cue:"a locally best move each step is enough",next:"greedy"}]},"q-backtrack":{id:"q-backtrack",question:"What are you generating?",options:[{cue:"subsets or combinations of distinct items",next:"backtracking"},{cue:"every ordering of the items",next:"backtracking-permutations"},{cue:"the input has duplicates and each answer must be unique",next:"backtracking-dedupe"},{cue:"placements that must satisfy a constraint, so partial choices can be rejected early (N-Queens, Sudoku, word search)",next:"backtracking-pruning"}]},"q-dp":{id:"q-dp",question:"What do the choices look like?",options:[{cue:"items you can reuse any number of times",next:"dp-unbounded-knapsack"},{cue:"each item can be used at most once",next:"dp-01-knapsack"},{cue:"ordering or matching within one or two sequences",next:"dp-sequences"},{cue:"something else, where each state depends on earlier states",next:"q-dp-style"}]},"q-dp-style":{id:"q-dp-style",question:"Which way is the recurrence easier to write?",options:[{cue:"recurse from a state and cache the result",next:"dp-top-down"},{cue:"fill dp[i] or dp[r][c] from earlier cells",next:"dp-bottom-up"}]},"q-list":{id:"q-list",question:"What do you do with the list?",options:[{cue:"a cycle, the middle, or a position counted from the end",next:"linked-list-fast-slow"},{cue:"interleave or compare the front half with the back half",next:"linked-list-split-reverse-merge"},{cue:"reverse the list, a sublist, or k-groups",next:"linked-list-reverse"},{cue:"merge two sorted lists",next:"linked-list-merge-sorted"},{cue:"merge K sorted lists",next:"heap-merge-k"}]},"q-tree":{id:"q-tree",question:"What does it ask about the tree?",options:[{cue:"what the tree looks like level by level, or from one side",next:"tree-bfs"},{cue:"a measure of the whole tree, like its height or balance",next:"tree-dfs-recursive"},{cue:"the best path anywhere in the tree, which need not pass through the root (diameter, max path sum)",next:"tree-dfs-global"},{cue:"a change made at every node, or whether two trees match or one appears inside the other",next:"tree-dfs-recursive"},{cue:"a check at each node against its ancestors on the path from the root",next:"tree-dfs-recursive"},{cue:"find, insert, or delete a value in a BST, or the lowest node above two given nodes",next:"bst-walk"},{cue:"a BST's values in sorted order, one at a time or up to the kth",next:"tree-dfs-iterative"}]},"q-graph":{id:"q-graph",question:"What does it ask about the graph or grid?",options:[{cue:"everything connected to a start: count regions, measure them, or copy them",next:"graph-dfs"},{cue:"which cells connect to the edge of the grid",next:"graph-dfs"},{cue:"shortest path or minimum steps",next:"q-shortest"},{cue:"an order that respects prerequisites, or proof that none exists",next:"topological-sort"},{cue:"whether two items are already in the same group, or an edge closes an undirected cycle",next:"union-find"},{cue:"minimum cost to connect all points",next:"mst"},{cue:"a grid where you can only move right or down",next:"q-dp"}]},"q-shortest":{id:"q-shortest",question:"What kind of shortest path?",options:[{cue:"unweighted edges, from one start",next:"graph-bfs-shortest-path"},{cue:"spreads from many sources at once",next:"multi-source-bfs"},{cue:"weighted edges",next:"shortest-path-weighted"}]},"q-design":{id:"q-design",question:"What must the structure support?",options:[{cue:"median of a data stream",next:"two-heaps"},{cue:"the Kth largest of the values so far, after each new value",next:"heap-top-k"},{cue:"only the items from a recent time span or the last N arrivals, or a fixed-size queue",next:"queue-design"},{cue:"constant-time lookup plus keeping items ordered by when they were last used",next:"design-hashmap-linked-list"},{cue:"storing words so prefix and exact lookups are fast",next:"trie"},{cue:"a stack that also answers a question about its contents, like its minimum, in constant time",next:"stack-matching"},{cue:"stepping back through a history of actions",next:"stack-matching"}]},"q-number":{id:"q-number",question:"What does it ask about n?",options:[{cue:"bit-level properties of n",next:"bit-manipulation"},{cue:"the nth term defined by earlier terms",next:"q-dp"},{cue:"the largest x whose square is still at most n",next:"binary-search-answer-maximize"},{cue:"guess the number in 1..n",next:"binary-search-classic"}]}},leaves:{"two-pointers-converging":{id:"two-pointers-converging",name:"Two pointers, converging",pattern:"Two Pointers",summary:"Sorted array pairs/triplets, palindromes, in-place reversal. Start at both ends and move the pointer whose side cannot be part of the answer.",problems:[b(167,"Two Sum II - Input Array Is Sorted","two-sum-ii-input-array-is-sorted"),b(15,"3Sum","3sum"),b(11,"Container With Most Water","container-with-most-water"),b(125,"Valid Palindrome","valid-palindrome")],templateIds:["two-pointers-one-input"]},"two-pointers-two-inputs":{id:"two-pointers-two-inputs",name:"Two pointers, two inputs",pattern:"Two Pointers",summary:"Merge sorted arrays, subsequence checks. One pointer per input; advance the one whose element is consumed.",problems:[b(88,"Merge Sorted Array","merge-sorted-array"),b(392,"Is Subsequence","is-subsequence"),b(986,"Interval List Intersections","interval-list-intersections")],templateIds:["two-pointers-two-inputs"]},"two-pointers-fast-slow-inplace":{id:"two-pointers-fast-slow-inplace",name:"Two pointers, read/write in place",pattern:"Two Pointers",summary:"Remove duplicates, move zeroes, partition in O(1) space. A fast pointer reads every element; a slow pointer marks where the next kept element is written.",problems:[b(26,"Remove Duplicates from Sorted Array","remove-duplicates-from-sorted-array"),b(283,"Move Zeroes","move-zeroes"),b(27,"Remove Element","remove-element"),b(75,"Sort Colors","sort-colors")],templateIds:["two-pointers-fast-slow-inplace"]},"sliding-window-fixed":{id:"sliding-window-fixed",name:"Sliding window, fixed size",pattern:"Sliding Window",summary:"Every window of exactly K elements. Add the entering element and remove the leaving one so each step is O(1).",problems:[b(643,"Maximum Average Subarray I","maximum-average-subarray-i"),b(1456,"Maximum Number of Vowels in a Substring of Given Length","maximum-number-of-vowels-in-a-substring-of-given-length")],templateIds:["sliding-window"]},"sliding-window-variable":{id:"sliding-window-variable",name:"Sliding window, variable size",pattern:"Sliding Window",summary:"Longest/shortest subarray meeting a sum-style rule with non-negative values. Expand right, shrink left while the window is invalid (or while valid, for shortest).",problems:[b(209,"Minimum Size Subarray Sum","minimum-size-subarray-sum"),b(713,"Subarray Product Less Than K","subarray-product-less-than-k"),b(1004,"Max Consecutive Ones III","max-consecutive-ones-iii")],templateIds:["sliding-window"]},"sliding-window-exactly-k":{id:"sliding-window-exactly-k",name:"Sliding window, exactly K",pattern:"Sliding Window",summary:'"Exactly K" is not monotonic, so count it as atMost(K) - atMost(K-1), each a standard variable window.',problems:[b(992,"Subarrays with K Different Integers","subarrays-with-k-different-integers"),b(1248,"Count Number of Nice Subarrays","count-number-of-nice-subarrays"),b(930,"Binary Subarrays With Sum","binary-subarrays-with-sum")],templateIds:["sliding-window-exactly-k"]},"prefix-sum-range":{id:"prefix-sum-range",name:"Prefix sum, range queries",pattern:"Prefix Sum",summary:"Range totals on a fixed array, or for each index the total of everything before and after it. Precompute prefix (and suffix) sums or products; each answer is then O(1), e.g. prefix[j+1] - prefix[i].",problems:[b(303,"Range Sum Query - Immutable","range-sum-query-immutable"),b(304,"Range Sum Query 2D - Immutable","range-sum-query-2d-immutable"),b(238,"Product of Array Except Self","product-of-array-except-self"),b(724,"Find Pivot Index","find-pivot-index")],templateIds:["prefix-sum"]},"prefix-sum-hashmap":{id:"prefix-sum-hashmap",name:"Prefix sum, hash map",pattern:"Prefix Sum",summary:"Count or find subarrays with sum K when negatives break sliding window. Store prefix-sum counts (seeded with {0: 1}) and look up prefix - K.",problems:[b(560,"Subarray Sum Equals K","subarray-sum-equals-k"),b(525,"Contiguous Array","contiguous-array"),b(974,"Subarray Sums Divisible by K","subarray-sums-divisible-by-k")],templateIds:["hashmap-find-number-of-subarrays"]},"string-building":{id:"string-building",name:"String building",pattern:"String",summary:"Producing a new string piece by piece. Append to a list or builder and join once at the end; repeated concatenation is O(n^2).",problems:[b(151,"Reverse Words in a String","reverse-words-in-a-string"),b(443,"String Compression","string-compression"),b(1768,"Merge Strings Alternately","merge-strings-alternately")],templateIds:["string-building"]},"binary-search-classic":{id:"binary-search-classic",name:"Binary search, find target",pattern:"Binary Search",summary:"Find an exact value in a sorted (or rotated) space. Halve the range each step by comparing the middle with the target.",problems:[b(704,"Binary Search","binary-search"),b(153,"Find Minimum in Rotated Sorted Array","find-minimum-in-rotated-sorted-array"),b(33,"Search in Rotated Sorted Array","search-in-rotated-sorted-array"),b(74,"Search a 2D Matrix","search-a-2d-matrix")],templateIds:["binary-search"]},"binary-search-left-bound":{id:"binary-search-left-bound",name:"Binary search, left bound",pattern:"Binary Search",summary:"First position of X or its insertion point. Keep searching left when nums[mid] >= X to land on the leftmost index.",problems:[b(35,"Search Insert Position","search-insert-position"),b(278,"First Bad Version","first-bad-version"),b(34,"Find First and Last Position of Element in Sorted Array","find-first-and-last-position-of-element-in-sorted-array")],templateIds:["binary-search-left-insertion"]},"binary-search-right-bound":{id:"binary-search-right-bound",name:"Binary search, right bound",pattern:"Binary Search",summary:"Last position of X, or count of elements <= X. Search for the insertion point after every copy of X (go right when nums[mid] <= X).",problems:[b(34,"Find First and Last Position of Element in Sorted Array","find-first-and-last-position-of-element-in-sorted-array"),b(744,"Find Smallest Letter Greater Than Target","find-smallest-letter-greater-than-target")],templateIds:["binary-search-right-insertion"]},"binary-search-answer-minimize":{id:"binary-search-answer-minimize",name:"Binary search on answer, minimum",pattern:"Binary Search",summary:"Smallest value that still works (min capacity, min speed, minimize the max). Binary search the answer range with a greedy feasibility check.",problems:[b(875,"Koko Eating Bananas","koko-eating-bananas"),b(1011,"Capacity To Ship Packages Within D Days","capacity-to-ship-packages-within-d-days"),b(410,"Split Array Largest Sum","split-array-largest-sum")],templateIds:["binary-search-greedy-minimum"]},"binary-search-answer-maximize":{id:"binary-search-answer-maximize",name:"Binary search on answer, maximum",pattern:"Binary Search",summary:"Largest value that still works (maximize the minimum distance). Binary search the answer range, keeping the best feasible value.",problems:[b(69,"Sqrt(x)","sqrtx"),b(1552,"Magnetic Force Between Two Balls","magnetic-force-between-two-balls"),b(2226,"Maximum Candies Allocated to K Children","maximum-candies-allocated-to-k-children")],templateIds:["binary-search-greedy-maximum"]},"sort-first":{id:"sort-first",name:"Sort first, then scan",pattern:"Sorting",summary:"Merge or insert intervals, or anything easier in order. Sort (often by start), then one linear scan that extends or closes the current run.",problems:[b(56,"Merge Intervals","merge-intervals"),b(57,"Insert Interval","insert-interval")],templateIds:["sort-first"]},"intervals-greedy-end":{id:"intervals-greedy-end",name:"Intervals, greedy by end",pattern:"Intervals",summary:"Fewest intervals to remove so the rest do not overlap, fewest points that hit every interval, or the longest chain. Sort by end; keep an interval when it starts at or after the last kept end.",problems:[b(435,"Non-overlapping Intervals","non-overlapping-intervals"),b(452,"Minimum Number of Arrows to Burst Balloons","minimum-number-of-arrows-to-burst-balloons"),b(646,"Maximum Length of Pair Chain","maximum-length-of-pair-chain")],templateIds:["intervals-greedy-end"]},"intervals-max-overlap":{id:"intervals-max-overlap",name:"Intervals, most at once",pattern:"Intervals",summary:"The most intervals active at the same moment: rooms, seats, or groups needed. Turn each interval into +1 at its start and -1 at its end, sort the events, and track the running maximum.",problems:[b(253,"Meeting Rooms II","meeting-rooms-ii"),b(1094,"Car Pooling","car-pooling"),b(2406,"Divide Intervals Into Minimum Number of Groups","divide-intervals-into-minimum-number-of-groups")],templateIds:["intervals-sweep"]},"palindrome-expand-center":{id:"palindrome-expand-center",name:"Palindromes, expand around centre",pattern:"Two Pointers",summary:"Longest palindromic substring, or counting palindromic substrings. Every palindrome has a centre: expand outwards from each index (odd length) and each gap (even length) while the ends match. O(n^2) time, O(1) space.",problems:[b(5,"Longest Palindromic Substring","longest-palindromic-substring"),b(647,"Palindromic Substrings","palindromic-substrings")],templateIds:["palindrome-expand-center"]},"matrix-traversal":{id:"matrix-traversal",name:"Matrix, fixed-order traversal",pattern:"Matrix",summary:"Spiral order, filling a matrix in a spiral, rotating it in place, or walking its diagonals. Shrink four boundaries for a spiral; transpose then reverse each row to rotate; group cells by r + c or r - c for diagonals.",problems:[b(54,"Spiral Matrix","spiral-matrix"),b(59,"Spiral Matrix II","spiral-matrix-ii"),b(48,"Rotate Image","rotate-image"),b(498,"Diagonal Traverse","diagonal-traverse")],templateIds:["matrix-spiral","matrix-rotate-transpose","matrix-diagonals"]},"hashmap-frequency":{id:"hashmap-frequency",name:"Hash map, lookup and frequency",pattern:"Hash Map",summary:"Counting, duplicates, anagrams, grouping, or unsorted two-sum. Store counts or complements so each lookup is O(1).",problems:[b(1,"Two Sum","two-sum"),b(217,"Contains Duplicate","contains-duplicate"),b(242,"Valid Anagram","valid-anagram"),b(49,"Group Anagrams","group-anagrams"),b(36,"Valid Sudoku","valid-sudoku"),b(128,"Longest Consecutive Sequence","longest-consecutive-sequence")],templateIds:["hashmap-frequency"]},"hashmap-sliding-window":{id:"hashmap-sliding-window",name:"Sliding window, hash map",pattern:"Sliding Window",summary:"Substring with no repeats, at most K distinct, or containing all of T. A frequency map tracks the window so you know when to shrink.",problems:[b(3,"Longest Substring Without Repeating Characters","longest-substring-without-repeating-characters"),b(76,"Minimum Window Substring","minimum-window-substring"),b(424,"Longest Repeating Character Replacement","longest-repeating-character-replacement")],templateIds:["hashmap-sliding-window"]},"stack-matching":{id:"stack-matching",name:"Stack, matching and saved state",pattern:"Stack",summary:"Brackets, expression evaluation, path simplification, undo, or a stack that also tracks extra state. Push openings, or state alongside each value; pop when the match arrives or to restore earlier state.",problems:[b(20,"Valid Parentheses","valid-parentheses"),b(71,"Simplify Path","simplify-path"),b(155,"Min Stack","min-stack"),b(150,"Evaluate Reverse Polish Notation","evaluate-reverse-polish-notation")],templateIds:["stack-matching"]},"monotonic-stack-increasing":{id:"monotonic-stack-increasing",name:"Monotonic stack, increasing",pattern:"Monotonic Stack",summary:"Next/previous smaller element. Keep the stack increasing; a smaller arrival pops and resolves the taller entries.",problems:[b(84,"Largest Rectangle in Histogram","largest-rectangle-in-histogram"),b(85,"Maximal Rectangle","maximal-rectangle")],templateIds:["stack-monotonic-increasing"]},"monotonic-stack-decreasing":{id:"monotonic-stack-decreasing",name:"Monotonic stack, decreasing",pattern:"Monotonic Stack",summary:"Next/previous greater element. Keep the stack decreasing; a larger arrival pops and resolves the smaller entries.",problems:[b(739,"Daily Temperatures","daily-temperatures"),b(496,"Next Greater Element I","next-greater-element-i"),b(503,"Next Greater Element II","next-greater-element-ii"),b(901,"Online Stock Span","online-stock-span")],templateIds:["stack-monotonic-decreasing"]},"monotonic-deque":{id:"monotonic-deque",name:"Monotonic deque",pattern:"Monotonic Deque",summary:"Max or min of every window of size K. Keep a deque of indices in monotonic order; drop expired indices from the front.",problems:[b(239,"Sliding Window Maximum","sliding-window-maximum"),b(1438,"Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit","longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit")],templateIds:["queue-monotonic-deque"]},"queue-design":{id:"queue-design",name:"Queue design",pattern:"Queue",summary:"Rolling windows over recent items, rate limiting, fixed-size queues. FIFO of values or timestamps, evicting from the front as they expire.",problems:[b(933,"Number of Recent Calls","number-of-recent-calls"),b(622,"Design Circular Queue","design-circular-queue"),b(346,"Moving Average from Data Stream","moving-average-from-data-stream")],templateIds:["queue-design"]},"design-hashmap-linked-list":{id:"design-hashmap-linked-list",name:"Hash map + doubly linked list",pattern:"Design",summary:"Constant-time lookup plus constant-time reordering or eviction by recency. A hash map finds a key's node; a doubly linked list keeps items in recency order, oldest at one end.",problems:[b(146,"LRU Cache","lru-cache"),b(460,"LFU Cache","lfu-cache",!0)],templateIds:["ds-lru-cache"]},"heap-top-k":{id:"heap-top-k",name:"Heap, top K and repeated max",pattern:"Heap",summary:"K largest, K most frequent, Kth element (also in a stream), or taking the current largest again and again. A min-heap of size K for top K; a max-heap of everything when you must keep pulling the largest.",problems:[b(215,"Kth Largest Element in an Array","kth-largest-element-in-an-array"),b(347,"Top K Frequent Elements","top-k-frequent-elements"),b(703,"Kth Largest Element in a Stream","kth-largest-element-in-a-stream"),b(1046,"Last Stone Weight","last-stone-weight"),b(973,"K Closest Points to Origin","k-closest-points-to-origin")],templateIds:["heap-find-top-k-elements"]},"heap-merge-k":{id:"heap-merge-k",name:"Heap, merge K sorted",pattern:"Heap",summary:"Merge K sorted lists or streams. Push each head into a min-heap; pop the smallest and push its successor.",problems:[b(23,"Merge k Sorted Lists","merge-k-sorted-lists"),b(378,"Kth Smallest Element in a Sorted Matrix","kth-smallest-element-in-a-sorted-matrix"),b(373,"Find K Pairs with Smallest Sums","find-k-pairs-with-smallest-sums"),b(1046,"Last Stone Weight","last-stone-weight",!0)],templateIds:["heap-merge-k"]},"two-heaps":{id:"two-heaps",name:"Two heaps",pattern:"Heap",summary:"Running median of a stream. A max-heap holds the lower half and a min-heap the upper half, rebalanced so sizes differ by at most one.",problems:[b(295,"Find Median from Data Stream","find-median-from-data-stream"),b(480,"Sliding Window Median","sliding-window-median")],templateIds:["heap-two-heaps"]},trie:{id:"trie",name:"Trie",pattern:"Trie",summary:"Prefix matching, autocomplete, word dictionaries. Store words character by character in a tree so prefix lookups cost O(length).",problems:[b(208,"Implement Trie (Prefix Tree)","implement-trie-prefix-tree"),b(211,"Design Add and Search Words Data Structure","design-add-and-search-words-data-structure"),b(212,"Word Search II","word-search-ii")],templateIds:["ds-trie"]},"linked-list-fast-slow":{id:"linked-list-fast-slow",name:"Linked list, fast and slow pointers",pattern:"Linked List",summary:"Cycle detection, middle node, Nth from end. Move one pointer twice as fast (Floyd's) or give one a head start.",problems:[b(141,"Linked List Cycle","linked-list-cycle"),b(876,"Middle of the Linked List","middle-of-the-linked-list"),b(19,"Remove Nth Node From End of List","remove-nth-node-from-end-of-list"),b(142,"Linked List Cycle II","linked-list-cycle-ii")],templateIds:["linkedlist-fast-and-slow-pointer"]},"linked-list-reverse":{id:"linked-list-reverse",name:"Linked list, reverse",pattern:"Linked List",summary:"Reverse a whole list, a sublist, or k-groups. Walk with prev/curr/next and flip each pointer.",problems:[b(206,"Reverse Linked List","reverse-linked-list"),b(92,"Reverse Linked List II","reverse-linked-list-ii"),b(25,"Reverse Nodes in k-Group","reverse-nodes-in-k-group")],templateIds:["linkedlist-reverse"]},"linked-list-merge-sorted":{id:"linked-list-merge-sorted",name:"Linked list, merge sorted",pattern:"Linked List",summary:"Merge two sorted lists. Use a dummy head and always attach the smaller of the two current nodes.",problems:[b(21,"Merge Two Sorted Lists","merge-two-sorted-lists"),b(148,"Sort List","sort-list")],templateIds:["linkedlist-merge-sorted"]},"linked-list-split-reverse-merge":{id:"linked-list-split-reverse-merge",name:"Linked list, split, reverse, merge",pattern:"Linked List",summary:"Interleave or compare the two halves of a list. Find the middle with fast and slow pointers, reverse the second half, then merge or compare it with the first.",problems:[b(143,"Reorder List","reorder-list"),b(234,"Palindrome Linked List","palindrome-linked-list"),b(2130,"Maximum Twin Sum of a Linked List","maximum-twin-sum-of-a-linked-list")],templateIds:["linkedlist-split-reverse-merge"]},"tree-dfs-recursive":{id:"tree-dfs-recursive",name:"Tree DFS, recursive",pattern:"DFS",summary:"Anything computed at each node from its children, or checked against values passed down from its ancestors. Recurse into each child; combine answers on the way up, or pass bounds and running values down.",problems:[b(226,"Invert Binary Tree","invert-binary-tree"),b(104,"Maximum Depth of Binary Tree","maximum-depth-of-binary-tree"),b(110,"Balanced Binary Tree","balanced-binary-tree"),b(100,"Same Tree","same-tree"),b(572,"Subtree of Another Tree","subtree-of-another-tree"),b(235,"Lowest Common Ancestor of a Binary Search Tree","lowest-common-ancestor-of-a-binary-search-tree",!0),b(1448,"Count Good Nodes in Binary Tree","count-good-nodes-in-binary-tree"),b(98,"Validate Binary Search Tree","validate-binary-search-tree")],templateIds:["tree-dfs-recursive"]},"tree-dfs-global":{id:"tree-dfs-global",name:"Tree DFS, global answer",pattern:"DFS",summary:"The best path anywhere in the tree, not just from the root: diameter, max path sum, longest same-value path. Each call returns the best single branch down from its node; the answer that bends through the node (left + right) updates a variable outside the recursion.",problems:[b(543,"Diameter of Binary Tree","diameter-of-binary-tree"),b(124,"Binary Tree Maximum Path Sum","binary-tree-maximum-path-sum"),b(687,"Longest Univalue Path","longest-univalue-path")],templateIds:["tree-dfs-global"]},"tree-dfs-iterative":{id:"tree-dfs-iterative",name:"Tree DFS, iterative",pattern:"DFS",summary:"Traversals you must pause, or trees too deep to recurse. Replace recursion with an explicit stack, often for an in-order walk you can pause.",problems:[b(173,"Binary Search Tree Iterator","binary-search-tree-iterator"),b(230,"Kth Smallest Element in a BST","kth-smallest-element-in-a-bst"),b(94,"Binary Tree Inorder Traversal","binary-tree-inorder-traversal")],templateIds:["tree-dfs-iterative"]},"bst-walk":{id:"bst-walk",name:"BST, walk by ordering",pattern:"Binary Search Tree",summary:"Search, insert, delete, or a lowest common ancestor in a BST. Compare with the node and step to the one child that can hold the answer: O(height), no full traversal.",problems:[b(235,"Lowest Common Ancestor of a Binary Search Tree","lowest-common-ancestor-of-a-binary-search-tree"),b(700,"Search in a Binary Search Tree","search-in-a-binary-search-tree"),b(701,"Insert into a Binary Search Tree","insert-into-a-binary-search-tree"),b(450,"Delete Node in a BST","delete-node-in-a-bst")],templateIds:["tree-bst-walk"]},"tree-bfs":{id:"tree-bfs",name:"Tree BFS, level order",pattern:"BFS",summary:"Anything computed per level. Process the queue one level at a time using its size as a snapshot.",problems:[b(102,"Binary Tree Level Order Traversal","binary-tree-level-order-traversal"),b(199,"Binary Tree Right Side View","binary-tree-right-side-view"),b(103,"Binary Tree Zigzag Level Order Traversal","binary-tree-zigzag-level-order-traversal")],templateIds:["tree-bfs"]},"graph-dfs":{id:"graph-dfs",name:"Graph DFS",pattern:"DFS",summary:"Connected components, region sizes, copying a structure, or which cells connect to the border. Explore fully from each unvisited node (or from every border cell), marking visited.",problems:[b(200,"Number of Islands","number-of-islands"),b(695,"Max Area of Island","max-area-of-island"),b(133,"Clone Graph","clone-graph"),b(417,"Pacific Atlantic Water Flow","pacific-atlantic-water-flow"),b(130,"Surrounded Regions","surrounded-regions")],templateIds:["graph-dfs-recursive","graph-dfs-iterative"]},"graph-bfs-shortest-path":{id:"graph-bfs-shortest-path",name:"Graph BFS, shortest path",pattern:"BFS",summary:"Fewest steps in an unweighted graph or grid. BFS from the start; the level at which you reach the target is the distance.",problems:[b(127,"Word Ladder","word-ladder"),b(1091,"Shortest Path in Binary Matrix","shortest-path-in-binary-matrix"),b(752,"Open the Lock","open-the-lock")],templateIds:["graph-bfs"]},"multi-source-bfs":{id:"multi-source-bfs",name:"Multi-source BFS",pattern:"BFS",summary:"Something spreads from many cells at once. Enqueue every source first, then run one BFS.",problems:[b(994,"Rotting Oranges","rotting-oranges"),b(542,"01 Matrix","01-matrix"),b(417,"Pacific Atlantic Water Flow","pacific-atlantic-water-flow",!0),b(130,"Surrounded Regions","surrounded-regions",!0)],templateIds:["graph-multi-source-bfs"]},"shortest-path-weighted":{id:"shortest-path-weighted",name:"Shortest path, weighted",pattern:"Graph Algorithms",summary:"Shortest path with edge weights. Dijkstra (min-heap) for non-negative weights; Bellman-Ford for negatives or at most K edges.",problems:[b(743,"Network Delay Time","network-delay-time"),b(787,"Cheapest Flights Within K Stops","cheapest-flights-within-k-stops"),b(1631,"Path With Minimum Effort","path-with-minimum-effort")],templateIds:["graph-dijkstra","graph-bellman-ford"]},"topological-sort":{id:"topological-sort",name:"Topological sort",pattern:"Graph Algorithms",summary:"Ordering with dependencies, or detecting that none exists. Kahn's algorithm: repeatedly take nodes with in-degree 0.",problems:[b(207,"Course Schedule","course-schedule"),b(210,"Course Schedule II","course-schedule-ii")],templateIds:["graph-kahn"]},"union-find":{id:"union-find",name:"Union-find",pattern:"Union Find",summary:"Are two items in the same group, merging groups, redundant edges (undirected cycles). Keep a parent array with path compression and union by rank.",problems:[b(684,"Redundant Connection","redundant-connection"),b(721,"Accounts Merge","accounts-merge"),b(547,"Number of Provinces","number-of-provinces")],templateIds:["ds-union-find","ds-union-find-optimized"]},mst:{id:"mst",name:"Minimum spanning tree",pattern:"Graph Algorithms",summary:"Minimum cost to connect all points. Kruskal (sort edges + Union Find) or Prim (grow from a node with a min-heap).",problems:[b(1584,"Min Cost to Connect All Points","min-cost-to-connect-all-points")],templateIds:["graph-kruskal","graph-prim"]},backtracking:{id:"backtracking",name:"Backtracking",pattern:"Backtracking",summary:"Generate all subsets or combinations of distinct items. Choose, recurse, un-choose, recording each candidate; with n up to about 20, a bitmask loop over 0..2^n-1 lists the same subsets.",problems:[b(78,"Subsets","subsets"),b(77,"Combinations","combinations"),b(39,"Combination Sum","combination-sum")],templateIds:["backtracking","bitmask-subsets"]},"backtracking-permutations":{id:"backtracking-permutations",name:"Backtracking, permutations",pattern:"Backtracking",summary:"Every ordering of the items. Each level picks any item not yet used, tracked in a used[] array, so there are n! complete answers.",problems:[b(46,"Permutations","permutations"),b(526,"Beautiful Arrangement","beautiful-arrangement")],templateIds:["backtracking-permutations"]},"backtracking-dedupe":{id:"backtracking-dedupe",name:"Backtracking, skip duplicates",pattern:"Backtracking",summary:"The input has repeated values but each answer must appear once. Sort first, then at each level skip a value equal to the one just tried at that same level.",problems:[b(90,"Subsets II","subsets-ii"),b(40,"Combination Sum II","combination-sum-ii"),b(47,"Permutations II","permutations-ii")],templateIds:["backtracking-dedupe"]},"backtracking-pruning":{id:"backtracking-pruning",name:"Backtracking, pruning",pattern:"Backtracking",summary:"Constraint puzzles where a partial choice can be checked early. Backtrack, but reject a partial choice as soon as it breaks a constraint.",problems:[b(51,"N-Queens","n-queens"),b(37,"Sudoku Solver","sudoku-solver"),b(79,"Word Search","word-search")],templateIds:["backtracking-pruning"]},"dp-top-down":{id:"dp-top-down",name:"DP, top-down",pattern:"Dynamic Programming",summary:"Overlapping subproblems where the recursion is the natural statement. Write the recursive choice, then cache results by state.",problems:[b(139,"Word Break","word-break"),b(91,"Decode Ways","decode-ways")],templateIds:["dp-top-down"]},"dp-bottom-up":{id:"dp-bottom-up",name:"DP, bottom-up",pattern:"Dynamic Programming",summary:"Each state depends on earlier indices or neighbor cells. Fill a dp table from the base cases forward.",problems:[b(198,"House Robber","house-robber"),b(62,"Unique Paths","unique-paths"),b(64,"Minimum Path Sum","minimum-path-sum"),b(70,"Climbing Stairs","climbing-stairs")],templateIds:["dp-bottom-up"]},"dp-kadane":{id:"dp-kadane",name:"Kadane's algorithm",pattern:"Dynamic Programming",summary:"Maximum sum subarray, or the best gain of a later value over an earlier one. At each element, either extend the running best or restart from it (for a gain, track the lowest value so far); keep the best seen.",problems:[b(53,"Maximum Subarray","maximum-subarray"),b(152,"Maximum Product Subarray","maximum-product-subarray"),b(918,"Maximum Sum Circular Subarray","maximum-sum-circular-subarray"),b(121,"Best Time to Buy and Sell Stock","best-time-to-buy-and-sell-stock")],templateIds:["dp-kadane"]},"dp-unbounded-knapsack":{id:"dp-unbounded-knapsack",name:"Unbounded knapsack",pattern:"Dynamic Programming",summary:"Items reusable any number of times: fewest items, or number of ways, to reach a total. 1D dp over the target, looping capacity forward.",problems:[b(322,"Coin Change","coin-change"),b(518,"Coin Change II","coin-change-ii"),b(279,"Perfect Squares","perfect-squares")],templateIds:["dp-unbounded-knapsack"]},"dp-01-knapsack":{id:"dp-01-knapsack",name:"0/1 knapsack",pattern:"Dynamic Programming",summary:"Each item used at most once: can a subset, or how many subsets, reach a total. dp over capacity, looping capacity backwards per item.",problems:[b(416,"Partition Equal Subset Sum","partition-equal-subset-sum"),b(494,"Target Sum","target-sum"),b(474,"Ones and Zeroes","ones-and-zeroes")],templateIds:["dp-01-knapsack"]},"dp-sequences":{id:"dp-sequences",name:"DP, sequences",pattern:"Dynamic Programming",summary:"Longest increasing or common subsequence, edit distance. dp[i] over one sequence or dp[i][j] over prefixes of two.",problems:[b(300,"Longest Increasing Subsequence","longest-increasing-subsequence"),b(1143,"Longest Common Subsequence","longest-common-subsequence"),b(72,"Edit Distance","edit-distance")],templateIds:["dp-sequence-1d","dp-sequence-2d"]},greedy:{id:"greedy",name:"Greedy",pattern:"Greedy",summary:"Take the locally best move in one pass when an exchange argument shows it is never worse.",problems:[b(121,"Best Time to Buy and Sell Stock","best-time-to-buy-and-sell-stock",!0),b(55,"Jump Game","jump-game"),b(134,"Gas Station","gas-station"),b(763,"Partition Labels","partition-labels")],templateIds:["greedy"]},"bit-manipulation":{id:"bit-manipulation",name:"Bit manipulation",pattern:"Bit Manipulation",summary:"Set bits, powers of two, bit counts. Test, set, clear and toggle with masks and shifts; n & (n-1) drops the lowest set bit.",problems:[b(191,"Number of 1 Bits","number-of-1-bits"),b(231,"Power of Two","power-of-two"),b(338,"Counting Bits","counting-bits")],templateIds:["bit-tricks"]},"xor-cancel":{id:"xor-cancel",name:"XOR cancellation",pattern:"Bit Manipulation",summary:"Every value appears twice except one, or one value is missing from 0..n. x ^ x = 0 and x ^ 0 = x, so XOR-ing everything together leaves only the odd one out, in O(1) space.",problems:[b(136,"Single Number","single-number"),b(268,"Missing Number","missing-number"),b(389,"Find the Difference","find-the-difference")],templateIds:["xor-cancel"]}}},H0=`def fn(nums):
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
`,U0=`const fn = (nums) => {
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
`,G0=`import java.util.ArrayList;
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
`,Y0=`#include <vector>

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
`,I0=`def fn(nums):
    nums.sort()  # equal values sit next to each other
    ans = []
    path = []

    def backtrack(start):
        ans.append(path[:])  # subsets: every path is an answer

        for i in range(start, len(nums)):
            if i > start and nums[i] == nums[i - 1]:
                continue  # this value was already tried at this level
            path.append(nums[i])
            backtrack(i + 1)
            path.pop()

    backtrack(0)
    return ans  # permutations: loop from 0 with used[], and skip when nums[i] == nums[i - 1] and not used[i - 1]
`,V0=`const fn = (nums) => {
    nums.sort((a, b) => a - b) // equal values sit next to each other
    const ans = []
    const path = []

    const backtrack = (start) => {
        ans.push([...path]) // subsets: every path is an answer

        for (let i = start; i < nums.length; i++) {
            if (i > start && nums[i] === nums[i - 1]) {
                continue // this value was already tried at this level
            }
            path.push(nums[i])
            backtrack(i + 1)
            path.pop()
        }
    }

    backtrack(0)
    return ans // permutations: loop from 0 with used[], and skip when nums[i] === nums[i - 1] && !used[i - 1]
}
`,K0=`import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;


public List<List<Integer>> fn(int[] nums) {
    Arrays.sort(nums);  // equal values sit next to each other
    List<List<Integer>> ans = new ArrayList<>();

    backtrack(0, nums, new ArrayList<>(), ans);
    return ans;  // permutations: loop from 0 with used[], and skip when nums[i] == nums[i - 1] && !used[i - 1]
}

private void backtrack(int start, int[] nums, List<Integer> path, List<List<Integer>> ans) {
    ans.add(new ArrayList<>(path));  // subsets: every path is an answer

    for (int i = start; i < nums.length; i++) {
        if (i > start && nums[i] == nums[i - 1]) {
            continue;  // this value was already tried at this level
        }
        path.add(nums[i]);
        backtrack(i + 1, nums, path, ans);
        path.remove(path.size() - 1);
    }
}
`,Q0=`#include <algorithm>
#include <vector>

using namespace std;


void backtrack(int start, vector<int>& nums, vector<int>& path, vector<vector<int>>& ans) {
    ans.push_back(path);  // subsets: every path is an answer

    for (int i = start; i < (int)nums.size(); i++) {
        if (i > start && nums[i] == nums[i - 1]) {
            continue;  // this value was already tried at this level
        }
        path.push_back(nums[i]);
        backtrack(i + 1, nums, path, ans);
        path.pop_back();
    }
}

vector<vector<int>> fn(vector<int>& nums) {
    sort(nums.begin(), nums.end());  // equal values sit next to each other
    vector<vector<int>> ans;
    vector<int> path;

    backtrack(0, nums, path, ans);
    return ans;  // permutations: loop from 0 with used[], and skip when nums[i] == nums[i - 1] && !used[i - 1]
}
`,X0=`def fn(nums):
    ans = []
    path = []
    used = [False] * len(nums)  # used[i]: nums[i] is already in path

    def backtrack():
        if len(path) == len(nums):
            ans.append(path[:])  # copy: path keeps changing
            return

        for i in range(len(nums)):  # any unused item can go next, so always loop from 0
            if used[i]:
                continue
            used[i] = True
            path.append(nums[i])
            backtrack()
            path.pop()
            used[i] = False

    backtrack()
    return ans
`,J0=`const fn = (nums) => {
    const ans = []
    const path = []
    const used = new Array(nums.length).fill(false) // used[i]: nums[i] is already in path

    const backtrack = () => {
        if (path.length === nums.length) {
            ans.push([...path]) // copy: path keeps changing
            return
        }

        for (let i = 0; i < nums.length; i++) { // any unused item can go next, so always loop from 0
            if (used[i]) {
                continue
            }
            used[i] = true
            path.push(nums[i])
            backtrack()
            path.pop()
            used[i] = false
        }
    }

    backtrack()
    return ans
}
`,Z0=`import java.util.ArrayList;
import java.util.List;


public List<List<Integer>> fn(int[] nums) {
    List<List<Integer>> ans = new ArrayList<>();
    boolean[] used = new boolean[nums.length];  // used[i]: nums[i] is already in path

    backtrack(nums, used, new ArrayList<>(), ans);
    return ans;
}

private void backtrack(int[] nums, boolean[] used, List<Integer> path, List<List<Integer>> ans) {
    if (path.size() == nums.length) {
        ans.add(new ArrayList<>(path));  // copy: path keeps changing
        return;
    }

    for (int i = 0; i < nums.length; i++) {  // any unused item can go next, so always loop from 0
        if (used[i]) {
            continue;
        }
        used[i] = true;
        path.add(nums[i]);
        backtrack(nums, used, path, ans);
        path.remove(path.size() - 1);
        used[i] = false;
    }
}
`,P0=`#include <vector>

using namespace std;


void backtrack(vector<int>& nums, vector<bool>& used, vector<int>& path, vector<vector<int>>& ans) {
    if (path.size() == nums.size()) {
        ans.push_back(path);  // copy: path keeps changing
        return;
    }

    for (int i = 0; i < (int)nums.size(); i++) {  // any unused item can go next, so always loop from 0
        if (used[i]) {
            continue;
        }
        used[i] = true;
        path.push_back(nums[i]);
        backtrack(nums, used, path, ans);
        path.pop_back();
        used[i] = false;
    }
}

vector<vector<int>> fn(vector<int>& nums) {
    vector<vector<int>> ans;
    vector<int> path;
    vector<bool> used(nums.size(), false);  // used[i]: nums[i] is already in path

    backtrack(nums, used, path, ans);
    return ans;
}
`,F0=`def fn(n):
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
`,W0=`const fn = (n) => {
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
`,$0=`import java.util.ArrayList;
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
`,ny=`#include <vector>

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
`,ey=`def fn(arr, target):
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
`,ty=`const fn = (arr, target) => {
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
`,ay=`public int fn(int[] arr, int target) {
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
`,iy=`#include <vector>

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
`,ry=`def fn(arr):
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
`,sy=`const fn = (arr) => {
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
`,ly=`public int fn(int[] arr) {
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
`,oy=`#include <vector>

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
`,uy=`def fn(arr):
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
`,cy=`const fn = (arr) => {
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
`,fy=`public int fn(int[] arr) {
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
`,dy=`#include <vector>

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
`,hy=`def fn(arr, target):  # first index i with arr[i] >= target
    left = 0
    right = len(arr)  # not len - 1: the answer can be len(arr)

    while left < right:
        mid = (left + right) // 2

        if arr[mid] >= target:
            right = mid  # mid may be the answer, so keep it
        else:
            left = mid + 1

    return left
`,my=`const fn = (arr, target) => { // first index i with arr[i] >= target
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
`,py=`// first index i with arr[i] >= target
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
`,gy=`#include <vector>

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
`,vy=`def fn(arr, target):  # first index i with arr[i] > target; the last copy of target is at i - 1
    left = 0
    right = len(arr)  # not len - 1: the answer can be len(arr)

    while left < right:
        mid = (left + right) // 2

        if arr[mid] > target:
            right = mid  # mid may be the answer, so keep it
        else:
            left = mid + 1

    return left
`,by=`const fn = (arr, target) => { // first index i with arr[i] > target; the last copy of target is at i - 1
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
`,yy=`// first index i with arr[i] > target; the last copy of target is at i - 1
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
`,wy=`#include <vector>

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
`,_y=`def fn(n, k):
    is_set = (n >> k) & 1  # test bit k
    set_k = n | (1 << k)  # set bit k
    clear_k = n & ~(1 << k)  # clear bit k
    toggle_k = n ^ (1 << k)  # toggle bit k
    lowest = n & -n  # lowest set bit, as a value
    drop_lowest = n & (n - 1)  # n with its lowest set bit removed
    count = bin(n).count('1')  # set bits; n.bit_count() in Python 3.10+
    is_power_of_two = n > 0 and n & (n - 1) == 0
`,xy=`const fn = (n, k) => { // 32-bit signed ints; use >>> for an unsigned shift
    const isSet = (n >> k) & 1 // test bit k
    const setK = n | (1 << k) // set bit k
    const clearK = n & ~(1 << k) // clear bit k
    const toggleK = n ^ (1 << k) // toggle bit k
    const lowest = n & -n // lowest set bit, as a value
    const dropLowest = n & (n - 1) // n with its lowest set bit removed
    let count = 0
    for (let m = n; m !== 0; m &= m - 1) count++ // set bits: each step drops the lowest one
    const isPowerOfTwo = n > 0 && (n & (n - 1)) === 0
}
`,Sy=`public void fn(int n, int k) {  // use >>> for an unsigned shift
    int isSet = (n >> k) & 1;  // test bit k
    int setK = n | (1 << k);  // set bit k
    int clearK = n & ~(1 << k);  // clear bit k
    int toggleK = n ^ (1 << k);  // toggle bit k
    int lowest = n & -n;  // lowest set bit, as a value
    int dropLowest = n & (n - 1);  // n with its lowest set bit removed
    int count = Integer.bitCount(n);  // set bits
    boolean isPowerOfTwo = n > 0 && (n & (n - 1)) == 0;
}
`,Ey=`using namespace std;


void fn(int n, int k) {  // use unsigned for shifts that reach the sign bit
    int is_set = (n >> k) & 1;  // test bit k
    int set_k = n | (1 << k);  // set bit k
    int clear_k = n & ~(1 << k);  // clear bit k
    int toggle_k = n ^ (1 << k);  // toggle bit k
    int lowest = n & -n;  // lowest set bit, as a value
    int drop_lowest = n & (n - 1);  // n with its lowest set bit removed
    int count = __builtin_popcount(n);  // set bits; std::popcount in C++20
    bool is_power_of_two = n > 0 && (n & (n - 1)) == 0;
}
`,Ty=`def fn(nums):
    n = len(nums)
    ans = []

    for mask in range(1 << n):  # each of the 2^n masks is one subset
        ans.append([nums[i] for i in range(n) if mask >> i & 1])  # bit i set: nums[i] is in

    return ans
`,Ny=`const fn = (nums) => {
    const n = nums.length
    const ans = []

    for (let mask = 0; mask < (1 << n); mask++) { // each of the 2^n masks is one subset
        ans.push(nums.filter((_, i) => (mask >> i) & 1)) // bit i set: nums[i] is in
    }

    return ans
}
`,ky=`import java.util.ArrayList;
import java.util.List;


public List<List<Integer>> fn(int[] nums) {
    int n = nums.length;
    List<List<Integer>> ans = new ArrayList<>();

    for (int mask = 0; mask < (1 << n); mask++) {  // each of the 2^n masks is one subset
        List<Integer> subset = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            if (((mask >> i) & 1) == 1) {  // bit i set: nums[i] is in
                subset.add(nums[i]);
            }
        }
        ans.add(subset);
    }

    return ans;
}
`,Oy=`#include <vector>

using namespace std;


vector<vector<int>> fn(vector<int>& nums) {
    int n = nums.size();
    vector<vector<int>> ans;

    for (int mask = 0; mask < (1 << n); mask++) {  // each of the 2^n masks is one subset
        vector<int> subset;
        for (int i = 0; i < n; i++) {
            if ((mask >> i) & 1) {  // bit i set: nums[i] is in
                subset.push_back(nums[i]);
            }
        }
        ans.push_back(subset);
    }

    return ans;
}
`,Ay=`# Slot          Can reach   Count ways   Max value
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
`,My=`// Slot          Can reach   Count ways   Max value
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
`,Cy=`import java.util.Arrays;


// Slot          Can reach   Count ways   Max value
// NOTHING       false (0)   0            -INF
// EMPTY         true (1)    1            0
// EXTEND(r)     r           r            r + value
// MERGE(a, b)   a | b       a + b        max(a, b)

public int fn(int[] sizes, int goal) {
    final int INF = Integer.MAX_VALUE;
    int[] best = new int[goal + 1];  // best[x] = answer for a total of exactly x
    Arrays.fill(best, NOTHING);
    best[0] = EMPTY;  // total 0: choose nothing

    for (int size : sizes) {
        for (int x = goal; x >= size; x--) {  // backward: best[x - size] doesn't use this item yet, so it's used at most once
            if (best[x - size] != NOTHING) {  // EXTEND(NOTHING) would overflow
                best[x] = MERGE(best[x], EXTEND(best[x - size]));
            }
        }
    }

    return best[goal];
}
`,Ly=`#include <algorithm>
#include <vector>

using namespace std;

// Slot          Can reach   Count ways   Max value
// NOTHING       false       0            -INF
// EMPTY         true        1            0
// EXTEND(r)     r           r            r + value
// MERGE(a, b)   a || b      a + b        max(a, b)


int fn(vector<int>& sizes, int goal) {
    vector<int> best(goal + 1, NOTHING);  // best[x] = answer for a total of exactly x
    best[0] = EMPTY;  // total 0: choose nothing

    for (int size : sizes) {
        for (int x = goal; x >= size; x--) {  // backward: best[x - size] doesn't use this item yet, so it's used at most once
            if (best[x - size] != NOTHING) {  // EXTEND(NOTHING) would overflow
                best[x] = MERGE(best[x], EXTEND(best[x - size]));
            }
        }
    }

    return best[goal];
}
`,Ry=`def fn(arr):
    n = len(arr)
    best = [0] * (n + 1)  # best[i] = answer for arr[:i], the first i elements
    best[0] = EMPTY  # answer for no elements

    for i in range(1, n + 1):  # smaller prefixes first, so everything best[i] reads is filled
        best[i] = RECURRENCE  # from best[i - 1], best[i - 2], ... or best[j] for j < i

    return best[n]
`,jy=`const fn = (arr) => {
    const n = arr.length
    const best = new Array(n + 1).fill(0) // best[i] = answer for arr[0..i-1], the first i elements
    best[0] = EMPTY // answer for no elements

    for (let i = 1; i <= n; i++) { // smaller prefixes first, so everything best[i] reads is filled
        best[i] = RECURRENCE // from best[i - 1], best[i - 2], ... or best[j] for j < i
    }

    return best[n]
}
`,zy=`public int fn(int[] arr) {
    int n = arr.length;
    int[] best = new int[n + 1];  // best[i] = answer for arr[0..i-1], the first i elements
    best[0] = EMPTY;  // answer for no elements

    for (int i = 1; i <= n; i++) {  // smaller prefixes first, so everything best[i] reads is filled
        best[i] = RECURRENCE;  // from best[i - 1], best[i - 2], ... or best[j] for j < i
    }

    return best[n];
}
`,Dy=`#include <vector>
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
`,qy=`def kadane(arr: list[int]) -> int:
    best_ending_here = best = arr[0]

    for num in arr[1:]:
        best_ending_here = max(best_ending_here + num, num)  # extend the run, or start over at num
        best = max(best, best_ending_here)

    return best
`,By=`const kadane = (arr) => {
    let bestEndingHere = arr[0]
    let best = arr[0]

    for (let i = 1; i < arr.length; i++) {
        bestEndingHere = Math.max(bestEndingHere + arr[i], arr[i]) // extend the run, or start over at arr[i]
        best = Math.max(best, bestEndingHere)
    }

    return best
}
`,Hy=`public int kadane(int[] arr) {
    int bestEndingHere = arr[0];
    int best = arr[0];

    for (int i = 1; i < arr.length; i++) {
        int num = arr[i];
        bestEndingHere = Math.max(bestEndingHere + num, num);  // extend the run, or start over at num
        best = Math.max(best, bestEndingHere);
    }

    return best;
}
`,Uy=`#include <vector>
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
`,Gy=`def fn(arr):
    if not arr:
        return 0

    best = [1] * len(arr)  # best[i] = longest valid subsequence ending at arr[i]

    for i in range(len(arr)):
        for j in range(i):
            if CAN_FOLLOW:  # can arr[i] come right after arr[j]? e.g. arr[j] < arr[i]
                best[i] = max(best[i], best[j] + 1)

    return max(best)
`,Yy=`const fn = (arr) => {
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
`,Iy=`import java.util.Arrays;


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
`,Vy=`#include <algorithm>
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
`,Ky=`def fn(s1, s2):
    m, n = len(s1), len(s2)
    best = [[0] * (n + 1) for _ in range(m + 1)]  # best[i][j] = answer for s1[:i] and s2[:j]; row and column 0 are empty prefixes

    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if s1[i - 1] == s2[j - 1]:  # last characters of the two prefixes
                best[i][j] = best[i - 1][j - 1] + 1
            else:
                best[i][j] = max(best[i - 1][j], best[i][j - 1])

    return best[m][n]
`,Qy=`const fn = (s1, s2) => {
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
`,Xy=`public int fn(String s1, String s2) {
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
`,Jy=`#include <algorithm>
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
`,Zy=`from functools import cache


def fn(arr):
    @cache
    def best(i):  # best(i) = answer for arr[:i], the first i elements
        if i == 0:
            return EMPTY  # answer for no elements
        return RECURRENCE  # from best(i - 1), best(i - 2), ... or best(j) for j < i

    return best(len(arr))
`,Py=`const fn = (arr) => {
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
`,Fy=`import java.util.HashMap;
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
`,Wy=`#include <algorithm>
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
`,$y=`# Slot          Fewest items   Count ways   Max value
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
`,nw=`// Slot          Fewest items   Count ways   Max value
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
`,ew=`import java.util.Arrays;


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
            if (best[x - size] != NOTHING) {  // EXTEND(NOTHING) would overflow
                best[x] = MERGE(best[x], EXTEND(best[x - size]));
            }
        }
    }

    return best[goal];
}
`,tw=`#include <algorithm>
#include <vector>

using namespace std;

// Slot          Fewest items   Count ways   Max value
// NOTHING       INF            0            -INF
// EMPTY         0              1            0
// EXTEND(r)     r + 1          r            r + value
// MERGE(a, b)   min(a, b)      a + b        max(a, b)


int fn(vector<int>& sizes, int goal) {
    vector<int> best(goal + 1, NOTHING);  // best[x] = answer for a total of exactly x
    best[0] = EMPTY;  // total 0: choose nothing

    for (int size : sizes) {  // items outer: counts combinations, not orderings
        for (int x = size; x <= goal; x++) {  // forward: best[x - size] may already use this item, so it can repeat
            if (best[x - size] != NOTHING) {  // EXTEND(NOTHING) would overflow
                best[x] = MERGE(best[x], EXTEND(best[x - size]));
            }
        }
    }

    return best[goal];
}
`,aw=`class Node:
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
`,iw=`class Node {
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
`,rw=`import java.util.HashMap;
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
`,sw=`#include <unordered_map>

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
`,lw=`class TrieNode:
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
`,ow=`class TrieNode {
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
`,uw=`import java.util.ArrayList;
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
`,cw=`#include <iostream>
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
`,fw=`class UnionFind:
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
`,dw=`class UnionFind {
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
`,hw=`import java.util.ArrayList;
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
`,mw=`#include <iostream>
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
`,pw=`class UnionFind:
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
`,gw=`class UnionFind {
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
`,vw=`import java.util.ArrayList;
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
`,bw=`#include <iostream>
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
`,yw=`def bellman_ford(n: int, edges: list[tuple[int, int, int]], source: int) -> list[float] | None:  # edges = [(u, v, weight), ...]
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
`,ww=`const bellmanFord = (n, edges, source) => { // edges = [[u, v, weight], ...]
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
`,_w=`import java.util.Arrays;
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

            if (prev[u] != INF && prev[u] + weight < dist[v]) {  // INF + weight would overflow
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
`,xw=`#include <climits>
#include <tuple>
#include <vector>

using namespace std;


// edges = {(u, v, weight), ...}; returns {} on a negative cycle
vector<int> bellman_ford(int n, vector<tuple<int, int, int>>& edges, int source) {
    const int INF = INT_MAX;
    vector<int> dist(n, INF);
    dist[source] = 0;

    for (int i = 0; i < n - 1; i++) {  // after round r, dist covers paths of up to r edges; "at most k edges": k rounds, no cycle check
        vector<int> prev = dist;  // read last round's values so each round adds at most one edge
        for (auto& [u, v, weight] : edges) {
            if (prev[u] != INF && prev[u] + weight < dist[v]) {  // INF + weight would overflow
                dist[v] = prev[u] + weight;
            }
        }
    }

    for (auto& [u, v, weight] : edges) {
        if (dist[u] != INF && dist[u] + weight < dist[v]) {
            return {};  // still improving after n - 1 rounds: negative cycle
        }
    }

    return dist;
}
`,Sw=`from collections import deque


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
`,Ew=`const fn = (graph, start, target) => { // graph[node] = list of neighbors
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
`,Tw=`import java.util.HashSet;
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
`,Nw=`#include <queue>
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
`,kw=`def fn(graph):  # graph[node] = list of neighbors, nodes 0..n-1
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
`,Ow=`const fn = (graph) => { // graph[node] = list of neighbors, nodes 0..n-1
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
`,Aw=`import java.util.ArrayList;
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
`,Mw=`#include <stack>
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
`,Cw=`def fn(graph):  # graph[node] = list of neighbors, nodes 0..n-1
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
`,Lw=`const fn = (graph) => { // graph[node] = list of neighbors, nodes 0..n-1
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
`,Rw=`import java.util.ArrayList;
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
`,jw=`#include <unordered_set>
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
`,zw=`from heapq import heappop, heappush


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
`,Dw=`class MinHeap { // entries are arrays ordered by entry[0], like Python's heapq tuples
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
`,qw=`import java.util.Arrays;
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

            if (d + weight < dist[neighbor]) {  // d is always finite here, so no overflow
                dist[neighbor] = d + weight;
                heap.offer(new int[]{dist[neighbor], neighbor});
            }
        }
    }

    return dist;
}
`,Bw=`#include <climits>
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
`,Hw=`from collections import deque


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
`,Uw=`const kahnTopologicalSort = (n, graph) => { // graph[node] = nodes it points to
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
`,Gw=`import java.util.ArrayList;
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
`,Yw=`#include <queue>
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
`,Iw=`def kruskal(n: int, edges: list[tuple[int, int, int]]) -> list[tuple[int, int, int]]:  # edges = [(u, v, weight), ...]
    uf = UnionFind(n)
    mst = []

    for u, v, weight in sorted(edges, key=lambda edge: edge[2]):  # cheapest first
        if not uf.connected(u, v):  # skip edges that would close a cycle
            uf.union(u, v)
            mst.append((u, v, weight))

    return mst
`,Vw=`const kruskalMst = (n, edges) => { // edges = [[u, v, weight], ...]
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
`,Kw=`import java.util.ArrayList;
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
`,Qw=`#include <algorithm>
#include <tuple>
#include <vector>

using namespace std;


vector<tuple<int, int, int>> kruskal(int n, vector<tuple<int, int, int>>& edges) {  // edges = {(u, v, weight), ...}
    UnionFind uf(n);
    vector<tuple<int, int, int>> mst;

    vector<tuple<int, int, int>> sorted_edges = edges;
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
`,Xw=`from collections import deque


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
`,Jw=`const fn = (grid) => {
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
`,Zw=`import java.util.Arrays;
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
`,Pw=`#include <queue>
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
`,Fw=`from heapq import heappop, heappush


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
`,Ww=`class MinHeap { // entries are arrays ordered by entry[0], like Python's heapq tuples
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
`,$w=`import java.util.ArrayList;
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
`,n_=`#include <functional>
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
`,e_=`def fn(nums):  # Jump Game: can you reach the last index?
    farthest = 0

    for i, jump in enumerate(nums):
        if i > farthest:
            return False  # stuck: nothing reachable gets to i
        farthest = max(farthest, i + jump)

    return True
`,t_=`const fn = (nums) => { // Jump Game: can you reach the last index?
    let farthest = 0

    for (let i = 0; i < nums.length; i++) {
        if (i > farthest) {
            return false // stuck: nothing reachable gets to i
        }
        farthest = Math.max(farthest, i + nums[i])
    }

    return true
}
`,a_=`public boolean fn(int[] nums) {  // Jump Game: can you reach the last index?
    int farthest = 0;

    for (int i = 0; i < nums.length; i++) {
        if (i > farthest) {
            return false;  // stuck: nothing reachable gets to i
        }
        farthest = Math.max(farthest, i + nums[i]);
    }

    return true;
}
`,i_=`#include <algorithm>
#include <vector>

using namespace std;


bool fn(vector<int>& nums) {  // Jump Game: can you reach the last index?
    int farthest = 0;

    for (int i = 0; i < (int)nums.size(); i++) {
        int jump = nums[i];
        if (i > farthest) {
            return false;  // stuck: nothing reachable gets to i
        }
        farthest = max(farthest, i + jump);
    }

    return true;
}
`,r_=`from collections import defaultdict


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
`,s_=`const fn = (arr, k) => {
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
`,l_=`import java.util.HashMap;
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
`,o_=`#include <vector>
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
`,u_=`def fn(arr, target):
    counts = {}  # value -> occurrences so far
    ans = 0

    for num in arr:
        ans += counts.get(target - num, 0)  # pairs with an earlier value that sum to target
        counts[num] = counts.get(num, 0) + 1

    return ans
`,c_=`const fn = (arr, target) => {
    const counts = new Map() // value -> occurrences so far
    let ans = 0

    for (const num of arr) {
        ans += counts.get(target - num) || 0 // pairs with an earlier value that sum to target
        counts.set(num, (counts.get(num) || 0) + 1)
    }

    return ans
}
`,f_=`import java.util.HashMap;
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
`,d_=`#include <unordered_map>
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
`,h_=`from collections import defaultdict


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
`,m_=`function fn(s) {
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
`,p_=`import java.util.HashMap;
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
`,g_=`#include <algorithm>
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
`,v_=`from heapq import heappop, heappush


def fn(arr, k):
    heap = []  # min-heap of the k best so far; heap[0] is the weakest of them

    for num in arr:
        heappush(heap, (PRIORITY, num))  # e.g. num, a frequency, or -distance
        if len(heap) > k:
            heappop(heap)  # drop the weakest so k remain

    return [num for _, num in heap]
`,b_=`class MinHeap { // entries are arrays ordered by entry[0], like Python's heapq tuples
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
`,y_=`import java.util.PriorityQueue;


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
`,w_=`#include <functional>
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
`,__=`from heapq import heappop, heappush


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
`,x_=`// LeetCode provides MinPriorityQueue / MaxPriorityQueue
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
`,S_=`import java.util.Comparator;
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
`,E_=`#include <queue>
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
`,T_=`from heapq import heappop, heappush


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
`,N_=`// LeetCode provides MinPriorityQueue / MaxPriorityQueue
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
`,k_=`import java.util.Collections;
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
`,O_=`#include <functional>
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
`,A_=`def fn(intervals):
    intervals.sort(key=lambda x: x[1])  # by end: finishing first leaves the most room
    kept = 0
    last_end = float('-inf')

    for start, end in intervals:
        if start >= last_end:  # no overlap with the last kept one; use > when touching counts as overlap
            kept += 1
            last_end = end

    return len(intervals) - kept  # fewest removals; return kept for arrows or the longest chain
`,M_=`const fn = (intervals) => {
    intervals.sort((a, b) => a[1] - b[1]) // by end: finishing first leaves the most room
    let kept = 0
    let lastEnd = -Infinity

    for (const [start, end] of intervals) {
        if (start >= lastEnd) { // no overlap with the last kept one; use > when touching counts as overlap
            kept += 1
            lastEnd = end
        }
    }

    return intervals.length - kept // fewest removals; return kept for arrows or the longest chain
}
`,C_=`import java.util.Arrays;


public int fn(int[][] intervals) {
    Arrays.sort(intervals, (a, b) -> Integer.compare(a[1], b[1]));  // by end: finishing first leaves the most room
    int kept = 0;
    long lastEnd = Long.MIN_VALUE;

    for (int[] interval : intervals) {
        if (interval[0] >= lastEnd) {  // no overlap with the last kept one; use > when touching counts as overlap
            kept++;
            lastEnd = interval[1];
        }
    }

    return intervals.length - kept;  // fewest removals; return kept for arrows or the longest chain
}
`,L_=`#include <algorithm>
#include <climits>
#include <vector>

using namespace std;


int fn(vector<vector<int>>& intervals) {
    sort(intervals.begin(), intervals.end(), [](const vector<int>& a, const vector<int>& b) {
        return a[1] < b[1];  // by end: finishing first leaves the most room
    });
    int kept = 0;
    long long last_end = LLONG_MIN;

    for (const auto& interval : intervals) {
        if (interval[0] >= last_end) {  // no overlap with the last kept one; use > when touching counts as overlap
            kept++;
            last_end = interval[1];
        }
    }

    return (int)intervals.size() - kept;  // fewest removals; return kept for arrows or the longest chain
}
`,R_=`def fn(intervals):
    events = []
    for start, end in intervals:
        events.append((start, 1))  # one more active; use a weight, e.g. passengers, if each counts for more
        events.append((end, -1))  # one fewer active; use end + 1 when ends are inclusive

    events.sort()  # at equal times -1 comes first: an end frees its slot for a start at the same time
    active = 0
    best = 0

    for _, delta in events:
        active += delta
        best = max(best, active)

    return best  # most active at once
`,j_=`const fn = (intervals) => {
    const events = []
    for (const [start, end] of intervals) {
        events.push([start, 1]) // one more active; use a weight, e.g. passengers, if each counts for more
        events.push([end, -1]) // one fewer active; use end + 1 when ends are inclusive
    }

    events.sort((a, b) => a[0] - b[0] || a[1] - b[1]) // at equal times -1 comes first: an end frees its slot
    let active = 0
    let best = 0

    for (const [, delta] of events) {
        active += delta
        best = Math.max(best, active)
    }

    return best // most active at once
}
`,z_=`import java.util.ArrayList;
import java.util.List;


public int fn(int[][] intervals) {
    List<int[]> events = new ArrayList<>();
    for (int[] interval : intervals) {
        events.add(new int[]{interval[0], 1});  // one more active; use a weight, e.g. passengers, if each counts for more
        events.add(new int[]{interval[1], -1});  // one fewer active; use end + 1 when ends are inclusive
    }

    // at equal times -1 comes first: an end frees its slot for a start at the same time
    events.sort((a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
    int active = 0;
    int best = 0;

    for (int[] event : events) {
        active += event[1];
        best = Math.max(best, active);
    }

    return best;  // most active at once
}
`,D_=`#include <algorithm>
#include <utility>
#include <vector>

using namespace std;


int fn(vector<vector<int>>& intervals) {
    vector<pair<int, int>> events;
    for (const auto& interval : intervals) {
        events.push_back({interval[0], 1});  // one more active; use a weight, e.g. passengers, if each counts for more
        events.push_back({interval[1], -1});  // one fewer active; use end + 1 when ends are inclusive
    }

    sort(events.begin(), events.end());  // at equal times -1 comes first: an end frees its slot
    int active = 0;
    int best = 0;

    for (const auto& [time, delta] : events) {
        active += delta;
        best = max(best, active);
    }

    return best;  // most active at once
}
`,q_=`def fn(head):
    slow = head
    fast = head

    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        # TODO: per-step check, e.g. slow is fast means there's a cycle

    return slow  # the middle node (the second one when the length is even)
`,B_=`const fn = (head) => {
    let slow = head
    let fast = head

    while (fast && fast.next) {
        slow = slow.next
        fast = fast.next.next
        // TODO: per-step check, e.g. slow === fast means there's a cycle
    }

    return slow // the middle node (the second one when the length is even)
}
`,H_=`public ListNode fn(ListNode head) {
    ListNode slow = head;
    ListNode fast = head;

    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
        // TODO: per-step check, e.g. slow == fast means there's a cycle
    }

    return slow;  // the middle node (the second one when the length is even)
}
`,U_=`using namespace std;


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
`,G_=`def fn(l1, l2):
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
`,Y_=`const fn = (l1, l2) => {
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
`,I_=`public ListNode fn(ListNode l1, ListNode l2) {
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
`,V_=`ListNode* fn(ListNode* l1, ListNode* l2) {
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
`,K_=`def fn(head):
    prev = None
    curr = head

    while curr:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt

    return prev
`,Q_=`const fn = (head) => {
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
`,X_=`public ListNode fn(ListNode head) {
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
`,J_=`ListNode* fn(ListNode* head) {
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
`,Z_=`def fn(head):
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
`,P_=`const fn = (head) => {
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
`,F_=`public void fn(ListNode head) {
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
`,W_=`using namespace std;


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
`,$_=`def fn(matrix: list[list[int]]):
    r = len(matrix)
    c = len(matrix[0])

    main_diagonal = [matrix[i][i] for i in range(min(r, c))]
    anti_diagonal = [matrix[i][c - 1 - i] for i in range(min(r, c))]

    by_sum = [[] for _ in range(r + c - 1)]  # by_sum[d]: anti-diagonal d, every cell with i + j == d
    for i in range(r):
        for j in range(c):
            by_sum[i + j].append(matrix[i][j])  # group by i - j (offset by c - 1) for the other direction
`,nx=`const fn = (matrix) => {
    const r = matrix.length
    const c = matrix[0].length

    const mainDiagonal = Array.from({ length: Math.min(r, c) }, (_, i) => matrix[i][i])
    const antiDiagonal = Array.from({ length: Math.min(r, c) }, (_, i) => matrix[i][c - 1 - i])

    const bySum = Array.from({ length: r + c - 1 }, () => []) // bySum[d]: anti-diagonal d, every cell with i + j === d
    for (let i = 0; i < r; i++) {
        for (let j = 0; j < c; j++) {
            bySum[i + j].push(matrix[i][j]) // group by i - j (offset by c - 1) for the other direction
        }
    }
}
`,ex=`import java.util.ArrayList;
import java.util.List;


public void fn(List<List<Integer>> matrix) {
    List<Integer> mainDiagonal = new ArrayList<>();
    List<Integer> antiDiagonal = new ArrayList<>();
    int r = matrix.size();
    int c = matrix.get(0).size();

    for (int i = 0; i < Math.min(r, c); i++) {
        mainDiagonal.add(matrix.get(i).get(i));
    }

    for (int i = 0; i < Math.min(r, c); i++) {
        antiDiagonal.add(matrix.get(i).get(c - 1 - i));
    }

    List<List<Integer>> bySum = new ArrayList<>();  // bySum.get(d): anti-diagonal d, every cell with i + j == d
    for (int d = 0; d < r + c - 1; d++) {
        bySum.add(new ArrayList<>());
    }
    for (int i = 0; i < r; i++) {
        for (int j = 0; j < c; j++) {
            bySum.get(i + j).add(matrix.get(i).get(j));  // group by i - j (offset by c - 1) for the other direction
        }
    }
}
`,tx=`#include <algorithm>
#include <vector>

using namespace std;


void fn(vector<vector<int>>& matrix) {
    int r = matrix.size();
    int c = matrix[0].size();

    vector<int> main_diagonal;
    vector<int> anti_diagonal;

    for (int i = 0; i < min(r, c); ++i) {
        main_diagonal.push_back(matrix[i][i]);
        anti_diagonal.push_back(matrix[i][c - i - 1]);
    }

    vector<vector<int>> by_sum(r + c - 1);  // by_sum[d]: anti-diagonal d, every cell with i + j == d
    for (int i = 0; i < r; ++i) {
        for (int j = 0; j < c; ++j) {
            by_sum[i + j].push_back(matrix[i][j]);  // group by i - j (offset by c - 1) for the other direction
        }
    }
}
`,ax=`def fn(matrix: list[list[int]]):
    r = len(matrix)
    c = len(matrix[0])

    transpose_tuple = zip(*matrix)
    transpose = [list(row) for row in transpose_tuple]
    rotate_left = transpose[::-1]
    rotate_right = [row[::-1] for row in transpose]
`,ix=`const fn = (matrix) => {
    const r = matrix.length
    const c = matrix[0].length

    const transposeTuple = matrix[0].map((_, i) => matrix.map(row => row[i]))
    const transpose = transposeTuple.map(row => [...row])
    const rotateLeft = [...transpose].reverse() // copy first: reverse() mutates
    const rotateRight = transpose.map(row => [...row].reverse())
}
`,rx=`import java.util.ArrayList;
import java.util.List;


public static void fn(List<List<Integer>> matrix) {
    List<List<Integer>> transpose = new ArrayList<>();
    List<List<Integer>> rotateLeft = new ArrayList<>();
    List<List<Integer>> rotateRight = new ArrayList<>();
    int r = matrix.size();
    int c = matrix.get(0).size();

    for (int j = 0; j < c; j++) {
        List<Integer> newRow = new ArrayList<>();

        for (int i = 0; i < r; i++) {
            newRow.add(matrix.get(i).get(j));
        }

        transpose.add(newRow);
    }

    for (int i = transpose.size() - 1; i >= 0; i--) {
        rotateLeft.add(transpose.get(i));
    }

    for (List<Integer> row : transpose) {
        List<Integer> newRow = new ArrayList<>();

        for (int i = row.size() - 1; i >= 0; i--) {
            newRow.add(row.get(i));
        }

        rotateRight.add(newRow);
    }
}
`,sx=`#include <vector>

using namespace std;


void fn(vector<vector<int>>& matrix) {
    int r = matrix.size();
    int c = matrix[0].size();
    vector<vector<int>> transpose(c, vector<int>(r));
    vector<vector<int>> rotate_left(c, vector<int>(r));
    vector<vector<int>> rotate_right(c, vector<int>(r));

    for (int i = 0; i < r; ++i) {
        for (int j = 0; j < c; ++j) {
            transpose[j][i] = matrix[i][j];
        }
    }

    for (int i = 0; i < c; ++i) {
        for (int j = 0; j < r; ++j) {
            rotate_left[i][j] = transpose[c - i - 1][j];
        }
    }

    for (int i = 0; i < c; ++i) {
        for (int j = 0; j < r; ++j) {
            rotate_right[i][j] = transpose[i][r - j - 1];
        }
    }
}
`,lx=`def fn(matrix):
    ans = []
    top, bottom = 0, len(matrix) - 1
    left, right = 0, len(matrix[0]) - 1

    while top <= bottom and left <= right:
        for c in range(left, right + 1):  # along the top row
            ans.append(matrix[top][c])
        top += 1

        for r in range(top, bottom + 1):  # down the right column
            ans.append(matrix[r][right])
        right -= 1

        if top <= bottom:  # a row is left
            for c in range(right, left - 1, -1):  # back along the bottom row
                ans.append(matrix[bottom][c])
            bottom -= 1

        if left <= right:  # a column is left
            for r in range(bottom, top - 1, -1):  # up the left column
                ans.append(matrix[r][left])
            left += 1

    return ans
`,ox=`const fn = (matrix) => {
    const ans = []
    let top = 0
    let bottom = matrix.length - 1
    let left = 0
    let right = matrix[0].length - 1

    while (top <= bottom && left <= right) {
        for (let c = left; c <= right; c++) { // along the top row
            ans.push(matrix[top][c])
        }
        top += 1

        for (let r = top; r <= bottom; r++) { // down the right column
            ans.push(matrix[r][right])
        }
        right -= 1

        if (top <= bottom) { // a row is left
            for (let c = right; c >= left; c--) { // back along the bottom row
                ans.push(matrix[bottom][c])
            }
            bottom -= 1
        }

        if (left <= right) { // a column is left
            for (let r = bottom; r >= top; r--) { // up the left column
                ans.push(matrix[r][left])
            }
            left += 1
        }
    }

    return ans
}
`,ux=`import java.util.ArrayList;
import java.util.List;


public List<Integer> fn(int[][] matrix) {
    List<Integer> ans = new ArrayList<>();
    int top = 0;
    int bottom = matrix.length - 1;
    int left = 0;
    int right = matrix[0].length - 1;

    while (top <= bottom && left <= right) {
        for (int c = left; c <= right; c++) {  // along the top row
            ans.add(matrix[top][c]);
        }
        top++;

        for (int r = top; r <= bottom; r++) {  // down the right column
            ans.add(matrix[r][right]);
        }
        right--;

        if (top <= bottom) {  // a row is left
            for (int c = right; c >= left; c--) {  // back along the bottom row
                ans.add(matrix[bottom][c]);
            }
            bottom--;
        }

        if (left <= right) {  // a column is left
            for (int r = bottom; r >= top; r--) {  // up the left column
                ans.add(matrix[r][left]);
            }
            left++;
        }
    }

    return ans;
}
`,cx=`#include <vector>

using namespace std;


vector<int> fn(vector<vector<int>>& matrix) {
    vector<int> ans;
    int top = 0;
    int bottom = matrix.size() - 1;
    int left = 0;
    int right = matrix[0].size() - 1;

    while (top <= bottom && left <= right) {
        for (int c = left; c <= right; c++) {  // along the top row
            ans.push_back(matrix[top][c]);
        }
        top++;

        for (int r = top; r <= bottom; r++) {  // down the right column
            ans.push_back(matrix[r][right]);
        }
        right--;

        if (top <= bottom) {  // a row is left
            for (int c = right; c >= left; c--) {  // back along the bottom row
                ans.push_back(matrix[bottom][c]);
            }
            bottom--;
        }

        if (left <= right) {  // a column is left
            for (int r = bottom; r >= top; r--) {  // up the left column
                ans.push_back(matrix[r][left]);
            }
            left++;
        }
    }

    return ans;
}
`,fx=`def fn(s):
    def expand(lo, hi):  # grow while the ends match
        while lo >= 0 and hi < len(s) and s[lo] == s[hi]:
            lo -= 1
            hi += 1
        return lo + 1, hi  # the palindrome is s[lo + 1:hi]

    best_lo, best_hi = 0, 0

    for i in range(len(s)):
        for lo, hi in (expand(i, i), expand(i, i + 1)):  # odd-length centre, even-length centre
            if hi - lo > best_hi - best_lo:
                best_lo, best_hi = lo, hi

    return s[best_lo:best_hi]  # to count palindromes instead, add 1 for every step expand takes
`,dx=`const fn = (s) => {
    const expand = (lo, hi) => { // grow while the ends match
        while (lo >= 0 && hi < s.length && s[lo] === s[hi]) {
            lo -= 1
            hi += 1
        }
        return [lo + 1, hi] // the palindrome is s.slice(lo + 1, hi)
    }

    let bestLo = 0
    let bestHi = 0

    for (let i = 0; i < s.length; i++) {
        for (const [lo, hi] of [expand(i, i), expand(i, i + 1)]) { // odd-length centre, even-length centre
            if (hi - lo > bestHi - bestLo) {
                bestLo = lo
                bestHi = hi
            }
        }
    }

    return s.slice(bestLo, bestHi) // to count palindromes instead, add 1 for every step expand takes
}
`,hx=`public String fn(String s) {
    int bestLo = 0;
    int bestHi = 0;

    for (int i = 0; i < s.length(); i++) {
        for (int[] range : new int[][]{expand(s, i, i), expand(s, i, i + 1)}) {  // odd-length centre, even-length centre
            if (range[1] - range[0] > bestHi - bestLo) {
                bestLo = range[0];
                bestHi = range[1];
            }
        }
    }

    return s.substring(bestLo, bestHi);  // to count palindromes instead, add 1 for every step expand takes
}

private int[] expand(String s, int lo, int hi) {  // grow while the ends match
    while (lo >= 0 && hi < s.length() && s.charAt(lo) == s.charAt(hi)) {
        lo--;
        hi++;
    }
    return new int[]{lo + 1, hi};  // the palindrome is s.substring(lo + 1, hi)
}
`,mx=`#include <string>
#include <utility>

using namespace std;


pair<int, int> expand(const string& s, int lo, int hi) {  // grow while the ends match
    while (lo >= 0 && hi < (int)s.size() && s[lo] == s[hi]) {
        lo--;
        hi++;
    }
    return {lo + 1, hi};  // the palindrome is s.substr(lo + 1, hi - lo - 1)
}

string fn(string s) {
    int best_lo = 0;
    int best_hi = 0;

    for (int i = 0; i < (int)s.size(); i++) {
        for (auto [lo, hi] : {expand(s, i, i), expand(s, i, i + 1)}) {  // odd-length centre, even-length centre
            if (hi - lo > best_hi - best_lo) {
                best_lo = lo;
                best_hi = hi;
            }
        }
    }

    return s.substr(best_lo, best_hi - best_lo);  // to count palindromes instead, add 1 for every step expand takes
}
`,px=`def fn(arr):
    prefix = [0] * (len(arr) + 1)  # prefix[i] = sum of arr[:i]

    for i, num in enumerate(arr):
        prefix[i + 1] = prefix[i] + num

    # sum of arr[left..right], inclusive: prefix[right + 1] - prefix[left]
    return prefix
`,gx=`const fn = (arr) => {
    const prefix = new Array(arr.length + 1).fill(0) // prefix[i] = sum of arr[0..i-1]

    for (let i = 0; i < arr.length; i++) {
        prefix[i + 1] = prefix[i] + arr[i]
    }

    // sum of arr[left..right], inclusive: prefix[right + 1] - prefix[left]
    return prefix
}
`,vx=`public int[] fn(int[] arr) {
    int[] prefix = new int[arr.length + 1];  // prefix[i] = sum of arr[0..i-1]

    for (int i = 0; i < arr.length; i++) {
        prefix[i + 1] = prefix[i] + arr[i];
    }

    // sum of arr[left..right], inclusive: prefix[right + 1] - prefix[left]
    return prefix;
}
`,bx=`#include <vector>

using namespace std;


vector<int> fn(vector<int>& arr) {
    vector<int> prefix(arr.size() + 1, 0);  // prefix[i] = sum of arr[:i]

    for (int i = 0; i < (int)arr.size(); i++) {
        prefix[i + 1] = prefix[i] + arr[i];
    }

    // sum of arr[left..right], inclusive: prefix[right + 1] - prefix[left]
    return prefix;
}
`,yx=`from collections import deque


class RollingQueue:
    def __init__(self, window):
        self.window = window
        self.que = deque()

    def push(self, timestamp):
        self.que.append(timestamp)

        while self.que and self.que[0] < timestamp - self.window:
            self.que.popleft()

        return len(self.que)
`,wx=`class RollingQueue {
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
`,_x=`import java.util.ArrayDeque;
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
`,xx=`#include <queue>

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
`,Sx=`from collections import deque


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
`,Ex=`const fn = (arr, k) => {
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
`,Tx=`import java.util.ArrayDeque;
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
`,Nx=`#include <deque>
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
`,kx=`def fn(arr):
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
`,Ox=`const fn = (arr) => {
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
`,Ax=`public int fn(int[] arr) {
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
`,Mx=`#include <algorithm>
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
`,Cx=`from collections import defaultdict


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
`,Lx=`const fn = (arr, k) => {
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
`,Rx=`import java.util.HashMap;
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
`,jx=`#include <unordered_map>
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
`,zx=`def bucket_sort(arr: list) -> list:
    num_buckets = 10
    min_num = min(arr)
    max_num = max(arr)
    bucket_size = (max_num - min_num) / num_buckets
    buckets = [[] for _ in range(num_buckets)]

    for num in arr:
        index = min(int((num - min_num) / bucket_size), num_buckets - 1)
        buckets[index].append(num)

    return [num for bucket in buckets for num in sorted(bucket)]
`,Dx=`const bucketSort = (arr) => {
    const num_buckets = 10
    const min_num = Math.min(...arr)
    const max_num = Math.max(...arr)
    const bucket_size = (max_num - min_num) / num_buckets
    const buckets = Array.from({ length: num_buckets }, () => [])

    for (const num of arr) {
        const index = Math.min(Math.floor((num - min_num) / bucket_size), num_buckets - 1)
        buckets[index].push(num)
    }

    return buckets.flatMap(bucket => bucket.sort((a, b) => a - b))
}
`,qx=`import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;


public static int[] bucketSort(int[] arr) {
    int numBuckets = 10;
    int index;
    int[] result = new int[arr.length];
    int minNum = Arrays.stream(arr).min().getAsInt();
    int maxNum = Arrays.stream(arr).max().getAsInt();
    double bucketSize = (double) (maxNum - minNum) / numBuckets;
    List<List<Integer>> buckets = new ArrayList<>(numBuckets);

    for (int i = 0; i < numBuckets; i++) {
        buckets.add(new ArrayList<>());
    }

    for (int num : arr) {
        index = Math.min((int) ((num - minNum) / bucketSize), numBuckets - 1);
        buckets.get(index).add(num);
    }

    index = 0;

    for (List<Integer> bucket : buckets) {
        Collections.sort(bucket);

        for (int num : bucket) {
            result[index++] = num;
        }
    }

    return result;
}
`,Bx=`#include <vector>
#include <algorithm>

using namespace std;


vector<int> BucketSort(vector<int>& arr) {
    int num_buckets = 10;
    int min_num = *min_element(arr.begin(), arr.end());
    int max_num = *max_element(arr.begin(), arr.end());
    double bucket_size = static_cast<double>(max_num - min_num) / num_buckets;
    vector<vector<int>> buckets(num_buckets);
    vector<int> result;

    for (int num : arr) {
        int index = min(static_cast<int>((num - min_num) / bucket_size), num_buckets - 1);
        buckets[index].push_back(num);
    }

    for (auto& bucket : buckets) {
        sort(bucket.begin(), bucket.end());
        result.insert(result.end(), bucket.begin(), bucket.end());
    }

    return result;
}
`,Hx=`def counting_sort(arr: list) -> list:
    max_num = max(arr)
    min_num = min(arr)
    count_range = max_num - min_num + 1
    count = [0] * count_range
    output = [0] * len(arr)

    for num in arr:
        count[num - min_num] += 1

    for i in range(1, count_range):
        count[i] += count[i - 1]

    for num in arr[::-1]:
        output[count[num - min_num] - 1] = num
        count[num - min_num] -= 1

    return output
`,Ux=`const countingSort = (arr) => {
    const max_num = Math.max(...arr)
    const min_num = Math.min(...arr)
    const count_range = max_num - min_num + 1
    const count = Array(count_range).fill(0)
    const output = Array(arr.length)

    for (const num of arr) {
        count[num - min_num]++
    }

    for (let i = 1; i < count_range; i++) {
        count[i] += count[i - 1]
    }

    for (let i = arr.length - 1; i >= 0; i--) {
        output[count[arr[i] - min_num] - 1] = arr[i]
        count[arr[i] - min_num]--
    }

    return output
}
`,Gx=`import java.util.Arrays;


public static int[] countingSort(int[] arr) {
    int maxNum = Arrays.stream(arr).max().orElse(Integer.MIN_VALUE);
    int minNum = Arrays.stream(arr).min().orElse(Integer.MAX_VALUE);
    int countRange = maxNum - minNum + 1;
    int[] count = new int[countRange];
    int[] output = new int[arr.length];

    for (int num : arr) {
        count[num - minNum]++;
    }

    for (int i = 1; i < countRange; i++) {
        count[i] += count[i - 1];
    }

    for (int i = arr.length - 1; i >= 0; i--) {
        output[count[arr[i] - minNum] - 1] = arr[i];
        count[arr[i] - minNum]--;
    }

    return output;
}
`,Yx=`#include <vector>
#include <algorithm>

using namespace std;


vector<int> CountingSort(vector<int>& arr) {
    int max_num = *max_element(arr.begin(), arr.end());
    int min_num = *min_element(arr.begin(), arr.end());
    int count_range = max_num - min_num + 1;
    vector<int> count(count_range, 0);
    vector<int> output(arr.size(), 0);

    for (int num : arr) {
        count[num - min_num]++;
    }

    for (int i = 1; i < count_range; ++i) {
        count[i] += count[i - 1];
    }

    for (int i = arr.size() - 1; i >= 0; --i) {
        output[count[arr[i] - min_num] - 1] = arr[i];
        count[arr[i] - min_num]--;
    }

    return output;
}
`,Ix=`def fn(intervals):
    intervals.sort(key=lambda x: x[0])
    merged = []

    for start, end in intervals:
        if merged and start <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1], end)
        else:
            merged.append([start, end])

    return merged
`,Vx=`const fn = (intervals) => {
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
`,Kx=`import java.util.ArrayList;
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
`,Qx=`#include <algorithm>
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
`,Xx=`def merge_sort(arr: list) -> list:
    n = len(arr)

    if n <= 1:
        return arr

    mid = n // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])

    return merge(left, right)

def merge(left: list, right: list) -> list:
    output = []
    i = j = 0

    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            output.append(left[i])
            i += 1
        else:
            output.append(right[j])
            j += 1

    output.extend(left[i:])
    output.extend(right[j:])

    return output
`,Jx=`const mergeSort = (arr) => {
    const n = arr.length

    if (n <= 1) {
        return arr
    }

    const mid = Math.floor(n / 2)
    const left = mergeSort(arr.slice(0, mid))
    const right = mergeSort(arr.slice(mid))

    return merge(left, right)
}

const merge = (left, right) => {
    const output = []
    let i = 0
    let j = 0

    while (i < left.length && j < right.length) {
        if (left[i] <= right[j]) {
            output.push(left[i])
            i += 1
        } else {
            output.push(right[j])
            j += 1
        }
    }

    output.push(...left.slice(i))
    output.push(...right.slice(j))

    return output
}
`,Zx=`import java.util.Arrays;


public static int[] mergeSort(int[] arr) {
    int n = arr.length;

    if (n <= 1) {
        return arr;
    }

    int mid = n / 2;
    int[] left = Arrays.copyOfRange(arr, 0, mid);
    int[] right = Arrays.copyOfRange(arr, mid, n);

    left = mergeSort(left);
    right = mergeSort(right);

    return merge(left, right);
}

public static int[] merge(int[] left, int[] right) {
    int[] output = new int[left.length + right.length];
    int i = 0, j = 0, k = 0;

    while (i < left.length && j < right.length) {
        if (left[i] <= right[j]) {
            output[k++] = left[i++];
        } else {
            output[k++] = right[j++];
        }
    }

    while (i < left.length) {
        output[k++] = left[i++];
    }

    while (j < right.length) {
        output[k++] = right[j++];
    }

    return output;
}
`,Px=`#include <vector>

using namespace std;


vector<int> Merge(vector<int>& left, vector<int>& right) {
    vector<int> output;
    size_t i = 0;
    size_t j = 0;

    while (i < left.size() && j < right.size()) {
        if (left[i] <= right[j]) {
            output.push_back(left[i]);
            i++;
        } else {
            output.push_back(right[j]);
            j++;
        }
    }

    output.insert(output.end(), left.begin() + i, left.end());
    output.insert(output.end(), right.begin() + j, right.end());

    return output;
}

vector<int> MergeSort(vector<int>& arr) {
    int n = arr.size();

    if (n <= 1) {
        return arr;
    }

    int mid = n / 2;
    vector<int> left(arr.begin(), arr.begin() + mid);
    vector<int> right(arr.begin() + mid, arr.end());

    left = MergeSort(left);
    right = MergeSort(right);

    return Merge(left, right);
}
`,Fx=`def quick_sort(arr: list) -> list:
    n = len(arr)

    if n <= 1:
        return arr

    pivot = arr[n // 2]
    left = [x for x in arr if x < pivot]
    right = [x for x in arr if x > pivot]

    return quick_sort(left) + [pivot] + quick_sort(right)
`,Wx=`const quickSort = (arr) => {
    const n = arr.length

    if (n <= 1) {
        return arr
    }

    const pivot = arr[Math.floor(n / 2)]
    const left = arr.filter(x => x < pivot)
    const right = arr.filter(x => x > pivot)

    return [...quickSort(left), pivot, ...quickSort(right)]
}
`,$x=`import java.util.ArrayList;
import java.util.List;


public static int[] quickSort(int[] arr) {
    int n = arr.length;

    if (n <= 1) {
        return arr;
    }

    int pivot = arr[n / 2];
    List<Integer> left = new ArrayList<>();
    List<Integer> right = new ArrayList<>();

    for (int x : arr) {
        if (x < pivot) {
            left.add(x);
        } else if (x > pivot) {
            right.add(x);
        }
    }

    int[] sortedLeft = quickSort(left.stream().mapToInt(i -> i).toArray());
    int[] sortedRight = quickSort(right.stream().mapToInt(i -> i).toArray());
    int[] result = new int[n];

    System.arraycopy(sortedLeft, 0, result, 0, sortedLeft.length);
    result[sortedLeft.length] = pivot;
    System.arraycopy(sortedRight, 0, result, sortedLeft.length + 1, sortedRight.length);

    return result;
}
`,nS=`#include <vector>

using namespace std;


vector<int> QuickSort(vector<int>& arr) {
    int n = arr.size();

    if (n <= 1) {
        return arr;
    }

    int pivot = arr[n / 2];
    vector<int> left, right;

    for (int x : arr) {
        if (x < pivot) {
            left.push_back(x);
        } else if (x > pivot) {
            right.push_back(x);
        }
    }

    left = QuickSort(left);
    right = QuickSort(right);

    left.push_back(pivot);
    left.insert(left.end(), right.begin(), right.end());

    return left;
}
`,eS=`def fn(s):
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
`,tS=`const fn = (s) => {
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
`,aS=`import java.util.ArrayDeque;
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
`,iS=`#include <stack>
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
`,rS=`def fn(arr):
    stack = []  # indices; their values decrease from bottom to top
    ans = [-1] * len(arr)  # ans[i] = next greater value after arr[i], or -1

    for i, num in enumerate(arr):
        while stack and arr[stack[-1]] < num:
            ans[stack.pop()] = num  # TODO: num is the first greater value after the popped index
        stack.append(i)

    return ans
`,sS=`const fn = (arr) => {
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
`,lS=`import java.util.Arrays;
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
`,oS=`#include <stack>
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
`,uS=`def fn(arr):
    stack = []  # indices; their values increase from bottom to top
    ans = [-1] * len(arr)  # ans[i] = next smaller value after arr[i], or -1

    for i, num in enumerate(arr):
        while stack and arr[stack[-1]] > num:
            ans[stack.pop()] = num  # TODO: num is the first smaller value after the popped index
        stack.append(i)

    return ans
`,cS=`const fn = (arr) => {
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
`,fS=`import java.util.Arrays;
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
`,dS=`#include <stack>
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
`,hS=`def fn(s: str):
    parts = []

    for char in s:
        parts.append(char)  # TODO: append whatever piece belongs in the output

    return ''.join(parts)  # one O(n) join; += in a loop can be O(n^2)
`,mS=`const fn = (s) => {
    const parts = []

    for (const char of s) {
        parts.push(char) // TODO: append whatever piece belongs in the output
    }

    return parts.join('') // one O(n) join; += in a loop can be O(n^2)
}
`,pS=`public String fn(String s) {
    StringBuilder parts = new StringBuilder();

    for (char c : s.toCharArray()) {
        parts.append(c);  // TODO: append whatever piece belongs in the output
    }

    return parts.toString();  // one O(n) build; += on a String in a loop can be O(n^2)
}
`,gS=`#include <string>

using namespace std;


string fn(string s) {
    string parts;  // std::string is mutable, so no join needed

    for (char ch : s) {
        parts.push_back(ch);  // TODO: append whatever piece belongs in the output
    }

    return parts;
}
`,vS=`from collections import deque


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
`,bS=`const fn = (root) => {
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
`,yS=`import java.util.ArrayList;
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
`,wS=`#include <queue>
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
`,_S=`def fn(root, target):
    curr = root

    while curr:
        if target < curr.val:
            curr = curr.left
        elif target > curr.val:
            curr = curr.right
        else:
            return curr

    return None
`,xS=`const fn = (root, target) => {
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
`,SS=`public TreeNode fn(TreeNode root, int target) {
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
`,ES=`TreeNode* fn(TreeNode* root, int target) {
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
`,TS=`def fn(root):
    best = 0  # the best path can bend through any node, so it lives outside the recursion

    def dfs(node):  # returns the best single branch going down from node
        nonlocal best
        if not node:
            return 0

        left = dfs(node.left)
        right = dfs(node.right)
        best = max(best, left + right)  # the path that bends here; max path sum: node.val + max(left, 0) + max(right, 0)

        return 1 + max(left, right)  # only one branch can continue up to the parent

    dfs(root)
    return best
`,NS=`const fn = (root) => {
    let best = 0 // the best path can bend through any node, so it lives outside the recursion

    const dfs = (node) => { // returns the best single branch going down from node
        if (!node) {
            return 0
        }

        const left = dfs(node.left)
        const right = dfs(node.right)
        best = Math.max(best, left + right) // the path that bends here; max path sum: node.val + max(left, 0) + max(right, 0)

        return 1 + Math.max(left, right) // only one branch can continue up to the parent
    }

    dfs(root)
    return best
}
`,kS=`private int best;  // the best path can bend through any node, so it lives outside the recursion

public int fn(TreeNode root) {
    best = 0;
    dfs(root);
    return best;
}

private int dfs(TreeNode node) {  // returns the best single branch going down from node
    if (node == null) {
        return 0;
    }

    int left = dfs(node.left);
    int right = dfs(node.right);
    best = Math.max(best, left + right);  // the path that bends here; max path sum: node.val + max(left, 0) + max(right, 0)

    return 1 + Math.max(left, right);  // only one branch can continue up to the parent
}
`,OS=`#include <algorithm>

using namespace std;


// returns the best single branch going down from node
int dfs(TreeNode* node, int& best) {
    if (node == nullptr) {
        return 0;
    }

    int left = dfs(node->left, best);
    int right = dfs(node->right, best);
    best = max(best, left + right);  // the path that bends here; max path sum: node->val + max(left, 0) + max(right, 0)

    return 1 + max(left, right);  // only one branch can continue up to the parent
}

int fn(TreeNode* root) {
    int best = 0;  // the best path can bend through any node, so it lives outside the recursion
    dfs(root, best);
    return best;
}
`,AS=`def fn(root):  # in-order: left subtree, node, right subtree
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
`,MS=`const fn = (root) => { // in-order: left subtree, node, right subtree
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
`,CS=`import java.util.ArrayList;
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
`,LS=`#include <stack>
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
`,RS=`def fn(root):
    def dfs(node):  # add parameters for values passed down, e.g. dfs(node, max_so_far)
        if not node:
            return EMPTY  # answer for an empty subtree

        left = dfs(node.left)
        right = dfs(node.right)

        return COMBINE  # this subtree's answer from node.val, left and right

    return dfs(root)
`,jS=`const fn = (root) => {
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
`,zS=`public int fn(TreeNode root) {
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
`,DS=`using namespace std;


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
`,qS=`def fn(arr):
    write = 0  # arr[:write] holds the elements kept so far

    for read in range(len(arr)):
        if KEEP:  # e.g. arr[read] != 0
            arr[write] = arr[read]
            write += 1

    return write  # new length
`,BS=`const fn = (arr) => {
    let write = 0 // arr[0..write-1] holds the elements kept so far

    for (let read = 0; read < arr.length; read++) {
        if (KEEP) { // e.g. arr[read] !== 0
            arr[write] = arr[read]
            write++
        }
    }

    return write // new length
}
`,HS=`public int fn(int[] arr) {
    int write = 0;  // arr[0..write-1] holds the elements kept so far

    for (int read = 0; read < arr.length; read++) {
        if (KEEP) {  // e.g. arr[read] != 0
            arr[write] = arr[read];
            write++;
        }
    }

    return write;  // new length
}
`,US=`#include <vector>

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
`,GS=`def fn(arr):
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
`,YS=`const fn = (arr) => {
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
`,IS=`public int fn(int[] arr) {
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
`,VS=`#include <vector>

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
`,KS=`def fn(arr1, arr2):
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
`,QS=`let fn = (arr1, arr2) => {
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
`,XS=`public int fn(int[] arr1, int[] arr2) {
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
`,JS=`#include <vector>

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
`,ZS=`def fn(nums):
    ans = 0  # missing number in 0..n: start at len(nums) and XOR in every index i too

    for num in nums:
        ans ^= num  # x ^ x = 0 and x ^ 0 = x, so every pair cancels

    return ans  # the value without a partner
`,PS=`const fn = (nums) => {
    let ans = 0 // missing number in 0..n: start at nums.length and XOR in every index i too

    for (const num of nums) {
        ans ^= num // x ^ x = 0 and x ^ 0 = x, so every pair cancels
    }

    return ans // the value without a partner
}
`,FS=`public int fn(int[] nums) {
    int ans = 0;  // missing number in 0..n: start at nums.length and XOR in every index i too

    for (int num : nums) {
        ans ^= num;  // x ^ x = 0 and x ^ 0 = x, so every pair cancels
    }

    return ans;  // the value without a partner
}
`,WS=`#include <vector>

using namespace std;


int fn(vector<int>& nums) {
    int ans = 0;  // missing number in 0..n: start at nums.size() and XOR in every index i too

    for (int num : nums) {
        ans ^= num;  // x ^ x = 0 and x ^ 0 = x, so every pair cancels
    }

    return ans;  // the value without a partner
}
`,J=(l,d,f,c,S,O,C)=>({title:l,time:d,space:f,code:{python:c,javascript:S,java:O,cpp:C}}),rf={backtracking:J("backtracking: subsets and combinations","O(n·2ⁿ)","O(n) recursion, excluding the output",H0,U0,G0,Y0),"backtracking-dedupe":J("backtracking: skip duplicates","O(n·2ⁿ)","O(n) recursion, excluding the output",I0,V0,K0,Q0),"backtracking-permutations":J("backtracking: permutations","O(n·n!)","O(n) recursion, excluding the output",X0,J0,Z0,P0),"backtracking-pruning":J("backtracking with pruning","O(bᵈ) worst case, b = choices per step, d = depth","O(d)",F0,W0,$0,ny),"binary-search":J("binary search","O(log n)","O(1)",ey,ty,ay,iy),"binary-search-greedy-maximum":J("binary search on answer: maximum that works","O(n log R), R = answer range","O(1)",ry,sy,ly,oy),"binary-search-greedy-minimum":J("binary search on answer: minimum that works","O(n log R), R = answer range","O(1)",uy,cy,fy,dy),"binary-search-left-insertion":J("duplicate elements, left-most insertion point","O(log n)","O(1)",hy,my,py,gy),"binary-search-right-insertion":J("duplicate elements, right-most insertion point","O(log n)","O(1)",vy,by,yy,wy),"bit-tricks":J("bit tricks: test, set, clear, toggle, count","O(1)","O(1)",_y,xy,Sy,Ey),"bitmask-subsets":J("bitmask subsets","O(n·2ⁿ)","O(n) per subset, excluding the output",Ty,Ny,ky,Oy),"dp-01-knapsack":J("0/1 knapsack","O(n·T), T = target total","O(T)",Ay,My,Cy,Ly),"dp-bottom-up":J("DP bottom-up","O(states × work per state)","O(states)",Ry,jy,zy,Dy),"dp-kadane":J("Kadane (max-sum subarray)","O(n)","O(1)",qy,By,Hy,Uy),"dp-sequence-1d":J("1D sequence DP (LIS)","O(n²)","O(n)",Gy,Yy,Iy,Vy),"dp-sequence-2d":J("2D two-sequence DP (LCS)","O(m·n)","O(m·n)",Ky,Qy,Xy,Jy),"dp-top-down":J("DP top-down","O(states × work per state)","O(states)",Zy,Py,Fy,Wy),"dp-unbounded-knapsack":J("unbounded knapsack","O(n·T), T = target total","O(T)",$y,nw,ew,tw),"ds-lru-cache":J("LRU cache (hash map + doubly linked list)","O(1) per get and put","O(capacity)",aw,iw,rw,sw),"ds-trie":J("trie","O(L) per insert or lookup, L = word length","O(total characters)",lw,ow,uw,cw),"ds-union-find":J("union find","O(n) per operation worst case","O(n)",fw,dw,hw,mw),"ds-union-find-optimized":J("union find optimized (path compression + rank)","O(α(n)) per operation, effectively O(1)","O(n)",pw,gw,vw,bw),"graph-bellman-ford":J("Bellman-Ford (shortest path)","O(V·E)","O(V)",yw,ww,_w,xw),"graph-bfs":J("BFS (shortest path, unweighted)","O(V + E)","O(V)",Sw,Ew,Tw,Nw),"graph-dfs-iterative":J("DFS (iterative)","O(V + E)","O(V)",kw,Ow,Aw,Mw),"graph-dfs-recursive":J("DFS (recursive)","O(V + E)","O(V)",Cw,Lw,Rw,jw),"graph-dijkstra":J("Dijkstra (shortest path)","O((V + E) log V)","O(V + E)",zw,Dw,qw,Bw),"graph-kahn":J("Kahn (topological sort)","O(V + E)","O(V)",Hw,Uw,Gw,Yw),"graph-kruskal":J("Kruskal (MST)","O(E log E)","O(V)",Iw,Vw,Kw,Qw),"graph-multi-source-bfs":J("multi-source BFS","O(V + E)","O(V)",Xw,Jw,Zw,Pw),"graph-prim":J("Prim (MST)","O(E log V)","O(V + E)",Fw,Ww,$w,n_),greedy:J("greedy (single-pass exchange)","O(n), or O(n log n) with a sort","O(1)",e_,t_,a_,i_),"hashmap-find-number-of-subarrays":J("prefix sum + hash map: count subarrays with an exact total","O(n)","O(n)",r_,s_,l_,o_),"hashmap-frequency":J("hash map: frequency & complement lookup","O(n)","O(n)",u_,c_,f_,d_),"hashmap-sliding-window":J("sliding window with a hash map of counts","O(n)","O(k), k = distinct values in the window",h_,m_,p_,g_),"heap-find-top-k-elements":J("heap: top k elements","O(n log k)","O(k)",v_,b_,y_,w_),"heap-merge-k":J("heap: merge K sorted lists","O(N log k), N = total nodes","O(k)",__,x_,S_,E_),"heap-two-heaps":J("two heaps (running median)","O(log n) per add, O(1) per median","O(n)",T_,N_,k_,O_),"intervals-greedy-end":J("intervals: greedy by end","O(n log n)","O(1) beyond the sort",A_,M_,C_,L_),"intervals-sweep":J("intervals: sweep line, most at once","O(n log n)","O(n)",R_,j_,z_,D_),"linkedlist-fast-and-slow-pointer":J("fast and slow pointer","O(n)","O(1)",q_,B_,H_,U_),"linkedlist-merge-sorted":J("merge two sorted lists","O(n + m)","O(1)",G_,Y_,I_,V_),"linkedlist-reverse":J("reverse linked list","O(n)","O(1)",K_,Q_,X_,J_),"linkedlist-split-reverse-merge":J("split, reverse second half, merge","O(n)","O(1)",Z_,P_,F_,W_),"matrix-diagonals":J("diagonals / anti-diagonals","O(r·c)","O(r·c)",$_,nx,ex,tx),"matrix-rotate-transpose":J("rotate / transpose","O(r·c)","O(r·c); O(1) when square and done in place",ax,ix,rx,sx),"matrix-spiral":J("spiral order (four boundaries)","O(r·c)","O(1) beyond the output",lx,ox,ux,cx),"palindrome-expand-center":J("palindromes: expand around centre","O(n²)","O(1)",fx,dx,hx,mx),"prefix-sum":J("prefix sum","O(n) to build, O(1) per query","O(n)",px,gx,vx,bx),"queue-design":J("rolling queue (expire by window)","O(1) amortised per call","O(window)",yx,wx,_x,xx),"queue-monotonic-deque":J("monotonic deque (sliding window max)","O(n)","O(k), k = window size",Sx,Ex,Tx,Nx),"sliding-window":J("sliding window","O(n)","O(1)",kx,Ox,Ax,Mx),"sliding-window-exactly-k":J("sliding window: exactly K","O(n)","O(k)",Cx,Lx,Rx,jx),"sort-bucket":J("bucket sort","O(n + k) average, O(n²) worst","O(n + k)",zx,Dx,qx,Bx),"sort-counting":J("counting sort","O(n + k), k = value range","O(n + k)",Hx,Ux,Gx,Yx),"sort-first":J("sort first, then scan (merge intervals)","O(n log n)","O(n)",Ix,Vx,Kx,Qx),"sort-merge":J("merge sort","O(n log n)","O(n)",Xx,Jx,Zx,Px),"sort-quick":J("quick sort","O(n log n) average, O(n²) worst","O(n) as written (O(log n) in place)",Fx,Wx,$x,nS),"stack-matching":J("stack: matching and saved state","O(n)","O(n)",eS,tS,aS,iS),"stack-monotonic-decreasing":J("monotonic decreasing stack","O(n)","O(n)",rS,sS,lS,oS),"stack-monotonic-increasing":J("monotonic increasing stack","O(n)","O(n)",uS,cS,fS,dS),"string-building":J("efficient string building","O(n)","O(n)",hS,mS,pS,gS),"tree-bfs":J("BFS (level order)","O(n)","O(w), w = widest level",vS,bS,yS,wS),"tree-bst-walk":J("BST walk (search / insert / LCA)","O(h), h = tree height","O(1) iterative",_S,xS,SS,ES),"tree-dfs-global":J("DFS with a global answer (best path anywhere)","O(n)","O(h), h = tree height",TS,NS,kS,OS),"tree-dfs-iterative":J("DFS (iterative, in-order)","O(n)","O(h), h = tree height",AS,MS,CS,LS),"tree-dfs-recursive":J("DFS (recursive)","O(n)","O(h), h = tree height",RS,jS,zS,DS),"two-pointers-fast-slow-inplace":J("two pointers: read/write in place","O(n)","O(1)",qS,BS,HS,US),"two-pointers-one-input":J("two pointers: one input, opposite ends","O(n)","O(1)",GS,YS,IS,VS),"two-pointers-two-inputs":J("two pointers: two inputs, exhaust both","O(n + m)","O(1)",KS,QS,XS,JS),"xor-cancel":J("XOR cancellation (single number)","O(n)","O(1)",ZS,PS,FS,WS)};function $S(l){return rf[l]}function n2(l){const d=Ti.leaves[l];return d?d.templateIds.map(f=>f in rf?rf[f]:void 0).filter(f=>!!f):[]}const e2={constraints:"Constraints → target complexity","dp-1d-variants":"1D DP variants","bigo-chart":"Big-O complexity chart","bigo-operations":"Data structure operations","bigo-sorting":"Sorting algorithms"},Z=l=>({template:l}),Es=l=>({block:l}),t2=[{id:"start",title:"Start here: constraints → complexity",items:[Es("constraints")]},{id:"two-pointers",title:"Two Pointers",items:[Z("two-pointers-one-input"),Z("two-pointers-two-inputs"),Z("two-pointers-fast-slow-inplace"),Z("palindrome-expand-center")]},{id:"sliding-window",title:"Sliding Window",items:[Z("sliding-window"),Z("hashmap-sliding-window"),Z("sliding-window-exactly-k"),Z("queue-monotonic-deque")]},{id:"prefix-sum",title:"Prefix Sum",items:[Z("prefix-sum"),Z("hashmap-find-number-of-subarrays")]},{id:"hashing",title:"Hashing & Strings",items:[Z("hashmap-frequency"),Z("string-building")]},{id:"intervals",title:"Intervals",items:[Z("sort-first"),Z("intervals-greedy-end"),Z("intervals-sweep")]},{id:"matrix",title:"Matrix",items:[Z("matrix-spiral"),Z("matrix-rotate-transpose"),Z("matrix-diagonals")]},{id:"binary-search",title:"Binary Search",items:[Z("binary-search"),Z("binary-search-left-insertion"),Z("binary-search-right-insertion"),Z("binary-search-greedy-minimum"),Z("binary-search-greedy-maximum")]},{id:"stack",title:"Stack",items:[Z("stack-matching"),Z("stack-monotonic-increasing"),Z("stack-monotonic-decreasing")]},{id:"heap",title:"Heap",items:[Z("heap-find-top-k-elements"),Z("heap-merge-k"),Z("heap-two-heaps")]},{id:"linked-list",title:"Linked List",items:[Z("linkedlist-fast-and-slow-pointer"),Z("linkedlist-reverse"),Z("linkedlist-merge-sorted"),Z("linkedlist-split-reverse-merge")]},{id:"trees",title:"Trees",items:[Z("tree-dfs-recursive"),Z("tree-dfs-global"),Z("tree-dfs-iterative"),Z("tree-bfs"),Z("tree-bst-walk")]},{id:"graphs",title:"Graphs",items:[Z("graph-dfs-recursive"),Z("graph-dfs-iterative"),Z("graph-bfs"),Z("graph-multi-source-bfs"),Z("graph-dijkstra"),Z("graph-bellman-ford"),Z("graph-kahn"),Z("ds-union-find"),Z("ds-union-find-optimized"),Z("graph-kruskal"),Z("graph-prim")]},{id:"backtracking",title:"Backtracking",items:[Z("backtracking"),Z("backtracking-permutations"),Z("backtracking-dedupe"),Z("backtracking-pruning")]},{id:"dynamic-programming",title:"Dynamic Programming",items:[Es("dp-1d-variants"),Z("dp-top-down"),Z("dp-bottom-up"),Z("dp-kadane"),Z("dp-unbounded-knapsack"),Z("dp-01-knapsack"),Z("dp-sequence-1d"),Z("dp-sequence-2d")]},{id:"greedy",title:"Greedy",items:[Z("greedy")]},{id:"trie",title:"Trie",items:[Z("ds-trie")]},{id:"design",title:"Design",items:[Z("ds-lru-cache"),Z("queue-design")]},{id:"bits",title:"Bit Manipulation",items:[Z("bit-tricks"),Z("xor-cancel"),Z("bitmask-subsets")]},{id:"appendix-complexity",title:"Appendix: Big O",items:[Es("bigo-chart"),Es("bigo-operations"),Es("bigo-sorting")]},{id:"appendix-sorting",title:"Appendix: Sorting",items:[Z("sort-merge"),Z("sort-quick"),Z("sort-counting"),Z("sort-bucket")]}],a2=l=>"template"in l?l.template:l.block,i2=(l,d)=>`${l}-${a2(d)}`,r2=t2.map(l=>({title:l.title,links:l.items.map(d=>({href:`#${i2(l.id,d)}`,label:"template"in d?$S(d.template).title:e2[d.block]}))})),s2={E:"Easy",M:"Medium",H:"Hard"},Ft=([l,d,f,c,S,O])=>({n:l,lc:d,name:f,slug:c,difficulty:s2[S],ask:O}),Fa=[{id:"arrays-hashing",name:"Arrays & Hashing",why:"Trade memory for lookups. The first move on most problems.",problems:[[1,217,"Contains Duplicate","contains-duplicate","E","Does any value appear at least twice in the array?"],[2,242,"Valid Anagram","valid-anagram","E","Are two strings made of exactly the same letters?"],[3,1,"Two Sum","two-sum","E","Find the two numbers in an array that add up to a target."],[4,49,"Group Anagrams","group-anagrams","M","Group the strings that are anagrams of each other."],[5,347,"Top K Frequent Elements","top-k-frequent-elements","M","Return the k values that appear most often."],[6,36,"Valid Sudoku","valid-sudoku","M","Is a partly filled 9×9 board free of repeats in every row, column and box?"],[7,238,"Product of Array Except Self","product-of-array-except-self","M","For each index, the product of every other element, without division."],[8,128,"Longest Consecutive Sequence","longest-consecutive-sequence","M","Length of the longest run of consecutive integers, in O(n)."]].map(l=>Ft(l))},{id:"two-pointers",name:"Two Pointers",why:"Turn a nested loop into one pass from both ends.",problems:[[9,125,"Valid Palindrome","valid-palindrome","E","Is the string a palindrome, ignoring case and non-alphanumerics?"],[10,167,"Two Sum II - Input Array Is Sorted","two-sum-ii-input-array-is-sorted","M","Two Sum on a sorted array, using constant extra space."],[11,15,"3Sum","3sum","M","Find all unique triplets that sum to zero."],[12,11,"Container With Most Water","container-with-most-water","M","Pick two lines that, with the x-axis, hold the most water."]].map(l=>Ft(l))},{id:"sliding-window",name:"Sliding Window",why:"Grow right, shrink left, keep the window valid.",problems:[[13,121,"Best Time to Buy and Sell Stock","best-time-to-buy-and-sell-stock","E","Maximum profit from one buy followed by one sell."],[14,3,"Longest Substring Without Repeating Characters","longest-substring-without-repeating-characters","M","Length of the longest substring with no repeated characters."],[15,424,"Longest Repeating Character Replacement","longest-repeating-character-replacement","M","Longest substring that can become one repeated letter with at most k changes."]].map(l=>Ft(l))},{id:"stack",name:"Stack",why:"The most recent unresolved thing is the next one to resolve.",problems:[[16,20,"Valid Parentheses","valid-parentheses","E","Are all brackets closed in the right order?"],[17,155,"Min Stack","min-stack","M","Design a stack that returns its minimum in constant time."],[18,739,"Daily Temperatures","daily-temperatures","M","For each day, how many days until a warmer one?"]].map(l=>Ft(l))},{id:"binary-search",name:"Binary Search",why:"Discard half the space per step, even when the array is rotated.",problems:[[19,704,"Binary Search","binary-search","E","Find a target in a sorted array in O(log n)."],[20,153,"Find Minimum in Rotated Sorted Array","find-minimum-in-rotated-sorted-array","M","Find the smallest value in a sorted array rotated at an unknown point."],[21,33,"Search in Rotated Sorted Array","search-in-rotated-sorted-array","M","Find a target in a rotated sorted array in O(log n)."]].map(l=>Ft(l))},{id:"linked-list",name:"Linked List",why:"Pointer surgery: dummy heads, fast and slow, reversal.",problems:[[22,206,"Reverse Linked List","reverse-linked-list","E","Reverse a singly linked list."],[23,21,"Merge Two Sorted Lists","merge-two-sorted-lists","E","Merge two sorted lists into one sorted list."],[24,143,"Reorder List","reorder-list","M","Reorder L0 → L1 → … → Ln into L0 → Ln → L1 → Ln-1 → …, in place."],[25,19,"Remove Nth Node From End of List","remove-nth-node-from-end-of-list","M","Remove the nth node from the end of a list in one pass."],[26,141,"Linked List Cycle","linked-list-cycle","E","Does a linked list contain a cycle?"],[27,146,"LRU Cache","lru-cache","M","Design a cache that evicts the least recently used key, with O(1) operations."]].map(l=>Ft(l))},{id:"tree-recursion",name:"Tree Recursion",why:"Solve the subtree, then combine at the node.",problems:[[28,226,"Invert Binary Tree","invert-binary-tree","E","Mirror a binary tree left to right."],[29,104,"Maximum Depth of Binary Tree","maximum-depth-of-binary-tree","E","How many levels deep is a binary tree?"],[30,543,"Diameter of Binary Tree","diameter-of-binary-tree","E","Length of the longest path between any two nodes in a tree."],[31,110,"Balanced Binary Tree","balanced-binary-tree","E","Do all nodes have left and right subtree heights that differ by at most one?"],[32,100,"Same Tree","same-tree","E","Are two binary trees identical in shape and values?"],[33,572,"Subtree of Another Tree","subtree-of-another-tree","E","Does one tree appear as a subtree of another?"]].map(l=>Ft(l))},{id:"tree-traversal-bst",name:"Traversal & BST",why:"Pick the traversal that carries the state you need.",problems:[[34,235,"Lowest Common Ancestor of a Binary Search Tree","lowest-common-ancestor-of-a-binary-search-tree","M","Find the lowest common ancestor of two nodes in a binary search tree."],[35,102,"Binary Tree Level Order Traversal","binary-tree-level-order-traversal","M","Return the node values level by level."],[36,199,"Binary Tree Right Side View","binary-tree-right-side-view","M","Which nodes are visible when looking at a tree from the right?"],[37,1448,"Count Good Nodes in Binary Tree","count-good-nodes-in-binary-tree","M","Count the nodes that are no smaller than any ancestor on their path from the root."],[38,98,"Validate Binary Search Tree","validate-binary-search-tree","M","Is a binary tree a valid binary search tree?"],[39,230,"Kth Smallest Element in a BST","kth-smallest-element-in-a-bst","M","Return the kth smallest value in a binary search tree."]].map(l=>Ft(l))},{id:"heap",name:"Heap",why:"Keep only the k best, or always the next best.",problems:[[40,703,"Kth Largest Element in a Stream","kth-largest-element-in-a-stream","E","Return the kth largest value each time a new number arrives."],[41,1046,"Last Stone Weight","last-stone-weight","E","Repeatedly smash the two heaviest stones together; what weight is left?"],[42,215,"Kth Largest Element in an Array","kth-largest-element-in-an-array","M","Return the kth largest element of an unsorted array."]].map(l=>Ft(l))},{id:"graphs",name:"Graphs",why:"Flood fill the grid, clone with a map, order with indegrees.",problems:[[43,200,"Number of Islands","number-of-islands","M","Count the islands in a grid of land and water."],[44,695,"Max Area of Island","max-area-of-island","M","Find the area of the largest island in a grid."],[45,133,"Clone Graph","clone-graph","M","Make a deep copy of a connected undirected graph."],[46,417,"Pacific Atlantic Water Flow","pacific-atlantic-water-flow","M","Which cells can send water to both the Pacific and the Atlantic?"],[47,130,"Surrounded Regions","surrounded-regions","M","Capture every region of O's completely surrounded by X's."],[48,207,"Course Schedule","course-schedule","M","Can all courses be finished, given their prerequisites?"],[49,210,"Course Schedule II","course-schedule-ii","M","Return a valid order to take all courses, if one exists."]].map(l=>Ft(l))}],Ts=Fa.flatMap(l=>l.problems),l2=l=>`https://leetcode.com/problems/${l}/`,ro={total:Ts.length,patterns:Fa.length,easy:Ts.filter(l=>l.difficulty==="Easy").length,medium:Ts.filter(l=>l.difficulty==="Medium").length,hard:Ts.filter(l=>l.difficulty==="Hard").length},o2="_root_d9jt8_1",u2="_h2_d9jt8_25",c2="_h3_d9jt8_35",f2="_lede_d9jt8_45",d2="_origin_d9jt8_52",h2="_srOnly_d9jt8_59",m2="_ext_d9jt8_71",p2="_diff_d9jt8_83",g2="_pips_d9jt8_96",v2="_pip_d9jt8_96",b2="_pipOn_d9jt8_108",y2="_easy_d9jt8_112",w2="_medium_d9jt8_116",_2="_hard_d9jt8_120",x2="_primary_d9jt8_124",S2="_ghost_d9jt8_148",E2="_a_d9jt8_167",T2="_aHead_d9jt8_176",N2="_aStats_d9jt8_181",k2="_aIndex_d9jt8_223",O2="_aSection_d9jt8_249",A2="_aStrip_d9jt8_255",M2="_aCount_d9jt8_280",C2="_aRows_d9jt8_289",L2="_aRow_d9jt8_289",R2="_aNum_d9jt8_312",j2="_aLc_d9jt8_325",z2="_aText_d9jt8_349",D2="_aLink_d9jt8_355",q2="_aMove_d9jt8_366",ie={root:o2,h2:u2,h3:c2,lede:f2,origin:d2,srOnly:h2,ext:m2,diff:p2,pips:g2,pip:v2,pipOn:b2,easy:y2,medium:w2,hard:_2,primary:x2,ghost:S2,a:E2,aHead:T2,aStats:N2,aIndex:k2,aSection:O2,aStrip:A2,aCount:M2,aRows:C2,aRow:L2,aNum:R2,aLc:j2,aText:z2,aLink:D2,aMove:q2},B2="A curated list of LeetCode and data structure/algorithm problems designed around the 80/20 rule, focusing on high-impact topics that deliver 90–95% of the results needed for software engineering coding interviews.",Ei=l=>`pareto-${l}`,H2="Credit to Aman Manazir for coming up with this list.";function U2(){return u.jsx("svg",{className:ie.ext,viewBox:"0 0 12 12","aria-hidden":"true",children:u.jsx("path",{d:"M4.5 2.5h5v5M9.5 2.5 3 9"})})}const G2={Easy:1,Medium:2,Hard:3};function Y2({d:l,label:d=!0}){return u.jsxs("span",{className:Gn(ie.diff,ie[l.toLowerCase()]),children:[u.jsx("span",{className:ie.pips,"aria-hidden":"true",children:[1,2,3].map(f=>u.jsx("span",{className:Gn(ie.pip,f<=G2[l]&&ie.pipOn)},f))}),u.jsx("span",{className:d?ie.diffLabel:ie.srOnly,children:l})]})}const I2="1234567890",V2=Fa.map((l,d)=>({title:l.name,href:`#${Ei(l.id)}`,hint:I2[d]}));function K2({hamburgerButtonRef:l}){const d=B.useRef(null),{isSidebarOpen:f,showSidebar:c,hideSidebar:S}=uf(),{view:O}=mo(),[C,R]=B.useState(()=>!f),q=O==="pareto"?"Pareto Set":"Reference",H=Gn(Ss.sidebar,!f&&Ss.exit,!f&&C&&Ss.hide),z=X=>{X&&f?S():!X&&!f&&O!=="finder"&&c()};B.useEffect(()=>{O==="finder"&&f&&S()},[O,f,S]);const v=Wp({maxWidth:768},void 0,z),N=()=>{v&&f&&S()},U=()=>R(!1),G=()=>{f||R(!0)};return $p([d,l],N),u.jsxs("nav",{ref:d,id:"sidebar-sections","aria-label":`${q} sections`,className:H,onAnimationStart:U,onAnimationEndCapture:G,children:[u.jsx("h2",{className:Ss.heading,children:q}),u.jsx("div",{className:Ss.scrollContainer,children:u.jsx(B0,{entries:O==="pareto"?V2:r2})})]})}function Q2(){const l=B.useRef(null);return u.jsxs("div",{id:"AppBar",children:[u.jsx(Db,{forwardedRef:l}),u.jsx(K2,{hamburgerButtonRef:l})]})}const X2="_main_bsmjw_1",J2="_sidebarHidden_bsmjw_12",Dp={main:X2,sidebarHidden:J2},Z2="_finder_1u8r4_1",P2="_mapMode_1u8r4_15",F2="_log_1u8r4_42",W2="_logHead_1u8r4_51",$2="_logHint_1u8r4_61",n3="_logRows_1u8r4_67",e3="_row_1u8r4_79",t3="_rowNum_1u8r4_93",a3="_rowBack_1u8r4_97",i3="_rowNumDashed_1u8r4_119",r3="_rowText_1u8r4_123",s3="_rowQuestion_1u8r4_130",l3="_rowCue_1u8r4_140",o3="_rowLive_1u8r4_157",u3="_rowReady_1u8r4_167",c3="_rowCurrent_1u8r4_171",f3="_rowResult_1u8r4_172",d3="_rowFault_1u8r4_187",h3="_nextWrap_1u8r4_195",m3="_nextCheck_1u8r4_199",p3="_nextLabel_1u8r4_210",g3="_line_1u8r4_218",v3="_stops_1u8r4_222",b3="_stop_1u8r4_222",y3="_dashedNext_1u8r4_251",w3="_dot_1u8r4_255",_3="_answered_1u8r4_265",x3="_current_1u8r4_269",S3="_reached_1u8r4_270",E3="_end_1u8r4_274",T3="_fault_1u8r4_279",N3="_stopInner_1u8r4_284",k3="_stopButton_1u8r4_285",O3="_cue_1u8r4_303",A3="_card_1u8r4_313",M3="_strip_1u8r4_328",C3="_stripEnd_1u8r4_348",L3="_mapStatus_1u8r4_359",R3="_seg_1u8r4_372",j3="_segButton_1u8r4_381",z3="_segOn_1u8r4_410",D3="_mapFallback_1u8r4_416",q3="_stripTitle_1u8r4_420",B3="_stripValue_1u8r4_430",H3="_timer_1u8r4_436",U3="_cells_1u8r4_443",G3="_cell_1u8r4_443",Y3="_colon_1u8r4_449",I3="_signCell_1u8r4_474",V3="_timerCaption_1u8r4_495",K3="_idle_1u8r4_505",Q3="_ok_1u8r4_509",X3="_warn_1u8r4_513",J3="_over_1u8r4_520",Z3="_body_1u8r4_532",P3="_question_1u8r4_546",F3="_resultName_1u8r4_547",W3="_lead_1u8r4_563",$3="_actions_1u8r4_575",nE="_actionsPair_1u8r4_581",eE="_primary_1u8r4_585",tE="_kbd_1u8r4_618",aE="_options_1u8r4_623",iE="_option_1u8r4_623",rE="_optionCue_1u8r4_669",sE="_footer_1u8r4_692",lE="_plain_1u8r4_704",oE="_fields_1u8r4_744",uE="_field_1u8r4_744",cE="_figure_1u8r4_775",fE="_okNote_1u8r4_783",dE="_overNote_1u8r4_787",hE="_summary_1u8r4_792",mE="_templates_1u8r4_803",pE="_note_1u8r4_812",gE="_commonProblems_1u8r4_817",vE="_commonProblemsLoose_1u8r4_842",bE="_commonProblemsNote_1u8r4_847",yE="_commonProblemsNum_1u8r4_853",wE="_srOnly_1u8r4_859",_E="_turn_1u8r4_1",xE="_cpNum_1u8r4_901",SE="_cpLoose_1u8r4_907",EE="_cpTiles_1u8r4_911",TE="_cpTile_1u8r4_911",NE="_toggleLabel_1u8r4_929",kE="_toggleHidden_1u8r4_936",k={finder:Z2,mapMode:P2,log:F2,logHead:W2,logHint:$2,logRows:n3,row:e3,rowNum:t3,rowBack:a3,rowNumDashed:i3,rowText:r3,rowQuestion:s3,rowCue:l3,rowLive:o3,rowReady:u3,rowCurrent:c3,rowResult:f3,rowFault:d3,nextWrap:h3,nextCheck:m3,nextLabel:p3,line:g3,stops:v3,stop:b3,dashedNext:y3,dot:w3,answered:_3,current:x3,reached:S3,end:E3,fault:T3,stopInner:N3,stopButton:k3,cue:O3,card:A3,strip:M3,stripEnd:C3,mapStatus:L3,seg:R3,segButton:j3,segOn:z3,mapFallback:D3,stripTitle:q3,stripValue:B3,timer:H3,cells:U3,cell:G3,colon:Y3,signCell:I3,timerCaption:V3,idle:K3,ok:Q3,warn:X3,over:J3,body:Z3,question:P3,resultName:F3,lead:W3,actions:$3,actionsPair:nE,primary:eE,kbd:tE,options:aE,option:iE,optionCue:rE,footer:sE,plain:lE,fields:oE,field:uE,figure:cE,okNote:fE,overNote:dE,summary:hE,templates:mE,note:pE,commonProblems:gE,commonProblemsLoose:vE,commonProblemsNote:bE,commonProblemsNum:yE,srOnly:wE,turn:_E,cpNum:xE,cpLoose:SE,cpTiles:EE,cpTile:TE,toggleLabel:NE,toggleHidden:kE},nf=l=>String(l).padStart(2,"0");function OE({run:l}){const{started:d,steps:f,leaf:c,node:S}=l,O=f.length+1,C=d&&!c&&!S;return u.jsxs("nav",{className:k.log,"aria-label":"Your path so far",children:[u.jsxs("header",{className:k.logHead,children:[u.jsxs("p",{className:k.stripTitle,children:["Path log",u.jsxs("span",{className:k.stripValue,children:[f.length," answered"]})]}),u.jsx("p",{className:k.logHint,children:f.length>0?"Click a step to go back to that check.":"Each answer is written here as you go."})]}),u.jsxs("ol",{className:k.logRows,children:[f.map((R,q)=>u.jsx("li",{children:u.jsxs("button",{type:"button",className:k.row,"aria-label":`Back to question ${q+1}: ${R.question} You picked: ${R.option.cue}`,onClick:()=>l.backtrackTo(q),children:[u.jsx("span",{className:k.rowNum,"aria-hidden":"true",children:nf(q+1)}),u.jsxs("span",{className:k.rowText,children:[u.jsx("span",{className:k.rowQuestion,children:R.question}),u.jsx("span",{className:k.rowCue,children:R.option.cue})]}),u.jsx("span",{className:k.rowBack,"aria-hidden":"true",children:"Back"})]})},q)),!d&&u.jsx("li",{children:u.jsxs("div",{className:Gn(k.row,k.rowReady),children:[u.jsx("span",{className:k.rowNum,"aria-hidden":"true",children:"01"}),u.jsxs("span",{className:k.rowText,children:[u.jsx("span",{className:k.rowQuestion,children:"Ready"}),u.jsx("span",{className:k.rowLive,children:Ti.nodes[Ti.rootId].question})]})]})}),d&&S&&u.jsx("li",{"aria-current":"step",children:u.jsxs("div",{className:Gn(k.row,k.rowCurrent),children:[u.jsx("span",{className:k.rowNum,"aria-hidden":"true",children:nf(O)}),u.jsxs("span",{className:k.rowText,children:[u.jsxs("span",{className:k.rowQuestion,children:["Now, check ",O]}),u.jsx("span",{className:k.rowLive,children:S.question})]})]})}),c&&u.jsx("li",{"aria-current":"step",children:u.jsxs("div",{className:Gn(k.row,k.rowResult),children:[u.jsx("span",{className:k.rowNum,"aria-hidden":"true",children:"="}),u.jsxs("span",{className:k.rowText,children:[u.jsxs("span",{className:k.rowQuestion,children:["Result, ",c.pattern]}),u.jsx("span",{className:k.rowLive,children:c.name})]})]})}),C&&u.jsx("li",{"aria-current":"step",children:u.jsxs("div",{className:Gn(k.row,k.rowFault),children:[u.jsx("span",{className:k.rowNum,"aria-hidden":"true",children:"!"}),u.jsxs("span",{className:k.rowText,children:[u.jsx("span",{className:k.rowQuestion,children:"Fault"}),u.jsx("span",{className:k.rowLive,children:"This path leads nowhere"})]})]})}),!c&&!C&&u.jsx("li",{className:k.nextWrap,"aria-hidden":"true",children:u.jsxs("div",{className:k.nextCheck,children:[u.jsx("span",{className:Gn(k.rowNum,k.rowNumDashed),children:nf(O+1)}),u.jsx("span",{className:k.nextLabel,children:"Next check appears here"})]})})]})]})}const AE="_container_15mmp_1",ME="_buttonContainer_15mmp_15",CE="_tabButtonContainer_15mmp_24",LE="_tabButton_15mmp_24",so={container:AE,buttonContainer:ME,tabButtonContainer:CE,tabButton:LE},RE="_code_10mye_1",jE="_line_10mye_14",qp={code:RE,line:jE};var ef,Bp;function zE(){if(Bp)return ef;Bp=1;function l(m){return m instanceof Map?m.clear=m.delete=m.set=function(){throw new Error("map is read-only")}:m instanceof Set&&(m.add=m.clear=m.delete=function(){throw new Error("set is read-only")}),Object.freeze(m),Object.getOwnPropertyNames(m).forEach(L=>{const K=m[L],bn=typeof K;(bn==="object"||bn==="function")&&!Object.isFrozen(K)&&l(K)}),m}class d{constructor(L){L.data===void 0&&(L.data={}),this.data=L.data,this.isMatchIgnored=!1}ignoreMatch(){this.isMatchIgnored=!0}}function f(m){return m.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;")}function c(m,...L){const K=Object.create(null);for(const bn in m)K[bn]=m[bn];return L.forEach(function(bn){for(const te in bn)K[te]=bn[te]}),K}const S="</span>",O=m=>!!m.scope,C=(m,{prefix:L})=>{if(m.startsWith("language:"))return m.replace("language:","language-");if(m.includes(".")){const K=m.split(".");return[`${L}${K.shift()}`,...K.map((bn,te)=>`${bn}${"_".repeat(te+1)}`)].join(" ")}return`${L}${m}`};class R{constructor(L,K){this.buffer="",this.classPrefix=K.classPrefix,L.walk(this)}addText(L){this.buffer+=f(L)}openNode(L){if(!O(L))return;const K=C(L.scope,{prefix:this.classPrefix});this.span(K)}closeNode(L){O(L)&&(this.buffer+=S)}value(){return this.buffer}span(L){this.buffer+=`<span class="${L}">`}}const q=(m={})=>{const L={children:[]};return Object.assign(L,m),L};class H{constructor(){this.rootNode=q(),this.stack=[this.rootNode]}get top(){return this.stack[this.stack.length-1]}get root(){return this.rootNode}add(L){this.top.children.push(L)}openNode(L){const K=q({scope:L});this.add(K),this.stack.push(K)}closeNode(){if(this.stack.length>1)return this.stack.pop()}closeAllNodes(){for(;this.closeNode(););}toJSON(){return JSON.stringify(this.rootNode,null,4)}walk(L){return this.constructor._walk(L,this.rootNode)}static _walk(L,K){return typeof K=="string"?L.addText(K):K.children&&(L.openNode(K),K.children.forEach(bn=>this._walk(L,bn)),L.closeNode(K)),L}static _collapse(L){typeof L!="string"&&L.children&&(L.children.every(K=>typeof K=="string")?L.children=[L.children.join("")]:L.children.forEach(K=>{H._collapse(K)}))}}class z extends H{constructor(L){super(),this.options=L}addText(L){L!==""&&this.add(L)}startScope(L){this.openNode(L)}endScope(){this.closeNode()}__addSublanguage(L,K){const bn=L.root;K&&(bn.scope=`language:${K}`),this.add(bn)}toHTML(){return new R(this,this.options).value()}finalize(){return this.closeAllNodes(),!0}}function v(m){return m?typeof m=="string"?m:m.source:null}function N(m){return X("(?=",m,")")}function U(m){return X("(?:",m,")*")}function G(m){return X("(?:",m,")?")}function X(...m){return m.map(K=>v(K)).join("")}function nn(m){const L=m[m.length-1];return typeof L=="object"&&L.constructor===Object?(m.splice(m.length-1,1),L):{}}function gn(...m){return"("+(nn(m).capture?"":"?:")+m.map(bn=>v(bn)).join("|")+")"}function mn(m){return new RegExp(m.toString()+"|").exec("").length-1}function hn(m,L){const K=m&&m.exec(L);return K&&K.index===0}const Nn=new RegExp(gn(/\[(?:[^\\\]]|\\.)*\]/,/\(\?<(?![=!])[^>]+>/,/\(\?'[^']+'/,/\(\??/,/\\([1-9][0-9]*)/,/\\./));function Yn(m,{joinWith:L}){let K=0;return m.map(bn=>{K+=1;const te=K;let Bn=v(bn),W="";for(;Bn.length>0;){const I=Nn.exec(Bn);if(!I){W+=Bn;break}W+=Bn.substring(0,I.index),Bn=Bn.substring(I.index+I[0].length),I[0][0]==="\\"&&I[1]?W+="\\"+String(Number(I[1])+te):(W+=I[0],(I[0]==="("||/^\(\?[<']/.test(I[0]))&&K++)}return W}).map(bn=>`(${bn})`).join(L)}const qn=/\b\B/,ln="[a-zA-Z]\\w*",vn="[a-zA-Z_]\\w*",kn="\\b\\d+(\\.\\d+)?",_n="(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",Jn="\\b(0b[01]+)",oe="!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",Ie=(m={})=>{const L=/^#![ ]*\//;return m.binary&&(m.begin=X(L,/.*\b/,m.binary,/\b.*/)),c({scope:"meta",begin:L,end:/$/,relevance:0,"on:begin":(K,bn)=>{K.index!==0&&bn.ignoreMatch()}},m)},Ne={begin:"\\\\[\\s\\S]",relevance:0},ue={scope:"string",begin:"'",end:"'",illegal:"\\n",contains:[Ne]},Y={scope:"string",begin:'"',end:'"',illegal:"\\n",contains:[Ne]},un={begin:/\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/},P=function(m,L,K={}){const bn=c({scope:"comment",begin:m,end:L,contains:[]},K);bn.contains.push({scope:"doctag",begin:"[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",end:/(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,excludeBegin:!0,relevance:0});const te=gn("I","a","is","so","us","to","at","if","in","it","on",/[A-Za-z]+['](d|ve|re|ll|t|s|n)/,/[A-Za-z]+[-][a-z]+/,/[A-Za-z][a-z]{2,}/);return bn.contains.push({begin:X(/[ ]+/,"(",te,/[.]?[:]?([.][ ]|[ ])/,"){3}")}),bn},Mn=P("//","$"),xn=P("/\\*","\\*/"),le=P("#","$"),ge={scope:"number",begin:kn,relevance:0},lt={scope:"number",begin:_n,relevance:0},g={scope:"number",begin:Jn,relevance:0},j={scope:"regexp",begin:/\/(?=[^/\n]*\/)/,end:/\/[gimuy]*/,contains:[Ne,{begin:/\[/,end:/\]/,relevance:0,contains:[Ne]}]},sn={scope:"title",begin:ln,relevance:0},F={scope:"title",begin:vn,relevance:0},cn={begin:"\\.\\s*"+vn,relevance:0};var On=Object.freeze({__proto__:null,APOS_STRING_MODE:ue,BACKSLASH_ESCAPE:Ne,BINARY_NUMBER_MODE:g,BINARY_NUMBER_RE:Jn,COMMENT:P,C_BLOCK_COMMENT_MODE:xn,C_LINE_COMMENT_MODE:Mn,C_NUMBER_MODE:lt,C_NUMBER_RE:_n,END_SAME_AS_BEGIN:function(m){return Object.assign(m,{"on:begin":(L,K)=>{K.data._beginMatch=L[1]},"on:end":(L,K)=>{K.data._beginMatch!==L[1]&&K.ignoreMatch()}})},HASH_COMMENT_MODE:le,IDENT_RE:ln,MATCH_NOTHING_RE:qn,METHOD_GUARD:cn,NUMBER_MODE:ge,NUMBER_RE:kn,PHRASAL_WORDS_MODE:un,QUOTE_STRING_MODE:Y,REGEXP_MODE:j,RE_STARTERS_RE:oe,SHEBANG:Ie,TITLE_MODE:sn,UNDERSCORE_IDENT_RE:vn,UNDERSCORE_TITLE_MODE:F});function en(m,L){m.input[m.index-1]==="."&&L.ignoreMatch()}function fn(m,L){m.className!==void 0&&(m.scope=m.className,delete m.className)}function Fe(m,L){L&&m.beginKeywords&&(m.begin="\\b("+m.beginKeywords.split(" ").join("|")+")(?!\\.)(?=\\b|\\s)",m.__beforeBegin=en,m.keywords=m.keywords||m.beginKeywords,delete m.beginKeywords,m.relevance===void 0&&(m.relevance=0))}function $a(m,L){Array.isArray(m.illegal)&&(m.illegal=gn(...m.illegal))}function va(m,L){if(m.match){if(m.begin||m.end)throw new Error("begin & end are not supported with match");m.begin=m.match,delete m.match}}function gt(m,L){m.relevance===void 0&&(m.relevance=1)}const ke=(m,L)=>{if(!m.beforeMatch)return;if(m.starts)throw new Error("beforeMatch cannot be used with starts");const K=Object.assign({},m);Object.keys(m).forEach(bn=>{delete m[bn]}),m.keywords=K.keywords,m.begin=X(K.beforeMatch,N(K.begin)),m.starts={relevance:0,contains:[Object.assign(K,{endsParent:!0})]},m.relevance=0,delete K.beforeMatch},$n=["of","and","for","in","not","or","if","then","parent","list","value"],vt="keyword";function ba(m,L,K=vt){const bn=Object.create(null);return typeof m=="string"?te(K,m.split(" ")):Array.isArray(m)?te(K,m):Object.keys(m).forEach(function(Bn){Object.assign(bn,ba(m[Bn],L,Bn))}),bn;function te(Bn,W){L&&(W=W.map(I=>I.toLowerCase())),W.forEach(function(I){const pn=I.split("|");bn[pn[0]]=[Bn,qt(pn[0],pn[1])]})}}function qt(m,L){return L?Number(L):Ni(m)?0:1}function Ni(m){return $n.includes(m.toLowerCase())}const ni={},We=m=>{console.error(m)},ki=(m,...L)=>{console.log(`WARN: ${m}`,...L)},Ot=(m,L)=>{ni[`${m}/${L}`]||(console.log(`Deprecated as of ${m}. ${L}`),ni[`${m}/${L}`]=!0)},ya=new Error;function xr(m,L,{key:K}){let bn=0;const te=m[K],Bn={},W={};for(let I=1;I<=L.length;I++)W[I+bn]=te[I],Bn[I+bn]=!0,bn+=mn(L[I-1]);m[K]=W,m[K]._emit=Bn,m[K]._multi=!0}function Bt(m){if(Array.isArray(m.begin)){if(m.skip||m.excludeBegin||m.returnBegin)throw We("skip, excludeBegin, returnBegin not compatible with beginScope: {}"),ya;if(typeof m.beginScope!="object"||m.beginScope===null)throw We("beginScope must be object"),ya;xr(m,m.begin,{key:"beginScope"}),m.begin=Yn(m.begin,{joinWith:""})}}function Sr(m){if(Array.isArray(m.end)){if(m.skip||m.excludeEnd||m.returnEnd)throw We("skip, excludeEnd, returnEnd not compatible with endScope: {}"),ya;if(typeof m.endScope!="object"||m.endScope===null)throw We("endScope must be object"),ya;xr(m,m.end,{key:"endScope"}),m.end=Yn(m.end,{joinWith:""})}}function Er(m){m.scope&&typeof m.scope=="object"&&m.scope!==null&&(m.beginScope=m.scope,delete m.scope)}function go(m){Er(m),typeof m.beginScope=="string"&&(m.beginScope={_wrap:m.beginScope}),typeof m.endScope=="string"&&(m.endScope={_wrap:m.endScope}),Bt(m),Sr(m)}function Os(m){function L(W,I){return new RegExp(v(W),"m"+(m.case_insensitive?"i":"")+(m.unicodeRegex?"u":"")+(I?"g":""))}class K{constructor(){this.matchIndexes={},this.regexes=[],this.matchAt=1,this.position=0}addRule(I,pn){pn.position=this.position++,this.matchIndexes[this.matchAt]=pn,this.regexes.push([pn,I]),this.matchAt+=mn(I)+1}compile(){this.regexes.length===0&&(this.exec=()=>null);const I=this.regexes.map(pn=>pn[1]);this.matcherRe=L(Yn(I,{joinWith:"|"}),!0),this.lastIndex=0}exec(I){this.matcherRe.lastIndex=this.lastIndex;const pn=this.matcherRe.exec(I);if(!pn)return null;const ye=pn.findIndex((Ht,wa)=>wa>0&&Ht!==void 0),he=this.matchIndexes[ye];return pn.splice(0,ye),Object.assign(pn,he)}}class bn{constructor(){this.rules=[],this.multiRegexes=[],this.count=0,this.lastIndex=0,this.regexIndex=0}getMatcher(I){if(this.multiRegexes[I])return this.multiRegexes[I];const pn=new K;return this.rules.slice(I).forEach(([ye,he])=>pn.addRule(ye,he)),pn.compile(),this.multiRegexes[I]=pn,pn}resumingScanAtSamePosition(){return this.regexIndex!==0}considerAll(){this.regexIndex=0}addRule(I,pn){this.rules.push([I,pn]),pn.type==="begin"&&this.count++}exec(I){const pn=this.getMatcher(this.regexIndex);pn.lastIndex=this.lastIndex;let ye=pn.exec(I);if(this.resumingScanAtSamePosition()&&!(ye&&ye.index===this.lastIndex)){const he=this.getMatcher(0);he.lastIndex=this.lastIndex+1,ye=he.exec(I)}return ye&&(this.regexIndex+=ye.position+1,this.regexIndex===this.count&&this.considerAll()),ye}}function te(W){const I=new bn;return W.contains.forEach(pn=>I.addRule(pn.begin,{rule:pn,type:"begin"})),W.terminatorEnd&&I.addRule(W.terminatorEnd,{type:"end"}),W.illegal&&I.addRule(W.illegal,{type:"illegal"}),I}function Bn(W,I){const pn=W;if(W.isCompiled)return pn;[fn,va,go,ke].forEach(he=>he(W,I)),m.compilerExtensions.forEach(he=>he(W,I)),W.__beforeBegin=null,[Fe,$a,gt].forEach(he=>he(W,I)),W.isCompiled=!0;let ye=null;return typeof W.keywords=="object"&&W.keywords.$pattern&&(W.keywords=Object.assign({},W.keywords),ye=W.keywords.$pattern,delete W.keywords.$pattern),ye=ye||/\w+/,W.keywords&&(W.keywords=ba(W.keywords,m.case_insensitive)),pn.keywordPatternRe=L(ye,!0),I&&(W.begin||(W.begin=/\B|\b/),pn.beginRe=L(pn.begin),!W.end&&!W.endsWithParent&&(W.end=/\B|\b/),W.end&&(pn.endRe=L(pn.end)),pn.terminatorEnd=v(pn.end)||"",W.endsWithParent&&I.terminatorEnd&&(pn.terminatorEnd+=(W.end?"|":"")+I.terminatorEnd)),W.illegal&&(pn.illegalRe=L(W.illegal)),W.contains||(W.contains=[]),W.contains=[].concat(...W.contains.map(function(he){return Tr(he==="self"?W:he)})),W.contains.forEach(function(he){Bn(he,pn)}),W.starts&&Bn(W.starts,I),pn.matcher=te(pn),pn}if(m.compilerExtensions||(m.compilerExtensions=[]),m.contains&&m.contains.includes("self"))throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");return m.classNameAliases=c(m.classNameAliases||{}),Bn(m)}function Oi(m){return m?m.endsWithParent||Oi(m.starts):!1}function Tr(m){return m.variants&&!m.cachedVariants&&(m.cachedVariants=m.variants.map(function(L){return c(m,{variants:null},L)})),m.cachedVariants?m.cachedVariants:Oi(m)?c(m,{starts:m.starts?c(m.starts):null}):Object.isFrozen(m)?c(m):m}var Nr="11.12.0";class vo extends Error{constructor(L,K){super(L),this.name="HTMLInjectionError",this.html=K}}const kr=f,Ve=c,As=Symbol("nomatch"),Ms=7,Or=function(m){const L=Object.create(null),K=Object.create(null),bn=[];let te=!0;const Bn="Could not find the language '{}', did you forget to load/include a language module?",W={disableAutodetect:!0,name:"Plain text",contains:[]};let I={ignoreUnescapedHTML:!1,throwUnescapedHTML:!1,noHighlightRe:/^(no-?highlight)$/i,languageDetectRe:/\blang(?:uage)?-([\w-]+)\b/i,classPrefix:"hljs-",cssSelector:"pre code",languages:null,__emitter:z};function pn(D){return I.noHighlightRe.test(D)}function ye(D){let an=D.className+" ";an+=D.parentNode?D.parentNode.className:"";const Cn=I.languageDetectRe.exec(an);if(Cn){const ne=Mt(Cn[1]);return ne||(ki(Bn.replace("{}",Cn[1])),ki("Falling back to no-highlight mode for this block.",D)),ne?Cn[1]:"no-highlight"}return an.split(/\s+/).find(ne=>pn(ne)||Mt(ne))}function he(D,an,Cn){let ne="",ve="";typeof an=="object"?(ne=D,Cn=an.ignoreIllegals,ve=an.language):(Ot("10.7.0","highlight(lang, code, ...args) has been deprecated."),Ot("10.7.0",`Please use highlight(code, options) instead.
https://github.com/highlightjs/highlight.js/issues/2277`),ve=D,ne=an),Cn===void 0&&(Cn=!0);const nt={code:ne,language:ve};$e("before:highlight",nt);const et=nt.result?nt.result:Ht(nt.language,nt.code,Cn);return et.code=nt.code,$e("after:highlight",et),et}function Ht(D,an,Cn,ne){const ve=Object.create(null);function nt(Q,rn){return Q.keywords[rn]}function et(){if(!wn.keywords){_e.addText(In);return}let Q=0;wn.keywordPatternRe.lastIndex=0;let rn=wn.keywordPatternRe.exec(In),Sn="";for(;rn;){Sn+=In.substring(Q,rn.index);const Vn=yt.case_insensitive?rn[0].toLowerCase():rn[0],Zn=nt(wn,Vn);if(Zn){const[ot,Hs]=Zn;if(_e.addText(Sn),Sn="",ve[Vn]=(ve[Vn]||0)+1,ve[Vn]<=Ms&&(aa+=Hs),ot.startsWith("_"))Sn+=rn[0];else{const Lr=yt.classNameAliases[ot]||ot;Ce(rn[0],Lr)}}else Sn+=rn[0];Q=wn.keywordPatternRe.lastIndex,rn=wn.keywordPatternRe.exec(In)}Sn+=In.substring(Q),_e.addText(Sn)}function $t(){if(In==="")return;let Q=null;if(typeof wn.subLanguage=="string"){if(!L[wn.subLanguage]){_e.addText(In);return}Q=Ht(wn.subLanguage,In,!0,Hn[wn.subLanguage]),Hn[wn.subLanguage]=Q._top}else Q=_a(In,wn.subLanguage.length?wn.subLanguage:null);wn.relevance>0&&(aa+=Q.relevance),_e.__addSublanguage(Q._emitter,Q.language)}function Me(){wn.subLanguage!=null?$t():et(),In=""}function Ce(Q,rn){Q!==""&&(_e.startScope(rn),_e.addText(Q),_e.endScope())}function na(Q,rn){let Sn=1;const Vn=rn.length-1;for(;Sn<=Vn;){if(!Q._emit[Sn]){Sn++;continue}const Zn=yt.classNameAliases[Q[Sn]]||Q[Sn],ot=rn[Sn];Zn?Ce(ot,Zn):(In=ot,et(),In=""),Sn++}}function Ea(Q,rn){return Q.scope&&typeof Q.scope=="string"&&_e.openNode(yt.classNameAliases[Q.scope]||Q.scope),Q.beginScope&&(Q.beginScope._wrap?(Ce(In,yt.classNameAliases[Q.beginScope._wrap]||Q.beginScope._wrap),In=""):Q.beginScope._multi&&(na(Q.beginScope,rn),In="")),wn=Object.create(Q,{parent:{value:wn}}),wn}function ea(Q,rn,Sn){let Vn=hn(Q.endRe,Sn);if(Vn){if(Q["on:end"]){const Zn=new d(Q);Q["on:end"](rn,Zn),Zn.isMatchIgnored&&(Vn=!1)}if(Vn){for(;Q.endsParent&&Q.parent;)Q=Q.parent;return Q}}if(Q.endsWithParent)return ea(Q.parent,rn,Sn)}function we(Q){return wn.matcher.regexIndex===0?(In+=Q[0],1):(Ci=!0,0)}function zs(Q){const rn=Q[0],Sn=Q.rule,Vn=new d(Sn),Zn=[Sn.__beforeBegin,Sn["on:begin"]];for(const ot of Zn)if(ot&&(ot(Q,Vn),Vn.isMatchIgnored))return we(rn);return Sn.skip?In+=rn:(Sn.excludeBegin&&(In+=rn),Me(),!Sn.returnBegin&&!Sn.excludeBegin&&(In=rn)),Ea(Sn,Q),Sn.returnBegin?0:rn.length}function Ds(Q){const rn=Q[0],Sn=an.substring(Q.index),Vn=ea(wn,Q,Sn);if(!Vn)return As;const Zn=wn;wn.endScope&&wn.endScope._wrap?(Me(),Ce(rn,wn.endScope._wrap)):wn.endScope&&wn.endScope._multi?(Me(),na(wn.endScope,Q)):Zn.skip?In+=rn:(Zn.returnEnd||Zn.excludeEnd||(In+=rn),Me(),Zn.excludeEnd&&(In=rn));do wn.scope&&_e.closeNode(),!wn.skip&&!wn.subLanguage&&(aa+=wn.relevance),wn=wn.parent;while(wn!==Vn.parent);return Vn.starts&&Ea(Vn.starts,Q),Zn.returnEnd?0:rn.length}function qs(){const Q=[];for(let rn=wn;rn!==yt;rn=rn.parent)rn.scope&&Q.unshift(rn.scope);Q.forEach(rn=>_e.openNode(rn))}let bt={};function ta(Q,rn){const Sn=rn&&rn[0];if(In+=Q,Sn==null)return Me(),0;if(bt.type==="begin"&&rn.type==="end"&&bt.index===rn.index&&Sn===""){if(In+=an.slice(rn.index,rn.index+1),!te){const Vn=new Error(`0 width match regex (${D})`);throw Vn.languageName=D,Vn.badRule=bt.rule,Vn}return 1}if(bt=rn,rn.type==="begin")return zs(rn);if(rn.type==="illegal"&&!Cn){const Vn=new Error('Illegal lexeme "'+Sn+'" for mode "'+(wn.scope||"<unnamed>")+'"');throw Vn.mode=wn,Vn}else if(rn.type==="end"){const Vn=Ds(rn);if(Vn!==As)return Vn}if(rn.type==="illegal"&&Sn==="")return rn.index===an.length||(In+=`
`),1;if(De>1e5&&De>rn.index*3)throw new Error("potential infinite loop, way more iterations than matches");return In+=Sn,Sn.length}const yt=Mt(D);if(!yt)throw We(Bn.replace("{}",D)),new Error('Unknown language: "'+D+'"');const Bs=Os(yt);let Mi="",wn=ne||Bs;const Hn={},_e=new I.__emitter(I);qs();let In="",aa=0,ze=0,De=0,Ci=!1;try{if(yt.__emitTokens)yt.__emitTokens(an,_e);else{for(wn.matcher.considerAll();;){De++,Ci?Ci=!1:wn.matcher.considerAll(),wn.matcher.lastIndex=ze;const Q=wn.matcher.exec(an);if(!Q)break;const rn=an.substring(ze,Q.index),Sn=ta(rn,Q);ze=Q.index+Sn}ta(an.substring(ze))}return _e.finalize(),Mi=_e.toHTML(),{language:D,value:Mi,relevance:aa,illegal:!1,_emitter:_e,_top:wn}}catch(Q){if(Q.message&&Q.message.includes("Illegal"))return{language:D,value:kr(an),illegal:!0,relevance:0,_illegalBy:{message:Q.message,index:ze,context:an.slice(ze-100,ze+100),mode:Q.mode,resultSoFar:Mi},_emitter:_e};if(te)return{language:D,value:kr(an),illegal:!1,relevance:0,errorRaised:Q,_emitter:_e,_top:wn};throw Q}}function wa(D){const an={value:kr(D),illegal:!1,relevance:0,_top:W,_emitter:new I.__emitter(I)};return an._emitter.addText(D),an}function _a(D,an){an=an||I.languages||Object.keys(L);const Cn=wa(D),ne=an.filter(Mt).filter(Ai).map(Me=>Ht(Me,D,!1));ne.unshift(Cn);const ve=ne.sort((Me,Ce)=>{if(Me.relevance!==Ce.relevance)return Ce.relevance-Me.relevance;if(Me.language&&Ce.language){if(Mt(Me.language).supersetOf===Ce.language)return 1;if(Mt(Ce.language).supersetOf===Me.language)return-1}return 0}),[nt,et]=ve,$t=nt;return $t.secondBest=et,$t}function Wt(D,an,Cn){const ne=an&&K[an]||Cn;D.classList.add("hljs"),D.classList.add(`language-${ne}`)}function xa(D){let an=null;const Cn=ye(D);if(pn(Cn))return;if($e("before:highlightElement",{el:D,language:Cn}),D.dataset.highlighted){console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.",D);return}if(D.children.length>0&&(I.ignoreUnescapedHTML||(console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."),console.warn("https://github.com/highlightjs/highlight.js/wiki/security"),console.warn("The element with unescaped HTML:"),console.warn(D)),I.throwUnescapedHTML))throw new vo("One of your code blocks includes unescaped HTML.",D.innerHTML);an=D;const ne=an.textContent,ve=Cn?he(ne,{language:Cn,ignoreIllegals:!0}):_a(ne);D.innerHTML=ve.value,D.dataset.highlighted="yes",Wt(D,Cn,ve.language),D.result={language:ve.language,re:ve.relevance,relevance:ve.relevance},ve.secondBest&&(D.secondBest={language:ve.secondBest.language,relevance:ve.secondBest.relevance}),$e("after:highlightElement",{el:D,result:ve,text:ne})}function ei(D){I=Ve(I,D)}const Cs=()=>{Sa(),Ot("10.6.0","initHighlighting() deprecated.  Use highlightAll() now.")};function bo(){Sa(),Ot("10.6.0","initHighlightingOnLoad() deprecated.  Use highlightAll() now.")}let Ar=!1;function Sa(){function D(){Sa()}if(document.readyState==="loading"){Ar||window.addEventListener("DOMContentLoaded",D,!1),Ar=!0;return}document.querySelectorAll(I.cssSelector).forEach(xa)}function ti(D,an){let Cn=null;try{Cn=an(m)}catch(ne){if(We("Language definition for '{}' could not be registered.".replace("{}",D)),te)We(ne);else throw ne;Cn=W}Cn.name||(Cn.name=D),L[D]=Cn,Cn.rawDefinition=an.bind(null,m),Cn.aliases&&Mr(Cn.aliases,{languageName:D})}function yo(D){delete L[D];for(const an of Object.keys(K))K[an]===D&&delete K[an]}function Ls(){return Object.keys(L)}function Mt(D){return D=(D||"").toLowerCase(),L[D]||L[K[D]]}function Mr(D,{languageName:an}){typeof D=="string"&&(D=[D]),D.forEach(Cn=>{K[Cn.toLowerCase()]=an})}function Ai(D){const an=Mt(D);return an&&!an.disableAutodetect}function Cr(D){D["before:highlightBlock"]&&!D["before:highlightElement"]&&(D["before:highlightElement"]=an=>{D["before:highlightBlock"](Object.assign({block:an.el},an))}),D["after:highlightBlock"]&&!D["after:highlightElement"]&&(D["after:highlightElement"]=an=>{D["after:highlightBlock"](Object.assign({block:an.el},an))})}function Rs(D){Cr(D),bn.push(D)}function js(D){const an=bn.indexOf(D);an!==-1&&bn.splice(an,1)}function $e(D,an){const Cn=D;bn.forEach(function(ne){ne[Cn]&&ne[Cn](an)})}function Oe(D){return Ot("10.7.0","highlightBlock will be removed entirely in v12.0"),Ot("10.7.0","Please use highlightElement now."),xa(D)}Object.assign(m,{highlight:he,highlightAuto:_a,highlightAll:Sa,highlightElement:xa,highlightBlock:Oe,configure:ei,initHighlighting:Cs,initHighlightingOnLoad:bo,registerLanguage:ti,unregisterLanguage:yo,listLanguages:Ls,getLanguage:Mt,registerAliases:Mr,autoDetection:Ai,inherit:Ve,addPlugin:Rs,removePlugin:js}),m.debugMode=function(){te=!1},m.safeMode=function(){te=!0},m.versionString=Nr,m.regex={concat:X,lookahead:N,either:gn,optional:G,anyNumberOfTimes:U};for(const D in On)typeof On[D]=="object"&&l(On[D]);return Object.assign(m,On),m},At=Or({});return At.newInstance=()=>Or({}),ef=At,At.HighlightJS=At,At.default=At,ef}var DE=zE();const ks=_r(DE),Hp="[A-Za-z$_][0-9A-Za-z$_]*",qE=["as","in","of","if","for","while","finally","var","new","function","do","return","void","else","break","catch","instanceof","with","throw","case","default","try","switch","continue","typeof","delete","let","yield","const","class","debugger","async","await","static","import","from","export","extends","using"],BE=["true","false","null","undefined","NaN","Infinity"],eg=["Object","Function","Boolean","Symbol","Math","Date","Number","BigInt","String","RegExp","Array","Float32Array","Float64Array","Int8Array","Uint8Array","Uint8ClampedArray","Int16Array","Int32Array","Uint16Array","Uint32Array","BigInt64Array","BigUint64Array","Set","Map","WeakSet","WeakMap","ArrayBuffer","SharedArrayBuffer","Atomics","DataView","JSON","Promise","Generator","GeneratorFunction","AsyncFunction","Reflect","Proxy","Intl","WebAssembly"],tg=["Error","EvalError","InternalError","RangeError","ReferenceError","SyntaxError","TypeError","URIError"],ag=["setInterval","setTimeout","clearInterval","clearTimeout","require","exports","eval","isFinite","isNaN","parseFloat","parseInt","decodeURI","decodeURIComponent","encodeURI","encodeURIComponent","escape","unescape"],HE=["arguments","this","super","console","window","document","localStorage","sessionStorage","module","self","global"],UE=[].concat(ag,eg,tg);function GE(l){const d=l.regex,f=(P,{after:Mn})=>{const xn="</"+P[0].slice(1);return P.input.indexOf(xn,Mn)!==-1},c=Hp,S={begin:"<>",end:"</>"},O=/<[A-Za-z0-9\\._:-]+\s*\/>/,C={begin:/<[A-Za-z0-9\\._:-]+/,end:/\/[A-Za-z0-9\\._:-]+>|\/>/,isTrulyOpeningTag:(P,Mn)=>{const xn=P[0].length+P.index,le=P.input[xn];if(le==="<"||le===","){Mn.ignoreMatch();return}le===">"&&(f(P,{after:xn})||Mn.ignoreMatch());let ge;const lt=P.input.substring(xn);if(ge=lt.match(/^\s*=/)){Mn.ignoreMatch();return}if((ge=lt.match(/^\s+extends\s+/))&&ge.index===0){Mn.ignoreMatch();return}}},R={$pattern:Hp,keyword:qE,literal:BE,built_in:UE,"variable.language":HE},q="[0-9](_?[0-9])*",H=`\\.(${q})`,z="0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",v={className:"number",variants:[{begin:`(\\b(${z})((${H})|\\.)?|(${H}))[eE][+-]?(${q})\\b`},{begin:`\\b(${z})\\b((${H})\\b|\\.)?|(${H})\\b`},{begin:"\\b(0|[1-9](_?[0-9])*)n\\b"},{begin:"\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"},{begin:"\\b0[bB][0-1](_?[0-1])*n?\\b"},{begin:"\\b0[oO][0-7](_?[0-7])*n?\\b"},{begin:"\\b0[0-7]+n?\\b"}],relevance:0},N={className:"subst",begin:"\\$\\{",end:"\\}",keywords:R,contains:[]},U={begin:".?html`",end:"",starts:{end:"`",returnEnd:!1,contains:[l.BACKSLASH_ESCAPE,N],subLanguage:"xml"}},G={begin:".?css`",end:"",starts:{end:"`",returnEnd:!1,contains:[l.BACKSLASH_ESCAPE,N],subLanguage:"css"}},X={begin:".?gql`",end:"",starts:{end:"`",returnEnd:!1,contains:[l.BACKSLASH_ESCAPE,N],subLanguage:"graphql"}},nn={className:"string",begin:"`",end:"`",contains:[l.BACKSLASH_ESCAPE,N]},mn={className:"comment",variants:[l.COMMENT(/\/\*\*(?!\/)/,"\\*/",{relevance:0,contains:[{begin:"(?=@[A-Za-z]+)",relevance:0,contains:[{className:"doctag",begin:"@[A-Za-z]+"},{className:"type",begin:"\\{",end:"\\}",excludeEnd:!0,excludeBegin:!0,relevance:0},{className:"variable",begin:c+"(?=\\s*(-)|$)",endsParent:!0,relevance:0},{begin:/(?=[^\n])\s/,relevance:0}]}]}),l.C_BLOCK_COMMENT_MODE,l.C_LINE_COMMENT_MODE]},hn=[l.APOS_STRING_MODE,l.QUOTE_STRING_MODE,U,G,X,nn,{match:/\$\d+/},v];N.contains=hn.concat({begin:/\{/,end:/\}/,keywords:R,contains:["self"].concat(hn)});const Nn=[].concat(mn,N.contains),Yn=Nn.concat([{begin:/(\s*)\(/,end:/\)/,keywords:R,contains:["self"].concat(Nn)}]),qn={className:"params",begin:/(\s*)\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:R,contains:Yn},ln={variants:[{match:[/class/,/\s+/,c,/\s+/,/extends/,/\s+/,d.concat(c,"(",d.concat(/\./,c),")*")],scope:{1:"keyword",3:"title.class",5:"keyword",7:"title.class.inherited"}},{match:[/class/,/\s+/,c],scope:{1:"keyword",3:"title.class"}}]},vn={relevance:0,match:d.either(/\bJSON/,/\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/,/\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/,/\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),className:"title.class",keywords:{_:[...eg,...tg]}},kn={label:"use_strict",className:"meta",relevance:10,begin:/^\s*['"]use (strict|asm)['"]/},_n={variants:[{match:[/function/,/\s+/,c,/(?=\s*\()/]},{match:[/function/,/\s*(?=\()/]}],className:{1:"keyword",3:"title.function"},label:"func.def",contains:[qn],illegal:/%/},Jn={relevance:0,match:/\b[A-Z][A-Z_0-9]+\b/,className:"variable.constant"};function oe(P){return d.concat("(?!",P.join("|"),")")}const Ie={match:d.concat(/\b/,oe([...ag,"super","import","await"].map(P=>`${P}\\s*\\(`)),c,d.lookahead(/\s*\(/)),className:"title.function",relevance:0},Ne={begin:d.concat(/\./,d.lookahead(d.concat(c,/(?![0-9A-Za-z$_(])/))),end:c,excludeBegin:!0,keywords:"prototype",className:"property",relevance:0},ue={match:[/get|set/,/\s+/,c,/(?=\()/],className:{1:"keyword",3:"title.function"},contains:[{begin:/\(\)/},qn]},Y="(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|"+l.UNDERSCORE_IDENT_RE+")\\s*=>",un={match:[/const|var|let/,/\s+/,c,/\s*/,/=\s*/,/(async\s*)?/,d.lookahead(Y)],keywords:"async",className:{1:"keyword",3:"title.function"},contains:[qn]};return{name:"JavaScript",aliases:["js","jsx","mjs","cjs"],keywords:R,exports:{PARAMS_CONTAINS:Yn,CLASS_REFERENCE:vn},illegal:/#(?![$_A-Za-z])/,contains:[l.SHEBANG({label:"shebang",binary:"node",relevance:5}),kn,l.APOS_STRING_MODE,l.QUOTE_STRING_MODE,U,G,X,nn,mn,{match:/\$\d+/},v,vn,{scope:"attr",match:c+d.lookahead(":"),relevance:0},un,{begin:"("+l.RE_STARTERS_RE+"|\\b(case|return|throw)\\b)\\s*",keywords:"return throw case",relevance:0,contains:[mn,l.REGEXP_MODE,{className:"function",begin:Y,returnBegin:!0,end:"\\s*=>",contains:[{className:"params",variants:[{begin:l.UNDERSCORE_IDENT_RE,relevance:0},{className:null,begin:/\(\s*\)/,skip:!0},{begin:/(\s*)\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:R,contains:Yn}]}]},{begin:/,/,relevance:0},{match:/\s+/,relevance:0},{variants:[{begin:S.begin,end:S.end},{match:O},{begin:C.begin,"on:begin":C.isTrulyOpeningTag,end:C.end}],subLanguage:"xml",contains:[{begin:C.begin,end:C.end,skip:!0,contains:["self"]}]}]},_n,{beginKeywords:"while if switch catch for"},{begin:"\\b(?!function)"+l.UNDERSCORE_IDENT_RE+"\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",returnBegin:!0,label:"func.def",contains:[qn,l.inherit(l.TITLE_MODE,{begin:c,className:"title.function"})]},{match:/\.\.\./,relevance:0},Ne,{match:"\\$"+c,relevance:0},{match:[/\bconstructor(?=\s*\()/],className:{1:"title.function"},contains:[qn]},Ie,Jn,ln,ue,{match:/\$[(.]/}]}}var br="[0-9](_*[0-9])*",lo=`\\.(${br})`,oo="[0-9a-fA-F](_*[0-9a-fA-F])*",Up={className:"number",variants:[{begin:`(\\b(${br})((${lo})|\\.)?|(${lo}))[eE][+-]?(${br})[fFdD]?\\b`},{begin:`\\b(${br})((${lo})[fFdD]?\\b|\\.([fFdD]\\b)?)`},{begin:`(${lo})[fFdD]?\\b`},{begin:`\\b(${br})[fFdD]\\b`},{begin:`\\b0[xX]((${oo})\\.?|(${oo})?\\.(${oo}))[pP][+-]?(${br})[fFdD]?\\b`},{begin:"\\b(0|[1-9](_*[0-9])*)[lL]?\\b"},{begin:`\\b0[xX](${oo})[lL]?\\b`},{begin:"\\b0(_*[0-7])*[lL]?\\b"},{begin:"\\b0[bB][01](_*[01])*[lL]?\\b"}],relevance:0};function ig(l,d,f){return f===-1?"":l.replace(d,c=>ig(l,d,f-1))}function YE(l){const d=l.regex,f="[À-ʸa-zA-Z_$][À-ʸa-zA-Z_$0-9]*",c="(?:(?:\\s*\\[\\s*])+)?",S=f+"<@@@>"+c,C="(?:"+("\\?(?:\\s+(?:extends|super)\\s+"+S+")?")+"|"+S+")",R=ig("(?:\\s*<\\s*"+C+"(?:\\s*,\\s*"+C+")*\\s*>)?",/<@@@>/g,2),N={keyword:["synchronized","abstract","private","var","static","if","const ","for","while","strictfp","finally","protected","import","native","final","void","enum","else","break","transient","catch","instanceof","volatile","case","assert","package","default","public","try","switch","continue","throws","protected","public","private","module","requires","exports","do","sealed","yield","permits","goto","when"],literal:["false","true","null"],type:["char","boolean","long","float","int","byte","short","double"],built_in:["super","this"]},U={className:"meta",begin:"@"+f,contains:[{begin:/\(/,end:/\)/,contains:["self"]}]},G={className:"params",begin:/\(/,end:/\)/,keywords:N,relevance:0,contains:[l.C_BLOCK_COMMENT_MODE],endsParent:!0};return{name:"Java",aliases:["jsp"],keywords:N,illegal:/<\/|#/,contains:[l.COMMENT("/\\*\\*","\\*/",{relevance:0,contains:[{begin:/\w+@/,relevance:0},{className:"doctag",begin:"@[A-Za-z]+"}]}),{begin:/import java\.[a-z]+\./,keywords:"import",relevance:2},l.C_LINE_COMMENT_MODE,l.C_BLOCK_COMMENT_MODE,{begin:/"""/,end:/"""/,className:"string",contains:[l.BACKSLASH_ESCAPE]},l.APOS_STRING_MODE,l.QUOTE_STRING_MODE,{match:[/\b(?:class|interface|enum|extends|implements|new)/,/\s+/,f],className:{1:"keyword",3:"title.class"}},{match:/non-sealed/,scope:"keyword"},{beginKeywords:"new throw return else yield assert",relevance:0},{begin:[f,d.concat(R,c,/\s+/),f,c,/\s*/,/=(?!=)/],className:{1:"type",3:"variable",6:"operator"}},{begin:[/record/,/\s+/,f],className:{1:"keyword",3:"title.class"},contains:[G,l.C_LINE_COMMENT_MODE,l.C_BLOCK_COMMENT_MODE]},{begin:[f,d.concat(R,c,/\s+/),f,/\s*(?=\()/],className:{1:"type",3:"title.function"},keywords:N,contains:[{className:"params",begin:/\(/,end:/\)/,keywords:N,relevance:0,contains:[U,l.APOS_STRING_MODE,l.QUOTE_STRING_MODE,Up,l.C_BLOCK_COMMENT_MODE]},l.C_LINE_COMMENT_MODE,l.C_BLOCK_COMMENT_MODE]},Up,U]}}function IE(l){const d=l.regex,f=l.COMMENT("//","$",{contains:[{begin:/\\\n/}]}),c="decltype\\(auto\\)",S="[a-zA-Z_]\\w*::",C="(?!struct)("+c+"|"+d.optional(S)+"[a-zA-Z_]\\w*"+d.optional("<[^<>]+>")+")",R={className:"type",begin:"\\b[a-z\\d_]*_t\\b"},H={className:"string",variants:[{begin:'(u8?|U|L)?"',end:'"',illegal:"\\n",contains:[l.BACKSLASH_ESCAPE]},{begin:"(u8?|U|L)?'("+"\\\\(x[0-9A-Fa-f]{2}|u[0-9A-Fa-f]{4,8}|[0-7]{3}|\\S)"+"|.)",end:"'",illegal:"."},l.END_SAME_AS_BEGIN({begin:/(?:u8?|U|L)?R"([^()\\\s"]{0,16})\(/,end:/\)([^()\\\s"]{0,16})"/})]},z={className:"number",variants:[{begin:"[+-]?(?:(?:\\b[0-9](?:'?[0-9])*\\.(?:[0-9](?:'?[0-9])*)?|\\.[0-9](?:'?[0-9])*)(?:[Ee][+-]?[0-9](?:'?[0-9])*)?|\\b[0-9](?:'?[0-9])*[Ee][+-]?[0-9](?:'?[0-9])*|\\b0[Xx](?:[0-9A-Fa-f](?:'?[0-9A-Fa-f])*(?:\\.(?:[0-9A-Fa-f](?:'?[0-9A-Fa-f])*)?)?|\\.[0-9A-Fa-f](?:'?[0-9A-Fa-f])*)[Pp][+-]?[0-9](?:'?[0-9])*)(?:[Ff](?:16|32|64|128)?|(BF|bf)16|[Ll]|)"},{begin:"[+-]?\\b(?:0[Bb][01](?:'?[01])*|0[Xx][0-9A-Fa-f](?:'?[0-9A-Fa-f])*|0(?:'?[0-7])*|[1-9](?:'?[0-9])*)(?:[Uu](?:LL?|ll?)|[Uu][Zz]?|(?:LL?|ll?)[Uu]?|[Zz][Uu]|)"}],relevance:0},v={scope:"meta",begin:/#\s*include\b/,end:/$/,keywords:{keyword:"include"},contains:[{begin:/\\\n/},H,{scope:"string",begin:/<.*?>/},f,l.C_BLOCK_COMMENT_MODE]},N={className:"meta",begin:/#\s*[a-z]+\b/,end:/$/,keywords:{keyword:"if else elif endif define undef warning error line pragma _Pragma ifdef ifndef include"},contains:[{begin:/\\\n/,relevance:0},l.inherit(H,{className:"string"}),f,l.C_BLOCK_COMMENT_MODE]},U=[v,N],G={className:"title",begin:d.optional(S)+l.IDENT_RE,relevance:0},X=d.optional(S)+l.IDENT_RE+"\\s*\\(",nn=12,gn=["alignas","alignof","and","and_eq","asm","atomic_cancel","atomic_commit","atomic_noexcept","auto","bitand","bitor","break","case","catch","class","co_await","co_return","co_yield","compl","concept","const_cast|10","consteval","constexpr","constinit","continue","decltype","default","delete","do","dynamic_cast|10","else","enum","explicit","export","extern","false","final","for","friend","goto","if","import","inline","module","mutable","namespace","new","noexcept","not","not_eq","nullptr","operator","or","or_eq","override","private","protected","public","reflexpr","register","reinterpret_cast|10","requires","return","sizeof","static_assert","static_cast|10","struct","switch","synchronized","template","this","thread_local","throw","transaction_safe","transaction_safe_dynamic","true","try","typedef","typeid","typename","union","using","virtual","volatile","while","xor","xor_eq"],mn=["bool","char","char16_t","char32_t","char8_t","double","float","int","long","short","void","wchar_t","unsigned","signed","const","static"],hn=["any","auto_ptr","barrier","binary_semaphore","bitset","complex","condition_variable","condition_variable_any","counting_semaphore","deque","false_type","flat_map","flat_set","future","imaginary","initializer_list","istringstream","jthread","latch","lock_guard","multimap","multiset","mutex","optional","ostringstream","packaged_task","pair","promise","priority_queue","queue","recursive_mutex","recursive_timed_mutex","scoped_lock","set","shared_future","shared_lock","shared_mutex","shared_timed_mutex","shared_ptr","stack","string_view","stringstream","timed_mutex","thread","true_type","tuple","unique_lock","unique_ptr","unordered_map","unordered_multimap","unordered_multiset","unordered_set","variant","vector","weak_ptr","wstring","wstring_view"],Nn=["abort","abs","acos","apply","as_const","asin","atan","atan2","calloc","ceil","cerr","cin","clog","cos","cosh","cout","declval","endl","exchange","exit","exp","fabs","floor","fmod","forward","fprintf","fputs","free","frexp","fscanf","future","invoke","isalnum","isalpha","iscntrl","isdigit","isgraph","islower","isprint","ispunct","isspace","isupper","isxdigit","labs","launder","ldexp","log","log10","make_pair","make_shared","make_shared_for_overwrite","make_tuple","make_unique","malloc","memchr","memcmp","memcpy","memset","modf","move","pow","printf","putchar","puts","realloc","scanf","sin","sinh","snprintf","sprintf","sqrt","sscanf","std","stderr","stdin","stdout","strcat","strchr","strcmp","strcpy","strcspn","strlen","strncat","strncmp","strncpy","strpbrk","strrchr","strspn","strstr","swap","tan","tanh","terminate","to_underlying","tolower","toupper","vfprintf","visit","vprintf","vsprintf"],ln={type:mn,keyword:gn,literal:["NULL","false","nullopt","nullptr","true"],built_in:["_Pragma"],_type_hints:hn},vn={className:"function.dispatch",relevance:0,keywords:{_hint:Nn},begin:d.concat(/\b/,`(?!${gn.join("|")})`,l.IDENT_RE,d.lookahead(/(<[^<>]+>|)\s*\(/))},kn=[vn,...U,R,f,l.C_BLOCK_COMMENT_MODE,z,H],_n={variants:[{begin:/=/,end:/;/},{begin:/\(/,end:/\)/},{beginKeywords:"new throw return else",end:/;/}],keywords:ln,contains:kn.concat([{begin:/\(/,end:/\)/,keywords:ln,contains:kn.concat(["self"]),relevance:0}]),relevance:0},Jn={className:"function",begin:"("+C+"[\\*&\\s]+){1,"+nn+"}"+X,returnBegin:!0,end:/[{;=]/,excludeEnd:!0,keywords:ln,illegal:/[^\w\s\*&:<>.]/,contains:[{begin:c,keywords:ln,relevance:0},{begin:X,returnBegin:!0,contains:[G],relevance:0},{begin:/::/,relevance:0},{begin:/:/,endsWithParent:!0,contains:[H,z]},{relevance:0,match:/,/},{className:"params",begin:/\(/,end:/\)/,keywords:ln,relevance:0,contains:[f,l.C_BLOCK_COMMENT_MODE,H,z,R,{begin:/\(/,end:/\)/,keywords:ln,relevance:0,contains:["self",f,l.C_BLOCK_COMMENT_MODE,H,z,R]}]},R,f,l.C_BLOCK_COMMENT_MODE,...U]};return{name:"C++",aliases:["cc","c++","h++","hpp","hh","hxx","cxx"],keywords:ln,illegal:"</",classNameAliases:{"function.dispatch":"built_in"},contains:[].concat(_n,Jn,vn,kn,[...U,{begin:"\\b(deque|list|queue|priority_queue|pair|stack|vector|map|set|bitset|multiset|multimap|unordered_map|unordered_set|unordered_multiset|unordered_multimap|array|tuple|optional|variant|function|flat_map|flat_set)\\s*<(?!<)",end:">",keywords:ln,contains:["self",R]},{begin:l.IDENT_RE+"::",keywords:ln},{match:[/\b(?:enum(?:\s+(?:class|struct))?|class|struct|union)/,/\s+/,/\w+/],className:{1:"keyword",3:"title.class"}}])}}function VE(l){const d=l.regex,f=new RegExp("[\\p{XID_Start}_]\\p{XID_Continue}*","u"),c=["and","as","assert","async","await","break","case","class","continue","def","del","elif","else","except","finally","for","from","global","if","import","in","is","lambda","match","nonlocal|10","not","or","pass","raise","return","try","while","with","yield"],S=/[-+*\/%=<>&|^~]|\*\*?|\/\/?|<<=?|>>=?|\+=|-=|\*=|\/=|%=|@|<|>/,O=["bool","complex","dict","float","frozenset","int","list","set","str","tuple"],C=["add_vertex","add","append","backtrack","bit_length","clear","collect_words","connected","counting_sort","defaultdict","deque","dfs","dp","extend","find_max_index","find","heapify","heappop","heappush","insert","insertion_sort","join","ListNode","merge_sort","pop","popleft","print_trie","quick_sort","RECURRENCE_RELATION","remove","shuffle","sort","TreeNode","TrieNode","union","UnionFind","update"],R=["BASE_CASE","BOOLEAN","CONDITION","CRITERIA","ITERATE_OVER_INPUT","MAXIMUM_POSSIBLE_ANSWER","MINIMUM_POSSIBLE_ANSWER","OTHER_ARGUMENTS","SMALLEST_SUBPROBLEM","START_NODE","STATE_FOR_WHOLE_INPUT","STATE","WINDOW_CONDITION_BROKEN"],q=["__import__","abs","all","any","ascii","bin","bool","breakpoint","bytearray","bytes","callable","chr","classmethod","compile","complex","delattr","dict","dir","divmod","enumerate","eval","exec","filter","float","format","frozenset","getattr","globals","hasattr","hash","help","hex","id","input","int","isinstance","issubclass","iter","len","list","locals","map","max","memoryview","min","next","object","oct","open","ord","pow","print","property","range","repr","reversed","round","set","setattr","slice","sorted","staticmethod","str","sum","super","tuple","type","vars","zip",...C],H=["__debug__","Ellipsis","False","None","NotImplemented","True",...R],z=["Any","Callable","Coroutine","Dict","List","Literal","Generic","Optional","Sequence","Set","Tuple","Type","Union",...O],v={$pattern:/[A-Za-z]\w+|__\w+__/,keyword:c,built_in:q,literal:H,type:z},N={className:"meta",begin:/^(>>>|\.\.\.) /},U={className:"subst",begin:/\{/,end:/\}/,keywords:v,illegal:/#/},G={begin:/\{\{/,relevance:0},X={className:"string",contains:[l.BACKSLASH_ESCAPE],variants:[{begin:/([uU]|[bB]|[rR]|[bB][rR]|[rR][bB])?'''/,end:/'''/,contains:[l.BACKSLASH_ESCAPE,N],relevance:10},{begin:/([uU]|[bB]|[rR]|[bB][rR]|[rR][bB])?'''/,end:/'''/,contains:[l.BACKSLASH_ESCAPE,N],relevance:10},{begin:/([fF][rR]|[rR][fF]|[fF])'''/,end:/'''/,contains:[l.BACKSLASH_ESCAPE,N,G,U]},{begin:/([fF][rR]|[rR][fF]|[fF])'''/,end:/'''/,contains:[l.BACKSLASH_ESCAPE,N,G,U]},{begin:/([uU]|[rR])'/,end:/'/,relevance:10},{begin:/([uU]|[rR])'/,end:/'/,relevance:10},{begin:/([bB]|[bB][rR]|[rR][bB])'/,end:/'/},{begin:/([bB]|[bB][rR]|[rR][bB])'/,end:/'/},{begin:/([fF][rR]|[rR][fF]|[fF])'/,end:/'/,contains:[l.BACKSLASH_ESCAPE,G,U]},{begin:/([fF][rR]|[rR][fF]|[fF])'/,end:/'/,contains:[l.BACKSLASH_ESCAPE,G,U]},l.APOS_STRING_MODE,l.QUOTE_STRING_MODE]},nn="[0-9](_?[0-9])*",gn=`(\\b(${nn}))?\\.(${nn})|\\b(${nn})\\.`,mn=`\\b|${c.join("|")}`,hn={className:"number",relevance:0,variants:[{begin:`(\\b(${nn})|(${gn}))[eE][+-]?(${nn})[jJ]?(?=${mn})`},{begin:`(${gn})[jJ]?`},{begin:`\\b([1-9](_?[0-9])*|0+(_?0)*)[lLjJ]?(?=${mn})`},{begin:`\\b0[bB](_?[01])+[lL]?(?=${mn})`},{begin:`\\b0[oO](_?[0-7])+[lL]?(?=${mn})`},{begin:`\\b0[xX](_?[0-9a-fA-F])+[lL]?(?=${mn})`},{begin:`\\b(${nn})[jJ](?=${mn})`}]},Nn={className:"comment",begin:d.lookahead(/# type:/),end:/$/,keywords:v,contains:[{begin:/# type:/},{begin:/#/,end:/\b\B/,endsWithParent:!0}]},Yn={className:"params",variants:[{className:"",begin:/\(\s*\)/,skip:!0},{begin:/\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:v,contains:["self",N,hn,X,l.HASH_COMMENT_MODE,{scope:"params.operator",match:S},{scope:"params.comma",match:","},{scope:"params.self",match:/self/}]}]};return U.contains=[X,hn,N],{name:"Python",aliases:["py","gyp","ipython"],unicodeRegex:!0,keywords:v,illegal:/(<\/|\?)|=>/,contains:[N,hn,{begin:/\bself\b/},{beginKeywords:"if",relevance:0},X,Nn,l.HASH_COMMENT_MODE,{match:[/\bdef/,/\s+/,f],scope:{1:"keyword.def",3:"title.function"},contains:[Yn]},{variants:[{match:[/\bclass/,/\s+/,f,/\s*/,/\(\s*/,f,/\s*\)/]},{match:[/\bclass/,/\s+/,f]}],scope:{1:"keyword.class",3:"title.class",6:"title.class.inherited"}},{className:"meta",begin:/^[\t ]*@/,end:/(?=#)|$/,contains:[hn,Yn,X]},{scope:"operator",match:S}]}}ks.registerLanguage("python",VE);ks.registerLanguage("javascript",GE);ks.registerLanguage("java",YE);ks.registerLanguage("cpp",IE);function KE({code:l,language:d}){const f=B.useRef(null),[c,S]=B.useState(""),[O,C]=B.useState(""),R=Gn("hljs",d,qp.code),q=()=>{if(f.current){const X=l.split(`
`).map((nn,gn)=>{const mn=ks.highlight(nn,{language:d}).value;return`<span class=${qp.line} data-line-number=${gn+1}>${mn}</span>`}).join("");C(X)}},H=()=>{f.current?.querySelectorAll("span[data-line-number]")?.forEach(X=>X.addEventListener("click",N))},z=()=>{f.current?.querySelectorAll("span[data-line-number]")?.forEach(X=>X.removeEventListener("click",N))},v=()=>{f.current?.querySelector(`span[data-line-number="${c}"]`)?.removeAttribute("focused")},N=U=>{const G=U.currentTarget,X=G.getAttribute("data-line-number")??"";v(),X===c?S(""):(G.setAttribute("focused",""),S(X))};return $p(f,v),B.useEffect(()=>(q(),H(),()=>z()),[l,O,c]),u.jsx("pre",{ref:f,children:u.jsx("code",{className:R,dangerouslySetInnerHTML:{__html:O}})})}const QE="_copyButton_1k9b5_1",XE="_copySvg_1k9b5_30",JE="_checkSvg_1k9b5_37",ZE="_checkSvgPath_1k9b5_42",PE="_enter_1k9b5_53",FE="_exit_1k9b5_57",Si={copyButton:QE,copySvg:XE,checkSvg:JE,checkSvgPath:ZE,enter:PE,exit:FE};function WE({onClick:l}){const[d,f]=B.useState("show"),[c,S]=B.useState("hide"),O=Gn(Si.copySvg,d==="enter"&&Si.enter,d==="exit"&&Si.exit),C=Gn(Si.checkSvg,c==="exit"&&Si.exit),R=Gn(Si.checkSvgPath),q=()=>{d==="show"&&c==="hide"&&(f("exit"),l())},H=()=>{d==="enter"&&f("show"),d==="exit"&&(f("hide"),S("show"))},z=()=>{c==="show"&&setTimeout(()=>{S("exit")},500),c==="exit"&&(S("hide"),f("enter"))},v=()=>d!=="hide"&&u.jsx("svg",{className:O,viewBox:"0 0 512 512",onAnimationEnd:H,children:u.jsx("path",{d:"M64 464H288c8.8 0 16-7.2 16-16V384h48v64c0 35.3-28.7 64-64 64H64c-35.3 0-64-28.7-64-64V224c0-35.3 28.7-64 64-64h64v48H64c-8.8 0-16 7.2-16 16V448c0 8.8 7.2 16 16 16zM224 304H448c8.8 0 16-7.2 16-16V64c0-8.8-7.2-16-16-16H224c-8.8 0-16 7.2-16 16V288c0 8.8 7.2 16 16 16zm-64-16V64c0-35.3 28.7-64 64-64H448c35.3 0 64 28.7 64 64V288c0 35.3-28.7 64-64 64H224c-35.3 0-64-28.7-64-64z"})}),N=()=>c!=="hide"&&u.jsx("svg",{className:C,viewBox:"0 0 16 16",onAnimationEnd:z,children:u.jsx("path",{className:R,d:"M3.428571,9.14285714 L6.85714286,12.57142857 L12.5714286,3.42857143"})});return u.jsxs("button",{type:"button","aria-label":c==="hide"?"Copy code":"Copied",title:"Copy code",className:Si.copyButton,onClick:q,children:[v(),N()]})}function $E(){return u.jsxs("svg",{viewBox:"0 0 128 128",children:[u.jsxs("linearGradient",{id:"python_svg__a",x1:70.252,x2:170.659,y1:1237.476,y2:1151.089,gradientTransform:"matrix(.563 0 0 -.568 -29.215 707.817)",gradientUnits:"userSpaceOnUse",children:[u.jsx("stop",{offset:0,stopColor:"#5A9FD4"}),u.jsx("stop",{offset:1,stopColor:"#306998"})]}),u.jsxs("linearGradient",{id:"python_svg__b",x1:209.474,x2:173.62,y1:1098.811,y2:1149.537,gradientTransform:"matrix(.563 0 0 -.568 -29.215 707.817)",gradientUnits:"userSpaceOnUse",children:[u.jsx("stop",{offset:0,stopColor:"#FFD43B"}),u.jsx("stop",{offset:1,stopColor:"#FFE873"})]}),u.jsx("path",{fill:"url(#python_svg__a)",d:"M63.391 1.988c-4.222.02-8.252.379-11.8 1.007-10.45 1.846-12.346 5.71-12.346 12.837v9.411h24.693v3.137H29.977c-7.176 0-13.46 4.313-15.426 12.521-2.268 9.405-2.368 15.275 0 25.096 1.755 7.311 5.947 12.519 13.124 12.519h8.491V67.234c0-8.151 7.051-15.34 15.426-15.34h24.665c6.866 0 12.346-5.654 12.346-12.548V15.833c0-6.693-5.646-11.72-12.346-12.837-4.244-.706-8.645-1.027-12.866-1.008M50.037 9.557c2.55 0 4.634 2.117 4.634 4.721 0 2.593-2.083 4.69-4.634 4.69-2.56 0-4.633-2.097-4.633-4.69-.001-2.604 2.073-4.721 4.633-4.721",transform:"translate(0 10.26)"}),u.jsx("path",{fill:"url(#python_svg__b)",d:"M91.682 28.38v10.966c0 8.5-7.208 15.655-15.426 15.655H51.591c-6.756 0-12.346 5.783-12.346 12.549v23.515c0 6.691 5.818 10.628 12.346 12.547 7.816 2.297 15.312 2.713 24.665 0 6.216-1.801 12.346-5.423 12.346-12.547v-9.412H63.938v-3.138h37.012c7.176 0 9.852-5.005 12.348-12.519 2.578-7.735 2.467-15.174 0-25.096-1.774-7.145-5.161-12.521-12.348-12.521h-9.268zM77.809 87.927c2.561 0 4.634 2.097 4.634 4.692 0 2.602-2.074 4.719-4.634 4.719-2.55 0-4.633-2.117-4.633-4.719 0-2.595 2.083-4.692 4.633-4.692",transform:"translate(0 10.26)"}),u.jsxs("radialGradient",{id:"python_svg__c",cx:1825.678,cy:444.45,r:26.743,gradientTransform:"matrix(0 -.24 -1.055 0 532.979 557.576)",gradientUnits:"userSpaceOnUse",children:[u.jsx("stop",{offset:0,stopColor:"#B8B8B8",stopOpacity:.498}),u.jsx("stop",{offset:1,stopColor:"#7F7F7F",stopOpacity:0})]}),u.jsx("path",{fill:"url(#python_svg__c)",d:"M97.309 119.597c0 3.543-14.816 6.416-33.091 6.416-18.276 0-33.092-2.873-33.092-6.416s14.815-6.417 33.092-6.417c18.275 0 33.091 2.872 33.091 6.417",opacity:.444})]})}function n4(){return u.jsxs("svg",{viewBox:"0 0 128 128",children:[u.jsx("path",{fill:"#F0DB4F",d:"M1.408 1.408h125.184v125.185H1.408z"}),u.jsx("path",{fill:"#323330",d:"M116.347 96.736c-.917-5.711-4.641-10.508-15.672-14.981-3.832-1.761-8.104-3.022-9.377-5.926-.452-1.69-.512-2.642-.226-3.665.821-3.32 4.784-4.355 7.925-3.403 2.023.678 3.938 2.237 5.093 4.724 5.402-3.498 5.391-3.475 9.163-5.879-1.381-2.141-2.118-3.129-3.022-4.045-3.249-3.629-7.676-5.498-14.756-5.355l-3.688.477c-3.534.893-6.902 2.748-8.877 5.235-5.926 6.724-4.236 18.492 2.975 23.335 7.104 5.332 17.54 6.545 18.873 11.531 1.297 6.104-4.486 8.08-10.234 7.378-4.236-.881-6.592-3.034-9.139-6.949-4.688 2.713-4.688 2.713-9.508 5.485 1.143 2.499 2.344 3.63 4.26 5.795 9.068 9.198 31.76 8.746 35.83-5.176.165-.478 1.261-3.666.38-8.581M69.462 58.943H57.753l-.048 30.272c0 6.438.333 12.34-.714 14.149-1.713 3.558-6.152 3.117-8.175 2.427-2.059-1.012-3.106-2.451-4.319-4.485-.333-.584-.583-1.036-.667-1.071l-9.52 5.83c1.583 3.249 3.915 6.069 6.902 7.901 4.462 2.678 10.459 3.499 16.731 2.059 4.082-1.189 7.604-3.652 9.448-7.401 2.666-4.915 2.094-10.864 2.07-17.444.06-10.735.001-21.468.001-32.237"})]})}function e4(){return u.jsxs("svg",{id:"Layer_1",x:"0px",y:"0px",width:"306px",height:"344.35px",viewBox:"0 0 306 344.35",enableBackground:"new 0 0 306 344.35",children:[u.jsx("path",{fill:"#00599C",d:"M302.107,258.262c2.401-4.159,3.893-8.845,3.893-13.053V99.14c0-4.208-1.49-8.893-3.892-13.052L153,172.175L302.107,258.262z"}),u.jsx("path",{fill:"#004482",d:"M166.25,341.193l126.5-73.034c3.644-2.104,6.956-5.737,9.357-9.897L153,172.175L3.893,258.263c2.401,4.159,5.714,7.793,9.357,9.896l126.5,73.034C147.037,345.401,158.963,345.401,166.25,341.193z"}),u.jsx("path",{fill:"#659AD2",d:"M302.108,86.087c-2.402-4.16-5.715-7.793-9.358-9.897L166.25,3.156c-7.287-4.208-19.213-4.208-26.5,0L13.25,76.19C5.962,80.397,0,90.725,0,99.14v146.069c0,4.208,1.491,8.894,3.893,13.053L153,172.175L302.108,86.087z"}),u.jsx("g",{children:u.jsx("path",{fill:"#FFFFFF",d:"M153,274.175c-56.243,0-102-45.757-102-102s45.757-102,102-102c36.292,0,70.139,19.53,88.331,50.968l-44.143,25.544c-9.105-15.736-26.038-25.512-44.188-25.512c-28.122,0-51,22.878-51,51c0,28.121,22.878,51,51,51c18.152,0,35.085-9.776,44.191-25.515l44.143,25.543C223.142,254.644,189.294,274.175,153,274.175z"})}),u.jsx("g",{children:u.jsx("polygon",{fill:"#FFFFFF",points:"255,166.508 243.666,166.508 243.666,155.175 232.334,155.175 232.334,166.508 221,166.508221,177.841 232.334,177.841 232.334,189.175 243.666,189.175 243.666,177.841 255,177.841 	"})}),u.jsx("g",{children:u.jsx("polygon",{fill:"#FFFFFF",points:"297.5,166.508 286.166,166.508 286.166,155.175 274.834,155.175 274.834,166.508 263.5,166.508263.5,177.841 274.834,177.841 274.834,189.175 286.166,189.175 286.166,177.841 297.5,177.841 	"})})]})}function t4(){return u.jsxs("svg",{height:"800px",width:"800px",id:"Layer_1",viewBox:"0 0 511.998 511.998",children:[u.jsxs("g",{children:[u.jsx("path",{fill:"#DB380E",d:"M253.464,94.869c-23.658,16.639-50.471,35.498-64.838,66.699c-24.954,54.435,51.062,113.812,54.311,116.313c0.755,0.581,1.659,0.871,2.56,0.871c0.957,0,1.915-0.327,2.693-0.979c1.509-1.262,1.937-3.406,1.031-5.152c-0.275-0.53-27.561-53.53-26.547-91.552c0.359-13.243,18.892-28.266,38.512-44.171c17.97-14.568,38.34-31.079,50.258-50.394c26.164-42.516-2.916-84.322-3.213-84.74c-1.155-1.622-3.287-2.209-5.11-1.41c-1.821,0.804-2.83,2.773-2.414,4.72c0.059,0.277,5.714,27.923-10.022,56.406C284.203,73.25,269.959,83.268,253.464,94.869z"}),u.jsx("path",{fill:"#DB380E",d:"M353.137,113.617c1.669-1.257,2.159-3.55,1.15-5.38c-1.011-1.83-3.211-2.637-5.165-1.895c-4.019,1.528-98.416,37.915-98.416,81.88c0,30.307,12.946,46.317,22.399,58.009c3.708,4.586,6.909,8.546,7.964,11.927c2.97,9.743-4.066,27.353-7.025,33.317c-0.853,1.714-0.435,3.792,1.016,5.044c0.784,0.677,1.763,1.021,2.743,1.021c0.834,0,1.672-0.248,2.396-0.752c1.623-1.128,39.667-28.026,32.844-60.433c-2.542-12.318-8.595-21.318-13.936-29.26c-8.274-12.305-14.25-21.193-5.184-37.609C304.545,150.338,352.65,113.981,353.137,113.617z"})]}),u.jsxs("g",{children:[u.jsx("path",{fill:"#73A1FB",d:"M107.418,298.236c-1.618,4.845-0.854,9.651,2.207,13.903c10.233,14.207,46.48,22.029,102.068,22.029c0.003,0,0.005,0,0.007,0c7.532,0,15.484-0.148,23.629-0.44c88.875-3.181,121.839-30.869,123.199-32.046c1.482-1.283,1.878-3.419,0.957-5.147c-0.922-1.727-2.909-2.595-4.808-2.072c-31.301,8.546-89.748,11.58-130.288,11.58c-45.363,0-68.465-3.268-74.121-5.681c2.902-3.985,20.802-11.101,42.983-15.464c2.12-0.416,3.577-2.374,3.367-4.524s-2.016-3.79-4.177-3.79C179.439,276.584,114.234,277.628,107.418,298.236z"}),u.jsx("path",{fill:"#73A1FB",d:"M404.812,269.718c-18.331,0-35.714,9.188-36.446,9.577c-1.695,0.908-2.555,2.852-2.09,4.72c0.467,1.865,2.144,3.176,4.067,3.178c0.389,0,39.102,0.317,42.608,22.436c3.106,19.082-36.629,50-52.202,60.304c-1.682,1.113-2.335,3.263-1.554,5.123c0.665,1.583,2.206,2.573,3.868,2.573c0.29,0,0.584-0.03,0.876-0.092c3.696-0.791,90.406-19.899,81.238-70.384C439.584,276.213,420.138,269.718,404.812,269.718z"}),u.jsx("path",{fill:"#73A1FB",d:"M345.347,363.755c0.302-1.617-0.371-3.262-1.717-4.207l-20.791-14.563c-1.014-0.71-2.295-0.933-3.485-0.618c-0.217,0.055-21.959,5.771-53.525,9.276c-12.528,1.405-26.56,2.147-40.582,2.147c-31.558,0-52.192-3.708-55.197-6.428c-0.398-0.764-0.272-1.111-0.201-1.304c0.546-1.518,3.472-3.322,5.358-4.036c2.083-0.771,3.206-3.033,2.558-5.157c-0.646-2.127-2.837-3.378-4.999-2.859c-20.856,5.033-31.054,12.071-30.312,20.918c1.318,15.686,37.65,23.737,68.365,25.865c4.417,0.302,9.194,0.455,14.195,0.455c0.003,0,0.005,0,0.008,0c51.074,0,116.55-16.025,117.204-16.188C343.825,366.666,345.044,365.375,345.347,363.755z"}),u.jsx("path",{fill:"#73A1FB",d:"M188.602,397.419c1.575-1.024,2.273-2.971,1.714-4.764c-0.557-1.793-2.234-2.971-4.118-2.946c-2.795,0.074-27.349,1.182-29.068,16.815c-0.52,4.672,0.818,8.941,3.979,12.686c8.816,10.448,32.614,16.658,72.741,18.984c4.747,0.285,9.569,0.428,14.334,0.428c51.015,0,85.373-15.973,86.812-16.653c1.395-0.66,2.315-2.031,2.397-3.571s-0.687-3.001-2.003-3.806l-26.275-16.04c-0.912-0.556-2.003-0.74-3.043-0.527c-0.166,0.035-16.849,3.495-42.026,6.913c-4.764,0.648-10.73,0.977-17.73,0.977c-25.15,0-53.124-4.109-58.489-6.8C187.749,398.613,187.848,397.975,188.602,397.419z"}),u.jsx("path",{fill:"#73A1FB",d:"M224.408,486.85c116.854-0.099,179.571-20.88,191.653-33.957c4.277-4.626,4.739-9.006,4.376-11.867c-0.898-7.04-7.311-11.35-8.038-11.818c-1.754-1.128-4.108-0.833-5.476,0.745c-1.365,1.578-1.397,3.884-0.027,5.461c0.737,0.948,1.163,2.535-0.992,4.692c-4.83,4.511-53.545,18.204-134.656,22.318c-11.111,0.577-22.765,0.871-34.636,0.873c-72.623,0-125.772-9.948-132.749-15.744c2.689-3.864,21.489-10.037,41.482-13.529c2.253-0.393,3.775-2.516,3.426-4.776c-0.349-2.259-2.432-3.814-4.709-3.519c-0.564,0.077-2.478,0.191-4.694,0.327c-32.988,2.014-71.109,6.503-73.098,23.5c-0.604,5.179,0.935,9.881,4.576,13.973c8.909,10.01,34.516,23.319,153.558,23.319C224.406,486.85,224.406,486.85,224.408,486.85z"}),u.jsx("path",{fill:"#73A1FB",d:"M439.013,456.578c-1.652-0.764-3.604-0.378-4.836,0.952c-0.171,0.185-17.74,18.556-70.564,29.344c-20.223,4.052-58.183,6.107-112.826,6.107c-54.745,0-106.838-2.154-107.357-2.176c-2.176-0.106-4.037,1.476-4.333,3.618c-0.297,2.14,1.083,4.158,3.184,4.658c0.542,0.128,55.135,12.918,129.779,12.918c35.801,0,70.639-2.907,103.548-8.645c61.361-10.757,65.657-41.183,65.81-42.473C441.632,459.078,440.662,457.342,439.013,456.578z"})]})]})}const a4={python:$E,javascript:n4,java:t4,cpp:e4},i4={python:{short:"Py",full:"Python"},javascript:{short:"JS",full:"JavaScript"},java:{short:"Java",full:"Java"},cpp:{short:"C++",full:"C++"}};function sf({title:l,lead:d,children:f}){const{selectedLanguage:c,setSelectedLanguage:S}=Qp(),O=B.Children.toArray(f),C=O.findIndex(U=>U.props.language===c),R=C===-1?0:C,q=O[R]?.props.code??"",H=O[R]?.props.language,z=U=>{S(O[U].props.language)},v=()=>navigator.clipboard.writeText(q),N=()=>O.map((U,G)=>{const X=a4[U.props.language],{short:nn,full:gn}=i4[U.props.language];return u.jsxs("button",{type:"button",role:"tab","aria-label":`${gn} code`,"aria-selected":G===R,className:so.tabButton,onClick:()=>z(G),children:[u.jsx(X,{}),u.jsx("span",{children:nn})]},G)});return u.jsxs("div",{className:so.container,children:[u.jsx("h3",{children:l}),d,u.jsxs("div",{className:so.buttonContainer,children:[u.jsx("div",{role:"tablist",className:so.tabButtonContainer,children:N()}),u.jsx(WE,{onClick:v})]}),u.jsx("div",{role:"tabpanel",className:"tabs-content",children:u.jsx(KE,{code:q,language:H})})]})}sf.Tab=l=>u.jsx(u.Fragment,{children:l});function yr({children:l}){return u.jsx("kbd",{className:k.kbd,"aria-hidden":"true",children:l})}function df({mode:l,onMode:d}){return u.jsx("div",{className:k.seg,role:"group","aria-label":"View","aria-keyshortcuts":"M",children:["flow","map"].map(f=>u.jsx("button",{type:"button",className:Gn(k.segButton,l===f&&k.segOn),"aria-pressed":l===f,onClick:()=>d(f),children:f==="flow"?"Flow":"Map"},f))})}const r4=new Set(Ts.map(l=>l.lc));function s4(l){const d=f=>f.loose?2:r4.has(f.lc)?0:1;return[...l.problems].sort((f,c)=>d(f)-d(c))}function Gp({open:l,show:d,hide:f}){return u.jsxs("span",{className:k.toggleLabel,children:[u.jsx("span",{"aria-hidden":l,className:l?k.toggleHidden:void 0,children:d}),u.jsx("span",{"aria-hidden":!l,className:l?void 0:k.toggleHidden,children:f})]})}function l4({leaf:l}){const d=s4(l);return u.jsxs("div",{className:k.commonProblems,children:[u.jsxs("h4",{children:["Common problems ",u.jsx("span",{children:"examples, not the full set"})]}),u.jsx("ul",{className:k.cpTiles,children:d.map(f=>u.jsxs("li",{className:Gn(k.cpTile,f.loose&&k.cpLoose),children:[u.jsxs("span",{className:k.cpNum,children:["LC ",f.lc,f.loose&&"*"]}),u.jsx("a",{href:`https://leetcode.com/problems/${f.slug}/`,target:"_blank",rel:"noreferrer",children:f.name})]},f.lc))}),d.some(f=>f.loose)&&u.jsx("p",{className:k.commonProblemsNote,children:"* a looser fit: the pattern works, but most people reach for another one first"})]})}function o4({leaf:l}){const d=n2(l.id);return d.length===0?u.jsxs("div",{className:Gn(k.templates,k.note),children:[u.jsxs("p",{children:[u.jsx("strong",{children:"No template yet"})," for this pattern variant."]}),u.jsx("p",{children:l.summary})]}):u.jsx("div",{className:k.templates,children:d.map((f,c)=>u.jsx(sf,{title:f.title,children:of.map(S=>u.jsx(sf.Tab,{language:S,code:f.code[S]},S))},`${l.id}-${c}`))})}function u4(l){return l.started?l.leaf?u.jsxs(u.Fragment,{children:["Run complete, ",u.jsx("b",{children:l.leaf.name})]}):u.jsxs(u.Fragment,{children:["Run paused, ",u.jsxs("b",{children:["check ",l.steps.length+1]})]}):u.jsxs(u.Fragment,{children:["No run, ",u.jsx("b",{children:"clock not started"})]})}function A4({run:l,detail:d}){return u.jsxs("header",{className:k.strip,children:[u.jsxs("p",{className:k.stripTitle,children:["Map",u.jsx("span",{className:k.stripValue,children:d})]}),u.jsxs("div",{className:k.stripEnd,children:[u.jsx("span",{className:k.mapStatus,role:"status",children:u4(l)}),u.jsx(df,{mode:l.mode,onMode:l.setMode})]})]})}const c4=100;function f4(l){const d=B.useRef(0),f=B.useRef(null),[c,S]=B.useState(0),[O,C]=B.useState(!1),R=()=>{const X=f.current===null?0:performance.now()-f.current;return d.current+X},q=X=>Math.floor(X/1e3)*1e3;B.useEffect(()=>{if(!O)return;const X=setInterval(()=>{const nn=q(R());S(gn=>gn===nn?gn:nn)},c4);return()=>clearInterval(X)},[O]);const H=B.useCallback(()=>{d.current=0,f.current=performance.now(),S(0),C(!0)},[]),z=B.useCallback(()=>{f.current!==null&&(d.current=R(),f.current=null),S(d.current),C(!1)},[]),v=B.useCallback(()=>{f.current===null&&(f.current=performance.now()),S(q(R())),C(!0)},[]),N=B.useCallback(()=>{d.current=0,f.current=null,S(0),C(!1)},[]),U=l-c,G=c>=l;return{elapsedMs:c,remainingMs:U,overtimeMs:G?c-l:0,isOvertime:G,isRunning:O,start:H,stop:z,resume:v,reset:N}}const Yp=30,d4=10;function h4(l){return l.isContentEditable||["INPUT","TEXTAREA","SELECT","OPTION"].includes(l.tagName)?!0:l.closest('input, textarea, select, [role="listbox"], [role="combobox"]')!==null}const m4=l=>String(l).padStart(2,"0");function wr(l){const d=Math.max(0,l);return`${Math.floor(d/60)}:${m4(d%60)}`}function p4(){const l=f4(Yp*1e3),[d,f]=B.useState(!1),[c,S]=B.useState([]),[O,C]=B.useState(!1),[R,q]=B.useState(!1),[H,z]=B.useState("flow"),v=B.useRef(null),N=c.length>0?c[c.length-1].option.next:Ti.rootId,U=d?Ti.leaves[N]:void 0,G=d?Ti.nodes[N]:void 0;B.useEffect(()=>{v.current?.focus()},[d,N,H]);const X=B.useCallback(()=>{f(!0),l.start()},[l]),nn=B.useCallback(kn=>{G&&(S(_n=>[..._n,{question:G.question,option:kn}]),Ti.leaves[kn.next]&&l.stop())},[G,l]),gn=B.useCallback(kn=>{kn<0||kn>=c.length||(S(c.slice(0,kn)),C(!1),q(!1),U&&l.resume())},[c,U,l]),mn=B.useCallback(()=>gn(c.length-1),[gn,c.length]),hn=B.useCallback(()=>C(kn=>!kn),[]),Nn=B.useCallback(()=>q(kn=>!kn),[]),Yn=B.useCallback(kn=>{kn!==H&&(z(kn),!(!d||U)&&(kn==="map"?l.stop():l.resume()))},[H,d,U,l]),qn=B.useCallback(()=>Yn(H==="flow"?"map":"flow"),[Yn,H]),ln=B.useCallback(()=>{l.reset(),f(!1),S([]),C(!1),q(!1)},[l]);B.useEffect(()=>{const kn=_n=>{if(_n.metaKey||_n.ctrlKey||_n.altKey)return;const Jn=_n.target;if(!(Jn&&h4(Jn))){if(_n.key==="m"||_n.key==="M")return _n.repeat?void 0:qn();if(H==="flow"){if(_n.key==="Escape")return ln();if(_n.key==="Backspace"&&d&&c.length>0)return _n.preventDefault(),mn();if(_n.key==="Enter"&&!d&&Jn?.tagName!=="BUTTON")return X();if((_n.key==="t"||_n.key==="T")&&U)return hn();if((_n.key==="p"||_n.key==="P")&&U)return Nn();if(/^[1-9]$/.test(_n.key)&&G){const oe=G.options[Number(_n.key)-1];oe&&nn(oe)}}}};return window.addEventListener("keydown",kn),()=>window.removeEventListener("keydown",kn)},[H,d,c.length,G,U,nn,mn,ln,X,hn,Nn,qn]);const vn=Math.max(0,Math.ceil(l.remainingMs/1e3));return{budget:Yp,mode:H,setMode:Yn,toggleMode:qn,started:d,steps:c,currentId:N,node:G,leaf:U,isOvertime:l.isOvertime,isWarn:!l.isOvertime&&vn<=d4,elapsedSeconds:Math.floor(l.elapsedMs/1e3),remainingSeconds:vn,overSeconds:Math.floor(l.overtimeMs/1e3),showTemplate:O,toggleTemplate:hn,showProblems:R,toggleProblems:Nn,stageRef:v,start:X,pick:nn,backtrack:mn,backtrackTo:gn,reset:ln}}const g4=B.lazy(()=>Ns(()=>import("./MapView-BvRyTYzp.js"),__vite__mapDeps([2,3,4,5]))),v4=B.lazy(()=>Ns(()=>import("./MapOutline-Cz7NPmbI.js"),__vite__mapDeps([6,3,4]))),b4={maxWidth:760};function uo({text:l,sign:d,tone:f,caption:c,label:S}){return u.jsxs("div",{className:Gn(k.timer,k[f]),role:"timer","aria-live":"off","aria-label":S,children:[u.jsxs("span",{className:k.cells,"aria-hidden":"true",children:[u.jsx("span",{className:Gn(k.cell,k.signCell),children:d?"+":""}),l.split("").map((O,C)=>O===":"?u.jsx("span",{className:k.colon,children:":"},C):u.jsx("span",{className:k.cell,children:O},C))]}),u.jsx("span",{className:k.timerCaption,"aria-hidden":"true",children:c})]})}function y4({run:l}){if(!l.started){const f=wr(l.budget);return u.jsx(uo,{text:f,sign:!1,tone:"idle",caption:"budget",label:`Budget ${f}`})}if(l.leaf){const f=wr(l.elapsedSeconds);return u.jsx(uo,{text:f,sign:!1,tone:l.isOvertime?"over":"ok",caption:"taken",label:`Time taken ${f}`})}if(l.isOvertime){const f=wr(l.overSeconds);return u.jsx(uo,{text:f,sign:!0,tone:"over",caption:"over budget",label:`${f} over budget`})}const d=wr(l.remainingSeconds);return u.jsx(uo,{text:d,sign:!1,tone:l.isWarn?"warn":"ok",caption:"left",label:`${d} left`})}function w4({run:l}){const{started:d,steps:f,leaf:c,node:S}=l,O=d&&!c&&!S,C=!c&&!O;return u.jsx("nav",{className:k.line,"aria-label":"Your path so far",children:u.jsxs("ol",{className:k.stops,children:[f.map((R,q)=>u.jsx("li",{className:Gn(k.stop,k.answered),children:u.jsxs("button",{type:"button",className:k.stopButton,title:`${R.question} ${R.option.cue}`,"aria-label":`Back to question ${q+1}: ${R.question} You picked: ${R.option.cue}`,onClick:()=>l.backtrackTo(q),children:[u.jsx("span",{className:k.dot,"aria-hidden":"true"}),u.jsx("span",{className:k.cue,children:R.option.cue})]})},q)),C&&u.jsx("li",{className:Gn(k.stop,k.current,k.dashedNext),"aria-current":"step",children:u.jsxs("span",{className:k.stopInner,children:[u.jsx("span",{className:k.dot,"aria-hidden":"true"}),u.jsx("span",{className:k.srOnly,children:d?`Question ${f.length+1}, current`:"Ready to start"})]})}),c&&u.jsx("li",{className:Gn(k.stop,k.reached),"aria-current":"step",children:u.jsxs("span",{className:k.stopInner,children:[u.jsx("span",{className:k.dot,"aria-hidden":"true"}),u.jsxs("span",{className:k.srOnly,children:["Result: ",c.name]})]})}),C&&u.jsx("li",{className:Gn(k.stop,k.end),"aria-hidden":"true",children:u.jsx("span",{className:k.stopInner,children:u.jsx("span",{className:k.dot})})}),O&&u.jsx("li",{className:Gn(k.stop,k.fault),"aria-current":"step",children:u.jsxs("span",{className:k.stopInner,children:[u.jsx("span",{className:k.dot,"aria-hidden":"true"}),u.jsx("span",{className:k.srOnly,children:"This path leads nowhere"})]})})]})})}function co({label:l,value:d,run:f}){return u.jsxs("header",{className:k.strip,children:[u.jsxs("p",{className:k.stripTitle,children:[l,u.jsx("span",{className:k.stripValue,children:d})]}),u.jsxs("div",{className:k.stripEnd,children:[u.jsx(df,{mode:f.mode,onMode:f.setMode}),u.jsx(y4,{run:f})]})]})}function tf({run:l}){return u.jsxs("footer",{className:k.footer,children:[l.started&&(l.node||l.leaf)&&u.jsxs("button",{type:"button",className:k.plain,onClick:l.backtrack,disabled:l.steps.length===0,"aria-keyshortcuts":"Backspace",children:["Backtrack ",u.jsx(yr,{children:"Bksp"})]}),u.jsxs("button",{type:"button",className:k.plain,onClick:l.reset,"aria-keyshortcuts":"Escape",children:["Reset ",u.jsx(yr,{children:"Esc"})]})]})}function _4({run:l}){return u.jsx("section",{className:Gn(k.card,k.mapFallback),"aria-label":"Map","aria-busy":"true",children:u.jsxs("header",{className:k.strip,children:[u.jsxs("p",{className:k.stripTitle,children:["Map",u.jsx("span",{className:k.stripValue,children:"Loading"})]}),u.jsx("div",{className:k.stripEnd,children:u.jsx(df,{mode:l.mode,onMode:l.setMode})})]})})}function x4(){const l=p4(),d=Wp(b4),f=()=>u.jsxs(u.Fragment,{children:[u.jsx(co,{run:l,label:"Procedure",value:"Ready"}),u.jsxs("div",{className:k.body,children:[u.jsxs("h2",{ref:l.stageRef,tabIndex:-1,className:k.question,children:["Name the pattern in ",l.budget," seconds"]}),u.jsx("p",{className:k.lead,children:"Open the problem, then pick the cue that sounds most like it. Overtime is shown, not enforced."}),u.jsx("div",{className:k.actions,children:u.jsxs("button",{type:"button",className:k.primary,onClick:l.start,"aria-keyshortcuts":"Enter",children:["Start ",u.jsx(yr,{children:"Enter"})]})})]},"idle")]}),c=R=>u.jsxs(u.Fragment,{children:[u.jsx(co,{run:l,label:"Procedure",value:`Q${l.steps.length+1}`}),u.jsxs("div",{className:k.body,children:[u.jsx("h2",{ref:l.stageRef,tabIndex:-1,className:k.question,children:R.question}),u.jsx("ol",{className:k.options,children:R.options.map((q,H)=>u.jsx("li",{children:u.jsxs("button",{type:"button",className:k.option,onClick:()=>l.pick(q),"aria-keyshortcuts":H<9?String(H+1):void 0,children:[H<9&&u.jsx(yr,{children:H+1}),u.jsx("span",{className:k.optionCue,children:q.cue})]})},q.cue))})]},R.id),u.jsx(tf,{run:l})]}),S=R=>{const q=wr(l.elapsedSeconds);return u.jsxs(u.Fragment,{children:[u.jsxs("p",{className:k.srOnly,role:"status","aria-live":"polite",children:["Pattern found: ",R.name,", ",R.pattern,". Time taken ",q,"."]}),u.jsx(co,{run:l,label:"Memory item",value:"Result"}),u.jsxs("div",{className:k.body,children:[u.jsx("h2",{ref:l.stageRef,tabIndex:-1,className:k.resultName,children:R.name}),u.jsxs("dl",{className:k.fields,children:[u.jsxs("div",{className:k.field,children:[u.jsx("dt",{children:"Pattern"}),u.jsx("dd",{children:R.pattern})]}),u.jsxs("div",{className:k.field,children:[u.jsx("dt",{children:"Time taken"}),u.jsxs("dd",{children:[u.jsx("span",{className:k.figure,children:q}),l.isOvertime?u.jsxs("span",{className:k.overNote,children:["+",wr(l.overSeconds)," over the ",l.budget,"s budget"]}):u.jsxs("span",{className:k.okNote,children:["within the ",l.budget,"s budget"]})]})]})]}),u.jsx("p",{className:k.summary,children:R.summary}),u.jsxs("div",{className:Gn(k.actions,k.actionsPair),children:[u.jsxs("button",{type:"button",className:k.primary,"aria-expanded":l.showTemplate,"aria-keyshortcuts":"T",onClick:l.toggleTemplate,children:[u.jsx(Gp,{open:l.showTemplate,show:"View template",hide:"Hide template"})," ",u.jsx(yr,{children:"T"})]}),u.jsxs("button",{type:"button",className:k.primary,"aria-expanded":l.showProblems,"aria-keyshortcuts":"P",onClick:l.toggleProblems,children:[u.jsx(Gp,{open:l.showProblems,show:"View problems",hide:"Hide problems"})," ",u.jsx(yr,{children:"P"})]})]}),l.showTemplate&&u.jsx(o4,{leaf:R}),l.showProblems&&u.jsx(l4,{leaf:R})]},R.id),u.jsx(tf,{run:l})]})},O=()=>u.jsxs(u.Fragment,{children:[u.jsx(co,{run:l,label:"Procedure",value:"Fault"}),u.jsxs("div",{className:k.body,children:[u.jsx("h2",{ref:l.stageRef,tabIndex:-1,className:k.question,children:"This path leads nowhere"}),u.jsx("p",{className:k.lead,children:"The cue you picked has no next check. Reset and run the procedure again."})]},"broken"),u.jsx(tf,{run:l})]});let C;return l.started?l.leaf?C=S(l.leaf):l.node?C=c(l.node):C=O():C=f(),l.mode==="map"?u.jsx("div",{className:Gn(k.finder,k.mapMode),children:u.jsx(B.Suspense,{fallback:u.jsx(_4,{run:l}),children:d?u.jsx(v4,{run:l}):u.jsx(g4,{run:l})})}):u.jsxs("div",{className:k.finder,children:[d?u.jsx(w4,{run:l}):u.jsx(OE,{run:l}),u.jsx("section",{className:k.card,"aria-label":"Procedure",children:C})]})}const S4="1234567890",Ip=l=>{const d=`#${Ei(l)}`;window.location.hash!==d&&(window.history.replaceState({},"",d),window.dispatchEvent(new Event(ho)))};function E4(){const l=d=>{Ip(d),po(`#${Ei(d)}`,cf()-2)};return B.useEffect(()=>{const d=new Set,f=new IntersectionObserver(c=>{for(const O of c){const C=O.target.id.replace("pareto-","");O.isIntersecting?d.add(C):d.delete(C)}const S=Fa.find(O=>d.has(O.id));S&&Ip(S.id)},{rootMargin:"-25% 0px -65% 0px"});return Fa.forEach(c=>{const S=document.getElementById(Ei(c.id));S&&f.observe(S)}),()=>f.disconnect()},[]),B.useEffect(()=>{const d=f=>{const c=f.target;if(c.closest("input, textarea, select, [contenteditable]")||f.metaKey||f.ctrlKey||f.altKey)return;const S=S4.indexOf(f.key);S>=0&&S<Fa.length&&(c.closest("#sidebar-sections")&&c.blur(),l(Fa[S].id))};return window.addEventListener("keydown",d),()=>window.removeEventListener("keydown",d)},[]),u.jsx("div",{className:ie.root,children:u.jsxs("div",{className:ie.a,children:[u.jsxs("header",{className:ie.aHead,children:[u.jsx("h2",{className:ie.h2,children:"The Pareto Set"}),u.jsx("p",{className:ie.lede,children:B2}),u.jsx("p",{className:ie.origin,children:H2}),u.jsxs("dl",{className:ie.aStats,children:[u.jsxs("div",{children:[u.jsx("dt",{children:"Problems"}),u.jsx("dd",{children:ro.total})]}),u.jsxs("div",{children:[u.jsx("dt",{children:"Patterns"}),u.jsx("dd",{children:ro.patterns})]}),u.jsxs("div",{children:[u.jsx("dt",{children:"Easy"}),u.jsx("dd",{children:ro.easy})]}),u.jsxs("div",{children:[u.jsx("dt",{children:"Medium"}),u.jsx("dd",{children:ro.medium})]})]})]}),Fa.map(d=>u.jsxs("section",{id:Ei(d.id),className:ie.aSection,"aria-labelledby":`${Ei(d.id)}-h`,children:[u.jsxs("div",{className:ie.aStrip,children:[u.jsx("h3",{id:`${Ei(d.id)}-h`,className:ie.h3,children:d.name}),u.jsx("p",{children:d.why}),u.jsxs("span",{className:ie.aCount,children:[d.problems.length," problems"]})]}),u.jsx("ol",{className:ie.aRows,children:d.problems.map(f=>u.jsxs("li",{className:ie.aRow,children:[u.jsx("span",{className:ie.aNum,children:f.n}),u.jsxs("span",{className:ie.aText,children:[u.jsxs("a",{href:l2(f.slug),target:"_blank",rel:"noopener noreferrer",className:ie.aLink,children:[f.name,u.jsx("span",{className:ie.srOnly,children:" on LeetCode (opens in a new tab)"})]}),u.jsx("span",{className:ie.aMove,children:f.ask})]}),u.jsxs("span",{className:ie.aLc,children:["LC ",f.lc]}),u.jsx(Y2,{d:f.difficulty}),u.jsx(U2,{})]},f.slug))})]},d.id))]})})}const T4=B.lazy(()=>Ns(()=>import("./Cheatsheet-Dja32uKf.js"),__vite__mapDeps([7,8])));function N4(){const{isSidebarOpen:l}=uf(),{view:d}=mo(),f=Gn(Dp.main,(!l||d==="finder")&&Dp.sidebarHidden);return u.jsx("main",{className:f,children:d==="finder"?u.jsx(x4,{}):d==="pareto"?u.jsx(E4,{}):u.jsx(B.Suspense,{fallback:null,children:u.jsx(T4,{})})})}function k4(){return u.jsx(fo.StrictMode,{children:u.jsx(Zv,{children:u.jsx(Jv,{children:u.jsx(Pv,{children:u.jsxs("div",{className:"App",children:[u.jsx(Q2,{}),u.jsx(N4,{})]})})})})})}Qv.createRoot(document.getElementById("root")).render(u.jsx(k4,{}));export{e2 as B,yr as K,of as L,A4 as M,t2 as R,sf as T,i2 as a,fo as b,B as c,Gn as d,n2 as e,o4 as f,$S as g,a2 as i,u as j,lf as r,Ti as t};
