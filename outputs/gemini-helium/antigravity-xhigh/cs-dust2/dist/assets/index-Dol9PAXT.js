var px=Object.defineProperty;var mx=(s,e,t)=>e in s?px(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var Te=(s,e,t)=>mx(s,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const c of l.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&i(c)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function i(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();function G0(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Vu={exports:{}},Zo={},Wu={exports:{}},vt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var fm;function gx(){if(fm)return vt;fm=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),i=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),c=Symbol.for("react.context"),u=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),f=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),v=Symbol.iterator;function m(B){return B===null||typeof B!="object"?null:(B=v&&B[v]||B["@@iterator"],typeof B=="function"?B:null)}var M={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,w={};function y(B,te,ze){this.props=B,this.context=te,this.refs=w,this.updater=ze||M}y.prototype.isReactComponent={},y.prototype.setState=function(B,te){if(typeof B!="object"&&typeof B!="function"&&B!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,B,te,"setState")},y.prototype.forceUpdate=function(B){this.updater.enqueueForceUpdate(this,B,"forceUpdate")};function _(){}_.prototype=y.prototype;function P(B,te,ze){this.props=B,this.context=te,this.refs=w,this.updater=ze||M}var A=P.prototype=new _;A.constructor=P,E(A,y.prototype),A.isPureReactComponent=!0;var S=Array.isArray,z=Object.prototype.hasOwnProperty,N={current:null},D={key:!0,ref:!0,__self:!0,__source:!0};function F(B,te,ze){var ee,fe={},Se=null,xe=null;if(te!=null)for(ee in te.ref!==void 0&&(xe=te.ref),te.key!==void 0&&(Se=""+te.key),te)z.call(te,ee)&&!D.hasOwnProperty(ee)&&(fe[ee]=te[ee]);var Ce=arguments.length-2;if(Ce===1)fe.children=ze;else if(1<Ce){for(var Fe=Array(Ce),$e=0;$e<Ce;$e++)Fe[$e]=arguments[$e+2];fe.children=Fe}if(B&&B.defaultProps)for(ee in Ce=B.defaultProps,Ce)fe[ee]===void 0&&(fe[ee]=Ce[ee]);return{$$typeof:s,type:B,key:Se,ref:xe,props:fe,_owner:N.current}}function R(B,te){return{$$typeof:s,type:B.type,key:te,ref:B.ref,props:B.props,_owner:B._owner}}function b(B){return typeof B=="object"&&B!==null&&B.$$typeof===s}function O(B){var te={"=":"=0",":":"=2"};return"$"+B.replace(/[=:]/g,function(ze){return te[ze]})}var Z=/\/+/g;function K(B,te){return typeof B=="object"&&B!==null&&B.key!=null?O(""+B.key):te.toString(36)}function se(B,te,ze,ee,fe){var Se=typeof B;(Se==="undefined"||Se==="boolean")&&(B=null);var xe=!1;if(B===null)xe=!0;else switch(Se){case"string":case"number":xe=!0;break;case"object":switch(B.$$typeof){case s:case e:xe=!0}}if(xe)return xe=B,fe=fe(xe),B=ee===""?"."+K(xe,0):ee,S(fe)?(ze="",B!=null&&(ze=B.replace(Z,"$&/")+"/"),se(fe,te,ze,"",function($e){return $e})):fe!=null&&(b(fe)&&(fe=R(fe,ze+(!fe.key||xe&&xe.key===fe.key?"":(""+fe.key).replace(Z,"$&/")+"/")+B)),te.push(fe)),1;if(xe=0,ee=ee===""?".":ee+":",S(B))for(var Ce=0;Ce<B.length;Ce++){Se=B[Ce];var Fe=ee+K(Se,Ce);xe+=se(Se,te,ze,Fe,fe)}else if(Fe=m(B),typeof Fe=="function")for(B=Fe.call(B),Ce=0;!(Se=B.next()).done;)Se=Se.value,Fe=ee+K(Se,Ce++),xe+=se(Se,te,ze,Fe,fe);else if(Se==="object")throw te=String(B),Error("Objects are not valid as a React child (found: "+(te==="[object Object]"?"object with keys {"+Object.keys(B).join(", ")+"}":te)+"). If you meant to render a collection of children, use an array instead.");return xe}function de(B,te,ze){if(B==null)return B;var ee=[],fe=0;return se(B,ee,"","",function(Se){return te.call(ze,Se,fe++)}),ee}function le(B){if(B._status===-1){var te=B._result;te=te(),te.then(function(ze){(B._status===0||B._status===-1)&&(B._status=1,B._result=ze)},function(ze){(B._status===0||B._status===-1)&&(B._status=2,B._result=ze)}),B._status===-1&&(B._status=0,B._result=te)}if(B._status===1)return B._result.default;throw B._result}var he={current:null},G={transition:null},oe={ReactCurrentDispatcher:he,ReactCurrentBatchConfig:G,ReactCurrentOwner:N};function ce(){throw Error("act(...) is not supported in production builds of React.")}return vt.Children={map:de,forEach:function(B,te,ze){de(B,function(){te.apply(this,arguments)},ze)},count:function(B){var te=0;return de(B,function(){te++}),te},toArray:function(B){return de(B,function(te){return te})||[]},only:function(B){if(!b(B))throw Error("React.Children.only expected to receive a single React element child.");return B}},vt.Component=y,vt.Fragment=t,vt.Profiler=o,vt.PureComponent=P,vt.StrictMode=i,vt.Suspense=h,vt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=oe,vt.act=ce,vt.cloneElement=function(B,te,ze){if(B==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+B+".");var ee=E({},B.props),fe=B.key,Se=B.ref,xe=B._owner;if(te!=null){if(te.ref!==void 0&&(Se=te.ref,xe=N.current),te.key!==void 0&&(fe=""+te.key),B.type&&B.type.defaultProps)var Ce=B.type.defaultProps;for(Fe in te)z.call(te,Fe)&&!D.hasOwnProperty(Fe)&&(ee[Fe]=te[Fe]===void 0&&Ce!==void 0?Ce[Fe]:te[Fe])}var Fe=arguments.length-2;if(Fe===1)ee.children=ze;else if(1<Fe){Ce=Array(Fe);for(var $e=0;$e<Fe;$e++)Ce[$e]=arguments[$e+2];ee.children=Ce}return{$$typeof:s,type:B.type,key:fe,ref:Se,props:ee,_owner:xe}},vt.createContext=function(B){return B={$$typeof:c,_currentValue:B,_currentValue2:B,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},B.Provider={$$typeof:l,_context:B},B.Consumer=B},vt.createElement=F,vt.createFactory=function(B){var te=F.bind(null,B);return te.type=B,te},vt.createRef=function(){return{current:null}},vt.forwardRef=function(B){return{$$typeof:u,render:B}},vt.isValidElement=b,vt.lazy=function(B){return{$$typeof:g,_payload:{_status:-1,_result:B},_init:le}},vt.memo=function(B,te){return{$$typeof:f,type:B,compare:te===void 0?null:te}},vt.startTransition=function(B){var te=G.transition;G.transition={};try{B()}finally{G.transition=te}},vt.unstable_act=ce,vt.useCallback=function(B,te){return he.current.useCallback(B,te)},vt.useContext=function(B){return he.current.useContext(B)},vt.useDebugValue=function(){},vt.useDeferredValue=function(B){return he.current.useDeferredValue(B)},vt.useEffect=function(B,te){return he.current.useEffect(B,te)},vt.useId=function(){return he.current.useId()},vt.useImperativeHandle=function(B,te,ze){return he.current.useImperativeHandle(B,te,ze)},vt.useInsertionEffect=function(B,te){return he.current.useInsertionEffect(B,te)},vt.useLayoutEffect=function(B,te){return he.current.useLayoutEffect(B,te)},vt.useMemo=function(B,te){return he.current.useMemo(B,te)},vt.useReducer=function(B,te,ze){return he.current.useReducer(B,te,ze)},vt.useRef=function(B){return he.current.useRef(B)},vt.useState=function(B){return he.current.useState(B)},vt.useSyncExternalStore=function(B,te,ze){return he.current.useSyncExternalStore(B,te,ze)},vt.useTransition=function(){return he.current.useTransition()},vt.version="18.3.1",vt}var pm;function Ah(){return pm||(pm=1,Wu.exports=gx()),Wu.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var mm;function vx(){if(mm)return Zo;mm=1;var s=Ah(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),i=Object.prototype.hasOwnProperty,o=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function c(u,h,f){var g,v={},m=null,M=null;f!==void 0&&(m=""+f),h.key!==void 0&&(m=""+h.key),h.ref!==void 0&&(M=h.ref);for(g in h)i.call(h,g)&&!l.hasOwnProperty(g)&&(v[g]=h[g]);if(u&&u.defaultProps)for(g in h=u.defaultProps,h)v[g]===void 0&&(v[g]=h[g]);return{$$typeof:e,type:u,key:m,ref:M,props:v,_owner:o.current}}return Zo.Fragment=t,Zo.jsx=c,Zo.jsxs=c,Zo}var gm;function xx(){return gm||(gm=1,Vu.exports=vx()),Vu.exports}var k=xx(),ir=Ah();const V0=G0(ir);var _l={},Xu={exports:{}},Bn={},ju={exports:{}},Yu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var vm;function _x(){return vm||(vm=1,(function(s){function e(G,oe){var ce=G.length;G.push(oe);e:for(;0<ce;){var B=ce-1>>>1,te=G[B];if(0<o(te,oe))G[B]=oe,G[ce]=te,ce=B;else break e}}function t(G){return G.length===0?null:G[0]}function i(G){if(G.length===0)return null;var oe=G[0],ce=G.pop();if(ce!==oe){G[0]=ce;e:for(var B=0,te=G.length,ze=te>>>1;B<ze;){var ee=2*(B+1)-1,fe=G[ee],Se=ee+1,xe=G[Se];if(0>o(fe,ce))Se<te&&0>o(xe,fe)?(G[B]=xe,G[Se]=ce,B=Se):(G[B]=fe,G[ee]=ce,B=ee);else if(Se<te&&0>o(xe,ce))G[B]=xe,G[Se]=ce,B=Se;else break e}}return oe}function o(G,oe){var ce=G.sortIndex-oe.sortIndex;return ce!==0?ce:G.id-oe.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var c=Date,u=c.now();s.unstable_now=function(){return c.now()-u}}var h=[],f=[],g=1,v=null,m=3,M=!1,E=!1,w=!1,y=typeof setTimeout=="function"?setTimeout:null,_=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function A(G){for(var oe=t(f);oe!==null;){if(oe.callback===null)i(f);else if(oe.startTime<=G)i(f),oe.sortIndex=oe.expirationTime,e(h,oe);else break;oe=t(f)}}function S(G){if(w=!1,A(G),!E)if(t(h)!==null)E=!0,le(z);else{var oe=t(f);oe!==null&&he(S,oe.startTime-G)}}function z(G,oe){E=!1,w&&(w=!1,_(F),F=-1),M=!0;var ce=m;try{for(A(oe),v=t(h);v!==null&&(!(v.expirationTime>oe)||G&&!O());){var B=v.callback;if(typeof B=="function"){v.callback=null,m=v.priorityLevel;var te=B(v.expirationTime<=oe);oe=s.unstable_now(),typeof te=="function"?v.callback=te:v===t(h)&&i(h),A(oe)}else i(h);v=t(h)}if(v!==null)var ze=!0;else{var ee=t(f);ee!==null&&he(S,ee.startTime-oe),ze=!1}return ze}finally{v=null,m=ce,M=!1}}var N=!1,D=null,F=-1,R=5,b=-1;function O(){return!(s.unstable_now()-b<R)}function Z(){if(D!==null){var G=s.unstable_now();b=G;var oe=!0;try{oe=D(!0,G)}finally{oe?K():(N=!1,D=null)}}else N=!1}var K;if(typeof P=="function")K=function(){P(Z)};else if(typeof MessageChannel<"u"){var se=new MessageChannel,de=se.port2;se.port1.onmessage=Z,K=function(){de.postMessage(null)}}else K=function(){y(Z,0)};function le(G){D=G,N||(N=!0,K())}function he(G,oe){F=y(function(){G(s.unstable_now())},oe)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(G){G.callback=null},s.unstable_continueExecution=function(){E||M||(E=!0,le(z))},s.unstable_forceFrameRate=function(G){0>G||125<G?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R=0<G?Math.floor(1e3/G):5},s.unstable_getCurrentPriorityLevel=function(){return m},s.unstable_getFirstCallbackNode=function(){return t(h)},s.unstable_next=function(G){switch(m){case 1:case 2:case 3:var oe=3;break;default:oe=m}var ce=m;m=oe;try{return G()}finally{m=ce}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(G,oe){switch(G){case 1:case 2:case 3:case 4:case 5:break;default:G=3}var ce=m;m=G;try{return oe()}finally{m=ce}},s.unstable_scheduleCallback=function(G,oe,ce){var B=s.unstable_now();switch(typeof ce=="object"&&ce!==null?(ce=ce.delay,ce=typeof ce=="number"&&0<ce?B+ce:B):ce=B,G){case 1:var te=-1;break;case 2:te=250;break;case 5:te=1073741823;break;case 4:te=1e4;break;default:te=5e3}return te=ce+te,G={id:g++,callback:oe,priorityLevel:G,startTime:ce,expirationTime:te,sortIndex:-1},ce>B?(G.sortIndex=ce,e(f,G),t(h)===null&&G===t(f)&&(w?(_(F),F=-1):w=!0,he(S,ce-B))):(G.sortIndex=te,e(h,G),E||M||(E=!0,le(z))),G},s.unstable_shouldYield=O,s.unstable_wrapCallback=function(G){var oe=m;return function(){var ce=m;m=oe;try{return G.apply(this,arguments)}finally{m=ce}}}})(Yu)),Yu}var xm;function yx(){return xm||(xm=1,ju.exports=_x()),ju.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var _m;function Mx(){if(_m)return Bn;_m=1;var s=Ah(),e=yx();function t(n){for(var r="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)r+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+r+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var i=new Set,o={};function l(n,r){c(n,r),c(n+"Capture",r)}function c(n,r){for(o[n]=r,n=0;n<r.length;n++)i.add(r[n])}var u=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),h=Object.prototype.hasOwnProperty,f=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,g={},v={};function m(n){return h.call(v,n)?!0:h.call(g,n)?!1:f.test(n)?v[n]=!0:(g[n]=!0,!1)}function M(n,r,a,d){if(a!==null&&a.type===0)return!1;switch(typeof r){case"function":case"symbol":return!0;case"boolean":return d?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function E(n,r,a,d){if(r===null||typeof r>"u"||M(n,r,a,d))return!0;if(d)return!1;if(a!==null)switch(a.type){case 3:return!r;case 4:return r===!1;case 5:return isNaN(r);case 6:return isNaN(r)||1>r}return!1}function w(n,r,a,d,p,x,T){this.acceptsBooleans=r===2||r===3||r===4,this.attributeName=d,this.attributeNamespace=p,this.mustUseProperty=a,this.propertyName=n,this.type=r,this.sanitizeURL=x,this.removeEmptyString=T}var y={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){y[n]=new w(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var r=n[0];y[r]=new w(r,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){y[n]=new w(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){y[n]=new w(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){y[n]=new w(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){y[n]=new w(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){y[n]=new w(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){y[n]=new w(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){y[n]=new w(n,5,!1,n.toLowerCase(),null,!1,!1)});var _=/[\-:]([a-z])/g;function P(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var r=n.replace(_,P);y[r]=new w(r,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var r=n.replace(_,P);y[r]=new w(r,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var r=n.replace(_,P);y[r]=new w(r,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){y[n]=new w(n,1,!1,n.toLowerCase(),null,!1,!1)}),y.xlinkHref=new w("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){y[n]=new w(n,1,!1,n.toLowerCase(),null,!0,!0)});function A(n,r,a,d){var p=y.hasOwnProperty(r)?y[r]:null;(p!==null?p.type!==0:d||!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")&&(E(r,a,p,d)&&(a=null),d||p===null?m(r)&&(a===null?n.removeAttribute(r):n.setAttribute(r,""+a)):p.mustUseProperty?n[p.propertyName]=a===null?p.type===3?!1:"":a:(r=p.attributeName,d=p.attributeNamespace,a===null?n.removeAttribute(r):(p=p.type,a=p===3||p===4&&a===!0?"":""+a,d?n.setAttributeNS(d,r,a):n.setAttribute(r,a))))}var S=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,z=Symbol.for("react.element"),N=Symbol.for("react.portal"),D=Symbol.for("react.fragment"),F=Symbol.for("react.strict_mode"),R=Symbol.for("react.profiler"),b=Symbol.for("react.provider"),O=Symbol.for("react.context"),Z=Symbol.for("react.forward_ref"),K=Symbol.for("react.suspense"),se=Symbol.for("react.suspense_list"),de=Symbol.for("react.memo"),le=Symbol.for("react.lazy"),he=Symbol.for("react.offscreen"),G=Symbol.iterator;function oe(n){return n===null||typeof n!="object"?null:(n=G&&n[G]||n["@@iterator"],typeof n=="function"?n:null)}var ce=Object.assign,B;function te(n){if(B===void 0)try{throw Error()}catch(a){var r=a.stack.trim().match(/\n( *(at )?)/);B=r&&r[1]||""}return`
`+B+n}var ze=!1;function ee(n,r){if(!n||ze)return"";ze=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(r)if(r=function(){throw Error()},Object.defineProperty(r.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(r,[])}catch(ne){var d=ne}Reflect.construct(n,[],r)}else{try{r.call()}catch(ne){d=ne}n.call(r.prototype)}else{try{throw Error()}catch(ne){d=ne}n()}}catch(ne){if(ne&&d&&typeof ne.stack=="string"){for(var p=ne.stack.split(`
`),x=d.stack.split(`
`),T=p.length-1,U=x.length-1;1<=T&&0<=U&&p[T]!==x[U];)U--;for(;1<=T&&0<=U;T--,U--)if(p[T]!==x[U]){if(T!==1||U!==1)do if(T--,U--,0>U||p[T]!==x[U]){var H=`
`+p[T].replace(" at new "," at ");return n.displayName&&H.includes("<anonymous>")&&(H=H.replace("<anonymous>",n.displayName)),H}while(1<=T&&0<=U);break}}}finally{ze=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?te(n):""}function fe(n){switch(n.tag){case 5:return te(n.type);case 16:return te("Lazy");case 13:return te("Suspense");case 19:return te("SuspenseList");case 0:case 2:case 15:return n=ee(n.type,!1),n;case 11:return n=ee(n.type.render,!1),n;case 1:return n=ee(n.type,!0),n;default:return""}}function Se(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case D:return"Fragment";case N:return"Portal";case R:return"Profiler";case F:return"StrictMode";case K:return"Suspense";case se:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case O:return(n.displayName||"Context")+".Consumer";case b:return(n._context.displayName||"Context")+".Provider";case Z:var r=n.render;return n=n.displayName,n||(n=r.displayName||r.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case de:return r=n.displayName||null,r!==null?r:Se(n.type)||"Memo";case le:r=n._payload,n=n._init;try{return Se(n(r))}catch{}}return null}function xe(n){var r=n.type;switch(n.tag){case 24:return"Cache";case 9:return(r.displayName||"Context")+".Consumer";case 10:return(r._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=r.render,n=n.displayName||n.name||"",r.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return r;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Se(r);case 8:return r===F?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof r=="function")return r.displayName||r.name||null;if(typeof r=="string")return r}return null}function Ce(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Fe(n){var r=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(r==="checkbox"||r==="radio")}function $e(n){var r=Fe(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,r),d=""+n[r];if(!n.hasOwnProperty(r)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var p=a.get,x=a.set;return Object.defineProperty(n,r,{configurable:!0,get:function(){return p.call(this)},set:function(T){d=""+T,x.call(this,T)}}),Object.defineProperty(n,r,{enumerable:a.enumerable}),{getValue:function(){return d},setValue:function(T){d=""+T},stopTracking:function(){n._valueTracker=null,delete n[r]}}}}function yt(n){n._valueTracker||(n._valueTracker=$e(n))}function ft(n){if(!n)return!1;var r=n._valueTracker;if(!r)return!0;var a=r.getValue(),d="";return n&&(d=Fe(n)?n.checked?"true":"false":n.value),n=d,n!==a?(r.setValue(n),!0):!1}function Lt(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function j(n,r){var a=r.checked;return ce({},r,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function pn(n,r){var a=r.defaultValue==null?"":r.defaultValue,d=r.checked!=null?r.checked:r.defaultChecked;a=Ce(r.value!=null?r.value:a),n._wrapperState={initialChecked:d,initialValue:a,controlled:r.type==="checkbox"||r.type==="radio"?r.checked!=null:r.value!=null}}function ct(n,r){r=r.checked,r!=null&&A(n,"checked",r,!1)}function ut(n,r){ct(n,r);var a=Ce(r.value),d=r.type;if(a!=null)d==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(d==="submit"||d==="reset"){n.removeAttribute("value");return}r.hasOwnProperty("value")?Et(n,r.type,a):r.hasOwnProperty("defaultValue")&&Et(n,r.type,Ce(r.defaultValue)),r.checked==null&&r.defaultChecked!=null&&(n.defaultChecked=!!r.defaultChecked)}function Ke(n,r,a){if(r.hasOwnProperty("value")||r.hasOwnProperty("defaultValue")){var d=r.type;if(!(d!=="submit"&&d!=="reset"||r.value!==void 0&&r.value!==null))return;r=""+n._wrapperState.initialValue,a||r===n.value||(n.value=r),n.defaultValue=r}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function Et(n,r,a){(r!=="number"||Lt(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var Ye=Array.isArray;function I(n,r,a,d){if(n=n.options,r){r={};for(var p=0;p<a.length;p++)r["$"+a[p]]=!0;for(a=0;a<n.length;a++)p=r.hasOwnProperty("$"+n[a].value),n[a].selected!==p&&(n[a].selected=p),p&&d&&(n[a].defaultSelected=!0)}else{for(a=""+Ce(a),r=null,p=0;p<n.length;p++){if(n[p].value===a){n[p].selected=!0,d&&(n[p].defaultSelected=!0);return}r!==null||n[p].disabled||(r=n[p])}r!==null&&(r.selected=!0)}}function C(n,r){if(r.dangerouslySetInnerHTML!=null)throw Error(t(91));return ce({},r,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function J(n,r){var a=r.value;if(a==null){if(a=r.children,r=r.defaultValue,a!=null){if(r!=null)throw Error(t(92));if(Ye(a)){if(1<a.length)throw Error(t(93));a=a[0]}r=a}r==null&&(r=""),a=r}n._wrapperState={initialValue:Ce(a)}}function me(n,r){var a=Ce(r.value),d=Ce(r.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),r.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),d!=null&&(n.defaultValue=""+d)}function pe(n){var r=n.textContent;r===n._wrapperState.initialValue&&r!==""&&r!==null&&(n.value=r)}function ae(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ie(n,r){return n==null||n==="http://www.w3.org/1999/xhtml"?ae(r):n==="http://www.w3.org/2000/svg"&&r==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Ae,Re=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(r,a,d,p){MSApp.execUnsafeLocalFunction(function(){return n(r,a,d,p)})}:n})(function(n,r){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=r;else{for(Ae=Ae||document.createElement("div"),Ae.innerHTML="<svg>"+r.valueOf().toString()+"</svg>",r=Ae.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;r.firstChild;)n.appendChild(r.firstChild)}});function at(n,r){if(r){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=r;return}}n.textContent=r}var Me={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Oe=["Webkit","ms","Moz","O"];Object.keys(Me).forEach(function(n){Oe.forEach(function(r){r=r+n.charAt(0).toUpperCase()+n.substring(1),Me[r]=Me[n]})});function Je(n,r,a){return r==null||typeof r=="boolean"||r===""?"":a||typeof r!="number"||r===0||Me.hasOwnProperty(n)&&Me[n]?(""+r).trim():r+"px"}function et(n,r){n=n.style;for(var a in r)if(r.hasOwnProperty(a)){var d=a.indexOf("--")===0,p=Je(a,r[a],d);a==="float"&&(a="cssFloat"),d?n.setProperty(a,p):n[a]=p}}var Be=ce({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function gt(n,r){if(r){if(Be[n]&&(r.children!=null||r.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(r.dangerouslySetInnerHTML!=null){if(r.children!=null)throw Error(t(60));if(typeof r.dangerouslySetInnerHTML!="object"||!("__html"in r.dangerouslySetInnerHTML))throw Error(t(61))}if(r.style!=null&&typeof r.style!="object")throw Error(t(62))}}function st(n,r){if(n.indexOf("-")===-1)return typeof r.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Pt=null;function X(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Pe=null,ue=null,ge=null;function Ne(n){if(n=zo(n)){if(typeof Pe!="function")throw Error(t(280));var r=n.stateNode;r&&(r=Ia(r),Pe(n.stateNode,n.type,r))}}function De(n){ue?ge?ge.push(n):ge=[n]:ue=n}function ot(){if(ue){var n=ue,r=ge;if(ge=ue=null,Ne(n),r)for(n=0;n<r.length;n++)Ne(r[n])}}function kt(n,r){return n(r)}function en(){}var wt=!1;function Nn(n,r,a){if(wt)return n(r,a);wt=!0;try{return kt(n,r,a)}finally{wt=!1,(ue!==null||ge!==null)&&(en(),ot())}}function An(n,r){var a=n.stateNode;if(a===null)return null;var d=Ia(a);if(d===null)return null;a=d[r];e:switch(r){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(d=!d.disabled)||(n=n.type,d=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!d;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,r,typeof a));return a}var xs=!1;if(u)try{var ur={};Object.defineProperty(ur,"passive",{get:function(){xs=!0}}),window.addEventListener("test",ur,ur),window.removeEventListener("test",ur,ur)}catch{xs=!1}function Oi(n,r,a,d,p,x,T,U,H){var ne=Array.prototype.slice.call(arguments,3);try{r.apply(a,ne)}catch(_e){this.onError(_e)}}var Bi=!1,Gr=null,Vr=!1,dr=null,pa={onError:function(n){Bi=!0,Gr=n}};function _s(n,r,a,d,p,x,T,U,H){Bi=!1,Gr=null,Oi.apply(pa,arguments)}function ma(n,r,a,d,p,x,T,U,H){if(_s.apply(this,arguments),Bi){if(Bi){var ne=Gr;Bi=!1,Gr=null}else throw Error(t(198));Vr||(Vr=!0,dr=ne)}}function Ci(n){var r=n,a=n;if(n.alternate)for(;r.return;)r=r.return;else{n=r;do r=n,(r.flags&4098)!==0&&(a=r.return),n=r.return;while(n)}return r.tag===3?a:null}function ga(n){if(n.tag===13){var r=n.memoizedState;if(r===null&&(n=n.alternate,n!==null&&(r=n.memoizedState)),r!==null)return r.dehydrated}return null}function va(n){if(Ci(n)!==n)throw Error(t(188))}function dc(n){var r=n.alternate;if(!r){if(r=Ci(n),r===null)throw Error(t(188));return r!==n?null:n}for(var a=n,d=r;;){var p=a.return;if(p===null)break;var x=p.alternate;if(x===null){if(d=p.return,d!==null){a=d;continue}break}if(p.child===x.child){for(x=p.child;x;){if(x===a)return va(p),n;if(x===d)return va(p),r;x=x.sibling}throw Error(t(188))}if(a.return!==d.return)a=p,d=x;else{for(var T=!1,U=p.child;U;){if(U===a){T=!0,a=p,d=x;break}if(U===d){T=!0,d=p,a=x;break}U=U.sibling}if(!T){for(U=x.child;U;){if(U===a){T=!0,a=x,d=p;break}if(U===d){T=!0,d=x,a=p;break}U=U.sibling}if(!T)throw Error(t(189))}}if(a.alternate!==d)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:r}function L(n){return n=dc(n),n!==null?Y(n):null}function Y(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var r=Y(n);if(r!==null)return r;n=n.sibling}return null}var ie=e.unstable_scheduleCallback,re=e.unstable_cancelCallback,q=e.unstable_shouldYield,be=e.unstable_requestPaint,Ee=e.unstable_now,We=e.unstable_getCurrentPriorityLevel,Ge=e.unstable_ImmediatePriority,tt=e.unstable_UserBlockingPriority,it=e.unstable_NormalPriority,Xe=e.unstable_LowPriority,Mt=e.unstable_IdlePriority,Rt=null,xt=null;function xn(n){if(xt&&typeof xt.onCommitFiberRoot=="function")try{xt.onCommitFiberRoot(Rt,n,void 0,(n.current.flags&128)===128)}catch{}}var lt=Math.clz32?Math.clz32:bt,qe=Math.log,hi=Math.LN2;function bt(n){return n>>>=0,n===0?32:31-(qe(n)/hi|0)|0}var _n=64,fi=4194304;function tn(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Ri(n,r){var a=n.pendingLanes;if(a===0)return 0;var d=0,p=n.suspendedLanes,x=n.pingedLanes,T=a&268435455;if(T!==0){var U=T&~p;U!==0?d=tn(U):(x&=T,x!==0&&(d=tn(x)))}else T=a&~p,T!==0?d=tn(T):x!==0&&(d=tn(x));if(d===0)return 0;if(r!==0&&r!==d&&(r&p)===0&&(p=d&-d,x=r&-r,p>=x||p===16&&(x&4194240)!==0))return r;if((d&4)!==0&&(d|=a&16),r=n.entangledLanes,r!==0)for(n=n.entanglements,r&=d;0<r;)a=31-lt(r),p=1<<a,d|=n[a],r&=~p;return d}function zt(n,r){switch(n){case 1:case 2:case 4:return r+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return r+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Jn(n,r){for(var a=n.suspendedLanes,d=n.pingedLanes,p=n.expirationTimes,x=n.pendingLanes;0<x;){var T=31-lt(x),U=1<<T,H=p[T];H===-1?((U&a)===0||(U&d)!==0)&&(p[T]=zt(U,r)):H<=r&&(n.expiredLanes|=U),x&=~U}}function Hi(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function bn(){var n=_n;return _n<<=1,(_n&4194240)===0&&(_n=64),n}function ei(n){for(var r=[],a=0;31>a;a++)r.push(n);return r}function In(n,r,a){n.pendingLanes|=r,r!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,r=31-lt(r),n[r]=a}function xa(n,r){var a=n.pendingLanes&~r;n.pendingLanes=r,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=r,n.mutableReadLanes&=r,n.entangledLanes&=r,r=n.entanglements;var d=n.eventTimes;for(n=n.expirationTimes;0<a;){var p=31-lt(a),x=1<<p;r[p]=0,d[p]=-1,n[p]=-1,a&=~x}}function hc(n,r){var a=n.entangledLanes|=r;for(n=n.entanglements;a;){var d=31-lt(a),p=1<<d;p&r|n[d]&r&&(n[d]|=r),a&=~p}}var Dt=0;function Wh(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var Xh,fc,jh,Yh,qh,pc=!1,_a=[],hr=null,fr=null,pr=null,yo=new Map,Mo=new Map,mr=[],zg="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function $h(n,r){switch(n){case"focusin":case"focusout":hr=null;break;case"dragenter":case"dragleave":fr=null;break;case"mouseover":case"mouseout":pr=null;break;case"pointerover":case"pointerout":yo.delete(r.pointerId);break;case"gotpointercapture":case"lostpointercapture":Mo.delete(r.pointerId)}}function So(n,r,a,d,p,x){return n===null||n.nativeEvent!==x?(n={blockedOn:r,domEventName:a,eventSystemFlags:d,nativeEvent:x,targetContainers:[p]},r!==null&&(r=zo(r),r!==null&&fc(r)),n):(n.eventSystemFlags|=d,r=n.targetContainers,p!==null&&r.indexOf(p)===-1&&r.push(p),n)}function Fg(n,r,a,d,p){switch(r){case"focusin":return hr=So(hr,n,r,a,d,p),!0;case"dragenter":return fr=So(fr,n,r,a,d,p),!0;case"mouseover":return pr=So(pr,n,r,a,d,p),!0;case"pointerover":var x=p.pointerId;return yo.set(x,So(yo.get(x)||null,n,r,a,d,p)),!0;case"gotpointercapture":return x=p.pointerId,Mo.set(x,So(Mo.get(x)||null,n,r,a,d,p)),!0}return!1}function Kh(n){var r=Wr(n.target);if(r!==null){var a=Ci(r);if(a!==null){if(r=a.tag,r===13){if(r=ga(a),r!==null){n.blockedOn=r,qh(n.priority,function(){jh(a)});return}}else if(r===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function ya(n){if(n.blockedOn!==null)return!1;for(var r=n.targetContainers;0<r.length;){var a=gc(n.domEventName,n.eventSystemFlags,r[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var d=new a.constructor(a.type,a);Pt=d,a.target.dispatchEvent(d),Pt=null}else return r=zo(a),r!==null&&fc(r),n.blockedOn=a,!1;r.shift()}return!0}function Zh(n,r,a){ya(n)&&a.delete(r)}function kg(){pc=!1,hr!==null&&ya(hr)&&(hr=null),fr!==null&&ya(fr)&&(fr=null),pr!==null&&ya(pr)&&(pr=null),yo.forEach(Zh),Mo.forEach(Zh)}function Eo(n,r){n.blockedOn===r&&(n.blockedOn=null,pc||(pc=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,kg)))}function wo(n){function r(p){return Eo(p,n)}if(0<_a.length){Eo(_a[0],n);for(var a=1;a<_a.length;a++){var d=_a[a];d.blockedOn===n&&(d.blockedOn=null)}}for(hr!==null&&Eo(hr,n),fr!==null&&Eo(fr,n),pr!==null&&Eo(pr,n),yo.forEach(r),Mo.forEach(r),a=0;a<mr.length;a++)d=mr[a],d.blockedOn===n&&(d.blockedOn=null);for(;0<mr.length&&(a=mr[0],a.blockedOn===null);)Kh(a),a.blockedOn===null&&mr.shift()}var ys=S.ReactCurrentBatchConfig,Ma=!0;function Og(n,r,a,d){var p=Dt,x=ys.transition;ys.transition=null;try{Dt=1,mc(n,r,a,d)}finally{Dt=p,ys.transition=x}}function Bg(n,r,a,d){var p=Dt,x=ys.transition;ys.transition=null;try{Dt=4,mc(n,r,a,d)}finally{Dt=p,ys.transition=x}}function mc(n,r,a,d){if(Ma){var p=gc(n,r,a,d);if(p===null)Nc(n,r,d,Sa,a),$h(n,d);else if(Fg(p,n,r,a,d))d.stopPropagation();else if($h(n,d),r&4&&-1<zg.indexOf(n)){for(;p!==null;){var x=zo(p);if(x!==null&&Xh(x),x=gc(n,r,a,d),x===null&&Nc(n,r,d,Sa,a),x===p)break;p=x}p!==null&&d.stopPropagation()}else Nc(n,r,d,null,a)}}var Sa=null;function gc(n,r,a,d){if(Sa=null,n=X(d),n=Wr(n),n!==null)if(r=Ci(n),r===null)n=null;else if(a=r.tag,a===13){if(n=ga(r),n!==null)return n;n=null}else if(a===3){if(r.stateNode.current.memoizedState.isDehydrated)return r.tag===3?r.stateNode.containerInfo:null;n=null}else r!==n&&(n=null);return Sa=n,null}function Qh(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(We()){case Ge:return 1;case tt:return 4;case it:case Xe:return 16;case Mt:return 536870912;default:return 16}default:return 16}}var gr=null,vc=null,Ea=null;function Jh(){if(Ea)return Ea;var n,r=vc,a=r.length,d,p="value"in gr?gr.value:gr.textContent,x=p.length;for(n=0;n<a&&r[n]===p[n];n++);var T=a-n;for(d=1;d<=T&&r[a-d]===p[x-d];d++);return Ea=p.slice(n,1<d?1-d:void 0)}function wa(n){var r=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&r===13&&(n=13)):n=r,n===10&&(n=13),32<=n||n===13?n:0}function Ta(){return!0}function ef(){return!1}function Xn(n){function r(a,d,p,x,T){this._reactName=a,this._targetInst=p,this.type=d,this.nativeEvent=x,this.target=T,this.currentTarget=null;for(var U in n)n.hasOwnProperty(U)&&(a=n[U],this[U]=a?a(x):x[U]);return this.isDefaultPrevented=(x.defaultPrevented!=null?x.defaultPrevented:x.returnValue===!1)?Ta:ef,this.isPropagationStopped=ef,this}return ce(r.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Ta)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Ta)},persist:function(){},isPersistent:Ta}),r}var Ms={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},xc=Xn(Ms),To=ce({},Ms,{view:0,detail:0}),Hg=Xn(To),_c,yc,Ao,Aa=ce({},To,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Sc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Ao&&(Ao&&n.type==="mousemove"?(_c=n.screenX-Ao.screenX,yc=n.screenY-Ao.screenY):yc=_c=0,Ao=n),_c)},movementY:function(n){return"movementY"in n?n.movementY:yc}}),tf=Xn(Aa),Gg=ce({},Aa,{dataTransfer:0}),Vg=Xn(Gg),Wg=ce({},To,{relatedTarget:0}),Mc=Xn(Wg),Xg=ce({},Ms,{animationName:0,elapsedTime:0,pseudoElement:0}),jg=Xn(Xg),Yg=ce({},Ms,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),qg=Xn(Yg),$g=ce({},Ms,{data:0}),nf=Xn($g),Kg={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Zg={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Qg={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Jg(n){var r=this.nativeEvent;return r.getModifierState?r.getModifierState(n):(n=Qg[n])?!!r[n]:!1}function Sc(){return Jg}var ev=ce({},To,{key:function(n){if(n.key){var r=Kg[n.key]||n.key;if(r!=="Unidentified")return r}return n.type==="keypress"?(n=wa(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?Zg[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Sc,charCode:function(n){return n.type==="keypress"?wa(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?wa(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),tv=Xn(ev),nv=ce({},Aa,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),rf=Xn(nv),iv=ce({},To,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Sc}),rv=Xn(iv),sv=ce({},Ms,{propertyName:0,elapsedTime:0,pseudoElement:0}),ov=Xn(sv),av=ce({},Aa,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),lv=Xn(av),cv=[9,13,27,32],Ec=u&&"CompositionEvent"in window,bo=null;u&&"documentMode"in document&&(bo=document.documentMode);var uv=u&&"TextEvent"in window&&!bo,sf=u&&(!Ec||bo&&8<bo&&11>=bo),of=" ",af=!1;function lf(n,r){switch(n){case"keyup":return cv.indexOf(r.keyCode)!==-1;case"keydown":return r.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function cf(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Ss=!1;function dv(n,r){switch(n){case"compositionend":return cf(r);case"keypress":return r.which!==32?null:(af=!0,of);case"textInput":return n=r.data,n===of&&af?null:n;default:return null}}function hv(n,r){if(Ss)return n==="compositionend"||!Ec&&lf(n,r)?(n=Jh(),Ea=vc=gr=null,Ss=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(r.ctrlKey||r.altKey||r.metaKey)||r.ctrlKey&&r.altKey){if(r.char&&1<r.char.length)return r.char;if(r.which)return String.fromCharCode(r.which)}return null;case"compositionend":return sf&&r.locale!=="ko"?null:r.data;default:return null}}var fv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function uf(n){var r=n&&n.nodeName&&n.nodeName.toLowerCase();return r==="input"?!!fv[n.type]:r==="textarea"}function df(n,r,a,d){De(d),r=La(r,"onChange"),0<r.length&&(a=new xc("onChange","change",null,a,d),n.push({event:a,listeners:r}))}var Co=null,Ro=null;function pv(n){Rf(n,0)}function ba(n){var r=bs(n);if(ft(r))return n}function mv(n,r){if(n==="change")return r}var hf=!1;if(u){var wc;if(u){var Tc="oninput"in document;if(!Tc){var ff=document.createElement("div");ff.setAttribute("oninput","return;"),Tc=typeof ff.oninput=="function"}wc=Tc}else wc=!1;hf=wc&&(!document.documentMode||9<document.documentMode)}function pf(){Co&&(Co.detachEvent("onpropertychange",mf),Ro=Co=null)}function mf(n){if(n.propertyName==="value"&&ba(Ro)){var r=[];df(r,Ro,n,X(n)),Nn(pv,r)}}function gv(n,r,a){n==="focusin"?(pf(),Co=r,Ro=a,Co.attachEvent("onpropertychange",mf)):n==="focusout"&&pf()}function vv(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return ba(Ro)}function xv(n,r){if(n==="click")return ba(r)}function _v(n,r){if(n==="input"||n==="change")return ba(r)}function yv(n,r){return n===r&&(n!==0||1/n===1/r)||n!==n&&r!==r}var pi=typeof Object.is=="function"?Object.is:yv;function Po(n,r){if(pi(n,r))return!0;if(typeof n!="object"||n===null||typeof r!="object"||r===null)return!1;var a=Object.keys(n),d=Object.keys(r);if(a.length!==d.length)return!1;for(d=0;d<a.length;d++){var p=a[d];if(!h.call(r,p)||!pi(n[p],r[p]))return!1}return!0}function gf(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function vf(n,r){var a=gf(n);n=0;for(var d;a;){if(a.nodeType===3){if(d=n+a.textContent.length,n<=r&&d>=r)return{node:a,offset:r-n};n=d}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=gf(a)}}function xf(n,r){return n&&r?n===r?!0:n&&n.nodeType===3?!1:r&&r.nodeType===3?xf(n,r.parentNode):"contains"in n?n.contains(r):n.compareDocumentPosition?!!(n.compareDocumentPosition(r)&16):!1:!1}function _f(){for(var n=window,r=Lt();r instanceof n.HTMLIFrameElement;){try{var a=typeof r.contentWindow.location.href=="string"}catch{a=!1}if(a)n=r.contentWindow;else break;r=Lt(n.document)}return r}function Ac(n){var r=n&&n.nodeName&&n.nodeName.toLowerCase();return r&&(r==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||r==="textarea"||n.contentEditable==="true")}function Mv(n){var r=_f(),a=n.focusedElem,d=n.selectionRange;if(r!==a&&a&&a.ownerDocument&&xf(a.ownerDocument.documentElement,a)){if(d!==null&&Ac(a)){if(r=d.start,n=d.end,n===void 0&&(n=r),"selectionStart"in a)a.selectionStart=r,a.selectionEnd=Math.min(n,a.value.length);else if(n=(r=a.ownerDocument||document)&&r.defaultView||window,n.getSelection){n=n.getSelection();var p=a.textContent.length,x=Math.min(d.start,p);d=d.end===void 0?x:Math.min(d.end,p),!n.extend&&x>d&&(p=d,d=x,x=p),p=vf(a,x);var T=vf(a,d);p&&T&&(n.rangeCount!==1||n.anchorNode!==p.node||n.anchorOffset!==p.offset||n.focusNode!==T.node||n.focusOffset!==T.offset)&&(r=r.createRange(),r.setStart(p.node,p.offset),n.removeAllRanges(),x>d?(n.addRange(r),n.extend(T.node,T.offset)):(r.setEnd(T.node,T.offset),n.addRange(r)))}}for(r=[],n=a;n=n.parentNode;)n.nodeType===1&&r.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<r.length;a++)n=r[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var Sv=u&&"documentMode"in document&&11>=document.documentMode,Es=null,bc=null,Lo=null,Cc=!1;function yf(n,r,a){var d=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Cc||Es==null||Es!==Lt(d)||(d=Es,"selectionStart"in d&&Ac(d)?d={start:d.selectionStart,end:d.selectionEnd}:(d=(d.ownerDocument&&d.ownerDocument.defaultView||window).getSelection(),d={anchorNode:d.anchorNode,anchorOffset:d.anchorOffset,focusNode:d.focusNode,focusOffset:d.focusOffset}),Lo&&Po(Lo,d)||(Lo=d,d=La(bc,"onSelect"),0<d.length&&(r=new xc("onSelect","select",null,r,a),n.push({event:r,listeners:d}),r.target=Es)))}function Ca(n,r){var a={};return a[n.toLowerCase()]=r.toLowerCase(),a["Webkit"+n]="webkit"+r,a["Moz"+n]="moz"+r,a}var ws={animationend:Ca("Animation","AnimationEnd"),animationiteration:Ca("Animation","AnimationIteration"),animationstart:Ca("Animation","AnimationStart"),transitionend:Ca("Transition","TransitionEnd")},Rc={},Mf={};u&&(Mf=document.createElement("div").style,"AnimationEvent"in window||(delete ws.animationend.animation,delete ws.animationiteration.animation,delete ws.animationstart.animation),"TransitionEvent"in window||delete ws.transitionend.transition);function Ra(n){if(Rc[n])return Rc[n];if(!ws[n])return n;var r=ws[n],a;for(a in r)if(r.hasOwnProperty(a)&&a in Mf)return Rc[n]=r[a];return n}var Sf=Ra("animationend"),Ef=Ra("animationiteration"),wf=Ra("animationstart"),Tf=Ra("transitionend"),Af=new Map,bf="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function vr(n,r){Af.set(n,r),l(r,[n])}for(var Pc=0;Pc<bf.length;Pc++){var Lc=bf[Pc],Ev=Lc.toLowerCase(),wv=Lc[0].toUpperCase()+Lc.slice(1);vr(Ev,"on"+wv)}vr(Sf,"onAnimationEnd"),vr(Ef,"onAnimationIteration"),vr(wf,"onAnimationStart"),vr("dblclick","onDoubleClick"),vr("focusin","onFocus"),vr("focusout","onBlur"),vr(Tf,"onTransitionEnd"),c("onMouseEnter",["mouseout","mouseover"]),c("onMouseLeave",["mouseout","mouseover"]),c("onPointerEnter",["pointerout","pointerover"]),c("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Do="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Tv=new Set("cancel close invalid load scroll toggle".split(" ").concat(Do));function Cf(n,r,a){var d=n.type||"unknown-event";n.currentTarget=a,ma(d,r,void 0,n),n.currentTarget=null}function Rf(n,r){r=(r&4)!==0;for(var a=0;a<n.length;a++){var d=n[a],p=d.event;d=d.listeners;e:{var x=void 0;if(r)for(var T=d.length-1;0<=T;T--){var U=d[T],H=U.instance,ne=U.currentTarget;if(U=U.listener,H!==x&&p.isPropagationStopped())break e;Cf(p,U,ne),x=H}else for(T=0;T<d.length;T++){if(U=d[T],H=U.instance,ne=U.currentTarget,U=U.listener,H!==x&&p.isPropagationStopped())break e;Cf(p,U,ne),x=H}}}if(Vr)throw n=dr,Vr=!1,dr=null,n}function Ot(n,r){var a=r[Oc];a===void 0&&(a=r[Oc]=new Set);var d=n+"__bubble";a.has(d)||(Pf(r,n,2,!1),a.add(d))}function Dc(n,r,a){var d=0;r&&(d|=4),Pf(a,n,d,r)}var Pa="_reactListening"+Math.random().toString(36).slice(2);function No(n){if(!n[Pa]){n[Pa]=!0,i.forEach(function(a){a!=="selectionchange"&&(Tv.has(a)||Dc(a,!1,n),Dc(a,!0,n))});var r=n.nodeType===9?n:n.ownerDocument;r===null||r[Pa]||(r[Pa]=!0,Dc("selectionchange",!1,r))}}function Pf(n,r,a,d){switch(Qh(r)){case 1:var p=Og;break;case 4:p=Bg;break;default:p=mc}a=p.bind(null,r,a,n),p=void 0,!xs||r!=="touchstart"&&r!=="touchmove"&&r!=="wheel"||(p=!0),d?p!==void 0?n.addEventListener(r,a,{capture:!0,passive:p}):n.addEventListener(r,a,!0):p!==void 0?n.addEventListener(r,a,{passive:p}):n.addEventListener(r,a,!1)}function Nc(n,r,a,d,p){var x=d;if((r&1)===0&&(r&2)===0&&d!==null)e:for(;;){if(d===null)return;var T=d.tag;if(T===3||T===4){var U=d.stateNode.containerInfo;if(U===p||U.nodeType===8&&U.parentNode===p)break;if(T===4)for(T=d.return;T!==null;){var H=T.tag;if((H===3||H===4)&&(H=T.stateNode.containerInfo,H===p||H.nodeType===8&&H.parentNode===p))return;T=T.return}for(;U!==null;){if(T=Wr(U),T===null)return;if(H=T.tag,H===5||H===6){d=x=T;continue e}U=U.parentNode}}d=d.return}Nn(function(){var ne=x,_e=X(a),ye=[];e:{var ve=Af.get(n);if(ve!==void 0){var Ue=xc,He=n;switch(n){case"keypress":if(wa(a)===0)break e;case"keydown":case"keyup":Ue=tv;break;case"focusin":He="focus",Ue=Mc;break;case"focusout":He="blur",Ue=Mc;break;case"beforeblur":case"afterblur":Ue=Mc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Ue=tf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Ue=Vg;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Ue=rv;break;case Sf:case Ef:case wf:Ue=jg;break;case Tf:Ue=ov;break;case"scroll":Ue=Hg;break;case"wheel":Ue=lv;break;case"copy":case"cut":case"paste":Ue=qg;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Ue=rf}var Ve=(r&4)!==0,Kt=!Ve&&n==="scroll",$=Ve?ve!==null?ve+"Capture":null:ve;Ve=[];for(var V=ne,Q;V!==null;){Q=V;var we=Q.stateNode;if(Q.tag===5&&we!==null&&(Q=we,$!==null&&(we=An(V,$),we!=null&&Ve.push(Io(V,we,Q)))),Kt)break;V=V.return}0<Ve.length&&(ve=new Ue(ve,He,null,a,_e),ye.push({event:ve,listeners:Ve}))}}if((r&7)===0){e:{if(ve=n==="mouseover"||n==="pointerover",Ue=n==="mouseout"||n==="pointerout",ve&&a!==Pt&&(He=a.relatedTarget||a.fromElement)&&(Wr(He)||He[Gi]))break e;if((Ue||ve)&&(ve=_e.window===_e?_e:(ve=_e.ownerDocument)?ve.defaultView||ve.parentWindow:window,Ue?(He=a.relatedTarget||a.toElement,Ue=ne,He=He?Wr(He):null,He!==null&&(Kt=Ci(He),He!==Kt||He.tag!==5&&He.tag!==6)&&(He=null)):(Ue=null,He=ne),Ue!==He)){if(Ve=tf,we="onMouseLeave",$="onMouseEnter",V="mouse",(n==="pointerout"||n==="pointerover")&&(Ve=rf,we="onPointerLeave",$="onPointerEnter",V="pointer"),Kt=Ue==null?ve:bs(Ue),Q=He==null?ve:bs(He),ve=new Ve(we,V+"leave",Ue,a,_e),ve.target=Kt,ve.relatedTarget=Q,we=null,Wr(_e)===ne&&(Ve=new Ve($,V+"enter",He,a,_e),Ve.target=Q,Ve.relatedTarget=Kt,we=Ve),Kt=we,Ue&&He)t:{for(Ve=Ue,$=He,V=0,Q=Ve;Q;Q=Ts(Q))V++;for(Q=0,we=$;we;we=Ts(we))Q++;for(;0<V-Q;)Ve=Ts(Ve),V--;for(;0<Q-V;)$=Ts($),Q--;for(;V--;){if(Ve===$||$!==null&&Ve===$.alternate)break t;Ve=Ts(Ve),$=Ts($)}Ve=null}else Ve=null;Ue!==null&&Lf(ye,ve,Ue,Ve,!1),He!==null&&Kt!==null&&Lf(ye,Kt,He,Ve,!0)}}e:{if(ve=ne?bs(ne):window,Ue=ve.nodeName&&ve.nodeName.toLowerCase(),Ue==="select"||Ue==="input"&&ve.type==="file")var je=mv;else if(uf(ve))if(hf)je=_v;else{je=vv;var Ze=gv}else(Ue=ve.nodeName)&&Ue.toLowerCase()==="input"&&(ve.type==="checkbox"||ve.type==="radio")&&(je=xv);if(je&&(je=je(n,ne))){df(ye,je,a,_e);break e}Ze&&Ze(n,ve,ne),n==="focusout"&&(Ze=ve._wrapperState)&&Ze.controlled&&ve.type==="number"&&Et(ve,"number",ve.value)}switch(Ze=ne?bs(ne):window,n){case"focusin":(uf(Ze)||Ze.contentEditable==="true")&&(Es=Ze,bc=ne,Lo=null);break;case"focusout":Lo=bc=Es=null;break;case"mousedown":Cc=!0;break;case"contextmenu":case"mouseup":case"dragend":Cc=!1,yf(ye,a,_e);break;case"selectionchange":if(Sv)break;case"keydown":case"keyup":yf(ye,a,_e)}var Qe;if(Ec)e:{switch(n){case"compositionstart":var nt="onCompositionStart";break e;case"compositionend":nt="onCompositionEnd";break e;case"compositionupdate":nt="onCompositionUpdate";break e}nt=void 0}else Ss?lf(n,a)&&(nt="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(nt="onCompositionStart");nt&&(sf&&a.locale!=="ko"&&(Ss||nt!=="onCompositionStart"?nt==="onCompositionEnd"&&Ss&&(Qe=Jh()):(gr=_e,vc="value"in gr?gr.value:gr.textContent,Ss=!0)),Ze=La(ne,nt),0<Ze.length&&(nt=new nf(nt,n,null,a,_e),ye.push({event:nt,listeners:Ze}),Qe?nt.data=Qe:(Qe=cf(a),Qe!==null&&(nt.data=Qe)))),(Qe=uv?dv(n,a):hv(n,a))&&(ne=La(ne,"onBeforeInput"),0<ne.length&&(_e=new nf("onBeforeInput","beforeinput",null,a,_e),ye.push({event:_e,listeners:ne}),_e.data=Qe))}Rf(ye,r)})}function Io(n,r,a){return{instance:n,listener:r,currentTarget:a}}function La(n,r){for(var a=r+"Capture",d=[];n!==null;){var p=n,x=p.stateNode;p.tag===5&&x!==null&&(p=x,x=An(n,a),x!=null&&d.unshift(Io(n,x,p)),x=An(n,r),x!=null&&d.push(Io(n,x,p))),n=n.return}return d}function Ts(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Lf(n,r,a,d,p){for(var x=r._reactName,T=[];a!==null&&a!==d;){var U=a,H=U.alternate,ne=U.stateNode;if(H!==null&&H===d)break;U.tag===5&&ne!==null&&(U=ne,p?(H=An(a,x),H!=null&&T.unshift(Io(a,H,U))):p||(H=An(a,x),H!=null&&T.push(Io(a,H,U)))),a=a.return}T.length!==0&&n.push({event:r,listeners:T})}var Av=/\r\n?/g,bv=/\u0000|\uFFFD/g;function Df(n){return(typeof n=="string"?n:""+n).replace(Av,`
`).replace(bv,"")}function Da(n,r,a){if(r=Df(r),Df(n)!==r&&a)throw Error(t(425))}function Na(){}var Ic=null,Uc=null;function zc(n,r){return n==="textarea"||n==="noscript"||typeof r.children=="string"||typeof r.children=="number"||typeof r.dangerouslySetInnerHTML=="object"&&r.dangerouslySetInnerHTML!==null&&r.dangerouslySetInnerHTML.__html!=null}var Fc=typeof setTimeout=="function"?setTimeout:void 0,Cv=typeof clearTimeout=="function"?clearTimeout:void 0,Nf=typeof Promise=="function"?Promise:void 0,Rv=typeof queueMicrotask=="function"?queueMicrotask:typeof Nf<"u"?function(n){return Nf.resolve(null).then(n).catch(Pv)}:Fc;function Pv(n){setTimeout(function(){throw n})}function kc(n,r){var a=r,d=0;do{var p=a.nextSibling;if(n.removeChild(a),p&&p.nodeType===8)if(a=p.data,a==="/$"){if(d===0){n.removeChild(p),wo(r);return}d--}else a!=="$"&&a!=="$?"&&a!=="$!"||d++;a=p}while(a);wo(r)}function xr(n){for(;n!=null;n=n.nextSibling){var r=n.nodeType;if(r===1||r===3)break;if(r===8){if(r=n.data,r==="$"||r==="$!"||r==="$?")break;if(r==="/$")return null}}return n}function If(n){n=n.previousSibling;for(var r=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(r===0)return n;r--}else a==="/$"&&r++}n=n.previousSibling}return null}var As=Math.random().toString(36).slice(2),Pi="__reactFiber$"+As,Uo="__reactProps$"+As,Gi="__reactContainer$"+As,Oc="__reactEvents$"+As,Lv="__reactListeners$"+As,Dv="__reactHandles$"+As;function Wr(n){var r=n[Pi];if(r)return r;for(var a=n.parentNode;a;){if(r=a[Gi]||a[Pi]){if(a=r.alternate,r.child!==null||a!==null&&a.child!==null)for(n=If(n);n!==null;){if(a=n[Pi])return a;n=If(n)}return r}n=a,a=n.parentNode}return null}function zo(n){return n=n[Pi]||n[Gi],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function bs(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Ia(n){return n[Uo]||null}var Bc=[],Cs=-1;function _r(n){return{current:n}}function Bt(n){0>Cs||(n.current=Bc[Cs],Bc[Cs]=null,Cs--)}function Ft(n,r){Cs++,Bc[Cs]=n.current,n.current=r}var yr={},yn=_r(yr),Un=_r(!1),Xr=yr;function Rs(n,r){var a=n.type.contextTypes;if(!a)return yr;var d=n.stateNode;if(d&&d.__reactInternalMemoizedUnmaskedChildContext===r)return d.__reactInternalMemoizedMaskedChildContext;var p={},x;for(x in a)p[x]=r[x];return d&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=p),p}function zn(n){return n=n.childContextTypes,n!=null}function Ua(){Bt(Un),Bt(yn)}function Uf(n,r,a){if(yn.current!==yr)throw Error(t(168));Ft(yn,r),Ft(Un,a)}function zf(n,r,a){var d=n.stateNode;if(r=r.childContextTypes,typeof d.getChildContext!="function")return a;d=d.getChildContext();for(var p in d)if(!(p in r))throw Error(t(108,xe(n)||"Unknown",p));return ce({},a,d)}function za(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||yr,Xr=yn.current,Ft(yn,n),Ft(Un,Un.current),!0}function Ff(n,r,a){var d=n.stateNode;if(!d)throw Error(t(169));a?(n=zf(n,r,Xr),d.__reactInternalMemoizedMergedChildContext=n,Bt(Un),Bt(yn),Ft(yn,n)):Bt(Un),Ft(Un,a)}var Vi=null,Fa=!1,Hc=!1;function kf(n){Vi===null?Vi=[n]:Vi.push(n)}function Nv(n){Fa=!0,kf(n)}function Mr(){if(!Hc&&Vi!==null){Hc=!0;var n=0,r=Dt;try{var a=Vi;for(Dt=1;n<a.length;n++){var d=a[n];do d=d(!0);while(d!==null)}Vi=null,Fa=!1}catch(p){throw Vi!==null&&(Vi=Vi.slice(n+1)),ie(Ge,Mr),p}finally{Dt=r,Hc=!1}}return null}var Ps=[],Ls=0,ka=null,Oa=0,ti=[],ni=0,jr=null,Wi=1,Xi="";function Yr(n,r){Ps[Ls++]=Oa,Ps[Ls++]=ka,ka=n,Oa=r}function Of(n,r,a){ti[ni++]=Wi,ti[ni++]=Xi,ti[ni++]=jr,jr=n;var d=Wi;n=Xi;var p=32-lt(d)-1;d&=~(1<<p),a+=1;var x=32-lt(r)+p;if(30<x){var T=p-p%5;x=(d&(1<<T)-1).toString(32),d>>=T,p-=T,Wi=1<<32-lt(r)+p|a<<p|d,Xi=x+n}else Wi=1<<x|a<<p|d,Xi=n}function Gc(n){n.return!==null&&(Yr(n,1),Of(n,1,0))}function Vc(n){for(;n===ka;)ka=Ps[--Ls],Ps[Ls]=null,Oa=Ps[--Ls],Ps[Ls]=null;for(;n===jr;)jr=ti[--ni],ti[ni]=null,Xi=ti[--ni],ti[ni]=null,Wi=ti[--ni],ti[ni]=null}var jn=null,Yn=null,Ht=!1,mi=null;function Bf(n,r){var a=oi(5,null,null,0);a.elementType="DELETED",a.stateNode=r,a.return=n,r=n.deletions,r===null?(n.deletions=[a],n.flags|=16):r.push(a)}function Hf(n,r){switch(n.tag){case 5:var a=n.type;return r=r.nodeType!==1||a.toLowerCase()!==r.nodeName.toLowerCase()?null:r,r!==null?(n.stateNode=r,jn=n,Yn=xr(r.firstChild),!0):!1;case 6:return r=n.pendingProps===""||r.nodeType!==3?null:r,r!==null?(n.stateNode=r,jn=n,Yn=null,!0):!1;case 13:return r=r.nodeType!==8?null:r,r!==null?(a=jr!==null?{id:Wi,overflow:Xi}:null,n.memoizedState={dehydrated:r,treeContext:a,retryLane:1073741824},a=oi(18,null,null,0),a.stateNode=r,a.return=n,n.child=a,jn=n,Yn=null,!0):!1;default:return!1}}function Wc(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Xc(n){if(Ht){var r=Yn;if(r){var a=r;if(!Hf(n,r)){if(Wc(n))throw Error(t(418));r=xr(a.nextSibling);var d=jn;r&&Hf(n,r)?Bf(d,a):(n.flags=n.flags&-4097|2,Ht=!1,jn=n)}}else{if(Wc(n))throw Error(t(418));n.flags=n.flags&-4097|2,Ht=!1,jn=n}}}function Gf(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;jn=n}function Ba(n){if(n!==jn)return!1;if(!Ht)return Gf(n),Ht=!0,!1;var r;if((r=n.tag!==3)&&!(r=n.tag!==5)&&(r=n.type,r=r!=="head"&&r!=="body"&&!zc(n.type,n.memoizedProps)),r&&(r=Yn)){if(Wc(n))throw Vf(),Error(t(418));for(;r;)Bf(n,r),r=xr(r.nextSibling)}if(Gf(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,r=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(r===0){Yn=xr(n.nextSibling);break e}r--}else a!=="$"&&a!=="$!"&&a!=="$?"||r++}n=n.nextSibling}Yn=null}}else Yn=jn?xr(n.stateNode.nextSibling):null;return!0}function Vf(){for(var n=Yn;n;)n=xr(n.nextSibling)}function Ds(){Yn=jn=null,Ht=!1}function jc(n){mi===null?mi=[n]:mi.push(n)}var Iv=S.ReactCurrentBatchConfig;function Fo(n,r,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var d=a.stateNode}if(!d)throw Error(t(147,n));var p=d,x=""+n;return r!==null&&r.ref!==null&&typeof r.ref=="function"&&r.ref._stringRef===x?r.ref:(r=function(T){var U=p.refs;T===null?delete U[x]:U[x]=T},r._stringRef=x,r)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function Ha(n,r){throw n=Object.prototype.toString.call(r),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(r).join(", ")+"}":n))}function Wf(n){var r=n._init;return r(n._payload)}function Xf(n){function r($,V){if(n){var Q=$.deletions;Q===null?($.deletions=[V],$.flags|=16):Q.push(V)}}function a($,V){if(!n)return null;for(;V!==null;)r($,V),V=V.sibling;return null}function d($,V){for($=new Map;V!==null;)V.key!==null?$.set(V.key,V):$.set(V.index,V),V=V.sibling;return $}function p($,V){return $=Rr($,V),$.index=0,$.sibling=null,$}function x($,V,Q){return $.index=Q,n?(Q=$.alternate,Q!==null?(Q=Q.index,Q<V?($.flags|=2,V):Q):($.flags|=2,V)):($.flags|=1048576,V)}function T($){return n&&$.alternate===null&&($.flags|=2),$}function U($,V,Q,we){return V===null||V.tag!==6?(V=Fu(Q,$.mode,we),V.return=$,V):(V=p(V,Q),V.return=$,V)}function H($,V,Q,we){var je=Q.type;return je===D?_e($,V,Q.props.children,we,Q.key):V!==null&&(V.elementType===je||typeof je=="object"&&je!==null&&je.$$typeof===le&&Wf(je)===V.type)?(we=p(V,Q.props),we.ref=Fo($,V,Q),we.return=$,we):(we=dl(Q.type,Q.key,Q.props,null,$.mode,we),we.ref=Fo($,V,Q),we.return=$,we)}function ne($,V,Q,we){return V===null||V.tag!==4||V.stateNode.containerInfo!==Q.containerInfo||V.stateNode.implementation!==Q.implementation?(V=ku(Q,$.mode,we),V.return=$,V):(V=p(V,Q.children||[]),V.return=$,V)}function _e($,V,Q,we,je){return V===null||V.tag!==7?(V=ts(Q,$.mode,we,je),V.return=$,V):(V=p(V,Q),V.return=$,V)}function ye($,V,Q){if(typeof V=="string"&&V!==""||typeof V=="number")return V=Fu(""+V,$.mode,Q),V.return=$,V;if(typeof V=="object"&&V!==null){switch(V.$$typeof){case z:return Q=dl(V.type,V.key,V.props,null,$.mode,Q),Q.ref=Fo($,null,V),Q.return=$,Q;case N:return V=ku(V,$.mode,Q),V.return=$,V;case le:var we=V._init;return ye($,we(V._payload),Q)}if(Ye(V)||oe(V))return V=ts(V,$.mode,Q,null),V.return=$,V;Ha($,V)}return null}function ve($,V,Q,we){var je=V!==null?V.key:null;if(typeof Q=="string"&&Q!==""||typeof Q=="number")return je!==null?null:U($,V,""+Q,we);if(typeof Q=="object"&&Q!==null){switch(Q.$$typeof){case z:return Q.key===je?H($,V,Q,we):null;case N:return Q.key===je?ne($,V,Q,we):null;case le:return je=Q._init,ve($,V,je(Q._payload),we)}if(Ye(Q)||oe(Q))return je!==null?null:_e($,V,Q,we,null);Ha($,Q)}return null}function Ue($,V,Q,we,je){if(typeof we=="string"&&we!==""||typeof we=="number")return $=$.get(Q)||null,U(V,$,""+we,je);if(typeof we=="object"&&we!==null){switch(we.$$typeof){case z:return $=$.get(we.key===null?Q:we.key)||null,H(V,$,we,je);case N:return $=$.get(we.key===null?Q:we.key)||null,ne(V,$,we,je);case le:var Ze=we._init;return Ue($,V,Q,Ze(we._payload),je)}if(Ye(we)||oe(we))return $=$.get(Q)||null,_e(V,$,we,je,null);Ha(V,we)}return null}function He($,V,Q,we){for(var je=null,Ze=null,Qe=V,nt=V=0,cn=null;Qe!==null&&nt<Q.length;nt++){Qe.index>nt?(cn=Qe,Qe=null):cn=Qe.sibling;var Ct=ve($,Qe,Q[nt],we);if(Ct===null){Qe===null&&(Qe=cn);break}n&&Qe&&Ct.alternate===null&&r($,Qe),V=x(Ct,V,nt),Ze===null?je=Ct:Ze.sibling=Ct,Ze=Ct,Qe=cn}if(nt===Q.length)return a($,Qe),Ht&&Yr($,nt),je;if(Qe===null){for(;nt<Q.length;nt++)Qe=ye($,Q[nt],we),Qe!==null&&(V=x(Qe,V,nt),Ze===null?je=Qe:Ze.sibling=Qe,Ze=Qe);return Ht&&Yr($,nt),je}for(Qe=d($,Qe);nt<Q.length;nt++)cn=Ue(Qe,$,nt,Q[nt],we),cn!==null&&(n&&cn.alternate!==null&&Qe.delete(cn.key===null?nt:cn.key),V=x(cn,V,nt),Ze===null?je=cn:Ze.sibling=cn,Ze=cn);return n&&Qe.forEach(function(Pr){return r($,Pr)}),Ht&&Yr($,nt),je}function Ve($,V,Q,we){var je=oe(Q);if(typeof je!="function")throw Error(t(150));if(Q=je.call(Q),Q==null)throw Error(t(151));for(var Ze=je=null,Qe=V,nt=V=0,cn=null,Ct=Q.next();Qe!==null&&!Ct.done;nt++,Ct=Q.next()){Qe.index>nt?(cn=Qe,Qe=null):cn=Qe.sibling;var Pr=ve($,Qe,Ct.value,we);if(Pr===null){Qe===null&&(Qe=cn);break}n&&Qe&&Pr.alternate===null&&r($,Qe),V=x(Pr,V,nt),Ze===null?je=Pr:Ze.sibling=Pr,Ze=Pr,Qe=cn}if(Ct.done)return a($,Qe),Ht&&Yr($,nt),je;if(Qe===null){for(;!Ct.done;nt++,Ct=Q.next())Ct=ye($,Ct.value,we),Ct!==null&&(V=x(Ct,V,nt),Ze===null?je=Ct:Ze.sibling=Ct,Ze=Ct);return Ht&&Yr($,nt),je}for(Qe=d($,Qe);!Ct.done;nt++,Ct=Q.next())Ct=Ue(Qe,$,nt,Ct.value,we),Ct!==null&&(n&&Ct.alternate!==null&&Qe.delete(Ct.key===null?nt:Ct.key),V=x(Ct,V,nt),Ze===null?je=Ct:Ze.sibling=Ct,Ze=Ct);return n&&Qe.forEach(function(fx){return r($,fx)}),Ht&&Yr($,nt),je}function Kt($,V,Q,we){if(typeof Q=="object"&&Q!==null&&Q.type===D&&Q.key===null&&(Q=Q.props.children),typeof Q=="object"&&Q!==null){switch(Q.$$typeof){case z:e:{for(var je=Q.key,Ze=V;Ze!==null;){if(Ze.key===je){if(je=Q.type,je===D){if(Ze.tag===7){a($,Ze.sibling),V=p(Ze,Q.props.children),V.return=$,$=V;break e}}else if(Ze.elementType===je||typeof je=="object"&&je!==null&&je.$$typeof===le&&Wf(je)===Ze.type){a($,Ze.sibling),V=p(Ze,Q.props),V.ref=Fo($,Ze,Q),V.return=$,$=V;break e}a($,Ze);break}else r($,Ze);Ze=Ze.sibling}Q.type===D?(V=ts(Q.props.children,$.mode,we,Q.key),V.return=$,$=V):(we=dl(Q.type,Q.key,Q.props,null,$.mode,we),we.ref=Fo($,V,Q),we.return=$,$=we)}return T($);case N:e:{for(Ze=Q.key;V!==null;){if(V.key===Ze)if(V.tag===4&&V.stateNode.containerInfo===Q.containerInfo&&V.stateNode.implementation===Q.implementation){a($,V.sibling),V=p(V,Q.children||[]),V.return=$,$=V;break e}else{a($,V);break}else r($,V);V=V.sibling}V=ku(Q,$.mode,we),V.return=$,$=V}return T($);case le:return Ze=Q._init,Kt($,V,Ze(Q._payload),we)}if(Ye(Q))return He($,V,Q,we);if(oe(Q))return Ve($,V,Q,we);Ha($,Q)}return typeof Q=="string"&&Q!==""||typeof Q=="number"?(Q=""+Q,V!==null&&V.tag===6?(a($,V.sibling),V=p(V,Q),V.return=$,$=V):(a($,V),V=Fu(Q,$.mode,we),V.return=$,$=V),T($)):a($,V)}return Kt}var Ns=Xf(!0),jf=Xf(!1),Ga=_r(null),Va=null,Is=null,Yc=null;function qc(){Yc=Is=Va=null}function $c(n){var r=Ga.current;Bt(Ga),n._currentValue=r}function Kc(n,r,a){for(;n!==null;){var d=n.alternate;if((n.childLanes&r)!==r?(n.childLanes|=r,d!==null&&(d.childLanes|=r)):d!==null&&(d.childLanes&r)!==r&&(d.childLanes|=r),n===a)break;n=n.return}}function Us(n,r){Va=n,Yc=Is=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&r)!==0&&(Fn=!0),n.firstContext=null)}function ii(n){var r=n._currentValue;if(Yc!==n)if(n={context:n,memoizedValue:r,next:null},Is===null){if(Va===null)throw Error(t(308));Is=n,Va.dependencies={lanes:0,firstContext:n}}else Is=Is.next=n;return r}var qr=null;function Zc(n){qr===null?qr=[n]:qr.push(n)}function Yf(n,r,a,d){var p=r.interleaved;return p===null?(a.next=a,Zc(r)):(a.next=p.next,p.next=a),r.interleaved=a,ji(n,d)}function ji(n,r){n.lanes|=r;var a=n.alternate;for(a!==null&&(a.lanes|=r),a=n,n=n.return;n!==null;)n.childLanes|=r,a=n.alternate,a!==null&&(a.childLanes|=r),a=n,n=n.return;return a.tag===3?a.stateNode:null}var Sr=!1;function Qc(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function qf(n,r){n=n.updateQueue,r.updateQueue===n&&(r.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Yi(n,r){return{eventTime:n,lane:r,tag:0,payload:null,callback:null,next:null}}function Er(n,r,a){var d=n.updateQueue;if(d===null)return null;if(d=d.shared,(Tt&2)!==0){var p=d.pending;return p===null?r.next=r:(r.next=p.next,p.next=r),d.pending=r,ji(n,a)}return p=d.interleaved,p===null?(r.next=r,Zc(d)):(r.next=p.next,p.next=r),d.interleaved=r,ji(n,a)}function Wa(n,r,a){if(r=r.updateQueue,r!==null&&(r=r.shared,(a&4194240)!==0)){var d=r.lanes;d&=n.pendingLanes,a|=d,r.lanes=a,hc(n,a)}}function $f(n,r){var a=n.updateQueue,d=n.alternate;if(d!==null&&(d=d.updateQueue,a===d)){var p=null,x=null;if(a=a.firstBaseUpdate,a!==null){do{var T={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};x===null?p=x=T:x=x.next=T,a=a.next}while(a!==null);x===null?p=x=r:x=x.next=r}else p=x=r;a={baseState:d.baseState,firstBaseUpdate:p,lastBaseUpdate:x,shared:d.shared,effects:d.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=r:n.next=r,a.lastBaseUpdate=r}function Xa(n,r,a,d){var p=n.updateQueue;Sr=!1;var x=p.firstBaseUpdate,T=p.lastBaseUpdate,U=p.shared.pending;if(U!==null){p.shared.pending=null;var H=U,ne=H.next;H.next=null,T===null?x=ne:T.next=ne,T=H;var _e=n.alternate;_e!==null&&(_e=_e.updateQueue,U=_e.lastBaseUpdate,U!==T&&(U===null?_e.firstBaseUpdate=ne:U.next=ne,_e.lastBaseUpdate=H))}if(x!==null){var ye=p.baseState;T=0,_e=ne=H=null,U=x;do{var ve=U.lane,Ue=U.eventTime;if((d&ve)===ve){_e!==null&&(_e=_e.next={eventTime:Ue,lane:0,tag:U.tag,payload:U.payload,callback:U.callback,next:null});e:{var He=n,Ve=U;switch(ve=r,Ue=a,Ve.tag){case 1:if(He=Ve.payload,typeof He=="function"){ye=He.call(Ue,ye,ve);break e}ye=He;break e;case 3:He.flags=He.flags&-65537|128;case 0:if(He=Ve.payload,ve=typeof He=="function"?He.call(Ue,ye,ve):He,ve==null)break e;ye=ce({},ye,ve);break e;case 2:Sr=!0}}U.callback!==null&&U.lane!==0&&(n.flags|=64,ve=p.effects,ve===null?p.effects=[U]:ve.push(U))}else Ue={eventTime:Ue,lane:ve,tag:U.tag,payload:U.payload,callback:U.callback,next:null},_e===null?(ne=_e=Ue,H=ye):_e=_e.next=Ue,T|=ve;if(U=U.next,U===null){if(U=p.shared.pending,U===null)break;ve=U,U=ve.next,ve.next=null,p.lastBaseUpdate=ve,p.shared.pending=null}}while(!0);if(_e===null&&(H=ye),p.baseState=H,p.firstBaseUpdate=ne,p.lastBaseUpdate=_e,r=p.shared.interleaved,r!==null){p=r;do T|=p.lane,p=p.next;while(p!==r)}else x===null&&(p.shared.lanes=0);Zr|=T,n.lanes=T,n.memoizedState=ye}}function Kf(n,r,a){if(n=r.effects,r.effects=null,n!==null)for(r=0;r<n.length;r++){var d=n[r],p=d.callback;if(p!==null){if(d.callback=null,d=a,typeof p!="function")throw Error(t(191,p));p.call(d)}}}var ko={},Li=_r(ko),Oo=_r(ko),Bo=_r(ko);function $r(n){if(n===ko)throw Error(t(174));return n}function Jc(n,r){switch(Ft(Bo,r),Ft(Oo,n),Ft(Li,ko),n=r.nodeType,n){case 9:case 11:r=(r=r.documentElement)?r.namespaceURI:Ie(null,"");break;default:n=n===8?r.parentNode:r,r=n.namespaceURI||null,n=n.tagName,r=Ie(r,n)}Bt(Li),Ft(Li,r)}function zs(){Bt(Li),Bt(Oo),Bt(Bo)}function Zf(n){$r(Bo.current);var r=$r(Li.current),a=Ie(r,n.type);r!==a&&(Ft(Oo,n),Ft(Li,a))}function eu(n){Oo.current===n&&(Bt(Li),Bt(Oo))}var Wt=_r(0);function ja(n){for(var r=n;r!==null;){if(r.tag===13){var a=r.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return r}else if(r.tag===19&&r.memoizedProps.revealOrder!==void 0){if((r.flags&128)!==0)return r}else if(r.child!==null){r.child.return=r,r=r.child;continue}if(r===n)break;for(;r.sibling===null;){if(r.return===null||r.return===n)return null;r=r.return}r.sibling.return=r.return,r=r.sibling}return null}var tu=[];function nu(){for(var n=0;n<tu.length;n++)tu[n]._workInProgressVersionPrimary=null;tu.length=0}var Ya=S.ReactCurrentDispatcher,iu=S.ReactCurrentBatchConfig,Kr=0,Xt=null,nn=null,an=null,qa=!1,Ho=!1,Go=0,Uv=0;function Mn(){throw Error(t(321))}function ru(n,r){if(r===null)return!1;for(var a=0;a<r.length&&a<n.length;a++)if(!pi(n[a],r[a]))return!1;return!0}function su(n,r,a,d,p,x){if(Kr=x,Xt=r,r.memoizedState=null,r.updateQueue=null,r.lanes=0,Ya.current=n===null||n.memoizedState===null?Ov:Bv,n=a(d,p),Ho){x=0;do{if(Ho=!1,Go=0,25<=x)throw Error(t(301));x+=1,an=nn=null,r.updateQueue=null,Ya.current=Hv,n=a(d,p)}while(Ho)}if(Ya.current=Za,r=nn!==null&&nn.next!==null,Kr=0,an=nn=Xt=null,qa=!1,r)throw Error(t(300));return n}function ou(){var n=Go!==0;return Go=0,n}function Di(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return an===null?Xt.memoizedState=an=n:an=an.next=n,an}function ri(){if(nn===null){var n=Xt.alternate;n=n!==null?n.memoizedState:null}else n=nn.next;var r=an===null?Xt.memoizedState:an.next;if(r!==null)an=r,nn=n;else{if(n===null)throw Error(t(310));nn=n,n={memoizedState:nn.memoizedState,baseState:nn.baseState,baseQueue:nn.baseQueue,queue:nn.queue,next:null},an===null?Xt.memoizedState=an=n:an=an.next=n}return an}function Vo(n,r){return typeof r=="function"?r(n):r}function au(n){var r=ri(),a=r.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var d=nn,p=d.baseQueue,x=a.pending;if(x!==null){if(p!==null){var T=p.next;p.next=x.next,x.next=T}d.baseQueue=p=x,a.pending=null}if(p!==null){x=p.next,d=d.baseState;var U=T=null,H=null,ne=x;do{var _e=ne.lane;if((Kr&_e)===_e)H!==null&&(H=H.next={lane:0,action:ne.action,hasEagerState:ne.hasEagerState,eagerState:ne.eagerState,next:null}),d=ne.hasEagerState?ne.eagerState:n(d,ne.action);else{var ye={lane:_e,action:ne.action,hasEagerState:ne.hasEagerState,eagerState:ne.eagerState,next:null};H===null?(U=H=ye,T=d):H=H.next=ye,Xt.lanes|=_e,Zr|=_e}ne=ne.next}while(ne!==null&&ne!==x);H===null?T=d:H.next=U,pi(d,r.memoizedState)||(Fn=!0),r.memoizedState=d,r.baseState=T,r.baseQueue=H,a.lastRenderedState=d}if(n=a.interleaved,n!==null){p=n;do x=p.lane,Xt.lanes|=x,Zr|=x,p=p.next;while(p!==n)}else p===null&&(a.lanes=0);return[r.memoizedState,a.dispatch]}function lu(n){var r=ri(),a=r.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var d=a.dispatch,p=a.pending,x=r.memoizedState;if(p!==null){a.pending=null;var T=p=p.next;do x=n(x,T.action),T=T.next;while(T!==p);pi(x,r.memoizedState)||(Fn=!0),r.memoizedState=x,r.baseQueue===null&&(r.baseState=x),a.lastRenderedState=x}return[x,d]}function Qf(){}function Jf(n,r){var a=Xt,d=ri(),p=r(),x=!pi(d.memoizedState,p);if(x&&(d.memoizedState=p,Fn=!0),d=d.queue,cu(np.bind(null,a,d,n),[n]),d.getSnapshot!==r||x||an!==null&&an.memoizedState.tag&1){if(a.flags|=2048,Wo(9,tp.bind(null,a,d,p,r),void 0,null),ln===null)throw Error(t(349));(Kr&30)!==0||ep(a,r,p)}return p}function ep(n,r,a){n.flags|=16384,n={getSnapshot:r,value:a},r=Xt.updateQueue,r===null?(r={lastEffect:null,stores:null},Xt.updateQueue=r,r.stores=[n]):(a=r.stores,a===null?r.stores=[n]:a.push(n))}function tp(n,r,a,d){r.value=a,r.getSnapshot=d,ip(r)&&rp(n)}function np(n,r,a){return a(function(){ip(r)&&rp(n)})}function ip(n){var r=n.getSnapshot;n=n.value;try{var a=r();return!pi(n,a)}catch{return!0}}function rp(n){var r=ji(n,1);r!==null&&_i(r,n,1,-1)}function sp(n){var r=Di();return typeof n=="function"&&(n=n()),r.memoizedState=r.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Vo,lastRenderedState:n},r.queue=n,n=n.dispatch=kv.bind(null,Xt,n),[r.memoizedState,n]}function Wo(n,r,a,d){return n={tag:n,create:r,destroy:a,deps:d,next:null},r=Xt.updateQueue,r===null?(r={lastEffect:null,stores:null},Xt.updateQueue=r,r.lastEffect=n.next=n):(a=r.lastEffect,a===null?r.lastEffect=n.next=n:(d=a.next,a.next=n,n.next=d,r.lastEffect=n)),n}function op(){return ri().memoizedState}function $a(n,r,a,d){var p=Di();Xt.flags|=n,p.memoizedState=Wo(1|r,a,void 0,d===void 0?null:d)}function Ka(n,r,a,d){var p=ri();d=d===void 0?null:d;var x=void 0;if(nn!==null){var T=nn.memoizedState;if(x=T.destroy,d!==null&&ru(d,T.deps)){p.memoizedState=Wo(r,a,x,d);return}}Xt.flags|=n,p.memoizedState=Wo(1|r,a,x,d)}function ap(n,r){return $a(8390656,8,n,r)}function cu(n,r){return Ka(2048,8,n,r)}function lp(n,r){return Ka(4,2,n,r)}function cp(n,r){return Ka(4,4,n,r)}function up(n,r){if(typeof r=="function")return n=n(),r(n),function(){r(null)};if(r!=null)return n=n(),r.current=n,function(){r.current=null}}function dp(n,r,a){return a=a!=null?a.concat([n]):null,Ka(4,4,up.bind(null,r,n),a)}function uu(){}function hp(n,r){var a=ri();r=r===void 0?null:r;var d=a.memoizedState;return d!==null&&r!==null&&ru(r,d[1])?d[0]:(a.memoizedState=[n,r],n)}function fp(n,r){var a=ri();r=r===void 0?null:r;var d=a.memoizedState;return d!==null&&r!==null&&ru(r,d[1])?d[0]:(n=n(),a.memoizedState=[n,r],n)}function pp(n,r,a){return(Kr&21)===0?(n.baseState&&(n.baseState=!1,Fn=!0),n.memoizedState=a):(pi(a,r)||(a=bn(),Xt.lanes|=a,Zr|=a,n.baseState=!0),r)}function zv(n,r){var a=Dt;Dt=a!==0&&4>a?a:4,n(!0);var d=iu.transition;iu.transition={};try{n(!1),r()}finally{Dt=a,iu.transition=d}}function mp(){return ri().memoizedState}function Fv(n,r,a){var d=br(n);if(a={lane:d,action:a,hasEagerState:!1,eagerState:null,next:null},gp(n))vp(r,a);else if(a=Yf(n,r,a,d),a!==null){var p=Rn();_i(a,n,d,p),xp(a,r,d)}}function kv(n,r,a){var d=br(n),p={lane:d,action:a,hasEagerState:!1,eagerState:null,next:null};if(gp(n))vp(r,p);else{var x=n.alternate;if(n.lanes===0&&(x===null||x.lanes===0)&&(x=r.lastRenderedReducer,x!==null))try{var T=r.lastRenderedState,U=x(T,a);if(p.hasEagerState=!0,p.eagerState=U,pi(U,T)){var H=r.interleaved;H===null?(p.next=p,Zc(r)):(p.next=H.next,H.next=p),r.interleaved=p;return}}catch{}finally{}a=Yf(n,r,p,d),a!==null&&(p=Rn(),_i(a,n,d,p),xp(a,r,d))}}function gp(n){var r=n.alternate;return n===Xt||r!==null&&r===Xt}function vp(n,r){Ho=qa=!0;var a=n.pending;a===null?r.next=r:(r.next=a.next,a.next=r),n.pending=r}function xp(n,r,a){if((a&4194240)!==0){var d=r.lanes;d&=n.pendingLanes,a|=d,r.lanes=a,hc(n,a)}}var Za={readContext:ii,useCallback:Mn,useContext:Mn,useEffect:Mn,useImperativeHandle:Mn,useInsertionEffect:Mn,useLayoutEffect:Mn,useMemo:Mn,useReducer:Mn,useRef:Mn,useState:Mn,useDebugValue:Mn,useDeferredValue:Mn,useTransition:Mn,useMutableSource:Mn,useSyncExternalStore:Mn,useId:Mn,unstable_isNewReconciler:!1},Ov={readContext:ii,useCallback:function(n,r){return Di().memoizedState=[n,r===void 0?null:r],n},useContext:ii,useEffect:ap,useImperativeHandle:function(n,r,a){return a=a!=null?a.concat([n]):null,$a(4194308,4,up.bind(null,r,n),a)},useLayoutEffect:function(n,r){return $a(4194308,4,n,r)},useInsertionEffect:function(n,r){return $a(4,2,n,r)},useMemo:function(n,r){var a=Di();return r=r===void 0?null:r,n=n(),a.memoizedState=[n,r],n},useReducer:function(n,r,a){var d=Di();return r=a!==void 0?a(r):r,d.memoizedState=d.baseState=r,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:r},d.queue=n,n=n.dispatch=Fv.bind(null,Xt,n),[d.memoizedState,n]},useRef:function(n){var r=Di();return n={current:n},r.memoizedState=n},useState:sp,useDebugValue:uu,useDeferredValue:function(n){return Di().memoizedState=n},useTransition:function(){var n=sp(!1),r=n[0];return n=zv.bind(null,n[1]),Di().memoizedState=n,[r,n]},useMutableSource:function(){},useSyncExternalStore:function(n,r,a){var d=Xt,p=Di();if(Ht){if(a===void 0)throw Error(t(407));a=a()}else{if(a=r(),ln===null)throw Error(t(349));(Kr&30)!==0||ep(d,r,a)}p.memoizedState=a;var x={value:a,getSnapshot:r};return p.queue=x,ap(np.bind(null,d,x,n),[n]),d.flags|=2048,Wo(9,tp.bind(null,d,x,a,r),void 0,null),a},useId:function(){var n=Di(),r=ln.identifierPrefix;if(Ht){var a=Xi,d=Wi;a=(d&~(1<<32-lt(d)-1)).toString(32)+a,r=":"+r+"R"+a,a=Go++,0<a&&(r+="H"+a.toString(32)),r+=":"}else a=Uv++,r=":"+r+"r"+a.toString(32)+":";return n.memoizedState=r},unstable_isNewReconciler:!1},Bv={readContext:ii,useCallback:hp,useContext:ii,useEffect:cu,useImperativeHandle:dp,useInsertionEffect:lp,useLayoutEffect:cp,useMemo:fp,useReducer:au,useRef:op,useState:function(){return au(Vo)},useDebugValue:uu,useDeferredValue:function(n){var r=ri();return pp(r,nn.memoizedState,n)},useTransition:function(){var n=au(Vo)[0],r=ri().memoizedState;return[n,r]},useMutableSource:Qf,useSyncExternalStore:Jf,useId:mp,unstable_isNewReconciler:!1},Hv={readContext:ii,useCallback:hp,useContext:ii,useEffect:cu,useImperativeHandle:dp,useInsertionEffect:lp,useLayoutEffect:cp,useMemo:fp,useReducer:lu,useRef:op,useState:function(){return lu(Vo)},useDebugValue:uu,useDeferredValue:function(n){var r=ri();return nn===null?r.memoizedState=n:pp(r,nn.memoizedState,n)},useTransition:function(){var n=lu(Vo)[0],r=ri().memoizedState;return[n,r]},useMutableSource:Qf,useSyncExternalStore:Jf,useId:mp,unstable_isNewReconciler:!1};function gi(n,r){if(n&&n.defaultProps){r=ce({},r),n=n.defaultProps;for(var a in n)r[a]===void 0&&(r[a]=n[a]);return r}return r}function du(n,r,a,d){r=n.memoizedState,a=a(d,r),a=a==null?r:ce({},r,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var Qa={isMounted:function(n){return(n=n._reactInternals)?Ci(n)===n:!1},enqueueSetState:function(n,r,a){n=n._reactInternals;var d=Rn(),p=br(n),x=Yi(d,p);x.payload=r,a!=null&&(x.callback=a),r=Er(n,x,p),r!==null&&(_i(r,n,p,d),Wa(r,n,p))},enqueueReplaceState:function(n,r,a){n=n._reactInternals;var d=Rn(),p=br(n),x=Yi(d,p);x.tag=1,x.payload=r,a!=null&&(x.callback=a),r=Er(n,x,p),r!==null&&(_i(r,n,p,d),Wa(r,n,p))},enqueueForceUpdate:function(n,r){n=n._reactInternals;var a=Rn(),d=br(n),p=Yi(a,d);p.tag=2,r!=null&&(p.callback=r),r=Er(n,p,d),r!==null&&(_i(r,n,d,a),Wa(r,n,d))}};function _p(n,r,a,d,p,x,T){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(d,x,T):r.prototype&&r.prototype.isPureReactComponent?!Po(a,d)||!Po(p,x):!0}function yp(n,r,a){var d=!1,p=yr,x=r.contextType;return typeof x=="object"&&x!==null?x=ii(x):(p=zn(r)?Xr:yn.current,d=r.contextTypes,x=(d=d!=null)?Rs(n,p):yr),r=new r(a,x),n.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=Qa,n.stateNode=r,r._reactInternals=n,d&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=p,n.__reactInternalMemoizedMaskedChildContext=x),r}function Mp(n,r,a,d){n=r.state,typeof r.componentWillReceiveProps=="function"&&r.componentWillReceiveProps(a,d),typeof r.UNSAFE_componentWillReceiveProps=="function"&&r.UNSAFE_componentWillReceiveProps(a,d),r.state!==n&&Qa.enqueueReplaceState(r,r.state,null)}function hu(n,r,a,d){var p=n.stateNode;p.props=a,p.state=n.memoizedState,p.refs={},Qc(n);var x=r.contextType;typeof x=="object"&&x!==null?p.context=ii(x):(x=zn(r)?Xr:yn.current,p.context=Rs(n,x)),p.state=n.memoizedState,x=r.getDerivedStateFromProps,typeof x=="function"&&(du(n,r,x,a),p.state=n.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof p.getSnapshotBeforeUpdate=="function"||typeof p.UNSAFE_componentWillMount!="function"&&typeof p.componentWillMount!="function"||(r=p.state,typeof p.componentWillMount=="function"&&p.componentWillMount(),typeof p.UNSAFE_componentWillMount=="function"&&p.UNSAFE_componentWillMount(),r!==p.state&&Qa.enqueueReplaceState(p,p.state,null),Xa(n,a,p,d),p.state=n.memoizedState),typeof p.componentDidMount=="function"&&(n.flags|=4194308)}function Fs(n,r){try{var a="",d=r;do a+=fe(d),d=d.return;while(d);var p=a}catch(x){p=`
Error generating stack: `+x.message+`
`+x.stack}return{value:n,source:r,stack:p,digest:null}}function fu(n,r,a){return{value:n,source:null,stack:a??null,digest:r??null}}function pu(n,r){try{console.error(r.value)}catch(a){setTimeout(function(){throw a})}}var Gv=typeof WeakMap=="function"?WeakMap:Map;function Sp(n,r,a){a=Yi(-1,a),a.tag=3,a.payload={element:null};var d=r.value;return a.callback=function(){sl||(sl=!0,Ru=d),pu(n,r)},a}function Ep(n,r,a){a=Yi(-1,a),a.tag=3;var d=n.type.getDerivedStateFromError;if(typeof d=="function"){var p=r.value;a.payload=function(){return d(p)},a.callback=function(){pu(n,r)}}var x=n.stateNode;return x!==null&&typeof x.componentDidCatch=="function"&&(a.callback=function(){pu(n,r),typeof d!="function"&&(Tr===null?Tr=new Set([this]):Tr.add(this));var T=r.stack;this.componentDidCatch(r.value,{componentStack:T!==null?T:""})}),a}function wp(n,r,a){var d=n.pingCache;if(d===null){d=n.pingCache=new Gv;var p=new Set;d.set(r,p)}else p=d.get(r),p===void 0&&(p=new Set,d.set(r,p));p.has(a)||(p.add(a),n=nx.bind(null,n,r,a),r.then(n,n))}function Tp(n){do{var r;if((r=n.tag===13)&&(r=n.memoizedState,r=r!==null?r.dehydrated!==null:!0),r)return n;n=n.return}while(n!==null);return null}function Ap(n,r,a,d,p){return(n.mode&1)===0?(n===r?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(r=Yi(-1,1),r.tag=2,Er(a,r,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=p,n)}var Vv=S.ReactCurrentOwner,Fn=!1;function Cn(n,r,a,d){r.child=n===null?jf(r,null,a,d):Ns(r,n.child,a,d)}function bp(n,r,a,d,p){a=a.render;var x=r.ref;return Us(r,p),d=su(n,r,a,d,x,p),a=ou(),n!==null&&!Fn?(r.updateQueue=n.updateQueue,r.flags&=-2053,n.lanes&=~p,qi(n,r,p)):(Ht&&a&&Gc(r),r.flags|=1,Cn(n,r,d,p),r.child)}function Cp(n,r,a,d,p){if(n===null){var x=a.type;return typeof x=="function"&&!zu(x)&&x.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(r.tag=15,r.type=x,Rp(n,r,x,d,p)):(n=dl(a.type,null,d,r,r.mode,p),n.ref=r.ref,n.return=r,r.child=n)}if(x=n.child,(n.lanes&p)===0){var T=x.memoizedProps;if(a=a.compare,a=a!==null?a:Po,a(T,d)&&n.ref===r.ref)return qi(n,r,p)}return r.flags|=1,n=Rr(x,d),n.ref=r.ref,n.return=r,r.child=n}function Rp(n,r,a,d,p){if(n!==null){var x=n.memoizedProps;if(Po(x,d)&&n.ref===r.ref)if(Fn=!1,r.pendingProps=d=x,(n.lanes&p)!==0)(n.flags&131072)!==0&&(Fn=!0);else return r.lanes=n.lanes,qi(n,r,p)}return mu(n,r,a,d,p)}function Pp(n,r,a){var d=r.pendingProps,p=d.children,x=n!==null?n.memoizedState:null;if(d.mode==="hidden")if((r.mode&1)===0)r.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ft(Os,qn),qn|=a;else{if((a&1073741824)===0)return n=x!==null?x.baseLanes|a:a,r.lanes=r.childLanes=1073741824,r.memoizedState={baseLanes:n,cachePool:null,transitions:null},r.updateQueue=null,Ft(Os,qn),qn|=n,null;r.memoizedState={baseLanes:0,cachePool:null,transitions:null},d=x!==null?x.baseLanes:a,Ft(Os,qn),qn|=d}else x!==null?(d=x.baseLanes|a,r.memoizedState=null):d=a,Ft(Os,qn),qn|=d;return Cn(n,r,p,a),r.child}function Lp(n,r){var a=r.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(r.flags|=512,r.flags|=2097152)}function mu(n,r,a,d,p){var x=zn(a)?Xr:yn.current;return x=Rs(r,x),Us(r,p),a=su(n,r,a,d,x,p),d=ou(),n!==null&&!Fn?(r.updateQueue=n.updateQueue,r.flags&=-2053,n.lanes&=~p,qi(n,r,p)):(Ht&&d&&Gc(r),r.flags|=1,Cn(n,r,a,p),r.child)}function Dp(n,r,a,d,p){if(zn(a)){var x=!0;za(r)}else x=!1;if(Us(r,p),r.stateNode===null)el(n,r),yp(r,a,d),hu(r,a,d,p),d=!0;else if(n===null){var T=r.stateNode,U=r.memoizedProps;T.props=U;var H=T.context,ne=a.contextType;typeof ne=="object"&&ne!==null?ne=ii(ne):(ne=zn(a)?Xr:yn.current,ne=Rs(r,ne));var _e=a.getDerivedStateFromProps,ye=typeof _e=="function"||typeof T.getSnapshotBeforeUpdate=="function";ye||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(U!==d||H!==ne)&&Mp(r,T,d,ne),Sr=!1;var ve=r.memoizedState;T.state=ve,Xa(r,d,T,p),H=r.memoizedState,U!==d||ve!==H||Un.current||Sr?(typeof _e=="function"&&(du(r,a,_e,d),H=r.memoizedState),(U=Sr||_p(r,a,U,d,ve,H,ne))?(ye||typeof T.UNSAFE_componentWillMount!="function"&&typeof T.componentWillMount!="function"||(typeof T.componentWillMount=="function"&&T.componentWillMount(),typeof T.UNSAFE_componentWillMount=="function"&&T.UNSAFE_componentWillMount()),typeof T.componentDidMount=="function"&&(r.flags|=4194308)):(typeof T.componentDidMount=="function"&&(r.flags|=4194308),r.memoizedProps=d,r.memoizedState=H),T.props=d,T.state=H,T.context=ne,d=U):(typeof T.componentDidMount=="function"&&(r.flags|=4194308),d=!1)}else{T=r.stateNode,qf(n,r),U=r.memoizedProps,ne=r.type===r.elementType?U:gi(r.type,U),T.props=ne,ye=r.pendingProps,ve=T.context,H=a.contextType,typeof H=="object"&&H!==null?H=ii(H):(H=zn(a)?Xr:yn.current,H=Rs(r,H));var Ue=a.getDerivedStateFromProps;(_e=typeof Ue=="function"||typeof T.getSnapshotBeforeUpdate=="function")||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(U!==ye||ve!==H)&&Mp(r,T,d,H),Sr=!1,ve=r.memoizedState,T.state=ve,Xa(r,d,T,p);var He=r.memoizedState;U!==ye||ve!==He||Un.current||Sr?(typeof Ue=="function"&&(du(r,a,Ue,d),He=r.memoizedState),(ne=Sr||_p(r,a,ne,d,ve,He,H)||!1)?(_e||typeof T.UNSAFE_componentWillUpdate!="function"&&typeof T.componentWillUpdate!="function"||(typeof T.componentWillUpdate=="function"&&T.componentWillUpdate(d,He,H),typeof T.UNSAFE_componentWillUpdate=="function"&&T.UNSAFE_componentWillUpdate(d,He,H)),typeof T.componentDidUpdate=="function"&&(r.flags|=4),typeof T.getSnapshotBeforeUpdate=="function"&&(r.flags|=1024)):(typeof T.componentDidUpdate!="function"||U===n.memoizedProps&&ve===n.memoizedState||(r.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||U===n.memoizedProps&&ve===n.memoizedState||(r.flags|=1024),r.memoizedProps=d,r.memoizedState=He),T.props=d,T.state=He,T.context=H,d=ne):(typeof T.componentDidUpdate!="function"||U===n.memoizedProps&&ve===n.memoizedState||(r.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||U===n.memoizedProps&&ve===n.memoizedState||(r.flags|=1024),d=!1)}return gu(n,r,a,d,x,p)}function gu(n,r,a,d,p,x){Lp(n,r);var T=(r.flags&128)!==0;if(!d&&!T)return p&&Ff(r,a,!1),qi(n,r,x);d=r.stateNode,Vv.current=r;var U=T&&typeof a.getDerivedStateFromError!="function"?null:d.render();return r.flags|=1,n!==null&&T?(r.child=Ns(r,n.child,null,x),r.child=Ns(r,null,U,x)):Cn(n,r,U,x),r.memoizedState=d.state,p&&Ff(r,a,!0),r.child}function Np(n){var r=n.stateNode;r.pendingContext?Uf(n,r.pendingContext,r.pendingContext!==r.context):r.context&&Uf(n,r.context,!1),Jc(n,r.containerInfo)}function Ip(n,r,a,d,p){return Ds(),jc(p),r.flags|=256,Cn(n,r,a,d),r.child}var vu={dehydrated:null,treeContext:null,retryLane:0};function xu(n){return{baseLanes:n,cachePool:null,transitions:null}}function Up(n,r,a){var d=r.pendingProps,p=Wt.current,x=!1,T=(r.flags&128)!==0,U;if((U=T)||(U=n!==null&&n.memoizedState===null?!1:(p&2)!==0),U?(x=!0,r.flags&=-129):(n===null||n.memoizedState!==null)&&(p|=1),Ft(Wt,p&1),n===null)return Xc(r),n=r.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((r.mode&1)===0?r.lanes=1:n.data==="$!"?r.lanes=8:r.lanes=1073741824,null):(T=d.children,n=d.fallback,x?(d=r.mode,x=r.child,T={mode:"hidden",children:T},(d&1)===0&&x!==null?(x.childLanes=0,x.pendingProps=T):x=hl(T,d,0,null),n=ts(n,d,a,null),x.return=r,n.return=r,x.sibling=n,r.child=x,r.child.memoizedState=xu(a),r.memoizedState=vu,n):_u(r,T));if(p=n.memoizedState,p!==null&&(U=p.dehydrated,U!==null))return Wv(n,r,T,d,U,p,a);if(x){x=d.fallback,T=r.mode,p=n.child,U=p.sibling;var H={mode:"hidden",children:d.children};return(T&1)===0&&r.child!==p?(d=r.child,d.childLanes=0,d.pendingProps=H,r.deletions=null):(d=Rr(p,H),d.subtreeFlags=p.subtreeFlags&14680064),U!==null?x=Rr(U,x):(x=ts(x,T,a,null),x.flags|=2),x.return=r,d.return=r,d.sibling=x,r.child=d,d=x,x=r.child,T=n.child.memoizedState,T=T===null?xu(a):{baseLanes:T.baseLanes|a,cachePool:null,transitions:T.transitions},x.memoizedState=T,x.childLanes=n.childLanes&~a,r.memoizedState=vu,d}return x=n.child,n=x.sibling,d=Rr(x,{mode:"visible",children:d.children}),(r.mode&1)===0&&(d.lanes=a),d.return=r,d.sibling=null,n!==null&&(a=r.deletions,a===null?(r.deletions=[n],r.flags|=16):a.push(n)),r.child=d,r.memoizedState=null,d}function _u(n,r){return r=hl({mode:"visible",children:r},n.mode,0,null),r.return=n,n.child=r}function Ja(n,r,a,d){return d!==null&&jc(d),Ns(r,n.child,null,a),n=_u(r,r.pendingProps.children),n.flags|=2,r.memoizedState=null,n}function Wv(n,r,a,d,p,x,T){if(a)return r.flags&256?(r.flags&=-257,d=fu(Error(t(422))),Ja(n,r,T,d)):r.memoizedState!==null?(r.child=n.child,r.flags|=128,null):(x=d.fallback,p=r.mode,d=hl({mode:"visible",children:d.children},p,0,null),x=ts(x,p,T,null),x.flags|=2,d.return=r,x.return=r,d.sibling=x,r.child=d,(r.mode&1)!==0&&Ns(r,n.child,null,T),r.child.memoizedState=xu(T),r.memoizedState=vu,x);if((r.mode&1)===0)return Ja(n,r,T,null);if(p.data==="$!"){if(d=p.nextSibling&&p.nextSibling.dataset,d)var U=d.dgst;return d=U,x=Error(t(419)),d=fu(x,d,void 0),Ja(n,r,T,d)}if(U=(T&n.childLanes)!==0,Fn||U){if(d=ln,d!==null){switch(T&-T){case 4:p=2;break;case 16:p=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:p=32;break;case 536870912:p=268435456;break;default:p=0}p=(p&(d.suspendedLanes|T))!==0?0:p,p!==0&&p!==x.retryLane&&(x.retryLane=p,ji(n,p),_i(d,n,p,-1))}return Uu(),d=fu(Error(t(421))),Ja(n,r,T,d)}return p.data==="$?"?(r.flags|=128,r.child=n.child,r=ix.bind(null,n),p._reactRetry=r,null):(n=x.treeContext,Yn=xr(p.nextSibling),jn=r,Ht=!0,mi=null,n!==null&&(ti[ni++]=Wi,ti[ni++]=Xi,ti[ni++]=jr,Wi=n.id,Xi=n.overflow,jr=r),r=_u(r,d.children),r.flags|=4096,r)}function zp(n,r,a){n.lanes|=r;var d=n.alternate;d!==null&&(d.lanes|=r),Kc(n.return,r,a)}function yu(n,r,a,d,p){var x=n.memoizedState;x===null?n.memoizedState={isBackwards:r,rendering:null,renderingStartTime:0,last:d,tail:a,tailMode:p}:(x.isBackwards=r,x.rendering=null,x.renderingStartTime=0,x.last=d,x.tail=a,x.tailMode=p)}function Fp(n,r,a){var d=r.pendingProps,p=d.revealOrder,x=d.tail;if(Cn(n,r,d.children,a),d=Wt.current,(d&2)!==0)d=d&1|2,r.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=r.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&zp(n,a,r);else if(n.tag===19)zp(n,a,r);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===r)break e;for(;n.sibling===null;){if(n.return===null||n.return===r)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}d&=1}if(Ft(Wt,d),(r.mode&1)===0)r.memoizedState=null;else switch(p){case"forwards":for(a=r.child,p=null;a!==null;)n=a.alternate,n!==null&&ja(n)===null&&(p=a),a=a.sibling;a=p,a===null?(p=r.child,r.child=null):(p=a.sibling,a.sibling=null),yu(r,!1,p,a,x);break;case"backwards":for(a=null,p=r.child,r.child=null;p!==null;){if(n=p.alternate,n!==null&&ja(n)===null){r.child=p;break}n=p.sibling,p.sibling=a,a=p,p=n}yu(r,!0,a,null,x);break;case"together":yu(r,!1,null,null,void 0);break;default:r.memoizedState=null}return r.child}function el(n,r){(r.mode&1)===0&&n!==null&&(n.alternate=null,r.alternate=null,r.flags|=2)}function qi(n,r,a){if(n!==null&&(r.dependencies=n.dependencies),Zr|=r.lanes,(a&r.childLanes)===0)return null;if(n!==null&&r.child!==n.child)throw Error(t(153));if(r.child!==null){for(n=r.child,a=Rr(n,n.pendingProps),r.child=a,a.return=r;n.sibling!==null;)n=n.sibling,a=a.sibling=Rr(n,n.pendingProps),a.return=r;a.sibling=null}return r.child}function Xv(n,r,a){switch(r.tag){case 3:Np(r),Ds();break;case 5:Zf(r);break;case 1:zn(r.type)&&za(r);break;case 4:Jc(r,r.stateNode.containerInfo);break;case 10:var d=r.type._context,p=r.memoizedProps.value;Ft(Ga,d._currentValue),d._currentValue=p;break;case 13:if(d=r.memoizedState,d!==null)return d.dehydrated!==null?(Ft(Wt,Wt.current&1),r.flags|=128,null):(a&r.child.childLanes)!==0?Up(n,r,a):(Ft(Wt,Wt.current&1),n=qi(n,r,a),n!==null?n.sibling:null);Ft(Wt,Wt.current&1);break;case 19:if(d=(a&r.childLanes)!==0,(n.flags&128)!==0){if(d)return Fp(n,r,a);r.flags|=128}if(p=r.memoizedState,p!==null&&(p.rendering=null,p.tail=null,p.lastEffect=null),Ft(Wt,Wt.current),d)break;return null;case 22:case 23:return r.lanes=0,Pp(n,r,a)}return qi(n,r,a)}var kp,Mu,Op,Bp;kp=function(n,r){for(var a=r.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===r)break;for(;a.sibling===null;){if(a.return===null||a.return===r)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},Mu=function(){},Op=function(n,r,a,d){var p=n.memoizedProps;if(p!==d){n=r.stateNode,$r(Li.current);var x=null;switch(a){case"input":p=j(n,p),d=j(n,d),x=[];break;case"select":p=ce({},p,{value:void 0}),d=ce({},d,{value:void 0}),x=[];break;case"textarea":p=C(n,p),d=C(n,d),x=[];break;default:typeof p.onClick!="function"&&typeof d.onClick=="function"&&(n.onclick=Na)}gt(a,d);var T;a=null;for(ne in p)if(!d.hasOwnProperty(ne)&&p.hasOwnProperty(ne)&&p[ne]!=null)if(ne==="style"){var U=p[ne];for(T in U)U.hasOwnProperty(T)&&(a||(a={}),a[T]="")}else ne!=="dangerouslySetInnerHTML"&&ne!=="children"&&ne!=="suppressContentEditableWarning"&&ne!=="suppressHydrationWarning"&&ne!=="autoFocus"&&(o.hasOwnProperty(ne)?x||(x=[]):(x=x||[]).push(ne,null));for(ne in d){var H=d[ne];if(U=p!=null?p[ne]:void 0,d.hasOwnProperty(ne)&&H!==U&&(H!=null||U!=null))if(ne==="style")if(U){for(T in U)!U.hasOwnProperty(T)||H&&H.hasOwnProperty(T)||(a||(a={}),a[T]="");for(T in H)H.hasOwnProperty(T)&&U[T]!==H[T]&&(a||(a={}),a[T]=H[T])}else a||(x||(x=[]),x.push(ne,a)),a=H;else ne==="dangerouslySetInnerHTML"?(H=H?H.__html:void 0,U=U?U.__html:void 0,H!=null&&U!==H&&(x=x||[]).push(ne,H)):ne==="children"?typeof H!="string"&&typeof H!="number"||(x=x||[]).push(ne,""+H):ne!=="suppressContentEditableWarning"&&ne!=="suppressHydrationWarning"&&(o.hasOwnProperty(ne)?(H!=null&&ne==="onScroll"&&Ot("scroll",n),x||U===H||(x=[])):(x=x||[]).push(ne,H))}a&&(x=x||[]).push("style",a);var ne=x;(r.updateQueue=ne)&&(r.flags|=4)}},Bp=function(n,r,a,d){a!==d&&(r.flags|=4)};function Xo(n,r){if(!Ht)switch(n.tailMode){case"hidden":r=n.tail;for(var a=null;r!==null;)r.alternate!==null&&(a=r),r=r.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var d=null;a!==null;)a.alternate!==null&&(d=a),a=a.sibling;d===null?r||n.tail===null?n.tail=null:n.tail.sibling=null:d.sibling=null}}function Sn(n){var r=n.alternate!==null&&n.alternate.child===n.child,a=0,d=0;if(r)for(var p=n.child;p!==null;)a|=p.lanes|p.childLanes,d|=p.subtreeFlags&14680064,d|=p.flags&14680064,p.return=n,p=p.sibling;else for(p=n.child;p!==null;)a|=p.lanes|p.childLanes,d|=p.subtreeFlags,d|=p.flags,p.return=n,p=p.sibling;return n.subtreeFlags|=d,n.childLanes=a,r}function jv(n,r,a){var d=r.pendingProps;switch(Vc(r),r.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Sn(r),null;case 1:return zn(r.type)&&Ua(),Sn(r),null;case 3:return d=r.stateNode,zs(),Bt(Un),Bt(yn),nu(),d.pendingContext&&(d.context=d.pendingContext,d.pendingContext=null),(n===null||n.child===null)&&(Ba(r)?r.flags|=4:n===null||n.memoizedState.isDehydrated&&(r.flags&256)===0||(r.flags|=1024,mi!==null&&(Du(mi),mi=null))),Mu(n,r),Sn(r),null;case 5:eu(r);var p=$r(Bo.current);if(a=r.type,n!==null&&r.stateNode!=null)Op(n,r,a,d,p),n.ref!==r.ref&&(r.flags|=512,r.flags|=2097152);else{if(!d){if(r.stateNode===null)throw Error(t(166));return Sn(r),null}if(n=$r(Li.current),Ba(r)){d=r.stateNode,a=r.type;var x=r.memoizedProps;switch(d[Pi]=r,d[Uo]=x,n=(r.mode&1)!==0,a){case"dialog":Ot("cancel",d),Ot("close",d);break;case"iframe":case"object":case"embed":Ot("load",d);break;case"video":case"audio":for(p=0;p<Do.length;p++)Ot(Do[p],d);break;case"source":Ot("error",d);break;case"img":case"image":case"link":Ot("error",d),Ot("load",d);break;case"details":Ot("toggle",d);break;case"input":pn(d,x),Ot("invalid",d);break;case"select":d._wrapperState={wasMultiple:!!x.multiple},Ot("invalid",d);break;case"textarea":J(d,x),Ot("invalid",d)}gt(a,x),p=null;for(var T in x)if(x.hasOwnProperty(T)){var U=x[T];T==="children"?typeof U=="string"?d.textContent!==U&&(x.suppressHydrationWarning!==!0&&Da(d.textContent,U,n),p=["children",U]):typeof U=="number"&&d.textContent!==""+U&&(x.suppressHydrationWarning!==!0&&Da(d.textContent,U,n),p=["children",""+U]):o.hasOwnProperty(T)&&U!=null&&T==="onScroll"&&Ot("scroll",d)}switch(a){case"input":yt(d),Ke(d,x,!0);break;case"textarea":yt(d),pe(d);break;case"select":case"option":break;default:typeof x.onClick=="function"&&(d.onclick=Na)}d=p,r.updateQueue=d,d!==null&&(r.flags|=4)}else{T=p.nodeType===9?p:p.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=ae(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=T.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof d.is=="string"?n=T.createElement(a,{is:d.is}):(n=T.createElement(a),a==="select"&&(T=n,d.multiple?T.multiple=!0:d.size&&(T.size=d.size))):n=T.createElementNS(n,a),n[Pi]=r,n[Uo]=d,kp(n,r,!1,!1),r.stateNode=n;e:{switch(T=st(a,d),a){case"dialog":Ot("cancel",n),Ot("close",n),p=d;break;case"iframe":case"object":case"embed":Ot("load",n),p=d;break;case"video":case"audio":for(p=0;p<Do.length;p++)Ot(Do[p],n);p=d;break;case"source":Ot("error",n),p=d;break;case"img":case"image":case"link":Ot("error",n),Ot("load",n),p=d;break;case"details":Ot("toggle",n),p=d;break;case"input":pn(n,d),p=j(n,d),Ot("invalid",n);break;case"option":p=d;break;case"select":n._wrapperState={wasMultiple:!!d.multiple},p=ce({},d,{value:void 0}),Ot("invalid",n);break;case"textarea":J(n,d),p=C(n,d),Ot("invalid",n);break;default:p=d}gt(a,p),U=p;for(x in U)if(U.hasOwnProperty(x)){var H=U[x];x==="style"?et(n,H):x==="dangerouslySetInnerHTML"?(H=H?H.__html:void 0,H!=null&&Re(n,H)):x==="children"?typeof H=="string"?(a!=="textarea"||H!=="")&&at(n,H):typeof H=="number"&&at(n,""+H):x!=="suppressContentEditableWarning"&&x!=="suppressHydrationWarning"&&x!=="autoFocus"&&(o.hasOwnProperty(x)?H!=null&&x==="onScroll"&&Ot("scroll",n):H!=null&&A(n,x,H,T))}switch(a){case"input":yt(n),Ke(n,d,!1);break;case"textarea":yt(n),pe(n);break;case"option":d.value!=null&&n.setAttribute("value",""+Ce(d.value));break;case"select":n.multiple=!!d.multiple,x=d.value,x!=null?I(n,!!d.multiple,x,!1):d.defaultValue!=null&&I(n,!!d.multiple,d.defaultValue,!0);break;default:typeof p.onClick=="function"&&(n.onclick=Na)}switch(a){case"button":case"input":case"select":case"textarea":d=!!d.autoFocus;break e;case"img":d=!0;break e;default:d=!1}}d&&(r.flags|=4)}r.ref!==null&&(r.flags|=512,r.flags|=2097152)}return Sn(r),null;case 6:if(n&&r.stateNode!=null)Bp(n,r,n.memoizedProps,d);else{if(typeof d!="string"&&r.stateNode===null)throw Error(t(166));if(a=$r(Bo.current),$r(Li.current),Ba(r)){if(d=r.stateNode,a=r.memoizedProps,d[Pi]=r,(x=d.nodeValue!==a)&&(n=jn,n!==null))switch(n.tag){case 3:Da(d.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Da(d.nodeValue,a,(n.mode&1)!==0)}x&&(r.flags|=4)}else d=(a.nodeType===9?a:a.ownerDocument).createTextNode(d),d[Pi]=r,r.stateNode=d}return Sn(r),null;case 13:if(Bt(Wt),d=r.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Ht&&Yn!==null&&(r.mode&1)!==0&&(r.flags&128)===0)Vf(),Ds(),r.flags|=98560,x=!1;else if(x=Ba(r),d!==null&&d.dehydrated!==null){if(n===null){if(!x)throw Error(t(318));if(x=r.memoizedState,x=x!==null?x.dehydrated:null,!x)throw Error(t(317));x[Pi]=r}else Ds(),(r.flags&128)===0&&(r.memoizedState=null),r.flags|=4;Sn(r),x=!1}else mi!==null&&(Du(mi),mi=null),x=!0;if(!x)return r.flags&65536?r:null}return(r.flags&128)!==0?(r.lanes=a,r):(d=d!==null,d!==(n!==null&&n.memoizedState!==null)&&d&&(r.child.flags|=8192,(r.mode&1)!==0&&(n===null||(Wt.current&1)!==0?rn===0&&(rn=3):Uu())),r.updateQueue!==null&&(r.flags|=4),Sn(r),null);case 4:return zs(),Mu(n,r),n===null&&No(r.stateNode.containerInfo),Sn(r),null;case 10:return $c(r.type._context),Sn(r),null;case 17:return zn(r.type)&&Ua(),Sn(r),null;case 19:if(Bt(Wt),x=r.memoizedState,x===null)return Sn(r),null;if(d=(r.flags&128)!==0,T=x.rendering,T===null)if(d)Xo(x,!1);else{if(rn!==0||n!==null&&(n.flags&128)!==0)for(n=r.child;n!==null;){if(T=ja(n),T!==null){for(r.flags|=128,Xo(x,!1),d=T.updateQueue,d!==null&&(r.updateQueue=d,r.flags|=4),r.subtreeFlags=0,d=a,a=r.child;a!==null;)x=a,n=d,x.flags&=14680066,T=x.alternate,T===null?(x.childLanes=0,x.lanes=n,x.child=null,x.subtreeFlags=0,x.memoizedProps=null,x.memoizedState=null,x.updateQueue=null,x.dependencies=null,x.stateNode=null):(x.childLanes=T.childLanes,x.lanes=T.lanes,x.child=T.child,x.subtreeFlags=0,x.deletions=null,x.memoizedProps=T.memoizedProps,x.memoizedState=T.memoizedState,x.updateQueue=T.updateQueue,x.type=T.type,n=T.dependencies,x.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return Ft(Wt,Wt.current&1|2),r.child}n=n.sibling}x.tail!==null&&Ee()>Bs&&(r.flags|=128,d=!0,Xo(x,!1),r.lanes=4194304)}else{if(!d)if(n=ja(T),n!==null){if(r.flags|=128,d=!0,a=n.updateQueue,a!==null&&(r.updateQueue=a,r.flags|=4),Xo(x,!0),x.tail===null&&x.tailMode==="hidden"&&!T.alternate&&!Ht)return Sn(r),null}else 2*Ee()-x.renderingStartTime>Bs&&a!==1073741824&&(r.flags|=128,d=!0,Xo(x,!1),r.lanes=4194304);x.isBackwards?(T.sibling=r.child,r.child=T):(a=x.last,a!==null?a.sibling=T:r.child=T,x.last=T)}return x.tail!==null?(r=x.tail,x.rendering=r,x.tail=r.sibling,x.renderingStartTime=Ee(),r.sibling=null,a=Wt.current,Ft(Wt,d?a&1|2:a&1),r):(Sn(r),null);case 22:case 23:return Iu(),d=r.memoizedState!==null,n!==null&&n.memoizedState!==null!==d&&(r.flags|=8192),d&&(r.mode&1)!==0?(qn&1073741824)!==0&&(Sn(r),r.subtreeFlags&6&&(r.flags|=8192)):Sn(r),null;case 24:return null;case 25:return null}throw Error(t(156,r.tag))}function Yv(n,r){switch(Vc(r),r.tag){case 1:return zn(r.type)&&Ua(),n=r.flags,n&65536?(r.flags=n&-65537|128,r):null;case 3:return zs(),Bt(Un),Bt(yn),nu(),n=r.flags,(n&65536)!==0&&(n&128)===0?(r.flags=n&-65537|128,r):null;case 5:return eu(r),null;case 13:if(Bt(Wt),n=r.memoizedState,n!==null&&n.dehydrated!==null){if(r.alternate===null)throw Error(t(340));Ds()}return n=r.flags,n&65536?(r.flags=n&-65537|128,r):null;case 19:return Bt(Wt),null;case 4:return zs(),null;case 10:return $c(r.type._context),null;case 22:case 23:return Iu(),null;case 24:return null;default:return null}}var tl=!1,En=!1,qv=typeof WeakSet=="function"?WeakSet:Set,ke=null;function ks(n,r){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(d){$t(n,r,d)}else a.current=null}function Su(n,r,a){try{a()}catch(d){$t(n,r,d)}}var Hp=!1;function $v(n,r){if(Ic=Ma,n=_f(),Ac(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var d=a.getSelection&&a.getSelection();if(d&&d.rangeCount!==0){a=d.anchorNode;var p=d.anchorOffset,x=d.focusNode;d=d.focusOffset;try{a.nodeType,x.nodeType}catch{a=null;break e}var T=0,U=-1,H=-1,ne=0,_e=0,ye=n,ve=null;t:for(;;){for(var Ue;ye!==a||p!==0&&ye.nodeType!==3||(U=T+p),ye!==x||d!==0&&ye.nodeType!==3||(H=T+d),ye.nodeType===3&&(T+=ye.nodeValue.length),(Ue=ye.firstChild)!==null;)ve=ye,ye=Ue;for(;;){if(ye===n)break t;if(ve===a&&++ne===p&&(U=T),ve===x&&++_e===d&&(H=T),(Ue=ye.nextSibling)!==null)break;ye=ve,ve=ye.parentNode}ye=Ue}a=U===-1||H===-1?null:{start:U,end:H}}else a=null}a=a||{start:0,end:0}}else a=null;for(Uc={focusedElem:n,selectionRange:a},Ma=!1,ke=r;ke!==null;)if(r=ke,n=r.child,(r.subtreeFlags&1028)!==0&&n!==null)n.return=r,ke=n;else for(;ke!==null;){r=ke;try{var He=r.alternate;if((r.flags&1024)!==0)switch(r.tag){case 0:case 11:case 15:break;case 1:if(He!==null){var Ve=He.memoizedProps,Kt=He.memoizedState,$=r.stateNode,V=$.getSnapshotBeforeUpdate(r.elementType===r.type?Ve:gi(r.type,Ve),Kt);$.__reactInternalSnapshotBeforeUpdate=V}break;case 3:var Q=r.stateNode.containerInfo;Q.nodeType===1?Q.textContent="":Q.nodeType===9&&Q.documentElement&&Q.removeChild(Q.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(we){$t(r,r.return,we)}if(n=r.sibling,n!==null){n.return=r.return,ke=n;break}ke=r.return}return He=Hp,Hp=!1,He}function jo(n,r,a){var d=r.updateQueue;if(d=d!==null?d.lastEffect:null,d!==null){var p=d=d.next;do{if((p.tag&n)===n){var x=p.destroy;p.destroy=void 0,x!==void 0&&Su(r,a,x)}p=p.next}while(p!==d)}}function nl(n,r){if(r=r.updateQueue,r=r!==null?r.lastEffect:null,r!==null){var a=r=r.next;do{if((a.tag&n)===n){var d=a.create;a.destroy=d()}a=a.next}while(a!==r)}}function Eu(n){var r=n.ref;if(r!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof r=="function"?r(n):r.current=n}}function Gp(n){var r=n.alternate;r!==null&&(n.alternate=null,Gp(r)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(r=n.stateNode,r!==null&&(delete r[Pi],delete r[Uo],delete r[Oc],delete r[Lv],delete r[Dv])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Vp(n){return n.tag===5||n.tag===3||n.tag===4}function Wp(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Vp(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function wu(n,r,a){var d=n.tag;if(d===5||d===6)n=n.stateNode,r?a.nodeType===8?a.parentNode.insertBefore(n,r):a.insertBefore(n,r):(a.nodeType===8?(r=a.parentNode,r.insertBefore(n,a)):(r=a,r.appendChild(n)),a=a._reactRootContainer,a!=null||r.onclick!==null||(r.onclick=Na));else if(d!==4&&(n=n.child,n!==null))for(wu(n,r,a),n=n.sibling;n!==null;)wu(n,r,a),n=n.sibling}function Tu(n,r,a){var d=n.tag;if(d===5||d===6)n=n.stateNode,r?a.insertBefore(n,r):a.appendChild(n);else if(d!==4&&(n=n.child,n!==null))for(Tu(n,r,a),n=n.sibling;n!==null;)Tu(n,r,a),n=n.sibling}var mn=null,vi=!1;function wr(n,r,a){for(a=a.child;a!==null;)Xp(n,r,a),a=a.sibling}function Xp(n,r,a){if(xt&&typeof xt.onCommitFiberUnmount=="function")try{xt.onCommitFiberUnmount(Rt,a)}catch{}switch(a.tag){case 5:En||ks(a,r);case 6:var d=mn,p=vi;mn=null,wr(n,r,a),mn=d,vi=p,mn!==null&&(vi?(n=mn,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):mn.removeChild(a.stateNode));break;case 18:mn!==null&&(vi?(n=mn,a=a.stateNode,n.nodeType===8?kc(n.parentNode,a):n.nodeType===1&&kc(n,a),wo(n)):kc(mn,a.stateNode));break;case 4:d=mn,p=vi,mn=a.stateNode.containerInfo,vi=!0,wr(n,r,a),mn=d,vi=p;break;case 0:case 11:case 14:case 15:if(!En&&(d=a.updateQueue,d!==null&&(d=d.lastEffect,d!==null))){p=d=d.next;do{var x=p,T=x.destroy;x=x.tag,T!==void 0&&((x&2)!==0||(x&4)!==0)&&Su(a,r,T),p=p.next}while(p!==d)}wr(n,r,a);break;case 1:if(!En&&(ks(a,r),d=a.stateNode,typeof d.componentWillUnmount=="function"))try{d.props=a.memoizedProps,d.state=a.memoizedState,d.componentWillUnmount()}catch(U){$t(a,r,U)}wr(n,r,a);break;case 21:wr(n,r,a);break;case 22:a.mode&1?(En=(d=En)||a.memoizedState!==null,wr(n,r,a),En=d):wr(n,r,a);break;default:wr(n,r,a)}}function jp(n){var r=n.updateQueue;if(r!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new qv),r.forEach(function(d){var p=rx.bind(null,n,d);a.has(d)||(a.add(d),d.then(p,p))})}}function xi(n,r){var a=r.deletions;if(a!==null)for(var d=0;d<a.length;d++){var p=a[d];try{var x=n,T=r,U=T;e:for(;U!==null;){switch(U.tag){case 5:mn=U.stateNode,vi=!1;break e;case 3:mn=U.stateNode.containerInfo,vi=!0;break e;case 4:mn=U.stateNode.containerInfo,vi=!0;break e}U=U.return}if(mn===null)throw Error(t(160));Xp(x,T,p),mn=null,vi=!1;var H=p.alternate;H!==null&&(H.return=null),p.return=null}catch(ne){$t(p,r,ne)}}if(r.subtreeFlags&12854)for(r=r.child;r!==null;)Yp(r,n),r=r.sibling}function Yp(n,r){var a=n.alternate,d=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(xi(r,n),Ni(n),d&4){try{jo(3,n,n.return),nl(3,n)}catch(Ve){$t(n,n.return,Ve)}try{jo(5,n,n.return)}catch(Ve){$t(n,n.return,Ve)}}break;case 1:xi(r,n),Ni(n),d&512&&a!==null&&ks(a,a.return);break;case 5:if(xi(r,n),Ni(n),d&512&&a!==null&&ks(a,a.return),n.flags&32){var p=n.stateNode;try{at(p,"")}catch(Ve){$t(n,n.return,Ve)}}if(d&4&&(p=n.stateNode,p!=null)){var x=n.memoizedProps,T=a!==null?a.memoizedProps:x,U=n.type,H=n.updateQueue;if(n.updateQueue=null,H!==null)try{U==="input"&&x.type==="radio"&&x.name!=null&&ct(p,x),st(U,T);var ne=st(U,x);for(T=0;T<H.length;T+=2){var _e=H[T],ye=H[T+1];_e==="style"?et(p,ye):_e==="dangerouslySetInnerHTML"?Re(p,ye):_e==="children"?at(p,ye):A(p,_e,ye,ne)}switch(U){case"input":ut(p,x);break;case"textarea":me(p,x);break;case"select":var ve=p._wrapperState.wasMultiple;p._wrapperState.wasMultiple=!!x.multiple;var Ue=x.value;Ue!=null?I(p,!!x.multiple,Ue,!1):ve!==!!x.multiple&&(x.defaultValue!=null?I(p,!!x.multiple,x.defaultValue,!0):I(p,!!x.multiple,x.multiple?[]:"",!1))}p[Uo]=x}catch(Ve){$t(n,n.return,Ve)}}break;case 6:if(xi(r,n),Ni(n),d&4){if(n.stateNode===null)throw Error(t(162));p=n.stateNode,x=n.memoizedProps;try{p.nodeValue=x}catch(Ve){$t(n,n.return,Ve)}}break;case 3:if(xi(r,n),Ni(n),d&4&&a!==null&&a.memoizedState.isDehydrated)try{wo(r.containerInfo)}catch(Ve){$t(n,n.return,Ve)}break;case 4:xi(r,n),Ni(n);break;case 13:xi(r,n),Ni(n),p=n.child,p.flags&8192&&(x=p.memoizedState!==null,p.stateNode.isHidden=x,!x||p.alternate!==null&&p.alternate.memoizedState!==null||(Cu=Ee())),d&4&&jp(n);break;case 22:if(_e=a!==null&&a.memoizedState!==null,n.mode&1?(En=(ne=En)||_e,xi(r,n),En=ne):xi(r,n),Ni(n),d&8192){if(ne=n.memoizedState!==null,(n.stateNode.isHidden=ne)&&!_e&&(n.mode&1)!==0)for(ke=n,_e=n.child;_e!==null;){for(ye=ke=_e;ke!==null;){switch(ve=ke,Ue=ve.child,ve.tag){case 0:case 11:case 14:case 15:jo(4,ve,ve.return);break;case 1:ks(ve,ve.return);var He=ve.stateNode;if(typeof He.componentWillUnmount=="function"){d=ve,a=ve.return;try{r=d,He.props=r.memoizedProps,He.state=r.memoizedState,He.componentWillUnmount()}catch(Ve){$t(d,a,Ve)}}break;case 5:ks(ve,ve.return);break;case 22:if(ve.memoizedState!==null){Kp(ye);continue}}Ue!==null?(Ue.return=ve,ke=Ue):Kp(ye)}_e=_e.sibling}e:for(_e=null,ye=n;;){if(ye.tag===5){if(_e===null){_e=ye;try{p=ye.stateNode,ne?(x=p.style,typeof x.setProperty=="function"?x.setProperty("display","none","important"):x.display="none"):(U=ye.stateNode,H=ye.memoizedProps.style,T=H!=null&&H.hasOwnProperty("display")?H.display:null,U.style.display=Je("display",T))}catch(Ve){$t(n,n.return,Ve)}}}else if(ye.tag===6){if(_e===null)try{ye.stateNode.nodeValue=ne?"":ye.memoizedProps}catch(Ve){$t(n,n.return,Ve)}}else if((ye.tag!==22&&ye.tag!==23||ye.memoizedState===null||ye===n)&&ye.child!==null){ye.child.return=ye,ye=ye.child;continue}if(ye===n)break e;for(;ye.sibling===null;){if(ye.return===null||ye.return===n)break e;_e===ye&&(_e=null),ye=ye.return}_e===ye&&(_e=null),ye.sibling.return=ye.return,ye=ye.sibling}}break;case 19:xi(r,n),Ni(n),d&4&&jp(n);break;case 21:break;default:xi(r,n),Ni(n)}}function Ni(n){var r=n.flags;if(r&2){try{e:{for(var a=n.return;a!==null;){if(Vp(a)){var d=a;break e}a=a.return}throw Error(t(160))}switch(d.tag){case 5:var p=d.stateNode;d.flags&32&&(at(p,""),d.flags&=-33);var x=Wp(n);Tu(n,x,p);break;case 3:case 4:var T=d.stateNode.containerInfo,U=Wp(n);wu(n,U,T);break;default:throw Error(t(161))}}catch(H){$t(n,n.return,H)}n.flags&=-3}r&4096&&(n.flags&=-4097)}function Kv(n,r,a){ke=n,qp(n)}function qp(n,r,a){for(var d=(n.mode&1)!==0;ke!==null;){var p=ke,x=p.child;if(p.tag===22&&d){var T=p.memoizedState!==null||tl;if(!T){var U=p.alternate,H=U!==null&&U.memoizedState!==null||En;U=tl;var ne=En;if(tl=T,(En=H)&&!ne)for(ke=p;ke!==null;)T=ke,H=T.child,T.tag===22&&T.memoizedState!==null?Zp(p):H!==null?(H.return=T,ke=H):Zp(p);for(;x!==null;)ke=x,qp(x),x=x.sibling;ke=p,tl=U,En=ne}$p(n)}else(p.subtreeFlags&8772)!==0&&x!==null?(x.return=p,ke=x):$p(n)}}function $p(n){for(;ke!==null;){var r=ke;if((r.flags&8772)!==0){var a=r.alternate;try{if((r.flags&8772)!==0)switch(r.tag){case 0:case 11:case 15:En||nl(5,r);break;case 1:var d=r.stateNode;if(r.flags&4&&!En)if(a===null)d.componentDidMount();else{var p=r.elementType===r.type?a.memoizedProps:gi(r.type,a.memoizedProps);d.componentDidUpdate(p,a.memoizedState,d.__reactInternalSnapshotBeforeUpdate)}var x=r.updateQueue;x!==null&&Kf(r,x,d);break;case 3:var T=r.updateQueue;if(T!==null){if(a=null,r.child!==null)switch(r.child.tag){case 5:a=r.child.stateNode;break;case 1:a=r.child.stateNode}Kf(r,T,a)}break;case 5:var U=r.stateNode;if(a===null&&r.flags&4){a=U;var H=r.memoizedProps;switch(r.type){case"button":case"input":case"select":case"textarea":H.autoFocus&&a.focus();break;case"img":H.src&&(a.src=H.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(r.memoizedState===null){var ne=r.alternate;if(ne!==null){var _e=ne.memoizedState;if(_e!==null){var ye=_e.dehydrated;ye!==null&&wo(ye)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}En||r.flags&512&&Eu(r)}catch(ve){$t(r,r.return,ve)}}if(r===n){ke=null;break}if(a=r.sibling,a!==null){a.return=r.return,ke=a;break}ke=r.return}}function Kp(n){for(;ke!==null;){var r=ke;if(r===n){ke=null;break}var a=r.sibling;if(a!==null){a.return=r.return,ke=a;break}ke=r.return}}function Zp(n){for(;ke!==null;){var r=ke;try{switch(r.tag){case 0:case 11:case 15:var a=r.return;try{nl(4,r)}catch(H){$t(r,a,H)}break;case 1:var d=r.stateNode;if(typeof d.componentDidMount=="function"){var p=r.return;try{d.componentDidMount()}catch(H){$t(r,p,H)}}var x=r.return;try{Eu(r)}catch(H){$t(r,x,H)}break;case 5:var T=r.return;try{Eu(r)}catch(H){$t(r,T,H)}}}catch(H){$t(r,r.return,H)}if(r===n){ke=null;break}var U=r.sibling;if(U!==null){U.return=r.return,ke=U;break}ke=r.return}}var Zv=Math.ceil,il=S.ReactCurrentDispatcher,Au=S.ReactCurrentOwner,si=S.ReactCurrentBatchConfig,Tt=0,ln=null,Zt=null,gn=0,qn=0,Os=_r(0),rn=0,Yo=null,Zr=0,rl=0,bu=0,qo=null,kn=null,Cu=0,Bs=1/0,$i=null,sl=!1,Ru=null,Tr=null,ol=!1,Ar=null,al=0,$o=0,Pu=null,ll=-1,cl=0;function Rn(){return(Tt&6)!==0?Ee():ll!==-1?ll:ll=Ee()}function br(n){return(n.mode&1)===0?1:(Tt&2)!==0&&gn!==0?gn&-gn:Iv.transition!==null?(cl===0&&(cl=bn()),cl):(n=Dt,n!==0||(n=window.event,n=n===void 0?16:Qh(n.type)),n)}function _i(n,r,a,d){if(50<$o)throw $o=0,Pu=null,Error(t(185));In(n,a,d),((Tt&2)===0||n!==ln)&&(n===ln&&((Tt&2)===0&&(rl|=a),rn===4&&Cr(n,gn)),On(n,d),a===1&&Tt===0&&(r.mode&1)===0&&(Bs=Ee()+500,Fa&&Mr()))}function On(n,r){var a=n.callbackNode;Jn(n,r);var d=Ri(n,n===ln?gn:0);if(d===0)a!==null&&re(a),n.callbackNode=null,n.callbackPriority=0;else if(r=d&-d,n.callbackPriority!==r){if(a!=null&&re(a),r===1)n.tag===0?Nv(Jp.bind(null,n)):kf(Jp.bind(null,n)),Rv(function(){(Tt&6)===0&&Mr()}),a=null;else{switch(Wh(d)){case 1:a=Ge;break;case 4:a=tt;break;case 16:a=it;break;case 536870912:a=Mt;break;default:a=it}a=am(a,Qp.bind(null,n))}n.callbackPriority=r,n.callbackNode=a}}function Qp(n,r){if(ll=-1,cl=0,(Tt&6)!==0)throw Error(t(327));var a=n.callbackNode;if(Hs()&&n.callbackNode!==a)return null;var d=Ri(n,n===ln?gn:0);if(d===0)return null;if((d&30)!==0||(d&n.expiredLanes)!==0||r)r=ul(n,d);else{r=d;var p=Tt;Tt|=2;var x=tm();(ln!==n||gn!==r)&&($i=null,Bs=Ee()+500,Jr(n,r));do try{ex();break}catch(U){em(n,U)}while(!0);qc(),il.current=x,Tt=p,Zt!==null?r=0:(ln=null,gn=0,r=rn)}if(r!==0){if(r===2&&(p=Hi(n),p!==0&&(d=p,r=Lu(n,p))),r===1)throw a=Yo,Jr(n,0),Cr(n,d),On(n,Ee()),a;if(r===6)Cr(n,d);else{if(p=n.current.alternate,(d&30)===0&&!Qv(p)&&(r=ul(n,d),r===2&&(x=Hi(n),x!==0&&(d=x,r=Lu(n,x))),r===1))throw a=Yo,Jr(n,0),Cr(n,d),On(n,Ee()),a;switch(n.finishedWork=p,n.finishedLanes=d,r){case 0:case 1:throw Error(t(345));case 2:es(n,kn,$i);break;case 3:if(Cr(n,d),(d&130023424)===d&&(r=Cu+500-Ee(),10<r)){if(Ri(n,0)!==0)break;if(p=n.suspendedLanes,(p&d)!==d){Rn(),n.pingedLanes|=n.suspendedLanes&p;break}n.timeoutHandle=Fc(es.bind(null,n,kn,$i),r);break}es(n,kn,$i);break;case 4:if(Cr(n,d),(d&4194240)===d)break;for(r=n.eventTimes,p=-1;0<d;){var T=31-lt(d);x=1<<T,T=r[T],T>p&&(p=T),d&=~x}if(d=p,d=Ee()-d,d=(120>d?120:480>d?480:1080>d?1080:1920>d?1920:3e3>d?3e3:4320>d?4320:1960*Zv(d/1960))-d,10<d){n.timeoutHandle=Fc(es.bind(null,n,kn,$i),d);break}es(n,kn,$i);break;case 5:es(n,kn,$i);break;default:throw Error(t(329))}}}return On(n,Ee()),n.callbackNode===a?Qp.bind(null,n):null}function Lu(n,r){var a=qo;return n.current.memoizedState.isDehydrated&&(Jr(n,r).flags|=256),n=ul(n,r),n!==2&&(r=kn,kn=a,r!==null&&Du(r)),n}function Du(n){kn===null?kn=n:kn.push.apply(kn,n)}function Qv(n){for(var r=n;;){if(r.flags&16384){var a=r.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var d=0;d<a.length;d++){var p=a[d],x=p.getSnapshot;p=p.value;try{if(!pi(x(),p))return!1}catch{return!1}}}if(a=r.child,r.subtreeFlags&16384&&a!==null)a.return=r,r=a;else{if(r===n)break;for(;r.sibling===null;){if(r.return===null||r.return===n)return!0;r=r.return}r.sibling.return=r.return,r=r.sibling}}return!0}function Cr(n,r){for(r&=~bu,r&=~rl,n.suspendedLanes|=r,n.pingedLanes&=~r,n=n.expirationTimes;0<r;){var a=31-lt(r),d=1<<a;n[a]=-1,r&=~d}}function Jp(n){if((Tt&6)!==0)throw Error(t(327));Hs();var r=Ri(n,0);if((r&1)===0)return On(n,Ee()),null;var a=ul(n,r);if(n.tag!==0&&a===2){var d=Hi(n);d!==0&&(r=d,a=Lu(n,d))}if(a===1)throw a=Yo,Jr(n,0),Cr(n,r),On(n,Ee()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=r,es(n,kn,$i),On(n,Ee()),null}function Nu(n,r){var a=Tt;Tt|=1;try{return n(r)}finally{Tt=a,Tt===0&&(Bs=Ee()+500,Fa&&Mr())}}function Qr(n){Ar!==null&&Ar.tag===0&&(Tt&6)===0&&Hs();var r=Tt;Tt|=1;var a=si.transition,d=Dt;try{if(si.transition=null,Dt=1,n)return n()}finally{Dt=d,si.transition=a,Tt=r,(Tt&6)===0&&Mr()}}function Iu(){qn=Os.current,Bt(Os)}function Jr(n,r){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,Cv(a)),Zt!==null)for(a=Zt.return;a!==null;){var d=a;switch(Vc(d),d.tag){case 1:d=d.type.childContextTypes,d!=null&&Ua();break;case 3:zs(),Bt(Un),Bt(yn),nu();break;case 5:eu(d);break;case 4:zs();break;case 13:Bt(Wt);break;case 19:Bt(Wt);break;case 10:$c(d.type._context);break;case 22:case 23:Iu()}a=a.return}if(ln=n,Zt=n=Rr(n.current,null),gn=qn=r,rn=0,Yo=null,bu=rl=Zr=0,kn=qo=null,qr!==null){for(r=0;r<qr.length;r++)if(a=qr[r],d=a.interleaved,d!==null){a.interleaved=null;var p=d.next,x=a.pending;if(x!==null){var T=x.next;x.next=p,d.next=T}a.pending=d}qr=null}return n}function em(n,r){do{var a=Zt;try{if(qc(),Ya.current=Za,qa){for(var d=Xt.memoizedState;d!==null;){var p=d.queue;p!==null&&(p.pending=null),d=d.next}qa=!1}if(Kr=0,an=nn=Xt=null,Ho=!1,Go=0,Au.current=null,a===null||a.return===null){rn=1,Yo=r,Zt=null;break}e:{var x=n,T=a.return,U=a,H=r;if(r=gn,U.flags|=32768,H!==null&&typeof H=="object"&&typeof H.then=="function"){var ne=H,_e=U,ye=_e.tag;if((_e.mode&1)===0&&(ye===0||ye===11||ye===15)){var ve=_e.alternate;ve?(_e.updateQueue=ve.updateQueue,_e.memoizedState=ve.memoizedState,_e.lanes=ve.lanes):(_e.updateQueue=null,_e.memoizedState=null)}var Ue=Tp(T);if(Ue!==null){Ue.flags&=-257,Ap(Ue,T,U,x,r),Ue.mode&1&&wp(x,ne,r),r=Ue,H=ne;var He=r.updateQueue;if(He===null){var Ve=new Set;Ve.add(H),r.updateQueue=Ve}else He.add(H);break e}else{if((r&1)===0){wp(x,ne,r),Uu();break e}H=Error(t(426))}}else if(Ht&&U.mode&1){var Kt=Tp(T);if(Kt!==null){(Kt.flags&65536)===0&&(Kt.flags|=256),Ap(Kt,T,U,x,r),jc(Fs(H,U));break e}}x=H=Fs(H,U),rn!==4&&(rn=2),qo===null?qo=[x]:qo.push(x),x=T;do{switch(x.tag){case 3:x.flags|=65536,r&=-r,x.lanes|=r;var $=Sp(x,H,r);$f(x,$);break e;case 1:U=H;var V=x.type,Q=x.stateNode;if((x.flags&128)===0&&(typeof V.getDerivedStateFromError=="function"||Q!==null&&typeof Q.componentDidCatch=="function"&&(Tr===null||!Tr.has(Q)))){x.flags|=65536,r&=-r,x.lanes|=r;var we=Ep(x,U,r);$f(x,we);break e}}x=x.return}while(x!==null)}im(a)}catch(je){r=je,Zt===a&&a!==null&&(Zt=a=a.return);continue}break}while(!0)}function tm(){var n=il.current;return il.current=Za,n===null?Za:n}function Uu(){(rn===0||rn===3||rn===2)&&(rn=4),ln===null||(Zr&268435455)===0&&(rl&268435455)===0||Cr(ln,gn)}function ul(n,r){var a=Tt;Tt|=2;var d=tm();(ln!==n||gn!==r)&&($i=null,Jr(n,r));do try{Jv();break}catch(p){em(n,p)}while(!0);if(qc(),Tt=a,il.current=d,Zt!==null)throw Error(t(261));return ln=null,gn=0,rn}function Jv(){for(;Zt!==null;)nm(Zt)}function ex(){for(;Zt!==null&&!q();)nm(Zt)}function nm(n){var r=om(n.alternate,n,qn);n.memoizedProps=n.pendingProps,r===null?im(n):Zt=r,Au.current=null}function im(n){var r=n;do{var a=r.alternate;if(n=r.return,(r.flags&32768)===0){if(a=jv(a,r,qn),a!==null){Zt=a;return}}else{if(a=Yv(a,r),a!==null){a.flags&=32767,Zt=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{rn=6,Zt=null;return}}if(r=r.sibling,r!==null){Zt=r;return}Zt=r=n}while(r!==null);rn===0&&(rn=5)}function es(n,r,a){var d=Dt,p=si.transition;try{si.transition=null,Dt=1,tx(n,r,a,d)}finally{si.transition=p,Dt=d}return null}function tx(n,r,a,d){do Hs();while(Ar!==null);if((Tt&6)!==0)throw Error(t(327));a=n.finishedWork;var p=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var x=a.lanes|a.childLanes;if(xa(n,x),n===ln&&(Zt=ln=null,gn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||ol||(ol=!0,am(it,function(){return Hs(),null})),x=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||x){x=si.transition,si.transition=null;var T=Dt;Dt=1;var U=Tt;Tt|=4,Au.current=null,$v(n,a),Yp(a,n),Mv(Uc),Ma=!!Ic,Uc=Ic=null,n.current=a,Kv(a),be(),Tt=U,Dt=T,si.transition=x}else n.current=a;if(ol&&(ol=!1,Ar=n,al=p),x=n.pendingLanes,x===0&&(Tr=null),xn(a.stateNode),On(n,Ee()),r!==null)for(d=n.onRecoverableError,a=0;a<r.length;a++)p=r[a],d(p.value,{componentStack:p.stack,digest:p.digest});if(sl)throw sl=!1,n=Ru,Ru=null,n;return(al&1)!==0&&n.tag!==0&&Hs(),x=n.pendingLanes,(x&1)!==0?n===Pu?$o++:($o=0,Pu=n):$o=0,Mr(),null}function Hs(){if(Ar!==null){var n=Wh(al),r=si.transition,a=Dt;try{if(si.transition=null,Dt=16>n?16:n,Ar===null)var d=!1;else{if(n=Ar,Ar=null,al=0,(Tt&6)!==0)throw Error(t(331));var p=Tt;for(Tt|=4,ke=n.current;ke!==null;){var x=ke,T=x.child;if((ke.flags&16)!==0){var U=x.deletions;if(U!==null){for(var H=0;H<U.length;H++){var ne=U[H];for(ke=ne;ke!==null;){var _e=ke;switch(_e.tag){case 0:case 11:case 15:jo(8,_e,x)}var ye=_e.child;if(ye!==null)ye.return=_e,ke=ye;else for(;ke!==null;){_e=ke;var ve=_e.sibling,Ue=_e.return;if(Gp(_e),_e===ne){ke=null;break}if(ve!==null){ve.return=Ue,ke=ve;break}ke=Ue}}}var He=x.alternate;if(He!==null){var Ve=He.child;if(Ve!==null){He.child=null;do{var Kt=Ve.sibling;Ve.sibling=null,Ve=Kt}while(Ve!==null)}}ke=x}}if((x.subtreeFlags&2064)!==0&&T!==null)T.return=x,ke=T;else e:for(;ke!==null;){if(x=ke,(x.flags&2048)!==0)switch(x.tag){case 0:case 11:case 15:jo(9,x,x.return)}var $=x.sibling;if($!==null){$.return=x.return,ke=$;break e}ke=x.return}}var V=n.current;for(ke=V;ke!==null;){T=ke;var Q=T.child;if((T.subtreeFlags&2064)!==0&&Q!==null)Q.return=T,ke=Q;else e:for(T=V;ke!==null;){if(U=ke,(U.flags&2048)!==0)try{switch(U.tag){case 0:case 11:case 15:nl(9,U)}}catch(je){$t(U,U.return,je)}if(U===T){ke=null;break e}var we=U.sibling;if(we!==null){we.return=U.return,ke=we;break e}ke=U.return}}if(Tt=p,Mr(),xt&&typeof xt.onPostCommitFiberRoot=="function")try{xt.onPostCommitFiberRoot(Rt,n)}catch{}d=!0}return d}finally{Dt=a,si.transition=r}}return!1}function rm(n,r,a){r=Fs(a,r),r=Sp(n,r,1),n=Er(n,r,1),r=Rn(),n!==null&&(In(n,1,r),On(n,r))}function $t(n,r,a){if(n.tag===3)rm(n,n,a);else for(;r!==null;){if(r.tag===3){rm(r,n,a);break}else if(r.tag===1){var d=r.stateNode;if(typeof r.type.getDerivedStateFromError=="function"||typeof d.componentDidCatch=="function"&&(Tr===null||!Tr.has(d))){n=Fs(a,n),n=Ep(r,n,1),r=Er(r,n,1),n=Rn(),r!==null&&(In(r,1,n),On(r,n));break}}r=r.return}}function nx(n,r,a){var d=n.pingCache;d!==null&&d.delete(r),r=Rn(),n.pingedLanes|=n.suspendedLanes&a,ln===n&&(gn&a)===a&&(rn===4||rn===3&&(gn&130023424)===gn&&500>Ee()-Cu?Jr(n,0):bu|=a),On(n,r)}function sm(n,r){r===0&&((n.mode&1)===0?r=1:(r=fi,fi<<=1,(fi&130023424)===0&&(fi=4194304)));var a=Rn();n=ji(n,r),n!==null&&(In(n,r,a),On(n,a))}function ix(n){var r=n.memoizedState,a=0;r!==null&&(a=r.retryLane),sm(n,a)}function rx(n,r){var a=0;switch(n.tag){case 13:var d=n.stateNode,p=n.memoizedState;p!==null&&(a=p.retryLane);break;case 19:d=n.stateNode;break;default:throw Error(t(314))}d!==null&&d.delete(r),sm(n,a)}var om;om=function(n,r,a){if(n!==null)if(n.memoizedProps!==r.pendingProps||Un.current)Fn=!0;else{if((n.lanes&a)===0&&(r.flags&128)===0)return Fn=!1,Xv(n,r,a);Fn=(n.flags&131072)!==0}else Fn=!1,Ht&&(r.flags&1048576)!==0&&Of(r,Oa,r.index);switch(r.lanes=0,r.tag){case 2:var d=r.type;el(n,r),n=r.pendingProps;var p=Rs(r,yn.current);Us(r,a),p=su(null,r,d,n,p,a);var x=ou();return r.flags|=1,typeof p=="object"&&p!==null&&typeof p.render=="function"&&p.$$typeof===void 0?(r.tag=1,r.memoizedState=null,r.updateQueue=null,zn(d)?(x=!0,za(r)):x=!1,r.memoizedState=p.state!==null&&p.state!==void 0?p.state:null,Qc(r),p.updater=Qa,r.stateNode=p,p._reactInternals=r,hu(r,d,n,a),r=gu(null,r,d,!0,x,a)):(r.tag=0,Ht&&x&&Gc(r),Cn(null,r,p,a),r=r.child),r;case 16:d=r.elementType;e:{switch(el(n,r),n=r.pendingProps,p=d._init,d=p(d._payload),r.type=d,p=r.tag=ox(d),n=gi(d,n),p){case 0:r=mu(null,r,d,n,a);break e;case 1:r=Dp(null,r,d,n,a);break e;case 11:r=bp(null,r,d,n,a);break e;case 14:r=Cp(null,r,d,gi(d.type,n),a);break e}throw Error(t(306,d,""))}return r;case 0:return d=r.type,p=r.pendingProps,p=r.elementType===d?p:gi(d,p),mu(n,r,d,p,a);case 1:return d=r.type,p=r.pendingProps,p=r.elementType===d?p:gi(d,p),Dp(n,r,d,p,a);case 3:e:{if(Np(r),n===null)throw Error(t(387));d=r.pendingProps,x=r.memoizedState,p=x.element,qf(n,r),Xa(r,d,null,a);var T=r.memoizedState;if(d=T.element,x.isDehydrated)if(x={element:d,isDehydrated:!1,cache:T.cache,pendingSuspenseBoundaries:T.pendingSuspenseBoundaries,transitions:T.transitions},r.updateQueue.baseState=x,r.memoizedState=x,r.flags&256){p=Fs(Error(t(423)),r),r=Ip(n,r,d,a,p);break e}else if(d!==p){p=Fs(Error(t(424)),r),r=Ip(n,r,d,a,p);break e}else for(Yn=xr(r.stateNode.containerInfo.firstChild),jn=r,Ht=!0,mi=null,a=jf(r,null,d,a),r.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Ds(),d===p){r=qi(n,r,a);break e}Cn(n,r,d,a)}r=r.child}return r;case 5:return Zf(r),n===null&&Xc(r),d=r.type,p=r.pendingProps,x=n!==null?n.memoizedProps:null,T=p.children,zc(d,p)?T=null:x!==null&&zc(d,x)&&(r.flags|=32),Lp(n,r),Cn(n,r,T,a),r.child;case 6:return n===null&&Xc(r),null;case 13:return Up(n,r,a);case 4:return Jc(r,r.stateNode.containerInfo),d=r.pendingProps,n===null?r.child=Ns(r,null,d,a):Cn(n,r,d,a),r.child;case 11:return d=r.type,p=r.pendingProps,p=r.elementType===d?p:gi(d,p),bp(n,r,d,p,a);case 7:return Cn(n,r,r.pendingProps,a),r.child;case 8:return Cn(n,r,r.pendingProps.children,a),r.child;case 12:return Cn(n,r,r.pendingProps.children,a),r.child;case 10:e:{if(d=r.type._context,p=r.pendingProps,x=r.memoizedProps,T=p.value,Ft(Ga,d._currentValue),d._currentValue=T,x!==null)if(pi(x.value,T)){if(x.children===p.children&&!Un.current){r=qi(n,r,a);break e}}else for(x=r.child,x!==null&&(x.return=r);x!==null;){var U=x.dependencies;if(U!==null){T=x.child;for(var H=U.firstContext;H!==null;){if(H.context===d){if(x.tag===1){H=Yi(-1,a&-a),H.tag=2;var ne=x.updateQueue;if(ne!==null){ne=ne.shared;var _e=ne.pending;_e===null?H.next=H:(H.next=_e.next,_e.next=H),ne.pending=H}}x.lanes|=a,H=x.alternate,H!==null&&(H.lanes|=a),Kc(x.return,a,r),U.lanes|=a;break}H=H.next}}else if(x.tag===10)T=x.type===r.type?null:x.child;else if(x.tag===18){if(T=x.return,T===null)throw Error(t(341));T.lanes|=a,U=T.alternate,U!==null&&(U.lanes|=a),Kc(T,a,r),T=x.sibling}else T=x.child;if(T!==null)T.return=x;else for(T=x;T!==null;){if(T===r){T=null;break}if(x=T.sibling,x!==null){x.return=T.return,T=x;break}T=T.return}x=T}Cn(n,r,p.children,a),r=r.child}return r;case 9:return p=r.type,d=r.pendingProps.children,Us(r,a),p=ii(p),d=d(p),r.flags|=1,Cn(n,r,d,a),r.child;case 14:return d=r.type,p=gi(d,r.pendingProps),p=gi(d.type,p),Cp(n,r,d,p,a);case 15:return Rp(n,r,r.type,r.pendingProps,a);case 17:return d=r.type,p=r.pendingProps,p=r.elementType===d?p:gi(d,p),el(n,r),r.tag=1,zn(d)?(n=!0,za(r)):n=!1,Us(r,a),yp(r,d,p),hu(r,d,p,a),gu(null,r,d,!0,n,a);case 19:return Fp(n,r,a);case 22:return Pp(n,r,a)}throw Error(t(156,r.tag))};function am(n,r){return ie(n,r)}function sx(n,r,a,d){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=r,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=d,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function oi(n,r,a,d){return new sx(n,r,a,d)}function zu(n){return n=n.prototype,!(!n||!n.isReactComponent)}function ox(n){if(typeof n=="function")return zu(n)?1:0;if(n!=null){if(n=n.$$typeof,n===Z)return 11;if(n===de)return 14}return 2}function Rr(n,r){var a=n.alternate;return a===null?(a=oi(n.tag,r,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=r,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,r=n.dependencies,a.dependencies=r===null?null:{lanes:r.lanes,firstContext:r.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function dl(n,r,a,d,p,x){var T=2;if(d=n,typeof n=="function")zu(n)&&(T=1);else if(typeof n=="string")T=5;else e:switch(n){case D:return ts(a.children,p,x,r);case F:T=8,p|=8;break;case R:return n=oi(12,a,r,p|2),n.elementType=R,n.lanes=x,n;case K:return n=oi(13,a,r,p),n.elementType=K,n.lanes=x,n;case se:return n=oi(19,a,r,p),n.elementType=se,n.lanes=x,n;case he:return hl(a,p,x,r);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case b:T=10;break e;case O:T=9;break e;case Z:T=11;break e;case de:T=14;break e;case le:T=16,d=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return r=oi(T,a,r,p),r.elementType=n,r.type=d,r.lanes=x,r}function ts(n,r,a,d){return n=oi(7,n,d,r),n.lanes=a,n}function hl(n,r,a,d){return n=oi(22,n,d,r),n.elementType=he,n.lanes=a,n.stateNode={isHidden:!1},n}function Fu(n,r,a){return n=oi(6,n,null,r),n.lanes=a,n}function ku(n,r,a){return r=oi(4,n.children!==null?n.children:[],n.key,r),r.lanes=a,r.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},r}function ax(n,r,a,d,p){this.tag=r,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ei(0),this.expirationTimes=ei(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ei(0),this.identifierPrefix=d,this.onRecoverableError=p,this.mutableSourceEagerHydrationData=null}function Ou(n,r,a,d,p,x,T,U,H){return n=new ax(n,r,a,U,H),r===1?(r=1,x===!0&&(r|=8)):r=0,x=oi(3,null,null,r),n.current=x,x.stateNode=n,x.memoizedState={element:d,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},Qc(x),n}function lx(n,r,a){var d=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:N,key:d==null?null:""+d,children:n,containerInfo:r,implementation:a}}function lm(n){if(!n)return yr;n=n._reactInternals;e:{if(Ci(n)!==n||n.tag!==1)throw Error(t(170));var r=n;do{switch(r.tag){case 3:r=r.stateNode.context;break e;case 1:if(zn(r.type)){r=r.stateNode.__reactInternalMemoizedMergedChildContext;break e}}r=r.return}while(r!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(zn(a))return zf(n,a,r)}return r}function cm(n,r,a,d,p,x,T,U,H){return n=Ou(a,d,!0,n,p,x,T,U,H),n.context=lm(null),a=n.current,d=Rn(),p=br(a),x=Yi(d,p),x.callback=r??null,Er(a,x,p),n.current.lanes=p,In(n,p,d),On(n,d),n}function fl(n,r,a,d){var p=r.current,x=Rn(),T=br(p);return a=lm(a),r.context===null?r.context=a:r.pendingContext=a,r=Yi(x,T),r.payload={element:n},d=d===void 0?null:d,d!==null&&(r.callback=d),n=Er(p,r,T),n!==null&&(_i(n,p,T,x),Wa(n,p,T)),T}function pl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function um(n,r){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<r?a:r}}function Bu(n,r){um(n,r),(n=n.alternate)&&um(n,r)}function cx(){return null}var dm=typeof reportError=="function"?reportError:function(n){console.error(n)};function Hu(n){this._internalRoot=n}ml.prototype.render=Hu.prototype.render=function(n){var r=this._internalRoot;if(r===null)throw Error(t(409));fl(n,r,null,null)},ml.prototype.unmount=Hu.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var r=n.containerInfo;Qr(function(){fl(null,n,null,null)}),r[Gi]=null}};function ml(n){this._internalRoot=n}ml.prototype.unstable_scheduleHydration=function(n){if(n){var r=Yh();n={blockedOn:null,target:n,priority:r};for(var a=0;a<mr.length&&r!==0&&r<mr[a].priority;a++);mr.splice(a,0,n),a===0&&Kh(n)}};function Gu(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function gl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function hm(){}function ux(n,r,a,d,p){if(p){if(typeof d=="function"){var x=d;d=function(){var ne=pl(T);x.call(ne)}}var T=cm(r,d,n,0,null,!1,!1,"",hm);return n._reactRootContainer=T,n[Gi]=T.current,No(n.nodeType===8?n.parentNode:n),Qr(),T}for(;p=n.lastChild;)n.removeChild(p);if(typeof d=="function"){var U=d;d=function(){var ne=pl(H);U.call(ne)}}var H=Ou(n,0,!1,null,null,!1,!1,"",hm);return n._reactRootContainer=H,n[Gi]=H.current,No(n.nodeType===8?n.parentNode:n),Qr(function(){fl(r,H,a,d)}),H}function vl(n,r,a,d,p){var x=a._reactRootContainer;if(x){var T=x;if(typeof p=="function"){var U=p;p=function(){var H=pl(T);U.call(H)}}fl(r,T,n,p)}else T=ux(a,r,n,p,d);return pl(T)}Xh=function(n){switch(n.tag){case 3:var r=n.stateNode;if(r.current.memoizedState.isDehydrated){var a=tn(r.pendingLanes);a!==0&&(hc(r,a|1),On(r,Ee()),(Tt&6)===0&&(Bs=Ee()+500,Mr()))}break;case 13:Qr(function(){var d=ji(n,1);if(d!==null){var p=Rn();_i(d,n,1,p)}}),Bu(n,1)}},fc=function(n){if(n.tag===13){var r=ji(n,134217728);if(r!==null){var a=Rn();_i(r,n,134217728,a)}Bu(n,134217728)}},jh=function(n){if(n.tag===13){var r=br(n),a=ji(n,r);if(a!==null){var d=Rn();_i(a,n,r,d)}Bu(n,r)}},Yh=function(){return Dt},qh=function(n,r){var a=Dt;try{return Dt=n,r()}finally{Dt=a}},Pe=function(n,r,a){switch(r){case"input":if(ut(n,a),r=a.name,a.type==="radio"&&r!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+r)+'][type="radio"]'),r=0;r<a.length;r++){var d=a[r];if(d!==n&&d.form===n.form){var p=Ia(d);if(!p)throw Error(t(90));ft(d),ut(d,p)}}}break;case"textarea":me(n,a);break;case"select":r=a.value,r!=null&&I(n,!!a.multiple,r,!1)}},kt=Nu,en=Qr;var dx={usingClientEntryPoint:!1,Events:[zo,bs,Ia,De,ot,Nu]},Ko={findFiberByHostInstance:Wr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},hx={bundleType:Ko.bundleType,version:Ko.version,rendererPackageName:Ko.rendererPackageName,rendererConfig:Ko.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:S.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=L(n),n===null?null:n.stateNode},findFiberByHostInstance:Ko.findFiberByHostInstance||cx,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var xl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!xl.isDisabled&&xl.supportsFiber)try{Rt=xl.inject(hx),xt=xl}catch{}}return Bn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=dx,Bn.createPortal=function(n,r){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Gu(r))throw Error(t(200));return lx(n,r,null,a)},Bn.createRoot=function(n,r){if(!Gu(n))throw Error(t(299));var a=!1,d="",p=dm;return r!=null&&(r.unstable_strictMode===!0&&(a=!0),r.identifierPrefix!==void 0&&(d=r.identifierPrefix),r.onRecoverableError!==void 0&&(p=r.onRecoverableError)),r=Ou(n,1,!1,null,null,a,!1,d,p),n[Gi]=r.current,No(n.nodeType===8?n.parentNode:n),new Hu(r)},Bn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var r=n._reactInternals;if(r===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=L(r),n=n===null?null:n.stateNode,n},Bn.flushSync=function(n){return Qr(n)},Bn.hydrate=function(n,r,a){if(!gl(r))throw Error(t(200));return vl(null,n,r,!0,a)},Bn.hydrateRoot=function(n,r,a){if(!Gu(n))throw Error(t(405));var d=a!=null&&a.hydratedSources||null,p=!1,x="",T=dm;if(a!=null&&(a.unstable_strictMode===!0&&(p=!0),a.identifierPrefix!==void 0&&(x=a.identifierPrefix),a.onRecoverableError!==void 0&&(T=a.onRecoverableError)),r=cm(r,null,n,1,a??null,p,!1,x,T),n[Gi]=r.current,No(n),d)for(n=0;n<d.length;n++)a=d[n],p=a._getVersion,p=p(a._source),r.mutableSourceEagerHydrationData==null?r.mutableSourceEagerHydrationData=[a,p]:r.mutableSourceEagerHydrationData.push(a,p);return new ml(r)},Bn.render=function(n,r,a){if(!gl(r))throw Error(t(200));return vl(null,n,r,!1,a)},Bn.unmountComponentAtNode=function(n){if(!gl(n))throw Error(t(40));return n._reactRootContainer?(Qr(function(){vl(null,null,n,!1,function(){n._reactRootContainer=null,n[Gi]=null})}),!0):!1},Bn.unstable_batchedUpdates=Nu,Bn.unstable_renderSubtreeIntoContainer=function(n,r,a,d){if(!gl(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return vl(n,r,a,!1,d)},Bn.version="18.3.1-next-f1338f8080-20240426",Bn}var ym;function Sx(){if(ym)return Xu.exports;ym=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Xu.exports=Mx(),Xu.exports}var Mm;function Ex(){if(Mm)return _l;Mm=1;var s=Sx();return _l.createRoot=s.createRoot,_l.hydrateRoot=s.hydrateRoot,_l}var wx=Ex();const Tx=G0(wx),Ax={head:2,chest:1,stomach:1.2,arm:.85,leg:.75},jt={ak47:{id:"ak47",name:"AK-47",shortName:"AK-47",slot:1,category:"rifle",price:2700,allowedTeam:"BOTH",damage:52,armorPenetration:.78,headshotMult:2,rpm:580,automatic:!0,magSize:30,reserveAmmo:90,reloadTime:2.35,moveSpeed:5.95,baseSpread:.004,moveSpread:.055,airSpread:.14,crouchMult:.62,recoilPerShot:.014,recoilMax:.105,recoilDecay:.14,recoilPitchKick:.026,recoilYawSpread:.016,recoilPattern:[[0,.25],[.05,.6],[-.08,.95],[.14,1.3],[.35,1.45],[-.4,1.5],[-.7,1.45],[-.35,1.55],[.45,1.6],[.85,1.55]],range:160,killReward:300,penetrationPower:.55,drawTime:.45,soundType:"ak47"},m4a4:{id:"m4a4",name:"M4A4",shortName:"M4A4",slot:1,category:"rifle",price:3100,allowedTeam:"BOTH",damage:36,armorPenetration:.72,headshotMult:2,rpm:720,automatic:!0,magSize:30,reserveAmmo:90,reloadTime:2.15,moveSpeed:6.2,baseSpread:.003,moveSpread:.042,airSpread:.12,crouchMult:.6,recoilPerShot:.007,recoilMax:.055,recoilDecay:.18,recoilPitchKick:.011,recoilYawSpread:.008,recoilPattern:[[0,.15],[.02,.35],[-.03,.55],[.06,.72],[.14,.85],[-.18,.9],[-.28,.92],[-.12,.95],[.16,.96],[.26,.94]],range:160,killReward:300,penetrationPower:.48,drawTime:.4,soundType:"m4a4"},awp:{id:"awp",name:"AWP 狙击步枪",shortName:"AWP",slot:1,category:"sniper",price:4750,allowedTeam:"BOTH",damage:118,armorPenetration:.975,headshotMult:2,rpm:42,automatic:!1,magSize:5,reserveAmmo:20,reloadTime:3.1,moveSpeed:5.35,baseSpread:.075,moveSpread:.12,airSpread:.25,crouchMult:.75,recoilPerShot:.045,recoilMax:.09,recoilDecay:.11,recoilPitchKick:.055,recoilYawSpread:.004,recoilPattern:[[0,1]],range:220,scoped:!0,scopeFov1:36,scopeFov2:17,scopedSpread:8e-4,killReward:100,penetrationPower:.82,drawTime:.6,soundType:"awp"},glock:{id:"glock",name:"Glock-18",shortName:"Glock",slot:2,category:"pistol",price:200,allowedTeam:"T",damage:27,armorPenetration:.48,headshotMult:2,rpm:400,automatic:!1,magSize:20,reserveAmmo:100,reloadTime:2,moveSpeed:6.85,baseSpread:.008,moveSpread:.028,airSpread:.09,crouchMult:.65,recoilPerShot:.009,recoilMax:.055,recoilDecay:.22,recoilPitchKick:.012,recoilYawSpread:.008,recoilPattern:[[0,.2],[.05,.35],[-.06,.5]],range:110,killReward:300,penetrationPower:.25,drawTime:.32,soundType:"glock"},usp:{id:"usp",name:"USP-S 消音",shortName:"USP-S",slot:2,category:"pistol",price:200,allowedTeam:"CT",damage:30,armorPenetration:.52,headshotMult:2,rpm:360,automatic:!1,magSize:12,reserveAmmo:48,reloadTime:1.95,moveSpeed:6.85,baseSpread:.004,moveSpread:.026,airSpread:.085,crouchMult:.6,recoilPerShot:.008,recoilMax:.048,recoilDecay:.24,recoilPitchKick:.01,recoilYawSpread:.005,recoilPattern:[[0,.15],[.02,.3],[-.02,.42]],range:120,killReward:300,penetrationPower:.3,drawTime:.32,soundType:"usp"},deagle:{id:"deagle",name:"沙漠之鹰",shortName:"Deagle",slot:2,category:"pistol",price:700,allowedTeam:"BOTH",damage:55,armorPenetration:.88,headshotMult:2,rpm:230,automatic:!1,magSize:7,reserveAmmo:35,reloadTime:2.15,moveSpeed:6.55,baseSpread:.005,moveSpread:.055,airSpread:.14,crouchMult:.55,recoilPerShot:.032,recoilMax:.11,recoilDecay:.13,recoilPitchKick:.042,recoilYawSpread:.014,recoilPattern:[[0,.85],[.1,1.3],[-.15,1.5]],range:140,killReward:300,penetrationPower:.65,drawTime:.38,soundType:"deagle"},knife:{id:"knife",name:"战术匕首",shortName:"匕首",slot:3,category:"melee",price:0,allowedTeam:"BOTH",damage:55,armorPenetration:.85,headshotMult:2,rpm:140,automatic:!0,magSize:1,reserveAmmo:0,reloadTime:0,moveSpeed:7.6,baseSpread:0,moveSpread:0,airSpread:0,crouchMult:1,recoilPerShot:0,recoilMax:0,recoilDecay:1,recoilPitchKick:0,recoilYawSpread:0,recoilPattern:[],range:2.35,killReward:1500,penetrationPower:0,drawTime:.28,soundType:"knife"},c4:{id:"c4",name:"C4 炸药",shortName:"C4",slot:4,category:"bomb",price:0,allowedTeam:"T",damage:0,armorPenetration:0,headshotMult:1,rpm:60,automatic:!1,magSize:1,reserveAmmo:0,reloadTime:0,moveSpeed:6.9,baseSpread:0,moveSpread:0,airSpread:0,crouchMult:1,recoilPerShot:0,recoilMax:0,recoilDecay:1,recoilPitchKick:0,recoilYawSpread:0,recoilPattern:[],range:0,killReward:0,penetrationPower:0,drawTime:.35,soundType:"c4"}},$l=[{id:"ak47",name:"AK-47",desc:"高伤害 · 强后坐力 · 破甲凶猛",price:2700,category:"primary"},{id:"m4a4",name:"M4A4",desc:"高射速 · 低后坐力 · 稳定压枪",price:3100,category:"primary"},{id:"awp",name:"AWP",desc:"单发致命 · 右键双倍开镜",price:4750,category:"primary"},{id:"deagle",name:"沙漠之鹰",desc:"高威力大口径手枪 · 7发弹匣",price:700,category:"secondary"},{id:"glock",name:"Glock-18",desc:"T 默认手枪 · 20发高容",price:200,category:"secondary"},{id:"usp",name:"USP-S",desc:"CT 默认消音手枪 · 精准点射",price:200,category:"secondary"},{id:"kevlar",name:"防弹衣 (Kevlar)",desc:"护甲 +100 (减免躯干/手臂伤害)",price:650,category:"gear"},{id:"helmet",name:"防弹衣 + 头盔",desc:"护甲 +100 且保护头部爆头减伤",price:1e3,category:"gear"}];function yi(s){const e=jt[s];return{defId:s,ammoInMag:e.magSize,reserveAmmo:e.reserveAmmo}}function Sm(s){return s==="T"?"glock":"usp"}function bx(s,e,t,i,o=1,l){const c=s.damage*o,u=e==="head"?s.headshotMult:Ax[e],h=c*u,f=e==="chest"||e==="stomach"||e==="arm"||e==="head"&&i;if(t<=0||!f){const w=Math.round(h);return{totalDamage:w,hpDamage:w,armorDamage:0,absorbedByArmor:!1}}const g=h*s.armorPenetration,v=h-g,m=Math.max(1,v*.55);if(t>=m){const w=Math.round(g),y=Math.round(m);return{totalDamage:w,hpDamage:w,armorDamage:y,absorbedByArmor:!0}}const M=t/m,E=Math.round(h-v*M);return{totalDamage:E,hpDamage:E,armorDamage:t,absorbedByArmor:!0}}const Cx=({snap:s,onBuy:e,onSwitchMode:t,onClose:i})=>{const o=$l.filter(h=>h.category==="primary"),l=$l.filter(h=>h.category==="secondary"),c=$l.filter(h=>h.category==="gear"),u=h=>{const f=s.roundMode==="fullbuy"||s.cash>=h.price;return k.jsxs("button",{className:`buy-item ${f?"":"disabled"}`,onClick:()=>e(h.id),disabled:!f,children:[k.jsxs("div",{className:"buy-item-head",children:[k.jsx("span",{className:"buy-item-name",children:h.name}),k.jsx("span",{className:"buy-item-price",children:s.roundMode==="fullbuy"?"免费试用":`$${h.price}`})]}),k.jsx("div",{className:"buy-item-desc",children:h.desc})]},h.id)};return k.jsx("div",{className:"overlay-backdrop",children:k.jsxs("div",{className:"buy-panel",children:[k.jsxs("div",{className:"buy-header",children:[k.jsxs("div",{children:[k.jsx("h2",{children:"战术军械库"}),k.jsxs("p",{className:"buy-sub",children:["当前资金: ",k.jsxs("strong",{children:["$",s.cash]})," · 阵营: ",s.playerTeam]})]}),k.jsxs("div",{className:"buy-mode-switch",children:[k.jsx("button",{className:`mode-btn ${s.isPistolRound?"active":""}`,onClick:()=>t("pistol"),children:"重开手枪局 (R1)"}),k.jsx("button",{className:`mode-btn ${s.roundMode==="fullbuy"?"active":""}`,onClick:()=>t("fullbuy"),children:"进入全枪局 (AK/M4/AWP)"})]})]}),k.jsxs("div",{className:"buy-grid",children:[k.jsxs("div",{className:"buy-col",children:[k.jsx("h3",{children:"主武器 (槽位 1)"}),o.map(u)]}),k.jsxs("div",{className:"buy-col",children:[k.jsx("h3",{children:"副武器 / 手枪 (槽位 2)"}),l.map(u)]}),k.jsxs("div",{className:"buy-col",children:[k.jsx("h3",{children:"防具装备"}),c.map(u)]})]}),k.jsxs("div",{className:"buy-footer",children:[k.jsx("span",{className:"hint-text",children:"提示：全枪局下可随时免费切换 AK-47 / M4A4 / AWP / 沙鹰 体验手感"}),k.jsx("button",{className:"btn-primary",onClick:i,children:"返回战场 [B / ESC]"})]})]})})};function Rx(){const s=[{id:"t_spawn",xMin:-20,xMax:20,zMin:32,zMax:46,y:2,material:"sand",label:"T Spawn"},{id:"top_mid",xMin:-20,xMax:20,zMin:14,zMax:26,y:0,material:"sand",label:"Top Mid"},{id:"top_mid_sw",xMin:-20,xMax:-5,zMin:26,zMax:32,y:0,material:"sand"},{id:"top_mid_se",xMin:5,xMax:20,zMin:26,zMax:32,y:0,material:"sand"},{id:"mid",xMin:-8,xMax:8,zMin:-8,zMax:14,y:0,material:"sand",label:"Mid"},{id:"ct_mid",xMin:-10,xMax:10,zMin:-24,zMax:-8,y:0,material:"stone",label:"CT Mid"},{id:"ct_spawn",xMin:-12,xMax:12,zMin:-42,zMax:-24,y:0,material:"stone",label:"CT Spawn"},{id:"catwalk_entry",xMin:8,xMax:20,zMin:8,zMax:14,y:0,material:"sand"},{id:"catwalk",xMin:8,xMax:15,zMin:-26,zMax:0,y:2,material:"stone",label:"Catwalk"},{id:"short_a",xMin:15,xMax:20,zMin:-26,zMax:-18,y:2,material:"stone",label:"Short A"},{id:"a_site",xMin:20,xMax:44,zMin:-38,zMax:-18,y:2,material:"site",label:"A Site"},{id:"outside_long_n",xMin:20,xMax:42,zMin:22,zMax:32,y:0,material:"sand"},{id:"outside_long_s",xMin:26,xMax:42,zMin:32,zMax:42,y:0,material:"sand"},{id:"long_doors",xMin:26,xMax:38,zMin:15,zMax:22,y:0,material:"tunnel",label:"Long Doors"},{id:"a_long_main",xMin:26,xMax:46,zMin:-12,zMax:2,y:0,material:"sand",label:"A Long"},{id:"a_long_south",xMin:26,xMax:38,zMin:2,zMax:15,y:0,material:"sand"},{id:"a_long_pit",xMin:38,xMax:46,zMin:5,zMax:14,y:-.7,material:"sand",label:"Pit"},{id:"outside_tunnels_n",xMin:-40,xMax:-20,zMin:20,zMax:32,y:0,material:"sand"},{id:"outside_tunnels_s",xMin:-40,xMax:-26,zMin:32,zMax:42,y:0,material:"sand"},{id:"upper_tunnels",xMin:-40,xMax:-22,zMin:-6,zMax:20,y:0,material:"tunnel",label:"B Tunnels"},{id:"lower_tunnels",xMin:-18,xMax:-12,zMin:-4,zMax:6,y:-.8,material:"tunnel",label:"Lower Tunnels"},{id:"b_site",xMin:-44,xMax:-22,zMin:-38,zMax:-6,y:0,material:"site",label:"B Site"},{id:"b_site_plat",xMin:-44,xMax:-36,zMin:-38,zMax:-26,y:1.2,material:"stone",label:"B Plat"},{id:"ct_b_conn",xMin:-22,xMax:-10,zMin:-32,zMax:-13,y:0,material:"stone",label:"B Mid"}],e=[{id:"t_center_ramp",xMin:-5,xMax:5,zMin:26,zMax:32,axis:"z",yStart:0,yEnd:2,material:"stone"},{id:"t_east_ramp",xMin:20,xMax:26,zMin:32,zMax:42,axis:"x",yStart:2,yEnd:0,material:"stone"},{id:"t_west_ramp",xMin:-26,xMax:-20,zMin:32,zMax:42,axis:"x",yStart:0,yEnd:2,material:"stone"},{id:"catwalk_stairs",xMin:8,xMax:15,zMin:0,zMax:8,axis:"z",yStart:2,yEnd:0,material:"stone"},{id:"a_ramp",xMin:28,xMax:44,zMin:-18,zMax:-12,axis:"z",yStart:2,yEnd:0,material:"stone"},{id:"ct_a_ramp",xMin:12,xMax:20,zMin:-36,zMax:-28,axis:"x",yStart:0,yEnd:2,material:"stone"},{id:"pit_ramp",xMin:38,xMax:46,zMin:2,zMax:5,axis:"z",yStart:0,yEnd:-.7,material:"sand"},{id:"lower_ramp_w",xMin:-22,xMax:-18,zMin:0,zMax:6,axis:"x",yStart:0,yEnd:-.8,material:"tunnel"},{id:"lower_ramp_e",xMin:-12,xMax:-8,zMin:-2,zMax:4,axis:"x",yStart:-.8,yEnd:0,material:"tunnel"},{id:"b_plat_ramp",xMin:-44,xMax:-38,zMin:-26,zMax:-21,axis:"z",yStart:1.2,yEnd:0,material:"stone"}],t=[],i=(v,m,M,E,w,y,_="sand",P)=>{t.push({xMin:v,xMax:m,yMin:M,yMax:E,zMin:w,zMax:y,material:_,castShadow:!0,...P})};return i(-22,22,0,11,46,48,"sand"),i(-22,-20,0,11,42,48,"sand"),i(20,22,0,11,42,48,"sand"),i(-18,18,5.8,6.4,41,46,"wood",{decorative:!0}),i(-20,-5,2,2.95,31.4,32.1,"stone"),i(5,20,2,2.95,31.4,32.1,"stone"),i(20,44,0,10,42,44,"sand"),i(42,44,0,10,22,44,"sand"),i(38,46,0,10,20,22,"sand"),i(46,48,-1,11,-18,20,"sand"),i(38,48,0,10,14,20,"sand"),i(26,28,0,10,-18,-12,"sand"),i(44,46,0,11,-18,-12,"sand"),i(44,48,0,11,-40,-18,"sand"),i(37.6,38.2,-.7,.9,5,14,"stone"),i(15,26,0,9.5,-18,14,"sand"),i(20,26,0,9.5,14,22,"sand"),i(20,48,0,11,-40,-38,"sand"),i(12,20,0,11,-38,-36,"sand"),i(12,20,0,7.2,-28,-26,"sand"),i(10,12,0,11,-44,-36,"sand"),i(12,20,0,11,-44,-38,"sand"),i(-14,14,0,11,-44,-42,"sand"),i(-24,-12,0,11,-34,-32,"sand"),i(-14,-12,0,11,-44,-32,"sand"),i(-46,-22,0,11,-40,-38,"sand"),i(-24,-22,0,11,-40,-32,"sand"),i(-46,-44,0,12,-40,-6,"sand"),i(-42,-40,0,10,-6,42,"sand"),i(-42,-20,0,10,42,44,"sand"),i(26,29.5,0,6.2,21.1,22.1,"sand"),i(34.5,38,0,6.2,21.1,22.1,"sand"),i(29.5,34.5,4.2,6.2,21.1,22.1,"sand"),i(26,29.5,0,6.2,14.8,15.8,"sand"),i(34.5,38,0,6.2,14.8,15.8,"sand"),i(29.5,34.5,4.2,6.2,14.8,15.8,"sand"),i(26,38,4.8,5.8,14.8,22.1,"tunnel"),i(-10,-4.5,0,9,-8,-6.2,"sand"),i(4.5,8,0,9,-8,-6.2,"sand"),i(-4.5,4.5,4.8,9,-8,-6.2,"sand"),i(-5,-4.4,0,5.2,-8.3,-5.9,"stone"),i(4.4,5,0,5.2,-8.3,-5.9,"stone"),i(-10,10,5,8.2,-25,-23.6,"sand"),i(-10,-7.5,0,5,-25,-23.6,"stone"),i(7.5,10,0,5,-25,-23.6,"stone"),i(7.8,8.35,2,2.85,-23.5,0,"stone"),i(14.6,15.2,2,2.85,-18.2,-16.8,"stone"),i(8,12.2,2,2.95,-26.2,-25.6,"stone"),i(7.9,8.4,0,2,-24,0,"stone"),i(14.5,15.2,0,2,0,8,"stone"),i(-40,-36,0,7.5,19.2,20.2,"sand"),i(-28,-22,0,7.5,19.2,20.2,"sand"),i(-36,-28,3.9,7.5,19.2,20.2,"sand"),i(-44,-35,0,8.5,-6.8,-5.8,"sand"),i(-27,-22,0,8.5,-6.8,-5.8,"sand"),i(-35,-27,4,8.5,-6.8,-5.8,"sand"),i(-22.6,-21.5,0,7.5,-6,0,"tunnel"),i(-22.6,-21.5,0,7.5,6,20,"tunnel"),i(-22.6,-21.5,3.6,7.5,0,6,"tunnel"),i(-40,-22,4.6,5.8,-6,20,"tunnel"),i(-40,-22,4,4.6,13.5,14.3,"stone",{decorative:!0}),i(-40,-22,4,4.6,6.2,7,"stone",{decorative:!0}),i(-40,-22,4,4.6,-1,-.2,"stone",{decorative:!0}),i(-22,-8,0,8,6,14,"sand"),i(-22,-10,0,8.5,-13,-4,"sand"),i(-12,-8,0,8.5,-6.2,-2,"sand"),i(-12,-8,0,8.5,4,6,"sand"),i(-22,-8,3.5,5.8,-4,6,"tunnel"),i(-22,-18,0,3.5,-4,0,"tunnel"),i(-10.5,-9.5,0,8.5,-13,-8,"sand"),i(-22,-20,0,8,14,20,"sand"),i(-22.8,-21.6,0,8.5,-32,-28,"sand"),i(-22.8,-21.6,4.2,8.5,-28,-22,"sand"),i(-22.8,-21.6,0,8.5,-22,-18,"sand"),i(-22.8,-21.6,0,1.05,-18,-13,"stone"),i(-22.8,-21.6,3.45,8.5,-18,-13,"sand"),i(-24.4,-22.8,0,.55,-16.8,-14.2,"crate"),i(-21.6,-20,0,.55,-16.8,-14.2,"crate"),i(-12.5,-10.5,2,3.3,40,42,"crate"),i(10.5,12.8,2,3.3,39.5,41.5,"crate"),i(12.8,14.3,2,2.9,39.8,41.3,"wood"),i(3,5.8,0,1.25,1.5,4.3,"crate"),i(5.8,7.2,0,.65,2.8,4.3,"wood"),i(-4.8,-2.8,0,1.1,17.5,19.5,"crate"),i(-5.2,-3.2,0,1.25,-16.5,-14.5,"crate"),i(2.2,4.2,0,1.15,-19.5,-17.5,"wood"),i(-3.8,-1.6,0,1.35,-34.5,-32.3,"crate"),i(3.5,5.5,0,1.1,-36.5,-34.5,"wood"),i(26.2,28.2,0,1.45,16.5,18.5,"metal"),i(26.4,29,0,1.3,-2.5,.8,"metal"),i(41.8,44.2,-.7,.55,10.5,12.8,"crate"),i(34.5,36.8,0,1.2,8.2,10.4,"wood"),i(29.2,31.8,2,3.65,-30.2,-27.6,"crate"),i(31.8,33.8,2,2.95,-30,-28,"wood"),i(25.2,27.2,2,3.3,-26.8,-24.8,"crate"),i(39,41.2,2,3.25,-24,-21.8,"crate"),i(41.5,43.8,2,3.5,-37.2,-35,"wood"),i(-34.2,-31.8,0,4,6.2,8.6,"stone"),i(-26,-23.8,0,1.3,12.8,15,"crate"),i(-34.2,-31.4,0,1.85,-21.5,-18.7,"crate"),i(-31.4,-29.8,0,.95,-20.8,-19.2,"wood"),i(-28.4,-25.4,0,1.55,-34,-31,"metal"),i(-39.6,-37,0,1.25,-12.6,-10.2,"crate"),i(-43.6,-41.4,1.2,2.5,-34.5,-32.2,"wood"),i(-62,-46,0,18,-56,-24,"sand",{decorative:!0}),i(-56,-26,0,16,-62,-46,"sand",{decorative:!0}),i(18,52,0,20,-64,-46,"sand",{decorative:!0}),i(50,66,0,17,-42,16,"sand",{decorative:!0}),i(-24,16,0,22,-66,-48,"sand",{decorative:!0}),i(-12,-6,0,31,-60,-54,"sand",{decorative:!0}),i(-11.2,-6.8,31,34,-59.2,-54.8,"stone",{decorative:!0}),i(28,35,0,26,-58,-51,"sand",{decorative:!0}),i(-58,-48,0,14,10,48,"sand",{decorative:!0}),i(48,62,0,15,16,48,"sand",{decorative:!0}),i(-42,42,0,16,52,66,"sand",{decorative:!0}),{bounds:{xMin:-48,xMax:48,zMin:-48,zMax:48},floors:s,ramps:e,solids:t,orientedBoxes:[{id:"mid_door_left",cx:-3.05,cy:2.3,cz:-7.05,halfX:1.75,halfY:2.3,halfZ:.16,yaw:.34,material:"wood",penetrable:!0},{id:"mid_door_right",cx:3.05,cy:2.3,cz:-7.05,halfX:1.75,halfY:2.3,halfZ:.16,yaw:-.34,material:"wood",penetrable:!0},{id:"long_door_s_left",cx:29.8,cy:2,cz:20.5,halfX:.14,halfY:2,halfZ:1.05,yaw:-.45,material:"wood",penetrable:!0},{id:"long_door_s_right",cx:34.2,cy:2,cz:20.5,halfX:.14,halfY:2,halfZ:1.05,yaw:.45,material:"wood",penetrable:!0},{id:"long_door_n_left",cx:29.8,cy:2,cz:16.4,halfX:.14,halfY:2,halfZ:1.05,yaw:.45,material:"wood",penetrable:!0},{id:"long_door_n_right",cx:34.2,cy:2,cz:16.4,halfX:.14,halfY:2,halfZ:1.05,yaw:-.45,material:"wood",penetrable:!0},{id:"b_door_north",cx:-23,cy:2,cz:-27.4,halfX:1.05,halfY:2,halfZ:.14,yaw:-.35,material:"wood",penetrable:!0},{id:"b_door_south",cx:-23,cy:2,cz:-22.6,halfX:1.05,halfY:2,halfZ:.14,yaw:.35,material:"wood",penetrable:!0}],bombSites:[{id:"A",name:"A 点",xMin:23,xMax:41.5,zMin:-36.5,zMax:-20.5,y:2},{id:"B",name:"B 点",xMin:-40.5,xMax:-25.5,zMin:-31.5,zMax:-13,y:0}],callouts:[{id:"t_spawn",name:"T 出生点",xMin:-20,xMax:20,zMin:32,zMax:46,yHint:2,minimapLabel:"T"},{id:"ct_spawn",name:"CT 出生点",xMin:-12,xMax:12,zMin:-42,zMax:-24,yHint:0,minimapLabel:"CT"},{id:"a_site",name:"A 点",xMin:20,xMax:44,zMin:-38,zMax:-18,yHint:2,minimapLabel:"A"},{id:"b_site",name:"B 点",xMin:-44,xMax:-22,zMin:-38,zMax:-6,yHint:0,minimapLabel:"B"},{id:"a_long",name:"A 大",xMin:26,xMax:46,zMin:-18,zMax:15,yHint:0,minimapLabel:"A大"},{id:"long_doors",name:"A 门",xMin:26,xMax:38,zMin:15,zMax:22,yHint:0},{id:"outside_long",name:"A 大外",xMin:20,xMax:42,zMin:22,zMax:42,yHint:0},{id:"catwalk",name:"猫道 (A小)",xMin:8,xMax:20,zMin:-26,zMax:8,yHint:2,minimapLabel:"猫道"},{id:"mid_doors",name:"中门",xMin:-8,xMax:8,zMin:-9,zMax:-5,yHint:0,minimapLabel:"中门"},{id:"ct_mid",name:"CT 中路",xMin:-10,xMax:10,zMin:-24,zMax:-8,yHint:0},{id:"mid",name:"中路",xMin:-8,xMax:8,zMin:-5,zMax:14,yHint:0},{id:"top_mid",name:"中路上口",xMin:-20,xMax:20,zMin:14,zMax:32,yHint:0},{id:"upper_tunnels",name:"B 洞上层",xMin:-40,xMax:-22,zMin:-6,zMax:20,yHint:0,minimapLabel:"B洞"},{id:"lower_tunnels",name:"B 洞下层",xMin:-22,xMax:-8,zMin:-4,zMax:6,yHint:-.8},{id:"outside_tunnels",name:"B 洞外",xMin:-40,xMax:-20,zMin:20,zMax:42,yHint:0},{id:"ct_b_conn",name:"B 中转",xMin:-22,xMax:-10,zMin:-32,zMax:-13,yHint:0}],tSpawns:[{x:0,y:2,z:37.5},{x:-5.5,y:2,z:38},{x:5.5,y:2,z:38},{x:-10.5,y:2,z:36.5},{x:10.5,y:2,z:36.5}],ctSpawns:[{x:0,y:0,z:-38.5},{x:-5.5,y:0,z:-37.5},{x:5.5,y:0,z:-37.5},{x:-8,y:0,z:-31.5},{x:8,y:0,z:-31.5}],lights:[{x:-31,y:3.7,z:12,color:16765592,intensity:14,distance:18},{x:-31,y:3.7,z:1,color:16765592,intensity:14,distance:18},{x:-15,y:2.8,z:1,color:16762496,intensity:11,distance:15},{x:32,y:4.1,z:18.5,color:16768424,intensity:12,distance:16}],waypoints:{t_spawn:{x:0,y:2,z:37},ct_spawn:{x:0,y:0,z:-36},outside_long:{x:32,y:0,z:27},long_doors:{x:32,y:0,z:18.5},a_long:{x:34,y:0,z:-2},a_long_pit:{x:42,y:-.7,z:8.5},a_ramp:{x:35,y:1,z:-15},a_site:{x:35,y:2,z:-28},a_plant:{x:27.6,y:2,z:-28},top_mid:{x:0,y:0,z:20},mid:{x:0,y:0,z:3},mid_doors:{x:0,y:0,z:-7},ct_mid:{x:0,y:0,z:-16},catwalk_base:{x:11.5,y:0,z:10.5},catwalk:{x:11.5,y:2,z:-12},short_a:{x:17.5,y:2,z:-22},outside_tunnels:{x:-31,y:0,z:26},upper_tunnels:{x:-31,y:0,z:11},lower_tunnels:{x:-15,y:-.8,z:1},b_site:{x:-34,y:0,z:-24},b_plant:{x:-35.8,y:0,z:-19.8},b_plat:{x:-41,y:1.2,z:-30},b_doors:{x:-22,y:0,z:-25},ct_b_conn:{x:-16,y:0,z:-25},ct_a_ramp:{x:16,y:1,z:-32}}}}const mt=Rx();function qu(s,e,t){let i="中路",o=1/0;for(const l of mt.callouts)if(s>=l.xMin&&s<=l.xMax&&t>=l.zMin&&t<=l.zMax){const c=Math.abs(e-l.yHint);c<o&&(o=c,i=l.name)}return i}function sa(s,e,t){for(const i of mt.bombSites)if(s>=i.xMin&&s<=i.xMax&&t>=i.zMin&&t<=i.zMax&&Math.abs(e-i.y)<1.35)return i.id;return null}function Px(s,e,t){let i=-1/0,o="sand";for(const l of mt.floors)s>=l.xMin&&s<=l.xMax&&t>=l.zMin&&t<=l.zMax&&l.y<=e+.65&&l.y>i&&(i=l.y,o=l.material);for(const l of mt.ramps)if(s>=l.xMin&&s<=l.xMax&&t>=l.zMin&&t<=l.zMax){const c=l.axis==="x"?(s-l.xMin)/(l.xMax-l.xMin):(t-l.zMin)/(l.zMax-l.zMin),u=l.yStart+(l.yEnd-l.yStart)*c;u<=e+.65&&u>i&&(i=u,o=l.material)}return o}const ui=216,zd=10,W0=-46,Lx=48,X0=-44,Dx=48,Nx=Math.max(Lx-W0,Dx-X0),io=(ui-zd*2)/Nx,Zn=(s,e)=>[zd+(s-W0)*io,zd+(e-X0)*io];let $u=null;function Ix(){const s=document.createElement("canvas");s.width=ui,s.height=ui;const e=s.getContext("2d");e.fillStyle="rgba(14, 18, 22, 0.92)",e.fillRect(0,0,ui,ui),e.strokeStyle="rgba(255,255,255,0.04)",e.lineWidth=1;for(let t=0;t<=ui;t+=27)e.beginPath(),e.moveTo(t,0),e.lineTo(t,ui),e.stroke(),e.beginPath(),e.moveTo(0,t),e.lineTo(ui,t),e.stroke();for(const t of mt.floors){const[i,o]=Zn(t.xMin,t.zMin),[l,c]=Zn(t.xMax,t.zMax);e.fillStyle=t.material==="tunnel"?"rgba(116, 102, 86, 0.72)":t.material==="stone"?"rgba(154, 146, 128, 0.72)":"rgba(196, 174, 134, 0.78)",e.fillRect(i,o,l-i,c-o)}for(const t of mt.ramps){const[i,o]=Zn(t.xMin,t.zMin),[l,c]=Zn(t.xMax,t.zMax);e.fillStyle="rgba(222, 200, 152, 0.82)",e.fillRect(i,o,l-i,c-o)}for(const t of mt.solids){if(t.decorative||t.yMin>=3.2)continue;const[i,o]=Zn(t.xMin,t.zMin),[l,c]=Zn(t.xMax,t.zMax);e.fillStyle=t.material==="crate"||t.material==="wood"||t.material==="metal"?"rgba(84, 72, 56, 0.92)":"rgba(30, 34, 38, 0.96)",e.fillRect(i,o,Math.max(1,l-i),Math.max(1,c-o))}e.fillStyle="#c88c4b";for(const t of mt.orientedBoxes){const[i,o]=Zn(t.cx,t.cz);e.save(),e.translate(i,o),e.rotate(-t.yaw),e.fillRect(-t.halfX*io,-Math.max(1.2,t.halfZ*io),t.halfX*2*io,Math.max(2.4,t.halfZ*2*io)),e.restore()}for(const t of mt.bombSites){const[i,o]=Zn(t.xMin,t.zMin),[l,c]=Zn(t.xMax,t.zMax);e.fillStyle="rgba(220, 56, 44, 0.25)",e.strokeStyle="rgba(240, 74, 62, 0.85)",e.lineWidth=1.2,e.fillRect(i,o,l-i,c-o),e.strokeRect(i,o,l-i,c-o)}e.font="bold 9px system-ui, sans-serif",e.textAlign="center",e.textBaseline="middle";for(const t of mt.callouts){if(!t.minimapLabel)continue;const[i,o]=Zn((t.xMin+t.xMax)/2,(t.zMin+t.zMax)/2);e.fillStyle="rgba(0,0,0,0.65)",e.fillText(t.minimapLabel,i+1,o+1),e.fillStyle=t.minimapLabel==="A"||t.minimapLabel==="B"?"#ff7d70":"#f2ede0",e.fillText(t.minimapLabel,i,o)}return s}const Ux=({actors:s,soundPings:e,bomb:t,playerTeam:i,callout:o})=>{const l=ir.useRef(null);return ir.useEffect(()=>{const c=l.current;if(!c)return;const u=c.getContext("2d");if(!u)return;$u||($u=Ix()),u.clearRect(0,0,ui,ui),u.drawImage($u,0,0);const h=performance.now();for(const f of e){const[g,v]=Zn(f.x,f.z);u.beginPath(),u.arc(g,v,5+h/120%5,0,Math.PI*2),u.strokeStyle=f.team===i?"rgba(130, 215, 255, 0.35)":"rgba(255, 110, 90, 0.52)",u.lineWidth=1.2,u.stroke()}if(t.status==="dropped"||t.status==="planted"){const[f,g]=Zn(t.x,t.z),v=Math.sin(h/(t.status==="planted"?140:280))>0;u.fillStyle=t.status==="planted"?v?"#ff3030":"#ff9f43":"#ffd54a",u.strokeStyle="#000",u.lineWidth=1.5,u.beginPath(),u.rect(f-4.5,g-4.5,9,9),u.fill(),u.stroke()}for(const f of s){const[g,v]=Zn(f.x,f.z);u.save(),u.globalAlpha=f.alpha,f.isPlayer?(u.translate(g,v),u.rotate(-f.yaw),u.beginPath(),u.moveTo(0,0),u.arc(0,0,24,-Math.PI/2-.55,-Math.PI/2+.55),u.closePath(),u.fillStyle="rgba(255, 248, 200, 0.22)",u.fill(),u.fillStyle="#fff58f",u.strokeStyle="#111",u.lineWidth=1.2,u.beginPath(),u.moveTo(0,-6),u.lineTo(4.5,4.5),u.lineTo(0,2),u.lineTo(-4.5,4.5),u.closePath(),u.fill(),u.stroke()):f.team===i?(u.fillStyle=f.team==="CT"?"#4db8ff":"#f5b041",u.strokeStyle="#111",u.lineWidth=1.2,u.beginPath(),u.arc(g,v,4,0,Math.PI*2),u.fill(),u.stroke(),f.hasBomb&&(u.strokeStyle="#ffdf4d",u.lineWidth=1.6,u.beginPath(),u.arc(g,v,6.5,0,Math.PI*2),u.stroke())):(u.fillStyle="#ff3b30",u.strokeStyle="#220000",u.lineWidth=1.2,u.beginPath(),u.arc(g,v,4.3,0,Math.PI*2),u.fill(),u.stroke()),u.restore()}},[s,e,t,i]),k.jsxs("div",{className:"minimap-wrap",children:[k.jsx("div",{className:"minimap-frame",children:k.jsx("canvas",{ref:l,width:ui,height:ui,className:"minimap-canvas"})}),k.jsxs("div",{className:"minimap-callout",children:[k.jsx("span",{className:"callout-dot"}),k.jsx("span",{children:o||"Dust2"})]})]})},zx=({zoomLevel:s})=>k.jsxs("div",{className:"scope-overlay",children:[k.jsxs("svg",{viewBox:"0 0 1000 1000",preserveAspectRatio:"xMidYMid slice",className:"scope-svg",children:[k.jsxs("defs",{children:[k.jsxs("mask",{id:"scopeMask",children:[k.jsx("rect",{width:"1000",height:"1000",fill:"white"}),k.jsx("circle",{cx:"500",cy:"500",r:"392",fill:"black"})]}),k.jsxs("radialGradient",{id:"scopeVignette",cx:"50%",cy:"50%",r:"50%",children:[k.jsx("stop",{offset:"68%",stopColor:"rgba(0,0,0,0)"}),k.jsx("stop",{offset:"93%",stopColor:"rgba(0,0,0,0.45)"}),k.jsx("stop",{offset:"100%",stopColor:"rgba(0,0,0,0.98)"})]})]}),k.jsx("rect",{width:"1000",height:"1000",fill:"#050608",mask:"url(#scopeMask)"}),k.jsx("circle",{cx:"500",cy:"500",r:"392",fill:"url(#scopeVignette)"}),k.jsx("circle",{cx:"500",cy:"500",r:"392",fill:"none",stroke:"#181c20",strokeWidth:"14"}),k.jsx("circle",{cx:"500",cy:"500",r:"385",fill:"none",stroke:"rgba(160,185,205,0.22)",strokeWidth:"2"}),k.jsx("line",{x1:"108",y1:"500",x2:"892",y2:"500",stroke:"rgba(12,14,16,0.92)",strokeWidth:"2.4"}),k.jsx("line",{x1:"500",y1:"108",x2:"500",y2:"892",stroke:"rgba(12,14,16,0.92)",strokeWidth:"2.4"}),k.jsx("line",{x1:"108",y1:"500",x2:"340",y2:"500",stroke:"#0b0d0f",strokeWidth:"6"}),k.jsx("line",{x1:"660",y1:"500",x2:"892",y2:"500",stroke:"#0b0d0f",strokeWidth:"6"}),k.jsx("line",{x1:"500",y1:"660",x2:"500",y2:"892",stroke:"#0b0d0f",strokeWidth:"6"}),[420,460,540,580].map(e=>k.jsxs(V0.Fragment,{children:[k.jsx("circle",{cx:e,cy:"500",r:"2.8",fill:"#0d0f12"}),k.jsx("circle",{cx:"500",cy:e,r:"2.8",fill:"#0d0f12"})]},e)),k.jsx("circle",{cx:"500",cy:"500",r:"2.6",fill:"#ff3b30",opacity:"0.9"})]}),k.jsx("div",{className:"scope-badge",children:s===2?"ZOOM 2.5×":"ZOOM 1.5×"})]});function Em(s){const e=Math.max(0,Math.ceil(s)),t=Math.floor(e/60),i=e%60;return`${t}:${i.toString().padStart(2,"0")}`}const Fx=({snap:s,onToggleBuy:e,onToggleMute:t})=>{const i=s.phase==="BOMB_PLANTED",o=s.scopeLevel===0&&!s.isSpectating&&s.phase!=="ROUND_END",l=Math.round(s.crosshairSpreadPx);return k.jsxs("div",{className:"hud-root",children:[s.damageFlashAlpha>.01&&k.jsx("div",{className:"damage-vignette",style:{opacity:s.damageFlashAlpha}}),s.killFlashAlpha>.02&&k.jsx("div",{className:"kill-vignette",style:{opacity:s.killFlashAlpha*.45}}),(s.scopeLevel===1||s.scopeLevel===2)&&!s.isSpectating&&k.jsx(zx,{zoomLevel:s.scopeLevel}),s.damageArcs.map(c=>k.jsx("div",{className:"damage-arc-container",style:{transform:`translate(-50%, -50%) rotate(${-c.angleRad}rad)`,opacity:c.alpha},children:k.jsx("div",{className:"damage-arc"})},c.id)),o&&k.jsxs("div",{className:"crosshair-wrap",children:[k.jsx("span",{className:"ch-line ch-top",style:{bottom:l}}),k.jsx("span",{className:"ch-line ch-bottom",style:{top:l}}),k.jsx("span",{className:"ch-line ch-left",style:{right:l}}),k.jsx("span",{className:"ch-line ch-right",style:{left:l}}),k.jsx("span",{className:"ch-dot"}),s.hitMarkerAlpha>.02&&k.jsxs("div",{className:`hitmarker ${s.hitMarkerHeadshot?"headshot":""}`,style:{opacity:s.hitMarkerAlpha},children:[k.jsx("span",{className:"hm-bar hm-1"}),k.jsx("span",{className:"hm-bar hm-2"}),k.jsx("span",{className:"hm-bar hm-3"}),k.jsx("span",{className:"hm-bar hm-4"})]})]}),k.jsx(Ux,{actors:s.minimapActors,soundPings:s.soundPings,bomb:s.bomb,playerTeam:s.playerTeam,callout:s.callout}),k.jsxs("div",{className:"top-bar",children:[k.jsxs("div",{className:`score-side score-t ${s.playerTeam==="T"?"is-me":""}`,children:[k.jsx("div",{className:"alive-pips",children:Array.from({length:5}).map((c,u)=>k.jsx("span",{className:`pip pip-t ${u<s.tAlive?"alive":"dead"}`},u))}),k.jsx("span",{className:"team-tag",children:"T"}),k.jsx("span",{className:"team-score",children:s.tScore})]}),k.jsxs("div",{className:`round-center ${i?"bomb-active":""}`,children:[k.jsx("div",{className:"round-clock",children:i?`C4 ${Em(s.roundTimeLeft)}`:Em(s.roundTimeLeft)}),k.jsx("div",{className:"round-sub",children:s.isPistolRound?"第 1 回合 · 手枪局":s.phase==="FREEZE"?`第 ${s.roundNumber} 回合 · 准备`:i?"炸弹已安放！":`第 ${s.roundNumber} 回合`})]}),k.jsxs("div",{className:`score-side score-ct ${s.playerTeam==="CT"?"is-me":""}`,children:[k.jsx("span",{className:"team-score",children:s.ctScore}),k.jsx("span",{className:"team-tag",children:"CT"}),k.jsx("div",{className:"alive-pips",children:Array.from({length:5}).map((c,u)=>k.jsx("span",{className:`pip pip-ct ${u<s.ctAlive?"alive":"dead"}`},u))})]})]}),k.jsxs("div",{className:"top-right",children:[k.jsxs("div",{className:"quick-actions",children:[k.jsx("button",{className:"hud-chip",onClick:e,title:"购买/切换局势 [B]",children:"[B] 武器商店"}),k.jsx("button",{className:"hud-chip",onClick:t,title:"静音开关 [M]",children:s.muted?"🔇 静音":"🔊 音效"})]}),k.jsx("div",{className:"killfeed",children:s.killfeed.map(c=>k.jsxs("div",{className:"kill-row",children:[k.jsx("span",{className:c.killerTeam==="T"?"kf-t":"kf-ct",children:c.killerName}),k.jsxs("span",{className:"kf-weapon",children:["[",c.weaponName,"]",c.wallbang&&k.jsx("span",{className:"kf-wb",children:" 穿门"}),c.headshot&&k.jsx("span",{className:"kf-hs",children:" 爆头"})]}),k.jsx("span",{className:c.victimTeam==="T"?"kf-t":"kf-ct",children:c.victimName})]},c.id))})]}),(s.canPlant||s.canDefuse)&&s.actionProgress===0&&k.jsx("div",{className:"context-prompt",children:s.canPlant?"按住 [E] 在当前包点安放 C4":"按住 [E] 拆除已安放的 C4"}),s.actionProgress>0&&k.jsxs("div",{className:"progress-card",children:[k.jsx("div",{className:"progress-label",children:s.actionLabel}),k.jsx("div",{className:"progress-track",children:k.jsx("div",{className:"progress-fill",style:{width:`${Math.min(100,s.actionProgress*100)}%`}})})]}),s.reloading&&s.actionProgress===0&&k.jsxs("div",{className:"reload-pill",children:["换弹中...",k.jsx("div",{className:"reload-bar",children:k.jsx("div",{className:"reload-bar-fill",style:{width:`${s.reloadProgress*100}%`}})})]}),s.isSpectating&&s.phase!=="ROUND_END"&&k.jsxs("div",{className:"spectate-banner",children:[k.jsx("div",{className:"spec-title",children:s.spectateTargetAlive?`正在观战队友：${s.controllingName}`:"全员已阵亡，等待回合结算"}),s.canTakeOver&&k.jsxs("div",{className:"spec-hints",children:[k.jsxs("span",{children:[k.jsx("strong",{children:"[E]"})," 接管该队友操控"]}),k.jsxs("span",{children:[k.jsx("strong",{children:"左键 / 右键 / 空格"})," 切换观战视角"]})]})]}),s.phase==="ROUND_END"&&s.roundWinner&&k.jsxs("div",{className:`round-end-banner ${s.roundWinner==="T"?"win-t":"win-ct"}`,children:[k.jsx("div",{className:"re-title",children:s.roundWinner==="T"?"T 阵营胜利":"CT 阵营胜利"}),k.jsx("div",{className:"re-reason",children:s.roundEndReason})]}),k.jsxs("div",{className:"hud-bottom-left",children:[k.jsxs("div",{className:"vitals-row",children:[k.jsxs("div",{className:"vital-box",children:[k.jsx("span",{className:"vital-icon hp-icon",children:"+"}),k.jsx("span",{className:`vital-val ${s.hp<=30?"low":""}`,children:s.hp})]}),k.jsxs("div",{className:"vital-box",children:[k.jsx("span",{className:"vital-icon ap-icon",children:s.hasHelmet?"⛨":"⛊"}),k.jsx("span",{className:"vital-val",children:s.armor})]})]}),k.jsxs("div",{className:"cash-badge",children:["$",s.cash.toLocaleString()]})]}),k.jsxs("div",{className:"hud-bottom-right",children:[k.jsx("div",{className:"slots-strip",children:s.slots.map(c=>k.jsxs("div",{className:`slot-pill ${c.slot===s.activeSlot?"active":""}`,children:[k.jsx("span",{className:"slot-key",children:c.slot}),k.jsx("span",{className:"slot-name",children:c.name})]},c.slot))}),k.jsxs("div",{className:"ammo-panel",children:[k.jsx("div",{className:"weapon-label",children:s.activeWeaponName}),s.activeWeapon==="knife"||s.activeWeapon==="c4"?k.jsx("div",{className:"ammo-val-special",children:s.activeWeapon==="c4"?"炸药就绪":"近战"}):k.jsxs("div",{className:"ammo-numbers",children:[k.jsx("span",{className:`ammo-mag ${s.ammoInMag===0?"empty":""}`,children:s.ammoInMag}),k.jsx("span",{className:"ammo-sep",children:"/"}),k.jsx("span",{className:"ammo-res",children:s.reserveAmmo})]})]})]})]})},kx=({snap:s})=>{const e=s.scoreboard.filter(o=>o.team==="T").sort((o,l)=>l.kills-o.kills),t=s.scoreboard.filter(o=>o.team==="CT").sort((o,l)=>l.kills-o.kills),i=(o,l)=>k.jsxs("div",{className:`sb-team sb-${l.toLowerCase()}`,children:[k.jsxs("div",{className:"sb-team-header",children:[k.jsx("span",{children:l==="T"?"T — 进攻方 (TERRORISTS)":"CT — 防守方 (COUNTER-TERRORISTS)"}),k.jsx("span",{className:"sb-team-score",children:l==="T"?s.tScore:s.ctScore})]}),k.jsxs("table",{children:[k.jsx("thead",{children:k.jsxs("tr",{children:[k.jsx("th",{children:"玩家"}),k.jsx("th",{children:"状态"}),k.jsx("th",{children:"武器"}),k.jsx("th",{children:"K"}),k.jsx("th",{children:"D"}),k.jsx("th",{children:"资金"})]})}),k.jsx("tbody",{children:o.map(c=>k.jsxs("tr",{className:`${c.isPlayer?"sb-me":""} ${c.isAlive?"":"sb-dead"}`,children:[k.jsxs("td",{children:[c.name," ",c.hasBomb&&k.jsx("span",{className:"sb-c4",children:"C4"})]}),k.jsx("td",{children:c.isAlive?`${c.hp} HP`:"阵亡"}),k.jsx("td",{children:c.weapon}),k.jsx("td",{children:c.kills}),k.jsx("td",{children:c.deaths}),k.jsxs("td",{children:["$",c.cash]})]},c.id))})]})]});return k.jsx("div",{className:"sb-backdrop",children:k.jsxs("div",{className:"sb-panel",children:[k.jsxs("div",{className:"sb-top",children:[k.jsxs("span",{children:["DUST2 5v5 · 第 ",s.roundNumber," 回合"]}),k.jsx("span",{children:s.isPistolRound?"手枪局":"常规局"})]}),i(e,"T"),i(t,"CT")]})})};/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const bh="170",Ox=0,wm=1,Bx=2,j0=1,Y0=2,nr=3,Br=0,Ln=1,zi=2,kr=0,oo=1,Tm=2,Am=3,bm=4,Hx=5,us=100,Gx=101,Vx=102,Wx=103,Xx=104,jx=200,Yx=201,qx=202,$x=203,Fd=204,kd=205,Kx=206,Zx=207,Qx=208,Jx=209,e_=210,t_=211,n_=212,i_=213,r_=214,Od=0,Bd=1,Hd=2,co=3,Gd=4,Vd=5,Wd=6,Xd=7,q0=0,s_=1,o_=2,Or=0,a_=1,l_=2,c_=3,$0=4,u_=5,d_=6,h_=7,K0=300,uo=301,ho=302,jd=303,Yd=304,ac=306,Qn=1e3,hs=1001,qd=1002,Ai=1003,f_=1004,yl=1005,Fi=1006,Ku=1007,fs=1008,lr=1009,Z0=1010,Q0=1011,la=1012,Ch=1013,ms=1014,rr=1015,ua=1016,Rh=1017,Ph=1018,fo=1020,J0=35902,eg=1021,tg=1022,Ti=1023,ng=1024,ig=1025,ao=1026,po=1027,rg=1028,Lh=1029,sg=1030,Dh=1031,Nh=1033,Kl=33776,Zl=33777,Ql=33778,Jl=33779,$d=35840,Kd=35841,Zd=35842,Qd=35843,Jd=36196,eh=37492,th=37496,nh=37808,ih=37809,rh=37810,sh=37811,oh=37812,ah=37813,lh=37814,ch=37815,uh=37816,dh=37817,hh=37818,fh=37819,ph=37820,mh=37821,ec=36492,gh=36494,vh=36495,og=36283,xh=36284,_h=36285,yh=36286,p_=3200,m_=3201,ag=0,g_=1,Fr="",Yt="srgb",go="srgb-linear",lc="linear",It="srgb",Gs=7680,Cm=519,v_=512,x_=513,__=514,lg=515,y_=516,M_=517,S_=518,E_=519,Rm=35044,Pm="300 es",sr=2e3,nc=2001;class vo{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const o=this._listeners[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const o=i.slice(0);for(let l=0,c=o.length;l<c;l++)o[l].call(this,e);e.target=null}}}const wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zu=Math.PI/180,Mh=180/Math.PI;function da(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(wn[s&255]+wn[s>>8&255]+wn[s>>16&255]+wn[s>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[t&63|128]+wn[t>>8&255]+"-"+wn[t>>16&255]+wn[t>>24&255]+wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]).toLowerCase()}function Gn(s,e,t){return Math.max(e,Math.min(t,s))}function w_(s,e){return(s%e+e)%e}function Qu(s,e,t){return(1-t)*s+t*e}function Qo(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Hn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class _t{constructor(e=0,t=0){_t.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6],this.y=o[1]*t+o[4]*i+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Gn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),o=Math.sin(t),l=this.x-e.x,c=this.y-e.y;return this.x=l*i-c*o+e.x,this.y=l*o+c*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class dt{constructor(e,t,i,o,l,c,u,h,f){dt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,o,l,c,u,h,f)}set(e,t,i,o,l,c,u,h,f){const g=this.elements;return g[0]=e,g[1]=o,g[2]=u,g[3]=t,g[4]=l,g[5]=h,g[6]=i,g[7]=c,g[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,o=t.elements,l=this.elements,c=i[0],u=i[3],h=i[6],f=i[1],g=i[4],v=i[7],m=i[2],M=i[5],E=i[8],w=o[0],y=o[3],_=o[6],P=o[1],A=o[4],S=o[7],z=o[2],N=o[5],D=o[8];return l[0]=c*w+u*P+h*z,l[3]=c*y+u*A+h*N,l[6]=c*_+u*S+h*D,l[1]=f*w+g*P+v*z,l[4]=f*y+g*A+v*N,l[7]=f*_+g*S+v*D,l[2]=m*w+M*P+E*z,l[5]=m*y+M*A+E*N,l[8]=m*_+M*S+E*D,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],o=e[2],l=e[3],c=e[4],u=e[5],h=e[6],f=e[7],g=e[8];return t*c*g-t*u*f-i*l*g+i*u*h+o*l*f-o*c*h}invert(){const e=this.elements,t=e[0],i=e[1],o=e[2],l=e[3],c=e[4],u=e[5],h=e[6],f=e[7],g=e[8],v=g*c-u*f,m=u*h-g*l,M=f*l-c*h,E=t*v+i*m+o*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/E;return e[0]=v*w,e[1]=(o*f-g*i)*w,e[2]=(u*i-o*c)*w,e[3]=m*w,e[4]=(g*t-o*h)*w,e[5]=(o*l-u*t)*w,e[6]=M*w,e[7]=(i*h-f*t)*w,e[8]=(c*t-i*l)*w,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,o,l,c,u){const h=Math.cos(l),f=Math.sin(l);return this.set(i*h,i*f,-i*(h*c+f*u)+c+e,-o*f,o*h,-o*(-f*c+h*u)+u+t,0,0,1),this}scale(e,t){return this.premultiply(Ju.makeScale(e,t)),this}rotate(e){return this.premultiply(Ju.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ju.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let o=0;o<9;o++)if(t[o]!==i[o])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ju=new dt;function cg(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function ic(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function T_(){const s=ic("canvas");return s.style.display="block",s}const Lm={};function oa(s){s in Lm||(Lm[s]=!0,console.warn(s))}function A_(s,e,t){return new Promise(function(i,o){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:i()}}setTimeout(l,t)})}function b_(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function C_(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const At={enabled:!0,workingColorSpace:go,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===It&&(s.r=or(s.r),s.g=or(s.g),s.b=or(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===It&&(s.r=lo(s.r),s.g=lo(s.g),s.b=lo(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fr?lc:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function or(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function lo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Dm=[.64,.33,.3,.6,.15,.06],Nm=[.2126,.7152,.0722],Im=[.3127,.329],Um=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zm=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);At.define({[go]:{primaries:Dm,whitePoint:Im,transfer:lc,toXYZ:Um,fromXYZ:zm,luminanceCoefficients:Nm,workingColorSpaceConfig:{unpackColorSpace:Yt},outputColorSpaceConfig:{drawingBufferColorSpace:Yt}},[Yt]:{primaries:Dm,whitePoint:Im,transfer:It,toXYZ:Um,fromXYZ:zm,luminanceCoefficients:Nm,outputColorSpaceConfig:{drawingBufferColorSpace:Yt}}});let Vs;class R_{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Vs===void 0&&(Vs=ic("canvas")),Vs.width=e.width,Vs.height=e.height;const i=Vs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Vs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ic("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const o=i.getImageData(0,0,e.width,e.height),l=o.data;for(let c=0;c<l.length;c++)l[c]=or(l[c]/255)*255;return i.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(or(t[i]/255)*255):t[i]=or(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let P_=0;class ug{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:P_++}),this.uuid=da(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let c=0,u=o.length;c<u;c++)o[c].isDataTexture?l.push(ed(o[c].image)):l.push(ed(o[c]))}else l=ed(o);i.url=l}return t||(e.images[this.uuid]=i),i}}function ed(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?R_.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let L_=0;class Dn extends vo{constructor(e=Dn.DEFAULT_IMAGE,t=Dn.DEFAULT_MAPPING,i=hs,o=hs,l=Fi,c=fs,u=Ti,h=lr,f=Dn.DEFAULT_ANISOTROPY,g=Fr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:L_++}),this.uuid=da(),this.name="",this.source=new ug(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=o,this.magFilter=l,this.minFilter=c,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=h,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==K0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qn:e.x=e.x-Math.floor(e.x);break;case hs:e.x=e.x<0?0:1;break;case qd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qn:e.y=e.y-Math.floor(e.y);break;case hs:e.y=e.y<0?0:1;break;case qd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=K0;Dn.DEFAULT_ANISOTROPY=1;class Ut{constructor(e=0,t=0,i=0,o=1){Ut.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,o){return this.x=e,this.y=t,this.z=i,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,o=this.z,l=this.w,c=e.elements;return this.x=c[0]*t+c[4]*i+c[8]*o+c[12]*l,this.y=c[1]*t+c[5]*i+c[9]*o+c[13]*l,this.z=c[2]*t+c[6]*i+c[10]*o+c[14]*l,this.w=c[3]*t+c[7]*i+c[11]*o+c[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,o,l;const h=e.elements,f=h[0],g=h[4],v=h[8],m=h[1],M=h[5],E=h[9],w=h[2],y=h[6],_=h[10];if(Math.abs(g-m)<.01&&Math.abs(v-w)<.01&&Math.abs(E-y)<.01){if(Math.abs(g+m)<.1&&Math.abs(v+w)<.1&&Math.abs(E+y)<.1&&Math.abs(f+M+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const A=(f+1)/2,S=(M+1)/2,z=(_+1)/2,N=(g+m)/4,D=(v+w)/4,F=(E+y)/4;return A>S&&A>z?A<.01?(i=0,o=.707106781,l=.707106781):(i=Math.sqrt(A),o=N/i,l=D/i):S>z?S<.01?(i=.707106781,o=0,l=.707106781):(o=Math.sqrt(S),i=N/o,l=F/o):z<.01?(i=.707106781,o=.707106781,l=0):(l=Math.sqrt(z),i=D/l,o=F/l),this.set(i,o,l,t),this}let P=Math.sqrt((y-E)*(y-E)+(v-w)*(v-w)+(m-g)*(m-g));return Math.abs(P)<.001&&(P=1),this.x=(y-E)/P,this.y=(v-w)/P,this.z=(m-g)/P,this.w=Math.acos((f+M+_-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class D_ extends vo{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ut(0,0,e,t),this.scissorTest=!1,this.viewport=new Ut(0,0,e,t);const o={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const l=new Dn(o,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);l.flipY=!1,l.generateMipmaps=i.generateMipmaps,l.internalFormat=i.internalFormat,this.textures=[];const c=i.count;for(let u=0;u<c;u++)this.textures[u]=l.clone(),this.textures[u].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let o=0,l=this.textures.length;o<l;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,o=e.textures.length;i<o;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new ug(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class gs extends D_{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class dg extends Dn{constructor(e=null,t=1,i=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:o},this.magFilter=Ai,this.minFilter=Ai,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class N_ extends Dn{constructor(e=null,t=1,i=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:o},this.magFilter=Ai,this.minFilter=Ai,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ha{constructor(e=0,t=0,i=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=o}static slerpFlat(e,t,i,o,l,c,u){let h=i[o+0],f=i[o+1],g=i[o+2],v=i[o+3];const m=l[c+0],M=l[c+1],E=l[c+2],w=l[c+3];if(u===0){e[t+0]=h,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(u===1){e[t+0]=m,e[t+1]=M,e[t+2]=E,e[t+3]=w;return}if(v!==w||h!==m||f!==M||g!==E){let y=1-u;const _=h*m+f*M+g*E+v*w,P=_>=0?1:-1,A=1-_*_;if(A>Number.EPSILON){const z=Math.sqrt(A),N=Math.atan2(z,_*P);y=Math.sin(y*N)/z,u=Math.sin(u*N)/z}const S=u*P;if(h=h*y+m*S,f=f*y+M*S,g=g*y+E*S,v=v*y+w*S,y===1-u){const z=1/Math.sqrt(h*h+f*f+g*g+v*v);h*=z,f*=z,g*=z,v*=z}}e[t]=h,e[t+1]=f,e[t+2]=g,e[t+3]=v}static multiplyQuaternionsFlat(e,t,i,o,l,c){const u=i[o],h=i[o+1],f=i[o+2],g=i[o+3],v=l[c],m=l[c+1],M=l[c+2],E=l[c+3];return e[t]=u*E+g*v+h*M-f*m,e[t+1]=h*E+g*m+f*v-u*M,e[t+2]=f*E+g*M+u*m-h*v,e[t+3]=g*E-u*v-h*m-f*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,o){return this._x=e,this._y=t,this._z=i,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,o=e._y,l=e._z,c=e._order,u=Math.cos,h=Math.sin,f=u(i/2),g=u(o/2),v=u(l/2),m=h(i/2),M=h(o/2),E=h(l/2);switch(c){case"XYZ":this._x=m*g*v+f*M*E,this._y=f*M*v-m*g*E,this._z=f*g*E+m*M*v,this._w=f*g*v-m*M*E;break;case"YXZ":this._x=m*g*v+f*M*E,this._y=f*M*v-m*g*E,this._z=f*g*E-m*M*v,this._w=f*g*v+m*M*E;break;case"ZXY":this._x=m*g*v-f*M*E,this._y=f*M*v+m*g*E,this._z=f*g*E+m*M*v,this._w=f*g*v-m*M*E;break;case"ZYX":this._x=m*g*v-f*M*E,this._y=f*M*v+m*g*E,this._z=f*g*E-m*M*v,this._w=f*g*v+m*M*E;break;case"YZX":this._x=m*g*v+f*M*E,this._y=f*M*v+m*g*E,this._z=f*g*E-m*M*v,this._w=f*g*v-m*M*E;break;case"XZY":this._x=m*g*v-f*M*E,this._y=f*M*v-m*g*E,this._z=f*g*E+m*M*v,this._w=f*g*v+m*M*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+c)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,o=Math.sin(i);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],o=t[4],l=t[8],c=t[1],u=t[5],h=t[9],f=t[2],g=t[6],v=t[10],m=i+u+v;if(m>0){const M=.5/Math.sqrt(m+1);this._w=.25/M,this._x=(g-h)*M,this._y=(l-f)*M,this._z=(c-o)*M}else if(i>u&&i>v){const M=2*Math.sqrt(1+i-u-v);this._w=(g-h)/M,this._x=.25*M,this._y=(o+c)/M,this._z=(l+f)/M}else if(u>v){const M=2*Math.sqrt(1+u-i-v);this._w=(l-f)/M,this._x=(o+c)/M,this._y=.25*M,this._z=(h+g)/M}else{const M=2*Math.sqrt(1+v-i-u);this._w=(c-o)/M,this._x=(l+f)/M,this._y=(h+g)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Gn(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const o=Math.min(1,t/i);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,o=e._y,l=e._z,c=e._w,u=t._x,h=t._y,f=t._z,g=t._w;return this._x=i*g+c*u+o*f-l*h,this._y=o*g+c*h+l*u-i*f,this._z=l*g+c*f+i*h-o*u,this._w=c*g-i*u-o*h-l*f,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,o=this._y,l=this._z,c=this._w;let u=c*e._w+i*e._x+o*e._y+l*e._z;if(u<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,u=-u):this.copy(e),u>=1)return this._w=c,this._x=i,this._y=o,this._z=l,this;const h=1-u*u;if(h<=Number.EPSILON){const M=1-t;return this._w=M*c+t*this._w,this._x=M*i+t*this._x,this._y=M*o+t*this._y,this._z=M*l+t*this._z,this.normalize(),this}const f=Math.sqrt(h),g=Math.atan2(f,u),v=Math.sin((1-t)*g)/f,m=Math.sin(t*g)/f;return this._w=c*v+this._w*m,this._x=i*v+this._x*m,this._y=o*v+this._y*m,this._z=l*v+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),o=Math.sqrt(1-i),l=Math.sqrt(i);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class W{constructor(e=0,t=0,i=0){W.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fm.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*i+l[6]*o,this.y=l[1]*t+l[4]*i+l[7]*o,this.z=l[2]*t+l[5]*i+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,o=this.z,l=e.elements,c=1/(l[3]*t+l[7]*i+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*i+l[8]*o+l[12])*c,this.y=(l[1]*t+l[5]*i+l[9]*o+l[13])*c,this.z=(l[2]*t+l[6]*i+l[10]*o+l[14])*c,this}applyQuaternion(e){const t=this.x,i=this.y,o=this.z,l=e.x,c=e.y,u=e.z,h=e.w,f=2*(c*o-u*i),g=2*(u*t-l*o),v=2*(l*i-c*t);return this.x=t+h*f+c*v-u*g,this.y=i+h*g+u*f-l*v,this.z=o+h*v+l*g-c*f,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*i+l[8]*o,this.y=l[1]*t+l[5]*i+l[9]*o,this.z=l[2]*t+l[6]*i+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,o=e.y,l=e.z,c=t.x,u=t.y,h=t.z;return this.x=o*h-l*u,this.y=l*c-i*h,this.z=i*u-o*c,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return td.copy(this).projectOnVector(e),this.sub(td)}reflect(e){return this.sub(td.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Gn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,o=this.z-e.z;return t*t+i*i+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const o=Math.sin(t)*e;return this.x=o*Math.sin(i),this.y=Math.cos(t)*e,this.z=o*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const td=new W,Fm=new ha;class fa{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const l=i.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let c=0,u=l.count;c<u;c++)e.isMesh===!0?e.getVertexPosition(c,Mi):Mi.fromBufferAttribute(l,c),Mi.applyMatrix4(e.matrixWorld),this.expandByPoint(Mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ml.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ml.copy(i.boundingBox)),Ml.applyMatrix4(e.matrixWorld),this.union(Ml)}const o=e.children;for(let l=0,c=o.length;l<c;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mi),Mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Jo),Sl.subVectors(this.max,Jo),Ws.subVectors(e.a,Jo),Xs.subVectors(e.b,Jo),js.subVectors(e.c,Jo),Lr.subVectors(Xs,Ws),Dr.subVectors(js,Xs),ns.subVectors(Ws,js);let t=[0,-Lr.z,Lr.y,0,-Dr.z,Dr.y,0,-ns.z,ns.y,Lr.z,0,-Lr.x,Dr.z,0,-Dr.x,ns.z,0,-ns.x,-Lr.y,Lr.x,0,-Dr.y,Dr.x,0,-ns.y,ns.x,0];return!nd(t,Ws,Xs,js,Sl)||(t=[1,0,0,0,1,0,0,0,1],!nd(t,Ws,Xs,js,Sl))?!1:(El.crossVectors(Lr,Dr),t=[El.x,El.y,El.z],nd(t,Ws,Xs,js,Sl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ki=[new W,new W,new W,new W,new W,new W,new W,new W],Mi=new W,Ml=new fa,Ws=new W,Xs=new W,js=new W,Lr=new W,Dr=new W,ns=new W,Jo=new W,Sl=new W,El=new W,is=new W;function nd(s,e,t,i,o){for(let l=0,c=s.length-3;l<=c;l+=3){is.fromArray(s,l);const u=o.x*Math.abs(is.x)+o.y*Math.abs(is.y)+o.z*Math.abs(is.z),h=e.dot(is),f=t.dot(is),g=i.dot(is);if(Math.max(-Math.max(h,f,g),Math.min(h,f,g))>u)return!1}return!0}const I_=new fa,ea=new W,id=new W;class cc{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):I_.setFromPoints(e).getCenter(i);let o=0;for(let l=0,c=e.length;l<c;l++)o=Math.max(o,i.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ea.subVectors(e,this.center);const t=ea.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),o=(i-this.radius)*.5;this.center.addScaledVector(ea,o/i),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(id.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ea.copy(e.center).add(id)),this.expandByPoint(ea.copy(e.center).sub(id))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Zi=new W,rd=new W,wl=new W,Nr=new W,sd=new W,Tl=new W,od=new W;class hg{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e))}distanceSqToSegment(e,t,i,o){rd.copy(e).add(t).multiplyScalar(.5),wl.copy(t).sub(e).normalize(),Nr.copy(this.origin).sub(rd);const l=e.distanceTo(t)*.5,c=-this.direction.dot(wl),u=Nr.dot(this.direction),h=-Nr.dot(wl),f=Nr.lengthSq(),g=Math.abs(1-c*c);let v,m,M,E;if(g>0)if(v=c*h-u,m=c*u-h,E=l*g,v>=0)if(m>=-E)if(m<=E){const w=1/g;v*=w,m*=w,M=v*(v+c*m+2*u)+m*(c*v+m+2*h)+f}else m=l,v=Math.max(0,-(c*m+u)),M=-v*v+m*(m+2*h)+f;else m=-l,v=Math.max(0,-(c*m+u)),M=-v*v+m*(m+2*h)+f;else m<=-E?(v=Math.max(0,-(-c*l+u)),m=v>0?-l:Math.min(Math.max(-l,-h),l),M=-v*v+m*(m+2*h)+f):m<=E?(v=0,m=Math.min(Math.max(-l,-h),l),M=m*(m+2*h)+f):(v=Math.max(0,-(c*l+u)),m=v>0?l:Math.min(Math.max(-l,-h),l),M=-v*v+m*(m+2*h)+f);else m=c>0?-l:l,v=Math.max(0,-(c*m+u)),M=-v*v+m*(m+2*h)+f;return i&&i.copy(this.origin).addScaledVector(this.direction,v),o&&o.copy(rd).addScaledVector(wl,m),M}intersectSphere(e,t){Zi.subVectors(e.center,this.origin);const i=Zi.dot(this.direction),o=Zi.dot(Zi)-i*i,l=e.radius*e.radius;if(o>l)return null;const c=Math.sqrt(l-o),u=i-c,h=i+c;return h<0?null:u<0?this.at(h,t):this.at(u,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,o,l,c,u,h;const f=1/this.direction.x,g=1/this.direction.y,v=1/this.direction.z,m=this.origin;return f>=0?(i=(e.min.x-m.x)*f,o=(e.max.x-m.x)*f):(i=(e.max.x-m.x)*f,o=(e.min.x-m.x)*f),g>=0?(l=(e.min.y-m.y)*g,c=(e.max.y-m.y)*g):(l=(e.max.y-m.y)*g,c=(e.min.y-m.y)*g),i>c||l>o||((l>i||isNaN(i))&&(i=l),(c<o||isNaN(o))&&(o=c),v>=0?(u=(e.min.z-m.z)*v,h=(e.max.z-m.z)*v):(u=(e.max.z-m.z)*v,h=(e.min.z-m.z)*v),i>h||u>o)||((u>i||i!==i)&&(i=u),(h<o||o!==o)&&(o=h),o<0)?null:this.at(i>=0?i:o,t)}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,i,o,l){sd.subVectors(t,e),Tl.subVectors(i,e),od.crossVectors(sd,Tl);let c=this.direction.dot(od),u;if(c>0){if(o)return null;u=1}else if(c<0)u=-1,c=-c;else return null;Nr.subVectors(this.origin,e);const h=u*this.direction.dot(Tl.crossVectors(Nr,Tl));if(h<0)return null;const f=u*this.direction.dot(sd.cross(Nr));if(f<0||h+f>c)return null;const g=-u*Nr.dot(od);return g<0?null:this.at(g/c,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Vt{constructor(e,t,i,o,l,c,u,h,f,g,v,m,M,E,w,y){Vt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,o,l,c,u,h,f,g,v,m,M,E,w,y)}set(e,t,i,o,l,c,u,h,f,g,v,m,M,E,w,y){const _=this.elements;return _[0]=e,_[4]=t,_[8]=i,_[12]=o,_[1]=l,_[5]=c,_[9]=u,_[13]=h,_[2]=f,_[6]=g,_[10]=v,_[14]=m,_[3]=M,_[7]=E,_[11]=w,_[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,o=1/Ys.setFromMatrixColumn(e,0).length(),l=1/Ys.setFromMatrixColumn(e,1).length(),c=1/Ys.setFromMatrixColumn(e,2).length();return t[0]=i[0]*o,t[1]=i[1]*o,t[2]=i[2]*o,t[3]=0,t[4]=i[4]*l,t[5]=i[5]*l,t[6]=i[6]*l,t[7]=0,t[8]=i[8]*c,t[9]=i[9]*c,t[10]=i[10]*c,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,o=e.y,l=e.z,c=Math.cos(i),u=Math.sin(i),h=Math.cos(o),f=Math.sin(o),g=Math.cos(l),v=Math.sin(l);if(e.order==="XYZ"){const m=c*g,M=c*v,E=u*g,w=u*v;t[0]=h*g,t[4]=-h*v,t[8]=f,t[1]=M+E*f,t[5]=m-w*f,t[9]=-u*h,t[2]=w-m*f,t[6]=E+M*f,t[10]=c*h}else if(e.order==="YXZ"){const m=h*g,M=h*v,E=f*g,w=f*v;t[0]=m+w*u,t[4]=E*u-M,t[8]=c*f,t[1]=c*v,t[5]=c*g,t[9]=-u,t[2]=M*u-E,t[6]=w+m*u,t[10]=c*h}else if(e.order==="ZXY"){const m=h*g,M=h*v,E=f*g,w=f*v;t[0]=m-w*u,t[4]=-c*v,t[8]=E+M*u,t[1]=M+E*u,t[5]=c*g,t[9]=w-m*u,t[2]=-c*f,t[6]=u,t[10]=c*h}else if(e.order==="ZYX"){const m=c*g,M=c*v,E=u*g,w=u*v;t[0]=h*g,t[4]=E*f-M,t[8]=m*f+w,t[1]=h*v,t[5]=w*f+m,t[9]=M*f-E,t[2]=-f,t[6]=u*h,t[10]=c*h}else if(e.order==="YZX"){const m=c*h,M=c*f,E=u*h,w=u*f;t[0]=h*g,t[4]=w-m*v,t[8]=E*v+M,t[1]=v,t[5]=c*g,t[9]=-u*g,t[2]=-f*g,t[6]=M*v+E,t[10]=m-w*v}else if(e.order==="XZY"){const m=c*h,M=c*f,E=u*h,w=u*f;t[0]=h*g,t[4]=-v,t[8]=f*g,t[1]=m*v+w,t[5]=c*g,t[9]=M*v-E,t[2]=E*v-M,t[6]=u*g,t[10]=w*v+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(U_,e,z_)}lookAt(e,t,i){const o=this.elements;return $n.subVectors(e,t),$n.lengthSq()===0&&($n.z=1),$n.normalize(),Ir.crossVectors(i,$n),Ir.lengthSq()===0&&(Math.abs(i.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),Ir.crossVectors(i,$n)),Ir.normalize(),Al.crossVectors($n,Ir),o[0]=Ir.x,o[4]=Al.x,o[8]=$n.x,o[1]=Ir.y,o[5]=Al.y,o[9]=$n.y,o[2]=Ir.z,o[6]=Al.z,o[10]=$n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,o=t.elements,l=this.elements,c=i[0],u=i[4],h=i[8],f=i[12],g=i[1],v=i[5],m=i[9],M=i[13],E=i[2],w=i[6],y=i[10],_=i[14],P=i[3],A=i[7],S=i[11],z=i[15],N=o[0],D=o[4],F=o[8],R=o[12],b=o[1],O=o[5],Z=o[9],K=o[13],se=o[2],de=o[6],le=o[10],he=o[14],G=o[3],oe=o[7],ce=o[11],B=o[15];return l[0]=c*N+u*b+h*se+f*G,l[4]=c*D+u*O+h*de+f*oe,l[8]=c*F+u*Z+h*le+f*ce,l[12]=c*R+u*K+h*he+f*B,l[1]=g*N+v*b+m*se+M*G,l[5]=g*D+v*O+m*de+M*oe,l[9]=g*F+v*Z+m*le+M*ce,l[13]=g*R+v*K+m*he+M*B,l[2]=E*N+w*b+y*se+_*G,l[6]=E*D+w*O+y*de+_*oe,l[10]=E*F+w*Z+y*le+_*ce,l[14]=E*R+w*K+y*he+_*B,l[3]=P*N+A*b+S*se+z*G,l[7]=P*D+A*O+S*de+z*oe,l[11]=P*F+A*Z+S*le+z*ce,l[15]=P*R+A*K+S*he+z*B,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],o=e[8],l=e[12],c=e[1],u=e[5],h=e[9],f=e[13],g=e[2],v=e[6],m=e[10],M=e[14],E=e[3],w=e[7],y=e[11],_=e[15];return E*(+l*h*v-o*f*v-l*u*m+i*f*m+o*u*M-i*h*M)+w*(+t*h*M-t*f*m+l*c*m-o*c*M+o*f*g-l*h*g)+y*(+t*f*v-t*u*M-l*c*v+i*c*M+l*u*g-i*f*g)+_*(-o*u*g-t*h*v+t*u*m+o*c*v-i*c*m+i*h*g)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],o=e[2],l=e[3],c=e[4],u=e[5],h=e[6],f=e[7],g=e[8],v=e[9],m=e[10],M=e[11],E=e[12],w=e[13],y=e[14],_=e[15],P=v*y*f-w*m*f+w*h*M-u*y*M-v*h*_+u*m*_,A=E*m*f-g*y*f-E*h*M+c*y*M+g*h*_-c*m*_,S=g*w*f-E*v*f+E*u*M-c*w*M-g*u*_+c*v*_,z=E*v*h-g*w*h-E*u*m+c*w*m+g*u*y-c*v*y,N=t*P+i*A+o*S+l*z;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/N;return e[0]=P*D,e[1]=(w*m*l-v*y*l-w*o*M+i*y*M+v*o*_-i*m*_)*D,e[2]=(u*y*l-w*h*l+w*o*f-i*y*f-u*o*_+i*h*_)*D,e[3]=(v*h*l-u*m*l-v*o*f+i*m*f+u*o*M-i*h*M)*D,e[4]=A*D,e[5]=(g*y*l-E*m*l+E*o*M-t*y*M-g*o*_+t*m*_)*D,e[6]=(E*h*l-c*y*l-E*o*f+t*y*f+c*o*_-t*h*_)*D,e[7]=(c*m*l-g*h*l+g*o*f-t*m*f-c*o*M+t*h*M)*D,e[8]=S*D,e[9]=(E*v*l-g*w*l-E*i*M+t*w*M+g*i*_-t*v*_)*D,e[10]=(c*w*l-E*u*l+E*i*f-t*w*f-c*i*_+t*u*_)*D,e[11]=(g*u*l-c*v*l-g*i*f+t*v*f+c*i*M-t*u*M)*D,e[12]=z*D,e[13]=(g*w*o-E*v*o+E*i*m-t*w*m-g*i*y+t*v*y)*D,e[14]=(E*u*o-c*w*o-E*i*h+t*w*h+c*i*y-t*u*y)*D,e[15]=(c*v*o-g*u*o+g*i*h-t*v*h-c*i*m+t*u*m)*D,this}scale(e){const t=this.elements,i=e.x,o=e.y,l=e.z;return t[0]*=i,t[4]*=o,t[8]*=l,t[1]*=i,t[5]*=o,t[9]*=l,t[2]*=i,t[6]*=o,t[10]*=l,t[3]*=i,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,o))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),o=Math.sin(t),l=1-i,c=e.x,u=e.y,h=e.z,f=l*c,g=l*u;return this.set(f*c+i,f*u-o*h,f*h+o*u,0,f*u+o*h,g*u+i,g*h-o*c,0,f*h-o*u,g*h+o*c,l*h*h+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,o,l,c){return this.set(1,i,l,0,e,1,c,0,t,o,1,0,0,0,0,1),this}compose(e,t,i){const o=this.elements,l=t._x,c=t._y,u=t._z,h=t._w,f=l+l,g=c+c,v=u+u,m=l*f,M=l*g,E=l*v,w=c*g,y=c*v,_=u*v,P=h*f,A=h*g,S=h*v,z=i.x,N=i.y,D=i.z;return o[0]=(1-(w+_))*z,o[1]=(M+S)*z,o[2]=(E-A)*z,o[3]=0,o[4]=(M-S)*N,o[5]=(1-(m+_))*N,o[6]=(y+P)*N,o[7]=0,o[8]=(E+A)*D,o[9]=(y-P)*D,o[10]=(1-(m+w))*D,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,i){const o=this.elements;let l=Ys.set(o[0],o[1],o[2]).length();const c=Ys.set(o[4],o[5],o[6]).length(),u=Ys.set(o[8],o[9],o[10]).length();this.determinant()<0&&(l=-l),e.x=o[12],e.y=o[13],e.z=o[14],Si.copy(this);const f=1/l,g=1/c,v=1/u;return Si.elements[0]*=f,Si.elements[1]*=f,Si.elements[2]*=f,Si.elements[4]*=g,Si.elements[5]*=g,Si.elements[6]*=g,Si.elements[8]*=v,Si.elements[9]*=v,Si.elements[10]*=v,t.setFromRotationMatrix(Si),i.x=l,i.y=c,i.z=u,this}makePerspective(e,t,i,o,l,c,u=sr){const h=this.elements,f=2*l/(t-e),g=2*l/(i-o),v=(t+e)/(t-e),m=(i+o)/(i-o);let M,E;if(u===sr)M=-(c+l)/(c-l),E=-2*c*l/(c-l);else if(u===nc)M=-c/(c-l),E=-c*l/(c-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+u);return h[0]=f,h[4]=0,h[8]=v,h[12]=0,h[1]=0,h[5]=g,h[9]=m,h[13]=0,h[2]=0,h[6]=0,h[10]=M,h[14]=E,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,o,l,c,u=sr){const h=this.elements,f=1/(t-e),g=1/(i-o),v=1/(c-l),m=(t+e)*f,M=(i+o)*g;let E,w;if(u===sr)E=(c+l)*v,w=-2*v;else if(u===nc)E=l*v,w=-1*v;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+u);return h[0]=2*f,h[4]=0,h[8]=0,h[12]=-m,h[1]=0,h[5]=2*g,h[9]=0,h[13]=-M,h[2]=0,h[6]=0,h[10]=w,h[14]=-E,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let o=0;o<16;o++)if(t[o]!==i[o])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Ys=new W,Si=new Vt,U_=new W(0,0,0),z_=new W(1,1,1),Ir=new W,Al=new W,$n=new W,km=new Vt,Om=new ha;class hn{constructor(e=0,t=0,i=0,o=hn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,o=this._order){return this._x=e,this._y=t,this._z=i,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const o=e.elements,l=o[0],c=o[4],u=o[8],h=o[1],f=o[5],g=o[9],v=o[2],m=o[6],M=o[10];switch(t){case"XYZ":this._y=Math.asin(Gn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-g,M),this._z=Math.atan2(-c,l)):(this._x=Math.atan2(m,f),this._z=0);break;case"YXZ":this._x=Math.asin(-Gn(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(u,M),this._z=Math.atan2(h,f)):(this._y=Math.atan2(-v,l),this._z=0);break;case"ZXY":this._x=Math.asin(Gn(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-v,M),this._z=Math.atan2(-c,f)):(this._y=0,this._z=Math.atan2(h,l));break;case"ZYX":this._y=Math.asin(-Gn(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(m,M),this._z=Math.atan2(h,l)):(this._x=0,this._z=Math.atan2(-c,f));break;case"YZX":this._z=Math.asin(Gn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-g,f),this._y=Math.atan2(-v,l)):(this._x=0,this._y=Math.atan2(u,M));break;case"XZY":this._z=Math.asin(-Gn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(m,f),this._y=Math.atan2(u,l)):(this._x=Math.atan2(-g,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return km.makeRotationFromQuaternion(e),this.setFromRotationMatrix(km,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Om.setFromEuler(this),this.setFromQuaternion(Om,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}hn.DEFAULT_ORDER="XYZ";class fg{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let F_=0;const Bm=new W,qs=new ha,Qi=new Vt,bl=new W,ta=new W,k_=new W,O_=new ha,Hm=new W(1,0,0),Gm=new W(0,1,0),Vm=new W(0,0,1),Wm={type:"added"},B_={type:"removed"},$s={type:"childadded",child:null},ad={type:"childremoved",child:null};class fn extends vo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:F_++}),this.uuid=da(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=fn.DEFAULT_UP.clone();const e=new W,t=new hn,i=new ha,o=new W(1,1,1);function l(){i.setFromEuler(t,!1)}function c(){t.setFromQuaternion(i,void 0,!1)}t._onChange(l),i._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Vt},normalMatrix:{value:new dt}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=fn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fg,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.multiply(qs),this}rotateOnWorldAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.premultiply(qs),this}rotateX(e){return this.rotateOnAxis(Hm,e)}rotateY(e){return this.rotateOnAxis(Gm,e)}rotateZ(e){return this.rotateOnAxis(Vm,e)}translateOnAxis(e,t){return Bm.copy(e).applyQuaternion(this.quaternion),this.position.add(Bm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hm,e)}translateY(e){return this.translateOnAxis(Gm,e)}translateZ(e){return this.translateOnAxis(Vm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?bl.copy(e):bl.set(e,t,i);const o=this.parent;this.updateWorldMatrix(!0,!1),ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(ta,bl,this.up):Qi.lookAt(bl,ta,this.up),this.quaternion.setFromRotationMatrix(Qi),o&&(Qi.extractRotation(o.matrixWorld),qs.setFromRotationMatrix(Qi),this.quaternion.premultiply(qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wm),$s.child=e,this.dispatchEvent($s),$s.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(B_),ad.child=e,this.dispatchEvent(ad),ad.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wm),$s.child=e,this.dispatchEvent($s),$s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,o=this.children.length;i<o;i++){const c=this.children[i].getObjectByProperty(e,t);if(c!==void 0)return c}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const o=this.children;for(let l=0,c=o.length;l<c;l++)o[l].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,e,k_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,O_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const o=this.children;for(let l=0,c=o.length;l<c;l++)o[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(u=>({boxInitialized:u.boxInitialized,boxMin:u.box.min.toArray(),boxMax:u.box.max.toArray(),sphereInitialized:u.sphereInitialized,sphereRadius:u.sphere.radius,sphereCenter:u.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function l(u,h){return u[h.uuid]===void 0&&(u[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const u=this.geometry.parameters;if(u!==void 0&&u.shapes!==void 0){const h=u.shapes;if(Array.isArray(h))for(let f=0,g=h.length;f<g;f++){const v=h[f];l(e.shapes,v)}else l(e.shapes,h)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const u=[];for(let h=0,f=this.material.length;h<f;h++)u.push(l(e.materials,this.material[h]));o.material=u}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let u=0;u<this.children.length;u++)o.children.push(this.children[u].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let u=0;u<this.animations.length;u++){const h=this.animations[u];o.animations.push(l(e.animations,h))}}if(t){const u=c(e.geometries),h=c(e.materials),f=c(e.textures),g=c(e.images),v=c(e.shapes),m=c(e.skeletons),M=c(e.animations),E=c(e.nodes);u.length>0&&(i.geometries=u),h.length>0&&(i.materials=h),f.length>0&&(i.textures=f),g.length>0&&(i.images=g),v.length>0&&(i.shapes=v),m.length>0&&(i.skeletons=m),M.length>0&&(i.animations=M),E.length>0&&(i.nodes=E)}return i.object=o,i;function c(u){const h=[];for(const f in u){const g=u[f];delete g.metadata,h.push(g)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const o=e.children[i];this.add(o.clone())}return this}}fn.DEFAULT_UP=new W(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ei=new W,Ji=new W,ld=new W,er=new W,Ks=new W,Zs=new W,Xm=new W,cd=new W,ud=new W,dd=new W,hd=new Ut,fd=new Ut,pd=new Ut;class wi{constructor(e=new W,t=new W,i=new W){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,o){o.subVectors(i,t),Ei.subVectors(e,t),o.cross(Ei);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,i,o,l){Ei.subVectors(o,t),Ji.subVectors(i,t),ld.subVectors(e,t);const c=Ei.dot(Ei),u=Ei.dot(Ji),h=Ei.dot(ld),f=Ji.dot(Ji),g=Ji.dot(ld),v=c*f-u*u;if(v===0)return l.set(0,0,0),null;const m=1/v,M=(f*h-u*g)*m,E=(c*g-u*h)*m;return l.set(1-M-E,E,M)}static containsPoint(e,t,i,o){return this.getBarycoord(e,t,i,o,er)===null?!1:er.x>=0&&er.y>=0&&er.x+er.y<=1}static getInterpolation(e,t,i,o,l,c,u,h){return this.getBarycoord(e,t,i,o,er)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(l,er.x),h.addScaledVector(c,er.y),h.addScaledVector(u,er.z),h)}static getInterpolatedAttribute(e,t,i,o,l,c){return hd.setScalar(0),fd.setScalar(0),pd.setScalar(0),hd.fromBufferAttribute(e,t),fd.fromBufferAttribute(e,i),pd.fromBufferAttribute(e,o),c.setScalar(0),c.addScaledVector(hd,l.x),c.addScaledVector(fd,l.y),c.addScaledVector(pd,l.z),c}static isFrontFacing(e,t,i,o){return Ei.subVectors(i,t),Ji.subVectors(e,t),Ei.cross(Ji).dot(o)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,o){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,i,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),Ei.cross(Ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return wi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return wi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,o,l){return wi.getInterpolation(e,this.a,this.b,this.c,t,i,o,l)}containsPoint(e){return wi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return wi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,o=this.b,l=this.c;let c,u;Ks.subVectors(o,i),Zs.subVectors(l,i),cd.subVectors(e,i);const h=Ks.dot(cd),f=Zs.dot(cd);if(h<=0&&f<=0)return t.copy(i);ud.subVectors(e,o);const g=Ks.dot(ud),v=Zs.dot(ud);if(g>=0&&v<=g)return t.copy(o);const m=h*v-g*f;if(m<=0&&h>=0&&g<=0)return c=h/(h-g),t.copy(i).addScaledVector(Ks,c);dd.subVectors(e,l);const M=Ks.dot(dd),E=Zs.dot(dd);if(E>=0&&M<=E)return t.copy(l);const w=M*f-h*E;if(w<=0&&f>=0&&E<=0)return u=f/(f-E),t.copy(i).addScaledVector(Zs,u);const y=g*E-M*v;if(y<=0&&v-g>=0&&M-E>=0)return Xm.subVectors(l,o),u=(v-g)/(v-g+(M-E)),t.copy(o).addScaledVector(Xm,u);const _=1/(y+w+m);return c=w*_,u=m*_,t.copy(i).addScaledVector(Ks,c).addScaledVector(Zs,u)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const pg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ur={h:0,s:0,l:0},Cl={h:0,s:0,l:0};function md(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class St{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.toWorkingColorSpace(this,t),this}setRGB(e,t,i,o=At.workingColorSpace){return this.r=e,this.g=t,this.b=i,At.toWorkingColorSpace(this,o),this}setHSL(e,t,i,o=At.workingColorSpace){if(e=w_(e,1),t=Gn(t,0,1),i=Gn(i,0,1),t===0)this.r=this.g=this.b=i;else{const l=i<=.5?i*(1+t):i+t-i*t,c=2*i-l;this.r=md(c,l,e+1/3),this.g=md(c,l,e),this.b=md(c,l,e-1/3)}return At.toWorkingColorSpace(this,o),this}setStyle(e,t=Yt){function i(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const c=o[1],u=o[2];switch(c){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return i(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return i(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return i(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],c=l.length;if(c===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(c===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yt){const i=pg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}copyLinearToSRGB(e){return this.r=lo(e.r),this.g=lo(e.g),this.b=lo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yt){return At.fromWorkingColorSpace(Tn.copy(this),e),Math.round(Gn(Tn.r*255,0,255))*65536+Math.round(Gn(Tn.g*255,0,255))*256+Math.round(Gn(Tn.b*255,0,255))}getHexString(e=Yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.fromWorkingColorSpace(Tn.copy(this),t);const i=Tn.r,o=Tn.g,l=Tn.b,c=Math.max(i,o,l),u=Math.min(i,o,l);let h,f;const g=(u+c)/2;if(u===c)h=0,f=0;else{const v=c-u;switch(f=g<=.5?v/(c+u):v/(2-c-u),c){case i:h=(o-l)/v+(o<l?6:0);break;case o:h=(l-i)/v+2;break;case l:h=(i-o)/v+4;break}h/=6}return e.h=h,e.s=f,e.l=g,e}getRGB(e,t=At.workingColorSpace){return At.fromWorkingColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=Yt){At.fromWorkingColorSpace(Tn.copy(this),e);const t=Tn.r,i=Tn.g,o=Tn.b;return e!==Yt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(o*255)})`}offsetHSL(e,t,i){return this.getHSL(Ur),this.setHSL(Ur.h+e,Ur.s+t,Ur.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ur),e.getHSL(Cl);const i=Qu(Ur.h,Cl.h,t),o=Qu(Ur.s,Cl.s,t),l=Qu(Ur.l,Cl.l,t);return this.setHSL(i,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*i+l[6]*o,this.g=l[1]*t+l[4]*i+l[7]*o,this.b=l[2]*t+l[5]*i+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Tn=new St;St.NAMES=pg;let H_=0;class xo extends vo{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:H_++}),this.uuid=da(),this.name="",this.blending=oo,this.side=Br,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fd,this.blendDst=kd,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=co,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gs,this.stencilZFail=Gs,this.stencilZPass=Gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(i):o&&o.isVector3&&i&&i.isVector3?o.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==oo&&(i.blending=this.blending),this.side!==Br&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Fd&&(i.blendSrc=this.blendSrc),this.blendDst!==kd&&(i.blendDst=this.blendDst),this.blendEquation!==us&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==co&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Cm&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Gs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Gs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function o(l){const c=[];for(const u in l){const h=l[u];delete h.metadata,c.push(h)}return c}if(t){const l=o(e.textures),c=o(e.images);l.length>0&&(i.textures=l),c.length>0&&(i.images=c)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const o=t.length;i=new Array(o);for(let l=0;l!==o;++l)i[l]=t[l].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class dn extends xo{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=q0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Qt=new W,Rl=new _t;class di{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Rm,this.updateRanges=[],this.gpuType=rr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[i+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Rl.fromBufferAttribute(this,t),Rl.applyMatrix3(e),this.setXY(t,Rl.x,Rl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Qo(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Hn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qo(t,this.array)),t}setX(e,t){return this.normalized&&(t=Hn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qo(t,this.array)),t}setY(e,t){return this.normalized&&(t=Hn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Hn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qo(t,this.array)),t}setW(e,t){return this.normalized&&(t=Hn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Hn(t,this.array),i=Hn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,o){return e*=this.itemSize,this.normalized&&(t=Hn(t,this.array),i=Hn(i,this.array),o=Hn(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=o,this}setXYZW(e,t,i,o,l){return e*=this.itemSize,this.normalized&&(t=Hn(t,this.array),i=Hn(i,this.array),o=Hn(o,this.array),l=Hn(l,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Rm&&(e.usage=this.usage),e}}class mg extends di{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class gg extends di{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Jt extends di{constructor(e,t,i){super(new Float32Array(e),t,i)}}let G_=0;const ai=new Vt,gd=new fn,Qs=new W,Kn=new fa,na=new fa,un=new W;class Wn extends vo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:G_++}),this.uuid=da(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(cg(e)?gg:mg)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const l=new dt().getNormalMatrix(e);i.applyNormalMatrix(l),i.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,t,i){return ai.makeTranslation(e,t,i),this.applyMatrix4(ai),this}scale(e,t,i){return ai.makeScale(e,t,i),this.applyMatrix4(ai),this}lookAt(e){return gd.lookAt(e),gd.updateMatrix(),this.applyMatrix4(gd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];i.push(c.x,c.y,c.z||0)}this.setAttribute("position",new Jt(i,3))}else{for(let i=0,o=t.count;i<o;i++){const l=e[i];t.setXYZ(i,l.x,l.y,l.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fa);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,o=t.length;i<o;i++){const l=t[i];Kn.setFromBufferAttribute(l),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cc);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){const i=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let l=0,c=t.length;l<c;l++){const u=t[l];na.setFromBufferAttribute(u),this.morphTargetsRelative?(un.addVectors(Kn.min,na.min),Kn.expandByPoint(un),un.addVectors(Kn.max,na.max),Kn.expandByPoint(un)):(Kn.expandByPoint(na.min),Kn.expandByPoint(na.max))}Kn.getCenter(i);let o=0;for(let l=0,c=e.count;l<c;l++)un.fromBufferAttribute(e,l),o=Math.max(o,i.distanceToSquared(un));if(t)for(let l=0,c=t.length;l<c;l++){const u=t[l],h=this.morphTargetsRelative;for(let f=0,g=u.count;f<g;f++)un.fromBufferAttribute(u,f),h&&(Qs.fromBufferAttribute(e,f),un.add(Qs)),o=Math.max(o,i.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,o=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new di(new Float32Array(4*i.count),4));const c=this.getAttribute("tangent"),u=[],h=[];for(let F=0;F<i.count;F++)u[F]=new W,h[F]=new W;const f=new W,g=new W,v=new W,m=new _t,M=new _t,E=new _t,w=new W,y=new W;function _(F,R,b){f.fromBufferAttribute(i,F),g.fromBufferAttribute(i,R),v.fromBufferAttribute(i,b),m.fromBufferAttribute(l,F),M.fromBufferAttribute(l,R),E.fromBufferAttribute(l,b),g.sub(f),v.sub(f),M.sub(m),E.sub(m);const O=1/(M.x*E.y-E.x*M.y);isFinite(O)&&(w.copy(g).multiplyScalar(E.y).addScaledVector(v,-M.y).multiplyScalar(O),y.copy(v).multiplyScalar(M.x).addScaledVector(g,-E.x).multiplyScalar(O),u[F].add(w),u[R].add(w),u[b].add(w),h[F].add(y),h[R].add(y),h[b].add(y))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let F=0,R=P.length;F<R;++F){const b=P[F],O=b.start,Z=b.count;for(let K=O,se=O+Z;K<se;K+=3)_(e.getX(K+0),e.getX(K+1),e.getX(K+2))}const A=new W,S=new W,z=new W,N=new W;function D(F){z.fromBufferAttribute(o,F),N.copy(z);const R=u[F];A.copy(R),A.sub(z.multiplyScalar(z.dot(R))).normalize(),S.crossVectors(N,R);const O=S.dot(h[F])<0?-1:1;c.setXYZW(F,A.x,A.y,A.z,O)}for(let F=0,R=P.length;F<R;++F){const b=P[F],O=b.start,Z=b.count;for(let K=O,se=O+Z;K<se;K+=3)D(e.getX(K+0)),D(e.getX(K+1)),D(e.getX(K+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new di(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let m=0,M=i.count;m<M;m++)i.setXYZ(m,0,0,0);const o=new W,l=new W,c=new W,u=new W,h=new W,f=new W,g=new W,v=new W;if(e)for(let m=0,M=e.count;m<M;m+=3){const E=e.getX(m+0),w=e.getX(m+1),y=e.getX(m+2);o.fromBufferAttribute(t,E),l.fromBufferAttribute(t,w),c.fromBufferAttribute(t,y),g.subVectors(c,l),v.subVectors(o,l),g.cross(v),u.fromBufferAttribute(i,E),h.fromBufferAttribute(i,w),f.fromBufferAttribute(i,y),u.add(g),h.add(g),f.add(g),i.setXYZ(E,u.x,u.y,u.z),i.setXYZ(w,h.x,h.y,h.z),i.setXYZ(y,f.x,f.y,f.z)}else for(let m=0,M=t.count;m<M;m+=3)o.fromBufferAttribute(t,m+0),l.fromBufferAttribute(t,m+1),c.fromBufferAttribute(t,m+2),g.subVectors(c,l),v.subVectors(o,l),g.cross(v),i.setXYZ(m+0,g.x,g.y,g.z),i.setXYZ(m+1,g.x,g.y,g.z),i.setXYZ(m+2,g.x,g.y,g.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(u,h){const f=u.array,g=u.itemSize,v=u.normalized,m=new f.constructor(h.length*g);let M=0,E=0;for(let w=0,y=h.length;w<y;w++){u.isInterleavedBufferAttribute?M=h[w]*u.data.stride+u.offset:M=h[w]*g;for(let _=0;_<g;_++)m[E++]=f[M++]}return new di(m,g,v)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Wn,i=this.index.array,o=this.attributes;for(const u in o){const h=o[u],f=e(h,i);t.setAttribute(u,f)}const l=this.morphAttributes;for(const u in l){const h=[],f=l[u];for(let g=0,v=f.length;g<v;g++){const m=f[g],M=e(m,i);h.push(M)}t.morphAttributes[u]=h}t.morphTargetsRelative=this.morphTargetsRelative;const c=this.groups;for(let u=0,h=c.length;u<h;u++){const f=c[u];t.addGroup(f.start,f.count,f.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const f in h)h[f]!==void 0&&(e[f]=h[f]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const h in i){const f=i[h];e.data.attributes[h]=f.toJSON(e.data)}const o={};let l=!1;for(const h in this.morphAttributes){const f=this.morphAttributes[h],g=[];for(let v=0,m=f.length;v<m;v++){const M=f[v];g.push(M.toJSON(e.data))}g.length>0&&(o[h]=g,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const c=this.groups;c.length>0&&(e.data.groups=JSON.parse(JSON.stringify(c)));const u=this.boundingSphere;return u!==null&&(e.data.boundingSphere={center:u.center.toArray(),radius:u.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const o=e.attributes;for(const f in o){const g=o[f];this.setAttribute(f,g.clone(t))}const l=e.morphAttributes;for(const f in l){const g=[],v=l[f];for(let m=0,M=v.length;m<M;m++)g.push(v[m].clone(t));this.morphAttributes[f]=g}this.morphTargetsRelative=e.morphTargetsRelative;const c=e.groups;for(let f=0,g=c.length;f<g;f++){const v=c[f];this.addGroup(v.start,v.count,v.materialIndex)}const u=e.boundingBox;u!==null&&(this.boundingBox=u.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const jm=new Vt,rs=new hg,Pl=new cc,Ym=new W,Ll=new W,Dl=new W,Nl=new W,vd=new W,Il=new W,qm=new W,Ul=new W;class rt extends fn{constructor(e=new Wn,t=new dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const o=t[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=o.length;l<c;l++){const u=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=l}}}}getVertexPosition(e,t){const i=this.geometry,o=i.attributes.position,l=i.morphAttributes.position,c=i.morphTargetsRelative;t.fromBufferAttribute(o,e);const u=this.morphTargetInfluences;if(l&&u){Il.set(0,0,0);for(let h=0,f=l.length;h<f;h++){const g=u[h],v=l[h];g!==0&&(vd.fromBufferAttribute(v,e),c?Il.addScaledVector(vd,g):Il.addScaledVector(vd.sub(t),g))}t.add(Il)}return t}raycast(e,t){const i=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Pl.copy(i.boundingSphere),Pl.applyMatrix4(l),rs.copy(e.ray).recast(e.near),!(Pl.containsPoint(rs.origin)===!1&&(rs.intersectSphere(Pl,Ym)===null||rs.origin.distanceToSquared(Ym)>(e.far-e.near)**2))&&(jm.copy(l).invert(),rs.copy(e.ray).applyMatrix4(jm),!(i.boundingBox!==null&&rs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,rs)))}_computeIntersections(e,t,i){let o;const l=this.geometry,c=this.material,u=l.index,h=l.attributes.position,f=l.attributes.uv,g=l.attributes.uv1,v=l.attributes.normal,m=l.groups,M=l.drawRange;if(u!==null)if(Array.isArray(c))for(let E=0,w=m.length;E<w;E++){const y=m[E],_=c[y.materialIndex],P=Math.max(y.start,M.start),A=Math.min(u.count,Math.min(y.start+y.count,M.start+M.count));for(let S=P,z=A;S<z;S+=3){const N=u.getX(S),D=u.getX(S+1),F=u.getX(S+2);o=zl(this,_,e,i,f,g,v,N,D,F),o&&(o.faceIndex=Math.floor(S/3),o.face.materialIndex=y.materialIndex,t.push(o))}}else{const E=Math.max(0,M.start),w=Math.min(u.count,M.start+M.count);for(let y=E,_=w;y<_;y+=3){const P=u.getX(y),A=u.getX(y+1),S=u.getX(y+2);o=zl(this,c,e,i,f,g,v,P,A,S),o&&(o.faceIndex=Math.floor(y/3),t.push(o))}}else if(h!==void 0)if(Array.isArray(c))for(let E=0,w=m.length;E<w;E++){const y=m[E],_=c[y.materialIndex],P=Math.max(y.start,M.start),A=Math.min(h.count,Math.min(y.start+y.count,M.start+M.count));for(let S=P,z=A;S<z;S+=3){const N=S,D=S+1,F=S+2;o=zl(this,_,e,i,f,g,v,N,D,F),o&&(o.faceIndex=Math.floor(S/3),o.face.materialIndex=y.materialIndex,t.push(o))}}else{const E=Math.max(0,M.start),w=Math.min(h.count,M.start+M.count);for(let y=E,_=w;y<_;y+=3){const P=y,A=y+1,S=y+2;o=zl(this,c,e,i,f,g,v,P,A,S),o&&(o.faceIndex=Math.floor(y/3),t.push(o))}}}}function V_(s,e,t,i,o,l,c,u){let h;if(e.side===Ln?h=i.intersectTriangle(c,l,o,!0,u):h=i.intersectTriangle(o,l,c,e.side===Br,u),h===null)return null;Ul.copy(u),Ul.applyMatrix4(s.matrixWorld);const f=t.ray.origin.distanceTo(Ul);return f<t.near||f>t.far?null:{distance:f,point:Ul.clone(),object:s}}function zl(s,e,t,i,o,l,c,u,h,f){s.getVertexPosition(u,Ll),s.getVertexPosition(h,Dl),s.getVertexPosition(f,Nl);const g=V_(s,e,t,i,Ll,Dl,Nl,qm);if(g){const v=new W;wi.getBarycoord(qm,Ll,Dl,Nl,v),o&&(g.uv=wi.getInterpolatedAttribute(o,u,h,f,v,new _t)),l&&(g.uv1=wi.getInterpolatedAttribute(l,u,h,f,v,new _t)),c&&(g.normal=wi.getInterpolatedAttribute(c,u,h,f,v,new W),g.normal.dot(i.direction)>0&&g.normal.multiplyScalar(-1));const m={a:u,b:h,c:f,normal:new W,materialIndex:0};wi.getNormal(Ll,Dl,Nl,m.normal),g.face=m,g.barycoord=v}return g}class Gt extends Wn{constructor(e=1,t=1,i=1,o=1,l=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:o,heightSegments:l,depthSegments:c};const u=this;o=Math.floor(o),l=Math.floor(l),c=Math.floor(c);const h=[],f=[],g=[],v=[];let m=0,M=0;E("z","y","x",-1,-1,i,t,e,c,l,0),E("z","y","x",1,-1,i,t,-e,c,l,1),E("x","z","y",1,1,e,i,t,o,c,2),E("x","z","y",1,-1,e,i,-t,o,c,3),E("x","y","z",1,-1,e,t,i,o,l,4),E("x","y","z",-1,-1,e,t,-i,o,l,5),this.setIndex(h),this.setAttribute("position",new Jt(f,3)),this.setAttribute("normal",new Jt(g,3)),this.setAttribute("uv",new Jt(v,2));function E(w,y,_,P,A,S,z,N,D,F,R){const b=S/D,O=z/F,Z=S/2,K=z/2,se=N/2,de=D+1,le=F+1;let he=0,G=0;const oe=new W;for(let ce=0;ce<le;ce++){const B=ce*O-K;for(let te=0;te<de;te++){const ze=te*b-Z;oe[w]=ze*P,oe[y]=B*A,oe[_]=se,f.push(oe.x,oe.y,oe.z),oe[w]=0,oe[y]=0,oe[_]=N>0?1:-1,g.push(oe.x,oe.y,oe.z),v.push(te/D),v.push(1-ce/F),he+=1}}for(let ce=0;ce<F;ce++)for(let B=0;B<D;B++){const te=m+B+de*ce,ze=m+B+de*(ce+1),ee=m+(B+1)+de*(ce+1),fe=m+(B+1)+de*ce;h.push(te,ze,fe),h.push(ze,ee,fe),G+=6}u.addGroup(M,G,R),M+=G,m+=he}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function mo(s){const e={};for(const t in s){e[t]={};for(const i in s[t]){const o=s[t][i];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=o.clone():Array.isArray(o)?e[t][i]=o.slice():e[t][i]=o}}return e}function Pn(s){const e={};for(let t=0;t<s.length;t++){const i=mo(s[t]);for(const o in i)e[o]=i[o]}return e}function W_(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function vg(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}const X_={clone:mo,merge:Pn};var j_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Y_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Hr extends xo{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=j_,this.fragmentShader=Y_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mo(e.uniforms),this.uniformsGroups=W_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const c=this.uniforms[o].value;c&&c.isTexture?t.uniforms[o]={type:"t",value:c.toJSON(e).uuid}:c&&c.isColor?t.uniforms[o]={type:"c",value:c.getHex()}:c&&c.isVector2?t.uniforms[o]={type:"v2",value:c.toArray()}:c&&c.isVector3?t.uniforms[o]={type:"v3",value:c.toArray()}:c&&c.isVector4?t.uniforms[o]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?t.uniforms[o]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?t.uniforms[o]={type:"m4",value:c.toArray()}:t.uniforms[o]={value:c}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const o in this.extensions)this.extensions[o]===!0&&(i[o]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class xg extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=sr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const zr=new W,$m=new _t,Km=new _t;class Vn extends xg{constructor(e=50,t=1,i=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Mh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Zu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Mh*2*Math.atan(Math.tan(Zu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){zr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zr.x,zr.y).multiplyScalar(-e/zr.z),zr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zr.x,zr.y).multiplyScalar(-e/zr.z)}getViewSize(e,t){return this.getViewBounds(e,$m,Km),t.subVectors(Km,$m)}setViewOffset(e,t,i,o,l,c){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=o,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Zu*.5*this.fov)/this.zoom,i=2*t,o=this.aspect*i,l=-.5*o;const c=this.view;if(this.view!==null&&this.view.enabled){const h=c.fullWidth,f=c.fullHeight;l+=c.offsetX*o/h,t-=c.offsetY*i/f,o*=c.width/h,i*=c.height/f}const u=this.filmOffset;u!==0&&(l+=e*u/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Js=-90,eo=1;class q_ extends fn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Vn(Js,eo,e,t);o.layers=this.layers,this.add(o);const l=new Vn(Js,eo,e,t);l.layers=this.layers,this.add(l);const c=new Vn(Js,eo,e,t);c.layers=this.layers,this.add(c);const u=new Vn(Js,eo,e,t);u.layers=this.layers,this.add(u);const h=new Vn(Js,eo,e,t);h.layers=this.layers,this.add(h);const f=new Vn(Js,eo,e,t);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,o,l,c,u,h]=t;for(const f of t)this.remove(f);if(e===sr)i.up.set(0,1,0),i.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),u.up.set(0,1,0),u.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===nc)i.up.set(0,-1,0),i.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),u.up.set(0,-1,0),u.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const f of t)this.add(f),f.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,c,u,h,f,g]=this.children,v=e.getRenderTarget(),m=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const w=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,o),e.render(t,l),e.setRenderTarget(i,1,o),e.render(t,c),e.setRenderTarget(i,2,o),e.render(t,u),e.setRenderTarget(i,3,o),e.render(t,h),e.setRenderTarget(i,4,o),e.render(t,f),i.texture.generateMipmaps=w,e.setRenderTarget(i,5,o),e.render(t,g),e.setRenderTarget(v,m,M),e.xr.enabled=E,i.texture.needsPMREMUpdate=!0}}class _g extends Dn{constructor(e,t,i,o,l,c,u,h,f,g){e=e!==void 0?e:[],t=t!==void 0?t:uo,super(e,t,i,o,l,c,u,h,f,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class $_ extends gs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},o=[i,i,i,i,i,i];this.texture=new _g(o,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Fi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Gt(5,5,5),l=new Hr({name:"CubemapFromEquirect",uniforms:mo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ln,blending:kr});l.uniforms.tEquirect.value=t;const c=new rt(o,l),u=t.minFilter;return t.minFilter===fs&&(t.minFilter=Fi),new q_(1,10,this).update(e,c),t.minFilter=u,c.geometry.dispose(),c.material.dispose(),this}clear(e,t,i,o){const l=e.getRenderTarget();for(let c=0;c<6;c++)e.setRenderTarget(this,c),e.clear(t,i,o);e.setRenderTarget(l)}}const xd=new W,K_=new W,Z_=new dt;class ls{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,o){return this.normal.set(e,t,i),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const o=xd.subVectors(i,t).cross(K_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(xd),o=this.normal.dot(i);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/o;return l<0||l>1?null:t.copy(e.start).addScaledVector(i,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Z_.getNormalMatrix(e),o=this.coplanarPoint(xd).applyMatrix4(e),l=this.normal.applyMatrix3(i).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ss=new cc,Fl=new W;class Ih{constructor(e=new ls,t=new ls,i=new ls,o=new ls,l=new ls,c=new ls){this.planes=[e,t,i,o,l,c]}set(e,t,i,o,l,c){const u=this.planes;return u[0].copy(e),u[1].copy(t),u[2].copy(i),u[3].copy(o),u[4].copy(l),u[5].copy(c),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=sr){const i=this.planes,o=e.elements,l=o[0],c=o[1],u=o[2],h=o[3],f=o[4],g=o[5],v=o[6],m=o[7],M=o[8],E=o[9],w=o[10],y=o[11],_=o[12],P=o[13],A=o[14],S=o[15];if(i[0].setComponents(h-l,m-f,y-M,S-_).normalize(),i[1].setComponents(h+l,m+f,y+M,S+_).normalize(),i[2].setComponents(h+c,m+g,y+E,S+P).normalize(),i[3].setComponents(h-c,m-g,y-E,S-P).normalize(),i[4].setComponents(h-u,m-v,y-w,S-A).normalize(),t===sr)i[5].setComponents(h+u,m+v,y+w,S+A).normalize();else if(t===nc)i[5].setComponents(u,v,w,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(e){return ss.center.set(0,0,0),ss.radius=.7071067811865476,ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(e){const t=this.planes,i=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(i)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const o=t[i];if(Fl.x=o.normal.x>0?e.max.x:e.min.x,Fl.y=o.normal.y>0?e.max.y:e.min.y,Fl.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Fl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function yg(){let s=null,e=!1,t=null,i=null;function o(l,c){t(l,c),i=s.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(i=s.requestAnimationFrame(o),e=!0)},stop:function(){s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function Q_(s){const e=new WeakMap;function t(u,h){const f=u.array,g=u.usage,v=f.byteLength,m=s.createBuffer();s.bindBuffer(h,m),s.bufferData(h,f,g),u.onUploadCallback();let M;if(f instanceof Float32Array)M=s.FLOAT;else if(f instanceof Uint16Array)u.isFloat16BufferAttribute?M=s.HALF_FLOAT:M=s.UNSIGNED_SHORT;else if(f instanceof Int16Array)M=s.SHORT;else if(f instanceof Uint32Array)M=s.UNSIGNED_INT;else if(f instanceof Int32Array)M=s.INT;else if(f instanceof Int8Array)M=s.BYTE;else if(f instanceof Uint8Array)M=s.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)M=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:m,type:M,bytesPerElement:f.BYTES_PER_ELEMENT,version:u.version,size:v}}function i(u,h,f){const g=h.array,v=h.updateRanges;if(s.bindBuffer(f,u),v.length===0)s.bufferSubData(f,0,g);else{v.sort((M,E)=>M.start-E.start);let m=0;for(let M=1;M<v.length;M++){const E=v[m],w=v[M];w.start<=E.start+E.count+1?E.count=Math.max(E.count,w.start+w.count-E.start):(++m,v[m]=w)}v.length=m+1;for(let M=0,E=v.length;M<E;M++){const w=v[M];s.bufferSubData(f,w.start*g.BYTES_PER_ELEMENT,g,w.start,w.count)}h.clearUpdateRanges()}h.onUploadCallback()}function o(u){return u.isInterleavedBufferAttribute&&(u=u.data),e.get(u)}function l(u){u.isInterleavedBufferAttribute&&(u=u.data);const h=e.get(u);h&&(s.deleteBuffer(h.buffer),e.delete(u))}function c(u,h){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){const g=e.get(u);(!g||g.version<u.version)&&e.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}const f=e.get(u);if(f===void 0)e.set(u,t(u,h));else if(f.version<u.version){if(f.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,u,h),f.version=u.version}}return{get:o,remove:l,update:c}}class ci extends Wn{constructor(e=1,t=1,i=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:o};const l=e/2,c=t/2,u=Math.floor(i),h=Math.floor(o),f=u+1,g=h+1,v=e/u,m=t/h,M=[],E=[],w=[],y=[];for(let _=0;_<g;_++){const P=_*m-c;for(let A=0;A<f;A++){const S=A*v-l;E.push(S,-P,0),w.push(0,0,1),y.push(A/u),y.push(1-_/h)}}for(let _=0;_<h;_++)for(let P=0;P<u;P++){const A=P+f*_,S=P+f*(_+1),z=P+1+f*(_+1),N=P+1+f*_;M.push(A,S,N),M.push(S,z,N)}this.setIndex(M),this.setAttribute("position",new Jt(E,3)),this.setAttribute("normal",new Jt(w,3)),this.setAttribute("uv",new Jt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ci(e.width,e.height,e.widthSegments,e.heightSegments)}}var J_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ey=`#ifdef USE_ALPHAHASH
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
#endif`,ty=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ny=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,iy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ry=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sy=`#ifdef USE_AOMAP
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
#endif`,oy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ay=`#ifdef USE_BATCHING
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
#endif`,ly=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hy=`#ifdef USE_IRIDESCENCE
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
#endif`,fy=`#ifdef USE_BUMPMAP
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
#endif`,py=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,my=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_y=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,yy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,My=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Sy=`#define PI 3.141592653589793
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
} // validated`,Ey=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wy=`vec3 transformedNormal = objectNormal;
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
#endif`,Ty=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ay=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,by=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ry="gl_FragColor = linearToOutputTexel( gl_FragColor );",Py=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ly=`#ifdef USE_ENVMAP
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
#endif`,Dy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ny=`#ifdef USE_ENVMAP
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
#endif`,Iy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Uy=`#ifdef USE_ENVMAP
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
#endif`,zy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ky=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Oy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,By=`#ifdef USE_GRADIENTMAP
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
}`,Hy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wy=`uniform bool receiveShadow;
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
#endif`,Xy=`#ifdef USE_ENVMAP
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
#endif`,jy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$y=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ky=`PhysicalMaterial material;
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
#endif`,Zy=`struct PhysicalMaterial {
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
}`,Qy=`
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
#endif`,Jy=`#if defined( RE_IndirectDiffuse )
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
#endif`,eM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tM=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nM=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iM=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rM=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,oM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,aM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lM=`#if defined( USE_POINTS_UV )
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
#endif`,cM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pM=`#ifdef USE_MORPHTARGETS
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
#endif`,mM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_M=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,MM=`#ifdef USE_NORMALMAP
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
#endif`,SM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,EM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,TM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,AM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,CM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,RM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,PM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,LM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,DM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,NM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,IM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,UM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,FM=`float getShadowMask() {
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
}`,kM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,OM=`#ifdef USE_SKINNING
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
#endif`,BM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,HM=`#ifdef USE_SKINNING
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
#endif`,GM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,VM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,WM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,XM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jM=`#ifdef USE_TRANSMISSION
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
#endif`,YM=`#ifdef USE_TRANSMISSION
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
#endif`,qM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$M=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,KM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ZM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const QM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,JM=`uniform sampler2D t2D;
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
}`,e1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,n1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r1=`#include <common>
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
}`,s1=`#if DEPTH_PACKING == 3200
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
}`,o1=`#define DISTANCE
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
}`,a1=`#define DISTANCE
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
}`,l1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,c1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u1=`uniform float scale;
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
}`,d1=`uniform vec3 diffuse;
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
}`,h1=`#include <common>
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
}`,f1=`uniform vec3 diffuse;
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
}`,p1=`#define LAMBERT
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
}`,m1=`#define LAMBERT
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
}`,g1=`#define MATCAP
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
}`,v1=`#define MATCAP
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
}`,x1=`#define NORMAL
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
}`,_1=`#define NORMAL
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
}`,y1=`#define PHONG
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
}`,M1=`#define PHONG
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
}`,S1=`#define STANDARD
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
}`,E1=`#define STANDARD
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
}`,w1=`#define TOON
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
}`,T1=`#define TOON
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
}`,A1=`uniform float size;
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
}`,b1=`uniform vec3 diffuse;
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
}`,C1=`#include <common>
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
}`,R1=`uniform vec3 color;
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
}`,P1=`uniform float rotation;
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
}`,L1=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:J_,alphahash_pars_fragment:ey,alphamap_fragment:ty,alphamap_pars_fragment:ny,alphatest_fragment:iy,alphatest_pars_fragment:ry,aomap_fragment:sy,aomap_pars_fragment:oy,batching_pars_vertex:ay,batching_vertex:ly,begin_vertex:cy,beginnormal_vertex:uy,bsdfs:dy,iridescence_fragment:hy,bumpmap_pars_fragment:fy,clipping_planes_fragment:py,clipping_planes_pars_fragment:my,clipping_planes_pars_vertex:gy,clipping_planes_vertex:vy,color_fragment:xy,color_pars_fragment:_y,color_pars_vertex:yy,color_vertex:My,common:Sy,cube_uv_reflection_fragment:Ey,defaultnormal_vertex:wy,displacementmap_pars_vertex:Ty,displacementmap_vertex:Ay,emissivemap_fragment:by,emissivemap_pars_fragment:Cy,colorspace_fragment:Ry,colorspace_pars_fragment:Py,envmap_fragment:Ly,envmap_common_pars_fragment:Dy,envmap_pars_fragment:Ny,envmap_pars_vertex:Iy,envmap_physical_pars_fragment:Xy,envmap_vertex:Uy,fog_vertex:zy,fog_pars_vertex:Fy,fog_fragment:ky,fog_pars_fragment:Oy,gradientmap_pars_fragment:By,lightmap_pars_fragment:Hy,lights_lambert_fragment:Gy,lights_lambert_pars_fragment:Vy,lights_pars_begin:Wy,lights_toon_fragment:jy,lights_toon_pars_fragment:Yy,lights_phong_fragment:qy,lights_phong_pars_fragment:$y,lights_physical_fragment:Ky,lights_physical_pars_fragment:Zy,lights_fragment_begin:Qy,lights_fragment_maps:Jy,lights_fragment_end:eM,logdepthbuf_fragment:tM,logdepthbuf_pars_fragment:nM,logdepthbuf_pars_vertex:iM,logdepthbuf_vertex:rM,map_fragment:sM,map_pars_fragment:oM,map_particle_fragment:aM,map_particle_pars_fragment:lM,metalnessmap_fragment:cM,metalnessmap_pars_fragment:uM,morphinstance_vertex:dM,morphcolor_vertex:hM,morphnormal_vertex:fM,morphtarget_pars_vertex:pM,morphtarget_vertex:mM,normal_fragment_begin:gM,normal_fragment_maps:vM,normal_pars_fragment:xM,normal_pars_vertex:_M,normal_vertex:yM,normalmap_pars_fragment:MM,clearcoat_normal_fragment_begin:SM,clearcoat_normal_fragment_maps:EM,clearcoat_pars_fragment:wM,iridescence_pars_fragment:TM,opaque_fragment:AM,packing:bM,premultiplied_alpha_fragment:CM,project_vertex:RM,dithering_fragment:PM,dithering_pars_fragment:LM,roughnessmap_fragment:DM,roughnessmap_pars_fragment:NM,shadowmap_pars_fragment:IM,shadowmap_pars_vertex:UM,shadowmap_vertex:zM,shadowmask_pars_fragment:FM,skinbase_vertex:kM,skinning_pars_vertex:OM,skinning_vertex:BM,skinnormal_vertex:HM,specularmap_fragment:GM,specularmap_pars_fragment:VM,tonemapping_fragment:WM,tonemapping_pars_fragment:XM,transmission_fragment:jM,transmission_pars_fragment:YM,uv_pars_fragment:qM,uv_pars_vertex:$M,uv_vertex:KM,worldpos_vertex:ZM,background_vert:QM,background_frag:JM,backgroundCube_vert:e1,backgroundCube_frag:t1,cube_vert:n1,cube_frag:i1,depth_vert:r1,depth_frag:s1,distanceRGBA_vert:o1,distanceRGBA_frag:a1,equirect_vert:l1,equirect_frag:c1,linedashed_vert:u1,linedashed_frag:d1,meshbasic_vert:h1,meshbasic_frag:f1,meshlambert_vert:p1,meshlambert_frag:m1,meshmatcap_vert:g1,meshmatcap_frag:v1,meshnormal_vert:x1,meshnormal_frag:_1,meshphong_vert:y1,meshphong_frag:M1,meshphysical_vert:S1,meshphysical_frag:E1,meshtoon_vert:w1,meshtoon_frag:T1,points_vert:A1,points_frag:b1,shadow_vert:C1,shadow_frag:R1,sprite_vert:P1,sprite_frag:L1},Le={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},Ui={basic:{uniforms:Pn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:Pn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new St(0)}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:Pn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:Pn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:Pn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new St(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:Pn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:Pn([Le.points,Le.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:Pn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:Pn([Le.common,Le.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:Pn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:Pn([Le.sprite,Le.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distanceRGBA:{uniforms:Pn([Le.common,Le.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distanceRGBA_vert,fragmentShader:ht.distanceRGBA_frag},shadow:{uniforms:Pn([Le.lights,Le.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};Ui.physical={uniforms:Pn([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};const kl={r:0,b:0,g:0},os=new hn,D1=new Vt;function N1(s,e,t,i,o,l,c){const u=new St(0);let h=l===!0?0:1,f,g,v=null,m=0,M=null;function E(P){let A=P.isScene===!0?P.background:null;return A&&A.isTexture&&(A=(P.backgroundBlurriness>0?t:e).get(A)),A}function w(P){let A=!1;const S=E(P);S===null?_(u,h):S&&S.isColor&&(_(S,1),A=!0);const z=s.xr.getEnvironmentBlendMode();z==="additive"?i.buffers.color.setClear(0,0,0,1,c):z==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,c),(s.autoClear||A)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(P,A){const S=E(A);S&&(S.isCubeTexture||S.mapping===ac)?(g===void 0&&(g=new rt(new Gt(1,1,1),new Hr({name:"BackgroundCubeMaterial",uniforms:mo(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(z,N,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(g)),os.copy(A.backgroundRotation),os.x*=-1,os.y*=-1,os.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),g.material.uniforms.envMap.value=S,g.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(D1.makeRotationFromEuler(os)),g.material.toneMapped=At.getTransfer(S.colorSpace)!==It,(v!==S||m!==S.version||M!==s.toneMapping)&&(g.material.needsUpdate=!0,v=S,m=S.version,M=s.toneMapping),g.layers.enableAll(),P.unshift(g,g.geometry,g.material,0,0,null)):S&&S.isTexture&&(f===void 0&&(f=new rt(new ci(2,2),new Hr({name:"BackgroundMaterial",uniforms:mo(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:Br,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(f)),f.material.uniforms.t2D.value=S,f.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,f.material.toneMapped=At.getTransfer(S.colorSpace)!==It,S.matrixAutoUpdate===!0&&S.updateMatrix(),f.material.uniforms.uvTransform.value.copy(S.matrix),(v!==S||m!==S.version||M!==s.toneMapping)&&(f.material.needsUpdate=!0,v=S,m=S.version,M=s.toneMapping),f.layers.enableAll(),P.unshift(f,f.geometry,f.material,0,0,null))}function _(P,A){P.getRGB(kl,vg(s)),i.buffers.color.setClear(kl.r,kl.g,kl.b,A,c)}return{getClearColor:function(){return u},setClearColor:function(P,A=1){u.set(P),h=A,_(u,h)},getClearAlpha:function(){return h},setClearAlpha:function(P){h=P,_(u,h)},render:w,addToRenderList:y}}function I1(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},o=m(null);let l=o,c=!1;function u(b,O,Z,K,se){let de=!1;const le=v(K,Z,O);l!==le&&(l=le,f(l.object)),de=M(b,K,Z,se),de&&E(b,K,Z,se),se!==null&&e.update(se,s.ELEMENT_ARRAY_BUFFER),(de||c)&&(c=!1,S(b,O,Z,K),se!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(se).buffer))}function h(){return s.createVertexArray()}function f(b){return s.bindVertexArray(b)}function g(b){return s.deleteVertexArray(b)}function v(b,O,Z){const K=Z.wireframe===!0;let se=i[b.id];se===void 0&&(se={},i[b.id]=se);let de=se[O.id];de===void 0&&(de={},se[O.id]=de);let le=de[K];return le===void 0&&(le=m(h()),de[K]=le),le}function m(b){const O=[],Z=[],K=[];for(let se=0;se<t;se++)O[se]=0,Z[se]=0,K[se]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:Z,attributeDivisors:K,object:b,attributes:{},index:null}}function M(b,O,Z,K){const se=l.attributes,de=O.attributes;let le=0;const he=Z.getAttributes();for(const G in he)if(he[G].location>=0){const ce=se[G];let B=de[G];if(B===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(B=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(B=b.instanceColor)),ce===void 0||ce.attribute!==B||B&&ce.data!==B.data)return!0;le++}return l.attributesNum!==le||l.index!==K}function E(b,O,Z,K){const se={},de=O.attributes;let le=0;const he=Z.getAttributes();for(const G in he)if(he[G].location>=0){let ce=de[G];ce===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(ce=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(ce=b.instanceColor));const B={};B.attribute=ce,ce&&ce.data&&(B.data=ce.data),se[G]=B,le++}l.attributes=se,l.attributesNum=le,l.index=K}function w(){const b=l.newAttributes;for(let O=0,Z=b.length;O<Z;O++)b[O]=0}function y(b){_(b,0)}function _(b,O){const Z=l.newAttributes,K=l.enabledAttributes,se=l.attributeDivisors;Z[b]=1,K[b]===0&&(s.enableVertexAttribArray(b),K[b]=1),se[b]!==O&&(s.vertexAttribDivisor(b,O),se[b]=O)}function P(){const b=l.newAttributes,O=l.enabledAttributes;for(let Z=0,K=O.length;Z<K;Z++)O[Z]!==b[Z]&&(s.disableVertexAttribArray(Z),O[Z]=0)}function A(b,O,Z,K,se,de,le){le===!0?s.vertexAttribIPointer(b,O,Z,se,de):s.vertexAttribPointer(b,O,Z,K,se,de)}function S(b,O,Z,K){w();const se=K.attributes,de=Z.getAttributes(),le=O.defaultAttributeValues;for(const he in de){const G=de[he];if(G.location>=0){let oe=se[he];if(oe===void 0&&(he==="instanceMatrix"&&b.instanceMatrix&&(oe=b.instanceMatrix),he==="instanceColor"&&b.instanceColor&&(oe=b.instanceColor)),oe!==void 0){const ce=oe.normalized,B=oe.itemSize,te=e.get(oe);if(te===void 0)continue;const ze=te.buffer,ee=te.type,fe=te.bytesPerElement,Se=ee===s.INT||ee===s.UNSIGNED_INT||oe.gpuType===Ch;if(oe.isInterleavedBufferAttribute){const xe=oe.data,Ce=xe.stride,Fe=oe.offset;if(xe.isInstancedInterleavedBuffer){for(let $e=0;$e<G.locationSize;$e++)_(G.location+$e,xe.meshPerAttribute);b.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let $e=0;$e<G.locationSize;$e++)y(G.location+$e);s.bindBuffer(s.ARRAY_BUFFER,ze);for(let $e=0;$e<G.locationSize;$e++)A(G.location+$e,B/G.locationSize,ee,ce,Ce*fe,(Fe+B/G.locationSize*$e)*fe,Se)}else{if(oe.isInstancedBufferAttribute){for(let xe=0;xe<G.locationSize;xe++)_(G.location+xe,oe.meshPerAttribute);b.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let xe=0;xe<G.locationSize;xe++)y(G.location+xe);s.bindBuffer(s.ARRAY_BUFFER,ze);for(let xe=0;xe<G.locationSize;xe++)A(G.location+xe,B/G.locationSize,ee,ce,B*fe,B/G.locationSize*xe*fe,Se)}}else if(le!==void 0){const ce=le[he];if(ce!==void 0)switch(ce.length){case 2:s.vertexAttrib2fv(G.location,ce);break;case 3:s.vertexAttrib3fv(G.location,ce);break;case 4:s.vertexAttrib4fv(G.location,ce);break;default:s.vertexAttrib1fv(G.location,ce)}}}}P()}function z(){F();for(const b in i){const O=i[b];for(const Z in O){const K=O[Z];for(const se in K)g(K[se].object),delete K[se];delete O[Z]}delete i[b]}}function N(b){if(i[b.id]===void 0)return;const O=i[b.id];for(const Z in O){const K=O[Z];for(const se in K)g(K[se].object),delete K[se];delete O[Z]}delete i[b.id]}function D(b){for(const O in i){const Z=i[O];if(Z[b.id]===void 0)continue;const K=Z[b.id];for(const se in K)g(K[se].object),delete K[se];delete Z[b.id]}}function F(){R(),c=!0,l!==o&&(l=o,f(l.object))}function R(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:u,reset:F,resetDefaultState:R,dispose:z,releaseStatesOfGeometry:N,releaseStatesOfProgram:D,initAttributes:w,enableAttribute:y,disableUnusedAttributes:P}}function U1(s,e,t){let i;function o(f){i=f}function l(f,g){s.drawArrays(i,f,g),t.update(g,i,1)}function c(f,g,v){v!==0&&(s.drawArraysInstanced(i,f,g,v),t.update(g,i,v))}function u(f,g,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,f,0,g,0,v);let M=0;for(let E=0;E<v;E++)M+=g[E];t.update(M,i,1)}function h(f,g,v,m){if(v===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let E=0;E<f.length;E++)c(f[E],g[E],m[E]);else{M.multiDrawArraysInstancedWEBGL(i,f,0,g,0,m,0,v);let E=0;for(let w=0;w<v;w++)E+=g[w]*m[w];t.update(E,i,1)}}this.setMode=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function z1(s,e,t,i){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const D=e.get("EXT_texture_filter_anisotropic");o=s.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function c(D){return!(D!==Ti&&i.convert(D)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function u(D){const F=D===ua&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==lr&&i.convert(D)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==rr&&!F)}function h(D){if(D==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=t.precision!==void 0?t.precision:"highp";const g=h(f);g!==f&&(console.warn("THREE.WebGLRenderer:",f,"not supported, using",g,"instead."),f=g);const v=t.logarithmicDepthBuffer===!0,m=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_TEXTURE_SIZE),y=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),P=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),A=s.getParameter(s.MAX_VARYING_VECTORS),S=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),z=E>0,N=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:h,textureFormatReadable:c,textureTypeReadable:u,precision:f,logarithmicDepthBuffer:v,reverseDepthBuffer:m,maxTextures:M,maxVertexTextures:E,maxTextureSize:w,maxCubemapSize:y,maxAttributes:_,maxVertexUniforms:P,maxVaryings:A,maxFragmentUniforms:S,vertexTextures:z,maxSamples:N}}function F1(s){const e=this;let t=null,i=0,o=!1,l=!1;const c=new ls,u=new dt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(v,m){const M=v.length!==0||m||i!==0||o;return o=m,i=v.length,M},this.beginShadows=function(){l=!0,g(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(v,m){t=g(v,m,0)},this.setState=function(v,m,M){const E=v.clippingPlanes,w=v.clipIntersection,y=v.clipShadows,_=s.get(v);if(!o||E===null||E.length===0||l&&!y)l?g(null):f();else{const P=l?0:i,A=P*4;let S=_.clippingState||null;h.value=S,S=g(E,m,A,M);for(let z=0;z!==A;++z)S[z]=t[z];_.clippingState=S,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=P}};function f(){h.value!==t&&(h.value=t,h.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function g(v,m,M,E){const w=v!==null?v.length:0;let y=null;if(w!==0){if(y=h.value,E!==!0||y===null){const _=M+w*4,P=m.matrixWorldInverse;u.getNormalMatrix(P),(y===null||y.length<_)&&(y=new Float32Array(_));for(let A=0,S=M;A!==w;++A,S+=4)c.copy(v[A]).applyMatrix4(P,u),c.normal.toArray(y,S),y[S+3]=c.constant}h.value=y,h.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,y}}function k1(s){let e=new WeakMap;function t(c,u){return u===jd?c.mapping=uo:u===Yd&&(c.mapping=ho),c}function i(c){if(c&&c.isTexture){const u=c.mapping;if(u===jd||u===Yd)if(e.has(c)){const h=e.get(c).texture;return t(h,c.mapping)}else{const h=c.image;if(h&&h.height>0){const f=new $_(h.height);return f.fromEquirectangularTexture(s,c),e.set(c,f),c.addEventListener("dispose",o),t(f.texture,c.mapping)}else return null}}return c}function o(c){const u=c.target;u.removeEventListener("dispose",o);const h=e.get(u);h!==void 0&&(e.delete(u),h.dispose())}function l(){e=new WeakMap}return{get:i,dispose:l}}class Mg extends xg{constructor(e=-1,t=1,i=1,o=-1,l=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=o,this.near=l,this.far=c,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,o,l,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=o,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=i-e,c=i+e,u=o+t,h=o-t;if(this.view!==null&&this.view.enabled){const f=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=f*this.view.offsetX,c=l+f*this.view.width,u-=g*this.view.offsetY,h=u-g*this.view.height}this.projectionMatrix.makeOrthographic(l,c,u,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const ro=4,Zm=[.125,.215,.35,.446,.526,.582],ds=20,_d=new Mg,Qm=new St;let yd=null,Md=0,Sd=0,Ed=!1;const cs=(1+Math.sqrt(5))/2,to=1/cs,Jm=[new W(-cs,to,0),new W(cs,to,0),new W(-to,0,cs),new W(to,0,cs),new W(0,cs,-to),new W(0,cs,to),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)];class e0{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,o=100){yd=this._renderer.getRenderTarget(),Md=this._renderer.getActiveCubeFace(),Sd=this._renderer.getActiveMipmapLevel(),Ed=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,o,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=i0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=n0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(yd,Md,Sd),this._renderer.xr.enabled=Ed,e.scissorTest=!1,Ol(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===uo||e.mapping===ho?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),yd=this._renderer.getRenderTarget(),Md=this._renderer.getActiveCubeFace(),Sd=this._renderer.getActiveMipmapLevel(),Ed=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Fi,minFilter:Fi,generateMipmaps:!1,type:ua,format:Ti,colorSpace:go,depthBuffer:!1},o=t0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=t0(e,t,i);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=O1(l)),this._blurMaterial=B1(l,e,t)}return o}_compileMaterial(e){const t=new rt(this._lodPlanes[0],e);this._renderer.compile(t,_d)}_sceneToCubeUV(e,t,i,o){const u=new Vn(90,1,t,i),h=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],g=this._renderer,v=g.autoClear,m=g.toneMapping;g.getClearColor(Qm),g.toneMapping=Or,g.autoClear=!1;const M=new dn({name:"PMREM.Background",side:Ln,depthWrite:!1,depthTest:!1}),E=new rt(new Gt,M);let w=!1;const y=e.background;y?y.isColor&&(M.color.copy(y),e.background=null,w=!0):(M.color.copy(Qm),w=!0);for(let _=0;_<6;_++){const P=_%3;P===0?(u.up.set(0,h[_],0),u.lookAt(f[_],0,0)):P===1?(u.up.set(0,0,h[_]),u.lookAt(0,f[_],0)):(u.up.set(0,h[_],0),u.lookAt(0,0,f[_]));const A=this._cubeSize;Ol(o,P*A,_>2?A:0,A,A),g.setRenderTarget(o),w&&g.render(E,u),g.render(e,u)}E.geometry.dispose(),E.material.dispose(),g.toneMapping=m,g.autoClear=v,e.background=y}_textureToCubeUV(e,t){const i=this._renderer,o=e.mapping===uo||e.mapping===ho;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=i0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=n0());const l=o?this._cubemapMaterial:this._equirectMaterial,c=new rt(this._lodPlanes[0],l),u=l.uniforms;u.envMap.value=e;const h=this._cubeSize;Ol(t,0,0,3*h,2*h),i.setRenderTarget(t),i.render(c,_d)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const o=this._lodPlanes.length;for(let l=1;l<o;l++){const c=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),u=Jm[(o-l-1)%Jm.length];this._blur(e,l-1,l,c,u)}t.autoClear=i}_blur(e,t,i,o,l){const c=this._pingPongRenderTarget;this._halfBlur(e,c,t,i,o,"latitudinal",l),this._halfBlur(c,e,i,i,o,"longitudinal",l)}_halfBlur(e,t,i,o,l,c,u){const h=this._renderer,f=this._blurMaterial;c!=="latitudinal"&&c!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,v=new rt(this._lodPlanes[o],f),m=f.uniforms,M=this._sizeLods[i]-1,E=isFinite(l)?Math.PI/(2*M):2*Math.PI/(2*ds-1),w=l/E,y=isFinite(l)?1+Math.floor(g*w):ds;y>ds&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${ds}`);const _=[];let P=0;for(let D=0;D<ds;++D){const F=D/w,R=Math.exp(-F*F/2);_.push(R),D===0?P+=R:D<y&&(P+=2*R)}for(let D=0;D<_.length;D++)_[D]=_[D]/P;m.envMap.value=e.texture,m.samples.value=y,m.weights.value=_,m.latitudinal.value=c==="latitudinal",u&&(m.poleAxis.value=u);const{_lodMax:A}=this;m.dTheta.value=E,m.mipInt.value=A-i;const S=this._sizeLods[o],z=3*S*(o>A-ro?o-A+ro:0),N=4*(this._cubeSize-S);Ol(t,z,N,3*S,2*S),h.setRenderTarget(t),h.render(v,_d)}}function O1(s){const e=[],t=[],i=[];let o=s;const l=s-ro+1+Zm.length;for(let c=0;c<l;c++){const u=Math.pow(2,o);t.push(u);let h=1/u;c>s-ro?h=Zm[c-s+ro-1]:c===0&&(h=0),i.push(h);const f=1/(u-2),g=-f,v=1+f,m=[g,g,v,g,v,v,g,g,v,v,g,v],M=6,E=6,w=3,y=2,_=1,P=new Float32Array(w*E*M),A=new Float32Array(y*E*M),S=new Float32Array(_*E*M);for(let N=0;N<M;N++){const D=N%3*2/3-1,F=N>2?0:-1,R=[D,F,0,D+2/3,F,0,D+2/3,F+1,0,D,F,0,D+2/3,F+1,0,D,F+1,0];P.set(R,w*E*N),A.set(m,y*E*N);const b=[N,N,N,N,N,N];S.set(b,_*E*N)}const z=new Wn;z.setAttribute("position",new di(P,w)),z.setAttribute("uv",new di(A,y)),z.setAttribute("faceIndex",new di(S,_)),e.push(z),o>ro&&o--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function t0(s,e,t){const i=new gs(s,e,t);return i.texture.mapping=ac,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ol(s,e,t,i,o){s.viewport.set(e,t,i,o),s.scissor.set(e,t,i,o)}function B1(s,e,t){const i=new Float32Array(ds),o=new W(0,1,0);return new Hr({name:"SphericalGaussianBlur",defines:{n:ds,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Uh(),fragmentShader:`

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
		`,blending:kr,depthTest:!1,depthWrite:!1})}function n0(){return new Hr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uh(),fragmentShader:`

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
		`,blending:kr,depthTest:!1,depthWrite:!1})}function i0(){return new Hr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:kr,depthTest:!1,depthWrite:!1})}function Uh(){return`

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
	`}function H1(s){let e=new WeakMap,t=null;function i(u){if(u&&u.isTexture){const h=u.mapping,f=h===jd||h===Yd,g=h===uo||h===ho;if(f||g){let v=e.get(u);const m=v!==void 0?v.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return t===null&&(t=new e0(s)),v=f?t.fromEquirectangular(u,v):t.fromCubemap(u,v),v.texture.pmremVersion=u.pmremVersion,e.set(u,v),v.texture;if(v!==void 0)return v.texture;{const M=u.image;return f&&M&&M.height>0||g&&M&&o(M)?(t===null&&(t=new e0(s)),v=f?t.fromEquirectangular(u):t.fromCubemap(u),v.texture.pmremVersion=u.pmremVersion,e.set(u,v),u.addEventListener("dispose",l),v.texture):null}}}return u}function o(u){let h=0;const f=6;for(let g=0;g<f;g++)u[g]!==void 0&&h++;return h===f}function l(u){const h=u.target;h.removeEventListener("dispose",l);const f=e.get(h);f!==void 0&&(e.delete(h),f.dispose())}function c(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:c}}function G1(s){const e={};function t(i){if(e[i]!==void 0)return e[i];let o;switch(i){case"WEBGL_depth_texture":o=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=s.getExtension(i)}return e[i]=o,o}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const o=t(i);return o===null&&oa("THREE.WebGLRenderer: "+i+" extension not supported."),o}}}function V1(s,e,t,i){const o={},l=new WeakMap;function c(v){const m=v.target;m.index!==null&&e.remove(m.index);for(const E in m.attributes)e.remove(m.attributes[E]);for(const E in m.morphAttributes){const w=m.morphAttributes[E];for(let y=0,_=w.length;y<_;y++)e.remove(w[y])}m.removeEventListener("dispose",c),delete o[m.id];const M=l.get(m);M&&(e.remove(M),l.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function u(v,m){return o[m.id]===!0||(m.addEventListener("dispose",c),o[m.id]=!0,t.memory.geometries++),m}function h(v){const m=v.attributes;for(const E in m)e.update(m[E],s.ARRAY_BUFFER);const M=v.morphAttributes;for(const E in M){const w=M[E];for(let y=0,_=w.length;y<_;y++)e.update(w[y],s.ARRAY_BUFFER)}}function f(v){const m=[],M=v.index,E=v.attributes.position;let w=0;if(M!==null){const P=M.array;w=M.version;for(let A=0,S=P.length;A<S;A+=3){const z=P[A+0],N=P[A+1],D=P[A+2];m.push(z,N,N,D,D,z)}}else if(E!==void 0){const P=E.array;w=E.version;for(let A=0,S=P.length/3-1;A<S;A+=3){const z=A+0,N=A+1,D=A+2;m.push(z,N,N,D,D,z)}}else return;const y=new(cg(m)?gg:mg)(m,1);y.version=w;const _=l.get(v);_&&e.remove(_),l.set(v,y)}function g(v){const m=l.get(v);if(m){const M=v.index;M!==null&&m.version<M.version&&f(v)}else f(v);return l.get(v)}return{get:u,update:h,getWireframeAttribute:g}}function W1(s,e,t){let i;function o(m){i=m}let l,c;function u(m){l=m.type,c=m.bytesPerElement}function h(m,M){s.drawElements(i,M,l,m*c),t.update(M,i,1)}function f(m,M,E){E!==0&&(s.drawElementsInstanced(i,M,l,m*c,E),t.update(M,i,E))}function g(m,M,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,M,0,l,m,0,E);let y=0;for(let _=0;_<E;_++)y+=M[_];t.update(y,i,1)}function v(m,M,E,w){if(E===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let _=0;_<m.length;_++)f(m[_]/c,M[_],w[_]);else{y.multiDrawElementsInstancedWEBGL(i,M,0,l,m,0,w,0,E);let _=0;for(let P=0;P<E;P++)_+=M[P]*w[P];t.update(_,i,1)}}this.setMode=o,this.setIndex=u,this.render=h,this.renderInstances=f,this.renderMultiDraw=g,this.renderMultiDrawInstances=v}function X1(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(l,c,u){switch(t.calls++,c){case s.TRIANGLES:t.triangles+=u*(l/3);break;case s.LINES:t.lines+=u*(l/2);break;case s.LINE_STRIP:t.lines+=u*(l-1);break;case s.LINE_LOOP:t.lines+=u*l;break;case s.POINTS:t.points+=u*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",c);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:i}}function j1(s,e,t){const i=new WeakMap,o=new Ut;function l(c,u,h){const f=c.morphTargetInfluences,g=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,v=g!==void 0?g.length:0;let m=i.get(u);if(m===void 0||m.count!==v){let b=function(){F.dispose(),i.delete(u),u.removeEventListener("dispose",b)};var M=b;m!==void 0&&m.texture.dispose();const E=u.morphAttributes.position!==void 0,w=u.morphAttributes.normal!==void 0,y=u.morphAttributes.color!==void 0,_=u.morphAttributes.position||[],P=u.morphAttributes.normal||[],A=u.morphAttributes.color||[];let S=0;E===!0&&(S=1),w===!0&&(S=2),y===!0&&(S=3);let z=u.attributes.position.count*S,N=1;z>e.maxTextureSize&&(N=Math.ceil(z/e.maxTextureSize),z=e.maxTextureSize);const D=new Float32Array(z*N*4*v),F=new dg(D,z,N,v);F.type=rr,F.needsUpdate=!0;const R=S*4;for(let O=0;O<v;O++){const Z=_[O],K=P[O],se=A[O],de=z*N*4*O;for(let le=0;le<Z.count;le++){const he=le*R;E===!0&&(o.fromBufferAttribute(Z,le),D[de+he+0]=o.x,D[de+he+1]=o.y,D[de+he+2]=o.z,D[de+he+3]=0),w===!0&&(o.fromBufferAttribute(K,le),D[de+he+4]=o.x,D[de+he+5]=o.y,D[de+he+6]=o.z,D[de+he+7]=0),y===!0&&(o.fromBufferAttribute(se,le),D[de+he+8]=o.x,D[de+he+9]=o.y,D[de+he+10]=o.z,D[de+he+11]=se.itemSize===4?o.w:1)}}m={count:v,texture:F,size:new _t(z,N)},i.set(u,m),u.addEventListener("dispose",b)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)h.getUniforms().setValue(s,"morphTexture",c.morphTexture,t);else{let E=0;for(let y=0;y<f.length;y++)E+=f[y];const w=u.morphTargetsRelative?1:1-E;h.getUniforms().setValue(s,"morphTargetBaseInfluence",w),h.getUniforms().setValue(s,"morphTargetInfluences",f)}h.getUniforms().setValue(s,"morphTargetsTexture",m.texture,t),h.getUniforms().setValue(s,"morphTargetsTextureSize",m.size)}return{update:l}}function Y1(s,e,t,i){let o=new WeakMap;function l(h){const f=i.render.frame,g=h.geometry,v=e.get(h,g);if(o.get(v)!==f&&(e.update(v),o.set(v,f)),h.isInstancedMesh&&(h.hasEventListener("dispose",u)===!1&&h.addEventListener("dispose",u),o.get(h)!==f&&(t.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,s.ARRAY_BUFFER),o.set(h,f))),h.isSkinnedMesh){const m=h.skeleton;o.get(m)!==f&&(m.update(),o.set(m,f))}return v}function c(){o=new WeakMap}function u(h){const f=h.target;f.removeEventListener("dispose",u),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:l,dispose:c}}class Sg extends Dn{constructor(e,t,i,o,l,c,u,h,f,g=ao){if(g!==ao&&g!==po)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&g===ao&&(i=ms),i===void 0&&g===po&&(i=fo),super(null,o,l,c,u,h,g,i,f),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=u!==void 0?u:Ai,this.minFilter=h!==void 0?h:Ai,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Eg=new Dn,r0=new Sg(1,1),wg=new dg,Tg=new N_,Ag=new _g,s0=[],o0=[],a0=new Float32Array(16),l0=new Float32Array(9),c0=new Float32Array(4);function _o(s,e,t){const i=s[0];if(i<=0||i>0)return s;const o=e*t;let l=s0[o];if(l===void 0&&(l=new Float32Array(o),s0[o]=l),e!==0){i.toArray(l,0);for(let c=1,u=0;c!==e;++c)u+=t,s[c].toArray(l,u)}return l}function sn(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function on(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function uc(s,e){let t=o0[e];t===void 0&&(t=new Int32Array(e),o0[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function q1(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function $1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;s.uniform2fv(this.addr,e),on(t,e)}}function K1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;s.uniform3fv(this.addr,e),on(t,e)}}function Z1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;s.uniform4fv(this.addr,e),on(t,e)}}function Q1(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(sn(t,i))return;c0.set(i),s.uniformMatrix2fv(this.addr,!1,c0),on(t,i)}}function J1(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(sn(t,i))return;l0.set(i),s.uniformMatrix3fv(this.addr,!1,l0),on(t,i)}}function eS(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(sn(t,i))return;a0.set(i),s.uniformMatrix4fv(this.addr,!1,a0),on(t,i)}}function tS(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function nS(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;s.uniform2iv(this.addr,e),on(t,e)}}function iS(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;s.uniform3iv(this.addr,e),on(t,e)}}function rS(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;s.uniform4iv(this.addr,e),on(t,e)}}function sS(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function oS(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;s.uniform2uiv(this.addr,e),on(t,e)}}function aS(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;s.uniform3uiv(this.addr,e),on(t,e)}}function lS(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;s.uniform4uiv(this.addr,e),on(t,e)}}function cS(s,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(s.uniform1i(this.addr,o),i[0]=o);let l;this.type===s.SAMPLER_2D_SHADOW?(r0.compareFunction=lg,l=r0):l=Eg,t.setTexture2D(e||l,o)}function uS(s,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(s.uniform1i(this.addr,o),i[0]=o),t.setTexture3D(e||Tg,o)}function dS(s,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(s.uniform1i(this.addr,o),i[0]=o),t.setTextureCube(e||Ag,o)}function hS(s,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(s.uniform1i(this.addr,o),i[0]=o),t.setTexture2DArray(e||wg,o)}function fS(s){switch(s){case 5126:return q1;case 35664:return $1;case 35665:return K1;case 35666:return Z1;case 35674:return Q1;case 35675:return J1;case 35676:return eS;case 5124:case 35670:return tS;case 35667:case 35671:return nS;case 35668:case 35672:return iS;case 35669:case 35673:return rS;case 5125:return sS;case 36294:return oS;case 36295:return aS;case 36296:return lS;case 35678:case 36198:case 36298:case 36306:case 35682:return cS;case 35679:case 36299:case 36307:return uS;case 35680:case 36300:case 36308:case 36293:return dS;case 36289:case 36303:case 36311:case 36292:return hS}}function pS(s,e){s.uniform1fv(this.addr,e)}function mS(s,e){const t=_o(e,this.size,2);s.uniform2fv(this.addr,t)}function gS(s,e){const t=_o(e,this.size,3);s.uniform3fv(this.addr,t)}function vS(s,e){const t=_o(e,this.size,4);s.uniform4fv(this.addr,t)}function xS(s,e){const t=_o(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function _S(s,e){const t=_o(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function yS(s,e){const t=_o(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function MS(s,e){s.uniform1iv(this.addr,e)}function SS(s,e){s.uniform2iv(this.addr,e)}function ES(s,e){s.uniform3iv(this.addr,e)}function wS(s,e){s.uniform4iv(this.addr,e)}function TS(s,e){s.uniform1uiv(this.addr,e)}function AS(s,e){s.uniform2uiv(this.addr,e)}function bS(s,e){s.uniform3uiv(this.addr,e)}function CS(s,e){s.uniform4uiv(this.addr,e)}function RS(s,e,t){const i=this.cache,o=e.length,l=uc(t,o);sn(i,l)||(s.uniform1iv(this.addr,l),on(i,l));for(let c=0;c!==o;++c)t.setTexture2D(e[c]||Eg,l[c])}function PS(s,e,t){const i=this.cache,o=e.length,l=uc(t,o);sn(i,l)||(s.uniform1iv(this.addr,l),on(i,l));for(let c=0;c!==o;++c)t.setTexture3D(e[c]||Tg,l[c])}function LS(s,e,t){const i=this.cache,o=e.length,l=uc(t,o);sn(i,l)||(s.uniform1iv(this.addr,l),on(i,l));for(let c=0;c!==o;++c)t.setTextureCube(e[c]||Ag,l[c])}function DS(s,e,t){const i=this.cache,o=e.length,l=uc(t,o);sn(i,l)||(s.uniform1iv(this.addr,l),on(i,l));for(let c=0;c!==o;++c)t.setTexture2DArray(e[c]||wg,l[c])}function NS(s){switch(s){case 5126:return pS;case 35664:return mS;case 35665:return gS;case 35666:return vS;case 35674:return xS;case 35675:return _S;case 35676:return yS;case 5124:case 35670:return MS;case 35667:case 35671:return SS;case 35668:case 35672:return ES;case 35669:case 35673:return wS;case 5125:return TS;case 36294:return AS;case 36295:return bS;case 36296:return CS;case 35678:case 36198:case 36298:case 36306:case 35682:return RS;case 35679:case 36299:case 36307:return PS;case 35680:case 36300:case 36308:case 36293:return LS;case 36289:case 36303:case 36311:case 36292:return DS}}class IS{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=fS(t.type)}}class US{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=NS(t.type)}}class zS{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const o=this.seq;for(let l=0,c=o.length;l!==c;++l){const u=o[l];u.setValue(e,t[u.id],i)}}}const wd=/(\w+)(\])?(\[|\.)?/g;function u0(s,e){s.seq.push(e),s.map[e.id]=e}function FS(s,e,t){const i=s.name,o=i.length;for(wd.lastIndex=0;;){const l=wd.exec(i),c=wd.lastIndex;let u=l[1];const h=l[2]==="]",f=l[3];if(h&&(u=u|0),f===void 0||f==="["&&c+2===o){u0(t,f===void 0?new IS(u,s,e):new US(u,s,e));break}else{let v=t.map[u];v===void 0&&(v=new zS(u),u0(t,v)),t=v}}}class tc{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const l=e.getActiveUniform(t,o),c=e.getUniformLocation(t,l.name);FS(l,c,this)}}setValue(e,t,i,o){const l=this.map[t];l!==void 0&&l.setValue(e,i,o)}setOptional(e,t,i){const o=t[i];o!==void 0&&this.setValue(e,i,o)}static upload(e,t,i,o){for(let l=0,c=t.length;l!==c;++l){const u=t[l],h=i[u.id];h.needsUpdate!==!1&&u.setValue(e,h.value,o)}}static seqWithValue(e,t){const i=[];for(let o=0,l=e.length;o!==l;++o){const c=e[o];c.id in t&&i.push(c)}return i}}function d0(s,e,t){const i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}const kS=37297;let OS=0;function BS(s,e){const t=s.split(`
`),i=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let c=o;c<l;c++){const u=c+1;i.push(`${u===e?">":" "} ${u}: ${t[c]}`)}return i.join(`
`)}const h0=new dt;function HS(s){At._getMatrix(h0,At.workingColorSpace,s);const e=`mat3( ${h0.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(s)){case lc:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function f0(s,e,t){const i=s.getShaderParameter(e,s.COMPILE_STATUS),o=s.getShaderInfoLog(e).trim();if(i&&o==="")return"";const l=/ERROR: 0:(\d+)/.exec(o);if(l){const c=parseInt(l[1]);return t.toUpperCase()+`

`+o+`

`+BS(s.getShaderSource(e),c)}else return o}function GS(s,e){const t=HS(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function VS(s,e){let t;switch(e){case a_:t="Linear";break;case l_:t="Reinhard";break;case c_:t="Cineon";break;case $0:t="ACESFilmic";break;case d_:t="AgX";break;case h_:t="Neutral";break;case u_:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Bl=new W;function WS(){At.getLuminanceCoefficients(Bl);const s=Bl.x.toFixed(4),e=Bl.y.toFixed(4),t=Bl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function XS(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(aa).join(`
`)}function jS(s){const e=[];for(const t in s){const i=s[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function YS(s,e){const t={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<i;o++){const l=s.getActiveAttrib(e,o),c=l.name;let u=1;l.type===s.FLOAT_MAT2&&(u=2),l.type===s.FLOAT_MAT3&&(u=3),l.type===s.FLOAT_MAT4&&(u=4),t[c]={type:l.type,location:s.getAttribLocation(e,c),locationSize:u}}return t}function aa(s){return s!==""}function p0(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function m0(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const qS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sh(s){return s.replace(qS,KS)}const $S=new Map;function KS(s,e){let t=ht[e];if(t===void 0){const i=$S.get(e);if(i!==void 0)t=ht[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Sh(t)}const ZS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function g0(s){return s.replace(ZS,QS)}function QS(s,e,t,i){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=i.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function v0(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function JS(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===j0?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Y0?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===nr&&(e="SHADOWMAP_TYPE_VSM"),e}function e2(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case uo:case ho:e="ENVMAP_TYPE_CUBE";break;case ac:e="ENVMAP_TYPE_CUBE_UV";break}return e}function t2(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ho:e="ENVMAP_MODE_REFRACTION";break}return e}function n2(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case q0:e="ENVMAP_BLENDING_MULTIPLY";break;case s_:e="ENVMAP_BLENDING_MIX";break;case o_:e="ENVMAP_BLENDING_ADD";break}return e}function i2(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function r2(s,e,t,i){const o=s.getContext(),l=t.defines;let c=t.vertexShader,u=t.fragmentShader;const h=JS(t),f=e2(t),g=t2(t),v=n2(t),m=i2(t),M=XS(t),E=jS(l),w=o.createProgram();let y,_,P=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(aa).join(`
`),y.length>0&&(y+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(aa).join(`
`),_.length>0&&(_+=`
`)):(y=[v0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(aa).join(`
`),_=[v0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+g:"",t.envMap?"#define "+v:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Or?"#define TONE_MAPPING":"",t.toneMapping!==Or?ht.tonemapping_pars_fragment:"",t.toneMapping!==Or?VS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,GS("linearToOutputTexel",t.outputColorSpace),WS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(aa).join(`
`)),c=Sh(c),c=p0(c,t),c=m0(c,t),u=Sh(u),u=p0(u,t),u=m0(u,t),c=g0(c),u=g0(u),t.isRawShaderMaterial!==!0&&(P=`#version 300 es
`,y=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,_=["#define varying in",t.glslVersion===Pm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Pm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const A=P+y+c,S=P+_+u,z=d0(o,o.VERTEX_SHADER,A),N=d0(o,o.FRAGMENT_SHADER,S);o.attachShader(w,z),o.attachShader(w,N),t.index0AttributeName!==void 0?o.bindAttribLocation(w,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(w,0,"position"),o.linkProgram(w);function D(O){if(s.debug.checkShaderErrors){const Z=o.getProgramInfoLog(w).trim(),K=o.getShaderInfoLog(z).trim(),se=o.getShaderInfoLog(N).trim();let de=!0,le=!0;if(o.getProgramParameter(w,o.LINK_STATUS)===!1)if(de=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,w,z,N);else{const he=f0(o,z,"vertex"),G=f0(o,N,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(w,o.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+Z+`
`+he+`
`+G)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(K===""||se==="")&&(le=!1);le&&(O.diagnostics={runnable:de,programLog:Z,vertexShader:{log:K,prefix:y},fragmentShader:{log:se,prefix:_}})}o.deleteShader(z),o.deleteShader(N),F=new tc(o,w),R=YS(o,w)}let F;this.getUniforms=function(){return F===void 0&&D(this),F};let R;this.getAttributes=function(){return R===void 0&&D(this),R};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=o.getProgramParameter(w,kS)),b},this.destroy=function(){i.releaseStatesOfProgram(this),o.deleteProgram(w),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=OS++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=z,this.fragmentShader=N,this}let s2=0;class o2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,o=this._getShaderStage(t),l=this._getShaderStage(i),c=this._getShaderCacheForMaterial(e);return c.has(o)===!1&&(c.add(o),o.usedTimes++),c.has(l)===!1&&(c.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new a2(e),t.set(e,i)),i}}class a2{constructor(e){this.id=s2++,this.code=e,this.usedTimes=0}}function l2(s,e,t,i,o,l,c){const u=new fg,h=new o2,f=new Set,g=[],v=o.logarithmicDepthBuffer,m=o.vertexTextures;let M=o.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(R){return f.add(R),R===0?"uv":`uv${R}`}function y(R,b,O,Z,K){const se=Z.fog,de=K.geometry,le=R.isMeshStandardMaterial?Z.environment:null,he=(R.isMeshStandardMaterial?t:e).get(R.envMap||le),G=he&&he.mapping===ac?he.image.height:null,oe=E[R.type];R.precision!==null&&(M=o.getMaxPrecision(R.precision),M!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",M,"instead."));const ce=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,B=ce!==void 0?ce.length:0;let te=0;de.morphAttributes.position!==void 0&&(te=1),de.morphAttributes.normal!==void 0&&(te=2),de.morphAttributes.color!==void 0&&(te=3);let ze,ee,fe,Se;if(oe){const wt=Ui[oe];ze=wt.vertexShader,ee=wt.fragmentShader}else ze=R.vertexShader,ee=R.fragmentShader,h.update(R),fe=h.getVertexShaderID(R),Se=h.getFragmentShaderID(R);const xe=s.getRenderTarget(),Ce=s.state.buffers.depth.getReversed(),Fe=K.isInstancedMesh===!0,$e=K.isBatchedMesh===!0,yt=!!R.map,ft=!!R.matcap,Lt=!!he,j=!!R.aoMap,pn=!!R.lightMap,ct=!!R.bumpMap,ut=!!R.normalMap,Ke=!!R.displacementMap,Et=!!R.emissiveMap,Ye=!!R.metalnessMap,I=!!R.roughnessMap,C=R.anisotropy>0,J=R.clearcoat>0,me=R.dispersion>0,pe=R.iridescence>0,ae=R.sheen>0,Ie=R.transmission>0,Ae=C&&!!R.anisotropyMap,Re=J&&!!R.clearcoatMap,at=J&&!!R.clearcoatNormalMap,Me=J&&!!R.clearcoatRoughnessMap,Oe=pe&&!!R.iridescenceMap,Je=pe&&!!R.iridescenceThicknessMap,et=ae&&!!R.sheenColorMap,Be=ae&&!!R.sheenRoughnessMap,gt=!!R.specularMap,st=!!R.specularColorMap,Pt=!!R.specularIntensityMap,X=Ie&&!!R.transmissionMap,Pe=Ie&&!!R.thicknessMap,ue=!!R.gradientMap,ge=!!R.alphaMap,Ne=R.alphaTest>0,De=!!R.alphaHash,ot=!!R.extensions;let kt=Or;R.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(kt=s.toneMapping);const en={shaderID:oe,shaderType:R.type,shaderName:R.name,vertexShader:ze,fragmentShader:ee,defines:R.defines,customVertexShaderID:fe,customFragmentShaderID:Se,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:M,batching:$e,batchingColor:$e&&K._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&K.instanceColor!==null,instancingMorph:Fe&&K.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:xe===null?s.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:go,alphaToCoverage:!!R.alphaToCoverage,map:yt,matcap:ft,envMap:Lt,envMapMode:Lt&&he.mapping,envMapCubeUVHeight:G,aoMap:j,lightMap:pn,bumpMap:ct,normalMap:ut,displacementMap:m&&Ke,emissiveMap:Et,normalMapObjectSpace:ut&&R.normalMapType===g_,normalMapTangentSpace:ut&&R.normalMapType===ag,metalnessMap:Ye,roughnessMap:I,anisotropy:C,anisotropyMap:Ae,clearcoat:J,clearcoatMap:Re,clearcoatNormalMap:at,clearcoatRoughnessMap:Me,dispersion:me,iridescence:pe,iridescenceMap:Oe,iridescenceThicknessMap:Je,sheen:ae,sheenColorMap:et,sheenRoughnessMap:Be,specularMap:gt,specularColorMap:st,specularIntensityMap:Pt,transmission:Ie,transmissionMap:X,thicknessMap:Pe,gradientMap:ue,opaque:R.transparent===!1&&R.blending===oo&&R.alphaToCoverage===!1,alphaMap:ge,alphaTest:Ne,alphaHash:De,combine:R.combine,mapUv:yt&&w(R.map.channel),aoMapUv:j&&w(R.aoMap.channel),lightMapUv:pn&&w(R.lightMap.channel),bumpMapUv:ct&&w(R.bumpMap.channel),normalMapUv:ut&&w(R.normalMap.channel),displacementMapUv:Ke&&w(R.displacementMap.channel),emissiveMapUv:Et&&w(R.emissiveMap.channel),metalnessMapUv:Ye&&w(R.metalnessMap.channel),roughnessMapUv:I&&w(R.roughnessMap.channel),anisotropyMapUv:Ae&&w(R.anisotropyMap.channel),clearcoatMapUv:Re&&w(R.clearcoatMap.channel),clearcoatNormalMapUv:at&&w(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&w(R.clearcoatRoughnessMap.channel),iridescenceMapUv:Oe&&w(R.iridescenceMap.channel),iridescenceThicknessMapUv:Je&&w(R.iridescenceThicknessMap.channel),sheenColorMapUv:et&&w(R.sheenColorMap.channel),sheenRoughnessMapUv:Be&&w(R.sheenRoughnessMap.channel),specularMapUv:gt&&w(R.specularMap.channel),specularColorMapUv:st&&w(R.specularColorMap.channel),specularIntensityMapUv:Pt&&w(R.specularIntensityMap.channel),transmissionMapUv:X&&w(R.transmissionMap.channel),thicknessMapUv:Pe&&w(R.thicknessMap.channel),alphaMapUv:ge&&w(R.alphaMap.channel),vertexTangents:!!de.attributes.tangent&&(ut||C),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!de.attributes.uv&&(yt||ge),fog:!!se,useFog:R.fog===!0,fogExp2:!!se&&se.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:v,reverseDepthBuffer:Ce,skinning:K.isSkinnedMesh===!0,morphTargets:de.morphAttributes.position!==void 0,morphNormals:de.morphAttributes.normal!==void 0,morphColors:de.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:te,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:R.dithering,shadowMapEnabled:s.shadowMap.enabled&&O.length>0,shadowMapType:s.shadowMap.type,toneMapping:kt,decodeVideoTexture:yt&&R.map.isVideoTexture===!0&&At.getTransfer(R.map.colorSpace)===It,decodeVideoTextureEmissive:Et&&R.emissiveMap.isVideoTexture===!0&&At.getTransfer(R.emissiveMap.colorSpace)===It,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===zi,flipSided:R.side===Ln,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:ot&&R.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&R.extensions.multiDraw===!0||$e)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return en.vertexUv1s=f.has(1),en.vertexUv2s=f.has(2),en.vertexUv3s=f.has(3),f.clear(),en}function _(R){const b=[];if(R.shaderID?b.push(R.shaderID):(b.push(R.customVertexShaderID),b.push(R.customFragmentShaderID)),R.defines!==void 0)for(const O in R.defines)b.push(O),b.push(R.defines[O]);return R.isRawShaderMaterial===!1&&(P(b,R),A(b,R),b.push(s.outputColorSpace)),b.push(R.customProgramCacheKey),b.join()}function P(R,b){R.push(b.precision),R.push(b.outputColorSpace),R.push(b.envMapMode),R.push(b.envMapCubeUVHeight),R.push(b.mapUv),R.push(b.alphaMapUv),R.push(b.lightMapUv),R.push(b.aoMapUv),R.push(b.bumpMapUv),R.push(b.normalMapUv),R.push(b.displacementMapUv),R.push(b.emissiveMapUv),R.push(b.metalnessMapUv),R.push(b.roughnessMapUv),R.push(b.anisotropyMapUv),R.push(b.clearcoatMapUv),R.push(b.clearcoatNormalMapUv),R.push(b.clearcoatRoughnessMapUv),R.push(b.iridescenceMapUv),R.push(b.iridescenceThicknessMapUv),R.push(b.sheenColorMapUv),R.push(b.sheenRoughnessMapUv),R.push(b.specularMapUv),R.push(b.specularColorMapUv),R.push(b.specularIntensityMapUv),R.push(b.transmissionMapUv),R.push(b.thicknessMapUv),R.push(b.combine),R.push(b.fogExp2),R.push(b.sizeAttenuation),R.push(b.morphTargetsCount),R.push(b.morphAttributeCount),R.push(b.numDirLights),R.push(b.numPointLights),R.push(b.numSpotLights),R.push(b.numSpotLightMaps),R.push(b.numHemiLights),R.push(b.numRectAreaLights),R.push(b.numDirLightShadows),R.push(b.numPointLightShadows),R.push(b.numSpotLightShadows),R.push(b.numSpotLightShadowsWithMaps),R.push(b.numLightProbes),R.push(b.shadowMapType),R.push(b.toneMapping),R.push(b.numClippingPlanes),R.push(b.numClipIntersection),R.push(b.depthPacking)}function A(R,b){u.disableAll(),b.supportsVertexTextures&&u.enable(0),b.instancing&&u.enable(1),b.instancingColor&&u.enable(2),b.instancingMorph&&u.enable(3),b.matcap&&u.enable(4),b.envMap&&u.enable(5),b.normalMapObjectSpace&&u.enable(6),b.normalMapTangentSpace&&u.enable(7),b.clearcoat&&u.enable(8),b.iridescence&&u.enable(9),b.alphaTest&&u.enable(10),b.vertexColors&&u.enable(11),b.vertexAlphas&&u.enable(12),b.vertexUv1s&&u.enable(13),b.vertexUv2s&&u.enable(14),b.vertexUv3s&&u.enable(15),b.vertexTangents&&u.enable(16),b.anisotropy&&u.enable(17),b.alphaHash&&u.enable(18),b.batching&&u.enable(19),b.dispersion&&u.enable(20),b.batchingColor&&u.enable(21),R.push(u.mask),u.disableAll(),b.fog&&u.enable(0),b.useFog&&u.enable(1),b.flatShading&&u.enable(2),b.logarithmicDepthBuffer&&u.enable(3),b.reverseDepthBuffer&&u.enable(4),b.skinning&&u.enable(5),b.morphTargets&&u.enable(6),b.morphNormals&&u.enable(7),b.morphColors&&u.enable(8),b.premultipliedAlpha&&u.enable(9),b.shadowMapEnabled&&u.enable(10),b.doubleSided&&u.enable(11),b.flipSided&&u.enable(12),b.useDepthPacking&&u.enable(13),b.dithering&&u.enable(14),b.transmission&&u.enable(15),b.sheen&&u.enable(16),b.opaque&&u.enable(17),b.pointsUvs&&u.enable(18),b.decodeVideoTexture&&u.enable(19),b.decodeVideoTextureEmissive&&u.enable(20),b.alphaToCoverage&&u.enable(21),R.push(u.mask)}function S(R){const b=E[R.type];let O;if(b){const Z=Ui[b];O=X_.clone(Z.uniforms)}else O=R.uniforms;return O}function z(R,b){let O;for(let Z=0,K=g.length;Z<K;Z++){const se=g[Z];if(se.cacheKey===b){O=se,++O.usedTimes;break}}return O===void 0&&(O=new r2(s,b,R,l),g.push(O)),O}function N(R){if(--R.usedTimes===0){const b=g.indexOf(R);g[b]=g[g.length-1],g.pop(),R.destroy()}}function D(R){h.remove(R)}function F(){h.dispose()}return{getParameters:y,getProgramCacheKey:_,getUniforms:S,acquireProgram:z,releaseProgram:N,releaseShaderCache:D,programs:g,dispose:F}}function c2(){let s=new WeakMap;function e(c){return s.has(c)}function t(c){let u=s.get(c);return u===void 0&&(u={},s.set(c,u)),u}function i(c){s.delete(c)}function o(c,u,h){s.get(c)[u]=h}function l(){s=new WeakMap}return{has:e,get:t,remove:i,update:o,dispose:l}}function u2(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function x0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function _0(){const s=[];let e=0;const t=[],i=[],o=[];function l(){e=0,t.length=0,i.length=0,o.length=0}function c(v,m,M,E,w,y){let _=s[e];return _===void 0?(_={id:v.id,object:v,geometry:m,material:M,groupOrder:E,renderOrder:v.renderOrder,z:w,group:y},s[e]=_):(_.id=v.id,_.object=v,_.geometry=m,_.material=M,_.groupOrder=E,_.renderOrder=v.renderOrder,_.z=w,_.group=y),e++,_}function u(v,m,M,E,w,y){const _=c(v,m,M,E,w,y);M.transmission>0?i.push(_):M.transparent===!0?o.push(_):t.push(_)}function h(v,m,M,E,w,y){const _=c(v,m,M,E,w,y);M.transmission>0?i.unshift(_):M.transparent===!0?o.unshift(_):t.unshift(_)}function f(v,m){t.length>1&&t.sort(v||u2),i.length>1&&i.sort(m||x0),o.length>1&&o.sort(m||x0)}function g(){for(let v=e,m=s.length;v<m;v++){const M=s[v];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:t,transmissive:i,transparent:o,init:l,push:u,unshift:h,finish:g,sort:f}}function d2(){let s=new WeakMap;function e(i,o){const l=s.get(i);let c;return l===void 0?(c=new _0,s.set(i,[c])):o>=l.length?(c=new _0,l.push(c)):c=l[o],c}function t(){s=new WeakMap}return{get:e,dispose:t}}function h2(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new W,color:new St};break;case"SpotLight":t={position:new W,direction:new W,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new St,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new St,groundColor:new St};break;case"RectAreaLight":t={color:new St,position:new W,halfWidth:new W,halfHeight:new W};break}return s[e.id]=t,t}}}function f2(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let p2=0;function m2(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function g2(s){const e=new h2,t=f2(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)i.probe.push(new W);const o=new W,l=new Vt,c=new Vt;function u(f){let g=0,v=0,m=0;for(let R=0;R<9;R++)i.probe[R].set(0,0,0);let M=0,E=0,w=0,y=0,_=0,P=0,A=0,S=0,z=0,N=0,D=0;f.sort(m2);for(let R=0,b=f.length;R<b;R++){const O=f[R],Z=O.color,K=O.intensity,se=O.distance,de=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)g+=Z.r*K,v+=Z.g*K,m+=Z.b*K;else if(O.isLightProbe){for(let le=0;le<9;le++)i.probe[le].addScaledVector(O.sh.coefficients[le],K);D++}else if(O.isDirectionalLight){const le=e.get(O);if(le.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const he=O.shadow,G=t.get(O);G.shadowIntensity=he.intensity,G.shadowBias=he.bias,G.shadowNormalBias=he.normalBias,G.shadowRadius=he.radius,G.shadowMapSize=he.mapSize,i.directionalShadow[M]=G,i.directionalShadowMap[M]=de,i.directionalShadowMatrix[M]=O.shadow.matrix,P++}i.directional[M]=le,M++}else if(O.isSpotLight){const le=e.get(O);le.position.setFromMatrixPosition(O.matrixWorld),le.color.copy(Z).multiplyScalar(K),le.distance=se,le.coneCos=Math.cos(O.angle),le.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),le.decay=O.decay,i.spot[w]=le;const he=O.shadow;if(O.map&&(i.spotLightMap[z]=O.map,z++,he.updateMatrices(O),O.castShadow&&N++),i.spotLightMatrix[w]=he.matrix,O.castShadow){const G=t.get(O);G.shadowIntensity=he.intensity,G.shadowBias=he.bias,G.shadowNormalBias=he.normalBias,G.shadowRadius=he.radius,G.shadowMapSize=he.mapSize,i.spotShadow[w]=G,i.spotShadowMap[w]=de,S++}w++}else if(O.isRectAreaLight){const le=e.get(O);le.color.copy(Z).multiplyScalar(K),le.halfWidth.set(O.width*.5,0,0),le.halfHeight.set(0,O.height*.5,0),i.rectArea[y]=le,y++}else if(O.isPointLight){const le=e.get(O);if(le.color.copy(O.color).multiplyScalar(O.intensity),le.distance=O.distance,le.decay=O.decay,O.castShadow){const he=O.shadow,G=t.get(O);G.shadowIntensity=he.intensity,G.shadowBias=he.bias,G.shadowNormalBias=he.normalBias,G.shadowRadius=he.radius,G.shadowMapSize=he.mapSize,G.shadowCameraNear=he.camera.near,G.shadowCameraFar=he.camera.far,i.pointShadow[E]=G,i.pointShadowMap[E]=de,i.pointShadowMatrix[E]=O.shadow.matrix,A++}i.point[E]=le,E++}else if(O.isHemisphereLight){const le=e.get(O);le.skyColor.copy(O.color).multiplyScalar(K),le.groundColor.copy(O.groundColor).multiplyScalar(K),i.hemi[_]=le,_++}}y>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Le.LTC_FLOAT_1,i.rectAreaLTC2=Le.LTC_FLOAT_2):(i.rectAreaLTC1=Le.LTC_HALF_1,i.rectAreaLTC2=Le.LTC_HALF_2)),i.ambient[0]=g,i.ambient[1]=v,i.ambient[2]=m;const F=i.hash;(F.directionalLength!==M||F.pointLength!==E||F.spotLength!==w||F.rectAreaLength!==y||F.hemiLength!==_||F.numDirectionalShadows!==P||F.numPointShadows!==A||F.numSpotShadows!==S||F.numSpotMaps!==z||F.numLightProbes!==D)&&(i.directional.length=M,i.spot.length=w,i.rectArea.length=y,i.point.length=E,i.hemi.length=_,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.pointShadow.length=A,i.pointShadowMap.length=A,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=P,i.pointShadowMatrix.length=A,i.spotLightMatrix.length=S+z-N,i.spotLightMap.length=z,i.numSpotLightShadowsWithMaps=N,i.numLightProbes=D,F.directionalLength=M,F.pointLength=E,F.spotLength=w,F.rectAreaLength=y,F.hemiLength=_,F.numDirectionalShadows=P,F.numPointShadows=A,F.numSpotShadows=S,F.numSpotMaps=z,F.numLightProbes=D,i.version=p2++)}function h(f,g){let v=0,m=0,M=0,E=0,w=0;const y=g.matrixWorldInverse;for(let _=0,P=f.length;_<P;_++){const A=f[_];if(A.isDirectionalLight){const S=i.directional[v];S.direction.setFromMatrixPosition(A.matrixWorld),o.setFromMatrixPosition(A.target.matrixWorld),S.direction.sub(o),S.direction.transformDirection(y),v++}else if(A.isSpotLight){const S=i.spot[M];S.position.setFromMatrixPosition(A.matrixWorld),S.position.applyMatrix4(y),S.direction.setFromMatrixPosition(A.matrixWorld),o.setFromMatrixPosition(A.target.matrixWorld),S.direction.sub(o),S.direction.transformDirection(y),M++}else if(A.isRectAreaLight){const S=i.rectArea[E];S.position.setFromMatrixPosition(A.matrixWorld),S.position.applyMatrix4(y),c.identity(),l.copy(A.matrixWorld),l.premultiply(y),c.extractRotation(l),S.halfWidth.set(A.width*.5,0,0),S.halfHeight.set(0,A.height*.5,0),S.halfWidth.applyMatrix4(c),S.halfHeight.applyMatrix4(c),E++}else if(A.isPointLight){const S=i.point[m];S.position.setFromMatrixPosition(A.matrixWorld),S.position.applyMatrix4(y),m++}else if(A.isHemisphereLight){const S=i.hemi[w];S.direction.setFromMatrixPosition(A.matrixWorld),S.direction.transformDirection(y),w++}}}return{setup:u,setupView:h,state:i}}function y0(s){const e=new g2(s),t=[],i=[];function o(g){f.camera=g,t.length=0,i.length=0}function l(g){t.push(g)}function c(g){i.push(g)}function u(){e.setup(t)}function h(g){e.setupView(t,g)}const f={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:f,setupLights:u,setupLightsView:h,pushLight:l,pushShadow:c}}function v2(s){let e=new WeakMap;function t(o,l=0){const c=e.get(o);let u;return c===void 0?(u=new y0(s),e.set(o,[u])):l>=c.length?(u=new y0(s),c.push(u)):u=c[l],u}function i(){e=new WeakMap}return{get:t,dispose:i}}class x2 extends xo{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=p_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class _2 extends xo{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const y2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M2=`uniform sampler2D shadow_pass;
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
}`;function S2(s,e,t){let i=new Ih;const o=new _t,l=new _t,c=new Ut,u=new x2({depthPacking:m_}),h=new _2,f={},g=t.maxTextureSize,v={[Br]:Ln,[Ln]:Br,[zi]:zi},m=new Hr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:y2,fragmentShader:M2}),M=m.clone();M.defines.HORIZONTAL_PASS=1;const E=new Wn;E.setAttribute("position",new di(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new rt(E,m),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=j0;let _=this.type;this.render=function(N,D,F){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||N.length===0)return;const R=s.getRenderTarget(),b=s.getActiveCubeFace(),O=s.getActiveMipmapLevel(),Z=s.state;Z.setBlending(kr),Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);const K=_!==nr&&this.type===nr,se=_===nr&&this.type!==nr;for(let de=0,le=N.length;de<le;de++){const he=N[de],G=he.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",he,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;o.copy(G.mapSize);const oe=G.getFrameExtents();if(o.multiply(oe),l.copy(G.mapSize),(o.x>g||o.y>g)&&(o.x>g&&(l.x=Math.floor(g/oe.x),o.x=l.x*oe.x,G.mapSize.x=l.x),o.y>g&&(l.y=Math.floor(g/oe.y),o.y=l.y*oe.y,G.mapSize.y=l.y)),G.map===null||K===!0||se===!0){const B=this.type!==nr?{minFilter:Ai,magFilter:Ai}:{};G.map!==null&&G.map.dispose(),G.map=new gs(o.x,o.y,B),G.map.texture.name=he.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();const ce=G.getViewportCount();for(let B=0;B<ce;B++){const te=G.getViewport(B);c.set(l.x*te.x,l.y*te.y,l.x*te.z,l.y*te.w),Z.viewport(c),G.updateMatrices(he,B),i=G.getFrustum(),S(D,F,G.camera,he,this.type)}G.isPointLightShadow!==!0&&this.type===nr&&P(G,F),G.needsUpdate=!1}_=this.type,y.needsUpdate=!1,s.setRenderTarget(R,b,O)};function P(N,D){const F=e.update(w);m.defines.VSM_SAMPLES!==N.blurSamples&&(m.defines.VSM_SAMPLES=N.blurSamples,M.defines.VSM_SAMPLES=N.blurSamples,m.needsUpdate=!0,M.needsUpdate=!0),N.mapPass===null&&(N.mapPass=new gs(o.x,o.y)),m.uniforms.shadow_pass.value=N.map.texture,m.uniforms.resolution.value=N.mapSize,m.uniforms.radius.value=N.radius,s.setRenderTarget(N.mapPass),s.clear(),s.renderBufferDirect(D,null,F,m,w,null),M.uniforms.shadow_pass.value=N.mapPass.texture,M.uniforms.resolution.value=N.mapSize,M.uniforms.radius.value=N.radius,s.setRenderTarget(N.map),s.clear(),s.renderBufferDirect(D,null,F,M,w,null)}function A(N,D,F,R){let b=null;const O=F.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(O!==void 0)b=O;else if(b=F.isPointLight===!0?h:u,s.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){const Z=b.uuid,K=D.uuid;let se=f[Z];se===void 0&&(se={},f[Z]=se);let de=se[K];de===void 0&&(de=b.clone(),se[K]=de,D.addEventListener("dispose",z)),b=de}if(b.visible=D.visible,b.wireframe=D.wireframe,R===nr?b.side=D.shadowSide!==null?D.shadowSide:D.side:b.side=D.shadowSide!==null?D.shadowSide:v[D.side],b.alphaMap=D.alphaMap,b.alphaTest=D.alphaTest,b.map=D.map,b.clipShadows=D.clipShadows,b.clippingPlanes=D.clippingPlanes,b.clipIntersection=D.clipIntersection,b.displacementMap=D.displacementMap,b.displacementScale=D.displacementScale,b.displacementBias=D.displacementBias,b.wireframeLinewidth=D.wireframeLinewidth,b.linewidth=D.linewidth,F.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const Z=s.properties.get(b);Z.light=F}return b}function S(N,D,F,R,b){if(N.visible===!1)return;if(N.layers.test(D.layers)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&b===nr)&&(!N.frustumCulled||i.intersectsObject(N))){N.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,N.matrixWorld);const K=e.update(N),se=N.material;if(Array.isArray(se)){const de=K.groups;for(let le=0,he=de.length;le<he;le++){const G=de[le],oe=se[G.materialIndex];if(oe&&oe.visible){const ce=A(N,oe,R,b);N.onBeforeShadow(s,N,D,F,K,ce,G),s.renderBufferDirect(F,null,K,ce,N,G),N.onAfterShadow(s,N,D,F,K,ce,G)}}}else if(se.visible){const de=A(N,se,R,b);N.onBeforeShadow(s,N,D,F,K,de,null),s.renderBufferDirect(F,null,K,de,N,null),N.onAfterShadow(s,N,D,F,K,de,null)}}const Z=N.children;for(let K=0,se=Z.length;K<se;K++)S(Z[K],D,F,R,b)}function z(N){N.target.removeEventListener("dispose",z);for(const F in f){const R=f[F],b=N.target.uuid;b in R&&(R[b].dispose(),delete R[b])}}}const E2={[Od]:Bd,[Hd]:Wd,[Gd]:Xd,[co]:Vd,[Bd]:Od,[Wd]:Hd,[Xd]:Gd,[Vd]:co};function w2(s,e){function t(){let X=!1;const Pe=new Ut;let ue=null;const ge=new Ut(0,0,0,0);return{setMask:function(Ne){ue!==Ne&&!X&&(s.colorMask(Ne,Ne,Ne,Ne),ue=Ne)},setLocked:function(Ne){X=Ne},setClear:function(Ne,De,ot,kt,en){en===!0&&(Ne*=kt,De*=kt,ot*=kt),Pe.set(Ne,De,ot,kt),ge.equals(Pe)===!1&&(s.clearColor(Ne,De,ot,kt),ge.copy(Pe))},reset:function(){X=!1,ue=null,ge.set(-1,0,0,0)}}}function i(){let X=!1,Pe=!1,ue=null,ge=null,Ne=null;return{setReversed:function(De){if(Pe!==De){const ot=e.get("EXT_clip_control");Pe?ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.ZERO_TO_ONE_EXT):ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.NEGATIVE_ONE_TO_ONE_EXT);const kt=Ne;Ne=null,this.setClear(kt)}Pe=De},getReversed:function(){return Pe},setTest:function(De){De?xe(s.DEPTH_TEST):Ce(s.DEPTH_TEST)},setMask:function(De){ue!==De&&!X&&(s.depthMask(De),ue=De)},setFunc:function(De){if(Pe&&(De=E2[De]),ge!==De){switch(De){case Od:s.depthFunc(s.NEVER);break;case Bd:s.depthFunc(s.ALWAYS);break;case Hd:s.depthFunc(s.LESS);break;case co:s.depthFunc(s.LEQUAL);break;case Gd:s.depthFunc(s.EQUAL);break;case Vd:s.depthFunc(s.GEQUAL);break;case Wd:s.depthFunc(s.GREATER);break;case Xd:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ge=De}},setLocked:function(De){X=De},setClear:function(De){Ne!==De&&(Pe&&(De=1-De),s.clearDepth(De),Ne=De)},reset:function(){X=!1,ue=null,ge=null,Ne=null,Pe=!1}}}function o(){let X=!1,Pe=null,ue=null,ge=null,Ne=null,De=null,ot=null,kt=null,en=null;return{setTest:function(wt){X||(wt?xe(s.STENCIL_TEST):Ce(s.STENCIL_TEST))},setMask:function(wt){Pe!==wt&&!X&&(s.stencilMask(wt),Pe=wt)},setFunc:function(wt,Nn,An){(ue!==wt||ge!==Nn||Ne!==An)&&(s.stencilFunc(wt,Nn,An),ue=wt,ge=Nn,Ne=An)},setOp:function(wt,Nn,An){(De!==wt||ot!==Nn||kt!==An)&&(s.stencilOp(wt,Nn,An),De=wt,ot=Nn,kt=An)},setLocked:function(wt){X=wt},setClear:function(wt){en!==wt&&(s.clearStencil(wt),en=wt)},reset:function(){X=!1,Pe=null,ue=null,ge=null,Ne=null,De=null,ot=null,kt=null,en=null}}}const l=new t,c=new i,u=new o,h=new WeakMap,f=new WeakMap;let g={},v={},m=new WeakMap,M=[],E=null,w=!1,y=null,_=null,P=null,A=null,S=null,z=null,N=null,D=new St(0,0,0),F=0,R=!1,b=null,O=null,Z=null,K=null,se=null;const de=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let le=!1,he=0;const G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(G)[1]),le=he>=1):G.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),le=he>=2);let oe=null,ce={};const B=s.getParameter(s.SCISSOR_BOX),te=s.getParameter(s.VIEWPORT),ze=new Ut().fromArray(B),ee=new Ut().fromArray(te);function fe(X,Pe,ue,ge){const Ne=new Uint8Array(4),De=s.createTexture();s.bindTexture(X,De),s.texParameteri(X,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(X,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ot=0;ot<ue;ot++)X===s.TEXTURE_3D||X===s.TEXTURE_2D_ARRAY?s.texImage3D(Pe,0,s.RGBA,1,1,ge,0,s.RGBA,s.UNSIGNED_BYTE,Ne):s.texImage2D(Pe+ot,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ne);return De}const Se={};Se[s.TEXTURE_2D]=fe(s.TEXTURE_2D,s.TEXTURE_2D,1),Se[s.TEXTURE_CUBE_MAP]=fe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[s.TEXTURE_2D_ARRAY]=fe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Se[s.TEXTURE_3D]=fe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),c.setClear(1),u.setClear(0),xe(s.DEPTH_TEST),c.setFunc(co),ct(!1),ut(wm),xe(s.CULL_FACE),j(kr);function xe(X){g[X]!==!0&&(s.enable(X),g[X]=!0)}function Ce(X){g[X]!==!1&&(s.disable(X),g[X]=!1)}function Fe(X,Pe){return v[X]!==Pe?(s.bindFramebuffer(X,Pe),v[X]=Pe,X===s.DRAW_FRAMEBUFFER&&(v[s.FRAMEBUFFER]=Pe),X===s.FRAMEBUFFER&&(v[s.DRAW_FRAMEBUFFER]=Pe),!0):!1}function $e(X,Pe){let ue=M,ge=!1;if(X){ue=m.get(Pe),ue===void 0&&(ue=[],m.set(Pe,ue));const Ne=X.textures;if(ue.length!==Ne.length||ue[0]!==s.COLOR_ATTACHMENT0){for(let De=0,ot=Ne.length;De<ot;De++)ue[De]=s.COLOR_ATTACHMENT0+De;ue.length=Ne.length,ge=!0}}else ue[0]!==s.BACK&&(ue[0]=s.BACK,ge=!0);ge&&s.drawBuffers(ue)}function yt(X){return E!==X?(s.useProgram(X),E=X,!0):!1}const ft={[us]:s.FUNC_ADD,[Gx]:s.FUNC_SUBTRACT,[Vx]:s.FUNC_REVERSE_SUBTRACT};ft[Wx]=s.MIN,ft[Xx]=s.MAX;const Lt={[jx]:s.ZERO,[Yx]:s.ONE,[qx]:s.SRC_COLOR,[Fd]:s.SRC_ALPHA,[e_]:s.SRC_ALPHA_SATURATE,[Qx]:s.DST_COLOR,[Kx]:s.DST_ALPHA,[$x]:s.ONE_MINUS_SRC_COLOR,[kd]:s.ONE_MINUS_SRC_ALPHA,[Jx]:s.ONE_MINUS_DST_COLOR,[Zx]:s.ONE_MINUS_DST_ALPHA,[t_]:s.CONSTANT_COLOR,[n_]:s.ONE_MINUS_CONSTANT_COLOR,[i_]:s.CONSTANT_ALPHA,[r_]:s.ONE_MINUS_CONSTANT_ALPHA};function j(X,Pe,ue,ge,Ne,De,ot,kt,en,wt){if(X===kr){w===!0&&(Ce(s.BLEND),w=!1);return}if(w===!1&&(xe(s.BLEND),w=!0),X!==Hx){if(X!==y||wt!==R){if((_!==us||S!==us)&&(s.blendEquation(s.FUNC_ADD),_=us,S=us),wt)switch(X){case oo:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Tm:s.blendFunc(s.ONE,s.ONE);break;case Am:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case bm:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case oo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Tm:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Am:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case bm:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}P=null,A=null,z=null,N=null,D.set(0,0,0),F=0,y=X,R=wt}return}Ne=Ne||Pe,De=De||ue,ot=ot||ge,(Pe!==_||Ne!==S)&&(s.blendEquationSeparate(ft[Pe],ft[Ne]),_=Pe,S=Ne),(ue!==P||ge!==A||De!==z||ot!==N)&&(s.blendFuncSeparate(Lt[ue],Lt[ge],Lt[De],Lt[ot]),P=ue,A=ge,z=De,N=ot),(kt.equals(D)===!1||en!==F)&&(s.blendColor(kt.r,kt.g,kt.b,en),D.copy(kt),F=en),y=X,R=!1}function pn(X,Pe){X.side===zi?Ce(s.CULL_FACE):xe(s.CULL_FACE);let ue=X.side===Ln;Pe&&(ue=!ue),ct(ue),X.blending===oo&&X.transparent===!1?j(kr):j(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),c.setFunc(X.depthFunc),c.setTest(X.depthTest),c.setMask(X.depthWrite),l.setMask(X.colorWrite);const ge=X.stencilWrite;u.setTest(ge),ge&&(u.setMask(X.stencilWriteMask),u.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),u.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Et(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?xe(s.SAMPLE_ALPHA_TO_COVERAGE):Ce(s.SAMPLE_ALPHA_TO_COVERAGE)}function ct(X){b!==X&&(X?s.frontFace(s.CW):s.frontFace(s.CCW),b=X)}function ut(X){X!==Ox?(xe(s.CULL_FACE),X!==O&&(X===wm?s.cullFace(s.BACK):X===Bx?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ce(s.CULL_FACE),O=X}function Ke(X){X!==Z&&(le&&s.lineWidth(X),Z=X)}function Et(X,Pe,ue){X?(xe(s.POLYGON_OFFSET_FILL),(K!==Pe||se!==ue)&&(s.polygonOffset(Pe,ue),K=Pe,se=ue)):Ce(s.POLYGON_OFFSET_FILL)}function Ye(X){X?xe(s.SCISSOR_TEST):Ce(s.SCISSOR_TEST)}function I(X){X===void 0&&(X=s.TEXTURE0+de-1),oe!==X&&(s.activeTexture(X),oe=X)}function C(X,Pe,ue){ue===void 0&&(oe===null?ue=s.TEXTURE0+de-1:ue=oe);let ge=ce[ue];ge===void 0&&(ge={type:void 0,texture:void 0},ce[ue]=ge),(ge.type!==X||ge.texture!==Pe)&&(oe!==ue&&(s.activeTexture(ue),oe=ue),s.bindTexture(X,Pe||Se[X]),ge.type=X,ge.texture=Pe)}function J(){const X=ce[oe];X!==void 0&&X.type!==void 0&&(s.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function me(){try{s.compressedTexImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function pe(){try{s.compressedTexImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ae(){try{s.texSubImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ie(){try{s.texSubImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ae(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Re(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function at(){try{s.texStorage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Me(){try{s.texStorage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Oe(){try{s.texImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Je(){try{s.texImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function et(X){ze.equals(X)===!1&&(s.scissor(X.x,X.y,X.z,X.w),ze.copy(X))}function Be(X){ee.equals(X)===!1&&(s.viewport(X.x,X.y,X.z,X.w),ee.copy(X))}function gt(X,Pe){let ue=f.get(Pe);ue===void 0&&(ue=new WeakMap,f.set(Pe,ue));let ge=ue.get(X);ge===void 0&&(ge=s.getUniformBlockIndex(Pe,X.name),ue.set(X,ge))}function st(X,Pe){const ge=f.get(Pe).get(X);h.get(Pe)!==ge&&(s.uniformBlockBinding(Pe,ge,X.__bindingPointIndex),h.set(Pe,ge))}function Pt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),c.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),g={},oe=null,ce={},v={},m=new WeakMap,M=[],E=null,w=!1,y=null,_=null,P=null,A=null,S=null,z=null,N=null,D=new St(0,0,0),F=0,R=!1,b=null,O=null,Z=null,K=null,se=null,ze.set(0,0,s.canvas.width,s.canvas.height),ee.set(0,0,s.canvas.width,s.canvas.height),l.reset(),c.reset(),u.reset()}return{buffers:{color:l,depth:c,stencil:u},enable:xe,disable:Ce,bindFramebuffer:Fe,drawBuffers:$e,useProgram:yt,setBlending:j,setMaterial:pn,setFlipSided:ct,setCullFace:ut,setLineWidth:Ke,setPolygonOffset:Et,setScissorTest:Ye,activeTexture:I,bindTexture:C,unbindTexture:J,compressedTexImage2D:me,compressedTexImage3D:pe,texImage2D:Oe,texImage3D:Je,updateUBOMapping:gt,uniformBlockBinding:st,texStorage2D:at,texStorage3D:Me,texSubImage2D:ae,texSubImage3D:Ie,compressedTexSubImage2D:Ae,compressedTexSubImage3D:Re,scissor:et,viewport:Be,reset:Pt}}function M0(s,e,t,i){const o=T2(i);switch(t){case eg:return s*e;case ng:return s*e;case ig:return s*e*2;case rg:return s*e/o.components*o.byteLength;case Lh:return s*e/o.components*o.byteLength;case sg:return s*e*2/o.components*o.byteLength;case Dh:return s*e*2/o.components*o.byteLength;case tg:return s*e*3/o.components*o.byteLength;case Ti:return s*e*4/o.components*o.byteLength;case Nh:return s*e*4/o.components*o.byteLength;case Kl:case Zl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ql:case Jl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Kd:case Qd:return Math.max(s,16)*Math.max(e,8)/4;case $d:case Zd:return Math.max(s,8)*Math.max(e,8)/2;case Jd:case eh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case th:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case nh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ih:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case rh:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case sh:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case oh:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case ah:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case lh:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case ch:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case uh:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case dh:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case hh:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case fh:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case ph:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case mh:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case ec:case gh:case vh:return Math.ceil(s/4)*Math.ceil(e/4)*16;case og:case xh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case _h:case yh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function T2(s){switch(s){case lr:case Z0:return{byteLength:1,components:1};case la:case Q0:case ua:return{byteLength:2,components:1};case Rh:case Ph:return{byteLength:2,components:4};case ms:case Ch:case rr:return{byteLength:4,components:1};case J0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function A2(s,e,t,i,o,l,c){const u=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new _t,g=new WeakMap;let v;const m=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(I,C){return M?new OffscreenCanvas(I,C):ic("canvas")}function w(I,C,J){let me=1;const pe=Ye(I);if((pe.width>J||pe.height>J)&&(me=J/Math.max(pe.width,pe.height)),me<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const ae=Math.floor(me*pe.width),Ie=Math.floor(me*pe.height);v===void 0&&(v=E(ae,Ie));const Ae=C?E(ae,Ie):v;return Ae.width=ae,Ae.height=Ie,Ae.getContext("2d").drawImage(I,0,0,ae,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+ae+"x"+Ie+")."),Ae}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),I;return I}function y(I){return I.generateMipmaps}function _(I){s.generateMipmap(I)}function P(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function A(I,C,J,me,pe=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ae=C;if(C===s.RED&&(J===s.FLOAT&&(ae=s.R32F),J===s.HALF_FLOAT&&(ae=s.R16F),J===s.UNSIGNED_BYTE&&(ae=s.R8)),C===s.RED_INTEGER&&(J===s.UNSIGNED_BYTE&&(ae=s.R8UI),J===s.UNSIGNED_SHORT&&(ae=s.R16UI),J===s.UNSIGNED_INT&&(ae=s.R32UI),J===s.BYTE&&(ae=s.R8I),J===s.SHORT&&(ae=s.R16I),J===s.INT&&(ae=s.R32I)),C===s.RG&&(J===s.FLOAT&&(ae=s.RG32F),J===s.HALF_FLOAT&&(ae=s.RG16F),J===s.UNSIGNED_BYTE&&(ae=s.RG8)),C===s.RG_INTEGER&&(J===s.UNSIGNED_BYTE&&(ae=s.RG8UI),J===s.UNSIGNED_SHORT&&(ae=s.RG16UI),J===s.UNSIGNED_INT&&(ae=s.RG32UI),J===s.BYTE&&(ae=s.RG8I),J===s.SHORT&&(ae=s.RG16I),J===s.INT&&(ae=s.RG32I)),C===s.RGB_INTEGER&&(J===s.UNSIGNED_BYTE&&(ae=s.RGB8UI),J===s.UNSIGNED_SHORT&&(ae=s.RGB16UI),J===s.UNSIGNED_INT&&(ae=s.RGB32UI),J===s.BYTE&&(ae=s.RGB8I),J===s.SHORT&&(ae=s.RGB16I),J===s.INT&&(ae=s.RGB32I)),C===s.RGBA_INTEGER&&(J===s.UNSIGNED_BYTE&&(ae=s.RGBA8UI),J===s.UNSIGNED_SHORT&&(ae=s.RGBA16UI),J===s.UNSIGNED_INT&&(ae=s.RGBA32UI),J===s.BYTE&&(ae=s.RGBA8I),J===s.SHORT&&(ae=s.RGBA16I),J===s.INT&&(ae=s.RGBA32I)),C===s.RGB&&J===s.UNSIGNED_INT_5_9_9_9_REV&&(ae=s.RGB9_E5),C===s.RGBA){const Ie=pe?lc:At.getTransfer(me);J===s.FLOAT&&(ae=s.RGBA32F),J===s.HALF_FLOAT&&(ae=s.RGBA16F),J===s.UNSIGNED_BYTE&&(ae=Ie===It?s.SRGB8_ALPHA8:s.RGBA8),J===s.UNSIGNED_SHORT_4_4_4_4&&(ae=s.RGBA4),J===s.UNSIGNED_SHORT_5_5_5_1&&(ae=s.RGB5_A1)}return(ae===s.R16F||ae===s.R32F||ae===s.RG16F||ae===s.RG32F||ae===s.RGBA16F||ae===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function S(I,C){let J;return I?C===null||C===ms||C===fo?J=s.DEPTH24_STENCIL8:C===rr?J=s.DEPTH32F_STENCIL8:C===la&&(J=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===ms||C===fo?J=s.DEPTH_COMPONENT24:C===rr?J=s.DEPTH_COMPONENT32F:C===la&&(J=s.DEPTH_COMPONENT16),J}function z(I,C){return y(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ai&&I.minFilter!==Fi?Math.log2(Math.max(C.width,C.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?C.mipmaps.length:1}function N(I){const C=I.target;C.removeEventListener("dispose",N),F(C),C.isVideoTexture&&g.delete(C)}function D(I){const C=I.target;C.removeEventListener("dispose",D),b(C)}function F(I){const C=i.get(I);if(C.__webglInit===void 0)return;const J=I.source,me=m.get(J);if(me){const pe=me[C.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&R(I),Object.keys(me).length===0&&m.delete(J)}i.remove(I)}function R(I){const C=i.get(I);s.deleteTexture(C.__webglTexture);const J=I.source,me=m.get(J);delete me[C.__cacheKey],c.memory.textures--}function b(I){const C=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(C.__webglFramebuffer[me]))for(let pe=0;pe<C.__webglFramebuffer[me].length;pe++)s.deleteFramebuffer(C.__webglFramebuffer[me][pe]);else s.deleteFramebuffer(C.__webglFramebuffer[me]);C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer[me])}else{if(Array.isArray(C.__webglFramebuffer))for(let me=0;me<C.__webglFramebuffer.length;me++)s.deleteFramebuffer(C.__webglFramebuffer[me]);else s.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&s.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let me=0;me<C.__webglColorRenderbuffer.length;me++)C.__webglColorRenderbuffer[me]&&s.deleteRenderbuffer(C.__webglColorRenderbuffer[me]);C.__webglDepthRenderbuffer&&s.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const J=I.textures;for(let me=0,pe=J.length;me<pe;me++){const ae=i.get(J[me]);ae.__webglTexture&&(s.deleteTexture(ae.__webglTexture),c.memory.textures--),i.remove(J[me])}i.remove(I)}let O=0;function Z(){O=0}function K(){const I=O;return I>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+o.maxTextures),O+=1,I}function se(I){const C=[];return C.push(I.wrapS),C.push(I.wrapT),C.push(I.wrapR||0),C.push(I.magFilter),C.push(I.minFilter),C.push(I.anisotropy),C.push(I.internalFormat),C.push(I.format),C.push(I.type),C.push(I.generateMipmaps),C.push(I.premultiplyAlpha),C.push(I.flipY),C.push(I.unpackAlignment),C.push(I.colorSpace),C.join()}function de(I,C){const J=i.get(I);if(I.isVideoTexture&&Ke(I),I.isRenderTargetTexture===!1&&I.version>0&&J.__version!==I.version){const me=I.image;if(me===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(J,I,C);return}}t.bindTexture(s.TEXTURE_2D,J.__webglTexture,s.TEXTURE0+C)}function le(I,C){const J=i.get(I);if(I.version>0&&J.__version!==I.version){ee(J,I,C);return}t.bindTexture(s.TEXTURE_2D_ARRAY,J.__webglTexture,s.TEXTURE0+C)}function he(I,C){const J=i.get(I);if(I.version>0&&J.__version!==I.version){ee(J,I,C);return}t.bindTexture(s.TEXTURE_3D,J.__webglTexture,s.TEXTURE0+C)}function G(I,C){const J=i.get(I);if(I.version>0&&J.__version!==I.version){fe(J,I,C);return}t.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture,s.TEXTURE0+C)}const oe={[Qn]:s.REPEAT,[hs]:s.CLAMP_TO_EDGE,[qd]:s.MIRRORED_REPEAT},ce={[Ai]:s.NEAREST,[f_]:s.NEAREST_MIPMAP_NEAREST,[yl]:s.NEAREST_MIPMAP_LINEAR,[Fi]:s.LINEAR,[Ku]:s.LINEAR_MIPMAP_NEAREST,[fs]:s.LINEAR_MIPMAP_LINEAR},B={[v_]:s.NEVER,[E_]:s.ALWAYS,[x_]:s.LESS,[lg]:s.LEQUAL,[__]:s.EQUAL,[S_]:s.GEQUAL,[y_]:s.GREATER,[M_]:s.NOTEQUAL};function te(I,C){if(C.type===rr&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Fi||C.magFilter===Ku||C.magFilter===yl||C.magFilter===fs||C.minFilter===Fi||C.minFilter===Ku||C.minFilter===yl||C.minFilter===fs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,oe[C.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,oe[C.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,oe[C.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,ce[C.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,ce[C.minFilter]),C.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,B[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Ai||C.minFilter!==yl&&C.minFilter!==fs||C.type===rr&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){const J=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,o.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function ze(I,C){let J=!1;I.__webglInit===void 0&&(I.__webglInit=!0,C.addEventListener("dispose",N));const me=C.source;let pe=m.get(me);pe===void 0&&(pe={},m.set(me,pe));const ae=se(C);if(ae!==I.__cacheKey){pe[ae]===void 0&&(pe[ae]={texture:s.createTexture(),usedTimes:0},c.memory.textures++,J=!0),pe[ae].usedTimes++;const Ie=pe[I.__cacheKey];Ie!==void 0&&(pe[I.__cacheKey].usedTimes--,Ie.usedTimes===0&&R(C)),I.__cacheKey=ae,I.__webglTexture=pe[ae].texture}return J}function ee(I,C,J){let me=s.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(me=s.TEXTURE_2D_ARRAY),C.isData3DTexture&&(me=s.TEXTURE_3D);const pe=ze(I,C),ae=C.source;t.bindTexture(me,I.__webglTexture,s.TEXTURE0+J);const Ie=i.get(ae);if(ae.version!==Ie.__version||pe===!0){t.activeTexture(s.TEXTURE0+J);const Ae=At.getPrimaries(At.workingColorSpace),Re=C.colorSpace===Fr?null:At.getPrimaries(C.colorSpace),at=C.colorSpace===Fr||Ae===Re?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let Me=w(C.image,!1,o.maxTextureSize);Me=Et(C,Me);const Oe=l.convert(C.format,C.colorSpace),Je=l.convert(C.type);let et=A(C.internalFormat,Oe,Je,C.colorSpace,C.isVideoTexture);te(me,C);let Be;const gt=C.mipmaps,st=C.isVideoTexture!==!0,Pt=Ie.__version===void 0||pe===!0,X=ae.dataReady,Pe=z(C,Me);if(C.isDepthTexture)et=S(C.format===po,C.type),Pt&&(st?t.texStorage2D(s.TEXTURE_2D,1,et,Me.width,Me.height):t.texImage2D(s.TEXTURE_2D,0,et,Me.width,Me.height,0,Oe,Je,null));else if(C.isDataTexture)if(gt.length>0){st&&Pt&&t.texStorage2D(s.TEXTURE_2D,Pe,et,gt[0].width,gt[0].height);for(let ue=0,ge=gt.length;ue<ge;ue++)Be=gt[ue],st?X&&t.texSubImage2D(s.TEXTURE_2D,ue,0,0,Be.width,Be.height,Oe,Je,Be.data):t.texImage2D(s.TEXTURE_2D,ue,et,Be.width,Be.height,0,Oe,Je,Be.data);C.generateMipmaps=!1}else st?(Pt&&t.texStorage2D(s.TEXTURE_2D,Pe,et,Me.width,Me.height),X&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Me.width,Me.height,Oe,Je,Me.data)):t.texImage2D(s.TEXTURE_2D,0,et,Me.width,Me.height,0,Oe,Je,Me.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){st&&Pt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Pe,et,gt[0].width,gt[0].height,Me.depth);for(let ue=0,ge=gt.length;ue<ge;ue++)if(Be=gt[ue],C.format!==Ti)if(Oe!==null)if(st){if(X)if(C.layerUpdates.size>0){const Ne=M0(Be.width,Be.height,C.format,C.type);for(const De of C.layerUpdates){const ot=Be.data.subarray(De*Ne/Be.data.BYTES_PER_ELEMENT,(De+1)*Ne/Be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,De,Be.width,Be.height,1,Oe,ot)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,0,Be.width,Be.height,Me.depth,Oe,Be.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ue,et,Be.width,Be.height,Me.depth,0,Be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?X&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,0,Be.width,Be.height,Me.depth,Oe,Je,Be.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ue,et,Be.width,Be.height,Me.depth,0,Oe,Je,Be.data)}else{st&&Pt&&t.texStorage2D(s.TEXTURE_2D,Pe,et,gt[0].width,gt[0].height);for(let ue=0,ge=gt.length;ue<ge;ue++)Be=gt[ue],C.format!==Ti?Oe!==null?st?X&&t.compressedTexSubImage2D(s.TEXTURE_2D,ue,0,0,Be.width,Be.height,Oe,Be.data):t.compressedTexImage2D(s.TEXTURE_2D,ue,et,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?X&&t.texSubImage2D(s.TEXTURE_2D,ue,0,0,Be.width,Be.height,Oe,Je,Be.data):t.texImage2D(s.TEXTURE_2D,ue,et,Be.width,Be.height,0,Oe,Je,Be.data)}else if(C.isDataArrayTexture)if(st){if(Pt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Pe,et,Me.width,Me.height,Me.depth),X)if(C.layerUpdates.size>0){const ue=M0(Me.width,Me.height,C.format,C.type);for(const ge of C.layerUpdates){const Ne=Me.data.subarray(ge*ue/Me.data.BYTES_PER_ELEMENT,(ge+1)*ue/Me.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ge,Me.width,Me.height,1,Oe,Je,Ne)}C.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Me.width,Me.height,Me.depth,Oe,Je,Me.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,et,Me.width,Me.height,Me.depth,0,Oe,Je,Me.data);else if(C.isData3DTexture)st?(Pt&&t.texStorage3D(s.TEXTURE_3D,Pe,et,Me.width,Me.height,Me.depth),X&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Me.width,Me.height,Me.depth,Oe,Je,Me.data)):t.texImage3D(s.TEXTURE_3D,0,et,Me.width,Me.height,Me.depth,0,Oe,Je,Me.data);else if(C.isFramebufferTexture){if(Pt)if(st)t.texStorage2D(s.TEXTURE_2D,Pe,et,Me.width,Me.height);else{let ue=Me.width,ge=Me.height;for(let Ne=0;Ne<Pe;Ne++)t.texImage2D(s.TEXTURE_2D,Ne,et,ue,ge,0,Oe,Je,null),ue>>=1,ge>>=1}}else if(gt.length>0){if(st&&Pt){const ue=Ye(gt[0]);t.texStorage2D(s.TEXTURE_2D,Pe,et,ue.width,ue.height)}for(let ue=0,ge=gt.length;ue<ge;ue++)Be=gt[ue],st?X&&t.texSubImage2D(s.TEXTURE_2D,ue,0,0,Oe,Je,Be):t.texImage2D(s.TEXTURE_2D,ue,et,Oe,Je,Be);C.generateMipmaps=!1}else if(st){if(Pt){const ue=Ye(Me);t.texStorage2D(s.TEXTURE_2D,Pe,et,ue.width,ue.height)}X&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Oe,Je,Me)}else t.texImage2D(s.TEXTURE_2D,0,et,Oe,Je,Me);y(C)&&_(me),Ie.__version=ae.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function fe(I,C,J){if(C.image.length!==6)return;const me=ze(I,C),pe=C.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+J);const ae=i.get(pe);if(pe.version!==ae.__version||me===!0){t.activeTexture(s.TEXTURE0+J);const Ie=At.getPrimaries(At.workingColorSpace),Ae=C.colorSpace===Fr?null:At.getPrimaries(C.colorSpace),Re=C.colorSpace===Fr||Ie===Ae?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);const at=C.isCompressedTexture||C.image[0].isCompressedTexture,Me=C.image[0]&&C.image[0].isDataTexture,Oe=[];for(let ge=0;ge<6;ge++)!at&&!Me?Oe[ge]=w(C.image[ge],!0,o.maxCubemapSize):Oe[ge]=Me?C.image[ge].image:C.image[ge],Oe[ge]=Et(C,Oe[ge]);const Je=Oe[0],et=l.convert(C.format,C.colorSpace),Be=l.convert(C.type),gt=A(C.internalFormat,et,Be,C.colorSpace),st=C.isVideoTexture!==!0,Pt=ae.__version===void 0||me===!0,X=pe.dataReady;let Pe=z(C,Je);te(s.TEXTURE_CUBE_MAP,C);let ue;if(at){st&&Pt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Pe,gt,Je.width,Je.height);for(let ge=0;ge<6;ge++){ue=Oe[ge].mipmaps;for(let Ne=0;Ne<ue.length;Ne++){const De=ue[Ne];C.format!==Ti?et!==null?st?X&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne,0,0,De.width,De.height,et,De.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne,gt,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):st?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne,0,0,De.width,De.height,et,Be,De.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne,gt,De.width,De.height,0,et,Be,De.data)}}}else{if(ue=C.mipmaps,st&&Pt){ue.length>0&&Pe++;const ge=Ye(Oe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Pe,gt,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(Me){st?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Oe[ge].width,Oe[ge].height,et,Be,Oe[ge].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,gt,Oe[ge].width,Oe[ge].height,0,et,Be,Oe[ge].data);for(let Ne=0;Ne<ue.length;Ne++){const ot=ue[Ne].image[ge].image;st?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne+1,0,0,ot.width,ot.height,et,Be,ot.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne+1,gt,ot.width,ot.height,0,et,Be,ot.data)}}else{st?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,et,Be,Oe[ge]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,gt,et,Be,Oe[ge]);for(let Ne=0;Ne<ue.length;Ne++){const De=ue[Ne];st?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne+1,0,0,et,Be,De.image[ge]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne+1,gt,et,Be,De.image[ge])}}}y(C)&&_(s.TEXTURE_CUBE_MAP),ae.__version=pe.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function Se(I,C,J,me,pe,ae){const Ie=l.convert(J.format,J.colorSpace),Ae=l.convert(J.type),Re=A(J.internalFormat,Ie,Ae,J.colorSpace),at=i.get(C),Me=i.get(J);if(Me.__renderTarget=C,!at.__hasExternalTextures){const Oe=Math.max(1,C.width>>ae),Je=Math.max(1,C.height>>ae);pe===s.TEXTURE_3D||pe===s.TEXTURE_2D_ARRAY?t.texImage3D(pe,ae,Re,Oe,Je,C.depth,0,Ie,Ae,null):t.texImage2D(pe,ae,Re,Oe,Je,0,Ie,Ae,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),ut(C)?u.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,me,pe,Me.__webglTexture,0,ct(C)):(pe===s.TEXTURE_2D||pe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,me,pe,Me.__webglTexture,ae),t.bindFramebuffer(s.FRAMEBUFFER,null)}function xe(I,C,J){if(s.bindRenderbuffer(s.RENDERBUFFER,I),C.depthBuffer){const me=C.depthTexture,pe=me&&me.isDepthTexture?me.type:null,ae=S(C.stencilBuffer,pe),Ie=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ae=ct(C);ut(C)?u.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ae,ae,C.width,C.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ae,ae,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,ae,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ie,s.RENDERBUFFER,I)}else{const me=C.textures;for(let pe=0;pe<me.length;pe++){const ae=me[pe],Ie=l.convert(ae.format,ae.colorSpace),Ae=l.convert(ae.type),Re=A(ae.internalFormat,Ie,Ae,ae.colorSpace),at=ct(C);J&&ut(C)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,at,Re,C.width,C.height):ut(C)?u.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,at,Re,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,Re,C.width,C.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ce(I,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const me=i.get(C.depthTexture);me.__renderTarget=C,(!me.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),de(C.depthTexture,0);const pe=me.__webglTexture,ae=ct(C);if(C.depthTexture.format===ao)ut(C)?u.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,pe,0,ae):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,pe,0);else if(C.depthTexture.format===po)ut(C)?u.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,pe,0,ae):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,pe,0);else throw new Error("Unknown depthTexture format")}function Fe(I){const C=i.get(I),J=I.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==I.depthTexture){const me=I.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),me){const pe=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,me.removeEventListener("dispose",pe)};me.addEventListener("dispose",pe),C.__depthDisposeCallback=pe}C.__boundDepthTexture=me}if(I.depthTexture&&!C.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");Ce(C.__webglFramebuffer,I)}else if(J){C.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[me]),C.__webglDepthbuffer[me]===void 0)C.__webglDepthbuffer[me]=s.createRenderbuffer(),xe(C.__webglDepthbuffer[me],I,!1);else{const pe=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ae=C.__webglDepthbuffer[me];s.bindRenderbuffer(s.RENDERBUFFER,ae),s.framebufferRenderbuffer(s.FRAMEBUFFER,pe,s.RENDERBUFFER,ae)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=s.createRenderbuffer(),xe(C.__webglDepthbuffer,I,!1);else{const me=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pe=C.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,pe),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,pe)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function $e(I,C,J){const me=i.get(I);C!==void 0&&Se(me.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),J!==void 0&&Fe(I)}function yt(I){const C=I.texture,J=i.get(I),me=i.get(C);I.addEventListener("dispose",D);const pe=I.textures,ae=I.isWebGLCubeRenderTarget===!0,Ie=pe.length>1;if(Ie||(me.__webglTexture===void 0&&(me.__webglTexture=s.createTexture()),me.__version=C.version,c.memory.textures++),ae){J.__webglFramebuffer=[];for(let Ae=0;Ae<6;Ae++)if(C.mipmaps&&C.mipmaps.length>0){J.__webglFramebuffer[Ae]=[];for(let Re=0;Re<C.mipmaps.length;Re++)J.__webglFramebuffer[Ae][Re]=s.createFramebuffer()}else J.__webglFramebuffer[Ae]=s.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){J.__webglFramebuffer=[];for(let Ae=0;Ae<C.mipmaps.length;Ae++)J.__webglFramebuffer[Ae]=s.createFramebuffer()}else J.__webglFramebuffer=s.createFramebuffer();if(Ie)for(let Ae=0,Re=pe.length;Ae<Re;Ae++){const at=i.get(pe[Ae]);at.__webglTexture===void 0&&(at.__webglTexture=s.createTexture(),c.memory.textures++)}if(I.samples>0&&ut(I)===!1){J.__webglMultisampledFramebuffer=s.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Ae=0;Ae<pe.length;Ae++){const Re=pe[Ae];J.__webglColorRenderbuffer[Ae]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,J.__webglColorRenderbuffer[Ae]);const at=l.convert(Re.format,Re.colorSpace),Me=l.convert(Re.type),Oe=A(Re.internalFormat,at,Me,Re.colorSpace,I.isXRRenderTarget===!0),Je=ct(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,Je,Oe,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.RENDERBUFFER,J.__webglColorRenderbuffer[Ae])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(J.__webglDepthRenderbuffer=s.createRenderbuffer(),xe(J.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ae){t.bindTexture(s.TEXTURE_CUBE_MAP,me.__webglTexture),te(s.TEXTURE_CUBE_MAP,C);for(let Ae=0;Ae<6;Ae++)if(C.mipmaps&&C.mipmaps.length>0)for(let Re=0;Re<C.mipmaps.length;Re++)Se(J.__webglFramebuffer[Ae][Re],I,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Re);else Se(J.__webglFramebuffer[Ae],I,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0);y(C)&&_(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let Ae=0,Re=pe.length;Ae<Re;Ae++){const at=pe[Ae],Me=i.get(at);t.bindTexture(s.TEXTURE_2D,Me.__webglTexture),te(s.TEXTURE_2D,at),Se(J.__webglFramebuffer,I,at,s.COLOR_ATTACHMENT0+Ae,s.TEXTURE_2D,0),y(at)&&_(s.TEXTURE_2D)}t.unbindTexture()}else{let Ae=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Ae=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Ae,me.__webglTexture),te(Ae,C),C.mipmaps&&C.mipmaps.length>0)for(let Re=0;Re<C.mipmaps.length;Re++)Se(J.__webglFramebuffer[Re],I,C,s.COLOR_ATTACHMENT0,Ae,Re);else Se(J.__webglFramebuffer,I,C,s.COLOR_ATTACHMENT0,Ae,0);y(C)&&_(Ae),t.unbindTexture()}I.depthBuffer&&Fe(I)}function ft(I){const C=I.textures;for(let J=0,me=C.length;J<me;J++){const pe=C[J];if(y(pe)){const ae=P(I),Ie=i.get(pe).__webglTexture;t.bindTexture(ae,Ie),_(ae),t.unbindTexture()}}}const Lt=[],j=[];function pn(I){if(I.samples>0){if(ut(I)===!1){const C=I.textures,J=I.width,me=I.height;let pe=s.COLOR_BUFFER_BIT;const ae=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ie=i.get(I),Ae=C.length>1;if(Ae)for(let Re=0;Re<C.length;Re++)t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Re=0;Re<C.length;Re++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(pe|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(pe|=s.STENCIL_BUFFER_BIT)),Ae){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ie.__webglColorRenderbuffer[Re]);const at=i.get(C[Re]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,at,0)}s.blitFramebuffer(0,0,J,me,0,0,J,me,pe,s.NEAREST),h===!0&&(Lt.length=0,j.length=0,Lt.push(s.COLOR_ATTACHMENT0+Re),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Lt.push(ae),j.push(ae),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,j)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Lt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Ae)for(let Re=0;Re<C.length;Re++){t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.RENDERBUFFER,Ie.__webglColorRenderbuffer[Re]);const at=i.get(C[Re]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.TEXTURE_2D,at,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&h){const C=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[C])}}}function ct(I){return Math.min(o.maxSamples,I.samples)}function ut(I){const C=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Ke(I){const C=c.render.frame;g.get(I)!==C&&(g.set(I,C),I.update())}function Et(I,C){const J=I.colorSpace,me=I.format,pe=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||J!==go&&J!==Fr&&(At.getTransfer(J)===It?(me!==Ti||pe!==lr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),C}function Ye(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(f.width=I.naturalWidth||I.width,f.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(f.width=I.displayWidth,f.height=I.displayHeight):(f.width=I.width,f.height=I.height),f}this.allocateTextureUnit=K,this.resetTextureUnits=Z,this.setTexture2D=de,this.setTexture2DArray=le,this.setTexture3D=he,this.setTextureCube=G,this.rebindTextures=$e,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=ft,this.updateMultisampleRenderTarget=pn,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=ut}function b2(s,e){function t(i,o=Fr){let l;const c=At.getTransfer(o);if(i===lr)return s.UNSIGNED_BYTE;if(i===Rh)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Ph)return s.UNSIGNED_SHORT_5_5_5_1;if(i===J0)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Z0)return s.BYTE;if(i===Q0)return s.SHORT;if(i===la)return s.UNSIGNED_SHORT;if(i===Ch)return s.INT;if(i===ms)return s.UNSIGNED_INT;if(i===rr)return s.FLOAT;if(i===ua)return s.HALF_FLOAT;if(i===eg)return s.ALPHA;if(i===tg)return s.RGB;if(i===Ti)return s.RGBA;if(i===ng)return s.LUMINANCE;if(i===ig)return s.LUMINANCE_ALPHA;if(i===ao)return s.DEPTH_COMPONENT;if(i===po)return s.DEPTH_STENCIL;if(i===rg)return s.RED;if(i===Lh)return s.RED_INTEGER;if(i===sg)return s.RG;if(i===Dh)return s.RG_INTEGER;if(i===Nh)return s.RGBA_INTEGER;if(i===Kl||i===Zl||i===Ql||i===Jl)if(c===It)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(i===Kl)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Zl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ql)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Jl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(i===Kl)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Zl)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ql)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Jl)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$d||i===Kd||i===Zd||i===Qd)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(i===$d)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Kd)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Zd)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Qd)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Jd||i===eh||i===th)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(i===Jd||i===eh)return c===It?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(i===th)return c===It?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===nh||i===ih||i===rh||i===sh||i===oh||i===ah||i===lh||i===ch||i===uh||i===dh||i===hh||i===fh||i===ph||i===mh)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(i===nh)return c===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ih)return c===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===rh)return c===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===sh)return c===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===oh)return c===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ah)return c===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===lh)return c===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ch)return c===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===uh)return c===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===dh)return c===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===hh)return c===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fh)return c===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ph)return c===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===mh)return c===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ec||i===gh||i===vh)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(i===ec)return c===It?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===gh)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===vh)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===og||i===xh||i===_h||i===yh)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(i===ec)return l.COMPRESSED_RED_RGTC1_EXT;if(i===xh)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===_h)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===yh)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===fo?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:t}}class C2 extends Vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Nt extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const R2={type:"move"};class Td{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let o=null,l=null,c=null;const u=this._targetRay,h=this._grip,f=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(f&&e.hand){c=!0;for(const w of e.hand.values()){const y=t.getJointPose(w,i),_=this._getHandJoint(f,w);y!==null&&(_.matrix.fromArray(y.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=y.radius),_.visible=y!==null}const g=f.joints["index-finger-tip"],v=f.joints["thumb-tip"],m=g.position.distanceTo(v.position),M=.02,E=.005;f.inputState.pinching&&m>M+E?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!f.inputState.pinching&&m<=M-E&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,i),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1));u!==null&&(o=t.getPose(e.targetRaySpace,i),o===null&&l!==null&&(o=l),o!==null&&(u.matrix.fromArray(o.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,o.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(o.linearVelocity)):u.hasLinearVelocity=!1,o.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(o.angularVelocity)):u.hasAngularVelocity=!1,this.dispatchEvent(R2)))}return u!==null&&(u.visible=o!==null),h!==null&&(h.visible=l!==null),f!==null&&(f.visible=c!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Nt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const P2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,L2=`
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

}`;class D2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const o=new Dn,l=e.properties.get(o);l.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=o}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Hr({vertexShader:P2,fragmentShader:L2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rt(new ci(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class N2 extends vo{constructor(e,t){super();const i=this;let o=null,l=1,c=null,u="local-floor",h=1,f=null,g=null,v=null,m=null,M=null,E=null;const w=new D2,y=t.getContextAttributes();let _=null,P=null;const A=[],S=[],z=new _t;let N=null;const D=new Vn;D.viewport=new Ut;const F=new Vn;F.viewport=new Ut;const R=[D,F],b=new C2;let O=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let fe=A[ee];return fe===void 0&&(fe=new Td,A[ee]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(ee){let fe=A[ee];return fe===void 0&&(fe=new Td,A[ee]=fe),fe.getGripSpace()},this.getHand=function(ee){let fe=A[ee];return fe===void 0&&(fe=new Td,A[ee]=fe),fe.getHandSpace()};function K(ee){const fe=S.indexOf(ee.inputSource);if(fe===-1)return;const Se=A[fe];Se!==void 0&&(Se.update(ee.inputSource,ee.frame,f||c),Se.dispatchEvent({type:ee.type,data:ee.inputSource}))}function se(){o.removeEventListener("select",K),o.removeEventListener("selectstart",K),o.removeEventListener("selectend",K),o.removeEventListener("squeeze",K),o.removeEventListener("squeezestart",K),o.removeEventListener("squeezeend",K),o.removeEventListener("end",se),o.removeEventListener("inputsourceschange",de);for(let ee=0;ee<A.length;ee++){const fe=S[ee];fe!==null&&(S[ee]=null,A[ee].disconnect(fe))}O=null,Z=null,w.reset(),e.setRenderTarget(_),M=null,m=null,v=null,o=null,P=null,ze.stop(),i.isPresenting=!1,e.setPixelRatio(N),e.setSize(z.width,z.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){l=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){u=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||c},this.setReferenceSpace=function(ee){f=ee},this.getBaseLayer=function(){return m!==null?m:M},this.getBinding=function(){return v},this.getFrame=function(){return E},this.getSession=function(){return o},this.setSession=async function(ee){if(o=ee,o!==null){if(_=e.getRenderTarget(),o.addEventListener("select",K),o.addEventListener("selectstart",K),o.addEventListener("selectend",K),o.addEventListener("squeeze",K),o.addEventListener("squeezestart",K),o.addEventListener("squeezeend",K),o.addEventListener("end",se),o.addEventListener("inputsourceschange",de),y.xrCompatible!==!0&&await t.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(z),o.renderState.layers===void 0){const fe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:l};M=new XRWebGLLayer(o,t,fe),o.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),P=new gs(M.framebufferWidth,M.framebufferHeight,{format:Ti,type:lr,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let fe=null,Se=null,xe=null;y.depth&&(xe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=y.stencil?po:ao,Se=y.stencil?fo:ms);const Ce={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:l};v=new XRWebGLBinding(o,t),m=v.createProjectionLayer(Ce),o.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),P=new gs(m.textureWidth,m.textureHeight,{format:Ti,type:lr,depthTexture:new Sg(m.textureWidth,m.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(h),f=null,c=await o.requestReferenceSpace(u),ze.setContext(o),ze.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function de(ee){for(let fe=0;fe<ee.removed.length;fe++){const Se=ee.removed[fe],xe=S.indexOf(Se);xe>=0&&(S[xe]=null,A[xe].disconnect(Se))}for(let fe=0;fe<ee.added.length;fe++){const Se=ee.added[fe];let xe=S.indexOf(Se);if(xe===-1){for(let Fe=0;Fe<A.length;Fe++)if(Fe>=S.length){S.push(Se),xe=Fe;break}else if(S[Fe]===null){S[Fe]=Se,xe=Fe;break}if(xe===-1)break}const Ce=A[xe];Ce&&Ce.connect(Se)}}const le=new W,he=new W;function G(ee,fe,Se){le.setFromMatrixPosition(fe.matrixWorld),he.setFromMatrixPosition(Se.matrixWorld);const xe=le.distanceTo(he),Ce=fe.projectionMatrix.elements,Fe=Se.projectionMatrix.elements,$e=Ce[14]/(Ce[10]-1),yt=Ce[14]/(Ce[10]+1),ft=(Ce[9]+1)/Ce[5],Lt=(Ce[9]-1)/Ce[5],j=(Ce[8]-1)/Ce[0],pn=(Fe[8]+1)/Fe[0],ct=$e*j,ut=$e*pn,Ke=xe/(-j+pn),Et=Ke*-j;if(fe.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(Et),ee.translateZ(Ke),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),Ce[10]===-1)ee.projectionMatrix.copy(fe.projectionMatrix),ee.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{const Ye=$e+Ke,I=yt+Ke,C=ct-Et,J=ut+(xe-Et),me=ft*yt/I*Ye,pe=Lt*yt/I*Ye;ee.projectionMatrix.makePerspective(C,J,me,pe,Ye,I),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function oe(ee,fe){fe===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(fe.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(o===null)return;let fe=ee.near,Se=ee.far;w.texture!==null&&(w.depthNear>0&&(fe=w.depthNear),w.depthFar>0&&(Se=w.depthFar)),b.near=F.near=D.near=fe,b.far=F.far=D.far=Se,(O!==b.near||Z!==b.far)&&(o.updateRenderState({depthNear:b.near,depthFar:b.far}),O=b.near,Z=b.far),D.layers.mask=ee.layers.mask|2,F.layers.mask=ee.layers.mask|4,b.layers.mask=D.layers.mask|F.layers.mask;const xe=ee.parent,Ce=b.cameras;oe(b,xe);for(let Fe=0;Fe<Ce.length;Fe++)oe(Ce[Fe],xe);Ce.length===2?G(b,D,F):b.projectionMatrix.copy(D.projectionMatrix),ce(ee,b,xe)};function ce(ee,fe,Se){Se===null?ee.matrix.copy(fe.matrixWorld):(ee.matrix.copy(Se.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(fe.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(fe.projectionMatrix),ee.projectionMatrixInverse.copy(fe.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Mh*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(m===null&&M===null))return h},this.setFoveation=function(ee){h=ee,m!==null&&(m.fixedFoveation=ee),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=ee)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(b)};let B=null;function te(ee,fe){if(g=fe.getViewerPose(f||c),E=fe,g!==null){const Se=g.views;M!==null&&(e.setRenderTargetFramebuffer(P,M.framebuffer),e.setRenderTarget(P));let xe=!1;Se.length!==b.cameras.length&&(b.cameras.length=0,xe=!0);for(let Fe=0;Fe<Se.length;Fe++){const $e=Se[Fe];let yt=null;if(M!==null)yt=M.getViewport($e);else{const Lt=v.getViewSubImage(m,$e);yt=Lt.viewport,Fe===0&&(e.setRenderTargetTextures(P,Lt.colorTexture,m.ignoreDepthValues?void 0:Lt.depthStencilTexture),e.setRenderTarget(P))}let ft=R[Fe];ft===void 0&&(ft=new Vn,ft.layers.enable(Fe),ft.viewport=new Ut,R[Fe]=ft),ft.matrix.fromArray($e.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray($e.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(yt.x,yt.y,yt.width,yt.height),Fe===0&&(b.matrix.copy(ft.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),xe===!0&&b.cameras.push(ft)}const Ce=o.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")){const Fe=v.getDepthInformation(Se[0]);Fe&&Fe.isValid&&Fe.texture&&w.init(e,Fe,o.renderState)}}for(let Se=0;Se<A.length;Se++){const xe=S[Se],Ce=A[Se];xe!==null&&Ce!==void 0&&Ce.update(xe,fe,f||c)}B&&B(ee,fe),fe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:fe}),E=null}const ze=new yg;ze.setAnimationLoop(te),this.setAnimationLoop=function(ee){B=ee},this.dispose=function(){}}}const as=new hn,I2=new Vt;function U2(s,e){function t(y,_){y.matrixAutoUpdate===!0&&y.updateMatrix(),_.value.copy(y.matrix)}function i(y,_){_.color.getRGB(y.fogColor.value,vg(s)),_.isFog?(y.fogNear.value=_.near,y.fogFar.value=_.far):_.isFogExp2&&(y.fogDensity.value=_.density)}function o(y,_,P,A,S){_.isMeshBasicMaterial||_.isMeshLambertMaterial?l(y,_):_.isMeshToonMaterial?(l(y,_),v(y,_)):_.isMeshPhongMaterial?(l(y,_),g(y,_)):_.isMeshStandardMaterial?(l(y,_),m(y,_),_.isMeshPhysicalMaterial&&M(y,_,S)):_.isMeshMatcapMaterial?(l(y,_),E(y,_)):_.isMeshDepthMaterial?l(y,_):_.isMeshDistanceMaterial?(l(y,_),w(y,_)):_.isMeshNormalMaterial?l(y,_):_.isLineBasicMaterial?(c(y,_),_.isLineDashedMaterial&&u(y,_)):_.isPointsMaterial?h(y,_,P,A):_.isSpriteMaterial?f(y,_):_.isShadowMaterial?(y.color.value.copy(_.color),y.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function l(y,_){y.opacity.value=_.opacity,_.color&&y.diffuse.value.copy(_.color),_.emissive&&y.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(y.map.value=_.map,t(_.map,y.mapTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,t(_.alphaMap,y.alphaMapTransform)),_.bumpMap&&(y.bumpMap.value=_.bumpMap,t(_.bumpMap,y.bumpMapTransform),y.bumpScale.value=_.bumpScale,_.side===Ln&&(y.bumpScale.value*=-1)),_.normalMap&&(y.normalMap.value=_.normalMap,t(_.normalMap,y.normalMapTransform),y.normalScale.value.copy(_.normalScale),_.side===Ln&&y.normalScale.value.negate()),_.displacementMap&&(y.displacementMap.value=_.displacementMap,t(_.displacementMap,y.displacementMapTransform),y.displacementScale.value=_.displacementScale,y.displacementBias.value=_.displacementBias),_.emissiveMap&&(y.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,y.emissiveMapTransform)),_.specularMap&&(y.specularMap.value=_.specularMap,t(_.specularMap,y.specularMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest);const P=e.get(_),A=P.envMap,S=P.envMapRotation;A&&(y.envMap.value=A,as.copy(S),as.x*=-1,as.y*=-1,as.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),y.envMapRotation.value.setFromMatrix4(I2.makeRotationFromEuler(as)),y.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=_.reflectivity,y.ior.value=_.ior,y.refractionRatio.value=_.refractionRatio),_.lightMap&&(y.lightMap.value=_.lightMap,y.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,y.lightMapTransform)),_.aoMap&&(y.aoMap.value=_.aoMap,y.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,y.aoMapTransform))}function c(y,_){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,_.map&&(y.map.value=_.map,t(_.map,y.mapTransform))}function u(y,_){y.dashSize.value=_.dashSize,y.totalSize.value=_.dashSize+_.gapSize,y.scale.value=_.scale}function h(y,_,P,A){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,y.size.value=_.size*P,y.scale.value=A*.5,_.map&&(y.map.value=_.map,t(_.map,y.uvTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,t(_.alphaMap,y.alphaMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest)}function f(y,_){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,y.rotation.value=_.rotation,_.map&&(y.map.value=_.map,t(_.map,y.mapTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,t(_.alphaMap,y.alphaMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest)}function g(y,_){y.specular.value.copy(_.specular),y.shininess.value=Math.max(_.shininess,1e-4)}function v(y,_){_.gradientMap&&(y.gradientMap.value=_.gradientMap)}function m(y,_){y.metalness.value=_.metalness,_.metalnessMap&&(y.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,y.metalnessMapTransform)),y.roughness.value=_.roughness,_.roughnessMap&&(y.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,y.roughnessMapTransform)),_.envMap&&(y.envMapIntensity.value=_.envMapIntensity)}function M(y,_,P){y.ior.value=_.ior,_.sheen>0&&(y.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),y.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(y.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,y.sheenColorMapTransform)),_.sheenRoughnessMap&&(y.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,y.sheenRoughnessMapTransform))),_.clearcoat>0&&(y.clearcoat.value=_.clearcoat,y.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(y.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,y.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(y.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Ln&&y.clearcoatNormalScale.value.negate())),_.dispersion>0&&(y.dispersion.value=_.dispersion),_.iridescence>0&&(y.iridescence.value=_.iridescence,y.iridescenceIOR.value=_.iridescenceIOR,y.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(y.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,y.iridescenceMapTransform)),_.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),_.transmission>0&&(y.transmission.value=_.transmission,y.transmissionSamplerMap.value=P.texture,y.transmissionSamplerSize.value.set(P.width,P.height),_.transmissionMap&&(y.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,y.transmissionMapTransform)),y.thickness.value=_.thickness,_.thicknessMap&&(y.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=_.attenuationDistance,y.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(y.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(y.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=_.specularIntensity,y.specularColor.value.copy(_.specularColor),_.specularColorMap&&(y.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,y.specularColorMapTransform)),_.specularIntensityMap&&(y.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,y.specularIntensityMapTransform))}function E(y,_){_.matcap&&(y.matcap.value=_.matcap)}function w(y,_){const P=e.get(_).light;y.referencePosition.value.setFromMatrixPosition(P.matrixWorld),y.nearDistance.value=P.shadow.camera.near,y.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:o}}function z2(s,e,t,i){let o={},l={},c=[];const u=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function h(P,A){const S=A.program;i.uniformBlockBinding(P,S)}function f(P,A){let S=o[P.id];S===void 0&&(E(P),S=g(P),o[P.id]=S,P.addEventListener("dispose",y));const z=A.program;i.updateUBOMapping(P,z);const N=e.render.frame;l[P.id]!==N&&(m(P),l[P.id]=N)}function g(P){const A=v();P.__bindingPointIndex=A;const S=s.createBuffer(),z=P.__size,N=P.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,z,N),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,A,S),S}function v(){for(let P=0;P<u;P++)if(c.indexOf(P)===-1)return c.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(P){const A=o[P.id],S=P.uniforms,z=P.__cache;s.bindBuffer(s.UNIFORM_BUFFER,A);for(let N=0,D=S.length;N<D;N++){const F=Array.isArray(S[N])?S[N]:[S[N]];for(let R=0,b=F.length;R<b;R++){const O=F[R];if(M(O,N,R,z)===!0){const Z=O.__offset,K=Array.isArray(O.value)?O.value:[O.value];let se=0;for(let de=0;de<K.length;de++){const le=K[de],he=w(le);typeof le=="number"||typeof le=="boolean"?(O.__data[0]=le,s.bufferSubData(s.UNIFORM_BUFFER,Z+se,O.__data)):le.isMatrix3?(O.__data[0]=le.elements[0],O.__data[1]=le.elements[1],O.__data[2]=le.elements[2],O.__data[3]=0,O.__data[4]=le.elements[3],O.__data[5]=le.elements[4],O.__data[6]=le.elements[5],O.__data[7]=0,O.__data[8]=le.elements[6],O.__data[9]=le.elements[7],O.__data[10]=le.elements[8],O.__data[11]=0):(le.toArray(O.__data,se),se+=he.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,Z,O.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function M(P,A,S,z){const N=P.value,D=A+"_"+S;if(z[D]===void 0)return typeof N=="number"||typeof N=="boolean"?z[D]=N:z[D]=N.clone(),!0;{const F=z[D];if(typeof N=="number"||typeof N=="boolean"){if(F!==N)return z[D]=N,!0}else if(F.equals(N)===!1)return F.copy(N),!0}return!1}function E(P){const A=P.uniforms;let S=0;const z=16;for(let D=0,F=A.length;D<F;D++){const R=Array.isArray(A[D])?A[D]:[A[D]];for(let b=0,O=R.length;b<O;b++){const Z=R[b],K=Array.isArray(Z.value)?Z.value:[Z.value];for(let se=0,de=K.length;se<de;se++){const le=K[se],he=w(le),G=S%z,oe=G%he.boundary,ce=G+oe;S+=oe,ce!==0&&z-ce<he.storage&&(S+=z-ce),Z.__data=new Float32Array(he.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=S,S+=he.storage}}}const N=S%z;return N>0&&(S+=z-N),P.__size=S,P.__cache={},this}function w(P){const A={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(A.boundary=4,A.storage=4):P.isVector2?(A.boundary=8,A.storage=8):P.isVector3||P.isColor?(A.boundary=16,A.storage=12):P.isVector4?(A.boundary=16,A.storage=16):P.isMatrix3?(A.boundary=48,A.storage=48):P.isMatrix4?(A.boundary=64,A.storage=64):P.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",P),A}function y(P){const A=P.target;A.removeEventListener("dispose",y);const S=c.indexOf(A.__bindingPointIndex);c.splice(S,1),s.deleteBuffer(o[A.id]),delete o[A.id],delete l[A.id]}function _(){for(const P in o)s.deleteBuffer(o[P]);c=[],o={},l={}}return{bind:h,update:f,dispose:_}}class F2{constructor(e={}){const{canvas:t=T_(),context:i=null,depth:o=!0,stencil:l=!1,alpha:c=!1,antialias:u=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:f=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:v=!1,reverseDepthBuffer:m=!1}=e;this.isWebGLRenderer=!0;let M;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=i.getContextAttributes().alpha}else M=c;const E=new Uint32Array(4),w=new Int32Array(4);let y=null,_=null;const P=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Yt,this.toneMapping=Or,this.toneMappingExposure=1;const S=this;let z=!1,N=0,D=0,F=null,R=-1,b=null;const O=new Ut,Z=new Ut;let K=null;const se=new St(0);let de=0,le=t.width,he=t.height,G=1,oe=null,ce=null;const B=new Ut(0,0,le,he),te=new Ut(0,0,le,he);let ze=!1;const ee=new Ih;let fe=!1,Se=!1;const xe=new Vt,Ce=new Vt,Fe=new W,$e=new Ut,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ft=!1;function Lt(){return F===null?G:1}let j=i;function pn(L,Y){return t.getContext(L,Y)}try{const L={alpha:!0,depth:o,stencil:l,antialias:u,premultipliedAlpha:h,preserveDrawingBuffer:f,powerPreference:g,failIfMajorPerformanceCaveat:v};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${bh}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",De,!1),j===null){const Y="webgl2";if(j=pn(Y,L),j===null)throw pn(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let ct,ut,Ke,Et,Ye,I,C,J,me,pe,ae,Ie,Ae,Re,at,Me,Oe,Je,et,Be,gt,st,Pt,X;function Pe(){ct=new G1(j),ct.init(),st=new b2(j,ct),ut=new z1(j,ct,e,st),Ke=new w2(j,ct),ut.reverseDepthBuffer&&m&&Ke.buffers.depth.setReversed(!0),Et=new X1(j),Ye=new c2,I=new A2(j,ct,Ke,Ye,ut,st,Et),C=new k1(S),J=new H1(S),me=new Q_(j),Pt=new I1(j,me),pe=new V1(j,me,Et,Pt),ae=new Y1(j,pe,me,Et),et=new j1(j,ut,I),Me=new F1(Ye),Ie=new l2(S,C,J,ct,ut,Pt,Me),Ae=new U2(S,Ye),Re=new d2,at=new v2(ct),Je=new N1(S,C,J,Ke,ae,M,h),Oe=new S2(S,ae,ut),X=new z2(j,Et,ut,Ke),Be=new U1(j,ct,Et),gt=new W1(j,ct,Et),Et.programs=Ie.programs,S.capabilities=ut,S.extensions=ct,S.properties=Ye,S.renderLists=Re,S.shadowMap=Oe,S.state=Ke,S.info=Et}Pe();const ue=new N2(S,j);this.xr=ue,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){const L=ct.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=ct.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(L){L!==void 0&&(G=L,this.setSize(le,he,!1))},this.getSize=function(L){return L.set(le,he)},this.setSize=function(L,Y,ie=!0){if(ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}le=L,he=Y,t.width=Math.floor(L*G),t.height=Math.floor(Y*G),ie===!0&&(t.style.width=L+"px",t.style.height=Y+"px"),this.setViewport(0,0,L,Y)},this.getDrawingBufferSize=function(L){return L.set(le*G,he*G).floor()},this.setDrawingBufferSize=function(L,Y,ie){le=L,he=Y,G=ie,t.width=Math.floor(L*ie),t.height=Math.floor(Y*ie),this.setViewport(0,0,L,Y)},this.getCurrentViewport=function(L){return L.copy(O)},this.getViewport=function(L){return L.copy(B)},this.setViewport=function(L,Y,ie,re){L.isVector4?B.set(L.x,L.y,L.z,L.w):B.set(L,Y,ie,re),Ke.viewport(O.copy(B).multiplyScalar(G).round())},this.getScissor=function(L){return L.copy(te)},this.setScissor=function(L,Y,ie,re){L.isVector4?te.set(L.x,L.y,L.z,L.w):te.set(L,Y,ie,re),Ke.scissor(Z.copy(te).multiplyScalar(G).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(L){Ke.setScissorTest(ze=L)},this.setOpaqueSort=function(L){oe=L},this.setTransparentSort=function(L){ce=L},this.getClearColor=function(L){return L.copy(Je.getClearColor())},this.setClearColor=function(){Je.setClearColor.apply(Je,arguments)},this.getClearAlpha=function(){return Je.getClearAlpha()},this.setClearAlpha=function(){Je.setClearAlpha.apply(Je,arguments)},this.clear=function(L=!0,Y=!0,ie=!0){let re=0;if(L){let q=!1;if(F!==null){const be=F.texture.format;q=be===Nh||be===Dh||be===Lh}if(q){const be=F.texture.type,Ee=be===lr||be===ms||be===la||be===fo||be===Rh||be===Ph,We=Je.getClearColor(),Ge=Je.getClearAlpha(),tt=We.r,it=We.g,Xe=We.b;Ee?(E[0]=tt,E[1]=it,E[2]=Xe,E[3]=Ge,j.clearBufferuiv(j.COLOR,0,E)):(w[0]=tt,w[1]=it,w[2]=Xe,w[3]=Ge,j.clearBufferiv(j.COLOR,0,w))}else re|=j.COLOR_BUFFER_BIT}Y&&(re|=j.DEPTH_BUFFER_BIT),ie&&(re|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",De,!1),Re.dispose(),at.dispose(),Ye.dispose(),C.dispose(),J.dispose(),ae.dispose(),Pt.dispose(),X.dispose(),Ie.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",xs),ue.removeEventListener("sessionend",ur),Oi.stop()};function ge(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function Ne(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;const L=Et.autoReset,Y=Oe.enabled,ie=Oe.autoUpdate,re=Oe.needsUpdate,q=Oe.type;Pe(),Et.autoReset=L,Oe.enabled=Y,Oe.autoUpdate=ie,Oe.needsUpdate=re,Oe.type=q}function De(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ot(L){const Y=L.target;Y.removeEventListener("dispose",ot),kt(Y)}function kt(L){en(L),Ye.remove(L)}function en(L){const Y=Ye.get(L).programs;Y!==void 0&&(Y.forEach(function(ie){Ie.releaseProgram(ie)}),L.isShaderMaterial&&Ie.releaseShaderCache(L))}this.renderBufferDirect=function(L,Y,ie,re,q,be){Y===null&&(Y=yt);const Ee=q.isMesh&&q.matrixWorld.determinant()<0,We=ga(L,Y,ie,re,q);Ke.setMaterial(re,Ee);let Ge=ie.index,tt=1;if(re.wireframe===!0){if(Ge=pe.getWireframeAttribute(ie),Ge===void 0)return;tt=2}const it=ie.drawRange,Xe=ie.attributes.position;let Mt=it.start*tt,Rt=(it.start+it.count)*tt;be!==null&&(Mt=Math.max(Mt,be.start*tt),Rt=Math.min(Rt,(be.start+be.count)*tt)),Ge!==null?(Mt=Math.max(Mt,0),Rt=Math.min(Rt,Ge.count)):Xe!=null&&(Mt=Math.max(Mt,0),Rt=Math.min(Rt,Xe.count));const xt=Rt-Mt;if(xt<0||xt===1/0)return;Pt.setup(q,re,We,ie,Ge);let xn,lt=Be;if(Ge!==null&&(xn=me.get(Ge),lt=gt,lt.setIndex(xn)),q.isMesh)re.wireframe===!0?(Ke.setLineWidth(re.wireframeLinewidth*Lt()),lt.setMode(j.LINES)):lt.setMode(j.TRIANGLES);else if(q.isLine){let qe=re.linewidth;qe===void 0&&(qe=1),Ke.setLineWidth(qe*Lt()),q.isLineSegments?lt.setMode(j.LINES):q.isLineLoop?lt.setMode(j.LINE_LOOP):lt.setMode(j.LINE_STRIP)}else q.isPoints?lt.setMode(j.POINTS):q.isSprite&&lt.setMode(j.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)lt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(ct.get("WEBGL_multi_draw"))lt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const qe=q._multiDrawStarts,hi=q._multiDrawCounts,bt=q._multiDrawCount,_n=Ge?me.get(Ge).bytesPerElement:1,fi=Ye.get(re).currentProgram.getUniforms();for(let tn=0;tn<bt;tn++)fi.setValue(j,"_gl_DrawID",tn),lt.render(qe[tn]/_n,hi[tn])}else if(q.isInstancedMesh)lt.renderInstances(Mt,xt,q.count);else if(ie.isInstancedBufferGeometry){const qe=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,hi=Math.min(ie.instanceCount,qe);lt.renderInstances(Mt,xt,hi)}else lt.render(Mt,xt)};function wt(L,Y,ie){L.transparent===!0&&L.side===zi&&L.forceSinglePass===!1?(L.side=Ln,L.needsUpdate=!0,_s(L,Y,ie),L.side=Br,L.needsUpdate=!0,_s(L,Y,ie),L.side=zi):_s(L,Y,ie)}this.compile=function(L,Y,ie=null){ie===null&&(ie=L),_=at.get(ie),_.init(Y),A.push(_),ie.traverseVisible(function(q){q.isLight&&q.layers.test(Y.layers)&&(_.pushLight(q),q.castShadow&&_.pushShadow(q))}),L!==ie&&L.traverseVisible(function(q){q.isLight&&q.layers.test(Y.layers)&&(_.pushLight(q),q.castShadow&&_.pushShadow(q))}),_.setupLights();const re=new Set;return L.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const be=q.material;if(be)if(Array.isArray(be))for(let Ee=0;Ee<be.length;Ee++){const We=be[Ee];wt(We,ie,q),re.add(We)}else wt(be,ie,q),re.add(be)}),A.pop(),_=null,re},this.compileAsync=function(L,Y,ie=null){const re=this.compile(L,Y,ie);return new Promise(q=>{function be(){if(re.forEach(function(Ee){Ye.get(Ee).currentProgram.isReady()&&re.delete(Ee)}),re.size===0){q(L);return}setTimeout(be,10)}ct.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let Nn=null;function An(L){Nn&&Nn(L)}function xs(){Oi.stop()}function ur(){Oi.start()}const Oi=new yg;Oi.setAnimationLoop(An),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(L){Nn=L,ue.setAnimationLoop(L),L===null?Oi.stop():Oi.start()},ue.addEventListener("sessionstart",xs),ue.addEventListener("sessionend",ur),this.render=function(L,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(Y),Y=ue.getCamera()),L.isScene===!0&&L.onBeforeRender(S,L,Y,F),_=at.get(L,A.length),_.init(Y),A.push(_),Ce.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),ee.setFromProjectionMatrix(Ce),Se=this.localClippingEnabled,fe=Me.init(this.clippingPlanes,Se),y=Re.get(L,P.length),y.init(),P.push(y),ue.enabled===!0&&ue.isPresenting===!0){const be=S.xr.getDepthSensingMesh();be!==null&&Bi(be,Y,-1/0,S.sortObjects)}Bi(L,Y,0,S.sortObjects),y.finish(),S.sortObjects===!0&&y.sort(oe,ce),ft=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,ft&&Je.addToRenderList(y,L),this.info.render.frame++,fe===!0&&Me.beginShadows();const ie=_.state.shadowsArray;Oe.render(ie,L,Y),fe===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();const re=y.opaque,q=y.transmissive;if(_.setupLights(),Y.isArrayCamera){const be=Y.cameras;if(q.length>0)for(let Ee=0,We=be.length;Ee<We;Ee++){const Ge=be[Ee];Vr(re,q,L,Ge)}ft&&Je.render(L);for(let Ee=0,We=be.length;Ee<We;Ee++){const Ge=be[Ee];Gr(y,L,Ge,Ge.viewport)}}else q.length>0&&Vr(re,q,L,Y),ft&&Je.render(L),Gr(y,L,Y);F!==null&&(I.updateMultisampleRenderTarget(F),I.updateRenderTargetMipmap(F)),L.isScene===!0&&L.onAfterRender(S,L,Y),Pt.resetDefaultState(),R=-1,b=null,A.pop(),A.length>0?(_=A[A.length-1],fe===!0&&Me.setGlobalState(S.clippingPlanes,_.state.camera)):_=null,P.pop(),P.length>0?y=P[P.length-1]:y=null};function Bi(L,Y,ie,re){if(L.visible===!1)return;if(L.layers.test(Y.layers)){if(L.isGroup)ie=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(Y);else if(L.isLight)_.pushLight(L),L.castShadow&&_.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||ee.intersectsSprite(L)){re&&$e.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Ce);const Ee=ae.update(L),We=L.material;We.visible&&y.push(L,Ee,We,ie,$e.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||ee.intersectsObject(L))){const Ee=ae.update(L),We=L.material;if(re&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),$e.copy(L.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),$e.copy(Ee.boundingSphere.center)),$e.applyMatrix4(L.matrixWorld).applyMatrix4(Ce)),Array.isArray(We)){const Ge=Ee.groups;for(let tt=0,it=Ge.length;tt<it;tt++){const Xe=Ge[tt],Mt=We[Xe.materialIndex];Mt&&Mt.visible&&y.push(L,Ee,Mt,ie,$e.z,Xe)}}else We.visible&&y.push(L,Ee,We,ie,$e.z,null)}}const be=L.children;for(let Ee=0,We=be.length;Ee<We;Ee++)Bi(be[Ee],Y,ie,re)}function Gr(L,Y,ie,re){const q=L.opaque,be=L.transmissive,Ee=L.transparent;_.setupLightsView(ie),fe===!0&&Me.setGlobalState(S.clippingPlanes,ie),re&&Ke.viewport(O.copy(re)),q.length>0&&dr(q,Y,ie),be.length>0&&dr(be,Y,ie),Ee.length>0&&dr(Ee,Y,ie),Ke.buffers.depth.setTest(!0),Ke.buffers.depth.setMask(!0),Ke.buffers.color.setMask(!0),Ke.setPolygonOffset(!1)}function Vr(L,Y,ie,re){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[re.id]===void 0&&(_.state.transmissionRenderTarget[re.id]=new gs(1,1,{generateMipmaps:!0,type:ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float")?ua:lr,minFilter:fs,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:At.workingColorSpace}));const be=_.state.transmissionRenderTarget[re.id],Ee=re.viewport||O;be.setSize(Ee.z,Ee.w);const We=S.getRenderTarget();S.setRenderTarget(be),S.getClearColor(se),de=S.getClearAlpha(),de<1&&S.setClearColor(16777215,.5),S.clear(),ft&&Je.render(ie);const Ge=S.toneMapping;S.toneMapping=Or;const tt=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),_.setupLightsView(re),fe===!0&&Me.setGlobalState(S.clippingPlanes,re),dr(L,ie,re),I.updateMultisampleRenderTarget(be),I.updateRenderTargetMipmap(be),ct.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let Xe=0,Mt=Y.length;Xe<Mt;Xe++){const Rt=Y[Xe],xt=Rt.object,xn=Rt.geometry,lt=Rt.material,qe=Rt.group;if(lt.side===zi&&xt.layers.test(re.layers)){const hi=lt.side;lt.side=Ln,lt.needsUpdate=!0,pa(xt,ie,re,xn,lt,qe),lt.side=hi,lt.needsUpdate=!0,it=!0}}it===!0&&(I.updateMultisampleRenderTarget(be),I.updateRenderTargetMipmap(be))}S.setRenderTarget(We),S.setClearColor(se,de),tt!==void 0&&(re.viewport=tt),S.toneMapping=Ge}function dr(L,Y,ie){const re=Y.isScene===!0?Y.overrideMaterial:null;for(let q=0,be=L.length;q<be;q++){const Ee=L[q],We=Ee.object,Ge=Ee.geometry,tt=re===null?Ee.material:re,it=Ee.group;We.layers.test(ie.layers)&&pa(We,Y,ie,Ge,tt,it)}}function pa(L,Y,ie,re,q,be){L.onBeforeRender(S,Y,ie,re,q,be),L.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),q.onBeforeRender(S,Y,ie,re,L,be),q.transparent===!0&&q.side===zi&&q.forceSinglePass===!1?(q.side=Ln,q.needsUpdate=!0,S.renderBufferDirect(ie,Y,re,q,L,be),q.side=Br,q.needsUpdate=!0,S.renderBufferDirect(ie,Y,re,q,L,be),q.side=zi):S.renderBufferDirect(ie,Y,re,q,L,be),L.onAfterRender(S,Y,ie,re,q,be)}function _s(L,Y,ie){Y.isScene!==!0&&(Y=yt);const re=Ye.get(L),q=_.state.lights,be=_.state.shadowsArray,Ee=q.state.version,We=Ie.getParameters(L,q.state,be,Y,ie),Ge=Ie.getProgramCacheKey(We);let tt=re.programs;re.environment=L.isMeshStandardMaterial?Y.environment:null,re.fog=Y.fog,re.envMap=(L.isMeshStandardMaterial?J:C).get(L.envMap||re.environment),re.envMapRotation=re.environment!==null&&L.envMap===null?Y.environmentRotation:L.envMapRotation,tt===void 0&&(L.addEventListener("dispose",ot),tt=new Map,re.programs=tt);let it=tt.get(Ge);if(it!==void 0){if(re.currentProgram===it&&re.lightsStateVersion===Ee)return Ci(L,We),it}else We.uniforms=Ie.getUniforms(L),L.onBeforeCompile(We,S),it=Ie.acquireProgram(We,Ge),tt.set(Ge,it),re.uniforms=We.uniforms;const Xe=re.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Xe.clippingPlanes=Me.uniform),Ci(L,We),re.needsLights=dc(L),re.lightsStateVersion=Ee,re.needsLights&&(Xe.ambientLightColor.value=q.state.ambient,Xe.lightProbe.value=q.state.probe,Xe.directionalLights.value=q.state.directional,Xe.directionalLightShadows.value=q.state.directionalShadow,Xe.spotLights.value=q.state.spot,Xe.spotLightShadows.value=q.state.spotShadow,Xe.rectAreaLights.value=q.state.rectArea,Xe.ltc_1.value=q.state.rectAreaLTC1,Xe.ltc_2.value=q.state.rectAreaLTC2,Xe.pointLights.value=q.state.point,Xe.pointLightShadows.value=q.state.pointShadow,Xe.hemisphereLights.value=q.state.hemi,Xe.directionalShadowMap.value=q.state.directionalShadowMap,Xe.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Xe.spotShadowMap.value=q.state.spotShadowMap,Xe.spotLightMatrix.value=q.state.spotLightMatrix,Xe.spotLightMap.value=q.state.spotLightMap,Xe.pointShadowMap.value=q.state.pointShadowMap,Xe.pointShadowMatrix.value=q.state.pointShadowMatrix),re.currentProgram=it,re.uniformsList=null,it}function ma(L){if(L.uniformsList===null){const Y=L.currentProgram.getUniforms();L.uniformsList=tc.seqWithValue(Y.seq,L.uniforms)}return L.uniformsList}function Ci(L,Y){const ie=Ye.get(L);ie.outputColorSpace=Y.outputColorSpace,ie.batching=Y.batching,ie.batchingColor=Y.batchingColor,ie.instancing=Y.instancing,ie.instancingColor=Y.instancingColor,ie.instancingMorph=Y.instancingMorph,ie.skinning=Y.skinning,ie.morphTargets=Y.morphTargets,ie.morphNormals=Y.morphNormals,ie.morphColors=Y.morphColors,ie.morphTargetsCount=Y.morphTargetsCount,ie.numClippingPlanes=Y.numClippingPlanes,ie.numIntersection=Y.numClipIntersection,ie.vertexAlphas=Y.vertexAlphas,ie.vertexTangents=Y.vertexTangents,ie.toneMapping=Y.toneMapping}function ga(L,Y,ie,re,q){Y.isScene!==!0&&(Y=yt),I.resetTextureUnits();const be=Y.fog,Ee=re.isMeshStandardMaterial?Y.environment:null,We=F===null?S.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:go,Ge=(re.isMeshStandardMaterial?J:C).get(re.envMap||Ee),tt=re.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,it=!!ie.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),Xe=!!ie.morphAttributes.position,Mt=!!ie.morphAttributes.normal,Rt=!!ie.morphAttributes.color;let xt=Or;re.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(xt=S.toneMapping);const xn=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,lt=xn!==void 0?xn.length:0,qe=Ye.get(re),hi=_.state.lights;if(fe===!0&&(Se===!0||L!==b)){const bn=L===b&&re.id===R;Me.setState(re,L,bn)}let bt=!1;re.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==hi.state.version||qe.outputColorSpace!==We||q.isBatchedMesh&&qe.batching===!1||!q.isBatchedMesh&&qe.batching===!0||q.isBatchedMesh&&qe.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&qe.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&qe.instancing===!1||!q.isInstancedMesh&&qe.instancing===!0||q.isSkinnedMesh&&qe.skinning===!1||!q.isSkinnedMesh&&qe.skinning===!0||q.isInstancedMesh&&qe.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&qe.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&qe.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&qe.instancingMorph===!1&&q.morphTexture!==null||qe.envMap!==Ge||re.fog===!0&&qe.fog!==be||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==Me.numPlanes||qe.numIntersection!==Me.numIntersection)||qe.vertexAlphas!==tt||qe.vertexTangents!==it||qe.morphTargets!==Xe||qe.morphNormals!==Mt||qe.morphColors!==Rt||qe.toneMapping!==xt||qe.morphTargetsCount!==lt)&&(bt=!0):(bt=!0,qe.__version=re.version);let _n=qe.currentProgram;bt===!0&&(_n=_s(re,Y,q));let fi=!1,tn=!1,Ri=!1;const zt=_n.getUniforms(),Jn=qe.uniforms;if(Ke.useProgram(_n.program)&&(fi=!0,tn=!0,Ri=!0),re.id!==R&&(R=re.id,tn=!0),fi||b!==L){Ke.buffers.depth.getReversed()?(xe.copy(L.projectionMatrix),b_(xe),C_(xe),zt.setValue(j,"projectionMatrix",xe)):zt.setValue(j,"projectionMatrix",L.projectionMatrix),zt.setValue(j,"viewMatrix",L.matrixWorldInverse);const ei=zt.map.cameraPosition;ei!==void 0&&ei.setValue(j,Fe.setFromMatrixPosition(L.matrixWorld)),ut.logarithmicDepthBuffer&&zt.setValue(j,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&zt.setValue(j,"isOrthographic",L.isOrthographicCamera===!0),b!==L&&(b=L,tn=!0,Ri=!0)}if(q.isSkinnedMesh){zt.setOptional(j,q,"bindMatrix"),zt.setOptional(j,q,"bindMatrixInverse");const bn=q.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),zt.setValue(j,"boneTexture",bn.boneTexture,I))}q.isBatchedMesh&&(zt.setOptional(j,q,"batchingTexture"),zt.setValue(j,"batchingTexture",q._matricesTexture,I),zt.setOptional(j,q,"batchingIdTexture"),zt.setValue(j,"batchingIdTexture",q._indirectTexture,I),zt.setOptional(j,q,"batchingColorTexture"),q._colorsTexture!==null&&zt.setValue(j,"batchingColorTexture",q._colorsTexture,I));const Hi=ie.morphAttributes;if((Hi.position!==void 0||Hi.normal!==void 0||Hi.color!==void 0)&&et.update(q,ie,_n),(tn||qe.receiveShadow!==q.receiveShadow)&&(qe.receiveShadow=q.receiveShadow,zt.setValue(j,"receiveShadow",q.receiveShadow)),re.isMeshGouraudMaterial&&re.envMap!==null&&(Jn.envMap.value=Ge,Jn.flipEnvMap.value=Ge.isCubeTexture&&Ge.isRenderTargetTexture===!1?-1:1),re.isMeshStandardMaterial&&re.envMap===null&&Y.environment!==null&&(Jn.envMapIntensity.value=Y.environmentIntensity),tn&&(zt.setValue(j,"toneMappingExposure",S.toneMappingExposure),qe.needsLights&&va(Jn,Ri),be&&re.fog===!0&&Ae.refreshFogUniforms(Jn,be),Ae.refreshMaterialUniforms(Jn,re,G,he,_.state.transmissionRenderTarget[L.id]),tc.upload(j,ma(qe),Jn,I)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(tc.upload(j,ma(qe),Jn,I),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&zt.setValue(j,"center",q.center),zt.setValue(j,"modelViewMatrix",q.modelViewMatrix),zt.setValue(j,"normalMatrix",q.normalMatrix),zt.setValue(j,"modelMatrix",q.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){const bn=re.uniformsGroups;for(let ei=0,In=bn.length;ei<In;ei++){const xa=bn[ei];X.update(xa,_n),X.bind(xa,_n)}}return _n}function va(L,Y){L.ambientLightColor.needsUpdate=Y,L.lightProbe.needsUpdate=Y,L.directionalLights.needsUpdate=Y,L.directionalLightShadows.needsUpdate=Y,L.pointLights.needsUpdate=Y,L.pointLightShadows.needsUpdate=Y,L.spotLights.needsUpdate=Y,L.spotLightShadows.needsUpdate=Y,L.rectAreaLights.needsUpdate=Y,L.hemisphereLights.needsUpdate=Y}function dc(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(L,Y,ie){Ye.get(L.texture).__webglTexture=Y,Ye.get(L.depthTexture).__webglTexture=ie;const re=Ye.get(L);re.__hasExternalTextures=!0,re.__autoAllocateDepthBuffer=ie===void 0,re.__autoAllocateDepthBuffer||ct.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),re.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,Y){const ie=Ye.get(L);ie.__webglFramebuffer=Y,ie.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(L,Y=0,ie=0){F=L,N=Y,D=ie;let re=!0,q=null,be=!1,Ee=!1;if(L){const Ge=Ye.get(L);if(Ge.__useDefaultFramebuffer!==void 0)Ke.bindFramebuffer(j.FRAMEBUFFER,null),re=!1;else if(Ge.__webglFramebuffer===void 0)I.setupRenderTarget(L);else if(Ge.__hasExternalTextures)I.rebindTextures(L,Ye.get(L.texture).__webglTexture,Ye.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const Xe=L.depthTexture;if(Ge.__boundDepthTexture!==Xe){if(Xe!==null&&Ye.has(Xe)&&(L.width!==Xe.image.width||L.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(L)}}const tt=L.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&(Ee=!0);const it=Ye.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(it[Y])?q=it[Y][ie]:q=it[Y],be=!0):L.samples>0&&I.useMultisampledRTT(L)===!1?q=Ye.get(L).__webglMultisampledFramebuffer:Array.isArray(it)?q=it[ie]:q=it,O.copy(L.viewport),Z.copy(L.scissor),K=L.scissorTest}else O.copy(B).multiplyScalar(G).floor(),Z.copy(te).multiplyScalar(G).floor(),K=ze;if(Ke.bindFramebuffer(j.FRAMEBUFFER,q)&&re&&Ke.drawBuffers(L,q),Ke.viewport(O),Ke.scissor(Z),Ke.setScissorTest(K),be){const Ge=Ye.get(L.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ge.__webglTexture,ie)}else if(Ee){const Ge=Ye.get(L.texture),tt=Y||0;j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,Ge.__webglTexture,ie||0,tt)}R=-1},this.readRenderTargetPixels=function(L,Y,ie,re,q,be,Ee){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=Ye.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ee!==void 0&&(We=We[Ee]),We){Ke.bindFramebuffer(j.FRAMEBUFFER,We);try{const Ge=L.texture,tt=Ge.format,it=Ge.type;if(!ut.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ut.textureTypeReadable(it)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=L.width-re&&ie>=0&&ie<=L.height-q&&j.readPixels(Y,ie,re,q,st.convert(tt),st.convert(it),be)}finally{const Ge=F!==null?Ye.get(F).__webglFramebuffer:null;Ke.bindFramebuffer(j.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(L,Y,ie,re,q,be,Ee){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=Ye.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ee!==void 0&&(We=We[Ee]),We){const Ge=L.texture,tt=Ge.format,it=Ge.type;if(!ut.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ut.textureTypeReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=L.width-re&&ie>=0&&ie<=L.height-q){Ke.bindFramebuffer(j.FRAMEBUFFER,We);const Xe=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,Xe),j.bufferData(j.PIXEL_PACK_BUFFER,be.byteLength,j.STREAM_READ),j.readPixels(Y,ie,re,q,st.convert(tt),st.convert(it),0);const Mt=F!==null?Ye.get(F).__webglFramebuffer:null;Ke.bindFramebuffer(j.FRAMEBUFFER,Mt);const Rt=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await A_(j,Rt,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,Xe),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,be),j.deleteBuffer(Xe),j.deleteSync(Rt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,Y=null,ie=0){L.isTexture!==!0&&(oa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,L=arguments[1]);const re=Math.pow(2,-ie),q=Math.floor(L.image.width*re),be=Math.floor(L.image.height*re),Ee=Y!==null?Y.x:0,We=Y!==null?Y.y:0;I.setTexture2D(L,0),j.copyTexSubImage2D(j.TEXTURE_2D,ie,0,0,Ee,We,q,be),Ke.unbindTexture()},this.copyTextureToTexture=function(L,Y,ie=null,re=null,q=0){L.isTexture!==!0&&(oa("WebGLRenderer: copyTextureToTexture function signature has changed."),re=arguments[0]||null,L=arguments[1],Y=arguments[2],q=arguments[3]||0,ie=null);let be,Ee,We,Ge,tt,it,Xe,Mt,Rt;const xt=L.isCompressedTexture?L.mipmaps[q]:L.image;ie!==null?(be=ie.max.x-ie.min.x,Ee=ie.max.y-ie.min.y,We=ie.isBox3?ie.max.z-ie.min.z:1,Ge=ie.min.x,tt=ie.min.y,it=ie.isBox3?ie.min.z:0):(be=xt.width,Ee=xt.height,We=xt.depth||1,Ge=0,tt=0,it=0),re!==null?(Xe=re.x,Mt=re.y,Rt=re.z):(Xe=0,Mt=0,Rt=0);const xn=st.convert(Y.format),lt=st.convert(Y.type);let qe;Y.isData3DTexture?(I.setTexture3D(Y,0),qe=j.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(I.setTexture2DArray(Y,0),qe=j.TEXTURE_2D_ARRAY):(I.setTexture2D(Y,0),qe=j.TEXTURE_2D),j.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,Y.flipY),j.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),j.pixelStorei(j.UNPACK_ALIGNMENT,Y.unpackAlignment);const hi=j.getParameter(j.UNPACK_ROW_LENGTH),bt=j.getParameter(j.UNPACK_IMAGE_HEIGHT),_n=j.getParameter(j.UNPACK_SKIP_PIXELS),fi=j.getParameter(j.UNPACK_SKIP_ROWS),tn=j.getParameter(j.UNPACK_SKIP_IMAGES);j.pixelStorei(j.UNPACK_ROW_LENGTH,xt.width),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,xt.height),j.pixelStorei(j.UNPACK_SKIP_PIXELS,Ge),j.pixelStorei(j.UNPACK_SKIP_ROWS,tt),j.pixelStorei(j.UNPACK_SKIP_IMAGES,it);const Ri=L.isDataArrayTexture||L.isData3DTexture,zt=Y.isDataArrayTexture||Y.isData3DTexture;if(L.isRenderTargetTexture||L.isDepthTexture){const Jn=Ye.get(L),Hi=Ye.get(Y),bn=Ye.get(Jn.__renderTarget),ei=Ye.get(Hi.__renderTarget);Ke.bindFramebuffer(j.READ_FRAMEBUFFER,bn.__webglFramebuffer),Ke.bindFramebuffer(j.DRAW_FRAMEBUFFER,ei.__webglFramebuffer);for(let In=0;In<We;In++)Ri&&j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Ye.get(L).__webglTexture,q,it+In),L.isDepthTexture?(zt&&j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Ye.get(Y).__webglTexture,q,Rt+In),j.blitFramebuffer(Ge,tt,be,Ee,Xe,Mt,be,Ee,j.DEPTH_BUFFER_BIT,j.NEAREST)):zt?j.copyTexSubImage3D(qe,q,Xe,Mt,Rt+In,Ge,tt,be,Ee):j.copyTexSubImage2D(qe,q,Xe,Mt,Rt+In,Ge,tt,be,Ee);Ke.bindFramebuffer(j.READ_FRAMEBUFFER,null),Ke.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else zt?L.isDataTexture||L.isData3DTexture?j.texSubImage3D(qe,q,Xe,Mt,Rt,be,Ee,We,xn,lt,xt.data):Y.isCompressedArrayTexture?j.compressedTexSubImage3D(qe,q,Xe,Mt,Rt,be,Ee,We,xn,xt.data):j.texSubImage3D(qe,q,Xe,Mt,Rt,be,Ee,We,xn,lt,xt):L.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,q,Xe,Mt,be,Ee,xn,lt,xt.data):L.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,q,Xe,Mt,xt.width,xt.height,xn,xt.data):j.texSubImage2D(j.TEXTURE_2D,q,Xe,Mt,be,Ee,xn,lt,xt);j.pixelStorei(j.UNPACK_ROW_LENGTH,hi),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,bt),j.pixelStorei(j.UNPACK_SKIP_PIXELS,_n),j.pixelStorei(j.UNPACK_SKIP_ROWS,fi),j.pixelStorei(j.UNPACK_SKIP_IMAGES,tn),q===0&&Y.generateMipmaps&&j.generateMipmap(qe),Ke.unbindTexture()},this.copyTextureToTexture3D=function(L,Y,ie=null,re=null,q=0){return L.isTexture!==!0&&(oa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ie=arguments[0]||null,re=arguments[1]||null,L=arguments[2],Y=arguments[3],q=arguments[4]||0),oa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,Y,ie,re,q)},this.initRenderTarget=function(L){Ye.get(L).__webglFramebuffer===void 0&&I.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?I.setTextureCube(L,0):L.isData3DTexture?I.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?I.setTexture2DArray(L,0):I.setTexture2D(L,0),Ke.unbindTexture()},this.resetState=function(){N=0,D=0,F=null,Ke.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return sr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}}class zh{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new St(e),this.density=t}clone(){return new zh(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class bg extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Cg extends xo{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new St(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const rc=new W,sc=new W,S0=new Vt,ia=new hg,Hl=new cc,Ad=new W,E0=new W;class k2 extends fn{constructor(e=new Wn,t=new Cg){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let o=1,l=t.count;o<l;o++)rc.fromBufferAttribute(t,o-1),sc.fromBufferAttribute(t,o),i[o]=i[o-1],i[o]+=rc.distanceTo(sc);e.setAttribute("lineDistance",new Jt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,o=this.matrixWorld,l=e.params.Line.threshold,c=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Hl.copy(i.boundingSphere),Hl.applyMatrix4(o),Hl.radius+=l,e.ray.intersectsSphere(Hl)===!1)return;S0.copy(o).invert(),ia.copy(e.ray).applyMatrix4(S0);const u=l/((this.scale.x+this.scale.y+this.scale.z)/3),h=u*u,f=this.isLineSegments?2:1,g=i.index,m=i.attributes.position;if(g!==null){const M=Math.max(0,c.start),E=Math.min(g.count,c.start+c.count);for(let w=M,y=E-1;w<y;w+=f){const _=g.getX(w),P=g.getX(w+1),A=Gl(this,e,ia,h,_,P);A&&t.push(A)}if(this.isLineLoop){const w=g.getX(E-1),y=g.getX(M),_=Gl(this,e,ia,h,w,y);_&&t.push(_)}}else{const M=Math.max(0,c.start),E=Math.min(m.count,c.start+c.count);for(let w=M,y=E-1;w<y;w+=f){const _=Gl(this,e,ia,h,w,w+1);_&&t.push(_)}if(this.isLineLoop){const w=Gl(this,e,ia,h,E-1,M);w&&t.push(w)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const o=t[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=o.length;l<c;l++){const u=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=l}}}}}function Gl(s,e,t,i,o,l){const c=s.geometry.attributes.position;if(rc.fromBufferAttribute(c,o),sc.fromBufferAttribute(c,l),t.distanceSqToSegment(rc,sc,Ad,E0)>i)return;Ad.applyMatrix4(s.matrixWorld);const h=e.ray.origin.distanceTo(Ad);if(!(h<e.near||h>e.far))return{distance:h,point:E0.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}class bi extends Dn{constructor(e,t,i,o,l,c,u,h,f){super(e,t,i,o,l,c,u,h,f),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Fh extends Wn{constructor(e=1,t=1,i=1,o=32,l=1,c=!1,u=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:o,heightSegments:l,openEnded:c,thetaStart:u,thetaLength:h};const f=this;o=Math.floor(o),l=Math.floor(l);const g=[],v=[],m=[],M=[];let E=0;const w=[],y=i/2;let _=0;P(),c===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(g),this.setAttribute("position",new Jt(v,3)),this.setAttribute("normal",new Jt(m,3)),this.setAttribute("uv",new Jt(M,2));function P(){const S=new W,z=new W;let N=0;const D=(t-e)/i;for(let F=0;F<=l;F++){const R=[],b=F/l,O=b*(t-e)+e;for(let Z=0;Z<=o;Z++){const K=Z/o,se=K*h+u,de=Math.sin(se),le=Math.cos(se);z.x=O*de,z.y=-b*i+y,z.z=O*le,v.push(z.x,z.y,z.z),S.set(de,D,le).normalize(),m.push(S.x,S.y,S.z),M.push(K,1-b),R.push(E++)}w.push(R)}for(let F=0;F<o;F++)for(let R=0;R<l;R++){const b=w[R][F],O=w[R+1][F],Z=w[R+1][F+1],K=w[R][F+1];(e>0||R!==0)&&(g.push(b,O,K),N+=3),(t>0||R!==l-1)&&(g.push(O,Z,K),N+=3)}f.addGroup(_,N,0),_+=N}function A(S){const z=E,N=new _t,D=new W;let F=0;const R=S===!0?e:t,b=S===!0?1:-1;for(let Z=1;Z<=o;Z++)v.push(0,y*b,0),m.push(0,b,0),M.push(.5,.5),E++;const O=E;for(let Z=0;Z<=o;Z++){const se=Z/o*h+u,de=Math.cos(se),le=Math.sin(se);D.x=R*le,D.y=y*b,D.z=R*de,v.push(D.x,D.y,D.z),m.push(0,b,0),N.x=de*.5+.5,N.y=le*.5*b+.5,M.push(N.x,N.y),E++}for(let Z=0;Z<o;Z++){const K=z+Z,se=O+Z;S===!0?g.push(se,se+1,K):g.push(se+1,se,K),F+=3}f.addGroup(_,F,S===!0?1:2),_+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fh(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class kh extends Wn{constructor(e=[],t=[],i=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:o};const l=[],c=[];u(o),f(i),g(),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(l.slice(),3)),this.setAttribute("uv",new Jt(c,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function u(P){const A=new W,S=new W,z=new W;for(let N=0;N<t.length;N+=3)M(t[N+0],A),M(t[N+1],S),M(t[N+2],z),h(A,S,z,P)}function h(P,A,S,z){const N=z+1,D=[];for(let F=0;F<=N;F++){D[F]=[];const R=P.clone().lerp(S,F/N),b=A.clone().lerp(S,F/N),O=N-F;for(let Z=0;Z<=O;Z++)Z===0&&F===N?D[F][Z]=R:D[F][Z]=R.clone().lerp(b,Z/O)}for(let F=0;F<N;F++)for(let R=0;R<2*(N-F)-1;R++){const b=Math.floor(R/2);R%2===0?(m(D[F][b+1]),m(D[F+1][b]),m(D[F][b])):(m(D[F][b+1]),m(D[F+1][b+1]),m(D[F+1][b]))}}function f(P){const A=new W;for(let S=0;S<l.length;S+=3)A.x=l[S+0],A.y=l[S+1],A.z=l[S+2],A.normalize().multiplyScalar(P),l[S+0]=A.x,l[S+1]=A.y,l[S+2]=A.z}function g(){const P=new W;for(let A=0;A<l.length;A+=3){P.x=l[A+0],P.y=l[A+1],P.z=l[A+2];const S=y(P)/2/Math.PI+.5,z=_(P)/Math.PI+.5;c.push(S,1-z)}E(),v()}function v(){for(let P=0;P<c.length;P+=6){const A=c[P+0],S=c[P+2],z=c[P+4],N=Math.max(A,S,z),D=Math.min(A,S,z);N>.9&&D<.1&&(A<.2&&(c[P+0]+=1),S<.2&&(c[P+2]+=1),z<.2&&(c[P+4]+=1))}}function m(P){l.push(P.x,P.y,P.z)}function M(P,A){const S=P*3;A.x=e[S+0],A.y=e[S+1],A.z=e[S+2]}function E(){const P=new W,A=new W,S=new W,z=new W,N=new _t,D=new _t,F=new _t;for(let R=0,b=0;R<l.length;R+=9,b+=6){P.set(l[R+0],l[R+1],l[R+2]),A.set(l[R+3],l[R+4],l[R+5]),S.set(l[R+6],l[R+7],l[R+8]),N.set(c[b+0],c[b+1]),D.set(c[b+2],c[b+3]),F.set(c[b+4],c[b+5]),z.copy(P).add(A).add(S).divideScalar(3);const O=y(z);w(N,b+0,P,O),w(D,b+2,A,O),w(F,b+4,S,O)}}function w(P,A,S,z){z<0&&P.x===1&&(c[A]=P.x-1),S.x===0&&S.z===0&&(c[A]=z/2/Math.PI+.5)}function y(P){return Math.atan2(P.z,-P.x)}function _(P){return Math.atan2(-P.y,Math.sqrt(P.x*P.x+P.z*P.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kh(e.vertices,e.indices,e.radius,e.details)}}class ca extends kh{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],o=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,o,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ca(e.radius,e.detail)}}class Oh extends Wn{constructor(e=.5,t=1,i=32,o=1,l=0,c=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:o,thetaStart:l,thetaLength:c},i=Math.max(3,i),o=Math.max(1,o);const u=[],h=[],f=[],g=[];let v=e;const m=(t-e)/o,M=new W,E=new _t;for(let w=0;w<=o;w++){for(let y=0;y<=i;y++){const _=l+y/i*c;M.x=v*Math.cos(_),M.y=v*Math.sin(_),h.push(M.x,M.y,M.z),f.push(0,0,1),E.x=(M.x/t+1)/2,E.y=(M.y/t+1)/2,g.push(E.x,E.y)}v+=m}for(let w=0;w<o;w++){const y=w*(i+1);for(let _=0;_<i;_++){const P=_+y,A=P,S=P+i+1,z=P+i+2,N=P+1;u.push(A,S,N),u.push(S,z,N)}}this.setIndex(u),this.setAttribute("position",new Jt(h,3)),this.setAttribute("normal",new Jt(f,3)),this.setAttribute("uv",new Jt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oh(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class so extends Wn{constructor(e=1,t=32,i=16,o=0,l=Math.PI*2,c=0,u=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:o,phiLength:l,thetaStart:c,thetaLength:u},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const h=Math.min(c+u,Math.PI);let f=0;const g=[],v=new W,m=new W,M=[],E=[],w=[],y=[];for(let _=0;_<=i;_++){const P=[],A=_/i;let S=0;_===0&&c===0?S=.5/t:_===i&&h===Math.PI&&(S=-.5/t);for(let z=0;z<=t;z++){const N=z/t;v.x=-e*Math.cos(o+N*l)*Math.sin(c+A*u),v.y=e*Math.cos(c+A*u),v.z=e*Math.sin(o+N*l)*Math.sin(c+A*u),E.push(v.x,v.y,v.z),m.copy(v).normalize(),w.push(m.x,m.y,m.z),y.push(N+S,1-A),P.push(f++)}g.push(P)}for(let _=0;_<i;_++)for(let P=0;P<t;P++){const A=g[_][P+1],S=g[_][P],z=g[_+1][P],N=g[_+1][P+1];(_!==0||c>0)&&M.push(A,S,N),(_!==i-1||h<Math.PI)&&M.push(S,z,N)}this.setIndex(M),this.setAttribute("position",new Jt(E,3)),this.setAttribute("normal",new Jt(w,3)),this.setAttribute("uv",new Jt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new so(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class pt extends xo{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ag,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Bh extends fn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new St(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Rg extends Bh{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new St(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const bd=new Vt,w0=new W,T0=new W;class Pg{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.map=null,this.mapPass=null,this.matrix=new Vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ih,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;w0.setFromMatrixPosition(e.matrixWorld),t.position.copy(w0),T0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(T0),t.updateMatrixWorld(),bd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bd),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(bd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const A0=new Vt,ra=new W,Cd=new W;class O2 extends Pg{constructor(){super(new Vn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new _t(4,2),this._viewportCount=6,this._viewports=[new Ut(2,1,1,1),new Ut(0,1,1,1),new Ut(3,1,1,1),new Ut(1,1,1,1),new Ut(3,0,1,1),new Ut(1,0,1,1)],this._cubeDirections=[new W(1,0,0),new W(-1,0,0),new W(0,0,1),new W(0,0,-1),new W(0,1,0),new W(0,-1,0)],this._cubeUps=[new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,0,1),new W(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,o=this.matrix,l=e.distance||i.far;l!==i.far&&(i.far=l,i.updateProjectionMatrix()),ra.setFromMatrixPosition(e.matrixWorld),i.position.copy(ra),Cd.copy(i.position),Cd.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Cd),i.updateMatrixWorld(),o.makeTranslation(-ra.x,-ra.y,-ra.z),A0.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(A0)}}class Eh extends Bh{constructor(e,t,i=0,o=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=o,this.shadow=new O2}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class B2 extends Pg{constructor(){super(new Mg(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class oc extends Bh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new B2}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bh);const ar=.8,Hh=-48,Gh=-48,qt=Math.floor(96/ar),ps=Math.floor(96/ar);let Vl=null;function H2(s,e){let t=null;for(const i of mt.floors)s>=i.xMin&&s<=i.xMax&&e>=i.zMin&&e<=i.zMax&&(t===null||i.y>t)&&(t=i.y);for(const i of mt.ramps)if(s>=i.xMin&&s<=i.xMax&&e>=i.zMin&&e<=i.zMax){const o=i.axis==="x"?Math.max(0,Math.min(1,(s-i.xMin)/(i.xMax-i.xMin))):Math.max(0,Math.min(1,(e-i.zMin)/(i.zMax-i.zMin))),l=i.yStart+(i.yEnd-i.yStart)*o;(t===null||l>t)&&(t=l)}return t}function b0(s,e,t,i){for(const o of mt.solids)if(!o.decorative&&!(o.yMax<=t+.58)&&!(o.yMin>=t+1.65)&&s>=o.xMin-i&&s<=o.xMax+i&&e>=o.zMin-i&&e<=o.zMax+i)return!0;for(const o of mt.orientedBoxes){const l=o.cy-o.halfY;if(o.cy+o.halfY<=t+.58||l>=t+1.65)continue;const u=Math.cos(o.yaw),h=Math.sin(o.yaw),f=s-o.cx,g=e-o.cz,v=f*u-g*h,m=f*h+g*u;if(Math.abs(v)<=o.halfX+i&&Math.abs(m)<=o.halfZ+i)return!0}return!1}function G2(){if(Vl)return Vl;const s=qt*ps,e=new Uint8Array(s),t=new Float32Array(s),i=new Float32Array(s);for(let o=0;o<ps;o++){const l=Gh+(o+.5)*ar;for(let c=0;c<qt;c++){const u=Hh+(c+.5)*ar,h=o*qt+c,f=H2(u,l);if(f===null){e[h]=0,t[h]=-10;continue}t[h]=f,b0(u,l,f,.36)?e[h]=0:(e[h]=1,i[h]=b0(u,l,f,.85)?.65:0)}}return Vl={cols:qt,rows:ps,cell:ar,walkable:e,heights:t,wallPenalty:i},Vl}function wh(s,e){const t=Math.max(0,Math.min(qt-1,Math.floor((s-Hh)/ar))),i=Math.max(0,Math.min(ps-1,Math.floor((e-Gh)/ar)));return[t,i]}function C0(s,e,t){const i=t*qt+e;return{x:Hh+(e+.5)*ar,y:s.heights[i],z:Gh+(t+.5)*ar}}function R0(s,e,t){if(s.walkable[t*qt+e])return[e,t];for(let i=1;i<=8;i++){let o=null,l=1/0;for(let c=-i;c<=i;c++)for(let u=-i;u<=i;u++){const h=e+u,f=t+c;if(h<0||h>=qt||f<0||f>=ps||!s.walkable[f*qt+h])continue;const g=u*u+c*c;g<l&&(l=g,o=[h,f])}if(o)return o}return null}const V2=.68;function W2(s,e,t,i,o){if(i<0||i>=qt||o<0||o>=ps)return!1;const l=t*qt+e,c=o*qt+i;return!(!s.walkable[c]||Math.abs(s.heights[c]-s.heights[l])>V2||e!==i&&t!==o&&(!s.walkable[t*qt+i]||!s.walkable[o*qt+e]))}function X2(s,e,t){const i=Math.hypot(t.x-e.x,t.z-e.z),o=Math.ceil(i/.45);let l=e.y;for(let c=1;c<=o;c++){const u=c/o,h=e.x+(t.x-e.x)*u,f=e.z+(t.z-e.z)*u,[g,v]=wh(h,f),m=v*qt+g;if(!s.walkable[m]||s.wallPenalty[m]>.3)return!1;const M=s.heights[m];if(Math.abs(M-l)>.55)return!1;l=M}return!0}const vs=qt*ps,Wl=new Float32Array(vs),P0=new Float32Array(vs),Rd=new Int32Array(vs),Xl=new Uint32Array(vs),jl=new Uint32Array(vs);let tr=0;const li=new Int32Array(vs),vn=new Float32Array(vs),Pd=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.4142],[1,-1,1.4142],[-1,1,1.4142],[-1,-1,1.4142]];function j2(s,e){const t=G2(),i=wh(s.x,s.z),o=wh(e.x,e.z),l=R0(t,i[0],i[1]),c=R0(t,o[0],o[1]);if(!l||!c)return[];const u=l[1]*qt+l[0],h=c[1]*qt+c[0];if(u===h)return[C0(t,c[0],c[1])];tr++,tr>4294967040&&(Xl.fill(0),jl.fill(0),tr=1);let f=0;const g=(A,S)=>{let z=f++;for(li[z]=A,vn[z]=S;z>0;){const N=z-1>>1;if(vn[N]<=vn[z])break;const D=li[N];li[N]=li[z],li[z]=D;const F=vn[N];vn[N]=vn[z],vn[z]=F,z=N}},v=()=>{const A=li[0];if(f--,f>0){li[0]=li[f],vn[0]=vn[f];let S=0;for(;;){const z=S*2+1,N=z+1;let D=S;if(z<f&&vn[z]<vn[D]&&(D=z),N<f&&vn[N]<vn[D]&&(D=N),D===S)break;const F=li[D];li[D]=li[S],li[S]=F;const R=vn[D];vn[D]=vn[S],vn[S]=R,S=D}}return A};Wl[u]=0;const m=Math.hypot(c[0]-l[0],c[1]-l[1]);P0[u]=m,Rd[u]=-1,jl[u]=tr,g(u,m);let M=!1,E=0;for(;f>0&&E++<14e3;){const A=v();if(Xl[A]===tr)continue;if(Xl[A]=tr,A===h){M=!0;break}const S=A%qt,z=A/qt|0,N=Wl[A];for(let D=0;D<8;D++){const F=S+Pd[D][0],R=z+Pd[D][1];if(!W2(t,S,z,F,R))continue;const b=R*qt+F;if(Xl[b]===tr)continue;const O=N+Pd[D][2]+t.wallPenalty[b];if(jl[b]!==tr||O<Wl[b]){Rd[b]=A,Wl[b]=O;const Z=O+Math.hypot(c[0]-F,c[1]-R);P0[b]=Z,jl[b]=tr,g(b,Z)}}}if(!M)return[];const w=[];let y=h;for(;y!==-1;){const A=y%qt,S=y/qt|0;w.push(C0(t,A,S)),y=Rd[y]}if(w.reverse(),w.length<=2)return w;const _=[w[0]];let P=0;for(;P<w.length-1;){let A=P+1;for(let S=w.length-1;S>P+1;S--)if(X2(t,w[P],w[S])){A=S;break}_.push(w[A]),P=A}return _.length>1?_.slice(1):_}const Lg=.4,Dg=1.82,Y2=1.24,Ii=1.62,Ld=1.06,Vh=.62,q2=22.5,$2=7.4;function Dd(s,e,t){let i=-5;const o=t+Vh;for(const l of mt.floors)s>=l.xMin&&s<=l.xMax&&e>=l.zMin&&e<=l.zMax&&l.y<=o&&l.y>i&&(i=l.y);for(const l of mt.ramps)if(s>=l.xMin&&s<=l.xMax&&e>=l.zMin&&e<=l.zMax){const c=l.axis==="x"?Math.max(0,Math.min(1,(s-l.xMin)/(l.xMax-l.xMin))):Math.max(0,Math.min(1,(e-l.zMin)/(l.zMax-l.zMin))),u=l.yStart+(l.yEnd-l.yStart)*c;u<=o&&u>i&&(i=u)}for(const l of mt.solids)l.decorative||s>=l.xMin-.15&&s<=l.xMax+.15&&e>=l.zMin-.15&&e<=l.zMax+.15&&l.yMax<=o&&l.yMax>i&&(i=l.yMax);return i}function K2(s,e,t){let i=100;for(const o of mt.solids)o.decorative||s>=o.xMin&&s<=o.xMax&&e>=o.zMin&&e<=o.zMax&&o.yMin>t+.4&&o.yMin<i&&(i=o.yMin);return i}function Z2(s,e,t,i){if(i.decorative||i.yMax<=s.y+Vh*.85||i.yMin>=s.y+t-.05)return;const o=Math.max(i.xMin,Math.min(i.xMax,s.x)),l=Math.max(i.zMin,Math.min(i.zMax,s.z)),c=s.x-o,u=s.z-l,h=c*c+u*u;if(!(h>=e*e))if(h>1e-8){const f=Math.sqrt(h),g=e-f;s.x+=c/f*g,s.z+=u/f*g}else{const f=s.x-i.xMin,g=i.xMax-s.x,v=s.z-i.zMin,m=i.zMax-s.z,M=Math.min(f,g,v,m);M===f?s.x=i.xMin-e:M===g?s.x=i.xMax+e:M===v?s.z=i.zMin-e:s.z=i.zMax+e}}function Q2(s,e,t,i){const o=i.cy-i.halfY;if(i.cy+i.halfY<=s.y+Vh*.85||o>=s.y+t-.05)return;const c=Math.cos(i.yaw),u=Math.sin(i.yaw),h=s.x-i.cx,f=s.z-i.cz,g=h*c-f*u,v=h*u+f*c,m=Math.max(-i.halfX,Math.min(i.halfX,g)),M=Math.max(-i.halfZ,Math.min(i.halfZ,v)),E=g-m,w=v-M,y=E*E+w*w;if(y>=e*e)return;let _=0,P=0;if(y>1e-8){const A=Math.sqrt(y),S=e-A;_=E/A*S,P=w/A*S}else{const A=i.halfX-Math.abs(g)+e,S=i.halfZ-Math.abs(v)+e;A<S?_=g>=0?A:-A:P=v>=0?S:-S}s.x+=_*c+P*u,s.z+=-_*u+P*c}function J2(s,e=Lg,t=Dg){for(let i=0;i<3;i++){for(const o of mt.solids)Z2(s,e,t,o);for(const o of mt.orientedBoxes)Q2(s,e,t,o)}s.x=Math.max(-45.5,Math.min(45.5,s.x)),s.z=Math.max(-43.5,Math.min(45.5,s.z))}function Ng(s,e,t,i,o,l,c,u,h,f,g,v,m){let M=0,E=m,w=0,y=0,_=0;if(Math.abs(i)<1e-8){if(s<c||s>f)return null}else{const P=1/i;let A=(c-s)*P,S=(f-s)*P,z=-1;if(A>S){const N=A;A=S,S=N,z=1}if(A>M&&(M=A,w=z,y=0,_=0),E=Math.min(E,S),M>E)return null}if(Math.abs(o)<1e-8){if(e<u||e>g)return null}else{const P=1/o;let A=(u-e)*P,S=(g-e)*P,z=-1;if(A>S){const N=A;A=S,S=N,z=1}if(A>M&&(M=A,w=0,y=z,_=0),E=Math.min(E,S),M>E)return null}if(Math.abs(l)<1e-8){if(t<h||t>v)return null}else{const P=1/l;let A=(h-t)*P,S=(v-t)*P,z=-1;if(A>S){const N=A;A=S,S=N,z=1}if(A>M&&(M=A,w=0,y=0,_=z),E=Math.min(E,S),M>E)return null}return M<=0||M>m?null:{t:M,nx:w,ny:y,nz:_}}function Ig(s,e,t,i,o,l,c,u){const h=Math.cos(c.yaw),f=Math.sin(c.yaw),g=s-c.cx,v=e-c.cy,m=t-c.cz,M=g*h-m*f,E=g*f+m*h,w=i*h-l*f,y=i*f+l*h,_=Ng(M,v,E,w,o,y,-c.halfX,-c.halfY,-c.halfZ,c.halfX,c.halfY,c.halfZ,u);return _?{t:_.t,nx:_.nx*h+_.nz*f,ny:_.ny,nz:-_.nx*f+_.nz*h}:null}function L0(s,e,t,i){const o=Ig(s.x,s.y,s.z,e.x,e.y,e.z,t,i);return o?{t:o.t,point:{x:s.x+e.x*o.t,y:s.y+e.y*o.t,z:s.z+e.z*o.t},normal:{x:o.nx,y:o.ny,z:o.nz}}:null}function Th(s,e,t,i){let o=null,l=t;for(const c of mt.solids){if(c.decorative)continue;const u=Ng(s.x,s.y,s.z,e.x,e.y,e.z,c.xMin,c.yMin,c.zMin,c.xMax,c.yMax,c.zMax,l);u&&u.t<l&&(l=u.t,o={t:u.t,point:{x:s.x+e.x*u.t,y:s.y+e.y*u.t,z:s.z+e.z*u.t},normal:{x:u.nx,y:u.ny,z:u.nz},material:c.material,penetrable:!!c.penetrable})}for(const c of mt.orientedBoxes){const u=Ig(s.x,s.y,s.z,e.x,e.y,e.z,c,l);u&&u.t<l&&(l=u.t,o={t:u.t,point:{x:s.x+e.x*u.t,y:s.y+e.y*u.t,z:s.z+e.z*u.t},normal:{x:u.nx,y:u.ny,z:u.nz},material:c.material,penetrable:!!c.penetrable})}if(e.y<-1e-6)for(const c of mt.floors){const u=(c.y-s.y)/e.y;if(u>0&&u<l){const h=s.x+e.x*u,f=s.z+e.z*u;h>=c.xMin&&h<=c.xMax&&f>=c.zMin&&f<=c.zMax&&(l=u,o={t:u,point:{x:h,y:c.y,z:f},normal:{x:0,y:1,z:0},material:c.material,penetrable:!1})}}for(const c of mt.ramps){let u=0,h=c.yStart;if(c.axis==="x"){u=(c.yEnd-c.yStart)/(c.xMax-c.xMin);const f=e.y-u*e.x;if(Math.abs(f)>1e-6){const g=(h+u*(s.x-c.xMin)-s.y)/f;if(g>0&&g<l){const v=s.x+e.x*g,m=s.z+e.z*g;if(v>=c.xMin&&v<=c.xMax&&m>=c.zMin&&m<=c.zMax){l=g;const M=Math.hypot(u,1);o={t:g,point:{x:v,y:s.y+e.y*g,z:m},normal:{x:-u/M,y:1/M,z:0},material:c.material,penetrable:!1}}}}}else{u=(c.yEnd-c.yStart)/(c.zMax-c.zMin);const f=e.y-u*e.z;if(Math.abs(f)>1e-6){const g=(h+u*(s.z-c.zMin)-s.y)/f;if(g>0&&g<l){const v=s.x+e.x*g,m=s.z+e.z*g;if(v>=c.xMin&&v<=c.xMax&&m>=c.zMin&&m<=c.zMax){l=g;const M=Math.hypot(u,1);o={t:g,point:{x:v,y:s.y+e.y*g,z:m},normal:{x:0,y:1/M,z:-u/M},material:c.material,penetrable:!1}}}}}}return o}function D0(s,e){const t=e.x-s.x,i=e.y-s.y,o=e.z-s.z,l=Math.hypot(t,i,o);if(l<.05)return!0;const c={x:t/l,y:i/l,z:o/l};return Th(s,c,l-.15)===null}function N0(s,e,t,i=0){const o=Math.cos(e),l=Math.sin(e),c=(w,y,_)=>({x:s.x+w*o+_*l,y:s.y+y,z:s.z-w*l+_*o}),u=t*.44,h=c(0,1.62-u,-.02),f=c(0,1.24-u*.85,0),g=c(0,.94-u*.72,0),v=c(-.29,1.19-u*.85,-.08),m=c(.29,1.19-u*.85,-.08),M=c(-.12,.42-u*.25,0),E=c(.12,.42-u*.25,0);return[{zone:"head",cx:h.x,cy:h.y,cz:h.z,halfX:.16,halfY:.175,halfZ:.16,yaw:e},{zone:"chest",cx:f.x,cy:f.y,cz:f.z,halfX:.21,halfY:.21,halfZ:.15,yaw:e},{zone:"stomach",cx:g.x,cy:g.y,cz:g.z,halfX:.19,halfY:.15,halfZ:.14,yaw:e},{zone:"arm",cx:v.x,cy:v.y,cz:v.z,halfX:.1,halfY:.22,halfZ:.18,yaw:e},{zone:"arm",cx:m.x,cy:m.y,cz:m.z,halfX:.1,halfY:.22,halfZ:.18,yaw:e},{zone:"leg",cx:M.x,cy:M.y,cz:M.z,halfX:.11,halfY:.42-u*.18,halfZ:.12,yaw:e},{zone:"leg",cx:E.x,cy:E.y,cz:E.z,halfX:.11,halfY:.42-u*.18,halfZ:.12,yaw:e}]}function Nd(s,e){return{path:[],pathTargetKey:"",repathTimer:Math.random()*.4,targetEnemyId:null,reactionTimer:0,lastEnemyPos:null,strafeDir:Math.random()>.5?1:-1,strafeTimer:1+Math.random()*1.5,stuckCheckPos:{x:0,y:0,z:0},stuckTimer:0,unstickTimer:0,unstickDir:{x:1,y:0,z:0},holdPos:Ug("CT",s,e),entryPos:null,entryReached:!1,skill:.48+Math.random()*.36,preferredSite:e,roleIndex:s,burstTimer:0,pauseTimer:0,lookSweepPhase:Math.random()*Math.PI*2}}function eE(s,e,t){if(s==="CT")return null;const i=mt.waypoints;if(t==="A"){const l=[i.long_doors,i.long_doors,i.catwalk_base,i.long_doors,i.catwalk];return{...l[e%l.length]}}const o=[i.outside_tunnels,i.upper_tunnels,i.lower_tunnels,i.outside_tunnels,i.upper_tunnels];return{...o[e%o.length]}}function Ug(s,e,t){const i=mt.waypoints;if(s==="CT"){const l=[i.a_site,i.a_ramp,i.ct_mid,i.b_site,i.b_plat];return{...l[e%l.length]}}if(t==="A"){const l=[i.a_plant,i.a_long,i.short_a,i.a_site,i.catwalk];return{...l[e%l.length]}}const o=[i.b_plant,i.b_site,i.upper_tunnels,i.b_plat,i.lower_tunnels];return{...o[e%o.length]}}function I0(s,e){let t=s-e;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}function tE(s){return{x:s.pos.x,y:s.pos.y+Ii-s.crouchAmount*.48,z:s.pos.z}}function U0(s){return{x:s.pos.x,y:s.pos.y+1.24-s.crouchAmount*.36,z:s.pos.z}}function z0(s){return{x:s.pos.x,y:s.pos.y+1.62-s.crouchAmount*.42,z:s.pos.z}}function nE(s,e,t,i,o,l,c,u){var N;const h={moveDirX:0,moveDirZ:0,targetYaw:s.yaw,targetPitch:0,fire:!1,reload:!1,crouch:!1,usePlantOrDefuse:!1},f=s.slots[s.activeSlot];s.slots[1]&&(s.slots[1].ammoInMag>0||s.slots[1].reserveAmmo>0)?s.activeSlot!==1&&(h.wantSlot=1):s.slots[2]&&s.activeSlot!==2&&(h.wantSlot=2),f&&f.ammoInMag===0&&f.reserveAmmo>0&&!s.reloading&&(h.reload=!0);const g=tE(s);let v=null,m=1/0;for(const D of t){if(!D.isAlive||D.team===s.team)continue;const F=D.pos.x-s.pos.x,R=D.pos.z-s.pos.z,b=Math.hypot(F,R);if(b>68)continue;const O=Math.atan2(-F,-R),Z=Math.abs(I0(O,s.yaw));if(!(e.targetEnemyId===D.id)&&b>9&&Z>1.25)continue;const se=D0(g,U0(D)),de=!se&&D0(g,z0(D));!se&&!de||(D.spottedUntil=Math.max(D.spottedUntil,l+2.2),D.lastSeenPos={x:D.pos.x,y:D.pos.y,z:D.pos.z},b<m&&(m=b,v=D))}v?(e.targetEnemyId!==v.id&&(e.targetEnemyId=v.id,e.reactionTimer=.24+(1-e.skill)*.28),e.lastEnemyPos={...v.pos}):e.targetEnemyId=null;let M=e.holdPos,E=`hold_${e.roleIndex}`,w=!1,y=!1,_=!1;const P=i.status==="carried"&&i.carrierId===s.id;if(i.status==="planted")if(s.team==="CT"){M={x:i.x,y:i.y,z:i.z},E="planted_bomb";const D=Math.hypot(i.x-s.pos.x,i.z-s.pos.z);D<2&&u&&(!v||D<1.8&&m>12)?(y=!0,_=!0):D<5.5&&!u&&(_=!0)}else{const D=Math.hypot(i.x-s.pos.x,i.z-s.pos.z);M={x:i.x,y:i.y,z:i.z},E="defend_plant",D<8.5&&(_=!0)}else if(s.team==="T")if(i.status==="dropped")M={x:i.x,y:i.y,z:i.z},E="dropped_bomb";else if(P){if(e.entryPos&&!e.entryReached&&(Math.hypot(e.entryPos.x-s.pos.x,e.entryPos.z-s.pos.z)<2.8?e.entryReached=!0:(M=e.entryPos,E=`entry_${c}_${e.roleIndex}`)),!e.entryPos||e.entryReached){M=c==="A"?mt.waypoints.a_plant:mt.waypoints.b_plant,E=`plant_${c}`;const F=sa(s.pos.x,s.pos.y,s.pos.z);(F===c&&!v||F&&!v)&&(w=!0,_=!0)}}else e.entryPos&&!e.entryReached?Math.hypot(e.entryPos.x-s.pos.x,e.entryPos.z-s.pos.z)<2.8?e.entryReached=!0:(M=e.entryPos,E=`entry_${c}_${e.roleIndex}`):(M=e.holdPos,E=`t_exec_${c}_${e.roleIndex}`,Math.hypot(M.x-s.pos.x,M.z-s.pos.z)<3.5&&(_=!0));else e.lastEnemyPos&&l%10>7?(M=e.lastEnemyPos,E=`investigate_${e.roleIndex}`):Math.hypot(M.x-s.pos.x,M.z-s.pos.z)<2.2&&(_=!0);if(!_&&!w&&!y){for(e.repathTimer-=o,(e.repathTimer<=0||e.pathTargetKey!==E||e.path.length===0)&&(e.path=j2(s.pos,M),e.pathTargetKey=E,e.repathTimer=.85+Math.random()*.55);e.path.length>0;){const D=e.path[0];if(Math.hypot(D.x-s.pos.x,D.z-s.pos.z)<1.15)e.path.shift();else break}if(e.path.length>0){const D=e.path[0],F=D.x-s.pos.x,R=D.z-s.pos.z,b=Math.hypot(F,R)||1;h.moveDirX=F/b,h.moveDirZ=R/b}if(e.stuckTimer+=o,e.stuckTimer>=.75){const D=Math.hypot(s.pos.x-e.stuckCheckPos.x,s.pos.z-e.stuckCheckPos.z);if(e.stuckCheckPos={...s.pos},e.stuckTimer=0,D<.4&&Math.hypot(h.moveDirX,h.moveDirZ)>.2){const F=Math.random()>.5?1:-1;e.unstickDir={x:-h.moveDirZ*F,y:0,z:h.moveDirX*F},e.unstickTimer=.45,e.repathTimer=0}}e.unstickTimer>0&&(e.unstickTimer-=o,h.moveDirX=h.moveDirX*.35+e.unstickDir.x*.85,h.moveDirZ=h.moveDirZ*.35+e.unstickDir.z*.85)}let A=0,S=0;for(const D of t){if(!D.isAlive||D.id===s.id)continue;const F=s.pos.x-D.pos.x,R=s.pos.z-D.pos.z,b=Math.hypot(F,R);if(b>.01&&b<1.35){const O=(1.35-b)/1.35;A+=F/b*O*.75,S+=R/b*O*.75}}h.moveDirX+=A,h.moveDirZ+=S;const z=Math.hypot(h.moveDirX,h.moveDirZ);if(z>1&&(h.moveDirX/=z,h.moveDirZ/=z),w||y)return h.usePlantOrDefuse=!0,h.moveDirX=0,h.moveDirZ=0,h.crouch=!0,i.status==="planted"&&(h.targetYaw=Math.atan2(-(i.x-s.pos.x),-(i.z-s.pos.z)),h.targetPitch=-.55),h;if(v){const D=e.skill>.76&&Math.random()<.35?z0(v):U0(v),F=D.x-g.x,R=D.y-g.y,b=D.z-g.z,O=Math.hypot(F,b)||1,Z=(1-e.skill)*.055;h.targetYaw=Math.atan2(-F,-b)+Math.sin(l*4.3+e.roleIndex)*Z,h.targetPitch=Math.atan2(R,O)+Math.cos(l*3.7+e.roleIndex)*Z*.6,e.strafeTimer-=o,e.strafeTimer<=0&&(e.strafeDir*=-1,e.strafeTimer=.55+Math.random()*.75);const K=Math.cos(h.targetYaw),se=-Math.sin(h.targetYaw);m<16?(h.moveDirX=K*e.strafeDir*.75,h.moveDirZ=se*e.strafeDir*.75):(h.moveDirX*=.25,h.moveDirZ*=.25,h.crouch=m>24&&e.skill>.65),((N=s.slots[1])==null?void 0:N.defId)==="awp"&&m>12&&(h.scopeDesired=!0),e.reactionTimer-=o,e.reactionTimer<=0&&Math.abs(I0(h.targetYaw,s.yaw))<.24&&(e.pauseTimer>0?e.pauseTimer-=o:(h.fire=!0,e.burstTimer+=o,e.burstTimer>.38+e.skill*.25&&(e.burstTimer=0,e.pauseTimer=.22+(1-e.skill)*.22)))}else Math.hypot(h.moveDirX,h.moveDirZ)>.25?(h.targetYaw=Math.atan2(-h.moveDirX,-h.moveDirZ),h.targetPitch=0):(e.lookSweepPhase+=o*.75,h.targetYaw=s.yaw+Math.sin(e.lookSweepPhase)*.015,h.targetPitch=0);return h}class iE{constructor(){Te(this,"ctx",null);Te(this,"noiseBuffer",null);Te(this,"masterGain",null);Te(this,"muted",!1)}unlock(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.muted?0:.72,this.masterGain.connect(this.ctx.destination),this.noiseBuffer=this.createNoiseBuffer(this.ctx,1.8)}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}setMuted(e){this.muted=e,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(e?0:.72,this.ctx.currentTime,.02)}createNoiseBuffer(e,t){const i=Math.floor(e.sampleRate*t),o=e.createBuffer(1,i,e.sampleRate),l=o.getChannelData(0);for(let c=0;c<i;c++)l[c]=Math.random()*2-1;return o}makeSpatialChain(e,t,i,o=8,l=85){if(!this.ctx||!this.masterGain||this.muted)return null;if(!e||t===void 0||!i)return{node:this.masterGain,gainScale:1};const c=i.x-e.x,u=i.y-e.y,h=i.z-e.z,f=Math.hypot(c,u,h);if(f>l)return null;const g=Math.min(1,o/Math.max(o,f*1.15)),v=Math.cos(t),m=-Math.sin(t),M=f>.1?Math.max(-.95,Math.min(.95,(c*v+h*m)/f)):0;if(typeof this.ctx.createStereoPanner=="function"){const E=this.ctx.createStereoPanner();return E.pan.value=M,E.connect(this.masterGain),{node:E,gainScale:g}}return{node:this.masterGain,gainScale:g}}noiseBurst(e,t,i,o,l,c,u=1,h=0){if(!this.ctx||!this.noiseBuffer)return;const f=this.ctx.currentTime+h,g=this.ctx.createBufferSource();g.buffer=this.noiseBuffer;const v=this.ctx.createBiquadFilter();v.type=o,v.Q.value=u,v.frequency.setValueAtTime(l,f),c!==l&&v.frequency.exponentialRampToValueAtTime(Math.max(40,c),f+i);const m=this.ctx.createGain();m.gain.setValueAtTime(1e-4,f),m.gain.linearRampToValueAtTime(Math.max(2e-4,t),f+.004),m.gain.exponentialRampToValueAtTime(1e-4,f+i),g.connect(v),v.connect(m),m.connect(e),g.start(f),g.stop(f+i+.02)}tone(e,t,i,o,l,c,u=0){if(!this.ctx)return;const h=this.ctx.currentTime+u,f=this.ctx.createOscillator();f.type=t,f.frequency.setValueAtTime(i,h),o!==i&&f.frequency.exponentialRampToValueAtTime(Math.max(25,o),h+c);const g=this.ctx.createGain();g.gain.setValueAtTime(1e-4,h),g.gain.linearRampToValueAtTime(Math.max(2e-4,l),h+.004),g.gain.exponentialRampToValueAtTime(1e-4,h+c),f.connect(g),g.connect(e),f.start(h),f.stop(h+c+.02)}playGunshot(e,t,i,o,l){if(!this.ctx||this.muted)return;const c=t?this.makeSpatialChain():this.makeSpatialChain(i,o,l,10,100);if(!c)return;const u=c.gainScale*(t?1:.72),h=c.node;switch(e){case"ak47":this.tone(h,"triangle",165,42,.58*u,.14),this.noiseBurst(h,.52*u,.14,"bandpass",1400,380,.75),this.noiseBurst(h,.34*u,.24,"lowpass",2600,260,.5,.01),this.tone(h,"square",820,260,.09*u,.04,.025);break;case"m4a4":this.tone(h,"triangle",220,65,.36*u,.1),this.noiseBurst(h,.42*u,.1,"bandpass",2200,680,.9),this.noiseBurst(h,.22*u,.16,"highpass",1400,900,.7,.008);break;case"awp":this.tone(h,"sawtooth",120,28,.72*u,.38),this.noiseBurst(h,.72*u,.32,"bandpass",1100,180,.5),this.noiseBurst(h,.42*u,.78,"lowpass",1800,180,.4,.03),t&&(this.tone(h,"square",640,420,.06,.045,.48),this.noiseBurst(h,.08,.06,"bandpass",2400,1600,2,.55),this.tone(h,"square",520,740,.06,.045,.68));break;case"glock":this.tone(h,"triangle",290,95,.26*u,.075),this.noiseBurst(h,.28*u,.075,"bandpass",2600,900,1.1);break;case"usp":this.tone(h,"sine",240,90,.2*u,.055),this.noiseBurst(h,.19*u,.065,"highpass",2200,3800,1.3);break;case"deagle":this.tone(h,"sawtooth",180,48,.52*u,.2),this.noiseBurst(h,.56*u,.2,"bandpass",1650,340,.65),this.tone(h,"sine",1350,780,.08*u,.12,.01);break;case"knife":this.noiseBurst(h,.22*u,.12,"bandpass",2600,820,1.8);break}}playReload(e,t){if(!(!this.ctx||!this.masterGain||this.muted))if(e==="start")this.tone(this.masterGain,"square",540,320,.08,.045),this.noiseBurst(this.masterGain,.09,.06,"bandpass",1800,900,2.2,.05);else{const i=t==="awp"?420:620;this.tone(this.masterGain,"triangle",180,110,.14,.055),this.noiseBurst(this.masterGain,.12,.07,"bandpass",2100,1200,1.8,.08),this.tone(this.masterGain,"square",i,i*1.35,.085,.055,.14)}}playScope(){!this.ctx||!this.masterGain||this.muted||(this.tone(this.masterGain,"sine",1400,2200,.08,.04),this.noiseBurst(this.masterGain,.07,.035,"highpass",3e3,4200,2,.015))}playFootstep(e,t,i,o,l){if(!this.ctx||this.muted)return;const c=t?this.makeSpatialChain():this.makeSpatialChain(i,o,l,4.5,28);if(!c)return;const u=c.gainScale*(t?.14:.16);e==="wood"||e==="crate"?(this.tone(c.node,"triangle",140,75,u*1.2,.065),this.noiseBurst(c.node,u*.8,.06,"bandpass",620,320,1.6)):e==="tunnel"||e==="stone"?(this.noiseBurst(c.node,u,.08,"bandpass",1200,480,1.2),this.tone(c.node,"sine",110,58,u*.7,.06)):this.noiseBurst(c.node,u*1.15,.09,"bandpass",1500,620,.85)}playHitFeedback(e){!this.ctx||!this.masterGain||this.muted||(e?(this.tone(this.masterGain,"sine",1680,2480,.24,.09),this.tone(this.masterGain,"triangle",2920,1980,.14,.14,.012)):(this.tone(this.masterGain,"triangle",220,95,.14,.055),this.noiseBurst(this.masterGain,.09,.04,"bandpass",900,400,1.4)))}playKillChime(e){if(!this.ctx||!this.masterGain||this.muted)return;const t=e?660:523.25;this.tone(this.masterGain,"sine",t,t,.12,.11,.04),this.tone(this.masterGain,"sine",t*1.5,t*1.5,.12,.16,.11)}playBulletImpact(e,t,i,o){const l=this.makeSpatialChain(t,i,o,5,45);if(!l)return;const c=l.gainScale*.14;e==="wood"||e==="crate"?this.noiseBurst(l.node,c*1.1,.07,"bandpass",1e3,380,1.5):e==="metal"?this.tone(l.node,"sine",2100+Math.random()*600,1200,c*.65,.09):this.noiseBurst(l.node,c,.06,"bandpass",1800,500,1.1)}playBombBeep(e,t,i,o){const l=this.makeSpatialChain(t,i,o,9,95);if(!l)return;const c=2300+e*950;this.tone(l.node,"square",c,c*.99,.16*l.gainScale,.075)}playPlantKeypad(){if(!this.ctx||!this.masterGain||this.muted)return;const e=1400+Math.random()*520;this.tone(this.masterGain,"sine",e,e,.1,.055)}playBombPlanted(){!this.ctx||!this.masterGain||this.muted||(this.tone(this.masterGain,"triangle",440,440,.14,.12,0),this.tone(this.masterGain,"triangle",660,660,.14,.12,.12),this.tone(this.masterGain,"triangle",880,880,.16,.25,.24))}playDefuseStart(){!this.ctx||!this.masterGain||this.muted||(this.tone(this.masterGain,"square",920,1220,.1,.06),this.tone(this.masterGain,"square",1320,1520,.09,.06,.07))}playBombDefused(){!this.ctx||!this.masterGain||this.muted||(this.tone(this.masterGain,"sine",523.25,523.25,.16,.16,0),this.tone(this.masterGain,"sine",659.25,659.25,.16,.18,.12),this.tone(this.masterGain,"sine",783.99,783.99,.18,.35,.24))}playBombExplosion(e,t,i){const o=this.makeSpatialChain(e,t,i,18,160),l=o?o.node:this.masterGain;if(!l)return;const c=o?Math.max(.45,o.gainScale):1;this.tone(l,"sawtooth",95,22,.85*c,1.45),this.noiseBurst(l,.92*c,1.65,"lowpass",950,110,.45),this.noiseBurst(l,.58*c,.95,"bandpass",420,90,.7,.05),this.tone(l,"sine",3400,3200,.05*c,1.2,.06)}playRoundEnd(e){!this.ctx||!this.masterGain||this.muted||(e?(this.tone(this.masterGain,"triangle",440,440,.13,.18,0),this.tone(this.masterGain,"triangle",554.37,554.37,.13,.18,.14),this.tone(this.masterGain,"triangle",659.25,659.25,.16,.45,.28)):(this.tone(this.masterGain,"triangle",349.23,329.63,.13,.22,0),this.tone(this.masterGain,"triangle",293.66,261.63,.15,.45,.22)))}playPickup(){!this.ctx||!this.masterGain||this.muted||this.tone(this.masterGain,"sine",680,1020,.09,.08)}}function rE(s){const e=new Nt,t=new pt({color:2500909,roughness:.42,metalness:.65}),i=new pt({color:4541010,roughness:.35,metalness:.72}),o=new pt({color:8144932,roughness:.76,metalness:.05}),l=new pt({color:4938811,roughness:.62,metalness:.1}),c=new pt({color:12765390,roughness:.22,metalness:.88}),u=(h,f,g,v,m,M,E)=>{const w=new rt(new Gt(h,f,g),v);return w.position.set(m,M,E),w.castShadow=!0,e.add(w),w};if(s==="ak47"){u(.055,.085,.34,t,0,0,-.14),u(.05,.075,.22,o,0,-.02,.12),u(.048,.055,.22,o,0,.01,-.36),u(.024,.024,.26,i,0,.018,-.58);const h=u(.036,.17,.068,o,0,-.11,-.2);h.rotation.x=.26,u(.04,.09,.045,o,0,-.07,-.02)}else s==="m4a4"?(u(.056,.088,.32,t,0,0,-.14),u(.048,.078,.2,t,0,0,.12),u(.052,.062,.24,i,0,.008,-.38),u(.022,.022,.24,i,0,.012,-.6),u(.035,.15,.058,t,0,-.1,-.21),u(.036,.08,.04,t,0,-.07,-.02),u(.028,.035,.08,t,0,.06,-.12)):s==="awp"?(u(.062,.095,.56,l,0,-.01,-.16),u(.056,.08,.22,l,0,-.015,.18),u(.026,.026,.52,t,0,.02,-.68),u(.042,.042,.26,t,0,.078,-.22),u(.056,.056,.04,i,0,.078,-.35),u(.044,.044,.04,t,0,.078,-.09),u(.04,.095,.065,t,0,-.09,-.23)):s==="deagle"?(u(.042,.062,.24,c,0,.02,-.12),u(.036,.095,.05,t,0,-.055,-.03)):s==="usp"?(u(.036,.052,.19,t,0,.018,-.09),u(.024,.024,.16,t,0,.022,-.25),u(.032,.088,.042,t,0,-.048,-.02)):s==="glock"?(u(.034,.048,.175,i,0,.018,-.085),u(.03,.085,.042,t,0,-.045,-.02)):s==="knife"?(u(.026,.032,.11,t,0,0,-.04),u(.008,.034,.16,c,0,.005,-.17)):s==="c4"&&(u(.18,.12,.09,new pt({color:7038799,roughness:.8}),0,0,-.1),u(.08,.05,.02,new pt({color:2107424,emissive:1131537,emissiveIntensity:.8}),0,.02,-.145));return e}function F0(s,e){const t=new Nt,i=new Nt;t.add(i);const o=s==="CT",l=o?2834263:10578499,c=o?2371646:4540989,u=o?4610128:7035715,h=13212795,f=2040616,g=o?4883125:12336173,v=new pt({color:l,roughness:.84}),m=new pt({color:c,roughness:.88}),M=new pt({color:u,roughness:.78}),E=new pt({color:h,roughness:.72}),w=new pt({color:1973531,roughness:.85}),y=new pt({color:g,roughness:.65}),_=new pt({color:f,roughness:.6}),P=[v,m,M,E,y],A=(pe,ae,Ie,Ae)=>{const Re=new rt(new Gt(pe,ae,Ie),Ae);return Re.castShadow=!0,Re.receiveShadow=!0,Re},S=new Nt;S.position.set(0,.88,0),i.add(S);const z=A(.32,.16,.21,m);S.add(z);const N=A(.34,.055,.23,_);N.position.y=.05,S.add(N);const D=A(.08,.09,.06,M);D.position.set(-.12,.02,.115),S.add(D);const F=A(.08,.09,.06,M);F.position.set(.12,.02,.115),S.add(F);const R=new Nt;R.position.set(0,.08,0),S.add(R);const b=A(.3,.2,.19,v);b.position.y=.1,R.add(b);const O=A(.38,.32,.22,v);O.position.y=.34,R.add(O);const Z=A(.35,.31,.26,M);Z.position.y=.31,R.add(Z);const K=A(.05,.09,.24,y);K.position.set(-.195,.43,0),R.add(K);const se=A(.05,.09,.24,y);if(se.position.set(.195,.43,0),R.add(se),o){const pe=A(.24,.26,.1,_);pe.position.set(0,.32,.16),R.add(pe)}else{const pe=A(.34,.08,.27,y);pe.position.set(0,.42,0),pe.rotation.z=.4,R.add(pe)}const de=new Nt;de.position.set(0,.32,.18);const le=A(.22,.18,.1,new pt({color:7499343,roughness:.78}));de.add(le);const he=new dn({color:16720418}),G=new rt(new Gt(.04,.04,.025),he);G.position.set(.05,.05,.052),de.add(G),de.visible=!1,R.add(de);const oe=new Nt;oe.position.set(0,.52,0),R.add(oe);const ce=A(.12,.08,.12,o?_:E);ce.position.y=.03,oe.add(ce);const B=A(.22,.24,.22,o?_:E);if(B.position.y=.18,oe.add(B),o){const pe=A(.27,.14,.27,new pt({color:2767174,roughness:.55}));pe.position.set(0,.26,.01),oe.add(pe);const ae=A(.28,.045,.28,y);ae.position.set(0,.2,.01),oe.add(ae);const Ie=A(.2,.075,.04,new pt({color:3898536,roughness:.2,metalness:.6}));Ie.position.set(0,.19,-.115),oe.add(Ie);const Ae=A(.045,.09,.09,_);Ae.position.set(-.13,.17,0),oe.add(Ae);const Re=A(.045,.09,.09,_);Re.position.set(.13,.17,0),oe.add(Re)}else{const pe=A(.26,.11,.26,y);pe.position.set(0,.27,.01),oe.add(pe);const ae=A(.16,.16,.06,y);ae.position.set(0,.12,.13),ae.rotation.x=.25,oe.add(ae);const Ie=A(.23,.1,.12,new pt({color:2893860,roughness:.9}));Ie.position.set(0,.11,-.06),oe.add(Ie);const Ae=A(.18,.055,.03,new pt({color:1381653,roughness:.2,metalness:.7}));Ae.position.set(0,.2,-.115),oe.add(Ae)}const te=new Nt;te.position.set(.23,.44,0),R.add(te);const ze=A(.12,.12,.12,v);te.add(ze);const ee=A(.1,.28,.1,v);ee.position.set(0,-.14,0),te.add(ee);const fe=new Nt;fe.position.set(0,-.27,0),te.add(fe);const Se=A(.09,.26,.09,o?v:E);Se.position.set(0,-.13,0),fe.add(Se);const xe=A(.085,.085,.095,_);xe.position.set(0,-.26,0),fe.add(xe);const Ce=new Nt;Ce.position.set(-.23,.44,0),R.add(Ce);const Fe=A(.12,.12,.12,v);Ce.add(Fe);const $e=A(.1,.28,.1,v);$e.position.set(0,-.14,0),Ce.add($e);const yt=new Nt;yt.position.set(0,-.27,0),Ce.add(yt);const ft=A(.09,.26,.09,o?v:E);ft.position.set(0,-.13,0),yt.add(ft);const Lt=A(.085,.085,.095,_);Lt.position.set(0,-.26,0),yt.add(Lt),te.rotation.set(1.18,-.18,.08),fe.rotation.set(.32,0,-.08),Ce.rotation.set(1.1,.56,-.12),yt.rotation.set(.45,.18,.1);const j=new Nt;j.position.set(.17,.36,-.22),R.add(j);const pn=["ak47","m4a4","awp","glock","usp","deagle","knife","c4"],ct={};for(const pe of pn){const ae=rE(pe);ae.visible=!1,j.add(ae),ct[pe]=ae}const ut=o?"usp":"glock";ct[ut].visible=!0;const Ke=new dn({color:16765546,transparent:!0,opacity:.92,depthWrite:!1}),Et=new rt(new ca(.13,0),Ke);Et.position.set(0,.02,-.78),Et.visible=!1,j.add(Et);const Ye=pe=>{const ae=new Nt;ae.position.set(pe*.105,-.06,0),S.add(ae);const Ie=A(.135,.41,.145,m);Ie.position.set(0,-.2,0),ae.add(Ie);const Ae=A(.12,.11,.06,_);Ae.position.set(0,-.4,-.065),ae.add(Ae);const Re=new Nt;Re.position.set(0,-.4,0),ae.add(Re);const at=A(.12,.36,.13,m);at.position.set(0,-.18,0),Re.add(at);const Me=A(.125,.11,.22,w);return Me.position.set(0,-.37,-.035),Re.add(Me),{legPivot:ae,shinPivot:Re}},I=Ye(-1),C=Ye(1),J=new dn({color:o?6469631:16760405,depthTest:!0,transparent:!0,opacity:.85}),me=new rt(new ca(.09,0),J);return me.position.set(0,2.15,0),me.visible=e,t.add(me),{root:t,bodyTilt:i,pelvis:S,torso:R,headPivot:oe,leftArmPivot:Ce,leftForearmPivot:yt,rightArmPivot:te,rightForearmPivot:fe,leftLegPivot:I.legPivot,leftShinPivot:I.shinPivot,rightLegPivot:C.legPivot,rightShinPivot:C.shinPivot,weaponSocket:j,weaponModels:ct,muzzleFlash:Et,c4Pack:de,c4Led:G,teammatePip:me,currentWeaponId:ut,flashMaterials:P}}function k0(s,e,t,i,o){var E;s.root.position.set(e.pos.x,e.pos.y,e.pos.z),s.root.rotation.y=e.yaw;const l=((E=e.slots[e.activeSlot])==null?void 0:E.defId)??"knife";l!==s.currentWeaponId&&(s.weaponModels[s.currentWeaponId].visible=!1,s.weaponModels[l].visible=!0,s.currentWeaponId=l),s.c4Pack.visible=t&&e.isAlive,s.c4Pack.visible&&(s.c4Led.visible=Math.sin(i*8)>.2),s.teammatePip.visible=o&&e.isAlive,s.teammatePip.visible&&(s.teammatePip.rotation.y=i*2.2,s.teammatePip.position.y=2.16-e.crouchAmount*.42+Math.sin(i*3.5)*.04);const c=e.hitFlashTimer>0;for(const w of s.flashMaterials)w.emissive.setHex(c?5576728:0),w.emissiveIntensity=c?1:0;if(!e.isAlive){const w=Math.min(1,e.deathTimer/.45),y=1-(1-w)*(1-w);s.bodyTilt.rotation.x=y*e.deathDir*(Math.PI*.48),s.bodyTilt.position.y=y*.14,s.muzzleFlash.visible=!1;return}s.bodyTilt.rotation.x=0,s.bodyTilt.position.y=0;const u=e.crouchAmount;s.pelvis.position.y=.88-u*.34,s.torso.rotation.x=-u*.22;const h=Math.max(-.65,Math.min(.65,e.pitch));s.headPivot.rotation.x=h*.72,s.weaponSocket.rotation.x=h*.82;const f=Math.hypot(e.vel.x,e.vel.z),g=Math.min(1,f/5.5),v=Math.sin(e.walkPhase)*.62*g,m=Math.max(0,-Math.cos(e.walkPhase))*.42*g;s.leftLegPivot.rotation.x=v+u*.65,s.rightLegPivot.rotation.x=-v+u*.65,s.leftShinPivot.rotation.x=-m-u*1.1,s.rightShinPivot.rotation.x=-(Math.max(0,Math.cos(e.walkPhase))*.42*g)-u*1.1;const M=e.muzzleFlashTimer>0?.065:0;if(s.weaponSocket.position.z=-.22+M,s.rightArmPivot.rotation.x=1.18+h*.68-M*.8,s.leftArmPivot.rotation.x=1.1+h*.68-M*.6,e.muzzleFlashTimer>0&&l!=="knife"&&l!=="c4"){s.muzzleFlash.visible=!0;const w=l==="awp"?-.96:l==="ak47"||l==="m4a4"?-.74:-.34;s.muzzleFlash.position.set(0,.02,w),s.muzzleFlash.rotation.z=i*40;const y=l==="awp"?1.5:l==="ak47"?1.2:.85;s.muzzleFlash.scale.setScalar(y)}else s.muzzleFlash.visible=!1}function ki(s,e){const t=document.createElement("canvas");t.width=s,t.height=e;const i=t.getContext("2d");return[t,i]}function cr(s,e,t,i,o=!0){let l=1337;const c=()=>(l=l*16807%2147483647,(l-1)/2147483646);for(let u=0;u<e*t/6;u++){const h=c()*e,f=c()*t,g=1+c()*3,v=c()>.5;o?s.fillStyle=v?`rgba(255,244,218,${i*c()})`:`rgba(74,56,36,${i*c()})`:s.fillStyle=v?`rgba(220,224,230,${i*c()})`:`rgba(28,32,38,${i*c()})`,s.fillRect(h,f,g,g)}}function sE(){const[s,e]=ki(512,512),t=e.createLinearGradient(0,0,0,512);t.addColorStop(0,"#dfc79b"),t.addColorStop(.65,"#d1b382"),t.addColorStop(1,"#ae8f62"),e.fillStyle=t,e.fillRect(0,0,512,512),e.strokeStyle="rgba(110, 82, 48, 0.22)",e.lineWidth=2;for(let l=0;l<512;l+=64){e.beginPath(),e.moveTo(0,l),e.lineTo(512,l),e.stroke();const c=l/64%2===0?0:64;for(let u=c;u<512;u+=128)e.beginPath(),e.moveTo(u,l),e.lineTo(u,l+64),e.stroke()}const i=e.createLinearGradient(0,390,0,512);i.addColorStop(0,"rgba(90,68,42,0)"),i.addColorStop(1,"rgba(72,54,32,0.34)"),e.fillStyle=i,e.fillRect(0,390,512,122),e.strokeStyle="rgba(78,58,36,0.28)",e.lineWidth=1.5,e.beginPath(),e.moveTo(110,210),e.lineTo(132,240),e.lineTo(126,285),e.stroke(),cr(e,512,512,.14,!0);const o=new bi(s);return o.wrapS=Qn,o.wrapT=Qn,o.colorSpace=Yt,o}function oE(){const[s,e]=ki(512,512);e.fillStyle="#c8aa7a",e.fillRect(0,0,512,512),e.strokeStyle="rgba(116,90,56,0.24)",e.lineWidth=3;for(let o=0;o<=512;o+=128)e.beginPath(),e.moveTo(o,0),e.lineTo(o,512),e.stroke(),e.beginPath(),e.moveTo(0,o),e.lineTo(512,o),e.stroke();const t=["rgba(255,240,205,0.08)","rgba(130,96,54,0.09)","rgba(215,180,126,0.07)"];for(let o=0;o<4;o++)for(let l=0;l<4;l++)e.fillStyle=t[(o*3+l)%t.length],e.fillRect(l*128+2,o*128+2,124,124);e.fillStyle="rgba(235,212,168,0.16)";for(let o=0;o<8;o++)e.fillRect(0,o*67%512,512,14);cr(e,512,512,.19,!0);const i=new bi(s);return i.wrapS=Qn,i.wrapT=Qn,i.colorSpace=Yt,i}function aE(){const[s,e]=ki(256,256);e.fillStyle="#aba08b",e.fillRect(0,0,256,256),e.strokeStyle="rgba(65,58,48,0.34)",e.lineWidth=2;for(let i=0;i<256;i+=32){e.beginPath(),e.moveTo(0,i),e.lineTo(256,i),e.stroke();const o=i/32%2===0?0:32;for(let l=o;l<256;l+=64)e.beginPath(),e.moveTo(l,i),e.lineTo(l,i+32),e.stroke()}cr(e,256,256,.16,!0);const t=new bi(s);return t.wrapS=Qn,t.wrapT=Qn,t.colorSpace=Yt,t}function lE(){const[s,e]=ki(256,256);e.fillStyle="#75685a",e.fillRect(0,0,256,256),e.strokeStyle="rgba(35,30,24,0.45)",e.lineWidth=3;for(let i=0;i<256;i+=48){e.beginPath(),e.moveTo(0,i),e.lineTo(256,i),e.stroke();const o=i/48%2===0?0:42;for(let l=o;l<256;l+=84)e.beginPath(),e.moveTo(l,i),e.lineTo(l,i+48),e.stroke()}cr(e,256,256,.22,!1);const t=new bi(s);return t.wrapS=Qn,t.wrapT=Qn,t.colorSpace=Yt,t}function cE(){const[s,e]=ki(256,512);e.fillStyle="#7f5434",e.fillRect(0,0,256,512);const t=6,i=256/t;for(let l=0;l<t;l++)e.fillStyle=l%2===0?"#855837":"#734a2d",e.fillRect(l*i,0,i-2,512),e.fillStyle="rgba(34,20,10,0.65)",e.fillRect((l+1)*i-2,0,2,512);e.fillStyle="#383d40",e.fillRect(0,80,256,26),e.fillRect(0,244,256,26),e.fillRect(0,410,256,26),e.strokeStyle="#3a322c",e.lineWidth=18,e.beginPath(),e.moveTo(14,100),e.lineTo(242,420),e.stroke(),e.fillStyle="#5f676c";for(const l of[93,257,423])for(let c=20;c<256;c+=42)e.beginPath(),e.arc(c,l,4.5,0,Math.PI*2),e.fill();cr(e,256,512,.14,!0);const o=new bi(s);return o.colorSpace=Yt,o}function uE(){const[s,e]=ki(256,256);e.fillStyle="#5c6b4e",e.fillRect(0,0,256,256),e.strokeStyle="#3c4732",e.lineWidth=22,e.strokeRect(11,11,234,234),e.strokeStyle="#48563c",e.lineWidth=16,e.beginPath(),e.moveTo(22,22),e.lineTo(234,234),e.moveTo(234,22),e.lineTo(22,234),e.stroke(),e.fillStyle="rgba(222,202,140,0.45)",e.fillRect(70,112,116,10),e.fillRect(70,134,68,8),e.fillStyle="#2f3430";for(const[i,o]of[[0,0],[228,0],[0,228],[228,228]])e.fillRect(i,o,28,28);cr(e,256,256,.14,!1);const t=new bi(s);return t.colorSpace=Yt,t}function dE(){const[s,e]=ki(256,256);e.fillStyle="#b48752",e.fillRect(0,0,256,256),e.strokeStyle="rgba(72,46,20,0.55)",e.lineWidth=3;for(let i=32;i<256;i+=32)e.beginPath(),e.moveTo(0,i),e.lineTo(256,i),e.stroke();e.strokeStyle="#8b6236",e.lineWidth=22,e.strokeRect(11,11,234,234),e.lineWidth=18,e.beginPath(),e.moveTo(22,234),e.lineTo(234,22),e.stroke(),cr(e,256,256,.12,!0);const t=new bi(s);return t.colorSpace=Yt,t}function hE(){const[s,e]=ki(256,256);e.fillStyle="#476078",e.fillRect(0,0,256,256),e.strokeStyle="#2d4152",e.lineWidth=14,e.strokeRect(7,7,242,242);for(let i=28;i<240;i+=28)e.fillStyle="rgba(255,255,255,0.08)",e.fillRect(i,16,8,224),e.fillStyle="rgba(0,0,0,0.16)",e.fillRect(i+8,16,8,224);cr(e,256,256,.14,!1);const t=new bi(s);return t.colorSpace=Yt,t}function O0(s){const[e,t]=ki(512,512);t.clearRect(0,0,512,512),t.strokeStyle="rgba(206, 46, 36, 0.86)",t.lineWidth=18,t.setLineDash([42,22]),t.strokeRect(24,24,464,464),t.setLineDash([]),t.fillStyle="rgba(206, 46, 36, 0.2)",t.fillRect(42,42,428,428),t.fillStyle="rgba(218, 48, 36, 0.9)",t.font="bold 280px system-ui, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(s,256,266),t.font="bold 40px system-ui, sans-serif",t.fillStyle="rgba(255, 244, 210, 0.85)",t.fillText("BOMBSITE",256,412);const i=new bi(e);return i.colorSpace=Yt,i}function Yl(s,e){const[t,i]=ki(256,256);i.fillStyle="#d4b888",i.fillRect(0,0,256,256),cr(i,256,256,.14,!0),i.strokeStyle="#9e2620",i.lineWidth=10,i.strokeRect(18,18,220,220),i.fillStyle="#a8221b",i.font="bold 124px system-ui, sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(s,128,e?112:132),e&&(i.font="bold 34px system-ui, sans-serif",i.fillStyle="#6c1f1a",i.fillText(e,128,198));const o=new bi(t);return o.colorSpace=Yt,o}let ql=null;function fE(){if(ql)return ql;const s=sE(),e=oE(),t=aE(),i=lE(),o=cE(),l=uE(),c=dE(),u=hE(),h=(f,g,v=.04,m=16777215)=>new pt({map:f,roughness:g,metalness:v,color:m});return ql={baseTextures:{sandWall:s,sandGround:e,stone:t,tunnel:i,wood:o,crate:l,woodCrate:c,metal:u},wall:{sand:h(s,.92),stone:h(t,.88),wood:h(o,.82),crate:h(l,.8),metal:h(u,.45,.48),tunnel:h(i,.94,.02,14208706),site:h(s,.9)},floor:{sand:h(e,.94),stone:h(t,.88),wood:h(c,.82),crate:h(l,.82),metal:h(u,.5,.45),tunnel:h(i,.95),site:h(e,.92,.02,15390901)}},ql}function Id(s,e,t){const i=s.clone();if(s.map){const o=s.map.clone();o.needsUpdate=!0,o.repeat.set(Math.max(1,e),Math.max(1,t)),o.wrapS=Qn,o.wrapT=Qn,i.map=o}return i}class pE{constructor(e){Te(this,"scene");Te(this,"camera");Te(this,"holder");Te(this,"entries");Te(this,"muzzleFlash");Te(this,"muzzleLight");Te(this,"activeId","glock");Te(this,"recoilKick",0);Te(this,"recoilRot",0);Te(this,"swayX",0);Te(this,"swayY",0);Te(this,"slashTimer",0);Te(this,"handMats",[]);this.scene=new bg,this.camera=new Vn(60,e,.05,10);const t=new Rg(16774367,7035722,1.35);this.scene.add(t);const i=new oc(16773329,1.55);i.position.set(2.5,4,2),this.scene.add(i);const o=new oc(10470120,.55);o.position.set(-2.5,1.2,-1.5),this.scene.add(o),this.holder=new Nt,this.scene.add(this.holder),this.entries={ak47:this.buildAK47(),m4a4:this.buildM4A4(),awp:this.buildAWP(),glock:this.buildGlock(),usp:this.buildUSP(),deagle:this.buildDeagle(),knife:this.buildKnife(),c4:this.buildC4()},Object.keys(this.entries).forEach(u=>{const h=this.entries[u];h.group.visible=!1,this.holder.add(h.group)}),this.entries[this.activeId].group.visible=!0;const l=new ca(.085,0),c=new dn({color:16766320,transparent:!0,opacity:.94});this.muzzleFlash=new rt(l,c),this.muzzleFlash.visible=!1,this.holder.add(this.muzzleFlash),this.muzzleLight=new Eh(16757844,0,3.5),this.holder.add(this.muzzleLight)}setAspect(e){this.camera.aspect=e,this.camera.updateProjectionMatrix()}setTeamGloves(e){const t=e==="CT"?3032416:8214589;for(const i of this.handMats)i.color.setHex(t)}addHands(e,t,i){const o=new pt({color:3032416,roughness:.85}),l=new pt({color:2237736,roughness:.72});this.handMats.push(o);const c=new rt(new Gt(.078,.08,.34),o);c.position.set(i[0]+.05,i[1]-.06,i[2]+.16),c.rotation.set(.28,-.22,0),e.add(c);const u=new rt(new Gt(.072,.074,.095),l);u.position.set(i[0],i[1],i[2]),e.add(u);const h=new rt(new Gt(.075,.075,.36),o);h.position.set(t[0]-.11,t[1]-.07,t[2]+.14),h.rotation.set(.22,.56,0),e.add(h);const f=new rt(new Gt(.072,.068,.095),l);f.position.set(t[0],t[1],t[2]),e.add(f)}mats(){return{dark:new pt({color:2106151,roughness:.38,metalness:.72}),steel:new pt({color:4936025,roughness:.3,metalness:.8}),chrome:new pt({color:13686492,roughness:.18,metalness:.92}),wood:new pt({color:8867366,roughness:.74,metalness:.05}),woodDark:new pt({color:6436634,roughness:.78}),olive:new pt({color:5005625,roughness:.62,metalness:.08}),accent:new pt({color:14043698,roughness:.5})}}addBox(e,t,i,o,l,c,u,h){const f=new rt(new Gt(t,i,o),l);return f.position.set(c,u,h),e.add(f),f}buildAK47(){const e=new Nt,t=this.mats();this.addBox(e,.056,.088,.34,t.steel,0,0,-.08),this.addBox(e,.058,.025,.32,t.dark,0,.048,-.07),this.addBox(e,.052,.078,.24,t.wood,0,-.018,.18),this.addBox(e,.05,.062,.23,t.wood,0,-.002,-.35),this.addBox(e,.046,.032,.21,t.woodDark,0,.038,-.34),this.addBox(e,.022,.022,.28,t.dark,0,.016,-.6),this.addBox(e,.02,.02,.16,t.steel,0,.042,-.49),this.addBox(e,.012,.042,.018,t.dark,0,.048,-.71);const i=this.addBox(e,.038,.185,.072,t.woodDark,0,-.115,-.17);i.rotation.x=.28;const o=this.addBox(e,.042,.095,.048,t.wood,0,-.075,.02);return o.rotation.x=-.22,this.addHands(e,[-.01,-.04,-.36],[.01,-.08,.04]),{group:e,muzzlePos:new W(.24,-.18,-1.16),basePos:new W(.24,-.21,-.42),baseRot:new hn(.01,.03,0),magMesh:i}}buildM4A4(){const e=new Nt,t=this.mats();this.addBox(e,.056,.092,.34,t.dark,0,0,-.08),this.addBox(e,.05,.082,.24,t.dark,0,-.01,.19),this.addBox(e,.054,.068,.28,t.steel,0,.008,-.37),this.addBox(e,.02,.02,.26,t.dark,0,.01,-.62),this.addBox(e,.018,.028,.03,t.accent,0,.058,-.08),this.addBox(e,.034,.044,.09,t.dark,0,.064,-.09),this.addBox(e,.012,.038,.02,t.steel,0,.045,-.51);const i=this.addBox(e,.036,.165,.062,t.steel,0,-.11,-.18);return i.rotation.x=.14,this.addHands(e,[-.01,-.04,-.36],[.01,-.08,.04]),{group:e,muzzlePos:new W(.24,-.18,-1.16),basePos:new W(.24,-.21,-.42),baseRot:new hn(.01,.025,0),magMesh:i}}buildAWP(){const e=new Nt,t=this.mats();this.addBox(e,.062,.095,.56,t.olive,0,-.015,-.12),this.addBox(e,.058,.085,.26,t.olive,0,-.02,.24),this.addBox(e,.024,.024,.56,t.dark,0,.022,-.66),this.addBox(e,.034,.034,.06,t.steel,0,.022,-.94),this.addBox(e,.044,.044,.28,t.dark,0,.082,-.18),this.addBox(e,.062,.062,.05,t.steel,0,.082,-.32),this.addBox(e,.048,.048,.05,t.dark,0,.082,-.04),this.addBox(e,.016,.016,.07,t.chrome,.048,.02,-.02);const i=this.addBox(e,.042,.1,.068,t.dark,0,-.09,-.2);return this.addHands(e,[-.01,-.05,-.38],[.02,-.08,.04]),{group:e,muzzlePos:new W(.24,-.18,-1.36),basePos:new W(.24,-.22,-.44),baseRot:new hn(.01,.02,0),magMesh:i}}buildGlock(){const e=new Nt,t=this.mats();this.addBox(e,.038,.054,.21,t.steel,0,.02,-.08),this.addBox(e,.036,.025,.2,t.dark,0,-.012,-.075);const i=this.addBox(e,.034,.105,.048,t.dark,0,-.062,0);return i.rotation.x=-.2,this.addHands(e,[-.04,-.055,-.03],[.01,-.06,.01]),{group:e,muzzlePos:new W(.22,-.17,-.62),basePos:new W(.22,-.2,-.42),baseRot:new hn(0,.02,0),magMesh:i}}buildUSP(){const e=new Nt,t=this.mats();this.addBox(e,.04,.056,.22,t.dark,0,.02,-.08),this.addBox(e,.038,.018,.19,t.steel,0,.045,-.08);const i=new rt(new Fh(.018,.018,.19,10),t.dark);i.rotation.x=Math.PI/2,i.position.set(0,.026,-.28),e.add(i);const o=this.addBox(e,.034,.108,.046,t.dark,0,-.062,0);return o.rotation.x=-.18,this.addHands(e,[-.04,-.055,-.03],[.01,-.06,.01]),{group:e,muzzlePos:new W(.22,-.17,-.78),basePos:new W(.22,-.2,-.42),baseRot:new hn(0,.02,0),magMesh:o}}buildDeagle(){const e=new Nt,t=this.mats();this.addBox(e,.048,.068,.28,t.chrome,0,.024,-.11),this.addBox(e,.044,.022,.27,t.steel,0,-.015,-.105);const i=this.addBox(e,.04,.115,.055,t.dark,0,-.068,0);return i.rotation.x=-.22,this.addHands(e,[-.04,-.06,-.03],[.01,-.065,.01]),{group:e,muzzlePos:new W(.22,-.16,-.68),basePos:new W(.22,-.2,-.42),baseRot:new hn(0,.02,0),magMesh:i}}buildKnife(){const e=new Nt,t=this.mats();this.addBox(e,.032,.038,.14,t.dark,0,-.02,.02),this.addBox(e,.065,.016,.022,t.steel,0,-.01,-.05);const i=this.addBox(e,.012,.044,.24,t.chrome,0,0,-.17);i.rotation.x=-.06;const o=this.addBox(e,.01,.026,.08,t.chrome,0,.008,-.31);return o.rotation.x=-.22,this.addHands(e,[-.14,-.12,-.06],[.01,-.03,.04]),{group:e,muzzlePos:new W(.2,-.2,-.6),basePos:new W(.23,-.22,-.4),baseRot:new hn(.22,.42,-.25)}}buildC4(){const e=new Nt,t=new pt({color:7499090,roughness:.85}),i=new pt({color:3881008,roughness:.72}),o=new dn({color:1456155}),l=new dn({color:16720418});this.addBox(e,.22,.15,.1,t,0,-.02,-.06),this.addBox(e,.23,.03,.11,i,0,-.02,-.06),this.addBox(e,.09,.05,.015,o,-.04,.025,-.112);const c=this.addBox(e,.022,.022,.018,l,.065,.035,-.112);return this.addBox(e,.08,.065,.015,i,-.03,-.04,-.112),this.addHands(e,[-.12,-.06,-.04],[.12,-.06,-.04]),{group:e,muzzlePos:new W(0,-.2,-.5),basePos:new W(0,-.22,-.44),baseRot:new hn(-.35,0,0),c4Led:c}}triggerFire(e){if(e==="knife"){this.slashTimer=.28;return}this.recoilKick=e==="awp"?.14:e==="ak47"?.075:e==="deagle"?.095:.045,this.recoilRot=e==="awp"?.24:e==="ak47"?.14:e==="deagle"?.19:.08;const t=this.entries[e];this.muzzleFlash.position.copy(t.muzzlePos),this.muzzleFlash.visible=!0;const i=e==="awp"?1.55:e==="ak47"?1.2:e==="usp"?.45:.85;this.muzzleFlash.scale.set(i,i,i*1.4),this.muzzleFlash.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3),this.muzzleLight.position.copy(t.muzzlePos),this.muzzleLight.intensity=e==="usp"?.8:4.5}addLookSway(e,t){this.swayX=Math.max(-.04,Math.min(.04,this.swayX-e*18e-5)),this.swayY=Math.max(-.035,Math.min(.035,this.swayY+t*18e-5))}update(e,t,i,o,l,c,u,h,f,g){t!==this.activeId&&(this.entries[this.activeId].group.visible=!1,this.entries[t].group.visible=!0,this.activeId=t);const v=this.entries[t];v.group.visible=!f,this.recoilKick*=Math.exp(-e*18),this.recoilRot*=Math.exp(-e*15),this.swayX*=Math.exp(-e*10),this.swayY*=Math.exp(-e*10),this.slashTimer>0&&(this.slashTimer=Math.max(0,this.slashTimer-e)),(!h||f)&&(this.muzzleFlash.visible=!1,this.muzzleLight.intensity=0);const m=Math.min(1,i/6.5)*.014,M=Math.cos(o)*m,E=Math.abs(Math.sin(o))*m*1.25,w=(1-u)*-.22;let y=0,_=0,P=0;if(l){const N=Math.sin(c*Math.PI);if(y=-N*.14,_=N*.42,P=-N*.25,v.magMesh){const D=c<.7?Math.sin(c/.7*Math.PI)*.24:0;v.magMesh.position.y=-.11-D}}else if(v.magMesh&&t!=="knife"&&t!=="c4"){const N=t==="glock"||t==="usp"?-.062:t==="deagle"?-.068:t==="awp"?-.09:-.11;v.magMesh.position.y=N}let A=0,S=0,z=0;if(this.slashTimer>0){const N=1-this.slashTimer/.28,D=Math.sin(N*Math.PI);A=-D*.26,S=D*.95,z=D*.65}v.c4Led&&(v.c4Led.visible=Math.sin(g*10)>0),v.group.position.set(v.basePos.x+M+this.swayX+A,v.basePos.y-E+this.swayY+w+y,v.basePos.z+this.recoilKick),v.group.rotation.set(v.baseRot.x+this.recoilRot+P,v.baseRot.y+S,v.baseRot.z+_+z)}}const Ud=1/60,mE=115,gE=2.6,no=40,B0=3.2,H0=5,vE=4.2,xE=["Viper","Kobra","Nomad","Reaper","Jackal"],_E=["Alpha","Bravo","Ghost","Falcon","Echo"];class yE{constructor(e,t){Te(this,"container");Te(this,"onHudUpdate");Te(this,"renderer");Te(this,"scene");Te(this,"camera");Te(this,"viewmodel");Te(this,"audio");Te(this,"rigs",new Map);Te(this,"botMemories",new Map);Te(this,"tracers",[]);Te(this,"particles",[]);Te(this,"decals",[]);Te(this,"decalGeo",new ci(.11,.11));Te(this,"decalMat",new dn({color:1709328,transparent:!0,opacity:.72,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));Te(this,"bombWorldGroup");Te(this,"bombWorldLed");Te(this,"bombWorldRing");Te(this,"bombExplosionSphere");Te(this,"bombExplosionLight");Te(this,"explosionAnim",0);Te(this,"actors",[]);Te(this,"playerTeam","T");Te(this,"playerId","p0");Te(this,"controllingId","p0");Te(this,"spectateId",null);Te(this,"deathCamTimer",0);Te(this,"phase","MENU");Te(this,"roundMode","pistol");Te(this,"roundNumber",1);Te(this,"tScore",0);Te(this,"ctScore",0);Te(this,"phaseTimer",0);Te(this,"roundWinner",null);Te(this,"roundEndReason","");Te(this,"roundTargetSite","A");Te(this,"bomb",{status:"carried",carrierId:"p0"});Te(this,"bombBeepTimer",0);Te(this,"plantAudioTimer",0);Te(this,"killfeed",[]);Te(this,"nextKillId",1);Te(this,"damageArcs",[]);Te(this,"nextArcId",1);Te(this,"soundPings",[]);Te(this,"hitMarkerAlpha",0);Te(this,"hitMarkerHeadshot",!1);Te(this,"killFlashAlpha",0);Te(this,"damageFlashAlpha",0);Te(this,"cameraShake",0);Te(this,"recoilCameraOffset",0);Te(this,"input",{forward:!1,back:!1,left:!1,right:!1,jump:!1,crouch:!1,walk:!1,fire:!1,fireJustPressed:!1,altFireJustPressed:!1,reload:!1,use:!1});Te(this,"pointerLocked",!1);Te(this,"paused",!1);Te(this,"buyMenuOpen",!1);Te(this,"scoreboardOpen",!1);Te(this,"mouseSensitivity",.0021);Te(this,"rafId",0);Te(this,"lastTimeMs",0);Te(this,"accumulator",0);Te(this,"simTime",0);Te(this,"hudEmitTimer",0);Te(this,"disposed",!1);Te(this,"boundResize");Te(this,"boundKeyDown");Te(this,"boundKeyUp");Te(this,"boundMouseMove");Te(this,"boundMouseDown");Te(this,"boundMouseUp");Te(this,"boundWheel");Te(this,"boundContextMenu");Te(this,"boundPointerLockChange");Te(this,"loop",e=>{if(this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const t=(e-this.lastTimeMs)/1e3;this.lastTimeMs=e;const i=Math.min(.05,Math.max(.001,t));for(this.accumulator+=i;this.accumulator>=Ud;)this.stepSimulation(Ud),this.accumulator-=Ud;this.renderFrame(i),this.hudEmitTimer+=i,this.hudEmitTimer>=.05&&(this.hudEmitTimer=0,this.emitHud())});this.container=e,this.onHudUpdate=t,this.audio=new iE;const i=e.clientWidth||window.innerWidth,o=e.clientHeight||window.innerHeight;this.renderer=new F2({antialias:!0,powerPreference:"high-performance"}),this.renderer.setSize(i,o),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Y0,this.renderer.toneMapping=$0,this.renderer.toneMappingExposure=1.06,this.renderer.autoClear=!1,e.appendChild(this.renderer.domElement),this.scene=new bg,this.scene.background=new St(13163760),this.scene.fog=new zh(14863524,.0046),this.camera=new Vn(75,i/o,.08,280),this.viewmodel=new pE(i/o),this.buildSkyAndLighting(),this.buildDust2Geometry(),this.bombWorldGroup=new Nt;const l=new rt(new Gt(.32,.14,.22),new pt({color:7301451,roughness:.78}));l.position.y=.07,l.castShadow=!0,this.bombWorldGroup.add(l);const c=new rt(new Gt(.34,.04,.24),new pt({color:3485994,roughness:.8}));c.position.y=.09,this.bombWorldGroup.add(c),this.bombWorldLed=new rt(new so(.036,8,8),new dn({color:16721446})),this.bombWorldLed.position.set(.09,.155,.04),this.bombWorldGroup.add(this.bombWorldLed);const u=new Oh(.36,.44,24);u.rotateX(-Math.PI/2),this.bombWorldRing=new rt(u,new dn({color:16755234,transparent:!0,opacity:.85,side:zi})),this.bombWorldRing.position.y=.03,this.bombWorldGroup.add(this.bombWorldRing),this.bombWorldGroup.visible=!1,this.scene.add(this.bombWorldGroup),this.bombExplosionSphere=new rt(new so(1,20,14),new dn({color:16751416,transparent:!0,opacity:0})),this.bombExplosionSphere.visible=!1,this.scene.add(this.bombExplosionSphere),this.bombExplosionLight=new Eh(16747563,0,60),this.scene.add(this.bombExplosionLight),this.spawnMatchActors("T","pistol"),this.boundResize=this.handleResize.bind(this),this.boundKeyDown=this.handleKeyDown.bind(this),this.boundKeyUp=this.handleKeyUp.bind(this),this.boundMouseMove=this.handleMouseMove.bind(this),this.boundMouseDown=this.handleMouseDown.bind(this),this.boundMouseUp=this.handleMouseUp.bind(this),this.boundWheel=this.handleWheel.bind(this),this.boundContextMenu=h=>h.preventDefault(),this.boundPointerLockChange=this.handlePointerLockChange.bind(this),window.addEventListener("resize",this.boundResize),window.addEventListener("keydown",this.boundKeyDown),window.addEventListener("keyup",this.boundKeyUp),window.addEventListener("mousemove",this.boundMouseMove),this.renderer.domElement.addEventListener("mousedown",this.boundMouseDown),window.addEventListener("mouseup",this.boundMouseUp),window.addEventListener("wheel",this.boundWheel,{passive:!0}),this.renderer.domElement.addEventListener("contextmenu",this.boundContextMenu),document.addEventListener("pointerlockchange",this.boundPointerLockChange),window.__DUST2__={getState:()=>{var h,f;return{phase:this.phase,roundNumber:this.roundNumber,tScore:this.tScore,ctScore:this.ctScore,bomb:this.bomb,playerPos:(h=this.getControlledActor())==null?void 0:h.pos,playerYaw:(f=this.getControlledActor())==null?void 0:f.yaw,actors:this.actors.map(g=>({id:g.id,name:g.name,team:g.team,hp:g.hp,alive:g.isAlive,pos:g.pos,callout:g.callout}))}},teleportPlayer:(h,f,g,v=0,m=0)=>{const M=this.getControlledActor();M&&(M.pos.x=h,M.pos.y=f,M.pos.z=g,M.yaw=v,M.pitch=m,M.vel.x=M.vel.y=M.vel.z=0)},equipWeapon:h=>{const f=this.getControlledActor();if(!f)return;const g=jt[h];f.slots[g.slot]=yi(h),f.activeSlot=g.slot,f.drawTimer=0,f.reloading=!1,this.emitHud()},toggleScope:()=>{const h=this.getControlledActor();if(!h)return;const f=h.slots[h.activeSlot];f&&jt[f.defId].scoped&&(h.scopeLevel=(h.scopeLevel+1)%3,this.audio.playScope(),this.emitHud())},plantNow:h=>{const f=h==="A"?mt.waypoints.a_plant:mt.waypoints.b_plant;this.bomb={status:"planted",site:h,x:f.x,y:f.y,z:f.z,timeLeft:no,totalTime:no},this.phase="BOMB_PLANTED",this.phaseTimer=no,this.emitHud()},forceMode:h=>{this.roundMode=h,this.startNewRound(h==="pistol")},openBuyMenu:h=>{this.buyMenuOpen=h,this.emitHud()},openScoreboard:h=>{this.scoreboardOpen=h,this.emitHud()},killSelf:()=>{const h=this.actors.find(f=>f.id===this.playerId);h&&h.isAlive&&this.applyDamage(h,this.actors.find(f=>f.team!==h.team)||h,999,"ak47","head",!1)},takeOver:()=>this.tryTakeOverSpectatedBot()},this.lastTimeMs=performance.now(),this.emitHud(),this.rafId=requestAnimationFrame(this.loop)}buildSkyAndLighting(){const e=document.createElement("canvas");e.width=4,e.height=256;const t=e.getContext("2d"),i=t.createLinearGradient(0,0,0,256);i.addColorStop(0,"#4d82ba"),i.addColorStop(.38,"#8ab4dc"),i.addColorStop(.56,"#e2d2b8"),i.addColorStop(.68,"#ebd4a7"),i.addColorStop(1,"#c29f6d"),t.fillStyle=i,t.fillRect(0,0,4,256);const o=new bi(e);o.colorSpace=Yt;const l=new rt(new so(210,20,12),new dn({map:o,side:Ln,fog:!1}));this.scene.add(l);const c=new rt(new so(8,12,12),new dn({color:16774612,fog:!1}));c.position.set(110,118,70),this.scene.add(c);const u=new Rg(14280952,11899232,.85);this.scene.add(u);const h=new oc(16773324,2.05);h.position.set(52,68,36),h.castShadow=!0,h.shadow.mapSize.set(2048,2048),h.shadow.camera.near=10,h.shadow.camera.far=175,h.shadow.camera.left=-62,h.shadow.camera.right=62,h.shadow.camera.top=62,h.shadow.camera.bottom=-62,h.shadow.bias=-5e-4,this.scene.add(h);const f=new oc(10994916,.48);f.position.set(-48,30,-40),this.scene.add(f)}buildDust2Geometry(){const e=fE(),t=new Nt,i=new rt(new ci(260,260),Id(e.floor.sand,42,42));i.rotation.x=-Math.PI/2,i.position.y=-1.2,i.receiveShadow=!0,t.add(i);for(const m of mt.floors){const M=m.xMax-m.xMin,E=m.zMax-m.zMin,w=m.thickness??1.4,y=new Gt(M,w,E),_=Id(e.floor[m.material],M/4,E/4),P=new rt(y,_);P.position.set((m.xMin+m.xMax)/2,m.y-w/2,(m.zMin+m.zMax)/2),P.receiveShadow=!0,t.add(P)}for(const m of mt.ramps){const M=m.xMax-m.xMin,E=m.zMax-m.zMin,w=-1.4,y=(m.axis==="x",m.yStart),_=m.axis==="x"?m.yEnd:m.yStart,P=m.axis==="x"?m.yStart:m.yEnd,A=(m.axis==="x",m.yEnd),S=m.xMin,z=m.xMax,N=m.zMin,D=m.zMax,F=new Float32Array([S,y,N,S,P,D,z,A,D,S,y,N,z,A,D,z,_,N,S,w,N,S,y,N,z,_,N,S,w,N,z,_,N,z,w,N,z,w,D,z,A,D,S,P,D,z,w,D,S,P,D,S,w,D,S,w,D,S,P,D,S,y,N,S,w,D,S,y,N,S,w,N,z,w,N,z,_,N,z,A,D,z,w,N,z,A,D,z,w,D]),R=new Float32Array([0,0,0,E/4,M/4,E/4,0,0,M/4,E/4,M/4,0,0,0,0,1,1,1,0,0,1,1,1,0,0,0,0,1,1,1,0,0,1,1,1,0,0,0,0,1,1,1,0,0,1,1,1,0,0,0,0,1,1,1,0,0,1,1,1,0]),b=new Wn;b.setAttribute("position",new di(F,3)),b.setAttribute("uv",new di(R,2)),b.computeVertexNormals();const O=new rt(b,e.floor[m.material]);O.receiveShadow=!0,O.castShadow=!0,t.add(O);const Z=Math.max(4,Math.floor((m.axis==="x"?M:E)/.7)),K=new pt({color:9141867,roughness:.92});for(let se=1;se<Z;se++){const de=se/Z,le=m.yStart+(m.yEnd-m.yStart)*de,he=m.axis==="x"?new rt(new Gt(.14,.04,E-.1),K):new rt(new Gt(M-.1,.04,.14),K);he.position.set(m.axis==="x"?S+M*de:(S+z)/2,le+.005,m.axis==="z"?N+E*de:(N+D)/2),he.receiveShadow=!0,t.add(he)}}for(const m of mt.solids){const M=m.xMax-m.xMin,E=m.yMax-m.yMin,w=m.zMax-m.zMin,y=new Gt(M,E,w),P=m.material==="crate"||m.material==="wood"||m.material==="metal"?e.wall[m.material]:Id(e.wall[m.material],Math.max(M,w)/6,E/6),A=new rt(y,P);if(A.position.set((m.xMin+m.xMax)/2,(m.yMin+m.yMax)/2,(m.zMin+m.zMax)/2),A.castShadow=m.castShadow!==!1,A.receiveShadow=!0,t.add(A),!m.decorative&&m.material==="sand"&&E>=5.5&&Math.max(M,w)>=4){const S=new rt(new Gt(M+.25,.28,w+.25),e.wall.stone);S.position.set((m.xMin+m.xMax)/2,m.yMax+.12,(m.zMin+m.zMax)/2),S.castShadow=!0,S.receiveShadow=!0,t.add(S)}}for(const m of mt.orientedBoxes){const M=new Gt(m.halfX*2,m.halfY*2,m.halfZ*2),E=new rt(M,e.wall[m.material]);E.position.set(m.cx,m.cy,m.cz),E.rotation.y=m.yaw,E.castShadow=!0,E.receiveShadow=!0,t.add(E)}const o=new rt(new ci(11.5,11.5),new dn({map:O0("A"),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));o.rotation.x=-Math.PI/2,o.position.set(32.5,2.02,-28.5),t.add(o);const l=new rt(new ci(10.5,10.5),new dn({map:O0("B"),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));l.rotation.x=-Math.PI/2,l.position.set(-32.5,.02,-22.5),t.add(l);const c=new rt(new ci(3.2,3.2),new pt({map:Yl("A","SITE"),roughness:.9}));c.position.set(32.5,5.2,-37.9),t.add(c);const u=new rt(new ci(2.6,2.6),new pt({map:Yl("G","GOOSE"),roughness:.9}));u.position.set(43.9,5.1,-34.5),u.rotation.y=-Math.PI/2,t.add(u);const h=new rt(new ci(3.2,3.2),new pt({map:Yl("B","SITE"),roughness:.9}));h.position.set(-33,4.2,-37.9),t.add(h);const f=new rt(new ci(2.4,2.4),new pt({map:Yl("←B","A→"),roughness:.9}));f.position.set(0,6.2,-5.95),t.add(f);const g=new dn({color:16770218}),v=new pt({color:2828582});for(const m of mt.lights){const M=new Eh(m.color,m.intensity,m.distance,1.5);M.position.set(m.x,m.y,m.z),t.add(M);const E=new rt(new Gt(.05,.75,.05),v);E.position.set(m.x,m.y+.45,m.z),t.add(E);const w=new rt(new Gt(.32,.22,.32),g);w.position.set(m.x,m.y+.04,m.z),t.add(w)}this.scene.add(t)}startMatch(e,t){this.audio.unlock(),this.playerTeam=e,this.roundMode=t,this.tScore=0,this.ctScore=0,this.roundNumber=1,this.killfeed=[],this.paused=!1,this.buyMenuOpen=!1,this.scoreboardOpen=!1,this.spawnMatchActors(e,t),this.startNewRound(t==="pistol"),this.requestPointerLock()}resumeGame(){this.audio.unlock(),this.paused=!1,this.buyMenuOpen=!1,this.requestPointerLock(),this.emitHud()}returnToMenu(){this.phase="MENU",this.paused=!1,this.buyMenuOpen=!1,this.scoreboardOpen=!1,document.pointerLockElement&&document.exitPointerLock(),this.emitHud()}toggleBuyMenu(){this.phase==="MENU"||this.phase==="ROUND_END"||(this.buyMenuOpen=!this.buyMenuOpen,this.buyMenuOpen?document.pointerLockElement&&document.exitPointerLock():this.paused||this.requestPointerLock(),this.emitHud())}switchRoundMode(e){this.roundMode=e,this.buyMenuOpen=!1,this.startNewRound(e==="pistol"),this.paused||this.requestPointerLock(),this.emitHud()}toggleMute(){this.audio.setMuted(!this.audio.muted),this.emitHud()}buyItem(e){const t=this.getControlledActor();if(!t||!t.isAlive)return;const i=$l.find(c=>c.id===e);if(!i)return;const o=this.roundMode==="fullbuy",l=o?Math.min(i.price,t.cash):i.price;if(!(!o&&t.cash<i.price)){if(e==="kevlar")t.armor=100,t.cash=Math.max(0,t.cash-l);else if(e==="helmet")t.armor=100,t.hasHelmet=!0,t.cash=Math.max(0,t.cash-l);else{const c=jt[e];t.slots[c.slot]=yi(e),t.activeSlot=c.slot,t.reloading=!1,t.scopeLevel=0,t.drawTimer=c.drawTime,t.cash=Math.max(0,t.cash-l)}this.audio.playPickup(),this.emitHud()}}requestPointerLock(){if(this.disposed||this.phase==="MENU")return;const e=this.renderer.domElement;if(document.pointerLockElement!==e&&e.requestPointerLock)try{const t=e.requestPointerLock();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}}clearRigs(){for(const e of this.rigs.values())this.scene.remove(e.root);this.rigs.clear(),this.botMemories.clear()}spawnMatchActors(e,t){this.clearRigs(),this.actors=[],this.viewmodel.setTeamGloves(e);const i=(c,u,h,f,g)=>{const v=h==="T"?mt.tSpawns:mt.ctSpawns,m=v[g%v.length],M=Sm(h);return{id:c,name:u,team:h,isPlayer:f,isAlive:!0,pos:{x:m.x,y:m.y,z:m.z},vel:{x:0,y:0,z:0},yaw:h==="T"?0:Math.PI,pitch:0,grounded:!0,crouching:!1,crouchAmount:0,hp:100,maxHp:100,armor:100,hasHelmet:t==="fullbuy",cash:t==="pistol"?800:8e3,kills:0,deaths:0,assists:0,damageDealt:0,slots:{2:yi(M),3:yi("knife")},activeSlot:2,lastSlot:3,fireCooldown:0,reloading:!1,reloadTimer:0,reloadTotal:0,drawTimer:0,recoilBloom:0,recoilShotIndex:0,lastShotTime:-10,scopeLevel:0,walkPhase:0,strideAccum:0,muzzleFlashTimer:0,hitFlashTimer:0,deathTimer:0,deathDir:1,plantingProgress:0,defusingProgress:0,spottedUntil:0,lastSeenPos:null,callout:qu(m.x,m.y,m.z)}},o=5,l=5;for(let c=0;c<o;c++){const u=e==="T"&&c===0,h=u?"p0":`t_${c}`,f=u?"你 (Player)":xE[c],g=i(h,f,"T",u,c);this.actors.push(g);const v=F0("T",e==="T"&&!u);this.rigs.set(h,v),this.scene.add(v.root),this.botMemories.set(h,Nd(c,"A")),u&&(this.playerId=h,this.controllingId=h)}for(let c=0;c<l;c++){const u=e==="CT"&&c===0,h=u?"p0":`ct_${c}`,f=u?"你 (Player)":_E[c],g=i(h,f,"CT",u,c);this.actors.push(g);const v=F0("CT",e==="CT"&&!u);this.rigs.set(h,v),this.scene.add(v.root),this.botMemories.set(h,Nd(c,"A")),u&&(this.playerId=h,this.controllingId=h)}}startNewRound(e){this.roundTargetSite=Math.random()<.52?"A":"B",this.phase="FREEZE",this.phaseTimer=gE,this.roundWinner=null,this.roundEndReason="",this.controllingId=this.playerId,this.spectateId=null,this.deathCamTimer=0,this.damageArcs=[],this.soundPings=[],this.bombWorldGroup.visible=!1,this.explosionAnim=0,this.bombExplosionSphere.visible=!1,this.bombExplosionLight.intensity=0,this.recoilCameraOffset=0;for(const u of this.decals)this.scene.remove(u);this.decals.length=0;let t=0,i=0;const o=[];for(const u of this.actors){const h=u.team==="T",f=h?t++:i++,g=h?mt.tSpawns:mt.ctSpawns,v=g[f%g.length];u.isAlive=!0,u.pos={x:v.x,y:v.y,z:v.z},u.vel={x:0,y:0,z:0},u.yaw=h?0:Math.PI,u.pitch=0,u.grounded=!0,u.crouching=!1,u.crouchAmount=0,u.hp=100,u.fireCooldown=0,u.reloading=!1,u.reloadTimer=0,u.drawTimer=0,u.recoilBloom=0,u.recoilShotIndex=0,u.scopeLevel=0,u.muzzleFlashTimer=0,u.hitFlashTimer=0,u.deathTimer=0,u.plantingProgress=0,u.defusingProgress=0,u.spottedUntil=0,u.lastSeenPos=null,u.callout=qu(v.x,v.y,v.z);const m=Sm(u.team);if(e)u.armor=100,u.hasHelmet=!1,u.cash=800,u.slots={2:yi(m),3:yi("knife")},u.activeSlot=2,u.lastSlot=3;else{u.armor=100,u.hasHelmet=!0,u.cash<4200&&(u.cash=4800);let E,w=m;u.isPlayer?(E=h?"ak47":"m4a4",w="deagle"):f===2?(E="awp",w="deagle"):(E=h?"ak47":"m4a4",w=f===1?"deagle":m),u.slots={1:yi(E),2:yi(w),3:yi("knife")},u.activeSlot=1,u.lastSlot=2}const M=Nd(f,this.roundTargetSite);M.holdPos=Ug(u.team,f,this.roundTargetSite),M.entryPos=eE(u.team,f,this.roundTargetSite),this.botMemories.set(u.id,M),h&&o.push(u)}const c=this.playerTeam==="T"&&this.roundNumber%2===1?o[0]:o[Math.floor(Math.random()*o.length)];c.slots[4]=yi("c4"),this.bomb={status:"carried",carrierId:c.id},this.emitHud()}getControlledActor(){return this.actors.find(e=>e.id===this.controllingId)}getCameraActor(){const e=this.getControlledActor();if(e&&e.isAlive)return e;if(this.spectateId){const t=this.actors.find(i=>i.id===this.spectateId&&i.isAlive);if(t)return t}return e}isCurrentRoundPistol(){return this.roundMode==="pistol"&&this.roundNumber===1}handleResize(){const e=this.container.clientWidth||window.innerWidth,t=this.container.clientHeight||window.innerHeight;this.renderer.setSize(e,t),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.viewmodel.setAspect(e/t)}handlePointerLockChange(){this.pointerLocked=document.pointerLockElement===this.renderer.domElement,!this.pointerLocked&&this.phase!=="MENU"&&!this.buyMenuOpen?this.paused=!0:this.pointerLocked&&(this.paused=!1),this.emitHud()}handleKeyDown(e){const t=e.code;if(["Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(t)&&e.preventDefault(),this.phase!=="MENU"&&(t==="KeyW"&&(this.input.forward=!0),t==="KeyS"&&(this.input.back=!0),t==="KeyA"&&(this.input.left=!0),t==="KeyD"&&(this.input.right=!0),t==="Space"&&(this.isSpectating()?this.cycleSpectate(1):this.input.jump=!0),(t==="ShiftLeft"||t==="ShiftRight")&&(this.input.walk=!0),(t==="ControlLeft"||t==="KeyC")&&(this.input.crouch=!0),t==="KeyR"&&(this.input.reload=!0),t==="KeyE"&&(this.isSpectating()?this.tryTakeOverSpectatedBot():this.input.use=!0),t==="KeyB"&&this.toggleBuyMenu(),t==="Tab"&&(this.scoreboardOpen=!0,this.emitHud()),t==="KeyM"&&this.toggleMute(),t==="Digit1"&&this.switchSlot(1),t==="Digit2"&&this.switchSlot(2),t==="Digit3"&&this.switchSlot(3),t==="Digit4"&&this.switchSlot(4),t==="KeyQ")){const i=this.getControlledActor();i&&i.isAlive&&i.slots[i.lastSlot]&&this.switchSlot(i.lastSlot)}}handleKeyUp(e){const t=e.code;t==="KeyW"&&(this.input.forward=!1),t==="KeyS"&&(this.input.back=!1),t==="KeyA"&&(this.input.left=!1),t==="KeyD"&&(this.input.right=!1),t==="Space"&&(this.input.jump=!1),(t==="ShiftLeft"||t==="ShiftRight")&&(this.input.walk=!1),(t==="ControlLeft"||t==="KeyC")&&(this.input.crouch=!1),t==="KeyR"&&(this.input.reload=!1),t==="KeyE"&&(this.input.use=!1),t==="Tab"&&(this.scoreboardOpen=!1,this.emitHud())}handleMouseMove(e){if(!this.pointerLocked||this.paused||this.buyMenuOpen||this.phase==="MENU")return;const t=this.getControlledActor();if(!t||!t.isAlive)return;const i=t.scopeLevel===2?.28:t.scopeLevel===1?.52:1;t.yaw-=e.movementX*this.mouseSensitivity*i,t.pitch-=e.movementY*this.mouseSensitivity*i,t.pitch=Math.max(-1.42,Math.min(1.42,t.pitch)),this.viewmodel.addLookSway(e.movementX,e.movementY)}handleMouseDown(e){if(this.audio.unlock(),!(this.phase==="MENU"||this.buyMenuOpen)){if(!this.pointerLocked){this.requestPointerLock();return}if(this.isSpectating()){e.button===0&&this.cycleSpectate(1),e.button===2&&this.cycleSpectate(-1);return}e.button===0?(this.input.fire=!0,this.input.fireJustPressed=!0):e.button===2&&(this.input.altFireJustPressed=!0)}}handleMouseUp(e){e.button===0&&(this.input.fire=!1)}handleWheel(e){if(!this.pointerLocked||this.buyMenuOpen||this.phase==="MENU")return;const t=this.getControlledActor();if(!t||!t.isAlive)return;const i=[1,2,3,4].filter(c=>!!t.slots[c]);if(i.length<=1)return;const o=i.indexOf(t.activeSlot),l=i[(o+(e.deltaY>0?1:-1)+i.length)%i.length];this.switchSlot(l)}switchSlot(e){const t=this.getControlledActor();if(!t||!t.isAlive||!t.slots[e]||t.activeSlot===e)return;t.lastSlot=t.activeSlot,t.activeSlot=e,t.reloading=!1,t.scopeLevel=0;const i=t.slots[e].defId;t.drawTimer=jt[i].drawTime,this.emitHud()}isSpectating(){const e=this.getControlledActor();return!!(this.phase!=="MENU"&&e&&!e.isAlive)}cycleSpectate(e){const t=this.actors.filter(l=>l.team===this.playerTeam&&l.isAlive);if(t.length===0)return;const i=t.findIndex(l=>l.id===this.spectateId),o=i===-1?0:(i+e+t.length)%t.length;this.spectateId=t[o].id,this.emitHud()}tryTakeOverSpectatedBot(){if(!this.isSpectating()||!this.spectateId)return;const e=this.actors.find(t=>t.id===this.spectateId&&t.isAlive&&t.team===this.playerTeam);e&&(this.controllingId=e.id,this.spectateId=null,this.audio.playPickup(),this.emitHud())}stepSimulation(e){this.simTime+=e,this.hitMarkerAlpha=Math.max(0,this.hitMarkerAlpha-e*4.2),this.killFlashAlpha=Math.max(0,this.killFlashAlpha-e*2.8),this.damageFlashAlpha=Math.max(0,this.damageFlashAlpha-e*2.4),this.cameraShake*=Math.exp(-e*12),this.recoilCameraOffset*=Math.exp(-e*8.5);for(let o=this.damageArcs.length-1;o>=0;o--)this.damageArcs[o].alpha-=e*1.1,this.damageArcs[o].alpha<=0&&this.damageArcs.splice(o,1);if(this.soundPings=this.soundPings.filter(o=>this.simTime-o.time<1.3),this.updateEffects(e),this.phase==="MENU"){for(const o of this.actors){const l=this.rigs.get(o.id);l&&k0(l,o,!1,this.simTime,!1)}return}if(this.phase==="FREEZE")this.phaseTimer-=e,this.phaseTimer<=0&&(this.phase="LIVE",this.phaseTimer=mE);else if(this.phase==="LIVE")this.phaseTimer-=e,this.phaseTimer<=0&&this.endRound("CT","时间耗尽 — CT 防守成功");else if(this.phase==="BOMB_PLANTED"&&this.bomb.status==="planted"){this.bomb.timeLeft-=e,this.phaseTimer=Math.max(0,this.bomb.timeLeft);const o=1-Math.max(0,this.bomb.timeLeft/this.bomb.totalTime),l=Math.max(.095,1.05-o*.96);if(this.bombBeepTimer-=e,this.bombBeepTimer<=0){this.bombBeepTimer=l;const c=this.getCameraActor();c&&this.audio.playBombBeep(o,{x:c.pos.x,y:c.pos.y+Ii,z:c.pos.z},c.yaw,{x:this.bomb.x,y:this.bomb.y,z:this.bomb.z})}this.bomb.timeLeft<=0&&this.detonateBomb()}else this.phase==="ROUND_END"&&(this.phaseTimer-=e,this.phaseTimer<=0&&(this.roundNumber++,this.startNewRound(!1)));let t=null;if(this.bomb.status==="planted"){let o=1/0;for(const l of this.actors){if(!l.isAlive||l.team!=="CT"||l.id===this.controllingId)continue;const c=Math.hypot(l.pos.x-this.bomb.x,l.pos.z-this.bomb.z);c<o&&(o=c,t=l.id)}}for(const o of this.actors){if(!o.isAlive){o.deathTimer+=e;continue}o.fireCooldown=Math.max(0,o.fireCooldown-e),o.drawTimer=Math.max(0,o.drawTimer-e),o.muzzleFlashTimer=Math.max(0,o.muzzleFlashTimer-e),o.hitFlashTimer=Math.max(0,o.hitFlashTimer-e);const l=o.slots[o.activeSlot],c=l?jt[l.defId]:jt.knife;if(o.recoilBloom=Math.max(0,o.recoilBloom-c.recoilDecay*e),this.simTime-o.lastShotTime>.36&&(o.recoilShotIndex=0),o.reloading&&l&&(o.reloadTimer-=e,o.reloadTimer<=0)){const f=c.magSize-l.ammoInMag,g=Math.min(f,l.reserveAmmo);l.ammoInMag+=g,l.reserveAmmo-=g,o.reloading=!1,o.id===this.controllingId&&this.audio.playReload("end",c.id)}const u=o.id===this.controllingId,h=this.phase==="FREEZE";u?this.stepPlayerActor(o,e,h):!h&&this.phase!=="ROUND_END"?this.stepBotActor(o,e,t===o.id):(o.vel.x=0,o.vel.z=0),this.integrateActorPhysics(o,e),this.bomb.status==="dropped"&&o.team==="T"&&Math.hypot(o.pos.x-this.bomb.x,o.pos.z-this.bomb.z)<1.65&&Math.abs(o.pos.y-this.bomb.y)<1.4&&(o.slots[4]=yi("c4"),this.bomb={status:"carried",carrierId:o.id},o.id===this.controllingId&&this.audio.playPickup()),u&&this.updatePlayerVisionSpotting(o),o.callout=qu(o.pos.x,o.pos.y,o.pos.z)}if(this.input.fireJustPressed=!1,this.input.altFireJustPressed=!1,this.isSpectating()&&(this.deathCamTimer+=e,!this.spectateId||!this.actors.some(o=>o.id===this.spectateId&&o.isAlive&&o.team===this.playerTeam))){const o=this.actors.find(l=>l.team===this.playerTeam&&l.isAlive);this.spectateId=o?o.id:null}if(this.phase==="LIVE"||this.phase==="BOMB_PLANTED"){const o=this.actors.filter(c=>c.team==="T"&&c.isAlive).length;this.actors.filter(c=>c.team==="CT"&&c.isAlive).length===0?this.endRound("T","CT 阵营全员阵亡 — T 阵营获胜"):o===0&&this.phase==="LIVE"&&this.endRound("CT","T 阵营全员阵亡 — CT 阵营获胜")}const i=this.getCameraActor();for(const o of this.actors){const l=this.rigs.get(o.id);if(!l)continue;const c=(i==null?void 0:i.id)===o.id&&o.isAlive;l.root.visible=!c;const u=this.bomb.status==="carried"&&this.bomb.carrierId===o.id,h=o.team===this.playerTeam&&o.id!==this.controllingId;k0(l,o,u,this.simTime,h)}if(this.bomb.status==="dropped"||this.bomb.status==="planted"){this.bombWorldGroup.visible=!0,this.bombWorldGroup.position.set(this.bomb.x,this.bomb.y,this.bomb.z);const o=this.bomb.status==="planted",l=this.bomb.status==="planted"?6+(1-Math.max(0,this.bomb.timeLeft/this.bomb.totalTime))*28:3.5;this.bombWorldLed.visible=Math.sin(this.simTime*l)>0,this.bombWorldRing.material.color.setHex(o?16724530:16760354);const u=1+Math.sin(this.simTime*5)*.16;this.bombWorldRing.scale.setScalar(u)}else this.bombWorldGroup.visible=!1;if(this.explosionAnim>0){this.explosionAnim=Math.max(0,this.explosionAnim-e);const o=1-this.explosionAnim/1.4;this.bombExplosionSphere.visible=!0;const l=2+o*22;this.bombExplosionSphere.scale.setScalar(l),this.bombExplosionSphere.material.opacity=Math.max(0,(1-o)*.85),this.bombExplosionLight.intensity=Math.max(0,(1-o)*120)}else this.bombExplosionSphere.visible=!1,this.bombExplosionLight.intensity=0}stepPlayerActor(e,t,i){const o=e.slots[e.activeSlot],l=o?jt[o.defId]:jt.knife;if(this.paused||this.buyMenuOpen){e.vel.x*=.8,e.vel.z*=.8;return}const c=(this.input.use||l.id==="c4"&&this.input.fire)&&this.bomb.status==="carried"&&this.bomb.carrierId===e.id&&this.phase==="LIVE",u=this.input.use&&this.bomb.status==="planted"&&e.team==="CT";if(!i&&c&&sa(e.pos.x,e.pos.y,e.pos.z)){e.plantingProgress+=t/B0,e.vel.x=0,e.vel.z=0,this.plantAudioTimer-=t,this.plantAudioTimer<=0&&(this.plantAudioTimer=.42,this.audio.playPlantKeypad()),e.plantingProgress>=1&&this.completeBombPlant(e);return}else e.plantingProgress=0;if(!i&&u&&this.bomb.status==="planted"&&Math.hypot(e.pos.x-this.bomb.x,e.pos.z-this.bomb.z)<=2.35){e.defusingProgress===0&&this.audio.playDefuseStart(),e.defusingProgress+=t/H0,e.vel.x=0,e.vel.z=0,e.defusingProgress>=1&&this.completeBombDefuse();return}if(e.defusingProgress=0,e.crouching=this.input.crouch,i)e.vel.x=0,e.vel.z=0;else{let h=0,f=0;this.input.forward&&(h+=1),this.input.back&&(h-=1),this.input.right&&(f+=1),this.input.left&&(f-=1);const g=Math.sin(e.yaw),v=Math.cos(e.yaw);let m=-g*h+v*f,M=-v*h-g*f;const E=Math.hypot(m,M);E>1&&(m/=E,M/=E);let w=l.moveSpeed;e.scopeLevel>0&&(w*=.56),e.crouching?w*=.52:this.input.walk&&(w*=.56);const y=e.grounded?14:3.2;e.vel.x+=(m*w-e.vel.x)*Math.min(1,y*t),e.vel.z+=(M*w-e.vel.z)*Math.min(1,y*t),this.input.jump&&e.grounded&&(e.vel.y=$2,e.grounded=!1)}this.input.altFireJustPressed&&(l.scoped?(e.scopeLevel=(e.scopeLevel+1)%3,this.audio.playScope()):l.category==="melee"&&!i&&e.fireCooldown<=0&&this.executeMelee(e,!0)),this.input.reload&&o&&!e.reloading&&l.magSize>1&&o.ammoInMag<l.magSize&&o.reserveAmmo>0&&this.startReload(e,l.id),!i&&l.id!=="c4"&&(l.automatic?this.input.fire:this.input.fireJustPressed)&&e.fireCooldown<=0&&e.drawTimer<=0&&!e.reloading&&(l.category==="melee"?this.executeMelee(e,!1):o&&o.ammoInMag>0?this.executeGunShot(e,l.id):o&&o.ammoInMag===0&&o.reserveAmmo>0&&this.startReload(e,l.id))}stepBotActor(e,t,i){const o=this.botMemories.get(e.id);if(!o)return;const l=nE(e,o,this.actors,this.bomb,t,this.simTime,this.roundTargetSite,i);l.wantSlot&&e.slots[l.wantSlot]&&e.activeSlot!==l.wantSlot&&(e.activeSlot=l.wantSlot,e.reloading=!1,e.drawTimer=.25,e.scopeLevel=0);let c=l.targetYaw-e.yaw;for(;c>Math.PI;)c-=Math.PI*2;for(;c<-Math.PI;)c+=Math.PI*2;if(e.yaw+=c*Math.min(1,t*8.5),e.pitch+=(l.targetPitch-e.pitch)*Math.min(1,t*8.5),e.pitch=Math.max(-1,Math.min(1,e.pitch)),e.crouching=l.crouch,e.scopeLevel=l.scopeDesired?1:0,l.usePlantOrDefuse){if(e.vel.x=0,e.vel.z=0,e.team==="T"&&this.bomb.status==="carried"&&this.bomb.carrierId===e.id&&sa(e.pos.x,e.pos.y,e.pos.z)){e.plantingProgress+=t/B0,e.plantingProgress>=1&&this.completeBombPlant(e);return}if(e.team==="CT"&&this.bomb.status==="planted"&&Math.hypot(e.pos.x-this.bomb.x,e.pos.z-this.bomb.z)<2.2){e.defusingProgress+=t/H0,e.defusingProgress>=1&&this.completeBombDefuse();return}}else e.plantingProgress=0,e.defusingProgress=0;const u=e.slots[e.activeSlot],h=u?jt[u.defId]:jt.knife,f=h.moveSpeed*(e.crouching?.52:.88);e.vel.x+=(l.moveDirX*f-e.vel.x)*Math.min(1,t*10),e.vel.z+=(l.moveDirZ*f-e.vel.z)*Math.min(1,t*10),l.reload&&u&&!e.reloading&&u.reserveAmmo>0&&this.startReload(e,h.id),l.fire&&e.fireCooldown<=0&&e.drawTimer<=0&&!e.reloading&&u&&u.ammoInMag>0&&h.category!=="melee"&&h.id!=="c4"&&this.executeGunShot(e,h.id,1+(1-o.skill)*1.4)}integrateActorPhysics(e,t){const i=e.crouching?Y2:Dg;e.crouchAmount+=((e.crouching?1:0)-e.crouchAmount)*Math.min(1,t*12),e.pos.x+=e.vel.x*t,e.pos.z+=e.vel.z*t,J2(e.pos,Lg,i),e.vel.y-=q2*t,e.pos.y+=e.vel.y*t;const o=K2(e.pos.x,e.pos.z,e.pos.y);e.pos.y+i>o&&(e.pos.y=o-i,e.vel.y>0&&(e.vel.y=0));const l=Dd(e.pos.x,e.pos.z,e.pos.y+.08);e.pos.y<=l+.02&&e.vel.y<=0?(e.pos.y=l,e.vel.y=0,e.grounded=!0):e.pos.y>l+.25?e.grounded=!1:e.grounded&&e.pos.y-l<=.45&&e.vel.y<=0&&(e.pos.y=l,e.vel.y=0),e.pos.y<-6&&(e.pos.y=2,e.vel.y=0);const c=Math.hypot(e.vel.x,e.vel.z);if(e.grounded&&c>.6&&(e.walkPhase+=c*t*2.1,e.strideAccum+=c*t,e.strideAccum>=2.2&&(e.strideAccum=0,!(e.crouching||e.id===this.controllingId&&this.input.walk)))){const h=Px(e.pos.x,e.pos.y,e.pos.z),f=this.getCameraActor();f&&this.audio.playFootstep(h,e.id===f.id,{x:f.pos.x,y:f.pos.y+Ii,z:f.pos.z},f.yaw,e.pos)}}startReload(e,t){const i=jt[t];e.reloading=!0,e.reloadTimer=i.reloadTime,e.reloadTotal=i.reloadTime,e.scopeLevel=0,e.id===this.controllingId&&this.audio.playReload("start",t)}executeMelee(e,t){const i=jt.knife;e.fireCooldown=t?.8:.42,e.muzzleFlashTimer=.05;const o=this.getCameraActor();o&&this.audio.playGunshot("knife",e.id===o.id,o.pos,o.yaw,e.pos),e.id===this.controllingId&&this.viewmodel.triggerFire("knife");const l={x:e.pos.x,y:e.pos.y+(e.crouching?Ld:Ii),z:e.pos.z},c=this.aimDir(e.yaw,e.pitch);let u=null,h=i.range,f="chest";for(const g of this.actors)if(!(!g.isAlive||g.team===e.team))for(const v of N0(g.pos,g.yaw,g.crouchAmount)){const m=L0(l,c,v,h);m&&m.t<h&&(h=m.t,u=g,f=v.zone)}if(u){const g=t?85:55;this.applyDamage(u,e,g,"knife",f,!1)}}executeGunShot(e,t,i=1){const o=jt[t],l=e.slots[e.activeSlot];if(!l)return;l.ammoInMag-=1,e.fireCooldown=60/o.rpm,e.muzzleFlashTimer=.065,this.soundPings.push({x:e.pos.x,z:e.pos.z,team:e.team,time:this.simTime});const c=e.id===this.controllingId,u=this.getCameraActor();u&&this.audio.playGunshot(o.soundType,c,{x:u.pos.x,y:u.pos.y+Ii,z:u.pos.z},u.yaw,e.pos);const h=Math.hypot(e.vel.x,e.vel.z);let f=o.scoped&&e.scopeLevel>0?o.scopedSpread??.001:o.baseSpread;e.grounded?h>.7&&(f+=o.moveSpread*Math.min(1,h/o.moveSpeed)):f+=o.airSpread,e.crouching&&(f*=o.crouchMult),f+=e.recoilBloom,f*=i;const g=Math.min(e.recoilShotIndex,o.recoilPattern.length-1),v=o.recoilPattern[g]??[0,0],m=e.yaw+v[0]*o.recoilYawSpread+(Math.random()-.5)*f*2,M=e.pitch+v[1]*o.recoilPitchKick*.45+(Math.random()-.5)*f*1.8;e.recoilBloom=Math.min(o.recoilMax,e.recoilBloom+o.recoilPerShot),e.recoilShotIndex+=1,e.lastShotTime=this.simTime,c&&(e.pitch=Math.min(1.42,e.pitch+o.recoilPitchKick*.55),e.yaw+=(Math.random()-.5)*o.recoilYawSpread*.5,this.recoilCameraOffset=Math.min(.11,this.recoilCameraOffset+o.recoilPitchKick*.35),this.cameraShake=Math.max(this.cameraShake,t==="awp"?.032:t==="ak47"?.011:.005),this.viewmodel.triggerFire(t),t==="awp"&&e.scopeLevel>0&&(e.scopeLevel=0));const E={x:e.pos.x,y:e.pos.y+(e.crouching?Ld:Ii),z:e.pos.z},w=this.aimDir(m,M);this.fireBulletSegment(e,E,w,t,o.range,1,!1)}fireBulletSegment(e,t,i,o,l,c,u){const h=jt[o],f=Th(t,i,l);let g=f?f.t:l,v=null,m="chest",M=null,E=g;for(const y of this.actors){if(!y.isAlive||y.team===e.team)continue;const _=y.pos.x-t.x,P=y.pos.z-t.z;if(_*_+P*P>(E+1.5)*(E+1.5))continue;const A=N0(y.pos,y.yaw,y.crouchAmount,y.walkPhase);for(const S of A){const z=L0(t,i,S,E);z&&z.t<E&&(E=z.t,v=y,m=S.zone,M=z.point)}}const w=e.id===this.controllingId?{x:t.x+Math.cos(e.yaw)*.18+i.x*.5,y:t.y-.1+i.y*.5,z:t.z-Math.sin(e.yaw)*.18+i.z*.5}:{x:t.x+i.x*.65,y:t.y-.15+i.y*.65,z:t.z+i.z*.65};if(v&&M){const y=bx(h,m,v.armor,v.hasHelmet,c);y.armorDamage>0&&(v.armor=Math.max(0,v.armor-y.armorDamage)),this.spawnTracer(w,M,o==="awp"?16773296:16764792),this.spawnImpactParticles(M,{x:-i.x,y:-i.y,z:-i.z},12067872,6),this.applyDamage(v,e,y.hpDamage,o,m,u);return}if(f){this.spawnTracer(w,f.point,o==="awp"?16773296:16767112);const y=f.material==="wood"||f.material==="crate";this.spawnImpactParticles(f.point,f.normal,y?10185534:f.material==="metal"?16770206:13611652,5),this.addBulletDecal(f.point,f.normal);const _=this.getCameraActor();if(_&&this.audio.playBulletImpact(f.material,{x:_.pos.x,y:_.pos.y+Ii,z:_.pos.z},_.yaw,f.point),f.penetrable&&!u&&h.penetrationPower>.2){const P={x:f.point.x+i.x*.42,y:f.point.y+i.y*.42,z:f.point.z+i.z*.42};this.fireBulletSegment(e,P,i,o,l-f.t,h.penetrationPower,!0)}}else{const y={x:t.x+i.x*l,y:t.y+i.y*l,z:t.z+i.z*l};this.spawnTracer(w,y,16767112)}}applyDamage(e,t,i,o,l,c){if(!e.isAlive)return;e.hp=Math.max(0,e.hp-i),e.hitFlashTimer=.14,t.id!==e.id&&(t.damageDealt+=i);const u=l==="head"&&o!=="c4_blast"&&o!=="knife";if(t.id===this.controllingId&&e.id!==t.id&&(this.hitMarkerAlpha=1,this.hitMarkerHeadshot=u,this.audio.playHitFeedback(u)),e.id===this.controllingId&&(this.damageFlashAlpha=Math.min(.85,this.damageFlashAlpha+.45),this.cameraShake=Math.max(this.cameraShake,.018),t.id!==e.id)){const h=t.pos.x-e.pos.x,f=t.pos.z-e.pos.z,v=Math.atan2(-h,-f)-e.yaw;this.damageArcs.push({id:this.nextArcId++,angleRad:v,alpha:1})}if(e.hp<=0){e.isAlive=!1,e.deaths+=1,e.deathTimer=0,e.scopeLevel=0,e.plantingProgress=0,e.defusingProgress=0;const h=-Math.sin(e.yaw),f=-Math.cos(e.yaw),g=h*(t.pos.x-e.pos.x)+f*(t.pos.z-e.pos.z);if(e.deathDir=g>=0?1:-1,t.id!==e.id&&(t.kills+=1,t.cash+=o==="c4_blast"?0:jt[o].killReward),t.id===this.controllingId&&e.id!==t.id&&(this.killFlashAlpha=1,this.audio.playKillChime(u)),this.bomb.status==="carried"&&this.bomb.carrierId===e.id){delete e.slots[4];const m=Dd(e.pos.x,e.pos.z,e.pos.y+.3);this.bomb={status:"dropped",x:e.pos.x,y:m,z:e.pos.z}}const v=o==="c4_blast"?"C4 爆炸":jt[o].shortName;this.killfeed.unshift({id:this.nextKillId++,killerName:t.name,killerTeam:t.team,victimName:e.name,victimTeam:e.team,weaponId:o,weaponName:v,headshot:u,wallbang:c,timestamp:this.simTime}),this.killfeed.length>6&&this.killfeed.pop(),this.emitHud()}}completeBombPlant(e){const t=sa(e.pos.x,e.pos.y,e.pos.z)??"A",i=Dd(e.pos.x,e.pos.z,e.pos.y+.3);delete e.slots[4],e.activeSlot===4&&(e.activeSlot=e.slots[1]?1:2),e.plantingProgress=0,this.bomb={status:"planted",site:t,x:e.pos.x,y:i,z:e.pos.z,timeLeft:no,totalTime:no},this.phase="BOMB_PLANTED",this.phaseTimer=no,this.bombBeepTimer=.8,this.audio.playBombPlanted(),this.emitHud()}completeBombDefuse(){this.bomb.status==="planted"&&(this.bomb={status:"defused",x:this.bomb.x,y:this.bomb.y,z:this.bomb.z},this.audio.playBombDefused(),this.endRound("CT","C4 已成功拆除 — CT 阵营获胜"))}detonateBomb(){if(this.bomb.status!=="planted")return;const e=this.bomb.x,t=this.bomb.y,i=this.bomb.z;this.bomb={status:"exploded",x:e,y:t,z:i};const o=this.getCameraActor();o&&this.audio.playBombExplosion(o.pos,o.yaw,{x:e,y:t,z:i}),this.bombExplosionSphere.position.set(e,t+.6,i),this.bombExplosionLight.position.set(e,t+3.5,i),this.explosionAnim=1.4,this.cameraShake=.14;const l=this.actors.find(c=>c.team==="T");for(const c of this.actors){if(!c.isAlive)continue;const u=Math.hypot(c.pos.x-e,c.pos.z-i);if(u<24){const h=Math.round(Math.max(18,(1-u/24)*260));this.applyDamage(c,l,h,"c4_blast","chest",!1)}}this.endRound("T","C4 爆炸 — T 阵营获胜")}endRound(e,t){if(this.phase!=="ROUND_END"){this.phase="ROUND_END",this.phaseTimer=vE,this.roundWinner=e,this.roundEndReason=t,e==="T"?this.tScore+=1:this.ctScore+=1;for(const i of this.actors)i.cash+=i.team===e?3250:2100;this.audio.playRoundEnd(e===this.playerTeam),this.emitHud()}}updatePlayerVisionSpotting(e){if(!e.isAlive)return;const t={x:e.pos.x,y:e.pos.y+Ii,z:e.pos.z};for(const i of this.actors){if(!i.isAlive||i.team===e.team)continue;const o=i.pos.x-e.pos.x,l=i.pos.z-e.pos.z,c=Math.hypot(o,l);if(c>78)continue;let h=Math.atan2(-o,-l)-e.yaw;for(;h>Math.PI;)h-=Math.PI*2;for(;h<-Math.PI;)h+=Math.PI*2;if(Math.abs(h)>1.05)continue;const f={x:o/(c||1),y:(i.pos.y+1.25-t.y)/(c||1),z:l/(c||1)};Th(t,f,c-.35)||(i.spottedUntil=Math.max(i.spottedUntil,this.simTime+2.4),i.lastSeenPos={x:i.pos.x,y:i.pos.y,z:i.pos.z})}}aimDir(e,t){const i=Math.cos(t);return{x:-Math.sin(e)*i,y:Math.sin(t),z:-Math.cos(e)*i}}spawnTracer(e,t,i){const o=new Wn().setFromPoints([new W(e.x,e.y,e.z),new W(t.x,t.y,t.z)]),l=new Cg({color:i,transparent:!0,opacity:.78}),c=new k2(o,l);this.scene.add(c),this.tracers.push({line:c,life:.085,maxLife:.085})}spawnImpactParticles(e,t,i,o){const l=new Gt(.055,.055,.055),c=new dn({color:i});for(let u=0;u<o;u++){const h=new rt(l,c);h.position.set(e.x,e.y,e.z),this.scene.add(h),this.particles.push({mesh:h,vel:new W(t.x*(1.8+Math.random()*2.5)+(Math.random()-.5)*3,t.y*(1.5+Math.random()*2.2)+Math.random()*2.2,t.z*(1.8+Math.random()*2.5)+(Math.random()-.5)*3),life:.35+Math.random()*.25,maxLife:.6,gravity:12})}}addBulletDecal(e,t){const i=new rt(this.decalGeo,this.decalMat);if(i.position.set(e.x+t.x*.015,e.y+t.y*.015,e.z+t.z*.015),i.lookAt(e.x+t.x*2,e.y+t.y*2,e.z+t.z*2),this.scene.add(i),this.decals.push(i),this.decals.length>64){const o=this.decals.shift();this.scene.remove(o)}}updateEffects(e){for(let t=this.tracers.length-1;t>=0;t--){const i=this.tracers[t];i.life-=e,i.life<=0?(this.scene.remove(i.line),i.line.geometry.dispose(),i.line.material.dispose(),this.tracers.splice(t,1)):i.line.material.opacity=i.life/i.maxLife*.78}for(let t=this.particles.length-1;t>=0;t--){const i=this.particles[t];if(i.life-=e,i.life<=0)this.scene.remove(i.mesh),this.particles.splice(t,1);else{i.vel.y-=i.gravity*e,i.mesh.position.addScaledVector(i.vel,e);const o=Math.max(.1,i.life/i.maxLife);i.mesh.scale.setScalar(o)}}}renderFrame(e){if(this.renderer.clear(),this.phase==="MENU"){const g=this.simTime*.14,v=Math.sin(g)*34,m=Math.cos(g)*34;this.camera.fov=60,this.camera.updateProjectionMatrix(),this.camera.position.set(v,24+Math.sin(g*2)*3,m),this.camera.lookAt(4,2,-6),this.renderer.render(this.scene,this.camera);return}const t=this.getCameraActor();if(!t){this.renderer.render(this.scene,this.camera);return}const i=!t.isAlive,o=t.slots[t.activeSlot],l=o?jt[o.defId]:jt.knife,c=!i&&l.scoped&&t.scopeLevel===2?l.scopeFov2??17:!i&&l.scoped&&t.scopeLevel===1?l.scopeFov1??36:75;Math.abs(this.camera.fov-c)>.1&&(this.camera.fov+=(c-this.camera.fov)*Math.min(1,e*20),this.camera.updateProjectionMatrix());const u=i?t.pos.y+.45:t.pos.y+Ii-t.crouchAmount*(Ii-Ld),h=(Math.random()-.5)*this.cameraShake,f=(Math.random()-.5)*this.cameraShake;if(this.camera.position.set(t.pos.x+h,u+f,t.pos.z),this.camera.rotation.order="YXZ",this.camera.rotation.y=t.yaw,this.camera.rotation.x=i?-.35:t.pitch+this.recoilCameraOffset,this.camera.rotation.z=i?.42:0,this.renderer.render(this.scene,this.camera),!i&&o){this.renderer.clearDepth();const g=Math.hypot(t.vel.x,t.vel.z),v=t.reloading&&t.reloadTotal>0?1-t.reloadTimer/t.reloadTotal:0,m=l.drawTime>0?Math.max(0,1-t.drawTimer/l.drawTime):1,M=!!(l.scoped&&t.scopeLevel>0);this.viewmodel.setTeamGloves(t.team),this.viewmodel.update(e,l.id,g,t.walkPhase,t.reloading,v,m,t.muzzleFlashTimer>0,M,this.simTime),this.renderer.render(this.viewmodel.scene,this.viewmodel.camera)}}emitHud(){const e=this.getCameraActor(),t=this.getControlledActor(),i=e??t,o=i==null?void 0:i.slots[i.activeSlot],l=o?jt[o.defId]:jt.knife,c=i?Math.hypot(i.vel.x,i.vel.z):0,u=(l.baseSpread+(i&&!i.grounded?l.airSpread:l.moveSpread*Math.min(1,c/Math.max(1,l.moveSpeed)))+((i==null?void 0:i.recoilBloom)??0))*(i!=null&&i.crouching?l.crouchMult:1),h=Math.max(4,Math.min(54,u*420)),f=i&&i.isAlive?sa(i.pos.x,i.pos.y,i.pos.z):null,g=!!(i!=null&&i.slots[4]),v=!!(i!=null&&i.isAlive&&this.phase==="LIVE"&&g&&f&&this.bomb.status==="carried"&&this.bomb.carrierId===i.id),m=!!(i!=null&&i.isAlive&&i.team==="CT"&&this.bomb.status==="planted"&&Math.hypot(i.pos.x-this.bomb.x,i.pos.z-this.bomb.z)<=2.35),M=i&&i.plantingProgress>0?i.plantingProgress:i&&i.defusingProgress>0?i.defusingProgress:0,E=i&&i.plantingProgress>0?"正在安放 C4...":i&&i.defusingProgress>0?"正在拆除 C4...":"",w=[1,2,3,4].filter(S=>!!(i!=null&&i.slots[S])).map(S=>{const z=i.slots[S];return{slot:S,id:z.defId,name:jt[z.defId].shortName,ammo:z.ammoInMag,reserve:z.reserveAmmo}}),y=this.actors.filter(S=>S.isAlive?S.team===this.playerTeam?!0:S.spottedUntil>this.simTime:!1).map(S=>({id:S.id,x:S.pos.x,z:S.pos.z,yaw:S.yaw,team:S.team,isPlayer:S.id===this.controllingId,isAlive:S.isAlive,hasBomb:this.bomb.status==="carried"&&this.bomb.carrierId===S.id&&S.team===this.playerTeam,alpha:S.team===this.playerTeam?1:Math.max(.15,Math.min(1,(S.spottedUntil-this.simTime)/1.5))})),_=this.killfeed.filter(S=>this.simTime-S.timestamp<8.5),P=this.isSpectating(),A={phase:this.phase,roundNumber:this.roundNumber,isPistolRound:this.isCurrentRoundPistol(),roundMode:this.roundMode,roundTimeLeft:Math.max(0,this.phaseTimer),tScore:this.tScore,ctScore:this.ctScore,tAlive:this.actors.filter(S=>S.team==="T"&&S.isAlive).length,ctAlive:this.actors.filter(S=>S.team==="CT"&&S.isAlive).length,roundWinner:this.roundWinner,roundEndReason:this.roundEndReason,playerTeam:this.playerTeam,controllingId:this.controllingId,controllingName:(i==null?void 0:i.name)??"",isSpectating:P,canTakeOver:!!(P&&this.spectateId),spectateTargetAlive:!!(e!=null&&e.isAlive),hp:(i==null?void 0:i.hp)??0,armor:Math.round((i==null?void 0:i.armor)??0),hasHelmet:!!(i!=null&&i.hasHelmet),cash:(i==null?void 0:i.cash)??0,activeSlot:(i==null?void 0:i.activeSlot)??2,activeWeapon:l.id,activeWeaponName:l.name,ammoInMag:(o==null?void 0:o.ammoInMag)??0,reserveAmmo:(o==null?void 0:o.reserveAmmo)??0,reloading:!!(i!=null&&i.reloading),reloadProgress:i&&i.reloading&&i.reloadTotal>0?1-i.reloadTimer/i.reloadTotal:0,scopeLevel:(i==null?void 0:i.scopeLevel)??0,crosshairSpreadPx:h,hitMarkerAlpha:this.hitMarkerAlpha,hitMarkerHeadshot:this.hitMarkerHeadshot,killFlashAlpha:this.killFlashAlpha,damageFlashAlpha:this.damageFlashAlpha,damageArcs:[...this.damageArcs],hasC4:g,inBombSite:f,canPlant:v,canDefuse:m,actionProgress:M,actionLabel:E,callout:(i==null?void 0:i.callout)??"",bomb:this.bomb,slots:w,killfeed:_,scoreboard:this.actors.map(S=>{var z;return{id:S.id,name:S.name,team:S.team,isPlayer:S.id===this.controllingId,isAlive:S.isAlive,hp:S.hp,kills:S.kills,deaths:S.deaths,assists:S.assists,cash:S.cash,weapon:jt[((z=S.slots[S.activeSlot])==null?void 0:z.defId)??"knife"].shortName,hasBomb:this.bomb.status==="carried"&&this.bomb.carrierId===S.id}}),minimapActors:y,soundPings:this.soundPings.map(S=>({...S})),pointerLocked:this.pointerLocked,paused:this.paused,buyMenuOpen:this.buyMenuOpen,scoreboardOpen:this.scoreboardOpen,muted:this.audio.muted,inBuyZone:!!(this.phase==="FREEZE"||i&&(i.callout==="T 出生点"||i.callout==="CT 出生点")),aliveBanner:""};this.onHudUpdate(A)}dispose(){this.disposed=!0,cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.boundResize),window.removeEventListener("keydown",this.boundKeyDown),window.removeEventListener("keyup",this.boundKeyUp),window.removeEventListener("mousemove",this.boundMouseMove),this.renderer.domElement.removeEventListener("mousedown",this.boundMouseDown),window.removeEventListener("mouseup",this.boundMouseUp),window.removeEventListener("wheel",this.boundWheel),this.renderer.domElement.removeEventListener("contextmenu",this.boundContextMenu),document.removeEventListener("pointerlockchange",this.boundPointerLockChange),this.renderer.dispose(),this.renderer.domElement.parentNode===this.container&&this.container.removeChild(this.renderer.domElement)}}const ME=()=>{const s=ir.useRef(null),e=ir.useRef(null),[t,i]=ir.useState(null),[o,l]=ir.useState("T"),[c,u]=ir.useState("pistol");ir.useEffect(()=>{const f=s.current;if(!f)return;const g=new yE(f,v=>{i(v)});return e.current=g,()=>{g.dispose(),e.current=null}},[]);const h=()=>{var f;(f=e.current)==null||f.startMatch(o,c)};return k.jsxs("div",{className:"app-shell",children:[k.jsx("div",{ref:s,className:"viewport-canvas"}),t&&t.phase==="MENU"&&k.jsx("div",{className:"menu-overlay",children:k.jsxs("div",{className:"menu-card",children:[k.jsx("div",{className:"menu-eyebrow",children:"PROCEDURAL 3D TACTICAL FPS · WEBGL / THREE.JS"}),k.jsxs("h1",{className:"menu-title",children:["DUST2 ",k.jsx("span",{children:"5v5"})]}),k.jsx("p",{className:"menu-desc",children:"全代码程序化复刻经典沙二核心区域（T点 · CT点 · A大 · A点 · 中门 · 猫道 · B洞 · B点）， 支持手枪局、C4 下包/拆包、Hitbox 爆头判定、10 人自主 AI 对战与 Web Audio 合成音效。"}),k.jsxs("div",{className:"selector-group",children:[k.jsx("div",{className:"selector-label",children:"选择阵营"}),k.jsxs("div",{className:"selector-row",children:[k.jsxs("button",{className:`select-btn team-t ${o==="T"?"active":""}`,onClick:()=>l("T"),children:[k.jsx("strong",{children:"T 进攻方"}),k.jsx("span",{children:"持包突点 / Glock-18"})]}),k.jsxs("button",{className:`select-btn team-ct ${o==="CT"?"active":""}`,onClick:()=>l("CT"),children:[k.jsx("strong",{children:"CT 防守方"}),k.jsx("span",{children:"架点拆包 / USP-S"})]})]})]}),k.jsxs("div",{className:"selector-group",children:[k.jsx("div",{className:"selector-label",children:"开局模式"}),k.jsxs("div",{className:"selector-row",children:[k.jsxs("button",{className:`select-btn ${c==="pistol"?"active":""}`,onClick:()=>u("pistol"),children:[k.jsx("strong",{children:"手枪局开局 (R1)"}),k.jsx("span",{children:"标准 CS 第一回合，仅默认手枪"})]}),k.jsxs("button",{className:`select-btn ${c==="fullbuy"?"active":""}`,onClick:()=>u("fullbuy"),children:[k.jsx("strong",{children:"全枪局体验"}),k.jsx("span",{children:"AK-47 / M4A4 / AWP / 沙鹰"})]})]})]}),k.jsx("button",{className:"btn-start",onClick:h,children:"进入战场"}),k.jsxs("div",{className:"controls-grid",children:[k.jsxs("span",{children:[k.jsx("b",{children:"WASD"})," 移动"]}),k.jsxs("span",{children:[k.jsx("b",{children:"空格"})," 跳跃"]}),k.jsxs("span",{children:[k.jsx("b",{children:"C / Ctrl"})," 蹲下"]}),k.jsxs("span",{children:[k.jsx("b",{children:"Shift"})," 静步"]}),k.jsxs("span",{children:[k.jsx("b",{children:"左键"})," 开火"]}),k.jsxs("span",{children:[k.jsx("b",{children:"右键"})," AWP 开镜 / 重刀"]}),k.jsxs("span",{children:[k.jsx("b",{children:"R"})," 换弹"]}),k.jsxs("span",{children:[k.jsx("b",{children:"1-4 / 滚轮"})," 切枪"]}),k.jsxs("span",{children:[k.jsx("b",{children:"E"})," 安放 / 拆包 / 接管队友"]}),k.jsxs("span",{children:[k.jsx("b",{children:"B"})," 军械库"]}),k.jsxs("span",{children:[k.jsx("b",{children:"Tab"})," 战绩板"]}),k.jsxs("span",{children:[k.jsx("b",{children:"M"})," 静音"]})]})]})}),t&&t.phase!=="MENU"&&k.jsx(Fx,{snap:t,onToggleBuy:()=>{var f;return(f=e.current)==null?void 0:f.toggleBuyMenu()},onToggleMute:()=>{var f;return(f=e.current)==null?void 0:f.toggleMute()}}),t&&t.phase!=="MENU"&&t.buyMenuOpen&&k.jsx(Cx,{snap:t,onBuy:f=>{var g;return(g=e.current)==null?void 0:g.buyItem(f)},onSwitchMode:f=>{var g;return(g=e.current)==null?void 0:g.switchRoundMode(f)},onClose:()=>{var f;return(f=e.current)==null?void 0:f.toggleBuyMenu()}}),t&&t.phase!=="MENU"&&t.paused&&!t.buyMenuOpen&&k.jsx("div",{className:"overlay-backdrop",children:k.jsxs("div",{className:"pause-card",children:[k.jsx("h2",{children:"已暂停"}),k.jsx("p",{className:"pause-sub",children:"点击继续锁定鼠标并回到 Dust2 战场"}),k.jsxs("div",{className:"pause-actions",children:[k.jsx("button",{className:"btn-primary",onClick:()=>{var f;return(f=e.current)==null?void 0:f.resumeGame()},children:"继续游戏"}),k.jsx("button",{className:"btn-secondary",onClick:()=>{var f;return(f=e.current)==null?void 0:f.toggleBuyMenu()},children:"军械库 / 切换模式 [B]"}),k.jsx("button",{className:"btn-secondary",onClick:()=>{var f;return(f=e.current)==null?void 0:f.returnToMenu()},children:"返回主菜单"})]})]})}),t&&t.phase!=="MENU"&&t.scoreboardOpen&&k.jsx(kx,{snap:t})]})};Tx.createRoot(document.getElementById("root")).render(k.jsx(V0.StrictMode,{children:k.jsx(ME,{})}));
