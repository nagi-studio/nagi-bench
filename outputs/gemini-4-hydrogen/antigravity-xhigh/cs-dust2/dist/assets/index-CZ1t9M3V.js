var k_=Object.defineProperty;var O_=(t,e,n)=>e in t?k_(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var J=(t,e,n)=>O_(t,typeof e!="symbol"?e+"":e,n);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();function z_(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var Nm={exports:{}},Hl={},Fm={exports:{}},Ge={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Zo=Symbol.for("react.element"),B_=Symbol.for("react.portal"),H_=Symbol.for("react.fragment"),V_=Symbol.for("react.strict_mode"),G_=Symbol.for("react.profiler"),W_=Symbol.for("react.provider"),X_=Symbol.for("react.context"),j_=Symbol.for("react.forward_ref"),Y_=Symbol.for("react.suspense"),Z_=Symbol.for("react.memo"),q_=Symbol.for("react.lazy"),xh=Symbol.iterator;function $_(t){return t===null||typeof t!="object"?null:(t=xh&&t[xh]||t["@@iterator"],typeof t=="function"?t:null)}var km={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Om=Object.assign,zm={};function Vs(t,e,n){this.props=t,this.context=e,this.refs=zm,this.updater=n||km}Vs.prototype.isReactComponent={};Vs.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Vs.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Bm(){}Bm.prototype=Vs.prototype;function rf(t,e,n){this.props=t,this.context=e,this.refs=zm,this.updater=n||km}var sf=rf.prototype=new Bm;sf.constructor=rf;Om(sf,Vs.prototype);sf.isPureReactComponent=!0;var yh=Array.isArray,Hm=Object.prototype.hasOwnProperty,of={current:null},Vm={key:!0,ref:!0,__self:!0,__source:!0};function Gm(t,e,n){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)Hm.call(e,i)&&!Vm.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];r.children=l}if(t&&t.defaultProps)for(i in a=t.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:Zo,type:t,key:s,ref:o,props:r,_owner:of.current}}function K_(t,e){return{$$typeof:Zo,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function af(t){return typeof t=="object"&&t!==null&&t.$$typeof===Zo}function Q_(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Sh=/\/+/g;function dc(t,e){return typeof t=="object"&&t!==null&&t.key!=null?Q_(""+t.key):e.toString(36)}function qa(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case Zo:case B_:o=!0}}if(o)return o=t,r=r(o),t=i===""?"."+dc(o,0):i,yh(r)?(n="",t!=null&&(n=t.replace(Sh,"$&/")+"/"),qa(r,e,n,"",function(c){return c})):r!=null&&(af(r)&&(r=K_(r,n+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Sh,"$&/")+"/")+t)),e.push(r)),1;if(o=0,i=i===""?".":i+":",yh(t))for(var a=0;a<t.length;a++){s=t[a];var l=i+dc(s,a);o+=qa(s,e,n,l,r)}else if(l=$_(t),typeof l=="function")for(t=l.call(t),a=0;!(s=t.next()).done;)s=s.value,l=i+dc(s,a++),o+=qa(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function oa(t,e,n){if(t==null)return t;var i=[],r=0;return qa(t,i,"","",function(s){return e.call(n,s,r++)}),i}function J_(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var nn={current:null},$a={transition:null},ev={ReactCurrentDispatcher:nn,ReactCurrentBatchConfig:$a,ReactCurrentOwner:of};function Wm(){throw Error("act(...) is not supported in production builds of React.")}Ge.Children={map:oa,forEach:function(t,e,n){oa(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return oa(t,function(){e++}),e},toArray:function(t){return oa(t,function(e){return e})||[]},only:function(t){if(!af(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};Ge.Component=Vs;Ge.Fragment=H_;Ge.Profiler=G_;Ge.PureComponent=rf;Ge.StrictMode=V_;Ge.Suspense=Y_;Ge.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ev;Ge.act=Wm;Ge.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=Om({},t.props),r=t.key,s=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=of.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)Hm.call(e,l)&&!Vm.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];i.children=a}return{$$typeof:Zo,type:t.type,key:r,ref:s,props:i,_owner:o}};Ge.createContext=function(t){return t={$$typeof:X_,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:W_,_context:t},t.Consumer=t};Ge.createElement=Gm;Ge.createFactory=function(t){var e=Gm.bind(null,t);return e.type=t,e};Ge.createRef=function(){return{current:null}};Ge.forwardRef=function(t){return{$$typeof:j_,render:t}};Ge.isValidElement=af;Ge.lazy=function(t){return{$$typeof:q_,_payload:{_status:-1,_result:t},_init:J_}};Ge.memo=function(t,e){return{$$typeof:Z_,type:t,compare:e===void 0?null:e}};Ge.startTransition=function(t){var e=$a.transition;$a.transition={};try{t()}finally{$a.transition=e}};Ge.unstable_act=Wm;Ge.useCallback=function(t,e){return nn.current.useCallback(t,e)};Ge.useContext=function(t){return nn.current.useContext(t)};Ge.useDebugValue=function(){};Ge.useDeferredValue=function(t){return nn.current.useDeferredValue(t)};Ge.useEffect=function(t,e){return nn.current.useEffect(t,e)};Ge.useId=function(){return nn.current.useId()};Ge.useImperativeHandle=function(t,e,n){return nn.current.useImperativeHandle(t,e,n)};Ge.useInsertionEffect=function(t,e){return nn.current.useInsertionEffect(t,e)};Ge.useLayoutEffect=function(t,e){return nn.current.useLayoutEffect(t,e)};Ge.useMemo=function(t,e){return nn.current.useMemo(t,e)};Ge.useReducer=function(t,e,n){return nn.current.useReducer(t,e,n)};Ge.useRef=function(t){return nn.current.useRef(t)};Ge.useState=function(t){return nn.current.useState(t)};Ge.useSyncExternalStore=function(t,e,n){return nn.current.useSyncExternalStore(t,e,n)};Ge.useTransition=function(){return nn.current.useTransition()};Ge.version="18.3.1";Fm.exports=Ge;var In=Fm.exports;const tv=z_(In);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var nv=In,iv=Symbol.for("react.element"),rv=Symbol.for("react.fragment"),sv=Object.prototype.hasOwnProperty,ov=nv.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,av={key:!0,ref:!0,__self:!0,__source:!0};function Xm(t,e,n){var i,r={},s=null,o=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)sv.call(e,i)&&!av.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:iv,type:t,key:s,ref:o,props:r,_owner:ov.current}}Hl.Fragment=rv;Hl.jsx=Xm;Hl.jsxs=Xm;Nm.exports=Hl;var I=Nm.exports,vu={},jm={exports:{}},Tn={},Ym={exports:{}},Zm={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(L,Y){var ee=L.length;L.push(Y);e:for(;0<ee;){var le=ee-1>>>1,we=L[le];if(0<r(we,Y))L[le]=Y,L[ee]=we,ee=le;else break e}}function n(L){return L.length===0?null:L[0]}function i(L){if(L.length===0)return null;var Y=L[0],ee=L.pop();if(ee!==Y){L[0]=ee;e:for(var le=0,we=L.length,et=we>>>1;le<et;){var X=2*(le+1)-1,re=L[X],ge=X+1,ae=L[ge];if(0>r(re,ee))ge<we&&0>r(ae,re)?(L[le]=ae,L[ge]=ee,le=ge):(L[le]=re,L[X]=ee,le=X);else if(ge<we&&0>r(ae,ee))L[le]=ae,L[ge]=ee,le=ge;else break e}}return Y}function r(L,Y){var ee=L.sortIndex-Y.sortIndex;return ee!==0?ee:L.id-Y.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();t.unstable_now=function(){return o.now()-a}}var l=[],c=[],d=1,h=null,f=3,p=!1,g=!1,x=!1,v=typeof setTimeout=="function"?setTimeout:null,u=typeof clearTimeout=="function"?clearTimeout:null,m=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function _(L){for(var Y=n(c);Y!==null;){if(Y.callback===null)i(c);else if(Y.startTime<=L)i(c),Y.sortIndex=Y.expirationTime,e(l,Y);else break;Y=n(c)}}function y(L){if(x=!1,_(L),!g)if(n(l)!==null)g=!0,W(b);else{var Y=n(c);Y!==null&&$(y,Y.startTime-L)}}function b(L,Y){g=!1,x&&(x=!1,u(C),C=-1),p=!0;var ee=f;try{for(_(Y),h=n(l);h!==null&&(!(h.expirationTime>Y)||L&&!P());){var le=h.callback;if(typeof le=="function"){h.callback=null,f=h.priorityLevel;var we=le(h.expirationTime<=Y);Y=t.unstable_now(),typeof we=="function"?h.callback=we:h===n(l)&&i(l),_(Y)}else i(l);h=n(l)}if(h!==null)var et=!0;else{var X=n(c);X!==null&&$(y,X.startTime-Y),et=!1}return et}finally{h=null,f=ee,p=!1}}var T=!1,A=null,C=-1,E=5,S=-1;function P(){return!(t.unstable_now()-S<E)}function H(){if(A!==null){var L=t.unstable_now();S=L;var Y=!0;try{Y=A(!0,L)}finally{Y?O():(T=!1,A=null)}}else T=!1}var O;if(typeof m=="function")O=function(){m(H)};else if(typeof MessageChannel<"u"){var j=new MessageChannel,Z=j.port2;j.port1.onmessage=H,O=function(){Z.postMessage(null)}}else O=function(){v(H,0)};function W(L){A=L,T||(T=!0,O())}function $(L,Y){C=v(function(){L(t.unstable_now())},Y)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(L){L.callback=null},t.unstable_continueExecution=function(){g||p||(g=!0,W(b))},t.unstable_forceFrameRate=function(L){0>L||125<L?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):E=0<L?Math.floor(1e3/L):5},t.unstable_getCurrentPriorityLevel=function(){return f},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(L){switch(f){case 1:case 2:case 3:var Y=3;break;default:Y=f}var ee=f;f=Y;try{return L()}finally{f=ee}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(L,Y){switch(L){case 1:case 2:case 3:case 4:case 5:break;default:L=3}var ee=f;f=L;try{return Y()}finally{f=ee}},t.unstable_scheduleCallback=function(L,Y,ee){var le=t.unstable_now();switch(typeof ee=="object"&&ee!==null?(ee=ee.delay,ee=typeof ee=="number"&&0<ee?le+ee:le):ee=le,L){case 1:var we=-1;break;case 2:we=250;break;case 5:we=1073741823;break;case 4:we=1e4;break;default:we=5e3}return we=ee+we,L={id:d++,callback:Y,priorityLevel:L,startTime:ee,expirationTime:we,sortIndex:-1},ee>le?(L.sortIndex=ee,e(c,L),n(l)===null&&L===n(c)&&(x?(u(C),C=-1):x=!0,$(y,ee-le))):(L.sortIndex=we,e(l,L),g||p||(g=!0,W(b))),L},t.unstable_shouldYield=P,t.unstable_wrapCallback=function(L){var Y=f;return function(){var ee=f;f=Y;try{return L.apply(this,arguments)}finally{f=ee}}}})(Zm);Ym.exports=Zm;var lv=Ym.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var cv=In,wn=lv;function ie(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var qm=new Set,Po={};function Vr(t,e){bs(t,e),bs(t+"Capture",e)}function bs(t,e){for(Po[t]=e,t=0;t<e.length;t++)qm.add(e[t])}var Pi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),xu=Object.prototype.hasOwnProperty,uv=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Mh={},Eh={};function dv(t){return xu.call(Eh,t)?!0:xu.call(Mh,t)?!1:uv.test(t)?Eh[t]=!0:(Mh[t]=!0,!1)}function fv(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function hv(t,e,n,i){if(e===null||typeof e>"u"||fv(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function rn(t,e,n,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var Gt={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){Gt[t]=new rn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];Gt[e]=new rn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){Gt[t]=new rn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){Gt[t]=new rn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){Gt[t]=new rn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){Gt[t]=new rn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){Gt[t]=new rn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){Gt[t]=new rn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){Gt[t]=new rn(t,5,!1,t.toLowerCase(),null,!1,!1)});var lf=/[\-:]([a-z])/g;function cf(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(lf,cf);Gt[e]=new rn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(lf,cf);Gt[e]=new rn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(lf,cf);Gt[e]=new rn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){Gt[t]=new rn(t,1,!1,t.toLowerCase(),null,!1,!1)});Gt.xlinkHref=new rn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){Gt[t]=new rn(t,1,!1,t.toLowerCase(),null,!0,!0)});function uf(t,e,n,i){var r=Gt.hasOwnProperty(e)?Gt[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(hv(e,n,r,i)&&(n=null),i||r===null?dv(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var Ni=cv.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,aa=Symbol.for("react.element"),os=Symbol.for("react.portal"),as=Symbol.for("react.fragment"),df=Symbol.for("react.strict_mode"),yu=Symbol.for("react.profiler"),$m=Symbol.for("react.provider"),Km=Symbol.for("react.context"),ff=Symbol.for("react.forward_ref"),Su=Symbol.for("react.suspense"),Mu=Symbol.for("react.suspense_list"),hf=Symbol.for("react.memo"),Xi=Symbol.for("react.lazy"),Qm=Symbol.for("react.offscreen"),wh=Symbol.iterator;function Ks(t){return t===null||typeof t!="object"?null:(t=wh&&t[wh]||t["@@iterator"],typeof t=="function"?t:null)}var wt=Object.assign,fc;function mo(t){if(fc===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);fc=e&&e[1]||""}return`
`+fc+t}var hc=!1;function pc(t,e){if(!t||hc)return"";hc=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(t,[],e)}else{try{e.call()}catch(c){i=c}t.call(e.prototype)}else{try{throw Error()}catch(c){i=c}t()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=o&&0<=a);break}}}finally{hc=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?mo(t):""}function pv(t){switch(t.tag){case 5:return mo(t.type);case 16:return mo("Lazy");case 13:return mo("Suspense");case 19:return mo("SuspenseList");case 0:case 2:case 15:return t=pc(t.type,!1),t;case 11:return t=pc(t.type.render,!1),t;case 1:return t=pc(t.type,!0),t;default:return""}}function Eu(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case as:return"Fragment";case os:return"Portal";case yu:return"Profiler";case df:return"StrictMode";case Su:return"Suspense";case Mu:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case Km:return(t.displayName||"Context")+".Consumer";case $m:return(t._context.displayName||"Context")+".Provider";case ff:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case hf:return e=t.displayName||null,e!==null?e:Eu(t.type)||"Memo";case Xi:e=t._payload,t=t._init;try{return Eu(t(e))}catch{}}return null}function mv(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Eu(e);case 8:return e===df?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function lr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Jm(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function gv(t){var e=Jm(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function la(t){t._valueTracker||(t._valueTracker=gv(t))}function e0(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=Jm(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function hl(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function wu(t,e){var n=e.checked;return wt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Th(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=lr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function t0(t,e){e=e.checked,e!=null&&uf(t,"checked",e,!1)}function Tu(t,e){t0(t,e);var n=lr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?Au(t,e.type,n):e.hasOwnProperty("defaultValue")&&Au(t,e.type,lr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Ah(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function Au(t,e,n){(e!=="number"||hl(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var go=Array.isArray;function xs(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+lr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function Cu(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(ie(91));return wt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Ch(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(ie(92));if(go(n)){if(1<n.length)throw Error(ie(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:lr(n)}}function n0(t,e){var n=lr(e.value),i=lr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function Rh(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function i0(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ru(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?i0(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var ca,r0=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(ca=ca||document.createElement("div"),ca.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=ca.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Lo(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var So={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},_v=["Webkit","ms","Moz","O"];Object.keys(So).forEach(function(t){_v.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),So[e]=So[t]})});function s0(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||So.hasOwnProperty(t)&&So[t]?(""+e).trim():e+"px"}function o0(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=s0(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var vv=wt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function bu(t,e){if(e){if(vv[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(ie(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(ie(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(ie(61))}if(e.style!=null&&typeof e.style!="object")throw Error(ie(62))}}function Pu(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Lu=null;function pf(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Du=null,ys=null,Ss=null;function bh(t){if(t=Ko(t)){if(typeof Du!="function")throw Error(ie(280));var e=t.stateNode;e&&(e=jl(e),Du(t.stateNode,t.type,e))}}function a0(t){ys?Ss?Ss.push(t):Ss=[t]:ys=t}function l0(){if(ys){var t=ys,e=Ss;if(Ss=ys=null,bh(t),e)for(t=0;t<e.length;t++)bh(e[t])}}function c0(t,e){return t(e)}function u0(){}var mc=!1;function d0(t,e,n){if(mc)return t(e,n);mc=!0;try{return c0(t,e,n)}finally{mc=!1,(ys!==null||Ss!==null)&&(u0(),l0())}}function Do(t,e){var n=t.stateNode;if(n===null)return null;var i=jl(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(ie(231,e,typeof n));return n}var Iu=!1;if(Pi)try{var Qs={};Object.defineProperty(Qs,"passive",{get:function(){Iu=!0}}),window.addEventListener("test",Qs,Qs),window.removeEventListener("test",Qs,Qs)}catch{Iu=!1}function xv(t,e,n,i,r,s,o,a,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(n,c)}catch(d){this.onError(d)}}var Mo=!1,pl=null,ml=!1,Uu=null,yv={onError:function(t){Mo=!0,pl=t}};function Sv(t,e,n,i,r,s,o,a,l){Mo=!1,pl=null,xv.apply(yv,arguments)}function Mv(t,e,n,i,r,s,o,a,l){if(Sv.apply(this,arguments),Mo){if(Mo){var c=pl;Mo=!1,pl=null}else throw Error(ie(198));ml||(ml=!0,Uu=c)}}function Gr(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function f0(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Ph(t){if(Gr(t)!==t)throw Error(ie(188))}function Ev(t){var e=t.alternate;if(!e){if(e=Gr(t),e===null)throw Error(ie(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return Ph(r),t;if(s===i)return Ph(r),e;s=s.sibling}throw Error(ie(188))}if(n.return!==i.return)n=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===n){o=!0,n=r,i=s;break}if(a===i){o=!0,i=r,n=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===n){o=!0,n=s,i=r;break}if(a===i){o=!0,i=s,n=r;break}a=a.sibling}if(!o)throw Error(ie(189))}}if(n.alternate!==i)throw Error(ie(190))}if(n.tag!==3)throw Error(ie(188));return n.stateNode.current===n?t:e}function h0(t){return t=Ev(t),t!==null?p0(t):null}function p0(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=p0(t);if(e!==null)return e;t=t.sibling}return null}var m0=wn.unstable_scheduleCallback,Lh=wn.unstable_cancelCallback,wv=wn.unstable_shouldYield,Tv=wn.unstable_requestPaint,Rt=wn.unstable_now,Av=wn.unstable_getCurrentPriorityLevel,mf=wn.unstable_ImmediatePriority,g0=wn.unstable_UserBlockingPriority,gl=wn.unstable_NormalPriority,Cv=wn.unstable_LowPriority,_0=wn.unstable_IdlePriority,Vl=null,li=null;function Rv(t){if(li&&typeof li.onCommitFiberRoot=="function")try{li.onCommitFiberRoot(Vl,t,void 0,(t.current.flags&128)===128)}catch{}}var $n=Math.clz32?Math.clz32:Lv,bv=Math.log,Pv=Math.LN2;function Lv(t){return t>>>=0,t===0?32:31-(bv(t)/Pv|0)|0}var ua=64,da=4194304;function _o(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function _l(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~r;a!==0?i=_o(a):(s&=o,s!==0&&(i=_o(s)))}else o=n&~r,o!==0?i=_o(o):s!==0&&(i=_o(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-$n(e),r=1<<n,i|=t[n],e&=~r;return i}function Dv(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Iv(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var o=31-$n(s),a=1<<o,l=r[o];l===-1?(!(a&n)||a&i)&&(r[o]=Dv(a,e)):l<=e&&(t.expiredLanes|=a),s&=~a}}function Nu(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function v0(){var t=ua;return ua<<=1,!(ua&4194240)&&(ua=64),t}function gc(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function qo(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-$n(e),t[e]=n}function Uv(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-$n(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function gf(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-$n(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var st=0;function x0(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var y0,_f,S0,M0,E0,Fu=!1,fa=[],Qi=null,Ji=null,er=null,Io=new Map,Uo=new Map,Yi=[],Nv="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Dh(t,e){switch(t){case"focusin":case"focusout":Qi=null;break;case"dragenter":case"dragleave":Ji=null;break;case"mouseover":case"mouseout":er=null;break;case"pointerover":case"pointerout":Io.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Uo.delete(e.pointerId)}}function Js(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Ko(e),e!==null&&_f(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function Fv(t,e,n,i,r){switch(e){case"focusin":return Qi=Js(Qi,t,e,n,i,r),!0;case"dragenter":return Ji=Js(Ji,t,e,n,i,r),!0;case"mouseover":return er=Js(er,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return Io.set(s,Js(Io.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Uo.set(s,Js(Uo.get(s)||null,t,e,n,i,r)),!0}return!1}function w0(t){var e=Rr(t.target);if(e!==null){var n=Gr(e);if(n!==null){if(e=n.tag,e===13){if(e=f0(n),e!==null){t.blockedOn=e,E0(t.priority,function(){S0(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Ka(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=ku(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Lu=i,n.target.dispatchEvent(i),Lu=null}else return e=Ko(n),e!==null&&_f(e),t.blockedOn=n,!1;e.shift()}return!0}function Ih(t,e,n){Ka(t)&&n.delete(e)}function kv(){Fu=!1,Qi!==null&&Ka(Qi)&&(Qi=null),Ji!==null&&Ka(Ji)&&(Ji=null),er!==null&&Ka(er)&&(er=null),Io.forEach(Ih),Uo.forEach(Ih)}function eo(t,e){t.blockedOn===e&&(t.blockedOn=null,Fu||(Fu=!0,wn.unstable_scheduleCallback(wn.unstable_NormalPriority,kv)))}function No(t){function e(r){return eo(r,t)}if(0<fa.length){eo(fa[0],t);for(var n=1;n<fa.length;n++){var i=fa[n];i.blockedOn===t&&(i.blockedOn=null)}}for(Qi!==null&&eo(Qi,t),Ji!==null&&eo(Ji,t),er!==null&&eo(er,t),Io.forEach(e),Uo.forEach(e),n=0;n<Yi.length;n++)i=Yi[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<Yi.length&&(n=Yi[0],n.blockedOn===null);)w0(n),n.blockedOn===null&&Yi.shift()}var Ms=Ni.ReactCurrentBatchConfig,vl=!0;function Ov(t,e,n,i){var r=st,s=Ms.transition;Ms.transition=null;try{st=1,vf(t,e,n,i)}finally{st=r,Ms.transition=s}}function zv(t,e,n,i){var r=st,s=Ms.transition;Ms.transition=null;try{st=4,vf(t,e,n,i)}finally{st=r,Ms.transition=s}}function vf(t,e,n,i){if(vl){var r=ku(t,e,n,i);if(r===null)Ac(t,e,i,xl,n),Dh(t,i);else if(Fv(r,t,e,n,i))i.stopPropagation();else if(Dh(t,i),e&4&&-1<Nv.indexOf(t)){for(;r!==null;){var s=Ko(r);if(s!==null&&y0(s),s=ku(t,e,n,i),s===null&&Ac(t,e,i,xl,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else Ac(t,e,i,null,n)}}var xl=null;function ku(t,e,n,i){if(xl=null,t=pf(i),t=Rr(t),t!==null)if(e=Gr(t),e===null)t=null;else if(n=e.tag,n===13){if(t=f0(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return xl=t,null}function T0(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Av()){case mf:return 1;case g0:return 4;case gl:case Cv:return 16;case _0:return 536870912;default:return 16}default:return 16}}var $i=null,xf=null,Qa=null;function A0(){if(Qa)return Qa;var t,e=xf,n=e.length,i,r="value"in $i?$i.value:$i.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var o=n-t;for(i=1;i<=o&&e[n-i]===r[s-i];i++);return Qa=r.slice(t,1<i?1-i:void 0)}function Ja(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function ha(){return!0}function Uh(){return!1}function An(t){function e(n,i,r,s,o){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?ha:Uh,this.isPropagationStopped=Uh,this}return wt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=ha)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=ha)},persist:function(){},isPersistent:ha}),e}var Gs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},yf=An(Gs),$o=wt({},Gs,{view:0,detail:0}),Bv=An($o),_c,vc,to,Gl=wt({},$o,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Sf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==to&&(to&&t.type==="mousemove"?(_c=t.screenX-to.screenX,vc=t.screenY-to.screenY):vc=_c=0,to=t),_c)},movementY:function(t){return"movementY"in t?t.movementY:vc}}),Nh=An(Gl),Hv=wt({},Gl,{dataTransfer:0}),Vv=An(Hv),Gv=wt({},$o,{relatedTarget:0}),xc=An(Gv),Wv=wt({},Gs,{animationName:0,elapsedTime:0,pseudoElement:0}),Xv=An(Wv),jv=wt({},Gs,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Yv=An(jv),Zv=wt({},Gs,{data:0}),Fh=An(Zv),qv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},$v={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Kv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Qv(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=Kv[t])?!!e[t]:!1}function Sf(){return Qv}var Jv=wt({},$o,{key:function(t){if(t.key){var e=qv[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Ja(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?$v[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Sf,charCode:function(t){return t.type==="keypress"?Ja(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ja(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),ex=An(Jv),tx=wt({},Gl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),kh=An(tx),nx=wt({},$o,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Sf}),ix=An(nx),rx=wt({},Gs,{propertyName:0,elapsedTime:0,pseudoElement:0}),sx=An(rx),ox=wt({},Gl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),ax=An(ox),lx=[9,13,27,32],Mf=Pi&&"CompositionEvent"in window,Eo=null;Pi&&"documentMode"in document&&(Eo=document.documentMode);var cx=Pi&&"TextEvent"in window&&!Eo,C0=Pi&&(!Mf||Eo&&8<Eo&&11>=Eo),Oh=" ",zh=!1;function R0(t,e){switch(t){case"keyup":return lx.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function b0(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ls=!1;function ux(t,e){switch(t){case"compositionend":return b0(e);case"keypress":return e.which!==32?null:(zh=!0,Oh);case"textInput":return t=e.data,t===Oh&&zh?null:t;default:return null}}function dx(t,e){if(ls)return t==="compositionend"||!Mf&&R0(t,e)?(t=A0(),Qa=xf=$i=null,ls=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return C0&&e.locale!=="ko"?null:e.data;default:return null}}var fx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Bh(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!fx[t.type]:e==="textarea"}function P0(t,e,n,i){a0(i),e=yl(e,"onChange"),0<e.length&&(n=new yf("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var wo=null,Fo=null;function hx(t){H0(t,0)}function Wl(t){var e=ds(t);if(e0(e))return t}function px(t,e){if(t==="change")return e}var L0=!1;if(Pi){var yc;if(Pi){var Sc="oninput"in document;if(!Sc){var Hh=document.createElement("div");Hh.setAttribute("oninput","return;"),Sc=typeof Hh.oninput=="function"}yc=Sc}else yc=!1;L0=yc&&(!document.documentMode||9<document.documentMode)}function Vh(){wo&&(wo.detachEvent("onpropertychange",D0),Fo=wo=null)}function D0(t){if(t.propertyName==="value"&&Wl(Fo)){var e=[];P0(e,Fo,t,pf(t)),d0(hx,e)}}function mx(t,e,n){t==="focusin"?(Vh(),wo=e,Fo=n,wo.attachEvent("onpropertychange",D0)):t==="focusout"&&Vh()}function gx(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Wl(Fo)}function _x(t,e){if(t==="click")return Wl(e)}function vx(t,e){if(t==="input"||t==="change")return Wl(e)}function xx(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var ei=typeof Object.is=="function"?Object.is:xx;function ko(t,e){if(ei(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!xu.call(e,r)||!ei(t[r],e[r]))return!1}return!0}function Gh(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Wh(t,e){var n=Gh(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Gh(n)}}function I0(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?I0(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function U0(){for(var t=window,e=hl();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=hl(t.document)}return e}function Ef(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function yx(t){var e=U0(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&I0(n.ownerDocument.documentElement,n)){if(i!==null&&Ef(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=Wh(n,s);var o=Wh(n,i);r&&o&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var Sx=Pi&&"documentMode"in document&&11>=document.documentMode,cs=null,Ou=null,To=null,zu=!1;function Xh(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;zu||cs==null||cs!==hl(i)||(i=cs,"selectionStart"in i&&Ef(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),To&&ko(To,i)||(To=i,i=yl(Ou,"onSelect"),0<i.length&&(e=new yf("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=cs)))}function pa(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var us={animationend:pa("Animation","AnimationEnd"),animationiteration:pa("Animation","AnimationIteration"),animationstart:pa("Animation","AnimationStart"),transitionend:pa("Transition","TransitionEnd")},Mc={},N0={};Pi&&(N0=document.createElement("div").style,"AnimationEvent"in window||(delete us.animationend.animation,delete us.animationiteration.animation,delete us.animationstart.animation),"TransitionEvent"in window||delete us.transitionend.transition);function Xl(t){if(Mc[t])return Mc[t];if(!us[t])return t;var e=us[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in N0)return Mc[t]=e[n];return t}var F0=Xl("animationend"),k0=Xl("animationiteration"),O0=Xl("animationstart"),z0=Xl("transitionend"),B0=new Map,jh="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function fr(t,e){B0.set(t,e),Vr(e,[t])}for(var Ec=0;Ec<jh.length;Ec++){var wc=jh[Ec],Mx=wc.toLowerCase(),Ex=wc[0].toUpperCase()+wc.slice(1);fr(Mx,"on"+Ex)}fr(F0,"onAnimationEnd");fr(k0,"onAnimationIteration");fr(O0,"onAnimationStart");fr("dblclick","onDoubleClick");fr("focusin","onFocus");fr("focusout","onBlur");fr(z0,"onTransitionEnd");bs("onMouseEnter",["mouseout","mouseover"]);bs("onMouseLeave",["mouseout","mouseover"]);bs("onPointerEnter",["pointerout","pointerover"]);bs("onPointerLeave",["pointerout","pointerover"]);Vr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Vr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Vr("onBeforeInput",["compositionend","keypress","textInput","paste"]);Vr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Vr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Vr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var vo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),wx=new Set("cancel close invalid load scroll toggle".split(" ").concat(vo));function Yh(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,Mv(i,e,void 0,t),t.currentTarget=null}function H0(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;Yh(r,a,c),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,c=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;Yh(r,a,c),s=l}}}if(ml)throw t=Uu,ml=!1,Uu=null,t}function gt(t,e){var n=e[Wu];n===void 0&&(n=e[Wu]=new Set);var i=t+"__bubble";n.has(i)||(V0(e,t,2,!1),n.add(i))}function Tc(t,e,n){var i=0;e&&(i|=4),V0(n,t,i,e)}var ma="_reactListening"+Math.random().toString(36).slice(2);function Oo(t){if(!t[ma]){t[ma]=!0,qm.forEach(function(n){n!=="selectionchange"&&(wx.has(n)||Tc(n,!1,t),Tc(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[ma]||(e[ma]=!0,Tc("selectionchange",!1,e))}}function V0(t,e,n,i){switch(T0(e)){case 1:var r=Ov;break;case 4:r=zv;break;default:r=vf}n=r.bind(null,e,n,t),r=void 0,!Iu||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function Ac(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=Rr(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}d0(function(){var c=s,d=pf(n),h=[];e:{var f=B0.get(t);if(f!==void 0){var p=yf,g=t;switch(t){case"keypress":if(Ja(n)===0)break e;case"keydown":case"keyup":p=ex;break;case"focusin":g="focus",p=xc;break;case"focusout":g="blur",p=xc;break;case"beforeblur":case"afterblur":p=xc;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=Nh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=Vv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=ix;break;case F0:case k0:case O0:p=Xv;break;case z0:p=sx;break;case"scroll":p=Bv;break;case"wheel":p=ax;break;case"copy":case"cut":case"paste":p=Yv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=kh}var x=(e&4)!==0,v=!x&&t==="scroll",u=x?f!==null?f+"Capture":null:f;x=[];for(var m=c,_;m!==null;){_=m;var y=_.stateNode;if(_.tag===5&&y!==null&&(_=y,u!==null&&(y=Do(m,u),y!=null&&x.push(zo(m,y,_)))),v)break;m=m.return}0<x.length&&(f=new p(f,g,null,n,d),h.push({event:f,listeners:x}))}}if(!(e&7)){e:{if(f=t==="mouseover"||t==="pointerover",p=t==="mouseout"||t==="pointerout",f&&n!==Lu&&(g=n.relatedTarget||n.fromElement)&&(Rr(g)||g[Li]))break e;if((p||f)&&(f=d.window===d?d:(f=d.ownerDocument)?f.defaultView||f.parentWindow:window,p?(g=n.relatedTarget||n.toElement,p=c,g=g?Rr(g):null,g!==null&&(v=Gr(g),g!==v||g.tag!==5&&g.tag!==6)&&(g=null)):(p=null,g=c),p!==g)){if(x=Nh,y="onMouseLeave",u="onMouseEnter",m="mouse",(t==="pointerout"||t==="pointerover")&&(x=kh,y="onPointerLeave",u="onPointerEnter",m="pointer"),v=p==null?f:ds(p),_=g==null?f:ds(g),f=new x(y,m+"leave",p,n,d),f.target=v,f.relatedTarget=_,y=null,Rr(d)===c&&(x=new x(u,m+"enter",g,n,d),x.target=_,x.relatedTarget=v,y=x),v=y,p&&g)t:{for(x=p,u=g,m=0,_=x;_;_=Xr(_))m++;for(_=0,y=u;y;y=Xr(y))_++;for(;0<m-_;)x=Xr(x),m--;for(;0<_-m;)u=Xr(u),_--;for(;m--;){if(x===u||u!==null&&x===u.alternate)break t;x=Xr(x),u=Xr(u)}x=null}else x=null;p!==null&&Zh(h,f,p,x,!1),g!==null&&v!==null&&Zh(h,v,g,x,!0)}}e:{if(f=c?ds(c):window,p=f.nodeName&&f.nodeName.toLowerCase(),p==="select"||p==="input"&&f.type==="file")var b=px;else if(Bh(f))if(L0)b=vx;else{b=gx;var T=mx}else(p=f.nodeName)&&p.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(b=_x);if(b&&(b=b(t,c))){P0(h,b,n,d);break e}T&&T(t,f,c),t==="focusout"&&(T=f._wrapperState)&&T.controlled&&f.type==="number"&&Au(f,"number",f.value)}switch(T=c?ds(c):window,t){case"focusin":(Bh(T)||T.contentEditable==="true")&&(cs=T,Ou=c,To=null);break;case"focusout":To=Ou=cs=null;break;case"mousedown":zu=!0;break;case"contextmenu":case"mouseup":case"dragend":zu=!1,Xh(h,n,d);break;case"selectionchange":if(Sx)break;case"keydown":case"keyup":Xh(h,n,d)}var A;if(Mf)e:{switch(t){case"compositionstart":var C="onCompositionStart";break e;case"compositionend":C="onCompositionEnd";break e;case"compositionupdate":C="onCompositionUpdate";break e}C=void 0}else ls?R0(t,n)&&(C="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(C="onCompositionStart");C&&(C0&&n.locale!=="ko"&&(ls||C!=="onCompositionStart"?C==="onCompositionEnd"&&ls&&(A=A0()):($i=d,xf="value"in $i?$i.value:$i.textContent,ls=!0)),T=yl(c,C),0<T.length&&(C=new Fh(C,t,null,n,d),h.push({event:C,listeners:T}),A?C.data=A:(A=b0(n),A!==null&&(C.data=A)))),(A=cx?ux(t,n):dx(t,n))&&(c=yl(c,"onBeforeInput"),0<c.length&&(d=new Fh("onBeforeInput","beforeinput",null,n,d),h.push({event:d,listeners:c}),d.data=A))}H0(h,e)})}function zo(t,e,n){return{instance:t,listener:e,currentTarget:n}}function yl(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Do(t,n),s!=null&&i.unshift(zo(t,s,r)),s=Do(t,e),s!=null&&i.push(zo(t,s,r))),t=t.return}return i}function Xr(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Zh(t,e,n,i,r){for(var s=e._reactName,o=[];n!==null&&n!==i;){var a=n,l=a.alternate,c=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&c!==null&&(a=c,r?(l=Do(n,s),l!=null&&o.unshift(zo(n,l,a))):r||(l=Do(n,s),l!=null&&o.push(zo(n,l,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var Tx=/\r\n?/g,Ax=/\u0000|\uFFFD/g;function qh(t){return(typeof t=="string"?t:""+t).replace(Tx,`
`).replace(Ax,"")}function ga(t,e,n){if(e=qh(e),qh(t)!==e&&n)throw Error(ie(425))}function Sl(){}var Bu=null,Hu=null;function Vu(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Gu=typeof setTimeout=="function"?setTimeout:void 0,Cx=typeof clearTimeout=="function"?clearTimeout:void 0,$h=typeof Promise=="function"?Promise:void 0,Rx=typeof queueMicrotask=="function"?queueMicrotask:typeof $h<"u"?function(t){return $h.resolve(null).then(t).catch(bx)}:Gu;function bx(t){setTimeout(function(){throw t})}function Cc(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),No(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);No(e)}function tr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function Kh(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var Ws=Math.random().toString(36).slice(2),si="__reactFiber$"+Ws,Bo="__reactProps$"+Ws,Li="__reactContainer$"+Ws,Wu="__reactEvents$"+Ws,Px="__reactListeners$"+Ws,Lx="__reactHandles$"+Ws;function Rr(t){var e=t[si];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Li]||n[si]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Kh(t);t!==null;){if(n=t[si])return n;t=Kh(t)}return e}t=n,n=t.parentNode}return null}function Ko(t){return t=t[si]||t[Li],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function ds(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(ie(33))}function jl(t){return t[Bo]||null}var Xu=[],fs=-1;function hr(t){return{current:t}}function vt(t){0>fs||(t.current=Xu[fs],Xu[fs]=null,fs--)}function ft(t,e){fs++,Xu[fs]=t.current,t.current=e}var cr={},Qt=hr(cr),un=hr(!1),Nr=cr;function Ps(t,e){var n=t.type.contextTypes;if(!n)return cr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function dn(t){return t=t.childContextTypes,t!=null}function Ml(){vt(un),vt(Qt)}function Qh(t,e,n){if(Qt.current!==cr)throw Error(ie(168));ft(Qt,e),ft(un,n)}function G0(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(ie(108,mv(t)||"Unknown",r));return wt({},n,i)}function El(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||cr,Nr=Qt.current,ft(Qt,t),ft(un,un.current),!0}function Jh(t,e,n){var i=t.stateNode;if(!i)throw Error(ie(169));n?(t=G0(t,e,Nr),i.__reactInternalMemoizedMergedChildContext=t,vt(un),vt(Qt),ft(Qt,t)):vt(un),ft(un,n)}var Mi=null,Yl=!1,Rc=!1;function W0(t){Mi===null?Mi=[t]:Mi.push(t)}function Dx(t){Yl=!0,W0(t)}function pr(){if(!Rc&&Mi!==null){Rc=!0;var t=0,e=st;try{var n=Mi;for(st=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}Mi=null,Yl=!1}catch(r){throw Mi!==null&&(Mi=Mi.slice(t+1)),m0(mf,pr),r}finally{st=e,Rc=!1}}return null}var hs=[],ps=0,wl=null,Tl=0,Ln=[],Dn=0,Fr=null,wi=1,Ti="";function Mr(t,e){hs[ps++]=Tl,hs[ps++]=wl,wl=t,Tl=e}function X0(t,e,n){Ln[Dn++]=wi,Ln[Dn++]=Ti,Ln[Dn++]=Fr,Fr=t;var i=wi;t=Ti;var r=32-$n(i)-1;i&=~(1<<r),n+=1;var s=32-$n(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,wi=1<<32-$n(e)+r|n<<r|i,Ti=s+t}else wi=1<<s|n<<r|i,Ti=t}function wf(t){t.return!==null&&(Mr(t,1),X0(t,1,0))}function Tf(t){for(;t===wl;)wl=hs[--ps],hs[ps]=null,Tl=hs[--ps],hs[ps]=null;for(;t===Fr;)Fr=Ln[--Dn],Ln[Dn]=null,Ti=Ln[--Dn],Ln[Dn]=null,wi=Ln[--Dn],Ln[Dn]=null}var En=null,Mn=null,xt=!1,Yn=null;function j0(t,e){var n=Un(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function ep(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,En=t,Mn=tr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,En=t,Mn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=Fr!==null?{id:wi,overflow:Ti}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=Un(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,En=t,Mn=null,!0):!1;default:return!1}}function ju(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Yu(t){if(xt){var e=Mn;if(e){var n=e;if(!ep(t,e)){if(ju(t))throw Error(ie(418));e=tr(n.nextSibling);var i=En;e&&ep(t,e)?j0(i,n):(t.flags=t.flags&-4097|2,xt=!1,En=t)}}else{if(ju(t))throw Error(ie(418));t.flags=t.flags&-4097|2,xt=!1,En=t}}}function tp(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;En=t}function _a(t){if(t!==En)return!1;if(!xt)return tp(t),xt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Vu(t.type,t.memoizedProps)),e&&(e=Mn)){if(ju(t))throw Y0(),Error(ie(418));for(;e;)j0(t,e),e=tr(e.nextSibling)}if(tp(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(ie(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){Mn=tr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}Mn=null}}else Mn=En?tr(t.stateNode.nextSibling):null;return!0}function Y0(){for(var t=Mn;t;)t=tr(t.nextSibling)}function Ls(){Mn=En=null,xt=!1}function Af(t){Yn===null?Yn=[t]:Yn.push(t)}var Ix=Ni.ReactCurrentBatchConfig;function no(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(ie(309));var i=n.stateNode}if(!i)throw Error(ie(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof t!="string")throw Error(ie(284));if(!n._owner)throw Error(ie(290,t))}return t}function va(t,e){throw t=Object.prototype.toString.call(e),Error(ie(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function np(t){var e=t._init;return e(t._payload)}function Z0(t){function e(u,m){if(t){var _=u.deletions;_===null?(u.deletions=[m],u.flags|=16):_.push(m)}}function n(u,m){if(!t)return null;for(;m!==null;)e(u,m),m=m.sibling;return null}function i(u,m){for(u=new Map;m!==null;)m.key!==null?u.set(m.key,m):u.set(m.index,m),m=m.sibling;return u}function r(u,m){return u=sr(u,m),u.index=0,u.sibling=null,u}function s(u,m,_){return u.index=_,t?(_=u.alternate,_!==null?(_=_.index,_<m?(u.flags|=2,m):_):(u.flags|=2,m)):(u.flags|=1048576,m)}function o(u){return t&&u.alternate===null&&(u.flags|=2),u}function a(u,m,_,y){return m===null||m.tag!==6?(m=Nc(_,u.mode,y),m.return=u,m):(m=r(m,_),m.return=u,m)}function l(u,m,_,y){var b=_.type;return b===as?d(u,m,_.props.children,y,_.key):m!==null&&(m.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===Xi&&np(b)===m.type)?(y=r(m,_.props),y.ref=no(u,m,_),y.return=u,y):(y=ol(_.type,_.key,_.props,null,u.mode,y),y.ref=no(u,m,_),y.return=u,y)}function c(u,m,_,y){return m===null||m.tag!==4||m.stateNode.containerInfo!==_.containerInfo||m.stateNode.implementation!==_.implementation?(m=Fc(_,u.mode,y),m.return=u,m):(m=r(m,_.children||[]),m.return=u,m)}function d(u,m,_,y,b){return m===null||m.tag!==7?(m=Ur(_,u.mode,y,b),m.return=u,m):(m=r(m,_),m.return=u,m)}function h(u,m,_){if(typeof m=="string"&&m!==""||typeof m=="number")return m=Nc(""+m,u.mode,_),m.return=u,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case aa:return _=ol(m.type,m.key,m.props,null,u.mode,_),_.ref=no(u,null,m),_.return=u,_;case os:return m=Fc(m,u.mode,_),m.return=u,m;case Xi:var y=m._init;return h(u,y(m._payload),_)}if(go(m)||Ks(m))return m=Ur(m,u.mode,_,null),m.return=u,m;va(u,m)}return null}function f(u,m,_,y){var b=m!==null?m.key:null;if(typeof _=="string"&&_!==""||typeof _=="number")return b!==null?null:a(u,m,""+_,y);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case aa:return _.key===b?l(u,m,_,y):null;case os:return _.key===b?c(u,m,_,y):null;case Xi:return b=_._init,f(u,m,b(_._payload),y)}if(go(_)||Ks(_))return b!==null?null:d(u,m,_,y,null);va(u,_)}return null}function p(u,m,_,y,b){if(typeof y=="string"&&y!==""||typeof y=="number")return u=u.get(_)||null,a(m,u,""+y,b);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case aa:return u=u.get(y.key===null?_:y.key)||null,l(m,u,y,b);case os:return u=u.get(y.key===null?_:y.key)||null,c(m,u,y,b);case Xi:var T=y._init;return p(u,m,_,T(y._payload),b)}if(go(y)||Ks(y))return u=u.get(_)||null,d(m,u,y,b,null);va(m,y)}return null}function g(u,m,_,y){for(var b=null,T=null,A=m,C=m=0,E=null;A!==null&&C<_.length;C++){A.index>C?(E=A,A=null):E=A.sibling;var S=f(u,A,_[C],y);if(S===null){A===null&&(A=E);break}t&&A&&S.alternate===null&&e(u,A),m=s(S,m,C),T===null?b=S:T.sibling=S,T=S,A=E}if(C===_.length)return n(u,A),xt&&Mr(u,C),b;if(A===null){for(;C<_.length;C++)A=h(u,_[C],y),A!==null&&(m=s(A,m,C),T===null?b=A:T.sibling=A,T=A);return xt&&Mr(u,C),b}for(A=i(u,A);C<_.length;C++)E=p(A,u,C,_[C],y),E!==null&&(t&&E.alternate!==null&&A.delete(E.key===null?C:E.key),m=s(E,m,C),T===null?b=E:T.sibling=E,T=E);return t&&A.forEach(function(P){return e(u,P)}),xt&&Mr(u,C),b}function x(u,m,_,y){var b=Ks(_);if(typeof b!="function")throw Error(ie(150));if(_=b.call(_),_==null)throw Error(ie(151));for(var T=b=null,A=m,C=m=0,E=null,S=_.next();A!==null&&!S.done;C++,S=_.next()){A.index>C?(E=A,A=null):E=A.sibling;var P=f(u,A,S.value,y);if(P===null){A===null&&(A=E);break}t&&A&&P.alternate===null&&e(u,A),m=s(P,m,C),T===null?b=P:T.sibling=P,T=P,A=E}if(S.done)return n(u,A),xt&&Mr(u,C),b;if(A===null){for(;!S.done;C++,S=_.next())S=h(u,S.value,y),S!==null&&(m=s(S,m,C),T===null?b=S:T.sibling=S,T=S);return xt&&Mr(u,C),b}for(A=i(u,A);!S.done;C++,S=_.next())S=p(A,u,C,S.value,y),S!==null&&(t&&S.alternate!==null&&A.delete(S.key===null?C:S.key),m=s(S,m,C),T===null?b=S:T.sibling=S,T=S);return t&&A.forEach(function(H){return e(u,H)}),xt&&Mr(u,C),b}function v(u,m,_,y){if(typeof _=="object"&&_!==null&&_.type===as&&_.key===null&&(_=_.props.children),typeof _=="object"&&_!==null){switch(_.$$typeof){case aa:e:{for(var b=_.key,T=m;T!==null;){if(T.key===b){if(b=_.type,b===as){if(T.tag===7){n(u,T.sibling),m=r(T,_.props.children),m.return=u,u=m;break e}}else if(T.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===Xi&&np(b)===T.type){n(u,T.sibling),m=r(T,_.props),m.ref=no(u,T,_),m.return=u,u=m;break e}n(u,T);break}else e(u,T);T=T.sibling}_.type===as?(m=Ur(_.props.children,u.mode,y,_.key),m.return=u,u=m):(y=ol(_.type,_.key,_.props,null,u.mode,y),y.ref=no(u,m,_),y.return=u,u=y)}return o(u);case os:e:{for(T=_.key;m!==null;){if(m.key===T)if(m.tag===4&&m.stateNode.containerInfo===_.containerInfo&&m.stateNode.implementation===_.implementation){n(u,m.sibling),m=r(m,_.children||[]),m.return=u,u=m;break e}else{n(u,m);break}else e(u,m);m=m.sibling}m=Fc(_,u.mode,y),m.return=u,u=m}return o(u);case Xi:return T=_._init,v(u,m,T(_._payload),y)}if(go(_))return g(u,m,_,y);if(Ks(_))return x(u,m,_,y);va(u,_)}return typeof _=="string"&&_!==""||typeof _=="number"?(_=""+_,m!==null&&m.tag===6?(n(u,m.sibling),m=r(m,_),m.return=u,u=m):(n(u,m),m=Nc(_,u.mode,y),m.return=u,u=m),o(u)):n(u,m)}return v}var Ds=Z0(!0),q0=Z0(!1),Al=hr(null),Cl=null,ms=null,Cf=null;function Rf(){Cf=ms=Cl=null}function bf(t){var e=Al.current;vt(Al),t._currentValue=e}function Zu(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function Es(t,e){Cl=t,Cf=ms=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(cn=!0),t.firstContext=null)}function Fn(t){var e=t._currentValue;if(Cf!==t)if(t={context:t,memoizedValue:e,next:null},ms===null){if(Cl===null)throw Error(ie(308));ms=t,Cl.dependencies={lanes:0,firstContext:t}}else ms=ms.next=t;return e}var br=null;function Pf(t){br===null?br=[t]:br.push(t)}function $0(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,Pf(e)):(n.next=r.next,r.next=n),e.interleaved=n,Di(t,i)}function Di(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var ji=!1;function Lf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function K0(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Ri(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function nr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,Je&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Di(t,n)}return r=i.interleaved,r===null?(e.next=e,Pf(i)):(e.next=r.next,r.next=e),i.interleaved=e,Di(t,n)}function el(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,gf(t,n)}}function ip(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Rl(t,e,n,i){var r=t.updateQueue;ji=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,c=l.next;l.next=null,o===null?s=c:o.next=c,o=l;var d=t.alternate;d!==null&&(d=d.updateQueue,a=d.lastBaseUpdate,a!==o&&(a===null?d.firstBaseUpdate=c:a.next=c,d.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;o=0,d=c=l=null,a=s;do{var f=a.lane,p=a.eventTime;if((i&f)===f){d!==null&&(d=d.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var g=t,x=a;switch(f=e,p=n,x.tag){case 1:if(g=x.payload,typeof g=="function"){h=g.call(p,h,f);break e}h=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=x.payload,f=typeof g=="function"?g.call(p,h,f):g,f==null)break e;h=wt({},h,f);break e;case 2:ji=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,f=r.effects,f===null?r.effects=[a]:f.push(a))}else p={eventTime:p,lane:f,tag:a.tag,payload:a.payload,callback:a.callback,next:null},d===null?(c=d=p,l=h):d=d.next=p,o|=f;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;f=a,a=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);if(d===null&&(l=h),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=d,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Or|=o,t.lanes=o,t.memoizedState=h}}function rp(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(ie(191,r));r.call(i)}}}var Qo={},ci=hr(Qo),Ho=hr(Qo),Vo=hr(Qo);function Pr(t){if(t===Qo)throw Error(ie(174));return t}function Df(t,e){switch(ft(Vo,e),ft(Ho,t),ft(ci,Qo),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Ru(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Ru(e,t)}vt(ci),ft(ci,e)}function Is(){vt(ci),vt(Ho),vt(Vo)}function Q0(t){Pr(Vo.current);var e=Pr(ci.current),n=Ru(e,t.type);e!==n&&(ft(Ho,t),ft(ci,n))}function If(t){Ho.current===t&&(vt(ci),vt(Ho))}var Mt=hr(0);function bl(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var bc=[];function Uf(){for(var t=0;t<bc.length;t++)bc[t]._workInProgressVersionPrimary=null;bc.length=0}var tl=Ni.ReactCurrentDispatcher,Pc=Ni.ReactCurrentBatchConfig,kr=0,Et=null,Lt=null,Ft=null,Pl=!1,Ao=!1,Go=0,Ux=0;function Xt(){throw Error(ie(321))}function Nf(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!ei(t[n],e[n]))return!1;return!0}function Ff(t,e,n,i,r,s){if(kr=s,Et=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,tl.current=t===null||t.memoizedState===null?Ox:zx,t=n(i,r),Ao){s=0;do{if(Ao=!1,Go=0,25<=s)throw Error(ie(301));s+=1,Ft=Lt=null,e.updateQueue=null,tl.current=Bx,t=n(i,r)}while(Ao)}if(tl.current=Ll,e=Lt!==null&&Lt.next!==null,kr=0,Ft=Lt=Et=null,Pl=!1,e)throw Error(ie(300));return t}function kf(){var t=Go!==0;return Go=0,t}function ii(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ft===null?Et.memoizedState=Ft=t:Ft=Ft.next=t,Ft}function kn(){if(Lt===null){var t=Et.alternate;t=t!==null?t.memoizedState:null}else t=Lt.next;var e=Ft===null?Et.memoizedState:Ft.next;if(e!==null)Ft=e,Lt=t;else{if(t===null)throw Error(ie(310));Lt=t,t={memoizedState:Lt.memoizedState,baseState:Lt.baseState,baseQueue:Lt.baseQueue,queue:Lt.queue,next:null},Ft===null?Et.memoizedState=Ft=t:Ft=Ft.next=t}return Ft}function Wo(t,e){return typeof e=="function"?e(t):e}function Lc(t){var e=kn(),n=e.queue;if(n===null)throw Error(ie(311));n.lastRenderedReducer=t;var i=Lt,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,c=s;do{var d=c.lane;if((kr&d)===d)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:t(i,c.action);else{var h={lane:d,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=h,o=i):l=l.next=h,Et.lanes|=d,Or|=d}c=c.next}while(c!==null&&c!==s);l===null?o=i:l.next=a,ei(i,e.memoizedState)||(cn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,Et.lanes|=s,Or|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Dc(t){var e=kn(),n=e.queue;if(n===null)throw Error(ie(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var o=r=r.next;do s=t(s,o.action),o=o.next;while(o!==r);ei(s,e.memoizedState)||(cn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function J0(){}function eg(t,e){var n=Et,i=kn(),r=e(),s=!ei(i.memoizedState,r);if(s&&(i.memoizedState=r,cn=!0),i=i.queue,Of(ig.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||Ft!==null&&Ft.memoizedState.tag&1){if(n.flags|=2048,Xo(9,ng.bind(null,n,i,r,e),void 0,null),zt===null)throw Error(ie(349));kr&30||tg(n,e,r)}return r}function tg(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Et.updateQueue,e===null?(e={lastEffect:null,stores:null},Et.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function ng(t,e,n,i){e.value=n,e.getSnapshot=i,rg(e)&&sg(t)}function ig(t,e,n){return n(function(){rg(e)&&sg(t)})}function rg(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!ei(t,n)}catch{return!0}}function sg(t){var e=Di(t,1);e!==null&&Kn(e,t,1,-1)}function sp(t){var e=ii();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Wo,lastRenderedState:t},e.queue=t,t=t.dispatch=kx.bind(null,Et,t),[e.memoizedState,t]}function Xo(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=Et.updateQueue,e===null?(e={lastEffect:null,stores:null},Et.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function og(){return kn().memoizedState}function nl(t,e,n,i){var r=ii();Et.flags|=t,r.memoizedState=Xo(1|e,n,void 0,i===void 0?null:i)}function Zl(t,e,n,i){var r=kn();i=i===void 0?null:i;var s=void 0;if(Lt!==null){var o=Lt.memoizedState;if(s=o.destroy,i!==null&&Nf(i,o.deps)){r.memoizedState=Xo(e,n,s,i);return}}Et.flags|=t,r.memoizedState=Xo(1|e,n,s,i)}function op(t,e){return nl(8390656,8,t,e)}function Of(t,e){return Zl(2048,8,t,e)}function ag(t,e){return Zl(4,2,t,e)}function lg(t,e){return Zl(4,4,t,e)}function cg(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function ug(t,e,n){return n=n!=null?n.concat([t]):null,Zl(4,4,cg.bind(null,e,t),n)}function zf(){}function dg(t,e){var n=kn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Nf(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function fg(t,e){var n=kn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Nf(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function hg(t,e,n){return kr&21?(ei(n,e)||(n=v0(),Et.lanes|=n,Or|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,cn=!0),t.memoizedState=n)}function Nx(t,e){var n=st;st=n!==0&&4>n?n:4,t(!0);var i=Pc.transition;Pc.transition={};try{t(!1),e()}finally{st=n,Pc.transition=i}}function pg(){return kn().memoizedState}function Fx(t,e,n){var i=rr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},mg(t))gg(e,n);else if(n=$0(t,e,n,i),n!==null){var r=tn();Kn(n,t,i,r),_g(n,e,i)}}function kx(t,e,n){var i=rr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(mg(t))gg(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,n);if(r.hasEagerState=!0,r.eagerState=a,ei(a,o)){var l=e.interleaved;l===null?(r.next=r,Pf(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=$0(t,e,r,i),n!==null&&(r=tn(),Kn(n,t,i,r),_g(n,e,i))}}function mg(t){var e=t.alternate;return t===Et||e!==null&&e===Et}function gg(t,e){Ao=Pl=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function _g(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,gf(t,n)}}var Ll={readContext:Fn,useCallback:Xt,useContext:Xt,useEffect:Xt,useImperativeHandle:Xt,useInsertionEffect:Xt,useLayoutEffect:Xt,useMemo:Xt,useReducer:Xt,useRef:Xt,useState:Xt,useDebugValue:Xt,useDeferredValue:Xt,useTransition:Xt,useMutableSource:Xt,useSyncExternalStore:Xt,useId:Xt,unstable_isNewReconciler:!1},Ox={readContext:Fn,useCallback:function(t,e){return ii().memoizedState=[t,e===void 0?null:e],t},useContext:Fn,useEffect:op,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,nl(4194308,4,cg.bind(null,e,t),n)},useLayoutEffect:function(t,e){return nl(4194308,4,t,e)},useInsertionEffect:function(t,e){return nl(4,2,t,e)},useMemo:function(t,e){var n=ii();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=ii();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=Fx.bind(null,Et,t),[i.memoizedState,t]},useRef:function(t){var e=ii();return t={current:t},e.memoizedState=t},useState:sp,useDebugValue:zf,useDeferredValue:function(t){return ii().memoizedState=t},useTransition:function(){var t=sp(!1),e=t[0];return t=Nx.bind(null,t[1]),ii().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=Et,r=ii();if(xt){if(n===void 0)throw Error(ie(407));n=n()}else{if(n=e(),zt===null)throw Error(ie(349));kr&30||tg(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,op(ig.bind(null,i,s,t),[t]),i.flags|=2048,Xo(9,ng.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=ii(),e=zt.identifierPrefix;if(xt){var n=Ti,i=wi;n=(i&~(1<<32-$n(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=Go++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=Ux++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},zx={readContext:Fn,useCallback:dg,useContext:Fn,useEffect:Of,useImperativeHandle:ug,useInsertionEffect:ag,useLayoutEffect:lg,useMemo:fg,useReducer:Lc,useRef:og,useState:function(){return Lc(Wo)},useDebugValue:zf,useDeferredValue:function(t){var e=kn();return hg(e,Lt.memoizedState,t)},useTransition:function(){var t=Lc(Wo)[0],e=kn().memoizedState;return[t,e]},useMutableSource:J0,useSyncExternalStore:eg,useId:pg,unstable_isNewReconciler:!1},Bx={readContext:Fn,useCallback:dg,useContext:Fn,useEffect:Of,useImperativeHandle:ug,useInsertionEffect:ag,useLayoutEffect:lg,useMemo:fg,useReducer:Dc,useRef:og,useState:function(){return Dc(Wo)},useDebugValue:zf,useDeferredValue:function(t){var e=kn();return Lt===null?e.memoizedState=t:hg(e,Lt.memoizedState,t)},useTransition:function(){var t=Dc(Wo)[0],e=kn().memoizedState;return[t,e]},useMutableSource:J0,useSyncExternalStore:eg,useId:pg,unstable_isNewReconciler:!1};function Xn(t,e){if(t&&t.defaultProps){e=wt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function qu(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:wt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var ql={isMounted:function(t){return(t=t._reactInternals)?Gr(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=tn(),r=rr(t),s=Ri(i,r);s.payload=e,n!=null&&(s.callback=n),e=nr(t,s,r),e!==null&&(Kn(e,t,r,i),el(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=tn(),r=rr(t),s=Ri(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=nr(t,s,r),e!==null&&(Kn(e,t,r,i),el(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=tn(),i=rr(t),r=Ri(n,i);r.tag=2,e!=null&&(r.callback=e),e=nr(t,r,i),e!==null&&(Kn(e,t,i,n),el(e,t,i))}};function ap(t,e,n,i,r,s,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!ko(n,i)||!ko(r,s):!0}function vg(t,e,n){var i=!1,r=cr,s=e.contextType;return typeof s=="object"&&s!==null?s=Fn(s):(r=dn(e)?Nr:Qt.current,i=e.contextTypes,s=(i=i!=null)?Ps(t,r):cr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=ql,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function lp(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&ql.enqueueReplaceState(e,e.state,null)}function $u(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Lf(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Fn(s):(s=dn(e)?Nr:Qt.current,r.context=Ps(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(qu(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&ql.enqueueReplaceState(r,r.state,null),Rl(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function Us(t,e){try{var n="",i=e;do n+=pv(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function Ic(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function Ku(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var Hx=typeof WeakMap=="function"?WeakMap:Map;function xg(t,e,n){n=Ri(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){Il||(Il=!0,ad=i),Ku(t,e)},n}function yg(t,e,n){n=Ri(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){Ku(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){Ku(t,e),typeof i!="function"&&(ir===null?ir=new Set([this]):ir.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function cp(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new Hx;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=ty.bind(null,t,e,n),e.then(t,t))}function up(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function dp(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=Ri(-1,1),e.tag=2,nr(n,e,1))),n.lanes|=1),t)}var Vx=Ni.ReactCurrentOwner,cn=!1;function en(t,e,n,i){e.child=t===null?q0(e,null,n,i):Ds(e,t.child,n,i)}function fp(t,e,n,i,r){n=n.render;var s=e.ref;return Es(e,r),i=Ff(t,e,n,i,s,r),n=kf(),t!==null&&!cn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Ii(t,e,r)):(xt&&n&&wf(e),e.flags|=1,en(t,e,i,r),e.child)}function hp(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!Yf(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,Sg(t,e,s,i,r)):(t=ol(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:ko,n(o,i)&&t.ref===e.ref)return Ii(t,e,r)}return e.flags|=1,t=sr(s,i),t.ref=e.ref,t.return=e,e.child=t}function Sg(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(ko(s,i)&&t.ref===e.ref)if(cn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(cn=!0);else return e.lanes=t.lanes,Ii(t,e,r)}return Qu(t,e,n,i,r)}function Mg(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},ft(_s,yn),yn|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,ft(_s,yn),yn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,ft(_s,yn),yn|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,ft(_s,yn),yn|=i;return en(t,e,r,n),e.child}function Eg(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Qu(t,e,n,i,r){var s=dn(n)?Nr:Qt.current;return s=Ps(e,s),Es(e,r),n=Ff(t,e,n,i,s,r),i=kf(),t!==null&&!cn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Ii(t,e,r)):(xt&&i&&wf(e),e.flags|=1,en(t,e,n,r),e.child)}function pp(t,e,n,i,r){if(dn(n)){var s=!0;El(e)}else s=!1;if(Es(e,r),e.stateNode===null)il(t,e),vg(e,n,i),$u(e,n,i,r),i=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,c=n.contextType;typeof c=="object"&&c!==null?c=Fn(c):(c=dn(n)?Nr:Qt.current,c=Ps(e,c));var d=n.getDerivedStateFromProps,h=typeof d=="function"||typeof o.getSnapshotBeforeUpdate=="function";h||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==c)&&lp(e,o,i,c),ji=!1;var f=e.memoizedState;o.state=f,Rl(e,i,o,r),l=e.memoizedState,a!==i||f!==l||un.current||ji?(typeof d=="function"&&(qu(e,n,d,i),l=e.memoizedState),(a=ji||ap(e,n,a,i,f,l,c))?(h||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=c,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,K0(t,e),a=e.memoizedProps,c=e.type===e.elementType?a:Xn(e.type,a),o.props=c,h=e.pendingProps,f=o.context,l=n.contextType,typeof l=="object"&&l!==null?l=Fn(l):(l=dn(n)?Nr:Qt.current,l=Ps(e,l));var p=n.getDerivedStateFromProps;(d=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==h||f!==l)&&lp(e,o,i,l),ji=!1,f=e.memoizedState,o.state=f,Rl(e,i,o,r);var g=e.memoizedState;a!==h||f!==g||un.current||ji?(typeof p=="function"&&(qu(e,n,p,i),g=e.memoizedState),(c=ji||ap(e,n,c,i,f,g,l)||!1)?(d||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,g,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,g,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=g),o.props=i,o.state=g,o.context=l,i=c):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),i=!1)}return Ju(t,e,n,i,s,r)}function Ju(t,e,n,i,r,s){Eg(t,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&Jh(e,n,!1),Ii(t,e,s);i=e.stateNode,Vx.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&o?(e.child=Ds(e,t.child,null,s),e.child=Ds(e,null,a,s)):en(t,e,a,s),e.memoizedState=i.state,r&&Jh(e,n,!0),e.child}function wg(t){var e=t.stateNode;e.pendingContext?Qh(t,e.pendingContext,e.pendingContext!==e.context):e.context&&Qh(t,e.context,!1),Df(t,e.containerInfo)}function mp(t,e,n,i,r){return Ls(),Af(r),e.flags|=256,en(t,e,n,i),e.child}var ed={dehydrated:null,treeContext:null,retryLane:0};function td(t){return{baseLanes:t,cachePool:null,transitions:null}}function Tg(t,e,n){var i=e.pendingProps,r=Mt.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),ft(Mt,r&1),t===null)return Yu(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,t=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Ql(o,i,0,null),t=Ur(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=td(n),e.memoizedState=ed,t):Bf(e,o));if(r=t.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return Gx(t,e,o,i,a,r,n);if(s){s=i.fallback,o=e.mode,r=t.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=sr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=sr(a,s):(s=Ur(s,o,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=t.child.memoizedState,o=o===null?td(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=t.childLanes&~n,e.memoizedState=ed,i}return s=t.child,t=s.sibling,i=sr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Bf(t,e){return e=Ql({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function xa(t,e,n,i){return i!==null&&Af(i),Ds(e,t.child,null,n),t=Bf(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function Gx(t,e,n,i,r,s,o){if(n)return e.flags&256?(e.flags&=-257,i=Ic(Error(ie(422))),xa(t,e,o,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Ql({mode:"visible",children:i.children},r,0,null),s=Ur(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&Ds(e,t.child,null,o),e.child.memoizedState=td(o),e.memoizedState=ed,s);if(!(e.mode&1))return xa(t,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(ie(419)),i=Ic(s,i,void 0),xa(t,e,o,i)}if(a=(o&t.childLanes)!==0,cn||a){if(i=zt,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Di(t,r),Kn(i,t,r,-1))}return jf(),i=Ic(Error(ie(421))),xa(t,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=ny.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,Mn=tr(r.nextSibling),En=e,xt=!0,Yn=null,t!==null&&(Ln[Dn++]=wi,Ln[Dn++]=Ti,Ln[Dn++]=Fr,wi=t.id,Ti=t.overflow,Fr=e),e=Bf(e,i.children),e.flags|=4096,e)}function gp(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),Zu(t.return,e,n)}function Uc(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function Ag(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(en(t,e,i.children,n),i=Mt.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&gp(t,n,e);else if(t.tag===19)gp(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(ft(Mt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&bl(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),Uc(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&bl(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}Uc(e,!0,n,null,s);break;case"together":Uc(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function il(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function Ii(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Or|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(ie(153));if(e.child!==null){for(t=e.child,n=sr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=sr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function Wx(t,e,n){switch(e.tag){case 3:wg(e),Ls();break;case 5:Q0(e);break;case 1:dn(e.type)&&El(e);break;case 4:Df(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;ft(Al,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(ft(Mt,Mt.current&1),e.flags|=128,null):n&e.child.childLanes?Tg(t,e,n):(ft(Mt,Mt.current&1),t=Ii(t,e,n),t!==null?t.sibling:null);ft(Mt,Mt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return Ag(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),ft(Mt,Mt.current),i)break;return null;case 22:case 23:return e.lanes=0,Mg(t,e,n)}return Ii(t,e,n)}var Cg,nd,Rg,bg;Cg=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};nd=function(){};Rg=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,Pr(ci.current);var s=null;switch(n){case"input":r=wu(t,r),i=wu(t,i),s=[];break;case"select":r=wt({},r,{value:void 0}),i=wt({},i,{value:void 0}),s=[];break;case"textarea":r=Cu(t,r),i=Cu(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=Sl)}bu(n,i);var o;n=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var a=r[c];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Po.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(a=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(n||(n={}),n[o]=l[o])}else n||(s||(s=[]),s.push(c,n)),n=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Po.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&gt("scroll",t),s||a===l||(s=[])):(s=s||[]).push(c,l))}n&&(s=s||[]).push("style",n);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};bg=function(t,e,n,i){n!==i&&(e.flags|=4)};function io(t,e){if(!xt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function jt(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function Xx(t,e,n){var i=e.pendingProps;switch(Tf(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return jt(e),null;case 1:return dn(e.type)&&Ml(),jt(e),null;case 3:return i=e.stateNode,Is(),vt(un),vt(Qt),Uf(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(_a(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Yn!==null&&(ud(Yn),Yn=null))),nd(t,e),jt(e),null;case 5:If(e);var r=Pr(Vo.current);if(n=e.type,t!==null&&e.stateNode!=null)Rg(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(ie(166));return jt(e),null}if(t=Pr(ci.current),_a(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[si]=e,i[Bo]=s,t=(e.mode&1)!==0,n){case"dialog":gt("cancel",i),gt("close",i);break;case"iframe":case"object":case"embed":gt("load",i);break;case"video":case"audio":for(r=0;r<vo.length;r++)gt(vo[r],i);break;case"source":gt("error",i);break;case"img":case"image":case"link":gt("error",i),gt("load",i);break;case"details":gt("toggle",i);break;case"input":Th(i,s),gt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},gt("invalid",i);break;case"textarea":Ch(i,s),gt("invalid",i)}bu(n,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&ga(i.textContent,a,t),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&ga(i.textContent,a,t),r=["children",""+a]):Po.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&gt("scroll",i)}switch(n){case"input":la(i),Ah(i,s,!0);break;case"textarea":la(i),Rh(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Sl)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=i0(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=o.createElement(n,{is:i.is}):(t=o.createElement(n),n==="select"&&(o=t,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):t=o.createElementNS(t,n),t[si]=e,t[Bo]=i,Cg(t,e,!1,!1),e.stateNode=t;e:{switch(o=Pu(n,i),n){case"dialog":gt("cancel",t),gt("close",t),r=i;break;case"iframe":case"object":case"embed":gt("load",t),r=i;break;case"video":case"audio":for(r=0;r<vo.length;r++)gt(vo[r],t);r=i;break;case"source":gt("error",t),r=i;break;case"img":case"image":case"link":gt("error",t),gt("load",t),r=i;break;case"details":gt("toggle",t),r=i;break;case"input":Th(t,i),r=wu(t,i),gt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=wt({},i,{value:void 0}),gt("invalid",t);break;case"textarea":Ch(t,i),r=Cu(t,i),gt("invalid",t);break;default:r=i}bu(n,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?o0(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&r0(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&Lo(t,l):typeof l=="number"&&Lo(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Po.hasOwnProperty(s)?l!=null&&s==="onScroll"&&gt("scroll",t):l!=null&&uf(t,s,l,o))}switch(n){case"input":la(t),Ah(t,i,!1);break;case"textarea":la(t),Rh(t);break;case"option":i.value!=null&&t.setAttribute("value",""+lr(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?xs(t,!!i.multiple,s,!1):i.defaultValue!=null&&xs(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=Sl)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return jt(e),null;case 6:if(t&&e.stateNode!=null)bg(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(ie(166));if(n=Pr(Vo.current),Pr(ci.current),_a(e)){if(i=e.stateNode,n=e.memoizedProps,i[si]=e,(s=i.nodeValue!==n)&&(t=En,t!==null))switch(t.tag){case 3:ga(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&ga(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[si]=e,e.stateNode=i}return jt(e),null;case 13:if(vt(Mt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(xt&&Mn!==null&&e.mode&1&&!(e.flags&128))Y0(),Ls(),e.flags|=98560,s=!1;else if(s=_a(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(ie(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(ie(317));s[si]=e}else Ls(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;jt(e),s=!1}else Yn!==null&&(ud(Yn),Yn=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||Mt.current&1?Dt===0&&(Dt=3):jf())),e.updateQueue!==null&&(e.flags|=4),jt(e),null);case 4:return Is(),nd(t,e),t===null&&Oo(e.stateNode.containerInfo),jt(e),null;case 10:return bf(e.type._context),jt(e),null;case 17:return dn(e.type)&&Ml(),jt(e),null;case 19:if(vt(Mt),s=e.memoizedState,s===null)return jt(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)io(s,!1);else{if(Dt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=bl(t),o!==null){for(e.flags|=128,io(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,t=o.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return ft(Mt,Mt.current&1|2),e.child}t=t.sibling}s.tail!==null&&Rt()>Ns&&(e.flags|=128,i=!0,io(s,!1),e.lanes=4194304)}else{if(!i)if(t=bl(o),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),io(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!xt)return jt(e),null}else 2*Rt()-s.renderingStartTime>Ns&&n!==1073741824&&(e.flags|=128,i=!0,io(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(n=s.last,n!==null?n.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Rt(),e.sibling=null,n=Mt.current,ft(Mt,i?n&1|2:n&1),e):(jt(e),null);case 22:case 23:return Xf(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?yn&1073741824&&(jt(e),e.subtreeFlags&6&&(e.flags|=8192)):jt(e),null;case 24:return null;case 25:return null}throw Error(ie(156,e.tag))}function jx(t,e){switch(Tf(e),e.tag){case 1:return dn(e.type)&&Ml(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Is(),vt(un),vt(Qt),Uf(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return If(e),null;case 13:if(vt(Mt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(ie(340));Ls()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return vt(Mt),null;case 4:return Is(),null;case 10:return bf(e.type._context),null;case 22:case 23:return Xf(),null;case 24:return null;default:return null}}var ya=!1,$t=!1,Yx=typeof WeakSet=="function"?WeakSet:Set,me=null;function gs(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){At(t,e,i)}else n.current=null}function id(t,e,n){try{n()}catch(i){At(t,e,i)}}var _p=!1;function Zx(t,e){if(Bu=vl,t=U0(),Ef(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,a=-1,l=-1,c=0,d=0,h=t,f=null;t:for(;;){for(var p;h!==n||r!==0&&h.nodeType!==3||(a=o+r),h!==s||i!==0&&h.nodeType!==3||(l=o+i),h.nodeType===3&&(o+=h.nodeValue.length),(p=h.firstChild)!==null;)f=h,h=p;for(;;){if(h===t)break t;if(f===n&&++c===r&&(a=o),f===s&&++d===i&&(l=o),(p=h.nextSibling)!==null)break;h=f,f=h.parentNode}h=p}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Hu={focusedElem:t,selectionRange:n},vl=!1,me=e;me!==null;)if(e=me,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,me=t;else for(;me!==null;){e=me;try{var g=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(g!==null){var x=g.memoizedProps,v=g.memoizedState,u=e.stateNode,m=u.getSnapshotBeforeUpdate(e.elementType===e.type?x:Xn(e.type,x),v);u.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var _=e.stateNode.containerInfo;_.nodeType===1?_.textContent="":_.nodeType===9&&_.documentElement&&_.removeChild(_.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(ie(163))}}catch(y){At(e,e.return,y)}if(t=e.sibling,t!==null){t.return=e.return,me=t;break}me=e.return}return g=_p,_p=!1,g}function Co(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&id(e,n,s)}r=r.next}while(r!==i)}}function $l(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function rd(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function Pg(t){var e=t.alternate;e!==null&&(t.alternate=null,Pg(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[si],delete e[Bo],delete e[Wu],delete e[Px],delete e[Lx])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function Lg(t){return t.tag===5||t.tag===3||t.tag===4}function vp(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Lg(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function sd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Sl));else if(i!==4&&(t=t.child,t!==null))for(sd(t,e,n),t=t.sibling;t!==null;)sd(t,e,n),t=t.sibling}function od(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(od(t,e,n),t=t.sibling;t!==null;)od(t,e,n),t=t.sibling}var Ht=null,jn=!1;function Oi(t,e,n){for(n=n.child;n!==null;)Dg(t,e,n),n=n.sibling}function Dg(t,e,n){if(li&&typeof li.onCommitFiberUnmount=="function")try{li.onCommitFiberUnmount(Vl,n)}catch{}switch(n.tag){case 5:$t||gs(n,e);case 6:var i=Ht,r=jn;Ht=null,Oi(t,e,n),Ht=i,jn=r,Ht!==null&&(jn?(t=Ht,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):Ht.removeChild(n.stateNode));break;case 18:Ht!==null&&(jn?(t=Ht,n=n.stateNode,t.nodeType===8?Cc(t.parentNode,n):t.nodeType===1&&Cc(t,n),No(t)):Cc(Ht,n.stateNode));break;case 4:i=Ht,r=jn,Ht=n.stateNode.containerInfo,jn=!0,Oi(t,e,n),Ht=i,jn=r;break;case 0:case 11:case 14:case 15:if(!$t&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&id(n,e,o),r=r.next}while(r!==i)}Oi(t,e,n);break;case 1:if(!$t&&(gs(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(a){At(n,e,a)}Oi(t,e,n);break;case 21:Oi(t,e,n);break;case 22:n.mode&1?($t=(i=$t)||n.memoizedState!==null,Oi(t,e,n),$t=i):Oi(t,e,n);break;default:Oi(t,e,n)}}function xp(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new Yx),e.forEach(function(i){var r=iy.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function Hn(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:Ht=a.stateNode,jn=!1;break e;case 3:Ht=a.stateNode.containerInfo,jn=!0;break e;case 4:Ht=a.stateNode.containerInfo,jn=!0;break e}a=a.return}if(Ht===null)throw Error(ie(160));Dg(s,o,r),Ht=null,jn=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){At(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Ig(e,t),e=e.sibling}function Ig(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Hn(e,t),ni(t),i&4){try{Co(3,t,t.return),$l(3,t)}catch(x){At(t,t.return,x)}try{Co(5,t,t.return)}catch(x){At(t,t.return,x)}}break;case 1:Hn(e,t),ni(t),i&512&&n!==null&&gs(n,n.return);break;case 5:if(Hn(e,t),ni(t),i&512&&n!==null&&gs(n,n.return),t.flags&32){var r=t.stateNode;try{Lo(r,"")}catch(x){At(t,t.return,x)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,o=n!==null?n.memoizedProps:s,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&t0(r,s),Pu(a,o);var c=Pu(a,s);for(o=0;o<l.length;o+=2){var d=l[o],h=l[o+1];d==="style"?o0(r,h):d==="dangerouslySetInnerHTML"?r0(r,h):d==="children"?Lo(r,h):uf(r,d,h,c)}switch(a){case"input":Tu(r,s);break;case"textarea":n0(r,s);break;case"select":var f=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?xs(r,!!s.multiple,p,!1):f!==!!s.multiple&&(s.defaultValue!=null?xs(r,!!s.multiple,s.defaultValue,!0):xs(r,!!s.multiple,s.multiple?[]:"",!1))}r[Bo]=s}catch(x){At(t,t.return,x)}}break;case 6:if(Hn(e,t),ni(t),i&4){if(t.stateNode===null)throw Error(ie(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(x){At(t,t.return,x)}}break;case 3:if(Hn(e,t),ni(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{No(e.containerInfo)}catch(x){At(t,t.return,x)}break;case 4:Hn(e,t),ni(t);break;case 13:Hn(e,t),ni(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Gf=Rt())),i&4&&xp(t);break;case 22:if(d=n!==null&&n.memoizedState!==null,t.mode&1?($t=(c=$t)||d,Hn(e,t),$t=c):Hn(e,t),ni(t),i&8192){if(c=t.memoizedState!==null,(t.stateNode.isHidden=c)&&!d&&t.mode&1)for(me=t,d=t.child;d!==null;){for(h=me=d;me!==null;){switch(f=me,p=f.child,f.tag){case 0:case 11:case 14:case 15:Co(4,f,f.return);break;case 1:gs(f,f.return);var g=f.stateNode;if(typeof g.componentWillUnmount=="function"){i=f,n=f.return;try{e=i,g.props=e.memoizedProps,g.state=e.memoizedState,g.componentWillUnmount()}catch(x){At(i,n,x)}}break;case 5:gs(f,f.return);break;case 22:if(f.memoizedState!==null){Sp(h);continue}}p!==null?(p.return=f,me=p):Sp(h)}d=d.sibling}e:for(d=null,h=t;;){if(h.tag===5){if(d===null){d=h;try{r=h.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=h.stateNode,l=h.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=s0("display",o))}catch(x){At(t,t.return,x)}}}else if(h.tag===6){if(d===null)try{h.stateNode.nodeValue=c?"":h.memoizedProps}catch(x){At(t,t.return,x)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===t)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===t)break e;for(;h.sibling===null;){if(h.return===null||h.return===t)break e;d===h&&(d=null),h=h.return}d===h&&(d=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:Hn(e,t),ni(t),i&4&&xp(t);break;case 21:break;default:Hn(e,t),ni(t)}}function ni(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(Lg(n)){var i=n;break e}n=n.return}throw Error(ie(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Lo(r,""),i.flags&=-33);var s=vp(t);od(t,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=vp(t);sd(t,a,o);break;default:throw Error(ie(161))}}catch(l){At(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function qx(t,e,n){me=t,Ug(t)}function Ug(t,e,n){for(var i=(t.mode&1)!==0;me!==null;){var r=me,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||ya;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||$t;a=ya;var c=$t;if(ya=o,($t=l)&&!c)for(me=r;me!==null;)o=me,l=o.child,o.tag===22&&o.memoizedState!==null?Mp(r):l!==null?(l.return=o,me=l):Mp(r);for(;s!==null;)me=s,Ug(s),s=s.sibling;me=r,ya=a,$t=c}yp(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,me=s):yp(t)}}function yp(t){for(;me!==null;){var e=me;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:$t||$l(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!$t)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:Xn(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&rp(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}rp(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var d=c.memoizedState;if(d!==null){var h=d.dehydrated;h!==null&&No(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(ie(163))}$t||e.flags&512&&rd(e)}catch(f){At(e,e.return,f)}}if(e===t){me=null;break}if(n=e.sibling,n!==null){n.return=e.return,me=n;break}me=e.return}}function Sp(t){for(;me!==null;){var e=me;if(e===t){me=null;break}var n=e.sibling;if(n!==null){n.return=e.return,me=n;break}me=e.return}}function Mp(t){for(;me!==null;){var e=me;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{$l(4,e)}catch(l){At(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){At(e,r,l)}}var s=e.return;try{rd(e)}catch(l){At(e,s,l)}break;case 5:var o=e.return;try{rd(e)}catch(l){At(e,o,l)}}}catch(l){At(e,e.return,l)}if(e===t){me=null;break}var a=e.sibling;if(a!==null){a.return=e.return,me=a;break}me=e.return}}var $x=Math.ceil,Dl=Ni.ReactCurrentDispatcher,Hf=Ni.ReactCurrentOwner,Nn=Ni.ReactCurrentBatchConfig,Je=0,zt=null,Pt=null,Vt=0,yn=0,_s=hr(0),Dt=0,jo=null,Or=0,Kl=0,Vf=0,Ro=null,an=null,Gf=0,Ns=1/0,Si=null,Il=!1,ad=null,ir=null,Sa=!1,Ki=null,Ul=0,bo=0,ld=null,rl=-1,sl=0;function tn(){return Je&6?Rt():rl!==-1?rl:rl=Rt()}function rr(t){return t.mode&1?Je&2&&Vt!==0?Vt&-Vt:Ix.transition!==null?(sl===0&&(sl=v0()),sl):(t=st,t!==0||(t=window.event,t=t===void 0?16:T0(t.type)),t):1}function Kn(t,e,n,i){if(50<bo)throw bo=0,ld=null,Error(ie(185));qo(t,n,i),(!(Je&2)||t!==zt)&&(t===zt&&(!(Je&2)&&(Kl|=n),Dt===4&&Zi(t,Vt)),fn(t,i),n===1&&Je===0&&!(e.mode&1)&&(Ns=Rt()+500,Yl&&pr()))}function fn(t,e){var n=t.callbackNode;Iv(t,e);var i=_l(t,t===zt?Vt:0);if(i===0)n!==null&&Lh(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&Lh(n),e===1)t.tag===0?Dx(Ep.bind(null,t)):W0(Ep.bind(null,t)),Rx(function(){!(Je&6)&&pr()}),n=null;else{switch(x0(i)){case 1:n=mf;break;case 4:n=g0;break;case 16:n=gl;break;case 536870912:n=_0;break;default:n=gl}n=Vg(n,Ng.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function Ng(t,e){if(rl=-1,sl=0,Je&6)throw Error(ie(327));var n=t.callbackNode;if(ws()&&t.callbackNode!==n)return null;var i=_l(t,t===zt?Vt:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=Nl(t,i);else{e=i;var r=Je;Je|=2;var s=kg();(zt!==t||Vt!==e)&&(Si=null,Ns=Rt()+500,Ir(t,e));do try{Jx();break}catch(a){Fg(t,a)}while(!0);Rf(),Dl.current=s,Je=r,Pt!==null?e=0:(zt=null,Vt=0,e=Dt)}if(e!==0){if(e===2&&(r=Nu(t),r!==0&&(i=r,e=cd(t,r))),e===1)throw n=jo,Ir(t,0),Zi(t,i),fn(t,Rt()),n;if(e===6)Zi(t,i);else{if(r=t.current.alternate,!(i&30)&&!Kx(r)&&(e=Nl(t,i),e===2&&(s=Nu(t),s!==0&&(i=s,e=cd(t,s))),e===1))throw n=jo,Ir(t,0),Zi(t,i),fn(t,Rt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(ie(345));case 2:Er(t,an,Si);break;case 3:if(Zi(t,i),(i&130023424)===i&&(e=Gf+500-Rt(),10<e)){if(_l(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){tn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=Gu(Er.bind(null,t,an,Si),e);break}Er(t,an,Si);break;case 4:if(Zi(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var o=31-$n(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Rt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*$x(i/1960))-i,10<i){t.timeoutHandle=Gu(Er.bind(null,t,an,Si),i);break}Er(t,an,Si);break;case 5:Er(t,an,Si);break;default:throw Error(ie(329))}}}return fn(t,Rt()),t.callbackNode===n?Ng.bind(null,t):null}function cd(t,e){var n=Ro;return t.current.memoizedState.isDehydrated&&(Ir(t,e).flags|=256),t=Nl(t,e),t!==2&&(e=an,an=n,e!==null&&ud(e)),t}function ud(t){an===null?an=t:an.push.apply(an,t)}function Kx(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!ei(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Zi(t,e){for(e&=~Vf,e&=~Kl,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-$n(e),i=1<<n;t[n]=-1,e&=~i}}function Ep(t){if(Je&6)throw Error(ie(327));ws();var e=_l(t,0);if(!(e&1))return fn(t,Rt()),null;var n=Nl(t,e);if(t.tag!==0&&n===2){var i=Nu(t);i!==0&&(e=i,n=cd(t,i))}if(n===1)throw n=jo,Ir(t,0),Zi(t,e),fn(t,Rt()),n;if(n===6)throw Error(ie(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Er(t,an,Si),fn(t,Rt()),null}function Wf(t,e){var n=Je;Je|=1;try{return t(e)}finally{Je=n,Je===0&&(Ns=Rt()+500,Yl&&pr())}}function zr(t){Ki!==null&&Ki.tag===0&&!(Je&6)&&ws();var e=Je;Je|=1;var n=Nn.transition,i=st;try{if(Nn.transition=null,st=1,t)return t()}finally{st=i,Nn.transition=n,Je=e,!(Je&6)&&pr()}}function Xf(){yn=_s.current,vt(_s)}function Ir(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,Cx(n)),Pt!==null)for(n=Pt.return;n!==null;){var i=n;switch(Tf(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Ml();break;case 3:Is(),vt(un),vt(Qt),Uf();break;case 5:If(i);break;case 4:Is();break;case 13:vt(Mt);break;case 19:vt(Mt);break;case 10:bf(i.type._context);break;case 22:case 23:Xf()}n=n.return}if(zt=t,Pt=t=sr(t.current,null),Vt=yn=e,Dt=0,jo=null,Vf=Kl=Or=0,an=Ro=null,br!==null){for(e=0;e<br.length;e++)if(n=br[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}n.pending=i}br=null}return t}function Fg(t,e){do{var n=Pt;try{if(Rf(),tl.current=Ll,Pl){for(var i=Et.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Pl=!1}if(kr=0,Ft=Lt=Et=null,Ao=!1,Go=0,Hf.current=null,n===null||n.return===null){Dt=1,jo=e,Pt=null;break}e:{var s=t,o=n.return,a=n,l=e;if(e=Vt,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,d=a,h=d.tag;if(!(d.mode&1)&&(h===0||h===11||h===15)){var f=d.alternate;f?(d.updateQueue=f.updateQueue,d.memoizedState=f.memoizedState,d.lanes=f.lanes):(d.updateQueue=null,d.memoizedState=null)}var p=up(o);if(p!==null){p.flags&=-257,dp(p,o,a,s,e),p.mode&1&&cp(s,c,e),e=p,l=c;var g=e.updateQueue;if(g===null){var x=new Set;x.add(l),e.updateQueue=x}else g.add(l);break e}else{if(!(e&1)){cp(s,c,e),jf();break e}l=Error(ie(426))}}else if(xt&&a.mode&1){var v=up(o);if(v!==null){!(v.flags&65536)&&(v.flags|=256),dp(v,o,a,s,e),Af(Us(l,a));break e}}s=l=Us(l,a),Dt!==4&&(Dt=2),Ro===null?Ro=[s]:Ro.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var u=xg(s,l,e);ip(s,u);break e;case 1:a=l;var m=s.type,_=s.stateNode;if(!(s.flags&128)&&(typeof m.getDerivedStateFromError=="function"||_!==null&&typeof _.componentDidCatch=="function"&&(ir===null||!ir.has(_)))){s.flags|=65536,e&=-e,s.lanes|=e;var y=yg(s,a,e);ip(s,y);break e}}s=s.return}while(s!==null)}zg(n)}catch(b){e=b,Pt===n&&n!==null&&(Pt=n=n.return);continue}break}while(!0)}function kg(){var t=Dl.current;return Dl.current=Ll,t===null?Ll:t}function jf(){(Dt===0||Dt===3||Dt===2)&&(Dt=4),zt===null||!(Or&268435455)&&!(Kl&268435455)||Zi(zt,Vt)}function Nl(t,e){var n=Je;Je|=2;var i=kg();(zt!==t||Vt!==e)&&(Si=null,Ir(t,e));do try{Qx();break}catch(r){Fg(t,r)}while(!0);if(Rf(),Je=n,Dl.current=i,Pt!==null)throw Error(ie(261));return zt=null,Vt=0,Dt}function Qx(){for(;Pt!==null;)Og(Pt)}function Jx(){for(;Pt!==null&&!wv();)Og(Pt)}function Og(t){var e=Hg(t.alternate,t,yn);t.memoizedProps=t.pendingProps,e===null?zg(t):Pt=e,Hf.current=null}function zg(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=jx(n,e),n!==null){n.flags&=32767,Pt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Dt=6,Pt=null;return}}else if(n=Xx(n,e,yn),n!==null){Pt=n;return}if(e=e.sibling,e!==null){Pt=e;return}Pt=e=t}while(e!==null);Dt===0&&(Dt=5)}function Er(t,e,n){var i=st,r=Nn.transition;try{Nn.transition=null,st=1,ey(t,e,n,i)}finally{Nn.transition=r,st=i}return null}function ey(t,e,n,i){do ws();while(Ki!==null);if(Je&6)throw Error(ie(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(ie(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(Uv(t,s),t===zt&&(Pt=zt=null,Vt=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Sa||(Sa=!0,Vg(gl,function(){return ws(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=Nn.transition,Nn.transition=null;var o=st;st=1;var a=Je;Je|=4,Hf.current=null,Zx(t,n),Ig(n,t),yx(Hu),vl=!!Bu,Hu=Bu=null,t.current=n,qx(n),Tv(),Je=a,st=o,Nn.transition=s}else t.current=n;if(Sa&&(Sa=!1,Ki=t,Ul=r),s=t.pendingLanes,s===0&&(ir=null),Rv(n.stateNode),fn(t,Rt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(Il)throw Il=!1,t=ad,ad=null,t;return Ul&1&&t.tag!==0&&ws(),s=t.pendingLanes,s&1?t===ld?bo++:(bo=0,ld=t):bo=0,pr(),null}function ws(){if(Ki!==null){var t=x0(Ul),e=Nn.transition,n=st;try{if(Nn.transition=null,st=16>t?16:t,Ki===null)var i=!1;else{if(t=Ki,Ki=null,Ul=0,Je&6)throw Error(ie(331));var r=Je;for(Je|=4,me=t.current;me!==null;){var s=me,o=s.child;if(me.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for(me=c;me!==null;){var d=me;switch(d.tag){case 0:case 11:case 15:Co(8,d,s)}var h=d.child;if(h!==null)h.return=d,me=h;else for(;me!==null;){d=me;var f=d.sibling,p=d.return;if(Pg(d),d===c){me=null;break}if(f!==null){f.return=p,me=f;break}me=p}}}var g=s.alternate;if(g!==null){var x=g.child;if(x!==null){g.child=null;do{var v=x.sibling;x.sibling=null,x=v}while(x!==null)}}me=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,me=o;else e:for(;me!==null;){if(s=me,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Co(9,s,s.return)}var u=s.sibling;if(u!==null){u.return=s.return,me=u;break e}me=s.return}}var m=t.current;for(me=m;me!==null;){o=me;var _=o.child;if(o.subtreeFlags&2064&&_!==null)_.return=o,me=_;else e:for(o=m;me!==null;){if(a=me,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:$l(9,a)}}catch(b){At(a,a.return,b)}if(a===o){me=null;break e}var y=a.sibling;if(y!==null){y.return=a.return,me=y;break e}me=a.return}}if(Je=r,pr(),li&&typeof li.onPostCommitFiberRoot=="function")try{li.onPostCommitFiberRoot(Vl,t)}catch{}i=!0}return i}finally{st=n,Nn.transition=e}}return!1}function wp(t,e,n){e=Us(n,e),e=xg(t,e,1),t=nr(t,e,1),e=tn(),t!==null&&(qo(t,1,e),fn(t,e))}function At(t,e,n){if(t.tag===3)wp(t,t,n);else for(;e!==null;){if(e.tag===3){wp(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(ir===null||!ir.has(i))){t=Us(n,t),t=yg(e,t,1),e=nr(e,t,1),t=tn(),e!==null&&(qo(e,1,t),fn(e,t));break}}e=e.return}}function ty(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=tn(),t.pingedLanes|=t.suspendedLanes&n,zt===t&&(Vt&n)===n&&(Dt===4||Dt===3&&(Vt&130023424)===Vt&&500>Rt()-Gf?Ir(t,0):Vf|=n),fn(t,e)}function Bg(t,e){e===0&&(t.mode&1?(e=da,da<<=1,!(da&130023424)&&(da=4194304)):e=1);var n=tn();t=Di(t,e),t!==null&&(qo(t,e,n),fn(t,n))}function ny(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),Bg(t,n)}function iy(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(ie(314))}i!==null&&i.delete(e),Bg(t,n)}var Hg;Hg=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||un.current)cn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return cn=!1,Wx(t,e,n);cn=!!(t.flags&131072)}else cn=!1,xt&&e.flags&1048576&&X0(e,Tl,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;il(t,e),t=e.pendingProps;var r=Ps(e,Qt.current);Es(e,n),r=Ff(null,e,i,t,r,n);var s=kf();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,dn(i)?(s=!0,El(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Lf(e),r.updater=ql,e.stateNode=r,r._reactInternals=e,$u(e,i,t,n),e=Ju(null,e,i,!0,s,n)):(e.tag=0,xt&&s&&wf(e),en(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(il(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=sy(i),t=Xn(i,t),r){case 0:e=Qu(null,e,i,t,n);break e;case 1:e=pp(null,e,i,t,n);break e;case 11:e=fp(null,e,i,t,n);break e;case 14:e=hp(null,e,i,Xn(i.type,t),n);break e}throw Error(ie(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Xn(i,r),Qu(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Xn(i,r),pp(t,e,i,r,n);case 3:e:{if(wg(e),t===null)throw Error(ie(387));i=e.pendingProps,s=e.memoizedState,r=s.element,K0(t,e),Rl(e,i,null,n);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Us(Error(ie(423)),e),e=mp(t,e,i,n,r);break e}else if(i!==r){r=Us(Error(ie(424)),e),e=mp(t,e,i,n,r);break e}else for(Mn=tr(e.stateNode.containerInfo.firstChild),En=e,xt=!0,Yn=null,n=q0(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Ls(),i===r){e=Ii(t,e,n);break e}en(t,e,i,n)}e=e.child}return e;case 5:return Q0(e),t===null&&Yu(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,o=r.children,Vu(i,r)?o=null:s!==null&&Vu(i,s)&&(e.flags|=32),Eg(t,e),en(t,e,o,n),e.child;case 6:return t===null&&Yu(e),null;case 13:return Tg(t,e,n);case 4:return Df(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=Ds(e,null,i,n):en(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Xn(i,r),fp(t,e,i,r,n);case 7:return en(t,e,e.pendingProps,n),e.child;case 8:return en(t,e,e.pendingProps.children,n),e.child;case 12:return en(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,ft(Al,i._currentValue),i._currentValue=o,s!==null)if(ei(s.value,o)){if(s.children===r.children&&!un.current){e=Ii(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Ri(-1,n&-n),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var d=c.pending;d===null?l.next=l:(l.next=d.next,d.next=l),c.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),Zu(s.return,n,e),a.lanes|=n;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(ie(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),Zu(o,n,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}en(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Es(e,n),r=Fn(r),i=i(r),e.flags|=1,en(t,e,i,n),e.child;case 14:return i=e.type,r=Xn(i,e.pendingProps),r=Xn(i.type,r),hp(t,e,i,r,n);case 15:return Sg(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Xn(i,r),il(t,e),e.tag=1,dn(i)?(t=!0,El(e)):t=!1,Es(e,n),vg(e,i,r),$u(e,i,r,n),Ju(null,e,i,!0,t,n);case 19:return Ag(t,e,n);case 22:return Mg(t,e,n)}throw Error(ie(156,e.tag))};function Vg(t,e){return m0(t,e)}function ry(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Un(t,e,n,i){return new ry(t,e,n,i)}function Yf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function sy(t){if(typeof t=="function")return Yf(t)?1:0;if(t!=null){if(t=t.$$typeof,t===ff)return 11;if(t===hf)return 14}return 2}function sr(t,e){var n=t.alternate;return n===null?(n=Un(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function ol(t,e,n,i,r,s){var o=2;if(i=t,typeof t=="function")Yf(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case as:return Ur(n.children,r,s,e);case df:o=8,r|=8;break;case yu:return t=Un(12,n,e,r|2),t.elementType=yu,t.lanes=s,t;case Su:return t=Un(13,n,e,r),t.elementType=Su,t.lanes=s,t;case Mu:return t=Un(19,n,e,r),t.elementType=Mu,t.lanes=s,t;case Qm:return Ql(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case $m:o=10;break e;case Km:o=9;break e;case ff:o=11;break e;case hf:o=14;break e;case Xi:o=16,i=null;break e}throw Error(ie(130,t==null?t:typeof t,""))}return e=Un(o,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function Ur(t,e,n,i){return t=Un(7,t,i,e),t.lanes=n,t}function Ql(t,e,n,i){return t=Un(22,t,i,e),t.elementType=Qm,t.lanes=n,t.stateNode={isHidden:!1},t}function Nc(t,e,n){return t=Un(6,t,null,e),t.lanes=n,t}function Fc(t,e,n){return e=Un(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function oy(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=gc(0),this.expirationTimes=gc(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=gc(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Zf(t,e,n,i,r,s,o,a,l){return t=new oy(t,e,n,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Un(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Lf(s),t}function ay(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:os,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function Gg(t){if(!t)return cr;t=t._reactInternals;e:{if(Gr(t)!==t||t.tag!==1)throw Error(ie(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(dn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(ie(171))}if(t.tag===1){var n=t.type;if(dn(n))return G0(t,n,e)}return e}function Wg(t,e,n,i,r,s,o,a,l){return t=Zf(n,i,!0,t,r,s,o,a,l),t.context=Gg(null),n=t.current,i=tn(),r=rr(n),s=Ri(i,r),s.callback=e??null,nr(n,s,r),t.current.lanes=r,qo(t,r,i),fn(t,i),t}function Jl(t,e,n,i){var r=e.current,s=tn(),o=rr(r);return n=Gg(n),e.context===null?e.context=n:e.pendingContext=n,e=Ri(s,o),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=nr(r,e,o),t!==null&&(Kn(t,r,o,s),el(t,r,o)),o}function Fl(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Tp(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function qf(t,e){Tp(t,e),(t=t.alternate)&&Tp(t,e)}function ly(){return null}var Xg=typeof reportError=="function"?reportError:function(t){console.error(t)};function $f(t){this._internalRoot=t}ec.prototype.render=$f.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(ie(409));Jl(t,e,null,null)};ec.prototype.unmount=$f.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;zr(function(){Jl(null,t,null,null)}),e[Li]=null}};function ec(t){this._internalRoot=t}ec.prototype.unstable_scheduleHydration=function(t){if(t){var e=M0();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Yi.length&&e!==0&&e<Yi[n].priority;n++);Yi.splice(n,0,t),n===0&&w0(t)}};function Kf(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function tc(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Ap(){}function cy(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=Fl(o);s.call(c)}}var o=Wg(e,i,t,0,null,!1,!1,"",Ap);return t._reactRootContainer=o,t[Li]=o.current,Oo(t.nodeType===8?t.parentNode:t),zr(),o}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var c=Fl(l);a.call(c)}}var l=Zf(t,0,!1,null,null,!1,!1,"",Ap);return t._reactRootContainer=l,t[Li]=l.current,Oo(t.nodeType===8?t.parentNode:t),zr(function(){Jl(e,l,n,i)}),l}function nc(t,e,n,i,r){var s=n._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=Fl(o);a.call(l)}}Jl(e,o,t,r)}else o=cy(n,e,t,r,i);return Fl(o)}y0=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=_o(e.pendingLanes);n!==0&&(gf(e,n|1),fn(e,Rt()),!(Je&6)&&(Ns=Rt()+500,pr()))}break;case 13:zr(function(){var i=Di(t,1);if(i!==null){var r=tn();Kn(i,t,1,r)}}),qf(t,1)}};_f=function(t){if(t.tag===13){var e=Di(t,134217728);if(e!==null){var n=tn();Kn(e,t,134217728,n)}qf(t,134217728)}};S0=function(t){if(t.tag===13){var e=rr(t),n=Di(t,e);if(n!==null){var i=tn();Kn(n,t,e,i)}qf(t,e)}};M0=function(){return st};E0=function(t,e){var n=st;try{return st=t,e()}finally{st=n}};Du=function(t,e,n){switch(e){case"input":if(Tu(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=jl(i);if(!r)throw Error(ie(90));e0(i),Tu(i,r)}}}break;case"textarea":n0(t,n);break;case"select":e=n.value,e!=null&&xs(t,!!n.multiple,e,!1)}};c0=Wf;u0=zr;var uy={usingClientEntryPoint:!1,Events:[Ko,ds,jl,a0,l0,Wf]},ro={findFiberByHostInstance:Rr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},dy={bundleType:ro.bundleType,version:ro.version,rendererPackageName:ro.rendererPackageName,rendererConfig:ro.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Ni.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=h0(t),t===null?null:t.stateNode},findFiberByHostInstance:ro.findFiberByHostInstance||ly,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ma=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ma.isDisabled&&Ma.supportsFiber)try{Vl=Ma.inject(dy),li=Ma}catch{}}Tn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=uy;Tn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Kf(e))throw Error(ie(200));return ay(t,e,null,n)};Tn.createRoot=function(t,e){if(!Kf(t))throw Error(ie(299));var n=!1,i="",r=Xg;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Zf(t,1,!1,null,null,n,!1,i,r),t[Li]=e.current,Oo(t.nodeType===8?t.parentNode:t),new $f(e)};Tn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(ie(188)):(t=Object.keys(t).join(","),Error(ie(268,t)));return t=h0(e),t=t===null?null:t.stateNode,t};Tn.flushSync=function(t){return zr(t)};Tn.hydrate=function(t,e,n){if(!tc(e))throw Error(ie(200));return nc(null,t,e,!0,n)};Tn.hydrateRoot=function(t,e,n){if(!Kf(t))throw Error(ie(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",o=Xg;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=Wg(e,null,t,1,n??null,r,!1,s,o),t[Li]=e.current,Oo(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new ec(e)};Tn.render=function(t,e,n){if(!tc(e))throw Error(ie(200));return nc(null,t,e,!1,n)};Tn.unmountComponentAtNode=function(t){if(!tc(t))throw Error(ie(40));return t._reactRootContainer?(zr(function(){nc(null,null,t,!1,function(){t._reactRootContainer=null,t[Li]=null})}),!0):!1};Tn.unstable_batchedUpdates=Wf;Tn.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!tc(n))throw Error(ie(200));if(t==null||t._reactInternals===void 0)throw Error(ie(38));return nc(t,e,n,!1,i)};Tn.version="18.3.1-next-f1338f8080-20240426";function jg(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(jg)}catch(t){console.error(t)}}jg(),jm.exports=Tn;var fy=jm.exports,Cp=fy;vu.createRoot=Cp.createRoot,vu.hydrateRoot=Cp.hydrateRoot;const Ke={FIXED_DT:1/60,MAX_FRAME_DT:.05,GRAVITY:18,JUMP_SPEED:6.4,PLAYER_RADIUS:.36,STAND_HEIGHT:1.75,CROUCH_HEIGHT:1.2,STAND_EYE_HEIGHT:1.54,CROUCH_EYE_HEIGHT:1.04,MAX_STEP_HEIGHT:.48,RUN_SPEED:6.3,WALK_SPEED:3.4,CROUCH_SPEED:2.8,AIR_ACCEL:14,DEFAULT_FOV:75},ot={FREEZE_TIME:4,ROUND_TIME:115,ROUND_END_TIME:4.5,C4_PLANT_TIME:3,C4_DEFUSE_TIME:5,C4_EXPLODE_TIME:35,C4_BLAST_RADIUS:18,C4_INTERACT_RADIUS:2.4,C4_PICKUP_RADIUS:1.8,BUY_WINDOW_TIME:25,MAX_ROUNDS:12,WIN_SCORE:7},ct={PISTOL_START_MONEY:800,WIN_REWARD:3250,LOSS_REWARD_BASE:1900,LOSS_REWARD_STEP:500,LOSS_REWARD_MAX:3400,PLANT_BONUS:300,DEFUSE_BONUS:300,MAX_MONEY:16e3,KEVLAR_PRICE:650,KEVLAR_HELMET_PRICE:1e3},hy={head:2,stomach:1.15,chest:1,arm:.85,leg:.72},Rp=["Alpha","Bravo","Ghost","Viper","Hawk"],bp=["Kobra","Vandal","Dune","Razor","Mirage"],_t={ak47:{id:"ak47",name:"AK-47",shortName:"AK-47",slot:"primary",teamRestriction:"T",price:2700,baseDamage:38,armorPenetration:.78,fireRateRPM:600,isAutomatic:!0,magSize:30,reserveMax:90,reloadTime:2.25,recoilPitch:.036,recoilYaw:.017,baseSpread:.004,moveSpread:.038,crouchSpreadFactor:.65,range:140,moveSpeedMult:.92,killReward:300,soundProfile:"ak47"},m4a4:{id:"m4a4",name:"M4A4",shortName:"M4A4",slot:"primary",teamRestriction:"CT",price:3100,baseDamage:32,armorPenetration:.72,fireRateRPM:666,isAutomatic:!0,magSize:30,reserveMax:90,reloadTime:2.05,recoilPitch:.018,recoilYaw:.0085,baseSpread:.0025,moveSpread:.024,crouchSpreadFactor:.65,range:140,moveSpeedMult:.94,killReward:300,soundProfile:"m4a4"},awp:{id:"awp",name:"AWP",shortName:"AWP",slot:"primary",price:4750,baseDamage:125,armorPenetration:.975,fireRateRPM:40,isAutomatic:!1,magSize:10,reserveMax:30,reloadTime:2.75,recoilPitch:.068,recoilYaw:.012,baseSpread:.055,moveSpread:.065,crouchSpreadFactor:.75,scopeFovs:[28,12],range:180,moveSpeedMult:.84,killReward:100,soundProfile:"awp"},glock:{id:"glock",name:"Glock-18",shortName:"Glock",slot:"secondary",teamRestriction:"T",price:200,baseDamage:24,armorPenetration:.5,fireRateRPM:400,isAutomatic:!1,magSize:20,reserveMax:120,reloadTime:1.75,recoilPitch:.015,recoilYaw:.007,baseSpread:.0055,moveSpread:.015,crouchSpreadFactor:.7,range:100,moveSpeedMult:1,killReward:300,soundProfile:"glock"},usp:{id:"usp",name:"USP-S",shortName:"USP-S",slot:"secondary",teamRestriction:"CT",price:200,baseDamage:28,armorPenetration:.52,fireRateRPM:353,isAutomatic:!1,magSize:12,reserveMax:24,reloadTime:1.75,recoilPitch:.013,recoilYaw:.0045,baseSpread:.003,moveSpread:.012,crouchSpreadFactor:.7,range:110,moveSpeedMult:1,killReward:300,soundProfile:"usp"},deagle:{id:"deagle",name:"Desert Eagle",shortName:"Deagle",slot:"secondary",price:700,baseDamage:50,armorPenetration:.93,fireRateRPM:267,isAutomatic:!1,magSize:7,reserveMax:35,reloadTime:1.95,recoilPitch:.048,recoilYaw:.018,baseSpread:.0032,moveSpread:.032,crouchSpreadFactor:.65,range:125,moveSpeedMult:.98,killReward:300,soundProfile:"deagle"},knife:{id:"knife",name:"Tactical Knife",shortName:"Knife",slot:"melee",price:0,baseDamage:55,armorPenetration:.85,fireRateRPM:150,isAutomatic:!1,magSize:0,reserveMax:0,reloadTime:0,recoilPitch:.006,recoilYaw:.004,baseSpread:0,moveSpread:0,crouchSpreadFactor:1,range:2.35,moveSpeedMult:1.07,killReward:1500,soundProfile:"knife",isMelee:!0}};function pi(t){const e=_t[t];return{weaponId:t,ammoInMag:e.magSize,ammoReserve:e.reserveMax}}function kc(t){return t==="T"?"glock":"usp"}const py=["glock","usp","deagle","ak47","m4a4","awp"],my=({hud:t,onBuyWeapon:e,onBuyArmor:n,onClose:i})=>{const r=t.inBuyZone&&t.humanAlive;return I.jsx("div",{className:"interactive",style:{position:"absolute",inset:0,background:"rgba(6, 10, 16, 0.72)",backdropFilter:"blur(6px)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:30},children:I.jsxs("div",{style:{width:680,maxWidth:"94vw",background:"rgba(15, 23, 42, 0.96)",border:"1px solid rgba(148, 163, 184, 0.28)",borderRadius:12,padding:24,boxShadow:"0 24px 60px rgba(0,0,0,0.65)"},children:[I.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14,borderBottom:"1px solid rgba(148, 163, 184, 0.18)",paddingBottom:12},children:[I.jsxs("div",{children:[I.jsx("div",{style:{fontSize:19,fontWeight:800,color:"#f8fafc"},children:"战术装备商店 (BUY MENU)"}),I.jsx("div",{style:{fontSize:12,color:"#94a3b8",marginTop:2},children:t.isPistolRound?"手枪局规则：首回合仅开放手枪与防弹衣，步枪/AWP/头盔第 2 回合起解锁":r?"点击武器立即装备 • 再次按 [B] 或 [Esc] 返回战场":"已离开购买区或已超过购买时间"})]}),I.jsxs("div",{style:{textAlign:"right"},children:[I.jsxs("div",{style:{fontSize:22,fontWeight:800,color:"#4ade80"},children:["$",t.money]}),I.jsx("button",{onClick:i,style:{marginTop:4,background:"rgba(51, 65, 85, 0.8)",border:"1px solid rgba(148, 163, 184, 0.3)",color:"#f8fafc",borderRadius:6,padding:"4px 12px",cursor:"pointer",fontSize:12,fontWeight:600},children:"关闭 [B]"})]})]}),I.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, 1fr)",gap:10},children:py.map(s=>{const o=_t[s],a=o.teamRestriction&&o.teamRestriction!==t.playerTeam,l=t.isPistolRound&&o.slot==="primary",c=t.money<o.price,d=!!(a||l||c||!r);return I.jsxs("button",{disabled:d,onClick:()=>e(s),style:{textAlign:"left",padding:"12px 14px",borderRadius:8,background:d?"rgba(30, 41, 59, 0.45)":"rgba(30, 41, 59, 0.9)",border:d?"1px solid rgba(71, 85, 105, 0.35)":"1px solid rgba(56, 189, 248, 0.4)",color:d?"#64748b":"#f8fafc",cursor:d?"not-allowed":"pointer"},children:[I.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[I.jsx("span",{style:{fontWeight:700,fontSize:14},children:o.name}),I.jsxs("span",{style:{fontWeight:700,color:c?"#ef4444":"#4ade80"},children:["$",o.price]})]}),I.jsxs("div",{style:{fontSize:11,color:"#94a3b8",marginTop:6},children:["伤害 ",o.baseDamage," • 弹匣 ",o.magSize," •"," ",o.slot==="primary"?"主武器":"副武器"]}),a&&I.jsxs("div",{style:{fontSize:10,color:"#f59e0b",marginTop:4},children:["仅限 ",o.teamRestriction," 阵营"]}),l&&I.jsx("div",{style:{fontSize:10,color:"#f59e0b",marginTop:4},children:"手枪局不可购买主武器"})]},s)})}),I.jsxs("div",{style:{marginTop:14,display:"grid",gridTemplateColumns:"1fr 1fr",gap:10},children:[I.jsxs("button",{disabled:!r||t.money<ct.KEVLAR_PRICE||t.armor>=100,onClick:()=>n(!1),style:{padding:"10px 14px",borderRadius:8,background:"rgba(30, 41, 59, 0.85)",border:"1px solid rgba(148, 163, 184, 0.35)",color:"#f8fafc",cursor:"pointer",display:"flex",justifyContent:"space-between",fontWeight:700,opacity:!r||t.money<ct.KEVLAR_PRICE||t.armor>=100?.45:1},children:[I.jsx("span",{children:"防弹衣 (Kevlar)"}),I.jsxs("span",{style:{color:"#4ade80"},children:["$",ct.KEVLAR_PRICE]})]}),I.jsxs("button",{disabled:!r||t.isPistolRound||t.money<ct.KEVLAR_HELMET_PRICE||t.armor>=100&&t.hasHelmet,onClick:()=>n(!0),style:{padding:"10px 14px",borderRadius:8,background:"rgba(30, 41, 59, 0.85)",border:"1px solid rgba(148, 163, 184, 0.35)",color:"#f8fafc",cursor:"pointer",display:"flex",justifyContent:"space-between",fontWeight:700,opacity:!r||t.isPistolRound||t.money<ct.KEVLAR_HELMET_PRICE||t.armor>=100&&t.hasHelmet?.45:1},children:[I.jsxs("span",{children:["防弹衣 + 头盔 ",t.isPistolRound?"(手枪局禁用)":""]}),I.jsxs("span",{style:{color:"#4ade80"},children:["$",ct.KEVLAR_HELMET_PRICE]})]})]})]})})};let dd=0;function te(t,e,n,i,r,s,o,a){return dd+=1,{id:(a==null?void 0:a.id)??`box_${dd}`,minX:t,minY:e,minZ:n,maxX:i,maxY:r,maxZ:s,yaw:a==null?void 0:a.yaw,material:o,blocksMovement:(a==null?void 0:a.blocksMovement)??!0,blocksSight:(a==null?void 0:a.blocksSight)??!0,blocksBullets:(a==null?void 0:a.blocksBullets)??!0}}let fd=0;function _n(t,e,n,i,r,s,o,a,l,c){return fd+=1,{id:c??`ramp_${fd}`,minX:t,maxX:e,minZ:n,maxZ:i,yMin:r,yMax:s,axis:o,highAtMax:a,material:l}}function Yg(){dd=0,fd=0;const t=[],e=[];t.push(te(-44,-2.6,-47,46,-1.25,42,"concrete",{id:"bedrock"})),t.push(te(-20,-1.3,24,20,2,40,"sand_floor",{id:"floor_t_spawn"})),e.push(_n(-4,4,12,24,0,2,"z",!0,"sand_floor","ramp_suicide")),e.push(_n(-27,-20,24,35,.5,2,"x",!0,"sand_floor","ramp_t_to_b")),t.push(te(-41,-1.3,14,-24,.5,36,"sand_floor",{id:"floor_outside_b"})),t.push(te(-41,-1.3,-4,-23,.5,14,"dark_stone",{id:"floor_upper_tun"})),e.push(_n(-40,-24,-14,-4,.5,1,"z",!1,"dark_stone","ramp_upper_b_entry")),e.push(_n(-24,-8,-3,5,0,.5,"x",!1,"dark_stone","ramp_lower_tun")),t.push(te(-42,-1.3,-43,-15.5,1,-14,"sand_floor",{id:"floor_b_site"})),t.push(te(-42,1,-43,-35,1.6,-26,"concrete",{id:"floor_b_plat"})),e.push(_n(-35,-31.5,-39,-28,1,1.6,"x",!1,"concrete","ramp_b_plat")),e.push(_n(-15.5,-11,-29,-22,0,1,"x",!1,"sand_floor","ramp_b_doors")),e.push(_n(-19.5,-16.5,-37,-31,1,1.5,"x",!0,"concrete","ramp_b_win_inside")),t.push(te(-16.5,1,-37,-15.5,1.5,-31,"concrete",{id:"b_win_sill"})),e.push(_n(-15.5,-10.5,-37,-31,0,1.5,"x",!1,"concrete","ramp_b_win_outside")),t.push(te(-15.5,-1.3,-46,35,0,14,"sand_floor",{id:"floor_mid_ct"})),e.push(_n(20,27,21,27,0,2,"x",!1,"sand_floor","ramp_t_to_long")),t.push(te(24,-1.3,4,44,0,30,"sand_floor",{id:"floor_outside_long"})),t.push(te(24,-1.3,-46,35,0,4,"sand_floor",{id:"floor_long_west"})),t.push(te(35,-1.3,-46,44,0,-11,"sand_floor",{id:"floor_long_north"})),e.push(_n(35,44,-11,-6,-1.2,0,"z",!1,"pit_floor","ramp_pit")),t.push(te(35,-2.5,-6,44,-1.2,4,"pit_floor",{id:"floor_pit"})),e.push(_n(6.5,13.5,-16,-5,0,2.6,"z",!1,"sand_floor","ramp_catwalk")),t.push(te(6.5,0,-31,13.5,2.6,-16,"sandstone",{id:"deck_catwalk"})),t.push(te(13.5,0,-31,21.5,2.6,-23,"sandstone",{id:"deck_a_short"})),t.push(te(21.5,0,-39,34.5,2.6,-23,"sand_floor",{id:"deck_a_site"})),e.push(_n(15.5,21.5,-39,-32.5,0,2.6,"x",!0,"concrete","ramp_ct_to_a")),e.push(_n(34.5,39.5,-35,-24,0,2.6,"x",!1,"sand_floor","ramp_a_long")),t.push(te(-43,-1.3,-47,45,7,-45,"sandstone",{id:"wall_north_outer"})),t.push(te(43.5,-1.3,-47,45.5,7,31,"sandstone",{id:"wall_east_outer"})),t.push(te(20,-1.3,28.5,45.5,7,31,"sandstone",{id:"wall_se_outer"})),t.push(te(-28,-1.3,38.5,22,7,40.5,"sandstone",{id:"wall_south_outer"})),t.push(te(-41,-1.3,34.5,-25,7,38.5,"sandstone",{id:"wall_sw_outer"})),t.push(te(-42.5,-1.3,-47,-40.5,7,36.5,"sandstone",{id:"wall_west_outer"})),t.push(te(-20,2,20,-4,6.8,24.5,"sandstone",{id:"wall_t_left_mid"})),t.push(te(4,2,20,20,6.8,24.5,"sandstone",{id:"wall_t_right_mid"})),t.push(te(-4.5,5.2,22.5,4.5,6.8,24.5,"brick_trim",{id:"t_suicide_arch"})),t.push(te(-24,-1.3,14,-4,6.2,24,"sandstone",{id:"block_t_mid_west"})),t.push(te(4,-1.3,14,24,6.2,21,"sandstone",{id:"block_t_mid_east"})),t.push(te(19,-1.3,27,25,6.2,40,"sandstone",{id:"block_t_se_corner"})),t.push(te(-26,-1.3,35,-19,6.2,40,"sandstone",{id:"block_t_sw_corner"})),t.push(te(-12,2,31,-9.5,3.4,33.5,"crate_wood",{id:"t_crate_1"})),t.push(te(8.5,2,30.5,11,3.8,33,"crate_wood",{id:"t_crate_2"})),t.push(te(-41,.5,13.2,-36,6,15,"dark_stone",{id:"tun_south_left"})),t.push(te(-28,.5,13.2,-23,6,15,"dark_stone",{id:"tun_south_right"})),t.push(te(-36,4.4,13.2,-28,6,15,"brick_trim",{id:"tun_south_lintel"})),t.push(te(-24.2,.5,5,-22.8,6,14,"dark_stone",{id:"tun_east_south"})),t.push(te(-24.2,.5,-14,-22.8,6,-3,"dark_stone",{id:"tun_east_north"})),t.push(te(-24.2,4.2,-3,-22.8,6,5,"brick_trim",{id:"tun_lower_lintel"})),t.push(te(-41,4.6,-14,-23,6.2,14.5,"dark_stone",{id:"tun_upper_roof"})),t.push(te(-33.2,.5,1.5,-30.8,4.6,4,"dark_stone",{id:"tun_pillar"})),t.push(te(-38.5,.5,6.5,-36.5,2,8.8,"crate_wood",{id:"tun_crate_1"})),t.push(te(-27.2,.5,-7.5,-25,2.1,-5,"crate_wood",{id:"tun_crate_2"})),t.push(te(-23.5,0,5,-8,6,14,"sandstone",{id:"lower_tun_south_block"})),t.push(te(-23.5,0,-14,-8,6,-3,"sandstone",{id:"lower_tun_north_block"})),t.push(te(-23.5,4,-3,-8,6,5,"dark_stone",{id:"lower_tun_roof"})),t.push(te(-41,1,-15,-36,6.2,-13.5,"sandstone",{id:"b_south_west"})),t.push(te(-27,1,-15,-15.5,6.2,-13.5,"sandstone",{id:"b_south_east"})),t.push(te(-36,4.5,-15,-27,6.2,-13.5,"brick_trim",{id:"b_tun_exit_lintel"})),t.push(te(-16.5,0,-22,-15.5,6.2,-13.5,"sandstone",{id:"b_east_south"})),t.push(te(-16.5,0,-31,-15.5,6.2,-29,"sandstone",{id:"b_east_mid"})),t.push(te(-16.5,0,-45.5,-15.5,6.2,-37,"sandstone",{id:"b_east_north"})),t.push(te(-16.5,3.8,-29,-15.5,6.2,-22,"brick_trim",{id:"b_doors_lintel"})),t.push(te(-16.5,3.8,-37,-15.5,6.2,-31,"brick_trim",{id:"b_window_lintel"})),t.push(te(-16.4,1,-23.8,-15.8,3.8,-22,"door_wood",{id:"b_door_south",yaw:.2})),t.push(te(-16.4,1,-29,-15.8,3.8,-27.2,"door_wood",{id:"b_door_north",yaw:-.2})),t.push(te(-28.5,1,-24.5,-26,3.1,-22,"crate_wood",{id:"b_double_box"})),t.push(te(-26,1,-24,-24.4,2.2,-22.4,"crate_wood",{id:"b_step_box"})),t.push(te(-26,1,-33.8,-23.6,2.8,-31.4,"crate_metal",{id:"b_big_box"})),t.push(te(-21.5,1,-19.5,-18,2.3,-17.2,"crate_metal",{id:"b_car_body"})),t.push(te(-20.8,2.3,-19.2,-18.8,3,-17.5,"crate_metal",{id:"b_car_cab"})),t.push(te(-39.5,1.6,-39.5,-36.8,3.2,-36.8,"crate_wood",{id:"b_plat_box"})),t.push(te(7.5,0,-5,15.2,6.2,14,"sandstone",{id:"mid_east_wall"})),t.push(te(15.2,0,-16,24,6.2,14,"sandstone",{id:"mid_long_divider"})),t.push(te(-15.5,0,-21.2,-6,6.2,-19.2,"sandstone",{id:"mid_doors_wall_w"})),t.push(te(4.5,0,-21.2,6.5,6.2,-19.2,"sandstone",{id:"mid_doors_wall_e"})),t.push(te(-6,3.8,-21.2,4.5,6.2,-19.2,"brick_trim",{id:"mid_doors_lintel"})),t.push(te(-6,0,-20.8,-1.65,3.8,-19.5,"door_wood",{id:"mid_door_left",yaw:-.2})),t.push(te(1.65,0,-20.6,4.5,3.8,-19.3,"door_wood",{id:"mid_door_right",yaw:.2})),t.push(te(1.6,0,-13.5,4.2,1.35,-10.9,"crate_wood",{id:"mid_xbox"})),t.push(te(-6.2,0,2,-4,1.45,4.2,"crate_wood",{id:"mid_palm_box"})),t.push(te(-8.2,0,-31.2,-5.9,1.5,-28.9,"crate_wood",{id:"ct_mid_box"})),t.push(te(13.5,0,-23,15.2,6.5,-5,"sandstone",{id:"catwalk_east_wall"})),t.push(te(6.5,2.6,-31,7.2,3.55,-16,"brick_trim",{id:"catwalk_parapet"})),t.push(te(7.2,2.6,-31,21.5,3.6,-30.2,"brick_trim",{id:"ashort_north_parapet"})),t.push(te(13.5,0,-23,21.5,6.5,-21.5,"sandstone",{id:"ashort_south_wall"})),t.push(te(17.5,2.6,-25.4,19.3,3.85,-23.4,"crate_wood",{id:"ashort_box"})),t.push(te(23.5,0,4,25,6.2,14,"sandstone",{id:"long_doors_west_wall"})),t.push(te(36,0,4,44,6.2,14.5,"sandstone",{id:"long_doors_east_block"})),t.push(te(25,0,12.8,25.8,6.2,14.2,"sandstone",{id:"long_doors_s_l"})),t.push(te(31,0,12.8,36,6.2,14.2,"sandstone",{id:"long_doors_s_r"})),t.push(te(25.5,4,12.8,31,6.2,14.2,"brick_trim",{id:"long_doors_s_lintel"})),t.push(te(25,0,3.8,29.5,6.2,5.2,"sandstone",{id:"long_doors_n_l"})),t.push(te(35,0,3.8,36,6.2,5.2,"sandstone",{id:"long_doors_n_r"})),t.push(te(29.5,4,3.8,35,6.2,5.2,"brick_trim",{id:"long_doors_n_lintel"})),t.push(te(24,4.6,4,36.5,6.2,14.2,"sandstone",{id:"long_doors_roof"})),t.push(te(32.5,0,8.2,34.8,1.45,10.6,"crate_wood",{id:"long_doors_crate"})),t.push(te(21.5,0,-23,25.5,6.4,4,"sandstone",{id:"long_a_west_building"})),t.push(te(25.5,0,-4.5,28.5,2.2,-.5,"crate_metal",{id:"long_blue_box"})),t.push(te(25.5,0,-14.5,27.8,1.65,-12,"crate_wood",{id:"long_corner_crate"})),t.push(te(36.5,0,-43.2,40.5,1.5,-40.8,"crate_metal",{id:"long_car_cover"})),t.push(te(34.5,-1.2,-6,35.2,0,4,"concrete",{id:"pit_west_lip"})),t.push(te(21.5,2.6,-23.6,34.5,4.2,-22.8,"brick_trim",{id:"a_south_parapet"})),t.push(te(31.5,2.6,-39.2,34.5,5.2,-38.4,"sandstone",{id:"a_goose_north_wall"})),t.push(te(33.7,2.6,-39.2,34.5,5.2,-35.2,"sandstone",{id:"a_goose_east_wall"})),t.push(te(27,2.6,-33.2,29.2,4.6,-31,"crate_wood",{id:"a_double_box"})),t.push(te(25.2,2.6,-32.8,27,3.65,-31.2,"crate_wood",{id:"a_step_box"})),t.push(te(24.2,2.6,-37,26.4,3.85,-34.8,"crate_wood",{id:"a_ninja_box"})),t.push(te(4.5,0,-40.5,6.8,1.55,-38.2,"crate_wood",{id:"ct_spawn_crate_1"})),t.push(te(12.2,0,-35.5,14.4,1.75,-33.2,"crate_wood",{id:"ct_elevator_box"}));const n=[{site:"A",minX:23.5,maxX:32.5,minZ:-37.5,maxZ:-27.5,y:2.6,center:{x:28,y:2.6,z:-32.5}},{site:"B",minX:-33.5,maxX:-24.5,minZ:-34,maxZ:-25,y:1,center:{x:-29,y:1,z:-29.5}}];return t.push(te(23.5,2.58,-37.5,32.5,2.615,-27.5,"plant_zone_a",{id:"plant_pad_a",blocksMovement:!1,blocksSight:!1,blocksBullets:!1})),t.push(te(-33.5,.98,-34,-24.5,1.015,-25,"plant_zone_b",{id:"plant_pad_b",blocksMovement:!1,blocksSight:!1,blocksBullets:!1})),{boxes:t,ramps:e,plantZones:n,tSpawns:[{x:-6.5,y:2,z:32.5},{x:-3,y:2,z:34},{x:.5,y:2,z:32},{x:4,y:2,z:34},{x:7.5,y:2,z:32.5}],ctSpawns:[{x:7,y:0,z:-42.5},{x:10.5,y:0,z:-41},{x:14,y:0,z:-42.5},{x:17.5,y:0,z:-41},{x:20.5,y:0,z:-42.5}],areaLabels:[{name:"T Spawn",cnName:"T 出生点",x:0,z:32},{name:"CT Spawn",cnName:"CT 出生点",x:12,z:-39},{name:"A Site",cnName:"A 点",x:28,z:-32},{name:"B Site",cnName:"B 点",x:-29,z:-29},{name:"Mid",cnName:"中路",x:-1,z:-5},{name:"Mid Doors",cnName:"中门",x:0,z:-20},{name:"Catwalk",cnName:"猫道",x:10,z:-22},{name:"A Short",cnName:"A 小",x:17,z:-27},{name:"A Long",cnName:"A 大",x:34,z:-12},{name:"Pit",cnName:"A 大坑",x:39,z:-1},{name:"Long Doors",cnName:"A 大门",x:30,z:9},{name:"Upper Tunnels",cnName:"B 洞上层",x:-32,z:2},{name:"Lower Tunnels",cnName:"B 洞下层",x:-16,z:1},{name:"CT Mid",cnName:"CT 中路",x:-6,z:-31}],bounds:{minX:-43,maxX:45,minZ:-47,maxZ:41}}}const qt=196,hd=-43,Zg=45,pd=-47,qg=41;function so(t,e){const i=qt-20,r=(t-hd)/(Zg-hd),s=(e-pd)/(qg-pd);return[10+r*i,10+s*i]}const gy=({hud:t})=>{const e=In.useRef(null),n=In.useMemo(()=>{const i=document.createElement("canvas");i.width=qt*2,i.height=qt*2;const r=i.getContext("2d");if(!r)return null;r.scale(2,2),r.fillStyle="#0e141b",r.fillRect(0,0,qt,qt);const s=Yg(),o=(qt-20)/(Zg-hd),a=(qt-20)/(qg-pd),l=(c,d,h,f,p)=>{const[g,x]=so(c,d);r.fillStyle=p,r.fillRect(g,x,(h-c)*o,(f-d)*a)};for(const c of s.boxes){if(c.id==="bedrock")continue;const d=c.maxY-c.minY;if(c.material==="sand_floor"||c.material==="dark_stone"||c.material==="pit_floor"){if(d>3.5&&c.minY>=0||c.minY>3.5)continue;const h=c.material==="pit_floor"?"#333b42":c.material==="dark_stone"?"#3d3c39":"#564d3e";l(c.minX,c.minZ,c.maxX,c.maxZ,h)}else(c.id==="deck_catwalk"||c.id==="deck_a_short"||c.id==="deck_a_site"||c.id==="floor_b_plat")&&l(c.minX,c.minZ,c.maxX,c.maxZ,"#6d614d")}for(const c of s.ramps)l(c.minX,c.minZ,c.maxX,c.maxZ,"#6a5d48");for(const c of s.boxes){if(c.id==="bedrock"||c.blocksMovement===!1||c.minY>3.2)continue;const d=c.maxY-c.minY;if(!(c.id.startsWith("floor_")||c.id.startsWith("deck_")||c.id==="b_win_sill"||c.id==="pit_west_lip")&&!(d<.8))if(c.material==="door_wood"){const h=(c.minX+c.maxX)*.5,f=(c.minZ+c.maxZ)*.5,[p,g]=so(h,f);r.save(),r.translate(p,g),r.rotate(-(c.yaw??0)),r.fillStyle="#b47438",r.fillRect(-((c.maxX-c.minX)*o)/2,-((c.maxZ-c.minZ)*a)/2,(c.maxX-c.minX)*o,(c.maxZ-c.minZ)*a),r.restore()}else c.material==="crate_wood"||c.material==="crate_metal"?l(c.minX,c.minZ,c.maxX,c.maxZ,c.material==="crate_metal"?"#32637c":"#8e6539"):l(c.minX,c.minZ,c.maxX,c.maxZ,"#19212b")}for(const c of s.plantZones){const[d,h]=so(c.minX,c.minZ),f=(c.maxX-c.minX)*o,p=(c.maxZ-c.minZ)*a;r.fillStyle="rgba(220, 65, 50, 0.25)",r.fillRect(d,h,f,p),r.strokeStyle="rgba(235, 90, 65, 0.85)",r.lineWidth=1,r.strokeRect(d,h,f,p),r.fillStyle="#fbbf24",r.font="bold 11px sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText(c.site,d+f/2,h+p/2)}return i},[]);return In.useEffect(()=>{const i=e.current;if(!i)return;const r=i.getContext("2d");if(r){if(r.clearRect(0,0,qt*2,qt*2),r.save(),r.scale(2,2),n&&r.drawImage(n,0,0,qt,qt),t.c4.visibleOnRadar){const[s,o]=so(t.c4.x,t.c4.z);t.c4.state==="planted"&&(r.beginPath(),r.arc(s,o,7,0,Math.PI*2),r.strokeStyle="rgba(239, 68, 68, 0.85)",r.lineWidth=1.6,r.stroke()),r.fillStyle=t.c4.state==="planted"?"#ef4444":"#facc15",r.fillRect(s-3.5,o-3.5,7,7),r.strokeStyle="#111",r.lineWidth=1,r.strokeRect(s-3.5,o-3.5,7,7)}for(const s of t.minimapActors){if(!s.spotted&&s.team!==t.playerTeam)continue;const[o,a]=so(s.x,s.z);if(!s.alive){s.team===t.playerTeam&&(r.strokeStyle="rgba(148, 163, 184, 0.55)",r.lineWidth=1.5,r.beginPath(),r.moveTo(o-3,a-3),r.lineTo(o+3,a+3),r.moveTo(o+3,a-3),r.lineTo(o-3,a+3),r.stroke());continue}const l=-Math.sin(s.yaw),c=-Math.cos(s.yaw),d=Math.atan2(c,l);if(s.isViewed){r.save(),r.translate(o,a),r.rotate(d);const h=r.createRadialGradient(0,0,1,0,0,26);h.addColorStop(0,"rgba(74, 222, 128, 0.45)"),h.addColorStop(1,"rgba(74, 222, 128, 0)"),r.fillStyle=h,r.beginPath(),r.moveTo(0,0),r.arc(0,0,26,-.52,.52),r.closePath(),r.fill(),r.fillStyle="#4ade80",r.beginPath(),r.moveTo(6,0),r.lineTo(-4,-3.8),r.lineTo(-2.5,0),r.lineTo(-4,3.8),r.closePath(),r.fill(),r.restore()}else s.team===t.playerTeam?(r.save(),r.translate(o,a),r.rotate(d),r.fillStyle=s.team==="CT"?"#38bdf8":"#fbbf24",r.beginPath(),r.arc(0,0,3.6,0,Math.PI*2),r.fill(),r.strokeStyle="#0f172a",r.lineWidth=1,r.stroke(),r.fillRect(2.5,-1,3,2),r.restore()):(r.fillStyle="#ef4444",r.beginPath(),r.arc(o,a,4,0,Math.PI*2),r.fill(),r.strokeStyle="#fecaca",r.lineWidth=1.2,r.stroke())}r.restore()}},[n,t]),I.jsxs("div",{style:{position:"absolute",top:14,left:14,width:qt,background:"rgba(10, 15, 22, 0.84)",border:"1px solid rgba(148, 163, 184, 0.25)",borderRadius:8,overflow:"hidden",boxShadow:"0 8px 24px rgba(0,0,0,0.45)"},children:[I.jsx("canvas",{ref:e,width:qt*2,height:qt*2,style:{width:qt,height:qt,display:"block"}}),I.jsxs("div",{style:{padding:"4px 8px",fontSize:11,fontWeight:600,letterSpacing:"0.03em",color:"#cbd5e1",background:"rgba(15, 23, 42, 0.92)",borderTop:"1px solid rgba(148, 163, 184, 0.16)",display:"flex",justifyContent:"space-between",alignItems:"center"},children:[I.jsx("span",{children:t.currentAreaName}),I.jsx("span",{style:{color:"#94a3b8",fontSize:10},children:"DE_DUST2"})]})]})};function _y(t){const e=Math.max(0,Math.ceil(t)),n=Math.floor(e/60),i=e%60;return`${n}:${i<10?"0":""}${i}`}const vy=({hud:t})=>{const n=t.viewedTeam==="CT"?"#38bdf8":"#fbbf24",i=t.scopeLevel>0,r=Math.round(t.crosshairSpread);return I.jsxs("div",{className:"hud-layer",children:[i&&!t.isDead&&I.jsxs("div",{style:{position:"absolute",inset:0,background:"radial-gradient(circle at center, transparent 27%, rgba(5, 7, 10, 0.97) 29.5%, rgba(0, 0, 0, 0.99) 100%)"},children:[I.jsx("div",{style:{position:"absolute",top:"50%",left:0,right:0,height:1.5,background:"rgba(10, 12, 16, 0.92)",transform:"translateY(-50%)"}}),I.jsx("div",{style:{position:"absolute",left:"50%",top:0,bottom:0,width:1.5,background:"rgba(10, 12, 16, 0.92)",transform:"translateX(-50%)"}}),I.jsx("div",{style:{position:"absolute",left:"50%",top:"50%",width:4,height:4,borderRadius:"50%",background:"#ef4444",transform:"translate(-50%, -50%)",boxShadow:"0 0 6px #ef4444"}}),I.jsx("div",{style:{position:"absolute",top:"54%",left:"54%",fontSize:12,fontWeight:700,color:"rgba(226, 232, 240, 0.75)",letterSpacing:"0.08em"},children:t.scopeLevel===2?"6.0x":"2.5x"})]}),!i&&t.pointerLocked&&!t.buyMenuOpen&&!t.pauseMenuOpen&&I.jsxs("div",{style:{position:"absolute",left:"50%",top:"50%",transform:"translate(-50%, -50%)"},children:[I.jsx("div",{style:{position:"absolute",left:-1,top:-1,width:2,height:2,background:"#4ade80",boxShadow:"0 0 2px #000"}}),I.jsx("div",{style:{position:"absolute",left:-1,bottom:r,width:2,height:8,background:"#4ade80",boxShadow:"0 0 2px rgba(0,0,0,0.9)"}}),I.jsx("div",{style:{position:"absolute",left:-1,top:r,width:2,height:8,background:"#4ade80",boxShadow:"0 0 2px rgba(0,0,0,0.9)"}}),I.jsx("div",{style:{position:"absolute",right:r,top:-1,width:8,height:2,background:"#4ade80",boxShadow:"0 0 2px rgba(0,0,0,0.9)"}}),I.jsx("div",{style:{position:"absolute",left:r,top:-1,width:8,height:2,background:"#4ade80",boxShadow:"0 0 2px rgba(0,0,0,0.9)"}})]}),t.hitmarker&&I.jsx("div",{style:{position:"absolute",left:"50%",top:"50%",width:26,height:26,transform:"translate(-50%, -50%) rotate(45deg)"},children:[0,90,180,270].map(s=>{var o,a,l,c;return I.jsx("div",{style:{position:"absolute",left:"50%",top:"50%",width:(o=t.hitmarker)!=null&&o.headshot?3:2,height:(a=t.hitmarker)!=null&&a.kill?9:7,background:(l=t.hitmarker)!=null&&l.headshot||(c=t.hitmarker)!=null&&c.kill?"#ef4444":"#f8fafc",transformOrigin:"center",transform:`translate(-50%, -50%) rotate(${s}deg) translateY(-8px)`,boxShadow:"0 0 4px rgba(0,0,0,0.85)"}},s)})}),t.damageIndicators.map(s=>I.jsx("div",{style:{position:"absolute",left:"50%",top:"50%",width:220,height:220,transform:`translate(-50%, -50%) rotate(${-s.fromAngle}rad)`},children:I.jsx("div",{style:{position:"absolute",top:0,left:"50%",transform:"translateX(-50%)",width:44,height:10,borderRadius:6,background:"linear-gradient(180deg, rgba(239,68,68,0.92), rgba(239,68,68,0))"}})},s.id)),I.jsx(gy,{hud:t}),I.jsxs("div",{style:{position:"absolute",top:12,left:"50%",transform:"translateX(-50%)",display:"flex",flexDirection:"column",alignItems:"center",gap:6},children:[I.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,background:"rgba(10, 15, 22, 0.85)",border:"1px solid rgba(148, 163, 184, 0.25)",borderRadius:8,padding:"6px 14px",boxShadow:"0 6px 20px rgba(0,0,0,0.45)"},children:[I.jsx("div",{style:{display:"flex",gap:4},children:t.ctPlayersAlive.map((s,o)=>I.jsx("div",{style:{width:9,height:16,borderRadius:2,background:s?"#38bdf8":"rgba(56, 189, 248, 0.18)",border:"1px solid rgba(56, 189, 248, 0.5)"}},o))}),I.jsx("div",{style:{fontSize:22,fontWeight:800,color:"#38bdf8",minWidth:26,textAlign:"center"},children:t.ctScore}),I.jsxs("div",{style:{minWidth:92,textAlign:"center",padding:"2px 10px",borderRadius:6,background:t.c4.state==="planted"?"rgba(220, 38, 38, 0.28)":"rgba(30, 41, 59, 0.75)",border:t.c4.state==="planted"?"1px solid rgba(239, 68, 68, 0.75)":"1px solid rgba(148, 163, 184, 0.2)"},children:[t.c4.state==="planted"?I.jsxs("div",{className:"pulse-fast",style:{color:"#fca5a5",fontWeight:800,fontSize:16},children:["C4 ",t.c4.bombTimer.toFixed(1),"s"]}):I.jsx("div",{style:{fontWeight:800,fontSize:18,color:"#f8fafc",fontVariantNumeric:"tabular-nums"},children:_y(t.phaseTimer)}),I.jsxs("div",{style:{fontSize:10,color:"#94a3b8",letterSpacing:"0.06em"},children:["R",t.roundNumber," ",t.isPistolRound?"• 手枪局":""]})]}),I.jsx("div",{style:{fontSize:22,fontWeight:800,color:"#fbbf24",minWidth:26,textAlign:"center"},children:t.tScore}),I.jsx("div",{style:{display:"flex",gap:4},children:t.tPlayersAlive.map((s,o)=>I.jsx("div",{style:{width:9,height:16,borderRadius:2,background:s?"#fbbf24":"rgba(251, 191, 36, 0.18)",border:"1px solid rgba(251, 191, 36, 0.5)"}},o))})]}),t.announcement&&I.jsx("div",{style:{background:"rgba(15, 23, 42, 0.92)",border:"1px solid rgba(251, 191, 36, 0.45)",borderRadius:6,padding:"6px 16px",fontSize:13,fontWeight:700,letterSpacing:"0.05em",color:"#fef3c7",boxShadow:"0 4px 14px rgba(0,0,0,0.45)"},children:t.announcement})]}),I.jsx("div",{style:{position:"absolute",top:14,right:14,display:"flex",flexDirection:"column",alignItems:"flex-end",gap:5},children:t.killfeed.map(s=>I.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,background:"rgba(10, 15, 22, 0.82)",border:"1px solid rgba(148, 163, 184, 0.2)",borderRadius:5,padding:"4px 10px",fontSize:12,fontWeight:600},children:[I.jsx("span",{style:{color:s.killerTeam==="CT"?"#38bdf8":"#fbbf24"},children:s.killerName}),I.jsx("span",{style:{color:"#cbd5e1",background:"rgba(51, 65, 85, 0.7)",padding:"1px 6px",borderRadius:3,fontSize:11},children:s.weaponShort}),s.headshot&&I.jsx("span",{style:{color:"#f87171",fontWeight:800,fontSize:11},children:"HS"}),I.jsx("span",{style:{color:s.victimTeam==="CT"?"#38bdf8":"#fbbf24"},children:s.victimName})]},s.id))}),I.jsxs("div",{style:{position:"absolute",left:"50%",bottom:124,transform:"translateX(-50%)",display:"flex",flexDirection:"column",alignItems:"center",gap:8},children:[t.c4.state==="planting"&&I.jsxs("div",{style:{background:"rgba(15, 23, 42, 0.9)",border:"1px solid #f59e0b",borderRadius:6,padding:"8px 16px",width:240,textAlign:"center"},children:[I.jsxs("div",{style:{fontSize:12,fontWeight:700,color:"#fcd34d",marginBottom:6},children:["正在安放 C4 (",t.c4.site," 点)..."]}),I.jsx("div",{style:{height:6,background:"#1e293b",borderRadius:3,overflow:"hidden"},children:I.jsx("div",{style:{width:`${Math.round(t.c4.plantProgress*100)}%`,height:"100%",background:"#f59e0b"}})})]}),t.c4.defuseProgress>0&&I.jsxs("div",{style:{background:"rgba(15, 23, 42, 0.9)",border:"1px solid #38bdf8",borderRadius:6,padding:"8px 16px",width:240,textAlign:"center"},children:[I.jsx("div",{style:{fontSize:12,fontWeight:700,color:"#7dd3fc",marginBottom:6},children:"正在拆除 C4..."}),I.jsx("div",{style:{height:6,background:"#1e293b",borderRadius:3,overflow:"hidden"},children:I.jsx("div",{style:{width:`${Math.round(t.c4.defuseProgress*100)}%`,height:"100%",background:"#38bdf8"}})})]}),t.canPlantC4&&t.c4.state!=="planting"&&I.jsxs("div",{style:{background:"rgba(180, 83, 9, 0.85)",border:"1px solid #fbbf24",borderRadius:6,padding:"5px 14px",fontSize:12,fontWeight:700},children:["按住 [E] 在 ",t.plantSiteLabel," 点安放 C4"]}),t.canDefuseC4&&t.c4.defuseProgress===0&&I.jsx("div",{style:{background:"rgba(3, 105, 161, 0.88)",border:"1px solid #38bdf8",borderRadius:6,padding:"5px 14px",fontSize:12,fontWeight:700},children:"按住 [E] 拆除 C4"}),t.humanAlive&&t.inBuyZone&&!t.buyMenuOpen&&I.jsx("div",{style:{background:"rgba(15, 23, 42, 0.78)",border:"1px solid rgba(148, 163, 184, 0.3)",borderRadius:5,padding:"4px 12px",fontSize:11,color:"#cbd5e1"},children:"处于购买区 • 按 [B] 打开武器商店"}),t.isDead&&I.jsxs("div",{style:{background:"rgba(15, 23, 42, 0.9)",border:`1px solid ${n}`,borderRadius:8,padding:"8px 18px",textAlign:"center",boxShadow:"0 8px 24px rgba(0,0,0,0.5)"},children:[I.jsxs("div",{style:{fontSize:13,fontWeight:700,color:"#f8fafc"},children:["已阵亡 — 正在观战队友: ",I.jsx("span",{style:{color:n},children:t.viewedName})]}),I.jsxs("div",{style:{fontSize:11,color:"#94a3b8",marginTop:3},children:["左/右键切换队友视角 ",t.canTakeOverBot?" • 按 [F] 接管该角色操控":""]})]})]}),I.jsxs("div",{style:{position:"absolute",left:16,bottom:16,display:"flex",alignItems:"center",gap:16,background:"rgba(10, 15, 22, 0.85)",border:"1px solid rgba(148, 163, 184, 0.25)",borderRadius:8,padding:"10px 16px",minWidth:270},children:[I.jsxs("div",{children:[I.jsx("div",{style:{fontSize:10,color:"#94a3b8",letterSpacing:"0.08em"},children:"HP"}),I.jsx("div",{style:{fontSize:30,fontWeight:800,lineHeight:1.05,color:t.hp>50?"#f8fafc":t.hp>25?"#fbbf24":"#ef4444",fontVariantNumeric:"tabular-nums"},children:t.hp})]}),I.jsx("div",{style:{width:1,height:34,background:"rgba(148, 163, 184, 0.2)"}}),I.jsxs("div",{children:[I.jsx("div",{style:{fontSize:10,color:"#94a3b8",letterSpacing:"0.08em"},children:t.hasHelmet?"护甲+头盔":"防弹衣"}),I.jsx("div",{style:{fontSize:24,fontWeight:700,lineHeight:1.1,color:t.armor>0?"#7dd3fc":"#64748b",fontVariantNumeric:"tabular-nums"},children:t.armor})]}),I.jsx("div",{style:{width:1,height:34,background:"rgba(148, 163, 184, 0.2)"}}),I.jsxs("div",{children:[I.jsx("div",{style:{fontSize:10,color:"#94a3b8",letterSpacing:"0.08em"},children:"资金"}),I.jsxs("div",{style:{fontSize:20,fontWeight:700,color:"#4ade80",fontVariantNumeric:"tabular-nums"},children:["$",t.money]})]})]}),I.jsxs("div",{style:{position:"absolute",right:16,bottom:16,display:"flex",flexDirection:"column",alignItems:"flex-end",gap:8},children:[I.jsxs("div",{style:{display:"flex",gap:6},children:[t.primaryName&&I.jsx(Ea,{num:"1",label:t.primaryName,active:t.activeSlot==="primary",accent:n}),t.secondaryName&&I.jsx(Ea,{num:"2",label:t.secondaryName,active:t.activeSlot==="secondary",accent:n}),I.jsx(Ea,{num:"3",label:"Knife",active:t.activeSlot==="melee",accent:n}),t.hasC4&&I.jsx(Ea,{num:"4",label:"C4",active:t.activeSlot==="c4",accent:"#ef4444"})]}),I.jsxs("div",{style:{background:"rgba(10, 15, 22, 0.85)",border:"1px solid rgba(148, 163, 184, 0.25)",borderRadius:8,padding:"10px 18px",minWidth:220,textAlign:"right"},children:[I.jsx("div",{style:{fontSize:12,fontWeight:700,color:n,letterSpacing:"0.05em"},children:t.weaponName}),t.reloading?I.jsxs("div",{style:{marginTop:6},children:[I.jsx("div",{style:{fontSize:12,color:"#fbbf24",fontWeight:700,marginBottom:4},children:"换弹中..."}),I.jsx("div",{style:{height:5,background:"#1e293b",borderRadius:3,overflow:"hidden"},children:I.jsx("div",{style:{width:`${Math.round(t.reloadProgress*100)}%`,height:"100%",background:"#fbbf24"}})})]}):t.activeSlot==="melee"||t.activeSlot==="c4"?I.jsx("div",{style:{fontSize:22,fontWeight:700,color:"#94a3b8",marginTop:2},children:t.activeSlot==="c4"?"PLANT [E]":"MELEE"}):I.jsxs("div",{style:{display:"flex",alignItems:"baseline",justifyContent:"flex-end",gap:6},children:[I.jsx("span",{style:{fontSize:32,fontWeight:800,lineHeight:1.05,color:t.ammoInMag<=5?"#ef4444":"#f8fafc",fontVariantNumeric:"tabular-nums"},children:t.ammoInMag}),I.jsxs("span",{style:{fontSize:16,fontWeight:600,color:"#94a3b8"},children:["/ ",t.ammoReserve]})]})]})]})]})},Ea=({num:t,label:e,active:n,accent:i})=>I.jsxs("div",{style:{padding:"4px 10px",borderRadius:5,fontSize:11,fontWeight:700,background:n?"rgba(30, 41, 59, 0.96)":"rgba(10, 15, 22, 0.72)",border:n?`1px solid ${i}`:"1px solid rgba(148, 163, 184, 0.2)",color:n?"#f8fafc":"#94a3b8"},children:["[",t,"] ",e]}),xy=({hud:t})=>{const e=t.scoreboard.filter(i=>i.team==="CT"),n=t.scoreboard.filter(i=>i.team==="T");return I.jsx("div",{style:{position:"absolute",inset:0,background:"rgba(6, 10, 16, 0.62)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:25,pointerEvents:"none"},children:I.jsxs("div",{style:{width:640,background:"rgba(15, 23, 42, 0.94)",border:"1px solid rgba(148, 163, 184, 0.3)",borderRadius:10,padding:18,boxShadow:"0 20px 50px rgba(0,0,0,0.6)"},children:[I.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:12,fontSize:15,fontWeight:800},children:[I.jsxs("span",{style:{color:"#38bdf8"},children:["COUNTER-TERRORISTS (",t.ctScore,")"]}),I.jsxs("span",{style:{color:"#94a3b8"},children:["DE_DUST2 • ROUND ",t.roundNumber]}),I.jsxs("span",{style:{color:"#fbbf24"},children:["TERRORISTS (",t.tScore,")"]})]}),I.jsx(Pp,{title:"CT",color:"#38bdf8",rows:e}),I.jsx("div",{style:{height:12}}),I.jsx(Pp,{title:"T",color:"#fbbf24",rows:n})]})})},Pp=({title:t,color:e,rows:n})=>I.jsxs("div",{style:{border:"1px solid rgba(148, 163, 184, 0.16)",borderRadius:6,overflow:"hidden"},children:[I.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 80px 80px 50px 50px 80px",padding:"6px 12px",fontSize:11,fontWeight:700,color:e,background:"rgba(30, 41, 59, 0.85)"},children:[I.jsxs("span",{children:[t," 队员"]}),I.jsx("span",{children:"状态"}),I.jsx("span",{children:"主战武器"}),I.jsx("span",{children:"击杀"}),I.jsx("span",{children:"阵亡"}),I.jsx("span",{style:{textAlign:"right"},children:"资金"})]}),n.map(i=>I.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 80px 80px 50px 50px 80px",padding:"6px 12px",fontSize:12,background:i.isHuman?"rgba(56, 189, 248, 0.12)":"rgba(15, 23, 42, 0.7)",borderTop:"1px solid rgba(148, 163, 184, 0.1)",color:i.alive?"#f8fafc":"#64748b"},children:[I.jsxs("span",{style:{fontWeight:i.isHuman?800:600},children:[i.name," ",i.hasC4?"💣":""]}),I.jsx("span",{children:i.alive?"存活":"阵亡"}),I.jsx("span",{children:i.weaponName}),I.jsx("span",{children:i.kills}),I.jsx("span",{children:i.deaths}),I.jsxs("span",{style:{textAlign:"right",color:"#4ade80"},children:["$",i.money]})]},i.id))]}),yy=({hud:t,onStartMatch:e,onResume:n,onRestart:i,onSensitivityChange:r})=>{const[s,o]=In.useState(t.playerTeam),[a,l]=In.useState(!1),c=t.matchStarted&&t.pauseMenuOpen;return t.matchStarted&&!t.pauseMenuOpen?!t.pointerLocked&&!t.buyMenuOpen?I.jsx("div",{className:"interactive",onClick:n,style:{position:"absolute",inset:0,background:"rgba(6, 10, 16, 0.45)",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",zIndex:28},children:I.jsx("div",{style:{background:"rgba(15, 23, 42, 0.92)",border:"1px solid rgba(56, 189, 248, 0.45)",borderRadius:10,padding:"16px 28px",fontSize:15,fontWeight:700,color:"#f8fafc"},children:"点击画面锁定鼠标准星并继续游玩"})}):null:I.jsx("div",{className:"interactive",style:{position:"absolute",inset:0,background:"rgba(7, 11, 18, 0.82)",backdropFilter:"blur(8px)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:40},children:I.jsxs("div",{style:{width:620,maxWidth:"94vw",background:"rgba(15, 23, 42, 0.96)",border:"1px solid rgba(148, 163, 184, 0.28)",borderRadius:14,padding:28,boxShadow:"0 24px 64px rgba(0,0,0,0.7)"},children:[I.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start"},children:[I.jsxs("div",{children:[I.jsx("div",{style:{fontSize:11,fontWeight:700,color:"#fbbf24",letterSpacing:"0.14em"},children:"THREE.JS + REACT + WEB AUDIO PROCEDURAL FPS"}),I.jsx("h1",{style:{margin:"4px 0 0",fontSize:28,fontWeight:900,letterSpacing:"0.02em"},children:"DE_DUST2 // 5v5 战术对抗"})]}),c&&I.jsx("button",{onClick:n,style:{background:"#0284c7",border:"none",color:"#fff",borderRadius:8,padding:"9px 18px",fontWeight:700,cursor:"pointer"},children:"返回战斗"})]}),I.jsxs("div",{style:{marginTop:18},children:[I.jsx("div",{style:{fontSize:12,fontWeight:700,color:"#94a3b8",marginBottom:8},children:"选择阵营 (5v5)"}),I.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10},children:[I.jsxs("button",{onClick:()=>o("CT"),style:{padding:"12px 14px",borderRadius:8,border:s==="CT"?"2px solid #38bdf8":"1px solid rgba(148, 163, 184, 0.25)",background:s==="CT"?"rgba(56, 189, 248, 0.16)":"rgba(30, 41, 59, 0.7)",color:"#f8fafc",textAlign:"left",cursor:"pointer"},children:[I.jsx("div",{style:{fontWeight:800,color:"#38bdf8",fontSize:15},children:"CT 反恐精英 (防守方)"}),I.jsx("div",{style:{fontSize:11,color:"#cbd5e1",marginTop:3},children:"默认 USP-S / 解锁 M4A4 • 守点与拆除 C4"})]}),I.jsxs("button",{onClick:()=>o("T"),style:{padding:"12px 14px",borderRadius:8,border:s==="T"?"2px solid #fbbf24":"1px solid rgba(148, 163, 184, 0.25)",background:s==="T"?"rgba(251, 191, 36, 0.16)":"rgba(30, 41, 59, 0.7)",color:"#f8fafc",textAlign:"left",cursor:"pointer"},children:[I.jsx("div",{style:{fontWeight:800,color:"#fbbf24",fontSize:15},children:"T 恐怖分子 (进攻方)"}),I.jsx("div",{style:{fontSize:11,color:"#cbd5e1",marginTop:3},children:"默认 Glock-18 / 解锁 AK-47 • 突破并安放 C4"})]})]})]}),I.jsxs("div",{style:{marginTop:14},children:[I.jsx("div",{style:{fontSize:12,fontWeight:700,color:"#94a3b8",marginBottom:8},children:"开局模式"}),I.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10},children:[I.jsxs("button",{onClick:()=>l(!1),style:{padding:"10px 12px",borderRadius:8,border:a?"1px solid rgba(148, 163, 184, 0.25)":"2px solid #4ade80",background:a?"rgba(30, 41, 59, 0.65)":"rgba(74, 222, 128, 0.14)",color:"#f8fafc",textAlign:"left",cursor:"pointer"},children:[I.jsx("div",{style:{fontWeight:700,fontSize:13},children:"标准竞技（首回合手枪局）"}),I.jsx("div",{style:{fontSize:11,color:"#94a3b8",marginTop:2},children:"R1 全员默认手枪 + 防弹衣，R2+ 购买步枪/AWP"})]}),I.jsxs("button",{onClick:()=>l(!0),style:{padding:"10px 12px",borderRadius:8,border:a?"2px solid #4ade80":"1px solid rgba(148, 163, 184, 0.25)",background:a?"rgba(74, 222, 128, 0.14)":"rgba(30, 41, 59, 0.65)",color:"#f8fafc",textAlign:"left",cursor:"pointer"},children:[I.jsx("div",{style:{fontWeight:700,fontSize:13},children:"满配对抗（直接全武器）"}),I.jsx("div",{style:{fontSize:11,color:"#94a3b8",marginTop:2},children:"首回合直接开放 AK / M4 / AWP / 沙鹰 购买"})]})]})]}),I.jsxs("div",{style:{marginTop:14,display:"flex",alignItems:"center",justifyContent:"space-between",background:"rgba(30, 41, 59, 0.6)",padding:"10px 14px",borderRadius:8},children:[I.jsxs("span",{style:{fontSize:12,fontWeight:700,color:"#cbd5e1"},children:["鼠标灵敏度 (",t.sensitivity.toFixed(2),")"]}),I.jsx("input",{type:"range",min:.25,max:2.5,step:.05,value:t.sensitivity,onChange:d=>r(Number(d.target.value)),style:{width:220,accentColor:"#38bdf8"}})]}),I.jsxs("div",{style:{marginTop:14,padding:"10px 14px",borderRadius:8,background:"rgba(2, 6, 23, 0.5)",border:"1px solid rgba(148, 163, 184, 0.15)",fontSize:11,color:"#cbd5e1",display:"grid",gridTemplateColumns:"1fr 1fr",gap:"5px 14px"},children:[I.jsx("span",{children:"WASD / Space / Shift / Ctrl: 移动 / 跳 / 静步 / 蹲"}),I.jsx("span",{children:"左键 / 右键: 开火 / AWP 两级开镜"}),I.jsx("span",{children:"1 / 2 / 3 / 4 / Q: 切换武器与 C4"}),I.jsx("span",{children:"R / B / Tab: 换弹 / 商店 / 战绩表"}),I.jsx("span",{children:"E: 安放或拆除 C4 炸弹"}),I.jsx("span",{children:"F: 阵亡观战时接管存活队友 AI"})]}),I.jsxs("div",{style:{marginTop:18,display:"flex",gap:10,justifyContent:"flex-end"},children:[c&&I.jsx("button",{onClick:i,style:{background:"rgba(51, 65, 85, 0.9)",border:"1px solid rgba(148, 163, 184, 0.35)",color:"#f8fafc",borderRadius:8,padding:"11px 18px",fontWeight:700,cursor:"pointer"},children:"重新开始当前对局"}),I.jsx("button",{onClick:()=>e(s,a),style:{background:"linear-gradient(135deg, #f59e0b, #ea580c)",border:"none",color:"#fff",borderRadius:8,padding:"11px 26px",fontSize:15,fontWeight:800,cursor:"pointer",boxShadow:"0 8px 20px rgba(234, 88, 12, 0.35)"},children:c?"应用设置并重开对局":"进入 Dust2 战场"})]})]})})};/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Qf="170",Sy=0,Lp=1,My=2,$g=1,Kg=2,yi=3,ur=0,hn=1,Ei=2,or=0,Ts=1,Dp=2,Ip=3,Up=4,Ey=5,Ar=100,wy=101,Ty=102,Ay=103,Cy=104,Ry=200,by=201,Py=202,Ly=203,md=204,gd=205,Dy=206,Iy=207,Uy=208,Ny=209,Fy=210,ky=211,Oy=212,zy=213,By=214,_d=0,vd=1,xd=2,Fs=3,yd=4,Sd=5,Md=6,Ed=7,Qg=0,Hy=1,Vy=2,ar=0,Gy=1,Wy=2,Xy=3,jy=4,Yy=5,Zy=6,qy=7,Jg=300,ks=301,Os=302,wd=303,Td=304,ic=306,Ad=1e3,Lr=1001,Cd=1002,Qn=1003,$y=1004,wa=1005,ai=1006,Oc=1007,Dr=1008,Ui=1009,e_=1010,t_=1011,Yo=1012,Jf=1013,Br=1014,Ai=1015,Jo=1016,eh=1017,th=1018,zs=1020,n_=35902,i_=1021,r_=1022,qn=1023,s_=1024,o_=1025,As=1026,Bs=1027,a_=1028,nh=1029,l_=1030,ih=1031,rh=1033,al=33776,ll=33777,cl=33778,ul=33779,Rd=35840,bd=35841,Pd=35842,Ld=35843,Dd=36196,Id=37492,Ud=37496,Nd=37808,Fd=37809,kd=37810,Od=37811,zd=37812,Bd=37813,Hd=37814,Vd=37815,Gd=37816,Wd=37817,Xd=37818,jd=37819,Yd=37820,Zd=37821,dl=36492,qd=36494,$d=36495,c_=36283,Kd=36284,Qd=36285,Jd=36286,Ky=3200,Qy=3201,u_=0,Jy=1,qi="",Pn="srgb",Xs="srgb-linear",rc="linear",at="srgb",jr=7680,Np=519,eS=512,tS=513,nS=514,d_=515,iS=516,rS=517,sS=518,oS=519,Fp=35044,kp="300 es",Ci=2e3,kl=2001;class js{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zc=Math.PI/180,ef=180/Math.PI;function ea(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Yt[t&255]+Yt[t>>8&255]+Yt[t>>16&255]+Yt[t>>24&255]+"-"+Yt[e&255]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[n&63|128]+Yt[n>>8&255]+"-"+Yt[n>>16&255]+Yt[n>>24&255]+Yt[i&255]+Yt[i>>8&255]+Yt[i>>16&255]+Yt[i>>24&255]).toLowerCase()}function ln(t,e,n){return Math.max(e,Math.min(n,t))}function aS(t,e){return(t%e+e)%e}function Bc(t,e,n){return(1-n)*t+n*e}function oo(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function on(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}class Ze{constructor(e=0,n=0){Ze.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(ln(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Oe{constructor(e,n,i,r,s,o,a,l,c){Oe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c)}set(e,n,i,r,s,o,a,l,c){const d=this.elements;return d[0]=e,d[1]=r,d[2]=a,d[3]=n,d[4]=s,d[5]=l,d[6]=i,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],d=i[4],h=i[7],f=i[2],p=i[5],g=i[8],x=r[0],v=r[3],u=r[6],m=r[1],_=r[4],y=r[7],b=r[2],T=r[5],A=r[8];return s[0]=o*x+a*m+l*b,s[3]=o*v+a*_+l*T,s[6]=o*u+a*y+l*A,s[1]=c*x+d*m+h*b,s[4]=c*v+d*_+h*T,s[7]=c*u+d*y+h*A,s[2]=f*x+p*m+g*b,s[5]=f*v+p*_+g*T,s[8]=f*u+p*y+g*A,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8];return n*o*d-n*a*c-i*s*d+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],h=d*o-a*c,f=a*l-d*s,p=c*s-o*l,g=n*h+i*f+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=h*x,e[1]=(r*c-d*i)*x,e[2]=(a*i-r*o)*x,e[3]=f*x,e[4]=(d*n-r*l)*x,e[5]=(r*s-a*n)*x,e[6]=p*x,e[7]=(i*l-c*n)*x,e[8]=(o*n-i*s)*x,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+n,0,0,1),this}scale(e,n){return this.premultiply(Hc.makeScale(e,n)),this}rotate(e){return this.premultiply(Hc.makeRotation(-e)),this}translate(e,n){return this.premultiply(Hc.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Hc=new Oe;function f_(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Ol(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function lS(){const t=Ol("canvas");return t.style.display="block",t}const Op={};function xo(t){t in Op||(Op[t]=!0,console.warn(t))}function cS(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}function uS(t){const e=t.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function dS(t){const e=t.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Qe={enabled:!0,workingColorSpace:Xs,spaces:{},convert:function(t,e,n){return this.enabled===!1||e===n||!e||!n||(this.spaces[e].transfer===at&&(t.r=bi(t.r),t.g=bi(t.g),t.b=bi(t.b)),this.spaces[e].primaries!==this.spaces[n].primaries&&(t.applyMatrix3(this.spaces[e].toXYZ),t.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===at&&(t.r=Cs(t.r),t.g=Cs(t.g),t.b=Cs(t.b))),t},fromWorkingColorSpace:function(t,e){return this.convert(t,this.workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this.workingColorSpace)},getPrimaries:function(t){return this.spaces[t].primaries},getTransfer:function(t){return t===qi?rc:this.spaces[t].transfer},getLuminanceCoefficients:function(t,e=this.workingColorSpace){return t.fromArray(this.spaces[e].luminanceCoefficients)},define:function(t){Object.assign(this.spaces,t)},_getMatrix:function(t,e,n){return t.copy(this.spaces[e].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(t){return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(t=this.workingColorSpace){return this.spaces[t].workingColorSpaceConfig.unpackColorSpace}};function bi(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Cs(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}const zp=[.64,.33,.3,.6,.15,.06],Bp=[.2126,.7152,.0722],Hp=[.3127,.329],Vp=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gp=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Qe.define({[Xs]:{primaries:zp,whitePoint:Hp,transfer:rc,toXYZ:Vp,fromXYZ:Gp,luminanceCoefficients:Bp,workingColorSpaceConfig:{unpackColorSpace:Pn},outputColorSpaceConfig:{drawingBufferColorSpace:Pn}},[Pn]:{primaries:zp,whitePoint:Hp,transfer:at,toXYZ:Vp,fromXYZ:Gp,luminanceCoefficients:Bp,outputColorSpaceConfig:{drawingBufferColorSpace:Pn}}});let Yr;class fS{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Yr===void 0&&(Yr=Ol("canvas")),Yr.width=e.width,Yr.height=e.height;const i=Yr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Yr}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Ol("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=bi(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(bi(n[i]/255)*255):n[i]=bi(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let hS=0;class h_{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hS++}),this.uuid=ea(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Vc(r[o].image)):s.push(Vc(r[o]))}else s=Vc(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function Vc(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?fS.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let pS=0;class pn extends js{constructor(e=pn.DEFAULT_IMAGE,n=pn.DEFAULT_MAPPING,i=Lr,r=Lr,s=ai,o=Dr,a=qn,l=Ui,c=pn.DEFAULT_ANISOTROPY,d=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pS++}),this.uuid=ea(),this.name="",this.source=new h_(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ad:e.x=e.x-Math.floor(e.x);break;case Lr:e.x=e.x<0?0:1;break;case Cd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ad:e.y=e.y-Math.floor(e.y);break;case Lr:e.y=e.y<0?0:1;break;case Cd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=Jg;pn.DEFAULT_ANISOTROPY=1;class lt{constructor(e=0,n=0,i=0,r=1){lt.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,c=l[0],d=l[4],h=l[8],f=l[1],p=l[5],g=l[9],x=l[2],v=l[6],u=l[10];if(Math.abs(d-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-v)<.01){if(Math.abs(d+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+v)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const _=(c+1)/2,y=(p+1)/2,b=(u+1)/2,T=(d+f)/4,A=(h+x)/4,C=(g+v)/4;return _>y&&_>b?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=T/i,s=A/i):y>b?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=T/r,s=C/r):b<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),i=A/s,r=C/s),this.set(i,r,s,n),this}let m=Math.sqrt((v-g)*(v-g)+(h-x)*(h-x)+(f-d)*(f-d));return Math.abs(m)<.001&&(m=1),this.x=(v-g)/m,this.y=(h-x)/m,this.z=(f-d)/m,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class mS extends js{constructor(e=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new lt(0,0,e,n),this.scissorTest=!1,this.viewport=new lt(0,0,e,n);const r={width:e,height:n,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new pn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const n=Object.assign({},e.texture.image);return this.texture.source=new h_(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Hr extends mS{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class p_ extends pn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Qn,this.minFilter=Qn,this.wrapR=Lr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class gS extends pn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Qn,this.minFilter=Qn,this.wrapR=Lr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ta{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let l=i[r+0],c=i[r+1],d=i[r+2],h=i[r+3];const f=s[o+0],p=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[n+0]=l,e[n+1]=c,e[n+2]=d,e[n+3]=h;return}if(a===1){e[n+0]=f,e[n+1]=p,e[n+2]=g,e[n+3]=x;return}if(h!==x||l!==f||c!==p||d!==g){let v=1-a;const u=l*f+c*p+d*g+h*x,m=u>=0?1:-1,_=1-u*u;if(_>Number.EPSILON){const b=Math.sqrt(_),T=Math.atan2(b,u*m);v=Math.sin(v*T)/b,a=Math.sin(a*T)/b}const y=a*m;if(l=l*v+f*y,c=c*v+p*y,d=d*v+g*y,h=h*v+x*y,v===1-a){const b=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=b,c*=b,d*=b,h*=b}}e[n]=l,e[n+1]=c,e[n+2]=d,e[n+3]=h}static multiplyQuaternionsFlat(e,n,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],d=i[r+3],h=s[o],f=s[o+1],p=s[o+2],g=s[o+3];return e[n]=a*g+d*h+l*p-c*f,e[n+1]=l*g+d*f+c*h-a*p,e[n+2]=c*g+d*p+a*f-l*h,e[n+3]=d*g-a*h-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),d=a(r/2),h=a(s/2),f=l(i/2),p=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*d*h+c*p*g,this._y=c*p*h-f*d*g,this._z=c*d*g+f*p*h,this._w=c*d*h-f*p*g;break;case"YXZ":this._x=f*d*h+c*p*g,this._y=c*p*h-f*d*g,this._z=c*d*g-f*p*h,this._w=c*d*h+f*p*g;break;case"ZXY":this._x=f*d*h-c*p*g,this._y=c*p*h+f*d*g,this._z=c*d*g+f*p*h,this._w=c*d*h-f*p*g;break;case"ZYX":this._x=f*d*h-c*p*g,this._y=c*p*h+f*d*g,this._z=c*d*g-f*p*h,this._w=c*d*h+f*p*g;break;case"YZX":this._x=f*d*h+c*p*g,this._y=c*p*h+f*d*g,this._z=c*d*g-f*p*h,this._w=c*d*h-f*p*g;break;case"XZY":this._x=f*d*h-c*p*g,this._y=c*p*h-f*d*g,this._z=c*d*g+f*p*h,this._w=c*d*h+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],c=n[2],d=n[6],h=n[10],f=i+a+h;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(d-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(d-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+d)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ln(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,l=n._y,c=n._z,d=n._w;return this._x=i*d+o*a+r*c-s*l,this._y=r*d+o*l+s*a-i*c,this._z=s*d+o*c+i*l-r*a,this._w=o*d-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-n;return this._w=p*o+n*this._w,this._x=p*i+n*this._x,this._y=p*r+n*this._y,this._z=p*s+n*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,a),h=Math.sin((1-n)*d)/c,f=Math.sin(n*d)/c;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(e=0,n=0,i=0){k.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Wp.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Wp.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),d=2*(a*n-s*r),h=2*(s*i-o*n);return this.x=n+l*c+o*h-a*d,this.y=i+l*d+a*c-s*h,this.z=r+l*h+s*d-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Gc.copy(this).projectOnVector(e),this.sub(Gc)}reflect(e){return this.sub(Gc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(ln(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Gc=new k,Wp=new ta;class na{constructor(e=new k(1/0,1/0,1/0),n=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Vn.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Vn.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=Vn.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Vn):Vn.fromBufferAttribute(s,o),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ta.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ta.copy(i.boundingBox)),Ta.applyMatrix4(e.matrixWorld),this.union(Ta)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ao),Aa.subVectors(this.max,ao),Zr.subVectors(e.a,ao),qr.subVectors(e.b,ao),$r.subVectors(e.c,ao),zi.subVectors(qr,Zr),Bi.subVectors($r,qr),gr.subVectors(Zr,$r);let n=[0,-zi.z,zi.y,0,-Bi.z,Bi.y,0,-gr.z,gr.y,zi.z,0,-zi.x,Bi.z,0,-Bi.x,gr.z,0,-gr.x,-zi.y,zi.x,0,-Bi.y,Bi.x,0,-gr.y,gr.x,0];return!Wc(n,Zr,qr,$r,Aa)||(n=[1,0,0,0,1,0,0,0,1],!Wc(n,Zr,qr,$r,Aa))?!1:(Ca.crossVectors(zi,Bi),n=[Ca.x,Ca.y,Ca.z],Wc(n,Zr,qr,$r,Aa))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const mi=[new k,new k,new k,new k,new k,new k,new k,new k],Vn=new k,Ta=new na,Zr=new k,qr=new k,$r=new k,zi=new k,Bi=new k,gr=new k,ao=new k,Aa=new k,Ca=new k,_r=new k;function Wc(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){_r.fromArray(t,s);const a=r.x*Math.abs(_r.x)+r.y*Math.abs(_r.y)+r.z*Math.abs(_r.z),l=e.dot(_r),c=n.dot(_r),d=i.dot(_r);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}const _S=new na,lo=new k,Xc=new k;class sc{constructor(e=new k,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):_S.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lo.subVectors(e,this.center);const n=lo.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(lo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lo.copy(e.center).add(Xc)),this.expandByPoint(lo.copy(e.center).sub(Xc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const gi=new k,jc=new k,Ra=new k,Hi=new k,Yc=new k,ba=new k,Zc=new k;class m_{constructor(e=new k,n=new k(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=gi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(gi.copy(this.origin).addScaledVector(this.direction,n),gi.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){jc.copy(e).add(n).multiplyScalar(.5),Ra.copy(n).sub(e).normalize(),Hi.copy(this.origin).sub(jc);const s=e.distanceTo(n)*.5,o=-this.direction.dot(Ra),a=Hi.dot(this.direction),l=-Hi.dot(Ra),c=Hi.lengthSq(),d=Math.abs(1-o*o);let h,f,p,g;if(d>0)if(h=o*l-a,f=o*a-l,g=s*d,h>=0)if(f>=-g)if(f<=g){const x=1/d;h*=x,f*=x,p=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+c):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+c);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(jc).addScaledVector(Ra,f),p}intersectSphere(e,n){gi.subVectors(e.center,this.origin);const i=gi.dot(this.direction),r=gi.dot(gi)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),d>=0?(s=(e.min.y-f.y)*d,o=(e.max.y-f.y)*d):(s=(e.max.y-f.y)*d,o=(e.min.y-f.y)*d),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,gi)!==null}intersectTriangle(e,n,i,r,s){Yc.subVectors(n,e),ba.subVectors(i,e),Zc.crossVectors(Yc,ba);let o=this.direction.dot(Zc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Hi.subVectors(this.origin,e);const l=a*this.direction.dot(ba.crossVectors(Hi,ba));if(l<0)return null;const c=a*this.direction.dot(Yc.cross(Hi));if(c<0||l+c>o)return null;const d=-a*Hi.dot(Zc);return d<0?null:this.at(d/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class yt{constructor(e,n,i,r,s,o,a,l,c,d,h,f,p,g,x,v){yt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c,d,h,f,p,g,x,v)}set(e,n,i,r,s,o,a,l,c,d,h,f,p,g,x,v){const u=this.elements;return u[0]=e,u[4]=n,u[8]=i,u[12]=r,u[1]=s,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=d,u[10]=h,u[14]=f,u[3]=p,u[7]=g,u[11]=x,u[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yt().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,i=e.elements,r=1/Kr.setFromMatrixColumn(e,0).length(),s=1/Kr.setFromMatrixColumn(e,1).length(),o=1/Kr.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),d=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=o*d,p=o*h,g=a*d,x=a*h;n[0]=l*d,n[4]=-l*h,n[8]=c,n[1]=p+g*c,n[5]=f-x*c,n[9]=-a*l,n[2]=x-f*c,n[6]=g+p*c,n[10]=o*l}else if(e.order==="YXZ"){const f=l*d,p=l*h,g=c*d,x=c*h;n[0]=f+x*a,n[4]=g*a-p,n[8]=o*c,n[1]=o*h,n[5]=o*d,n[9]=-a,n[2]=p*a-g,n[6]=x+f*a,n[10]=o*l}else if(e.order==="ZXY"){const f=l*d,p=l*h,g=c*d,x=c*h;n[0]=f-x*a,n[4]=-o*h,n[8]=g+p*a,n[1]=p+g*a,n[5]=o*d,n[9]=x-f*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){const f=o*d,p=o*h,g=a*d,x=a*h;n[0]=l*d,n[4]=g*c-p,n[8]=f*c+x,n[1]=l*h,n[5]=x*c+f,n[9]=p*c-g,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){const f=o*l,p=o*c,g=a*l,x=a*c;n[0]=l*d,n[4]=x-f*h,n[8]=g*h+p,n[1]=h,n[5]=o*d,n[9]=-a*d,n[2]=-c*d,n[6]=p*h+g,n[10]=f-x*h}else if(e.order==="XZY"){const f=o*l,p=o*c,g=a*l,x=a*c;n[0]=l*d,n[4]=-h,n[8]=c*d,n[1]=f*h+x,n[5]=o*d,n[9]=p*h-g,n[2]=g*h-p,n[6]=a*d,n[10]=x*h+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vS,e,xS)}lookAt(e,n,i){const r=this.elements;return vn.subVectors(e,n),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Vi.crossVectors(i,vn),Vi.lengthSq()===0&&(Math.abs(i.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Vi.crossVectors(i,vn)),Vi.normalize(),Pa.crossVectors(vn,Vi),r[0]=Vi.x,r[4]=Pa.x,r[8]=vn.x,r[1]=Vi.y,r[5]=Pa.y,r[9]=vn.y,r[2]=Vi.z,r[6]=Pa.z,r[10]=vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],d=i[1],h=i[5],f=i[9],p=i[13],g=i[2],x=i[6],v=i[10],u=i[14],m=i[3],_=i[7],y=i[11],b=i[15],T=r[0],A=r[4],C=r[8],E=r[12],S=r[1],P=r[5],H=r[9],O=r[13],j=r[2],Z=r[6],W=r[10],$=r[14],L=r[3],Y=r[7],ee=r[11],le=r[15];return s[0]=o*T+a*S+l*j+c*L,s[4]=o*A+a*P+l*Z+c*Y,s[8]=o*C+a*H+l*W+c*ee,s[12]=o*E+a*O+l*$+c*le,s[1]=d*T+h*S+f*j+p*L,s[5]=d*A+h*P+f*Z+p*Y,s[9]=d*C+h*H+f*W+p*ee,s[13]=d*E+h*O+f*$+p*le,s[2]=g*T+x*S+v*j+u*L,s[6]=g*A+x*P+v*Z+u*Y,s[10]=g*C+x*H+v*W+u*ee,s[14]=g*E+x*O+v*$+u*le,s[3]=m*T+_*S+y*j+b*L,s[7]=m*A+_*P+y*Z+b*Y,s[11]=m*C+_*H+y*W+b*ee,s[15]=m*E+_*O+y*$+b*le,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],d=e[2],h=e[6],f=e[10],p=e[14],g=e[3],x=e[7],v=e[11],u=e[15];return g*(+s*l*h-r*c*h-s*a*f+i*c*f+r*a*p-i*l*p)+x*(+n*l*p-n*c*f+s*o*f-r*o*p+r*c*d-s*l*d)+v*(+n*c*h-n*a*p-s*o*h+i*o*p+s*a*d-i*c*d)+u*(-r*a*d-n*l*h+n*a*f+r*o*h-i*o*f+i*l*d)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],h=e[9],f=e[10],p=e[11],g=e[12],x=e[13],v=e[14],u=e[15],m=h*v*c-x*f*c+x*l*p-a*v*p-h*l*u+a*f*u,_=g*f*c-d*v*c-g*l*p+o*v*p+d*l*u-o*f*u,y=d*x*c-g*h*c+g*a*p-o*x*p-d*a*u+o*h*u,b=g*h*l-d*x*l-g*a*f+o*x*f+d*a*v-o*h*v,T=n*m+i*_+r*y+s*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return e[0]=m*A,e[1]=(x*f*s-h*v*s-x*r*p+i*v*p+h*r*u-i*f*u)*A,e[2]=(a*v*s-x*l*s+x*r*c-i*v*c-a*r*u+i*l*u)*A,e[3]=(h*l*s-a*f*s-h*r*c+i*f*c+a*r*p-i*l*p)*A,e[4]=_*A,e[5]=(d*v*s-g*f*s+g*r*p-n*v*p-d*r*u+n*f*u)*A,e[6]=(g*l*s-o*v*s-g*r*c+n*v*c+o*r*u-n*l*u)*A,e[7]=(o*f*s-d*l*s+d*r*c-n*f*c-o*r*p+n*l*p)*A,e[8]=y*A,e[9]=(g*h*s-d*x*s-g*i*p+n*x*p+d*i*u-n*h*u)*A,e[10]=(o*x*s-g*a*s+g*i*c-n*x*c-o*i*u+n*a*u)*A,e[11]=(d*a*s-o*h*s-d*i*c+n*h*c+o*i*p-n*a*p)*A,e[12]=b*A,e[13]=(d*x*r-g*h*r+g*i*f-n*x*f-d*i*v+n*h*v)*A,e[14]=(g*a*r-o*x*r-g*i*l+n*x*l+o*i*v-n*a*v)*A,e[15]=(o*h*r-d*a*r+d*i*l-n*h*l-o*i*f+n*a*f)*A,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,d=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,d*a+i,d*l-r*o,0,c*l-r*a,d*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,c=s+s,d=o+o,h=a+a,f=s*c,p=s*d,g=s*h,x=o*d,v=o*h,u=a*h,m=l*c,_=l*d,y=l*h,b=i.x,T=i.y,A=i.z;return r[0]=(1-(x+u))*b,r[1]=(p+y)*b,r[2]=(g-_)*b,r[3]=0,r[4]=(p-y)*T,r[5]=(1-(f+u))*T,r[6]=(v+m)*T,r[7]=0,r[8]=(g+_)*A,r[9]=(v-m)*A,r[10]=(1-(f+x))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;let s=Kr.set(r[0],r[1],r[2]).length();const o=Kr.set(r[4],r[5],r[6]).length(),a=Kr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Gn.copy(this);const c=1/s,d=1/o,h=1/a;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=d,Gn.elements[5]*=d,Gn.elements[6]*=d,Gn.elements[8]*=h,Gn.elements[9]*=h,Gn.elements[10]*=h,n.setFromRotationMatrix(Gn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,n,i,r,s,o,a=Ci){const l=this.elements,c=2*s/(n-e),d=2*s/(i-r),h=(n+e)/(n-e),f=(i+r)/(i-r);let p,g;if(a===Ci)p=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===kl)p=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=Ci){const l=this.elements,c=1/(n-e),d=1/(i-r),h=1/(o-s),f=(n+e)*c,p=(i+r)*d;let g,x;if(a===Ci)g=(o+s)*h,x=-2*h;else if(a===kl)g=s*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}}const Kr=new k,Gn=new yt,vS=new k(0,0,0),xS=new k(1,1,1),Vi=new k,Pa=new k,vn=new k,Xp=new yt,jp=new ta;class di{constructor(e=0,n=0,i=0,r=di.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],d=r[9],h=r[2],f=r[6],p=r[10];switch(n){case"XYZ":this._y=Math.asin(ln(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ln(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(ln(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ln(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ln(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ln(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Xp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xp,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return jp.setFromEuler(this),this.setFromQuaternion(jp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}di.DEFAULT_ORDER="XYZ";class g_{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let yS=0;const Yp=new k,Qr=new ta,_i=new yt,La=new k,co=new k,SS=new k,MS=new ta,Zp=new k(1,0,0),qp=new k(0,1,0),$p=new k(0,0,1),Kp={type:"added"},ES={type:"removed"},Jr={type:"childadded",child:null},qc={type:"childremoved",child:null};class Bt extends js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yS++}),this.uuid=ea(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Bt.DEFAULT_UP.clone();const e=new k,n=new di,i=new ta,r=new k(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new yt},normalMatrix:{value:new Oe}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=Bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new g_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Qr.setFromAxisAngle(e,n),this.quaternion.multiply(Qr),this}rotateOnWorldAxis(e,n){return Qr.setFromAxisAngle(e,n),this.quaternion.premultiply(Qr),this}rotateX(e){return this.rotateOnAxis(Zp,e)}rotateY(e){return this.rotateOnAxis(qp,e)}rotateZ(e){return this.rotateOnAxis($p,e)}translateOnAxis(e,n){return Yp.copy(e).applyQuaternion(this.quaternion),this.position.add(Yp.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Zp,e)}translateY(e){return this.translateOnAxis(qp,e)}translateZ(e){return this.translateOnAxis($p,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?La.copy(e):La.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),co.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(co,La,this.up):_i.lookAt(La,co,this.up),this.quaternion.setFromRotationMatrix(_i),r&&(_i.extractRotation(r.matrixWorld),Qr.setFromRotationMatrix(_i),this.quaternion.premultiply(Qr.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kp),Jr.child=e,this.dispatchEvent(Jr),Jr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(ES),qc.child=e,this.dispatchEvent(qc),qc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kp),Jr.child=e,this.dispatchEvent(Jr),Jr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(co,e,SS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(co,MS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(n){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),d=o(e.images),h=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const c in a){const d=a[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Bt.DEFAULT_UP=new k(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Wn=new k,vi=new k,$c=new k,xi=new k,es=new k,ts=new k,Qp=new k,Kc=new k,Qc=new k,Jc=new k,eu=new lt,tu=new lt,nu=new lt;class Zn{constructor(e=new k,n=new k,i=new k){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),Wn.subVectors(e,n),r.cross(Wn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){Wn.subVectors(r,n),vi.subVectors(i,n),$c.subVectors(e,n);const o=Wn.dot(Wn),a=Wn.dot(vi),l=Wn.dot($c),c=vi.dot(vi),d=vi.dot($c),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;const f=1/h,p=(c*l-a*d)*f,g=(o*d-a*l)*f;return s.set(1-p-g,g,p)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(e,n,i,r,s,o,a,l){return this.getBarycoord(e,n,i,r,xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,xi.x),l.addScaledVector(o,xi.y),l.addScaledVector(a,xi.z),l)}static getInterpolatedAttribute(e,n,i,r,s,o){return eu.setScalar(0),tu.setScalar(0),nu.setScalar(0),eu.fromBufferAttribute(e,n),tu.fromBufferAttribute(e,i),nu.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(eu,s.x),o.addScaledVector(tu,s.y),o.addScaledVector(nu,s.z),o}static isFrontFacing(e,n,i,r){return Wn.subVectors(i,n),vi.subVectors(e,n),Wn.cross(vi).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Wn.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Zn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Zn.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return Zn.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return Zn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Zn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let o,a;es.subVectors(r,i),ts.subVectors(s,i),Kc.subVectors(e,i);const l=es.dot(Kc),c=ts.dot(Kc);if(l<=0&&c<=0)return n.copy(i);Qc.subVectors(e,r);const d=es.dot(Qc),h=ts.dot(Qc);if(d>=0&&h<=d)return n.copy(r);const f=l*h-d*c;if(f<=0&&l>=0&&d<=0)return o=l/(l-d),n.copy(i).addScaledVector(es,o);Jc.subVectors(e,s);const p=es.dot(Jc),g=ts.dot(Jc);if(g>=0&&p<=g)return n.copy(s);const x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),n.copy(i).addScaledVector(ts,a);const v=d*g-p*h;if(v<=0&&h-d>=0&&p-g>=0)return Qp.subVectors(s,r),a=(h-d)/(h-d+(p-g)),n.copy(r).addScaledVector(Qp,a);const u=1/(v+x+f);return o=x*u,a=f*u,n.copy(i).addScaledVector(es,o).addScaledVector(ts,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const __={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},Da={h:0,s:0,l:0};function iu(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class We{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.toWorkingColorSpace(this,n),this}setRGB(e,n,i,r=Qe.workingColorSpace){return this.r=e,this.g=n,this.b=i,Qe.toWorkingColorSpace(this,r),this}setHSL(e,n,i,r=Qe.workingColorSpace){if(e=aS(e,1),n=ln(n,0,1),i=ln(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=iu(o,s,e+1/3),this.g=iu(o,s,e),this.b=iu(o,s,e-1/3)}return Qe.toWorkingColorSpace(this,r),this}setStyle(e,n=Pn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Pn){const i=__[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bi(e.r),this.g=bi(e.g),this.b=bi(e.b),this}copyLinearToSRGB(e){return this.r=Cs(e.r),this.g=Cs(e.g),this.b=Cs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pn){return Qe.fromWorkingColorSpace(Zt.copy(this),e),Math.round(ln(Zt.r*255,0,255))*65536+Math.round(ln(Zt.g*255,0,255))*256+Math.round(ln(Zt.b*255,0,255))}getHexString(e=Pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Qe.workingColorSpace){Qe.fromWorkingColorSpace(Zt.copy(this),n);const i=Zt.r,r=Zt.g,s=Zt.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const d=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=d<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,n=Qe.workingColorSpace){return Qe.fromWorkingColorSpace(Zt.copy(this),n),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=Pn){Qe.fromWorkingColorSpace(Zt.copy(this),e);const n=Zt.r,i=Zt.g,r=Zt.b;return e!==Pn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(Gi),this.setHSL(Gi.h+e,Gi.s+n,Gi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Gi),e.getHSL(Da);const i=Bc(Gi.h,Da.h,n),r=Bc(Gi.s,Da.s,n),s=Bc(Gi.l,Da.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Zt=new We;We.NAMES=__;let wS=0;class Ys extends js{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wS++}),this.uuid=ea(),this.name="",this.blending=Ts,this.side=ur,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=md,this.blendDst=gd,this.blendEquation=Ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=Fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Np,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jr,this.stencilZFail=jr,this.stencilZPass=jr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ts&&(i.blending=this.blending),this.side!==ur&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==md&&(i.blendSrc=this.blendSrc),this.blendDst!==gd&&(i.blendDst=this.blendDst),this.blendEquation!==Ar&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Fs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Np&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==jr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==jr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==jr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(n){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ui extends Ys{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=Qg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const bt=new k,Ia=new Ze;class Jn{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Fp,this.updateRanges=[],this.gpuType=Ai,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Ia.fromBufferAttribute(this,n),Ia.applyMatrix3(e),this.setXY(n,Ia.x,Ia.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)bt.fromBufferAttribute(this,n),bt.applyMatrix3(e),this.setXYZ(n,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)bt.fromBufferAttribute(this,n),bt.applyMatrix4(e),this.setXYZ(n,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)bt.fromBufferAttribute(this,n),bt.applyNormalMatrix(e),this.setXYZ(n,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)bt.fromBufferAttribute(this,n),bt.transformDirection(e),this.setXYZ(n,bt.x,bt.y,bt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=oo(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=on(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=oo(n,this.array)),n}setX(e,n){return this.normalized&&(n=on(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=oo(n,this.array)),n}setY(e,n){return this.normalized&&(n=on(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=oo(n,this.array)),n}setZ(e,n){return this.normalized&&(n=on(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=oo(n,this.array)),n}setW(e,n){return this.normalized&&(n=on(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=on(n,this.array),i=on(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=on(n,this.array),i=on(i,this.array),r=on(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=on(n,this.array),i=on(i,this.array),r=on(r,this.array),s=on(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Fp&&(e.usage=this.usage),e}}class v_ extends Jn{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class x_ extends Jn{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class mn extends Jn{constructor(e,n,i){super(new Float32Array(e),n,i)}}let TS=0;const bn=new yt,ru=new Bt,ns=new k,xn=new na,uo=new na,Nt=new k;class On extends js{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:TS++}),this.uuid=ea(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(f_(e)?x_:v_)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Oe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return bn.makeRotationFromQuaternion(e),this.applyMatrix4(bn),this}rotateX(e){return bn.makeRotationX(e),this.applyMatrix4(bn),this}rotateY(e){return bn.makeRotationY(e),this.applyMatrix4(bn),this}rotateZ(e){return bn.makeRotationZ(e),this.applyMatrix4(bn),this}translate(e,n,i){return bn.makeTranslation(e,n,i),this.applyMatrix4(bn),this}scale(e,n,i){return bn.makeScale(e,n,i),this.applyMatrix4(bn),this}lookAt(e){return ru.lookAt(e),ru.updateMatrix(),this.applyMatrix4(ru.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ns).negate(),this.translate(ns.x,ns.y,ns.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new mn(i,3))}else{for(let i=0,r=n.count;i<r;i++){const s=e[i];n.setXYZ(i,s.x,s.y,s.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new na);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];xn.setFromBufferAttribute(s),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sc);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){const i=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){const a=n[s];uo.setFromBufferAttribute(a),this.morphTargetsRelative?(Nt.addVectors(xn.min,uo.min),xn.expandByPoint(Nt),Nt.addVectors(xn.max,uo.max),xn.expandByPoint(Nt)):(xn.expandByPoint(uo.min),xn.expandByPoint(uo.max))}xn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Nt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Nt));if(n)for(let s=0,o=n.length;s<o;s++){const a=n[s],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)Nt.fromBufferAttribute(a,c),l&&(ns.fromBufferAttribute(e,c),Nt.add(ns)),r=Math.max(r,i.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new k,l[C]=new k;const c=new k,d=new k,h=new k,f=new Ze,p=new Ze,g=new Ze,x=new k,v=new k;function u(C,E,S){c.fromBufferAttribute(i,C),d.fromBufferAttribute(i,E),h.fromBufferAttribute(i,S),f.fromBufferAttribute(s,C),p.fromBufferAttribute(s,E),g.fromBufferAttribute(s,S),d.sub(c),h.sub(c),p.sub(f),g.sub(f);const P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(x.copy(d).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(P),v.copy(h).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(P),a[C].add(x),a[E].add(x),a[S].add(x),l[C].add(v),l[E].add(v),l[S].add(v))}let m=this.groups;m.length===0&&(m=[{start:0,count:e.count}]);for(let C=0,E=m.length;C<E;++C){const S=m[C],P=S.start,H=S.count;for(let O=P,j=P+H;O<j;O+=3)u(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const _=new k,y=new k,b=new k,T=new k;function A(C){b.fromBufferAttribute(r,C),T.copy(b);const E=a[C];_.copy(E),_.sub(b.multiplyScalar(b.dot(E))).normalize(),y.crossVectors(T,E);const P=y.dot(l[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,P)}for(let C=0,E=m.length;C<E;++C){const S=m[C],P=S.start,H=S.count;for(let O=P,j=P+H;O<j;O+=3)A(e.getX(O+0)),A(e.getX(O+1)),A(e.getX(O+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Jn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const r=new k,s=new k,o=new k,a=new k,l=new k,c=new k,d=new k,h=new k;if(e)for(let f=0,p=e.count;f<p;f+=3){const g=e.getX(f+0),x=e.getX(f+1),v=e.getX(f+2);r.fromBufferAttribute(n,g),s.fromBufferAttribute(n,x),o.fromBufferAttribute(n,v),d.subVectors(o,s),h.subVectors(r,s),d.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,v),a.add(d),l.add(d),c.add(d),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let f=0,p=n.count;f<p;f+=3)r.fromBufferAttribute(n,f+0),s.fromBufferAttribute(n,f+1),o.fromBufferAttribute(n,f+2),d.subVectors(o,s),h.subVectors(r,s),d.cross(h),i.setXYZ(f+0,d.x,d.y,d.z),i.setXYZ(f+1,d.x,d.y,d.z),i.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Nt.fromBufferAttribute(e,n),Nt.normalize(),e.setXYZ(n,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(a,l){const c=a.array,d=a.itemSize,h=a.normalized,f=new c.constructor(l.length*d);let p=0,g=0;for(let x=0,v=l.length;x<v;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*d;for(let u=0;u<d;u++)f[g++]=c[p++]}return new Jn(f,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new On,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);n.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let d=0,h=c.length;d<h;d++){const f=c[d],p=e(f,i);l.push(p)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,f=c.length;h<f;h++){const p=c[h];d.push(p.toJSON(e.data))}d.length>0&&(r[l]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(n));const r=e.attributes;for(const c in r){const d=r[c];this.setAttribute(c,d.clone(n))}const s=e.morphAttributes;for(const c in s){const d=[],h=s[c];for(let f=0,p=h.length;f<p;f++)d.push(h[f].clone(n));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,d=o.length;c<d;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Jp=new yt,vr=new m_,Ua=new sc,em=new k,Na=new k,Fa=new k,ka=new k,su=new k,Oa=new k,tm=new k,za=new k;class ye extends Bt{constructor(e=new On,n=new ui){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Oa.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const d=a[l],h=s[l];d!==0&&(su.fromBufferAttribute(h,e),o?Oa.addScaledVector(su,d):Oa.addScaledVector(su.sub(n),d))}n.add(Oa)}return n}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ua.copy(i.boundingSphere),Ua.applyMatrix4(s),vr.copy(e.ray).recast(e.near),!(Ua.containsPoint(vr.origin)===!1&&(vr.intersectSphere(Ua,em)===null||vr.origin.distanceToSquared(em)>(e.far-e.near)**2))&&(Jp.copy(s).invert(),vr.copy(e.ray).applyMatrix4(Jp),!(i.boundingBox!==null&&vr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,vr)))}_computeIntersections(e,n,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,d=s.attributes.uv1,h=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){const v=f[g],u=o[v.materialIndex],m=Math.max(v.start,p.start),_=Math.min(a.count,Math.min(v.start+v.count,p.start+p.count));for(let y=m,b=_;y<b;y+=3){const T=a.getX(y),A=a.getX(y+1),C=a.getX(y+2);r=Ba(this,u,e,i,c,d,h,T,A,C),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=v.materialIndex,n.push(r))}}else{const g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let v=g,u=x;v<u;v+=3){const m=a.getX(v),_=a.getX(v+1),y=a.getX(v+2);r=Ba(this,o,e,i,c,d,h,m,_,y),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){const v=f[g],u=o[v.materialIndex],m=Math.max(v.start,p.start),_=Math.min(l.count,Math.min(v.start+v.count,p.start+p.count));for(let y=m,b=_;y<b;y+=3){const T=y,A=y+1,C=y+2;r=Ba(this,u,e,i,c,d,h,T,A,C),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=v.materialIndex,n.push(r))}}else{const g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let v=g,u=x;v<u;v+=3){const m=v,_=v+1,y=v+2;r=Ba(this,o,e,i,c,d,h,m,_,y),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}}}}function AS(t,e,n,i,r,s,o,a){let l;if(e.side===hn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===ur,a),l===null)return null;za.copy(a),za.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(za);return c<n.near||c>n.far?null:{distance:c,point:za.clone(),object:t}}function Ba(t,e,n,i,r,s,o,a,l,c){t.getVertexPosition(a,Na),t.getVertexPosition(l,Fa),t.getVertexPosition(c,ka);const d=AS(t,e,n,i,Na,Fa,ka,tm);if(d){const h=new k;Zn.getBarycoord(tm,Na,Fa,ka,h),r&&(d.uv=Zn.getInterpolatedAttribute(r,a,l,c,h,new Ze)),s&&(d.uv1=Zn.getInterpolatedAttribute(s,a,l,c,h,new Ze)),o&&(d.normal=Zn.getInterpolatedAttribute(o,a,l,c,h,new k),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new k,materialIndex:0};Zn.getNormal(Na,Fa,ka,f.normal),d.face=f,d.barycoord=h}return d}class Ce extends On{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],d=[],h=[];let f=0,p=0;g("z","y","x",-1,-1,i,n,e,o,s,0),g("z","y","x",1,-1,i,n,-e,o,s,1),g("x","z","y",1,1,e,i,n,r,o,2),g("x","z","y",1,-1,e,i,-n,r,o,3),g("x","y","z",1,-1,e,n,i,r,s,4),g("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new mn(c,3)),this.setAttribute("normal",new mn(d,3)),this.setAttribute("uv",new mn(h,2));function g(x,v,u,m,_,y,b,T,A,C,E){const S=y/A,P=b/C,H=y/2,O=b/2,j=T/2,Z=A+1,W=C+1;let $=0,L=0;const Y=new k;for(let ee=0;ee<W;ee++){const le=ee*P-O;for(let we=0;we<Z;we++){const et=we*S-H;Y[x]=et*m,Y[v]=le*_,Y[u]=j,c.push(Y.x,Y.y,Y.z),Y[x]=0,Y[v]=0,Y[u]=T>0?1:-1,d.push(Y.x,Y.y,Y.z),h.push(we/A),h.push(1-ee/C),$+=1}}for(let ee=0;ee<C;ee++)for(let le=0;le<A;le++){const we=f+le+Z*ee,et=f+le+Z*(ee+1),X=f+(le+1)+Z*(ee+1),re=f+(le+1)+Z*ee;l.push(we,et,re),l.push(et,X,re),L+=6}a.addGroup(p,L,E),p+=L,f+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ce(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Hs(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function Jt(t){const e={};for(let n=0;n<t.length;n++){const i=Hs(t[n]);for(const r in i)e[r]=i[r]}return e}function CS(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function y_(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}const RS={clone:Hs,merge:Jt};var bS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,PS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class dr extends Ys{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bS,this.fragmentShader=PS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hs(e.uniforms),this.uniformsGroups=CS(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class S_ extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=Ci}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Wi=new k,nm=new Ze,im=new Ze;class Sn extends S_{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=ef*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(zc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ef*2*Math.atan(Math.tan(zc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z)}getViewSize(e,n){return this.getViewBounds(e,nm,im),n.subVectors(im,nm)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(zc*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const is=-90,rs=1;class LS extends Bt{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Sn(is,rs,e,n);r.layers=this.layers,this.add(r);const s=new Sn(is,rs,e,n);s.layers=this.layers,this.add(s);const o=new Sn(is,rs,e,n);o.layers=this.layers,this.add(o);const a=new Sn(is,rs,e,n);a.layers=this.layers,this.add(a);const l=new Sn(is,rs,e,n);l.layers=this.layers,this.add(l);const c=new Sn(is,rs,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(const c of n)this.remove(c);if(e===Ci)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===kl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,d]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(n,s),e.setRenderTarget(i,1,r),e.render(n,o),e.setRenderTarget(i,2,r),e.render(n,a),e.setRenderTarget(i,3,r),e.render(n,l),e.setRenderTarget(i,4,r),e.render(n,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(n,d),e.setRenderTarget(h,f,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class M_ extends pn{constructor(e,n,i,r,s,o,a,l,c,d){e=e!==void 0?e:[],n=n!==void 0?n:ks,super(e,n,i,r,s,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class DS extends Hr{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new M_(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:ai}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ce(5,5,5),s=new dr({name:"CubemapFromEquirect",uniforms:Hs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hn,blending:or});s.uniforms.tEquirect.value=n;const o=new ye(r,s),a=n.minFilter;return n.minFilter===Dr&&(n.minFilter=ai),new LS(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n,i,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}}const ou=new k,IS=new k,US=new Oe;class wr{constructor(e=new k(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=ou.subVectors(i,n).cross(IS.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const i=e.delta(ou),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||US.getNormalMatrix(e),r=this.coplanarPoint(ou).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const xr=new sc,Ha=new k;class sh{constructor(e=new wr,n=new wr,i=new wr,r=new wr,s=new wr,o=new wr){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Ci){const i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],d=r[5],h=r[6],f=r[7],p=r[8],g=r[9],x=r[10],v=r[11],u=r[12],m=r[13],_=r[14],y=r[15];if(i[0].setComponents(l-s,f-c,v-p,y-u).normalize(),i[1].setComponents(l+s,f+c,v+p,y+u).normalize(),i[2].setComponents(l+o,f+d,v+g,y+m).normalize(),i[3].setComponents(l-o,f-d,v-g,y-m).normalize(),i[4].setComponents(l-a,f-h,v-x,y-_).normalize(),n===Ci)i[5].setComponents(l+a,f+h,v+x,y+_).normalize();else if(n===kl)i[5].setComponents(a,h,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),xr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xr)}intersectsSprite(e){return xr.center.set(0,0,0),xr.radius=.7071067811865476,xr.applyMatrix4(e.matrixWorld),this.intersectsSphere(xr)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Ha.x=r.normal.x>0?e.max.x:e.min.x,Ha.y=r.normal.y>0?e.max.y:e.min.y,Ha.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ha)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function E_(){let t=null,e=!1,n=null,i=null;function r(s,o){n(s,o),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function NS(t){const e=new WeakMap;function n(a,l){const c=a.array,d=a.usage,h=c.byteLength,f=t.createBuffer();t.bindBuffer(l,f),t.bufferData(l,c,d),a.onUploadCallback();let p;if(c instanceof Float32Array)p=t.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=t.SHORT;else if(c instanceof Uint32Array)p=t.UNSIGNED_INT;else if(c instanceof Int32Array)p=t.INT;else if(c instanceof Int8Array)p=t.BYTE;else if(c instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const d=l.array,h=l.updateRanges;if(t.bindBuffer(c,a),h.length===0)t.bufferSubData(c,0,d);else{h.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<h.length;p++){const g=h[f],x=h[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let p=0,g=h.length;p<g;p++){const x=h[p];t.bufferSubData(c,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(t.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}class oc extends On{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,o=n/2,a=Math.floor(i),l=Math.floor(r),c=a+1,d=l+1,h=e/a,f=n/l,p=[],g=[],x=[],v=[];for(let u=0;u<d;u++){const m=u*f-o;for(let _=0;_<c;_++){const y=_*h-s;g.push(y,-m,0),x.push(0,0,1),v.push(_/a),v.push(1-u/l)}}for(let u=0;u<l;u++)for(let m=0;m<a;m++){const _=m+c*u,y=m+c*(u+1),b=m+1+c*(u+1),T=m+1+c*u;p.push(_,y,T),p.push(y,b,T)}this.setIndex(p),this.setAttribute("position",new mn(g,3)),this.setAttribute("normal",new mn(x,3)),this.setAttribute("uv",new mn(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oc(e.width,e.height,e.widthSegments,e.heightSegments)}}var FS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kS=`#ifdef USE_ALPHAHASH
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
#endif`,OS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,BS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,HS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,VS=`#ifdef USE_AOMAP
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
#endif`,GS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,WS=`#ifdef USE_BATCHING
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
#endif`,XS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,YS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ZS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qS=`#ifdef USE_IRIDESCENCE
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
#endif`,$S=`#ifdef USE_BUMPMAP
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
#endif`,KS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,QS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,JS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,e1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,t1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,n1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,i1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,r1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,s1=`#define PI 3.141592653589793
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
} // validated`,o1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,a1=`vec3 transformedNormal = objectNormal;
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
#endif`,l1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,c1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,u1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,d1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,f1="gl_FragColor = linearToOutputTexel( gl_FragColor );",h1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,p1=`#ifdef USE_ENVMAP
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
#endif`,m1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,g1=`#ifdef USE_ENVMAP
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
#endif`,_1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,v1=`#ifdef USE_ENVMAP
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
#endif`,x1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,y1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,S1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,M1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,E1=`#ifdef USE_GRADIENTMAP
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
}`,w1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,T1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,A1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,C1=`uniform bool receiveShadow;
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
#endif`,R1=`#ifdef USE_ENVMAP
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
#endif`,b1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,P1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,L1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,D1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,I1=`PhysicalMaterial material;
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
#endif`,U1=`struct PhysicalMaterial {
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
}`,N1=`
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
#endif`,F1=`#if defined( RE_IndirectDiffuse )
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
#endif`,k1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,O1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,z1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,V1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,G1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,W1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,X1=`#if defined( USE_POINTS_UV )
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
#endif`,j1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Y1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Z1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,q1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K1=`#ifdef USE_MORPHTARGETS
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
#endif`,Q1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,eM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rM=`#ifdef USE_NORMALMAP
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
#endif`,sM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,oM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,aM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,uM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_M=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yM=`float getShadowMask() {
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
}`,SM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,MM=`#ifdef USE_SKINNING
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
#endif`,EM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wM=`#ifdef USE_SKINNING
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
#endif`,TM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,AM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,CM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,RM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bM=`#ifdef USE_TRANSMISSION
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
#endif`,PM=`#ifdef USE_TRANSMISSION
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
#endif`,LM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,DM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,IM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,UM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const NM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,FM=`uniform sampler2D t2D;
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
}`,kM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,OM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,zM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,BM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,HM=`#include <common>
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
}`,VM=`#if DEPTH_PACKING == 3200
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
}`,GM=`#define DISTANCE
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
}`,WM=`#define DISTANCE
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
}`,XM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,YM=`uniform float scale;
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
}`,ZM=`uniform vec3 diffuse;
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
}`,qM=`#include <common>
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
}`,$M=`uniform vec3 diffuse;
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
}`,KM=`#define LAMBERT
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
}`,QM=`#define LAMBERT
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
}`,JM=`#define MATCAP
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
}`,eE=`#define MATCAP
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
}`,tE=`#define NORMAL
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
}`,nE=`#define NORMAL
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
}`,iE=`#define PHONG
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
}`,rE=`#define PHONG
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
}`,sE=`#define STANDARD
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
}`,oE=`#define STANDARD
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
}`,aE=`#define TOON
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
}`,lE=`#define TOON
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
}`,cE=`uniform float size;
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
}`,uE=`uniform vec3 diffuse;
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
}`,dE=`#include <common>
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
}`,fE=`uniform vec3 color;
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
}`,hE=`uniform float rotation;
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
}`,pE=`uniform vec3 diffuse;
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
}`,Be={alphahash_fragment:FS,alphahash_pars_fragment:kS,alphamap_fragment:OS,alphamap_pars_fragment:zS,alphatest_fragment:BS,alphatest_pars_fragment:HS,aomap_fragment:VS,aomap_pars_fragment:GS,batching_pars_vertex:WS,batching_vertex:XS,begin_vertex:jS,beginnormal_vertex:YS,bsdfs:ZS,iridescence_fragment:qS,bumpmap_pars_fragment:$S,clipping_planes_fragment:KS,clipping_planes_pars_fragment:QS,clipping_planes_pars_vertex:JS,clipping_planes_vertex:e1,color_fragment:t1,color_pars_fragment:n1,color_pars_vertex:i1,color_vertex:r1,common:s1,cube_uv_reflection_fragment:o1,defaultnormal_vertex:a1,displacementmap_pars_vertex:l1,displacementmap_vertex:c1,emissivemap_fragment:u1,emissivemap_pars_fragment:d1,colorspace_fragment:f1,colorspace_pars_fragment:h1,envmap_fragment:p1,envmap_common_pars_fragment:m1,envmap_pars_fragment:g1,envmap_pars_vertex:_1,envmap_physical_pars_fragment:R1,envmap_vertex:v1,fog_vertex:x1,fog_pars_vertex:y1,fog_fragment:S1,fog_pars_fragment:M1,gradientmap_pars_fragment:E1,lightmap_pars_fragment:w1,lights_lambert_fragment:T1,lights_lambert_pars_fragment:A1,lights_pars_begin:C1,lights_toon_fragment:b1,lights_toon_pars_fragment:P1,lights_phong_fragment:L1,lights_phong_pars_fragment:D1,lights_physical_fragment:I1,lights_physical_pars_fragment:U1,lights_fragment_begin:N1,lights_fragment_maps:F1,lights_fragment_end:k1,logdepthbuf_fragment:O1,logdepthbuf_pars_fragment:z1,logdepthbuf_pars_vertex:B1,logdepthbuf_vertex:H1,map_fragment:V1,map_pars_fragment:G1,map_particle_fragment:W1,map_particle_pars_fragment:X1,metalnessmap_fragment:j1,metalnessmap_pars_fragment:Y1,morphinstance_vertex:Z1,morphcolor_vertex:q1,morphnormal_vertex:$1,morphtarget_pars_vertex:K1,morphtarget_vertex:Q1,normal_fragment_begin:J1,normal_fragment_maps:eM,normal_pars_fragment:tM,normal_pars_vertex:nM,normal_vertex:iM,normalmap_pars_fragment:rM,clearcoat_normal_fragment_begin:sM,clearcoat_normal_fragment_maps:oM,clearcoat_pars_fragment:aM,iridescence_pars_fragment:lM,opaque_fragment:cM,packing:uM,premultiplied_alpha_fragment:dM,project_vertex:fM,dithering_fragment:hM,dithering_pars_fragment:pM,roughnessmap_fragment:mM,roughnessmap_pars_fragment:gM,shadowmap_pars_fragment:_M,shadowmap_pars_vertex:vM,shadowmap_vertex:xM,shadowmask_pars_fragment:yM,skinbase_vertex:SM,skinning_pars_vertex:MM,skinning_vertex:EM,skinnormal_vertex:wM,specularmap_fragment:TM,specularmap_pars_fragment:AM,tonemapping_fragment:CM,tonemapping_pars_fragment:RM,transmission_fragment:bM,transmission_pars_fragment:PM,uv_pars_fragment:LM,uv_pars_vertex:DM,uv_vertex:IM,worldpos_vertex:UM,background_vert:NM,background_frag:FM,backgroundCube_vert:kM,backgroundCube_frag:OM,cube_vert:zM,cube_frag:BM,depth_vert:HM,depth_frag:VM,distanceRGBA_vert:GM,distanceRGBA_frag:WM,equirect_vert:XM,equirect_frag:jM,linedashed_vert:YM,linedashed_frag:ZM,meshbasic_vert:qM,meshbasic_frag:$M,meshlambert_vert:KM,meshlambert_frag:QM,meshmatcap_vert:JM,meshmatcap_frag:eE,meshnormal_vert:tE,meshnormal_frag:nE,meshphong_vert:iE,meshphong_frag:rE,meshphysical_vert:sE,meshphysical_frag:oE,meshtoon_vert:aE,meshtoon_frag:lE,points_vert:cE,points_frag:uE,shadow_vert:dE,shadow_frag:fE,sprite_vert:hE,sprite_frag:pE},ce={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},ri={basic:{uniforms:Jt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:Jt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new We(0)}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:Jt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:Jt([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:Jt([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new We(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:Jt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:Jt([ce.points,ce.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:Jt([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:Jt([ce.common,ce.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:Jt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:Jt([ce.sprite,ce.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distanceRGBA:{uniforms:Jt([ce.common,ce.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distanceRGBA_vert,fragmentShader:Be.distanceRGBA_frag},shadow:{uniforms:Jt([ce.lights,ce.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};ri.physical={uniforms:Jt([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};const Va={r:0,b:0,g:0},yr=new di,mE=new yt;function gE(t,e,n,i,r,s,o){const a=new We(0);let l=s===!0?0:1,c,d,h=null,f=0,p=null;function g(m){let _=m.isScene===!0?m.background:null;return _&&_.isTexture&&(_=(m.backgroundBlurriness>0?n:e).get(_)),_}function x(m){let _=!1;const y=g(m);y===null?u(a,l):y&&y.isColor&&(u(y,1),_=!0);const b=t.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(t.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function v(m,_){const y=g(_);y&&(y.isCubeTexture||y.mapping===ic)?(d===void 0&&(d=new ye(new Ce(1,1,1),new dr({name:"BackgroundCubeMaterial",uniforms:Hs(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(b,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),yr.copy(_.backgroundRotation),yr.x*=-1,yr.y*=-1,yr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(yr.y*=-1,yr.z*=-1),d.material.uniforms.envMap.value=y,d.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(mE.makeRotationFromEuler(yr)),d.material.toneMapped=Qe.getTransfer(y.colorSpace)!==at,(h!==y||f!==y.version||p!==t.toneMapping)&&(d.material.needsUpdate=!0,h=y,f=y.version,p=t.toneMapping),d.layers.enableAll(),m.unshift(d,d.geometry,d.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new ye(new oc(2,2),new dr({name:"BackgroundMaterial",uniforms:Hs(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:ur,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Qe.getTransfer(y.colorSpace)!==at,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||p!==t.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,p=t.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function u(m,_){m.getRGB(Va,y_(t)),i.buffers.color.setClear(Va.r,Va.g,Va.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(m,_=1){a.set(m),l=_,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,u(a,l)},render:x,addToRenderList:v}}function _E(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,o=!1;function a(S,P,H,O,j){let Z=!1;const W=h(O,H,P);s!==W&&(s=W,c(s.object)),Z=p(S,O,H,j),Z&&g(S,O,H,j),j!==null&&e.update(j,t.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,y(S,P,H,O),j!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function l(){return t.createVertexArray()}function c(S){return t.bindVertexArray(S)}function d(S){return t.deleteVertexArray(S)}function h(S,P,H){const O=H.wireframe===!0;let j=i[S.id];j===void 0&&(j={},i[S.id]=j);let Z=j[P.id];Z===void 0&&(Z={},j[P.id]=Z);let W=Z[O];return W===void 0&&(W=f(l()),Z[O]=W),W}function f(S){const P=[],H=[],O=[];for(let j=0;j<n;j++)P[j]=0,H[j]=0,O[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:H,attributeDivisors:O,object:S,attributes:{},index:null}}function p(S,P,H,O){const j=s.attributes,Z=P.attributes;let W=0;const $=H.getAttributes();for(const L in $)if($[L].location>=0){const ee=j[L];let le=Z[L];if(le===void 0&&(L==="instanceMatrix"&&S.instanceMatrix&&(le=S.instanceMatrix),L==="instanceColor"&&S.instanceColor&&(le=S.instanceColor)),ee===void 0||ee.attribute!==le||le&&ee.data!==le.data)return!0;W++}return s.attributesNum!==W||s.index!==O}function g(S,P,H,O){const j={},Z=P.attributes;let W=0;const $=H.getAttributes();for(const L in $)if($[L].location>=0){let ee=Z[L];ee===void 0&&(L==="instanceMatrix"&&S.instanceMatrix&&(ee=S.instanceMatrix),L==="instanceColor"&&S.instanceColor&&(ee=S.instanceColor));const le={};le.attribute=ee,ee&&ee.data&&(le.data=ee.data),j[L]=le,W++}s.attributes=j,s.attributesNum=W,s.index=O}function x(){const S=s.newAttributes;for(let P=0,H=S.length;P<H;P++)S[P]=0}function v(S){u(S,0)}function u(S,P){const H=s.newAttributes,O=s.enabledAttributes,j=s.attributeDivisors;H[S]=1,O[S]===0&&(t.enableVertexAttribArray(S),O[S]=1),j[S]!==P&&(t.vertexAttribDivisor(S,P),j[S]=P)}function m(){const S=s.newAttributes,P=s.enabledAttributes;for(let H=0,O=P.length;H<O;H++)P[H]!==S[H]&&(t.disableVertexAttribArray(H),P[H]=0)}function _(S,P,H,O,j,Z,W){W===!0?t.vertexAttribIPointer(S,P,H,j,Z):t.vertexAttribPointer(S,P,H,O,j,Z)}function y(S,P,H,O){x();const j=O.attributes,Z=H.getAttributes(),W=P.defaultAttributeValues;for(const $ in Z){const L=Z[$];if(L.location>=0){let Y=j[$];if(Y===void 0&&($==="instanceMatrix"&&S.instanceMatrix&&(Y=S.instanceMatrix),$==="instanceColor"&&S.instanceColor&&(Y=S.instanceColor)),Y!==void 0){const ee=Y.normalized,le=Y.itemSize,we=e.get(Y);if(we===void 0)continue;const et=we.buffer,X=we.type,re=we.bytesPerElement,ge=X===t.INT||X===t.UNSIGNED_INT||Y.gpuType===Jf;if(Y.isInterleavedBufferAttribute){const ae=Y.data,Le=ae.stride,Ue=Y.offset;if(ae.isInstancedInterleavedBuffer){for(let He=0;He<L.locationSize;He++)u(L.location+He,ae.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let He=0;He<L.locationSize;He++)v(L.location+He);t.bindBuffer(t.ARRAY_BUFFER,et);for(let He=0;He<L.locationSize;He++)_(L.location+He,le/L.locationSize,X,ee,Le*re,(Ue+le/L.locationSize*He)*re,ge)}else{if(Y.isInstancedBufferAttribute){for(let ae=0;ae<L.locationSize;ae++)u(L.location+ae,Y.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ae=0;ae<L.locationSize;ae++)v(L.location+ae);t.bindBuffer(t.ARRAY_BUFFER,et);for(let ae=0;ae<L.locationSize;ae++)_(L.location+ae,le/L.locationSize,X,ee,le*re,le/L.locationSize*ae*re,ge)}}else if(W!==void 0){const ee=W[$];if(ee!==void 0)switch(ee.length){case 2:t.vertexAttrib2fv(L.location,ee);break;case 3:t.vertexAttrib3fv(L.location,ee);break;case 4:t.vertexAttrib4fv(L.location,ee);break;default:t.vertexAttrib1fv(L.location,ee)}}}}m()}function b(){C();for(const S in i){const P=i[S];for(const H in P){const O=P[H];for(const j in O)d(O[j].object),delete O[j];delete P[H]}delete i[S]}}function T(S){if(i[S.id]===void 0)return;const P=i[S.id];for(const H in P){const O=P[H];for(const j in O)d(O[j].object),delete O[j];delete P[H]}delete i[S.id]}function A(S){for(const P in i){const H=i[P];if(H[S.id]===void 0)continue;const O=H[S.id];for(const j in O)d(O[j].object),delete O[j];delete H[S.id]}}function C(){E(),o=!0,s!==r&&(s=r,c(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:E,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:v,disableUnusedAttributes:m}}function vE(t,e,n){let i;function r(c){i=c}function s(c,d){t.drawArrays(i,c,d),n.update(d,i,1)}function o(c,d,h){h!==0&&(t.drawArraysInstanced(i,c,d,h),n.update(d,i,h))}function a(c,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,h);let p=0;for(let g=0;g<h;g++)p+=d[g];n.update(p,i,1)}function l(c,d,h,f){if(h===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],d[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,d,0,f,0,h);let g=0;for(let x=0;x<h;x++)g+=d[x]*f[x];n.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function xE(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==qn&&i.convert(A)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const C=A===Jo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Ui&&i.convert(A)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Ai&&!C)}function l(A){if(A==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=n.logarithmicDepthBuffer===!0,f=n.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_TEXTURE_SIZE),v=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),u=t.getParameter(t.MAX_VERTEX_ATTRIBS),m=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),_=t.getParameter(t.MAX_VARYING_VECTORS),y=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,T=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:v,maxAttributes:u,maxVertexUniforms:m,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:b,maxSamples:T}}function yE(t){const e=this;let n=null,i=0,r=!1,s=!1;const o=new wr,a=new Oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const p=h.length!==0||f||i!==0||r;return r=f,i=h.length,p},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){n=d(h,f,0)},this.setState=function(h,f,p){const g=h.clippingPlanes,x=h.clipIntersection,v=h.clipShadows,u=t.get(h);if(!r||g===null||g.length===0||s&&!v)s?d(null):c();else{const m=s?0:i,_=m*4;let y=u.clippingState||null;l.value=y,y=d(g,f,_,p);for(let b=0;b!==_;++b)y[b]=n[b];u.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(h,f,p,g){const x=h!==null?h.length:0;let v=null;if(x!==0){if(v=l.value,g!==!0||v===null){const u=p+x*4,m=f.matrixWorldInverse;a.getNormalMatrix(m),(v===null||v.length<u)&&(v=new Float32Array(u));for(let _=0,y=p;_!==x;++_,y+=4)o.copy(h[_]).applyMatrix4(m,a),o.normal.toArray(v,y),v[y+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,v}}function SE(t){let e=new WeakMap;function n(o,a){return a===wd?o.mapping=ks:a===Td&&(o.mapping=Os),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===wd||a===Td)if(e.has(o)){const l=e.get(o).texture;return n(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new DS(l.height);return c.fromEquirectangularTexture(t,o),e.set(o,c),o.addEventListener("dispose",r),n(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class w_ extends S_{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const vs=4,rm=[.125,.215,.35,.446,.526,.582],Cr=20,au=new w_,sm=new We;let lu=null,cu=0,uu=0,du=!1;const Tr=(1+Math.sqrt(5))/2,ss=1/Tr,om=[new k(-Tr,ss,0),new k(Tr,ss,0),new k(-ss,0,Tr),new k(ss,0,Tr),new k(0,Tr,-ss),new k(0,Tr,ss),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)];class am{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,r=100){lu=this._renderer.getRenderTarget(),cu=this._renderer.getActiveCubeFace(),uu=this._renderer.getActiveMipmapLevel(),du=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),n>0&&this._blur(s,0,0,n),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=um(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(lu,cu,uu),this._renderer.xr.enabled=du,e.scissorTest=!1,Ga(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===ks||e.mapping===Os?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),lu=this._renderer.getRenderTarget(),cu=this._renderer.getActiveCubeFace(),uu=this._renderer.getActiveMipmapLevel(),du=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:ai,minFilter:ai,generateMipmaps:!1,type:Jo,format:qn,colorSpace:Xs,depthBuffer:!1},r=lm(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lm(e,n,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ME(s)),this._blurMaterial=EE(s,e,n)}return r}_compileMaterial(e){const n=new ye(this._lodPlanes[0],e);this._renderer.compile(n,au)}_sceneToCubeUV(e,n,i,r){const a=new Sn(90,1,n,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,f=d.toneMapping;d.getClearColor(sm),d.toneMapping=ar,d.autoClear=!1;const p=new ui({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),g=new ye(new Ce,p);let x=!1;const v=e.background;v?v.isColor&&(p.color.copy(v),e.background=null,x=!0):(p.color.copy(sm),x=!0);for(let u=0;u<6;u++){const m=u%3;m===0?(a.up.set(0,l[u],0),a.lookAt(c[u],0,0)):m===1?(a.up.set(0,0,l[u]),a.lookAt(0,c[u],0)):(a.up.set(0,l[u],0),a.lookAt(0,0,c[u]));const _=this._cubeSize;Ga(r,m*_,u>2?_:0,_,_),d.setRenderTarget(r),x&&d.render(g,a),d.render(e,a)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=f,d.autoClear=h,e.background=v}_textureToCubeUV(e,n){const i=this._renderer,r=e.mapping===ks||e.mapping===Os;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=um()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cm());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new ye(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;Ga(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(o,au)}_applyPMREM(e){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=om[(r-s-1)%om.length];this._blur(e,s-1,s,o,a)}n.autoClear=i}_blur(e,n,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,n,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,n,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new ye(this._lodPlanes[r],c),f=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Cr-1),x=s/g,v=isFinite(s)?1+Math.floor(d*x):Cr;v>Cr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Cr}`);const u=[];let m=0;for(let A=0;A<Cr;++A){const C=A/x,E=Math.exp(-C*C/2);u.push(E),A===0?m+=E:A<v&&(m+=2*E)}for(let A=0;A<u.length;A++)u[A]=u[A]/m;f.envMap.value=e.texture,f.samples.value=v,f.weights.value=u,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-i;const y=this._sizeLods[r],b=3*y*(r>_-vs?r-_+vs:0),T=4*(this._cubeSize-y);Ga(n,b,T,3*y,2*y),l.setRenderTarget(n),l.render(h,au)}}function ME(t){const e=[],n=[],i=[];let r=t;const s=t-vs+1+rm.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);n.push(a);let l=1/a;o>t-vs?l=rm[o-t+vs-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),d=-c,h=1+c,f=[d,d,h,d,h,h,d,d,h,h,d,h],p=6,g=6,x=3,v=2,u=1,m=new Float32Array(x*g*p),_=new Float32Array(v*g*p),y=new Float32Array(u*g*p);for(let T=0;T<p;T++){const A=T%3*2/3-1,C=T>2?0:-1,E=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];m.set(E,x*g*T),_.set(f,v*g*T);const S=[T,T,T,T,T,T];y.set(S,u*g*T)}const b=new On;b.setAttribute("position",new Jn(m,x)),b.setAttribute("uv",new Jn(_,v)),b.setAttribute("faceIndex",new Jn(y,u)),e.push(b),r>vs&&r--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function lm(t,e,n){const i=new Hr(t,e,n);return i.texture.mapping=ic,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ga(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function EE(t,e,n){const i=new Float32Array(Cr),r=new k(0,1,0);return new dr({name:"SphericalGaussianBlur",defines:{n:Cr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:oh(),fragmentShader:`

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
		`,blending:or,depthTest:!1,depthWrite:!1})}function cm(){return new dr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:oh(),fragmentShader:`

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
		`,blending:or,depthTest:!1,depthWrite:!1})}function um(){return new dr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:oh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:or,depthTest:!1,depthWrite:!1})}function oh(){return`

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
	`}function wE(t){let e=new WeakMap,n=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===wd||l===Td,d=l===ks||l===Os;if(c||d){let h=e.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return n===null&&(n=new am(t)),h=c?n.fromEquirectangular(a,h):n.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const p=a.image;return c&&p&&p.height>0||d&&p&&r(p)?(n===null&&(n=new am(t)),h=c?n.fromEquirectangular(a):n.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let l=0;const c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function TE(t){const e={};function n(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=t.getExtension(i)}return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&xo("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function AE(t,e,n,i){const r={},s=new WeakMap;function o(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);for(const g in f.morphAttributes){const x=f.morphAttributes[g];for(let v=0,u=x.length;v<u;v++)e.remove(x[v])}f.removeEventListener("dispose",o),delete r[f.id];const p=s.get(f);p&&(e.remove(p),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,n.memory.geometries--}function a(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,n.memory.geometries++),f}function l(h){const f=h.attributes;for(const g in f)e.update(f[g],t.ARRAY_BUFFER);const p=h.morphAttributes;for(const g in p){const x=p[g];for(let v=0,u=x.length;v<u;v++)e.update(x[v],t.ARRAY_BUFFER)}}function c(h){const f=[],p=h.index,g=h.attributes.position;let x=0;if(p!==null){const m=p.array;x=p.version;for(let _=0,y=m.length;_<y;_+=3){const b=m[_+0],T=m[_+1],A=m[_+2];f.push(b,T,T,A,A,b)}}else if(g!==void 0){const m=g.array;x=g.version;for(let _=0,y=m.length/3-1;_<y;_+=3){const b=_+0,T=_+1,A=_+2;f.push(b,T,T,A,A,b)}}else return;const v=new(f_(f)?x_:v_)(f,1);v.version=x;const u=s.get(h);u&&e.remove(u),s.set(h,v)}function d(h){const f=s.get(h);if(f){const p=h.index;p!==null&&f.version<p.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:d}}function CE(t,e,n){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,p){t.drawElements(i,p,s,f*o),n.update(p,i,1)}function c(f,p,g){g!==0&&(t.drawElementsInstanced(i,p,s,f*o,g),n.update(p,i,g))}function d(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,f,0,g);let v=0;for(let u=0;u<g;u++)v+=p[u];n.update(v,i,1)}function h(f,p,g,x){if(g===0)return;const v=e.get("WEBGL_multi_draw");if(v===null)for(let u=0;u<f.length;u++)c(f[u]/o,p[u],x[u]);else{v.multiDrawElementsInstancedWEBGL(i,p,0,s,f,0,x,0,g);let u=0;for(let m=0;m<g;m++)u+=p[m]*x[m];n.update(u,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function RE(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function bE(t,e,n){const i=new WeakMap,r=new lt;function s(o,a,l){const c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0;let f=i.get(a);if(f===void 0||f.count!==h){let S=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",S)};var p=S;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,u=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let y=0;g===!0&&(y=1),x===!0&&(y=2),v===!0&&(y=3);let b=a.attributes.position.count*y,T=1;b>e.maxTextureSize&&(T=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const A=new Float32Array(b*T*4*h),C=new p_(A,b,T,h);C.type=Ai,C.needsUpdate=!0;const E=y*4;for(let P=0;P<h;P++){const H=u[P],O=m[P],j=_[P],Z=b*T*4*P;for(let W=0;W<H.count;W++){const $=W*E;g===!0&&(r.fromBufferAttribute(H,W),A[Z+$+0]=r.x,A[Z+$+1]=r.y,A[Z+$+2]=r.z,A[Z+$+3]=0),x===!0&&(r.fromBufferAttribute(O,W),A[Z+$+4]=r.x,A[Z+$+5]=r.y,A[Z+$+6]=r.z,A[Z+$+7]=0),v===!0&&(r.fromBufferAttribute(j,W),A[Z+$+8]=r.x,A[Z+$+9]=r.y,A[Z+$+10]=r.z,A[Z+$+11]=j.itemSize===4?r.w:1)}}f={count:h,texture:C,size:new Ze(b,T)},i.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let g=0;for(let v=0;v<c.length;v++)g+=c[v];const x=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(t,"morphTargetBaseInfluence",x),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",f.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",f.size)}return{update:s}}function PE(t,e,n,i){let r=new WeakMap;function s(l){const c=i.render.frame,d=l.geometry,h=e.get(l,d);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return h}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:s,dispose:o}}class T_ extends pn{constructor(e,n,i,r,s,o,a,l,c,d=As){if(d!==As&&d!==Bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&d===As&&(i=Br),i===void 0&&d===Bs&&(i=zs),super(null,r,s,o,a,l,d,i,c),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=a!==void 0?a:Qn,this.minFilter=l!==void 0?l:Qn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const A_=new pn,dm=new T_(1,1),C_=new p_,R_=new gS,b_=new M_,fm=[],hm=[],pm=new Float32Array(16),mm=new Float32Array(9),gm=new Float32Array(4);function Zs(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=fm[r];if(s===void 0&&(s=new Float32Array(r),fm[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function It(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Ut(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function ac(t,e){let n=hm[e];n===void 0&&(n=new Int32Array(e),hm[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function LE(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function DE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(It(n,e))return;t.uniform2fv(this.addr,e),Ut(n,e)}}function IE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(It(n,e))return;t.uniform3fv(this.addr,e),Ut(n,e)}}function UE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(It(n,e))return;t.uniform4fv(this.addr,e),Ut(n,e)}}function NE(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(It(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Ut(n,e)}else{if(It(n,i))return;gm.set(i),t.uniformMatrix2fv(this.addr,!1,gm),Ut(n,i)}}function FE(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(It(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Ut(n,e)}else{if(It(n,i))return;mm.set(i),t.uniformMatrix3fv(this.addr,!1,mm),Ut(n,i)}}function kE(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(It(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Ut(n,e)}else{if(It(n,i))return;pm.set(i),t.uniformMatrix4fv(this.addr,!1,pm),Ut(n,i)}}function OE(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function zE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(It(n,e))return;t.uniform2iv(this.addr,e),Ut(n,e)}}function BE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(It(n,e))return;t.uniform3iv(this.addr,e),Ut(n,e)}}function HE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(It(n,e))return;t.uniform4iv(this.addr,e),Ut(n,e)}}function VE(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function GE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(It(n,e))return;t.uniform2uiv(this.addr,e),Ut(n,e)}}function WE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(It(n,e))return;t.uniform3uiv(this.addr,e),Ut(n,e)}}function XE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(It(n,e))return;t.uniform4uiv(this.addr,e),Ut(n,e)}}function jE(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?(dm.compareFunction=d_,s=dm):s=A_,n.setTexture2D(e||s,r)}function YE(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||R_,r)}function ZE(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||b_,r)}function qE(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||C_,r)}function $E(t){switch(t){case 5126:return LE;case 35664:return DE;case 35665:return IE;case 35666:return UE;case 35674:return NE;case 35675:return FE;case 35676:return kE;case 5124:case 35670:return OE;case 35667:case 35671:return zE;case 35668:case 35672:return BE;case 35669:case 35673:return HE;case 5125:return VE;case 36294:return GE;case 36295:return WE;case 36296:return XE;case 35678:case 36198:case 36298:case 36306:case 35682:return jE;case 35679:case 36299:case 36307:return YE;case 35680:case 36300:case 36308:case 36293:return ZE;case 36289:case 36303:case 36311:case 36292:return qE}}function KE(t,e){t.uniform1fv(this.addr,e)}function QE(t,e){const n=Zs(e,this.size,2);t.uniform2fv(this.addr,n)}function JE(t,e){const n=Zs(e,this.size,3);t.uniform3fv(this.addr,n)}function ew(t,e){const n=Zs(e,this.size,4);t.uniform4fv(this.addr,n)}function tw(t,e){const n=Zs(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function nw(t,e){const n=Zs(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function iw(t,e){const n=Zs(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function rw(t,e){t.uniform1iv(this.addr,e)}function sw(t,e){t.uniform2iv(this.addr,e)}function ow(t,e){t.uniform3iv(this.addr,e)}function aw(t,e){t.uniform4iv(this.addr,e)}function lw(t,e){t.uniform1uiv(this.addr,e)}function cw(t,e){t.uniform2uiv(this.addr,e)}function uw(t,e){t.uniform3uiv(this.addr,e)}function dw(t,e){t.uniform4uiv(this.addr,e)}function fw(t,e,n){const i=this.cache,r=e.length,s=ac(n,r);It(i,s)||(t.uniform1iv(this.addr,s),Ut(i,s));for(let o=0;o!==r;++o)n.setTexture2D(e[o]||A_,s[o])}function hw(t,e,n){const i=this.cache,r=e.length,s=ac(n,r);It(i,s)||(t.uniform1iv(this.addr,s),Ut(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||R_,s[o])}function pw(t,e,n){const i=this.cache,r=e.length,s=ac(n,r);It(i,s)||(t.uniform1iv(this.addr,s),Ut(i,s));for(let o=0;o!==r;++o)n.setTextureCube(e[o]||b_,s[o])}function mw(t,e,n){const i=this.cache,r=e.length,s=ac(n,r);It(i,s)||(t.uniform1iv(this.addr,s),Ut(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||C_,s[o])}function gw(t){switch(t){case 5126:return KE;case 35664:return QE;case 35665:return JE;case 35666:return ew;case 35674:return tw;case 35675:return nw;case 35676:return iw;case 5124:case 35670:return rw;case 35667:case 35671:return sw;case 35668:case 35672:return ow;case 35669:case 35673:return aw;case 5125:return lw;case 36294:return cw;case 36295:return uw;case 36296:return dw;case 35678:case 36198:case 36298:case 36306:case 35682:return fw;case 35679:case 36299:case 36307:return hw;case 35680:case 36300:case 36308:case 36293:return pw;case 36289:case 36303:case 36311:case 36292:return mw}}class _w{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=$E(n.type)}}class vw{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=gw(n.type)}}class xw{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,n[a.id],i)}}}const fu=/(\w+)(\])?(\[|\.)?/g;function _m(t,e){t.seq.push(e),t.map[e.id]=e}function yw(t,e,n){const i=t.name,r=i.length;for(fu.lastIndex=0;;){const s=fu.exec(i),o=fu.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){_m(n,c===void 0?new _w(a,t,e):new vw(a,t,e));break}else{let h=n.map[a];h===void 0&&(h=new xw(a),_m(n,h)),n=h}}}class fl{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(n,r),o=e.getUniformLocation(n,s.name);yw(s,o,this)}}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){const a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in n&&i.push(o)}return i}}function vm(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const Sw=37297;let Mw=0;function Ew(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const xm=new Oe;function ww(t){Qe._getMatrix(xm,Qe.workingColorSpace,t);const e=`mat3( ${xm.elements.map(n=>n.toFixed(4))} )`;switch(Qe.getTransfer(t)){case rc:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function ym(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),r=t.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return n.toUpperCase()+`

`+r+`

`+Ew(t.getShaderSource(e),o)}else return r}function Tw(t,e){const n=ww(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function Aw(t,e){let n;switch(e){case Gy:n="Linear";break;case Wy:n="Reinhard";break;case Xy:n="Cineon";break;case jy:n="ACESFilmic";break;case Zy:n="AgX";break;case qy:n="Neutral";break;case Yy:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Wa=new k;function Cw(){Qe.getLuminanceCoefficients(Wa);const t=Wa.x.toFixed(4),e=Wa.y.toFixed(4),n=Wa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rw(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yo).join(`
`)}function bw(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function Pw(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),o=s.name;let a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function yo(t){return t!==""}function Sm(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Mm(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Lw=/^[ \t]*#include +<([\w\d./]+)>/gm;function tf(t){return t.replace(Lw,Iw)}const Dw=new Map;function Iw(t,e){let n=Be[e];if(n===void 0){const i=Dw.get(e);if(i!==void 0)n=Be[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return tf(n)}const Uw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Em(t){return t.replace(Uw,Nw)}function Nw(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function wm(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Fw(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===$g?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===Kg?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===yi&&(e="SHADOWMAP_TYPE_VSM"),e}function kw(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case ks:case Os:e="ENVMAP_TYPE_CUBE";break;case ic:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ow(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case Os:e="ENVMAP_MODE_REFRACTION";break}return e}function zw(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case Qg:e="ENVMAP_BLENDING_MULTIPLY";break;case Hy:e="ENVMAP_BLENDING_MIX";break;case Vy:e="ENVMAP_BLENDING_ADD";break}return e}function Bw(t){const e=t.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),7*16)),texelHeight:i,maxMip:n}}function Hw(t,e,n,i){const r=t.getContext(),s=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=Fw(n),c=kw(n),d=Ow(n),h=zw(n),f=Bw(n),p=Rw(n),g=bw(s),x=r.createProgram();let v,u,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(yo).join(`
`),v.length>0&&(v+=`
`),u=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(yo).join(`
`),u.length>0&&(u+=`
`)):(v=[wm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yo).join(`
`),u=[wm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+d:"",n.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ar?"#define TONE_MAPPING":"",n.toneMapping!==ar?Be.tonemapping_pars_fragment:"",n.toneMapping!==ar?Aw("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,Tw("linearToOutputTexel",n.outputColorSpace),Cw(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(yo).join(`
`)),o=tf(o),o=Sm(o,n),o=Mm(o,n),a=tf(a),a=Sm(a,n),a=Mm(a,n),o=Em(o),a=Em(a),n.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,u=["#define varying in",n.glslVersion===kp?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===kp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const _=m+v+o,y=m+u+a,b=vm(r,r.VERTEX_SHADER,_),T=vm(r,r.FRAGMENT_SHADER,y);r.attachShader(x,b),r.attachShader(x,T),n.index0AttributeName!==void 0?r.bindAttribLocation(x,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function A(P){if(t.debug.checkShaderErrors){const H=r.getProgramInfoLog(x).trim(),O=r.getShaderInfoLog(b).trim(),j=r.getShaderInfoLog(T).trim();let Z=!0,W=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(Z=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,x,b,T);else{const $=ym(r,b,"vertex"),L=ym(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+H+`
`+$+`
`+L)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(O===""||j==="")&&(W=!1);W&&(P.diagnostics={runnable:Z,programLog:H,vertexShader:{log:O,prefix:v},fragmentShader:{log:j,prefix:u}})}r.deleteShader(b),r.deleteShader(T),C=new fl(r,x),E=Pw(r,x)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let S=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(x,Sw)),S},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Mw++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=T,this}let Vw=0;class Gw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new Ww(e),n.set(e,i)),i}}class Ww{constructor(e){this.id=Vw++,this.code=e,this.usedTimes=0}}function Xw(t,e,n,i,r,s,o){const a=new g_,l=new Gw,c=new Set,d=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures;let p=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return c.add(E),E===0?"uv":`uv${E}`}function v(E,S,P,H,O){const j=H.fog,Z=O.geometry,W=E.isMeshStandardMaterial?H.environment:null,$=(E.isMeshStandardMaterial?n:e).get(E.envMap||W),L=$&&$.mapping===ic?$.image.height:null,Y=g[E.type];E.precision!==null&&(p=r.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));const ee=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,le=ee!==void 0?ee.length:0;let we=0;Z.morphAttributes.position!==void 0&&(we=1),Z.morphAttributes.normal!==void 0&&(we=2),Z.morphAttributes.color!==void 0&&(we=3);let et,X,re,ge;if(Y){const rt=ri[Y];et=rt.vertexShader,X=rt.fragmentShader}else et=E.vertexShader,X=E.fragmentShader,l.update(E),re=l.getVertexShaderID(E),ge=l.getFragmentShaderID(E);const ae=t.getRenderTarget(),Le=t.state.buffers.depth.getReversed(),Ue=O.isInstancedMesh===!0,He=O.isBatchedMesh===!0,St=!!E.map,qe=!!E.matcap,Ct=!!$,F=!!E.aoMap,Cn=!!E.lightMap,Xe=!!E.bumpMap,je=!!E.normalMap,be=!!E.displacementMap,ht=!!E.emissiveMap,Re=!!E.metalnessMap,R=!!E.roughnessMap,M=E.anisotropy>0,z=E.clearcoat>0,K=E.dispersion>0,ne=E.iridescence>0,q=E.sheen>0,Te=E.transmission>0,de=M&&!!E.anisotropyMap,_e=z&&!!E.clearcoatMap,$e=z&&!!E.clearcoatNormalMap,se=z&&!!E.clearcoatRoughnessMap,ve=ne&&!!E.iridescenceMap,Pe=ne&&!!E.iridescenceThicknessMap,De=q&&!!E.sheenColorMap,xe=q&&!!E.sheenRoughnessMap,Ye=!!E.specularMap,ze=!!E.specularColorMap,ut=!!E.specularIntensityMap,D=Te&&!!E.transmissionMap,ue=Te&&!!E.thicknessMap,G=!!E.gradientMap,Q=!!E.alphaMap,pe=E.alphaTest>0,fe=!!E.alphaHash,Fe=!!E.extensions;let Tt=ar;E.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Tt=t.toneMapping);const Wt={shaderID:Y,shaderType:E.type,shaderName:E.name,vertexShader:et,fragmentShader:X,defines:E.defines,customVertexShaderID:re,customFragmentShaderID:ge,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:He,batchingColor:He&&O._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&O.instanceColor!==null,instancingMorph:Ue&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ae===null?t.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Xs,alphaToCoverage:!!E.alphaToCoverage,map:St,matcap:qe,envMap:Ct,envMapMode:Ct&&$.mapping,envMapCubeUVHeight:L,aoMap:F,lightMap:Cn,bumpMap:Xe,normalMap:je,displacementMap:f&&be,emissiveMap:ht,normalMapObjectSpace:je&&E.normalMapType===Jy,normalMapTangentSpace:je&&E.normalMapType===u_,metalnessMap:Re,roughnessMap:R,anisotropy:M,anisotropyMap:de,clearcoat:z,clearcoatMap:_e,clearcoatNormalMap:$e,clearcoatRoughnessMap:se,dispersion:K,iridescence:ne,iridescenceMap:ve,iridescenceThicknessMap:Pe,sheen:q,sheenColorMap:De,sheenRoughnessMap:xe,specularMap:Ye,specularColorMap:ze,specularIntensityMap:ut,transmission:Te,transmissionMap:D,thicknessMap:ue,gradientMap:G,opaque:E.transparent===!1&&E.blending===Ts&&E.alphaToCoverage===!1,alphaMap:Q,alphaTest:pe,alphaHash:fe,combine:E.combine,mapUv:St&&x(E.map.channel),aoMapUv:F&&x(E.aoMap.channel),lightMapUv:Cn&&x(E.lightMap.channel),bumpMapUv:Xe&&x(E.bumpMap.channel),normalMapUv:je&&x(E.normalMap.channel),displacementMapUv:be&&x(E.displacementMap.channel),emissiveMapUv:ht&&x(E.emissiveMap.channel),metalnessMapUv:Re&&x(E.metalnessMap.channel),roughnessMapUv:R&&x(E.roughnessMap.channel),anisotropyMapUv:de&&x(E.anisotropyMap.channel),clearcoatMapUv:_e&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:$e&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:De&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:xe&&x(E.sheenRoughnessMap.channel),specularMapUv:Ye&&x(E.specularMap.channel),specularColorMapUv:ze&&x(E.specularColorMap.channel),specularIntensityMapUv:ut&&x(E.specularIntensityMap.channel),transmissionMapUv:D&&x(E.transmissionMap.channel),thicknessMapUv:ue&&x(E.thicknessMap.channel),alphaMapUv:Q&&x(E.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(je||M),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!Z.attributes.uv&&(St||Q),fog:!!j,useFog:E.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Le,skinning:O.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:we,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:t.shadowMap.enabled&&P.length>0,shadowMapType:t.shadowMap.type,toneMapping:Tt,decodeVideoTexture:St&&E.map.isVideoTexture===!0&&Qe.getTransfer(E.map.colorSpace)===at,decodeVideoTextureEmissive:ht&&E.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(E.emissiveMap.colorSpace)===at,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Ei,flipSided:E.side===hn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Fe&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&E.extensions.multiDraw===!0||He)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Wt.vertexUv1s=c.has(1),Wt.vertexUv2s=c.has(2),Wt.vertexUv3s=c.has(3),c.clear(),Wt}function u(E){const S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(const P in E.defines)S.push(P),S.push(E.defines[P]);return E.isRawShaderMaterial===!1&&(m(S,E),_(S,E),S.push(t.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function m(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function _(E,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),E.push(a.mask)}function y(E){const S=g[E.type];let P;if(S){const H=ri[S];P=RS.clone(H.uniforms)}else P=E.uniforms;return P}function b(E,S){let P;for(let H=0,O=d.length;H<O;H++){const j=d[H];if(j.cacheKey===S){P=j,++P.usedTimes;break}}return P===void 0&&(P=new Hw(t,S,E,s),d.push(P)),P}function T(E){if(--E.usedTimes===0){const S=d.indexOf(E);d[S]=d[d.length-1],d.pop(),E.destroy()}}function A(E){l.remove(E)}function C(){l.dispose()}return{getParameters:v,getProgramCacheKey:u,getUniforms:y,acquireProgram:b,releaseProgram:T,releaseShaderCache:A,programs:d,dispose:C}}function jw(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function r(o,a,l){t.get(o)[a]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function Yw(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function Tm(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Am(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(h,f,p,g,x,v){let u=t[e];return u===void 0?(u={id:h.id,object:h,geometry:f,material:p,groupOrder:g,renderOrder:h.renderOrder,z:x,group:v},t[e]=u):(u.id=h.id,u.object=h,u.geometry=f,u.material=p,u.groupOrder=g,u.renderOrder=h.renderOrder,u.z=x,u.group=v),e++,u}function a(h,f,p,g,x,v){const u=o(h,f,p,g,x,v);p.transmission>0?i.push(u):p.transparent===!0?r.push(u):n.push(u)}function l(h,f,p,g,x,v){const u=o(h,f,p,g,x,v);p.transmission>0?i.unshift(u):p.transparent===!0?r.unshift(u):n.unshift(u)}function c(h,f){n.length>1&&n.sort(h||Yw),i.length>1&&i.sort(f||Tm),r.length>1&&r.sort(f||Tm)}function d(){for(let h=e,f=t.length;h<f;h++){const p=t[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:d,sort:c}}function Zw(){let t=new WeakMap;function e(i,r){const s=t.get(i);let o;return s===void 0?(o=new Am,t.set(i,[o])):r>=s.length?(o=new Am,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function qw(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new k,color:new We};break;case"SpotLight":n={position:new k,direction:new k,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new k,color:new We,distance:0,decay:0};break;case"HemisphereLight":n={direction:new k,skyColor:new We,groundColor:new We};break;case"RectAreaLight":n={color:new We,position:new k,halfWidth:new k,halfHeight:new k};break}return t[e.id]=n,n}}}function $w(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let Kw=0;function Qw(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function Jw(t){const e=new qw,n=$w(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new k);const r=new k,s=new yt,o=new yt;function a(c){let d=0,h=0,f=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let p=0,g=0,x=0,v=0,u=0,m=0,_=0,y=0,b=0,T=0,A=0;c.sort(Qw);for(let E=0,S=c.length;E<S;E++){const P=c[E],H=P.color,O=P.intensity,j=P.distance,Z=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)d+=H.r*O,h+=H.g*O,f+=H.b*O;else if(P.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(P.sh.coefficients[W],O);A++}else if(P.isDirectionalLight){const W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const $=P.shadow,L=n.get(P);L.shadowIntensity=$.intensity,L.shadowBias=$.bias,L.shadowNormalBias=$.normalBias,L.shadowRadius=$.radius,L.shadowMapSize=$.mapSize,i.directionalShadow[p]=L,i.directionalShadowMap[p]=Z,i.directionalShadowMatrix[p]=P.shadow.matrix,m++}i.directional[p]=W,p++}else if(P.isSpotLight){const W=e.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(H).multiplyScalar(O),W.distance=j,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,i.spot[x]=W;const $=P.shadow;if(P.map&&(i.spotLightMap[b]=P.map,b++,$.updateMatrices(P),P.castShadow&&T++),i.spotLightMatrix[x]=$.matrix,P.castShadow){const L=n.get(P);L.shadowIntensity=$.intensity,L.shadowBias=$.bias,L.shadowNormalBias=$.normalBias,L.shadowRadius=$.radius,L.shadowMapSize=$.mapSize,i.spotShadow[x]=L,i.spotShadowMap[x]=Z,y++}x++}else if(P.isRectAreaLight){const W=e.get(P);W.color.copy(H).multiplyScalar(O),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),i.rectArea[v]=W,v++}else if(P.isPointLight){const W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){const $=P.shadow,L=n.get(P);L.shadowIntensity=$.intensity,L.shadowBias=$.bias,L.shadowNormalBias=$.normalBias,L.shadowRadius=$.radius,L.shadowMapSize=$.mapSize,L.shadowCameraNear=$.camera.near,L.shadowCameraFar=$.camera.far,i.pointShadow[g]=L,i.pointShadowMap[g]=Z,i.pointShadowMatrix[g]=P.shadow.matrix,_++}i.point[g]=W,g++}else if(P.isHemisphereLight){const W=e.get(P);W.skyColor.copy(P.color).multiplyScalar(O),W.groundColor.copy(P.groundColor).multiplyScalar(O),i.hemi[u]=W,u++}}v>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ce.LTC_FLOAT_1,i.rectAreaLTC2=ce.LTC_FLOAT_2):(i.rectAreaLTC1=ce.LTC_HALF_1,i.rectAreaLTC2=ce.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=f;const C=i.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==v||C.hemiLength!==u||C.numDirectionalShadows!==m||C.numPointShadows!==_||C.numSpotShadows!==y||C.numSpotMaps!==b||C.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=v,i.point.length=g,i.hemi.length=u,i.directionalShadow.length=m,i.directionalShadowMap.length=m,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=m,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+b-T,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=A,C.directionalLength=p,C.pointLength=g,C.spotLength=x,C.rectAreaLength=v,C.hemiLength=u,C.numDirectionalShadows=m,C.numPointShadows=_,C.numSpotShadows=y,C.numSpotMaps=b,C.numLightProbes=A,i.version=Kw++)}function l(c,d){let h=0,f=0,p=0,g=0,x=0;const v=d.matrixWorldInverse;for(let u=0,m=c.length;u<m;u++){const _=c[u];if(_.isDirectionalLight){const y=i.directional[h];y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(v),h++}else if(_.isSpotLight){const y=i.spot[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(v),y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(v),p++}else if(_.isRectAreaLight){const y=i.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(v),o.identity(),s.copy(_.matrixWorld),s.premultiply(v),o.extractRotation(s),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){const y=i.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(v),f++}else if(_.isHemisphereLight){const y=i.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(v),x++}}}return{setup:a,setupView:l,state:i}}function Cm(t){const e=new Jw(t),n=[],i=[];function r(d){c.camera=d,n.length=0,i.length=0}function s(d){n.push(d)}function o(d){i.push(d)}function a(){e.setup(n)}function l(d){e.setupView(n,d)}const c={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function eT(t){let e=new WeakMap;function n(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Cm(t),e.set(r,[a])):s>=o.length?(a=new Cm(t),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:n,dispose:i}}class tT extends Ys{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ky,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class nT extends Ys{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const iT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rT=`uniform sampler2D shadow_pass;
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
}`;function sT(t,e,n){let i=new sh;const r=new Ze,s=new Ze,o=new lt,a=new tT({depthPacking:Qy}),l=new nT,c={},d=n.maxTextureSize,h={[ur]:hn,[hn]:ur,[Ei]:Ei},f=new dr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:iT,fragmentShader:rT}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new On;g.setAttribute("position",new Jn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ye(g,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$g;let u=this.type;this.render=function(T,A,C){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||T.length===0)return;const E=t.getRenderTarget(),S=t.getActiveCubeFace(),P=t.getActiveMipmapLevel(),H=t.state;H.setBlending(or),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const O=u!==yi&&this.type===yi,j=u===yi&&this.type!==yi;for(let Z=0,W=T.length;Z<W;Z++){const $=T[Z],L=$.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;r.copy(L.mapSize);const Y=L.getFrameExtents();if(r.multiply(Y),s.copy(L.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/Y.x),r.x=s.x*Y.x,L.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/Y.y),r.y=s.y*Y.y,L.mapSize.y=s.y)),L.map===null||O===!0||j===!0){const le=this.type!==yi?{minFilter:Qn,magFilter:Qn}:{};L.map!==null&&L.map.dispose(),L.map=new Hr(r.x,r.y,le),L.map.texture.name=$.name+".shadowMap",L.camera.updateProjectionMatrix()}t.setRenderTarget(L.map),t.clear();const ee=L.getViewportCount();for(let le=0;le<ee;le++){const we=L.getViewport(le);o.set(s.x*we.x,s.y*we.y,s.x*we.z,s.y*we.w),H.viewport(o),L.updateMatrices($,le),i=L.getFrustum(),y(A,C,L.camera,$,this.type)}L.isPointLightShadow!==!0&&this.type===yi&&m(L,C),L.needsUpdate=!1}u=this.type,v.needsUpdate=!1,t.setRenderTarget(E,S,P)};function m(T,A){const C=e.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Hr(r.x,r.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,t.setRenderTarget(T.mapPass),t.clear(),t.renderBufferDirect(A,null,C,f,x,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,t.setRenderTarget(T.map),t.clear(),t.renderBufferDirect(A,null,C,p,x,null)}function _(T,A,C,E){let S=null;const P=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)S=P;else if(S=C.isPointLight===!0?l:a,t.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const H=S.uuid,O=A.uuid;let j=c[H];j===void 0&&(j={},c[H]=j);let Z=j[O];Z===void 0&&(Z=S.clone(),j[O]=Z,A.addEventListener("dispose",b)),S=Z}if(S.visible=A.visible,S.wireframe=A.wireframe,E===yi?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:h[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const H=t.properties.get(S);H.light=C}return S}function y(T,A,C,E,S){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===yi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);const O=e.update(T),j=T.material;if(Array.isArray(j)){const Z=O.groups;for(let W=0,$=Z.length;W<$;W++){const L=Z[W],Y=j[L.materialIndex];if(Y&&Y.visible){const ee=_(T,Y,E,S);T.onBeforeShadow(t,T,A,C,O,ee,L),t.renderBufferDirect(C,null,O,ee,T,L),T.onAfterShadow(t,T,A,C,O,ee,L)}}}else if(j.visible){const Z=_(T,j,E,S);T.onBeforeShadow(t,T,A,C,O,Z,null),t.renderBufferDirect(C,null,O,Z,T,null),T.onAfterShadow(t,T,A,C,O,Z,null)}}const H=T.children;for(let O=0,j=H.length;O<j;O++)y(H[O],A,C,E,S)}function b(T){T.target.removeEventListener("dispose",b);for(const C in c){const E=c[C],S=T.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}const oT={[_d]:vd,[xd]:Md,[yd]:Ed,[Fs]:Sd,[vd]:_d,[Md]:xd,[Ed]:yd,[Sd]:Fs};function aT(t,e){function n(){let D=!1;const ue=new lt;let G=null;const Q=new lt(0,0,0,0);return{setMask:function(pe){G!==pe&&!D&&(t.colorMask(pe,pe,pe,pe),G=pe)},setLocked:function(pe){D=pe},setClear:function(pe,fe,Fe,Tt,Wt){Wt===!0&&(pe*=Tt,fe*=Tt,Fe*=Tt),ue.set(pe,fe,Fe,Tt),Q.equals(ue)===!1&&(t.clearColor(pe,fe,Fe,Tt),Q.copy(ue))},reset:function(){D=!1,G=null,Q.set(-1,0,0,0)}}}function i(){let D=!1,ue=!1,G=null,Q=null,pe=null;return{setReversed:function(fe){if(ue!==fe){const Fe=e.get("EXT_clip_control");ue?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT);const Tt=pe;pe=null,this.setClear(Tt)}ue=fe},getReversed:function(){return ue},setTest:function(fe){fe?ae(t.DEPTH_TEST):Le(t.DEPTH_TEST)},setMask:function(fe){G!==fe&&!D&&(t.depthMask(fe),G=fe)},setFunc:function(fe){if(ue&&(fe=oT[fe]),Q!==fe){switch(fe){case _d:t.depthFunc(t.NEVER);break;case vd:t.depthFunc(t.ALWAYS);break;case xd:t.depthFunc(t.LESS);break;case Fs:t.depthFunc(t.LEQUAL);break;case yd:t.depthFunc(t.EQUAL);break;case Sd:t.depthFunc(t.GEQUAL);break;case Md:t.depthFunc(t.GREATER);break;case Ed:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Q=fe}},setLocked:function(fe){D=fe},setClear:function(fe){pe!==fe&&(ue&&(fe=1-fe),t.clearDepth(fe),pe=fe)},reset:function(){D=!1,G=null,Q=null,pe=null,ue=!1}}}function r(){let D=!1,ue=null,G=null,Q=null,pe=null,fe=null,Fe=null,Tt=null,Wt=null;return{setTest:function(rt){D||(rt?ae(t.STENCIL_TEST):Le(t.STENCIL_TEST))},setMask:function(rt){ue!==rt&&!D&&(t.stencilMask(rt),ue=rt)},setFunc:function(rt,zn,fi){(G!==rt||Q!==zn||pe!==fi)&&(t.stencilFunc(rt,zn,fi),G=rt,Q=zn,pe=fi)},setOp:function(rt,zn,fi){(fe!==rt||Fe!==zn||Tt!==fi)&&(t.stencilOp(rt,zn,fi),fe=rt,Fe=zn,Tt=fi)},setLocked:function(rt){D=rt},setClear:function(rt){Wt!==rt&&(t.clearStencil(rt),Wt=rt)},reset:function(){D=!1,ue=null,G=null,Q=null,pe=null,fe=null,Fe=null,Tt=null,Wt=null}}}const s=new n,o=new i,a=new r,l=new WeakMap,c=new WeakMap;let d={},h={},f=new WeakMap,p=[],g=null,x=!1,v=null,u=null,m=null,_=null,y=null,b=null,T=null,A=new We(0,0,0),C=0,E=!1,S=null,P=null,H=null,O=null,j=null;const Z=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,$=0;const L=t.getParameter(t.VERSION);L.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(L)[1]),W=$>=1):L.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),W=$>=2);let Y=null,ee={};const le=t.getParameter(t.SCISSOR_BOX),we=t.getParameter(t.VIEWPORT),et=new lt().fromArray(le),X=new lt().fromArray(we);function re(D,ue,G,Q){const pe=new Uint8Array(4),fe=t.createTexture();t.bindTexture(D,fe),t.texParameteri(D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(D,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Fe=0;Fe<G;Fe++)D===t.TEXTURE_3D||D===t.TEXTURE_2D_ARRAY?t.texImage3D(ue,0,t.RGBA,1,1,Q,0,t.RGBA,t.UNSIGNED_BYTE,pe):t.texImage2D(ue+Fe,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,pe);return fe}const ge={};ge[t.TEXTURE_2D]=re(t.TEXTURE_2D,t.TEXTURE_2D,1),ge[t.TEXTURE_CUBE_MAP]=re(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[t.TEXTURE_2D_ARRAY]=re(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),ge[t.TEXTURE_3D]=re(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ae(t.DEPTH_TEST),o.setFunc(Fs),Xe(!1),je(Lp),ae(t.CULL_FACE),F(or);function ae(D){d[D]!==!0&&(t.enable(D),d[D]=!0)}function Le(D){d[D]!==!1&&(t.disable(D),d[D]=!1)}function Ue(D,ue){return h[D]!==ue?(t.bindFramebuffer(D,ue),h[D]=ue,D===t.DRAW_FRAMEBUFFER&&(h[t.FRAMEBUFFER]=ue),D===t.FRAMEBUFFER&&(h[t.DRAW_FRAMEBUFFER]=ue),!0):!1}function He(D,ue){let G=p,Q=!1;if(D){G=f.get(ue),G===void 0&&(G=[],f.set(ue,G));const pe=D.textures;if(G.length!==pe.length||G[0]!==t.COLOR_ATTACHMENT0){for(let fe=0,Fe=pe.length;fe<Fe;fe++)G[fe]=t.COLOR_ATTACHMENT0+fe;G.length=pe.length,Q=!0}}else G[0]!==t.BACK&&(G[0]=t.BACK,Q=!0);Q&&t.drawBuffers(G)}function St(D){return g!==D?(t.useProgram(D),g=D,!0):!1}const qe={[Ar]:t.FUNC_ADD,[wy]:t.FUNC_SUBTRACT,[Ty]:t.FUNC_REVERSE_SUBTRACT};qe[Ay]=t.MIN,qe[Cy]=t.MAX;const Ct={[Ry]:t.ZERO,[by]:t.ONE,[Py]:t.SRC_COLOR,[md]:t.SRC_ALPHA,[Fy]:t.SRC_ALPHA_SATURATE,[Uy]:t.DST_COLOR,[Dy]:t.DST_ALPHA,[Ly]:t.ONE_MINUS_SRC_COLOR,[gd]:t.ONE_MINUS_SRC_ALPHA,[Ny]:t.ONE_MINUS_DST_COLOR,[Iy]:t.ONE_MINUS_DST_ALPHA,[ky]:t.CONSTANT_COLOR,[Oy]:t.ONE_MINUS_CONSTANT_COLOR,[zy]:t.CONSTANT_ALPHA,[By]:t.ONE_MINUS_CONSTANT_ALPHA};function F(D,ue,G,Q,pe,fe,Fe,Tt,Wt,rt){if(D===or){x===!0&&(Le(t.BLEND),x=!1);return}if(x===!1&&(ae(t.BLEND),x=!0),D!==Ey){if(D!==v||rt!==E){if((u!==Ar||y!==Ar)&&(t.blendEquation(t.FUNC_ADD),u=Ar,y=Ar),rt)switch(D){case Ts:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Dp:t.blendFunc(t.ONE,t.ONE);break;case Ip:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Up:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Ts:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Dp:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case Ip:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Up:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}m=null,_=null,b=null,T=null,A.set(0,0,0),C=0,v=D,E=rt}return}pe=pe||ue,fe=fe||G,Fe=Fe||Q,(ue!==u||pe!==y)&&(t.blendEquationSeparate(qe[ue],qe[pe]),u=ue,y=pe),(G!==m||Q!==_||fe!==b||Fe!==T)&&(t.blendFuncSeparate(Ct[G],Ct[Q],Ct[fe],Ct[Fe]),m=G,_=Q,b=fe,T=Fe),(Tt.equals(A)===!1||Wt!==C)&&(t.blendColor(Tt.r,Tt.g,Tt.b,Wt),A.copy(Tt),C=Wt),v=D,E=!1}function Cn(D,ue){D.side===Ei?Le(t.CULL_FACE):ae(t.CULL_FACE);let G=D.side===hn;ue&&(G=!G),Xe(G),D.blending===Ts&&D.transparent===!1?F(or):F(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),s.setMask(D.colorWrite);const Q=D.stencilWrite;a.setTest(Q),Q&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ht(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ae(t.SAMPLE_ALPHA_TO_COVERAGE):Le(t.SAMPLE_ALPHA_TO_COVERAGE)}function Xe(D){S!==D&&(D?t.frontFace(t.CW):t.frontFace(t.CCW),S=D)}function je(D){D!==Sy?(ae(t.CULL_FACE),D!==P&&(D===Lp?t.cullFace(t.BACK):D===My?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Le(t.CULL_FACE),P=D}function be(D){D!==H&&(W&&t.lineWidth(D),H=D)}function ht(D,ue,G){D?(ae(t.POLYGON_OFFSET_FILL),(O!==ue||j!==G)&&(t.polygonOffset(ue,G),O=ue,j=G)):Le(t.POLYGON_OFFSET_FILL)}function Re(D){D?ae(t.SCISSOR_TEST):Le(t.SCISSOR_TEST)}function R(D){D===void 0&&(D=t.TEXTURE0+Z-1),Y!==D&&(t.activeTexture(D),Y=D)}function M(D,ue,G){G===void 0&&(Y===null?G=t.TEXTURE0+Z-1:G=Y);let Q=ee[G];Q===void 0&&(Q={type:void 0,texture:void 0},ee[G]=Q),(Q.type!==D||Q.texture!==ue)&&(Y!==G&&(t.activeTexture(G),Y=G),t.bindTexture(D,ue||ge[D]),Q.type=D,Q.texture=ue)}function z(){const D=ee[Y];D!==void 0&&D.type!==void 0&&(t.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function K(){try{t.compressedTexImage2D.apply(t,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ne(){try{t.compressedTexImage3D.apply(t,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function q(){try{t.texSubImage2D.apply(t,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Te(){try{t.texSubImage3D.apply(t,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function de(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function _e(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $e(){try{t.texStorage2D.apply(t,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function se(){try{t.texStorage3D.apply(t,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ve(){try{t.texImage2D.apply(t,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pe(){try{t.texImage3D.apply(t,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function De(D){et.equals(D)===!1&&(t.scissor(D.x,D.y,D.z,D.w),et.copy(D))}function xe(D){X.equals(D)===!1&&(t.viewport(D.x,D.y,D.z,D.w),X.copy(D))}function Ye(D,ue){let G=c.get(ue);G===void 0&&(G=new WeakMap,c.set(ue,G));let Q=G.get(D);Q===void 0&&(Q=t.getUniformBlockIndex(ue,D.name),G.set(D,Q))}function ze(D,ue){const Q=c.get(ue).get(D);l.get(ue)!==Q&&(t.uniformBlockBinding(ue,Q,D.__bindingPointIndex),l.set(ue,Q))}function ut(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),d={},Y=null,ee={},h={},f=new WeakMap,p=[],g=null,x=!1,v=null,u=null,m=null,_=null,y=null,b=null,T=null,A=new We(0,0,0),C=0,E=!1,S=null,P=null,H=null,O=null,j=null,et.set(0,0,t.canvas.width,t.canvas.height),X.set(0,0,t.canvas.width,t.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ae,disable:Le,bindFramebuffer:Ue,drawBuffers:He,useProgram:St,setBlending:F,setMaterial:Cn,setFlipSided:Xe,setCullFace:je,setLineWidth:be,setPolygonOffset:ht,setScissorTest:Re,activeTexture:R,bindTexture:M,unbindTexture:z,compressedTexImage2D:K,compressedTexImage3D:ne,texImage2D:ve,texImage3D:Pe,updateUBOMapping:Ye,uniformBlockBinding:ze,texStorage2D:$e,texStorage3D:se,texSubImage2D:q,texSubImage3D:Te,compressedTexSubImage2D:de,compressedTexSubImage3D:_e,scissor:De,viewport:xe,reset:ut}}function Rm(t,e,n,i){const r=lT(i);switch(n){case i_:return t*e;case s_:return t*e;case o_:return t*e*2;case a_:return t*e/r.components*r.byteLength;case nh:return t*e/r.components*r.byteLength;case l_:return t*e*2/r.components*r.byteLength;case ih:return t*e*2/r.components*r.byteLength;case r_:return t*e*3/r.components*r.byteLength;case qn:return t*e*4/r.components*r.byteLength;case rh:return t*e*4/r.components*r.byteLength;case al:case ll:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case cl:case ul:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case bd:case Ld:return Math.max(t,16)*Math.max(e,8)/4;case Rd:case Pd:return Math.max(t,8)*Math.max(e,8)/2;case Dd:case Id:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Ud:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Nd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Fd:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case kd:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Od:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case zd:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Bd:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Hd:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Vd:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Gd:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Wd:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Xd:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case jd:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Yd:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Zd:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case dl:case qd:case $d:return Math.ceil(t/4)*Math.ceil(e/4)*16;case c_:case Kd:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Qd:case Jd:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function lT(t){switch(t){case Ui:case e_:return{byteLength:1,components:1};case Yo:case t_:case Jo:return{byteLength:2,components:1};case eh:case th:return{byteLength:2,components:4};case Br:case Jf:case Ai:return{byteLength:4,components:1};case n_:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}function cT(t,e,n,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ze,d=new WeakMap;let h;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return p?new OffscreenCanvas(R,M):Ol("canvas")}function x(R,M,z){let K=1;const ne=Re(R);if((ne.width>z||ne.height>z)&&(K=z/Math.max(ne.width,ne.height)),K<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const q=Math.floor(K*ne.width),Te=Math.floor(K*ne.height);h===void 0&&(h=g(q,Te));const de=M?g(q,Te):h;return de.width=q,de.height=Te,de.getContext("2d").drawImage(R,0,0,q,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+q+"x"+Te+")."),de}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),R;return R}function v(R){return R.generateMipmaps}function u(R){t.generateMipmap(R)}function m(R){return R.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?t.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function _(R,M,z,K,ne=!1){if(R!==null){if(t[R]!==void 0)return t[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let q=M;if(M===t.RED&&(z===t.FLOAT&&(q=t.R32F),z===t.HALF_FLOAT&&(q=t.R16F),z===t.UNSIGNED_BYTE&&(q=t.R8)),M===t.RED_INTEGER&&(z===t.UNSIGNED_BYTE&&(q=t.R8UI),z===t.UNSIGNED_SHORT&&(q=t.R16UI),z===t.UNSIGNED_INT&&(q=t.R32UI),z===t.BYTE&&(q=t.R8I),z===t.SHORT&&(q=t.R16I),z===t.INT&&(q=t.R32I)),M===t.RG&&(z===t.FLOAT&&(q=t.RG32F),z===t.HALF_FLOAT&&(q=t.RG16F),z===t.UNSIGNED_BYTE&&(q=t.RG8)),M===t.RG_INTEGER&&(z===t.UNSIGNED_BYTE&&(q=t.RG8UI),z===t.UNSIGNED_SHORT&&(q=t.RG16UI),z===t.UNSIGNED_INT&&(q=t.RG32UI),z===t.BYTE&&(q=t.RG8I),z===t.SHORT&&(q=t.RG16I),z===t.INT&&(q=t.RG32I)),M===t.RGB_INTEGER&&(z===t.UNSIGNED_BYTE&&(q=t.RGB8UI),z===t.UNSIGNED_SHORT&&(q=t.RGB16UI),z===t.UNSIGNED_INT&&(q=t.RGB32UI),z===t.BYTE&&(q=t.RGB8I),z===t.SHORT&&(q=t.RGB16I),z===t.INT&&(q=t.RGB32I)),M===t.RGBA_INTEGER&&(z===t.UNSIGNED_BYTE&&(q=t.RGBA8UI),z===t.UNSIGNED_SHORT&&(q=t.RGBA16UI),z===t.UNSIGNED_INT&&(q=t.RGBA32UI),z===t.BYTE&&(q=t.RGBA8I),z===t.SHORT&&(q=t.RGBA16I),z===t.INT&&(q=t.RGBA32I)),M===t.RGB&&z===t.UNSIGNED_INT_5_9_9_9_REV&&(q=t.RGB9_E5),M===t.RGBA){const Te=ne?rc:Qe.getTransfer(K);z===t.FLOAT&&(q=t.RGBA32F),z===t.HALF_FLOAT&&(q=t.RGBA16F),z===t.UNSIGNED_BYTE&&(q=Te===at?t.SRGB8_ALPHA8:t.RGBA8),z===t.UNSIGNED_SHORT_4_4_4_4&&(q=t.RGBA4),z===t.UNSIGNED_SHORT_5_5_5_1&&(q=t.RGB5_A1)}return(q===t.R16F||q===t.R32F||q===t.RG16F||q===t.RG32F||q===t.RGBA16F||q===t.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function y(R,M){let z;return R?M===null||M===Br||M===zs?z=t.DEPTH24_STENCIL8:M===Ai?z=t.DEPTH32F_STENCIL8:M===Yo&&(z=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Br||M===zs?z=t.DEPTH_COMPONENT24:M===Ai?z=t.DEPTH_COMPONENT32F:M===Yo&&(z=t.DEPTH_COMPONENT16),z}function b(R,M){return v(R)===!0||R.isFramebufferTexture&&R.minFilter!==Qn&&R.minFilter!==ai?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function T(R){const M=R.target;M.removeEventListener("dispose",T),C(M),M.isVideoTexture&&d.delete(M)}function A(R){const M=R.target;M.removeEventListener("dispose",A),S(M)}function C(R){const M=i.get(R);if(M.__webglInit===void 0)return;const z=R.source,K=f.get(z);if(K){const ne=K[M.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&E(R),Object.keys(K).length===0&&f.delete(z)}i.remove(R)}function E(R){const M=i.get(R);t.deleteTexture(M.__webglTexture);const z=R.source,K=f.get(z);delete K[M.__cacheKey],o.memory.textures--}function S(R){const M=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(M.__webglFramebuffer[K]))for(let ne=0;ne<M.__webglFramebuffer[K].length;ne++)t.deleteFramebuffer(M.__webglFramebuffer[K][ne]);else t.deleteFramebuffer(M.__webglFramebuffer[K]);M.__webglDepthbuffer&&t.deleteRenderbuffer(M.__webglDepthbuffer[K])}else{if(Array.isArray(M.__webglFramebuffer))for(let K=0;K<M.__webglFramebuffer.length;K++)t.deleteFramebuffer(M.__webglFramebuffer[K]);else t.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&t.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&t.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let K=0;K<M.__webglColorRenderbuffer.length;K++)M.__webglColorRenderbuffer[K]&&t.deleteRenderbuffer(M.__webglColorRenderbuffer[K]);M.__webglDepthRenderbuffer&&t.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const z=R.textures;for(let K=0,ne=z.length;K<ne;K++){const q=i.get(z[K]);q.__webglTexture&&(t.deleteTexture(q.__webglTexture),o.memory.textures--),i.remove(z[K])}i.remove(R)}let P=0;function H(){P=0}function O(){const R=P;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),P+=1,R}function j(R){const M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function Z(R,M){const z=i.get(R);if(R.isVideoTexture&&be(R),R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){const K=R.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(z,R,M);return}}n.bindTexture(t.TEXTURE_2D,z.__webglTexture,t.TEXTURE0+M)}function W(R,M){const z=i.get(R);if(R.version>0&&z.__version!==R.version){X(z,R,M);return}n.bindTexture(t.TEXTURE_2D_ARRAY,z.__webglTexture,t.TEXTURE0+M)}function $(R,M){const z=i.get(R);if(R.version>0&&z.__version!==R.version){X(z,R,M);return}n.bindTexture(t.TEXTURE_3D,z.__webglTexture,t.TEXTURE0+M)}function L(R,M){const z=i.get(R);if(R.version>0&&z.__version!==R.version){re(z,R,M);return}n.bindTexture(t.TEXTURE_CUBE_MAP,z.__webglTexture,t.TEXTURE0+M)}const Y={[Ad]:t.REPEAT,[Lr]:t.CLAMP_TO_EDGE,[Cd]:t.MIRRORED_REPEAT},ee={[Qn]:t.NEAREST,[$y]:t.NEAREST_MIPMAP_NEAREST,[wa]:t.NEAREST_MIPMAP_LINEAR,[ai]:t.LINEAR,[Oc]:t.LINEAR_MIPMAP_NEAREST,[Dr]:t.LINEAR_MIPMAP_LINEAR},le={[eS]:t.NEVER,[oS]:t.ALWAYS,[tS]:t.LESS,[d_]:t.LEQUAL,[nS]:t.EQUAL,[sS]:t.GEQUAL,[iS]:t.GREATER,[rS]:t.NOTEQUAL};function we(R,M){if(M.type===Ai&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===ai||M.magFilter===Oc||M.magFilter===wa||M.magFilter===Dr||M.minFilter===ai||M.minFilter===Oc||M.minFilter===wa||M.minFilter===Dr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(R,t.TEXTURE_WRAP_S,Y[M.wrapS]),t.texParameteri(R,t.TEXTURE_WRAP_T,Y[M.wrapT]),(R===t.TEXTURE_3D||R===t.TEXTURE_2D_ARRAY)&&t.texParameteri(R,t.TEXTURE_WRAP_R,Y[M.wrapR]),t.texParameteri(R,t.TEXTURE_MAG_FILTER,ee[M.magFilter]),t.texParameteri(R,t.TEXTURE_MIN_FILTER,ee[M.minFilter]),M.compareFunction&&(t.texParameteri(R,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(R,t.TEXTURE_COMPARE_FUNC,le[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Qn||M.minFilter!==wa&&M.minFilter!==Dr||M.type===Ai&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");t.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function et(R,M){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",T));const K=M.source;let ne=f.get(K);ne===void 0&&(ne={},f.set(K,ne));const q=j(M);if(q!==R.__cacheKey){ne[q]===void 0&&(ne[q]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,z=!0),ne[q].usedTimes++;const Te=ne[R.__cacheKey];Te!==void 0&&(ne[R.__cacheKey].usedTimes--,Te.usedTimes===0&&E(M)),R.__cacheKey=q,R.__webglTexture=ne[q].texture}return z}function X(R,M,z){let K=t.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(K=t.TEXTURE_2D_ARRAY),M.isData3DTexture&&(K=t.TEXTURE_3D);const ne=et(R,M),q=M.source;n.bindTexture(K,R.__webglTexture,t.TEXTURE0+z);const Te=i.get(q);if(q.version!==Te.__version||ne===!0){n.activeTexture(t.TEXTURE0+z);const de=Qe.getPrimaries(Qe.workingColorSpace),_e=M.colorSpace===qi?null:Qe.getPrimaries(M.colorSpace),$e=M.colorSpace===qi||de===_e?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let se=x(M.image,!1,r.maxTextureSize);se=ht(M,se);const ve=s.convert(M.format,M.colorSpace),Pe=s.convert(M.type);let De=_(M.internalFormat,ve,Pe,M.colorSpace,M.isVideoTexture);we(K,M);let xe;const Ye=M.mipmaps,ze=M.isVideoTexture!==!0,ut=Te.__version===void 0||ne===!0,D=q.dataReady,ue=b(M,se);if(M.isDepthTexture)De=y(M.format===Bs,M.type),ut&&(ze?n.texStorage2D(t.TEXTURE_2D,1,De,se.width,se.height):n.texImage2D(t.TEXTURE_2D,0,De,se.width,se.height,0,ve,Pe,null));else if(M.isDataTexture)if(Ye.length>0){ze&&ut&&n.texStorage2D(t.TEXTURE_2D,ue,De,Ye[0].width,Ye[0].height);for(let G=0,Q=Ye.length;G<Q;G++)xe=Ye[G],ze?D&&n.texSubImage2D(t.TEXTURE_2D,G,0,0,xe.width,xe.height,ve,Pe,xe.data):n.texImage2D(t.TEXTURE_2D,G,De,xe.width,xe.height,0,ve,Pe,xe.data);M.generateMipmaps=!1}else ze?(ut&&n.texStorage2D(t.TEXTURE_2D,ue,De,se.width,se.height),D&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,se.width,se.height,ve,Pe,se.data)):n.texImage2D(t.TEXTURE_2D,0,De,se.width,se.height,0,ve,Pe,se.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ze&&ut&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ue,De,Ye[0].width,Ye[0].height,se.depth);for(let G=0,Q=Ye.length;G<Q;G++)if(xe=Ye[G],M.format!==qn)if(ve!==null)if(ze){if(D)if(M.layerUpdates.size>0){const pe=Rm(xe.width,xe.height,M.format,M.type);for(const fe of M.layerUpdates){const Fe=xe.data.subarray(fe*pe/xe.data.BYTES_PER_ELEMENT,(fe+1)*pe/xe.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,G,0,0,fe,xe.width,xe.height,1,ve,Fe)}M.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,G,0,0,0,xe.width,xe.height,se.depth,ve,xe.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,G,De,xe.width,xe.height,se.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ze?D&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,G,0,0,0,xe.width,xe.height,se.depth,ve,Pe,xe.data):n.texImage3D(t.TEXTURE_2D_ARRAY,G,De,xe.width,xe.height,se.depth,0,ve,Pe,xe.data)}else{ze&&ut&&n.texStorage2D(t.TEXTURE_2D,ue,De,Ye[0].width,Ye[0].height);for(let G=0,Q=Ye.length;G<Q;G++)xe=Ye[G],M.format!==qn?ve!==null?ze?D&&n.compressedTexSubImage2D(t.TEXTURE_2D,G,0,0,xe.width,xe.height,ve,xe.data):n.compressedTexImage2D(t.TEXTURE_2D,G,De,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ze?D&&n.texSubImage2D(t.TEXTURE_2D,G,0,0,xe.width,xe.height,ve,Pe,xe.data):n.texImage2D(t.TEXTURE_2D,G,De,xe.width,xe.height,0,ve,Pe,xe.data)}else if(M.isDataArrayTexture)if(ze){if(ut&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ue,De,se.width,se.height,se.depth),D)if(M.layerUpdates.size>0){const G=Rm(se.width,se.height,M.format,M.type);for(const Q of M.layerUpdates){const pe=se.data.subarray(Q*G/se.data.BYTES_PER_ELEMENT,(Q+1)*G/se.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Q,se.width,se.height,1,ve,Pe,pe)}M.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,ve,Pe,se.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,De,se.width,se.height,se.depth,0,ve,Pe,se.data);else if(M.isData3DTexture)ze?(ut&&n.texStorage3D(t.TEXTURE_3D,ue,De,se.width,se.height,se.depth),D&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,ve,Pe,se.data)):n.texImage3D(t.TEXTURE_3D,0,De,se.width,se.height,se.depth,0,ve,Pe,se.data);else if(M.isFramebufferTexture){if(ut)if(ze)n.texStorage2D(t.TEXTURE_2D,ue,De,se.width,se.height);else{let G=se.width,Q=se.height;for(let pe=0;pe<ue;pe++)n.texImage2D(t.TEXTURE_2D,pe,De,G,Q,0,ve,Pe,null),G>>=1,Q>>=1}}else if(Ye.length>0){if(ze&&ut){const G=Re(Ye[0]);n.texStorage2D(t.TEXTURE_2D,ue,De,G.width,G.height)}for(let G=0,Q=Ye.length;G<Q;G++)xe=Ye[G],ze?D&&n.texSubImage2D(t.TEXTURE_2D,G,0,0,ve,Pe,xe):n.texImage2D(t.TEXTURE_2D,G,De,ve,Pe,xe);M.generateMipmaps=!1}else if(ze){if(ut){const G=Re(se);n.texStorage2D(t.TEXTURE_2D,ue,De,G.width,G.height)}D&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ve,Pe,se)}else n.texImage2D(t.TEXTURE_2D,0,De,ve,Pe,se);v(M)&&u(K),Te.__version=q.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function re(R,M,z){if(M.image.length!==6)return;const K=et(R,M),ne=M.source;n.bindTexture(t.TEXTURE_CUBE_MAP,R.__webglTexture,t.TEXTURE0+z);const q=i.get(ne);if(ne.version!==q.__version||K===!0){n.activeTexture(t.TEXTURE0+z);const Te=Qe.getPrimaries(Qe.workingColorSpace),de=M.colorSpace===qi?null:Qe.getPrimaries(M.colorSpace),_e=M.colorSpace===qi||Te===de?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);const $e=M.isCompressedTexture||M.image[0].isCompressedTexture,se=M.image[0]&&M.image[0].isDataTexture,ve=[];for(let Q=0;Q<6;Q++)!$e&&!se?ve[Q]=x(M.image[Q],!0,r.maxCubemapSize):ve[Q]=se?M.image[Q].image:M.image[Q],ve[Q]=ht(M,ve[Q]);const Pe=ve[0],De=s.convert(M.format,M.colorSpace),xe=s.convert(M.type),Ye=_(M.internalFormat,De,xe,M.colorSpace),ze=M.isVideoTexture!==!0,ut=q.__version===void 0||K===!0,D=ne.dataReady;let ue=b(M,Pe);we(t.TEXTURE_CUBE_MAP,M);let G;if($e){ze&&ut&&n.texStorage2D(t.TEXTURE_CUBE_MAP,ue,Ye,Pe.width,Pe.height);for(let Q=0;Q<6;Q++){G=ve[Q].mipmaps;for(let pe=0;pe<G.length;pe++){const fe=G[pe];M.format!==qn?De!==null?ze?D&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pe,0,0,fe.width,fe.height,De,fe.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pe,Ye,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?D&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pe,0,0,fe.width,fe.height,De,xe,fe.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pe,Ye,fe.width,fe.height,0,De,xe,fe.data)}}}else{if(G=M.mipmaps,ze&&ut){G.length>0&&ue++;const Q=Re(ve[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,ue,Ye,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(se){ze?D&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ve[Q].width,ve[Q].height,De,xe,ve[Q].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ye,ve[Q].width,ve[Q].height,0,De,xe,ve[Q].data);for(let pe=0;pe<G.length;pe++){const Fe=G[pe].image[Q].image;ze?D&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pe+1,0,0,Fe.width,Fe.height,De,xe,Fe.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pe+1,Ye,Fe.width,Fe.height,0,De,xe,Fe.data)}}else{ze?D&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,De,xe,ve[Q]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ye,De,xe,ve[Q]);for(let pe=0;pe<G.length;pe++){const fe=G[pe];ze?D&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pe+1,0,0,De,xe,fe.image[Q]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pe+1,Ye,De,xe,fe.image[Q])}}}v(M)&&u(t.TEXTURE_CUBE_MAP),q.__version=ne.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function ge(R,M,z,K,ne,q){const Te=s.convert(z.format,z.colorSpace),de=s.convert(z.type),_e=_(z.internalFormat,Te,de,z.colorSpace),$e=i.get(M),se=i.get(z);if(se.__renderTarget=M,!$e.__hasExternalTextures){const ve=Math.max(1,M.width>>q),Pe=Math.max(1,M.height>>q);ne===t.TEXTURE_3D||ne===t.TEXTURE_2D_ARRAY?n.texImage3D(ne,q,_e,ve,Pe,M.depth,0,Te,de,null):n.texImage2D(ne,q,_e,ve,Pe,0,Te,de,null)}n.bindFramebuffer(t.FRAMEBUFFER,R),je(M)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,K,ne,se.__webglTexture,0,Xe(M)):(ne===t.TEXTURE_2D||ne>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,K,ne,se.__webglTexture,q),n.bindFramebuffer(t.FRAMEBUFFER,null)}function ae(R,M,z){if(t.bindRenderbuffer(t.RENDERBUFFER,R),M.depthBuffer){const K=M.depthTexture,ne=K&&K.isDepthTexture?K.type:null,q=y(M.stencilBuffer,ne),Te=M.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,de=Xe(M);je(M)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,de,q,M.width,M.height):z?t.renderbufferStorageMultisample(t.RENDERBUFFER,de,q,M.width,M.height):t.renderbufferStorage(t.RENDERBUFFER,q,M.width,M.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Te,t.RENDERBUFFER,R)}else{const K=M.textures;for(let ne=0;ne<K.length;ne++){const q=K[ne],Te=s.convert(q.format,q.colorSpace),de=s.convert(q.type),_e=_(q.internalFormat,Te,de,q.colorSpace),$e=Xe(M);z&&je(M)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,$e,_e,M.width,M.height):je(M)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,$e,_e,M.width,M.height):t.renderbufferStorage(t.RENDERBUFFER,_e,M.width,M.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Le(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=i.get(M.depthTexture);K.__renderTarget=M,(!K.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),Z(M.depthTexture,0);const ne=K.__webglTexture,q=Xe(M);if(M.depthTexture.format===As)je(M)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ne,0,q):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ne,0);else if(M.depthTexture.format===Bs)je(M)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ne,0,q):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function Ue(R){const M=i.get(R),z=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){const K=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),K){const ne=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,K.removeEventListener("dispose",ne)};K.addEventListener("dispose",ne),M.__depthDisposeCallback=ne}M.__boundDepthTexture=K}if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Le(M.__webglFramebuffer,R)}else if(z){M.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(n.bindFramebuffer(t.FRAMEBUFFER,M.__webglFramebuffer[K]),M.__webglDepthbuffer[K]===void 0)M.__webglDepthbuffer[K]=t.createRenderbuffer(),ae(M.__webglDepthbuffer[K],R,!1);else{const ne=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,q=M.__webglDepthbuffer[K];t.bindRenderbuffer(t.RENDERBUFFER,q),t.framebufferRenderbuffer(t.FRAMEBUFFER,ne,t.RENDERBUFFER,q)}}else if(n.bindFramebuffer(t.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=t.createRenderbuffer(),ae(M.__webglDepthbuffer,R,!1);else{const K=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ne=M.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ne),t.framebufferRenderbuffer(t.FRAMEBUFFER,K,t.RENDERBUFFER,ne)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function He(R,M,z){const K=i.get(R);M!==void 0&&ge(K.__webglFramebuffer,R,R.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),z!==void 0&&Ue(R)}function St(R){const M=R.texture,z=i.get(R),K=i.get(M);R.addEventListener("dispose",A);const ne=R.textures,q=R.isWebGLCubeRenderTarget===!0,Te=ne.length>1;if(Te||(K.__webglTexture===void 0&&(K.__webglTexture=t.createTexture()),K.__version=M.version,o.memory.textures++),q){z.__webglFramebuffer=[];for(let de=0;de<6;de++)if(M.mipmaps&&M.mipmaps.length>0){z.__webglFramebuffer[de]=[];for(let _e=0;_e<M.mipmaps.length;_e++)z.__webglFramebuffer[de][_e]=t.createFramebuffer()}else z.__webglFramebuffer[de]=t.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){z.__webglFramebuffer=[];for(let de=0;de<M.mipmaps.length;de++)z.__webglFramebuffer[de]=t.createFramebuffer()}else z.__webglFramebuffer=t.createFramebuffer();if(Te)for(let de=0,_e=ne.length;de<_e;de++){const $e=i.get(ne[de]);$e.__webglTexture===void 0&&($e.__webglTexture=t.createTexture(),o.memory.textures++)}if(R.samples>0&&je(R)===!1){z.__webglMultisampledFramebuffer=t.createFramebuffer(),z.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let de=0;de<ne.length;de++){const _e=ne[de];z.__webglColorRenderbuffer[de]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,z.__webglColorRenderbuffer[de]);const $e=s.convert(_e.format,_e.colorSpace),se=s.convert(_e.type),ve=_(_e.internalFormat,$e,se,_e.colorSpace,R.isXRRenderTarget===!0),Pe=Xe(R);t.renderbufferStorageMultisample(t.RENDERBUFFER,Pe,ve,R.width,R.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+de,t.RENDERBUFFER,z.__webglColorRenderbuffer[de])}t.bindRenderbuffer(t.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=t.createRenderbuffer(),ae(z.__webglDepthRenderbuffer,R,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(q){n.bindTexture(t.TEXTURE_CUBE_MAP,K.__webglTexture),we(t.TEXTURE_CUBE_MAP,M);for(let de=0;de<6;de++)if(M.mipmaps&&M.mipmaps.length>0)for(let _e=0;_e<M.mipmaps.length;_e++)ge(z.__webglFramebuffer[de][_e],R,M,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+de,_e);else ge(z.__webglFramebuffer[de],R,M,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);v(M)&&u(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Te){for(let de=0,_e=ne.length;de<_e;de++){const $e=ne[de],se=i.get($e);n.bindTexture(t.TEXTURE_2D,se.__webglTexture),we(t.TEXTURE_2D,$e),ge(z.__webglFramebuffer,R,$e,t.COLOR_ATTACHMENT0+de,t.TEXTURE_2D,0),v($e)&&u(t.TEXTURE_2D)}n.unbindTexture()}else{let de=t.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(de=R.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(de,K.__webglTexture),we(de,M),M.mipmaps&&M.mipmaps.length>0)for(let _e=0;_e<M.mipmaps.length;_e++)ge(z.__webglFramebuffer[_e],R,M,t.COLOR_ATTACHMENT0,de,_e);else ge(z.__webglFramebuffer,R,M,t.COLOR_ATTACHMENT0,de,0);v(M)&&u(de),n.unbindTexture()}R.depthBuffer&&Ue(R)}function qe(R){const M=R.textures;for(let z=0,K=M.length;z<K;z++){const ne=M[z];if(v(ne)){const q=m(R),Te=i.get(ne).__webglTexture;n.bindTexture(q,Te),u(q),n.unbindTexture()}}}const Ct=[],F=[];function Cn(R){if(R.samples>0){if(je(R)===!1){const M=R.textures,z=R.width,K=R.height;let ne=t.COLOR_BUFFER_BIT;const q=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Te=i.get(R),de=M.length>1;if(de)for(let _e=0;_e<M.length;_e++)n.bindFramebuffer(t.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Te.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let _e=0;_e<M.length;_e++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ne|=t.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ne|=t.STENCIL_BUFFER_BIT)),de){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Te.__webglColorRenderbuffer[_e]);const $e=i.get(M[_e]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,$e,0)}t.blitFramebuffer(0,0,z,K,0,0,z,K,ne,t.NEAREST),l===!0&&(Ct.length=0,F.length=0,Ct.push(t.COLOR_ATTACHMENT0+_e),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Ct.push(q),F.push(q),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,F)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Ct))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),de)for(let _e=0;_e<M.length;_e++){n.bindFramebuffer(t.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.RENDERBUFFER,Te.__webglColorRenderbuffer[_e]);const $e=i.get(M[_e]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Te.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.TEXTURE_2D,$e,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const M=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[M])}}}function Xe(R){return Math.min(r.maxSamples,R.samples)}function je(R){const M=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function be(R){const M=o.render.frame;d.get(R)!==M&&(d.set(R,M),R.update())}function ht(R,M){const z=R.colorSpace,K=R.format,ne=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==Xs&&z!==qi&&(Qe.getTransfer(z)===at?(K!==qn||ne!==Ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),M}function Re(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=H,this.setTexture2D=Z,this.setTexture2DArray=W,this.setTexture3D=$,this.setTextureCube=L,this.rebindTextures=He,this.setupRenderTarget=St,this.updateRenderTargetMipmap=qe,this.updateMultisampleRenderTarget=Cn,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=je}function uT(t,e){function n(i,r=qi){let s;const o=Qe.getTransfer(r);if(i===Ui)return t.UNSIGNED_BYTE;if(i===eh)return t.UNSIGNED_SHORT_4_4_4_4;if(i===th)return t.UNSIGNED_SHORT_5_5_5_1;if(i===n_)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===e_)return t.BYTE;if(i===t_)return t.SHORT;if(i===Yo)return t.UNSIGNED_SHORT;if(i===Jf)return t.INT;if(i===Br)return t.UNSIGNED_INT;if(i===Ai)return t.FLOAT;if(i===Jo)return t.HALF_FLOAT;if(i===i_)return t.ALPHA;if(i===r_)return t.RGB;if(i===qn)return t.RGBA;if(i===s_)return t.LUMINANCE;if(i===o_)return t.LUMINANCE_ALPHA;if(i===As)return t.DEPTH_COMPONENT;if(i===Bs)return t.DEPTH_STENCIL;if(i===a_)return t.RED;if(i===nh)return t.RED_INTEGER;if(i===l_)return t.RG;if(i===ih)return t.RG_INTEGER;if(i===rh)return t.RGBA_INTEGER;if(i===al||i===ll||i===cl||i===ul)if(o===at)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===al)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ll)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===cl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ul)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===al)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ll)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===cl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ul)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Rd||i===bd||i===Pd||i===Ld)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Rd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===bd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Pd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ld)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Dd||i===Id||i===Ud)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Dd||i===Id)return o===at?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ud)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Nd||i===Fd||i===kd||i===Od||i===zd||i===Bd||i===Hd||i===Vd||i===Gd||i===Wd||i===Xd||i===jd||i===Yd||i===Zd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Nd)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fd)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===kd)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Od)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zd)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Bd)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Hd)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vd)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Gd)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Wd)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Xd)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===jd)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Yd)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Zd)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===dl||i===qd||i===$d)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===dl)return o===at?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===qd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===$d)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===c_||i===Kd||i===Qd||i===Jd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===dl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Kd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Qd)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Jd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===zs?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}class dT extends Sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class kt extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const fT={type:"move"};class hu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const x of e.hand.values()){const v=n.getJointPose(x,i),u=this._getHandJoint(c,x);v!==null&&(u.matrix.fromArray(v.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=v.radius),u.visible=v!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=d.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(fT)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new kt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const hT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pT=`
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

}`;class mT{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,i){if(this.texture===null){const r=new pn,s=e.properties.get(r);s.__webglTexture=n.texture,(n.depthNear!=i.depthNear||n.depthFar!=i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new dr({vertexShader:hT,fragmentShader:pT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new ye(new oc(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class gT extends js{constructor(e,n){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,d=null,h=null,f=null,p=null,g=null;const x=new mT,v=n.getContextAttributes();let u=null,m=null;const _=[],y=[],b=new Ze;let T=null;const A=new Sn;A.viewport=new lt;const C=new Sn;C.viewport=new lt;const E=[A,C],S=new dT;let P=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let re=_[X];return re===void 0&&(re=new hu,_[X]=re),re.getTargetRaySpace()},this.getControllerGrip=function(X){let re=_[X];return re===void 0&&(re=new hu,_[X]=re),re.getGripSpace()},this.getHand=function(X){let re=_[X];return re===void 0&&(re=new hu,_[X]=re),re.getHandSpace()};function O(X){const re=y.indexOf(X.inputSource);if(re===-1)return;const ge=_[re];ge!==void 0&&(ge.update(X.inputSource,X.frame,c||o),ge.dispatchEvent({type:X.type,data:X.inputSource}))}function j(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",j),r.removeEventListener("inputsourceschange",Z);for(let X=0;X<_.length;X++){const re=y[X];re!==null&&(y[X]=null,_[X].disconnect(re))}P=null,H=null,x.reset(),e.setRenderTarget(u),p=null,f=null,h=null,r=null,m=null,et.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(u=e.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",j),r.addEventListener("inputsourceschange",Z),v.xrCompatible!==!0&&await n.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(b),r.renderState.layers===void 0){const re={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,n,re),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),m=new Hr(p.framebufferWidth,p.framebufferHeight,{format:qn,type:Ui,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let re=null,ge=null,ae=null;v.depth&&(ae=v.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,re=v.stencil?Bs:As,ge=v.stencil?zs:Br);const Le={colorFormat:n.RGBA8,depthFormat:ae,scaleFactor:s};h=new XRWebGLBinding(r,n),f=h.createProjectionLayer(Le),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),m=new Hr(f.textureWidth,f.textureHeight,{format:qn,type:Ui,depthTexture:new T_(f.textureWidth,f.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),et.setContext(r),et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Z(X){for(let re=0;re<X.removed.length;re++){const ge=X.removed[re],ae=y.indexOf(ge);ae>=0&&(y[ae]=null,_[ae].disconnect(ge))}for(let re=0;re<X.added.length;re++){const ge=X.added[re];let ae=y.indexOf(ge);if(ae===-1){for(let Ue=0;Ue<_.length;Ue++)if(Ue>=y.length){y.push(ge),ae=Ue;break}else if(y[Ue]===null){y[Ue]=ge,ae=Ue;break}if(ae===-1)break}const Le=_[ae];Le&&Le.connect(ge)}}const W=new k,$=new k;function L(X,re,ge){W.setFromMatrixPosition(re.matrixWorld),$.setFromMatrixPosition(ge.matrixWorld);const ae=W.distanceTo($),Le=re.projectionMatrix.elements,Ue=ge.projectionMatrix.elements,He=Le[14]/(Le[10]-1),St=Le[14]/(Le[10]+1),qe=(Le[9]+1)/Le[5],Ct=(Le[9]-1)/Le[5],F=(Le[8]-1)/Le[0],Cn=(Ue[8]+1)/Ue[0],Xe=He*F,je=He*Cn,be=ae/(-F+Cn),ht=be*-F;if(re.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(ht),X.translateZ(be),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Le[10]===-1)X.projectionMatrix.copy(re.projectionMatrix),X.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{const Re=He+be,R=St+be,M=Xe-ht,z=je+(ae-ht),K=qe*St/R*Re,ne=Ct*St/R*Re;X.projectionMatrix.makePerspective(M,z,K,ne,Re,R),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function Y(X,re){re===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(re.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let re=X.near,ge=X.far;x.texture!==null&&(x.depthNear>0&&(re=x.depthNear),x.depthFar>0&&(ge=x.depthFar)),S.near=C.near=A.near=re,S.far=C.far=A.far=ge,(P!==S.near||H!==S.far)&&(r.updateRenderState({depthNear:S.near,depthFar:S.far}),P=S.near,H=S.far),A.layers.mask=X.layers.mask|2,C.layers.mask=X.layers.mask|4,S.layers.mask=A.layers.mask|C.layers.mask;const ae=X.parent,Le=S.cameras;Y(S,ae);for(let Ue=0;Ue<Le.length;Ue++)Y(Le[Ue],ae);Le.length===2?L(S,A,C):S.projectionMatrix.copy(A.projectionMatrix),ee(X,S,ae)};function ee(X,re,ge){ge===null?X.matrix.copy(re.matrixWorld):(X.matrix.copy(ge.matrixWorld),X.matrix.invert(),X.matrix.multiply(re.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(re.projectionMatrix),X.projectionMatrixInverse.copy(re.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=ef*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(S)};let le=null;function we(X,re){if(d=re.getViewerPose(c||o),g=re,d!==null){const ge=d.views;p!==null&&(e.setRenderTargetFramebuffer(m,p.framebuffer),e.setRenderTarget(m));let ae=!1;ge.length!==S.cameras.length&&(S.cameras.length=0,ae=!0);for(let Ue=0;Ue<ge.length;Ue++){const He=ge[Ue];let St=null;if(p!==null)St=p.getViewport(He);else{const Ct=h.getViewSubImage(f,He);St=Ct.viewport,Ue===0&&(e.setRenderTargetTextures(m,Ct.colorTexture,f.ignoreDepthValues?void 0:Ct.depthStencilTexture),e.setRenderTarget(m))}let qe=E[Ue];qe===void 0&&(qe=new Sn,qe.layers.enable(Ue),qe.viewport=new lt,E[Ue]=qe),qe.matrix.fromArray(He.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(He.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(St.x,St.y,St.width,St.height),Ue===0&&(S.matrix.copy(qe.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ae===!0&&S.cameras.push(qe)}const Le=r.enabledFeatures;if(Le&&Le.includes("depth-sensing")){const Ue=h.getDepthInformation(ge[0]);Ue&&Ue.isValid&&Ue.texture&&x.init(e,Ue,r.renderState)}}for(let ge=0;ge<_.length;ge++){const ae=y[ge],Le=_[ge];ae!==null&&Le!==void 0&&Le.update(ae,re,c||o)}le&&le(X,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),g=null}const et=new E_;et.setAnimationLoop(we),this.setAnimationLoop=function(X){le=X},this.dispose=function(){}}}const Sr=new di,_T=new yt;function vT(t,e){function n(v,u){v.matrixAutoUpdate===!0&&v.updateMatrix(),u.value.copy(v.matrix)}function i(v,u){u.color.getRGB(v.fogColor.value,y_(t)),u.isFog?(v.fogNear.value=u.near,v.fogFar.value=u.far):u.isFogExp2&&(v.fogDensity.value=u.density)}function r(v,u,m,_,y){u.isMeshBasicMaterial||u.isMeshLambertMaterial?s(v,u):u.isMeshToonMaterial?(s(v,u),h(v,u)):u.isMeshPhongMaterial?(s(v,u),d(v,u)):u.isMeshStandardMaterial?(s(v,u),f(v,u),u.isMeshPhysicalMaterial&&p(v,u,y)):u.isMeshMatcapMaterial?(s(v,u),g(v,u)):u.isMeshDepthMaterial?s(v,u):u.isMeshDistanceMaterial?(s(v,u),x(v,u)):u.isMeshNormalMaterial?s(v,u):u.isLineBasicMaterial?(o(v,u),u.isLineDashedMaterial&&a(v,u)):u.isPointsMaterial?l(v,u,m,_):u.isSpriteMaterial?c(v,u):u.isShadowMaterial?(v.color.value.copy(u.color),v.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(v,u){v.opacity.value=u.opacity,u.color&&v.diffuse.value.copy(u.color),u.emissive&&v.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(v.map.value=u.map,n(u.map,v.mapTransform)),u.alphaMap&&(v.alphaMap.value=u.alphaMap,n(u.alphaMap,v.alphaMapTransform)),u.bumpMap&&(v.bumpMap.value=u.bumpMap,n(u.bumpMap,v.bumpMapTransform),v.bumpScale.value=u.bumpScale,u.side===hn&&(v.bumpScale.value*=-1)),u.normalMap&&(v.normalMap.value=u.normalMap,n(u.normalMap,v.normalMapTransform),v.normalScale.value.copy(u.normalScale),u.side===hn&&v.normalScale.value.negate()),u.displacementMap&&(v.displacementMap.value=u.displacementMap,n(u.displacementMap,v.displacementMapTransform),v.displacementScale.value=u.displacementScale,v.displacementBias.value=u.displacementBias),u.emissiveMap&&(v.emissiveMap.value=u.emissiveMap,n(u.emissiveMap,v.emissiveMapTransform)),u.specularMap&&(v.specularMap.value=u.specularMap,n(u.specularMap,v.specularMapTransform)),u.alphaTest>0&&(v.alphaTest.value=u.alphaTest);const m=e.get(u),_=m.envMap,y=m.envMapRotation;_&&(v.envMap.value=_,Sr.copy(y),Sr.x*=-1,Sr.y*=-1,Sr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Sr.y*=-1,Sr.z*=-1),v.envMapRotation.value.setFromMatrix4(_T.makeRotationFromEuler(Sr)),v.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=u.reflectivity,v.ior.value=u.ior,v.refractionRatio.value=u.refractionRatio),u.lightMap&&(v.lightMap.value=u.lightMap,v.lightMapIntensity.value=u.lightMapIntensity,n(u.lightMap,v.lightMapTransform)),u.aoMap&&(v.aoMap.value=u.aoMap,v.aoMapIntensity.value=u.aoMapIntensity,n(u.aoMap,v.aoMapTransform))}function o(v,u){v.diffuse.value.copy(u.color),v.opacity.value=u.opacity,u.map&&(v.map.value=u.map,n(u.map,v.mapTransform))}function a(v,u){v.dashSize.value=u.dashSize,v.totalSize.value=u.dashSize+u.gapSize,v.scale.value=u.scale}function l(v,u,m,_){v.diffuse.value.copy(u.color),v.opacity.value=u.opacity,v.size.value=u.size*m,v.scale.value=_*.5,u.map&&(v.map.value=u.map,n(u.map,v.uvTransform)),u.alphaMap&&(v.alphaMap.value=u.alphaMap,n(u.alphaMap,v.alphaMapTransform)),u.alphaTest>0&&(v.alphaTest.value=u.alphaTest)}function c(v,u){v.diffuse.value.copy(u.color),v.opacity.value=u.opacity,v.rotation.value=u.rotation,u.map&&(v.map.value=u.map,n(u.map,v.mapTransform)),u.alphaMap&&(v.alphaMap.value=u.alphaMap,n(u.alphaMap,v.alphaMapTransform)),u.alphaTest>0&&(v.alphaTest.value=u.alphaTest)}function d(v,u){v.specular.value.copy(u.specular),v.shininess.value=Math.max(u.shininess,1e-4)}function h(v,u){u.gradientMap&&(v.gradientMap.value=u.gradientMap)}function f(v,u){v.metalness.value=u.metalness,u.metalnessMap&&(v.metalnessMap.value=u.metalnessMap,n(u.metalnessMap,v.metalnessMapTransform)),v.roughness.value=u.roughness,u.roughnessMap&&(v.roughnessMap.value=u.roughnessMap,n(u.roughnessMap,v.roughnessMapTransform)),u.envMap&&(v.envMapIntensity.value=u.envMapIntensity)}function p(v,u,m){v.ior.value=u.ior,u.sheen>0&&(v.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),v.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(v.sheenColorMap.value=u.sheenColorMap,n(u.sheenColorMap,v.sheenColorMapTransform)),u.sheenRoughnessMap&&(v.sheenRoughnessMap.value=u.sheenRoughnessMap,n(u.sheenRoughnessMap,v.sheenRoughnessMapTransform))),u.clearcoat>0&&(v.clearcoat.value=u.clearcoat,v.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(v.clearcoatMap.value=u.clearcoatMap,n(u.clearcoatMap,v.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,n(u.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(v.clearcoatNormalMap.value=u.clearcoatNormalMap,n(u.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===hn&&v.clearcoatNormalScale.value.negate())),u.dispersion>0&&(v.dispersion.value=u.dispersion),u.iridescence>0&&(v.iridescence.value=u.iridescence,v.iridescenceIOR.value=u.iridescenceIOR,v.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(v.iridescenceMap.value=u.iridescenceMap,n(u.iridescenceMap,v.iridescenceMapTransform)),u.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=u.iridescenceThicknessMap,n(u.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),u.transmission>0&&(v.transmission.value=u.transmission,v.transmissionSamplerMap.value=m.texture,v.transmissionSamplerSize.value.set(m.width,m.height),u.transmissionMap&&(v.transmissionMap.value=u.transmissionMap,n(u.transmissionMap,v.transmissionMapTransform)),v.thickness.value=u.thickness,u.thicknessMap&&(v.thicknessMap.value=u.thicknessMap,n(u.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=u.attenuationDistance,v.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(v.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(v.anisotropyMap.value=u.anisotropyMap,n(u.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=u.specularIntensity,v.specularColor.value.copy(u.specularColor),u.specularColorMap&&(v.specularColorMap.value=u.specularColorMap,n(u.specularColorMap,v.specularColorMapTransform)),u.specularIntensityMap&&(v.specularIntensityMap.value=u.specularIntensityMap,n(u.specularIntensityMap,v.specularIntensityMapTransform))}function g(v,u){u.matcap&&(v.matcap.value=u.matcap)}function x(v,u){const m=e.get(u).light;v.referencePosition.value.setFromMatrixPosition(m.matrixWorld),v.nearDistance.value=m.shadow.camera.near,v.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function xT(t,e,n,i){let r={},s={},o=[];const a=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(m,_){const y=_.program;i.uniformBlockBinding(m,y)}function c(m,_){let y=r[m.id];y===void 0&&(g(m),y=d(m),r[m.id]=y,m.addEventListener("dispose",v));const b=_.program;i.updateUBOMapping(m,b);const T=e.render.frame;s[m.id]!==T&&(f(m),s[m.id]=T)}function d(m){const _=h();m.__bindingPointIndex=_;const y=t.createBuffer(),b=m.__size,T=m.usage;return t.bindBuffer(t.UNIFORM_BUFFER,y),t.bufferData(t.UNIFORM_BUFFER,b,T),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,_,y),y}function h(){for(let m=0;m<a;m++)if(o.indexOf(m)===-1)return o.push(m),m;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(m){const _=r[m.id],y=m.uniforms,b=m.__cache;t.bindBuffer(t.UNIFORM_BUFFER,_);for(let T=0,A=y.length;T<A;T++){const C=Array.isArray(y[T])?y[T]:[y[T]];for(let E=0,S=C.length;E<S;E++){const P=C[E];if(p(P,T,E,b)===!0){const H=P.__offset,O=Array.isArray(P.value)?P.value:[P.value];let j=0;for(let Z=0;Z<O.length;Z++){const W=O[Z],$=x(W);typeof W=="number"||typeof W=="boolean"?(P.__data[0]=W,t.bufferSubData(t.UNIFORM_BUFFER,H+j,P.__data)):W.isMatrix3?(P.__data[0]=W.elements[0],P.__data[1]=W.elements[1],P.__data[2]=W.elements[2],P.__data[3]=0,P.__data[4]=W.elements[3],P.__data[5]=W.elements[4],P.__data[6]=W.elements[5],P.__data[7]=0,P.__data[8]=W.elements[6],P.__data[9]=W.elements[7],P.__data[10]=W.elements[8],P.__data[11]=0):(W.toArray(P.__data,j),j+=$.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,H,P.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function p(m,_,y,b){const T=m.value,A=_+"_"+y;if(b[A]===void 0)return typeof T=="number"||typeof T=="boolean"?b[A]=T:b[A]=T.clone(),!0;{const C=b[A];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return b[A]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function g(m){const _=m.uniforms;let y=0;const b=16;for(let A=0,C=_.length;A<C;A++){const E=Array.isArray(_[A])?_[A]:[_[A]];for(let S=0,P=E.length;S<P;S++){const H=E[S],O=Array.isArray(H.value)?H.value:[H.value];for(let j=0,Z=O.length;j<Z;j++){const W=O[j],$=x(W),L=y%b,Y=L%$.boundary,ee=L+Y;y+=Y,ee!==0&&b-ee<$.storage&&(y+=b-ee),H.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=y,y+=$.storage}}}const T=y%b;return T>0&&(y+=b-T),m.__size=y,m.__cache={},this}function x(m){const _={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(_.boundary=4,_.storage=4):m.isVector2?(_.boundary=8,_.storage=8):m.isVector3||m.isColor?(_.boundary=16,_.storage=12):m.isVector4?(_.boundary=16,_.storage=16):m.isMatrix3?(_.boundary=48,_.storage=48):m.isMatrix4?(_.boundary=64,_.storage=64):m.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",m),_}function v(m){const _=m.target;_.removeEventListener("dispose",v);const y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),t.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function u(){for(const m in r)t.deleteBuffer(r[m]);o=[],r={},s={}}return{bind:l,update:c,dispose:u}}class yT{constructor(e={}){const{canvas:n=lS(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),x=new Int32Array(4);let v=null,u=null;const m=[],_=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pn,this.toneMapping=ar,this.toneMappingExposure=1;const y=this;let b=!1,T=0,A=0,C=null,E=-1,S=null;const P=new lt,H=new lt;let O=null;const j=new We(0);let Z=0,W=n.width,$=n.height,L=1,Y=null,ee=null;const le=new lt(0,0,W,$),we=new lt(0,0,W,$);let et=!1;const X=new sh;let re=!1,ge=!1;const ae=new yt,Le=new yt,Ue=new k,He=new lt,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qe=!1;function Ct(){return C===null?L:1}let F=i;function Cn(w,U){return n.getContext(w,U)}try{const w={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Qf}`),n.addEventListener("webglcontextlost",Q,!1),n.addEventListener("webglcontextrestored",pe,!1),n.addEventListener("webglcontextcreationerror",fe,!1),F===null){const U="webgl2";if(F=Cn(U,w),F===null)throw Cn(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Xe,je,be,ht,Re,R,M,z,K,ne,q,Te,de,_e,$e,se,ve,Pe,De,xe,Ye,ze,ut,D;function ue(){Xe=new TE(F),Xe.init(),ze=new uT(F,Xe),je=new xE(F,Xe,e,ze),be=new aT(F,Xe),je.reverseDepthBuffer&&f&&be.buffers.depth.setReversed(!0),ht=new RE(F),Re=new jw,R=new cT(F,Xe,be,Re,je,ze,ht),M=new SE(y),z=new wE(y),K=new NS(F),ut=new _E(F,K),ne=new AE(F,K,ht,ut),q=new PE(F,ne,K,ht),De=new bE(F,je,R),se=new yE(Re),Te=new Xw(y,M,z,Xe,je,ut,se),de=new vT(y,Re),_e=new Zw,$e=new eT(Xe),Pe=new gE(y,M,z,be,q,p,l),ve=new sT(y,q,je),D=new xT(F,ht,je,be),xe=new vE(F,Xe,ht),Ye=new CE(F,Xe,ht),ht.programs=Te.programs,y.capabilities=je,y.extensions=Xe,y.properties=Re,y.renderLists=_e,y.shadowMap=ve,y.state=be,y.info=ht}ue();const G=new gT(y,F);this.xr=G,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const w=Xe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Xe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(w){w!==void 0&&(L=w,this.setSize(W,$,!1))},this.getSize=function(w){return w.set(W,$)},this.setSize=function(w,U,B=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=w,$=U,n.width=Math.floor(w*L),n.height=Math.floor(U*L),B===!0&&(n.style.width=w+"px",n.style.height=U+"px"),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(W*L,$*L).floor()},this.setDrawingBufferSize=function(w,U,B){W=w,$=U,L=B,n.width=Math.floor(w*B),n.height=Math.floor(U*B),this.setViewport(0,0,w,U)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(le)},this.setViewport=function(w,U,B,V){w.isVector4?le.set(w.x,w.y,w.z,w.w):le.set(w,U,B,V),be.viewport(P.copy(le).multiplyScalar(L).round())},this.getScissor=function(w){return w.copy(we)},this.setScissor=function(w,U,B,V){w.isVector4?we.set(w.x,w.y,w.z,w.w):we.set(w,U,B,V),be.scissor(H.copy(we).multiplyScalar(L).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(w){be.setScissorTest(et=w)},this.setOpaqueSort=function(w){Y=w},this.setTransparentSort=function(w){ee=w},this.getClearColor=function(w){return w.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor.apply(Pe,arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha.apply(Pe,arguments)},this.clear=function(w=!0,U=!0,B=!0){let V=0;if(w){let N=!1;if(C!==null){const oe=C.texture.format;N=oe===rh||oe===ih||oe===nh}if(N){const oe=C.texture.type,he=oe===Ui||oe===Br||oe===Yo||oe===zs||oe===eh||oe===th,Se=Pe.getClearColor(),Me=Pe.getClearAlpha(),Ie=Se.r,ke=Se.g,Ee=Se.b;he?(g[0]=Ie,g[1]=ke,g[2]=Ee,g[3]=Me,F.clearBufferuiv(F.COLOR,0,g)):(x[0]=Ie,x[1]=ke,x[2]=Ee,x[3]=Me,F.clearBufferiv(F.COLOR,0,x))}else V|=F.COLOR_BUFFER_BIT}U&&(V|=F.DEPTH_BUFFER_BIT),B&&(V|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",Q,!1),n.removeEventListener("webglcontextrestored",pe,!1),n.removeEventListener("webglcontextcreationerror",fe,!1),_e.dispose(),$e.dispose(),Re.dispose(),M.dispose(),z.dispose(),q.dispose(),ut.dispose(),D.dispose(),Te.dispose(),G.dispose(),G.removeEventListener("sessionstart",dh),G.removeEventListener("sessionend",fh),mr.stop()};function Q(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const w=ht.autoReset,U=ve.enabled,B=ve.autoUpdate,V=ve.needsUpdate,N=ve.type;ue(),ht.autoReset=w,ve.enabled=U,ve.autoUpdate=B,ve.needsUpdate=V,ve.type=N}function fe(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Fe(w){const U=w.target;U.removeEventListener("dispose",Fe),Tt(U)}function Tt(w){Wt(w),Re.remove(w)}function Wt(w){const U=Re.get(w).programs;U!==void 0&&(U.forEach(function(B){Te.releaseProgram(B)}),w.isShaderMaterial&&Te.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,B,V,N,oe){U===null&&(U=St);const he=N.isMesh&&N.matrixWorld.determinant()<0,Se=U_(w,U,B,V,N);be.setMaterial(V,he);let Me=B.index,Ie=1;if(V.wireframe===!0){if(Me=ne.getWireframeAttribute(B),Me===void 0)return;Ie=2}const ke=B.drawRange,Ee=B.attributes.position;let tt=ke.start*Ie,dt=(ke.start+ke.count)*Ie;oe!==null&&(tt=Math.max(tt,oe.start*Ie),dt=Math.min(dt,(oe.start+oe.count)*Ie)),Me!==null?(tt=Math.max(tt,0),dt=Math.min(dt,Me.count)):Ee!=null&&(tt=Math.max(tt,0),dt=Math.min(dt,Ee.count));const pt=dt-tt;if(pt<0||pt===1/0)return;ut.setup(N,V,Se,B,Me);let sn,nt=xe;if(Me!==null&&(sn=K.get(Me),nt=Ye,nt.setIndex(sn)),N.isMesh)V.wireframe===!0?(be.setLineWidth(V.wireframeLinewidth*Ct()),nt.setMode(F.LINES)):nt.setMode(F.TRIANGLES);else if(N.isLine){let Ae=V.linewidth;Ae===void 0&&(Ae=1),be.setLineWidth(Ae*Ct()),N.isLineSegments?nt.setMode(F.LINES):N.isLineLoop?nt.setMode(F.LINE_LOOP):nt.setMode(F.LINE_STRIP)}else N.isPoints?nt.setMode(F.POINTS):N.isSprite&&nt.setMode(F.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)nt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Xe.get("WEBGL_multi_draw"))nt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Ae=N._multiDrawStarts,hi=N._multiDrawCounts,it=N._multiDrawCount,Bn=Me?K.get(Me).bytesPerElement:1,Wr=Re.get(V).currentProgram.getUniforms();for(let gn=0;gn<it;gn++)Wr.setValue(F,"_gl_DrawID",gn),nt.render(Ae[gn]/Bn,hi[gn])}else if(N.isInstancedMesh)nt.renderInstances(tt,pt,N.count);else if(B.isInstancedBufferGeometry){const Ae=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,hi=Math.min(B.instanceCount,Ae);nt.renderInstances(tt,pt,hi)}else nt.render(tt,pt)};function rt(w,U,B){w.transparent===!0&&w.side===Ei&&w.forceSinglePass===!1?(w.side=hn,w.needsUpdate=!0,sa(w,U,B),w.side=ur,w.needsUpdate=!0,sa(w,U,B),w.side=Ei):sa(w,U,B)}this.compile=function(w,U,B=null){B===null&&(B=w),u=$e.get(B),u.init(U),_.push(u),B.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(u.pushLight(N),N.castShadow&&u.pushShadow(N))}),w!==B&&w.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(u.pushLight(N),N.castShadow&&u.pushShadow(N))}),u.setupLights();const V=new Set;return w.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const oe=N.material;if(oe)if(Array.isArray(oe))for(let he=0;he<oe.length;he++){const Se=oe[he];rt(Se,B,N),V.add(Se)}else rt(oe,B,N),V.add(oe)}),_.pop(),u=null,V},this.compileAsync=function(w,U,B=null){const V=this.compile(w,U,B);return new Promise(N=>{function oe(){if(V.forEach(function(he){Re.get(he).currentProgram.isReady()&&V.delete(he)}),V.size===0){N(w);return}setTimeout(oe,10)}Xe.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let zn=null;function fi(w){zn&&zn(w)}function dh(){mr.stop()}function fh(){mr.start()}const mr=new E_;mr.setAnimationLoop(fi),typeof self<"u"&&mr.setContext(self),this.setAnimationLoop=function(w){zn=w,G.setAnimationLoop(w),w===null?mr.stop():mr.start()},G.addEventListener("sessionstart",dh),G.addEventListener("sessionend",fh),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(U),U=G.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,U,C),u=$e.get(w,_.length),u.init(U),_.push(u),Le.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),X.setFromProjectionMatrix(Le),ge=this.localClippingEnabled,re=se.init(this.clippingPlanes,ge),v=_e.get(w,m.length),v.init(),m.push(v),G.enabled===!0&&G.isPresenting===!0){const oe=y.xr.getDepthSensingMesh();oe!==null&&uc(oe,U,-1/0,y.sortObjects)}uc(w,U,0,y.sortObjects),v.finish(),y.sortObjects===!0&&v.sort(Y,ee),qe=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,qe&&Pe.addToRenderList(v,w),this.info.render.frame++,re===!0&&se.beginShadows();const B=u.state.shadowsArray;ve.render(B,w,U),re===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=v.opaque,N=v.transmissive;if(u.setupLights(),U.isArrayCamera){const oe=U.cameras;if(N.length>0)for(let he=0,Se=oe.length;he<Se;he++){const Me=oe[he];ph(V,N,w,Me)}qe&&Pe.render(w);for(let he=0,Se=oe.length;he<Se;he++){const Me=oe[he];hh(v,w,Me,Me.viewport)}}else N.length>0&&ph(V,N,w,U),qe&&Pe.render(w),hh(v,w,U);C!==null&&(R.updateMultisampleRenderTarget(C),R.updateRenderTargetMipmap(C)),w.isScene===!0&&w.onAfterRender(y,w,U),ut.resetDefaultState(),E=-1,S=null,_.pop(),_.length>0?(u=_[_.length-1],re===!0&&se.setGlobalState(y.clippingPlanes,u.state.camera)):u=null,m.pop(),m.length>0?v=m[m.length-1]:v=null};function uc(w,U,B,V){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)B=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)u.pushLight(w),w.castShadow&&u.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||X.intersectsSprite(w)){V&&He.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Le);const he=q.update(w),Se=w.material;Se.visible&&v.push(w,he,Se,B,He.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||X.intersectsObject(w))){const he=q.update(w),Se=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),He.copy(w.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),He.copy(he.boundingSphere.center)),He.applyMatrix4(w.matrixWorld).applyMatrix4(Le)),Array.isArray(Se)){const Me=he.groups;for(let Ie=0,ke=Me.length;Ie<ke;Ie++){const Ee=Me[Ie],tt=Se[Ee.materialIndex];tt&&tt.visible&&v.push(w,he,tt,B,He.z,Ee)}}else Se.visible&&v.push(w,he,Se,B,He.z,null)}}const oe=w.children;for(let he=0,Se=oe.length;he<Se;he++)uc(oe[he],U,B,V)}function hh(w,U,B,V){const N=w.opaque,oe=w.transmissive,he=w.transparent;u.setupLightsView(B),re===!0&&se.setGlobalState(y.clippingPlanes,B),V&&be.viewport(P.copy(V)),N.length>0&&ra(N,U,B),oe.length>0&&ra(oe,U,B),he.length>0&&ra(he,U,B),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function ph(w,U,B,V){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[V.id]===void 0&&(u.state.transmissionRenderTarget[V.id]=new Hr(1,1,{generateMipmaps:!0,type:Xe.has("EXT_color_buffer_half_float")||Xe.has("EXT_color_buffer_float")?Jo:Ui,minFilter:Dr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qe.workingColorSpace}));const oe=u.state.transmissionRenderTarget[V.id],he=V.viewport||P;oe.setSize(he.z,he.w);const Se=y.getRenderTarget();y.setRenderTarget(oe),y.getClearColor(j),Z=y.getClearAlpha(),Z<1&&y.setClearColor(16777215,.5),y.clear(),qe&&Pe.render(B);const Me=y.toneMapping;y.toneMapping=ar;const Ie=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),u.setupLightsView(V),re===!0&&se.setGlobalState(y.clippingPlanes,V),ra(w,B,V),R.updateMultisampleRenderTarget(oe),R.updateRenderTargetMipmap(oe),Xe.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let Ee=0,tt=U.length;Ee<tt;Ee++){const dt=U[Ee],pt=dt.object,sn=dt.geometry,nt=dt.material,Ae=dt.group;if(nt.side===Ei&&pt.layers.test(V.layers)){const hi=nt.side;nt.side=hn,nt.needsUpdate=!0,mh(pt,B,V,sn,nt,Ae),nt.side=hi,nt.needsUpdate=!0,ke=!0}}ke===!0&&(R.updateMultisampleRenderTarget(oe),R.updateRenderTargetMipmap(oe))}y.setRenderTarget(Se),y.setClearColor(j,Z),Ie!==void 0&&(V.viewport=Ie),y.toneMapping=Me}function ra(w,U,B){const V=U.isScene===!0?U.overrideMaterial:null;for(let N=0,oe=w.length;N<oe;N++){const he=w[N],Se=he.object,Me=he.geometry,Ie=V===null?he.material:V,ke=he.group;Se.layers.test(B.layers)&&mh(Se,U,B,Me,Ie,ke)}}function mh(w,U,B,V,N,oe){w.onBeforeRender(y,U,B,V,N,oe),w.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),N.onBeforeRender(y,U,B,V,w,oe),N.transparent===!0&&N.side===Ei&&N.forceSinglePass===!1?(N.side=hn,N.needsUpdate=!0,y.renderBufferDirect(B,U,V,N,w,oe),N.side=ur,N.needsUpdate=!0,y.renderBufferDirect(B,U,V,N,w,oe),N.side=Ei):y.renderBufferDirect(B,U,V,N,w,oe),w.onAfterRender(y,U,B,V,N,oe)}function sa(w,U,B){U.isScene!==!0&&(U=St);const V=Re.get(w),N=u.state.lights,oe=u.state.shadowsArray,he=N.state.version,Se=Te.getParameters(w,N.state,oe,U,B),Me=Te.getProgramCacheKey(Se);let Ie=V.programs;V.environment=w.isMeshStandardMaterial?U.environment:null,V.fog=U.fog,V.envMap=(w.isMeshStandardMaterial?z:M).get(w.envMap||V.environment),V.envMapRotation=V.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,Ie===void 0&&(w.addEventListener("dispose",Fe),Ie=new Map,V.programs=Ie);let ke=Ie.get(Me);if(ke!==void 0){if(V.currentProgram===ke&&V.lightsStateVersion===he)return _h(w,Se),ke}else Se.uniforms=Te.getUniforms(w),w.onBeforeCompile(Se,y),ke=Te.acquireProgram(Se,Me),Ie.set(Me,ke),V.uniforms=Se.uniforms;const Ee=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ee.clippingPlanes=se.uniform),_h(w,Se),V.needsLights=F_(w),V.lightsStateVersion=he,V.needsLights&&(Ee.ambientLightColor.value=N.state.ambient,Ee.lightProbe.value=N.state.probe,Ee.directionalLights.value=N.state.directional,Ee.directionalLightShadows.value=N.state.directionalShadow,Ee.spotLights.value=N.state.spot,Ee.spotLightShadows.value=N.state.spotShadow,Ee.rectAreaLights.value=N.state.rectArea,Ee.ltc_1.value=N.state.rectAreaLTC1,Ee.ltc_2.value=N.state.rectAreaLTC2,Ee.pointLights.value=N.state.point,Ee.pointLightShadows.value=N.state.pointShadow,Ee.hemisphereLights.value=N.state.hemi,Ee.directionalShadowMap.value=N.state.directionalShadowMap,Ee.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Ee.spotShadowMap.value=N.state.spotShadowMap,Ee.spotLightMatrix.value=N.state.spotLightMatrix,Ee.spotLightMap.value=N.state.spotLightMap,Ee.pointShadowMap.value=N.state.pointShadowMap,Ee.pointShadowMatrix.value=N.state.pointShadowMatrix),V.currentProgram=ke,V.uniformsList=null,ke}function gh(w){if(w.uniformsList===null){const U=w.currentProgram.getUniforms();w.uniformsList=fl.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function _h(w,U){const B=Re.get(w);B.outputColorSpace=U.outputColorSpace,B.batching=U.batching,B.batchingColor=U.batchingColor,B.instancing=U.instancing,B.instancingColor=U.instancingColor,B.instancingMorph=U.instancingMorph,B.skinning=U.skinning,B.morphTargets=U.morphTargets,B.morphNormals=U.morphNormals,B.morphColors=U.morphColors,B.morphTargetsCount=U.morphTargetsCount,B.numClippingPlanes=U.numClippingPlanes,B.numIntersection=U.numClipIntersection,B.vertexAlphas=U.vertexAlphas,B.vertexTangents=U.vertexTangents,B.toneMapping=U.toneMapping}function U_(w,U,B,V,N){U.isScene!==!0&&(U=St),R.resetTextureUnits();const oe=U.fog,he=V.isMeshStandardMaterial?U.environment:null,Se=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Xs,Me=(V.isMeshStandardMaterial?z:M).get(V.envMap||he),Ie=V.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,ke=!!B.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ee=!!B.morphAttributes.position,tt=!!B.morphAttributes.normal,dt=!!B.morphAttributes.color;let pt=ar;V.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(pt=y.toneMapping);const sn=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,nt=sn!==void 0?sn.length:0,Ae=Re.get(V),hi=u.state.lights;if(re===!0&&(ge===!0||w!==S)){const Rn=w===S&&V.id===E;se.setState(V,w,Rn)}let it=!1;V.version===Ae.__version?(Ae.needsLights&&Ae.lightsStateVersion!==hi.state.version||Ae.outputColorSpace!==Se||N.isBatchedMesh&&Ae.batching===!1||!N.isBatchedMesh&&Ae.batching===!0||N.isBatchedMesh&&Ae.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Ae.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Ae.instancing===!1||!N.isInstancedMesh&&Ae.instancing===!0||N.isSkinnedMesh&&Ae.skinning===!1||!N.isSkinnedMesh&&Ae.skinning===!0||N.isInstancedMesh&&Ae.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ae.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ae.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ae.instancingMorph===!1&&N.morphTexture!==null||Ae.envMap!==Me||V.fog===!0&&Ae.fog!==oe||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==se.numPlanes||Ae.numIntersection!==se.numIntersection)||Ae.vertexAlphas!==Ie||Ae.vertexTangents!==ke||Ae.morphTargets!==Ee||Ae.morphNormals!==tt||Ae.morphColors!==dt||Ae.toneMapping!==pt||Ae.morphTargetsCount!==nt)&&(it=!0):(it=!0,Ae.__version=V.version);let Bn=Ae.currentProgram;it===!0&&(Bn=sa(V,U,N));let Wr=!1,gn=!1,qs=!1;const mt=Bn.getUniforms(),ti=Ae.uniforms;if(be.useProgram(Bn.program)&&(Wr=!0,gn=!0,qs=!0),V.id!==E&&(E=V.id,gn=!0),Wr||S!==w){be.buffers.depth.getReversed()?(ae.copy(w.projectionMatrix),uS(ae),dS(ae),mt.setValue(F,"projectionMatrix",ae)):mt.setValue(F,"projectionMatrix",w.projectionMatrix),mt.setValue(F,"viewMatrix",w.matrixWorldInverse);const Fi=mt.map.cameraPosition;Fi!==void 0&&Fi.setValue(F,Ue.setFromMatrixPosition(w.matrixWorld)),je.logarithmicDepthBuffer&&mt.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&mt.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,gn=!0,qs=!0)}if(N.isSkinnedMesh){mt.setOptional(F,N,"bindMatrix"),mt.setOptional(F,N,"bindMatrixInverse");const Rn=N.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),mt.setValue(F,"boneTexture",Rn.boneTexture,R))}N.isBatchedMesh&&(mt.setOptional(F,N,"batchingTexture"),mt.setValue(F,"batchingTexture",N._matricesTexture,R),mt.setOptional(F,N,"batchingIdTexture"),mt.setValue(F,"batchingIdTexture",N._indirectTexture,R),mt.setOptional(F,N,"batchingColorTexture"),N._colorsTexture!==null&&mt.setValue(F,"batchingColorTexture",N._colorsTexture,R));const $s=B.morphAttributes;if(($s.position!==void 0||$s.normal!==void 0||$s.color!==void 0)&&De.update(N,B,Bn),(gn||Ae.receiveShadow!==N.receiveShadow)&&(Ae.receiveShadow=N.receiveShadow,mt.setValue(F,"receiveShadow",N.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(ti.envMap.value=Me,ti.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&U.environment!==null&&(ti.envMapIntensity.value=U.environmentIntensity),gn&&(mt.setValue(F,"toneMappingExposure",y.toneMappingExposure),Ae.needsLights&&N_(ti,qs),oe&&V.fog===!0&&de.refreshFogUniforms(ti,oe),de.refreshMaterialUniforms(ti,V,L,$,u.state.transmissionRenderTarget[w.id]),fl.upload(F,gh(Ae),ti,R)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(fl.upload(F,gh(Ae),ti,R),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&mt.setValue(F,"center",N.center),mt.setValue(F,"modelViewMatrix",N.modelViewMatrix),mt.setValue(F,"normalMatrix",N.normalMatrix),mt.setValue(F,"modelMatrix",N.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const Rn=V.uniformsGroups;for(let Fi=0,ki=Rn.length;Fi<ki;Fi++){const vh=Rn[Fi];D.update(vh,Bn),D.bind(vh,Bn)}}return Bn}function N_(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function F_(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(w,U,B){Re.get(w.texture).__webglTexture=U,Re.get(w.depthTexture).__webglTexture=B;const V=Re.get(w);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=B===void 0,V.__autoAllocateDepthBuffer||Xe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,U){const B=Re.get(w);B.__webglFramebuffer=U,B.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,B=0){C=w,T=U,A=B;let V=!0,N=null,oe=!1,he=!1;if(w){const Me=Re.get(w);if(Me.__useDefaultFramebuffer!==void 0)be.bindFramebuffer(F.FRAMEBUFFER,null),V=!1;else if(Me.__webglFramebuffer===void 0)R.setupRenderTarget(w);else if(Me.__hasExternalTextures)R.rebindTextures(w,Re.get(w.texture).__webglTexture,Re.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ee=w.depthTexture;if(Me.__boundDepthTexture!==Ee){if(Ee!==null&&Re.has(Ee)&&(w.width!==Ee.image.width||w.height!==Ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(w)}}const Ie=w.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(he=!0);const ke=Re.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ke[U])?N=ke[U][B]:N=ke[U],oe=!0):w.samples>0&&R.useMultisampledRTT(w)===!1?N=Re.get(w).__webglMultisampledFramebuffer:Array.isArray(ke)?N=ke[B]:N=ke,P.copy(w.viewport),H.copy(w.scissor),O=w.scissorTest}else P.copy(le).multiplyScalar(L).floor(),H.copy(we).multiplyScalar(L).floor(),O=et;if(be.bindFramebuffer(F.FRAMEBUFFER,N)&&V&&be.drawBuffers(w,N),be.viewport(P),be.scissor(H),be.setScissorTest(O),oe){const Me=Re.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,Me.__webglTexture,B)}else if(he){const Me=Re.get(w.texture),Ie=U||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Me.__webglTexture,B||0,Ie)}E=-1},this.readRenderTargetPixels=function(w,U,B,V,N,oe,he){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Re.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&he!==void 0&&(Se=Se[he]),Se){be.bindFramebuffer(F.FRAMEBUFFER,Se);try{const Me=w.texture,Ie=Me.format,ke=Me.type;if(!je.textureFormatReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!je.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-V&&B>=0&&B<=w.height-N&&F.readPixels(U,B,V,N,ze.convert(Ie),ze.convert(ke),oe)}finally{const Me=C!==null?Re.get(C).__webglFramebuffer:null;be.bindFramebuffer(F.FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(w,U,B,V,N,oe,he){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Re.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&he!==void 0&&(Se=Se[he]),Se){const Me=w.texture,Ie=Me.format,ke=Me.type;if(!je.textureFormatReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!je.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=w.width-V&&B>=0&&B<=w.height-N){be.bindFramebuffer(F.FRAMEBUFFER,Se);const Ee=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ee),F.bufferData(F.PIXEL_PACK_BUFFER,oe.byteLength,F.STREAM_READ),F.readPixels(U,B,V,N,ze.convert(Ie),ze.convert(ke),0);const tt=C!==null?Re.get(C).__webglFramebuffer:null;be.bindFramebuffer(F.FRAMEBUFFER,tt);const dt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await cS(F,dt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ee),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,oe),F.deleteBuffer(Ee),F.deleteSync(dt),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,U=null,B=0){w.isTexture!==!0&&(xo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,w=arguments[1]);const V=Math.pow(2,-B),N=Math.floor(w.image.width*V),oe=Math.floor(w.image.height*V),he=U!==null?U.x:0,Se=U!==null?U.y:0;R.setTexture2D(w,0),F.copyTexSubImage2D(F.TEXTURE_2D,B,0,0,he,Se,N,oe),be.unbindTexture()},this.copyTextureToTexture=function(w,U,B=null,V=null,N=0){w.isTexture!==!0&&(xo("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,w=arguments[1],U=arguments[2],N=arguments[3]||0,B=null);let oe,he,Se,Me,Ie,ke,Ee,tt,dt;const pt=w.isCompressedTexture?w.mipmaps[N]:w.image;B!==null?(oe=B.max.x-B.min.x,he=B.max.y-B.min.y,Se=B.isBox3?B.max.z-B.min.z:1,Me=B.min.x,Ie=B.min.y,ke=B.isBox3?B.min.z:0):(oe=pt.width,he=pt.height,Se=pt.depth||1,Me=0,Ie=0,ke=0),V!==null?(Ee=V.x,tt=V.y,dt=V.z):(Ee=0,tt=0,dt=0);const sn=ze.convert(U.format),nt=ze.convert(U.type);let Ae;U.isData3DTexture?(R.setTexture3D(U,0),Ae=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(R.setTexture2DArray(U,0),Ae=F.TEXTURE_2D_ARRAY):(R.setTexture2D(U,0),Ae=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);const hi=F.getParameter(F.UNPACK_ROW_LENGTH),it=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Bn=F.getParameter(F.UNPACK_SKIP_PIXELS),Wr=F.getParameter(F.UNPACK_SKIP_ROWS),gn=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,pt.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,pt.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Me),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ie),F.pixelStorei(F.UNPACK_SKIP_IMAGES,ke);const qs=w.isDataArrayTexture||w.isData3DTexture,mt=U.isDataArrayTexture||U.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){const ti=Re.get(w),$s=Re.get(U),Rn=Re.get(ti.__renderTarget),Fi=Re.get($s.__renderTarget);be.bindFramebuffer(F.READ_FRAMEBUFFER,Rn.__webglFramebuffer),be.bindFramebuffer(F.DRAW_FRAMEBUFFER,Fi.__webglFramebuffer);for(let ki=0;ki<Se;ki++)qs&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Re.get(w).__webglTexture,N,ke+ki),w.isDepthTexture?(mt&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Re.get(U).__webglTexture,N,dt+ki),F.blitFramebuffer(Me,Ie,oe,he,Ee,tt,oe,he,F.DEPTH_BUFFER_BIT,F.NEAREST)):mt?F.copyTexSubImage3D(Ae,N,Ee,tt,dt+ki,Me,Ie,oe,he):F.copyTexSubImage2D(Ae,N,Ee,tt,dt+ki,Me,Ie,oe,he);be.bindFramebuffer(F.READ_FRAMEBUFFER,null),be.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else mt?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(Ae,N,Ee,tt,dt,oe,he,Se,sn,nt,pt.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(Ae,N,Ee,tt,dt,oe,he,Se,sn,pt.data):F.texSubImage3D(Ae,N,Ee,tt,dt,oe,he,Se,sn,nt,pt):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,N,Ee,tt,oe,he,sn,nt,pt.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,N,Ee,tt,pt.width,pt.height,sn,pt.data):F.texSubImage2D(F.TEXTURE_2D,N,Ee,tt,oe,he,sn,nt,pt);F.pixelStorei(F.UNPACK_ROW_LENGTH,hi),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,it),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Bn),F.pixelStorei(F.UNPACK_SKIP_ROWS,Wr),F.pixelStorei(F.UNPACK_SKIP_IMAGES,gn),N===0&&U.generateMipmaps&&F.generateMipmap(Ae),be.unbindTexture()},this.copyTextureToTexture3D=function(w,U,B=null,V=null,N=0){return w.isTexture!==!0&&(xo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,V=arguments[1]||null,w=arguments[2],U=arguments[3],N=arguments[4]||0),xo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,U,B,V,N)},this.initRenderTarget=function(w){Re.get(w).__webglFramebuffer===void 0&&R.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?R.setTextureCube(w,0):w.isData3DTexture?R.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?R.setTexture2DArray(w,0):R.setTexture2D(w,0),be.unbindTexture()},this.resetState=function(){T=0,A=0,C=null,be.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorspace=Qe._getDrawingBufferColorSpace(e),n.unpackColorSpace=Qe._getUnpackColorSpace()}}class ah{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new We(e),this.density=n}clone(){return new ah(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ST extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class P_ extends Ys{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const zl=new k,Bl=new k,bm=new yt,fo=new m_,Xa=new sc,pu=new k,Pm=new k;class MT extends Bt{constructor(e=new On,n=new P_){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let r=1,s=n.count;r<s;r++)zl.fromBufferAttribute(n,r-1),Bl.fromBufferAttribute(n,r),i[r]=i[r-1],i[r]+=zl.distanceTo(Bl);e.setAttribute("lineDistance",new mn(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Xa.copy(i.boundingSphere),Xa.applyMatrix4(r),Xa.radius+=s,e.ray.intersectsSphere(Xa)===!1)return;bm.copy(r).invert(),fo.copy(e.ray).applyMatrix4(bm);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,d=i.index,f=i.attributes.position;if(d!==null){const p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=p,v=g-1;x<v;x+=c){const u=d.getX(x),m=d.getX(x+1),_=ja(this,e,fo,l,u,m);_&&n.push(_)}if(this.isLineLoop){const x=d.getX(g-1),v=d.getX(p),u=ja(this,e,fo,l,x,v);u&&n.push(u)}}else{const p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=p,v=g-1;x<v;x+=c){const u=ja(this,e,fo,l,x,x+1);u&&n.push(u)}if(this.isLineLoop){const x=ja(this,e,fo,l,g-1,p);x&&n.push(x)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function ja(t,e,n,i,r,s){const o=t.geometry.attributes.position;if(zl.fromBufferAttribute(o,r),Bl.fromBufferAttribute(o,s),n.distanceSqToSegment(zl,Bl,pu,Pm)>i)return;pu.applyMatrix4(t.matrixWorld);const l=e.ray.origin.distanceTo(pu);if(!(l<e.near||l>e.far))return{distance:l,point:Pm.clone().applyMatrix4(t.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:t}}class lh extends On{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};const s=[],o=[];a(r),c(i),d(),this.setAttribute("position",new mn(s,3)),this.setAttribute("normal",new mn(s.slice(),3)),this.setAttribute("uv",new mn(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(m){const _=new k,y=new k,b=new k;for(let T=0;T<n.length;T+=3)p(n[T+0],_),p(n[T+1],y),p(n[T+2],b),l(_,y,b,m)}function l(m,_,y,b){const T=b+1,A=[];for(let C=0;C<=T;C++){A[C]=[];const E=m.clone().lerp(y,C/T),S=_.clone().lerp(y,C/T),P=T-C;for(let H=0;H<=P;H++)H===0&&C===T?A[C][H]=E:A[C][H]=E.clone().lerp(S,H/P)}for(let C=0;C<T;C++)for(let E=0;E<2*(T-C)-1;E++){const S=Math.floor(E/2);E%2===0?(f(A[C][S+1]),f(A[C+1][S]),f(A[C][S])):(f(A[C][S+1]),f(A[C+1][S+1]),f(A[C+1][S]))}}function c(m){const _=new k;for(let y=0;y<s.length;y+=3)_.x=s[y+0],_.y=s[y+1],_.z=s[y+2],_.normalize().multiplyScalar(m),s[y+0]=_.x,s[y+1]=_.y,s[y+2]=_.z}function d(){const m=new k;for(let _=0;_<s.length;_+=3){m.x=s[_+0],m.y=s[_+1],m.z=s[_+2];const y=v(m)/2/Math.PI+.5,b=u(m)/Math.PI+.5;o.push(y,1-b)}g(),h()}function h(){for(let m=0;m<o.length;m+=6){const _=o[m+0],y=o[m+2],b=o[m+4],T=Math.max(_,y,b),A=Math.min(_,y,b);T>.9&&A<.1&&(_<.2&&(o[m+0]+=1),y<.2&&(o[m+2]+=1),b<.2&&(o[m+4]+=1))}}function f(m){s.push(m.x,m.y,m.z)}function p(m,_){const y=m*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function g(){const m=new k,_=new k,y=new k,b=new k,T=new Ze,A=new Ze,C=new Ze;for(let E=0,S=0;E<s.length;E+=9,S+=6){m.set(s[E+0],s[E+1],s[E+2]),_.set(s[E+3],s[E+4],s[E+5]),y.set(s[E+6],s[E+7],s[E+8]),T.set(o[S+0],o[S+1]),A.set(o[S+2],o[S+3]),C.set(o[S+4],o[S+5]),b.copy(m).add(_).add(y).divideScalar(3);const P=v(b);x(T,S+0,m,P),x(A,S+2,_,P),x(C,S+4,y,P)}}function x(m,_,y,b){b<0&&m.x===1&&(o[_]=m.x-1),y.x===0&&y.z===0&&(o[_]=b/2/Math.PI+.5)}function v(m){return Math.atan2(m.z,-m.x)}function u(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lh(e.vertices,e.indices,e.radius,e.details)}}class lc extends lh{constructor(e=1,n=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,n),this.type="OctahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new lc(e.radius,e.detail)}}class ch extends On{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const d=[],h=new k,f=new k,p=[],g=[],x=[],v=[];for(let u=0;u<=i;u++){const m=[],_=u/i;let y=0;u===0&&o===0?y=.5/n:u===i&&l===Math.PI&&(y=-.5/n);for(let b=0;b<=n;b++){const T=b/n;h.x=-e*Math.cos(r+T*s)*Math.sin(o+_*a),h.y=e*Math.cos(o+_*a),h.z=e*Math.sin(r+T*s)*Math.sin(o+_*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),v.push(T+y,1-_),m.push(c++)}d.push(m)}for(let u=0;u<i;u++)for(let m=0;m<n;m++){const _=d[u][m+1],y=d[u][m],b=d[u+1][m],T=d[u+1][m+1];(u!==0||o>0)&&p.push(_,y,T),(u!==i-1||l<Math.PI)&&p.push(y,b,T)}this.setIndex(p),this.setAttribute("position",new mn(g,3)),this.setAttribute("normal",new mn(x,3)),this.setAttribute("uv",new mn(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ch(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ne extends Ys{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=u_,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class uh extends Bt{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}}class ET extends uh{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}}const mu=new yt,Lm=new k,Dm=new k;class L_{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ze(512,512),this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sh,this._frameExtents=new Ze(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera,i=this.matrix;Lm.setFromMatrixPosition(e.matrixWorld),n.position.copy(Lm),Dm.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(Dm),n.updateMatrixWorld(),mu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mu),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(mu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Im=new yt,ho=new k,gu=new k;class wT extends L_{constructor(){super(new Sn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ze(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,n=0){const i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),ho.setFromMatrixPosition(e.matrixWorld),i.position.copy(ho),gu.copy(i.position),gu.add(this._cubeDirections[n]),i.up.copy(this._cubeUps[n]),i.lookAt(gu),i.updateMatrixWorld(),r.makeTranslation(-ho.x,-ho.y,-ho.z),Im.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Im)}}class Ya extends uh{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new wT}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class TT extends L_{constructor(){super(new w_(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class AT extends uh{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new TT}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Qf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Qf);function Ve(t,e,n){return t<e?e:t>n?n:t}function Kt(t,e,n){return t+(e-t)*n}function Rs(t){let e=t;for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;return e}function po(t,e,n){const i=Rs(e-t);return Rs(t+i*n)}function nf(t,e,n,i){return Math.hypot(n-t,i-e)}function Ot(t,e){return Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z)}function ia(t){const e=Math.hypot(t.x,t.y,t.z);return e<1e-8?{x:0,y:0,z:-1}:{x:t.x/e,y:t.y/e,z:t.z/e}}function CT(t,e){const n=Math.cos(e);return{x:-Math.sin(t)*n,y:Math.sin(e),z:-Math.cos(t)*n}}function Za(t,e,n){const i=Math.hypot(t,n),r=Math.atan2(-t,-n),s=Math.atan2(e,Math.max(1e-5,i));return{yaw:r,pitch:s}}function D_(t,e,n){if(e<t.minX||e>t.maxX||n<t.minZ||n>t.maxZ)return null;const i=t.axis==="x"?(e-t.minX)/Math.max(1e-5,t.maxX-t.minX):(n-t.minZ)/Math.max(1e-5,t.maxZ-t.minZ),r=t.highAtMax?Ve(i,0,1):Ve(1-i,0,1);return Kt(t.yMin,t.yMax,r)}function RT(t,e,n,i){const r=(i.minX+i.maxX)*.5,s=(i.minZ+i.maxZ)*.5,o=(i.maxX-i.minX)*.5,a=(i.maxZ-i.minZ)*.5;if(!i.yaw){const C=Ve(t,i.minX,i.maxX),E=Ve(e,i.minZ,i.maxZ),S=t-C,P=e-E,H=S*S+P*P;if(H>=n*n)return null;const O=Math.sqrt(H);if(O>1e-6){const Y=n-O;return{px:S/O*Y,pz:P/O*Y}}const j=t-i.minX,Z=i.maxX-t,W=e-i.minZ,$=i.maxZ-e,L=Math.min(j,Z,W,$);return L===j?{px:-(j+n),pz:0}:L===Z?{px:Z+n,pz:0}:L===W?{px:0,pz:-(W+n)}:{px:0,pz:$+n}}const l=Math.cos(-i.yaw),c=Math.sin(-i.yaw),d=t-r,h=e-s,f=d*l-h*c,p=d*c+h*l,g=Ve(f,-o,o),x=Ve(p,-a,a),v=f-g,u=p-x,m=v*v+u*u;if(m>=n*n)return null;let _=0,y=0;const b=Math.sqrt(m);if(b>1e-6){const C=n-b;_=v/b*C,y=u/b*C}else{const C=o-Math.abs(f),E=a-Math.abs(p);C<E?_=(f>=0?1:-1)*(C+n):y=(p>=0?1:-1)*(E+n)}const T=Math.cos(i.yaw),A=Math.sin(i.yaw);return{px:_*T-y*A,pz:_*A+y*T}}function cc(t,e,n,i){if(!i.yaw){let m=0,_=n,y=0,b=0,T=0;const A=[[t.x,e.x,i.minX,i.maxX,0],[t.y,e.y,i.minY,i.maxY,1],[t.z,e.z,i.minZ,i.maxZ,2]];for(const[C,E,S,P,H]of A)if(Math.abs(E)<1e-8){if(C<S||C>P)return null}else{const O=1/E;let j=(S-C)*O,Z=(P-C)*O,W=-1;if(j>Z){const $=j;j=Z,Z=$,W=1}if(j>m&&(m=j,y=H===0?W:0,b=H===1?W:0,T=H===2?W:0),Z<_&&(_=Z),m>_)return null}return m<=0||m>n?null:{distance:m,point:{x:t.x+e.x*m,y:t.y+e.y*m,z:t.z+e.z*m},normal:{x:y,y:b,z:T}}}const r=(i.minX+i.maxX)*.5,s=(i.minZ+i.maxZ)*.5,o=(i.maxX-i.minX)*.5,a=(i.maxZ-i.minZ)*.5,l=Math.cos(-i.yaw),c=Math.sin(-i.yaw),d=t.x-r,h=t.z-s,f={x:d*l-h*c,y:t.y,z:d*c+h*l},p={x:e.x*l-e.z*c,y:e.y,z:e.x*c+e.z*l},g={id:i.id,minX:-o,maxX:o,minY:i.minY,maxY:i.maxY,minZ:-a,maxZ:a,material:i.material},x=cc(f,p,n,g);if(!x)return null;const v=Math.cos(i.yaw),u=Math.sin(i.yaw);return{distance:x.distance,point:{x:t.x+e.x*x.distance,y:t.y+e.y*x.distance,z:t.z+e.z*x.distance},normal:{x:x.normal.x*v-x.normal.z*u,y:x.normal.y,z:x.normal.x*u+x.normal.z*v}}}function bT(t,e,n,i){const r=Math.min(i.yMin,i.yMax)-2,s={id:i.id,minX:i.minX,maxX:i.maxX,minY:r,maxY:Math.max(i.yMin,i.yMax),minZ:i.minZ,maxZ:i.maxZ,material:i.material},o=cc(t,e,n,s);if(!o)return null;const a=i.axis==="x"?Math.max(1e-5,i.maxX-i.minX):Math.max(1e-5,i.maxZ-i.minZ),l=(i.highAtMax?1:-1)*(i.yMax-i.yMin)/a,c=i.axis==="x"?i.minX:i.minZ,d=i.highAtMax?i.yMin:i.yMax,h=i.axis==="x"?t.x:t.z,f=i.axis==="x"?e.x:e.z,p=e.y-l*f;if(Math.abs(p)>1e-6){const x=(d+l*(h-c)-t.y)/p;if(x>0&&x<=n){const v=t.x+e.x*x,u=t.y+e.y*x,m=t.z+e.z*x;if(v>=i.minX-1e-4&&v<=i.maxX+1e-4&&m>=i.minZ-1e-4&&m<=i.maxZ+1e-4){const _=ia({x:i.axis==="x"?-l:0,y:1,z:i.axis==="z"?-l:0});return{distance:x,point:{x:v,y:u,z:m},normal:_}}}}const g=D_(i,o.point.x,o.point.z);return g!==null&&o.point.y<=g+.02?o:null}function oi(t,e){return t+Math.random()*(e-t)}class PT{constructor(e,n){J(this,"nav");J(this,"physics");J(this,"roundTargetSite","A");this.nav=e,this.physics=n}assignRoundRoles(e,n){this.roundTargetSite=(n+Math.floor(Math.random()*2))%2===0?"A":"B";const i=["a_site_goose","long_a_mid","ct_mid_center","b_site_plat","b_site_car"],r=["a_site_plant","a_site_goose","a_ramp_top","a_short_exit","a_site_sw"],s=["b_site_plant","b_site_plat","b_site_north","b_site_car","b_doors_inside"];let o=0,a=0;for(const l of e){if(l.bot.targetEnemyId=null,l.bot.lastEnemySeenPos=null,l.bot.lastEnemySeenAt=-10,l.bot.reactionReadyAt=0,l.bot.burstCounter=0,l.bot.burstCooldownUntil=0,l.bot.strafeDir=Math.random()<.5?-1:1,l.bot.strafeTimer=.8+Math.random()*.7,l.bot.stuckTimer=0,l.bot.lastProgressPos={...l.position},l.bot.repathAt=0,l.bot.noiseOffset=Math.random()*100+1,l.team==="CT"){const c=i[o%i.length];o++,l.bot.intent="HOLD",l.bot.targetSite=c.startsWith("b_")?"B":"A",l.bot.assignedNodeId=c}else{const c=this.roundTargetSite==="A"?r:s,d=c[a%c.length];a++,l.bot.intent="PUSH_SITE",l.bot.targetSite=this.roundTargetSite,l.bot.assignedNodeId=l.hasC4?this.roundTargetSite==="A"?"a_site_plant":"b_site_plant":d}l.bot.path=[],l.bot.pathIndex=0}}updateBot(e,n,i,r,s,o,a){var y,b;const l={wishX:0,wishZ:0,maxSpeed:0,jump:!1,crouch:!1};if(!e.alive||a)return{move:l,fire:!1,reload:!1,wantPlant:!1,wantDefuse:!1,switchSlot:null,wantScope:0};const c=this.chooseWeaponSlot(e),d=this.updatePerception(e,n,s);this.updateIntent(e,n,i,r,s);const h=e.activeSlot==="c4"?_t[((y=e.inventory.secondary)==null?void 0:y.weaponId)??"glock"]:_t[((b=e.inventory[e.activeSlot])==null?void 0:b.weaponId)??"knife"],f=e.activeSlot==="c4"?null:e.inventory[e.activeSlot],p=f!==null&&!h.isMelee&&f.ammoInMag===0&&f.ammoReserve>0,g=f!==null&&!h.isMelee&&!d&&f.ammoInMag<=Math.floor(h.magSize*.25)&&f.ammoReserve>0;if(e.bot.intent==="PLANT_C4"&&e.hasC4&&i.state!=="planted"&&this.physics.getPlantZoneAt(e.position))return e.pitch=Kt(e.pitch,-.25,.15),{move:l,fire:!1,reload:!1,wantPlant:!0,wantDefuse:!1,switchSlot:e.activeSlot!=="c4"?"c4":null,wantScope:0};if(e.bot.intent==="DEFUSE_C4"&&i.state==="planted"&&Ot(e.position,i.position)<=ot.C4_INTERACT_RADIUS-.15){const A=Za(i.position.x-e.position.x,i.position.y-(e.position.y+Ke.STAND_EYE_HEIGHT),i.position.z-e.position.z);return e.yaw=po(e.yaw,A.yaw,.2),e.pitch=Kt(e.pitch,Ve(A.pitch,-1.1,.8),.2),{move:l,fire:!1,reload:!1,wantPlant:!1,wantDefuse:!0,switchSlot:e.activeSlot==="c4"?"secondary":null,wantScope:0}}const x=this.getGoalPosition(e,i,r,s),v=e.bot.intent==="ENGAGE"&&d?h.isMelee?1.4:7.5:e.bot.intent==="HOLD"||e.bot.intent==="GUARD_C4"?1.1:.9,u=this.computeSteering(e,x,v,d!==null,h.moveSpeedMult,s,o);let m=!1,_=0;if(d){const T=d.crouching?.92:1.38,A=d.position.x,C=d.position.y+T,E=d.position.z,S=e.position.y+(e.crouching?Ke.CROUCH_EYE_HEIGHT:Ke.STAND_EYE_HEIGHT),{yaw:P,pitch:H}=Za(A-e.position.x,C-S,E-e.position.z),O=Ve(o*8.5,0,1);e.yaw=po(e.yaw,P,O),e.pitch=Kt(e.pitch,Ve(H,-1.2,1.2),O);const j=Math.abs(Rs(P-e.yaw)),Z=Math.abs(H-e.pitch),W=Ot(e.position,d.position);if(h.id==="awp"&&W>10&&(_=1),s>=e.bot.reactionReadyAt&&s>=e.reloadingUntil&&j<.22&&Z<.22&&(!h.isMelee||W<=h.range+.35)&&s>=e.bot.burstCooldownUntil){m=!0,e.bot.burstCounter++;const $=h.isAutomatic?4:1;e.bot.burstCounter>=$&&(e.bot.burstCounter=0,e.bot.burstCooldownUntil=s+(h.isAutomatic?oi(.2,.38):oi(.08,.18)))}}else if(e.bot.lastEnemySeenPos&&s-e.bot.lastEnemySeenAt<3){const T=e.position.y+Ke.STAND_EYE_HEIGHT,{yaw:A,pitch:C}=Za(e.bot.lastEnemySeenPos.x-e.position.x,e.bot.lastEnemySeenPos.y+1.3-T,e.bot.lastEnemySeenPos.z-e.position.z);e.yaw=po(e.yaw,A,Ve(o*5,0,1)),e.pitch=Kt(e.pitch,Ve(C,-.8,.8),Ve(o*5,0,1))}else if(Math.hypot(u.wishX,u.wishZ)>.1){const A=Math.atan2(-u.wishX,-u.wishZ);e.yaw=po(e.yaw,A,Ve(o*6.5,0,1)),e.pitch=Kt(e.pitch,0,Ve(o*5,0,1))}else{const A=this.getWatchFocusForHold(e),{yaw:C}=Za(A.x-e.position.x,0,A.z-e.position.z);e.yaw=po(e.yaw,C,Ve(o*3.5,0,1)),e.pitch=Kt(e.pitch,0,Ve(o*4,0,1))}return{move:u,fire:m,reload:p||g,wantPlant:!1,wantDefuse:!1,switchSlot:c,wantScope:_}}chooseWeaponSlot(e){const n=e.inventory.primary,i=e.inventory.secondary;return n&&(n.ammoInMag>0||n.ammoReserve>0)?e.activeSlot!=="primary"?"primary":null:i&&(i.ammoInMag>0||i.ammoReserve>0)?e.activeSlot!=="secondary"?"secondary":null:e.activeSlot!=="melee"?"melee":null}updatePerception(e,n,i){const r={x:e.position.x,y:e.position.y+(e.crouching?Ke.CROUCH_EYE_HEIGHT:Ke.STAND_EYE_HEIGHT),z:e.position.z},s=-Math.sin(e.yaw),o=-Math.cos(e.yaw);let a=null,l=1/0;for(const c of n){if(!c.alive||c.team===e.team)continue;const d=c.position.x-e.position.x,h=c.position.z-e.position.z,f=Math.hypot(d,h);if(f>78)continue;const p=f>.01?d/f:s,g=f>.01?h/f:o,x=s*p+o*g,v=i<c.muzzleFlashUntil+.5&&f<30;if(x<.32&&f>6&&!v)continue;const u={x:c.position.x,y:c.position.y+(c.crouching?.85:1.25),z:c.position.z},m={x:c.position.x,y:c.position.y+(c.crouching?1.05:1.54),z:c.position.z};if(this.physics.hasLineOfSight(r,u)||this.physics.hasLineOfSight(r,m)){c.spottedByEnemyUntil=Math.max(c.spottedByEnemyUntil,i+.45);const b=f+(c.id===e.bot.targetEnemyId?-4:0);b<l&&(l=b,a=c)}}return a?(e.bot.targetEnemyId!==a.id&&(e.bot.targetEnemyId=a.id,e.bot.reactionReadyAt=i+oi(.22,.38)),e.bot.lastEnemySeenPos={...a.position},e.bot.lastEnemySeenAt=i):i-e.bot.lastEnemySeenAt>1.2&&(e.bot.targetEnemyId=null),a}updateIntent(e,n,i,r,s){const o=e.bot.targetEnemyId!==null&&s-e.bot.lastEnemySeenAt<.4;if(i.state==="planted")if(e.team==="CT"){const a=i.defuserId!==null&&i.defuserId!==e.id&&n.some(c=>c.id===i.defuserId&&c.alive),l=Ot(e.position,i.position);!a&&l<=ot.C4_INTERACT_RADIUS-.15&&!o?e.bot.intent="DEFUSE_C4":!a||l>9?e.bot.intent=o&&l>4?"ENGAGE":"ROTATE_DEFUSE":e.bot.intent=o?"ENGAGE":"GUARD_C4";return}else{e.bot.intent=o?"ENGAGE":"GUARD_C4";return}if(e.team==="T"&&i.state==="dropped"){const a=this.findClosestAliveT(n,i.position);if((a==null?void 0:a.id)===e.id){e.bot.intent=o&&Ot(e.position,i.position)>4?"ENGAGE":"PICKUP_C4";return}}if(e.team==="T"&&e.hasC4&&r.find(l=>e.position.x>=l.minX+.4&&e.position.x<=l.maxX-.4&&e.position.z>=l.minZ+.4&&e.position.z<=l.maxZ-.4&&Math.abs(e.position.y-l.y)<=1.2)&&!o){e.bot.intent="PLANT_C4";return}if(o){e.bot.intent="ENGAGE";return}if(e.team==="T")e.bot.intent="PUSH_SITE";else if(e.bot.lastEnemySeenPos&&s-e.bot.lastEnemySeenAt<4)e.bot.intent="ENGAGE";else{const a=n.find(l=>l.alive&&l.team==="CT"&&l.id!==e.id&&l.bot.lastEnemySeenPos!==null&&s-l.bot.lastEnemySeenAt<2);a!=null&&a.bot.lastEnemySeenPos&&s>6.5?(e.bot.lastEnemySeenPos={...a.bot.lastEnemySeenPos},e.bot.lastEnemySeenAt=a.bot.lastEnemySeenAt,e.bot.intent="ENGAGE"):e.bot.intent="HOLD"}}findClosestAliveT(e,n){let i=null,r=1/0;for(const s of e){if(!s.alive||s.team!=="T"||s.isHuman)continue;const o=Ot(s.position,n);o<r&&(r=o,i=s)}return i}getGoalPosition(e,n,i,r){if(e.bot.intent==="PICKUP_C4"&&n.state==="dropped"||e.bot.intent==="ROTATE_DEFUSE"&&n.state==="planted")return n.position;if(e.bot.intent==="GUARD_C4"&&n.state==="planted"){const o=this.nav.getNodesByTag(n.site==="B"?"hold_b":"hold_a");if(o.length>0){const a=Math.floor(e.bot.noiseOffset)%o.length;return o[a]}return n.position}if(e.bot.intent==="ENGAGE"&&e.bot.lastEnemySeenPos&&r-e.bot.lastEnemySeenAt<4)return e.bot.lastEnemySeenPos;if(e.team==="T"&&e.hasC4)return(i.find(a=>a.site===e.bot.targetSite)??i[0]).center;const s=this.nav.nodes.get(e.bot.assignedNodeId);return s||i[0].center}getWatchFocusForHold(e){const n=e.bot.assignedNodeId;return n.includes("b_")?{x:-31.5,y:1,z:-15}:n==="ct_mid_center"?{x:0,y:0,z:-20}:n.includes("long")?{x:32,y:0,z:3}:n.includes("a_")?{x:20,y:2.6,z:-27}:{x:0,y:0,z:0}}computeSteering(e,n,i,r,s,o,a){const l=Ot(e.position,n);if(r&&l<24){e.bot.strafeTimer-=a,e.bot.strafeTimer<=0&&(e.bot.strafeDir=-e.bot.strafeDir,e.bot.strafeTimer=oi(.55,1.15));const p=Math.cos(e.yaw),g=-Math.sin(e.yaw),x=-Math.sin(e.yaw),v=-Math.cos(e.yaw),u=l>14?.45:l<4.5?-.4:0,m=p*e.bot.strafeDir+x*u,_=g*e.bot.strafeDir+v*u;return{wishX:m,wishZ:_,maxSpeed:Ke.WALK_SPEED*1.1*s,jump:!1,crouch:l>18&&Math.sin(o*2+e.bot.noiseOffset)>.65}}if(l<=i)return{wishX:0,wishZ:0,maxSpeed:0,jump:!1,crouch:!1};if(e.bot.path.length===0||e.bot.pathIndex>=e.bot.path.length||o>=e.bot.repathAt){const p=this.nav.findPath(e.position,n,e.bot.noiseOffset);e.bot.path=p.map(g=>g.id),e.bot.pathIndex=0,e.bot.repathAt=o+oi(1.2,2)}for(;e.bot.pathIndex<e.bot.path.length;){const p=this.nav.nodes.get(e.bot.path[e.bot.pathIndex]);if(!p){e.bot.pathIndex++;continue}const g=nf(e.position.x,e.position.z,p.x,p.z),x=Math.abs(p.y-e.position.y);if(g<1.3&&x<1.4)e.bot.pathIndex++;else break}let c=n;if(e.bot.pathIndex<e.bot.path.length){const p=this.nav.nodes.get(e.bot.path[e.bot.pathIndex]);p&&(c=p)}let d=c.x-e.position.x,h=c.z-e.position.z,f=!1;if(e.bot.stuckTimer+=a,e.bot.stuckTimer>.65){const p=nf(e.position.x,e.position.z,e.bot.lastProgressPos.x,e.bot.lastProgressPos.z);if(e.bot.lastProgressPos={...e.position},e.bot.stuckTimer=0,p<.35){e.bot.strafeDir=-e.bot.strafeDir,f=Math.random()<.55;const g=this.nav.findPath(e.position,n,e.bot.noiseOffset+o);e.bot.path=g.map(x=>x.id),e.bot.pathIndex=Math.min(1,e.bot.path.length-1),d+=-h*e.bot.strafeDir*.6,h+=d*e.bot.strafeDir*.6}}return{wishX:d,wishZ:h,maxSpeed:Ke.RUN_SPEED*.92*s,jump:f,crouch:!1}}}class LT{constructor(){J(this,"ctx",null);J(this,"masterGain",null);J(this,"noiseBuffer",null);J(this,"muted",!1)}unlock(){if(!(typeof window>"u")){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return;try{this.ctx=new e;const n=this.ctx.createDynamicsCompressor();n.threshold.setValueAtTime(-14,this.ctx.currentTime),n.knee.setValueAtTime(18,this.ctx.currentTime),n.ratio.setValueAtTime(8,this.ctx.currentTime),n.attack.setValueAtTime(.002,this.ctx.currentTime),n.release.setValueAtTime(.16,this.ctx.currentTime),this.masterGain=this.ctx.createGain(),this.masterGain.gain.setValueAtTime(.62,this.ctx.currentTime),this.masterGain.connect(n),n.connect(this.ctx.destination),this.noiseBuffer=this.buildNoiseBuffer(this.ctx)}catch{this.ctx=null}}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}}setMuted(e){this.muted=e}buildNoiseBuffer(e){const n=e.sampleRate*2,i=e.createBuffer(1,n,e.sampleRate),r=i.getChannelData(0);for(let s=0;s<n;s++)r[s]=Math.random()*2-1;return i}getOutputNode(e,n,i,r=58){if(this.muted||!this.ctx||!this.masterGain||this.ctx.state!=="running")return null;if(!e||!n||i===void 0)return{node:this.masterGain,gainScale:1};const s=Ot(e,n);if(s>r)return null;const o=Ve(1-Math.pow(s/r,.85),.04,1),a=e.x-n.x,l=e.z-n.z,c=Math.cos(i),d=-Math.sin(i),h=s>.4?Ve((a*c+l*d)/Math.max(1,s),-.9,.9):0;if(typeof this.ctx.createStereoPanner=="function"){const f=this.ctx.createStereoPanner();return f.pan.setValueAtTime(h,this.ctx.currentTime),f.connect(this.masterGain),{node:f,gainScale:o}}return{node:this.masterGain,gainScale:o}}spawnNoiseBurst(e,n,i,r,s,o,a=1,l=0){if(!this.ctx||!this.noiseBuffer)return;const c=this.ctx.currentTime+l,d=this.ctx.createBufferSource();d.buffer=this.noiseBuffer;const h=this.ctx.createBiquadFilter();h.type=r,h.Q.setValueAtTime(a,c),h.frequency.setValueAtTime(s,c),h.frequency.exponentialRampToValueAtTime(Math.max(40,o),c+i);const f=this.ctx.createGain();f.gain.setValueAtTime(1e-4,c),f.gain.linearRampToValueAtTime(Math.max(5e-4,n),c+.004),f.gain.exponentialRampToValueAtTime(1e-4,c+i),d.connect(h),h.connect(f),f.connect(e),d.start(c,Math.random()*1,i+.02)}spawnTone(e,n,i,r,s,o,a=0){if(!this.ctx)return;const l=this.ctx.currentTime+a,c=this.ctx.createOscillator();c.type=n,c.frequency.setValueAtTime(i,l),r!==i&&c.frequency.exponentialRampToValueAtTime(Math.max(20,r),l+o);const d=this.ctx.createGain();d.gain.setValueAtTime(1e-4,l),d.gain.linearRampToValueAtTime(Math.max(5e-4,s),l+.003),d.gain.exponentialRampToValueAtTime(1e-4,l+o),c.connect(d),d.connect(e),c.start(l),c.stop(l+o+.02)}playWeaponFire(e,n,i,r){const s=e==="usp"?28:e==="knife"?12:e==="awp"?85:62,o=this.getOutputNode(n,i,r,s);if(!o)return;const a=o.gainScale;switch(e){case"ak47":{this.spawnTone(o.node,"sawtooth",120,42,.52*a,.11),this.spawnNoiseBurst(o.node,.65*a,.15,"bandpass",1550,380,.85),this.spawnNoiseBurst(o.node,.35*a,.055,"highpass",2400,1400,1.2);break}case"m4a4":{this.spawnTone(o.node,"triangle",165,58,.42*a,.085),this.spawnNoiseBurst(o.node,.52*a,.1,"bandpass",2200,720,1.1),this.spawnNoiseBurst(o.node,.25*a,.04,"highpass",3200,1900,1.4);break}case"awp":{this.spawnTone(o.node,"sine",95,26,.9*a,.42),this.spawnTone(o.node,"sawtooth",180,44,.45*a,.22),this.spawnNoiseBurst(o.node,.85*a,.46,"lowpass",2800,260,.7),this.spawnNoiseBurst(o.node,.5*a,.12,"highpass",2400,900,.9),this.spawnNoiseBurst(o.node,.16*a,.035,"bandpass",2600,1600,3,.44),this.spawnNoiseBurst(o.node,.18*a,.04,"bandpass",1900,1200,3.2,.62);break}case"glock":{this.spawnTone(o.node,"triangle",180,68,.32*a,.065),this.spawnNoiseBurst(o.node,.36*a,.075,"bandpass",1950,700,1.3);break}case"usp":{this.spawnTone(o.node,"sine",210,88,.2*a,.045),this.spawnNoiseBurst(o.node,.18*a,.055,"highpass",2900,1400,1.8);break}case"deagle":{this.spawnTone(o.node,"sawtooth",135,45,.58*a,.16),this.spawnNoiseBurst(o.node,.65*a,.19,"bandpass",1400,340,.9),this.spawnTone(o.node,"triangle",920,480,.14*a,.08);break}case"knife":{this.spawnNoiseBurst(o.node,.24*a,.12,"bandpass",750,2200,1.8);break}}}playReload(e){const n=this.getOutputNode();if(!n)return;const i=e==="awp"||e==="ak47";this.spawnNoiseBurst(n.node,.18,.045,"bandpass",i?1400:1900,900,2.8,.05),this.spawnTone(n.node,"square",420,260,.06,.035,.05);const r=e==="awp"?1.55:i?1.25:.95;this.spawnNoiseBurst(n.node,.22,.055,"bandpass",1600,2400,2.5,r),this.spawnTone(n.node,"triangle",520,740,.07,.04,r)}playFootstep(e,n){const i=this.getOutputNode();if(!i)return;const r=e?.045:.13,s=n?480:760;this.spawnNoiseBurst(i.node,r,.055,"bandpass",s,s*.45,1.4)}playScope(){const e=this.getOutputNode();e&&(this.spawnTone(e.node,"sine",2400,1750,.14,.025),this.spawnTone(e.node,"triangle",1200,900,.08,.03,.02))}playHitFeedback(e){const n=this.getOutputNode();n&&(e?(this.spawnTone(n.node,"sine",1680,1280,.26,.11),this.spawnTone(n.node,"triangle",3120,2400,.16,.08),this.spawnNoiseBurst(n.node,.18,.04,"highpass",3200,2e3,1.6)):(this.spawnTone(n.node,"sine",520,240,.14,.045),this.spawnNoiseBurst(n.node,.12,.03,"bandpass",1500,800,1.5)))}playKillChime(){const e=this.getOutputNode();e&&(this.spawnTone(e.node,"sine",660,880,.12,.09),this.spawnTone(e.node,"sine",990,1320,.1,.12,.05))}playC4PlantStep(){const e=this.getOutputNode();if(!e)return;const n=[540,680,820,960],i=n[Math.floor(Math.random()*n.length)];this.spawnTone(e.node,"square",i,i,.08,.045)}playC4Beep(e,n,i,r){const s=this.getOutputNode(n,i,r,72);if(!s)return;const o=2250+e*550;this.spawnTone(s.node,"sine",o,o,.24*s.gainScale,.075)}playC4DefuseStart(){const e=this.getOutputNode();e&&(this.spawnTone(e.node,"triangle",760,520,.12,.08),this.spawnNoiseBurst(e.node,.14,.04,"highpass",2400,1800,2))}playC4Defused(){const e=this.getOutputNode();e&&(this.spawnTone(e.node,"sine",523,523,.18,.12,0),this.spawnTone(e.node,"sine",659,659,.18,.12,.1),this.spawnTone(e.node,"sine",784,784,.22,.25,.2))}playC4Explosion(e,n,i){const r=this.getOutputNode(e,n,i,130);if(!r)return;const s=Math.max(.35,r.gainScale);this.spawnTone(r.node,"sine",85,22,.95*s,1.45),this.spawnTone(r.node,"sawtooth",62,18,.55*s,1.1),this.spawnNoiseBurst(r.node,.95*s,1.6,"lowpass",1800,120,.65),this.spawnNoiseBurst(r.node,.55*s,.45,"bandpass",900,220,.8)}playRoundEvent(e){const n=this.getOutputNode();n&&(e==="start"?this.spawnTone(n.node,"triangle",440,660,.14,.14):e==="planted"?(this.spawnTone(n.node,"square",680,920,.15,.12,0),this.spawnTone(n.node,"square",920,1180,.15,.16,.13)):e==="ct_win"?(this.spawnTone(n.node,"triangle",440,440,.16,.14,0),this.spawnTone(n.node,"triangle",554,554,.16,.14,.12),this.spawnTone(n.node,"triangle",659,659,.2,.3,.24)):(this.spawnTone(n.node,"sawtooth",330,330,.13,.14,0),this.spawnTone(n.node,"sawtooth",392,392,.13,.14,.12),this.spawnTone(n.node,"sawtooth",494,494,.16,.3,.24)))}}function I_(t){const e=new kt,n=new Ne({color:2303530,roughness:.42,metalness:.72}),i=new Ne({color:3883078,roughness:.38,metalness:.75}),r=new Ne({color:8735012,roughness:.75,metalness:.08}),s=new Ne({color:5006135,roughness:.65,metalness:.15}),o=new Ne({color:12371406,roughness:.28,metalness:.88}),a=new Ne({color:13686750,roughness:.25,metalness:.9}),l=(c,d,h,f,p,g,x,v=0)=>{const u=new ye(new Ce(c,d,h),x);return u.position.set(f,p,g),v!==0&&(u.rotation.x=v),u.castShadow=!0,e.add(u),u};switch(t){case"ak47":{l(.06,.085,.32,0,0,0,n),l(.052,.1,.24,0,-.02,.27,r,.08),l(.055,.07,.24,0,.005,-.27,r),l(.024,.024,.38,0,.015,-.48,i),l(.022,.04,.02,0,.04,-.62,n),l(.04,.13,.055,0,-.09,.08,r,.25),l(.042,.19,.07,0,-.14,-.11,n,-.28);break}case"m4a4":{l(.062,.09,.3,0,0,0,n),l(.045,.09,.22,0,-.005,.26,n),l(.058,.072,.25,0,.005,-.27,i),l(.024,.024,.3,0,.01,-.48,i),l(.036,.04,.18,0,.065,-.01,n),l(.022,.045,.025,0,.045,-.37,n),l(.04,.12,.05,0,-.09,.08,n,.24),l(.038,.16,.062,0,-.12,-.09,i,-.08);break}case"awp":{l(.068,.095,.56,0,-.01,-.05,s),l(.055,.1,.26,0,-.015,.33,s),l(.028,.028,.58,0,.025,-.58,n),l(.044,.04,.065,0,.025,-.86,i),l(.044,.044,.32,0,.085,-.06,n),l(.056,.056,.07,0,.085,-.21,i),l(.038,.11,.06,0,-.1,-.07,n);break}case"glock":{l(.038,.045,.21,0,.02,-.05,n),l(.034,.03,.18,0,-.01,-.04,i),l(.032,.11,.048,0,-.07,.02,n,.24);break}case"usp":{l(.036,.044,.2,0,.02,-.04,n),l(.034,.038,.18,0,.018,-.22,i),l(.032,.11,.046,0,-.065,.02,n,.22);break}case"deagle":{l(.044,.055,.27,0,.024,-.07,o),l(.038,.025,.2,0,-.008,-.05,o),l(.036,.115,.052,0,-.07,.02,n,.24);break}case"knife":{l(.026,.03,.12,0,0,.03,n),l(.032,.012,.035,0,0,-.035,i),l(.008,.032,.16,0,.005,-.12,a);break}}return e}class Um{constructor(e){J(this,"root");J(this,"bodyGroup");J(this,"headGroup");J(this,"leftLegPivot");J(this,"rightLegPivot");J(this,"leftArmPivot");J(this,"rightArmPivot");J(this,"weaponMount");J(this,"muzzleFlash");J(this,"c4BackPack");J(this,"currentWeaponId",null);J(this,"weaponMesh",null);J(this,"deathBlend",0);this.root=new kt,this.bodyGroup=new kt,this.root.add(this.bodyGroup);const n=e==="CT",i=new Ne({color:n?1979734:13082219,roughness:.78,metalness:.05}),r=new Ne({color:n?3886399:5652781,roughness:.85,metalness:.08}),s=new Ne({color:n?1844531:3289129,roughness:.84,metalness:.02}),o=new Ne({color:n?1250841:4930346,roughness:.9}),a=new Ne({color:n?2435118:13143397,roughness:.72}),l=new Ne({color:n?2371131:12073e3,roughness:.55,metalness:n?.35:.05}),c=new Ne({color:n?5682409:1447448,roughness:.2,metalness:.65}),d=new ye(new Ce(.38,.18,.24),s);d.position.set(0,.86,0),d.castShadow=!0,this.bodyGroup.add(d);const h=new ye(new Ce(.4,.06,.26),r);h.position.set(0,.94,0),this.bodyGroup.add(h);const f=new ye(new Ce(.42,.44,.25),i);f.position.set(0,1.18,0),f.castShadow=!0,this.bodyGroup.add(f);const p=new ye(new Ce(.45,.38,.28),r);p.position.set(0,1.18,0),p.castShadow=!0,this.bodyGroup.add(p);const g=new ye(new Ce(.11,.12,.06),l);g.position.set(-.1,1.08,-.15),this.bodyGroup.add(g);const x=new ye(new Ce(.11,.12,.06),l);x.position.set(.1,1.08,-.15),this.bodyGroup.add(x),this.headGroup=new kt,this.headGroup.position.set(0,1.43,0),this.bodyGroup.add(this.headGroup);const v=new ye(new Ce(.14,.08,.14),a);v.position.set(0,.03,0),this.headGroup.add(v);const u=new ye(new Ce(.24,.26,.25),a);if(u.position.set(0,.18,0),u.castShadow=!0,this.headGroup.add(u),n){const C=new ye(new Ce(.28,.15,.29),l);C.position.set(0,.27,.01),C.castShadow=!0,this.headGroup.add(C);const E=new ye(new Ce(.22,.065,.05),c);E.position.set(0,.2,-.125),this.headGroup.add(E)}else{const C=new ye(new Ce(.26,.07,.27),l);C.position.set(0,.27,0),this.headGroup.add(C);const E=new ye(new Ce(.24,.14,.14),new Ne({color:15130579,roughness:.9}));E.position.set(0,.2,.08),this.headGroup.add(E);const S=new ye(new Ce(.21,.05,.04),c);S.position.set(0,.19,-.125),this.headGroup.add(S)}const m=C=>{const E=new kt;E.position.set(C*.11,.8,0);const S=new ye(new Ce(.16,.36,.18),s);S.position.set(0,-.18,0),S.castShadow=!0,E.add(S);const P=new ye(new Ce(.17,.09,.2),r);P.position.set(0,-.37,-.01),E.add(P);const H=new ye(new Ce(.14,.34,.16),s);H.position.set(0,-.56,0),H.castShadow=!0,E.add(H);const O=new ye(new Ce(.15,.12,.25),o);return O.position.set(0,-.74,-.04),O.castShadow=!0,E.add(O),E};this.leftLegPivot=m(-1),this.rightLegPivot=m(1),this.bodyGroup.add(this.leftLegPivot,this.rightLegPivot);const _=new Ne({color:1776928,roughness:.7}),y=C=>{const E=new kt;E.position.set(C*.27,1.33,0);const S=new ye(new Ce(.13,.28,.13),i);S.position.set(0,-.12,0),S.castShadow=!0,E.add(S);const P=new ye(new Ce(.11,.12,.3),n?i:a);P.position.set(C===-1?.08:-.03,-.22,-.14),P.rotation.y=C===-1?-.38:.12,P.castShadow=!0,E.add(P);const H=new ye(new Ce(.09,.09,.09),_);return H.position.set(C===-1?.16:-.06,-.22,-.28),E.add(H),E};this.leftArmPivot=y(-1),this.rightArmPivot=y(1),this.bodyGroup.add(this.leftArmPivot,this.rightArmPivot),this.weaponMount=new kt,this.weaponMount.position.set(.16,1.18,-.32),this.bodyGroup.add(this.weaponMount);const b=new ui({color:16765542,transparent:!0,opacity:.9});this.muzzleFlash=new ye(new lc(.09,0),b),this.muzzleFlash.position.set(0,.02,-.68),this.muzzleFlash.visible=!1,this.weaponMount.add(this.muzzleFlash),this.c4BackPack=new kt;const T=new ye(new Ce(.24,.28,.12),new Ne({color:11902060,roughness:.7})),A=new ye(new Ce(.05,.05,.03),new ui({color:16722731}));A.position.set(.06,.08,.06),this.c4BackPack.add(T,A),this.c4BackPack.position.set(0,1.18,.19),this.c4BackPack.visible=!1,this.bodyGroup.add(this.c4BackPack)}setEquippedWeapon(e){this.currentWeaponId!==e&&(this.weaponMesh&&this.weaponMount.remove(this.weaponMesh),this.currentWeaponId=e,this.weaponMesh=I_(e),this.weaponMount.add(this.weaponMesh))}updateFromActor(e,n,i,r){var h,f;if(this.root.visible=!r,this.root.position.set(e.position.x,e.position.y,e.position.z),this.root.rotation.y=e.yaw,!e.alive){this.deathBlend=Math.min(1,this.deathBlend+i*3.8),this.bodyGroup.rotation.x=Kt(0,-Math.PI*.48,this.deathBlend),this.bodyGroup.position.y=Kt(0,.14,this.deathBlend),this.muzzleFlash.visible=!1,this.c4BackPack.visible=!1;return}this.deathBlend=0,this.bodyGroup.rotation.x=0;const s=e.crouching?1:0;this.bodyGroup.position.y=Kt(this.bodyGroup.position.y,s*-.34,.35);const o=e.activeSlot==="c4"?((h=e.inventory.secondary)==null?void 0:h.weaponId)??"glock":((f=e.inventory[e.activeSlot])==null?void 0:f.weaponId)??"knife";this.setEquippedWeapon(o),this.c4BackPack.visible=e.hasC4;const a=Math.hypot(e.velocity.x,e.velocity.z),l=Ve(a/6,0,1)*.62,c=Math.sin(e.animWalkPhase)*l;this.leftLegPivot.rotation.x=c+s*.42,this.rightLegPivot.rotation.x=-c+s*.42;const d=Ve(e.pitch,-.85,.85);this.headGroup.rotation.x=d*.75,this.weaponMount.rotation.x=d,this.rightArmPivot.rotation.x=.25+d*.85,this.leftArmPivot.rotation.x=.25+d*.85,this.muzzleFlash.visible=n<e.muzzleFlashUntil&&o!=="knife",this.muzzleFlash.visible&&(this.muzzleFlash.rotation.z+=.8)}}class DT{constructor(){J(this,"root");J(this,"weaponContainer");J(this,"muzzleFlash");J(this,"c4Led");J(this,"activeKey","");J(this,"recoilKick",0);J(this,"slashAnim",0);J(this,"swayX",0);J(this,"swayY",0);J(this,"prevYaw",0);J(this,"prevPitch",0);J(this,"drawBlend",1);this.root=new kt,this.weaponContainer=new kt,this.root.add(this.weaponContainer);const e=new ui({color:16766315,transparent:!0,opacity:.92});this.muzzleFlash=new ye(new lc(.065,0),e),this.muzzleFlash.visible=!1,this.weaponContainer.add(this.muzzleFlash),this.c4Led=new ye(new Ce(.022,.022,.022),new ui({color:16720418})),this.c4Led.visible=!1}triggerFire(e){e?this.slashAnim=1:this.recoilKick=Math.min(1,this.recoilKick+.65)}triggerDraw(){this.drawBlend=0}buildC4ViewMesh(){const e=new kt,n=new ye(new Ce(.16,.09,.22),new Ne({color:12493938,roughness:.72})),i=new ye(new Ce(.09,.015,.11),new Ne({color:2500910,roughness:.5}));i.position.set(0,.05,.02);const r=new ye(new Ce(.075,.016,.038),new ui({color:3902546}));return r.position.set(0,.052,-.055),this.c4Led.visible=!0,this.c4Led.position.set(.05,.06,-.06),e.add(n,i,r,this.c4Led),e}rebuildViewModel(e,n,i){for(;this.weaponContainer.children.length>0;)this.weaponContainer.remove(this.weaponContainer.children[0]);this.weaponContainer.add(this.muzzleFlash),this.c4Led.visible=!1;const r=i==="CT",s=new Ne({color:r?1913940:13082219,roughness:.8}),o=new Ne({color:1908772,roughness:.7}),a=new ye(new Ce(.085,.085,.34),s);a.position.set(.11,-.1,.23),a.rotation.set(.15,-.18,0);const l=new ye(new Ce(.075,.075,.1),o);l.position.set(.02,-.06,.07);const c=new ye(new Ce(.08,.08,.34),s);c.position.set(-.18,-.11,.12),c.rotation.set(.22,.45,0);const d=new ye(new Ce(.072,.072,.1),o);if(d.position.set(-.04,-.04,-.12),this.weaponContainer.add(a,l),n!=="knife"&&n!=="glock"&&n!=="usp"&&this.weaponContainer.add(c,d),n==="c4"){const h=this.buildC4ViewMesh();h.position.set(-.04,-.03,-.12),this.weaponContainer.add(h)}else{const h=I_(n);h.scale.setScalar(.86),n==="knife"&&(h.rotation.set(.25,.35,-.2),h.position.set(-.01,-.02,-.06)),this.weaponContainer.add(h);const f=n==="awp"?-.78:n==="ak47"||n==="m4a4"?-.58:-.34;this.muzzleFlash.position.set(0,.025,f)}this.activeKey=e,this.drawBlend=0}update(e,n,i){var m;if(!e||!e.alive||e.scopeLevel>0){this.root.visible=!1;return}this.root.visible=!0;const r=e.activeSlot,s=r==="c4"?"c4":((m=e.inventory[r])==null?void 0:m.weaponId)??"knife",o=`${e.team}_${s}`;o!==this.activeKey&&this.rebuildViewModel(o,s,e.team),this.drawBlend=Math.min(1,this.drawBlend+i*6.5);const a=(1-this.drawBlend)*-.18,l=e.yaw-this.prevYaw,c=e.pitch-this.prevPitch;this.prevYaw=e.yaw,this.prevPitch=e.pitch,this.swayX=Kt(this.swayX,Ve(l*.4,-.03,.03),.25),this.swayY=Kt(this.swayY,Ve(c*.4,-.03,.03),.25);const d=Math.hypot(e.velocity.x,e.velocity.z),h=Ve(d/6,0,1),f=Math.cos(e.animWalkPhase*.5)*.01*h,p=Math.abs(Math.sin(e.animWalkPhase))*.012*h;this.recoilKick=Math.max(0,this.recoilKick-i*6.8),this.slashAnim=Math.max(0,this.slashAnim-i*4.5);let g=0,x=0;if(n<e.reloadingUntil&&e.reloadDuration>0){const _=(e.reloadingUntil-n)/e.reloadDuration,y=Math.sin(Ve(1-_,0,1)*Math.PI);g=-.16*y,x=.45*y}const v=Math.sin(this.slashAnim*Math.PI)*.18,u=Math.sin(this.slashAnim*Math.PI)*.55;if(this.root.position.set(.24+f+this.swayX,-.23-p+this.swayY+a+g,-.42+this.recoilKick*.065-v),this.root.rotation.set(this.recoilKick*.09-(1-this.drawBlend)*.45,u,x),this.muzzleFlash.visible=s!=="knife"&&s!=="c4"&&n<e.muzzleFlashUntil,this.muzzleFlash.visible){this.muzzleFlash.rotation.z+=1.1;const _=.75+Math.random()*.45;this.muzzleFlash.scale.setScalar(_)}s==="c4"&&(this.c4Led.visible=Math.floor(n*4)%2===0)}}function IT(){return{sandstone:new Ne({color:13940876,roughness:.9,metalness:.02}),sand_floor:new Ne({color:13283458,roughness:.95,metalness:0}),brick_trim:new Ne({color:10910802,roughness:.88,metalness:.05}),dark_stone:new Ne({color:6051663,roughness:.92,metalness:.05}),crate_wood:new Ne({color:10251323,roughness:.82,metalness:.04}),crate_metal:new Ne({color:2972533,roughness:.45,metalness:.55}),door_wood:new Ne({color:7030568,roughness:.72,metalness:.2}),door_metal:new Ne({color:3883592,roughness:.4,metalness:.7}),plant_zone_a:new Ne({color:12094296,roughness:.9,metalness:.05}),plant_zone_b:new Ne({color:12094296,roughness:.9,metalness:.05}),pit_floor:new Ne({color:10849895,roughness:.95,metalness:0}),concrete:new Ne({color:9406589,roughness:.9,metalness:.05})}}function UT(t){const e=t.minX,n=t.maxX,i=t.minZ,r=t.maxZ,s=Math.min(t.yMin,t.yMax)-.5,o=(t.axis==="x",t.highAtMax?t.yMin:t.yMax),a=t.axis==="x"?t.highAtMax?t.yMax:t.yMin:t.highAtMax?t.yMin:t.yMax,l=t.axis==="x"?t.highAtMax?t.yMin:t.yMax:t.highAtMax?t.yMax:t.yMin,c=(t.axis==="x",t.highAtMax?t.yMax:t.yMin),d=new Float32Array([e,s,i,n,s,i,n,s,r,e,s,r,e,o,i,n,a,i,n,c,r,e,l,r]),h=[4,7,6,4,6,5,0,1,2,0,2,3,0,4,5,0,5,1,3,2,6,3,6,7,0,3,7,0,7,4,1,5,6,1,6,2],f=new On;return f.setAttribute("position",new Jn(d,3)),f.setIndex(h),f.computeVertexNormals(),f}function NT(t,e,n){const i=e.maxX-e.minX,r=e.maxY-e.minY,s=e.maxZ-e.minZ,o=(e.minX+e.maxX)*.5,a=(e.minY+e.maxY)*.5,l=(e.minZ+e.maxZ)*.5,c=.08,d=new ye(new Ce(i+.03,c,s+.03),n);d.position.set(o,e.maxY-c*.5,l),t.add(d);const h=new ye(new Ce(i+.03,c,s+.03),n);h.position.set(o,e.minY+c*.5,l),t.add(h);const f=Math.hypot(i,r)*.88,p=new ye(new Ce(f,.07,s+.04),n);p.position.set(o,a,l),p.rotation.z=Math.atan2(r,i),t.add(p)}function FT(t,e,n,i,r,s,o){const a=new Ne({color:12072229,roughness:.75,metalness:.1}),l=new Ne({color:14854194,roughness:.75,metalness:.1}),c=n+.025,d=.18,h=[[e,i-s*.5,r,d],[e,i+s*.5,r,d],[e-r*.5,i,d,s],[e+r*.5,i,d,s]];for(const[p,g,x,v]of h){const u=new ye(new Ce(x,.02,v),a);u.position.set(p,c,g),u.receiveShadow=!0,t.add(u)}const f=(p,g,x,v,u=0)=>{const m=new ye(new Ce(x,.022,v),l);m.position.set(e+p,c+.005,i+g),m.rotation.y=u,m.receiveShadow=!0,t.add(m)};o==="A"?(f(-.65,0,.34,2.8,-.22),f(.65,0,.34,2.8,.22),f(0,.25,1.35,.34,0)):(f(-.75,0,.35,2.7,0),f(0,-1.2,1.5,.32,0),f(0,0,1.45,.3,0),f(0,1.2,1.5,.32,0),f(.68,-.6,.32,1.25,0),f(.68,.6,.32,1.25,0))}function kT(t,e,n){if(e.maxY-e.minY<3.5||e.yaw)return;const r=e.maxX-e.minX,s=e.maxZ-e.minZ;if(r>35&&s>35)return;const o=new ye(new Ce(r+.08,.22,s+.08),n);o.position.set((e.minX+e.maxX)*.5,e.maxY-.11,(e.minZ+e.maxZ)*.5),o.receiveShadow=!0,t.add(o)}function _u(t,e,n,i){const r=new Ne({color:7031861,roughness:.9}),s=new Ne({color:5208119,roughness:.8}),o=new kt;o.position.set(e,n,i);for(let a=0;a<5;a++){const l=new ye(new Ce(.42-a*.04,1.15,.42-a*.04),r);l.position.set(a*.06,.55+a*1.05,0),l.rotation.z=-.05*a,l.castShadow=!0,o.add(l)}for(let a=0;a<6;a++){const l=a/6*Math.PI*2,c=new ye(new Ce(2.1,.1,.55),s);c.position.set(.25+Math.cos(l)*.95,5.4,Math.sin(l)*.95),c.rotation.y=-l,c.rotation.z=-.32,c.castShadow=!0,o.add(c)}t.add(o)}function OT(t,e){const n=new kt;n.name="Dust2Map",t.background=new We(13163760),t.fog=new ah(14207928,.0068);const i=new ET(16183268,9269842,.82);t.add(i);const r=new AT(16773590,1.45);r.position.set(38,62,24),r.castShadow=!0,r.shadow.mapSize.width=2048,r.shadow.mapSize.height=2048,r.shadow.camera.near=10,r.shadow.camera.far=160,r.shadow.camera.left=-55,r.shadow.camera.right=55,r.shadow.camera.top=55,r.shadow.camera.bottom=-55,r.shadow.bias=-5e-4,t.add(r);const s=new Ya(16764040,1.6,22);s.position.set(-31,4.1,6),t.add(s);const o=new Ya(16764040,1.5,22);o.position.set(-31,4.1,-6),t.add(o);const a=new Ya(16764040,1.4,18);a.position.set(-16,3.6,1),t.add(a);const l=new Ya(16766617,1.5,18);l.position.set(30,4.1,9),t.add(l);const c=IT(),d=new Ne({color:7293734,roughness:.85,metalness:.1}),h=new Ne({color:3093818,roughness:.5,metalness:.75}),f=new Ne({color:12754797,roughness:.9});for(const g of e.boxes){const x=g.maxX-g.minX,v=g.maxY-g.minY,u=g.maxZ-g.minZ,m=new Ce(x,v,u),_=c[g.material],y=new ye(m,_);if(y.position.set((g.minX+g.maxX)*.5,(g.minY+g.maxY)*.5,(g.minZ+g.maxZ)*.5),g.yaw&&(y.rotation.y=g.yaw),y.castShadow=g.maxY-g.minY>.25&&g.id!=="bedrock",y.receiveShadow=!0,n.add(y),g.material==="crate_wood")NT(n,g,d);else if(g.material==="door_wood"){for(const b of[.8,2,3.1])if(g.minY+b<g.maxY){const T=new ye(new Ce(x+.04,.12,u+.05),h);T.position.set(y.position.x,g.minY+b,y.position.z),g.yaw&&(T.rotation.y=g.yaw),n.add(T)}}else g.material==="sandstone"&&kT(n,g,f)}for(const g of e.ramps){const x=UT(g),v=new ye(x,c[g.material]);v.castShadow=!0,v.receiveShadow=!0,n.add(v)}for(const g of e.plantZones)FT(n,g.center.x,g.y,g.center.z,g.maxX-g.minX-.6,g.maxZ-g.minZ-.6,g.site);const p=new ye(new Ce(1.4,.9,.08),new Ne({color:13124395,roughness:.7}));return p.position.set(32.8,4.1,-38.35),n.add(p),_u(n,-15.5,2,26.5),_u(n,15.5,2,26.5),_u(n,-6.5,0,10.5),t.add(n),n}const zT=[{id:"t_spawn_center",area:"T Spawn",x:0,y:2,z:32,links:["t_spawn_west","t_spawn_east","t_suicide_top"],tags:["t_spawn"]},{id:"t_spawn_west",area:"T Spawn",x:-12,y:2,z:30,links:["t_spawn_center","t_b_ramp_top"]},{id:"t_spawn_east",area:"T Spawn",x:13,y:2,z:29,links:["t_spawn_center","t_long_ramp_top"]},{id:"t_suicide_top",area:"Suicide",x:0,y:2,z:24,links:["t_spawn_center","t_suicide_mid"]},{id:"t_suicide_mid",area:"Suicide",x:0,y:.7,z:16,links:["t_suicide_top","top_mid"]},{id:"top_mid",area:"Top Mid",x:0,y:0,z:8,links:["t_suicide_mid","mid_center","lower_tun_exit"]},{id:"mid_center",area:"Mid",x:0,y:0,z:-2,links:["top_mid","mid_xbox_west","mid_doors_south","lower_tun_exit","cat_entry"]},{id:"mid_xbox_west",area:"Mid",x:-2.5,y:0,z:-12,links:["mid_center","mid_doors_south","cat_entry"]},{id:"cat_entry",area:"Mid",x:5.5,y:0,z:-6.5,links:["mid_center","mid_xbox_west","cat_ramp_bot"]},{id:"mid_doors_south",area:"Mid Doors",x:0,y:0,z:-16.5,links:["mid_center","mid_xbox_west","mid_doors_center"]},{id:"mid_doors_center",area:"Mid Doors",x:0,y:0,z:-20,links:["mid_doors_south","mid_doors_north"]},{id:"mid_doors_north",area:"CT Mid",x:0,y:0,z:-24,links:["mid_doors_center","ct_mid_center","b_doors_outside"]},{id:"ct_mid_center",area:"CT Mid",x:-4,y:0,z:-32,links:["mid_doors_north","b_doors_outside","b_win_outside","ct_spawn_west"],tags:["hold_mid"]},{id:"cat_ramp_bot",area:"Catwalk",x:10,y:.25,z:-6.2,links:["cat_entry","cat_ramp_mid"]},{id:"cat_ramp_mid",area:"Catwalk",x:10,y:1.4,z:-11,links:["cat_ramp_bot","cat_deck_south"]},{id:"cat_deck_south",area:"Catwalk",x:10.2,y:2.6,z:-17.5,links:["cat_ramp_mid","cat_deck_north"]},{id:"cat_deck_north",area:"Catwalk",x:10.5,y:2.6,z:-26.5,links:["cat_deck_south","a_short_mid"],tags:["hold_cat"]},{id:"a_short_mid",area:"A Short",x:16,y:2.6,z:-27.5,links:["cat_deck_north","a_short_exit"]},{id:"a_short_exit",area:"A Short",x:20.5,y:2.6,z:-27.5,links:["a_short_mid","a_site_sw","a_site_plant"]},{id:"t_b_ramp_top",area:"Outside B",x:-19.5,y:2,z:29,links:["t_spawn_west","t_b_ramp_bot"]},{id:"t_b_ramp_bot",area:"Outside B",x:-27.5,y:.5,z:28,links:["t_b_ramp_top","outside_b"]},{id:"outside_b",area:"Outside B",x:-32,y:.5,z:20,links:["t_b_ramp_bot","upper_tun_entry"]},{id:"upper_tun_entry",area:"Upper Tunnels",x:-32,y:.5,z:12,links:["outside_b","upper_tun_south"]},{id:"upper_tun_south",area:"Upper Tunnels",x:-28,y:.5,z:6,links:["upper_tun_entry","upper_tun_mid","lower_tun_west"]},{id:"upper_tun_mid",area:"Upper Tunnels",x:-28,y:.5,z:-1,links:["upper_tun_south","upper_tun_north","lower_tun_west"]},{id:"upper_tun_north",area:"Upper Tunnels",x:-31.5,y:.75,z:-9,links:["upper_tun_mid","b_tun_exit"]},{id:"lower_tun_west",area:"Lower Tunnels",x:-23,y:.45,z:1,links:["upper_tun_south","upper_tun_mid","lower_tun_exit"]},{id:"lower_tun_exit",area:"Lower Tunnels",x:-9,y:.05,z:1,links:["lower_tun_west","top_mid","mid_center"]},{id:"b_tun_exit",area:"B Site",x:-31.5,y:1,z:-16.5,links:["upper_tun_north","b_site_plant","b_site_car"]},{id:"b_site_plant",area:"B Site",x:-30.5,y:1,z:-29,links:["b_tun_exit","b_site_plat","b_site_north","b_doors_inside","b_site_car"],tags:["plant_b"]},{id:"b_site_plat",area:"B Site",x:-36.5,y:1.6,z:-33,links:["b_site_plant","b_site_north"],tags:["hold_b"]},{id:"b_site_north",area:"B Site",x:-28.5,y:1,z:-37,links:["b_site_plant","b_site_plat","b_win_inside"],tags:["hold_b"]},{id:"b_site_car",area:"B Site",x:-20,y:1,z:-23,links:["b_tun_exit","b_site_plant","b_doors_inside"],tags:["hold_b"]},{id:"b_doors_inside",area:"B Doors",x:-18.5,y:1,z:-25.5,links:["b_site_plant","b_win_inside","b_site_car","b_doors_center"]},{id:"b_doors_center",area:"B Doors",x:-15.5,y:.9,z:-25.5,links:["b_doors_inside","b_doors_outside"]},{id:"b_doors_outside",area:"CT Mid",x:-10.5,y:0,z:-25.5,links:["b_doors_center","mid_doors_north","ct_mid_center","b_win_outside"]},{id:"b_win_inside",area:"B Window",x:-20.5,y:1,z:-34,links:["b_site_north","b_doors_inside","b_win_center"]},{id:"b_win_center",area:"B Window",x:-16,y:1.5,z:-34,links:["b_win_inside","b_win_outside"]},{id:"b_win_outside",area:"CT Mid",x:-10.5,y:0,z:-34,links:["b_win_center","ct_mid_center","b_doors_outside"]},{id:"ct_spawn_west",area:"CT Spawn",x:5,y:0,z:-38,links:["ct_mid_center","ct_spawn_center"],tags:["ct_spawn"]},{id:"ct_spawn_center",area:"CT Spawn",x:13,y:0,z:-38,links:["ct_spawn_west","ct_elevator_bot","ct_cross_mid"],tags:["ct_spawn"]},{id:"ct_elevator_bot",area:"CT Elevator",x:15,y:0,z:-36,links:["ct_spawn_center","ct_elevator_top"]},{id:"ct_elevator_top",area:"CT Elevator",x:22,y:2.6,z:-36,links:["ct_elevator_bot","a_site_north","a_site_sw"]},{id:"ct_cross_mid",area:"CT Cross",x:25,y:0,z:-42,links:["ct_spawn_center","ct_cross_long"]},{id:"ct_cross_long",area:"A Cross",x:36.2,y:0,z:-38.5,links:["ct_cross_mid","a_ramp_bot"],tags:["hold_long"]},{id:"a_site_sw",area:"A Site",x:23,y:2.6,z:-28.5,links:["a_short_exit","ct_elevator_top","a_site_plant"]},{id:"a_site_north",area:"A Site",x:27.8,y:2.6,z:-37.8,links:["ct_elevator_top","a_site_goose"]},{id:"a_site_plant",area:"A Site",x:30.5,y:2.6,z:-30,links:["a_short_exit","a_site_sw","a_site_goose","a_ramp_top"],tags:["plant_a"]},{id:"a_site_goose",area:"A Site",x:32,y:2.6,z:-36.5,links:["a_site_north","a_site_plant","a_ramp_top"],tags:["hold_a"]},{id:"a_ramp_top",area:"A Ramp",x:33.8,y:2.6,z:-28.5,links:["a_site_plant","a_site_goose","a_ramp_bot"],tags:["hold_a"]},{id:"a_ramp_bot",area:"A Ramp",x:41.2,y:0,z:-29,links:["a_ramp_top","ct_cross_long","long_a_north"]},{id:"t_long_ramp_top",area:"Outside Long",x:19.5,y:2,z:25.5,links:["t_spawn_east","t_long_ramp_bot"]},{id:"t_long_ramp_bot",area:"Outside Long",x:27.5,y:0,z:24.5,links:["t_long_ramp_top","outside_long"]},{id:"outside_long",area:"Outside Long",x:28.5,y:0,z:17.5,links:["t_long_ramp_bot","long_doors_entry"]},{id:"long_doors_entry",area:"Long Doors",x:28.2,y:0,z:12.5,links:["outside_long","long_doors_inside"]},{id:"long_doors_inside",area:"Long Doors",x:30,y:0,z:8.5,links:["long_doors_entry","long_doors_exit"]},{id:"long_doors_exit",area:"Long Doors",x:32.2,y:0,z:3,links:["long_doors_inside","long_a_south"]},{id:"long_a_south",area:"A Long",x:31.5,y:0,z:-6.8,links:["long_doors_exit","long_a_mid","pit_ramp_top"]},{id:"pit_ramp_top",area:"Pit",x:38.5,y:0,z:-12,links:["long_a_south","long_a_mid","pit_bottom"]},{id:"pit_bottom",area:"Pit",x:39,y:-1.2,z:-2,links:["pit_ramp_top"],tags:["hold_pit"]},{id:"long_a_mid",area:"A Long",x:33.5,y:0,z:-18,links:["long_a_south","pit_ramp_top","long_a_north"],tags:["hold_long"]},{id:"long_a_north",area:"A Long",x:41.2,y:0,z:-22.5,links:["long_a_mid","a_ramp_bot"]}];class BT{constructor(){J(this,"nodes",new Map);J(this,"nodeList",[]);for(const e of zT){const n={id:e.id,area:e.area,x:e.x,y:e.y,z:e.z,neighbors:[...e.links],tags:e.tags};this.nodes.set(n.id,n),this.nodeList.push(n)}for(const e of this.nodeList)for(const n of e.neighbors){const i=this.nodes.get(n);i&&!i.neighbors.includes(e.id)&&i.neighbors.push(e.id)}}findNearestNode(e){let n=this.nodeList[0],i=1/0;for(const r of this.nodeList){const s=Math.hypot(r.x-e.x,r.z-e.z),o=Math.abs(r.y-e.y),a=s+o*3.5;a<i&&(i=a,n=r)}return n}findPath(e,n,i=0){const r=this.findNearestNode(e),s=this.findNearestNode(n);return r.id===s.id?[s]:this.findPathBetweenNodes(r.id,s.id,i)}findPathBetweenNodes(e,n,i=0){const r=this.nodes.get(e),s=this.nodes.get(n);if(!r||!s)return[];if(r.id===s.id)return[s];const o=new Set([e]),a=new Map,l=new Map([[e,0]]),c=new Map([[e,Ot(r,s)]]);for(;o.size>0;){let d="",h=1/0;for(const g of o){const x=c.get(g)??1/0;x<h&&(h=x,d=g)}if(!d)break;if(d===n){const g=[];let x=d;for(;x;){const v=this.nodes.get(x);v&&g.push(v),x=a.get(x)}return g.reverse(),g}o.delete(d);const f=this.nodes.get(d),p=l.get(d)??1/0;for(const g of f.neighbors){const x=this.nodes.get(g);if(!x)continue;const v=i!==0?1+.16*Math.abs(Math.sin(i*19.3+x.x*.7+x.z*1.1)):1,u=Ot(f,x)*v,m=p+u;m<(l.get(g)??1/0)&&(a.set(g,d),l.set(g,m),c.set(g,m+Ot(x,s)),o.add(g))}}return[s]}getNodesByTag(e){return this.nodeList.filter(n=>{var i;return(i=n.tags)==null?void 0:i.includes(e)})}}function HT(t){const e=t?Ke.CROUCH_HEIGHT/Ke.STAND_HEIGHT:1;return[{zone:"head",minX:-.145,maxX:.145,minY:1.43*e,maxY:1.77*e,minZ:-.145,maxZ:.145},{zone:"chest",minX:-.22,maxX:.22,minY:1.08*e,maxY:1.43*e,minZ:-.15,maxZ:.15},{zone:"stomach",minX:-.2,maxX:.2,minY:.78*e,maxY:1.08*e,minZ:-.14,maxZ:.14},{zone:"arm",minX:-.36,maxX:-.21,minY:.88*e,maxY:1.41*e,minZ:-.22,maxZ:.15},{zone:"arm",minX:.21,maxX:.36,minY:.88*e,maxY:1.41*e,minZ:-.22,maxZ:.15},{zone:"leg",minX:-.21,maxX:-.02,minY:0,maxY:.78*e,minZ:-.15,maxZ:.15},{zone:"leg",minX:.02,maxX:.21,minY:0,maxY:.78*e,minZ:-.15,maxZ:.15}]}function VT(t,e,n,i,r){const s=ia(e);let o=n,a=null;for(const l of r){if(!l.alive||l.id===i.id||l.team===i.team)continue;const c=l.position.x-t.x,d=l.position.y+.9-t.y,h=l.position.z-t.z;if(Math.hypot(c,d,h)-1.3>o)continue;const p=HT(l.crouching);for(const g of p){const x=Math.cos(-l.yaw),v=Math.sin(-l.yaw),u=t.x-l.position.x,m=t.z-l.position.z,_={x:u*x-m*v,y:t.y-l.position.y,z:u*v+m*x},y={x:s.x*x-s.z*v,y:s.y,z:s.x*v+s.z*x},b={id:`${l.id}_${g.zone}`,minX:g.minX,maxX:g.maxX,minY:g.minY,maxY:g.maxY,minZ:g.minZ,maxZ:g.maxZ,material:"concrete"},T=cc(_,y,o,b);T&&T.distance<o&&(o=T.distance,a={actor:l,zone:g.zone,distance:T.distance,point:{x:t.x+s.x*T.distance,y:t.y+s.y*T.distance,z:t.z+s.z*T.distance}})}}return a}function GT(t,e,n){const i=hy[e],r=t.baseDamage*i;if(!(n.armor>0&&(e==="chest"||e==="stomach"||e==="arm"||e==="head"&&n.hasHelmet)))return{healthDamage:Math.max(1,Math.round(r)),armorLoss:0};const o=Ve(t.armorPenetration,.25,1),a=r*(1-o)*.55,l=Math.min(n.armor,Math.ceil(a)),c=a>0?l/a:1,d=r*o+r*(1-o)*(1-c);return{healthDamage:Math.max(1,Math.round(d)),armorLoss:l}}function WT(t,e,n,i,r,s){const o=s.raycastWorld(t,e,n.range,"bullet"),a=o?o.distance:n.range,l=VT(t,e,a,i,r);if(l){const{healthDamage:d,armorLoss:h}=GT(n,l.zone,l.actor);return{endPoint:l.point,hitWorld:!1,hitActor:l.actor,hitZone:l.zone,damage:d,armorAbsorbed:h}}if(o)return{endPoint:o.point,hitWorld:!0,hitNormal:o.normal,damage:0,armorAbsorbed:0};const c=ia(e);return{endPoint:{x:t.x+c.x*n.range,y:t.y+c.y*n.range,z:t.z+c.z*n.range},hitWorld:!1,damage:0,armorAbsorbed:0}}class XT{constructor(e){J(this,"map");J(this,"movementBoxes");J(this,"sightBoxes");J(this,"bulletBoxes");this.map=e,this.movementBoxes=e.boxes.filter(n=>n.blocksMovement!==!1),this.sightBoxes=e.boxes.filter(n=>n.blocksSight!==!1),this.bulletBoxes=e.boxes.filter(n=>n.blocksBullets!==!1)}getFloorHeight(e,n,i){let r=-100;const s=i+Ke.MAX_STEP_HEIGHT;for(const o of this.movementBoxes)o.yaw||e>=o.minX-.15&&e<=o.maxX+.15&&n>=o.minZ-.15&&n<=o.maxZ+.15&&o.maxY<=s&&o.maxY>r&&(r=o.maxY);for(const o of this.map.ramps){const a=D_(o,e,n);a!==null&&a<=s+.18&&a>r&&(r=a)}return r}getCeilingHeight(e,n,i){let r=1e3;for(const s of this.movementBoxes)s.yaw||e>=s.minX&&e<=s.maxX&&n>=s.minZ&&n<=s.maxZ&&s.minY>i+.3&&s.minY<r&&(r=s.minY);return r}stepCharacter(e,n,i,r,s){const o=r.crouch?Ke.CROUCH_HEIGHT:Ke.STAND_HEIGHT,a=Ke.PLAYER_RADIUS;let l=n.x,c=n.z;const d=Math.hypot(r.wishX,r.wishZ),h=d>1e-5?r.wishX/d:0,f=d>1e-5?r.wishZ/d:0;if(i){const y=Math.hypot(l,c);if(y>.001){const T=Math.max(y,1.5)*8.5*s,A=Math.max(0,y-T)/y;l*=A,c*=A}if(d>1e-5){const b=l*h+c*f,T=r.maxSpeed-b;if(T>0){const A=Math.min(T,11.5*r.maxSpeed*s);l+=h*A,c+=f*A}}}else if(d>1e-5){const y=l*h+c*f,b=r.maxSpeed-y;if(b>0){const T=Math.min(b,Ke.AIR_ACCEL*r.maxSpeed*s);l+=h*T,c+=f*T}}let p=n.y,g=i;g&&r.jump&&(p=Ke.JUMP_SPEED,g=!1),g||(p-=Ke.GRAVITY*s);let x=e.x+l*s,v=e.z+c*s,u=e.y+p*s;for(let y=0;y<3;y++)for(const b of this.movementBoxes){if(b.maxY<=u+Ke.MAX_STEP_HEIGHT||b.minY>=u+o-.05)continue;const T=RT(x,v,a,b);if(T){x+=T.px,v+=T.pz;const A=Math.hypot(T.px,T.pz);if(A>1e-6){const C=T.px/A,E=T.pz/A,S=l*C+c*E;S<0&&(l-=S*C,c-=S*E)}}}const m=this.getFloorHeight(x,v,e.y);u<=m||g&&p<=0&&u-m<=.36?(u=m,p=0,g=!0):g=!1;const _=this.getCeilingHeight(x,v,u);return u+o>_&&(u=Math.max(m,_-o),p>0&&(p=0)),e.x=Ve(x,this.map.bounds.minX+.5,this.map.bounds.maxX-.5),e.y=u,e.z=Ve(v,this.map.bounds.minZ+.5,this.map.bounds.maxZ-.5),n.x=l,n.y=p,n.z=c,{grounded:g}}raycastWorld(e,n,i,r="bullet"){const s=ia(n),o=r==="sight"?this.sightBoxes:this.bulletBoxes;let a=null,l=i;for(const c of o){const d=cc(e,s,l,c);d&&d.distance<l&&(l=d.distance,a={...d,id:c.id})}for(const c of this.map.ramps){const d=bT(e,s,l,c);d&&d.distance<l&&(l=d.distance,a={...d,id:c.id})}return a}hasLineOfSight(e,n){const i=Ot(e,n);if(i<.05)return!0;const r={x:(n.x-e.x)/i,y:(n.y-e.y)/i,z:(n.z-e.z)/i};return this.raycastWorld(e,r,i-.12,"sight")===null}getPlantZoneAt(e){for(const n of this.map.plantZones)if(e.x>=n.minX&&e.x<=n.maxX&&e.z>=n.minZ&&e.z<=n.maxZ&&Math.abs(e.y-n.y)<=1.2)return n;return null}getAreaNameAt(e,n){let i="Dust2",r=1/0;for(const s of this.map.areaLabels){const o=Math.hypot(e-s.x,n-s.z);o<r&&(r=o,i=`${s.name} (${s.cnName})`)}return i}isInTunnel(e,n){const i=e>=-40&&e<=-23&&n>=-14&&n<=14,r=e>=-24&&e<=-8&&n>=-3&&n<=5,s=e>=24&&e<=36&&n>=4&&n<=14;return i||r||s}}class jT{constructor(e,n){J(this,"container");J(this,"onHudUpdate");J(this,"scene");J(this,"camera");J(this,"renderer");J(this,"mapData");J(this,"physics");J(this,"nav");J(this,"bots");J(this,"sound");J(this,"viewmodel");J(this,"rigs",new Map);J(this,"c4PropGroup");J(this,"c4PropLed");J(this,"effects",[]);J(this,"actors",[]);J(this,"controlledId","");J(this,"viewedId","");J(this,"playerTeam","CT");J(this,"matchStarted",!1);J(this,"startWithFullBuy",!1);J(this,"roundNumber",1);J(this,"ctScore",0);J(this,"tScore",0);J(this,"ctLossStreak",0);J(this,"tLossStreak",0);J(this,"phase","freeze");J(this,"phaseTimer",ot.FREEZE_TIME);J(this,"roundTimeElapsed",0);J(this,"roundWinner",null);J(this,"roundWinReason","");J(this,"matchWinner",null);J(this,"announcement",null);J(this,"announcementUntil",0);J(this,"c4",{state:"carried",carrierId:null,planterId:null,defuserId:null,position:{x:0,y:0,z:0},site:null,plantProgress:0,defuseProgress:0,bombTimer:ot.C4_EXPLODE_TIME,bombDuration:ot.C4_EXPLODE_TIME});J(this,"nextBombBeepAt",0);J(this,"nextPlantSoundAt",0);J(this,"wasDefusingLastTick",!1);J(this,"killfeed",[]);J(this,"hitmarker",null);J(this,"damageIndicators",[]);J(this,"dmgIndicatorId",1);J(this,"screenShake",0);J(this,"keys",new Set);J(this,"mouseDownLeft",!1);J(this,"mouseJustPressedLeft",!1);J(this,"pointerLocked",!1);J(this,"buyMenuOpen",!1);J(this,"scoreboardOpen",!1);J(this,"pauseMenuOpen",!1);J(this,"sensitivity",1);J(this,"simTime",0);J(this,"accumulator",0);J(this,"lastRafTime",0);J(this,"rafId",0);J(this,"lastHudEmit",0);J(this,"destroyed",!1);J(this,"loop",e=>{if(this.destroyed)return;const n=Math.min(Ke.MAX_FRAME_DT,Math.max(0,(e-this.lastRafTime)/1e3));if(this.lastRafTime=e,this.matchStarted&&!this.pauseMenuOpen)for(this.accumulator+=n;this.accumulator>=Ke.FIXED_DT;)this.fixedUpdate(Ke.FIXED_DT),this.accumulator-=Ke.FIXED_DT;this.renderFrame(n),e-this.lastHudEmit>=40&&this.emitHud(!1),this.rafId=requestAnimationFrame(this.loop)});J(this,"handleKeyDown",e=>{if(this.keys.add(e.code),!this.matchStarted)return;if(e.code==="Tab"){e.preventDefault(),this.scoreboardOpen=!0,this.emitHud(!0);return}if(e.code==="Space"&&e.preventDefault(),e.code==="KeyB"){e.preventDefault(),this.toggleBuyMenu();return}if(e.code==="Escape"&&this.buyMenuOpen){e.preventDefault(),this.toggleBuyMenu(!1);return}const n=this.actors.find(i=>i.id===this.controlledId);if(n){if(!n.alive){e.code==="KeyF"?this.takeOverSpectatedBot():e.code==="BracketLeft"?this.cycleSpectate(-1):e.code==="BracketRight"&&this.cycleSpectate(1);return}this.buyMenuOpen||this.pauseMenuOpen||(e.code==="Digit1"?this.switchActorSlot(n,"primary"):e.code==="Digit2"?this.switchActorSlot(n,"secondary"):e.code==="Digit3"?this.switchActorSlot(n,"melee"):e.code==="Digit4"?this.switchActorSlot(n,"c4"):e.code==="KeyQ"?this.switchActorSlot(n,n.lastWeaponSlot):e.code==="KeyR"&&this.startReload(n))}});J(this,"handleKeyUp",e=>{this.keys.delete(e.code),e.code==="Tab"&&(this.scoreboardOpen=!1,this.emitHud(!0))});J(this,"handleMouseMove",e=>{if(!this.pointerLocked||!this.matchStarted||this.buyMenuOpen||this.pauseMenuOpen)return;const n=this.actors.find(s=>s.id===this.controlledId);if(!n||!n.alive)return;const i=n.scopeLevel===2?.25:n.scopeLevel===1?.48:1,r=.0021*this.sensitivity*i;n.yaw=Rs(n.yaw-e.movementX*r),n.pitch=Ve(n.pitch-e.movementY*r,-1.46,1.46)});J(this,"handleMouseDown",e=>{if(this.sound.unlock(),!this.matchStarted||this.buyMenuOpen||this.pauseMenuOpen)return;if(!this.pointerLocked){this.requestPointerLock();return}const n=this.actors.find(i=>i.id===this.controlledId);if(n){if(!n.alive){e.button===0?this.cycleSpectate(1):e.button===2&&this.cycleSpectate(-1);return}if(e.button===0)this.mouseDownLeft=!0,this.mouseJustPressedLeft=!0;else if(e.button===2){const i=n.activeSlot==="c4"?null:n.inventory[n.activeSlot];if(i){const r=_t[i.weaponId];r.scopeFovs&&r.scopeFovs.length>0&&this.simTime>=n.reloadingUntil&&(n.scopeLevel=(n.scopeLevel+1)%(r.scopeFovs.length+1),this.sound.playScope(),this.emitHud(!0))}}}});J(this,"handleMouseUp",e=>{e.button===0&&(this.mouseDownLeft=!1)});J(this,"handleWheel",e=>{if(!this.pointerLocked||this.buyMenuOpen||this.pauseMenuOpen)return;const n=this.actors.find(a=>a.id===this.controlledId);if(!n||!n.alive)return;const i=[];n.inventory.primary&&i.push("primary"),n.inventory.secondary&&i.push("secondary"),i.push("melee"),n.hasC4&&i.push("c4");const r=i.indexOf(n.activeSlot),s=e.deltaY>0?1:-1,o=i[(r+s+i.length)%i.length];this.switchActorSlot(n,o)});J(this,"handlePointerLockChange",()=>{this.pointerLocked=document.pointerLockElement===this.renderer.domElement,!this.pointerLocked&&this.matchStarted&&!this.buyMenuOpen?(this.pauseMenuOpen=!0,this.mouseDownLeft=!1,this.keys.clear()):this.pointerLocked&&(this.pauseMenuOpen=!1),this.emitHud(!0)});J(this,"handleResize",()=>{const e=Math.max(1,this.container.clientWidth),n=Math.max(1,this.container.clientHeight);this.camera.aspect=e/n,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,n)});J(this,"handleContextMenu",e=>{e.preventDefault()});this.container=e,this.onHudUpdate=n,this.scene=new ST,this.camera=new Sn(Ke.DEFAULT_FOV,Math.max(1,e.clientWidth)/Math.max(1,e.clientHeight),.08,240),this.scene.add(this.camera),this.renderer=new yT({antialias:!0,powerPreference:"high-performance"}),this.renderer.setSize(e.clientWidth,e.clientHeight),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Kg,e.appendChild(this.renderer.domElement),this.mapData=Yg(),this.physics=new XT(this.mapData),this.nav=new BT,this.bots=new PT(this.nav,this.physics),this.sound=new LT,OT(this.scene,this.mapData),this.viewmodel=new DT,this.camera.add(this.viewmodel.root),this.c4PropGroup=new kt;const i=new ye(new Ce(.28,.11,.36),new Ne({color:12099435,roughness:.72}));i.position.y=.055,i.castShadow=!0;const r=new ye(new Ce(.14,.02,.16),new Ne({color:2106410,roughness:.5}));r.position.set(0,.115,.03),this.c4PropLed=new ye(new Ce(.05,.04,.05),new ui({color:16720418})),this.c4PropLed.position.set(.07,.13,-.09),this.c4PropGroup.add(i,r,this.c4PropLed),this.c4PropGroup.visible=!1,this.scene.add(this.c4PropGroup),this.initMatch("CT",!1,!1),this.bindEvents(),this.lastRafTime=performance.now(),this.rafId=requestAnimationFrame(this.loop)}startMatch(e,n=!1){this.sound.unlock(),this.initMatch(e,n,!0),this.requestPointerLock(),this.emitHud(!0)}restartMatch(){this.startMatch(this.playerTeam,this.startWithFullBuy)}setSensitivity(e){this.sensitivity=Ve(e,.2,3),this.emitHud(!0)}toggleBuyMenu(e){if(!this.matchStarted)return;const n=e??!this.buyMenuOpen;this.buyMenuOpen=n,n&&document.pointerLockElement===this.renderer.domElement?document.exitPointerLock():!n&&!this.pauseMenuOpen&&this.requestPointerLock(),this.emitHud(!0)}resumeGame(){this.pauseMenuOpen=!1,this.buyMenuOpen=!1,this.requestPointerLock(),this.emitHud(!0)}requestPointerLock(){var e,n;this.sound.unlock(),document.pointerLockElement!==this.renderer.domElement&&((n=(e=this.renderer.domElement).requestPointerLock)==null||n.call(e))}isPistolRound(){return this.roundNumber===1&&!this.startWithFullBuy}isInBuyZone(e){return this.phase==="freeze"?!0:this.phase==="live"&&this.roundTimeElapsed<=ot.BUY_WINDOW_TIME?(e.team==="CT"?this.mapData.ctSpawns:this.mapData.tSpawns).some(i=>nf(e.position.x,e.position.z,i.x,i.z)<12.5):!1}buyWeapon(e){const n=this.actors.find(s=>s.id===this.controlledId);if(!n||!n.alive||!this.isInBuyZone(n))return!1;const i=_t[e];if(!i||i.isMelee||i.teamRestriction&&i.teamRestriction!==n.team||this.isPistolRound()&&i.slot==="primary"||n.money<i.price)return!1;const r=n.inventory[i.slot];return(r==null?void 0:r.weaponId)===e&&r.ammoReserve>=i.reserveMax?!1:(n.money-=i.price,n.inventory[i.slot]=pi(e),n.activeSlot=i.slot,n.scopeLevel=0,n.reloadingUntil=0,this.viewmodel.triggerDraw(),this.sound.playReload(e),this.emitHud(!0),!0)}buyArmor(e){const n=this.actors.find(r=>r.id===this.controlledId);if(!n||!n.alive||!this.isInBuyZone(n))return!1;const i=e?ct.KEVLAR_HELMET_PRICE:ct.KEVLAR_PRICE;return this.isPistolRound()&&e||n.money<i||n.armor>=100&&(!e||n.hasHelmet)?!1:(n.money-=i,n.armor=100,e&&(n.hasHelmet=!0),this.emitHud(!0),!0)}takeOverSpectatedBot(){const e=this.actors.find(i=>i.id===this.controlledId),n=this.actors.find(i=>i.id===this.viewedId);!e||e.alive||!n||!n.alive||n.team!==e.team||n.isHuman||(e.isHuman=!1,n.isHuman=!0,this.controlledId=n.id,this.viewedId=n.id,this.showAnnouncement(`控制接管: ${n.name}`,2.5),this.viewmodel.triggerDraw(),this.emitHud(!0))}initMatch(e,n,i){this.playerTeam=e,this.startWithFullBuy=n,this.matchStarted=i,this.roundNumber=1,this.ctScore=0,this.tScore=0,this.ctLossStreak=0,this.tLossStreak=0,this.matchWinner=null,this.killfeed=[],this.buyMenuOpen=!1,this.pauseMenuOpen=!1;for(const s of this.rigs.values())this.scene.remove(s.root);this.rigs.clear(),this.actors=[];const r=n?1e4:ct.PISTOL_START_MONEY;for(let s=0;s<5;s++){const o=e==="CT"&&s===0,a=this.createActor(`ct_${s}`,o?"YOU (CT)":Rp[s],"CT",o,r);this.actors.push(a);const l=new Um("CT");this.rigs.set(a.id,l),this.scene.add(l.root)}for(let s=0;s<5;s++){const o=e==="T"&&s===0,a=this.createActor(`t_${s}`,o?"YOU (T)":bp[s],"T",o,r);this.actors.push(a);const l=new Um("T");this.rigs.set(a.id,l),this.scene.add(l.root)}this.setupRound()}createActor(e,n,i,r,s){const o=kc(i);return{id:e,name:n,team:i,isHuman:r,alive:!0,hp:100,maxHp:100,armor:100,hasHelmet:!1,money:s,kills:0,deaths:0,position:{x:0,y:0,z:0},velocity:{x:0,y:0,z:0},yaw:0,pitch:0,grounded:!0,crouching:!1,walking:!1,activeSlot:"secondary",lastWeaponSlot:"secondary",inventory:{primary:null,secondary:pi(o),melee:pi("knife")},hasC4:!1,reloadingUntil:0,reloadDuration:0,nextFireTime:0,equipReadyTime:0,recoilPitch:0,recoilYaw:0,spreadBloom:0,scopeLevel:0,stepAccum:0,animWalkPhase:Math.random()*6,muzzleFlashUntil:0,hurtFlashUntil:0,lastHitZone:null,spottedByEnemyUntil:0,bot:{intent:"HOLD",targetSite:"A",assignedNodeId:"ct_spawn_center",path:[],pathIndex:0,targetEnemyId:null,lastEnemySeenPos:null,lastEnemySeenAt:-10,reactionReadyAt:0,burstCounter:0,burstCooldownUntil:0,strafeDir:1,strafeTimer:1,stuckTimer:0,lastProgressPos:{x:0,y:0,z:0},repathAt:0,noiseOffset:1}}}setupRound(){for(const a of this.actors)a.isHuman=this.playerTeam==="CT"&&a.id==="ct_0"||this.playerTeam==="T"&&a.id==="t_0",a.name=a.isHuman?`YOU (${a.team})`:a.team==="CT"?Rp[Number(a.id.split("_")[1])]:bp[Number(a.id.split("_")[1])];const e=this.actors.find(a=>a.isHuman);this.controlledId=e.id,this.viewedId=e.id;let n=0,i=0;const r=this.isPistolRound();for(const a of this.actors){const l=!a.alive;if(a.alive=!0,a.hp=100,a.velocity={x:0,y:0,z:0},a.pitch=0,a.crouching=!1,a.walking=!1,a.reloadingUntil=0,a.recoilPitch=0,a.recoilYaw=0,a.spreadBloom=0,a.scopeLevel=0,a.hasC4=!1,a.spottedByEnemyUntil=0,a.hurtFlashUntil=0,a.muzzleFlashUntil=0,r)a.inventory.primary=null,a.inventory.secondary=pi(kc(a.team)),a.armor=100,a.hasHelmet=!1,a.activeSlot="secondary",a.lastWeaponSlot="secondary";else{if(l||!a.inventory.secondary)a.inventory.secondary=pi(kc(a.team));else{const c=_t[a.inventory.secondary.weaponId];a.inventory.secondary.ammoInMag=c.magSize,a.inventory.secondary.ammoReserve=c.reserveMax}if(l)a.inventory.primary=null,a.armor=0,a.hasHelmet=!1;else if(a.inventory.primary){const c=_t[a.inventory.primary.weaponId];a.inventory.primary.ammoInMag=c.magSize,a.inventory.primary.ammoReserve=c.reserveMax}a.isHuman?this.startWithFullBuy&&!a.inventory.primary&&(a.inventory.primary=pi(a.team==="CT"?"m4a4":"ak47"),a.armor=100,a.hasHelmet=!0):this.botAutoBuy(a,a.team==="CT"?n:i),a.activeSlot=a.inventory.primary?"primary":"secondary",a.lastWeaponSlot=a.activeSlot}if(a.team==="CT"){const c=this.mapData.ctSpawns[n%this.mapData.ctSpawns.length];a.position={...c},a.yaw=Math.PI,n++}else{const c=this.mapData.tSpawns[i%this.mapData.tSpawns.length];a.position={...c},a.yaw=0,i++}}const s=this.actors.filter(a=>a.team==="T"),o=this.playerTeam==="T"&&this.roundNumber%2===1?s[0]:s[1+this.roundNumber%Math.max(1,s.length-1)];o.hasC4=!0,this.c4={state:"carried",carrierId:o.id,planterId:null,defuserId:null,position:{...o.position},site:null,plantProgress:0,defuseProgress:0,bombTimer:ot.C4_EXPLODE_TIME,bombDuration:ot.C4_EXPLODE_TIME},this.c4PropGroup.visible=!1,this.nextBombBeepAt=0,this.wasDefusingLastTick=!1,this.bots.assignRoundRoles(this.actors,this.roundNumber),this.phase="freeze",this.phaseTimer=ot.FREEZE_TIME,this.roundTimeElapsed=0,this.roundWinner=null,this.roundWinReason="",this.hitmarker=null,this.damageIndicators=[],r?this.showAnnouncement(`ROUND ${this.roundNumber} • 手枪局 (PISTOL ROUND)`,3.5):this.showAnnouncement(`ROUND ${this.roundNumber} • 按 [B] 购买装备`,3.2),this.sound.playRoundEvent("start"),this.viewmodel.triggerDraw(),this.emitHud(!0)}botAutoBuy(e,n){var i;if((e.armor<80||!e.hasHelmet)&&(e.money>=ct.KEVLAR_HELMET_PRICE?(e.money-=ct.KEVLAR_HELMET_PRICE,e.armor=100,e.hasHelmet=!0):e.money>=ct.KEVLAR_PRICE&&e.armor<70&&(e.money-=ct.KEVLAR_PRICE,e.armor=100)),!e.inventory.primary)if(n===2&&e.money>=_t.awp.price)e.money-=_t.awp.price,e.inventory.primary=pi("awp");else{const r=e.team==="CT"?"m4a4":"ak47",s=_t[r].price;e.money>=s?(e.money-=s,e.inventory.primary=pi(r)):e.money>=_t.deagle.price&&((i=e.inventory.secondary)==null?void 0:i.weaponId)!=="deagle"&&(e.money-=_t.deagle.price,e.inventory.secondary=pi("deagle"))}}showAnnouncement(e,n=2.8){this.announcement=e,this.announcementUntil=this.simTime+n}fixedUpdate(e){var s;if(this.simTime+=e,this.screenShake=Math.max(0,this.screenShake-e*5.5),this.phase==="freeze")this.phaseTimer-=e,this.phaseTimer<=0&&(this.phase="live",this.phaseTimer=ot.ROUND_TIME,this.buyMenuOpen=!1,this.showAnnouncement("GO! 战斗开始",1.8),this.sound.playRoundEvent("start"),this.emitHud(!0));else if(this.phase==="live")this.roundTimeElapsed+=e,this.c4.state!=="planted"&&(this.phaseTimer-=e);else if(this.phase==="round_end"&&(this.phaseTimer-=e,this.phaseTimer<=0)){if(this.ctScore>=ot.WIN_SCORE||this.tScore>=ot.WIN_SCORE||this.roundNumber>=ot.MAX_ROUNDS){this.matchWinner=this.ctScore>=this.tScore?"CT":"T",this.initMatch(this.playerTeam,this.startWithFullBuy,!0);return}this.roundNumber++,this.setupRound();return}const n=this.phase==="freeze";let i=!1,r=!1;for(const o of this.actors){if(!o.alive)continue;if(o.reloadingUntil>0&&this.simTime>=o.reloadingUntil){o.reloadingUntil=0;const l=o.activeSlot==="c4"?null:o.inventory[o.activeSlot];if(l){const d=_t[l.weaponId].magSize-l.ammoInMag,h=Math.min(d,l.ammoReserve);l.ammoInMag+=h,l.ammoReserve-=h}}if(o.recoilPitch=Kt(o.recoilPitch,0,Math.min(1,e*8.5)),o.recoilYaw=Kt(o.recoilYaw,0,Math.min(1,e*8.5)),o.spreadBloom=Math.max(0,o.spreadBloom-e*.14),o.isHuman){const l=this.updateHumanActor(o,e,n);l.wantPlant&&(i=!0),l.wantDefuse&&(r=!0)}else{const l=this.bots.updateBot(o,this.actors,this.c4,this.mapData.plantZones,this.simTime,e,n);l.switchSlot&&this.switchActorSlot(o,l.switchSlot),o.scopeLevel=l.wantScope,o.crouching=l.move.crouch;const c=this.physics.stepCharacter(o.position,o.velocity,o.grounded,l.move,e);o.grounded=c.grounded,n||(l.reload&&this.startReload(o),l.fire&&this.tryFireWeapon(o),l.wantPlant&&(this.advanceC4Plant(o,e),i=!0),l.wantDefuse&&(this.advanceC4Defuse(o,e),r=!0))}const a=Math.hypot(o.velocity.x,o.velocity.z);o.grounded&&a>.45&&(o.animWalkPhase+=a*e*2.2,o.stepAccum+=a*e,o.stepAccum>=2.15&&(o.stepAccum=0,o.id===this.viewedId&&!o.walking&&!o.crouching&&this.sound.playFootstep(!1,this.physics.isInTunnel(o.position.x,o.position.z))))}!i&&this.c4.state==="planting"&&(this.c4.state="carried",this.c4.plantProgress=0,this.c4.planterId=null),r||(this.c4.defuseProgress=0,this.c4.defuserId=null,this.wasDefusingLastTick=!1),this.updateC4Tick(e),this.checkRoundWinConditions();for(let o=this.effects.length-1;o>=0;o--){const a=this.effects[o];(s=a.update)==null||s.call(a,e),this.simTime>=a.expiresAt&&(this.scene.remove(a.mesh),this.effects.splice(o,1))}this.mouseJustPressedLeft=!1}updateHumanActor(e,n,i){var T,A;const r=!this.buyMenuOpen&&!this.pauseMenuOpen;let s=0,o=0;r&&(this.keys.has("KeyW")&&(s+=1),this.keys.has("KeyS")&&(s-=1),this.keys.has("KeyD")&&(o+=1),this.keys.has("KeyA")&&(o-=1)),e.walking=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight"),e.crouching=this.keys.has("ControlLeft")||this.keys.has("KeyC");const a=r&&this.keys.has("Space"),l=-Math.sin(e.yaw),c=-Math.cos(e.yaw),d=Math.cos(e.yaw),h=-Math.sin(e.yaw),f=l*s+d*o,p=c*s+h*o,g=e.activeSlot==="c4"?_t.knife:_t[((T=e.inventory[e.activeSlot])==null?void 0:T.weaponId)??"knife"],x=e.crouching?Ke.CROUCH_SPEED:e.walking?Ke.WALK_SPEED:Ke.RUN_SPEED,v=i?0:x*g.moveSpeedMult*(e.scopeLevel>0?.65:1),u=r&&this.keys.has("KeyE"),m=e.hasC4?this.physics.getPlantZoneAt(e.position):null,_=!i&&this.phase==="live"&&e.team==="T"&&e.hasC4&&m!==null&&this.c4.state!=="planted"&&(u||e.activeSlot==="c4"&&this.mouseDownLeft),y=!i&&this.phase==="live"&&e.team==="CT"&&this.c4.state==="planted"&&u&&Ot(e.position,this.c4.position)<=ot.C4_INTERACT_RADIUS,b=this.physics.stepCharacter(e.position,e.velocity,e.grounded,{wishX:_?0:f,wishZ:_?0:p,maxSpeed:_?0:v,jump:!_&&a,crouch:e.crouching},n);return e.grounded=b.grounded,!i&&r&&this.pointerLocked&&(_?this.advanceC4Plant(e,n):y?this.advanceC4Defuse(e,n):e.activeSlot!=="c4"&&(_t[((A=e.inventory[e.activeSlot])==null?void 0:A.weaponId)??"knife"].isAutomatic?this.mouseDownLeft:this.mouseJustPressedLeft)&&this.tryFireWeapon(e)),{wantPlant:_,wantDefuse:y}}switchActorSlot(e,n){n==="primary"&&!e.inventory.primary||n==="secondary"&&!e.inventory.secondary||n==="c4"&&!e.hasC4||e.activeSlot!==n&&(e.activeSlot!=="c4"&&(e.lastWeaponSlot=e.activeSlot),e.activeSlot=n,e.scopeLevel=0,e.reloadingUntil=0,e.equipReadyTime=this.simTime+.16,e.id===this.viewedId&&this.viewmodel.triggerDraw())}startReload(e){if(e.activeSlot==="c4"||e.activeSlot==="melee")return;const n=e.inventory[e.activeSlot];if(!n)return;const i=_t[n.weaponId];n.ammoInMag>=i.magSize||n.ammoReserve<=0||this.simTime<e.reloadingUntil||(e.scopeLevel=0,e.reloadDuration=i.reloadTime,e.reloadingUntil=this.simTime+i.reloadTime,e.id===this.viewedId&&this.sound.playReload(i.id))}tryFireWeapon(e){if(e.activeSlot==="c4")return;const n=e.inventory[e.activeSlot];if(!n)return;const i=_t[n.weaponId];if(this.simTime<e.nextFireTime||this.simTime<e.equipReadyTime||this.simTime<e.reloadingUntil)return;if(!i.isMelee){if(n.ammoInMag<=0){n.ammoReserve>0&&this.startReload(e);return}n.ammoInMag--}const r=60/i.fireRateRPM;e.nextFireTime=this.simTime+r,e.muzzleFlashUntil=this.simTime+.055;const s=this.actors.find(x=>x.id===this.viewedId);this.sound.playWeaponFire(i.id,e.position,s==null?void 0:s.position,s==null?void 0:s.yaw),e.id===this.viewedId&&this.viewmodel.triggerFire(!!i.isMelee);const o=e.position.y+(e.crouching?Ke.CROUCH_EYE_HEIGHT:Ke.STAND_EYE_HEIGHT),a={x:e.position.x,y:o,z:e.position.z},l=Math.hypot(e.velocity.x,e.velocity.z);let c=i.baseSpread+l/Ke.RUN_SPEED*i.moveSpread+e.spreadBloom;e.crouching&&(c*=i.crouchSpreadFactor),e.grounded||(c+=.05),i.id==="awp"&&e.scopeLevel>0&&l<1&&(c=5e-4),e.isHuman||(c+=i.id==="awp"?.01:.016);const d=e.yaw+e.recoilYaw,h=Ve(e.pitch+e.recoilPitch,-1.45,1.45),f=CT(d,h),p=ia({x:f.x+oi(-c,c),y:f.y+oi(-c,c),z:f.z+oi(-c,c)}),g=WT(a,p,i,e,this.actors,this.physics);if(e.recoilPitch=Ve(e.recoilPitch+i.recoilPitch,-.3,.25),e.recoilYaw=Ve(e.recoilYaw+oi(-i.recoilYaw,i.recoilYaw),-.15,.15),e.spreadBloom=Math.min(.085,e.spreadBloom+(i.id==="ak47"?.016:.009)),e.isHuman&&(e.pitch=Ve(e.pitch+i.recoilPitch*.45,-1.46,1.46),e.yaw=Rs(e.yaw+oi(-i.recoilYaw*.25,i.recoilYaw*.25)),i.id==="awp"&&e.scopeLevel>0&&(e.scopeLevel=0)),!i.isMelee){const x={x:a.x+p.x*.45+Math.cos(e.yaw)*.09,y:a.y+p.y*.45-.06,z:a.z+p.z*.45-Math.sin(e.yaw)*.09};this.spawnTracer(x,g.endPoint)}g.hitActor&&g.hitZone?this.applyHitDamage(e,g.hitActor,g.damage,g.armorAbsorbed,g.hitZone,i.shortName,i.killReward,g.endPoint):g.hitWorld&&this.spawnImpact(g.endPoint,!1),!i.isMelee&&n.ammoInMag===0&&n.ammoReserve>0&&this.startReload(e)}applyHitDamage(e,n,i,r,s,o,a,l){n.hp=Math.max(0,n.hp-i),n.armor=Math.max(0,n.armor-r),n.hurtFlashUntil=this.simTime+.22,n.lastHitZone=s,n.spottedByEnemyUntil=Math.max(n.spottedByEnemyUntil,this.simTime+1),!n.isHuman&&n.alive&&(n.bot.lastEnemySeenPos={...e.position},n.bot.lastEnemySeenAt=this.simTime,n.bot.targetEnemyId=e.id,n.bot.reactionReadyAt=Math.min(n.bot.reactionReadyAt,this.simTime+.16)),this.spawnImpact(l,!0);const c=s==="head",d=n.hp<=0;if(e.id===this.viewedId&&(this.sound.playHitFeedback(c),this.hitmarker={until:this.simTime+.22,headshot:c,kill:d}),n.id===this.viewedId){const h=Math.atan2(-(e.position.x-n.position.x),-(e.position.z-n.position.z));this.damageIndicators.push({id:this.dmgIndicatorId++,fromAngle:Rs(h-n.yaw),until:this.simTime+.9}),this.screenShake=Math.min(.45,this.screenShake+.16)}d&&this.killActor(n,e,o,c,a),this.emitHud(!0)}killActor(e,n,i,r,s){if(e.alive=!1,e.hp=0,e.scopeLevel=0,e.reloadingUntil=0,e.deaths++,n&&n.id!==e.id&&(n.kills++,n.money=Math.min(ct.MAX_MONEY,n.money+s),n.id===this.viewedId&&this.sound.playKillChime()),e.hasC4&&this.c4.state!=="planted"){e.hasC4=!1,this.c4.state="dropped",this.c4.carrierId=null,this.c4.planterId=null,this.c4.plantProgress=0;const o=this.physics.getFloorHeight(e.position.x,e.position.z,e.position.y);this.c4.position={x:e.position.x,y:o,z:e.position.z},this.c4PropGroup.position.set(this.c4.position.x,this.c4.position.y,this.c4.position.z),this.c4PropGroup.visible=!0,this.showAnnouncement("C4 炸弹已掉落!",2.2)}if(this.killfeed.unshift({id:`${this.simTime.toFixed(3)}_${e.id}`,killerName:n?n.name:"C4 Bomb",killerTeam:n?n.team:"T",victimName:e.name,victimTeam:e.team,weaponShort:i,headshot:r,timestamp:this.simTime}),this.killfeed.length>5&&(this.killfeed.length=5),e.id===this.viewedId){const o=this.actors.find(a=>a.alive&&a.team===e.team);o&&(this.viewedId=o.id,this.viewmodel.triggerDraw())}}advanceC4Plant(e,n){const i=this.physics.getPlantZoneAt(e.position);if(!(!i||!e.hasC4||this.c4.state==="planted")&&(this.c4.state="planting",this.c4.planterId=e.id,this.c4.site=i.site,this.c4.plantProgress=Math.min(ot.C4_PLANT_TIME,this.c4.plantProgress+n),this.simTime>=this.nextPlantSoundAt&&(this.nextPlantSoundAt=this.simTime+.34,Ot(e.position,this.getListenerPos())<26&&this.sound.playC4PlantStep()),this.c4.plantProgress>=ot.C4_PLANT_TIME)){e.hasC4=!1,this.switchActorSlot(e,e.lastWeaponSlot),e.money=Math.min(ct.MAX_MONEY,e.money+ct.PLANT_BONUS);const r=this.physics.getFloorHeight(e.position.x,e.position.z,e.position.y);this.c4.state="planted",this.c4.carrierId=null,this.c4.planterId=null,this.c4.site=i.site,this.c4.position={x:e.position.x,y:r,z:e.position.z},this.c4.bombTimer=ot.C4_EXPLODE_TIME,this.c4.plantProgress=0,this.c4PropGroup.position.set(this.c4.position.x,this.c4.position.y,this.c4.position.z),this.c4PropGroup.visible=!0,this.nextBombBeepAt=this.simTime+.2,this.sound.playRoundEvent("planted"),this.showAnnouncement(`炸弹已安放在 ${i.site} 点! (${ot.C4_EXPLODE_TIME}s)`,3.2),this.emitHud(!0)}}advanceC4Defuse(e,n){this.c4.state==="planted"&&(Ot(e.position,this.c4.position)>ot.C4_INTERACT_RADIUS||(this.wasDefusingLastTick||(this.wasDefusingLastTick=!0,(e.id===this.viewedId||Ot(e.position,this.getListenerPos())<20)&&this.sound.playC4DefuseStart()),this.c4.defuserId=e.id,this.c4.defuseProgress=Math.min(ot.C4_DEFUSE_TIME,this.c4.defuseProgress+n),this.c4.defuseProgress>=ot.C4_DEFUSE_TIME&&(this.c4.state="defused",this.c4.defuseProgress=0,this.c4.defuserId=null,e.money=Math.min(ct.MAX_MONEY,e.money+ct.DEFUSE_BONUS),this.sound.playC4Defused(),this.endRound("CT","C4 炸弹已被成功拆除!"))))}updateC4Tick(e){if(this.c4.state==="dropped"){this.c4PropLed.visible=Math.floor(this.simTime*3)%2===0;for(const n of this.actors)if(!(!n.alive||n.team!=="T")&&Ot(n.position,this.c4.position)<=ot.C4_PICKUP_RADIUS){n.hasC4=!0,this.c4.state="carried",this.c4.carrierId=n.id,this.c4PropGroup.visible=!1,this.showAnnouncement(`${n.name} 拾取了 C4`,2),this.emitHud(!0);break}return}if(this.c4.state==="carried"&&this.c4.carrierId){const n=this.actors.find(i=>i.id===this.c4.carrierId);n&&(this.c4.position={...n.position});return}if(this.c4.state==="planted"){this.c4.bombTimer-=e;const n=Ve(1-this.c4.bombTimer/this.c4.bombDuration,0,1),i=Kt(.95,.14,n);if(this.c4PropLed.visible=this.simTime<this.nextBombBeepAt&&this.nextBombBeepAt-this.simTime<.11,this.simTime>=this.nextBombBeepAt){this.nextBombBeepAt=this.simTime+i;const r=this.actors.find(s=>s.id===this.viewedId);this.sound.playC4Beep(n,this.c4.position,r==null?void 0:r.position,r==null?void 0:r.yaw)}this.c4.bombTimer<=0&&this.triggerC4Explosion()}}triggerC4Explosion(){this.c4.state="exploded",this.c4.bombTimer=0,this.c4PropGroup.visible=!1;const e=this.actors.find(n=>n.id===this.viewedId);this.sound.playC4Explosion(this.c4.position,e==null?void 0:e.position,e==null?void 0:e.yaw),this.screenShake=.85,this.spawnExplosionVisual(this.c4.position);for(const n of this.actors){if(!n.alive)continue;const i=Ot(n.position,this.c4.position);if(i<=ot.C4_BLAST_RADIUS){const r=Math.round(160*(1-i/ot.C4_BLAST_RADIUS));n.hp=Math.max(0,n.hp-r),n.hp<=0&&this.killActor(n,null,"C4",!1,0)}}this.endRound("T","目标区域已摧毁 (C4 爆炸)!")}checkRoundWinConditions(){if(this.phase!=="live")return;const e=this.actors.filter(i=>i.team==="CT"&&i.alive).length,n=this.actors.filter(i=>i.team==="T"&&i.alive).length;if(e===0){this.endRound("T","CT 全员阵亡");return}if(n===0&&this.c4.state!=="planted"){this.endRound("CT","T 全员阵亡");return}this.phaseTimer<=0&&this.c4.state!=="planted"&&this.endRound("CT","回合时间耗尽")}endRound(e,n){if(this.phase==="round_end")return;this.phase="round_end",this.phaseTimer=ot.ROUND_END_TIME,this.roundWinner=e,this.roundWinReason=n,this.buyMenuOpen=!1,e==="CT"?(this.ctScore++,this.ctLossStreak=0,this.tLossStreak=Math.min(4,this.tLossStreak+1),this.sound.playRoundEvent("ct_win"),this.showAnnouncement(`COUNTER-TERRORISTS WIN • ${n}`,4.2)):(this.tScore++,this.tLossStreak=0,this.ctLossStreak=Math.min(4,this.ctLossStreak+1),this.sound.playRoundEvent("t_win"),this.showAnnouncement(`TERRORISTS WIN • ${n}`,4.2));const i=e==="CT"?ct.WIN_REWARD:Math.min(ct.LOSS_REWARD_MAX,ct.LOSS_REWARD_BASE+this.ctLossStreak*ct.LOSS_REWARD_STEP),r=e==="T"?ct.WIN_REWARD:Math.min(ct.LOSS_REWARD_MAX,ct.LOSS_REWARD_BASE+this.tLossStreak*ct.LOSS_REWARD_STEP);for(const s of this.actors)s.money=Math.min(ct.MAX_MONEY,s.money+(s.team==="CT"?i:r));this.emitHud(!0)}spawnTracer(e,n){const i=new On().setFromPoints([new k(e.x,e.y,e.z),new k(n.x,n.y,n.z)]),r=new P_({color:16770180,transparent:!0,opacity:.72}),s=new MT(i,r);this.scene.add(s),this.effects.push({mesh:s,expiresAt:this.simTime+.065})}spawnImpact(e,n){const i=new ye(new Ce(.11,.11,.11),new ui({color:n?14231078:16042092,transparent:!0,opacity:.9}));i.position.set(e.x,e.y,e.z),this.scene.add(i),this.effects.push({mesh:i,expiresAt:this.simTime+(n?.22:.16),update:r=>{i.scale.multiplyScalar(1+r*3.5)}})}spawnExplosionVisual(e){const n=new ye(new ch(.9,16,12),new ui({color:16739866,transparent:!0,opacity:.88}));n.position.set(e.x,e.y+.7,e.z),this.scene.add(n),this.effects.push({mesh:n,expiresAt:this.simTime+1.1,update:i=>{n.scale.addScalar(i*9.5),n.material.opacity=Math.max(0,n.material.opacity-i*.8)}})}getListenerPos(){const e=this.actors.find(n=>n.id===this.viewedId);return e?e.position:{x:0,y:0,z:0}}renderFrame(e){var i;const n=this.actors.find(r=>r.id===this.viewedId)??this.actors[0];if(n){const r=n.crouching?Ke.CROUCH_EYE_HEIGHT:Ke.STAND_EYE_HEIGHT,s=this.screenShake>0?(Math.random()-.5)*this.screenShake*.12:0,o=this.screenShake>0?(Math.random()-.5)*this.screenShake*.12:0;this.camera.position.set(n.position.x+s,n.position.y+r+o,n.position.z),this.camera.rotation.order="YXZ",this.camera.rotation.y=n.yaw,this.camera.rotation.x=n.pitch;const a=n.activeSlot==="c4"?null:_t[((i=n.inventory[n.activeSlot])==null?void 0:i.weaponId)??"knife"],l=n.alive&&n.scopeLevel>0&&(a!=null&&a.scopeFovs)?a.scopeFovs[Math.min(n.scopeLevel-1,a.scopeFovs.length-1)]:Ke.DEFAULT_FOV;Math.abs(this.camera.fov-l)>.1&&(this.camera.fov=Kt(this.camera.fov,l,Ve(e*18,0,1)),this.camera.updateProjectionMatrix())}for(const r of this.actors){const s=this.rigs.get(r.id);if(!s)continue;const o=r.id===this.viewedId&&r.alive;s.updateFromActor(r,this.simTime,e,o)}this.viewmodel.update(n??null,this.simTime,e),this.renderer.render(this.scene,this.camera)}emitHud(e){var m;const n=performance.now();if(!e&&n-this.lastHudEmit<36)return;this.lastHudEmit=n,this.killfeed=this.killfeed.filter(_=>this.simTime-_.timestamp<7),this.damageIndicators=this.damageIndicators.filter(_=>this.simTime<_.until),this.hitmarker&&this.simTime>=this.hitmarker.until&&(this.hitmarker=null);const i=this.actors.find(_=>_.id===this.controlledId)??this.actors[0],r=this.actors.find(_=>_.id===this.viewedId)??i,s=r.activeSlot==="c4"?null:_t[((m=r.inventory[r.activeSlot])==null?void 0:m.weaponId)??"knife"],o=r.activeSlot==="c4"?null:r.inventory[r.activeSlot],a=Math.hypot(r.velocity.x,r.velocity.z),l=s?Ve((s.baseSpread+a/Ke.RUN_SPEED*s.moveSpread+r.spreadBloom)*180,3,36):4,c=i.alive&&i.team==="T"&&i.hasC4&&this.c4.state!=="planted"?this.physics.getPlantZoneAt(i.position):null,d=i.alive&&i.team==="CT"&&this.c4.state==="planted"&&Ot(i.position,this.c4.position)<=ot.C4_INTERACT_RADIUS,h=this.actors.filter(_=>_.team==="CT"),f=this.actors.filter(_=>_.team==="T"),p=this.actors.map(_=>{const y=_.team===i.team,b=y||this.simTime<_.spottedByEnemyUntil;return{id:_.id,team:_.team,x:_.position.x,z:_.position.z,yaw:_.yaw,alive:_.alive,isViewed:_.id===r.id,spotted:b,hasC4:_.hasC4&&y}}),g=[...this.actors].sort((_,y)=>y.kills-_.kills||_.deaths-y.deaths).map(_=>{var y;return{id:_.id,name:_.name,team:_.team,isHuman:_.isHuman,alive:_.alive,kills:_.kills,deaths:_.deaths,money:_.money,hasC4:_.hasC4&&_.team===i.team,weaponName:_.inventory.primary?_t[_.inventory.primary.weaponId].shortName:_t[((y=_.inventory.secondary)==null?void 0:y.weaponId)??"knife"].shortName}}),x=this.simTime<r.reloadingUntil&&r.reloadDuration>0,v=x?Ve(1-(r.reloadingUntil-this.simTime)/r.reloadDuration,0,1):0,u={matchStarted:this.matchStarted,pointerLocked:this.pointerLocked,buyMenuOpen:this.buyMenuOpen,scoreboardOpen:this.scoreboardOpen,pauseMenuOpen:this.pauseMenuOpen,playerTeam:this.playerTeam,roundNumber:this.roundNumber,isPistolRound:this.isPistolRound(),phase:this.phase,phaseTimer:Math.max(0,this.phaseTimer),ctScore:this.ctScore,tScore:this.tScore,roundWinner:this.roundWinner,roundWinReason:this.roundWinReason,matchWinner:this.matchWinner,controlledId:i.id,viewedId:r.id,viewedName:r.name,viewedTeam:r.team,isDead:!i.alive,isSpectating:!i.alive&&r.id!==i.id&&r.alive,canTakeOverBot:!i.alive&&r.alive&&r.team===i.team&&!r.isHuman,humanAlive:i.alive,hp:r.hp,armor:r.armor,hasHelmet:r.hasHelmet,money:i.money,activeSlot:r.activeSlot,weaponId:r.activeSlot==="c4"?"c4":(s==null?void 0:s.id)??"knife",weaponName:r.activeSlot==="c4"?"C4 Explosive":(s==null?void 0:s.name)??"Knife",ammoInMag:(o==null?void 0:o.ammoInMag)??0,ammoReserve:(o==null?void 0:o.ammoReserve)??0,reloading:x,reloadProgress:v,hasPrimary:!!r.inventory.primary,primaryName:r.inventory.primary?_t[r.inventory.primary.weaponId].shortName:null,secondaryName:r.inventory.secondary?_t[r.inventory.secondary.weaponId].shortName:null,hasC4:r.hasC4,scopeLevel:r.scopeLevel,crosshairSpread:l,canPlantC4:!!c,plantSiteLabel:c?c.site:null,canDefuseC4:d,inBuyZone:this.isInBuyZone(i),currentAreaName:this.physics.getAreaNameAt(r.position.x,r.position.z),c4:{state:this.c4.state,site:this.c4.site,bombTimer:Math.max(0,this.c4.bombTimer),bombDuration:this.c4.bombDuration,plantProgress:this.c4.plantProgress/ot.C4_PLANT_TIME,defuseProgress:this.c4.defuseProgress/ot.C4_DEFUSE_TIME,x:this.c4.position.x,z:this.c4.position.z,visibleOnRadar:this.c4.state==="planted"||i.team==="T"&&(this.c4.state==="carried"||this.c4.state==="dropped"||this.c4.state==="planting")},ctAlive:h.filter(_=>_.alive).length,tAlive:f.filter(_=>_.alive).length,ctPlayersAlive:h.map(_=>_.alive),tPlayersAlive:f.map(_=>_.alive),killfeed:[...this.killfeed],minimapActors:p,scoreboard:g,hitmarker:this.hitmarker?{...this.hitmarker}:null,damageIndicators:[...this.damageIndicators],sensitivity:this.sensitivity,announcement:this.simTime<this.announcementUntil?this.announcement:null};this.onHudUpdate(u)}cycleSpectate(e){const n=this.actors.find(o=>o.id===this.controlledId);if(!n||n.alive)return;const i=this.actors.filter(o=>o.alive&&o.team===n.team);if(i.length===0)return;const s=(i.findIndex(o=>o.id===this.viewedId)+e+i.length)%i.length;this.viewedId=i[s].id,this.viewmodel.triggerDraw(),this.emitHud(!0)}bindEvents(){window.addEventListener("keydown",this.handleKeyDown),window.addEventListener("keyup",this.handleKeyUp),window.addEventListener("mousemove",this.handleMouseMove),window.addEventListener("mousedown",this.handleMouseDown),window.addEventListener("mouseup",this.handleMouseUp),window.addEventListener("wheel",this.handleWheel,{passive:!0}),document.addEventListener("pointerlockchange",this.handlePointerLockChange),window.addEventListener("resize",this.handleResize),this.renderer.domElement.addEventListener("contextmenu",this.handleContextMenu)}dispose(){this.destroyed=!0,cancelAnimationFrame(this.rafId),window.removeEventListener("keydown",this.handleKeyDown),window.removeEventListener("keyup",this.handleKeyUp),window.removeEventListener("mousemove",this.handleMouseMove),window.removeEventListener("mousedown",this.handleMouseDown),window.removeEventListener("mouseup",this.handleMouseUp),window.removeEventListener("wheel",this.handleWheel),document.removeEventListener("pointerlockchange",this.handlePointerLockChange),window.removeEventListener("resize",this.handleResize),this.renderer.domElement.removeEventListener("contextmenu",this.handleContextMenu),document.pointerLockElement===this.renderer.domElement&&document.exitPointerLock(),this.renderer.dispose(),this.renderer.domElement.parentElement===this.container&&this.container.removeChild(this.renderer.domElement)}}const YT=()=>{const t=In.useRef(null),e=In.useRef(null),[n,i]=In.useState(null);In.useEffect(()=>{const a=t.current;if(!a)return;const l=new jT(a,c=>{i(c)});return e.current=l,()=>{l.dispose(),e.current=null}},[]);const r=(a,l)=>{var c;(c=e.current)==null||c.startMatch(a,l)},s=a=>{var l;(l=e.current)==null||l.buyWeapon(a)},o=a=>{var l;(l=e.current)==null||l.buyArmor(a)};return I.jsxs("div",{className:"game-root",children:[I.jsx("div",{ref:t,className:"viewport-canvas"}),n&&n.matchStarted&&I.jsx(vy,{hud:n}),n&&n.buyMenuOpen&&I.jsx(my,{hud:n,onBuyWeapon:s,onBuyArmor:o,onClose:()=>{var a;return(a=e.current)==null?void 0:a.toggleBuyMenu(!1)}}),n&&n.scoreboardOpen&&n.matchStarted&&I.jsx(xy,{hud:n}),n&&I.jsx(yy,{hud:n,onStartMatch:r,onResume:()=>{var a;return(a=e.current)==null?void 0:a.resumeGame()},onRestart:()=>{var a;return(a=e.current)==null?void 0:a.restartMatch()},onSensitivityChange:a=>{var l;return(l=e.current)==null?void 0:l.setSensitivity(a)}})]})};vu.createRoot(document.getElementById("root")).render(I.jsx(tv.StrictMode,{children:I.jsx(YT,{})}));
