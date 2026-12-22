(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var G0={exports:{}},Pc={},W0={exports:{}},Ve={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var La=Symbol.for("react.element"),J_=Symbol.for("react.portal"),ex=Symbol.for("react.fragment"),tx=Symbol.for("react.strict_mode"),nx=Symbol.for("react.profiler"),ix=Symbol.for("react.provider"),rx=Symbol.for("react.context"),sx=Symbol.for("react.forward_ref"),ox=Symbol.for("react.suspense"),ax=Symbol.for("react.memo"),lx=Symbol.for("react.lazy"),pp=Symbol.iterator;function cx(n){return n===null||typeof n!="object"?null:(n=pp&&n[pp]||n["@@iterator"],typeof n=="function"?n:null)}var X0={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},j0=Object.assign,Y0={};function So(n,e,t){this.props=n,this.context=e,this.refs=Y0,this.updater=t||X0}So.prototype.isReactComponent={};So.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};So.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function $0(){}$0.prototype=So.prototype;function jf(n,e,t){this.props=n,this.context=e,this.refs=Y0,this.updater=t||X0}var Yf=jf.prototype=new $0;Yf.constructor=jf;j0(Yf,So.prototype);Yf.isPureReactComponent=!0;var mp=Array.isArray,q0=Object.prototype.hasOwnProperty,$f={current:null},K0={key:!0,ref:!0,__self:!0,__source:!0};function Z0(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)q0.call(e,i)&&!K0.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:La,type:n,key:s,ref:o,props:r,_owner:$f.current}}function ux(n,e){return{$$typeof:La,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function qf(n){return typeof n=="object"&&n!==null&&n.$$typeof===La}function hx(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var gp=/\/+/g;function Jc(n,e){return typeof n=="object"&&n!==null&&n.key!=null?hx(""+n.key):e.toString(36)}function Ul(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case La:case J_:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+Jc(o,0):i,mp(r)?(t="",n!=null&&(t=n.replace(gp,"$&/")+"/"),Ul(r,e,t,"",function(c){return c})):r!=null&&(qf(r)&&(r=ux(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(gp,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",mp(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+Jc(s,a);o+=Ul(s,e,t,l,r)}else if(l=cx(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+Jc(s,a++),o+=Ul(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Ga(n,e,t){if(n==null)return n;var i=[],r=0;return Ul(n,i,"","",function(s){return e.call(t,s,r++)}),i}function fx(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var un={current:null},Fl={transition:null},dx={ReactCurrentDispatcher:un,ReactCurrentBatchConfig:Fl,ReactCurrentOwner:$f};function Q0(){throw Error("act(...) is not supported in production builds of React.")}Ve.Children={map:Ga,forEach:function(n,e,t){Ga(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return Ga(n,function(){e++}),e},toArray:function(n){return Ga(n,function(e){return e})||[]},only:function(n){if(!qf(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};Ve.Component=So;Ve.Fragment=ex;Ve.Profiler=nx;Ve.PureComponent=jf;Ve.StrictMode=tx;Ve.Suspense=ox;Ve.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=dx;Ve.act=Q0;Ve.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=j0({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=$f.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)q0.call(e,l)&&!K0.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];i.children=a}return{$$typeof:La,type:n.type,key:r,ref:s,props:i,_owner:o}};Ve.createContext=function(n){return n={$$typeof:rx,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:ix,_context:n},n.Consumer=n};Ve.createElement=Z0;Ve.createFactory=function(n){var e=Z0.bind(null,n);return e.type=n,e};Ve.createRef=function(){return{current:null}};Ve.forwardRef=function(n){return{$$typeof:sx,render:n}};Ve.isValidElement=qf;Ve.lazy=function(n){return{$$typeof:lx,_payload:{_status:-1,_result:n},_init:fx}};Ve.memo=function(n,e){return{$$typeof:ax,type:n,compare:e===void 0?null:e}};Ve.startTransition=function(n){var e=Fl.transition;Fl.transition={};try{n()}finally{Fl.transition=e}};Ve.unstable_act=Q0;Ve.useCallback=function(n,e){return un.current.useCallback(n,e)};Ve.useContext=function(n){return un.current.useContext(n)};Ve.useDebugValue=function(){};Ve.useDeferredValue=function(n){return un.current.useDeferredValue(n)};Ve.useEffect=function(n,e){return un.current.useEffect(n,e)};Ve.useId=function(){return un.current.useId()};Ve.useImperativeHandle=function(n,e,t){return un.current.useImperativeHandle(n,e,t)};Ve.useInsertionEffect=function(n,e){return un.current.useInsertionEffect(n,e)};Ve.useLayoutEffect=function(n,e){return un.current.useLayoutEffect(n,e)};Ve.useMemo=function(n,e){return un.current.useMemo(n,e)};Ve.useReducer=function(n,e,t){return un.current.useReducer(n,e,t)};Ve.useRef=function(n){return un.current.useRef(n)};Ve.useState=function(n){return un.current.useState(n)};Ve.useSyncExternalStore=function(n,e,t){return un.current.useSyncExternalStore(n,e,t)};Ve.useTransition=function(){return un.current.useTransition()};Ve.version="18.3.1";W0.exports=Ve;var bn=W0.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var px=bn,mx=Symbol.for("react.element"),gx=Symbol.for("react.fragment"),vx=Object.prototype.hasOwnProperty,_x=px.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,xx={key:!0,ref:!0,__self:!0,__source:!0};function J0(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)vx.call(e,i)&&!xx.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:mx,type:n,key:s,ref:o,props:r,_owner:_x.current}}Pc.Fragment=gx;Pc.jsx=J0;Pc.jsxs=J0;G0.exports=Pc;var L=G0.exports,eg={exports:{}},In={},tg={exports:{}},ng={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(D,X){var Z=D.length;D.push(X);e:for(;0<Z;){var ae=Z-1>>>1,Se=D[ae];if(0<r(Se,X))D[ae]=X,D[Z]=Se,Z=ae;else break e}}function t(D){return D.length===0?null:D[0]}function i(D){if(D.length===0)return null;var X=D[0],Z=D.pop();if(Z!==X){D[0]=Z;e:for(var ae=0,Se=D.length,Qe=Se>>>1;ae<Qe;){var W=2*(ae+1)-1,ne=D[W],me=W+1,oe=D[me];if(0>r(ne,Z))me<Se&&0>r(oe,ne)?(D[ae]=oe,D[me]=Z,ae=me):(D[ae]=ne,D[W]=Z,ae=W);else if(me<Se&&0>r(oe,Z))D[ae]=oe,D[me]=Z,ae=me;else break e}}return X}function r(D,X){var Z=D.sortIndex-X.sortIndex;return Z!==0?Z:D.id-X.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],c=[],u=1,f=null,d=3,p=!1,v=!1,_=!1,g=typeof setTimeout=="function"?setTimeout:null,h=typeof clearTimeout=="function"?clearTimeout:null,m=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function x(D){for(var X=t(c);X!==null;){if(X.callback===null)i(c);else if(X.startTime<=D)i(c),X.sortIndex=X.expirationTime,e(l,X);else break;X=t(c)}}function y(D){if(_=!1,x(D),!v)if(t(l)!==null)v=!0,j(C);else{var X=t(c);X!==null&&J(y,X.startTime-D)}}function C(D,X){v=!1,_&&(_=!1,h(R),R=-1),p=!0;var Z=d;try{for(x(X),f=t(l);f!==null&&(!(f.expirationTime>X)||D&&!P());){var ae=f.callback;if(typeof ae=="function"){f.callback=null,d=f.priorityLevel;var Se=ae(f.expirationTime<=X);X=n.unstable_now(),typeof Se=="function"?f.callback=Se:f===t(l)&&i(l),x(X)}else i(l);f=t(l)}if(f!==null)var Qe=!0;else{var W=t(c);W!==null&&J(y,W.startTime-X),Qe=!1}return Qe}finally{f=null,d=Z,p=!1}}var T=!1,A=null,R=-1,E=5,M=-1;function P(){return!(n.unstable_now()-M<E)}function V(){if(A!==null){var D=n.unstable_now();M=D;var X=!0;try{X=A(!0,D)}finally{X?B():(T=!1,A=null)}}else T=!1}var B;if(typeof m=="function")B=function(){m(V)};else if(typeof MessageChannel<"u"){var $=new MessageChannel,Q=$.port2;$.port1.onmessage=V,B=function(){Q.postMessage(null)}}else B=function(){g(V,0)};function j(D){A=D,T||(T=!0,B())}function J(D,X){R=g(function(){D(n.unstable_now())},X)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(D){D.callback=null},n.unstable_continueExecution=function(){v||p||(v=!0,j(C))},n.unstable_forceFrameRate=function(D){0>D||125<D?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):E=0<D?Math.floor(1e3/D):5},n.unstable_getCurrentPriorityLevel=function(){return d},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(D){switch(d){case 1:case 2:case 3:var X=3;break;default:X=d}var Z=d;d=X;try{return D()}finally{d=Z}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(D,X){switch(D){case 1:case 2:case 3:case 4:case 5:break;default:D=3}var Z=d;d=D;try{return X()}finally{d=Z}},n.unstable_scheduleCallback=function(D,X,Z){var ae=n.unstable_now();switch(typeof Z=="object"&&Z!==null?(Z=Z.delay,Z=typeof Z=="number"&&0<Z?ae+Z:ae):Z=ae,D){case 1:var Se=-1;break;case 2:Se=250;break;case 5:Se=1073741823;break;case 4:Se=1e4;break;default:Se=5e3}return Se=Z+Se,D={id:u++,callback:X,priorityLevel:D,startTime:Z,expirationTime:Se,sortIndex:-1},Z>ae?(D.sortIndex=Z,e(c,D),t(l)===null&&D===t(c)&&(_?(h(R),R=-1):_=!0,J(y,Z-ae))):(D.sortIndex=Se,e(l,D),v||p||(v=!0,j(C))),D},n.unstable_shouldYield=P,n.unstable_wrapCallback=function(D){var X=d;return function(){var Z=d;d=X;try{return D.apply(this,arguments)}finally{d=Z}}}})(ng);tg.exports=ng;var yx=tg.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Mx=bn,Dn=yx;function te(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var ig=new Set,ha={};function ds(n,e){lo(n,e),lo(n+"Capture",e)}function lo(n,e){for(ha[n]=e,n=0;n<e.length;n++)ig.add(e[n])}var Gi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ah=Object.prototype.hasOwnProperty,Sx=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,vp={},_p={};function Ex(n){return ah.call(_p,n)?!0:ah.call(vp,n)?!1:Sx.test(n)?_p[n]=!0:(vp[n]=!0,!1)}function wx(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function Tx(n,e,t,i){if(e===null||typeof e>"u"||wx(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function hn(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var Yt={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){Yt[n]=new hn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];Yt[e]=new hn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){Yt[n]=new hn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){Yt[n]=new hn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){Yt[n]=new hn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){Yt[n]=new hn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){Yt[n]=new hn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){Yt[n]=new hn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){Yt[n]=new hn(n,5,!1,n.toLowerCase(),null,!1,!1)});var Kf=/[\-:]([a-z])/g;function Zf(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(Kf,Zf);Yt[e]=new hn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(Kf,Zf);Yt[e]=new hn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(Kf,Zf);Yt[e]=new hn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){Yt[n]=new hn(n,1,!1,n.toLowerCase(),null,!1,!1)});Yt.xlinkHref=new hn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){Yt[n]=new hn(n,1,!1,n.toLowerCase(),null,!0,!0)});function Qf(n,e,t,i){var r=Yt.hasOwnProperty(e)?Yt[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(Tx(e,t,r,i)&&(t=null),i||r===null?Ex(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var Ki=Mx.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Wa=Symbol.for("react.element"),Fs=Symbol.for("react.portal"),ks=Symbol.for("react.fragment"),Jf=Symbol.for("react.strict_mode"),lh=Symbol.for("react.profiler"),rg=Symbol.for("react.provider"),sg=Symbol.for("react.context"),ed=Symbol.for("react.forward_ref"),ch=Symbol.for("react.suspense"),uh=Symbol.for("react.suspense_list"),td=Symbol.for("react.memo"),or=Symbol.for("react.lazy"),og=Symbol.for("react.offscreen"),xp=Symbol.iterator;function Lo(n){return n===null||typeof n!="object"?null:(n=xp&&n[xp]||n["@@iterator"],typeof n=="function"?n:null)}var wt=Object.assign,eu;function qo(n){if(eu===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);eu=e&&e[1]||""}return`
`+eu+n}var tu=!1;function nu(n,e){if(!n||tu)return"";tu=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(n,[],e)}else{try{e.call()}catch(c){i=c}n.call(e.prototype)}else{try{throw Error()}catch(c){i=c}n()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{tu=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?qo(n):""}function Ax(n){switch(n.tag){case 5:return qo(n.type);case 16:return qo("Lazy");case 13:return qo("Suspense");case 19:return qo("SuspenseList");case 0:case 2:case 15:return n=nu(n.type,!1),n;case 11:return n=nu(n.type.render,!1),n;case 1:return n=nu(n.type,!0),n;default:return""}}function hh(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case ks:return"Fragment";case Fs:return"Portal";case lh:return"Profiler";case Jf:return"StrictMode";case ch:return"Suspense";case uh:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case sg:return(n.displayName||"Context")+".Consumer";case rg:return(n._context.displayName||"Context")+".Provider";case ed:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case td:return e=n.displayName||null,e!==null?e:hh(n.type)||"Memo";case or:e=n._payload,n=n._init;try{return hh(n(e))}catch{}}return null}function bx(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return hh(e);case 8:return e===Jf?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Tr(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function ag(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Cx(n){var e=ag(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function Xa(n){n._valueTracker||(n._valueTracker=Cx(n))}function lg(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=ag(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function ic(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function fh(n,e){var t=e.checked;return wt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function yp(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=Tr(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function cg(n,e){e=e.checked,e!=null&&Qf(n,"checked",e,!1)}function dh(n,e){cg(n,e);var t=Tr(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?ph(n,e.type,t):e.hasOwnProperty("defaultValue")&&ph(n,e.type,Tr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function Mp(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function ph(n,e,t){(e!=="number"||ic(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var Ko=Array.isArray;function Qs(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+Tr(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function mh(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(te(91));return wt({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Sp(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(te(92));if(Ko(t)){if(1<t.length)throw Error(te(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:Tr(t)}}function ug(n,e){var t=Tr(e.value),i=Tr(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function Ep(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function hg(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function gh(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?hg(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var ja,fg=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(ja=ja||document.createElement("div"),ja.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=ja.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function fa(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var ta={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Rx=["Webkit","ms","Moz","O"];Object.keys(ta).forEach(function(n){Rx.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),ta[e]=ta[n]})});function dg(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||ta.hasOwnProperty(n)&&ta[n]?(""+e).trim():e+"px"}function pg(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=dg(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var Px=wt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function vh(n,e){if(e){if(Px[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(te(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(te(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(te(61))}if(e.style!=null&&typeof e.style!="object")throw Error(te(62))}}function _h(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var xh=null;function nd(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var yh=null,Js=null,eo=null;function wp(n){if(n=Na(n)){if(typeof yh!="function")throw Error(te(280));var e=n.stateNode;e&&(e=Uc(e),yh(n.stateNode,n.type,e))}}function mg(n){Js?eo?eo.push(n):eo=[n]:Js=n}function gg(){if(Js){var n=Js,e=eo;if(eo=Js=null,wp(n),e)for(n=0;n<e.length;n++)wp(e[n])}}function vg(n,e){return n(e)}function _g(){}var iu=!1;function xg(n,e,t){if(iu)return n(e,t);iu=!0;try{return vg(n,e,t)}finally{iu=!1,(Js!==null||eo!==null)&&(_g(),gg())}}function da(n,e){var t=n.stateNode;if(t===null)return null;var i=Uc(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(te(231,e,typeof t));return t}var Mh=!1;if(Gi)try{var Do={};Object.defineProperty(Do,"passive",{get:function(){Mh=!0}}),window.addEventListener("test",Do,Do),window.removeEventListener("test",Do,Do)}catch{Mh=!1}function Lx(n,e,t,i,r,s,o,a,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(t,c)}catch(u){this.onError(u)}}var na=!1,rc=null,sc=!1,Sh=null,Dx={onError:function(n){na=!0,rc=n}};function Ix(n,e,t,i,r,s,o,a,l){na=!1,rc=null,Lx.apply(Dx,arguments)}function Nx(n,e,t,i,r,s,o,a,l){if(Ix.apply(this,arguments),na){if(na){var c=rc;na=!1,rc=null}else throw Error(te(198));sc||(sc=!0,Sh=c)}}function ps(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function yg(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function Tp(n){if(ps(n)!==n)throw Error(te(188))}function Ux(n){var e=n.alternate;if(!e){if(e=ps(n),e===null)throw Error(te(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return Tp(r),n;if(s===i)return Tp(r),e;s=s.sibling}throw Error(te(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(te(189))}}if(t.alternate!==i)throw Error(te(190))}if(t.tag!==3)throw Error(te(188));return t.stateNode.current===t?n:e}function Mg(n){return n=Ux(n),n!==null?Sg(n):null}function Sg(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=Sg(n);if(e!==null)return e;n=n.sibling}return null}var Eg=Dn.unstable_scheduleCallback,Ap=Dn.unstable_cancelCallback,Fx=Dn.unstable_shouldYield,kx=Dn.unstable_requestPaint,Dt=Dn.unstable_now,zx=Dn.unstable_getCurrentPriorityLevel,id=Dn.unstable_ImmediatePriority,wg=Dn.unstable_UserBlockingPriority,oc=Dn.unstable_NormalPriority,Ox=Dn.unstable_LowPriority,Tg=Dn.unstable_IdlePriority,Lc=null,Ei=null;function Bx(n){if(Ei&&typeof Ei.onCommitFiberRoot=="function")try{Ei.onCommitFiberRoot(Lc,n,void 0,(n.current.flags&128)===128)}catch{}}var li=Math.clz32?Math.clz32:Gx,Hx=Math.log,Vx=Math.LN2;function Gx(n){return n>>>=0,n===0?32:31-(Hx(n)/Vx|0)|0}var Ya=64,$a=4194304;function Zo(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function ac(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=Zo(a):(s&=o,s!==0&&(i=Zo(s)))}else o=t&~r,o!==0?i=Zo(o):s!==0&&(i=Zo(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-li(e),r=1<<t,i|=n[t],e&=~r;return i}function Wx(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Xx(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-li(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=Wx(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function Eh(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Ag(){var n=Ya;return Ya<<=1,!(Ya&4194240)&&(Ya=64),n}function ru(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function Da(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-li(e),n[e]=t}function jx(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-li(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function rd(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-li(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var at=0;function bg(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var Cg,sd,Rg,Pg,Lg,wh=!1,qa=[],mr=null,gr=null,vr=null,pa=new Map,ma=new Map,lr=[],Yx="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function bp(n,e){switch(n){case"focusin":case"focusout":mr=null;break;case"dragenter":case"dragleave":gr=null;break;case"mouseover":case"mouseout":vr=null;break;case"pointerover":case"pointerout":pa.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":ma.delete(e.pointerId)}}function Io(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Na(e),e!==null&&sd(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function $x(n,e,t,i,r){switch(e){case"focusin":return mr=Io(mr,n,e,t,i,r),!0;case"dragenter":return gr=Io(gr,n,e,t,i,r),!0;case"mouseover":return vr=Io(vr,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return pa.set(s,Io(pa.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,ma.set(s,Io(ma.get(s)||null,n,e,t,i,r)),!0}return!1}function Dg(n){var e=Kr(n.target);if(e!==null){var t=ps(e);if(t!==null){if(e=t.tag,e===13){if(e=yg(t),e!==null){n.blockedOn=e,Lg(n.priority,function(){Rg(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function kl(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=Th(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);xh=i,t.target.dispatchEvent(i),xh=null}else return e=Na(t),e!==null&&sd(e),n.blockedOn=t,!1;e.shift()}return!0}function Cp(n,e,t){kl(n)&&t.delete(e)}function qx(){wh=!1,mr!==null&&kl(mr)&&(mr=null),gr!==null&&kl(gr)&&(gr=null),vr!==null&&kl(vr)&&(vr=null),pa.forEach(Cp),ma.forEach(Cp)}function No(n,e){n.blockedOn===e&&(n.blockedOn=null,wh||(wh=!0,Dn.unstable_scheduleCallback(Dn.unstable_NormalPriority,qx)))}function ga(n){function e(r){return No(r,n)}if(0<qa.length){No(qa[0],n);for(var t=1;t<qa.length;t++){var i=qa[t];i.blockedOn===n&&(i.blockedOn=null)}}for(mr!==null&&No(mr,n),gr!==null&&No(gr,n),vr!==null&&No(vr,n),pa.forEach(e),ma.forEach(e),t=0;t<lr.length;t++)i=lr[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<lr.length&&(t=lr[0],t.blockedOn===null);)Dg(t),t.blockedOn===null&&lr.shift()}var to=Ki.ReactCurrentBatchConfig,lc=!0;function Kx(n,e,t,i){var r=at,s=to.transition;to.transition=null;try{at=1,od(n,e,t,i)}finally{at=r,to.transition=s}}function Zx(n,e,t,i){var r=at,s=to.transition;to.transition=null;try{at=4,od(n,e,t,i)}finally{at=r,to.transition=s}}function od(n,e,t,i){if(lc){var r=Th(n,e,t,i);if(r===null)pu(n,e,i,cc,t),bp(n,i);else if($x(r,n,e,t,i))i.stopPropagation();else if(bp(n,i),e&4&&-1<Yx.indexOf(n)){for(;r!==null;){var s=Na(r);if(s!==null&&Cg(s),s=Th(n,e,t,i),s===null&&pu(n,e,i,cc,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else pu(n,e,i,null,t)}}var cc=null;function Th(n,e,t,i){if(cc=null,n=nd(i),n=Kr(n),n!==null)if(e=ps(n),e===null)n=null;else if(t=e.tag,t===13){if(n=yg(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return cc=n,null}function Ig(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(zx()){case id:return 1;case wg:return 4;case oc:case Ox:return 16;case Tg:return 536870912;default:return 16}default:return 16}}var hr=null,ad=null,zl=null;function Ng(){if(zl)return zl;var n,e=ad,t=e.length,i,r="value"in hr?hr.value:hr.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return zl=r.slice(n,1<i?1-i:void 0)}function Ol(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function Ka(){return!0}function Rp(){return!1}function Nn(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Ka:Rp,this.isPropagationStopped=Rp,this}return wt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Ka)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Ka)},persist:function(){},isPersistent:Ka}),e}var Eo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ld=Nn(Eo),Ia=wt({},Eo,{view:0,detail:0}),Qx=Nn(Ia),su,ou,Uo,Dc=wt({},Ia,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:cd,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Uo&&(Uo&&n.type==="mousemove"?(su=n.screenX-Uo.screenX,ou=n.screenY-Uo.screenY):ou=su=0,Uo=n),su)},movementY:function(n){return"movementY"in n?n.movementY:ou}}),Pp=Nn(Dc),Jx=wt({},Dc,{dataTransfer:0}),ey=Nn(Jx),ty=wt({},Ia,{relatedTarget:0}),au=Nn(ty),ny=wt({},Eo,{animationName:0,elapsedTime:0,pseudoElement:0}),iy=Nn(ny),ry=wt({},Eo,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),sy=Nn(ry),oy=wt({},Eo,{data:0}),Lp=Nn(oy),ay={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ly={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},cy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function uy(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=cy[n])?!!e[n]:!1}function cd(){return uy}var hy=wt({},Ia,{key:function(n){if(n.key){var e=ay[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=Ol(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?ly[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:cd,charCode:function(n){return n.type==="keypress"?Ol(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Ol(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),fy=Nn(hy),dy=wt({},Dc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Dp=Nn(dy),py=wt({},Ia,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:cd}),my=Nn(py),gy=wt({},Eo,{propertyName:0,elapsedTime:0,pseudoElement:0}),vy=Nn(gy),_y=wt({},Dc,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),xy=Nn(_y),yy=[9,13,27,32],ud=Gi&&"CompositionEvent"in window,ia=null;Gi&&"documentMode"in document&&(ia=document.documentMode);var My=Gi&&"TextEvent"in window&&!ia,Ug=Gi&&(!ud||ia&&8<ia&&11>=ia),Ip=" ",Np=!1;function Fg(n,e){switch(n){case"keyup":return yy.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function kg(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var zs=!1;function Sy(n,e){switch(n){case"compositionend":return kg(e);case"keypress":return e.which!==32?null:(Np=!0,Ip);case"textInput":return n=e.data,n===Ip&&Np?null:n;default:return null}}function Ey(n,e){if(zs)return n==="compositionend"||!ud&&Fg(n,e)?(n=Ng(),zl=ad=hr=null,zs=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Ug&&e.locale!=="ko"?null:e.data;default:return null}}var wy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Up(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!wy[n.type]:e==="textarea"}function zg(n,e,t,i){mg(i),e=uc(e,"onChange"),0<e.length&&(t=new ld("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var ra=null,va=null;function Ty(n){qg(n,0)}function Ic(n){var e=Hs(n);if(lg(e))return n}function Ay(n,e){if(n==="change")return e}var Og=!1;if(Gi){var lu;if(Gi){var cu="oninput"in document;if(!cu){var Fp=document.createElement("div");Fp.setAttribute("oninput","return;"),cu=typeof Fp.oninput=="function"}lu=cu}else lu=!1;Og=lu&&(!document.documentMode||9<document.documentMode)}function kp(){ra&&(ra.detachEvent("onpropertychange",Bg),va=ra=null)}function Bg(n){if(n.propertyName==="value"&&Ic(va)){var e=[];zg(e,va,n,nd(n)),xg(Ty,e)}}function by(n,e,t){n==="focusin"?(kp(),ra=e,va=t,ra.attachEvent("onpropertychange",Bg)):n==="focusout"&&kp()}function Cy(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Ic(va)}function Ry(n,e){if(n==="click")return Ic(e)}function Py(n,e){if(n==="input"||n==="change")return Ic(e)}function Ly(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var hi=typeof Object.is=="function"?Object.is:Ly;function _a(n,e){if(hi(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!ah.call(e,r)||!hi(n[r],e[r]))return!1}return!0}function zp(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Op(n,e){var t=zp(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=zp(t)}}function Hg(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?Hg(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function Vg(){for(var n=window,e=ic();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=ic(n.document)}return e}function hd(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function Dy(n){var e=Vg(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&Hg(t.ownerDocument.documentElement,t)){if(i!==null&&hd(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=Op(t,s);var o=Op(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var Iy=Gi&&"documentMode"in document&&11>=document.documentMode,Os=null,Ah=null,sa=null,bh=!1;function Bp(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;bh||Os==null||Os!==ic(i)||(i=Os,"selectionStart"in i&&hd(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),sa&&_a(sa,i)||(sa=i,i=uc(Ah,"onSelect"),0<i.length&&(e=new ld("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=Os)))}function Za(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var Bs={animationend:Za("Animation","AnimationEnd"),animationiteration:Za("Animation","AnimationIteration"),animationstart:Za("Animation","AnimationStart"),transitionend:Za("Transition","TransitionEnd")},uu={},Gg={};Gi&&(Gg=document.createElement("div").style,"AnimationEvent"in window||(delete Bs.animationend.animation,delete Bs.animationiteration.animation,delete Bs.animationstart.animation),"TransitionEvent"in window||delete Bs.transitionend.transition);function Nc(n){if(uu[n])return uu[n];if(!Bs[n])return n;var e=Bs[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in Gg)return uu[n]=e[t];return n}var Wg=Nc("animationend"),Xg=Nc("animationiteration"),jg=Nc("animationstart"),Yg=Nc("transitionend"),$g=new Map,Hp="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Cr(n,e){$g.set(n,e),ds(e,[n])}for(var hu=0;hu<Hp.length;hu++){var fu=Hp[hu],Ny=fu.toLowerCase(),Uy=fu[0].toUpperCase()+fu.slice(1);Cr(Ny,"on"+Uy)}Cr(Wg,"onAnimationEnd");Cr(Xg,"onAnimationIteration");Cr(jg,"onAnimationStart");Cr("dblclick","onDoubleClick");Cr("focusin","onFocus");Cr("focusout","onBlur");Cr(Yg,"onTransitionEnd");lo("onMouseEnter",["mouseout","mouseover"]);lo("onMouseLeave",["mouseout","mouseover"]);lo("onPointerEnter",["pointerout","pointerover"]);lo("onPointerLeave",["pointerout","pointerover"]);ds("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ds("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ds("onBeforeInput",["compositionend","keypress","textInput","paste"]);ds("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ds("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ds("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Qo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Fy=new Set("cancel close invalid load scroll toggle".split(" ").concat(Qo));function Vp(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,Nx(i,e,void 0,n),n.currentTarget=null}function qg(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;Vp(r,a,c),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,c=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;Vp(r,a,c),s=l}}}if(sc)throw n=Sh,sc=!1,Sh=null,n}function vt(n,e){var t=e[Dh];t===void 0&&(t=e[Dh]=new Set);var i=n+"__bubble";t.has(i)||(Kg(e,n,2,!1),t.add(i))}function du(n,e,t){var i=0;e&&(i|=4),Kg(t,n,i,e)}var Qa="_reactListening"+Math.random().toString(36).slice(2);function xa(n){if(!n[Qa]){n[Qa]=!0,ig.forEach(function(t){t!=="selectionchange"&&(Fy.has(t)||du(t,!1,n),du(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Qa]||(e[Qa]=!0,du("selectionchange",!1,e))}}function Kg(n,e,t,i){switch(Ig(e)){case 1:var r=Kx;break;case 4:r=Zx;break;default:r=od}t=r.bind(null,e,t,n),r=void 0,!Mh||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function pu(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=Kr(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}xg(function(){var c=s,u=nd(t),f=[];e:{var d=$g.get(n);if(d!==void 0){var p=ld,v=n;switch(n){case"keypress":if(Ol(t)===0)break e;case"keydown":case"keyup":p=fy;break;case"focusin":v="focus",p=au;break;case"focusout":v="blur",p=au;break;case"beforeblur":case"afterblur":p=au;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=Pp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=ey;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=my;break;case Wg:case Xg:case jg:p=iy;break;case Yg:p=vy;break;case"scroll":p=Qx;break;case"wheel":p=xy;break;case"copy":case"cut":case"paste":p=sy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=Dp}var _=(e&4)!==0,g=!_&&n==="scroll",h=_?d!==null?d+"Capture":null:d;_=[];for(var m=c,x;m!==null;){x=m;var y=x.stateNode;if(x.tag===5&&y!==null&&(x=y,h!==null&&(y=da(m,h),y!=null&&_.push(ya(m,y,x)))),g)break;m=m.return}0<_.length&&(d=new p(d,v,null,t,u),f.push({event:d,listeners:_}))}}if(!(e&7)){e:{if(d=n==="mouseover"||n==="pointerover",p=n==="mouseout"||n==="pointerout",d&&t!==xh&&(v=t.relatedTarget||t.fromElement)&&(Kr(v)||v[Wi]))break e;if((p||d)&&(d=u.window===u?u:(d=u.ownerDocument)?d.defaultView||d.parentWindow:window,p?(v=t.relatedTarget||t.toElement,p=c,v=v?Kr(v):null,v!==null&&(g=ps(v),v!==g||v.tag!==5&&v.tag!==6)&&(v=null)):(p=null,v=c),p!==v)){if(_=Pp,y="onMouseLeave",h="onMouseEnter",m="mouse",(n==="pointerout"||n==="pointerover")&&(_=Dp,y="onPointerLeave",h="onPointerEnter",m="pointer"),g=p==null?d:Hs(p),x=v==null?d:Hs(v),d=new _(y,m+"leave",p,t,u),d.target=g,d.relatedTarget=x,y=null,Kr(u)===c&&(_=new _(h,m+"enter",v,t,u),_.target=x,_.relatedTarget=g,y=_),g=y,p&&v)t:{for(_=p,h=v,m=0,x=_;x;x=_s(x))m++;for(x=0,y=h;y;y=_s(y))x++;for(;0<m-x;)_=_s(_),m--;for(;0<x-m;)h=_s(h),x--;for(;m--;){if(_===h||h!==null&&_===h.alternate)break t;_=_s(_),h=_s(h)}_=null}else _=null;p!==null&&Gp(f,d,p,_,!1),v!==null&&g!==null&&Gp(f,g,v,_,!0)}}e:{if(d=c?Hs(c):window,p=d.nodeName&&d.nodeName.toLowerCase(),p==="select"||p==="input"&&d.type==="file")var C=Ay;else if(Up(d))if(Og)C=Py;else{C=Cy;var T=by}else(p=d.nodeName)&&p.toLowerCase()==="input"&&(d.type==="checkbox"||d.type==="radio")&&(C=Ry);if(C&&(C=C(n,c))){zg(f,C,t,u);break e}T&&T(n,d,c),n==="focusout"&&(T=d._wrapperState)&&T.controlled&&d.type==="number"&&ph(d,"number",d.value)}switch(T=c?Hs(c):window,n){case"focusin":(Up(T)||T.contentEditable==="true")&&(Os=T,Ah=c,sa=null);break;case"focusout":sa=Ah=Os=null;break;case"mousedown":bh=!0;break;case"contextmenu":case"mouseup":case"dragend":bh=!1,Bp(f,t,u);break;case"selectionchange":if(Iy)break;case"keydown":case"keyup":Bp(f,t,u)}var A;if(ud)e:{switch(n){case"compositionstart":var R="onCompositionStart";break e;case"compositionend":R="onCompositionEnd";break e;case"compositionupdate":R="onCompositionUpdate";break e}R=void 0}else zs?Fg(n,t)&&(R="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(R="onCompositionStart");R&&(Ug&&t.locale!=="ko"&&(zs||R!=="onCompositionStart"?R==="onCompositionEnd"&&zs&&(A=Ng()):(hr=u,ad="value"in hr?hr.value:hr.textContent,zs=!0)),T=uc(c,R),0<T.length&&(R=new Lp(R,n,null,t,u),f.push({event:R,listeners:T}),A?R.data=A:(A=kg(t),A!==null&&(R.data=A)))),(A=My?Sy(n,t):Ey(n,t))&&(c=uc(c,"onBeforeInput"),0<c.length&&(u=new Lp("onBeforeInput","beforeinput",null,t,u),f.push({event:u,listeners:c}),u.data=A))}qg(f,e)})}function ya(n,e,t){return{instance:n,listener:e,currentTarget:t}}function uc(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=da(n,t),s!=null&&i.unshift(ya(n,s,r)),s=da(n,e),s!=null&&i.push(ya(n,s,r))),n=n.return}return i}function _s(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Gp(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,c=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&c!==null&&(a=c,r?(l=da(t,s),l!=null&&o.unshift(ya(t,l,a))):r||(l=da(t,s),l!=null&&o.push(ya(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var ky=/\r\n?/g,zy=/\u0000|\uFFFD/g;function Wp(n){return(typeof n=="string"?n:""+n).replace(ky,`
`).replace(zy,"")}function Ja(n,e,t){if(e=Wp(e),Wp(n)!==e&&t)throw Error(te(425))}function hc(){}var Ch=null,Rh=null;function Ph(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Lh=typeof setTimeout=="function"?setTimeout:void 0,Oy=typeof clearTimeout=="function"?clearTimeout:void 0,Xp=typeof Promise=="function"?Promise:void 0,By=typeof queueMicrotask=="function"?queueMicrotask:typeof Xp<"u"?function(n){return Xp.resolve(null).then(n).catch(Hy)}:Lh;function Hy(n){setTimeout(function(){throw n})}function mu(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),ga(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);ga(e)}function _r(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function jp(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var wo=Math.random().toString(36).slice(2),_i="__reactFiber$"+wo,Ma="__reactProps$"+wo,Wi="__reactContainer$"+wo,Dh="__reactEvents$"+wo,Vy="__reactListeners$"+wo,Gy="__reactHandles$"+wo;function Kr(n){var e=n[_i];if(e)return e;for(var t=n.parentNode;t;){if(e=t[Wi]||t[_i]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=jp(n);n!==null;){if(t=n[_i])return t;n=jp(n)}return e}n=t,t=n.parentNode}return null}function Na(n){return n=n[_i]||n[Wi],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Hs(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(te(33))}function Uc(n){return n[Ma]||null}var Ih=[],Vs=-1;function Rr(n){return{current:n}}function xt(n){0>Vs||(n.current=Ih[Vs],Ih[Vs]=null,Vs--)}function dt(n,e){Vs++,Ih[Vs]=n.current,n.current=e}var Ar={},nn=Rr(Ar),_n=Rr(!1),ss=Ar;function co(n,e){var t=n.type.contextTypes;if(!t)return Ar;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function xn(n){return n=n.childContextTypes,n!=null}function fc(){xt(_n),xt(nn)}function Yp(n,e,t){if(nn.current!==Ar)throw Error(te(168));dt(nn,e),dt(_n,t)}function Zg(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(te(108,bx(n)||"Unknown",r));return wt({},t,i)}function dc(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Ar,ss=nn.current,dt(nn,n),dt(_n,_n.current),!0}function $p(n,e,t){var i=n.stateNode;if(!i)throw Error(te(169));t?(n=Zg(n,e,ss),i.__reactInternalMemoizedMergedChildContext=n,xt(_n),xt(nn),dt(nn,n)):xt(_n),dt(_n,t)}var Ui=null,Fc=!1,gu=!1;function Qg(n){Ui===null?Ui=[n]:Ui.push(n)}function Wy(n){Fc=!0,Qg(n)}function Pr(){if(!gu&&Ui!==null){gu=!0;var n=0,e=at;try{var t=Ui;for(at=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}Ui=null,Fc=!1}catch(r){throw Ui!==null&&(Ui=Ui.slice(n+1)),Eg(id,Pr),r}finally{at=e,gu=!1}}return null}var Gs=[],Ws=0,pc=null,mc=0,Bn=[],Hn=0,os=null,zi=1,Oi="";function Gr(n,e){Gs[Ws++]=mc,Gs[Ws++]=pc,pc=n,mc=e}function Jg(n,e,t){Bn[Hn++]=zi,Bn[Hn++]=Oi,Bn[Hn++]=os,os=n;var i=zi;n=Oi;var r=32-li(i)-1;i&=~(1<<r),t+=1;var s=32-li(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,zi=1<<32-li(e)+r|t<<r|i,Oi=s+n}else zi=1<<s|t<<r|i,Oi=n}function fd(n){n.return!==null&&(Gr(n,1),Jg(n,1,0))}function dd(n){for(;n===pc;)pc=Gs[--Ws],Gs[Ws]=null,mc=Gs[--Ws],Gs[Ws]=null;for(;n===os;)os=Bn[--Hn],Bn[Hn]=null,Oi=Bn[--Hn],Bn[Hn]=null,zi=Bn[--Hn],Bn[Hn]=null}var Pn=null,Cn=null,yt=!1,si=null;function ev(n,e){var t=Gn(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function qp(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,Pn=n,Cn=_r(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,Pn=n,Cn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=os!==null?{id:zi,overflow:Oi}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=Gn(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,Pn=n,Cn=null,!0):!1;default:return!1}}function Nh(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Uh(n){if(yt){var e=Cn;if(e){var t=e;if(!qp(n,e)){if(Nh(n))throw Error(te(418));e=_r(t.nextSibling);var i=Pn;e&&qp(n,e)?ev(i,t):(n.flags=n.flags&-4097|2,yt=!1,Pn=n)}}else{if(Nh(n))throw Error(te(418));n.flags=n.flags&-4097|2,yt=!1,Pn=n}}}function Kp(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Pn=n}function el(n){if(n!==Pn)return!1;if(!yt)return Kp(n),yt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!Ph(n.type,n.memoizedProps)),e&&(e=Cn)){if(Nh(n))throw tv(),Error(te(418));for(;e;)ev(n,e),e=_r(e.nextSibling)}if(Kp(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(te(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){Cn=_r(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}Cn=null}}else Cn=Pn?_r(n.stateNode.nextSibling):null;return!0}function tv(){for(var n=Cn;n;)n=_r(n.nextSibling)}function uo(){Cn=Pn=null,yt=!1}function pd(n){si===null?si=[n]:si.push(n)}var Xy=Ki.ReactCurrentBatchConfig;function Fo(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(te(309));var i=t.stateNode}if(!i)throw Error(te(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(te(284));if(!t._owner)throw Error(te(290,n))}return n}function tl(n,e){throw n=Object.prototype.toString.call(e),Error(te(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function Zp(n){var e=n._init;return e(n._payload)}function nv(n){function e(h,m){if(n){var x=h.deletions;x===null?(h.deletions=[m],h.flags|=16):x.push(m)}}function t(h,m){if(!n)return null;for(;m!==null;)e(h,m),m=m.sibling;return null}function i(h,m){for(h=new Map;m!==null;)m.key!==null?h.set(m.key,m):h.set(m.index,m),m=m.sibling;return h}function r(h,m){return h=Sr(h,m),h.index=0,h.sibling=null,h}function s(h,m,x){return h.index=x,n?(x=h.alternate,x!==null?(x=x.index,x<m?(h.flags|=2,m):x):(h.flags|=2,m)):(h.flags|=1048576,m)}function o(h){return n&&h.alternate===null&&(h.flags|=2),h}function a(h,m,x,y){return m===null||m.tag!==6?(m=Eu(x,h.mode,y),m.return=h,m):(m=r(m,x),m.return=h,m)}function l(h,m,x,y){var C=x.type;return C===ks?u(h,m,x.props.children,y,x.key):m!==null&&(m.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===or&&Zp(C)===m.type)?(y=r(m,x.props),y.ref=Fo(h,m,x),y.return=h,y):(y=jl(x.type,x.key,x.props,null,h.mode,y),y.ref=Fo(h,m,x),y.return=h,y)}function c(h,m,x,y){return m===null||m.tag!==4||m.stateNode.containerInfo!==x.containerInfo||m.stateNode.implementation!==x.implementation?(m=wu(x,h.mode,y),m.return=h,m):(m=r(m,x.children||[]),m.return=h,m)}function u(h,m,x,y,C){return m===null||m.tag!==7?(m=is(x,h.mode,y,C),m.return=h,m):(m=r(m,x),m.return=h,m)}function f(h,m,x){if(typeof m=="string"&&m!==""||typeof m=="number")return m=Eu(""+m,h.mode,x),m.return=h,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Wa:return x=jl(m.type,m.key,m.props,null,h.mode,x),x.ref=Fo(h,null,m),x.return=h,x;case Fs:return m=wu(m,h.mode,x),m.return=h,m;case or:var y=m._init;return f(h,y(m._payload),x)}if(Ko(m)||Lo(m))return m=is(m,h.mode,x,null),m.return=h,m;tl(h,m)}return null}function d(h,m,x,y){var C=m!==null?m.key:null;if(typeof x=="string"&&x!==""||typeof x=="number")return C!==null?null:a(h,m,""+x,y);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Wa:return x.key===C?l(h,m,x,y):null;case Fs:return x.key===C?c(h,m,x,y):null;case or:return C=x._init,d(h,m,C(x._payload),y)}if(Ko(x)||Lo(x))return C!==null?null:u(h,m,x,y,null);tl(h,x)}return null}function p(h,m,x,y,C){if(typeof y=="string"&&y!==""||typeof y=="number")return h=h.get(x)||null,a(m,h,""+y,C);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Wa:return h=h.get(y.key===null?x:y.key)||null,l(m,h,y,C);case Fs:return h=h.get(y.key===null?x:y.key)||null,c(m,h,y,C);case or:var T=y._init;return p(h,m,x,T(y._payload),C)}if(Ko(y)||Lo(y))return h=h.get(x)||null,u(m,h,y,C,null);tl(m,y)}return null}function v(h,m,x,y){for(var C=null,T=null,A=m,R=m=0,E=null;A!==null&&R<x.length;R++){A.index>R?(E=A,A=null):E=A.sibling;var M=d(h,A,x[R],y);if(M===null){A===null&&(A=E);break}n&&A&&M.alternate===null&&e(h,A),m=s(M,m,R),T===null?C=M:T.sibling=M,T=M,A=E}if(R===x.length)return t(h,A),yt&&Gr(h,R),C;if(A===null){for(;R<x.length;R++)A=f(h,x[R],y),A!==null&&(m=s(A,m,R),T===null?C=A:T.sibling=A,T=A);return yt&&Gr(h,R),C}for(A=i(h,A);R<x.length;R++)E=p(A,h,R,x[R],y),E!==null&&(n&&E.alternate!==null&&A.delete(E.key===null?R:E.key),m=s(E,m,R),T===null?C=E:T.sibling=E,T=E);return n&&A.forEach(function(P){return e(h,P)}),yt&&Gr(h,R),C}function _(h,m,x,y){var C=Lo(x);if(typeof C!="function")throw Error(te(150));if(x=C.call(x),x==null)throw Error(te(151));for(var T=C=null,A=m,R=m=0,E=null,M=x.next();A!==null&&!M.done;R++,M=x.next()){A.index>R?(E=A,A=null):E=A.sibling;var P=d(h,A,M.value,y);if(P===null){A===null&&(A=E);break}n&&A&&P.alternate===null&&e(h,A),m=s(P,m,R),T===null?C=P:T.sibling=P,T=P,A=E}if(M.done)return t(h,A),yt&&Gr(h,R),C;if(A===null){for(;!M.done;R++,M=x.next())M=f(h,M.value,y),M!==null&&(m=s(M,m,R),T===null?C=M:T.sibling=M,T=M);return yt&&Gr(h,R),C}for(A=i(h,A);!M.done;R++,M=x.next())M=p(A,h,R,M.value,y),M!==null&&(n&&M.alternate!==null&&A.delete(M.key===null?R:M.key),m=s(M,m,R),T===null?C=M:T.sibling=M,T=M);return n&&A.forEach(function(V){return e(h,V)}),yt&&Gr(h,R),C}function g(h,m,x,y){if(typeof x=="object"&&x!==null&&x.type===ks&&x.key===null&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case Wa:e:{for(var C=x.key,T=m;T!==null;){if(T.key===C){if(C=x.type,C===ks){if(T.tag===7){t(h,T.sibling),m=r(T,x.props.children),m.return=h,h=m;break e}}else if(T.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===or&&Zp(C)===T.type){t(h,T.sibling),m=r(T,x.props),m.ref=Fo(h,T,x),m.return=h,h=m;break e}t(h,T);break}else e(h,T);T=T.sibling}x.type===ks?(m=is(x.props.children,h.mode,y,x.key),m.return=h,h=m):(y=jl(x.type,x.key,x.props,null,h.mode,y),y.ref=Fo(h,m,x),y.return=h,h=y)}return o(h);case Fs:e:{for(T=x.key;m!==null;){if(m.key===T)if(m.tag===4&&m.stateNode.containerInfo===x.containerInfo&&m.stateNode.implementation===x.implementation){t(h,m.sibling),m=r(m,x.children||[]),m.return=h,h=m;break e}else{t(h,m);break}else e(h,m);m=m.sibling}m=wu(x,h.mode,y),m.return=h,h=m}return o(h);case or:return T=x._init,g(h,m,T(x._payload),y)}if(Ko(x))return v(h,m,x,y);if(Lo(x))return _(h,m,x,y);tl(h,x)}return typeof x=="string"&&x!==""||typeof x=="number"?(x=""+x,m!==null&&m.tag===6?(t(h,m.sibling),m=r(m,x),m.return=h,h=m):(t(h,m),m=Eu(x,h.mode,y),m.return=h,h=m),o(h)):t(h,m)}return g}var ho=nv(!0),iv=nv(!1),gc=Rr(null),vc=null,Xs=null,md=null;function gd(){md=Xs=vc=null}function vd(n){var e=gc.current;xt(gc),n._currentValue=e}function Fh(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function no(n,e){vc=n,md=Xs=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(vn=!0),n.firstContext=null)}function Xn(n){var e=n._currentValue;if(md!==n)if(n={context:n,memoizedValue:e,next:null},Xs===null){if(vc===null)throw Error(te(308));Xs=n,vc.dependencies={lanes:0,firstContext:n}}else Xs=Xs.next=n;return e}var Zr=null;function _d(n){Zr===null?Zr=[n]:Zr.push(n)}function rv(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,_d(e)):(t.next=r.next,r.next=t),e.interleaved=t,Xi(n,i)}function Xi(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var ar=!1;function xd(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function sv(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Hi(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function xr(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,Ze&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Xi(n,t)}return r=i.interleaved,r===null?(e.next=e,_d(i)):(e.next=r.next,r.next=e),i.interleaved=e,Xi(n,t)}function Bl(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,rd(n,t)}}function Qp(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function _c(n,e,t,i){var r=n.updateQueue;ar=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,c=l.next;l.next=null,o===null?s=c:o.next=c,o=l;var u=n.alternate;u!==null&&(u=u.updateQueue,a=u.lastBaseUpdate,a!==o&&(a===null?u.firstBaseUpdate=c:a.next=c,u.lastBaseUpdate=l))}if(s!==null){var f=r.baseState;o=0,u=c=l=null,a=s;do{var d=a.lane,p=a.eventTime;if((i&d)===d){u!==null&&(u=u.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var v=n,_=a;switch(d=e,p=t,_.tag){case 1:if(v=_.payload,typeof v=="function"){f=v.call(p,f,d);break e}f=v;break e;case 3:v.flags=v.flags&-65537|128;case 0:if(v=_.payload,d=typeof v=="function"?v.call(p,f,d):v,d==null)break e;f=wt({},f,d);break e;case 2:ar=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,d=r.effects,d===null?r.effects=[a]:d.push(a))}else p={eventTime:p,lane:d,tag:a.tag,payload:a.payload,callback:a.callback,next:null},u===null?(c=u=p,l=f):u=u.next=p,o|=d;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;d=a,a=d.next,d.next=null,r.lastBaseUpdate=d,r.shared.pending=null}}while(!0);if(u===null&&(l=f),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=u,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);ls|=o,n.lanes=o,n.memoizedState=f}}function Jp(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(te(191,r));r.call(i)}}}var Ua={},wi=Rr(Ua),Sa=Rr(Ua),Ea=Rr(Ua);function Qr(n){if(n===Ua)throw Error(te(174));return n}function yd(n,e){switch(dt(Ea,e),dt(Sa,n),dt(wi,Ua),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:gh(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=gh(e,n)}xt(wi),dt(wi,e)}function fo(){xt(wi),xt(Sa),xt(Ea)}function ov(n){Qr(Ea.current);var e=Qr(wi.current),t=gh(e,n.type);e!==t&&(dt(Sa,n),dt(wi,t))}function Md(n){Sa.current===n&&(xt(wi),xt(Sa))}var St=Rr(0);function xc(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var vu=[];function Sd(){for(var n=0;n<vu.length;n++)vu[n]._workInProgressVersionPrimary=null;vu.length=0}var Hl=Ki.ReactCurrentDispatcher,_u=Ki.ReactCurrentBatchConfig,as=0,Et=null,kt=null,Vt=null,yc=!1,oa=!1,wa=0,jy=0;function qt(){throw Error(te(321))}function Ed(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!hi(n[t],e[t]))return!1;return!0}function wd(n,e,t,i,r,s){if(as=s,Et=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Hl.current=n===null||n.memoizedState===null?Ky:Zy,n=t(i,r),oa){s=0;do{if(oa=!1,wa=0,25<=s)throw Error(te(301));s+=1,Vt=kt=null,e.updateQueue=null,Hl.current=Qy,n=t(i,r)}while(oa)}if(Hl.current=Mc,e=kt!==null&&kt.next!==null,as=0,Vt=kt=Et=null,yc=!1,e)throw Error(te(300));return n}function Td(){var n=wa!==0;return wa=0,n}function mi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Vt===null?Et.memoizedState=Vt=n:Vt=Vt.next=n,Vt}function jn(){if(kt===null){var n=Et.alternate;n=n!==null?n.memoizedState:null}else n=kt.next;var e=Vt===null?Et.memoizedState:Vt.next;if(e!==null)Vt=e,kt=n;else{if(n===null)throw Error(te(310));kt=n,n={memoizedState:kt.memoizedState,baseState:kt.baseState,baseQueue:kt.baseQueue,queue:kt.queue,next:null},Vt===null?Et.memoizedState=Vt=n:Vt=Vt.next=n}return Vt}function Ta(n,e){return typeof e=="function"?e(n):e}function xu(n){var e=jn(),t=e.queue;if(t===null)throw Error(te(311));t.lastRenderedReducer=n;var i=kt,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,c=s;do{var u=c.lane;if((as&u)===u)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:n(i,c.action);else{var f={lane:u,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=f,o=i):l=l.next=f,Et.lanes|=u,ls|=u}c=c.next}while(c!==null&&c!==s);l===null?o=i:l.next=a,hi(i,e.memoizedState)||(vn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Et.lanes|=s,ls|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function yu(n){var e=jn(),t=e.queue;if(t===null)throw Error(te(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);hi(s,e.memoizedState)||(vn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function av(){}function lv(n,e){var t=Et,i=jn(),r=e(),s=!hi(i.memoizedState,r);if(s&&(i.memoizedState=r,vn=!0),i=i.queue,Ad(hv.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||Vt!==null&&Vt.memoizedState.tag&1){if(t.flags|=2048,Aa(9,uv.bind(null,t,i,r,e),void 0,null),Gt===null)throw Error(te(349));as&30||cv(t,e,r)}return r}function cv(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Et.updateQueue,e===null?(e={lastEffect:null,stores:null},Et.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function uv(n,e,t,i){e.value=t,e.getSnapshot=i,fv(e)&&dv(n)}function hv(n,e,t){return t(function(){fv(e)&&dv(n)})}function fv(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!hi(n,t)}catch{return!0}}function dv(n){var e=Xi(n,1);e!==null&&ci(e,n,1,-1)}function em(n){var e=mi();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ta,lastRenderedState:n},e.queue=n,n=n.dispatch=qy.bind(null,Et,n),[e.memoizedState,n]}function Aa(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Et.updateQueue,e===null?(e={lastEffect:null,stores:null},Et.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function pv(){return jn().memoizedState}function Vl(n,e,t,i){var r=mi();Et.flags|=n,r.memoizedState=Aa(1|e,t,void 0,i===void 0?null:i)}function kc(n,e,t,i){var r=jn();i=i===void 0?null:i;var s=void 0;if(kt!==null){var o=kt.memoizedState;if(s=o.destroy,i!==null&&Ed(i,o.deps)){r.memoizedState=Aa(e,t,s,i);return}}Et.flags|=n,r.memoizedState=Aa(1|e,t,s,i)}function tm(n,e){return Vl(8390656,8,n,e)}function Ad(n,e){return kc(2048,8,n,e)}function mv(n,e){return kc(4,2,n,e)}function gv(n,e){return kc(4,4,n,e)}function vv(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function _v(n,e,t){return t=t!=null?t.concat([n]):null,kc(4,4,vv.bind(null,e,n),t)}function bd(){}function xv(n,e){var t=jn();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Ed(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function yv(n,e){var t=jn();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Ed(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function Mv(n,e,t){return as&21?(hi(t,e)||(t=Ag(),Et.lanes|=t,ls|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,vn=!0),n.memoizedState=t)}function Yy(n,e){var t=at;at=t!==0&&4>t?t:4,n(!0);var i=_u.transition;_u.transition={};try{n(!1),e()}finally{at=t,_u.transition=i}}function Sv(){return jn().memoizedState}function $y(n,e,t){var i=Mr(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},Ev(n))wv(e,t);else if(t=rv(n,e,t,i),t!==null){var r=ln();ci(t,n,i,r),Tv(t,e,i)}}function qy(n,e,t){var i=Mr(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(Ev(n))wv(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,hi(a,o)){var l=e.interleaved;l===null?(r.next=r,_d(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=rv(n,e,r,i),t!==null&&(r=ln(),ci(t,n,i,r),Tv(t,e,i))}}function Ev(n){var e=n.alternate;return n===Et||e!==null&&e===Et}function wv(n,e){oa=yc=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function Tv(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,rd(n,t)}}var Mc={readContext:Xn,useCallback:qt,useContext:qt,useEffect:qt,useImperativeHandle:qt,useInsertionEffect:qt,useLayoutEffect:qt,useMemo:qt,useReducer:qt,useRef:qt,useState:qt,useDebugValue:qt,useDeferredValue:qt,useTransition:qt,useMutableSource:qt,useSyncExternalStore:qt,useId:qt,unstable_isNewReconciler:!1},Ky={readContext:Xn,useCallback:function(n,e){return mi().memoizedState=[n,e===void 0?null:e],n},useContext:Xn,useEffect:tm,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,Vl(4194308,4,vv.bind(null,e,n),t)},useLayoutEffect:function(n,e){return Vl(4194308,4,n,e)},useInsertionEffect:function(n,e){return Vl(4,2,n,e)},useMemo:function(n,e){var t=mi();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=mi();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=$y.bind(null,Et,n),[i.memoizedState,n]},useRef:function(n){var e=mi();return n={current:n},e.memoizedState=n},useState:em,useDebugValue:bd,useDeferredValue:function(n){return mi().memoizedState=n},useTransition:function(){var n=em(!1),e=n[0];return n=Yy.bind(null,n[1]),mi().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Et,r=mi();if(yt){if(t===void 0)throw Error(te(407));t=t()}else{if(t=e(),Gt===null)throw Error(te(349));as&30||cv(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,tm(hv.bind(null,i,s,n),[n]),i.flags|=2048,Aa(9,uv.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=mi(),e=Gt.identifierPrefix;if(yt){var t=Oi,i=zi;t=(i&~(1<<32-li(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=wa++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=jy++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},Zy={readContext:Xn,useCallback:xv,useContext:Xn,useEffect:Ad,useImperativeHandle:_v,useInsertionEffect:mv,useLayoutEffect:gv,useMemo:yv,useReducer:xu,useRef:pv,useState:function(){return xu(Ta)},useDebugValue:bd,useDeferredValue:function(n){var e=jn();return Mv(e,kt.memoizedState,n)},useTransition:function(){var n=xu(Ta)[0],e=jn().memoizedState;return[n,e]},useMutableSource:av,useSyncExternalStore:lv,useId:Sv,unstable_isNewReconciler:!1},Qy={readContext:Xn,useCallback:xv,useContext:Xn,useEffect:Ad,useImperativeHandle:_v,useInsertionEffect:mv,useLayoutEffect:gv,useMemo:yv,useReducer:yu,useRef:pv,useState:function(){return yu(Ta)},useDebugValue:bd,useDeferredValue:function(n){var e=jn();return kt===null?e.memoizedState=n:Mv(e,kt.memoizedState,n)},useTransition:function(){var n=yu(Ta)[0],e=jn().memoizedState;return[n,e]},useMutableSource:av,useSyncExternalStore:lv,useId:Sv,unstable_isNewReconciler:!1};function ni(n,e){if(n&&n.defaultProps){e=wt({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function kh(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:wt({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var zc={isMounted:function(n){return(n=n._reactInternals)?ps(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=ln(),r=Mr(n),s=Hi(i,r);s.payload=e,t!=null&&(s.callback=t),e=xr(n,s,r),e!==null&&(ci(e,n,r,i),Bl(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=ln(),r=Mr(n),s=Hi(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=xr(n,s,r),e!==null&&(ci(e,n,r,i),Bl(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=ln(),i=Mr(n),r=Hi(t,i);r.tag=2,e!=null&&(r.callback=e),e=xr(n,r,i),e!==null&&(ci(e,n,i,t),Bl(e,n,i))}};function nm(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!_a(t,i)||!_a(r,s):!0}function Av(n,e,t){var i=!1,r=Ar,s=e.contextType;return typeof s=="object"&&s!==null?s=Xn(s):(r=xn(e)?ss:nn.current,i=e.contextTypes,s=(i=i!=null)?co(n,r):Ar),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=zc,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function im(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&zc.enqueueReplaceState(e,e.state,null)}function zh(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},xd(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Xn(s):(s=xn(e)?ss:nn.current,r.context=co(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(kh(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&zc.enqueueReplaceState(r,r.state,null),_c(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function po(n,e){try{var t="",i=e;do t+=Ax(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function Mu(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function Oh(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var Jy=typeof WeakMap=="function"?WeakMap:Map;function bv(n,e,t){t=Hi(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){Ec||(Ec=!0,qh=i),Oh(n,e)},t}function Cv(n,e,t){t=Hi(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){Oh(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){Oh(n,e),typeof i!="function"&&(yr===null?yr=new Set([this]):yr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function rm(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new Jy;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=d1.bind(null,n,e,t),e.then(n,n))}function sm(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function om(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=Hi(-1,1),e.tag=2,xr(t,e,1))),t.lanes|=1),n)}var e1=Ki.ReactCurrentOwner,vn=!1;function sn(n,e,t,i){e.child=n===null?iv(e,null,t,i):ho(e,n.child,t,i)}function am(n,e,t,i,r){t=t.render;var s=e.ref;return no(e,r),i=wd(n,e,t,i,s,r),t=Td(),n!==null&&!vn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,ji(n,e,r)):(yt&&t&&fd(e),e.flags|=1,sn(n,e,i,r),e.child)}function lm(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!Ud(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,Rv(n,e,s,i,r)):(n=jl(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:_a,t(o,i)&&n.ref===e.ref)return ji(n,e,r)}return e.flags|=1,n=Sr(s,i),n.ref=e.ref,n.return=e,e.child=n}function Rv(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(_a(s,i)&&n.ref===e.ref)if(vn=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(vn=!0);else return e.lanes=n.lanes,ji(n,e,r)}return Bh(n,e,t,i,r)}function Pv(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},dt(Ys,Tn),Tn|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,dt(Ys,Tn),Tn|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,dt(Ys,Tn),Tn|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,dt(Ys,Tn),Tn|=i;return sn(n,e,r,t),e.child}function Lv(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function Bh(n,e,t,i,r){var s=xn(t)?ss:nn.current;return s=co(e,s),no(e,r),t=wd(n,e,t,i,s,r),i=Td(),n!==null&&!vn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,ji(n,e,r)):(yt&&i&&fd(e),e.flags|=1,sn(n,e,t,r),e.child)}function cm(n,e,t,i,r){if(xn(t)){var s=!0;dc(e)}else s=!1;if(no(e,r),e.stateNode===null)Gl(n,e),Av(e,t,i),zh(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,c=t.contextType;typeof c=="object"&&c!==null?c=Xn(c):(c=xn(t)?ss:nn.current,c=co(e,c));var u=t.getDerivedStateFromProps,f=typeof u=="function"||typeof o.getSnapshotBeforeUpdate=="function";f||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==c)&&im(e,o,i,c),ar=!1;var d=e.memoizedState;o.state=d,_c(e,i,o,r),l=e.memoizedState,a!==i||d!==l||_n.current||ar?(typeof u=="function"&&(kh(e,t,u,i),l=e.memoizedState),(a=ar||nm(e,t,a,i,d,l,c))?(f||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=c,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,sv(n,e),a=e.memoizedProps,c=e.type===e.elementType?a:ni(e.type,a),o.props=c,f=e.pendingProps,d=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=Xn(l):(l=xn(t)?ss:nn.current,l=co(e,l));var p=t.getDerivedStateFromProps;(u=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==f||d!==l)&&im(e,o,i,l),ar=!1,d=e.memoizedState,o.state=d,_c(e,i,o,r);var v=e.memoizedState;a!==f||d!==v||_n.current||ar?(typeof p=="function"&&(kh(e,t,p,i),v=e.memoizedState),(c=ar||nm(e,t,c,i,d,v,l)||!1)?(u||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,v,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,v,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&d===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&d===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=v),o.props=i,o.state=v,o.context=l,i=c):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&d===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&d===n.memoizedState||(e.flags|=1024),i=!1)}return Hh(n,e,t,i,s,r)}function Hh(n,e,t,i,r,s){Lv(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&$p(e,t,!1),ji(n,e,s);i=e.stateNode,e1.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=ho(e,n.child,null,s),e.child=ho(e,null,a,s)):sn(n,e,a,s),e.memoizedState=i.state,r&&$p(e,t,!0),e.child}function Dv(n){var e=n.stateNode;e.pendingContext?Yp(n,e.pendingContext,e.pendingContext!==e.context):e.context&&Yp(n,e.context,!1),yd(n,e.containerInfo)}function um(n,e,t,i,r){return uo(),pd(r),e.flags|=256,sn(n,e,t,i),e.child}var Vh={dehydrated:null,treeContext:null,retryLane:0};function Gh(n){return{baseLanes:n,cachePool:null,transitions:null}}function Iv(n,e,t){var i=e.pendingProps,r=St.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),dt(St,r&1),n===null)return Uh(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Hc(o,i,0,null),n=is(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=Gh(t),e.memoizedState=Vh,n):Cd(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return t1(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Sr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=Sr(a,s):(s=is(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?Gh(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=Vh,i}return s=n.child,n=s.sibling,i=Sr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function Cd(n,e){return e=Hc({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function nl(n,e,t,i){return i!==null&&pd(i),ho(e,n.child,null,t),n=Cd(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function t1(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=Mu(Error(te(422))),nl(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Hc({mode:"visible",children:i.children},r,0,null),s=is(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&ho(e,n.child,null,o),e.child.memoizedState=Gh(o),e.memoizedState=Vh,s);if(!(e.mode&1))return nl(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(te(419)),i=Mu(s,i,void 0),nl(n,e,o,i)}if(a=(o&n.childLanes)!==0,vn||a){if(i=Gt,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Xi(n,r),ci(i,n,r,-1))}return Nd(),i=Mu(Error(te(421))),nl(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=p1.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,Cn=_r(r.nextSibling),Pn=e,yt=!0,si=null,n!==null&&(Bn[Hn++]=zi,Bn[Hn++]=Oi,Bn[Hn++]=os,zi=n.id,Oi=n.overflow,os=e),e=Cd(e,i.children),e.flags|=4096,e)}function hm(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),Fh(n.return,e,t)}function Su(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function Nv(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(sn(n,e,i.children,t),i=St.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&hm(n,t,e);else if(n.tag===19)hm(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(dt(St,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&xc(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),Su(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&xc(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}Su(e,!0,t,null,s);break;case"together":Su(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Gl(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function ji(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),ls|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(te(153));if(e.child!==null){for(n=e.child,t=Sr(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=Sr(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function n1(n,e,t){switch(e.tag){case 3:Dv(e),uo();break;case 5:ov(e);break;case 1:xn(e.type)&&dc(e);break;case 4:yd(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;dt(gc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(dt(St,St.current&1),e.flags|=128,null):t&e.child.childLanes?Iv(n,e,t):(dt(St,St.current&1),n=ji(n,e,t),n!==null?n.sibling:null);dt(St,St.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return Nv(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),dt(St,St.current),i)break;return null;case 22:case 23:return e.lanes=0,Pv(n,e,t)}return ji(n,e,t)}var Uv,Wh,Fv,kv;Uv=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};Wh=function(){};Fv=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,Qr(wi.current);var s=null;switch(t){case"input":r=fh(n,r),i=fh(n,i),s=[];break;case"select":r=wt({},r,{value:void 0}),i=wt({},i,{value:void 0}),s=[];break;case"textarea":r=mh(n,r),i=mh(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=hc)}vh(t,i);var o;t=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var a=r[c];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(ha.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(a=r?.[c],i.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(c,t)),t=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(ha.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&vt("scroll",n),s||a===l||(s=[])):(s=s||[]).push(c,l))}t&&(s=s||[]).push("style",t);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};kv=function(n,e,t,i){t!==i&&(e.flags|=4)};function ko(n,e){if(!yt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function Kt(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function i1(n,e,t){var i=e.pendingProps;switch(dd(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Kt(e),null;case 1:return xn(e.type)&&fc(),Kt(e),null;case 3:return i=e.stateNode,fo(),xt(_n),xt(nn),Sd(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(el(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,si!==null&&(Qh(si),si=null))),Wh(n,e),Kt(e),null;case 5:Md(e);var r=Qr(Ea.current);if(t=e.type,n!==null&&e.stateNode!=null)Fv(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(te(166));return Kt(e),null}if(n=Qr(wi.current),el(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[_i]=e,i[Ma]=s,n=(e.mode&1)!==0,t){case"dialog":vt("cancel",i),vt("close",i);break;case"iframe":case"object":case"embed":vt("load",i);break;case"video":case"audio":for(r=0;r<Qo.length;r++)vt(Qo[r],i);break;case"source":vt("error",i);break;case"img":case"image":case"link":vt("error",i),vt("load",i);break;case"details":vt("toggle",i);break;case"input":yp(i,s),vt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},vt("invalid",i);break;case"textarea":Sp(i,s),vt("invalid",i)}vh(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&Ja(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&Ja(i.textContent,a,n),r=["children",""+a]):ha.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&vt("scroll",i)}switch(t){case"input":Xa(i),Mp(i,s,!0);break;case"textarea":Xa(i),Ep(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=hc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=hg(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[_i]=e,n[Ma]=i,Uv(n,e,!1,!1),e.stateNode=n;e:{switch(o=_h(t,i),t){case"dialog":vt("cancel",n),vt("close",n),r=i;break;case"iframe":case"object":case"embed":vt("load",n),r=i;break;case"video":case"audio":for(r=0;r<Qo.length;r++)vt(Qo[r],n);r=i;break;case"source":vt("error",n),r=i;break;case"img":case"image":case"link":vt("error",n),vt("load",n),r=i;break;case"details":vt("toggle",n),r=i;break;case"input":yp(n,i),r=fh(n,i),vt("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=wt({},i,{value:void 0}),vt("invalid",n);break;case"textarea":Sp(n,i),r=mh(n,i),vt("invalid",n);break;default:r=i}vh(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?pg(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&fg(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&fa(n,l):typeof l=="number"&&fa(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(ha.hasOwnProperty(s)?l!=null&&s==="onScroll"&&vt("scroll",n):l!=null&&Qf(n,s,l,o))}switch(t){case"input":Xa(n),Mp(n,i,!1);break;case"textarea":Xa(n),Ep(n);break;case"option":i.value!=null&&n.setAttribute("value",""+Tr(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?Qs(n,!!i.multiple,s,!1):i.defaultValue!=null&&Qs(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=hc)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Kt(e),null;case 6:if(n&&e.stateNode!=null)kv(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(te(166));if(t=Qr(Ea.current),Qr(wi.current),el(e)){if(i=e.stateNode,t=e.memoizedProps,i[_i]=e,(s=i.nodeValue!==t)&&(n=Pn,n!==null))switch(n.tag){case 3:Ja(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Ja(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[_i]=e,e.stateNode=i}return Kt(e),null;case 13:if(xt(St),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(yt&&Cn!==null&&e.mode&1&&!(e.flags&128))tv(),uo(),e.flags|=98560,s=!1;else if(s=el(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(te(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(te(317));s[_i]=e}else uo(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Kt(e),s=!1}else si!==null&&(Qh(si),si=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||St.current&1?zt===0&&(zt=3):Nd())),e.updateQueue!==null&&(e.flags|=4),Kt(e),null);case 4:return fo(),Wh(n,e),n===null&&xa(e.stateNode.containerInfo),Kt(e),null;case 10:return vd(e.type._context),Kt(e),null;case 17:return xn(e.type)&&fc(),Kt(e),null;case 19:if(xt(St),s=e.memoizedState,s===null)return Kt(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)ko(s,!1);else{if(zt!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=xc(n),o!==null){for(e.flags|=128,ko(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return dt(St,St.current&1|2),e.child}n=n.sibling}s.tail!==null&&Dt()>mo&&(e.flags|=128,i=!0,ko(s,!1),e.lanes=4194304)}else{if(!i)if(n=xc(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),ko(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!yt)return Kt(e),null}else 2*Dt()-s.renderingStartTime>mo&&t!==1073741824&&(e.flags|=128,i=!0,ko(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Dt(),e.sibling=null,t=St.current,dt(St,i?t&1|2:t&1),e):(Kt(e),null);case 22:case 23:return Id(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Tn&1073741824&&(Kt(e),e.subtreeFlags&6&&(e.flags|=8192)):Kt(e),null;case 24:return null;case 25:return null}throw Error(te(156,e.tag))}function r1(n,e){switch(dd(e),e.tag){case 1:return xn(e.type)&&fc(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return fo(),xt(_n),xt(nn),Sd(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return Md(e),null;case 13:if(xt(St),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(te(340));uo()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return xt(St),null;case 4:return fo(),null;case 10:return vd(e.type._context),null;case 22:case 23:return Id(),null;case 24:return null;default:return null}}var il=!1,en=!1,s1=typeof WeakSet=="function"?WeakSet:Set,pe=null;function js(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){bt(n,e,i)}else t.current=null}function Xh(n,e,t){try{t()}catch(i){bt(n,e,i)}}var fm=!1;function o1(n,e){if(Ch=lc,n=Vg(),hd(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,c=0,u=0,f=n,d=null;t:for(;;){for(var p;f!==t||r!==0&&f.nodeType!==3||(a=o+r),f!==s||i!==0&&f.nodeType!==3||(l=o+i),f.nodeType===3&&(o+=f.nodeValue.length),(p=f.firstChild)!==null;)d=f,f=p;for(;;){if(f===n)break t;if(d===t&&++c===r&&(a=o),d===s&&++u===i&&(l=o),(p=f.nextSibling)!==null)break;f=d,d=f.parentNode}f=p}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(Rh={focusedElem:n,selectionRange:t},lc=!1,pe=e;pe!==null;)if(e=pe,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,pe=n;else for(;pe!==null;){e=pe;try{var v=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(v!==null){var _=v.memoizedProps,g=v.memoizedState,h=e.stateNode,m=h.getSnapshotBeforeUpdate(e.elementType===e.type?_:ni(e.type,_),g);h.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var x=e.stateNode.containerInfo;x.nodeType===1?x.textContent="":x.nodeType===9&&x.documentElement&&x.removeChild(x.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(te(163))}}catch(y){bt(e,e.return,y)}if(n=e.sibling,n!==null){n.return=e.return,pe=n;break}pe=e.return}return v=fm,fm=!1,v}function aa(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&Xh(e,t,s)}r=r.next}while(r!==i)}}function Oc(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function jh(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function zv(n){var e=n.alternate;e!==null&&(n.alternate=null,zv(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[_i],delete e[Ma],delete e[Dh],delete e[Vy],delete e[Gy])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Ov(n){return n.tag===5||n.tag===3||n.tag===4}function dm(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Ov(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Yh(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=hc));else if(i!==4&&(n=n.child,n!==null))for(Yh(n,e,t),n=n.sibling;n!==null;)Yh(n,e,t),n=n.sibling}function $h(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for($h(n,e,t),n=n.sibling;n!==null;)$h(n,e,t),n=n.sibling}var Xt=null,ii=!1;function Ji(n,e,t){for(t=t.child;t!==null;)Bv(n,e,t),t=t.sibling}function Bv(n,e,t){if(Ei&&typeof Ei.onCommitFiberUnmount=="function")try{Ei.onCommitFiberUnmount(Lc,t)}catch{}switch(t.tag){case 5:en||js(t,e);case 6:var i=Xt,r=ii;Xt=null,Ji(n,e,t),Xt=i,ii=r,Xt!==null&&(ii?(n=Xt,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):Xt.removeChild(t.stateNode));break;case 18:Xt!==null&&(ii?(n=Xt,t=t.stateNode,n.nodeType===8?mu(n.parentNode,t):n.nodeType===1&&mu(n,t),ga(n)):mu(Xt,t.stateNode));break;case 4:i=Xt,r=ii,Xt=t.stateNode.containerInfo,ii=!0,Ji(n,e,t),Xt=i,ii=r;break;case 0:case 11:case 14:case 15:if(!en&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&Xh(t,e,o),r=r.next}while(r!==i)}Ji(n,e,t);break;case 1:if(!en&&(js(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){bt(t,e,a)}Ji(n,e,t);break;case 21:Ji(n,e,t);break;case 22:t.mode&1?(en=(i=en)||t.memoizedState!==null,Ji(n,e,t),en=i):Ji(n,e,t);break;default:Ji(n,e,t)}}function pm(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new s1),e.forEach(function(i){var r=m1.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function Zn(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:Xt=a.stateNode,ii=!1;break e;case 3:Xt=a.stateNode.containerInfo,ii=!0;break e;case 4:Xt=a.stateNode.containerInfo,ii=!0;break e}a=a.return}if(Xt===null)throw Error(te(160));Bv(s,o,r),Xt=null,ii=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){bt(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Hv(e,n),e=e.sibling}function Hv(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Zn(e,n),pi(n),i&4){try{aa(3,n,n.return),Oc(3,n)}catch(_){bt(n,n.return,_)}try{aa(5,n,n.return)}catch(_){bt(n,n.return,_)}}break;case 1:Zn(e,n),pi(n),i&512&&t!==null&&js(t,t.return);break;case 5:if(Zn(e,n),pi(n),i&512&&t!==null&&js(t,t.return),n.flags&32){var r=n.stateNode;try{fa(r,"")}catch(_){bt(n,n.return,_)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&cg(r,s),_h(a,o);var c=_h(a,s);for(o=0;o<l.length;o+=2){var u=l[o],f=l[o+1];u==="style"?pg(r,f):u==="dangerouslySetInnerHTML"?fg(r,f):u==="children"?fa(r,f):Qf(r,u,f,c)}switch(a){case"input":dh(r,s);break;case"textarea":ug(r,s);break;case"select":var d=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?Qs(r,!!s.multiple,p,!1):d!==!!s.multiple&&(s.defaultValue!=null?Qs(r,!!s.multiple,s.defaultValue,!0):Qs(r,!!s.multiple,s.multiple?[]:"",!1))}r[Ma]=s}catch(_){bt(n,n.return,_)}}break;case 6:if(Zn(e,n),pi(n),i&4){if(n.stateNode===null)throw Error(te(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(_){bt(n,n.return,_)}}break;case 3:if(Zn(e,n),pi(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{ga(e.containerInfo)}catch(_){bt(n,n.return,_)}break;case 4:Zn(e,n),pi(n);break;case 13:Zn(e,n),pi(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Ld=Dt())),i&4&&pm(n);break;case 22:if(u=t!==null&&t.memoizedState!==null,n.mode&1?(en=(c=en)||u,Zn(e,n),en=c):Zn(e,n),pi(n),i&8192){if(c=n.memoizedState!==null,(n.stateNode.isHidden=c)&&!u&&n.mode&1)for(pe=n,u=n.child;u!==null;){for(f=pe=u;pe!==null;){switch(d=pe,p=d.child,d.tag){case 0:case 11:case 14:case 15:aa(4,d,d.return);break;case 1:js(d,d.return);var v=d.stateNode;if(typeof v.componentWillUnmount=="function"){i=d,t=d.return;try{e=i,v.props=e.memoizedProps,v.state=e.memoizedState,v.componentWillUnmount()}catch(_){bt(i,t,_)}}break;case 5:js(d,d.return);break;case 22:if(d.memoizedState!==null){gm(f);continue}}p!==null?(p.return=d,pe=p):gm(f)}u=u.sibling}e:for(u=null,f=n;;){if(f.tag===5){if(u===null){u=f;try{r=f.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=f.stateNode,l=f.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=dg("display",o))}catch(_){bt(n,n.return,_)}}}else if(f.tag===6){if(u===null)try{f.stateNode.nodeValue=c?"":f.memoizedProps}catch(_){bt(n,n.return,_)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===n)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===n)break e;for(;f.sibling===null;){if(f.return===null||f.return===n)break e;u===f&&(u=null),f=f.return}u===f&&(u=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:Zn(e,n),pi(n),i&4&&pm(n);break;case 21:break;default:Zn(e,n),pi(n)}}function pi(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(Ov(t)){var i=t;break e}t=t.return}throw Error(te(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(fa(r,""),i.flags&=-33);var s=dm(n);$h(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=dm(n);Yh(n,a,o);break;default:throw Error(te(161))}}catch(l){bt(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function a1(n,e,t){pe=n,Vv(n)}function Vv(n,e,t){for(var i=(n.mode&1)!==0;pe!==null;){var r=pe,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||il;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||en;a=il;var c=en;if(il=o,(en=l)&&!c)for(pe=r;pe!==null;)o=pe,l=o.child,o.tag===22&&o.memoizedState!==null?vm(r):l!==null?(l.return=o,pe=l):vm(r);for(;s!==null;)pe=s,Vv(s),s=s.sibling;pe=r,il=a,en=c}mm(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,pe=s):mm(n)}}function mm(n){for(;pe!==null;){var e=pe;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:en||Oc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!en)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:ni(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Jp(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}Jp(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var u=c.memoizedState;if(u!==null){var f=u.dehydrated;f!==null&&ga(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(te(163))}en||e.flags&512&&jh(e)}catch(d){bt(e,e.return,d)}}if(e===n){pe=null;break}if(t=e.sibling,t!==null){t.return=e.return,pe=t;break}pe=e.return}}function gm(n){for(;pe!==null;){var e=pe;if(e===n){pe=null;break}var t=e.sibling;if(t!==null){t.return=e.return,pe=t;break}pe=e.return}}function vm(n){for(;pe!==null;){var e=pe;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{Oc(4,e)}catch(l){bt(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){bt(e,r,l)}}var s=e.return;try{jh(e)}catch(l){bt(e,s,l)}break;case 5:var o=e.return;try{jh(e)}catch(l){bt(e,o,l)}}}catch(l){bt(e,e.return,l)}if(e===n){pe=null;break}var a=e.sibling;if(a!==null){a.return=e.return,pe=a;break}pe=e.return}}var l1=Math.ceil,Sc=Ki.ReactCurrentDispatcher,Rd=Ki.ReactCurrentOwner,Wn=Ki.ReactCurrentBatchConfig,Ze=0,Gt=null,Ut=null,jt=0,Tn=0,Ys=Rr(0),zt=0,ba=null,ls=0,Bc=0,Pd=0,la=null,pn=null,Ld=0,mo=1/0,Ni=null,Ec=!1,qh=null,yr=null,rl=!1,fr=null,wc=0,ca=0,Kh=null,Wl=-1,Xl=0;function ln(){return Ze&6?Dt():Wl!==-1?Wl:Wl=Dt()}function Mr(n){return n.mode&1?Ze&2&&jt!==0?jt&-jt:Xy.transition!==null?(Xl===0&&(Xl=Ag()),Xl):(n=at,n!==0||(n=window.event,n=n===void 0?16:Ig(n.type)),n):1}function ci(n,e,t,i){if(50<ca)throw ca=0,Kh=null,Error(te(185));Da(n,t,i),(!(Ze&2)||n!==Gt)&&(n===Gt&&(!(Ze&2)&&(Bc|=t),zt===4&&cr(n,jt)),yn(n,i),t===1&&Ze===0&&!(e.mode&1)&&(mo=Dt()+500,Fc&&Pr()))}function yn(n,e){var t=n.callbackNode;Xx(n,e);var i=ac(n,n===Gt?jt:0);if(i===0)t!==null&&Ap(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&Ap(t),e===1)n.tag===0?Wy(_m.bind(null,n)):Qg(_m.bind(null,n)),By(function(){!(Ze&6)&&Pr()}),t=null;else{switch(bg(i)){case 1:t=id;break;case 4:t=wg;break;case 16:t=oc;break;case 536870912:t=Tg;break;default:t=oc}t=Kv(t,Gv.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function Gv(n,e){if(Wl=-1,Xl=0,Ze&6)throw Error(te(327));var t=n.callbackNode;if(io()&&n.callbackNode!==t)return null;var i=ac(n,n===Gt?jt:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=Tc(n,i);else{e=i;var r=Ze;Ze|=2;var s=Xv();(Gt!==n||jt!==e)&&(Ni=null,mo=Dt()+500,ns(n,e));do try{h1();break}catch(a){Wv(n,a)}while(!0);gd(),Sc.current=s,Ze=r,Ut!==null?e=0:(Gt=null,jt=0,e=zt)}if(e!==0){if(e===2&&(r=Eh(n),r!==0&&(i=r,e=Zh(n,r))),e===1)throw t=ba,ns(n,0),cr(n,i),yn(n,Dt()),t;if(e===6)cr(n,i);else{if(r=n.current.alternate,!(i&30)&&!c1(r)&&(e=Tc(n,i),e===2&&(s=Eh(n),s!==0&&(i=s,e=Zh(n,s))),e===1))throw t=ba,ns(n,0),cr(n,i),yn(n,Dt()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(te(345));case 2:Wr(n,pn,Ni);break;case 3:if(cr(n,i),(i&130023424)===i&&(e=Ld+500-Dt(),10<e)){if(ac(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){ln(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=Lh(Wr.bind(null,n,pn,Ni),e);break}Wr(n,pn,Ni);break;case 4:if(cr(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-li(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Dt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*l1(i/1960))-i,10<i){n.timeoutHandle=Lh(Wr.bind(null,n,pn,Ni),i);break}Wr(n,pn,Ni);break;case 5:Wr(n,pn,Ni);break;default:throw Error(te(329))}}}return yn(n,Dt()),n.callbackNode===t?Gv.bind(null,n):null}function Zh(n,e){var t=la;return n.current.memoizedState.isDehydrated&&(ns(n,e).flags|=256),n=Tc(n,e),n!==2&&(e=pn,pn=t,e!==null&&Qh(e)),n}function Qh(n){pn===null?pn=n:pn.push.apply(pn,n)}function c1(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!hi(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function cr(n,e){for(e&=~Pd,e&=~Bc,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-li(e),i=1<<t;n[t]=-1,e&=~i}}function _m(n){if(Ze&6)throw Error(te(327));io();var e=ac(n,0);if(!(e&1))return yn(n,Dt()),null;var t=Tc(n,e);if(n.tag!==0&&t===2){var i=Eh(n);i!==0&&(e=i,t=Zh(n,i))}if(t===1)throw t=ba,ns(n,0),cr(n,e),yn(n,Dt()),t;if(t===6)throw Error(te(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,Wr(n,pn,Ni),yn(n,Dt()),null}function Dd(n,e){var t=Ze;Ze|=1;try{return n(e)}finally{Ze=t,Ze===0&&(mo=Dt()+500,Fc&&Pr())}}function cs(n){fr!==null&&fr.tag===0&&!(Ze&6)&&io();var e=Ze;Ze|=1;var t=Wn.transition,i=at;try{if(Wn.transition=null,at=1,n)return n()}finally{at=i,Wn.transition=t,Ze=e,!(Ze&6)&&Pr()}}function Id(){Tn=Ys.current,xt(Ys)}function ns(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,Oy(t)),Ut!==null)for(t=Ut.return;t!==null;){var i=t;switch(dd(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&fc();break;case 3:fo(),xt(_n),xt(nn),Sd();break;case 5:Md(i);break;case 4:fo();break;case 13:xt(St);break;case 19:xt(St);break;case 10:vd(i.type._context);break;case 22:case 23:Id()}t=t.return}if(Gt=n,Ut=n=Sr(n.current,null),jt=Tn=e,zt=0,ba=null,Pd=Bc=ls=0,pn=la=null,Zr!==null){for(e=0;e<Zr.length;e++)if(t=Zr[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}Zr=null}return n}function Wv(n,e){do{var t=Ut;try{if(gd(),Hl.current=Mc,yc){for(var i=Et.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}yc=!1}if(as=0,Vt=kt=Et=null,oa=!1,wa=0,Rd.current=null,t===null||t.return===null){zt=1,ba=e,Ut=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=jt,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,u=a,f=u.tag;if(!(u.mode&1)&&(f===0||f===11||f===15)){var d=u.alternate;d?(u.updateQueue=d.updateQueue,u.memoizedState=d.memoizedState,u.lanes=d.lanes):(u.updateQueue=null,u.memoizedState=null)}var p=sm(o);if(p!==null){p.flags&=-257,om(p,o,a,s,e),p.mode&1&&rm(s,c,e),e=p,l=c;var v=e.updateQueue;if(v===null){var _=new Set;_.add(l),e.updateQueue=_}else v.add(l);break e}else{if(!(e&1)){rm(s,c,e),Nd();break e}l=Error(te(426))}}else if(yt&&a.mode&1){var g=sm(o);if(g!==null){!(g.flags&65536)&&(g.flags|=256),om(g,o,a,s,e),pd(po(l,a));break e}}s=l=po(l,a),zt!==4&&(zt=2),la===null?la=[s]:la.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var h=bv(s,l,e);Qp(s,h);break e;case 1:a=l;var m=s.type,x=s.stateNode;if(!(s.flags&128)&&(typeof m.getDerivedStateFromError=="function"||x!==null&&typeof x.componentDidCatch=="function"&&(yr===null||!yr.has(x)))){s.flags|=65536,e&=-e,s.lanes|=e;var y=Cv(s,a,e);Qp(s,y);break e}}s=s.return}while(s!==null)}Yv(t)}catch(C){e=C,Ut===t&&t!==null&&(Ut=t=t.return);continue}break}while(!0)}function Xv(){var n=Sc.current;return Sc.current=Mc,n===null?Mc:n}function Nd(){(zt===0||zt===3||zt===2)&&(zt=4),Gt===null||!(ls&268435455)&&!(Bc&268435455)||cr(Gt,jt)}function Tc(n,e){var t=Ze;Ze|=2;var i=Xv();(Gt!==n||jt!==e)&&(Ni=null,ns(n,e));do try{u1();break}catch(r){Wv(n,r)}while(!0);if(gd(),Ze=t,Sc.current=i,Ut!==null)throw Error(te(261));return Gt=null,jt=0,zt}function u1(){for(;Ut!==null;)jv(Ut)}function h1(){for(;Ut!==null&&!Fx();)jv(Ut)}function jv(n){var e=qv(n.alternate,n,Tn);n.memoizedProps=n.pendingProps,e===null?Yv(n):Ut=e,Rd.current=null}function Yv(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=r1(t,e),t!==null){t.flags&=32767,Ut=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{zt=6,Ut=null;return}}else if(t=i1(t,e,Tn),t!==null){Ut=t;return}if(e=e.sibling,e!==null){Ut=e;return}Ut=e=n}while(e!==null);zt===0&&(zt=5)}function Wr(n,e,t){var i=at,r=Wn.transition;try{Wn.transition=null,at=1,f1(n,e,t,i)}finally{Wn.transition=r,at=i}return null}function f1(n,e,t,i){do io();while(fr!==null);if(Ze&6)throw Error(te(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(te(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(jx(n,s),n===Gt&&(Ut=Gt=null,jt=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||rl||(rl=!0,Kv(oc,function(){return io(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=Wn.transition,Wn.transition=null;var o=at;at=1;var a=Ze;Ze|=4,Rd.current=null,o1(n,t),Hv(t,n),Dy(Rh),lc=!!Ch,Rh=Ch=null,n.current=t,a1(t),kx(),Ze=a,at=o,Wn.transition=s}else n.current=t;if(rl&&(rl=!1,fr=n,wc=r),s=n.pendingLanes,s===0&&(yr=null),Bx(t.stateNode),yn(n,Dt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(Ec)throw Ec=!1,n=qh,qh=null,n;return wc&1&&n.tag!==0&&io(),s=n.pendingLanes,s&1?n===Kh?ca++:(ca=0,Kh=n):ca=0,Pr(),null}function io(){if(fr!==null){var n=bg(wc),e=Wn.transition,t=at;try{if(Wn.transition=null,at=16>n?16:n,fr===null)var i=!1;else{if(n=fr,fr=null,wc=0,Ze&6)throw Error(te(331));var r=Ze;for(Ze|=4,pe=n.current;pe!==null;){var s=pe,o=s.child;if(pe.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for(pe=c;pe!==null;){var u=pe;switch(u.tag){case 0:case 11:case 15:aa(8,u,s)}var f=u.child;if(f!==null)f.return=u,pe=f;else for(;pe!==null;){u=pe;var d=u.sibling,p=u.return;if(zv(u),u===c){pe=null;break}if(d!==null){d.return=p,pe=d;break}pe=p}}}var v=s.alternate;if(v!==null){var _=v.child;if(_!==null){v.child=null;do{var g=_.sibling;_.sibling=null,_=g}while(_!==null)}}pe=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,pe=o;else e:for(;pe!==null;){if(s=pe,s.flags&2048)switch(s.tag){case 0:case 11:case 15:aa(9,s,s.return)}var h=s.sibling;if(h!==null){h.return=s.return,pe=h;break e}pe=s.return}}var m=n.current;for(pe=m;pe!==null;){o=pe;var x=o.child;if(o.subtreeFlags&2064&&x!==null)x.return=o,pe=x;else e:for(o=m;pe!==null;){if(a=pe,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Oc(9,a)}}catch(C){bt(a,a.return,C)}if(a===o){pe=null;break e}var y=a.sibling;if(y!==null){y.return=a.return,pe=y;break e}pe=a.return}}if(Ze=r,Pr(),Ei&&typeof Ei.onPostCommitFiberRoot=="function")try{Ei.onPostCommitFiberRoot(Lc,n)}catch{}i=!0}return i}finally{at=t,Wn.transition=e}}return!1}function xm(n,e,t){e=po(t,e),e=bv(n,e,1),n=xr(n,e,1),e=ln(),n!==null&&(Da(n,1,e),yn(n,e))}function bt(n,e,t){if(n.tag===3)xm(n,n,t);else for(;e!==null;){if(e.tag===3){xm(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(yr===null||!yr.has(i))){n=po(t,n),n=Cv(e,n,1),e=xr(e,n,1),n=ln(),e!==null&&(Da(e,1,n),yn(e,n));break}}e=e.return}}function d1(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=ln(),n.pingedLanes|=n.suspendedLanes&t,Gt===n&&(jt&t)===t&&(zt===4||zt===3&&(jt&130023424)===jt&&500>Dt()-Ld?ns(n,0):Pd|=t),yn(n,e)}function $v(n,e){e===0&&(n.mode&1?(e=$a,$a<<=1,!($a&130023424)&&($a=4194304)):e=1);var t=ln();n=Xi(n,e),n!==null&&(Da(n,e,t),yn(n,t))}function p1(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),$v(n,t)}function m1(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(te(314))}i!==null&&i.delete(e),$v(n,t)}var qv;qv=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||_n.current)vn=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return vn=!1,n1(n,e,t);vn=!!(n.flags&131072)}else vn=!1,yt&&e.flags&1048576&&Jg(e,mc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Gl(n,e),n=e.pendingProps;var r=co(e,nn.current);no(e,t),r=wd(null,e,i,n,r,t);var s=Td();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,xn(i)?(s=!0,dc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,xd(e),r.updater=zc,e.stateNode=r,r._reactInternals=e,zh(e,i,n,t),e=Hh(null,e,i,!0,s,t)):(e.tag=0,yt&&s&&fd(e),sn(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(Gl(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=v1(i),n=ni(i,n),r){case 0:e=Bh(null,e,i,n,t);break e;case 1:e=cm(null,e,i,n,t);break e;case 11:e=am(null,e,i,n,t);break e;case 14:e=lm(null,e,i,ni(i.type,n),t);break e}throw Error(te(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ni(i,r),Bh(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ni(i,r),cm(n,e,i,r,t);case 3:e:{if(Dv(e),n===null)throw Error(te(387));i=e.pendingProps,s=e.memoizedState,r=s.element,sv(n,e),_c(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=po(Error(te(423)),e),e=um(n,e,i,t,r);break e}else if(i!==r){r=po(Error(te(424)),e),e=um(n,e,i,t,r);break e}else for(Cn=_r(e.stateNode.containerInfo.firstChild),Pn=e,yt=!0,si=null,t=iv(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(uo(),i===r){e=ji(n,e,t);break e}sn(n,e,i,t)}e=e.child}return e;case 5:return ov(e),n===null&&Uh(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,Ph(i,r)?o=null:s!==null&&Ph(i,s)&&(e.flags|=32),Lv(n,e),sn(n,e,o,t),e.child;case 6:return n===null&&Uh(e),null;case 13:return Iv(n,e,t);case 4:return yd(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=ho(e,null,i,t):sn(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ni(i,r),am(n,e,i,r,t);case 7:return sn(n,e,e.pendingProps,t),e.child;case 8:return sn(n,e,e.pendingProps.children,t),e.child;case 12:return sn(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,dt(gc,i._currentValue),i._currentValue=o,s!==null)if(hi(s.value,o)){if(s.children===r.children&&!_n.current){e=ji(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Hi(-1,t&-t),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var u=c.pending;u===null?l.next=l:(l.next=u.next,u.next=l),c.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),Fh(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(te(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),Fh(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}sn(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,no(e,t),r=Xn(r),i=i(r),e.flags|=1,sn(n,e,i,t),e.child;case 14:return i=e.type,r=ni(i,e.pendingProps),r=ni(i.type,r),lm(n,e,i,r,t);case 15:return Rv(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ni(i,r),Gl(n,e),e.tag=1,xn(i)?(n=!0,dc(e)):n=!1,no(e,t),Av(e,i,r),zh(e,i,r,t),Hh(null,e,i,!0,n,t);case 19:return Nv(n,e,t);case 22:return Pv(n,e,t)}throw Error(te(156,e.tag))};function Kv(n,e){return Eg(n,e)}function g1(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Gn(n,e,t,i){return new g1(n,e,t,i)}function Ud(n){return n=n.prototype,!(!n||!n.isReactComponent)}function v1(n){if(typeof n=="function")return Ud(n)?1:0;if(n!=null){if(n=n.$$typeof,n===ed)return 11;if(n===td)return 14}return 2}function Sr(n,e){var t=n.alternate;return t===null?(t=Gn(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function jl(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")Ud(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case ks:return is(t.children,r,s,e);case Jf:o=8,r|=8;break;case lh:return n=Gn(12,t,e,r|2),n.elementType=lh,n.lanes=s,n;case ch:return n=Gn(13,t,e,r),n.elementType=ch,n.lanes=s,n;case uh:return n=Gn(19,t,e,r),n.elementType=uh,n.lanes=s,n;case og:return Hc(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case rg:o=10;break e;case sg:o=9;break e;case ed:o=11;break e;case td:o=14;break e;case or:o=16,i=null;break e}throw Error(te(130,n==null?n:typeof n,""))}return e=Gn(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function is(n,e,t,i){return n=Gn(7,n,i,e),n.lanes=t,n}function Hc(n,e,t,i){return n=Gn(22,n,i,e),n.elementType=og,n.lanes=t,n.stateNode={isHidden:!1},n}function Eu(n,e,t){return n=Gn(6,n,null,e),n.lanes=t,n}function wu(n,e,t){return e=Gn(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function _1(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ru(0),this.expirationTimes=ru(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ru(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Fd(n,e,t,i,r,s,o,a,l){return n=new _1(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Gn(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},xd(s),n}function x1(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Fs,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function Zv(n){if(!n)return Ar;n=n._reactInternals;e:{if(ps(n)!==n||n.tag!==1)throw Error(te(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(xn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(te(171))}if(n.tag===1){var t=n.type;if(xn(t))return Zg(n,t,e)}return e}function Qv(n,e,t,i,r,s,o,a,l){return n=Fd(t,i,!0,n,r,s,o,a,l),n.context=Zv(null),t=n.current,i=ln(),r=Mr(t),s=Hi(i,r),s.callback=e??null,xr(t,s,r),n.current.lanes=r,Da(n,r,i),yn(n,i),n}function Vc(n,e,t,i){var r=e.current,s=ln(),o=Mr(r);return t=Zv(t),e.context===null?e.context=t:e.pendingContext=t,e=Hi(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=xr(r,e,o),n!==null&&(ci(n,r,o,s),Bl(n,r,o)),o}function Ac(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function ym(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function kd(n,e){ym(n,e),(n=n.alternate)&&ym(n,e)}function y1(){return null}var Jv=typeof reportError=="function"?reportError:function(n){console.error(n)};function zd(n){this._internalRoot=n}Gc.prototype.render=zd.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(te(409));Vc(n,e,null,null)};Gc.prototype.unmount=zd.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;cs(function(){Vc(null,n,null,null)}),e[Wi]=null}};function Gc(n){this._internalRoot=n}Gc.prototype.unstable_scheduleHydration=function(n){if(n){var e=Pg();n={blockedOn:null,target:n,priority:e};for(var t=0;t<lr.length&&e!==0&&e<lr[t].priority;t++);lr.splice(t,0,n),t===0&&Dg(n)}};function Od(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Wc(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Mm(){}function M1(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=Ac(o);s.call(c)}}var o=Qv(e,i,n,0,null,!1,!1,"",Mm);return n._reactRootContainer=o,n[Wi]=o.current,xa(n.nodeType===8?n.parentNode:n),cs(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var c=Ac(l);a.call(c)}}var l=Fd(n,0,!1,null,null,!1,!1,"",Mm);return n._reactRootContainer=l,n[Wi]=l.current,xa(n.nodeType===8?n.parentNode:n),cs(function(){Vc(e,l,t,i)}),l}function Xc(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=Ac(o);a.call(l)}}Vc(e,o,n,r)}else o=M1(t,e,n,r,i);return Ac(o)}Cg=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=Zo(e.pendingLanes);t!==0&&(rd(e,t|1),yn(e,Dt()),!(Ze&6)&&(mo=Dt()+500,Pr()))}break;case 13:cs(function(){var i=Xi(n,1);if(i!==null){var r=ln();ci(i,n,1,r)}}),kd(n,1)}};sd=function(n){if(n.tag===13){var e=Xi(n,134217728);if(e!==null){var t=ln();ci(e,n,134217728,t)}kd(n,134217728)}};Rg=function(n){if(n.tag===13){var e=Mr(n),t=Xi(n,e);if(t!==null){var i=ln();ci(t,n,e,i)}kd(n,e)}};Pg=function(){return at};Lg=function(n,e){var t=at;try{return at=n,e()}finally{at=t}};yh=function(n,e,t){switch(e){case"input":if(dh(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=Uc(i);if(!r)throw Error(te(90));lg(i),dh(i,r)}}}break;case"textarea":ug(n,t);break;case"select":e=t.value,e!=null&&Qs(n,!!t.multiple,e,!1)}};vg=Dd;_g=cs;var S1={usingClientEntryPoint:!1,Events:[Na,Hs,Uc,mg,gg,Dd]},zo={findFiberByHostInstance:Kr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},E1={bundleType:zo.bundleType,version:zo.version,rendererPackageName:zo.rendererPackageName,rendererConfig:zo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Ki.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=Mg(n),n===null?null:n.stateNode},findFiberByHostInstance:zo.findFiberByHostInstance||y1,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var sl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!sl.isDisabled&&sl.supportsFiber)try{Lc=sl.inject(E1),Ei=sl}catch{}}In.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=S1;In.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Od(e))throw Error(te(200));return x1(n,e,null,t)};In.createRoot=function(n,e){if(!Od(n))throw Error(te(299));var t=!1,i="",r=Jv;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Fd(n,1,!1,null,null,t,!1,i,r),n[Wi]=e.current,xa(n.nodeType===8?n.parentNode:n),new zd(e)};In.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(te(188)):(n=Object.keys(n).join(","),Error(te(268,n)));return n=Mg(e),n=n===null?null:n.stateNode,n};In.flushSync=function(n){return cs(n)};In.hydrate=function(n,e,t){if(!Wc(e))throw Error(te(200));return Xc(null,n,e,!0,t)};In.hydrateRoot=function(n,e,t){if(!Od(n))throw Error(te(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=Jv;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=Qv(e,null,n,1,t??null,r,!1,s,o),n[Wi]=e.current,xa(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new Gc(e)};In.render=function(n,e,t){if(!Wc(e))throw Error(te(200));return Xc(null,n,e,!1,t)};In.unmountComponentAtNode=function(n){if(!Wc(n))throw Error(te(40));return n._reactRootContainer?(cs(function(){Xc(null,null,n,!1,function(){n._reactRootContainer=null,n[Wi]=null})}),!0):!1};In.unstable_batchedUpdates=Dd;In.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!Wc(t))throw Error(te(200));if(n==null||n._reactInternals===void 0)throw Error(te(38));return Xc(n,e,t,!1,i)};In.version="18.3.1-next-f1338f8080-20240426";function e_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e_)}catch(n){console.error(n)}}e_(),eg.exports=In;var w1=eg.exports,t_,Sm=w1;t_=Sm.createRoot,Sm.hydrateRoot;const Be=(n=0,e=0,t=0)=>({x:n,y:e,z:t}),Ct=(n,e,t)=>n<e?e:n>t?t:n,gi=(n,e,t)=>n+(e-n)*t,On=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),xi=(n,e)=>Math.hypot(n.x-e.x,n.y-e.y,n.z-e.z),Ge=(n,e)=>n+Math.random()*(e-n),$s=n=>n[Math.floor(Math.random()*n.length)],Yl=(n,e)=>{let t=(n-e)%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),t},Fi=(n,e)=>({x:-Math.sin(n)*Math.cos(e),y:Math.sin(e),z:-Math.cos(n)*Math.cos(e)}),zn=(n,e)=>Math.atan2(-(e.x-n.x),-(e.z-n.z)),T1=(n,e)=>Math.atan2(e.y-n.y,Math.hypot(e.x-n.x,e.z-n.z)),nt=(n,e)=>{const t=Math.sin(n*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function Jr(n){for(let e=n.length-1;e>0;e--){const t=Math.floor(Math.random()*(e+1));[n[e],n[t]]=[n[t],n[e]]}return n}const A1={kr7:{gain:.95,crack:2600,body:950,bodyDur:.17,thump:[165,42],tail:.5,metal:640},vx4:{gain:.72,crack:4300,body:1900,bodyDur:.1,thump:[230,80],tail:.32,metal:1450},lr90:{gain:1.35,crack:1700,body:520,bodyDur:.42,thump:[120,26],tail:1.1},wren:{gain:.6,crack:3600,body:1500,bodyDur:.08,thump:[270,110],tail:.22},hush:{gain:.3,crack:1500,body:700,bodyDur:.07,thump:[190,90],tail:.04,metal:2100},basilisk:{gain:1,crack:2200,body:800,bodyDur:.2,thump:[185,38],tail:.6,metal:900}};class b1{constructor(e){this.game=e,this.ctx=null,this.vol=.6,this.off=e.on(t=>this.handle(t))}dispose(){this.off(),this.ctx?.close(),this.ctx=null}unlock(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const e=new AudioContext;this.ctx=e,this.master=e.createGain(),this.master.gain.value=this.vol;const t=e.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=5,this.master.connect(t).connect(e.destination);const i=(s,o,a)=>{const l=e.createBuffer(o,s,e.sampleRate);for(let c=0;c<o;c++){const u=l.getChannelData(c);for(let f=0;f<s;f++)u[f]=(Math.random()*2-1)*a(f/s)}return l};this.noise=i(e.sampleRate*2,1,()=>1),this.verb=e.createConvolver(),this.verb.buffer=i(Math.floor(e.sampleRate*1.3),2,s=>(1-s)**3.2);const r=e.createGain();r.gain.value=.32,this.verb.connect(r).connect(this.master)}setVolume(e){this.vol=e,this.ctx&&this.master.gain.setTargetAtTime(e,this.ctx.currentTime,.02)}out(e,t,i=45,r=0){const s=this.ctx;if(!s||s.state!=="running")return null;const o=s.createGain();if(e){const a=this.game.view,l=a.eye(),c=xi(l,e);if(c>i*1.8)return null;if(t*=1/(1+(c/(i*.28))**1.6),c>.8){const u=Fi(a.yaw,0),f=s.createStereoPanner(),d=s.createBiquadFilter();f.pan.value=Ct(((e.x-l.x)*-u.z+(e.z-l.z)*u.x)/c,-1,1)*.85,d.type="lowpass";const p=!this.game.world.los(l,{x:e.x,y:e.y+1,z:e.z});if(d.frequency.value=(p?1700:14e3)/(1+c*.025),o.connect(d).connect(f).connect(this.master),r+=c*.006,r){const v=s.createGain();v.gain.value=r,f.connect(v).connect(this.verb)}return o.gain.value=t*(p?.7:1),o}}if(o.gain.value=t,o.connect(this.master),r){const a=s.createGain();a.gain.value=r,o.connect(a).connect(this.verb)}return o}hiss(e,t,i,r,s,o=0,a=.8,l=0){if(!e||!this.ctx)return;const c=this.ctx,u=c.currentTime+o,f=c.createBufferSource(),d=c.createBiquadFilter(),p=c.createGain();f.buffer=this.noise,d.type=t,d.frequency.setValueAtTime(i,u),d.Q.value=a,l&&d.frequency.exponentialRampToValueAtTime(l,u+r),p.gain.setValueAtTime(s,u),p.gain.exponentialRampToValueAtTime(8e-4,u+r),f.connect(d).connect(p).connect(e),f.start(u,Math.random()*1.5,r+.02)}tone(e,t,i,r,s,o,a=0){if(!e||!this.ctx)return;const l=this.ctx,c=l.currentTime+a,u=l.createOscillator(),f=l.createGain();u.type=t,u.frequency.setValueAtTime(i,c),u.frequency.exponentialRampToValueAtTime(Math.max(10,r),c+s),f.gain.setValueAtTime(1e-4,c),f.gain.linearRampToValueAtTime(o,c+.003),f.gain.exponentialRampToValueAtTime(8e-4,c+s),u.connect(f).connect(e),u.start(c),u.stop(c+s+.02)}click(e,t,i,r=0){this.hiss(e,"bandpass",t,.035,i,r,4),this.tone(e,"square",t*.5,t*.3,.02,i*.12,r)}handle(e){if(!this.ctx)return;const t=this.game,i=t.view.id,r="id"in e&&e.id===i,s=o=>r?null:o;switch(e.t){case"shot":{const o=A1[e.weapon.id],a=this.out(s(e.from),o.gain*(r?.7:1),65,o.tail*.5),l=.94+Math.random()*.12;if(this.hiss(a,"highpass",o.crack*l,.045,.9),this.hiss(a,"lowpass",o.body*l*2.2,o.bodyDur,.95,0,.7,o.body*.35),this.tone(a,"sine",o.thump[0]*l,o.thump[1],o.bodyDur*1.2,.95),o.metal&&this.tone(a,"triangle",o.metal*l,o.metal*.7,.05,.16,.012),e.weapon.scope){const c=this.out(s(e.from),.4,20);this.click(c,1900,.6,.45),this.click(c,1300,.7,.75),this.click(c,2300,.6,1.02)}break}case"swing":this.hiss(this.out(s(e.pos),.45,16),"bandpass",700,.17,.8,0,1.6,2600);break;case"reload":{const o=this.out(s(e.pos),.5,18),a=e.dur;this.click(o,1500,.8,a*.2),this.hiss(o,"bandpass",900,.09,.3,a*.24),this.click(o,1100,1,a*.62),this.click(o,700,.6,a*.64),this.click(o,2300,.8,a*.75),this.click(o,1700,1,a*.84);break}case"draw":{const o=this.out(s(e.pos),.3,12);this.hiss(o,"bandpass",1300,.12,.35),this.click(o,1900,.7,.12);break}case"dry":this.click(this.out(s(e.pos),.4,10),2500,.8);break;case"scope":if(r){const o=this.out(null,.35);this.click(o,e.on?2700:1900,.6),this.tone(o,"sine",e.on?700:1100,e.on?1500:600,.09,.14,.02)}break;case"step":{const o=this.out(s(e.pos),(r?.16:.62)*e.loud,20),a=Math.random();this.hiss(o,"lowpass",420+a*220,.085,1),this.hiss(o,"bandpass",2300+a*900,.04,.16,.018),this.tone(o,"sine",95+a*20,48,.07,.6);break}case"land":this.hiss(this.out(s(e.pos),.5,20),"lowpass",360,.15,1);break;case"hit":if(e.by===i&&e.id!==i){const o=this.out(null,.5);e.group==="head"?(this.tone(o,"triangle",1850,1750,.16,.5),this.tone(o,"sine",2790,2700,.2,.3)):this.tone(o,"triangle",760,520,.06,.4)}else if(r){const o=this.out(null,.6);this.hiss(o,"lowpass",500,.12,.9),this.tone(o,"sine",140,60,.12,.8)}else this.hiss(this.out(e.pos,.35,16),"lowpass",900,.06,.9);break;case"kill":if(e.by===i&&e.id!==i){const o=this.out(null,.34,1,.3);[659,988,1319].forEach((a,l)=>this.tone(o,"triangle",a,a,.2,.5,l*.055))}break;case"plantStart":{const o=this.out(s(e.pos),.35,16);for(let a=0;a<7;a++)this.tone(o,"square",1150+a%3*170,1150+a%3*170,.06,.18,.35+a*.37);break}case"defuseStart":{const o=this.out(s(e.pos),.5,22);this.click(o,900,1);for(let a=1;a<6;a++)this.click(o,1400+a*150,.5,a*.5);break}case"planted":{const o=this.out(null,.4,1,.4);this.tone(o,"sawtooth",220,218,.5,.2),this.tone(o,"triangle",440,330,.8,.4,.12);break}case"beep":this.tone(this.out(e.pos,.55,42,.1),"square",2050,2050,.07,.3);break;case"defused":{const o=this.out(null,.4,1,.3);[523,659,784].forEach((a,l)=>this.tone(o,"sine",a,a,.3,.5,l*.09));break}case"exploded":{const o=this.out(e.pos,2.2,160,1.1);this.hiss(o,"lowpass",2600,2.4,1,0,.5,60),this.hiss(o,"highpass",1500,.2,.7),this.tone(o,"sine",95,18,1.9,1);break}case"bombPick":case"bombDrop":{const o=this.out(s(e.pos),.35,14);this.click(o,800,.9),this.hiss(o,"lowpass",600,.1,.6);break}case"live":{const o=this.out(null,.3,1,.4);this.tone(o,"triangle",392,392,.18,.5),this.tone(o,"triangle",587,587,.35,.5,.15);break}case"end":{const o=this.out(null,.34,1,.5);(e.winner===t.body.team?[294,440,554,740]:[370,311,277,185]).forEach((c,u)=>{this.tone(o,"triangle",c,c,.5,.42,.25+u*.16),this.tone(o,"sine",c/2,c/2,.6,.35,.25+u*.16)});break}}}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Bd="170",C1=0,Em=1,R1=2,n_=1,i_=2,Ii=3,br=0,cn=1,Vn=2,Er=0,ro=1,ua=2,wm=3,Tm=4,P1=5,Yr=100,L1=101,D1=102,I1=103,N1=104,U1=200,F1=201,k1=202,z1=203,Jh=204,ef=205,O1=206,B1=207,H1=208,V1=209,G1=210,W1=211,X1=212,j1=213,Y1=214,tf=0,nf=1,rf=2,go=3,sf=4,of=5,af=6,lf=7,jc=0,$1=1,q1=2,wr=0,K1=1,Z1=2,Q1=3,r_=4,J1=5,eM=6,tM=7,s_=300,vo=301,_o=302,cf=303,uf=304,Yc=306,bc=1e3,es=1001,hf=1002,Ln=1003,nM=1004,ol=1005,Mi=1006,Tu=1007,ts=1008,Yi=1009,o_=1010,a_=1011,Ca=1012,Hd=1013,us=1014,Si=1015,Fa=1016,Vd=1017,Gd=1018,xo=1020,l_=35902,c_=1021,u_=1022,ai=1023,h_=1024,f_=1025,so=1026,yo=1027,Wd=1028,Xd=1029,d_=1030,jd=1031,Yd=1033,$l=33776,ql=33777,Kl=33778,Zl=33779,ff=35840,df=35841,pf=35842,mf=35843,gf=36196,vf=37492,_f=37496,xf=37808,yf=37809,Mf=37810,Sf=37811,Ef=37812,wf=37813,Tf=37814,Af=37815,bf=37816,Cf=37817,Rf=37818,Pf=37819,Lf=37820,Df=37821,Ql=36492,If=36494,Nf=36495,p_=36283,Uf=36284,Ff=36285,kf=36286,iM=3200,rM=3201,$d=0,sM=1,ur="",An="srgb",To="srgb-linear",$c="linear",lt="srgb",xs=7680,Am=519,oM=512,aM=513,lM=514,m_=515,cM=516,uM=517,hM=518,fM=519,bm=35044,Cm="300 es",Bi=2e3,Cc=2001;class Ao{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Au=Math.PI/180,zf=180/Math.PI;function ka(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[i&255]+Zt[i>>8&255]+Zt[i>>16&255]+Zt[i>>24&255]).toLowerCase()}function mn(n,e,t){return Math.max(e,Math.min(t,n))}function dM(n,e){return(n%e+e)%e}function bu(n,e,t){return(1-t)*n+t*e}function Oo(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function dn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class We{constructor(e=0,t=0){We.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(mn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ue{constructor(e,t,i,r,s,o,a,l,c){Ue.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],d=i[2],p=i[5],v=i[8],_=r[0],g=r[3],h=r[6],m=r[1],x=r[4],y=r[7],C=r[2],T=r[5],A=r[8];return s[0]=o*_+a*m+l*C,s[3]=o*g+a*x+l*T,s[6]=o*h+a*y+l*A,s[1]=c*_+u*m+f*C,s[4]=c*g+u*x+f*T,s[7]=c*h+u*y+f*A,s[2]=d*_+p*m+v*C,s[5]=d*g+p*x+v*T,s[8]=d*h+p*y+v*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,d=a*l-u*s,p=c*s-o*l,v=t*f+i*d+r*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/v;return e[0]=f*_,e[1]=(r*c-u*i)*_,e[2]=(a*i-r*o)*_,e[3]=d*_,e[4]=(u*t-r*l)*_,e[5]=(r*s-a*t)*_,e[6]=p*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Cu.makeScale(e,t)),this}rotate(e){return this.premultiply(Cu.makeRotation(-e)),this}translate(e,t){return this.premultiply(Cu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Cu=new Ue;function g_(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Rc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function pM(){const n=Rc("canvas");return n.style.display="block",n}const Rm={};function Jo(n){n in Rm||(Rm[n]=!0,console.warn(n))}function mM(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function gM(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function vM(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Ke={enabled:!0,workingColorSpace:To,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===lt&&(n.r=Vi(n.r),n.g=Vi(n.g),n.b=Vi(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===lt&&(n.r=oo(n.r),n.g=oo(n.g),n.b=oo(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ur?$c:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Vi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function oo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const Pm=[.64,.33,.3,.6,.15,.06],Lm=[.2126,.7152,.0722],Dm=[.3127,.329],Im=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nm=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ke.define({[To]:{primaries:Pm,whitePoint:Dm,transfer:$c,toXYZ:Im,fromXYZ:Nm,luminanceCoefficients:Lm,workingColorSpaceConfig:{unpackColorSpace:An},outputColorSpaceConfig:{drawingBufferColorSpace:An}},[An]:{primaries:Pm,whitePoint:Dm,transfer:lt,toXYZ:Im,fromXYZ:Nm,luminanceCoefficients:Lm,outputColorSpaceConfig:{drawingBufferColorSpace:An}}});let ys;class _M{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ys===void 0&&(ys=Rc("canvas")),ys.width=e.width,ys.height=e.height;const i=ys.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=ys}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Rc("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Vi(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Vi(t[i]/255)*255):t[i]=Vi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let xM=0;class v_{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xM++}),this.uuid=ka(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ru(r[o].image)):s.push(Ru(r[o]))}else s=Ru(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Ru(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_M.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let yM=0;class tn extends Ao{constructor(e=tn.DEFAULT_IMAGE,t=tn.DEFAULT_MAPPING,i=es,r=es,s=Mi,o=ts,a=ai,l=Yi,c=tn.DEFAULT_ANISOTROPY,u=ur){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yM++}),this.uuid=ka(),this.name="",this.source=new v_(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==s_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bc:e.x=e.x-Math.floor(e.x);break;case es:e.x=e.x<0?0:1;break;case hf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case bc:e.y=e.y-Math.floor(e.y);break;case es:e.y=e.y<0?0:1;break;case hf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=s_;tn.DEFAULT_ANISOTROPY=1;class ct{constructor(e=0,t=0,i=0,r=1){ct.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],f=l[8],d=l[1],p=l[5],v=l[9],_=l[2],g=l[6],h=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-_)<.01&&Math.abs(v-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+_)<.1&&Math.abs(v+g)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,y=(p+1)/2,C=(h+1)/2,T=(u+d)/4,A=(f+_)/4,R=(v+g)/4;return x>y&&x>C?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=T/i,s=A/i):y>C?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=T/r,s=R/r):C<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(C),i=A/s,r=R/s),this.set(i,r,s,t),this}let m=Math.sqrt((g-v)*(g-v)+(f-_)*(f-_)+(d-u)*(d-u));return Math.abs(m)<.001&&(m=1),this.x=(g-v)/m,this.y=(f-_)/m,this.z=(d-u)/m,this.w=Math.acos((c+p+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class MM extends Ao{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);const r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new tn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new v_(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hs extends MM{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class __ extends tn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class SM extends tn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class za{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3];const d=s[o+0],p=s[o+1],v=s[o+2],_=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=v,e[t+3]=_;return}if(f!==_||l!==d||c!==p||u!==v){let g=1-a;const h=l*d+c*p+u*v+f*_,m=h>=0?1:-1,x=1-h*h;if(x>Number.EPSILON){const C=Math.sqrt(x),T=Math.atan2(C,h*m);g=Math.sin(g*T)/C,a=Math.sin(a*T)/C}const y=a*m;if(l=l*g+d*y,c=c*g+p*y,u=u*g+v*y,f=f*g+_*y,g===1-a){const C=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=C,c*=C,u*=C,f*=C}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[o],d=s[o+1],p=s[o+2],v=s[o+3];return e[t]=a*v+u*f+l*p-c*d,e[t+1]=l*v+u*d+c*f-a*p,e[t+2]=c*v+u*p+a*d-l*f,e[t+3]=u*v-a*f-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),f=a(s/2),d=l(i/2),p=l(r/2),v=l(s/2);switch(o){case"XYZ":this._x=d*u*f+c*p*v,this._y=c*p*f-d*u*v,this._z=c*u*v+d*p*f,this._w=c*u*f-d*p*v;break;case"YXZ":this._x=d*u*f+c*p*v,this._y=c*p*f-d*u*v,this._z=c*u*v-d*p*f,this._w=c*u*f+d*p*v;break;case"ZXY":this._x=d*u*f-c*p*v,this._y=c*p*f+d*u*v,this._z=c*u*v+d*p*f,this._w=c*u*f-d*p*v;break;case"ZYX":this._x=d*u*f-c*p*v,this._y=c*p*f+d*u*v,this._z=c*u*v-d*p*f,this._w=c*u*f+d*p*v;break;case"YZX":this._x=d*u*f+c*p*v,this._y=c*p*f+d*u*v,this._z=c*u*v-d*p*f,this._w=c*u*f-d*p*v;break;case"XZY":this._x=d*u*f-c*p*v,this._y=c*p*f-d*u*v,this._z=c*u*v+d*p*f,this._w=c*u*f+d*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],d=i+a+f;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>f){const p=2*Math.sqrt(1+i-a-f);this._w=(u-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>f){const p=2*Math.sqrt(1+a-i-f);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+f-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mn(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(e=0,t=0,i=0){I.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Um.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Um.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+l*c+o*f-a*u,this.y=i+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Pu.copy(this).projectOnVector(e),this.sub(Pu)}reflect(e){return this.sub(Pu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(mn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Pu=new I,Um=new za;class ms{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Qn):Qn.fromBufferAttribute(s,o),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),al.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),al.copy(i.boundingBox)),al.applyMatrix4(e.matrixWorld),this.union(al)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Bo),ll.subVectors(this.max,Bo),Ms.subVectors(e.a,Bo),Ss.subVectors(e.b,Bo),Es.subVectors(e.c,Bo),er.subVectors(Ss,Ms),tr.subVectors(Es,Ss),Ir.subVectors(Ms,Es);let t=[0,-er.z,er.y,0,-tr.z,tr.y,0,-Ir.z,Ir.y,er.z,0,-er.x,tr.z,0,-tr.x,Ir.z,0,-Ir.x,-er.y,er.x,0,-tr.y,tr.x,0,-Ir.y,Ir.x,0];return!Lu(t,Ms,Ss,Es,ll)||(t=[1,0,0,0,1,0,0,0,1],!Lu(t,Ms,Ss,Es,ll))?!1:(cl.crossVectors(er,tr),t=[cl.x,cl.y,cl.z],Lu(t,Ms,Ss,Es,ll))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ci=[new I,new I,new I,new I,new I,new I,new I,new I],Qn=new I,al=new ms,Ms=new I,Ss=new I,Es=new I,er=new I,tr=new I,Ir=new I,Bo=new I,ll=new I,cl=new I,Nr=new I;function Lu(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Nr.fromArray(n,s);const a=r.x*Math.abs(Nr.x)+r.y*Math.abs(Nr.y)+r.z*Math.abs(Nr.z),l=e.dot(Nr),c=t.dot(Nr),u=i.dot(Nr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const EM=new ms,Ho=new I,Du=new I;class Oa{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):EM.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ho.subVectors(e,this.center);const t=Ho.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ho,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Du.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ho.copy(e.center).add(Du)),this.expandByPoint(Ho.copy(e.center).sub(Du))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ri=new I,Iu=new I,ul=new I,nr=new I,Nu=new I,hl=new I,Uu=new I;class wM{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ri.copy(this.origin).addScaledVector(this.direction,t),Ri.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Iu.copy(e).add(t).multiplyScalar(.5),ul.copy(t).sub(e).normalize(),nr.copy(this.origin).sub(Iu);const s=e.distanceTo(t)*.5,o=-this.direction.dot(ul),a=nr.dot(this.direction),l=-nr.dot(ul),c=nr.lengthSq(),u=Math.abs(1-o*o);let f,d,p,v;if(u>0)if(f=o*l-a,d=o*a-l,v=s*u,f>=0)if(d>=-v)if(d<=v){const _=1/u;f*=_,d*=_,p=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d<=-v?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+c):d<=v?(f=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Iu).addScaledVector(ul,d),p}intersectSphere(e,t){Ri.subVectors(e.center,this.origin);const i=Ri.dot(this.direction),r=Ri.dot(Ri)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ri)!==null}intersectTriangle(e,t,i,r,s){Nu.subVectors(t,e),hl.subVectors(i,e),Uu.crossVectors(Nu,hl);let o=this.direction.dot(Uu),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;nr.subVectors(this.origin,e);const l=a*this.direction.dot(hl.crossVectors(nr,hl));if(l<0)return null;const c=a*this.direction.dot(Nu.cross(nr));if(c<0||l+c>o)return null;const u=-a*nr.dot(Uu);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ut{constructor(e,t,i,r,s,o,a,l,c,u,f,d,p,v,_,g){ut.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,f,d,p,v,_,g)}set(e,t,i,r,s,o,a,l,c,u,f,d,p,v,_,g){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=u,h[10]=f,h[14]=d,h[3]=p,h[7]=v,h[11]=_,h[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ut().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/ws.setFromMatrixColumn(e,0).length(),s=1/ws.setFromMatrixColumn(e,1).length(),o=1/ws.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const d=o*u,p=o*f,v=a*u,_=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=p+v*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=v+p*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*u,p=l*f,v=c*u,_=c*f;t[0]=d+_*a,t[4]=v*a-p,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=p*a-v,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*u,p=l*f,v=c*u,_=c*f;t[0]=d-_*a,t[4]=-o*f,t[8]=v+p*a,t[1]=p+v*a,t[5]=o*u,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*u,p=o*f,v=a*u,_=a*f;t[0]=l*u,t[4]=v*c-p,t[8]=d*c+_,t[1]=l*f,t[5]=_*c+d,t[9]=p*c-v,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,p=o*c,v=a*l,_=a*c;t[0]=l*u,t[4]=_-d*f,t[8]=v*f+p,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*f+v,t[10]=d-_*f}else if(e.order==="XZY"){const d=o*l,p=o*c,v=a*l,_=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=d*f+_,t[5]=o*u,t[9]=p*f-v,t[2]=v*f-p,t[6]=a*u,t[10]=_*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(TM,e,AM)}lookAt(e,t,i){const r=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),ir.crossVectors(i,Sn),ir.lengthSq()===0&&(Math.abs(i.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),ir.crossVectors(i,Sn)),ir.normalize(),fl.crossVectors(Sn,ir),r[0]=ir.x,r[4]=fl.x,r[8]=Sn.x,r[1]=ir.y,r[5]=fl.y,r[9]=Sn.y,r[2]=ir.z,r[6]=fl.z,r[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],d=i[9],p=i[13],v=i[2],_=i[6],g=i[10],h=i[14],m=i[3],x=i[7],y=i[11],C=i[15],T=r[0],A=r[4],R=r[8],E=r[12],M=r[1],P=r[5],V=r[9],B=r[13],$=r[2],Q=r[6],j=r[10],J=r[14],D=r[3],X=r[7],Z=r[11],ae=r[15];return s[0]=o*T+a*M+l*$+c*D,s[4]=o*A+a*P+l*Q+c*X,s[8]=o*R+a*V+l*j+c*Z,s[12]=o*E+a*B+l*J+c*ae,s[1]=u*T+f*M+d*$+p*D,s[5]=u*A+f*P+d*Q+p*X,s[9]=u*R+f*V+d*j+p*Z,s[13]=u*E+f*B+d*J+p*ae,s[2]=v*T+_*M+g*$+h*D,s[6]=v*A+_*P+g*Q+h*X,s[10]=v*R+_*V+g*j+h*Z,s[14]=v*E+_*B+g*J+h*ae,s[3]=m*T+x*M+y*$+C*D,s[7]=m*A+x*P+y*Q+C*X,s[11]=m*R+x*V+y*j+C*Z,s[15]=m*E+x*B+y*J+C*ae,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],d=e[10],p=e[14],v=e[3],_=e[7],g=e[11],h=e[15];return v*(+s*l*f-r*c*f-s*a*d+i*c*d+r*a*p-i*l*p)+_*(+t*l*p-t*c*d+s*o*d-r*o*p+r*c*u-s*l*u)+g*(+t*c*f-t*a*p-s*o*f+i*o*p+s*a*u-i*c*u)+h*(-r*a*u-t*l*f+t*a*d+r*o*f-i*o*d+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],d=e[10],p=e[11],v=e[12],_=e[13],g=e[14],h=e[15],m=f*g*c-_*d*c+_*l*p-a*g*p-f*l*h+a*d*h,x=v*d*c-u*g*c-v*l*p+o*g*p+u*l*h-o*d*h,y=u*_*c-v*f*c+v*a*p-o*_*p-u*a*h+o*f*h,C=v*f*l-u*_*l-v*a*d+o*_*d+u*a*g-o*f*g,T=t*m+i*x+r*y+s*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return e[0]=m*A,e[1]=(_*d*s-f*g*s-_*r*p+i*g*p+f*r*h-i*d*h)*A,e[2]=(a*g*s-_*l*s+_*r*c-i*g*c-a*r*h+i*l*h)*A,e[3]=(f*l*s-a*d*s-f*r*c+i*d*c+a*r*p-i*l*p)*A,e[4]=x*A,e[5]=(u*g*s-v*d*s+v*r*p-t*g*p-u*r*h+t*d*h)*A,e[6]=(v*l*s-o*g*s-v*r*c+t*g*c+o*r*h-t*l*h)*A,e[7]=(o*d*s-u*l*s+u*r*c-t*d*c-o*r*p+t*l*p)*A,e[8]=y*A,e[9]=(v*f*s-u*_*s-v*i*p+t*_*p+u*i*h-t*f*h)*A,e[10]=(o*_*s-v*a*s+v*i*c-t*_*c-o*i*h+t*a*h)*A,e[11]=(u*a*s-o*f*s-u*i*c+t*f*c+o*i*p-t*a*p)*A,e[12]=C*A,e[13]=(u*_*r-v*f*r+v*i*d-t*_*d-u*i*g+t*f*g)*A,e[14]=(v*a*r-o*_*r-v*i*l+t*_*l+o*i*g-t*a*g)*A,e[15]=(o*f*r-u*a*r+u*i*l-t*f*l-o*i*d+t*a*d)*A,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,d=s*c,p=s*u,v=s*f,_=o*u,g=o*f,h=a*f,m=l*c,x=l*u,y=l*f,C=i.x,T=i.y,A=i.z;return r[0]=(1-(_+h))*C,r[1]=(p+y)*C,r[2]=(v-x)*C,r[3]=0,r[4]=(p-y)*T,r[5]=(1-(d+h))*T,r[6]=(g+m)*T,r[7]=0,r[8]=(v+x)*A,r[9]=(g-m)*A,r[10]=(1-(d+_))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=ws.set(r[0],r[1],r[2]).length();const o=ws.set(r[4],r[5],r[6]).length(),a=ws.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Jn.copy(this);const c=1/s,u=1/o,f=1/a;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=u,Jn.elements[5]*=u,Jn.elements[6]*=u,Jn.elements[8]*=f,Jn.elements[9]*=f,Jn.elements[10]*=f,t.setFromRotationMatrix(Jn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=Bi){const l=this.elements,c=2*s/(t-e),u=2*s/(i-r),f=(t+e)/(t-e),d=(i+r)/(i-r);let p,v;if(a===Bi)p=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===Cc)p=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Bi){const l=this.elements,c=1/(t-e),u=1/(i-r),f=1/(o-s),d=(t+e)*c,p=(i+r)*u;let v,_;if(a===Bi)v=(o+s)*f,_=-2*f;else if(a===Cc)v=s*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const ws=new I,Jn=new ut,TM=new I(0,0,0),AM=new I(1,1,1),ir=new I,fl=new I,Sn=new I,Fm=new ut,km=new za;class Yn{constructor(e=0,t=0,i=0,r=Yn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(mn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-mn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(mn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-mn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(mn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-mn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Fm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return km.setFromEuler(this),this.setFromQuaternion(km,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Yn.DEFAULT_ORDER="XYZ";class x_{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let bM=0;const zm=new I,Ts=new za,Pi=new ut,dl=new I,Vo=new I,CM=new I,RM=new za,Om=new I(1,0,0),Bm=new I(0,1,0),Hm=new I(0,0,1),Vm={type:"added"},PM={type:"removed"},As={type:"childadded",child:null},Fu={type:"childremoved",child:null};class Wt extends Ao{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bM++}),this.uuid=ka(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Wt.DEFAULT_UP.clone();const e=new I,t=new Yn,i=new za,r=new I(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ut},normalMatrix:{value:new Ue}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=Wt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new x_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ts.setFromAxisAngle(e,t),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(e,t){return Ts.setFromAxisAngle(e,t),this.quaternion.premultiply(Ts),this}rotateX(e){return this.rotateOnAxis(Om,e)}rotateY(e){return this.rotateOnAxis(Bm,e)}rotateZ(e){return this.rotateOnAxis(Hm,e)}translateOnAxis(e,t){return zm.copy(e).applyQuaternion(this.quaternion),this.position.add(zm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Om,e)}translateY(e){return this.translateOnAxis(Bm,e)}translateZ(e){return this.translateOnAxis(Hm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?dl.copy(e):dl.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(Vo,dl,this.up):Pi.lookAt(dl,Vo,this.up),this.quaternion.setFromRotationMatrix(Pi),r&&(Pi.extractRotation(r.matrixWorld),Ts.setFromRotationMatrix(Pi),this.quaternion.premultiply(Ts.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vm),As.child=e,this.dispatchEvent(As),As.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(PM),Fu.child=e,this.dispatchEvent(Fu),Fu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vm),As.child=e,this.dispatchEvent(As),As.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,e,CM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,RM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),d=o(e.skeletons),p=o(e.animations),v=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),v.length>0&&(i.nodes=v)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Wt.DEFAULT_UP=new I(0,1,0);Wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ei=new I,Li=new I,ku=new I,Di=new I,bs=new I,Cs=new I,Gm=new I,zu=new I,Ou=new I,Bu=new I,Hu=new ct,Vu=new ct,Gu=new ct;class oi{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),ei.subVectors(e,t),r.cross(ei);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){ei.subVectors(r,t),Li.subVectors(i,t),ku.subVectors(e,t);const o=ei.dot(ei),a=ei.dot(Li),l=ei.dot(ku),c=Li.dot(Li),u=Li.dot(ku),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;const d=1/f,p=(c*l-a*u)*d,v=(o*u-a*l)*d;return s.set(1-p-v,v,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Di.x),l.addScaledVector(o,Di.y),l.addScaledVector(a,Di.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Hu.setScalar(0),Vu.setScalar(0),Gu.setScalar(0),Hu.fromBufferAttribute(e,t),Vu.fromBufferAttribute(e,i),Gu.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Hu,s.x),o.addScaledVector(Vu,s.y),o.addScaledVector(Gu,s.z),o}static isFrontFacing(e,t,i,r){return ei.subVectors(i,t),Li.subVectors(e,t),ei.cross(Li).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),ei.cross(Li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return oi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return oi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return oi.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return oi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return oi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;bs.subVectors(r,i),Cs.subVectors(s,i),zu.subVectors(e,i);const l=bs.dot(zu),c=Cs.dot(zu);if(l<=0&&c<=0)return t.copy(i);Ou.subVectors(e,r);const u=bs.dot(Ou),f=Cs.dot(Ou);if(u>=0&&f<=u)return t.copy(r);const d=l*f-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(bs,o);Bu.subVectors(e,s);const p=bs.dot(Bu),v=Cs.dot(Bu);if(v>=0&&p<=v)return t.copy(s);const _=p*c-l*v;if(_<=0&&c>=0&&v<=0)return a=c/(c-v),t.copy(i).addScaledVector(Cs,a);const g=u*v-p*f;if(g<=0&&f-u>=0&&p-v>=0)return Gm.subVectors(s,r),a=(f-u)/(f-u+(p-v)),t.copy(r).addScaledVector(Gm,a);const h=1/(g+_+d);return o=_*h,a=d*h,t.copy(i).addScaledVector(bs,o).addScaledVector(Cs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const y_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rr={h:0,s:0,l:0},pl={h:0,s:0,l:0};function Wu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Oe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=An){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ke.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Ke.workingColorSpace){if(e=dM(e,1),t=mn(t,0,1),i=mn(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Wu(o,s,e+1/3),this.g=Wu(o,s,e),this.b=Wu(o,s,e-1/3)}return Ke.toWorkingColorSpace(this,r),this}setStyle(e,t=An){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=An){const i=y_[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}copyLinearToSRGB(e){return this.r=oo(e.r),this.g=oo(e.g),this.b=oo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=An){return Ke.fromWorkingColorSpace(Qt.copy(this),e),Math.round(mn(Qt.r*255,0,255))*65536+Math.round(mn(Qt.g*255,0,255))*256+Math.round(mn(Qt.b*255,0,255))}getHexString(e=An){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.fromWorkingColorSpace(Qt.copy(this),t);const i=Qt.r,r=Qt.g,s=Qt.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ke.workingColorSpace){return Ke.fromWorkingColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=An){Ke.fromWorkingColorSpace(Qt.copy(this),e);const t=Qt.r,i=Qt.g,r=Qt.b;return e!==An?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(rr),this.setHSL(rr.h+e,rr.s+t,rr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(rr),e.getHSL(pl);const i=bu(rr.h,pl.h,t),r=bu(rr.s,pl.s,t),s=bu(rr.l,pl.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Qt=new Oe;Oe.NAMES=y_;let LM=0;class bo extends Ao{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:LM++}),this.uuid=ka(),this.name="",this.blending=ro,this.side=br,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jh,this.blendDst=ef,this.blendEquation=Yr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=go,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Am,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xs,this.stencilZFail=xs,this.stencilZPass=xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ro&&(i.blending=this.blending),this.side!==br&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Jh&&(i.blendSrc=this.blendSrc),this.blendDst!==ef&&(i.blendDst=this.blendDst),this.blendEquation!==Yr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==go&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Am&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==xs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==xs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class dr extends bo{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=jc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Nt=new I,ml=new We;class ui{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=bm,this.updateRanges=[],this.gpuType=Si,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ml.fromBufferAttribute(this,t),ml.applyMatrix3(e),this.setXY(t,ml.x,ml.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Oo(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=dn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Oo(t,this.array)),t}setX(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Oo(t,this.array)),t}setY(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Oo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Oo(t,this.array)),t}setW(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),i=dn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),i=dn(i,this.array),r=dn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),i=dn(i,this.array),r=dn(r,this.array),s=dn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==bm&&(e.usage=this.usage),e}}class M_ extends ui{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class S_ extends ui{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Ft extends ui{constructor(e,t,i){super(new Float32Array(e),t,i)}}let DM=0;const kn=new ut,Xu=new Wt,Rs=new I,En=new ms,Go=new ms,Ht=new I;class $n extends Ao{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:DM++}),this.uuid=ka(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(g_(e)?S_:M_)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ue().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return kn.makeRotationFromQuaternion(e),this.applyMatrix4(kn),this}rotateX(e){return kn.makeRotationX(e),this.applyMatrix4(kn),this}rotateY(e){return kn.makeRotationY(e),this.applyMatrix4(kn),this}rotateZ(e){return kn.makeRotationZ(e),this.applyMatrix4(kn),this}translate(e,t,i){return kn.makeTranslation(e,t,i),this.applyMatrix4(kn),this}scale(e,t,i){return kn.makeScale(e,t,i),this.applyMatrix4(kn),this}lookAt(e){return Xu.lookAt(e),Xu.updateMatrix(),this.applyMatrix4(Xu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ft(i,3))}else{for(let i=0,r=t.count;i<r;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ms);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];En.setFromBufferAttribute(s),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oa);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const i=this.boundingSphere.center;if(En.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Go.setFromBufferAttribute(a),this.morphTargetsRelative?(Ht.addVectors(En.min,Go.min),En.expandByPoint(Ht),Ht.addVectors(En.max,Go.max),En.expandByPoint(Ht)):(En.expandByPoint(Go.min),En.expandByPoint(Go.max))}En.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Ht.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Ht));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ht.fromBufferAttribute(a,c),l&&(Rs.fromBufferAttribute(e,c),Ht.add(Rs)),r=Math.max(r,i.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ui(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<i.count;R++)a[R]=new I,l[R]=new I;const c=new I,u=new I,f=new I,d=new We,p=new We,v=new We,_=new I,g=new I;function h(R,E,M){c.fromBufferAttribute(i,R),u.fromBufferAttribute(i,E),f.fromBufferAttribute(i,M),d.fromBufferAttribute(s,R),p.fromBufferAttribute(s,E),v.fromBufferAttribute(s,M),u.sub(c),f.sub(c),p.sub(d),v.sub(d);const P=1/(p.x*v.y-v.x*p.y);isFinite(P)&&(_.copy(u).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(P),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(P),a[R].add(_),a[E].add(_),a[M].add(_),l[R].add(g),l[E].add(g),l[M].add(g))}let m=this.groups;m.length===0&&(m=[{start:0,count:e.count}]);for(let R=0,E=m.length;R<E;++R){const M=m[R],P=M.start,V=M.count;for(let B=P,$=P+V;B<$;B+=3)h(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const x=new I,y=new I,C=new I,T=new I;function A(R){C.fromBufferAttribute(r,R),T.copy(C);const E=a[R];x.copy(E),x.sub(C.multiplyScalar(C.dot(E))).normalize(),y.crossVectors(T,E);const P=y.dot(l[R])<0?-1:1;o.setXYZW(R,x.x,x.y,x.z,P)}for(let R=0,E=m.length;R<E;++R){const M=m[R],P=M.start,V=M.count;for(let B=P,$=P+V;B<$;B+=3)A(e.getX(B+0)),A(e.getX(B+1)),A(e.getX(B+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ui(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const r=new I,s=new I,o=new I,a=new I,l=new I,c=new I,u=new I,f=new I;if(e)for(let d=0,p=e.count;d<p;d+=3){const v=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(i,v),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),a.add(u),l.add(u),c.add(u),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ht.fromBufferAttribute(e,t),Ht.normalize(),e.setXYZ(t,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,f=a.normalized,d=new c.constructor(l.length*u);let p=0,v=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*u;for(let h=0;h<u;h++)d[v++]=c[p++]}return new ui(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new $n,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){const d=c[u],p=e(d,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){const p=c[f];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],f=s[c];for(let d=0,p=f.length;d<p;d++)u.push(f[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Wm=new ut,Ur=new wM,gl=new Oa,Xm=new I,vl=new I,_l=new I,xl=new I,ju=new I,yl=new I,jm=new I,Ml=new I;class It extends Wt{constructor(e=new $n,t=new dr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){yl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],f=s[l];u!==0&&(ju.fromBufferAttribute(f,e),o?yl.addScaledVector(ju,u):yl.addScaledVector(ju.sub(t),u))}t.add(yl)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),gl.copy(i.boundingSphere),gl.applyMatrix4(s),Ur.copy(e.ray).recast(e.near),!(gl.containsPoint(Ur.origin)===!1&&(Ur.intersectSphere(gl,Xm)===null||Ur.origin.distanceToSquared(Xm)>(e.far-e.near)**2))&&(Wm.copy(s).invert(),Ur.copy(e.ray).applyMatrix4(Wm),!(i.boundingBox!==null&&Ur.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ur)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,_=d.length;v<_;v++){const g=d[v],h=o[g.materialIndex],m=Math.max(g.start,p.start),x=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let y=m,C=x;y<C;y+=3){const T=a.getX(y),A=a.getX(y+1),R=a.getX(y+2);r=Sl(this,h,e,i,c,u,f,T,A,R),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const v=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let g=v,h=_;g<h;g+=3){const m=a.getX(g),x=a.getX(g+1),y=a.getX(g+2);r=Sl(this,o,e,i,c,u,f,m,x,y),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,_=d.length;v<_;v++){const g=d[v],h=o[g.materialIndex],m=Math.max(g.start,p.start),x=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let y=m,C=x;y<C;y+=3){const T=y,A=y+1,R=y+2;r=Sl(this,h,e,i,c,u,f,T,A,R),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const v=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let g=v,h=_;g<h;g+=3){const m=g,x=g+1,y=g+2;r=Sl(this,o,e,i,c,u,f,m,x,y),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function IM(n,e,t,i,r,s,o,a){let l;if(e.side===cn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===br,a),l===null)return null;Ml.copy(a),Ml.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Ml);return c<t.near||c>t.far?null:{distance:c,point:Ml.clone(),object:n}}function Sl(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,vl),n.getVertexPosition(l,_l),n.getVertexPosition(c,xl);const u=IM(n,e,t,i,vl,_l,xl,jm);if(u){const f=new I;oi.getBarycoord(jm,vl,_l,xl,f),r&&(u.uv=oi.getInterpolatedAttribute(r,a,l,c,f,new We)),s&&(u.uv1=oi.getInterpolatedAttribute(s,a,l,c,f,new We)),o&&(u.normal=oi.getInterpolatedAttribute(o,a,l,c,f,new I),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new I,materialIndex:0};oi.getNormal(vl,_l,xl,d.normal),u.face=d,u.barycoord=f}return u}class $i extends $n{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],f=[];let d=0,p=0;v("z","y","x",-1,-1,i,t,e,o,s,0),v("z","y","x",1,-1,i,t,-e,o,s,1),v("x","z","y",1,1,e,i,t,r,o,2),v("x","z","y",1,-1,e,i,-t,r,o,3),v("x","y","z",1,-1,e,t,i,r,s,4),v("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(u,3)),this.setAttribute("uv",new Ft(f,2));function v(_,g,h,m,x,y,C,T,A,R,E){const M=y/A,P=C/R,V=y/2,B=C/2,$=T/2,Q=A+1,j=R+1;let J=0,D=0;const X=new I;for(let Z=0;Z<j;Z++){const ae=Z*P-B;for(let Se=0;Se<Q;Se++){const Qe=Se*M-V;X[_]=Qe*m,X[g]=ae*x,X[h]=$,c.push(X.x,X.y,X.z),X[_]=0,X[g]=0,X[h]=T>0?1:-1,u.push(X.x,X.y,X.z),f.push(Se/A),f.push(1-Z/R),J+=1}}for(let Z=0;Z<R;Z++)for(let ae=0;ae<A;ae++){const Se=d+ae+Q*Z,Qe=d+ae+Q*(Z+1),W=d+(ae+1)+Q*(Z+1),ne=d+(ae+1)+Q*Z;l.push(Se,Qe,ne),l.push(Qe,W,ne),D+=6}a.addGroup(p,D,E),p+=D,d+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Mo(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function rn(n){const e={};for(let t=0;t<n.length;t++){const i=Mo(n[t]);for(const r in i)e[r]=i[r]}return e}function NM(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function E_(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}const UM={clone:Mo,merge:rn};var FM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class qi extends bo{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=FM,this.fragmentShader=kM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Mo(e.uniforms),this.uniformsGroups=NM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class w_ extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=Bi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const sr=new I,Ym=new We,$m=new We;class gn extends w_{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=zf*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Au*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zf*2*Math.atan(Math.tan(Au*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(sr.x,sr.y).multiplyScalar(-e/sr.z),sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(sr.x,sr.y).multiplyScalar(-e/sr.z)}getViewSize(e,t){return this.getViewBounds(e,Ym,$m),t.subVectors($m,Ym)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Au*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ps=-90,Ls=1;class zM extends Wt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new gn(Ps,Ls,e,t);r.layers=this.layers,this.add(r);const s=new gn(Ps,Ls,e,t);s.layers=this.layers,this.add(s);const o=new gn(Ps,Ls,e,t);o.layers=this.layers,this.add(o);const a=new gn(Ps,Ls,e,t);a.layers=this.layers,this.add(a);const l=new gn(Ps,Ls,e,t);l.layers=this.layers,this.add(l);const c=new gn(Ps,Ls,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===Bi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Cc)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(f,d,p),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class T_ extends tn{constructor(e,t,i,r,s,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:vo,super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class OM extends hs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new T_(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Mi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new $i(5,5,5),s=new qi({name:"CubemapFromEquirect",uniforms:Mo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:cn,blending:Er});s.uniforms.tEquirect.value=t;const o=new It(r,s),a=t.minFilter;return t.minFilter===ts&&(t.minFilter=Mi),new zM(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const Yu=new I,BM=new I,HM=new Ue;class Xr{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Yu.subVectors(i,t).cross(BM.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Yu),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||HM.getNormalMatrix(e),r=this.coplanarPoint(Yu).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Fr=new Oa,El=new I;class qd{constructor(e=new Xr,t=new Xr,i=new Xr,r=new Xr,s=new Xr,o=new Xr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Bi){const i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],f=r[6],d=r[7],p=r[8],v=r[9],_=r[10],g=r[11],h=r[12],m=r[13],x=r[14],y=r[15];if(i[0].setComponents(l-s,d-c,g-p,y-h).normalize(),i[1].setComponents(l+s,d+c,g+p,y+h).normalize(),i[2].setComponents(l+o,d+u,g+v,y+m).normalize(),i[3].setComponents(l-o,d-u,g-v,y-m).normalize(),i[4].setComponents(l-a,d-f,g-_,y-x).normalize(),t===Bi)i[5].setComponents(l+a,d+f,g+_,y+x).normalize();else if(t===Cc)i[5].setComponents(a,f,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fr)}intersectsSprite(e){return Fr.center.set(0,0,0),Fr.radius=.7071067811865476,Fr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fr)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(El.x=r.normal.x>0?e.max.x:e.min.x,El.y=r.normal.y>0?e.max.y:e.min.y,El.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(El)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function A_(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function VM(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,f=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const u=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,u);else{f.sort((p,v)=>p.start-v.start);let d=0;for(let p=1;p<f.length;p++){const v=f[d],_=f[p];_.start<=v.start+v.count+1?v.count=Math.max(v.count,_.start+_.count-v.start):(++d,f[d]=_)}f.length=d+1;for(let p=0,v=f.length;p<v;p++){const _=f[p];n.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}class fs extends $n{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,f=e/a,d=t/l,p=[],v=[],_=[],g=[];for(let h=0;h<u;h++){const m=h*d-o;for(let x=0;x<c;x++){const y=x*f-s;v.push(y,-m,0),_.push(0,0,1),g.push(x/a),g.push(1-h/l)}}for(let h=0;h<l;h++)for(let m=0;m<a;m++){const x=m+c*h,y=m+c*(h+1),C=m+1+c*(h+1),T=m+1+c*h;p.push(x,y,T),p.push(y,C,T)}this.setIndex(p),this.setAttribute("position",new Ft(v,3)),this.setAttribute("normal",new Ft(_,3)),this.setAttribute("uv",new Ft(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fs(e.width,e.height,e.widthSegments,e.heightSegments)}}var GM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,WM=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,XM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,YM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$M=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qM=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,KM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ZM=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,QM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,JM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,eS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tS=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,nS=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,iS=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,rS=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,sS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,oS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,aS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lS=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,cS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,uS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,hS=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,fS=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,dS=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,pS=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,mS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_S=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xS="gl_FragColor = linearToOutputTexel( gl_FragColor );",yS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,MS=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,SS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ES=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,wS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,TS=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,AS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,CS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,RS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,PS=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,LS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,DS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,IS=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,NS=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,US=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,FS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kS=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,OS=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,BS=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,HS=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,VS=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,GS=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,WS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,XS=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jS=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,YS=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$S=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,KS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ZS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,QS=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,JS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,eE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nE=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,iE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rE=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,sE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,aE=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,lE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,hE=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,fE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vE=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,_E=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ME=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,SE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,EE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wE=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,TE=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,AE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,bE=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,CE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,RE=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,PE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,LE=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,DE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,IE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,NE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,UE=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,FE=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,kE=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,zE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,OE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,BE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,HE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const VE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,GE=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,WE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,XE=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,YE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$E=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,qE=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,KE=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ZE=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,QE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,JE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ew=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,tw=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,nw=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,iw=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rw=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sw=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ow=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,aw=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lw=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,cw=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,uw=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hw=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fw=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,dw=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pw=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,mw=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gw=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,vw=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_w=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xw=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,yw=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Mw=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ke={alphahash_fragment:GM,alphahash_pars_fragment:WM,alphamap_fragment:XM,alphamap_pars_fragment:jM,alphatest_fragment:YM,alphatest_pars_fragment:$M,aomap_fragment:qM,aomap_pars_fragment:KM,batching_pars_vertex:ZM,batching_vertex:QM,begin_vertex:JM,beginnormal_vertex:eS,bsdfs:tS,iridescence_fragment:nS,bumpmap_pars_fragment:iS,clipping_planes_fragment:rS,clipping_planes_pars_fragment:sS,clipping_planes_pars_vertex:oS,clipping_planes_vertex:aS,color_fragment:lS,color_pars_fragment:cS,color_pars_vertex:uS,color_vertex:hS,common:fS,cube_uv_reflection_fragment:dS,defaultnormal_vertex:pS,displacementmap_pars_vertex:mS,displacementmap_vertex:gS,emissivemap_fragment:vS,emissivemap_pars_fragment:_S,colorspace_fragment:xS,colorspace_pars_fragment:yS,envmap_fragment:MS,envmap_common_pars_fragment:SS,envmap_pars_fragment:ES,envmap_pars_vertex:wS,envmap_physical_pars_fragment:US,envmap_vertex:TS,fog_vertex:AS,fog_pars_vertex:bS,fog_fragment:CS,fog_pars_fragment:RS,gradientmap_pars_fragment:PS,lightmap_pars_fragment:LS,lights_lambert_fragment:DS,lights_lambert_pars_fragment:IS,lights_pars_begin:NS,lights_toon_fragment:FS,lights_toon_pars_fragment:kS,lights_phong_fragment:zS,lights_phong_pars_fragment:OS,lights_physical_fragment:BS,lights_physical_pars_fragment:HS,lights_fragment_begin:VS,lights_fragment_maps:GS,lights_fragment_end:WS,logdepthbuf_fragment:XS,logdepthbuf_pars_fragment:jS,logdepthbuf_pars_vertex:YS,logdepthbuf_vertex:$S,map_fragment:qS,map_pars_fragment:KS,map_particle_fragment:ZS,map_particle_pars_fragment:QS,metalnessmap_fragment:JS,metalnessmap_pars_fragment:eE,morphinstance_vertex:tE,morphcolor_vertex:nE,morphnormal_vertex:iE,morphtarget_pars_vertex:rE,morphtarget_vertex:sE,normal_fragment_begin:oE,normal_fragment_maps:aE,normal_pars_fragment:lE,normal_pars_vertex:cE,normal_vertex:uE,normalmap_pars_fragment:hE,clearcoat_normal_fragment_begin:fE,clearcoat_normal_fragment_maps:dE,clearcoat_pars_fragment:pE,iridescence_pars_fragment:mE,opaque_fragment:gE,packing:vE,premultiplied_alpha_fragment:_E,project_vertex:xE,dithering_fragment:yE,dithering_pars_fragment:ME,roughnessmap_fragment:SE,roughnessmap_pars_fragment:EE,shadowmap_pars_fragment:wE,shadowmap_pars_vertex:TE,shadowmap_vertex:AE,shadowmask_pars_fragment:bE,skinbase_vertex:CE,skinning_pars_vertex:RE,skinning_vertex:PE,skinnormal_vertex:LE,specularmap_fragment:DE,specularmap_pars_fragment:IE,tonemapping_fragment:NE,tonemapping_pars_fragment:UE,transmission_fragment:FE,transmission_pars_fragment:kE,uv_pars_fragment:zE,uv_pars_vertex:OE,uv_vertex:BE,worldpos_vertex:HE,background_vert:VE,background_frag:GE,backgroundCube_vert:WE,backgroundCube_frag:XE,cube_vert:jE,cube_frag:YE,depth_vert:$E,depth_frag:qE,distanceRGBA_vert:KE,distanceRGBA_frag:ZE,equirect_vert:QE,equirect_frag:JE,linedashed_vert:ew,linedashed_frag:tw,meshbasic_vert:nw,meshbasic_frag:iw,meshlambert_vert:rw,meshlambert_frag:sw,meshmatcap_vert:ow,meshmatcap_frag:aw,meshnormal_vert:lw,meshnormal_frag:cw,meshphong_vert:uw,meshphong_frag:hw,meshphysical_vert:fw,meshphysical_frag:dw,meshtoon_vert:pw,meshtoon_frag:mw,points_vert:gw,points_frag:vw,shadow_vert:_w,shadow_frag:xw,sprite_vert:yw,sprite_frag:Mw},le={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},vi={basic:{uniforms:rn([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:rn([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Oe(0)}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:rn([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:rn([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:rn([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new Oe(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:rn([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:rn([le.points,le.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:rn([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:rn([le.common,le.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:rn([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:rn([le.sprite,le.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distanceRGBA:{uniforms:rn([le.common,le.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distanceRGBA_vert,fragmentShader:ke.distanceRGBA_frag},shadow:{uniforms:rn([le.lights,le.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};vi.physical={uniforms:rn([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};const wl={r:0,b:0,g:0},kr=new Yn,Sw=new ut;function Ew(n,e,t,i,r,s,o){const a=new Oe(0);let l=s===!0?0:1,c,u,f=null,d=0,p=null;function v(m){let x=m.isScene===!0?m.background:null;return x&&x.isTexture&&(x=(m.backgroundBlurriness>0?t:e).get(x)),x}function _(m){let x=!1;const y=v(m);y===null?h(a,l):y&&y.isColor&&(h(y,1),x=!0);const C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(m,x){const y=v(x);y&&(y.isCubeTexture||y.mapping===Yc)?(u===void 0&&(u=new It(new $i(1,1,1),new qi({name:"BackgroundCubeMaterial",uniforms:Mo(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),kr.copy(x.backgroundRotation),kr.x*=-1,kr.y*=-1,kr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(kr.y*=-1,kr.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Sw.makeRotationFromEuler(kr)),u.material.toneMapped=Ke.getTransfer(y.colorSpace)!==lt,(f!==y||d!==y.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,f=y,d=y.version,p=n.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new It(new fs(2,2),new qi({name:"BackgroundMaterial",uniforms:Mo(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:br,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Ke.getTransfer(y.colorSpace)!==lt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||d!==y.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,f=y,d=y.version,p=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function h(m,x){m.getRGB(wl,E_(n)),i.buffers.color.setClear(wl.r,wl.g,wl.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(m,x=1){a.set(m),l=x,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,h(a,l)},render:_,addToRenderList:g}}function ww(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,o=!1;function a(M,P,V,B,$){let Q=!1;const j=f(B,V,P);s!==j&&(s=j,c(s.object)),Q=p(M,B,V,$),Q&&v(M,B,V,$),$!==null&&e.update($,n.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,y(M,P,V,B),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function f(M,P,V){const B=V.wireframe===!0;let $=i[M.id];$===void 0&&($={},i[M.id]=$);let Q=$[P.id];Q===void 0&&(Q={},$[P.id]=Q);let j=Q[B];return j===void 0&&(j=d(l()),Q[B]=j),j}function d(M){const P=[],V=[],B=[];for(let $=0;$<t;$++)P[$]=0,V[$]=0,B[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:V,attributeDivisors:B,object:M,attributes:{},index:null}}function p(M,P,V,B){const $=s.attributes,Q=P.attributes;let j=0;const J=V.getAttributes();for(const D in J)if(J[D].location>=0){const Z=$[D];let ae=Q[D];if(ae===void 0&&(D==="instanceMatrix"&&M.instanceMatrix&&(ae=M.instanceMatrix),D==="instanceColor"&&M.instanceColor&&(ae=M.instanceColor)),Z===void 0||Z.attribute!==ae||ae&&Z.data!==ae.data)return!0;j++}return s.attributesNum!==j||s.index!==B}function v(M,P,V,B){const $={},Q=P.attributes;let j=0;const J=V.getAttributes();for(const D in J)if(J[D].location>=0){let Z=Q[D];Z===void 0&&(D==="instanceMatrix"&&M.instanceMatrix&&(Z=M.instanceMatrix),D==="instanceColor"&&M.instanceColor&&(Z=M.instanceColor));const ae={};ae.attribute=Z,Z&&Z.data&&(ae.data=Z.data),$[D]=ae,j++}s.attributes=$,s.attributesNum=j,s.index=B}function _(){const M=s.newAttributes;for(let P=0,V=M.length;P<V;P++)M[P]=0}function g(M){h(M,0)}function h(M,P){const V=s.newAttributes,B=s.enabledAttributes,$=s.attributeDivisors;V[M]=1,B[M]===0&&(n.enableVertexAttribArray(M),B[M]=1),$[M]!==P&&(n.vertexAttribDivisor(M,P),$[M]=P)}function m(){const M=s.newAttributes,P=s.enabledAttributes;for(let V=0,B=P.length;V<B;V++)P[V]!==M[V]&&(n.disableVertexAttribArray(V),P[V]=0)}function x(M,P,V,B,$,Q,j){j===!0?n.vertexAttribIPointer(M,P,V,$,Q):n.vertexAttribPointer(M,P,V,B,$,Q)}function y(M,P,V,B){_();const $=B.attributes,Q=V.getAttributes(),j=P.defaultAttributeValues;for(const J in Q){const D=Q[J];if(D.location>=0){let X=$[J];if(X===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(X=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(X=M.instanceColor)),X!==void 0){const Z=X.normalized,ae=X.itemSize,Se=e.get(X);if(Se===void 0)continue;const Qe=Se.buffer,W=Se.type,ne=Se.bytesPerElement,me=W===n.INT||W===n.UNSIGNED_INT||X.gpuType===Hd;if(X.isInterleavedBufferAttribute){const oe=X.data,Ce=oe.stride,De=X.offset;if(oe.isInstancedInterleavedBuffer){for(let He=0;He<D.locationSize;He++)h(D.location+He,oe.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let He=0;He<D.locationSize;He++)g(D.location+He);n.bindBuffer(n.ARRAY_BUFFER,Qe);for(let He=0;He<D.locationSize;He++)x(D.location+He,ae/D.locationSize,W,Z,Ce*ne,(De+ae/D.locationSize*He)*ne,me)}else{if(X.isInstancedBufferAttribute){for(let oe=0;oe<D.locationSize;oe++)h(D.location+oe,X.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let oe=0;oe<D.locationSize;oe++)g(D.location+oe);n.bindBuffer(n.ARRAY_BUFFER,Qe);for(let oe=0;oe<D.locationSize;oe++)x(D.location+oe,ae/D.locationSize,W,Z,ae*ne,ae/D.locationSize*oe*ne,me)}}else if(j!==void 0){const Z=j[J];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(D.location,Z);break;case 3:n.vertexAttrib3fv(D.location,Z);break;case 4:n.vertexAttrib4fv(D.location,Z);break;default:n.vertexAttrib1fv(D.location,Z)}}}}m()}function C(){R();for(const M in i){const P=i[M];for(const V in P){const B=P[V];for(const $ in B)u(B[$].object),delete B[$];delete P[V]}delete i[M]}}function T(M){if(i[M.id]===void 0)return;const P=i[M.id];for(const V in P){const B=P[V];for(const $ in B)u(B[$].object),delete B[$];delete P[V]}delete i[M.id]}function A(M){for(const P in i){const V=i[P];if(V[M.id]===void 0)continue;const B=V[M.id];for(const $ in B)u(B[$].object),delete B[$];delete V[M.id]}}function R(){E(),o=!0,s!==r&&(s=r,c(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:E,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:g,disableUnusedAttributes:m}}function Tw(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,f){f!==0&&(n.drawArraysInstanced(i,c,u,f),t.update(u,i,f))}function a(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let p=0;for(let v=0;v<f;v++)p+=u[v];t.update(p,i,1)}function l(c,u,f,d){if(f===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<c.length;v++)o(c[v],u[v],d[v]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,d,0,f);let v=0;for(let _=0;_<f;_++)v+=u[_]*d[_];t.update(v,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Aw(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==ai&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const R=A===Fa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Yi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Si&&!R)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=v>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:g,maxAttributes:h,maxVertexUniforms:m,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:C,maxSamples:T}}function bw(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Xr,a=new Ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const p=f.length!==0||d||i!==0||r;return r=d,i=f.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,p){const v=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,h=n.get(f);if(!r||v===null||v.length===0||s&&!g)s?u(null):c();else{const m=s?0:i,x=m*4;let y=h.clippingState||null;l.value=y,y=u(v,d,x,p);for(let C=0;C!==x;++C)y[C]=t[C];h.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,d,p,v){const _=f!==null?f.length:0;let g=null;if(_!==0){if(g=l.value,v!==!0||g===null){const h=p+_*4,m=d.matrixWorldInverse;a.getNormalMatrix(m),(g===null||g.length<h)&&(g=new Float32Array(h));for(let x=0,y=p;x!==_;++x,y+=4)o.copy(f[x]).applyMatrix4(m,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function Cw(n){let e=new WeakMap;function t(o,a){return a===cf?o.mapping=vo:a===uf&&(o.mapping=_o),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===cf||a===uf)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new OM(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class b_ extends w_{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const qs=4,qm=[.125,.215,.35,.446,.526,.582],$r=20,$u=new b_,Km=new Oe;let qu=null,Ku=0,Zu=0,Qu=!1;const jr=(1+Math.sqrt(5))/2,Ds=1/jr,Zm=[new I(-jr,Ds,0),new I(jr,Ds,0),new I(-Ds,0,jr),new I(Ds,0,jr),new I(0,jr,-Ds),new I(0,jr,Ds),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class Qm{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){qu=this._renderer.getRenderTarget(),Ku=this._renderer.getActiveCubeFace(),Zu=this._renderer.getActiveMipmapLevel(),Qu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=t0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=e0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(qu,Ku,Zu),this._renderer.xr.enabled=Qu,e.scissorTest=!1,Tl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===vo||e.mapping===_o?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),qu=this._renderer.getRenderTarget(),Ku=this._renderer.getActiveCubeFace(),Zu=this._renderer.getActiveMipmapLevel(),Qu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Mi,minFilter:Mi,generateMipmaps:!1,type:Fa,format:ai,colorSpace:To,depthBuffer:!1},r=Jm(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jm(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Rw(s)),this._blurMaterial=Pw(s,e,t)}return r}_compileMaterial(e){const t=new It(this._lodPlanes[0],e);this._renderer.compile(t,$u)}_sceneToCubeUV(e,t,i,r){const a=new gn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Km),u.toneMapping=wr,u.autoClear=!1;const p=new dr({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),v=new It(new $i,p);let _=!1;const g=e.background;g?g.isColor&&(p.color.copy(g),e.background=null,_=!0):(p.color.copy(Km),_=!0);for(let h=0;h<6;h++){const m=h%3;m===0?(a.up.set(0,l[h],0),a.lookAt(c[h],0,0)):m===1?(a.up.set(0,0,l[h]),a.lookAt(0,c[h],0)):(a.up.set(0,l[h],0),a.lookAt(0,0,c[h]));const x=this._cubeSize;Tl(r,m*x,h>2?x:0,x,x),u.setRenderTarget(r),_&&u.render(v,a),u.render(e,a)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=g}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===vo||e.mapping===_o;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=t0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=e0());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new It(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;Tl(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,$u)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Zm[(r-s-1)%Zm.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new It(this._lodPlanes[r],c),d=c.uniforms,p=this._sizeLods[i]-1,v=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*$r-1),_=s/v,g=isFinite(s)?1+Math.floor(u*_):$r;g>$r&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${$r}`);const h=[];let m=0;for(let A=0;A<$r;++A){const R=A/_,E=Math.exp(-R*R/2);h.push(E),A===0?m+=E:A<g&&(m+=2*E)}for(let A=0;A<h.length;A++)h[A]=h[A]/m;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=h,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=v,d.mipInt.value=x-i;const y=this._sizeLods[r],C=3*y*(r>x-qs?r-x+qs:0),T=4*(this._cubeSize-y);Tl(t,C,T,3*y,2*y),l.setRenderTarget(t),l.render(f,$u)}}function Rw(n){const e=[],t=[],i=[];let r=n;const s=n-qs+1+qm.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let l=1/a;o>n-qs?l=qm[o-n+qs-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,f=1+c,d=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,v=6,_=3,g=2,h=1,m=new Float32Array(_*v*p),x=new Float32Array(g*v*p),y=new Float32Array(h*v*p);for(let T=0;T<p;T++){const A=T%3*2/3-1,R=T>2?0:-1,E=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];m.set(E,_*v*T),x.set(d,g*v*T);const M=[T,T,T,T,T,T];y.set(M,h*v*T)}const C=new $n;C.setAttribute("position",new ui(m,_)),C.setAttribute("uv",new ui(x,g)),C.setAttribute("faceIndex",new ui(y,h)),e.push(C),r>qs&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Jm(n,e,t){const i=new hs(n,e,t);return i.texture.mapping=Yc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Tl(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Pw(n,e,t){const i=new Float32Array($r),r=new I(0,1,0);return new qi({name:"SphericalGaussianBlur",defines:{n:$r,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Kd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Er,depthTest:!1,depthWrite:!1})}function e0(){return new qi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Er,depthTest:!1,depthWrite:!1})}function t0(){return new qi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Er,depthTest:!1,depthWrite:!1})}function Kd(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Lw(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===cf||l===uf,u=l===vo||l===_o;if(c||u){let f=e.get(a);const d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Qm(n)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const p=a.image;return c&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new Qm(n)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Dw(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Jo("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Iw(n,e,t,i){const r={},s=new WeakMap;function o(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const v in d.attributes)e.remove(d.attributes[v]);for(const v in d.morphAttributes){const _=d.morphAttributes[v];for(let g=0,h=_.length;g<h;g++)e.remove(_[g])}d.removeEventListener("dispose",o),delete r[d.id];const p=s.get(d);p&&(e.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function l(f){const d=f.attributes;for(const v in d)e.update(d[v],n.ARRAY_BUFFER);const p=f.morphAttributes;for(const v in p){const _=p[v];for(let g=0,h=_.length;g<h;g++)e.update(_[g],n.ARRAY_BUFFER)}}function c(f){const d=[],p=f.index,v=f.attributes.position;let _=0;if(p!==null){const m=p.array;_=p.version;for(let x=0,y=m.length;x<y;x+=3){const C=m[x+0],T=m[x+1],A=m[x+2];d.push(C,T,T,A,A,C)}}else if(v!==void 0){const m=v.array;_=v.version;for(let x=0,y=m.length/3-1;x<y;x+=3){const C=x+0,T=x+1,A=x+2;d.push(C,T,T,A,A,C)}}else return;const g=new(g_(d)?S_:M_)(d,1);g.version=_;const h=s.get(f);h&&e.remove(h),s.set(f,g)}function u(f){const d=s.get(f);if(d){const p=f.index;p!==null&&d.version<p.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function Nw(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,p){n.drawElements(i,p,s,d*o),t.update(p,i,1)}function c(d,p,v){v!==0&&(n.drawElementsInstanced(i,p,s,d*o,v),t.update(p,i,v))}function u(d,p,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,d,0,v);let g=0;for(let h=0;h<v;h++)g+=p[h];t.update(g,i,1)}function f(d,p,v,_){if(v===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let h=0;h<d.length;h++)c(d[h]/o,p[h],_[h]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,s,d,0,_,0,v);let h=0;for(let m=0;m<v;m++)h+=p[m]*_[m];t.update(h,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Uw(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Fw(n,e,t){const i=new WeakMap,r=new ct;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let d=i.get(a);if(d===void 0||d.count!==f){let M=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",M)};var p=M;d!==void 0&&d.texture.dispose();const v=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let y=0;v===!0&&(y=1),_===!0&&(y=2),g===!0&&(y=3);let C=a.attributes.position.count*y,T=1;C>e.maxTextureSize&&(T=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const A=new Float32Array(C*T*4*f),R=new __(A,C,T,f);R.type=Si,R.needsUpdate=!0;const E=y*4;for(let P=0;P<f;P++){const V=h[P],B=m[P],$=x[P],Q=C*T*4*P;for(let j=0;j<V.count;j++){const J=j*E;v===!0&&(r.fromBufferAttribute(V,j),A[Q+J+0]=r.x,A[Q+J+1]=r.y,A[Q+J+2]=r.z,A[Q+J+3]=0),_===!0&&(r.fromBufferAttribute(B,j),A[Q+J+4]=r.x,A[Q+J+5]=r.y,A[Q+J+6]=r.z,A[Q+J+7]=0),g===!0&&(r.fromBufferAttribute($,j),A[Q+J+8]=r.x,A[Q+J+9]=r.y,A[Q+J+10]=r.z,A[Q+J+11]=$.itemSize===4?r.w:1)}}d={count:f,texture:R,size:new We(C,T)},i.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let v=0;for(let g=0;g<c.length;g++)v+=c[g];const _=a.morphTargetsRelative?1:1-v;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function kw(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return f}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}class C_ extends tn{constructor(e,t,i,r,s,o,a,l,c,u=so){if(u!==so&&u!==yo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===so&&(i=us),i===void 0&&u===yo&&(i=xo),super(null,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Ln,this.minFilter=l!==void 0?l:Ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const R_=new tn,n0=new C_(1,1),P_=new __,L_=new SM,D_=new T_,i0=[],r0=[],s0=new Float32Array(16),o0=new Float32Array(9),a0=new Float32Array(4);function Co(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=i0[r];if(s===void 0&&(s=new Float32Array(r),i0[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Ot(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Bt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function qc(n,e){let t=r0[e];t===void 0&&(t=new Int32Array(e),r0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function zw(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Ow(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2fv(this.addr,e),Bt(t,e)}}function Bw(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;n.uniform3fv(this.addr,e),Bt(t,e)}}function Hw(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4fv(this.addr,e),Bt(t,e)}}function Vw(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,i))return;a0.set(i),n.uniformMatrix2fv(this.addr,!1,a0),Bt(t,i)}}function Gw(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,i))return;o0.set(i),n.uniformMatrix3fv(this.addr,!1,o0),Bt(t,i)}}function Ww(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,i))return;s0.set(i),n.uniformMatrix4fv(this.addr,!1,s0),Bt(t,i)}}function Xw(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function jw(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2iv(this.addr,e),Bt(t,e)}}function Yw(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;n.uniform3iv(this.addr,e),Bt(t,e)}}function $w(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4iv(this.addr,e),Bt(t,e)}}function qw(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Kw(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2uiv(this.addr,e),Bt(t,e)}}function Zw(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;n.uniform3uiv(this.addr,e),Bt(t,e)}}function Qw(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4uiv(this.addr,e),Bt(t,e)}}function Jw(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(n0.compareFunction=m_,s=n0):s=R_,t.setTexture2D(e||s,r)}function e2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||L_,r)}function t2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||D_,r)}function n2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||P_,r)}function i2(n){switch(n){case 5126:return zw;case 35664:return Ow;case 35665:return Bw;case 35666:return Hw;case 35674:return Vw;case 35675:return Gw;case 35676:return Ww;case 5124:case 35670:return Xw;case 35667:case 35671:return jw;case 35668:case 35672:return Yw;case 35669:case 35673:return $w;case 5125:return qw;case 36294:return Kw;case 36295:return Zw;case 36296:return Qw;case 35678:case 36198:case 36298:case 36306:case 35682:return Jw;case 35679:case 36299:case 36307:return e2;case 35680:case 36300:case 36308:case 36293:return t2;case 36289:case 36303:case 36311:case 36292:return n2}}function r2(n,e){n.uniform1fv(this.addr,e)}function s2(n,e){const t=Co(e,this.size,2);n.uniform2fv(this.addr,t)}function o2(n,e){const t=Co(e,this.size,3);n.uniform3fv(this.addr,t)}function a2(n,e){const t=Co(e,this.size,4);n.uniform4fv(this.addr,t)}function l2(n,e){const t=Co(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function c2(n,e){const t=Co(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function u2(n,e){const t=Co(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function h2(n,e){n.uniform1iv(this.addr,e)}function f2(n,e){n.uniform2iv(this.addr,e)}function d2(n,e){n.uniform3iv(this.addr,e)}function p2(n,e){n.uniform4iv(this.addr,e)}function m2(n,e){n.uniform1uiv(this.addr,e)}function g2(n,e){n.uniform2uiv(this.addr,e)}function v2(n,e){n.uniform3uiv(this.addr,e)}function _2(n,e){n.uniform4uiv(this.addr,e)}function x2(n,e,t){const i=this.cache,r=e.length,s=qc(t,r);Ot(i,s)||(n.uniform1iv(this.addr,s),Bt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||R_,s[o])}function y2(n,e,t){const i=this.cache,r=e.length,s=qc(t,r);Ot(i,s)||(n.uniform1iv(this.addr,s),Bt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||L_,s[o])}function M2(n,e,t){const i=this.cache,r=e.length,s=qc(t,r);Ot(i,s)||(n.uniform1iv(this.addr,s),Bt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||D_,s[o])}function S2(n,e,t){const i=this.cache,r=e.length,s=qc(t,r);Ot(i,s)||(n.uniform1iv(this.addr,s),Bt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||P_,s[o])}function E2(n){switch(n){case 5126:return r2;case 35664:return s2;case 35665:return o2;case 35666:return a2;case 35674:return l2;case 35675:return c2;case 35676:return u2;case 5124:case 35670:return h2;case 35667:case 35671:return f2;case 35668:case 35672:return d2;case 35669:case 35673:return p2;case 5125:return m2;case 36294:return g2;case 36295:return v2;case 36296:return _2;case 35678:case 36198:case 36298:case 36306:case 35682:return x2;case 35679:case 36299:case 36307:return y2;case 35680:case 36300:case 36308:case 36293:return M2;case 36289:case 36303:case 36311:case 36292:return S2}}class w2{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=i2(t.type)}}class T2{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=E2(t.type)}}class A2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Ju=/(\w+)(\])?(\[|\.)?/g;function l0(n,e){n.seq.push(e),n.map[e.id]=e}function b2(n,e,t){const i=n.name,r=i.length;for(Ju.lastIndex=0;;){const s=Ju.exec(i),o=Ju.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){l0(t,c===void 0?new w2(a,n,e):new T2(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new A2(a),l0(t,f)),t=f}}}class Jl{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);b2(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function c0(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const C2=37297;let R2=0;function P2(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const u0=new Ue;function L2(n){Ke._getMatrix(u0,Ke.workingColorSpace,n);const e=`mat3( ${u0.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(n)){case $c:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function h0(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+P2(n.getShaderSource(e),o)}else return r}function D2(n,e){const t=L2(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function I2(n,e){let t;switch(e){case K1:t="Linear";break;case Z1:t="Reinhard";break;case Q1:t="Cineon";break;case r_:t="ACESFilmic";break;case eM:t="AgX";break;case tM:t="Neutral";break;case J1:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Al=new I;function N2(){Ke.getLuminanceCoefficients(Al);const n=Al.x.toFixed(4),e=Al.y.toFixed(4),t=Al.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function U2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ea).join(`
`)}function F2(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function k2(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ea(n){return n!==""}function f0(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function d0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const z2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Of(n){return n.replace(z2,B2)}const O2=new Map;function B2(n,e){let t=ke[e];if(t===void 0){const i=O2.get(e);if(i!==void 0)t=ke[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Of(t)}const H2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function p0(n){return n.replace(H2,V2)}function V2(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function m0(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function G2(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===n_?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===i_?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ii&&(e="SHADOWMAP_TYPE_VSM"),e}function W2(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case vo:case _o:e="ENVMAP_TYPE_CUBE";break;case Yc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function X2(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case _o:e="ENVMAP_MODE_REFRACTION";break}return e}function j2(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case jc:e="ENVMAP_BLENDING_MULTIPLY";break;case $1:e="ENVMAP_BLENDING_MIX";break;case q1:e="ENVMAP_BLENDING_ADD";break}return e}function Y2(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function $2(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=G2(t),c=W2(t),u=X2(t),f=j2(t),d=Y2(t),p=U2(t),v=F2(s),_=r.createProgram();let g,h,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(ea).join(`
`),g.length>0&&(g+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(ea).join(`
`),h.length>0&&(h+=`
`)):(g=[m0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ea).join(`
`),h=[m0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==wr?"#define TONE_MAPPING":"",t.toneMapping!==wr?ke.tonemapping_pars_fragment:"",t.toneMapping!==wr?I2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,D2("linearToOutputTexel",t.outputColorSpace),N2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ea).join(`
`)),o=Of(o),o=f0(o,t),o=d0(o,t),a=Of(a),a=f0(a,t),a=d0(a,t),o=p0(o),a=p0(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,h=["#define varying in",t.glslVersion===Cm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const x=m+g+o,y=m+h+a,C=c0(r,r.VERTEX_SHADER,x),T=c0(r,r.FRAGMENT_SHADER,y);r.attachShader(_,C),r.attachShader(_,T),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function A(P){if(n.debug.checkShaderErrors){const V=r.getProgramInfoLog(_).trim(),B=r.getShaderInfoLog(C).trim(),$=r.getShaderInfoLog(T).trim();let Q=!0,j=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(Q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,C,T);else{const J=h0(r,C,"vertex"),D=h0(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+V+`
`+J+`
`+D)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(B===""||$==="")&&(j=!1);j&&(P.diagnostics={runnable:Q,programLog:V,vertexShader:{log:B,prefix:g},fragmentShader:{log:$,prefix:h}})}r.deleteShader(C),r.deleteShader(T),R=new Jl(r,_),E=k2(r,_)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(_,C2)),M},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=R2++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=T,this}let q2=0;class K2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Z2(e),t.set(e,i)),i}}class Z2{constructor(e){this.id=q2++,this.code=e,this.usedTimes=0}}function Q2(n,e,t,i,r,s,o){const a=new x_,l=new K2,c=new Set,u=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures;let p=r.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return c.add(E),E===0?"uv":`uv${E}`}function g(E,M,P,V,B){const $=V.fog,Q=B.geometry,j=E.isMeshStandardMaterial?V.environment:null,J=(E.isMeshStandardMaterial?t:e).get(E.envMap||j),D=J&&J.mapping===Yc?J.image.height:null,X=v[E.type];E.precision!==null&&(p=r.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));const Z=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,ae=Z!==void 0?Z.length:0;let Se=0;Q.morphAttributes.position!==void 0&&(Se=1),Q.morphAttributes.normal!==void 0&&(Se=2),Q.morphAttributes.color!==void 0&&(Se=3);let Qe,W,ne,me;if(X){const ot=vi[X];Qe=ot.vertexShader,W=ot.fragmentShader}else Qe=E.vertexShader,W=E.fragmentShader,l.update(E),ne=l.getVertexShaderID(E),me=l.getFragmentShaderID(E);const oe=n.getRenderTarget(),Ce=n.state.buffers.depth.getReversed(),De=B.isInstancedMesh===!0,He=B.isBatchedMesh===!0,Mt=!!E.map,$e=!!E.matcap,Pt=!!J,k=!!E.aoMap,Un=!!E.lightMap,Xe=!!E.bumpMap,je=!!E.normalMap,Ae=!!E.displacementMap,pt=!!E.emissiveMap,Te=!!E.metalnessMap,b=!!E.roughnessMap,S=E.anisotropy>0,z=E.clearcoat>0,q=E.dispersion>0,ee=E.iridescence>0,Y=E.sheen>0,Ee=E.transmission>0,ue=S&&!!E.anisotropyMap,ge=z&&!!E.clearcoatMap,qe=z&&!!E.clearcoatNormalMap,ie=z&&!!E.clearcoatRoughnessMap,ve=ee&&!!E.iridescenceMap,be=ee&&!!E.iridescenceThicknessMap,Re=Y&&!!E.sheenColorMap,_e=Y&&!!E.sheenRoughnessMap,Ye=!!E.specularMap,Fe=!!E.specularColorMap,ht=!!E.specularIntensityMap,N=Ee&&!!E.transmissionMap,ce=Ee&&!!E.thicknessMap,G=!!E.gradientMap,K=!!E.alphaMap,de=E.alphaTest>0,he=!!E.alphaHash,Ie=!!E.extensions;let Tt=wr;E.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Tt=n.toneMapping);const $t={shaderID:X,shaderType:E.type,shaderName:E.name,vertexShader:Qe,fragmentShader:W,defines:E.defines,customVertexShaderID:ne,customFragmentShaderID:me,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:He,batchingColor:He&&B._colorsTexture!==null,instancing:De,instancingColor:De&&B.instanceColor!==null,instancingMorph:De&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:oe===null?n.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:To,alphaToCoverage:!!E.alphaToCoverage,map:Mt,matcap:$e,envMap:Pt,envMapMode:Pt&&J.mapping,envMapCubeUVHeight:D,aoMap:k,lightMap:Un,bumpMap:Xe,normalMap:je,displacementMap:d&&Ae,emissiveMap:pt,normalMapObjectSpace:je&&E.normalMapType===sM,normalMapTangentSpace:je&&E.normalMapType===$d,metalnessMap:Te,roughnessMap:b,anisotropy:S,anisotropyMap:ue,clearcoat:z,clearcoatMap:ge,clearcoatNormalMap:qe,clearcoatRoughnessMap:ie,dispersion:q,iridescence:ee,iridescenceMap:ve,iridescenceThicknessMap:be,sheen:Y,sheenColorMap:Re,sheenRoughnessMap:_e,specularMap:Ye,specularColorMap:Fe,specularIntensityMap:ht,transmission:Ee,transmissionMap:N,thicknessMap:ce,gradientMap:G,opaque:E.transparent===!1&&E.blending===ro&&E.alphaToCoverage===!1,alphaMap:K,alphaTest:de,alphaHash:he,combine:E.combine,mapUv:Mt&&_(E.map.channel),aoMapUv:k&&_(E.aoMap.channel),lightMapUv:Un&&_(E.lightMap.channel),bumpMapUv:Xe&&_(E.bumpMap.channel),normalMapUv:je&&_(E.normalMap.channel),displacementMapUv:Ae&&_(E.displacementMap.channel),emissiveMapUv:pt&&_(E.emissiveMap.channel),metalnessMapUv:Te&&_(E.metalnessMap.channel),roughnessMapUv:b&&_(E.roughnessMap.channel),anisotropyMapUv:ue&&_(E.anisotropyMap.channel),clearcoatMapUv:ge&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:qe&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:be&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:_e&&_(E.sheenRoughnessMap.channel),specularMapUv:Ye&&_(E.specularMap.channel),specularColorMapUv:Fe&&_(E.specularColorMap.channel),specularIntensityMapUv:ht&&_(E.specularIntensityMap.channel),transmissionMapUv:N&&_(E.transmissionMap.channel),thicknessMapUv:ce&&_(E.thicknessMap.channel),alphaMapUv:K&&_(E.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(je||S),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!Q.attributes.uv&&(Mt||K),fog:!!$,useFog:E.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Ce,skinning:B.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:Se,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Tt,decodeVideoTexture:Mt&&E.map.isVideoTexture===!0&&Ke.getTransfer(E.map.colorSpace)===lt,decodeVideoTextureEmissive:pt&&E.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(E.emissiveMap.colorSpace)===lt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Vn,flipSided:E.side===cn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Ie&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&E.extensions.multiDraw===!0||He)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return $t.vertexUv1s=c.has(1),$t.vertexUv2s=c.has(2),$t.vertexUv3s=c.has(3),c.clear(),$t}function h(E){const M=[];if(E.shaderID?M.push(E.shaderID):(M.push(E.customVertexShaderID),M.push(E.customFragmentShaderID)),E.defines!==void 0)for(const P in E.defines)M.push(P),M.push(E.defines[P]);return E.isRawShaderMaterial===!1&&(m(M,E),x(M,E),M.push(n.outputColorSpace)),M.push(E.customProgramCacheKey),M.join()}function m(E,M){E.push(M.precision),E.push(M.outputColorSpace),E.push(M.envMapMode),E.push(M.envMapCubeUVHeight),E.push(M.mapUv),E.push(M.alphaMapUv),E.push(M.lightMapUv),E.push(M.aoMapUv),E.push(M.bumpMapUv),E.push(M.normalMapUv),E.push(M.displacementMapUv),E.push(M.emissiveMapUv),E.push(M.metalnessMapUv),E.push(M.roughnessMapUv),E.push(M.anisotropyMapUv),E.push(M.clearcoatMapUv),E.push(M.clearcoatNormalMapUv),E.push(M.clearcoatRoughnessMapUv),E.push(M.iridescenceMapUv),E.push(M.iridescenceThicknessMapUv),E.push(M.sheenColorMapUv),E.push(M.sheenRoughnessMapUv),E.push(M.specularMapUv),E.push(M.specularColorMapUv),E.push(M.specularIntensityMapUv),E.push(M.transmissionMapUv),E.push(M.thicknessMapUv),E.push(M.combine),E.push(M.fogExp2),E.push(M.sizeAttenuation),E.push(M.morphTargetsCount),E.push(M.morphAttributeCount),E.push(M.numDirLights),E.push(M.numPointLights),E.push(M.numSpotLights),E.push(M.numSpotLightMaps),E.push(M.numHemiLights),E.push(M.numRectAreaLights),E.push(M.numDirLightShadows),E.push(M.numPointLightShadows),E.push(M.numSpotLightShadows),E.push(M.numSpotLightShadowsWithMaps),E.push(M.numLightProbes),E.push(M.shadowMapType),E.push(M.toneMapping),E.push(M.numClippingPlanes),E.push(M.numClipIntersection),E.push(M.depthPacking)}function x(E,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),E.push(a.mask)}function y(E){const M=v[E.type];let P;if(M){const V=vi[M];P=UM.clone(V.uniforms)}else P=E.uniforms;return P}function C(E,M){let P;for(let V=0,B=u.length;V<B;V++){const $=u[V];if($.cacheKey===M){P=$,++P.usedTimes;break}}return P===void 0&&(P=new $2(n,M,E,s),u.push(P)),P}function T(E){if(--E.usedTimes===0){const M=u.indexOf(E);u[M]=u[u.length-1],u.pop(),E.destroy()}}function A(E){l.remove(E)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:h,getUniforms:y,acquireProgram:C,releaseProgram:T,releaseShaderCache:A,programs:u,dispose:R}}function J2(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function eT(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function g0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function v0(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f,d,p,v,_,g){let h=n[e];return h===void 0?(h={id:f.id,object:f,geometry:d,material:p,groupOrder:v,renderOrder:f.renderOrder,z:_,group:g},n[e]=h):(h.id=f.id,h.object=f,h.geometry=d,h.material=p,h.groupOrder=v,h.renderOrder=f.renderOrder,h.z=_,h.group=g),e++,h}function a(f,d,p,v,_,g){const h=o(f,d,p,v,_,g);p.transmission>0?i.push(h):p.transparent===!0?r.push(h):t.push(h)}function l(f,d,p,v,_,g){const h=o(f,d,p,v,_,g);p.transmission>0?i.unshift(h):p.transparent===!0?r.unshift(h):t.unshift(h)}function c(f,d){t.length>1&&t.sort(f||eT),i.length>1&&i.sort(d||g0),r.length>1&&r.sort(d||g0)}function u(){for(let f=e,d=n.length;f<d;f++){const p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function tT(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new v0,n.set(i,[o])):r>=s.length?(o=new v0,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function nT(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Oe};break;case"SpotLight":t={position:new I,direction:new I,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function iT(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let rT=0;function sT(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function oT(n){const e=new nT,t=iT(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);const r=new I,s=new ut,o=new ut;function a(c){let u=0,f=0,d=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let p=0,v=0,_=0,g=0,h=0,m=0,x=0,y=0,C=0,T=0,A=0;c.sort(sT);for(let E=0,M=c.length;E<M;E++){const P=c[E],V=P.color,B=P.intensity,$=P.distance,Q=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=V.r*B,f+=V.g*B,d+=V.b*B;else if(P.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(P.sh.coefficients[j],B);A++}else if(P.isDirectionalLight){const j=e.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const J=P.shadow,D=t.get(P);D.shadowIntensity=J.intensity,D.shadowBias=J.bias,D.shadowNormalBias=J.normalBias,D.shadowRadius=J.radius,D.shadowMapSize=J.mapSize,i.directionalShadow[p]=D,i.directionalShadowMap[p]=Q,i.directionalShadowMatrix[p]=P.shadow.matrix,m++}i.directional[p]=j,p++}else if(P.isSpotLight){const j=e.get(P);j.position.setFromMatrixPosition(P.matrixWorld),j.color.copy(V).multiplyScalar(B),j.distance=$,j.coneCos=Math.cos(P.angle),j.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),j.decay=P.decay,i.spot[_]=j;const J=P.shadow;if(P.map&&(i.spotLightMap[C]=P.map,C++,J.updateMatrices(P),P.castShadow&&T++),i.spotLightMatrix[_]=J.matrix,P.castShadow){const D=t.get(P);D.shadowIntensity=J.intensity,D.shadowBias=J.bias,D.shadowNormalBias=J.normalBias,D.shadowRadius=J.radius,D.shadowMapSize=J.mapSize,i.spotShadow[_]=D,i.spotShadowMap[_]=Q,y++}_++}else if(P.isRectAreaLight){const j=e.get(P);j.color.copy(V).multiplyScalar(B),j.halfWidth.set(P.width*.5,0,0),j.halfHeight.set(0,P.height*.5,0),i.rectArea[g]=j,g++}else if(P.isPointLight){const j=e.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),j.distance=P.distance,j.decay=P.decay,P.castShadow){const J=P.shadow,D=t.get(P);D.shadowIntensity=J.intensity,D.shadowBias=J.bias,D.shadowNormalBias=J.normalBias,D.shadowRadius=J.radius,D.shadowMapSize=J.mapSize,D.shadowCameraNear=J.camera.near,D.shadowCameraFar=J.camera.far,i.pointShadow[v]=D,i.pointShadowMap[v]=Q,i.pointShadowMatrix[v]=P.shadow.matrix,x++}i.point[v]=j,v++}else if(P.isHemisphereLight){const j=e.get(P);j.skyColor.copy(P.color).multiplyScalar(B),j.groundColor.copy(P.groundColor).multiplyScalar(B),i.hemi[h]=j,h++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=le.LTC_FLOAT_1,i.rectAreaLTC2=le.LTC_FLOAT_2):(i.rectAreaLTC1=le.LTC_HALF_1,i.rectAreaLTC2=le.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;const R=i.hash;(R.directionalLength!==p||R.pointLength!==v||R.spotLength!==_||R.rectAreaLength!==g||R.hemiLength!==h||R.numDirectionalShadows!==m||R.numPointShadows!==x||R.numSpotShadows!==y||R.numSpotMaps!==C||R.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=g,i.point.length=v,i.hemi.length=h,i.directionalShadow.length=m,i.directionalShadowMap.length=m,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=m,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=y+C-T,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=A,R.directionalLength=p,R.pointLength=v,R.spotLength=_,R.rectAreaLength=g,R.hemiLength=h,R.numDirectionalShadows=m,R.numPointShadows=x,R.numSpotShadows=y,R.numSpotMaps=C,R.numLightProbes=A,i.version=rT++)}function l(c,u){let f=0,d=0,p=0,v=0,_=0;const g=u.matrixWorldInverse;for(let h=0,m=c.length;h<m;h++){const x=c[h];if(x.isDirectionalLight){const y=i.directional[f];y.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(g),f++}else if(x.isSpotLight){const y=i.spot[p];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(g),p++}else if(x.isRectAreaLight){const y=i.rectArea[v];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),o.identity(),s.copy(x.matrixWorld),s.premultiply(g),o.extractRotation(s),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),v++}else if(x.isPointLight){const y=i.point[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),d++}else if(x.isHemisphereLight){const y=i.hemi[_];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:i}}function _0(n){const e=new oT(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function aT(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new _0(n),e.set(r,[a])):s>=o.length?(a=new _0(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}class lT extends bo{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=iM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class cT extends bo{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const uT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hT=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function fT(n,e,t){let i=new qd;const r=new We,s=new We,o=new ct,a=new lT({depthPacking:rM}),l=new cT,c={},u=t.maxTextureSize,f={[br]:cn,[cn]:br,[Vn]:Vn},d=new qi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:uT,fragmentShader:hT}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const v=new $n;v.setAttribute("position",new ui(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new It(v,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=n_;let h=this.type;this.render=function(T,A,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;const E=n.getRenderTarget(),M=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),V=n.state;V.setBlending(Er),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const B=h!==Ii&&this.type===Ii,$=h===Ii&&this.type!==Ii;for(let Q=0,j=T.length;Q<j;Q++){const J=T[Q],D=J.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;r.copy(D.mapSize);const X=D.getFrameExtents();if(r.multiply(X),s.copy(D.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/X.x),r.x=s.x*X.x,D.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/X.y),r.y=s.y*X.y,D.mapSize.y=s.y)),D.map===null||B===!0||$===!0){const ae=this.type!==Ii?{minFilter:Ln,magFilter:Ln}:{};D.map!==null&&D.map.dispose(),D.map=new hs(r.x,r.y,ae),D.map.texture.name=J.name+".shadowMap",D.camera.updateProjectionMatrix()}n.setRenderTarget(D.map),n.clear();const Z=D.getViewportCount();for(let ae=0;ae<Z;ae++){const Se=D.getViewport(ae);o.set(s.x*Se.x,s.y*Se.y,s.x*Se.z,s.y*Se.w),V.viewport(o),D.updateMatrices(J,ae),i=D.getFrustum(),y(A,R,D.camera,J,this.type)}D.isPointLightShadow!==!0&&this.type===Ii&&m(D,R),D.needsUpdate=!1}h=this.type,g.needsUpdate=!1,n.setRenderTarget(E,M,P)};function m(T,A){const R=e.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new hs(r.x,r.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(A,null,R,d,_,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(A,null,R,p,_,null)}function x(T,A,R,E){let M=null;const P=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)M=P;else if(M=R.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const V=M.uuid,B=A.uuid;let $=c[V];$===void 0&&($={},c[V]=$);let Q=$[B];Q===void 0&&(Q=M.clone(),$[B]=Q,A.addEventListener("dispose",C)),M=Q}if(M.visible=A.visible,M.wireframe=A.wireframe,E===Ii?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:f[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const V=n.properties.get(M);V.light=R}return M}function y(T,A,R,E,M){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Ii)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);const B=e.update(T),$=T.material;if(Array.isArray($)){const Q=B.groups;for(let j=0,J=Q.length;j<J;j++){const D=Q[j],X=$[D.materialIndex];if(X&&X.visible){const Z=x(T,X,E,M);T.onBeforeShadow(n,T,A,R,B,Z,D),n.renderBufferDirect(R,null,B,Z,T,D),T.onAfterShadow(n,T,A,R,B,Z,D)}}}else if($.visible){const Q=x(T,$,E,M);T.onBeforeShadow(n,T,A,R,B,Q,null),n.renderBufferDirect(R,null,B,Q,T,null),T.onAfterShadow(n,T,A,R,B,Q,null)}}const V=T.children;for(let B=0,$=V.length;B<$;B++)y(V[B],A,R,E,M)}function C(T){T.target.removeEventListener("dispose",C);for(const R in c){const E=c[R],M=T.target.uuid;M in E&&(E[M].dispose(),delete E[M])}}}const dT={[tf]:nf,[rf]:af,[sf]:lf,[go]:of,[nf]:tf,[af]:rf,[lf]:sf,[of]:go};function pT(n,e){function t(){let N=!1;const ce=new ct;let G=null;const K=new ct(0,0,0,0);return{setMask:function(de){G!==de&&!N&&(n.colorMask(de,de,de,de),G=de)},setLocked:function(de){N=de},setClear:function(de,he,Ie,Tt,$t){$t===!0&&(de*=Tt,he*=Tt,Ie*=Tt),ce.set(de,he,Ie,Tt),K.equals(ce)===!1&&(n.clearColor(de,he,Ie,Tt),K.copy(ce))},reset:function(){N=!1,G=null,K.set(-1,0,0,0)}}}function i(){let N=!1,ce=!1,G=null,K=null,de=null;return{setReversed:function(he){if(ce!==he){const Ie=e.get("EXT_clip_control");ce?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT);const Tt=de;de=null,this.setClear(Tt)}ce=he},getReversed:function(){return ce},setTest:function(he){he?oe(n.DEPTH_TEST):Ce(n.DEPTH_TEST)},setMask:function(he){G!==he&&!N&&(n.depthMask(he),G=he)},setFunc:function(he){if(ce&&(he=dT[he]),K!==he){switch(he){case tf:n.depthFunc(n.NEVER);break;case nf:n.depthFunc(n.ALWAYS);break;case rf:n.depthFunc(n.LESS);break;case go:n.depthFunc(n.LEQUAL);break;case sf:n.depthFunc(n.EQUAL);break;case of:n.depthFunc(n.GEQUAL);break;case af:n.depthFunc(n.GREATER);break;case lf:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}K=he}},setLocked:function(he){N=he},setClear:function(he){de!==he&&(ce&&(he=1-he),n.clearDepth(he),de=he)},reset:function(){N=!1,G=null,K=null,de=null,ce=!1}}}function r(){let N=!1,ce=null,G=null,K=null,de=null,he=null,Ie=null,Tt=null,$t=null;return{setTest:function(ot){N||(ot?oe(n.STENCIL_TEST):Ce(n.STENCIL_TEST))},setMask:function(ot){ce!==ot&&!N&&(n.stencilMask(ot),ce=ot)},setFunc:function(ot,qn,Ai){(G!==ot||K!==qn||de!==Ai)&&(n.stencilFunc(ot,qn,Ai),G=ot,K=qn,de=Ai)},setOp:function(ot,qn,Ai){(he!==ot||Ie!==qn||Tt!==Ai)&&(n.stencilOp(ot,qn,Ai),he=ot,Ie=qn,Tt=Ai)},setLocked:function(ot){N=ot},setClear:function(ot){$t!==ot&&(n.clearStencil(ot),$t=ot)},reset:function(){N=!1,ce=null,G=null,K=null,de=null,he=null,Ie=null,Tt=null,$t=null}}}const s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap;let u={},f={},d=new WeakMap,p=[],v=null,_=!1,g=null,h=null,m=null,x=null,y=null,C=null,T=null,A=new Oe(0,0,0),R=0,E=!1,M=null,P=null,V=null,B=null,$=null;const Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let j=!1,J=0;const D=n.getParameter(n.VERSION);D.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(D)[1]),j=J>=1):D.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),j=J>=2);let X=null,Z={};const ae=n.getParameter(n.SCISSOR_BOX),Se=n.getParameter(n.VIEWPORT),Qe=new ct().fromArray(ae),W=new ct().fromArray(Se);function ne(N,ce,G,K){const de=new Uint8Array(4),he=n.createTexture();n.bindTexture(N,he),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ie=0;Ie<G;Ie++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(ce,0,n.RGBA,1,1,K,0,n.RGBA,n.UNSIGNED_BYTE,de):n.texImage2D(ce+Ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,de);return he}const me={};me[n.TEXTURE_2D]=ne(n.TEXTURE_2D,n.TEXTURE_2D,1),me[n.TEXTURE_CUBE_MAP]=ne(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[n.TEXTURE_2D_ARRAY]=ne(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),me[n.TEXTURE_3D]=ne(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),oe(n.DEPTH_TEST),o.setFunc(go),Xe(!1),je(Em),oe(n.CULL_FACE),k(Er);function oe(N){u[N]!==!0&&(n.enable(N),u[N]=!0)}function Ce(N){u[N]!==!1&&(n.disable(N),u[N]=!1)}function De(N,ce){return f[N]!==ce?(n.bindFramebuffer(N,ce),f[N]=ce,N===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ce),N===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ce),!0):!1}function He(N,ce){let G=p,K=!1;if(N){G=d.get(ce),G===void 0&&(G=[],d.set(ce,G));const de=N.textures;if(G.length!==de.length||G[0]!==n.COLOR_ATTACHMENT0){for(let he=0,Ie=de.length;he<Ie;he++)G[he]=n.COLOR_ATTACHMENT0+he;G.length=de.length,K=!0}}else G[0]!==n.BACK&&(G[0]=n.BACK,K=!0);K&&n.drawBuffers(G)}function Mt(N){return v!==N?(n.useProgram(N),v=N,!0):!1}const $e={[Yr]:n.FUNC_ADD,[L1]:n.FUNC_SUBTRACT,[D1]:n.FUNC_REVERSE_SUBTRACT};$e[I1]=n.MIN,$e[N1]=n.MAX;const Pt={[U1]:n.ZERO,[F1]:n.ONE,[k1]:n.SRC_COLOR,[Jh]:n.SRC_ALPHA,[G1]:n.SRC_ALPHA_SATURATE,[H1]:n.DST_COLOR,[O1]:n.DST_ALPHA,[z1]:n.ONE_MINUS_SRC_COLOR,[ef]:n.ONE_MINUS_SRC_ALPHA,[V1]:n.ONE_MINUS_DST_COLOR,[B1]:n.ONE_MINUS_DST_ALPHA,[W1]:n.CONSTANT_COLOR,[X1]:n.ONE_MINUS_CONSTANT_COLOR,[j1]:n.CONSTANT_ALPHA,[Y1]:n.ONE_MINUS_CONSTANT_ALPHA};function k(N,ce,G,K,de,he,Ie,Tt,$t,ot){if(N===Er){_===!0&&(Ce(n.BLEND),_=!1);return}if(_===!1&&(oe(n.BLEND),_=!0),N!==P1){if(N!==g||ot!==E){if((h!==Yr||y!==Yr)&&(n.blendEquation(n.FUNC_ADD),h=Yr,y=Yr),ot)switch(N){case ro:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ua:n.blendFunc(n.ONE,n.ONE);break;case wm:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Tm:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case ro:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ua:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case wm:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Tm:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}m=null,x=null,C=null,T=null,A.set(0,0,0),R=0,g=N,E=ot}return}de=de||ce,he=he||G,Ie=Ie||K,(ce!==h||de!==y)&&(n.blendEquationSeparate($e[ce],$e[de]),h=ce,y=de),(G!==m||K!==x||he!==C||Ie!==T)&&(n.blendFuncSeparate(Pt[G],Pt[K],Pt[he],Pt[Ie]),m=G,x=K,C=he,T=Ie),(Tt.equals(A)===!1||$t!==R)&&(n.blendColor(Tt.r,Tt.g,Tt.b,$t),A.copy(Tt),R=$t),g=N,E=!1}function Un(N,ce){N.side===Vn?Ce(n.CULL_FACE):oe(n.CULL_FACE);let G=N.side===cn;ce&&(G=!G),Xe(G),N.blending===ro&&N.transparent===!1?k(Er):k(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);const K=N.stencilWrite;a.setTest(K),K&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),pt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?oe(n.SAMPLE_ALPHA_TO_COVERAGE):Ce(n.SAMPLE_ALPHA_TO_COVERAGE)}function Xe(N){M!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),M=N)}function je(N){N!==C1?(oe(n.CULL_FACE),N!==P&&(N===Em?n.cullFace(n.BACK):N===R1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ce(n.CULL_FACE),P=N}function Ae(N){N!==V&&(j&&n.lineWidth(N),V=N)}function pt(N,ce,G){N?(oe(n.POLYGON_OFFSET_FILL),(B!==ce||$!==G)&&(n.polygonOffset(ce,G),B=ce,$=G)):Ce(n.POLYGON_OFFSET_FILL)}function Te(N){N?oe(n.SCISSOR_TEST):Ce(n.SCISSOR_TEST)}function b(N){N===void 0&&(N=n.TEXTURE0+Q-1),X!==N&&(n.activeTexture(N),X=N)}function S(N,ce,G){G===void 0&&(X===null?G=n.TEXTURE0+Q-1:G=X);let K=Z[G];K===void 0&&(K={type:void 0,texture:void 0},Z[G]=K),(K.type!==N||K.texture!==ce)&&(X!==G&&(n.activeTexture(G),X=G),n.bindTexture(N,ce||me[N]),K.type=N,K.texture=ce)}function z(){const N=Z[X];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function q(){try{n.compressedTexImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ee(){try{n.compressedTexImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Y(){try{n.texSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ee(){try{n.texSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ue(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ge(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function qe(){try{n.texStorage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ie(){try{n.texStorage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ve(){try{n.texImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function be(){try{n.texImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Re(N){Qe.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Qe.copy(N))}function _e(N){W.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),W.copy(N))}function Ye(N,ce){let G=c.get(ce);G===void 0&&(G=new WeakMap,c.set(ce,G));let K=G.get(N);K===void 0&&(K=n.getUniformBlockIndex(ce,N.name),G.set(N,K))}function Fe(N,ce){const K=c.get(ce).get(N);l.get(ce)!==K&&(n.uniformBlockBinding(ce,K,N.__bindingPointIndex),l.set(ce,K))}function ht(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},X=null,Z={},f={},d=new WeakMap,p=[],v=null,_=!1,g=null,h=null,m=null,x=null,y=null,C=null,T=null,A=new Oe(0,0,0),R=0,E=!1,M=null,P=null,V=null,B=null,$=null,Qe.set(0,0,n.canvas.width,n.canvas.height),W.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:oe,disable:Ce,bindFramebuffer:De,drawBuffers:He,useProgram:Mt,setBlending:k,setMaterial:Un,setFlipSided:Xe,setCullFace:je,setLineWidth:Ae,setPolygonOffset:pt,setScissorTest:Te,activeTexture:b,bindTexture:S,unbindTexture:z,compressedTexImage2D:q,compressedTexImage3D:ee,texImage2D:ve,texImage3D:be,updateUBOMapping:Ye,uniformBlockBinding:Fe,texStorage2D:qe,texStorage3D:ie,texSubImage2D:Y,texSubImage3D:Ee,compressedTexSubImage2D:ue,compressedTexSubImage3D:ge,scissor:Re,viewport:_e,reset:ht}}function x0(n,e,t,i){const r=mT(i);switch(t){case c_:return n*e;case h_:return n*e;case f_:return n*e*2;case Wd:return n*e/r.components*r.byteLength;case Xd:return n*e/r.components*r.byteLength;case d_:return n*e*2/r.components*r.byteLength;case jd:return n*e*2/r.components*r.byteLength;case u_:return n*e*3/r.components*r.byteLength;case ai:return n*e*4/r.components*r.byteLength;case Yd:return n*e*4/r.components*r.byteLength;case $l:case ql:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Kl:case Zl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case df:case mf:return Math.max(n,16)*Math.max(e,8)/4;case ff:case pf:return Math.max(n,8)*Math.max(e,8)/2;case gf:case vf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case _f:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case xf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yf:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Mf:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Sf:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ef:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case wf:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Tf:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Af:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case bf:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Cf:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Rf:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Pf:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Lf:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Df:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ql:case If:case Nf:return Math.ceil(n/4)*Math.ceil(e/4)*16;case p_:case Uf:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ff:case kf:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function mT(n){switch(n){case Yi:case o_:return{byteLength:1,components:1};case Ca:case a_:case Fa:return{byteLength:2,components:1};case Vd:case Gd:return{byteLength:2,components:4};case us:case Hd:case Si:return{byteLength:4,components:1};case l_:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function gT(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new We,u=new WeakMap;let f;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(b,S){return p?new OffscreenCanvas(b,S):Rc("canvas")}function _(b,S,z){let q=1;const ee=Te(b);if((ee.width>z||ee.height>z)&&(q=z/Math.max(ee.width,ee.height)),q<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const Y=Math.floor(q*ee.width),Ee=Math.floor(q*ee.height);f===void 0&&(f=v(Y,Ee));const ue=S?v(Y,Ee):f;return ue.width=Y,ue.height=Ee,ue.getContext("2d").drawImage(b,0,0,Y,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+Y+"x"+Ee+")."),ue}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),b;return b}function g(b){return b.generateMipmaps}function h(b){n.generateMipmap(b)}function m(b){return b.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?n.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(b,S,z,q,ee=!1){if(b!==null){if(n[b]!==void 0)return n[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let Y=S;if(S===n.RED&&(z===n.FLOAT&&(Y=n.R32F),z===n.HALF_FLOAT&&(Y=n.R16F),z===n.UNSIGNED_BYTE&&(Y=n.R8)),S===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.R8UI),z===n.UNSIGNED_SHORT&&(Y=n.R16UI),z===n.UNSIGNED_INT&&(Y=n.R32UI),z===n.BYTE&&(Y=n.R8I),z===n.SHORT&&(Y=n.R16I),z===n.INT&&(Y=n.R32I)),S===n.RG&&(z===n.FLOAT&&(Y=n.RG32F),z===n.HALF_FLOAT&&(Y=n.RG16F),z===n.UNSIGNED_BYTE&&(Y=n.RG8)),S===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.RG8UI),z===n.UNSIGNED_SHORT&&(Y=n.RG16UI),z===n.UNSIGNED_INT&&(Y=n.RG32UI),z===n.BYTE&&(Y=n.RG8I),z===n.SHORT&&(Y=n.RG16I),z===n.INT&&(Y=n.RG32I)),S===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),z===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),z===n.UNSIGNED_INT&&(Y=n.RGB32UI),z===n.BYTE&&(Y=n.RGB8I),z===n.SHORT&&(Y=n.RGB16I),z===n.INT&&(Y=n.RGB32I)),S===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),z===n.UNSIGNED_INT&&(Y=n.RGBA32UI),z===n.BYTE&&(Y=n.RGBA8I),z===n.SHORT&&(Y=n.RGBA16I),z===n.INT&&(Y=n.RGBA32I)),S===n.RGB&&z===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),S===n.RGBA){const Ee=ee?$c:Ke.getTransfer(q);z===n.FLOAT&&(Y=n.RGBA32F),z===n.HALF_FLOAT&&(Y=n.RGBA16F),z===n.UNSIGNED_BYTE&&(Y=Ee===lt?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function y(b,S){let z;return b?S===null||S===us||S===xo?z=n.DEPTH24_STENCIL8:S===Si?z=n.DEPTH32F_STENCIL8:S===Ca&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===us||S===xo?z=n.DEPTH_COMPONENT24:S===Si?z=n.DEPTH_COMPONENT32F:S===Ca&&(z=n.DEPTH_COMPONENT16),z}function C(b,S){return g(b)===!0||b.isFramebufferTexture&&b.minFilter!==Ln&&b.minFilter!==Mi?Math.log2(Math.max(S.width,S.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?S.mipmaps.length:1}function T(b){const S=b.target;S.removeEventListener("dispose",T),R(S),S.isVideoTexture&&u.delete(S)}function A(b){const S=b.target;S.removeEventListener("dispose",A),M(S)}function R(b){const S=i.get(b);if(S.__webglInit===void 0)return;const z=b.source,q=d.get(z);if(q){const ee=q[S.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&E(b),Object.keys(q).length===0&&d.delete(z)}i.remove(b)}function E(b){const S=i.get(b);n.deleteTexture(S.__webglTexture);const z=b.source,q=d.get(z);delete q[S.__cacheKey],o.memory.textures--}function M(b){const S=i.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),i.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(S.__webglFramebuffer[q]))for(let ee=0;ee<S.__webglFramebuffer[q].length;ee++)n.deleteFramebuffer(S.__webglFramebuffer[q][ee]);else n.deleteFramebuffer(S.__webglFramebuffer[q]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[q])}else{if(Array.isArray(S.__webglFramebuffer))for(let q=0;q<S.__webglFramebuffer.length;q++)n.deleteFramebuffer(S.__webglFramebuffer[q]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let q=0;q<S.__webglColorRenderbuffer.length;q++)S.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[q]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const z=b.textures;for(let q=0,ee=z.length;q<ee;q++){const Y=i.get(z[q]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),o.memory.textures--),i.remove(z[q])}i.remove(b)}let P=0;function V(){P=0}function B(){const b=P;return b>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+r.maxTextures),P+=1,b}function $(b){const S=[];return S.push(b.wrapS),S.push(b.wrapT),S.push(b.wrapR||0),S.push(b.magFilter),S.push(b.minFilter),S.push(b.anisotropy),S.push(b.internalFormat),S.push(b.format),S.push(b.type),S.push(b.generateMipmaps),S.push(b.premultiplyAlpha),S.push(b.flipY),S.push(b.unpackAlignment),S.push(b.colorSpace),S.join()}function Q(b,S){const z=i.get(b);if(b.isVideoTexture&&Ae(b),b.isRenderTargetTexture===!1&&b.version>0&&z.__version!==b.version){const q=b.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(z,b,S);return}}t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+S)}function j(b,S){const z=i.get(b);if(b.version>0&&z.__version!==b.version){W(z,b,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+S)}function J(b,S){const z=i.get(b);if(b.version>0&&z.__version!==b.version){W(z,b,S);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+S)}function D(b,S){const z=i.get(b);if(b.version>0&&z.__version!==b.version){ne(z,b,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+S)}const X={[bc]:n.REPEAT,[es]:n.CLAMP_TO_EDGE,[hf]:n.MIRRORED_REPEAT},Z={[Ln]:n.NEAREST,[nM]:n.NEAREST_MIPMAP_NEAREST,[ol]:n.NEAREST_MIPMAP_LINEAR,[Mi]:n.LINEAR,[Tu]:n.LINEAR_MIPMAP_NEAREST,[ts]:n.LINEAR_MIPMAP_LINEAR},ae={[oM]:n.NEVER,[fM]:n.ALWAYS,[aM]:n.LESS,[m_]:n.LEQUAL,[lM]:n.EQUAL,[hM]:n.GEQUAL,[cM]:n.GREATER,[uM]:n.NOTEQUAL};function Se(b,S){if(S.type===Si&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Mi||S.magFilter===Tu||S.magFilter===ol||S.magFilter===ts||S.minFilter===Mi||S.minFilter===Tu||S.minFilter===ol||S.minFilter===ts)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(b,n.TEXTURE_WRAP_S,X[S.wrapS]),n.texParameteri(b,n.TEXTURE_WRAP_T,X[S.wrapT]),(b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY)&&n.texParameteri(b,n.TEXTURE_WRAP_R,X[S.wrapR]),n.texParameteri(b,n.TEXTURE_MAG_FILTER,Z[S.magFilter]),n.texParameteri(b,n.TEXTURE_MIN_FILTER,Z[S.minFilter]),S.compareFunction&&(n.texParameteri(b,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(b,n.TEXTURE_COMPARE_FUNC,ae[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ln||S.minFilter!==ol&&S.minFilter!==ts||S.type===Si&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(b,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Qe(b,S){let z=!1;b.__webglInit===void 0&&(b.__webglInit=!0,S.addEventListener("dispose",T));const q=S.source;let ee=d.get(q);ee===void 0&&(ee={},d.set(q,ee));const Y=$(S);if(Y!==b.__cacheKey){ee[Y]===void 0&&(ee[Y]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),ee[Y].usedTimes++;const Ee=ee[b.__cacheKey];Ee!==void 0&&(ee[b.__cacheKey].usedTimes--,Ee.usedTimes===0&&E(S)),b.__cacheKey=Y,b.__webglTexture=ee[Y].texture}return z}function W(b,S,z){let q=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(q=n.TEXTURE_3D);const ee=Qe(b,S),Y=S.source;t.bindTexture(q,b.__webglTexture,n.TEXTURE0+z);const Ee=i.get(Y);if(Y.version!==Ee.__version||ee===!0){t.activeTexture(n.TEXTURE0+z);const ue=Ke.getPrimaries(Ke.workingColorSpace),ge=S.colorSpace===ur?null:Ke.getPrimaries(S.colorSpace),qe=S.colorSpace===ur||ue===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);let ie=_(S.image,!1,r.maxTextureSize);ie=pt(S,ie);const ve=s.convert(S.format,S.colorSpace),be=s.convert(S.type);let Re=x(S.internalFormat,ve,be,S.colorSpace,S.isVideoTexture);Se(q,S);let _e;const Ye=S.mipmaps,Fe=S.isVideoTexture!==!0,ht=Ee.__version===void 0||ee===!0,N=Y.dataReady,ce=C(S,ie);if(S.isDepthTexture)Re=y(S.format===yo,S.type),ht&&(Fe?t.texStorage2D(n.TEXTURE_2D,1,Re,ie.width,ie.height):t.texImage2D(n.TEXTURE_2D,0,Re,ie.width,ie.height,0,ve,be,null));else if(S.isDataTexture)if(Ye.length>0){Fe&&ht&&t.texStorage2D(n.TEXTURE_2D,ce,Re,Ye[0].width,Ye[0].height);for(let G=0,K=Ye.length;G<K;G++)_e=Ye[G],Fe?N&&t.texSubImage2D(n.TEXTURE_2D,G,0,0,_e.width,_e.height,ve,be,_e.data):t.texImage2D(n.TEXTURE_2D,G,Re,_e.width,_e.height,0,ve,be,_e.data);S.generateMipmaps=!1}else Fe?(ht&&t.texStorage2D(n.TEXTURE_2D,ce,Re,ie.width,ie.height),N&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ie.width,ie.height,ve,be,ie.data)):t.texImage2D(n.TEXTURE_2D,0,Re,ie.width,ie.height,0,ve,be,ie.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Fe&&ht&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ce,Re,Ye[0].width,Ye[0].height,ie.depth);for(let G=0,K=Ye.length;G<K;G++)if(_e=Ye[G],S.format!==ai)if(ve!==null)if(Fe){if(N)if(S.layerUpdates.size>0){const de=x0(_e.width,_e.height,S.format,S.type);for(const he of S.layerUpdates){const Ie=_e.data.subarray(he*de/_e.data.BYTES_PER_ELEMENT,(he+1)*de/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,G,0,0,he,_e.width,_e.height,1,ve,Ie)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,G,0,0,0,_e.width,_e.height,ie.depth,ve,_e.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,G,Re,_e.width,_e.height,ie.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?N&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,G,0,0,0,_e.width,_e.height,ie.depth,ve,be,_e.data):t.texImage3D(n.TEXTURE_2D_ARRAY,G,Re,_e.width,_e.height,ie.depth,0,ve,be,_e.data)}else{Fe&&ht&&t.texStorage2D(n.TEXTURE_2D,ce,Re,Ye[0].width,Ye[0].height);for(let G=0,K=Ye.length;G<K;G++)_e=Ye[G],S.format!==ai?ve!==null?Fe?N&&t.compressedTexSubImage2D(n.TEXTURE_2D,G,0,0,_e.width,_e.height,ve,_e.data):t.compressedTexImage2D(n.TEXTURE_2D,G,Re,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?N&&t.texSubImage2D(n.TEXTURE_2D,G,0,0,_e.width,_e.height,ve,be,_e.data):t.texImage2D(n.TEXTURE_2D,G,Re,_e.width,_e.height,0,ve,be,_e.data)}else if(S.isDataArrayTexture)if(Fe){if(ht&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ce,Re,ie.width,ie.height,ie.depth),N)if(S.layerUpdates.size>0){const G=x0(ie.width,ie.height,S.format,S.type);for(const K of S.layerUpdates){const de=ie.data.subarray(K*G/ie.data.BYTES_PER_ELEMENT,(K+1)*G/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,K,ie.width,ie.height,1,ve,be,de)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ve,be,ie.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Re,ie.width,ie.height,ie.depth,0,ve,be,ie.data);else if(S.isData3DTexture)Fe?(ht&&t.texStorage3D(n.TEXTURE_3D,ce,Re,ie.width,ie.height,ie.depth),N&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ve,be,ie.data)):t.texImage3D(n.TEXTURE_3D,0,Re,ie.width,ie.height,ie.depth,0,ve,be,ie.data);else if(S.isFramebufferTexture){if(ht)if(Fe)t.texStorage2D(n.TEXTURE_2D,ce,Re,ie.width,ie.height);else{let G=ie.width,K=ie.height;for(let de=0;de<ce;de++)t.texImage2D(n.TEXTURE_2D,de,Re,G,K,0,ve,be,null),G>>=1,K>>=1}}else if(Ye.length>0){if(Fe&&ht){const G=Te(Ye[0]);t.texStorage2D(n.TEXTURE_2D,ce,Re,G.width,G.height)}for(let G=0,K=Ye.length;G<K;G++)_e=Ye[G],Fe?N&&t.texSubImage2D(n.TEXTURE_2D,G,0,0,ve,be,_e):t.texImage2D(n.TEXTURE_2D,G,Re,ve,be,_e);S.generateMipmaps=!1}else if(Fe){if(ht){const G=Te(ie);t.texStorage2D(n.TEXTURE_2D,ce,Re,G.width,G.height)}N&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve,be,ie)}else t.texImage2D(n.TEXTURE_2D,0,Re,ve,be,ie);g(S)&&h(q),Ee.__version=Y.version,S.onUpdate&&S.onUpdate(S)}b.__version=S.version}function ne(b,S,z){if(S.image.length!==6)return;const q=Qe(b,S),ee=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,b.__webglTexture,n.TEXTURE0+z);const Y=i.get(ee);if(ee.version!==Y.__version||q===!0){t.activeTexture(n.TEXTURE0+z);const Ee=Ke.getPrimaries(Ke.workingColorSpace),ue=S.colorSpace===ur?null:Ke.getPrimaries(S.colorSpace),ge=S.colorSpace===ur||Ee===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);const qe=S.isCompressedTexture||S.image[0].isCompressedTexture,ie=S.image[0]&&S.image[0].isDataTexture,ve=[];for(let K=0;K<6;K++)!qe&&!ie?ve[K]=_(S.image[K],!0,r.maxCubemapSize):ve[K]=ie?S.image[K].image:S.image[K],ve[K]=pt(S,ve[K]);const be=ve[0],Re=s.convert(S.format,S.colorSpace),_e=s.convert(S.type),Ye=x(S.internalFormat,Re,_e,S.colorSpace),Fe=S.isVideoTexture!==!0,ht=Y.__version===void 0||q===!0,N=ee.dataReady;let ce=C(S,be);Se(n.TEXTURE_CUBE_MAP,S);let G;if(qe){Fe&&ht&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ce,Ye,be.width,be.height);for(let K=0;K<6;K++){G=ve[K].mipmaps;for(let de=0;de<G.length;de++){const he=G[de];S.format!==ai?Re!==null?Fe?N&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,de,0,0,he.width,he.height,Re,he.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,de,Ye,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,de,0,0,he.width,he.height,Re,_e,he.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,de,Ye,he.width,he.height,0,Re,_e,he.data)}}}else{if(G=S.mipmaps,Fe&&ht){G.length>0&&ce++;const K=Te(ve[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ce,Ye,K.width,K.height)}for(let K=0;K<6;K++)if(ie){Fe?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ve[K].width,ve[K].height,Re,_e,ve[K].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ye,ve[K].width,ve[K].height,0,Re,_e,ve[K].data);for(let de=0;de<G.length;de++){const Ie=G[de].image[K].image;Fe?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,de+1,0,0,Ie.width,Ie.height,Re,_e,Ie.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,de+1,Ye,Ie.width,Ie.height,0,Re,_e,Ie.data)}}else{Fe?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Re,_e,ve[K]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ye,Re,_e,ve[K]);for(let de=0;de<G.length;de++){const he=G[de];Fe?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,de+1,0,0,Re,_e,he.image[K]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,de+1,Ye,Re,_e,he.image[K])}}}g(S)&&h(n.TEXTURE_CUBE_MAP),Y.__version=ee.version,S.onUpdate&&S.onUpdate(S)}b.__version=S.version}function me(b,S,z,q,ee,Y){const Ee=s.convert(z.format,z.colorSpace),ue=s.convert(z.type),ge=x(z.internalFormat,Ee,ue,z.colorSpace),qe=i.get(S),ie=i.get(z);if(ie.__renderTarget=S,!qe.__hasExternalTextures){const ve=Math.max(1,S.width>>Y),be=Math.max(1,S.height>>Y);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,Y,ge,ve,be,S.depth,0,Ee,ue,null):t.texImage2D(ee,Y,ge,ve,be,0,Ee,ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,b),je(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,ee,ie.__webglTexture,0,Xe(S)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,ee,ie.__webglTexture,Y),t.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(b,S,z){if(n.bindRenderbuffer(n.RENDERBUFFER,b),S.depthBuffer){const q=S.depthTexture,ee=q&&q.isDepthTexture?q.type:null,Y=y(S.stencilBuffer,ee),Ee=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=Xe(S);je(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue,Y,S.width,S.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,Y,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Y,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ee,n.RENDERBUFFER,b)}else{const q=S.textures;for(let ee=0;ee<q.length;ee++){const Y=q[ee],Ee=s.convert(Y.format,Y.colorSpace),ue=s.convert(Y.type),ge=x(Y.internalFormat,Ee,ue,Y.colorSpace),qe=Xe(S);z&&je(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,qe,ge,S.width,S.height):je(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,qe,ge,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ge,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ce(b,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,b),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=i.get(S.depthTexture);q.__renderTarget=S,(!q.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),Q(S.depthTexture,0);const ee=q.__webglTexture,Y=Xe(S);if(S.depthTexture.format===so)je(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0);else if(S.depthTexture.format===yo)je(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function De(b){const S=i.get(b),z=b.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==b.depthTexture){const q=b.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),q){const ee=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,q.removeEventListener("dispose",ee)};q.addEventListener("dispose",ee),S.__depthDisposeCallback=ee}S.__boundDepthTexture=q}if(b.depthTexture&&!S.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Ce(S.__webglFramebuffer,b)}else if(z){S.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[q]),S.__webglDepthbuffer[q]===void 0)S.__webglDepthbuffer[q]=n.createRenderbuffer(),oe(S.__webglDepthbuffer[q],b,!1);else{const ee=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=S.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,Y)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),oe(S.__webglDepthbuffer,b,!1);else{const q=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,q,n.RENDERBUFFER,ee)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function He(b,S,z){const q=i.get(b);S!==void 0&&me(q.__webglFramebuffer,b,b.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&De(b)}function Mt(b){const S=b.texture,z=i.get(b),q=i.get(S);b.addEventListener("dispose",A);const ee=b.textures,Y=b.isWebGLCubeRenderTarget===!0,Ee=ee.length>1;if(Ee||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=S.version,o.memory.textures++),Y){z.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer[ue]=[];for(let ge=0;ge<S.mipmaps.length;ge++)z.__webglFramebuffer[ue][ge]=n.createFramebuffer()}else z.__webglFramebuffer[ue]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer=[];for(let ue=0;ue<S.mipmaps.length;ue++)z.__webglFramebuffer[ue]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(Ee)for(let ue=0,ge=ee.length;ue<ge;ue++){const qe=i.get(ee[ue]);qe.__webglTexture===void 0&&(qe.__webglTexture=n.createTexture(),o.memory.textures++)}if(b.samples>0&&je(b)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ue=0;ue<ee.length;ue++){const ge=ee[ue];z.__webglColorRenderbuffer[ue]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[ue]);const qe=s.convert(ge.format,ge.colorSpace),ie=s.convert(ge.type),ve=x(ge.internalFormat,qe,ie,ge.colorSpace,b.isXRRenderTarget===!0),be=Xe(b);n.renderbufferStorageMultisample(n.RENDERBUFFER,be,ve,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,z.__webglColorRenderbuffer[ue])}n.bindRenderbuffer(n.RENDERBUFFER,null),b.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),oe(z.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),Se(n.TEXTURE_CUBE_MAP,S);for(let ue=0;ue<6;ue++)if(S.mipmaps&&S.mipmaps.length>0)for(let ge=0;ge<S.mipmaps.length;ge++)me(z.__webglFramebuffer[ue][ge],b,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ge);else me(z.__webglFramebuffer[ue],b,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);g(S)&&h(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let ue=0,ge=ee.length;ue<ge;ue++){const qe=ee[ue],ie=i.get(qe);t.bindTexture(n.TEXTURE_2D,ie.__webglTexture),Se(n.TEXTURE_2D,qe),me(z.__webglFramebuffer,b,qe,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,0),g(qe)&&h(n.TEXTURE_2D)}t.unbindTexture()}else{let ue=n.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ue=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,q.__webglTexture),Se(ue,S),S.mipmaps&&S.mipmaps.length>0)for(let ge=0;ge<S.mipmaps.length;ge++)me(z.__webglFramebuffer[ge],b,S,n.COLOR_ATTACHMENT0,ue,ge);else me(z.__webglFramebuffer,b,S,n.COLOR_ATTACHMENT0,ue,0);g(S)&&h(ue),t.unbindTexture()}b.depthBuffer&&De(b)}function $e(b){const S=b.textures;for(let z=0,q=S.length;z<q;z++){const ee=S[z];if(g(ee)){const Y=m(b),Ee=i.get(ee).__webglTexture;t.bindTexture(Y,Ee),h(Y),t.unbindTexture()}}}const Pt=[],k=[];function Un(b){if(b.samples>0){if(je(b)===!1){const S=b.textures,z=b.width,q=b.height;let ee=n.COLOR_BUFFER_BIT;const Y=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ee=i.get(b),ue=S.length>1;if(ue)for(let ge=0;ge<S.length;ge++)t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let ge=0;ge<S.length;ge++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),ue){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[ge]);const qe=i.get(S[ge]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,qe,0)}n.blitFramebuffer(0,0,z,q,0,0,z,q,ee,n.NEAREST),l===!0&&(Pt.length=0,k.length=0,Pt.push(n.COLOR_ATTACHMENT0+ge),b.depthBuffer&&b.resolveDepthBuffer===!1&&(Pt.push(Y),k.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,k)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Pt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ue)for(let ge=0;ge<S.length;ge++){t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[ge]);const qe=i.get(S[ge]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,qe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&l){const S=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Xe(b){return Math.min(r.maxSamples,b.samples)}function je(b){const S=i.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ae(b){const S=o.render.frame;u.get(b)!==S&&(u.set(b,S),b.update())}function pt(b,S){const z=b.colorSpace,q=b.format,ee=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||z!==To&&z!==ur&&(Ke.getTransfer(z)===lt?(q!==ai||ee!==Yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),S}function Te(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=V,this.setTexture2D=Q,this.setTexture2DArray=j,this.setTexture3D=J,this.setTextureCube=D,this.rebindTextures=He,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=$e,this.updateMultisampleRenderTarget=Un,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=me,this.useMultisampledRTT=je}function vT(n,e){function t(i,r=ur){let s;const o=Ke.getTransfer(r);if(i===Yi)return n.UNSIGNED_BYTE;if(i===Vd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Gd)return n.UNSIGNED_SHORT_5_5_5_1;if(i===l_)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===o_)return n.BYTE;if(i===a_)return n.SHORT;if(i===Ca)return n.UNSIGNED_SHORT;if(i===Hd)return n.INT;if(i===us)return n.UNSIGNED_INT;if(i===Si)return n.FLOAT;if(i===Fa)return n.HALF_FLOAT;if(i===c_)return n.ALPHA;if(i===u_)return n.RGB;if(i===ai)return n.RGBA;if(i===h_)return n.LUMINANCE;if(i===f_)return n.LUMINANCE_ALPHA;if(i===so)return n.DEPTH_COMPONENT;if(i===yo)return n.DEPTH_STENCIL;if(i===Wd)return n.RED;if(i===Xd)return n.RED_INTEGER;if(i===d_)return n.RG;if(i===jd)return n.RG_INTEGER;if(i===Yd)return n.RGBA_INTEGER;if(i===$l||i===ql||i===Kl||i===Zl)if(o===lt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===$l)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ql)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Kl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Zl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===$l)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ql)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Kl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Zl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ff||i===df||i===pf||i===mf)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ff)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===df)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===pf)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===mf)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===gf||i===vf||i===_f)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===gf||i===vf)return o===lt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===_f)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===xf||i===yf||i===Mf||i===Sf||i===Ef||i===wf||i===Tf||i===Af||i===bf||i===Cf||i===Rf||i===Pf||i===Lf||i===Df)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===xf)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===yf)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Mf)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Sf)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ef)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===wf)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Tf)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Af)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bf)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Cf)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Rf)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Pf)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Lf)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Df)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ql||i===If||i===Nf)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Ql)return o===lt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===If)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Nf)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===p_||i===Uf||i===Ff||i===kf)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ql)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Uf)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ff)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===kf)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class _T extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class on extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const xT={type:"move"};class eh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new on,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new on,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new on,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,i),h=this._getHandJoint(c,_);g!==null&&(h.matrix.fromArray(g.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=g.radius),h.visible=g!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),p=.02,v=.005;c.inputState.pinching&&d>p+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(xT)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new on;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const yT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,MT=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class ST{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const r=new tn,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new qi({vertexShader:yT,fragmentShader:MT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new It(new fs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ET extends Ao{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,d=null,p=null,v=null;const _=new ST,g=t.getContextAttributes();let h=null,m=null;const x=[],y=[],C=new We;let T=null;const A=new gn;A.viewport=new ct;const R=new gn;R.viewport=new ct;const E=[A,R],M=new _T;let P=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let ne=x[W];return ne===void 0&&(ne=new eh,x[W]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(W){let ne=x[W];return ne===void 0&&(ne=new eh,x[W]=ne),ne.getGripSpace()},this.getHand=function(W){let ne=x[W];return ne===void 0&&(ne=new eh,x[W]=ne),ne.getHandSpace()};function B(W){const ne=y.indexOf(W.inputSource);if(ne===-1)return;const me=x[ne];me!==void 0&&(me.update(W.inputSource,W.frame,c||o),me.dispatchEvent({type:W.type,data:W.inputSource}))}function $(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",$),r.removeEventListener("inputsourceschange",Q);for(let W=0;W<x.length;W++){const ne=y[W];ne!==null&&(y[W]=null,x[W].disconnect(ne))}P=null,V=null,_.reset(),e.setRenderTarget(h),p=null,d=null,f=null,r=null,m=null,Qe.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(h=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",$),r.addEventListener("inputsourceschange",Q),g.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(C),r.renderState.layers===void 0){const ne={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ne),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),m=new hs(p.framebufferWidth,p.framebufferHeight,{format:ai,type:Yi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let ne=null,me=null,oe=null;g.depth&&(oe=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=g.stencil?yo:so,me=g.stencil?xo:us);const Ce={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:s};f=new XRWebGLBinding(r,t),d=f.createProjectionLayer(Ce),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),m=new hs(d.textureWidth,d.textureHeight,{format:ai,type:Yi,depthTexture:new C_(d.textureWidth,d.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Qe.setContext(r),Qe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Q(W){for(let ne=0;ne<W.removed.length;ne++){const me=W.removed[ne],oe=y.indexOf(me);oe>=0&&(y[oe]=null,x[oe].disconnect(me))}for(let ne=0;ne<W.added.length;ne++){const me=W.added[ne];let oe=y.indexOf(me);if(oe===-1){for(let De=0;De<x.length;De++)if(De>=y.length){y.push(me),oe=De;break}else if(y[De]===null){y[De]=me,oe=De;break}if(oe===-1)break}const Ce=x[oe];Ce&&Ce.connect(me)}}const j=new I,J=new I;function D(W,ne,me){j.setFromMatrixPosition(ne.matrixWorld),J.setFromMatrixPosition(me.matrixWorld);const oe=j.distanceTo(J),Ce=ne.projectionMatrix.elements,De=me.projectionMatrix.elements,He=Ce[14]/(Ce[10]-1),Mt=Ce[14]/(Ce[10]+1),$e=(Ce[9]+1)/Ce[5],Pt=(Ce[9]-1)/Ce[5],k=(Ce[8]-1)/Ce[0],Un=(De[8]+1)/De[0],Xe=He*k,je=He*Un,Ae=oe/(-k+Un),pt=Ae*-k;if(ne.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(pt),W.translateZ(Ae),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Ce[10]===-1)W.projectionMatrix.copy(ne.projectionMatrix),W.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const Te=He+Ae,b=Mt+Ae,S=Xe-pt,z=je+(oe-pt),q=$e*Mt/b*Te,ee=Pt*Mt/b*Te;W.projectionMatrix.makePerspective(S,z,q,ee,Te,b),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function X(W,ne){ne===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(ne.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;let ne=W.near,me=W.far;_.texture!==null&&(_.depthNear>0&&(ne=_.depthNear),_.depthFar>0&&(me=_.depthFar)),M.near=R.near=A.near=ne,M.far=R.far=A.far=me,(P!==M.near||V!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,V=M.far),A.layers.mask=W.layers.mask|2,R.layers.mask=W.layers.mask|4,M.layers.mask=A.layers.mask|R.layers.mask;const oe=W.parent,Ce=M.cameras;X(M,oe);for(let De=0;De<Ce.length;De++)X(Ce[De],oe);Ce.length===2?D(M,A,R):M.projectionMatrix.copy(A.projectionMatrix),Z(W,M,oe)};function Z(W,ne,me){me===null?W.matrix.copy(ne.matrixWorld):(W.matrix.copy(me.matrixWorld),W.matrix.invert(),W.matrix.multiply(ne.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(ne.projectionMatrix),W.projectionMatrixInverse.copy(ne.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=zf*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let ae=null;function Se(W,ne){if(u=ne.getViewerPose(c||o),v=ne,u!==null){const me=u.views;p!==null&&(e.setRenderTargetFramebuffer(m,p.framebuffer),e.setRenderTarget(m));let oe=!1;me.length!==M.cameras.length&&(M.cameras.length=0,oe=!0);for(let De=0;De<me.length;De++){const He=me[De];let Mt=null;if(p!==null)Mt=p.getViewport(He);else{const Pt=f.getViewSubImage(d,He);Mt=Pt.viewport,De===0&&(e.setRenderTargetTextures(m,Pt.colorTexture,d.ignoreDepthValues?void 0:Pt.depthStencilTexture),e.setRenderTarget(m))}let $e=E[De];$e===void 0&&($e=new gn,$e.layers.enable(De),$e.viewport=new ct,E[De]=$e),$e.matrix.fromArray(He.transform.matrix),$e.matrix.decompose($e.position,$e.quaternion,$e.scale),$e.projectionMatrix.fromArray(He.projectionMatrix),$e.projectionMatrixInverse.copy($e.projectionMatrix).invert(),$e.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),De===0&&(M.matrix.copy($e.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),oe===!0&&M.cameras.push($e)}const Ce=r.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")){const De=f.getDepthInformation(me[0]);De&&De.isValid&&De.texture&&_.init(e,De,r.renderState)}}for(let me=0;me<x.length;me++){const oe=y[me],Ce=x[me];oe!==null&&Ce!==void 0&&Ce.update(oe,ne,c||o)}ae&&ae(W,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),v=null}const Qe=new A_;Qe.setAnimationLoop(Se),this.setAnimationLoop=function(W){ae=W},this.dispose=function(){}}}const zr=new Yn,wT=new ut;function TT(n,e){function t(g,h){g.matrixAutoUpdate===!0&&g.updateMatrix(),h.value.copy(g.matrix)}function i(g,h){h.color.getRGB(g.fogColor.value,E_(n)),h.isFog?(g.fogNear.value=h.near,g.fogFar.value=h.far):h.isFogExp2&&(g.fogDensity.value=h.density)}function r(g,h,m,x,y){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(g,h):h.isMeshToonMaterial?(s(g,h),f(g,h)):h.isMeshPhongMaterial?(s(g,h),u(g,h)):h.isMeshStandardMaterial?(s(g,h),d(g,h),h.isMeshPhysicalMaterial&&p(g,h,y)):h.isMeshMatcapMaterial?(s(g,h),v(g,h)):h.isMeshDepthMaterial?s(g,h):h.isMeshDistanceMaterial?(s(g,h),_(g,h)):h.isMeshNormalMaterial?s(g,h):h.isLineBasicMaterial?(o(g,h),h.isLineDashedMaterial&&a(g,h)):h.isPointsMaterial?l(g,h,m,x):h.isSpriteMaterial?c(g,h):h.isShadowMaterial?(g.color.value.copy(h.color),g.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(g,h){g.opacity.value=h.opacity,h.color&&g.diffuse.value.copy(h.color),h.emissive&&g.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(g.map.value=h.map,t(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.bumpMap&&(g.bumpMap.value=h.bumpMap,t(h.bumpMap,g.bumpMapTransform),g.bumpScale.value=h.bumpScale,h.side===cn&&(g.bumpScale.value*=-1)),h.normalMap&&(g.normalMap.value=h.normalMap,t(h.normalMap,g.normalMapTransform),g.normalScale.value.copy(h.normalScale),h.side===cn&&g.normalScale.value.negate()),h.displacementMap&&(g.displacementMap.value=h.displacementMap,t(h.displacementMap,g.displacementMapTransform),g.displacementScale.value=h.displacementScale,g.displacementBias.value=h.displacementBias),h.emissiveMap&&(g.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,g.emissiveMapTransform)),h.specularMap&&(g.specularMap.value=h.specularMap,t(h.specularMap,g.specularMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest);const m=e.get(h),x=m.envMap,y=m.envMapRotation;x&&(g.envMap.value=x,zr.copy(y),zr.x*=-1,zr.y*=-1,zr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(zr.y*=-1,zr.z*=-1),g.envMapRotation.value.setFromMatrix4(wT.makeRotationFromEuler(zr)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=h.reflectivity,g.ior.value=h.ior,g.refractionRatio.value=h.refractionRatio),h.lightMap&&(g.lightMap.value=h.lightMap,g.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,g.lightMapTransform)),h.aoMap&&(g.aoMap.value=h.aoMap,g.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,g.aoMapTransform))}function o(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,h.map&&(g.map.value=h.map,t(h.map,g.mapTransform))}function a(g,h){g.dashSize.value=h.dashSize,g.totalSize.value=h.dashSize+h.gapSize,g.scale.value=h.scale}function l(g,h,m,x){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.size.value=h.size*m,g.scale.value=x*.5,h.map&&(g.map.value=h.map,t(h.map,g.uvTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function c(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.rotation.value=h.rotation,h.map&&(g.map.value=h.map,t(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function u(g,h){g.specular.value.copy(h.specular),g.shininess.value=Math.max(h.shininess,1e-4)}function f(g,h){h.gradientMap&&(g.gradientMap.value=h.gradientMap)}function d(g,h){g.metalness.value=h.metalness,h.metalnessMap&&(g.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,g.metalnessMapTransform)),g.roughness.value=h.roughness,h.roughnessMap&&(g.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,g.roughnessMapTransform)),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)}function p(g,h,m){g.ior.value=h.ior,h.sheen>0&&(g.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),g.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(g.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,g.sheenColorMapTransform)),h.sheenRoughnessMap&&(g.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,g.sheenRoughnessMapTransform))),h.clearcoat>0&&(g.clearcoat.value=h.clearcoat,g.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(g.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,g.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(g.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===cn&&g.clearcoatNormalScale.value.negate())),h.dispersion>0&&(g.dispersion.value=h.dispersion),h.iridescence>0&&(g.iridescence.value=h.iridescence,g.iridescenceIOR.value=h.iridescenceIOR,g.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(g.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,g.iridescenceMapTransform)),h.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),h.transmission>0&&(g.transmission.value=h.transmission,g.transmissionSamplerMap.value=m.texture,g.transmissionSamplerSize.value.set(m.width,m.height),h.transmissionMap&&(g.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,g.transmissionMapTransform)),g.thickness.value=h.thickness,h.thicknessMap&&(g.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=h.attenuationDistance,g.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(g.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(g.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=h.specularIntensity,g.specularColor.value.copy(h.specularColor),h.specularColorMap&&(g.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,g.specularColorMapTransform)),h.specularIntensityMap&&(g.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,h){h.matcap&&(g.matcap.value=h.matcap)}function _(g,h){const m=e.get(h).light;g.referencePosition.value.setFromMatrixPosition(m.matrixWorld),g.nearDistance.value=m.shadow.camera.near,g.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function AT(n,e,t,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(m,x){const y=x.program;i.uniformBlockBinding(m,y)}function c(m,x){let y=r[m.id];y===void 0&&(v(m),y=u(m),r[m.id]=y,m.addEventListener("dispose",g));const C=x.program;i.updateUBOMapping(m,C);const T=e.render.frame;s[m.id]!==T&&(d(m),s[m.id]=T)}function u(m){const x=f();m.__bindingPointIndex=x;const y=n.createBuffer(),C=m.__size,T=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,C,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,y),y}function f(){for(let m=0;m<a;m++)if(o.indexOf(m)===-1)return o.push(m),m;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(m){const x=r[m.id],y=m.uniforms,C=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let T=0,A=y.length;T<A;T++){const R=Array.isArray(y[T])?y[T]:[y[T]];for(let E=0,M=R.length;E<M;E++){const P=R[E];if(p(P,T,E,C)===!0){const V=P.__offset,B=Array.isArray(P.value)?P.value:[P.value];let $=0;for(let Q=0;Q<B.length;Q++){const j=B[Q],J=_(j);typeof j=="number"||typeof j=="boolean"?(P.__data[0]=j,n.bufferSubData(n.UNIFORM_BUFFER,V+$,P.__data)):j.isMatrix3?(P.__data[0]=j.elements[0],P.__data[1]=j.elements[1],P.__data[2]=j.elements[2],P.__data[3]=0,P.__data[4]=j.elements[3],P.__data[5]=j.elements[4],P.__data[6]=j.elements[5],P.__data[7]=0,P.__data[8]=j.elements[6],P.__data[9]=j.elements[7],P.__data[10]=j.elements[8],P.__data[11]=0):(j.toArray(P.__data,$),$+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,V,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(m,x,y,C){const T=m.value,A=x+"_"+y;if(C[A]===void 0)return typeof T=="number"||typeof T=="boolean"?C[A]=T:C[A]=T.clone(),!0;{const R=C[A];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return C[A]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function v(m){const x=m.uniforms;let y=0;const C=16;for(let A=0,R=x.length;A<R;A++){const E=Array.isArray(x[A])?x[A]:[x[A]];for(let M=0,P=E.length;M<P;M++){const V=E[M],B=Array.isArray(V.value)?V.value:[V.value];for(let $=0,Q=B.length;$<Q;$++){const j=B[$],J=_(j),D=y%C,X=D%J.boundary,Z=D+X;y+=X,Z!==0&&C-Z<J.storage&&(y+=C-Z),V.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=y,y+=J.storage}}}const T=y%C;return T>0&&(y+=C-T),m.__size=y,m.__cache={},this}function _(m){const x={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(x.boundary=4,x.storage=4):m.isVector2?(x.boundary=8,x.storage=8):m.isVector3||m.isColor?(x.boundary=16,x.storage=12):m.isVector4?(x.boundary=16,x.storage=16):m.isMatrix3?(x.boundary=48,x.storage=48):m.isMatrix4?(x.boundary=64,x.storage=64):m.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",m),x}function g(m){const x=m.target;x.removeEventListener("dispose",g);const y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function h(){for(const m in r)n.deleteBuffer(r[m]);o=[],r={},s={}}return{bind:l,update:c,dispose:h}}class bT{constructor(e={}){const{canvas:t=pM(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const v=new Uint32Array(4),_=new Int32Array(4);let g=null,h=null;const m=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=An,this.toneMapping=wr,this.toneMappingExposure=1;const y=this;let C=!1,T=0,A=0,R=null,E=-1,M=null;const P=new ct,V=new ct;let B=null;const $=new Oe(0);let Q=0,j=t.width,J=t.height,D=1,X=null,Z=null;const ae=new ct(0,0,j,J),Se=new ct(0,0,j,J);let Qe=!1;const W=new qd;let ne=!1,me=!1;const oe=new ut,Ce=new ut,De=new I,He=new ct,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $e=!1;function Pt(){return R===null?D:1}let k=i;function Un(w,U){return t.getContext(w,U)}try{const w={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Bd}`),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",he,!1),k===null){const U="webgl2";if(k=Un(U,w),k===null)throw Un(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Xe,je,Ae,pt,Te,b,S,z,q,ee,Y,Ee,ue,ge,qe,ie,ve,be,Re,_e,Ye,Fe,ht,N;function ce(){Xe=new Dw(k),Xe.init(),Fe=new vT(k,Xe),je=new Aw(k,Xe,e,Fe),Ae=new pT(k,Xe),je.reverseDepthBuffer&&d&&Ae.buffers.depth.setReversed(!0),pt=new Uw(k),Te=new J2,b=new gT(k,Xe,Ae,Te,je,Fe,pt),S=new Cw(y),z=new Lw(y),q=new VM(k),ht=new ww(k,q),ee=new Iw(k,q,pt,ht),Y=new kw(k,ee,q,pt),Re=new Fw(k,je,b),ie=new bw(Te),Ee=new Q2(y,S,z,Xe,je,ht,ie),ue=new TT(y,Te),ge=new tT,qe=new aT(Xe),be=new Ew(y,S,z,Ae,Y,p,l),ve=new fT(y,Y,je),N=new AT(k,pt,je,Ae),_e=new Tw(k,Xe,pt),Ye=new Nw(k,Xe,pt),pt.programs=Ee.programs,y.capabilities=je,y.extensions=Xe,y.properties=Te,y.renderLists=ge,y.shadowMap=ve,y.state=Ae,y.info=pt}ce();const G=new ET(y,k);this.xr=G,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const w=Xe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Xe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(w){w!==void 0&&(D=w,this.setSize(j,J,!1))},this.getSize=function(w){return w.set(j,J)},this.setSize=function(w,U,O=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=w,J=U,t.width=Math.floor(w*D),t.height=Math.floor(U*D),O===!0&&(t.style.width=w+"px",t.style.height=U+"px"),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(j*D,J*D).floor()},this.setDrawingBufferSize=function(w,U,O){j=w,J=U,D=O,t.width=Math.floor(w*O),t.height=Math.floor(U*O),this.setViewport(0,0,w,U)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(ae)},this.setViewport=function(w,U,O,H){w.isVector4?ae.set(w.x,w.y,w.z,w.w):ae.set(w,U,O,H),Ae.viewport(P.copy(ae).multiplyScalar(D).round())},this.getScissor=function(w){return w.copy(Se)},this.setScissor=function(w,U,O,H){w.isVector4?Se.set(w.x,w.y,w.z,w.w):Se.set(w,U,O,H),Ae.scissor(V.copy(Se).multiplyScalar(D).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(w){Ae.setScissorTest(Qe=w)},this.setOpaqueSort=function(w){X=w},this.setTransparentSort=function(w){Z=w},this.getClearColor=function(w){return w.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor.apply(be,arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha.apply(be,arguments)},this.clear=function(w=!0,U=!0,O=!0){let H=0;if(w){let F=!1;if(R!==null){const re=R.texture.format;F=re===Yd||re===jd||re===Xd}if(F){const re=R.texture.type,fe=re===Yi||re===us||re===Ca||re===xo||re===Vd||re===Gd,xe=be.getClearColor(),ye=be.getClearAlpha(),Pe=xe.r,Ne=xe.g,Me=xe.b;fe?(v[0]=Pe,v[1]=Ne,v[2]=Me,v[3]=ye,k.clearBufferuiv(k.COLOR,0,v)):(_[0]=Pe,_[1]=Ne,_[2]=Me,_[3]=ye,k.clearBufferiv(k.COLOR,0,_))}else H|=k.COLOR_BUFFER_BIT}U&&(H|=k.DEPTH_BUFFER_BIT),O&&(H|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",he,!1),ge.dispose(),qe.dispose(),Te.dispose(),S.dispose(),z.dispose(),Y.dispose(),ht.dispose(),N.dispose(),Ee.dispose(),G.dispose(),G.removeEventListener("sessionstart",op),G.removeEventListener("sessionend",ap),Dr.stop()};function K(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const w=pt.autoReset,U=ve.enabled,O=ve.autoUpdate,H=ve.needsUpdate,F=ve.type;ce(),pt.autoReset=w,ve.enabled=U,ve.autoUpdate=O,ve.needsUpdate=H,ve.type=F}function he(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ie(w){const U=w.target;U.removeEventListener("dispose",Ie),Tt(U)}function Tt(w){$t(w),Te.remove(w)}function $t(w){const U=Te.get(w).programs;U!==void 0&&(U.forEach(function(O){Ee.releaseProgram(O)}),w.isShaderMaterial&&Ee.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,O,H,F,re){U===null&&(U=Mt);const fe=F.isMesh&&F.matrixWorld.determinant()<0,xe=K_(w,U,O,H,F);Ae.setMaterial(H,fe);let ye=O.index,Pe=1;if(H.wireframe===!0){if(ye=ee.getWireframeAttribute(O),ye===void 0)return;Pe=2}const Ne=O.drawRange,Me=O.attributes.position;let Je=Ne.start*Pe,ft=(Ne.start+Ne.count)*Pe;re!==null&&(Je=Math.max(Je,re.start*Pe),ft=Math.min(ft,(re.start+re.count)*Pe)),ye!==null?(Je=Math.max(Je,0),ft=Math.min(ft,ye.count)):Me!=null&&(Je=Math.max(Je,0),ft=Math.min(ft,Me.count));const mt=ft-Je;if(mt<0||mt===1/0)return;ht.setup(F,H,xe,O,ye);let fn,it=_e;if(ye!==null&&(fn=q.get(ye),it=Ye,it.setIndex(fn)),F.isMesh)H.wireframe===!0?(Ae.setLineWidth(H.wireframeLinewidth*Pt()),it.setMode(k.LINES)):it.setMode(k.TRIANGLES);else if(F.isLine){let we=H.linewidth;we===void 0&&(we=1),Ae.setLineWidth(we*Pt()),F.isLineSegments?it.setMode(k.LINES):F.isLineLoop?it.setMode(k.LINE_LOOP):it.setMode(k.LINE_STRIP)}else F.isPoints?it.setMode(k.POINTS):F.isSprite&&it.setMode(k.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)it.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Xe.get("WEBGL_multi_draw"))it.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const we=F._multiDrawStarts,bi=F._multiDrawCounts,rt=F._multiDrawCount,Kn=ye?q.get(ye).bytesPerElement:1,vs=Te.get(H).currentProgram.getUniforms();for(let Mn=0;Mn<rt;Mn++)vs.setValue(k,"_gl_DrawID",Mn),it.render(we[Mn]/Kn,bi[Mn])}else if(F.isInstancedMesh)it.renderInstances(Je,mt,F.count);else if(O.isInstancedBufferGeometry){const we=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,bi=Math.min(O.instanceCount,we);it.renderInstances(Je,mt,bi)}else it.render(Je,mt)};function ot(w,U,O){w.transparent===!0&&w.side===Vn&&w.forceSinglePass===!1?(w.side=cn,w.needsUpdate=!0,Va(w,U,O),w.side=br,w.needsUpdate=!0,Va(w,U,O),w.side=Vn):Va(w,U,O)}this.compile=function(w,U,O=null){O===null&&(O=w),h=qe.get(O),h.init(U),x.push(h),O.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(h.pushLight(F),F.castShadow&&h.pushShadow(F))}),w!==O&&w.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(h.pushLight(F),F.castShadow&&h.pushShadow(F))}),h.setupLights();const H=new Set;return w.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const re=F.material;if(re)if(Array.isArray(re))for(let fe=0;fe<re.length;fe++){const xe=re[fe];ot(xe,O,F),H.add(xe)}else ot(re,O,F),H.add(re)}),x.pop(),h=null,H},this.compileAsync=function(w,U,O=null){const H=this.compile(w,U,O);return new Promise(F=>{function re(){if(H.forEach(function(fe){Te.get(fe).currentProgram.isReady()&&H.delete(fe)}),H.size===0){F(w);return}setTimeout(re,10)}Xe.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let qn=null;function Ai(w){qn&&qn(w)}function op(){Dr.stop()}function ap(){Dr.start()}const Dr=new A_;Dr.setAnimationLoop(Ai),typeof self<"u"&&Dr.setContext(self),this.setAnimationLoop=function(w){qn=w,G.setAnimationLoop(w),w===null?Dr.stop():Dr.start()},G.addEventListener("sessionstart",op),G.addEventListener("sessionend",ap),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(U),U=G.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,U,R),h=qe.get(w,x.length),h.init(U),x.push(h),Ce.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),W.setFromProjectionMatrix(Ce),me=this.localClippingEnabled,ne=ie.init(this.clippingPlanes,me),g=ge.get(w,m.length),g.init(),m.push(g),G.enabled===!0&&G.isPresenting===!0){const re=y.xr.getDepthSensingMesh();re!==null&&Qc(re,U,-1/0,y.sortObjects)}Qc(w,U,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(X,Z),$e=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,$e&&be.addToRenderList(g,w),this.info.render.frame++,ne===!0&&ie.beginShadows();const O=h.state.shadowsArray;ve.render(O,w,U),ne===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=g.opaque,F=g.transmissive;if(h.setupLights(),U.isArrayCamera){const re=U.cameras;if(F.length>0)for(let fe=0,xe=re.length;fe<xe;fe++){const ye=re[fe];cp(H,F,w,ye)}$e&&be.render(w);for(let fe=0,xe=re.length;fe<xe;fe++){const ye=re[fe];lp(g,w,ye,ye.viewport)}}else F.length>0&&cp(H,F,w,U),$e&&be.render(w),lp(g,w,U);R!==null&&(b.updateMultisampleRenderTarget(R),b.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(y,w,U),ht.resetDefaultState(),E=-1,M=null,x.pop(),x.length>0?(h=x[x.length-1],ne===!0&&ie.setGlobalState(y.clippingPlanes,h.state.camera)):h=null,m.pop(),m.length>0?g=m[m.length-1]:g=null};function Qc(w,U,O,H){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)O=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)h.pushLight(w),w.castShadow&&h.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||W.intersectsSprite(w)){H&&He.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ce);const fe=Y.update(w),xe=w.material;xe.visible&&g.push(w,fe,xe,O,He.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||W.intersectsObject(w))){const fe=Y.update(w),xe=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),He.copy(w.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),He.copy(fe.boundingSphere.center)),He.applyMatrix4(w.matrixWorld).applyMatrix4(Ce)),Array.isArray(xe)){const ye=fe.groups;for(let Pe=0,Ne=ye.length;Pe<Ne;Pe++){const Me=ye[Pe],Je=xe[Me.materialIndex];Je&&Je.visible&&g.push(w,fe,Je,O,He.z,Me)}}else xe.visible&&g.push(w,fe,xe,O,He.z,null)}}const re=w.children;for(let fe=0,xe=re.length;fe<xe;fe++)Qc(re[fe],U,O,H)}function lp(w,U,O,H){const F=w.opaque,re=w.transmissive,fe=w.transparent;h.setupLightsView(O),ne===!0&&ie.setGlobalState(y.clippingPlanes,O),H&&Ae.viewport(P.copy(H)),F.length>0&&Ha(F,U,O),re.length>0&&Ha(re,U,O),fe.length>0&&Ha(fe,U,O),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function cp(w,U,O,H){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[H.id]===void 0&&(h.state.transmissionRenderTarget[H.id]=new hs(1,1,{generateMipmaps:!0,type:Xe.has("EXT_color_buffer_half_float")||Xe.has("EXT_color_buffer_float")?Fa:Yi,minFilter:ts,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace}));const re=h.state.transmissionRenderTarget[H.id],fe=H.viewport||P;re.setSize(fe.z,fe.w);const xe=y.getRenderTarget();y.setRenderTarget(re),y.getClearColor($),Q=y.getClearAlpha(),Q<1&&y.setClearColor(16777215,.5),y.clear(),$e&&be.render(O);const ye=y.toneMapping;y.toneMapping=wr;const Pe=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),h.setupLightsView(H),ne===!0&&ie.setGlobalState(y.clippingPlanes,H),Ha(w,O,H),b.updateMultisampleRenderTarget(re),b.updateRenderTargetMipmap(re),Xe.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let Me=0,Je=U.length;Me<Je;Me++){const ft=U[Me],mt=ft.object,fn=ft.geometry,it=ft.material,we=ft.group;if(it.side===Vn&&mt.layers.test(H.layers)){const bi=it.side;it.side=cn,it.needsUpdate=!0,up(mt,O,H,fn,it,we),it.side=bi,it.needsUpdate=!0,Ne=!0}}Ne===!0&&(b.updateMultisampleRenderTarget(re),b.updateRenderTargetMipmap(re))}y.setRenderTarget(xe),y.setClearColor($,Q),Pe!==void 0&&(H.viewport=Pe),y.toneMapping=ye}function Ha(w,U,O){const H=U.isScene===!0?U.overrideMaterial:null;for(let F=0,re=w.length;F<re;F++){const fe=w[F],xe=fe.object,ye=fe.geometry,Pe=H===null?fe.material:H,Ne=fe.group;xe.layers.test(O.layers)&&up(xe,U,O,ye,Pe,Ne)}}function up(w,U,O,H,F,re){w.onBeforeRender(y,U,O,H,F,re),w.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),F.onBeforeRender(y,U,O,H,w,re),F.transparent===!0&&F.side===Vn&&F.forceSinglePass===!1?(F.side=cn,F.needsUpdate=!0,y.renderBufferDirect(O,U,H,F,w,re),F.side=br,F.needsUpdate=!0,y.renderBufferDirect(O,U,H,F,w,re),F.side=Vn):y.renderBufferDirect(O,U,H,F,w,re),w.onAfterRender(y,U,O,H,F,re)}function Va(w,U,O){U.isScene!==!0&&(U=Mt);const H=Te.get(w),F=h.state.lights,re=h.state.shadowsArray,fe=F.state.version,xe=Ee.getParameters(w,F.state,re,U,O),ye=Ee.getProgramCacheKey(xe);let Pe=H.programs;H.environment=w.isMeshStandardMaterial?U.environment:null,H.fog=U.fog,H.envMap=(w.isMeshStandardMaterial?z:S).get(w.envMap||H.environment),H.envMapRotation=H.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,Pe===void 0&&(w.addEventListener("dispose",Ie),Pe=new Map,H.programs=Pe);let Ne=Pe.get(ye);if(Ne!==void 0){if(H.currentProgram===Ne&&H.lightsStateVersion===fe)return fp(w,xe),Ne}else xe.uniforms=Ee.getUniforms(w),w.onBeforeCompile(xe,y),Ne=Ee.acquireProgram(xe,ye),Pe.set(ye,Ne),H.uniforms=xe.uniforms;const Me=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Me.clippingPlanes=ie.uniform),fp(w,xe),H.needsLights=Q_(w),H.lightsStateVersion=fe,H.needsLights&&(Me.ambientLightColor.value=F.state.ambient,Me.lightProbe.value=F.state.probe,Me.directionalLights.value=F.state.directional,Me.directionalLightShadows.value=F.state.directionalShadow,Me.spotLights.value=F.state.spot,Me.spotLightShadows.value=F.state.spotShadow,Me.rectAreaLights.value=F.state.rectArea,Me.ltc_1.value=F.state.rectAreaLTC1,Me.ltc_2.value=F.state.rectAreaLTC2,Me.pointLights.value=F.state.point,Me.pointLightShadows.value=F.state.pointShadow,Me.hemisphereLights.value=F.state.hemi,Me.directionalShadowMap.value=F.state.directionalShadowMap,Me.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Me.spotShadowMap.value=F.state.spotShadowMap,Me.spotLightMatrix.value=F.state.spotLightMatrix,Me.spotLightMap.value=F.state.spotLightMap,Me.pointShadowMap.value=F.state.pointShadowMap,Me.pointShadowMatrix.value=F.state.pointShadowMatrix),H.currentProgram=Ne,H.uniformsList=null,Ne}function hp(w){if(w.uniformsList===null){const U=w.currentProgram.getUniforms();w.uniformsList=Jl.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function fp(w,U){const O=Te.get(w);O.outputColorSpace=U.outputColorSpace,O.batching=U.batching,O.batchingColor=U.batchingColor,O.instancing=U.instancing,O.instancingColor=U.instancingColor,O.instancingMorph=U.instancingMorph,O.skinning=U.skinning,O.morphTargets=U.morphTargets,O.morphNormals=U.morphNormals,O.morphColors=U.morphColors,O.morphTargetsCount=U.morphTargetsCount,O.numClippingPlanes=U.numClippingPlanes,O.numIntersection=U.numClipIntersection,O.vertexAlphas=U.vertexAlphas,O.vertexTangents=U.vertexTangents,O.toneMapping=U.toneMapping}function K_(w,U,O,H,F){U.isScene!==!0&&(U=Mt),b.resetTextureUnits();const re=U.fog,fe=H.isMeshStandardMaterial?U.environment:null,xe=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:To,ye=(H.isMeshStandardMaterial?z:S).get(H.envMap||fe),Pe=H.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Ne=!!O.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Me=!!O.morphAttributes.position,Je=!!O.morphAttributes.normal,ft=!!O.morphAttributes.color;let mt=wr;H.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(mt=y.toneMapping);const fn=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,it=fn!==void 0?fn.length:0,we=Te.get(H),bi=h.state.lights;if(ne===!0&&(me===!0||w!==M)){const Fn=w===M&&H.id===E;ie.setState(H,w,Fn)}let rt=!1;H.version===we.__version?(we.needsLights&&we.lightsStateVersion!==bi.state.version||we.outputColorSpace!==xe||F.isBatchedMesh&&we.batching===!1||!F.isBatchedMesh&&we.batching===!0||F.isBatchedMesh&&we.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&we.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&we.instancing===!1||!F.isInstancedMesh&&we.instancing===!0||F.isSkinnedMesh&&we.skinning===!1||!F.isSkinnedMesh&&we.skinning===!0||F.isInstancedMesh&&we.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&we.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&we.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&we.instancingMorph===!1&&F.morphTexture!==null||we.envMap!==ye||H.fog===!0&&we.fog!==re||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==ie.numPlanes||we.numIntersection!==ie.numIntersection)||we.vertexAlphas!==Pe||we.vertexTangents!==Ne||we.morphTargets!==Me||we.morphNormals!==Je||we.morphColors!==ft||we.toneMapping!==mt||we.morphTargetsCount!==it)&&(rt=!0):(rt=!0,we.__version=H.version);let Kn=we.currentProgram;rt===!0&&(Kn=Va(H,U,F));let vs=!1,Mn=!1,Ro=!1;const gt=Kn.getUniforms(),di=we.uniforms;if(Ae.useProgram(Kn.program)&&(vs=!0,Mn=!0,Ro=!0),H.id!==E&&(E=H.id,Mn=!0),vs||M!==w){Ae.buffers.depth.getReversed()?(oe.copy(w.projectionMatrix),gM(oe),vM(oe),gt.setValue(k,"projectionMatrix",oe)):gt.setValue(k,"projectionMatrix",w.projectionMatrix),gt.setValue(k,"viewMatrix",w.matrixWorldInverse);const Zi=gt.map.cameraPosition;Zi!==void 0&&Zi.setValue(k,De.setFromMatrixPosition(w.matrixWorld)),je.logarithmicDepthBuffer&&gt.setValue(k,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&gt.setValue(k,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,Mn=!0,Ro=!0)}if(F.isSkinnedMesh){gt.setOptional(k,F,"bindMatrix"),gt.setOptional(k,F,"bindMatrixInverse");const Fn=F.skeleton;Fn&&(Fn.boneTexture===null&&Fn.computeBoneTexture(),gt.setValue(k,"boneTexture",Fn.boneTexture,b))}F.isBatchedMesh&&(gt.setOptional(k,F,"batchingTexture"),gt.setValue(k,"batchingTexture",F._matricesTexture,b),gt.setOptional(k,F,"batchingIdTexture"),gt.setValue(k,"batchingIdTexture",F._indirectTexture,b),gt.setOptional(k,F,"batchingColorTexture"),F._colorsTexture!==null&&gt.setValue(k,"batchingColorTexture",F._colorsTexture,b));const Po=O.morphAttributes;if((Po.position!==void 0||Po.normal!==void 0||Po.color!==void 0)&&Re.update(F,O,Kn),(Mn||we.receiveShadow!==F.receiveShadow)&&(we.receiveShadow=F.receiveShadow,gt.setValue(k,"receiveShadow",F.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(di.envMap.value=ye,di.flipEnvMap.value=ye.isCubeTexture&&ye.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&U.environment!==null&&(di.envMapIntensity.value=U.environmentIntensity),Mn&&(gt.setValue(k,"toneMappingExposure",y.toneMappingExposure),we.needsLights&&Z_(di,Ro),re&&H.fog===!0&&ue.refreshFogUniforms(di,re),ue.refreshMaterialUniforms(di,H,D,J,h.state.transmissionRenderTarget[w.id]),Jl.upload(k,hp(we),di,b)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Jl.upload(k,hp(we),di,b),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&gt.setValue(k,"center",F.center),gt.setValue(k,"modelViewMatrix",F.modelViewMatrix),gt.setValue(k,"normalMatrix",F.normalMatrix),gt.setValue(k,"modelMatrix",F.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const Fn=H.uniformsGroups;for(let Zi=0,Qi=Fn.length;Zi<Qi;Zi++){const dp=Fn[Zi];N.update(dp,Kn),N.bind(dp,Kn)}}return Kn}function Z_(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function Q_(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,U,O){Te.get(w.texture).__webglTexture=U,Te.get(w.depthTexture).__webglTexture=O;const H=Te.get(w);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=O===void 0,H.__autoAllocateDepthBuffer||Xe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,U){const O=Te.get(w);O.__webglFramebuffer=U,O.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,O=0){R=w,T=U,A=O;let H=!0,F=null,re=!1,fe=!1;if(w){const ye=Te.get(w);if(ye.__useDefaultFramebuffer!==void 0)Ae.bindFramebuffer(k.FRAMEBUFFER,null),H=!1;else if(ye.__webglFramebuffer===void 0)b.setupRenderTarget(w);else if(ye.__hasExternalTextures)b.rebindTextures(w,Te.get(w.texture).__webglTexture,Te.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Me=w.depthTexture;if(ye.__boundDepthTexture!==Me){if(Me!==null&&Te.has(Me)&&(w.width!==Me.image.width||w.height!==Me.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(w)}}const Pe=w.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(fe=!0);const Ne=Te.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ne[U])?F=Ne[U][O]:F=Ne[U],re=!0):w.samples>0&&b.useMultisampledRTT(w)===!1?F=Te.get(w).__webglMultisampledFramebuffer:Array.isArray(Ne)?F=Ne[O]:F=Ne,P.copy(w.viewport),V.copy(w.scissor),B=w.scissorTest}else P.copy(ae).multiplyScalar(D).floor(),V.copy(Se).multiplyScalar(D).floor(),B=Qe;if(Ae.bindFramebuffer(k.FRAMEBUFFER,F)&&H&&Ae.drawBuffers(w,F),Ae.viewport(P),Ae.scissor(V),Ae.setScissorTest(B),re){const ye=Te.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+U,ye.__webglTexture,O)}else if(fe){const ye=Te.get(w.texture),Pe=U||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,ye.__webglTexture,O||0,Pe)}E=-1},this.readRenderTargetPixels=function(w,U,O,H,F,re,fe){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=Te.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&fe!==void 0&&(xe=xe[fe]),xe){Ae.bindFramebuffer(k.FRAMEBUFFER,xe);try{const ye=w.texture,Pe=ye.format,Ne=ye.type;if(!je.textureFormatReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!je.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-H&&O>=0&&O<=w.height-F&&k.readPixels(U,O,H,F,Fe.convert(Pe),Fe.convert(Ne),re)}finally{const ye=R!==null?Te.get(R).__webglFramebuffer:null;Ae.bindFramebuffer(k.FRAMEBUFFER,ye)}}},this.readRenderTargetPixelsAsync=async function(w,U,O,H,F,re,fe){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=Te.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&fe!==void 0&&(xe=xe[fe]),xe){const ye=w.texture,Pe=ye.format,Ne=ye.type;if(!je.textureFormatReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!je.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=w.width-H&&O>=0&&O<=w.height-F){Ae.bindFramebuffer(k.FRAMEBUFFER,xe);const Me=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Me),k.bufferData(k.PIXEL_PACK_BUFFER,re.byteLength,k.STREAM_READ),k.readPixels(U,O,H,F,Fe.convert(Pe),Fe.convert(Ne),0);const Je=R!==null?Te.get(R).__webglFramebuffer:null;Ae.bindFramebuffer(k.FRAMEBUFFER,Je);const ft=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await mM(k,ft,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Me),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,re),k.deleteBuffer(Me),k.deleteSync(ft),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,U=null,O=0){w.isTexture!==!0&&(Jo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,w=arguments[1]);const H=Math.pow(2,-O),F=Math.floor(w.image.width*H),re=Math.floor(w.image.height*H),fe=U!==null?U.x:0,xe=U!==null?U.y:0;b.setTexture2D(w,0),k.copyTexSubImage2D(k.TEXTURE_2D,O,0,0,fe,xe,F,re),Ae.unbindTexture()},this.copyTextureToTexture=function(w,U,O=null,H=null,F=0){w.isTexture!==!0&&(Jo("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,w=arguments[1],U=arguments[2],F=arguments[3]||0,O=null);let re,fe,xe,ye,Pe,Ne,Me,Je,ft;const mt=w.isCompressedTexture?w.mipmaps[F]:w.image;O!==null?(re=O.max.x-O.min.x,fe=O.max.y-O.min.y,xe=O.isBox3?O.max.z-O.min.z:1,ye=O.min.x,Pe=O.min.y,Ne=O.isBox3?O.min.z:0):(re=mt.width,fe=mt.height,xe=mt.depth||1,ye=0,Pe=0,Ne=0),H!==null?(Me=H.x,Je=H.y,ft=H.z):(Me=0,Je=0,ft=0);const fn=Fe.convert(U.format),it=Fe.convert(U.type);let we;U.isData3DTexture?(b.setTexture3D(U,0),we=k.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(b.setTexture2DArray(U,0),we=k.TEXTURE_2D_ARRAY):(b.setTexture2D(U,0),we=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,U.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,U.unpackAlignment);const bi=k.getParameter(k.UNPACK_ROW_LENGTH),rt=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Kn=k.getParameter(k.UNPACK_SKIP_PIXELS),vs=k.getParameter(k.UNPACK_SKIP_ROWS),Mn=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,mt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,mt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,ye),k.pixelStorei(k.UNPACK_SKIP_ROWS,Pe),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ne);const Ro=w.isDataArrayTexture||w.isData3DTexture,gt=U.isDataArrayTexture||U.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){const di=Te.get(w),Po=Te.get(U),Fn=Te.get(di.__renderTarget),Zi=Te.get(Po.__renderTarget);Ae.bindFramebuffer(k.READ_FRAMEBUFFER,Fn.__webglFramebuffer),Ae.bindFramebuffer(k.DRAW_FRAMEBUFFER,Zi.__webglFramebuffer);for(let Qi=0;Qi<xe;Qi++)Ro&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Te.get(w).__webglTexture,F,Ne+Qi),w.isDepthTexture?(gt&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Te.get(U).__webglTexture,F,ft+Qi),k.blitFramebuffer(ye,Pe,re,fe,Me,Je,re,fe,k.DEPTH_BUFFER_BIT,k.NEAREST)):gt?k.copyTexSubImage3D(we,F,Me,Je,ft+Qi,ye,Pe,re,fe):k.copyTexSubImage2D(we,F,Me,Je,ft+Qi,ye,Pe,re,fe);Ae.bindFramebuffer(k.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else gt?w.isDataTexture||w.isData3DTexture?k.texSubImage3D(we,F,Me,Je,ft,re,fe,xe,fn,it,mt.data):U.isCompressedArrayTexture?k.compressedTexSubImage3D(we,F,Me,Je,ft,re,fe,xe,fn,mt.data):k.texSubImage3D(we,F,Me,Je,ft,re,fe,xe,fn,it,mt):w.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,F,Me,Je,re,fe,fn,it,mt.data):w.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,F,Me,Je,mt.width,mt.height,fn,mt.data):k.texSubImage2D(k.TEXTURE_2D,F,Me,Je,re,fe,fn,it,mt);k.pixelStorei(k.UNPACK_ROW_LENGTH,bi),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,rt),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Kn),k.pixelStorei(k.UNPACK_SKIP_ROWS,vs),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Mn),F===0&&U.generateMipmaps&&k.generateMipmap(we),Ae.unbindTexture()},this.copyTextureToTexture3D=function(w,U,O=null,H=null,F=0){return w.isTexture!==!0&&(Jo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),O=arguments[0]||null,H=arguments[1]||null,w=arguments[2],U=arguments[3],F=arguments[4]||0),Jo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,U,O,H,F)},this.initRenderTarget=function(w){Te.get(w).__webglFramebuffer===void 0&&b.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?b.setTextureCube(w,0):w.isData3DTexture?b.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?b.setTexture2DArray(w,0):b.setTexture2D(w,0),Ae.unbindTexture()},this.resetState=function(){T=0,A=0,R=null,Ae.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}}class Zd{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Oe(e),this.near=t,this.far=i}clone(){return new Zd(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class I_ extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class CT extends tn{constructor(e=null,t=1,i=1,r,s,o,a,l,c=Ln,u=Ln,f,d){super(null,o,a,l,c,u,r,s,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class y0 extends ui{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Is=new ut,M0=new ut,bl=[],S0=new ms,RT=new ut,Wo=new It,Xo=new Oa;class E0 extends It{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new y0(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,RT)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ms),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Is),S0.copy(e.boundingBox).applyMatrix4(Is),this.boundingBox.union(S0)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Oa),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Is),Xo.copy(e.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(Xo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Wo.geometry=this.geometry,Wo.material=this.material,Wo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xo.copy(this.boundingSphere),Xo.applyMatrix4(i),e.ray.intersectsSphere(Xo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Is),M0.multiplyMatrices(i,Is),Wo.matrixWorld=M0,Wo.raycast(e,bl);for(let o=0,a=bl.length;o<a;o++){const l=bl[o];l.instanceId=s,l.object=this,t.push(l)}bl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new y0(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new CT(new Float32Array(r*this.count),r,this.count,Wd,Si));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class PT extends tn{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Qd extends $n{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),c(i),u(),this.setAttribute("position",new Ft(s,3)),this.setAttribute("normal",new Ft(s.slice(),3)),this.setAttribute("uv",new Ft(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(m){const x=new I,y=new I,C=new I;for(let T=0;T<t.length;T+=3)p(t[T+0],x),p(t[T+1],y),p(t[T+2],C),l(x,y,C,m)}function l(m,x,y,C){const T=C+1,A=[];for(let R=0;R<=T;R++){A[R]=[];const E=m.clone().lerp(y,R/T),M=x.clone().lerp(y,R/T),P=T-R;for(let V=0;V<=P;V++)V===0&&R===T?A[R][V]=E:A[R][V]=E.clone().lerp(M,V/P)}for(let R=0;R<T;R++)for(let E=0;E<2*(T-R)-1;E++){const M=Math.floor(E/2);E%2===0?(d(A[R][M+1]),d(A[R+1][M]),d(A[R][M])):(d(A[R][M+1]),d(A[R+1][M+1]),d(A[R+1][M]))}}function c(m){const x=new I;for(let y=0;y<s.length;y+=3)x.x=s[y+0],x.y=s[y+1],x.z=s[y+2],x.normalize().multiplyScalar(m),s[y+0]=x.x,s[y+1]=x.y,s[y+2]=x.z}function u(){const m=new I;for(let x=0;x<s.length;x+=3){m.x=s[x+0],m.y=s[x+1],m.z=s[x+2];const y=g(m)/2/Math.PI+.5,C=h(m)/Math.PI+.5;o.push(y,1-C)}v(),f()}function f(){for(let m=0;m<o.length;m+=6){const x=o[m+0],y=o[m+2],C=o[m+4],T=Math.max(x,y,C),A=Math.min(x,y,C);T>.9&&A<.1&&(x<.2&&(o[m+0]+=1),y<.2&&(o[m+2]+=1),C<.2&&(o[m+4]+=1))}}function d(m){s.push(m.x,m.y,m.z)}function p(m,x){const y=m*3;x.x=e[y+0],x.y=e[y+1],x.z=e[y+2]}function v(){const m=new I,x=new I,y=new I,C=new I,T=new We,A=new We,R=new We;for(let E=0,M=0;E<s.length;E+=9,M+=6){m.set(s[E+0],s[E+1],s[E+2]),x.set(s[E+3],s[E+4],s[E+5]),y.set(s[E+6],s[E+7],s[E+8]),T.set(o[M+0],o[M+1]),A.set(o[M+2],o[M+3]),R.set(o[M+4],o[M+5]),C.copy(m).add(x).add(y).divideScalar(3);const P=g(C);_(T,M+0,m,P),_(A,M+2,x,P),_(R,M+4,y,P)}}function _(m,x,y,C){C<0&&m.x===1&&(o[x]=m.x-1),y.x===0&&y.z===0&&(o[x]=C/2/Math.PI+.5)}function g(m){return Math.atan2(m.z,-m.x)}function h(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qd(e.vertices,e.indices,e.radius,e.details)}}class Jd extends Qd{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Jd(e.radius,e.detail)}}class ep extends $n{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],f=new I,d=new I,p=[],v=[],_=[],g=[];for(let h=0;h<=i;h++){const m=[],x=h/i;let y=0;h===0&&o===0?y=.5/t:h===i&&l===Math.PI&&(y=-.5/t);for(let C=0;C<=t;C++){const T=C/t;f.x=-e*Math.cos(r+T*s)*Math.sin(o+x*a),f.y=e*Math.cos(o+x*a),f.z=e*Math.sin(r+T*s)*Math.sin(o+x*a),v.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),g.push(T+y,1-x),m.push(c++)}u.push(m)}for(let h=0;h<i;h++)for(let m=0;m<t;m++){const x=u[h][m+1],y=u[h][m],C=u[h+1][m],T=u[h+1][m+1];(h!==0||o>0)&&p.push(x,y,T),(h!==i-1||l<Math.PI)&&p.push(y,C,T)}this.setIndex(p),this.setAttribute("position",new Ft(v,3)),this.setAttribute("normal",new Ft(_,3)),this.setAttribute("uv",new Ft(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ep(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class LT extends bo{static get type(){return"MeshPhongMaterial"}constructor(e){super(),this.isMeshPhongMaterial=!0,this.color=new Oe(16777215),this.specular=new Oe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$d,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=jc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ba extends bo{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$d,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=jc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class tp extends Wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class N_ extends tp{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const th=new ut,w0=new I,T0=new I;class U_{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new We(512,512),this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qd,this._frameExtents=new We(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;w0.setFromMatrixPosition(e.matrixWorld),t.position.copy(w0),T0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(T0),t.updateMatrixWorld(),th.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(th),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(th)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const A0=new ut,jo=new I,nh=new I;class DT extends U_{constructor(){super(new gn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new We(4,2),this._viewportCount=6,this._viewports=[new ct(2,1,1,1),new ct(0,1,1,1),new ct(3,1,1,1),new ct(1,1,1,1),new ct(3,0,1,1),new ct(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),jo.setFromMatrixPosition(e.matrixWorld),i.position.copy(jo),nh.copy(i.position),nh.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(nh),i.updateMatrixWorld(),r.makeTranslation(-jo.x,-jo.y,-jo.z),A0.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(A0)}}class F_ extends tp{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new DT}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class IT extends U_{constructor(){super(new b_(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class k_ extends tp{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.shadow=new IT}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bd);function gs(n,e,t=!0){const i=document.createElement("canvas");i.width=i.height=n,e(i.getContext("2d"),n);const r=new PT(i);return r.colorSpace=An,t&&(r.wrapS=r.wrapT=bc),r.anisotropy=8,r}function np(n,e,t,i){for(let r=0;r<t;r++){const s=nt(r,3.1)>.5?255:30,o=.5+nt(r,9)*2;n.fillStyle=`rgba(${s},${s},${s},${i*nt(r,5)})`,n.fillRect(nt(r,1)*e,nt(r,2)*e,o,o)}}const NT=()=>gs(512,(n,e)=>{n.fillStyle="#f1ece2",n.fillRect(0,0,e,e);for(let t=0;t<90;t++){const i=nt(t,11)*e,r=nt(t,12)*e,s=20+nt(t,13)*70;for(const o of[-e,0,e])for(const a of[-e,0,e]){const l=n.createRadialGradient(i+o,r+a,0,i+o,r+a,s),c=nt(t,14)>.5?"255,255,255":"176,156,140";l.addColorStop(0,`rgba(${c},0.16)`),l.addColorStop(1,`rgba(${c},0)`),n.fillStyle=l,n.fillRect(i+o-s,r+a-s,s*2,s*2)}}n.strokeStyle="rgba(120,100,90,0.25)";for(let t=0;t<9;t++){let i=nt(t,21)*e,r=nt(t,22)*e;n.beginPath(),n.moveTo(i,r);for(let s=0;s<7;s++)i+=(nt(t,s+30)-.5)*40,r+=nt(t,s+40)*22,n.lineTo(i,r);n.stroke()}np(n,e,5e3,.14)}),UT=()=>gs(512,(n,e)=>{n.fillStyle="#9c93a0",n.fillRect(0,0,e,e);const t=e/8;for(let i=-1;i<9;i++)for(let r=-1;r<9;r++){const s=((r-i)%4+4)%4;if(s!==0&&s!==3)continue;const o=s===0,a=(r%8+8)%8,l=(i%8+8)%8,c=196+nt(a+1,l+5)*34;n.fillStyle=`rgb(${c},${c-5},${c-2})`,o?n.fillRect(r*t+1.5,i*t+1.5,t*2-3,t-3):n.fillRect(r*t+1.5,i*t+1.5,t-3,t*2-3)}np(n,e,7e3,.2)}),FT=()=>gs(256,(n,e)=>{n.fillStyle="#ffffff",n.fillRect(0,0,e,e);const t=4,i=e/t;for(let r=0;r<t;r++)for(let s=0;s<t;s++){n.save(),n.translate((s+.5)*i,(r+.5)*i),n.fillStyle=(s+r)%2?"#c4cfd6":"#dfe6ea",n.fillRect(-i/2+1,-i/2+1,i-2,i-2),n.fillStyle=(s+r)%2?"#ffffff":"#8f9fab";for(const o of[0,Math.PI/4])n.save(),n.rotate(o),n.fillRect(-i*.24,-i*.24,i*.48,i*.48),n.restore();n.fillStyle="#e8b04a",n.beginPath(),n.arc(0,0,i*.1,0,7),n.fill(),n.restore()}n.fillStyle="#6d7b86",n.fillRect(0,0,e,9),n.fillStyle="#e8b04a",n.fillRect(0,9,e,5)}),kT=()=>gs(256,(n,e)=>{n.fillStyle="#cbb898",n.fillRect(0,0,e,e);for(let t=0;t<5;t++){const i=205+nt(t,4)*45;n.fillStyle=`rgb(${i},${i*.9},${i*.76})`,n.fillRect(0,t*(e/5)+2,e,e/5-4),n.strokeStyle="rgba(70,45,25,0.22)";for(let r=0;r<6;r++){n.beginPath();const s=t*(e/5)+6+r*7;n.moveTo(0,s),n.bezierCurveTo(e/3,s+5*nt(t,r),e/1.5,s-5*nt(r,t),e,s),n.stroke()}}n.fillStyle="#a8957a";for(const[t,i,r,s]of[[0,0,e,24],[0,e-24,e,24],[0,0,24,e],[e-24,0,24,e]])n.fillRect(t,i,r,s);n.strokeStyle="#a8957a",n.lineWidth=18,n.beginPath(),n.moveTo(20,e-20),n.lineTo(e-20,20),n.stroke(),n.fillStyle="#e8b04a";for(const t of[12,e/2,e-12])for(const i of[12,e-12])n.beginPath(),n.arc(t,i,5,0,7),n.fill();np(n,e,1500,.2)}),zT=(n,e)=>gs(256,(t,i)=>{t.clearRect(0,0,i,i),t.strokeStyle=t.fillStyle=e,t.lineWidth=13,t.beginPath(),t.arc(i/2,i/2,i*.42,0,7),t.stroke(),t.lineWidth=4,t.beginPath(),t.arc(i/2,i/2,i*.35,0,7),t.stroke(),t.font=`900 ${i*.5}px Georgia, serif`,t.textAlign="center",t.textBaseline="middle",t.fillText(n,i/2,i*.53),t.globalCompositeOperation="destination-out";for(let r=0;r<260;r++)t.globalAlpha=nt(r,7)*.8,t.fillRect(nt(r,1)*i,nt(r,2)*i,2+nt(r,3)*5,2)},!1),OT=()=>gs(128,(n,e)=>{n.translate(e/2,e/2);for(let i=0;i<7;i++){n.rotate(.9);const r=e*(.28+nt(i,2)*.2),s=n.createLinearGradient(0,0,r,0);s.addColorStop(0,"rgba(255,240,190,1)"),s.addColorStop(1,"rgba(255,130,30,0)"),n.fillStyle=s,n.beginPath(),n.moveTo(0,-7),n.lineTo(r,0),n.lineTo(0,7),n.fill()}const t=n.createRadialGradient(0,0,0,0,0,e*.22);t.addColorStop(0,"rgba(255,255,240,1)"),t.addColorStop(1,"rgba(255,170,60,0)"),n.fillStyle=t,n.fillRect(-e/2,-e/2,e,e)},!1),BT=()=>gs(64,(n,e)=>{const t=n.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);t.addColorStop(0,"rgba(20,16,14,0.95)"),t.addColorStop(.3,"rgba(40,32,28,0.8)"),t.addColorStop(.45,"rgba(110,95,85,0.35)"),t.addColorStop(1,"rgba(120,100,90,0)"),n.fillStyle=t,n.fillRect(0,0,e,e)},!1),Cl=500,Rl=160,b0=28;class HT{constructor(e){this.parts=[],this.pCur=0,this.dCur=0,this.tracers=[],this.tCur=0,this.flashes=[],this.fCur=0,this.light=new F_(16757850,0,14,1.6),this.blastT=9,this.o=new Wt,this.c=new Oe,this.shake=0,this.pMesh=new E0(new $i(1,1,1),new Ba,Cl),this.pMesh.frustumCulled=!1,this.o.scale.setScalar(0),this.o.updateMatrix();for(let s=0;s<Cl;s++)this.parts.push({x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0,max:1,size:0,grav:1}),this.pMesh.setMatrixAt(s,this.o.matrix),this.pMesh.setColorAt(s,this.c);this.dMesh=new E0(new fs(.17,.17),new dr({map:BT(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),Rl),this.dMesh.frustumCulled=!1;for(let s=0;s<Rl;s++)this.dMesh.setMatrixAt(s,this.o.matrix);const t=new $i(.016,.016,1),i=new fs(.55,.55),r=OT();for(let s=0;s<b0;s++){const o=new It(t,new dr({color:16769696,transparent:!0,blending:ua,depthWrite:!1}));o.visible=!1,e.add(o),this.tracers.push({m:o,life:0})}for(let s=0;s<10;s++){const o=new It(i,new dr({map:r,transparent:!0,blending:ua,depthWrite:!1,side:Vn}));o.visible=!1,e.add(o),this.flashes.push({m:o,life:0})}this.blast=new It(new Jd(1,3),new dr({color:16752704,transparent:!0,blending:ua,depthWrite:!1,side:Vn})),this.blast.visible=!1,e.add(this.pMesh,this.dMesh,this.light,this.blast)}spawn(e,t,i,r,s,o=1){const a=this.pCur;this.pCur=(a+1)%Cl,Object.assign(this.parts[a],{x:e.x,y:e.y,z:e.z,vx:t.x,vy:t.y,vz:t.z,life:r,max:r,size:i,grav:o}),this.pMesh.setColorAt(a,this.c.setHex(s)),this.pMesh.instanceColor&&(this.pMesh.instanceColor.needsUpdate=!0)}impact(e,t,i=15259844){for(let r=0;r<6;r++)this.spawn(e,{x:t.x*Ge(1,3)+Ge(-1,1),y:t.y*Ge(1,3)+Ge(0,1.8),z:t.z*Ge(1,3)+Ge(-1,1)},Ge(.02,.05),Ge(.25,.55),i);this.o.position.set(e.x+t.x*.006,e.y+t.y*.006,e.z+t.z*.006),this.o.lookAt(e.x+t.x,e.y+t.y,e.z+t.z),this.o.rotateZ(Ge(0,6)),this.o.scale.setScalar(Ge(.7,1.15)),this.o.updateMatrix(),this.dMesh.setMatrixAt(this.dCur,this.o.matrix),this.dMesh.instanceMatrix.needsUpdate=!0,this.dCur=(this.dCur+1)%Rl}hit(e,t,i){for(let r=0;r<(i?12:7);r++)this.spawn(e,{x:Ge(-1.8,1.8),y:Ge(0,2.4),z:Ge(-1.8,1.8)},Ge(.02,.045),Ge(.25,.5),i?16766826:t?13625599:14243903)}tracer(e,t,i=1){const r=this.tracers[this.tCur];this.tCur=(this.tCur+1)%b0;const s=Math.hypot(t.x-e.x,t.y-e.y,t.z-e.z);s<1.5||(r.m.position.set((e.x+t.x)/2,(e.y+t.y)/2,(e.z+t.z)/2),r.m.lookAt(t.x,t.y,t.z),r.m.scale.set(i,i,s),r.m.visible=!0,r.life=.07*i)}muzzle(e,t,i,r){r||(this.light.position.copy(e),this.light.intensity=30);const s=this.flashes[this.fCur];this.fCur=(this.fCur+1)%this.flashes.length,s.m.position.copy(e),s.m.quaternion.copy(t.quaternion),s.m.rotateZ(Ge(0,6)),s.m.scale.setScalar(i*(r?.3:1)),s.m.visible=!0,s.life=.045}explode(e){this.blast.position.set(e.x,e.y+1,e.z),this.blast.visible=!0,this.blastT=0,this.shake=1;for(let t=0;t<220;t++){const i=Ge(0,6.28),r=Ge(2,17),s=Math.random()<.5;this.spawn({x:e.x,y:e.y+.4,z:e.z},{x:Math.cos(i)*r,y:Ge(2,14),z:Math.sin(i)*r},Ge(.07,.34),Ge(.8,2.4),s?16754236:5917252,.7)}}clear(){this.o.scale.setScalar(0),this.o.updateMatrix();for(let e=0;e<Rl;e++)this.dMesh.setMatrixAt(e,this.o.matrix);this.dMesh.instanceMatrix.needsUpdate=!0}update(e){let t=!1;for(let i=0;i<Cl;i++){const r=this.parts[i];r.life<=0||(t=!0,r.life-=e,r.vy-=12*r.grav*e,r.x+=r.vx*e,r.y+=r.vy*e,r.z+=r.vz*e,r.vx*=1-e*1.4,r.vz*=1-e*1.4,this.o.position.set(r.x,r.y,r.z),this.o.rotation.set(r.life*9,r.life*7,0),this.o.scale.setScalar(r.life>0?r.size*Math.min(1,r.life/r.max*2):0),this.o.updateMatrix(),this.pMesh.setMatrixAt(i,this.o.matrix))}t&&(this.pMesh.instanceMatrix.needsUpdate=!0);for(const i of this.tracers)i.m.visible&&(i.life-=e,i.m.material.opacity=Math.max(0,i.life/.07)*.8,i.life<=0&&(i.m.visible=!1));for(const i of this.flashes)i.m.visible&&(i.life-=e,i.life<=0&&(i.m.visible=!1));this.light.intensity*=Math.exp(-e*30),this.shake*=Math.exp(-e*1.7),this.blast.visible&&(this.blastT+=e,this.blast.scale.setScalar(1+15*(1-Math.exp(-this.blastT*5))),this.blast.material.opacity=Math.max(0,.9-this.blastT*1.3),this.light.position.copy(this.blast.position),this.light.intensity=Math.max(0,260*(1-this.blastT*1.5)),this.blastT>.8&&(this.blast.visible=!1))}}const pr={kr7:{id:"kr7",name:"KR-7 热风",role:"重型突击步枪",slot:"primary",damage:38,rpm:600,auto:!0,mag:30,reserve:90,reload:2.5,draw:.7,armorPen:.78,falloff:.97,spread:{base:.0035,move:.05,shot:.0062,max:.055,recover:.09},recoil:{up:.023,side:.013},speed:4.7},vx4:{id:"vx4",name:"VX-4 翠鸟",role:"高射速步枪",slot:"primary",damage:32,rpm:750,auto:!0,mag:30,reserve:90,reload:2.9,draw:.65,armorPen:.7,falloff:.96,spread:{base:.003,move:.045,shot:.0026,max:.024,recover:.1},recoil:{up:.0092,side:.0045},speed:4.9},lr90:{id:"lr90",name:"LR-90 巨碑",role:"栓动狙击枪",slot:"primary",damage:140,rpm:41,auto:!1,mag:5,reserve:25,reload:3.6,draw:1.1,armorPen:.975,falloff:.99,spread:{base:.055,move:.09,shot:.02,max:.05,recover:.05},recoil:{up:.06,side:.01},speed:4.3,scope:{fov:17,base:4e-4}},wren:{id:"wren",name:"P9 鹪鹩",role:"攻方默认手枪",slot:"secondary",damage:22,rpm:400,auto:!1,mag:20,reserve:80,reload:2.1,draw:.45,armorPen:.5,falloff:.88,spread:{base:.007,move:.018,shot:.007,max:.045,recover:.11},recoil:{up:.008,side:.004},speed:5.1},hush:{id:"hush",name:"S45 静默",role:"守方默认手枪",slot:"secondary",damage:25,rpm:352,auto:!1,mag:12,reserve:36,reload:2.1,draw:.45,armorPen:.52,falloff:.91,spread:{base:.0045,move:.02,shot:.0085,max:.05,recover:.12},recoil:{up:.01,side:.003},speed:5.1},basilisk:{id:"basilisk",name:"H50 蛇怪",role:"大口径手枪",slot:"secondary",damage:30,rpm:200,auto:!1,mag:7,reserve:35,reload:2.2,draw:.6,armorPen:.9,falloff:.88,spread:{base:.005,move:.05,shot:.03,max:.08,recover:.11},recoil:{up:.038,side:.01},speed:5},fang:{id:"fang",name:"弯牙短刃",role:"近战",slot:"melee",damage:40,rpm:110,auto:!0,mag:0,reserve:0,reload:0,draw:.35,armorPen:.85,falloff:1,spread:{base:0,move:0,shot:0,max:0,recover:1},recoil:{up:0,side:0},speed:5.5,range:1.9}},VT=["kr7","vx4","lr90"],GT=["wren","hush","basilisk"],C0={head:2,chest:1,belly:.9,arm:.75,leg:.65},qr=n=>({def:pr[n],mag:pr[n].mag,reserve:pr[n].reserve}),R0=n=>n==="T"?"CT":"T",Pl=.34,WT=1.8,Ks=.46,Ra=()=>({fwd:0,side:0,jump:!1,crouch:!1,walk:!1,fire:!1,alt:!1,use:!1,reload:!1});class XT{constructor(e,t,i){this.id=e,this.name=t,this.team=i,this.pos=Be(),this.prev=Be(),this.vel=Be(),this.yaw=0,this.pitch=0,this.onGround=!0,this.crouch=0,this.stepOffset=0,this.hp=100,this.armor=0,this.helmet=!1,this.alive=!0,this.slots={primary:null,secondary:qr("wren"),melee:qr("fang")},this.slot="secondary",this.lastSlot="melee",this.readyAt=0,this.nextFire=0,this.reloadStart=0,this.reloadEnd=0,this.bloom=0,this.punchP=0,this.punchY=0,this.shots=0,this.lastShot=-9,this.scoped=!1,this.rescope=!1,this.fireLatch=!1,this.altLatch=!1,this.intent=Ra(),this.hasBomb=!1,this.action=null,this.actionT=0,this.stepDist=0,this.kills=0,this.deaths=0,this.lastSeenByEnemy=-9,this.hurtAt=-9,this.diedAt=-9,this.deathDir=Be()}get weapon(){return this.slots[this.slot]??this.slots.melee}get height(){return WT-this.crouch*Ks}get speed2D(){return Math.hypot(this.vel.x,this.vel.z)}get reloading(){return this.reloadEnd>0}eye(){return{x:this.pos.x,y:this.pos.y+1.62-this.crouch*Ks,z:this.pos.z}}chest(){return{x:this.pos.x,y:this.pos.y+1.3-this.crouch*Ks,z:this.pos.z}}head(){return{x:this.pos.x,y:this.pos.y+1.66-this.crouch*Ks,z:this.pos.z}}spread(){const e=this.weapon.def;if(e.slot==="melee")return .004;const t=this.scoped&&e.scope?e.scope.base:e.spread.base,i=Ct(this.speed2D/5-.12,0,1)*e.spread.move;return(t+i+this.bloom+(this.onGround?0:.07))*(1-.25*this.crouch)}}const jT=[{group:"head",c:Be(0,1.665,-.02),h:Be(.12,.14,.135)},{group:"chest",c:Be(0,1.36,0),h:Be(.21,.165,.145)},{group:"belly",c:Be(0,1.06,0),h:Be(.18,.135,.13)},{group:"arm",c:Be(.28,1.28,-.14),h:Be(.07,.19,.25)},{group:"arm",c:Be(-.28,1.28,-.14),h:Be(.07,.19,.25)},{group:"leg",c:Be(.11,.46,0),h:Be(.1,.46,.14)},{group:"leg",c:Be(-.11,.46,0),h:Be(.1,.46,.14)}];function P0(n,e,t,i){const r=e.x-n.pos.x,s=e.z-n.pos.z,o=-(r*t.x+s*t.z),a=t.x*t.x+t.z*t.z,l=a>1e-6?o/a:0;if((r+t.x*l)**2+(s+t.z*l)**2>.6||o<-1.2)return null;const c=Math.cos(n.yaw),u=Math.sin(n.yaw),f=Be(r*c-s*u,e.y-n.pos.y,r*u+s*c),d=Be(t.x*c-t.z*u,t.y,t.x*u+t.z*c),p=n.crouch*Ks;let v=null;for(const _ of jT){const g=_.group==="leg",h=g?_.h.y-p/2:_.h.y,m=g?h:_.c.y-p;let x=0,y=v?v.t:i,C=!0;for(const[T,A,R,E]of[[f.x,d.x,_.c.x,_.h.x],[f.y,d.y,m,h],[f.z,d.z,_.c.z,_.h.z]]){if(Math.abs(A)<1e-9){if(Math.abs(T-R)>E){C=!1;break}continue}let M=(R-E-T)/A,P=(R+E-T)/A;if(M>P){const V=M;M=P,P=V}if(x=Math.max(x,M),y=Math.min(y,P),x>y){C=!1;break}}C&&(v={t:x,group:_.group})}return v}class Rt{constructor(){this.pos=[],this.col=[],this.c=new Oe,this.m=new ut,this.v=new I}color(e){return this.c.setHex(e),this}at(e=0,t=0,i=0,r=0,s=0,o=0){return this.m.makeRotationFromEuler(new Yn(r,s,o)),this.m.setPosition(e,t,i),this}tri(e,t,i){for(const r of[e,t,i])this.v.set(r[0],r[1],r[2]).applyMatrix4(this.m),this.pos.push(this.v.x,this.v.y,this.v.z),this.col.push(this.c.r,this.c.g,this.c.b)}loft(e,t=.25,i=0){const r=e.map(l=>{const c=l.w/2,u=l.d/2,f=l.x??0,d=l.z??0,p=[];if(i)for(let v=0;v<i;v++){const _=v/i*Math.PI*2;p.push([f+Math.cos(_)*c,l.y,d+Math.sin(_)*u])}else if(t===0)p.push([f+c,l.y,d-u],[f+c,l.y,d+u],[f-c,l.y,d+u],[f-c,l.y,d-u]);else{const v=l.w*t,_=l.d*t;p.push([f+c,l.y,d-u+_],[f+c,l.y,d+u-_],[f+c-v,l.y,d+u],[f-c+v,l.y,d+u],[f-c,l.y,d+u-_],[f-c,l.y,d-u+_],[f-c+v,l.y,d-u],[f+c-v,l.y,d-u])}return p}),s=r[0].length;for(let l=0;l<r.length-1;l++)for(let c=0;c<s;c++){const u=(c+1)%s,f=r[l][c],d=r[l][u],p=r[l+1][u],v=r[l+1][c];this.tri(f,p,d),this.tri(f,v,p)}const o=r[0],a=r[r.length-1];for(let l=1;l<s-1;l++)this.tri(o[0],o[l],o[l+1]),this.tri(a[0],a[l+1],a[l]);return this}box(e,t,i,r=0){return this.loft([{y:-t/2,w:e,d:i},{y:t/2,w:e,d:i}],r)}tube(e,t,i,r,s,o=s,a=8){return this.at(e,t,i,-Math.PI/2,0,0),this.loft([{y:0,w:s*2,d:s*2},{y:i-r,w:o*2,d:o*2}],0,a)}build(){const e=new $n;return e.setAttribute("position",new Ft(this.pos,3)),e.setAttribute("color",new Ft(this.col,3)),e.computeVertexNormals(),e}}const z_=new Ba({vertexColors:!0}),ec=new LT({vertexColors:!0,shininess:28,specular:3357248}),Ti=(n,e=z_)=>{const t=new It(n.build(),e);return t.castShadow=!0,t.receiveShadow=!0,t},ao=6121331,_t=3817803,rs=13146698,tc=11028780,Pa=2064248,ip=15129796,Bf=8030102;function YT(){const n=new Rt,e=new Rt;n.color(ao).at(0,.075,-.06).box(.052,.075,.34,.2),n.color(_t).at(0,.122,-.05).box(.034,.024,.27,.25),n.color(tc).at(0,.078,-.34).box(.058,.062,.24,.28);for(let t=0;t<4;t++)n.color(_t).at(0,.078,-.26-t*.052).box(.062,.03,.014);return n.color(_t).tube(0,.083,-.45,-.64,.0115),n.color(rs).tube(0,.083,-.6,-.68,.019,.024),n.color(_t).at(0,.122,-.55).box(.008,.06,.012),n.color(tc).at(0,.052,.2,.12,0,0).box(.042,.09,.2,.2),n.color(_t).at(0,.036,.305,.12,0,0).box(.045,.125,.022,.2),n.color(tc).at(0,-.015,.03,-.32,0,0).box(.038,.12,.048,.25),n.color(rs).at(.03,.09,-.04).box(.02,.014,.05),e.color(rs).at(0,-.02,0,.18,0,0).box(.034,.1,.068,.15),e.color(_t).at(0,-.1,-.024,.45,0,0).box(.034,.1,.066,.15),[n,e]}function $T(){const n=new Rt,e=new Rt;return n.color(Bf).at(0,.075,-.05).box(.05,.08,.28,.25),n.color(Pa).at(0,.08,-.31).box(.06,.066,.25,.3),n.color(_t).at(0,.122,-.18).box(.022,.012,.46),n.color(_t).tube(0,.082,-.43,-.6,.011),n.color(ao).tube(0,.082,-.56,-.63,.018),n.color(_t).at(0,.155,-.06).box(.044,.05,.08,.25),n.color(5824712).at(0,.158,-.102).box(.028,.03,.004),n.color(_t).tube(0,.078,.2,.08,.015),n.color(Bf).at(0,.055,.2).box(.04,.115,.1,.25),n.color(_t).at(0,-.02,.025,-.28,0,0).box(.036,.115,.046,.25),n.color(Pa).at(0,.02,-.37).box(.03,.06,.035,.25),e.color(ip).at(0,-.05,0,.12,0,0).box(.03,.16,.06,.15),e.color(_t).at(0,-.13,-.01,.12,0,0).box(.034,.02,.066,.15),[n,e]}function qT(){const n=new Rt,e=new Rt;return n.color(7035526).at(0,.05,-.02).box(.056,.085,.52,.28),n.color(ao).at(0,.103,-.1).box(.044,.045,.34,.28),n.color(_t).tube(0,.105,-.27,-.9,.0165,.0125),n.color(rs).at(0,.105,-.93).box(.052,.036,.075,.25),n.color(_t).tube(0,.178,.05,-.23,.021),n.color(_t).tube(0,.178,-.2,-.3,.023,.034),n.color(_t).tube(0,.178,.12,.03,.028,.022),n.color(8378111).tube(0,.178,-.3,-.302,.03),n.color(ao).at(0,.142,-.02).box(.02,.04,.03),n.at(0,.142,-.18).box(.02,.04,.03),n.color(7035526).at(0,.05,.31).box(.05,.115,.18,.25),n.color(_t).at(0,.045,.41).box(.054,.13,.024,.2),n.color(ip).at(0,.118,.28).box(.044,.026,.13,.25),n.color(7035526).at(0,-.02,.05,-.35,0,0).box(.04,.12,.05,.25),n.color(ao).at(.045,.1,.02,0,0,-.5).box(.05,.012,.012),n.at(.068,.085,.02).box(.02,.02,.02,.25),e.color(_t).at(0,-.02,0).box(.036,.075,.085,.15),[n,e]}function ih(n,e,t,i,r,s){const o=new Rt,a=new Rt;return o.color(n).at(0,.062,-i/2+.035).box(.03,r,i,.18),o.color(e).at(0,.034,-i/2+.03).box(.028,.026,i*.92,.15),o.color(t).at(0,-.022,.012,-.2,0,0).box(.031,.105,.048,.25),o.color(_t).at(0,.008,-.05).box(.01,.006,.05),o.at(0,.02,-.075).box(.01,.028,.006),o.color(ip).at(0,.066+r/2,-i+.05).box(.005,.01,.006),o.at(0,.066+r/2,.02).box(.018,.01,.006),s(o),a.color(_t).at(0,-.02,0,-.2,0,0).box(.024,.1,.036,.1),a.color(n).at(0,-.074,.011,-.2,0,0).box(.032,.012,.05,.2),[o,a]}function KT(){const n=new Rt;n.color(tc).at(0,0,.02).box(.026,.034,.11,.3);for(let e=0;e<3;e++)n.color(rs).at(0,0,-.012+e*.032).box(.028,.036,.007,.3);n.color(rs).at(0,0,-.042).box(.03,.07,.012,.25);for(let e=0;e<6;e++)n.color(e%2?13950434:12766418).at(0,.002+e*e*.0022,-.065-e*.034,.05+e*.09,0,0).box(.0075-e*7e-4,.036-e*.0046,.038);return n}function O_(n){const e=new on;let t=null;const i=(o,a,l)=>new I(o,a,l),r=([o,a],l,c)=>{e.add(Ti(o,ec)),t=new on,t.position.set(0,l,c),t.userData.y=l,t.add(Ti(a,ec)),e.add(t)},s={root:e,right:i(0,-.02,.02),twoHand:!0};switch(n){case"kr7":return r(YT(),.03,-.13),{...s,mag:t,muzzle:i(0,.083,-.7),left:i(0,.05,-.33)};case"vx4":return r($T(),.03,-.11),{...s,mag:t,muzzle:i(0,.082,-.65),left:i(0,.045,-.3)};case"lr90":return r(qT(),.01,-.12),{...s,mag:t,muzzle:i(0,.105,-.98),left:i(0,.01,-.24)};case"wren":return r(ih(9267774,4865068,3352863,.18,.032,()=>{}),0,.01),{...s,mag:t,muzzle:i(0,.065,-.16),left:i(-.012,-.035,.015)};case"hush":return r(ih(Bf,_t,Pa,.19,.034,o=>{o.color(_t).tube(0,.062,-.155,-.31,.017),o.color(Pa).tube(0,.062,-.17,-.18,.0185)}),0,.01),{...s,mag:t,muzzle:i(0,.062,-.33),left:i(-.012,-.035,.015)};case"basilisk":return r(ih(rs,ao,3875664,.25,.046,o=>{o.color(_t).at(0,.035,-.17).box(.032,.03,.09,.2);for(let a=0;a<5;a++)o.color(_t).at(0,.09,-.02-a*.034).box(.012,.012,.014)}),0,.01),{...s,mag:t,muzzle:i(0,.064,-.235),left:i(-.012,-.035,.015)};case"fang":return e.add(Ti(KT(),ec)),{...s,mag:t,right:i(0,0,.02),muzzle:i(0,0,-.25),left:i(0,0,0),twoHand:!1}}}function Hf(){const n=new on,e=new Rt;e.color(3882806).at(0,.06,0).box(.34,.12,.22,.12);for(let i=0;i<3;i++)e.color(14197322).at(-.1+i*.1,.075,0).box(.07,.11,.235,.2);e.color(_t).at(0,.135,0).box(.2,.03,.13,.15),e.color(12139046).at(.13,.13,.06,0,0,.6).box(.012,.1,.012),e.color(Pa).at(-.13,.13,.05,0,0,-.6).box(.012,.1,.012),n.add(Ti(e,ec));const t=new It(new $i(.03,.02,.03),new dr({color:16724770}));return t.position.set(.06,.155,0),n.add(t),{root:n,led:t}}const Lr={T:{cloth:12865835,cloth2:8007458,armor:5978666,trim:15773770,skin:11105370,boot:3351324},CT:{cloth:2577502,cloth2:1717824,armor:3122068,trim:15328466,skin:12158056,boot:1844521}},B_=.29,Vf=.27;function ZT(n,e,t=0,i=0,r=0){const s=Lr[e];n.color(s.boot).at(t,i-.035,r).box(.062,.08,.05,.25),n.color(s.skin);for(let o=0;o<4;o++)n.at(t-.024+o*.016,i-.09,r-.014,.6).box(.0135,.045,.02,.2);n.at(t+.036,i-.045,r-.018,.5,0,.3).box(.016,.05,.02,.2)}function H_(n){const e=Lr[n],t=new Rt;return t.color(e.cloth).at().loft([{y:.02,w:.085,d:.09},{y:-.1,w:.092,d:.09},{y:-Vf+.05,w:.064,d:.066}].reverse(),.28),t.color(n==="T"?e.cloth2:e.armor).at(0,-.13,.012).box(.09,.12,.088,.28),t.color(e.trim).at(0,-.2,0).box(.078,.018,.08,.28),ZT(t,n,0,-Vf+.045,0),t}function QT(n){const e=Lr[n],t=new Rt;if(t.color(e.skin).at(0,0,0).loft([{y:-.02,w:.1,d:.11,z:.01},{y:.06,w:.1,d:.1,z:.01}],.28),t.loft([{y:.04,w:.1,d:.13,z:-.025},{y:.09,w:.15,d:.18,z:-.012},{y:.17,w:.165,d:.2},{y:.24,w:.15,d:.18},{y:.27,w:.09,d:.11}],.28),t.at(0,.135,-.108).box(.026,.045,.03,.2),n==="T"){t.color(1905938).at(.037,.166,-.098).box(.03,.012,.012),t.at(-.037,.166,-.098).box(.03,.012,.012),t.color(e.cloth2).at().loft([{y:.03,w:.15,d:.18,z:-.02},{y:.115,w:.185,d:.225,z:-.012}],.28);for(let i=0;i<3;i++)t.color(i%2?e.trim:e.cloth).at(0,.205+i*.034,.006,.08-i*.07,0,(i-1)*.12).box(.205-i*.02,.042,.235-i*.024,.29);t.color(e.cloth).at(0,.29,.01).box(.12,.035,.14,.29),t.at(.04,.1,.135,-.18,0,.1).box(.09,.24,.022,.2)}else t.color(e.armor).at().loft([{y:.165,w:.215,d:.25,z:.012},{y:.24,w:.205,d:.24,z:.012},{y:.295,w:.12,d:.15,z:.012}],.29),t.at(.1,.115,.03).box(.022,.12,.13,.2),t.at(-.1,.115,.03).box(.022,.12,.13,.2),t.color(859170).at(0,.163,-.1).box(.168,.05,.04,.3),t.color(9434591).at(0,.166,-.121).box(.13,.018,.006),t.color(e.trim).at(0,.305,.02).box(.026,.06,.21,.2),t.color(e.cloth2).at(0,.075,-.075).box(.115,.05,.06,.25);return t}function JT(n){const e=Lr[n],t=new Rt;if(t.color(e.cloth).at().loft([{y:0,w:.31,d:.2},{y:.12,w:.285,d:.19},{y:.32,w:.38,d:.235},{y:.48,w:.4,d:.22},{y:.56,w:.24,d:.16},{y:.6,w:.13,d:.13}],.24),t.color(e.boot).at(0,.03,0).box(.33,.05,.22,.24),t.color(e.trim).at(0,.03,-.112).box(.05,.04,.012),n==="T"){t.color(e.armor).at(0,.3,0).box(.3,.26,.262,.2);for(let i=0;i<4;i++)t.color(i%2?7227955:e.boot).at(-.105+i*.07,.24,-.146).box(.058,.12,.045,.15);t.color(e.trim).at(0,.36,0,0,0,.62).box(.05,.52,.275,.1),t.color(e.cloth).at(0,.54,-.01).box(.27,.1,.25,.29),t.at(-.1,.4,-.13,.12,0,.12).box(.1,.25,.022,.2),t.color(9071172).at(0,.33,.18).box(.27,.28,.13,.2),t.color(e.cloth2).at(0,.5,.18,0,0,Math.PI/2).box(.09,.3,.09,.29)}else{t.color(e.armor).at().loft([{y:.14,w:.32,d:.245},{y:.34,w:.39,d:.285},{y:.47,w:.33,d:.26}],.22),t.color(e.cloth2).at(0,.3,-.143).box(.2,.1,.02,.15),t.color(e.trim).at(0,.41,-.137).box(.09,.05,.02,.25);for(const i of[-1,1])t.color(e.armor).at(i*.215,.475,0,0,0,-i*.35).box(.13,.08,.19,.28),t.color(e.trim).at(i*.222,.438,0,0,0,-i*.35).box(.135,.014,.195,.28);for(let i=0;i<3;i++)t.color(e.cloth2).at(-.09+i*.09,.13,-.118).box(.075,.1,.05,.15);t.color(e.cloth2).at(0,.34,.165).box(.24,.24,.07,.2),t.color(eA).at(.09,.56,.17).box(.01,.24,.01)}return t}const eA=1382684;function tA(n){const e=Lr[n],t=new Rt;return t.color(e.cloth2).at().loft([{y:-.12,w:.27,d:.19},{y:.04,w:.32,d:.21}],.22),n==="T"?(t.color(e.cloth).at(0,-.13,.1,.08,0,0).box(.26,.28,.02,.1),t.at(.05,-.12,-.1,-.06,0,0).box(.13,.24,.02,.1)):(t.color(e.armor).at(.175,-.07,0).box(.03,.16,.13,.2),t.at(-.175,-.07,0).box(.03,.16,.13,.2)),t}function nA(n){const e=Lr[n],t=new Rt;return t.color(e.cloth).at().loft([{y:-B_-.01,w:.092,d:.096},{y:-.12,w:.112,d:.12},{y:.03,w:.125,d:.135},{y:.065,w:.08,d:.09}],.28),t.color(e.trim).at(0,-.14,0).box(.122,.03,.128,.28),t}function iA(n){const e=Lr[n],t=new Rt;return t.color(e.cloth2).at().loft([{y:-.46,w:.12,d:.13},{y:-.2,w:.155,d:.17},{y:.04,w:.165,d:.19}],.26),t.color(e.boot).at(0,-.22,0).box(.166,.03,.18,.26),t}function rA(n){const e=Lr[n],t=new Rt;return t.color(e.cloth2).at().loft([{y:-.3,w:.105,d:.115},{y:-.12,w:.13,d:.145,z:.012},{y:.02,w:.12,d:.125}],.26),t.color(e.armor).at(0,0,-.055).box(.115,.13,.05,.25),t.color(e.boot).at().loft([{y:-.46+.03,w:.11,d:.13},{y:-.27,w:.125,d:.14}],.24),t.at().loft([{y:-.46,w:.115,d:.28,z:-.05},{y:-.46+.05,w:.11,d:.265,z:-.05},{y:-.46+.09,w:.1,d:.15,z:-.005}],.22),t}const L0=new Map;function Or(n,e,t){const i=n+e,r=Ti(new Rt);let s=L0.get(i);return s||(s=t(e).build(),L0.set(i,s)),r.geometry=s,r}const D0=new I(0,-1,0),Ns=new I,I0=new I,N0=new I,Ll=new I;function Zs(n,e,t,i,r,s=B_,o=Vf){Ns.subVectors(i,t);const a=Ct(Ns.length(),.05,s+o-.005);Ns.normalize();const l=Ct((s*s+a*a-o*o)/(2*s*a),-1,1);I0.copy(r).addScaledVector(Ns,-r.dot(Ns)).normalize(),Ll.copy(t).addScaledVector(Ns,l*s).addScaledVector(I0,Math.sqrt(1-l*l)*s),n.position.copy(t),n.quaternion.setFromUnitVectors(D0,N0.subVectors(Ll,t).normalize()),e.position.copy(Ll),e.quaternion.setFromUnitVectors(D0,N0.subVectors(i,Ll).normalize())}class sA{constructor(e,t){this.team=e,this.root=new on,this.hips=new on,this.torso=new on,this.arms=[],this.legs=[],this.gun=new on,this.models=new Map,this.cur=null,this.phase=Math.random()*6,this.kick=0,this.lean=0,this.hips.add(Or("pelvis",e,tA),this.torso),this.torso.add(Or("torso",e,JT)),this.head=Or("head",e,QT),this.head.position.set(0,.575,0),this.torso.add(this.head,this.gun);for(let i=0;i<2;i++){const r=Or("up",e,nA),s=Or("fore",e,H_);this.torso.add(r,s),this.arms.push({up:r,fore:s});const o=new on,a=new on;o.add(Or("thigh",e,iA)),a.add(Or("shin",e,rA)),a.position.y=-.46,o.add(a),o.position.set(i?-.095:.095,-.02,0),this.hips.add(o),this.legs.push({th:o,sh:a})}this.pack=t,t.position.set(0,.22,.27),t.rotation.x=Math.PI/2,t.scale.setScalar(.8),this.torso.add(t),this.root.add(this.hips)}fire(e){this.kick=Math.min(1,this.kick+e)}muzzle(e){return this.cur?this.cur.root.localToWorld(e.copy(this.cur.muzzle)):this.root.getWorldPosition(e)}update(e,t,i,r,s,o){const a=e.weapon.def.id;let l=this.models.get(a);if(l||(l=O_(a),this.models.set(a,l),this.gun.add(l.root)),l!==this.cur){for(const m of this.models.values())m.root.visible=m===l;this.cur=l}if(this.pack.visible=e.hasBomb,this.root.position.set(t,i,r),this.root.rotation.set(0,e.yaw,0),this.kick*=Math.exp(-o*16),!e.alive){this.deathPose(e,s);return}const c=e.crouch,u=e.speed2D,f=Math.sin(e.yaw),d=Math.cos(e.yaw),p=(-e.vel.x*f-e.vel.z*d)/5,v=(e.vel.x*d-e.vel.z*f)/5;this.phase+=o*(u>.2?3.2+u*1.55:0);const _=Ct(u/5,0,1),g=Math.sin(this.phase),h=.94-c*Ks;this.hips.position.set(0,h-Math.abs(Math.cos(this.phase))*.035*_+Math.sin(s*1.8+e.id)*.004,0),this.lean+=(v*.07-this.lean)*Math.min(1,o*8),this.hips.rotation.set(0,0,-this.lean);for(let m=0;m<2;m++){const x=m?-g:g,y=Math.max(0,Math.cos(this.phase+(m?Math.PI:0))),{th:C,sh:T}=this.legs[m],A=c*(m?1.25:1.05),R=e.onGround?0:.55;C.rotation.set(A*(m?.45:1)+x*.62*_*(Math.abs(p)+.35*Math.abs(v))*(p<-.1?-1:1)*(1-c*.5)+R*(m?.6:1),0,x*.3*v*_+(m?-.05:.05)),T.rotation.x=-(A*(m?1.55:1.45)+y*.95*_+.06+R*1.2)}this.torso.rotation.set(e.pitch*.3-.06*_*Math.sign(p)-c*.12,g*.05*_,this.lean*.5),this.head.rotation.x=e.pitch*.55+c*.12,this.poseWeapon(e,s,l,g*_)}poseWeapon(e,t,i,r){const s=e.weapon.def.slot==="primary",o=e.weapon.def.slot==="melee",a=this.gun;let l=0;e.reloading&&(l=Math.sin(Ct((t-e.reloadStart)/(e.reloadEnd-e.reloadStart),0,1)*Math.PI));const c=o?Math.max(0,1-(t-e.lastShot)/.3):0;s?a.position.set(.105,.36+r*.01,-.27+this.kick*.05):o?a.position.set(.16-c*.25,.28+c*.12,-.34-c*.12):a.position.set(.03,.44+r*.01,-.44+this.kick*.04),a.rotation.set(e.pitch*.68+this.kick*.09-l*.35,c*.9,l*.45),e.action&&(a.position.set(.1,.12,-.3),a.rotation.set(-.9,0,.4)),a.updateMatrix();const u=i.mag,f=l>.1&&u;u&&(u.position.y=u.userData.y-(l>.3&&l<.97?l*.12:0));const d=new I().copy(i.right).applyMatrix4(a.matrix),p=new I().copy(f?u.position:i.left).applyMatrix4(a.matrix);e.action?(d.set(.1,.02+Math.sin(t*9)*.02,-.42),p.set(-.08,.02+Math.cos(t*8)*.02,-.42)):i.twoHand||p.set(-.2,.24,-.26),d.z+=.05,d.y-=.01,p.z+=.045,p.y-=.03,p.x-=.02,Zs(this.arms[0].up,this.arms[0].fore,U0,d,k0),Zs(this.arms[1].up,this.arms[1].fore,F0,p,z0)}deathPose(e,t){const i=Ct((t-e.diedAt)/.65,0,1),r=1-(1-i)**3,s=Math.sin(e.yaw),o=Math.cos(e.yaw),a=e.deathDir.x*s+e.deathDir.z*o>=0?1:-1;this.hips.position.set(0,.94+(.16-.94)*r*r,0),this.hips.rotation.set(a*1.5*r,0,.12*r*(e.id%2?1:-1)),this.torso.rotation.set(a*.08*r,.2*r,0),this.head.rotation.x=.25*r,this.legs.forEach(({th:u,sh:f},d)=>{u.rotation.set((d?.35:.1)*r,0,(d?-.18:.14)*r),f.rotation.x=-(d?.7:.25)*r}),this.gun.position.set(.3*r+.1,.36-.2*r,-.27),this.gun.rotation.set(0,.6*r,.9*r);const l=new I(.28+.16*r,.4+.12*r,-.25+.2*r),c=new I(-.28-.2*r,.3-.05*r,-.25+.2*r);Zs(this.arms[0].up,this.arms[0].fore,U0,l,k0),Zs(this.arms[1].up,this.arms[1].fore,F0,c,z0)}}const U0=new I(.225,.465,0),F0=new I(-.225,.465,0),k0=new I(.75,-.8,.25),z0=new I(-.6,-.95,.1),oA={primary:[.15,-.185,-.41],secondary:[.105,-.14,-.46],melee:[.17,-.17,-.4]},Br=(n,e,t)=>{const i=Ct((n-e)/(t-e),0,1);return i*i*(3-2*i)};class aA{constructor(){this.scene=new I_,this.camera=new gn(58,1,.01,10),this.rig=new on,this.gun=new on,this.models=new Map,this.cur=null,this.arms=new Map,this.bomb=Hf(),this.kick=0,this.kickSide=0,this.sx=0,this.sy=0,this.bob=0,this.land=0,this.scene.add(new N_(14479090,11569768,1.5));const e=new k_(16770756,2.4);e.position.set(-1,2,1.2),this.scene.add(e),this.rig.add(this.gun,this.bomb.root),this.scene.add(this.rig);for(const t of["T","CT"])this.arms.set(t,[0,1].map(()=>{const i=Ti(new Rt().color(t==="T"?12865835:2577502).loft([{y:-.29,w:.09,d:.09},{y:0,w:.12,d:.12}],.28)),r=Ti(H_(t));return this.rig.add(i,r),{up:i,fore:r}}))}fire(e){this.kick=Math.min(1.4,this.kick+.35+e*16),this.kickSide=(Math.random()-.5)*.05}look(e,t){this.sx=Ct(this.sx-e*6e-4,-.05,.05),this.sy=Ct(this.sy+t*6e-4,-.04,.04)}thud(){this.land=1}muzzle(e){return this.cur?this.cur.root.localToWorld(e.copy(this.cur.muzzle)):e.set(.1,-.1,-.8)}update(e,t,i){const r=e.weapon,s=r.def.id,o=r.def.slot;let a=this.models.get(s);a||(a=O_(s),a.root.traverse(T=>{T.castShadow=T.receiveShadow=!1}),this.models.set(s,a),this.gun.add(a.root)),this.cur=a;for(const T of this.models.values())T.root.visible=T===a;for(const[T,A]of this.arms)for(const R of A)R.up.visible=R.fore.visible=T===e.team;this.rig.visible=!e.scoped&&e.alive,this.kick*=Math.exp(-i*13),this.land*=Math.exp(-i*8),this.sx*=Math.exp(-i*9),this.sy*=Math.exp(-i*9);const l=e.onGround?Ct(e.speed2D/5,0,1):0;this.bob+=i*(3+e.speed2D*1.55)*(l>.05?1:0);const c=Math.cos(this.bob)*.011*l,u=-Math.abs(Math.sin(this.bob))*.013*l+Math.sin(t*1.7)*.0015,[f,d,p]=oA[o],v=1-Br(1-(e.readyAt-t)/r.def.draw,0,1),_=this.gun;_.position.set(f+c+this.sx,d+u+this.sy-v*.24-this.land*.035,p+this.kick*(o==="primary"?.055:.035)),_.rotation.set(this.kick*(o==="primary"?.045:.13)-v*.8-e.vel.y*.006,.035+this.kickSide*this.kick+this.sx,-this.sx*2);let g=0,h=0;if(e.reloading){const T=(t-e.reloadStart)/(e.reloadEnd-e.reloadStart),A=Br(T,0,.16)-Br(T,.84,1);_.rotation.z+=A*.55,_.rotation.x+=A*.22,_.position.y+=A*.03,_.position.x-=A*.04,g=Br(T,.17,.32)-Br(T,.45,.66),h=Br(T,.7,.77)-Br(T,.79,.86),_.position.z+=h*.03,_.rotation.x+=h*.1}if(a.mag&&(a.mag.position.y=a.mag.userData.y-g*.3),r.def.scope&&e.nextFire>t&&!e.reloading){const T=1-(e.nextFire-t)/(60/r.def.rpm);h=Math.sin(Ct((T-.25)/.55,0,1)*Math.PI),_.rotation.z+=h*.22,_.rotation.x+=h*.08}if(o==="melee"){const T=Ct((t-e.lastShot)/.32,0,1),A=Math.sin(T*Math.PI);_.rotation.y+=.3+A*1.1,_.rotation.x+=.35-A*.5,_.position.x-=A*.26,_.position.z-=A*.16,_.position.y+=A*.07}const m=e.action!==null;_.visible=!m,this.bomb.root.visible=e.action==="plant",this.bomb.root.scale.setScalar(.6),this.bomb.root.position.set(0,-.23-u,-.52),this.bomb.root.rotation.set(.55,0,0),this.bomb.led.visible=Math.sin(t*14)>0,_.updateMatrix();const x=new I().copy(a.right).applyMatrix4(_.matrix),y=new I;g>.02&&a.mag?y.copy(a.mag.position).add(rh.set(0,-.06,0)).applyMatrix4(_.matrix):h>.02?y.set(gi(a.left.x,.05,h),gi(a.left.y,.1,h),gi(a.left.z,-.03,h)).applyMatrix4(_.matrix):y.copy(a.left).applyMatrix4(_.matrix),m?(x.set(.07+Math.sin(t*11)*.02,-.14+Math.abs(Math.sin(t*8))*.02,-.46),y.set(-.1+Math.cos(t*9)*.015,-.15,-.46)):a.twoHand||y.set(-.2,-.3+u,-.34),x.add(rh.set(.008,-.022,.045)),y.add(rh.set(-.012,-.035,.04));const C=this.arms.get(e.team);Zs(C[0].up,C[0].fore,lA,x,uA),Zs(C[1].up,C[1].fore,cA,y,hA)}}const rh=new I,lA=new I(.3,-.42,0),cA=new I(-.17,-.38,-.38),uA=new I(.6,-1,.1),hA=new I(-.8,-1,.1),tt=96,an=76,rp=new Float32Array(tt*an).fill(NaN),ti=(n,e)=>e*tt+n;function Le(n,e,t,i,r){for(let s=e;s<=i;s++)for(let o=n;o<=t;o++)rp[ti(o,s)]=r}const V_=(n,e,t,i)=>Le(n,e,t,i,NaN);Le(3,28,18,46,1.2);Le(19,35,19,41,.8);Le(20,35,20,41,.4);Le(21,35,23,41,0);Le(8,47,13,47,.8);Le(8,48,13,48,.4);Le(8,49,13,57,0);Le(6,27,11,27,.8);Le(6,26,11,26,.4);Le(6,14,11,25,0);Le(8,58,62,66,0);V_(22,58,23,60);V_(22,65,23,66);Le(36,55,42,57,0);Le(52,67,60,67,-.4);Le(52,68,60,71,-.8);Le(63,58,63,65,.4);Le(64,58,64,65,.8);Le(65,58,65,65,1.2);Le(66,58,67,65,1.6);Le(68,50,86,68,1.6);Le(24,33,53,42,0);Le(54,36,55,39,0);Le(56,33,66,42,0);Le(67,35,71,42,0);Le(30,43,32,47,0);for(let n=0;n<5;n++)Le(33+n,43,33+n,47,.4*(n+1));Le(38,43,52,47,2);Le(53,44,70,47,2);Le(64,48,70,49,2);Le(72,28,90,44,0);Le(78,45,83,46,0);Le(78,47,83,47,.4);Le(78,48,83,48,.8);Le(78,49,83,49,1.2);Le(73,25,76,27,0);Le(6,8,33,13,0);Le(27,14,33,20,0);Le(34,15,55,19,0);Le(34,20,37,32,0);Le(56,5,76,24,0);Le(64,5,72,10,.8);Le(64,11,72,11,.4);Le(60,25,63,32,0);const yi=(n,e)=>{const t=Math.floor(n),i=Math.floor(e);return t<0||i<0||t>=tt||i>=an?NaN:rp[ti(t,i)]},fA=(n,e)=>5.6+Math.floor(nt(Math.floor(n/9),Math.floor(e/8))*4)*.9,Rn=[];function dA(){const n=new Float32Array(tt*an);for(let t=0;t<an;t++)for(let i=0;i<tt;i++){const r=rp[ti(i,t)];n[ti(i,t)]=Number.isNaN(r)?100+fA(i,t):r}const e=new Uint8Array(tt*an);for(let t=0;t<an;t++)for(let i=0;i<tt;i++){if(e[ti(i,t)])continue;const r=n[ti(i,t)];let s=1;for(;i+s<tt&&!e[ti(i+s,t)]&&n[ti(i+s,t)]===r;)s++;let o=1;e:for(;t+o<an;){for(let l=0;l<s;l++)if(e[ti(i+l,t+o)]||n[ti(i+l,t+o)]!==r)break e;o++}for(let l=0;l<o;l++)for(let c=0;c<s;c++)e[ti(i+c,t+l)]=1;const a=r>=50;Rn.push({x0:i,z0:t,x1:i+s,z1:t+o,y0:-4,y1:a?r-100:r,kind:a?"wall":"floor"})}}dA();function fi(n,e,t,i,r,s,o=0,a=0){const l=yi(e+.01,t+.01)+o;Rn.push({x0:e,z0:t,x1:e+i,z1:t+r,y0:l,y1:l+s,kind:n,tint:a})}const st=(n,e,t=1,i=t,r=0,s=0)=>fi("crate",n,e,t,t,i,r,s);fi("vat",72,53,2,2,1,0,0);fi("vat",72,56,2,2,1,0,1);fi("vat",82,63,2,2,1,0,2);st(76,59,2);st(76,59,1,1,2);st(78,60,1);st(83,55,2,1.6);st(70,66,2);st(34,58,2);st(36,59,1);st(48,64,2,1.4);fi("sack",27,65,3,1,1.1);st(58,58,2);st(29,33,2);st(44,40,2,1.4);st(48,33,1);fi("sack",38,36,2,1,1);st(60,40,2);st(68,37,2,2.4);fi("sack",64,33,2,1,1.1);st(57,44,1,1.1);st(69,44,1,1);st(18,12,1);st(24,8,2,1.4);st(31,19,1);st(44,15,1,1.1);fi("sack",61,13,3,1,1.1,0,1);st(68,14,2);st(70,14,1);st(68,14,1,1,2);st(58,6,2);fi("sack",73,18,1,3,1.2,0,1);st(58,21,2,1.5);st(66,5,2,1.2);st(4,29,2);st(15,44,2);fi("sack",4,38,1,3,1);st(87,29,2);st(86,42,2,1.4);fi("vat",80,33,2,2,1,0,1);Rn.push({x0:54.2,x1:54.45,z0:36,z1:37,y0:0,y1:3.6,kind:"gate"});Rn.push({x0:55.55,x1:55.8,z0:39,z1:40,y0:0,y1:3.6,kind:"gate"});const Kc=(n,e,t,i,r,s)=>Rn.push({x0:n,z0:e,x1:t,z1:i,y0:r,y1:s,kind:"lintel"});Kc(54,36,56,40,3.6,6.4);Kc(22,61,24,65,3.6,6);Kc(60,27,64,29,3.2,6);Kc(73,25,77,27,3.2,6);const Zc=(n,e,t,i)=>Rn.push({x0:n,z0:e,x1:t+1,z1:i+1,y0:3.3,y1:3.9,kind:"roof"});Zc(12,8,33,13);Zc(27,14,33,20);Zc(34,15,55,19);Zc(34,20,37,32);const G_=[{id:"tspawn",name:"驼队营地 · 攻方出生点",label:"攻",x0:3,z0:28,x1:19,z1:47},{id:"ctspawn",name:"卫戍庭院 · 守方出生点",label:"守",x0:72,z0:28,x1:91,z1:45},{id:"asite",name:"染坊 · A 点",label:"A",x0:68,z0:50,x1:87,z1:69},{id:"bsite",name:"盐仓 · B 点",label:"B",x0:56,z0:5,x1:77,z1:25},{id:"cat",name:"高渠",label:"高渠",x0:30,z0:43,x1:71,z1:50},{id:"gate",name:"铜门",label:"铜门",x0:51,z0:33,x1:58,z1:43},{id:"mid",name:"中庭",label:"",x0:19,z0:33,x1:72,z1:43},{id:"long",name:"长堤",label:"长堤",x0:8,z0:47,x1:68,z1:72},{id:"lower",name:"下水支线",label:"",x0:34,z0:20,x1:38,z1:33},{id:"tunnel",name:"蓄水隧道",label:"隧道",x0:6,z0:8,x1:56,z1:28},{id:"bdoor",name:"盐仓侧门",label:"",x0:60,z0:25,x1:77,z1:33},{id:"aramp",name:"染坊坡道",label:"",x0:78,z0:45,x1:84,z1:50}],W_=n=>G_.find(e=>n.x>=e.x0&&n.x<e.x1&&n.z>=e.z0&&n.z<e.z1)??null,X_={A:{x0:70,z0:52,x1:84,z1:66},B:{x0:58,z0:6,x1:74,z1:22}};function O0(n){for(const e of["A","B"]){const t=X_[e];if(n.x>=t.x0&&n.x<=t.x1&&n.z>=t.z0&&n.z<=t.z1)return e}return null}const ze=(n,e)=>Be(n,yi(n,e),e),pA={T:[ze(11,36.5),ze(8.5,33.5),ze(8.5,40.5),ze(13.5,32.5),ze(13.5,41.5)],CT:[ze(84.5,37.5),ze(86.5,34.5),ze(86.5,39.5),ze(79.5,39.5),ze(78.5,31.5)]},wn=(n,e,t,i)=>({pos:ze(n,e),look:ze(t,i)}),ki={A:[wn(81.5,58.5,64.5,61.5),wn(75.5,62.5,60.5,62.5),wn(79.5,53.5,67.5,47.5),wn(84.5,65.5,67.5,61.5),wn(75.5,51.5,60.5,46)],B:[wn(71.5,9.5,55.5,17.5),wn(71.5,16.5,55.5,17.5),wn(75.5,22.5,56.5,17.5),wn(65.5,8.5,56.5,17.5),wn(62.5,22.5,55.5,17.5)],M:[wn(63.5,38.5,50.5,38),wn(62.5,35.5,54.5,38),wn(58.5,41.5,54.5,37.5)]},mA={A:[ze(75.5,57.5),ze(79.5,58.5),ze(74.5,60.5),ze(80.5,61.5)],B:[ze(66.5,12.5),ze(66.5,16.5),ze(71.5,12.5),ze(64.5,18.5)]},gA={A:{long:[ze(10.5,54.5),ze(30.5,62.5),ze(56.5,62.5),ze(66.5,61.5)],cat:[ze(26.5,38.5),ze(31.5,45.5),ze(50.5,45.5),ze(66.5,46.5)]},B:{tunnel:[ze(8.5,20.5),ze(22.5,11.5),ze(30.5,16.5),ze(52.5,17.5)],lower:[ze(26.5,38.5),ze(35.5,28.5),ze(40.5,17.5),ze(53.5,17.5)],mid:[ze(26.5,38.5),ze(46.5,37.5),ze(57.5,38),ze(61.5,29.5)]}};class Dl{constructor(){this.pos=[],this.uv=[],this.col=[]}quad(e,t,i,r=1,s=1){for(const o of[0,1,2,0,2,3]){this.pos.push(...e[o]),this.uv.push(...t[o]);const a=o<2?r:s;this.col.push(i.r*a,i.g*a,i.b*a)}}mesh(e){const t=new $n;t.setAttribute("position",new Ft(this.pos,3)),t.setAttribute("uv",new Ft(this.uv,2)),t.setAttribute("color",new Ft(this.col,3)),t.computeVertexNormals();const i=new It(t,e);return i.castShadow=i.receiveShadow=!0,i}}function Il(n,e,t){const{x0:i,x1:r,z0:s,z1:o}=n;return[{p:[[r,e,o],[r,e,s],[r,t,s],[r,t,o]],u0:-o,u1:-s},{p:[[i,e,s],[i,e,o],[i,t,o],[i,t,s]],u0:s,u1:o},{p:[[i,e,o],[r,e,o],[r,t,o],[i,t,o]],u0:i,u1:r},{p:[[r,e,s],[i,e,s],[i,t,s],[r,t,s]],u0:-r,u1:-i}]}const Yo=(n,e)=>[[n.x0,e,n.z1],[n.x1,e,n.z1],[n.x1,e,n.z0],[n.x0,e,n.z0]],Nl=(n,e)=>[[n.x0/e,-n.z1/e],[n.x1/e,-n.z1/e],[n.x1/e,-n.z0/e],[n.x0/e,-n.z0/e]],sh=[16774372,15979460,14214374,16180157].map(n=>new Oe(n)),Lt=n=>new Oe(n),B0={tspawn:{floor:Lt(15323054),dado:Lt(15239778)},ctspawn:{floor:Lt(13229016),dado:Lt(6472886)},asite:{floor:Lt(15782084),dado:Lt(15105947)},bsite:{floor:Lt(14871794),dado:Lt(8368864)},cat:{floor:Lt(15129792),dado:Lt(15777898)},tunnel:{floor:Lt(12174276),dado:Lt(7646904)},long:{floor:Lt(15522234),dado:Lt(15442019)},mid:{floor:Lt(15261654),dado:Lt(8820948)}},j_=(n,e)=>B0[W_(Be(n,0,e))?.id??"mid"]??B0.mid;function vA(n){const e=c=>new Ba({map:c,vertexColors:!0}),t=new Dl,i=new Dl,r=new Dl,s=new Dl,o=new Rt,a=Lt(13287348);for(const c of Rn)if(c.kind==="wall"){const u=sh[Math.floor(nt(Math.floor(c.x0/9)+3,Math.floor(c.z0/8))*sh.length)];for(const f of Il(c,-1,c.y1))t.quad(f.p,[[f.u0/4,-.25],[f.u1/4,-.25],[f.u1/4,c.y1/4],[f.u0/4,c.y1/4]],u,.72,1.02);t.quad(Yo(c,c.y1),Nl(c,4),u,.9,.9)}else if(c.kind==="floor"){for(let u=c.z0;u<c.z1;u+=4)for(let f=c.x0;f<c.x1;f+=4){const d={...c,x0:f,z0:u,x1:Math.min(c.x1,f+4),z1:Math.min(c.z1,u+4)};i.quad(Yo(d,c.y1),Nl(d,3),j_((d.x0+d.x1)/2,(d.z0+d.z1)/2).floor,.94,.94)}for(const u of Il(c,c.y1-2.9,c.y1))t.quad(u.p,[[u.u0/4,(c.y1-2.9)/4],[u.u1/4,(c.y1-2.9)/4],[u.u1/4,c.y1/4],[u.u0/4,c.y1/4]],a,.6,.95)}else if(c.kind==="crate"){const u=nt(c.x0,c.z0+c.y0),f=Lt(u<.4?9425094:u<.75?16768936:15444104),d=[[0,0],[1,0],[1,1],[0,1]];for(const p of Il(c,c.y0,c.y1))s.quad(p.p,d,f,.78,1.02);s.quad(Yo(c,c.y1),d,f)}else if(c.kind==="sack")yA(o,c);else if(c.kind==="vat")MA(o,c);else if(c.kind==="gate")SA(o,c);else{const u=c.kind==="roof"?Lt(10129288):sh[0];for(const d of Il(c,c.y0,c.y1))t.quad(d.p,[[d.u0/4,c.y0/4],[d.u1/4,c.y0/4],[d.u1/4,c.y1/4],[d.u0/4,c.y1/4]],u,.9,1);t.quad(Yo(c,c.y1),Nl(c,4),u);const f=Yo(c,c.y0);if(t.quad([f[3],f[2],f[1],f[0]],Nl(c,4),u,.75,.75),c.kind==="lintel")for(const d of[c.x0-.04,c.x1+.04])o.color(14263361).at(d,c.y0+.12,(c.z0+c.z1)/2).box(.08,.24,c.z1-c.z0)}_A(r,o),EA(o);const l=s.mesh(e(kT()));n.add(t.mesh(e(NT())),i.mesh(e(UT())),r.mesh(e(FT())),l,Ti(o,z_)),wA(n),TA(n),AA(n),bA(n)}function _A(n,e){const t=[[1,0],[-1,0],[0,1],[0,-1]];for(const[i,r]of t){const s=r!==0,o=s?an:tt,a=s?tt:an,l=(c,u)=>s?[u,c]:[c,u];for(let c=0;c<o;c++){let u=function(p,v,_){const g=s?c+(r>0?1:0)-r*.012:c+(i>0?1:0)-i*.012,h=(E,M)=>s?[E,M,g]:[g,M,E],m=s?r<0:i>0,[x,y]=m?[p,v]:[v,p],C=1.05,[T,A]=l(c,p+v>>1);n.quad([h(x,_),h(y,_),h(y,_+C),h(x,_+C)],[[0,0],[(v-p)/C,0],[(v-p)/C,1],[0,1]],j_(T,A).dado,.72,1);const R=Rn.some(E=>E.kind==="roof"&&T>=E.x0&&T<E.x1&&A>=E.z0&&A<E.z1);v-p>=4&&!R&&nt(T,A)>.35&&xA(e,(p+v)/2,g,_+3.35,s,s?r:i,nt(A,T))},f=-1,d=0;for(let p=0;p<=a;p++){const[v,_]=l(c,p),g=p<a?yi(v,_):NaN,h=!Number.isNaN(g)&&Number.isNaN(yi(v+i,_+r));f>=0&&(!h||g!==d||p-f>=6)&&(u(f,p,d),f=-1),h&&f<0&&(f=p,d=g)}}}}function xA(n,e,t,i,r,s,o){const a=r?0:Math.PI/2,l=f=>t-s*f,c=(f,d,p)=>r?n.at(e+f,d,l(p),0,a,0):n.at(l(p),d,e+f,0,a,0),u=[3116934,4154288,12145199][Math.floor(o*3)];n.color(2761776),c(0,i,.01).box(.85,1.25,.04),n.color(15326404),c(0,i-.7,.08).box(1.15,.1,.22),c(0,i+.7,.05).box(1.1,.14,.14),n.color(u),c(-.62,i,.05).box(.4,1.25,.06),c(.62,i,.05).box(.4,1.25,.06),n.color(14263361);for(const f of[-.25,0,.25])c(f,i,.05).box(.025,1.2,.025)}function yA(n,e){const t=e.tint===1,i=e.x1-e.x0,r=e.z1-e.z0,s=i>=r,o=Math.max(i,r)*1.5,a=3,l=(e.y1-e.y0)/a;for(let c=0;c<a;c++)for(let u=0;u<o;u++){const f=(u+.5)/o*Math.max(i,r),d=nt(u+e.x0,c+e.z0)*.12;n.color(t?[16054008,14673902][(u+c)%2]:[14070394,12619866,12085820][(u+c)%3]);const p=s?.68:.98,v=s?.98:.68;n.at(s?e.x0+f:(e.x0+e.x1)/2,e.y0+c*l,s?(e.z0+e.z1)/2:e.z0+f,0,(d-.06)*.6).loft([{y:0,w:p*.88,d:v*.92},{y:l*.45,w:p,d:v},{y:l*1.02,w:p*.82,d:v*.86}],.24)}}function MA(n,e){const t=(e.x0+e.x1)/2,i=(e.z0+e.z1)/2,r=e.x1-e.x0,s=e.y1-e.y0,o=[13774699,15901727,2905545][e.tint??0];n.color(12034188).at(t,e.y0,i).loft([{y:0,w:r*.96,d:r*.96},{y:s*.2,w:r,d:r},{y:s,w:r,d:r}],.2),n.color(14263361).at(t,e.y0+s*.55,i).box(r+.03,.09,r+.03,.2),n.color(o).at(t,e.y0+s,i).box(r*.8,.012,r*.8,.2),n.color(7166536).at(t+.3,e.y0+s+.28,i,.2,0,.35).box(.05,.8,.05)}function SA(n,e){const t=(e.x0+e.x1)/2,i=(e.z0+e.z1)/2,r=e.y1-e.y0,s=e.y0+r/2,o=e.x1-e.x0;n.color(3047282).at(t,s,i).box(o,r,e.z1-e.z0);for(let a=0;a<6;a++){n.color(13208124).at(t,e.y0+.3+a*.6,i).box(o+.05,.07,1);for(const l of[-.35,0,.35])n.color(15777888).at(t,e.y0+.6+a*.58,i+l,.78).box(o+.07,.1,.1)}n.color(15777888).at(t,s-.5,i).box(o+.16,.2,.08)}function EA(n){const e=(t,i,r,s)=>{n.color(11569756).at(t,3.2,i).box(r,.2,s)};for(let t=14;t<33;t+=4)e(t,11,.3,6);for(let t=36;t<55;t+=4)e(t,17.5,.3,5);for(let t=22;t<32;t+=4)e(36,t,4,.3)}function wA(n){const e=new Ba({vertexColors:!0,side:Vn}),t=[],i=[],r=(a,l,c,u,f,d,p)=>{const g=Lt(d),h=Lt(p),m=(x,y)=>{const C=x/12,T=y/8;return[a+(l-a)*T,f-Math.sin(C*Math.PI)*.75+Math.sin(T*Math.PI*2+C*5)*.06+(y===0||y===8?-.05:0),c+(u-c)*C]};for(let x=0;x<12;x++)for(let y=0;y<8;y++){const C=y%2?g:h,T=[m(x,y),m(x+1,y),m(x+1,y+1),m(x,y+1)];for(const A of[0,1,2,0,2,3])t.push(...T[A]),i.push(C.r,C.g,C.b)}};r(25,28.5,33,43,5.4,15770668,16508596),r(36,39,33,43,5.6,13784110,16178368),r(47,50.5,33,43,5.4,15770668,16508596),r(14.5,18.5,57.9,67,5.3,3117960,15328466),r(40,44,57.9,67,5.4,13784110,16178368),r(54.5,58,57.9,67,5.5,15770668,16508596),r(80,86,28,34,4.8,3117960,15328466),r(4,9,28,35,5.6,13784110,16178368),r(4,9,38,46.9,5.6,15770668,16508596);const s=new $n;s.setAttribute("position",new Ft(t,3)),s.setAttribute("color",new Ft(i,3)),s.computeVertexNormals();const o=new It(s,e);o.castShadow=o.receiveShadow=!0,n.add(o)}function TA(n){const e=new dr({color:16766090}),t=new Rt,i=new $i(.2,.28,.2),r=[[16,11,!0],[24,11,!1],[30.5,13,!0],[30.5,18.5,!1],[40,17.5,!0],[50,17.5,!0],[36,26,!0]];for(const[s,o,a]of r){const l=new It(i,e);if(l.position.set(s,2.75,o),n.add(l),t.color(5915430).at(s,2.92,o).box(.28,.06,.28,.2),t.at(s,2.58,o).box(.28,.06,.28,.2),t.at(s,3.12,o).box(.03,.4,.03),a){const c=new F_(16758886,22,15,1.7);c.position.set(s,2.4,o),n.add(c)}}n.add(Ti(t))}function AA(n){const e=(t,i,r,s,o,a,l,c=0)=>{const u=new It(new fs(r,r),new Ba({map:zT(t,i),transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2}));u.position.set(s,o,a),u.rotation.set(l,c,0),u.receiveShadow=!0,n.add(u)};e("A","#a5274f",5,78,1.615,57,-Math.PI/2),e("B","#1f5fa8",5,66.5,.015,18,-Math.PI/2),e("A","#a5274f",2,65,3.3,57.98,0,Math.PI),e("A","#a5274f",1.8,86.98,4.2,60,0,-Math.PI/2),e("B","#1f5fa8",2,76.98,3.6,15,0,-Math.PI/2),e("B","#1f5fa8",1.6,11.98,2.6,21,0,-Math.PI/2)}function bA(n){const e=new It(new ep(400,32,16),new qi({side:cn,depthWrite:!1,fog:!1,uniforms:{sun:{value:new I(-.45,.62,.5).normalize()}},vertexShader:"varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`varying vec3 d; uniform vec3 sun;
      void main(){ vec3 n = normalize(d); float h = clamp(n.y,0.0,1.0);
        vec3 c = mix(vec3(0.98,0.80,0.62), vec3(0.45,0.72,0.78), smoothstep(0.0,0.35,h));
        c = mix(c, vec3(0.13,0.38,0.52), smoothstep(0.25,1.0,h));
        float s = max(dot(n,sun),0.0); c += vec3(1.0,0.78,0.45)*(pow(s,900.0)*3.0 + pow(s,12.0)*0.22);
        float b = sin(n.x*9.0+n.y*42.0+sin(n.z*7.0)*2.0)*0.5+0.5; c = mix(c, vec3(1.0,0.93,0.84), b*b*0.16*smoothstep(0.03,0.2,h)*(1.0-smoothstep(0.3,0.6,h)));
        gl_FragColor = vec4(pow(c, vec3(1.0)),1.0);
        #include <colorspace_fragment>
      }`}));e.position.set(48,0,38),e.renderOrder=-1,n.add(e);const t=new Rt;t.color(14267532).at(48,-4.2,38).box(700,.2,700);for(let r=0;r<26;r++){const s=r/26*Math.PI*2,o=150+nt(r,1)*70,a=8+nt(r,2)*16;t.color(r%2?14198904:13605488).at(48+Math.cos(s)*o,-5,38+Math.sin(s)*o,0,-s,0).loft([{y:0,w:50,d:90},{y:a*.6,w:26,d:60,x:5},{y:a,w:5,d:26,x:9}],.25)}for(const[r,s,o]of[[21,23,13],[47,27,11],[48,52,12],[28,52,14],[84,20,12],[92.5,56,13],[20,71,11]]){t.color(15981764).at(r,0,s).loft([{y:0,w:3.4,d:3.4},{y:o-1.8,w:3,d:3}],.12),t.color(3814464).at(r,o-1.1,s).box(2.5,1.4,2.5),t.color(15981764);for(const a of[-1,0,1])t.at(r+a*1.2,o-1.1,s).box(.3,1.5,3),t.at(r,o-1.1,s+a*1.2).box(3,1.5,.3);t.color(3117960).at(r,o-.4,s).loft([{y:0,w:3.3,d:3.3},{y:.35,w:3.3,d:3.3},{y:1.7,w:.2,d:.2}],.29)}const i=Ti(t);i.castShadow=!1,n.add(i)}const Gf=74;class CA{constructor(e,t){this.game=t,this.camera=new gn(Gf,1,.05,900),this.vm=new aA,this.scene=new I_,this.sun=new k_(16768944,3.1),this.people=[],this.bomb=Hf(),this.pending=[],this.tmp=new I,this.lastView=-1,this.gl=new bT({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.gl.shadowMap.enabled=!0,this.gl.shadowMap.type=i_,this.gl.toneMapping=r_,this.gl.toneMappingExposure=.92,this.gl.autoClear=!1,this.camera.rotation.order="YXZ",this.scene.fog=new Zd(15781806,60,260),this.scene.add(new N_(13822190,14726286,1.75)),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048);const i=this.sun.shadow.camera;i.left=i.bottom=-34,i.right=i.top=34,i.near=1,i.far=120,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.035,this.scene.add(this.sun,this.sun.target),vA(this.scene),this.fx=new HT(this.scene),this.scene.add(this.bomb.root),this.off=t.on(r=>{this.pending.push(r)})}setQuality(e){this.gl.setPixelRatio(e?Math.min(window.devicePixelRatio,2):Math.min(window.devicePixelRatio,1)*.75),this.sun.castShadow=e}resize(e,t){this.gl.setSize(e,t,!1),this.camera.aspect=this.vm.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix(),this.vm.camera.updateProjectionMatrix()}dispose(){this.off(),this.scene.traverse(e=>{const t=e;t.isMesh&&t.geometry.dispose()}),this.gl.dispose()}frameMenu(e,t){const i=e*.05;this.people.forEach(r=>{r&&(r.root.visible=!1)}),this.bomb.root.visible=!1,this.camera.position.set(44+Math.sin(i)*17,7.4+Math.sin(i*1.7)*1.2,38.5+Math.cos(i*.8)*2),this.camera.rotation.set(-.2,-1.35+Math.sin(i*.9)*.5,0),this.setFov(66),this.fx.update(t),this.placeSun(),this.gl.clear(),this.gl.render(this.scene,this.camera)}frame(e,t){const i=this.game,r=i.time,s=i.view;for(let a=0;a<i.actors.length;a++){const l=i.actors[a];let c=this.people[a];if(!c||c.team!==l.team){c&&this.scene.remove(c.root);const u=Hf();c=new sA(l.team,u.root),this.people[a]=c,this.scene.add(c.root)}c.update(l,gi(l.prev.x,l.pos.x,e),gi(l.prev.y,l.pos.y,e)+(l.alive?-l.stepOffset:0),gi(l.prev.z,l.pos.z,e),r,t),c.root.visible=l!==s||!l.alive}const o=i.bomb;this.bomb.root.visible=o.mode==="dropped"||o.mode==="planted"||o.mode==="defused",this.bomb.root.position.set(o.pos.x,o.pos.y,o.pos.z),this.bomb.led.visible=o.mode==="planted"?o.nextBeep-r>Ct((o.explodeAt-r)/40,.1,1)*.75:o.mode==="dropped",this.placeCamera(s,e),this.lastView!==s.id&&(this.lastView=s.id),this.vm.update(s,r,t),this.camera.updateMatrixWorld(),this.vm.scene.updateMatrixWorld();for(const a of this.pending)this.consume(a,s);this.pending.length=0,this.fx.update(t),this.placeSun(),this.gl.clear(),this.gl.render(this.scene,this.camera),s.alive&&(this.gl.clearDepth(),this.gl.render(this.vm.scene,this.vm.camera))}setFov(e){Math.abs(this.camera.fov-e)<.01||(this.camera.fov=e,this.camera.updateProjectionMatrix())}placeCamera(e,t){const i=e.eye(),r=this.fx.shake;this.camera.position.set(gi(e.prev.x,e.pos.x,t),gi(e.prev.y,e.pos.y,t)+(e.alive?i.y-e.pos.y-e.stepOffset:.95),gi(e.prev.z,e.pos.z,t)),this.camera.rotation.set(Ct(e.pitch+e.punchP,-1.55,1.55)+(Math.random()-.5)*.05*r,e.yaw+e.punchY+(Math.random()-.5)*.05*r,(e.alive?0:.22)+(Math.random()-.5)*.04*r);const s=e.scoped&&e.weapon.def.scope?e.weapon.def.scope.fov:Gf;this.setFov(Math.abs(s-this.camera.fov)<.6?s:gi(this.camera.fov,s,.42))}placeSun(){const e=Fi(this.camera.rotation.y,0),t=68/2048*8,i=Math.round((this.camera.position.x+e.x*16)/t)*t,r=Math.round((this.camera.position.z+e.z*16)/t)*t;this.sun.target.position.set(i,0,r),this.sun.position.set(i-27,40,r+30)}consume(e,t){if(e.t==="shot"){const i=e.id===t.id,r=e.weapon.recoil.up;i?(this.vm.fire(r),this.vm.muzzle(this.tmp).applyMatrix4(this.camera.matrixWorld)):(this.people[e.id]?.fire(.35+r*12),this.people[e.id]?.root.updateMatrixWorld(),this.people[e.id]?.muzzle(this.tmp)),this.fx.tracer(this.tmp,e.to,e.weapon.scope?2.4:1),this.fx.muzzle(this.tmp,this.camera,i?.75:1,e.weapon.id==="hush"),e.hitWorld&&this.fx.impact(e.to,e.n)}else e.t==="hit"?this.fx.hit(e.pos,e.armored,e.group==="head"):e.t==="exploded"?this.fx.explode(e.pos):e.t==="land"&&e.id===t.id?this.vm.thud():e.t==="round"&&this.fx.clear()}}const RA={easy:{react:[.5,.85],err:.075,settle:1.1,turn:5,head:.1},normal:{react:[.28,.5],err:.048,settle:2,turn:7.5,head:.25},hard:{react:[.15,.28],err:.028,settle:3.2,turn:11,head:.45}},PA=Math.cos(62*Math.PI/180),LA=75;class H0{constructor(e,t){this.g=e,this.team=t,this.site="A",this.intel=new Map}plan(){this.intel.clear();const e=Jr(this.g.actors.filter(t=>t.team===this.team));if(this.team==="T"){this.site=Math.random()<.5?"A":"B";const t=this.site==="A"?["long","long","cat","cat","long"]:["tunnel","tunnel","lower","mid","tunnel"];e.forEach((i,r)=>i.brain.assignRoute([...gA[this.site][t[r]]],i.hasBomb?3:r*.35))}else{const t=["A","B","A","B","M"],i={A:Jr([...ki.A]),B:Jr([...ki.B]),M:Jr([...ki.M])};e.forEach((r,s)=>r.brain.assignHold(t[s],i[t[s]].pop()))}}report(e){if(this.intel.set(e.id,{pos:{...e.pos},at:this.g.time}),e.lastSeenByEnemy=this.g.time,this.team!=="CT"||this.g.bomb.mode==="planted")return;const t={A:0,B:0};for(const i of this.intel.values())this.g.time-i.at>8||(i.pos.z>48&&i.pos.x>40&&t.A++,i.pos.z<26&&i.pos.x>28&&t.B++);for(const i of["A","B"]){if(t[i]<2)continue;const r=this.g.alive("CT").filter(o=>o.brain.job!==i),s=DA(this.g.alive("CT").filter(o=>o.brain.job===i).length);for(const o of r.slice(0,s))o.brain.assignHold(i,$s(ki[i]))}}onPlanted(){for(const e of this.g.alive(this.team))e.brain.interrupt()}isDefuser(e){const t=this.g,i=t.alive("CT").filter(r=>t.isBot(r));return i.sort((r,s)=>On(r.pos,t.bomb.pos)-(r.brain.defusing?3:0)-On(s.pos,t.bomb.pos)+(s.brain.defusing?3:0)),i[0]===e}}const DA=n=>Math.max(0,4-n);class IA{constructor(e,t){this.g=e,this.a=t,this.state="advance",this.job="A",this.defusing=!1,this.route=[],this.spot=null,this.holdUntil=0,this.delayUntil=0,this.target=null,this.seenAt=0,this.reactAt=0,this.lostAt=-9,this.lastPos=null,this.noise=null,this.nextSense=0,this.errY=0,this.errP=0,this.aimHead=!1,this.lookYaw=0,this.lookUntil=0,this.burst=0,this.pauseUntil=0,this.strafe=1,this.strafeUntil=0,this.path=[],this.pi=0,this.goal=null,this.repathAt=0,this.stuckPos=Be(),this.stuckAt=0,this.stuckN=0,this.nudgeUntil=0,this.nudge=1,this.seed=t.id*7.3+1}reset(){this.state="advance",this.target=null,this.lastPos=null,this.noise=null,this.spot=null,this.route=[],this.path=[],this.goal=null,this.defusing=!1,this.holdUntil=0,this.stuckN=0,this.lostAt=-9,this.nextSense=0,this.lookYaw=this.a.yaw,this.burst=0,this.pauseUntil=0,this.nudgeUntil=0}interrupt(){this.route=[],this.spot=null,this.goal=null,this.noise=null}assignRoute(e,t){this.route=e.map(i=>({...i})),this.job=this.g.minds.T.site,this.spot=null,this.delayUntil=this.g.time+5+t}assignHold(e,t){this.job=e,this.spot=t,this.holdUntil=0}onHurt(e){this.target||(this.noise={pos:{...e.pos},at:this.g.time},this.lookYaw=zn(this.a.pos,e.pos),this.lookUntil=this.g.time+1.2)}onHear(e){this.target||this.noise&&this.g.time-this.noise.at<.6||(this.noise={pos:{x:e.x+Ge(-1.5,1.5),y:e.y,z:e.z+Ge(-1.5,1.5)},at:this.g.time})}get skill(){return RA[this.g.cfg.difficulty]}canSee(e){const t=this.a.eye(),i=e.head(),r=xi(t,i);if(r>LA)return!1;const s=Fi(this.a.yaw,0);return((i.x-t.x)*s.x+(i.z-t.z)*s.z)/Math.max(.01,Math.hypot(i.x-t.x,i.z-t.z))<PA&&r>2.2?!1:this.g.world.los(t,i)||this.g.world.los(t,e.chest())}sense(){const e=this.g,t=e.time;let i=null,r=1/0;for(const s of e.actors){if(!s.alive||s.team===this.a.team||!this.canSee(s))continue;e.minds[this.a.team].report(s);const o=xi(s.pos,this.a.pos)+Math.abs(Yl(zn(this.a.pos,s.pos),this.a.yaw))*8-(s===this.target?6:0)-(s.action?10:0);o<r&&(r=o,i=s)}if(i){if(i!==this.target){const s=t-this.lostAt<1.5&&this.target===null?.5:1;this.seenAt=t,this.reactAt=t+Ge(this.skill.react[0],this.skill.react[1])*s;const o=this.skill.err*(1+xi(i.pos,this.a.pos)*.012);this.errY=Ge(-o,o)*1.6,this.errP=Ge(-o,o),this.aimHead=Math.random()<this.skill.head,this.burst=0}this.target=i,this.lastPos={...i.pos}}else this.target&&(this.target=null,this.lostAt=t)}goTo(e,t=.7){const i=this.a,r=this.g.time;if(On(i.pos,e)<t&&Math.abs(i.pos.y-e.y)<1.2)return this.goal=null,!0;if((!this.goal||xi(this.goal,e)>1||r>this.repathAt)&&(this.goal={...e},this.path=this.g.nav.find(i.pos,e,this.seed)??[],this.pi=0,this.repathAt=r+Ge(3.5,5),!this.path.length))return!0;const s=this.g.nav;for(;this.pi<this.path.length-1&&On(i.pos,this.path[this.pi])<.45;)this.pi++;for(let l=Math.min(this.path.length-1,this.pi+9);l>this.pi;l--)if(s.clear(i.pos,this.path[l])){this.pi=l;break}const o=this.pi>=this.path.length-1,a=this.path[this.pi];return o&&On(i.pos,a)<.35?(this.goal=null,!0):(this.moveToward(a),r-this.stuckAt>.7&&(On(i.pos,this.stuckPos)<.35?(this.stuckN++,this.nudge=Math.random()<.5?-1:1,this.nudgeUntil=r+.35,this.stuckN>2&&(i.intent.jump=!0),this.goal=null):this.stuckN=0,this.stuckAt=r,this.stuckPos={...i.pos}),!1)}moveToward(e){const t=this.a,i=zn(t.pos,e)-t.yaw;t.intent.fwd=Math.cos(i),t.intent.side=-Math.sin(i),this.g.time<this.nudgeUntil&&(t.intent.fwd=-Math.sin(i)*this.nudge*-1,t.intent.side=-Math.cos(i)*this.nudge),!this.target&&this.g.time>this.lookUntil&&(this.lookYaw=zn(t.pos,e))}update(e){const t=this.g,i=this.a,r=t.time;if(i.intent=Ra(),t.phase!=="freeze"){if(r>=this.nextSense&&(this.nextSense=r+.09+i.id%3*.01,this.sense()),this.target&&!this.target.alive&&(this.target=null,this.lostAt=r-9,this.lastPos=null),this.defusing=i.action==="defuse",this.target){const s=this.defusing&&(t.bomb.explodeAt-r<7||i.actionT>4),o=i.action==="plant"&&i.actionT>2;if(s||o)i.intent.use=!0;else{this.state="engage",this.engage(e,this.target);return}}else this.objective();this.manageWeapon(),this.aimAt(this.lookYaw,this.lookPitch(),e,this.skill.turn*.7)}}lookPitch(){return this.state==="plant"||this.state==="defuse"?-.6:0}objective(){const e=this.g,t=this.a,i=e.time,r=e.bomb;if(e.phase==="live"){if(r.mode==="planted"){t.team==="CT"?this.retake():this.guard(r.pos);return}if(t.team==="T"&&r.mode==="dropped"&&e.alive("T").filter(o=>e.isBot(o)).sort((o,a)=>On(o.pos,r.pos)-On(a.pos,r.pos)).indexOf(t)<2){this.state="fetch",this.goTo(r.pos,.5);return}if(this.lastPos&&i-this.lostAt<3.5&&!t.hasBomb){if(this.state="hunt",t.team==="CT"&&this.spot&&On(t.pos,this.lastPos)>9){this.lookYaw=zn(t.pos,this.lastPos);return}this.goTo(this.lastPos,1)&&(this.lastPos=null,this.lookYaw+=Ge(-1.5,1.5));return}t.team==="T"?this.attack():this.defend(),this.noise&&i-this.noise.at<1.6&&(this.lookYaw=zn(t.pos,this.noise.pos))}}attack(){const e=this.g,t=this.a;if(e.time<this.delayUntil)return;if(this.route.length){this.state="advance",this.goTo(this.route[0],1.6)&&this.route.shift();return}const r=e.minds.T.site;if(t.hasBomb){if(this.state="plant",!this.spot){const s=$s(mA[r]);this.spot={pos:s,look:s}}this.goTo(this.spot.pos,.6)&&(t.intent.use=!0),t.action==="plant"&&(t.intent=Ra(),t.intent.use=!0);return}this.patrol(ki[r],[4,8])}defend(){this.patrol(this.job==="M"?ki.M:ki[this.job],[11,20])}patrol(e,t){const i=this.g.time;(!this.spot||this.holdUntil>0&&i>this.holdUntil)&&(this.spot=$s(e),this.holdUntil=0);const r=this.spot;if(this.holdUntil>0){this.scan(r);return}this.state="advance",this.goTo(r.pos,.7)&&(this.holdUntil=i+Ge(t[0],t[1]))}scan(e){this.state="hold",this.g.time>this.lookUntil&&(this.lookYaw=zn(this.a.pos,e.look)+Ge(-.3,.3),this.lookUntil=this.g.time+Ge(1.2,2.8))}guard(e){const t=this.g,i=t.bomb.site??"A",r=t.time;if(t.actors.some(s=>s.alive&&s.action==="defuse")){this.state="hunt",this.goTo(e,2);return}if(t.bomb.explodeAt-r<6&&On(this.a.pos,e)<20){this.state="guard",this.goTo(i==="A"?Be(56.5,0,62.5):Be(40.5,0,17.5),2);return}this.patrol(ki[i],[6,12]),this.state==="hold"&&(this.state="guard",r>this.lookUntil-.02&&(this.lookYaw=zn(this.a.pos,$s([e,Be(74,0,38),Be(60,0,38)]))))}retake(){const e=this.g,t=this.a,i=e.bomb,r=i.explodeAt-e.time,s=On(t.pos,i.pos);if(r<6.2-(t.action==="defuse"?t.actionT:0)&&s<25){this.state="advance",this.goTo(i.site==="A"?Be(84.5,0,34.5):Be(84.5,0,38.5),2);return}e.minds.CT.isDefuser(t)?(this.state="defuse",s<1.4&&e.canDefuse(t)?(t.intent.use=!0,this.lookYaw=zn(t.pos,i.pos)):this.goTo(i.pos,.9)):s>9?(this.state="advance",this.goTo(i.pos,8)):(this.state="guard",this.patrol(ki[i.site??"A"],[4,8]))}engage(e,t){const i=this.g,r=this.a,s=i.time,o=r.weapon,a=xi(r.pos,t.pos),l=!!o.def.scope;o.mag===0&&r.slot==="primary"&&r.slots.secondary.mag>0&&i.selectSlot(r,"secondary"),o.def.slot==="melee"&&(r.slots.primary&&r.slots.primary.mag>0?i.selectSlot(r,"primary"):r.slots.secondary.mag>0?i.selectSlot(r,"secondary"):(this.goTo(t.pos,1.2),r.intent.fire=a<1.8));const c=Math.exp(-(s-this.seenAt)*this.skill.settle),u=this.skill.err*.2,f=this.errY*c+Math.sin(s*3.1+this.seed)*u,d=this.errP*c+Math.cos(s*2.7+this.seed)*u*.7,p=this.aimHead?t.head():t.chest(),v=r.eye(),_=.05;p.x+=t.vel.x*_,p.z+=t.vel.z*_;const g=zn(v,p),h=T1(v,p),m=this.g.cfg.difficulty==="hard"?.9:.7;this.lookYaw=g,this.aimAt(g+f-r.punchY*m,h+d-r.punchP*m,e,this.skill.turn);const y=Math.hypot(Yl(g,r.yaw+r.punchY),h-r.pitch-r.punchP)<Math.max(.03,.45/a)+(l?0:.01);l&&!r.scoped&&!r.rescope&&!r.reloading&&s>r.readyAt&&a>6&&(r.intent.alt=!r.altLatch),s>this.strafeUntil&&(this.strafe=$s([-1,0,1,0]),this.strafeUntil=s+Ge(.35,.9));const C=this.burst>0&&s>=this.reactAt;(a<9||!C)&&(r.intent.side=this.strafe*(l?.4:1)),a>32&&!l&&o.def.slot==="secondary"&&(r.intent.fwd=.8),r.intent.side&&!this.g.nav.walkable(r.pos.x+Math.cos(r.yaw)*r.intent.side*.8,r.pos.z-Math.sin(r.yaw)*r.intent.side*.8)&&(this.strafe*=-1),a>14&&C&&r.id%2&&(r.intent.crouch=!0),!(s<this.reactAt||s<this.pauseUntil)&&(this.burst<=0&&(this.burst=l?1:a>28?3:a>13?5:11),y&&(!l||r.scoped||a<6)&&s>=r.nextFire&&s>=r.readyAt&&!r.reloading?(r.intent.fire=!r.fireLatch||o.def.auto,r.intent.fire&&--this.burst<=0&&(this.pauseUntil=s+(o.def.auto?Ge(.22,.5):Ge(.12,.3)),Math.random()<.3&&(this.aimHead=Math.random()<this.skill.head))):o.def.auto&&y&&(r.intent.fire=s>=r.nextFire))}aimAt(e,t,i,r){const s=this.a,o=1-Math.exp(-i*r),a=r*.9*i;s.yaw+=Ct(Yl(e,s.yaw)*o*1.4,-a,a),s.pitch+=Ct((t-s.pitch)*o*1.4,-a,a),s.pitch=Ct(s.pitch,-1.4,1.4)}manageWeapon(){const e=this.a,t=this.g,i=e.weapon;if(e.action||e.reloading)return;e.scoped&&(e.intent.alt=!e.altLatch);const r=e.slots.primary;if(e.slot!=="primary"&&r&&r.mag+r.reserve>0&&t.time-this.lostAt>.8){t.selectSlot(e,"primary");return}if(e.slot==="melee"&&!r&&e.slots.secondary.mag+e.slots.secondary.reserve>0){t.selectSlot(e,"secondary");return}i.mag<i.def.mag*.55&&t.time-this.lostAt>1.4&&!e.intent.use&&(e.intent.reload=!0)}}const Jt=4,Us=Math.ceil(tt/Jt),oh=Math.ceil(an/Jt),ri=.5,Hr=.001;class NA{constructor(){this.grid=Array.from({length:Us*oh},()=>[]),this.stamp=new Uint32Array(Rn.length),this.tick=0,this.tmp=[],Rn.forEach((e,t)=>{for(let i=Math.floor(e.z0/Jt);i<=Math.floor((e.z1-Hr)/Jt);i++)for(let r=Math.floor(e.x0/Jt);r<=Math.floor((e.x1-Hr)/Jt);r++)this.grid[i*Us+r].push(t)})}overlap(e,t,i,r,s,o,a=[]){a.length=0,this.tick++;const l=Math.max(0,Math.floor(e/Jt)),c=Math.min(Us-1,Math.floor(r/Jt)),u=Math.max(0,Math.floor(i/Jt)),f=Math.min(oh-1,Math.floor(o/Jt));for(let d=u;d<=f;d++)for(let p=l;p<=c;p++)for(const v of this.grid[d*Us+p]){if(this.stamp[v]===this.tick)continue;this.stamp[v]=this.tick;const _=Rn[v];_.x0<r&&_.x1>e&&_.y0<s&&_.y1>t&&_.z0<o&&_.z1>i&&a.push(_)}return a}body(e,t,i,r=e.y){return this.overlap(e.x-t,r+Hr,e.z-t,e.x+t,r+i,e.z+t,this.tmp)}isFree(e,t,i){return this.body(e,t,i).length===0}move(e,t,i,r){const s=e.pos,o=s.y;let a=0;for(const u of["x","z"]){const f=e.vel[u]*r;if(f===0)continue;const d=s[u];s[u]+=f;const p=this.body(s,t,i);if(!p.length)continue;let v=-1/0,_=1/0,g=-1/0;for(const m of p)v=Math.max(v,m.y1),_=Math.min(_,u==="x"?m.x0:m.z0),g=Math.max(g,u==="x"?m.x1:m.z1);const h=v-s.y;if(e.onGround&&h>0&&h<=ri+Hr&&this.body(s,t,i,v).length===0){s.y=v,a+=h;continue}s[u]=f>0?Math.max(d,_-t-Hr):Math.min(d,g+t+Hr),e.vel[u]=0}const l=e.onGround;s.y+=e.vel.y*r;const c=this.body(s,t,i);if(c.length)e.vel.y<=0?(s.y=Math.max(...c.map(u=>u.y1)),e.onGround=!0):(s.y=Math.min(...c.map(u=>u.y0))-i-Hr,e.onGround=!1),e.vel.y=0;else if(e.onGround=!1,l&&e.vel.y<=0){const u=this.body(s,t,ri,s.y-ri);if(u.length){const f=Math.max(...u.map(d=>d.y1));f<=o+ri&&(a+=f-s.y,s.y=f,e.vel.y=0,e.onGround=!0)}}return a}raycast(e,t,i){this.tick++;let r=Math.floor(e.x/Jt),s=Math.floor(e.z/Jt);const o=t.x>0?1:-1,a=t.z>0?1:-1,l=1/t.x,c=1/t.y,u=1/t.z;let f=t.x===0?1/0:((r+(o>0?1:0))*Jt-e.x)*l,d=t.z===0?1/0:((s+(a>0?1:0))*Jt-e.z)*u;const p=Math.abs(Jt*l),v=Math.abs(Jt*u);let _=null,g=i,h=0,m=0,x=0,y=-1;const C=(T,A,R,E,M,P)=>{if(A===0)return T>E&&T<M;let V=(E-T)*R,B=(M-T)*R;if(V>B){const $=V;V=B,B=$}return V>m&&(m=V,y=P),B<x&&(x=B),m<=x};for(;r>=0&&s>=0&&r<Us&&s<oh;){for(const T of this.grid[s*Us+r]){if(this.stamp[T]===this.tick)continue;this.stamp[T]=this.tick;const A=Rn[T];m=0,x=g,y=-1,C(e.x,t.x,l,A.x0,A.x1,0)&&C(e.y,t.y,c,A.y0,A.y1,1)&&C(e.z,t.z,u,A.z0,A.z1,2)&&y>=0&&m<g&&(g=m,_=A,h=y)}if(Math.min(f,d)>=g)break;f<d?(r+=o,f+=p):(s+=a,d+=v)}return _?{t:g,box:_,nx:h===0?-Math.sign(t.x):0,ny:h===1?-Math.sign(t.y):0,nz:h===2?-Math.sign(t.z):0}:null}los(e,t){const i=t.x-e.x,r=t.y-e.y,s=t.z-e.z,o=Math.hypot(i,r,s);return o<.01?!0:!this.raycast(e,{x:i/o,y:r/o,z:s/o},o)}}const Vr=tt*an,UA=2.2;class FA{constructor(){this.n=[],this.k=[]}get size(){return this.n.length}push(e,t){let i=this.n.length;for(this.n.push(e),this.k.push(t);i>0;){const r=i-1>>1;if(this.k[r]<=t)break;this.n[i]=this.n[r],this.k[i]=this.k[r],i=r}this.n[i]=e,this.k[i]=t}pop(){const e=this.n[0],t=this.n.pop(),i=this.k.pop(),r=this.n.length;if(r){let s=0;for(;;){let o=s*2+1;if(o>=r||(o+1<r&&this.k[o+1]<this.k[o]&&o++,this.k[o]>=i))break;this.n[s]=this.n[o],this.k[s]=this.k[o],s=o}this.n[s]=t,this.k[s]=i}return e}}class kA{constructor(e){this.h=new Float32Array(Vr).fill(NaN),this.near=new Float32Array(Vr),this.g=new Float32Array(Vr),this.from=new Int32Array(Vr),this.seen=new Uint32Array(Vr),this.closed=new Uint32Array(Vr),this.run=0;for(let t=0;t<an;t++)for(let i=0;i<tt;i++){const r=yi(i,t);Number.isNaN(r)||e.overlap(i+.1,r+.02,t+.1,i+.9,r+1.8,t+.9).length===0&&(this.h[t*tt+i]=r)}for(let t=0;t<Vr;t++){if(Number.isNaN(this.h[t]))continue;let i=0;for(const r of[-1,1,-tt,tt])Number.isNaN(this.h[t+r]??NaN)&&i++;this.near[t]=i*.45}}walkable(e,t){return e>=0&&t>=0&&e<tt&&t<an&&!Number.isNaN(this.h[Math.floor(t)*tt+Math.floor(e)])}nearest(e){const t=Math.floor(e.x),i=Math.floor(e.z);let r=-1,s=1/0;for(let o=0;o<=4&&r<0;o++)for(let a=i-o;a<=i+o;a++)for(let l=t-o;l<=t+o;l++){if(!this.walkable(l,a))continue;const c=(l+.5-e.x)**2+(a+.5-e.z)**2+(this.h[a*tt+l]-e.y)**2*2;c<s&&(s=c,r=a*tt+l)}return r}canStep(e,t,i=UA){const r=this.h[t]-this.h[e];return r<=ri&&r>=-i}find(e,t,i=0){const r=this.nearest(e),s=this.nearest(t);if(r<0||s<0)return null;const o=++this.run,a=s%tt,l=Math.floor(s/tt),c=new FA;for(this.g[r]=0,this.seen[r]=o,this.from[r]=-1,c.push(r,0);c.size;){const u=c.pop();if(this.closed[u]===o)continue;if(this.closed[u]=o,u===s){const p=[];for(let v=s;v>=0;v=this.from[v])p.push({x:v%tt+.5,y:this.h[v],z:Math.floor(v/tt)+.5});return p.reverse()}const f=u%tt,d=Math.floor(u/tt);for(let p=-1;p<=1;p++)for(let v=-1;v<=1;v++){if(!v&&!p||!this.walkable(f+v,d+p))continue;const _=u+v+p*tt;if(this.closed[_]===o||!this.canStep(u,_))continue;if(v&&p){const m=u+v,x=u+p*tt;if(!this.canStep(u,m,ri)||!this.canStep(u,x,ri)||!this.canStep(m,_,ri)||!this.canStep(x,_,ri))continue}const g=this.h[u]-this.h[_]>ri?3:0,h=this.g[u]+(v&&p?1.414:1)+this.near[_]+g+(i?nt(_%997,i)*.35:0);(this.seen[_]!==o||h<this.g[_])&&(this.g[_]=h,this.seen[_]=o,this.from[_]=u,c.push(_,h+Math.hypot(a-f-v,l-d-p)))}}return null}clear(e,t){const i=t.x-e.x,r=t.z-e.z,s=Math.hypot(i,r);if(s<.01)return!0;const o=-r/s*.42,a=i/s*.42,l=Math.ceil(s/.25);for(const c of[-1,1]){let u=-1;for(let f=0;f<=l;f++){const d=e.x+i*f/l+o*c,p=e.z+r*f/l+a*c;if(!this.walkable(d,p))return!1;const v=Math.floor(p)*tt+Math.floor(d);if(u>=0&&u!==v&&Math.abs(this.h[v]-this.h[u])>ri)return!1;u=v}}return!0}}const At={tick:1/64,freeze:5,round:105,post:5.5,fuse:40,plant:3.2,defuse:6,win:8,half:7,blast:17},zA=15.5,OA=5.75,BA=["砂砾","余烬","驼铃","赭石","焰尾"],HA=["铜绿","潮汐","石榴","灯塔","孔雀"];class VA{constructor(){this.world=new NA,this.nav=new kA(this.world),this.actors=[],this.time=0,this.phase="idle",this.phaseEnd=0,this.round=0,this.pistol=!1,this.score={T:0,CT:0},this.bomb={mode:"carried",carrier:-1,pos:Be(),at:0,explodeAt:0,site:null,nextBeep:0},this.meId=0,this.controlled=0,this.spectating=0,this.cfg={team:"T",mode:"match",difficulty:"normal",pistolArmor:!1,pistolHeavy:!1},this.loadout={primary:"kr7",secondary:null},this.minds={T:new H0(this,"T"),CT:new H0(this,"CT")},this.autopilot=!1,this.nextSpot=0,this.subs=new Set}on(e){return this.subs.add(e),()=>{this.subs.delete(e)}}emit(e){for(const t of this.subs)t(e)}get me(){return this.actors[this.controlled]}get body(){return this.actors[this.meId]}isBot(e){return this.autopilot||e.id!==this.controlled}alive(e){return this.actors.filter(t=>t.team===e&&t.alive)}start(e){this.cfg={...e},this.score={T:0,CT:0},this.round=0,this.loadout={primary:e.team==="T"?"kr7":"vx4",secondary:null};const t={T:Jr([...BA]),CT:Jr([...HA])};this.actors=[];for(let i=0;i<10;i++){const r=i<5?e.team:R0(e.team),s=new XT(i,i===0?"你":t[r].pop(),r);s.brain=new IA(this,s),this.actors.push(s)}this.newRound()}newRound(){if(this.round++,this.round===At.half+1){for(const i of this.actors)i.team=R0(i.team);this.score={T:this.score.CT,CT:this.score.T},this.loadout={primary:this.body.team==="T"?"kr7":"vx4",secondary:null}}const e=this.cfg.mode;this.pistol=e==="pistol"||e==="match"&&(this.round===1||this.round===At.half+1),this.controlled=this.spectating=this.meId;for(const i of["T","CT"]){const r=Jr([...pA[i]]);this.actors.filter(s=>s.team===i).forEach((s,o)=>this.spawn(s,r[o]))}const t=$s(this.alive("T"));t.hasBomb=!0,this.bomb={mode:"carried",carrier:t.id,pos:Be(),at:0,explodeAt:0,site:null,nextBeep:0},this.minds.T.plan(),this.minds.CT.plan(),this.phase="freeze",this.phaseEnd=this.time+At.freeze,this.emit({t:"round",n:this.round,pistol:this.pistol})}spawn(e,t){e.pos={...t},e.prev={...t},e.vel=Be(),e.yaw=zn(t,Be(48,0,38)),e.pitch=0,Object.assign(e,{onGround:!0,crouch:0,stepOffset:0,hp:100,alive:!0,readyAt:0,nextFire:0,reloadStart:0,reloadEnd:0,bloom:0,punchP:0,punchY:0,shots:0,scoped:!1,rescope:!1,hasBomb:!1,action:null,actionT:0,lastSeenByEnemy:-9,hurtAt:-9,intent:Ra()}),this.equip(e),e.brain.reset()}equip(e){const t=e.team==="T"?"wren":"hush";if(this.pistol)e.armor=this.cfg.pistolArmor?50:0,e.helmet=!1,e.slots={primary:null,secondary:qr(this.cfg.pistolHeavy?"basilisk":t),melee:qr("fang")},e.slot="secondary";else{e.armor=100,e.helmet=!0;const i=e.id===this.meId&&!this.autopilot,r=i?this.loadout.primary:Math.random()<.18?"lr90":e.team==="T"?"kr7":"vx4",s=i&&this.loadout.secondary?this.loadout.secondary:!i&&Math.random()<.2?"basilisk":t;e.slots={primary:qr(r),secondary:qr(s),melee:qr("fang")},e.slot="primary"}e.lastSlot=e.slot==="primary"?"secondary":"melee"}setLoadout(e,t){return this.loadout={primary:e,secondary:t},this.phase==="freeze"&&!this.pistol&&this.body.alive&&this.controlled===this.meId?(this.equip(this.body),this.emit({t:"draw",id:this.meId,pos:this.body.pos}),!0):!1}get canBuy(){return this.phase==="freeze"&&!this.pistol}endRound(e,t){if(this.phase!=="live")return;this.score[e]++;const i=this.score[e]>=At.win;this.phase="post",this.phaseEnd=this.time+At.post,this.emit({t:"end",winner:e,reason:t,matchOver:i})}checkEnd(){if(this.phase!=="live")return;const e=this.bomb.mode==="planted";this.alive("CT").length?!this.alive("T").length&&!e?this.endRound("CT","elim"):!e&&this.time>=this.phaseEnd&&this.endRound("CT","time"):this.endRound("T","elim")}tick(e){if(!(this.phase==="idle"||this.phase==="over")){if(this.time+=e,this.phase==="freeze"&&this.time>=this.phaseEnd)this.phase="live",this.phaseEnd=this.time+At.round,this.emit({t:"live"});else if(this.phase==="post"&&this.time>=this.phaseEnd){if(Math.max(this.score.T,this.score.CT)>=At.win){this.phase="over";return}this.newRound();return}for(const t of this.actors)t.prev.x=t.pos.x,t.prev.y=t.pos.y,t.prev.z=t.pos.z,t.alive&&this.isBot(t)&&t.brain.update(e);for(const t of this.actors)t.alive&&this.updateActor(t,e);this.separate(),!this.me.alive&&this.spectating===this.controlled&&this.time>this.me.diedAt+1.2&&this.cycleSpectate(1),this.time>this.nextSpot&&(this.nextSpot=this.time+.12,this.spotForPlayer()),this.updateBomb(e),this.checkEnd()}}updateActor(e,t){const i=e.intent,r=this.phase==="freeze";this.updateAction(e,t);const s=r||e.action!==null,o=i.crouch||e.action!==null?1:0;o>e.crouch?e.crouch=Math.min(1,e.crouch+t*7):o<e.crouch&&this.world.isFree(e.pos,Pl,1.8)&&(e.crouch=Math.max(0,e.crouch-t*7));let a=s?0:i.fwd,l=s?0:i.side;const c=Math.hypot(a,l);c>1&&(a/=c,l/=c);const u=e.weapon.def.speed*(e.scoped?.45:1)*(1-.6*e.crouch)*(i.walk?.5:1),f=Math.sin(e.yaw),d=Math.cos(e.yaw),p=(-f*a+d*l)*u,v=(-d*a-f*l)*u,_=e.onGround?1-Math.exp(-t*(c>0?11:13)):1-Math.exp(-t*1.6);e.vel.x+=(p-e.vel.x)*_,e.vel.z+=(v-e.vel.z)*_,i.jump&&e.onGround&&!s&&(e.vel.y=OA,e.onGround=!1,this.emit({t:"step",id:e.id,pos:{...e.pos},loud:.7})),e.vel.y-=zA*t;const g=e.onGround,h=e.vel.y;e.stepOffset+=this.world.move(e,Pl,e.height,t),e.stepOffset*=Math.exp(-t*14),!(!g&&e.onGround&&h<-3&&(this.emit({t:"land",id:e.id,pos:{...e.pos}}),h<-9.5&&this.damage(e,e,Math.round((-h-9.5)*12),"leg","坠落",!1),!e.alive))&&(e.onGround&&(e.stepDist+=e.speed2D*t,e.stepDist>2.1&&(e.stepDist=0,e.speed2D>2.9&&(this.emit({t:"step",id:e.id,pos:{...e.pos},loud:1}),this.hear(e,13)))),this.updateWeapon(e,t,r))}selectSlot(e,t){!e.slots[t]||e.slot===t||e.action||(e.lastSlot=e.slot,e.slot=t,e.readyAt=this.time+e.weapon.def.draw,e.reloadEnd=0,e.bloom=0,e.rescope=!1,this.setScope(e,!1),this.emit({t:"draw",id:e.id,pos:e.pos}))}setScope(e,t){e.scoped!==t&&(e.scoped=t,this.emit({t:"scope",id:e.id,on:t}))}updateWeapon(e,t,i){const r=e.weapon,s=r.def,o=e.intent,a=this.time-e.lastShot<60/s.rpm+.06;e.bloom=Math.max(0,e.bloom-s.spread.recover*t*(a?.25:1));const l=Math.exp(-t*(a?1.4:7));if(e.punchP*=l,e.punchY*=l,a||(e.shots=0),e.reloading&&this.time>=e.reloadEnd){const f=Math.min(s.mag-r.mag,r.reserve);r.mag+=f,r.reserve-=f,e.reloadEnd=0}const c=o.alt&&!e.altLatch;e.altLatch=o.alt;const u=o.fire&&(s.auto||!e.fireLatch);if(o.fire||(e.fireLatch=!1),!(e.action||this.time<e.readyAt)&&(s.scope&&(c&&!e.reloading&&(this.setScope(e,!e.scoped),e.rescope=!1),e.rescope&&this.time>=e.nextFire&&!e.reloading&&r.mag>0&&(e.rescope=!1,this.setScope(e,!0))),(o.reload||r.mag===0&&this.time>e.nextFire)&&this.reload(e),!(i||e.reloading||this.time<e.nextFire))){if(s.slot==="melee"){(o.fire||o.alt)&&this.melee(e,!o.fire);return}if(u){if(e.fireLatch=!0,r.mag<=0){e.nextFire=this.time+.3,this.emit({t:"dry",id:e.id,pos:e.pos});return}this.fire(e)}}}reload(e){const t=e.weapon;e.reloading||t.def.slot==="melee"||t.mag>=t.def.mag||t.reserve<=0||(e.reloadStart=this.time,e.reloadEnd=this.time+t.def.reload,e.rescope=!1,this.setScope(e,!1),this.emit({t:"reload",id:e.id,pos:e.pos,dur:t.def.reload}))}fire(e){const t=e.weapon,i=t.def;t.mag--,e.nextFire=this.time+60/i.rpm;const r=e.eye(),s=e.spread(),o=Math.random()*Math.PI*2,a=Math.sqrt(Math.random())*s,l=Fi(e.yaw+e.punchY+Math.cos(o)*a,Ct(e.pitch+e.punchP+Math.sin(o)*a,-1.55,1.55)),c=this.world.raycast(r,l,200);let u=c?c.t:200,f=null,d="chest";for(const g of this.actors){if(!g.alive||g.team===e.team)continue;const h=P0(g,r,l,u);h&&(u=h.t,f=g,d=h.group)}const p=Be(r.x+l.x*u,r.y+l.y*u,r.z+l.z*u);this.emit({t:"shot",id:e.id,weapon:i,from:r,to:p,hitWorld:!!c&&!f,n:c?Be(c.nx,c.ny,c.nz):Be(0,1,0)}),e.shots++;const v=Math.min(1,.55+e.shots*.12),_=i.recoil.up*9;e.punchP=Math.min(_,e.punchP+i.recoil.up*v),e.punchY+=i.recoil.side*(e.shots<4?Ge(-.35,.35):Math.sin(e.shots*.72)+Ge(-.4,.4)),e.bloom=Math.min(i.spread.max,e.bloom+i.spread.shot),e.lastShot=this.time,e.scoped&&(this.setScope(e,!1),e.rescope=!0),this.hear(e,i.id==="hush"?16:42),f&&this.damage(f,e,i.damage*C0[d]*Math.pow(i.falloff,u/25),d,i.name,d==="head",i.armorPen,p)}melee(e,t){const i=e.weapon.def,r=e.eye();e.nextFire=this.time+(t?1:60/i.rpm),e.lastShot=this.time,this.emit({t:"swing",id:e.id,pos:r,heavy:t});let s=null;for(const u of[0,-.18,.18,-.34,.34]){const f=Fi(e.yaw+u,e.pitch),d=this.world.raycast(r,f,i.range);for(const p of this.actors){if(!p.alive||p.team===e.team)continue;const v=P0(p,r,f,d?d.t:i.range);v&&(!s||v.t<s.t)&&(s={e:p,t:v.t,group:v.group})}if(s)break}if(!s)return;const o=Fi(s.e.yaw,0),a=Fi(e.yaw,0),l=o.x*a.x+o.z*a.z>.55,c=(t?70:i.damage)*(l?2.4:1)*C0[s.group];this.damage(s.e,e,c,s.group,i.name,s.group==="head",i.armorPen,s.e.chest())}damage(e,t,i,r,s,o,a=1,l=e.chest()){if(!e.alive||this.phase==="freeze")return;let c=i;const u=e.armor>0&&a<1&&r!=="leg"&&(r!=="head"||e.helmet);if(u){const f=Math.min(i*(1-a),e.armor*2);c=i-f,e.armor=Math.max(0,Math.round(e.armor-f*.5))}c=Math.max(1,Math.round(c)),e.hp-=c,e.hurtAt=this.time,this.emit({t:"hit",id:e.id,by:t.id,pos:l,group:r,damage:c,armored:u}),t!==e&&e.brain.onHurt(t),e.hp<=0&&this.kill(e,t,s,o)}kill(e,t,i,r){e.hp=0,e.alive=!1,e.deaths++,e.diedAt=this.time,e.scoped=!1,e.action=null,e.reloadEnd=0;const s=On(e.pos,t.pos)||1;e.deathDir=Be((e.pos.x-t.pos.x)/s,0,(e.pos.z-t.pos.z)/s),t!==e&&t.kills++,this.emit({t:"kill",id:e.id,by:t.id,weapon:i,head:r}),e.hasBomb&&this.dropBomb(e),e.id===this.controlled?this.spectating=e.id:e.id===this.spectating&&this.cycleSpectate(1)}hear(e,t){for(const i of this.actors)i.alive&&i.team!==e.team&&xi(i.pos,e.pos)<t&&i.brain.onHear(e.pos)}cycleSpectate(e){const t=this.body.team;let i=this.alive(t);if(i.length||(i=this.actors.filter(s=>s.alive)),!i.length)return;const r=i.findIndex(s=>s.id===this.spectating);this.spectating=i[(r+e+i.length)%i.length].id}get canTakeover(){const e=this.actors[this.spectating];return!this.me?.alive&&!!e?.alive&&e.team===this.body.team&&this.phase==="live"}takeover(){if(!this.canTakeover)return!1;const e=this.actors[this.spectating];return e.intent=Ra(),e.punchP=e.punchY=0,this.controlled=e.id,!0}get view(){return this.me?.alive?this.me:this.actors[this.spectating]}spotForPlayer(){const e=this.me;if(!(this.autopilot||!e.alive||this.phase!=="live"))for(const t of this.actors)t.alive&&t.team!==e.team&&e.brain.canSee(t)&&this.minds[e.team].report(t)}canPlant(e){return this.phase==="live"&&e.hasBomb&&e.onGround&&O0(e.pos)!==null}canDefuse(e){return this.phase==="live"&&e.team==="CT"&&this.bomb.mode==="planted"&&xi(e.pos,this.bomb.pos)<1.7}dropBomb(e){if(!e.hasBomb)return;e.hasBomb=!1,e.action=null;const t=e.alive?Fi(e.yaw,0):Be(),i={x:e.pos.x+t.x*1.2,y:e.pos.y,z:e.pos.z+t.z*1.2},r=this.world.isFree({...i,y:i.y+.1},.2,.4)&&this.world.los(e.chest(),{...i,y:i.y+.3})?i:{...e.pos},s=this.world.raycast({...r,y:r.y+.5},Be(0,-1,0),12);this.bomb={...this.bomb,mode:"dropped",carrier:e.id,pos:{...r,y:s?r.y+.5-s.t:r.y},at:this.time},this.emit({t:"bombDrop",id:e.id,pos:this.bomb.pos})}updateAction(e,t){const i=e.intent.use&&!e.reloading?this.canPlant(e)?"plant":this.canDefuse(e)?"defuse":null:null;if(i!==e.action&&(e.action=i,e.actionT=0,i&&(this.setScope(e,!1),this.emit({t:i==="plant"?"plantStart":"defuseStart",id:e.id,pos:{...e.pos}}),i==="defuse"&&this.hear(e,18))),!!e.action)if(e.actionT+=t,e.action==="plant"&&e.actionT>=At.plant){e.action=null,e.hasBomb=!1;const r=Fi(e.yaw,0),s={x:e.pos.x+r.x*.45,y:e.pos.y,z:e.pos.z+r.z*.45};this.bomb={mode:"planted",carrier:e.id,pos:this.world.isFree(s,.15,.3)?s:{...e.pos},at:this.time,explodeAt:this.time+At.fuse,site:O0(e.pos),nextBeep:this.time+1},this.emit({t:"planted",id:e.id,pos:this.bomb.pos}),this.minds.T.onPlanted(),this.minds.CT.onPlanted()}else e.action==="defuse"&&e.actionT>=At.defuse&&(e.action=null,this.bomb.mode="defused",this.emit({t:"defused",id:e.id,pos:this.bomb.pos}),this.endRound("CT","defuse"))}updateBomb(e){const t=this.bomb;if(t.mode==="carried"){const i=this.actors[t.carrier];t.pos={...i.pos}}else if(t.mode==="dropped"){for(const i of this.actors)if(!(!i.alive||i.team!=="T"||xi(i.pos,t.pos)>1.1)&&!(i.id===t.carrier&&this.time-t.at<1.5)){i.hasBomb=!0,t.mode="carried",t.carrier=i.id,this.emit({t:"bombPick",id:i.id,pos:{...i.pos}});break}}else if(t.mode==="planted"){if(this.time>=t.nextBeep){const i=t.explodeAt-this.time;t.nextBeep=this.time+Ct(i/At.fuse,.1,1),this.emit({t:"beep",id:-1,pos:t.pos})}if(this.time>=t.explodeAt){t.mode="exploded",this.emit({t:"exploded",id:-1,pos:t.pos}),this.endRound("T","bomb");const i=this.actors[t.carrier];for(const r of this.actors){const s=xi(r.pos,t.pos);r.alive&&s<At.blast&&this.damage(r,r.id===i.id?r:i,260*Math.pow(1-s/At.blast,1.3),"chest","C4",!1,.8)}}}}separate(){for(let e=0;e<10;e++)for(let t=e+1;t<10;t++){const i=this.actors[e],r=this.actors[t];if(!i.alive||!r.alive||Math.abs(i.pos.y-r.pos.y)>1.6)continue;const s=r.pos.x-i.pos.x,o=r.pos.z-i.pos.z,a=Math.hypot(s,o),l=Pl*1.9;if(a>=l)continue;const c=a>.01?s/a:1,u=a>.01?o/a:0,f=(l-a)*.25;for(const[d,p]of[[i,-1],[r,1]])if(!d.action)for(const[v,_]of[[1,.8],[0,1],[1,0]]){const g={x:d.pos.x+(c*v-u*_)*f*p,y:d.pos.y,z:d.pos.z+(u*v+c*_)*f*p};if(this.world.isFree(g,Pl,d.height)){d.pos.x=g.x,d.pos.z=g.z;break}}}}}const GA=["Tab","Space","ControlLeft","KeyS","KeyD","KeyE","KeyR","KeyF"];class WA{constructor(e,t){this.canvas=e,this.keys=new Set,this.taps=new Set,this.held=new Set,this.locked=!1,this.fallback=!1,this.ac=new AbortController;const i={signal:this.ac.signal},r=s=>{this.keys.add(s),this.taps.add(s),t.key(s)};window.addEventListener("keydown",s=>{t.active()&&((GA.includes(s.code)||s.ctrlKey&&s.code==="KeyW")&&s.preventDefault(),s.repeat||r(s.code))},i),window.addEventListener("keyup",s=>{this.keys.delete(s.code),s.code==="Tab"&&t.key("-Tab")},i),window.addEventListener("blur",()=>this.clear(),i),window.addEventListener("beforeunload",s=>{t.active()&&s.preventDefault()},i),document.addEventListener("mousemove",s=>{t.active()&&(this.locked||this.fallback)&&t.look(s.movementX,s.movementY)},i),window.addEventListener("mousedown",s=>{t.active()&&(this.locked||this.fallback)&&r(`Mouse${s.button}`)},i),window.addEventListener("mouseup",s=>{this.keys.delete(`Mouse${s.button}`)},i),window.addEventListener("contextmenu",s=>s.preventDefault(),i),window.addEventListener("wheel",s=>{t.active()&&t.wheel(Math.sign(s.deltaY))},{signal:this.ac.signal,passive:!0}),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===e,this.locked||this.clear(),t.lock(this.locked)},i)}sample(){this.held=new Set([...this.keys,...this.taps]),this.taps.clear()}on(...e){return e.some(t=>this.held.has(t))}async lock(){try{await this.canvas.requestPointerLock(),this.fallback=!1}catch{this.fallback=!0}}unlock(){document.pointerLockElement&&document.exitPointerLock()}clear(){this.keys.clear(),this.taps.clear()}dispose(){this.ac.abort(),this.unlock()}}function XA(n){let e=n;const t=new Set,i=()=>e,r=a=>{for(const l in a)if(!Object.is(a[l],e[l])){e={...e,...a},t.forEach(c=>c());return}},s=a=>(t.add(a),()=>{t.delete(a)});return{get:i,set:r,use:a=>bn.useSyncExternalStore(s,()=>a(e))}}const se=XA({screen:"menu",paused:!1,showScore:!1,showBuy:!1,settings:{team:"T",mode:"match",difficulty:"normal",pistolArmor:!1,pistolHeavy:!1,sens:1,volume:.6,high:!0},phase:"idle",round:0,pistol:!1,clock:0,scoreT:0,scoreCT:0,aliveT:5,aliveCT:5,hp:100,armor:0,helmet:!1,team:"T",alive:!0,weapon:"wren",mag:0,reserve:0,magMax:1,slot:"secondary",primary:null,secondary:"wren",reload:0,scoped:!1,zone:"",hasBomb:!1,bombMode:"carried",bombLeft:0,action:null,actionT:0,hint:"",specName:"",takenOver:"",canTake:!1,buyPrimary:"kr7",buySecondary:null,canBuy:!1,feed:[],banner:null,hit:null,hurt:null,rows:[],endReason:null,winner:null,bodyTeam:"T"}),V0=["primary","secondary","melee"],jA={elim:"敌方全员出局",bomb:"C4 已引爆",defuse:"C4 已拆除",time:"时间耗尽"};class YA{constructor(e){this.canvas=e,this.game=new VA,this.raf=0,this.last=0,this.acc=0,this.hudAt=0,this.seq=0,this.bannerUntil=0,this.frame=t=>{this.raf=requestAnimationFrame(this.frame);const i=Math.min(.1,(t-this.last)/1e3||0);this.last=t;const r=se.get(),s=this.game;if(r.screen==="menu"||s.phase==="idle"){this.renderer.frameMenu(t/1e3,i);return}if(!r.paused&&r.screen==="game"){for(this.acc+=i;this.acc>=At.tick;)this.applyInput(),s.tick(At.tick),this.acc-=At.tick;s.phase==="over"&&(se.set({screen:"over"}),this.input.unlock())}this.renderer.frame(this.acc/At.tick,r.paused?0:i),this.hudAt+=i,this.hudAt>1/15&&(this.hudAt=0,this.publish(!1))},this.game.on(t=>this.onEvent(t)),this.renderer=new CA(e,this.game),this.sfx=new b1(this.game),this.input=new WA(e,{active:()=>se.get().screen==="game"&&!se.get().paused,look:(t,i)=>this.look(t,i),key:t=>this.key(t),wheel:t=>this.wheel(t),lock:t=>{!t&&se.get().screen==="game"&&se.set({paused:!0,showScore:!1,showBuy:!1})}}),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(e.parentElement),this.applySettings(),this.resize(),this.raf=requestAnimationFrame(this.frame)}resize(){const e=this.canvas.parentElement;this.renderer.resize(e.clientWidth,e.clientHeight)}dispose(){cancelAnimationFrame(this.raf),this.ro.disconnect(),this.input.dispose(),this.sfx.dispose(),this.renderer.dispose()}applySettings(){const e=se.get().settings;this.sfx.setVolume(e.volume),this.renderer.setQuality(e.high),this.resize()}start(){this.sfx.unlock(),se.set({screen:"game",paused:!1,feed:[],hit:null,hurt:null}),this.game.start(se.get().settings),this.acc=0,this.publish(!0),this.input.lock()}resume(){this.sfx.unlock(),this.input.clear(),se.set({paused:!1}),this.input.lock()}toMenu(){this.game.phase="idle",this.input.unlock(),se.set({screen:"menu",paused:!1})}look(e,t){const i=this.game.me;if(!i?.alive||Math.abs(e)>600||Math.abs(t)>600)return;const r=.0021*se.get().settings.sens*(i.scoped?.24:1);i.yaw-=e*r,i.pitch=Ct(i.pitch-t*r,-1.54,1.54),this.renderer.vm.look(e,t)}wheel(e){const t=this.game.me;if(!t?.alive){this.game.cycleSpectate(e);return}const i=V0.filter(r=>t.slots[r]);this.game.selectSlot(t,i[(i.indexOf(t.slot)+e+i.length)%i.length])}key(e){const t=this.game,i=t.me;if(e==="Tab"){se.set({showScore:!0});return}if(e==="-Tab"){se.set({showScore:!1});return}if(e==="KeyP"||e==="Escape"){this.input.locked?this.input.unlock():se.set({paused:!0});return}if(e==="KeyB"){se.set({showBuy:!se.get().showBuy&&t.canBuy});return}if(!i.alive){(e==="Mouse0"||e==="Mouse2")&&t.cycleSpectate(e==="Mouse0"?1:-1),e==="KeyF"&&t.takeover()&&this.banner(`已接管 ${t.me.name}`,"你现在操控这名队友","info",2);return}if(se.get().showBuy&&/^Digit[1-6]$/.test(e)){const r=+e[5],{primary:s,secondary:o}=t.loadout,a=["kr7","vx4","lr90"],l=["wren","hush","basilisk"];t.setLoadout(r<4?a[r-1]:s,r>3?l[r-4]:o);return}/^Digit[1-3]$/.test(e)&&t.selectSlot(i,V0[+e[5]-1]),e==="KeyQ"&&t.selectSlot(i,i.lastSlot),e==="KeyG"&&t.dropBomb(i)}applyInput(){const e=this.game.me,t=e.intent,i=(...r)=>this.input.on(...r);this.input.sample(),e.alive&&(t.fwd=+i("KeyW","ArrowUp")-+i("KeyS","ArrowDown"),t.side=+i("KeyD","ArrowRight")-+i("KeyA","ArrowLeft"),t.jump=i("Space"),t.crouch=i("ControlLeft","KeyC"),t.walk=i("ShiftLeft"),t.use=i("KeyE"),t.reload=i("KeyR"),t.fire=i("Mouse0"),t.alt=i("Mouse2"))}publish(e){const t=this.game,i=t.view,r=t.me,s=i.weapon,o=t.bomb,a=t.time,l=se.get(),c=t.phase==="live",u=t.canPlant(r);let f="";r.alive&&c&&!r.action&&(u?f="按住 E 安放 C4":t.canDefuse(r)?f="按住 E 拆除 C4":r.hasBomb&&(f="你携带着 C4：前往 A 点或 B 点（G 丢弃）")),se.set({phase:t.phase,round:t.round,pistol:t.pistol,clock:Math.max(0,Math.ceil(t.phaseEnd-a)),scoreT:t.score.T,scoreCT:t.score.CT,aliveT:t.alive("T").length,aliveCT:t.alive("CT").length,hp:Math.max(0,Math.round(i.hp)),armor:i.armor,helmet:i.helmet,team:i.team,bodyTeam:t.body.team,alive:r.alive,weapon:s.def.id,mag:s.mag,reserve:s.reserve,magMax:s.def.mag,slot:i.slot,primary:i.slots.primary?.def.id??null,secondary:i.slots.secondary?.def.id??null,reload:i.reloading?Ct((a-i.reloadStart)/(i.reloadEnd-i.reloadStart),0,1):0,zone:W_(i.pos)?.name??"",hasBomb:i.hasBomb,bombMode:o.mode,bombLeft:o.mode==="planted"?Math.ceil(o.explodeAt-a):0,action:i.action,actionT:i.action?i.actionT/(i.action==="plant"?At.plant:At.defuse):0,hint:f,specName:r.alive||i===r?"":i.name,takenOver:r.alive&&t.controlled!==t.meId?r.name:"",canTake:t.canTakeover,buyPrimary:t.loadout.primary,buySecondary:t.loadout.secondary,canBuy:t.canBuy,showBuy:l.showBuy&&t.canBuy,feed:l.feed.some(d=>a-d.at>6)?l.feed.filter(d=>a-d.at<=6):l.feed,banner:l.banner&&a>this.bannerUntil?null:l.banner}),(e||l.showScore||t.phase==="over")&&se.set({rows:t.actors.map(d=>({id:d.id,name:d.name,team:d.team,kills:d.kills,deaths:d.deaths,alive:d.alive,bomb:d.hasBomb&&d.team===t.body.team,you:d.id===t.meId}))})}banner(e,t,i,r){this.bannerUntil=this.game.time+r,se.set({banner:{id:++this.seq,title:e,sub:t,tone:i}})}onEvent(e){const t=this.game;switch(e.t){case"kill":{const i=t.actors[e.by],r=t.actors[e.id];se.set({feed:[...se.get().feed,{id:++this.seq,killer:e.by===e.id?"":i.name,victim:r.name,kt:i.team,vt:r.team,weapon:e.weapon,head:e.head,mine:e.by===t.controlled||e.id===t.meId,at:t.time}].slice(-6)}),e.by===t.controlled&&e.id!==e.by&&se.set({hit:{n:++this.seq,group:e.head?"head":"chest",kill:!0}});break}case"hit":if(e.by===t.controlled&&e.id!==e.by&&se.set({hit:{n:++this.seq,group:e.group,kill:!1}}),e.id===t.controlled&&e.by!==e.id){const i=t.me;se.set({hurt:{n:++this.seq,angle:Yl(zn(i.pos,t.actors[e.by].pos),i.yaw)}})}break;case"round":{se.set({feed:[],hurt:null,hit:null,showBuy:!e.pistol,winner:null});const i=t.body.team==="T"?"攻方 · 余烬商队":"守方 · 铜绿卫",r=e.n===At.half+1?"攻守互换 — ":"";this.banner(e.pistol?`第 ${e.n} 回合 · 手枪局`:`第 ${e.n} 回合`,`${r}${i}${t.body.hasBomb?" — C4 在你手上":""}`,t.body.team,4);break}case"planted":this.banner("C4 已安放",`${t.bomb.site} 点 · ${At.fuse} 秒后引爆`,"T",3);break;case"bombPick":e.id===t.controlled&&this.banner("你拾取了 C4","","info",2);break;case"end":se.set({winner:e.winner,endReason:e.reason}),this.banner(e.winner===t.body.team?"回合胜利":"回合失利",`${e.winner==="T"?"攻方":"守方"}获胜 — ${jA[e.reason]}`,e.winner,At.post);break}}}const et=2.75,Wf=tt*et,Xf=an*et,$A={T:"#ff9a4d",CT:"#4fd6c2"};function qA(n){const e=document.createElement("canvas");e.width=Wf*n,e.height=Xf*n;const t=e.getContext("2d");t.scale(n,n);for(let i=0;i<an;i++)for(let r=0;r<tt;r++){const s=yi(r,i);if(Number.isNaN(s))continue;const o=92+s*34;t.fillStyle=`rgb(${o},${o+4},${o+12})`,t.fillRect(r*et,i*et,et+.4,et+.4),t.fillStyle="rgba(255,240,215,0.75)",Number.isNaN(yi(r-1,i))&&t.fillRect(r*et,i*et,.8,et),Number.isNaN(yi(r+1,i))&&t.fillRect((r+1)*et-.8,i*et,.8,et),Number.isNaN(yi(r,i-1))&&t.fillRect(r*et,i*et,et,.8),Number.isNaN(yi(r,i+1))&&t.fillRect(r*et,(i+1)*et-.8,et,.8)}for(const i of Rn){if(i.kind==="roof")t.fillStyle="rgba(15,22,32,0.42)";else if(i.kind==="gate")t.fillStyle="#e8b04a";else if(i.kind==="crate"||i.kind==="sack"||i.kind==="vat")t.fillStyle="rgba(30,36,48,0.85)";else continue;t.fillRect(i.x0*et,i.z0*et,Math.max(1.5,(i.x1-i.x0)*et),(i.z1-i.z0)*et)}t.lineWidth=1;for(const i of["A","B"]){const r=X_[i];t.strokeStyle=i==="A"?"#ff6d96":"#6db4ff",t.setLineDash([4,3]),t.strokeRect(r.x0*et,r.z0*et,(r.x1-r.x0)*et,(r.z1-r.z0)*et)}t.textAlign="center",t.textBaseline="middle";for(const i of G_){if(!i.label)continue;const r=i.label==="A"||i.label==="B";t.font=`700 ${r?24:10}px system-ui, sans-serif`,t.fillStyle=r?"rgba(255,255,255,0.5)":"rgba(255,255,255,0.78)",t.fillText(i.label,(i.x0+i.x1)/2*et,(i.id==="long"?62.5:i.id==="tunnel"?11:(i.z0+i.z1)/2)*et)}return e}function KA({engine:n}){const e=bn.useRef(null);return bn.useEffect(()=>{const t=e.current,i=Math.min(2,window.devicePixelRatio||1),r=qA(i);t.width=Wf*i,t.height=Xf*i;const s=t.getContext("2d");let o=0,a=0;const l=()=>{if(o=requestAnimationFrame(l),a++%2)return;const c=n.game;if(!c.actors.length)return;s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,t.width,t.height),s.drawImage(r,0,0),s.scale(i,i);const u=c.body.team;for(const d of c.actors){const p=d.pos.x*et,v=d.pos.z*et,_=d.team===u,g=d===c.view,h=c.time-d.lastSeenByEnemy;if(!_&&(h>1.6||!d.alive))continue;if(s.save(),s.translate(p,v),!d.alive){s.strokeStyle="rgba(255,255,255,0.45)",s.lineWidth=1.5,s.beginPath(),s.moveTo(-3,-3),s.lineTo(3,3),s.moveTo(3,-3),s.lineTo(-3,3),s.stroke(),s.restore();continue}if(!_){s.globalAlpha=h<.4?1:1.6-h,s.fillStyle="#ff3b3b",s.beginPath(),s.arc(0,0,4.2,0,7),s.fill(),s.strokeStyle="#2b0505",s.stroke(),s.restore();continue}s.rotate(-d.yaw),g&&(s.fillStyle="rgba(255,255,255,0.14)",s.beginPath(),s.moveTo(0,0),s.arc(0,0,34,-Math.PI/2-.62,-Math.PI/2+.62),s.fill()),s.fillStyle=g?"#ffffff":$A[d.team],s.strokeStyle="#10151c",s.lineWidth=1;const m=g?6:4.8;s.beginPath(),s.moveTo(0,-m),s.lineTo(m*.72,m*.75),s.lineTo(0,m*.35),s.lineTo(-m*.72,m*.75),s.closePath(),s.fill(),s.stroke(),s.restore()}const f=c.bomb;if(f.mode==="planted"||f.mode!=="exploded"&&f.mode!=="defused"&&(u==="T"||f.mode==="dropped")){const d=f.pos.x*et,p=f.pos.z*et,v=f.mode!=="planted"||Math.sin(c.time*9)>-.2;f.mode==="planted"&&(s.strokeStyle=`rgba(255,70,50,${.8-c.time%1*.8})`,s.lineWidth=2,s.beginPath(),s.arc(d,p,4+c.time%1*14,0,7),s.stroke());const _=f.mode==="carried"?6:0;s.fillStyle=v?"#ffcf3d":"#ff4632",s.strokeStyle="#1b1204",s.lineWidth=1,s.fillRect(d-4+_,p-3-_,8,6),s.strokeRect(d-4+_,p-3-_,8,6)}};return l(),()=>cancelAnimationFrame(o)},[n]),L.jsx("canvas",{ref:e,className:"minimap",style:{width:Wf,height:Xf},"aria-label":"小地图"})}function ZA({engine:n}){const e=bn.useRef(null),t=bn.useRef(null);return bn.useEffect(()=>{let i=0;const r=()=>{i=requestAnimationFrame(r);const s=n.game,o=s.view,a=e.current,l=t.current;if(!o||!a||!l)return;l.style.display=o.scoped&&o.alive?"block":"none",a.style.display=!o.alive||o.weapon.def.scope?"none":"block";const c=Math.tan(o.spread())/Math.tan(Gf*Math.PI/360)*(window.innerHeight/2);a.style.setProperty("--gap",`${Math.min(140,3+c).toFixed(1)}px`),l.style.setProperty("--blur",`${Math.min(7,o.speed2D*1.6).toFixed(1)}px`)};return r(),()=>cancelAnimationFrame(i)},[n]),L.jsxs(L.Fragment,{children:[L.jsxs("div",{ref:t,className:"scope",style:{display:"none"},children:[L.jsx("i",{className:"h"}),L.jsx("i",{className:"v"}),L.jsx("i",{className:"ring"})]}),L.jsxs("div",{ref:e,className:"cross",children:[L.jsx("i",{}),L.jsx("i",{}),L.jsx("i",{}),L.jsx("i",{}),L.jsx("b",{})]})]})}function QA(){const n=se.use(t=>t.hit),e=se.use(t=>t.hurt);return L.jsxs(L.Fragment,{children:[n&&L.jsx("svg",{className:`hitmark ${n.kill?"kill":n.group==="head"?"head":""}`,viewBox:"-20 -20 40 40",children:L.jsx("path",{d:"M-15-15-6-6M15-15 6-6M-15 15-6 6M15 15 6 6"})},`h${n.n}`),e&&L.jsx("div",{className:"hurt",children:L.jsx("i",{style:{transform:`rotate(${-e.angle}rad)`}})},`d${e.n}`)]})}const JA=n=>`${Math.floor(n/60)}:${String(n%60).padStart(2,"0")}`;function eb(){const n=se.use(f=>f.scoreT),e=se.use(f=>f.scoreCT),t=se.use(f=>f.aliveT),i=se.use(f=>f.aliveCT),r=se.use(f=>f.clock),s=se.use(f=>f.phase),o=se.use(f=>f.bombMode),a=se.use(f=>f.bombLeft),l=se.use(f=>f.bodyTeam),c=o==="planted"&&s==="live",u=({n:f,t:d})=>L.jsx("span",{className:`pips ${d}`,children:[0,1,2,3,4].map(p=>L.jsx("i",{className:p<f?"on":""},p))});return L.jsxs("div",{className:"top",children:[L.jsxs("div",{className:`team T ${l==="T"?"mine":""}`,children:[L.jsx(u,{n:t,t:"T"}),L.jsx("span",{children:"攻方"}),L.jsx("b",{children:n})]}),L.jsxs("div",{className:`clock ${c?"bomb":s==="live"&&r<=10?"low":""}`,children:[c?L.jsxs(L.Fragment,{children:[L.jsx("small",{children:"C4"}),a]}):s==="post"?"—":JA(r),s==="freeze"&&L.jsx("em",{children:"准备阶段"})]}),L.jsxs("div",{className:`team CT ${l==="CT"?"mine":""}`,children:[L.jsx("b",{children:e}),L.jsx("span",{children:"守方"}),L.jsx(u,{n:i,t:"CT"})]})]})}function tb(){const n=se.use(e=>e.feed);return L.jsx("ul",{className:"feed","aria-live":"polite",children:n.map(e=>L.jsxs("li",{className:e.mine?"mine":"",children:[e.killer&&L.jsx("span",{className:e.kt,children:e.killer}),L.jsx("em",{children:e.weapon}),e.head&&L.jsx("strong",{children:"爆头"}),L.jsx("span",{className:e.vt,children:e.victim})]},e.id))})}function nb(){const n=se.use(i=>i.hp),e=se.use(i=>i.armor),t=se.use(i=>i.helmet);return L.jsxs("div",{className:`vitals ${n<=25?"low":""}`,children:[L.jsxs("div",{children:[L.jsx("small",{children:"生命"}),L.jsx("b",{children:n}),L.jsx("u",{children:L.jsx("i",{style:{width:`${n}%`}})})]}),L.jsxs("div",{className:"ar",children:[L.jsxs("small",{children:["护甲",t&&e>0?"+盔":""]}),L.jsx("b",{children:e}),L.jsx("u",{children:L.jsx("i",{style:{width:`${e}%`}})})]})]})}function ib(){const n=se.use(u=>u.weapon),e=se.use(u=>u.mag),t=se.use(u=>u.reserve),i=se.use(u=>u.magMax),r=se.use(u=>u.slot),s=se.use(u=>u.primary),o=se.use(u=>u.secondary),a=se.use(u=>u.reload),l=se.use(u=>u.hasBomb),c=r==="melee";return L.jsxs("div",{className:"ammo",children:[L.jsxs("ol",{children:[s&&L.jsxs("li",{className:r==="primary"?"on":"",children:[L.jsx("kbd",{children:"1"}),pr[s].name]}),o&&L.jsxs("li",{className:r==="secondary"?"on":"",children:[L.jsx("kbd",{children:"2"}),pr[o].name]}),L.jsxs("li",{className:c?"on":"",children:[L.jsx("kbd",{children:"3"}),pr.fang.name]}),l&&L.jsxs("li",{className:"c4",children:[L.jsx("kbd",{children:"E"}),"C4"]})]}),L.jsxs("div",{className:`count ${!c&&e<=i*.25?"low":""}`,children:[L.jsx("small",{children:pr[n].role}),c?L.jsx("b",{children:"—"}):L.jsxs(L.Fragment,{children:[L.jsx("b",{children:e}),L.jsxs("span",{children:["/ ",t]})]}),!c&&L.jsx("div",{className:"rounds","aria-hidden":!0,children:Array.from({length:i},(u,f)=>L.jsx("i",{className:f<e?"on":""},f))}),a>0&&L.jsxs("div",{className:"reload",children:[L.jsx("i",{style:{width:`${a*100}%`}}),"换弹中"]})]})]})}function rb(){const n=se.use(l=>l.banner),e=se.use(l=>l.hint),t=se.use(l=>l.action),i=se.use(l=>l.actionT),r=se.use(l=>l.specName),s=se.use(l=>l.canTake),o=se.use(l=>l.takenOver),a=se.use(l=>l.team);return L.jsxs(L.Fragment,{children:[n&&L.jsxs("div",{className:`banner ${n.tone}`,children:[L.jsx("h2",{children:n.title}),n.sub&&L.jsx("p",{children:n.sub})]},n.id),t?L.jsxs("div",{className:"progress",children:[L.jsx("span",{children:t==="plant"?"正在安放 C4":"正在拆除 C4"}),L.jsx("u",{children:L.jsx("i",{style:{width:`${i*100}%`}})})]}):e&&L.jsx("div",{className:"hint",children:e}),r&&L.jsxs("div",{className:"spec",children:[L.jsxs("span",{children:["观战 ",L.jsx("b",{className:a,children:r})]}),L.jsxs("small",{children:["左键 / 右键切换视角",s&&L.jsxs(L.Fragment,{children:[" · ",L.jsx("kbd",{children:"F"})," 接管操控"]})]})]}),o&&L.jsxs("div",{className:"taken",children:["正在操控 ",o]})]})}function sb(){const n=se.use(s=>s.showBuy),e=se.use(s=>s.buyPrimary),t=se.use(s=>s.buySecondary),i=se.use(s=>s.secondary);if(!n)return null;const r=(s,o,a)=>{const l=pr[s];return L.jsxs("li",{className:a?"on":"",children:[L.jsx("kbd",{children:o}),L.jsx("b",{children:l.name}),L.jsx("small",{children:l.role}),L.jsxs("span",{children:["伤害 ",l.damage," · ",l.rpm," 发/分 · ",l.mag," 发"]})]},s)};return L.jsxs("div",{className:"buy panel",children:[L.jsxs("h3",{children:["开局配装 ",L.jsx("small",{children:"按数字键选择，B 关闭"})]}),L.jsx("ul",{children:VT.map((s,o)=>r(s,o+1,s===e))}),L.jsx("ul",{children:GT.map((s,o)=>r(s,o+4,s===(t??i)))})]})}function Y_({bare:n=!1}){const e=se.use(r=>r.rows),t=se.use(r=>r.scoreT),i=se.use(r=>r.scoreCT);return L.jsx("div",{className:`score ${n?"":"panel float"}`,children:["T","CT"].map(r=>L.jsxs("table",{className:r,children:[L.jsx("thead",{children:L.jsxs("tr",{children:[L.jsxs("th",{children:[r==="T"?"余烬商队 · 攻方":"铜绿卫 · 守方"," ",L.jsx("b",{children:r==="T"?t:i})]}),L.jsx("th",{children:"击杀"}),L.jsx("th",{children:"阵亡"})]})}),L.jsx("tbody",{children:e.filter(s=>s.team===r).sort((s,o)=>o.kills-s.kills||s.deaths-o.deaths).map(s=>L.jsxs("tr",{className:`${s.alive?"":"dead"} ${s.you?"you":""}`,children:[L.jsxs("td",{children:[s.name,s.bomb&&L.jsx("em",{children:"C4"})]}),L.jsx("td",{children:s.kills}),L.jsx("td",{children:s.deaths})]},s.id))})]},r))})}function ob({engine:n}){const e=se.use(s=>s.zone),t=se.use(s=>s.showScore),i=se.use(s=>s.pistol),r=se.use(s=>s.round);return L.jsxs("div",{className:"hud",children:[L.jsx(ZA,{engine:n}),L.jsx(QA,{}),L.jsxs("div",{className:"map",children:[L.jsx(KA,{engine:n}),L.jsxs("div",{children:[L.jsx("b",{children:e}),L.jsxs("span",{children:["第 ",r," 回合",i?" · 手枪局":""]})]})]}),L.jsx(eb,{}),L.jsx(tb,{}),L.jsx(rb,{}),L.jsx(nb,{}),L.jsx(ib,{}),L.jsx(sb,{}),t&&L.jsx(Y_,{})]})}const nc=(n,e)=>{se.set({settings:{...se.get().settings,...e}}),n.applySettings()};function $o({engine:n,k:e,label:t,options:i}){const r=se.use(s=>s.settings[e]);return L.jsxs("fieldset",{className:"choice",children:[L.jsx("legend",{children:t}),L.jsx("div",{children:i.map(([s,o,a])=>L.jsxs("button",{type:"button","aria-pressed":r===s,onClick:()=>nc(n,{[e]:s}),children:[L.jsx("b",{children:o}),a&&L.jsx("small",{children:a})]},String(s)))})]})}function $_({engine:n}){const e=se.use(t=>t.settings);return L.jsxs("div",{className:"sliders",children:[L.jsxs("label",{children:["鼠标灵敏度 ",L.jsx("output",{children:e.sens.toFixed(2)}),L.jsx("input",{type:"range",min:"0.2",max:"3",step:"0.05",value:e.sens,onChange:t=>nc(n,{sens:+t.target.value})})]}),L.jsxs("label",{children:["音量 ",L.jsx("output",{children:Math.round(e.volume*100)}),L.jsx("input",{type:"range",min:"0",max:"1",step:"0.05",value:e.volume,onChange:t=>nc(n,{volume:+t.target.value})})]}),L.jsxs("label",{className:"check",children:[L.jsx("input",{type:"checkbox",checked:e.high,onChange:t=>nc(n,{high:t.target.checked})}),"高画质（阴影与完整分辨率）"]})]})}const ab=[["W A S D","移动"],["空格","跳跃"],["Ctrl / C","下蹲"],["Shift","静步"],["左键","开火"],["右键","开镜 / 重击"],["R","换弹"],["1 2 3 / 滚轮","切枪"],["Q","上一把"],["E 按住","下包 / 拆包"],["G","丢弃 C4"],["B","开局配装"],["Tab","计分板"],["F","阵亡后接管队友"],["Esc / P","暂停"]],q_=()=>L.jsx("dl",{className:"keys",children:ab.map(([n,e])=>L.jsxs("div",{children:[L.jsx("dt",{children:n}),L.jsx("dd",{children:e})]},n))}),sp=({children:n})=>L.jsx("div",{className:"overlay",children:n});function lb({engine:n}){const e=se.use(t=>t.settings.mode);return L.jsxs(sp,{children:[L.jsxs("main",{className:"panel menu",children:[L.jsxs("header",{children:[L.jsx("h1",{children:"藏红花之门"}),L.jsx("p",{children:"Saffron Gate — 5v5 爆破攻防"})]}),L.jsx($o,{engine:n,k:"team",label:"阵营",options:[["T","余烬商队","攻方：安放 C4"],["CT","铜绿卫","守方：拆除 C4"]]}),L.jsx($o,{engine:n,k:"mode",label:"模式",options:[["match","标准比赛","手枪局开局，先赢 8 回合"],["pistol","纯手枪局","每回合只有手枪"],["rifle","长枪局","满甲自选主武器"]]}),L.jsx($o,{engine:n,k:"difficulty",label:"AI 难度",options:[["easy","新手"],["normal","普通"],["hard","老练"]]}),e!=="rifle"&&L.jsxs("div",{className:"pair",children:[L.jsx($o,{engine:n,k:"pistolArmor",label:"手枪局护甲",options:[[!1,"无甲"],[!0,"轻甲 50"]]}),L.jsx($o,{engine:n,k:"pistolHeavy",label:"手枪局配枪",options:[[!1,"阵营默认"],[!0,"全员蛇怪"]]})]}),L.jsx("button",{className:"primary",type:"button",onClick:()=>n.start(),children:"进入对局"}),L.jsx($_,{engine:n})]}),L.jsxs("aside",{className:"panel side",children:[L.jsx("h2",{children:"操作"}),L.jsx(q_,{})]})]})}function cb({engine:n}){return L.jsxs(sp,{children:[L.jsxs("main",{className:"panel menu",children:[L.jsx("header",{children:L.jsx("h1",{children:"已暂停"})}),L.jsx("button",{className:"primary",type:"button",onClick:()=>n.resume(),children:"继续对局"}),L.jsx($_,{engine:n}),L.jsx("button",{className:"ghost",type:"button",onClick:()=>n.toMenu(),children:"退出到主菜单"})]}),L.jsxs("aside",{className:"panel side",children:[L.jsx("h2",{children:"操作"}),L.jsx(q_,{})]})]})}function ub({engine:n}){const e=se.use(o=>o.scoreT),t=se.use(o=>o.scoreCT),i=se.use(o=>o.bodyTeam),[r,s]=i==="T"?[e,t]:[t,e];return L.jsx(sp,{children:L.jsxs("main",{className:"panel over",children:[L.jsxs("header",{children:[L.jsx("h1",{children:r>s?"比赛胜利":"比赛失利"}),L.jsxs("p",{className:"final",children:[r," : ",s]})]}),L.jsx(Y_,{bare:!0}),L.jsxs("div",{className:"row",children:[L.jsx("button",{className:"primary",type:"button",onClick:()=>n.start(),children:"再来一场"}),L.jsx("button",{className:"ghost",type:"button",onClick:()=>n.toMenu(),children:"主菜单"})]})]})})}function hb(){const n=bn.useRef(null),[e,t]=bn.useState(null),[i,r]=bn.useState(""),s=se.use(a=>a.screen),o=se.use(a=>a.paused);return bn.useEffect(()=>{let a;try{a=new YA(n.current)}catch(l){r(String(l));return}return t(a),new URLSearchParams(location.search).has("debug")&&Object.assign(window,{__engine:a,__ui:se}),()=>{a.dispose(),t(null),se.set({screen:"menu",paused:!1})}},[]),L.jsxs("div",{className:"app",children:[L.jsx("canvas",{ref:n,onClick:()=>{e&&s==="game"&&!o&&!e.input.locked&&e.input.lock()}}),i&&L.jsxs("div",{className:"panel fatal",children:[L.jsx("h2",{children:"无法启动 WebGL"}),L.jsx("p",{children:"请使用支持 WebGL2 的浏览器并开启硬件加速。"}),L.jsx("code",{children:i})]}),e&&s==="menu"&&L.jsx(lb,{engine:e}),e&&s==="game"&&L.jsx(ob,{engine:e}),e&&s==="game"&&o&&L.jsx(cb,{engine:e}),e&&s==="over"&&L.jsx(ub,{engine:e})]})}t_(document.getElementById("root")).render(L.jsx(bn.StrictMode,{children:L.jsx(hb,{})}));
