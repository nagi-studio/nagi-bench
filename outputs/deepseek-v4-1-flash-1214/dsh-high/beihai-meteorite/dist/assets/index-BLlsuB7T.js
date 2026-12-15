(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,ee=1031,te=1033,ne=33776,A=33777,re=33778,j=33779,M=35840,ie=35841,ae=35842,N=35843,oe=36196,se=37492,ce=37496,le=37808,ue=37809,P=37810,de=37811,F=37812,fe=37813,pe=37814,me=37815,I=37816,he=37817,ge=37818,_e=37819,L=37820,ve=37821,R=36492,ye=36494,be=36495,xe=36283,Se=36284,Ce=36285,we=36286,Te=2300,Ee=2301,De=2302,Oe=2400,ke=2401,Ae=2402,je=3200,Me=3201,Ne=`srgb`,Pe=`srgb-linear`,Fe=`linear`,Ie=`srgb`,Le=7680,Re=35044,ze=2e3,Be=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Ve=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),He=Math.PI/180,Ue=180/Math.PI;function We(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Ve[e&255]+Ve[e>>8&255]+Ve[e>>16&255]+Ve[e>>24&255]+`-`+Ve[t&255]+Ve[t>>8&255]+`-`+Ve[t>>16&15|64]+Ve[t>>24&255]+`-`+Ve[n&63|128]+Ve[n>>8&255]+`-`+Ve[n>>16&255]+Ve[n>>24&255]+Ve[r&255]+Ve[r>>8&255]+Ve[r>>16&255]+Ve[r>>24&255]).toLowerCase()}function Ge(e,t,n){return Math.max(t,Math.min(n,e))}function Ke(e,t){return(e%t+t)%t}function qe(e,t,n){return(1-n)*e+n*t}function Je(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function Ye(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var Xe=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ge(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ge(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ze=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(o===0){e[t+0]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=m;return}if(u!==m||s!==d||c!==f||l!==p){let e=1-o,t=s*d+c*f+l*p+u*m,n=t>=0?1:-1,r=1-t*t;if(r>2**-52){let i=Math.sqrt(r),a=Math.atan2(i,t*n);e=Math.sin(e*a)/i,o=Math.sin(o*a)/i}let i=o*n;if(s=s*e+d*i,c=c*e+f*i,l=l*e+p*i,u=u*e+m*i,e===1-o){let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:console.warn(`THREE.Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ge(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,i=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+i*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=i,this;let s=1-o*o;if(s<=2**-52){let e=1-t;return this._w=e*a+t*this._w,this._x=e*n+t*this._x,this._y=e*r+t*this._y,this._z=e*i+t*this._z,this.normalize(),this}let c=Math.sqrt(s),l=Math.atan2(c,o),u=Math.sin((1-t)*l)/c,d=Math.sin(t*l)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=i*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class e{constructor(t=0,n=0,r=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=r}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($e.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($e.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ge(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Qe.copy(this).projectOnVector(e),this.sub(Qe)}reflect(e){return this.sub(Qe.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ge(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qe=new z,$e=new Ze,et=class e{constructor(t,n,r,i,a,o,s,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(tt.makeScale(e,t)),this}rotate(e){return this.premultiply(tt.makeRotation(-e)),this}translate(e,t){return this.premultiply(tt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},tt=new et;function nt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function rt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function it(){let e=rt(`canvas`);return e.style.display=`block`,e}var at={};function ot(e){e in at||(at[e]=!0,console.warn(e))}function st(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ct=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lt=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ut(){let e={enabled:!0,workingColorSpace:Pe,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n?e:(this.spaces[t].transfer===`srgb`&&(e.r=ft(e.r),e.g=ft(e.g),e.b=ft(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=pt(e.r),e.g=pt(e.g),e.b=pt(e.b)),e)},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Fe:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return ot(`THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return ot(`THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Pe]:{primaries:t,whitePoint:r,transfer:Fe,toXYZ:ct,fromXYZ:lt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:t,whitePoint:r,transfer:Ie,toXYZ:ct,fromXYZ:lt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}}),e}var dt=ut();function ft(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function pt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var mt,ht=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{mt===void 0&&(mt=rt(`canvas`)),mt.width=e.width,mt.height=e.height;let t=mt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=mt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=rt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ft(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ft(t[e]/255)*255):t[e]=ft(t[e]);return{data:t,width:e.width,height:e.height}}return console.warn(`THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},gt=0,_t=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gt++}),this.uuid=We(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(vt(r[t].image)):e.push(vt(r[t]))}else e=vt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function vt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ht.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn(`THREE.Texture: Unable to serialize Texture.`),{})}var yt=0,bt=new z,xt=class r extends Be{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yt++}),this.uuid=We(),this.name=``,this.source=new _t(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(bt).x}get height(){return this.source.getSize(bt).y}get depth(){return this.source.getSize(bt).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xt.DEFAULT_IMAGE=null,xt.DEFAULT_MAPPING=300,xt.DEFAULT_ANISOTROPY=1;var St=class e{constructor(t=0,n=0,r=0,i=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this.w=Ge(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this.w=Ge(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ge(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ct=class extends Be{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t);let r=new xt({width:e,height:t,depth:n.depth});this.textures=[];let i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new _t(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:`dispose`})}},wt=class extends Ct{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Tt=class extends xt{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Et=class extends xt{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Dt=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(kt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(kt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=kt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,kt):kt.fromBufferAttribute(r,t),kt.applyMatrix4(e.matrixWorld),this.expandByPoint(kt);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),At.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),At.copy(e.boundingBox)),At.applyMatrix4(e.matrixWorld),this.union(At)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,kt),kt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Lt),Rt.subVectors(this.max,Lt),jt.subVectors(e.a,Lt),Mt.subVectors(e.b,Lt),Nt.subVectors(e.c,Lt),Pt.subVectors(Mt,jt),Ft.subVectors(Nt,Mt),It.subVectors(jt,Nt);let t=[0,-Pt.z,Pt.y,0,-Ft.z,Ft.y,0,-It.z,It.y,Pt.z,0,-Pt.x,Ft.z,0,-Ft.x,It.z,0,-It.x,-Pt.y,Pt.x,0,-Ft.y,Ft.x,0,-It.y,It.x,0];return!Vt(t,jt,Mt,Nt,Rt)||(t=[1,0,0,0,1,0,0,0,1],!Vt(t,jt,Mt,Nt,Rt))?!1:(zt.crossVectors(Pt,Ft),t=[zt.x,zt.y,zt.z],Vt(t,jt,Mt,Nt,Rt))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,kt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(kt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ot[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ot[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ot[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ot[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ot[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ot[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ot[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ot[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ot),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ot=[new z,new z,new z,new z,new z,new z,new z,new z],kt=new z,At=new Dt,jt=new z,Mt=new z,Nt=new z,Pt=new z,Ft=new z,It=new z,Lt=new z,Rt=new z,zt=new z,Bt=new z;function Vt(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Bt.fromArray(e,a);let o=i.x*Math.abs(Bt.x)+i.y*Math.abs(Bt.y)+i.z*Math.abs(Bt.z),s=t.dot(Bt),c=n.dot(Bt),l=r.dot(Bt);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Ht=new Dt,Ut=new z,Wt=new z,Gt=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Ht.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ut.subVectors(e,this.center);let t=Ut.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Ut,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wt.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ut.copy(e.center).add(Wt)),this.expandByPoint(Ut.copy(e.center).sub(Wt))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Kt=new z,qt=new z,Jt=new z,Yt=new z,Xt=new z,Zt=new z,Qt=new z,$t=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Kt)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Kt.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Kt.copy(this.origin).addScaledVector(this.direction,t),Kt.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){qt.copy(e).add(t).multiplyScalar(.5),Jt.copy(t).sub(e).normalize(),Yt.copy(this.origin).sub(qt);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Jt),o=Yt.dot(this.direction),s=-Yt.dot(Jt),c=Yt.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0)if(u=a*s-o,d=a*o-s,p=i*l,u>=0)if(d>=-p)if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c);else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(qt).addScaledVector(Jt,d),f}intersectSphere(e,t){Kt.subVectors(e.center,this.origin);let n=Kt.dot(this.direction),r=Kt.dot(Kt)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Kt)!==null}intersectTriangle(e,t,n,r,i){Xt.subVectors(t,e),Zt.subVectors(n,e),Qt.crossVectors(Xt,Zt);let a=this.direction.dot(Qt),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Yt.subVectors(this.origin,e);let s=o*this.direction.dot(Zt.crossVectors(Yt,Zt));if(s<0)return null;let c=o*this.direction.dot(Xt.cross(Yt));if(c<0||s+c>a)return null;let l=-o*Yt.dot(Qt);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},en=class e{constructor(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/tn.setFromMatrixColumn(e,0).length(),i=1/tn.setFromMatrixColumn(e,1).length(),a=1/tn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rn,e,an)}lookAt(e,t,n){let r=this.elements;return cn.subVectors(e,t),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),on.crossVectors(n,cn),on.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),on.crossVectors(n,cn)),on.normalize(),sn.crossVectors(cn,on),r[0]=on.x,r[4]=sn.x,r[8]=cn.x,r[1]=on.y,r[5]=sn.y,r[9]=cn.y,r[2]=on.z,r[6]=sn.z,r[10]=cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],ee=r[6],te=r[10],ne=r[14],A=r[3],re=r[7],j=r[11],M=r[15];return i[0]=a*x+o*T+s*k+c*A,i[4]=a*S+o*E+s*ee+c*re,i[8]=a*C+o*D+s*te+c*j,i[12]=a*w+o*O+s*ne+c*M,i[1]=l*x+u*T+d*k+f*A,i[5]=l*S+u*E+d*ee+f*re,i[9]=l*C+u*D+d*te+f*j,i[13]=l*w+u*O+d*ne+f*M,i[2]=p*x+m*T+h*k+g*A,i[6]=p*S+m*E+h*ee+g*re,i[10]=p*C+m*D+h*te+g*j,i[14]=p*w+m*O+h*ne+g*M,i[3]=_*x+v*T+y*k+b*A,i[7]=_*S+v*E+y*ee+b*re,i[11]=_*C+v*D+y*te+b*j,i[15]=_*w+v*O+y*ne+b*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15];return p*(+i*s*u-r*c*u-i*o*d+n*c*d+r*o*f-n*s*f)+m*(+t*s*f-t*c*d+i*a*d-r*a*f+r*c*l-i*s*l)+h*(+t*c*u-t*o*f-i*a*u+n*a*f+i*o*l-n*c*l)+g*(-r*o*l-t*s*u+t*o*d+r*a*u-n*a*d+n*s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=u*h*c-m*d*c+m*s*f-o*h*f-u*s*g+o*d*g,v=p*d*c-l*h*c-p*s*f+a*h*f+l*s*g-a*d*g,y=l*m*c-p*u*c+p*o*f-a*m*f-l*o*g+a*u*g,b=p*u*s-l*m*s-p*o*d+a*m*d+l*o*h-a*u*h,x=t*_+n*v+r*y+i*b;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=_*S,e[1]=(m*d*i-u*h*i-m*r*f+n*h*f+u*r*g-n*d*g)*S,e[2]=(o*h*i-m*s*i+m*r*c-n*h*c-o*r*g+n*s*g)*S,e[3]=(u*s*i-o*d*i-u*r*c+n*d*c+o*r*f-n*s*f)*S,e[4]=v*S,e[5]=(l*h*i-p*d*i+p*r*f-t*h*f-l*r*g+t*d*g)*S,e[6]=(p*s*i-a*h*i-p*r*c+t*h*c+a*r*g-t*s*g)*S,e[7]=(a*d*i-l*s*i+l*r*c-t*d*c-a*r*f+t*s*f)*S,e[8]=y*S,e[9]=(p*u*i-l*m*i-p*n*f+t*m*f+l*n*g-t*u*g)*S,e[10]=(a*m*i-p*o*i+p*n*c-t*m*c-a*n*g+t*o*g)*S,e[11]=(l*o*i-a*u*i-l*n*c+t*u*c+a*n*f-t*o*f)*S,e[12]=b*S,e[13]=(l*m*r-p*u*r+p*n*d-t*m*d-l*n*h+t*u*h)*S,e[14]=(p*o*r-a*m*r-p*n*s+t*m*s+a*n*h-t*o*h)*S,e[15]=(a*u*r-l*o*r+l*n*s-t*u*s-a*n*d+t*o*d)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,i=tn.set(r[0],r[1],r[2]).length(),a=tn.set(r[4],r[5],r[6]).length(),o=tn.set(r[8],r[9],r[10]).length();this.determinant()<0&&(i=-i),e.x=r[12],e.y=r[13],e.z=r[14],nn.copy(this);let s=1/i,c=1/a,l=1/o;return nn.elements[0]*=s,nn.elements[1]*=s,nn.elements[2]*=s,nn.elements[4]*=c,nn.elements[5]*=c,nn.elements[6]*=c,nn.elements[8]*=l,nn.elements[9]*=l,nn.elements[10]*=l,t.setFromRotationMatrix(nn),n.x=i,n.y=a,n.z=o,this}makePerspective(e,t,n,r,i,a,o=ze,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ze,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},tn=new z,nn=new en,rn=new z(0,0,0),an=new z(1,1,1),on=new z,sn=new z,cn=new z,ln=new en,un=new Ze,dn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-Ge(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(Ge(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-Ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(Ge(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-Ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn(`THREE.Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ln.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ln,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return un.setFromEuler(this),this.setFromQuaternion(un,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dn.DEFAULT_ORDER=`XYZ`;var fn=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&(1<<e|0))}},pn=0,mn=new z,hn=new Ze,gn=new en,_n=new z,vn=new z,yn=new z,bn=new Ze,xn=new z(1,0,0),Sn=new z(0,1,0),Cn=new z(0,0,1),wn={type:`added`},Tn={type:`removed`},En={type:`childadded`,child:null},Dn={type:`childremoved`,child:null},On=class e extends Be{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pn++}),this.uuid=We(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new z,n=new dn,r=new Ze,i=new z(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new en},normalMatrix:{value:new et}}),this.matrix=new en,this.matrixWorld=new en,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hn.setFromAxisAngle(e,t),this.quaternion.multiply(hn),this}rotateOnWorldAxis(e,t){return hn.setFromAxisAngle(e,t),this.quaternion.premultiply(hn),this}rotateX(e){return this.rotateOnAxis(xn,e)}rotateY(e){return this.rotateOnAxis(Sn,e)}rotateZ(e){return this.rotateOnAxis(Cn,e)}translateOnAxis(e,t){return mn.copy(e).applyQuaternion(this.quaternion),this.position.add(mn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xn,e)}translateY(e){return this.translateOnAxis(Sn,e)}translateZ(e){return this.translateOnAxis(Cn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_n.copy(e):_n.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),vn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gn.lookAt(vn,_n,this.up):gn.lookAt(_n,vn,this.up),this.quaternion.setFromRotationMatrix(gn),r&&(gn.extractRotation(r.matrixWorld),hn.setFromRotationMatrix(gn),this.quaternion.premultiply(hn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(console.error(`THREE.Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wn),En.child=e,this.dispatchEvent(En),En.child=null):console.error(`THREE.Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tn),Dn.child=e,this.dispatchEvent(Dn),Dn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gn.multiply(e.parent.matrixWorld)),e.applyMatrix4(gn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wn),En.child=e,this.dispatchEvent(En),En.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vn,e,yn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vn,bn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++)e[t].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material);if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};On.DEFAULT_UP=new z(0,1,0),On.DEFAULT_MATRIX_AUTO_UPDATE=!0,On.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var kn=new z,An=new z,jn=new z,Mn=new z,Nn=new z,Pn=new z,Fn=new z,In=new z,Ln=new z,Rn=new z,zn=new St,Bn=new St,Vn=new St,Hn=class e{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),kn.subVectors(e,t),r.cross(kn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){kn.subVectors(r,t),An.subVectors(n,t),jn.subVectors(e,t);let a=kn.dot(kn),o=kn.dot(An),s=kn.dot(jn),c=An.dot(An),l=An.dot(jn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Mn)!==null&&Mn.x>=0&&Mn.y>=0&&Mn.x+Mn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Mn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Mn.x),s.addScaledVector(a,Mn.y),s.addScaledVector(o,Mn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return zn.setScalar(0),Bn.setScalar(0),Vn.setScalar(0),zn.fromBufferAttribute(e,t),Bn.fromBufferAttribute(e,n),Vn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(zn,i.x),a.addScaledVector(Bn,i.y),a.addScaledVector(Vn,i.z),a}static isFrontFacing(e,t,n,r){return kn.subVectors(n,t),An.subVectors(e,t),kn.cross(An).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return kn.subVectors(this.c,this.b),An.subVectors(this.a,this.b),kn.cross(An).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Nn.subVectors(r,n),Pn.subVectors(i,n),In.subVectors(e,n);let s=Nn.dot(In),c=Pn.dot(In);if(s<=0&&c<=0)return t.copy(n);Ln.subVectors(e,r);let l=Nn.dot(Ln),u=Pn.dot(Ln);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(Nn,a);Rn.subVectors(e,i);let f=Nn.dot(Rn),p=Pn.dot(Rn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Pn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Fn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Fn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Nn,a).addScaledVector(Pn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Un={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},Gn={h:0,s:0,l:0};function Kn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var qn=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ne){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=dt.workingColorSpace){if(e=Ke(e,1),t=Ge(t,0,1),n=Ge(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Kn(i,r,e+1/3),this.g=Kn(i,r,e),this.b=Kn(i,r,e-1/3)}return dt.colorSpaceToWorking(this,r),this}setStyle(e,t=Ne){function n(t){t!==void 0&&parseFloat(t)<1&&console.warn(`THREE.Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:console.warn(`THREE.Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);console.warn(`THREE.Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ne){let n=Un[e.toLowerCase()];return n===void 0?console.warn(`THREE.Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ft(e.r),this.g=ft(e.g),this.b=ft(e.b),this}copyLinearToSRGB(e){return this.r=pt(e.r),this.g=pt(e.g),this.b=pt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ne){return dt.workingToColorSpace(Jn.copy(this),e),Math.round(Ge(Jn.r*255,0,255))*65536+Math.round(Ge(Jn.g*255,0,255))*256+Math.round(Ge(Jn.b*255,0,255))}getHexString(e=Ne){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(Jn.copy(this),t);let n=Jn.r,r=Jn.g,i=Jn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(Jn.copy(this),t),e.r=Jn.r,e.g=Jn.g,e.b=Jn.b,e}getStyle(e=Ne){dt.workingToColorSpace(Jn.copy(this),e);let t=Jn.r,n=Jn.g,r=Jn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Wn),this.setHSL(Wn.h+e,Wn.s+t,Wn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Wn),e.getHSL(Gn);let n=qe(Wn.h,Gn.h,t),r=qe(Wn.s,Gn.s,t),i=qe(Wn.l,Gn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jn=new qn;qn.NAMES=Un;var Yn=0,Xn=class extends Be{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yn++}),this.uuid=We(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qn(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Le,this.stencilZFail=Le,this.stencilZPass=Le,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Zn=class extends Xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new qn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Qn=new z,$n=new Xe,er=0,tr=class{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:er++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Re,this.updateRanges=[],this.gpuType=h,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)$n.fromBufferAttribute(this,t),$n.applyMatrix3(e),this.setXY(t,$n.x,$n.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qn.fromBufferAttribute(this,t),Qn.applyMatrix3(e),this.setXYZ(t,Qn.x,Qn.y,Qn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qn.fromBufferAttribute(this,t),Qn.applyMatrix4(e),this.setXYZ(t,Qn.x,Qn.y,Qn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qn.fromBufferAttribute(this,t),Qn.applyNormalMatrix(e),this.setXYZ(t,Qn.x,Qn.y,Qn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qn.fromBufferAttribute(this,t),Qn.transformDirection(e),this.setXYZ(t,Qn.x,Qn.y,Qn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Je(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ye(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Je(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ye(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Je(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ye(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Je(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ye(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Je(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ye(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ye(t,this.array),n=Ye(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Ye(t,this.array),n=Ye(n,this.array),r=Ye(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=Ye(t,this.array),n=Ye(n,this.array),r=Ye(r,this.array),i=Ye(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}},nr=class extends tr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},rr=class extends tr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ir=class extends tr{constructor(e,t,n){super(new Float32Array(e),t,n)}},ar=0,or=new en,sr=new On,cr=new z,lr=new Dt,ur=new Dt,dr=new z,fr=class e extends Be{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ar++}),this.uuid=We(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(nt(e)?rr:nr)(e,1):e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new et().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return or.makeRotationFromQuaternion(e),this.applyMatrix4(or),this}rotateX(e){return or.makeRotationX(e),this.applyMatrix4(or),this}rotateY(e){return or.makeRotationY(e),this.applyMatrix4(or),this}rotateZ(e){return or.makeRotationZ(e),this.applyMatrix4(or),this}translate(e,t,n){return or.makeTranslation(e,t,n),this.applyMatrix4(or),this}scale(e,t,n){return or.makeScale(e,t,n),this.applyMatrix4(or),this}lookAt(e){return sr.lookAt(e),sr.updateMatrix(),this.applyMatrix4(sr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cr).negate(),this.translate(cr.x,cr.y,cr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ir(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&console.warn(`THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error(`THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];lr.setFromBufferAttribute(n),this.morphTargetsRelative?(dr.addVectors(this.boundingBox.min,lr.min),this.boundingBox.expandByPoint(dr),dr.addVectors(this.boundingBox.max,lr.max),this.boundingBox.expandByPoint(dr)):(this.boundingBox.expandByPoint(lr.min),this.boundingBox.expandByPoint(lr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error(`THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error(`THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(lr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ur.setFromBufferAttribute(n),this.morphTargetsRelative?(dr.addVectors(lr.min,ur.min),lr.expandByPoint(dr),dr.addVectors(lr.max,ur.max),lr.expandByPoint(dr)):(lr.expandByPoint(ur.min),lr.expandByPoint(ur.max))}lr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)dr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(dr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)dr.fromBufferAttribute(a,t),o&&(cr.fromBufferAttribute(e,t),dr.add(cr)),r=Math.max(r,n.distanceToSquared(dr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error(`THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new tr(new Float32Array(4*n.count),4));let a=this.getAttribute(`tangent`),o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new z,s[e]=new z;let c=new z,l=new z,u=new z,d=new Xe,f=new Xe,p=new Xe,m=new z,h=new z;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new z,y=new z,b=new z,x=new z;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new tr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new z,i=new z,a=new z,o=new z,s=new z,c=new z,l=new z,u=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)dr.fromBufferAttribute(e,t),dr.normalize(),e.setXYZ(t,dr.x,dr.y,dr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new tr(a,r,i)}if(this.index===null)return console.warn(`THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},pr=new en,mr=new $t,hr=new Gt,gr=new z,_r=new z,vr=new z,yr=new z,br=new z,xr=new z,Sr=new z,Cr=new z,B=class extends On{constructor(e=new fr,t=new Zn){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){xr.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(br.fromBufferAttribute(s,e),a?xr.addScaledVector(br,r):xr.addScaledVector(br.sub(t),r))}t.add(xr)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hr.copy(n.boundingSphere),hr.applyMatrix4(i),mr.copy(e.ray).recast(e.near),!(hr.containsPoint(mr.origin)===!1&&(mr.intersectSphere(hr,gr)===null||mr.origin.distanceToSquared(gr)>(e.far-e.near)**2))&&(pr.copy(i).invert(),mr.copy(e.ray).applyMatrix4(pr),(n.boundingBox===null||mr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,mr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null)if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Tr(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Tr(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}else if(s!==void 0)if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Tr(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Tr(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}};function wr(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Cr.copy(s),Cr.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Cr);return l<n.near||l>n.far?null:{distance:l,point:Cr.clone(),object:e}}function Tr(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,_r),e.getVertexPosition(c,vr),e.getVertexPosition(l,yr);let u=wr(e,t,n,r,_r,vr,yr,Sr);if(u){let e=new z;Hn.getBarycoord(Sr,_r,vr,yr,e),i&&(u.uv=Hn.getInterpolatedAttribute(i,s,c,l,e,new Xe)),a&&(u.uv1=Hn.getInterpolatedAttribute(a,s,c,l,e,new Xe)),o&&(u.normal=Hn.getInterpolatedAttribute(o,s,c,l,e,new z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new z,materialIndex:0};Hn.getNormal(_r,vr,yr,t.normal),u.face=t,u.barycoord=e}return u}var Er=class e extends fr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ir(c,3)),this.setAttribute(`normal`,new ir(l,3)),this.setAttribute(`uv`,new ir(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new z;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Dr(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone():Array.isArray(i)?t[n][r]=i.slice():t[n][r]=i}}return t}function Or(e){let t={};for(let n=0;n<e.length;n++){let r=Dr(e[n]);for(let e in r)t[e]=r[e]}return t}function kr(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Ar(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:dt.workingColorSpace}var jr={clone:Dr,merge:Or},Mr=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nr=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pr=class extends Xn{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mr,this.fragmentShader=Nr,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Dr(e.uniforms),this.uniformsGroups=kr(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Fr=class extends On{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new en,this.projectionMatrix=new en,this.projectionMatrixInverse=new en,this.coordinateSystem=ze,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ir=new z,Lr=new Xe,Rr=new Xe,zr=class extends Fr{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ue*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(He*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ue*2*Math.atan(Math.tan(He*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ir.x,Ir.y).multiplyScalar(-e/Ir.z),Ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ir.x,Ir.y).multiplyScalar(-e/Ir.z)}getViewSize(e,t){return this.getViewBounds(e,Lr,Rr),t.subVectors(Rr,Lr)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(He*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Br=-90,Vr=1,Hr=class extends On{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new zr(Br,Vr,e,t);r.layers=this.layers,this.add(r);let i=new zr(Br,Vr,e,t);i.layers=this.layers,this.add(i);let a=new zr(Br,Vr,e,t);a.layers=this.layers,this.add(a);let o=new zr(Br,Vr,e,t);o.layers=this.layers,this.add(o);let s=new zr(Br,Vr,e,t);s.layers=this.layers,this.add(s);let c=new zr(Br,Vr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,i),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,s),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ur=class extends xt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wr=class extends wt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ur(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Er(5,5,5),i=new Pr({name:`CubemapFromEquirect`,uniforms:Dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new B(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new Hr(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},V=class extends On{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Gr={type:`move`},Kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new V,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new V,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new V,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gr)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new V;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},qr=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new qn(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Jr=class extends On{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Yr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Re,this.updateRanges=[],this.version=0,this.uuid=We()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=We()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=We()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Xr=new z,Zr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Xr.fromBufferAttribute(this,t),Xr.applyMatrix4(e),this.setXYZ(t,Xr.x,Xr.y,Xr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xr.fromBufferAttribute(this,t),Xr.applyNormalMatrix(e),this.setXYZ(t,Xr.x,Xr.y,Xr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xr.fromBufferAttribute(this,t),Xr.transformDirection(e),this.setXYZ(t,Xr.x,Xr.y,Xr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Je(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ye(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ye(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ye(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ye(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ye(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Je(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Je(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Je(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Je(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ye(t,this.array),n=Ye(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ye(t,this.array),n=Ye(n,this.array),r=Ye(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ye(t,this.array),n=Ye(n,this.array),r=Ye(r,this.array),i=Ye(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){console.log(`THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new tr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log(`THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Qr=class extends Xn{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new qn(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$r,ei=new z,ti=new z,ni=new z,ri=new Xe,ii=new Xe,ai=new en,oi=new z,si=new z,ci=new z,li=new Xe,ui=new Xe,di=new Xe,fi=class extends On{constructor(e=new Qr){if(super(),this.isSprite=!0,this.type=`Sprite`,$r===void 0){$r=new fr;let e=new Yr(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);$r.setIndex([0,1,2,0,2,3]),$r.setAttribute(`position`,new Zr(e,3,0,!1)),$r.setAttribute(`uv`,new Zr(e,2,3,!1))}this.geometry=$r,this.material=e,this.center=new Xe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error(`THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ti.setFromMatrixScale(this.matrixWorld),ai.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ni.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ti.multiplyScalar(-ni.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;pi(oi.set(-.5,-.5,0),ni,a,ti,r,i),pi(si.set(.5,-.5,0),ni,a,ti,r,i),pi(ci.set(.5,.5,0),ni,a,ti,r,i),li.set(0,0),ui.set(1,0),di.set(1,1);let o=e.ray.intersectTriangle(oi,si,ci,!1,ei);if(o===null&&(pi(si.set(-.5,.5,0),ni,a,ti,r,i),ui.set(0,1),o=e.ray.intersectTriangle(oi,ci,si,!1,ei),o===null))return;let s=e.ray.origin.distanceTo(ei);s<e.near||s>e.far||t.push({distance:s,point:ei.clone(),uv:Hn.getInterpolation(ei,oi,si,ci,li,ui,di,new Xe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function pi(e,t,n,r,i,a){ri.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?ii.copy(ri):(ii.x=a*ri.x-i*ri.y,ii.y=i*ri.x+a*ri.y),e.copy(t),e.x+=ii.x,e.y+=ii.y,e.applyMatrix4(ai)}var mi=class extends xt{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hi=class extends tr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},gi=new en,_i=new en,vi=[],yi=new Dt,bi=new en,xi=new B,Si=new Gt,Ci=class extends B{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,bi)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Dt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gi),yi.copy(e.boundingBox).applyMatrix4(gi),this.boundingBox.union(yi)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gi),Si.copy(e.boundingSphere).applyMatrix4(gi),this.boundingSphere.union(Si)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(xi.geometry=this.geometry,xi.material=this.material,xi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Si.copy(this.boundingSphere),Si.applyMatrix4(n),e.ray.intersectsSphere(Si)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,gi),_i.multiplyMatrices(n,gi),xi.matrixWorld=_i,xi.raycast(e,vi);for(let e=0,n=vi.length;e<n;e++){let n=vi[e];n.instanceId=i,n.object=this,t.push(n)}vi.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new hi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new mi(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;i[s]=o,i.set(n,s+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:`dispose`}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},wi=new z,Ti=new z,Ei=new et,Di=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=wi.subVectors(n,t).cross(Ti.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(wi),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let i=-(e.start.dot(this.normal)+this.constant)/r;return i<0||i>1?null:t.copy(e.start).addScaledVector(n,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ei.getNormalMatrix(e),r=this.coplanarPoint(wi).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Oi=new Gt,ki=new Xe(.5,.5),Ai=new z,ji=class{constructor(e=new Di,t=new Di,n=new Di,r=new Di,i=new Di,a=new Di){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ze,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Oi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Oi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(e){return Oi.center.set(0,0,0),Oi.radius=.7071067811865476+ki.distanceTo(e.center),Oi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ai.x=r.normal.x>0?e.max.x:e.min.x,Ai.y=r.normal.y>0?e.max.y:e.min.y,Ai.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ai)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Mi=class extends Xn{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new qn(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ni=new en,Pi=new $t,Fi=new Gt,Ii=new z,Li=class extends On{constructor(e=new fr,t=new Mi){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fi.copy(n.boundingSphere),Fi.applyMatrix4(r),Fi.radius+=i,e.ray.intersectsSphere(Fi)===!1)return;Ni.copy(r).invert(),Pi.copy(e.ray).applyMatrix4(Ni);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Ii.fromBufferAttribute(l,n),Ri(Ii,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Ii.fromBufferAttribute(l,a),Ri(Ii,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Ri(e,t,n,r,i,a,o){let s=Pi.distanceSqToPoint(e);if(s<n){let n=new z;Pi.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var zi=class extends xt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Bi=class extends xt{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _t(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Vi=class extends xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Hi=class e extends fr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ir(p,3)),this.setAttribute(`normal`,new ir(m,3)),this.setAttribute(`uv`,new ir(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Ui=class extends Xn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new qn(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Wi=class extends Xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=je,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Gi=class extends Xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ki(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function qi(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var Ji=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},Yi=class extends Ji{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oe,endingEnd:Oe}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ke:i=e,o=2*t-n;break;case Ae:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ke:a=e,s=2*n-t;break;case Ae:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Xi=class extends Ji{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Zi=class extends Ji{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Qi=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Ki(t,this.TimeBufferType),this.values=Ki(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ki(e.times,Array),values:Ki(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Zi(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xi(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yi(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Te:t=this.InterpolantFactoryMethodDiscrete;break;case Ee:t=this.InterpolantFactoryMethodLinear;break;case De:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t);return console.warn(`THREE.KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Te;case this.InterpolantFactoryMethodLinear:return Ee;case this.InterpolantFactoryMethodSmooth:return De}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error(`THREE.KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(console.error(`THREE.KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){console.error(`THREE.KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){console.error(`THREE.KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&qi(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){console.error(`THREE.KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===De,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0]))if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Qi.prototype.ValueTypeName=``,Qi.prototype.TimeBufferType=Float32Array,Qi.prototype.ValueBufferType=Float32Array,Qi.prototype.DefaultInterpolation=Ee;var $i=class extends Qi{constructor(e,t,n){super(e,t,n)}};$i.prototype.ValueTypeName=`bool`,$i.prototype.ValueBufferType=Array,$i.prototype.DefaultInterpolation=Te,$i.prototype.InterpolantFactoryMethodLinear=void 0,$i.prototype.InterpolantFactoryMethodSmooth=void 0;var ea=class extends Qi{constructor(e,t,n,r){super(e,t,n,r)}};ea.prototype.ValueTypeName=`color`;var ta=class extends Qi{constructor(e,t,n,r){super(e,t,n,r)}};ta.prototype.ValueTypeName=`number`;var na=class extends Ji{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Ze.slerpFlat(i,0,a,c-o,a,c,s);return i}},ra=class extends Qi{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new na(this.times,this.values,this.getValueSize(),e)}};ra.prototype.ValueTypeName=`quaternion`,ra.prototype.InterpolantFactoryMethodSmooth=void 0;var ia=class extends Qi{constructor(e,t,n){super(e,t,n)}};ia.prototype.ValueTypeName=`string`,ia.prototype.ValueBufferType=Array,ia.prototype.DefaultInterpolation=Te,ia.prototype.InterpolantFactoryMethodLinear=void 0,ia.prototype.InterpolantFactoryMethodSmooth=void 0;var aa=class extends Qi{constructor(e,t,n,r){super(e,t,n,r)}};aa.prototype.ValueTypeName=`vector`;var oa=class extends On{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new qn(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},sa=new en,ca=new z,la=new z,ua=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xe(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new en,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ji,this._frameExtents=new Xe(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ca.setFromMatrixPosition(e.matrixWorld),t.position.copy(ca),la.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(la),t.updateMatrixWorld(),sa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sa,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(sa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},da=class extends ua{constructor(){super(new zr(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ue*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},fa=class extends oa{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.target=new On,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new da}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},pa=new en,ma=new z,ha=new z,ga=class extends ua{constructor(){super(new zr(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Xe(4,2),this._viewportCount=6,this._viewports=[new St(2,1,1,1),new St(0,1,1,1),new St(3,1,1,1),new St(1,1,1,1),new St(3,0,1,1),new St(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,i=e.distance||n.far;i!==n.far&&(n.far=i,n.updateProjectionMatrix()),ma.setFromMatrixPosition(e.matrixWorld),n.position.copy(ma),ha.copy(n.position),ha.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ha),n.updateMatrixWorld(),r.makeTranslation(-ma.x,-ma.y,-ma.z),pa.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pa,n.coordinateSystem,n.reversedDepth)}},_a=class extends oa{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new ga}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},va=class extends Fr{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ya=class extends ua{constructor(){super(new va(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ba=class extends oa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.target=new On,this.shadow=new ya}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},xa=class extends oa{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},Sa=class extends zr{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Ca=`\\[\\]\\.:\\/`,wa=RegExp(`[\\[\\]\\.:\\/]`,`g`),Ta=`[^\\[\\]\\.:\\/]`,Ea=`[^`+Ca.replace(`\\.`,``)+`]`,Da=`((?:WC+[\\/:])*)`.replace(`WC`,Ta),Oa=`(WCOD+)?`.replace(`WCOD`,Ea),ka=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Ta),Aa=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Ta),ja=RegExp(`^`+Da+Oa+ka+Aa+`$`),Ma=[`material`,`materials`,`bones`,`map`],Na=class{constructor(e,t,n){let r=n||Pa.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Pa=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(wa,``)}static parseTrackName(e){let t=ja.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Ma.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn(`THREE.PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){console.error(`THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){console.error(`THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){console.error(`THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error(`THREE.PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){console.error(`THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;console.error(`THREE.PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pa.Composite=Na,Pa.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Pa.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Pa.prototype.GetterByBindingType=[Pa.prototype._getValue_direct,Pa.prototype._getValue_array,Pa.prototype._getValue_arrayElement,Pa.prototype._getValue_toArray],Pa.prototype.SetterByBindingTypeAndVersioning=[[Pa.prototype._setValue_direct,Pa.prototype._setValue_direct_setNeedsUpdate,Pa.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pa.prototype._setValue_array,Pa.prototype._setValue_array_setNeedsUpdate,Pa.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pa.prototype._setValue_arrayElement,Pa.prototype._setValue_arrayElement_setNeedsUpdate,Pa.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pa.prototype._setValue_fromArray,Pa.prototype._setValue_fromArray_setNeedsUpdate,Pa.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function Fa(e,t,n,r){let i=Ia(r);switch(n){case S:return e*t;case D:return e*t/i.components*i.byteLength;case O:return e*t/i.components*i.byteLength;case k:return e*t*2/i.components*i.byteLength;case ee:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:return e*t*4/i.components*i.byteLength;case te:return e*t*4/i.components*i.byteLength;case ne:case A:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case re:case j:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ie:case N:return Math.max(e,16)*Math.max(t,8)/4;case M:case ae:return Math.max(e,8)*Math.max(t,8)/2;case oe:case se:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ue:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case P:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case de:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case F:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case fe:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case pe:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case me:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case I:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case _e:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case L:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ve:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case R:case ye:case be:return Math.ceil(e/4)*Math.ceil(t/4)*16;case xe:case Se:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ce:case we:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Ia(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`180`}})),typeof window<`u`&&(window.__THREE__?console.warn(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`180`);function La(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Ra(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var za={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},H={common:{diffuse:{value:new qn(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qn(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qn(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new qn(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Ba={basic:{uniforms:Or([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.fog]),vertexShader:za.meshbasic_vert,fragmentShader:za.meshbasic_frag},lambert:{uniforms:Or([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new qn(0)}}]),vertexShader:za.meshlambert_vert,fragmentShader:za.meshlambert_frag},phong:{uniforms:Or([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new qn(0)},specular:{value:new qn(1118481)},shininess:{value:30}}]),vertexShader:za.meshphong_vert,fragmentShader:za.meshphong_frag},standard:{uniforms:Or([H.common,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.roughnessmap,H.metalnessmap,H.fog,H.lights,{emissive:{value:new qn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:za.meshphysical_vert,fragmentShader:za.meshphysical_frag},toon:{uniforms:Or([H.common,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.gradientmap,H.fog,H.lights,{emissive:{value:new qn(0)}}]),vertexShader:za.meshtoon_vert,fragmentShader:za.meshtoon_frag},matcap:{uniforms:Or([H.common,H.bumpmap,H.normalmap,H.displacementmap,H.fog,{matcap:{value:null}}]),vertexShader:za.meshmatcap_vert,fragmentShader:za.meshmatcap_frag},points:{uniforms:Or([H.points,H.fog]),vertexShader:za.points_vert,fragmentShader:za.points_frag},dashed:{uniforms:Or([H.common,H.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:za.linedashed_vert,fragmentShader:za.linedashed_frag},depth:{uniforms:Or([H.common,H.displacementmap]),vertexShader:za.depth_vert,fragmentShader:za.depth_frag},normal:{uniforms:Or([H.common,H.bumpmap,H.normalmap,H.displacementmap,{opacity:{value:1}}]),vertexShader:za.meshnormal_vert,fragmentShader:za.meshnormal_frag},sprite:{uniforms:Or([H.sprite,H.fog]),vertexShader:za.sprite_vert,fragmentShader:za.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:za.background_vert,fragmentShader:za.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:za.backgroundCube_vert,fragmentShader:za.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:za.cube_vert,fragmentShader:za.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:za.equirect_vert,fragmentShader:za.equirect_frag},distanceRGBA:{uniforms:Or([H.common,H.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:za.distanceRGBA_vert,fragmentShader:za.distanceRGBA_frag},shadow:{uniforms:Or([H.lights,H.fog,{color:{value:new qn(0)},opacity:{value:1}}]),vertexShader:za.shadow_vert,fragmentShader:za.shadow_frag}};Ba.physical={uniforms:Or([Ba.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new qn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new qn(0)},specularColor:{value:new qn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:za.meshphysical_vert,fragmentShader:za.meshphysical_frag};var Va={r:0,b:0,g:0},Ha=new dn,Ua=new en;function Wa(e,t,n,r,i,a,o){let s=new qn(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let r=e.isScene===!0?e.background:null;return r&&r.isTexture&&(r=(e.backgroundBlurriness>0?n:t).get(r)),r}function h(t){let n=!1,i=m(t);i===null?_(s,c):i&&i.isColor&&(_(i,1),n=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(t,n){let r=m(n);r&&(r.isCubeTexture||r.mapping===306)?(u===void 0&&(u=new B(new Er(1,1,1),new Pr({name:`BackgroundCubeMaterial`,uniforms:Dr(Ba.backgroundCube.uniforms),vertexShader:Ba.backgroundCube.vertexShader,fragmentShader:Ba.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Ha.copy(n.backgroundRotation),Ha.x*=-1,Ha.y*=-1,Ha.z*=-1,r.isCubeTexture&&r.isRenderTargetTexture===!1&&(Ha.y*=-1,Ha.z*=-1),u.material.uniforms.envMap.value=r,u.material.uniforms.flipEnvMap.value=r.isCubeTexture&&r.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Ua.makeRotationFromEuler(Ha)),u.material.toneMapped=dt.getTransfer(r.colorSpace)!==Ie,(d!==r||f!==r.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):r&&r.isTexture&&(l===void 0&&(l=new B(new Hi(2,2),new Pr({name:`BackgroundMaterial`,uniforms:Dr(Ba.background.uniforms),vertexShader:Ba.background.vertexShader,fragmentShader:Ba.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=r,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=dt.getTransfer(r.colorSpace)!==Ie,r.matrixAutoUpdate===!0&&r.updateMatrix(),l.material.uniforms.uvTransform.value.copy(r.matrix),(d!==r||f!==r.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))}function _(t,n){t.getRGB(Va,Ar(e)),r.buffers.color.setClear(Va.r,Va.g,Va.b,n,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,_(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,_(s,c)},render:h,addToRenderList:g,dispose:v}}function Ga(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n){let i=n.wireframe===!0,a=r[e.id];a===void 0&&(a={},r[e.id]=a);let o=a[t.id];o===void 0&&(o={},a[t.id]=o);let s=o[i];return s===void 0&&(s=f(c()),o[i]=s),s}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){w();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n)u(n[e].object),delete n[e];delete t[e]}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n)u(n[e].object),delete n[e];delete t[e]}delete r[e.id]}function C(e){for(let t in r){let n=r[t];if(n[e.id]===void 0)continue;let i=n[e.id];for(let e in i)u(i[e].object),delete i[e];delete n[e.id]}}function w(){T(),o=!0,a!==i&&(a=i,l(a.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:w,resetDefaultState:T,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Ka(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}function c(e,i,a,s){if(a===0)return;let c=t.get(`WEBGL_multi_draw`);if(c===null)for(let t=0;t<e.length;t++)o(e[t],i[t],s[t]);else{c.multiDrawArraysInstancedWEBGL(r,e,0,i,0,s,0,a);let t=0;for(let e=0;e<a;e++)t+=i[e]*s[e];n.update(t,r,1)}}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s,this.renderMultiDrawInstances=c}function qa(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(console.warn(`THREE.WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=m>0,S=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,vertexTextures:x,maxSamples:S}}function Ja(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Di,s=new et,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}function Ya(e){let t=new WeakMap;function n(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function r(r){if(r&&r.isTexture){let a=r.mapping;if(a===303||a===304)if(t.has(r)){let e=t.get(r).texture;return n(e,r.mapping)}else{let a=r.image;if(a&&a.height>0){let o=new Wr(a.height);return o.fromEquirectangularTexture(e,r),t.set(r,o),r.addEventListener(`dispose`,i),n(o.texture,r.mapping)}return null}}return r}function i(e){let n=e.target;n.removeEventListener(`dispose`,i);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function a(){t=new WeakMap}return{get:r,dispose:a}}var Xa=4,Za=[.125,.215,.35,.446,.526,.582],Qa=20,$a=new va,eo=new qn,to=null,no=0,ro=0,io=!1,ao=(1+Math.sqrt(5))/2,oo=1/ao,so=[new z(-ao,oo,0),new z(ao,oo,0),new z(-oo,0,ao),new z(oo,0,ao),new z(0,ao,-oo),new z(0,ao,oo),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],co=new z,lo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=co}=i;to=this._renderer.getRenderTarget(),no=this._renderer.getActiveCubeFace(),ro=this._renderer.getActiveMipmapLevel(),io=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=go(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ho(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(to,no,ro),this._renderer.xr.enabled=io,e.scissorTest=!1,po(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),to=this._renderer.getRenderTarget(),no=this._renderer.getActiveCubeFace(),ro=this._renderer.getActiveMipmapLevel(),io=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:o,minFilter:o,generateMipmaps:!1,type:g,format:w,colorSpace:Pe,depthBuffer:!1},r=fo(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fo(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=uo(r)),this._blurMaterial=mo(r,e,t)}return r}_compileMaterial(e){let t=new B(this._lodPlanes[0],e);this._renderer.compile(t,$a)}_sceneToCubeUV(e,t,n,r,i){let a=new zr(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(eo),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null));let d=new Zn({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1}),f=new B(new Er,d),p=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,p=!0):(d.color.copy(eo),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;po(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(f,a),c.render(e,a)}f.geometry.dispose(),f.material.dispose(),c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=go()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ho());let i=r?this._cubemapMaterial:this._equirectMaterial,a=new B(this._lodPlanes[0],i),o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;po(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,$a)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let t=1;t<r;t++){let n=Math.sqrt(this._sigmas[t]*this._sigmas[t]-this._sigmas[t-1]*this._sigmas[t-1]),i=so[(r-t-1)%so.length];this._blur(e,t-1,t,n,i)}t.autoClear=n}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&console.error(`blur direction must be either latitudinal or longitudinal!`);let l=new B(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):Qa;m>Qa&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Qa}`);let h=[],g=0;for(let e=0;e<Qa;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];po(t,3*v*(r>_-Xa?r-_+Xa:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,$a)}};function uo(e){let t=[],n=[],r=[],i=e,a=e-Xa+1+Za.length;for(let o=0;o<a;o++){let a=2**i;n.push(a);let s=1/a;o>e-Xa?s=Za[o-e+Xa-1]:o===0&&(s=0),r.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new fr;h.setAttribute(`position`,new tr(f,3)),h.setAttribute(`uv`,new tr(p,2)),h.setAttribute(`faceIndex`,new tr(m,1)),t.push(h),i>Xa&&i--}return{lodPlanes:t,sizeLods:n,sigmas:r}}function fo(e,t,n){let r=new wt(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function po(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function mo(e,t,n){let r=new Float32Array(Qa),i=new z(0,1,0);return new Pr({name:`SphericalGaussianBlur`,defines:{n:Qa,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:_o(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function ho(){return new Pr({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:_o(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function go(){return new Pr({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_o(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function _o(){return`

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
	`}function vo(e){let t=new WeakMap,n=null;function r(r){if(r&&r.isTexture){let o=r.mapping,s=o===303||o===304,c=o===301||o===302;if(s||c){let o=t.get(r),l=o===void 0?0:o.texture.pmremVersion;if(r.isRenderTargetTexture&&r.pmremVersion!==l)return n===null&&(n=new lo(e)),o=s?n.fromEquirectangular(r,o):n.fromCubemap(r,o),o.texture.pmremVersion=r.pmremVersion,t.set(r,o),o.texture;if(o!==void 0)return o.texture;{let l=r.image;return s&&l&&l.height>0||c&&l&&i(l)?(n===null&&(n=new lo(e)),o=s?n.fromEquirectangular(r):n.fromCubemap(r),o.texture.pmremVersion=r.pmremVersion,t.set(r,o),r.addEventListener(`dispose`,a),o.texture):null}}}return r}function i(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:o}}function yo(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r;switch(n){case`WEBGL_depth_texture`:r=e.getExtension(`WEBGL_depth_texture`)||e.getExtension(`MOZ_WEBGL_depth_texture`)||e.getExtension(`WEBKIT_WEBGL_depth_texture`);break;case`EXT_texture_filter_anisotropic`:r=e.getExtension(`EXT_texture_filter_anisotropic`)||e.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||e.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`);break;case`WEBGL_compressed_texture_s3tc`:r=e.getExtension(`WEBGL_compressed_texture_s3tc`)||e.getExtension(`MOZ_WEBGL_compressed_texture_s3tc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_s3tc`);break;case`WEBGL_compressed_texture_pvrtc`:r=e.getExtension(`WEBGL_compressed_texture_pvrtc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_pvrtc`);break;default:r=e.getExtension(n)}return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ot(`THREE.WebGLRenderer: `+e+` extension not supported.`),t}}}function bo(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0?t:(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++,t)}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else if(i!==void 0){let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}else return;let s=new(nt(n)?rr:nr)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function xo(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}function d(e,i,s,c){if(s===0)return;let u=t.get(`WEBGL_multi_draw`);if(u===null)for(let t=0;t<e.length;t++)l(e[t]/o,i[t],c[t]);else{u.multiDrawElementsInstancedWEBGL(r,i,0,a,e,0,c,0,s);let t=0;for(let e=0;e<s;e++)t+=i[e]*c[e];n.update(t,r,1)}}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function So(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:console.error(`THREE.WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Co(e,t,n){let r=new WeakMap,i=new St;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new Tt(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new Xe(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function wo(e,t,n,r){let i=new WeakMap;function a(a){let o=r.render.frame,c=a.geometry,l=t.get(a,c);if(i.get(l)!==o&&(t.update(l),i.set(l,o)),a.isInstancedMesh&&(a.hasEventListener(`dispose`,s)===!1&&a.addEventListener(`dispose`,s),i.get(a)!==o&&(n.update(a.instanceMatrix,e.ARRAY_BUFFER),a.instanceColor!==null&&n.update(a.instanceColor,e.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let e=a.skeleton;i.get(e)!==o&&(e.update(),i.set(e,o))}return l}function o(){i=new WeakMap}function s(e){let t=e.target;t.removeEventListener(`dispose`,s),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:a,dispose:o}}var To=new xt,Eo=new Bi(1,1),Do=new Tt,Oo=new Et,ko=new Ur,Ao=[],jo=[],Mo=new Float32Array(16),No=new Float32Array(9),Po=new Float32Array(4);function Fo(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Ao[i];if(a===void 0&&(a=new Float32Array(i),Ao[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Io(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Lo(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Ro(e,t){let n=jo[t];n===void 0&&(n=new Int32Array(t),jo[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function zo(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Bo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Io(n,t))return;e.uniform2fv(this.addr,t),Lo(n,t)}}function Vo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Io(n,t))return;e.uniform3fv(this.addr,t),Lo(n,t)}}function Ho(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Io(n,t))return;e.uniform4fv(this.addr,t),Lo(n,t)}}function Uo(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Io(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Lo(n,t)}else{if(Io(n,r))return;Po.set(r),e.uniformMatrix2fv(this.addr,!1,Po),Lo(n,r)}}function Wo(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Io(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Lo(n,t)}else{if(Io(n,r))return;No.set(r),e.uniformMatrix3fv(this.addr,!1,No),Lo(n,r)}}function Go(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Io(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Lo(n,t)}else{if(Io(n,r))return;Mo.set(r),e.uniformMatrix4fv(this.addr,!1,Mo),Lo(n,r)}}function Ko(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function qo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Io(n,t))return;e.uniform2iv(this.addr,t),Lo(n,t)}}function Jo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Io(n,t))return;e.uniform3iv(this.addr,t),Lo(n,t)}}function Yo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Io(n,t))return;e.uniform4iv(this.addr,t),Lo(n,t)}}function Xo(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Zo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Io(n,t))return;e.uniform2uiv(this.addr,t),Lo(n,t)}}function Qo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Io(n,t))return;e.uniform3uiv(this.addr,t),Lo(n,t)}}function $o(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Io(n,t))return;e.uniform4uiv(this.addr,t),Lo(n,t)}}function es(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(Eo.compareFunction=515,a=Eo):a=To,n.setTexture2D(t||a,i)}function ts(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Oo,i)}function ns(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||ko,i)}function rs(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Do,i)}function is(e){switch(e){case 5126:return zo;case 35664:return Bo;case 35665:return Vo;case 35666:return Ho;case 35674:return Uo;case 35675:return Wo;case 35676:return Go;case 5124:case 35670:return Ko;case 35667:case 35671:return qo;case 35668:case 35672:return Jo;case 35669:case 35673:return Yo;case 5125:return Xo;case 36294:return Zo;case 36295:return Qo;case 36296:return $o;case 35678:case 36198:case 36298:case 36306:case 35682:return es;case 35679:case 36299:case 36307:return ts;case 35680:case 36300:case 36308:case 36293:return ns;case 36289:case 36303:case 36311:case 36292:return rs}}function as(e,t){e.uniform1fv(this.addr,t)}function os(e,t){let n=Fo(t,this.size,2);e.uniform2fv(this.addr,n)}function ss(e,t){let n=Fo(t,this.size,3);e.uniform3fv(this.addr,n)}function cs(e,t){let n=Fo(t,this.size,4);e.uniform4fv(this.addr,n)}function ls(e,t){let n=Fo(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function us(e,t){let n=Fo(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ds(e,t){let n=Fo(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function fs(e,t){e.uniform1iv(this.addr,t)}function ps(e,t){e.uniform2iv(this.addr,t)}function ms(e,t){e.uniform3iv(this.addr,t)}function hs(e,t){e.uniform4iv(this.addr,t)}function gs(e,t){e.uniform1uiv(this.addr,t)}function _s(e,t){e.uniform2uiv(this.addr,t)}function vs(e,t){e.uniform3uiv(this.addr,t)}function ys(e,t){e.uniform4uiv(this.addr,t)}function bs(e,t,n){let r=this.cache,i=t.length,a=Ro(n,i);Io(r,a)||(e.uniform1iv(this.addr,a),Lo(r,a));for(let e=0;e!==i;++e)n.setTexture2D(t[e]||To,a[e])}function xs(e,t,n){let r=this.cache,i=t.length,a=Ro(n,i);Io(r,a)||(e.uniform1iv(this.addr,a),Lo(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Oo,a[e])}function Ss(e,t,n){let r=this.cache,i=t.length,a=Ro(n,i);Io(r,a)||(e.uniform1iv(this.addr,a),Lo(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||ko,a[e])}function Cs(e,t,n){let r=this.cache,i=t.length,a=Ro(n,i);Io(r,a)||(e.uniform1iv(this.addr,a),Lo(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Do,a[e])}function ws(e){switch(e){case 5126:return as;case 35664:return os;case 35665:return ss;case 35666:return cs;case 35674:return ls;case 35675:return us;case 35676:return ds;case 5124:case 35670:return fs;case 35667:case 35671:return ps;case 35668:case 35672:return ms;case 35669:case 35673:return hs;case 5125:return gs;case 36294:return _s;case 36295:return vs;case 36296:return ys;case 35678:case 36198:case 36298:case 36306:case 35682:return bs;case 35679:case 36299:case 36307:return xs;case 35680:case 36300:case 36308:case 36293:return Ss;case 36289:case 36303:case 36311:case 36292:return Cs}}var Ts=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=is(t.type)}},Es=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ws(t.type)}},Ds=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Os=/(\w+)(\])?(\[|\.)?/g;function ks(e,t){e.seq.push(t),e.map[t.id]=t}function As(e,t,n){let r=e.name,i=r.length;for(Os.lastIndex=0;;){let a=Os.exec(r),o=Os.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){ks(n,l===void 0?new Ts(s,e,t):new Es(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Ds(s),ks(n,e)),n=e}}}var js=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);As(n,e.getUniformLocation(t,n.name),this)}}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Ms(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Ns=37297,Ps=0;function Fs(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Is=new et;function Ls(e){dt._getMatrix(Is,dt.workingColorSpace,e);let t=`mat3( ${Is.elements.map(e=>e.toFixed(4))} )`;switch(dt.getTransfer(e)){case Fe:return[t,`LinearTransferOETF`];case Ie:return[t,`sRGBTransferOETF`];default:return console.warn(`THREE.WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Rs(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Fs(e.getShaderSource(t),r)}return i}function zs(e,t){let n=Ls(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}function Bs(e,t){let n;switch(t){case 1:n=`Linear`;break;case 2:n=`Reinhard`;break;case 3:n=`Cineon`;break;case 4:n=`ACESFilmic`;break;case 6:n=`AgX`;break;case 7:n=`Neutral`;break;case 5:n=`Custom`;break;default:console.warn(`THREE.WebGLProgram: Unsupported toneMapping:`,t),n=`Linear`}return`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Vs=new z;function Hs(){return dt.getLuminanceCoefficients(Vs),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Vs.x.toFixed(4)}, ${Vs.y.toFixed(4)}, ${Vs.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Us(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Ks).join(`
`)}function Ws(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Gs(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Ks(e){return e!==``}function qs(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Js(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ys=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xs(e){return e.replace(Ys,Qs)}var Zs=new Map;function Qs(e,t){let n=za[t];if(n===void 0){let e=Zs.get(t);if(e!==void 0)n=za[e],console.warn(`THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return Xs(n)}var $s=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ec(e){return e.replace($s,tc)}function tc(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function nc(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}function rc(e){let t=`SHADOWMAP_TYPE_BASIC`;return e.shadowMapType===1?t=`SHADOWMAP_TYPE_PCF`:e.shadowMapType===2?t=`SHADOWMAP_TYPE_PCF_SOFT`:e.shadowMapType===3&&(t=`SHADOWMAP_TYPE_VSM`),t}function ic(e){let t=`ENVMAP_TYPE_CUBE`;if(e.envMap)switch(e.envMapMode){case 301:case 302:t=`ENVMAP_TYPE_CUBE`;break;case 306:t=`ENVMAP_TYPE_CUBE_UV`}return t}function ac(e){let t=`ENVMAP_MODE_REFLECTION`;if(e.envMap)switch(e.envMapMode){case 302:t=`ENVMAP_MODE_REFRACTION`}return t}function oc(e){let t=`ENVMAP_BLENDING_NONE`;if(e.envMap)switch(e.combine){case 0:t=`ENVMAP_BLENDING_MULTIPLY`;break;case 1:t=`ENVMAP_BLENDING_MIX`;break;case 2:t=`ENVMAP_BLENDING_ADD`}return t}function sc(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function cc(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=rc(n),l=ic(n),u=ac(n),d=oc(n),f=sc(n),p=Us(n),m=Ws(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Ks).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Ks).join(`
`),_.length>0&&(_+=`
`)):(g=[nc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Ks).join(`
`),_=[nc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor||n.batchingColor?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:za.tonemapping_pars_fragment,n.toneMapping===0?``:Bs(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,za.colorspace_pars_fragment,zs(`linearToOutputTexel`,n.outputColorSpace),Hs(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Ks).join(`
`)),o=Xs(o),o=qs(o,n),o=Js(o,n),s=Xs(s),s=qs(s,n),s=Js(s,n),o=ec(o),s=ec(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=Ms(i,i.VERTEX_SHADER,y),S=Ms(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.morphTargets===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1)if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=Rs(i,x,`vertex`),n=Rs(i,S,`fragment`);console.error(`THREE.WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}else o===``?(s===``||c===``)&&(u=!1):console.warn(`THREE.WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new js(i,h),T=Gs(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,Ns)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Ps++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var lc=0,uc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new dc(e),t.set(e,n)),n}},dc=class{constructor(e){this.id=lc++,this.code=e,this.usedTimes=0}};function fc(e,t,n,r,i,a,o){let s=new fn,c=new uc,l=new Set,u=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distanceRGBA`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return l.add(e),e===0?`uv`:`uv${e}`}function g(a,s,u,g,_){let v=g.fog,y=_.geometry,b=a.isMeshStandardMaterial?g.environment:null,x=(a.isMeshStandardMaterial?n:t).get(a.envMap||b),S=x&&x.mapping===306?x.image.height:null,C=m[a.type];a.precision!==null&&(p=i.getMaxPrecision(a.precision),p!==a.precision&&console.warn(`THREE.WebGLProgram.getParameters:`,a.precision,`not supported, using`,p,`instead.`));let w=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,T=w===void 0?0:w.length,E=0;y.morphAttributes.position!==void 0&&(E=1),y.morphAttributes.normal!==void 0&&(E=2),y.morphAttributes.color!==void 0&&(E=3);let D,O,k,ee;if(C){let e=Ba[C];D=e.vertexShader,O=e.fragmentShader}else D=a.vertexShader,O=a.fragmentShader,c.update(a),k=c.getVertexShaderID(a),ee=c.getFragmentShaderID(a);let te=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),A=_.isInstancedMesh===!0,re=_.isBatchedMesh===!0,j=!!a.map,M=!!a.matcap,ie=!!x,ae=!!a.aoMap,N=!!a.lightMap,oe=!!a.bumpMap,se=!!a.normalMap,ce=!!a.displacementMap,le=!!a.emissiveMap,ue=!!a.metalnessMap,P=!!a.roughnessMap,de=a.anisotropy>0,F=a.clearcoat>0,fe=a.dispersion>0,pe=a.iridescence>0,me=a.sheen>0,I=a.transmission>0,he=de&&!!a.anisotropyMap,ge=F&&!!a.clearcoatMap,_e=F&&!!a.clearcoatNormalMap,L=F&&!!a.clearcoatRoughnessMap,ve=pe&&!!a.iridescenceMap,R=pe&&!!a.iridescenceThicknessMap,ye=me&&!!a.sheenColorMap,be=me&&!!a.sheenRoughnessMap,xe=!!a.specularMap,Se=!!a.specularColorMap,Ce=!!a.specularIntensityMap,we=I&&!!a.transmissionMap,Te=I&&!!a.thicknessMap,Ee=!!a.gradientMap,De=!!a.alphaMap,Oe=a.alphaTest>0,ke=!!a.alphaHash,Ae=!!a.extensions,je=0;a.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(je=e.toneMapping);let Me={shaderID:C,shaderType:a.type,shaderName:a.name,vertexShader:D,fragmentShader:O,defines:a.defines,customVertexShaderID:k,customFragmentShaderID:ee,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:p,batching:re,batchingColor:re&&_._colorsTexture!==null,instancing:A,instancingColor:A&&_.instanceColor!==null,instancingMorph:A&&_.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Pe,alphaToCoverage:!!a.alphaToCoverage,map:j,matcap:M,envMap:ie,envMapMode:ie&&x.mapping,envMapCubeUVHeight:S,aoMap:ae,lightMap:N,bumpMap:oe,normalMap:se,displacementMap:f&&ce,emissiveMap:le,normalMapObjectSpace:se&&a.normalMapType===1,normalMapTangentSpace:se&&a.normalMapType===0,metalnessMap:ue,roughnessMap:P,anisotropy:de,anisotropyMap:he,clearcoat:F,clearcoatMap:ge,clearcoatNormalMap:_e,clearcoatRoughnessMap:L,dispersion:fe,iridescence:pe,iridescenceMap:ve,iridescenceThicknessMap:R,sheen:me,sheenColorMap:ye,sheenRoughnessMap:be,specularMap:xe,specularColorMap:Se,specularIntensityMap:Ce,transmission:I,transmissionMap:we,thicknessMap:Te,gradientMap:Ee,opaque:a.transparent===!1&&a.blending===1&&a.alphaToCoverage===!1,alphaMap:De,alphaTest:Oe,alphaHash:ke,combine:a.combine,mapUv:j&&h(a.map.channel),aoMapUv:ae&&h(a.aoMap.channel),lightMapUv:N&&h(a.lightMap.channel),bumpMapUv:oe&&h(a.bumpMap.channel),normalMapUv:se&&h(a.normalMap.channel),displacementMapUv:ce&&h(a.displacementMap.channel),emissiveMapUv:le&&h(a.emissiveMap.channel),metalnessMapUv:ue&&h(a.metalnessMap.channel),roughnessMapUv:P&&h(a.roughnessMap.channel),anisotropyMapUv:he&&h(a.anisotropyMap.channel),clearcoatMapUv:ge&&h(a.clearcoatMap.channel),clearcoatNormalMapUv:_e&&h(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:L&&h(a.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&h(a.iridescenceMap.channel),iridescenceThicknessMapUv:R&&h(a.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&h(a.sheenColorMap.channel),sheenRoughnessMapUv:be&&h(a.sheenRoughnessMap.channel),specularMapUv:xe&&h(a.specularMap.channel),specularColorMapUv:Se&&h(a.specularColorMap.channel),specularIntensityMapUv:Ce&&h(a.specularIntensityMap.channel),transmissionMapUv:we&&h(a.transmissionMap.channel),thicknessMapUv:Te&&h(a.thicknessMap.channel),alphaMapUv:De&&h(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(se||de),vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!y.attributes.uv&&(j||De),fog:!!v,useFog:a.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:a.flatShading===!0&&a.wireframe===!1,sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:_.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:je,decodeVideoTexture:j&&a.map.isVideoTexture===!0&&dt.getTransfer(a.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&a.emissiveMap.isVideoTexture===!0&&dt.getTransfer(a.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:Ae&&a.extensions.clipCullDistance===!0&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ae&&a.extensions.multiDraw===!0||re)&&r.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return Me.vertexUv1s=l.has(1),Me.vertexUv2s=l.has(2),Me.vertexUv3s=l.has(3),l.clear(),Me}function _(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(v(n,t),y(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function v(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function y(e,t){s.disableAll(),t.supportsVertexTextures&&s.enable(0),t.instancing&&s.enable(1),t.instancingColor&&s.enable(2),t.instancingMorph&&s.enable(3),t.matcap&&s.enable(4),t.envMap&&s.enable(5),t.normalMapObjectSpace&&s.enable(6),t.normalMapTangentSpace&&s.enable(7),t.clearcoat&&s.enable(8),t.iridescence&&s.enable(9),t.alphaTest&&s.enable(10),t.vertexColors&&s.enable(11),t.vertexAlphas&&s.enable(12),t.vertexUv1s&&s.enable(13),t.vertexUv2s&&s.enable(14),t.vertexUv3s&&s.enable(15),t.vertexTangents&&s.enable(16),t.anisotropy&&s.enable(17),t.alphaHash&&s.enable(18),t.batching&&s.enable(19),t.dispersion&&s.enable(20),t.batchingColor&&s.enable(21),t.gradientMap&&s.enable(22),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),e.push(s.mask)}function b(e){let t=m[e.type],n;if(t){let e=Ba[t];n=jr.clone(e.uniforms)}else n=e.uniforms;return n}function x(t,n){let r;for(let e=0,t=u.length;e<t;e++){let t=u[e];if(t.cacheKey===n){r=t,++r.usedTimes;break}}return r===void 0&&(r=new cc(e,n,t,a),u.push(r)),r}function S(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),e.destroy()}}function C(e){c.remove(e)}function w(){c.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:b,acquireProgram:x,releaseProgram:S,releaseShaderCache:C,programs:u,dispose:w}}function pc(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function mc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function hc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function gc(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(n,r,i,a,o,s){let c=e[t];return c===void 0?(c={id:n.id,object:n,geometry:r,material:i,groupOrder:a,renderOrder:n.renderOrder,z:o,group:s},e[t]=c):(c.id=n.id,c.object=n,c.geometry=r,c.material=i,c.groupOrder=a,c.renderOrder=n.renderOrder,c.z=o,c.group=s),t++,c}function s(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)}function c(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function l(e,t){n.length>1&&n.sort(e||mc),r.length>1&&r.sort(t||hc),i.length>1&&i.sort(t||hc)}function u(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:s,unshift:c,finish:u,sort:l}}function _c(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new gc,e.set(t,[i])):n>=r.length?(i=new gc,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function vc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new z,color:new qn};break;case`SpotLight`:n={position:new z,direction:new z,color:new qn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new z,color:new qn,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new z,skyColor:new qn,groundColor:new qn};break;case`RectAreaLight`:n={color:new qn,position:new z,halfWidth:new z,halfHeight:new z}}return e[t.id]=n,n}}}function yc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var bc=0;function xc(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Sc(e){let t=new vc,n=yc(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new z);let i=new z,a=new en,o=new en;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(xc);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=H.LTC_FLOAT_1,r.rectAreaLTC2=H.LTC_FLOAT_2):(r.rectAreaLTC1=H.LTC_HALF_1,r.rectAreaLTC2=H.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=bc++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}}return{setup:s,setupView:c,state:r}}function Cc(e){let t=new Sc(e),n=[],r=[];function i(e){l.camera=e,n.length=0,r.length=0}function a(e){n.push(e)}function o(e){r.push(e)}function s(){t.setup(n)}function c(e){t.setupView(n,e)}let l={lightsArray:n,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:s,setupLightsView:c,pushLight:a,pushShadow:o}}function wc(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Cc(e),t.set(n,[a])):r>=i.length?(a=new Cc(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Tc=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ec=`uniform sampler2D shadow_pass;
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
}`;function Dc(e,t,n){let i=new ji,a=new Xe,o=new Xe,s=new St,c=new Wi({depthPacking:Me}),l=new Gi,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new Pr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:Tc,fragmentShader:Ec}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let h=new fr;h.setAttribute(`position`,new tr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new B(h,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;this.render=function(t,n,c){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||t.length===0)return;let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=v!==3&&this.type===3,h=v===3&&this.type!==3;for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){console.warn(`THREE.WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;a.copy(f.mapSize);let g=f.getFrameExtents();if(a.multiply(g),o.copy(f.mapSize),(a.x>d||a.y>d)&&(a.x>d&&(o.x=Math.floor(d/g.x),a.x=o.x*g.x,f.mapSize.x=o.x),a.y>d&&(o.y=Math.floor(d/g.y),a.y=o.y*g.y,f.mapSize.y=o.y)),f.map===null||m===!0||h===!0){let e=this.type===3?{}:{minFilter:r,magFilter:r};f.map!==null&&f.map.dispose(),f.map=new wt(a.x,a.y,e),f.map.texture.name=u.name+`.shadowMap`,f.camera.updateProjectionMatrix()}e.setRenderTarget(f.map),e.clear();let _=f.getViewportCount();for(let e=0;e<_;e++){let t=f.getViewport(e);s.set(o.x*t.x,o.y*t.y,o.x*t.z,o.y*t.w),p.viewport(s),f.updateMatrices(u,e),i=f.getFrustum(),x(n,c,f.camera,u,this.type)}f.isPointLightShadow!==!0&&this.type===3&&y(f,c),f.needsUpdate=!1}v=this.type,_.needsUpdate=!1,e.setRenderTarget(l,u,f)};function y(n,r){let i=t.update(g);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new wt(a.x,a.y)),p.uniforms.shadow_pass.value=n.map.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,p,g,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value=n.mapSize,m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,m,g,null)}function b(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,S)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function x(n,r,a,o,s){if(n.visible===!1)return;if(n.layers.test(r.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||i.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),c=n.material;if(Array.isArray(c)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=b(n,d,o,s);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(c.visible){let t=b(n,c,o,s);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)x(c[e],r,a,o,s)}function S(e){e.target.removeEventListener(`dispose`,S);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}var Oc={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function kc(e,t){function n(){let t=!1,n=new St,r=null,i=new St(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?le(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Oc[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(r&&(t=1-t),e.clearDepth(t),o=t)},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?le(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f=new WeakMap,p=[],m=null,h=!1,g=null,_=null,v=null,y=null,b=null,x=null,S=null,C=new qn(0,0,0),w=0,T=!1,E=null,D=null,O=null,k=null,ee=null,te=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ne=!1,A=0,re=e.getParameter(e.VERSION);re.indexOf(`WebGL`)===-1?re.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),ne=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(re)[1]),ne=A>=1);let j=null,M={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),N=new St().fromArray(ie),oe=new St().fromArray(ae);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),le(e.DEPTH_TEST),o.setFunc(3),he(!1),ge(1),le(e.CULL_FACE),me(0);function le(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ue(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function P(t,n){return d[t]!==n&&(e.bindFramebuffer(t,n),d[t]=n,t===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=n),!0)}function de(t,n){let r=p,i=!1;if(t){r=f.get(n),r===void 0&&(r=[],f.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function F(t){return m!==t&&(e.useProgram(t),m=t,!0)}let fe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};fe[103]=e.MIN,fe[104]=e.MAX;let pe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function me(t,n,r,i,a,o,s,c,l,u){if(t===0){h===!0&&(ue(e.BLEND),h=!1);return}if(h===!1&&(le(e.BLEND),h=!0),t!==5){if(t!==g||u!==T){if((_!==100||b!==100)&&(e.blendEquation(e.FUNC_ADD),_=100,b=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:console.error(`THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:console.error(`THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}v=null,y=null,x=null,S=null,C.set(0,0,0),w=0,g=t,T=u}return}a||=n,o||=r,s||=i,(n!==_||a!==b)&&(e.blendEquationSeparate(fe[n],fe[a]),_=n,b=a),(r!==v||i!==y||o!==x||s!==S)&&(e.blendFuncSeparate(pe[r],pe[i],pe[o],pe[s]),v=r,y=i,x=o,S=s),(c.equals(C)===!1||l!==w)&&(e.blendColor(c.r,c.g,c.b,l),C.copy(c),w=l),g=t,T=!1}function I(t,n){t.side===2?ue(e.CULL_FACE):le(e.CULL_FACE);let r=t.side===1;n&&(r=!r),he(r),t.blending===1&&t.transparent===!1?me(0):me(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),L(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function he(t){E!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),E=t)}function ge(t){t===0?ue(e.CULL_FACE):(le(e.CULL_FACE),t!==D&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),D=t}function _e(t){t!==O&&(ne&&e.lineWidth(t),O=t)}function L(t,n,r){t?(le(e.POLYGON_OFFSET_FILL),(k!==n||ee!==r)&&(e.polygonOffset(n,r),k=n,ee=r)):ue(e.POLYGON_OFFSET_FILL)}function ve(t){t?le(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)}function R(t){t===void 0&&(t=e.TEXTURE0+te-1),j!==t&&(e.activeTexture(t),j=t)}function ye(t,n,r){r===void 0&&(r=j===null?e.TEXTURE0+te-1:j);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(j!==r&&(e.activeTexture(r),j=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)}function be(){let t=M[j];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function xe(){try{e.compressedTexImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Se(){try{e.compressedTexImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ce(){try{e.texSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function we(){try{e.texSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Te(){try{e.compressedTexSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ee(){try{e.compressedTexSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function De(){try{e.texStorage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Oe(){try{e.texStorage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function ke(){try{e.texImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ae(){try{e.texImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function je(t){N.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),N.copy(t))}function Me(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))}function Ne(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function Pe(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function Fe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),u={},j=null,M={},d={},f=new WeakMap,p=[],m=null,h=!1,g=null,_=null,v=null,y=null,b=null,x=null,S=null,C=new qn(0,0,0),w=0,T=!1,E=null,D=null,O=null,k=null,ee=null,N.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:le,disable:ue,bindFramebuffer:P,drawBuffers:de,useProgram:F,setBlending:me,setMaterial:I,setFlipSided:he,setCullFace:ge,setLineWidth:_e,setPolygonOffset:L,setScissorTest:ve,activeTexture:R,bindTexture:ye,unbindTexture:be,compressedTexImage2D:xe,compressedTexImage3D:Se,texImage2D:ke,texImage3D:Ae,updateUBOMapping:Ne,uniformBlockBinding:Pe,texStorage2D:De,texStorage3D:Oe,texSubImage2D:Ce,texSubImage3D:we,compressedTexSubImage2D:Te,compressedTexSubImage3D:Ee,scissor:je,viewport:Me,reset:Fe}}function Ac(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new Xe,y=new WeakMap,b,x=new WeakMap,S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):rt(`canvas`)}function w(e,t,n){let r=1,i=ke(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1)if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);b===void 0&&(b=C(n,a));let o=t?C(n,a):b;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),console.warn(`THREE.WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}else return`data`in e&&console.warn(`THREE.WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e;return e}function T(e){return e.generateMipmaps}function D(e){l.generateMipmap(e)}function O(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function k(e,t,n,r,i=!1){if(e!==null){if(l[e]!==void 0)return l[e];console.warn(`THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let a=t;if(t===l.RED&&(n===l.FLOAT&&(a=l.R32F),n===l.HALF_FLOAT&&(a=l.R16F),n===l.UNSIGNED_BYTE&&(a=l.R8)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(a=l.R8UI),n===l.UNSIGNED_SHORT&&(a=l.R16UI),n===l.UNSIGNED_INT&&(a=l.R32UI),n===l.BYTE&&(a=l.R8I),n===l.SHORT&&(a=l.R16I),n===l.INT&&(a=l.R32I)),t===l.RG&&(n===l.FLOAT&&(a=l.RG32F),n===l.HALF_FLOAT&&(a=l.RG16F),n===l.UNSIGNED_BYTE&&(a=l.RG8)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(a=l.RG8UI),n===l.UNSIGNED_SHORT&&(a=l.RG16UI),n===l.UNSIGNED_INT&&(a=l.RG32UI),n===l.BYTE&&(a=l.RG8I),n===l.SHORT&&(a=l.RG16I),n===l.INT&&(a=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(a=l.RGB8UI),n===l.UNSIGNED_SHORT&&(a=l.RGB16UI),n===l.UNSIGNED_INT&&(a=l.RGB32UI),n===l.BYTE&&(a=l.RGB8I),n===l.SHORT&&(a=l.RGB16I),n===l.INT&&(a=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(a=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(a=l.RGBA16UI),n===l.UNSIGNED_INT&&(a=l.RGBA32UI),n===l.BYTE&&(a=l.RGBA8I),n===l.SHORT&&(a=l.RGBA16I),n===l.INT&&(a=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_INT_5_9_9_9_REV&&(a=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(a=l.R11F_G11F_B10F)),t===l.RGBA){let e=i?Fe:dt.getTransfer(r);n===l.FLOAT&&(a=l.RGBA32F),n===l.HALF_FLOAT&&(a=l.RGBA16F),n===l.UNSIGNED_BYTE&&(a=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT_4_4_4_4&&(a=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(a=l.RGB5_A1)}return(a===l.R16F||a===l.R32F||a===l.RG16F||a===l.RG32F||a===l.RGBA16F||a===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),a}function ee(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,console.warn(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function te(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=e.target;t.removeEventListener(`dispose`,ne),re(t),t.isVideoTexture&&y.delete(t)}function A(e){let t=e.target;t.removeEventListener(`dispose`,A),M(t)}function re(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=x.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&j(e),Object.keys(r).length===0&&x.delete(n)}f.remove(e)}function j(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=x.get(n);delete r[t.__cacheKey],h.memory.textures--}function M(e){let t=f.get(e);if(e.depthTexture&&(e.depthTexture.dispose(),f.remove(e.depthTexture)),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let n=e.textures;for(let e=0,t=n.length;e<t;e++){let t=f.get(n[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(n[e])}f.remove(e)}let ie=0;function ae(){ie=0}function N(){let e=ie;return e>=p.maxTextures&&console.warn(`THREE.WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+p.maxTextures),ie+=1,e}function oe(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function se(e,t){let n=f.get(e);if(e.isVideoTexture&&De(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)console.warn(`THREE.WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)console.warn(`THREE.WebGLRenderer: Texture marked for update but image is incomplete`);else{he(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function ce(e,t){let n=f.get(e);if(e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version){he(n,e,t);return}d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t)}function le(e,t){let n=f.get(e);if(e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version){he(n,e,t);return}d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)}function ue(e,t){let n=f.get(e);if(e.version>0&&n.__version!==e.version){ge(n,e,t);return}d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let P={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},de={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},F={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function fe(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&console.warn(`THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,P[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,P[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,P[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,de[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,de[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,F[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function pe(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,ne));let r=t.source,i=x.get(r);i===void 0&&(i={},x.set(r,i));let a=oe(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&j(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function me(e,t,n){return Math.floor(Math.floor(e/n)/t)}function I(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=me(r.start,t.width,4),c=me(n.start,t.width,4);r.start<=o+1&&s===c&&me(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=l.getParameter(l.UNPACK_ROW_LENGTH),s=l.getParameter(l.UNPACK_SKIP_PIXELS),c=l.getParameter(l.UNPACK_SKIP_ROWS);l.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;l.pixelStorei(l.UNPACK_SKIP_PIXELS,c),l.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),l.pixelStorei(l.UNPACK_ROW_LENGTH,o),l.pixelStorei(l.UNPACK_SKIP_PIXELS,s),l.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function he(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=pe(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(l.TEXTURE0+n);let e=dt.getPrimaries(dt.workingColorSpace),s=t.colorSpace===``?null:dt.getPrimaries(t.colorSpace),c=t.colorSpace===``||e===s?l.NONE:l.BROWSER_DEFAULT_WEBGL;l.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),l.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),l.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let u=w(t.image,!1,p.maxTextureSize);u=Oe(t,u);let f=m.convert(t.format,t.colorSpace),h=m.convert(t.type),g=k(t.internalFormat,f,h,t.colorSpace,t.isVideoTexture);fe(r,t);let _,v=t.mipmaps,y=t.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=te(t,u);if(t.isDepthTexture)g=ee(t.format===E,t.type),b&&(y?d.texStorage2D(l.TEXTURE_2D,1,g,u.width,u.height):d.texImage2D(l.TEXTURE_2D,0,g,u.width,u.height,0,f,h,null));else if(t.isDataTexture)if(v.length>0){y&&b&&d.texStorage2D(l.TEXTURE_2D,S,g,v[0].width,v[0].height);for(let e=0,t=v.length;e<t;e++)_=v[e],y?x&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,_.width,_.height,f,h,_.data):d.texImage2D(l.TEXTURE_2D,e,g,_.width,_.height,0,f,h,_.data);t.generateMipmaps=!1}else y?(b&&d.texStorage2D(l.TEXTURE_2D,S,g,u.width,u.height),x&&I(t,u,f,h)):d.texImage2D(l.TEXTURE_2D,0,g,u.width,u.height,0,f,h,u.data);else if(t.isCompressedTexture)if(t.isCompressedArrayTexture){y&&b&&d.texStorage3D(l.TEXTURE_2D_ARRAY,S,g,v[0].width,v[0].height,u.depth);for(let e=0,n=v.length;e<n;e++)if(_=v[e],t.format!==1023)if(f!==null)if(y){if(x)if(t.layerUpdates.size>0){let n=Fa(_.width,_.height,t.format,t.type);for(let r of t.layerUpdates){let t=_.data.subarray(r*n/_.data.BYTES_PER_ELEMENT,(r+1)*n/_.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,r,_.width,_.height,1,f,t)}t.clearLayerUpdates()}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,0,_.width,_.height,u.depth,f,_.data)}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,e,g,_.width,_.height,u.depth,0,_.data,0,0);else console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`);else y?x&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,0,_.width,_.height,u.depth,f,h,_.data):d.texImage3D(l.TEXTURE_2D_ARRAY,e,g,_.width,_.height,u.depth,0,f,h,_.data)}else{y&&b&&d.texStorage2D(l.TEXTURE_2D,S,g,v[0].width,v[0].height);for(let e=0,n=v.length;e<n;e++)_=v[e],t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,_.width,_.height,f,h,_.data):d.texImage2D(l.TEXTURE_2D,e,g,_.width,_.height,0,f,h,_.data):f===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,_.width,_.height,f,_.data):d.compressedTexImage2D(l.TEXTURE_2D,e,g,_.width,_.height,0,_.data)}else if(t.isDataArrayTexture)if(y){if(b&&d.texStorage3D(l.TEXTURE_2D_ARRAY,S,g,u.width,u.height,u.depth),x)if(t.layerUpdates.size>0){let e=Fa(u.width,u.height,t.format,t.type);for(let n of t.layerUpdates){let t=u.data.subarray(n*e/u.data.BYTES_PER_ELEMENT,(n+1)*e/u.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,n,u.width,u.height,1,f,h,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,u.width,u.height,u.depth,f,h,u.data)}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,g,u.width,u.height,u.depth,0,f,h,u.data);else if(t.isData3DTexture)y?(b&&d.texStorage3D(l.TEXTURE_3D,S,g,u.width,u.height,u.depth),x&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,u.width,u.height,u.depth,f,h,u.data)):d.texImage3D(l.TEXTURE_3D,0,g,u.width,u.height,u.depth,0,f,h,u.data);else if(t.isFramebufferTexture){if(b)if(y)d.texStorage2D(l.TEXTURE_2D,S,g,u.width,u.height);else{let e=u.width,t=u.height;for(let n=0;n<S;n++)d.texImage2D(l.TEXTURE_2D,n,g,e,t,0,f,h,null),e>>=1,t>>=1}}else if(v.length>0){if(y&&b){let e=ke(v[0]);d.texStorage2D(l.TEXTURE_2D,S,g,e.width,e.height)}for(let e=0,t=v.length;e<t;e++)_=v[e],y?x&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f,h,_):d.texImage2D(l.TEXTURE_2D,e,g,f,h,_);t.generateMipmaps=!1}else if(y){if(b){let e=ke(u);d.texStorage2D(l.TEXTURE_2D,S,g,e.width,e.height)}x&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,f,h,u)}else d.texImage2D(l.TEXTURE_2D,0,g,f,h,u);T(t)&&D(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function ge(e,t,n){if(t.image.length!==6)return;let r=pe(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=dt.getPrimaries(dt.workingColorSpace),o=t.colorSpace===``?null:dt.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;l.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),l.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),l.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=w(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=Oe(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=k(t.internalFormat,g,_,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=te(t,h);fe(l.TEXTURE_CUBE_MAP,t);let C;if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=ke(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}T(t)&&D(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function _e(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=k(n.internalFormat,o,s,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),Ee(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,Te(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function L(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=ee(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,s=Te(t);Ee(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,s,a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,s,a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=k(i.internalFormat,a,o,i.colorSpace),c=Te(t);n&&Ee(t)===!1?l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,t.width,t.height):Ee(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,c,s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function ve(e,t){if(t&&t.isWebGLCubeRenderTarget)throw Error(`Depth Texture with cube render targets is not supported`);if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let n=f.get(t.depthTexture);n.__renderTarget=t,(!n.__webglTexture||t.depthTexture.image.width!==t.width||t.depthTexture.image.height!==t.height)&&(t.depthTexture.image.width=t.width,t.depthTexture.image.height=t.height,t.depthTexture.needsUpdate=!0),se(t.depthTexture,0);let r=n.__webglTexture,i=Te(t);if(t.depthTexture.format===1026)Ee(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,l.DEPTH_ATTACHMENT,l.TEXTURE_2D,r,0,i):l.framebufferTexture2D(l.FRAMEBUFFER,l.DEPTH_ATTACHMENT,l.TEXTURE_2D,r,0);else if(t.depthTexture.format===1027)Ee(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,l.DEPTH_STENCIL_ATTACHMENT,l.TEXTURE_2D,r,0,i):l.framebufferTexture2D(l.FRAMEBUFFER,l.DEPTH_STENCIL_ATTACHMENT,l.TEXTURE_2D,r,0);else throw Error(`Unknown depthTexture format`)}function R(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)throw Error(`target.depthTexture not supported in Cube render targets`);let r=e.texture.mipmaps;r&&r.length>0?ve(t.__webglFramebuffer[0],e):ve(t.__webglFramebuffer,e)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),L(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else{let n=e.texture.mipmaps;if(n&&n.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),L(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}}d.bindFramebuffer(l.FRAMEBUFFER,null)}function ye(e,t,n){let r=f.get(e);t!==void 0&&_e(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&R(e)}function be(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,A);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps&&t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps&&t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&Ee(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=k(r.internalFormat,a,o,r.colorSpace,e.isXRRenderTarget===!0),c=Te(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),L(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),fe(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps&&t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)_e(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else _e(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);T(t)&&D(l.TEXTURE_CUBE_MAP),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),fe(o,r),_e(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),T(r)&&D(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),fe(i,t),t.mipmaps&&t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)_e(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else _e(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);T(t)&&D(i),d.unbindTexture()}e.depthBuffer&&R(e)}function xe(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(T(r)){let t=O(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),D(t),d.unbindTexture()}}}let Se=[],Ce=[];function we(e){if(e.samples>0){if(Ee(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer);let c=e.texture.mipmaps;c&&c.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(Se.length=0,Ce.length=0,Se.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.resolveDepthBuffer===!1&&(Se.push(a),Ce.push(a),l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,Ce)),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,Se))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.resolveDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}}function Te(e){return Math.min(p.maxSamples,e.samples)}function Ee(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function De(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Oe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(dt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&console.warn(`THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):console.error(`THREE.WebGLTextures: Unsupported texture color space:`,n)),t}function ke(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=N,this.resetTextureUnits=ae,this.setTexture2D=se,this.setTexture2DArray=ce,this.setTexture3D=le,this.setTextureCube=ue,this.rebindTextures=ye,this.setupRenderTarget=be,this.updateRenderTargetMipmap=xe,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=R,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Ee}function jc(e,t){function n(n,r=``){let i,a=dt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(a===`srgb`)if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496)if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Mc=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Nc=`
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

}`,Pc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Vi(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Pr({vertexShader:Mc,fragmentShader:Nc,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new B(new Hi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fc=class extends Be{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new Pc,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new Xe,k=null,ee=new zr;ee.viewport=new St;let te=new zr;te.viewport=new St;let ne=[ee,te],A=new Sa,re=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new Kr,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new Kr,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new Kr,C[e]=t),t.getHandSpace()};function M(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,M),r.removeEventListener(`selectstart`,M),r.removeEventListener(`selectend`,M),r.removeEventListener(`squeeze`,M),r.removeEventListener(`squeezestart`,M),r.removeEventListener(`squeezeend`,M),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}re=null,j=null,_.reset();for(let e in v)delete v[e];e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,M),r.addEventListener(`selectstart`,M),r.addEventListener(`selectend`,M),r.addEventListener(`squeeze`,M),r.addEventListener(`squeezestart`,M),r.addEventListener(`squeezeend`,M),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,ae),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new wt(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new Bi(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new wt(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),de.setContext(r),de.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}let N=new z,oe=new z;function se(e,t,n){N.setFromMatrixPosition(t.matrixWorld),oe.setFromMatrixPosition(n.matrixWorld);let r=N.distanceTo(oe),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function ce(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),A.near=te.near=ee.near=t,A.far=te.far=ee.far=n,(re!==A.near||j!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),re=A.near,j=A.far),A.layers.mask=e.layers.mask|6,ee.layers.mask=A.layers.mask&3,te.layers.mask=A.layers.mask&5;let i=e.parent,a=A.cameras;ce(A,i);for(let e=0;e<a.length;e++)ce(a[e],i);a.length===2?se(A,ee,te):A.projectionMatrix.copy(ee.projectionMatrix),le(e,A,i)};function le(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Ue*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(A)},this.getCameraTexture=function(e){return v[e]};let ue=null;function P(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=ne[n];o===void 0&&(o=new zr,o.layers.enable(n),o.viewport=new St,ne[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Vi,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ue&&ue(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let de=new La;de.setAnimationLoop(P),this.setAnimationLoop=function(e){ue=e},this.dispose=function(){}}},Ic=new dn,Lc=new en;function Rc(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Ar(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isMeshBasicMaterial||t.isMeshLambertMaterial?a(e,t):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,Ic.copy(o),Ic.x*=-1,Ic.y*=-1,Ic.z*=-1,a.isCubeTexture&&a.isRenderTargetTexture===!1&&(Ic.y*=-1,Ic.z*=-1),e.envMapRotation.value.setFromMatrix4(Lc.makeRotationFromEuler(Ic)),e.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function zc(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(m(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return console.error(`THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(p(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=h(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=h(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?console.warn(`THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.`):console.warn(`THREE.WebGLRenderer: Unsupported uniform value type.`,e),t}function g(t){let n=t.target;n.removeEventListener(`dispose`,g);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:_}}var Bc=class{constructor(e={}){let{canvas:t=it(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);m=n.getContextAttributes().alpha}else m=a;let h=new Uint32Array(4),_=new Int32Array(4),v=null,y=null,b=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,C=!1;this._outputColorSpace=Ne;let w=0,T=0,E=null,D=-1,O=null,k=new St,ee=new St,te=null,ne=new qn(0),A=0,re=t.width,j=t.height,M=1,ie=null,ae=null,N=new St(0,0,re,j),oe=new St(0,0,re,j),se=!1,ce=new ji,le=!1,ue=!1,P=new en,de=new z,F=new St,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function me(){return E===null?M:1}let I=n;function he(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r180`),t.addEventListener(`webglcontextlost`,Ue,!1),t.addEventListener(`webglcontextrestored`,We,!1),t.addEventListener(`webglcontextcreationerror`,Ge,!1),I===null){let t=`webgl2`;if(I=he(t,e),I===null)throw he(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw console.error(`THREE.WebGLRenderer: `+e.message),e}let ge,_e,L,ve,R,ye,be,xe,Se,Ce,we,Te,Ee,De,Oe,ke,Ae,je,Me,Fe,Ie,Le,Re,Be;function Ve(){ge=new yo(I),ge.init(),Le=new jc(I,ge),_e=new qa(I,ge,e,Le),L=new kc(I,ge),_e.reversedDepthBuffer&&p&&L.buffers.depth.setReversed(!0),ve=new So(I),R=new pc,ye=new Ac(I,ge,L,R,_e,Le,ve),be=new Ya(S),xe=new vo(S),Se=new Ra(I),Re=new Ga(I,Se),Ce=new bo(I,Se,ve,Re),we=new wo(I,Ce,Se,ve),Me=new Co(I,_e,ye),ke=new Ja(R),Te=new fc(S,be,xe,ge,_e,Re,ke),Ee=new Rc(S,R),De=new _c,Oe=new wc(ge),je=new Wa(S,be,xe,L,we,m,s),Ae=new Dc(S,we,_e),Be=new zc(I,ve,_e,L),Fe=new Ka(I,ge,ve),Ie=new xo(I,ge,ve),ve.programs=Te.programs,S.capabilities=_e,S.extensions=ge,S.properties=R,S.renderLists=De,S.shadowMap=Ae,S.state=L,S.info=ve}Ve();let He=new Fc(S,I);this.xr=He,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=ge.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ge.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return M},this.setPixelRatio=function(e){e!==void 0&&(M=e,this.setSize(re,j,!1))},this.getSize=function(e){return e.set(re,j)},this.setSize=function(e,n,r=!0){if(He.isPresenting){console.warn(`THREE.WebGLRenderer: Can't change size while VR device is presenting.`);return}re=e,j=n,t.width=Math.floor(e*M),t.height=Math.floor(n*M),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),this.setViewport(0,0,e,n)},this.getDrawingBufferSize=function(e){return e.set(re*M,j*M).floor()},this.setDrawingBufferSize=function(e,n,r){re=e,j=n,M=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.getCurrentViewport=function(e){return e.copy(k)},this.getViewport=function(e){return e.copy(N)},this.setViewport=function(e,t,n,r){e.isVector4?N.set(e.x,e.y,e.z,e.w):N.set(e,t,n,r),L.viewport(k.copy(N).multiplyScalar(M).round())},this.getScissor=function(e){return e.copy(oe)},this.setScissor=function(e,t,n,r){e.isVector4?oe.set(e.x,e.y,e.z,e.w):oe.set(e,t,n,r),L.scissor(ee.copy(oe).multiplyScalar(M).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(e){L.setScissorTest(se=e)},this.setOpaqueSort=function(e){ie=e},this.setTransparentSort=function(e){ae=e},this.getClearColor=function(e){return e.copy(je.getClearColor())},this.setClearColor=function(){je.setClearColor(...arguments)},this.getClearAlpha=function(){return je.getClearAlpha()},this.setClearAlpha=function(){je.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(E!==null){let t=E.texture.format;e=t===1033||t===1031||t===1029}if(e){let e=E.texture.type,t=e===1009||e===1014||e===1012||e===1020||e===1017||e===1018,n=je.getClearColor(),r=je.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(h[0]=i,h[1]=a,h[2]=o,h[3]=r,I.clearBufferuiv(I.COLOR,0,h)):(_[0]=i,_[1]=a,_[2]=o,_[3]=r,I.clearBufferiv(I.COLOR,0,_))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Ue,!1),t.removeEventListener(`webglcontextrestored`,We,!1),t.removeEventListener(`webglcontextcreationerror`,Ge,!1),je.dispose(),De.dispose(),Oe.dispose(),R.dispose(),be.dispose(),xe.dispose(),we.dispose(),Re.dispose(),Be.dispose(),Te.dispose(),He.dispose(),He.removeEventListener(`sessionstart`,Qe),He.removeEventListener(`sessionend`,$e),et.stop()};function Ue(e){e.preventDefault(),console.log(`THREE.WebGLRenderer: Context Lost.`),C=!0}function We(){console.log(`THREE.WebGLRenderer: Context Restored.`),C=!1;let e=ve.autoReset,t=Ae.enabled,n=Ae.autoUpdate,r=Ae.needsUpdate,i=Ae.type;Ve(),ve.autoReset=e,Ae.enabled=t,Ae.autoUpdate=n,Ae.needsUpdate=r,Ae.type=i}function Ge(e){console.error(`THREE.WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Ke(e){let t=e.target;t.removeEventListener(`dispose`,Ke),qe(t)}function qe(e){Je(e),R.remove(e)}function Je(e){let t=R.get(e).programs;t!==void 0&&(t.forEach(function(e){Te.releaseProgram(e)}),e.isShaderMaterial&&Te.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=fe);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=pt(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ce.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Re.setup(i,r,s,n,c);let h,g=Fe;if(c!==null&&(h=Se.get(c),g=Ie,g.setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*me()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*me()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh)if(i._multiDrawInstances!==null)ot(`THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection.`),g.renderMultiDrawInstances(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount,i._multiDrawInstances);else if(ge.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Se.get(c).bytesPerElement:1,o=R.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Ye(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,lt(e,t,n),e.side=0,e.needsUpdate=!0,lt(e,t,n),e.side=2):lt(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),y=Oe.get(n),y.init(t),x.push(y),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(y.pushLight(e),e.castShadow&&y.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(y.pushLight(e),e.castShadow&&y.pushShadow(e))}),y.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t)if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];Ye(a,n,e),r.add(a)}else Ye(t,n,e),r.add(t)}),y=x.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){if(r.forEach(function(e){R.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0){t(e);return}setTimeout(n,10)}ge.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Xe=null;function Ze(e){Xe&&Xe(e)}function Qe(){et.stop()}function $e(){et.start()}let et=new La;et.setAnimationLoop(Ze),typeof self<`u`&&et.setContext(self),this.setAnimationLoop=function(e){Xe=e,He.setAnimationLoop(e),e===null?et.stop():et.start()},He.addEventListener(`sessionstart`,Qe),He.addEventListener(`sessionend`,$e),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){console.error(`THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(C===!0)return;if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),He.enabled===!0&&He.isPresenting===!0&&(He.cameraAutoUpdate===!0&&He.updateCamera(t),t=He.getCamera()),e.isScene===!0&&e.onBeforeRender(S,e,t,E),y=Oe.get(e,x.length),y.init(t),x.push(y),P.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),ce.setFromProjectionMatrix(P,ze,t.reversedDepth),ue=this.localClippingEnabled,le=ke.init(this.clippingPlanes,ue),v=De.get(e,b.length),v.init(),b.push(v),He.enabled===!0&&He.isPresenting===!0){let e=S.xr.getDepthSensingMesh();e!==null&&tt(e,t,-1/0,S.sortObjects)}tt(e,t,0,S.sortObjects),v.finish(),S.sortObjects===!0&&v.sort(ie,ae),pe=He.enabled===!1||He.isPresenting===!1||He.hasDepthSensing()===!1,pe&&je.addToRenderList(v,e),this.info.render.frame++,le===!0&&ke.beginShadows();let n=y.state.shadowsArray;Ae.render(n,e,t),le===!0&&ke.endShadows(),this.info.autoReset===!0&&this.info.reset();let r=v.opaque,i=v.transmissive;if(y.setupLights(),t.isArrayCamera){let n=t.cameras;if(i.length>0)for(let t=0,a=n.length;t<a;t++){let a=n[t];rt(r,i,e,a)}pe&&je.render(e);for(let t=0,r=n.length;t<r;t++){let r=n[t];nt(v,e,r,r.viewport)}}else i.length>0&&rt(r,i,e,t),pe&&je.render(e),nt(v,e,t);E!==null&&T===0&&(ye.updateMultisampleRenderTarget(E),ye.updateRenderTargetMipmap(E)),e.isScene===!0&&e.onAfterRender(S,e,t),Re.resetDefaultState(),D=-1,O=null,x.pop(),x.length>0?(y=x[x.length-1],le===!0&&ke.setGlobalState(S.clippingPlanes,y.state.camera)):y=null,b.pop(),v=b.length>0?b[b.length-1]:null};function tt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)y.pushLight(e),e.castShadow&&y.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||ce.intersectsSprite(e)){r&&F.setFromMatrixPosition(e.matrixWorld).applyMatrix4(P);let t=we.update(e),i=e.material;i.visible&&v.push(e,t,i,n,F.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||ce.intersectsObject(e))){let t=we.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),F.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),F.copy(e.boundingSphere.center)),F.applyMatrix4(e.matrixWorld).applyMatrix4(P)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&v.push(e,t,s,n,F.z,o)}}else i.visible&&v.push(e,t,i,n,F.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)tt(i[e],t,n,r)}function nt(e,t,n,r){let i=e.opaque,a=e.transmissive,o=e.transparent;y.setupLightsView(n),le===!0&&ke.setGlobalState(S.clippingPlanes,n),r&&L.viewport(k.copy(r)),i.length>0&&at(i,t,n),a.length>0&&at(a,t,n),o.length>0&&at(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function rt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[r.id]===void 0&&(y.state.transmissionRenderTarget[r.id]=new wt(1,1,{generateMipmaps:!0,type:ge.has(`EXT_color_buffer_half_float`)||ge.has(`EXT_color_buffer_float`)?g:l,minFilter:c,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));let a=y.state.transmissionRenderTarget[r.id],o=r.viewport||k;a.setSize(o.z*S.transmissionResolutionScale,o.w*S.transmissionResolutionScale);let s=S.getRenderTarget(),u=S.getActiveCubeFace(),d=S.getActiveMipmapLevel();S.setRenderTarget(a),S.getClearColor(ne),A=S.getClearAlpha(),A<1&&S.setClearColor(16777215,.5),S.clear(),pe&&je.render(n);let f=S.toneMapping;S.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),y.setupLightsView(r),le===!0&&ke.setGlobalState(S.clippingPlanes,r),at(e,n,r),ye.updateMultisampleRenderTarget(a),ye.updateRenderTargetMipmap(a),ge.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=a.object,s=a.geometry,c=a.material,l=a.group;if(c.side===2&&o.layers.test(r.layers)){let t=c.side;c.side=1,c.needsUpdate=!0,ct(o,n,r,s,c,l),c.side=t,c.needsUpdate=!0,e=!0}}e===!0&&(ye.updateMultisampleRenderTarget(a),ye.updateRenderTargetMipmap(a))}S.setRenderTarget(s,u,d),S.setClearColor(ne,A),p!==void 0&&(r.viewport=p),S.toneMapping=f}function at(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=a.object,s=a.geometry,c=a.group,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&ct(o,t,n,s,l,c)}}function ct(e,t,n,r,i,a){e.onBeforeRender(S,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(S,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,S.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,S.renderBufferDirect(n,t,r,i,e,a),i.side=2):S.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(S,t,n,r,i,a)}function lt(e,t,n){t.isScene!==!0&&(t=fe);let r=R.get(e),i=y.state.lights,a=y.state.shadowsArray,o=i.state.version,s=Te.getParameters(e,i.state,a,t,n),c=Te.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial?t.environment:null,r.fog=t.fog,r.envMap=(e.isMeshStandardMaterial?xe:be).get(e.envMap||r.environment),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Ke),l=new Map,r.programs=l);let u=l.get(c);if(u!==void 0){if(r.currentProgram===u&&r.lightsStateVersion===o)return ft(e,s),u}else s.uniforms=Te.getUniforms(e),e.onBeforeCompile(s,S),u=Te.acquireProgram(s,c),l.set(c,u),r.uniforms=s.uniforms;let d=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(d.clippingPlanes=ke.uniform),ft(e,s),r.needsLights=ht(e),r.lightsStateVersion=o,r.needsLights&&(d.ambientLightColor.value=i.state.ambient,d.lightProbe.value=i.state.probe,d.directionalLights.value=i.state.directional,d.directionalLightShadows.value=i.state.directionalShadow,d.spotLights.value=i.state.spot,d.spotLightShadows.value=i.state.spotShadow,d.rectAreaLights.value=i.state.rectArea,d.ltc_1.value=i.state.rectAreaLTC1,d.ltc_2.value=i.state.rectAreaLTC2,d.pointLights.value=i.state.point,d.pointLightShadows.value=i.state.pointShadow,d.hemisphereLights.value=i.state.hemi,d.directionalShadowMap.value=i.state.directionalShadowMap,d.directionalShadowMatrix.value=i.state.directionalShadowMatrix,d.spotShadowMap.value=i.state.spotShadowMap,d.spotLightMatrix.value=i.state.spotLightMatrix,d.spotLightMap.value=i.state.spotLightMap,d.pointShadowMap.value=i.state.pointShadowMap,d.pointShadowMatrix.value=i.state.pointShadowMatrix),r.currentProgram=u,r.uniformsList=null,u}function ut(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=js.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ft(e,t){let n=R.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function pt(e,t,n,r,i){t.isScene!==!0&&(t=fe),ye.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial?t.environment:null,s=E===null?S.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Pe,c=(r.isMeshStandardMaterial?xe:be).get(r.envMap||o),l=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,u=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),d=!!n.morphAttributes.position,f=!!n.morphAttributes.normal,p=!!n.morphAttributes.color,m=0;r.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(m=S.toneMapping);let h=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,g=h===void 0?0:h.length,_=R.get(r),v=y.state.lights;if(le===!0&&(ue===!0||e!==O)){let t=e===O&&r.id===D;ke.setState(r,e,t)}let b=!1;r.version===_.__version?_.needsLights&&_.lightsStateVersion!==v.state.version?b=!0:_.outputColorSpace===s?i.isBatchedMesh&&_.batching===!1||!i.isBatchedMesh&&_.batching===!0||i.isBatchedMesh&&_.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&_.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&_.instancing===!1||!i.isInstancedMesh&&_.instancing===!0||i.isSkinnedMesh&&_.skinning===!1||!i.isSkinnedMesh&&_.skinning===!0||i.isInstancedMesh&&_.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&_.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&_.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&_.instancingMorph===!1&&i.morphTexture!==null?b=!0:_.envMap===c?r.fog===!0&&_.fog!==a||_.numClippingPlanes!==void 0&&(_.numClippingPlanes!==ke.numPlanes||_.numIntersection!==ke.numIntersection)?b=!0:_.vertexAlphas===l&&_.vertexTangents===u&&_.morphTargets===d&&_.morphNormals===f&&_.morphColors===p&&_.toneMapping===m?_.morphTargetsCount!==g&&(b=!0):b=!0:b=!0:b=!0:(b=!0,_.__version=r.version);let x=_.currentProgram;b===!0&&(x=lt(r,t,i));let C=!1,w=!1,T=!1,k=x.getUniforms(),ee=_.uniforms;if(L.useProgram(x.program)&&(C=!0,w=!0,T=!0),r.id!==D&&(D=r.id,w=!0),C||O!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(I,`projectionMatrix`,e.projectionMatrix),k.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(I,de.setFromMatrixPosition(e.matrixWorld)),_e.logarithmicDepthBuffer&&k.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),O!==e&&(O=e,w=!0,T=!0)}if(i.isSkinnedMesh){k.setOptional(I,i,`bindMatrix`),k.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(I,`boneTexture`,e.boneTexture,ye))}i.isBatchedMesh&&(k.setOptional(I,i,`batchingTexture`),k.setValue(I,`batchingTexture`,i._matricesTexture,ye),k.setOptional(I,i,`batchingIdTexture`),k.setValue(I,`batchingIdTexture`,i._indirectTexture,ye),k.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(I,`batchingColorTexture`,i._colorsTexture,ye));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&Me.update(i,n,x),(w||_.receiveShadow!==i.receiveShadow)&&(_.receiveShadow=i.receiveShadow,k.setValue(I,`receiveShadow`,i.receiveShadow)),r.isMeshGouraudMaterial&&r.envMap!==null&&(ee.envMap.value=c,ee.flipEnvMap.value=c.isCubeTexture&&c.isRenderTargetTexture===!1?-1:1),r.isMeshStandardMaterial&&r.envMap===null&&t.environment!==null&&(ee.envMapIntensity.value=t.environmentIntensity),w&&(k.setValue(I,`toneMappingExposure`,S.toneMappingExposure),_.needsLights&&mt(ee,T),a&&r.fog===!0&&Ee.refreshFogUniforms(ee,a),Ee.refreshMaterialUniforms(ee,r,M,j,y.state.transmissionRenderTarget[e.id]),js.upload(I,ut(_),ee,ye)),r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(js.upload(I,ut(_),ee,ye),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(I,`center`,i.center),k.setValue(I,`modelViewMatrix`,i.modelViewMatrix),k.setValue(I,`normalMatrix`,i.normalMatrix),k.setValue(I,`modelMatrix`,i.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Be.update(n,x),Be.bind(n,x)}}return x}function mt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function ht(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(e,t,n){let r=R.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),R.get(e.texture).__webglTexture=t,R.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=R.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0};let gt=I.createFramebuffer();this.setRenderTarget=function(e,t=0,n=0){E=e,w=t,T=n;let r=!0,i=null,a=!1,o=!1;if(e){let s=R.get(e);if(s.__useDefaultFramebuffer!==void 0)L.bindFramebuffer(I.FRAMEBUFFER,null),r=!1;else if(s.__webglFramebuffer===void 0)ye.setupRenderTarget(e);else if(s.__hasExternalTextures)ye.rebindTextures(e,R.get(e.texture).__webglTexture,R.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(s.__boundDepthTexture!==t){if(t!==null&&R.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);ye.setupDepthRenderbuffer(e)}}let c=e.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(o=!0);let l=R.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(i=Array.isArray(l[t])?l[t][n]:l[t],a=!0):i=e.samples>0&&ye.useMultisampledRTT(e)===!1?R.get(e).__webglMultisampledFramebuffer:Array.isArray(l)?l[n]:l,k.copy(e.viewport),ee.copy(e.scissor),te=e.scissorTest}else k.copy(N).multiplyScalar(M).floor(),ee.copy(oe).multiplyScalar(M).floor(),te=se;if(n!==0&&(i=gt),L.bindFramebuffer(I.FRAMEBUFFER,i)&&r&&L.drawBuffers(e,i),L.viewport(k),L.scissor(ee),L.setScissorTest(te),a){let r=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(o){let r=t;for(let t=0;t<e.textures.length;t++){let i=R.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}D=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){L.bindFramebuffer(I.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(!_e.textureFormatReadable(c)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!_e.textureTypeReadable(l)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&(e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s),I.readPixels(t,n,r,i,Le.convert(c),Le.convert(l),a))}finally{let e=E===null?null:R.get(E).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c)if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){L.bindFramebuffer(I.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(!_e.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!_e.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,d),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s),I.readPixels(t,n,r,i,Le.convert(l),Le.convert(u),0);let f=E===null?null:R.get(E).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,f);let p=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await st(I,p,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,d),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.deleteBuffer(d),I.deleteSync(p),a}else throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ye.setTexture2D(e,0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()};let _t=I.createFramebuffer(),vt=I.createFramebuffer();this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=null){a===null&&(i===0?a=0:(ot(`WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels.`),a=i,i=0));let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Le.convert(t.format),_=Le.convert(t.type),v;t.isData3DTexture?(ye.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ye.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(ye.setTexture2D(t,0),v=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(I.UNPACK_ROW_LENGTH),b=I.getParameter(I.UNPACK_IMAGE_HEIGHT),x=I.getParameter(I.UNPACK_SKIP_PIXELS),S=I.getParameter(I.UNPACK_SKIP_ROWS),C=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,l),I.pixelStorei(I.UNPACK_SKIP_ROWS,u),I.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=R.get(e),r=R.get(t),h=R.get(n.__renderTarget),g=R.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,o,s,f,p,o,s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||R.has(e)){let n=R.get(e),r=R.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,_t),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,vt);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,o,s,f,p,o,s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(I.UNPACK_ROW_LENGTH,y),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(I.UNPACK_SKIP_PIXELS,x),I.pixelStorei(I.UNPACK_SKIP_ROWS,S),I.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){R.get(e).__webglFramebuffer===void 0&&ye.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ye.setTextureCube(e,0):e.isData3DTexture?ye.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ye.setTexture2DArray(e,0):ye.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){w=0,T=0,E=null,L.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ze}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};function Vc(e){return e.kind===`sound`&&typeof e.sound==`string`}function Hc(e,t){return(1/10**((e+(0-e)/t)/20))**.6}var Uc=class{player;audioContext;master;groups=new Map;factories=new Map;active=new Map;detachListeners=[];masterGain=.8;constructor(e){this.player=e,this.detachListeners=[e.addTypedEventListener(`cue`,e=>{let{cue:t}=e.detail;Vc(t)&&this.start(t,0)}),e.addTypedEventListener(`cueexit`,e=>{let{cue:t}=e.detail;Vc(t)&&this.stop(t.id)}),e.addTypedEventListener(`frame`,t=>{if((t.detail.reason===`seek`||t.detail.reason===`init`)&&(this.stopAll(),e.isPlaying))for(let n of e.getActiveCues(`sound`))Vc(n)&&n.sustain&&this.start(n,t.detail.time-n.start)}),e.addTypedEventListener(`statechange`,t=>{if(t.detail.state!==`playing`){this.stopAll();return}for(let t of e.getActiveCues(`sound`))Vc(t)&&t.sustain&&this.start(t,e.currentTime-t.start)})]}define(e,t){if(!e.trim())throw Error(`Sound names cannot be empty`);return this.factories.set(e,t),this}async unlock(){if(typeof window>`u`)return;let e=window.AudioContext??window.webkitAudioContext;if(e){if(!this.audioContext){this.audioContext=new e,this.master=this.audioContext.createGain(),this.master.gain.value=this.masterGain;let t=this.audioContext.createDynamicsCompressor();t.threshold.value=-6,t.knee.value=0,t.ratio.value=20,t.attack.value=.001,t.release.value=.12;let n=this.audioContext.createGain();n.gain.value=1/Hc(-6,20),this.master.connect(t),t.connect(n),n.connect(this.audioContext.destination)}return this.audioContext.state===`suspended`&&await this.audioContext.resume(),this.audioContext}}setMasterGain(e){return this.masterGain=Math.min(1,Math.max(0,e)),this.master&&this.audioContext&&this.master.gain.setTargetAtTime(this.masterGain,this.audioContext.currentTime,.015),this}setGroupGain(e,t){let n=this.getGroup(e);return n&&this.audioContext&&n.gain.setTargetAtTime(Math.min(2,Math.max(0,t)),this.audioContext.currentTime,.015),this}stopAll(){for(let e of[...this.active.keys()])this.stop(e)}destroy(){this.stopAll();for(let e of this.detachListeners)e();this.detachListeners=[],this.audioContext?.close(),this.audioContext=void 0,this.master=void 0,this.groups.clear()}getGroup(e=`sfx`){if(!this.audioContext||!this.master)return;let t=this.groups.get(e);if(t)return t;let n=this.audioContext.createGain();return n.connect(this.master),this.groups.set(e,n),n}start(e,t){if(this.active.has(e.id)||!this.audioContext)return;let n=this.factories.get(e.sound),r=this.getGroup(e.group);if(!n||!r)return;let i=this.audioContext.createGain();i.gain.value=e.gain??1,i.connect(r);let a=n({audioContext:this.audioContext,output:i,cue:e,offset:Math.max(0,t)}),o=a&&typeof a.stop==`function`?a:void 0;this.active.set(e.id,{handle:o,output:i})}stop(e){let t=this.active.get(e);if(t){this.active.delete(e);try{t.handle?.stop()}finally{t.output.disconnect()}}}};function Wc(e){return Math.min(1,Math.max(0,e))}var Gc=class extends Event{detail;constructor(e,t){super(e),this.detail=t}};function Kc(e,t){if(!Number.isFinite(e)||e<0)throw Error(`${t} must be a finite non-negative number`)}function qc(e,t){if(!e.id.trim())throw Error(`Timeline ids cannot be empty`);if(Kc(e.start,`${e.id}.start`),Kc(e.end,`${e.id}.end`),e.end<=e.start)throw Error(`${e.id}.end must be greater than start`);if(e.end>t)throw Error(`${e.id}.end exceeds the player duration`)}function Jc(e,t,n){return t>=e.start&&(t<e.end||t===n&&e.end===n)}function Yc(e,t=1/0){let n=new Set;return e.map(e=>{if(qc(e,t),n.has(e.id))throw Error(`Duplicate voice cue id: ${e.id}`);n.add(e.id);for(let t of[`kind`,`speaker`,`text`,`delivery`])if(typeof e[t]!=`string`||!e[t].trim())throw Error(`${e.id}.${t} must be a non-empty string`);return{...e}})}var Xc=class extends EventTarget{context;duration;loop;requestFrame;cancelFrame;shots=[];cues=[];activeShots=new Set;activeCueIds=new Set;frameHandle;lastFrameMs;timeValue=0;rateValue=1;stateValue=`paused`;constructor(e){if(super(),Kc(e.duration,`duration`),e.duration===0)throw Error(`duration must be greater than zero`);this.context=e.context,this.duration=e.duration,this.loop=e.loop??!1,this.requestFrame=e.requestFrame??(e=>requestAnimationFrame(e)),this.cancelFrame=e.cancelFrame??(e=>cancelAnimationFrame(e)),this.setPlaybackRate(e.playbackRate??1);for(let t of e.shots??[])this.addShot(t,!1);for(let t of e.cues??[])this.addCue(t,!1);this.reconcile(0,0,`init`,!0)}get currentTime(){return this.timeValue}get playbackRate(){return this.rateValue}get state(){return this.stateValue}get isPlaying(){return this.stateValue===`playing`}addTypedEventListener(e,t,n){let r=t;return this.addEventListener(e,r,n),()=>this.removeEventListener(e,r,n)}addShot(e,t=!0){if(qc(e,this.duration),this.shots.some(t=>t.id===e.id))throw Error(`Duplicate shot id: ${e.id}`);return this.shots.push(e),this.shots.sort((e,t)=>e.start-t.start||e.end-t.end||e.id.localeCompare(t.id)),t&&this.reconcile(this.timeValue,this.timeValue,`init`,!0),this}addCue(e,t=!0){if(qc(e,this.duration),this.cues.some(t=>t.id===e.id))throw Error(`Duplicate cue id: ${e.id}`);return this.cues.push({...e}),this.cues.sort((e,t)=>e.start-t.start||e.end-t.end||e.id.localeCompare(t.id)),t&&this.reconcile(this.timeValue,this.timeValue,`init`,!0),this}getShots(){return this.shots}getCues(){return this.cues}getActiveCues(e){return this.cues.filter(t=>this.activeCueIds.has(t.id)&&(!e||t.kind===e))}setPlaybackRate(e){if(!Number.isFinite(e)||e<=0||e>16)throw Error(`playbackRate must be greater than 0 and no more than 16`);return this.rateValue=e,this}play(){return this.stateValue===`playing`?this:(this.timeValue>=this.duration&&this.seek(0),this.stateValue=`playing`,this.lastFrameMs=void 0,this.emit(`statechange`,{state:this.stateValue}),this.frameHandle=this.requestFrame(this.onAnimationFrame),this)}pause(){return this.frameHandle!==void 0&&this.cancelFrame(this.frameHandle),this.frameHandle=void 0,this.lastFrameMs=void 0,this.stateValue!==`paused`&&(this.stateValue=`paused`,this.emit(`statechange`,{state:this.stateValue})),this}seek(e){Kc(e,`seek time`);let t=Math.min(e,this.duration),n=this.timeValue;return this.timeValue=t,this.stateValue===`ended`&&t<this.duration&&(this.stateValue=`paused`),this.reconcile(n,t,`seek`,!0),this}step(e){if(!Number.isFinite(e))throw Error(`step seconds must be finite`);this.pause();let t=this.timeValue;return this.timeValue=Math.min(this.duration,Math.max(0,t+e)),this.reconcile(t,this.timeValue,`step`,!0),this}refresh(){return this.reconcile(this.timeValue,this.timeValue,`init`,!0),this}destroy(){this.pause();let e=this.makeFrame(this.timeValue,this.timeValue,`init`);for(let t of[...this.shots].reverse())this.activeShots.has(t.id)&&t.leave?.(this.shotFrame(t,e));this.activeShots.clear(),this.activeCueIds.clear()}onAnimationFrame=e=>{if(this.stateValue!==`playing`)return;let t=this.timeValue,n=this.lastFrameMs===void 0?0:Math.max(0,Math.min(.25,(e-this.lastFrameMs)/1e3));this.lastFrameMs=e;let r=t+n*this.rateValue;if(r>=this.duration)if(this.timeValue=this.duration,this.reconcile(t,this.duration,`play`),this.loop){let t=r%this.duration,n=this.timeValue;this.timeValue=t,this.reconcile(n,t,`seek`,!0),this.lastFrameMs=e}else{this.stateValue=`ended`,this.frameHandle=void 0,this.lastFrameMs=void 0,this.emit(`statechange`,{state:this.stateValue});return}else this.timeValue=r,this.reconcile(t,r,`play`);this.frameHandle=this.requestFrame(this.onAnimationFrame)};reconcile(e,t,n,r=!1){let i=this.makeFrame(e,t,n),a=new Set(this.shots.filter(e=>Jc(e,t,this.duration)).map(e=>e.id));for(let e of[...this.shots].reverse())this.activeShots.has(e.id)&&!a.has(e.id)&&e.leave?.(this.shotFrame(e,i));for(let e of this.shots)!this.activeShots.has(e.id)&&a.has(e.id)&&e.enter?.(this.shotFrame(e,i));this.activeShots.clear();for(let e of a)this.activeShots.add(e);for(let o of this.shots)a.has(o.id)&&(r||t!==e||n===`play`)&&o.update?.(this.shotFrame(o,i));let o=new Set(this.cues.filter(e=>Jc(e,t,this.duration)).map(e=>e.id)),s=!1;for(let e of this.cues)this.activeCueIds.has(e.id)&&!o.has(e.id)&&(s=!0,this.emit(`cueexit`,{cue:e,frame:i}));for(let r of this.cues)!this.activeCueIds.has(r.id)&&o.has(r.id)&&(s=!0,this.emit(`cueenter`,{cue:r,frame:i})),(t>e&&r.start>=e&&r.start<t||n===`seek`&&r.fireOnSeek&&o.has(r.id))&&this.emit(`cue`,{cue:r,frame:i});this.activeCueIds.clear();for(let e of o)this.activeCueIds.add(e);(s||r)&&this.emit(`activecueschange`,{cues:this.getActiveCues(),frame:i}),this.emit(`frame`,i)}makeFrame(e,t,n){return{context:this.context,time:t,previousTime:e,delta:t-e,duration:this.duration,reason:n}}shotFrame(e,t){return{...t,shot:e,localTime:Math.max(0,t.time-e.start),progress:Wc((t.time-e.start)/(e.end-e.start))}}emit(e,t){this.dispatchEvent(new Gc(e,t))}},Zc=class{options;detachFrame;resizeObserver;onWindowResize=()=>this.resize();constructor(e){this.options=e;let t=e.renderer.domElement;e.container.contains(t)||e.container.appendChild(t),this.detachFrame=e.player.addTypedEventListener(`frame`,()=>{e.renderer.render(e.scene,this.camera())}),e.autoResize!==!1&&(typeof ResizeObserver<`u`?(this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(e.container)):typeof window<`u`&&window.addEventListener(`resize`,this.onWindowResize)),this.resize(),e.player.refresh()}resize(){let e=typeof window>`u`?1:window.innerWidth,t=typeof window>`u`?1:window.innerHeight,n=Math.max(1,this.options.container.clientWidth||e||1),r=Math.max(1,this.options.container.clientHeight||t||1),i=Math.min(this.options.maxPixelRatio??2,typeof window>`u`?1:window.devicePixelRatio||1);this.options.renderer.setPixelRatio?.(i),this.options.renderer.setSize(n,r,!1);let a=this.camera();`aspect`in a&&(a.aspect=n/r),a.updateProjectionMatrix?.()}destroy(e=!1){this.detachFrame(),this.resizeObserver?.disconnect(),typeof window<`u`&&window.removeEventListener(`resize`,this.onWindowResize),e&&this.options.renderer.dispose?.()}camera(){return typeof this.options.camera==`function`?this.options.camera():this.options.camera}};function Qc(e){let t=Math.max(0,Math.floor(e)),n=Math.floor(t/60);return`${String(n).padStart(2,`0`)}:${String(t%60).padStart(2,`0`)}`}function $c(e){let t=e;return typeof t.speaker==`string`&&typeof t.text==`string`}function el(e){let t=e.container??document.body,n=document.createElement(`div`);n.className=`ab-cinematic-ui${e.className?` ${e.className}`:``}`,n.innerHTML=`
    <style>
      .ab-cinematic-ui{position:absolute;inset:0;z-index:20;pointer-events:none;color:#fff;font-family:ui-sans-serif,system-ui,sans-serif}
      .ab-cinematic-subtitle{position:absolute;left:50%;bottom:76px;max-width:min(82vw,980px);transform:translateX(-50%);padding:.45em .8em;text-align:center;font-size:clamp(18px,2.1vw,30px);line-height:1.45;letter-spacing:.02em;text-wrap:balance;text-shadow:0 2px 4px #000,0 0 12px #000;white-space:pre-line}
      .ab-cinematic-transport{position:absolute;left:50%;bottom:18px;display:flex;width:min(92vw,980px);align-items:center;gap:10px;transform:translateX(-50%);padding:10px 12px;border:1px solid #ffffff24;border-radius:12px;background:#080b10b8;backdrop-filter:blur(12px);pointer-events:auto;opacity:.3;transition:opacity .18s ease}
      .ab-cinematic-transport:hover,.ab-cinematic-transport:focus-within{opacity:1}
      .ab-cinematic-transport button{min-width:38px;height:34px;border:0;border-radius:8px;background:#ffffff18;color:inherit;cursor:pointer}
      .ab-cinematic-transport input[type=range]{min-width:0;flex:1;accent-color:#e2bd76}
      .ab-cinematic-time{min-width:92px;font-variant-numeric:tabular-nums;font-size:13px;text-align:center}
      .ab-cinematic-volume{max-width:88px}
      @media (prefers-reduced-motion:reduce){.ab-cinematic-transport{transition:none}}
    </style>
    <div class="ab-cinematic-subtitle" aria-live="polite"></div>
    <div class="ab-cinematic-transport">
      <button type="button" data-action="play" aria-label="播放">▶</button>
      <input data-action="seek" type="range" min="0" max="${e.player.duration}" step="0.01" value="0" aria-label="时间轴">
      <span class="ab-cinematic-time">00:00 / ${Qc(e.player.duration)}</span>
      <input class="ab-cinematic-volume" data-action="volume" type="range" min="0" max="1" step="0.01" value="0.8" aria-label="音量">
      ${e.showFullscreen===!1?``:`<button type="button" data-action="fullscreen" aria-label="全屏">⛶</button>`}
    </div>`,t.appendChild(n);let r=n.querySelector(`[data-action="play"]`),i=n.querySelector(`[data-action="seek"]`),a=n.querySelector(`[data-action="volume"]`),o=n.querySelector(`[data-action="fullscreen"]`),s=n.querySelector(`.ab-cinematic-time`),c=n.querySelector(`.ab-cinematic-subtitle`),l=async()=>{await e.audio?.unlock(),e.player.isPlaying?e.player.pause():e.player.play()},u=()=>{e.player.seek(Number(i.value))},d=()=>{e.audio?.setMasterGain(Number(a.value))},f=()=>void t.requestFullscreen?.();r.addEventListener(`click`,l),i.addEventListener(`input`,u),a.addEventListener(`input`,d),o?.addEventListener(`click`,f);let p=[e.player.addTypedEventListener(`frame`,t=>{i.value=String(t.detail.time),s.textContent=`${Qc(t.detail.time)} / ${Qc(e.player.duration)}`}),e.player.addTypedEventListener(`statechange`,e=>{r.textContent=e.detail.state===`playing`?`Ⅱ`:`▶`,r.setAttribute(`aria-label`,e.detail.state===`playing`?`暂停`:`播放`)}),e.player.addTypedEventListener(`activecueschange`,e=>{c.textContent=e.detail.cues.filter($c).map(e=>`【${e.speaker}】${e.text}`).join(`
`)})];return e.player.refresh(),{root:n,subtitle:c,destroy:()=>{for(let e of p)e();r.removeEventListener(`click`,l),i.removeEventListener(`input`,u),a.removeEventListener(`input`,d),o?.removeEventListener(`click`,f),n.remove()}}}var tl=1.8/32,nl=1.8,rl={classic:4,slim:3};function il(e=`classic`){let t=rl[e],n=4+t/2;return{head:{size:[8,8,8],pivot:[0,24,0],offset:[0,4,0],uv:[0,0],inflate:.5},torso:{size:[8,12,4],pivot:[0,12,0],offset:[0,6,0],uv:[16,16],inflate:.25},armR:{size:[t,12,4],pivot:[-5,22,0],offset:[-(n-5),-4,0],uv:[40,16],inflate:.25},armL:{size:[t,12,4],pivot:[5,22,0],offset:[n-5,-4,0],uv:[32,48],inflate:.25},legR:{size:[4,12,4],pivot:[-1.9,12,0],offset:[0,-6,0],uv:[0,16],inflate:.25},legL:{size:[4,12,4],pivot:[1.9,12,0],offset:[0,-6,0],uv:[16,48],inflate:.25}}}var al=[`head`,`torso`,`armR`,`armL`,`legR`,`legL`];function ol(e){let[t,n,r]=e.size,[i,a]=e.uv;return{top:{x:i+r,y:a,w:t,h:r},bottom:{x:i+r+t,y:a,w:t,h:r},right:{x:i,y:a+r,w:r,h:n},front:{x:i+r,y:a+r,w:t,h:n},left:{x:i+r+t,y:a+r,w:r,h:n},back:{x:i+r+t+r,y:a+r,w:t,h:n}}}function sl(e=`classic`){let t=il(e);return Object.fromEntries(Object.entries(t).map(([e,t])=>[e,ol(t)]))}var cl=[`front`,`back`,`left`,`right`,`top`,`bottom`];function ll(e){return e===`all`?cl:Array.isArray(e)?e:[e]}function ul(e){let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function dl(e,t={}){let n=document.createElement(`canvas`);n.width=64,n.height=64;let i=n.getContext(`2d`,{willReadFrequently:!0});i.imageSmoothingEnabled=!1;let a=sl(t.arm??`classic`),o={ctx:i,fill(e,t,n){for(let r of ll(t)){let t=a[e][r];i.fillStyle=n,i.fillRect(t.x,t.y,t.w,t.h)}return o},rect(e,t,n,r,s,c,l){let u=a[e][t];return i.fillStyle=l,i.fillRect(u.x+n,u.y+r,s,c),o},px(e,t,n,r,i){return o.rect(e,t,n,r,1,1,i)},erase(e,t,n,r,s,c){let l=a[e][t];return i.clearRect(l.x+n,l.y+r,s,c),o},grain(e,t,n,r=1){for(let o of ll(t)){let t=a[e][o],s=ul(r+t.x*131+t.y*977),c=i.getImageData(t.x,t.y,t.w,t.h);for(let e=0;e<c.data.length;e+=4){if(c.data[e+3]===0)continue;let t=1+(s()-.5)*2*n;c.data[e]=Math.max(0,Math.min(255,c.data[e]*t)),c.data[e+1]=Math.max(0,Math.min(255,c.data[e+1]*t)),c.data[e+2]=Math.max(0,Math.min(255,c.data[e+2]*t))}i.putImageData(c,t.x,t.y)}return o},clear(e,t=`all`){for(let n of ll(t)){let t=a[e][n];i.clearRect(t.x,t.y,t.w,t.h)}return o}};(t.transparent??!1)||(i.fillStyle=`#ffffff`,i.fillRect(0,0,64,64)),e(o);let s=new zi(n);s.magFilter=r,s.minFilter=r,s.generateMipmaps=!1,s.flipY=!1,s.colorSpace=Ne;let c={canvas:n,texture:s,repaint(e){return i.clearRect(0,0,64,64),(t.transparent??!1)||(i.fillStyle=`#ffffff`,i.fillRect(0,0,64,64)),e(o),s.needsUpdate=!0,c}};return c}var fl=[`left`,`right`,`top`,`bottom`,`front`,`back`];function pl(e,t,n){let r=ol(il(n)[t]),i=e.attributes.uv;fl.forEach((e,t)=>{let n=r[e],a=n.x/64,o=(n.x+n.w)/64,s=n.y/64,c=(n.y+n.h)/64,l=t*4;i.setXY(l+0,a,s),i.setXY(l+1,o,s),i.setXY(l+2,a,c),i.setXY(l+3,o,c)}),i.needsUpdate=!0}function ml(e){let t=e.arm??`classic`,n=il(t),r=e.castShadow??!0,i=new Ui({map:e.body,roughness:1,metalness:0}),a=new Ui({map:e.clothes??null,roughness:1,metalness:0,transparent:!0,alphaTest:.5}),o=new V;o.name=`block-figure`;let s=new V;s.name=`joint:hips`,s.position.set(0,n.torso.pivot[1],0),o.add(s);let c={hips:s},l={},u={},d=[],f={head:`neck`,torso:`hips`,armR:`armR`,armL:`armL`,legR:`legR`,legL:`legL`};for(let e of[`neck`,`armR`,`armL`,`legR`,`legL`]){let t=e===`neck`?n.head:n[e],r=new V;r.name=`joint:${e}`,r.position.set(t.pivot[0],t.pivot[1]-n.torso.pivot[1],t.pivot[2]),s.add(r),c[e]=r}for(let o of al){let s=n[o],p=c[f[o]],m=new Er(...s.size);pl(m,o,t),d.push(m);let h=new B(m,i);h.name=`part:${o}`,h.position.set(...s.offset),h.castShadow=r,h.receiveShadow=r,p.add(h),l[o]=h;let g=new Er(s.size[0]+s.inflate*2,s.size[1]+s.inflate*2,s.size[2]+s.inflate*2);pl(g,o,t),d.push(g);let _=new B(g,a);_.name=`clothes:${o}`,_.position.set(...s.offset),_.castShadow=r,_.visible=!!e.clothes,p.add(_),u[o]=_}let p={},m=[[`handR`,`armR`,[n.armR.offset[0],-9.5,0],Math.PI/2],[`handL`,`armL`,[n.armL.offset[0],-9.5,0],Math.PI/2],[`head`,`neck`,[0,8,0],0],[`back`,`hips`,[0,6,-2],0],[`hipR`,`hips`,[-4.5,2,0],0],[`hipL`,`hips`,[4.5,2,0],0]];for(let[e,t,n,r]of m){let i=new V;i.name=`anchor:${e}`,i.position.set(...n),i.rotation.x=r,c[t].add(i),p[e]=i}let h={root:o,joints:c,anchors:p,parts:l,clothing:u,arm:t,setBody(e){i.map=e,i.needsUpdate=!0},setClothes(e){a.map=e,a.needsUpdate=!0,h.showClothes(!!e)},setHeight(e){o.scale.setScalar(tl*e/nl)},showClothes(e){for(let t of al)u[t].visible=e},dispose(){for(let e of d)e.dispose();i.dispose(),a.dispose()}};return h.setHeight(e.heightM??1.8),h}var hl=[`hips`,`neck`,`armR`,`armL`,`legR`,`legL`];function gl(e,t){for(let n of hl){let r=t[n];e.joints[n].rotation.set(...r??[0,0,0])}e.joints.hips.position.y=12+(t.lift??0)}function _l(e,t,n){let r={};for(let i of hl){let a=e[i]??[0,0,0],o=t[i]??[0,0,0];r[i]=[a[0]+(o[0]-a[0])*n,a[1]+(o[1]-a[1])*n,a[2]+(o[2]-a[2])*n]}return r.lift=(e.lift??0)+((t.lift??0)-(e.lift??0))*n,r}function vl(e){let t=Math.sin(e*1.6);return{neck:[t*.02,Math.sin(e*.35)*.12,0],armR:[t*.03,0,.05],armL:[-t*.03,0,-.05],lift:t*.08}}function yl(e,t=1.4){let n=e*t*Math.PI*2,r=Math.sin(n);return{hips:[0,Math.sin(n)*.04,0],neck:[Math.abs(Math.cos(n))*-.03,0,0],armR:[r*.62,0,.06],armL:[-r*.62,0,-.06],legR:[-r*.58,0,0],legL:[r*.58,0,0],lift:Math.abs(Math.cos(n))*.35-.2}}function bl(e){let t=Math.sin(e*.5);return{hips:[-.2+t*.06,Math.sin(e*.31)*.18,Math.cos(e*.43)*.05],neck:[.16+Math.sin(e*.6+1)*.08,Math.sin(e*.4)*.14,0],armR:[-.95+Math.sin(e*.7)*.18,0,.3+t*.08],armL:[-.62+Math.sin(e*.62+2)*.18,0,-.46-t*.08],legR:[-.55+Math.sin(e*.55)*.12,0,.12],legL:[-.26+Math.sin(e*.51+1.7)*.12,0,-.14],lift:t*.5}}var xl=[{dir:[1,0,0],corners:[[1,0,1],[1,0,0],[1,1,0],[1,1,1]]},{dir:[-1,0,0],corners:[[0,0,0],[0,0,1],[0,1,1],[0,1,0]]},{dir:[0,1,0],corners:[[0,1,1],[1,1,1],[1,1,0],[0,1,0]]},{dir:[0,-1,0],corners:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]},{dir:[0,0,1],corners:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]},{dir:[0,0,-1],corners:[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]}];function Sl(e,t={}){let[n,r,i]=e.size,a=t.voxel??1,o=t.anchor??`center`,s=o===`center`?-n/2:0,c=o===`center`?-r/2:0,l=o===`center`?-i/2:0,u=Array(n*r*i),d=(e,t,r)=>(t*i+r)*n+e;for(let t=0;t<r;t++)for(let r=0;r<i;r++)for(let i=0;i<n;i++)u[d(i,t,r)]=e.at(i,t,r);let f=(e,t,a)=>e>=0&&t>=0&&a>=0&&e<n&&t<r&&a<i&&u[d(e,t,a)]!==null,p=[],m=[],h=[],g=[],_=new qn;for(let e=0;e<r;e++)for(let t=0;t<i;t++)for(let r=0;r<n;r++){let n=u[d(r,e,t)];if(n!=null){_.setHex(n);for(let n of xl){if(f(r+n.dir[0],e+n.dir[1],t+n.dir[2]))continue;let i=p.length/3;for(let[i,o,u]of n.corners)p.push((r+i+s)*a,(e+o+c)*a,(t+u+l)*a),m.push(n.dir[0],n.dir[1],n.dir[2]),h.push(_.r,_.g,_.b);g.push(i,i+1,i+2,i,i+2,i+3)}}}let v=new fr;return v.setAttribute(`position`,new ir(p,3)),v.setAttribute(`normal`,new ir(m,3)),v.setAttribute(`color`,new ir(h,3)),v.setIndex(g),v.computeBoundingSphere(),v}function Cl(e={}){return new Ui({vertexColors:!0,roughness:1,metalness:0,...e})}function wl(e,t,n={}){let r=Math.ceil(e)*2,i=r/2;return Sl({size:[r,r,r],at(n,r,a){let o=n+.5-i,s=r+.5-i,c=a+.5-i,l=Math.sqrt(o*o+s*s+c*c);return l>e?null:typeof t==`function`?t(n,r,a,l/e):t}},n)}function Tl(e){let{layers:t,palette:n,axis:r=`x`}=e;if(t.length===0)throw Error(`voxelModel needs at least one slice`);let i=t[0].length,a=t[0][0]?.length??0;for(let e of t){if(e.length!==i)throw Error(`every slice needs the same row count`);for(let t of e)if(t.length!==a)throw Error(`every row needs the same length`)}let o=(e,r,i)=>{let a=t[e][r][i],o=n[a];return o===void 0?null:o};return Sl({size:r===`x`?[t.length,i,a]:r===`z`?[a,i,t.length]:[a,t.length,i],at(e,t,n){return r===`x`?o(e,i-1-t,n):r===`z`?o(n,i-1-t,e):o(t,n,e)}},e)}var El=(e,t,n)=>Math.min(n,Math.max(t,e)),U=e=>El(e,0,1),W=(e,t,n)=>e+(t-e)*n,G=e=>{let t=U(e);return t*t*(3-2*t)},Dl=e=>{let t=U(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2};function Ol(e){let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function kl(e,t,n=G){if(t.length===0)return 0;if(e<=t[0][0])return t[0][1];for(let r=0;r<t.length-1;r++){let i=t[r],a=t[r+1];if(e<=a[0]){let t=a[0]===i[0]?1:(e-i[0])/(a[0]-i[0]);return W(i[1],a[1],n(t))}}return t[t.length-1][1]}function Al(e,t,n=G){if(t.length===0)return[0,0,0];if(e<=t[0][0])return t[0][1];for(let r=0;r<t.length-1;r++){let i=t[r],a=t[r+1];if(e<=a[0]){let t=n(a[0]===i[0]?1:(e-i[0])/(a[0]-i[0]));return[W(i[1][0],a[1][0],t),W(i[1][1],a[1][1],t),W(i[1][2],a[1][2],t)]}}return t[t.length-1][1]}function K(e,t={}){return new Ui({color:e,roughness:.88,metalness:.02,...t})}function q(e,t={}){return new Ui({color:e,roughness:.42,metalness:.72,...t})}function jl(e,t=1.6,n){return new Ui({color:n??e,emissive:e,emissiveIntensity:t,roughness:.5,metalness:0})}function Ml(e={}){return Cl({roughness:.86,metalness:.04,...e})}function J(e,t,n,r,i,a,o,s,c={}){let l=new B(new Er(t,n,r),s);return l.position.set(i,a,o),c.rx&&(l.rotation.x=c.rx),c.ry&&(l.rotation.y=c.ry),c.rz&&(l.rotation.z=c.rz),l.castShadow=c.cast??!1,l.receiveShadow=c.receive??!1,c.name&&(l.name=c.name),c.order!==void 0&&(l.renderOrder=c.order),e.add(l),l}function Nl(e,t,n,r,i,a,o,s={}){let c=new B(new Hi(t,n),o);return c.position.set(r,i,a),s.rx&&(c.rotation.x=s.rx),s.ry&&(c.rotation.y=s.ry),s.rz&&(c.rotation.z=s.rz),s.name&&(c.name=s.name),s.order!==void 0&&(c.renderOrder=s.order),e.add(c),c}var Pl=`"Noto Serif SC", "Source Han Serif SC", "Songti SC", "SimSun", "Noto Sans CJK SC", "Microsoft YaHei", serif`,Fl=`"Noto Sans SC", "Source Han Sans SC", "PingFang SC", "Microsoft YaHei", ui-sans-serif, sans-serif`,Il=`"SFMono-Regular", "DejaVu Sans Mono", ui-monospace, monospace`;function Ll(t,n,i,a={}){let s=document.createElement(`canvas`);s.width=t,s.height=n;let l=s.getContext(`2d`);l.imageSmoothingEnabled=!(a.nearest??!1),i(l,t,n);let u=new zi(s);return u.colorSpace=a.colorSpace??`srgb`,a.nearest?(u.magFilter=r,u.minFilter=r,u.generateMipmaps=!1):(u.magFilter=o,u.minFilter=c,u.generateMipmaps=!0),a.repeat&&(u.wrapS=e,u.wrapT=e,u.repeat.set(a.repeat[0],a.repeat[1])),u.needsUpdate=!0,u}function Rl(e,t,n,r=[1,1]){let i=Ll(t,t,n,{nearest:!0,repeat:r});return i.name=e,i}function zl(e,t,n){return Rl(`brick-${e}-${t}-${n}`,64,(r,i)=>{let a=Ol(11);r.fillStyle=n,r.fillRect(0,0,i,i);for(let n=0;n<i/8;n++){let o=n%2==0?0:-16/2;for(let s=-1;s<i/16+1;s++){let i=s*16+o+1,c=n*8+1;r.fillStyle=a()>.55?t:e,r.fillRect(i,c,14,6),r.fillStyle=`rgba(0,0,0,0.12)`,r.fillRect(i,c+8-3,14,2),a()>.7&&(r.fillStyle=`rgba(255,255,255,0.06)`,r.fillRect(i+2,c+1,5,2))}}})}function Bl(e,t,n){return Rl(`wood-${e}-${t}-${n}`,64,(r,i)=>{let a=Ol(23);r.fillStyle=e,r.fillRect(0,0,i,i);for(let e=0;e<26;e++){r.fillStyle=a()>.5?t:n;let e=Math.floor(a()*i),o=Math.floor(a()*i),s=10+Math.floor(a()*44);r.globalAlpha=.25+a()*.3,r.fillRect(o,e,s,1),o+s>i&&r.fillRect(0,e,o+s-i,1)}r.globalAlpha=1;for(let e=0;e<i;e+=16)r.fillStyle=`rgba(0,0,0,0.28)`,r.fillRect(e,0,1,i)})}function Vl(e,t,n){return Rl(`stone-${e}-${t}-${n}`,64,(r,i)=>{let a=Ol(37);r.fillStyle=e,r.fillRect(0,0,i,i);for(let e=0;e<90;e++)r.fillStyle=a()>.55?t:n,r.globalAlpha=.18+a()*.3,r.fillRect(Math.floor(a()*i),Math.floor(a()*i),2+Math.floor(a()*6),1+Math.floor(a()*3));r.globalAlpha=1,r.fillStyle=n,r.fillRect(0,31,i,1),r.fillRect(0,63,i,1),r.fillRect(31,0,1,32),r.fillRect(63,32,1,32),r.fillStyle=t,r.fillRect(1,1,30,1),r.fillRect(33,33,30,1)})}function Hl(e,t,n){return Rl(`metalpanel-${e}-${t}-${n}`,64,(r,i)=>{let a=Ol(53);r.fillStyle=e,r.fillRect(0,0,i,i);for(let e=0;e<40;e++)r.fillStyle=a()>.5?n:t,r.globalAlpha=.08+a()*.12,r.fillRect(Math.floor(a()*i),Math.floor(a()*i),2,14+Math.floor(a()*30));r.globalAlpha=1,r.fillStyle=t;for(let e=0;e<i;e+=16)r.fillRect(e,0,1,i),r.fillRect(0,e,i,1);r.fillStyle=n;for(let e=0;e<i;e+=16)r.globalAlpha=.4,r.fillRect(e+1,1,14,1);r.globalAlpha=1})}function Ul(t,n,r){let i=t.clone();return i.wrapS=e,i.wrapT=e,i.repeat.set(n,r),i.needsUpdate=!0,i}function Wl(e,t,n={}){return new Ui({map:Ul(e,t[0],t[1]),roughness:.92,metalness:0,...n})}var Gl=new Map;function Kl(e,t,n=128){let r=`${e}|${t}|${n}`,i=Gl.get(r);if(i)return i;let a=Ll(n,n,(n,r,i)=>{let a=n.createRadialGradient(r/2,i/2,0,r/2,i/2,r/2);a.addColorStop(0,e),a.addColorStop(.35,e),a.addColorStop(.72,t),a.addColorStop(1,`rgba(0,0,0,0)`),n.fillStyle=a,n.fillRect(0,0,r,i)});return Gl.set(r,a),a}function ql(e=`#ffffff`){return Ll(64,256,(t,n,r)=>{let i=t.createLinearGradient(0,0,0,r);i.addColorStop(0,`rgba(255,255,255,0)`),i.addColorStop(.55,`rgba(255,255,255,0.65)`),i.addColorStop(.9,`rgba(255,255,255,1)`),i.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=i,t.fillRect(n*.32,0,n*.36,r);let a=t.createLinearGradient(n*.3,0,n*.7,0);a.addColorStop(0,`rgba(255,255,255,0)`),a.addColorStop(.5,e),a.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=a,t.globalAlpha=.5,t.fillRect(0,r*.55,n,r*.45),t.globalAlpha=1})}function Y(e,t,n,r,i,a,o=.8,s={}){let c=typeof i==`number`?`#${i.toString(16).padStart(6,`0`)}`:i,l=new fi(new Qr({map:s.tex??Kl(`rgba(255,255,255,0.95)`,`rgba(255,255,255,0.18)`),color:new qn(c),transparent:!0,opacity:o,blending:s.blending??2,depthWrite:s.depthWrite??!1,depthTest:s.depthTest??!0,toneMapped:!1}));return l.position.set(t,n,r),l.scale.set(a*(s.sx??1),a*(s.sy??1),1),s.order!==void 0&&(l.renderOrder=s.order),e.add(l),l}function Jl(e,t=!0){return Ll(64,256,(n,r,i)=>{let a=t?n.createLinearGradient(0,0,0,i):n.createLinearGradient(0,0,r,0);for(let[t,n]of e)a.addColorStop(t,n);n.fillStyle=a,n.fillRect(0,0,r,i)})}function Yl(e,t,n,r){for(let t of r){let n=t.font===`sans`?Fl:t.font===`mono`?Il:Pl,r=t.size??28;e.font=`${t.weight??500} ${r}px ${n}`,e.textAlign=t.align??`left`,e.textBaseline=`middle`,e.globalAlpha=t.alpha??1,e.fillStyle=t.color??`#f4ead8`,t.spacing&&`letterSpacing`in e?e.letterSpacing=`${t.spacing}px`:t.spacing,e.fillText(t.text,t.x??24,t.y??40),`letterSpacing`in e&&(e.letterSpacing=`0px`)}e.globalAlpha=1}function Xl(e,t,n,r={}){return Ll(e,t,(e,t,i)=>{if(e.fillStyle=r.bg??`#07111c`,e.fillRect(0,0,t,i),r.grid){e.strokeStyle=`rgba(110,200,255,0.12)`,e.lineWidth=1;for(let n=0;n<t;n+=32)e.beginPath(),e.moveTo(n,0),e.lineTo(n,i),e.stroke();for(let n=0;n<i;n+=32)e.beginPath(),e.moveTo(0,n),e.lineTo(t,n),e.stroke()}r.accent&&(e.fillStyle=r.accent,e.fillRect(0,0,7,i)),Yl(e,t,i,n),r.border&&(e.strokeStyle=r.border,e.lineWidth=4,e.strokeRect(2,2,t-4,i-4))},{nearest:r.nearest??!1})}var Zl=null,Ql=4.08;function $l(){return Zl||(Zl=wl(46,(e,t,n,r)=>{let i=(e+.5-46)/46,a=(t+.5-46)/46,o=(n+.5-46)/46,s=Math.abs(a),c=Math.sin(i*7.1+1.3)*Math.cos(o*5.3-.6)+.55*Math.sin(i*13.7+o*9.1+2.2)+.35*Math.cos(a*11.3+i*4.2),l=Math.sin(i*15.2+a*6.4+.4)*Math.cos(o*12.1-a*4.8)+.45*Math.sin((i+o)*21.7+1.8);return s>.87+.05*Math.sin(i*9+o*7)?14477548:l>.7&&s<.84?l>.98?15922675:13819876:c>.22?s<.3&&c<.45?5143107:c>.98?11901547:c>.68?6718026:3958338:c>-.12?1731989:c>-.52?1002108:r>.94?1858962:667484},{voxel:4.08/46}),Zl)}function eu(e,t={}){let n=new Ui({vertexColors:!0,roughness:.94,metalness:0,emissive:new qn(t.emissive??529442),emissiveIntensity:t.emissiveIntensity??.7}),r=new B($l(),n),i=e/Ql;return r.scale.setScalar(i),r}function tu(e,t,n=[0,0,0]){let r=new V;r.position.set(...n);let i=new Qr({map:Kl(`rgba(90,170,255,0.55)`,`rgba(40,110,220,0.22)`,128),color:6465791,transparent:!0,opacity:.62,blending:2,depthWrite:!1,toneMapped:!1}),a=new fi(i);a.scale.setScalar(t*2.28),r.add(a);let o=i.clone();o.opacity=.22;let s=new fi(o);return s.scale.setScalar(t*2.72),r.add(s),e.add(r),r}function nu(e,t,n=14,r=`#ffc77a`){let i=new V;i.position.set(...t);let a=new fi(new Qr({map:Kl(`rgba(255,246,222,0.96)`,`rgba(255,200,130,0.8)`,128),color:16771528,transparent:!0,opacity:1,blending:2,depthWrite:!1,depthTest:!0,toneMapped:!1}));a.scale.setScalar(n),i.add(a);let o=new fi(new Qr({map:Kl(r,`rgba(255,150,80,0.3)`,128),color:16757350,transparent:!0,opacity:.42,blending:2,depthWrite:!1,depthTest:!0,toneMapped:!1}));return o.scale.setScalar(n*3.4),i.add(o),e.add(i),i}var ru=null;function iu(e=7,t=1500){if(!ru){let n=Ol(e),r=new Float32Array(t*3),i=new Float32Array(t*3),a=[[1,1,1],[.78,.87,1],[1,.92,.78],[.68,.8,1],[1,.82,.66]];for(let e=0;e<t;e++){let t=n()*2-1,o=n()*Math.PI*2,s=Math.sqrt(1-t*t),c=220+n()*60;r[e*3]=Math.cos(o)*s*c,r[e*3+1]=t*c,r[e*3+2]=Math.sin(o)*s*c-40;let l=a[Math.floor(n()*a.length)],u=.5+n()*.5;i[e*3]=l[0]*u,i[e*3+1]=l[1]*u,i[e*3+2]=l[2]*u}let o=new fr;o.setAttribute(`position`,new tr(r,3)),o.setAttribute(`color`,new tr(i,3)),ru={geo:o,mat:new Mi({size:1.55,sizeAttenuation:!1,vertexColors:!0,transparent:!0,opacity:.92,depthWrite:!1,toneMapped:!1})}}let n=new Li(ru.geo,ru.mat);return n.frustumCulled=!1,n.renderOrder=-5,n}function au(e,t,n,r=.05){let i=e*2+1;return Sl({size:[i,t,i],at(t,r,i){let a=t-e,o=i-e,s=Math.hypot(a,o);return s>e+.15?null:n(t,r,i,s)}},{voxel:r,anchor:`center`})}var ou=null;function su(){return ou||(ou=[[3617326,4932412,2762276,7629406,1512724],[5919563,7893094,4077876,10195074,2894118],[3947067,5591116,2631465,9076079,1645084],[4865845,6706500,3222052,10849122,2104087],[6974062,9078658,4671308,12761253,3092532],[8535853,10178869,5909537,13141065,3939607]].map((e,t)=>{let n=t*4.37+1.7;return wl(4,(t,r,i,a)=>{let o=Math.abs(Math.sin(t*12.9898+r*78.233+i*37.719+n)*43758.5453)%1;if(a>.78+.16*Math.sin(t*1.9+n)+.12*Math.cos(r*2.2+n*1.3))return null;let s=Math.abs(Math.sin(t*3.1+n)+Math.cos(r*2.7+n*2.1)+Math.sin(i*3.7+n));return o>.86?e[3]:s>1.75?e[1]:s<.55?e[2]:o<.1?e[4]:e[0]},{voxel:.088})}),ou)}function cu(e,t,n={}){let r=su(),i=new B(r[(e%r.length+r.length)%r.length],new Ui({vertexColors:!0,roughness:n.rough??.74,metalness:n.metal??.25,color:n.color??16777215}));return i.scale.setScalar(t),i}function lu(e=16773583){let t=new Zn({map:ql(`#ffffff`),color:e,transparent:!0,opacity:0,blending:2,depthWrite:!1,side:2,toneMapped:!1}),n=new B(new Hi(.5,5.5),t);return n.renderOrder=2,n}function uu(e,t,n,r){t.visible=!0,e.scene.background=new qn(n),e.scene.fog=r??null}function du(e){e.visible=!1}function fu(e,t,n,r=38,i=0){let a=e.camera;a.fov=r,a.position.set(t[0],t[1],t[2]),a.up.set(0,1,0),a.lookAt(n[0],n[1],n[2]),i!==0&&a.rotateZ(i),a.updateProjectionMatrix()}function pu(e,t,n){let r=new xa(t,n);return e.add(r),r}function mu(e,t,n,r,i=[0,0,0],a){let o=new ba(t,n);return o.position.set(r[0],r[1],r[2]),o.target.position.set(i[0],i[1],i[2]),e.add(o),e.add(o.target),a&&(o.castShadow=!0,o.shadow.mapSize.set(a.mapSize??1024,a.mapSize??1024),o.shadow.camera.near=a.near??.5,o.shadow.camera.far=a.far??30,o.shadow.camera.left=a.left??-8,o.shadow.camera.right=a.right??8,o.shadow.camera.top=a.top??8,o.shadow.camera.bottom=a.bottom??-8,o.shadow.bias=-.0012,o.shadow.normalBias=.02),o}function hu(e,t,n,r,i=14,a=2){let o=new _a(t,n,i,a);return o.position.set(r[0],r[1],r[2]),e.add(o),o}function gu(e,t,n,r,i,a=.6,o=.6,s=16,c=!1){let l=new fa(t,n,s,a,o,2);return l.position.set(r[0],r[1],r[2]),l.target.position.set(i[0],i[1],i[2]),e.add(l),e.add(l.target),c&&(l.castShadow=!0,l.shadow.mapSize.set(1024,1024),l.shadow.bias=-.002,l.shadow.normalBias=.02,l.shadow.camera.near=.5,l.shadow.camera.far=s),l}function _u(e,t,n,r){let i=1-r,a=i*i,o=2*i*r,s=r*r;return[e[0]*a+t[0]*o+n[0]*s,e[1]*a+t[1]*o+n[1]*s,e[2]*a+t[2]*o+n[2]*s]}function vu(e,t,n,r,i,a){if(t<=0||t>=1){e.visible=!1;return}e.visible=!0;let o=Dl(t);e.position.set(n[0]+r[0]*i*(o-.5),n[1]+r[1]*i*(o-.5),-8),e.rotation.z=a;let s=e.material;s.opacity=Math.sin(Math.PI*U(t))**1.25*.95;let c=.65+Math.sin(Math.PI*t)*.55;e.scale.set(c,.8+Math.sin(Math.PI*t)*.9,1)}function yu(e){let t=new V;t.name=`world:title`,t.visible=!1,e.scene.add(t);let n=Jl([[0,`#010207`],[.45,`#040915`],[.76,`#0a1828`],[1,`#152c3c`]]),r=new B(new Hi(100,56),new Zn({map:n,depthWrite:!1,toneMapped:!1}));r.position.set(0,0,-46),r.renderOrder=-10,t.add(r),Y(t,-19,6,-38,1916808,46,.28,{depthTest:!1,order:-9,sx:1.5,sy:.9}),Y(t,17,11,-39,4861047,40,.22,{depthTest:!1,order:-9,sx:1.4,sy:.75}),Y(t,-26,-10,-37,1526630,34,.2,{depthTest:!1,order:-9,sx:1.5,sy:.7}),Y(t,6,-13,-36,8015669,26,.16,{depthTest:!1,order:-9,sx:1.8,sy:.6}),t.add(iu(7,1900)),nu(t,[-17,-7.5,-33],5.8).scale.setScalar(1.35),pu(t,2569034,.9),mu(t,16761210,3.1,[-8,-4,9],[2.8,-1.4,0]),mu(t,5998297,1.6,[8,5,4],[2.8,-1.4,0]);let i=new V;i.position.set(3.55,-1.5,-.2),i.rotation.set(.25,.5,-.2),t.add(i);let a=cu(0,3,{rough:.58,metal:.42});a.castShadow=!1,i.add(a),Y(t,3.55,-1.5,-1.1,4025512,7.5,.25,{depthTest:!0,order:-1});let o=cu(3,.72,{rough:.7,metal:.2});o.position.set(-3.9,1.55,-3),t.add(o);let s=cu(5,.42,{rough:.75,metal:.15});s.position.set(-1.9,-2.1,-2),t.add(s);let c=new fr,l=Ol(19),u=new Float32Array(270);for(let e=0;e<90;e++)u[e*3]=(l()-.5)*18,u[e*3+1]=(l()-.5)*10,u[e*3+2]=-6+l()*5;c.setAttribute(`position`,new tr(u,3));let d=new Li(c,new Mi({color:13483426,size:.035,sizeAttenuation:!0,transparent:!0,opacity:.42,depthWrite:!1,blending:2,toneMapped:!1,map:Kl(`rgba(255,255,255,0.85)`,`rgba(255,255,255,0.05)`,64)}));t.add(d);let f=lu(16773327),p=lu(14674687),m=lu(16769213);return t.add(f,p,m),Ll(256,256,(e,t,n)=>{let r=e.createRadialGradient(t/2,n/2,10,t/2,n/2,t/2);r.addColorStop(0,`rgba(7,12,20,0.0)`),r.addColorStop(.7,`rgba(3,6,12,0.2)`),r.addColorStop(1,`rgba(0,0,0,0.55)`),e.fillStyle=r,e.fillRect(0,0,t,n)}),[{id:`title`,start:0,end:13,enter:()=>{uu(e,t,66055),fu(e,[0,.15,10.8],[0,0,0],35)},update:({localTime:t,time:n})=>{fu(e,[Math.sin(n*.14)*.32,.15+Math.cos(n*.11)*.1,10.8-t*.1],[.2,-.05,0],35),i.rotation.y=.5+t*.11,i.rotation.x=.25+Math.sin(t*.23)*.12,i.rotation.z=-.2+Math.cos(t*.17)*.08,o.rotation.y=t*.3,o.rotation.x=t*.17,o.position.y=1.55+Math.sin(t*.4)*.14,s.rotation.y=-t*.4,s.position.x=-1.9+Math.sin(t*.25)*.2,d.rotation.z=t*.008,d.position.y=Math.sin(t*.15)*.15;let r=(t-2)/1.35;vu(f,r,[1.5,5],[-.86,-.5],17,2.1);let a=(t-7.7)/1.05;vu(p,a,[-2,6],[-.8,-.6],15,2.2);let c=(t-10.6)/1.1;vu(m,c,[5,3.8],[-.9,-.42],14,2),.75+.25*G(U(t/4)),i.position.y=-1.5+Math.sin(t*.32)*.07,i.children[0].material},leave:()=>du(t)}]}var X=`head`,Z=`torso`,bu=`armR`,xu=`armL`,Su=`legR`,Cu=`legL`,wu=[`head`,`torso`,`armR`,`armL`,`legR`,`legL`],Tu=[`front`,`back`,`left`,`right`];function Eu(e,t){for(let n of wu)e.fill(n,`all`,t)}function Du(e,t){e.fill(X,`top`,t.hair),e.fill(X,`back`,t.hair);for(let n of[`left`,`right`])e.fill(X,n,t.skin),e.rect(X,n,0,0,8,2,t.hair),e.rect(X,n,0,2,2,4,t.hair),e.rect(X,n,6,2,2,4,t.hair),e.px(X,n,1,2,t.hairShade),e.px(X,n,6,2,t.hairShade),e.px(X,n,0,6,t.hairShade),e.px(X,n,7,6,t.hairShade),e.px(X,n,1,6,t.hairShade),e.rect(X,n,3,3,2,2,t.skinShade),e.px(X,n,4,4,t.skin),e.px(X,n,3,5,t.skinShade),e.rect(X,n,2,7,4,1,t.jaw??t.skinShade);if(e.rect(X,`back`,0,6,8,2,t.skinShade),e.rect(X,`front`,0,0,8,1,t.hair),e.px(X,`front`,0,1,t.hair),e.px(X,`front`,7,1,t.hair),(t.hairline??0)>0&&(e.px(X,`front`,1,1,t.hairShade),e.px(X,`front`,6,1,t.hairShade)),e.rect(X,`front`,1,2,2,1,t.brow),e.rect(X,`front`,5,2,2,1,t.brow),e.rect(X,`front`,1,3,2,1,t.eyeWhite),e.rect(X,`front`,5,3,2,1,t.eyeWhite),e.px(X,`front`,2,3,t.eye),e.px(X,`front`,5,3,t.eye),e.px(X,`front`,3,4,t.skinShade),e.px(X,`front`,4,4,t.skinShade),e.px(X,`front`,3,5,t.skinShade),e.px(X,`front`,0,5,t.skinShade),e.px(X,`front`,7,5,t.skinShade),e.rect(X,`front`,0,7,8,1,t.jaw??t.skinShade),e.rect(X,`front`,2,6,4,1,t.mouth),t.smile?(e.px(X,`front`,1,5,t.mouth),e.px(X,`front`,6,5,t.mouth)):(e.px(X,`front`,1,6,t.skinShade),e.px(X,`front`,6,6,t.skinShade)),t.mustache&&(e.rect(X,`front`,2,5,4,1,t.mustache),e.px(X,`front`,1,5,t.mustache),e.px(X,`front`,6,5,t.mustache)),t.age&&(e.px(X,`front`,0,4,t.skinShade),e.px(X,`front`,7,4,t.skinShade),e.px(X,`front`,1,1,t.skinShade),e.px(X,`front`,6,1,t.skinShade),t.age>1&&(e.px(X,`front`,3,1,t.skinShade),e.px(X,`front`,4,1,t.skinShade))),t.glasses){let n=`#3a2a1b`;e.px(X,`front`,1,4,n),e.px(X,`front`,2,4,n),e.px(X,`front`,5,4,n),e.px(X,`front`,6,4,n),e.px(X,`front`,0,3,n),e.px(X,`front`,7,3,n),e.px(X,`front`,3,3,n),e.px(X,`front`,4,3,n),e.px(X,`front`,1,3,`#c7d7d9`),e.px(X,`front`,6,3,`#c7d7d9`),e.px(X,`front`,2,3,t.eye),e.px(X,`front`,5,3,t.eye)}if(t.goggles){let t=`#22282c`;e.rect(X,`front`,0,2,3,1,t),e.rect(X,`front`,5,2,3,1,t),e.px(X,`front`,0,4,t),e.px(X,`front`,1,4,t),e.px(X,`front`,2,4,t),e.px(X,`front`,5,4,t),e.px(X,`front`,6,4,t),e.px(X,`front`,7,4,t),e.px(X,`front`,3,3,t),e.px(X,`front`,4,3,t);for(let t of[1,2,5,6])e.px(X,`front`,t,3,t===1||t===6?`#9fd3d6`:`#c8eceb`);e.px(X,`front`,2,3,`#233238`),e.px(X,`front`,5,3,`#233238`),e.px(X,`front`,1,3,`#d9f3f1`),e.px(X,`front`,6,3,`#d9f3f1`)}}var Ou=new Map,ku=[{key:`zhang`,skin:`#c8946d`,skinShade:`#a67856`,hair:`#18191c`,hairShade:`#101114`,brow:`#151515`,eye:`#1d1a17`,eyeWhite:`#ece6da`,mouth:`#8b5748`,jaw:`#b68460`,seed:3},{key:`zhangGoggles`,skin:`#c8946d`,skinShade:`#a67856`,hair:`#18191c`,hairShade:`#101114`,brow:`#151515`,eye:`#1d1a17`,eyeWhite:`#ece6da`,mouth:`#8b5748`,jaw:`#b68460`,goggles:!0,seed:3},{key:`collector`,skin:`#d4a57f`,skinShade:`#b18561`,hair:`#6d6862`,hairShade:`#918b83`,brow:`#5b5045`,eye:`#2a2118`,eyeWhite:`#f0e8d8`,mouth:`#8e5345`,jaw:`#b98b68`,smile:!0,glasses:!0,age:1,hairline:1,seed:7},{key:`chang`,skin:`#bd8a64`,skinShade:`#9a6d4e`,hair:`#8a8b8d`,hairShade:`#b9babb`,brow:`#6c6d70`,eye:`#211c18`,eyeWhite:`#e8e1d4`,mouth:`#7d4b3e`,jaw:`#a77858`,mustache:`#9a9b9d`,age:2,hairline:1,seed:13},{key:`crowdA`,skin:`#d0a07a`,skinShade:`#ad8160`,hair:`#26201c`,hairShade:`#1a1512`,brow:`#1d1814`,eye:`#1f1a17`,eyeWhite:`#eee8dc`,mouth:`#8f5a4c`,jaw:`#ba8a67`,seed:21},{key:`crowdB`,skin:`#b9815c`,skinShade:`#956545`,hair:`#171614`,hairShade:`#0f0e0d`,brow:`#141210`,eye:`#1a1512`,eyeWhite:`#e9e2d6`,mouth:`#7f4c3f`,jaw:`#a57150`,seed:27},{key:`crowdC`,skin:`#e0b28c`,skinShade:`#bd9069`,hair:`#4a3a2d`,hairShade:`#33271e`,brow:`#3d2e22`,eye:`#27201b`,eyeWhite:`#f1ebdf`,mouth:`#996253`,jaw:`#c99a74`,smile:!0,seed:31},{key:`crowdD`,skin:`#a97450`,skinShade:`#855737`,hair:`#121212`,hairShade:`#0b0b0c`,brow:`#111111`,eye:`#171412`,eyeWhite:`#e5dfd2`,mouth:`#744439`,jaw:`#966443`,seed:37}];function Au(e){let t=Ou.get(e.key);if(t)return t;let n=dl(t=>{Eu(t,e.skin),Du(t,e),t.grain(X,`all`,.035,e.seed+1),t.grain(Z,`all`,.04,e.seed+2),t.grain(bu,`all`,.045,e.seed+3),t.grain(xu,`all`,.045,e.seed+4),t.grain(Su,`all`,.04,e.seed+5),t.grain(Cu,`all`,.04,e.seed+6);for(let n of[bu,xu])t.rect(n,`front`,0,10,4,2,e.skinShade),t.rect(n,`back`,0,10,4,2,e.skinShade)});return Ou.set(e.key,n.texture),n.texture}for(let e of ku)Au(e);var ju=new Map;function Mu(e,t){let n=ju.get(e);if(n)return n;let r=dl(t,{transparent:!0});return ju.set(e,r.texture),r.texture}function Nu(e,t){for(let n of wu)e.fill(n,`all`,t)}function Pu(e,t,n,r){for(let i of[Su,Cu]){e.fill(i,`all`,t),e.fill(i,`front`,r),e.fill(i,`back`,r),e.fill(i,`left`,r),e.fill(i,`right`,r);for(let t of[`front`,`back`,`left`,`right`])e.rect(i,t,0,9,4,3,n);e.rect(i,`front`,0,11,4,1,`#0e0f11`),e.rect(i,`front`,1,3,2,1,r)}}function Fu(e,t,n,r,i={}){e.fill(Z,`all`,t),e.fill(Z,`back`,n),e.fill(Z,`left`,n),e.fill(Z,`right`,n),e.rect(Z,`front`,0,0,8,1,n),e.rect(Z,`front`,1,0,2,2,n),e.rect(Z,`front`,5,0,2,2,n),e.rect(Z,`front`,3,0,2,2,i.coat?r:`#d8d1c2`),i.tabs&&(e.rect(Z,`front`,1,0,2,1,i.tabs),e.rect(Z,`front`,5,0,2,1,i.tabs)),e.rect(Z,`front`,3,2,1,10,n);let a=i.doubleBreasted?[3,5,7,9]:[3,6,9];for(let t of a)for(let n of i.doubleBreasted?[2,5]:[4])e.px(Z,`front`,n,t,i.buckle??`#c9a25a`);if(i.coat&&(e.rect(Z,`front`,1,2,1,4,n),e.rect(Z,`front`,6,2,1,4,n),e.rect(Z,`front`,1,7,2,2,n),e.rect(Z,`front`,5,7,2,2,n),e.px(Z,`front`,1,7,a[0]===void 0?t:`#9c8457`)),i.strip&&(e.rect(Z,`front`,0,6,8,1,i.strip),e.rect(Z,`back`,0,6,8,1,i.strip)),i.ribbons){let t=[`#b4473a`,`#d5a94b`,`#3d7f9c`,`#6c8e54`,`#c9c1a8`,`#8e5a9c`];for(let n=0;n<6;n++)e.px(Z,`front`,1+n%3,4+Math.floor(n/3),t[n]);e.px(Z,`front`,6,2,`#d5b25e`),e.px(Z,`front`,6,3,`#d5b25e`)}i.belt&&(e.rect(Z,`front`,0,8,8,1,i.belt),e.rect(Z,`back`,0,8,8,1,i.belt),e.rect(Z,`left`,0,8,4,1,i.belt),e.rect(Z,`right`,0,8,4,1,i.belt),e.rect(Z,`front`,3,8,2,1,`#b58c4a`)),e.rect(Z,`top`,0,0,8,4,n),e.rect(Z,`top`,0,1,2,1,`#c9a25a`),e.rect(Z,`top`,6,1,2,1,`#c9a25a`),e.rect(Z,`back`,3,2,1,8,t)}function Iu(e,t,n,r,i){for(let a of[bu,xu]){e.fill(a,`all`,t),e.fill(a,`left`,n),e.fill(a,`right`,n);for(let t of[`front`,`back`])e.rect(a,t,0,0,4,1,n),e.rect(a,t,0,10,4,2,r),e.rect(a,t,0,3,4,1,i??n)}}Mu(`zhangOvercoat`,e=>{Fu(e,`#28323b`,`#1a2229`,`#394653`,{coat:!0,belt:`#12171c`,buckle:`#b58c4a`}),Iu(e,`#28323b`,`#1a2229`,`#13191f`,`#3d4b59`),Pu(e,`#202830`,`#101214`,`#161c22`),e.grain(Z,`all`,.05,11),e.grain(bu,`all`,.05,12),e.grain(xu,`all`,.05,13)}),Mu(`zhangUniform`,e=>{Fu(e,`#192943`,`#101b2e`,`#263b5d`,{doubleBreasted:!0,belt:`#0b0e14`,ribbons:!0,tabs:`#b1473f`}),Iu(e,`#192943`,`#101b2e`,`#0c121d`,`#c9a25a`),e.rect(bu,`front`,0,1,1,2,`#c9a25a`),e.rect(xu,`front`,0,1,1,2,`#c9a25a`),Pu(e,`#151f31`,`#0c0d10`,`#0d1422`),e.grain(Z,`all`,.04,21)}),Mu(`zhangWork`,e=>{Fu(e,`#27525a`,`#17343b`,`#346b73`,{strip:`#c7d7d5`}),e.rect(Z,`front`,1,3,2,2,`#17343b`),e.rect(Z,`front`,4,2,2,1,`#d8a84e`),e.rect(Z,`front`,5,8,2,2,`#17343b`),Iu(e,`#27525a`,`#17343b`,`#1c2a2e`,`#c7d7d5`),Pu(e,`#252c33`,`#3a2a1d`,`#1b2126`),e.grain(Z,`all`,.045,31),e.grain(bu,`all`,.045,32)}),Mu(`zhangBasement`,e=>{Fu(e,`#3a3c31`,`#282a22`,`#4b4e3f`,{coat:!0}),e.rect(Z,`front`,3,1,1,11,`#23252a`),e.rect(Z,`front`,1,2,2,5,`#44473a`),e.rect(Z,`front`,5,2,2,5,`#44473a`),Iu(e,`#2b2d31`,`#202226`,`#1a1c20`,`#393c40`),Pu(e,`#282828`,`#1a1614`,`#1c1c1c`),e.grain(Z,`all`,.05,41),e.grain(bu,`all`,.05,42)}),Mu(`collectorClothes`,e=>{e.fill(Z,`all`,`#8a5731`),e.fill(Z,`left`,`#68401f`),e.fill(Z,`right`,`#68401f`),e.fill(Z,`back`,`#7a4b2a`),e.rect(Z,`front`,3,0,2,8,`#d8cbb0`),e.rect(Z,`front`,3,8,2,4,`#6e4628`),e.rect(Z,`front`,0,0,2,2,`#6e4628`),e.rect(Z,`front`,6,0,2,2,`#6e4628`);for(let t of[2,4,6])e.px(Z,`front`,4,t,`#3d2a1c`);e.rect(Z,`front`,1,7,2,2,`#6e4628`),e.rect(Z,`front`,5,7,2,2,`#6e4628`),e.rect(Z,`front`,0,10,8,2,`#a0663c`),e.rect(Z,`back`,0,10,8,2,`#8b5a33`),e.rect(Z,`top`,0,0,8,4,`#7d4c2b`);for(let t of[bu,xu]){e.fill(t,`all`,`#875530`),e.fill(t,`left`,`#68401f`),e.fill(t,`right`,`#68401f`);for(let n of[`front`,`back`])e.rect(t,n,0,4,4,2,`#5d3a1f`),e.rect(t,n,0,10,4,2,`#6f4627`)}Pu(e,`#3c342c`,`#5b3d29`,`#2c2620`),e.grain(Z,`all`,.055,51),e.grain(bu,`all`,.055,52),e.grain(xu,`all`,.055,53)}),Mu(`changUniform`,e=>{Fu(e,`#142238`,`#0d1626`,`#213553`,{doubleBreasted:!0,belt:`#090c12`,ribbons:!0,tabs:`#a13d36`}),e.rect(Z,`front`,5,1,1,2,`#d9b463`),e.px(Z,`front`,5,2,`#a1342c`);for(let t=0;t<4;t++)e.px(Z,`front`,6-(t>1),3+t,`#d6b061`);Iu(e,`#142238`,`#0d1626`,`#0a101a`,`#d6b061`),e.rect(bu,`front`,0,2,1,3,`#d6b061`),e.rect(xu,`front`,0,2,1,3,`#d6b061`),Pu(e,`#121c2c`,`#0b0c0e`,`#0b121e`),e.grain(Z,`all`,.04,61)});var Lu={zhang:14776882,blue:4095936,teal:4694154,gold:13213770,violet:9072056,red:12080191,steel:7114408},Ru=new Map;function zu(e,t=`opaque`,n=1){let r=typeof e==`number`?e:Lu[e],i=`#${r.toString(16).padStart(6,`0`)}`,a=`suit-${r}-${t}-${n}`,o=Ru.get(a);if(o)return o;let s=n%2==0?`#dedfd9`:`#e6e6df`,c=`#aeb4b4`,l=`#6e767e`;return Mu(a,e=>{Nu(e,s),e.grain(Z,`all`,.04,n*7+1),e.grain(bu,`all`,.045,n*7+2),e.grain(xu,`all`,.045,n*7+3),e.grain(Su,`all`,.05,n*7+4),e.grain(Cu,`all`,.05,n*7+5),e.rect(Z,`front`,0,0,8,1,i),e.rect(Z,`back`,0,0,8,1,i),e.rect(Z,`left`,0,0,4,1,i),e.rect(Z,`right`,0,0,4,1,i),e.rect(Z,`front`,0,1,1,3,i),e.rect(Z,`front`,7,1,1,3,i),e.rect(Z,`front`,1,8,6,1,c),e.rect(Z,`front`,0,10,8,2,l),e.rect(Z,`back`,0,10,8,2,l),e.rect(Z,`back`,1,2,6,6,`#b8bdc0`),e.rect(Z,`back`,2,3,4,1,i),e.rect(Z,`front`,2,3,4,3,`#4b555f`),e.rect(Z,`front`,3,4,1,1,`#7fe6ff`),e.px(Z,`front`,4,4,i),e.px(Z,`front`,4,5,`#ffbe5a`),e.px(Z,`front`,3,5,`#a9d8e6`),e.rect(Z,`front`,2,2,4,1,`#2e363f`),e.px(Z,`front`,6,2,`#7fe6ff`),e.px(Z,`front`,5,7,`#f1e6cf`),e.px(Z,`front`,6,7,`#f1e6cf`),e.rect(Z,`front`,1,6,1,1,`#c74a3e`);for(let t of[bu,xu])for(let n of Tu)e.rect(t,n,0,0,4,1,i),(n===`front`||n===`back`)&&(e.rect(t,n,0,7,4,1,c),e.rect(t,n,0,8,4,2,l),e.rect(t,n,0,10,4,2,`#384047`),e.rect(t,n,1,10,2,1,i));e.rect(bu,`front`,1,3,2,2,`#41546e`),e.rect(xu,`front`,1,3,2,2,`#41546e`);for(let t of[Su,Cu]){for(let n of[`front`,`back`,`left`,`right`])e.rect(t,n,0,5,4,1,c),e.rect(t,n,0,9,4,3,`#454c54`);e.rect(t,`front`,0,11,4,1,`#262b30`),e.rect(t,`front`,1,2,2,2,`#cfd2cc`)}e.rect(Su,`left`,1,3,2,1,i),e.fill(X,`all`,s),e.grain(X,`all`,.025,n*7+8),e.rect(X,`top`,0,2,8,4,i),e.rect(X,`top`,0,0,8,2,`#c5c9c7`),e.rect(X,`back`,0,6,8,2,l),e.rect(X,`left`,0,7,8,1,l),e.rect(X,`right`,0,7,8,1,l),e.rect(X,`front`,2,0,4,1,`#f4f3ee`),e.px(X,`front`,0,1,l),e.px(X,`front`,7,1,l),e.rect(X,`front`,0,6,8,2,`#d3d5cf`),e.px(X,`front`,0,5,i),e.px(X,`front`,7,5,i),t===`opaque`?(e.rect(X,`front`,1,1,6,6,`#0d1c2c`),e.rect(X,`front`,2,2,2,1,`#2f5d82`),e.rect(X,`front`,4,2,2,2,`#3a719c`),e.rect(X,`front`,2,3,1,2,`#5c9bc0`),e.rect(X,`front`,5,3,1,3,`#1b3852`),e.rect(X,`front`,1,5,2,1,`#132a40`),e.px(X,`front`,3,6,`#69a9cc`)):(e.erase(X,`front`,1,1,6,6),e.rect(X,`front`,1,1,1,1,`#cdd1ce`),e.rect(X,`front`,6,1,1,1,`#cdd1ce`),e.rect(X,`front`,1,6,1,1,`#cdd1ce`),e.rect(X,`front`,6,6,1,1,`#cdd1ce`),t===`cracked`&&(e.rect(X,`front`,3,2,2,4,`#8d1f25`),e.rect(X,`front`,2,3,3,3,`#b3262c`),e.rect(X,`front`,5,4,1,2,`#9b2027`),e.px(X,`front`,1,2,`#c53a3e`),e.px(X,`front`,6,3,`#c53a3e`),e.px(X,`front`,2,6,`#7a161c`),e.rect(X,`front`,2,3,4,1,`#e7ecec`),e.px(X,`front`,4,2,`#f4f7f7`),e.px(X,`front`,4,4,`#3a4a58`),e.rect(X,`front`,5,5,1,1,`#f4f7f7`),e.px(X,`front`,1,4,`#eef2f2`),e.px(X,`front`,6,2,`#eef2f2`),e.px(X,`front`,3,5,`#f4f7f7`),e.rect(X,`front`,2,1,4,1,`#dfe7e8`),e.rect(X,`front`,2,6,4,1,`#dfe7e8`)))})}function Bu(e){let t=ju.get(e);if(!t)throw Error(`Unknown clothes sheet: ${e}`);return t}function Vu(e,t,n={}){let r=Ou.get(e);if(!r)throw Error(`Unknown body sheet: ${e}`);return ml({body:r,clothes:t,heightM:n.heightM??1.8,arm:`classic`,castShadow:n.castShadow??!0})}function Hu(e,t,n,r,i,a={}){let o=Vu(e,zu(t,n,a.seedClothes??1),{heightM:a.heightM??1.8,castShadow:a.castShadow??!1}),s=new B(r,i);return s.castShadow=!1,s.receiveShadow=!1,o.anchors.back.add(s),o}function Uu(t){let n=new V;n.name=`world:hutong`,n.visible=!1,t.scene.add(n);let r=zl(`#5c5f61`,`#6f7273`,`#3f4142`),i=zl(`#44474a`,`#55585b`,`#303234`),a=Vl(`#4f5357`,`#64686c`,`#3a3d40`),o=Bl(`#7a2f22`,`#562018`,`#964231`);Bl(`#3d2b1d`,`#2a1d13`,`#59402b`);let s=Nl(n,8,18,.1,0,3.3,Wl(a,[5,10],{roughness:.88,metalness:.04}),{rx:-Math.PI/2});s.receiveShadow=!0;for(let e=0;e<3;e++)J(n,2.6,.045,.5,0,.024,-3.1+e*.62,Wl(a,[1.5,.4],{roughness:.86}),{receive:!0});let c=Nl(n,70,30,0,10.5,-18,new Zn({map:Jl([[0,`#0a1730`],[.42,`#223757`],[.68,`#6c5560`],[.86,`#b57a5e`],[1,`#dc9a63`]]),depthWrite:!1,toneMapped:!1}));c.renderOrder=-10,Y(n,-10,9.5,-16.5,9071759,20,.3,{depthTest:!1,order:-9,sx:2.4,sy:.45}),Y(n,8,8.4,-16.5,13667950,18,.28,{depthTest:!1,order:-9,sx:2.8,sy:.4});let l=Wl(i,[10,2],{roughness:.94}),u=Wl(r,[10,2.2],{roughness:.94}),d=J(n,.5,3.15,17.5,-3.5,1.575,3.7,l,{receive:!0,cast:!0}),f=J(n,.5,3.5,17.5,3.65,1.75,3.7,u,{receive:!0,cast:!0});d.name=`alley-wall-left`,f.name=`alley-wall-right`,J(n,.14,.5,17.5,-3.2,.25,3.7,Wl(i,[11,.5],{roughness:.95}),{receive:!0}),J(n,.14,.6,17.5,3.35,.3,3.7,Wl(i,[11,.6],{roughness:.95}),{receive:!0});let p=K(2961718,{roughness:.72,metalness:.06}),m=K(4541266,{roughness:.64,metalness:.1});for(let e=0;e<34;e++){let t=-4.3+e*.5;J(n,.82,.11,.42,-3.42,3.2+e%2*.015,t,e%3==0?m:p,{rz:-.24,cast:!1,receive:!1}),J(n,.82,.11,.42,3.57,3.55+e%2*.015,t,e%3==0?m:p,{rz:.24,cast:!1})}J(n,.2,.14,17.4,-3.18,3.35,3.7,m),J(n,.2,.14,17.4,3.33,3.7,3.7,m);let h=Wl(r,[2.6,2.4],{roughness:.94}),g=-4.35;J(n,3.5,3.85,.5,-2.82,1.925,g,h,{receive:!0,cast:!0}),J(n,3.5,3.85,.5,2.82,1.925,g,h,{receive:!0,cast:!0}),J(n,2.35,1.2,.5,0,3.25,g,h,{receive:!0,cast:!0}),J(n,9.4,.55,.16,0,.275,-4.05,Wl(i,[5,.5],{roughness:.95}),{receive:!0});let _=J(n,9.8,.26,1.5,0,4.02,-4.27,K(2435632,{roughness:.8}),{cast:!1});_.receiveShadow=!0;for(let e=0;e<20;e++)J(n,.42,.14,1.35,-4.65+e*.49,4.16,-4.2299999999999995,e%3==0?m:p,{ry:.03*(e%2==0?1:-1),rx:.12});J(n,10.1,.14,.22,0,4.38,-4.77,m,{rx:-.2}),J(n,10.1,.14,.22,0,4.2,-3.6899999999999995,m,{rx:.25}),Wl(o,[.4,2.2],{roughness:.66,metalness:.04});let v=K(5774101,{roughness:.62});J(n,.18,2.95,.26,-1.17,1.5,-4.01,v,{cast:!0}),J(n,.18,2.95,.26,1.17,1.5,-4.01,v,{cast:!0}),J(n,2.7,.2,.3,0,2.94,-4.01,v,{cast:!0}),J(n,2.5,.15,.34,0,2.72,-4.05,K(3477773,{roughness:.7})),J(n,2.34,.1,.42,0,.05,-3.9899999999999998,K(6317162,{roughness:.9}),{receive:!0}),Nl(n,1,.38,0,3.42,-4.087999999999999,new Zn({map:Xl(256,96,[{text:`听雨巷 17`,x:128,y:42,size:40,color:`#e3bb78`,align:`center`,font:`cn`,weight:600,spacing:3},{text:`私家收藏 · 陨石`,x:128,y:76,size:19,color:`#b99a6f`,align:`center`,font:`cn`,weight:400,spacing:2}],{bg:`#21150f`,border:`#8c6a3c`}),toneMapped:!1}));let y=Nl(n,2.5,3.1,0,1.55,-4.8999999999999995,new Zn({map:Ll(128,128,(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`#ffd08a`),r.addColorStop(.45,`#e59a4d`),r.addColorStop(1,`#7d4522`),e.fillStyle=r,e.fillRect(0,0,t,n);let i=e.createRadialGradient(t*.5,n*.38,2,t*.5,n*.38,t*.65);i.addColorStop(0,`rgba(255,244,214,0.95)`),i.addColorStop(1,`rgba(255,170,80,0)`),e.fillStyle=i,e.fillRect(0,0,t,n)}),toneMapped:!1}));y.renderOrder=-1;let b=new Ui({map:(()=>{let t=o.clone();return t.wrapS=e,t.wrapT=e,t.repeat.set(.7,2.4),t.needsUpdate=!0,t})(),roughness:.62,metalness:.04}),x=1.08,S=2.66,C=q(13148250,{roughness:.32});function w(e){let t=new V;t.position.set(e*1.08,.08,-4.05);let r=new V;r.position.x=-e*x*.5,t.add(r),J(r,x,S,.1,0,S/2,0,b,{cast:!0,receive:!0}),J(r,.92,.06,.13,0,2.5,0,K(4134161,{roughness:.6})),J(r,.92,.06,.13,0,.16,0,K(4134161,{roughness:.6})),J(r,.06,2.3400000000000003,.13,-1.08/2+.1,S/2,0,K(4134161,{roughness:.6})),J(r,.06,2.3400000000000003,.13,x/2-.1,S/2,0,K(4134161,{roughness:.6}));for(let e=0;e<3;e++)for(let t=0;t<5;t++)J(r,.055,.055,.05,-1.08/2+.24+e*.3,.45+t*.46,.07,C,{rz:Math.PI/4});let i=new V;return i.position.set(e*-1.08*.32,1.25,.1),J(i,.14,.04,.04,0,.06,0,C),J(i,.035,.16,.035,-.06,0,0,C),J(i,.035,.16,.035,.06,0,0,C),J(i,.14,.035,.035,0,-.08,0,C),r.add(i),n.add(t),t}let T=w(-1),E=w(1);T.rotation.y=-.05,E.rotation.y=.05,J(n,.07,.07,.92,-3.15,2.95,2.25,K(2300435,{roughness:.8})),J(n,.04,.32,.04,-2.76,2.76,2.25,K(1971986,{roughness:.8}));let D=new V;D.position.set(-2.76,2.34,2.25),n.add(D),J(D,.34,.44,.34,0,0,0,new Ui({color:14173471,emissive:16734751,emissiveIntensity:2,roughness:.6})),J(D,.24,.06,.24,0,.25,0,K(2825490,{roughness:.6})),J(D,.24,.06,.24,0,-.25,0,K(2825490,{roughness:.6})),J(D,.05,.24,.05,0,-.4,0,K(12158777,{roughness:.55,metalness:.3}));for(let e of[-.12,0,.12])J(D,.03,.4,.37,e,0,0,K(9382421,{roughness:.7}));let O=Y(n,-2.76,2.34,2.25,16747322,2.3,.55,{depthTest:!0}),k=hu(n,16753756,34,[-2.6,2.35,2.25],13,2),ee=D.clone();ee.position.set(2.72,2.5,-2.6),n.add(ee),Y(n,2.72,2.5,-2.6,16747322,1.9,.5),hu(n,16753756,20,[2.7,2.5,-2.6],9,2),J(n,.07,.07,.9,3.15,3.05,-2.6,K(1971986,{roughness:.8})),J(n,.04,.36,.04,2.72,2.84,-2.6,K(1971986,{roughness:.8}));let te=new V;te.position.set(3.37,2.05,1.45),n.add(te);let ne=Ll(128,128,(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`#ffd392`),r.addColorStop(1,`#c87936`),e.fillStyle=r,e.fillRect(0,0,t,n),e.fillStyle=`rgba(60,30,15,0.25)`,e.fillRect(0,0,t,12)});Nl(te,1.1,1.25,0,0,0,new Zn({map:ne,toneMapped:!1,side:2}),{ry:-Math.PI/2});let A=K(3088664,{roughness:.75});for(let e=0;e<4;e++)J(te,.05,1.35,.07,.03,0,-.56+e*.37,A);for(let e=0;e<4;e++)J(te,.05,.07,1.24,.035,-.6+e*.4,0,A);J(te,.08,1.5,1.36,.02,0,0,K(2365456,{roughness:.8})),J(te,.12,.12,1.5,.09,.72,0,K(3811871,{roughness:.8})),J(te,.12,.12,1.5,.09,-.72,0,K(3811871,{roughness:.8}));let re=hu(n,16756838,15,[2.9,2,1.45],8,2);re.castShadow=!1;let j=K(2892057,{roughness:.92}),M=new V;M.position.set(-2.25,0,4.45),n.add(M),J(M,.32,2.3,.3,0,1.15,0,j,{rz:.05,cast:!0}),J(M,.25,1.8,.25,.16,2.75,.04,j,{rz:-.16,cast:!0}),J(M,.2,1.5,.2,-.03,3.25,-.12,j,{rz:.28,cast:!0}),J(M,.14,1.2,.14,.43,3.45,.1,j,{rz:-.72,cast:!0}),J(M,.11,1.1,.11,-.22,3.7,-.1,j,{rz:.72,cast:!0}),J(M,.1,.8,.1,.15,3.98,.18,j,{rz:-.3,cast:!0});let ie=[new Ui({color:14195516,roughness:.8,emissive:7027984,emissiveIntensity:.25,side:2}),new Ui({color:12151340,roughness:.85,side:2}),new Ui({color:14923353,roughness:.8,emissive:7029521,emissiveIntensity:.2,side:2})],ae=new Er(.13,.012,.09),N=Ol(71);for(let e=0;e<26;e++){let t=new B(ae,ie[e%3]),n=N()*Math.PI*2,r=.25+N()*.75;t.position.set(.1+Math.cos(n)*r,3+N()*1.3,Math.sin(n)*r*.6),t.rotation.set(N()*1.2,N()*3,N()*1.2),t.scale.setScalar(.8+N()*.7),M.add(t)}for(let e=0;e<42;e++){let t=new B(ae,ie[e%3]);t.position.set(-3+N()*6,.02+N()*.01,-3.3+N()*12.2),t.rotation.y=N()*Math.PI*2,t.rotation.x=.02,t.scale.setScalar(.8+N()*.8),n.add(t)}let oe=[];for(let e=0;e<11;e++){let t=new B(ae,ie[e%3]);t.scale.setScalar(.9+N()*.6),n.add(t),oe.push({mesh:t,x:-2.4+N()*4.8,z:-1.8+N()*9.5,phase:N()*4.5,speed:.28+N()*.25,sway:.25+N()*.35,spin:.8+N()*1.8})}let se=new V;se.position.set(2.72,0,3.3),se.rotation.y=.08,n.add(se);let ce=q(2106923,{roughness:.52}),le=K(1316634,{roughness:.8}),ue=q(9080724,{roughness:.35});for(let e of[-.6,.6]){let t=new V;t.position.set(0,.35,e),se.add(t);for(let e=0;e<10;e++){let n=e/10*Math.PI*2;J(t,.06,.07,.23,Math.cos(n)*.33,Math.sin(n)*.33,0,e%2==0?le:ue,{rz:n+Math.PI/2})}J(t,.07,.07,.07,0,0,0,ue)}let P=K(2505542,{roughness:.5,metalness:.4});J(se,.05,.05,1.06,0,.66,0,P,{rx:.14}),J(se,.05,.05,.78,0,.45,-.12,P,{rx:-.55}),J(se,.05,.44,.05,0,.55,-.34,P,{rx:.2}),J(se,.05,.6,.05,0,.58,.6,P,{rx:.24}),J(se,.46,.045,.045,0,.95,.57,ce),J(se,.06,.28,.06,0,.83,.58,ce),J(se,.16,.06,.28,0,.91,-.32,K(1840914,{roughness:.8})),J(se,.34,.24,.3,0,.86,.8,Wl(Bl(`#8a6a3d`,`#5e4526`,`#b08a52`),[1,1],{roughness:.9})),J(se,.3,.06,.26,0,.98,.8,K(2891539,{roughness:.9})),Nl(n,1.1,1.25,-3.24,2.18,-1.4,new Zn({map:ne,toneMapped:!1}),{ry:Math.PI/2}),pu(n,7174294,1.05);let de=mu(n,10467048,1.35,[4.5,9.5,7],[0,.8,-1],{mapSize:1024,near:1,far:32,left:-7,right:7,top:9,bottom:-6});de.castShadow=!0;let F=hu(n,16753490,55,[0,1.7,-5],16,2);Y(n,0,1.35,-3.92,16757596,2.8,.24,{depthTest:!0,sy:1.15}),hu(n,6126e3,10,[1.5,2.6,8.5],14,2);let fe=Vu(`zhang`,Bu(`zhangOvercoat`),{heightM:1.82,castShadow:!0});return n.add(fe.root),fe.root.position.set(.12,0,6.5),fe.root.rotation.y=Math.PI,[{id:`hutong`,start:13,end:23,enter:()=>{uu(t,n,726052,new qr(1712694,14,34)),fu(t,[.15,1.74,9.4],[0,1.75,-4.5],38)},update:({localTime:e,time:n})=>{let r=Al(e,[[0,[.2,1.76,9.5]],[6.8,[.08,1.68,6.9]],[10,[-.05,1.6,5.55]]]),i=Al(e,[[0,[0,1.85,-4.5]],[6.8,[0,1.72,-4.2]],[10,[0,1.58,-3.6]]]);fu(t,[r[0]+Math.sin(n*.55)*.025,r[1]+Math.sin(n*.83)*.018,r[2]],i,37.2,Math.sin(n*.37)*.0035);let a=Dl(U((e-6.35)/1.15))*1.08+G(U((e-7.4)/2.2))*.16;T.rotation.y=-.05-a,E.rotation.y=.05+a,F.intensity=42+a*75,k.intensity=31+Math.sin(n*7.1)*2.2+Math.sin(n*13.7)*1.1,O.material.opacity=.5+Math.sin(n*7.1)*.035,re.intensity=14+Math.sin(n*2.3)*.7;for(let t of oe){let n=4.6,r=(e*t.speed+t.phase)%n/n,i=3.9-r*3.75,a=t.x+Math.sin(e*.8+t.phase*3)*t.sway*(.3+r);t.mesh.position.set(a,Math.max(.025,i),t.z+Math.cos(e*.6+t.phase)*.18),t.mesh.rotation.set(e*t.spin,e*t.spin*.7+t.phase,Math.sin(e*1.3+t.phase)*.8);let o=G(U(r/.08))*(1-G(U((r-.93)/.07)));t.mesh.visible=r<.995,t.mesh.scale.setScalar((.8+t.phase%1*.5)*(.6+o*.4))}let o=Dl(U((e-.35)/6.65)),s=Dl(U((e-8.55)/1.45)),c=W(W(6.5,.62,o),-2.35,s);if(fe.root.position.set(.12-s*.05+Math.sin(e*1)*.004,0,c),e<7.9){let t=e>7?G(U((e-7)/.9)):0,n=_l(yl(e,.86),vl(e),t),r=Math.sin(U((e-7.05)/1.25)*Math.PI);n.armR=[W(n.armR?.[0]??0,-.55,r),0,W(n.armR?.[2]??0,-.2,r)],n.neck=[.04+r*-.08,Math.sin(e*.5)*.08,0],gl(fe,n)}else{let t=yl(e,.95);t.hips=[.06,0,0],gl(fe,t)}},leave:()=>du(n)}]}function Wu(e,t,n=`.`){return Array.from({length:e},()=>Array.from({length:t},()=>n))}function Q(e,t,n,r,i,a){for(let o=t;o<t+i;o++)for(let t=n;t<n+r;t++)o>=0&&o<e.length&&t>=0&&t<e[0].length&&(e[o][t]=a);return e}function Gu(e){return e.map(e=>e.join(``))}var Ku=null,qu=null,Ju=null,Yu=null,Xu=null,Zu=null,Qu=null,$u=null,ed=null,td=()=>new Ui({vertexColors:!0,roughness:.42,metalness:.68}),nd=()=>new Ui({vertexColors:!0,roughness:.82,metalness:.06});function rd(){let e=Wu(10,16);Q(e,1,2,14,3,`s`),Q(e,2,3,12,1,`#`),Q(e,0,4,11,1,`s`),Q(e,2,14,2,1,`k`),Q(e,4,6,1,1,`#`),Q(e,4,11,1,1,`#`),Q(e,6,7,5,1,`#`),Q(e,5,11,1,1,`#`),Q(e,5,8,1,1,`t`),Q(e,4,2,4,1,`g`),Q(e,5,1,4,2,`g`),Q(e,7,0,4,2,`g`),Q(e,9,0,3,1,`g`),Q(e,5,1,1,2,`G`),Q(e,7,0,1,2,`G`),Q(e,4,3,2,1,`G`);let t=Gu(e),n=Wu(10,16);return Q(n,1,2,14,3,`s`),Q(n,2,3,12,1,`#`),Q(n,4,2,3,1,`g`),Q(n,5,2,2,3,`g`),Q(n,8,1,2,2,`g`),Tl({palette:{s:4081233,"#":2369841,k:1053206,g:5060646,G:7163442,t:1447964},layers:[t,Gu(n),t],axis:`x`,voxel:.22})}function id(){let e=Wu(5,11);Q(e,0,2,7,1,`d`),Q(e,1,1,9,1,`d`),Q(e,1,2,7,1,`c`),Q(e,2,1,9,1,`d`),Q(e,2,2,7,1,`c`),Q(e,3,2,7,1,`d`),Q(e,4,3,2,1,`d`),Q(e,4,7,2,1,`d`),Q(e,0,2,1,4,`m`),Q(e,0,8,1,4,`m`),Q(e,1,9,1,2,`l`),Q(e,1,3,2,1,`L`);let t=Gu(e);return Tl({palette:{d:2501426,c:4161446,L:11133682,l:7784424,m:7034682},layers:[t,t,t],axis:`x`,voxel:.25})}function ad(){return Tl({palette:{m:2764598,h:5397350,b:10846789},layers:[[`m...`,`m...`,`m...`,`m...`,`m...`,`m...`,`m...`,`b...`],[`m...`,`m...`,`m...`,`m...`,`m...`,`m...`,`m...`,`b...`],[`m...`,`m...`,`m...`,`m...`,`m...`,`m...`,`m...`,`b...`]],axis:`x`,voxel:.25})}function od(){Ku||=rd(),qu||=id();let e=new V;e.name=`prop:pistol`;let t=td(),n=new B(Ku,t);n.position.set(0,.55,1.35),n.castShadow=!0,e.add(n);let r=new V;r.position.set(0,2.15,1.9);let i=new B(qu,td());i.castShadow=!1,r.add(i);let a=new Ui({color:2764340,roughness:.4,metalness:.7}),o=new B(new Er(.6,.4,.9),a);o.position.set(0,-.55,0),r.add(o),e.add(r);let s=new V;return s.position.set(0,.78,3.12),e.add(s),{group:e,scope:r,scopeMesh:i,muzzle:s,pistolMesh:n}}function sd(){Ju||=ad();let e=new B(Ju,td());return e.scale.setScalar(1.1),e}function cd(){return Tl({palette:{w:14277332,s:11449266,o:14776882,d:6120813},layers:[[`wwwwww`,`wssssw`,`wsoosw`,`wsoosw`,`wssssw`,`wwwwww`,`wddddw`,`wwwwww`],[`wwwwww`,`wssssw`,`wsoosw`,`wsoosw`,`wssssw`,`wwwwww`,`wddddw`,`wwwwww`],[`wwwwww`,`wssssw`,`wsoosw`,`wsoosw`,`wssssw`,`wwwwww`,`wddddw`,`wwwwww`],[`wwwwww`,`wssssw`,`wsoosw`,`wsoosw`,`wssssw`,`wwwwww`,`wddddw`,`wwwwww`],[`wwwwww`,`wssssw`,`wsoosw`,`wsoosw`,`wssssw`,`wwwwww`,`wddddw`,`wwwwww`]],axis:`z`,voxel:.42})}function ld(){Yu||=cd();let e=new B(Yu,nd());return e.position.set(0,.05,.05),e}function ud(e){let t=Wu(10,8);Q(t,0,1,6,9,`w`),Q(t,1,2,4,1,`s`),Q(t,1,3,2,1,`o`),Q(t,2,1,1,6,`s`),Q(t,6,2,4,1,`s`),Q(t,7,2,1,2,`d`),Q(t,7,5,1,2,`d`),Q(t,3,5,1,2,`b`),Q(t,4,3,2,2,`s`),Q(t,8,2,4,1,`s`),Q(t,9,2,4,1,`d`);let n=Gu(t);return Tl({palette:{w:14277332,s:11120559,d:6252398,o:e,b:8380658},layers:[n,n,n,n],axis:`z`,voxel:.68})}function dd(e=`zhang`){return e===`zhang`?(Xu||=ud(14776882),Xu):(Zu||=ud(8956354),Zu)}var fd=()=>new Ui({vertexColors:!0,roughness:.8,metalness:.05});function pd(){let e=Wu(6,8);Q(e,0,1,5,1,`w`),Q(e,1,1,1,3,`w`),Q(e,1,5,1,3,`w`),Q(e,1,2,3,1,`t`),Q(e,2,2,3,2,`t`),Q(e,3,2,3,1,`t`),Q(e,4,1,5,1,`w`),Q(e,5,2,3,1,`q`),Q(e,1,6,2,1,`w`),Q(e,2,7,1,1,`w`),Q(e,3,6,2,1,`w`),Q(e,1,2,2,1,`b`);let t=Gu(e);return Tl({palette:{w:15525594,t:10115630,q:13222062,b:4090522},layers:[t,t,t,t],axis:`x`,voxel:.3})}function md(){let e=Wu(9,13);Q(e,0,3,5,1,`l`),Q(e,1,2,7,1,`p`),Q(e,1,5,1,1,`k`),Q(e,2,1,8,5,`p`),Q(e,3,2,2,2,`P`),Q(e,4,8,2,1,`p`),Q(e,3,9,1,1,`p`),Q(e,2,10,1,1,`p`),Q(e,2,11,1,1,`p`),Q(e,2,0,1,3,`p`),Q(e,5,1,8,1,`d`),Q(e,6,2,6,1,`d`);let t=Gu(e);return Tl({palette:{p:7357485,P:9789502,d:5058079,l:9132604,k:2759444},layers:[t,t,t,t,t],axis:`x`,voxel:.3})}function hd(){let e=Wu(9,8);Q(e,0,2,4,1,`f`),Q(e,1,1,1,5,`f`),Q(e,1,6,1,5,`f`),Q(e,5,2,4,1,`f`),Q(e,1,2,4,4,`g`),Q(e,6,3,1,3,`h`),Q(e,8,3,1,1,`d`);let t=Gu(e);return Tl({palette:{f:11635277,g:10471892,h:5387551,d:2957335},layers:[t,t],axis:`x`,voxel:.26})}function gd(){return Qu||=pd(),new B(Qu,nd())}function _d(){return $u||=md(),new B($u,nd())}function vd(){return ed||=hd(),new B(ed,nd())}function yd(){let e=new V,t=new Ui({color:1448479,roughness:.35,metalness:.5}),n=new Zn({color:10477823,toneMapped:!1}),r=new B(new Er(.078,.15,.012),t);e.add(r);let i=new B(new Hi(.064,.12),n);return i.position.z=.007,e.add(i),e}function bd(e=.7){let t=new V,n=new B(au(3,6,(e,t)=>t===5||t===0?9075285:12574950,.036),new Ui({vertexColors:!0,transparent:!0,opacity:.36,roughness:.15,metalness:.1})),r=new B(au(2,Math.max(1,Math.round(5*e)),(e,t,n)=>(e+t+n)%3==0?9071682:6113328,.033),new Ui({vertexColors:!0,roughness:.8,metalness:.35}));return r.position.y=-.1,t.add(n,r),t}var xd={xMin:-6.2,xMax:6.2,zMin:-5.2,zMax:5,h:4};function Sd(){return Ll(64,64,(e,t,n)=>{let r=Ol(97);e.fillStyle=`#6f5c4b`,e.fillRect(0,0,t,n);for(let i=0;i<160;i++)e.fillStyle=r()>.5?`rgba(255,235,205,0.05)`:`rgba(20,12,8,0.08)`,e.fillRect(Math.floor(r()*t),Math.floor(r()*n),1+Math.floor(r()*3),1+Math.floor(r()*2));e.strokeStyle=`rgba(50,36,26,0.18)`,e.lineWidth=1;for(let r=0;r<n;r+=32)for(let n=0;n<t;n+=32)e.beginPath(),e.moveTo(n+16,r+4),e.lineTo(n+28,r+16),e.lineTo(n+16,r+28),e.lineTo(n+4,r+16),e.closePath(),e.stroke()},{nearest:!0,repeat:[1,1]})}function Cd(e){let t=new V;t.name=`world:collector`,t.visible=!1,e.scene.add(t);let n=Sd(),r=Bl(`#3a2617`,`#27180e`,`#553a24`),i=Bl(`#5e3d24`,`#412815`,`#7a5333`);Bl(`#7c5735`,`#5c3d24`,`#9b7248`);let a=Bl(`#4a2f1d`,`#2f1c10`,`#68452c`),o=Wl(n,[7,2.2],{roughness:.96}),s=Wl(a,[7,6],{roughness:.7,metalness:.04}),c=K(2168335,{roughness:.95}),l=Nl(t,12.8,10.6,0,0,-.1,s,{rx:-Math.PI/2});l.receiveShadow=!0,J(t,12.8,.16,10.8,0,4.02,-.1,c);let u=xd.h;J(t,.24,u,10.8,-6.3,u/2,-.1,o,{receive:!0}),J(t,.24,u,10.8,6.3,u/2,-.1,o,{receive:!0}),J(t,12.8,u,.24,0,u/2,-5.3,o,{receive:!0}),J(t,5,u,.24,-3.7,u/2,5,o,{receive:!0}),J(t,5,u,.24,3.7,u/2,5,o,{receive:!0}),J(t,2.6,1.35,.24,0,3.325,5,o,{receive:!0});let d=K(2628112,{roughness:.82});J(t,.16,2.7,.32,-1.25,1.35,4.98,d),J(t,.16,2.7,.32,1.25,1.35,4.98,d),J(t,2.66,.16,.32,0,2.66,4.98,d);let f=Wl(r,[8,.8],{roughness:.78});J(t,.12,1.15,10.4,-6.16,.575,-.1,f,{receive:!0}),J(t,.12,1.15,10.4,6.16,.575,-.1,f,{receive:!0}),J(t,12.4,1.15,.12,0,.575,-5.16,f,{receive:!0}),J(t,.18,.1,10.5,-6.12,1.18,-.1,K(4008217,{roughness:.7})),J(t,.18,.1,10.5,6.12,1.18,-.1,K(4008217,{roughness:.7})),J(t,12.6,.1,.18,0,1.18,-5.12,K(4008217,{roughness:.7}));for(let e=0;e<5;e++)J(t,.24,.28,10.7,-5.2+e*2.6,3.82,-.1,K(2890769,{roughness:.92}));J(t,4.2,.035,3,.3,.018,-.9,K(5975845,{roughness:.96}),{receive:!0}),J(t,3.7,.038,2.5,.3,.02,-.9,K(7290157,{roughness:.96}),{receive:!0}),J(t,3.3,.04,2.1,.3,.022,-.9,K(2503219,{roughness:.96}),{receive:!0}),J(t,2.8,.042,1.6,.3,.024,-.9,K(6964786,{roughness:.96}),{receive:!0});let p=Wl(r,[1.5,1.5],{roughness:.74}),m=jl(16762497,1.75,7297088),h=new Ui({color:11063515,transparent:!0,opacity:.075,roughness:.1,metalness:.25,depthWrite:!1,side:2}),g=K(2956562,{roughness:.8});function _(e){let{width:n,height:r,depth:i,cols:a,rows:o,position:s,rotY:c,seed:l}=e,u=new V;u.position.set(...s),u.rotation.y=c,t.add(u);let d=Ol(l),f=.1;J(u,n+.2,f,i+.04,0,r/2+f/2,0,p,{cast:!1}),J(u,n+.2,f,i+.04,0,-r/2-f/2,0,p,{cast:!1}),J(u,f,r+.1,i+.02,-n/2-f/2,0,0,p),J(u,f,r+.1,i+.02,n/2+f/2,0,0,p),J(u,n,r,.04,0,0,-i/2+.02,K(1839885,{roughness:.95})),J(u,n+.36,.12,i+.16,0,r/2+.16,.02,K(2824977,{roughness:.8}));let _=n/a,v=r/o;for(let e=1;e<a;e++)J(u,.055,r,i-.08,-n/2+e*_,0,0,p);for(let e=1;e<o;e++)J(u,n,.06,i-.06,0,-r/2+e*v,0,p);for(let e=0;e<o;e++)for(let t=0;t<a;t++){let a=-n/2+(t+.5)*_,o=-r/2+e*v,s=o+v;J(u,_*.62,.035,.05,a,s-.075,i/2-.13,m),Y(u,a,s-.14,i/2-.12,16765594,.42,.32,{depthTest:!0,sy:.65});let c=d()>.72?2:1;for(let e=0;e<c;e++){let t=Math.floor(d()*6),n=c===2?.26+d()*.16:.36+d()*.3,r=cu(t,n,{rough:t%2==0?.56:.84,metal:t%2==0?.42:.12,color:t===5?16777215:t%2==0?15328476:15789028}),s=a+(c===2?e===0?-_*.2:_*.2:(d()-.5)*_*.25);r.position.set(s,o+.055+.352*n*.66,d()*.1-.02),r.rotation.set(d()*3,d()*3,d()*3),u.add(r),c===1&&J(u,.18,.035,.025,a,o+.045,i/2-.09,K(12166010,{roughness:.7}))}}let y=Nl(u,n,r,0,0,i/2+.01,h);y.renderOrder=3;for(let e=1;e<a;e++)J(u,.028,r,.03,-n/2+e*_,0,i/2+.035,g);for(let e=1;e<o;e++)J(u,n,.028,.03,0,-r/2+e*v,i/2+.035,g);for(let e=0;e<a;e++)J(u,.04,.1,.04,-n/2+(e+.5)*_+_*.36,-.06,i/2+.06,q(11899215,{roughness:.35}));return u}_({width:4.2,height:2.72,depth:.58,cols:4,rows:4,position:[-5.86,1.78,-1.3],rotY:Math.PI/2,seed:101}),_({width:4.2,height:2.72,depth:.58,cols:4,rows:4,position:[5.86,1.78,-.8],rotY:-Math.PI/2,seed:207}),_({width:5.5,height:2.8,depth:.56,cols:5,rows:4,position:[.45,1.95,-4.86],rotY:0,seed:311}),_({width:2.1,height:2.72,depth:.58,cols:2,rows:4,position:[5.86,1.78,3.1],rotY:-Math.PI/2,seed:409}),Nl(t,1.45,.95,2,2.62,-5.16,new Zn({map:Xl(420,280,[{text:`中国人民解放军总参谋部测绘局`,x:210,y:56,size:26,color:`#3b2a18`,align:`center`,font:`cn`,weight:700},{text:`南极科学考察 · 陨石搜寻`,x:210,y:108,size:30,color:`#6b2d20`,align:`center`,font:`cn`,weight:600},{text:`一九八八年 — 一九九八年`,x:210,y:160,size:22,color:`#443423`,align:`center`,font:`cn`,weight:500},{text:`纪念 · 冰雪大陆`,x:210,y:212,size:20,color:`#5f4a33`,align:`center`,font:`cn`,weight:500}],{bg:`#d8c8a8`,border:`#6c5639`}),toneMapped:!1,color:13154204})),J(t,1.58,.08,.07,2,3.12,-5.14,K(2890512,{roughness:.8})),J(t,1.58,.08,.07,2,2.12,-5.14,K(2890512,{roughness:.8})),J(t,.08,1,.07,1.25,2.62,-5.14,K(2890512,{roughness:.8})),J(t,.08,1,.07,2.75,2.62,-5.14,K(2890512,{roughness:.8})),Nl(t,.9,.64,-6.14,2.65,3.05,new Zn({map:Ll(256,180,(e,t,n)=>{e.fillStyle=`#b9ad97`,e.fillRect(0,0,t,n),e.fillStyle=`#d5d9d8`,e.fillRect(0,0,t,n*.55),e.fillStyle=`#8fa1a8`,e.fillRect(0,n*.55,t,n*.45),e.fillStyle=`#4a4037`;let r=Ol(9);for(let t=0;t<7;t++){let n=28+t*32;e.fillRect(n,88+(r()-.5)*4,14,26),e.fillStyle=t===2?`#c46a2e`:`#2f3a44`,e.fillRect(n+1,92,12,18),e.fillStyle=`#4a4037`}e.fillStyle=`rgba(30,20,10,0.35)`,e.fillRect(0,0,t,n)}),toneMapped:!1,color:12167310}),{ry:Math.PI/2}),J(t,.07,.78,1.04,-6.13,2.65,3.05,K(2890512,{roughness:.8}));let v=Wl(i,[2.4,.9],{roughness:.66,metalness:.03}),y=K(3087890,{roughness:.82});J(t,3.2,.09,1.22,.3,.94,-1,v,{cast:!0,receive:!0}),J(t,3,.06,1.04,.3,.875,-1,K(3810839,{roughness:.86}));for(let[e,n]of[[-1.18,-1.5],[1.78,-1.5],[-1.18,-.52],[1.78,-.52]])J(t,.12,.86,.12,e,.43,n,y,{cast:!0,receive:!0});J(t,1.9,.022,.62,.15,.997,-.98,K(2703413,{roughness:.96}),{receive:!0});let b=new V;b.position.set(-.55,1.005,-1.2),b.rotation.y=.35,t.add(b);let x=q(2370096,{roughness:.45});J(b,.34,.055,.3,0,.03,0,x),J(b,.085,.5,.085,0,.3,-.11,x),J(b,.16,.035,.22,0,.22,.02,q(5331296,{roughness:.4})),J(b,.11,.44,.11,0,.48,-.015,q(10254909,{roughness:.32}),{rx:-.5}),J(b,.075,.1,.075,0,.73,.095,x,{rx:-.5}),J(b,.09,.09,.09,0,.42,.05,q(3949643,{roughness:.35}));let S=cu(2,.24,{rough:.6,metal:.35});S.position.set(0,.26,.06),b.add(S);let C=new V;C.position.set(1.38,1,-1.3),C.rotation.y=-.75,t.add(C),J(C,.24,.045,.22,0,.025,0,K(1843236,{roughness:.5,metalness:.4})),J(C,.045,.52,.045,0,.28,-.05,K(6048562,{roughness:.4,metalness:.5}),{rx:.15}),J(C,.16,.2,.16,0,.55,.17,K(2964022,{roughness:.48,metalness:.4}),{rx:-.45}),Nl(C,.13,.11,0,.49,.22,jl(16765066,2.4,9071426),{rx:Math.PI/2-.45});let w=Y(C,0,.47,.25,16760952,.62,.42),T=hu(t,16758122,13,[1.12,1.42,-1.1],5.2,2);J(t,.56,.035,.4,-.78,1.02,-.82,K(1447962,{roughness:.75}));for(let e=0;e<4;e++){let n=cu((e+1)%6,.25+e*.03,{rough:.8,metal:e%2==0?.2:.05});n.position.set(-.93+e%2*.26,1.075,-.9+Math.floor(e/2)*.16),n.rotation.set(e*1.1,e*.7,e*.3),t.add(n)}J(t,.03,.015,.34,.62,1.02,-.85,q(9410461,{roughness:.35}),{ry:.4}),J(t,.28,.035,.2,.95,1.02,-.72,K(5849388,{roughness:.85}),{ry:-.2}),J(t,.2,.012,.14,.95,1.043,-.72,K(14076072,{roughness:.9}),{ry:-.2});let E=_d();E.position.set(1.08,1.15,-.72),E.rotation.y=-.5;let D=1.8/32;E.scale.setScalar(1.18*D),t.add(E);let O=gd();O.position.set(.72,1.1,-.66),O.rotation.y=.3,O.scale.setScalar(1.25*D),t.add(O);let k=vd();k.position.set(-.1,1.04,-.86),k.rotation.set(-Math.PI/2,0,0),k.scale.setScalar(1.1*D),t.add(k);let ee=Kl(`rgba(255,247,232,0.7)`,`rgba(255,247,232,0.05)`,64),te=[],ne=new V;ne.position.set(-.1,0,-2.08),t.add(ne),J(ne,.78,1.02,.62,0,.51,0,K(2365199,{roughness:.76})),J(ne,.94,.08,.76,0,1.04,0,Wl(r,[1,.3],{roughness:.65})),J(ne,.68,.25,.01,0,.56,.325,K(4008474,{roughness:.8})),Nl(ne,.58,.17,0,.56,.331,new Zn({map:Xl(256,76,[{text:`铁陨石 · 三块`,x:128,y:28,size:27,color:`#e0bd7e`,align:`center`,font:`cn`,weight:600,spacing:2},{text:`Ni–Fe  ·  3.6 kg each`,x:128,y:57,size:16,color:`#a58a66`,align:`center`,font:`mono`,weight:400}],{bg:`#1b110b`}),toneMapped:!1}));let A=new V;A.position.set(-.1,1.06,-2.08),t.add(A);let re=[];[[-.27,.13,.02],[0,.15,.05],[.28,.125,-.01]].forEach(([e,t,n],r)=>{let i=cu(r===1?0:2,r===1?.44:.4,{rough:.42,metal:.55,color:16777215});i.position.set(e,t,n),i.rotation.set(r*.7+.2,r*1.3,r*.5);let a=i.material;a.emissive=new qn(2365970),a.emissiveIntensity=.5,re.push(a),A.add(i)});let j=Y(t,-.1,1.28,-2.02,16764821,1.1,.22,{depthTest:!0,sy:.55}),M=new fr,ie=Ol(55),ae=new Float32Array(540);for(let e=0;e<180;e++)ae[e*3]=(ie()-.5)*10.5,ae[e*3+1]=.5+ie()*3,ae[e*3+2]=-4.6+ie()*8.8;M.setAttribute(`position`,new tr(ae,3));let N=new Li(M,new Mi({color:16766626,size:.032,sizeAttenuation:!0,transparent:!0,opacity:.42,depthWrite:!1,blending:2,toneMapped:!1,map:Kl(`rgba(255,255,255,0.8)`,`rgba(255,255,255,0.02)`,64)}));t.add(N);let oe=pu(t,7825243,.92);mu(t,8163512,.42,[-3,5,7],[0,1.2,-1.5]);let se=hu(t,9349336,10,[2.9,2.15,1.7],9,2),ce=gu(t,16760964,165,[1,3.55,-.3],[.45,1.1,-1.7],.72,.75,11,!0);ce.castShadow=!0,hu(t,16765600,15,[-4.1,2.45,-1.2],7.5,2),hu(t,16765600,13,[4.2,2.45,-.9],7.5,2),hu(t,16763024,12,[.4,2.6,-3.6],6.5,2),hu(t,6981304,10,[0,2.2,5.8],9,2);let le=gu(t,16770232,95,[.25,3.3,.1],[-.1,1.2,-2.05],.3,.65,8,!1),ue=Vu(`collector`,Bu(`collectorClothes`),{heightM:1.74,castShadow:!0});t.add(ue.root);let P=Vu(`zhang`,Bu(`zhangOvercoat`),{heightM:1.82,castShadow:!0});t.add(P.root);let de=vd();de.position.set(0,.16,.13),de.rotation.set(.5,0,.22),de.scale.setScalar(1.1),ue.anchors.handR.add(de);let F=_d();F.position.set(0,.17,.14),F.rotation.set(.35,.15,.2),F.scale.setScalar(1.12),ue.anchors.handR.add(F);for(let e=0;e<4;e++){let e=new fi(new Qr({map:ee,color:16773854,transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,toneMapped:!1}));e.position.set(.38,.26,.38),F.add(e),te.push(e)}let fe=gd();fe.position.set(0,.2,.18),fe.rotation.set(.2,.2,.1),fe.scale.setScalar(1.22),P.anchors.handL.add(fe);let pe=yd();pe.position.set(0,.15,.18),pe.rotation.set(.4,0,.2),P.anchors.handL.add(pe);function me(e,t,n,r){e.root.position.set(t,0,n),e.root.rotation.y=r}function I(e){de.visible=e.handMag,k.visible=!e.handMag,F.visible=e.handPot,E.visible=e.tablePot,O.visible=e.tableCup,fe.visible=e.handCup,pe.visible=e.phone,ne.visible=e.plinth,A.visible=e.plinth,le.intensity=e.plinth?95:0,j.material.opacity=e.plinth?.22:0}function he(e,t){for(let n=0;n<te.length;n++){let r=te[n],i=((e*.42+n*.27)%1+1)%1;r.position.set(.36+Math.sin(e*.9+n*2.1)*.05*(.4+i),.28+i*.42,.36+Math.cos(e*.7+n)*.04);let a=.12+i*.34;r.scale.set(a,a*1.25,1),r.material.opacity=t*Math.sin(Math.PI*Math.min(1,i*1.08))*.55}}return[{id:`collector-intro`,start:23,end:44,enter:()=>{uu(e,t,1248778,new qr(1774350,12,30)),me(ue,.46,-2.24,.04),me(P,-.35,4.55,2.72),I({handMag:!0,handPot:!1,tablePot:!0,tableCup:!0,handCup:!1,phone:!1,plinth:!1}),fu(e,[.2,1.72,6.9],[.3,1.5,-2],38)},update:({localTime:t,time:n})=>{let r=Al(t,[[0,[.15,1.72,6.3]],[1.9,[0,1.67,4.55]],[5.4,[-2.3,1.64,3.9]],[10.2,[-1.05,1.58,3.2]],[21,[.72,1.52,2.62]]]),i=Al(t,[[0,[.3,1.55,-2.1]],[5.4,[-4.9,1.9,-1.5]],[10.2,[.15,1.5,-2.15]],[21,[.45,1.4,-2.05]]]);fu(e,[r[0]+Math.sin(n*.42)*.022,r[1]+Math.sin(n*.7)*.015,r[2]],i,37,Math.sin(n*.31)*.003);let a=Dl(U((t-.15)/6.2)),o=W(-.35,1.36,a),s=W(4.55,.52,a);P.root.position.set(o+Math.sin(t*1.3)*.004,0,s);let c=2.72+G(U((t-6.2)/1.6))*.68;P.root.rotation.y=c;let l=G(U((t-6.1)/1)),u=_l(yl(t,.78),vl(t),l);u.neck=[.02,Math.sin(t*.42)*.16,0];let d=l*.75;u.armR=[W(u.armR?.[0]??0,.28,d),0,W(u.armR?.[2]??0,.1,d)],u.armL=[W(u.armL?.[0]??0,.28,d),0,W(u.armL?.[2]??0,-.1,d)],gl(P,u);let f=Dl(U((t-.95)/1.1)),p=_l({lift:-4.2,legR:[-1.45,0,.02],legL:[-1.45,0,-.02],hips:[.12,0,0],neck:[.3+Math.sin(t*1.1)*.03,.12,0],armR:[-1.62,.18,.34+Math.sin(t*1.4)*.02],armL:[-.98,0,-.2]},{lift:Math.sin(t*1.3)*.07,hips:[.015,0,0],neck:[.03+Math.sin(t*.8)*.025,.1+Math.sin(t*.45)*.14,0],armR:[.05,0,-.06],armL:[-.05,0,.06],legR:[0,0,0],legL:[0,0,0]},f);if(f>.2){G(U((t-1.35)/.75))>.35&&(de.visible=t<1.85,k.visible=t>=1.85);let e=Math.sin(U((t-1.75)/3.1)*Math.PI),n=[-.35,0,-1.72+Math.sin(t*8.2)*.34];p.armR=[W(p.armR?.[0]??0,n[0],e),0,W(p.armR?.[2]??0,n[2],e)];let r=Math.sin(U((t-4.5)/3)*Math.PI);r>0&&(p.armR=[W(p.armR?.[0]??0,-.82,r),0,W(p.armR?.[2]??0,-.92+Math.sin(t*1.6)*.12,r)],p.neck=[W(p.neck?.[0]??0,.06,r),.28*r,0]);let i=Math.sin(U((t-7.3)/2.2)*Math.PI);i>0&&(p.armR=[W(p.armR?.[0]??0,-.7,i),0,W(p.armR?.[2]??0,.35,i)],p.armL=[W(p.armL?.[0]??0,-.35,i),0,-.5*i]);let a=G(U((t-8.8)/1));a>.5?(F.visible=!0,E.visible=!1):(F.visible=!1,E.visible=!0),a>0&&(p.armR=[W(p.armR?.[0]??0,-1.2+Math.sin(t*.9)*.04,a),0,W(p.armR?.[2]??0,.28,a)],p.armL=[W(p.armL?.[0]??0,.08,a),0,W(p.armL?.[2]??0,-.1,a)])}gl(ue,p),N.rotation.y=t*.006,N.position.y=Math.sin(t*.14)*.12,T.intensity=11.5+Math.sin(n*9.7)*.6+Math.sin(n*3.1)*.4,he(t,t>10?G(U((t-10)/1.2)):0),re.forEach((e,t)=>{e.emissiveIntensity=.45+Math.sin(n*1.3+t)*.08})},leave:()=>du(t)},{id:`collector-tea`,start:44,end:57,enter:()=>{uu(e,t,1248778,new qr(1774350,10,26)),me(ue,-.66,-1.88,Math.PI/2),me(P,1.26,-1.88,-Math.PI/2),I({handMag:!1,handPot:!0,tablePot:!1,tableCup:!0,handCup:!1,phone:!1,plinth:!1}),oe.intensity=.66,ce.intensity=66,se.intensity=26,w.scale.setScalar(.38),w.material.opacity=.26,fu(e,[.32,1.54,3.02],[.3,1.37,-1.3],34)},update:({localTime:t,time:n})=>{let r=Al(t,[[0,[.3,1.55,3.08]],[13,[.42,1.45,2.06]]]),i=Al(t,[[0,[.3,1.38,-1.3]],[13,[.3,1.38,-1.34]]]);fu(e,[r[0],r[1]+Math.sin(n*.6)*.012,r[2]],i,32.5,Math.sin(n*.29)*.003);let a=Math.sin(U((t-4.2)/4.4)*Math.PI*.72)*.75+G(U((t-4.2)/1.1))*.25,o={lift:-.25+Math.sin(t*1.2)*.03,hips:[-.02,0,0],neck:[.02+a*.05,.08+Math.sin(t*.5)*.05,0],armL:[-.56-a*.18,.02,.06+a*.06],armR:[.15,0,-.1],legR:[0,0,0],legL:[0,0,0]};gl(P,o);let s=Math.sin(U((t-8.2)/4.6)*Math.PI),c=G(U((t-.2)/1.2))*(1-G(U((t-8.2)/1))),l={lift:Math.sin(t*1.35)*.07,hips:[.02,0,Math.sin(t*7)*.025*s],neck:[.06,-.1+Math.sin(t*1.1)*.05,Math.sin(t*8)*.035*s],armR:[-.84-c*.12-s*.16,0,.12+Math.sin(t*1.2)*.04-s*.05],armL:[.04,0,-.06-s*.08+Math.sin(t*2.2)*.04*s],legR:[0,0,0],legL:[0,0,0]};gl(ue,l),T.intensity=5.2+Math.sin(n*8.9)*.3,N.rotation.y=t*.006,he(t,1)},leave:()=>du(t)},{id:`collector-deal`,start:57,end:67,enter:()=>{uu(e,t,1248778,new qr(1774350,10,26)),me(ue,-1.22,-.72,.42),me(P,1.02,-.58,-1.52),I({handMag:!1,handPot:!1,tablePot:!0,tableCup:!0,handCup:!1,phone:!1,plinth:!0}),oe.intensity=.82,ce.intensity=92,se.intensity=18,w.scale.setScalar(.62),w.material.opacity=.42,fu(e,[.05,1.58,2.85],[-.12,1.32,-1.2],34)},update:({localTime:t,time:n})=>{let r=Al(t,[[0,[0,1.6,2.9]],[10,[.46,1.46,2.02]]]),i=Al(t,[[0,[-.15,1.35,-1.25]],[10,[-.12,1.3,-1.3]]]);fu(e,[r[0],r[1]+Math.sin(n*.5)*.012,r[2]],i,33.5,Math.sin(n*.27)*.003);let a=(Math.sin(t*3.2)+1)*.5,o=Math.sin(U((t-.4)/2.2)*Math.PI),s=Math.sin(U((t-4.6)/2.4)*Math.PI),c={lift:Math.sin(t*1.3)*.07,hips:[.02,.08,0],neck:[.16,.3+Math.sin(t*1.3)*.06,0],armR:[-.5-o*.55-s*.35,0,-.34-o*.5-s*.15+a*.08],armL:[-.35-s*.7,0,.25+s*.22],legR:[0,0,0],legL:[0,0,0]};gl(ue,c);let l={lift:Math.sin(t*1.1+1)*.035,hips:[.015,-.06,0],neck:[.12+G(U((t-1)/2))*.06,-.2+Math.sin(t*.45)*.05,0],armR:[.26,0,.12],armL:[.26,0,-.12],legR:[.02,0,0],legL:[-.02,0,0]};gl(P,l),re.forEach((e,t)=>{e.emissiveIntensity=.65+Math.sin(n*1.6+t*1.3)*.14}),A.rotation.y=Math.sin(t*.25)*.06,j.material.opacity=.2+Math.sin(n*2.2)*.035,T.intensity=8+Math.sin(n*9.1)*.4,he(t,.55)},leave:()=>du(t)},{id:`collector-price`,start:67,end:75,enter:()=>{uu(e,t,1248778,new qr(1774350,10,26)),me(ue,-.82,-.58,.24),me(P,.96,-.52,-1.5),I({handMag:!1,handPot:!1,tablePot:!0,tableCup:!0,handCup:!1,phone:!0,plinth:!0}),oe.intensity=.78,ce.intensity=84,se.intensity=20,w.scale.setScalar(.62),w.material.opacity=.42,fu(e,[.58,1.56,2.58],[-.06,1.42,-.92],31)},update:({localTime:t,time:n})=>{let r=Al(t,[[0,[.58,1.57,2.6]],[8,[.64,1.5,2.05]]]),i=Al(t,[[0,[-.06,1.42,-.92]],[8,[0,1.47,-.82]]]);fu(e,[r[0],r[1]+Math.sin(n*.5)*.01,r[2]],i,31-G(U(t/8))*2,Math.sin(n*.25)*.0025);let a=G(U((t-.35)/.6))*(1-G(U((t-3.9)/.7))),o=Math.sin(U((t-1.1)/.5)*Math.PI)*.12+Math.sin(U((t-2.2)/.45)*Math.PI)*.1;pe.visible=a>.12;let s={lift:-.2+Math.sin(t*1.1)*.025,hips:[.01,0,0],neck:[.08-G(U((t-4.2)/1.5))*.05,-.14+a*.12,0],armR:[.18,0,.1],armL:[W(.1,-1.12-o,a),0,W(-.12,.28,a)],legR:[0,0,0],legL:[0,0,0]};gl(P,s);let c=Math.sin(U((t-1.7)/2.4)*Math.PI),l=Math.sin(U((t-4.6)/2.6)*Math.PI),u=[.02+c*.05,.06,Math.sin(t*1.4)*.02*c],d={lift:Math.sin(t*1.4)*.06,hips:u,neck:[.04+c*.12-l*.06,.28+c*.12,c*.05],armR:[-.2-c*.62,0,-.12-c*.5+l*.06],armL:[-.18-c*.5,0,.14+c*.42],legR:[0,0,0],legL:[0,0,0]};gl(ue,d),re.forEach((e,t)=>{e.emissiveIntensity=.65+Math.sin(n*1.6+t*1.3)*.14}),j.material.opacity=.2+Math.sin(n*2.2)*.035,T.intensity=7.4+Math.sin(n*8.7)*.4,he(t,.5)},leave:()=>du(t)}]}function wd(){return wl(9,(e,t,n,r)=>{if(r>.95+.04*Math.sin(e*1.7+t*1.3))return null;let i=Math.sin(e*1.2+n*.9)+Math.cos(t*1.4+e*.7);return i>.85?12121855:i>.25?5363954:i>-.6?2263224:1002096},{voxel:.06})}function Td(e){let t=new V;t.name=`world:strategy`,t.visible=!1,e.scene.add(t);let n={xMin:-8,xMax:8,zMin:-5.5,zMax:5,h:4.6},r=Nl(t,17,12,0,0,-.2,Wl(Hl(`#131c28`,`#0b121b`,`#2a3a4e`),[8,6],{roughness:.34,metalness:.62,color:10466504}),{rx:-Math.PI/2});r.receiveShadow=!0;let i=jl(4643071,1.6,1191994);for(let e of[1.2,3])J(t,12.5,.012,.035,0,.012,e,i);J(t,.035,.012,8,-5.5,.012,-1.2,i),J(t,.035,.012,8,5.5,.012,-1.2,i),J(t,17,.2,12,0,n.h,-.2,K(593687,{roughness:.85}));for(let e=0;e<5;e++)J(t,.28,.32,11,-6.8+e*3.4,n.h-.24,-.2,K(1054754,{roughness:.8}));for(let e=0;e<4;e++)J(t,3.6,.045,.16,-5.2+e*3.5,n.h-.42,-1.2+e%2*.1,jl(12576511,1.65,7178134));let a=K(1120805,{roughness:.82,metalness:.1});J(t,.3,n.h,12,n.xMin-.15,n.h/2,-.2,a,{receive:!0}),J(t,.3,n.h,12,n.xMax+.15,n.h/2,-.2,a,{receive:!0});for(let e of[n.xMin+.12,n.xMax-.12])for(let r=-5;r<=4.5;r+=1.6)J(t,.22,n.h,.16,e,n.h/2,r,q(1845560,{roughness:.55,metalness:.5}));let o=K(857375,{roughness:.84,metalness:.06});J(t,2.6,n.h,.3,-6.7,n.h/2,n.zMin-.15,o),J(t,2.6,n.h,.3,6.7,n.h/2,n.zMin-.15,o),J(t,12.4,1.18,.3,0,.59,n.zMin-.15,o),J(t,12.4,.36,.3,0,n.h-.18,n.zMin-.15,o);let s=q(2503748,{roughness:.42,metalness:.65});J(t,11,.16,.34,0,1.2,n.zMin+.02,s),J(t,11,.16,.34,0,4.32,n.zMin+.02,s);for(let e of[-5.4,-1.8,1.8,5.4])J(t,.16,3.2,.34,e,2.76,n.zMin+.02,s);Nl(t,10.8,3.05,0,2.76,n.zMin-.04,new Zn({color:4952e3,transparent:!0,opacity:.055,depthWrite:!1,toneMapped:!1}));let c=new V;t.add(c),c.add(iu(17,1400));let l=eu(13.2,{emissive:662060,emissiveIntensity:.8});l.position.set(2.6,-9.8,-33),l.rotation.set(.15,.8,.95),c.add(l),tu(c,13.2,[2.6,-9.8,-33.2]),nu(c,[-9.5,5.2,-31],8).scale.setScalar(1.25),Y(c,2.6,-9.8,-33.5,2975432,37,.3,{depthTest:!0,order:-2}),mu(t,16766374,2.4,[-9.5,5.2,-31],[2.6,-9.8,-33]),mu(t,7317759,.95,[3,4.2,-9],[.2,1.1,-.8]);let u=Xl(720,420,[{text:`增援未来计划`,x:44,y:64,size:52,color:`#e9f7ff`,font:`cn`,weight:700,spacing:6},{text:`REINFORCEMENT PROGRAM`,x:46,y:112,size:19,color:`#58c8e6`,font:`mono`,weight:500,spacing:3},{text:`第一特遣队`,x:46,y:186,size:30,color:`#ffd08a`,font:`cn`,weight:600},{text:`30 名军官 · 指挥官 章北海`,x:46,y:232,size:26,color:`#c5d8e4`,font:`cn`,weight:400},{text:`冬眠前 · 太空实习 12 个月`,x:46,y:278,size:26,color:`#c5d8e4`,font:`cn`,weight:400},{text:`目标：恒星际舰队指挥骨干`,x:46,y:340,size:22,color:`#7fa3b8`,font:`cn`,weight:400}],{bg:`#06111c`,border:`#2b5a72`,grid:!0,accent:`#4bd2f0`}),d=Xl(720,420,[{text:`太空舰队 · 建设进度`,x:44,y:58,size:40,color:`#e9f7ff`,font:`cn`,weight:700,spacing:3},{text:`太空电梯`,x:46,y:132,size:27,color:`#bcd3df`,font:`cn`,weight:500},{text:`已建成`,x:640,y:132,size:25,color:`#7ee6b0`,font:`cn`,weight:600,align:`right`},{text:`可控核聚变`,x:46,y:188,size:27,color:`#bcd3df`,font:`cn`,weight:500},{text:`已突破`,x:640,y:188,size:25,color:`#7ee6b0`,font:`cn`,weight:600,align:`right`},{text:`太空船坞`,x:46,y:244,size:27,color:`#bcd3df`,font:`cn`,weight:500},{text:`3%`,x:640,y:244,size:25,color:`#ffc56e`,font:`mono`,weight:600,align:`right`},{text:`循环生态系统`,x:46,y:300,size:27,color:`#bcd3df`,font:`cn`,weight:500},{text:`研发中`,x:640,y:300,size:25,color:`#ffc56e`,font:`cn`,weight:600,align:`right`},{text:`恒星际飞船`,x:46,y:356,size:27,color:`#bcd3df`,font:`cn`,weight:500},{text:`0%`,x:640,y:356,size:25,color:`#ff8e6e`,font:`mono`,weight:600,align:`right`}],{bg:`#06111c`,border:`#2b5a72`,grid:!0,accent:`#ffbe6a`}),f=Xl(512,360,[{text:`技术深渊`,x:36,y:58,size:38,color:`#ffd28e`,font:`cn`,weight:700,spacing:4},{text:`100`,x:250,y:180,size:150,color:`#ffb65e`,font:`mono`,weight:700,align:`center`},{text:`年 · 仅技术准备`,x:256,y:286,size:25,color:`#a9c5d4`,font:`cn`,weight:400,align:`center`},{text:`资源消耗 → 生活水平倒退一个世纪`,x:256,y:330,size:19,color:`#7696a8`,font:`cn`,weight:400,align:`center`}],{bg:`#0c1017`,border:`#5b4a2e`,grid:!0,accent:`#ffb65e`}),p=new Zn({map:u,toneMapped:!1}),m=new Zn({map:d,toneMapped:!1}),h=new Zn({map:f,toneMapped:!1});J(t,.12,2.55,4.5,7.78,2.56,-1.7,K(329999,{roughness:.6})),Nl(t,4.2,2.25,7.7,2.58,-1.7,p,{ry:-Math.PI/2}),Y(t,7.45,2.5,-1.7,4176096,3.8,.18,{depthTest:!0,sx:.25,sy:1}),J(t,.12,2.55,4.5,-7.78,2.56,-1.7,K(329999,{roughness:.6})),Nl(t,4.2,2.25,-7.7,2.58,-1.7,m,{ry:Math.PI/2}),Y(t,-7.45,2.5,-1.7,4176096,3.8,.16,{depthTest:!0,sx:.25,sy:1}),J(t,2.9,1.86,.1,-6.55,2.78,n.zMin+.12,K(329999,{roughness:.6})),Nl(t,2.66,1.62,-6.55,2.78,n.zMin+.18,h);let g=new V;g.position.set(0,0,-1.15),t.add(g),J(g,5.2,.18,2,0,1.04,0,q(1252390,{roughness:.34,metalness:.72}),{cast:!0,receive:!0}),J(g,5,.08,1.8,0,1.15,0,K(725272,{roughness:.28,metalness:.5})),J(g,4.6,.018,.035,0,1.2,.84,jl(6021887,1.9,1459280)),J(g,4.6,.018,.035,0,1.2,-.84,jl(6021887,1.9,1459280)),J(g,.035,.018,1.7,-2.3,1.2,0,jl(6021887,1.9,1459280)),J(g,.035,.018,1.7,2.3,1.2,0,jl(6021887,1.9,1459280)),J(g,2.4,.95,1.1,0,.475,0,K(857117,{roughness:.6,metalness:.35})),J(g,3.3,.25,.5,0,.14,0,q(1713458,{roughness:.5,metalness:.6}));let _=jl(5758463,2.2,1528680);for(let e=0;e<20;e++){let t=e/20*Math.PI*2;J(g,.28,.035,.08,Math.cos(t)*.6,1.19,.3+Math.sin(t)*.6*.55,_,{ry:-t})}[[-1.7,.45,`指挥链`,`CHAIN`],[1.7,.45,`冬眠队列`,`30 / 30`],[-1.7,-.45,`资源`,`−18.4%`],[1.7,-.45,`优先级`,`A-01`]].forEach(([e,t,n,r],i)=>{let a=Xl(160,100,[{text:n,x:12,y:28,size:20,color:`#7fd4e8`,font:`cn`,weight:500},{text:r,x:12,y:66,size:23,color:`#f0d7a4`,font:i===2?`mono`:`cn`,weight:600}],{bg:`#07121a`,border:`#1f4d60`,accent:`#4bd2f0`}),o=Nl(g,.62,.38,e,1.204,t,new Zn({map:a,toneMapped:!1}),{rx:-Math.PI/2,ry:0});o.rotation.z=0});let v=new V;v.position.set(0,1.95,-1.15),t.add(v);let y=wd(),b=new Zn({vertexColors:!0,transparent:!0,opacity:.92,toneMapped:!1}),x=new B(y,b);v.add(x);let S=new Zn({color:9038847,transparent:!0,opacity:.8,toneMapped:!1});for(let e=0;e<2;e++){let t=new V;t.rotation.set(e===0?.98:.35,e===0?.2:1,e===0?.1:.5),v.add(t);for(let n=0;n<30;n++){let r=n/30*Math.PI*2,i=new B(new Er(.036,.012,e===0?.12:.07),S);i.position.set(Math.cos(r)*(.64+e*.08),Math.sin(r)*(.64+e*.08),0),i.rotation.z=r+Math.PI/2,t.add(i)}}let C=new V;C.position.set(.44,.46,.12),S.clone();let w=new B(new Er(.16,.05,.1),new Zn({color:16765567,toneMapped:!1}));C.add(w);let T=new B(new Er(.012,1.2,.012),new Zn({color:16769704,transparent:!0,opacity:.65,toneMapped:!1}));T.position.set(0,-.5,0),C.add(T),v.add(C);let E=new Zn({color:4970239,transparent:!0,opacity:.055,side:2,depthWrite:!1,blending:2,toneMapped:!1});for(let e=0;e<4;e++){let n=new B(new Hi(1.15,.8),E);n.position.set(0,1.55,-1.15),n.rotation.y=e/4*Math.PI,t.add(n)}Y(t,0,1.88,-1.12,4311295,2.1,.35,{depthTest:!0,sy:.9}),Y(t,0,1.24,-1.15,6021887,1.5,.4,{depthTest:!0,sy:.3});let D=new fr,O=new Float32Array(126);for(let e=0;e<42;e++){let t=e*2.39996,n=.35+e*37%100/100*.55;O[e*3]=Math.cos(t)*n,O[e*3+1]=-.1+e*53%100/100*1,O[e*3+2]=Math.sin(t)*n*.55}D.setAttribute(`position`,new tr(O,3));let k=new Li(D,new Mi({color:9431295,size:.05,transparent:!0,opacity:.8,depthWrite:!1,blending:2,map:Kl(`rgba(255,255,255,0.9)`,`rgba(255,255,255,0.05)`,64),toneMapped:!1}));k.position.set(0,1.95,-1.15),t.add(k);let ee=(e,t,n)=>Xl(256,160,[{text:e,x:18,y:34,size:27,color:`#bcefff`,font:`cn`,weight:600,spacing:2},{text:t,x:18,y:82,size:19,color:`#7fb9cf`,font:`mono`,weight:500},{text:n,x:18,y:116,size:19,color:`#e8c68c`,font:`mono`,weight:500}],{bg:`#081621`,border:`#2b6a82`,accent:`#4bd2f0`}),te=new Zn({map:ee(`第一特遣队`,`30 OFFICERS`,`T-30 DAYS`),transparent:!0,opacity:.88,toneMapped:!1,side:2}),ne=new Zn({map:ee(`恒星际飞船`,`FUSION DRIVE`,`STATUS: 0%`),transparent:!0,opacity:.88,toneMapped:!1,side:2}),A=Nl(t,.92,.58,-1.35,2.42,-1.55,te,{ry:.25}),re=Nl(t,.92,.58,1.42,2.32,-1.7,ne,{ry:-.3});pu(t,3360348,.88);let j=gu(t,16765600,190,[2.2,4.35,3.2],[.3,1.05,-1.2],.6,.8,16,!0);j.castShadow=!0,hu(t,16758382,20,[-3.4,2.9,1.2],10,2),hu(t,7320831,26,[-2,2.8,-4.6],12,2),hu(t,5561599,18,[0,1.95,-1],7.5,2);let M=t.children[t.children.length-1],ie=Vu(`zhang`,Bu(`zhangUniform`),{heightM:1.83,castShadow:!0});t.add(ie.root);let ae=Vu(`chang`,Bu(`changUniform`),{heightM:1.79,castShadow:!0});t.add(ae.root),ie.root.position.set(1.38,0,.12),ie.root.rotation.y=-2.12,ae.root.position.set(-.86,0,-1.28),ae.root.rotation.y=.52;let N=0;return[{id:`strategy`,start:75,end:103,enter:()=>{uu(e,t,330258,null),ie.root.position.set(1.38,0,.12),ie.root.rotation.y=-2.12,ae.root.position.set(-.86,0,-1.28),ae.root.rotation.y=.52,fu(e,[-3.1,1.96,5.5],[-.12,1.68,-1.7],37)},update:({localTime:t,time:n})=>{let r=Al(t,[[0,[-3.1,1.96,5.5]],[13,[-2.2,1.82,4.95]],[21,[-1.32,1.72,4.4]],[28,[-.72,1.68,3.9]]]),i=Al(t,[[0,[-.15,1.72,-1.8]],[13,[-.05,1.62,-1.55]],[21,[.2,1.6,-1.35]],[28,[.4,1.68,-1.2]]]);fu(e,[r[0],r[1]+Math.sin(n*.47)*.015,r[2]],i,W(37,34.2,G(U(t/28))),Math.sin(n*.28)*.0025);let a=G(U((t-14.3)/.7)),o=Math.sin(U((t-.6)/5.6)*Math.PI),s=G(U((t-19.2)/1.2)),c=W(.24+Math.sin(t*.45)*.06,.1,a),u={lift:Math.sin(t*1.2)*.055,hips:[.02,.02-s*.08,0],neck:[.03+s*.03+Math.sin(t*.7)*.018,c,0],armR:[W(.28,-.92,Math.max(o*.9,a*.85))+Math.sin(t*.9)*.025,0,W(.12,-.35,Math.max(o*.8,a*.5))],armL:[.24,0,-.12],legR:[0,0,0],legL:[0,0,0]};gl(ae,u);let d=G(U((t-19.3)/.8)),f=Dl(U((t-19.2)/1.4));ie.root.position.set(1.38-f*.12,0,.12-f*.24),ie.root.rotation.y=-2.12+f*.06;let p=G(U((t-26.4)/1.5)),m={lift:-.18+Math.sin(t*1.15)*.028,hips:[.015-d*.035,.06-d*.06,0],neck:[.02-p*.05+d*.02,W(.04+Math.sin(t*.36)*.035,.16+Math.sin(t*1.8)*.03,d)-p*.1,0],armR:[W(.24,.06,d),0,W(.12,.05,d)],armL:[W(.24,.08,d),0,W(-.12,-.05,d)],legR:[0,0,0],legL:[0,0,0]};gl(ie,m),N+=.016,x.rotation.y=t*.24,x.rotation.x=.18+Math.sin(t*.3)*.04,v.position.y=1.95+Math.sin(t*.9)*.035,C.rotation.y=-t*.45,k.rotation.y=t*.16,k.position.y=1.95+Math.sin(t*.9+.6)*.05,A.position.y=2.42+Math.sin(t*.7)*.03,re.position.y=2.32+Math.sin(t*.7+1.2)*.03,b.opacity=.86+Math.sin(t*2.2)*.05,M.intensity=16+Math.sin(t*2.4)*2.5+o*4,l.rotation.y=.8+t*.008,E.opacity=.05+Math.sin(t*3.1)*.012},leave:()=>du(t)}]}function Ed(){return Ll(64,64,(e,t,n)=>{e.fillStyle=`#20272c`,e.fillRect(0,0,t,n),e.fillStyle=`#2a3339`,e.fillRect(0,0,t/2,n/2),e.fillRect(t/2,n/2,t/2,n/2),e.fillStyle=`rgba(0,0,0,0.35)`,e.fillRect(0,0,t,2),e.fillRect(0,n/2,t,2),e.fillRect(0,0,2,n),e.fillRect(t/2,0,2,n)},{nearest:!0,repeat:[1,1]})}function Dd(e){let t=new V;t.name=`world:workshop`,t.visible=!1,e.scene.add(t);let n=Hl(`#28343a`,`#182126`,`#3d4d55`),r=Nl(t,12,10,0,0,-.2,Wl(Ed(),[6,5],{roughness:.52,metalness:.32}),{rx:-Math.PI/2});r.receiveShadow=!0;let i=Wl(n,[3,2],{roughness:.74,metalness:.25,color:9411232});J(t,.26,3.7,9.6,-5.2,1.85,-.3,i,{receive:!0}),J(t,.26,3.7,9.6,5.2,1.85,-.3,i,{receive:!0}),J(t,10.5,3.7,.26,0,1.85,-4.4,i,{receive:!0}),J(t,10.6,.25,9.8,0,3.7,-.3,K(856856,{roughness:.88})),J(t,.08,.22,9.4,-5.04,1.2,-.3,K(2042673,{roughness:.7})),J(t,.08,.22,9.4,5.04,1.2,-.3,K(2042673,{roughness:.7}));for(let e of[-2.9,-.8,2.1])J(t,9.8,.11,.11,0,3.38,e,q(4937310,{roughness:.45,metalness:.6}));for(let e of[-2.6,.9,3.8])J(t,.1,.1,8.6,e,3.42,-.4,q(3818571,{roughness:.5,metalness:.55}));for(let e of[-2.4,2.4])J(t,1.7,.05,.24,e,3.55,.9,jl(12575474,1.5,7374223));let a=q(3029568,{roughness:.6,metalness:.42}),o=-4.95;J(t,.7,2.2,3.6,o,1.1,-2.5,K(2107951,{roughness:.8}));for(let e=0;e<4;e++)J(t,.74,.07,3.7,o,.42+e*.58,-2.5,a);let s=[3754063,5069922,2964032,6115901,3820126],c=Ol(88);for(let e=0;e<12;e++){let n=Math.floor(e/3),r=-3.9+e%3*1.1+(c()-.5)*.2,i=.45+c()*.2,a=.25+c()*.2;J(t,.5,a,i,-4.8500000000000005,.46+n*.58+a/2,r,K(s[e%s.length],{roughness:.8}),{cast:!1})}let l=new V;l.position.set(-4.83,2.32,-1.65),l.rotation.y=.2,t.add(l);let u=q(12041666,{roughness:.45,metalness:.55}),d=q(13148241,{roughness:.35,metalness:.65});J(l,.26,.3,1.15,0,0,0,u),J(l,.16,.2,.5,0,.06,.72,u),J(l,.1,.12,.22,0,.06,1.05,K(2371642,{roughness:.4,metalness:.5}));for(let e of[-1,1]){for(let t of[-1,1])J(l,.14,.14,.24,e*.22,t*.2,-.55,d);J(l,.08,.62,.72,e*.4,0,-.22,K(2504518,{roughness:.45,metalness:.5})),J(l,.03,.5,.62,e*.44,0,-.22,d)}J(l,.03,.46,.5,0,.08,.12,jl(7329e3,.7,1850186)),J(t,.4,.05,.4,-4.83,2.07,-1.65,K(1712679,{roughness:.7}));let f=new V;f.position.set(-1.2,0,-1.5),t.add(f);let p=Wl(n,[1.8,1.2],{roughness:.55,metalness:.42,color:10134952}),m=K(1712936,{roughness:.7,metalness:.28}),h=q(5003874,{roughness:.45,metalness:.58}),g=K(1515814,{roughness:.72,metalness:.25});J(f,3.7,.46,1.95,0,.23,0,m,{cast:!0,receive:!0}),J(f,.85,1.72,1.85,-1.42,1.3,0,p,{cast:!0,receive:!0}),J(f,.85,1.72,1.85,1.42,1.3,0,p,{cast:!0,receive:!0}),J(f,3.7,.6,1.95,0,2.14,0,p,{cast:!0,receive:!0}),J(f,3,1.2,.22,0,1.25,-.82,g,{receive:!0}),J(f,3,.3,1.2,0,.58,-.25,K(1186334,{roughness:.8}),{receive:!0});for(let e=0;e<5;e++)J(f,.36,.06,.9,-.9+e*.45,2.47,-.2,h);for(let e=0;e<7;e++)J(f,.07,1.2,.05,-.9+e*.3,1.26,-.68,K(2372152,{roughness:.62,metalness:.35}));for(let e=0;e<12;e++)J(f,.18,.07,.02,-1.55+e*.28,.29,.99,K(e%2==0?13869877:1710616,{roughness:.7}),{rz:.5});Nl(f,1.5,.28,-.3,2.14,.985,new Zn({map:Xl(512,96,[{text:`高精度数控车床`,x:30,y:38,size:40,color:`#dbe7ec`,font:`cn`,weight:700,spacing:3},{text:`CNC—7  /  MODEL WORKSHOP`,x:32,y:74,size:21,color:`#7fc2d4`,font:`mono`,weight:500,spacing:2}],{bg:`#1c282e`,border:`#50666f`,accent:`#d3a335`}),toneMapped:!1}));let _=jl(16773328,2.8,10259828);J(f,.8,.06,.24,-.05,1.78,.22,_),Y(f,-.05,1.72,.3,16771264,.95,.5,{depthTest:!0,sy:.7});let v=hu(t,16769718,28,[-1.25,1.45,-1.15],4.5,2),y=q(6121582,{roughness:.38,metalness:.7});J(f,.2,.46,.46,-.56,1.15,.05,q(3753034,{roughness:.5,metalness:.55})),J(f,.14,.3,.3,-.42,1.15,.05,y);for(let[e,t]of[[.18,0],[-.18,0],[0,.18],[0,-.18]])J(f,.12,.07,.07,-.35,1.15+e,.05+t,h);J(f,.3,.34,.34,.64,1.15,.05,q(4082256,{roughness:.45,metalness:.55})),J(f,.2,.14,.14,.46,1.15,.05,y);let b=(e,t,n,r)=>r>3.25?2038809:t%3==0?9733487:t%3==1?(e+n)%2==0?5261634:3880497:(e+n)%2==0?3025446:4603961,x=au(4,30,b,.03),S=new V;S.position.set(-.05,1.15,.05),S.rotation.z=Math.PI/2,f.add(S);let C=new B(x,Ml({roughness:.46,metalness:.55}));S.add(C);let w=new V;w.position.set(.4,.86,.34),f.add(w),J(w,.46,.14,.5,0,0,-.05,q(4148050,{roughness:.48,metalness:.55})),J(w,.2,.28,.2,0,.22,.16,q(5858925,{roughness:.4,metalness:.62})),J(w,.28,.07,.3,0,.37,.22,q(2831160,{roughness:.45,metalness:.55})),J(w,.14,.12,.26,0,.43,.27,q(12165196,{roughness:.35,metalness:.68})),J(w,.08,.12,.1,0,.53,.15,jl(16762734,.6,10192467));let T=new On;T.position.set(0,.56,.09),w.add(T),J(f,2.8,.09,.22,0,.79,-.2,q(4872030,{roughness:.4,metalness:.65})),J(f,.08,.5,.08,-.62,1.5,.3,q(4938338,{roughness:.5,metalness:.55}),{rz:.25});let E=Kl(`rgba(200,236,255,0.5)`,`rgba(140,200,240,0.05)`,64),D=[];for(let e=0;e<6;e++){let t=new fi(new Qr({map:E,transparent:!0,opacity:0,depthWrite:!1,blending:2,toneMapped:!1}));t.position.set(-.2+e*.03,1.2,.2),t.scale.set(.4,.3,1),f.add(t),D.push(t)}let O=Kl(`rgba(255,255,236,1)`,`rgba(255,150,50,0.4)`,64),k=[];for(let e=0;e<26;e++){let t=new fi(new Qr({map:O,color:e%3==0?16770984:16752970,transparent:!0,opacity:0,depthWrite:!1,blending:2,toneMapped:!1}));t.scale.set(.045,.045,1),f.add(t),k.push(t)}let ee=new Er(.018,.012,.034),te=jl(13998666,.55,8280620),ne=new Ci(ee,te,46);ne.frustumCulled=!1,f.add(ne);let A=new On;for(let e=0;e<46;e++)A.position.set(.3,1.1,.2),A.scale.setScalar(.001),A.updateMatrix(),ne.setMatrixAt(e,A.matrix);ne.instanceMatrix.needsUpdate=!0;let re=new _a(16752714,0,2.6,2);re.position.set(.2,1.2,.22),f.add(re);let j=au(4,3,b,.03),M=Ml({roughness:.6,metalness:.32,color:9405559}),ie=[{mesh:new B(j,M),dropT:2.2,startX:.36,startY:1.15},{mesh:new B(j,M),dropT:4.8,startX:.02,startY:1.15},{mesh:new B(j,M),dropT:7.4,startX:-.32,startY:1.15}];for(let e of ie)e.mesh.rotation.z=Math.PI/2,e.mesh.visible=!1,f.add(e.mesh);J(f,1.5,.16,.5,-.02,.7,.22,K(922904,{roughness:.82})),J(f,1.6,.06,.06,-.02,.79,.48,h);let ae=new Ui({color:10475752,transparent:!0,opacity:.075,roughness:.1,metalness:.25,depthWrite:!1}),N=Nl(f,1.86,1.26,0,1.2,.87,ae);N.renderOrder=4,J(f,2.02,.06,.08,0,1.83,.9,m),J(f,2.02,.06,.08,0,.57,.9,m),J(f,.06,1.32,.08,-1,1.2,.9,m),J(f,.06,1.32,.08,1,1.2,.9,m),J(f,1,1.3,.07,1.5,1.2,.95,K(3819343,{roughness:.5,metalness:.4})),J(f,.86,.72,.02,1.5,1.25,.99,ae,{order:4}),J(f,.06,.34,.06,1.13,1.2,1,h);let oe=new V;oe.position.set(1.42,1.42,.97),f.add(oe);let se=Xl(360,240,[{text:`CNC—7`,x:20,y:34,size:30,color:`#bdf3ff`,font:`mono`,weight:600,spacing:2},{text:`METEROIC IRON / 36 PCS`,x:20,y:64,size:16,color:`#6fbfd6`,font:`mono`,weight:500},{text:`S 2400 RPM`,x:20,y:106,size:22,color:`#e9f7ff`,font:`mono`,weight:500},{text:`F 0.08 MM/R`,x:20,y:138,size:22,color:`#e9f7ff`,font:`mono`,weight:500},{text:`TARGET  Ø 7.62`,x:20,y:170,size:22,color:`#ffd38a`,font:`mono`,weight:500},{text:`STATUS  RUN`,x:20,y:208,size:20,color:`#8bf0b8`,font:`mono`,weight:600}],{bg:`#06151b`,border:`#2e6573`,grid:!0,accent:`#4fd2ea`});J(oe,.74,.58,.1,0,.18,0,K(1252128,{roughness:.5,metalness:.4})),Nl(oe,.64,.44,0,.2,.052,new Zn({map:se,toneMapped:!1}));let ce={green:jl(7336100,1.4,2976326),amber:jl(16760674,1.2,8083752),red:jl(16735306,1.2,7285023),gray:K(6056562,{roughness:.55,metalness:.3})};J(oe,.11,.08,.05,-.22,-.22,.055,ce.green),J(oe,.11,.08,.05,-.08,-.22,.055,ce.amber),J(oe,.11,.08,.05,.06,-.22,.055,ce.red);let le=ce.green;J(oe,.11,.08,.05,.2,-.22,.055,ce.gray),J(oe,.16,.16,.08,.55,.06,.03,q(4871516,{roughness:.45,metalness:.55})),J(oe,.07,.07,.11,.55,.06,.09,ce.amber);let ue=hu(t,6543088,10,[.15,1.45,-.4],3.5,2);J(oe,.05,.04,.05,-.24,-.34,.06,ce.gray);let P=new V;P.position.set(1.5,0,.26),t.add(P),J(P,1.2,.06,.86,0,.83,0,q(4805723,{roughness:.5,metalness:.5}));for(let[e,t]of[[-.52,-.35],[.52,-.35],[-.52,.35],[.52,.35]])J(P,.05,.83,.05,e,.415,t,q(3358276,{roughness:.55,metalness:.45}));J(P,1.12,.035,.78,0,.32,0,q(3818827,{roughness:.55,metalness:.45}));for(let[e,t]of[[-.48,-.32],[.48,-.32],[-.48,.32],[.48,.32]])J(P,.12,.14,.08,e,.075,t,K(1316891,{roughness:.82}));J(P,1.02,.055,.76,0,.89,0,q(2963261,{roughness:.5,metalness:.5})),J(P,.96,.02,.7,0,.92,0,K(1581349,{roughness:.7}));for(let[e,t,n,r]of[[0,.395,1.04,.04],[0,-.395,1.04,.04],[.52,0,.04,.82],[-.52,0,.04,.82]])J(P,n,.07,r,e,.925,t,q(4871773,{roughness:.5,metalness:.5}));let de=[];for(let e=0;e<6;e++)for(let t=0;t<6;t++){let n=new B(j,M);n.scale.setScalar(.55),n.position.set((t-2.5)*.15,.93+.026,(e-2.5)*.12),n.rotation.y=(e*6+t)*1.7%Math.PI,n.castShadow=!1,P.add(n),de.push(n)}let F=new V;F.position.set(-.53,.99,.2),P.add(F),J(F,.14,.1,.09,0,.05,0,q(4082256,{roughness:.45,metalness:.58})),J(F,.2,.035,.07,.14,.065,0,q(14139514,{roughness:.28,metalness:.8}),{rz:.12}),J(F,.08,.05,.06,.25,.082,0,q(16773312,{roughness:.2,metalness:.85}));let fe=bd(.8);fe.position.set(-.68,.97,.16),fe.scale.setScalar(.95),P.add(fe);let pe=pu(t,4675686,.82),me=mu(t,11127272,1.25,[3.5,6,4.5],[-.4,1.1,-1.2],{mapSize:1024,near:1,far:28,left:-7,right:7,top:8,bottom:-4});me.castShadow=!0,hu(t,7311544,12,[-3.3,2.5,1.8],10,2),hu(t,16760704,14,[2.4,2.7,-1.9],9,2);let I=gu(t,16773330,0,[1.25,3.25,1.6],[1.48,.95,.25],.32,.7,8,!1),he=Vu(`zhangGoggles`,Bu(`zhangWork`),{heightM:1.82,castShadow:!0});t.add(he.root),new z(-1.25,1.15,-1.45);let ge=new z,_e=k.map((e,t)=>({phase:t/k.length,speed:.75+t*37%100/100*1.1,ang:t*73%360/360*Math.PI*2,up:.35+t*29%100/100*.8,size:.032+t*13%100/100*.04})),L=D.map((e,t)=>({phase:t/D.length,drift:(t-2.5)*.08}));function ve(e,t,n,r){C.rotation.y=n?e*32:0,w.position.x=r,ce.green.emissiveIntensity=n?2.4:.35,ce.amber.emissiveIntensity=n?1.8+Math.sin(e*6.1)*.5:.35,_.emissiveIntensity=n?2.9:1.9,ge.set(-1.2+r,1.15,-1.3);let i=r;k.forEach((n,a)=>{let o=_e[a],s=((e*o.speed+o.phase)%1+1)%1,c=s*.7,l=Math.cos(o.ang)*(.5+o.speed*.45)*(r<0?1:-1),u=.22+Math.abs(Math.sin(o.ang))*.4,d=o.up;n.position.set(i+l*c,1.13+d*c-2.6*c*c,.16+u*c);let f=o.size*(1-s*.72);n.scale.set(f,f,1),n.material.opacity=t?(1-s)**1.3*.95*(.6+.4*Math.sin(a*3.3+e*20)):0,n.visible=t}),re.intensity=t?6+Math.sin(e*34)*3+Math.sin(e*57)*2:0;for(let n=0;n<46;n++){let a=((e*.75+n*.137)%1+1)%1,o=n*2.399+.4,s=.12+a*(.38+n%5*.05),c=i+Math.cos(o)*s-(r<0?-1:1)*a*.16,l=1.0799999999999998+Math.sin(o*.7)*.1-a*a*.34+.12*a,u=.24+Math.abs(Math.sin(o))*.26*a;A.position.set(c,Math.max(.8,l),u),A.rotation.set(e*7+n,e*5+o,n),A.scale.setScalar(t?.8+n%4*.12:.001),A.updateMatrix(),ne.setMatrixAt(n,A.matrix)}ne.instanceMatrix.needsUpdate=!0,D.forEach((n,r)=>{let a=L[r],o=((e*.34+a.phase)%1+1)%1;n.position.set(i-.1+a.drift*(.4+o),1.26+o*.4,.28+o*.14);let s=.25+o*.55;n.scale.set(s*1.2,s,1),n.material.opacity=t?Math.sin(Math.PI*o)*.2:0,n.visible=t});for(let t of ie){let n=e-t.dropT;if(n<0)t.mesh.visible=!1;else{t.mesh.visible=!0;let e=Math.min(.8,n*2.2),r=n>.36?Math.max(0,1-(n-.36)*3.5)*.08:0;t.mesh.position.set(t.startX,1.15-e*.48+r,.2),t.mesh.rotation.z=Math.PI/2+Math.min(.5,n*1.2),t.mesh.rotation.x=Math.min(.8,n*1.8)}}}return[{id:`workshop-lathe`,start:103,end:114,enter:()=>{uu(e,t,527891,new qr(659992,10,27)),he.root.position.set(.62,0,-.22),he.root.rotation.y=-1.98,he.showClothes(!0),I.intensity=0,F.visible=!0,pe.intensity=.8,me.intensity=1.2,v.intensity=6.5,fu(e,[2.2,1.72,4.3],[-.42,1.32,-.95],36)},update:({localTime:t,time:n})=>{let r=Al(t,[[0,[2.25,1.74,4.35]],[11,[1.58,1.58,3.3]]]),i=Al(t,[[0,[-.35,1.34,-.95]],[11,[-.58,1.28,-1.05]]]),a=t>1.7,o=G(U((t-1.7)/1.4)),s=W(.62,-.5,G(U((t-2.2)/8.8))),c=o*.008;fu(e,[r[0]+Math.sin(n*37)*c,r[1]+Math.sin(n*29)*c,r[2]],i,35.5-o*1.2,Math.sin(n*.32)*.002);let l=Math.sin(U((t-.5)/1.25)*Math.PI),u={lift:Math.sin(t*1.2)*.05,hips:[.03,.05,0],neck:[.14+Math.sin(t*.8)*.02,.16,0],armR:[-.72-l*.46+Math.sin(t*1.2)*.035,.05,.2-l*.08],armL:[.18,0,-.1],legR:[.03,0,0],legL:[-.03,0,0]};gl(he,u),ve(t,a,a,s),v.intensity=a?6.4+Math.sin(n*17)*.5:5.6,ue.intensity=9+o*3+Math.sin(n*3.1)*.8},leave:()=>du(t)},{id:`workshop-cut`,start:114,end:124,enter:()=>{uu(e,t,527891,new qr(659992,8,22)),he.root.position.set(.62,0,-.22),he.root.rotation.y=-1.98,I.intensity=0,F.visible=!0,pe.intensity=.58,me.intensity=.62,v.intensity=2.6,fu(e,[-.02,1.42,.38],[-1.32,1.15,-1.44],31)},update:({localTime:t,time:n})=>{let r=Al(t,[[0,[-.02,1.43,.4]],[10,[-.22,1.3,.08]]]),i=W(.6,-.56,U((t-.15)/9.6));fu(e,[r[0]+Math.sin(n*41)*.005,r[1]+Math.sin(n*33)*.004,r[2]],[-1.32+Math.sin(n*13)*.004,1.15,-1.44],31-G(U(t/10))*1.5,Math.sin(n*.5)*.0025),gl(he,{lift:Math.sin(t*1.2)*.05,hips:[.03,.05,0],neck:[.14,.16,0],armR:[-.9,.05,.16],armL:[.18,0,-.1],legR:[.03,0,0],legL:[-.03,0,0]}),ve(t+1.6,!0,!0,i),v.intensity=2.5+Math.sin(n*19)*.35,ue.intensity=5.5},leave:()=>{ie.forEach(e=>e.mesh.visible=!1),du(t)}},{id:`workshop-collect`,start:124,end:131,enter:()=>{uu(e,t,527891,new qr(659992,9,24)),he.root.position.set(.3,0,.56),he.root.rotation.y=1.76,I.intensity=30,F.visible=!0,w.position.x=-.56,ie.forEach(e=>e.mesh.visible=!1),pe.intensity=.68,me.intensity=.8,v.intensity=1.8,fu(e,[1.88,1.72,1.6],[1.25,.98,.3],32)},update:({localTime:t,time:n})=>{let r=Al(t,[[0,[1.9,1.73,1.62]],[7,[1.72,1.5,1.2]]]),i=Al(t,[[0,[1.25,.98,.3]],[7,[1.38,.98,.28]]]);fu(e,[r[0],r[1]+Math.sin(n*.55)*.012,r[2]],i,32-G(U(t/7))*2,Math.sin(n*.3)*.002),ve(9.8,!1,!1,-.56),te.emissiveIntensity=.1,v.intensity=12,ue.intensity=6,le.emissiveIntensity=.5;let a=G(U((t-4.1)/1.45)),o=t<4?Math.sin(t*4.8):0,s=G(U((t-.25)/1.2))*(1-a*.55),c={lift:-.12+Math.sin(t*1.2)*.025,hips:[.05+s*.16,-.05+a*.1,0],neck:[.12+s*.32-a*.1,.24+a*.08,0],armR:[W(-1.06-o*.06,.1,a)+Math.sin(t*1.2)*.02,0,W(.2+o*.16,.12,a)],armL:[W(-1.05+Math.sin(t*1.1)*.03,.05,a),0,W(.32,-.08,a)],legR:[.06,0,.03],legL:[-.04,0,-.03]};gl(he,c),t>4.92?F.visible=!1:F.visible=!0,I.intensity=30+Math.sin(n*5.2)*1.5},leave:()=>du(t)}]}function Od(e){let t=new V;t.name=`world:basement`,t.visible=!1,e.scene.add(t);let n=zl(`#4c4038`,`#5e5046`,`#2a231e`),r=Vl(`#302e2b`,`#403c37`,`#201e1c`),i=Bl(`#3a2a1a`,`#251a0f`,`#523c26`),a=Nl(t,8.2,7.4,0,0,.1,Wl(r,[5,5],{roughness:.92}),{rx:-Math.PI/2});a.receiveShadow=!0;let o=Wl(n,[5,4],{roughness:.94});J(t,.24,2.85,7.2,-3.7,1.425,.1,o,{receive:!0}),J(t,.24,2.85,7.2,3.7,1.425,.1,o,{receive:!0}),J(t,7.6,2.85,.24,0,1.425,-3.35,o,{receive:!0}),J(t,7.6,2.85,.24,0,1.425,3.75,o,{receive:!0}),J(t,7.6,.18,7.2,0,2.82,.1,K(1512208,{roughness:.96}));for(let e=0;e<6;e++)J(t,.2,.24,7,-3.2+e*1.28,2.68,.1,K(2300950,{roughness:.92}));J(t,.05,.7,7,-3.56,.35,.1,K(2827552,{roughness:.98,transparent:!0,opacity:.55})),J(t,7.1,.7,.05,0,.35,-3.2,K(2827552,{roughness:.98,transparent:!0,opacity:.55}));let s=q(4867132,{roughness:.55,metalness:.55});for(let e of[2.36,2.48])J(t,7,.09,.09,0,e,-3.12,s),J(t,.09,.09,6.2,-3.5,e,.2,s);for(let e of[-2.4,-.8,.9,2.5])J(t,.15,.28,.15,e,2.42,-3.12,q(6051146,{roughness:.5,metalness:.55}));J(t,.18,.5,.18,-1.4,2.14,-3.06,q(5851707,{roughness:.5,metalness:.5})),J(t,.44,.06,.07,-1.4,2.06,-2.96,q(9390645,{roughness:.46,metalness:.45}),{rz:.5}),J(t,.46,.6,.16,2.88,1.82,-3.22,K(4016708,{roughness:.62,metalness:.32})),J(t,.34,.1,.03,2.88,2,-3.12,jl(10479528,1,3496506)),J(t,.08,.15,.05,2.88,1.64,-3.11,K(1776667,{roughness:.7})),J(t,5.2,.025,.025,-.6,2.68,-3.22,K(1380879,{roughness:.9})),J(t,1,1.5,.7,-2.92,.75,-2.62,K(4014136,{roughness:.72,metalness:.25})),J(t,.12,1.1,.12,-2.92,1.95,-2.9,s),J(t,.6,.09,.07,-2.92,1.25,-2.24,q(9067834,{roughness:.5,metalness:.5})),J(t,.24,.24,.08,-2.72,.95,-2.25,q(6187114,{roughness:.45,metalness:.55})),J(t,1.6,.06,.34,1.85,1.72,-3.1,l()),J(t,1.6,.06,.34,1.85,1.24,-3.1,l()),J(t,.06,1.44,.3,1.1,1.48,-3.12,l()),J(t,.06,1.44,.3,2.6,1.48,-3.12,l());let c=[4872013,7035453,3885650,6047286,4936258];for(let e=0;e<7;e++){let n=1.28+e%4*.34,r=e<4?1.77:1.29;J(t,.18,.24+e%2*.06,.18,n,r+.12,-3.08,K(c[e%5],{roughness:.5,metalness:.2})),J(t,.2,.04,.2,n,r+.26+e%2*.03,-3.08,q(7170654,{roughness:.5,metalness:.5}))}function l(){return Wl(i,[1.2,.3],{roughness:.86})}for(let e=0;e<6;e++)J(t,.95,.08,.36,2.95,.28+e*.38,-1.2-e*.3,l(),{receive:!0});J(t,.08,2.4,.08,3.42,1.85,-1.1,l(),{rz:-.38}),J(t,.08,2.4,.08,3.42,1.85,-2.62,l(),{rz:-.38}),J(t,.05,.05,2.2,3.5,1.35,-1.85,l(),{rx:.2}),Nl(t,1,2,3.05,2.1,-3.12,new Zn({color:461325,toneMapped:!1})),Y(t,3.2,2,-2.8,6194348,2,.24,{depthTest:!0}),hu(t,5931698,9,[3.1,2.1,-2.3],5,2);let u=new V;t.add(u),J(u,2.7,.09,1.3,0,.865,.06,Wl(i,[2.2,1],{roughness:.72}),{cast:!0,receive:!0}),J(u,2.45,.09,1.08,0,.79,.06,K(2365970,{roughness:.88}));for(let[e,t]of[[-1.2,-.48],[1.2,-.48],[-1.2,.6],[1.2,.6]])J(u,.11,.8,.11,e,.4,t,K(2891284,{roughness:.86}),{cast:!0,receive:!0});J(u,2.3,.06,.07,0,.36,.06,K(2891284,{roughness:.86})),J(u,2.05,.02,.86,.02,.921,.08,K(2243120,{roughness:.96}),{receive:!0});let d=new V;t.add(d);let f={b:12094021,B:14662512,d:8872495,k:7229735},p={t:12164198,T:14730116,d:9137727},m={m:4867134,M:7103065,d:2893861},h=Tl({palette:f,layers:[[`...`,`b..`,`b..`,`b..`,`b..`,`.b.`,`.b.`],[`...`,`b..`,`b..`,`b..`,`b..`,`.b.`,`.b.`],[`...`,`b..`,`b..`,`b..`,`b..`,`.b.`,`.b.`]],axis:`x`,voxel:.39}),g=Tl({palette:p,layers:[[`...`,`.t.`,`.t.`,`.T.`,`.t.`,`.d.`],[`...`,`.t.`,`.t.`,`.T.`,`.t.`,`.d.`],[`...`,`.t.`,`.t.`,`.T.`,`.t.`,`.d.`]],axis:`x`,voxel:.39}),_=Tl({palette:m,layers:[[`...`,`.m.`,`.m.`,`.M.`,`.m.`,`.d.`],[`...`,`.m.`,`.m.`,`.M.`,`.m.`,`.d.`],[`...`,`.m.`,`.m.`,`.M.`,`.m.`,`.d.`]],axis:`x`,voxel:.39}),v=1.8/32,y=new Ui({vertexColors:!0,roughness:.38,metalness:.72}),b=new Ui({vertexColors:!0,roughness:.5,metalness:.55});J(d,.68,.025,.55,-.72,.943,.1,K(4008476,{roughness:.9})),J(d,.62,.03,.5,-.72,.95,.1,K(2234900,{roughness:.92}));let x=[];for(let e=0;e<6;e++)for(let t=0;t<6;t++){let n=new B(h,b);n.scale.setScalar(.6*v),n.position.set(-.94+t*.086,1.011,-.06+e*.068),n.rotation.y=(e*6+t)*.37,d.add(n),x.push(n)}J(d,.36,.03,.26,.4,.945,.3,q(9401408,{roughness:.4,metalness:.62}));let S=[];for(let e=0;e<4;e++){let t=new B(g,y);t.scale.setScalar(.56*v),t.position.set(.29+e%2*.08,.985,.24+Math.floor(e/2)*.09),t.rotation.set(Math.PI/2,e*.8,.2),t.visible=!1,d.add(t),S.push(t)}J(d,.4,.03,.28,.4,.945,.02,K(1711135,{roughness:.68,metalness:.32}));let C=[];for(let e=0;e<8;e++){let t=new B(_,y);t.scale.setScalar(.56*v),t.position.set(.27+e%4*.078,.985+(e>3?.016:0),0+Math.floor(e/4)*.062),t.rotation.set(Math.PI/2,e*.9,.2),d.add(t),C.push(t)}let w=[];for(let e=0;e<4;e++){let t=new V,n=new B(h,y),r=new B(_,y);n.scale.setScalar(.7*v),r.scale.setScalar(.7*v),n.position.y=.0538,r.position.y=.1535,t.add(n,r),t.position.set(.1+e*.085,.931,-.26),t.visible=!1,d.add(t),w.push(t)}let T=new V;T.position.set(-.08,.931,.22),d.add(T),J(T,.11,.012,.19,0,.006,0,q(3950156,{roughness:.5,metalness:.5})),.012+.0691;let E=.2094,D=new B(h,y);D.position.y=.08109999999999999,D.scale.setScalar(.9*v);let O=new B(g,y);O.position.y=E,O.scale.setScalar(.9*v);let k=new B(_,y);k.position.y=E,k.scale.setScalar(.9*v),T.add(D,O,k);let ee=new V;ee.position.set(.52,.955,.22),d.add(ee);let te=q(7568255,{roughness:.36,metalness:.72});J(ee,.035,.02,.32,-.022,0,0,te,{ry:.16}),J(ee,.035,.02,.32,.022,.005,0,te,{ry:-.16}),J(ee,.03,.03,.11,-.04,0,.15,K(7027244,{roughness:.8})),J(ee,.03,.03,.11,.04,0,.15,K(7027244,{roughness:.8}));let ne=new V;ne.position.set(.62,.985,.02),ne.rotation.set(0,.4,Math.PI/2-.15),d.add(ne),J(ne,.07,.24,.055,0,0,0,K(14541020,{roughness:.5,metalness:.15})),J(ne,.071,.1,.057,0,.02,0,K(4031672,{roughness:.5})),J(ne,.035,.07,.035,0,.16,0,K(2965064,{roughness:.5})),J(d,.016,.016,.22,.05,.955,.36,K(14142388,{roughness:.8}),{ry:.5});let A=od();A.scope.visible=!1,A.group.position.set(.98,.952,-.1),A.group.rotation.set(0,-.65,Math.PI/2),A.group.scale.setScalar(1.05*v),d.add(A.group);let re=new V;re.position.set(.86,.96,.24),d.add(re),J(re,.05,.03,.24,0,0,0,q(2962491,{roughness:.45,metalness:.6}),{ry:.4}),J(re,.05,.03,.24,.1,.008,.03,q(2962491,{roughness:.45,metalness:.6}),{ry:-.25});let j=new B(A.scopeMesh.geometry,b);j.position.set(.78,.962,.34),j.rotation.set(0,.5,0),j.scale.setScalar(.8*v),d.add(j);let M=new V;M.position.set(0,.935,.1),t.add(M);let ie=new Ui({color:10128234,roughness:.96}),ae=new Ui({color:8746837,roughness:.97});J(M,.96,.035,.66,0,.015,0,ae,{receive:!0}),J(M,.98,.022,.08,0,.04,.31,K(11974058,{roughness:.92})),J(M,.98,.022,.08,0,.04,-.31,K(11974058,{roughness:.92})),J(M,.26,.04,.56,-.36,.055,0,ie,{rz:.05}),J(M,.26,.04,.56,.36,.055,0,ie,{rz:-.05}),J(M,.56,.02,.4,0,.04,0,K(14078660,{roughness:.95}));let N=new V;N.position.set(0,.05,.02),M.add(N),J(N,.46,.15,.3,0,.075,0,K(9383726,{roughness:.72}),{cast:!0,receive:!0}),J(N,.48,.035,.32,0,.145,0,K(10894392,{roughness:.66}),{receive:!0}),J(N,.36,.02,.07,.02,.167,.07,K(14133665,{roughness:.7}),{ry:.12}),J(N,.22,.02,.05,-.08,.168,-.07,K(13672857,{roughness:.7}),{ry:-.2}),J(N,.08,.02,.24,.16,.166,0,K(14463400,{roughness:.7}),{ry:.15}),J(N,.02,.1,.06,.235,.075,.06,K(14001564,{roughness:.75}));let oe=K(2821904,{roughness:.9});for(let[e,t,n,r]of[[-.12,.186,.06,.042],[.02,.186,-.04,.036],[.11,.186,.08,.034],[-.04,.186,.1,.03],[.15,.186,-.08,.048]])J(N,r,.014,r,e,t,n,oe,{ry:.2});let se=new V;se.position.set(.42,.03,-.14),se.rotation.y=-.5,M.add(se),J(se,.04,.018,.28,0,0,.08,q(11976386,{roughness:.22,metalness:.88})),J(se,.05,.035,.12,0,0,-.11,K(2760986,{roughness:.82}));let ce=new V;ce.position.set(.26,.055,.16),M.add(ce);let le=Ol(123);for(let e=0;e<9;e++){let t=cu(e%4,.095+le()*.05,{rough:.42,metal:.55,color:16777215});t.position.set((le()-.5)*.16,.035+le()*.03,(le()-.5)*.13),t.rotation.set(le()*3,le()*3,le()*3),ce.add(t)}M.visible=!1;let ue=new V;ue.position.set(-.05,0,-2.25),t.add(ue),J(ue,.52,.74,.48,0,.37,0,l(),{receive:!0,cast:!0}),J(ue,.6,.06,.55,0,.76,0,l(),{cast:!0});let P=new V;P.position.set(0,.79,0),ue.add(P),J(P,.62,.4,.42,0,.2,0,ie,{cast:!0,receive:!0}),J(P,.64,.07,.44,0,.06,0,ae,{cast:!0}),J(P,.64,.07,.44,0,.35,0,ae,{cast:!0}),J(P,.16,.42,.43,-.24,.2,0,K(9338719,{roughness:.96}),{rz:.05}),J(P,.13,.42,.43,.27,.2,0,K(8352341,{roughness:.96}),{rz:-.04}),J(P,.16,.12,.05,.22,.24,.215,K(14144968,{roughness:.92})),J(P,.12,.045,.045,.23,.28,.235,K(10471638,{roughness:.5,transparent:!0,opacity:.8})),J(P,.07,.07,.08,.27,.16,.235,K(13673340,{roughness:.85})),J(P,.66,.045,.46,0,.14,0,K(4405804,{roughness:.9})),J(P,.66,.045,.46,0,.3,0,K(4405804,{roughness:.9}));let de=[];for(let[e,t,n,r,i]of[[-.16,.27,.215,.055,1],[.02,.2,.215,.045,2],[.12,.31,.215,.05,3],[-.06,.33,.215,.04,4],[.1,.13,.235,.085,4]]){let a=J(P,r,r,.016,e,t,n,K(1774352,{roughness:.95}),{ry:.1});a.visible=!1,a.userData.shotIdx=i,a.userData.big=r>.07,de.push(a)}ue.visible=!1;let F=new V;F.position.set(0,2.72,-.12),t.add(F),J(F,.025,.42,.025,0,-.21,0,K(1709586,{roughness:.9})),J(F,.1,.1,.1,0,-.44,0,K(2893344,{roughness:.6,metalness:.4})),J(F,.1,.16,.1,0,-.56,0,jl(16762749,3,10516546)),Y(F,0,-.56,0,16757596,1.5,.72,{depthTest:!0});let fe=gu(t,16758117,0,[0,0,0],[0,0,0],1,.72,9,!0);fe.castShadow=!0,fe.shadow.mapSize.set(1024,1024),F.add(fe),F.add(fe.target),fe.position.set(0,-.58,0),fe.target.position.set(0,-2.2,0);let pe=hu(t,16754778,10,[0,2.1,-.12],7,2),me=pu(t,5194551,.62),I=mu(t,5465984,.35,[2.2,4.2,2.4],[0,1.1,-1]),he=hu(t,10335448,0,[2.3,2.15,1.6],8,2),ge=hu(t,16764831,0,[.9,2,1.85],7,2),_e=Vu(`zhangGoggles`,Bu(`zhangBasement`),{heightM:1.82,castShadow:!0});t.add(_e.root);let L=od();L.scope.visible=!0,L.group.visible=!1,_e.anchors.handR.add(L.group);let ve=Y(L.muzzle,0,0,.5,16765066,8.5,0,{depthTest:!1,order:30}),R=Y(L.muzzle,0,0,.8,16773840,4.2,0,{depthTest:!1,order:31}),ye=new B(new Hi(4.6,1.25),new Zn({color:16768160,transparent:!0,opacity:0,blending:2,depthWrite:!1,depthTest:!1,toneMapped:!1,side:2}));ye.renderOrder=30,ye.position.set(0,0,1),L.muzzle.add(ye);let be=ye.clone();be.rotation.z=Math.PI/2,be.scale.set(.9,.7,1),L.muzzle.add(be);let xe=new _a(16761466,0,9,2);xe.position.set(0,0,1.4),L.muzzle.add(xe);let Se=[],Ce=Ol(41);for(let e=0;e<16;e++){let e=new fi(new Qr({map:Kl(`rgba(206,190,160,0.6)`,`rgba(206,190,160,0.02)`,64),transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));e.scale.set(.05,.05,1),t.add(e),Se.push({sp:e,x:-1.6+Ce()*3,y:2.35+Ce()*.2,z:-2+Ce()*2.6,delay:Ce()*.5,fall:.16+Ce()*.2})}let we=[1.5,1.78,2.06,2.34],Te=[0,1,2,3].map(e=>{let t=1+e*2.5;return{start:t,tipFly:t+.35,insertStart:t+1.05,done:t+1.65,end:t+2.3}});function Ee(e){d.visible=e!==`test`,M.visible=e===`test`,ue.visible=e===`fire`,L.group.visible=e===`fire`,A.group.visible=e!==`fire`}function De(){O.visible=!0,k.visible=!1,k.position.set(0,.46940000000000004,0),S.forEach(e=>e.visible=!1),w.forEach(e=>e.visible=!1),de.forEach(e=>e.visible=!1),Se.forEach(e=>{e.sp.material.opacity=0,e.sp.position.set(e.x,e.y,e.z)}),A.group.visible=!0,ve.material.opacity=0,R.material.opacity=0,ye.material.opacity=0,be.material.opacity=0,xe.intensity=0}return[{id:`basement-make`,start:131,end:148,enter:()=>{uu(e,t,657414,new qr(854536,6,17)),_e.root.position.set(.08,0,-.9),_e.root.rotation.y=0,Ee(`make`),De(),me.intensity=.64,I.intensity=.55,he.intensity=0,ge.intensity=9,F.rotation.set(.02,0,.015),fe.intensity=11,fu(e,[.72,1.94,2.9],[.05,1.12,-.1],35)},update:({localTime:t,time:n})=>{let r=Al(t,[[0,[.74,1.96,2.94]],[6.5,[.52,1.76,2.4]],[17,[.26,1.56,1.98]]]),i=Al(t,[[0,[.04,1.14,-.12]],[6.5,[0,1.04,.02]],[17,[-.02,.99,.12]]]);fu(e,[r[0],r[1]+Math.sin(n*.5)*.012,r[2]],i,35-G(U(t/12))*4,Math.sin(n*.3)*.0025);let a=Math.sin(t*2.1)*.045,o=Math.sin(t*1.7+1.2)*.04,s={lift:-4.2+Math.sin(t*1.1)*.03,legR:[-1.45,0,.02],legL:[-1.45,0,-.02],hips:[.17,0,0],neck:[.34+Math.sin(t*.74)*.03,.04+Math.sin(t*.5)*.06,0],armR:[-1.14+a,.06,.3+Math.sin(t*1.3)*.04],armL:[-1.1+o,-.04,-.08+Math.cos(t*1.2)*.04]};gl(_e,s),F.rotation.x=.02+Math.sin(n*.8)*.01,F.rotation.z=.015+Math.cos(n*.7)*.008,fe.intensity=11+Math.sin(n*6.3)*.4;let c=-1;if(Te.forEach((e,n)=>{t>=e.start&&t<e.end&&(c=n,(t-e.start)/(e.end-e.start)),t>=e.done&&w[n]&&(w[n].visible=!0),t>=e.tipFly+.55&&S[n]&&(S[n].visible=!0)}),c<0)t<Te[0].start?(O.visible=!0,O.position.set(0,E,0),O.rotation.set(0,0,0),k.visible=!1):(O.visible=!1,k.visible=!0,k.position.set(0,E,0),k.rotation.set(0,0,0));else{let e=Te[c];O.visible=t<e.tipFly+.35;let n=U((t-e.tipFly)/.35);if(O.visible)if(t<e.tipFly)O.position.set(0,E,0),O.rotation.set(0,0,0);else{let e=Dl(n);O.position.set(e*.22,E+Math.sin(n*Math.PI)*.24+n*.015,.06+n*.07),O.rotation.z=n*.8}let r=U((t-e.insertStart)/(e.done-e.insertStart));k.visible=r>0,k.position.set(0,W(.46940000000000004,E,Dl(r)),0),k.rotation.y=(1-r)*1.4,k.rotation.z=(1-r)*.5}S.forEach((e,n)=>{if(e.visible){let r=Te[n],i=U((t-(r.tipFly+.55))/.3);e.scale.setScalar(.56*v*(.6+.4*G(i)))}})},leave:()=>du(t)},{id:`basement-fire`,start:148,end:158,enter:()=>{uu(e,t,591621,new qr(788743,6,16)),_e.root.position.set(.22,0,.92),_e.root.rotation.y=Math.PI,Ee(`fire`),De(),me.intensity=.82,I.intensity=.4,he.intensity=28,ge.intensity=0,fe.intensity=92,F.rotation.set(.03,0,.02),fu(e,[1.55,1.68,3.2],[-.15,1.28,-1.7],46)},update:({localTime:t,time:n})=>{let r=Al(t,[[0,[1.56,1.69,3.22]],[10,[1.22,1.55,2.7]]]),i=Al(t,[[0,[-.15,1.28,-1.7]],[10,[-.1,1.24,-1.9]]]);fu(e,[r[0],r[1]+Math.sin(n*.6)*.008,r[2]],i,46-G(U(t/10))*3,Math.sin(n*.3)*.002);let a=0,o=0;for(let e of we){let n=t-e;n>=0&&n<.1&&(a=Math.max(a,1-n/.1)),n>=0&&n<.22&&(o=Math.max(o,Math.exp(-n*14)))}let s=.155-o*.072+G(U((t-5.6)/1.4))*.34,c=G(U((t-5.6)/1.4)),l={lift:-.35+Math.sin(t*1.1)*.025+o*.1,hips:[-.01+o*.018,.06,0],neck:[.03+o*.012,.03,0],armR:[-Math.PI/2+s-c*.55+o*.02,.03,.1],armL:[-Math.PI/2+s-c*.5+.02,.03,-.26+c*.12],legR:[.1,0,.06],legL:[-.12,0,-.06]};gl(_e,l),_e.root.position.set(.22+o*.028,0,.92+o*.035),ve.material.opacity=a*.95,R.material.opacity=a,ye.material.opacity=a,be.material.opacity=a*.8,ve.scale.setScalar(5+a*7.5),R.scale.setScalar(2.2+a*3),ye.scale.set(.5+a*.85,.75+a*.6,1),be.scale.set((.5+a*.85)*.9,(.75+a*.6)*.8,1),xe.intensity=Math.max(0,a)*150;let u=t-we[0];if(u>0){let e=Math.exp(-u*.55)*G(U(u/.08)),t=.21*e*Math.sin(u*5.2+.4),n=.11*e*Math.cos(u*4.3+.2);F.rotation.z=.02+t,F.rotation.x=.03+n}else F.rotation.z=.02+Math.sin(n*.8)*.008,F.rotation.x=.03+Math.cos(n*.7)*.006;fe.intensity=92+a*26+Math.sin(n*6.3)*2.4,pe.intensity=8+a*24,de.forEach(e=>{let n=e.userData.shotIdx;e.visible=t>=we[n-1]+.04}),Se.forEach(e=>{let n=t-(we[0]+.08+e.delay);if(n<=0){e.sp.material.opacity=0;return}e.sp.position.set(e.x+Math.sin(n*1.3+e.delay*9)*.06,e.y-n*e.fall,e.z+Math.cos(n+e.delay)*.04);let r=.045+Math.min(.07,n*.03);e.sp.scale.set(r,r,1),e.sp.material.opacity=U(n*2.5)*U(1-n/6)*.7});let d=0;for(let e of we){let n=t-e;n>=0&&n<.3&&(d=Math.max(d,Math.exp(-n*18)*.014))}P.position.y=.79+d,P.rotation.z=d*5},leave:()=>du(t)},{id:`basement-test`,start:158,end:166,enter:()=>{uu(e,t,657414,new qr(854536,6,17)),_e.root.position.set(0,0,-.92),_e.root.rotation.y=0,Ee(`test`),De(),me.intensity=.64,I.intensity=.55,he.intensity=0,ge.intensity=8,fe.intensity=13,F.rotation.set(.03,0,.025),fu(e,[.84,1.44,1.32],[0,1.02,.1],31)},update:({localTime:t,time:n})=>{let r=Al(t,[[0,[.84,1.44,1.32]],[3.4,[.56,1.32,.95]],[5.2,[.76,1.56,1.55]],[8,[.9,1.6,1.62]]]),i=Al(t,[[0,[0,1.02,.08]],[3.4,[.18,1.04,.14]],[5.2,[.14,1.34,-.9]],[8,[.12,1.35,-.94]]]);fu(e,[r[0],r[1]+Math.sin(n*.6)*.008,r[2]],i,31-G(U((t-3.6)/1.4))*3.2,Math.sin(n*.3)*.002),F.rotation.z=.025+Math.sin(n*.8)*.008,fe.intensity=13+Math.sin(n*6.3)*.5;let a=G(U((t-3.3)/1.1)),o=Math.sin(U((t-5.2)/1.5)*Math.PI),s={lift:-4.2+Math.sin(t*1)*.03,legR:[-1.45,0,.02],legL:[-1.45,0,-.02],hips:[.16-a*.05,0,0],neck:[.34+a*.02+o*.08,.04-a*.03,0],armR:[-1.1-a*.12,.06,.3-a*.05],armL:[-1.05-a*.1,-.04,-.08]};gl(_e,s);let c=G(U((t-2.9)/1.3));ce.position.set(W(.26,.25,c),W(.055,.12,c),W(.16,.1,c)),ce.rotation.y=c*.25,ce.scale.setScalar(1-c*.05)},leave:()=>du(t)}]}var kd=null,Ad=null,jd=null,Md=null,Nd=null;function Pd(){return Ad||(Ad=q(12174024,{roughness:.46,metalness:.52}),jd=q(8292755,{roughness:.54,metalness:.46}),Md=q(3423818,{roughness:.56,metalness:.48}),Nd=q(12884562,{roughness:.38,metalness:.65}),kd=Wl(Hl(`#143a68`,`#0a2140`,`#2f6cb0`),[1,2.4],{roughness:.36,metalness:.55,color:8235490})),{body:Ad,alt:jd,dark:Md,gold:Nd,solar:kd}}function Fd(e,t){let{position:n,radius:r,segments:i=36,thickness:a=.6,depth:o=1.3,wings:s=!0,wingExt:c=3.2,wingHeight:l=3,airlockAngle:u=.72,mast:d=!0,seed:f=1}=t,p=Pd(),m=new V;m.position.set(...n),t.rotation&&m.rotation.set(...t.rotation),e.add(m);let h=jl(16767904,2.1,7034941),g=[],_=Ol(f*13+7),v=2*Math.PI*r/i;for(let e=0;e<i;e++){let t=e/i*Math.PI*2,n=Math.cos(t)*r,s=Math.sin(t)*r;if(J(m,v*1.02,a,o,n,s,0,e%3==0?p.alt:p.body,{rz:t+Math.PI/2}),e%2==0){let e=r+a*.72;J(m,v*1,.12,o*.55,Math.cos(t)*e,Math.sin(t)*e,0,p.dark,{rz:t+Math.PI/2})}if(e%3==0){let e=r-a*.72;J(m,v*1.05,.13,o*.45,Math.cos(t)*e,Math.sin(t)*e,0,p.dark,{rz:t+Math.PI/2})}if(e%3==1&&_()>.18&&(J(m,v*.5,a*.26,.05,n,s,o/2+.03,h,{rz:t+Math.PI/2}),e%6==1&&J(m,v*.28,a*.26,.05,n,s,-o/2-.03,h,{rz:t+Math.PI/2})),e%4==0){let e=r+a*.22;J(m,.26,.24,.34,Math.cos(t)*e,Math.sin(t)*e,o/2+.1,p.alt,{rz:t+Math.PI/2})}}for(let e=0;e<8;e++){let t=e/8*Math.PI*2+Math.PI/8,n=r-a*.75;J(m,n,.21,o*.42,Math.cos(t)*(n/2+.55),Math.sin(t)*(n/2+.55),0,e%2==0?p.alt:p.body,{rz:t});let i=Math.cos(t)*n*.45,s=Math.sin(t)*n*.45;J(m,.55,.1,o*.3,i,s,o*.28,p.dark,{rz:t+Math.PI/2})}J(m,1.95,1.95,o*1.45,0,0,0,p.dark),J(m,1.45,1.45,o*1.72,0,0,0,p.body,{rz:Math.PI/4}),J(m,.85,.85,o*1.98,0,0,0,p.alt),J(m,.42,.42,o*2.2,0,0,0,p.gold,{rz:Math.PI/4}),J(m,2.2,.13,.13,0,0,o/2+.2,p.gold),J(m,.13,2.2,.13,0,0,o/2+.2,p.gold);for(let e=0;e<4;e++){let t=e/4*Math.PI*2+Math.PI/4;J(m,.22,.22,.05,Math.cos(t)*.8,Math.sin(t)*.8,o*.86+.02,h)}if(s)for(let e of[-1,1]){J(m,c,.15,.22,e*(r+c/2+.1),0,-.12,p.dark);for(let t=0;t<3;t++){let n=e*(r+.55+t*1.1400000000000001+1/2);J(m,1,l,.07,n,0,0,p.solar),J(m,.05,l+.1,.1,n-e*.52,0,0,p.gold),J(m,.05,l+.1,.1,n+e*.52,0,0,p.gold),J(m,1.08,.05,.1,n,l/2+.02,0,p.gold),J(m,1.08,.05,.1,n,-l/2-.02,0,p.gold)}}if(d){J(m,.16,2.2,.16,0,r+1,0,p.alt),J(m,.5,.08,.08,.18,r+1.55,0,p.dark),J(m,.08,.08,.7,0,r+1.25,.22,p.dark);let e=J(m,.16,.16,.16,0,r+2.16,0,jl(16734788,2.2,8006176)),t=J(m,.14,.14,.14,-r*.7,r*.7,o/2+.35,jl(8382120,2,2910794));g.push(e,t),Y(m,0,r+2.16,0,16734788,.9,.55,{depthTest:!0}),Y(m,-r*.7,r*.7,o/2+.35,8382120,.7,.45,{depthTest:!0})}let y,b,x;if(t.airlockAngle!==void 0){let e=t.airlockAngle,n=new V;n.position.set(Math.cos(e)*(r+.52),Math.sin(e)*(r+.52),.15),n.rotation.z=e-Math.PI/2,m.add(n),J(n,1.55,1.15,1.9,0,0,0,p.alt),J(n,1.75,.22,1.5,0,.72,0,p.dark),J(n,1.75,.22,1.5,0,-.72,0,p.dark),J(n,1.05,.88,.16,0,0,.98,p.dark),y=new Ui({color:16730678,emissive:16722456,emissiveIntensity:2.2,roughness:.5}),J(n,.8,.64,.07,0,0,1.07,y),J(n,.2,.12,.08,.62,.5,1.04,y),b=Y(n,0,0,1.2,16734780,1.5,.5,{depthTest:!0}),J(n,.07,1.4,.07,-1,0,1.05,p.gold),J(n,.07,1.4,.07,1,0,1.05,p.gold),x=new z(n.position.x,n.position.y,1.4)}return{group:m,windows:h,beacons:g,doorMat:y,doorGlow:b,portalLocal:x}}function Id(e,t,n=1500){e.add(iu(t,n))}function Ld(e,t){let n=fd(),r=Hu(`zhang`,`zhang`,`clear`,dd(`zhang`),n,{heightM:1.82,castShadow:!1,seedClothes:1});e.add(r.root);let i=ld();i.scale.setScalar(1.18),r.anchors.handR.add(i);let a=od();a.group.visible=!1,a.scope.visible=!1,r.anchors.handR.add(a.group);let o=ld();o.scale.setScalar(1.18),o.visible=!1,e.add(o);let s=new V,c=new B(a.scopeMesh.geometry,a.scopeMesh.material);s.add(c),s.position.set(0,.13,.2),s.rotation.set(.5,0,.4),s.visible=!1,r.anchors.handL.add(s);let l=sd();l.position.set(0,.08,.16),l.rotation.set(Math.PI/2,0,0),l.visible=!1,r.anchors.handL.add(l);let u=Y(a.muzzle,0,0,.02,16768164,1,0,{depthTest:!1,order:30}),d=Y(a.muzzle,0,0,.06,16774882,.5,0,{depthTest:!1,order:31}),f=new B(new Hi(4.4,.85),new Zn({color:16767394,transparent:!0,opacity:0,blending:2,depthWrite:!1,depthTest:!1,toneMapped:!1,side:2}));f.position.set(0,0,.6),f.renderOrder=30,a.muzzle.add(f);let p=f.clone();p.rotation.z=Math.PI/2,p.scale.set(.92,.72,1),a.muzzle.add(p);let m=new _a(16765338,0,4.5,2);return m.position.set(0,0,1.2),a.muzzle.add(m),{figure:r,gauntlet:i,pistol:a,floatingGauntlet:o,looseScope:s,looseMag:l,flashGlow:u,flashCore:d,flashPlane:f,flashPlane2:p,flashLight:m}}function Rd(e,t=`float`){let n=bl(e);return t===`sunset`?(n.hips=[-.16+Math.sin(e*.43)*.04,.16+Math.sin(e*.31)*.06,.05],n.neck=[.12,.28+Math.sin(e*.38)*.05,0],n.armR=[-.6+Math.sin(e*.65)*.08,0,.26+Math.cos(e*.5)*.05],n.armL=[-.42+Math.sin(e*.6+2)*.08,0,-.36]):t===`after`&&(n.hips=[-.14+Math.sin(e*.36)*.035,.08,.02],n.neck=[.3+Math.sin(e*.4)*.04,.12+Math.sin(e*.3)*.05,0],n.armR=[-.55+Math.sin(e*.6)*.08,0,.34],n.armL=[-.5+Math.sin(e*.55+1.6)*.08,0,-.42]),n}function zd(e){let t=new V;t.name=`world:orbit`,t.visible=!1,e.scene.add(t),Id(t,11,1700);let n=eu(21.5,{emissive:463913,emissiveIntensity:.72});n.position.set(1.6,-27,-14),n.rotation.set(.2,.55,1),t.add(n),tu(t,21.5,[1.6,-27,-14]),nu(t,[19,12,-25],7.5).scale.setScalar(1.35),Y(t,-26,14,-40,2244730,55,.22,{depthTest:!1,order:-4,sx:1.5,sy:.8}),pu(t,2505308,1.12),mu(t,16766376,2.35,[18,11,5],[0,2,0]),mu(t,4420310,.85,[-12,3,11],[0,2,0]);let r=Fd(t,{position:[2.3,5.7,0],radius:5.2,rotation:[.16,-.45,.08],segments:40,thickness:.62,depth:1.38,wings:!0,wingExt:3.3,wingHeight:3.1,airlockAngle:.65,seed:3});J(t,.075,13.5,.075,2.3,-1.2,-.9,q(10193514,{roughness:.4,metalness:.62}));let i=jl(8381695,1.8,2312534),a=[];for(let e of[-3.5,2])a.push(J(t,.24,.36,.24,2.3,e,-.9,i)),Y(t,2.3,e,-.8,8381695,.7,.5,{depthTest:!0});let o=Y(t,2.3,5.7,.9,16767392,2.6,.35,{depthTest:!0}),s=new V;s.position.set(-14.5,4.4,-16),s.rotation.y=.28,t.add(s);let c=q(3095625,{roughness:.6,metalness:.45}),l=q(4478570,{roughness:.56,metalness:.42}),u=jl(16758122,1.4,7295538),d=13.5,f=7.4;for(let e of[-1,1])for(let t of[-1,1]){J(s,.5,15,.5,e*d*.5,7.5,t*f*.5,c);for(let n=1;n<5;n++)J(s,.9,.26,.9,e*d*.5,15/5*n,t*f*.5,l)}for(let e=1;e<=4;e++){let t=15/5*e+.3;for(let n of[-1,1])J(s,14.3,.34,.36,0,t,n*f*.5,e%2==0?c:l);for(let e of[-1,1])J(s,.36,.34,8.200000000000001,e*d*.5,t,0,c);for(let e=0;e<4;e++)J(s,.3,.3,.3,-6.75+(e+1)*(d/5),t,0,l)}J(s,5.8,4.6,.5,-3,2.4,2.3,K(1976886,{roughness:.6,metalness:.35})),J(s,3.2,2.6,.3,2.8,6.5,2.5,K(2570055,{roughness:.62,metalness:.36}));for(let e=0;e<5;e++)J(s,.34,5.2,.42,-5.6+e*1.3,2.8,3.1,l);J(s,7.4,.28,.28,-3.34,3.3,-3.7,c,{rz:.72}),J(s,7.4,.28,.28,3.34,3.3,-3.7,c,{rz:-.72}),J(s,7.2,.28,.28,-3.34,9.1,f*.5,l,{rz:-.66}),J(s,12.8,.4,.42,.6,14.2,0,l,{rz:.07}),J(s,.26,4.4,.26,6.4,12.2,0,c),J(s,.5,.5,.5,6.4,10,0,u);let p=[[-4.6,5,3.4],[-.4,8.6,3.2],[3.4,4.2,2.9],[6.3,10.1,.5],[-6.4,11,.6]],m=[];p.forEach(([e,t,n],r)=>{let i=Y(s,e,t,n,r%2==0?16756830:9429247,1.5,.6,{depthTest:!0});m.push(i)});for(let e of[{x:-22,y:2.4,z:-7,s:1,col:5334909},{x:15.5,y:1.6,z:-9,s:1.25,col:6122618},{x:18.5,y:8.4,z:-20,s:1.6,col:4017244},{x:-9,y:-1.2,z:-4,s:.8,col:4938602},{x:9.5,y:10.8,z:-26,s:1.4,col:4609897}]){let n=new V;n.position.set(e.x,e.y,e.z),t.add(n);let r=q(e.col,{roughness:.58,metalness:.4});J(n,1.8*e.s,.8*e.s,.9*e.s,0,0,0,r),J(n,.55*e.s,.55*e.s,1.5*e.s,1.3*e.s,0,0,r);for(let t of[-1,1])J(n,2.6*e.s,.05,1.2*e.s,-.3*e.s,.15*e.s,t*1.1*e.s,Pd().solar,{rx:.22*t}),J(n,.05,.5*e.s,.05,-.3*e.s,0,t*.55*e.s,Pd().dark);J(n,.06,1.6*e.s,.06,-.8*e.s,.9*e.s,0,Pd().dark),Y(n,-.8*e.s,1.75*e.s,0,16737616,.55*e.s,.7,{depthTest:!0}),Y(n,.5*e.s,.2*e.s,.7*e.s,16767392,.5*e.s,.45,{depthTest:!0})}let h=ql(`#dff0ff`),g=fd(),_=[];for(let e of[{from:[-10,7.6,17],to:[-3.2,6.2,12.8],body:`crowdA`,accent:`steel`,h:1.76},{from:[8.8,4.2,15.5],to:[3.6,5.6,11.2],body:`crowdB`,accent:`blue`,h:1.82},{from:[12.5,9.2,5],to:[6.2,7.4,-2],body:`crowdC`,accent:`teal`,h:1.7},{from:[-17,1.8,7],to:[-10.2,3.8,2.4],body:`crowdD`,accent:`gold`,h:1.8},{from:[-2.4,11.2,8],to:[2.6,9.6,1.6],body:`crowdA`,accent:`blue`,h:1.78}]){let n=Hu(e.body,e.accent,`opaque`,dd(`crowd`),g,{heightM:e.h,castShadow:!1,seedClothes:1});t.add(n.root);let r=new B(new Hi(.32,1.7),new Zn({map:h,color:14150655,transparent:!0,opacity:.75,blending:2,depthWrite:!1,toneMapped:!1,side:2}));r.position.set(0,1,-.42),r.rotation.x=Math.PI/2,n.root.add(r),_.push({fig:n,phase:_.length*1.37,from:e.from,to:e.to,plume:r})}return[{id:`space-orbit`,start:166,end:181,enter:()=>{uu(e,t,132107),fu(e,[2.2,3.2,38.5],[.5,3.1,0],43)},update:({localTime:t,time:i})=>{let s=G(U(t/15));fu(e,Al(t,[[0,[2.4,3.25,38.8]],[8,[.5,2.75,35.8]],[15,[-1.2,2.45,32.4]]]),Al(t,[[0,[.5,3.2,0]],[15,[-.4,3.55,-3]]]),43-s*2.2,Math.sin(i*.22)*.012-.012),n.rotation.y=.55+t*.016,r.group.rotation.y=-.45+Math.sin(i*.2)*.015,o.material.opacity=.3+Math.sin(i*2.1)*.06,r.beacons.forEach((e,t)=>{let n=.45+.55*(.5+.5*Math.sin(i*(t===0?2.3:3.1)+t*2))**3;e.scale.setScalar(.8+n*.5)}),m.forEach((e,t)=>{let n=Math.max(0,Math.sin(i*(5.3+t*1.7)+t*2.2))**6;e.material.opacity=.12+n*.85;let r=.9+n*1.5;e.scale.setScalar(r)});for(let e of _){let n=.15+.7*((t/15+e.phase%1*.15)%1),r=W(e.from[0],e.to[0],n),a=W(e.from[1],e.to[1],n),o=W(e.from[2],e.to[2],n);e.fig.root.position.set(r,a-.9+Math.sin(i*.7+e.phase)*.06,o);let s=e.to[0]-e.from[0],c=e.to[2]-e.from[2];e.fig.root.rotation.y=Math.atan2(s,c),e.fig.root.rotation.z=Math.sin(i*.5+e.phase)*.08,gl(e.fig,bl(i*.9+e.phase)),e.plume.material.opacity=.55+Math.sin(i*11+e.phase*3)*.18}a.forEach((e,n)=>{let r=(t*.82+n*4.6)%9.2-4.2;e.position.y=r})},leave:()=>du(t)}]}function Bd(e){let t=new V;t.name=`world:float`,t.visible=!1,e.scene.add(t),Id(t,23,1700);let n=eu(24,{emissive:463914,emissiveIntensity:.66});n.position.set(2.6,-25,-20),n.rotation.set(.2,.9,1.1),t.add(n),tu(t,24,[2.6,-25,-20]),nu(t,[11.5,-2.4,-46],6.9).scale.setScalar(1.35),Y(t,10.5,-1,-44,16757354,22,.35,{depthTest:!0,sx:1.6,sy:.55});let r=Fd(t,{position:[8.6,7.8,-28],radius:1.75,rotation:[.25,.42,-.08],segments:28,thickness:.28,depth:.55,wings:!1,mast:!0,seed:5});Y(t,8.6,7.8,-27.2,16769200,2.2,.3,{depthTest:!0}),pu(t,2373982,1.15),mu(t,16765860,2.5,[12,4,10],[-1,1.9,1.2]),mu(t,4947932,1.25,[-9,-5,9],[-1,1.9,1.2]);let i=Ld(t,!1);i.figure.root.position.set(-1.35,.78,1.9),i.figure.root.rotation.set(.07,.32,.08);let a=new V;t.add(a),J(a,.17,.065,.13,0,0,0,K(2830904,{roughness:.5,metalness:.45})),J(a,.13,.02,.09,0,.04,0,K(9411234,{roughness:.45,metalness:.5}));let o=J(a,.032,.032,.032,.045,.05,.02,jl(8382207,2.6,2382442)),s=Y(a,.045,.05,.03,8382207,.55,.55,{depthTest:!0});J(a,.06,.03,.04,-.11,0,0,q(11965007,{roughness:.4,metalness:.6}));let c=[],l=Ol(83),u=[K(9080982,{roughness:.52,metalness:.5}),K(13157558,{roughness:.6,metalness:.25}),K(3950676,{roughness:.6,metalness:.35}),q(11635532,{roughness:.4,metalness:.62}),K(14276299,{roughness:.72,metalness:.1})];for(let e=0;e<26;e++){let n=new B(new Er(.05+l()*.16,.02+l()*.08,.05+l()*.18),u[e%u.length]),r=(l()-.5)*9,i=.7+l()*4.2,a=-3.5+l()*8.5;n.position.set(r,i,a),n.rotation.set(l()*3,l()*3,l()*3),t.add(n),c.push({mesh:n,base:[r,i,a],amp:[.1+l()*.2,.08+l()*.16,.05+l()*.12],phase:l()*6.28,spin:[l()*.16,l()*.2,l()*.12]})}let d=[];for(let e=0;e<3;e++){let n=new B(new Er(.11,.035,.16),u[(e+1)%u.length]);n.visible=!1,t.add(n),d.push(n)}let f=new z;return[{id:`space-float`,start:181,end:201,enter:()=>{uu(e,t,132365),i.figure.root.position.set(-1.35,.78,1.9),i.figure.root.rotation.set(.07,.32,.08),i.gauntlet.visible=!0,i.pistol.group.visible=!1,a.visible=!0,fu(e,[.35,2.24,11.3],[-.5,2.15,-.8],40)},update:({localTime:t,time:l})=>{let u=Al(t,[[0,[.38,2.25,11.35]],[8,[.12,2.15,10.15]],[15,[-.15,2.2,8.95]],[20,[-.28,2.22,8.35]]]),p=Al(t,[[0,[-.48,2.16,-.8]],[10,[-.65,2.2,-.8]],[20,[-.86,2.24,-.8]]]);fu(e,[u[0]+Math.sin(l*.33)*.02,u[1]+Math.sin(l*.47)*.015,u[2]],p,40-G(U(t/20))*2.4,Math.sin(l*.22)*.008+.012);let m=Rd(l*.92+.6,`float`),h=G(U((t-.5)/1.5)),g=G(U((t-10.2)/2))*(1-G(U((t-15.6)/2)));if(m.armR=[W(-1.02,-.82,h)+Math.sin(l*.6)*.07,0,W(.48,.62,h)+Math.sin(l*.42)*.05],m.armL=[-.5+Math.sin(l*.58+1.8)*.1,0,-.44-Math.sin(l*.4)*.08],m.neck=[.12+g*.12+Math.sin(l*.5)*.04,.1-g*.26+Math.sin(l*.36)*.08,g*.05],m.hips=[-.2+Math.sin(l*.45)*.05,Math.sin(l*.3)*.2,Math.cos(l*.4)*.05],gl(i.figure,m),i.figure.root.rotation.set(.07+Math.sin(l*.3)*.03,.32+Math.sin(l*.22)*.1,.08),i.figure.root.position.set(-1.35+Math.sin(l*.27)*.07,.78+Math.sin(l*.45)*.08,1.9),i.figure.anchors.handR.getWorldPosition(f),t<.55)a.position.copy(f),a.rotation.set(.3,l*.4,.2);else{let e=t-.55,n=G(U(e/12));a.position.set(f.x+.1+.95*n+Math.sin(e*.7)*.1,f.y-.05-.75*n+Math.sin(e*.5)*.06,f.z+1.4*n),a.rotation.set(.3+e*.35,l*.4+e*.42,.2+e*.22),a.scale.setScalar(1-G(U((e-12)/4))*.2)}let _=Math.sin(l*5.4)>.2?1:.25;o.scale.setScalar(.7+_*.6),s.material.opacity=.25+_*.45,n.rotation.y=.9+t*.01,r.group.rotation.y=.42+Math.sin(l*.18)*.02;for(let e of c)e.mesh.position.set(e.base[0]+Math.sin(l*.28+e.phase)*e.amp[0],e.base[1]+Math.cos(l*.22+e.phase*1.3)*e.amp[1],e.base[2]+Math.sin(l*.19+e.phase*.7)*e.amp[2]),e.mesh.rotation.x+=0,e.mesh.rotation.set(e.phase+t*e.spin[0],e.phase*1.7+t*e.spin[1],e.phase*.6+t*e.spin[2]);d.forEach((e,n)=>{let r=t/20,i=(n===0?-1:1)*(3.2-r*(1.8+n*.5))+Math.sin(l*.4+n)*.15,a=1+n*1+r*(.7-n*.5);e.position.set(i,a,5.6+n*.3),e.visible=n<2,e.rotation.set(l*.4+n,l*.3+n*2,l*.25+n)})},leave:()=>du(t)}]}function Vd(e){let t=new V;t.name=`world:sunset`,t.visible=!1,e.scene.add(t),Id(t,31,1700);let n=eu(24.5,{emissive:529707,emissiveIntensity:.66});n.position.set(0,-25.2,-22),n.rotation.set(.2,1.25,1.15),t.add(n),tu(t,24.5,[0,-25.2,-22]);let r=nu(t,[8.6,1.7,-48],7.2);r.scale.setScalar(1.35);let i=Y(t,8.2,-1.6,-45,16756324,21,.34,{depthTest:!0,sx:1.55,sy:.5}),a=Fd(t,{position:[-9.2,4.7,-28.5],radius:3.05,rotation:[.14,.42,-.12],segments:32,thickness:.42,depth:.9,wings:!0,wingExt:1.7,wingHeight:2,airlockAngle:.62,seed:9});Y(t,-9.2,4.7,-27.7,16768432,3.4,.28,{depthTest:!0});let o=fd(),s=[{pos:[-6,7.2,-24],ry:.6,body:`crowdA`,accent:`steel`},{pos:[-12.4,2.4,-25],ry:-.4,body:`crowdB`,accent:`blue`},{pos:[-5.2,2.2,-20],ry:.2,body:`crowdC`,accent:`teal`}],c=[];for(let e of s){let n=Hu(e.body,e.accent,`opaque`,dd(`crowd`),o,{heightM:1.78,castShadow:!1,seedClothes:1});t.add(n.root),n.root.position.set(e.pos[0],e.pos[1],e.pos[2]),n.root.rotation.y=e.ry,c.push(n)}let l=[];for(let e=0;e<s.length;e++){let n=Y(t,s[e].pos[0],s[e].pos[1]+.95,s[e].pos[2]+.5,13625087,1,.55,{depthTest:!0,sx:.8,sy:1.9});l.push(n)}pu(t,1978708,1.2);let u=mu(t,16764056,2.7,[11,4.5,11],[1.6,1.7,1.6]);mu(t,4422109,1.15,[-7,-3,7],[1.6,1.7,1.6]);let d=Ld(t,!1);return d.figure.root.position.set(2.25,.42,2.3),d.figure.root.rotation.set(.03,-2.82,.04),[{id:`space-sunset`,start:201,end:219,enter:()=>{uu(e,t,132365),d.figure.root.position.set(2.25,.42,2.3),d.figure.root.rotation.set(.03,-2.82,.04),d.gauntlet.visible=!0,d.pistol.group.visible=!1,fu(e,[.2,2.15,10.3],[-.9,2.18,-3],41)},update:({localTime:t,time:o})=>{let f=Al(t,[[0,[.22,2.16,10.35]],[9,[.02,2.08,9.45]],[18,[-.32,2.05,8.35]]]),p=Al(t,[[0,[-.85,2.2,-3]],[9,[-1.2,2.3,-4.6]],[18,[-1.65,2.45,-7.2]]]);fu(e,[f[0]+Math.sin(o*.3)*.02,f[1]+Math.sin(o*.43)*.012,f[2]],p,41-G(U(t/18))*5,Math.sin(o*.21)*.007+.018);let m=G(U(t/18)),h=W(1.7,-3.25,m);r.position.y=h,r.children[0].material.opacity=1,u.position.set(11,Math.max(1,4.5-m*2.2),11),u.intensity=W(2.75,1.75,m),u.color.setHex(m<.6?16764056:16753784),i.position.y=W(-.4,-3.2,m),i.material.opacity=W(.38,.2,m);let g=Rd(o*.9+2,`sunset`),_=G(U((t-10.4)/1.2))*(1-G(U((t-14.2)/1.4)));g.armR=[W(-.6,-.95,_)+Math.sin(o*.6)*.06,0,W(.26,.44,_)],g.neck=[.13+_*.16,.28-_*.12+Math.sin(o*.36)*.05,0],gl(d.figure,g),d.figure.root.position.set(2.25+Math.sin(o*.25)*.04,.42+Math.sin(o*.4)*.06,2.3),d.figure.root.rotation.set(.03+Math.sin(o*.27)*.02,-2.82+Math.sin(o*.2)*.035,.04+Math.sin(o*.34)*.03),n.rotation.y=1.25+t*.009,a.group.rotation.y=.42+Math.sin(o*.16)*.02,c.forEach((e,t)=>{e.root.position.y=s[t].pos[1]+Math.sin(o*.43+t*1.7)*.12,e.root.position.x=s[t].pos[0]+Math.sin(o*.27+t)*.16,e.root.rotation.y=s[t].ry+Math.sin(o*.3+t)*.15,gl(e,bl(o*.8+t*1.4));let n=l[t];n.position.set(e.root.position.x,e.root.position.y+.95,e.root.position.z+.45),n.material.opacity=.36+Math.sin(o*8+t*2)*.12})},leave:()=>du(t)}]}var Hd=[`blue`,`teal`,`steel`,`violet`,`gold`,`red`,`steel`,`blue`,`teal`,`blue`],Ud={3:{burst:0,hit:262,kind:`target`},4:{burst:1,hit:264.6,kind:`target`},5:{burst:2,hit:267.2,kind:`target`},1:{burst:0,hit:262.39,kind:`bystander`},27:{burst:1,hit:265.12,kind:`bystander`}},Wd=[{start:252,count:10,step:.128,reloadEnd:254.55},{start:254.6,count:10,step:.128,reloadEnd:257.15},{start:257.2,count:10,step:.128,reloadEnd:262}];function Gd(e){let t=new V;t.name=`world:shoot`,t.visible=!1,e.scene.add(t),Id(t,47,1800);let n=eu(46,{emissive:464172,emissiveIntensity:.62});n.position.set(0,-42,-140),n.rotation.set(.24,2.1,1.1),t.add(n),tu(t,46,[0,-42,-140]);let r=nu(t,[-11,2.9,-170],7.5);r.scale.setScalar(1.4),Y(t,-9.5,1.2,-158,16756838,26,.34,{depthTest:!0,sx:1.5,sy:.55}),pu(t,2177119,1.32);let i=mu(t,16765602,2.8,[-14,9,12],[0,1.2,-8]);mu(t,5211110,.92,[10,5,10],[0,1.2,-8]),hu(t,8374527,12,[1.2,2.8,4.2],8,2),hu(t,16769218,26,[4.6,3.2,8.2],12,2);let a=new V,o=new V;t.add(a,o);let s=Fd(a,{position:[-2,4.4,-103],radius:6.2,rotation:[.1,.24,-.06],segments:40,thickness:.7,depth:1.5,wings:!1,airlockAngle:.72,seed:17});s.group.updateMatrixWorld(!0);let c=new z;s.portalLocal?c.copy(s.portalLocal).applyMatrix4(s.group.matrixWorld):c.set(2.6,8.4,-102);let l=Fd(o,{position:[-6.6,6.7,-34],radius:2.35,rotation:[.18,.3,-.1],segments:32,thickness:.38,depth:.85,wings:!0,wingExt:1.3,wingHeight:1.6,airlockAngle:.72,seed:21});l.doorMat&&(l.doorMat.color.setHex(4583578),l.doorMat.emissive.setHex(2945162),l.doorGlow?.material.color.setHex(5570458)),Y(o,-6.6,6.7,-33.2,16768432,2.7,.25,{depthTest:!0});let u=fd(),d=[],f=[-84,-86.4,-88.8],p=[2.5,3.15,3.8],m=[`crowdA`,`crowdB`,`crowdC`,`crowdD`],h=new V;a.add(h),ql(`#e6f3ff`);for(let e=0;e<30;e++){let t=Math.floor(e/10),n=e%10,r=Hd[n],i=e%3==0?2:1;e===3&&(r=`violet`),e===4&&(r=`gold`),e===5&&(r=`red`),e===1&&(r=`teal`),e===27&&(r=`teal`);let a=1.68+e*13%7*.027,o=Hu(m[(e*7+3)%4],r,`opaque`,dd(`crowd`),u,{heightM:a,castShadow:!1,seedClothes:i});h.add(o.root),o.root.visible=!1;let s=new Qr({map:Kl(`rgba(255,255,255,1)`,`rgba(170,215,255,0.25)`,64),color:14216447,transparent:!0,opacity:0,blending:2,depthWrite:!1,toneMapped:!1}),c=new fi(s);c.position.set(0,1.02,-.62),c.scale.set(.42,1.15,1),c.visible=!1,o.root.add(c);let l=Ud[e];d.push({fig:o,rootZ:f[t],x:-2+(n-4.5)*.95,centerY:p[t],accent:r,seedClothes:i,phase:e*1.73+.4,exhaust:c,exhaustMat:s,hitTime:l?.hit,hitKind:l?.kind,burst:l?.burst,retreatStart:l?268.5+(l.kind===`target`?0:.1)+e*5%7*.05:268+e*5%11*.07+n*.035,retreatDur:l?4.9+e*3%5*.12:3.6+e*7%6*.16,tumble:.55+e*11%10*.06})}let g=Array(30).fill(``);function _(e,t){if(g[e]===t)return;g[e]=t;let n=d[e];n.fig.setClothes(zu(n.accent,t,n.seedClothes))}let v=Kl(`rgba(255,255,255,0.95)`,`rgba(210,232,245,0.25)`,128),y=[],b=new V;a.add(b);function x(e,t,n,r,i,a,o,s=15660795){let c=new fi(new Qr({map:v,color:s,transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,toneMapped:!1,blending:1}));c.visible=!1,b.add(c),y.push({sprite:c,start:e,origin:new z(...t),vel:new z(...n),size0:r,grow:i,opacity:a,life:o})}for(let e of[3,4,5]){let t=Ud[e],n=d[e],r=new z(n.x,n.centerY,n.rootZ),i=Ol(500+e);for(let e=0;e<7;e++){let n=t.hit+e*.26+(e>4?(e-4)*.65:0),a=(i()-.5)*.55,o=(i()-.5)*.48,s=.22+i()*.25;x(n,[r.x+a,r.y+o,r.z+s],[(i()-.5)*.9+a*1.2,.2+(i()-.5)*.7,.55+i()*.5],e===0?.72:.46+i()*.26,1.55+i()*1.05,.86,3+i()*.9)}}for(let e of[1,27]){let t=Ud[e],n=d[e],r=new z(n.x,n.centerY,n.rootZ),i=Ol(700+e);for(let e=0;e<6;e++)x(t.hit+e*.24+(e>3?(e-3)*.7:0),[r.x+(i()-.5)*.5,r.y+(i()-.5)*.42,r.z+.24+i()*.2],[(i()-.5)*.8,.15+(i()-.5)*.6,.5+i()*.4],.44+i()*.24,1.25+i()*.8,.8,2.7+i()*.8)}x(265.1,[-1.9,2.45,-85.9],[.25,.32,.85],1.05,4,.66,3.8),x(265.35,[-2.25,2.7,-85.8],[-.2,.4,.7],.85,3,.58,3.4);let S=Ol(777);for(let e of[3,4,5]){let t=Ud[e],n=d[e];x(t.hit+.28,[n.x+.04,n.centerY+.42,n.rootZ+.3],[(S()-.5)*.35,.14+S()*.15,.34],.3,.72,.88,2.3,13121082),x(t.hit+.52,[n.x-.08,n.centerY+.36,n.rootZ+.32],[-.1,.1,.38],.22,.6,.78,2.2,10692141)}for(let e of[1,27]){let t=Ud[e],n=d[e];x(t.hit+.26,[n.x+.02,n.centerY+.4,n.rootZ+.3],[.08,.12,.32],.24,.52,.8,2,12071480)}let C=Ld(t,!0);C.figure.root.position.set(1.55,.55,2.2),C.figure.root.rotation.set(.02,Math.PI,0);let w=[],T=Ol(97),E=[K(9278618,{roughness:.55,metalness:.5}),K(12565680,{roughness:.68}),q(11044430,{roughness:.42,metalness:.6})];for(let e=0;e<14;e++){let t=new B(new Er(.05+T()*.12,.03+T()*.07,.06+T()*.14),E[e%3]),n=-5.5+T()*9.5,r=.7+T()*3.2,i=4.5+T()*4.5;t.position.set(n,r,i),t.rotation.set(T()*3,T()*3,T()*3),o.add(t),w.push({mesh:t,base:[n,r,i],phase:T()*6.28})}let D=new z;function O(e){let t=kl(e,[[219,5.6],[232,3.8],[243,1.9],[252,.9],[262,.35],[270,-.6],[279,-1.8]]);r.position.y=t,r.children[0].scale.setScalar(7.5*W(1,1.06,U((e-219)/60))),n.rotation.y=2.1+(e-219)*.0035,i.intensity=2.15+Math.sin(e*.23)*.1}function k(e,t){let n=s.doorMat;n&&(e?(n.color.setHex(4060559),n.emissive.setHex(2880906),n.emissiveIntensity=2.3+Math.sin(t*3.1)*.4,s.doorGlow?.material.color.setHex(6750128)):(n.color.setHex(16730678),n.emissive.setHex(16722456),n.emissiveIntensity=1.4+(.5+.5*Math.sin(t*3.6))**3*1.8,s.doorGlow?.material.color.setHex(16734780)))}function ee(e,t){k(e>=223.15,t);for(let n=0;n<30;n++){let r=d[n],i=r.fig.root,a=e>=227.55;r.hitTime===void 0?_(n,a?`clear`:`opaque`):e>=r.hitTime+.24?_(n,`cracked`):_(n,a?`clear`:`opaque`);let o=223.2+n*.104,s=3.15+n%3*.22,l=o+s,u=[r.x,r.centerY-.9,r.rootZ],f=[c.x,c.y-.9,c.z],p=[(u[0]+f[0])/2,(u[1]+f[1])/2,(u[2]+f[2])/2],m=[p[0]+(n%2==0?.7:-.5),p[1]+1.45+n%4*.12,p[2]+4.2],h=r.retreatStart,g=U((e-h)/r.retreatDur),v=!1,y=u[0],b=u[1],x=u[2],S=0,C=0,w=0,T=bl(t+r.phase),E=0;if(e>=o&&e<l){v=!0;let i=Dl(U((e-o)/s)),[a,c,l]=_u(f,m,u,i);y=a+Math.sin(t*.9+r.phase)*.08*(1-i),b=c+Math.sin(t*.7+r.phase*1.3)*.07*(1-i),x=l,S=W(-.7+n%3*.4,0,i),w=Math.sin(Math.PI*i)*.16*(n%2==0?1:-1),T=bl(t*1.1+r.phase),T.armR=[-1.15+Math.sin(t+r.phase)*.12,0,.45],T.armL=[-.85+Math.sin(t*.9+r.phase+1)*.12,0,-.5],E=Math.sin(Math.PI*i)*.8}else if(e>=l&&e<h){v=!0;let i=a?1:.6;if(y=u[0]+Math.sin(t*.48+r.phase)*.045*i,b=u[1]+Math.cos(t*.41+r.phase*1.2)*.035*i,x=u[2]+Math.sin(t*.37+r.phase*.8)*.05*i,r.hitTime!==void 0&&e>=r.hitTime){let i=e-r.hitTime,a=1-Math.exp(-i*2.3),o=Math.sin(n*2.7+1.3);y+=o*.42*a,b+=(.13+.07*Math.sin(n*1.9))*a-Math.min(.3,i*.035),x-=.82*a,C=-.32*a+Math.sin(i*2.2)*.06,w=(.55+.2*o)*a*Math.sin(i*1.6+.4),S=o*.3*a,T={lift:Math.sin(t*1.3+r.phase)*.2,hips:[-.28,.1,.16*o],neck:[.25+Math.sin(i*3)*.15,o*.25,.1],armR:[-2+Math.sin(i*2.6)*.3,0,-.55],armL:[-1.72+Math.sin(i*2.2+1)*.3,0,.72],legR:[-.85+Math.sin(i*2)*.2,0,.25],legL:[-.35,0,-.28]}}else if(n===6&&e>269.9&&e<274.1){let n=G(U((e-269.9)/.4))*(1-G(U((e-273.1)/.8)));T=bl(t*1.25+r.phase),T.armR=[-2.35+Math.sin(t*9)*.35,0,-.7*n-.3],T.armL=[-2.2+Math.sin(t*9+1.4)*.35,0,.75*n+.3],T.legR=[-.95+Math.sin(t*7)*.25,0,.22],T.legL=[-.45+Math.cos(t*6.5)*.25,0,-.2],T.neck=[.05+Math.sin(t*8)*.1,Math.sin(t*5.2)*.35,0],w=Math.sin(t*2.4)*.14*n,S=Math.sin(t*3.1)*.22*n}}else if(e>=h&&e<h+r.retreatDur){v=!0;let e=Dl(g),i=r.hitTime===void 0?0:1-Math.exp(-(h-r.hitTime)*2.3),a=Math.sin(n*2.7+1.3),o=[u[0]+Math.sin(t*.48+r.phase)*.045+(r.hitTime===void 0?0:a*.42*i),u[1]+(r.hitTime===void 0?0:(.13+.07*Math.sin(n*1.9))*i),u[2]+(r.hitTime===void 0?0:-.82*i)],s=r.hitTime!==void 0,[c,l,d]=_u(o,[(o[0]+f[0])/2+(n%2==0?.4:-.4),(o[1]+f[1])/2+(s?.3:.9),(o[2]+f[2])/2+(s?1.6:3.2)],f,e);y=c,b=l+Math.sin(e*Math.PI)*.1,x=d,s?(S=a*.35*i,C=-.35*i+Math.sin(e*7+r.phase)*.18,w=(.5+.25*a)*i+Math.sin(e*5.5+r.phase)*.25,T={lift:Math.sin(t*1.2+r.phase)*.15,hips:[-.25,.08,.12*a],neck:[.3,a*.2,.12],armR:[-1.85+Math.sin(e*5+r.phase)*.2,0,-.6],armL:[-1.6+Math.sin(e*4+r.phase+1)*.2,0,.72],legR:[-.65,0,.28],legL:[-.35,0,-.25]}):(S=Math.PI*G(U(e*2.6)),w=Math.sin(e*5+r.phase)*.06,T=bl(t*1.15+r.phase),T.armR=[-1.35,0,.35],T.armL=[-1.15,0,-.4],T.hips=[-.35+Math.sin(t*1.2+r.phase)*.05,0,0],T.neck=[.25,0,0]),E=(.55+.25*Math.sin(t*23+r.phase*2.1))*Math.min(1,Math.sin(U(g)*Math.PI)*2.2)}i.visible=v,v?(i.position.set(y,b,x),i.rotation.set(C,S,w),gl(r.fig,T),r.exhaust.visible=E>.02,r.exhaustMat.opacity=E):r.exhaust.visible=!1}for(let t of y){let n=e-t.start;if(n<0||n>t.life){t.sprite.visible=!1;continue}t.sprite.visible=!0;let r=n/t.life,i=1-Math.exp(-n*1.4),a=t.size0+t.grow*i;t.sprite.position.set(t.origin.x+t.vel.x*n*(1+n*.08)+Math.sin(n*.9+t.start)*.08,t.origin.y+t.vel.y*n+Math.sin(n*1.1+t.origin.x)*.06,t.origin.z+t.vel.z*n*(1+n*.22)),t.sprite.scale.set(a*1.1,a,1);let o=t.sprite.material;o.opacity=(1-r)**1.15*t.opacity*(.72+.28*Math.sin(n*7+t.start*3))}}function te(e){a.visible=!e,o.visible=e,C.figure.root.visible=e,C.gauntlet.visible=e&&C.gauntlet.visible,C.pistol.group.visible=e&&C.pistol.group.visible,C.floatingGauntlet.visible=!1,C.looseScope.visible=!1,C.looseMag.visible=!1,C.flashGlow.material.opacity=0,C.flashCore.material.opacity=0,C.flashPlane.material.opacity=0,C.flashPlane2.material.opacity=0,C.flashLight.intensity=0}function ne(t,n){if(n===`impact`){let n=G(U((t-262)/17)),r=8.55+n*.55;fu(e,[-2+Math.sin(t*.9)*.035,3.6+Math.sin(t*1.7)*.055,W(1.9,-1.6,n)],[-2+Math.sin(t*.6)*.12,3.95+Math.sin(t*1.1)*.08,-88],r,Math.sin(t*.7)*.012)}else{let r=+(n===`aim`);fu(e,[-2+Math.sin(t*.62)*(.035+r*.02),3.6+Math.sin(t*.95)*(.025+r*.02),2],[-2+Math.sin(t*.4)*.05,3.95+Math.sin(t*.75)*.035,-100],8.6,Math.sin(t*.37)*.006)}}function A(n,r,i,a){return{id:n,start:r,end:i,enter:()=>{uu(e,t,132365),te(!1),C.gauntlet.visible=!1,C.pistol.group.visible=!1,ne(r,a)},update:({localTime:e,time:t})=>{O(t),ne(t,a),ee(t,t)},leave:()=>du(t)}}return[A(`shoot-targets`,219,232,`targets`),{id:`shoot-prep`,start:232,end:243,enter:()=>{uu(e,t,132365),a.visible=!1,o.visible=!0,C.figure.root.visible=!0,C.gauntlet.visible=!0,C.pistol.group.visible=!1,C.pistol.scope.visible=!1,C.floatingGauntlet.visible=!1,C.looseScope.visible=!1,C.looseMag.visible=!1,C.figure.root.position.set(2.05,2.2,3.85),C.figure.root.rotation.set(.02,Math.PI,0),fu(e,[4.46,2.95,9.16],[-2.75,3.85,-22],34)},update:({localTime:t,time:n})=>{let r=Al(t,[[0,[4.47,2.96,9.18]],[11,[3.74,2.8,8.26]]]),i=Al(t,[[0,[-2.75,3.85,-22]],[11,[-2.68,3.96,-24]]]);fu(e,[r[0]+Math.sin(n*.35)*.015,r[1]+Math.sin(n*.5)*.012,r[2]],i,34-G(U(t/11))*3.2,Math.sin(n*.24)*.005),O(n);let a=G(U((t-.75)/.8));if(t>=1.5?(C.floatingGauntlet.visible===!1&&t<1.62&&(C.figure.anchors.handR.getWorldPosition(D),C.floatingGauntlet.position.copy(D),C.floatingGauntlet.visible=!0),C.gauntlet.visible=t<1.55):(C.gauntlet.visible=!0,C.floatingGauntlet.visible=!1),C.floatingGauntlet.visible){let e=t-1.5;C.floatingGauntlet.position.set(D.x+.3*e+.15*Math.sin(e),D.y+.12*e,D.z+.95*e),C.floatingGauntlet.rotation.set(e*.6,e*.9,.3+e*1.1)}G(U((t-2.55)/1.15)),G(U((t-4.55)/.75)),G(U((t-5.75)/.9));let o=G(U((t-8.7)/1.8)),s=t>=3.62;C.pistol.group.visible=s,C.looseScope.visible=t>=3.95&&t<5.3,C.looseMag.visible=t>=5.15&&t<6.55,C.pistol.scope.visible=t>=5.28;let c=bl(n*.82+.8);c.hips=[-.14+Math.sin(n*.4)*.04,Math.sin(n*.33)*.08,.03];let l=[-Math.PI/2+.14,.02,.14],u=[-Math.PI/2+-.02,.02,.1],d=[-1.28,.02,.28],f=G(U((t-7.15)/1.4)),p;if(t<3.75){let e=G(U((t-2.55)/1.2)),n=G(U((t-.2)/2.2));p=e<=0?[W(-.9,.05,n),0,W(.3,-.14,n)]:[W(.05,d[0],e),0,W(-.14,d[2],e)]}else{let e=Math.sin(t*2.4)*.012*(1-f),n=[d[0]+e,0,d[2]],r=[W(n[0],l[0],f),.02,W(n[2],l[2],f)];p=[W(r[0],u[0],o),.02,W(r[2],u[2],o)]}let m;if(t<3.9)m=[W(-.55,-.9,a),0,W(-.44,-.1,a)];else if(t<7.15){let e=Math.sin(U((t-3.9)/3.25)*Math.PI);m=[W(-.9,-1.28,e),0,W(-.1,.36,e)]}else{let e=[W(-.9,l[0],f),.02,W(-.1,-.26,f)];m=[W(e[0],u[0],o),.02,W(e[2],-.3,o)]}c.armR=p,c.armL=m,c.neck=[.26-G(U((t-6.6)/1.2))*.2,Math.sin(n*.4)*.08+.06,0],gl(C.figure,c),C.figure.root.position.set(2.05+Math.sin(n*.33)*.05,2.2+Math.sin(n*.5)*.05,3.85),C.figure.root.rotation.set(.02+Math.sin(n*.3)*.015,Math.PI+Math.sin(n*.24)*.03,.02+Math.sin(n*.36)*.03),w.forEach(e=>{e.mesh.position.set(e.base[0]+Math.sin(n*.3+e.phase)*.1,e.base[1]+Math.cos(n*.25+e.phase)*.08,e.base[2]),e.mesh.rotation.set(e.phase+n*.11,e.phase*1.4+n*.08,e.phase*.7+n*.09)})},leave:()=>du(t)},A(`shoot-aim`,243,252,`aim`),{id:`shoot-fire`,start:252,end:262,enter:()=>{uu(e,t,132365),a.visible=!1,o.visible=!0,C.figure.root.visible=!0,C.gauntlet.visible=!1,C.pistol.group.visible=!0,C.pistol.scope.visible=!0,C.floatingGauntlet.visible=!1,C.looseScope.visible=!1,C.looseMag.visible=!1,C.figure.root.position.set(2.05,2.2,3.85),C.figure.root.rotation.set(.02,Math.PI,0),fu(e,[4.48,2.96,9.2],[-2.75,3.9,-22],34)},update:({localTime:t,time:n})=>{let r=252+t,i=Al(t,[[0,[4.49,2.97,9.22]],[10,[3.72,2.8,8.26]]]),a=Al(t,[[0,[-2.75,3.9,-22]],[10,[-2.68,4.02,-24]]]),o=0,s=0;for(let e of Wd)for(let t=0;t<e.count;t++){let n=r-(e.start+t*e.step);n>=0&&n<.07&&(o=Math.max(o,1-n/.07)),n>=0&&n<.2&&(s=Math.max(s,Math.exp(-n*16)))}let c=0;for(let e of[Wd[0],Wd[1]]){let t=e.start+e.count*e.step+.06,n=e.reloadEnd-.05;c=Math.max(c,Math.sin(U((r-t)/(n-t))*Math.PI))}let l=.01+s*.035;fu(e,[i[0]+Math.sin(n*53)*l,i[1]+Math.sin(n*47)*l*.7,i[2]+s*.05],[a[0]+Math.sin(n*61)*l*.8,a[1]+s*.05,a[2]],34-G(U(t/10))*3.5,Math.sin(n*.4)*.004+s*.004),O(r);let u=bl(n*.7+1.2);u.hips=[-.16+Math.sin(n*.4)*.03+s*.03,.03,0],u.neck=[.04-s*.02,.03,0],u.armR=[-Math.PI/2-.02-s*.085,.02,.1+c*.04],u.armL=[-Math.PI/2-.02-s*.06-c*.5+.08*Math.sin(n*.8),.02,-.3+c*.3],u.legR=[-.5+Math.sin(n*.5)*.08,0,.14],u.legL=[-.24+Math.sin(n*.5+1.2)*.08,0,-.16],gl(C.figure,u),C.figure.root.position.set(2.05+s*.035,2.2+Math.sin(n*.5)*.035,3.85+s*.085),C.figure.root.rotation.set(.02-s*.045+Math.sin(n*.33)*.012,Math.PI+Math.sin(n*.25)*.02,.02+Math.sin(n*.36)*.03-s*.012);let d=C.flashGlow.material,f=C.flashCore.material,p=C.flashPlane.material,m=C.flashPlane2.material;d.opacity=o*.95,f.opacity=o,p.opacity=o*.95,m.opacity=o*.85,C.flashGlow.scale.setScalar(6.5+o*10),C.flashCore.scale.setScalar(3+o*4.4),C.flashPlane.scale.set(.45+o*.85,.7+o*.6,1),C.flashPlane2.scale.set((.45+o*.85)*.92,(.7+o*.6)*.72,1),C.flashLight.intensity=o*20,w.forEach(e=>{e.mesh.position.set(e.base[0]+Math.sin(n*.3+e.phase)*.1,e.base[1]+Math.cos(n*.25+e.phase)*.08,e.base[2]),e.mesh.rotation.set(e.phase+n*.11,e.phase*1.4+n*.08,e.phase*.7+n*.09)})},leave:()=>du(t)},A(`shoot-impact`,262,279,`impact`)]}function Kd(e){let t=new V;t.name=`world:aftermath`,t.visible=!1,e.scene.add(t),Id(t,61,2e3);let n=eu(28,{emissive:664127,emissiveIntensity:.9});n.position.set(0,-30,-24),n.rotation.set(.32,2.35,.62),t.add(n),tu(t,28,[0,-30,-24]),Y(t,13,-2.8,-46,16751192,22,.36,{depthTest:!0,sx:1.6,sy:.5}),Y(t,-10,-3.5,-46,3828432,26,.18,{depthTest:!0,sx:1.4,sy:.5});let r=Fd(t,{position:[-12.5,6.8,-38],radius:2.2,rotation:[.2,.35,-.1],segments:28,thickness:.3,depth:.6,wings:!0,wingExt:1,wingHeight:1.2,airlockAngle:.68,seed:31});r.doorMat&&(r.doorMat.color.setHex(4060559),r.doorMat.emissive.setHex(2880906)),Y(t,-12.5,6.8,-37.2,16768432,2.2,.28,{depthTest:!0}),Y(t,-11.5,6.2,-44,16753768,15,.25,{depthTest:!0,sx:1.3,sy:.6}),pu(t,2374499,1.25),mu(t,16763030,1.35,[10,5,10],[0,1.4,0]),mu(t,5934826,1.35,[-9,-3,9],[0,1.4,0]);let i=Ld(t,!1);i.gauntlet.visible=!0,i.pistol.group.visible=!1,i.figure.root.position.set(2,.62,1.45),i.figure.root.rotation.set(.02,-2.35,.05);let a=new Zn({map:ql(`#e6f3ff`),color:14281983,transparent:!0,opacity:0,blending:2,depthWrite:!1,toneMapped:!1,side:2}),o=new B(new Hi(.42,2.1),a);o.position.set(0,1.02,-1.2),o.rotation.x=Math.PI/2,i.figure.root.add(o);let s=Y(i.figure.root,0,1.02,-.42,12574975,1.1,0,{depthTest:!0}),c=[],l=Ol(113);for(let[e,n,r,i,a]of[[295.2,.95,9,10.5,-.82],[295.9,.8,-6,11.8,-.72],[297.1,1,11.5,8.6,-.86],[298.4,.85,2,12.6,-.78],[299.6,1,-10,9.2,-.68],[300.8,.8,7,13,-.8],[301.9,1,-2.5,11.2,-.75],[303.1,.85,13,9.8,-.88],[304.4,.95,-8,12.2,-.7],[305.8,.8,4.5,10,-.8],[307.2,1,14,12,-.84],[308.4,.9,-4,9.4,-.74]]){let o=lu(16773330);o.scale.set(1.7,1.8+l()*.8,1),o.visible=!1,o.renderOrder=2,t.add(o),c.push({mesh:o,start:e,dur:n,from:[r,i],dir:[a,-Math.sqrt(1-a*a)],len:14+l()*6,angle:Math.atan2(-Math.sqrt(1-a*a),a)-Math.PI/2,size:1})}return[{id:`aftermath`,start:279,end:318,enter:()=>{uu(e,t,132365),i.figure.root.position.set(2,.62,1.45),i.figure.root.rotation.set(.02,-2.35,.05),fu(e,[-.2,2.45,11.6],[.4,1.9,-2],40)},update:({localTime:t,time:l})=>{let u=279+t,d=Al(t,[[0,[-.15,2.45,11.6]],[12,[0,2.8,17]],[26,[.1,3.6,29]],[39,[.15,4.4,38.5]]]),f=Al(t,[[0,[.35,1.95,-2]],[12,[.2,2.2,-8]],[26,[0,2.9,-16]],[39,[0,3.4,-22]]]);fu(e,[d[0]+Math.sin(l*.2)*.04,d[1]+Math.sin(l*.31)*.025,d[2]],f,40-G(U(t/39))*2,Math.sin(l*.19)*.008+.02),n.rotation.y=2.7+t*.0065;let p=G(U((t-.6)/2.2))*(1-G(U((t-13.8)/3))),m=G(U((t-15.5)/3.2)),h=Rd(l*.82+3,`after`);h.neck=[.3-m*.22+Math.sin(l*.37)*.04,.1-p*.12+m*.1+Math.sin(l*.3)*.05,p*.04],h.armR=[-.52+Math.sin(l*.55)*.07,0,.36],h.armL=[-.46+Math.sin(l*.5+1.5)*.07,0,-.42],gl(i.figure,h);let g=U((t-8.2)/1.2)*(1-G(U((t-10.2)/1.5))),_=G(U((t-21)/1.2))*(1-G(U((t-25)/2.4))),v=Math.max(g,_*.8),y=G(U((t-8.2)/30)),b=W(2,-2.6,y)+Math.sin(l*.3)*.05,x=W(.62,-.1,y)+Math.sin(l*.45)*.06,S=W(1.45,-6.5,y);i.figure.root.position.set(b,x,S),i.figure.root.rotation.set(.02+y*.05,-2.35+y*.25+Math.sin(l*.24)*.04,.05+y*.06),a.opacity=v*(.62+Math.sin(l*21)*.16),s.material.opacity=v*(.5+Math.sin(l*19)*.12),o.visible=v>.01,s.visible=v>.01,r.group.rotation.y=.35+Math.sin(l*.15)*.02;for(let e of c){let t=u-e.start;if(t<0||t>e.dur){e.mesh.visible=!1;continue}e.mesh.visible=!0;let n=U(t/e.dur),r=Dl(n);e.mesh.position.set(e.from[0]+e.dir[0]*e.len*(r-.45),e.from[1]+e.dir[1]*e.len*(r-.45),-34),e.mesh.rotation.z=e.angle;let i=e.mesh.material;i.opacity=Math.sin(Math.PI*n)**1.2*.92;let a=.55+Math.sin(Math.PI*n)*.65;e.mesh.scale.set(e.size*a,2+Math.sin(Math.PI*n)*1.1,1)}},leave:()=>du(t)}]}function qd(e){return[...yu(e),...Uu(e),...Cd(e),...Td(e),...Dd(e),...Od(e),...zd(e),...Bd(e),...Vd(e),...Gd(e),...Kd(e)]}var Jd=[{id:`voice-001`,kind:`narration`,speaker:`旁白`,text:`北京，老城深处。一间不起眼的四合院，藏着一座小小的宇宙。`,delivery:`低沉、缓慢，像回忆的开场；句末留白`,start:14.6,end:19.4},{id:`voice-002`,kind:`dialogue`,speaker:`收藏者`,text:`快进来！外面风大。`,delivery:`热情、爽朗，带着老北京的热乎劲儿`,start:24,end:26.4},{id:`voice-003`,kind:`dialogue`,speaker:`收藏者`,text:`您是军人吧？现在的军人不太像军人了，可您我一眼就能看出来。`,delivery:`先试探，后来自得地笑；语速略快`,start:26.9,end:31.9},{id:`voice-004`,kind:`dialogue`,speaker:`章北海`,text:`您也曾经是军人。`,delivery:`平静、简短，不带寒暄的肯定`,start:32.4,end:34.4},{id:`voice-005`,kind:`dialogue`,speaker:`收藏者`,text:`大半辈子在总参测绘局。后来去南极找陨石，就迷上了。`,delivery:`回忆往昔，语气松弛，带一点骄傲`,start:35,end:39.4},{id:`voice-006`,kind:`dialogue`,speaker:`收藏者`,text:`每拿到一块，就像去了一个新的外星世界。`,delivery:`放轻、近乎珍重，像在说一个秘密`,start:39.8,end:43.2},{id:`voice-007`,kind:`dialogue`,speaker:`章北海`,text:`地球本来就是一块大陨石。您柜子里的，也是。`,delivery:`不动声色的冷幽默，几乎没有起伏`,start:44.4,end:48.2},{id:`voice-008`,kind:`dialogue`,speaker:`章北海`,text:`据说水是彗星带来的——这杯茶，也是陨石。`,delivery:`尾音带着极淡的笑意，举杯时停顿半拍`,start:48.7,end:52.3},{id:`voice-009`,kind:`dialogue`,speaker:`收藏者`,text:`呵呵，你很精明，已经在砍价了。可我还是信自己的感觉。`,delivery:`大笑后收住，后半句认真而固执`,start:52.5,end:56.9},{id:`voice-010`,kind:`dialogue`,speaker:`章北海`,text:`三块铁陨石。要重，不易碎，能用机床加工。`,delivery:`像在陈述任务参数，克制、准确`,start:57.6,end:61.4},{id:`voice-011`,kind:`dialogue`,speaker:`收藏者`,text:`车床？懂了。苹果大小，一块六万。`,delivery:`先是一愣，随即心领神会，报出价钱`,start:62,end:65.6},{id:`voice-012`,kind:`dialogue`,speaker:`章北海`,text:`三块，十八万。账号给我。`,delivery:`干脆、不假思索，没有讨价还价的余地`,start:66.3,end:68.4},{id:`voice-013`,kind:`dialogue`,speaker:`收藏者`,text:`您……不还价？`,delivery:`愕然，声音放低，有点不知所措`,start:68.9,end:70.5},{id:`voice-014`,kind:`dialogue`,speaker:`章北海`,text:`不，就这个价。就当是，对我要送的人的尊重。`,delivery:`坚定而温和，最后半句放慢，一字一顿`,start:70.9,end:74.7},{id:`voice-015`,kind:`narration`,speaker:`旁白`,text:`太空电梯与可控核聚变，让人类看见了黎明。可冷静的人知道：舰队连船坞都还没建好。`,delivery:`宏大而冷静的叙述，节奏沉稳`,start:75.6,end:82.8},{id:`voice-016`,kind:`narration`,speaker:`旁白`,text:`技术深渊，要一个世纪才能填平。于是，增援未来计划启动。`,delivery:`压低声音，像在陈述一个不得已的决定`,start:83.3,end:88.8},{id:`voice-017`,kind:`dialogue`,speaker:`常伟思`,text:`北海，第一批特遣队由你带队。三十个人，冬眠前进入太空。`,delivery:`老将军的沙哑与不容置疑，带有托付的分量`,start:89.4,end:93.8},{id:`voice-018`,kind:`dialogue`,speaker:`章北海`,text:`我只有一个请求：让我们先在太空实习一年。上级不希望我们那时候，成为不能出海的舰队政委吧？`,delivery:`先平稳请示，最后一句放缓，目光不躲`,start:94.4,end:101.8},{id:`voice-019`,kind:`narration`,speaker:`旁白`,text:`三块陨石，被切成三十六枚铅笔粗细的圆柱。`,delivery:`低语，贴着机器运转声，不带感情`,start:104.8,end:109.6},{id:`voice-020`,kind:`narration`,speaker:`旁白`,text:`再切成小段。每一次进刀，都精确得像在丈量人的一生。`,delivery:`更轻、更慢，最后几个字几乎融进金属摩擦声`,start:115,end:120.8},{id:`voice-021`,kind:`monologue`,speaker:`章北海`,text:`他们说要等一个世纪。可有些人，等不到。`,delivery:`内心独白，气声，平静得近乎冷酷`,start:125,end:129.6},{id:`voice-022`,kind:`narration`,speaker:`旁白`,text:`三十六发无壳子弹。拔下弹头，换上一小段陨石。`,delivery:`近乎耳语，配合金属轻响`,start:131.8,end:136.6},{id:`voice-023`,kind:`dialogue`,speaker:`章北海`,text:`胶，是修补太空舱用的。冷热交替，也不会失效。`,delivery:`自言自语，手上活计的节奏，笃定`,start:138,end:142.2},{id:`voice-024`,kind:`narration`,speaker:`旁白`,text:`四发压进弹夹。剩下的三十二发，收好。`,delivery:`冷静，像在清点最后的筹码`,start:143.2,end:146.8},{id:`voice-025`,kind:`dialogue`,speaker:`章北海`,text:`没有碎。很好。`,delivery:`极轻地吐出一口气，满意，却听不出喜悦`,start:159.2,end:162.2},{id:`voice-026`,kind:`narration`,speaker:`旁白`,text:`同步轨道。黄河站像一只巨轮，悬在太空电梯的尽头。八十公里外，是一号基地。`,delivery:`舒展、悠远，语音里带着失重的空旷感`,start:167.4,end:174},{id:`voice-027`,kind:`narration`,speaker:`旁白`,text:`章北海留下定位单元，独自飞了十公里，停在一个早已选好的位置。`,delivery:`低而紧，像在贴近一场尚未发生的伏击`,start:175.2,end:180.6},{id:`voice-028`,kind:`monologue`,speaker:`章北海`,text:`在这里，脚下没有大地，四周只有空间。像一颗不依附任何世界的尘埃……不，像一块陨石。`,delivery:`头盔内的独白，轻、缓，尾句带一丝自嘲的笑意`,start:183,end:190.4},{id:`voice-029`,kind:`monologue`,speaker:`章北海`,text:`父亲，您在天之灵，也是这种感觉吗？`,delivery:`褪去一切防备，低声发问，然后久久沉默`,start:191.6,end:195.2},{id:`voice-030`,kind:`broadcast`,speaker:`黄河站广播`,text:`全体与会人员，会议结束后请到三号气闸集合，拍摄合影。`,delivery:`无线电滤波后的公事公办，冷静、略有电流杂音`,start:197.6,end:202.2},{id:`voice-031`,kind:`narration`,speaker:`旁白`,text:`与会者里，有三个人，是他必须消灭的目标。`,delivery:`几乎没有音量，像替宇宙说出的一句话`,start:204,end:208.8},{id:`voice-032`,kind:`narration`,speaker:`旁白`,text:`日落在同步轨道每天一次。他等的不是夜色，是所有人排好队、摘下面罩的那一分钟。`,delivery:`缓慢、冷静，带着最后通牒般的停顿`,start:220,end:226.2},{id:`voice-033`,kind:`radio`,speaker:`黄河站广播`,text:`各位，请前排就位，面罩调透明。摄影师在等推进器的白雾散开。`,delivery:`无线电里的现场调度，随意而轻快，与杀机形成反差`,start:226.8,end:231.8},{id:`voice-034`,kind:`narration`,speaker:`旁白`,text:`真空中，枪声传不出去。子弹自带氧化剂，不受重力，也不受空气阻碍。`,delivery:`压到最低，像在念一段早已背熟的原理`,start:232.6,end:238},{id:`voice-035`,kind:`monologue`,speaker:`章北海`,text:`十秒。只要他们别动。`,delivery:`屏住呼吸前的自言自语，短促、克制`,start:239,end:242.4},{id:`voice-036`,kind:`narration`,speaker:`旁白`,text:`在地球上，五千米外的手枪是笑话。在太空，它是最稳定的狙击枪。`,delivery:`冷峻、缓慢，像扣动扳机前的一次深呼吸`,start:243.8,end:249.2},{id:`voice-037`,kind:`narration`,speaker:`旁白`,text:`十秒后，真空里听不见枪声，只看得见——白色的气体，从航天服里喷出来。`,delivery:`屏息后的低语，在“只看得见”后停一拍`,start:262.9,end:268.9},{id:`voice-038`,kind:`scene`,speaker:`合影者（口型）`,text:`陨石雨！`,delivery:`无声的惊叫，章北海隔着真空读出的口型；字幕短促、刺目`,start:270.8,end:273.2},{id:`voice-039`,kind:`narration`,speaker:`旁白`,text:`有人被同伴拖回气闸。三十枪，五个中弹，三个目标。`,delivery:`平静地收束，不加评判`,start:274,end:278},{id:`voice-040`,kind:`monologue`,speaker:`章北海`,text:`三个关键人物的死，不能让无工质飞船成为唯一的方向。但这是我唯一能做的事。`,delivery:`独自漂远后的内心独白，疲惫、诚实，没有胜利者的语气`,start:280.2,end:286.6},{id:`voice-041`,kind:`monologue`,speaker:`章北海`,text:`父亲，在您从冥冥中投下的目光里，我可以安心了。`,delivery:`极轻，温柔，像终于卸下了什么`,start:287.4,end:293.2},{id:`voice-042`,kind:`narration`,speaker:`旁白`,text:`地球是一块陨石。我们，都是它落下的星尘。`,delivery:`缓慢、辽远，字与字之间留出星空的距离，最后消散`,start:298,end:303.6}];function Yd(e){let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Xd(e,t,n){return Math.min(n,Math.max(t,e))}function Zd(e,t,n){return e+(t-e)*n}var Qd=new WeakMap;function $d(e,t,n=1){let r=Qd.get(e);r||(r=new Map,Qd.set(e,r));let i=`${t}-${n}`,a=r.get(i);if(a)return a;let o=Math.floor(e.sampleRate*2.2),s=e.createBuffer(1,o,e.sampleRate),c=s.getChannelData(0),l=Yd(n*7919+(t===`white`?1:t===`pink`?2:3));if(t===`white`)for(let e=0;e<o;e++)c[e]=l()*2-1;else if(t===`brown`){let e=0;for(let t=0;t<o;t++){let n=l()*2-1;e=(e+.02*n)/1.02,c[t]=Xd(e*3.5,-1,1)}}else{let e=0,t=0,n=0,r=0,i=0,a=0,s=0;for(let u=0;u<o;u++){let o=l()*2-1;e=.99886*e+o*.0555179,t=.99332*t+o*.0750759,n=.969*n+o*.153852,r=.8665*r+o*.3104856,i=.55*i+o*.5329522,a=-.7616*a-o*.016898,c[u]=Xd((e+t+n+r+i+a+s+o*.5362)*.11,-1,1),s=o*.115926}}return r.set(i,s),s}function ef(e,t){return e.push(()=>{try{t.stop()}catch{}}),t}function tf(e){return{stop:()=>{for(let t of e.splice(0))try{t()}catch{}}}}function nf(e,t,n=1){let r=e.createGain();return r.gain.value=n,r.connect(t),r}function rf(e,t,n,r,i=.7,a=0){let o=e.createBiquadFilter();return o.type=n,o.frequency.value=r,o.Q.value=i,o.gain.value=a,o.connect(t),o}function af(e,t,n,r){let i=Math.max(e.currentTime,n.when),a=Math.max(.002,n.attack??.005),o=n.hold??0,s=Math.max(a+o+.02,n.dur),c=t;n.filter2Type&&n.freq2&&(c=rf(e,c,n.filter2Type,n.freq2,n.q2??.7));let l=c;if(n.filterType&&n.freq){let t=rf(e,l,n.filterType,n.freq,n.q??.8);n.freqEnd&&(t.frequency.setValueAtTime(Math.max(10,n.freq),i),t.frequency.exponentialRampToValueAtTime(Math.max(10,n.freqEnd),i+s)),l=t}let u=nf(e,l,1e-4);u.gain.setValueAtTime(1e-4,i),u.gain.linearRampToValueAtTime(n.gain,i+a),o>0&&u.gain.setValueAtTime(n.gain,i+a+o),u.gain.exponentialRampToValueAtTime(1e-4,i+s);let d=e.createBufferSource();if(d.buffer=$d(e,n.kind??`white`,n.seed??1),d.loop=!0,d.playbackRate.value=n.rate??1,n.tremoloHz){let t=e.createOscillator();t.type=`sine`,t.frequency.value=n.tremoloHz;let a=e.createGain();a.gain.value=(n.tremoloDepth??.5)*n.gain,t.connect(a).connect(u.gain),ef(r,t),t.start(i),t.stop(i+s+.05)}return d.connect(u),d.start(i,n.offset??0),d.stop(i+s+.06),r.push(()=>{try{d.stop()}catch{}}),d}function $(e,t,n,r){let i=Math.max(e.currentTime,n.when),a=Math.max(.03,n.dur),o=Math.max(.002,n.attack??.004);o>a*.5&&(o=a*.5);let s=Math.max(0,n.hold??0),c=Math.max(o+s+.025,a);o+s>c-.02&&(s=Math.max(0,c-o-.02),c=Math.max(o+s+.02,a));let l=e.createOscillator();if(l.type=n.type??`sine`,l.frequency.setValueAtTime(Math.max(8,n.freq),i),n.freqEnd!==void 0&&((n.glide??`exp`)===`lin`?l.frequency.linearRampToValueAtTime(Math.max(8,n.freqEnd),i+c):l.frequency.exponentialRampToValueAtTime(Math.max(8,n.freqEnd),i+c)),n.detune&&(l.detune.value=n.detune),n.vibHz){let t=e.createOscillator();t.frequency.value=n.vibHz;let a=e.createGain();a.gain.value=n.vibDepth??4,t.connect(a).connect(l.frequency),t.start(i),t.stop(i+c+.05),ef(r,t)}let u=nf(e,t,1e-4);return u.gain.setValueAtTime(1e-4,i),u.gain.linearRampToValueAtTime(n.gain,i+o),s>0&&u.gain.setValueAtTime(n.gain,i+o+s),u.gain.exponentialRampToValueAtTime(1e-4,i+c),l.connect(u),l.start(i),l.stop(i+c+.06),r.push(()=>{try{l.stop()}catch{}}),l}function of(e,t,n,r,i,a,o,s,c=.6,l=1.2,u){let d=Math.max(.03,Math.min(c,r*.45)),f=Math.max(.05,Math.min(l,r-d*.8)),p=nf(e,t,1e-4);p.gain.setValueAtTime(1e-4,n),p.gain.linearRampToValueAtTime(a,n+d),p.gain.setValueAtTime(a,n+Math.max(d+.01,r-f)),p.gain.exponentialRampToValueAtTime(1e-4,n+r);let m=rf(e,p,`lowpass`,o,.7);u&&(m.frequency.setValueAtTime(o,n),m.frequency.linearRampToValueAtTime(u,n+r));for(let t of i){for(let i of[-7,6]){let a=e.createOscillator();a.type=`sawtooth`,a.frequency.value=t,a.detune.value=i;let o=nf(e,m,.16);a.connect(o),a.start(n),a.stop(n+r+.08),s.push(()=>{try{a.stop()}catch{}})}let i=e.createOscillator();i.type=`triangle`,i.frequency.value=t;let a=nf(e,m,.42);i.connect(a),i.start(n),i.stop(n+r+.08),s.push(()=>{try{i.stop()}catch{}})}return p}function sf(e,t,n=.32,r=.36,i=.26){let a=e.createGain();a.connect(t);let o=e.createDelay(2);o.delayTime.value=r;let s=e.createGain();s.gain.value=i;let c=e.createGain();return c.gain.value=n,a.connect(o),o.connect(s),s.connect(o),o.connect(c),c.connect(t),a}function cf(e,t,n,r,i,a,o,s=`triangle`){$(e,t,{type:s,freq:r,when:n,dur:a*.55,gain:i,attack:.006},o),$(e,t,{type:`sine`,freq:r*2,when:n,dur:a*.32,gain:i*.24,attack:.004},o),$(e,t,{type:`sine`,freq:r*3.01,when:n,dur:a*.18,gain:i*.08,attack:.003},o)}var lf=new WeakMap;function uf(e,t,n,r){let i=lf.get(e);i||(i=new Map,lf.set(e,i));let a=`${t}-${n}-${r}`,o=i.get(a);if(o)return o;let s=Math.floor(e.sampleRate*t),c=e.createBuffer(2,s,e.sampleRate);for(let t=0;t<2;t++){let i=c.getChannelData(t),a=Yd(r*17+t*131+5);for(let r=0;r<s;r++){let o=r/s,c=(a()*2-1)*(1-o)**n;r===Math.floor(e.sampleRate*.011)&&(c+=.9),r===Math.floor(e.sampleRate*(.017+t*.002))&&(c+=.7),r===Math.floor(e.sampleRate*(.029+t*.003))&&(c-=.55),r===Math.floor(e.sampleRate*.043)&&(c+=.4),i[r]=Xd(c,-1,1)}}return i.set(a,c),c}function df(e,t,n,r,i,a,o,s=.018){let c=e.createGain(),l=nf(e,t,n);c.connect(l);let u=e.createConvolver();u.buffer=uf(e,i,a,o);let d=nf(e,t,r);if(s>0){let t=e.createDelay(.2);t.delayTime.value=s,c.connect(t),t.connect(u)}else c.connect(u);return u.connect(d),c}function ff(e,t,n,r,i,a,o,s,c,l,u=1,d,f=.003){af(e,t,{kind:r,seed:u,when:n,dur:i,gain:a,attack:f,filterType:o,freq:s,freqEnd:d,q:c},l)}var pf=[];function mf(e,t){pf.push([e,t])}mf(`title-drone`,({audioContext:e,output:t,cue:n,offset:r})=>{let i=[],a=e.currentTime+.01,o=n.end-n.start,s=Math.max(.4,o-r),c=nf(e,df(e,t,.85,.25,3.2,2.2,3,.02),1e-4);c.gain.setValueAtTime(1e-4,a),c.gain.linearRampToValueAtTime(1,a+Math.min(2.2,s*.4)),c.gain.setValueAtTime(1,a+Math.max(.5,s-2.6)),c.gain.exponentialRampToValueAtTime(1e-4,a+s),$(e,c,{type:`sine`,freq:36.71,when:a,dur:s,gain:.34,attack:1.4,hold:s-3.2},i),$(e,c,{type:`sine`,freq:73.42,when:a,dur:s,gain:.16,attack:1.8,hold:s-3.6,vibHz:.11,vibDepth:1.2},i);let l=of(e,c,a,s,[73.42,110,146.83,174.61],.16,260,i,2.2,2.8,620);return l.gain.value=.16,af(e,c,{kind:`pink`,seed:4,when:a,dur:s,gain:.05,attack:2.5,hold:s-3.2,filterType:`bandpass`,freq:2800,q:.6,tremoloHz:.17,tremoloDepth:.35},i),$(e,c,{type:`triangle`,freq:880,when:a+.6,dur:s-.8,gain:.012,attack:2.8,hold:s-4,vibHz:.21,vibDepth:6},i),tf(i)}),mf(`title-boom`,({audioContext:e,output:t,cue:n})=>{let r=[],i=e.currentTime+.01,a=df(e,t,.7,.5,3,2.4,7,.02);return $(e,a,{type:`sine`,freq:62,freqEnd:28,when:i,dur:2.6,gain:.8,attack:.02},r),$(e,a,{type:`sine`,freq:123,freqEnd:41,when:i,dur:1.2,gain:.28,attack:.008},r),ff(e,a,i,`brown`,1.4,.4,`lowpass`,180,.7,r,9),ff(e,a,i,`white`,.25,.14,`bandpass`,1400,.7,r,3),tf(r)}),mf(`title-chime`,({audioContext:e,output:t,cue:n})=>{let r=[],i=e.currentTime+.01,a=df(e,t,.6,.55,2.6,2.8,11,.02),o=n.id.charCodeAt(n.id.length-1)||1;return cf(e,a,i,1174.66,.16,1.3,r,`sine`),cf(e,a,i+.09,1760,.1,1.1,r,`sine`),cf(e,a,i+.19,2349.32,.06,.9,r,`sine`),ff(e,a,i-.05,`white`,.8,.04,`highpass`,3200,.5,r,5+o),tf(r)}),mf(`hutong-amb`,({audioContext:e,output:t,cue:n,offset:r})=>{let i=[],a=e.currentTime+.01,o=Math.max(.5,n.end-n.start-r),s=nf(e,t,1e-4);s.gain.setValueAtTime(1e-4,a),s.gain.linearRampToValueAtTime(1,a+Math.min(1,o*.3)),s.gain.setValueAtTime(1,a+Math.max(.2,o-.8)),s.gain.exponentialRampToValueAtTime(1e-4,a+o),af(e,s,{kind:`brown`,seed:12,when:a,dur:o,gain:.22,attack:1.2,hold:o-1.4,filterType:`lowpass`,freq:420,q:.4,tremoloHz:.13,tremoloDepth:.4},i),af(e,s,{kind:`pink`,seed:16,when:a,dur:o,gain:.09,attack:1.5,hold:o-1.6,filterType:`bandpass`,freq:880,q:.5,tremoloHz:.21,tremoloDepth:.5},i),$(e,s,{type:`sine`,freq:55,when:a,dur:o,gain:.07,attack:1,hold:o-1.2},i),$(e,s,{type:`sine`,freq:82.41,when:a,dur:o,gain:.035,attack:1,hold:o-1.2},i);let c=Yd(5);for(let t=.8;t<o-.5;t+=1.6+c()*2.4){let n=a+t;$(e,s,{type:`sine`,freq:2200+c()*900,freqEnd:3200+c()*500,when:n,dur:.09,gain:.018,attack:.01},i),c()>.4&&$(e,s,{type:`sine`,freq:2600+c()*700,freqEnd:2100,when:n+.13,dur:.08,gain:.014,attack:.01},i)}return tf(i)}),mf(`hutong-footstep`,({audioContext:e,output:t})=>{let n=[],r=e.currentTime+.005;return ff(e,t,r,`brown`,.13,.34,`lowpass`,310,.8,n,21+Math.floor(r*7)%5),$(e,t,{type:`sine`,freq:92,freqEnd:58,when:r,dur:.11,gain:.15,attack:.004},n),ff(e,t,r,`white`,.045,.08,`bandpass`,1700,1.1,n,6),tf(n)}),mf(`bike-bell`,({audioContext:e,output:t})=>{let n=[],r=e.currentTime+.01,i=df(e,t,.8,.3,1.2,2.4,14,.01);for(let[t,a]of[[0,.2],[.14,.16],[.3,.2]])$(e,i,{type:`sine`,freq:2090,when:r+t,dur:.7,gain:a,attack:.003},n),$(e,i,{type:`sine`,freq:3140,when:r+t,dur:.5,gain:a*.5,attack:.003},n),$(e,i,{type:`sine`,freq:5230,when:r+t,dur:.32,gain:a*.22,attack:.002},n);return tf(n)}),mf(`door-creak`,({audioContext:e,output:t,cue:n})=>{let r=[],i=e.currentTime+.01,a=Math.min(1.7,n.end-n.start),o=df(e,t,.8,.35,1.6,2.2,19,.015),s=e.createOscillator();s.type=`sawtooth`,s.frequency.setValueAtTime(190,i),s.frequency.linearRampToValueAtTime(132,i+a*.45),s.frequency.linearRampToValueAtTime(240,i+a*.72),s.frequency.linearRampToValueAtTime(170,i+a);let c=nf(e,rf(e,o,`bandpass`,720,3.2),1e-4);c.gain.setValueAtTime(1e-4,i),c.gain.linearRampToValueAtTime(.17,i+.18),c.gain.setValueAtTime(.14,i+a*.55),c.gain.linearRampToValueAtTime(.22,i+a*.78),c.gain.exponentialRampToValueAtTime(1e-4,i+a);let l=e.createOscillator();l.type=`sine`,l.frequency.value=7.3;let u=e.createGain();return u.gain.value=.07,l.connect(u),u.connect(c.gain),l.start(i),l.stop(i+a+.05),ef(r,l),ef(r,s),s.connect(c),s.start(i),s.stop(i+a+.05),ff(e,o,i,`pink`,a*.9,.05,`bandpass`,500,1.5,r,8,380,.2),tf(r)});var hf=[[293.66,369.99,440,369.99],[493.88,440,369.99,293.66],[392,493.88,587.33,493.88],[440,329.63,440,493.88]],gf={D:[146.83,220,293.66,369.99],Bm:[123.47,185,246.94,293.66,369.99],G:[98,196,246.94,293.66,392],A:[110,164.81,220,277.18,329.63]};mf(`collector-music`,({audioContext:e,output:t,cue:n,offset:r})=>{let i=[],a=e.currentTime+.02,o=n.end-n.start,s=nf(e,t,1e-4);s.gain.setValueAtTime(1e-4,a),s.gain.linearRampToValueAtTime(1,a+1.6),s.gain.setValueAtTime(1,a+Math.max(1.8,o-r-2.4)),s.gain.exponentialRampToValueAtTime(1e-4,a+Math.max(2,o-r));let c=sf(e,s,.3,.37,.27),l=1.12,u=l*4,d=[`D`,`Bm`,`G`,`A`,`D`,`Bm`,`G`,`A`,`G`,`A`,`D`];for(let t=0;t<d.length;t++){let n=t*u;if(n+u+.8<r-.2)continue;let f=a+Math.max(0,n-r),p=Math.max(.6,Math.min(5.380000000000001,o-Math.max(r,n))),m=gf[d[t]];of(e,s,f,p+.4,m,.09,680,i,n>=r?1.1:.25,1.5);let h=hf[t%4],g=t>=8?[1,0,1,0]:[1,1,1,1];for(let t=0;t<h.length;t++){if(!g[t])continue;let o=n+t*l+.02;o<r-.05||cf(e,c,a+Math.max(0,o-r),h[t],.15,2.6,i,`triangle`)}if(t>=8){let t=n+2.5*l;t>=r-.05&&cf(e,c,a+Math.max(0,t-r),m[m.length-1]*2,.075,2.2,i,`sine`)}}for(let t=0;t<d.length;t++){let n=t*u;if(n+u<r)continue;let o=a+Math.max(0,n-r);$(e,s,{type:`sine`,freq:gf[d[t]][0]/2,when:o,dur:4.880000000000001,gain:.1,attack:.25,hold:4.28},i)}return tf(i)}),mf(`collector-amb`,({audioContext:e,output:t,cue:n,offset:r})=>{let i=[],a=e.currentTime+.01,o=Math.max(.5,n.end-n.start-r),s=nf(e,t,1e-4);s.gain.setValueAtTime(1e-4,a),s.gain.linearRampToValueAtTime(1,a+.8),s.gain.setValueAtTime(1,a+Math.max(.2,o-1)),s.gain.exponentialRampToValueAtTime(1e-4,a+o),af(e,s,{kind:`brown`,seed:31,when:a,dur:o,gain:.2,attack:1,hold:o-1.2,filterType:`lowpass`,freq:520,q:.4,tremoloHz:.09,tremoloDepth:.3},i),af(e,s,{kind:`pink`,seed:33,when:a,dur:o,gain:.045,attack:1,hold:o-1.2,filterType:`bandpass`,freq:1600,q:.5},i),$(e,s,{type:`sine`,freq:50,when:a,dur:o,gain:.035,attack:.8,hold:o-1},i);for(let t=.3;t<o-.4;t+=1){let n=r+t,o=Math.floor(n)%2==0,c=a+t;$(e,s,{type:o?`square`:`triangle`,freq:o?1900:1550,when:c,dur:.035,gain:.03,attack:.002},i),ff(e,s,c,`white`,.025,.026,`bandpass`,o?2400:1900,1.5,i,4)}for(let t of[7.4,19.6,31.2,43.4,49.1])t<r-.3||t>r+o-.5||$(e,s,{type:`sawtooth`,freq:68,freqEnd:52,when:a+Math.max(0,t-r),dur:.55,gain:.03,attack:.18},i);return tf(i)}),mf(`ceramic-clink`,({audioContext:e,output:t})=>{let n=[],r=e.currentTime+.01,i=df(e,t,.85,.22,1,2.6,23,.008);return $(e,i,{type:`sine`,freq:2460,when:r,dur:.3,gain:.2,attack:.002},n),$(e,i,{type:`sine`,freq:3710,when:r,dur:.22,gain:.1,attack:.002},n),$(e,i,{type:`sine`,freq:4840,when:r,dur:.14,gain:.04,attack:.002},n),ff(e,i,r,`white`,.04,.08,`bandpass`,3e3,1.5,n,7),tf(n)}),mf(`meteor-clack`,({audioContext:e,output:t})=>{let n=[],r=e.currentTime+.01,i=df(e,t,.85,.2,.85,2.8,29,.006);return ff(e,i,r,`white`,.055,.22,`bandpass`,1350,2.2,n,17),$(e,i,{type:`sine`,freq:430,when:r,dur:.09,gain:.15,attack:.002},n),$(e,i,{type:`triangle`,freq:1880,when:r,dur:.05,gain:.06,attack:.001},n),tf(n)}),mf(`phone-tap`,({audioContext:e,output:t})=>{let n=[],r=e.currentTime+.006;return ff(e,t,r,`white`,.025,.12,`bandpass`,2100,2,n,3),$(e,t,{type:`sine`,freq:1320,when:r,dur:.06,gain:.08,attack:.002},n),tf(n)}),mf(`pay-chime`,({audioContext:e,output:t})=>{let n=[],r=e.currentTime+.01,i=df(e,t,.75,.3,1.4,2.8,31,.01);return $(e,i,{type:`sine`,freq:880,when:r,dur:.42,gain:.18,attack:.005},n),$(e,i,{type:`sine`,freq:1320,when:r+.13,dur:.55,gain:.16,attack:.005},n),$(e,i,{type:`sine`,freq:1760,when:r+.26,dur:.6,gain:.1,attack:.005},n),tf(n)}),mf(`strategy-amb`,({audioContext:e,output:t,cue:n,offset:r})=>{let i=[],a=e.currentTime+.01,o=Math.max(.5,n.end-n.start-r),s=nf(e,t,1e-4);return s.gain.setValueAtTime(1e-4,a),s.gain.linearRampToValueAtTime(1,a+.9),s.gain.setValueAtTime(1,a+Math.max(.2,o-1.2)),s.gain.exponentialRampToValueAtTime(1e-4,a+o),af(e,s,{kind:`brown`,seed:41,when:a,dur:o,gain:.18,attack:1,hold:o-1.2,filterType:`lowpass`,freq:380,q:.5},i),$(e,s,{type:`sine`,freq:50,when:a,dur:o,gain:.06,attack:1,hold:o-1.2},i),$(e,s,{type:`sawtooth`,freq:100,when:a,dur:o,gain:.02,attack:1,hold:o-1.2},i),$(e,s,{type:`sine`,freq:3160,when:a,dur:o,gain:.009,attack:1.2,hold:o-1.4,vibHz:.6,vibDepth:14},i),$(e,s,{type:`sine`,freq:4740,when:a,dur:o,gain:.004,attack:1.2,hold:o-1.4,vibHz:.4,vibDepth:9},i),af(e,s,{kind:`pink`,seed:43,when:a,dur:o,gain:.04,attack:1.2,hold:o-1.4,filterType:`bandpass`,freq:2100,q:.4,tremoloHz:.23,tremoloDepth:.5},i),tf(i)}),mf(`strategy-beep`,({audioContext:e,output:t})=>{let n=[],r=e.currentTime+.01;return $(e,t,{type:`sine`,freq:1040,when:r,dur:.085,gain:.11,attack:.004,hold:.045},n),$(e,t,{type:`sine`,freq:1560,when:r+.11,dur:.11,gain:.09,attack:.004,hold:.05},n),ff(e,t,r,`white`,.05,.03,`highpass`,4200,.6,n,5),tf(n)}),mf(`workshop-amb`,({audioContext:e,output:t,cue:n,offset:r})=>{let i=[],a=e.currentTime+.01,o=Math.max(.5,n.end-n.start-r),s=nf(e,t,1e-4);return s.gain.setValueAtTime(1e-4,a),s.gain.linearRampToValueAtTime(1,a+.6),s.gain.setValueAtTime(1,a+Math.max(.2,o-.8)),s.gain.exponentialRampToValueAtTime(1e-4,a+o),af(e,s,{kind:`brown`,seed:51,when:a,dur:o,gain:.16,attack:.5,hold:o-.8,filterType:`lowpass`,freq:450,q:.4},i),$(e,s,{type:`sawtooth`,freq:50,when:a,dur:o,gain:.03,attack:.5,hold:o-.8},i),$(e,s,{type:`sine`,freq:100,when:a,dur:o,gain:.045,attack:.5,hold:o-.8},i),$(e,s,{type:`sine`,freq:3150,when:a,dur:o,gain:.007,attack:.5,hold:o-.8},i),tf(i)}),mf(`button-beep`,({audioContext:e,output:t})=>{let n=[],r=e.currentTime+.005;return ff(e,t,r,`white`,.022,.12,`bandpass`,2500,2,n,3),$(e,t,{type:`square`,freq:1760,when:r+.025,dur:.1,gain:.045,attack:.003},n),tf(n)}),mf(`lathe-hum`,({audioContext:e,output:t,cue:n,offset:r})=>{let i=[],a=e.currentTime+.01,o=Math.max(.4,n.end-n.start-r),s=nf(e,t,1e-4);return s.gain.setValueAtTime(1e-4,a),s.gain.linearRampToValueAtTime(1,a+.9),s.gain.setValueAtTime(1,a+Math.max(.2,o-.45)),s.gain.exponentialRampToValueAtTime(1e-4,a+o),$(e,s,{type:`sawtooth`,freq:50,when:a,dur:o,gain:.045,attack:.8,hold:o-1},i),$(e,s,{type:`sine`,freq:100,when:a,dur:o,gain:.14,attack:.8,hold:o-1},i),$(e,s,{type:`sine`,freq:600,freqEnd:610,when:a,dur:o,gain:.022,attack:1.2,hold:o-1.4,vibHz:8.3,vibDepth:18},i),$(e,s,{type:`triangle`,freq:1200,when:a,dur:o,gain:.011,attack:1.2,hold:o-1.4,vibHz:11,vibDepth:26},i),af(e,s,{kind:`pink`,seed:61,when:a,dur:o,gain:.12,attack:.8,hold:o-1,filterType:`bandpass`,freq:950,q:.7,tremoloHz:24,tremoloDepth:.2},i),af(e,s,{kind:`white`,seed:63,when:a,dur:o,gain:.035,attack:.8,hold:o-1,filterType:`highpass`,freq:4200,q:.6},i),tf(i)}),mf(`lathe-cut`,({audioContext:e,output:t,cue:n,offset:r})=>{let i=[],a=e.currentTime+.01,o=Math.max(.4,n.end-n.start-r),s=nf(e,t,1e-4);s.gain.setValueAtTime(1e-4,a),s.gain.linearRampToValueAtTime(1,a+.25),s.gain.setValueAtTime(1,a+Math.max(.25,o-.5)),s.gain.exponentialRampToValueAtTime(1e-4,a+o),af(e,s,{kind:`white`,seed:67,when:a,dur:o,gain:.24,attack:.2,hold:o-.45,filterType:`bandpass`,freq:2700,freqEnd:2300,q:4.5,tremoloHz:41,tremoloDepth:.65},i),af(e,s,{kind:`pink`,seed:69,when:a,dur:o,gain:.25,attack:.2,hold:o-.45,filterType:`bandpass`,freq:780,q:1.8,tremoloHz:27,tremoloDepth:.45},i);let c=e.createOscillator();c.type=`sawtooth`,c.frequency.setValueAtTime(3020,a),c.frequency.linearRampToValueAtTime(3170,a+1.5),c.frequency.linearRampToValueAtTime(2890,a+3.4),c.frequency.linearRampToValueAtTime(3230,a+5.2),c.frequency.linearRampToValueAtTime(2980,a+7),c.frequency.linearRampToValueAtTime(3110,a+o);let l=nf(e,rf(e,s,`bandpass`,3060,14),1e-4);l.gain.setValueAtTime(1e-4,a),l.gain.linearRampToValueAtTime(.12,a+.4),l.gain.setValueAtTime(.1,a+Math.max(.5,o-.6)),l.gain.exponentialRampToValueAtTime(1e-4,a+o);let u=e.createOscillator();u.frequency.value=5.6;let d=e.createGain();d.gain.value=.04,u.connect(d),d.connect(l.gain),u.start(a),u.stop(a+o+.05),ef(i,u),ef(i,c),c.connect(l),c.start(a),c.stop(a+o+.05),af(e,s,{kind:`white`,seed:71,when:a,dur:o,gain:.055,attack:.3,hold:o-.5,filterType:`highpass`,freq:5200,q:.8},i);for(let t=.7;t<o-.4;t+=1.85)ff(e,s,a+t,`white`,.055,.18,`bandpass`,1900,2.2,i,17+Math.floor(t*10)),$(e,s,{type:`triangle`,freq:1320,freqEnd:900,when:a+t,dur:.07,gain:.07,attack:.002},i);return tf(i)}),mf(`lathe-stop`,({audioContext:e,output:t,cue:n})=>{let r=[],i=e.currentTime+.01,a=Math.min(1.3,n.end-n.start);return $(e,t,{type:`sawtooth`,freq:440,freqEnd:55,when:i,dur:a,gain:.08,attack:.02},r),$(e,t,{type:`sine`,freq:120,freqEnd:48,when:i,dur:a*.9,gain:.16,attack:.02},r),ff(e,t,i,`pink`,a,.16,`bandpass`,1400,.8,r,73,380,.08),tf(r)}),mf(`tool-clink`,({audioContext:e,output:t})=>{let n=[],r=e.currentTime+.01,i=df(e,t,.85,.22,1,2.5,37,.008);return $(e,i,{type:`sine`,freq:2860,when:r,dur:.36,gain:.16,attack:.002},n),$(e,i,{type:`sine`,freq:4300,when:r,dur:.22,gain:.08,attack:.002},n),ff(e,i,r,`white`,.035,.12,`bandpass`,3600,2,n,5),tf(n)}),mf(`basement-amb`,({audioContext:e,output:t,cue:n,offset:r})=>{let i=[],a=e.currentTime+.01,o=Math.max(.5,n.end-n.start-r),s=nf(e,t,1e-4);s.gain.setValueAtTime(1e-4,a),s.gain.linearRampToValueAtTime(1,a+.8),s.gain.setValueAtTime(1,a+Math.max(.2,o-1)),s.gain.exponentialRampToValueAtTime(1e-4,a+o),af(e,s,{kind:`brown`,seed:81,when:a,dur:o,gain:.24,attack:.9,hold:o-1.1,filterType:`lowpass`,freq:260,q:.5},i),$(e,s,{type:`sawtooth`,freq:50,when:a,dur:o,gain:.035,attack:.8,hold:o-1},i),$(e,s,{type:`sine`,freq:100,when:a,dur:o,gain:.05,attack:.8,hold:o-1},i),$(e,s,{type:`square`,freq:200,when:a,dur:o,gain:.006,attack:.8,hold:o-1},i),af(e,s,{kind:`white`,seed:83,when:a,dur:o,gain:.012,attack:.8,hold:o-1,filterType:`highpass`,freq:3600,q:.6,tremoloHz:.37,tremoloDepth:.6},i);for(let t=2.5;t<o-.6;t+=6.3)$(e,s,{type:`sine`,freq:330,freqEnd:250,when:a+t,dur:.16,gain:.04,attack:.01},i);return tf(i)}),mf(`tip-pop`,({audioContext:e,output:t})=>{let n=[],r=e.currentTime+.005,i=df(e,t,.88,.15,.5,2.4,43,.004);return ff(e,i,r,`white`,.05,.2,`bandpass`,2800,2.6,n,11),$(e,i,{type:`triangle`,freq:1420,freqEnd:920,when:r,dur:.075,gain:.1,attack:.002},n),$(e,i,{type:`sine`,freq:520,when:r+.015,dur:.07,gain:.055,attack:.002},n),tf(n)}),mf(`glue-squelch`,({audioContext:e,output:t})=>{let n=[],r=e.currentTime+.01;return af(e,t,{kind:`pink`,seed:47,when:r,dur:.15,gain:.12,attack:.02,filterType:`bandpass`,freq:420,freqEnd:760,q:3},n),$(e,t,{type:`sine`,freq:260,freqEnd:390,when:r,dur:.11,gain:.045,attack:.02},n),tf(n)}),mf(`insert-click`,({audioContext:e,output:t})=>{let n=[],r=e.currentTime+.006,i=df(e,t,.86,.16,.6,2.4,47,.004);return ff(e,i,r,`white`,.04,.2,`bandpass`,1700,1.8,n,13),$(e,i,{type:`triangle`,freq:660,freqEnd:420,when:r,dur:.08,gain:.11,attack:.002},n),$(e,i,{type:`sine`,freq:1960,when:r+.02,dur:.045,gain:.06,attack:.002},n),tf(n)}),mf(`mag-load`,({audioContext:e,output:t})=>{let n=[],r=e.currentTime+.01,i=df(e,t,.86,.18,.7,2.4,51,.005);return ff(e,i,r,`white`,.07,.14,`bandpass`,1200,1.4,n,9,700,.015),ff(e,i,r+.34,`white`,.045,.24,`bandpass`,1900,2.2,n,15),$(e,i,{type:`triangle`,freq:540,freqEnd:330,when:r+.34,dur:.09,gain:.14,attack:.002},n),$(e,i,{type:`sine`,freq:188,when:r+.35,dur:.1,gain:.08,attack:.002},n),tf(n)}),mf(`basement-gunshot`,({audioContext:e,output:t,cue:n})=>{let r=[],i=e.currentTime+.004,a=100+(n.id.charCodeAt(n.id.length-1)||1),o=Yd(a),s=df(e,t,.85,.95,1.7,2.35,53,.022);return ff(e,s,i,`white`,.11,.9,`highpass`,700,.7,r,a,300,.001),ff(e,s,i,`white`,.2,.7,`bandpass`,1900,.8,r,a+3,600,.001),$(e,s,{type:`sine`,freq:132-o()*12,freqEnd:40,when:i,dur:.34,gain:.95,attack:.002},r),$(e,s,{type:`triangle`,freq:86,freqEnd:34,when:i,dur:.5,gain:.5,attack:.002},r),ff(e,s,i+.01,`brown`,.75,.85,`lowpass`,280,.7,r,a+5,140,.012),ff(e,s,i+.045,`pink`,.55,.3,`bandpass`,900,.9,r,a+7,500,.01),$(e,s,{type:`sine`,freq:6300,when:i+.01,dur:.9,gain:.035,attack:.01},r),tf(r)}),mf(`ear-ring`,({audioContext:e,output:t,cue:n})=>{let r=[],i=e.currentTime+.01,a=Math.max(1,n.end-n.start);return $(e,t,{type:`sine`,freq:6240,when:i,dur:a,gain:.03,attack:.08},r),$(e,t,{type:`sine`,freq:5320,when:i,dur:a*.8,gain:.015,attack:.15},r),tf(r)}),mf(`beef-slice`,({audioContext:e,output:t})=>{let n=[],r=e.currentTime+.01;return af(e,t,{kind:`pink`,seed:57,when:r,dur:.18,gain:.13,attack:.02,filterType:`bandpass`,freq:1100,freqEnd:620,q:1.4},n),$(e,t,{type:`sine`,freq:150,freqEnd:92,when:r+.02,dur:.14,gain:.05,attack:.02},n),tf(n)}),mf(`space-amb`,({audioContext:e,output:t,cue:n,offset:r})=>{let i=[],a=e.currentTime+.01,o=n.end-n.start,s=Math.max(.3,o-r),c=nf(e,t,1e-4);return c.gain.setValueAtTime(1e-4,a),c.gain.linearRampToValueAtTime(1,a+Math.min(1.5,s*.3)),c.gain.setValueAtTime(1,a+Math.max(.3,s-2.5)),c.gain.exponentialRampToValueAtTime(1e-4,a+s),$(e,c,{type:`sine`,freq:36.71,when:a,dur:s,gain:.24,attack:1.5,hold:s-3},i),$(e,c,{type:`sine`,freq:55,when:a,dur:s,gain:.1,attack:2,hold:s-3.4,vibHz:.07,vibDepth:.8},i),af(e,c,{kind:`brown`,seed:91,when:a,dur:s,gain:.1,attack:2,hold:s-3,filterType:`lowpass`,freq:140,q:.4},i),af(e,c,{kind:`pink`,seed:93,when:a,dur:s,gain:.012,attack:3,hold:s-4,filterType:`bandpass`,freq:3600,q:.3,tremoloHz:.11,tremoloDepth:.6},i),tf(i)}),mf(`suit-breath`,({audioContext:e,output:t,cue:n,offset:r})=>{let i=[],a=e.currentTime+.01,o=n.end-n.start,s=5.8,c=nf(e,t,1e-4);c.gain.setValueAtTime(1e-4,a),c.gain.linearRampToValueAtTime(1,a+.8),c.gain.setValueAtTime(1,a+Math.max(.2,o-r-1.2)),c.gain.exponentialRampToValueAtTime(1e-4,a+Math.max(.3,o-r)),$(e,c,{type:`sine`,freq:60,when:a,dur:Math.max(.4,o-r),gain:.035,attack:.9,hold:Math.max(.1,o-r-1.2)},i),$(e,c,{type:`triangle`,freq:180,when:a,dur:Math.max(.4,o-r),gain:.009,attack:.9,hold:Math.max(.1,o-r-1.2)},i),af(e,c,{kind:`pink`,seed:97,when:a,dur:Math.max(.4,o-r),gain:.035,attack:.9,hold:Math.max(.1,o-r-1.2),filterType:`bandpass`,freq:1200,q:.5},i);let l=Math.floor(r/s),u=Math.ceil((r+o)/s)+1;for(let t=l-1;t<=u;t++)for(let[n,l,u,d,f]of[[`in`,t*s+.35,1.65,.24,520],[`out`,t*s+2.65,2.15,.19,350]]){let t=l+u;if(t<r+.05||l>r+o-.2)continue;let s=Math.max(l,r),p=Math.min(t,r+o-.05),m=a+Math.max(0,s-r),h=Math.max(.2,p-s),g=l>=r?u*.34:.14;af(e,c,{kind:`white`,seed:n===`in`?101:103,when:m,dur:h,gain:d,attack:g,hold:Math.max(0,h-g-u*.34),filterType:`bandpass`,freq:f,freqEnd:n===`in`?780:260,q:1.1,filter2Type:`lowpass`,freq2:1800},i)}return tf(i)}),mf(`radio-chirp`,({audioContext:e,output:t})=>{let n=[],r=e.currentTime+.01,i=rf(e,t,`bandpass`,1500,.8);return $(e,i,{type:`square`,freq:1180,when:r,dur:.075,gain:.09,attack:.004,hold:.035},n),$(e,i,{type:`square`,freq:1480,when:r+.09,dur:.075,gain:.085,attack:.004,hold:.03},n),ff(e,t,r-.04,`white`,.25,.05,`bandpass`,2300,1.2,n,5,1700,.01),tf(n)}),mf(`radio-static`,({audioContext:e,output:t,cue:n,offset:r})=>{let i=[],a=e.currentTime+.01,o=Math.max(.3,n.end-n.start-r),s=nf(e,t,1e-4);s.gain.setValueAtTime(1e-4,a),s.gain.linearRampToValueAtTime(1,a+.15),s.gain.setValueAtTime(1,a+Math.max(.1,o-.3)),s.gain.exponentialRampToValueAtTime(1e-4,a+o),af(e,s,{kind:`white`,seed:107,when:a,dur:o,gain:.085,attack:.12,hold:o-.3,filterType:`bandpass`,freq:2050,q:.9,tremoloHz:.7,tremoloDepth:.25},i),af(e,s,{kind:`pink`,seed:109,when:a,dur:o,gain:.05,attack:.12,hold:o-.3,filterType:`bandpass`,freq:700,q:.7},i);let c=Yd(n.id.length*13+5);for(let t=.35;t<o-.2;t+=.55+c()*.6)ff(e,s,a+t,`white`,.03+c()*.025,.08,`bandpass`,1800+c()*1300,1.5,i,2+Math.floor(c()*9));return tf(i)}),mf(`glove-release`,({audioContext:e,output:t})=>{let n=[],r=e.currentTime+.01;return ff(e,t,r,`white`,.42,.09,`highpass`,1900,.8,n,13,4200,.03),ff(e,t,r,`pink`,.1,.18,`bandpass`,780,2.2,n,15),$(e,t,{type:`sine`,freq:150,freqEnd:96,when:r+.01,dur:.12,gain:.12,attack:.004},n),$(e,t,{type:`sine`,freq:2260,when:r+.22,dur:.08,gain:.03,attack:.003},n),tf(n)}),mf(`pistol-draw`,({audioContext:e,output:t})=>{let n=[],r=e.currentTime+.01;return ff(e,t,r,`white`,.28,.1,`bandpass`,2100,2.6,n,17,3600,.06),ff(e,t,r+.27,`white`,.045,.2,`bandpass`,2400,2,n,19),$(e,t,{type:`triangle`,freq:420,freqEnd:250,when:r+.27,dur:.08,gain:.1,attack:.002},n),tf(n)}),mf(`scope-attach`,({audioContext:e,output:t})=>{let n=[],r=e.currentTime+.01;for(let[i,a,o]of[[0,2300,.16],[.13,1850,.24]])ff(e,t,r+i,`white`,.035,o,`bandpass`,a,2.4,n,23+Math.round(i*100)),$(e,t,{type:`triangle`,freq:a*.55,freqEnd:a*.32,when:r+i,dur:.06,gain:o*.55,attack:.002},n),$(e,t,{type:`sine`,freq:3100,when:r+i+.015,dur:.07,gain:.035,attack:.002},n);return tf(n)}),mf(`mag-insert`,({audioContext:e,output:t})=>{let n=[],r=e.currentTime+.01;return ff(e,t,r,`white`,.07,.1,`bandpass`,1600,2,n,27,900,.02),ff(e,t,r+.16,`white`,.045,.22,`bandpass`,2e3,2.2,n,29),$(e,t,{type:`triangle`,freq:600,freqEnd:360,when:r+.16,dur:.08,gain:.13,attack:.002},n),$(e,t,{type:`sine`,freq:1900,when:r+.185,dur:.045,gain:.05,attack:.002},n),tf(n)}),mf(`vacuum-shot`,({audioContext:e,output:t,cue:n})=>{let r=[],i=e.currentTime+.004,a=n.id.charCodeAt(n.id.length-1)+n.id.charCodeAt(n.id.length-2)*7,o=Yd(a);return $(e,t,{type:`sine`,freq:92-o()*8,freqEnd:48,when:i,dur:.135,gain:.62,attack:.002},r),$(e,t,{type:`sine`,freq:142,freqEnd:74,when:i,dur:.075,gain:.22,attack:.001},r),$(e,t,{type:`triangle`,freq:214,freqEnd:128,when:i,dur:.1,gain:.09,attack:.002},r),ff(e,t,i,`white`,.032,.2,`bandpass`,2550,2.4,r,5+a%7),ff(e,t,i+.012,`white`,.05,.1,`bandpass`,1350,1.6,r,9+a%5),$(e,t,{type:`square`,freq:330-o()*30,freqEnd:210,when:i+.008,dur:.035,gain:.06,attack:.001},r),$(e,t,{type:`sine`,freq:3700+o()*400,when:i+.01,dur:.022,gain:.035,attack:.001},r),$(e,t,{type:`sine`,freq:310,when:i+.015,dur:.16,gain:.035,attack:.004},r),tf(r)}),mf(`impact-sub`,({audioContext:e,output:t,cue:n})=>{let r=[],i=e.currentTime+.004,a=n.id.includes(`soft`)?.55:1;return $(e,t,{type:`sine`,freq:58,freqEnd:28,when:i,dur:1.15,gain:.62*a,attack:.012},r),$(e,t,{type:`sine`,freq:116,freqEnd:52,when:i,dur:.45,gain:.2*a,attack:.008},r),ff(e,t,i,`brown`,.9,.26*a,`lowpass`,110,.5,r,11,60,.03),$(e,t,{type:`sine`,freq:4210,when:i+.01,dur:.75,gain:.022*a,attack:.02},r),tf(r)}),mf(`radio-panic`,({audioContext:e,output:t,cue:n})=>{let r=[],i=e.currentTime+.01,a=Math.min(4,n.end-n.start),o=nf(e,t,1e-4);o.gain.setValueAtTime(1e-4,i),o.gain.linearRampToValueAtTime(1,i+.15),o.gain.setValueAtTime(1,i+a-.5),o.gain.exponentialRampToValueAtTime(1e-4,i+a),af(e,o,{kind:`white`,seed:113,when:i,dur:a,gain:.09,attack:.12,hold:a-.3,filterType:`bandpass`,freq:2400,q:1.1,tremoloHz:9.5,tremoloDepth:.5},r),af(e,o,{kind:`pink`,seed:115,when:i,dur:a,gain:.06,attack:.12,hold:a-.3,filterType:`bandpass`,freq:880,q:.8,tremoloHz:6.3,tremoloDepth:.4},r);let s=Yd(77);for(let t=.2;t<a-.3;t+=.32+s()*.35)ff(e,o,i+t,`white`,.06,.1,`bandpass`,1700+s()*1500,1.5,r,3+_f(s)%9),$(e,o,{type:`square`,freq:520+s()*500,when:i+t,dur:.07,gain:.03,attack:.005},r);return $(e,o,{type:`sine`,freq:880,when:i+.6,dur:.19,gain:.035,attack:.01},r),$(e,o,{type:`sine`,freq:880,when:i+1.05,dur:.19,gain:.035,attack:.01},r),$(e,o,{type:`sine`,freq:880,when:i+1.5,dur:.19,gain:.03,attack:.01},r),tf(r)});function _f(e){return 5}mf(`orbit-theme`,({audioContext:e,output:t,cue:n,offset:r})=>{let i=[],a=e.currentTime+.02,o=n.end-n.start,s=Math.max(1,o-r),c=nf(e,t,1e-4);c.gain.setValueAtTime(1e-4,a),c.gain.linearRampToValueAtTime(1,a+2.2),c.gain.setValueAtTime(1,a+Math.max(1.4,s-2.5)),c.gain.exponentialRampToValueAtTime(1e-4,a+s);let l=sf(e,c,.42,.52,.36);$(e,c,{type:`sine`,freq:73.42,when:a,dur:s,gain:.11,attack:2.4,hold:s-4,vibHz:.08,vibDepth:.6},i),$(e,c,{type:`triangle`,freq:110,when:a,dur:s,gain:.055,attack:2.6,hold:s-4.2},i),$(e,c,{type:`sine`,freq:36.71,when:a,dur:s,gain:.16,attack:2.8,hold:s-4.2},i),of(e,c,a,s,[293.66,369.99,440],.055,840,i,3.2,3,1400),af(e,c,{kind:`pink`,seed:121,when:a,dur:s,gain:.05,attack:4,hold:s-6,filterType:`bandpass`,freq:1700,q:.5,tremoloHz:.09,tremoloDepth:.5},i),af(e,c,{kind:`white`,seed:123,when:a,dur:s,gain:.012,attack:4,hold:s-6,filterType:`highpass`,freq:5200,q:.5,tremoloHz:.13,tremoloDepth:.5},i);for(let[t,n,o]of[[2.8,587.33,.18],[7.4,440,.15],[11.6,739.99,.17],[16.2,659.25,.16],[21,587.33,.19],[25.4,493.88,.15],[29.8,440,.15],[34,739.99,.17],[38.4,587.33,.18],[42.6,659.25,.15],[46.8,880,.13],[50,587.33,.16]])t+1.5<r||cf(e,l,a+Math.max(0,t-r),n,o,4.4,i,`sine`);return $(e,l,{type:`sine`,freq:146.83,when:a+.5,dur:s-1,gain:.035,attack:4},i),tf(i)}),mf(`tension-pulse`,({audioContext:e,output:t,cue:n,offset:r})=>{let i=[],a=e.currentTime+.02,o=n.end-n.start,s=Math.max(.5,o-r),c=nf(e,t,1e-4);c.gain.setValueAtTime(1e-4,a),c.gain.linearRampToValueAtTime(1,a+1.6),c.gain.setValueAtTime(1,a+Math.max(.6,s-1.4)),c.gain.exponentialRampToValueAtTime(1e-4,a+s),$(e,c,{type:`sine`,freq:36.71,when:a,dur:s,gain:.17,attack:2,hold:s-3},i),$(e,c,{type:`triangle`,freq:73.42,when:a,dur:s,gain:.06,attack:2,hold:s-3},i),$(e,c,{type:`sine`,freq:77.78,when:a,dur:s,gain:.03,attack:2.5,hold:s-3.5},i);let l=nf(e,c,1e-4);l.gain.setValueAtTime(1e-4,a),l.gain.linearRampToValueAtTime(.034,a+Math.min(6,s*.5)),l.gain.setValueAtTime(.034,a+Math.max(.3,s-1.8)),l.gain.exponentialRampToValueAtTime(1e-4,a+s);let u=rf(e,l,`bandpass`,2600,6);for(let[t,n]of[[1244.51,.5],[1318.51,.35],[1864.66,.25]]){let r=e.createOscillator();r.type=`sawtooth`,r.frequency.value=t;let o=nf(e,u,n*.32);r.connect(o),r.start(a),r.stop(a+s+.05),i.push(()=>{try{r.stop()}catch{}})}let d=Math.max(0,Math.floor(r/1)-1);for(let t=d;t<44;t++){let n=.45+t*1;if(n>o-.3)break;if(n+.5<r)continue;let s=a+Math.max(0,n-r),l=Xd(n/o,0,1),u=Zd(.07,.16,l*l);$(e,c,{type:`sine`,freq:52,freqEnd:38,when:s,dur:.24,gain:u,attack:.012},i),$(e,c,{type:`sine`,freq:46,freqEnd:34,when:s+.23,dur:.2,gain:u*.62,attack:.012},i),ff(e,c,s,`brown`,.16,u*.35,`lowpass`,130,.6,i,31+t%4,void 0,.012)}for(let t=d*2;t<90;t++){let n=.95+t*.5;if(n>o-.2)break;if(n<r-.05)continue;let s=a+Math.max(0,n-r);$(e,c,{type:`sine`,freq:t%2==0?2200:1960,when:s,dur:.028,gain:.02,attack:.002},i)}return tf(i)}),mf(`impact-swell`,({audioContext:e,output:t,cue:n,offset:r})=>{let i=[],a=e.currentTime+.01,o=n.end-n.start,s=Math.max(.6,o-r),c=nf(e,t,1e-4);c.gain.setValueAtTime(1e-4,a),c.gain.linearRampToValueAtTime(1,a+Math.min(1.2,s*.2)),c.gain.setValueAtTime(1,a+Math.max(.4,s-2.4)),c.gain.exponentialRampToValueAtTime(1e-4,a+s),of(e,c,a,s,[73.42,87.31,110,146.83],.23,240,i,1.6,2.2,1500),$(e,c,{type:`sine`,freq:36.71,when:a,dur:s,gain:.42,attack:1.4,hold:s-2.6},i),$(e,c,{type:`sine`,freq:73.42,when:a,dur:s,gain:.2,attack:1.4,hold:s-2.6},i),of(e,c,a,s,[622.25,659.25,932.33],.045,1900,i,2.6,2.2,2900),af(e,c,{kind:`pink`,seed:131,when:a,dur:s,gain:.06,attack:2,hold:s-2.6,filterType:`bandpass`,freq:2100,q:.5,tremoloHz:.7,tremoloDepth:.35},i);for(let[t,n]of[[.05,.32],[2.6,.26],[5.2,.28],[6.8,.18]]){if(t+1.2<r)continue;let o=a+Math.max(0,t-r);$(e,c,{type:`sine`,freq:88,freqEnd:38,when:o,dur:.9,gain:n,attack:.008},i),ff(e,c,o,`brown`,.55,n*.7,`lowpass`,160,.6,i,17+Math.round(t*3),80,.008)}return tf(i)}),mf(`aftermath-theme`,({audioContext:e,output:t,cue:n,offset:r})=>{let i=[],a=e.currentTime+.02,o=n.end-n.start,s=nf(e,t,1e-4),c=Math.max(1,o-r);s.gain.setValueAtTime(1e-4,a),s.gain.linearRampToValueAtTime(1,a+1.8),s.gain.setValueAtTime(1,a+Math.max(1.8,c-4.4)),s.gain.exponentialRampToValueAtTime(1e-4,a+c);let l=sf(e,s,.36,.46,.31),u=4.8,d=[`D`,`G`,`Bm`,`A`,`D`,`G`,`Bm`,`D`],f=[[293.66,369.99,440,369.99],[493.88,440,392,493.88],[587.33,493.88,440,369.99],[329.63,440,554.37,440],[293.66,369.99,440,587.33],[493.88,587.33,440,0],[369.99,392,440,369.99],[293.66,369.99,440,0]];for(let t=0;t<8;t++){let n=t*u;if(n+u+1.2<r-.2)continue;let c=a+Math.max(0,n-r),p=Math.max(.8,Math.min(5.9,o-Math.max(r,n))),m=gf[d[t]];of(e,s,c,p+.4,m,.085,620,i,n>=r?1.1:.3,1.8),$(e,s,{type:`sine`,freq:m[0]/2,when:c,dur:p+.3,gain:.1,attack:.4,hold:Math.max(.1,p-.4)},i);let h=f[t];for(let o=0;o<h.length;o++){let s=h[o];if(!s)continue;let c=n+o*1.2+.02+(t>=4?.06:0);c<r-.05||cf(e,l,a+Math.max(0,c-r),s,.135+(t>=4?.015:0),3.4,i,`triangle`)}}let p=35.6;return p>r-.05&&(cf(e,l,a+Math.max(0,p-r),1174.66,.085,5.5,i,`sine`),cf(e,l,a+Math.max(0,p-r)+.42,880,.06,5,i,`sine`)),of(e,s,a,c,[146.83,220,293.66],.055,520,i,2.6,3,760),tf(i)}),mf(`thruster-burn`,({audioContext:e,output:t,cue:n,offset:r})=>{let i=[],a=e.currentTime+.01,o=Math.max(.3,n.end-n.start-r),s=nf(e,t,1e-4);return s.gain.setValueAtTime(1e-4,a),s.gain.linearRampToValueAtTime(1,a+Math.min(.25,o*.3)),s.gain.setValueAtTime(1,a+Math.max(.1,o-.8)),s.gain.exponentialRampToValueAtTime(1e-4,a+o),ff(e,s,a,`white`,o,.13,`bandpass`,1250,.65,i,137,900,.2),ff(e,s,a,`pink`,o,.16,`lowpass`,520,.6,i,139,void 0,.2),$(e,s,{type:`sawtooth`,freq:68,when:a,dur:o,gain:.05,attack:.25,hold:Math.max(.1,o-.9)},i),tf(i)}),mf(`shooting-star`,({audioContext:e,output:t,cue:n})=>{let r=[],i=e.currentTime+.01,a=n.id.charCodeAt(n.id.length-1)*3+(n.id.charCodeAt(n.id.length-2)||7)*5,o=Yd(a),s=df(e,t,.55,.5,2.6,2.7,61,.03),c=2300+o()*900;for(let t=0;t<3;t++)$(e,s,{type:`sine`,freq:c*(1+t*.23),freqEnd:c*(1.3+t*.3),when:i+t*.045,dur:.6+t*.18,gain:.085-t*.02,attack:.006},r);return ff(e,s,i,`white`,.55,.032,`highpass`,4800,.6,r,11+a%7,7200,.06),tf(r)});var vf=[],yf=0;function bf(e,t,n,r={}){yf+=1;let i={id:r.id??`sfx-${String(yf).padStart(3,`0`)}-${e}`,kind:`sound`,sound:e,group:r.group??`sfx`,gain:r.gain??.6,sustain:r.sustain??!1,start:t,end:n,...r.fireOnSeek?{fireOnSeek:!0}:{}};return vf.push(i),i}function xf(e,t,n,r=.5,i={}){return bf(e,t,t+n,{gain:r,...i})}bf(`title-drone`,0,13,{gain:.72,group:`music`,sustain:!0}),xf(`title-boom`,2.35,2.9,.62),xf(`title-chime`,2,1.3,.26),xf(`title-chime`,7.7,1.1,.22),xf(`title-chime`,10.6,1.15,.24),bf(`hutong-amb`,13,23.2,{gain:.62,group:`amb`,sustain:!0});for(let[e,t]of[[13.9,.26],[14.48,.28],[15.06,.25],[15.64,.3],[16.22,.26],[16.8,.28],[17.38,.25],[17.96,.29],[18.54,.25],[19.12,.28],[19.7,.22]])xf(`hutong-footstep`,e,.3,t);xf(`bike-bell`,16.35,.95,.27),xf(`door-creak`,19.28,1.65,.34),xf(`hutong-footstep`,21.72,.3,.3),xf(`hutong-footstep`,22.2,.3,.28),bf(`collector-amb`,23,75.25,{gain:.56,group:`amb`,sustain:!0}),bf(`collector-music`,23,75.2,{gain:.68,group:`music`,sustain:!0}),xf(`ceramic-clink`,31.72,.6,.28),xf(`ceramic-clink`,44.18,.6,.22),xf(`ceramic-clink`,52.56,.6,.2),xf(`meteor-clack`,58.1,.5,.26),xf(`meteor-clack`,62.86,.5,.22),xf(`phone-tap`,68,.25,.22),xf(`phone-tap`,69.05,.25,.22),xf(`pay-chime`,69.36,1.05,.24),bf(`strategy-amb`,75,103.2,{gain:.54,group:`amb`,sustain:!0}),xf(`strategy-beep`,79.4,.35,.18),xf(`strategy-beep`,85.85,.35,.16),xf(`strategy-beep`,90.95,.35,.16),xf(`strategy-beep`,98.4,.35,.15),bf(`workshop-amb`,103,131.2,{gain:.5,group:`amb`,sustain:!0}),xf(`button-beep`,104.32,.22,.24),bf(`lathe-hum`,104.72,124.4,{gain:.52,group:`amb`,sustain:!0}),bf(`lathe-cut`,114.05,123.95,{gain:.56,group:`sfx`,sustain:!0}),xf(`lathe-stop`,124.18,1.3,.38),xf(`tool-clink`,128.9,.55,.3),bf(`basement-amb`,131,166.2,{gain:.58,group:`amb`,sustain:!0});for(let e of[132.35,134.85,137.35,139.85])xf(`tip-pop`,e,.25,.38);for(let e of[133.05,135.55,138.05,140.55])xf(`glue-squelch`,e,.22,.25);for(let e of[133.65,136.15,138.65,141.15])xf(`insert-click`,e,.24,.42);xf(`mag-load`,146.1,.75,.42);for(let e of[149.5,149.78,150.06,150.34])bf(`basement-gunshot`,e,e+2.25,{gain:.9,group:`sfx`,id:`sfx-basement-gunshot-${Math.round(e*100)}`,fireOnSeek:!1});bf(`ear-ring`,150.4,154.6,{gain:.35,group:`sfx`,sustain:!1}),xf(`beef-slice`,160.28,.28,.26),xf(`beef-slice`,161.05,.28,.24),bf(`space-amb`,166,318,{gain:.34,group:`amb`,sustain:!0}),bf(`orbit-theme`,166,219,{gain:.62,group:`music`,sustain:!0}),bf(`suit-breath`,181,201,{gain:.56,group:`sfx`,sustain:!0,id:`sfx-breath-float`}),bf(`suit-breath`,201,219,{gain:.56,group:`sfx`,sustain:!0,id:`sfx-breath-sunset`}),bf(`radio-chirp`,197.45,197.85,{gain:.42,group:`sfx`}),bf(`radio-static`,197.78,202.3,{gain:.62,group:`amb`,sustain:!0,id:`sfx-radio-static-1`}),bf(`tension-pulse`,219,262,{gain:.72,group:`music`,sustain:!0}),bf(`suit-breath`,219,279,{gain:.6,group:`sfx`,sustain:!0,id:`sfx-breath-shoot`}),bf(`radio-chirp`,226.62,227.02,{gain:.42,group:`sfx`}),bf(`radio-static`,226.95,231.9,{gain:.6,group:`amb`,sustain:!0,id:`sfx-radio-static-2`}),xf(`glove-release`,233.42,.75,.42),xf(`pistol-draw`,235.52,.7,.46),xf(`scope-attach`,237.22,.72,.52),xf(`mag-insert`,238.42,.62,.52);var Sf=[{start:252,count:10,step:.128},{start:254.6,count:10,step:.128},{start:257.2,count:10,step:.128}],Cf=0;for(let e of Sf)for(let t=0;t<e.count;t++){Cf+=1;let n=e.start+t*e.step+1e-4;bf(`vacuum-shot`,n,n+.23,{gain:.6,group:`sfx`,id:`sfx-vac-shot-${String(Cf).padStart(2,`0`)}`})}bf(`impact-sub`,262,263.4,{gain:.72,group:`sfx`,id:`sfx-impact-target-1`}),bf(`impact-sub`,262.36,263.6,{gain:.42,group:`sfx`,id:`sfx-impact-bystander-soft-1`}),bf(`impact-sub`,264.6,266,{gain:.72,group:`sfx`,id:`sfx-impact-target-2`}),bf(`impact-sub`,265.1,266.3,{gain:.42,group:`sfx`,id:`sfx-impact-bystander-soft-2`}),bf(`impact-sub`,267.2,268.6,{gain:.75,group:`sfx`,id:`sfx-impact-target-3`}),bf(`radio-panic`,270.3,274.4,{gain:.62,group:`amb`}),bf(`impact-swell`,262,279.15,{gain:.78,group:`music`,sustain:!0}),bf(`aftermath-theme`,279,318,{gain:.74,group:`music`,sustain:!0}),bf(`suit-breath`,279,318,{gain:.52,group:`sfx`,sustain:!0,id:`sfx-breath-after`}),bf(`thruster-burn`,287.15,291,{gain:.56,group:`sfx`}),bf(`thruster-burn`,299.95,304.8,{gain:.5,group:`sfx`});for(let e of[295.2,295.9,297.1,298.4,299.6,300.8,301.9,303.1,304.4,305.8,307.2,308.4])xf(`shooting-star`,e,1,.24);bf(`title-boom`,306.55,309.4,{gain:.44,group:`music`});function wf(e){for(let[t,n]of pf)e.define(t,e=>n(e))}var Tf=new Set(pf.map(([e])=>e));for(let e of vf){if(!Tf.has(e.sound))throw Error(`Sound cue ${e.id} has no factory: ${e.sound}`);if(e.end>318||e.start<0||e.end<=e.start)throw Error(`Sound cue ${e.id} has an invalid range`);e.end>318&&(e.end=318)}var Ef=null;function Df(){if(Ef)return Ef;if(typeof document>`u`)return null;let e=e=>document.getElementById(e),t=e(`fade`),n=e(`scope`),r=e(`scope-mode-label`),i=e(`scope-left`),a=e(`scope-left-value`),o=e(`scope-right-value`),s=e(`chapter`),c=e(`chapter-act`),l=e(`chapter-title`),u=e(`chapter-sub`),d=e(`title-open`),f=e(`title-close`);return!t||!n||!r||!i||!a||!o||!s||!c||!l||!u||!d||!f?null:(Ef={fade:t,scope:n,scopeMode:r,scopeLeft:i,scopeLeftValue:a,scopeRight:null,scopeRightValue:o,chapter:s,chapterAct:c,chapterTitle:l,chapterSub:u,titleOpen:d,titleClose:f},Ef)}function Of(e,t,n,r,i){if(e<=t||e>=n)return 0;let a=G(U((e-t)/Math.max(.001,r))),o=G(U((n-e)/Math.max(.001,i)));return Math.min(a,o)}var kf=[{start:13,end:75,act:`第一幕`,title:`陨石收藏者`,sub:`北京 · 胡同深处`},{start:75,end:103,act:`第二幕`,title:`增援未来`,sub:`太空军研究所 · 深夜`},{start:103,end:131,act:`第三幕`,title:`三十六段`,sub:`模型制作车间 · 无人`},{start:131,end:166,act:`第四幕`,title:`地下室的枪声`,sub:`北京 · 某处地下室`},{start:166,end:279,act:`第五幕`,title:`黄河站日落`,sub:`同步轨道 · 距地面三万六千公里`},{start:279,end:305,act:`第六幕`,title:`星尘`,sub:`黑暗森林 · 危机纪元`}];function Af(e){let t=0;return e<1.8&&(t=Math.max(t,.42*(1-G(U(e/1.8))))),e>=12.15&&e<13&&(t=Math.max(t,G(U((e-12.15)/.85)))),e>=13&&e<14&&(t=Math.max(t,1-G(U((e-13)/1)))),e>=165.35&&e<166&&(t=Math.max(t,G(U((e-165.35)/.65)))),e>=166&&e<166.85&&(t=Math.max(t,1-G(U((e-166)/.85)))),e>=314&&(t=Math.max(t,G(U((e-314)/3.4)))),U(t)}function jf(e){if(e>=219&&e<=232.05){let t=Math.min(G(U((e-219)/.35)),1-G(U((e-231.8)/.25))),n=e>=226.6;return{opacity:t,mode:n?`aim`:`search`,targets:e>=221.4,label:n?`目标锁定`:`光学搜索`,left:`距离`,leftValue:`10.0 KM`,rightValue:n?`T−`+Math.max(0,252-e).toFixed(1)+`s`:`T+`+(e-219).toFixed(1)+`s`}}return e>=243&&e<=252.05?{opacity:Math.min(G(U((e-243)/.3)),1-G(U((e-251.8)/.25))),mode:`aim`,targets:!0,label:`目标锁定`,left:`弹道`,leftValue:`真空 · 无风偏`,rightValue:`T−`+Math.max(0,252-e).toFixed(1)+`s`}:e>=262&&e<=279.05?{opacity:Math.min(G(U((e-262)/.18)),1-G(U((e-278.5)/.5))),mode:`impact`,targets:!1,label:`着弹观察`,left:`飞行时间`,leftValue:`10.0 S`,rightValue:`T+`+Math.max(0,e-252).toFixed(1)+`s`}:{opacity:0,mode:`search`,targets:!1,label:``,left:``,leftValue:``,rightValue:``}}var Mf=``;function Nf(e){let t=Df();if(!t)return;t.fade.style.opacity=Af(e).toFixed(4);let n=!1;for(let r of kf)if(e>=r.start&&e<=r.end){let i=Of(e,r.start,r.end+.01,1.4,1.6);t.chapterAct.textContent!==r.act&&(t.chapterAct.textContent=r.act),t.chapterTitle.textContent!==r.title&&(t.chapterTitle.textContent=r.title),t.chapterSub.textContent!==r.sub&&(t.chapterSub.textContent=r.sub),t.chapter.style.opacity=i.toFixed(3),t.chapter.style.transform=`translateX(${(1-i)*-10}px)`,n=!0;break}if(n||(t.chapter.style.opacity=`0`),e>=2.15&&e<=11.95){let n=Of(e,2.15,11.95,1.75,1.9);t.titleOpen.style.opacity=n.toFixed(3);let r=W(1.035,1,Dl(U((e-2.15)/9.8)));t.titleOpen.style.transform=`translate(-50%, -50%) scale(${r.toFixed(4)})`}else t.titleOpen.style.opacity=`0`;if(e>=306.4&&e<=315.4){let n=Of(e,306.4,315.4,2.6,1.4);t.titleClose.style.opacity=n.toFixed(3);let r=W(1.02,1,Dl(U((e-306.4)/7.5)));t.titleClose.style.transform=`translate(-50%, -50%) scale(${r.toFixed(4)})`}else t.titleClose.style.opacity=`0`;let r=jf(e);t.scope.style.opacity=r.opacity.toFixed(3),t.scope.classList.toggle(`visible`,r.opacity>.01),t.scope.classList.toggle(`targets`,r.targets),t.scope.dataset.mode=r.mode,r.opacity>.01&&(Mf!==r.mode&&(Mf=r.mode,t.scope.dataset.mode=r.mode),t.scopeMode.textContent!==r.label&&(t.scopeMode.textContent=r.label),t.scopeLeft.textContent!==r.left&&(t.scopeLeft.textContent=r.left),t.scopeLeftValue.textContent!==r.leftValue&&(t.scopeLeftValue.textContent=r.leftValue),t.scopeRightValue.textContent!==r.rightValue&&(t.scopeRightValue.textContent=r.rightValue))}var Pf=document.getElementById(`stage`),Ff=document.getElementById(`app`);if(!Pf||!Ff)throw Error(`Missing #stage or #app container`);var If=new Jr;If.background=new qn(132107);var Lf=new zr(40,16/9,.05,720);Lf.position.set(0,.15,10.8),Lf.lookAt(0,0,0);var Rf=new Bc({antialias:!0,alpha:!1,powerPreference:`high-performance`,stencil:!1});Rf.outputColorSpace=Ne,Rf.toneMapping=4,Rf.toneMappingExposure=1.08,Rf.shadowMap.enabled=!0,Rf.shadowMap.type=2,Rf.setClearColor(132107,1);var zf={scene:If,camera:Lf,renderer:Rf};Yc(Jd,318);var Bf=qd(zf);{let e=[...Bf].sort((e,t)=>e.start-t.start),t=0;for(let n of e)n.start<t-1e-6&&console.warn(`Shot overlap: ${n.id} starts at ${n.start}, previous ends at ${t}`),n.start>t+1e-6&&console.warn(`Timeline gap before shot ${n.id}: ${t} → ${n.start}`),t=Math.max(t,n.end);t<318-1e-6&&console.warn(`Timeline ends before DURATION: ${t}`)}var Vf=new Xc({duration:318,context:zf,shots:Bf,cues:[...Jd,...vf],loop:!1}),Hf=new Zc({player:Vf,renderer:Rf,scene:If,camera:()=>Lf,container:Pf,maxPixelRatio:2}),Uf=new Uc(Vf);wf(Uf),Uf.setMasterGain(.84),el({player:Vf,audio:Uf,container:Ff}),Vf.addTypedEventListener(`frame`,({detail:e})=>{Nf(e.time)}),Nf(Vf.currentTime),window.addEventListener(`keydown`,e=>{let t=e.target;t&&(t.tagName===`INPUT`||t.tagName===`TEXTAREA`||t.tagName===`BUTTON`||t.isContentEditable)||(e.code===`Space`?(e.preventDefault(),Vf.isPlaying?Vf.pause():Uf.unlock().then(()=>Vf.play())):e.code===`ArrowRight`?Vf.seek(Math.min(318,Vf.currentTime+5)):e.code===`ArrowLeft`?Vf.seek(Math.max(0,Vf.currentTime-5)):e.code===`Home`?Vf.seek(0):e.code===`End`&&Vf.seek(318))}),window.__film={player:Vf,audio:Uf,stage:Hf,context:zf,shots:Bf,voiceCues:Jd,soundCues:vf};