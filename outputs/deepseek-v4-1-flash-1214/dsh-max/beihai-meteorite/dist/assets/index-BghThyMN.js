(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,ee=1029,O=1030,te=1031,ne=1033,re=33776,k=33777,ie=33778,ae=33779,oe=35840,se=35841,ce=35842,le=35843,ue=36196,de=37492,fe=37496,pe=37808,me=37809,he=37810,ge=37811,_e=37812,ve=37813,ye=37814,be=37815,A=37816,xe=37817,Se=37818,Ce=37819,j=37820,we=37821,M=36492,Te=36494,Ee=36495,De=36283,Oe=36284,ke=36285,Ae=36286,je=2300,Me=2301,Ne=2302,Pe=2400,Fe=2401,Ie=2402,Le=3200,Re=3201,ze=`srgb`,Be=`srgb-linear`,Ve=`linear`,He=`srgb`,Ue=7680,We=35044,Ge=35048,Ke=2e3,qe=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Je=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Ye=Math.PI/180,Xe=180/Math.PI;function Ze(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Je[e&255]+Je[e>>8&255]+Je[e>>16&255]+Je[e>>24&255]+`-`+Je[t&255]+Je[t>>8&255]+`-`+Je[t>>16&15|64]+Je[t>>24&255]+`-`+Je[n&63|128]+Je[n>>8&255]+`-`+Je[n>>16&255]+Je[n>>24&255]+Je[r&255]+Je[r>>8&255]+Je[r>>16&255]+Je[r>>24&255]).toLowerCase()}function Qe(e,t,n){return Math.max(t,Math.min(n,e))}function $e(e,t){return(e%t+t)%t}function et(e,t,n){return(1-n)*e+n*t}function tt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function nt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var rt=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},it=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(o===0){e[t+0]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=m;return}if(u!==m||s!==d||c!==f||l!==p){let e=1-o,t=s*d+c*f+l*p+u*m,n=t>=0?1:-1,r=1-t*t;if(r>2**-52){let i=Math.sqrt(r),a=Math.atan2(i,t*n);e=Math.sin(e*a)/i,o=Math.sin(o*a)/i}let i=o*n;if(s=s*e+d*i,c=c*e+f*i,l=l*e+p*i,u=u*e+m*i,e===1-o){let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:console.warn(`THREE.Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,i=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+i*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=i,this;let s=1-o*o;if(s<=2**-52){let e=1-t;return this._w=e*a+t*this._w,this._x=e*n+t*this._x,this._y=e*r+t*this._y,this._z=e*i+t*this._z,this.normalize(),this}let c=Math.sqrt(s),l=Math.atan2(c,o),u=Math.sin((1-t)*l)/c,d=Math.sin(t*l)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=i*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class e{constructor(t=0,n=0,r=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=r}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ot.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ot.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return at.copy(this).projectOnVector(e),this.sub(at)}reflect(e){return this.sub(at.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},at=new N,ot=new it,P=class e{constructor(t,n,r,i,a,o,s,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(st.makeScale(e,t)),this}rotate(e){return this.premultiply(st.makeRotation(-e)),this}translate(e,t){return this.premultiply(st.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},st=new P;function ct(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function lt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function ut(){let e=lt(`canvas`);return e.style.display=`block`,e}var dt={};function ft(e){e in dt||(dt[e]=!0,console.warn(e))}function pt(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var mt=new P().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ht=new P().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gt(){let e={enabled:!0,workingColorSpace:Be,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n?e:(this.spaces[t].transfer===`srgb`&&(e.r=vt(e.r),e.g=vt(e.g),e.b=vt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=yt(e.r),e.g=yt(e.g),e.b=yt(e.b)),e)},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ve:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return ft(`THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return ft(`THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Be]:{primaries:t,whitePoint:r,transfer:Ve,toXYZ:mt,fromXYZ:ht,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:r,transfer:He,toXYZ:mt,fromXYZ:ht,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),e}var _t=gt();function vt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function yt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var bt,xt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{bt===void 0&&(bt=lt(`canvas`)),bt.width=e.width,bt.height=e.height;let t=bt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=bt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=lt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=vt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(vt(t[e]/255)*255):t[e]=vt(t[e]);return{data:t,width:e.width,height:e.height}}return console.warn(`THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},St=0,Ct=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:St++}),this.uuid=Ze(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(wt(r[t].image)):e.push(wt(r[t]))}else e=wt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function wt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?xt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn(`THREE.Texture: Unable to serialize Texture.`),{})}var Tt=0,Et=new N,Dt=class r extends qe{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tt++}),this.uuid=Ze(),this.name=``,this.source=new Ct(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new P,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Et).x}get height(){return this.source.getSize(Et).y}get depth(){return this.source.getSize(Et).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Dt.DEFAULT_IMAGE=null,Dt.DEFAULT_MAPPING=300,Dt.DEFAULT_ANISOTROPY=1;var Ot=class e{constructor(t=0,n=0,r=0,i=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kt=class extends qe{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t);let r=new Dt({width:e,height:t,depth:n.depth});this.textures=[];let i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Ct(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:`dispose`})}},At=class extends kt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},jt=class extends Dt{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Mt=class extends Dt{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Nt=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ft.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ft.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ft.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Ft):Ft.fromBufferAttribute(r,t),Ft.applyMatrix4(e.matrixWorld),this.expandByPoint(Ft);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),It.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),It.copy(e.boundingBox)),It.applyMatrix4(e.matrixWorld),this.union(It)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ft),Ft.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ut),Wt.subVectors(this.max,Ut),Lt.subVectors(e.a,Ut),Rt.subVectors(e.b,Ut),zt.subVectors(e.c,Ut),Bt.subVectors(Rt,Lt),Vt.subVectors(zt,Rt),Ht.subVectors(Lt,zt);let t=[0,-Bt.z,Bt.y,0,-Vt.z,Vt.y,0,-Ht.z,Ht.y,Bt.z,0,-Bt.x,Vt.z,0,-Vt.x,Ht.z,0,-Ht.x,-Bt.y,Bt.x,0,-Vt.y,Vt.x,0,-Ht.y,Ht.x,0];return!qt(t,Lt,Rt,zt,Wt)||(t=[1,0,0,0,1,0,0,0,1],!qt(t,Lt,Rt,zt,Wt))?!1:(Gt.crossVectors(Bt,Vt),t=[Gt.x,Gt.y,Gt.z],qt(t,Lt,Rt,zt,Wt))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ft).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ft).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pt),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Pt=[new N,new N,new N,new N,new N,new N,new N,new N],Ft=new N,It=new Nt,Lt=new N,Rt=new N,zt=new N,Bt=new N,Vt=new N,Ht=new N,Ut=new N,Wt=new N,Gt=new N,Kt=new N;function qt(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Kt.fromArray(e,a);let o=i.x*Math.abs(Kt.x)+i.y*Math.abs(Kt.y)+i.z*Math.abs(Kt.z),s=t.dot(Kt),c=n.dot(Kt),l=r.dot(Kt);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Jt=new Nt,Yt=new N,Xt=new N,Zt=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Jt.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yt.subVectors(e,this.center);let t=Yt.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Yt,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xt.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yt.copy(e.center).add(Xt)),this.expandByPoint(Yt.copy(e.center).sub(Xt))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Qt=new N,$t=new N,en=new N,tn=new N,nn=new N,rn=new N,an=new N,on=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qt)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qt.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qt.copy(this.origin).addScaledVector(this.direction,t),Qt.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){$t.copy(e).add(t).multiplyScalar(.5),en.copy(t).sub(e).normalize(),tn.copy(this.origin).sub($t);let i=e.distanceTo(t)*.5,a=-this.direction.dot(en),o=tn.dot(this.direction),s=-tn.dot(en),c=tn.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0)if(u=a*s-o,d=a*o-s,p=i*l,u>=0)if(d>=-p)if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c);else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy($t).addScaledVector(en,d),f}intersectSphere(e,t){Qt.subVectors(e.center,this.origin);let n=Qt.dot(this.direction),r=Qt.dot(Qt)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Qt)!==null}intersectTriangle(e,t,n,r,i){nn.subVectors(t,e),rn.subVectors(n,e),an.crossVectors(nn,rn);let a=this.direction.dot(an),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;tn.subVectors(this.origin,e);let s=o*this.direction.dot(rn.crossVectors(tn,rn));if(s<0)return null;let c=o*this.direction.dot(nn.cross(tn));if(c<0||s+c>a)return null;let l=-o*tn.dot(an);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},sn=class e{constructor(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/cn.setFromMatrixColumn(e,0).length(),i=1/cn.setFromMatrixColumn(e,1).length(),a=1/cn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(un,e,dn)}lookAt(e,t,n){let r=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),fn.crossVectors(n,mn),fn.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),fn.crossVectors(n,mn)),fn.normalize(),pn.crossVectors(mn,fn),r[0]=fn.x,r[4]=pn.x,r[8]=mn.x,r[1]=fn.y,r[5]=pn.y,r[9]=mn.y,r[2]=fn.z,r[6]=pn.z,r[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],O=r[2],te=r[6],ne=r[10],re=r[14],k=r[3],ie=r[7],ae=r[11],oe=r[15];return i[0]=a*x+o*T+s*O+c*k,i[4]=a*S+o*E+s*te+c*ie,i[8]=a*C+o*D+s*ne+c*ae,i[12]=a*w+o*ee+s*re+c*oe,i[1]=l*x+u*T+d*O+f*k,i[5]=l*S+u*E+d*te+f*ie,i[9]=l*C+u*D+d*ne+f*ae,i[13]=l*w+u*ee+d*re+f*oe,i[2]=p*x+m*T+h*O+g*k,i[6]=p*S+m*E+h*te+g*ie,i[10]=p*C+m*D+h*ne+g*ae,i[14]=p*w+m*ee+h*re+g*oe,i[3]=_*x+v*T+y*O+b*k,i[7]=_*S+v*E+y*te+b*ie,i[11]=_*C+v*D+y*ne+b*ae,i[15]=_*w+v*ee+y*re+b*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15];return p*(+i*s*u-r*c*u-i*o*d+n*c*d+r*o*f-n*s*f)+m*(+t*s*f-t*c*d+i*a*d-r*a*f+r*c*l-i*s*l)+h*(+t*c*u-t*o*f-i*a*u+n*a*f+i*o*l-n*c*l)+g*(-r*o*l-t*s*u+t*o*d+r*a*u-n*a*d+n*s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=u*h*c-m*d*c+m*s*f-o*h*f-u*s*g+o*d*g,v=p*d*c-l*h*c-p*s*f+a*h*f+l*s*g-a*d*g,y=l*m*c-p*u*c+p*o*f-a*m*f-l*o*g+a*u*g,b=p*u*s-l*m*s-p*o*d+a*m*d+l*o*h-a*u*h,x=t*_+n*v+r*y+i*b;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=_*S,e[1]=(m*d*i-u*h*i-m*r*f+n*h*f+u*r*g-n*d*g)*S,e[2]=(o*h*i-m*s*i+m*r*c-n*h*c-o*r*g+n*s*g)*S,e[3]=(u*s*i-o*d*i-u*r*c+n*d*c+o*r*f-n*s*f)*S,e[4]=v*S,e[5]=(l*h*i-p*d*i+p*r*f-t*h*f-l*r*g+t*d*g)*S,e[6]=(p*s*i-a*h*i-p*r*c+t*h*c+a*r*g-t*s*g)*S,e[7]=(a*d*i-l*s*i+l*r*c-t*d*c-a*r*f+t*s*f)*S,e[8]=y*S,e[9]=(p*u*i-l*m*i-p*n*f+t*m*f+l*n*g-t*u*g)*S,e[10]=(a*m*i-p*o*i+p*n*c-t*m*c-a*n*g+t*o*g)*S,e[11]=(l*o*i-a*u*i-l*n*c+t*u*c+a*n*f-t*o*f)*S,e[12]=b*S,e[13]=(l*m*r-p*u*r+p*n*d-t*m*d-l*n*h+t*u*h)*S,e[14]=(p*o*r-a*m*r-p*n*s+t*m*s+a*n*h-t*o*h)*S,e[15]=(a*u*r-l*o*r+l*n*s-t*u*s-a*n*d+t*o*d)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,i=cn.set(r[0],r[1],r[2]).length(),a=cn.set(r[4],r[5],r[6]).length(),o=cn.set(r[8],r[9],r[10]).length();this.determinant()<0&&(i=-i),e.x=r[12],e.y=r[13],e.z=r[14],ln.copy(this);let s=1/i,c=1/a,l=1/o;return ln.elements[0]*=s,ln.elements[1]*=s,ln.elements[2]*=s,ln.elements[4]*=c,ln.elements[5]*=c,ln.elements[6]*=c,ln.elements[8]*=l,ln.elements[9]*=l,ln.elements[10]*=l,t.setFromRotationMatrix(ln),n.x=i,n.y=a,n.z=o,this}makePerspective(e,t,n,r,i,a,o=Ke,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ke,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},cn=new N,ln=new sn,un=new N(0,0,0),dn=new N(1,1,1),fn=new N,pn=new N,mn=new N,hn=new sn,gn=new it,_n=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-Qe(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(Qe(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn(`THREE.Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gn.setFromEuler(this),this.setFromQuaternion(gn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER=`XYZ`;var vn=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&(1<<e|0))}},yn=0,bn=new N,xn=new it,Sn=new sn,Cn=new N,wn=new N,Tn=new N,En=new it,Dn=new N(1,0,0),On=new N(0,1,0),kn=new N(0,0,1),An={type:`added`},jn={type:`removed`},Mn={type:`childadded`,child:null},Nn={type:`childremoved`,child:null},Pn=class e extends qe{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yn++}),this.uuid=Ze(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new N,n=new _n,r=new it,i=new N(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new sn},normalMatrix:{value:new P}}),this.matrix=new sn,this.matrixWorld=new sn,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xn.setFromAxisAngle(e,t),this.quaternion.multiply(xn),this}rotateOnWorldAxis(e,t){return xn.setFromAxisAngle(e,t),this.quaternion.premultiply(xn),this}rotateX(e){return this.rotateOnAxis(Dn,e)}rotateY(e){return this.rotateOnAxis(On,e)}rotateZ(e){return this.rotateOnAxis(kn,e)}translateOnAxis(e,t){return bn.copy(e).applyQuaternion(this.quaternion),this.position.add(bn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Dn,e)}translateY(e){return this.translateOnAxis(On,e)}translateZ(e){return this.translateOnAxis(kn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Sn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Cn.copy(e):Cn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),wn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sn.lookAt(wn,Cn,this.up):Sn.lookAt(Cn,wn,this.up),this.quaternion.setFromRotationMatrix(Sn),r&&(Sn.extractRotation(r.matrixWorld),xn.setFromRotationMatrix(Sn),this.quaternion.premultiply(xn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(console.error(`THREE.Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(An),Mn.child=e,this.dispatchEvent(Mn),Mn.child=null):console.error(`THREE.Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jn),Nn.child=e,this.dispatchEvent(Nn),Nn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Sn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Sn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Sn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(An),Mn.child=e,this.dispatchEvent(Mn),Mn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wn,e,Tn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wn,En,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++)e[t].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material);if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};Pn.DEFAULT_UP=new N(0,1,0),Pn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fn=new N,In=new N,Ln=new N,Rn=new N,zn=new N,Bn=new N,Vn=new N,Hn=new N,Un=new N,Wn=new N,Gn=new Ot,Kn=new Ot,qn=new Ot,Jn=class e{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Fn.subVectors(e,t),r.cross(Fn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Fn.subVectors(r,t),In.subVectors(n,t),Ln.subVectors(e,t);let a=Fn.dot(Fn),o=Fn.dot(In),s=Fn.dot(Ln),c=In.dot(In),l=In.dot(Ln),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Rn)!==null&&Rn.x>=0&&Rn.y>=0&&Rn.x+Rn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Rn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Rn.x),s.addScaledVector(a,Rn.y),s.addScaledVector(o,Rn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Gn.setScalar(0),Kn.setScalar(0),qn.setScalar(0),Gn.fromBufferAttribute(e,t),Kn.fromBufferAttribute(e,n),qn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Gn,i.x),a.addScaledVector(Kn,i.y),a.addScaledVector(qn,i.z),a}static isFrontFacing(e,t,n,r){return Fn.subVectors(n,t),In.subVectors(e,t),Fn.cross(In).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),In.subVectors(this.a,this.b),Fn.cross(In).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;zn.subVectors(r,n),Bn.subVectors(i,n),Hn.subVectors(e,n);let s=zn.dot(Hn),c=Bn.dot(Hn);if(s<=0&&c<=0)return t.copy(n);Un.subVectors(e,r);let l=zn.dot(Un),u=Bn.dot(Un);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(zn,a);Wn.subVectors(e,i);let f=zn.dot(Wn),p=Bn.dot(Wn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Bn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Vn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Vn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(zn,a).addScaledVector(Bn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Yn={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},Zn={h:0,s:0,l:0};function Qn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var F=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ze){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=_t.workingColorSpace){return this.r=e,this.g=t,this.b=n,_t.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=_t.workingColorSpace){if(e=$e(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Qn(i,r,e+1/3),this.g=Qn(i,r,e),this.b=Qn(i,r,e-1/3)}return _t.colorSpaceToWorking(this,r),this}setStyle(e,t=ze){function n(t){t!==void 0&&parseFloat(t)<1&&console.warn(`THREE.Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:console.warn(`THREE.Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);console.warn(`THREE.Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ze){let n=Yn[e.toLowerCase()];return n===void 0?console.warn(`THREE.Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vt(e.r),this.g=vt(e.g),this.b=vt(e.b),this}copyLinearToSRGB(e){return this.r=yt(e.r),this.g=yt(e.g),this.b=yt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ze){return _t.workingToColorSpace($n.copy(this),e),Math.round(Qe($n.r*255,0,255))*65536+Math.round(Qe($n.g*255,0,255))*256+Math.round(Qe($n.b*255,0,255))}getHexString(e=ze){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.workingToColorSpace($n.copy(this),t);let n=$n.r,r=$n.g,i=$n.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=_t.workingColorSpace){return _t.workingToColorSpace($n.copy(this),t),e.r=$n.r,e.g=$n.g,e.b=$n.b,e}getStyle(e=ze){_t.workingToColorSpace($n.copy(this),e);let t=$n.r,n=$n.g,r=$n.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Xn),this.setHSL(Xn.h+e,Xn.s+t,Xn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Xn),e.getHSL(Zn);let n=et(Xn.h,Zn.h,t),r=et(Xn.s,Zn.s,t),i=et(Xn.l,Zn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$n=new F;F.NAMES=Yn;var er=0,tr=class extends qe{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:er++}),this.uuid=Ze(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new F(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ue,this.stencilZFail=Ue,this.stencilZPass=Ue,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},nr=class extends tr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new F(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rr=new N,ir=new rt,ar=0,or=class{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ar++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=We,this.updateRanges=[],this.gpuType=h,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ir.fromBufferAttribute(this,t),ir.applyMatrix3(e),this.setXY(t,ir.x,ir.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)rr.fromBufferAttribute(this,t),rr.applyMatrix3(e),this.setXYZ(t,rr.x,rr.y,rr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)rr.fromBufferAttribute(this,t),rr.applyMatrix4(e),this.setXYZ(t,rr.x,rr.y,rr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rr.fromBufferAttribute(this,t),rr.applyNormalMatrix(e),this.setXYZ(t,rr.x,rr.y,rr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rr.fromBufferAttribute(this,t),rr.transformDirection(e),this.setXYZ(t,rr.x,rr.y,rr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=tt(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=nt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=tt(t,this.array)),t}setX(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=tt(t,this.array)),t}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=tt(t,this.array)),t}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=tt(t,this.array)),t}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),r=nt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),r=nt(r,this.array),i=nt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}},sr=class extends or{constructor(e,t,n){super(new Uint16Array(e),t,n)}},cr=class extends or{constructor(e,t,n){super(new Uint32Array(e),t,n)}},lr=class extends or{constructor(e,t,n){super(new Float32Array(e),t,n)}},ur=0,dr=new sn,fr=new Pn,pr=new N,mr=new Nt,hr=new Nt,gr=new N,_r=class e extends qe{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ur++}),this.uuid=Ze(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(ct(e)?cr:sr)(e,1):e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new P().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return dr.makeRotationFromQuaternion(e),this.applyMatrix4(dr),this}rotateX(e){return dr.makeRotationX(e),this.applyMatrix4(dr),this}rotateY(e){return dr.makeRotationY(e),this.applyMatrix4(dr),this}rotateZ(e){return dr.makeRotationZ(e),this.applyMatrix4(dr),this}translate(e,t,n){return dr.makeTranslation(e,t,n),this.applyMatrix4(dr),this}scale(e,t,n){return dr.makeScale(e,t,n),this.applyMatrix4(dr),this}lookAt(e){return fr.lookAt(e),fr.updateMatrix(),this.applyMatrix4(fr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new lr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&console.warn(`THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error(`THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];mr.setFromBufferAttribute(n),this.morphTargetsRelative?(gr.addVectors(this.boundingBox.min,mr.min),this.boundingBox.expandByPoint(gr),gr.addVectors(this.boundingBox.max,mr.max),this.boundingBox.expandByPoint(gr)):(this.boundingBox.expandByPoint(mr.min),this.boundingBox.expandByPoint(mr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error(`THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error(`THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(mr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];hr.setFromBufferAttribute(n),this.morphTargetsRelative?(gr.addVectors(mr.min,hr.min),mr.expandByPoint(gr),gr.addVectors(mr.max,hr.max),mr.expandByPoint(gr)):(mr.expandByPoint(hr.min),mr.expandByPoint(hr.max))}mr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)gr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(gr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)gr.fromBufferAttribute(a,t),o&&(pr.fromBufferAttribute(e,t),gr.add(pr)),r=Math.max(r,n.distanceToSquared(gr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error(`THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new or(new Float32Array(4*n.count),4));let a=this.getAttribute(`tangent`),o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new N,s[e]=new N;let c=new N,l=new N,u=new N,d=new rt,f=new rt,p=new rt,m=new N,h=new N;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new N,y=new N,b=new N,x=new N;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new or(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new N,i=new N,a=new N,o=new N,s=new N,c=new N,l=new N,u=new N;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)gr.fromBufferAttribute(e,t),gr.normalize(),e.setXYZ(t,gr.x,gr.y,gr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new or(a,r,i)}if(this.index===null)return console.warn(`THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},vr=new sn,yr=new on,br=new Zt,xr=new N,Sr=new N,Cr=new N,wr=new N,Tr=new N,Er=new N,Dr=new N,Or=new N,I=class extends Pn{constructor(e=new _r,t=new nr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Er.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Tr.fromBufferAttribute(s,e),a?Er.addScaledVector(Tr,r):Er.addScaledVector(Tr.sub(t),r))}t.add(Er)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),br.copy(n.boundingSphere),br.applyMatrix4(i),yr.copy(e.ray).recast(e.near),!(br.containsPoint(yr.origin)===!1&&(yr.intersectSphere(br,xr)===null||yr.origin.distanceToSquared(xr)>(e.far-e.near)**2))&&(vr.copy(i).invert(),yr.copy(e.ray).applyMatrix4(vr),(n.boundingBox===null||yr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,yr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null)if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Ar(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Ar(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}else if(s!==void 0)if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Ar(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Ar(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}};function kr(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Or.copy(s),Or.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Or);return l<n.near||l>n.far?null:{distance:l,point:Or.clone(),object:e}}function Ar(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Sr),e.getVertexPosition(c,Cr),e.getVertexPosition(l,wr);let u=kr(e,t,n,r,Sr,Cr,wr,Dr);if(u){let e=new N;Jn.getBarycoord(Dr,Sr,Cr,wr,e),i&&(u.uv=Jn.getInterpolatedAttribute(i,s,c,l,e,new rt)),a&&(u.uv1=Jn.getInterpolatedAttribute(a,s,c,l,e,new rt)),o&&(u.normal=Jn.getInterpolatedAttribute(o,s,c,l,e,new N),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new N,materialIndex:0};Jn.getNormal(Sr,Cr,wr,t.normal),u.face=t,u.barycoord=e}return u}var jr=class e extends _r{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new lr(c,3)),this.setAttribute(`normal`,new lr(l,3)),this.setAttribute(`uv`,new lr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new N;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Mr(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone():Array.isArray(i)?t[n][r]=i.slice():t[n][r]=i}}return t}function Nr(e){let t={};for(let n=0;n<e.length;n++){let r=Mr(e[n]);for(let e in r)t[e]=r[e]}return t}function Pr(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Fr(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_t.workingColorSpace}var Ir={clone:Mr,merge:Nr},Lr=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rr=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zr=class extends tr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lr,this.fragmentShader=Rr,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Mr(e.uniforms),this.uniformsGroups=Pr(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Br=class extends Pn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new sn,this.projectionMatrix=new sn,this.projectionMatrixInverse=new sn,this.coordinateSystem=Ke,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Vr=new N,Hr=new rt,Ur=new rt,Wr=class extends Br{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Xe*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ye*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xe*2*Math.atan(Math.tan(Ye*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Vr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vr.x,Vr.y).multiplyScalar(-e/Vr.z),Vr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vr.x,Vr.y).multiplyScalar(-e/Vr.z)}getViewSize(e,t){return this.getViewBounds(e,Hr,Ur),t.subVectors(Ur,Hr)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ye*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Gr=-90,Kr=1,qr=class extends Pn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Wr(Gr,Kr,e,t);r.layers=this.layers,this.add(r);let i=new Wr(Gr,Kr,e,t);i.layers=this.layers,this.add(i);let a=new Wr(Gr,Kr,e,t);a.layers=this.layers,this.add(a);let o=new Wr(Gr,Kr,e,t);o.layers=this.layers,this.add(o);let s=new Wr(Gr,Kr,e,t);s.layers=this.layers,this.add(s);let c=new Wr(Gr,Kr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,i),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,s),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Jr=class extends Dt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Yr=class extends At{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Jr(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new jr(5,5,5),i=new zr({name:`CubemapFromEquirect`,uniforms:Mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new I(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new qr(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},L=class extends Pn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Xr={type:`move`},Zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new L,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new L,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new L,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xr)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new L;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Qr=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new F(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},$r=class extends Pn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ei=class extends Dt{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ti=class extends or{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ni=new sn,ri=new sn,ii=[],ai=new Nt,oi=new sn,si=new I,ci=new Zt,li=class extends I{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ti(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,oi)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Nt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ni),ai.copy(e.boundingBox).applyMatrix4(ni),this.boundingBox.union(ai)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ni),ci.copy(e.boundingSphere).applyMatrix4(ni),this.boundingSphere.union(ci)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(si.geometry=this.geometry,si.material=this.material,si.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ci.copy(this.boundingSphere),ci.applyMatrix4(n),e.ray.intersectsSphere(ci)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ni),ri.multiplyMatrices(n,ni),si.matrixWorld=ri,si.raycast(e,ii);for(let e=0,n=ii.length;e<n;e++){let n=ii[e];n.instanceId=i,n.object=this,t.push(n)}ii.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ti(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ei(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;i[s]=o,i.set(n,s+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:`dispose`}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ui=new N,di=new N,fi=new P,pi=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ui.subVectors(n,t).cross(di.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ui),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let i=-(e.start.dot(this.normal)+this.constant)/r;return i<0||i>1?null:t.copy(e.start).addScaledVector(n,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||fi.getNormalMatrix(e),r=this.coplanarPoint(ui).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},mi=new Zt,hi=new rt(.5,.5),gi=new N,_i=class{constructor(e=new pi,t=new pi,n=new pi,r=new pi,i=new pi,a=new pi){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ke,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mi)}intersectsSprite(e){return mi.center.set(0,0,0),mi.radius=.7071067811865476+hi.distanceTo(e.center),mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(mi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(gi.x=r.normal.x>0?e.max.x:e.min.x,gi.y=r.normal.y>0?e.max.y:e.min.y,gi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(gi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vi=class extends tr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new F(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},yi=new sn,bi=new on,xi=new Zt,Si=new N,Ci=class extends Pn{constructor(e=new _r,t=new vi){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xi.copy(n.boundingSphere),xi.applyMatrix4(r),xi.radius+=i,e.ray.intersectsSphere(xi)===!1)return;yi.copy(r).invert(),bi.copy(e.ray).applyMatrix4(yi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Si.fromBufferAttribute(l,n),wi(Si,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Si.fromBufferAttribute(l,a),wi(Si,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function wi(e,t,n,r,i,a,o){let s=bi.distanceSqToPoint(e);if(s<n){let n=new N;bi.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ti=class extends Dt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ei=class extends Dt{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ct(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Di=class extends Dt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Oi=class e extends _r{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new lr(p,3)),this.setAttribute(`normal`,new lr(m,3)),this.setAttribute(`uv`,new lr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ki=class extends tr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new F(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new F(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ai=class extends tr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Le,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ji=class extends tr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Mi(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Ni(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var Pi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},Fi=class extends Pi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pe,endingEnd:Pe}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fe:i=e,o=2*t-n;break;case Ie:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Fe:a=e,s=2*n-t;break;case Ie:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Ii=class extends Pi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Li=class extends Pi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ri=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Mi(t,this.TimeBufferType),this.values=Mi(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Mi(e.times,Array),values:Mi(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Li(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ii(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fi(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case je:t=this.InterpolantFactoryMethodDiscrete;break;case Me:t=this.InterpolantFactoryMethodLinear;break;case Ne:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t);return console.warn(`THREE.KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return je;case this.InterpolantFactoryMethodLinear:return Me;case this.InterpolantFactoryMethodSmooth:return Ne}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error(`THREE.KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(console.error(`THREE.KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){console.error(`THREE.KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){console.error(`THREE.KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ni(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){console.error(`THREE.KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ne,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0]))if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Ri.prototype.ValueTypeName=``,Ri.prototype.TimeBufferType=Float32Array,Ri.prototype.ValueBufferType=Float32Array,Ri.prototype.DefaultInterpolation=Me;var zi=class extends Ri{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName=`bool`,zi.prototype.ValueBufferType=Array,zi.prototype.DefaultInterpolation=je,zi.prototype.InterpolantFactoryMethodLinear=void 0,zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends Ri{constructor(e,t,n,r){super(e,t,n,r)}};Bi.prototype.ValueTypeName=`color`;var Vi=class extends Ri{constructor(e,t,n,r){super(e,t,n,r)}};Vi.prototype.ValueTypeName=`number`;var Hi=class extends Pi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)it.slerpFlat(i,0,a,c-o,a,c,s);return i}},Ui=class extends Ri{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Hi(this.times,this.values,this.getValueSize(),e)}};Ui.prototype.ValueTypeName=`quaternion`,Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends Ri{constructor(e,t,n){super(e,t,n)}};Wi.prototype.ValueTypeName=`string`,Wi.prototype.ValueBufferType=Array,Wi.prototype.DefaultInterpolation=je,Wi.prototype.InterpolantFactoryMethodLinear=void 0,Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends Ri{constructor(e,t,n,r){super(e,t,n,r)}};Gi.prototype.ValueTypeName=`vector`;var Ki=class extends Pn{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new F(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},qi=class extends Ki{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new F(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ji=new sn,Yi=new N,Xi=new N,Zi=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new sn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _i,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Yi.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yi),Xi.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xi),t.updateMatrixWorld(),Ji.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ji,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ji)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Qi=new sn,$i=new N,ea=new N,ta=class extends Zi{constructor(){super(new Wr(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new rt(4,2),this._viewportCount=6,this._viewports=[new Ot(2,1,1,1),new Ot(0,1,1,1),new Ot(3,1,1,1),new Ot(1,1,1,1),new Ot(3,0,1,1),new Ot(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,i=e.distance||n.far;i!==n.far&&(n.far=i,n.updateProjectionMatrix()),$i.setFromMatrixPosition(e.matrixWorld),n.position.copy($i),ea.copy(n.position),ea.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ea),n.updateMatrixWorld(),r.makeTranslation(-$i.x,-$i.y,-$i.z),Qi.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qi,n.coordinateSystem,n.reversedDepth)}},na=class extends Ki{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new ta}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ra=class extends Br{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ia=class extends Zi{constructor(){super(new ra(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},aa=class extends Ki{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.target=new Pn,this.shadow=new ia}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},oa=class extends Wr{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},sa=`\\[\\]\\.:\\/`,ca=RegExp(`[\\[\\]\\.:\\/]`,`g`),la=`[^\\[\\]\\.:\\/]`,ua=`[^`+sa.replace(`\\.`,``)+`]`,da=`((?:WC+[\\/:])*)`.replace(`WC`,la),fa=`(WCOD+)?`.replace(`WCOD`,ua),pa=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,la),ma=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,la),ha=RegExp(`^`+da+fa+pa+ma+`$`),ga=[`material`,`materials`,`bones`,`map`],_a=class{constructor(e,t,n){let r=n||va.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},va=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ca,``)}static parseTrackName(e){let t=ha.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ga.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn(`THREE.PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){console.error(`THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){console.error(`THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){console.error(`THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error(`THREE.PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){console.error(`THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;console.error(`THREE.PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};va.Composite=_a,va.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},va.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},va.prototype.GetterByBindingType=[va.prototype._getValue_direct,va.prototype._getValue_array,va.prototype._getValue_arrayElement,va.prototype._getValue_toArray],va.prototype.SetterByBindingTypeAndVersioning=[[va.prototype._setValue_direct,va.prototype._setValue_direct_setNeedsUpdate,va.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[va.prototype._setValue_array,va.prototype._setValue_array_setNeedsUpdate,va.prototype._setValue_array_setMatrixWorldNeedsUpdate],[va.prototype._setValue_arrayElement,va.prototype._setValue_arrayElement_setNeedsUpdate,va.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[va.prototype._setValue_fromArray,va.prototype._setValue_fromArray_setNeedsUpdate,va.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function ya(e,t,n,r){let i=ba(r);switch(n){case S:return e*t;case D:return e*t/i.components*i.byteLength;case ee:return e*t/i.components*i.byteLength;case O:return e*t*2/i.components*i.byteLength;case te:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:return e*t*4/i.components*i.byteLength;case ne:return e*t*4/i.components*i.byteLength;case re:case k:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ie:case ae:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case se:case le:return Math.max(e,16)*Math.max(t,8)/4;case oe:case ce:return Math.max(e,8)*Math.max(t,8)/2;case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case A:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case j:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case M:case Te:case Ee:return Math.ceil(e/4)*Math.ceil(t/4)*16;case De:case Oe:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ke:case Ae:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function ba(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`180`}})),typeof window<`u`&&(window.__THREE__?console.warn(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`180`);function xa(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Sa(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var R={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},z={common:{diffuse:{value:new F(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new P},alphaMap:{value:null},alphaMapTransform:{value:new P},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new P}},envmap:{envMap:{value:null},envMapRotation:{value:new P},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new P}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new P}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new P},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new P},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new P},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new P}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new P}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new P}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new F(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new F(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new P},alphaTest:{value:0},uvTransform:{value:new P}},sprite:{diffuse:{value:new F(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new P},alphaMap:{value:null},alphaMapTransform:{value:new P},alphaTest:{value:0}}},Ca={basic:{uniforms:Nr([z.common,z.specularmap,z.envmap,z.aomap,z.lightmap,z.fog]),vertexShader:R.meshbasic_vert,fragmentShader:R.meshbasic_frag},lambert:{uniforms:Nr([z.common,z.specularmap,z.envmap,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.fog,z.lights,{emissive:{value:new F(0)}}]),vertexShader:R.meshlambert_vert,fragmentShader:R.meshlambert_frag},phong:{uniforms:Nr([z.common,z.specularmap,z.envmap,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.fog,z.lights,{emissive:{value:new F(0)},specular:{value:new F(1118481)},shininess:{value:30}}]),vertexShader:R.meshphong_vert,fragmentShader:R.meshphong_frag},standard:{uniforms:Nr([z.common,z.envmap,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.roughnessmap,z.metalnessmap,z.fog,z.lights,{emissive:{value:new F(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:R.meshphysical_vert,fragmentShader:R.meshphysical_frag},toon:{uniforms:Nr([z.common,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.gradientmap,z.fog,z.lights,{emissive:{value:new F(0)}}]),vertexShader:R.meshtoon_vert,fragmentShader:R.meshtoon_frag},matcap:{uniforms:Nr([z.common,z.bumpmap,z.normalmap,z.displacementmap,z.fog,{matcap:{value:null}}]),vertexShader:R.meshmatcap_vert,fragmentShader:R.meshmatcap_frag},points:{uniforms:Nr([z.points,z.fog]),vertexShader:R.points_vert,fragmentShader:R.points_frag},dashed:{uniforms:Nr([z.common,z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:R.linedashed_vert,fragmentShader:R.linedashed_frag},depth:{uniforms:Nr([z.common,z.displacementmap]),vertexShader:R.depth_vert,fragmentShader:R.depth_frag},normal:{uniforms:Nr([z.common,z.bumpmap,z.normalmap,z.displacementmap,{opacity:{value:1}}]),vertexShader:R.meshnormal_vert,fragmentShader:R.meshnormal_frag},sprite:{uniforms:Nr([z.sprite,z.fog]),vertexShader:R.sprite_vert,fragmentShader:R.sprite_frag},background:{uniforms:{uvTransform:{value:new P},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:R.background_vert,fragmentShader:R.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new P}},vertexShader:R.backgroundCube_vert,fragmentShader:R.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:R.cube_vert,fragmentShader:R.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:R.equirect_vert,fragmentShader:R.equirect_frag},distanceRGBA:{uniforms:Nr([z.common,z.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:R.distanceRGBA_vert,fragmentShader:R.distanceRGBA_frag},shadow:{uniforms:Nr([z.lights,z.fog,{color:{value:new F(0)},opacity:{value:1}}]),vertexShader:R.shadow_vert,fragmentShader:R.shadow_frag}};Ca.physical={uniforms:Nr([Ca.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new P},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new P},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new P},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new P},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new P},sheen:{value:0},sheenColor:{value:new F(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new P},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new P},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new P},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new P},attenuationDistance:{value:0},attenuationColor:{value:new F(0)},specularColor:{value:new F(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new P},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new P},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new P}}]),vertexShader:R.meshphysical_vert,fragmentShader:R.meshphysical_frag};var wa={r:0,b:0,g:0},Ta=new _n,Ea=new sn;function Da(e,t,n,r,i,a,o){let s=new F(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let r=e.isScene===!0?e.background:null;return r&&r.isTexture&&(r=(e.backgroundBlurriness>0?n:t).get(r)),r}function h(t){let n=!1,i=m(t);i===null?_(s,c):i&&i.isColor&&(_(i,1),n=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(t,n){let r=m(n);r&&(r.isCubeTexture||r.mapping===306)?(u===void 0&&(u=new I(new jr(1,1,1),new zr({name:`BackgroundCubeMaterial`,uniforms:Mr(Ca.backgroundCube.uniforms),vertexShader:Ca.backgroundCube.vertexShader,fragmentShader:Ca.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Ta.copy(n.backgroundRotation),Ta.x*=-1,Ta.y*=-1,Ta.z*=-1,r.isCubeTexture&&r.isRenderTargetTexture===!1&&(Ta.y*=-1,Ta.z*=-1),u.material.uniforms.envMap.value=r,u.material.uniforms.flipEnvMap.value=r.isCubeTexture&&r.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Ea.makeRotationFromEuler(Ta)),u.material.toneMapped=_t.getTransfer(r.colorSpace)!==He,(d!==r||f!==r.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):r&&r.isTexture&&(l===void 0&&(l=new I(new Oi(2,2),new zr({name:`BackgroundMaterial`,uniforms:Mr(Ca.background.uniforms),vertexShader:Ca.background.vertexShader,fragmentShader:Ca.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=r,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=_t.getTransfer(r.colorSpace)!==He,r.matrixAutoUpdate===!0&&r.updateMatrix(),l.material.uniforms.uvTransform.value.copy(r.matrix),(d!==r||f!==r.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))}function _(t,n){t.getRGB(wa,Fr(e)),r.buffers.color.setClear(wa.r,wa.g,wa.b,n,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,_(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,_(s,c)},render:h,addToRenderList:g,dispose:v}}function Oa(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n){let i=n.wireframe===!0,a=r[e.id];a===void 0&&(a={},r[e.id]=a);let o=a[t.id];o===void 0&&(o={},a[t.id]=o);let s=o[i];return s===void 0&&(s=f(c()),o[i]=s),s}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){w();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n)u(n[e].object),delete n[e];delete t[e]}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n)u(n[e].object),delete n[e];delete t[e]}delete r[e.id]}function C(e){for(let t in r){let n=r[t];if(n[e.id]===void 0)continue;let i=n[e.id];for(let e in i)u(i[e].object),delete i[e];delete n[e.id]}}function w(){T(),o=!0,a!==i&&(a=i,l(a.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:w,resetDefaultState:T,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function ka(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}function c(e,i,a,s){if(a===0)return;let c=t.get(`WEBGL_multi_draw`);if(c===null)for(let t=0;t<e.length;t++)o(e[t],i[t],s[t]);else{c.multiDrawArraysInstancedWEBGL(r,e,0,i,0,s,0,a);let t=0;for(let e=0;e<a;e++)t+=i[e]*s[e];n.update(t,r,1)}}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s,this.renderMultiDrawInstances=c}function Aa(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(console.warn(`THREE.WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=m>0,S=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,vertexTextures:x,maxSamples:S}}function ja(e){let t=this,n=null,r=0,i=!1,a=!1,o=new pi,s=new P,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}function Ma(e){let t=new WeakMap;function n(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function r(r){if(r&&r.isTexture){let a=r.mapping;if(a===303||a===304)if(t.has(r)){let e=t.get(r).texture;return n(e,r.mapping)}else{let a=r.image;if(a&&a.height>0){let o=new Yr(a.height);return o.fromEquirectangularTexture(e,r),t.set(r,o),r.addEventListener(`dispose`,i),n(o.texture,r.mapping)}return null}}return r}function i(e){let n=e.target;n.removeEventListener(`dispose`,i);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function a(){t=new WeakMap}return{get:r,dispose:a}}var Na=4,Pa=[.125,.215,.35,.446,.526,.582],Fa=20,Ia=new ra,La=new F,Ra=null,za=0,Ba=0,Va=!1,Ha=(1+Math.sqrt(5))/2,Ua=1/Ha,Wa=[new N(-Ha,Ua,0),new N(Ha,Ua,0),new N(-Ua,0,Ha),new N(Ua,0,Ha),new N(0,Ha,-Ua),new N(0,Ha,Ua),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],Ga=new N,Ka=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Ga}=i;Ra=this._renderer.getRenderTarget(),za=this._renderer.getActiveCubeFace(),Ba=this._renderer.getActiveMipmapLevel(),Va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qa(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Za(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ra,za,Ba),this._renderer.xr.enabled=Va,e.scissorTest=!1,Ya(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ra=this._renderer.getRenderTarget(),za=this._renderer.getActiveCubeFace(),Ba=this._renderer.getActiveMipmapLevel(),Va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:o,minFilter:o,generateMipmaps:!1,type:g,format:w,colorSpace:Be,depthBuffer:!1},r=Ja(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ja(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=qa(r)),this._blurMaterial=Xa(r,e,t)}return r}_compileMaterial(e){let t=new I(this._lodPlanes[0],e);this._renderer.compile(t,Ia)}_sceneToCubeUV(e,t,n,r,i){let a=new Wr(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(La),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null));let d=new nr({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1}),f=new I(new jr,d),p=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,p=!0):(d.color.copy(La),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;Ya(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(f,a),c.render(e,a)}f.geometry.dispose(),f.material.dispose(),c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qa()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Za());let i=r?this._cubemapMaterial:this._equirectMaterial,a=new I(this._lodPlanes[0],i),o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;Ya(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,Ia)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let t=1;t<r;t++){let n=Math.sqrt(this._sigmas[t]*this._sigmas[t]-this._sigmas[t-1]*this._sigmas[t-1]),i=Wa[(r-t-1)%Wa.length];this._blur(e,t-1,t,n,i)}t.autoClear=n}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&console.error(`blur direction must be either latitudinal or longitudinal!`);let l=new I(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):Fa;m>Fa&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Fa}`);let h=[],g=0;for(let e=0;e<Fa;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];Ya(t,3*v*(r>_-Na?r-_+Na:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,Ia)}};function qa(e){let t=[],n=[],r=[],i=e,a=e-Na+1+Pa.length;for(let o=0;o<a;o++){let a=2**i;n.push(a);let s=1/a;o>e-Na?s=Pa[o-e+Na-1]:o===0&&(s=0),r.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new _r;h.setAttribute(`position`,new or(f,3)),h.setAttribute(`uv`,new or(p,2)),h.setAttribute(`faceIndex`,new or(m,1)),t.push(h),i>Na&&i--}return{lodPlanes:t,sizeLods:n,sigmas:r}}function Ja(e,t,n){let r=new At(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function Ya(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function Xa(e,t,n){let r=new Float32Array(Fa),i=new N(0,1,0);return new zr({name:`SphericalGaussianBlur`,defines:{n:Fa,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:$a(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Za(){return new zr({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:$a(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Qa(){return new zr({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$a(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function $a(){return`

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
	`}function eo(e){let t=new WeakMap,n=null;function r(r){if(r&&r.isTexture){let o=r.mapping,s=o===303||o===304,c=o===301||o===302;if(s||c){let o=t.get(r),l=o===void 0?0:o.texture.pmremVersion;if(r.isRenderTargetTexture&&r.pmremVersion!==l)return n===null&&(n=new Ka(e)),o=s?n.fromEquirectangular(r,o):n.fromCubemap(r,o),o.texture.pmremVersion=r.pmremVersion,t.set(r,o),o.texture;if(o!==void 0)return o.texture;{let l=r.image;return s&&l&&l.height>0||c&&l&&i(l)?(n===null&&(n=new Ka(e)),o=s?n.fromEquirectangular(r):n.fromCubemap(r),o.texture.pmremVersion=r.pmremVersion,t.set(r,o),r.addEventListener(`dispose`,a),o.texture):null}}}return r}function i(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:o}}function to(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r;switch(n){case`WEBGL_depth_texture`:r=e.getExtension(`WEBGL_depth_texture`)||e.getExtension(`MOZ_WEBGL_depth_texture`)||e.getExtension(`WEBKIT_WEBGL_depth_texture`);break;case`EXT_texture_filter_anisotropic`:r=e.getExtension(`EXT_texture_filter_anisotropic`)||e.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||e.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`);break;case`WEBGL_compressed_texture_s3tc`:r=e.getExtension(`WEBGL_compressed_texture_s3tc`)||e.getExtension(`MOZ_WEBGL_compressed_texture_s3tc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_s3tc`);break;case`WEBGL_compressed_texture_pvrtc`:r=e.getExtension(`WEBGL_compressed_texture_pvrtc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_pvrtc`);break;default:r=e.getExtension(n)}return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ft(`THREE.WebGLRenderer: `+e+` extension not supported.`),t}}}function no(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0?t:(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++,t)}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else if(i!==void 0){let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}else return;let s=new(ct(n)?cr:sr)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function ro(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}function d(e,i,s,c){if(s===0)return;let u=t.get(`WEBGL_multi_draw`);if(u===null)for(let t=0;t<e.length;t++)l(e[t]/o,i[t],c[t]);else{u.multiDrawElementsInstancedWEBGL(r,i,0,a,e,0,c,0,s);let t=0;for(let e=0;e<s;e++)t+=i[e]*c[e];n.update(t,r,1)}}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function io(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:console.error(`THREE.WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function ao(e,t,n){let r=new WeakMap,i=new Ot;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new jt(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new rt(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function oo(e,t,n,r){let i=new WeakMap;function a(a){let o=r.render.frame,c=a.geometry,l=t.get(a,c);if(i.get(l)!==o&&(t.update(l),i.set(l,o)),a.isInstancedMesh&&(a.hasEventListener(`dispose`,s)===!1&&a.addEventListener(`dispose`,s),i.get(a)!==o&&(n.update(a.instanceMatrix,e.ARRAY_BUFFER),a.instanceColor!==null&&n.update(a.instanceColor,e.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let e=a.skeleton;i.get(e)!==o&&(e.update(),i.set(e,o))}return l}function o(){i=new WeakMap}function s(e){let t=e.target;t.removeEventListener(`dispose`,s),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:a,dispose:o}}var so=new Dt,co=new Ei(1,1),lo=new jt,uo=new Mt,fo=new Jr,po=[],mo=[],ho=new Float32Array(16),go=new Float32Array(9),_o=new Float32Array(4);function vo(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=po[i];if(a===void 0&&(a=new Float32Array(i),po[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function yo(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function bo(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function xo(e,t){let n=mo[t];n===void 0&&(n=new Int32Array(t),mo[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function So(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Co(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(yo(n,t))return;e.uniform2fv(this.addr,t),bo(n,t)}}function wo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(yo(n,t))return;e.uniform3fv(this.addr,t),bo(n,t)}}function To(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(yo(n,t))return;e.uniform4fv(this.addr,t),bo(n,t)}}function Eo(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(yo(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),bo(n,t)}else{if(yo(n,r))return;_o.set(r),e.uniformMatrix2fv(this.addr,!1,_o),bo(n,r)}}function Do(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(yo(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),bo(n,t)}else{if(yo(n,r))return;go.set(r),e.uniformMatrix3fv(this.addr,!1,go),bo(n,r)}}function Oo(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(yo(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),bo(n,t)}else{if(yo(n,r))return;ho.set(r),e.uniformMatrix4fv(this.addr,!1,ho),bo(n,r)}}function ko(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Ao(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(yo(n,t))return;e.uniform2iv(this.addr,t),bo(n,t)}}function jo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(yo(n,t))return;e.uniform3iv(this.addr,t),bo(n,t)}}function Mo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(yo(n,t))return;e.uniform4iv(this.addr,t),bo(n,t)}}function No(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Po(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(yo(n,t))return;e.uniform2uiv(this.addr,t),bo(n,t)}}function Fo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(yo(n,t))return;e.uniform3uiv(this.addr,t),bo(n,t)}}function Io(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(yo(n,t))return;e.uniform4uiv(this.addr,t),bo(n,t)}}function Lo(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(co.compareFunction=515,a=co):a=so,n.setTexture2D(t||a,i)}function Ro(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||uo,i)}function zo(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||fo,i)}function Bo(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||lo,i)}function Vo(e){switch(e){case 5126:return So;case 35664:return Co;case 35665:return wo;case 35666:return To;case 35674:return Eo;case 35675:return Do;case 35676:return Oo;case 5124:case 35670:return ko;case 35667:case 35671:return Ao;case 35668:case 35672:return jo;case 35669:case 35673:return Mo;case 5125:return No;case 36294:return Po;case 36295:return Fo;case 36296:return Io;case 35678:case 36198:case 36298:case 36306:case 35682:return Lo;case 35679:case 36299:case 36307:return Ro;case 35680:case 36300:case 36308:case 36293:return zo;case 36289:case 36303:case 36311:case 36292:return Bo}}function Ho(e,t){e.uniform1fv(this.addr,t)}function Uo(e,t){let n=vo(t,this.size,2);e.uniform2fv(this.addr,n)}function Wo(e,t){let n=vo(t,this.size,3);e.uniform3fv(this.addr,n)}function Go(e,t){let n=vo(t,this.size,4);e.uniform4fv(this.addr,n)}function Ko(e,t){let n=vo(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function qo(e,t){let n=vo(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Jo(e,t){let n=vo(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Yo(e,t){e.uniform1iv(this.addr,t)}function Xo(e,t){e.uniform2iv(this.addr,t)}function Zo(e,t){e.uniform3iv(this.addr,t)}function Qo(e,t){e.uniform4iv(this.addr,t)}function $o(e,t){e.uniform1uiv(this.addr,t)}function es(e,t){e.uniform2uiv(this.addr,t)}function ts(e,t){e.uniform3uiv(this.addr,t)}function ns(e,t){e.uniform4uiv(this.addr,t)}function rs(e,t,n){let r=this.cache,i=t.length,a=xo(n,i);yo(r,a)||(e.uniform1iv(this.addr,a),bo(r,a));for(let e=0;e!==i;++e)n.setTexture2D(t[e]||so,a[e])}function is(e,t,n){let r=this.cache,i=t.length,a=xo(n,i);yo(r,a)||(e.uniform1iv(this.addr,a),bo(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||uo,a[e])}function as(e,t,n){let r=this.cache,i=t.length,a=xo(n,i);yo(r,a)||(e.uniform1iv(this.addr,a),bo(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||fo,a[e])}function os(e,t,n){let r=this.cache,i=t.length,a=xo(n,i);yo(r,a)||(e.uniform1iv(this.addr,a),bo(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||lo,a[e])}function ss(e){switch(e){case 5126:return Ho;case 35664:return Uo;case 35665:return Wo;case 35666:return Go;case 35674:return Ko;case 35675:return qo;case 35676:return Jo;case 5124:case 35670:return Yo;case 35667:case 35671:return Xo;case 35668:case 35672:return Zo;case 35669:case 35673:return Qo;case 5125:return $o;case 36294:return es;case 36295:return ts;case 36296:return ns;case 35678:case 36198:case 36298:case 36306:case 35682:return rs;case 35679:case 36299:case 36307:return is;case 35680:case 36300:case 36308:case 36293:return as;case 36289:case 36303:case 36311:case 36292:return os}}var cs=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Vo(t.type)}},ls=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ss(t.type)}},us=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ds=/(\w+)(\])?(\[|\.)?/g;function fs(e,t){e.seq.push(t),e.map[t.id]=t}function ps(e,t,n){let r=e.name,i=r.length;for(ds.lastIndex=0;;){let a=ds.exec(r),o=ds.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){fs(n,l===void 0?new cs(s,e,t):new ls(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new us(s),fs(n,e)),n=e}}}var ms=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ps(n,e.getUniformLocation(t,n.name),this)}}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function hs(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var gs=37297,_s=0;function vs(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var ys=new P;function bs(e){_t._getMatrix(ys,_t.workingColorSpace,e);let t=`mat3( ${ys.elements.map(e=>e.toFixed(4))} )`;switch(_t.getTransfer(e)){case Ve:return[t,`LinearTransferOETF`];case He:return[t,`sRGBTransferOETF`];default:return console.warn(`THREE.WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function xs(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+vs(e.getShaderSource(t),r)}return i}function Ss(e,t){let n=bs(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}function Cs(e,t){let n;switch(t){case 1:n=`Linear`;break;case 2:n=`Reinhard`;break;case 3:n=`Cineon`;break;case 4:n=`ACESFilmic`;break;case 6:n=`AgX`;break;case 7:n=`Neutral`;break;case 5:n=`Custom`;break;default:console.warn(`THREE.WebGLProgram: Unsupported toneMapping:`,t),n=`Linear`}return`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var ws=new N;function Ts(){return _t.getLuminanceCoefficients(ws),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${ws.x.toFixed(4)}, ${ws.y.toFixed(4)}, ${ws.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Es(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ks).join(`
`)}function Ds(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Os(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function ks(e){return e!==``}function As(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function js(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ms=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ns(e){return e.replace(Ms,Fs)}var Ps=new Map;function Fs(e,t){let n=R[t];if(n===void 0){let e=Ps.get(t);if(e!==void 0)n=R[e],console.warn(`THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return Ns(n)}var Is=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ls(e){return e.replace(Is,Rs)}function Rs(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function zs(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function Bs(e){let t=`SHADOWMAP_TYPE_BASIC`;return e.shadowMapType===1?t=`SHADOWMAP_TYPE_PCF`:e.shadowMapType===2?t=`SHADOWMAP_TYPE_PCF_SOFT`:e.shadowMapType===3&&(t=`SHADOWMAP_TYPE_VSM`),t}function Vs(e){let t=`ENVMAP_TYPE_CUBE`;if(e.envMap)switch(e.envMapMode){case 301:case 302:t=`ENVMAP_TYPE_CUBE`;break;case 306:t=`ENVMAP_TYPE_CUBE_UV`}return t}function Hs(e){let t=`ENVMAP_MODE_REFLECTION`;if(e.envMap)switch(e.envMapMode){case 302:t=`ENVMAP_MODE_REFRACTION`}return t}function Us(e){let t=`ENVMAP_BLENDING_NONE`;if(e.envMap)switch(e.combine){case 0:t=`ENVMAP_BLENDING_MULTIPLY`;break;case 1:t=`ENVMAP_BLENDING_MIX`;break;case 2:t=`ENVMAP_BLENDING_ADD`}return t}function Ws(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function Gs(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Bs(n),l=Vs(n),u=Hs(n),d=Us(n),f=Ws(n),p=Es(n),m=Ds(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(ks).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(ks).join(`
`),_.length>0&&(_+=`
`)):(g=[zs(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ks).join(`
`),_=[zs(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor||n.batchingColor?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:R.tonemapping_pars_fragment,n.toneMapping===0?``:Cs(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,R.colorspace_pars_fragment,Ss(`linearToOutputTexel`,n.outputColorSpace),Ts(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ks).join(`
`)),o=Ns(o),o=As(o,n),o=js(o,n),s=Ns(s),s=As(s,n),s=js(s,n),o=Ls(o),s=Ls(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=hs(i,i.VERTEX_SHADER,y),S=hs(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.morphTargets===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1)if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=xs(i,x,`vertex`),n=xs(i,S,`fragment`);console.error(`THREE.WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}else o===``?(s===``||c===``)&&(u=!1):console.warn(`THREE.WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new ms(i,h),T=Os(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,gs)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=_s++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var Ks=0,qs=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Js(e),t.set(e,n)),n}},Js=class{constructor(e){this.id=Ks++,this.code=e,this.usedTimes=0}};function Ys(e,t,n,r,i,a,o){let s=new vn,c=new qs,l=new Set,u=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distanceRGBA`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return l.add(e),e===0?`uv`:`uv${e}`}function g(a,s,u,g,_){let v=g.fog,y=_.geometry,b=a.isMeshStandardMaterial?g.environment:null,x=(a.isMeshStandardMaterial?n:t).get(a.envMap||b),S=x&&x.mapping===306?x.image.height:null,C=m[a.type];a.precision!==null&&(p=i.getMaxPrecision(a.precision),p!==a.precision&&console.warn(`THREE.WebGLProgram.getParameters:`,a.precision,`not supported, using`,p,`instead.`));let w=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,T=w===void 0?0:w.length,E=0;y.morphAttributes.position!==void 0&&(E=1),y.morphAttributes.normal!==void 0&&(E=2),y.morphAttributes.color!==void 0&&(E=3);let D,ee,O,te;if(C){let e=Ca[C];D=e.vertexShader,ee=e.fragmentShader}else D=a.vertexShader,ee=a.fragmentShader,c.update(a),O=c.getVertexShaderID(a),te=c.getFragmentShaderID(a);let ne=e.getRenderTarget(),re=e.state.buffers.depth.getReversed(),k=_.isInstancedMesh===!0,ie=_.isBatchedMesh===!0,ae=!!a.map,oe=!!a.matcap,se=!!x,ce=!!a.aoMap,le=!!a.lightMap,ue=!!a.bumpMap,de=!!a.normalMap,fe=!!a.displacementMap,pe=!!a.emissiveMap,me=!!a.metalnessMap,he=!!a.roughnessMap,ge=a.anisotropy>0,_e=a.clearcoat>0,ve=a.dispersion>0,ye=a.iridescence>0,be=a.sheen>0,A=a.transmission>0,xe=ge&&!!a.anisotropyMap,Se=_e&&!!a.clearcoatMap,Ce=_e&&!!a.clearcoatNormalMap,j=_e&&!!a.clearcoatRoughnessMap,we=ye&&!!a.iridescenceMap,M=ye&&!!a.iridescenceThicknessMap,Te=be&&!!a.sheenColorMap,Ee=be&&!!a.sheenRoughnessMap,De=!!a.specularMap,Oe=!!a.specularColorMap,ke=!!a.specularIntensityMap,Ae=A&&!!a.transmissionMap,je=A&&!!a.thicknessMap,Me=!!a.gradientMap,Ne=!!a.alphaMap,Pe=a.alphaTest>0,Fe=!!a.alphaHash,Ie=!!a.extensions,Le=0;a.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Le=e.toneMapping);let Re={shaderID:C,shaderType:a.type,shaderName:a.name,vertexShader:D,fragmentShader:ee,defines:a.defines,customVertexShaderID:O,customFragmentShaderID:te,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:p,batching:ie,batchingColor:ie&&_._colorsTexture!==null,instancing:k,instancingColor:k&&_.instanceColor!==null,instancingMorph:k&&_.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ne===null?e.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Be,alphaToCoverage:!!a.alphaToCoverage,map:ae,matcap:oe,envMap:se,envMapMode:se&&x.mapping,envMapCubeUVHeight:S,aoMap:ce,lightMap:le,bumpMap:ue,normalMap:de,displacementMap:f&&fe,emissiveMap:pe,normalMapObjectSpace:de&&a.normalMapType===1,normalMapTangentSpace:de&&a.normalMapType===0,metalnessMap:me,roughnessMap:he,anisotropy:ge,anisotropyMap:xe,clearcoat:_e,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:j,dispersion:ve,iridescence:ye,iridescenceMap:we,iridescenceThicknessMap:M,sheen:be,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:De,specularColorMap:Oe,specularIntensityMap:ke,transmission:A,transmissionMap:Ae,thicknessMap:je,gradientMap:Me,opaque:a.transparent===!1&&a.blending===1&&a.alphaToCoverage===!1,alphaMap:Ne,alphaTest:Pe,alphaHash:Fe,combine:a.combine,mapUv:ae&&h(a.map.channel),aoMapUv:ce&&h(a.aoMap.channel),lightMapUv:le&&h(a.lightMap.channel),bumpMapUv:ue&&h(a.bumpMap.channel),normalMapUv:de&&h(a.normalMap.channel),displacementMapUv:fe&&h(a.displacementMap.channel),emissiveMapUv:pe&&h(a.emissiveMap.channel),metalnessMapUv:me&&h(a.metalnessMap.channel),roughnessMapUv:he&&h(a.roughnessMap.channel),anisotropyMapUv:xe&&h(a.anisotropyMap.channel),clearcoatMapUv:Se&&h(a.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&h(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&h(a.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&h(a.iridescenceMap.channel),iridescenceThicknessMapUv:M&&h(a.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&h(a.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&h(a.sheenRoughnessMap.channel),specularMapUv:De&&h(a.specularMap.channel),specularColorMapUv:Oe&&h(a.specularColorMap.channel),specularIntensityMapUv:ke&&h(a.specularIntensityMap.channel),transmissionMapUv:Ae&&h(a.transmissionMap.channel),thicknessMapUv:je&&h(a.thicknessMap.channel),alphaMapUv:Ne&&h(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(de||ge),vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!y.attributes.uv&&(ae||Ne),fog:!!v,useFog:a.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:a.flatShading===!0&&a.wireframe===!1,sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:re,skinning:_.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:Le,decodeVideoTexture:ae&&a.map.isVideoTexture===!0&&_t.getTransfer(a.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:pe&&a.emissiveMap.isVideoTexture===!0&&_t.getTransfer(a.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:Ie&&a.extensions.clipCullDistance===!0&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ie&&a.extensions.multiDraw===!0||ie)&&r.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return Re.vertexUv1s=l.has(1),Re.vertexUv2s=l.has(2),Re.vertexUv3s=l.has(3),l.clear(),Re}function _(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(v(n,t),y(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function v(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function y(e,t){s.disableAll(),t.supportsVertexTextures&&s.enable(0),t.instancing&&s.enable(1),t.instancingColor&&s.enable(2),t.instancingMorph&&s.enable(3),t.matcap&&s.enable(4),t.envMap&&s.enable(5),t.normalMapObjectSpace&&s.enable(6),t.normalMapTangentSpace&&s.enable(7),t.clearcoat&&s.enable(8),t.iridescence&&s.enable(9),t.alphaTest&&s.enable(10),t.vertexColors&&s.enable(11),t.vertexAlphas&&s.enable(12),t.vertexUv1s&&s.enable(13),t.vertexUv2s&&s.enable(14),t.vertexUv3s&&s.enable(15),t.vertexTangents&&s.enable(16),t.anisotropy&&s.enable(17),t.alphaHash&&s.enable(18),t.batching&&s.enable(19),t.dispersion&&s.enable(20),t.batchingColor&&s.enable(21),t.gradientMap&&s.enable(22),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),e.push(s.mask)}function b(e){let t=m[e.type],n;if(t){let e=Ca[t];n=Ir.clone(e.uniforms)}else n=e.uniforms;return n}function x(t,n){let r;for(let e=0,t=u.length;e<t;e++){let t=u[e];if(t.cacheKey===n){r=t,++r.usedTimes;break}}return r===void 0&&(r=new Gs(e,n,t,a),u.push(r)),r}function S(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),e.destroy()}}function C(e){c.remove(e)}function w(){c.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:b,acquireProgram:x,releaseProgram:S,releaseShaderCache:C,programs:u,dispose:w}}function Xs(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Zs(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Qs(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function $s(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(n,r,i,a,o,s){let c=e[t];return c===void 0?(c={id:n.id,object:n,geometry:r,material:i,groupOrder:a,renderOrder:n.renderOrder,z:o,group:s},e[t]=c):(c.id=n.id,c.object=n,c.geometry=r,c.material=i,c.groupOrder=a,c.renderOrder=n.renderOrder,c.z=o,c.group=s),t++,c}function s(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)}function c(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function l(e,t){n.length>1&&n.sort(e||Zs),r.length>1&&r.sort(t||Qs),i.length>1&&i.sort(t||Qs)}function u(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:s,unshift:c,finish:u,sort:l}}function ec(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new $s,e.set(t,[i])):n>=r.length?(i=new $s,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function tc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new N,color:new F};break;case`SpotLight`:n={position:new N,direction:new N,color:new F,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new N,color:new F,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new N,skyColor:new F,groundColor:new F};break;case`RectAreaLight`:n={color:new F,position:new N,halfWidth:new N,halfHeight:new N}}return e[t.id]=n,n}}}function nc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var rc=0;function ic(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function ac(e){let t=new tc,n=nc(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new N);let i=new N,a=new sn,o=new sn;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(ic);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=z.LTC_FLOAT_1,r.rectAreaLTC2=z.LTC_FLOAT_2):(r.rectAreaLTC1=z.LTC_HALF_1,r.rectAreaLTC2=z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=rc++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}}return{setup:s,setupView:c,state:r}}function oc(e){let t=new ac(e),n=[],r=[];function i(e){l.camera=e,n.length=0,r.length=0}function a(e){n.push(e)}function o(e){r.push(e)}function s(){t.setup(n)}function c(e){t.setupView(n,e)}let l={lightsArray:n,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:s,setupLightsView:c,pushLight:a,pushShadow:o}}function sc(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new oc(e),t.set(n,[a])):r>=i.length?(a=new oc(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var cc=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lc=`uniform sampler2D shadow_pass;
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
}`;function uc(e,t,n){let i=new _i,a=new rt,o=new rt,s=new Ot,c=new Ai({depthPacking:Re}),l=new ji,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new zr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:cc,fragmentShader:lc}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let h=new _r;h.setAttribute(`position`,new or(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new I(h,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;this.render=function(t,n,c){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||t.length===0)return;let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=v!==3&&this.type===3,h=v===3&&this.type!==3;for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){console.warn(`THREE.WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;a.copy(f.mapSize);let g=f.getFrameExtents();if(a.multiply(g),o.copy(f.mapSize),(a.x>d||a.y>d)&&(a.x>d&&(o.x=Math.floor(d/g.x),a.x=o.x*g.x,f.mapSize.x=o.x),a.y>d&&(o.y=Math.floor(d/g.y),a.y=o.y*g.y,f.mapSize.y=o.y)),f.map===null||m===!0||h===!0){let e=this.type===3?{}:{minFilter:r,magFilter:r};f.map!==null&&f.map.dispose(),f.map=new At(a.x,a.y,e),f.map.texture.name=u.name+`.shadowMap`,f.camera.updateProjectionMatrix()}e.setRenderTarget(f.map),e.clear();let _=f.getViewportCount();for(let e=0;e<_;e++){let t=f.getViewport(e);s.set(o.x*t.x,o.y*t.y,o.x*t.z,o.y*t.w),p.viewport(s),f.updateMatrices(u,e),i=f.getFrustum(),x(n,c,f.camera,u,this.type)}f.isPointLightShadow!==!0&&this.type===3&&y(f,c),f.needsUpdate=!1}v=this.type,_.needsUpdate=!1,e.setRenderTarget(l,u,f)};function y(n,r){let i=t.update(g);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new At(a.x,a.y)),p.uniforms.shadow_pass.value=n.map.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,p,g,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value=n.mapSize,m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,m,g,null)}function b(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,S)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function x(n,r,a,o,s){if(n.visible===!1)return;if(n.layers.test(r.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||i.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),c=n.material;if(Array.isArray(c)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=b(n,d,o,s);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(c.visible){let t=b(n,c,o,s);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)x(c[e],r,a,o,s)}function S(e){e.target.removeEventListener(`dispose`,S);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}var dc={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function fc(e,t){function n(){let t=!1,n=new Ot,r=null,i=new Ot(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?pe(e.DEPTH_TEST):me(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=dc[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(r&&(t=1-t),e.clearDepth(t),o=t)},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?pe(e.STENCIL_TEST):me(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f=new WeakMap,p=[],m=null,h=!1,g=null,_=null,v=null,y=null,b=null,x=null,S=null,C=new F(0,0,0),w=0,T=!1,E=null,D=null,ee=null,O=null,te=null,ne=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),re=!1,k=0,ie=e.getParameter(e.VERSION);ie.indexOf(`WebGL`)===-1?ie.indexOf(`OpenGL ES`)!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),re=k>=2):(k=parseFloat(/^WebGL (\d)/.exec(ie)[1]),re=k>=1);let ae=null,oe={},se=e.getParameter(e.SCISSOR_BOX),ce=e.getParameter(e.VIEWPORT),le=new Ot().fromArray(se),ue=new Ot().fromArray(ce);function de(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let fe={};fe[e.TEXTURE_2D]=de(e.TEXTURE_2D,e.TEXTURE_2D,1),fe[e.TEXTURE_CUBE_MAP]=de(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[e.TEXTURE_2D_ARRAY]=de(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),fe[e.TEXTURE_3D]=de(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),pe(e.DEPTH_TEST),o.setFunc(3),xe(!1),Se(1),pe(e.CULL_FACE),be(0);function pe(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function me(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function he(t,n){return d[t]!==n&&(e.bindFramebuffer(t,n),d[t]=n,t===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=n),!0)}function ge(t,n){let r=p,i=!1;if(t){r=f.get(n),r===void 0&&(r=[],f.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function _e(t){return m!==t&&(e.useProgram(t),m=t,!0)}let ve={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ve[103]=e.MIN,ve[104]=e.MAX;let ye={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function be(t,n,r,i,a,o,s,c,l,u){if(t===0){h===!0&&(me(e.BLEND),h=!1);return}if(h===!1&&(pe(e.BLEND),h=!0),t!==5){if(t!==g||u!==T){if((_!==100||b!==100)&&(e.blendEquation(e.FUNC_ADD),_=100,b=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:console.error(`THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:console.error(`THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}v=null,y=null,x=null,S=null,C.set(0,0,0),w=0,g=t,T=u}return}a||=n,o||=r,s||=i,(n!==_||a!==b)&&(e.blendEquationSeparate(ve[n],ve[a]),_=n,b=a),(r!==v||i!==y||o!==x||s!==S)&&(e.blendFuncSeparate(ye[r],ye[i],ye[o],ye[s]),v=r,y=i,x=o,S=s),(c.equals(C)===!1||l!==w)&&(e.blendColor(c.r,c.g,c.b,l),C.copy(c),w=l),g=t,T=!1}function A(t,n){t.side===2?me(e.CULL_FACE):pe(e.CULL_FACE);let r=t.side===1;n&&(r=!r),xe(r),t.blending===1&&t.transparent===!1?be(0):be(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),j(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?pe(e.SAMPLE_ALPHA_TO_COVERAGE):me(e.SAMPLE_ALPHA_TO_COVERAGE)}function xe(t){E!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),E=t)}function Se(t){t===0?me(e.CULL_FACE):(pe(e.CULL_FACE),t!==D&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),D=t}function Ce(t){t!==ee&&(re&&e.lineWidth(t),ee=t)}function j(t,n,r){t?(pe(e.POLYGON_OFFSET_FILL),(O!==n||te!==r)&&(e.polygonOffset(n,r),O=n,te=r)):me(e.POLYGON_OFFSET_FILL)}function we(t){t?pe(e.SCISSOR_TEST):me(e.SCISSOR_TEST)}function M(t){t===void 0&&(t=e.TEXTURE0+ne-1),ae!==t&&(e.activeTexture(t),ae=t)}function Te(t,n,r){r===void 0&&(r=ae===null?e.TEXTURE0+ne-1:ae);let i=oe[r];i===void 0&&(i={type:void 0,texture:void 0},oe[r]=i),(i.type!==t||i.texture!==n)&&(ae!==r&&(e.activeTexture(r),ae=r),e.bindTexture(t,n||fe[t]),i.type=t,i.texture=n)}function Ee(){let t=oe[ae];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function De(){try{e.compressedTexImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Oe(){try{e.compressedTexImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function ke(){try{e.texSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ae(){try{e.texSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function je(){try{e.compressedTexSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Me(){try{e.compressedTexSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ne(){try{e.texStorage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Pe(){try{e.texStorage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Fe(){try{e.texImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ie(){try{e.texImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Le(t){le.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),le.copy(t))}function Re(t){ue.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ue.copy(t))}function ze(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function Be(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function Ve(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),u={},ae=null,oe={},d={},f=new WeakMap,p=[],m=null,h=!1,g=null,_=null,v=null,y=null,b=null,x=null,S=null,C=new F(0,0,0),w=0,T=!1,E=null,D=null,ee=null,O=null,te=null,le.set(0,0,e.canvas.width,e.canvas.height),ue.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:pe,disable:me,bindFramebuffer:he,drawBuffers:ge,useProgram:_e,setBlending:be,setMaterial:A,setFlipSided:xe,setCullFace:Se,setLineWidth:Ce,setPolygonOffset:j,setScissorTest:we,activeTexture:M,bindTexture:Te,unbindTexture:Ee,compressedTexImage2D:De,compressedTexImage3D:Oe,texImage2D:Fe,texImage3D:Ie,updateUBOMapping:ze,uniformBlockBinding:Be,texStorage2D:Ne,texStorage3D:Pe,texSubImage2D:ke,texSubImage3D:Ae,compressedTexSubImage2D:je,compressedTexSubImage3D:Me,scissor:Le,viewport:Re,reset:Ve}}function pc(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new rt,y=new WeakMap,b,x=new WeakMap,S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):lt(`canvas`)}function w(e,t,n){let r=1,i=Fe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1)if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);b===void 0&&(b=C(n,a));let o=t?C(n,a):b;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),console.warn(`THREE.WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}else return`data`in e&&console.warn(`THREE.WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e;return e}function T(e){return e.generateMipmaps}function D(e){l.generateMipmap(e)}function ee(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function O(e,t,n,r,i=!1){if(e!==null){if(l[e]!==void 0)return l[e];console.warn(`THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let a=t;if(t===l.RED&&(n===l.FLOAT&&(a=l.R32F),n===l.HALF_FLOAT&&(a=l.R16F),n===l.UNSIGNED_BYTE&&(a=l.R8)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(a=l.R8UI),n===l.UNSIGNED_SHORT&&(a=l.R16UI),n===l.UNSIGNED_INT&&(a=l.R32UI),n===l.BYTE&&(a=l.R8I),n===l.SHORT&&(a=l.R16I),n===l.INT&&(a=l.R32I)),t===l.RG&&(n===l.FLOAT&&(a=l.RG32F),n===l.HALF_FLOAT&&(a=l.RG16F),n===l.UNSIGNED_BYTE&&(a=l.RG8)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(a=l.RG8UI),n===l.UNSIGNED_SHORT&&(a=l.RG16UI),n===l.UNSIGNED_INT&&(a=l.RG32UI),n===l.BYTE&&(a=l.RG8I),n===l.SHORT&&(a=l.RG16I),n===l.INT&&(a=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(a=l.RGB8UI),n===l.UNSIGNED_SHORT&&(a=l.RGB16UI),n===l.UNSIGNED_INT&&(a=l.RGB32UI),n===l.BYTE&&(a=l.RGB8I),n===l.SHORT&&(a=l.RGB16I),n===l.INT&&(a=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(a=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(a=l.RGBA16UI),n===l.UNSIGNED_INT&&(a=l.RGBA32UI),n===l.BYTE&&(a=l.RGBA8I),n===l.SHORT&&(a=l.RGBA16I),n===l.INT&&(a=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_INT_5_9_9_9_REV&&(a=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(a=l.R11F_G11F_B10F)),t===l.RGBA){let e=i?Ve:_t.getTransfer(r);n===l.FLOAT&&(a=l.RGBA32F),n===l.HALF_FLOAT&&(a=l.RGBA16F),n===l.UNSIGNED_BYTE&&(a=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT_4_4_4_4&&(a=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(a=l.RGB5_A1)}return(a===l.R16F||a===l.R32F||a===l.RG16F||a===l.RG32F||a===l.RGBA16F||a===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),a}function te(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,console.warn(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function ne(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function re(e){let t=e.target;t.removeEventListener(`dispose`,re),ie(t),t.isVideoTexture&&y.delete(t)}function k(e){let t=e.target;t.removeEventListener(`dispose`,k),oe(t)}function ie(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=x.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ae(e),Object.keys(r).length===0&&x.delete(n)}f.remove(e)}function ae(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=x.get(n);delete r[t.__cacheKey],h.memory.textures--}function oe(e){let t=f.get(e);if(e.depthTexture&&(e.depthTexture.dispose(),f.remove(e.depthTexture)),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let n=e.textures;for(let e=0,t=n.length;e<t;e++){let t=f.get(n[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(n[e])}f.remove(e)}let se=0;function ce(){se=0}function le(){let e=se;return e>=p.maxTextures&&console.warn(`THREE.WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+p.maxTextures),se+=1,e}function ue(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function de(e,t){let n=f.get(e);if(e.isVideoTexture&&Ne(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)console.warn(`THREE.WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)console.warn(`THREE.WebGLRenderer: Texture marked for update but image is incomplete`);else{xe(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function fe(e,t){let n=f.get(e);if(e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version){xe(n,e,t);return}d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t)}function pe(e,t){let n=f.get(e);if(e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version){xe(n,e,t);return}d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)}function me(e,t){let n=f.get(e);if(e.version>0&&n.__version!==e.version){Se(n,e,t);return}d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let he={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},ge={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},_e={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function ve(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&console.warn(`THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,he[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,he[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,he[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,ge[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,ge[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,_e[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function ye(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,re));let r=t.source,i=x.get(r);i===void 0&&(i={},x.set(r,i));let a=ue(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&ae(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function be(e,t,n){return Math.floor(Math.floor(e/n)/t)}function A(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=be(r.start,t.width,4),c=be(n.start,t.width,4);r.start<=o+1&&s===c&&be(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=l.getParameter(l.UNPACK_ROW_LENGTH),s=l.getParameter(l.UNPACK_SKIP_PIXELS),c=l.getParameter(l.UNPACK_SKIP_ROWS);l.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;l.pixelStorei(l.UNPACK_SKIP_PIXELS,c),l.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),l.pixelStorei(l.UNPACK_ROW_LENGTH,o),l.pixelStorei(l.UNPACK_SKIP_PIXELS,s),l.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function xe(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=ye(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(l.TEXTURE0+n);let e=_t.getPrimaries(_t.workingColorSpace),s=t.colorSpace===``?null:_t.getPrimaries(t.colorSpace),c=t.colorSpace===``||e===s?l.NONE:l.BROWSER_DEFAULT_WEBGL;l.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),l.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),l.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let u=w(t.image,!1,p.maxTextureSize);u=Pe(t,u);let f=m.convert(t.format,t.colorSpace),h=m.convert(t.type),g=O(t.internalFormat,f,h,t.colorSpace,t.isVideoTexture);ve(r,t);let _,v=t.mipmaps,y=t.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=ne(t,u);if(t.isDepthTexture)g=te(t.format===E,t.type),b&&(y?d.texStorage2D(l.TEXTURE_2D,1,g,u.width,u.height):d.texImage2D(l.TEXTURE_2D,0,g,u.width,u.height,0,f,h,null));else if(t.isDataTexture)if(v.length>0){y&&b&&d.texStorage2D(l.TEXTURE_2D,S,g,v[0].width,v[0].height);for(let e=0,t=v.length;e<t;e++)_=v[e],y?x&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,_.width,_.height,f,h,_.data):d.texImage2D(l.TEXTURE_2D,e,g,_.width,_.height,0,f,h,_.data);t.generateMipmaps=!1}else y?(b&&d.texStorage2D(l.TEXTURE_2D,S,g,u.width,u.height),x&&A(t,u,f,h)):d.texImage2D(l.TEXTURE_2D,0,g,u.width,u.height,0,f,h,u.data);else if(t.isCompressedTexture)if(t.isCompressedArrayTexture){y&&b&&d.texStorage3D(l.TEXTURE_2D_ARRAY,S,g,v[0].width,v[0].height,u.depth);for(let e=0,n=v.length;e<n;e++)if(_=v[e],t.format!==1023)if(f!==null)if(y){if(x)if(t.layerUpdates.size>0){let n=ya(_.width,_.height,t.format,t.type);for(let r of t.layerUpdates){let t=_.data.subarray(r*n/_.data.BYTES_PER_ELEMENT,(r+1)*n/_.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,r,_.width,_.height,1,f,t)}t.clearLayerUpdates()}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,0,_.width,_.height,u.depth,f,_.data)}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,e,g,_.width,_.height,u.depth,0,_.data,0,0);else console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`);else y?x&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,0,_.width,_.height,u.depth,f,h,_.data):d.texImage3D(l.TEXTURE_2D_ARRAY,e,g,_.width,_.height,u.depth,0,f,h,_.data)}else{y&&b&&d.texStorage2D(l.TEXTURE_2D,S,g,v[0].width,v[0].height);for(let e=0,n=v.length;e<n;e++)_=v[e],t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,_.width,_.height,f,h,_.data):d.texImage2D(l.TEXTURE_2D,e,g,_.width,_.height,0,f,h,_.data):f===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,_.width,_.height,f,_.data):d.compressedTexImage2D(l.TEXTURE_2D,e,g,_.width,_.height,0,_.data)}else if(t.isDataArrayTexture)if(y){if(b&&d.texStorage3D(l.TEXTURE_2D_ARRAY,S,g,u.width,u.height,u.depth),x)if(t.layerUpdates.size>0){let e=ya(u.width,u.height,t.format,t.type);for(let n of t.layerUpdates){let t=u.data.subarray(n*e/u.data.BYTES_PER_ELEMENT,(n+1)*e/u.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,n,u.width,u.height,1,f,h,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,u.width,u.height,u.depth,f,h,u.data)}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,g,u.width,u.height,u.depth,0,f,h,u.data);else if(t.isData3DTexture)y?(b&&d.texStorage3D(l.TEXTURE_3D,S,g,u.width,u.height,u.depth),x&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,u.width,u.height,u.depth,f,h,u.data)):d.texImage3D(l.TEXTURE_3D,0,g,u.width,u.height,u.depth,0,f,h,u.data);else if(t.isFramebufferTexture){if(b)if(y)d.texStorage2D(l.TEXTURE_2D,S,g,u.width,u.height);else{let e=u.width,t=u.height;for(let n=0;n<S;n++)d.texImage2D(l.TEXTURE_2D,n,g,e,t,0,f,h,null),e>>=1,t>>=1}}else if(v.length>0){if(y&&b){let e=Fe(v[0]);d.texStorage2D(l.TEXTURE_2D,S,g,e.width,e.height)}for(let e=0,t=v.length;e<t;e++)_=v[e],y?x&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f,h,_):d.texImage2D(l.TEXTURE_2D,e,g,f,h,_);t.generateMipmaps=!1}else if(y){if(b){let e=Fe(u);d.texStorage2D(l.TEXTURE_2D,S,g,e.width,e.height)}x&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,f,h,u)}else d.texImage2D(l.TEXTURE_2D,0,g,f,h,u);T(t)&&D(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Se(e,t,n){if(t.image.length!==6)return;let r=ye(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=_t.getPrimaries(_t.workingColorSpace),o=t.colorSpace===``?null:_t.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;l.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),l.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),l.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=w(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=Pe(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=O(t.internalFormat,g,_,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=ne(t,h);ve(l.TEXTURE_CUBE_MAP,t);let C;if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=Fe(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}T(t)&&D(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Ce(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=O(n.internalFormat,o,s,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),Me(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,je(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function j(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=te(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,s=je(t);Me(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,s,a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,s,a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=O(i.internalFormat,a,o,i.colorSpace),c=je(t);n&&Me(t)===!1?l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,t.width,t.height):Me(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,c,s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function we(e,t){if(t&&t.isWebGLCubeRenderTarget)throw Error(`Depth Texture with cube render targets is not supported`);if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let n=f.get(t.depthTexture);n.__renderTarget=t,(!n.__webglTexture||t.depthTexture.image.width!==t.width||t.depthTexture.image.height!==t.height)&&(t.depthTexture.image.width=t.width,t.depthTexture.image.height=t.height,t.depthTexture.needsUpdate=!0),de(t.depthTexture,0);let r=n.__webglTexture,i=je(t);if(t.depthTexture.format===1026)Me(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,l.DEPTH_ATTACHMENT,l.TEXTURE_2D,r,0,i):l.framebufferTexture2D(l.FRAMEBUFFER,l.DEPTH_ATTACHMENT,l.TEXTURE_2D,r,0);else if(t.depthTexture.format===1027)Me(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,l.DEPTH_STENCIL_ATTACHMENT,l.TEXTURE_2D,r,0,i):l.framebufferTexture2D(l.FRAMEBUFFER,l.DEPTH_STENCIL_ATTACHMENT,l.TEXTURE_2D,r,0);else throw Error(`Unknown depthTexture format`)}function M(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)throw Error(`target.depthTexture not supported in Cube render targets`);let r=e.texture.mipmaps;r&&r.length>0?we(t.__webglFramebuffer[0],e):we(t.__webglFramebuffer,e)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),j(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else{let n=e.texture.mipmaps;if(n&&n.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),j(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}}d.bindFramebuffer(l.FRAMEBUFFER,null)}function Te(e,t,n){let r=f.get(e);t!==void 0&&Ce(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&M(e)}function Ee(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,k);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps&&t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps&&t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&Me(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=O(r.internalFormat,a,o,r.colorSpace,e.isXRRenderTarget===!0),c=je(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),j(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),ve(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps&&t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)Ce(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else Ce(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);T(t)&&D(l.TEXTURE_CUBE_MAP),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),ve(o,r),Ce(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),T(r)&&D(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),ve(i,t),t.mipmaps&&t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)Ce(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else Ce(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);T(t)&&D(i),d.unbindTexture()}e.depthBuffer&&M(e)}function De(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(T(r)){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),D(t),d.unbindTexture()}}}let Oe=[],ke=[];function Ae(e){if(e.samples>0){if(Me(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer);let c=e.texture.mipmaps;c&&c.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(Oe.length=0,ke.length=0,Oe.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.resolveDepthBuffer===!1&&(Oe.push(a),ke.push(a),l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,ke)),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,Oe))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.resolveDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}}function je(e){return Math.min(p.maxSamples,e.samples)}function Me(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Ne(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Pe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(_t.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&console.warn(`THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):console.error(`THREE.WebGLTextures: Unsupported texture color space:`,n)),t}function Fe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=le,this.resetTextureUnits=ce,this.setTexture2D=de,this.setTexture2DArray=fe,this.setTexture3D=pe,this.setTextureCube=me,this.rebindTextures=Te,this.setupRenderTarget=Ee,this.updateRenderTargetMipmap=De,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=M,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=Me}function mc(e,t){function n(n,r=``){let i,a=_t.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(a===`srgb`)if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496)if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var hc=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gc=`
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

}`,_c=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Di(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new zr({vertexShader:hc,fragmentShader:gc,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new I(new Oi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vc=class extends qe{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new _c,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],ee=new rt,O=null,te=new Wr;te.viewport=new Ot;let ne=new Wr;ne.viewport=new Ot;let re=[te,ne],k=new oa,ie=null,ae=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new Zr,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new Zr,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new Zr,C[e]=t),t.getHandSpace()};function oe(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function se(){r.removeEventListener(`select`,oe),r.removeEventListener(`selectstart`,oe),r.removeEventListener(`selectend`,oe),r.removeEventListener(`squeeze`,oe),r.removeEventListener(`squeezestart`,oe),r.removeEventListener(`squeezeend`,oe),r.removeEventListener(`end`,se),r.removeEventListener(`inputsourceschange`,ce);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}ie=null,ae=null,_.reset();for(let e in v)delete v[e];e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ge.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(ee.width,ee.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,oe),r.addEventListener(`selectstart`,oe),r.addEventListener(`selectend`,oe),r.addEventListener(`squeeze`,oe),r.addEventListener(`squeezestart`,oe),r.addEventListener(`squeezeend`,oe),r.addEventListener(`end`,se),r.addEventListener(`inputsourceschange`,ce),b.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(ee),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new At(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new Ei(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new At(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ge.setContext(r),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ce(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}let le=new N,ue=new N;function de(e,t,n){le.setFromMatrixPosition(t.matrixWorld),ue.setFromMatrixPosition(n.matrixWorld);let r=le.distanceTo(ue),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function fe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),k.near=ne.near=te.near=t,k.far=ne.far=te.far=n,(ie!==k.near||ae!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),ie=k.near,ae=k.far),k.layers.mask=e.layers.mask|6,te.layers.mask=k.layers.mask&3,ne.layers.mask=k.layers.mask&5;let i=e.parent,a=k.cameras;fe(k,i);for(let e=0;e<a.length;e++)fe(a[e],i);a.length===2?de(k,te,ne):k.projectionMatrix.copy(te.projectionMatrix),pe(e,k,i)};function pe(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Xe*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(k)},this.getCameraTexture=function(e){return v[e]};let me=null;function he(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==k.cameras.length&&(k.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=re[n];o===void 0&&(o=new Wr,o.layers.enable(n),o.viewport=new Ot,re[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(k.matrix.copy(o.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),i===!0&&k.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Di,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}me&&me(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let ge=new xa;ge.setAnimationLoop(he),this.setAnimationLoop=function(e){me=e},this.dispose=function(){}}},yc=new _n,bc=new sn;function xc(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Fr(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isMeshBasicMaterial||t.isMeshLambertMaterial?a(e,t):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,yc.copy(o),yc.x*=-1,yc.y*=-1,yc.z*=-1,a.isCubeTexture&&a.isRenderTargetTexture===!1&&(yc.y*=-1,yc.z*=-1),e.envMapRotation.value.setFromMatrix4(bc.makeRotationFromEuler(yc)),e.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Sc(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(m(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return console.error(`THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(p(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=h(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=h(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?console.warn(`THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.`):console.warn(`THREE.WebGLRenderer: Unsupported uniform value type.`,e),t}function g(t){let n=t.target;n.removeEventListener(`dispose`,g);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:_}}var Cc=class{constructor(e={}){let{canvas:t=ut(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);m=n.getContextAttributes().alpha}else m=a;let h=new Uint32Array(4),_=new Int32Array(4),v=null,y=null,b=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,C=!1;this._outputColorSpace=ze;let w=0,T=0,E=null,D=-1,ee=null,O=new Ot,te=new Ot,ne=null,re=new F(0),k=0,ie=t.width,ae=t.height,oe=1,se=null,ce=null,le=new Ot(0,0,ie,ae),ue=new Ot(0,0,ie,ae),de=!1,fe=new _i,pe=!1,me=!1,he=new sn,ge=new N,_e=new Ot,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function be(){return E===null?oe:1}let A=n;function xe(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r180`),t.addEventListener(`webglcontextlost`,Ye,!1),t.addEventListener(`webglcontextrestored`,Xe,!1),t.addEventListener(`webglcontextcreationerror`,Ze,!1),A===null){let t=`webgl2`;if(A=xe(t,e),A===null)throw xe(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw console.error(`THREE.WebGLRenderer: `+e.message),e}let Se,Ce,j,we,M,Te,Ee,De,Oe,ke,Ae,je,Me,Ne,Pe,Fe,Ie,Le,Re,Ve,He,Ue,We,Ge;function qe(){Se=new to(A),Se.init(),Ue=new mc(A,Se),Ce=new Aa(A,Se,e,Ue),j=new fc(A,Se),Ce.reversedDepthBuffer&&p&&j.buffers.depth.setReversed(!0),we=new io(A),M=new Xs,Te=new pc(A,Se,j,M,Ce,Ue,we),Ee=new Ma(S),De=new eo(S),Oe=new Sa(A),We=new Oa(A,Oe),ke=new no(A,Oe,we,We),Ae=new oo(A,ke,Oe,we),Re=new ao(A,Ce,Te),Fe=new ja(M),je=new Ys(S,Ee,De,Se,Ce,We,Fe),Me=new xc(S,M),Ne=new ec,Pe=new sc(Se),Le=new Da(S,Ee,De,j,Ae,m,s),Ie=new uc(S,Ae,Ce),Ge=new Sc(A,we,Ce,j),Ve=new ka(A,Se,we),He=new ro(A,Se,we),we.programs=je.programs,S.capabilities=Ce,S.extensions=Se,S.properties=M,S.renderLists=Ne,S.shadowMap=Ie,S.state=j,S.info=we}qe();let Je=new vc(S,A);this.xr=Je,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let e=Se.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Se.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(e){e!==void 0&&(oe=e,this.setSize(ie,ae,!1))},this.getSize=function(e){return e.set(ie,ae)},this.setSize=function(e,n,r=!0){if(Je.isPresenting){console.warn(`THREE.WebGLRenderer: Can't change size while VR device is presenting.`);return}ie=e,ae=n,t.width=Math.floor(e*oe),t.height=Math.floor(n*oe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),this.setViewport(0,0,e,n)},this.getDrawingBufferSize=function(e){return e.set(ie*oe,ae*oe).floor()},this.setDrawingBufferSize=function(e,n,r){ie=e,ae=n,oe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.getCurrentViewport=function(e){return e.copy(O)},this.getViewport=function(e){return e.copy(le)},this.setViewport=function(e,t,n,r){e.isVector4?le.set(e.x,e.y,e.z,e.w):le.set(e,t,n,r),j.viewport(O.copy(le).multiplyScalar(oe).round())},this.getScissor=function(e){return e.copy(ue)},this.setScissor=function(e,t,n,r){e.isVector4?ue.set(e.x,e.y,e.z,e.w):ue.set(e,t,n,r),j.scissor(te.copy(ue).multiplyScalar(oe).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(e){j.setScissorTest(de=e)},this.setOpaqueSort=function(e){se=e},this.setTransparentSort=function(e){ce=e},this.getClearColor=function(e){return e.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(E!==null){let t=E.texture.format;e=t===1033||t===1031||t===1029}if(e){let e=E.texture.type,t=e===1009||e===1014||e===1012||e===1020||e===1017||e===1018,n=Le.getClearColor(),r=Le.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(h[0]=i,h[1]=a,h[2]=o,h[3]=r,A.clearBufferuiv(A.COLOR,0,h)):(_[0]=i,_[1]=a,_[2]=o,_[3]=r,A.clearBufferiv(A.COLOR,0,_))}else r|=A.COLOR_BUFFER_BIT}t&&(r|=A.DEPTH_BUFFER_BIT),n&&(r|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Ye,!1),t.removeEventListener(`webglcontextrestored`,Xe,!1),t.removeEventListener(`webglcontextcreationerror`,Ze,!1),Le.dispose(),Ne.dispose(),Pe.dispose(),M.dispose(),Ee.dispose(),De.dispose(),Ae.dispose(),We.dispose(),Ge.dispose(),je.dispose(),Je.dispose(),Je.removeEventListener(`sessionstart`,it),Je.removeEventListener(`sessionend`,at),ot.stop()};function Ye(e){e.preventDefault(),console.log(`THREE.WebGLRenderer: Context Lost.`),C=!0}function Xe(){console.log(`THREE.WebGLRenderer: Context Restored.`),C=!1;let e=we.autoReset,t=Ie.enabled,n=Ie.autoUpdate,r=Ie.needsUpdate,i=Ie.type;qe(),we.autoReset=e,Ie.enabled=t,Ie.autoUpdate=n,Ie.needsUpdate=r,Ie.type=i}function Ze(e){console.error(`THREE.WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Qe(e){let t=e.target;t.removeEventListener(`dispose`,Qe),$e(t)}function $e(e){et(e),M.remove(e)}function et(e){let t=M.get(e).programs;t!==void 0&&(t.forEach(function(e){je.releaseProgram(e)}),e.isShaderMaterial&&je.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ve);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=vt(e,t,n,r,i);j.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=ke.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;We.setup(i,r,s,n,c);let h,g=Ve;if(c!==null&&(h=Oe.get(c),g=He,g.setIndex(h)),i.isMesh)r.wireframe===!0?(j.setLineWidth(r.wireframeLinewidth*be()),g.setMode(A.LINES)):g.setMode(A.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),j.setLineWidth(e*be()),i.isLineSegments?g.setMode(A.LINES):i.isLineLoop?g.setMode(A.LINE_LOOP):g.setMode(A.LINE_STRIP)}else i.isPoints?g.setMode(A.POINTS):i.isSprite&&g.setMode(A.TRIANGLES);if(i.isBatchedMesh)if(i._multiDrawInstances!==null)ft(`THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection.`),g.renderMultiDrawInstances(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount,i._multiDrawInstances);else if(Se.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Oe.get(c).bytesPerElement:1,o=M.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(A,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function tt(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,mt(e,t,n),e.side=0,e.needsUpdate=!0,mt(e,t,n),e.side=2):mt(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),y=Pe.get(n),y.init(t),x.push(y),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(y.pushLight(e),e.castShadow&&y.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(y.pushLight(e),e.castShadow&&y.pushShadow(e))}),y.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t)if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];tt(a,n,e),r.add(a)}else tt(t,n,e),r.add(t)}),y=x.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){if(r.forEach(function(e){M.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0){t(e);return}setTimeout(n,10)}Se.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let nt=null;function rt(e){nt&&nt(e)}function it(){ot.stop()}function at(){ot.start()}let ot=new xa;ot.setAnimationLoop(rt),typeof self<`u`&&ot.setContext(self),this.setAnimationLoop=function(e){nt=e,Je.setAnimationLoop(e),e===null?ot.stop():ot.start()},Je.addEventListener(`sessionstart`,it),Je.addEventListener(`sessionend`,at),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){console.error(`THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(C===!0)return;if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Je.enabled===!0&&Je.isPresenting===!0&&(Je.cameraAutoUpdate===!0&&Je.updateCamera(t),t=Je.getCamera()),e.isScene===!0&&e.onBeforeRender(S,e,t,E),y=Pe.get(e,x.length),y.init(t),x.push(y),he.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),fe.setFromProjectionMatrix(he,Ke,t.reversedDepth),me=this.localClippingEnabled,pe=Fe.init(this.clippingPlanes,me),v=Ne.get(e,b.length),v.init(),b.push(v),Je.enabled===!0&&Je.isPresenting===!0){let e=S.xr.getDepthSensingMesh();e!==null&&P(e,t,-1/0,S.sortObjects)}P(e,t,0,S.sortObjects),v.finish(),S.sortObjects===!0&&v.sort(se,ce),ye=Je.enabled===!1||Je.isPresenting===!1||Je.hasDepthSensing()===!1,ye&&Le.addToRenderList(v,e),this.info.render.frame++,pe===!0&&Fe.beginShadows();let n=y.state.shadowsArray;Ie.render(n,e,t),pe===!0&&Fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let r=v.opaque,i=v.transmissive;if(y.setupLights(),t.isArrayCamera){let n=t.cameras;if(i.length>0)for(let t=0,a=n.length;t<a;t++){let a=n[t];ct(r,i,e,a)}ye&&Le.render(e);for(let t=0,r=n.length;t<r;t++){let r=n[t];st(v,e,r,r.viewport)}}else i.length>0&&ct(r,i,e,t),ye&&Le.render(e),st(v,e,t);E!==null&&T===0&&(Te.updateMultisampleRenderTarget(E),Te.updateRenderTargetMipmap(E)),e.isScene===!0&&e.onAfterRender(S,e,t),We.resetDefaultState(),D=-1,ee=null,x.pop(),x.length>0?(y=x[x.length-1],pe===!0&&Fe.setGlobalState(S.clippingPlanes,y.state.camera)):y=null,b.pop(),v=b.length>0?b[b.length-1]:null};function P(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)y.pushLight(e),e.castShadow&&y.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||fe.intersectsSprite(e)){r&&_e.setFromMatrixPosition(e.matrixWorld).applyMatrix4(he);let t=Ae.update(e),i=e.material;i.visible&&v.push(e,t,i,n,_e.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||fe.intersectsObject(e))){let t=Ae.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),_e.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),_e.copy(e.boundingSphere.center)),_e.applyMatrix4(e.matrixWorld).applyMatrix4(he)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&v.push(e,t,s,n,_e.z,o)}}else i.visible&&v.push(e,t,i,n,_e.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)P(i[e],t,n,r)}function st(e,t,n,r){let i=e.opaque,a=e.transmissive,o=e.transparent;y.setupLightsView(n),pe===!0&&Fe.setGlobalState(S.clippingPlanes,n),r&&j.viewport(O.copy(r)),i.length>0&&lt(i,t,n),a.length>0&&lt(a,t,n),o.length>0&&lt(o,t,n),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function ct(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[r.id]===void 0&&(y.state.transmissionRenderTarget[r.id]=new At(1,1,{generateMipmaps:!0,type:Se.has(`EXT_color_buffer_half_float`)||Se.has(`EXT_color_buffer_float`)?g:l,minFilter:c,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_t.workingColorSpace}));let a=y.state.transmissionRenderTarget[r.id],o=r.viewport||O;a.setSize(o.z*S.transmissionResolutionScale,o.w*S.transmissionResolutionScale);let s=S.getRenderTarget(),u=S.getActiveCubeFace(),d=S.getActiveMipmapLevel();S.setRenderTarget(a),S.getClearColor(re),k=S.getClearAlpha(),k<1&&S.setClearColor(16777215,.5),S.clear(),ye&&Le.render(n);let f=S.toneMapping;S.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),y.setupLightsView(r),pe===!0&&Fe.setGlobalState(S.clippingPlanes,r),lt(e,n,r),Te.updateMultisampleRenderTarget(a),Te.updateRenderTargetMipmap(a),Se.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=a.object,s=a.geometry,c=a.material,l=a.group;if(c.side===2&&o.layers.test(r.layers)){let t=c.side;c.side=1,c.needsUpdate=!0,dt(o,n,r,s,c,l),c.side=t,c.needsUpdate=!0,e=!0}}e===!0&&(Te.updateMultisampleRenderTarget(a),Te.updateRenderTargetMipmap(a))}S.setRenderTarget(s,u,d),S.setClearColor(re,k),p!==void 0&&(r.viewport=p),S.toneMapping=f}function lt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=a.object,s=a.geometry,c=a.group,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&dt(o,t,n,s,l,c)}}function dt(e,t,n,r,i,a){e.onBeforeRender(S,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(S,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,S.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,S.renderBufferDirect(n,t,r,i,e,a),i.side=2):S.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(S,t,n,r,i,a)}function mt(e,t,n){t.isScene!==!0&&(t=ve);let r=M.get(e),i=y.state.lights,a=y.state.shadowsArray,o=i.state.version,s=je.getParameters(e,i.state,a,t,n),c=je.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial?t.environment:null,r.fog=t.fog,r.envMap=(e.isMeshStandardMaterial?De:Ee).get(e.envMap||r.environment),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Qe),l=new Map,r.programs=l);let u=l.get(c);if(u!==void 0){if(r.currentProgram===u&&r.lightsStateVersion===o)return gt(e,s),u}else s.uniforms=je.getUniforms(e),e.onBeforeCompile(s,S),u=je.acquireProgram(s,c),l.set(c,u),r.uniforms=s.uniforms;let d=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(d.clippingPlanes=Fe.uniform),gt(e,s),r.needsLights=bt(e),r.lightsStateVersion=o,r.needsLights&&(d.ambientLightColor.value=i.state.ambient,d.lightProbe.value=i.state.probe,d.directionalLights.value=i.state.directional,d.directionalLightShadows.value=i.state.directionalShadow,d.spotLights.value=i.state.spot,d.spotLightShadows.value=i.state.spotShadow,d.rectAreaLights.value=i.state.rectArea,d.ltc_1.value=i.state.rectAreaLTC1,d.ltc_2.value=i.state.rectAreaLTC2,d.pointLights.value=i.state.point,d.pointLightShadows.value=i.state.pointShadow,d.hemisphereLights.value=i.state.hemi,d.directionalShadowMap.value=i.state.directionalShadowMap,d.directionalShadowMatrix.value=i.state.directionalShadowMatrix,d.spotShadowMap.value=i.state.spotShadowMap,d.spotLightMatrix.value=i.state.spotLightMatrix,d.spotLightMap.value=i.state.spotLightMap,d.pointShadowMap.value=i.state.pointShadowMap,d.pointShadowMatrix.value=i.state.pointShadowMatrix),r.currentProgram=u,r.uniformsList=null,u}function ht(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ms.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function gt(e,t){let n=M.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function vt(e,t,n,r,i){t.isScene!==!0&&(t=ve),Te.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial?t.environment:null,s=E===null?S.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Be,c=(r.isMeshStandardMaterial?De:Ee).get(r.envMap||o),l=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,u=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),d=!!n.morphAttributes.position,f=!!n.morphAttributes.normal,p=!!n.morphAttributes.color,m=0;r.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(m=S.toneMapping);let h=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,g=h===void 0?0:h.length,_=M.get(r),v=y.state.lights;if(pe===!0&&(me===!0||e!==ee)){let t=e===ee&&r.id===D;Fe.setState(r,e,t)}let b=!1;r.version===_.__version?_.needsLights&&_.lightsStateVersion!==v.state.version?b=!0:_.outputColorSpace===s?i.isBatchedMesh&&_.batching===!1||!i.isBatchedMesh&&_.batching===!0||i.isBatchedMesh&&_.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&_.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&_.instancing===!1||!i.isInstancedMesh&&_.instancing===!0||i.isSkinnedMesh&&_.skinning===!1||!i.isSkinnedMesh&&_.skinning===!0||i.isInstancedMesh&&_.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&_.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&_.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&_.instancingMorph===!1&&i.morphTexture!==null?b=!0:_.envMap===c?r.fog===!0&&_.fog!==a||_.numClippingPlanes!==void 0&&(_.numClippingPlanes!==Fe.numPlanes||_.numIntersection!==Fe.numIntersection)?b=!0:_.vertexAlphas===l&&_.vertexTangents===u&&_.morphTargets===d&&_.morphNormals===f&&_.morphColors===p&&_.toneMapping===m?_.morphTargetsCount!==g&&(b=!0):b=!0:b=!0:b=!0:(b=!0,_.__version=r.version);let x=_.currentProgram;b===!0&&(x=mt(r,t,i));let C=!1,w=!1,T=!1,O=x.getUniforms(),te=_.uniforms;if(j.useProgram(x.program)&&(C=!0,w=!0,T=!0),r.id!==D&&(D=r.id,w=!0),C||ee!==e){j.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(A,`projectionMatrix`,e.projectionMatrix),O.setValue(A,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(A,ge.setFromMatrixPosition(e.matrixWorld)),Ce.logarithmicDepthBuffer&&O.setValue(A,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(A,`isOrthographic`,e.isOrthographicCamera===!0),ee!==e&&(ee=e,w=!0,T=!0)}if(i.isSkinnedMesh){O.setOptional(A,i,`bindMatrix`),O.setOptional(A,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(A,`boneTexture`,e.boneTexture,Te))}i.isBatchedMesh&&(O.setOptional(A,i,`batchingTexture`),O.setValue(A,`batchingTexture`,i._matricesTexture,Te),O.setOptional(A,i,`batchingIdTexture`),O.setValue(A,`batchingIdTexture`,i._indirectTexture,Te),O.setOptional(A,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(A,`batchingColorTexture`,i._colorsTexture,Te));let ne=n.morphAttributes;if((ne.position!==void 0||ne.normal!==void 0||ne.color!==void 0)&&Re.update(i,n,x),(w||_.receiveShadow!==i.receiveShadow)&&(_.receiveShadow=i.receiveShadow,O.setValue(A,`receiveShadow`,i.receiveShadow)),r.isMeshGouraudMaterial&&r.envMap!==null&&(te.envMap.value=c,te.flipEnvMap.value=c.isCubeTexture&&c.isRenderTargetTexture===!1?-1:1),r.isMeshStandardMaterial&&r.envMap===null&&t.environment!==null&&(te.envMapIntensity.value=t.environmentIntensity),w&&(O.setValue(A,`toneMappingExposure`,S.toneMappingExposure),_.needsLights&&yt(te,T),a&&r.fog===!0&&Me.refreshFogUniforms(te,a),Me.refreshMaterialUniforms(te,r,oe,ae,y.state.transmissionRenderTarget[e.id]),ms.upload(A,ht(_),te,Te)),r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ms.upload(A,ht(_),te,Te),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(A,`center`,i.center),O.setValue(A,`modelViewMatrix`,i.modelViewMatrix),O.setValue(A,`normalMatrix`,i.normalMatrix),O.setValue(A,`modelMatrix`,i.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Ge.update(n,x),Ge.bind(n,x)}}return x}function yt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function bt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(e,t,n){let r=M.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),M.get(e.texture).__webglTexture=t,M.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=M.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0};let xt=A.createFramebuffer();this.setRenderTarget=function(e,t=0,n=0){E=e,w=t,T=n;let r=!0,i=null,a=!1,o=!1;if(e){let s=M.get(e);if(s.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(A.FRAMEBUFFER,null),r=!1;else if(s.__webglFramebuffer===void 0)Te.setupRenderTarget(e);else if(s.__hasExternalTextures)Te.rebindTextures(e,M.get(e.texture).__webglTexture,M.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(s.__boundDepthTexture!==t){if(t!==null&&M.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);Te.setupDepthRenderbuffer(e)}}let c=e.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(o=!0);let l=M.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(i=Array.isArray(l[t])?l[t][n]:l[t],a=!0):i=e.samples>0&&Te.useMultisampledRTT(e)===!1?M.get(e).__webglMultisampledFramebuffer:Array.isArray(l)?l[n]:l,O.copy(e.viewport),te.copy(e.scissor),ne=e.scissorTest}else O.copy(le).multiplyScalar(oe).floor(),te.copy(ue).multiplyScalar(oe).floor(),ne=de;if(n!==0&&(i=xt),j.bindFramebuffer(A.FRAMEBUFFER,i)&&r&&j.drawBuffers(e,i),j.viewport(O),j.scissor(te),j.setScissorTest(ne),a){let r=M.get(e.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(o){let r=t;for(let t=0;t<e.textures.length;t++){let i=M.get(e.textures[t]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=M.get(e.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,t.__webglTexture,n)}D=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=M.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){j.bindFramebuffer(A.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(!Ce.textureFormatReadable(c)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!Ce.textureTypeReadable(l)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&(e.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+s),A.readPixels(t,n,r,i,Ue.convert(c),Ue.convert(l),a))}finally{let e=E===null?null:M.get(E).__webglFramebuffer;j.bindFramebuffer(A.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=M.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c)if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){j.bindFramebuffer(A.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(!Ce.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!Ce.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,d),A.bufferData(A.PIXEL_PACK_BUFFER,a.byteLength,A.STREAM_READ),e.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+s),A.readPixels(t,n,r,i,Ue.convert(l),Ue.convert(u),0);let f=E===null?null:M.get(E).__webglFramebuffer;j.bindFramebuffer(A.FRAMEBUFFER,f);let p=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await pt(A,p,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,d),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,a),A.deleteBuffer(d),A.deleteSync(p),a}else throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Te.setTexture2D(e,0),A.copyTexSubImage2D(A.TEXTURE_2D,n,0,0,o,s,i,a),j.unbindTexture()};let St=A.createFramebuffer(),Ct=A.createFramebuffer();this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=null){a===null&&(i===0?a=0:(ft(`WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels.`),a=i,i=0));let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Ue.convert(t.format),_=Ue.convert(t.type),v;t.isData3DTexture?(Te.setTexture3D(t,0),v=A.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Te.setTexture2DArray(t,0),v=A.TEXTURE_2D_ARRAY):(Te.setTexture2D(t,0),v=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,t.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,t.unpackAlignment);let y=A.getParameter(A.UNPACK_ROW_LENGTH),b=A.getParameter(A.UNPACK_IMAGE_HEIGHT),x=A.getParameter(A.UNPACK_SKIP_PIXELS),S=A.getParameter(A.UNPACK_SKIP_ROWS),C=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,h.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,h.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,l),A.pixelStorei(A.UNPACK_SKIP_ROWS,u),A.pixelStorei(A.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=M.get(e),r=M.get(t),h=M.get(n.__renderTarget),g=M.get(r.__renderTarget);j.bindFramebuffer(A.READ_FRAMEBUFFER,h.__webglFramebuffer),j.bindFramebuffer(A.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,M.get(e).__webglTexture,i,d+n),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,M.get(t).__webglTexture,a,m+n)),A.blitFramebuffer(l,u,o,s,f,p,o,s,A.DEPTH_BUFFER_BIT,A.NEAREST);j.bindFramebuffer(A.READ_FRAMEBUFFER,null),j.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||M.has(e)){let n=M.get(e),r=M.get(t);j.bindFramebuffer(A.READ_FRAMEBUFFER,St),j.bindFramebuffer(A.DRAW_FRAMEBUFFER,Ct);for(let e=0;e<c;e++)w?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,n.__webglTexture,i),T?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,r.__webglTexture,a),i===0?T?A.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):A.copyTexSubImage2D(v,a,f,p,l,u,o,s):A.blitFramebuffer(l,u,o,s,f,p,o,s,A.COLOR_BUFFER_BIT,A.NEAREST);j.bindFramebuffer(A.READ_FRAMEBUFFER,null),j.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?A.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?A.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):A.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):A.texSubImage2D(A.TEXTURE_2D,a,f,p,o,s,g,_,h);A.pixelStorei(A.UNPACK_ROW_LENGTH,y),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,b),A.pixelStorei(A.UNPACK_SKIP_PIXELS,x),A.pixelStorei(A.UNPACK_SKIP_ROWS,S),A.pixelStorei(A.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&A.generateMipmap(v),j.unbindTexture()},this.initRenderTarget=function(e){M.get(e).__webglFramebuffer===void 0&&Te.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Te.setTextureCube(e,0):e.isData3DTexture?Te.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Te.setTexture2DArray(e,0):Te.setTexture2D(e,0),j.unbindTexture()},this.resetState=function(){w=0,T=0,E=null,j.reset(),We.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ke}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}};function wc(e){return e.kind===`sound`&&typeof e.sound==`string`}function Tc(e,t){return(1/10**((e+(0-e)/t)/20))**.6}var Ec=class{player;audioContext;master;groups=new Map;factories=new Map;active=new Map;detachListeners=[];masterGain=.8;constructor(e){this.player=e,this.detachListeners=[e.addTypedEventListener(`cue`,e=>{let{cue:t}=e.detail;wc(t)&&this.start(t,0)}),e.addTypedEventListener(`cueexit`,e=>{let{cue:t}=e.detail;wc(t)&&this.stop(t.id)}),e.addTypedEventListener(`frame`,t=>{if((t.detail.reason===`seek`||t.detail.reason===`init`)&&(this.stopAll(),e.isPlaying))for(let n of e.getActiveCues(`sound`))wc(n)&&n.sustain&&this.start(n,t.detail.time-n.start)}),e.addTypedEventListener(`statechange`,t=>{if(t.detail.state!==`playing`){this.stopAll();return}for(let t of e.getActiveCues(`sound`))wc(t)&&t.sustain&&this.start(t,e.currentTime-t.start)})]}define(e,t){if(!e.trim())throw Error(`Sound names cannot be empty`);return this.factories.set(e,t),this}async unlock(){if(typeof window>`u`)return;let e=window.AudioContext??window.webkitAudioContext;if(e){if(!this.audioContext){this.audioContext=new e,this.master=this.audioContext.createGain(),this.master.gain.value=this.masterGain;let t=this.audioContext.createDynamicsCompressor();t.threshold.value=-6,t.knee.value=0,t.ratio.value=20,t.attack.value=.001,t.release.value=.12;let n=this.audioContext.createGain();n.gain.value=1/Tc(-6,20),this.master.connect(t),t.connect(n),n.connect(this.audioContext.destination)}return this.audioContext.state===`suspended`&&await this.audioContext.resume(),this.audioContext}}setMasterGain(e){return this.masterGain=Math.min(1,Math.max(0,e)),this.master&&this.audioContext&&this.master.gain.setTargetAtTime(this.masterGain,this.audioContext.currentTime,.015),this}setGroupGain(e,t){let n=this.getGroup(e);return n&&this.audioContext&&n.gain.setTargetAtTime(Math.min(2,Math.max(0,t)),this.audioContext.currentTime,.015),this}stopAll(){for(let e of[...this.active.keys()])this.stop(e)}destroy(){this.stopAll();for(let e of this.detachListeners)e();this.detachListeners=[],this.audioContext?.close(),this.audioContext=void 0,this.master=void 0,this.groups.clear()}getGroup(e=`sfx`){if(!this.audioContext||!this.master)return;let t=this.groups.get(e);if(t)return t;let n=this.audioContext.createGain();return n.connect(this.master),this.groups.set(e,n),n}start(e,t){if(this.active.has(e.id)||!this.audioContext)return;let n=this.factories.get(e.sound),r=this.getGroup(e.group);if(!n||!r)return;let i=this.audioContext.createGain();i.gain.value=e.gain??1,i.connect(r);let a=n({audioContext:this.audioContext,output:i,cue:e,offset:Math.max(0,t)}),o=a&&typeof a.stop==`function`?a:void 0;this.active.set(e.id,{handle:o,output:i})}stop(e){let t=this.active.get(e);if(t){this.active.delete(e);try{t.handle?.stop()}finally{t.output.disconnect()}}}};function Dc(e){return Math.min(1,Math.max(0,e))}var Oc=class extends Event{detail;constructor(e,t){super(e),this.detail=t}};function kc(e,t){if(!Number.isFinite(e)||e<0)throw Error(`${t} must be a finite non-negative number`)}function Ac(e,t){if(!e.id.trim())throw Error(`Timeline ids cannot be empty`);if(kc(e.start,`${e.id}.start`),kc(e.end,`${e.id}.end`),e.end<=e.start)throw Error(`${e.id}.end must be greater than start`);if(e.end>t)throw Error(`${e.id}.end exceeds the player duration`)}function jc(e,t,n){return t>=e.start&&(t<e.end||t===n&&e.end===n)}function Mc(e,t=1/0){let n=new Set;return e.map(e=>{if(Ac(e,t),n.has(e.id))throw Error(`Duplicate voice cue id: ${e.id}`);n.add(e.id);for(let t of[`kind`,`speaker`,`text`,`delivery`])if(typeof e[t]!=`string`||!e[t].trim())throw Error(`${e.id}.${t} must be a non-empty string`);return{...e}})}var Nc=class extends EventTarget{context;duration;loop;requestFrame;cancelFrame;shots=[];cues=[];activeShots=new Set;activeCueIds=new Set;frameHandle;lastFrameMs;timeValue=0;rateValue=1;stateValue=`paused`;constructor(e){if(super(),kc(e.duration,`duration`),e.duration===0)throw Error(`duration must be greater than zero`);this.context=e.context,this.duration=e.duration,this.loop=e.loop??!1,this.requestFrame=e.requestFrame??(e=>requestAnimationFrame(e)),this.cancelFrame=e.cancelFrame??(e=>cancelAnimationFrame(e)),this.setPlaybackRate(e.playbackRate??1);for(let t of e.shots??[])this.addShot(t,!1);for(let t of e.cues??[])this.addCue(t,!1);this.reconcile(0,0,`init`,!0)}get currentTime(){return this.timeValue}get playbackRate(){return this.rateValue}get state(){return this.stateValue}get isPlaying(){return this.stateValue===`playing`}addTypedEventListener(e,t,n){let r=t;return this.addEventListener(e,r,n),()=>this.removeEventListener(e,r,n)}addShot(e,t=!0){if(Ac(e,this.duration),this.shots.some(t=>t.id===e.id))throw Error(`Duplicate shot id: ${e.id}`);return this.shots.push(e),this.shots.sort((e,t)=>e.start-t.start||e.end-t.end||e.id.localeCompare(t.id)),t&&this.reconcile(this.timeValue,this.timeValue,`init`,!0),this}addCue(e,t=!0){if(Ac(e,this.duration),this.cues.some(t=>t.id===e.id))throw Error(`Duplicate cue id: ${e.id}`);return this.cues.push({...e}),this.cues.sort((e,t)=>e.start-t.start||e.end-t.end||e.id.localeCompare(t.id)),t&&this.reconcile(this.timeValue,this.timeValue,`init`,!0),this}getShots(){return this.shots}getCues(){return this.cues}getActiveCues(e){return this.cues.filter(t=>this.activeCueIds.has(t.id)&&(!e||t.kind===e))}setPlaybackRate(e){if(!Number.isFinite(e)||e<=0||e>16)throw Error(`playbackRate must be greater than 0 and no more than 16`);return this.rateValue=e,this}play(){return this.stateValue===`playing`?this:(this.timeValue>=this.duration&&this.seek(0),this.stateValue=`playing`,this.lastFrameMs=void 0,this.emit(`statechange`,{state:this.stateValue}),this.frameHandle=this.requestFrame(this.onAnimationFrame),this)}pause(){return this.frameHandle!==void 0&&this.cancelFrame(this.frameHandle),this.frameHandle=void 0,this.lastFrameMs=void 0,this.stateValue!==`paused`&&(this.stateValue=`paused`,this.emit(`statechange`,{state:this.stateValue})),this}seek(e){kc(e,`seek time`);let t=Math.min(e,this.duration),n=this.timeValue;return this.timeValue=t,this.stateValue===`ended`&&t<this.duration&&(this.stateValue=`paused`),this.reconcile(n,t,`seek`,!0),this}step(e){if(!Number.isFinite(e))throw Error(`step seconds must be finite`);this.pause();let t=this.timeValue;return this.timeValue=Math.min(this.duration,Math.max(0,t+e)),this.reconcile(t,this.timeValue,`step`,!0),this}refresh(){return this.reconcile(this.timeValue,this.timeValue,`init`,!0),this}destroy(){this.pause();let e=this.makeFrame(this.timeValue,this.timeValue,`init`);for(let t of[...this.shots].reverse())this.activeShots.has(t.id)&&t.leave?.(this.shotFrame(t,e));this.activeShots.clear(),this.activeCueIds.clear()}onAnimationFrame=e=>{if(this.stateValue!==`playing`)return;let t=this.timeValue,n=this.lastFrameMs===void 0?0:Math.max(0,Math.min(.25,(e-this.lastFrameMs)/1e3));this.lastFrameMs=e;let r=t+n*this.rateValue;if(r>=this.duration)if(this.timeValue=this.duration,this.reconcile(t,this.duration,`play`),this.loop){let t=r%this.duration,n=this.timeValue;this.timeValue=t,this.reconcile(n,t,`seek`,!0),this.lastFrameMs=e}else{this.stateValue=`ended`,this.frameHandle=void 0,this.lastFrameMs=void 0,this.emit(`statechange`,{state:this.stateValue});return}else this.timeValue=r,this.reconcile(t,r,`play`);this.frameHandle=this.requestFrame(this.onAnimationFrame)};reconcile(e,t,n,r=!1){let i=this.makeFrame(e,t,n),a=new Set(this.shots.filter(e=>jc(e,t,this.duration)).map(e=>e.id));for(let e of[...this.shots].reverse())this.activeShots.has(e.id)&&!a.has(e.id)&&e.leave?.(this.shotFrame(e,i));for(let e of this.shots)!this.activeShots.has(e.id)&&a.has(e.id)&&e.enter?.(this.shotFrame(e,i));this.activeShots.clear();for(let e of a)this.activeShots.add(e);for(let o of this.shots)a.has(o.id)&&(r||t!==e||n===`play`)&&o.update?.(this.shotFrame(o,i));let o=new Set(this.cues.filter(e=>jc(e,t,this.duration)).map(e=>e.id)),s=!1;for(let e of this.cues)this.activeCueIds.has(e.id)&&!o.has(e.id)&&(s=!0,this.emit(`cueexit`,{cue:e,frame:i}));for(let r of this.cues)!this.activeCueIds.has(r.id)&&o.has(r.id)&&(s=!0,this.emit(`cueenter`,{cue:r,frame:i})),(t>e&&r.start>=e&&r.start<t||n===`seek`&&r.fireOnSeek&&o.has(r.id))&&this.emit(`cue`,{cue:r,frame:i});this.activeCueIds.clear();for(let e of o)this.activeCueIds.add(e);(s||r)&&this.emit(`activecueschange`,{cues:this.getActiveCues(),frame:i}),this.emit(`frame`,i)}makeFrame(e,t,n){return{context:this.context,time:t,previousTime:e,delta:t-e,duration:this.duration,reason:n}}shotFrame(e,t){return{...t,shot:e,localTime:Math.max(0,t.time-e.start),progress:Dc((t.time-e.start)/(e.end-e.start))}}emit(e,t){this.dispatchEvent(new Oc(e,t))}},Pc=class{options;detachFrame;resizeObserver;onWindowResize=()=>this.resize();constructor(e){this.options=e;let t=e.renderer.domElement;e.container.contains(t)||e.container.appendChild(t),this.detachFrame=e.player.addTypedEventListener(`frame`,()=>{e.renderer.render(e.scene,this.camera())}),e.autoResize!==!1&&(typeof ResizeObserver<`u`?(this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(e.container)):typeof window<`u`&&window.addEventListener(`resize`,this.onWindowResize)),this.resize(),e.player.refresh()}resize(){let e=typeof window>`u`?1:window.innerWidth,t=typeof window>`u`?1:window.innerHeight,n=Math.max(1,this.options.container.clientWidth||e||1),r=Math.max(1,this.options.container.clientHeight||t||1),i=Math.min(this.options.maxPixelRatio??2,typeof window>`u`?1:window.devicePixelRatio||1);this.options.renderer.setPixelRatio?.(i),this.options.renderer.setSize(n,r,!1);let a=this.camera();`aspect`in a&&(a.aspect=n/r),a.updateProjectionMatrix?.()}destroy(e=!1){this.detachFrame(),this.resizeObserver?.disconnect(),typeof window<`u`&&window.removeEventListener(`resize`,this.onWindowResize),e&&this.options.renderer.dispose?.()}camera(){return typeof this.options.camera==`function`?this.options.camera():this.options.camera}};function Fc(e){let t=Math.max(0,Math.floor(e)),n=Math.floor(t/60);return`${String(n).padStart(2,`0`)}:${String(t%60).padStart(2,`0`)}`}function Ic(e){let t=e;return typeof t.speaker==`string`&&typeof t.text==`string`}function Lc(e){let t=e.container??document.body,n=document.createElement(`div`);n.className=`ab-cinematic-ui${e.className?` ${e.className}`:``}`,n.innerHTML=`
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
      <span class="ab-cinematic-time">00:00 / ${Fc(e.player.duration)}</span>
      <input class="ab-cinematic-volume" data-action="volume" type="range" min="0" max="1" step="0.01" value="0.8" aria-label="音量">
      ${e.showFullscreen===!1?``:`<button type="button" data-action="fullscreen" aria-label="全屏">⛶</button>`}
    </div>`,t.appendChild(n);let r=n.querySelector(`[data-action="play"]`),i=n.querySelector(`[data-action="seek"]`),a=n.querySelector(`[data-action="volume"]`),o=n.querySelector(`[data-action="fullscreen"]`),s=n.querySelector(`.ab-cinematic-time`),c=n.querySelector(`.ab-cinematic-subtitle`),l=async()=>{await e.audio?.unlock(),e.player.isPlaying?e.player.pause():e.player.play()},u=()=>{e.player.seek(Number(i.value))},d=()=>{e.audio?.setMasterGain(Number(a.value))},f=()=>void t.requestFullscreen?.();r.addEventListener(`click`,l),i.addEventListener(`input`,u),a.addEventListener(`input`,d),o?.addEventListener(`click`,f);let p=[e.player.addTypedEventListener(`frame`,t=>{i.value=String(t.detail.time),s.textContent=`${Fc(t.detail.time)} / ${Fc(e.player.duration)}`}),e.player.addTypedEventListener(`statechange`,e=>{r.textContent=e.detail.state===`playing`?`Ⅱ`:`▶`,r.setAttribute(`aria-label`,e.detail.state===`playing`?`暂停`:`播放`)}),e.player.addTypedEventListener(`activecueschange`,e=>{c.textContent=e.detail.cues.filter(Ic).map(e=>`【${e.speaker}】${e.text}`).join(`
`)})];return e.player.refresh(),{root:n,subtitle:c,destroy:()=>{for(let e of p)e();r.removeEventListener(`click`,l),i.removeEventListener(`input`,u),a.removeEventListener(`input`,d),o?.removeEventListener(`click`,f),n.remove()}}}var Rc=class{fade;locationTag;locationText;titleLayer;titleKicker;titleMain;titleSub;titleCredit;creditsLayer;creditsInner;scopeLayer;scopeMode;scopeSub;scopeState;scopeClock;scopeExtra;scopeTimer;scopeTimerLabel;scopeTargets;scopeStatus;scopeBrackets;startHint;bracketEls=[];constructor(){let e=e=>document.getElementById(e);this.fade=e(`fade-layer`),this.locationTag=e(`location-tag`),this.locationText=e(`location-text`),this.titleLayer=e(`title-layer`),this.titleKicker=e(`title-kicker`),this.titleMain=e(`title-main`),this.titleSub=e(`title-sub`),this.titleCredit=e(`title-credit`),this.creditsLayer=e(`credits-layer`),this.creditsInner=this.creditsLayer.querySelector(`.credits-inner`),this.scopeLayer=e(`scope-layer`),this.scopeMode=e(`scope-mode`),this.scopeSub=e(`scope-sub`),this.scopeState=e(`scope-state`),this.scopeClock=e(`scope-clock`),this.scopeExtra=e(`scope-extra`),this.scopeTimer=e(`scope-timer`),this.scopeTimerLabel=e(`scope-timer-label`),this.scopeTargets=e(`scope-targets`),this.scopeStatus=e(`scope-status`),this.scopeBrackets=e(`scope-brackets`),this.startHint=e(`start-hint`);for(let e=0;e<6;e++){let e=document.createElement(`div`);e.className=`scope-bracket`,e.innerHTML=`<i></i><i></i><i></i><i></i><b></b><em></em>`,this.scopeBrackets.appendChild(e),this.bracketEls.push(e)}}setFade(e){let t=Math.max(0,Math.min(1,e));this.fade.style.opacity=String(t),this.fade.style.display=t<=.002?`none`:`block`}setLocation(e,t){this.locationText.textContent!==e&&(this.locationText.textContent=e);let n=Math.max(0,Math.min(1,t));this.locationTag.style.opacity=String(n),this.locationTag.style.display=n<=.002?`none`:`flex`}setTitle(e){if(!e||e.opacity<=.002){this.titleLayer.style.opacity=`0`,this.titleLayer.style.display=`none`;return}this.titleLayer.style.display=`flex`,this.titleLayer.classList.toggle(`chapter`,!!e.chapter),this.titleLayer.style.opacity=String(Math.max(0,Math.min(1,e.opacity))),e.kicker!==void 0&&(this.titleKicker.textContent=e.kicker),e.main!==void 0&&(this.titleMain.textContent=e.main),e.sub!==void 0&&(this.titleSub.textContent=e.sub),e.credit!==void 0&&(this.titleCredit.textContent=e.credit)}setCredits(e,t=0){let n=Math.max(0,Math.min(1,e));this.creditsLayer.style.opacity=String(n),this.creditsLayer.style.display=n<=.002?`none`:`flex`,this.creditsInner.style.transform=`translateY(${(-t*14).toFixed(2)}px)`}setStartHint(e){this.startHint.style.opacity=e?`1`:`0`,this.startHint.style.display=e?`block`:`none`}updateScope(e){if(!e||!e.visible){this.scopeLayer.classList.remove(`active`);return}if(this.scopeLayer.classList.add(`active`),e.mode!==void 0&&(this.scopeMode.textContent=e.mode),e.sub!==void 0&&(this.scopeSub.textContent=e.sub),e.state!==void 0&&(this.scopeState.textContent=e.state),e.clock!==void 0&&(this.scopeClock.textContent=e.clock),e.extra!==void 0&&(this.scopeExtra.textContent=e.extra),this.scopeTimer.textContent=e.timer??``,this.scopeTimerLabel.textContent=e.timerLabel??``,e.status!==void 0&&(this.scopeStatus.textContent=e.status),e.targets&&e.targets.length){this.scopeTargets.classList.add(`visible`);let t=e.targets.map(e=>`<div class="scope-target-row${e.locked?` locked`:``}"><span>${e.label}</span><span>${e.status}</span></div>`).join(``);this.scopeTargets.dataset.html!==t&&(this.scopeTargets.innerHTML=t,this.scopeTargets.dataset.html=t)}else this.scopeTargets.classList.remove(`visible`);let t=e.brackets??[],n=new N,r=window.innerWidth,i=window.innerHeight;for(let e=0;e<this.bracketEls.length;e++){let a=this.bracketEls[e],o=t[e];if(!o){a.classList.remove(`visible`);continue}o.camera.updateMatrixWorld(),n.copy(o.world).project(o.camera);let s=n.z<1&&Math.abs(n.x)<1.25&&Math.abs(n.y)<1.25;if(o.visible===!1||!s){a.classList.remove(`visible`);continue}let c=(n.x*.5+.5)*r,l=(-n.y*.5+.5)*i;a.classList.add(`visible`),a.classList.toggle(`locked`,!!o.locked),a.classList.toggle(`flash`,!!o.flash);let u=o.scale??1;a.style.left=`${c.toFixed(1)}px`,a.style.top=`${l.toFixed(1)}px`,a.style.width=`${Math.round(62*u)}px`,a.style.height=`${Math.round(62*u)}px`;let d=a.children[4],f=a.children[5];d.textContent!==o.label&&(d.textContent=o.label),f.textContent!==(o.sub??``)&&(f.textContent=o.sub??``)}}},zc=Math.PI*2;function Bc(e,t,n){return Math.min(n,Math.max(t,e))}function Vc(e){return Bc(e,0,1)}function B(e,t,n){return e+(t-e)*n}function V(e,t,n){return n<=t?+(e>=n):Vc((e-t)/(n-t))}function H(e){let t=Vc(e);return t*t*(3-2*t)}function U(e){let t=Vc(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2}function Hc(e){return 1-(1-Vc(e))**3}function Uc(e,t,n,r=.4,i=.4){if(e<=t||e>=n)return 0;let a=r<=0?1:Vc((e-t)/r),o=i<=0?1:Vc((n-e)/i);return H(Math.min(a,o))}function Wc(e,t,n,r){return e<t-n||e>t+r?0:H(e<=t?(e-(t-n))/n:1-(e-t)/r)}function Gc(e,t){return(e%t+t)%t}function Kc(e,t,n=H){if(t.length===0)return 0;if(e<=t[0][0])return t[0][1];for(let r=0;r<t.length-1;r++){let[i,a]=t[r],[o,s]=t[r+1];if(e<=o)return B(a,s,o<=i?1:n((e-i)/(o-i)))}return t[t.length-1][1]}function W(e){let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function qc(e,t,n){let r=Math.imul(e,374761393)^Math.imul(t,668265263)^Math.imul(n,2147483647);return r=Math.imul(r^r>>>13,1274126177),r^=r>>>16,(r>>>0)/4294967296}function Jc(e,t,n){return qc(Math.floor(e),Math.floor(t),Math.floor(n))}function Yc(e,t,n=0){let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=a*a*(3-2*a),c=o*o*(3-2*o),l=qc(r,i,n),u=qc(r+1,i,n),d=qc(r,i+1,n),f=qc(r+1,i+1,n);return B(B(l,u,s),B(d,f,s),c)}function Xc(e,t,n,r=0){let i=Math.floor(e),a=Math.floor(t),o=Math.floor(n),s=e-i,c=t-a,l=n-o,u=s*s*(3-2*s),d=c*c*(3-2*c),f=l*l*(3-2*l),p=qc(i+r*31,a,o),m=qc(i+1+r*31,a,o),h=qc(i+r*31,a+1,o),g=qc(i+1+r*31,a+1,o),_=qc(i+r*31,a,o+1),v=qc(i+1+r*31,a,o+1),y=qc(i+r*31,a+1,o+1),b=qc(i+1+r*31,a+1,o+1),x=B(p,m,u),S=B(h,g,u),C=B(_,v,u),w=B(y,b,u);return B(B(x,S,d),B(C,w,d),f)}function Zc(e,t,n,r=4,i=0){let a=.5,o=1,s=0,c=0;for(let l=0;l<r;l++)s+=a*Xc(e*o,t*o,n*o,i+l*13),c+=a,a*=.5,o*=2.07;return s/c}function Qc(e,t,n){let r=new F(e),i=1+(n()-.5)*2*t;return r.multiplyScalar(i),r.getHex()}function $c(t,n,i,a={}){let s=document.createElement(`canvas`);s.width=t,s.height=n;let l=s.getContext(`2d`);l.imageSmoothingEnabled=!1,i(l,t,n);let u=new Ti(s);return u.colorSpace=a.colorSpace??`srgb`,u.magFilter=a.nearest===!1?o:r,u.minFilter=a.nearest===!1?c:r,u.generateMipmaps=a.nearest===!1,a.repeat&&(u.wrapS=e,u.wrapT=e,u.repeat.set(a.repeat[0],a.repeat[1])),u.needsUpdate=!0,u}var el=`"Noto Sans CJK SC", "WenQuanYi Micro Hei", "Noto Sans", sans-serif`,tl=`"Noto Serif CJK SC", "Songti SC", "Noto Serif", serif`,nl=`"Noto Sans Mono", "DejaVu Sans Mono", monospace`,rl=new jr(1,1,1),il=new Map;function al(e,t,n){return e+t.toString(16)+JSON.stringify(n)}function G(e,t={}){let n=al(`std`,e,{...t,map:t.map?t.map.uuid:void 0}),r=il.get(n);if(r)return r;let{map:i,...a}=t,o=new ki({color:e,roughness:t.roughness??.86,metalness:t.metalness??.02,...a,...i?{map:i}:{}});return il.set(n,o),o}function ol(e,t={}){return new nr({color:e,...t})}function K(e,t=2.2,n={}){return G(e,{emissive:e,emissiveIntensity:t,roughness:.5,...n})}function q(e,t,n,r,i={}){let a=new I(rl,t);return a.scale.set(n[0],n[1],n[2]),a.position.set(r[0],r[1],r[2]),i.rx&&(a.rotation.x=i.rx),i.ry&&(a.rotation.y=i.ry),i.rz&&(a.rotation.z=i.rz),a.castShadow=i.cast??!1,a.receiveShadow=i.receive??!1,i.name&&(a.name=i.name),e.add(a),a}function sl(e,t,n,r,i,a=i,o={}){let s=new N(...n),c=new N(...r),l=c.clone().sub(s),u=l.length(),d=new I(rl,t);return d.scale.set(i,u,a),d.position.copy(s).add(c).multiplyScalar(.5),d.quaternion.setFromUnitVectors(new N(0,1,0),l.normalize()),d.castShadow=o.cast??!1,d.receiveShadow=o.receive??!1,e.add(d),d}function cl(e,t,n,r,i,a={}){let o=new na(t,n,r,a.decay??2);return o.position.set(...i),o.castShadow=a.castShadow??!1,o.castShadow&&(o.shadow.mapSize.set(a.shadowSize??1024,a.shadowSize??1024),o.shadow.bias=a.bias??-.002,o.shadow.radius=3),e.add(o),o}function ll(e,t,n,r,i=[0,0,0],a={}){let o=new aa(t,n);if(o.position.set(...r),o.target.position.set(...i),e.add(o),e.add(o.target),a.castShadow){o.castShadow=!0,o.shadow.mapSize.set(a.shadowSize??2048,a.shadowSize??2048);let e=o.shadow.camera;e.left=a.left??-8,e.right=a.right??8,e.top=a.top??8,e.bottom=a.bottom??-8,e.near=a.near??.5,e.far=a.far??40,e.updateProjectionMatrix(),o.shadow.bias=a.bias??-.0015,o.shadow.radius=2.5}return o}var ul=class{mesh;specs=[];dummy=new Pn;tmpColor=new F;capacity;constructor(e,t,n){this.capacity=t,this.mesh=new li(rl,n,t),this.mesh.instanceMatrix.setUsage(Ge),this.mesh.frustumCulled=!1,this.mesh.castShadow=!1,this.mesh.receiveShadow=!1,e.add(this.mesh),this.dummy.scale.setScalar(0),this.dummy.position.set(0,-9999,0),this.dummy.updateMatrix();for(let e=0;e<t;e++)this.mesh.setMatrixAt(e,this.dummy.matrix),this.mesh.setColorAt(e,this.tmpColor.setHex(16777215));this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}add(e){if(this.specs.length>=this.capacity)return this;let t=this.specs.length;return this.specs.push(e),this.mesh.setColorAt(t,this.tmpColor.setHex(e.color)),this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0),this}addMany(e){for(let t of e)this.add(t);return this}update(e){let t=this.dummy,n=this.specs.length;for(let r=0;r<n;r++){let n=this.specs[r],i=e-n.birth,a=!0;if(n.loop){let e=n.life;i=Gc(i,e),i<0&&(i+=e)}else(i<0||i>n.life)&&(a=!1);if(!a){t.position.set(0,-9999,0),t.scale.setScalar(0),t.updateMatrix(),this.mesh.setMatrixAt(r,t.matrix);continue}let o=n.accel??[0,0,0],s=n.drag?(1-Math.exp(-n.drag*i))/n.drag:i,c=n.origin[0]+n.velocity[0]*s+.5*o[0]*i*i,l=n.origin[1]+n.velocity[1]*s+.5*o[1]*i*i,u=n.origin[2]+n.velocity[2]*s+.5*o[2]*i*i,d=Vc(i/n.life),f=n.size*(1+((n.grow??1)-1)*d),p=n.tail??.22;if(!n.loop&&p>0&&d>1-p){let e=(1-d)/p;f*=B(.15,1,e)}if(n.loop&&p>0&&d>.88){let e=(1-d)/.12;f*=B(.25,1,e)}t.position.set(c,l,u),t.rotation.set((n.spin?.[0]??0)*i,(n.spin?.[1]??0)*i,(n.spin?.[2]??0)*i),t.scale.setScalar(f),t.updateMatrix(),this.mesh.setMatrixAt(r,t.matrix)}this.mesh.instanceMatrix.needsUpdate=!0}};function dl(e=16777215,t={}){return new nr({color:e,transparent:!0,opacity:.9,depthWrite:!1,...t})}function fl(e=`rgba(255,238,200,0.95)`,t=`rgba(255,150,60,0)`){return $c(64,64,(n,r,i)=>{n.clearRect(0,0,r,i);let a=n.createRadialGradient(r/2,i/2,1,r/2,i/2,r/2);a.addColorStop(0,e),a.addColorStop(.25,e.replace(/0\.95\)$/,`0.55)`)),a.addColorStop(.6,`rgba(255,140,60,0.16)`),a.addColorStop(1,t),n.fillStyle=a,n.fillRect(0,0,r,i)})}function pl(e,t=16756832,n=.8){let r=fl(t===16756832?`rgba(255,238,200,0.95)`:`rgba(200,240,255,0.95)`,`rgba(255,150,60,0)`);return new I(new Oi(e,e),new nr({map:r,transparent:!0,opacity:n,depthWrite:!1,blending:2,color:t,side:2}))}function ml(e,t){let n=new F(e);return n.multiplyScalar(t),`#${n.getHexString()}`}function hl(e,t,n=1,r=[1,1],i=4,a=2){return $c(64,64,(r,o,s)=>{let c=W(n*101+3);r.fillStyle=t,r.fillRect(0,0,o,s);let l=s/i;for(let t=0;t<i;t++){let n=t%2==0?0:-o/a/2;for(let i=-1;i<=a;i++){let s=o/a*i+n,u=t*l,d=.82+c()*.34;r.fillStyle=ml(e,d),r.fillRect(Math.round(s)+1,Math.round(u)+1,Math.round(o/a)-2,Math.round(l)-2),c()<.5&&(r.fillStyle=ml(e,d*.78),r.fillRect(Math.round(s)+1,Math.round(u)+Math.round(l)-3,4,2)),c()<.25&&(r.fillStyle=ml(e,d*1.18),r.fillRect(Math.round(s)+3,Math.round(u)+2,3,1))}}},{repeat:r})}function gl(e,t,n=1,r=[1,1],i=6,a=!1){return $c(64,64,(r,a,o)=>{let s=W(n*211+9);r.fillStyle=e,r.fillRect(0,0,a,o);let c=o/i;for(let n=0;n<i;n++){let i=Math.round(n*c),o=.86+s()*.26;r.fillStyle=ml(e,o),r.fillRect(0,i,a,Math.round(c)),r.fillStyle=t,r.fillRect(0,i,a,1);for(let t=0;t<4;t++){let t=Math.floor(s()*a),n=i+1+Math.floor(s()*Math.max(1,c-2));r.fillStyle=ml(e,o*.82),r.fillRect(t,n,2+Math.floor(s()*8),1)}r.fillStyle=t,r.fillRect(Math.floor((.25+s()*.5)*a),i,1,Math.round(c))}},{repeat:r})}function _l(e,t,n=1,r=[1,1],i=4,a=64){return $c(a,a,(r,a,o)=>{let s=W(n*301+5);r.fillStyle=t,r.fillRect(0,0,a,o);let c=a/i,l=o/i;for(let t=0;t<i;t++)for(let n=0;n<i;n++){let i=.84+s()*.3;r.fillStyle=ml(e,i),r.fillRect(Math.round(n*c)+1,Math.round(t*l)+1,Math.max(1,Math.round(c)-2),Math.max(1,Math.round(l)-2)),s()<.35&&(r.fillStyle=ml(e,i*.8),r.fillRect(Math.round(n*c)+2,Math.round(t*l)+2,Math.round(c*.4),1))}},{repeat:r})}function vl(e,t,n=1,r=[1,1]){return $c(64,64,(r,i,a)=>{let o=W(n*401+11);r.fillStyle=e,r.fillRect(0,0,i,a);for(let n=0;n<a;n+=8){r.fillStyle=t,r.fillRect(0,n,i,2);for(let t=0;t<i;t+=8){let i=.8+o()*.4;r.fillStyle=ml(e,i),r.fillRect(t+1,n+2,6,6),r.fillStyle=ml(e,i*1.25),r.fillRect(t+2,n+2,4,1),r.fillStyle=ml(e,i*.7),r.fillRect(t+1,n+7,6,1)}}},{repeat:r})}function yl(e,t,n=1,r=[1,1]){return $c(64,64,(r,i,a)=>{let o=W(n*409+17);r.fillStyle=e,r.fillRect(0,0,i,a);for(let n=0;n<90;n++){let n=Math.floor(o()*i),s=Math.floor(o()*a),c=o()<.6?.86+o()*.16:.7+o()*.15;r.fillStyle=o()<.85?ml(e,c):t,r.globalAlpha=.45+o()*.4,r.fillRect(n,s,1+Math.floor(o()*5),1+Math.floor(o()*3))}r.globalAlpha=1,r.fillStyle=ml(t,.75);for(let e=0;e<2;e++){let e=Math.floor(o()*i),t=Math.floor(o()*a*.5);for(let n=0;n<10;n++)r.fillRect(e,t,1,2),e+=o()<.5?1:-1,t+=2}},{repeat:r})}function bl(e,t,n,r=1,i=[1,1],a=2){return $c(64,64,(i,o,s)=>{let c=W(r*503+21);i.fillStyle=e,i.fillRect(0,0,o,s);let l=o/a;for(let n=1;n<a;n++)i.fillStyle=t,i.fillRect(Math.round(n*l),0,1,s),i.fillStyle=ml(e,1.18),i.fillRect(Math.round(n*l)+1,0,1,s);i.fillStyle=n;for(let e=0;e<a;e++)for(let t=6;t<s;t+=26)i.fillRect(Math.round(e*l)+4,t,2,2),i.fillRect(Math.round((e+1)*l)-6,t,2,2);for(let t=0;t<28;t++)i.fillStyle=c()<.5?ml(e,.88):ml(e,1.08),i.globalAlpha=.45,i.fillRect(Math.floor(c()*o),Math.floor(c()*s),1+Math.floor(c()*7),1);i.globalAlpha=1},{repeat:i})}function xl(e,t,n=1,r=[1,1]){return $c(32,32,(r,i,a)=>{let o=W(n*601+3);r.fillStyle=e,r.fillRect(0,0,i,a);for(let n=0;n<a;n+=2)for(let a=n/2%2==0?0:1;a<i;a+=4)r.fillStyle=o()<.5?t:ml(e,1.08),r.fillRect(a,n,2,1);for(let t=0;t<18;t++)r.fillStyle=ml(e,.8+o()*.35),r.fillRect(Math.floor(o()*i),Math.floor(o()*a),1,1)},{repeat:r})}function Sl(e=3){return $c(64,64,(t,n,r)=>{let i=W(e*701+5);t.fillStyle=`#8f2c33`,t.fillRect(0,0,n,r);for(let e=0;e<120;e++)t.fillStyle=i()<.5?`#a83b41`:`#742229`,t.fillRect(Math.floor(i()*n),Math.floor(i()*r),2+Math.floor(i()*6),1);for(let e=0;e<16;e++){let e=Math.floor(i()*n),a=Math.floor(i()*r);for(let n=0;n<9;n++)t.fillStyle=i()<.7?`#e6c5b3`:`#c98a7c`,t.fillRect(e,a,2,1),e+=1+Math.floor(i()*3),a+=Math.floor(i()*3)-1}},{repeat:[1,1]})}function Cl(e=4){return $c(512,256,(t,n,r)=>{let i=W(e*911+3);t.fillStyle=`#02050d`,t.fillRect(0,0,n,r);for(let e=0;e<190;e++){let e=.35+i()*.65;t.fillStyle=`rgba(${200+Math.floor(i()*55)},${215+Math.floor(i()*35)},255,${e})`;let a=i()<.1?2:1;t.fillRect(Math.floor(i()*n),Math.floor(i()*r),a,a)}let a=t.getImageData(0,0,n,r),o=a.data,s=(e,t,i,a,s,c=255)=>{if(e<0||t<0||e>=n||t>=r)return;let l=(t*n+e)*4;o[l]=i,o[l+1]=a,o[l+2]=s,o[l+3]=c};for(let e=0;e<r;e++)for(let t=0;t<n;t++){let n=t-170,r=e-300,a=Math.sqrt(n*n+r*r);if(a>195)continue;if(a>190){let n=1-(a-190)/5;s(t,e,60,130,230,Math.floor(90*n));continue}let o=n/190,c=r/190,l=Math.sqrt(Math.max(0,1-o*o-c*c)),u=Math.sin(o*7.2+1.3)*Math.cos(c*5.4)+Math.sin((o+c)*11.3+.5)*.35,d=Math.sin(o*15.3+c*9.1)*Math.cos(o*8.3-c*13.7),f,p,m;d>.5?(f=226,p=236,m=240):u>.35?(f=52+i()*18,p=103+i()*22,m=78+i()*12):u>.1?(f=108+i()*18,p=104+i()*14,m=70+i()*12):(f=18+i()*10,p=64+i()*24,m=126+i()*34);let h=Bc(.44+.62*(o*.55+c*.2+l*.65),.16,1.25);s(t,e,Math.min(255,f*h),Math.min(255,p*h),Math.min(255,m*h),255)}t.putImageData(a,0,0);for(let e=0;e<18;e++){let e=40+Math.floor(i()*300),n=120+Math.floor(i()*120);t.fillStyle=`rgba(232,240,244,0.55)`,t.fillRect(e,n,18+Math.floor(i()*34),3+Math.floor(i()*4)),t.fillRect(e+8,n-4,14+Math.floor(i()*18),3)}},{nearest:!0})}var wl=class{group=new L;snow;smoke;gateLight;doorGlow;constructor(){this.group.name=`set:hutong`;let e=this.group;q(e,G(16777215,{map:_l(`#3f444b`,`#1f2329`,7,[7,18],4,64),roughness:.95}),[15,.3,36],[0,-.15,3],{receive:!0});let t=G(14411243,{roughness:.96}),n=W(101);for(let r=0;r<34;r++){let i=(r%2==0?-1:1)*(2.25+n()*1.1),a=-8+n()*25,o=.7+n()*1.3,s=.8+n()*1.8;q(e,t,[o,.06+n()*.05,s],[i,.03,a],{receive:!0})}q(e,G(3027512,{roughness:.9}),[2.2,.03,20],[0,.006,3.2],{receive:!0});for(let r=0;r<12;r++)q(e,t,[.6+n()*.8,.08+n()*.08,.4+n()*.6],[-2.4+n()*4.8,.05,-7.8+n()*1.2]);this.buildSideBuilding(e,-1,-2.85,4.4,25,5),this.buildSideBuilding(e,1,3,3.9,25,9),this.addWindow(e,-2.82,2.25,6.3,1.05,1.15,!0,`x`,1),this.addWindow(e,-2.82,2.25,-1.6,.95,1.05,!0,`x`,1),this.addWindow(e,2.98,2.25,8.4,1,1.1,!1,`x`,-1),this.addWindow(e,2.98,2.25,1.2,1,1,!0,`x`,-1),this.addWindow(e,2.98,2.25,-4.4,.9,1,!1,`x`,-1),this.buildGatehouse(e),this.buildTree(e,-2.55,0,8.6,3.4,21),this.buildTree(e,2.65,0,4,2.9,33),this.buildTree(e,2.7,0,-5.6,3.1,41);let r=G(3551789,{roughness:.8});q(e,r,[.62,.8,.62],[-2.75,.4,3.4],{cast:!0}),q(e,r,[.74,.18,.74],[-2.75,.86,3.4]),q(e,t,[.64,.08,.64],[-2.75,.98,3.4]),q(e,r,[.56,.72,.56],[-2.78,.36,2.55],{cast:!0}),q(e,t,[.58,.07,.58],[-2.78,.74,2.55]);let i=G(4864555,{roughness:.9});q(e,i,[.8,.7,.8],[2.7,.35,9.6],{cast:!0}),q(e,i,[.6,.5,.6],[2.72,.95,9.55],{cast:!0}),q(e,t,[.62,.06,.62],[2.72,1.23,9.55]),ll(e,7312329,1.55,[-9,13,7],[0,1.4,0]);let a=new qi(3821679,855316,.82);e.add(a),this.gateLight=cl(e,16754259,75,22,[0,2.7,-6.7],{decay:2}),cl(e,16747327,22,8,[-1.75,2.55,-8.35],{decay:2}),cl(e,16747327,22,8,[1.75,2.55,-8.35],{decay:2}),cl(e,16757086,15,8,[-2.25,2.25,6.3],{decay:2}),cl(e,16757086,14,8,[2.4,2.25,1.2],{decay:2}),this.snow=new ul(e,150,dl(15134453,{opacity:.82}));for(let e=0;e<150;e++){let t=W(9e3+e*7);this.snow.add({origin:[-5.5+t()*11,.4+t()*8.5,-9+t()*24],velocity:[-.18+t()*.36,-.42-t()*.36,-.1+t()*.2],birth:t()*9,life:7+t()*5,size:.02+t()*.03,color:t()<.2?13359332:15660023,loop:!0,tail:.08,spin:[t()*2,t()*2,t()*2]})}this.smoke=new ul(e,26,dl(9148067,{opacity:.2}));for(let e=0;e<26;e++){let t=W(5200+e*11);this.smoke.add({origin:[3.85+(t()-.5)*.25,5.15+t()*1.2,-2.4+(t()-.5)*.3],velocity:[-.34-t()*.2,.32+t()*.24,.08*(t()-.5)],accel:[-.04,.02,0],birth:t()*8,life:7.5+t()*2.5,size:.28+t()*.4,grow:2.4,color:t()<.5?9148067:7371915,loop:!0,tail:.4,spin:[t()*.3,t()*.4,t()*.2]})}q(e,G(4934217,{roughness:.9}),[.55,1,.55],[3.85,4.65,-2.4]),q(e,t,[.65,.08,.65],[3.85,5.18,-2.4]),this.doorGlow=q(e,K(16754255,2.3),[2.15,.035,.05],[0,.04,-9.1]),this.gateLight.intensity=75}buildSideBuilding(e,t,n,r,i,a){let o=2.4,s=n+o/2*t;q(e,G(16777215,{map:hl(`#5a5b5d`,`#33363a`,a,[5,2.1],6,2),roughness:.95}),[o,r,i],[s,r/2,2],{cast:!0,receive:!0}),q(e,G(3882563,{roughness:.95}),[.14,.65,i],[n+t*.02,.325,2],{receive:!0});let c=G(16777215,{map:vl(`#3b4048`,`#1d2025`,a+4,[4,16]),roughness:.9}),l=q(e,c,[3.4,.26,i+.6],[s-t*.2,r+.28,2],{cast:!0});l.rotation.z=t*.2;let u=q(e,c,[1.9,.24,i+.4],[s+t*.35,r+.9,2],{cast:!0});u.rotation.z=-t*.26,q(e,G(2830133,{roughness:.9}),[.26,.22,i+.5],[s+t*.78,r+1.28,2]);let d=G(14542830,{roughness:.96}),f=W(a*3+1);for(let n=0;n<15;n++){let i=-10+n*1.7+f()*.4;q(e,d,[.55+f()*.35,.07,1.1+f()*.7],[s-t*.45,r+.47,i]),n%2==0&&q(e,d,[.42+f()*.25,.06,.8+f()*.6],[s+t*.52,r+1,i+.4])}q(e,d,[.32,.09,i-1.2],[s+t*.78,r+1.42,2]),q(e,G(3811871,{roughness:.9}),[.16,.2,i+.2],[n+t*.04,r-.08,2],{cast:!0}),q(e,G(2501166,{roughness:.7,metalness:.3}),[.09,r-.3,.09],[n+t*.1,(r-.3)/2+.1,-5.2]),q(e,G(2501166,{roughness:.7,metalness:.3}),[.09,r-.3,.09],[n+t*.1,(r-.3)/2+.1,5])}addWindow(e,t,n,r,i,a,o,s,c){let l=G(3089177,{roughness:.85});q(e,l,s===`x`?[.1,a+.18,i+.18]:[i+.18,a+.18,.1],[t,n,r]);let u=o?K(16757596,1.55,{roughness:.5}):G(1713201,{roughness:.25,metalness:.4});s===`x`?(q(e,u,[.04,a,i],[t+c*.07,n,r]),q(e,l,[.05,a,.045],[t+c*.095,n,r]),q(e,l,[.05,.045,i],[t+c*.095,n,r]),q(e,l,[.08,a+.08,.06],[t+c*.06,n,r-i/2+.03]),q(e,l,[.08,a+.08,.06],[t+c*.06,n,r+i/2-.03]),q(e,G(14411243,{roughness:.96}),[.2,.05,i+.24],[t+c*.12,n-a/2-.08,r])):(q(e,u,[i,a,.04],[t,n,r+c*.07]),q(e,l,[.045,a,.05],[t,n,r+c*.095]),q(e,l,[i,.045,.05],[t,n,r+c*.095])),o&&s===`x`&&Tl(r)%2==0&&q(e,G(8007458,{roughness:.9}),[.02,.34,.42],[t+c*.11,n-.2,r+.1])}buildGatehouse(e){let t=-9.8,n=G(16777215,{map:hl(`#56575a`,`#303338`,71,[3,2],6,2),roughness:.95});q(e,n,[3.7,4.3,1.1],[-3.1,2.15,t],{cast:!0,receive:!0}),q(e,n,[3.7,4.3,1.1],[3.1,2.15,t],{cast:!0,receive:!0}),q(e,n,[2.5,1.3,1.1],[0,3.65,t],{cast:!0,receive:!0}),q(e,G(4014149,{roughness:.95}),[10.2,.45,1.25],[0,.225,t],{receive:!0});let r=G(8200217,{roughness:.72}),i=G(5444623,{roughness:.8});q(e,r,[1.12,2.86,.15],[-.58,1.43,-9.38],{cast:!0}),q(e,r,[1.12,2.86,.15],[.58,1.43,-9.38],{cast:!0}),q(e,i,[2.38,.14,.22],[0,2.92,-9.38]),q(e,i,[.12,2.92,.22],[0,1.46,-9.38]);let a=G(12819022,{roughness:.35,metalness:.7});for(let t of[-1,1]){for(let n=0;n<5;n++)for(let r=0;r<3;r++)q(e,a,[.075,.075,.05],[t*(.3+r*.27),.52+n*.5,-9.290000000000001]);q(e,a,[.18,.18,.06],[t*.17,1.38,-9.290000000000001])}q(e,G(6184800,{roughness:.9}),[2.7,.18,.85],[0,.09,-8.55],{receive:!0}),q(e,G(5066578,{roughness:.9}),[3.3,.12,.65],[0,.06,-7.8500000000000005],{receive:!0});let o=G(3613978,{roughness:.8});q(e,o,[.2,3,.34],[-1.25,1.5,-9.360000000000001],{cast:!0}),q(e,o,[.2,3,.34],[1.25,1.5,-9.360000000000001],{cast:!0}),q(e,o,[2.7,.22,.34],[0,3.03,-9.360000000000001],{cast:!0}),q(e,G(5593181,{roughness:.9}),[.5,.55,.5],[-1.62,.28,-8.600000000000001],{cast:!0}),q(e,G(5593181,{roughness:.9}),[.5,.55,.5],[1.62,.28,-8.600000000000001],{cast:!0});let s=G(16777215,{map:vl(`#333840`,`#181b20`,73,[5,2]),roughness:.88}),c=q(e,s,[11.2,.28,2.5],[0,4.72,-9.520000000000001],{cast:!0});c.rotation.x=.16;let l=q(e,s,[10.6,.3,1.7],[0,5.25,-9.950000000000001],{cast:!0});l.rotation.x=-.2,q(e,G(2435890,{roughness:.85}),[10.9,.22,.3],[0,5.63,-10.15]),q(e,G(2435890,{roughness:.85}),[.55,.32,1.5],[-5.3,5.02,-9.55],{rz:-.3}),q(e,G(2435890,{roughness:.85}),[.55,.32,1.5],[5.3,5.02,-9.55],{rz:.3});let u=G(14542830,{roughness:.96});for(let t=0;t<9;t++)q(e,u,[.95+t%3*.12,.09,.85],[-4.3+t*1.08,5.42,-9.850000000000001]),t%2==0&&q(e,u,[.8,.07,.6],[-4+t*1.1,4.96,-9.08]);q(e,u,[10.3,.1,.36],[0,5.78,-10.15]);let d=$c(256,96,(e,t,n)=>{e.fillStyle=`#16110d`,e.fillRect(0,0,t,n),e.strokeStyle=`#8a6731`,e.lineWidth=5,e.strokeRect(5,5,t-10,n-10),e.fillStyle=`#e3bc72`,e.font=`700 54px ${tl}`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`听 石 斋`,t/2,n/2+3)});q(e,G(2759184,{roughness:.85}),[1.95,.76,.1],[0,3.72,-9.200000000000001],{cast:!0});let f=new I(new Oi(1.8,.66),new ki({map:d,roughness:.65,metalness:.1,emissive:16777215,emissiveMap:d,emissiveIntensity:.22}));f.position.set(0,3.72,-9.14),e.add(f);let p=K(16738858,2.6,{roughness:.55}),m=G(3021842,{roughness:.7});for(let t of[-1.7,1.7])q(e,m,[.04,.5,.04],[t,3.5,-8.540000000000001]),q(e,p,[.34,.42,.34],[t,3.12,-8.540000000000001],{cast:!1}),q(e,m,[.4,.07,.4],[t,3.36,-8.540000000000001]),q(e,m,[.4,.07,.4],[t,2.88,-8.540000000000001]),q(e,G(12732964,{roughness:.8}),[.06,.32,.06],[t,2.7,-8.540000000000001]);q(e,K(16757596,2.2),[2.25,.035,.04],[0,.045,-9.290000000000001])}buildTree(e,t,n,r,i,a){let o=W(a*19+3),s=G(2892315,{roughness:.95}),c=G(14214122,{roughness:.96}),l=n,u=t,d=r,f=.28;for(let t=0;t<4;t++){let t=i/4;q(e,s,[f,t,f],[u,l+t/2,d],{cast:!0}),u+=(o()-.5)*.16,d+=(o()-.5)*.12,l+=t,f*=.82}for(let a=0;a<7;a++){let l=o()*Math.PI*2,u=.7+o()*1,d=n+i*(.48+a*.06),f=t+(o()-.5)*.25,p=r+(o()-.5)*.2,m=f+Math.cos(l)*u,h=p+Math.sin(l)*u*.7,g=d+.35+o()*.55,_=q(e,s,[.12,u,.12],[(f+m)/2,(d+g)/2,(p+h)/2],{cast:!0});_.rotation.z=Math.atan2(m-f,g-d)*-1,_.rotation.x=Math.atan2(h-p,g-d),o()<.72&&q(e,c,[.24+o()*.2,.06,.16+o()*.1],[f+(m-f)*.55,d+(g-d)*.55+.12,p+(h-p)*.55],{rz:_.rotation.z,rx:_.rotation.x})}}update(e){this.snow.update(e),this.smoke.update(e),this.gateLight.intensity=72+Math.sin(e*2.1)*3+Math.sin(e*5.3)*1.5}};function Tl(e){return Math.round(Math.abs(e)*7+3)}var El=1.8/32,Dl=1.8,Ol={classic:4,slim:3};function kl(e=`classic`){let t=Ol[e],n=4+t/2;return{head:{size:[8,8,8],pivot:[0,24,0],offset:[0,4,0],uv:[0,0],inflate:.5},torso:{size:[8,12,4],pivot:[0,12,0],offset:[0,6,0],uv:[16,16],inflate:.25},armR:{size:[t,12,4],pivot:[-5,22,0],offset:[-(n-5),-4,0],uv:[40,16],inflate:.25},armL:{size:[t,12,4],pivot:[5,22,0],offset:[n-5,-4,0],uv:[32,48],inflate:.25},legR:{size:[4,12,4],pivot:[-1.9,12,0],offset:[0,-6,0],uv:[0,16],inflate:.25},legL:{size:[4,12,4],pivot:[1.9,12,0],offset:[0,-6,0],uv:[16,48],inflate:.25}}}var Al=[`head`,`torso`,`armR`,`armL`,`legR`,`legL`];function jl(e){let[t,n,r]=e.size,[i,a]=e.uv;return{top:{x:i+r,y:a,w:t,h:r},bottom:{x:i+r+t,y:a,w:t,h:r},right:{x:i,y:a+r,w:r,h:n},front:{x:i+r,y:a+r,w:t,h:n},left:{x:i+r+t,y:a+r,w:r,h:n},back:{x:i+r+t+r,y:a+r,w:t,h:n}}}function Ml(e=`classic`){let t=kl(e);return Object.fromEntries(Object.entries(t).map(([e,t])=>[e,jl(t)]))}var Nl=[`front`,`back`,`left`,`right`,`top`,`bottom`];function Pl(e){return e===`all`?Nl:Array.isArray(e)?e:[e]}function Fl(e){let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Il(e,t={}){let n=document.createElement(`canvas`);n.width=64,n.height=64;let i=n.getContext(`2d`,{willReadFrequently:!0});i.imageSmoothingEnabled=!1;let a=Ml(t.arm??`classic`),o={ctx:i,fill(e,t,n){for(let r of Pl(t)){let t=a[e][r];i.fillStyle=n,i.fillRect(t.x,t.y,t.w,t.h)}return o},rect(e,t,n,r,s,c,l){let u=a[e][t];return i.fillStyle=l,i.fillRect(u.x+n,u.y+r,s,c),o},px(e,t,n,r,i){return o.rect(e,t,n,r,1,1,i)},erase(e,t,n,r,s,c){let l=a[e][t];return i.clearRect(l.x+n,l.y+r,s,c),o},grain(e,t,n,r=1){for(let o of Pl(t)){let t=a[e][o],s=Fl(r+t.x*131+t.y*977),c=i.getImageData(t.x,t.y,t.w,t.h);for(let e=0;e<c.data.length;e+=4){if(c.data[e+3]===0)continue;let t=1+(s()-.5)*2*n;c.data[e]=Math.max(0,Math.min(255,c.data[e]*t)),c.data[e+1]=Math.max(0,Math.min(255,c.data[e+1]*t)),c.data[e+2]=Math.max(0,Math.min(255,c.data[e+2]*t))}i.putImageData(c,t.x,t.y)}return o},clear(e,t=`all`){for(let n of Pl(t)){let t=a[e][n];i.clearRect(t.x,t.y,t.w,t.h)}return o}};(t.transparent??!1)||(i.fillStyle=`#ffffff`,i.fillRect(0,0,64,64)),e(o);let s=new Ti(n);s.magFilter=r,s.minFilter=r,s.generateMipmaps=!1,s.flipY=!1,s.colorSpace=ze;let c={canvas:n,texture:s,repaint(e){return i.clearRect(0,0,64,64),(t.transparent??!1)||(i.fillStyle=`#ffffff`,i.fillRect(0,0,64,64)),e(o),s.needsUpdate=!0,c}};return c}var Ll=[`left`,`right`,`top`,`bottom`,`front`,`back`];function Rl(e,t,n){let r=jl(kl(n)[t]),i=e.attributes.uv;Ll.forEach((e,t)=>{let n=r[e],a=n.x/64,o=(n.x+n.w)/64,s=n.y/64,c=(n.y+n.h)/64,l=t*4;i.setXY(l+0,a,s),i.setXY(l+1,o,s),i.setXY(l+2,a,c),i.setXY(l+3,o,c)}),i.needsUpdate=!0}function zl(e){let t=e.arm??`classic`,n=kl(t),r=e.castShadow??!0,i=new ki({map:e.body,roughness:1,metalness:0}),a=new ki({map:e.clothes??null,roughness:1,metalness:0,transparent:!0,alphaTest:.5}),o=new L;o.name=`block-figure`;let s=new L;s.name=`joint:hips`,s.position.set(0,n.torso.pivot[1],0),o.add(s);let c={hips:s},l={},u={},d=[],f={head:`neck`,torso:`hips`,armR:`armR`,armL:`armL`,legR:`legR`,legL:`legL`};for(let e of[`neck`,`armR`,`armL`,`legR`,`legL`]){let t=e===`neck`?n.head:n[e],r=new L;r.name=`joint:${e}`,r.position.set(t.pivot[0],t.pivot[1]-n.torso.pivot[1],t.pivot[2]),s.add(r),c[e]=r}for(let o of Al){let s=n[o],p=c[f[o]],m=new jr(...s.size);Rl(m,o,t),d.push(m);let h=new I(m,i);h.name=`part:${o}`,h.position.set(...s.offset),h.castShadow=r,h.receiveShadow=r,p.add(h),l[o]=h;let g=new jr(s.size[0]+s.inflate*2,s.size[1]+s.inflate*2,s.size[2]+s.inflate*2);Rl(g,o,t),d.push(g);let _=new I(g,a);_.name=`clothes:${o}`,_.position.set(...s.offset),_.castShadow=r,_.visible=!!e.clothes,p.add(_),u[o]=_}let p={},m=[[`handR`,`armR`,[n.armR.offset[0],-9.5,0],Math.PI/2],[`handL`,`armL`,[n.armL.offset[0],-9.5,0],Math.PI/2],[`head`,`neck`,[0,8,0],0],[`back`,`hips`,[0,6,-2],0],[`hipR`,`hips`,[-4.5,2,0],0],[`hipL`,`hips`,[4.5,2,0],0]];for(let[e,t,n,r]of m){let i=new L;i.name=`anchor:${e}`,i.position.set(...n),i.rotation.x=r,c[t].add(i),p[e]=i}let h={root:o,joints:c,anchors:p,parts:l,clothing:u,arm:t,setBody(e){i.map=e,i.needsUpdate=!0},setClothes(e){a.map=e,a.needsUpdate=!0,h.showClothes(!!e)},setHeight(e){o.scale.setScalar(El*e/Dl)},showClothes(e){for(let t of Al)u[t].visible=e},dispose(){for(let e of d)e.dispose();i.dispose(),a.dispose()}};return h.setHeight(e.heightM??1.8),h}var Bl=[`hips`,`neck`,`armR`,`armL`,`legR`,`legL`];function J(e,t){for(let n of Bl){let r=t[n];e.joints[n].rotation.set(...r??[0,0,0])}e.joints.hips.position.y=12+(t.lift??0)}function Vl(e,t,n){let r={};for(let i of Bl){let a=e[i]??[0,0,0],o=t[i]??[0,0,0];r[i]=[a[0]+(o[0]-a[0])*n,a[1]+(o[1]-a[1])*n,a[2]+(o[2]-a[2])*n]}return r.lift=(e.lift??0)+((t.lift??0)-(e.lift??0))*n,r}function Hl(e,t=1.4){let n=e*t*Math.PI*2,r=Math.sin(n);return{hips:[0,Math.sin(n)*.04,0],neck:[Math.abs(Math.cos(n))*-.03,0,0],armR:[r*.62,0,.06],armL:[-r*.62,0,-.06],legR:[-r*.58,0,0],legL:[r*.58,0,0],lift:Math.abs(Math.cos(n))*.35-.2}}function Ul(e){let t=Math.sin(e*.5);return{hips:[-.2+t*.06,Math.sin(e*.31)*.18,Math.cos(e*.43)*.05],neck:[.16+Math.sin(e*.6+1)*.08,Math.sin(e*.4)*.14,0],armR:[-.95+Math.sin(e*.7)*.18,0,.3+t*.08],armL:[-.62+Math.sin(e*.62+2)*.18,0,-.46-t*.08],legR:[-.55+Math.sin(e*.55)*.12,0,.12],legL:[-.26+Math.sin(e*.51+1.7)*.12,0,-.14],lift:t*.5}}var Wl=[{dir:[1,0,0],corners:[[1,0,1],[1,0,0],[1,1,0],[1,1,1]]},{dir:[-1,0,0],corners:[[0,0,0],[0,0,1],[0,1,1],[0,1,0]]},{dir:[0,1,0],corners:[[0,1,1],[1,1,1],[1,1,0],[0,1,0]]},{dir:[0,-1,0],corners:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]},{dir:[0,0,1],corners:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]},{dir:[0,0,-1],corners:[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]}];function Gl(e,t={}){let[n,r,i]=e.size,a=t.voxel??1,o=t.anchor??`center`,s=o===`center`?-n/2:0,c=o===`center`?-r/2:0,l=o===`center`?-i/2:0,u=Array(n*r*i),d=(e,t,r)=>(t*i+r)*n+e;for(let t=0;t<r;t++)for(let r=0;r<i;r++)for(let i=0;i<n;i++)u[d(i,t,r)]=e.at(i,t,r);let f=(e,t,a)=>e>=0&&t>=0&&a>=0&&e<n&&t<r&&a<i&&u[d(e,t,a)]!==null,p=[],m=[],h=[],g=[],_=new F;for(let e=0;e<r;e++)for(let t=0;t<i;t++)for(let r=0;r<n;r++){let n=u[d(r,e,t)];if(n!=null){_.setHex(n);for(let n of Wl){if(f(r+n.dir[0],e+n.dir[1],t+n.dir[2]))continue;let i=p.length/3;for(let[i,o,u]of n.corners)p.push((r+i+s)*a,(e+o+c)*a,(t+u+l)*a),m.push(n.dir[0],n.dir[1],n.dir[2]),h.push(_.r,_.g,_.b);g.push(i,i+1,i+2,i,i+2,i+3)}}}let v=new _r;return v.setAttribute(`position`,new lr(p,3)),v.setAttribute(`normal`,new lr(m,3)),v.setAttribute(`color`,new lr(h,3)),v.setIndex(g),v.computeBoundingSphere(),v}function Kl(e={}){return new ki({vertexColors:!0,roughness:1,metalness:0,...e})}function ql(e,t,n={}){let r=Math.ceil(e)*2,i=r/2;return Gl({size:[r,r,r],at(n,r,a){let o=n+.5-i,s=r+.5-i,c=a+.5-i,l=Math.sqrt(o*o+s*s+c*c);return l>e?null:typeof t==`function`?t(n,r,a,l/e):t}},n)}function Jl(e){let{layers:t,palette:n,axis:r=`x`}=e;if(t.length===0)throw Error(`voxelModel needs at least one slice`);let i=t[0].length,a=t[0][0]?.length??0;for(let e of t){if(e.length!==i)throw Error(`every slice needs the same row count`);for(let t of e)if(t.length!==a)throw Error(`every row needs the same length`)}let o=(e,r,i)=>{let a=t[e][r][i],o=n[a];return o===void 0?null:o};return Gl({size:r===`x`?[t.length,i,a]:r===`z`?[a,i,t.length]:[a,t.length,i],at(e,t,n){return r===`x`?o(e,i-1-t,n):r===`z`?o(n,i-1-t,e):o(t,n,e)}},e)}var Yl=class e{cells=new Map;minX=1/0;minY=1/0;minZ=1/0;maxX=-1/0;maxY=-1/0;maxZ=-1/0;static key(e,t,n){return`${e},${t},${n}`}set(t,n,r,i){let a=e.key(t,n,r);return i===null?(this.cells.delete(a),this):(this.cells.set(a,i),t<this.minX&&(this.minX=t),n<this.minY&&(this.minY=n),r<this.minZ&&(this.minZ=r),t>this.maxX&&(this.maxX=t),n>this.maxY&&(this.maxY=n),r>this.maxZ&&(this.maxZ=r),this)}box(e,t,n,r,i,a,o){let s=Math.min(e,r),c=Math.max(e,r),l=Math.min(t,i),u=Math.max(t,i),d=Math.min(n,a),f=Math.max(n,a);for(let e=s;e<=c;e++)for(let t=l;t<=u;t++)for(let n=d;n<=f;n++)this.set(e,t,n,typeof o==`function`?o(e,t,n):o);return this}clearBox(t,n,r,i,a,o){for(let s=Math.min(t,i);s<=Math.max(t,i);s++)for(let t=Math.min(n,a);t<=Math.max(n,a);t++)for(let n=Math.min(r,o);n<=Math.max(r,o);n++)this.cells.delete(e.key(s,t,n));return this}get count(){return this.cells.size}build(t=1,n={}){if(this.cells.size===0)return new _r;let r=this.maxX-this.minX+1,i=this.maxY-this.minY+1,a=this.maxZ-this.minZ+1,o=this.minX,s=this.minY,c=this.minZ,l=this.cells;return Gl({size:[r,i,a],at(t,n,r){return l.get(e.key(t+o,n+s,r+c))??null}},{voxel:t,anchor:n.anchor??`center`})}buildMesh(e=1,t,n={}){let r=new I(this.build(e,n),t??Kl({roughness:.9,metalness:.02}));return r.castShadow=!1,r.receiveShadow=!1,r}};function Xl(e,t=3,n=1){let r=W(e*977+13),i=Math.ceil(t)*3+1,a=i/2;return Gl({size:[i,i,i],at(n,i,o){let s=n+.5-a,c=i+.5-a,l=o+.5-a,u=Math.sqrt(s*s+c*c+l*l)/t;if(u>.94+(.16*Math.sin(n*1.7+e)+.13*Math.cos(i*1.9+e*.7)+.12*Math.sin(o*2.3+e*.3))||u>.72&&r()<.22||u<.55)return null;let d=r(),f;f=d<.08?10130312:d<.14?10645581:d<.36?2762018:d<.62?4405551:d<.82?5720895:6641223;let p=.86+Jc(n+e,i,o+e*2)*.32;return Qc(f,.08,()=>(p-.86)/.32)}},{voxel:n,anchor:`center`})}function Zl(e={}){return Kl({roughness:.74,metalness:.28,...e})}function Ql(e=7,t=3,n=1){let r=new Yl,i=W(n*131+7),a=Math.floor(t/2);for(let n=0;n<e;n++)for(let o=-a;o<=a;o++)for(let s=-a;s<=a;s++){if(Math.abs(o)===a&&Math.abs(s)===a&&t>=3)continue;let c=i(),l=c<.12?9603966:c<.35?2893604:c<.68?4602931:5918017;(n!==0&&n!==e-1||Math.abs(o)+Math.abs(s)!==a+ +(t>2))&&r.set(o,s,n,l)}return r.build(1,{anchor:`center`})}var $l={zhang:{skin:`#c39470`,shade:`#a57757`,rosy:`#b88362`,hair:`#1b1d21`,hairDark:`#101216`,brow:`#3a2a22`,eye:`#1b1613`,lip:`#5f3a32`,hairline:`short`,smile:.1,age:.3,stern:!1},collector:{skin:`#d4a27d`,shade:`#b2805f`,rosy:`#cb8b77`,hair:`#9b9a95`,hairDark:`#6f6f6c`,brow:`#797874`,eye:`#2b211a`,lip:`#9a5a4e`,hairline:`short`,smile:.9,age:.6},chang:{skin:`#bd8c69`,shade:`#9e7052`,rosy:`#ad7661`,hair:`#c9c8c1`,hairDark:`#96958f`,brow:`#676661`,eye:`#231a14`,lip:`#825046`,hairline:`receding`,smile:.05,age:.85,stern:!0},targetA:{skin:`#c69470`,shade:`#a47758`,rosy:`#b77d66`,hair:`#b9b7b0`,hairDark:`#85847f`,brow:`#7c7b76`,eye:`#221a15`,lip:`#895247`,hairline:`receding`,glasses:!0,smile:.15,age:.85},targetB:{skin:`#b98663`,shade:`#986a4e`,rosy:`#ad735d`,hair:`#3e3f42`,hairDark:`#25262a`,brow:`#222327`,eye:`#1d1612`,lip:`#7c4a42`,hairline:`short`,facialHair:`mustache`,smile:0,age:.7,faceWidth:`broad`,stern:!0},targetC:{skin:`#c99874`,shade:`#a77759`,rosy:`#bb7f66`,hair:`#24252a`,hairDark:`#14151a`,brow:`#18191d`,eye:`#1c1511`,lip:`#844c43`,hairline:`short`,facialHair:`beard`,smile:.08,age:.5,stern:!0},officerA:{skin:`#c79672`,shade:`#a67859`,rosy:`#ba7e64`,hair:`#1b1c20`,hairDark:`#101115`,brow:`#18191d`,eye:`#1f1713`,lip:`#8c5046`,hairline:`short`,smile:.1,age:.2},officerB:{skin:`#d7a986`,shade:`#b48668`,rosy:`#c78e77`,hair:`#2e2622`,hairDark:`#1b1614`,brow:`#241c18`,eye:`#241a14`,lip:`#9b5c50`,hairline:`full`,smile:.35,age:.15},officerC:{skin:`#b98563`,shade:`#966a4f`,rosy:`#aa715b`,hair:`#17181b`,hairDark:`#0c0d10`,brow:`#121317`,eye:`#1b1310`,lip:`#7e4a41`,hairline:`full`,smile:.2,age:.3},officerD:{skin:`#cfa07d`,shade:`#ad7f61`,rosy:`#c28670`,hair:`#4a3a30`,hairDark:`#2c221b`,brow:`#33261f`,eye:`#201711`,lip:`#915549`,hairline:`full`,smile:.3,age:.2},officerE:{skin:`#c18e6c`,shade:`#9f7054`,rosy:`#b37660`,hair:`#232327`,hairDark:`#141418`,brow:`#1a1a1e`,eye:`#1d1512`,lip:`#864c43`,hairline:`short`,smile:.25,age:.35}};function eu(e,t){e.fill(`head`,`all`,t.skin),e.fill(`head`,`top`,t.hair),e.grain(`head`,`top`,.08,3);let n=t.hairline===`receding`?2:4;for(let r=0;r<n;r++)e.rect(`head`,`back`,0,r,8,1,t.hair);for(let r=0;r<n;r++)e.rect(`head`,`left`,0,r,8,1,t.hair),e.rect(`head`,`right`,0,r,8,1,t.hair);e.rect(`head`,`left`,3,4,2,2,t.shade),e.rect(`head`,`right`,3,4,2,2,t.shade);let r=t.hairline??`short`;r===`receding`?(e.rect(`head`,`front`,0,0,8,1,t.hair),e.rect(`head`,`front`,0,1,1,3,t.hair),e.rect(`head`,`front`,7,1,1,3,t.hair),e.rect(`head`,`front`,1,1,1,1,t.hairDark),e.rect(`head`,`front`,6,1,1,1,t.hairDark)):(e.rect(`head`,`front`,0,0,8,2,t.hair),e.rect(`head`,`front`,0,2,1,1,t.hair),e.rect(`head`,`front`,7,2,1,1,t.hair),r===`full`&&(e.rect(`head`,`front`,1,2,1,1,t.hairDark),e.rect(`head`,`front`,6,2,1,1,t.hairDark))),e.px(`head`,`front`,2,0,t.hairDark),e.px(`head`,`front`,5,1,t.hairDark),(t.age??0)>.45&&e.rect(`head`,`front`,2,2,4,1,t.shade),t.glasses?(e.rect(`head`,`front`,0,2,1,2,`#26262a`),e.rect(`head`,`front`,3,2,2,1,`#26262a`),e.rect(`head`,`front`,7,2,1,2,`#26262a`),e.px(`head`,`front`,1,2,`#3b3b40`),e.px(`head`,`front`,6,2,`#3b3b40`)):(e.rect(`head`,`front`,1,2,2,1,t.brow),e.rect(`head`,`front`,5,2,2,1,t.brow),(t.age??0)>.6&&(e.px(`head`,`front`,1,1,t.brow),e.px(`head`,`front`,6,1,t.brow))),t.stern?(e.rect(`head`,`front`,1,3,2,1,t.eye),e.rect(`head`,`front`,5,3,2,1,t.eye)):(e.px(`head`,`front`,1,3,`#efe6d8`),e.px(`head`,`front`,2,3,t.eye),e.px(`head`,`front`,5,3,t.eye),e.px(`head`,`front`,6,3,`#efe6d8`)),(t.age??0)>.6&&(e.px(`head`,`front`,2,4,t.shade),e.px(`head`,`front`,5,4,t.shade)),e.px(`head`,`front`,3,4,t.shade),e.px(`head`,`front`,4,4,t.shade),e.px(`head`,`front`,3,3,t.skin),e.px(`head`,`front`,0,4,t.stern?t.shade:t.rosy),e.px(`head`,`front`,7,4,t.stern?t.shade:t.rosy);let i=t.smile??0;(t.facialHair===`mustache`||t.facialHair===`beard`)&&e.rect(`head`,`front`,2,4,4,1,t.hairDark),t.facialHair,i>.5?(e.rect(`head`,`front`,2,5,4,1,t.lip),e.px(`head`,`front`,1,4,t.lip),e.px(`head`,`front`,6,4,t.lip),e.px(`head`,`front`,1,5,t.shade),e.px(`head`,`front`,6,5,t.shade),e.rect(`head`,`front`,3,6,2,1,t.shade)):(e.rect(`head`,`front`,3,5,2,1,t.lip),e.px(`head`,`front`,2,5,t.shade),e.px(`head`,`front`,5,5,t.shade),i>.15&&i<.5&&(e.px(`head`,`front`,2,5,t.lip),e.px(`head`,`front`,5,5,t.lip))),t.facialHair===`beard`?(e.rect(`head`,`front`,0,5,2,2,t.hairDark),e.rect(`head`,`front`,6,5,2,2,t.hairDark),e.rect(`head`,`front`,1,6,6,1,t.hairDark),e.rect(`head`,`front`,2,5,1,1,t.hairDark),e.rect(`head`,`front`,5,5,1,1,t.hairDark)):t.facialHair===`stubble`&&e.rect(`head`,`front`,0,6,8,1,t.shade)}function tu(e,t){e.rect(`head`,`front`,1,1,6,6,`#13212b`),e.rect(`head`,`front`,1,1,6,1,`#1b2c38`);for(let n=1;n<=6;n++)(t.hairline??`short`)===`receding`&&n>=2&&n<=5||e.px(`head`,`front`,n,1,t.hair);e.px(`head`,`front`,1,2,t.hair),e.px(`head`,`front`,6,2,t.hair),e.px(`head`,`front`,2,2,t.glasses?t.skin:t.brow),e.px(`head`,`front`,5,2,t.glasses?t.skin:t.brow),e.px(`head`,`front`,3,2,t.skin),e.px(`head`,`front`,4,2,t.skin),e.px(`head`,`front`,1,3,t.glasses?`#232327`:t.skin),e.px(`head`,`front`,2,3,t.eye),e.px(`head`,`front`,3,3,t.shade),e.px(`head`,`front`,4,3,t.skin),e.px(`head`,`front`,5,3,t.eye),e.px(`head`,`front`,6,3,t.glasses?`#232327`:t.skin),e.px(`head`,`front`,1,4,t.rosy),e.px(`head`,`front`,2,4,t.skin),e.px(`head`,`front`,3,4,t.shade),e.px(`head`,`front`,4,4,t.shade),e.px(`head`,`front`,5,4,t.skin),e.px(`head`,`front`,6,4,t.rosy),e.px(`head`,`front`,1,5,t.skin),e.px(`head`,`front`,2,5,t.facialHair===`mustache`||t.facialHair===`beard`?t.hairDark:t.skin),e.px(`head`,`front`,3,5,t.lip),e.px(`head`,`front`,4,5,t.lip),e.px(`head`,`front`,5,5,t.facialHair===`mustache`||t.facialHair===`beard`?t.hairDark:t.skin),e.px(`head`,`front`,6,5,t.skin),e.rect(`head`,`front`,1,6,6,1,t.facialHair===`beard`?t.hairDark:t.skin),t.facialHair===`beard`&&(e.px(`head`,`front`,3,5,t.lip),e.px(`head`,`front`,4,5,t.lip)),e.rect(`head`,`front`,1,1,1,1,`#4f7488`),e.px(`head`,`front`,2,2,`#35566a`),e.rect(`head`,`front`,6,6,1,1,`#2a4354`)}function nu(e,t=`#ffd58b`){let n=[[`#f4c877`,`#ffd992`,`#f0bd68`,`#d59742`,`#b0742d`,`#8d5a22`],[`#e2aa56`,`#ffe6ad`,`#ffd58b`,`#d59640`,`#a76c2a`,`#75481b`],[`#c98e40`,`#efc070`,`#ffe3a6`,`#e0a34a`,`#ad702c`,`#6c4118`],[`#a36c2c`,`#cf9545`,`#e7b25d`,`#c68b3e`,`#8f5923`,`#563214`],[`#7c4f20`,`#a16a2e`,`#b97e35`,`#9b652b`,`#6f471d`,`#3f2511`],[`#4f3116`,`#6f461e`,`#845424`,`#6b421d`,`#452912`,`#2c1a0d`]];for(let t=1;t<=6;t++)for(let r=1;r<=6;r++)e.px(`head`,`front`,r,t,n[t-1][r-1]);e.px(`head`,`front`,5,5,`#3e6d8e`),e.px(`head`,`front`,5,4,`#79aac6`),e.px(`head`,`front`,6,5,`#294c66`),e.px(`head`,`front`,2,1,t),e.px(`head`,`front`,1,2,t),e.rect(`head`,`front`,1,1,6,1,`rgba(24,15,8,0.0)`),e.px(`head`,`front`,1,1,`#8f6a3a`),e.px(`head`,`front`,6,6,`#2a1a0e`)}function ru(e,t){let n=W(t*193+7);e.rect(`head`,`front`,1,1,6,6,`#8fa4ad`);for(let t=1;t<=6;t++)for(let r=1;r<=6;r++){let i=n();e.px(`head`,`front`,r,t,i<.25?`#c8d8df`:i<.55?`#7e939d`:i<.8?`#a9bcc4`:`#657a85`)}let r=3+Math.floor(n()*2),i=3+Math.floor(n()*2);for(let[t,a]of[[1,0],[0,1],[1,1],[1,-1],[-1,1],[-1,-1],[-1,0],[0,-1]]){let o=r,s=i;if(!(n()<.25))for(let r=0;r<4&&(o+=t+(n()<.35?a===0?0:n()<.5?1:-1:0),s+=a,!(o<1||o>6||s<1||s>6));r++)e.px(`head`,`front`,o,s,n()<.7?`#f1f6f7`:`#3a4b55`)}e.rect(`head`,`front`,r,i,2,1,`#3a1515`),e.px(`head`,`front`,r,i,`#140b0b`);let a=[`#9d1f1f`,`#c0322d`,`#751414`,`#d2473c`];for(let t=0;t<9;t++){let t=2+Math.floor(n()*4),r=2+Math.floor(n()*4);e.px(`head`,`front`,t,r,a[Math.floor(n()*a.length)]),n()<.55&&e.px(`head`,`front`,Math.min(6,t+1),r,a[Math.floor(n()*a.length)]),n()<.4&&e.px(`head`,`front`,t,Math.min(6,r+1),`#8e1a1a`)}}function iu(e,t,n,r){e.fill(`torso`,`all`,n),e.fill(`armR`,`all`,n),e.fill(`armL`,`all`,n),e.fill(`legR`,`all`,r),e.fill(`legL`,`all`,r),eu(e,t)}function au(e,t){let n=t.seed??1;e.fill(`torso`,`all`,t.coat),e.fill(`armR`,`all`,t.coat),e.fill(`armL`,`all`,t.coat),e.fill(`legR`,`all`,t.pants),e.fill(`legL`,`all`,t.pants),e.grain(`torso`,`all`,t.knit?.12:.055,n),e.grain(`armR`,`all`,t.knit?.12:.055,n+1),e.grain(`armL`,`all`,t.knit?.12:.055,n+2),e.grain(`legR`,`all`,.05,n+3),e.grain(`legL`,`all`,.05,n+4),e.fill(`torso`,[`left`,`right`],t.coatDark),e.rect(`torso`,`front`,0,0,1,12,t.coatDark),e.rect(`torso`,`front`,7,0,1,12,t.coatDark),e.rect(`torso`,`front`,1,9,6,1,t.coatDark);for(let n of[`legR`,`legL`])e.rect(n,`front`,1,1,1,8,t.coatDark),e.rect(n,`back`,2,1,1,8,t.coatDark),e.rect(n,`front`,0,9,4,3,t.boots),e.rect(n,`back`,0,9,4,3,t.boots),e.rect(n,`left`,0,9,4,3,t.boots),e.rect(n,`right`,0,9,4,3,t.boots),e.fill(n,`bottom`,t.boots),e.rect(n,`front`,0,9,4,1,t.trim);for(let n of[`armR`,`armL`])e.fill(n,`bottom`,t.boots),e.rect(n,`front`,0,10,4,2,t.coatDark),e.rect(n,`back`,0,10,4,2,t.coatDark),e.rect(n,`left`,0,10,4,2,t.coatDark),e.rect(n,`right`,0,10,4,2,t.coatDark),e.rect(n,`front`,0,10,4,1,t.trim),e.rect(n,`back`,0,10,4,1,t.trim),e.rect(n,`top`,0,0,4,4,t.coatDark),e.rect(n,`top`,1,1,2,2,t.trim),e.rect(n,`front`,0,1,4,1,t.trim),e.rect(n,`left`,0,1,4,1,t.trim),e.rect(n,`right`,0,1,4,1,t.trim);e.rect(`armL`,`left`,1,4,2,2,t.trim),e.px(`armL`,`left`,1,4,`#f0e6c8`),e.rect(`armL`,`front`,1,4,1,1,`#f0e6c8`),e.rect(`torso`,`top`,1,1,2,2,t.trim),e.rect(`torso`,`top`,5,1,2,2,t.trim),e.rect(`torso`,`top`,3,0,2,4,t.coat),e.rect(`torso`,`back`,0,2,8,1,t.coatDark),e.rect(`torso`,`back`,4,0,1,12,t.coatDark),e.rect(`torso`,`back`,1,9,6,1,t.coatDark),e.rect(`torso`,`back`,2,3,4,1,t.trim);let r=`front`;if(t.cardigan){e.rect(`torso`,r,2,0,4,1,t.shirt),e.rect(`torso`,r,2,1,4,1,t.shirt),e.rect(`torso`,r,3,2,2,2,t.shirt),e.px(`torso`,r,3,4,t.shirt),e.rect(`torso`,r,1,0,1,12,t.coatDark),e.rect(`torso`,r,6,0,1,12,t.coatDark),e.px(`torso`,r,2,0,t.shirt),e.px(`torso`,r,5,0,t.shirt),e.rect(`torso`,r,4,1,1,8,t.coatDark);for(let n=2;n<=8;n+=2)e.px(`torso`,r,3,n,t.buttons);e.rect(`torso`,r,1,7,2,2,t.coatDark),e.rect(`torso`,r,5,7,2,2,t.coatDark),e.rect(`torso`,r,1,7,2,1,t.trim),e.rect(`torso`,r,5,7,2,1,t.trim),e.rect(`torso`,r,0,11,8,1,t.coatDark),e.rect(`torso`,`back`,0,11,8,1,t.coatDark)}else{let n=t.tie?4:3;for(let i=0;i<n;i++){let a=Math.max(0,2-Math.floor(i/2)-(i===n-1));e.rect(`torso`,r,4-a-1,i,a*2+2,1,t.shirt)}if(e.rect(`torso`,r,2,0,2,1,t.collar),e.rect(`torso`,r,4,0,2,1,t.collar),e.px(`torso`,r,2,0,t.buttons),e.px(`torso`,r,5,0,t.buttons),e.rect(`torso`,r,2,1,1,3,t.coatDark),e.rect(`torso`,r,5,1,1,3,t.coatDark),t.tie&&(e.rect(`torso`,r,3,1,2,1,t.tie?t.collar:t.coatDark),e.px(`torso`,r,4,2,t.buttons),e.rect(`torso`,r,4,2,1,2,t.coat)),t.zip)e.rect(`torso`,r,4,0,1,8,t.coatDark),e.px(`torso`,r,4,1,t.trim),e.px(`torso`,r,4,3,t.trim),e.px(`torso`,r,4,5,t.trim),e.px(`torso`,r,4,7,t.trim),e.rect(`torso`,r,5,3,2,2,t.coatDark),e.rect(`torso`,r,5,3,2,1,t.trim);else for(let n=2;n<=7;n+=2)e.px(`torso`,r,4,n,t.buttons);if(e.rect(`torso`,r,5,5,2,2,t.coatDark),e.rect(`torso`,r,5,5,2,1,t.trim),e.rect(`torso`,r,1,5,2,2,t.coatDark),e.rect(`torso`,r,1,5,2,1,t.trim),t.ribbons){let t=[`#b5433a`,`#d2aa4e`,`#3e7fb1`,`#e8e1cf`,`#4d8d68`];for(let n=0;n<3;n++)e.rect(`torso`,r,1,2+n,2,1,t[n%t.length]);e.rect(`torso`,r,1,2,1,1,`#f1e6c5`),e.rect(`torso`,r,2,3,1,1,t[1])}e.rect(`torso`,r,6,3,1,1,`#e5dcc5`),e.rect(`torso`,r,5,4,2,1,t.trim),e.rect(`torso`,r,0,8,8,1,`#131518`),e.rect(`torso`,r,3,8,2,1,t.buttons),e.rect(`torso`,`back`,0,8,8,1,`#131518`),e.rect(`torso`,`left`,0,8,4,1,`#131518`),e.rect(`torso`,`right`,0,8,4,1,`#131518`),e.rect(`torso`,r,0,11,8,1,t.coatDark)}t.flightSuit&&(e.rect(`torso`,r,1,1,2,1,t.trim),e.rect(`torso`,r,2,2,1,4,t.coatDark),e.rect(`torso`,r,5,2,1,4,t.coatDark),e.rect(`torso`,r,0,8,8,1,t.coatDark),e.rect(`torso`,`back`,1,3,6,2,t.trim),e.rect(`torso`,`back`,3,5,2,4,t.coatDark))}function ou(e,t,n=1,r){let i=`#dde5e8`,a=`#bcc9cf`;for(let t of[`torso`,`armR`,`armL`,`legR`,`legL`])e.fill(t,`all`,i);e.fill(`armR`,`all`,i),e.rect(`armR`,`front`,0,8,4,4,`#4b4f54`),e.rect(`armR`,`back`,0,8,4,4,`#3f4348`),e.rect(`armR`,`left`,0,8,4,4,`#454a4f`),e.rect(`armR`,`right`,0,8,4,4,`#3a3e43`),e.fill(`armR`,`bottom`,`#51565c`),e.rect(`armR`,`front`,0,9,4,1,`#6a6f74`),e.fill(`head`,`all`,i),e.fill(`head`,`top`,`#e9eff1`),e.rect(`head`,`left`,0,1,2,6,a),e.rect(`head`,`right`,0,1,2,6,a),e.rect(`head`,`back`,0,1,8,5,a),t===`opaque`?nu(e,r):t===`cracked`?ru(e,n):tu(e,t.face)}function su(e,t,n=!1){let r=`#f1f5f6`,i=`#bfcdd4`,a=`#2a3138`,o=t.seed??1,s=t.accent,c=t.accentDark;for(let t of[`torso`,`armR`,`armL`,`legR`,`legL`])e.fill(t,`all`,`#e3e9eb`),e.grain(t,`all`,.045,o+t.length);e.fill(`head`,`all`,r),e.grain(`head`,`all`,.03,o+9),e.rect(`head`,`left`,1,2,6,1,s),e.rect(`head`,`right`,1,2,6,1,s),e.rect(`head`,`back`,2,3,4,3,i),e.rect(`head`,`back`,2,4,4,1,i),e.rect(`head`,`back`,3,5,2,1,`#8fa0a8`),e.rect(`head`,`top`,2,2,4,4,i),e.rect(`head`,`top`,3,3,2,2,r);for(let t=1;t<=6;t++)for(let n=1;n<=6;n++)e.erase(`head`,`front`,n,t,1,1);e.px(`head`,`front`,0,0,`#fff2c2`),e.px(`head`,`front`,7,0,`#fff2c2`),e.fill(`torso`,[`left`,`right`],i),e.rect(`torso`,`front`,0,0,1,12,i),e.rect(`torso`,`front`,7,0,1,12,i),e.rect(`torso`,`back`,0,0,8,2,i),e.rect(`torso`,`back`,0,10,8,2,i),e.rect(`torso`,`top`,0,0,8,4,r),e.rect(`torso`,`top`,1,1,2,2,s),e.rect(`torso`,`top`,5,1,2,2,s),e.rect(`torso`,`front`,2,2,4,5,a),e.rect(`torso`,`front`,3,3,2,1,`#9fe7ef`),e.px(`torso`,`front`,3,4,`#e6b35e`),e.px(`torso`,`front`,4,4,`#7fe0c2`),e.px(`torso`,`front`,3,5,`#7fe0c2`),e.px(`torso`,`front`,4,5,`#d9e0df`),e.rect(`torso`,`front`,2,6,4,1,`#181d22`),e.rect(`torso`,`front`,6,2,1,3,s),e.rect(`torso`,`front`,1,2,1,2,t.rank??c),e.rect(`torso`,`front`,6,6,1,1,`#dfe6e8`),e.rect(`torso`,`front`,0,8,8,1,a),e.rect(`torso`,`front`,3,8,2,1,s),e.rect(`torso`,`back`,0,8,8,1,a),e.rect(`torso`,`left`,0,8,4,1,a),e.rect(`torso`,`right`,0,8,4,1,a),e.rect(`torso`,`front`,0,11,8,1,i),e.rect(`torso`,`back`,1,2,1,6,a),e.rect(`torso`,`back`,6,2,1,6,a);for(let t of[`armR`,`armL`]){for(let n of[`front`,`back`,`left`,`right`])e.rect(t,n,0,1,4,1,s),e.rect(t,n,0,4,4,1,i),e.rect(t,n,0,9,4,1,c),e.rect(t,n,0,10,4,2,i);e.fill(t,`top`,r),e.rect(t,`top`,1,1,2,2,s),e.fill(t,`bottom`,i)}e.rect(`armL`,`left`,1,3,2,2,s),e.px(`armL`,`left`,1,3,`#f4f1e4`),e.rect(`armR`,`right`,1,3,2,2,t.rank??c),e.px(`armR`,`right`,2,4,`#f4f1e4`),t.rank&&(e.rect(`armR`,`front`,0,2,4,1,t.rank),e.rect(`armR`,`left`,0,2,4,1,t.rank));for(let t of[`legR`,`legL`]){for(let n of[`front`,`back`,`left`,`right`])e.rect(t,n,0,4,4,1,i),e.rect(t,n,0,2,4,1,c);e.rect(t,`front`,1,5,2,2,a),e.rect(t,`front`,1,5,2,1,c);for(let n of[`front`,`back`,`left`,`right`])e.rect(t,n,0,9,4,3,n===`back`?`#95a3aa`:`#a9b6bd`),e.rect(t,n,0,11,4,1,a);e.fill(t,`bottom`,a)}if(n){for(let t of[`front`,`back`,`left`,`right`])e.erase(`armR`,t,0,8,4,4);e.clear(`armR`,`bottom`)}}var cu=new Map;function lu(e,t,n){let r=cu.get(e);if(r)return r;let i=Il(t),a=Il(n,{transparent:!0}),o={body:i.texture,clothes:a.texture,bodySkin:i,clothesSkin:a};return cu.set(e,o),o}function uu(){return lu(`zhang-surface`,e=>iu(e,$l.zhang,`#26332f`,`#1f282a`),e=>au(e,{coat:`#30423d`,coatDark:`#1e2b28`,pants:`#222b2d`,boots:`#121617`,trim:`#b6955c`,collar:`#9c3d31`,buttons:`#d2b273`,shirt:`#cdc4ae`,ribbons:!0,seed:11}))}function du(){return lu(`zhang-work`,e=>iu(e,$l.zhang,`#22303a`,`#1b262e`),e=>au(e,{coat:`#273843`,coatDark:`#18242d`,pants:`#1d2a32`,boots:`#10151a`,trim:`#5f8799`,collar:`#273843`,buttons:`#98aab3`,shirt:`#b9c3c8`,zip:!0,seed:23}))}function fu(){return lu(`collector`,e=>iu(e,$l.collector,`#d4c8b1`,`#343438`),e=>au(e,{coat:`#72533a`,coatDark:`#503823`,pants:`#3a3b3f`,boots:`#2a2019`,trim:`#c2a173`,collar:`#d8ccb4`,buttons:`#3d2b1e`,shirt:`#ddd2ba`,knit:!0,cardigan:!0,seed:31}))}function pu(){return lu(`chang`,e=>iu(e,$l.chang,`#18222c`,`#18212b`),e=>au(e,{coat:`#1f2d3d`,coatDark:`#141e2a`,pants:`#19232f`,boots:`#0e1319`,trim:`#cfae69`,collar:`#a1362c`,buttons:`#e0c27e`,shirt:`#d8d1c0`,tie:!0,ribbons:!0,seed:37}))}var mu=[{face:`officerA`,coat:`#2a3e5a`,dark:`#1b2b43`,trim:`#69aaca`,shirt:`#c5ced4`},{face:`officerB`,coat:`#31465f`,dark:`#203248`,trim:`#d2ae68`,shirt:`#d3d7d8`},{face:`officerC`,coat:`#253a53`,dark:`#18283d`,trim:`#6bb0b7`,shirt:`#bcc8ce`},{face:`officerD`,coat:`#33465b`,dark:`#223145`,trim:`#c89e5b`,shirt:`#c7d0d4`},{face:`officerE`,coat:`#2b3b50`,dark:`#1c293a`,trim:`#86b3c9`,shirt:`#c9d0d2`}];function hu(e,t=!1){let n=mu[(e%mu.length+mu.length)%mu.length];return lu(`officer-${e%mu.length}-${t?`flight`:`dress`}`,e=>iu(e,$l[n.face],n.dark,n.dark),r=>au(r,{coat:n.coat,coatDark:n.dark,pants:t?n.dark:`#18212b`,boots:`#0d1218`,trim:n.trim,collar:t?n.trim:`#9c3a2f`,buttons:`#d9c085`,shirt:n.shirt,ribbons:!t,flightSuit:t,zip:t,seed:41+e}))}var gu=[{accent:`#3d84ad`,accentDark:`#255676`},{accent:`#3b9d94`,accentDark:`#23615d`},{accent:`#5c8fb5`,accentDark:`#345b7a`},{accent:`#9a7b51`,accentDark:`#5f4a2e`},{accent:`#6a83b2`,accentDark:`#3f5275`}];function _u(e=!1){return lu(`zhang-eva-${e?`open`:`glove`}`,e=>ou(e,`opaque`,3,`#ffd48a`),t=>su(t,{accent:`#3d86b2`,accentDark:`#244f6b`,rank:`#f0a04a`,seed:5},e))}function vu(e,t,n){let r=gu[(n??e)%gu.length];return lu(`eva-${e%mu.length}-${typeof t==`string`?t:t.face.skin}-${(n??e)%gu.length}`,n=>ou(n,t,10+e),t=>su(t,{...r,seed:61+e}))}function yu(e,t){let n=[{accent:`#b8553d`,accentDark:`#783324`,rank:`#e8b763`},{accent:`#b9893b`,accentDark:`#775722`,rank:`#e8cf88`},{accent:`#9d6b3f`,accentDark:`#654226`,rank:`#e8b763`}][e];return lu(`target-eva-${e}-${typeof t==`string`?t:`clear`}`,n=>ou(n,t,20+e),t=>su(t,{...n,seed:81+e}))}function bu(e,t=1){return Il(e=>ou(e,`cracked`,t))}function xu(e){let t=$l[mu[e%mu.length].face],n=gu[e%gu.length];return lu(`eva-clear-${e%mu.length}`,n=>ou(n,{face:t},50+e),t=>su(t,{...n,seed:101+e}))}var Su={"#":2237996,s:5660778,g:4863784},Cu=[[`.....#.......`,`..###########`,`..##ssssss###`,`..###########`,`..###..####..`,`..gg...##....`,`..g##........`,`..g##........`,`..###........`,`...##........`],[`.....#.......`,`..###########`,`..##ssssss###`,`..###########`,`..###..####..`,`..gg...##....`,`..g##........`,`..g##........`,`..###........`,`...##........`],[`.....#.......`,`..###########`,`..##ssssss###`,`..###########`,`..###..####..`,`..gg...##....`,`..g##........`,`..g##........`,`..###........`,`...##........`]];function wu(){let e=new L;e.name=`prop:pistol`;let t=new I(Jl({palette:Su,layers:Cu,axis:`x`,voxel:.3}),new ki({vertexColors:!0,roughness:.42,metalness:.62}));t.position.set(0,.55,1.05),t.castShadow=!0,e.add(t);let n=new L;n.name=`prop:scope`;let r=new N(0,2.6,.55);n.position.copy(r),e.add(n);let i=G(2830391,{roughness:.35,metalness:.7}),a=G(1316635,{roughness:.5,metalness:.45}),o=K(7854052,1.4,{roughness:.25});q(n,a,[.46,.26,1],[0,-.42,0]),q(n,i,[.58,.58,1.9],[0,0,0]),q(n,i,[.72,.72,.22],[0,0,-.82]),q(n,i,[.74,.74,.22],[0,0,.82]),q(n,i,[.34,.34,.3],[0,.32,.55]),q(n,i,[.34,.34,.3],[0,.32,-.55]),q(n,o,[.44,.44,.05],[0,0,.94]),q(n,K(11464178,.9,{roughness:.2}),[.4,.4,.05],[0,0,-.94]);let s=new L;s.name=`prop:muzzle-flash`,s.position.set(0,1,3.1),e.add(s);let c=new nr({color:16766352,transparent:!0,opacity:.95,blending:2,depthWrite:!1});q(s,c,[.55,.55,1.9],[0,0,.85]),q(s,c,[1.9,.34,.8],[0,0,.35]),q(s,c,[.34,1.7,.8],[0,0,.35]),q(s,c,[.9,.9,.35],[0,0,.05]),q(s,ol(16774616,{transparent:!0,opacity:1}),[.42,.42,.42],[0,0,.08]);let l=new na(16757852,0,6,2);return l.position.set(0,0,.8),s.add(l),s.visible=!1,{group:e,scope:n,flash:s,flashLight:l,muzzle:new N(0,1,3.25),scopeHome:r}}function Tu(e,t,n=1){let r=Vc(t);if(r<=.005){e.flash.visible=!1,e.flashLight.intensity=0;return}e.flash.visible=!0;let i=(.72+.4*Math.abs(Math.sin(n*12.9898)))*1.55;e.flash.scale.set(i*(.8+.4*r),i*(.8+.4*r),.9+r*1),e.flash.rotation.z=n*1.7,e.flashLight.intensity=28*r}function Eu(e,t,n=0){let r=Vc(t),i=e.scopeHome;if(e.scope.visible=r>.001||n>0,r<=.001){e.scope.position.set(i.x+Math.sin(n*1.3)*.2,i.y+1.9+Math.sin(n*1.7)*.14,i.z+.15),e.scope.rotation.set(Math.sin(n*.9)*.25,.3,Math.sin(n*1.1)*.2);return}let a=r*r*(3-2*r);e.scope.position.set(i.x,B(i.y+1.9,i.y,a),B(i.z+.15,i.z,a)),e.scope.rotation.set(B(.25,0,a),B(.3,0,a),B(.2,0,a))}function Du(e){let t=new L;t.name=`prop:life-support-pack`,t.position.set(0,.4,-1.2),e.anchors.back.add(t);let n=G(14542312,{roughness:.65,metalness:.08}),r=G(11122622,{roughness:.7,metalness:.12}),i=G(2370354,{roughness:.55,metalness:.35}),a=G(4032178,{roughness:.55,metalness:.2}),o=K(9431279,1.8,{roughness:.3});q(t,n,[6.6,8.4,2.4],[0,.2,-.9]),q(t,r,[6.8,1.1,2.6],[0,-3.3,-.9]),q(t,r,[6.8,.9,2.6],[0,3.8,-.9]),q(t,a,[6.7,.55,2.5],[0,1.9,-.9]),q(t,i,[4.4,2.2,.5],[0,-1.2,-2.25]),q(t,o,[1.2,.5,.22],[-1.1,.3,-2.45]),q(t,K(15119198,1.5),[.5,.5,.22],[.9,.3,-2.45]),q(t,K(8380610,1.2),[.5,.5,.22],[1.6,.3,-2.45]),q(t,i,[.35,2.2,.35],[-2.7,5.2,-1]),q(t,i,[.9,.45,.45],[-2.7,4.1,-1]),q(t,i,[1.15,1.15,1.4],[-2,-4.6,-1.1]),q(t,i,[1.15,1.15,1.4],[2,-4.6,-1.1]),q(t,G(5002589,{metalness:.5,roughness:.4}),[.8,.8,.5],[-2,-5.25,-1.1]),q(t,G(5002589,{metalness:.5,roughness:.4}),[.8,.8,.5],[2,-5.25,-1.1]);let s=new L;s.position.set(0,-4.6,-1.6),s.visible=!1,t.add(s);let c=new nr({color:15332341,transparent:!0,opacity:.82,depthWrite:!1}),l=new nr({color:12179682,transparent:!0,opacity:.55,depthWrite:!1}),u=new nr({color:9357535,transparent:!0,opacity:.28,depthWrite:!1,blending:2}),d=[];for(let e of[-2,2]){let t=q(s,c,[.85,.85,1.5],[e,0,-.8]),n=q(s,l,[1.1,1.1,2],[e,0,-2.3]),r=q(s,u,[1.5,1.5,2.6],[e,0,-4.2]),i=q(s,u,[2,2,1.8],[e,0,-6]);d.push(t,n,r,i)}let f=new na(11462389,0,5,2);return f.position.set(0,-4.6,-2.6),t.add(f),{group:t,jets:s,jetPlumes:d,jetGlow:f}}function Ou(e,t,n=0){let r=Vc(t);if(e.jets.visible=r>.01,!e.jets.visible){e.jetGlow.intensity=0;return}let i=.86+.14*Math.sin(n*43)*Math.sin(n*17+1.3);e.jets.scale.set(.9+.15*r,.85+.2*r,(.35+1.2*r)*i),e.jetGlow.intensity=5.5*r,e.jetPlumes[0].scale.y=.8+.3*Math.sin(n*31),e.jetPlumes[4].scale.y=.8+.3*Math.sin(n*29+2)}function ku(){let e=new L,t=G(5083016,{roughness:.45,metalness:.08}),n=G(4860438,{roughness:.35});return q(e,t,[1.9,.45,1.9],[0,.22,0]),q(e,t,[1.65,.95,1.65],[0,.82,0]),q(e,n,[1.25,.1,1.25],[0,1.31,0]),q(e,G(7044235,{roughness:.45}),[.34,.85,.34],[1.02,.82,0]),q(e,G(7044235,{roughness:.45}),[.34,.34,.8],[1.1,1.16,.28]),e}function Au(){let e=new L;return q(e,G(1514272,{roughness:.35,metalness:.4}),[1.5,.26,2.9],[0,0,.55]),q(e,K(10148840,1.2,{roughness:.3}),[1.25,.06,2.5],[0,.16,.55]),e}function ju(){let e=new L,t=G(5199969,{roughness:.4,metalness:.65}),n=G(9256240,{roughness:.75});return q(e,t,[.55,.24,1.9],[.22,.1,.8],{rz:.16}),q(e,t,[.55,.24,1.9],[-.22,.1,.8],{rz:-.16}),q(e,n,[.6,.3,1.8],[.46,.1,-.7],{rz:.26}),q(e,n,[.6,.3,1.8],[-.46,.1,-.7],{rz:-.26}),q(e,G(2830390,{metalness:.5}),[.32,.34,.32],[0,.1,.15]),e}function Mu(){let e=new L,t=G(14936555,{roughness:.7}),n=G(12109260,{roughness:.75}),r=G(2446966,{roughness:.45,metalness:.45});return q(e,r,[3.2,.9,3.2],[0,1.5,0]),q(e,t,[2.8,2.7,2.7],[0,-.1,0]),q(e,n,[.72,1.5,1.8],[-.95,-2.05,.1]),q(e,n,[.72,1.7,1.9],[0,-2.15,.1]),q(e,n,[.72,1.45,1.7],[.95,-2.05,.1]),q(e,t,[.7,1.6,1.4],[-1.35,.2,.3]),q(e,r,[2.9,.36,2.6],[0,1.9,0]),e}function Nu(){let e=new L;return q(e,G(2764598,{roughness:.42,metalness:.65}),[.95,2.6,1.35],[0,0,0]),q(e,G(1184792,{roughness:.5,metalness:.4}),[1.05,.35,1.45],[0,-1.4,0]),q(e,G(11569744,{roughness:.5,metalness:.5}),[.55,.3,.9],[0,1.45,0]),e}function Pu(e){let t=new L;return t.position.set(0,0,.2),e.anchors.hipR.add(t),q(t,G(14082018,{roughness:.7}),[1.9,2.8,2.9],[0,.3,0]),q(t,G(10398899,{roughness:.75}),[2,.6,3],[0,1.5,0]),q(t,G(4032178,{roughness:.6}),[.25,2.4,2.2],[.96,.4,0]),t}var Fu=class{group=new L;zhang;collector;zhangCup;zhangPhone;collectorLoupe;collectorPot;ironStones=[];stoneTargets=[];chair;dust;steam;lampLight;ceilingLight;cabinetLights=[];meteors=[];meteorMat;clockHands=[];cabinetDoors=[];rng=W(4242);constructor(){let e=this.group;e.name=`set:collector`,this.meteors=[1,2,3,4,5,6].map(e=>Xl(e+10,3,1)),this.meteorMat=Zl({roughness:.62,metalness:.4}),this.buildRoom(),this.buildCabinets(),this.buildWorkbench(),this.buildDressing();let t=uu();this.zhang=zl({body:t.body,clothes:t.clothes,heightM:1.86,arm:`classic`}),this.zhang.root.position.set(-2.7,0,2.8),this.zhang.root.rotation.y=2.5,e.add(this.zhang.root);let n=fu();this.collector=zl({body:n.body,clothes:n.clothes,heightM:1.72,arm:`classic`}),this.collector.root.position.set(2.3,0,-3.14),e.add(this.collector.root),this.zhangCup=ku(),this.zhangCup.position.set(0,.45,.66),this.zhangCup.rotation.x=-.55,this.zhangCup.scale.setScalar(1.9),this.zhangCup.visible=!1,this.zhang.anchors.handR.add(this.zhangCup),this.zhangPhone=Au(),this.zhangPhone.position.set(0,-.5,.9),this.zhangPhone.rotation.x=-.5,this.zhangPhone.visible=!1,this.zhang.anchors.handR.add(this.zhangPhone),this.collectorLoupe=new L;let r=G(2762274,{roughness:.4,metalness:.5}),i=K(10213080,1.2,{roughness:.2});q(this.collectorLoupe,r,[2.4,.7,.5],[0,0,.5]),q(this.collectorLoupe,i,[1.9,.34,.3],[0,0,.55]),q(this.collectorLoupe,r,[.5,.5,1.7],[0,-.2,-.5]),this.collectorLoupe.position.set(0,-.7,1),this.collectorLoupe.rotation.x=1.1,this.collector.anchors.handR.add(this.collectorLoupe),this.collectorPot=new L;{let e=G(7161650,{roughness:.62}),t=G(4007708,{roughness:.7});q(this.collectorPot,e,[2.8,2.1,2.8],[0,0,0]),q(this.collectorPot,e,[2.2,.6,2.2],[0,1.25,0]),q(this.collectorPot,t,[.8,.65,.8],[0,1.75,0]),q(this.collectorPot,e,[2.4,.6,.8],[0,.6,2],{rx:.3}),q(this.collectorPot,e,[.7,1.7,1.2],[-1.9,.2,0]),q(this.collectorPot,e,[.7,.6,1.4],[-2.35,.65,0]),this.collectorPot.position.set(.2,-.8,1.15),this.collectorPot.rotation.x=.15,this.collectorPot.visible=!1,this.collector.anchors.handR.add(this.collectorPot)}this.chair=new L;let a=G(3810840,{roughness:.8}),o=G(5974818,{roughness:.9});q(this.chair,a,[.52,.07,.52],[0,.45,0],{cast:!0}),q(this.chair,o,[.46,.07,.46],[0,.5,0]),q(this.chair,a,[.52,.62,.07],[0,.82,-.24],{cast:!0}),q(this.chair,a,[.44,.3,.06],[0,.9,-.22]),q(this.chair,a,[.08,.45,.08],[-.21,.225,-.2]),q(this.chair,a,[.08,.45,.08],[.21,.225,-.2]),q(this.chair,a,[.08,.45,.08],[-.21,.225,.2]),q(this.chair,a,[.08,.45,.08],[.21,.225,.2]),this.chair.position.set(2.3,0,-3.52),e.add(this.chair),this.dust=new ul(e,50,dl(16767138,{opacity:.42,blending:2}));for(let e=0;e<50;e++){let t=W(777+e*13);this.dust.add({origin:[1.2+t()*2.6,1+t()*1.6,-3+t()*2.2],velocity:[(t()-.5)*.05,.012+t()*.025,(t()-.5)*.05],birth:t()*10,life:9+t()*6,size:.009+t()*.014,color:t()<.5?16766108:16771010,loop:!0,tail:.15,spin:[t(),t(),t()]})}this.steam=new ul(e,16,dl(15327956,{opacity:.2}));for(let e=0;e<16;e++){let t=W(1880+e*5);this.steam.add({origin:[2.12+(t()-.5)*.12,1.18,-2.38+(t()-.5)*.12],velocity:[.02+(t()-.5)*.04,.12+t()*.08,(t()-.5)*.03],birth:t()*3.5,life:3.2+t()*1.6,size:.028+t()*.035,grow:2.2,color:15130836,loop:!0,tail:.35,spin:[t()*.5,t()*.5,t()*.5]})}}buildRoom(){let e=this.group,t=10.4,n=3.35,r=8.600000000000001,i=.20000000000000018/2;q(e,G(16777215,{map:gl(`#553823`,`#2a1a11`,12,[5,4],6),roughness:.82}),[t,.2,r],[0,-.1,i],{receive:!0}),q(e,G(16777215,{map:xl(`#5d2d25`,`#391711`,4,[2,2]),roughness:.96}),[4.6,.025,2.8],[1.4,.015,-1.65],{receive:!0});let a=G(16777215,{map:yl(`#6f6554`,`#44372b`,5,[4,1.4]),roughness:.96});q(e,a,[t,n,.24],[0,n/2,-4.32],{receive:!0}),q(e,a,[.24,n,r],[-10.4/2-.12,n/2,i],{receive:!0}),q(e,a,[.24,n,r],[5.32,n/2,i],{receive:!0}),q(e,G(16777215,{map:gl(`#3b2a1e`,`#1d130d`,14,[5,4],5),roughness:.95}),[t,.2,r],[0,3.45,i],{receive:!0});let o=G(3942683,{roughness:.86});q(e,o,[t,.92,.08],[0,.46,-4.16]),q(e,o,[.08,.92,r],[-5.16,.46,i]),q(e,o,[.08,.92,r],[t/2-.04,.46,i]),q(e,G(2430734,{roughness:.85}),[t,.08,.12],[0,.95,-4.12]),q(e,G(2430734,{roughness:.85}),[.12,.08,r],[-5.12,.95,i]),q(e,G(2430734,{roughness:.85}),[.12,.08,r],[t/2-.08,.95,i]);let s=G(2891027,{roughness:.9});for(let n of[-3.4,-1.7,0,1.7,3.4])q(e,s,[t,.26,.22],[0,3.21,n],{cast:!0});q(e,s,[.24,.24,r],[-1.8,3.15,i]),q(e,s,[.24,.24,r],[1.8,3.15,i]),q(e,G(2496784,{roughness:.85}),[t,.14,.05],[0,.07,-4.175])}buildCabinets(){let e=this.group;this.buildCabinet(e,-3.62,-4.02+.32,0,2.02,1),this.buildCabinet(e,-1.4,-4.02+.32,0,2.02,2),this.buildCabinet(e,-5.02+.32,-2.35,Math.PI/2,1.95,3),this.buildCabinet(e,-5.02+.32,-.12,Math.PI/2,1.95,4),this.buildCabinet(e,5.02-.32,-2.7,-Math.PI/2,1.9,5)}buildCabinet(e,t,n,r,i,a){let o=new L;o.position.set(t,0,n),o.rotation.y=r,e.add(o);let s=W(a*173+9),c=.56,l=i-.16,u=G(3811096,{roughness:.74}),d=G(2299406,{roughness:.8}),f=G(1708814,{roughness:.9}),p=G(11569742,{roughness:.35,metalness:.7}),m=G(11127250,{roughness:.08,metalness:.15,transparent:!0,opacity:.08,depthWrite:!1}),h=K(16769456,2,{roughness:.4});q(o,d,[i+.08,.22,.6200000000000001],[0,.11,0]),q(o,u,[.085,2.46,c],[-i/2+.043,1.45,0],{cast:!0}),q(o,u,[.085,2.46,c],[i/2-.043,1.45,0],{cast:!0}),q(o,u,[i,.1,c],[0,2.6,0],{cast:!0}),q(o,u,[i,.09,c],[0,.27,0]),q(o,f,[l,2.18,.035],[0,1.45,-.195]),q(o,u,[.085,2.46,.08],[-i/2+.04,1.45,c/2],{cast:!0}),q(o,u,[.085,2.46,.08],[i/2-.04,1.45,c/2],{cast:!0}),q(o,u,[i,.11,.09],[0,2.6,c/2],{cast:!0}),q(o,u,[i,.1,.09],[0,.27,c/2]),q(o,d,[i+.16,.13,.68],[0,2.73,.02],{cast:!0}),q(o,u,[i+.06,.06,.6000000000000001],[0,2.62,.02]);let g=[.72,1.3,1.86,2.38];for(let e=0;e<g.length;e++){let t=e===0?.33:g[e]+.02;q(o,ol(9067054,{transparent:!0,opacity:.11,depthWrite:!1,blending:2}),[l-.08,.52,.02],[0,t+.25,-.56/2+.115])}for(let e=0;e<g.length;e++){let t=g[e];e>0&&q(o,G(6177067,{roughness:.7,transparent:!0,opacity:.92}),[l,.045,.38000000000000006],[0,t-.02,-.03]);let n=e===0?2.58:g[e]-.06;q(o,h,[l-.2,.026,.04],[0,n,c/2-.1]),q(o,ol(16767394,{transparent:!0,opacity:.035,depthWrite:!1,blending:2}),[l-.3,.36,.01],[0,t+.2,-.56/2+.155]);let r=e===0?.34:t+.02,i=3+ +(s()<.35);for(let e=0;e<i;e++){let t=-l/2+.22+(e+.5)*((l-.4)/i)+(s()-.5)*.08,n=this.meteors[Math.floor(s()*this.meteors.length)],a=new I(n,this.meteorMat),c=.014+s()*.019;a.scale.setScalar(c),a.position.set(t,r+c*2.2,.03+(s()-.5)*.12),a.rotation.set(s()*3,s()*3,s()*3),a.castShadow=!1,o.add(a);let u=q(o,G(2825491,{roughness:.6}),[.2+s()*.06,.03,.2],[t,r+.012,.03]);q(o,G(7361838,{roughness:.5}),[.16+s()*.04,.024,.022],[t,r+.016,.14]),u.rotation.y=0}}let _=q(o,m,[l,2.18,.025],[0,1.45,c/2-.01]);this.cabinetDoors.push(_),q(o,ol(13626354,{transparent:!0,opacity:.04,depthWrite:!1,blending:2}),[.1,1.7800000000000002,.015],[-l*.22,1.5,.28800000000000003],{rz:-.22}),q(o,ol(13626354,{transparent:!0,opacity:.03,depthWrite:!1,blending:2}),[.045,1.7800000000000002,.015],[-l*.16,1.5,.28800000000000003],{rz:-.22}),q(o,p,[.035,.22,.05],[i/2-.1,1.32,.335]),q(o,p,[.1,.035,.03],[i/2-.11,1.38,.36000000000000004]),q(o,d,[i-.1,.055,.07],[0,.06,.29000000000000004])}buildWorkbench(){let e=this.group,t=new L;t.position.set(2.4,0,-2.45),e.add(t);let n=G(4862496,{roughness:.76}),r=G(3482906,{roughness:.82}),i=G(2168078,{roughness:.86}),a=G(11635533,{roughness:.35,metalness:.7});q(t,n,[3.3,.13,1.02],[0,.9,0],{cast:!0,receive:!0}),q(t,i,[3.4,.05,1.1],[0,.82,0]),q(t,r,[1.3,.8,.84],[-.92,.4,-.02],{cast:!0}),q(t,r,[1.3,.8,.84],[.92,.4,-.02],{cast:!0}),q(t,i,[.26,.8,.8],[0,.4,-.02]);for(let e of[-.92,.92])for(let n=0;n<3;n++)q(t,G(4336926,{roughness:.78}),[1.08,.2,.035],[e,.16+n*.26,.425]),q(t,a,[.26,.03,.04],[e,.16+n*.26,.46]);q(t,G(16777215,{map:xl(`#1f3d33`,`#0f211b`,6,[2,2]),roughness:.98}),[1.7,.012,.62],[-.25,.972,.06],{receive:!0});let o=new L;o.position.set(1.22,.965,-.16),t.add(o),q(o,a,[.34,.06,.26],[0,.03,0],{cast:!0}),q(o,a,[.045,.58,.045],[0,.33,-.02]),q(o,a,[.16,.06,.3],[0,.59,.1]);let s=K(2058832,.6,{roughness:.4,metalness:.15});q(o,s,[.52,.05,.36],[-.16,.56,.27],{rz:.1,rx:-.12}),q(o,s,[.52,.16,.05],[-.16,.49,.08],{rx:.3}),q(o,s,[.52,.05,.3],[-.16,.47,.25]),q(o,K(16769705,3,{roughness:.3}),[.36,.035,.2],[-.16,.43,.25],{rx:-.15}),this.lampLight=cl(e,16761469,34,9,[3.42,1.42,-2.6+.28],{castShadow:!0,shadowSize:512,decay:2,bias:-.004}),this.lampLight.shadow.radius=2.5;let c=new L;c.position.set(-.72,.97,-.12),c.rotation.y=.32,t.add(c),q(c,G(2894892,{roughness:.45,metalness:.5}),[.34,.06,.42],[0,.03,0],{cast:!0}),q(c,a,[.07,.42,.07],[0,.27,-.15]),q(c,a,[.22,.05,.24],[0,.22,.04]),q(c,G(3815994,{roughness:.4,metalness:.55}),[.22,.03,.22],[0,.3,.05]);let l=q(c,a,[.1,.4,.1],[0,.56,-.11],{cast:!0});l.rotation.x=.12,q(c,G(1973790,{roughness:.35,metalness:.6}),[.085,.16,.085],[0,.79,-.15],{rx:.12}),q(c,G(1842204,{roughness:.3,metalness:.6}),[.07,.12,.07],[0,.39,-.06],{rx:.12}),q(c,G(2235674,{roughness:.5,metalness:.4}),[.18,.035,.18],[0,.31,.09]),q(c,G(3813673,{roughness:.8}),[.2,.008,.2],[0,.332,.09]);let u=new I(this.meteors[2],Zl({roughness:.6,metalness:.2,emissive:5380877,emissiveIntensity:.45}));u.scale.setScalar(.016),u.position.set(0,.395,.11),c.add(u),this.marsStone=u,q(t,a,[.024,.022,.34],[-.3,.99,.1],{ry:.5}),q(t,a,[.16,.02,.02],[-.32,.99,.2],{ry:.5});let d=new L;d.position.set(-1.12,.97,.24),t.add(d);let f=G(7161650,{roughness:.62}),p=G(4007708,{roughness:.7});q(d,G(2825493,{roughness:.8}),[.5,.035,.38],[0,.018,0]),q(d,f,[.22,.16,.22],[.08,.12,-.02],{cast:!0}),q(d,f,[.17,.045,.17],[.08,.22,-.02]),q(d,p,[.06,.055,.06],[.08,.25,-.02]),q(d,f,[.16,.045,.06],[.08,.16,.135],{rx:.2}),q(d,f,[.055,.13,.1],[.2,.14,-.02]),q(d,f,[.06,.04,.1],[.245,.1,-.02]);for(let[e,t]of[[-.14,.08],[.16,.11]])q(d,G(13616818,{roughness:.5}),[.075,.025,.075],[e,.055,t]),q(d,G(14208955,{roughness:.5}),[.062,.06,.062],[e,.095,t]),q(d,G(4860438,{roughness:.3}),[.048,.012,.048],[e,.131,t]);q(t,G(3482392,{roughness:.85}),[.56,.035,.38],[.16,.99,.2],{ry:-.16});for(let e=0;e<5;e++){let n=W(31+e),r=new I(this.meteors[e%this.meteors.length],this.meteorMat);r.scale.setScalar(.011+n()*.008),r.position.set(0+e%3*.16,1.025,.12+Math.floor(e/3)*.15),r.rotation.set(n()*3,n()*3,n()*3),t.add(r)}let m=[[-.78,1.035,.26],[-.36,1.055,.18],[.06,1.04,.28]];for(let e=0;e<3;e++){let n=new I(Xl(51+e,4,1),Zl({roughness:.5,metalness:.55}));n.scale.setScalar(e===1?.027:.024),n.position.set(m[e][0],m[e][1]+.025,m[e][2]),n.rotation.set(.4+e*.7,.3+e*1.2,.2),n.visible=!1,n.castShadow=!0,t.add(n),this.ironStones.push(n);let r=new N(m[e][0],m[e][1],m[e][2]).add(new N(2.4,0,-2.45));this.stoneTargets.push(r)}q(t,G(7035460,{roughness:.95}),[.34,.04,.24],[-.1,.975,.36],{ry:.25}).visible=!1;let h=new L;h.position.set(-1.44,.97,-.2),t.add(h),q(h,a,[.2,.04,.2],[0,.02,0]),q(h,a,[.035,.42,.035],[0,.23,0]),q(h,a,[.56,.03,.035],[0,.43,0]);for(let e of[-.26,.26])q(h,a,[.1,.02,.1],[e,.26,0]),q(h,G(2760984,{roughness:.8}),[.09,.08,.04],[e,.3,0])}marsStone;buildDressing(){let e=this.group,t=new L;t.position.set(4.05,2.55,-4.05),e.add(t);let n=G(3679512,{roughness:.75});q(t,n,[.62,.9,.12],[0,.2,0]),q(t,n,[.74,.12,.16],[0,.68,0]),q(t,G(14076073,{roughness:.7}),[.44,.44,.04],[0,.38,.055]);let r=G(1971986,{roughness:.6}),i=new L;i.position.set(0,.38,.09),q(i,r,[.03,.18,.02],[0,.08,0]),t.add(i);let a=new L;a.position.set(0,.38,.1),q(a,r,[.022,.26,.02],[0,.12,0]),t.add(a),this.clockHands.push(i,a),q(t,G(1774350,{roughness:.5}),[.36,.32,.04],[0,-.12,.055]),q(t,G(11569742,{roughness:.35,metalness:.7}),[.035,.24,.025],[0,-.12,.08]),q(t,G(12819022,{roughness:.3,metalness:.75}),[.13,.13,.025],[0,-.24,.085]),q(e,G(3811097,{roughness:.8}),[1.55,.07,.3],[3.05,2.98,-4.03]);let o=W(909);for(let t=0;t<7;t++){let n=.09+o()*.08;q(e,G([5188900,3030860,4147756,5916464,3490380][t%5],{roughness:.85}),[n,.26+o()*.06,.2],[2.45+t*.17,3.15,-4.04])}let s=$c(256,160,(e,t,n)=>{e.fillStyle=`#c9b995`,e.fillRect(0,0,t,n),e.fillStyle=`#a8926a`;for(let t=0;t<18;t++)e.fillRect(10+t*37%220,12+t*53%130,30,15);e.strokeStyle=`#5f4c33`,e.lineWidth=3,e.strokeRect(8,8,t-16,n-16),e.beginPath(),e.arc(128,80,42,0,Math.PI*2),e.stroke(),e.beginPath(),e.moveTo(40,110),e.bezierCurveTo(90,40,160,130,220,50),e.stroke(),e.fillStyle=`#47392a`,e.font=`20px ${nl}`,e.fillText(`N 62°`,178,34),e.font=`18px ${tl}`,e.fillText(`南极考察`,28,36)});q(e,G(3153941,{roughness:.75}),[1.62,1.04,.08],[1.5,2.3,-4.06]);let c=new I(new Oi(1.46,.88),new ki({map:s,roughness:.86}));c.position.set(1.5,2.3,-4.01),e.add(c);let l=new L;l.position.set(4.5,0,-3.72),l.rotation.y=-.12,e.add(l);let u=G(2962490,{roughness:.45,metalness:.55}),d=G(1909286,{roughness:.5,metalness:.5});q(l,d,[.96,1.45,.72],[0,.94,0],{cast:!0}),q(l,u,[.86,1.3,.08],[0,.95,.38]),q(l,G(11635533,{roughness:.3,metalness:.75}),[.16,.16,.06],[.16,1.1,.44]),q(l,G(1119255,{roughness:.5}),[.1,.1,.04],[.16,1.1,.47]),q(l,G(11635533,{roughness:.3,metalness:.75}),[.06,.34,.06],[-.2,.95,.45]),q(l,G(11635533,{roughness:.3,metalness:.75}),[.26,.05,.05],[-.14,1.08,.46]),q(l,G(11635533,{roughness:.3,metalness:.75}),[.26,.05,.05],[-.14,.82,.46]),q(l,d,[1.06,.1,.8],[0,.17,0]),q(l,G(2238252,{roughness:.8}),[.9,.14,.66],[0,1.74,0]);let f=-4.32,p=2.35;q(e,G(4008475,{roughness:.8}),[.46,.06,.46],[f,.84,p],{cast:!0}),q(e,G(4008475,{roughness:.8}),[.1,.8,.1],[f,.42,p]),q(e,G(4008475,{roughness:.8}),[.44,.06,.44],[f,.04,p]);let m=new I(ql(7,(e,t,n)=>{let r=Yc(e*.42+t*.2,n*.42,5);return r>.56?7109197:r>.5?4160090:2645382},{voxel:.026}),new ki({vertexColors:!0,roughness:.6,metalness:.1}));m.position.set(f,1.08,p),m.rotation.z=.35,m.castShadow=!0,e.add(m);let h=G(11569742,{roughness:.35,metalness:.7});q(e,h,[.04,.47,.04],[-4.48,1.08,2.48],{rx:.2,rz:.15}),q(e,h,[.04,.47,.04],[-4.42,1.08,2.16],{rx:-.3,rz:.1}),q(e,G(3810840,{roughness:.8}),[1.3,.08,.56],[-4.42,.86,.85],{cast:!0}),q(e,G(2825234,{roughness:.85}),[.1,.84,.1],[-4.85,.43,.7]),q(e,G(2825234,{roughness:.85}),[.1,.84,.1],[-4.85,.43,1.05]),q(e,G(4863268,{roughness:.8}),[.46,.07,.42],[-4.48,.94,.85],{cast:!0}),q(e,G(4074012,{roughness:.8}),[.24,.08,.2],[-4.48,1,.85]),q(e,G(4272162,{roughness:.65}),[.42,.3,.24],[-4.5,1.08,.86],{ry:.2}),q(e,G(1906965,{roughness:.4}),[.32,.16,.04],[-4.39,1.08,.95],{ry:.2}),q(e,G(1906193,{roughness:.7}),[.03,.72,.03],[.3,2.98,-.8]),q(e,K(16767394,2.4,{roughness:.4}),[.42,.14,.42],[.3,2.56,-.8]),q(e,G(3811866,{roughness:.7}),[.56,.07,.56],[.3,2.67,-.8]),this.ceilingLight=cl(e,16762002,52,12,[.25,2.35,-.6],{decay:2}),cl(e,16767158,30,10,[.1,2.55,2.3],{decay:2}),ll(e,9414866,1.15,[-5,4.5,8],[0,1.4,-2]),cl(e,16769206,10,4.6,[-2.5,1.6,-3.1],{decay:2}),cl(e,16769206,9,4.4,[-3.95,1.65,-1.25],{decay:2}),cl(e,16769206,9,4.4,[-3.95,1.65,.95],{decay:2}),cl(e,16769206,8,4.2,[4.08,1.55,-2.5],{decay:2})}setIronStones(e){for(let t=0;t<this.ironStones.length;t++)this.ironStones[t].visible=t<e}get marsStoneMesh(){return this.marsStone}update(e){this.dust.update(e),this.steam.update(e),this.lampLight.intensity=34+Math.sin(e*3.1)*.7+Math.sin(e*7.7)*.35,this.ceilingLight.intensity=52+Math.sin(e*1.7)*2.2,this.clockHands.length===2&&(this.clockHands[0].rotation.z=-e*.02,this.clockHands[1].rotation.z=-e*.24)}},Iu=class{group=new L;zhang;chang;holo;officers=[];holoGlow;screenLightA;screenLightB;scanBar;screenMat;constructor(){let e=this.group;e.name=`set:briefing`,q(e,G(16777215,{map:_l(`#1b2632`,`#0a1017`,4,[7,5],4,64),roughness:.42,metalness:.32}),[15,.2,11.5],[0,-.1,1.2],{receive:!0});let t=G(16777215,{map:bl(`#202c38`,`#0e151d`,`#3c5266`,7,[4,2],2),roughness:.72,metalness:.2});q(e,t,[15,4.2,.25],[0,2.1,-4.4],{receive:!0}),q(e,t,[.25,4.2,11.5],[-7.4,2.1,1.2],{receive:!0}),q(e,t,[.25,4.2,11.5],[7.4,2.1,1.2],{receive:!0}),q(e,G(725272,{roughness:.9}),[15,.22,11.5],[0,4.15,1.2],{receive:!0});let n=G(1120803,{roughness:.65,metalness:.3});for(let t of[-6.2,-3.6,3.6,6.2])q(e,n,[.22,4.1,.32],[t,2.05,-4.22]);for(let t of[-4.6,-1.5,1.6,4.7])q(e,n,[.2,.14,11.2],[t,4,1.2]),q(e,K(11131368,1.7,{roughness:.4}),[.34,.045,5.4],[t,3.95,.4]);let r=G(1713456,{roughness:.55,metalness:.35});for(let t of[-1,1]){q(e,r,[1.4,.9,4.8],[t*6.5,.45,1.2]),q(e,r,[1.2,1.1,.2],[t*6.5,1.2,-1.1],{rx:-.3});let n=W(90+t);for(let r=0;r<16;r++)q(e,K(n()<.3?16757086:n()<.5?9298927:6066134,1.8),[.12,.045,.04],[t*6.5+(n()-.5)*.9,.92+n()*.06,-1.6+r*.22])}let i=$c(1024,448,(e,t,n)=>{e.fillStyle=`#041018`,e.fillRect(0,0,t,n),e.strokeStyle=`rgba(105,200,220,0.12)`,e.lineWidth=1;for(let r=0;r<t;r+=32)e.beginPath(),e.moveTo(r,0),e.lineTo(r,n),e.stroke();for(let r=0;r<n;r+=32)e.beginPath(),e.moveTo(0,r),e.lineTo(t,r),e.stroke();e.fillStyle=`rgba(42,132,152,0.24)`,e.fillRect(24,22,t-48,54),e.fillStyle=`#b8edf5`,e.font=`600 28px ${el}`,e.textBaseline=`middle`,e.fillText(`太空军 · 增援未来计划`,44,50),e.fillStyle=`rgba(159,222,234,0.7)`,e.font=`17px ${nl}`,e.textAlign=`right`,e.fillText(`REINFORCE THE FUTURE / PHASE-01`,t-44,52),e.textAlign=`left`,e.fillStyle=`#14527a`,e.beginPath(),e.arc(170,250,86,0,Math.PI*2),e.fill(),e.fillStyle=`#2e8a75`,e.fillRect(108,210,46,24),e.fillRect(160,188,52,30),e.fillRect(182,248,44,46),e.fillRect(122,276,34,30),e.fillStyle=`rgba(230,242,246,0.55)`,e.fillRect(100,234,88,10),e.fillRect(174,284,70,8),e.strokeStyle=`rgba(120,220,235,0.5)`,e.lineWidth=2;for(let t of[118,142])e.beginPath(),e.ellipse(170,250,t,t*.36,-.35,0,Math.PI*2),e.stroke();e.fillStyle=`#ffbe73`,e.fillRect(266,198,10,10),e.fillStyle=`#8de3ef`,e.fillRect(58,268,8,8),e.fillStyle=`#e8f7fa`,e.font=`700 132px ${tl}`,e.fillText(`30`,370,250),e.fillStyle=`#9ed8e2`,e.font=`600 27px ${el}`,e.fillText(`名特遣队军官`,568,206),e.fillStyle=`rgba(190,232,240,0.85)`,e.font=`22px ${el}`,e.fillText(`太空实习 ≥ 12 个月`,568,250),e.fillText(`冬眠前完成 · 即刻启程`,568,288),e.fillStyle=`rgba(255,184,102,0.92)`,e.font=`20px ${el}`,e.fillText(`第一批 · 指挥官：章北海`,568,336),e.strokeStyle=`rgba(140,220,235,0.55)`,e.lineWidth=2,e.strokeRect(832,118,150,40),e.strokeRect(880,168,54,28),e.fillStyle=`rgba(140,220,235,0.35)`,e.fillRect(838,126,34,24),e.fillRect(884,126,44,24),e.fillRect(940,126,34,24);for(let t=0;t<5;t++){let n=14+t*13;e.fillStyle=t===4?`#ffb96e`:`rgba(125,210,226,0.65)`,e.fillRect(836+t*30,350-n,16,n)}e.fillStyle=`rgba(150,210,222,0.55)`,e.font=`14px ${nl}`,e.fillText(`研发储备 / TECH ABYSS`,832,380),e.fillStyle=`rgba(170,235,245,0.045)`;for(let r=0;r<n;r+=4)e.fillRect(0,r,t,1)});q(e,G(659220,{roughness:.5,metalness:.4}),[8.1,3.45,.2],[.2,2.12,-4.26]),this.screenMat=new nr({map:i});let a=new I(new Oi(7.8,3.15),this.screenMat);a.position.set(.2,2.12,-4.14),e.add(a),this.scanBar=q(e,ol(12580095,{transparent:!0,opacity:.12,blending:2,depthWrite:!1}),[7.75,.08,.02],[.2,2.1,-4.11]),q(e,G(1319728,{roughness:.16,metalness:.55}),[7.8,.13,1.9],[0,.8,-1.15],{receive:!0,cast:!0}),q(e,G(923938,{roughness:.45,metalness:.35}),[7.5,.62,1.5],[0,.45,-1.15]),q(e,G(1782594,{roughness:.3,metalness:.45}),[7.7,.035,1.8],[0,.88,-1.15],{receive:!0}),q(e,K(5946834,1.4),[7.6,.025,.035],[0,.86,-.205]);for(let[t,n,r]of[[-2.2,-1,.15],[1.9,-1.2,-.2],[2.8,-.75,.1]])q(e,G(2965325,{roughness:.8}),[.5,.035,.36],[t,.915,n],{ry:r}),q(e,G(13946041,{roughness:.9}),[.42,.02,.28],[t,.94,n],{ry:r});q(e,G(791321,{roughness:.35,metalness:.4}),[.42,.025,.3],[.2,.915,-.7],{ry:.12}),q(e,K(8838120,1.8),[.34,.015,.22],[.2,.932,-.7],{ry:.12}),this.holo=new L,this.holo.position.set(-.05,1.42,-1.15),e.add(this.holo);let o=ql(8,(e,t,n)=>{let r=Math.sin(e*.9+n*.5)+Math.cos(t*.8-n*.4);return r>.78?16757854:r>.25?6280924:2060175},{voxel:.036}),s=new I(o,new nr({vertexColors:!0,transparent:!0,opacity:.74,blending:2,depthWrite:!1}));this.holo.add(s);let c=new I(o,new nr({color:10217456,wireframe:!0,transparent:!0,opacity:.18}));c.scale.setScalar(1.015),this.holo.add(c);for(let e=0;e<2;e++){let t=new L;t.rotation.set(.9+e*.7,e*.6,e*.4);let n=new nr({color:e?16757854:7724262,transparent:!0,opacity:.7,blending:2,depthWrite:!1});for(let r=0;r<22;r++){let i=r/22*Math.PI*2,a=new I(new jr(.08,.02,.03),n);a.position.set(Math.cos(i)*(.36+e*.08),0,Math.sin(i)*(.36+e*.08)),a.rotation.y=-i,t.add(a)}t.rotation.x=1.1+e*.5,t.rotation.z=e*.7,this.holo.add(t)}let l=new I(new jr(.64,.03,.64),G(1120802,{roughness:.4,metalness:.5}));l.position.set(0,.905,-1.15),e.add(l),this.holoGlow=new I(new Oi(1.4,1.1),new nr({color:6805477,transparent:!0,opacity:.07,blending:2,depthWrite:!1,side:2})),this.holoGlow.position.set(-.05,1.32,-1.15),e.add(this.holoGlow);let u=uu();this.zhang=zl({body:u.body,clothes:u.clothes,heightM:1.86}),this.zhang.root.position.set(1.45,0,-2.65),this.zhang.root.rotation.y=-.12,e.add(this.zhang.root);let d=pu();this.chang=zl({body:d.body,clothes:d.clothes,heightM:1.8}),this.chang.root.position.set(-2.2,0,-2.72),this.chang.root.rotation.y=.16,e.add(this.chang.root),[[-5.05,-3.55,.26,1.8],[-4.1,-3.6,.1,1.76],[4.3,-3.6,-.12,1.82],[5.2,-3.55,-.28,1.78]].forEach(([t,n,r,i],a)=>{let o=hu(a,!1),s=zl({body:o.body,clothes:o.clothes,heightM:i,castShadow:!1});s.root.position.set(t,0,n),s.root.rotation.y=r,e.add(s.root),this.officers.push(s)}),this.screenLightA=cl(e,6541283,23,10,[-1.9,2.2,-3.4],{decay:2}),this.screenLightB=cl(e,6541283,20,10,[2.1,2,-3.4],{decay:2}),cl(e,5949660,8,5,[0,1.6,-1.2],{decay:2}),ll(e,16767156,1.65,[2.5,5.2,6.5],[0,1.25,-2.4]),ll(e,5076912,.55,[-6,3,4],[0,1.3,-2.2]),cl(e,16760454,14,9,[-.8,3.1,.2],{decay:2})}update(e){this.holo.rotation.y=e*.28;let t=e*.17%1;this.scanBar.position.y=3.65-t*3.1;let n=.94+.06*Math.sin(e*8.7)*Math.sin(e*2.3);this.screenMat.color.setScalar(n),this.screenLightA.intensity=23*n,this.screenLightB.intensity=20*n,this.holoGlow.material.opacity=.055+.02*Math.sin(e*3.2),this.holoGlow.lookAt(this.holoGlow.position.x,this.holoGlow.position.y+1.2,8)}};function Lu(e,t){let n=Math.sin(e*1.35+t);return{hips:[0,Math.sin(e*.45+t*1.7)*.02,0],neck:[n*.015,Math.sin(e*.3+t)*.07,0],armR:[.28+n*.015,0,.13],armL:[.28+n*.015,0,-.13],legR:[0,0,.03],legL:[0,0,-.03],lift:n*.04}}var Ru=class{group=new L;zhang;officers=[];startX=-4.55;endX=1.15;walkZ=.95;constructor(){let e=this.group;e.name=`set:hall`,q(e,G(16777215,{map:_l(`#495868`,`#26323f`,9,[8,7],4,64),roughness:.28,metalness:.42}),[17,.24,14],[0,-.12,.6],{receive:!0}),q(e,K(7849692,1,{roughness:.4}),[12.5,.02,.06],[0,.012,.6]),q(e,K(7849692,.8,{roughness:.4}),[.06,.02,8.6],[-5.9,.012,-.8]),q(e,K(7849692,.8,{roughness:.4}),[.06,.02,8.6],[5.9,.012,-.8]);let t=new I(new Oi(13.2,6.2),new nr({map:Cl(8)}));t.position.set(0,3.15,-6.42),e.add(t);let n=G(1713973,{roughness:.5,metalness:.45});for(let t of[-6.75,-2.3,2.3,6.75])q(e,n,[.3,6.5,.34],[t,3.2,-6.32],{cast:!1});for(let t of[.12,3.2,6.3])q(e,n,[13.7,.28,.34],[0,t,-6.32]);q(e,n,[14.1,.5,.5],[0,6.42,-6.28]);let r=G(16777215,{map:bl(`#314355`,`#182330`,`#6b8aa0`,12,[3,2],2),roughness:.62,metalness:.22});q(e,r,[.35,6.4,14],[-7.5,3.2,.6],{receive:!0}),q(e,r,[.35,6.4,14],[7.5,3.2,.6],{receive:!0}),q(e,G(1384491,{roughness:.8}),[17,.3,14],[0,6.3,.6],{receive:!0});let i=K(14020086,2,{roughness:.35});for(let t of[-4.6,-1.55,1.55,4.6])q(e,G(2240832,{roughness:.6,metalness:.3}),[.42,.22,11.4],[t,6.08,.2]),q(e,i,[.26,.05,10.4],[t,5.95,.2]);for(let[t,n]of[[-5.95,-4.5],[5.95,-4.5],[-5.95,2.9],[5.95,2.9]])q(e,G(1845817,{roughness:.55,metalness:.35}),[.62,6.2,.62],[t,3.1,n]),q(e,K(8377062,1.6),[.64,.1,.64],[t,2.4,n]);let a=$c(160,512,(e,t,n)=>{e.fillStyle=`#152c44`,e.fillRect(0,0,t,n),e.strokeStyle=`#c9a35e`,e.lineWidth=6,e.strokeRect(9,9,t-18,n-18),e.fillStyle=`#d7b36a`,e.font=`700 46px ${tl}`,e.textAlign=`center`,e.textBaseline=`middle`,[`增`,`援`,`未`,`来`].forEach((n,r)=>e.fillText(n,t/2,86+r*86)),e.fillStyle=`rgba(230,218,190,0.75)`,e.font=`18px ${nl}`,e.fillText(`PHASE-01`,t/2,452)}),o=new I(new Oi(1.45,4.5),new ki({map:a,roughness:.8}));o.position.set(-5.05,3.25,-5.9),o.rotation.y=.32,e.add(o),q(e,G(8018478,{roughness:.4,metalness:.6}),[1.6,.09,.09],[-5.05,5.53,-5.9],{ry:.32}),q(e,G(8018478,{roughness:.4,metalness:.6}),[1.6,.09,.09],[-5.05,.97,-5.9],{ry:.32});let s=$c(384,256,(e,t,n)=>{e.fillStyle=`#06121b`,e.fillRect(0,0,t,n),e.strokeStyle=`rgba(126,214,231,0.55)`,e.lineWidth=3,e.strokeRect(8,8,t-16,n-16),e.fillStyle=`#addfe9`,e.font=`600 24px ${el}`,e.fillText(`第一特遣队 · 花名册`,26,46),e.fillStyle=`#ffc982`,e.font=`700 72px ${tl}`,e.fillText(`30`,28,138),e.fillStyle=`rgba(170,220,230,0.8)`,e.font=`20px ${nl}`,e.fillText(`/ 30  就绪`,118,134),e.font=`16px ${el}`,e.fillText(`太空实习 12 个月 · 冬眠前完成`,28,186),e.fillStyle=`rgba(130,215,230,0.7)`;for(let t=0;t<10;t++)e.fillRect(28+t*33,208,26,8);for(let t=0;t<10;t++)e.fillRect(28+t*33,222,26,8)});q(e,G(1055526,{roughness:.5,metalness:.35}),[2.4,1.7,.14],[5.25,2.95,-5.95],{ry:-.35});let c=new I(new Oi(2.16,1.44),new nr({map:s}));c.position.set(5.12,2.95,-5.87),c.rotation.y=-.35,e.add(c);let l=W(3030);for(let t=0;t<3;t++)for(let n=0;n<10;n++){let r=t*10+n,i=hu((r*2+t)%5,!0),a=[1.76,1.81,1.73,1.84,1.78,1.79,1.72,1.82,1.77,1.8],o=zl({body:i.body,clothes:i.clothes,heightM:a[(r+t*3)%a.length],castShadow:!1});o.root.position.set(-3.6+n*.8,0,-.55-t*1.28),o.root.rotation.y=(l()-.5)*.025,e.add(o.root),this.officers.push(o)}let u=uu();this.zhang=zl({body:u.body,clothes:u.clothes,heightM:1.86,castShadow:!0}),this.zhang.root.position.set(this.startX,0,this.walkZ),this.zhang.root.rotation.y=Math.PI/2,e.add(this.zhang.root),ll(e,14281983,1.35,[2,6.2,5],[0,1.1,-2.2]),ll(e,9159402,1.1,[-3,4.2,-8],[0,1.4,-2]),cl(e,16769726,22,9,[0,5.2,2.4],{decay:2}),cl(e,11067378,14,9,[0,2.8,-4.8],{decay:2}),cl(e,16763276,10,7,[-4.5,3.2,-2.5],{decay:2})}update(e,t,n=!0){this.officers.forEach((t,n)=>{J(t,Lu(e,n*.73))});let r=this.endX-this.startX,i=this.startX,a=0;if(t!==void 0)i=t,a=0;else{let t=Vc((e-140.15)/8.150000000000006);i=this.startX+r*H(t),a=+(t>.01&&t<.99)}if(this.zhang.root.position.x=i,a>.5)this.zhang.root.rotation.y=Math.PI/2,J(this.zhang,Hl(e,1.25));else{let t=+!!n,r=148.3,i=e>=r?H(V(e,r,149.4)):0;this.zhang.root.rotation.y=Math.PI/2-Math.PI/2*i*t;let a=Lu(e*.85,2.2);a.armR=[.3,0,.14],a.armL=[.3,0,-.14],J(this.zhang,a)}}},zu=class{group=new L;rods=[];specialTool=new L;zhang;trayGroup=new L;spindle=new L;finishedRod=new L;roughRod=new L;carriage=new L;dust;washLight;spindleLight;keyLight;fluoroMat;uiMat;running=0;constructor(){let e=this.group;e.name=`set:workshop`,q(e,G(16777215,{map:_l(`#2e3944`,`#161d25`,17,[8,6],4,64),roughness:.46,metalness:.28}),[12.4,.22,9.8],[0,-.11,0],{receive:!0}),q(e,G(11569724,{roughness:.7}),[.08,.016,6.2],[-3.25,.01,.2]),q(e,G(11569724,{roughness:.7}),[.08,.016,6.2],[3.7,.01,.2]);let t=G(16777215,{map:bl(`#3d4b58`,`#1d2630`,`#667c8d`,21,[4,2],2),roughness:.72,metalness:.2});q(e,t,[12.4,3.8,.25],[0,1.9,-4.86],{receive:!0}),q(e,t,[.25,3.8,9.8],[-6.1,1.9,0],{receive:!0}),q(e,t,[.25,3.8,9.8],[6.1,1.9,0],{receive:!0}),q(e,G(1251874,{roughness:.9}),[12.4,.22,9.8],[0,3.76,0],{receive:!0}),q(e,G(2371901,{roughness:.78}),[12.4,.95,.08],[0,.475,-4.72]);for(let t of[-3.6,-1.6,.4,2.4,4.2])q(e,G(1581355,{roughness:.7,metalness:.25}),[12.4,.22,.2],[0,3.62,t]);for(let t of[-4.9,-2.1,.9,3.9])q(e,G(1581355,{roughness:.7,metalness:.25}),[.2,.2,9.8],[t,3.6,0]);q(e,G(7162423,{roughness:.5,metalness:.3}),[12.4,.11,.11],[0,3.42,-4.55]),q(e,G(3758963,{roughness:.5,metalness:.3}),[12.4,.08,.08],[0,3.3,-4.55]);let n=$c(512,256,(e,t,n)=>{let r=W(551);e.fillStyle=`#040a15`,e.fillRect(0,0,t,n);for(let i=0;i<90;i++)e.fillStyle=`rgba(${190+Math.floor(r()*50)},${210+Math.floor(r()*35)},255,${.25+r()*.55})`,e.fillRect(Math.floor(r()*t),Math.floor(r()*n*.56),r()<.12?2:1,r()<.12?2:1);let i=e.createLinearGradient(0,n*.48,0,n);i.addColorStop(0,`rgba(24,48,84,0)`),i.addColorStop(.55,`rgba(26,48,78,0.85)`),i.addColorStop(1,`rgba(42,38,48,0.95)`),e.fillStyle=i,e.fillRect(0,n*.42,t,n*.58);for(let t=0;t<34;t++){let i=8+Math.floor(r()*22),a=18+Math.floor(r()*84),o=t*16-6,s=n-34-a;e.fillStyle=r()<.5?`#0a111c`:`#0c1421`,e.fillRect(o,s,i,a+34);for(let t=0;t<14;t++)r()<.45&&(e.fillStyle=r()<.6?`rgba(255,197,120,0.75)`:`rgba(138,215,236,0.66)`,e.fillRect(o+2+Math.floor(r()*(i-5)),s+3+Math.floor(r()*(a-6)),2,2))}e.fillStyle=`rgba(166,224,236,0.75)`,e.fillRect(392,14,2,n-60),e.fillStyle=`rgba(255,202,128,0.95)`,e.fillRect(390,76,6,8),e.fillRect(390,128,6,8),e.fillStyle=`rgba(160,205,225,0.05)`,e.fillRect(70,0,20,n),e.fillRect(420,0,12,n)});q(e,G(1581612,{roughness:.5,metalness:.4}),[4,2.1,.14],[-3.35,2.42,-4.76]);let r=new I(new Oi(3.7,1.82),new nr({map:n}));r.position.set(-3.35,2.42,-4.67),e.add(r);for(let t of[-5.25,-4.3,-3.35,-2.4,-1.45])q(e,G(1120546,{roughness:.6,metalness:.35}),[.08,1.9,.1],[t,2.42,-4.63]);q(e,G(1120546,{roughness:.6,metalness:.35}),[3.8,.08,.1],[-3.35,2.42,-4.63]),q(e,G(9083816,{roughness:.5,metalness:.4}),[4,.08,.22],[-3.35,1.36,-4.6]);let i=G(4863784,{roughness:.8});G(6188152,{roughness:.55,metalness:.4}),q(e,G(2898244,{roughness:.8}),[.85,2.75,4.9],[-5.6,1.375,-1.2],{cast:!0});for(let t of[.42,1.09,1.76,2.43])q(e,i,[.95,.07,4.95],[-5.52,t,-1.2]);let a=(e,t,n,r,i)=>{let a=new L;a.position.set(e,t,n),a.rotation.y=Math.PI/2+(W(r)()-.5)*.4;let o=G(14673640,{roughness:.55}),s=G(2634299,{roughness:.5,metalness:.3}),c=G(i,{roughness:.5,metalness:.2});return q(a,o,[.18,.16,.66],[0,.28,0]),q(a,o,[.1,.1,.3],[0,.28,.42]),q(a,s,[.22,.2,.2],[0,.28,-.38]),q(a,c,[.56,.035,.26],[0,.28,-.16]),q(a,c,[.035,.42,.24],[0,.28,-.14]),q(a,K(9430255,1.8),[.08,.05,.04],[0,.35,.42]),q(a,s,[.035,.22,.035],[-.12,.13,.16]),q(a,s,[.035,.22,.035],[.12,.13,.16]),q(a,G(3160900,{roughness:.6}),[.42,.025,.5],[0,.012,0]),a};e.add(a(-5.35,1.13,-2.8,1,12999229)),e.add(a(-5.35,1.13,-1.35,2,4095912)),e.add(a(-5.35,1.8,-2.35,3,13672522)),e.add(a(-5.35,1.8,-.55,4,5019788)),e.add(a(-5.35,2.47,-2.8,5,4095912)),e.add(a(-5.35,.46,-1.95,6,10115647));for(let t=0;t<8;t++){let n=W(700+t);q(e,G([4543848,6179388,4150880,6969920][t%4],{roughness:.8}),[.56,.26+n()*.1,.44],[-5.42,2.74,-3.1+t*.52])}q(e,G(3623259,{roughness:.6,metalness:.25}),[.7,2.35,3.6],[5.7,1.175,-2.35],{cast:!0});for(let t=0;t<4;t++){q(e,G(4281962,{roughness:.55,metalness:.28}),[.06,2.15,.8],[5.33,1.18,-3.8+t*.9]),q(e,G(10990780,{roughness:.4,metalness:.5}),[.05,.16,.05],[5.29,1.25,-3.55+t*.9]);for(let n=0;n<3;n++)q(e,G(1516077,{roughness:.7}),[.02,.04,.5],[5.288,2.05-n*.07,-3.45+t*.9])}q(e,G(4863785,{roughness:.85}),[2.2,1.25,.08],[3.25,2.15,-4.69]);for(let t=0;t<5;t++)for(let n=0;n<9;n++)q(e,G(1906192,{roughness:.9}),[.035,.035,.04],[2.28+n*.24,1.68+t*.23,-4.64]);for(let[t,n,r,i]of[[2.42,2.28,.08,.52],[2.72,2.24,.12,.42],[3.08,2.26,.06,.56],[3.48,2.28,.14,.46],[3.88,2.25,.08,.5],[4.14,2.3,.06,.34]])q(e,G(10135472,{roughness:.4,metalness:.6}),[r,i,.045],[t,n,-4.61],{rz:t%.1-.05}),q(e,G(3160900,{roughness:.6}),[r*.55,.12,.06],[t,n+i*.42,-4.6]);q(e,G(4863528,{roughness:.8}),[2.8,.1,.8],[3.5,.92,-4.2],{cast:!0}),q(e,G(2898760,{roughness:.75}),[2.7,.85,.72],[3.5,.44,-4.22]),q(e,G(13281126,{roughness:.5}),[.5,.24,.34],[2.6,1.09,-4.15],{ry:.2}),q(e,G(7162419,{roughness:.8}),[.44,.3,.36],[4.4,1.12,-4.24],{ry:-.15}),q(e,G(9280421,{roughness:.4,metalness:.5}),[.08,.42,.08],[3.15,1.18,-4.18]),q(e,G(2568506,{roughness:.5,metalness:.4}),[.34,.16,.26],[3.15,1.42,-4.18]),q(e,G(3490898,{roughness:.6,metalness:.3}),[1.3,.08,.72],[-3.4,.74,1.55]),q(e,G(3490898,{roughness:.6,metalness:.3}),[1.3,.06,.72],[-3.4,.34,1.55]);for(let t of[-.58,.58])for(let n of[-.3,.3])q(e,G(2305076,{roughness:.6}),[.06,.7,.06],[-3.4+t,.4,1.55+n]);for(let t=0;t<3;t++)q(e,G([5137269,6705470,4152674][t],{roughness:.8}),[.36,.28,.52],[-3.82+t*.42,.55,1.55]);let o=new L;o.position.set(0,0,0),e.add(o);let s=G(2766402,{roughness:.55,metalness:.35}),c=G(3820636,{roughness:.5,metalness:.38}),l=G(7176077,{roughness:.42,metalness:.5}),u=G(9148836,{roughness:.3,metalness:.7}),d=G(1383459,{roughness:.55,metalness:.35}),f=G(12945469,{roughness:.6});q(o,s,[3.85,.86,1.25],[0,.55,-.95],{cast:!0,receive:!0}),q(o,c,[3.95,.12,1.38],[0,1,-.93],{cast:!0}),q(o,d,[3.65,.18,1.08],[0,.14,-.95]);for(let e of[-1.55,1.55])q(o,c,[1,.72,.04],[e,.55,-.31]),q(o,G(1844783,{roughness:.7}),[.82,.56,.03],[e,.55,-.285]),q(o,G(10135472,{roughness:.4,metalness:.5}),[.34,.05,.05],[e,.72,-.25]),q(o,f,[.22,.1,.02],[e-.2,.42,-.265]);q(o,G(1910061,{roughness:.7}),[.5,.7,.04],[0,.55,-.31]),q(o,K(16757322,.7,{roughness:.6}),[.32,.16,.025],[.95,.86,-.3]),q(o,c,[3.9,.75,.08],[0,1.55,-1.6],{cast:!0}),q(o,s,[.1,1.1,1],[-1.95,1.47,-1.05]),q(o,s,[.1,.8,1],[1.95,1.35,-1.05]),q(o,c,[3.4,.12,1],[0,1.08,-.9]),q(o,u,[3.3,.07,.12],[0,1.17,-.56]),q(o,u,[3.3,.07,.12],[0,1.17,-1.24]),q(o,c,[.9,.95,1.05],[-1.36,1.5,-.9],{cast:!0}),q(o,s,[.92,.16,1.08],[-1.36,2,-.9]),q(o,K(9364975,1.5),[.55,.1,.04],[-1.4,1.82,-.36]),q(o,G(2175036,{roughness:.5}),[.62,.42,.04],[-1.36,1.5,-.36]);for(let e=0;e<3;e++)q(o,e===0?K(9430766,1.8):K(15118430,1.2),[.09,.09,.04],[-1.55+e*.19,1.54,-.33]);q(o,l,[.52,.14,.03],[-1.36,1.24,-.35]);let p=new L;p.position.set(-.82,1.45,-.8),o.add(p),q(p,G(3753296,{roughness:.4,metalness:.6}),[.24,.5,.5],[0,0,0]),q(p,u,[.18,.58,.58],[.12,0,0]);for(let e=0;e<3;e++){let t=e/3*Math.PI*2+.3,n=q(p,d,[.24,.17,.15],[.16,Math.cos(t)*.21,Math.sin(t)*.21]);n.rotation.x=t}let m=new N(-.62,1.45,-.8);this.spindle.position.copy(m),o.add(this.spindle);let h=new I(Ql(14,3,31),new ki({vertexColors:!0,roughness:.5,metalness:.55}));h.rotation.y=Math.PI/2,this.finishedRod.add(h),this.finishedRod.userData.mesh=h,this.spindle.add(this.finishedRod);let g=new I(Ql(8,5,37),new ki({vertexColors:!0,roughness:.6,metalness:.42}));g.rotation.y=Math.PI/2,this.roughRod.add(g),this.roughRod.userData.mesh=g,this.spindle.add(this.roughRod),o.add(this.carriage),q(this.carriage,s,[.54,.2,.62],[0,0,0],{cast:!0}),q(this.carriage,c,[.3,.3,.34],[0,.18,.1]),q(this.carriage,s,[.24,.12,.28],[0,.33,.16]),q(this.carriage,d,[.12,.12,.38],[0,.3,.36]);let _=K(16766090,.4,{roughness:.35,metalness:.5});q(this.carriage,_,[.08,.08,.1],[0,.3,.6]),q(this.carriage,G(11569742,{roughness:.4,metalness:.55}),[.06,.06,.06],[0,.3,.52]),this.carriage.position.set(-.3,1.16,-1.16),this.carriage.userData.insertMat=_,q(o,s,[.42,.52,.7],[1.02,1.34,-1.04]),q(o,d,[.06,.62,.06],[-1.72,2.38,-1.38]),q(o,K(6612642,2),[.14,.16,.14],[-1.72,2.74,-1.38]),q(o,K(15118686,1),[.14,.12,.14],[-1.72,2.58,-1.38]);let v=new L;v.position.set(1.98,0,.28),v.rotation.y=.42,e.add(v),q(v,s,[.62,1.22,.46],[0,.61,0],{cast:!0}),q(v,c,[.72,.1,.56],[0,1.26,0],{cast:!0}),q(v,l,[.68,.5,.12],[0,1.44,.08],{rx:-.48}).position.set(0,1.5,.06);let y=$c(256,192,(e,t,n)=>{e.fillStyle=`#061015`,e.fillRect(0,0,t,n),e.fillStyle=`#7fe0c8`,e.font=`600 15px ${nl}`,e.fillText(`NC-07 / IRON METEORITE`,12,22),e.fillStyle=`#d2b16e`,e.fillText(`PROGRAM  CUT-36`,12,44),e.fillStyle=`#a8e6ed`,e.font=`14px ${nl}`,e.fillText(`SPINDLE   2400 RPM`,12,72),e.fillText(`FEED      0.08 mm/r`,12,94),e.fillText(`SEGMENT   07 / 36`,12,116),e.fillText(`COOLANT   OFF`,12,138),e.fillStyle=`#24323c`,e.fillRect(12,152,232,10),e.fillStyle=`#ffbe6e`,e.fillRect(12,152,126,10),e.fillStyle=`rgba(140,225,235,0.09)`;for(let r=0;r<n;r+=4)e.fillRect(0,r,t,1)});this.uiMat=new nr({map:y});let b=new I(new Oi(.56,.4),this.uiMat);b.position.set(0,1.51,.125),b.rotation.x=-.48,v.add(b);for(let e=0;e<5;e++)q(v,e===0?K(7333024,1.8):e===1?K(15053148,1.4):G(1910576,{roughness:.5}),[.07,.035,.07],[-.22+e*.11,1.325,.2]);q(v,G(12862003,{roughness:.5}),[.12,.05,.12],[.2,1.33,.18]),this.trayGroup.position.set(1.02,.94,1.35),e.add(this.trayGroup),q(this.trayGroup,G(2503228,{roughness:.5,metalness:.35}),[.98,.82,.72],[0,-.41,0],{cast:!0}),q(this.trayGroup,G(4150115,{roughness:.5,metalness:.3}),[1.02,.05,.76],[0,.03,0]),q(this.trayGroup,G(1383459,{roughness:.8}),[.86,.03,.62],[0,.065,0]);let x=new ki({vertexColors:!0,roughness:.46,metalness:.55}),S=[1,2,3,4,5,6].map(e=>Ql(8,3,e+40));for(let e=0;e<6;e++)for(let t=0;t<6;t++){let n=new I(S[(e*6+t)%S.length],x);n.scale.setScalar(.022),n.position.set(-.33+t*.132,.112,-.24+e*.097),n.rotation.y=(e+t)*.03,n.visible=!1,this.trayGroup.add(n),this.rods.push(n)}q(this.trayGroup,G(6188152,{roughness:.4,metalness:.55}),[.2,.09,.16],[.36,.1,.24]),q(this.trayGroup,G(4865587,{roughness:.9}),[.16,.03,.12],[.36,.155,.24]),this.specialTool.position.set(-.46,.15,.25),this.specialTool.rotation.y=.55,this.specialTool.scale.setScalar(.72),this.trayGroup.add(this.specialTool),q(this.specialTool,G(10135730,{roughness:.35,metalness:.65}),[.07,.06,.26],[0,0,0]),q(this.specialTool,G(13739869,{roughness:.35,metalness:.65}),[.11,.08,.08],[0,0,-.14]),q(this.specialTool,G(2963522,{roughness:.5,metalness:.5}),[.05,.12,.14],[0,.06,.05]),this.specialTool.visible=!1,this.fluoroMat=K(13624562,1.8,{roughness:.35});for(let[t,n,r]of[[-3.2,-1.8,3.2],[1.6,-1.8,3.2],[-3.2,1.7,3.2],[2.2,1.7,2.6]])q(e,G(2503229,{roughness:.6,metalness:.3}),[.34,.12,r+.2],[t,3.55,n]),q(e,this.fluoroMat,[.2,.045,r],[t,3.47,n]);q(e,K(5494170,1.6),[.5,.18,.04],[5.3,3.05,-3.6],{ry:-.2});let C=du();this.zhang=zl({body:C.body,clothes:C.clothes,heightM:1.86,castShadow:!0}),this.zhang.root.position.set(2.24,0,.64),this.zhang.root.rotation.y=-2.25,e.add(this.zhang.root),this.dust=new ul(e,90,dl(16769200,{opacity:.8,blending:2}));for(let e=0;e<90;e++){let t=W(9e3+e*17);this.dust.add({origin:[-.52+t()*.86,1.46+(t()-.5)*.08,-.7+(t()-.5)*.14],velocity:[(-.3+t()*.8)*.7,.18+t()*.55,.2+t()*.55],accel:[0,-3.2,0],birth:t()*.9,life:.5+t()*.55,size:.006+t()*.011,color:t()<.4?16773577:t()<.75?16761197:10128508,loop:!0,tail:.15,spin:[t()*9,t()*8,t()*7]})}this.keyLight=cl(e,13624575,26,15,[.6,3.1,1.4],{decay:2,castShadow:!0,shadowSize:512,bias:-.003}),this.washLight=cl(e,16765601,9,5.5,[-.25,2.05,-.15],{decay:2}),this.spindleLight=cl(e,16763269,5,3.5,[-.15,1.5,-.35],{decay:2}),cl(e,7316440,10,8,[-2.9,2.6,-3.5],{decay:2}),cl(e,16760712,9,7,[3.2,2.8,-3.4],{decay:2}),ll(e,4482447,.75,[-5,4,5],[0,1.2,-1]),cl(e,16768180,16,6,[1.15,2.15,2],{decay:2})}cutProgress(e){return e<=152.6?.02:e<160.2?.02+(.36-.02)*Vc((e-154.3)/(160.2-154.3)):e<161?.36:e<166.8?.36+(.69-.36)*Vc((e-161)/(166.8-161)):e<167.44?.69:e<172.9?.69+.28*Vc((e-167.44)/(172.9-167.44)):.97}cuttingAt(e){return+(e>=154.8&&e<=160.2||e>=161&&e<=166.8||e>=167.44&&e<=172.9)}update(e){let t=.08+.84*this.cutProgress(e),n=this.cuttingAt(e);this.running=Vc(this.running+(n?.08:-.03));let r=n?1:e>172.9?Math.max(.08,1-V(e,172.9,174.6)*.92):Math.max(.08,V(e,151.8,153.6));this.spindle.rotation.x=e*17.5*r;let i=this.finishedRod.userData.mesh;this.finishedRod.position.x=t/2,i.scale.set(.043,.043,t/.602*.043);let a=this.roughRod.userData.mesh,o=Math.max(.02,.96-t);this.roughRod.position.x=t+o/2,a.scale.set(.05,.05,o/.4*.05),this.roughRod.visible=o>.03,this.carriage.position.x=-.62+t;let s=this.carriage.userData.insertMat;s.emissiveIntensity=n?2.2+Math.sin(e*31)*.8:.15,this.washLight.intensity=n?9+Math.sin(e*19)*1.2:4,this.spindleLight.intensity=n?5+Math.sin(e*24)*1.2:1.2;let c=n===1;this.dust.mesh.visible=c,c&&this.dust.update(e);let l=e>168.2&&e<176.5?(Math.sin(e*41)>.55?.55:1)*(Math.sin(e*13)>-.8?1:.4):1;this.fluoroMat.emissiveIntensity=1.8*l,this.keyLight.intensity=26*(.95+.05*l),this.uiMat.color.setScalar(.9+.1*Math.sin(e*7))}setRodCount(e){for(let t=0;t<this.rods.length;t++)this.rods[t].visible=t<e}showSpecialTool(e){this.specialTool.visible=e}},Bu=class{group=new L;zhang;pistol;rounds=[];clothL;clothR;beefGroup=new L;embeddedRods=[];fragmentsGroup=new L;knifeAnim=new L;spareMag=new L;holeMeshes=[];tray;lampLight;flashLight;lampGroup=new L;stairLight;stairGlow;dust;smoke;bulbMat;beefMat;clothOpen=0;bulletHolePositions=[];constructor(){let e=this.group;e.name=`set:basement`,q(e,G(16777215,{map:_l(`#34322f`,`#171615`,27,[4,4],4,64),roughness:.86}),[5.2,.22,4.8],[0,-.11,.15],{receive:!0});let t=G(16777215,{map:hl(`#59483d`,`#2a211b`,39,[4,2],6,2),roughness:.95});q(e,t,[5.2,2.7,.25],[0,1.35,-2.28],{receive:!0}),q(e,t,[.25,2.7,4.8],[-2.6,1.35,.15],{receive:!0}),q(e,t,[.25,2.7,4.8],[2.6,1.35,.15],{receive:!0});let n=G(2826780,{roughness:.98});q(e,n,[1.05,.6,.02],[1.9,1.72,-2.145]),q(e,n,[.6,.9,.02],[-2.25,1.05,-2.145]),q(e,G(16777215,{map:gl(`#2f2924`,`#16120f`,13,[4,4],6),roughness:.95}),[5.2,.22,4.8],[0,2.62,.15],{receive:!0});let r=G(2103313,{roughness:.9});for(let t of[-1.75,-.55,.65,1.85])q(e,r,[5.2,.2,.17],[0,2.46,t]);q(e,r,[.18,.2,4.8],[.95,2.42,.15]);let i=G(4866104,{roughness:.5,metalness:.4});q(e,i,[5.1,.1,.1],[0,2.3,-2.06]),q(e,i,[5.1,.07,.07],[0,2.22,-1.96]),q(e,i,[.09,1.9,.09],[2.3,1.35,-2.06]),q(e,i,[.09,.09,2.6],[2.3,2.28,-.8]);for(let t of[-1.9,-.3,1.25])q(e,G(3881270,{roughness:.55,metalness:.45}),[.16,.24,.16],[t,2.3,-2.06]);q(e,G(4865849,{roughness:.75,metalness:.25}),[.34,.72,1.3],[2.42,.55,-.9],{cast:!0});for(let t=0;t<6;t++)q(e,G(2761761,{roughness:.8}),[.05,.05,1.1],[2.24,.28+t*.11,-.9]);q(e,i,[.11,1.5,.11],[2.42,1.75,-1.55]),q(e,i,[.09,.09,1.7],[2.42,2.42,-1.9]),q(e,G(4016719,{roughness:.55,metalness:.35}),[.18,.65,.5],[-2.42,1.75,.6],{cast:!0}),q(e,G(2239536,{roughness:.6}),[.06,.52,.38],[-2.31,1.75,.6]),q(e,K(16757322,1.6),[.04,.08,.08],[-2.27,1.88,.72]),q(e,K(8315080,1.2),[.04,.08,.08],[-2.27,1.88,.6]),q(e,G(329223,{roughness:.95}),[.13,1.88,.92],[-2.47,.95,-.75]);let a=G(3680800,{roughness:.8});q(e,a,[.2,2.02,.12],[-2.42,1,-1.25],{cast:!0}),q(e,a,[.2,2.02,.12],[-2.42,1,-.25],{cast:!0}),q(e,a,[.2,.14,1.08],[-2.42,1.99,-.75]),this.stairGlow=q(e,ol(16761210,{transparent:!0,opacity:.85}),[.05,1.7,.02],[-2.4,.94,-1.23]),this.stairLight=cl(e,16753754,4.5,3.6,[-1.95,1.55,-.85],{decay:2});for(let t=0;t<3;t++)q(e,G(3421494,{roughness:.9}),[.42,.18,.86-t*.12],[-2.28+t*.02,.1+t*.18,-.75]);q(e,G(4930090,{roughness:.85}),[.66,.62,.7],[-2.05,.31,.72],{cast:!0}),q(e,G(4141348,{roughness:.85}),[.55,.46,.55],[-2.02,.85,.7],{cast:!0}),q(e,G(4930090,{roughness:.85}),[.58,.52,.62],[-2.08,.26,1.45],{cast:!0});let o=-.92,s=-1.62;q(e,G(3615264,{roughness:.82}),[2.95,.12,1.06],[o,.92,s],{cast:!0,receive:!0}),q(e,G(1910058,{roughness:.6,metalness:.3}),[2.8,.05,.96],[o,.835,s]);for(let t of[-2.22,.3])for(let n of[-2.02,-1.2])q(e,G(2760729,{roughness:.85}),[.12,.82,.12],[t,.42,n]);q(e,G(3155486,{roughness:.85}),[1,.34,.84],[-1.72,.66,-1.64]);for(let t=0;t<2;t++)q(e,G(3943971,{roughness:.8}),[.9,.13,.03],[-1.72,.6+t*.19,-1.21]),q(e,G(11635533,{roughness:.4,metalness:.6}),[.18,.025,.035],[-1.72,.6+t*.19,-1.19]);q(e,G(16777215,{map:xl(`#36332c`,`#1d1b17`,5,[2,2]),roughness:.98}),[2.2,.02,1.45],[-.6,.012,-1.25],{receive:!0});let c=G(4341820,{roughness:.65,metalness:.35});for(let[t,n,r,i]of[[-2.08,.99,-1.76,.1],[-1.92,.98,-1.6,.07],[-2.16,.985,-1.55,.06]])new I(Ql(5,4,Math.floor(t*100)),G(16777215,{roughness:.8})),q(e,c,[i*1.7,i,i*1.3],[t,n,r],{ry:t,rx:r}),q(e,G(3091497,{roughness:.7,metalness:.3}),[i,i*.8,i],[t+.05,n+.035,r+.04],{ry:r*2});q(e,G(10135474,{roughness:.4,metalness:.55}),[.03,.03,.3],[-.24,.96,-1.76],{ry:.4}),q(e,G(9256240,{roughness:.75}),[.04,.04,.14],[-.18,.96,-1.6],{ry:.4}),q(e,G(14275523,{roughness:.55}),[.06,.06,.22],[-.42,.975,-1.82],{ry:-.3}),q(e,G(4025999,{roughness:.55}),[.065,.02,.12],[-.4,1.01,-1.8],{ry:-.3});for(let t=0;t<7;t++){let n=W(70+t);q(e,G(11566157,{roughness:.4,metalness:.55}),[.055,.055,.075],[-.32+n()*.22,.955+n()*.04,-1.82+n()*.16],{ry:n()*3})}q(e,G(2829100,{roughness:.7}),[.52,.03,.36],[-.9,.955,-1.93]),q(e,G(7023394,{roughness:.95}),[.26,.03,.2],[-.56,.966,-1.92],{ry:.2}),q(e,G(2567476,{roughness:.45,metalness:.55}),[.055,.04,.2],[-.58,.97,-1.5],{ry:.25}),q(e,G(2567476,{roughness:.45,metalness:.55}),[.055,.04,.2],[-.49,.97,-1.44],{ry:.4}),q(e,G(3488574,{roughness:.65}),[.5,.3,.26],[-1.55,1.46,-2.1],{cast:!0}),q(e,G(1645598,{roughness:.5}),[.34,.16,.03],[-1.62,1.48,-1.96]),q(e,G(7371392,{roughness:.4,metalness:.5}),[.09,.09,.05],[-1.36,1.44,-1.95]),this.tray=new L,this.tray.position.set(-.9,.935,-1.58),e.add(this.tray),q(this.tray,G(1777185,{roughness:.6,metalness:.25}),[.98,.035,.7],[0,.017,0]),q(this.tray,G(3813417,{roughness:.92}),[.9,.012,.62],[0,.045,0]);let l=G(7037260,{roughness:.6,metalness:.15}),u=G(11631693,{roughness:.36,metalness:.62}),d=G(4143154,{roughness:.6,metalness:.4}),f=Ql(5,3,77);for(let e=0;e<36;e++){let t=Math.floor(e/6),n=e%6,r=new L;r.position.set(-.36+n*.145,.072,-.255+t*.102),r.rotation.y=(W(300+e)()-.5)*.12,this.tray.add(r),q(r,l,[.075,.07,.105],[0,0,-.02]),q(r,G(4866613,{roughness:.7}),[.076,.072,.02],[0,0,.032]);let i=new L;q(i,u,[.058,.058,.07],[0,0,.075]),q(i,G(13802080,{roughness:.3,metalness:.6}),[.042,.042,.03],[0,0,.118]),r.add(i);let a=new I(f,d);a.scale.set(.021,.021,.021),a.rotation.y=Math.PI/2,a.position.set(0,0,.09),a.visible=!1,r.add(a);let o=181.15+(e/35)**.92*16.55;this.rounds.push({group:r,head:i,meteor:a,convertAt:o,index:e})}this.spareMag.position.set(-.45,.985,-1.2),this.spareMag.rotation.y=.3,e.add(this.spareMag),q(this.spareMag,G(2567476,{roughness:.45,metalness:.55}),[.055,.04,.2],[0,0,0]),q(this.spareMag,G(12554840,{roughness:.4,metalness:.55}),[.045,.045,.035],[0,.01,.085]);let p=1.25,m=-1.78;q(e,G(3812385,{roughness:.85}),[.78,.86,.62],[p,.43,m],{cast:!0}),q(e,G(2896954,{roughness:.65,metalness:.2}),[.84,.06,.68],[p,.89,m]);let h=1.16;q(e,G(4015174,{roughness:.96}),[.5,.5,.09],[p,h,-1.84]);let g=Sl(5);this.beefMat=new ki({map:g,roughness:.52,metalness:.02}),q(this.beefGroup,this.beefMat,[.4,.37,.2],[0,0,0],{cast:!0}).position.set(0,0,0),q(this.beefGroup,G(14927798,{roughness:.6}),[.41,.055,.21],[0,.165,0]),q(this.beefGroup,G(14203046,{roughness:.62}),[.05,.28,.19],[.185,-.02,0]),q(this.beefGroup,G(13211011,{roughness:.65}),[.24,.035,.02],[-.03,-.06,.102],{rz:.3}),q(this.beefGroup,G(13211011,{roughness:.65}),[.18,.03,.02],[.04,.06,.102],{rz:-.2});for(let e=0;e<4;e++){let t=e/4*Math.PI*2+.4,n=new I(Ql(5,3,50+e),d);n.scale.set(.028,.028,.028),n.rotation.x=-Math.PI/2,n.position.set(-.115+e%2*.2+Math.cos(t)*.03,-.09+Math.floor(e/2)*.17+Math.sin(t)*.02,.08),this.embeddedRods.push(n),this.beefGroup.add(n)}this.fragmentsGroup.position.set(p,.9,-1.5),e.add(this.fragmentsGroup);for(let e=0;e<4;e++){let t=-.24+e%2*.19,n=-.08+Math.floor(e/2)*.17;q(this.fragmentsGroup,G(5917762,{roughness:.95}),[.12,.012,.11],[t,.006,n]);let r=W(200+e);for(let e=0;e<15;e++){let e=.014+r()*.03;q(this.fragmentsGroup,G(r()<.25?9274232:r()<.6?3813932:5325882,{roughness:.85}),[e*(.8+r()),e*(.6+r()*.6),e*(.7+r()*.7)],[t+(r()-.5)*.12,.02+r()*.035,n+(r()-.5)*.11],{ry:r()*3,rx:r()*1.5,rz:r()*1.5})}}this.fragmentsGroup.visible=!1,e.add(this.beefGroup),this.beefGroup.position.set(p,h,-1.77);let _=G(16777215,{map:xl(`#465055`,`#262d31`,15,[2,2]),roughness:.97}),v=G(2304558,{roughness:.9}),y=new L,b=new L;y.position.set(1.1425,h,-1.665),b.position.set(1.3575,h,-1.665),e.add(y,b),this.clothL=y,this.clothR=b,q(y,_,[.215,.45,.055],[0,0,0],{cast:!0}),q(b,_,[.215,.45,.055],[0,0,0],{cast:!0}),q(y,v,[.2,.055,.062],[-.005,.19,0]),q(b,v,[.2,.055,.062],[.005,.19,0]),q(y,v,[.04,.45,.064],[-.09,0,0]),q(b,v,[.04,.45,.064],[.09,0,0]),q(y,G(8227731,{roughness:.7}),[.035,.36,.065],[.02,-.02,0]),q(b,G(8227731,{roughness:.7}),[.035,.36,.065],[-.02,-.02,0]),q(y,G(7306112,{roughness:.9}),[.15,.09,.062],[-.005,-.13,0]),q(b,G(7306112,{roughness:.9}),[.15,.09,.062],[.005,-.13,0]);let x=G(526344,{roughness:.95});[[-.13,-.1],[-.05,.12],[.13,-.04],[.07,-.13],[.155,.105]].forEach(([t,n],r)=>{let i=q(e,x,[.052,.052,.012],[p+t,h+n,-1.6300000000000001]);i.rotation.z=r*.7,i.visible=!1,this.holeMeshes.push(i);let a=q(e,G(7170659,{roughness:.95}),[.08,.08,.008],[p+t,h+n,-1.6360000000000001]);a.rotation.z=.3+r*.5,a.visible=!1,this.holeMeshes.push(a)}),e.add(this.knifeAnim),q(this.knifeAnim,G(9345700,{roughness:.32,metalness:.7}),[.03,.24,.012],[0,.12,0],{}),q(this.knifeAnim,G(4861730,{roughness:.8}),[.04,.12,.03],[0,-.05,0]),q(this.knifeAnim,G(12227160,{roughness:.4,metalness:.6}),[.09,.02,.03],[0,.01,0]),this.knifeAnim.visible=!1,this.knifeAnim.position.set(1.15,1.26,-1.52),this.lampGroup.position.set(-.25,2.44,.12),e.add(this.lampGroup),q(this.lampGroup,G(1249810,{roughness:.7}),[.025,.46,.025],[0,-.23,0]),q(this.lampGroup,G(2959139,{roughness:.6,metalness:.3}),[.11,.1,.11],[0,-.48,0]),this.bulbMat=new nr({color:16769197});let S=new I(new jr(.11,.15,.11),this.bulbMat);S.position.set(0,-.585,0),this.lampGroup.add(S),this.lampLight=cl(e,16757868,25,10,[0,-.62,0],{castShadow:!0,shadowSize:512,bias:-.003,decay:2}),this.lampGroup.add(this.lampLight),q(e,ol(16760954,{transparent:!0,opacity:.028,depthWrite:!1,blending:2}),[.2,1.6,.2],[-.25,1.5,.12],{rz:.2,rx:.16}),ll(e,4084856,.5,[1.5,3.2,4],[0,1.1,-1]),cl(e,16762768,8.5,5.5,[.55,2.05,.1],{decay:2}),this.flashLight=cl(e,16761466,0,9,[.2,1.55,-.55],{decay:2}),this.dust=new ul(e,40,dl(16766108,{opacity:.36,blending:2}));for(let e=0;e<40;e++){let t=W(600+e*13);this.dust.add({origin:[-1.4+t()*2.8,.9+t()*1.5,-2+t()*2.2],velocity:[(t()-.5)*.05,.01+t()*.03,(t()-.5)*.05],birth:t()*8,life:8+t()*5,size:.008+t()*.013,color:t()<.5?16765068:16770236,loop:!0,tail:.15,spin:[t(),t(),t()]})}this.smoke=new ul(e,60,new nr({color:14276043,transparent:!0,opacity:.16,depthWrite:!1}));for(let e=0;e<60;e++){let t=W(850+e*7);this.smoke.add({origin:[.3+(t()-.5)*1.3,1.42+(t()-.5)*.3,-.6+(t()-.5)*.9],velocity:[(t()-.5)*.18,.06+t()*.12,(t()-.5)*.15],birth:210.62+Math.floor(e/15)*1.9+t()*.25,life:2.6+t()*2.4,size:.05+t()*.1,grow:3.2,color:t()<.5?13881544:12171184,tail:.45})}let C=du();this.zhang=zl({body:C.body,clothes:C.clothes,heightM:1.86,castShadow:!0}),this.zhang.root.position.set(-.35,0,.55),this.zhang.root.rotation.y=Math.PI,e.add(this.zhang.root),this.pistol=wu(),this.pistol.group.visible=!1,this.zhang.anchors.handR.add(this.pistol.group),this.zhang.anchors.handL.add(ju()),this.zhang.anchors.handL.children[0].visible=!1}setBundle(e){let t=Vc(e.open);this.clothOpen=t;let n=U(t)*1.85;this.clothL.position.x=1.1425-t*.3,this.clothR.position.x=1.3575+t*.3,this.clothL.rotation.y=n,this.clothR.rotation.y=-n,this.clothL.position.z=-1.665-t*.02,this.clothR.position.z=-1.665-t*.02,this.clothL.position.y=1.16+t*.04,this.clothR.position.y=1.16+t*.04;let r=1-Vc(t*2.2);for(let t=0;t<this.holeMeshes.length;t++){let n=Math.floor(t/2);this.holeMeshes[t].visible=e.holes>n&&r>.05,this.holeMeshes[t].material.transparent=!1}this.clothL.visible=t<.985,this.clothR.visible=t<.985,this.embeddedRods.forEach(t=>t.visible=e.embedded),this.beefGroup.visible=!0,this.fragmentsGroup.visible=e.fragments}updateRounds(e){for(let t of this.rounds){let n=e>=t.convertAt-.06;t.head.visible=!n,t.meteor.visible=n;let r=t.index>=32&&e>=199.6;t.group.visible=!r}}update(e){let t=Math.sin(e*.85)*.045;this.lampGroup.rotation.z=t,this.lampGroup.rotation.x=Math.cos(e*.67)*.025,this.lampLight.intensity=25+Math.sin(e*5.3)*.9+Math.sin(e*11.7)*.5,this.dust.update(e),this.smoke.update(e),this.updateRounds(e);let n=e<231.05;this.lampLight.intensity=n?this.lampLight.intensity:0,this.bulbMat.color.setHex(n?16769197:2762016),this.stairLight.intensity=n?4.5:.4,this.stairGlow.visible=!1,this.zhang.anchors.handL.children[0]&&(this.zhang.anchors.handL.children[0].visible=e<202)}},Vu={opening:{start:0,end:8},hutong:{start:8,end:16},collectorWide:{start:16,end:27},tea:{start:27,end:42},cabinetTour:{start:42,end:52},microscope:{start:52,end:57},teacup:{start:57,end:65},stones:{start:65,end:82},price:{start:82,end:98},elevator:{start:98,end:112},shipyard:{start:112,end:122},briefing:{start:122,end:140},officers:{start:140,end:150},workshopWide:{start:150,end:164},workshopClose:{start:164,end:178},basementAssemble:{start:178,end:202},basementTest:{start:202,end:220},basementAftermath:{start:220,end:232},orbitApproach:{start:232,end:244},waiting:{start:244,end:258},lineup:{start:258,end:272},targets:{start:272,end:282},prep:{start:282,end:292},fire:{start:292,end:303},flight:{start:303,end:313},impact:{start:313,end:324},coda:{start:324,end:338},credits:{start:338,end:348}};Object.keys(Vu);function Hu(){let e=[],t=.28,n=293,r=0;for(let i=0;i<3;i+=1){for(let a=0;a<10;a++)e.push({time:Number(n.toFixed(3)),target:i,index:a,round:r}),r++,n+=t;n-=t,n+=1.1600000000000001}return e}var Uu=Hu();Uu[0].time,Uu[Uu.length-1].time;var Wu=[Uu[10].time-.82,Uu[20].time-.82],Gu=258.2,Ku=258.35,qu=258.85,Ju=.125,Yu=3.2,Xu=263.9,Zu=.052,Qu=[313.12,313.42,313.72,314.02,314.3],$u=315.15,ed={opening:``,hutong:`旧城 · 胡同深处`,collectorWide:`陨石收藏者之家`,tea:`陨石收藏者之家 · 会客室`,cabinetTour:`陨石收藏者之家 · 藏石廊`,microscope:`工作台 · 火星陨石`,teacup:`陨石收藏者之家 · 会客室`,stones:`陨石收藏者之家 · 工作台`,price:`陨石收藏者之家 · 工作台`,elevator:`同步轨道 · 太空电梯`,shipyard:`同步轨道 · 星舰船坞`,briefing:`太空军 · 作战会议室`,officers:`第一特遣队 · 启程前`,workshopWide:`太空军研究所 · 模型车间`,workshopClose:`模型车间 · 数控机床`,basementAssemble:`隐蔽地下室 · 工作台`,basementTest:`隐蔽地下室 · 试射`,basementAftermath:`隐蔽地下室 · 检验`,orbitApproach:`同步轨道 · 距黄河站 5 公里`,waiting:`同步轨道 · 日落时分`,lineup:`黄河站 · 气闸舱外`,targets:`光学瞄具 · 前排正中`,prep:`同步轨道 · 射击阵位`,fire:`同步轨道 · 三十次击发`,flight:`光学瞄具 · 弹道飞行`,impact:`黄河站 · 合影队列`,coda:`同步轨道 · 暮色`,credits:``},td=15.036,nd=new N(0,-13.5,-10),rd=new N(0,-16.5,-12),id=new N(0,-22.5,-30),ad=new N(-11.5,9.2,-30),od=new N(-7.82,7.55,-27.65),sd=.358,cd=42,ld=84;function ud(e,t,n){let r=(e+.5-ld/2)/cd,i=(t+.5-ld/2)/cd,a=(n+.5-ld/2)/cd,o=Zc(r*2.45+3.1,i*2.45+1.3,a*2.45+5.7,4,13)+.085*Math.sin(r*4.6+1.2)*Math.cos(a*4-.6)+.045*Math.cos(i*5+a*3);o+=.06*(Jc(e+3,t,n+7)-.5);let s=Zc(r*4.4+7.7,i*4.4+2.2,a*4.4+1.1,3,41),c=Jc(e+11,t+5,n+2);if(Math.abs(i)>.815+(o-.5)*.16)return c<.25?13097186:c<.6?15200500:14214892;let l;return o>.535?(l=Math.abs(i)<.22&&o>.57?c<.4?7241030:c<.75?9405270:6190146:o>.615?c<.45?8289647:c<.8?9341564:7039836:c<.3?3108691:c<.62?4161368:c<.86?5080660:6982223,i>.6&&o<.61&&(l=c<.5?7176026:8031075)):l=o>.5?c<.45?1994130:c<.8?1728648:2325146:c<.35?800099:c<.7?1066619:c<.9?1397643:801389,s>.625&&i>-.72&&c>.12&&(l=c<.5?13885671:c<.85?12111579:15003121),Qc(l,.06,()=>c)}var dd=[{count:9,y:4.82,z:-8.85,x0:-2,step:.5},{count:11,y:5.78,z:-9.75,x0:-2.5,step:.5},{count:10,y:6.72,z:-10.65,x0:-2.25,step:.5}],fd=[3,4,5],pd=[13,27];function md(e,t,n=1){let r=Math.sin(e*.54+t),i=Math.sin(e*.37+t*1.6),a=Math.cos(e*.44+t*.7);return{hips:[-.04+r*.025*n,i*.07*n,a*.02*n],neck:[.02+r*.03*n,i*.1*n,0],armR:[-.18+r*.06*n,.02,.22+i*.05*n],armL:[-.18+r*.06*n,-.02,-.22-i*.05*n],legR:[-.1+i*.04*n,0,.07],legL:[-.07+a*.04*n,0,-.07],lift:r*.22*n}}function hd(e,t){let n=Math.sin(e*1.1+t);return{hips:[-.32,n*.06,0],neck:[.14,0,0],armR:[.28+n*.06,0,.34],armL:[.24+n*.06,0,-.3],legR:[.18+n*.05,0,.04],legL:[.1-n*.05,0,-.04],lift:0}}function gd(e,t){let n=Math.exp(-Math.max(0,e)*.8),r=Math.sin(e*8.5+t),i=Math.sin(e*6.3+t*1.7);return{hips:[-.28-.2*n,.16*i,.14+.1*r],neck:[-.28-.12*n,.22*i,.12*r],armR:[-2.15+.25*r,.1,.72+.1*i],armL:[-1.85+.28*i,-.1,-.88-.1*r],legR:[-.46+.18*r,0,.2],legL:[-.2+.2*i,0,-.18],lift:.2*r}}function _d(e,t){let n=Math.sin(e*.9+t);return{hips:[-.22+n*.05,.1*n,.16],neck:[-.3+.08*n,.3,.15],armR:[-1.9+.15*n,.2,.62],armL:[-1.35+.15*n,-.25,-.55],legR:[-.34+.1*n,0,.16],legL:[-.12-.1*n,0,-.18],lift:.1*n}}function vd(e,t,n,r,i){let a=1-r;return i.set(a*a*e.x+2*a*r*t.x+r*r*n.x,a*a*e.y+2*a*r*t.y+r*r*n.y,a*a*e.z+2*a*r*t.z+r*r*n.z),i}var yd=class{group=new L;spaceRoot=new L;mode=`none`;earthGroup=new L;earthMesh;earthAtmo;sunGroup=new L;rimGroup=new L;stars;starsBright;sunLight;fillLight;hemi;sunGlow1;sunGlow2;elevatorGroup=new L;climber=new L;shipyardGroup=new L;weldLights=[];weldGlows=[];sparkParticles;weldTimes=[112.8,114.75,116.95,119.25];huangheGroup=new L;tetherOrbit=new L;doorL;doorR;beaconMat;hatchLight;hatchCenterLocal=new N(3.606,-1.615,1.76);members=[];targetPoints=[new N,new N,new N];targetMembers=[];gasParticles;crystalParticles;exitPuffs;zhangFig;zhangRig;pistol;gloveProp;handScope;spareMags=[];zhangRemovedClothes;zhangNormalClothes;zhangGloveOn=!0;bullets=[];firstBase=new L;titleMeteor=new L;marks={zhangHome:new N(5.9,5.08,4.8)};constructor(){this.group.name=`set:orbit`,this.group.add(this.spaceRoot),this.spaceRoot.add(this.earthGroup,this.sunGroup,this.rimGroup);let e=new _r,t=1700,n=new Float32Array(t*3),r=new Float32Array(t*3),i=W(12345),a=new F;for(let e=0;e<t;e++){let t=i()*2-1,o=i()*zc,s=Math.sqrt(1-t*t),c=260+i()*90;n[e*3]=Math.cos(o)*s*c,n[e*3+1]=t*c,n[e*3+2]=Math.sin(o)*s*c;let l=i();a.setHex(l<.55?14674175:l<.8?16777215:l<.93?16767408:10405119),a.multiplyScalar(.45+i()*.55),r[e*3]=a.r,r[e*3+1]=a.g,r[e*3+2]=a.b}e.setAttribute(`position`,new or(n,3)),e.setAttribute(`color`,new or(r,3));let o=new vi({size:1.7,sizeAttenuation:!1,vertexColors:!0,transparent:!0,opacity:.85,depthWrite:!1});this.stars=new Ci(e,o),this.stars.frustumCulled=!1,this.stars.renderOrder=-10,this.spaceRoot.add(this.stars);let s=new _r,c=new Float32Array(450),l=new Float32Array(450);for(let e=0;e<150;e++){let t=i()*2-1,n=i()*zc,r=Math.sqrt(1-t*t),o=270+i()*70;c[e*3]=Math.cos(n)*r*o,c[e*3+1]=t*o,c[e*3+2]=Math.sin(n)*r*o,a.setHex(i()<.6?16777215:i()<.5?12376063:16769468),a.multiplyScalar(.6+i()*.4),l[e*3]=a.r,l[e*3+1]=a.g,l[e*3+2]=a.b}s.setAttribute(`position`,new or(c,3)),s.setAttribute(`color`,new or(l,3));let u=new vi({size:3.2,sizeAttenuation:!1,vertexColors:!0,transparent:!0,opacity:.92,depthWrite:!1});this.starsBright=new Ci(s,u),this.starsBright.frustumCulled=!1,this.starsBright.renderOrder=-9,this.spaceRoot.add(this.starsBright);let d=ql(cd,(e,t,n)=>ud(e,t,n),{voxel:sd});this.earthMesh=new I(d,Kl({roughness:.9,metalness:.02})),this.earthGroup.add(this.earthMesh);let f=ql(46,(e,t,n)=>{let r=(e+.5-46)/46,i=(t+.5-46)/46,a=(n+.5-46)/46,o=Math.sqrt(r*r+i*i+a*a)*46;if(o<43||o>45.7||n+.5-46>.5)return null;let s=Jc(e+9,t+1,n+5);return s<.22?null:s<.5?3434696:s<.82?5213154:8171760},{voxel:sd});this.earthAtmo=new I(f,new nr({vertexColors:!0,transparent:!0,opacity:.34,depthWrite:!1,blending:2})),this.earthGroup.add(this.earthAtmo),this.earthGroup.position.copy(nd);let p=new I(ql(5,(e,t,n)=>e+t+n>8?16774095:16765834,{voxel:.5}),new nr({vertexColors:!0}));this.sunGroup.add(p),this.sunGlow1=pl(13,16761968,.72),this.sunGlow1.position.z=-.6,this.sunGlow2=pl(27,16751178,.2),this.sunGlow2.position.z=-1.2,this.sunGroup.add(this.sunGlow2,this.sunGlow1),this.sunGroup.position.set(9.5,.2,-62);{let e=new nr({color:16761978,transparent:!0,opacity:.5,blending:2,depthWrite:!1});for(let t=0;t<46;t++){let n=t/46*zc,r=Math.max(0,Math.cos(n+.36)),i=new I(rl,e.clone());i.material.opacity=.1+.9*r*r,i.material.color.setHex(r>.55?16769964:16753244),i.scale.set(.4,.07,.09),i.position.set(Math.cos(n),Math.sin(n),0),i.rotation.z=n+Math.PI/2,this.rimGroup.add(i)}this.rimGroup.visible=!1}this.sunLight=ll(this.spaceRoot,16764062,2.55,[20,10,25]),this.fillLight=ll(this.spaceRoot,10470143,1.25,[-18,8,20]),this.hemi=new qi(8033736,790812,.58),this.spaceRoot.add(this.hemi),this.sparkParticles=new ul(this.shipyardGroup,180,new nr({color:16777215,transparent:!0,opacity:.95,blending:2,depthWrite:!1})),this.buildShipyard(),this.exitPuffs=new ul(this.spaceRoot,170,new nr({color:16777215,transparent:!0,opacity:.34,depthWrite:!1})),this.gasParticles=new ul(this.spaceRoot,300,new nr({color:16777215,transparent:!0,opacity:.5,depthWrite:!1})),this.crystalParticles=new ul(this.spaceRoot,220,new nr({color:16777215,transparent:!0,opacity:.92,blending:2,depthWrite:!1})),this.buildElevator(),this.buildHuanghe(),this.buildZhang(),this.buildBullets(),this.buildFirstBase(),this.buildTitleMeteor(),this.buildFormation(),this.setAllVisible(!1)}buildElevator(){let e=this.elevatorGroup;e.name=`space:elevator`,sl(e,G(8426406,{roughness:.5,metalness:.55}),[0,-1.46,-12],[0,58,-12],.2,.2);let t=K(16764812,2.2),n=K(10479859,2.1);for(let r=0;r<15;r++)q(e,r%3==0?t:n,[.26,.14,.26],[0,3.5+r*3.7,-12]),q(e,G(4082263,{roughness:.5,metalness:.4}),[.46,.3,.46],[0,3.5+r*3.7,-12]);let r=new L;r.position.set(17,15,-46),r.rotation.y=-.3,e.add(r);let i=G(3819092,{roughness:.7,metalness:.3});for(let[e,t,n,a,o,s]of[[8,.2,.2,0,1.6,1.2],[8,.2,.2,0,-1.6,1.2],[8,.2,.2,0,1.6,-1.2],[8,.2,.2,0,-1.6,-1.2],[.22,4,.22,-4,0,1.2],[.22,4,.22,-4,0,-1.2],[.22,4,.22,0,0,1.2],[.22,4,.22,0,0,-1.2],[.22,4,.22,4,0,1.2],[.22,4,.22,4,0,-1.2],[.18,.18,2.8,-4,1.6,0],[.18,.18,2.8,0,1.6,0],[.18,.18,2.8,4,1.6,0]])q(r,i,[e,t,n],[a,o,s]);q(r,K(16765323,2),[.35,.35,.35],[1.5,2.1,1.35]);let a=new L;a.position.set(0,26.6,-12),a.scale.setScalar(.62),e.add(a);let o=G(4872036,{roughness:.55,metalness:.45}),s=G(6451324,{roughness:.55,metalness:.4});for(let e=0;e<22;e++){let r=e/22*zc;q(a,e%2?o:s,[1.04,.86,.9],[Math.cos(r)*4,Math.sin(r)*4,0],{rz:r+Math.PI/2}),e%2==0&&q(a,e%4==0?t:n,[.36,.1,.1],[Math.cos(r)*4.3,Math.sin(r)*4.3,.38],{rz:r+Math.PI/2}),e%3==0&&q(a,K(16764556,1.8),[.34,.12,.04],[Math.cos(r)*4,Math.sin(r)*4,.38],{rz:r+Math.PI/2})}for(let e=0;e<6;e++){let t=e/6*zc+.3;sl(a,s,[Math.cos(t)*.7,Math.sin(t)*.7,0],[Math.cos(t)*4,Math.sin(t)*4,0],.2,.24)}q(a,o,[1.7,1.7,1.9],[0,0,0]),q(a,K(12577522,1.6),[.7,.16,.1],[0,.3,.99]),q(a,K(16765580,1.9),[.16,.7,.1],[.3,0,.99]),e.add(this.climber);let c=G(14805228,{roughness:.55,metalness:.15}),l=G(3833768,{roughness:.5,metalness:.25}),u=G(2436147,{roughness:.5,metalness:.4});q(this.climber,c,[2,3.2,1.8],[.85,0,.15],{cast:!1}),q(this.climber,c,[2.2,.5,2],[.85,1.5,.15]),q(this.climber,l,[2.04,.42,1.84],[.85,-.55,.15]),q(this.climber,u,[2.6,.8,.8],[.15,0,0]),q(this.climber,u,[.5,.7,1.3],[1.85,1,.15]),q(this.climber,u,[.5,.7,1.3],[1.85,-1,.15]);for(let e=0;e<2;e++)for(let t=0;t<3;t++)q(this.climber,K(16765323,2),[.42,.42,.04],[.24+t*.6,.48-e*.78,1.06]);q(this.climber,K(9430768,2.2),[1.3,.12,.05],[.85,1.7,1.02]),cl(this.climber,16767398,22,8,[.85,.2,1.6],{decay:2}),this.climber.scale.setScalar(1.28),this.climber.position.set(0,8.5,-12),this.group.add(this.elevatorGroup)}buildShipyard(){let e=this.shipyardGroup;e.name=`space:shipyard`,e.position.set(0,7.2,-22),e.rotation.y=-.24;let t=G(3621711,{roughness:.6,metalness:.45}),n=G(5464429,{roughness:.58,metalness:.42}),r=G(8030354,{roughness:.56,metalness:.4}),i=G(2898245,{roughness:.6,metalness:.42}),a=G(6965559,{roughness:.8,metalness:.25}),o=K(16764038,2),s=K(11068912,1.9),c=K(16734789,2.4),l=-10.5,u=10.5;for(let[t,r]of[[3.5,3.1],[3.5,-3.1],[-3.5,3.1],[-3.5,-3.1]])sl(e,n,[l,t,r],[u,t,r],.34,.34);sl(e,t,[l,-2.3,0],[u,-2.3,0],.46,.56);let d=[-9.2,-6.4,-3.6,-.8,2,4.8,7.6,9.8];for(let i of d)sl(e,n,[i,-3.5,3.1],[i,3.5,3.1],.26,.28),sl(e,n,[i,-3.5,-3.1],[i,3.5,-3.1],.26,.28),sl(e,r,[i,3.5,3.1],[i,4.7,1.5],.24,.26),sl(e,r,[i,3.5,-3.1],[i,4.7,-1.5],.24,.26),sl(e,r,[i,4.7,1.5],[i,4.7,-1.5],.24,.26),sl(e,n,[i,-3.5,3.1],[i,-3.5,-3.1],.22,.24),sl(e,t,[i,3.5,3.1],[i,3.5,-3.1],.18,.2),d.indexOf(i)%2==0?q(e,o,[.18,.18,.18],[i,4.95,1.5]):q(e,s,[.18,.18,.18],[i,4.95,-1.5]);let f=W(303),p=[3.12,-3.12];for(let t=0;t<d.length-1;t++){let i=d[t],a=d[t+1];for(let t of p)sl(e,r,[i,-3.4,t],[a,3.4,t],.12,.14),sl(e,n,[i,3.4,t],[a,-3.4,t],.12,.14);sl(e,r,[i,4.68,1.45],[a,4.68,-1.45],.11,.12),sl(e,n,[i,4.68,-1.45],[a,4.68,1.45],.11,.12)}for(let t=0;t<7;t++){let n=-9.9+t*1.1,r=q(e,t===2?a:i,[1.02,3.4,.1],[n,.1,3.26],{});r.rotation.x=.01,q(e,t===4?a:i,[1.02,2.6,.1],[n,-.1,-3.26],{}),t<5&&(q(e,i,[1.04,.1,4.8],[n,-3.62,0],{}),q(e,t%2?a:i,[1.02,.1,2.9],[n,4.8,0],{}))}q(e,i,[1.7,3,3.6],[-11.2,2,0]),q(e,a,[1.1,2.2,2.6],[-11.9,.5,0]),q(e,i,[2.2,1.4,2.2],[-10.6,-2.6,0]),q(e,t,[1,1.6,1.6],[10.9,1.9,0]),q(e,t,[1,1.6,1.6],[10.9,-.4,0]),q(e,r,[.4,.4,.4],[11.55,1.9,0]),q(e,r,[.4,.4,.4],[11.55,-.4,0]),q(e,a,[.9,2.6,2.2],[10.5,2.7,0]),q(e,i,[2.4,.12,2.2],[-2.4,5,-.2],{rz:.2}),q(e,a,[1.8,.1,1.6],[.4,5.3,-.5],{rz:-.15});for(let i of[-2,4.6]){sl(e,t,[i,4.8,2.2],[i,8.4,2.2],.14,.14),sl(e,t,[i+1,4.8,2.2],[i+1,8.4,2.2],.14,.14);for(let t=5.4;t<8.4;t+=.9)sl(e,r,[i,t,2.2],[i+1,t,2.2],.09,.09);sl(e,n,[i,5.4,2.2],[i+1,6.3,2.2],.07,.07),q(e,c,[.16,.16,.16],[i+.5,8.55,2.2])}let m=G(15134192,{roughness:.7});for(let[t,n,r,i]of[[-2.6,5.4,1.9,.4],[1.2,5.6,2,.2],[5.4,4.3,3.5,-.4],[-6,4.9,2,.1],[7.8,3.8,3.3,.5]]){let a=new L;a.position.set(t,n,r),a.rotation.y=i,q(a,m,[.34,.5,.24],[0,0,0]),q(a,m,[.28,.28,.28],[0,.42,0]),q(a,m,[.14,.5,.18],[-.11,-.48,0]),q(a,m,[.14,.5,.18],[.11,-.48,0]),q(a,m,[.12,.42,.16],[-.25,.02,.1],{rx:-.8}),q(a,m,[.12,.42,.16],[.25,.02,.1],{rx:-.8}),q(a,K(16765068,2.4),[.14,.14,.14],[.2,-.4,.18]),f()<.8&&q(a,K(16769717,2),[.12,.06,.06],[0,.44,.15]),e.add(a)}let h=[[-2,5.15,2],[4.2,4.6,1.9],[-6.3,4.9,2.05],[7.4,3.9,3.35]];for(let t=0;t<h.length;t++){let[n,r,i]=h[t],a=new na(13625599,0,12,2);a.position.set(n,r,i+.3),e.add(a),this.weldLights.push(a);let o=pl(2.4,13625599,0);o.position.set(n,r,i+.25),e.add(o),this.weldGlows.push(o)}for(let e=0;e<this.weldTimes.length;e++){let t=h[e%2==0?0:1],n=h[e%2==0?2:3];for(let r of[t,n])for(let t=0;t<15;t++){let n=W(e*100+t*7+Math.floor(r[0]*10)),i=n()*zc,a=.8+n()*1.8;this.sparkParticles.add({origin:[r[0]+(n()-.5)*.2,r[1]+(n()-.5)*.15,r[2]+.15],velocity:[Math.cos(i)*a,Math.sin(i)*a+.3,.3+n()*.8],birth:this.weldTimes[e]+n()*.3,life:.5+n()*.9,size:.04+n()*.055,color:n()<.35?16774351:n()<.75?16761459:12183295,spin:[n()*5,n()*5,n()*5],tail:.35})}}for(let e=0;e<26;e++){let t=W(880+e*3),n=h[e%h.length];this.sparkParticles.add({origin:[n[0],n[1],n[2]+.2],velocity:[(t()-.5)*.8,(t()-.5)*.8+.1,.2+t()*.4],birth:111.2+t()*.9,life:1.2+t()*1.2,size:.035+t()*.035,color:16765066,tail:.3})}this.group.add(e)}buildHuanghe(){let e=this.huangheGroup;e.name=`space:huanghe`,e.position.copy(ad);let t=G(4872036,{roughness:.56,metalness:.45}),n=G(6253945,{roughness:.54,metalness:.42}),r=G(3819090,{roughness:.6,metalness:.45}),i=G(9082785,{roughness:.5,metalness:.45}),a=G(2239026,{roughness:.6,metalness:.4}),o=K(16765324,2.1),s=K(11003118,1.8);for(let a=0;a<26;a++){let c=a/26*zc,l=Math.cos(c)*4,u=Math.sin(c)*4,d=c+Math.PI/2;q(e,a%3==0?r:a%2==0?t:n,[.99,.74,.98],[l,u,0],{rz:d}),q(e,i,[.56,.1,.8],[Math.cos(c)*4.38,Math.sin(c)*4.38,0],{rz:d}),a%2==0&&q(e,a%4==0?o:s,[.28,.07,.16],[Math.cos(c)*4.46,Math.sin(c)*4.46,.36],{rz:d}),q(e,a%3==0?s:o,[.52,.11,.04],[l,u,.5],{rz:d}),a%4==1&&q(e,a%8==1?s:o,[.16,.35,.04],[l,u,-.5],{rz:d})}for(let t=0;t<26;t++){let n=t/26*zc;q(e,r,[.82,.16,.5],[Math.cos(n)*3,Math.sin(n)*3,0],{rz:n+Math.PI/2})}for(let t=0;t<8;t++){let n=t/8*zc+.2;sl(e,i,[Math.cos(n)*.9,Math.sin(n)*.9,0],[Math.cos(n)*3.05,Math.sin(n)*3.05,0],.22,.34);let a=n+.19;sl(e,r,[Math.cos(a)*1.15,Math.sin(a)*1.15,.1],[Math.cos(a)*2.85,Math.sin(a)*2.85,.1],.08,.12)}q(e,t,[2.2,2.2,2.2],[0,0,0]),q(e,n,[1.5,1.5,2.6],[0,0,.1]),q(e,a,[1.38,1.38,.25],[0,0,1.35]),q(e,o,[.6,.1,.05],[0,.25,1.5]),q(e,s,[.1,.48,.05],[-.3,0,1.5]),q(e,o,[.1,.48,.05],[.3,0,1.5]);for(let t of[-1,1])q(e,i,[.38,.38,2.8],[t*.95,t*.95,0]);q(e,i,[.08,1.8,.08],[.35,1.8,-.2]),q(e,a,[.5,.22,.5],[.35,2.5,-.2]),q(e,K(16734789,2.4),[.12,.12,.12],[.35,2.74,-.2]);for(let t of[-1,1])q(e,a,[1.9,.1,1.4],[1.9,t*1.5,-1.2],{rz:t*.25}),q(e,i,[2,.05,.12],[1.9,t*1.5+t*.05,-.5],{rz:t*.25});let c=3.606,l=-1.615;q(e,n,[1.16,1.14,1.35],[c,l,.88],{cast:!1}),q(e,i,[1.24,.16,1.2],[c,-1.055,.85]),q(e,i,[1.24,.16,1.2],[c,-2.175,.85]),q(e,a,[.98,.98,.3],[c,l,1.56]),q(e,K(16769973,2.6,{roughness:.5}),[.8,.76,.06],[c,l,1.64]);let u=q(e,G(1777959,{roughness:.55,metalness:.45}),[.94,.9,.08],[c,l,1.69]);u.visible=!1;let d=G(13161176,{roughness:.5,metalness:.3}),f=K(16758876,1.6);this.doorL=q(e,d,[.42,.74,.07],[3.391,l,1.75]),this.doorR=q(e,d,[.42,.74,.07],[3.8209999999999997,l,1.75]),q(e,f,[.42,.06,.02],[3.391,-1.875,1.795]).visible=!0,q(e,f,[.42,.06,.02],[3.8209999999999997,-1.875,1.795]).visible=!0,q(e,G(2238511,{roughness:.5,metalness:.4}),[.86,.08,.1],[c,-1.115,1.72]),q(e,a,[.3,.24,.18],[c,-.895,1.73]),this.beaconMat=new nr({color:16726832});let p=new I(rl,this.beaconMat);p.scale.set(.2,.14,.08),p.position.set(c,-.895,1.84),e.add(p),q(e,i,[.06,.5,.06],[4.286,-1.2650000000000001,1.3]),q(e,a,[.18,.14,.18],[4.286,-.975,1.36]),q(e,K(16734789,2),[.06,.06,.06],[4.286,-.975,1.47]),q(e,o,[.24,.1,.04],[3.046,-1.415,1.42]),q(e,o,[.24,.1,.04],[4.166,-1.7349999999999999,1.42]),this.hatchLight=cl(e,16769210,9,8,[c,l,2.7],{decay:2}),this.spaceRoot.add(e);let m=nd.clone().sub(ad);m.length(),m.normalize();let h=nd.clone().addScaledVector(m,-15.036);sl(this.tetherOrbit,G(8162460,{roughness:.5,metalness:.5}),[ad.x,ad.y-1.1,ad.z],[h.x,h.y,h.z],.16,.16);for(let e=1;e<=9;e++){let t=ad.clone().lerp(h,e/10.5);q(this.tetherOrbit,e%2?o:s,[.26,.26,.26],[t.x,t.y,t.z])}this.spaceRoot.add(this.tetherOrbit)}buildZhang(){let e=_u(!1),t=_u(!0);this.zhangNormalClothes=e.clothes,this.zhangRemovedClothes=t.clothes,this.zhangFig=zl({body:e.body,clothes:e.clothes,heightM:1.88,arm:`classic`}),this.zhangFig.root.position.copy(this.marks.zhangHome),this.zhangFig.root.rotation.y=-.15,this.spaceRoot.add(this.zhangFig.root),this.zhangRig=Du(this.zhangFig),Pu(this.zhangFig),this.handScope=new L;{let e=G(2830391,{roughness:.35,metalness:.7}),t=K(7854052,1.2,{roughness:.25});q(this.handScope,e,[.62,.62,2],[0,0,0]),q(this.handScope,e,[.76,.76,.24],[0,0,.86]),q(this.handScope,e,[.76,.76,.24],[0,0,-.86]),q(this.handScope,t,[.46,.46,.05],[0,0,1]),q(this.handScope,G(1316635,{roughness:.5,metalness:.45}),[.5,.3,.9],[0,-.46,0]),this.handScope.position.set(0,-.45,.95),this.handScope.rotation.x=-.15,this.handScope.visible=!1,this.zhangFig.anchors.handR.add(this.handScope)}this.pistol=wu(),this.pistol.group.visible=!1,this.zhangFig.anchors.handR.add(this.pistol.group),Eu(this.pistol,0,0),this.pistol.scope.visible=!1,this.gloveProp=Mu(),this.gloveProp.visible=!1,this.gloveProp.scale.setScalar(this.zhangFig.root.scale.x),this.spaceRoot.add(this.gloveProp);for(let e=0;e<2;e++){let e=Nu();e.scale.setScalar(this.zhangFig.root.scale.x),e.visible=!1,this.spaceRoot.add(e),this.spareMags.push(e)}J(this.zhangFig,{...Ul(0),armR:[-.5,0,.3],armL:[-.4,0,-.38]})}buildBullets(){let e=new nr({color:16769968,transparent:!0,opacity:.95,blending:2,depthWrite:!1});for(let t=0;t<30;t++){let t=new I(rl,e);t.visible=!1,t.frustumCulled=!1,this.spaceRoot.add(t),this.bullets.push(t)}}buildFirstBase(){this.firstBase.position.set(28,5.5,-140),this.firstBase.visible=!1,q(this.firstBase,K(12118255,2.4),[.7,.7,.7],[0,0,0]),q(this.firstBase,K(16765068,2.2),[.3,.3,.3],[1.3,.4,0]),q(this.firstBase,K(12118255,1.6),[.25,.25,.25],[-1.1,-.3,0]);let e=pl(9,13625599,.6);this.firstBase.add(e),this.spaceRoot.add(this.firstBase)}buildTitleMeteor(){let e=this.titleMeteor;e.visible=!1;let t=K(16762743,2.8,{roughness:.4}),n=K(16773838,3.2);q(e,t,[.34,.3,.34],[0,0,0]),q(e,n,[.2,.2,.2],[.14,.1,.12]),q(e,t,[.18,.16,.2],[-.2,-.08,.06]);for(let t=1;t<=16;t++){let n=1-t/18,r=q(e,K(16757596,1.6,{transparent:!0,opacity:.5*n,depthWrite:!1,blending:2}),[.22*n+.04,.22*n+.04,.22*n+.04],[-t*.26,t*.1,-t*.06]);r.castShadow=!1}this.spaceRoot.add(e)}buildFormation(){let e=W(2610),t=[];for(let e=0;e<dd.length;e++){let n=dd[e];for(let e=0;e<n.count;e++)t.push(new N(n.x0+e*n.step,n.y,n.z))}let n=new Map;n.set(fd[0],0),n.set(fd[1],1),n.set(fd[2],2);let r=new Map;r.set(fd[0],0),r.set(fd[1],1),r.set(fd[2],2),r.set(pd[0],3),r.set(pd[1],4),[...r.keys()];let i=new Map,a=new Map([[fd[0],2],[fd[1],6],[fd[2],8],[pd[0],14],[pd[1],26]]);for(let[e,t]of a)i.set(t,e);for(let a=0;a<30;a++){let o=a<9?0:a<20?1:2,s=o===0?a:o===1?a-9:a-20,c=t[a],l,u,d,f,p,m=n.get(a),h=r.get(a);if(m!==void 0){let e=m,t=e===0?`targetA`:e===1?`targetB`:`targetC`,n=yu(e,`opaque`),r=yu(e,{face:$l[t]}),i=e===0?1.78:e===1?1.86:1.82;l=zl({body:n.body,clothes:n.clothes,heightM:i,arm:`classic`}),u=n.body,d=r.body,f=n.clothes,p=bu(e,3+e*2).texture}else{let e=(a*3+1)%5,t=vu(e,`opaque`,a%5),n=xu(e),r=[1.72,1.76,1.8,1.83,1.78,1.71,1.85,1.74,1.79,1.81];l=zl({body:t.body,clothes:t.clothes,heightM:r[a%r.length],arm:`classic`}),u=t.body,d=n.body,f=t.clothes,h!==void 0&&(p=bu(a,20+a).texture)}let g=Du(l);l.root.position.copy(c),l.root.visible=!1,this.spaceRoot.add(l.root);let _=(a*7+3)%30,v=qu+_*Ju,y=v+Yu,b=Xu+_*Zu,x={fig:l,rig:g,home:c,row:o,col:s,index:a,phase:e()*zc,target:m,hitEvent:h,hitTime:h===void 0?void 0:Qu[h],helperFor:i.get(a),exitStart:v,arrive:y,clearTime:b,opaqueBody:u,clearBody:d,crackedBody:p,clothes:f,state:`hidden`,lastVisible:!1};this.members.push(x),m!==void 0&&(this.targetMembers[m]=x),x.helperFor!==void 0&&this.members.find(e=>e.index===x.helperFor)}for(let e of this.members)if(e.helperFor!==void 0){let t=this.members[e.helperFor];if(t&&(t.partnerHelper=e),t){let n=(t.hitTime??Qu[0])+1.35;e.pairDepart=n,e.pairArrive=n+3.9,t.pairDepart=n,t.pairArrive=n+3.9;let r=t.col<5?1:-1;e.helperSide=r,t.helperSide=r,e.helperStage=t.home.clone().add(new N(r*.42,-.06,-.12))}}for(let e=0;e<3;e++){let t=this.targetMembers[e];this.targetPoints[e].set(t.home.x,t.home.y+.95,t.home.z+.1)}for(let e of this.members){let t=W(4e3+e.index*31);for(let n=0;n<4;n++)this.exitPuffs.add({origin:[od.x+(t()-.5)*.5,od.y+(t()-.5)*.5,od.z+.1],velocity:[.8+t()*1.6,(t()-.5)*.5,1.8+t()*2.4],birth:e.exitStart+.15+n*.1,life:1.2+t()*1,size:.09+t()*.11,grow:2.4,color:t()<.3?13625074:15923450,tail:.35})}let o=this.members.filter(e=>e.hitEvent!==void 0).sort((e,t)=>(e.hitEvent??0)-(t.hitEvent??0));for(let e of o){let t=W(7e3+e.index*71),n=e.hitTime??Qu[0],r=e.home.y+.98;for(let i=0;i<16;i++){let i=t()*zc,a=.5+t()*1.8;this.gasParticles.add({origin:[e.home.x+(t()-.5)*.34,r+(t()-.5)*.28,e.home.z+.32],velocity:[Math.cos(i)*a*.6+.3,Math.sin(i)*a*.5+.15,.5+t()*1.4],accel:[.12,.04,.05],birth:n+t()*.25,life:1.5+t()*2.8,size:.06+t()*.11,grow:3.4,color:t()<.25?12573158:t()<.7?15397878:16777215,tail:.45})}for(let r=0;r<9;r++){let r=t()*zc,i=.25+t()*.8;this.crystalParticles.add({origin:[e.home.x+(t()-.5)*.16,e.home.y+1.58+(t()-.5)*.12,e.home.z+.26],velocity:[Math.cos(r)*i,Math.sin(r)*i*.8-.12,.35+t()*.8],birth:n+.02+t()*.18,life:.55+t()*.75,size:.035+t()*.055,color:t()<.5?13184810:t()<.8?10231069:16738901,tail:.2,spin:[t()*4,t()*4,t()*4]})}for(let r=0;r<20;r++){let r=t()*zc,i=.25+t()*1.1;this.crystalParticles.add({origin:[e.home.x+(t()-.5)*.44,e.home.y+1.45+(t()-.5)*.45,e.home.z+.2+t()*.25],velocity:[Math.cos(r)*i+.12,Math.sin(r)*i*.7+.08,.25+t()*.75],birth:n+.28+t()*.9,life:6.5+t()*8.5,size:.03+t()*.055,color:t()<.6?15398911:t()<.85?12051442:16766159,tail:.12,spin:[t()*2.2,t()*2.4,t()*1.8]})}}{let e=this.targetMembers[1],t=(e.hitTime??Qu[1])+.3,n=W(7717);for(let r=0;r<46;r++){let r=n()*zc,i=.8+n()*2.6;this.gasParticles.add({origin:[e.home.x+.35+(n()-.5)*.5,e.home.y+1.02+(n()-.5)*.4,e.home.z-.42],velocity:[Math.cos(r)*i,Math.sin(r)*i*.75+.25,.9+n()*2.2],accel:[.16,.1,.06],birth:t+n()*.25,life:2.2+n()*3.2,size:.1+n()*.2,grow:3.2,color:n()<.5?16055036:14018800,tail:.5})}for(let t=0;t<26;t++){let t=n()*zc,r=.08+n()*.35;this.crystalParticles.add({origin:[e.home.x+(n()-.5)*3.8,e.home.y+.7+(n()-.5)*2.4,e.home.z+.4+(n()-.5)*1.2],velocity:[Math.cos(t)*r+.05,Math.sin(t)*r*.8+.02,r*.4],birth:315.5+n()*4.5,life:12+n()*8,size:.022+n()*.036,color:n()<.55?15267583:n()<.82?11460848:16767441,tail:.1,spin:[n()*1.4,n()*1.8,n()*1.2]})}}}setAllVisible(e){this.spaceRoot.visible=e,this.group.visible=e}configureBackdrop(e){this.earthGroup.position.copy(e.earthPos);let t=e.earthScale??1;this.earthGroup.scale.setScalar(t),this.earthMesh.rotation.y=e.earthRotY??.6,this.earthMesh.rotation.z=e.earthRotZ??.2,this.earthMesh.rotation.x=e.earthTiltX??.55,this.sunGroup.position.copy(e.sunPos),this.sunGroup.scale.setScalar(e.sunScale??1),this.sunGroup.visible=!0,this.sunGlow1.visible=e.sunGlow??!0,this.sunGlow2.visible=e.sunGlow??!0;let n=e.sunLightPos??[22,10,26];this.sunLight.position.set(...n),this.sunLight.color.setHex(e.sunColor??16764062),this.sunLight.intensity=e.sunIntensity??2.55,this.fillLight.intensity=e.fillIntensity??1.25,this.hemi.intensity=e.hemiIntensity??.58,e.rim===`coda`?(this.rimGroup.visible=!0,this.rimGroup.position.copy(this.earthGroup.position),this.rimGroup.scale.setScalar(td*t*1.035)):this.rimGroup.visible=!1,e.earthRotY!==void 0&&(this.earthMesh.rotation.y=e.earthRotY)}setMode(e){this.mode=e;let t=e!==`none`;this.spaceRoot.visible=t,this.group.visible=t,this.elevatorGroup.visible=e===`elevator`,this.shipyardGroup.visible=e===`shipyard`,this.huangheGroup.visible=e===`orbit`||e===`coda`,this.tetherOrbit.visible=e===`orbit`||e===`coda`,this.spaceRoot.visible=!0,this.sunGroup.visible=e!==`credits`,this.stars.visible=!0,this.starsBright.visible=!0,this.earthGroup.visible=e!==`credits`,this.rimGroup.visible=!1,this.titleMeteor.visible=!1,this.firstBase.visible=!1,this.gloveProp.visible=!1,this.handScope.visible=!1,this.zhangFig.root.visible=e===`orbit`||e===`coda`,this.pistol.group.visible=!1,this.pistol.scope.visible=!1;for(let e of this.spareMags)e.visible=!1;for(let e of this.bullets)e.visible=!1;if(e!==`orbit`&&e!==`coda`)for(let e of this.members)e.fig.root.visible=!1,e.lastVisible=!1;e===`orbit`?(this.exitPuffs.mesh.visible=!0,this.gasParticles.mesh.visible=!0,this.crystalParticles.mesh.visible=!0):(this.exitPuffs.mesh.visible=!1,this.gasParticles.mesh.visible=!1,this.crystalParticles.mesh.visible=!1),e===`coda`&&(this.exitPuffs.mesh.visible=!0,this.gasParticles.mesh.visible=!0,this.crystalParticles.mesh.visible=!0),this.updateHatch(0)}updateEnvironment(e){if(this.sparkParticles.update(e),this.exitPuffs.update(e),this.gasParticles.update(e),this.crystalParticles.update(e),this.mode===`elevator`){let t=U(V(e,98,111.5));this.climber.position.y=B(7.6,20.2,t),this.climber.position.x=Math.sin(e*.8)*.04}if(this.mode===`shipyard`)for(let t=0;t<this.weldLights.length;t++){let n=this.weldTimes[t%this.weldTimes.length],r=this.weldPulse(e,n,.55),i=this.weldPulse(e,n+2.4,.4),a=Math.max(r,i);this.weldLights[t].intensity=a*55,this.weldGlows[t].material.opacity=a*.8,this.weldGlows[t].visible=a>.02}(this.mode===`orbit`||this.mode===`coda`)&&(this.updateHatch(e),this.updateFormation(e,this.mode===`coda`))}weldPulse(e,t,n){if(e<t-.1||e>t+n+.35)return 0;let r=V(e,t,t+n),i=V(e,t+n,t+n+.35),a=.78+.22*Math.abs(Math.sin(e*57+t*13))*Math.abs(Math.sin(e*23));return H(r)*(1-H(i))*a}updateHatch(e){let t=U(V(e,Ku,Ku+.95))*(1-U(V(e,322.85,323.85))),n=this.hatchCenterLocal.x;this.hatchCenterLocal.y,this.doorL.position.x=n-.215-t*.44,this.doorR.position.x=n+.215+t*.44;let r=e>=Gu,i=.72+.28*Math.sin(e*6.2);this.beaconMat.color.setHex(r?5111708:16727344),this.beaconMat.color.multiplyScalar(r?.95+.25*i:.72+.35*i),this.hatchLight.intensity=8+t*5}hatchOpenAmount(e){return U(V(e,Ku,Ku+.95))*(1-U(V(e,322.85,323.85)))}setMemberBody(e,t){e.state!==t&&(e.state=t,t===`opaque`?e.fig.setBody(e.opaqueBody):t===`clear`?e.fig.setBody(e.clearBody):t===`cracked`&&e.crackedBody&&e.fig.setBody(e.crackedBody))}updateFormation(e,t=!1){let n=new N,r=new N;for(let i of this.members){if(t){i.fig.root.visible=!1,i.lastVisible=!1;continue}let a=i.hitEvent!==void 0,o=i.hitTime??1/0,s=i.helperFor===void 0?void 0:this.members[i.helperFor],c=s?.hitTime,l=!0,u=0,d=!1,f=n;if(e<i.exitStart)l=!1;else if(e<i.arrive){let t=U((e-i.exitStart)/(i.arrive-i.exitStart)),n=i.home,a=(i.col-4)*.35;r.set(B(od.x,n.x,.45)+a*.4,B(od.y,n.y,.45)+1.3+i.row*.35,B(od.z,n.z,.45)+2.6),vd(od,r,n,t,f),i.fig.root.position.copy(f),i.fig.root.rotation.set(0,B(-1,0,t),0),J(i.fig,hd(e,i.phase)),u=.45+.25*Math.sin(e*30+i.phase),this.setMemberBody(i,e>=i.clearTime?`clear`:`opaque`),d=!0}if(l&&!d){let t=Math.sin(e*.43+i.phase)*.03,n=Math.sin(e*.37+i.phase*1.7)*.045,r=Math.sin(e*.31+i.phase*.7)*.025,p=new N(i.home.x+t,i.home.y+n,i.home.z+r),m=i.clearTime;if(a&&e>=o?this.setMemberBody(i,`cracked`):e>=m?this.setMemberBody(i,`clear`):this.setMemberBody(i,`opaque`),i.helperFor!==void 0&&c!==void 0&&s){let t=c+.55;if(e>=t&&e<(i.pairDepart??1/0)){let n=U(V(e,t,i.pairDepart??t+.8)),r=i.helperStage??s.home;f.copy(p).lerp(r,n),i.fig.root.rotation.set(0,n*(i.helperSide??1)*.6,0),J(i.fig,hd(e*.7,i.phase)),u=.55*Math.sin(Math.PI*n),d=!0}}if(!d&&i.pairDepart!==void 0&&i.pairArrive!==void 0&&e>=i.pairDepart){let t=V(e,i.pairDepart,i.pairArrive),n=U(t),r,a=i.helperSide??1;r=i.helperFor===void 0?i.partnerHelper?(i.partnerHelper.helperStage??i.partnerHelper.home).clone().add(new N(-a*.46,.02,.1)):i.home.clone():(i.helperStage??i.home).clone();let o=od.clone().add(new N(i.helperFor===void 0?-.3:.18,i.helperFor===void 0?-.24:-.1,.25)),s=r.clone().lerp(o,.5).add(new N(a*.9,.5,2.2));vd(r,s,o,n,f),t>=.985&&(l=!1),i.fig.root.position.copy(f),i.fig.root.rotation.set(0,B(0,Math.PI,H(V(e,i.pairDepart,i.pairDepart+.5))),0),i.helperFor===void 0?J(i.fig,_d(e,i.phase)):J(i.fig,hd(e,i.phase)),u=i.helperFor===void 0?0:Vc(V(e,i.pairDepart,i.pairDepart+.35))*(1-H(V(t,.88,.99))),d=!0}if(!d&&!(i.helperFor!==void 0&&c!==void 0&&e>=c+.55)){let t=i.helperFor!==void 0,n=$u+i.index%10*.065+Math.floor(i.index/10)*.08+(i.row===2?.25:0)+i.index%3*.03;if(!t&&e>=n){let t=V(e,n,n+(3.6+i.index%5*.14)),r=U(t),a=p.clone(),o=od.clone().add(new N((i.col-4)*.06,(i.row-1)*.12,.35));vd(a,a.clone().lerp(o,.48).add(new N((i.col-4)*.32,.5+i.row*.25,2.4)),o,r,f),t>=.985&&(l=!1),i.fig.root.position.copy(f),i.fig.root.rotation.set(0,B(0,Math.PI,H(V(e,n,n+.55))),0),J(i.fig,hd(e,i.phase)),u=Vc(V(e,n,n+.3))*(1-H(V(t,.86,.985))),d=!0}}if(!d)if(i.fig.root.position.copy(p),a&&e>=o){let t=e-o,n=.16*Math.exp(-t*.9)*(1-Math.exp(-t*9));if(f.x+=i.home.x<0?-n*.2:n*.2,f.z+=n*.5,f.y+=Math.sin(t*7+i.phase)*.025*Math.exp(-t*.45),i.partnerHelper&&i.pairDepart!==void 0&&e>i.pairDepart-.5){let t=i.helperSide??1,n=(i.partnerHelper.helperStage??i.home).clone().add(new N(-t*.46,.02,.1));f.lerp(n,H(V(e,i.pairDepart-.5,i.pairDepart)))}i.fig.root.position.copy(f),i.fig.root.rotation.set(0,0,0),J(i.fig,gd(t,i.phase)),u=0}else i.fig.root.rotation.set(0,0,0),J(i.fig,md(e,i.phase,i.target===void 0?1:.7)),u=0}i.fig.root.visible!==l&&(i.fig.root.visible=l),i.lastVisible=l,l?Ou(i.rig,u,e+i.phase):Ou(i.rig,0,e)}}setZhangGlove(e){this.zhangGloveOn!==!e&&(this.zhangGloveOn=!e,this.zhangFig.setClothes(e?this.zhangRemovedClothes:this.zhangNormalClothes))}resetZhang(e,t){this.zhangFig.root.position.copy(e),this.zhangFig.root.rotation.set(0,t,0),this.zhangRig.jets.visible=!1,this.zhangRig.jetGlow.intensity=0,this.pistol.group.visible=!1,this.pistol.scope.visible=!1,this.pistol.flash.visible=!1,this.pistol.flashLight.intensity=0,this.gloveProp.visible=!1,this.handScope.visible=!1;for(let e of this.spareMags)e.visible=!1;this.setZhangGlove(!1),this.setAllBulletsVisible(!1)}setAllBulletsVisible(e){for(let t of this.bullets)t.visible=e}updateBullets(e,t,n=400){for(let r of Uu){let i=this.bullets[r.round];if(e<r.time||e>=n){i.visible=!1;continue}let a=this.targetPoints[r.target],o=Vc((e-r.time)/(313-r.time)),s=r.index===6||r.index===7||r.index===8?(r.round%3-1)*.09:0,c=B(t.x,a.x+s,o),l=B(t.y,a.y+(r.round%5-2)*.04,o),u=B(t.z,a.z+(r.round%3-1)*.05,o);i.position.set(c,l,u);let d=(.075+.05*Math.sin(o*Math.PI))*(1+r.round%2*.25);i.scale.setScalar(d),i.rotation.set(o*4+r.round,o*3,0),i.visible=!0}}getZhangMuzzleWorld(e=new N){return this.spaceRoot.updateMatrixWorld(!0),this.pistol.group.localToWorld(e.copy(this.pistol.muzzle))}flightRemaining(e){return Math.max(0,313-e)}},bd=[`hutong`,`collector`,`briefing`,`hall`,`workshop`,`basement`,`orbit`];function Y(e,t,n){return[B(e[0],t[0],n),B(e[1],t[1],n),B(e[2],t[2],n)]}function xd(e,t,n,r,i=0,a=.05,o=1600){e.fov=t,e.near=a,e.far=o,e.position.set(n[0],n[1],n[2]),e.up.set(0,1,0),e.lookAt(r[0],r[1],r[2]),i!==0&&e.rotateZ(i);let s=typeof window<`u`?window.innerWidth:16,c=typeof window<`u`?window.innerHeight:9;e.aspect=s/Math.max(1,c),e.updateProjectionMatrix(),e.updateMatrixWorld(!0)}function Sd(e,t,n,r,i){for(let n of bd)e[n].group.visible=n===t;e.activeSet=t,e.scene.background=new F(n),e.scene.fog=r!==void 0&&i!==void 0?new Qr(r,i):null}function Cd(e,t=``){e.overlay.setTitle(null),e.overlay.updateScope(null),e.overlay.setCredits(0),e.overlay.setLocation(t,0),e.overlay.setFade(0)}function wd(e,t,n,r=5,i=.4){let a=ed[t];if(!a){e.overlay.setLocation(``,0);return}e.overlay.setLocation(a,Uc(n,i,r,.55,.75))}function Td(e){let t={};return e.hips&&(t.hips=[...e.hips]),e.neck&&(t.neck=[...e.neck]),e.armR&&(t.armR=[...e.armR]),e.armL&&(t.armL=[...e.armL]),e.legR&&(t.legR=[...e.legR]),e.legL&&(t.legL=[...e.legL]),e.lift!==void 0&&(t.lift=e.lift),t}function Ed(e,t,n=H){if(e<=t[0][0])return Td(t[0][1]);for(let r=0;r<t.length-1;r++){let[i,a]=t[r],[o,s]=t[r+1];if(e<=o)return Vl(a,s,o<=i?1:n((e-i)/(o-i)))}return Td(t[t.length-1][1])}var Dd={hips:[.12,0,0],neck:[.32,.06,0],armR:[-1.02,.28,.08],armL:[-.95,-.28,-.08],legR:[-1.45,0,.07],legL:[-1.45,0,-.07],lift:-4},Od={hips:[.03,.05,0],neck:[-.04,-.1,0],armR:[-.72,.25,.1],armL:[-.78,-.25,-.1],legR:[-1.42,0,.07],legL:[-1.42,0,-.07],lift:-4},kd={hips:[0,.03,0],neck:[.01,-.04,0],armR:[.05,0,.06],armL:[.05,0,-.06],legR:[0,0,.03],legL:[0,0,-.03],lift:0},Ad={hips:[0,.08,0],neck:[-.06,.06,0],armR:[-1.38,.16,.48],armL:[.08,0,-.1],legR:[0,0,.03],legL:[0,0,-.03],lift:.05};function jd(e){let t=Math.sin(e*1.4)*.02;return{hips:[0,.06,0],neck:[.04+t,-.08,0],armR:[-.92+t,.12,.2],armL:[.06,0,-.09],legR:[0,0,.03],legL:[0,0,-.03],lift:t*.6}}function Md(e){let t={kicker:`危机纪元 · 程序化体素电影`,main:`陨石子弹`,sub:`THE METEOR BULLETS`,credit:`改编自刘慈欣《三体》系列`};return{id:`opening`,...Vu.opening,enter:({context:e})=>{Sd(e,`orbit`,132106),Cd(e),e.orbit.setMode(`title`),e.overlay.setTitle({opacity:0,...t,chapter:!1})},update:({context:e,time:n,localTime:r,progress:i})=>{let a=e.orbit;a.configureBackdrop({earthPos:new N(0,-13.4,-14),earthScale:1.06,earthRotY:.9+n*.007,earthRotZ:.2,sunPos:new N(9.4+r*.03,-1.4+r*.08,-60),sunScale:1,sunLightPos:[22,8,25],sunIntensity:3.3,fillIntensity:.8,hemiIntensity:.42,sunGlow:!0,rim:`off`});let o=U(i),s=Y([.6,5.9,40.5],[0,5,36.2],o),c=Y([0,2.6,-14],[0,2.15,-14],o);xd(e.camera,41-o*2,s,c),a.updateEnvironment(n);let l=.5*(1-H(V(r,0,1.2))),u=H(V(r,7.1,7.95));e.overlay.setFade(Math.max(l,u));let d=Uc(r,-1,7.55,2,1.25);e.overlay.setTitle({opacity:d,...t,chapter:!1}),e.overlay.setLocation(``,0),e.overlay.updateScope(null);let f=a.titleMeteor,p=V(r,.55,5.25);if(f.visible=p>.005&&p<.995,f.visible){let e=U(p);f.position.set(B(-22,13,e),B(13.2,2.6,e)-Math.sin(e*Math.PI)*1.3,B(2.5,-22,e)),f.rotation.set(e*1.7,e*2.6,e*1.2);let t=.8+.6*Math.sin(Math.min(1,p*4.5)*Math.PI*.5),n=1-H(V(p,.82,1));f.scale.setScalar(Math.max(.001,t*n))}}}}function Nd(e){return{id:`hutong`,...Vu.hutong,enter:({context:e})=>{Sd(e,`hutong`,330002,66e4,.023),Cd(e)},update:({context:e,time:t,localTime:n,progress:r})=>{let i=U(r),a=Y([-.7,2.55,15.4],[-.85,2,11.3],i);a[1]+=Math.sin(n*.7)*.035,a[0]+=Math.sin(n*.45)*.05;let o=Y([.35,2.65,-8.1],[.45,2.15,-8.4],i);xd(e.camera,40-i*2,a,o),e.hutong.update(t),e.overlay.setFade(1-H(V(n,0,.95))),wd(e,`hutong`,n,4.2,.45),e.overlay.updateScope(null),e.overlay.setTitle(null)}}}function Pd(e){return{id:`collector-wide`,...Vu.collectorWide,enter:({context:e})=>{Sd(e,`collector`,788743,1182985,.011),Cd(e);let t=e.collector;t.setIronStones(0),t.zhangCup.visible=!1,t.zhangPhone.visible=!1,t.collectorPot.visible=!1,t.collectorLoupe.visible=!0,t.collector.root.position.set(2.3,0,-3.14),t.collector.root.rotation.y=0,t.zhang.root.position.set(-2.7,0,2.8),t.zhang.root.rotation.y=2.5,e.overlay.setLocation(ed.collectorWide,0),e.overlay.setFade(1)},update:({context:e,time:t,localTime:n,progress:r})=>{let i=e.collector;i.update(t);let a=n,o=Ed(a,[[0,Dd],[2,Od],[2.55,Vl(Od,kd,.65)],[3.15,Ad],[3.75,{...Ad,armR:[-1.5,.12,.68],neck:[-.04,.02,0]}],[4.45,Ad],[5.6,{...kd,armR:[-.88,.3,.38],neck:[.01,.14,0]}],[6.7,{...kd,armR:[-.55,.2,.3],neck:[.02,.05,0]}],[8.2,kd],[11,{...kd,neck:[.03,-.06,0],armR:[.1,0,.1]}]]);o.neck=[(o.neck?.[0]??0)+Math.sin(a*1.2)*.012,(o.neck?.[1]??0)+Math.sin(a*.5)*.02,o.neck?.[2]??0],J(i.collector,o),i.collectorLoupe.visible=a<2.25;let s=1-H(V(a,2,3.15));i.collector.root.position.set(2.3,0,B(-3.3,-3.14,s)),i.chair.position.z=B(-3.52,-3.66,1-s),i.chair.position.x=B(2.3,2.12,1-s);let c=U(V(a,.35,8)),l=B(-2.7,-.2,c),u=B(2.8,.15,c);if(i.zhang.root.position.set(l,0,u),i.zhang.root.rotation.y=2.5,a<8.05){let e=Hl(n*1.05,1.3);e.neck=[.02,Math.sin(a*.75)*.26,0],e.armR=[(e.armR?.[0]??0)*.7,0,.06],e.armL=[(e.armL?.[0]??0)*.7,0,-.06],J(i.zhang,e)}else{let e=Ed(a,[[8.05,{...kd,armR:[.28,0,.12],armL:[.28,0,-.12],neck:[.02,-.22,0]}],[8.6,{...kd,armR:[.28,0,.12],armL:[.28,0,-.12],neck:[.02,-.1,0]}],[9.8,{...kd,armR:[.28,0,.12],armL:[.28,0,-.12],neck:[0,-.18,0]}],[11,{...kd,armR:[.2,0,.1],armL:[.2,0,-.1],neck:[-.02,-.05,0]}]]);J(i.zhang,e)}let d=U(r),f=Y([4,1.78,5.1],[2.55,1.58,3.25],d);f[0]+=Math.sin(n*.42)*.035,f[1]+=Math.sin(n*.6)*.025;let p=Y([-.45,1.36,-2.55],[-.05,1.42,-2.5],d);xd(e.camera,42-d*2.5,f,p),e.overlay.setFade(1-H(V(n,0,.9))),wd(e,`collectorWide`,n,4.2,.4),e.overlay.updateScope(null),e.overlay.setTitle(null)}}}function Fd(e){let t={hips:[0,.05,0],neck:[.02,-.1,0],armR:[.06,0,.08],armL:[.06,0,-.08],legR:[0,0,.03],legL:[0,0,-.03],lift:0};return{id:`tea`,...Vu.tea,enter:({context:e})=>{Sd(e,`collector`,788743,1182985,.011),Cd(e);let t=e.collector;t.setIronStones(0),t.zhangCup.visible=!1,t.zhangPhone.visible=!1,t.collectorLoupe.visible=!1,t.collectorPot.visible=!1,t.collector.root.position.set(2.28,0,-3.3),t.collector.root.rotation.y=0,t.zhang.root.position.set(.42,0,-.82),t.zhang.root.rotation.y=2.1,t.chair.position.set(2.1,0,-3.66)},update:({context:e,time:n,localTime:r,progress:i})=>{let a=r,o=e.collector;o.update(n),o.collectorPot.visible=a>.45&&a<3.2,o.zhangCup.visible=a>=3.3;let s=Ed(a,[[0,{hips:[.02,.03,0],neck:[.08,-.06,0],armR:[-.78,.2,.26],armL:[.08,0,-.08],legR:[0,0,.03],legL:[0,0,-.03],lift:0}],[.8,{hips:[.04,.04,0],neck:[.22,-.1,0],armR:[-1.22,.16,.3],armL:[.08,0,-.1],legR:[0,0,.03],legL:[0,0,-.03],lift:0}],[2.55,{hips:[.04,.04,0],neck:[.22,-.1,0],armR:[-1.16,.18,.32],armL:[.08,0,-.1],legR:[0,0,.03],legL:[0,0,-.03],lift:0}],[3.35,{hips:[.02,.05,0],neck:[.08,-.14,0],armR:[-.75,.22,.26],armL:[.08,0,-.08],legR:[0,0,.03],legL:[0,0,-.03],lift:0}],[4.2,t],[4.9,{...t,armR:[-.82,.22,.34],neck:[0,-.1,0]}],[5.8,{...t,armR:[-.66,.2,.3],neck:[-.02,-.14,0]}],[6.8,t],[7.6,{...t,neck:[.02,.04,0],armR:[-.2,.05,.15]}],[8.7,t],[9.6,{...t,armR:[-.7,.15,.34],neck:[0,-.12,0]}],[10.8,{...t,hips:[.02,-.1,0],armR:[-.92,.28,.28],neck:[-.02,-.17,0]}],[12.2,{...t,hips:[.02,-.08,0],armR:[-1.02,.3,.24],neck:[-.04,-.12,0]}],[14,{...t,armR:[-.95,.28,.22],neck:[-.02,-.12,0]}],[15,t]]);if(s.neck=[(s.neck?.[0]??0)+Math.sin(a*1.1)*.012,(s.neck?.[1]??0)+Math.sin(a*.6)*.025,0],J(o.collector,s),a>.45&&a<3.2){let e=Uc(a,.7,3,.3,.3);o.collectorPot.rotation.x=.1+e*.55,o.collectorPot.rotation.z=Math.sin(a*7)*.025*e}let c={hips:[0,.05,0],neck:[.02,-.04,0],armR:[.06,0,.08],armL:[.06,0,-.08],legR:[0,0,.03],legL:[0,0,-.03],lift:0},l;if(a<3.3)l=Ed(a,[[0,c],[1.4,{...c,neck:[.06,.12,0]}],[2.3,{...c,neck:[.03,0,0]}],[3.2,{...c,armR:[-.55,.15,.22],neck:[.08,-.08,0]}]]);else if(a<11.2){l=jd(a);let e=Uc(a,6.8,8.2,.35,.45)*.08;l.neck=[(l.neck?.[0]??0)+e,(l.neck?.[1]??0)-.02,0]}else l=Ed(a,[[11.2,jd(a)],[12.1,{...c,armR:[-.55,.12,.22],neck:[.02,-.06,0]}],[13.2,{...c,armR:[-.45,.1,.2],neck:[.02,-.08,0]}],[15,{...c,armR:[-.42,.1,.2],neck:[0,-.08,0]}]]);J(o.zhang,l);let u=U(i),d=Y([3.98,1.52,-.08],[3.55,1.47,.22],u);d[1]+=Math.sin(r*.55)*.018;let f=Y([1.5,1.43,-2],[1.42,1.44,-1.94],u);xd(e.camera,42-u*2.5,d,f),e.overlay.setFade(0),wd(e,`tea`,a,4,.45),e.overlay.updateScope(null),e.overlay.setTitle(null)}}}function Id(e){return{id:`cabinet-tour`,...Vu.cabinetTour,enter:({context:e})=>{Sd(e,`collector`,788743,1182985,.011),Cd(e);let t=e.collector;t.setIronStones(0),t.zhangCup.visible=!1,t.zhangPhone.visible=!1,t.collectorPot.visible=!1,t.collectorLoupe.visible=!1},update:({context:e,time:t,localTime:n,progress:r})=>{let i=n,a=e.collector;a.update(t);let o=U(V(i,.15,9.6)),s=B(-2.6,-1.15,o),c=B(-1.75,-1.5,o),l=B(-1.85,-.45,o),u=B(-2.55,-2.35,o);a.collector.root.position.set(s,0,c),a.collector.root.rotation.y=.36,a.zhang.root.position.set(l,0,u),a.zhang.root.rotation.y=.18;let d=Hl(n*.92,.6);d.neck=[.03,Math.sin(i*.75)*.2-.05,0];let f=Uc(i,1.1,4.4,.55,.55),p=Uc(i,5.2,8.9,.55,.6);d.armR=[B(d.armR?.[0]??0,-1.18+Math.sin(i*1.8)*.1,f),B(0,.18,f),B(d.armR?.[2]??0,.36,f)],d.armL=[B(d.armL?.[0]??0,-1.05+Math.sin(i*1.5+1)*.12,p),B(0,-.25,p),B(d.armL?.[2]??0,-.45,p)],d.legR&&=[d.legR[0]*.62,d.legR[1],d.legR[2]],d.legL&&=[d.legL[0]*.62,d.legL[1],d.legL[2]],d.lift!==void 0&&(d.lift*=.55),J(a.collector,d);let m=Hl(n*.92+.35,.6);m.armR=[(m.armR?.[0]??0)*.6,0,.06],m.armL=[(m.armL?.[0]??0)*.6,0,-.06],m.neck=[.03,Math.sin(i*.6+1.3)*.24,0],m.legR&&=[m.legR[0]*.62,m.legR[1],m.legR[2]],m.legL&&=[m.legL[0]*.62,m.legL[1],m.legL[2]],m.lift!==void 0&&(m.lift*=.55),J(a.zhang,m);let h=U(r),g=Y([-3.86,1.48,1.78],[-1.25,1.42,2.25],h);g[1]+=Math.sin(n*.6)*.02;let _=Y([-1.95,1.4,-2.05],[-.95,1.38,-1.9],h);xd(e.camera,40-h*2,g,_),e.overlay.setFade(0),wd(e,`cabinetTour`,i,5.2,.45)}}}function Ld(e){return{id:`microscope`,...Vu.microscope,enter:({context:e})=>{Sd(e,`collector`,788743,1182985,.011),Cd(e);let t=e.collector;t.setIronStones(0),t.zhangCup.visible=!1,t.zhangPhone.visible=!1,t.collectorPot.visible=!1,t.collectorLoupe.visible=!1,t.zhang.root.position.set(-2,0,-.6),t.collector.root.position.set(-1.2,0,-2.6)},update:({context:e,time:t,localTime:n,progress:r})=>{let i=n,a=e.collector;a.update(t),J(a.zhang,kd),J(a.collector,kd);let o=U(r),s=Y([1.46,1.45,-1.76],[1.54,1.4,-1.9],o);s[0]+=Math.sin(n*.8)*.005,s[1]+=Math.sin(n*.65)*.004,xd(e.camera,22-o*2.5,s,[1.706,1.345,-2.46],-.012),e.overlay.setFade(0),wd(e,`microscope`,i,3.3,.3)}}}function Rd(e){return{id:`teacup`,...Vu.teacup,enter:({context:e})=>{Sd(e,`collector`,788743,1182985,.011),Cd(e);let t=e.collector;t.setIronStones(0),t.zhangCup.visible=!0,t.zhangPhone.visible=!1,t.collectorPot.visible=!1,t.collectorLoupe.visible=!1,t.collector.root.position.set(2.25,0,-3.28),t.collector.root.rotation.y=0,t.zhang.root.position.set(.42,0,-.82),t.zhang.root.rotation.y=2.1},update:({context:e,time:t,localTime:n,progress:r})=>{let i=n,a=e.collector;a.update(t),a.zhangCup.visible=!0;let o={hips:[0,.04,0],neck:[.02,-.12,0],armR:[.06,0,.08],armL:[.06,0,-.08],legR:[0,0,.03],legL:[0,0,-.03],lift:0},s=Ed(i,[[0,{...o,armR:[-.82,.22,.34],neck:[-.02,-.1,0]}],[.8,{hips:[-.09,.06,0],neck:[-.15,-.06,0],armR:[-.98,.2,.44],armL:[-.72,-.2,-.4],legR:[0,0,.04],legL:[0,0,-.04],lift:.04}],[1.5,{hips:[-.04,.05,0],neck:[-.08,-.08,0],armR:[-.82,.2,.36],armL:[-.45,-.15,-.28],legR:[0,0,.04],legL:[0,0,-.04],lift:.02}],[2.2,{...o,armR:[-.55,.15,.26]}],[3.5,{...o,armR:[-.25,.08,.15],neck:[.03,-.13,0]}],[4.7,{...o,armR:[-1.08,.32,.26],neck:[.02,-.14,0],hips:[0,.04,0]}],[5.6,{...o,armR:[-1.02,.3,.24],neck:[.03,-.13,0]}],[6.4,{...o,armR:[-1.1,.33,.27],neck:[0,-.14,0]}],[8,{...o,armR:[-1.06,.31,.25],neck:[.01,-.12,0]}]]);s.neck=[(s.neck?.[0]??0)+Math.sin(i*1.3)*.01,(s.neck?.[1]??0)+Math.sin(i*.6)*.025,0],J(a.collector,s);let c=Ed(i,[[0,jd(i)],[1.6,jd(i)],[2.5,{hips:[0,.05,0],neck:[.03,-.04,0],armR:[-.68,.12,.2],armL:[.06,0,-.08],legR:[0,0,.03],legL:[0,0,-.03],lift:0}],[3.5,{hips:[0,.05,0],neck:[.06,-.06,0],armR:[-.52,.1,.2],armL:[.06,0,-.08],legR:[0,0,.03],legL:[0,0,-.03],lift:0}],[4.6,{hips:[0,.05,0],neck:[.02,-.06,0],armR:[-.48,.1,.2],armL:[.06,0,-.08],legR:[0,0,.03],legL:[0,0,-.03],lift:0}],[5.7,{hips:[0,.05,0],neck:[-.03,-.05,0],armR:[-.46,.1,.2],armL:[.06,0,-.08],legR:[0,0,.03],legL:[0,0,-.03],lift:0}],[8,{hips:[0,.05,0],neck:[.01,-.06,0],armR:[-.45,.1,.2],armL:[.06,0,-.08],legR:[0,0,.03],legL:[0,0,-.03],lift:0}]]);J(a.zhang,c);let l=U(r),u=Y([3.95,1.52,-.08],[3.52,1.47,.24],l);u[1]+=Math.sin(n*.6)*.016;let d=Y([1.5,1.43,-2],[1.4,1.45,-1.9],l);xd(e.camera,42-l*3,u,d),e.overlay.setFade(0),wd(e,`teacup`,i,3.2,.4)}}}function zd(e){return{id:`stones`,...Vu.stones,enter:({context:e})=>{Sd(e,`collector`,788743,1182985,.011),Cd(e);let t=e.collector;t.setIronStones(0),t.zhangCup.visible=!1,t.zhangPhone.visible=!1,t.collectorPot.visible=!1,t.collectorLoupe.visible=!1,t.collector.root.position.set(2.25,0,-3.28),t.collector.root.rotation.y=0,t.zhang.root.position.set(.42,0,-.82),t.zhang.root.rotation.y=2.1},update:({context:e,time:t,localTime:n,progress:r})=>{let i=n,a=e.collector;a.update(t),a.collectorPot.visible=!1,a.zhangCup.visible=!1;let o=+(i>=11)+ +(i>=12.25)+ +(i>=13.5);a.setIronStones(o);let s={hips:[0,.04,0],neck:[.02,-.12,0],armR:[.06,0,.08],armL:[.06,0,-.08],legR:[0,0,.03],legL:[0,0,-.03],lift:0},c=Ed(i,[[0,{...s,armR:[-.22,.08,.16]}],[1.2,{hips:[.02,-.3,0],neck:[.05,-.22,0],armR:[-.62,-.4,.35],armL:[.1,0,-.12],legR:[0,0,.03],legL:[0,0,-.03],lift:0}],[2.8,{hips:[.02,-.15,0],neck:[.04,-.2,0],armR:[-.85,-.1,.3],armL:[.08,0,-.1],legR:[0,0,.03],legL:[0,0,-.03],lift:0}],[4.2,{...s,armR:[-.28,.05,.18]}],[6.6,{...s,armR:[-.45,.12,.24],neck:[-.02,-.08,0]}],[7.1,{hips:[.02,.08,.05],neck:[-.04,-.08,0],armR:[-1.12,.16,.4],armL:[.08,0,-.1],legR:[0,0,.04],legL:[0,0,-.04],lift:.02}],[7.8,{hips:[.02,.08,.06],neck:[-.02,-.1,0],armR:[-1,.2,.3],armL:[.08,0,-.1],legR:[0,0,.04],legL:[0,0,-.04],lift:.02}],[8.6,{...s,armR:[-.35,.12,.22]}],[9.6,{...s,armR:[-.5,.15,.25]}],[10.6,{hips:[.08,.08,0],neck:[.16,-.08,0],armR:[-1.12,.2,.28],armL:[.06,0,-.1],legR:[0,0,.03],legL:[0,0,-.03],lift:0}],[11.25,{hips:[.08,.08,0],neck:[.16,-.08,0],armR:[-1.1,.2,.28],armL:[.06,0,-.1],legR:[0,0,.03],legL:[0,0,-.03],lift:0}],[11.75,{...s,armR:[-.45,.15,.24]}],[12,{hips:[.08,.08,0],neck:[.16,-.1,0],armR:[-1.1,.2,.28],armL:[.06,0,-.1],legR:[0,0,.03],legL:[0,0,-.03],lift:0}],[12.5,{...s,armR:[-.45,.15,.24]}],[13.25,{hips:[.09,.1,0],neck:[.17,-.06,0],armR:[-1.12,.2,.3],armL:[.06,0,-.1],legR:[0,0,.03],legL:[0,0,-.03],lift:0}],[13.75,{...s,armR:[-.45,.15,.24]}],[14.25,{hips:[.05,.08,.04],neck:[.12,-.08,0],armR:[-1,.24,.38],armL:[.08,0,-.12],legR:[0,0,.03],legL:[0,0,-.03],lift:0}],[15.4,{hips:[.04,.1,.04],neck:[.1,-.06,0],armR:[-.92,.28,.4],armL:[.08,0,-.12],legR:[0,0,.03],legL:[0,0,-.03],lift:0}],[17,{...s,armR:[-.5,.16,.26],armL:[.06,0,-.08]}]]);c.neck=[(c.neck?.[0]??0)+Math.sin(i*1.1)*.012,(c.neck?.[1]??0)+Math.sin(i*.5)*.02,0],i>7&&i<8.2&&(c.armR=[(c.armR?.[0]??0)+Math.sin(i*7.5)*.07,c.armR?.[1]??0,c.armR?.[2]??0]),J(a.collector,c);let l={hips:[0,.05,0],armR:[.3,0,.12],armL:[.3,0,-.12],legR:[0,0,.03],legL:[0,0,-.03],lift:0},u=Ed(i,[[0,{...l,neck:[.02,-.04,0]}],[3,{...l,neck:[.04,-.07,0]}],[6.4,{...l,neck:[.02,.02,0]}],[9.2,{...l,neck:[.09,-.06,0]}],[10.1,{...l,neck:[.02,-.06,0]}],[12,{...l,neck:[.15,-.02,0],hips:[.03,.05,0]}],[15,{...l,neck:[.12,-.04,0],hips:[.03,.05,0]}],[17,{...l,neck:[.06,-.06,0]}]]);u.neck=[(u.neck?.[0]??0)+Math.sin(i*1+.7)*.01,u.neck?.[1]??0,0],J(a.zhang,u);let d=U(r),f=Y([4,1.52,-.08],[2.72,1.36,.12],d);f[1]+=Math.sin(n*.55)*.018;let p=Y([1.52,1.43,-2],[1.86,1.12,-2.16],d);xd(e.camera,42-d*9,f,p),e.overlay.setFade(0),wd(e,`stones`,i,3.6,.4)}}}function Bd(e){return{id:`price`,...Vu.price,enter:({context:e})=>{Sd(e,`collector`,788743,1182985,.011),Cd(e);let t=e.collector;t.setIronStones(3),t.zhangCup.visible=!1,t.zhangPhone.visible=!1,t.collectorPot.visible=!1,t.collectorLoupe.visible=!1,t.collector.root.position.set(2.25,0,-3.28),t.collector.root.rotation.y=0,t.zhang.root.position.set(.42,0,-.82),t.zhang.root.rotation.y=2.1},update:({context:e,time:t,localTime:n})=>{let r=n,i=e.collector;i.update(t),i.setIronStones(3),i.zhangPhone.visible=r>=7.15;let a={hips:[0,.04,0],neck:[.02,-.12,0],armR:[.06,0,.08],armL:[.06,0,-.08],legR:[0,0,.03],legL:[0,0,-.03],lift:0},o=Ed(r,[[0,{...a,armR:[-.42,.16,.26],neck:[.03,-.1,0]}],[1.3,{hips:[.02,.06,.03],neck:[.05,-.08,0],armR:[-.96,.24,.36],armL:[-.45,-.15,-.2],legR:[0,0,.03],legL:[0,0,-.03],lift:.02}],[2.8,{hips:[.02,.06,.03],neck:[.03,-.08,0],armR:[-1.16,.1,.4],armL:[-.35,-.12,-.18],legR:[0,0,.03],legL:[0,0,-.03],lift:.02}],[4.2,{...a,armR:[-.62,.18,.25],neck:[.02,-.05,0]}],[6,{...a,armR:[-.32,.1,.2],neck:[.04,-.1,0],hips:[.02,.04,0]}],[7.4,{...a,armR:[-.22,.12,.2],neck:[.05,-.08,0]}],[9.6,{hips:[0,.07,.02],neck:[.04,.06,0],armR:[-.92,.22,.42],armL:[-.18,-.1,-.2],legR:[0,0,.03],legL:[0,0,-.03],lift:.03}],[10.6,{hips:[0,.07,.02],neck:[.02,.02,0],armR:[-.75,.3,.32],armL:[-.12,-.08,-.18],legR:[0,0,.03],legL:[0,0,-.03],lift:.03}],[11.8,{hips:[0,.06,.02],neck:[.03,-.03,0],armR:[-1,.28,.38],armL:[-.3,-.1,-.2],legR:[0,0,.03],legL:[0,0,-.03],lift:.02}],[13.4,{...a,armR:[-.3,.08,.18],neck:[.02,-.12,0]}],[15,{...a,armR:[.04,0,.08],neck:[.03,-.14,0]}],[16,{...a,neck:[.04,-.14,0]}]]);o.neck=[(o.neck?.[0]??0)+Math.sin(r*1.1)*.01,(o.neck?.[1]??0)+Math.sin(r*.55)*.02,0],r>9.4&&r<12.4&&(o.armR=[(o.armR?.[0]??0)+Math.sin(r*5.6)*.06,o.armR?.[1]??0,o.armR?.[2]??0]),J(i.collector,o);let s={hips:[0,.05,0],neck:[.02,-.1,0],armR:[.26,0,.12],armL:[.26,0,-.12],legR:[0,0,.03],legL:[0,0,-.03],lift:0},c={hips:[.01,.06,0],neck:[.12,-.06,0],armR:[-1.08,.16,.2],armL:[.26,0,-.12],legR:[0,0,.03],legL:[0,0,-.03],lift:0},l=Ed(r,[[0,s],[3.2,{...s,neck:[.04,-.08,0]}],[6.4,{...s,neck:[.02,-.1,0]}],[7,{...s,armR:[-.62,.2,.25],neck:[.1,-.08,0]}],[7.6,c],[9.6,{...c,armR:[-1.04,.16,.2]}],[10.3,{...c,neck:[-.02,-.15,0]}],[12.2,{...c,armR:[-.86,.12,.2],neck:[0,-.13,0]}],[13.6,{hips:[0,.05,0],neck:[0,-.16,0],armR:[-.62,.06,.16],armL:[.26,0,-.12],legR:[0,0,.03],legL:[0,0,-.03],lift:0}],[14.3,{hips:[-.02,.04,0],neck:[0,-.18,0],armR:[-.46,.04,.14],armL:[.26,0,-.12],legR:[0,0,.03],legL:[0,0,-.03],lift:0}],[15.2,{hips:[.02,.04,0],neck:[0,-.18,0],armR:[-.44,.04,.14],armL:[.26,0,-.12],legR:[0,0,.03],legL:[0,0,-.03],lift:0}],[16,{hips:[.04,.04,0],neck:[0,-.18,0],armR:[-.42,.04,.14],armL:[.26,0,-.12],legR:[0,0,.03],legL:[0,0,-.03],lift:0}]]);J(i.zhang,l);let u=Kc(r,[[0,4],[6,3.82],[13.8,2.14],[16,2.08]]),d=Kc(r,[[0,1.52],[6,1.5],[13.8,1.58],[16,1.58]]),f=Kc(r,[[0,-.08],[6,.02],[13.8,-1.66],[16,-1.72]]),p=Kc(r,[[0,1.52],[6,1.46],[13.8,.58],[16,.58]]),m=Kc(r,[[0,1.43],[6,1.44],[13.8,1.61],[16,1.61]]),h=Kc(r,[[0,-2],[6,-1.96],[13.8,-.72],[16,-.72]]),g=Kc(r,[[0,42],[6,40],[13.8,29.5],[16,28.5]]);xd(e.camera,g,[u,d+Math.sin(n*.55)*.012,f],[p,m,h]),e.overlay.setFade(H(V(r,15.3,16))),wd(e,`price`,r,3.2,.4)}}}function Vd(e){return{id:`elevator`,...Vu.elevator,enter:({context:e})=>{Sd(e,`orbit`,132106),Cd(e),e.orbit.setMode(`elevator`)},update:({context:e,time:t,localTime:n,progress:r})=>{let i=e.orbit;i.configureBackdrop({earthPos:rd,earthScale:1,earthRotY:1.55+t*.0038,earthRotZ:.16,sunPos:new N(24,13,-82),sunScale:.9,sunLightPos:[22,14,18],sunColor:16757623,sunIntensity:3.3,fillIntensity:.8,hemiIntensity:.42,sunGlow:!0,rim:`off`}),i.updateEnvironment(t);let a=U(r),o=Y([9.9,5.9,23.2],[7.2,6.6,19.6],a);o[1]+=Math.sin(n*.5)*.035,o[0]+=Math.sin(n*.35)*.04;let s=Y([.4,8.7,-12],[.2,10.4,-11.5],a);xd(e.camera,52-a*2,o,s),e.overlay.setFade(1-H(V(n,0,.95))),wd(e,`elevator`,n,5,.55),e.overlay.setTitle(null),e.overlay.updateScope(null)}}}function Hd(e){let t={kicker:`第二阶段`,main:`增援未来`,sub:`REINFORCE THE FUTURE`,credit:``,chapter:!0};return{id:`shipyard`,...Vu.shipyard,enter:({context:e})=>{Sd(e,`orbit`,132106),Cd(e),e.orbit.setMode(`shipyard`)},update:({context:e,time:n,localTime:r,progress:i})=>{let a=e.orbit;a.configureBackdrop({earthPos:id,earthScale:1,earthRotY:2.3+n*.003,earthRotZ:.12,sunPos:new N(27,14.5,-78),sunScale:1.02,sunLightPos:[22,14,16],sunColor:16757623,sunIntensity:3.4,fillIntensity:.88,hemiIntensity:.46,sunGlow:!0,rim:`off`}),a.updateEnvironment(n);let o=U(i),s=Y([12.9,8.9,15],[10.2,7.7,11.8],o);s[0]+=Math.sin(r*.4)*.05;let c=Y([0,6.9,-22],[0,7.2,-22.2],o);xd(e.camera,44-o*2,s,c),e.overlay.setFade(0),wd(e,`shipyard`,r,4.2,.25),e.overlay.setTitle({...t,opacity:Uc(r,4.35,9.55,.75,.8)}),e.overlay.updateScope(null)}}}function Ud(e){return{id:`briefing`,...Vu.briefing,enter:({context:e})=>{Sd(e,`briefing`,264205,397338,.014),Cd(e);let t=e.briefing;t.zhang.root.position.set(1.45,0,-2.65),t.zhang.root.rotation.y=-.12,t.chang.root.position.set(-2.2,0,-2.72),t.chang.root.rotation.y=.16},update:({context:e,time:t,localTime:n,progress:r})=>{let i=n,a=e.briefing;a.update(t),a.officers.forEach((e,n)=>{let r=Math.sin(t*1.2+n*.8);J(e,{hips:[0,.02*Math.sin(t*.4+n),0],neck:[.02,Math.sin(t*.3+n)*.06,0],armR:[.26,0,.12],armL:[.26,0,-.12],legR:[0,0,.03],legL:[0,0,-.03],lift:r*.04})});let o={hips:[0,.03,0],neck:[.02,-.05,0],armR:[.06,0,.08],armL:[.06,0,-.08],legR:[0,0,.03],legL:[0,0,-.03],lift:0},s=Ed(i,[[0,o],[1,{...o,armR:[-.82,.22,.3],neck:[.03,-.1,0]}],[2.7,{...o,armR:[-.95,.18,.4],neck:[.02,-.08,0]}],[4.1,{...o,armR:[-.86,.16,.38],neck:[.02,-.06,0]}],[5.5,{...o,armR:[-.3,.08,.18],armL:[.06,0,-.08]}],[6.9,{...o,armR:[.28,0,.12],armL:[.28,0,-.12],neck:[.02,.22,0]}],[9.2,{...o,armR:[.28,0,.12],armL:[.28,0,-.12],neck:[.05,.2,0]}],[12.8,{...o,armR:[.28,0,.12],armL:[.28,0,-.12],neck:[.04,.18,0]}],[14.4,{...o,armR:[.1,0,.1],armL:[.1,0,-.1],neck:[0,.05,0]}],[16.6,{...o,armR:[.06,0,.08],armL:[.06,0,-.08],neck:[-.03,.08,0]}],[18.4,{...o,neck:[-.02,.1,0]}]]);s.neck=[(s.neck?.[0]??0)+Math.sin(i*1.1)*.012,(s.neck?.[1]??0)+Math.sin(i*.5)*.02,0],J(a.chang,s);let c=Ed(i,[[0,{...o,armR:[.22,0,.12],armL:[.22,0,-.12],neck:[.02,-.08,0]}],[4.2,{...o,armR:[.22,0,.12],armL:[.22,0,-.12],neck:[.03,-.1,0]}],[6.7,{...o,armR:[.22,0,.12],armL:[.22,0,-.12],hips:[.04,.02,0],neck:[.03,-.12,0]}],[9.5,{...o,hips:[.07,.02,0],neck:[.02,-.12,0],armR:[-.55,.18,.26],armL:[.24,0,-.12]}],[10.4,{...o,hips:[.07,.03,0],neck:[.02,-.1,0],armR:[-1.04,.22,.32],armL:[.24,0,-.12]}],[11.5,{...o,hips:[.06,.03,0],neck:[.02,-.08,0],armR:[-1.1,.16,.34],armL:[.22,0,-.12]}],[12.7,{...o,hips:[.03,.02,0],neck:[.02,-.06,0],armR:[-.42,.1,.2],armL:[.22,0,-.12]}],[13.8,{...o,armR:[.1,0,.12],armL:[.22,0,-.12],neck:[.02,.24,0]}],[15.2,{...o,armR:[.22,0,.12],armL:[.22,0,-.12],neck:[-.02,.24,0],hips:[0,-.02,0]}],[16.9,{...o,armR:[.22,0,.12],armL:[.22,0,-.12],neck:[.02,.08,0]}],[18.4,{...o,armR:[.24,0,.12],armL:[.24,0,-.12],neck:[.02,.03,0]}]]);c.neck=[(c.neck?.[0]??0)+Math.sin(i*1.15+.6)*.012,(c.neck?.[1]??0)+Math.sin(i*.55)*.018,0],J(a.zhang,c);let l=U(r),u=Y([.72,2.02,5.85],[.3,1.62,3.95],l);u[1]+=Math.sin(n*.45)*.022;let d=Y([.02,1.5,-2.42],[.12,1.56,-2.34],l);xd(e.camera,39-l*5,u,d),e.overlay.setFade(1-H(V(n,0,.7))),wd(e,`briefing`,i,4.6,.5),e.overlay.setTitle(null),e.overlay.updateScope(null)}}}function Wd(e){return{id:`officers`,...Vu.officers,enter:({context:e})=>{Sd(e,`hall`,396308,660512,.012),Cd(e)},update:({context:e,time:t,localTime:n,progress:r})=>{e.hall.update(t,void 0,!0);let i=U(r),a=Y([-.15,1.74,7.1],[.48,1.5,5.95],i);a[1]+=Math.sin(n*.45)*.02;let o=Y([-.15,1.3,-2.25],[.3,1.3,-2.1],i);xd(e.camera,46-i*4,a,o),e.overlay.setFade(1-H(V(n,0,.5))),wd(e,`officers`,n,5,.45),e.overlay.setTitle(null),e.overlay.updateScope(null)}}}function Gd(e){return{id:`workshop-wide`,...Vu.workshopWide,enter:({context:e})=>{Sd(e,`workshop`,461842,725788,.014),Cd(e),e.workshop.setRodCount(0),e.workshop.showSpecialTool(!1),e.basement.zhang.anchors.handL.children[0].visible=!1},update:({context:e,time:t,localTime:n,progress:r})=>{let i=n,a=e.workshop;a.update(t),a.setRodCount(0),a.showSpecialTool(!1);let o=e.workshop.zhang;o.root.position.set(2.24,0,.64),o.root.rotation.y=-2.25;let s=Math.sin(i*3.1)*.035+Math.sin(i*7.3)*.015,c={hips:[.06,-.12,0],neck:[.12,.12+Math.sin(i*.7)*.05,0],armR:[-1.04+s,-.18,.1],armL:[-.86+Math.sin(i*2.6+1)*.03,.24,-.08],legR:[-.03,0,.05],legL:[.03,0,-.05],lift:0};i>8&&i<11&&(c={...c,neck:[.1,-.08,.05]}),J(o,c);let l=U(r),u=Y([4.78,2.55,5.1],[3.32,1.98,3.55],l);u[1]+=Math.sin(n*.42)*.025,u[0]+=Math.sin(n*.37)*.04;let d=Y([-.25,1.5,-.95],[-.08,1.3,-1],l);xd(e.camera,42-l*3.5,u,d),e.overlay.setFade(1-H(V(n,0,.7))),wd(e,`workshopWide`,i,4.8,.5),e.overlay.setTitle(null),e.overlay.updateScope(null)}}}function Kd(e){return{id:`workshop-close`,...Vu.workshopClose,enter:({context:e})=>{Sd(e,`workshop`,461842,725788,.014),Cd(e)},update:({context:e,time:t,localTime:n,progress:r})=>{let i=n,a=e.workshop;a.update(t),a.setRodCount(Math.min(36,Math.floor(36*V(t,158.2,173)))),a.showSpecialTool(t>=176.15);let o=a.zhang;o.root.position.set(1.99,0,1.1),o.root.rotation.y=-1.22;let s=Uc(i,10,13.4,.5,.5);J(o,{hips:[.12+s*.08,.16,0],neck:[.24+s*.04,-.12,0],armR:[-.82-s*(.12+.06*Math.sin(i*4.2)),.2,.14],armL:[-.32-s*.1,.14,-.12],legR:[-.04,0,.04],legL:[.03,0,-.04],lift:Math.sin(i*1.6)*.03});let c=U(V(i,0,5)),l=e=>-.54+.84*(e<154.3?.02:e<160.2?.02+.34*Vc((e-154.3)/5.9):e<161?.36:e<166.8?.36+.33*Vc((e-161)/5.8):e<167.44?.69:.69+.28*Vc((e-167.44)/5.46)),u=Y([-1.12,1.8,1.06],[-.66,1.7,.88],c),d=[l(t)-.05,1.43,-.84],f=[1.78,1.66,2.46],p=[1.06,.99,1.3],m=[1.5,1.51,2.22],h=[1.04,.94,1.25],g,_,v=32;if(i<5)g=u,_=d,v=31+c*1.2;else if(i<10){let e=U(V(i,5,10));g=Y([-.66,1.7,.88],f,e),_=Y([l(169)-.05,1.43,-.84],p,e),v=B(32.2,32.4,e)}else{let e=U(V(i,10,14));g=Y(f,m,e),_=Y(p,h,e),v=B(32.2,31,e)}g[1]+=Math.sin(n*.5)*.012,xd(e.camera,v,g,_),e.overlay.setFade(0),wd(e,`workshopClose`,i,3.8,.45),e.overlay.setTitle(null),e.overlay.updateScope(null)}}}function qd(e){return{id:`basement-assemble`,...Vu.basementAssemble,enter:({context:e})=>{Sd(e,`basement`,460036,854278,.02),Cd(e);let t=e.basement;t.setBundle({open:0,holes:0,embedded:!1,fragments:!1}),t.knifeAnim.visible=!1,t.pistol.group.visible=!1,t.zhang.root.position.set(-.1,0,-.44),t.zhang.root.rotation.y=Math.PI-.12},update:({context:e,time:t,localTime:n,progress:r})=>{let i=n,a=e.basement;a.update(t),a.setBundle({open:0,holes:0,embedded:!1,fragments:!1}),a.pistol.group.visible=!1,a.spareMag.visible=i<1.4||i>22.2;let o=a.zhang;o.root.position.set(-.1+Math.sin(i*.6)*.025,0,-.44),o.root.rotation.y=Math.PI-.12+.06*Math.sin(i*.35);let s=Math.sin(i*2.6)*.06,c=Math.sin(i*2.1+1.3)*.07,l=H(V(i,21,23.2));J(o,{hips:[.32-l*.1,-.12+.05*Math.sin(i*.5),0],neck:[.26+s*.25,-.16+Math.sin(i*.4)*.08,0],armR:[-1.02+s,.34+c*.5+l*.2,.14],armL:[-.88+c,-.16+s*.4,-.2],legR:[-.05,0,.07],legL:[.04,0,-.07],lift:-.1+Math.sin(i*1.8)*.03});let u=U(r),d=Y([-1.75,1.43,.12],[-1.28,1.48,.38],u);d[1]+=Math.sin(n*.55)*.015,d[0]+=Math.sin(n*.4)*.02;let f=Y([-.92,1,-1.58],[-.88,1,-1.56],u);xd(e.camera,30+u*1.5,d,f),e.overlay.setFade(1-H(V(n,0,.75))),wd(e,`basementAssemble`,i,4.6,.5),e.overlay.setTitle(null),e.overlay.updateScope(null)}}}function Jd(e){let t=[210.6,212.5,214.4,216.3];return{id:`basement-test`,...Vu.basementTest,enter:({context:e})=>{Sd(e,`basement`,460036,854278,.02),Cd(e);let t=e.basement;t.zhang.root.position.set(-.62,0,.32),t.zhang.root.rotation.y=2.34,t.pistol.group.visible=!0,t.pistol.scope.visible=!1,t.flashLight.intensity=0,t.spareMag.visible=!1,t.knifeAnim.visible=!1},update:({context:e,time:n,localTime:r})=>{let i=r,a=e.basement,o=a.zhang;a.update(n);let s=0;for(let e of t)n>=e-.02&&s++;n>=216.56&&(s=5),a.setBundle({open:0,holes:s,embedded:!1,fragments:!1}),o.root.position.set(-.62,0,.32),o.root.rotation.y=2.34;let c={hips:[.06,-.05,0],neck:[.2,.08,0],armR:[-1.15,.12,.1],armL:[-1.26,-.34,-.44],legR:[-.04,0,.06],legL:[.04,0,-.06],lift:0},l={hips:[.02,-.06,0],neck:[.1,.02,0],armR:[-1.515,.02,.09],armL:[-1.43,.24,-.22],legR:[-.08,0,.07],legL:[.06,0,-.07],lift:0},u=Ed(i,[[0,c],[1.35,c],[1.75,{...c,armL:[-1.32,-.38,-.28],armR:[-1.1,.12,.12],neck:[.22,.05,0]}],[2.15,c],[2.45,{...c,armL:[-1.05,-.42,-.42],armR:[-1.12,.04,.15],neck:[.18,.02,0]}],[2.8,{...c,armL:[-1.3,-.36,-.24],armR:[-1.08,.08,.12]}],[3.25,c],[4.7,c],[6.3,l],[8.6,l],[14.3,l],[15.9,{...l,armR:[-1.43,.03,.1],armL:[-1.31,.24,-.22],neck:[.13,.02,0]}],[18,{...l,armR:[-1.38,.03,.1],armL:[-1.24,.22,-.2],neck:[.15,.02,0]}]]),d=0;for(let e of t)n>=e&&(d=Math.max(d,Math.exp(-(n-e)*20)*(1-Math.exp(-(n-e)*220))));d>.002&&(u={...u,hips:[(u.hips?.[0]??0)-d*.05,u.hips?.[1]??0,u.hips?.[2]??0],neck:[(u.neck?.[0]??0)-d*.05,u.neck?.[1]??0,u.neck?.[2]??0],armR:[(u.armR?.[0]??0)-d*.09,u.armR?.[1]??0,u.armR?.[2]??0],armL:[(u.armL?.[0]??0)-d*.07,u.armL?.[1]??0,u.armL?.[2]??0]}),J(o,u);let f=0,p=0;t.forEach((e,t)=>{let r=Wc(n,e+.012,.01,.085);r>f&&(f=r,p=t+1)});let m=.82+.18*Math.sin(n*173)*Math.sin(n*47);Tu(a.pistol,f*m,p),a.group.updateMatrixWorld(!0);let h=a.pistol.group.localToWorld(new N().copy(a.pistol.muzzle));a.flashLight.position.set(h.x,h.y+.05,h.z),a.flashLight.intensity=f*m*18;let g=Kc(i,[[0,2.28],[6.8,2.24],[18,2.16]]),_=Kc(i,[[0,1.52],[6.8,1.47],[18,1.43]]),v=Kc(i,[[0,1.62],[6.8,1.5],[18,1.34]]),y=Kc(i,[[0,.18],[6.8,.26],[18,.32]]),b=Kc(i,[[0,1.24],[6.8,1.22],[18,1.2]]),x=Kc(i,[[0,-1],[6.8,-1.06],[18,-1.1]]),S=Kc(i,[[0,41],[6.8,40],[18,38.5]]),C=t.reduce((e,t)=>e+(n>=t?Math.exp(-(n-t)*14):0),0),w=[g+Math.sin(r*.7)*.01+Math.sin(n*67)*.018*C,_+Math.cos(r*.6)*.01+Math.sin(n*53+1)*.014*C,v],T=[y,b+Math.sin(n*59)*.013*C,x];xd(e.camera,S,w,T),e.overlay.setFade(0),wd(e,`basementTest`,i,4.2,.45),e.overlay.setTitle(null),e.overlay.updateScope(null)}}}function Yd(e){let t=[6.1,6.45,6.8,7.15];return{id:`basement-aftermath`,...Vu.basementAftermath,enter:({context:e})=>{Sd(e,`basement`,460036,854278,.02),Cd(e);let t=e.basement;t.pistol.group.visible=!1,t.spareMag.visible=!1,t.zhang.root.position.set(.02,0,.42),t.zhang.root.rotation.y=2.45,t.flashLight.intensity=0},update:({context:e,time:n,localTime:r,progress:i})=>{let a=r,o=e.basement;o.update(n),o.pistol.group.visible=!1,o.spareMag.visible=!1;let s=H(V(a,3.2,4.9));o.setBundle({open:s,holes:5,embedded:!0,fragments:!1}),o.embeddedRods.forEach((e,n)=>{e.visible=s>.2&&a<t[n]});let c=Hc(V(a,7.35,7.8));o.fragmentsGroup.visible=a>=7.35,o.fragmentsGroup.scale.setScalar(.35+.65*c);let l=o.knifeAnim;if(l.visible=a>5.25&&a<8.05,l.visible){let e=Kc(a,[[5.25,.72],[6.1,1.12],[6.8,1.18],[7.3,1.28],[7.6,.95],[8.05,.72]]),t=Kc(a,[[5.25,1.32],[6.1,1.23],[6.8,1.16],[7.3,1.17],[7.6,1.28],[8.05,1.32]]),n=Kc(a,[[5.25,-1.3],[6.1,-1.62],[6.8,-1.68],[7.3,-1.68],[7.6,-1.46],[8.05,-1.28]]);l.position.set(e,t,n),l.rotation.set(-.35+.4*Math.sin(a*5.2),.2,-.3+.2*Math.sin(a*6.4))}let u=o.zhang;u.root.position.set(.02,0,.42),u.root.rotation.y=2.45;let d=Ed(a,[[0,{hips:[.16,.08,0],neck:[.22,.04,0],armR:[-1.08,.22,.2],armL:[.08,0,-.1],legR:[-.04,0,.06],legL:[.04,0,-.06],lift:0}],[3,{hips:[.14,.08,0],neck:[.2,.04,0],armR:[-1.02,.2,.2],armL:[.08,0,-.1],legR:[-.04,0,.06],legL:[.04,0,-.06],lift:0}],[5,{hips:[.2,.05,0],neck:[.26,0,0],armR:[-1.15,.22,.16],armL:[.08,0,-.1],legR:[-.04,0,.06],legL:[.04,0,-.06],lift:0}],[6.2,{hips:[.24,.02,0],neck:[.28,-.02,0],armR:[-1.24,.22,.1],armL:[.06,0,-.1],legR:[-.04,0,.06],legL:[.04,0,-.06],lift:0}],[7.3,{hips:[.24,.02,0],neck:[.28,-.02,0],armR:[-1.2,.2,.12],armL:[.06,0,-.1],legR:[-.04,0,.06],legL:[.04,0,-.06],lift:0}],[8.6,{hips:[.12,.06,0],neck:[.2,.02,0],armR:[-.92,.18,.2],armL:[.08,0,-.1],legR:[-.04,0,.06],legL:[.04,0,-.06],lift:0}],[10,{hips:[.05,.05,0],neck:[.14,.04,0],armR:[-.52,.12,.2],armL:[.08,0,-.1],legR:[-.02,0,.05],legL:[.02,0,-.05],lift:0}],[12,{hips:[.03,.04,0],neck:[.1,.05,0],armR:[-.36,.1,.18],armL:[.08,0,-.1],legR:[-.02,0,.05],legL:[.02,0,-.05],lift:0}]]);a>6&&a<7.3&&(d.armR=[(d.armR?.[0]??0)+Math.sin(a*8.5)*.06,d.armR?.[1]??0,d.armR?.[2]??0]),J(u,d);let f=U(i),p=Y([-.04,1.43,-.32],[.36,1.35,-.54],f);p[1]+=Math.sin(r*.5)*.01;let m=Y([1.2,1.12,-1.72],[1.2,1.03,-1.73],f);xd(e.camera,32.5-f*1.8,p,m),e.overlay.setFade(H(V(a,10.55,11.55))),wd(e,`basementAftermath`,a,4,.45),e.overlay.setTitle(null),e.overlay.updateScope(null)}}}var Xd=new N(5.9,5.08,4.8);function Zd(e,t,n,r={}){e.orbit.configureBackdrop({earthPos:nd,earthScale:1,earthRotY:2.15+t*.0034,earthRotZ:.16,sunPos:new N(7.5,n,-58),sunScale:r.sunScale??.92,sunLightPos:[18,7,25],sunColor:16764831,sunIntensity:r.sunIntensity??2.55,fillIntensity:r.fill??1.3,hemiIntensity:.62,sunGlow:!0,rim:r.rim??`off`})}function Qd(e){return{id:`orbit-approach`,...Vu.orbitApproach,enter:({context:e})=>{Sd(e,`orbit`,132106),Cd(e),e.orbit.setMode(`orbit`),e.orbit.resetZhang(Xd,-2.74)},update:({context:e,time:t,localTime:n,progress:r})=>{let i=e.orbit;Zd(e,t,1.8),i.updateEnvironment(t),i.handScope.visible=!1,i.pistol.group.visible=!1,i.pistol.scope.visible=!1,i.gloveProp.visible=!1,i.setZhangGlove(!1),i.firstBase.visible=!1;let a=Hc(V(n,0,2.7)),o=new N(3,1,4.9),s=new N(Math.sin(t*.4)*.05,Math.sin(t*.33)*.05,Math.cos(t*.37)*.04);i.zhangFig.root.position.copy(Xd).addScaledVector(o,1-a).add(s),i.zhangFig.root.rotation.set(0,-2.74+(1-a)*.25,0);let c=Ul(t);c.neck=[.02+Math.sin(t*.5)*.03,-.12+Math.sin(t*.3)*.1,0],c.armR=[-.55+Math.sin(t*.6)*.06,.08,.36],c.armL=[-.38+Math.sin(t*.55+1)*.06,-.05,-.4],J(i.zhangFig,c);let l=.85*(1-H(V(n,1.6,2.7)));Ou(i.zhangRig,l,t);let u=U(r),d=Y([14.2,9.2,26.6],[11.2,8,21.4],u);d[1]+=Math.sin(n*.4)*.04;let f=Y([-3.2,6.3,-15],[-2.75,6.8,-15],u);xd(e.camera,44-u*2.5,d,f),e.overlay.setFade(1-H(V(n,0,.95))),wd(e,`orbitApproach`,n,5.4,.6),e.overlay.setTitle(null),e.overlay.updateScope(null)}}}function $d(e){return{id:`waiting`,...Vu.waiting,enter:({context:e})=>{Sd(e,`orbit`,132106),Cd(e),e.orbit.setMode(`orbit`),e.orbit.resetZhang(Xd,-2.74)},update:({context:e,time:t,localTime:n,progress:r})=>{let i=e.orbit;Zd(e,t,B(3,-3.3,H(V(n,0,13.7)))),i.updateEnvironment(t),i.firstBase.visible=!1,i.pistol.group.visible=!1,i.pistol.scope.visible=!1,i.gloveProp.visible=!1,i.handScope.visible=n>=9.3,i.setZhangGlove(!1);let a=new N(Math.sin(t*.4)*.05,Math.sin(t*.33)*.05,Math.cos(t*.37)*.04);i.zhangFig.root.position.set(6.75,5.08,4.45).add(a);let o=U(V(n,8.7,10.2));i.zhangFig.root.rotation.y=-2.2+.06*Math.sin(n*.22);let s=Ul(t),c={hips:[-.16,.06,.02],neck:[.12,.02,.02],armR:[-2,.2,.34],armL:[-.56,-.08,-.42],legR:[-.36+Math.sin(t*.5)*.06,0,.12],legL:[-.2+Math.sin(t*.47+1)*.06,0,-.12],lift:Math.sin(t*.5)*.25},l=Vl({...s,armR:[-.55+Math.sin(t*.6)*.05,.08,.36],armL:[-.36+Math.sin(t*.55+1)*.05,-.05,-.4]},c,o);o>.6&&(l.neck=[(l.neck?.[0]??0)+Math.sin(n*1.6)*.015,(l.neck?.[1]??0)+Math.sin(n*.9)*.05,0]),J(i.zhangFig,l),Ou(i.zhangRig,0,t);let u=U(V(n,4.6,13.3)),d=Y([8.9,6.45,12.6],[7.2,6.35,9.9],u);d[1]+=Math.sin(n*.45)*.025;let f=Y([-1.7,6.35,-11],[-1.1,6.3,-10.4],u);xd(e.camera,42-u*5.5,d,f),e.overlay.setFade(0),wd(e,`waiting`,n,4.3,.45),e.overlay.setTitle(null),e.overlay.updateScope(null)}}}function ef(e,t){return e.orbit.targetPoints[t].clone().add(new N(0,.18,.16))}function tf(e){return{id:`lineup`,...Vu.lineup,enter:({context:e})=>{Sd(e,`orbit`,132106),Cd(e),e.orbit.setMode(`orbit`),e.orbit.resetZhang(Xd,-2.74)},update:({context:e,time:t,localTime:n})=>{let r=e.orbit;Zd(e,t,-2.45),r.updateEnvironment(t),r.handScope.visible=!1,r.pistol.group.visible=!1,r.gloveProp.visible=!1,r.firstBase.visible=!1,r.zhangFig.root.position.copy(Xd),J(r.zhangFig,Ul(t));let i=[.05*Math.sin(n*.4),6.36+.02*Math.sin(n*.33),10.4-n*.028],a=[-2.05+n*.02,6.6,-10];xd(e.camera,24.5,i,a);let o=r.hatchOpenAmount(t),s=Math.max(0,Math.min(30,Math.floor((t-263.9)/.052)+1)),c={world:new N(-7.82,7.52,-27),camera:e.camera,label:`气闸 03`,sub:o>.6?`OPEN`:`SEALED`,locked:!0,flash:o>.5&&o<.85,scale:1.7};e.overlay.updateScope({visible:!0,mode:`光学瞄具 // ×8.0`,sub:`黄河站 · 气闸舱 03`,state:o>.05?`OBSERVE / BREACH`:`OBSERVE`,clock:`T+00:${String(Math.floor(t-258)).padStart(2,`0`)}`,extra:`面罩透明 ${s} / 30 · 真空`,timer:``,timerLabel:o>.05?`气闸开启`:`等待出舱`,brackets:n<4.7?[c]:[],status:`同步轨道 · 光学观测 · 静默`}),e.overlay.setFade(1-H(V(n,0,.4))),e.overlay.setTitle(null),e.overlay.setLocation(``,0)}}}function nf(e){return{id:`targets`,...Vu.targets,enter:({context:e})=>{Sd(e,`orbit`,132106),Cd(e),e.orbit.setMode(`orbit`),e.orbit.resetZhang(Xd,-2.74)},update:({context:e,time:t,localTime:n,progress:r})=>{let i=e.orbit;Zd(e,t,-2.85),i.updateEnvironment(t),i.handScope.visible=!1,i.pistol.group.visible=!1,i.gloveProp.visible=!1,i.firstBase.visible=!1,i.zhangFig.root.position.copy(Xd),J(i.zhangFig,Ul(t));let a=U(r),o=[0,6.32,10.3-a*.75];xd(e.camera,19.7-a*.7,o,[0,5.9,-8.85]);let s=[7.9,8.35,8.8],c=s.map(e=>n>=e),l=c.filter(Boolean).length,u=[0,1,2].map(t=>({world:ef(e,t),camera:e.camera,label:`目标 0${t+1}`,sub:n>=s[t]?`已锁定 · 5.0 km`:``,visible:c[t],locked:!0,flash:n>=s[t]&&n<s[t]+.22,scale:1.72}));e.overlay.updateScope({visible:!0,mode:`光学瞄具 // ×8.0`,sub:`黄河站 · 合影队列`,state:n<7.85?`ANALYZE`:n<8.8?`TRACKING`:`TARGET LOCK`,clock:`T+00:10`,extra:`目标识别：${l} / 3 · 面罩透明`,timer:``,timerLabel:`前排正中`,targets:[0,1,2].map(e=>({label:`目标 0${e+1} · 前排`,status:c[e]?`LOCKED`:`ANALYZE`,locked:c[e]})),brackets:u,status:`同步轨道 · 光学识别 · 静默`}),e.overlay.setFade(0),e.overlay.setTitle(null),e.overlay.setLocation(``,0)}}}function rf(e){let t=new N(5.7,6.24,5.34),n=new N(.24,.16,.28),r=(e,r)=>{let i=e-283.35;return r.copy(t).addScaledVector(n,i).add(new N(Math.sin(i*.8)*.05,Math.sin(i*.6+1)*.04,Math.cos(i*.7)*.04))};return{id:`prep`,...Vu.prep,enter:({context:e})=>{Sd(e,`orbit`,132106),Cd(e),e.orbit.setMode(`orbit`),e.orbit.resetZhang(Xd,.2)},update:({context:e,time:t,localTime:n,progress:i})=>{let a=e.orbit;Zd(e,t,-3.05),a.updateEnvironment(t),a.firstBase.visible=!1;let o=n,s=new N(Math.sin(t*.42)*.03,Math.sin(t*.6)*.03,Math.cos(t*.34)*.025);a.zhangFig.root.position.copy(Xd).add(s);let c=U(V(o,6.1,7.6));a.zhangFig.root.rotation.set(0,B(.2,-.55,c),0);let l=o>=1.35;a.setZhangGlove(l);let u=o>=3.3;if(a.handScope.visible=!u,a.pistol.group.visible=u,a.gloveProp.visible=l,l){r(t,a.gloveProp.position);let e=t-283.35;a.gloveProp.rotation.set(.2+e*.28,.5+e*.34,.3*Math.sin(e*.5))}for(let e of a.spareMags)e.visible=!1;if(u){let e=H(V(o,5.45,5.95));Eu(a.pistol,e,1),e<=.001&&(a.pistol.scope.visible=!0)}else a.pistol.scope.visible=!1;Tu(a.pistol,0,0);let d={hips:[-.02,.02,0],neck:[.1,-.06,0],armR:[-.95,.03,.34],armL:[-.8,.26,-.46],legR:[-.2,0,.12],legL:[-.05,0,-.12],lift:Math.sin(t*.7)*.12},f={hips:[-.03,.05,0],neck:[.14,.1,0],armR:[-.92,.02,.32],armL:[-1.08,.36,-.5],legR:[-.22,0,.12],legL:[-.04,0,-.12],lift:Math.sin(t*.7)*.1},p={hips:[.04,-.12,0],neck:[.16,-.12,0],armR:[.16,-.22,.34],armL:[-.34,.14,-.3],legR:[-.16,0,.1],legL:[-.03,0,-.1],lift:0},m={hips:[-.02,.03,0],neck:[.12,.04,0],armR:[-1.08,-.02,.24],armL:[-.86,.28,-.4],legR:[-.2,0,.12],legL:[-.05,0,-.12],lift:Math.sin(t*.7)*.1},h={hips:[-.02,.03,0],neck:[.13,.06,0],armR:[-1.1,-.02,.24],armL:[-1.22,.38,-.32],legR:[-.2,0,.12],legL:[-.05,0,-.12],lift:Math.sin(t*.7)*.1},g={hips:[-.02,.03,0],neck:[.12,.05,0],armR:[-1.06,-.02,.22],armL:[-.96,.3,-.36],legR:[-.2,0,.12],legL:[-.05,0,-.12],lift:Math.sin(t*.7)*.1},_={hips:[-.04,.01,0],neck:[.03,.03,0],armR:[-1.545,.02,.09],armL:[-1.43,.25,-.23],legR:[-.2,0,.12],legL:[-.06,0,-.12],lift:Math.sin(t*.7)*.1},v=Ed(o,[[0,d],[.85,d],[1.25,f],[1.55,d],[1.8,d],[2.7,p],[3.3,m],[4.4,m],[5.3,h],[5.95,g],[6.15,g],[7.6,_],[8.4,_],[10,_]]);o>.9&&o<1.35&&(v.armL=[(v.armL?.[0]??0)+Math.sin(o*22)*.05,(v.armL?.[1]??0)+Math.sin(o*16)*.06,v.armL?.[2]??0]),o>5.45&&o<5.95&&(v.armL=[(v.armL?.[0]??0)+Math.sin(o*14)*.025,v.armL?.[1]??0,v.armL?.[2]??0]),J(a.zhangFig,v),Ou(a.zhangRig,0,t),a.setAllBulletsVisible(!1);let y=U(i),b=Y([8.95,6.05,10.35],[8.25,5.98,10],y);b[1]+=Math.sin(n*.45)*.02;let x=Y([5.72,5.95,4.82],[5.62,6,4.86],y);xd(e.camera,35.5-y*2,b,x),e.overlay.setFade(0),wd(e,`prep`,n,4.2,.45),e.overlay.setTitle(null),e.overlay.updateScope(null)}}}function af(e){let t=new N;return{id:`fire`,...Vu.fire,enter:({context:e})=>{Sd(e,`orbit`,132106),Cd(e),e.orbit.setMode(`orbit`),e.orbit.resetZhang(Xd,-2.75),e.orbit.setZhangGlove(!0),e.orbit.handScope.visible=!1,e.orbit.pistol.group.visible=!0,e.orbit.pistol.scope.visible=!0,Eu(e.orbit.pistol,1,1),e.orbit.gloveProp.visible=!1;for(let t of e.orbit.spareMags)t.visible=!1},update:({context:e,time:n,localTime:r,progress:i})=>{let a=e.orbit;Zd(e,n,-3.15),a.updateEnvironment(n),a.setZhangGlove(!0),a.handScope.visible=!1,a.pistol.group.visible=!0,a.pistol.scope.visible=!0,Eu(a.pistol,1,1),a.gloveProp.visible=!1,a.firstBase.visible=!1;let o=new N(Math.sin(n*.4)*.035,Math.sin(n*.55)*.04,Math.cos(n*.33)*.03);a.zhangFig.root.position.copy(Xd).add(o),a.zhangFig.root.rotation.set(0,-2.75,0);let s=Td({hips:[-.04,.01,0],neck:[.03,.03,0],armR:[-1.545,.02,.09],armL:[-1.43,.25,-.23],legR:[-.2,0,.12],legL:[-.06,0,-.12],lift:Math.sin(n*.7)*.09}),c=0,l=0,u=1;for(let e of Uu){if(n>=e.time){let t=n-e.time,r=Math.exp(-t*21)*(1-Math.exp(-t*240));r>c&&(c=r,u=e.round+1)}let t=Wc(n,e.time+.012,.008,.075);t>l&&(l=t,u=e.round+1)}c>.002&&(s={...s,hips:[(s.hips?.[0]??0)-c*.035,s.hips?.[1]??0,s.hips?.[2]??0],neck:[(s.neck?.[0]??0)-c*.025,s.neck?.[1]??0,s.neck?.[2]??0],armR:[(s.armR?.[0]??0)-c*.075,s.armR?.[1]??0,s.armR?.[2]??0],armL:[(s.armL?.[0]??0)-c*.065,s.armL?.[1]??0,s.armL?.[2]??0]});let d={hips:[-.02,.05,0],neck:[.12,.06,0],armR:[-1.22,.14,.2],armL:[-1.38,.4,-.34],legR:[-.18,0,.12],legL:[-.06,0,-.12],lift:0},f={hips:[-.02,.05,0],neck:[.12,.04,0],armR:[-1.14,.1,.22],armL:[-1.08,.34,-.14],legR:[-.18,0,.12],legL:[-.06,0,-.12],lift:0};for(let e=0;e<Wu.length;e++){let t=Wu[e]-.04,r=V(n,t,t+.92);if(r>0&&r<1){let i=Math.sin(Math.PI*r);s=Vl(s,r<.5?d:f,H(i));let o=a.spareMags[e],c=n-t;o.visible=c>=0&&c<1.55,o.visible&&(o.position.set(5.62-c*.32,6.18-c*.42-c*c*.12,5.22+c*.34),o.rotation.set(c*2.4,c*1.5,c*3.1))}else if(a.spareMags[e]){let r=n-(t+.92);if(r>0&&r<.7){let t=a.spareMags[e];t.visible=!0,t.position.set(5.62-r*.32,6.18-r*.42-r*r*.12,5.22+r*.34),t.rotation.set(r*2.4+2,r*1.5+1,r*3.1+1)}else a.spareMags[e].visible=!1}}J(a.zhangFig,s),Ou(a.zhangRig,0,n);let p=l*(.86+.14*Math.sin(n*177)*Math.sin(n*43));Tu(a.pistol,p,u);let m=a.getZhangMuzzleWorld(t);a.updateBullets(n,m);let h=U(i),g=Y([10.25,6.68,7.95],[9.45,6.5,7.35],h),_=c*.012;g[0]+=Math.sin(r*.55)*.014+_*Math.sin(n*73),g[1]+=Math.cos(r*.6)*.014+_*Math.sin(n*61+1);let v=Y([.75,6.1,-4.8],[.35,6.1,-4.9],h);v[1]+=_*.7*Math.sin(n*67),xd(e.camera,38-h*1.5,g,v),e.overlay.setFade(0),wd(e,`fire`,r,4,.4),e.overlay.setTitle(null),e.overlay.updateScope(null)}}}function of(e){let t=new N(5.5,6.4,3.9);return{id:`flight`,...Vu.flight,enter:({context:e})=>{Sd(e,`orbit`,132106),Cd(e),e.orbit.setMode(`orbit`),e.orbit.resetZhang(Xd,-2.75),e.orbit.setZhangGlove(!0),e.orbit.pistol.group.visible=!0,e.orbit.pistol.scope.visible=!0,Eu(e.orbit.pistol,1,1),e.orbit.firstBase.visible=!1},update:({context:e,time:n,localTime:r,progress:i})=>{let a=e.orbit;Zd(e,n,-3.3),a.updateEnvironment(n),a.gloveProp.visible=!1,a.handScope.visible=!1,a.firstBase.visible=!1,a.zhangFig.root.position.copy(Xd),a.zhangFig.root.rotation.set(0,-2.75,0),J(a.zhangFig,{hips:[-.04,.01,0],neck:[.03,.03,0],armR:[-1.545,.02,.09],armL:[-1.43,.25,-.23],legR:[-.2,0,.12],legL:[-.06,0,-.12],lift:0}),Tu(a.pistol,0,0),a.updateBullets(n,t);let o=U(i),s=[0,6.32,10.3-o*.75];xd(e.camera,19.4-o*.6,s,[0,5.9,-8.85]);let c=Math.max(0,313-n),l=c>.55?`INBOUND`:c>.1?`TERMINAL`:`IMPACT`,u=[0,1,2].map(t=>({world:ef(e,t),camera:e.camera,label:`目标 0${t+1}`,sub:`弹着 T-${c.toFixed(1)}s`,visible:!0,locked:!0,flash:c<.45,scale:1.72}));e.overlay.updateScope({visible:!0,mode:`光学瞄具 // ×8.0`,sub:`弹道诸元 · 真空`,state:l,clock:`T+00:10`,extra:`3 目标 · 各 10 发 · 500 m/s`,timer:`T-${c.toFixed(1)} s`,timerLabel:`弹道飞行`,targets:[0,1,2].map(e=>({label:`目标 0${e+1} · 前排`,status:c>.55?`INBOUND`:c>.1?`TERMINAL`:`HIT`,locked:!0})),brackets:u,status:`同步轨道 · 静默跟踪`}),e.overlay.setFade(0),e.overlay.setTitle(null),e.overlay.setLocation(``,0)}}}function sf(e){return{id:`impact`,...Vu.impact,enter:({context:e})=>{Sd(e,`orbit`,132106),Cd(e),e.orbit.setMode(`orbit`),e.orbit.resetZhang(Xd,-2.75),e.orbit.setZhangGlove(!0),e.orbit.handScope.visible=!1,e.orbit.pistol.group.visible=!0,e.orbit.pistol.scope.visible=!0,Eu(e.orbit.pistol,1,1),e.orbit.gloveProp.visible=!1,e.orbit.setAllBulletsVisible(!1)},update:({context:e,time:t,localTime:n,progress:r})=>{let i=n,a=e.orbit;Zd(e,t,-3.25),a.updateEnvironment(t),a.handScope.visible=!1,a.gloveProp.visible=!1,a.firstBase.visible=!1,a.setAllBulletsVisible(!1),Tu(a.pistol,0,0),a.zhangFig.root.position.copy(Xd),a.zhangFig.root.rotation.set(0,-2.75,0);let o=H(V(i,1.4,5.2)),s={hips:[-.04,.01,0],neck:[.03,.03,0],armR:[-1.545+o*.14,.02,.09],armL:[-1.43+o*.3,.25,-.23+o*.08],legR:[-.2,0,.12],legL:[-.06,0,-.12],lift:Math.sin(t*.6)*.08};J(a.zhangFig,s),Ou(a.zhangRig,0,t);let c=Qu.reduce((e,n)=>e+(t>=n?Math.exp(-(t-n)*11):0),0),l=U(V(i,2.4,10.7)),u=[.38+Math.sin(t*.7)*.04+Math.sin(t*71)*.035*c,5.95+Math.sin(t*61+1)*.025*c,1.55-Math.min(i,2.4)*.12],d=[.02,5.82+Math.sin(t*57)*.03*c,-8.9],f=[8.8,8.9,16.2],p=[-4.6,7.5,-23],m=Y(u,f,l),h=Y(d,p,l);xd(e.camera,B(30.5,44,l),m,h),e.overlay.setFade(0),wd(e,`impact`,i,4.2,.35),e.overlay.setTitle(null),e.overlay.updateScope(null)}}}function cf(e){return{id:`coda`,...Vu.coda,enter:({context:e})=>{Sd(e,`orbit`,132106),Cd(e),e.orbit.setMode(`coda`),e.orbit.resetZhang(Xd,-2.75),e.orbit.setZhangGlove(!0),e.orbit.handScope.visible=!1,e.orbit.pistol.group.visible=!0,e.orbit.pistol.scope.visible=!0,Eu(e.orbit.pistol,1,1),e.orbit.gloveProp.visible=!1,e.orbit.setAllBulletsVisible(!1),e.orbit.firstBase.visible=!0,e.orbit.firstBase.position.set(16.5,6.5,-22)},update:({context:e,time:t,localTime:n,progress:r})=>{let i=n,a=e.orbit;Zd(e,t,-3.45,{rim:`coda`,sunIntensity:2.95,fill:.68,sunScale:.9}),a.updateEnvironment(t),a.handScope.visible=!1,a.gloveProp.visible=!1,a.pistol.group.visible=!0,a.pistol.scope.visible=!0,Eu(a.pistol,1,1),a.setAllBulletsVisible(!1),a.firstBase.visible=!0,a.firstBase.position.set(16.5,6.5,-22);let o=B(-2.75,-4.16,U(V(i,1.3,3))),s=U(V(i,3.5,9.1)),c=new N(Math.sin(t*.35)*.04,Math.sin(t*.45+1)*.04,Math.cos(t*.3)*.035),l=new N(.845,.13,-.52).multiplyScalar(6.4*s);a.zhangFig.root.position.copy(Xd).add(c).add(l),a.zhangFig.root.rotation.set(.04*s,o,0);let u={hips:[-.04,.01,0],neck:[.03,.03,0],armR:[-1.545,.02,.09],armL:[-1.43,.25,-.23],legR:[-.2,0,.12],legL:[-.06,0,-.12],lift:0},d={hips:[-.08,.04,0],neck:[.06,.05,0],armR:[-.62,.1,.26],armL:[-.5,.1,-.38],legR:[-.24,0,.12],legL:[-.1,0,-.12],lift:Math.sin(t*.6)*.2},f={hips:[-.2+Math.sin(t*.5)*.05,Math.sin(t*.31)*.1,.03],neck:[.05+Math.sin(t*.4+1)*.04,.1*Math.sin(t*.33),0],armR:[-.6+Math.sin(t*.62)*.05,.12,.28],armL:[-.5+Math.sin(t*.55+1)*.06,-.08,-.4],legR:[-.3+Math.sin(t*.5)*.07,0,.12],legL:[-.14+Math.sin(t*.47+1.4)*.07,0,-.12],lift:Math.sin(t*.5)*.3},p=Ed(i,[[0,u],[1.4,d],[3.2,f],[14,f]]);J(a.zhangFig,p);let m=Vc(V(i,3.5,4.2))*(1-H(V(i,8.2,9.1)));Ou(a.zhangRig,m,t);let h=U(V(i,1.5,11.6)),g=Y([7.9,6.25,10.8],[11.2,7.4,15.8],h);g[1]+=Math.sin(i*.4)*.03;let _=Y([2.3,5.88,-2.2],[4.2,5.55,-6.2],h);xd(e.camera,39+h*4.5,g,_),e.overlay.setFade(H(V(i,12.55,13.75))),wd(e,`coda`,i,4.2,.6),e.overlay.setTitle(null),e.overlay.updateScope(null)}}}function lf(e){return{id:`credits`,...Vu.credits,enter:({context:e})=>{Sd(e,`orbit`,132106),Cd(e),e.orbit.setMode(`credits`)},update:({context:e,time:t,localTime:n,progress:r})=>{xd(e.camera,40,[0,0,12],[0,0,0]),e.orbit.stars.rotation.y=t*.0035,e.orbit.starsBright.rotation.y=t*.005,e.orbit.updateEnvironment(t),e.overlay.setFade(0),e.overlay.setLocation(``,0),e.overlay.setTitle(null),e.overlay.updateScope(null);let i=H(V(n,.1,1.1));e.overlay.setCredits(i,r)}}}function uf(e){return[Md(e),Nd(e),Pd(e),Fd(e),Id(e),Ld(e),Rd(e),zd(e),Bd(e),Vd(e),Hd(e),Ud(e),Wd(e),Gd(e),Kd(e),qd(e),Jd(e),Yd(e),Qd(e),$d(e),tf(e),nf(e),rf(e),af(e),of(e),sf(e),cf(e),lf(e)]}var df=[{id:`v01`,kind:`narration`,speaker:`旁白`,text:`危机纪元，人类仰望星空；旧城深处，有人守着一个只装得下石头的小世界。`,delivery:`低沉、缓慢，带一点尘埃落定的温度`,start:8.8,end:15.6},{id:`v02`,kind:`dialogue`,speaker:`收藏者`,text:`您是军人吧？现在的军人已经不太像军人了，可您，我一眼就能看出来。`,delivery:`热情、爽朗，尾音带着笑意`,start:18,end:25.5},{id:`v03`,kind:`dialogue`,speaker:`章北海`,text:`您也曾经是军人。`,delivery:`平静、笃定，不紧不慢`,start:28,end:30.4},{id:`v04`,kind:`dialogue`,speaker:`收藏者`,text:`好眼力。大半辈子，都在总参测绘局。`,delivery:`被说中心事，爽快承认，带点自豪`,start:30.9,end:35.7},{id:`v05`,kind:`dialogue`,speaker:`章北海`,text:`怎么会对陨石感兴趣呢？`,delivery:`随和地询问，目光在藏品间游移`,start:36.6,end:39.2},{id:`v06`,kind:`dialogue`,speaker:`收藏者`,text:`十多年前，我随考察队穿越南极，在雪下面找陨石。`,delivery:`陷入回忆，语速放缓，神情发亮`,start:40,end:44.8},{id:`v07`,kind:`dialogue`,speaker:`收藏者`,text:`每拿到一块，都像去了一个新的外星世界。`,delivery:`轻柔、陶醉，像在说一个只有自己懂的梦`,start:45.4,end:49.4},{id:`v08`,kind:`dialogue`,speaker:`章北海`,text:`地球本来就是一块大陨石。脚下的石头，手里的茶杯，都是陨石。`,delivery:`理性、冷静，带一丝不易察觉的试探与幽默`,start:50.2,end:56.2},{id:`v09`,kind:`dialogue`,speaker:`收藏者`,text:`呵呵，你很精明，已经学会砍价了。不过，我还是相信自个儿的感觉。`,delivery:`开怀大笑后认真起来，最后一句落在心口`,start:57.6,end:64.1},{id:`v10`,kind:`dialogue`,speaker:`章北海`,text:`我需要三块铁陨石。比重大，冲击下不易碎，还要容易加工。`,delivery:`语气平稳，像在陈述一份再普通不过的采购清单`,start:65.6,end:71.2},{id:`v11`,kind:`dialogue`,speaker:`收藏者`,text:`明白了。要雕刻是吧？`,delivery:`恍然，带着手艺人接到活儿的轻快`,start:71.9,end:74.3},{id:`v12`,kind:`dialogue`,speaker:`章北海`,text:`算是吧。最好能用车床加工。`,delivery:`极短暂的停顿，随即平稳作答`,start:74.9,end:77.7},{id:`v13`,kind:`dialogue`,speaker:`收藏者`,text:`那就是铁陨石了。铁和镍，比重八克多，车床加工没问题。`,delivery:`行家口吻，越说越起劲`,start:78.2,end:83.4},{id:`v14`,kind:`dialogue`,speaker:`收藏者`,text:`这样大小的三块……每块六万。三块，十八万。`,delivery:`试探着报价，尾音微微上扬`,start:84.2,end:89.2},{id:`v15`,kind:`dialogue`,speaker:`章北海`,text:`给个账号吧。`,delivery:`没有半点犹豫，平静得近乎冷淡`,start:89.8,end:91.8},{id:`v16`,kind:`dialogue`,speaker:`收藏者`,text:`现在行情跌了，其实……我是准备你还价的。`,delivery:`尴尬地笑，声音渐低，带着老实人的局促`,start:92.2,end:96},{id:`v17`,kind:`dialogue`,speaker:`章北海`,text:`不。就这个价。`,delivery:`坚决地打断，没有商量的余地`,start:96.2,end:98.2},{id:`v18`,kind:`dialogue`,speaker:`章北海`,text:`就算……表示我对要送的人的尊重吧。`,delivery:`放慢，一字一句；说到“要送的人”时目光微沉`,start:98.4,end:103.2},{id:`v19`,kind:`narration`,speaker:`旁白`,text:`太空电梯与可控核聚变，让世界欢呼。可冷静的人知道，这才刚到海岸边——连造船的船坞，都还没搭起来。`,delivery:`冷静、克制，不渲染欢呼，落在“船坞”二字上`,start:104,end:112.6},{id:`v20`,kind:`dialogue`,speaker:`常伟思`,text:`技术准备，也许要一个世纪；生活水平，可能倒退一个世纪。`,delivery:`苍老、沉稳，每个字都很重`,start:123.2,end:128.2},{id:`v21`,kind:`dialogue`,speaker:`章北海`,text:`所以，最大的挑战在未来。我请求：特遣队军官冬眠前，至少在太空实习一年。`,delivery:`清晰、有条理，说到“我请求”时略微前倾`,start:128.8,end:135.2},{id:`v22`,kind:`dialogue`,speaker:`章北海`,text:`上级不希望我们在那时，成为不能出海的舰队政委吧？`,delivery:`难得的轻松语气，尾音带一点极淡的笑意`,start:135.7,end:140.2},{id:`v23`,kind:`dialogue`,speaker:`常伟思`,text:`批准。一个月后出发。`,delivery:`干脆利落，一锤定音`,start:141,end:143.2},{id:`v24`,kind:`narration`,speaker:`旁白`,text:`一个月后，他将带三十名同志进入太空。出发前，他还有一件事要亲手完成。`,delivery:`平静叙述，最后一句留出悬念`,start:143.7,end:149.7},{id:`v25`,kind:`narration`,speaker:`旁白`,text:`三块铁陨石被送上数控机床，切成三十六根铅笔粗细的圆柱，再截成三十六段。`,delivery:`克制、精确，像在记录一道工序`,start:151.6,end:159.4},{id:`v26`,kind:`narration`,speaker:`旁白`,text:`他切得很慢，很小心，碎屑也要收好。最后，连那把特制刀具，也拆了下来。`,delivery:`压低声音，后半句更慢`,start:165,end:173},{id:`v27`,kind:`narration`,speaker:`旁白`,text:`两年前换装的无壳子弹，弹头直接粘在发射药上。取下来，很容易。`,delivery:`冷静的说明，背景里金属轻响不断`,start:180,end:187.2},{id:`v28`,kind:`narration`,speaker:`旁白`,text:`再把陨石段粘上去。胶，是修补太空舱表皮的胶，扛得住太空里最剧烈的冷热交替。`,delivery:`平稳，最后半句稍稍加重`,start:190,end:198.6},{id:`v29`,kind:`narration`,speaker:`旁白`,text:`四发压进弹夹，推入枪膛。墙角那块布包，裹着生牛肉——布料，是航天服的夹层材料。`,delivery:`越来越轻，像屏住了呼吸`,start:202.4,end:210},{id:`v30`,kind:`narration`,speaker:`旁白`,text:`五个弹洞，布没有撕裂——陨石出膛时没有碎。四段圆柱，在牛肉里碎成了他掌心的碎石。`,delivery:`在耳鸣般的余响里低声说出，带着一丝寒意`,start:221,end:228.6},{id:`v31`,kind:`narration`,speaker:`旁白`,text:`同步轨道。黄河站，五公里外。章北海留下定位单元，只身飘进会议结束前的寂静。`,delivery:`极轻、空旷，每个停顿都留给宇宙`,start:232.8,end:240},{id:`v32`,kind:`narration`,speaker:`旁白`,text:`他在等日落。按照惯例，会议结束后，全体与会者要出舱，拍一张合影。`,delivery:`平铺直叙，却让人隐隐不安`,start:245,end:251.5},{id:`v33`,kind:`narration`,speaker:`旁白`,text:`为了露出脸，他们要把面罩调成透明。前排的人，得一直等摄影师。`,delivery:`更轻，几乎像一句叹息`,start:252.3,end:257.8},{id:`v34`,kind:`radio`,speaker:`摄影师（无线电）`,text:`前排靠紧，面罩调透明——大家别动！`,delivery:`无线电滤波后的高声指挥，带轻微回声与电流杂音`,start:260.5,end:264.5},{id:`v35`,kind:`radio`,speaker:`摄影师（无线电）`,text:`等推进器的白雾散了，我再按快门。`,delivery:`无线电里的自言自语，松弛下来`,start:266.2,end:270.2},{id:`v36`,kind:`monologue`,speaker:`章北海（内心）`,text:`他们曾如履薄冰，开启了太空时代。可那段经历，也锁死了通往恒星际的路。`,delivery:`贴近、低缓的内心独白，不带愤怒，只有结论`,start:272.8,end:279.2},{id:`v37`,kind:`monologue`,speaker:`章北海（内心）`,text:`必须消灭他们。`,delivery:`极轻，却像扣下扳机前的一声金属轻响`,start:279.8,end:281.8},{id:`v38`,kind:`monologue`,speaker:`章北海（内心）`,text:`十秒。`,delivery:`气声，几乎听不见；随后只剩呼吸`,start:303.8,end:305.4},{id:`v39`,kind:`radio`,speaker:`合影者（无线电）`,text:`陨石雨！！`,delivery:`无线电里失真、撕裂的惊呼，背景有警报与噪音`,start:314.1,end:315.7},{id:`v40`,kind:`radio`,speaker:`无线电`,text:`有人中弹！回舱——快回舱！`,delivery:`另一个声音，急促、命令式，随后被静噪吞没`,start:316.3,end:319.2},{id:`v41`,kind:`monologue`,speaker:`章北海（内心）`,text:`三个人的死，不能保证无辐射推进成为主流。但他做了自己能做的。`,delivery:`平静、空寂，像在替自己做一个冷静的结案陈词`,start:325.6,end:331.4},{id:`v42`,kind:`monologue`,speaker:`章北海（内心）`,text:`在父亲从冥冥中投下的目光里，他可以安心了。`,delivery:`放轻、放缓，说到“父亲”时几乎只剩气声，最后归于释然`,start:332.2,end:336.6}],ff=[],pf=0;function X(e,t,n,r,i,a={}){pf++;let o={id:a.id??`so-${String(pf).padStart(3,`0`)}-${e}`,kind:`sound`,sound:e,group:i,gain:r,sustain:a.sustain??!1,start:Number(t.toFixed(3)),end:Number(n.toFixed(3))};ff.push(o)}X(`score-cosmos`,0,8,.9,`music`,{sustain:!0}),X(`score-warm`,16,98,.62,`music`,{sustain:!0}),X(`score-dawn`,98,150,.72,`music`,{sustain:!0}),X(`score-craft`,150,202,.55,`music`,{sustain:!0}),X(`score-basement`,202,232,.6,`music`,{sustain:!0}),X(`score-orbit`,232,324,.68,`music`,{sustain:!0}),X(`score-impact-swell`,313,321.5,.62,`music`),X(`score-coda`,324,338,.82,`music`,{sustain:!0}),X(`score-credits`,338,348,.8,`music`,{sustain:!0}),X(`amb-hutong`,8,16,.85,`amb`,{sustain:!0}),X(`amb-collector`,16,98,.78,`amb`,{sustain:!0}),X(`amb-briefing`,122,140,.7,`amb`,{sustain:!0}),X(`amb-hall`,140,150,.65,`amb`,{sustain:!0}),X(`amb-workshop`,150,178,.72,`amb`,{sustain:!0}),X(`amb-basement`,178,232,.78,`amb`,{sustain:!0}),X(`amb-suit-hum`,232,338,.72,`amb`,{sustain:!0}),X(`amb-suit-breath`,232,324,.62,`amb`,{sustain:!0}),X(`amb-suit-calm`,324,338,.6,`amb`,{sustain:!0}),X(`meteor-whoosh`,1.2,4.6,.55,`sfx`),X(`steps-snow`,9.1,13.1,.5,`foley`),X(`wind-gust`,11.3,14.1,.35,`sfx`),X(`door-creak`,16.45,17.95,.5,`foley`),X(`chair-creak`,18.65,19.45,.42,`foley`),X(`pour`,28.15,30.15,.42,`foley`),X(`ceramic-clink`,30.22,30.68,.4,`foley`),X(`ceramic-clink`,39.55,40,.32,`foley`),X(`footsteps-wood`,42.15,51.5,.34,`foley`),X(`cabinet-slide`,43.05,44.05,.4,`foley`),X(`micro-adjust`,52.55,53.45,.36,`foley`),X(`cloth-rustle`,57.15,57.85,.26,`foley`),X(`cabinet-slide`,66.25,67.25,.44,`foley`),X(`meteor-set`,76,76.9,.6,`foley`),X(`meteor-set`,77.25,78.15,.58,`foley`),X(`meteor-set`,78.5,79.4,.62,`foley`),X(`phone-beep`,89.5,90.1,.52,`foley`),X(`pouch-slide`,95.85,96.55,.4,`foley`),X(`transition-boom`,98,99.85,.55,`sfx`),X(`elevator-cable`,98.2,111.8,.42,`amb`),X(`chime-soft`,101.6,104.2,.35,`sfx`),X(`welding`,112.6,113.5,.36,`sfx`),X(`welding`,114.5,115.15,.38,`sfx`),X(`welding`,116.7,117.85,.4,`sfx`),X(`welding`,119.1,119.75,.34,`sfx`),X(`holo-on`,122.25,123.25,.45,`sfx`),X(`boot-march`,140.8,148.8,.42,`foley`),X(`radio-beep`,141,141.45,.34,`foley`),X(`footsteps-hall`,143.8,149.1,.3,`foley`),X(`door-metal`,150.2,151.1,.45,`foley`),X(`cnc-start`,152,154.8,.6,`sfx`),X(`servo`,153.35,154,.35,`sfx`),X(`cnc-cut`,154.8,160.2,.62,`sfx`),X(`servo`,160.35,161,.35,`sfx`),X(`cnc-cut`,161,166.8,.62,`sfx`),X(`servo`,166.88,167.44,.35,`sfx`),X(`cnc-cut`,167.44,172.9,.6,`sfx`),X(`cnc-stop`,173,175.4,.55,`sfx`),X(`chips`,174.6,176,.5,`foley`),X(`metal-clack`,176.2,176.78,.55,`foley`),X(`door-metal`,176.95,177.75,.38,`foley`),X(`steps-stairs`,178.2,180.45,.52,`foley`),X(`door-metal`,180.4,181.08,.35,`foley`),X(`bullet-work`,181.3,182.4,.55,`foley`),X(`bullet-work`,183.3,184.4,.55,`foley`),X(`bullet-work`,185.5,186.6,.55,`foley`),X(`bullet-work`,187.7,188.8,.55,`foley`),X(`bullet-work`,190.2,191.3,.55,`foley`),X(`bullet-work`,192.4,193.5,.55,`foley`),X(`bullet-work`,194.7,195.8,.55,`foley`),X(`bullet-work`,197,198.1,.55,`foley`),X(`mag-load`,199.6,200.38,.55,`foley`),X(`slide-rack`,200.82,201.55,.55,`foley`),X(`mag-load`,203.55,204.35,.5,`foley`),X(`slide-rack`,204.75,205.5,.55,`foley`),X(`cloth-rustle`,206.35,207.15,.3,`foley`),X(`gunshot-basement`,210.6,212.45,.9,`sfx`),X(`gunshot-basement`,212.5,214.35,.9,`sfx`),X(`gunshot-basement`,214.4,216.25,.9,`sfx`),X(`gunshot-basement`,216.3,218.4,.9,`sfx`),X(`ear-ring`,216.5,220.4,.36,`sfx`),X(`smoke-settle`,217.6,220.4,.35,`sfx`),X(`cloth-rustle`,222,223.8,.5,`foley`),X(`knife-slice`,224.3,225.7,.48,`foley`),X(`fragments-clink`,226.8,228.2,.52,`foley`),X(`bullet-work`,229,230.2,.4,`foley`),X(`switch`,231,231.4,.5,`foley`),X(`door-metal`,231.35,232.05,.36,`foley`),X(`thruster-internal`,232,234.8,.55,`space`),X(`radio-chatter`,236,237.7,.22,`radio`),X(`radio-chatter`,242,243.4,.16,`radio`),X(`gear-click`,253.8,254.8,.35,`space`),X(`radio-chatter`,258,259.2,.2,`radio`),X(`thruster-ghost`,259,261.4,.16,`space`),X(`thruster-ghost`,261.6,264.2,.15,`space`),X(`thruster-ghost`,264.4,266.4,.14,`space`),X(`lock-beep`,279.9,280.25,.4,`space`),X(`lock-beep`,280.35,280.7,.4,`space`),X(`lock-beep`,280.8,281.15,.4,`space`),X(`glove-unseal`,283,283.9,.55,`space`),X(`velcro-soft`,284.15,284.6,.25,`space`),X(`weapon-draw`,285.2,286.05,.45,`space`),X(`scope-magnet`,287.5,288,.5,`space`),X(`suit-rustle`,289.9,291.1,.28,`space`);for(let e of Uu)X(`suit-shot`,e.time,e.time+.26,.62,`space`,{id:`so-shot-${String(e.round+1).padStart(2,`0`)}`});X(`mag-swap`,Wu[0]-.04,Wu[0]+.6,.42,`space`),X(`mag-swap`,Wu[1]-.04,Wu[1]+.6,.42,`space`),X(`heartbeat`,303,313,.66,`space`),X(`breath-hold`,303,313,.44,`space`),X(`impact-thud`,313.12,313.6,.5,`space`),X(`impact-thud`,313.42,313.9,.48,`space`),X(`impact-thud`,313.72,314.2,.5,`space`),X(`impact-thud`,314.02,314.5,.44,`space`),X(`impact-thud`,314.3,314.8,.46,`space`),X(`radio-alarm`,313.8,319.6,.32,`radio`),X(`radio-static`,314,315.9,.3,`radio`),X(`radio-static`,316.15,319.35,.3,`radio`),X(`thruster-ghost`,315.3,318,.2,`space`),X(`thruster-ghost`,318.1,320.8,.22,`space`),X(`thruster-ghost`,320.9,323.6,.2,`space`),X(`thruster-ghost`,321,323.8,.18,`space`),X(`radio-beep`,323.2,323.75,.3,`radio`),X(`ice-chimes`,324.4,331.2,.5,`music`),X(`thruster-internal`,331.2,334.2,.42,`space`);function mf(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}function hf(e){let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function gf(e){return mf(e.cue.id||e.cue.sound||`x`)}var _f=new WeakMap;function vf(e){let t=e.sampleRate,n=Math.floor(t*3),r=e.createBuffer(1,n,t),i=r.getChannelData(0),a=hf(12648430);for(let e=0;e<n;e++)i[e]=a()*2-1;let o=e.createBuffer(1,n,t),s=o.getChannelData(0),c=0;for(let e=0;e<n;e++){let t=a()*2-1;c=(c+.02*t)/1.02,s[e]=c*3.2}return{white:r,brown:o}}function yf(e){let t=_f.get(e);return t||(t=vf(e),_f.set(e,t)),t}function bf(e,t=`white`,n=!0){let r=e.createBufferSource();return r.buffer=yf(e)[t],r.loop=n,r}function xf(e,t,...n){let r=e.createGain();r.gain.value=t;for(let e of n)r.connect(e);return r}function Sf(e,t,...n){let r=e.createGain();r.gain.value=t;for(let e of n)r.connect(e);return r}function Cf(e,t,n,r=1,i=0,...a){let o=e.createBiquadFilter();o.type=t,o.frequency.value=n,o.Q.value=r,o.gain.value=i;for(let e of a)o.connect(e);return o}function wf(...e){for(let t=0;t<e.length-1;t++)e[t].connect(e[t+1])}function Tf(e,t,n,r,i,a,o=1e-4){let s=Math.max(.002,r),c=Math.max(0,i),l=Math.max(.01,a);e.setValueAtTime(o,t),e.linearRampToValueAtTime(Math.max(o,n),t+s),c>0&&e.setValueAtTime(Math.max(o,n),t+s+c),e.exponentialRampToValueAtTime(Math.max(o,o),t+s+c+l)}function Z(e,t,n){let r=e.createOscillator();r.type=n.type??`sine`,r.frequency.setValueAtTime(n.freq,n.t),n.freqEnd!==void 0&&r.frequency.exponentialRampToValueAtTime(Math.max(1,n.freqEnd),n.t+n.dur),n.detune&&(r.detune.value=n.detune);let i=e.createGain(),a=n.attack??.01,o=n.hold??Math.max(0,n.dur-a-(n.decay??.1)),s=n.decay??.1;Tf(i.gain,n.t,n.gain,a,o,s);let c=r;if(n.filter){let t=e.createBiquadFilter();t.type=n.filter.type,t.frequency.value=n.filter.freq,t.Q.value=n.filter.q??.7,c.connect(t),c=t}if(c.connect(i),n.pan!==void 0){let r=e.createStereoPanner();r.pan.value=Math.max(-1,Math.min(1,n.pan)),i.connect(r),r.connect(t)}else i.connect(t);return r.start(n.t),r.stop(n.t+n.dur+.05),r}function Q(e,t,n){let r=bf(e,n.kind??`white`,n.loop??!0),i=n.attack??.005,a=n.decay??Math.max(.02,n.dur-i-(n.hold??0)),o=n.hold??Math.max(0,n.dur-i-a),s=e.createGain();Tf(s.gain,n.t,n.gain,i,o,a);let c=r;if(n.filterType||n.freq){let t=e.createBiquadFilter();t.type=n.filterType??`bandpass`,t.frequency.setValueAtTime(n.freq??1e3,n.t),n.freqEnd!==void 0&&t.frequency.exponentialRampToValueAtTime(Math.max(20,n.freqEnd),n.t+n.dur),t.Q.value=n.q??.8,c.connect(t),c=t}if(c.connect(s),n.pan!==void 0){let r=e.createStereoPanner();r.pan.value=Math.max(-1,Math.min(1,n.pan)),s.connect(r),r.connect(t)}else s.connect(t);let l=n.offset??0;return r.start(n.t,l),n.loop??!0?r.stop(n.t+n.dur+.08):r.stop(n.t+n.dur+.05),r}function Ef(e,t,n,r,i,a=1.2,o=`sine`){Z(e,t,{t:n,dur:a*1.5,type:o,freq:r,gain:i,attack:.004,decay:a}),Z(e,t,{t:n,dur:a*.9,type:o,freq:r*2.01,gain:i*.28,attack:.003,decay:a*.6}),Z(e,t,{t:n,dur:a*.5,type:`sine`,freq:r*3.02,gain:i*.1,attack:.002,decay:a*.4})}var Df=new WeakMap;function Of(e,t){let n=Df.get(e);n||(n=new Map,Df.set(e,n));let r=n.get(t);if(r)return r;let i={small:{dur:1.1,decay:4.4,bright:.55,early:.6},room:{dur:1.8,decay:3.2,bright:.45,early:.5},basement:{dur:2.4,decay:2.4,bright:.34,early:.85},hall:{dur:3.2,decay:2,bright:.5,early:.3},cosmic:{dur:5.2,decay:1.7,bright:.72,early:.1}},a=i[t]??i.room,o=e.sampleRate,s=Math.floor(o*a.dur),c=e.createBuffer(2,s,o),l=hf(mf(t)+7);for(let e=0;e<2;e++){let t=c.getChannelData(e),n=0;for(let e=0;e<s;e++){let r=e/o,i=r/a.dur,s=l()*2-1,c=a.bright*(1-.82*i)+.03;n+=c*(s-n);let u=n*Math.exp(-a.decay*r*2.4);e<o*.035&&(u*=e/(o*.035)),t[e]=u}for(let n of[.011,.019,.027,.039,.053,.071,.097]){let r=Math.floor((n+e*.0023+l()*.004)*o);r<s&&(t[r]+=a.early*(.5+l()*.5)*(e===0?1:.86)*(l()<.5?-1:1))}}return n.set(t,c),c}function kf(e,t,n,r){let i=e.createConvolver();i.buffer=Of(e,n);let a=e.createGain();return a.gain.value=r,i.connect(a),a.connect(t),i}function Af(e,t,n,r,i,a={}){let o=e.createGain();o.gain.value=a.gain??1;let s=e.createBiquadFilter();s.type=`lowpass`,s.frequency.value=i,s.Q.value=a.q??.5,s.connect(o),o.connect(t);let c=[],l=[],u=hf(Math.floor(i*13)+n.length*7);if(n.forEach((t,n)=>{let i=e.createOscillator();i.type=t.type??`sine`,i.frequency.value=t.freq,i.detune.value=t.detune??(u()-.5)*8;let a=e.createGain();a.gain.value=t.gain;let o=e.createOscillator();o.type=`sine`,o.frequency.value=.05+u()*.09;let d=e.createGain();if(d.gain.value=t.gain*(t.drift?t.drift/100:.28),o.connect(d),d.connect(a.gain),o.start(r),l.push(o),t.drift){let n=e.createOscillator();n.frequency.value=.03+u()*.05;let a=e.createGain();a.gain.value=t.drift,n.connect(a),a.connect(i.detune),n.start(r),l.push(n)}if(t.pan!==void 0){let n=e.createStereoPanner();n.pan.value=t.pan,i.connect(a),a.connect(n),n.connect(s)}else i.connect(a),a.connect(s);i.start(r),c.push(i)}),a.lfoRate){let t=e.createOscillator();t.frequency.value=a.lfoRate;let n=e.createGain();n.gain.value=a.lfoDepth??i*.25,t.connect(n),n.connect(s.frequency),t.start(r),l.push(t)}return{oscs:c,lfos:l,out:o}}function jf(e,t,n,r,i=1.2,a=1.2){let o=e.createGain();o.gain.setValueAtTime(1e-4,n),o.gain.linearRampToValueAtTime(1,n+Math.min(i,r*.4));let s=Math.max(a,.15),c=Math.max(n+Math.min(i,r*.4)+.05,n+r-s);return o.gain.setValueAtTime(1,c),o.gain.linearRampToValueAtTime(1e-4,n+r-.04),o.connect(t),o}function $(e){return{stop:()=>{for(let t of e)try{t.stop()}catch{}}}}function Mf(e){return Math.max(.1,e.end-e.start)}function Nf(e,t,n,r){let i=e.createGain();i.gain.value=1,i.connect(t);let a=kf(e,t,n,r);return i.connect(a),i}function Pf(e,t,n,r,i,a,o,s,c,l,u){let d=bf(e,i,!0),f=Cf(e,a,o,s),p=e.createGain();p.gain.value=c,wf(d,f,p,t);let m=e.createOscillator();m.type=`sine`,m.frequency.value=l;let h=e.createGain();return h.gain.value=u,m.connect(h),h.connect(p.gain),d.start(n,0),d.stop(n+r+.3),m.start(n),m.stop(n+r+.3),[d,m]}function Ff(e){e(`score-cosmos`,({audioContext:e,output:t,cue:n})=>{let r=Mf(n),i=e.currentTime+.03,a=Nf(e,jf(e,t,i,r,1.8,1.4),`cosmic`,.55),o=Af(e,a,[{freq:73.42,type:`sine`,gain:.15,drift:5},{freq:110,type:`triangle`,gain:.075,drift:7,pan:-.2},{freq:146.83,type:`sine`,gain:.055,drift:6,pan:.25},{freq:174.61,type:`triangle`,gain:.038,drift:8,pan:-.3},{freq:220,type:`sine`,gain:.034,drift:9,pan:.3},{freq:293.66,type:`sine`,gain:.015,drift:10}],i,720,{lfoRate:.07,lfoDepth:190,gain:.55}),s=[...o.oscs,...o.lfos];return s.push(Q(e,a,{t:i+.5,dur:r-1.8,gain:.05,filterType:`bandpass`,freq:1700,q:.5,attack:2.4,hold:1.2,decay:2.2})),s.push(Z(e,a,{t:i+.7,dur:2.6,type:`sine`,freq:52,freqEnd:34,gain:.26,attack:.5,hold:.2,decay:1.8})),s.push(Z(e,a,{t:i+4.2,dur:2.8,type:`sine`,freq:46,freqEnd:30,gain:.22,attack:.8,hold:.2,decay:1.8})),$(s)}),e(`score-warm`,({audioContext:e,output:t,cue:n})=>{let r=Mf(n),i=e.currentTime+.03,a=Nf(e,jf(e,t,i,r,2.4,2.2),`hall`,.34),o=Af(e,a,[{freq:87.31,type:`triangle`,gain:.1,drift:5},{freq:130.81,type:`sine`,gain:.072,drift:6,pan:-.18},{freq:174.61,type:`triangle`,gain:.045,drift:7,pan:.2},{freq:220,type:`sine`,gain:.058,drift:8,pan:-.25},{freq:261.63,type:`sine`,gain:.03,drift:9,pan:.3},{freq:329.63,type:`sine`,gain:.027,drift:9,pan:-.3},{freq:392,type:`triangle`,gain:.018,drift:12,pan:.12}],i,980,{lfoRate:.045,lfoDepth:230,gain:.5}),s=[...o.oscs,...o.lfos];s.push(Q(e,a,{t:i,dur:r,gain:.012,filterType:`lowpass`,freq:620,q:.4,attack:2,hold:r-5,decay:2}));let c=[523.25,440,349.23,392,659.25,587.33,523.25,440,349.23,523.25,587.33,440,392,523.25,659.25,440],l=3.6,u=0;for(;l<r-2.6;){let t=c[u%c.length],n=Z(e,a,{t:i+l,dur:2.4,type:`sine`,freq:t,gain:.034,attack:.006,hold:.02,decay:1.9,pan:(u%3-1)*.22});s.push(n),Z(e,a,{t:i+l,dur:1.5,type:`sine`,freq:t*2.005,gain:.009,attack:.004,hold:.01,decay:1.2}),u%4==2&&Z(e,a,{t:i+l+.32,dur:2,type:`sine`,freq:c[(u+2)%c.length]/2,gain:.02,attack:.006,hold:.02,decay:1.4}),l+=5.1+u%3*.35,u++}return $(s)}),e(`score-dawn`,({audioContext:e,output:t,cue:n})=>{let r=Mf(n),i=e.currentTime+.03,a=Nf(e,jf(e,t,i,r,2.6,2.2),`hall`,.36),o=Af(e,a,[{freq:73.42,type:`triangle`,gain:.115,drift:5},{freq:110,type:`sine`,gain:.085,drift:6,pan:-.2},{freq:146.83,type:`triangle`,gain:.058,drift:7,pan:.22},{freq:185,type:`sine`,gain:.052,drift:8,pan:-.25},{freq:220,type:`sine`,gain:.05,drift:8,pan:.28},{freq:329.63,type:`sine`,gain:.032,drift:9,pan:-.3},{freq:369.99,type:`triangle`,gain:.026,drift:10,pan:.3},{freq:440,type:`sine`,gain:.018,drift:11}],i,1450,{lfoRate:.055,lfoDepth:430,gain:.5}),s=[...o.oscs,...o.lfos];s.push(Z(e,a,{t:i+6,dur:30,type:`sine`,freq:880,gain:.012,attack:8,hold:10,decay:12,pan:.35})),s.push(Z(e,a,{t:i+12,dur:28,type:`sine`,freq:659.25,gain:.014,attack:7,hold:9,decay:12,pan:-.3}));for(let t=1.4;t<r-2.4;t+=1.5)s.push(Z(e,a,{t:i+t,dur:.9,type:`sine`,freq:73.42,gain:.065,attack:.045,hold:.08,decay:.65})),s.push(Q(e,a,{t:i+t,dur:.16,gain:.018,filterType:`lowpass`,freq:260,attack:.005,hold:.02,decay:.12}));return s.push(Q(e,a,{t:i+7,dur:20,gain:.032,filterType:`bandpass`,freq:520,freqEnd:2200,q:.7,attack:7,hold:4,decay:8})),$(s)}),e(`score-craft`,({audioContext:e,output:t,cue:n})=>{let r=Mf(n),i=e.currentTime+.03,a=Nf(e,jf(e,t,i,r,1.8,1.8),`room`,.3),o=Af(e,a,[{freq:65.41,type:`sine`,gain:.115,drift:5},{freq:98,type:`triangle`,gain:.065,drift:6,pan:-.2},{freq:116.54,type:`triangle`,gain:.04,drift:7,pan:.22},{freq:155.56,type:`sine`,gain:.042,drift:8,pan:-.24},{freq:293.66,type:`sine`,gain:.012,drift:10,pan:.3}],i,540,{lfoRate:.08,lfoDepth:140,gain:.5}),s=[...o.oscs,...o.lfos],c=xf(e,1,a),l=0;for(let t=.9;t<r-1.8;t+=1.15)Q(e,c,{t:i+t,dur:.05,gain:.03,filterType:`bandpass`,freq:l%2?1900:2300,q:4.5,attack:.004,hold:.005,decay:.035}),s.push(Z(e,c,{t:i+t,dur:.14,type:`sine`,freq:112,gain:.02,attack:.005,hold:.01,decay:.1})),l++;return s.push(Q(e,a,{t:i,dur:r,gain:.012,filterType:`lowpass`,freq:500,q:.4,attack:2,hold:r-5,decay:2})),$(s)}),e(`score-basement`,({audioContext:e,output:t,cue:n})=>{let r=Mf(n),i=e.currentTime+.03,a=Nf(e,jf(e,t,i,r,1.5,1.5),`basement`,.38),o=Af(e,a,[{freq:36.71,type:`sine`,gain:.13,drift:4},{freq:73.42,type:`triangle`,gain:.075,drift:6,pan:-.15},{freq:110,type:`sine`,gain:.036,drift:7,pan:.2},{freq:174.61,type:`sine`,gain:.02,drift:8,pan:-.25},{freq:277.18,type:`sine`,gain:.009,drift:10,pan:.3}],i,390,{lfoRate:.06,lfoDepth:95,gain:.5}),s=[...o.oscs,...o.lfos];for(let t=1.2;t<r-1.8;t+=1.65)s.push(Z(e,a,{t:i+t,dur:.5,type:`sine`,freq:52,freqEnd:40,gain:.12,attack:.03,hold:.03,decay:.35})),s.push(Z(e,a,{t:i+t+.17,dur:.45,type:`sine`,freq:46,freqEnd:36,gain:.075,attack:.03,hold:.02,decay:.32}));return s.push(Q(e,a,{t:i,dur:r,gain:.025,filterType:`lowpass`,freq:240,q:.5,attack:1.5,hold:r-4,decay:1.8})),$(s)}),e(`score-orbit`,({audioContext:e,output:t,cue:n})=>{let r=Mf(n),i=e.currentTime+.03,a=Nf(e,jf(e,t,i,r,2.8,2.6),`cosmic`,.58),o=Af(e,a,[{freq:73.42,type:`sine`,gain:.115,drift:5},{freq:110,type:`triangle`,gain:.082,drift:6,pan:-.22},{freq:146.83,type:`sine`,gain:.05,drift:7,pan:.24},{freq:164.81,type:`triangle`,gain:.04,drift:8,pan:-.26},{freq:185,type:`sine`,gain:.034,drift:9,pan:.26},{freq:220,type:`sine`,gain:.046,drift:8,pan:-.3},{freq:329.63,type:`sine`,gain:.03,drift:10,pan:.32},{freq:369.99,type:`triangle`,gain:.022,drift:11,pan:-.32},{freq:440,type:`sine`,gain:.014,drift:12,pan:.16}],i,1500,{lfoRate:.035,lfoDepth:520,gain:.48}),s=[...o.oscs,...o.lfos];return s.push(Z(e,a,{t:i+5,dur:44,type:`sine`,freq:880,gain:.011,attack:12,hold:8,decay:20,pan:.35})),s.push(Z(e,a,{t:i+30,dur:42,type:`sine`,freq:1174.66,gain:.008,attack:12,hold:8,decay:18,pan:-.35})),s.push(Z(e,a,{t:i+52,dur:36,type:`sine`,freq:659.25,gain:.012,attack:10,hold:8,decay:15,pan:.25})),s.push(Z(e,a,{t:i+2,dur:52,type:`sine`,freq:36.71,gain:.18,attack:12,hold:14,decay:22})),s.push(Z(e,a,{t:i+60,dur:30,type:`sine`,freq:36.71,gain:.14,attack:8,hold:6,decay:14})),s.push(Q(e,a,{t:i,dur:r,gain:.018,filterType:`bandpass`,freq:950,q:.45,attack:3,hold:r-7,decay:3})),$(s)}),e(`score-impact-swell`,({audioContext:e,output:t,cue:n})=>{let r=Mf(n),i=e.currentTime+.03,a=Nf(e,jf(e,t,i,r,.25,2.2),`cosmic`,.6),o=Af(e,a,[{freq:36.71,type:`sine`,gain:.22},{freq:73.42,type:`triangle`,gain:.1,pan:-.2},{freq:110,type:`sine`,gain:.06,pan:.2},{freq:155.56,type:`sine`,gain:.04,pan:-.25},{freq:233.08,type:`triangle`,gain:.025,pan:.25}],i,900,{lfoRate:.2,lfoDepth:420,gain:.6}),s=[...o.oscs,...o.lfos];return s.push(Q(e,a,{t:i,dur:r,gain:.085,filterType:`bandpass`,freq:260,freqEnd:1500,q:.6,attack:.8,hold:1.2,decay:3.4})),s.push(Z(e,a,{t:i,dur:2.2,type:`sine`,freq:58,freqEnd:30,gain:.34,attack:.06,hold:.3,decay:1.8})),$(s)}),e(`score-coda`,({audioContext:e,output:t,cue:n})=>{let r=Mf(n),i=e.currentTime+.03,a=Nf(e,jf(e,t,i,r,2.4,2.3),`cosmic`,.5),o=Af(e,a,[{freq:73.42,type:`sine`,gain:.12,drift:5},{freq:110,type:`triangle`,gain:.085,drift:6,pan:-.2},{freq:146.83,type:`sine`,gain:.05,drift:7,pan:.22},{freq:185,type:`triangle`,gain:.05,drift:8,pan:-.24},{freq:220,type:`sine`,gain:.05,drift:8,pan:.25},{freq:369.99,type:`sine`,gain:.026,drift:9,pan:-.3},{freq:440,type:`sine`,gain:.018,drift:10,pan:.3}],i,1300,{lfoRate:.07,lfoDepth:260,gain:.5}),s=[...o.oscs,...o.lfos];for(let[t,n]of[[.9,587.33],[2.5,440],[4.1,739.99],[5.9,659.25],[7.8,587.33],[9.8,440]])t<r-2.5&&(s.push(Z(e,a,{t:i+t,dur:3.2,type:`sine`,freq:n,gain:.036,attack:.008,hold:.03,decay:2.6,pan:Math.sin(t)*.2})),Z(e,a,{t:i+t,dur:2,type:`sine`,freq:n*2.004,gain:.009,attack:.005,hold:.02,decay:1.5}));return $(s)}),e(`score-credits`,({audioContext:e,output:t,cue:n})=>{let r=Mf(n),i=e.currentTime+.03,a=Nf(e,jf(e,t,i,r,1.6,1.6),`hall`,.42),o=Af(e,a,[{freq:87.31,type:`sine`,gain:.11,drift:5},{freq:130.81,type:`triangle`,gain:.075,drift:6,pan:-.2},{freq:174.61,type:`sine`,gain:.05,drift:7,pan:.2},{freq:220,type:`sine`,gain:.045,drift:8,pan:-.22},{freq:329.63,type:`sine`,gain:.025,drift:9,pan:.24},{freq:392,type:`triangle`,gain:.018,drift:10}],i,1100,{lfoRate:.06,lfoDepth:220,gain:.5}),s=[...o.oscs,...o.lfos],c=[349.23,440,523.25,659.25,523.25];for(let t=0;t<c.length;t++){let n=.7+t*1.55;n<r-1.9&&(Ef(e,a,i+n,c[t],.04,1.8),s.push(Z(e,a,{t:i+n,dur:2.6,type:`sine`,freq:c[t],gain:.022,attack:.006,hold:.02,decay:2})))}return $(s)}),e(`amb-hutong`,({audioContext:e,output:t,cue:n})=>{let r=Mf(n),i=e.currentTime+.03,a=jf(e,t,i,r,1.1,1.1),o=[...Pf(e,a,i,r,`white`,`bandpass`,310,.7,.075,.19,.032),...Pf(e,a,i,r,`white`,`bandpass`,760,.6,.03,.13,.014),...Pf(e,a,i,r,`brown`,`lowpass`,130,.5,.055,.11,.02)];return o.push(Z(e,a,{t:i,dur:r,type:`sine`,freq:61,gain:.02,attack:1.2,hold:r-2.4,decay:1})),o.push(Z(e,a,{t:i,dur:r,type:`sine`,freq:91.5,gain:.01,attack:1.2,hold:r-2.4,decay:1})),Ef(e,a,i+2.3,1318.5,.028,1.6),Ef(e,a,i+5.7,1568,.022,1.8),$(o)}),e(`amb-collector`,({audioContext:e,output:t,cue:n})=>{let r=Mf(n),i=e.currentTime+.03,a=jf(e,t,i,r,1.3,1.1),o=[...Pf(e,a,i,r,`brown`,`lowpass`,165,.6,.05,.09,.015),...Pf(e,a,i,r,`white`,`bandpass`,2800,.7,.0045,.07,.002)];o.push(Z(e,a,{t:i,dur:r,type:`sine`,freq:50,gain:.014,attack:1.5,hold:r-3,decay:1})),o.push(Z(e,a,{t:i,dur:r,type:`sine`,freq:100,gain:.006,attack:1.5,hold:r-3,decay:1}));let s=0;for(let t=.8;t<r-.9;t+=1)Q(e,a,{t:i+t,dur:.045,gain:.036,filterType:`bandpass`,freq:s%2?1750:2250,q:6,attack:.003,hold:.004,decay:.03}),o.push(Z(e,a,{t:i+t,dur:.09,type:`sine`,freq:s%2?580:720,gain:.012,attack:.003,hold:.005,decay:.06})),s++;for(let t of[5.4,16.2,28.7,39.4,52.1,63.8,74.6,80.1])t<r-2&&o.push(Z(e,a,{t:i+t,dur:.55,type:`sawtooth`,freq:92,freqEnd:68,gain:.012,attack:.12,hold:.04,decay:.35,filter:{type:`bandpass`,freq:360,q:5}}));return $(o)}),e(`amb-briefing`,({audioContext:e,output:t,cue:n})=>{let r=Mf(n),i=e.currentTime+.03,a=jf(e,t,i,r,.7,.7),o=[...Pf(e,a,i,r,`white`,`lowpass`,420,.5,.03,.14,.01),...Pf(e,a,i,r,`brown`,`lowpass`,140,.5,.045,.09,.012)];o.push(Z(e,a,{t:i,dur:r,type:`sine`,freq:60,gain:.013,attack:.9,hold:r-2,decay:.8})),o.push(Z(e,a,{t:i,dur:r,type:`sine`,freq:220,gain:.007,attack:1,hold:r-2.2,decay:.8}));let s=hf(4411);for(let t=1.1;t<r-1.4;t+=1.8+s()*1.4)o.push(Z(e,a,{t:i+t,dur:.09,type:`sine`,freq:s()<.5?1760:2200,gain:.012,attack:.006,hold:.02,decay:.05}));return $(o)}),e(`amb-hall`,({audioContext:e,output:t,cue:n})=>{let r=Mf(n),i=e.currentTime+.03,a=jf(e,t,i,r,.8,.9),o=[...Pf(e,a,i,r,`white`,`bandpass`,620,.55,.03,.17,.01),...Pf(e,a,i,r,`white`,`highpass`,3200,.5,.007,.12,.003)];return o.push(Z(e,a,{t:i,dur:r,type:`sine`,freq:55,gain:.024,attack:.8,hold:r-1.8,decay:.8})),o.push(Z(e,a,{t:i,dur:r,type:`sine`,freq:110,gain:.01,attack:.8,hold:r-1.8,decay:.8})),$(o)}),e(`amb-workshop`,({audioContext:e,output:t,cue:n})=>{let r=Mf(n),i=e.currentTime+.03,a=jf(e,t,i,r,1.2,1.2),o=[...Pf(e,a,i,r,`brown`,`lowpass`,190,.5,.06,.08,.014),...Pf(e,a,i,r,`white`,`bandpass`,900,.7,.012,.16,.005)];o.push(Z(e,a,{t:i,dur:r,type:`sine`,freq:50,gain:.018,attack:1,hold:r-2.2,decay:1})),o.push(Z(e,a,{t:i,dur:r,type:`sawtooth`,freq:100,gain:.006,attack:1,hold:r-2.2,decay:1,filter:{type:`bandpass`,freq:2500,q:4}})),o.push(Z(e,a,{t:i,dur:r,type:`sawtooth`,freq:120,gain:.0038,attack:.8,hold:r-2,decay:.9,filter:{type:`highpass`,freq:1800}}));for(let t of[7.2,19.4])t<r-2&&o.push(Z(e,a,{t:i+t,dur:.6,type:`sawtooth`,freq:84,freqEnd:59,gain:.012,attack:.15,hold:.04,decay:.36,filter:{type:`bandpass`,freq:330,q:5}}));return $(o)}),e(`amb-basement`,({audioContext:e,output:t,cue:n})=>{let r=Mf(n),i=e.currentTime+.03,a=jf(e,t,i,r,1.1,1.1),o=[...Pf(e,a,i,r,`brown`,`lowpass`,140,.6,.075,.07,.018),...Pf(e,a,i,r,`white`,`bandpass`,1600,.6,.006,.11,.003)];o.push(Z(e,a,{t:i,dur:r,type:`sine`,freq:50,gain:.016,attack:1,hold:r-2.2,decay:1})),o.push(Z(e,a,{t:i,dur:r,type:`sine`,freq:100,gain:.008,attack:1,hold:r-2.2,decay:1})),o.push(Z(e,a,{t:i,dur:r,type:`sawtooth`,freq:100,gain:.0045,attack:1,hold:r-2.2,decay:1,filter:{type:`bandpass`,freq:2700,q:4}}));for(let t of[4.6,13.1,21.8,31.2,38.7,47.5])t<r-1.5&&(o.push(Z(e,a,{t:i+t,dur:.16,type:`sine`,freq:1900,freqEnd:850,gain:.045,attack:.004,hold:.01,decay:.12})),Q(e,a,{t:i+t+.16,dur:.06,gain:.018,filterType:`bandpass`,freq:1300,q:3}));for(let t of[9.2,27.8,44.1])t<r-2&&o.push(Z(e,a,{t:i+t,dur:.65,type:`sawtooth`,freq:88,freqEnd:62,gain:.013,attack:.16,hold:.04,decay:.4,filter:{type:`bandpass`,freq:320,q:5}}));return $(o)}),e(`amb-suit-hum`,({audioContext:e,output:t,cue:n})=>{let r=Mf(n),i=e.currentTime+.03,a=jf(e,t,i,r,1.6,2),o=[...Pf(e,a,i,r,`white`,`bandpass`,700,.8,.02,.21,.007),...Pf(e,a,i,r,`brown`,`lowpass`,160,.6,.04,.12,.01)];o.push(Z(e,a,{t:i,dur:r,type:`sine`,freq:45,gain:.028,attack:1.4,hold:r-3.6,decay:2})),o.push(Z(e,a,{t:i,dur:r,type:`sine`,freq:90,gain:.011,attack:1.4,hold:r-3.6,decay:2}));for(let t=2.2;t<r-2.5;t+=2.35)Q(e,a,{t:i+t,dur:.08,gain:.018,filterType:`bandpass`,freq:1400,q:5,attack:.004,hold:.008,decay:.06}),o.push(Z(e,a,{t:i+t,dur:.12,type:`sine`,freq:340,gain:.008,attack:.004,hold:.01,decay:.09}));return $(o)});let t=(e,t,n,r,i,a,o=!1)=>{let s=[],c=hf(7719),l=.45;for(;l<r-2.2;){let r=Q(e,t,{t:n+l,dur:1.25,gain:.058*a,filterType:`bandpass`,freq:920+c()*90,q:.85,attack:.68,hold:.1,decay:.38,offset:c()*1.2});s.push(r);let o=Q(e,t,{t:n+l+i*.44,dur:1.55,gain:.044*a,filterType:`bandpass`,freq:460+c()*70,q:.7,attack:.3,hold:.45,decay:.72,offset:c()*1.5});s.push(o),l+=i+(c()-.5)*.22}return s.push(Q(e,t,{t:n,dur:r,gain:.008*a,filterType:`bandpass`,freq:1500,q:.6,attack:.8,hold:r-2.4,decay:1.2})),s};e(`amb-suit-breath`,({audioContext:e,output:n,cue:r})=>{let i=Mf(r),a=e.currentTime+.03,o=e.createGain();return o.gain.value=1,o.connect(n),$(t(e,o,a,i,4.35,1))}),e(`amb-suit-calm`,({audioContext:e,output:n,cue:r})=>{let i=Mf(r),a=e.currentTime+.03,o=jf(e,n,a,i,1.5,2.2);return $(t(e,o,a,i,5.6,.72))})}function If(e){return Math.max(.08,e.end-e.start)}function Lf(e,t,n,r){let i=e.createGain();i.gain.value=1,i.connect(t);let a=e.createGain();return a.connect(i),a.connect(kf(e,i,n,r)),a}function Rf(e,t,n,r,i,a,o){let s=bf(e,n,!0),c=Cf(e,r,i,a),l=xf(e,o,t);return wf(s,c,l),{src:s,filter:c,gain:l}}function zf(e){e(`meteor-whoosh`,({audioContext:e,output:t})=>{let n=e.currentTime+.02,r=Lf(e,t,`cosmic`,.34),i=Rf(e,r,`white`,`bandpass`,1900,.9,1e-4);return Tf(i.gain.gain,n,.11,.7,.4,1.9),i.filter.frequency.setValueAtTime(2400,n),i.filter.frequency.exponentialRampToValueAtTime(360,n+2.7),i.src.start(n),i.src.stop(n+3.3),Z(e,r,{t:n+.2,dur:2.7,type:`sine`,freq:72,freqEnd:38,gain:.18,attack:.8,hold:.2,decay:1.6}),Z(e,r,{t:n+.4,dur:2.2,type:`sine`,freq:1760,freqEnd:880,gain:.018,attack:.4,hold:.2,decay:1.5}),$([i.src])}),e(`steps-snow`,({audioContext:e,output:t})=>{let n=e.currentTime+.02;for(let r=0;r<4;r++){let i=n+r*.98,a=-.3+r*.18;Q(e,t,{t:i,dur:.24,gain:.22,filterType:`bandpass`,freq:1350+r*60,freqEnd:620,q:.85,attack:.02,hold:.03,decay:.18,pan:a}),Q(e,t,{t:i+.075,dur:.13,gain:.08,filterType:`highpass`,freq:2200,q:.6,attack:.012,hold:.02,decay:.09,pan:a}),Q(e,t,{t:i,dur:.18,gain:.1,kind:`brown`,filterType:`lowpass`,freq:230,q:.6,attack:.02,hold:.02,decay:.14,pan:a})}}),e(`wind-gust`,({audioContext:e,output:t})=>{let n=e.currentTime+.02,r=Rf(e,t,`white`,`bandpass`,320,.7,1e-4);return Tf(r.gain.gain,n,.15,.8,.5,1.4),r.filter.frequency.setValueAtTime(280,n),r.filter.frequency.exponentialRampToValueAtTime(760,n+1.2),r.filter.frequency.exponentialRampToValueAtTime(340,n+2.7),r.src.start(n),r.src.stop(n+2.9),$([r.src])}),e(`door-creak`,({audioContext:e,output:t})=>{let n=e.currentTime+.02,r=Lf(e,t,`small`,.2),i=e.createOscillator();i.type=`sawtooth`,i.frequency.setValueAtTime(72,n),i.frequency.linearRampToValueAtTime(118,n+.45),i.frequency.linearRampToValueAtTime(84,n+.95);let a=Cf(e,`bandpass`,560,6),o=e.createGain();Tf(o.gain,n,.14,.15,.45,.35);let s=e.createOscillator();s.frequency.value=23;let c=Sf(e,.04,o.gain);return s.connect(c),wf(i,a,o,r),i.start(n),i.stop(n+1.1),s.start(n),s.stop(n+1.1),Q(e,r,{t:n+.05,dur:.9,gain:.025,filterType:`bandpass`,freq:850,q:1.5,attack:.15,hold:.35,decay:.35}),Q(e,r,{t:n+.98,dur:.1,gain:.11,filterType:`bandpass`,freq:1500,q:2,attack:.004,hold:.01,decay:.07}),Z(e,r,{t:n+.98,dur:.16,type:`sine`,freq:160,gain:.09,attack:.004,hold:.01,decay:.12}),$([i,s])}),e(`chair-creak`,({audioContext:e,output:t})=>{let n=e.currentTime+.02,r=e.createOscillator();r.type=`sawtooth`,r.frequency.setValueAtTime(165,n),r.frequency.exponentialRampToValueAtTime(92,n+.45);let i=Cf(e,`bandpass`,520,7),a=e.createGain();return Tf(a.gain,n,.075,.14,.1,.3),wf(r,i,a,t),r.start(n),r.stop(n+.7),Q(e,t,{t:n+.03,dur:.12,gain:.08,filterType:`lowpass`,freq:240,attack:.02,hold:.02,decay:.08}),$([r])}),e(`pour`,({audioContext:e,output:t})=>{let n=e.currentTime+.02,r=Rf(e,t,`white`,`bandpass`,1100,2.2,1e-4);Tf(r.gain.gain,n,.085,.18,1.05,.4),r.filter.frequency.setValueAtTime(950,n),r.filter.frequency.linearRampToValueAtTime(1550,n+1.5),r.src.start(n),r.src.stop(n+1.9);let i=hf(5511);for(let r=0;r<8;r++)Z(e,t,{t:n+.2+r*.2+i()*.05,dur:.16,type:`sine`,freq:520+i()*160,freqEnd:860+i()*220,gain:.025+i()*.015,attack:.01,hold:.03,decay:.1,pan:(i()-.5)*.4});return $([r.src])}),e(`ceramic-clink`,({audioContext:e,output:t})=>{let n=e.currentTime+.02,r=Lf(e,t,`small`,.22);Z(e,r,{t:n,dur:.32,type:`sine`,freq:2360,gain:.075,attack:.003,hold:.01,decay:.26}),Z(e,r,{t:n,dur:.24,type:`sine`,freq:3410,gain:.035,attack:.002,hold:.008,decay:.2}),Z(e,r,{t:n,dur:.14,type:`sine`,freq:4720,gain:.018,attack:.002,hold:.005,decay:.11}),Q(e,r,{t:n,dur:.04,gain:.06,filterType:`highpass`,freq:3e3,attack:.002,hold:.005,decay:.03})}),e(`footsteps-wood`,({audioContext:e,output:t})=>{let n=e.currentTime+.02,r=hf(9901);for(let i=0;i<8;i++){let a=n+.15+i*1.14+r()*.06,o=i%2?.24:-.2;Q(e,t,{t:a,dur:.16,gain:.12,kind:`brown`,filterType:`lowpass`,freq:250,q:.7,attack:.008,hold:.015,decay:.12,pan:o}),Z(e,t,{t:a,dur:.18,type:`sine`,freq:94+r()*12,freqEnd:62,gain:.065,attack:.006,hold:.01,decay:.14,pan:o}),Q(e,t,{t:a+.03,dur:.1,gain:.022,filterType:`bandpass`,freq:1250,q:4,attack:.004,hold:.01,decay:.07,pan:o})}}),e(`cabinet-slide`,({audioContext:e,output:t})=>{let n=e.currentTime+.02,r=Lf(e,t,`small`,.16),i=Rf(e,r,`white`,`bandpass`,1900,2.2,1e-4);Tf(i.gain.gain,n,.055,.08,.42,.22),i.filter.frequency.setValueAtTime(2100,n),i.filter.frequency.linearRampToValueAtTime(1250,n+.7),i.src.start(n),i.src.stop(n+.85);for(let t=0;t<5;t++)Q(e,r,{t:n+.1+t*.13,dur:.035,gain:.03,filterType:`bandpass`,freq:2600,q:3,attack:.004,hold:.004,decay:.025});return Q(e,r,{t:n+.64,dur:.09,gain:.085,kind:`brown`,filterType:`lowpass`,freq:300,attack:.004,hold:.01,decay:.07}),Z(e,r,{t:n+.64,dur:.16,type:`sine`,freq:150,gain:.07,attack:.004,hold:.01,decay:.12}),$([i.src])}),e(`micro-adjust`,({audioContext:e,output:t})=>{let n=e.currentTime+.02,r=Lf(e,t,`small`,.12);for(let t=0;t<4;t++){let i=n+t*.16;Q(e,r,{t:i,dur:.035,gain:.05,filterType:`bandpass`,freq:3100+t*140,q:5,attack:.003,hold:.004,decay:.026}),Z(e,r,{t:i,dur:.07,type:`sine`,freq:820+t*70,gain:.022,attack:.003,hold:.005,decay:.05})}}),e(`meteor-set`,({audioContext:e,output:t})=>{let n=e.currentTime+.02,r=Lf(e,t,`small`,.2);Z(e,r,{t:n,dur:.3,type:`sine`,freq:112,freqEnd:52,gain:.3,attack:.004,hold:.015,decay:.24}),Q(e,r,{t:n,dur:.14,gain:.18,kind:`brown`,filterType:`lowpass`,freq:430,q:.8,attack:.004,hold:.01,decay:.11}),Q(e,r,{t:n+.01,dur:.1,gain:.04,filterType:`bandpass`,freq:1900,q:1.2,attack:.004,hold:.01,decay:.07}),Z(e,r,{t:n+.03,dur:.09,type:`sine`,freq:1720,gain:.02,attack:.003,hold:.005,decay:.07})}),e(`phone-beep`,({audioContext:e,output:t})=>{let n=e.currentTime+.02;Z(e,t,{t:n,dur:.09,type:`sine`,freq:1320,gain:.05,attack:.005,hold:.04,decay:.04}),Z(e,t,{t:n+.15,dur:.12,type:`sine`,freq:1760,gain:.055,attack:.005,hold:.055,decay:.05}),Q(e,t,{t:n,dur:.02,gain:.018,filterType:`highpass`,freq:2500,attack:.002,hold:.004,decay:.012})}),e(`pouch-slide`,({audioContext:e,output:t})=>{let n=e.currentTime+.02;Q(e,t,{t:n,dur:.5,gain:.055,filterType:`bandpass`,freq:680,q:.8,attack:.09,hold:.14,decay:.24}),Q(e,t,{t:n+.3,dur:.14,gain:.08,kind:`brown`,filterType:`lowpass`,freq:230,attack:.015,hold:.02,decay:.1})}),e(`transition-boom`,({audioContext:e,output:t,cue:n})=>{If(n);let r=e.currentTime+.02,i=Lf(e,t,`hall`,.3);Z(e,i,{t:r,dur:1.6,type:`sine`,freq:64,freqEnd:30,gain:.42,attack:.02,hold:.08,decay:1.45});let a=Rf(e,i,`brown`,`lowpass`,190,.6,1e-4);return Tf(a.gain.gain,r,.22,.03,.1,1.25),a.src.start(r),a.src.stop(r+1.5),Q(e,i,{t:r,dur:.9,gain:.05,filterType:`bandpass`,freq:900,freqEnd:220,q:.8,attack:.02,hold:.1,decay:.72}),$([a.src])}),e(`elevator-cable`,({audioContext:e,output:t,cue:n})=>{let r=If(n),i=e.currentTime+.02,a=e.createGain();a.gain.setValueAtTime(1e-4,i),a.gain.linearRampToValueAtTime(1,i+1.4),a.gain.setValueAtTime(1,i+r-1.6),a.gain.linearRampToValueAtTime(1e-4,i+r-.1),a.connect(t);let o=Z(e,a,{t:i,dur:r,type:`triangle`,freq:55,gain:.055,attack:1.5,hold:r-3.2,decay:1.5,filter:{type:`lowpass`,freq:250,q:.8}}),s=Z(e,a,{t:i,dur:r,type:`sine`,freq:110,gain:.028,attack:1.5,hold:r-3.2,decay:1.5}),c=Rf(e,a,`brown`,`bandpass`,210,1,1e-4);Tf(c.gain.gain,i,.07,1.5,r-3,1.4),c.src.start(i),c.src.stop(i+r+.1);let l=e.createOscillator();l.frequency.value=.24;let u=Sf(e,.03,a.gain);return l.connect(u),l.start(i),l.stop(i+r+.1),$([o,s,c.src,l])}),e(`chime-soft`,({audioContext:e,output:t})=>{let n=e.currentTime+.02,r=Lf(e,t,`hall`,.3);Ef(e,r,n,880,.045,1.8),Ef(e,r,n+.32,1320,.034,2)}),e(`welding`,({audioContext:e,output:t,cue:n})=>{let r=If(n),i=e.currentTime+.02,a=Lf(e,t,`hall`,.16),o=Rf(e,a,`white`,`highpass`,1900,.7,1e-4);o.src.start(i),o.src.stop(i+r+.1);let s=e.createGain();s.gain.setValueAtTime(1e-4,i),s.gain.linearRampToValueAtTime(.08,i+.03),s.gain.setValueAtTime(.08,i+Math.max(.05,r-.12)),s.gain.exponentialRampToValueAtTime(1e-4,i+r),wf(o.filter,s),s.connect(a);let c=e.createOscillator();c.type=`square`,c.frequency.value=43+gf({cue:n})%17;let l=Sf(e,.055,s.gain);c.connect(l),c.start(i),c.stop(i+r+.05);let u=e.createOscillator();u.type=`sawtooth`,u.frequency.value=120;let d=Cf(e,`bandpass`,2200,4),f=e.createGain();return Tf(f.gain,i,.02,.03,Math.max(.02,r-.16),.1),wf(u,d,f,a),u.start(i),u.stop(i+r+.08),$([o.src,c,u])}),e(`holo-on`,({audioContext:e,output:t})=>{let n=e.currentTime+.02,r=Lf(e,t,`room`,.3);Z(e,r,{t:n,dur:.8,type:`sine`,freq:180,freqEnd:720,gain:.06,attack:.08,hold:.25,decay:.4}),Z(e,r,{t:n,dur:.7,type:`triangle`,freq:360,freqEnd:1440,gain:.022,attack:.08,hold:.2,decay:.35});let i=Rf(e,r,`white`,`bandpass`,600,1.2,1e-4);return Tf(i.gain.gain,n,.045,.2,.3,.3),i.filter.frequency.setValueAtTime(600,n),i.filter.frequency.exponentialRampToValueAtTime(2400,n+.7),i.src.start(n),i.src.stop(n+.9),Q(e,r,{t:n+.75,dur:.08,gain:.035,filterType:`bandpass`,freq:2800,q:4,attack:.004,hold:.008,decay:.06}),$([i.src])}),e(`boot-march`,({audioContext:e,output:t})=>{let n=e.currentTime+.02,r=hf(8123);for(let i=0;i<9;i++){let a=n+.3+i*.86+(i%2?.01:0),o=i%2?.28:-.22;Q(e,t,{t:a,dur:.2,gain:.17,kind:`brown`,filterType:`lowpass`,freq:300,q:.7,attack:.006,hold:.02,decay:.15,pan:o}),Z(e,t,{t:a,dur:.22,type:`sine`,freq:76+r()*6,freqEnd:50,gain:.14,attack:.005,hold:.015,decay:.17,pan:o}),Q(e,t,{t:a+.015,dur:.05,gain:.035,filterType:`bandpass`,freq:1300,q:2.5,attack:.003,hold:.008,decay:.04,pan:o})}}),e(`footsteps-hall`,({audioContext:e,output:t})=>{let n=e.currentTime+.02;for(let r=0;r<7;r++){let i=n+.25+r*.82,a=-.3+r*.08;Q(e,t,{t:i,dur:.13,gain:.085,kind:`brown`,filterType:`lowpass`,freq:320,attack:.008,hold:.015,decay:.1,pan:a}),Q(e,t,{t:i+.02,dur:.06,gain:.035,filterType:`bandpass`,freq:1700,q:2,attack:.004,hold:.01,decay:.04,pan:a}),Z(e,t,{t:i,dur:.14,type:`sine`,freq:104,gain:.035,attack:.006,hold:.01,decay:.1,pan:a})}}),e(`radio-beep`,({audioContext:e,output:t})=>{let n=e.currentTime+.02,r=Lf(e,t,`small`,.1);Z(e,r,{t:n,dur:.08,type:`sine`,freq:1240,gain:.05,attack:.005,hold:.035,decay:.035}),Z(e,r,{t:n+.12,dur:.11,type:`sine`,freq:1560,gain:.05,attack:.005,hold:.05,decay:.04}),Q(e,r,{t:n,dur:.02,gain:.028,filterType:`bandpass`,freq:2200,q:2,attack:.002,hold:.004,decay:.012})}),e(`door-metal`,({audioContext:e,output:t})=>{let n=e.currentTime+.02,r=Lf(e,t,`room`,.22),i=Rf(e,r,`brown`,`lowpass`,280,.7,1e-4);Tf(i.gain.gain,n,.12,.08,.36,.28),i.src.start(n),i.src.stop(n+.9);let a=Rf(e,r,`white`,`bandpass`,760,2.2,1e-4);return Tf(a.gain.gain,n+.04,.035,.08,.3,.22),a.src.start(n+.02),a.src.stop(n+.8),Q(e,r,{t:n+.62,dur:.13,gain:.16,kind:`brown`,filterType:`lowpass`,freq:230,attack:.004,hold:.015,decay:.1}),Z(e,r,{t:n+.62,dur:.25,type:`sine`,freq:88,freqEnd:58,gain:.14,attack:.005,hold:.02,decay:.2}),Z(e,r,{t:n+.62,dur:.2,type:`triangle`,freq:540,gain:.028,attack:.004,hold:.01,decay:.16}),$([i.src,a.src])}),e(`cnc-start`,({audioContext:e,output:t})=>{let n=e.currentTime+.02,r=Lf(e,t,`room`,.16),i=e.createOscillator();i.type=`sawtooth`,i.frequency.setValueAtTime(24,n),i.frequency.exponentialRampToValueAtTime(104,n+2.1);let a=Cf(e,`lowpass`,300,.9);a.frequency.setValueAtTime(220,n),a.frequency.exponentialRampToValueAtTime(760,n+2);let o=e.createGain();Tf(o.gain,n,.085,.35,1.7,.4),wf(i,a,o,r),i.start(n),i.stop(n+2.6);let s=e.createOscillator();s.type=`triangle`,s.frequency.setValueAtTime(48,n),s.frequency.exponentialRampToValueAtTime(208,n+2.1);let c=e.createGain();Tf(c.gain,n,.022,.5,1.5,.4),wf(s,c,r),s.start(n),s.stop(n+2.55);let l=Rf(e,r,`white`,`bandpass`,900,1.5,1e-4);return Tf(l.gain.gain,n,.03,.7,1.2,.5),l.filter.frequency.setValueAtTime(700,n),l.filter.frequency.exponentialRampToValueAtTime(2500,n+2),l.src.start(n),l.src.stop(n+2.6),Q(e,r,{t:n+2.05,dur:.14,gain:.06,filterType:`bandpass`,freq:1400,q:2,attack:.006,hold:.02,decay:.11}),$([i,s,l.src])}),e(`cnc-cut`,({audioContext:e,output:t,cue:n})=>{let r=If(n),i=e.currentTime+.02,a=Lf(e,t,`room`,.2),o=[],s=e.createOscillator();s.type=`sawtooth`,s.frequency.value=100;let c=Cf(e,`lowpass`,520,.85),l=e.createGain();Tf(l.gain,i,.05,.3,r-.85,.5),wf(s,c,l,a),s.start(i),s.stop(i+r+.1),o.push(s);let u=e.createOscillator();u.type=`triangle`,u.frequency.value=200;let d=e.createGain();Tf(d.gain,i,.022,.3,r-.85,.5),wf(u,d,a),u.start(i),u.stop(i+r+.1),o.push(u);let f=e.createOscillator();f.type=`triangle`,f.frequency.value=612;let p=e.createOscillator();p.type=`sine`,p.frequency.value=1224;let m=e.createGain();Tf(m.gain,i,.008,.3,r-.85,.5),wf(f,m),wf(p,xf(e,.4,m)),m.connect(a),f.start(i),f.stop(i+r+.1),p.start(i),p.stop(i+r+.1),o.push(f,p);let h=bf(e,`white`,!0),g=Cf(e,`bandpass`,2450,1.9),_=Cf(e,`bandpass`,5200,2.6),v=e.createGain();Tf(v.gain,i,.12,.32,r-.88,.5),wf(h,g,_,v,a),h.start(i),h.stop(i+r+.1),o.push(h);let y=e.createOscillator();y.type=`sawtooth`,y.frequency.value=17.3,wf(y,Sf(e,.04,v.gain)),y.start(i),y.stop(i+r+.1),o.push(y);let b=e.createOscillator();b.type=`sine`,b.frequency.value=61,wf(b,Sf(e,.022,v.gain)),b.start(i),b.stop(i+r+.1),o.push(b);let x=bf(e,`white`,!0),S=Cf(e,`bandpass`,1250,3),C=e.createGain();Tf(C.gain,i,.055,.4,r-.95,.5),wf(x,S,C,a),x.start(i),x.stop(i+r+.1),o.push(x);let w=e.createOscillator();w.type=`triangle`,w.frequency.value=9.1,wf(w,Sf(e,.022,C.gain)),w.start(i),w.stop(i+r+.1),o.push(w);let T=Rf(e,a,`brown`,`lowpass`,130,.7,1e-4);return Tf(T.gain.gain,i,.06,.3,r-.85,.5),T.src.start(i),T.src.stop(i+r+.1),o.push(T.src),$(o)}),e(`servo`,({audioContext:e,output:t})=>{let n=e.currentTime+.02,r=Lf(e,t,`room`,.1);Z(e,r,{t:n,dur:.5,type:`sawtooth`,freq:210,freqEnd:420,gain:.032,attack:.03,hold:.2,decay:.2,filter:{type:`bandpass`,freq:780,q:3}}),Z(e,r,{t:n,dur:.45,type:`triangle`,freq:105,freqEnd:210,gain:.028,attack:.03,hold:.2,decay:.18}),Q(e,r,{t:n+.42,dur:.06,gain:.045,filterType:`bandpass`,freq:1900,q:3,attack:.004,hold:.008,decay:.045})}),e(`cnc-stop`,({audioContext:e,output:t})=>{let n=e.currentTime+.02,r=Lf(e,t,`room`,.18),i=e.createOscillator();i.type=`sawtooth`,i.frequency.setValueAtTime(102,n),i.frequency.exponentialRampToValueAtTime(16,n+2);let a=Cf(e,`lowpass`,620,.8);a.frequency.setValueAtTime(600,n),a.frequency.exponentialRampToValueAtTime(170,n+2);let o=e.createGain();Tf(o.gain,n,.075,.08,.35,1.6),wf(i,a,o,r),i.start(n),i.stop(n+2.4);let s=Rf(e,r,`white`,`bandpass`,2200,1.2,1e-4);return Tf(s.gain.gain,n,.04,.1,.2,1.3),s.filter.frequency.setValueAtTime(2400,n),s.filter.frequency.exponentialRampToValueAtTime(420,n+1.8),s.src.start(n),s.src.stop(n+2.2),$([i,s.src])}),e(`chips`,({audioContext:e,output:t})=>{let n=e.currentTime+.02,r=hf(4307);for(let i=0;i<22;i++){let a=n+.05+i*.048+r()*.03,o=2400+r()*2600,s=(r()-.5)*.7;Z(e,t,{t:a,dur:.07,type:`sine`,freq:o,gain:.018+r()*.02,attack:.002,hold:.004,decay:.05,pan:s}),Q(e,t,{t:a,dur:.03,gain:.016+r()*.012,filterType:`bandpass`,freq:3600+r()*1800,q:4,attack:.002,hold:.003,decay:.022,pan:s})}}),e(`metal-clack`,({audioContext:e,output:t})=>{let n=e.currentTime+.02,r=Lf(e,t,`room`,.24);Q(e,r,{t:n,dur:.03,gain:.16,filterType:`highpass`,freq:1800,q:.7,attack:.002,hold:.004,decay:.022}),Z(e,r,{t:n,dur:.24,type:`sine`,freq:1680,gain:.07,attack:.002,hold:.008,decay:.2}),Z(e,r,{t:n,dur:.18,type:`sine`,freq:2510,gain:.035,attack:.002,hold:.006,decay:.15}),Z(e,r,{t:n,dur:.12,type:`sine`,freq:3870,gain:.015,attack:.002,hold:.004,decay:.1}),Z(e,r,{t:n+.01,dur:.2,type:`sine`,freq:128,freqEnd:84,gain:.12,attack:.003,hold:.01,decay:.16}),Q(e,r,{t:n+.09,dur:.05,gain:.04,filterType:`bandpass`,freq:2900,q:3,attack:.003,hold:.006,decay:.035})}),e(`steps-stairs`,({audioContext:e,output:t})=>{let n=e.currentTime+.02,r=Lf(e,t,`basement`,.22),i=hf(2251);for(let t=0;t<5;t++){let a=n+.15+t*.56+i()*.04,o=t%2?.2:-.16;Q(e,r,{t:a,dur:.2,gain:.12,kind:`brown`,filterType:`lowpass`,freq:240,attack:.008,hold:.02,decay:.15,pan:o}),Z(e,r,{t:a,dur:.22,type:`sine`,freq:88+i()*12,freqEnd:56,gain:.09,attack:.006,hold:.015,decay:.17,pan:o}),Z(e,r,{t:a+.04,dur:.24,type:`sawtooth`,freq:132,freqEnd:98,gain:.014,attack:.06,hold:.03,decay:.13,filter:{type:`bandpass`,freq:480,q:6},pan:o})}}),e(`bullet-work`,({audioContext:e,output:t,cue:n})=>{let r=If(n),i=e.currentTime+.02,a=hf(gf({cue:n})),o=(a()-.5)*.35,s=.04,c=0;for(;s<r-.1;){let n=Math.floor(a()*4),r=o+(a()-.5)*.3;if(n===0?(Q(e,t,{t:i+s,dur:.03,gain:.075,filterType:`bandpass`,freq:2300,q:3,attack:.002,hold:.004,decay:.022,pan:r}),Z(e,t,{t:i+s,dur:.09,type:`sine`,freq:940,gain:.045,attack:.002,hold:.006,decay:.075,pan:r}),Z(e,t,{t:i+s,dur:.16,type:`sine`,freq:250,freqEnd:180,gain:.03,attack:.002,hold:.008,decay:.13,pan:r})):n===1?(Z(e,t,{t:i+s,dur:.08,type:`sine`,freq:520,freqEnd:230,gain:.06,attack:.002,hold:.004,decay:.065,pan:r}),Q(e,t,{t:i+s,dur:.035,gain:.035,filterType:`bandpass`,freq:1500,q:1.5,attack:.002,hold:.004,decay:.025,pan:r})):n===2?Q(e,t,{t:i+s,dur:.12,gain:.018,filterType:`bandpass`,freq:3400,q:2.5,attack:.03,hold:.03,decay:.05,pan:r}):(Z(e,t,{t:i+s,dur:.12,type:`sine`,freq:2900+a()*700,gain:.04,attack:.002,hold:.005,decay:.09,pan:r}),Q(e,t,{t:i+s,dur:.025,gain:.045,filterType:`highpass`,freq:2600,q:.8,attack:.002,hold:.003,decay:.018,pan:r})),s+=.085+a()*.11,c++,c>24)break}}),e(`mag-load`,({audioContext:e,output:t})=>{let n=e.currentTime+.02,r=Lf(e,t,`basement`,.14),i=Rf(e,r,`white`,`bandpass`,1500,2,1e-4);return Tf(i.gain.gain,n,.055,.03,.12,.12),i.filter.frequency.setValueAtTime(1900,n),i.filter.frequency.linearRampToValueAtTime(1050,n+.26),i.src.start(n),i.src.stop(n+.36),Q(e,r,{t:n+.25,dur:.045,gain:.11,filterType:`bandpass`,freq:1900,q:3,attack:.002,hold:.006,decay:.032}),Z(e,r,{t:n+.25,dur:.12,type:`sine`,freq:1380,gain:.04,attack:.002,hold:.005,decay:.1}),Z(e,r,{t:n+.25,dur:.14,type:`sine`,freq:190,freqEnd:130,gain:.06,attack:.003,hold:.01,decay:.11}),Z(e,r,{t:n+.05,dur:.26,type:`triangle`,freq:860,freqEnd:1160,gain:.018,attack:.04,hold:.08,decay:.12}),$([i.src])}),e(`slide-rack`,({audioContext:e,output:t})=>{let n=e.currentTime+.02,r=Lf(e,t,`basement`,.18);for(let t=0;t<2;t++){let i=n+t*.16;Q(e,r,{t:i,dur:.035,gain:.12,filterType:`bandpass`,freq:t?1700:2300,q:2.2,attack:.002,hold:.006,decay:.025}),Z(e,r,{t:i,dur:.2,type:`sine`,freq:t?740:980,gain:.05,attack:.002,hold:.008,decay:.17}),Z(e,r,{t:i,dur:.16,type:`sine`,freq:t?125:160,freqEnd:88,gain:.075,attack:.003,hold:.012,decay:.13})}Q(e,r,{t:n+.05,dur:.26,gain:.025,filterType:`bandpass`,freq:2100,q:2.4,attack:.02,hold:.1,decay:.12})}),e(`cloth-rustle`,({audioContext:e,output:t,cue:n})=>{let r=If(n),i=e.currentTime+.02,a=Rf(e,t,`white`,`bandpass`,680,.75,1e-4);Tf(a.gain.gain,i,.06,Math.min(.12,r*.25),Math.max(.02,r*.45),Math.min(.28,r*.35));let o=e.createOscillator();return o.frequency.value=8.3,wf(o,Sf(e,.02,a.gain.gain)),a.src.start(i),a.src.stop(i+r+.05),o.start(i),o.stop(i+r+.05),Q(e,t,{t:i+.05,dur:r*.8,gain:.016,filterType:`bandpass`,freq:1850,q:1.2,attack:.08,hold:r*.4,decay:.2}),$([a.src,o])}),e(`gunshot-basement`,({audioContext:e,output:t,cue:n})=>{let r=e.currentTime+.02,i=If(n),a=e.createGain();a.gain.value=.82,a.connect(t);let o=e.createGain();o.connect(a);let s=kf(e,a,`basement`,.62);o.connect(s),Q(e,o,{t:r,dur:.085,gain:.42,kind:`white`,filterType:`highpass`,freq:820,q:.6,attack:.002,hold:.006,decay:.075}),Q(e,o,{t:r,dur:.24,gain:.4,kind:`white`,filterType:`lowpass`,freq:1300,q:.7,attack:.002,hold:.02,decay:.21}),Q(e,o,{t:r,dur:.55,gain:.52,kind:`brown`,filterType:`lowpass`,freq:270,q:.6,attack:.003,hold:.035,decay:.46}),Z(e,o,{t:r,dur:.5,type:`sine`,freq:155,freqEnd:38,gain:.55,attack:.003,hold:.02,decay:.42});let c=e.createWaveShaper(),l=new Float32Array(257);for(let e=0;e<257;e++){let t=e/128-1;l[e]=Math.tanh(t*2.6)*.72}c.curve=l;let u=e.createGain();u.gain.value=.25,c.connect(u),u.connect(o),Q(e,c,{t:r,dur:.16,gain:.5,kind:`white`,filterType:`lowpass`,freq:600,q:.8,attack:.002,hold:.015,decay:.14});let d=(t,n,i)=>{Q(e,o,{t:r+t,dur:.12,gain:n,kind:`white`,filterType:`bandpass`,freq:i,q:1.1,attack:.004,hold:.02,decay:.09}),Z(e,o,{t:r+t,dur:.16,type:`sine`,freq:96,freqEnd:60,gain:n*.8,attack:.004,hold:.015,decay:.13})};d(.052,.12,480),d(.103,.075,420),d(.168,.045,380),d(.241,.028,350);let f=hf(gf({cue:n}));for(let t=0;t<8;t++)Q(e,o,{t:r+.18+f()*.8,dur:.045,gain:.018+f()*.02,filterType:`bandpass`,freq:2100+f()*1800,q:3,attack:.003,hold:.006,decay:.032,pan:(f()-.5)*.8});Z(e,a,{t:r+.14,dur:Math.max(.5,i-.25),type:`sine`,freq:3980,gain:.012,attack:.18,hold:i-1,decay:.6,pan:.2})}),e(`ear-ring`,({audioContext:e,output:t,cue:n})=>{let r=If(n),i=e.currentTime+.02,a=e.createGain();a.gain.value=1,a.connect(t),Z(e,a,{t:i,dur:r,type:`sine`,freq:3970,gain:.034,attack:.25,hold:r-1.7,decay:1.25,pan:.18}),Z(e,a,{t:i,dur:r,type:`sine`,freq:4210,gain:.016,attack:.35,hold:r-1.9,decay:1.25,pan:-.2}),Z(e,a,{t:i,dur:r,type:`sine`,freq:7930,gain:.006,attack:.4,hold:r-2,decay:1.2})}),e(`smoke-settle`,({audioContext:e,output:t,cue:n})=>{let r=If(n),i=e.currentTime+.02,a=Lf(e,t,`basement`,.2);Q(e,a,{t:i,dur:r,gain:.035,filterType:`lowpass`,freq:700,q:.5,attack:.3,hold:r-1,decay:.6});let o=hf(6621);for(let t=0;t<9;t++)Q(e,a,{t:i+.2+o()*(r-.8),dur:.05,gain:.012+o()*.01,filterType:`bandpass`,freq:1700+o()*1600,q:4,attack:.003,hold:.006,decay:.036,pan:(o()-.5)*.6})}),e(`knife-slice`,({audioContext:e,output:t})=>{let n=e.currentTime+.02,r=Lf(e,t,`basement`,.14),i=Rf(e,r,`white`,`bandpass`,1600,1.3,1e-4);return Tf(i.gain.gain,n,.065,.1,.35,.55),i.filter.frequency.setValueAtTime(1700,n),i.filter.frequency.exponentialRampToValueAtTime(520,n+1),i.src.start(n),i.src.stop(n+1.15),Q(e,r,{t:n+.9,dur:.1,gain:.045,kind:`brown`,filterType:`lowpass`,freq:280,attack:.02,hold:.01,decay:.06}),$([i.src])}),e(`fragments-clink`,({audioContext:e,output:t})=>{let n=e.currentTime+.02,r=Lf(e,t,`basement`,.2),i=hf(7119);for(let t=0;t<13;t++){let t=n+.05+i()*1,a=2500+i()*2e3;Z(e,r,{t,dur:.1,type:`sine`,freq:a,gain:.02+i()*.02,attack:.002,hold:.004,decay:.08,pan:(i()-.5)*.6}),Q(e,r,{t,dur:.03,gain:.02+i()*.015,filterType:`bandpass`,freq:a*1.4,q:4,attack:.002,hold:.003,decay:.022,pan:(i()-.5)*.6})}Q(e,r,{t:n+.1,dur:.5,gain:.02,filterType:`bandpass`,freq:900,q:.8,attack:.1,hold:.15,decay:.25})}),e(`switch`,({audioContext:e,output:t})=>{let n=e.currentTime+.02,r=Lf(e,t,`basement`,.25);Q(e,r,{t:n,dur:.025,gain:.12,filterType:`highpass`,freq:2400,attack:.002,hold:.004,decay:.018}),Z(e,r,{t:n,dur:.07,type:`sine`,freq:920,gain:.045,attack:.002,hold:.005,decay:.055}),Z(e,r,{t:n+.012,dur:.12,type:`sine`,freq:130,freqEnd:82,gain:.06,attack:.003,hold:.008,decay:.09}),Q(e,r,{t:n+.04,dur:.08,gain:.03,filterType:`bandpass`,freq:1500,q:3,attack:.004,hold:.01,decay:.06})}),e(`thruster-internal`,({audioContext:e,output:t,cue:n})=>{let r=If(n),i=e.currentTime+.02,a=e.createGain();a.gain.value=1,a.connect(t);let o=Rf(e,a,`brown`,`lowpass`,230,.8,1e-4);Tf(o.gain.gain,i,.17,.35,Math.max(.05,r-1.25),.7),o.src.start(i),o.src.stop(i+r+.1);let s=Rf(e,a,`white`,`bandpass`,820,.9,1e-4);return Tf(s.gain.gain,i,.024,.3,Math.max(.05,r-1.3),.8),s.filter.frequency.setValueAtTime(720,i),s.filter.frequency.linearRampToValueAtTime(1100,i+r*.6),s.src.start(i),s.src.stop(i+r+.1),Z(e,a,{t:i,dur:r,type:`triangle`,freq:52,gain:.04,attack:.3,hold:Math.max(.05,r-1.2),decay:.7}),$([o.src,s.src])}),e(`thruster-ghost`,({audioContext:e,output:t,cue:n})=>{let r=If(n),i=e.currentTime+.02,a=Rf(e,t,`white`,`bandpass`,520,.65,1e-4);return Tf(a.gain.gain,i,.075,Math.min(.6,r*.4),Math.max(.05,r*.3),Math.min(.8,r*.35)),a.filter.frequency.setValueAtTime(420,i),a.filter.frequency.linearRampToValueAtTime(760,i+r*.6),a.src.start(i),a.src.stop(i+r+.05),Z(e,t,{t:i,dur:r,type:`sine`,freq:58,gain:.035,attack:.3,hold:Math.max(.05,r*.35),decay:r*.3}),$([a.src])}),e(`radio-chatter`,({audioContext:e,output:t,cue:n})=>{let r=If(n),i=e.currentTime+.02,a=e.createGain();a.gain.value=.9,wf(a,Cf(e,`lowpass`,2500,.8),xf(e,.55,t)),Q(e,a,{t:i,dur:.035,gain:.07,filterType:`bandpass`,freq:1900,q:2.5,attack:.002,hold:.008,decay:.025});let o=hf(gf({cue:n})+3),s=.08;for(;s<r-.25;){let t=.07+o()*.11,n=260+o()*320,r=620+o()*1100,c=e.createOscillator();c.type=o()<.5?`sawtooth`:`square`,c.frequency.setValueAtTime(n,i+s),c.frequency.linearRampToValueAtTime(n*(.82+o()*.4),i+s+t);let l=Cf(e,`bandpass`,r,5.5),u=e.createGain();Tf(u.gain,i+s,.035+o()*.025,.012,t*.45,t*.5),wf(c,l,u,a),c.start(i+s),c.stop(i+s+t+.06),Q(e,a,{t:i+s,dur:t,gain:.022,filterType:`bandpass`,freq:r*.9,q:1.8,attack:.01,hold:t*.4,decay:t*.5}),s+=t+.025+o()*.09}Q(e,a,{t:i+r-.12,dur:.1,gain:.045,filterType:`bandpass`,freq:1700,q:2.2,attack:.004,hold:.02,decay:.07})}),e(`gear-click`,({audioContext:e,output:t})=>{let n=e.currentTime+.02;Q(e,t,{t:n,dur:.035,gain:.07,filterType:`bandpass`,freq:1900,q:3,attack:.002,hold:.006,decay:.025}),Z(e,t,{t:n,dur:.16,type:`triangle`,freq:460,freqEnd:690,gain:.03,attack:.02,hold:.05,decay:.08}),Z(e,t,{t:n,dur:.12,type:`sine`,freq:140,gain:.035,attack:.004,hold:.01,decay:.09}),Q(e,t,{t:n+.03,dur:.32,gain:.02,filterType:`bandpass`,freq:720,q:.8,attack:.06,hold:.12,decay:.13})}),e(`lock-beep`,({audioContext:e,output:t})=>{let n=e.currentTime+.02;Z(e,t,{t:n,dur:.07,type:`sine`,freq:1568,gain:.05,attack:.004,hold:.035,decay:.03}),Z(e,t,{t:n+.095,dur:.07,type:`sine`,freq:1568,gain:.04,attack:.004,hold:.035,decay:.03})}),e(`glove-unseal`,({audioContext:e,output:t})=>{let n=e.currentTime+.02,r=e.createGain();r.gain.value=1,r.connect(t);let i=Rf(e,r,`white`,`bandpass`,1300,2.2,1e-4);Tf(i.gain.gain,n,.045,.05,.14,.16),i.filter.frequency.setValueAtTime(1250,n),i.filter.frequency.linearRampToValueAtTime(1750,n+.3),i.src.start(n),i.src.stop(n+.42),Q(e,r,{t:n+.29,dur:.42,gain:.05,filterType:`highpass`,freq:2100,q:.7,attack:.015,hold:.08,decay:.32}),Q(e,r,{t:n+.3,dur:.035,gain:.09,filterType:`bandpass`,freq:1700,q:3,attack:.002,hold:.006,decay:.025}),Z(e,r,{t:n+.3,dur:.15,type:`sine`,freq:115,freqEnd:76,gain:.09,attack:.003,hold:.01,decay:.12})}),e(`velcro-soft`,({audioContext:e,output:t})=>{let n=e.currentTime+.02,r=Rf(e,t,`white`,`bandpass`,1350,.9,1e-4);return Tf(r.gain.gain,n,.035,.04,.12,.18),r.filter.frequency.setValueAtTime(1500,n),r.filter.frequency.linearRampToValueAtTime(720,n+.32),r.src.start(n),r.src.stop(n+.38),$([r.src])}),e(`weapon-draw`,({audioContext:e,output:t})=>{let n=e.currentTime+.02;Q(e,t,{t:n,dur:.3,gain:.045,filterType:`bandpass`,freq:880,q:.8,attack:.06,hold:.1,decay:.14}),Q(e,t,{t:n+.16,dur:.2,gain:.05,filterType:`bandpass`,freq:2300,q:2.2,attack:.03,hold:.06,decay:.1}),Q(e,t,{t:n+.3,dur:.035,gain:.1,filterType:`bandpass`,freq:1800,q:2.5,attack:.002,hold:.006,decay:.025}),Z(e,t,{t:n+.3,dur:.18,type:`sine`,freq:1360,gain:.045,attack:.002,hold:.008,decay:.15}),Z(e,t,{t:n+.3,dur:.14,type:`sine`,freq:150,freqEnd:96,gain:.06,attack:.003,hold:.008,decay:.11})}),e(`scope-magnet`,({audioContext:e,output:t})=>{let n=e.currentTime+.02;Q(e,t,{t:n,dur:.025,gain:.11,filterType:`highpass`,freq:2200,attack:.002,hold:.004,decay:.018}),Z(e,t,{t:n,dur:.14,type:`sine`,freq:155,freqEnd:88,gain:.12,attack:.003,hold:.01,decay:.11}),Z(e,t,{t:n+.01,dur:.16,type:`sine`,freq:2680,gain:.035,attack:.002,hold:.006,decay:.13}),Z(e,t,{t:n+.08,dur:.28,type:`sine`,freq:176,freqEnd:208,gain:.018,attack:.05,hold:.1,decay:.12})}),e(`suit-rustle`,({audioContext:e,output:t,cue:n})=>{let r=If(n),i=e.currentTime+.02,a=Rf(e,t,`white`,`bandpass`,720,.75,1e-4);Tf(a.gain.gain,i,.03,.15,Math.max(.03,r-.65),.28);let o=e.createOscillator();return o.frequency.value=10.7,wf(o,Sf(e,.01,a.gain.gain)),a.src.start(i),a.src.stop(i+r+.05),o.start(i),o.stop(i+r+.05),$([a.src,o])}),e(`suit-shot`,({audioContext:e,output:t})=>{let n=e.currentTime+.02;Z(e,t,{t:n,dur:.17,type:`sine`,freq:78,freqEnd:43,gain:.52,attack:.002,hold:.014,decay:.15}),Q(e,t,{t:n,dur:.12,gain:.19,filterType:`lowpass`,freq:330,q:.7,attack:.002,hold:.015,decay:.1}),Q(e,t,{t:n,dur:.02,gain:.045,filterType:`bandpass`,freq:980,q:3,attack:.002,hold:.004,decay:.014}),Z(e,t,{t:n+.012,dur:.14,type:`sine`,freq:184,freqEnd:132,gain:.055,attack:.003,hold:.01,decay:.12})}),e(`mag-swap`,({audioContext:e,output:t})=>{let n=e.currentTime+.02;Q(e,t,{t:n,dur:.03,gain:.07,filterType:`bandpass`,freq:1500,q:2.5,attack:.002,hold:.005,decay:.022}),Q(e,t,{t:n+.06,dur:.24,gain:.04,filterType:`bandpass`,freq:980,q:1.6,attack:.03,hold:.08,decay:.12}),Q(e,t,{t:n+.31,dur:.035,gain:.085,filterType:`bandpass`,freq:1750,q:2.5,attack:.002,hold:.006,decay:.025}),Z(e,t,{t:n+.31,dur:.14,type:`sine`,freq:142,freqEnd:92,gain:.07,attack:.003,hold:.008,decay:.11})}),e(`heartbeat`,({audioContext:e,output:t,cue:n})=>{let r=If(n),i=e.currentTime+.02,a=e.createGain();a.gain.value=1,wf(a,Cf(e,`lowpass`,210,.7),t);let o=.35,s=0;for(;o<r-.55;){let t=.86-o/r*.14,n=.26+o/r*.12;if(Z(e,a,{t:i+o,dur:.18,type:`sine`,freq:58,freqEnd:42,gain:n,attack:.008,hold:.02,decay:.14}),Q(e,a,{t:i+o,dur:.1,gain:n*.22,filterType:`lowpass`,freq:130,attack:.006,hold:.015,decay:.075}),Z(e,a,{t:i+o+.17,dur:.14,type:`sine`,freq:49,freqEnd:37,gain:n*.62,attack:.006,hold:.015,decay:.11}),o+=t,s++,s>20)break}}),e(`breath-hold`,({audioContext:e,output:t,cue:n})=>{let r=If(n),i=e.currentTime+.02,a=Rf(e,t,`white`,`bandpass`,640,.75,1e-4);Tf(a.gain.gain,i,.026,.9,Math.max(.1,r-2.2),1.1),a.src.start(i),a.src.stop(i+r+.05);let o=e.createOscillator();return o.frequency.value=.42,wf(o,Sf(e,.007,a.gain.gain)),o.start(i),o.stop(i+r+.05),$([a.src,o])}),e(`impact-thud`,({audioContext:e,output:t})=>{let n=e.currentTime+.02;Z(e,t,{t:n,dur:.36,type:`sine`,freq:66,freqEnd:34,gain:.34,attack:.004,hold:.02,decay:.3}),Q(e,t,{t:n,dur:.18,gain:.11,filterType:`lowpass`,freq:290,q:.7,attack:.004,hold:.02,decay:.15}),Z(e,t,{t:n+.04,dur:.16,type:`sine`,freq:132,freqEnd:96,gain:.045,attack:.005,hold:.01,decay:.13})}),e(`radio-alarm`,({audioContext:e,output:t,cue:n})=>{let r=If(n),i=e.currentTime+.02,a=e.createGain();a.gain.value=.8,wf(a,Cf(e,`lowpass`,2600,.8),t);let o=a;for(let t=0;t<7;t++){let n=i+.15+t*.62;if(n>i+r-.4)break;Z(e,o,{t:n,dur:.26,type:`square`,freq:t%2?784:988,gain:.028,attack:.008,hold:.16,decay:.06,filter:{type:`bandpass`,freq:1400,q:1.2}}),Q(e,o,{t:n+.3,dur:.18,gain:.028,filterType:`bandpass`,freq:1500,q:1.2,attack:.01,hold:.06,decay:.1})}let s=Rf(e,o,`white`,`bandpass`,1700,.8,1e-4);return Tf(s.gain.gain,i,.03,.2,Math.max(.1,r-1),.6),s.src.start(i),s.src.stop(i+r+.05),$([s.src])}),e(`radio-static`,({audioContext:e,output:t,cue:n})=>{let r=If(n),i=e.currentTime+.02,a=e.createGain();a.gain.value=.85;let o=Cf(e,`lowpass`,2300,.8);wf(a,Cf(e,`highpass`,380,.7),o,t);let s=Rf(e,a,`white`,`bandpass`,1500,.7,1e-4),c=new Float32Array(64),l=hf(gf({cue:n})+9);c[0]=1e-4;for(let e=1;e<64;e++){let t=e/63,n=Math.sin(Math.PI*Math.min(1,t*1.4))*(.45+.55*Math.abs(Math.sin(t*23+1)));c[e]=Math.max(1e-4,.05*n*(.5+l()*.7))}s.gain.gain.setValueAtTime(c[0],i),s.gain.gain.setValueCurveAtTime(c,i+.02,Math.max(.1,r-.08)),s.src.start(i),s.src.stop(i+r+.05),Q(e,a,{t:i,dur:.03,gain:.08,filterType:`bandpass`,freq:1900,q:2.5,attack:.002,hold:.006,decay:.022}),Q(e,a,{t:i+r-.14,dur:.12,gain:.05,filterType:`bandpass`,freq:1600,q:2,attack:.004,hold:.03,decay:.08});for(let t=0;t<6;t++)Q(e,a,{t:i+.15+l()*(r-.5),dur:.03,gain:.03+l()*.02,filterType:`bandpass`,freq:1300+l()*1200,q:3,attack:.002,hold:.004,decay:.02});return $([s.src])}),e(`ice-chimes`,({audioContext:e,output:t,cue:n})=>{let r=If(n),i=e.currentTime+.02,a=e.createGain();a.gain.value=.8,a.connect(t);let o=e.createGain();o.connect(a),o.connect(kf(e,a,`cosmic`,.6));let s=hf(9091),c=[1568,1760,2093,2349.32,2637.02,3135.96,3520,4186.01],l=.2;for(let t=0;t<20;t++){let t=c[Math.floor(s()*c.length)];if(Z(e,o,{t:i+l,dur:2.4,type:`sine`,freq:t*(.995+s()*.01),gain:.013+s()*.012,attack:.01,hold:.02,decay:2.1,pan:(s()-.5)*1.2}),Z(e,o,{t:i+l,dur:1.2,type:`sine`,freq:t*2.01,gain:.004,attack:.005,hold:.01,decay:1,pan:(s()-.5)*1.2}),l+=.18+s()*.34,l>r-1.6)break}Q(e,o,{t:i,dur:r-.5,gain:.012,filterType:`highpass`,freq:5200,q:.7,attack:1,hold:r-3,decay:1.2})})}function Bf(e){let t=(t,n)=>{e.define(t,n)};Ff(t),zf(t)}function Vf(){let e=document.getElementById(`stage`),t=new Rc,n=new Cc({antialias:!0,alpha:!1,powerPreference:`high-performance`});n.setClearColor(132106,1),n.outputColorSpace=ze,n.toneMapping=4,n.toneMappingExposure=1.08,n.shadowMap.enabled=!0,n.shadowMap.type=2,n.domElement.setAttribute(`aria-label`,`陨石子弹 电影画面`),n.domElement.setAttribute(`tabindex`,`0`);let r=new $r;r.background=new F(132106);let i=new Wr(40,16/9,.05,1600);i.position.set(0,5,38),i.lookAt(0,2,-14);let a=new wl,o=new Fu,s=new Iu,c=new Ru,l=new zu,u=new Bu,d=new yd;for(let e of[a,o,s,c,l,u,d])r.add(e.group);let f={scene:r,camera:i,renderer:n,overlay:t,hutong:a,collector:o,briefing:s,hall:c,workshop:l,basement:u,orbit:d,activeSet:``};Mc(df,348);let p=new Map,m=0,h=e=>{let t=++m,n=!1,r=0,i=0,a=()=>{n=!0,r&&window.clearTimeout(r),i&&window.cancelAnimationFrame(i),p.delete(t)},o=t=>{n||(a(),e(t))};return r=window.setTimeout(()=>o(performance.now()),45),i=window.requestAnimationFrame(e=>o(e)),p.set(t,{cancel:a}),t},g=e=>{let t=p.get(e);t&&t.cancel()},_=new Nc({duration:348,context:f,shots:uf(f),cues:[...df,...ff],requestFrame:h,cancelFrame:g}),v=new Ec(_);Bf(v);let y=new Pc({player:_,renderer:n,scene:r,camera:()=>f.camera,container:e,maxPixelRatio:2}),b=Lc({player:_,audio:v});_.addTypedEventListener(`statechange`,e=>{e.detail.state===`playing`&&(v.setGroupGain(`music`,.82),v.setGroupGain(`amb`,.92),v.setGroupGain(`sfx`,.96),v.setGroupGain(`foley`,.95),v.setGroupGain(`space`,1),v.setGroupGain(`radio`,.95)),x()}),_.addTypedEventListener(`frame`,()=>x());function x(){t.setStartHint(!_.isPlaying&&_.currentTime<.2&&_.state!==`ended`)}x(),window.__film={player:_,audio:v,stage:y,controls:b,ctx:f,renderer:n,voiceCues:df,soundCues:ff,totalDuration:348},window.addEventListener(`keydown`,e=>{e.code===`Space`?(e.preventDefault(),_.isPlaying?_.pause():v.unlock().then(()=>_.play())):e.code===`ArrowRight`?_.seek(Math.min(_.duration,_.currentTime+5)):e.code===`ArrowLeft`&&_.seek(Math.max(0,_.currentTime-5))})}document.readyState===`loading`?document.addEventListener(`DOMContentLoaded`,Vf):Vf();