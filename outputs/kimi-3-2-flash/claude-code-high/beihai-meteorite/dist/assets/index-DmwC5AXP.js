(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,ee=1029,O=1030,te=1031,k=1033,ne=33776,A=33777,re=33778,ie=33779,ae=35840,oe=35841,se=35842,ce=35843,le=36196,ue=37492,de=37496,fe=37808,pe=37809,me=37810,he=37811,ge=37812,_e=37813,ve=37814,ye=37815,j=37816,be=37817,xe=37818,Se=37819,M=37820,Ce=37821,N=36492,we=36494,Te=36495,Ee=36283,De=36284,Oe=36285,ke=36286,Ae=2300,je=2301,Me=2302,Ne=2400,Pe=2401,Fe=2402,Ie=3200,Le=3201,Re=`srgb`,ze=`srgb-linear`,Be=`linear`,Ve=`srgb`,He=7680,Ue=35044,We=35048,Ge=2e3,Ke=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},qe=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Je=Math.PI/180,Ye=180/Math.PI;function Xe(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(qe[e&255]+qe[e>>8&255]+qe[e>>16&255]+qe[e>>24&255]+`-`+qe[t&255]+qe[t>>8&255]+`-`+qe[t>>16&15|64]+qe[t>>24&255]+`-`+qe[n&63|128]+qe[n>>8&255]+`-`+qe[n>>16&255]+qe[n>>24&255]+qe[r&255]+qe[r>>8&255]+qe[r>>16&255]+qe[r>>24&255]).toLowerCase()}function Ze(e,t,n){return Math.max(t,Math.min(n,e))}function Qe(e,t){return(e%t+t)%t}function $e(e,t,n){return(1-n)*e+n*t}function et(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function tt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var nt=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(o===0){e[t+0]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=m;return}if(u!==m||s!==d||c!==f||l!==p){let e=1-o,t=s*d+c*f+l*p+u*m,n=t>=0?1:-1,r=1-t*t;if(r>2**-52){let i=Math.sqrt(r),a=Math.atan2(i,t*n);e=Math.sin(e*a)/i,o=Math.sin(o*a)/i}let i=o*n;if(s=s*e+d*i,c=c*e+f*i,l=l*e+p*i,u=u*e+m*i,e===1-o){let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:console.warn(`THREE.Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,i=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+i*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=i,this;let s=1-o*o;if(s<=2**-52){let e=1-t;return this._w=e*a+t*this._w,this._x=e*n+t*this._x,this._y=e*r+t*this._y,this._z=e*i+t*this._z,this.normalize(),this}let c=Math.sqrt(s),l=Math.atan2(c,o),u=Math.sin((1-t)*l)/c,d=Math.sin(t*l)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=i*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class e{constructor(t=0,n=0,r=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=r}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(at.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(at.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return it.copy(this).projectOnVector(e),this.sub(it)}reflect(e){return this.sub(it.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},it=new P,at=new rt,F=class e{constructor(t,n,r,i,a,o,s,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ot.makeScale(e,t)),this}rotate(e){return this.premultiply(ot.makeRotation(-e)),this}translate(e,t){return this.premultiply(ot.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ot=new F;function st(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function ct(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function lt(){let e=ct(`canvas`);return e.style.display=`block`,e}var ut={};function dt(e){e in ut||(ut[e]=!0,console.warn(e))}function ft(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var pt=new F().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mt=new F().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ht(){let e={enabled:!0,workingColorSpace:ze,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n?e:(this.spaces[t].transfer===`srgb`&&(e.r=_t(e.r),e.g=_t(e.g),e.b=_t(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=vt(e.r),e.g=vt(e.g),e.b=vt(e.b)),e)},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Be:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return dt(`THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return dt(`THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ze]:{primaries:t,whitePoint:r,transfer:Be,toXYZ:pt,fromXYZ:mt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:t,whitePoint:r,transfer:Ve,toXYZ:pt,fromXYZ:mt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}}),e}var gt=ht();function _t(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function vt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var yt,bt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{yt===void 0&&(yt=ct(`canvas`)),yt.width=e.width,yt.height=e.height;let t=yt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=yt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ct(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=_t(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(_t(t[e]/255)*255):t[e]=_t(t[e]);return{data:t,width:e.width,height:e.height}}return console.warn(`THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},xt=0,St=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xt++}),this.uuid=Xe(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Ct(r[t].image)):e.push(Ct(r[t]))}else e=Ct(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Ct(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?bt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn(`THREE.Texture: Unable to serialize Texture.`),{})}var wt=0,Tt=new P,Et=class r extends Ke{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wt++}),this.uuid=Xe(),this.name=``,this.source=new St(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new F,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Tt).x}get height(){return this.source.getSize(Tt).y}get depth(){return this.source.getSize(Tt).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Et.DEFAULT_IMAGE=null,Et.DEFAULT_MAPPING=300,Et.DEFAULT_ANISOTROPY=1;var Dt=class e{constructor(t=0,n=0,r=0,i=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ot=class extends Ke{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t);let r=new Et({width:e,height:t,depth:n.depth});this.textures=[];let i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new St(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:`dispose`})}},kt=class extends Ot{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},At=class extends Et{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},jt=class extends Et{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Mt=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Pt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Pt):Pt.fromBufferAttribute(r,t),Pt.applyMatrix4(e.matrixWorld),this.expandByPoint(Pt);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Ft.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Ft.copy(e.boundingBox)),Ft.applyMatrix4(e.matrixWorld),this.union(Ft)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pt),Pt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ht),Ut.subVectors(this.max,Ht),It.subVectors(e.a,Ht),Lt.subVectors(e.b,Ht),Rt.subVectors(e.c,Ht),zt.subVectors(Lt,It),Bt.subVectors(Rt,Lt),Vt.subVectors(It,Rt);let t=[0,-zt.z,zt.y,0,-Bt.z,Bt.y,0,-Vt.z,Vt.y,zt.z,0,-zt.x,Bt.z,0,-Bt.x,Vt.z,0,-Vt.x,-zt.y,zt.x,0,-Bt.y,Bt.x,0,-Vt.y,Vt.x,0];return!Kt(t,It,Lt,Rt,Ut)||(t=[1,0,0,0,1,0,0,0,1],!Kt(t,It,Lt,Rt,Ut))?!1:(Wt.crossVectors(zt,Bt),t=[Wt.x,Wt.y,Wt.z],Kt(t,It,Lt,Rt,Ut))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Nt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Nt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Nt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Nt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Nt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Nt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Nt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Nt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Nt),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Nt=[new P,new P,new P,new P,new P,new P,new P,new P],Pt=new P,Ft=new Mt,It=new P,Lt=new P,Rt=new P,zt=new P,Bt=new P,Vt=new P,Ht=new P,Ut=new P,Wt=new P,Gt=new P;function Kt(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Gt.fromArray(e,a);let o=i.x*Math.abs(Gt.x)+i.y*Math.abs(Gt.y)+i.z*Math.abs(Gt.z),s=t.dot(Gt),c=n.dot(Gt),l=r.dot(Gt);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var qt=new Mt,Jt=new P,Yt=new P,Xt=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?qt.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Jt.subVectors(e,this.center);let t=Jt.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Jt,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yt.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Jt.copy(e.center).add(Yt)),this.expandByPoint(Jt.copy(e.center).sub(Yt))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Zt=new P,Qt=new P,$t=new P,en=new P,tn=new P,nn=new P,rn=new P,an=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zt)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zt.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zt.copy(this.origin).addScaledVector(this.direction,t),Zt.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Qt.copy(e).add(t).multiplyScalar(.5),$t.copy(t).sub(e).normalize(),en.copy(this.origin).sub(Qt);let i=e.distanceTo(t)*.5,a=-this.direction.dot($t),o=en.dot(this.direction),s=-en.dot($t),c=en.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0)if(u=a*s-o,d=a*o-s,p=i*l,u>=0)if(d>=-p)if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c);else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Qt).addScaledVector($t,d),f}intersectSphere(e,t){Zt.subVectors(e.center,this.origin);let n=Zt.dot(this.direction),r=Zt.dot(Zt)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Zt)!==null}intersectTriangle(e,t,n,r,i){tn.subVectors(t,e),nn.subVectors(n,e),rn.crossVectors(tn,nn);let a=this.direction.dot(rn),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;en.subVectors(this.origin,e);let s=o*this.direction.dot(nn.crossVectors(en,nn));if(s<0)return null;let c=o*this.direction.dot(tn.cross(en));if(c<0||s+c>a)return null;let l=-o*en.dot(rn);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},on=class e{constructor(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/sn.setFromMatrixColumn(e,0).length(),i=1/sn.setFromMatrixColumn(e,1).length(),a=1/sn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ln,e,un)}lookAt(e,t,n){let r=this.elements;return pn.subVectors(e,t),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),dn.crossVectors(n,pn),dn.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),dn.crossVectors(n,pn)),dn.normalize(),fn.crossVectors(pn,dn),r[0]=dn.x,r[4]=fn.x,r[8]=pn.x,r[1]=dn.y,r[5]=fn.y,r[9]=pn.y,r[2]=dn.z,r[6]=fn.z,r[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],O=r[2],te=r[6],k=r[10],ne=r[14],A=r[3],re=r[7],ie=r[11],ae=r[15];return i[0]=a*x+o*T+s*O+c*A,i[4]=a*S+o*E+s*te+c*re,i[8]=a*C+o*D+s*k+c*ie,i[12]=a*w+o*ee+s*ne+c*ae,i[1]=l*x+u*T+d*O+f*A,i[5]=l*S+u*E+d*te+f*re,i[9]=l*C+u*D+d*k+f*ie,i[13]=l*w+u*ee+d*ne+f*ae,i[2]=p*x+m*T+h*O+g*A,i[6]=p*S+m*E+h*te+g*re,i[10]=p*C+m*D+h*k+g*ie,i[14]=p*w+m*ee+h*ne+g*ae,i[3]=_*x+v*T+y*O+b*A,i[7]=_*S+v*E+y*te+b*re,i[11]=_*C+v*D+y*k+b*ie,i[15]=_*w+v*ee+y*ne+b*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15];return p*(+i*s*u-r*c*u-i*o*d+n*c*d+r*o*f-n*s*f)+m*(+t*s*f-t*c*d+i*a*d-r*a*f+r*c*l-i*s*l)+h*(+t*c*u-t*o*f-i*a*u+n*a*f+i*o*l-n*c*l)+g*(-r*o*l-t*s*u+t*o*d+r*a*u-n*a*d+n*s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=u*h*c-m*d*c+m*s*f-o*h*f-u*s*g+o*d*g,v=p*d*c-l*h*c-p*s*f+a*h*f+l*s*g-a*d*g,y=l*m*c-p*u*c+p*o*f-a*m*f-l*o*g+a*u*g,b=p*u*s-l*m*s-p*o*d+a*m*d+l*o*h-a*u*h,x=t*_+n*v+r*y+i*b;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=_*S,e[1]=(m*d*i-u*h*i-m*r*f+n*h*f+u*r*g-n*d*g)*S,e[2]=(o*h*i-m*s*i+m*r*c-n*h*c-o*r*g+n*s*g)*S,e[3]=(u*s*i-o*d*i-u*r*c+n*d*c+o*r*f-n*s*f)*S,e[4]=v*S,e[5]=(l*h*i-p*d*i+p*r*f-t*h*f-l*r*g+t*d*g)*S,e[6]=(p*s*i-a*h*i-p*r*c+t*h*c+a*r*g-t*s*g)*S,e[7]=(a*d*i-l*s*i+l*r*c-t*d*c-a*r*f+t*s*f)*S,e[8]=y*S,e[9]=(p*u*i-l*m*i-p*n*f+t*m*f+l*n*g-t*u*g)*S,e[10]=(a*m*i-p*o*i+p*n*c-t*m*c-a*n*g+t*o*g)*S,e[11]=(l*o*i-a*u*i-l*n*c+t*u*c+a*n*f-t*o*f)*S,e[12]=b*S,e[13]=(l*m*r-p*u*r+p*n*d-t*m*d-l*n*h+t*u*h)*S,e[14]=(p*o*r-a*m*r-p*n*s+t*m*s+a*n*h-t*o*h)*S,e[15]=(a*u*r-l*o*r+l*n*s-t*u*s-a*n*d+t*o*d)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,i=sn.set(r[0],r[1],r[2]).length(),a=sn.set(r[4],r[5],r[6]).length(),o=sn.set(r[8],r[9],r[10]).length();this.determinant()<0&&(i=-i),e.x=r[12],e.y=r[13],e.z=r[14],cn.copy(this);let s=1/i,c=1/a,l=1/o;return cn.elements[0]*=s,cn.elements[1]*=s,cn.elements[2]*=s,cn.elements[4]*=c,cn.elements[5]*=c,cn.elements[6]*=c,cn.elements[8]*=l,cn.elements[9]*=l,cn.elements[10]*=l,t.setFromRotationMatrix(cn),n.x=i,n.y=a,n.z=o,this}makePerspective(e,t,n,r,i,a,o=Ge,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ge,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},sn=new P,cn=new on,ln=new P(0,0,0),un=new P(1,1,1),dn=new P,fn=new P,pn=new P,mn=new on,hn=new rt,gn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-Ze(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(Ze(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn(`THREE.Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hn.setFromEuler(this),this.setFromQuaternion(hn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gn.DEFAULT_ORDER=`XYZ`;var _n=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&(1<<e|0))}},vn=0,yn=new P,bn=new rt,xn=new on,Sn=new P,Cn=new P,wn=new P,Tn=new rt,En=new P(1,0,0),Dn=new P(0,1,0),On=new P(0,0,1),kn={type:`added`},An={type:`removed`},jn={type:`childadded`,child:null},Mn={type:`childremoved`,child:null},Nn=class e extends Ke{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vn++}),this.uuid=Xe(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new P,n=new gn,r=new rt,i=new P(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new on},normalMatrix:{value:new F}}),this.matrix=new on,this.matrixWorld=new on,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _n,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bn.setFromAxisAngle(e,t),this.quaternion.multiply(bn),this}rotateOnWorldAxis(e,t){return bn.setFromAxisAngle(e,t),this.quaternion.premultiply(bn),this}rotateX(e){return this.rotateOnAxis(En,e)}rotateY(e){return this.rotateOnAxis(Dn,e)}rotateZ(e){return this.rotateOnAxis(On,e)}translateOnAxis(e,t){return yn.copy(e).applyQuaternion(this.quaternion),this.position.add(yn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(En,e)}translateY(e){return this.translateOnAxis(Dn,e)}translateZ(e){return this.translateOnAxis(On,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Sn.copy(e):Sn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Cn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xn.lookAt(Cn,Sn,this.up):xn.lookAt(Sn,Cn,this.up),this.quaternion.setFromRotationMatrix(xn),r&&(xn.extractRotation(r.matrixWorld),bn.setFromRotationMatrix(xn),this.quaternion.premultiply(bn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(console.error(`THREE.Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kn),jn.child=e,this.dispatchEvent(jn),jn.child=null):console.error(`THREE.Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(An),Mn.child=e,this.dispatchEvent(Mn),Mn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kn),jn.child=e,this.dispatchEvent(jn),jn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cn,e,wn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cn,Tn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++)e[t].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material);if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};Nn.DEFAULT_UP=new P(0,1,0),Nn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pn=new P,Fn=new P,In=new P,Ln=new P,Rn=new P,zn=new P,Bn=new P,Vn=new P,Hn=new P,Un=new P,Wn=new Dt,Gn=new Dt,Kn=new Dt,qn=class e{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Pn.subVectors(e,t),r.cross(Pn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Pn.subVectors(r,t),Fn.subVectors(n,t),In.subVectors(e,t);let a=Pn.dot(Pn),o=Pn.dot(Fn),s=Pn.dot(In),c=Fn.dot(Fn),l=Fn.dot(In),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ln)!==null&&Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ln)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ln.x),s.addScaledVector(a,Ln.y),s.addScaledVector(o,Ln.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Wn.setScalar(0),Gn.setScalar(0),Kn.setScalar(0),Wn.fromBufferAttribute(e,t),Gn.fromBufferAttribute(e,n),Kn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Wn,i.x),a.addScaledVector(Gn,i.y),a.addScaledVector(Kn,i.z),a}static isFrontFacing(e,t,n,r){return Pn.subVectors(n,t),Fn.subVectors(e,t),Pn.cross(Fn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pn.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),Pn.cross(Fn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Rn.subVectors(r,n),zn.subVectors(i,n),Vn.subVectors(e,n);let s=Rn.dot(Vn),c=zn.dot(Vn);if(s<=0&&c<=0)return t.copy(n);Hn.subVectors(e,r);let l=Rn.dot(Hn),u=zn.dot(Hn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(Rn,a);Un.subVectors(e,i);let f=Rn.dot(Un),p=zn.dot(Un);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(zn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Bn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Bn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Rn,a).addScaledVector(zn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Jn={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},Xn={h:0,s:0,l:0};function Zn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Qn=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Re){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=gt.workingColorSpace){if(e=Qe(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Zn(i,r,e+1/3),this.g=Zn(i,r,e),this.b=Zn(i,r,e-1/3)}return gt.colorSpaceToWorking(this,r),this}setStyle(e,t=Re){function n(t){t!==void 0&&parseFloat(t)<1&&console.warn(`THREE.Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:console.warn(`THREE.Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);console.warn(`THREE.Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Re){let n=Jn[e.toLowerCase()];return n===void 0?console.warn(`THREE.Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_t(e.r),this.g=_t(e.g),this.b=_t(e.b),this}copyLinearToSRGB(e){return this.r=vt(e.r),this.g=vt(e.g),this.b=vt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Re){return gt.workingToColorSpace($n.copy(this),e),Math.round(Ze($n.r*255,0,255))*65536+Math.round(Ze($n.g*255,0,255))*256+Math.round(Ze($n.b*255,0,255))}getHexString(e=Re){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace($n.copy(this),t);let n=$n.r,r=$n.g,i=$n.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace($n.copy(this),t),e.r=$n.r,e.g=$n.g,e.b=$n.b,e}getStyle(e=Re){gt.workingToColorSpace($n.copy(this),e);let t=$n.r,n=$n.g,r=$n.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Yn),this.setHSL(Yn.h+e,Yn.s+t,Yn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yn),e.getHSL(Xn);let n=$e(Yn.h,Xn.h,t),r=$e(Yn.s,Xn.s,t),i=$e(Yn.l,Xn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$n=new Qn;Qn.NAMES=Jn;var er=0,tr=class extends Ke{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:er++}),this.uuid=Xe(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qn(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=He,this.stencilZFail=He,this.stencilZPass=He,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},I=class extends tr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Qn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},nr=new P,rr=new nt,ir=0,ar=class{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ir++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ue,this.updateRanges=[],this.gpuType=h,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)rr.fromBufferAttribute(this,t),rr.applyMatrix3(e),this.setXY(t,rr.x,rr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)nr.fromBufferAttribute(this,t),nr.applyMatrix3(e),this.setXYZ(t,nr.x,nr.y,nr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)nr.fromBufferAttribute(this,t),nr.applyMatrix4(e),this.setXYZ(t,nr.x,nr.y,nr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nr.fromBufferAttribute(this,t),nr.applyNormalMatrix(e),this.setXYZ(t,nr.x,nr.y,nr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nr.fromBufferAttribute(this,t),nr.transformDirection(e),this.setXYZ(t,nr.x,nr.y,nr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=et(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=tt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=et(t,this.array)),t}setX(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=et(t,this.array)),t}setY(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=et(t,this.array)),t}setZ(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=et(t,this.array)),t}setW(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),r=tt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),r=tt(r,this.array),i=tt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}},or=class extends ar{constructor(e,t,n){super(new Uint16Array(e),t,n)}},sr=class extends ar{constructor(e,t,n){super(new Uint32Array(e),t,n)}},cr=class extends ar{constructor(e,t,n){super(new Float32Array(e),t,n)}},lr=0,ur=new on,dr=new Nn,fr=new P,pr=new Mt,mr=new Mt,hr=new P,gr=class e extends Ke{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lr++}),this.uuid=Xe(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(st(e)?sr:or)(e,1):e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new F().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ur.makeRotationFromQuaternion(e),this.applyMatrix4(ur),this}rotateX(e){return ur.makeRotationX(e),this.applyMatrix4(ur),this}rotateY(e){return ur.makeRotationY(e),this.applyMatrix4(ur),this}rotateZ(e){return ur.makeRotationZ(e),this.applyMatrix4(ur),this}translate(e,t,n){return ur.makeTranslation(e,t,n),this.applyMatrix4(ur),this}scale(e,t,n){return ur.makeScale(e,t,n),this.applyMatrix4(ur),this}lookAt(e){return dr.lookAt(e),dr.updateMatrix(),this.applyMatrix4(dr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new cr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&console.warn(`THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error(`THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];pr.setFromBufferAttribute(n),this.morphTargetsRelative?(hr.addVectors(this.boundingBox.min,pr.min),this.boundingBox.expandByPoint(hr),hr.addVectors(this.boundingBox.max,pr.max),this.boundingBox.expandByPoint(hr)):(this.boundingBox.expandByPoint(pr.min),this.boundingBox.expandByPoint(pr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error(`THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error(`THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(pr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];mr.setFromBufferAttribute(n),this.morphTargetsRelative?(hr.addVectors(pr.min,mr.min),pr.expandByPoint(hr),hr.addVectors(pr.max,mr.max),pr.expandByPoint(hr)):(pr.expandByPoint(mr.min),pr.expandByPoint(mr.max))}pr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)hr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(hr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)hr.fromBufferAttribute(a,t),o&&(fr.fromBufferAttribute(e,t),hr.add(fr)),r=Math.max(r,n.distanceToSquared(hr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error(`THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new ar(new Float32Array(4*n.count),4));let a=this.getAttribute(`tangent`),o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new P,s[e]=new P;let c=new P,l=new P,u=new P,d=new nt,f=new nt,p=new nt,m=new P,h=new P;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new P,y=new P,b=new P,x=new P;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new ar(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new P,i=new P,a=new P,o=new P,s=new P,c=new P,l=new P,u=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)hr.fromBufferAttribute(e,t),hr.normalize(),e.setXYZ(t,hr.x,hr.y,hr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ar(a,r,i)}if(this.index===null)return console.warn(`THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},_r=new on,vr=new an,yr=new Xt,br=new P,xr=new P,Sr=new P,Cr=new P,wr=new P,Tr=new P,Er=new P,Dr=new P,L=class extends Nn{constructor(e=new gr,t=new I){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Tr.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(wr.fromBufferAttribute(s,e),a?Tr.addScaledVector(wr,r):Tr.addScaledVector(wr.sub(t),r))}t.add(Tr)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yr.copy(n.boundingSphere),yr.applyMatrix4(i),vr.copy(e.ray).recast(e.near),!(yr.containsPoint(vr.origin)===!1&&(vr.intersectSphere(yr,br)===null||vr.origin.distanceToSquared(br)>(e.far-e.near)**2))&&(_r.copy(i).invert(),vr.copy(e.ray).applyMatrix4(_r),(n.boundingBox===null||vr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,vr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null)if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=kr(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=kr(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}else if(s!==void 0)if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=kr(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=kr(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}};function Or(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Dr.copy(s),Dr.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Dr);return l<n.near||l>n.far?null:{distance:l,point:Dr.clone(),object:e}}function kr(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,xr),e.getVertexPosition(c,Sr),e.getVertexPosition(l,Cr);let u=Or(e,t,n,r,xr,Sr,Cr,Er);if(u){let e=new P;qn.getBarycoord(Er,xr,Sr,Cr,e),i&&(u.uv=qn.getInterpolatedAttribute(i,s,c,l,e,new nt)),a&&(u.uv1=qn.getInterpolatedAttribute(a,s,c,l,e,new nt)),o&&(u.normal=qn.getInterpolatedAttribute(o,s,c,l,e,new P),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new P,materialIndex:0};qn.getNormal(xr,Sr,Cr,t.normal),u.face=t,u.barycoord=e}return u}var R=class e extends gr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new cr(c,3)),this.setAttribute(`normal`,new cr(l,3)),this.setAttribute(`uv`,new cr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new P;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ar(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone():Array.isArray(i)?t[n][r]=i.slice():t[n][r]=i}}return t}function jr(e){let t={};for(let n=0;n<e.length;n++){let r=Ar(e[n]);for(let e in r)t[e]=r[e]}return t}function Mr(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Nr(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:gt.workingColorSpace}var Pr={clone:Ar,merge:jr},Fr=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ir=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Lr=class extends tr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fr,this.fragmentShader=Ir,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ar(e.uniforms),this.uniformsGroups=Mr(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Rr=class extends Nn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new on,this.projectionMatrix=new on,this.projectionMatrixInverse=new on,this.coordinateSystem=Ge,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zr=new P,Br=new nt,Vr=new nt,Hr=class extends Rr{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ye*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Je*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ye*2*Math.atan(Math.tan(Je*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zr.x,zr.y).multiplyScalar(-e/zr.z),zr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zr.x,zr.y).multiplyScalar(-e/zr.z)}getViewSize(e,t){return this.getViewBounds(e,Br,Vr),t.subVectors(Vr,Br)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Je*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ur=-90,Wr=1,Gr=class extends Nn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Hr(Ur,Wr,e,t);r.layers=this.layers,this.add(r);let i=new Hr(Ur,Wr,e,t);i.layers=this.layers,this.add(i);let a=new Hr(Ur,Wr,e,t);a.layers=this.layers,this.add(a);let o=new Hr(Ur,Wr,e,t);o.layers=this.layers,this.add(o);let s=new Hr(Ur,Wr,e,t);s.layers=this.layers,this.add(s);let c=new Hr(Ur,Wr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,i),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,s),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Kr=class extends Et{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qr=class extends kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Kr(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new R(5,5,5),i=new Lr({name:`CubemapFromEquirect`,uniforms:Ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new L(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new Gr(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},z=class extends Nn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Jr={type:`move`},Yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new z,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new z,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new z,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Jr)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new z;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Xr=class extends Nn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Zr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Ue,this.updateRanges=[],this.version=0,this.uuid=Xe()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xe()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xe()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Qr=new P,$r=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Qr.fromBufferAttribute(this,t),Qr.applyMatrix4(e),this.setXYZ(t,Qr.x,Qr.y,Qr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qr.fromBufferAttribute(this,t),Qr.applyNormalMatrix(e),this.setXYZ(t,Qr.x,Qr.y,Qr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qr.fromBufferAttribute(this,t),Qr.transformDirection(e),this.setXYZ(t,Qr.x,Qr.y,Qr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=et(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=tt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=et(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=et(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=et(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=et(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),r=tt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),r=tt(r,this.array),i=tt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){console.log(`THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new ar(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log(`THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ei=class extends tr{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new Qn(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ti,ni=new P,ri=new P,ii=new P,ai=new nt,oi=new nt,si=new on,ci=new P,li=new P,ui=new P,di=new nt,fi=new nt,pi=new nt,mi=class extends Nn{constructor(e=new ei){if(super(),this.isSprite=!0,this.type=`Sprite`,ti===void 0){ti=new gr;let e=new Zr(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);ti.setIndex([0,1,2,0,2,3]),ti.setAttribute(`position`,new $r(e,3,0,!1)),ti.setAttribute(`uv`,new $r(e,2,3,!1))}this.geometry=ti,this.material=e,this.center=new nt(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error(`THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ri.setFromMatrixScale(this.matrixWorld),si.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ii.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ri.multiplyScalar(-ii.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;hi(ci.set(-.5,-.5,0),ii,a,ri,r,i),hi(li.set(.5,-.5,0),ii,a,ri,r,i),hi(ui.set(.5,.5,0),ii,a,ri,r,i),di.set(0,0),fi.set(1,0),pi.set(1,1);let o=e.ray.intersectTriangle(ci,li,ui,!1,ni);if(o===null&&(hi(li.set(-.5,.5,0),ii,a,ri,r,i),fi.set(0,1),o=e.ray.intersectTriangle(ci,ui,li,!1,ni),o===null))return;let s=e.ray.origin.distanceTo(ni);s<e.near||s>e.far||t.push({distance:s,point:ni.clone(),uv:qn.getInterpolation(ni,ci,li,ui,di,fi,pi,new nt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function hi(e,t,n,r,i,a){ai.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?oi.copy(ai):(oi.x=a*ai.x-i*ai.y,oi.y=i*ai.x+a*ai.y),e.copy(t),e.x+=oi.x,e.y+=oi.y,e.applyMatrix4(si)}var gi=class extends Et{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_i=class extends ar{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},vi=new on,yi=new on,bi=[],xi=new Mt,Si=new on,Ci=new L,wi=new Xt,Ti=class extends L{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _i(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Si)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Mt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vi),xi.copy(e.boundingBox).applyMatrix4(vi),this.boundingBox.union(xi)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vi),wi.copy(e.boundingSphere).applyMatrix4(vi),this.boundingSphere.union(wi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ci.geometry=this.geometry,Ci.material=this.material,Ci.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wi.copy(this.boundingSphere),wi.applyMatrix4(n),e.ray.intersectsSphere(wi)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,vi),yi.multiplyMatrices(n,vi),Ci.matrixWorld=yi,Ci.raycast(e,bi);for(let e=0,n=bi.length;e<n;e++){let n=bi[e];n.instanceId=i,n.object=this,t.push(n)}bi.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new _i(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new gi(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;i[s]=o,i.set(n,s+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:`dispose`}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ei=new P,Di=new P,Oi=new F,ki=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ei.subVectors(n,t).cross(Di.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ei),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let i=-(e.start.dot(this.normal)+this.constant)/r;return i<0||i>1?null:t.copy(e.start).addScaledVector(n,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Oi.getNormalMatrix(e),r=this.coplanarPoint(Ei).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ai=new Xt,ji=new nt(.5,.5),Mi=new P,Ni=class{constructor(e=new ki,t=new ki,n=new ki,r=new ki,i=new ki,a=new ki){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ge,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(e){return Ai.center.set(0,0,0),Ai.radius=.7071067811865476+ji.distanceTo(e.center),Ai.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Mi.x=r.normal.x>0?e.max.x:e.min.x,Mi.y=r.normal.y>0?e.max.y:e.min.y,Mi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Mi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pi=class extends tr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new Qn(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fi=new on,Ii=new an,Li=new Xt,Ri=new P,zi=class extends Nn{constructor(e=new gr,t=new Pi){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Li.copy(n.boundingSphere),Li.applyMatrix4(r),Li.radius+=i,e.ray.intersectsSphere(Li)===!1)return;Fi.copy(r).invert(),Ii.copy(e.ray).applyMatrix4(Fi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Ri.fromBufferAttribute(l,n),Bi(Ri,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Ri.fromBufferAttribute(l,a),Bi(Ri,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Bi(e,t,n,r,i,a,o){let s=Ii.distanceSqToPoint(e);if(s<n){let n=new P;Ii.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Vi=class extends Et{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Hi=class extends Et{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new St(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ui=class extends Et{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Wi=class e extends gr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new cr(p,3)),this.setAttribute(`normal`,new cr(m,3)),this.setAttribute(`uv`,new cr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},B=class extends tr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new Qn(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Gi=class extends tr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Ie,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ki=class extends tr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function qi(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Ji(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var Yi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},Xi=class extends Yi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ne,endingEnd:Ne}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Pe:i=e,o=2*t-n;break;case Fe:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Pe:a=e,s=2*n-t;break;case Fe:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Zi=class extends Yi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Qi=class extends Yi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},$i=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=qi(t,this.TimeBufferType),this.values=qi(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:qi(e.times,Array),values:qi(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Qi(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zi(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xi(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ae:t=this.InterpolantFactoryMethodDiscrete;break;case je:t=this.InterpolantFactoryMethodLinear;break;case Me:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t);return console.warn(`THREE.KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ae;case this.InterpolantFactoryMethodLinear:return je;case this.InterpolantFactoryMethodSmooth:return Me}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error(`THREE.KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(console.error(`THREE.KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){console.error(`THREE.KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){console.error(`THREE.KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ji(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){console.error(`THREE.KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Me,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0]))if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};$i.prototype.ValueTypeName=``,$i.prototype.TimeBufferType=Float32Array,$i.prototype.ValueBufferType=Float32Array,$i.prototype.DefaultInterpolation=je;var ea=class extends $i{constructor(e,t,n){super(e,t,n)}};ea.prototype.ValueTypeName=`bool`,ea.prototype.ValueBufferType=Array,ea.prototype.DefaultInterpolation=Ae,ea.prototype.InterpolantFactoryMethodLinear=void 0,ea.prototype.InterpolantFactoryMethodSmooth=void 0;var ta=class extends $i{constructor(e,t,n,r){super(e,t,n,r)}};ta.prototype.ValueTypeName=`color`;var na=class extends $i{constructor(e,t,n,r){super(e,t,n,r)}};na.prototype.ValueTypeName=`number`;var ra=class extends Yi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)rt.slerpFlat(i,0,a,c-o,a,c,s);return i}},ia=class extends $i{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ra(this.times,this.values,this.getValueSize(),e)}};ia.prototype.ValueTypeName=`quaternion`,ia.prototype.InterpolantFactoryMethodSmooth=void 0;var aa=class extends $i{constructor(e,t,n){super(e,t,n)}};aa.prototype.ValueTypeName=`string`,aa.prototype.ValueBufferType=Array,aa.prototype.DefaultInterpolation=Ae,aa.prototype.InterpolantFactoryMethodLinear=void 0,aa.prototype.InterpolantFactoryMethodSmooth=void 0;var oa=class extends $i{constructor(e,t,n,r){super(e,t,n,r)}};oa.prototype.ValueTypeName=`vector`;var sa=class extends Nn{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Qn(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ca=class extends sa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qn(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},la=new on,ua=new P,da=new P,fa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new on,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ni,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ua.setFromMatrixPosition(e.matrixWorld),t.position.copy(ua),da.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(da),t.updateMatrixWorld(),la.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(la,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(la)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},pa=class extends fa{constructor(){super(new Hr(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ye*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ma=class extends sa{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.target=new Nn,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new pa}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ha=new on,ga=new P,_a=new P,va=class extends fa{constructor(){super(new Hr(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new nt(4,2),this._viewportCount=6,this._viewports=[new Dt(2,1,1,1),new Dt(0,1,1,1),new Dt(3,1,1,1),new Dt(1,1,1,1),new Dt(3,0,1,1),new Dt(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,i=e.distance||n.far;i!==n.far&&(n.far=i,n.updateProjectionMatrix()),ga.setFromMatrixPosition(e.matrixWorld),n.position.copy(ga),_a.copy(n.position),_a.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(_a),n.updateMatrixWorld(),r.makeTranslation(-ga.x,-ga.y,-ga.z),ha.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ha,n.coordinateSystem,n.reversedDepth)}},ya=class extends sa{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new va}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ba=class extends Rr{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xa=class extends fa{constructor(){super(new ba(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sa=class extends sa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.target=new Nn,this.shadow=new xa}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ca=class extends Hr{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},wa=`\\[\\]\\.:\\/`,Ta=RegExp(`[\\[\\]\\.:\\/]`,`g`),Ea=`[^\\[\\]\\.:\\/]`,Da=`[^`+wa.replace(`\\.`,``)+`]`,Oa=`((?:WC+[\\/:])*)`.replace(`WC`,Ea),ka=`(WCOD+)?`.replace(`WCOD`,Da),Aa=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Ea),ja=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Ea),Ma=RegExp(`^`+Oa+ka+Aa+ja+`$`),Na=[`material`,`materials`,`bones`,`map`],Pa=class{constructor(e,t,n){let r=n||Fa.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Fa=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Ta,``)}static parseTrackName(e){let t=Ma.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Na.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn(`THREE.PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){console.error(`THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){console.error(`THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){console.error(`THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error(`THREE.PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){console.error(`THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;console.error(`THREE.PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fa.Composite=Pa,Fa.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Fa.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Fa.prototype.GetterByBindingType=[Fa.prototype._getValue_direct,Fa.prototype._getValue_array,Fa.prototype._getValue_arrayElement,Fa.prototype._getValue_toArray],Fa.prototype.SetterByBindingTypeAndVersioning=[[Fa.prototype._setValue_direct,Fa.prototype._setValue_direct_setNeedsUpdate,Fa.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fa.prototype._setValue_array,Fa.prototype._setValue_array_setNeedsUpdate,Fa.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fa.prototype._setValue_arrayElement,Fa.prototype._setValue_arrayElement_setNeedsUpdate,Fa.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fa.prototype._setValue_fromArray,Fa.prototype._setValue_fromArray_setNeedsUpdate,Fa.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function Ia(e,t,n,r){let i=La(r);switch(n){case S:return e*t;case D:return e*t/i.components*i.byteLength;case ee:return e*t/i.components*i.byteLength;case O:return e*t*2/i.components*i.byteLength;case te:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:return e*t*4/i.components*i.byteLength;case k:return e*t*4/i.components*i.byteLength;case ne:case A:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case re:case ie:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case oe:case ce:return Math.max(e,16)*Math.max(t,8)/4;case ae:case se:return Math.max(e,8)*Math.max(t,8)/2;case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case j:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case M:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ce:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case N:case we:case Te:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ee:case De:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Oe:case ke:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function La(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`180`}})),typeof window<`u`&&(window.__THREE__?console.warn(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`180`);function Ra(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function za(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Ba={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},V={common:{diffuse:{value:new Qn(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new F},alphaMap:{value:null},alphaMapTransform:{value:new F},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new F}},envmap:{envMap:{value:null},envMapRotation:{value:new F},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new F}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new F}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new F},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new F},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new F},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new F}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new F}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new F}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qn(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qn(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new F},alphaTest:{value:0},uvTransform:{value:new F}},sprite:{diffuse:{value:new Qn(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new F},alphaMap:{value:null},alphaMapTransform:{value:new F},alphaTest:{value:0}}},Va={basic:{uniforms:jr([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.fog]),vertexShader:Ba.meshbasic_vert,fragmentShader:Ba.meshbasic_frag},lambert:{uniforms:jr([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.fog,V.lights,{emissive:{value:new Qn(0)}}]),vertexShader:Ba.meshlambert_vert,fragmentShader:Ba.meshlambert_frag},phong:{uniforms:jr([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.fog,V.lights,{emissive:{value:new Qn(0)},specular:{value:new Qn(1118481)},shininess:{value:30}}]),vertexShader:Ba.meshphong_vert,fragmentShader:Ba.meshphong_frag},standard:{uniforms:jr([V.common,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.roughnessmap,V.metalnessmap,V.fog,V.lights,{emissive:{value:new Qn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ba.meshphysical_vert,fragmentShader:Ba.meshphysical_frag},toon:{uniforms:jr([V.common,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.gradientmap,V.fog,V.lights,{emissive:{value:new Qn(0)}}]),vertexShader:Ba.meshtoon_vert,fragmentShader:Ba.meshtoon_frag},matcap:{uniforms:jr([V.common,V.bumpmap,V.normalmap,V.displacementmap,V.fog,{matcap:{value:null}}]),vertexShader:Ba.meshmatcap_vert,fragmentShader:Ba.meshmatcap_frag},points:{uniforms:jr([V.points,V.fog]),vertexShader:Ba.points_vert,fragmentShader:Ba.points_frag},dashed:{uniforms:jr([V.common,V.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ba.linedashed_vert,fragmentShader:Ba.linedashed_frag},depth:{uniforms:jr([V.common,V.displacementmap]),vertexShader:Ba.depth_vert,fragmentShader:Ba.depth_frag},normal:{uniforms:jr([V.common,V.bumpmap,V.normalmap,V.displacementmap,{opacity:{value:1}}]),vertexShader:Ba.meshnormal_vert,fragmentShader:Ba.meshnormal_frag},sprite:{uniforms:jr([V.sprite,V.fog]),vertexShader:Ba.sprite_vert,fragmentShader:Ba.sprite_frag},background:{uniforms:{uvTransform:{value:new F},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ba.background_vert,fragmentShader:Ba.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new F}},vertexShader:Ba.backgroundCube_vert,fragmentShader:Ba.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ba.cube_vert,fragmentShader:Ba.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ba.equirect_vert,fragmentShader:Ba.equirect_frag},distanceRGBA:{uniforms:jr([V.common,V.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ba.distanceRGBA_vert,fragmentShader:Ba.distanceRGBA_frag},shadow:{uniforms:jr([V.lights,V.fog,{color:{value:new Qn(0)},opacity:{value:1}}]),vertexShader:Ba.shadow_vert,fragmentShader:Ba.shadow_frag}};Va.physical={uniforms:jr([Va.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new F},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new F},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new F},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new F},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new F},sheen:{value:0},sheenColor:{value:new Qn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new F},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new F},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new F},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new F},attenuationDistance:{value:0},attenuationColor:{value:new Qn(0)},specularColor:{value:new Qn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new F},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new F},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new F}}]),vertexShader:Ba.meshphysical_vert,fragmentShader:Ba.meshphysical_frag};var Ha={r:0,b:0,g:0},Ua=new gn,Wa=new on;function Ga(e,t,n,r,i,a,o){let s=new Qn(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let r=e.isScene===!0?e.background:null;return r&&r.isTexture&&(r=(e.backgroundBlurriness>0?n:t).get(r)),r}function h(t){let n=!1,i=m(t);i===null?_(s,c):i&&i.isColor&&(_(i,1),n=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(t,n){let r=m(n);r&&(r.isCubeTexture||r.mapping===306)?(u===void 0&&(u=new L(new R(1,1,1),new Lr({name:`BackgroundCubeMaterial`,uniforms:Ar(Va.backgroundCube.uniforms),vertexShader:Va.backgroundCube.vertexShader,fragmentShader:Va.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Ua.copy(n.backgroundRotation),Ua.x*=-1,Ua.y*=-1,Ua.z*=-1,r.isCubeTexture&&r.isRenderTargetTexture===!1&&(Ua.y*=-1,Ua.z*=-1),u.material.uniforms.envMap.value=r,u.material.uniforms.flipEnvMap.value=r.isCubeTexture&&r.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Wa.makeRotationFromEuler(Ua)),u.material.toneMapped=gt.getTransfer(r.colorSpace)!==Ve,(d!==r||f!==r.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):r&&r.isTexture&&(l===void 0&&(l=new L(new Wi(2,2),new Lr({name:`BackgroundMaterial`,uniforms:Ar(Va.background.uniforms),vertexShader:Va.background.vertexShader,fragmentShader:Va.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=r,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=gt.getTransfer(r.colorSpace)!==Ve,r.matrixAutoUpdate===!0&&r.updateMatrix(),l.material.uniforms.uvTransform.value.copy(r.matrix),(d!==r||f!==r.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))}function _(t,n){t.getRGB(Ha,Nr(e)),r.buffers.color.setClear(Ha.r,Ha.g,Ha.b,n,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,_(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,_(s,c)},render:h,addToRenderList:g,dispose:v}}function Ka(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n){let i=n.wireframe===!0,a=r[e.id];a===void 0&&(a={},r[e.id]=a);let o=a[t.id];o===void 0&&(o={},a[t.id]=o);let s=o[i];return s===void 0&&(s=f(c()),o[i]=s),s}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){w();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n)u(n[e].object),delete n[e];delete t[e]}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n)u(n[e].object),delete n[e];delete t[e]}delete r[e.id]}function C(e){for(let t in r){let n=r[t];if(n[e.id]===void 0)continue;let i=n[e.id];for(let e in i)u(i[e].object),delete i[e];delete n[e.id]}}function w(){T(),o=!0,a!==i&&(a=i,l(a.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:w,resetDefaultState:T,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function qa(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}function c(e,i,a,s){if(a===0)return;let c=t.get(`WEBGL_multi_draw`);if(c===null)for(let t=0;t<e.length;t++)o(e[t],i[t],s[t]);else{c.multiDrawArraysInstancedWEBGL(r,e,0,i,0,s,0,a);let t=0;for(let e=0;e<a;e++)t+=i[e]*s[e];n.update(t,r,1)}}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s,this.renderMultiDrawInstances=c}function Ja(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(console.warn(`THREE.WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=m>0,S=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,vertexTextures:x,maxSamples:S}}function Ya(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ki,s=new F,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}function Xa(e){let t=new WeakMap;function n(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function r(r){if(r&&r.isTexture){let a=r.mapping;if(a===303||a===304)if(t.has(r)){let e=t.get(r).texture;return n(e,r.mapping)}else{let a=r.image;if(a&&a.height>0){let o=new qr(a.height);return o.fromEquirectangularTexture(e,r),t.set(r,o),r.addEventListener(`dispose`,i),n(o.texture,r.mapping)}return null}}return r}function i(e){let n=e.target;n.removeEventListener(`dispose`,i);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function a(){t=new WeakMap}return{get:r,dispose:a}}var Za=4,Qa=[.125,.215,.35,.446,.526,.582],$a=20,eo=new ba,to=new Qn,no=null,ro=0,io=0,ao=!1,oo=(1+Math.sqrt(5))/2,so=1/oo,co=[new P(-oo,so,0),new P(oo,so,0),new P(-so,0,oo),new P(so,0,oo),new P(0,oo,-so),new P(0,oo,so),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],lo=new P,uo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=lo}=i;no=this._renderer.getRenderTarget(),ro=this._renderer.getActiveCubeFace(),io=this._renderer.getActiveMipmapLevel(),ao=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_o(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=go(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(no,ro,io),this._renderer.xr.enabled=ao,e.scissorTest=!1,mo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),no=this._renderer.getRenderTarget(),ro=this._renderer.getActiveCubeFace(),io=this._renderer.getActiveMipmapLevel(),ao=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:o,minFilter:o,generateMipmaps:!1,type:g,format:w,colorSpace:ze,depthBuffer:!1},r=po(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=po(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fo(r)),this._blurMaterial=ho(r,e,t)}return r}_compileMaterial(e){let t=new L(this._lodPlanes[0],e);this._renderer.compile(t,eo)}_sceneToCubeUV(e,t,n,r,i){let a=new Hr(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(to),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null));let d=new I({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1}),f=new L(new R,d),p=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,p=!0):(d.color.copy(to),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;mo(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(f,a),c.render(e,a)}f.geometry.dispose(),f.material.dispose(),c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=_o()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=go());let i=r?this._cubemapMaterial:this._equirectMaterial,a=new L(this._lodPlanes[0],i),o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;mo(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,eo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let t=1;t<r;t++){let n=Math.sqrt(this._sigmas[t]*this._sigmas[t]-this._sigmas[t-1]*this._sigmas[t-1]),i=co[(r-t-1)%co.length];this._blur(e,t-1,t,n,i)}t.autoClear=n}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&console.error(`blur direction must be either latitudinal or longitudinal!`);let l=new L(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):$a;m>$a&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${$a}`);let h=[],g=0;for(let e=0;e<$a;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];mo(t,3*v*(r>_-Za?r-_+Za:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,eo)}};function fo(e){let t=[],n=[],r=[],i=e,a=e-Za+1+Qa.length;for(let o=0;o<a;o++){let a=2**i;n.push(a);let s=1/a;o>e-Za?s=Qa[o-e+Za-1]:o===0&&(s=0),r.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new gr;h.setAttribute(`position`,new ar(f,3)),h.setAttribute(`uv`,new ar(p,2)),h.setAttribute(`faceIndex`,new ar(m,1)),t.push(h),i>Za&&i--}return{lodPlanes:t,sizeLods:n,sigmas:r}}function po(e,t,n){let r=new kt(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function mo(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function ho(e,t,n){let r=new Float32Array($a),i=new P(0,1,0);return new Lr({name:`SphericalGaussianBlur`,defines:{n:$a,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:vo(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function go(){return new Lr({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:vo(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function _o(){return new Lr({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function vo(){return`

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
	`}function yo(e){let t=new WeakMap,n=null;function r(r){if(r&&r.isTexture){let o=r.mapping,s=o===303||o===304,c=o===301||o===302;if(s||c){let o=t.get(r),l=o===void 0?0:o.texture.pmremVersion;if(r.isRenderTargetTexture&&r.pmremVersion!==l)return n===null&&(n=new uo(e)),o=s?n.fromEquirectangular(r,o):n.fromCubemap(r,o),o.texture.pmremVersion=r.pmremVersion,t.set(r,o),o.texture;if(o!==void 0)return o.texture;{let l=r.image;return s&&l&&l.height>0||c&&l&&i(l)?(n===null&&(n=new uo(e)),o=s?n.fromEquirectangular(r):n.fromCubemap(r),o.texture.pmremVersion=r.pmremVersion,t.set(r,o),r.addEventListener(`dispose`,a),o.texture):null}}}return r}function i(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:o}}function bo(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r;switch(n){case`WEBGL_depth_texture`:r=e.getExtension(`WEBGL_depth_texture`)||e.getExtension(`MOZ_WEBGL_depth_texture`)||e.getExtension(`WEBKIT_WEBGL_depth_texture`);break;case`EXT_texture_filter_anisotropic`:r=e.getExtension(`EXT_texture_filter_anisotropic`)||e.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||e.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`);break;case`WEBGL_compressed_texture_s3tc`:r=e.getExtension(`WEBGL_compressed_texture_s3tc`)||e.getExtension(`MOZ_WEBGL_compressed_texture_s3tc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_s3tc`);break;case`WEBGL_compressed_texture_pvrtc`:r=e.getExtension(`WEBGL_compressed_texture_pvrtc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_pvrtc`);break;default:r=e.getExtension(n)}return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&dt(`THREE.WebGLRenderer: `+e+` extension not supported.`),t}}}function xo(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0?t:(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++,t)}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else if(i!==void 0){let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}else return;let s=new(st(n)?sr:or)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function So(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}function d(e,i,s,c){if(s===0)return;let u=t.get(`WEBGL_multi_draw`);if(u===null)for(let t=0;t<e.length;t++)l(e[t]/o,i[t],c[t]);else{u.multiDrawElementsInstancedWEBGL(r,i,0,a,e,0,c,0,s);let t=0;for(let e=0;e<s;e++)t+=i[e]*c[e];n.update(t,r,1)}}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Co(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:console.error(`THREE.WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function wo(e,t,n){let r=new WeakMap,i=new Dt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new At(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new nt(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function To(e,t,n,r){let i=new WeakMap;function a(a){let o=r.render.frame,c=a.geometry,l=t.get(a,c);if(i.get(l)!==o&&(t.update(l),i.set(l,o)),a.isInstancedMesh&&(a.hasEventListener(`dispose`,s)===!1&&a.addEventListener(`dispose`,s),i.get(a)!==o&&(n.update(a.instanceMatrix,e.ARRAY_BUFFER),a.instanceColor!==null&&n.update(a.instanceColor,e.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let e=a.skeleton;i.get(e)!==o&&(e.update(),i.set(e,o))}return l}function o(){i=new WeakMap}function s(e){let t=e.target;t.removeEventListener(`dispose`,s),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:a,dispose:o}}var Eo=new Et,Do=new Hi(1,1),Oo=new At,ko=new jt,Ao=new Kr,jo=[],Mo=[],No=new Float32Array(16),Po=new Float32Array(9),Fo=new Float32Array(4);function Io(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=jo[i];if(a===void 0&&(a=new Float32Array(i),jo[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Lo(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Ro(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function zo(e,t){let n=Mo[t];n===void 0&&(n=new Int32Array(t),Mo[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Bo(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Vo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Lo(n,t))return;e.uniform2fv(this.addr,t),Ro(n,t)}}function Ho(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Lo(n,t))return;e.uniform3fv(this.addr,t),Ro(n,t)}}function Uo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Lo(n,t))return;e.uniform4fv(this.addr,t),Ro(n,t)}}function Wo(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Lo(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ro(n,t)}else{if(Lo(n,r))return;Fo.set(r),e.uniformMatrix2fv(this.addr,!1,Fo),Ro(n,r)}}function Go(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Lo(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ro(n,t)}else{if(Lo(n,r))return;Po.set(r),e.uniformMatrix3fv(this.addr,!1,Po),Ro(n,r)}}function Ko(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Lo(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ro(n,t)}else{if(Lo(n,r))return;No.set(r),e.uniformMatrix4fv(this.addr,!1,No),Ro(n,r)}}function qo(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Jo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Lo(n,t))return;e.uniform2iv(this.addr,t),Ro(n,t)}}function Yo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Lo(n,t))return;e.uniform3iv(this.addr,t),Ro(n,t)}}function Xo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Lo(n,t))return;e.uniform4iv(this.addr,t),Ro(n,t)}}function Zo(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Qo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Lo(n,t))return;e.uniform2uiv(this.addr,t),Ro(n,t)}}function $o(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Lo(n,t))return;e.uniform3uiv(this.addr,t),Ro(n,t)}}function es(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Lo(n,t))return;e.uniform4uiv(this.addr,t),Ro(n,t)}}function ts(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(Do.compareFunction=515,a=Do):a=Eo,n.setTexture2D(t||a,i)}function ns(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ko,i)}function rs(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||Ao,i)}function is(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Oo,i)}function as(e){switch(e){case 5126:return Bo;case 35664:return Vo;case 35665:return Ho;case 35666:return Uo;case 35674:return Wo;case 35675:return Go;case 35676:return Ko;case 5124:case 35670:return qo;case 35667:case 35671:return Jo;case 35668:case 35672:return Yo;case 35669:case 35673:return Xo;case 5125:return Zo;case 36294:return Qo;case 36295:return $o;case 36296:return es;case 35678:case 36198:case 36298:case 36306:case 35682:return ts;case 35679:case 36299:case 36307:return ns;case 35680:case 36300:case 36308:case 36293:return rs;case 36289:case 36303:case 36311:case 36292:return is}}function os(e,t){e.uniform1fv(this.addr,t)}function ss(e,t){let n=Io(t,this.size,2);e.uniform2fv(this.addr,n)}function cs(e,t){let n=Io(t,this.size,3);e.uniform3fv(this.addr,n)}function ls(e,t){let n=Io(t,this.size,4);e.uniform4fv(this.addr,n)}function us(e,t){let n=Io(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ds(e,t){let n=Io(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function fs(e,t){let n=Io(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ps(e,t){e.uniform1iv(this.addr,t)}function ms(e,t){e.uniform2iv(this.addr,t)}function hs(e,t){e.uniform3iv(this.addr,t)}function gs(e,t){e.uniform4iv(this.addr,t)}function _s(e,t){e.uniform1uiv(this.addr,t)}function vs(e,t){e.uniform2uiv(this.addr,t)}function ys(e,t){e.uniform3uiv(this.addr,t)}function bs(e,t){e.uniform4uiv(this.addr,t)}function xs(e,t,n){let r=this.cache,i=t.length,a=zo(n,i);Lo(r,a)||(e.uniform1iv(this.addr,a),Ro(r,a));for(let e=0;e!==i;++e)n.setTexture2D(t[e]||Eo,a[e])}function Ss(e,t,n){let r=this.cache,i=t.length,a=zo(n,i);Lo(r,a)||(e.uniform1iv(this.addr,a),Ro(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ko,a[e])}function Cs(e,t,n){let r=this.cache,i=t.length,a=zo(n,i);Lo(r,a)||(e.uniform1iv(this.addr,a),Ro(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||Ao,a[e])}function ws(e,t,n){let r=this.cache,i=t.length,a=zo(n,i);Lo(r,a)||(e.uniform1iv(this.addr,a),Ro(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Oo,a[e])}function Ts(e){switch(e){case 5126:return os;case 35664:return ss;case 35665:return cs;case 35666:return ls;case 35674:return us;case 35675:return ds;case 35676:return fs;case 5124:case 35670:return ps;case 35667:case 35671:return ms;case 35668:case 35672:return hs;case 35669:case 35673:return gs;case 5125:return _s;case 36294:return vs;case 36295:return ys;case 36296:return bs;case 35678:case 36198:case 36298:case 36306:case 35682:return xs;case 35679:case 36299:case 36307:return Ss;case 35680:case 36300:case 36308:case 36293:return Cs;case 36289:case 36303:case 36311:case 36292:return ws}}var Es=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=as(t.type)}},Ds=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ts(t.type)}},Os=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ks=/(\w+)(\])?(\[|\.)?/g;function As(e,t){e.seq.push(t),e.map[t.id]=t}function js(e,t,n){let r=e.name,i=r.length;for(ks.lastIndex=0;;){let a=ks.exec(r),o=ks.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){As(n,l===void 0?new Es(s,e,t):new Ds(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Os(s),As(n,e)),n=e}}}var Ms=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);js(n,e.getUniformLocation(t,n.name),this)}}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Ns(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Ps=37297,Fs=0;function Is(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Ls=new F;function Rs(e){gt._getMatrix(Ls,gt.workingColorSpace,e);let t=`mat3( ${Ls.elements.map(e=>e.toFixed(4))} )`;switch(gt.getTransfer(e)){case Be:return[t,`LinearTransferOETF`];case Ve:return[t,`sRGBTransferOETF`];default:return console.warn(`THREE.WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function zs(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Is(e.getShaderSource(t),r)}return i}function Bs(e,t){let n=Rs(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}function Vs(e,t){let n;switch(t){case 1:n=`Linear`;break;case 2:n=`Reinhard`;break;case 3:n=`Cineon`;break;case 4:n=`ACESFilmic`;break;case 6:n=`AgX`;break;case 7:n=`Neutral`;break;case 5:n=`Custom`;break;default:console.warn(`THREE.WebGLProgram: Unsupported toneMapping:`,t),n=`Linear`}return`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Hs=new P;function Us(){return gt.getLuminanceCoefficients(Hs),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Hs.x.toFixed(4)}, ${Hs.y.toFixed(4)}, ${Hs.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Ws(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(qs).join(`
`)}function Gs(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Ks(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function qs(e){return e!==``}function Js(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ys(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Xs=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zs(e){return e.replace(Xs,$s)}var Qs=new Map;function $s(e,t){let n=Ba[t];if(n===void 0){let e=Qs.get(t);if(e!==void 0)n=Ba[e],console.warn(`THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return Zs(n)}var ec=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tc(e){return e.replace(ec,nc)}function nc(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function rc(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function ic(e){let t=`SHADOWMAP_TYPE_BASIC`;return e.shadowMapType===1?t=`SHADOWMAP_TYPE_PCF`:e.shadowMapType===2?t=`SHADOWMAP_TYPE_PCF_SOFT`:e.shadowMapType===3&&(t=`SHADOWMAP_TYPE_VSM`),t}function ac(e){let t=`ENVMAP_TYPE_CUBE`;if(e.envMap)switch(e.envMapMode){case 301:case 302:t=`ENVMAP_TYPE_CUBE`;break;case 306:t=`ENVMAP_TYPE_CUBE_UV`}return t}function oc(e){let t=`ENVMAP_MODE_REFLECTION`;if(e.envMap)switch(e.envMapMode){case 302:t=`ENVMAP_MODE_REFRACTION`}return t}function sc(e){let t=`ENVMAP_BLENDING_NONE`;if(e.envMap)switch(e.combine){case 0:t=`ENVMAP_BLENDING_MULTIPLY`;break;case 1:t=`ENVMAP_BLENDING_MIX`;break;case 2:t=`ENVMAP_BLENDING_ADD`}return t}function cc(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function lc(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=ic(n),l=ac(n),u=oc(n),d=sc(n),f=cc(n),p=Ws(n),m=Gs(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(qs).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(qs).join(`
`),_.length>0&&(_+=`
`)):(g=[rc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(qs).join(`
`),_=[rc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor||n.batchingColor?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Ba.tonemapping_pars_fragment,n.toneMapping===0?``:Vs(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Ba.colorspace_pars_fragment,Bs(`linearToOutputTexel`,n.outputColorSpace),Us(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(qs).join(`
`)),o=Zs(o),o=Js(o,n),o=Ys(o,n),s=Zs(s),s=Js(s,n),s=Ys(s,n),o=tc(o),s=tc(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=Ns(i,i.VERTEX_SHADER,y),S=Ns(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.morphTargets===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1)if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=zs(i,x,`vertex`),n=zs(i,S,`fragment`);console.error(`THREE.WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}else o===``?(s===``||c===``)&&(u=!1):console.warn(`THREE.WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new Ms(i,h),T=Ks(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,Ps)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Fs++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var uc=0,dc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new fc(e),t.set(e,n)),n}},fc=class{constructor(e){this.id=uc++,this.code=e,this.usedTimes=0}};function pc(e,t,n,r,i,a,o){let s=new _n,c=new dc,l=new Set,u=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distanceRGBA`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return l.add(e),e===0?`uv`:`uv${e}`}function g(a,s,u,g,_){let v=g.fog,y=_.geometry,b=a.isMeshStandardMaterial?g.environment:null,x=(a.isMeshStandardMaterial?n:t).get(a.envMap||b),S=x&&x.mapping===306?x.image.height:null,C=m[a.type];a.precision!==null&&(p=i.getMaxPrecision(a.precision),p!==a.precision&&console.warn(`THREE.WebGLProgram.getParameters:`,a.precision,`not supported, using`,p,`instead.`));let w=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,T=w===void 0?0:w.length,E=0;y.morphAttributes.position!==void 0&&(E=1),y.morphAttributes.normal!==void 0&&(E=2),y.morphAttributes.color!==void 0&&(E=3);let D,ee,O,te;if(C){let e=Va[C];D=e.vertexShader,ee=e.fragmentShader}else D=a.vertexShader,ee=a.fragmentShader,c.update(a),O=c.getVertexShaderID(a),te=c.getFragmentShaderID(a);let k=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),A=_.isInstancedMesh===!0,re=_.isBatchedMesh===!0,ie=!!a.map,ae=!!a.matcap,oe=!!x,se=!!a.aoMap,ce=!!a.lightMap,le=!!a.bumpMap,ue=!!a.normalMap,de=!!a.displacementMap,fe=!!a.emissiveMap,pe=!!a.metalnessMap,me=!!a.roughnessMap,he=a.anisotropy>0,ge=a.clearcoat>0,_e=a.dispersion>0,ve=a.iridescence>0,ye=a.sheen>0,j=a.transmission>0,be=he&&!!a.anisotropyMap,xe=ge&&!!a.clearcoatMap,Se=ge&&!!a.clearcoatNormalMap,M=ge&&!!a.clearcoatRoughnessMap,Ce=ve&&!!a.iridescenceMap,N=ve&&!!a.iridescenceThicknessMap,we=ye&&!!a.sheenColorMap,Te=ye&&!!a.sheenRoughnessMap,Ee=!!a.specularMap,De=!!a.specularColorMap,Oe=!!a.specularIntensityMap,ke=j&&!!a.transmissionMap,Ae=j&&!!a.thicknessMap,je=!!a.gradientMap,Me=!!a.alphaMap,Ne=a.alphaTest>0,Pe=!!a.alphaHash,Fe=!!a.extensions,Ie=0;a.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Ie=e.toneMapping);let Le={shaderID:C,shaderType:a.type,shaderName:a.name,vertexShader:D,fragmentShader:ee,defines:a.defines,customVertexShaderID:O,customFragmentShaderID:te,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:p,batching:re,batchingColor:re&&_._colorsTexture!==null,instancing:A,instancingColor:A&&_.instanceColor!==null,instancingMorph:A&&_.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:k===null?e.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:ze,alphaToCoverage:!!a.alphaToCoverage,map:ie,matcap:ae,envMap:oe,envMapMode:oe&&x.mapping,envMapCubeUVHeight:S,aoMap:se,lightMap:ce,bumpMap:le,normalMap:ue,displacementMap:f&&de,emissiveMap:fe,normalMapObjectSpace:ue&&a.normalMapType===1,normalMapTangentSpace:ue&&a.normalMapType===0,metalnessMap:pe,roughnessMap:me,anisotropy:he,anisotropyMap:be,clearcoat:ge,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:M,dispersion:_e,iridescence:ve,iridescenceMap:Ce,iridescenceThicknessMap:N,sheen:ye,sheenColorMap:we,sheenRoughnessMap:Te,specularMap:Ee,specularColorMap:De,specularIntensityMap:Oe,transmission:j,transmissionMap:ke,thicknessMap:Ae,gradientMap:je,opaque:a.transparent===!1&&a.blending===1&&a.alphaToCoverage===!1,alphaMap:Me,alphaTest:Ne,alphaHash:Pe,combine:a.combine,mapUv:ie&&h(a.map.channel),aoMapUv:se&&h(a.aoMap.channel),lightMapUv:ce&&h(a.lightMap.channel),bumpMapUv:le&&h(a.bumpMap.channel),normalMapUv:ue&&h(a.normalMap.channel),displacementMapUv:de&&h(a.displacementMap.channel),emissiveMapUv:fe&&h(a.emissiveMap.channel),metalnessMapUv:pe&&h(a.metalnessMap.channel),roughnessMapUv:me&&h(a.roughnessMap.channel),anisotropyMapUv:be&&h(a.anisotropyMap.channel),clearcoatMapUv:xe&&h(a.clearcoatMap.channel),clearcoatNormalMapUv:Se&&h(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:M&&h(a.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&h(a.iridescenceMap.channel),iridescenceThicknessMapUv:N&&h(a.iridescenceThicknessMap.channel),sheenColorMapUv:we&&h(a.sheenColorMap.channel),sheenRoughnessMapUv:Te&&h(a.sheenRoughnessMap.channel),specularMapUv:Ee&&h(a.specularMap.channel),specularColorMapUv:De&&h(a.specularColorMap.channel),specularIntensityMapUv:Oe&&h(a.specularIntensityMap.channel),transmissionMapUv:ke&&h(a.transmissionMap.channel),thicknessMapUv:Ae&&h(a.thicknessMap.channel),alphaMapUv:Me&&h(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(ue||he),vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!y.attributes.uv&&(ie||Me),fog:!!v,useFog:a.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:a.flatShading===!0&&a.wireframe===!1,sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:_.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ie,decodeVideoTexture:ie&&a.map.isVideoTexture===!0&&gt.getTransfer(a.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:fe&&a.emissiveMap.isVideoTexture===!0&&gt.getTransfer(a.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:Fe&&a.extensions.clipCullDistance===!0&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Fe&&a.extensions.multiDraw===!0||re)&&r.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return Le.vertexUv1s=l.has(1),Le.vertexUv2s=l.has(2),Le.vertexUv3s=l.has(3),l.clear(),Le}function _(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(v(n,t),y(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function v(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function y(e,t){s.disableAll(),t.supportsVertexTextures&&s.enable(0),t.instancing&&s.enable(1),t.instancingColor&&s.enable(2),t.instancingMorph&&s.enable(3),t.matcap&&s.enable(4),t.envMap&&s.enable(5),t.normalMapObjectSpace&&s.enable(6),t.normalMapTangentSpace&&s.enable(7),t.clearcoat&&s.enable(8),t.iridescence&&s.enable(9),t.alphaTest&&s.enable(10),t.vertexColors&&s.enable(11),t.vertexAlphas&&s.enable(12),t.vertexUv1s&&s.enable(13),t.vertexUv2s&&s.enable(14),t.vertexUv3s&&s.enable(15),t.vertexTangents&&s.enable(16),t.anisotropy&&s.enable(17),t.alphaHash&&s.enable(18),t.batching&&s.enable(19),t.dispersion&&s.enable(20),t.batchingColor&&s.enable(21),t.gradientMap&&s.enable(22),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),e.push(s.mask)}function b(e){let t=m[e.type],n;if(t){let e=Va[t];n=Pr.clone(e.uniforms)}else n=e.uniforms;return n}function x(t,n){let r;for(let e=0,t=u.length;e<t;e++){let t=u[e];if(t.cacheKey===n){r=t,++r.usedTimes;break}}return r===void 0&&(r=new lc(e,n,t,a),u.push(r)),r}function S(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),e.destroy()}}function C(e){c.remove(e)}function w(){c.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:b,acquireProgram:x,releaseProgram:S,releaseShaderCache:C,programs:u,dispose:w}}function mc(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function hc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function gc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function _c(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(n,r,i,a,o,s){let c=e[t];return c===void 0?(c={id:n.id,object:n,geometry:r,material:i,groupOrder:a,renderOrder:n.renderOrder,z:o,group:s},e[t]=c):(c.id=n.id,c.object=n,c.geometry=r,c.material=i,c.groupOrder=a,c.renderOrder=n.renderOrder,c.z=o,c.group=s),t++,c}function s(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)}function c(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function l(e,t){n.length>1&&n.sort(e||hc),r.length>1&&r.sort(t||gc),i.length>1&&i.sort(t||gc)}function u(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:s,unshift:c,finish:u,sort:l}}function vc(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new _c,e.set(t,[i])):n>=r.length?(i=new _c,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function yc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new P,color:new Qn};break;case`SpotLight`:n={position:new P,direction:new P,color:new Qn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new P,color:new Qn,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new P,skyColor:new Qn,groundColor:new Qn};break;case`RectAreaLight`:n={color:new Qn,position:new P,halfWidth:new P,halfHeight:new P}}return e[t.id]=n,n}}}function bc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var xc=0;function Sc(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Cc(e){let t=new yc,n=bc(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new P);let i=new P,a=new on,o=new on;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(Sc);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=V.LTC_FLOAT_1,r.rectAreaLTC2=V.LTC_FLOAT_2):(r.rectAreaLTC1=V.LTC_HALF_1,r.rectAreaLTC2=V.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=xc++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}}return{setup:s,setupView:c,state:r}}function wc(e){let t=new Cc(e),n=[],r=[];function i(e){l.camera=e,n.length=0,r.length=0}function a(e){n.push(e)}function o(e){r.push(e)}function s(){t.setup(n)}function c(e){t.setupView(n,e)}let l={lightsArray:n,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:s,setupLightsView:c,pushLight:a,pushShadow:o}}function Tc(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new wc(e),t.set(n,[a])):r>=i.length?(a=new wc(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ec=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dc=`uniform sampler2D shadow_pass;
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
}`;function Oc(e,t,n){let i=new Ni,a=new nt,o=new nt,s=new Dt,c=new Gi({depthPacking:Le}),l=new Ki,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new Lr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:Ec,fragmentShader:Dc}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let h=new gr;h.setAttribute(`position`,new ar(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new L(h,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;this.render=function(t,n,c){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||t.length===0)return;let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=v!==3&&this.type===3,h=v===3&&this.type!==3;for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){console.warn(`THREE.WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;a.copy(f.mapSize);let g=f.getFrameExtents();if(a.multiply(g),o.copy(f.mapSize),(a.x>d||a.y>d)&&(a.x>d&&(o.x=Math.floor(d/g.x),a.x=o.x*g.x,f.mapSize.x=o.x),a.y>d&&(o.y=Math.floor(d/g.y),a.y=o.y*g.y,f.mapSize.y=o.y)),f.map===null||m===!0||h===!0){let e=this.type===3?{}:{minFilter:r,magFilter:r};f.map!==null&&f.map.dispose(),f.map=new kt(a.x,a.y,e),f.map.texture.name=u.name+`.shadowMap`,f.camera.updateProjectionMatrix()}e.setRenderTarget(f.map),e.clear();let _=f.getViewportCount();for(let e=0;e<_;e++){let t=f.getViewport(e);s.set(o.x*t.x,o.y*t.y,o.x*t.z,o.y*t.w),p.viewport(s),f.updateMatrices(u,e),i=f.getFrustum(),x(n,c,f.camera,u,this.type)}f.isPointLightShadow!==!0&&this.type===3&&y(f,c),f.needsUpdate=!1}v=this.type,_.needsUpdate=!1,e.setRenderTarget(l,u,f)};function y(n,r){let i=t.update(g);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new kt(a.x,a.y)),p.uniforms.shadow_pass.value=n.map.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,p,g,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value=n.mapSize,m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,m,g,null)}function b(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,S)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function x(n,r,a,o,s){if(n.visible===!1)return;if(n.layers.test(r.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||i.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),c=n.material;if(Array.isArray(c)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=b(n,d,o,s);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(c.visible){let t=b(n,c,o,s);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)x(c[e],r,a,o,s)}function S(e){e.target.removeEventListener(`dispose`,S);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}var kc={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function Ac(e,t){function n(){let t=!1,n=new Dt,r=null,i=new Dt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?fe(e.DEPTH_TEST):pe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=kc[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(r&&(t=1-t),e.clearDepth(t),o=t)},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?fe(e.STENCIL_TEST):pe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f=new WeakMap,p=[],m=null,h=!1,g=null,_=null,v=null,y=null,b=null,x=null,S=null,C=new Qn(0,0,0),w=0,T=!1,E=null,D=null,ee=null,O=null,te=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ne=!1,A=0,re=e.getParameter(e.VERSION);re.indexOf(`WebGL`)===-1?re.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),ne=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(re)[1]),ne=A>=1);let ie=null,ae={},oe=e.getParameter(e.SCISSOR_BOX),se=e.getParameter(e.VIEWPORT),ce=new Dt().fromArray(oe),le=new Dt().fromArray(se);function ue(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let de={};de[e.TEXTURE_2D]=ue(e.TEXTURE_2D,e.TEXTURE_2D,1),de[e.TEXTURE_CUBE_MAP]=ue(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[e.TEXTURE_2D_ARRAY]=ue(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),de[e.TEXTURE_3D]=ue(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),fe(e.DEPTH_TEST),o.setFunc(3),be(!1),xe(1),fe(e.CULL_FACE),ye(0);function fe(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function pe(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function me(t,n){return d[t]!==n&&(e.bindFramebuffer(t,n),d[t]=n,t===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=n),!0)}function he(t,n){let r=p,i=!1;if(t){r=f.get(n),r===void 0&&(r=[],f.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function ge(t){return m!==t&&(e.useProgram(t),m=t,!0)}let _e={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};_e[103]=e.MIN,_e[104]=e.MAX;let ve={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ye(t,n,r,i,a,o,s,c,l,u){if(t===0){h===!0&&(pe(e.BLEND),h=!1);return}if(h===!1&&(fe(e.BLEND),h=!0),t!==5){if(t!==g||u!==T){if((_!==100||b!==100)&&(e.blendEquation(e.FUNC_ADD),_=100,b=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:console.error(`THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:console.error(`THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}v=null,y=null,x=null,S=null,C.set(0,0,0),w=0,g=t,T=u}return}a||=n,o||=r,s||=i,(n!==_||a!==b)&&(e.blendEquationSeparate(_e[n],_e[a]),_=n,b=a),(r!==v||i!==y||o!==x||s!==S)&&(e.blendFuncSeparate(ve[r],ve[i],ve[o],ve[s]),v=r,y=i,x=o,S=s),(c.equals(C)===!1||l!==w)&&(e.blendColor(c.r,c.g,c.b,l),C.copy(c),w=l),g=t,T=!1}function j(t,n){t.side===2?pe(e.CULL_FACE):fe(e.CULL_FACE);let r=t.side===1;n&&(r=!r),be(r),t.blending===1&&t.transparent===!1?ye(0):ye(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),M(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?fe(e.SAMPLE_ALPHA_TO_COVERAGE):pe(e.SAMPLE_ALPHA_TO_COVERAGE)}function be(t){E!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),E=t)}function xe(t){t===0?pe(e.CULL_FACE):(fe(e.CULL_FACE),t!==D&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),D=t}function Se(t){t!==ee&&(ne&&e.lineWidth(t),ee=t)}function M(t,n,r){t?(fe(e.POLYGON_OFFSET_FILL),(O!==n||te!==r)&&(e.polygonOffset(n,r),O=n,te=r)):pe(e.POLYGON_OFFSET_FILL)}function Ce(t){t?fe(e.SCISSOR_TEST):pe(e.SCISSOR_TEST)}function N(t){t===void 0&&(t=e.TEXTURE0+k-1),ie!==t&&(e.activeTexture(t),ie=t)}function we(t,n,r){r===void 0&&(r=ie===null?e.TEXTURE0+k-1:ie);let i=ae[r];i===void 0&&(i={type:void 0,texture:void 0},ae[r]=i),(i.type!==t||i.texture!==n)&&(ie!==r&&(e.activeTexture(r),ie=r),e.bindTexture(t,n||de[t]),i.type=t,i.texture=n)}function Te(){let t=ae[ie];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ee(){try{e.compressedTexImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function De(){try{e.compressedTexImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Oe(){try{e.texSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function ke(){try{e.texSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function je(){try{e.compressedTexSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Me(){try{e.texStorage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ne(){try{e.texStorage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Pe(){try{e.texImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Fe(){try{e.texImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ie(t){ce.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ce.copy(t))}function Le(t){le.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),le.copy(t))}function Re(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function ze(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function Be(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),u={},ie=null,ae={},d={},f=new WeakMap,p=[],m=null,h=!1,g=null,_=null,v=null,y=null,b=null,x=null,S=null,C=new Qn(0,0,0),w=0,T=!1,E=null,D=null,ee=null,O=null,te=null,ce.set(0,0,e.canvas.width,e.canvas.height),le.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:fe,disable:pe,bindFramebuffer:me,drawBuffers:he,useProgram:ge,setBlending:ye,setMaterial:j,setFlipSided:be,setCullFace:xe,setLineWidth:Se,setPolygonOffset:M,setScissorTest:Ce,activeTexture:N,bindTexture:we,unbindTexture:Te,compressedTexImage2D:Ee,compressedTexImage3D:De,texImage2D:Pe,texImage3D:Fe,updateUBOMapping:Re,uniformBlockBinding:ze,texStorage2D:Me,texStorage3D:Ne,texSubImage2D:Oe,texSubImage3D:ke,compressedTexSubImage2D:Ae,compressedTexSubImage3D:je,scissor:Ie,viewport:Le,reset:Be}}function jc(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new nt,y=new WeakMap,b,x=new WeakMap,S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):ct(`canvas`)}function w(e,t,n){let r=1,i=Pe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1)if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);b===void 0&&(b=C(n,a));let o=t?C(n,a):b;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),console.warn(`THREE.WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}else return`data`in e&&console.warn(`THREE.WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e;return e}function T(e){return e.generateMipmaps}function D(e){l.generateMipmap(e)}function ee(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function O(e,t,n,r,i=!1){if(e!==null){if(l[e]!==void 0)return l[e];console.warn(`THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let a=t;if(t===l.RED&&(n===l.FLOAT&&(a=l.R32F),n===l.HALF_FLOAT&&(a=l.R16F),n===l.UNSIGNED_BYTE&&(a=l.R8)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(a=l.R8UI),n===l.UNSIGNED_SHORT&&(a=l.R16UI),n===l.UNSIGNED_INT&&(a=l.R32UI),n===l.BYTE&&(a=l.R8I),n===l.SHORT&&(a=l.R16I),n===l.INT&&(a=l.R32I)),t===l.RG&&(n===l.FLOAT&&(a=l.RG32F),n===l.HALF_FLOAT&&(a=l.RG16F),n===l.UNSIGNED_BYTE&&(a=l.RG8)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(a=l.RG8UI),n===l.UNSIGNED_SHORT&&(a=l.RG16UI),n===l.UNSIGNED_INT&&(a=l.RG32UI),n===l.BYTE&&(a=l.RG8I),n===l.SHORT&&(a=l.RG16I),n===l.INT&&(a=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(a=l.RGB8UI),n===l.UNSIGNED_SHORT&&(a=l.RGB16UI),n===l.UNSIGNED_INT&&(a=l.RGB32UI),n===l.BYTE&&(a=l.RGB8I),n===l.SHORT&&(a=l.RGB16I),n===l.INT&&(a=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(a=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(a=l.RGBA16UI),n===l.UNSIGNED_INT&&(a=l.RGBA32UI),n===l.BYTE&&(a=l.RGBA8I),n===l.SHORT&&(a=l.RGBA16I),n===l.INT&&(a=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_INT_5_9_9_9_REV&&(a=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(a=l.R11F_G11F_B10F)),t===l.RGBA){let e=i?Be:gt.getTransfer(r);n===l.FLOAT&&(a=l.RGBA32F),n===l.HALF_FLOAT&&(a=l.RGBA16F),n===l.UNSIGNED_BYTE&&(a=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT_4_4_4_4&&(a=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(a=l.RGB5_A1)}return(a===l.R16F||a===l.R32F||a===l.RG16F||a===l.RG32F||a===l.RGBA16F||a===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),a}function te(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,console.warn(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function k(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=e.target;t.removeEventListener(`dispose`,ne),re(t),t.isVideoTexture&&y.delete(t)}function A(e){let t=e.target;t.removeEventListener(`dispose`,A),ae(t)}function re(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=x.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ie(e),Object.keys(r).length===0&&x.delete(n)}f.remove(e)}function ie(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=x.get(n);delete r[t.__cacheKey],h.memory.textures--}function ae(e){let t=f.get(e);if(e.depthTexture&&(e.depthTexture.dispose(),f.remove(e.depthTexture)),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let n=e.textures;for(let e=0,t=n.length;e<t;e++){let t=f.get(n[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(n[e])}f.remove(e)}let oe=0;function se(){oe=0}function ce(){let e=oe;return e>=p.maxTextures&&console.warn(`THREE.WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+p.maxTextures),oe+=1,e}function le(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ue(e,t){let n=f.get(e);if(e.isVideoTexture&&Me(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)console.warn(`THREE.WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)console.warn(`THREE.WebGLRenderer: Texture marked for update but image is incomplete`);else{be(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function de(e,t){let n=f.get(e);if(e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version){be(n,e,t);return}d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t)}function fe(e,t){let n=f.get(e);if(e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version){be(n,e,t);return}d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)}function pe(e,t){let n=f.get(e);if(e.version>0&&n.__version!==e.version){xe(n,e,t);return}d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let me={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},he={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},ge={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function _e(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&console.warn(`THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,me[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,me[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,me[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,he[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,he[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,ge[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function ve(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,ne));let r=t.source,i=x.get(r);i===void 0&&(i={},x.set(r,i));let a=le(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&ie(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function ye(e,t,n){return Math.floor(Math.floor(e/n)/t)}function j(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=ye(r.start,t.width,4),c=ye(n.start,t.width,4);r.start<=o+1&&s===c&&ye(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=l.getParameter(l.UNPACK_ROW_LENGTH),s=l.getParameter(l.UNPACK_SKIP_PIXELS),c=l.getParameter(l.UNPACK_SKIP_ROWS);l.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;l.pixelStorei(l.UNPACK_SKIP_PIXELS,c),l.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),l.pixelStorei(l.UNPACK_ROW_LENGTH,o),l.pixelStorei(l.UNPACK_SKIP_PIXELS,s),l.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function be(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=ve(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(l.TEXTURE0+n);let e=gt.getPrimaries(gt.workingColorSpace),s=t.colorSpace===``?null:gt.getPrimaries(t.colorSpace),c=t.colorSpace===``||e===s?l.NONE:l.BROWSER_DEFAULT_WEBGL;l.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),l.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),l.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let u=w(t.image,!1,p.maxTextureSize);u=Ne(t,u);let f=m.convert(t.format,t.colorSpace),h=m.convert(t.type),g=O(t.internalFormat,f,h,t.colorSpace,t.isVideoTexture);_e(r,t);let _,v=t.mipmaps,y=t.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=k(t,u);if(t.isDepthTexture)g=te(t.format===E,t.type),b&&(y?d.texStorage2D(l.TEXTURE_2D,1,g,u.width,u.height):d.texImage2D(l.TEXTURE_2D,0,g,u.width,u.height,0,f,h,null));else if(t.isDataTexture)if(v.length>0){y&&b&&d.texStorage2D(l.TEXTURE_2D,S,g,v[0].width,v[0].height);for(let e=0,t=v.length;e<t;e++)_=v[e],y?x&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,_.width,_.height,f,h,_.data):d.texImage2D(l.TEXTURE_2D,e,g,_.width,_.height,0,f,h,_.data);t.generateMipmaps=!1}else y?(b&&d.texStorage2D(l.TEXTURE_2D,S,g,u.width,u.height),x&&j(t,u,f,h)):d.texImage2D(l.TEXTURE_2D,0,g,u.width,u.height,0,f,h,u.data);else if(t.isCompressedTexture)if(t.isCompressedArrayTexture){y&&b&&d.texStorage3D(l.TEXTURE_2D_ARRAY,S,g,v[0].width,v[0].height,u.depth);for(let e=0,n=v.length;e<n;e++)if(_=v[e],t.format!==1023)if(f!==null)if(y){if(x)if(t.layerUpdates.size>0){let n=Ia(_.width,_.height,t.format,t.type);for(let r of t.layerUpdates){let t=_.data.subarray(r*n/_.data.BYTES_PER_ELEMENT,(r+1)*n/_.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,r,_.width,_.height,1,f,t)}t.clearLayerUpdates()}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,0,_.width,_.height,u.depth,f,_.data)}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,e,g,_.width,_.height,u.depth,0,_.data,0,0);else console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`);else y?x&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,0,_.width,_.height,u.depth,f,h,_.data):d.texImage3D(l.TEXTURE_2D_ARRAY,e,g,_.width,_.height,u.depth,0,f,h,_.data)}else{y&&b&&d.texStorage2D(l.TEXTURE_2D,S,g,v[0].width,v[0].height);for(let e=0,n=v.length;e<n;e++)_=v[e],t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,_.width,_.height,f,h,_.data):d.texImage2D(l.TEXTURE_2D,e,g,_.width,_.height,0,f,h,_.data):f===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,_.width,_.height,f,_.data):d.compressedTexImage2D(l.TEXTURE_2D,e,g,_.width,_.height,0,_.data)}else if(t.isDataArrayTexture)if(y){if(b&&d.texStorage3D(l.TEXTURE_2D_ARRAY,S,g,u.width,u.height,u.depth),x)if(t.layerUpdates.size>0){let e=Ia(u.width,u.height,t.format,t.type);for(let n of t.layerUpdates){let t=u.data.subarray(n*e/u.data.BYTES_PER_ELEMENT,(n+1)*e/u.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,n,u.width,u.height,1,f,h,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,u.width,u.height,u.depth,f,h,u.data)}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,g,u.width,u.height,u.depth,0,f,h,u.data);else if(t.isData3DTexture)y?(b&&d.texStorage3D(l.TEXTURE_3D,S,g,u.width,u.height,u.depth),x&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,u.width,u.height,u.depth,f,h,u.data)):d.texImage3D(l.TEXTURE_3D,0,g,u.width,u.height,u.depth,0,f,h,u.data);else if(t.isFramebufferTexture){if(b)if(y)d.texStorage2D(l.TEXTURE_2D,S,g,u.width,u.height);else{let e=u.width,t=u.height;for(let n=0;n<S;n++)d.texImage2D(l.TEXTURE_2D,n,g,e,t,0,f,h,null),e>>=1,t>>=1}}else if(v.length>0){if(y&&b){let e=Pe(v[0]);d.texStorage2D(l.TEXTURE_2D,S,g,e.width,e.height)}for(let e=0,t=v.length;e<t;e++)_=v[e],y?x&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f,h,_):d.texImage2D(l.TEXTURE_2D,e,g,f,h,_);t.generateMipmaps=!1}else if(y){if(b){let e=Pe(u);d.texStorage2D(l.TEXTURE_2D,S,g,e.width,e.height)}x&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,f,h,u)}else d.texImage2D(l.TEXTURE_2D,0,g,f,h,u);T(t)&&D(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function xe(e,t,n){if(t.image.length!==6)return;let r=ve(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=gt.getPrimaries(gt.workingColorSpace),o=t.colorSpace===``?null:gt.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;l.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),l.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),l.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=w(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=Ne(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=O(t.internalFormat,g,_,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=k(t,h);_e(l.TEXTURE_CUBE_MAP,t);let C;if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=Pe(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}T(t)&&D(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Se(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=O(n.internalFormat,o,s,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),je(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,Ae(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function M(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=te(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,s=Ae(t);je(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,s,a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,s,a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=O(i.internalFormat,a,o,i.colorSpace),c=Ae(t);n&&je(t)===!1?l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,t.width,t.height):je(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,c,s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function Ce(e,t){if(t&&t.isWebGLCubeRenderTarget)throw Error(`Depth Texture with cube render targets is not supported`);if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let n=f.get(t.depthTexture);n.__renderTarget=t,(!n.__webglTexture||t.depthTexture.image.width!==t.width||t.depthTexture.image.height!==t.height)&&(t.depthTexture.image.width=t.width,t.depthTexture.image.height=t.height,t.depthTexture.needsUpdate=!0),ue(t.depthTexture,0);let r=n.__webglTexture,i=Ae(t);if(t.depthTexture.format===1026)je(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,l.DEPTH_ATTACHMENT,l.TEXTURE_2D,r,0,i):l.framebufferTexture2D(l.FRAMEBUFFER,l.DEPTH_ATTACHMENT,l.TEXTURE_2D,r,0);else if(t.depthTexture.format===1027)je(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,l.DEPTH_STENCIL_ATTACHMENT,l.TEXTURE_2D,r,0,i):l.framebufferTexture2D(l.FRAMEBUFFER,l.DEPTH_STENCIL_ATTACHMENT,l.TEXTURE_2D,r,0);else throw Error(`Unknown depthTexture format`)}function N(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)throw Error(`target.depthTexture not supported in Cube render targets`);let r=e.texture.mipmaps;r&&r.length>0?Ce(t.__webglFramebuffer[0],e):Ce(t.__webglFramebuffer,e)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),M(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else{let n=e.texture.mipmaps;if(n&&n.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),M(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}}d.bindFramebuffer(l.FRAMEBUFFER,null)}function we(e,t,n){let r=f.get(e);t!==void 0&&Se(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&N(e)}function Te(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,A);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps&&t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps&&t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&je(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=O(r.internalFormat,a,o,r.colorSpace,e.isXRRenderTarget===!0),c=Ae(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),M(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),_e(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps&&t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)Se(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else Se(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);T(t)&&D(l.TEXTURE_CUBE_MAP),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),_e(o,r),Se(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),T(r)&&D(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),_e(i,t),t.mipmaps&&t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)Se(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else Se(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);T(t)&&D(i),d.unbindTexture()}e.depthBuffer&&N(e)}function Ee(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(T(r)){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),D(t),d.unbindTexture()}}}let De=[],Oe=[];function ke(e){if(e.samples>0){if(je(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer);let c=e.texture.mipmaps;c&&c.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(De.length=0,Oe.length=0,De.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.resolveDepthBuffer===!1&&(De.push(a),Oe.push(a),l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,Oe)),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,De))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.resolveDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}}function Ae(e){return Math.min(p.maxSamples,e.samples)}function je(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Me(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Ne(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(gt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&console.warn(`THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):console.error(`THREE.WebGLTextures: Unsupported texture color space:`,n)),t}function Pe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=ce,this.resetTextureUnits=se,this.setTexture2D=ue,this.setTexture2DArray=de,this.setTexture3D=fe,this.setTextureCube=pe,this.rebindTextures=we,this.setupRenderTarget=Te,this.updateRenderTargetMipmap=Ee,this.updateMultisampleRenderTarget=ke,this.setupDepthRenderbuffer=N,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=je}function Mc(e,t){function n(n,r=``){let i,a=gt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(a===`srgb`)if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496)if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Nc=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Pc=`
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

}`,Fc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ui(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Lr({vertexShader:Nc,fragmentShader:Pc,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new L(new Wi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ic=class extends Ke{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new Fc,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],ee=new nt,O=null,te=new Hr;te.viewport=new Dt;let k=new Hr;k.viewport=new Dt;let ne=[te,k],A=new Ca,re=null,ie=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new Yr,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new Yr,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new Yr,C[e]=t),t.getHandSpace()};function ae(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function oe(){r.removeEventListener(`select`,ae),r.removeEventListener(`selectstart`,ae),r.removeEventListener(`selectend`,ae),r.removeEventListener(`squeeze`,ae),r.removeEventListener(`squeezestart`,ae),r.removeEventListener(`squeezeend`,ae),r.removeEventListener(`end`,oe),r.removeEventListener(`inputsourceschange`,se);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}re=null,ie=null,_.reset();for(let e in v)delete v[e];e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(ee.width,ee.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ae),r.addEventListener(`selectstart`,ae),r.addEventListener(`selectend`,ae),r.addEventListener(`squeeze`,ae),r.addEventListener(`squeezestart`,ae),r.addEventListener(`squeezeend`,ae),r.addEventListener(`end`,oe),r.addEventListener(`inputsourceschange`,se),b.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(ee),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new kt(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new Hi(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new kt(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),he.setContext(r),he.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function se(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}let ce=new P,le=new P;function ue(e,t,n){ce.setFromMatrixPosition(t.matrixWorld),le.setFromMatrixPosition(n.matrixWorld);let r=ce.distanceTo(le),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function de(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),A.near=k.near=te.near=t,A.far=k.far=te.far=n,(re!==A.near||ie!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),re=A.near,ie=A.far),A.layers.mask=e.layers.mask|6,te.layers.mask=A.layers.mask&3,k.layers.mask=A.layers.mask&5;let i=e.parent,a=A.cameras;de(A,i);for(let e=0;e<a.length;e++)de(a[e],i);a.length===2?ue(A,te,k):A.projectionMatrix.copy(te.projectionMatrix),fe(e,A,i)};function fe(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Ye*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(A)},this.getCameraTexture=function(e){return v[e]};let pe=null;function me(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=ne[n];o===void 0&&(o=new Hr,o.layers.enable(n),o.viewport=new Dt,ne[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Ui,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}pe&&pe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let he=new Ra;he.setAnimationLoop(me),this.setAnimationLoop=function(e){pe=e},this.dispose=function(){}}},Lc=new gn,Rc=new on;function zc(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Nr(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isMeshBasicMaterial||t.isMeshLambertMaterial?a(e,t):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,Lc.copy(o),Lc.x*=-1,Lc.y*=-1,Lc.z*=-1,a.isCubeTexture&&a.isRenderTargetTexture===!1&&(Lc.y*=-1,Lc.z*=-1),e.envMapRotation.value.setFromMatrix4(Rc.makeRotationFromEuler(Lc)),e.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Bc(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(m(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return console.error(`THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(p(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=h(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=h(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?console.warn(`THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.`):console.warn(`THREE.WebGLRenderer: Unsupported uniform value type.`,e),t}function g(t){let n=t.target;n.removeEventListener(`dispose`,g);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:_}}var Vc=class{constructor(e={}){let{canvas:t=lt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);m=n.getContextAttributes().alpha}else m=a;let h=new Uint32Array(4),_=new Int32Array(4),v=null,y=null,b=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,C=!1;this._outputColorSpace=Re;let w=0,T=0,E=null,D=-1,ee=null,O=new Dt,te=new Dt,k=null,ne=new Qn(0),A=0,re=t.width,ie=t.height,ae=1,oe=null,se=null,ce=new Dt(0,0,re,ie),le=new Dt(0,0,re,ie),ue=!1,de=new Ni,fe=!1,pe=!1,me=new on,he=new P,ge=new Dt,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function ye(){return E===null?ae:1}let j=n;function be(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r180`),t.addEventListener(`webglcontextlost`,Je,!1),t.addEventListener(`webglcontextrestored`,Ye,!1),t.addEventListener(`webglcontextcreationerror`,Xe,!1),j===null){let t=`webgl2`;if(j=be(t,e),j===null)throw be(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw console.error(`THREE.WebGLRenderer: `+e.message),e}let xe,Se,M,Ce,N,we,Te,Ee,De,Oe,ke,Ae,je,Me,Ne,Pe,Fe,Ie,Le,Be,Ve,He,Ue,We;function Ke(){xe=new bo(j),xe.init(),He=new Mc(j,xe),Se=new Ja(j,xe,e,He),M=new Ac(j,xe),Se.reversedDepthBuffer&&p&&M.buffers.depth.setReversed(!0),Ce=new Co(j),N=new mc,we=new jc(j,xe,M,N,Se,He,Ce),Te=new Xa(S),Ee=new yo(S),De=new za(j),Ue=new Ka(j,De),Oe=new xo(j,De,Ce,Ue),ke=new To(j,Oe,De,Ce),Le=new wo(j,Se,we),Pe=new Ya(N),Ae=new pc(S,Te,Ee,xe,Se,Ue,Pe),je=new zc(S,N),Me=new vc,Ne=new Tc(xe),Ie=new Ga(S,Te,Ee,M,ke,m,s),Fe=new Oc(S,ke,Se),We=new Bc(j,Ce,Se,M),Be=new qa(j,xe,Ce),Ve=new So(j,xe,Ce),Ce.programs=Ae.programs,S.capabilities=Se,S.extensions=xe,S.properties=N,S.renderLists=Me,S.shadowMap=Fe,S.state=M,S.info=Ce}Ke();let qe=new Ic(S,j);this.xr=qe,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let e=xe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=xe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(e){e!==void 0&&(ae=e,this.setSize(re,ie,!1))},this.getSize=function(e){return e.set(re,ie)},this.setSize=function(e,n,r=!0){if(qe.isPresenting){console.warn(`THREE.WebGLRenderer: Can't change size while VR device is presenting.`);return}re=e,ie=n,t.width=Math.floor(e*ae),t.height=Math.floor(n*ae),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),this.setViewport(0,0,e,n)},this.getDrawingBufferSize=function(e){return e.set(re*ae,ie*ae).floor()},this.setDrawingBufferSize=function(e,n,r){re=e,ie=n,ae=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.getCurrentViewport=function(e){return e.copy(O)},this.getViewport=function(e){return e.copy(ce)},this.setViewport=function(e,t,n,r){e.isVector4?ce.set(e.x,e.y,e.z,e.w):ce.set(e,t,n,r),M.viewport(O.copy(ce).multiplyScalar(ae).round())},this.getScissor=function(e){return e.copy(le)},this.setScissor=function(e,t,n,r){e.isVector4?le.set(e.x,e.y,e.z,e.w):le.set(e,t,n,r),M.scissor(te.copy(le).multiplyScalar(ae).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(e){M.setScissorTest(ue=e)},this.setOpaqueSort=function(e){oe=e},this.setTransparentSort=function(e){se=e},this.getClearColor=function(e){return e.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(E!==null){let t=E.texture.format;e=t===1033||t===1031||t===1029}if(e){let e=E.texture.type,t=e===1009||e===1014||e===1012||e===1020||e===1017||e===1018,n=Ie.getClearColor(),r=Ie.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(h[0]=i,h[1]=a,h[2]=o,h[3]=r,j.clearBufferuiv(j.COLOR,0,h)):(_[0]=i,_[1]=a,_[2]=o,_[3]=r,j.clearBufferiv(j.COLOR,0,_))}else r|=j.COLOR_BUFFER_BIT}t&&(r|=j.DEPTH_BUFFER_BIT),n&&(r|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Je,!1),t.removeEventListener(`webglcontextrestored`,Ye,!1),t.removeEventListener(`webglcontextcreationerror`,Xe,!1),Ie.dispose(),Me.dispose(),Ne.dispose(),N.dispose(),Te.dispose(),Ee.dispose(),ke.dispose(),Ue.dispose(),We.dispose(),Ae.dispose(),qe.dispose(),qe.removeEventListener(`sessionstart`,rt),qe.removeEventListener(`sessionend`,it),at.stop()};function Je(e){e.preventDefault(),console.log(`THREE.WebGLRenderer: Context Lost.`),C=!0}function Ye(){console.log(`THREE.WebGLRenderer: Context Restored.`),C=!1;let e=Ce.autoReset,t=Fe.enabled,n=Fe.autoUpdate,r=Fe.needsUpdate,i=Fe.type;Ke(),Ce.autoReset=e,Fe.enabled=t,Fe.autoUpdate=n,Fe.needsUpdate=r,Fe.type=i}function Xe(e){console.error(`THREE.WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Ze(e){let t=e.target;t.removeEventListener(`dispose`,Ze),Qe(t)}function Qe(e){$e(e),N.remove(e)}function $e(e){let t=N.get(e).programs;t!==void 0&&(t.forEach(function(e){Ae.releaseProgram(e)}),e.isShaderMaterial&&Ae.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=_e);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=_t(e,t,n,r,i);M.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Oe.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Ue.setup(i,r,s,n,c);let h,g=Be;if(c!==null&&(h=De.get(c),g=Ve,g.setIndex(h)),i.isMesh)r.wireframe===!0?(M.setLineWidth(r.wireframeLinewidth*ye()),g.setMode(j.LINES)):g.setMode(j.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),M.setLineWidth(e*ye()),i.isLineSegments?g.setMode(j.LINES):i.isLineLoop?g.setMode(j.LINE_LOOP):g.setMode(j.LINE_STRIP)}else i.isPoints?g.setMode(j.POINTS):i.isSprite&&g.setMode(j.TRIANGLES);if(i.isBatchedMesh)if(i._multiDrawInstances!==null)dt(`THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection.`),g.renderMultiDrawInstances(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount,i._multiDrawInstances);else if(xe.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?De.get(c).bytesPerElement:1,o=N.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(j,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function et(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,pt(e,t,n),e.side=0,e.needsUpdate=!0,pt(e,t,n),e.side=2):pt(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),y=Ne.get(n),y.init(t),x.push(y),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(y.pushLight(e),e.castShadow&&y.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(y.pushLight(e),e.castShadow&&y.pushShadow(e))}),y.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t)if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];et(a,n,e),r.add(a)}else et(t,n,e),r.add(t)}),y=x.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){if(r.forEach(function(e){N.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0){t(e);return}setTimeout(n,10)}xe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let tt=null;function nt(e){tt&&tt(e)}function rt(){at.stop()}function it(){at.start()}let at=new Ra;at.setAnimationLoop(nt),typeof self<`u`&&at.setContext(self),this.setAnimationLoop=function(e){tt=e,qe.setAnimationLoop(e),e===null?at.stop():at.start()},qe.addEventListener(`sessionstart`,rt),qe.addEventListener(`sessionend`,it),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){console.error(`THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(C===!0)return;if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),qe.enabled===!0&&qe.isPresenting===!0&&(qe.cameraAutoUpdate===!0&&qe.updateCamera(t),t=qe.getCamera()),e.isScene===!0&&e.onBeforeRender(S,e,t,E),y=Ne.get(e,x.length),y.init(t),x.push(y),me.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),de.setFromProjectionMatrix(me,Ge,t.reversedDepth),pe=this.localClippingEnabled,fe=Pe.init(this.clippingPlanes,pe),v=Me.get(e,b.length),v.init(),b.push(v),qe.enabled===!0&&qe.isPresenting===!0){let e=S.xr.getDepthSensingMesh();e!==null&&F(e,t,-1/0,S.sortObjects)}F(e,t,0,S.sortObjects),v.finish(),S.sortObjects===!0&&v.sort(oe,se),ve=qe.enabled===!1||qe.isPresenting===!1||qe.hasDepthSensing()===!1,ve&&Ie.addToRenderList(v,e),this.info.render.frame++,fe===!0&&Pe.beginShadows();let n=y.state.shadowsArray;Fe.render(n,e,t),fe===!0&&Pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let r=v.opaque,i=v.transmissive;if(y.setupLights(),t.isArrayCamera){let n=t.cameras;if(i.length>0)for(let t=0,a=n.length;t<a;t++){let a=n[t];st(r,i,e,a)}ve&&Ie.render(e);for(let t=0,r=n.length;t<r;t++){let r=n[t];ot(v,e,r,r.viewport)}}else i.length>0&&st(r,i,e,t),ve&&Ie.render(e),ot(v,e,t);E!==null&&T===0&&(we.updateMultisampleRenderTarget(E),we.updateRenderTargetMipmap(E)),e.isScene===!0&&e.onAfterRender(S,e,t),Ue.resetDefaultState(),D=-1,ee=null,x.pop(),x.length>0?(y=x[x.length-1],fe===!0&&Pe.setGlobalState(S.clippingPlanes,y.state.camera)):y=null,b.pop(),v=b.length>0?b[b.length-1]:null};function F(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)y.pushLight(e),e.castShadow&&y.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||de.intersectsSprite(e)){r&&ge.setFromMatrixPosition(e.matrixWorld).applyMatrix4(me);let t=ke.update(e),i=e.material;i.visible&&v.push(e,t,i,n,ge.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||de.intersectsObject(e))){let t=ke.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),ge.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ge.copy(e.boundingSphere.center)),ge.applyMatrix4(e.matrixWorld).applyMatrix4(me)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&v.push(e,t,s,n,ge.z,o)}}else i.visible&&v.push(e,t,i,n,ge.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)F(i[e],t,n,r)}function ot(e,t,n,r){let i=e.opaque,a=e.transmissive,o=e.transparent;y.setupLightsView(n),fe===!0&&Pe.setGlobalState(S.clippingPlanes,n),r&&M.viewport(O.copy(r)),i.length>0&&ct(i,t,n),a.length>0&&ct(a,t,n),o.length>0&&ct(o,t,n),M.buffers.depth.setTest(!0),M.buffers.depth.setMask(!0),M.buffers.color.setMask(!0),M.setPolygonOffset(!1)}function st(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[r.id]===void 0&&(y.state.transmissionRenderTarget[r.id]=new kt(1,1,{generateMipmaps:!0,type:xe.has(`EXT_color_buffer_half_float`)||xe.has(`EXT_color_buffer_float`)?g:l,minFilter:c,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace}));let a=y.state.transmissionRenderTarget[r.id],o=r.viewport||O;a.setSize(o.z*S.transmissionResolutionScale,o.w*S.transmissionResolutionScale);let s=S.getRenderTarget(),u=S.getActiveCubeFace(),d=S.getActiveMipmapLevel();S.setRenderTarget(a),S.getClearColor(ne),A=S.getClearAlpha(),A<1&&S.setClearColor(16777215,.5),S.clear(),ve&&Ie.render(n);let f=S.toneMapping;S.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),y.setupLightsView(r),fe===!0&&Pe.setGlobalState(S.clippingPlanes,r),ct(e,n,r),we.updateMultisampleRenderTarget(a),we.updateRenderTargetMipmap(a),xe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=a.object,s=a.geometry,c=a.material,l=a.group;if(c.side===2&&o.layers.test(r.layers)){let t=c.side;c.side=1,c.needsUpdate=!0,ut(o,n,r,s,c,l),c.side=t,c.needsUpdate=!0,e=!0}}e===!0&&(we.updateMultisampleRenderTarget(a),we.updateRenderTargetMipmap(a))}S.setRenderTarget(s,u,d),S.setClearColor(ne,A),p!==void 0&&(r.viewport=p),S.toneMapping=f}function ct(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=a.object,s=a.geometry,c=a.group,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&ut(o,t,n,s,l,c)}}function ut(e,t,n,r,i,a){e.onBeforeRender(S,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(S,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,S.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,S.renderBufferDirect(n,t,r,i,e,a),i.side=2):S.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(S,t,n,r,i,a)}function pt(e,t,n){t.isScene!==!0&&(t=_e);let r=N.get(e),i=y.state.lights,a=y.state.shadowsArray,o=i.state.version,s=Ae.getParameters(e,i.state,a,t,n),c=Ae.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial?t.environment:null,r.fog=t.fog,r.envMap=(e.isMeshStandardMaterial?Ee:Te).get(e.envMap||r.environment),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Ze),l=new Map,r.programs=l);let u=l.get(c);if(u!==void 0){if(r.currentProgram===u&&r.lightsStateVersion===o)return ht(e,s),u}else s.uniforms=Ae.getUniforms(e),e.onBeforeCompile(s,S),u=Ae.acquireProgram(s,c),l.set(c,u),r.uniforms=s.uniforms;let d=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(d.clippingPlanes=Pe.uniform),ht(e,s),r.needsLights=yt(e),r.lightsStateVersion=o,r.needsLights&&(d.ambientLightColor.value=i.state.ambient,d.lightProbe.value=i.state.probe,d.directionalLights.value=i.state.directional,d.directionalLightShadows.value=i.state.directionalShadow,d.spotLights.value=i.state.spot,d.spotLightShadows.value=i.state.spotShadow,d.rectAreaLights.value=i.state.rectArea,d.ltc_1.value=i.state.rectAreaLTC1,d.ltc_2.value=i.state.rectAreaLTC2,d.pointLights.value=i.state.point,d.pointLightShadows.value=i.state.pointShadow,d.hemisphereLights.value=i.state.hemi,d.directionalShadowMap.value=i.state.directionalShadowMap,d.directionalShadowMatrix.value=i.state.directionalShadowMatrix,d.spotShadowMap.value=i.state.spotShadowMap,d.spotLightMatrix.value=i.state.spotLightMatrix,d.spotLightMap.value=i.state.spotLightMap,d.pointShadowMap.value=i.state.pointShadowMap,d.pointShadowMatrix.value=i.state.pointShadowMatrix),r.currentProgram=u,r.uniformsList=null,u}function mt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Ms.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ht(e,t){let n=N.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function _t(e,t,n,r,i){t.isScene!==!0&&(t=_e),we.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial?t.environment:null,s=E===null?S.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:ze,c=(r.isMeshStandardMaterial?Ee:Te).get(r.envMap||o),l=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,u=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),d=!!n.morphAttributes.position,f=!!n.morphAttributes.normal,p=!!n.morphAttributes.color,m=0;r.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(m=S.toneMapping);let h=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,g=h===void 0?0:h.length,_=N.get(r),v=y.state.lights;if(fe===!0&&(pe===!0||e!==ee)){let t=e===ee&&r.id===D;Pe.setState(r,e,t)}let b=!1;r.version===_.__version?_.needsLights&&_.lightsStateVersion!==v.state.version?b=!0:_.outputColorSpace===s?i.isBatchedMesh&&_.batching===!1||!i.isBatchedMesh&&_.batching===!0||i.isBatchedMesh&&_.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&_.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&_.instancing===!1||!i.isInstancedMesh&&_.instancing===!0||i.isSkinnedMesh&&_.skinning===!1||!i.isSkinnedMesh&&_.skinning===!0||i.isInstancedMesh&&_.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&_.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&_.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&_.instancingMorph===!1&&i.morphTexture!==null?b=!0:_.envMap===c?r.fog===!0&&_.fog!==a||_.numClippingPlanes!==void 0&&(_.numClippingPlanes!==Pe.numPlanes||_.numIntersection!==Pe.numIntersection)?b=!0:_.vertexAlphas===l&&_.vertexTangents===u&&_.morphTargets===d&&_.morphNormals===f&&_.morphColors===p&&_.toneMapping===m?_.morphTargetsCount!==g&&(b=!0):b=!0:b=!0:b=!0:(b=!0,_.__version=r.version);let x=_.currentProgram;b===!0&&(x=pt(r,t,i));let C=!1,w=!1,T=!1,O=x.getUniforms(),te=_.uniforms;if(M.useProgram(x.program)&&(C=!0,w=!0,T=!0),r.id!==D&&(D=r.id,w=!0),C||ee!==e){M.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(j,`projectionMatrix`,e.projectionMatrix),O.setValue(j,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(j,he.setFromMatrixPosition(e.matrixWorld)),Se.logarithmicDepthBuffer&&O.setValue(j,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(j,`isOrthographic`,e.isOrthographicCamera===!0),ee!==e&&(ee=e,w=!0,T=!0)}if(i.isSkinnedMesh){O.setOptional(j,i,`bindMatrix`),O.setOptional(j,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(j,`boneTexture`,e.boneTexture,we))}i.isBatchedMesh&&(O.setOptional(j,i,`batchingTexture`),O.setValue(j,`batchingTexture`,i._matricesTexture,we),O.setOptional(j,i,`batchingIdTexture`),O.setValue(j,`batchingIdTexture`,i._indirectTexture,we),O.setOptional(j,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(j,`batchingColorTexture`,i._colorsTexture,we));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&Le.update(i,n,x),(w||_.receiveShadow!==i.receiveShadow)&&(_.receiveShadow=i.receiveShadow,O.setValue(j,`receiveShadow`,i.receiveShadow)),r.isMeshGouraudMaterial&&r.envMap!==null&&(te.envMap.value=c,te.flipEnvMap.value=c.isCubeTexture&&c.isRenderTargetTexture===!1?-1:1),r.isMeshStandardMaterial&&r.envMap===null&&t.environment!==null&&(te.envMapIntensity.value=t.environmentIntensity),w&&(O.setValue(j,`toneMappingExposure`,S.toneMappingExposure),_.needsLights&&vt(te,T),a&&r.fog===!0&&je.refreshFogUniforms(te,a),je.refreshMaterialUniforms(te,r,ae,ie,y.state.transmissionRenderTarget[e.id]),Ms.upload(j,mt(_),te,we)),r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Ms.upload(j,mt(_),te,we),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(j,`center`,i.center),O.setValue(j,`modelViewMatrix`,i.modelViewMatrix),O.setValue(j,`normalMatrix`,i.normalMatrix),O.setValue(j,`modelMatrix`,i.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];We.update(n,x),We.bind(n,x)}}return x}function vt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function yt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(e,t,n){let r=N.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),N.get(e.texture).__webglTexture=t,N.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=N.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0};let bt=j.createFramebuffer();this.setRenderTarget=function(e,t=0,n=0){E=e,w=t,T=n;let r=!0,i=null,a=!1,o=!1;if(e){let s=N.get(e);if(s.__useDefaultFramebuffer!==void 0)M.bindFramebuffer(j.FRAMEBUFFER,null),r=!1;else if(s.__webglFramebuffer===void 0)we.setupRenderTarget(e);else if(s.__hasExternalTextures)we.rebindTextures(e,N.get(e.texture).__webglTexture,N.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(s.__boundDepthTexture!==t){if(t!==null&&N.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);we.setupDepthRenderbuffer(e)}}let c=e.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(o=!0);let l=N.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(i=Array.isArray(l[t])?l[t][n]:l[t],a=!0):i=e.samples>0&&we.useMultisampledRTT(e)===!1?N.get(e).__webglMultisampledFramebuffer:Array.isArray(l)?l[n]:l,O.copy(e.viewport),te.copy(e.scissor),k=e.scissorTest}else O.copy(ce).multiplyScalar(ae).floor(),te.copy(le).multiplyScalar(ae).floor(),k=ue;if(n!==0&&(i=bt),M.bindFramebuffer(j.FRAMEBUFFER,i)&&r&&M.drawBuffers(e,i),M.viewport(O),M.scissor(te),M.setScissorTest(k),a){let r=N.get(e.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(o){let r=t;for(let t=0;t<e.textures.length;t++){let i=N.get(e.textures[t]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=N.get(e.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,t.__webglTexture,n)}D=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=N.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){M.bindFramebuffer(j.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(!Se.textureFormatReadable(c)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!Se.textureTypeReadable(l)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&(e.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+s),j.readPixels(t,n,r,i,He.convert(c),He.convert(l),a))}finally{let e=E===null?null:N.get(E).__webglFramebuffer;M.bindFramebuffer(j.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=N.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c)if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){M.bindFramebuffer(j.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(!Se.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!Se.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,d),j.bufferData(j.PIXEL_PACK_BUFFER,a.byteLength,j.STREAM_READ),e.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+s),j.readPixels(t,n,r,i,He.convert(l),He.convert(u),0);let f=E===null?null:N.get(E).__webglFramebuffer;M.bindFramebuffer(j.FRAMEBUFFER,f);let p=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await ft(j,p,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,d),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,a),j.deleteBuffer(d),j.deleteSync(p),a}else throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;we.setTexture2D(e,0),j.copyTexSubImage2D(j.TEXTURE_2D,n,0,0,o,s,i,a),M.unbindTexture()};let xt=j.createFramebuffer(),St=j.createFramebuffer();this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=null){a===null&&(i===0?a=0:(dt(`WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels.`),a=i,i=0));let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=He.convert(t.format),_=He.convert(t.type),v;t.isData3DTexture?(we.setTexture3D(t,0),v=j.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(we.setTexture2DArray(t,0),v=j.TEXTURE_2D_ARRAY):(we.setTexture2D(t,0),v=j.TEXTURE_2D),j.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,t.flipY),j.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),j.pixelStorei(j.UNPACK_ALIGNMENT,t.unpackAlignment);let y=j.getParameter(j.UNPACK_ROW_LENGTH),b=j.getParameter(j.UNPACK_IMAGE_HEIGHT),x=j.getParameter(j.UNPACK_SKIP_PIXELS),S=j.getParameter(j.UNPACK_SKIP_ROWS),C=j.getParameter(j.UNPACK_SKIP_IMAGES);j.pixelStorei(j.UNPACK_ROW_LENGTH,h.width),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,h.height),j.pixelStorei(j.UNPACK_SKIP_PIXELS,l),j.pixelStorei(j.UNPACK_SKIP_ROWS,u),j.pixelStorei(j.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=N.get(e),r=N.get(t),h=N.get(n.__renderTarget),g=N.get(r.__renderTarget);M.bindFramebuffer(j.READ_FRAMEBUFFER,h.__webglFramebuffer),M.bindFramebuffer(j.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,N.get(e).__webglTexture,i,d+n),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,N.get(t).__webglTexture,a,m+n)),j.blitFramebuffer(l,u,o,s,f,p,o,s,j.DEPTH_BUFFER_BIT,j.NEAREST);M.bindFramebuffer(j.READ_FRAMEBUFFER,null),M.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||N.has(e)){let n=N.get(e),r=N.get(t);M.bindFramebuffer(j.READ_FRAMEBUFFER,xt),M.bindFramebuffer(j.DRAW_FRAMEBUFFER,St);for(let e=0;e<c;e++)w?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,n.__webglTexture,i),T?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,r.__webglTexture,a),i===0?T?j.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):j.copyTexSubImage2D(v,a,f,p,l,u,o,s):j.blitFramebuffer(l,u,o,s,f,p,o,s,j.COLOR_BUFFER_BIT,j.NEAREST);M.bindFramebuffer(j.READ_FRAMEBUFFER,null),M.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?j.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?j.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):j.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):j.texSubImage2D(j.TEXTURE_2D,a,f,p,o,s,g,_,h);j.pixelStorei(j.UNPACK_ROW_LENGTH,y),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,b),j.pixelStorei(j.UNPACK_SKIP_PIXELS,x),j.pixelStorei(j.UNPACK_SKIP_ROWS,S),j.pixelStorei(j.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&j.generateMipmap(v),M.unbindTexture()},this.initRenderTarget=function(e){N.get(e).__webglFramebuffer===void 0&&we.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?we.setTextureCube(e,0):e.isData3DTexture?we.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?we.setTexture2DArray(e,0):we.setTexture2D(e,0),M.unbindTexture()},this.resetState=function(){w=0,T=0,E=null,M.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ge}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};function Hc(e){return e.kind===`sound`&&typeof e.sound==`string`}function Uc(e,t){return(1/10**((e+(0-e)/t)/20))**.6}var Wc=class{player;audioContext;master;groups=new Map;factories=new Map;active=new Map;detachListeners=[];masterGain=.8;constructor(e){this.player=e,this.detachListeners=[e.addTypedEventListener(`cue`,e=>{let{cue:t}=e.detail;Hc(t)&&this.start(t,0)}),e.addTypedEventListener(`cueexit`,e=>{let{cue:t}=e.detail;Hc(t)&&this.stop(t.id)}),e.addTypedEventListener(`frame`,t=>{if((t.detail.reason===`seek`||t.detail.reason===`init`)&&(this.stopAll(),e.isPlaying))for(let n of e.getActiveCues(`sound`))Hc(n)&&n.sustain&&this.start(n,t.detail.time-n.start)}),e.addTypedEventListener(`statechange`,t=>{if(t.detail.state!==`playing`){this.stopAll();return}for(let t of e.getActiveCues(`sound`))Hc(t)&&t.sustain&&this.start(t,e.currentTime-t.start)})]}define(e,t){if(!e.trim())throw Error(`Sound names cannot be empty`);return this.factories.set(e,t),this}async unlock(){if(typeof window>`u`)return;let e=window.AudioContext??window.webkitAudioContext;if(e){if(!this.audioContext){this.audioContext=new e,this.master=this.audioContext.createGain(),this.master.gain.value=this.masterGain;let t=this.audioContext.createDynamicsCompressor();t.threshold.value=-6,t.knee.value=0,t.ratio.value=20,t.attack.value=.001,t.release.value=.12;let n=this.audioContext.createGain();n.gain.value=1/Uc(-6,20),this.master.connect(t),t.connect(n),n.connect(this.audioContext.destination)}return this.audioContext.state===`suspended`&&await this.audioContext.resume(),this.audioContext}}setMasterGain(e){return this.masterGain=Math.min(1,Math.max(0,e)),this.master&&this.audioContext&&this.master.gain.setTargetAtTime(this.masterGain,this.audioContext.currentTime,.015),this}setGroupGain(e,t){let n=this.getGroup(e);return n&&this.audioContext&&n.gain.setTargetAtTime(Math.min(2,Math.max(0,t)),this.audioContext.currentTime,.015),this}stopAll(){for(let e of[...this.active.keys()])this.stop(e)}destroy(){this.stopAll();for(let e of this.detachListeners)e();this.detachListeners=[],this.audioContext?.close(),this.audioContext=void 0,this.master=void 0,this.groups.clear()}getGroup(e=`sfx`){if(!this.audioContext||!this.master)return;let t=this.groups.get(e);if(t)return t;let n=this.audioContext.createGain();return n.connect(this.master),this.groups.set(e,n),n}start(e,t){if(this.active.has(e.id)||!this.audioContext)return;let n=this.factories.get(e.sound),r=this.getGroup(e.group);if(!n||!r)return;let i=this.audioContext.createGain();i.gain.value=e.gain??1,i.connect(r);let a=n({audioContext:this.audioContext,output:i,cue:e,offset:Math.max(0,t)}),o=a&&typeof a.stop==`function`?a:void 0;this.active.set(e.id,{handle:o,output:i})}stop(e){let t=this.active.get(e);if(t){this.active.delete(e);try{t.handle?.stop()}finally{t.output.disconnect()}}}};function Gc(e){return Math.min(1,Math.max(0,e))}var Kc=class extends Event{detail;constructor(e,t){super(e),this.detail=t}};function qc(e,t){if(!Number.isFinite(e)||e<0)throw Error(`${t} must be a finite non-negative number`)}function Jc(e,t){if(!e.id.trim())throw Error(`Timeline ids cannot be empty`);if(qc(e.start,`${e.id}.start`),qc(e.end,`${e.id}.end`),e.end<=e.start)throw Error(`${e.id}.end must be greater than start`);if(e.end>t)throw Error(`${e.id}.end exceeds the player duration`)}function Yc(e,t,n){return t>=e.start&&(t<e.end||t===n&&e.end===n)}function Xc(e,t=1/0){let n=new Set;return e.map(e=>{if(Jc(e,t),n.has(e.id))throw Error(`Duplicate voice cue id: ${e.id}`);n.add(e.id);for(let t of[`kind`,`speaker`,`text`,`delivery`])if(typeof e[t]!=`string`||!e[t].trim())throw Error(`${e.id}.${t} must be a non-empty string`);return{...e}})}var Zc=class extends EventTarget{context;duration;loop;requestFrame;cancelFrame;shots=[];cues=[];activeShots=new Set;activeCueIds=new Set;frameHandle;lastFrameMs;timeValue=0;rateValue=1;stateValue=`paused`;constructor(e){if(super(),qc(e.duration,`duration`),e.duration===0)throw Error(`duration must be greater than zero`);this.context=e.context,this.duration=e.duration,this.loop=e.loop??!1,this.requestFrame=e.requestFrame??(e=>requestAnimationFrame(e)),this.cancelFrame=e.cancelFrame??(e=>cancelAnimationFrame(e)),this.setPlaybackRate(e.playbackRate??1);for(let t of e.shots??[])this.addShot(t,!1);for(let t of e.cues??[])this.addCue(t,!1);this.reconcile(0,0,`init`,!0)}get currentTime(){return this.timeValue}get playbackRate(){return this.rateValue}get state(){return this.stateValue}get isPlaying(){return this.stateValue===`playing`}addTypedEventListener(e,t,n){let r=t;return this.addEventListener(e,r,n),()=>this.removeEventListener(e,r,n)}addShot(e,t=!0){if(Jc(e,this.duration),this.shots.some(t=>t.id===e.id))throw Error(`Duplicate shot id: ${e.id}`);return this.shots.push(e),this.shots.sort((e,t)=>e.start-t.start||e.end-t.end||e.id.localeCompare(t.id)),t&&this.reconcile(this.timeValue,this.timeValue,`init`,!0),this}addCue(e,t=!0){if(Jc(e,this.duration),this.cues.some(t=>t.id===e.id))throw Error(`Duplicate cue id: ${e.id}`);return this.cues.push({...e}),this.cues.sort((e,t)=>e.start-t.start||e.end-t.end||e.id.localeCompare(t.id)),t&&this.reconcile(this.timeValue,this.timeValue,`init`,!0),this}getShots(){return this.shots}getCues(){return this.cues}getActiveCues(e){return this.cues.filter(t=>this.activeCueIds.has(t.id)&&(!e||t.kind===e))}setPlaybackRate(e){if(!Number.isFinite(e)||e<=0||e>16)throw Error(`playbackRate must be greater than 0 and no more than 16`);return this.rateValue=e,this}play(){return this.stateValue===`playing`?this:(this.timeValue>=this.duration&&this.seek(0),this.stateValue=`playing`,this.lastFrameMs=void 0,this.emit(`statechange`,{state:this.stateValue}),this.frameHandle=this.requestFrame(this.onAnimationFrame),this)}pause(){return this.frameHandle!==void 0&&this.cancelFrame(this.frameHandle),this.frameHandle=void 0,this.lastFrameMs=void 0,this.stateValue!==`paused`&&(this.stateValue=`paused`,this.emit(`statechange`,{state:this.stateValue})),this}seek(e){qc(e,`seek time`);let t=Math.min(e,this.duration),n=this.timeValue;return this.timeValue=t,this.stateValue===`ended`&&t<this.duration&&(this.stateValue=`paused`),this.reconcile(n,t,`seek`,!0),this}step(e){if(!Number.isFinite(e))throw Error(`step seconds must be finite`);this.pause();let t=this.timeValue;return this.timeValue=Math.min(this.duration,Math.max(0,t+e)),this.reconcile(t,this.timeValue,`step`,!0),this}refresh(){return this.reconcile(this.timeValue,this.timeValue,`init`,!0),this}destroy(){this.pause();let e=this.makeFrame(this.timeValue,this.timeValue,`init`);for(let t of[...this.shots].reverse())this.activeShots.has(t.id)&&t.leave?.(this.shotFrame(t,e));this.activeShots.clear(),this.activeCueIds.clear()}onAnimationFrame=e=>{if(this.stateValue!==`playing`)return;let t=this.timeValue,n=this.lastFrameMs===void 0?0:Math.max(0,Math.min(.25,(e-this.lastFrameMs)/1e3));this.lastFrameMs=e;let r=t+n*this.rateValue;if(r>=this.duration)if(this.timeValue=this.duration,this.reconcile(t,this.duration,`play`),this.loop){let t=r%this.duration,n=this.timeValue;this.timeValue=t,this.reconcile(n,t,`seek`,!0),this.lastFrameMs=e}else{this.stateValue=`ended`,this.frameHandle=void 0,this.lastFrameMs=void 0,this.emit(`statechange`,{state:this.stateValue});return}else this.timeValue=r,this.reconcile(t,r,`play`);this.frameHandle=this.requestFrame(this.onAnimationFrame)};reconcile(e,t,n,r=!1){let i=this.makeFrame(e,t,n),a=new Set(this.shots.filter(e=>Yc(e,t,this.duration)).map(e=>e.id));for(let e of[...this.shots].reverse())this.activeShots.has(e.id)&&!a.has(e.id)&&e.leave?.(this.shotFrame(e,i));for(let e of this.shots)!this.activeShots.has(e.id)&&a.has(e.id)&&e.enter?.(this.shotFrame(e,i));this.activeShots.clear();for(let e of a)this.activeShots.add(e);for(let o of this.shots)a.has(o.id)&&(r||t!==e||n===`play`)&&o.update?.(this.shotFrame(o,i));let o=new Set(this.cues.filter(e=>Yc(e,t,this.duration)).map(e=>e.id)),s=!1;for(let e of this.cues)this.activeCueIds.has(e.id)&&!o.has(e.id)&&(s=!0,this.emit(`cueexit`,{cue:e,frame:i}));for(let r of this.cues)!this.activeCueIds.has(r.id)&&o.has(r.id)&&(s=!0,this.emit(`cueenter`,{cue:r,frame:i})),(t>e&&r.start>=e&&r.start<t||n===`seek`&&r.fireOnSeek&&o.has(r.id))&&this.emit(`cue`,{cue:r,frame:i});this.activeCueIds.clear();for(let e of o)this.activeCueIds.add(e);(s||r)&&this.emit(`activecueschange`,{cues:this.getActiveCues(),frame:i}),this.emit(`frame`,i)}makeFrame(e,t,n){return{context:this.context,time:t,previousTime:e,delta:t-e,duration:this.duration,reason:n}}shotFrame(e,t){return{...t,shot:e,localTime:Math.max(0,t.time-e.start),progress:Gc((t.time-e.start)/(e.end-e.start))}}emit(e,t){this.dispatchEvent(new Kc(e,t))}},Qc=class{options;detachFrame;resizeObserver;onWindowResize=()=>this.resize();constructor(e){this.options=e;let t=e.renderer.domElement;e.container.contains(t)||e.container.appendChild(t),this.detachFrame=e.player.addTypedEventListener(`frame`,()=>{e.renderer.render(e.scene,this.camera())}),e.autoResize!==!1&&(typeof ResizeObserver<`u`?(this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(e.container)):typeof window<`u`&&window.addEventListener(`resize`,this.onWindowResize)),this.resize(),e.player.refresh()}resize(){let e=typeof window>`u`?1:window.innerWidth,t=typeof window>`u`?1:window.innerHeight,n=Math.max(1,this.options.container.clientWidth||e||1),r=Math.max(1,this.options.container.clientHeight||t||1),i=Math.min(this.options.maxPixelRatio??2,typeof window>`u`?1:window.devicePixelRatio||1);this.options.renderer.setPixelRatio?.(i),this.options.renderer.setSize(n,r,!1);let a=this.camera();`aspect`in a&&(a.aspect=n/r),a.updateProjectionMatrix?.()}destroy(e=!1){this.detachFrame(),this.resizeObserver?.disconnect(),typeof window<`u`&&window.removeEventListener(`resize`,this.onWindowResize),e&&this.options.renderer.dispose?.()}camera(){return typeof this.options.camera==`function`?this.options.camera():this.options.camera}};function $c(e){let t=Math.max(0,Math.floor(e)),n=Math.floor(t/60);return`${String(n).padStart(2,`0`)}:${String(t%60).padStart(2,`0`)}`}function el(e){let t=e;return typeof t.speaker==`string`&&typeof t.text==`string`}function tl(e){let t=e.container??document.body,n=document.createElement(`div`);n.className=`ab-cinematic-ui${e.className?` ${e.className}`:``}`,n.innerHTML=`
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
      <span class="ab-cinematic-time">00:00 / ${$c(e.player.duration)}</span>
      <input class="ab-cinematic-volume" data-action="volume" type="range" min="0" max="1" step="0.01" value="0.8" aria-label="音量">
      ${e.showFullscreen===!1?``:`<button type="button" data-action="fullscreen" aria-label="全屏">⛶</button>`}
    </div>`,t.appendChild(n);let r=n.querySelector(`[data-action="play"]`),i=n.querySelector(`[data-action="seek"]`),a=n.querySelector(`[data-action="volume"]`),o=n.querySelector(`[data-action="fullscreen"]`),s=n.querySelector(`.ab-cinematic-time`),c=n.querySelector(`.ab-cinematic-subtitle`),l=async()=>{await e.audio?.unlock(),e.player.isPlaying?e.player.pause():e.player.play()},u=()=>{e.player.seek(Number(i.value))},d=()=>{e.audio?.setMasterGain(Number(a.value))},f=()=>void t.requestFullscreen?.();r.addEventListener(`click`,l),i.addEventListener(`input`,u),a.addEventListener(`input`,d),o?.addEventListener(`click`,f);let p=[e.player.addTypedEventListener(`frame`,t=>{i.value=String(t.detail.time),s.textContent=`${$c(t.detail.time)} / ${$c(e.player.duration)}`}),e.player.addTypedEventListener(`statechange`,e=>{r.textContent=e.detail.state===`playing`?`Ⅱ`:`▶`,r.setAttribute(`aria-label`,e.detail.state===`playing`?`暂停`:`播放`)}),e.player.addTypedEventListener(`activecueschange`,e=>{c.textContent=e.detail.cues.filter(el).map(e=>`【${e.speaker}】${e.text}`).join(`
`)})];return e.player.refresh(),{root:n,subtitle:c,destroy:()=>{for(let e of p)e();r.removeEventListener(`click`,l),i.removeEventListener(`input`,u),a.removeEventListener(`input`,d),o?.removeEventListener(`click`,f),n.remove()}}}function nl(e,t,n){return Array.from({length:n},(n,r)=>+(e+r*t).toFixed(4))}var rl=nl(282.9,.23,10),il=nl(287,.2,10),al=nl(289.8,.2,10),H={prologueFlashes:[1.2,1.32,1.44,1.56,1.68,1.8,2.3,2.42,2.54,2.66,3.2,3.32,3.44,4.1,4.22],knocks:[42.4,42.72],doorOpens:43.1,safeSpin:84,safeOpen:84.8,cabinetOpen:105.35,threeBlocks:110.2,payTap:117.3,wrapCloth:135.3,pulls:[162.7,163.25,163.8,164.35,165.4,165.95,166.5,167.05],glues:[168.3,168.65,169,169.35,169.7,170.05],magLoadTest:172.4,magInTest:173.9,slideTest:174.3,testShots:[175.2,175.68,176.16,176.64],knifeCut:181.3,gravel:185.35,bulbOff:187.55,suitSunTurn:232,scopeRaiseSpace:243.6,scopeZoomClick:247.4,hatchGreen:250,hatchSlideStart:250.8,hatchSlideEnd:252.4,visorClear:258.2,scopeRelease:259,gloveRing:261.2,gloveOff:262.5,sunHandTurn:262.9,drawGun:264.5,scopeMount:266.8,scopeMountAim:267.5,t1Shots:rl,mag1Out:285.4,mag2In:286.3,t2Shots:il,mag2Out:289.05,mag3In:289.6,t3Shots:al,allSpaceShots:[...rl,...il,...al].sort((e,t)=>e-t),flightStart:291.8,impactTime:312.2,bigPlumeTime:313,visorCrackTime:313.6,bloodSprayTime:313.9,screamFaceTime:317.2,lipReadTime:320.4,panicPuffStart:321.4,fullRetreat:324.2,hatchCloseStart:329.6,hatchCloseEnd:331.4,hatchRed:330,zbhIgnite:328.5,zbhVisorClear:329.2,fadeOutStart:347.2,fadeBlack:349.2},ol=[{id:`v-001`,kind:`narration`,speaker:`旁白`,text:`太空电梯与核聚变是鼓舞。可人类刚走到海边，连造船的船坞都还没搭起来。`,delivery:`男声旁白，冷静克制，略带时代厚重感`,start:11,end:18.634},{id:`v-002`,kind:`dialogue`,speaker:`常伟思`,text:`上级决定实施增援未来计划，第一批特遣队由你带队冬眠。`,delivery:`中年男声，低沉果断，军人语气`,start:19.1,end:25.278},{id:`v-003`,kind:`dialogue`,speaker:`章北海`,text:`冬眠前，请让军官在太空实习一年。上级不希望我们成为不能出海的舰队政委吧？`,delivery:`男声沉稳，语气恳切而坚定，句尾带一点探讨的轻松`,start:25.8,end:33.86},{id:`v-004`,kind:`dialogue`,speaker:`常伟思`,text:`批准。一个月后，三十人随你上天。`,delivery:`男声简洁有力，略带欣慰`,start:34.3,end:38.256},{id:`v-005`,kind:`dialogue`,speaker:`收藏者`,text:`您是军人吧。现在的军人不太像军人了，可您不一样。`,delivery:`五十多岁男声，热情爽朗，带着长辈的打量与笑意`,start:47.5,end:52.9},{id:`v-006`,kind:`dialogue`,speaker:`章北海`,text:`您也曾经是军人。`,delivery:`男声平稳，肯定中带着礼貌`,start:53.6,end:55.76},{id:`v-007`,kind:`dialogue`,speaker:`收藏者`,text:`好眼力。我在总参测绘局服役了大半辈子。`,delivery:`男声爽朗，带着老军人的亲切`,start:56.4,end:60.743},{id:`v-008`,kind:`dialogue`,speaker:`收藏者`,text:`后来在南极雪下找陨石。它们来自尘世之外，每块都像一个新的外星世界。`,delivery:`男声深情，语气陶醉，节奏舒缓`,start:61.2,end:68.621},{id:`v-009`,kind:`dialogue`,speaker:`章北海`,text:`地球本身就是块大陨石，这茶杯也是。这里面的水，说不定也是彗星带来的。`,delivery:`男声带笑，温和地抬杠，像在开玩笑`,start:69.2,end:76.439},{id:`v-010`,kind:`dialogue`,speaker:`收藏者`,text:`呵呵呵，你很精明，已经开始砍价了。可我还是信自个儿的感觉。`,delivery:`男声开怀大笑后点破对方，语气宠溺`,start:76.8,end:83.142},{id:`v-011`,kind:`dialogue`,speaker:`收藏者`,text:`镇宅之宝，火星来的。这些小圆坑，可能是微生物的化石。`,delivery:`男声压低声音献宝般神秘，充满珍视`,start:88,end:93.832},{id:`v-012`,kind:`dialogue`,speaker:`收藏者`,text:`五年前黑格出千倍黄金价买它，我都没答应。`,delivery:`男声自豪，语气斩钉截铁`,start:94.2,end:98.755},{id:`v-013`,kind:`dialogue`,speaker:`章北海`,text:`不用贵，比重大，冲击下不易碎，能用车床加工就行。`,delivery:`男声平静，条理清晰，像在说普通需求`,start:99.6,end:104.9},{id:`v-014`,kind:`dialogue`,speaker:`收藏者`,text:`那就是铁陨石。八克多一立方厘米，车床随便做。`,delivery:`男声行家口气，笃定爽快`,start:105.3,end:110.183},{id:`v-015`,kind:`dialogue`,speaker:`收藏者`,text:`看这韦氏条纹，地球上没有。每克二十美元，三块十八万。`,delivery:`男声报价时带一点推销的热络与试探`,start:110.6,end:116.206},{id:`v-016`,kind:`dialogue`,speaker:`章北海`,text:`给个账号吧，我现在就付款。`,delivery:`男声干脆利落，不假思索`,start:116.8,end:120.155},{id:`v-017`,kind:`dialogue`,speaker:`收藏者`,text:`……呵呵，其实，我是准备你还价的。`,delivery:`男声愣住后尴尬地笑，有点不好意思`,start:121.8,end:126.559},{id:`v-018`,kind:`dialogue`,speaker:`章北海`,text:`不，我接受。`,delivery:`男声平静简短`,start:126.8,end:128.6},{id:`v-019`,kind:`dialogue`,speaker:`章北海`,text:`就这个价吧。就算表示我对要送的人的尊重。`,delivery:`男声低沉缓慢，意味深长，不容拒绝`,start:129.2,end:134.928},{id:`v-020`,kind:`monologue`,speaker:`章北海`,text:`制式无壳弹，弹头直接粘在发射药上。用舱体修补胶，把陨石段粘上去。`,delivery:`内心独白，男声极低极稳，近乎自语`,start:162.1,end:168.931},{id:`v-021`,kind:`monologue`,speaker:`章北海`,text:`布是航天服材料，夹着保温海绵。打进去，它必须碎成渣。`,delivery:`内心独白，冷静到冷酷，字句清晰`,start:177,end:183.209},{id:`v-022`,kind:`radio`,speaker:`无线电·黄河站`,text:`黄河站通播：各过境航天服注意避让漂浮建材区。`,delivery:`无线电通讯音，礼貌职业，略带电流感`,start:192.5,end:197.29},{id:`v-023`,kind:`monologue`,speaker:`章北海`,text:`定位单元留在了舱室，这次外出不会有记录。`,delivery:`内心独白，平静无波`,start:197.9,end:202.367},{id:`v-024`,kind:`monologue`,speaker:`章北海`,text:`散会后他们会出来合影。逆着阳光，面罩透明——最好是日落时。`,delivery:`内心独白，像在陈述一个早已算好的计划`,start:203.3,end:209.518},{id:`v-025`,kind:`narration`,speaker:`旁白`,text:`氧气只够十二小时。八十公里外的一号基地，只是一个看不清的点。`,delivery:`旁白低沉悠远，强调宇宙的辽阔与孤独`,start:210.3,end:217.083},{id:`v-026`,kind:`monologue`,speaker:`章北海`,text:`可在这里，感觉不到和那个蓝色世界的联系。脚下没有大地，四周只有空间。`,delivery:`内心独白，声音放轻，带着奇异的释然与自由`,start:217.9,end:225.534},{id:`v-027`,kind:`monologue`,speaker:`章北海`,text:`同地球、太阳和银河系一样悬浮着，不依附于任何世界。只是存在着。`,delivery:`内心独白，极轻极慢，近乎冥想`,start:226.5,end:234.045},{id:`v-028`,kind:`monologue`,speaker:`章北海`,text:`父亲。您的在天之灵……是不是也是这种感觉？`,delivery:`内心独白，声音微颤又归于温柔，深深的思念`,start:235,end:241.126},{id:`v-029`,kind:`radio`,speaker:`无线电·摄影师`,text:`各位再往外飞一点……好，后排请就位，前排领导请稍等。`,delivery:`无线电通讯，现场指挥的口语，耐心而自然`,start:251,end:256.817},{id:`v-030`,kind:`monologue`,speaker:`章北海`,text:`零下百度，让阳光晒着手。失重取枪、装镜，练了三个月，不会慢。`,delivery:`内心独白，冷静专注，呼吸略沉`,start:261.4,end:267.822},{id:`v-031`,kind:`monologue`,speaker:`章北海`,text:`这里没有空气阻力，子弹从头到尾不减速。`,delivery:`内心独白，冰冷平稳，一字一顿`,start:270.4,end:275.224},{id:`v-032`,kind:`monologue`,speaker:`章北海`,text:`几颗子弹稍稍偏一点——这样，才像陨石雨。`,delivery:`内心独白，极轻极冷，毫无波澜`,start:276.4,end:281.778},{id:`v-033`,kind:`monologue`,speaker:`章北海`,text:`十秒。只要他们别动。`,delivery:`内心独白，极低声，压抑着全部注意力`,start:292.4,end:295.164},{id:`v-034`,kind:`monologue`,speaker:`章北海`,text:`无辜？他们也是无辜的，是他们开启了太空时代的黎明。`,delivery:`内心独白，声音里闪过一丝极淡的痛，随即压下`,start:295.6,end:301.456},{id:`v-035`,kind:`monologue`,speaker:`章北海`,text:`可那段经历禁锢了他们。为了恒星际的飞船，必须消灭他们！`,delivery:`内心独白，重新变得坚硬，字字如铁`,start:301.85,end:308.05},{id:`v-036`,kind:`monologue`,speaker:`章北海`,text:`他们的死，也是最后的贡献。`,delivery:`内心独白，轻得像叹息`,start:308.4,end:311.8},{id:`v-037`,kind:`scene`,speaker:`黄河站与会者（唇语）`,text:`陨石雨！`,delivery:`无声唇语，惊恐地张大嘴喊出这两个字`,start:320.4,end:322.933},{id:`v-038`,kind:`radio`,speaker:`无线电·黄河站`,text:`陨石雨！快回舱——全体回舱！`,delivery:`无线电里炸开的惊恐呼喊，急促破音`,start:323.8,end:327},{id:`v-039`,kind:`monologue`,speaker:`章北海`,text:`并不能保证无工质推进成为方向。但我做了自己能做的。`,delivery:`内心独白，冷漠如深空，没有喜悦也没有悔恨`,start:331.4,end:337.019},{id:`v-040`,kind:`monologue`,speaker:`章北海`,text:`不管以后怎样。在父亲从冥冥中投下的目光里，我可以安心了。`,delivery:`内心独白，声音极轻、极平静，近乎解脱`,start:338,end:345.5}];function sl(e){let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function cl(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}function ll(e,t,n){return e<t?t:e>n?n:e}function ul(e,t,n,r=.08){let i=Math.min(t.length>>2,Math.floor(n*r)),a=t.length;if(t.set(e.subarray(0,a)),!(i<=0||a+i>e.length))for(let n=0;n<i;n++){let r=n/i;t[n]=e[n]*r+e[a+n]*(1-r)}}var dl=new WeakMap;function fl(e){let t=dl.get(e);return t||(t=new Map,dl.set(e,t)),t}function U(e,t,n,r){let i=fl(e),a=`${t}@${Math.round(n*1e3)}@${e.sampleRate}`,o=i.get(a);if(o)return o;let s=e.sampleRate,c=Math.max(64,Math.floor(n*s)),l=e.createBuffer(2,c,s),u=new Float32Array(c),d=new Float32Array(c);r(u,d,s);for(let e of[u,d])for(let t=0;t<e.length;t++){let n=e[t],r=Math.abs(n);r>.85&&(e[t]=(n<0?-1:1)*(.85+.11*Math.tanh((r-.85)/.15)))}return l.copyToChannel(u,0),l.copyToChannel(d,1),i.set(a,l),l}function pl(e,t,n){let r=1/(2*Math.PI*Math.max(10,n)),i=1/t,a=i/(r+i),o=0;for(let t=0;t<e.length;t++)o+=a*(e[t]-o),e[t]=o}function ml(e,t,n){let r=1/(2*Math.PI*Math.max(10,n)),i=r/(r+1/t),a=0,o=0;for(let t=0;t<e.length;t++){let n=e[t];a=i*(a+n-o),o=n,e[t]=a}}function hl(e,t,n,r=1.2){let i=2*Math.sin(Math.PI*ll(n,20,t*.45)/t),a=1/r,o=0,s=0,c=new Float32Array(e.length);for(let t=0;t<e.length;t++){let n=e[t]-o-a*s;s+=i*n,o+=i*s,c[t]=s}return c}function W(e,t,n,r,i,a,o,s=.002,c,l=0){let u=t.length===e.length,d=u?Math.cos((l+1)*Math.PI/4):1,f=u?Math.sin((l+1)*Math.PI/4):0,p=Math.max(0,Math.floor(i*n)),m=Math.min(e.length,Math.floor((i+a)*n)),h=Math.max(1,m-p),g=0;for(let i=p;i<m;i++){let a=(i-p)/n,l=(i-p)/h,u=c===void 0?r:r+(c-r)*l;g+=2*Math.PI*u/n;let m=Math.min(1,a/Math.max(5e-4,s))*Math.exp(-3.8*l),_=Math.sin(g)*o*m;e[i]+=_*d,t[i]+=_*f}}function G(e,t,n,r,i,a,o,s,c,l=0,u=Math.random){let d=Math.max(0,Math.floor(r*n)),f=Math.floor(i*n);if(f<=0||d>=e.length)return;let p=Math.min(f,e.length-d),m=new Float32Array(p);for(let e=0;e<p;e++)m[e]=u()*2-1;let h=o>0?hl(m,n,o,s):m,g=Math.cos((l+1)*Math.PI/4),_=Math.sin((l+1)*Math.PI/4);for(let r=0;r<p;r++){let i=r/n,o=r/p,s=Math.min(1,i/Math.max(4e-4,c))*Math.exp(-4.2*o),l=h[r]*a*s;e[d+r]+=l*g,t[d+r]+=l*_}}function gl(e,t,n,r,i,a,o,s=.996,c=.5,l=1,u=0){let d=Math.max(0,Math.floor(i*n)),f=Math.min(e.length,Math.floor((i+a)*n)),p=Math.max(2,Math.round(n/r)),m=new Float32Array(p*2),h=sl(Math.round(r*977)),g=0;for(let e=0;e<m.length;e++){let t=h()*2-1;g=g*(1-c)+t*c,m[e]=g}let _=Math.cos((u+1)*Math.PI/4),v=Math.sin((u+1)*Math.PI/4),y=0,b=0;for(let r=d;r<f;r++){let i=(r-d)/n,a=(r-d)/(f-d),c=l===1?1:1+(l-1)*Math.min(1,i/.35),u=Math.max(2,p/c);for(b+=1;b>=u;){b-=u;let e=m[y],t=m[(y+1)%m.length];m[y]=(e+t)*.5*s,y=(y+1)%m.length}let h=Math.min(1,i/.003),g=a>.85?(1-a)/.15:1,x=m[y]*o*h*g;e[r]+=x*_,t[r]+=x*v}}function _l(e,t,n,r=.3,i=.78){let a=[1,1.07],o=[1557,1617,1491,1422],s=[225,556];for(let c=0;c<2;c++){let l=c===0?e:t,u=new Float32Array(l),d=new Float32Array(l.length);for(let e=0;e<o.length;e++){let t=Math.max(4,Math.round(o[e]*a[c]*(n/44100))),r=new Float32Array(t),s=0,f=0;for(let e=0;e<l.length;e++){let n=r[s];f=n*.75+f*.25,r[s]=u[e]*.25+f*i,d[e]+=n*.25,s=(s+1)%t}}for(let e=0;e<s.length;e++){let t=Math.max(2,Math.round(s[e]*a[c]*(n/44100))),r=new Float32Array(t),i=0;for(let e=0;e<d.length;e++){let n=r[i],a=d[e],o=-a+n;r[i]=a+n*.5,d[e]=o,i=(i+1)%t}}for(let e=0;e<l.length;e++)l[e]=l[e]*(1-r)+d[e]*r*2.2}}function vl(e,t){let n=`ir:${t}`,r=fl(e),i=r.get(n);if(i)return i;let a=e.sampleRate,o=Math.floor(a*(t===`basement`?2.2:t===`hall`?4.6:.45)),s=e.createBuffer(2,o,a),c=t===`basement`?101:t===`hall`?202:303;for(let e=0;e<2;e++){let n=sl(c+e*77),r=s.getChannelData(e),i=0,l=t===`basement`?3.3:t===`hall`?5.2:11,u=Math.floor((t===`hall`?.024:.003)*a);for(let e=u;e<o;e++){let o=(e-u)/a,s=Math.exp(-o*l/(t===`hall`?1.9:1)),c=t===`hall`?.45-Math.min(.35,o*.07):.6;i+=c*(n()*2-1-i),r[e]=i*s*.42}t===`basement`&&[.0058,.0093,.0131,.0187,.0264,.0369,.0512,.0704,.095].forEach((t,n)=>{let i=Math.floor((t+e*.0013)*a);if(i<o){let e=.85/(1+n*.42)*(n%2==0?1:-.85);r[i]+=e;for(let n=1;n<9;n++){let s=i+Math.floor(t*n*1.7*a);s<o&&(r[s]+=e*.62**n*.6)}}})}return r.set(n,s),s}function yl(e,t){return e[0]=.99886*e[0]+t*.0555179,e[1]=.99332*e[1]+t*.0750759,e[2]=.969*e[2]+t*.153852,e[3]=.8665*e[3]+t*.3104856,e[4]=.55*e[4]+t*.5329522,e[5]=-.7616*e[5]-t*.016898,e[6]=t*.115926,(e[0]+e[1]+e[2]+e[3]+e[4]+e[5]+e[6])*.11}function bl(e,t){return U(e,`noise-${t}`,8,(e,n,r)=>{let i=new Float32Array(e.length+Math.floor(r*.1)),a=new Float32Array(i.length),o=sl(t===`white`?11:t===`pink`?22:33),s=Array(7).fill(0),c=Array(7).fill(0),l=0,u=0;for(let e=0;e<i.length;e++){let n=o()*2-1,r=o()*2-1;t===`white`?(i[e]=n*.5,a[e]=r*.5):t===`pink`?(i[e]=yl(s,n)*2.2,a[e]=yl(c,r)*2.2):(l=ll((l+.02*n)/1.02,-1,1)*3.5,u=ll((u+.02*r)/1.02,-1,1)*3.5,i[e]=l,a[e]=u)}ul(i,e,r,.1),ul(a,n,r,.1)})}function K(e){return{stop(){for(let t of e.sources)try{t.stop()}catch{}for(let t of e.extra??[])try{t()}catch{}for(let t of e.nodes)try{t.disconnect()}catch{}e.sources.length=0,e.nodes.length=0}}}function xl(e,t,n){let r=e.createGain();return r.gain.value=t,n.push(r),r}function Sl(e,t,n,r,i){let a=e.createBiquadFilter();return a.type=t,a.frequency.value=ll(n,20,e.sampleRate*.45),a.Q.value=r,i.push(a),a}function Cl(e,t,n){if(typeof e.createStereoPanner!=`function`)return xl(e,1,n);let r=e.createStereoPanner();return r.pan.value=ll(t,-1,1),n.push(r),r}function q(e,t,n,r,i,a){let o=e.currentTime+(r.when??0),s=e.createBufferSource();s.buffer=n,s.loop=!!r.loop,r.rate!==void 0&&(s.playbackRate.value=r.rate);let c=s;if(r.highpass!==void 0){let t=Sl(e,`highpass`,r.highpass,.7,i);c.connect(t),c=t}if(r.lowpass!==void 0){let t=Sl(e,`lowpass`,r.lowpass,.7,i);c.connect(t),c=t}let l=xl(e,r.gain??1,i);c.connect(l);let u=Cl(e,r.pan??0,i);l.connect(u),u.connect(t),i.push(s),a.push(s);let d=r.offset??0;return s.start(o,Math.max(0,d)),!r.loop&&r.dur!==void 0&&s.stop(o+Math.max(.02,r.dur)),s}function wl(e,t,n,r,i){let a=e.createBufferSource();return a.buffer=bl(e,t),a.loop=!0,r.push(a),i.push(a),a}function Tl(e,t,n,r,i,a,o,s,c,l=.6){let u=wl(e,n,0,s,c),d=Sl(e,r,i,a,s),f=xl(e,0,s);u.connect(d).connect(f).connect(t);let p=e.currentTime;return f.gain.setValueAtTime(0,p),f.gain.linearRampToValueAtTime(o,p+l),u.start(p,Math.random()*8%8),{filter:d,gain:f}}function El(e,t,n,r,i,a,o,s,c,l,u,d){let f=e.currentTime,p=e.createOscillator();p.type=n,p.frequency.setValueAtTime(r,f),l!==void 0&&p.frequency.exponentialRampToValueAtTime(Math.max(1,l),f+Math.max(.01,o));let m=xl(e,0,s);m.gain.setValueAtTime(0,f),m.gain.linearRampToValueAtTime(i,f+a);let h=f+Math.max(a+.02,o-.15);if(m.gain.setValueAtTime(i,h),m.gain.setTargetAtTime(0,h,.045),p.connect(m).connect(t),u!==void 0&&d!==void 0){let t=e.createOscillator();t.frequency.value=u;let n=xl(e,d,s);t.connect(n).connect(m.gain),t.start(f),t.stop(f+o+.3),c.push(t),s.push(t)}return p.start(f),p.stop(f+o+.4),c.push(p),s.push(p),p}var Dl=[],Ol=1;function J(e,t,n,r={}){let i=Math.min(kl,t+Math.max(.05,n));i<=t||Dl.push({id:`s-${String(Ol++).padStart(4,`0`)}`,kind:`sound`,sound:e,group:r.group??`sfx`,gain:r.gain??1,sustain:r.sustain??!1,start:+t.toFixed(4),end:+i.toFixed(4),...r.payload===void 0?{}:{payload:r.payload}})}var kl=352;J(`amb_office`,10,28.8,{group:`amb`,gain:.55,sustain:!0}),J(`amb_hutong_out`,38.8,5.2,{group:`amb`,gain:.85,sustain:!0}),J(`amb_hutong`,44,94,{group:`amb`,gain:.62,sustain:!0}),J(`amb_workshop`,138,22.5,{group:`amb`,gain:.6,sustain:!0}),J(`amb_basement`,160.5,28.5,{group:`amb`,gain:.8,sustain:!0});for(let e of[39,39.55,40.1,40.65,41.2])J(`step_stone`,e,.35,{gain:.6});J(`knock`,42.4,.4,{gain:.85,payload:{v:0}}),J(`knock`,42.72,.4,{gain:.85,payload:{v:1}}),J(`door_creak`,43.1,1.4,{gain:.7});for(let e of[44.3,44.85,45.4])J(`step_wood`,e,.4,{gain:.5});J(`cloth`,46.1,.7,{gain:.5}),J(`tea_pour`,47.55,1.7,{gain:.65}),J(`cup_clink`,49.4,.6,{gain:.55,payload:{f:0}}),J(`cup_clink`,49.95,.6,{gain:.4,payload:{f:1}}),J(`cloth`,56.5,.8,{gain:.45}),J(`stone_tap`,62,.5,{gain:.6}),J(`stone_tap`,65.5,.5,{gain:.4}),J(`cup_pick`,69.5,.5,{gain:.5}),J(`cup_clink`,75.9,.6,{gain:.35,payload:{f:1}}),J(`cloth`,76.9,1.4,{gain:.55});for(let e of[83.4,83.85])J(`step_wood`,e,.4,{gain:.5});J(`safe_dial`,84,.8,{gain:.65}),J(`safe_open`,84.8,1.5,{gain:.85}),J(`microscope`,87.6,.7,{gain:.5}),J(`microscope`,91.7,.7,{gain:.45}),J(`step_wood`,105.35,.4,{gain:.45}),J(`cabinet_open`,105.45,.9,{gain:.6}),J(`stone_tap`,106.4,.5,{gain:.75,payload:{f:0}}),J(`stone_tap`,108,.5,{gain:.75,payload:{f:1}});for(let e of[110.15,110.42,110.68])J(`stone_tap`,e,.5,{gain:.7});J(`stone_tap`,113,.4,{gain:.35}),J(`cloth`,116.7,.5,{gain:.45}),J(`phone_taps`,117.25,1.1,{gain:.5}),J(`cloth`,135.2,2.2,{gain:.7}),J(`paper`,10.4,.8,{gain:.45}),J(`holo_click`,14.6,.5,{gain:.45}),J(`holo_click`,33.8,.5,{gain:.4}),J(`cnc_start`,138.6,3.4,{gain:.7}),J(`cnc_idle`,139.5,1.3,{gain:.5,sustain:!0}),J(`cnc_idle`,145.2,1.4,{gain:.5,sustain:!0}),J(`cnc_idle`,149.3,1,{gain:.5,sustain:!0});var Al=[[140.6,4.5],[146.4,3.2]],jl=[[150.2,1.5],[152.4,1.5],[154.2,1.5],[156,1.5]];for(let[e,t]of Al)J(`cnc_cut`,e,t,{gain:.55,sustain:!0,payload:{mode:`rough`}}),J(`chip_tings`,e,t,{gain:.5,sustain:!0});for(let[e,t]of jl)J(`cnc_cut`,e,t,{gain:.45,sustain:!0,payload:{mode:`slice`}}),J(`chip_tings`,e,t,{gain:.45,sustain:!0});J(`cnc_stop`,157.6,2.2,{gain:.65}),J(`chip_handful`,158,1.4,{gain:.6}),J(`cnc_unclamp`,159.2,1.2,{gain:.7}),J(`wrench`,159.55,1,{gain:.6});for(let e of H.pulls)J(`pliers`,e,.6,{gain:.7});for(let e of H.glues)J(`glue`,e,.5,{gain:.6});for(let e=0;e<10;e++)J(`rounds_set`,170.3+e*.13,.3,{gain:.45});J(`mag_load`,H.magLoadTest,1.3,{gain:.7}),J(`mag_in`,H.magInTest,.4,{gain:.75,payload:{wet:.2}}),J(`slide_rack`,H.slideTest,.55,{gain:.85,payload:{wet:.2}});for(let e=0;e<H.testShots.length;e++)J(`gunshot_basement`,H.testShots[e],2.4,{gain:.82,payload:{v:e}});J(`tinnitus`,176.75,6,{group:`sfx`,gain:.8,sustain:!0});for(let e of[178.6,179.15,179.7])J(`step_stone`,e,.4,{gain:.35});J(`cloth`,180.2,1,{gain:.65}),J(`knife_cut`,H.knifeCut,1.8,{gain:.75}),J(`gravel`,H.gravel,1.1,{gain:.7}),J(`rounds_set`,186.4,.6,{gain:.55}),J(`rounds_set`,186.75,.6,{gain:.5}),J(`switch_off`,H.bulbOff,.5,{gain:.8}),J(`suit_loop`,0,10,{group:`suit`,gain:.55,sustain:!0}),J(`suit_loop`,189,70,{group:`suit`,gain:.72,sustain:!0}),J(`suit_loop`,259,23.5,{group:`suit`,gain:.86,sustain:!0}),J(`suit_loop`,282.5,29.7,{group:`suit`,gain:1,sustain:!0}),J(`suit_loop`,312.2,39.8,{group:`suit`,gain:.72,sustain:!0}),J(`heartbeat`,172.8,4.3,{group:`suit`,gain:.5,sustain:!0}),J(`heartbeat`,267.5,25,{group:`suit`,gain:.55,sustain:!0}),J(`heartbeat`,292.5,20.6,{group:`suit`,gain:.92,sustain:!0}),J(`heartbeat`,313.1,15.1,{group:`suit`,gain:.65,sustain:!0});for(let e of ol)e.kind===`radio`&&J(`radio_sq`,Math.max(0,e.start-.28),.32,{group:`radio`,gain:.75});J(`radio_sq`,325.2,.25,{group:`radio`,gain:.5}),J(`radio_sq`,326.6,.22,{group:`radio`,gain:.45}),J(`hud_beep`,H.scopeRaiseSpace,.3,{group:`suit`,gain:.45}),J(`hud_beep`,H.scopeZoomClick,.3,{group:`suit`,gain:.5,payload:{f:1}}),J(`hud_beep`,H.hatchGreen,.35,{group:`suit`,gain:.42,payload:{f:2}}),J(`cloth`,259,.8,{gain:.4}),J(`glove_ring`,H.gloveRing,1.1,{group:`suit`,gain:.7}),J(`glove_pop`,H.gloveOff,.7,{group:`suit`,gain:.75}),J(`cloth`,264.4,.7,{gain:.45}),J(`mag_in_vac`,265.4,.35,{group:`suit`,gain:.6}),J(`magnet`,H.scopeMount,.45,{group:`suit`,gain:.85}),J(`hud_beep`,269.8,.3,{group:`suit`,gain:.38,payload:{f:2}});for(let e=0;e<H.allSpaceShots.length;e++){let t=H.allSpaceShots[e];J(`vac_shot`,t,.28,{group:`suit`,gain:.85,payload:{v:e%5}})}J(`mag_out_vac`,H.mag1Out,.4,{group:`suit`,gain:.8}),J(`mag_in_vac`,H.mag2In,.4,{group:`suit`,gain:.85}),J(`mag_out_vac`,H.mag2Out,.4,{group:`suit`,gain:.8}),J(`mag_in_vac`,H.mag3In,.4,{group:`suit`,gain:.85}),J(`suit_jet`,H.zbhIgnite,23.5,{group:`suit`,gain:.9,sustain:!0});for(let[e,t,n,r]of[[44.9,146.83,1,.55],[46.5,220,.98,.45],[61.8,293.66,1.06,.42],[63.6,261.63,1,.4],[65.4,220,1.04,.42],[67.4,196,1,.38],[69,146.83,.97,.45],[77.5,261.63,1.03,.4],[79.2,293.66,1,.36],[88.6,174.61,1.05,.36],[95,220,1,.32],[106.2,196,1.03,.34],[111.2,174.61,1,.32],[120.3,146.83,.98,.42],[136.2,146.83,1.03,.45],[241.8,293.66,1.04,.42],[244,220,.98,.4],[345.8,293.66,1.03,.42],[347.4,146.83,.99,.48]])J(`guqin`,e,6,{group:`music`,gain:r,payload:{freq:t,bend:n??1}});function Ml(e,t,n,r=.35){J(`music_pad`,e,t,{group:`music`,gain:r,sustain:!0,payload:{freqs:n}})}Ml(.2,6.4,[36.71,73.42,110,146.83],.42),Ml(10,9.5,[73.42,110,146.83,174.61],.28),Ml(19,16,[65.41,98,130.81,196],.25),Ml(61,8.4,[146.83,220],.11),Ml(160.5,14,[36.71,55,77.78],.28),Ml(189,12,[73.42,110,164.81,174.61,261.63],.34),Ml(200,12,[58.27,87.31,146.83,174.61,220],.34),Ml(211,12,[87.31,130.81,196,220,329.63],.32),Ml(222,12.5,[65.41,98,146.83,164.81,196],.32),Ml(233,13,[73.42,110,174.61,220,329.63],.38),Ml(245.5,12.5,[98,146.83,220,293.66],.2),J(`music_tense`,269,13.5,{group:`music`,gain:.4,sustain:!0}),J(`music_tense`,292,19.8,{group:`music`,gain:.52,sustain:!0}),Ml(313.5,16.5,[73.42,110,146.83,220,293.66],.4),Ml(329,14.5,[58.27,87.31,146.83,174.61,220],.42),Ml(342,9.2,[73.42,110,146.83,220,293.66,329.63],.44);function Nl(e){e.setGroupGain(`sfx`,.9),e.setGroupGain(`amb`,.6),e.setGroupGain(`music`,.75),e.setGroupGain(`suit`,.85),e.setGroupGain(`radio`,.8);let t=e=>({audioContext:t,output:n,cue:r,offset:i})=>{let a=[],o=[];return q(t,n,U(t,e?`hutong-out`:`hutong-in`,12,(t,n,r)=>{let i=new Float32Array(t.length+4096),a=new Float32Array(t.length+4096),o=sl(404),s=Array(7).fill(0),c=Array(7).fill(0);for(let e=0;e<i.length;e++)i[e]=yl(s,o()*2-1),a[e]=yl(c,o()*2-1);pl(i,r,e?900:420),pl(a,r,e?900:420),ul(i,t,r,.1),ul(a,n,r,.1);let l=e?.09:.035;for(let e=0;e<t.length;e++)t[e]*=l*4,n[e]*=l*4;for(let i=0;i<12;i++){let a=i%2==0?1350:1080;W(t,n,r,a,i+.02,.06,e?.012:.045,.001,void 0,-.35),W(t,n,r,a*1.62,i+.02,.035,e?.006:.02,.001,void 0,-.35)}for(let i of[3.2,3.48,8.6])for(let a of[1,2.31,3.87])W(t,n,r,2450*a,i,1.2,(e?.024:.009)/a,.003,void 0,.6);for(let e=0;e<t.length;e++){let i=e/r,a=Math.exp(-(((i-9.8)/1.4)**2))*.06;t[e]+=t[e]*a*2,n[e]+=n[e]*a*3}_l(t,n,r,.22,.7)}),{loop:!0,offset:i%12,gain:1},a,o),K({nodes:a,sources:o})};e.define(`amb_hutong`,t(!1)),e.define(`amb_hutong_out`,t(!0)),e.define(`amb_office`,({audioContext:e,output:t,offset:n})=>{let r=[],i=[];return q(e,t,U(e,`office-amb`,6,(e,t,n)=>{let r=sl(505),i=Array(7).fill(0);for(let a=0;a<e.length;a++){let o=yl(i,r()*2-1)*.06,s=Math.sin(2*Math.PI*120*a/n)*.004+Math.sin(2*Math.PI*240*a/n)*.002,c=Math.sin(2*Math.PI*528*a/n)*(.0015+.001*Math.sin(2*Math.PI*.4*a/n));e[a]=o+s+c,t[a]=o+s+Math.sin(2*Math.PI*530*a/n)*.0014}}),{loop:!0,offset:n%6,gain:1},r,i),K({nodes:r,sources:i})}),e.define(`amb_workshop`,({audioContext:e,output:t,offset:n})=>{let r=[],i=[];return q(e,t,U(e,`shop-amb`,6,(e,t,n)=>{let r=sl(606),i=Array(7).fill(0),a=Array(7).fill(0);for(let o=0;o<e.length;o++){let s=yl(i,r()*2-1)*.1,c=yl(a,r()*2-1)*.1,l=(Math.sin(2*Math.PI*100*o/n)+.4*Math.sin(2*Math.PI*300*o/n))*.006;e[o]=s+l,t[o]=c+l}pl(e,n,650),pl(t,n,650)}),{loop:!0,offset:n%6,gain:1},r,i),K({nodes:r,sources:i})}),e.define(`amb_basement`,({audioContext:e,output:t,offset:n})=>{let r=[],i=[];return q(e,t,U(e,`base-amb`,10,(e,t,n)=>{let r=sl(707),i=0,a=0;for(let o=0;o<e.length;o++){i=(i+.02*(r()*2-1))/1.02,a=(a+.02*(r()*2-1))/1.02;let s=Math.sin(2*Math.PI*50*o/n)*.01;e[o]=i*.55+s,t[o]=a*.55+s}for(let i of[2.4,7.9])W(e,t,n,920,i,.09,.12,.001,1750,.35),G(e,t,n,i,.03,.06,1800,2,.001,.35,r);_l(e,t,n,.3,.76)}),{loop:!0,offset:n%10,gain:1},r,i),K({nodes:r,sources:i})}),e.define(`knock`,({audioContext:e,output:t,cue:n})=>{let r=[],i=[],a=(n.payload?.v??0)*.06;return q(e,t,U(e,`knock${a}`,.35,(e,t,n)=>{for(let r=0;r<2;r++){let i=r*.19;G(e,t,n,i,.05,.9,620+a*500,2.4,.001),W(e,t,n,210+a*100,i,.14,.55,.001,120),W(e,t,n,440,i,.08,.25,.001)}_l(e,t,n,.25,.65)}),{gain:1},r,i),K({nodes:r,sources:i})}),e.define(`door_creak`,({audioContext:e,output:t})=>{let n=[],r=[];return q(e,t,U(e,`door-creak`,1.4,(e,t,n)=>{G(e,t,n,0,.06,.5,900,3,.002);let r=sl(31),i=0;for(let a=0;a<e.length;a++){let o=a/n,s=165+Math.sin(o*19)*22+o*28;i+=2*Math.PI*s/n;let c=Math.sin(Math.PI*Math.min(1,o/1.3))*(.6+.4*Math.sin(o*43)),l=(Math.sin(i)+.5*Math.sin(i*2.7))*.035*c+(r()*2-1)*.012*c;e[a]+=l,t[a]+=l*.9}_l(e,t,n,.3,.7)}),{gain:1},n,r),K({nodes:n,sources:r})});let n=e=>({audioContext:t,output:n,cue:r})=>{let i=[],a=[],o=cl(r.id)%100;return q(t,n,U(t,`${e?`stepw`:`steps`}${o}`,.4,(t,n,r)=>{let i=sl(o);G(t,n,r,0,.08,.7,e?520:1400,1.8,.002,0,i),W(t,n,r,e?115:95,0,.1,.45,.001,55),e||G(t,n,r,.03,.09,.3,2600,1.4,.004,0,i),_l(t,n,r,e?.2:.35,.65)}),{gain:1,rate:.92+o%15*.01},i,a),K({nodes:i,sources:a})};e.define(`step_stone`,n(!1)),e.define(`step_wood`,n(!0)),e.define(`cloth`,({audioContext:e,output:t,cue:n})=>{let r=[],i=[],a=Math.min(2.4,n.end-n.start),o=cl(n.id)%999;return q(e,t,U(e,`cloth${o}-${Math.round(a*10)}`,a,(e,t,n)=>{let r=sl(o);for(let i=0;i<3;i++)G(e,t,n,a/3.5*i,a*.42,.35,1500,.9,a*.12,(i-1)*.3,r);pl(e,n,2600),pl(t,n,2600)}),{gain:1},r,i),K({nodes:r,sources:i})}),e.define(`tea_pour`,({audioContext:e,output:t})=>{let n=[],r=[];return q(e,t,U(e,`tea-pour`,1.8,(e,t,n)=>{let r=sl(88);G(e,t,n,0,1.7,.25,1800,1.2,.12,0,r);for(let i=0;i<46;i++){let a=.05+i/46*1.55+r()*.02,o=480+a/1.7*820+r()*140;W(e,t,n,o,a,.035,.11,.002,o*1.35,(r()-.5)*.4)}_l(e,t,n,.2,.6)}),{gain:1},n,r),K({nodes:n,sources:r})}),e.define(`cup_clink`,({audioContext:e,output:t,cue:n})=>{let r=[],i=[],a=n.payload?.f===1?1.12:1;return q(e,t,U(e,`cup-${a}`,.6,(e,t,n)=>{for(let r of[1,1.59,2.14,2.89])W(e,t,n,2180*a*r,0,.5/r,.22/r,.001);G(e,t,n,0,.02,.25,3200,1,5e-4),_l(e,t,n,.25,.65)}),{gain:1},r,i),K({nodes:r,sources:i})}),e.define(`cup_pick`,({audioContext:e,output:t})=>{let n=[],r=[];return q(e,t,U(e,`cup-pick`,.5,(e,t,n)=>{G(e,t,n,0,.12,.35,900,1.2,.02);for(let r of[1,1.6])W(e,t,n,2100*r,.05,.3/r,.09/r,.001)}),{gain:1},n,r),K({nodes:n,sources:r})}),e.define(`stone_tap`,({audioContext:e,output:t,cue:n})=>{let r=[],i=[],a=cl(n.id)%50;return q(e,t,U(e,`stone${a}`,.45,(e,t,n)=>{G(e,t,n,0,.04,.7,1100,1.5,.001,0,sl(a));for(let r of[640,1120,1980,2760])W(e,t,n,r*(.92+a%10*.016),0,.12,.18,.001);W(e,t,n,180,0,.08,.35,.001,90),_l(e,t,n,.22,.65)}),{gain:1},r,i),K({nodes:r,sources:i})}),e.define(`safe_dial`,({audioContext:e,output:t})=>{let n=[],r=[];return q(e,t,U(e,`safe-dial`,.85,(e,t,n)=>{for(let r=0;r<16;r++){let i=r*.042;G(e,t,n,i,.02,.4,2600,4,.001),W(e,t,n,3200,i,.025,.1,.001)}}),{gain:1},n,r),K({nodes:n,sources:r})}),e.define(`safe_open`,({audioContext:e,output:t})=>{let n=[],r=[];return q(e,t,U(e,`safe-open`,1.6,(e,t,n)=>{let r=sl(19);for(let[i,a]of[[.02,140],[.14,180],[.27,160]])G(e,t,n,i,.08,.9,700,2,.001,0,r),W(e,t,n,a,i,.22,.6,.001,a*.6),W(e,t,n,2140,i,.25,.14,.001);let i=0;for(let r=0;r<e.length;r++){let a=r/n;if(a<.35||a>1.2)continue;let o=72+Math.sin(a*31)*11;i+=2*Math.PI*o/n;let s=Math.sin(i)*.07*Math.sin(Math.PI*(a-.35)/.85);e[r]+=s,t[r]+=s}W(e,t,n,65,1.18,.35,.6,.002,38),_l(e,t,n,.38,.74)}),{gain:1},n,r),K({nodes:n,sources:r})}),e.define(`microscope`,({audioContext:e,output:t})=>{let n=[],r=[];return q(e,t,U(e,`micro-click`,.7,(e,t,n)=>{for(let r=0;r<9;r++)G(e,t,n,r*.055,.015,.35,4200,4,5e-4),W(e,t,n,5100,r*.055,.018,.08,5e-4)}),{gain:1},n,r),K({nodes:n,sources:r})}),e.define(`cabinet_open`,({audioContext:e,output:t})=>{let n=[],r=[];return q(e,t,U(e,`cabinet-open`,.9,(e,t,n)=>{G(e,t,n,0,.03,.4,3200,3,.001),W(e,t,n,2600,0,.2,.12,.001),W(e,t,n,920,.12,.55,.05,.08,1080),W(e,t,n,1840,.12,.55,.025,.08,2160),G(e,t,n,.66,.05,.35,1500,2,.001),_l(e,t,n,.3,.7)}),{gain:1},n,r),K({nodes:n,sources:r})}),e.define(`phone_taps`,({audioContext:e,output:t})=>{let n=[],r=[];return q(e,t,U(e,`phone-taps`,1.1,(e,t,n)=>{for(let r=0;r<5;r++)W(e,t,n,1760+r%3*220,r*.14,.05,.07,.002),G(e,t,n,r*.14,.015,.2,2600,2,.001);W(e,t,n,1318.5,.85,.3,.06,.004),W(e,t,n,1975.5,.97,.5,.06,.004)}),{gain:1},n,r),K({nodes:n,sources:r})}),e.define(`paper`,({audioContext:e,output:t})=>{let n=[],r=[];return q(e,t,U(e,`paper`,.8,(e,t,n)=>{let r=sl(41);for(let i=0;i<4;i++)G(e,t,n,i*.12,.18,.25,3400,1.1,.03,0,r);ml(e,n,1800),ml(t,n,1800)}),{gain:1},n,r),K({nodes:n,sources:r})}),e.define(`holo_click`,({audioContext:e,output:t})=>{let n=[],r=[];return El(e,t,`sine`,660,.12,.01,.16,n,r,1320),El(e,t,`sine`,1760,.05,.01,.25,n,r,1760),K({nodes:n,sources:r})}),e.define(`cnc_start`,({audioContext:e,output:t,offset:n})=>{let r=[],i=[],a=e.createOscillator();a.type=`sawtooth`,a.frequency.setValueAtTime(40+n*60,e.currentTime),a.frequency.exponentialRampToValueAtTime(146,e.currentTime+Math.max(.2,3.2-n));let o=Sl(e,`lowpass`,500,1.5,r),s=xl(e,.18,r);return a.connect(o).connect(s).connect(t),a.start(e.currentTime),a.stop(e.currentTime+Math.max(.3,3.3-n)),i.push(a),r.push(a),Tl(e,t,`pink`,`bandpass`,700,1.5,.2,r,i,2.8),K({nodes:r,sources:i})}),e.define(`cnc_idle`,({audioContext:e,output:t})=>{let n=[],r=[],i=e.currentTime;for(let[a,o]of[[146,.06],[292,.035],[438,.02],[73,.05]]){let s=e.createOscillator();s.type=`triangle`,s.frequency.value=a;let c=xl(e,0,n);c.gain.setValueAtTime(0,i),c.gain.linearRampToValueAtTime(o,i+.3),s.connect(c).connect(t),s.start(i),r.push(s),n.push(s)}return Tl(e,t,`pink`,`bandpass`,1100,2.2,.1,n,r,.3),K({nodes:n,sources:r})}),e.define(`cnc_cut`,({audioContext:e,output:t,cue:n,offset:r})=>{let i=[],a=[],o=n.payload?.mode??`rough`;return q(e,t,U(e,`cnc-cut-${o}`,4,(e,t,n)=>{let r=sl(o===`rough`?51:52),i=new Float32Array(e.length+4096);for(let e=0;e<i.length;e++)i[e]=r()*2-1;let a=hl(i,n,o===`rough`?1750:2950,5.5),s=hl(i,n,o===`rough`?3300:4700,9),c=a.length,l=0,u=0,d=new Float32Array(e.length),f=new Float32Array(e.length),p=o===`rough`?31:47;for(let t=0;t<e.length;t++){let e=t/n,r=Math.sin(2*Math.PI*2.7*e)*.15+Math.sin(2*Math.PI*.9*e)*.2,m=.55+.45*Math.sin(2*Math.PI*p*e+r*3),h=(o===`rough`?3120:3890)*(1+r*.06);l+=2*Math.PI*h/n,u+=2*Math.PI*h*1.503/n;let g=(Math.sin(l)*.09+Math.sin(u)*.04)*(.4+.6*m);d[t]=(a[t]*1.8+s[t]*.9)*m*1.4+g+i[t]*.06,f[t]=(a[(t+331)%c]*1.8+s[t]*.9)*m*1.4+g*.9+i[t]*.06}ul(d,e,n,.05),ul(f,t,n,.05);let m=sl(93);for(let n=0;n<e.length;n++){let r=(m()*2-1)*.04;e[n]+=r,t[n]+=r}}),{loop:!0,offset:r%4,gain:1},i,a),K({nodes:i,sources:a})}),e.define(`chip_tings`,({audioContext:e,output:t,offset:n})=>{let r=[],i=[];return q(e,t,U(e,`chip-tings`,5,(e,t,n)=>{let r=sl(64);for(let i=0;i<85;i++){let i=r()*5,a=2600+r()*5200,o=.025+r()*.055,s=(r()-.5)*1.4;W(e,t,n,a,i,.04+r()*.06,o,6e-4,void 0,s),W(e,t,n,a*1.47,i,.025,o*.5,5e-4,void 0,s)}_l(e,t,n,.18,.6)}),{loop:!0,offset:n%5,gain:1},r,i),K({nodes:r,sources:i})}),e.define(`cnc_stop`,({audioContext:e,output:t})=>{let n=[],r=[];return El(e,t,`sawtooth`,146,.12,.02,2.1,n,r,38),Tl(e,t,`pink`,`lowpass`,600,1,.15,n,r,.05),K({nodes:n,sources:r})}),e.define(`chip_handful`,({audioContext:e,output:t})=>{let n=[],r=[];return q(e,t,U(e,`chip-hand`,1.4,(e,t,n)=>{let r=sl(77);for(let i=0;i<55;i++){let i=r()*1.1;W(e,t,n,2400+r()*4800,i,.04,.07*Math.sin(Math.PI*i/1.3),.001,void 0,(r()-.5)*.8)}G(e,t,n,.1,1,.25,4200,.8,.2,0,r)}),{gain:1},n,r),K({nodes:n,sources:r})}),e.define(`cnc_unclamp`,({audioContext:e,output:t})=>{let n=[],r=[];return q(e,t,U(e,`unclamp`,1.2,(e,t,n)=>{let r=sl(82);G(e,t,n,0,.42,.6,3800,.8,.02,0,r),G(e,t,n,.42,.1,.8,850,2,.001,0,r),W(e,t,n,190,.42,.22,.6,.001,90),G(e,t,n,.68,.07,.6,1100,2,.001,0,r)}),{gain:1},n,r),K({nodes:n,sources:r})}),e.define(`wrench`,({audioContext:e,output:t})=>{let n=[],r=[];return q(e,t,U(e,`wrench`,1.1,(e,t,n)=>{for(let r=0;r<8;r++){let i=r*.11;G(e,t,n,i,.025,.5,2200+r%2*500,3,.001),W(e,t,n,1450,i,.04,.12,.001)}W(e,t,n,740,.92,.15,.2,.001)}),{gain:1},n,r),K({nodes:n,sources:r})}),e.define(`pliers`,({audioContext:e,output:t,cue:n})=>{let r=[],i=[],a=cl(n.id)%30;return q(e,t,U(e,`pliers${a}`,.6,(e,t,n)=>{W(e,t,n,1250+a*6,0,.12,.08,.03,1480),G(e,t,n,.13,.03,.85,1500,2.4,8e-4),W(e,t,n,820,.13,.06,.35,.001,420);for(let r of[3420,5210,7140])W(e,t,n,r*(1+a*.004),.26,.16,.12,6e-4);G(e,t,n,.26,.02,.3,4e3,2,5e-4),_l(e,t,n,.25,.65)}),{gain:1},r,i),K({nodes:r,sources:i})}),e.define(`glue`,({audioContext:e,output:t,cue:n})=>{let r=[],i=[],a=cl(n.id)%40;return q(e,t,U(e,`glue${a}`,.5,(e,t,n)=>{let r=sl(a+5);G(e,t,n,0,.3,.9,420+a,3.2,.02,0,r);for(let i=0;i<6;i++){let i=.04+r()*.2;W(e,t,n,280+r()*260,i,.05,.16,.004,140)}G(e,t,n,.32,.05,.3,900,2,.002,0,r)}),{gain:1},r,i),K({nodes:r,sources:i})}),e.define(`rounds_set`,({audioContext:e,output:t,cue:n})=>{let r=[],i=[],a=cl(n.id)%40;return q(e,t,U(e,`rset${a}`,.3,(e,t,n)=>{G(e,t,n,0,.025,.5,2400,3,8e-4),W(e,t,n,2900+a*14,0,.08,.16,5e-4),W(e,t,n,4700,0,.05,.08,5e-4)}),{gain:1},r,i),K({nodes:r,sources:i})}),e.define(`mag_load`,({audioContext:e,output:t})=>{let n=[],r=[];return q(e,t,U(e,`mag-load`,1.3,(e,t,n)=>{G(e,t,n,0,.35,.3,1800,1.5,.04);for(let r=0;r<4;r++){let i=.18+r*.24;G(e,t,n,i,.03,.55,2400,3,8e-4),W(e,t,n,3100,i,.05,.16,6e-4),G(e,t,n,i+.05,.02,.35,3600,4,8e-4)}}),{gain:1},n,r),K({nodes:n,sources:r})});let r=e=>({audioContext:t,output:n,cue:r})=>{let i=[],a=[],o=r.sound===`mag_in`,s=r.payload?.wet??e;return q(t,n,U(t,`mag-${o?`in`:`out`}-${s}-${cl(r.id)%5}`,.42,(e,t,n)=>{if(o){G(e,t,n,.04,.05,.7,1700,2,.001),W(e,t,n,620,.04,.1,.5,.001,320);for(let r of[2350,4190,6410])W(e,t,n,r,.05,.16,.16,5e-4)}else G(e,t,n,.02,.04,.5,3200,3,.001),G(e,t,n,.07,.18,.45,1450,1.8,.01),W(e,t,n,1800,.08,.1,.12,.01,1200);s>0&&_l(e,t,n,s,.68)}),{gain:1},i,a),K({nodes:i,sources:a})};e.define(`mag_in`,r(.2)),e.define(`mag_out`,r(.2));let i=e=>({audioContext:t,output:n})=>{let r=[],i=[];return q(t,n,U(t,`magvac-${e}`,.4,(t,n,r)=>{G(t,n,r,0,.07,.6,e?320:420,1.5,.002),W(t,n,r,e?95:120,0,.12,.6,.002,50),e&&W(t,n,r,260,.03,.05,.2,.001),pl(t,r,380),pl(n,r,380)}),{gain:1},r,i),K({nodes:r,sources:i})};e.define(`mag_in_vac`,i(!0)),e.define(`mag_out_vac`,i(!1)),e.define(`slide_rack`,({audioContext:e,output:t,cue:n})=>{let r=[],i=[],a=n.payload?.wet??.2;return q(e,t,U(e,`slide-${a}`,.55,(e,t,n)=>{G(e,t,n,.02,.08,.6,2600,2,.003),W(e,t,n,1680,.02,.06,.2,.002,1100),G(e,t,n,.17,.04,1,2200,2,8e-4),W(e,t,n,740,.17,.12,.5,.001,420);for(let r of[2920,4470,6310])W(e,t,n,r,.17,.15,.18,5e-4);a>0&&_l(e,t,n,a,.68)}),{gain:1},r,i),K({nodes:r,sources:i})}),e.define(`gunshot_basement`,({audioContext:e,output:t,cue:n})=>{let r=[],i=[],a=(n.payload?.v??0)*.04,o=U(e,`gun-direct${a.toFixed(2)}`,1.2,(e,t,n)=>{let r=sl(900+Math.round(a*100));G(e,t,n,0,.045,2.2,4200,.7,4e-4,0,r),G(e,t,n,0,.42,1.5,900,.9,.001,0,r),W(e,t,n,145*(1+a),0,.22,1.4,.001,38)}),s=Sl(e,`lowpass`,11500,.7,r),c=xl(e,.42,r),l=q(e,s,o,{gain:1},r,i);s.connect(c).connect(t);let u=e.createConvolver();u.buffer=vl(e,`basement`);let d=xl(e,.72,r);l.connect(u).connect(d).connect(t),r.push(u);let f=e.createDelay(.5);f.delayTime.value=.0135;let p=xl(e,.42,r),m=Sl(e,`lowpass`,2300,1,r),h=xl(e,.35,r);return l.connect(f),f.connect(m).connect(p).connect(f),m.connect(h).connect(t),r.push(f),K({nodes:r,sources:i})}),e.define(`tinnitus`,({audioContext:e,output:t})=>{let n=[],r=[],i=e.currentTime;for(let[a,o]of[[3620,.028],[4810,.009]]){let s=e.createOscillator();s.type=`sine`,s.frequency.value=a;let c=xl(e,0,n);c.gain.setValueAtTime(0,i),c.gain.linearRampToValueAtTime(o,i+.15),c.gain.setTargetAtTime(0,i+.4,1.4),s.connect(c).connect(t),s.start(i),r.push(s),n.push(s)}return K({nodes:n,sources:r})}),e.define(`knife_cut`,({audioContext:e,output:t})=>{let n=[],r=[];return q(e,t,U(e,`knife-cut`,1.8,(e,t,n)=>{let r=sl(313);for(let i=0;i<4;i++){let a=i*.4;G(e,t,n,a,.32,.7,1150,1.4,.03,0,r),G(e,t,n,a+.05,.22,.4,480,2,.02,0,r)}W(e,t,n,140,.28,.12,.35,.001,70),pl(e,n,3e3),pl(t,n,3e3),_l(e,t,n,.28,.7)}),{gain:1},n,r),K({nodes:n,sources:r})}),e.define(`gravel`,({audioContext:e,output:t})=>{let n=[],r=[];return q(e,t,U(e,`gravel`,1.1,(e,t,n)=>{let r=sl(414);for(let i=0;i<34;i++){let i=.05+r()*.85;G(e,t,n,i,.018,.35,3400+r()*2400,2.5,6e-4,(r()-.5)*.6,r),W(e,t,n,2900+r()*2200,i,.02,.06,5e-4,void 0,0)}_l(e,t,n,.2,.6)}),{gain:1},n,r),K({nodes:n,sources:r})}),e.define(`switch_off`,({audioContext:e,output:t})=>{let n=[],r=[];return q(e,t,U(e,`switch-off`,.4,(e,t,n)=>{G(e,t,n,0,.015,.8,3500,3,4e-4),W(e,t,n,2900,0,.04,.25,5e-4),W(e,t,n,1850,.07,.08,.12,5e-4)}),{gain:1},n,r),K({nodes:n,sources:r})}),e.define(`suit_loop`,({audioContext:e,output:t,offset:n})=>{let r=[],i=[];return q(e,t,U(e,`suit-loop`,8,(e,t,n)=>{let r=sl(1212),i=new Float32Array(e.length+4096);for(let e=0;e<i.length;e++)i[e]=r()*2-1;let a=hl(i,n,820,1.4),o=hl(i,n,460,1.3),s=[.4,4.4];for(let r=0;r<e.length;r++){let c=r/n,l=0;for(let e of s){if(c>=e&&c<e+1.55){let t=(c-e)/1.55;l+=a[r]*Math.sin(Math.PI*t)**1.4*.52}if(c>=e+1.85&&c<e+3.55){let t=(c-(e+1.85))/1.7,n=.9+.1*Math.sin(2*Math.PI*17*t);l+=o[r]*Math.sin(Math.PI*t)**1.2*.42*n}}let u=Math.sin(2*Math.PI*96*c)*.008+i[r]*.014,d=l+u;e[r]=d*1.05+u*.2,t[r]=d*1+u*.25}for(let r of s)W(e,t,n,620,r,.025,.06,.001,380),W(e,t,n,540,r+1.85,.03,.04,.001,360);pl(e,n,2600),pl(t,n,2600)}),{loop:!0,offset:n%8,gain:1},r,i),K({nodes:r,sources:i})}),e.define(`heartbeat`,({audioContext:e,output:t,offset:n})=>{let r=[],i=[],a=.78;return q(e,t,U(e,`heartbeat`,a,(e,t,n)=>{W(e,t,n,58,0,.16,.85,.004,36,0),W(e,t,n,50,.21,.13,.55,.004,34,0),pl(e,n,180),pl(t,n,180)}),{loop:!0,offset:n%a,gain:1},r,i),K({nodes:r,sources:i})}),e.define(`radio_sq`,({audioContext:e,output:t})=>{let n=[],r=[];return q(e,t,U(e,`radio-sq`,.32,(e,t,n)=>{let r=sl(55),i=new Float32Array(e.length);for(let e=0;e<i.length;e++)i[e]=r()*2-1;let a=hl(i,n,1900,2.5);for(let r=0;r<e.length;r++){let i=r/n,o=Math.sin(i*211)>.7?1.6:.5;e[r]=a[r]*o*.5,t[r]=a[r]*o*.5}W(e,t,n,1180,0,.055,.12,.002,void 0,0),W(e,t,n,1180,.24,.06,.1,.002,void 0,0)}),{gain:1},n,r),K({nodes:n,sources:r})}),e.define(`hud_beep`,({audioContext:e,output:t,cue:n})=>{let r=[],i=[],a=n.payload?.f??0;return El(e,t,`sine`,a===2?1480:a===1?1046:880,.14,.004,.11,r,i),a===2&&El(e,t,`sine`,1976,.1,.004,.1,r,i,void 0),K({nodes:r,sources:i})}),e.define(`glove_ring`,({audioContext:e,output:t})=>{let n=[],r=[];return q(e,t,U(e,`glove-ring`,1.1,(e,t,n)=>{for(let r=0;r<24;r++){let i=r*.038;G(e,t,n,i,.02,.4,900+r%3*120,3,.001),W(e,t,n,760+r*4,i,.025,.1,.001)}pl(e,n,1500),pl(t,n,1500)}),{gain:1},n,r),K({nodes:n,sources:r})}),e.define(`glove_pop`,({audioContext:e,output:t})=>{let n=[],r=[];return q(e,t,U(e,`glove-pop`,.6,(e,t,n)=>{G(e,t,n,0,.08,.8,360,1.6,.003),W(e,t,n,110,0,.12,.5,.002,55),G(e,t,n,.08,.25,.35,480,1,.03),pl(e,n,800),pl(t,n,800)}),{gain:1},n,r),K({nodes:n,sources:r})}),e.define(`magnet`,({audioContext:e,output:t})=>{let n=[],r=[];return q(e,t,U(e,`magnet`,.45,(e,t,n)=>{G(e,t,n,0,.03,.9,700,2,8e-4),W(e,t,n,210,0,.12,.65,.001,95),W(e,t,n,640,.005,.12,.25,.001,590),W(e,t,n,1180,.02,.07,.1,.001),pl(e,n,1350),pl(t,n,1350)}),{gain:1},n,r),K({nodes:n,sources:r})}),e.define(`vac_shot`,({audioContext:e,output:t,cue:n})=>{let r=[],i=[],a=(n.payload?.v??0)*5;return q(e,t,U(e,`vacshot${a}`,.26,(e,t,n)=>{W(e,t,n,92+a,0,.1,.95,.001,40),G(e,t,n,0,.035,.55,190,1.2,.0015),G(e,t,n,.032,.025,.25,380,2.5,.001),W(e,t,n,340,.035,.035,.16,.001),pl(e,n,430),pl(t,n,430)}),{gain:1},r,i),K({nodes:r,sources:i})}),e.define(`suit_jet`,({audioContext:e,output:t})=>{let n=[],r=[];Tl(e,t,`brown`,`lowpass`,190,.8,.75,n,r,1.6);let i=e.createOscillator();i.type=`sine`,i.frequency.value=46;let a=xl(e,0,n),o=e.currentTime;return a.gain.setValueAtTime(0,o),a.gain.linearRampToValueAtTime(.22,o+1.5),i.connect(a).connect(t),i.start(o),r.push(i),n.push(i),K({nodes:n,sources:r})}),e.define(`guqin`,({audioContext:e,output:t,cue:n})=>{let r=[],i=[],a=n.payload??{},o=a.freq??146.83,s=a.bend??1,c=U(e,`guqin-${o.toFixed(2)}-${s}`,5.8,(e,t,n)=>{gl(e,t,n,o,.01,5.6,1.35,.9975,.42,s,-.15),gl(e,t,n,o*2.001,.02,2.4,.22,.994,.6,1,.15),pl(e,n,2800),pl(t,n,2800),_l(e,t,n,.35,.84)}),l=xl(e,.85,r);q(e,l,c,{gain:1},r,i),l.connect(t);let u=e.createConvolver();u.buffer=vl(e,`hall`);let d=xl(e,.5,r);return l.connect(u).connect(d).connect(t),r.push(u),K({nodes:r,sources:i})}),e.define(`music_pad`,({audioContext:e,output:t,cue:n,offset:r})=>{let i=[],a=[],o=(n.payload?.freqs??[73.42,110,174.61]).slice(0,8),s=Math.max(2,n.end-n.start),c=e.currentTime,l=Sl(e,`lowpass`,880,.6,i),u=xl(e,0,i),d=Math.min(3.2,s*.28),f=Math.max(.5,s-Math.min(3,s*.3));u.gain.setValueAtTime((e=>{let t=d<=0?1:Math.max(0,Math.min(1,e/d)),n=s-f<=0?1:Math.max(0,Math.min(1,(s-e)/(s-f)));return .22*Math.min(t*t*(3-2*t),n*n*(3-2*n))})(r),c),r<d&&u.gain.linearRampToValueAtTime(.22,c+(d-r)),r<f&&u.gain.setValueAtTime(.22,c+Math.max(.02,f-r)),u.gain.linearRampToValueAtTime(0,c+Math.max(.05,s-r)),l.connect(u),u.connect(t);let p=e.createConvolver();p.buffer=vl(e,`hall`);let m=xl(e,.85,i);return u.connect(p).connect(m).connect(t),i.push(p),o.forEach((t,n)=>{for(let r of[-5,5]){let o=e.createOscillator();o.type=n<2?`triangle`:`sawtooth`,o.frequency.value=t*2**(r/1200);let u=xl(e,n<2?.22:.09,i),d=Cl(e,r<0?-.45:.45,i);o.connect(u).connect(d).connect(l),o.start(c),o.stop(c+s+.1),a.push(o),i.push(o)}}),K({nodes:i,sources:a})}),e.define(`music_tense`,({audioContext:e,output:t})=>{let n=[],r=[];return El(e,t,`sine`,587.33,.06,2.5,19,n,r,void 0,.13,.025),El(e,t,`sine`,589.2,.06,2.5,19,n,r,void 0,.17,.025),El(e,t,`sine`,36.71,.18,2,19,n,r),K({nodes:n,sources:r})})}var Pl=1.8/32,Fl=1.8,Il={classic:4,slim:3};function Ll(e=`classic`){let t=Il[e],n=4+t/2;return{head:{size:[8,8,8],pivot:[0,24,0],offset:[0,4,0],uv:[0,0],inflate:.5},torso:{size:[8,12,4],pivot:[0,12,0],offset:[0,6,0],uv:[16,16],inflate:.25},armR:{size:[t,12,4],pivot:[-5,22,0],offset:[-(n-5),-4,0],uv:[40,16],inflate:.25},armL:{size:[t,12,4],pivot:[5,22,0],offset:[n-5,-4,0],uv:[32,48],inflate:.25},legR:{size:[4,12,4],pivot:[-1.9,12,0],offset:[0,-6,0],uv:[0,16],inflate:.25},legL:{size:[4,12,4],pivot:[1.9,12,0],offset:[0,-6,0],uv:[16,48],inflate:.25}}}var Rl=[`head`,`torso`,`armR`,`armL`,`legR`,`legL`];function zl(e){let[t,n,r]=e.size,[i,a]=e.uv;return{top:{x:i+r,y:a,w:t,h:r},bottom:{x:i+r+t,y:a,w:t,h:r},right:{x:i,y:a+r,w:r,h:n},front:{x:i+r,y:a+r,w:t,h:n},left:{x:i+r+t,y:a+r,w:r,h:n},back:{x:i+r+t+r,y:a+r,w:t,h:n}}}function Bl(e=`classic`){let t=Ll(e);return Object.fromEntries(Object.entries(t).map(([e,t])=>[e,zl(t)]))}var Vl=[`front`,`back`,`left`,`right`,`top`,`bottom`];function Hl(e){return e===`all`?Vl:Array.isArray(e)?e:[e]}function Ul(e){let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Wl(e,t={}){let n=document.createElement(`canvas`);n.width=64,n.height=64;let i=n.getContext(`2d`,{willReadFrequently:!0});i.imageSmoothingEnabled=!1;let a=Bl(t.arm??`classic`),o={ctx:i,fill(e,t,n){for(let r of Hl(t)){let t=a[e][r];i.fillStyle=n,i.fillRect(t.x,t.y,t.w,t.h)}return o},rect(e,t,n,r,s,c,l){let u=a[e][t];return i.fillStyle=l,i.fillRect(u.x+n,u.y+r,s,c),o},px(e,t,n,r,i){return o.rect(e,t,n,r,1,1,i)},erase(e,t,n,r,s,c){let l=a[e][t];return i.clearRect(l.x+n,l.y+r,s,c),o},grain(e,t,n,r=1){for(let o of Hl(t)){let t=a[e][o],s=Ul(r+t.x*131+t.y*977),c=i.getImageData(t.x,t.y,t.w,t.h);for(let e=0;e<c.data.length;e+=4){if(c.data[e+3]===0)continue;let t=1+(s()-.5)*2*n;c.data[e]=Math.max(0,Math.min(255,c.data[e]*t)),c.data[e+1]=Math.max(0,Math.min(255,c.data[e+1]*t)),c.data[e+2]=Math.max(0,Math.min(255,c.data[e+2]*t))}i.putImageData(c,t.x,t.y)}return o},clear(e,t=`all`){for(let n of Hl(t)){let t=a[e][n];i.clearRect(t.x,t.y,t.w,t.h)}return o}};(t.transparent??!1)||(i.fillStyle=`#ffffff`,i.fillRect(0,0,64,64)),e(o);let s=new Vi(n);s.magFilter=r,s.minFilter=r,s.generateMipmaps=!1,s.flipY=!1,s.colorSpace=Re;let c={canvas:n,texture:s,repaint(e){return i.clearRect(0,0,64,64),(t.transparent??!1)||(i.fillStyle=`#ffffff`,i.fillRect(0,0,64,64)),e(o),s.needsUpdate=!0,c}};return c}var Gl=[`left`,`right`,`top`,`bottom`,`front`,`back`];function Kl(e,t,n){let r=zl(Ll(n)[t]),i=e.attributes.uv;Gl.forEach((e,t)=>{let n=r[e],a=n.x/64,o=(n.x+n.w)/64,s=n.y/64,c=(n.y+n.h)/64,l=t*4;i.setXY(l+0,a,s),i.setXY(l+1,o,s),i.setXY(l+2,a,c),i.setXY(l+3,o,c)}),i.needsUpdate=!0}function ql(e){let t=e.arm??`classic`,n=Ll(t),r=e.castShadow??!0,i=new B({map:e.body,roughness:1,metalness:0}),a=new B({map:e.clothes??null,roughness:1,metalness:0,transparent:!0,alphaTest:.5}),o=new z;o.name=`block-figure`;let s=new z;s.name=`joint:hips`,s.position.set(0,n.torso.pivot[1],0),o.add(s);let c={hips:s},l={},u={},d=[],f={head:`neck`,torso:`hips`,armR:`armR`,armL:`armL`,legR:`legR`,legL:`legL`};for(let e of[`neck`,`armR`,`armL`,`legR`,`legL`]){let t=e===`neck`?n.head:n[e],r=new z;r.name=`joint:${e}`,r.position.set(t.pivot[0],t.pivot[1]-n.torso.pivot[1],t.pivot[2]),s.add(r),c[e]=r}for(let o of Rl){let s=n[o],p=c[f[o]],m=new R(...s.size);Kl(m,o,t),d.push(m);let h=new L(m,i);h.name=`part:${o}`,h.position.set(...s.offset),h.castShadow=r,h.receiveShadow=r,p.add(h),l[o]=h;let g=new R(s.size[0]+s.inflate*2,s.size[1]+s.inflate*2,s.size[2]+s.inflate*2);Kl(g,o,t),d.push(g);let _=new L(g,a);_.name=`clothes:${o}`,_.position.set(...s.offset),_.castShadow=r,_.visible=!!e.clothes,p.add(_),u[o]=_}let p={},m=[[`handR`,`armR`,[n.armR.offset[0],-9.5,0],Math.PI/2],[`handL`,`armL`,[n.armL.offset[0],-9.5,0],Math.PI/2],[`head`,`neck`,[0,8,0],0],[`back`,`hips`,[0,6,-2],0],[`hipR`,`hips`,[-4.5,2,0],0],[`hipL`,`hips`,[4.5,2,0],0]];for(let[e,t,n,r]of m){let i=new z;i.name=`anchor:${e}`,i.position.set(...n),i.rotation.x=r,c[t].add(i),p[e]=i}let h={root:o,joints:c,anchors:p,parts:l,clothing:u,arm:t,setBody(e){i.map=e,i.needsUpdate=!0},setClothes(e){a.map=e,a.needsUpdate=!0,h.showClothes(!!e)},setHeight(e){o.scale.setScalar(Pl*e/Fl)},showClothes(e){for(let t of Rl)u[t].visible=e},dispose(){for(let e of d)e.dispose();i.dispose(),a.dispose()}};return h.setHeight(e.heightM??1.8),h}var Jl=[`hips`,`neck`,`armR`,`armL`,`legR`,`legL`];function Yl(e,t){for(let n of Jl){let r=t[n];e.joints[n].rotation.set(...r??[0,0,0])}e.joints.hips.position.y=12+(t.lift??0)}function Xl(e,t,n){let r={};for(let i of Jl){let a=e[i]??[0,0,0],o=t[i]??[0,0,0];r[i]=[a[0]+(o[0]-a[0])*n,a[1]+(o[1]-a[1])*n,a[2]+(o[2]-a[2])*n]}return r.lift=(e.lift??0)+((t.lift??0)-(e.lift??0))*n,r}function Zl(e){let t=Math.sin(e*1.6);return{neck:[t*.02,Math.sin(e*.35)*.12,0],armR:[t*.03,0,.05],armL:[-t*.03,0,-.05],lift:t*.08}}function Ql(e,t=1.4){let n=e*t*Math.PI*2,r=Math.sin(n);return{hips:[0,Math.sin(n)*.04,0],neck:[Math.abs(Math.cos(n))*-.03,0,0],armR:[r*.62,0,.06],armL:[-r*.62,0,-.06],legR:[-r*.58,0,0],legL:[r*.58,0,0],lift:Math.abs(Math.cos(n))*.35-.2}}function $l(e=0,t=0){return{hips:[0,t*.35,0],neck:[e*.6,t*.4,0],armR:[-Math.PI/2+e,t*.25,.09],armL:[-Math.PI/2+e,t*.25,-.24]}}function eu(e){let t=Math.sin(e*.5);return{hips:[-.2+t*.06,Math.sin(e*.31)*.18,Math.cos(e*.43)*.05],neck:[.16+Math.sin(e*.6+1)*.08,Math.sin(e*.4)*.14,0],armR:[-.95+Math.sin(e*.7)*.18,0,.3+t*.08],armL:[-.62+Math.sin(e*.62+2)*.18,0,-.46-t*.08],legR:[-.55+Math.sin(e*.55)*.12,0,.12],legL:[-.26+Math.sin(e*.51+1.7)*.12,0,-.14],lift:t*.5}}var tu=[{dir:[1,0,0],corners:[[1,0,1],[1,0,0],[1,1,0],[1,1,1]]},{dir:[-1,0,0],corners:[[0,0,0],[0,0,1],[0,1,1],[0,1,0]]},{dir:[0,1,0],corners:[[0,1,1],[1,1,1],[1,1,0],[0,1,0]]},{dir:[0,-1,0],corners:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]},{dir:[0,0,1],corners:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]},{dir:[0,0,-1],corners:[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]}];function nu(e,t={}){let[n,r,i]=e.size,a=t.voxel??1,o=t.anchor??`center`,s=o===`center`?-n/2:0,c=o===`center`?-r/2:0,l=o===`center`?-i/2:0,u=Array(n*r*i),d=(e,t,r)=>(t*i+r)*n+e;for(let t=0;t<r;t++)for(let r=0;r<i;r++)for(let i=0;i<n;i++)u[d(i,t,r)]=e.at(i,t,r);let f=(e,t,a)=>e>=0&&t>=0&&a>=0&&e<n&&t<r&&a<i&&u[d(e,t,a)]!==null,p=[],m=[],h=[],g=[],_=new Qn;for(let e=0;e<r;e++)for(let t=0;t<i;t++)for(let r=0;r<n;r++){let n=u[d(r,e,t)];if(n!=null){_.setHex(n);for(let n of tu){if(f(r+n.dir[0],e+n.dir[1],t+n.dir[2]))continue;let i=p.length/3;for(let[i,o,u]of n.corners)p.push((r+i+s)*a,(e+o+c)*a,(t+u+l)*a),m.push(n.dir[0],n.dir[1],n.dir[2]),h.push(_.r,_.g,_.b);g.push(i,i+1,i+2,i,i+2,i+3)}}}let v=new gr;return v.setAttribute(`position`,new cr(p,3)),v.setAttribute(`normal`,new cr(m,3)),v.setAttribute(`color`,new cr(h,3)),v.setIndex(g),v.computeBoundingSphere(),v}function ru(e={}){return new B({vertexColors:!0,roughness:1,metalness:0,...e})}function iu(e,t,n={}){let r=Math.ceil(e)*2,i=r/2;return nu({size:[r,r,r],at(n,r,a){let o=n+.5-i,s=r+.5-i,c=a+.5-i,l=Math.sqrt(o*o+s*s+c*c);return l>e?null:typeof t==`function`?t(n,r,a,l/e):t}},n)}function au(e){let{layers:t,palette:n,axis:r=`x`}=e;if(t.length===0)throw Error(`voxelModel needs at least one slice`);let i=t[0].length,a=t[0][0]?.length??0;for(let e of t){if(e.length!==i)throw Error(`every slice needs the same row count`);for(let t of e)if(t.length!==a)throw Error(`every row needs the same length`)}let o=(e,r,i)=>{let a=t[e][r][i],o=n[a];return o===void 0?null:o};return nu({size:r===`x`?[t.length,i,a]:r===`z`?[a,i,t.length]:[a,t.length,i],at(e,t,n){return r===`x`?o(e,i-1-t,n):r===`z`?o(n,i-1-t,e):o(t,n,e)}},e)}var ou=e=>e<0?0:e>1?1:e,Y=(e,t,n)=>e+(t-e)*n,X=(e,t,n)=>ou((e-t)/(n-t));function Z(e){let t=ou(e);return t*t*(3-2*t)}function Q(e){let t=Math.imul((e|0)^2654435769,2246822507);return t^=t>>>13,t=Math.imul(t,3266489909),t^=t>>>16,(t>>>0)/4294967296}new on,new P,new rt,new P;function su(e,t,n,r){t.updateWorldMatrix(!0,!1);let i=new on().copy(t.matrixWorld);if(n||r){let e=new on,t=new rt;r&&t.setFromEuler(r),e.compose(n??new P,t,new P(1,1,1)),i.multiply(e)}e.matrixAutoUpdate=!0,i.decompose(e.position,e.quaternion,e.scale),e.updateMatrix()}var cu=new P,lu=new P(0,1,0);new P(0,0,1);function uu(e,t,n,r,i=0){Array.isArray(t)?e.position.set(t[0],t[1],t[2]):e.position.copy(t),Array.isArray(n)?cu.set(n[0],n[1],n[2]):cu.copy(n);let a=i*Math.PI/180;if(Math.abs(a)>1e-5){let t=new P().subVectors(cu,e.position).normalize();lu.set(0,1,0).applyAxisAngle(t,a),e.up.copy(lu)}else e.up.set(0,1,0);e.lookAt(cu),Math.abs(e.fov-r)>1e-4&&(e.fov=r,e.updateProjectionMatrix())}function du(e,t){if(t<=e[0][0])return e[0][1];for(let n=0;n<e.length-1;n++){let[r,i]=e[n],[a,o]=e[n+1];if(t>=r&&t<=a)return Xl(i,o,Z(X(t,r,a)))}return e[e.length-1][1]}function fu(e,t){if(t<=0)return e[0];if(t>=1)return e[e.length-1];let n=[],r=0;for(let t=0;t<e.length-1;t++){let i=Math.hypot(e[t+1][0]-e[t][0],e[t+1][1]-e[t][1]);n.push(i),r+=i}let i=t*r;for(let t=0;t<n.length;t++){if(i<=n[t]||t===n.length-1){let r=n[t]>0?i/n[t]:0;return[Y(e[t][0],e[t+1][0],r),Y(e[t][1],e[t+1][1],r)]}i-=n[t]}return e[e.length-1]}function pu(e,t,n,r){return Math.atan2(n-e,r-t)}function mu(e,t,n,r,i){let a=[];for(let o=0;o<e;o++){let e=Array.from({length:t},()=>Array.from({length:n},()=>` `)),s=[...r,...i?.[o]??[]];for(let[r,i,a,o,c]of s)for(let s=r;s<r+a;s++)for(let r=i;r<i+o;r++)s>=0&&s<t&&r>=0&&r<n&&(e[s][r]=c);a.push(e.map(e=>e.join(``)))}return a}var hu=(e,t,n)=>((t-1)/2-e)*n,gu=(e,t,n)=>(e-(t-1)/2)*n;function _u(){let e=.22,t=[[0,0,1,1,`s`],[0,17,1,1,`s`],[1,0,2,20,`#`],[2,0,1,20,`s`],[3,0,2,18,`f`],[4,7,1,4,`f`],[6,7,1,3,`#`],[5,10,1,1,`#`],[11,3,1,4,`m`]];for(let e=4;e<=10;e++){let n=3+Math.floor((e-4)*.32);t.push([e,n,1,4,`g`])}let n=new L(au({palette:{"#":2304048,s:4015700,f:3028288,g:4601385,m:1514015},layers:mu(4,12,20,t),axis:`x`,voxel:e}),ru({roughness:.42,metalness:.55}));n.castShadow=!0;let r=new z;r.name=`pistol`;let i=hu(7.5,12,e),a=gu(4.6,20,e);n.position.set(0,-i,-a),r.add(n);let o=new Nn;o.position.set(0,hu(2,12,e)-i,20/2*e-a),r.add(o);let s=new P(0,hu(0,12,e)-i+.95,gu(9.5,20,e)-a),c=new z;c.name=`muzzleFlash`;let l=new I({color:16765562}),u=new L(new R(.55,.55,.9),l);u.position.z=.35;let d=new L(new R(1.25,.24,.35),new I({color:16751931}));d.position.z=.25;let f=new L(new R(.24,1.25,.35),new I({color:16751931}));f.position.z=.25;let p=new L(new R(.3,.3,.7),new I({color:16774870}));return p.position.z=1,c.add(u,d,f,p),c.visible=!1,o.add(c),{group:r,muzzle:o,scopeMountPos:s}}function vu(){let e=.26,t=new L(au({palette:{"#":1975083,s:3423562,r:5924210},layers:mu(4,5,20,[[1,0,3,20,`#`],[1,0,3,4,`s`],[0,15,5,5,`s`],[2,2,1,3,`r`]]),axis:`x`,voxel:e}),ru({roughness:.35,metalness:.6}));t.castShadow=!0;let n=new z;n.name=`scope`,n.add(t);let r=new I({color:6203622}),i=new L(new R(.62,.62,.05),r);i.position.set(0,0,2.62);let a=new L(new R(.45,.45,.05),new I({color:2377323}));a.position.set(0,0,-10*e-.02),n.add(i,a);let o=new L(new R(.42,.32,.6),new B({color:2831166,roughness:.4,metalness:.5}));return o.position.set(0,.72,-.3),n.add(o),{group:n}}function yu(){let e=new L(au({palette:{m:2501685,b:4542300},layers:[[`mmm`,`mmm`,`mmm`,`mmm`,`mmm`,`mmm`,`mmm`,`bbb`],[`mmm`,`mmm`,`mmm`,`mmm`,`mmm`,`mmm`,`mmm`,`bbb`]],axis:`x`,voxel:.2}),ru({roughness:.4,metalness:.5})),t=new z;return t.add(e),t}function bu(){let e=au({palette:{w:15265524,c:10135476},layers:[[`www`,`www`,`www`,`www`,`www`,`www`],[`www`,`www`,`www`,`www`,`www`,`www`],[`www`,`www`,`www`,`www`,`www`,`www`],[`www`,`www`,`www`,`www`,`www`,`www`],[`www`,`www`,`www`,`www`,`www`,`www`],[`www`,`www`,`www`,`www`,`www`,`www`]],axis:`z`,voxel:.34}),t=new z,n=new B({color:15331317,roughness:.85}),r=new B({color:10135476,roughness:.6,metalness:.25});e.dispose();let i=new L(new R(4.9,4.8,4.9),n);i.position.set(0,-.2,1.2);let a=new L(new R(5.2,1.2,5.2),r);a.position.set(0,-1.6,0),a.geometry.dispose(),a.geometry=new R(5.3,5.3,1.1),a.position.set(0,-.2,-1.3);let o=new L(new R(4.6,2,2.2),n);return o.position.set(0,1.2,2.4),t.add(i,a,o),t.name=`outerGlove`,t}function xu(){let e=new z;e.name=`plssPack`;let t=new B({color:14542317,roughness:.8}),n=new B({color:7174792,roughness:.55,metalness:.3}),r=new B({color:13194300,roughness:.7}),i=new L(new R(6.6,8.6,2.9),t);i.position.set(0,.4,-1.7);let a=new L(new R(5.8,1.4,2.4),n);a.position.set(0,5.2,-1.5);let o=new L(new R(6.7,.8,.3),r);o.position.set(0,2.8,-3.15);let s=new L(new R(2.2,3.8,1.2),n);s.position.set(0,-3.6,-1.5),e.add(i,a,o,s);let c=new B({color:4015439,roughness:.4,metalness:.6}),l=new Nn,u=new Nn;l.position.set(-2.6,-3.8,-2.2),u.position.set(2.6,-3.8,-2.2);for(let t of[l,u]){let n=new L(new R(1.1,1.1,1.3),c);t.add(n),e.add(t)}return{group:e,nozzleL:l,nozzleR:u}}function Su(){let e=new L(new R(1.4,4.2,3.2),new B({color:13161180,roughness:.8}));return e.position.set(-.5,.5,0),e}function Cu(){let e=nu({size:[9,8,9],at(e,t,n){let r=e-4,i=n-4,a=Math.sqrt(r*r+i*i);return t===0&&a<=3.6?15789282:a>4.35||a<2.8?null:t===7?14208440:16052454}},{voxel:.22,anchor:`min`}),t=new z,n=new L(e,ru({roughness:.3,metalness:.05}));t.add(n);let r=new L(new R(1.18,.08,1.18),new B({color:12152356,roughness:.18,metalness:.05,emissive:3807748,emissiveIntensity:.4}));r.position.set(0,1.22,0),t.add(r);let i=new z;return n.position.set(-.99,0,-.99),t.position.set(0,-.88,0),i.add(t),i}function wu(){let e=iu(4,(e,t,n,r)=>r>.92?14670284:15394008,{voxel:.22}),t=new z,n=new L(e,ru({roughness:.35})),r=new L(new R(1.1,.3,1.1),new B({color:15394008,roughness:.35}));r.position.y=1.15;let i=new L(new R(.35,.3,.35),new B({color:9187110,roughness:.4}));i.position.y=1.45;let a=new L(new R(.42,.9,.42),new B({color:15394008,roughness:.35}));return a.position.set(1.1,.4,0),a.rotation.z=-.5,t.add(n,r,i,a),t}function Tu(){let e=new z,t=new L(new R(.45,.45,2.8),new B({color:2958365,roughness:.7}));t.position.z=.8;let n=new B({color:12161603,roughness:.35,metalness:.7}),r=new L(nu({size:[10,10,2],at(e,t,n){let r=Math.hypot(e-4.5,t-4.5);return r<=4.8&&r>=3.2?12161603:null}},{voxel:.35}),n);r.rotation.x=Math.PI/2,r.rotation.x=0,r.position.set(0,0,-.2);let i=new L(new R(2.1,2.1,.08),new B({color:13494517,transparent:!0,opacity:.35,roughness:.1}));return i.position.set(0,0,-.15),e.add(t,r,i),e}function Eu(){let e=new z,t=new L(new R(1.4,3,1.4),new B({color:15262934,roughness:.5})),n=new L(new R(.7,1.1,.7),new B({color:13191218,roughness:.5}));return n.position.y=2,e.add(t,n),e}function Du(){let e=new z,t=new L(new R(2,3.9,.32),new B({color:1382428,roughness:.4,metalness:.4})),n=new L(new R(1.7,3.2,.05),new I({color:12444927}));return n.position.z=.18,e.add(t,n),e}function Ou(){let e=new z,t=new L(new R(3.4,2.4,2.2),new B({color:2304048,roughness:.5,metalness:.4})),n=new L(new R(1.6,1.6,1.8),new B({color:3818834,roughness:.3,metalness:.6}));n.position.z=1.8;let r=new L(new R(1.2,1.2,.1),new I({color:7058672}));return r.position.z=2.72,e.add(t,n,r),e}function ku(e,t,n,r){let i=e*2+1,a=e+.35;return nu({size:[i,t,i],at(t,n,i){let o=t-e,s=i-e;return o*o+s*s>a*a?null:r[Math.floor(Q(t*17+i*31+n*7)*r.length)%r.length]}},{voxel:n})}var Au=new Map;function ju(e,t,n,r,i=!1){let a=`${e}-${t}-${n}-${r[0]}-${i}`,o=Au.get(a);if(o)return o;let s=e*2+2,c=(s-1)/2,l=[];for(let n=0;n<9;n++){let r=Q(t*13+n*7)*Math.PI*2,i=Math.acos(2*Q(t*29+n*11)-1),a=Math.sin(i)*Math.cos(r)*e*.88,o=Math.cos(i)*e*.88,s=Math.sin(i)*Math.sin(r)*e*.88;l.push([a,o,s,e*(.32+Q(n+t)*.25)])}let u=nu({size:[s,s,s],at(n,a,o){let s=n-c,u=a-c,d=o-c,f=Math.sqrt(s*s+u*u*1.12+d*d*.94),p=(Q(n*31+a*17+o*13+t*7)-.5)*.65,m=0;for(let[t,n,r,i]of l){let a=Math.hypot(s-t,u-n,d-r);a<i&&(m=Math.max(m,(1-a/i)*e*.32))}if(f+=p+m,f>e)return null;let h=Q(n*97+a*53+o*19+t);return i&&m>.15&&h>.4?r[2]??r[0]:r[Math.floor(h*r.length)%r.length]}},{voxel:n});return Au.set(a,u),u}function Mu(e,t,n,r,i=.2){return new L(ju(e,t,n,r,i>.25),ru({roughness:i>.25?.45:.78,metalness:i}))}function Nu(){let e=new z,t=new L(ku(2,32,.0022,[4870710,5660478]),ru({roughness:.85}));t.position.y=.0352;let n=new L(new R(.0095,.015,.0095),new B({color:11957058,roughness:.35,metalness:.65}));return n.position.y=.076,e.add(t,n),{group:e,tip:n,stick:t}}var Pu=[`front`,`back`,`left`,`right`,`top`,`bottom`];function Fu(e,t){let{skin:n,shade:r,hair:i,brow:a}=t;if(e.fill(`head`,`all`,n),e.fill(`head`,`top`,i),e.fill(`head`,`back`,i),e.fill(`head`,[`left`,`right`],n),e.rect(`head`,`left`,0,0,8,3,i),e.rect(`head`,`right`,0,0,8,3,i),e.rect(`head`,`left`,0,3,2,4,i),e.rect(`head`,`right`,0,3,2,4,i),t.hairGrey){for(let n of[1,4,6])e.px(`head`,`top`,n,2+n%3,t.hairGrey);e.px(`head`,`back`,2,3,t.hairGrey),e.px(`head`,`back`,5,2,t.hairGrey),e.px(`head`,`left`,1,2,t.hairGrey),e.px(`head`,`right`,1,2,t.hairGrey)}e.rect(`head`,`front`,0,0,8,1,i),e.rect(`head`,`front`,0,1,8,1,i),e.px(`head`,`front`,0,2,i),e.px(`head`,`front`,7,2,i),e.px(`head`,`front`,3,1,t.hairGrey??i),e.rect(`head`,`front`,1,3,2,1,a),e.rect(`head`,`front`,5,3,2,1,a),t.mouth===`cold`&&(e.px(`head`,`front`,2,4,a),e.px(`head`,`front`,5,4,a)),t.happyEyes?(e.rect(`head`,`front`,1,4,2,1,`#2a221e`),e.rect(`head`,`front`,5,4,2,1,`#2a221e`),e.px(`head`,`front`,0,4,r),e.px(`head`,`front`,7,4,r)):(e.px(`head`,`front`,1,4,`#f2ede4`),e.px(`head`,`front`,2,4,`#1f1d24`),e.px(`head`,`front`,5,4,`#1f1d24`),e.px(`head`,`front`,6,4,`#f2ede4`)),t.glasses&&(e.rect(`head`,`front`,0,3,8,1,`#1c1f26`),e.px(`head`,`front`,0,4,`#1c1f26`),e.px(`head`,`front`,3,4,`#1c1f26`),e.px(`head`,`front`,4,4,`#1c1f26`),e.px(`head`,`front`,7,4,`#1c1f26`),e.rect(`head`,`front`,1,5,2,1,`#1c1f26`),e.rect(`head`,`front`,5,5,2,1,`#1c1f26`),e.px(`head`,`front`,1,4,`#d8ecf7`),e.px(`head`,`front`,6,4,`#d8ecf7`)),e.px(`head`,`front`,4,5,r);let o=t.mouth??`neutral`;o===`neutral`?e.rect(`head`,`front`,3,6,2,1,`#8b5449`):o===`soft`||o===`smile`?(e.px(`head`,`front`,2,6,`#8b5449`),e.px(`head`,`front`,5,6,`#8b5449`),e.rect(`head`,`front`,3,6,2,1,o===`smile`?`#9e6254`:`#925a4e`),o===`smile`&&(e.px(`head`,`front`,2,5,`#b98568`),e.px(`head`,`front`,5,5,`#b98568`))):o===`laugh`?(e.rect(`head`,`front`,2,5,4,2,`#5e2b26`),e.rect(`head`,`front`,2,5,4,1,`#f5f1e6`)):o===`awkward`?(e.rect(`head`,`front`,2,6,4,1,`#5e2b26`),e.rect(`head`,`front`,3,6,3,1,`#f5f1e6`),e.px(`head`,`front`,6,5,`#7a3d34`),e.px(`head`,`front`,7,1,`#bfe3ff`),e.px(`head`,`front`,7,2,`#bfe3ff`)):o===`cold`?e.rect(`head`,`front`,3,6,2,1,`#6b3c35`):o===`open`&&(e.rect(`head`,`front`,3,5,2,3,`#3a1417`),e.rect(`head`,`front`,3,5,2,1,`#f4efe4`)),e.rect(`head`,`bottom`,0,0,8,8,r)}function Iu(e,t){return Wl(n=>{Fu(n,{skin:`#e0b28b`,shade:`#c08f68`,hair:`#1d1b1d`,brow:`#251f20`,mouth:t}),n.fill(`torso`,`all`,`#e0b28b`),n.fill(`armR`,`all`,`#e0b28b`),n.fill(`armL`,`all`,`#e0b28b`),n.fill(`legR`,`all`,`#2b3038`),n.fill(`legL`,`all`,`#2b3038`),e===`glove`&&(n.fill(`armR`,`all`,`#8d9aa8`),n.fill(`armL`,`all`,`#8d9aa8`),n.rect(`armR`,`front`,0,0,4,2,`#6e7b88`),n.rect(`armL`,`front`,0,0,4,2,`#6e7b88`))})}function Lu(e){return Wl(t=>{let n=e?`#1e3144`:`#23384c`,r=`#162432`,i=`#d9b158`;t.fill(`torso`,`all`,n),t.grain(`torso`,`all`,.04,11),t.rect(`torso`,`front`,3,0,2,2,r),t.px(`torso`,`front`,2,0,r),t.px(`torso`,`front`,5,0,r),t.rect(`torso`,`front`,1,3,2,1,e?i:`#d2d9df`),t.rect(`torso`,`front`,5,2,2,2,`#b3352d`),t.px(`torso`,`front`,5,2,`#f0cf6b`),t.rect(`torso`,`front`,5,5,2,1,`#cfd8e0`);for(let e of[2,4,6,8])t.px(`torso`,`front`,4,e,r);t.rect(`torso`,`front`,1,6,2,1,`#4b6d8f`);for(let e of[`front`,`back`,`left`,`right`])t.rect(`torso`,e,0,10,e===`front`||e===`back`?8:4,2,`#121820`);t.rect(`torso`,`front`,3,10,2,2,`#9ba6b2`),t.rect(`torso`,`back`,1,1,6,1,r);for(let a of[`armR`,`armL`]){t.fill(a,`all`,n),t.grain(a,`all`,.04,13),t.fill(a,`top`,`#2c4863`),t.rect(a,`top`,1,0,2,4,e?i:`#3c5f80`),e&&(t.px(a,`top`,1,1,`#fff0b8`),t.px(a,`top`,2,2,`#fff0b8`));for(let o of[`front`,`back`,`left`,`right`])t.rect(a,o,0,8,4,1,e?i:r),t.rect(a,o,0,9,4,1,n);for(let e of Pu)t.erase(a,e,0,10,4,2)}for(let e of[`legR`,`legL`]){t.fill(e,`all`,`#1b2b3b`),t.rect(e,`front`,1,0,2,9,`#21364a`);for(let n of Pu)t.rect(e,n,0,9,4,3,`#14171c`)}},{transparent:!0})}function Ru(e){return Wl(t=>{let n=`#e9eef4`,r=`#b4c0cc`,i=`#8592a0`,a=`#d8b25a`,o=e.target?a:e.trim;t.fill(`torso`,`all`,n),t.grain(`torso`,`all`,.025,21),t.fill(`torso`,`top`,`#d2dbe4`),t.rect(`torso`,`front`,2,2,4,4,`#cbd5df`),t.rect(`torso`,`front`,2,2,3,1,`#2d4a63`),t.px(`torso`,`front`,5,3,`#cf4b3e`),t.px(`torso`,`front`,5,4,`#3e82c9`),t.rect(`torso`,`front`,2,4,2,1,`#7d8b98`),e.target&&(t.rect(`torso`,`front`,1,1,6,1,a),t.rect(`torso`,`back`,2,1,4,1,a)),t.rect(`torso`,`front`,0,1,1,9,r),t.rect(`torso`,`front`,7,1,1,9,r),t.rect(`torso`,`back`,0,0,8,10,`#dde5ed`),t.rect(`torso`,`back`,1,1,6,8,`#9aa7b5`);for(let e of[`front`,`back`,`left`,`right`]){let n=e===`front`||e===`back`?8:4;t.rect(`torso`,e,0,10,n,2,i),t.rect(`torso`,e,0,10,n,1,`#aab6c2`)}t.rect(`torso`,`front`,3,10,2,1,`#46525e`);for(let i of[`armR`,`armL`]){t.fill(i,`all`,n),t.fill(i,`top`,o),t.rect(i,`top`,1,1,2,2,e.target?`#fff0c2`:n),t.rect(i,`front`,0,2,4,1,o),t.rect(i,`front`,1,1,2,2,e.target?a:e.trim),t.rect(i,`back`,1,1,2,2,e.target?a:e.trim),t.rect(i,`front`,0,5,4,1,r),t.rect(i,`front`,0,8,4,1,r);for(let e of Pu)t.erase(i,e,0,10,4,2)}for(let e of[`legR`,`legL`]){t.fill(e,`all`,`#e1e8ef`),t.rect(e,`front`,0,4,4,2,`#b2beca`),t.rect(e,`front`,0,5,4,1,`#cfd8e2`),t.rect(e,`front`,0,8,4,3,`#8b98a6`);for(let n of Pu)t.rect(e,n,0,11,4,1,`#4e5864`)}if(t.fill(`head`,`all`,n),t.rect(`head`,`front`,0,7,8,1,i),t.rect(`head`,`left`,0,7,8,1,i),t.rect(`head`,`right`,0,7,8,1,i),t.rect(`head`,`left`,2,2,3,3,`#9aa8b6`),t.rect(`head`,`right`,3,2,3,3,`#9aa8b6`),t.rect(`head`,`left`,3,3,1,1,`#43505e`),t.rect(`head`,`right`,4,3,1,1,`#43505e`),e.target&&(t.rect(`head`,`top`,0,0,8,1,a),t.rect(`head`,`left`,0,0,8,1,a),t.rect(`head`,`right`,0,0,8,1,a)),e.visor===`clear`)t.erase(`head`,`front`,1,1,6,6),t.px(`head`,`front`,1,1,`#d9ebfb`),t.px(`head`,`front`,2,1,`#d9ebfb`);else if(e.visor===`mirror`){let e=[`#2b455e`,`#355673`,`#476c8c`,`#6d7d8c`,`#9d8f73`,`#c4a36a`];for(let n=1;n<=6;n++)t.rect(`head`,`front`,1,n,6,1,e[n-1]);t.px(`head`,`front`,2,2,`#f5d78e`),t.px(`head`,`front`,3,2,`#f5d78e`),t.px(`head`,`front`,3,3,`#f5d78e`),t.px(`head`,`front`,4,3,`#f5d78e`),t.px(`head`,`front`,4,4,`#ffe7b0`),t.px(`head`,`front`,5,4,`#ffe7b0`)}else{t.rect(`head`,`front`,1,1,6,6,`#b9c8d4`),t.rect(`head`,`front`,2,4,4,2,`#a82320`),t.px(`head`,`front`,2,3,`#c32f28`),t.px(`head`,`front`,5,3,`#8c1b19`),t.px(`head`,`front`,3,5,`#d13d34`),t.px(`head`,`front`,4,6,`#7a1412`),t.px(`head`,`front`,1,4,`#c22b24`);for(let[e,n]of[[3,3],[4,3],[3,2],[2,1],[5,2],[6,1],[4,4],[3,5],[2,6],[5,4],[6,5],[5,5],[6,6]])t.px(`head`,`front`,e,n,`#f5f9fc`)}},{transparent:!0})}var zu=class{figure;bodyKey=``;clothesKey=``;skins=new Map;constructor(e){this.figure=ql({body:e.body,clothes:e.clothes??null,heightM:e.heightM,arm:e.arm,castShadow:e.castShadow??!0})}setBody(e,t){this.bodyKey!==e&&(this.bodyKey=e,this.figure.setBody(t))}setClothes(e,t){this.clothesKey!==e&&(this.clothesKey=e,this.figure.setClothes(t))}addBackpack(){let e=xu();return this.figure.anchors.back.add(e.group),{nozzleL:e.nozzleL,nozzleR:e.nozzleR}}addSidePocket(){this.figure.anchors.hipR.add(Su())}place(e,t,n,r=0,i=0,a=0){this.figure.root.position.set(e,t,n),this.figure.root.rotation.set(i,r,a)}pose(e){}};function Bu(){let e=Lu(!1),t=Lu(!0),n=Ru({trim:`#3b7fc4`,visor:`clear`}),r=Ru({trim:`#3b7fc4`,visor:`mirror`}),i=Wl(e=>{let t=`#4d3b30`,n=`#3b2d24`;e.fill(`torso`,`all`,t),e.grain(`torso`,`all`,.06,31),e.rect(`torso`,`front`,3,0,2,2,n),e.px(`torso`,`front`,2,0,n),e.px(`torso`,`front`,5,0,n);for(let t of[2,4,6,8])e.px(`torso`,`front`,4,t,`#9c825f`);e.rect(`torso`,`front`,1,6,2,3,`#5c4738`),e.rect(`torso`,`front`,5,6,2,3,`#5c4738`),e.rect(`torso`,`front`,1,6,2,1,n),e.rect(`torso`,`front`,5,6,2,1,n);for(let r of[`armR`,`armL`]){e.fill(r,`all`,t),e.grain(r,`all`,.06,33);for(let t of Pu)e.erase(r,t,0,10,4,2);e.rect(r,`front`,0,9,4,1,n)}for(let t of[`legR`,`legL`]){e.fill(t,`all`,`#494c50`);for(let n of Pu)e.rect(t,n,0,9,4,3,`#262321`)}},{transparent:!0}),a=e=>Wl(t=>{Fu(t,{skin:`#d7a57f`,shade:`#b88562`,hair:`#4e4944`,hairGrey:`#a39d94`,brow:`#4c4640`,mouth:e,happyEyes:e===`laugh`}),t.fill(`torso`,`all`,`#d7a57f`),t.fill(`armR`,`all`,`#d7a57f`),t.fill(`armL`,`all`,`#d7a57f`),t.fill(`legR`,`all`,`#494c50`),t.fill(`legL`,`all`,`#494c50`),t.px(`head`,`front`,2,2,`#c4916c`),t.px(`head`,`front`,5,2,`#c4916c`)}).texture,o=Wl(e=>{Fu(e,{skin:`#c99572`,shade:`#ab7958`,hair:`#2e2b2b`,hairGrey:`#8a8580`,brow:`#2c2625`,mouth:`neutral`,glasses:!0}),e.fill(`torso`,`all`,`#c99572`),e.fill(`armR`,`all`,`#c99572`),e.fill(`armL`,`all`,`#c99572`),e.fill(`legR`,`all`,`#1b2b3b`),e.fill(`legL`,`all`,`#1b2b3b`)}).texture;return{bodyGround:Iu(`skin`,`neutral`).texture,bodySmile:Iu(`skin`,`smile`).texture,bodySpace:Iu(`glove`,`neutral`).texture,bodySpaceSoft:Iu(`glove`,`soft`).texture,bodySpaceCold:Iu(`glove`,`cold`).texture,uniform:e.texture,suitClear:n.texture,suitMirror:r.texture,colBody:a(`smile`),colLaugh:a(`laugh`),colAwkward:a(`awkward`),colProud:a(`soft`),colClothes:i.texture,cwsBody:o,cwsUniform:t.texture}}function Vu(){let e=[`#d3a27c`,`#c7906b`,`#b77f58`,`#dbb18c`],t=[`#211d1c`,`#1d1b1d`,`#3a322c`,`#2d2724`],n=[],r=[];e.forEach((e,i)=>{let a=`#a8795b`;n.push(Wl(n=>{Fu(n,{skin:e,shade:a,hair:t[i],brow:`#26201e`,mouth:`neutral`}),n.fill(`torso`,`all`,e),n.fill(`armR`,`all`,e),n.fill(`armL`,`all`,e)}).texture),r.push(Wl(n=>{Fu(n,{skin:e,shade:a,hair:t[i],brow:`#26201e`,mouth:`open`}),n.rect(`head`,`front`,1,3,2,1,`#f2ede4`),n.rect(`head`,`front`,5,3,2,1,`#f2ede4`),n.fill(`torso`,`all`,e),n.fill(`armR`,`all`,e),n.fill(`armL`,`all`,e)}).texture)});let i=[`#3b7fc4`,`#c94b40`,`#d29b3d`],a=[],o=[];for(let e=0;e<6;e++){let t=e<3,n=i[e%3];a.push(Ru({trim:n,target:t,visor:`mirror`}).texture),o.push(Ru({trim:n,target:t,visor:`clear`}).texture)}return{bodies:n,screamBodies:r,suitsMirror:a,suitsClear:o,suitsCrackedTarget:Ru({trim:`#3b7fc4`,target:!0,visor:`cracked`}).texture,suitsCrackedBystander:Ru({trim:`#c94b40`,target:!1,visor:`cracked`}).texture}}function $(e,t,n,r,i,a=0,o=0,s=0,c={}){let l=typeof i==`number`?new B({color:i,roughness:c.roughness??.85,metalness:c.metalness??.05,emissive:c.emissive??0,emissiveIntensity:c.emissiveIntensity??0}):i,u=new L(new R(t,n,r),l);return u.position.set(a,o,s),u.castShadow=c.shadow??!0,u.receiveShadow=c.shadow??!0,e.add(u),u}function Hu(e,t,n,i=!0){let a=document.createElement(`canvas`);a.width=e,a.height=t;let s=a.getContext(`2d`);n(s,e,t);let c=new Vi(a);return i?(c.magFilter=r,c.minFilter=r,c.generateMipmaps=!1):(c.magFilter=o,c.minFilter=o,c.generateMipmaps=!1),c.colorSpace=Re,{canvas:a,ctx:s,texture:c}}var Uu=`"Noto Sans CJK SC", "PingFang SC", "Microsoft YaHei", "Noto Sans CJK", sans-serif`,Wu=`"Noto Serif CJK SC", "Songti SC", "SimSun", "Noto Serif CJK", serif`;function Gu(e,t,n,r,i,a,o,s=1){for(let c=0;c<i;c++)for(let i=0;i<r;i++){let r=1+(Q(i*73+c*191+s*997)-.5)*2*o;e.fillStyle=`rgb(${Math.max(0,Math.min(255,Math.round(a[0]*r)))},${Math.max(0,Math.round(a[1]*r))},${Math.max(0,Math.round(a[2]*r))})`,e.fillRect(t+i,n+c,1,1)}}function Ku(){return Hu(128,128,e=>{Gu(e,0,0,128,128,[88,58,36],.16,3);for(let t=0;t<8;t++){let n=t*16;e.fillStyle=`rgba(35,20,10,0.65)`,e.fillRect(0,n,128,1);for(let r=0;r<5;r++){e.fillStyle=`rgba(48,28,14,${.12+r%2*.1})`;let i=n+2+(r*3+t)%13;e.fillRect(0,i,128,1)}e.fillStyle=`rgba(140,95,55,0.25)`,e.fillRect(0,n+1,128,1)}}).texture}function qu(){return Hu(128,128,e=>{e.fillStyle=`#6f7376`,e.fillRect(0,0,128,128);for(let t=0;t<8;t++){let n=t%2==0?0:16;for(let r=-1;r<5;r++){let i=r*32+n,a=t*16,o=96+Math.floor(Q(t*31+r*7)*32);e.fillStyle=`rgb(${o-4},${o},${o+4})`,e.fillRect(i+1,a+1,30,14);for(let n=0;n<14;n++)e.fillStyle=Q(n*13+t*7+r*5)>.5?`rgba(0,0,0,0.09)`:`rgba(255,255,255,0.07)`,e.fillRect(i+2+n*7%28,a+2+n*5%12,2,1)}}}).texture}function Ju(){return Hu(128,128,e=>{Gu(e,0,0,128,128,[112,38,30],.12,9);for(let t=1;t<8;t++)e.fillStyle=`rgba(45,12,10,0.55)`,e.fillRect(t*16,0,1,128);e.fillStyle=`#b89243`;for(let t=0;t<4;t++)for(let n=0;n<4;n++)e.fillRect(14+n*30,16+t*28,5,5),e.fillStyle=`#d8b45d`,e.fillRect(15+n*30,17+t*28,2,2),e.fillStyle=`#b89243`}).texture}function Yu(){return Hu(128,128,e=>{Gu(e,0,0,128,128,[86,88,91],.11,17),e.fillStyle=`rgba(40,42,45,0.35)`;for(let t of[0,64])e.fillRect(0,t,128,1);for(let t of[0,64])e.fillRect(t,0,1,128);for(let t=0;t<7;t++){let n=(t*19+7)%120;e.fillStyle=`rgba(50,52,46,0.14)`,e.fillRect(n,0,3,40+t*13%80)}}).texture}function Xu(){return Hu(128,128,e=>{Gu(e,0,0,128,128,[62,76,74],.06,29),e.fillStyle=`rgba(25,35,34,0.35)`;for(let t=0;t<128;t+=32)e.fillRect(t,0,1,128),e.fillRect(0,t,128,1)}).texture}function Zu(){return Hu(128,128,e=>{Gu(e,0,0,128,128,[138,143,148],.07,41);let t=(t,n,r,i)=>{e.save(),e.translate(64,64),e.rotate(t*Math.PI/180),e.fillStyle=i;for(let t=-140;t<140;t+=n){let n=Math.round(r+Q(t*13)*2);e.fillRect(-140,t,280,n),e.fillStyle=`rgba(245,243,235,0.65)`,e.fillRect(-140,t+1,280,1),e.fillStyle=i}e.restore()};t(58,13,3,`#3e444c`),t(118,17,2,`#525860`),t(-15,29,1,`#2f353c`)}).texture}function Qu(){return Hu(256,256,e=>{Gu(e,0,0,256,256,[128,86,62],.22,53);for(let t=0;t<140;t++){let n=Math.floor(Q(t*17)*250),r=Math.floor(Q(t*29+3)*250);e.fillStyle=t%3==0?`rgba(70,46,36,0.35)`:t%3==1?`rgba(176,124,82,0.28)`:`rgba(92,60,45,0.25)`,e.fillRect(n,r,4+t%7,3+t%5)}for(let t=0;t<95;t++){let n=14+Math.floor(Q(t*41+9)*228),r=14+Math.floor(Q(t*61+21)*228),i=3+Math.floor(Q(t*11+5)*10);e.fillStyle=`#3b241b`,e.beginPath(),e.arc(n,r,i,0,Math.PI*2),e.fill(),e.fillStyle=`#2a1812`,e.beginPath(),e.arc(n+i*.2,r+i*.2,i*.62,0,Math.PI*2),e.fill(),e.fillStyle=`#c99768`,e.beginPath(),e.arc(n-i*.18,r-i*.22,i*.96,Math.PI*1.05,Math.PI*1.85),e.arc(n-i*.15,r-i*.15,i*.76,Math.PI*1.85,Math.PI*1.05,!0),e.fill(),e.fillStyle=`#9b6847`,e.beginPath(),e.arc(n+i*.1,r+i*.12,i*.35,0,Math.PI*2),e.fill()}}).texture}function $u(){return Hu(128,320,e=>{Gu(e,0,0,128,320,[219,207,177],.04,61),e.strokeStyle=`#3a3228`,e.lineWidth=4,e.strokeRect(8,8,112,304),e.fillStyle=`#23201d`,e.font=`bold 56px ${Wu}`,e.textAlign=`center`,e.textBaseline=`middle`,[`天`,`外`,`飞`,`石`].forEach((t,n)=>e.fillText(t,64,52+n*62)),e.fillStyle=`#a82e24`,e.fillRect(48,272,32,30),e.fillStyle=`#e8dcc4`,e.fillRect(53,277,8,8),e.fillRect(67,277,8,8),e.fillRect(53,290,8,7),e.fillRect(67,290,8,7)},!1).texture}function ed(){return Hu(192,256,e=>{e.fillStyle=`#122a47`,e.fillRect(0,0,192,256),e.fillStyle=`#1d4d78`;for(let t=0;t<12;t++)e.save(),e.translate(96,120),e.rotate(t*Math.PI/6),e.fillRect(-6,-110,12,90),e.restore();e.fillStyle=`#2c7fc4`,e.beginPath(),e.arc(96,300,160,0,Math.PI*2),e.fill(),e.fillStyle=`#53b2e8`,e.fillRect(0,170,192,4),e.fillStyle=`#e8edf2`,e.fillRect(92,24,6,158),e.fillStyle=`#d8e0e8`,e.fillRect(58,62,74,14),e.fillStyle=`#e8edf2`,e.fillRect(72,54,46,30),e.fillStyle=`#f2b84b`,e.fillRect(84,60,22,18),e.fillStyle=`#f5efe0`,e.font=`bold 26px ${Uu}`,e.textAlign=`center`,e.fillText(`太空电梯`,96,32),e.font=`bold 18px ${Uu}`,e.fillStyle=`#ffd36b`,e.fillText(`走向星海 · 增援未来`,96,226)},!1).texture}function td(e,t={}){let n=t.w??256,r=t.h??128,i=t.fontPx??26;return Hu(n,r,a=>{a.fillStyle=t.bg??`#e6e1d3`,a.fillRect(0,0,n,r),t.border!==`none`&&(a.strokeStyle=t.border??`#3b3f44`,a.lineWidth=5,a.strokeRect(4,4,n-8,r-8)),a.fillStyle=t.fg??`#202428`,a.font=`bold ${i}px ${Uu}`,a.textAlign=`center`,a.textBaseline=`middle`;let o=(r-24)/e.length;e.forEach((e,t)=>a.fillText(e,n/2,16+o*(t+.5)))},!1).texture}function nd(e=`#ffffff`,t=`rgba(255,160,60,0)`){return Hu(64,64,t=>{t.clearRect(0,0,64,64);for(let n=0;n<64;n+=2)for(let r=0;r<64;r+=2){let i=(r+1-32)/32,a=(n+1-32)/32,o=Math.sqrt(i*i+a*a);o>=1||(t.globalAlpha=(1-o)**2.6,t.fillStyle=e,t.fillRect(r,n,2,2))}t.globalAlpha=1}).texture}function rd(){return Hu(128,128,e=>{e.clearRect(0,0,128,128);for(let t=0;t<128;t+=2)for(let n=0;n<128;n+=2){let r=(n+1-64)/64,i=(t+1-64)/64,a=Math.sqrt(r*r+i*i);if(a>=1)continue;let o=Math.exp(-(((a-.72)/.022)**2)),s=Math.exp(-Math.abs(a-.72)*9)*.42,c=(Math.max(0,1-Math.min(Math.abs(r),Math.abs(i))*55)+Math.max(0,1-Math.abs(Math.abs(r)-Math.abs(i))*55)*.6)*Math.exp(-Math.max(0,a-.72)*9)*(a>.7?.45:0),l=Math.min(1,o+s+c);l<.03||(e.globalAlpha=l,e.fillStyle=o>.6?`#fff4d2`:`#ffcf7c`,e.fillRect(n,t,2,2))}e.globalAlpha=1}).texture}function id(){let e=Hu(512,256,()=>{},!1),t=-999,n=n=>{let r=Math.floor(n*2);if(r===t)return;t=r;let{ctx:i,canvas:a}=e;i.fillStyle=`#0b1d2b`,i.fillRect(0,0,a.width,a.height),i.strokeStyle=`rgba(80,180,220,0.14)`,i.lineWidth=1;for(let e=0;e<a.width;e+=32)i.beginPath(),i.moveTo(e,0),i.lineTo(e,a.height),i.stroke();for(let e=0;e<a.height;e+=32)i.beginPath(),i.moveTo(0,e),i.lineTo(a.width,e),i.stroke();i.fillStyle=`#7fd8f5`,i.font=`bold 22px ${Uu}`,i.textAlign=`left`,i.fillText(`太空防御规划 · 战略态势通报`,20,32),i.fillStyle=`#ff5b52`,i.fillRect(20,44,472,3),i.fillStyle=`#d5eef8`,i.font=`18px ${Uu}`,i.fillText(`太空电梯：已建成投入运行`,22,78),i.fillText(`可控核聚变：技术突破`,22,106),i.fillStyle=`#f4c96b`,i.fillText(`船坞建设：仅完成框架`,22,134),i.fillText(`预计技术准备周期：100 年`,22,162),i.fillStyle=`#ff8b80`,i.fillText(`资源消耗预警：生活水平或倒退百年`,22,198),i.strokeStyle=`#59c6e8`,i.lineWidth=3,i.strokeRect(340,70,130,118);for(let e=0;e<5;e++)i.fillStyle=e<1?`#59c6e8`:`rgba(89,198,232,0.25)`,i.fillRect(348,164-e*22,114,14);i.fillStyle=`#7fd8f5`,i.font=`bold 15px ${Uu}`,i.fillText(`第一阶段完成度`,346,210),i.fillStyle=`#ff5b52`,i.fillRect(22,222,472,24),i.fillStyle=`#ffffff`,i.font=`bold 16px ${Uu}`,i.fillText(`绝密 · 太空军政工干部增援未来计划 · 第一批特遣队`,30,240),e.texture.needsUpdate=!0};return n(10),{texture:e.texture,draw:n}}function ad(){let e=Hu(256,192,()=>{},!1),t=-999,n=n=>{let r=Math.floor(n*4);if(r===t)return;t=r;let{ctx:i,canvas:a}=e;i.fillStyle=`#07140e`,i.fillRect(0,0,a.width,a.height),i.fillStyle=`#39f28a`,i.font=`bold 16px monospace`,i.textAlign=`left`,i.fillText(`CNC-2010  航天精密车削`,10,24),i.strokeStyle=`#2ab865`,i.strokeRect(6,32,244,120);let o=n>140.6&&n<145.1||n>146.4&&n<149.6||n>150.2&&n<157.5,s=0;n>=140.6&&(s=Math.min(36,Math.floor((n-138.6)/19*36))),i.font=`15px monospace`,i.fillText(`主轴转速  ${o?`1200`:n>138.6?`400`:`0`} RPM`,16,56),i.fillText(`刀具规格  石材专用 PCD`,16,80),i.fillText(`加工直径  Ø 7.62 mm`,16,104),i.fillText(`已成圆柱  ${String(s).padStart(2,`0`)} / 36`,16,128),i.fillStyle=`#f5c94c`,i.fillText(o?`状态：车削加工中...`:n>158?`状态：停机 · 刀具已卸`:`状态：待机`,16,146),i.fillStyle=`#2ab865`,i.fillRect(10,162,Math.min(236,s/36*236),10),e.texture.needsUpdate=!0};return n(138),{texture:e.texture,draw:n}}var od=class{mesh;max;count=0;dummy=new Nn;color=new Qn;constructor(e,t,n={}){this.max=t;let r=n.additive??!1,i=new I({color:16777215,transparent:!0,opacity:n.opacity??(r?1:.85),depthWrite:!1,blending:r?2:1});this.mesh=new Ti(new R(1,1,1),i,t),this.mesh.instanceMatrix.setUsage(We),this.mesh.frustumCulled=!1;for(let e=0;e<t;e++)this.dummy.position.set(0,-99999,0),this.dummy.scale.setScalar(1e-4),this.dummy.updateMatrix(),this.mesh.setMatrixAt(e,this.dummy.matrix),this.mesh.setColorAt(e,this.color.setRGB(0,0,0));this.mesh.count=0,e.add(this.mesh)}begin(){this.count=0}add(e,t,n,r,i,a,o,s=0){if(this.count>=this.max||r<=5e-5)return;let c=this.count++;this.dummy.position.set(e,t,n),this.dummy.rotation.set(0,s,0),this.dummy.scale.setScalar(r),this.dummy.updateMatrix(),this.mesh.setMatrixAt(c,this.dummy.matrix),this.mesh.setColorAt(c,this.color.setRGB(i,a,o))}end(){this.mesh.count=this.count,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}};function sd(e){let t=e%4;return t===0?{pal:[3093047,4080202,5791336,2500652],metal:.45}:t===1?{pal:[5193008,6704443,4010023,8019012],metal:.08}:t===2?{pal:[4080198,5133145,6449263,9146516],metal:.2}:{pal:[5916474,7231302,4671306,9273970],metal:.12}}function cd(e,t,n,r){let i=new z,a=new B({color:3941657,roughness:.72}),o=new B({color:13625074,transparent:!0,opacity:.11,roughness:.08,metalness:.2,depthWrite:!1}),s=new B({color:14083822,transparent:!0,opacity:.2,roughness:.12,depthWrite:!1});$(i,e,.09,n,a,0,.045,0),$(i,e,.11,n,a,0,t-.055,0),$(i,e-.08,t-.2,.03,new B({color:2956822,roughness:.85}),0,t/2,-n/2+.03);for(let r of[-1,1])$(i,.07,t-.2,.07,a,r*(e/2-.035),t/2,n/2-.035),$(i,.07,t-.2,.07,a,r*(e/2-.035),t/2,-n/2+.035),$(i,.03,t-.2,n-.08,o,r*(e/2-.03),t/2,0);let c=[.48,1.02,1.55],l=new B({color:2102800,roughness:.8});c.forEach((t,a)=>{$(i,e-.12,.025,n-.1,s,0,t,0);let o=4+(a+r)%3;for(let s=0;s<o;s++){let c=r*31+a*7+s*3,u=((s+.5)/o-.5)*(e-.32),d=(Q(c)-.5)*(n-.3);$(i,.2,.05,.2,l,u,t+.038,d);let{pal:f,metal:p}=sd(c),m=Mu(3,c,.017+c%3*.004,f,p);m.position.set(u,t+.1,d),m.rotation.set(Q(c+1)*3,Q(c+2)*6,Q(c+3)*3),i.add(m)}}),$(i,e-.24,.02,.06,new I({color:16766362}),0,t-.13,n/2-.12);let u=new ya(16760948,2.6,3.4,1.7);u.position.set(0,t-.24,.1),i.add(u);let d=new z;d.position.set(e/2-.04,0,n/2);let f=$(d,e-.14,t-.24,.015,o,-(e-.14)/2,t/2,0);return f.castShadow=!1,$(d,e-.12,.04,.03,a,-(e-.12)/2,t-.13,0),$(d,e-.12,.04,.03,a,-(e-.12)/2,.13,0),$(d,.03,t-.24,.03,a,-.02,t/2,0),i.add(d),{group:i,doorPivot:d,light:u}}function ld(t){let n=new z;n.name=`hutongExt`,t.add(n);let r=qu();r.wrapS=r.wrapT=e,r.repeat.set(10,3);let i=new B({map:r,roughness:.92}),a=Yu();a.wrapS=a.wrapT=e,a.repeat.set(4,18),$(n,8,.1,36,new B({map:a,roughness:.95}),0,-.05,-4),$(n,.45,3.8,34,i,-3.2,1.9,-4),$(n,.45,3.8,34,i,3.2,1.9,-4);for(let e of[-1,1])for(let t=0;t<3;t++)$(n,.85-t*.18,.12,34.2,3685701,e*(3-t*.18),3.85+t*.12,-4,{roughness:.7});for(let e=0;e<7;e++){let t=-18+e*4.4;$(n,3.5,1.4+e%2*.4,3.8,3093305,-5.2,3.6,t),$(n,3.5,1.3+(e+1)%2*.4,3.8,3356736,5.2,3.5,t)}$(n,7,3.8,.5,i,0,1.9,-21);let o=new z;o.position.set(2.95,0,-2.5),o.rotation.y=-Math.PI/2,n.add(o);let s=new B({map:qu(),roughness:.92});$(o,.42,3.2,.5,s,-1.45,1.6,0),$(o,.42,3.2,.5,s,1.45,1.6,0),$(o,3.32,.45,.55,s,0,3.05,0);for(let e=0;e<4;e++)$(o,3.7-e*.35,.12,1-e*.16,3488322,0,3.35+e*.12,.05+e*.05);$(o,2.9,.12,.65,new B({color:8027520,roughness:.9}),0,.06,.12),$(o,2.5,3,.2,new I({color:8012318}),0,1.5,-.42);let c=new B({map:Ju(),roughness:.72}),l=new z;l.position.set(-1.2,.12,-.1),$(l,1.18,2.7,.09,c,.59,1.35,0);let u=new B({color:13081925,roughness:.35,metalness:.75});$(l,.12,.12,.06,u,.95,1.45,.07),o.add(l);let d=new z;d.position.set(1.2,.12,-.1),$(d,1.18,2.7,.09,c,-.59,1.35,0),$(d,.12,.12,.06,u,-.95,1.45,.07),o.add(d);for(let e of[-1.85,1.85]){let t=new z;t.position.set(e,2.55,.35),$(t,.03,.35,.03,2826523,0,.3,0),$(t,.32,.08,.32,13212476,0,.12,0),$(t,.46,.42,.46,new B({color:14169128,emissive:11739672,emissiveIntensity:.85,roughness:.6}),0,-.12,0),$(t,.36,.08,.36,13212476,0,-.36,0),$(t,.05,.24,.05,13186600,0,-.5,0),o.add(t)}let f=new z;f.position.set(-2.75,.05,-5.5),f.rotation.z=.14;let p=new B({color:2372397,roughness:.5,metalness:.4});new gr;for(let e of[-.62,.62])for(let t=0;t<12;t++){let n=t/12*Math.PI*2,r=$(f,.05,.12,.14,1908772,0,.38+Math.sin(n)*.36,e+Math.cos(n)*.36);r.rotation.x=-n}$(f,.05,.05,1.2,p,0,.42,0),$(f,.05,.5,.05,p,0,.65,.52).rotation.x=.25,$(f,.05,.52,.05,p,0,.68,-.5).rotation.x=-.2,$(f,.32,.06,.08,1908772,0,.95,.56),$(f,.18,.06,.26,3812130,0,.98,-.38),n.add(f);for(let e of[-6,-11])$(n,6.8,.018,.018,1711136,0,4.15,e).rotation.z=.04;let m=new ca(8232136,4011309,1);n.add(m);let h=new Sa(11453928,1.4);h.position.set(-8,12,8),h.castShadow=!0,h.shadow.mapSize.set(1024,1024),h.shadow.camera.left=-8,h.shadow.camera.right=8,h.shadow.camera.top=8,h.shadow.camera.bottom=-8,n.add(h);let g=new ya(16751941,.5,7,1.6);g.position.set(2.4,1.6,-2.5),n.add(g);let _=new z;_.name=`houseInt`,t.add(_);let v=Ku();v.wrapS=v.wrapT=e,v.repeat.set(6,6),$(_,10.4,.12,9.4,new B({map:v,roughness:.8}),0,-.06,0);let y=new B({color:4933184,roughness:.95});$(_,10.4,4.3,.25,y,0,2.15,-4.6),$(_,10.4,4.3,.25,y,0,2.15,4.6),$(_,.25,4.3,9.2,y,-5.1,2.15,0),$(_,.25,4.3,9.2,y,5.1,2.15,0),$(_,10.4,.16,9.4,2827810,0,4.32,0),$(_,10.2,.16,.06,3088407,0,.08,-4.45),$(_,1.5,2.5,.04,new I({color:3753556}),0,1.25,4.46),$(_,1.75,.12,.12,3875608,0,2.55,4.42);for(let e of[-4.35,4.35])for(let t of[-3.9,3.9])$(_,.34,4.3,.34,4858907,e,2.15,t);for(let e of[-4.2,0,4.2])$(_,10.2,.3,.32,3809559,0,4.05,e);$(_,.3,.28,9.2,3809559,-4.35,3.85,0),$(_,.3,.28,9.2,3809559,4.35,3.85,0);let b=new I({color:10269900});for(let e of[-1,1])for(let t of[-.4,2.2]){let n=new z;n.position.set(e*4.96,2.35,t),n.rotation.y=e>0?-Math.PI/2:Math.PI/2,$(n,1.9,1.5,.05,b,0,0,0),$(n,2.04,.08,.1,4007449,0,.77,.02),$(n,2.04,.08,.1,4007449,0,-.77,.02),$(n,.08,1.6,.1,4007449,-1,0,.02),$(n,.08,1.6,.1,4007449,1,0,.02);for(let e=-.8;e<=.81;e+=.2)$(n,.03,1.5,.07,4007449,e,0,.03);for(let e=-.6;e<=.61;e+=.3)$(n,1.9,.03,.07,4007449,0,e,.03);_.add(n)}let x=ud();for(let e of[-.4,2.2]){let t=new I({map:x,transparent:!0,opacity:.16,blending:2,depthWrite:!1,side:2}),n=new L(new Wi(4.8,2.2),t);n.position.set(-2.8,1.55,e+.2),n.rotation.z=-.48,n.rotation.y=.25,_.add(n)}let S=[{x:-3.45,z:-4.15,ry:0,seed:2},{x:2.95,z:-4.15,ry:0,seed:5},{x:-4.62,z:-2.25,ry:Math.PI/2,seed:8},{x:-4.62,z:3.65,ry:Math.PI/2,seed:11},{x:4.62,z:-2.1,ry:-Math.PI/2,seed:14},{x:4.62,z:2.4,ry:-Math.PI/2,seed:17}],C=new z;S.forEach((e,t)=>{let n=cd(2.1,2.15,.64,e.seed);n.group.position.set(e.x,0,e.z),n.group.rotation.y=e.ry,_.add(n.group),t===1&&(C=n.doorPivot)});let w=$(_,.62,1.55,.02,new B({map:$u(),roughness:.9}),-.2,2.45,-4.44);w.castShadow=!1,$(_,.7,.04,.04,2824978,-.2,3.25,-4.43),$(_,.7,.04,.04,2824978,-.2,1.66,-4.43);let T=new z;T.position.set(4.95,2.55,.4),T.rotation.y=-Math.PI/2,$(T,.42,.85,.16,4007448,0,0,0),$(T,.34,.34,.02,new I({color:14997951}),0,.2,.09),$(T,.02,.12,.02,1775380,0,.23,.105),$(T,.09,.02,.02,1775380,.03,.2,.105);let E=new z;E.position.set(0,0,.09),$(E,.02,.38,.02,12161603,0,-.2,0),$(E,.09,.09,.03,13149262,0,-.4,0),T.add(E),_.add(T),$(_,3.8,.018,2.8,5843235,.2,.01,-.9,{shadow:!1}),$(_,3.5,.02,2.5,7156523,.2,.012,-.9,{shadow:!1});let D=.8,ee=new P(.2,D,-1.35);$(_,2.5,.08,1.1,new B({map:Ku(),color:11570544,roughness:.62}),.2,.76,-1.35);for(let e of[-.95,1.35])for(let t of[-1.82,-.88])$(_,.1,.7200000000000001,.1,3350550,e,.7200000000000001/2,t);$(_,2.3,.12,.05,3350550,.2,.66,-1.82);let O=Cu();O.scale.setScalar(.05625),O.position.set(.55,.8520000000000001,-.98),_.add(O);let te=Cu();te.scale.setScalar(.05625),te.position.set(-.15,.8520000000000001,-1.75),_.add(te);let k=wu();k.scale.setScalar(.05625),k.position.set(.2,.8620000000000001,-1.5),_.add(k);let ne=sd(1),A=Mu(4,19,.014,ne.pal,ne.metal);_.add(A);let re=Mu(4,27,.015,sd(0).pal,.5);_.add(re);let ie=Mu(4,41,.012,sd(0).pal,.5);ie.position.set(.25,.8450000000000001,-1.18),_.add(ie);let ae=Mu(5,42,.014,sd(0).pal,.5);ae.position.set(.22,.8700000000000001,-1.2),_.add(ae);let oe=new z;for(let e=0;e<3;e++){let t=Mu(5,50+e,.0135,sd(0).pal,.5);t.position.set((e-1)*.17,.06,0),t.rotation.set(.2*e,e*1.3,0),oe.add(t)}oe.position.set(.2,D,-1.2),_.add(oe);let se=Zu(),ce=new B({color:3093048,roughness:.6,metalness:.35}),le=new B({map:se,roughness:.3,metalness:.55}),ue=new L(new R(.17,.034,.14),[ce,ce,le,ce,ce,ce]);ue.position.set(.2,.8170000000000001,-1.04),ue.rotation.y=.22,ue.castShadow=!0,_.add(ue);let de=new z;de.position.set(-1.85,1.35,-4.4),_.add(de);let fe=new B({color:3817544,roughness:.45,metalness:.6});$(de,.84,.84,.5,fe,0,0,-.05),$(de,.72,.72,.02,new B({color:4986402,roughness:.9}),0,0,.18),$(de,.68,.03,.42,new B({color:4002075,roughness:.9}),0,-.24,-.02),$(de,.18,.04,.18,6167850,0,-.21,.05);let pe=Mu(3,99,.011,[8668722,10246719,6238756],.1);pe.position.set(0,-.17,.05),de.add(pe);let me=new z;me.position.set(-.41,0,.22),$(me,.82,.82,.09,fe,.41,0,.04),$(me,.12,.12,.03,2040874,.62,.14,.1),$(me,.24,.05,.05,11910856,.42,0,.11),$(me,.05,.24,.05,11910856,.42,0,.11),de.add(me);let he=new ya(16767136,0,1.6,1.8);he.position.set(0,.28,.12),de.add(he);let ge=new z;ge.position.set(-.72,D,-1.52),ge.rotation.y=.35;let _e=new z;ge.add(_e);let ve=new B({color:1909288,roughness:.35,metalness:.6});$(_e,.24,.035,.3,ve,0,.018,0),$(_e,.05,.26,.06,ve,0,.15,-.11),$(_e,.2,.02,.2,new B({color:3949646,roughness:.4,metalness:.5}),0,.15,0);let ye=$(_e,.06,.28,.06,ve,0,.31,-.04);ye.rotation.x=-.32,$(_e,.035,.07,.035,7240326,0,.44,-.005),$(_e,.05,.06,.05,9279652,0,.2,.03);let j=new L(new R(.12,.012,.12),new B({map:Qu(),roughness:.85}));j.position.set(0,.166,0),ge.add(j),_.add(ge),ge.updateMatrixWorld(!0);let be=new P;j.getWorldPosition(be);let xe=new z;xe.position.set(.88,D,-1.84),$(xe,.2,.03,.2,2967352,0,.015,0),$(xe,.025,.26,.025,11570246,.03,.14,0).rotation.z=-.2,$(xe,.2,.08,.17,3365701,.08,.28,.04).rotation.z=-.35,$(xe,.13,.02,.11,new I({color:16769712}),.09,.245,.04),_.add(xe);let Se=Tu(),M=new ca(7307412,2760728,.52);_.add(M);let Ce=new Sa(10337248,1.1);Ce.position.set(-7,5.5,-.5),Ce.target.position.set(1.5,.5,-1.5),Ce.castShadow=!0,Ce.shadow.mapSize.set(1024,1024),Ce.shadow.camera.left=-6,Ce.shadow.camera.right=6,Ce.shadow.camera.top=6,Ce.shadow.camera.bottom=-6,Ce.shadow.camera.near=.5,Ce.shadow.camera.far=20,Ce.shadow.bias=-5e-4,_.add(Ce,Ce.target);let N=new ma(16763517,16,8,.68,.65,1.6);N.position.set(.85,1.1,-1.74),N.target.position.set(.22,D,-1.25),N.castShadow=!0,N.shadow.mapSize.set(1024,1024),N.shadow.bias=-4e-4,_.add(N,N.target);let we=new ya(16764826,4.2,12,1.7);we.position.set(.8,3.1,.8),_.add(we);let Te=new ya(16769732,5.2,9,1.6);Te.position.set(1.4,2.25,1.25),_.add(Te);let Ee=new ya(9349320,1.6,8,1.6);Ee.position.set(0,2.2,3.8),_.add(Ee);let De=$(_,.36,.12,.01,new B({map:td([`陨石收藏`],{fontPx:30,w:256,h:80}),roughness:.7}),.2,.8600000000000001,-1.9);De.rotation.x=-.35;let Oe=new od(_,120,{additive:!1,opacity:.32}),ke=new od(_,140,{additive:!0,opacity:1});return{extRoot:n,intRoot:_,leftDoorPivot:l,rightDoorPivot:d,doorWarmLight:g,safeDoorPivot:me,safeLight:he,safeStone:pe,cabDoorPivot:C,cupA:O,cupB:te,magnifier:Se,walnut:ie,apple:ae,threeStones:oe,handStone:A,handStone2:re,widenSlice:ue,steam:Oe,dust:ke,pendulum:E,tableTopY:D,workbenchCenter:ee,scopeCamTarget:be,microBody:_e}}function ud(){let e=document.createElement(`canvas`);e.width=64,e.height=64;let t=e.getContext(`2d`);for(let e=0;e<64;e++){let n=Math.sin(Math.PI*e/64)**1.6;for(let r=0;r<64;r+=4)t.fillStyle=`rgba(170,205,245,${(n*.5).toFixed(3)})`,t.fillRect(e,r,1,4)}let n=new Vi(e);return n.colorSpace=Re,n}function dd(e){let t=new z;t.name=`office`,e.add(t);let n=new B({color:1846074,roughness:.75,metalness:.2}),r=new B({color:2439243,roughness:.6,metalness:.3});$(t,9.6,.14,9.6,1713200,0,-.07,0);for(let e=-4;e<=4;e+=2)$(t,.015,.004,9.2,2767437,e,.003,0),$(t,9.2,.004,.015,2767437,0,.003,e);$(t,9.6,3.8,.2,n,0,1.9,-4.7),$(t,9.6,3.8,.2,n,0,1.9,4.7),$(t,.2,3.8,9.4,r,-4.7,1.9,0),$(t,.2,3.8,9.4,r,4.7,1.9,0),$(t,9.6,.16,9.6,1384492,0,3.8,0);for(let e of[-3.4,-1.7,1.7,3.4])$(t,.04,3.4,.05,3822958,e,1.7,-4.58);$(t,9.2,.05,.06,new I({color:4961768}),0,3.42,-4.57);let i=id(),a=new L(new R(3.7,1.85,.06),new I({map:i.texture}));a.position.set(0,2.15,-4.56),t.add(a),$(t,3.88,2.02,.05,923682,0,2.15,-4.59);let o=new z;o.position.set(0,3.42,-4.5),$(o,.16,.16,.05,14266712,0,0,0),$(o,.36,.06,.04,14266712,0,0,0),$(o,.06,.36,.04,14266712,0,0,0),t.add(o);let s=$(t,.96,1.28,.02,new B({map:ed(),roughness:.85}),4.58,2,-.8);s.rotation.y=-Math.PI/2,$(t,3.9,.08,1.7,new B({color:2502974,roughness:.35,metalness:.4}),0,.74,0),$(t,3.4,.68,1.2,1910578,0,.34,0),$(t,1.5,.02,.9,new I({color:1858426}),0,.785,0),$(t,.32,.012,.44,14213352,-1.1,.786,-.4),$(t,.32,.012,.44,14213352,1.05,.786,.42).rotation.y=.15,$(t,.42,.02,.28,1120546,1.35,.79,-.3),$(t,.42,.09,.03,new B({map:td([`增援未来计划`],{fontPx:22,w:256,h:56}),roughness:.5}),0,.8300000000000001,.82);for(let e of[-1.3,0,1.3])for(let n of[-1,1]){let r=new z;r.position.set(e,0,n*1.3),r.rotation.y=n>0?Math.PI:0,$(r,.52,.06,.5,1779251,0,.46,0),$(r,.5,.56,.06,1779251,0,.76,-.23),$(r,.08,.44,.08,5595760,0,.22,0),$(r,.46,.04,.46,5595760,0,.02,0),t.add(r)}let c=new z;c.position.set(-.52,.8400000000000001,-.12),t.add(c);let l=new I({color:5560575,transparent:!0,opacity:.62,blending:2,depthWrite:!1}),u=new I({color:12448767,transparent:!0,opacity:.85,blending:2,depthWrite:!1}),d=new L(nu({size:[26,3,26],at(e,t,n){let r=Math.hypot(e-12.5,n-12.5);return r<=12.5?r>11.4?10416383:4114687:null}},{voxel:.016}),l);c.add(d),$(c,.014,1.05,.014,u,0,.55,0);let f=new L(nu({size:[40,3,40],at(e,t,n){let r=Math.hypot(e-19.5,n-19.5);return r<18.5&&r>15.8?8382207:null}},{voxel:.012}),u);f.position.y=.92,c.add(f),$(c,.14,.08,.14,u,0,.92,0);let p=new z;p.position.set(-.42,.36,.16),c.add(p);let m=new I({color:6808319,transparent:!0,opacity:.55,blending:2,depthWrite:!1});$(p,.55,.01,.01,m,0,0,0);for(let e=0;e<7;e++){let t=-.24+e*.08;for(let e=0;e<=8;e++){let n=e/8*Math.PI;$(p,.014,.014,.014,m,t,Math.sin(n)*.1,Math.cos(n)*.08)}}let h=new L(new R(1.3,.004,1.3),new I({color:8317183,transparent:!0,opacity:.12,blending:2,depthWrite:!1}));h.position.set(0,.98,0),t.add(h),t.add(new ca(7312312,1713200,.85));let g=new Sa(14477557,1.05);g.position.set(3.5,6,4.5),g.target.position.set(0,1,0),g.castShadow=!0,g.shadow.mapSize.set(1024,1024),g.shadow.camera.left=-5,g.shadow.camera.right=5,g.shadow.camera.top=5,g.shadow.camera.bottom=-5,t.add(g,g.target);let _=new ya(4770047,5,6,1.6);_.position.set(0,1.6800000000000002,0),t.add(_);let v=new ya(14216447,5.5,12,1.6);v.position.set(-2.5,3.4,.5);let y=new ya(14216447,5.5,12,1.6);y.position.set(2.5,3.4,.5),t.add(v,y);for(let e of[-2.5,2.5])$(t,1.4,.04,.5,new I({color:15004927}),e,3.68,.5);return{root:t,holoGroup:c,holoShipyard:p,holoScanRing:h,holoLight:_,drawScreen:i.draw,tableTopY:.78}}function fd(t){let n=new z;n.name=`workshop`,t.add(n);let r=Xu();r.wrapS=r.wrapT=e,r.repeat.set(8,7),$(n,18.4,.12,16.4,new B({map:r,roughness:.5,metalness:.1}),0,-.06,0);let i=new I({color:13937202});for(let[e,t,r,a]of[[0,1.6,7.2,.08],[0,-4.4,7.2,.08],[-3.6,-1.4,.08,6],[3.6,-1.4,.08,6]]){let o=new L(new R(r,.005,a),i);o.position.set(e,.004,t),n.add(o)}let a=new B({color:4608606,roughness:.85});$(n,18.4,6.4,.3,a,0,3.2,-8.1),$(n,18.4,6.4,.3,a,0,3.2,8.1),$(n,.3,6.4,16.4,a,-9.1,3.2,0),$(n,.3,6.4,16.4,a,9.1,3.2,0),$(n,18.4,.2,16.4,2239027,0,6.4,0);let o=new I({color:660514});for(let e=0;e<5;e++){let t=-6.4+e*3.2;$(n,2.4,2.6,.04,o,t,3.9,-7.93),$(n,2.48,.07,.08,2502714,t,5.2,-7.9),$(n,2.48,.07,.08,2502714,t,2.6,-7.9),$(n,.07,2.65,.08,2502714,t,3.9,-7.9),$(n,.07,2.65,.08,2502714,t-1.2,3.9,-7.9),$(n,.07,2.65,.08,2502714,t+1.2,3.9,-7.9);for(let r=0;r<5;r++)Q(e*17+r*7)>.45&&$(n,.16,.12,.02,new I({color:14272655}),t-.8+r*.4,3.3+(r*3+e)%4*.35,-7.9)}$(n,18,2.6,.02,new I({color:858150}),0,1.3,-7.91);for(let e=-6;e<=6;e+=4){$(n,18,.24,.18,2897730,0,6,e);for(let t of[-5,0,5])$(n,1.5,.05,.24,new I({color:14217727}),t,5.75,e),$(n,1.56,.04,.3,5924981,t,5.8,e)}for(let e=0;e<3;e++){let t=-6.8+e*6.6;$(n,2.4,1.2,1.2,3491154,t,.6,5.8),$(n,1.1,.8,.9,4282216,t-.4,1.6,5.8),$(n,.6,.5,.06,new I({color:2247747}),t+.7,1.6,5.2)}$(n,2.6,.08,1.2,5924466,2.5,.88,2.55,{metalness:.5,roughness:.4});for(let e of[1.35,3.65])for(let t of[2.05,3.05])$(n,.08,.86,.08,3950418,e,.43,t);$(n,.98,.03,.56,new B({color:3028543,roughness:.45,metalness:.65}),2.15,.935,2.5);let s=[],c=ku(2,24,.0016,[11582148,13687008,9082014]);for(let e=0;e<36;e++){let t=e%12,r=Math.floor(e/12),i=new L(c,new B({vertexColors:!0,roughness:.35,metalness:.75}));i.rotation.z=Math.PI/2,i.position.set(1.76+t*.07,.968,2.34+r*.15),i.castShadow=!0,n.add(i),s.push(i)}$(n,.5,.03,.36,new B({color:9279910,roughness:.35,metalness:.7}),3.25,.935,2.5);let l=[];for(let e=0;e<3;e++){let t=Mu(4,70+e,.018,[2961462,3948616,5528164],.45);t.position.set(3.12+(e-1)*.13,.98,2.5+e%2*.05),n.add(t),l.push(t)}$(n,2.4,.5,.03,new B({map:td([`太空军研究所 · 模型制作车间`],{fontPx:26,w:512,h:100,bg:`#d8e2ea`,fg:`#18242e`}),roughness:.6}),0,4.7,-7.9);let u=new P(0,0,-1.2),d=new z;d.position.copy(u),n.add(d);let f=new B({color:3823214,roughness:.45,metalness:.45}),p=new B({color:2568508,roughness:.5,metalness:.5}),m=new B({color:10201269,roughness:.28,metalness:.85}),h=new B({color:14199604,roughness:.6});$(d,4.8,.9,1.75,f,0,.45,0),$(d,4.9,.08,1.85,p,0,.94,0),$(d,4.7,.06,.04,h,0,.83,.89),$(d,4.7,.06,1.5,new B({color:3753039,roughness:.4,metalness:.6}),0,.98,0),$(d,4.5,.12,.22,m,0,1.06,.36),$(d,4.5,.12,.22,m,0,1.06,-.36),$(d,1.05,1.25,1.25,f,-1.75,1.56,0),$(d,1.08,.08,1.28,p,-1.75,2.22,0),$(d,4.8,1.35,.05,f,0,1.7,-.85),$(d,4.8,.06,.06,p,0,2.38,.85),$(d,.08,1.35,.08,p,-2.4,1.7,.85),$(d,.08,1.35,.08,p,2.4,1.7,.85);let g=new L(new R(4.65,1.25,.015),new B({color:12575477,transparent:!0,opacity:.08,roughness:.1,depthWrite:!1}));g.position.set(0,1.68,.85),d.add(g);let _=new z;_.position.set(-1.05,1.48,0),d.add(_);let v=new L(nu({size:[4,14,14],at(e,t,n){let r=Math.hypot(t-6.5,n-6.5);return r<=6.8?r>5.8?8359065:10793148:null}},{voxel:.024}),new B({vertexColors:!0,roughness:.3,metalness:.8}));v.position.x=-.048,_.add(v);for(let e=0;e<3;e++){let t=e/3*Math.PI*2,n=$(_,.08,.06,.09,p,.05,Math.cos(t)*.075,Math.sin(t)*.075);n.rotation.x=-t}let y=new L(ku(2,110,.0026,[3488065,4672598,5988973]),new B({vertexColors:!0,roughness:.38,metalness:.7}));y.rotation.z=-Math.PI/2,y.position.set(.145,0,0),_.add(y);let b=new z;b.position.set(1.35,1.48,0),$(b,.62,.52,.7,f,0,-.12,0),$(b,.75,.14,.16,m,-.42,0,0),d.add(b);let x=new z;x.position.set(-.3,1.1,.36),d.add(x),$(x,.56,.12,.78,p,0,0,0);let S=new z;S.position.set(0,.12,0),x.add(S),$(S,.44,.1,.56,m,0,.05,0),$(S,.22,.2,.22,p,0,.2,0),$(S,.08,.07,.34,p,0,.26,-.2);let C=new B({color:14201946,roughness:.3,metalness:.8}),w=new L(new R(.045,.04,.06),C);w.position.set(0,.26,-.36),S.add(w);let T=new z;$(T,.08,.08,.36,2896701,0,0,-.14,{metalness:.5,roughness:.4}),$(T,.06,.05,.07,new B({color:13938522,roughness:.25,metalness:.85}),0,0,.05);let E=new z;E.position.set(2.95,0,-.7),E.rotation.y=-.35,$(E,.85,1.5,.55,f,0,.75,0),$(E,.9,.55,.62,f,0,1.55,0);let D=ad(),ee=new L(new R(.52,.39,.03),new I({map:D.texture}));ee.position.set(-.08,1.62,.32),E.add(ee),$(E,.08,.04,.08,new I({color:3658856}),.2,1.45,.32),$(E,.08,.04,.08,new I({color:14892339}),.3,1.45,.32),n.add(E),n.add(new ca(9352404,2568248,.85));let O=new Sa(14019839,1.6);O.position.set(2.5,9,5),O.target.position.set(0,1.2,-1),O.castShadow=!0,O.shadow.mapSize.set(2048,2048),O.shadow.camera.left=-6,O.shadow.camera.right=6,O.shadow.camera.top=6,O.shadow.camera.bottom=-6,O.shadow.camera.far=25,n.add(O,O.target);let te=new ya(13625599,22,16,1.6);te.position.set(-3.5,5.4,-1.5);let k=new ya(13625599,22,16,1.6);k.position.set(3.5,5.4,-1.5);let ne=new ya(16761981,0,3,2);ne.position.set(-.3,1.55,-.95),n.add(te,k,ne);let A=new od(n,360,{additive:!1,opacity:1});return{root:n,chuck:_,rodMesh:y,carriage:x,crossSlide:S,toolInsert:w,specialTool:T,specialToolWorld:T,screenDraw:D.draw,trayCylinders:s,roughStones:l,chips:A,spindleSpeedLight:ne,machineCenter:u}}function pd(t){let n=new z;n.name=`basement`,t.add(n);let r=Yu();r.wrapS=r.wrapT=e,r.repeat.set(3,2);let i=new B({map:r,roughness:.96}),a=Yu();a.wrapS=a.wrapT=e,a.repeat.set(3,3),$(n,5.4,.12,5.4,new B({map:a,color:9078916,roughness:.95}),0,-.06,0),$(n,5.4,2.6,.2,i,0,1.3,-2.7),$(n,5.4,2.6,.2,i,0,1.3,2.7),$(n,.2,2.6,5.4,i,-2.7,1.3,0),$(n,.2,2.6,5.4,i,2.7,1.3,0),$(n,5.4,.18,5.4,new B({map:r,color:7829367,roughness:.98}),0,2.55,0),$(n,5.2,.08,.08,2434858,0,2.38,-.8),$(n,5.2,.06,.06,2961460,0,2.38,1.2),$(n,.04,1.5,.04,2303272,-2.5,1.8,.5),$(n,.62,.38,.04,new I({color:2834526}),-.9,2,-2.58);for(let e of[-1.12,-.98,-.82,-.68])$(n,.025,.38,.05,1382428,e,2,-2.55);$(n,.68,.04,.08,1382428,-.9,1.8,-2.55),$(n,.68,.04,.08,1382428,-.9,2.2,-2.55),$(n,.08,1.95,.88,2958880,-2.56,.975,-.8),$(n,.1,.05,.12,8022600,-2.5,1,-.45);let o=new z;o.position.set(0,2.48,.1),n.add(o),$(o,.012,.46,.012,1447446,0,-.23,0),$(o,.22,.06,.22,3816770,0,-.47,0);let s=$(o,.09,.11,.09,new I({color:16769192}),0,-.53,0),c=new ma(16758888,18,8,1.24,.52,1.7);c.position.set(0,1.92,.1),c.target.position.set(0,0,.1),c.castShadow=!0,c.shadow.mapSize.set(1024,1024),c.shadow.bias=-5e-4,c.shadow.camera.near=.1,c.shadow.camera.far=7,n.add(c,c.target);let l=new ya(16753752,2.8,6.5,1.6);l.position.set(0,1.75,.1),n.add(l),$(n,1.3,.05,.8,5060902,0,.715,.1);for(let e of[-.6,.6])for(let t of[-.24,.44])$(n,.05,.69,.05,3877661,e,.69/2,t);$(n,.64,.015,.36,3554372,-.1,.748,.06,{metalness:.5,roughness:.4});let u=[],d=ku(2,11,.0018,[3817029,5593956,2895926]),f=new B({vertexColors:!0,roughness:.45,metalness:.65});for(let e=0;e<36;e++){let t=e%12,r=Math.floor(e/12),i=Nu(),a=-.38+t*.05,o=-.04+r*.1;i.group.position.set(a,.755,o),n.add(i.group);let s=new L(d,f);s.position.y=.078,s.visible=!1,i.group.add(s),u.push({group:i.group,tip:i.tip,cap:s})}let p=[];for(let e=0;e<36;e++){let t=new L(new R(.016,.022,.016),new B({color:11957058,roughness:.35,metalness:.65}));t.position.set(.28+e%6*.022,.754,-.18+Math.floor(e/6)*.024),n.add(t),p.push(t)}let m=Eu(),h=new L(new R(1.1,.85,.02),new I({map:td([`舱体修补胶`],{fontPx:26,w:192,h:64})}));h.position.set(0,0,.71),m.add(h),m.position.set(.47,.815,.3),m.scale.setScalar(.055),n.add(m);let g=new z,_=md();g.add(_),n.add(g);let v=new z;v.add(hd()),n.add(v);let y=1.45,b=-1.75;$(n,.62,.52,.62,5061416,y,.26,b),$(n,.64,.03,.64,3549469,y,.535,b);let x=new z;x.position.set(y,.55,b),x.rotation.y=-.5,n.add(x);let S=new B({color:14870508,roughness:.95}),C=new B({color:10135218,roughness:.85});$(x,.42,.1,.3,S,0,.05,0),$(x,.42,.15,.025,S,0,.165,-.138),$(x,.42,.15,.025,S,0,.165,.138),$(x,.025,.15,.28,S,-.198,.165,0),$(x,.025,.15,.28,S,.198,.165,0),$(x,.03,.102,.304,C,-.12,.05,0),$(x,.03,.102,.304,C,.12,.05,0),$(x,.26,.026,.02,14208402,0,.102,.148);for(let e of[-.06,.04])$(x,.018,.018,.05,7312824,e,.105,.16);let w=Mu(4,131,.017,[9313056,10888745,6820375,12732994],0);w.material=new B({vertexColors:!0,roughness:.28,metalness:.02}),w.scale.set(1.75,1.05,1.45),w.position.set(0,.165,0),x.add(w);let T=new z;T.position.set(-.21,.24,0),$(T,.21,.03,.3,S,.105,.015,0),x.add(T);let E=new z;E.position.set(.21,.24,0),$(E,.21,.03,.3,S,-.105,.015,0),x.add(E);let D=[];for(let[e,t,n]of[[-.08,-.05,!0],[.06,-.03,!1],[-.04,.06,!0],[.1,.06,!1]]){let r=n?T:E,i=new L(new R(.011,.004,.011),new I({color:1708564})),a=n?e+.21:e-.21;i.position.set(a,.032,t),r.add(i),D.push(i)}let ee=[];for(let[e,t]of[[-.08,-.05],[.06,-.03],[-.04,.06],[.1,.06]]){let n=new L(new R(.01,.006,.01),new I({color:2819336}));n.position.set(e,.232,t),n.visible=!1,x.add(n),ee.push(n)}let O=new P(y,.69,b),te=new ya(16760952,2.4,5.5,1.5);te.position.set(1.05,1.55,-1.05),n.add(te);let k=new ya(6984396,1.1,5.5,1.6);k.position.set(-.9,1.95,-2.1),n.add(k);let ne=new ya(16757847,0,7,1.5);return n.add(ne),{root:n,bulbLight:c,bulbBounce:l,cornerFill:te,ventBlue:k,bulbMesh:s,cordGroup:o,slots:u,pileTips:p,pliersProp:g,glueBottle:m,knifeProp:v,bundleGroup:x,flapL:T,flapR:E,holes:D,beefMarks:ee,bundleWorldPos:O,muzzleLight:ne,smoke:new od(n,420,{additive:!1,opacity:.44}),ventDust:new od(n,160,{additive:!1,opacity:.75})}}function md(){let e=new z,t=new B({color:10923960,roughness:.3,metalness:.75}),n=new B({color:10825254,roughness:.7}),r=new L(new R(.014,.018,.07),t);r.position.set(-.007,0,.035);let i=new L(new R(.014,.018,.07),t);i.position.set(.007,0,.035);let a=new L(new R(.02,.02,.09),n);a.position.set(-.025,0,-.04),a.rotation.y=.22;let o=new L(new R(.02,.02,.09),n);return o.position.set(.025,0,-.04),o.rotation.y=-.22,e.add(r,i,a,o),e}function hd(){let e=new z,t=new L(new R(.024,.024,.11),new B({color:2433310,roughness:.8}));t.position.z=-.04;let n=new L(new R(.005,.038,.17),new B({color:13687008,roughness:.2,metalness:.85}));return n.position.set(0,.007,.09),e.add(t,n),e}var gd=new P(-12600,-9800,-6800),_d=5800,vd=gd.clone().normalize(),yd=gd.length(),bd=Math.asin(_d/yd),xd=new P(0,1,0).sub(vd.clone().multiplyScalar(new P(0,1,0).dot(vd))).normalize();function Sd(e,t=new P){let n;n=e<189?8.5:e<226?8.5-(e-189)/37*4.5:e<241.5?4-(e-226)/15.5*3.2:e<248?.8-(e-241.5)/6.5*.95:e<259?-.15-(e-248)/11*3:-3.15-Math.min(2.5,(e-259)*.04);let r=bd+n*Math.PI/180;return t.copy(vd).multiplyScalar(Math.cos(r)).addScaledVector(xd,Math.sin(r)).normalize(),t}var Cd=new P(60,68,-985),wd=-.85,Td=new P(.58,.36,-.73).normalize();function Ed(e){let t=new z;t.name=`space`,e.add(t);let n=(e,n,r,i)=>{let a=new Float32Array(e*3),o=new Float32Array(e*3),s=new P(.45,.72,.53).normalize();for(let t=0;t<e;t++){let e;if(r){let n=Q(t*3+i)*Math.PI*2,r=(Q(t*7+i)+Q(t*13+i)-1)*.22,a=new P(1,0,-s.x/s.z).normalize(),o=new P().crossVectors(s,a).normalize();e=a.multiplyScalar(Math.cos(n)).addScaledVector(o,Math.sin(n)).addScaledVector(s,r).normalize()}else{let n=Q(t*5+i)*2-1,r=Q(t*11+i)*Math.PI*2,a=Math.sqrt(1-n*n);e=new P(a*Math.cos(r),n,a*Math.sin(r))}e.multiplyScalar(34e3),a[t*3]=e.x,a[t*3+1]=e.y,a[t*3+2]=e.z;let n=Q(t*17+i),c=r?.16+Q(t*23)*.25:.35+Q(t*23+1)**2*.65;o[t*3]=c*(n>.75?1:.85),o[t*3+1]=c*(n>.75?.85:.92),o[t*3+2]=c*(n>.75?.68:1)}let c=new gr;c.setAttribute(`position`,new ar(a,3)),c.setAttribute(`color`,new ar(o,3));let l=new zi(c,new Pi({size:n,sizeAttenuation:!1,vertexColors:!0,depthWrite:!1,transparent:!0,opacity:r?.7:1}));return l.frustumCulled=!1,t.add(l),l};n(5200,1.5,!1,11),n(380,2.8,!1,77),n(9500,1.3,!0,131);let r=new z;r.position.copy(gd),t.add(r);let i=new B({vertexColors:!0,roughness:.45,metalness:.08}),a=new L(iu(57,(e,t,n,r)=>{if(r<.9)return 1458032;e-114/2;let i=e+.5-114/2,a=t+.5-114/2,o=n+.5-114/2,s=a/57,c=Math.sin(i*.14+o*.08)*Math.cos(a*.17-i*.05)+.5*Math.sin(i*.31-o*.27+2.1)+.25*Math.cos(a*.5+o*.4);return Math.abs(s)>.84?15332088:c>.28?c>1.15?14148330:c>.72?kd(e,n,7310152,9341778):kd(e,n,4094537,5737807):kd(e,n,1527186,2253485)},{voxel:100}),i);r.add(a);let o=new L(nu({size:[120,120,120],at(e,t,n){let r=e+.5-60,i=t+.5-60,a=n+.5-60,o=Math.sqrt(r*r+i*i+a*a);if(o<58||o>59.3)return null;let s=Math.sin(r*.23+a*.19)*Math.cos(i*.27)+.55*Math.sin(r*.51-a*.41+i*.3)+.3*Math.cos(a*.7+r*.6);return s>.78?s>1.05?16777215:15265783:null}},{voxel:100}),new B({vertexColors:!0,roughness:.95,metalness:0}));r.add(o);let s=new Sa(16767412,4.2);s.position.set(-8e3,-500,-8e3),t.add(s,s.target);let c=new ca(4947650,1317678,.42);t.add(c);let l=new Sa(6984664,.32);l.position.set(6e3,4e3,5e3),t.add(l);let u=new L(iu(5,16773572,{voxel:105}),new I({color:16771248}));t.add(u);let d=new mi(new ei({map:nd(`#ffd48a`),color:16760430,blending:2,depthWrite:!1,transparent:!0,opacity:.85}));d.scale.setScalar(10600),t.add(d);let f=new mi(new ei({map:rd(),color:16767128,blending:2,depthWrite:!1,transparent:!0,opacity:0}));t.add(f);let p=new P(0,120,-1250);$(t,9,44e3,9,new B({color:2831424,roughness:.5,metalness:.6}),p.x,120,p.z);let m=[];for(let e=0;e<16;e++){let n=$(t,11,2.5,11,new I({color:7260415}),p.x,-6e3+e*2200,p.z);m.push(n)}let h=[];for(let e=0;e<5;e++){let n=$(t,18,34,18,new B({color:14213868,roughness:.4,metalness:.5}),p.x+(e%2?11:-11),0,p.z);h.push(n)}let g=new z;g.position.copy(p),g.rotation.set(.32,.2,-.16),t.add(g);let _=new L(nu({size:[14,7,14],at(e,t,n){return Math.hypot(e-6.5,n-6.5)<=6.8?t===0||t===6?8293530:12371922:null}},{voxel:7}),new B({vertexColors:!0,roughness:.55,metalness:.4}));g.add(_);let v=new z;g.add(v);let y=new L(nu({size:[78,6,78],at(e,t,n){let r=Math.hypot(e-38.5,n-38.5);return r>38||r<32.2?null:t===2&&r>34.5&&r<35.5?4157340:Math.round(Math.atan2(n-38.5,e-38.5)*9)%3==0&&(t===1||t===4)?10135476:t===0||t===5?11451335:13818851}},{voxel:7.4}),new B({vertexColors:!0,roughness:.52,metalness:.42}));v.add(y);for(let e=0;e<6;e++){let t=e/6*Math.PI*2,n=$(v,236,12,14,10398648,Math.cos(t)*118,0,Math.sin(t)*118);n.rotation.y=-t}let b=new Ti(new R(5.5,3.5,3),new I({color:16767378}),96),x=new Nn;for(let e=0;e<96;e++){let t=e/96*Math.PI*2,n=283.42;x.position.set(Math.cos(t)*n,(e%3-1)*9,Math.sin(t)*n),x.rotation.set(0,-t+Math.PI/2,0),x.updateMatrix(),b.setMatrixAt(e,x.matrix)}v.add(b);let S=new z;S.position.copy(Cd),S.rotation.y=wd,t.add(S);let C=new L(nu({size:[72,48,4],at(e,t,n){let r=e-35.5,i=t-23.5;if(Math.hypot(r,i)<5.6)return null;let a=e%12==0||t%10==0;return t===5||t===42?11901512:a?10135219:(e+t)%7==0?12371664:13358301}},{voxel:1}),new B({vertexColors:!0,roughness:.55,metalness:.45}));C.castShadow=!0,C.receiveShadow=!0,Dd(S,C);let w=new B({color:2963526,roughness:.7,metalness:.3}),T=11.6;$(S,T,.3,14,w,0,5.75,-7),$(S,T,.3,14,w,0,-5.75,-7),$(S,.3,T,14,w,-5.75,0,-7),$(S,.3,T,14,w,5.75,0,-7),$(S,T,T,.3,w,0,0,-13.5),$(S,6,.15,.4,new I({color:14216447}),0,5.3999999999999995,-6);let E=new ya(13691135,0,24,1.4);E.position.set(0,3,-5),S.add(E);let D=new z;D.position.set(0,0,2.75),S.add(D);let ee=new L(nu({size:[24,24,3],at(e,t,n){let r=Math.hypot(e-11.5,t-11.5);return r>11.6?null:r>10.3?14199604:r<3.2?5661551:n===2?9411753:7766927}},{voxel:.85}),new B({vertexColors:!0,roughness:.45,metalness:.55}));ee.castShadow=!0,ee.receiveShadow=!0,D.add(ee),$(D,5.2,.8,.8,4081748,0,0,1.5,{metalness:.6,roughness:.35}),$(D,.8,5.2,.8,4081748,0,0,1.5,{metalness:.6,roughness:.35}),$(S,46,.7,1.2,6122360,7,11.8,2.5,{metalness:.6}),$(S,46,.7,1.2,6122360,7,-11.8,2.5,{metalness:.6}),$(S,1.8,3.2,1.4,3028802,9.4,4.6,2.5);let O=new B({color:16726830,emissive:16722462,emissiveIntensity:2.6,roughness:.3});$(S,1.2,1.5,.6,O,9.4,5,3.4),$(S,16,2.4,.2,new I({map:td([`黄河空间站 · A-04 气闸舱`],{bg:`#1b2836`,fg:`#d8ecf8`,border:`#4f89ad`,fontPx:28,w:512,h:80})}),-8,15.6,2.15),$(S,2,1,1.2,new I({color:15398655}),-12,12.2,3),$(S,2,1,1.2,new I({color:15398655}),12,12.2,3);let te=new ya(14479359,240,90,1.7);te.position.set(0,13,12),S.add(te);let k=new ma(16756842,2.4,0,.36,.45,0);k.position.set(-55,26,62),k.target.position.set(2,-4,6),k.castShadow=!0,k.shadow.mapSize.set(2048,2048),k.shadow.camera.near=10,k.shadow.camera.far=180,k.shadow.bias=-4e-4,S.add(k,k.target);let ne=new z;ne.position.set(-820,290,-2250),ne.rotation.set(.12,.45,-.08),t.add(ne);let A=new L(nu({size:[110,64,52],at(e,t,n){let r=t-30.5,i=n-25.5,a=Math.abs(r+20)<=1.6&&Math.abs(i)<=2,o=Math.abs(r-18)<=1.1&&Math.abs(Math.abs(i)-14)<=1.2;if(e%10==0&&e>=5&&e<=105){let t=r*r/729+i*i/441;if(t<=1.1&&t>=.78)return r<-23?null:e%20==0?12890500:9806510}return a||o?11450820:Math.abs(e-55)<3&&Math.abs(r+12)<2.2&&Math.abs(i)<14?7240584:null}},{voxel:12}),new B({vertexColors:!0,roughness:.62,metalness:.45}));ne.add(A);let re=new mi(new ei({map:nd(`#9fe8ff`),color:8182015,blending:2,depthWrite:!1,transparent:!0,opacity:.9}));re.scale.setScalar(95),re.position.set(120,120,80),ne.add(re);let ie=[[520,190,-1620,.5],[890,-60,-1980,-.3],[-1240,-40,-1720,.9],[360,-250,-1840,.2],[1420,260,-2650,1.1],[-180,420,-2080,-.6]],ae=new B({color:1851261,roughness:.35,metalness:.45});for(let[e,n,r,i]of ie){let a=new z;a.position.set(e,n,r),a.rotation.y=i,$(a,42,24,24,12766422,0,0,0),$(a,24,22,42,11451078,8,0,0),$(a,10,10,10,7174792,-24,0,0);for(let e of[-1,1])$(a,58,1.2,30,ae,e*52,0,0),$(a,30,2,2,9214116,e*34,0,0);t.add(a)}let oe=new z;oe.position.copy(Td).multiplyScalar(2600),oe.lookAt(0,0,0),t.add(oe),$(oe,55,22,22,11451336,0,0,0),$(oe,22,52,22,12898265,0,0,0),$(oe,22,22,50,10398648,0,0,0),$(oe,72,1.5,20,ae,0,0,0);let se=new mi(new ei({map:nd(`#bfe6ff`),color:9426175,blending:2,depthWrite:!1,transparent:!0,opacity:.9}));se.scale.setScalar(46),oe.add(se);let ce=[];for(let e=0;e<4;e++){let n=e/4*Math.PI*2,r=new L(new R(9,9,9),new I({color:e%2?16729139:4521864}));r.position.set(Math.cos(n)*290,120+120*Math.sin(n*.5),-1250+Math.sin(n)*280),t.add(r),ce.push(r)}let le=new Ti(new R(1,1,1),new B({color:9148324,roughness:.65,metalness:.35}),210);le.frustumCulled=!1,t.add(le);let{fxGlow:ue,fxSolid:de}=Od(t),fe=new mi(new ei({map:nd(`#ffbe5a`),color:16758861,blending:2,depthWrite:!1,transparent:!0,opacity:0}));return fe.scale.setScalar(8),t.add(fe),{root:t,sunLight:s,hullSunSpot:k,earthGroup:r,sunDisc:u,sunCorona:d,ringSprite:f,ringRotor:v,climberPods:h,shipyardGroup:ne,weldSprite:re,hatchGroup:S,hatchDoor:D,hatchLampMat:O,hatchGlowLight:E,beacons:ce,debris:le,fxGlow:ue,fxSolid:de,base1Beacon:se,fireflySprite:fe}}function Dd(e,t){e.add(t)}function Od(e){return{fxGlow:new od(e,2600,{additive:!0,opacity:1}),fxSolid:new od(e,900,{additive:!1,opacity:.95})}}function kd(e,t,n,r){return Q(e*17+t*31)>.5?n:r}var Ad=new P(Math.cos(wd),0,-Math.sin(wd)),jd=new P(Math.sin(wd),0,Math.cos(wd)),Md=new P(0,1,0);function Nd(e,t,n,r=new P){return r.set(Ad.x*e+Md.x*t+jd.x*n,Ad.y*e+Md.y*t+jd.y*n,Ad.z*e+Md.z*t+jd.z*n)}function Pd(e,t,n,r=new P){return r.set(Cd.x+Ad.x*e+Md.x*t+jd.x*n,Cd.y+Ad.y*e+Md.y*t+jd.y*n,Cd.z+Ad.z*e+Md.z*t+jd.z*n)}var Fd=[4,5,6],Id=[4,5,3,6,7];function Ld(e){let t=Id.indexOf(e);return t<0?9999:H.impactTime+t*.19}function Rd(e){return Fd.includes(e)}function zd(e){return e<11?[(e-5)*2.35,-1.2+(Q(e*7)-.5)*.25,46]:e<20?[(e-11-4)*2.55+.7,-.1+(Q(e*11)-.5)*.5,50.5]:[(e-20-3.5)*2.7-.3,1.2+(Q(e*13)-.5)*.6,55]}function Bd(e,t,n=new P){let[r,i,a]=zd(e),o=251.3+e*.15,s=o+4.2,c=(e%3-1)*.95,l=(e%2-.5)*.8;if(t<o)return n.set(c,l,-5);let u=r*1.2+(Q(e*29)-.5)*3.5,d=i+(Q(e*31)-.5)*2.2,f=a+22+Q(e*37)*9;if(t<s){let e=Z(X(t,o,s)),r=new P(c,l,-5),i=new P(0,0,4.5),a=new P(u,d,f);return e<.42?n.copy(r).lerp(i,Z(e/.42)):n.copy(i).lerp(a,Z((e-.42)/.58))}let p=Z(X(t,s,s+(e<11?2.2:14+Q(e*41)*22))),m=e<11?.04:.28,h=Math.sin(t*.7+e*1.7)*m,g=Math.cos(t*.62+e*2.3)*m*.8,_=Y(u,r,p)+h,v=Y(d,i,p)+g,y=Y(f,a,p)+(e>=11?Math.sin(t*.45+e)*.6:0);if(t>=H.fullRetreat){let r=Id.includes(e),i=r?.35:0,a=r?5.3:4.3+Q(e*17)*1.4,o=ou((t-H.fullRetreat-i)/a),s=o*o*.55+o*.45,c=(Q(e*53)-.5)*3,l=(Q(e*59)-.5)*2.6,u=c,d=l,f=_*.35,p=v*.35+1.5,m=(1-s)*(1-s)*_+2*(1-s)*s*f+s*s*u,h=(1-s)*(1-s)*v+2*(1-s)*s*p+s*s*d,g=(1-s)*(1-s)*y+2*(1-s)*s*14+s*s*-7.5;return n.set(m,h,g),n}if(t>=H.impactTime&&t<H.fullRetreat){let r=X(t,H.impactTime,H.fullRetreat),i=Id.includes(e),a=(Q(e*61)-.5)*(i?1.2:4.5)*r,o=(Q(e*67)-.3)*(i?.5:3.8)*r,s=(i?.6:3.2)*r+Math.sin(t*3+e)*.12*r;return n.set(_+a,v+o,y+s),n}return n.set(_,v,y),n}function Vd(e,t,n=new P){Bd(e,t,n);let[r,i,a]=[n.x,n.y,n.z];return Pd(r,i,a,n)}var Hd=class{scene;camera;outfits;house;office;workshop;basement;space;actorsRoot=new z;propsRoot=new z;zbh;zbhPack;zbhPocket;collector;chang;delegates=[];photographer;commuter;pistol;scopeGroup;mags;gloveR;teacupHeld;phone;marsStone;wrapParcel;zbhMuzzleLight;palmGravel;faceLight;targetGroupIndex=[4,5,6];constructor(e,t){this.scene=e,this.camera=t,e.add(this.actorsRoot,this.propsRoot),this.outfits=Bu(),this.house=ld(e),this.office=dd(e),this.workshop=fd(e),this.basement=pd(e),this.space=Ed(e),this.zbh=new zu({heightM:1.82,body:this.outfits.bodyGround,clothes:this.outfits.uniform});let n=this.zbh.addBackpack();this.zbhPack=n.nozzleL.parent,this.zbh.addSidePocket(),this.zbhPocket=this.zbh.figure.anchors.hipR.children[0],this.zbhPack.visible=!1,this.zbhPocket.visible=!1,this.actorsRoot.add(this.zbh.figure.root),this.collector=new zu({heightM:1.74,body:this.outfits.colBody,clothes:this.outfits.colClothes}),this.actorsRoot.add(this.collector.figure.root),this.chang=new zu({heightM:1.79,body:this.outfits.cwsBody,clothes:this.outfits.cwsUniform}),this.actorsRoot.add(this.chang.figure.root);let r=Kd();for(let e=0;e<28;e++){let t=new zu({heightM:Rd(e)?1.83+(e-4)*.015:1.7+Q(e*3)*.15,body:r.bodies[e%r.bodies.length],clothes:r.suitsMirror[e%r.suitsMirror.length],castShadow:!0}),n=new L(new R(5.8,7.8,2.8),new B({color:14542575,roughness:.8}));n.position.set(0,.5,-1.6),t.figure.anchors.back.add(n),this.delegates.push(t),this.actorsRoot.add(t.figure.root)}this.photographer=new zu({heightM:1.76,body:r.bodies[1],clothes:r.suitsMirror[1]}),this.photographer.figure.anchors.back.add(new L(new R(5.8,7.8,2.8),new B({color:14542575,roughness:.8}))),this.photographer.figure.anchors.back.children[0].position.set(0,.5,-1.6);let i=Ou();i.position.set(0,1.2,1.5),this.photographer.figure.anchors.handR.add(i),this.actorsRoot.add(this.photographer.figure.root),this.commuter=new zu({heightM:1.78,body:r.bodies[2],clothes:Ru({trim:`#d98a32`,visor:`clear`}).texture}),this.commuter.addBackpack(),this.actorsRoot.add(this.commuter.figure.root),this.pistol=_u();let a=new L(new R(.5,.55,1.9),new B({color:2436150,roughness:.4,metalness:.6}));a.position.set(0,this.pistol.scopeMountPos.y-.78,this.pistol.scopeMountPos.z),this.pistol.group.add(a),this.propsRoot.add(this.pistol.group),this.scopeGroup=vu().group,this.propsRoot.add(this.scopeGroup),this.mags=Array.from({length:4},()=>{let e=yu();return this.propsRoot.add(e),e}),this.gloveR=bu(),this.propsRoot.add(this.gloveR),this.teacupHeld=Cu(),this.propsRoot.add(this.teacupHeld),this.phone=Du(),this.propsRoot.add(this.phone),this.marsStone=Mu(3,99,.011,[8668722,10246719,6238756],.1),this.propsRoot.add(this.marsStone),this.wrapParcel=new z,$(this.wrapParcel,.22,.1,.16,2761761,0,0,0,{roughness:.95}),$(this.wrapParcel,.012,.104,.164,7035975,0,0,0),this.propsRoot.add(this.wrapParcel),this.zbhMuzzleLight=new ya(16757847,0,3.2,1.6),this.propsRoot.add(this.zbhMuzzleLight),this.faceLight=new ya(16765600,0,6,1.6),this.propsRoot.add(this.faceLight),this.palmGravel=new od(this.propsRoot,80,{additive:!1,opacity:1})}setActiveSet(e){this.house.extRoot.visible=e===`hutong`,this.house.intRoot.visible=e===`house`,this.office.root.visible=e===`office`,this.workshop.root.visible=e===`workshop`,this.basement.root.visible=e===`basement`,this.space.root.visible=e===`space`,this.scene.background=new Qn(e===`space`?66311:460810)}beginFrame(e=0){this.setActiveSet(`space`),this.zbh.figure.root.visible=!1,this.zbh.figure.root.position.set(0,0,0),this.zbh.figure.root.rotation.set(0,0,0),this.zbh.figure.anchors.handL.children.forEach(e=>{e.name===`leftOuterGlove`&&(e.visible=!1)}),this.collector.figure.root.visible=!1,this.chang.figure.root.visible=!1;for(let e of this.delegates)e.figure.root.visible=!1;this.photographer.figure.root.visible=!1,this.commuter.figure.root.visible=!1;for(let e of this.propsRoot.children)e.visible=!1;this.zbhMuzzleLight.visible=!0,this.zbhMuzzleLight.intensity=0,this.faceLight.visible=!0,this.faceLight.intensity=0,this.faceLight.distance=6,this.faceLight.position.set(0,-999,0),this.basement.muzzleLight.intensity=0,this.basement.pliersProp.visible=!0,this.basement.pliersProp.position.set(.4,.77,.25),this.basement.pliersProp.rotation.set(0,.4,0),this.basement.knifeProp.visible=!1,this.basement.glueBottle.visible=!0,this.basement.glueBottle.position.set(.47,.815,.3),this.basement.glueBottle.rotation.set(0,0,0),this.pistol.muzzle.getObjectByName(`muzzleFlash`).visible=!1,this.space.fireflySprite.visible=!1,this.space.fxGlow.begin(),this.space.fxSolid.begin(),this.house.steam.begin(),this.house.dust.begin(),this.workshop.chips.begin(),this.basement.smoke.begin(),this.basement.ventDust.begin(),this.palmGravel.begin(),this.palmGravel.mesh.visible=!0,this.house.cupA.visible=!0,this.house.cupB.visible=!0,this.house.walnut.visible=!1,this.house.apple.visible=!1,this.house.threeStones.visible=!1,this.house.handStone.visible=!1,this.house.handStone2.visible=!1,this.house.magnifier.visible=!1,this.house.magnifier.scale.setScalar(.05),this.house.safeStone.visible=!1,this.house.widenSlice.visible=!0,this.house.microBody.visible=!0}endFrame(){this.space.fxGlow.end(),this.space.fxSolid.end(),this.house.steam.end(),this.house.dust.end(),this.workshop.chips.end(),this.basement.smoke.end(),this.basement.ventDust.end(),this.palmGravel.end(),this.actorsRoot.updateMatrixWorld(!0),this.propsRoot.updateMatrixWorld(!0)}placeCamera(e,t,n,r=0){uu(this.camera,e,t,n,r)}setZbhGround(e=`neutral`){this.zbh.setBody(e===`smile`?`smile`:`neutralG`,e===`smile`?this.outfits.bodySmile:this.outfits.bodyGround),this.zbh.setClothes(`uniform`,this.outfits.uniform),this.zbhPack.visible=!1,this.zbhPocket.visible=!1,this.zbh.figure.anchors.handL.children.forEach(e=>{e.name===`leftOuterGlove`&&(e.visible=!1)}),this.zbh.figure.root.visible=!0}setZbhSuit(e=`clear`,t=`space`){let n=t===`soft`?this.outfits.bodySpaceSoft:t===`cold`?this.outfits.bodySpaceCold:this.outfits.bodySpace;this.zbh.setBody(`suit-${t}`,n),this.zbh.setClothes(e===`clear`?`suitClear`:`suitMirror`,e===`clear`?this.outfits.suitClear:this.outfits.suitMirror),this.zbhPack.visible=!0,this.zbhPocket.visible=!0,this.zbh.figure.anchors.handL.children.forEach(e=>{e.name===`leftOuterGlove`&&(e.visible=!0)}),this.zbh.figure.root.visible=!0}updateSpaceEnvironment(e){let t=Sd(e);new Qn().setHSL(.09+Math.max(-.025,Math.min(0,(e-220)*8e-4)),.85,.66),this.space.sunLight.color.copy(e>232?new Qn(16751698):new Qn(16768184)),this.space.sunLight.position.copy(t).multiplyScalar(1e4),this.space.sunLight.target.position.set(0,0,0),this.space.sunDisc.position.copy(t).multiplyScalar(24e3),this.space.sunCorona.position.copy(t).multiplyScalar(24250);let n=0;e>=5.5&&e<=10?n=Z(X(e,5.5,6.8))*.95:e>=241&&e<245.5&&(n=Z(X(e,241,243.4))*(1-Z(X(e,245,245.5)))),this.space.ringSprite.visible=n>.005,this.space.ringSprite.material.depthTest=!0,this.space.ringSprite.position.copy(t).multiplyScalar(24120),this.space.ringSprite.scale.setScalar(4200),this.space.ringSprite.material.opacity=n*.95,this.space.sunCorona.material.opacity=(.78+Math.sin(e*2.3)*.04)*(1-.45*n),this.space.ringRotor.rotation.y=e*.008,this.space.climberPods.forEach((t,n)=>{let r=n%2==0?95:-75;t.position.y=((n*1800+e*r+12e3)%18e3+18e3)%18e3-8500+120}),this.space.beacons.forEach((t,n)=>{let r=Math.sin(e*3.2+n*1.7)>.2;t.material.color.setHex(r?n%2?16729139:4521864:1778220)});let r=Math.max(0,Math.sin(e*2.7)*Math.sin(e*11.3))**6;this.space.weldSprite.material.opacity=.2+r*.85;let i=Math.floor(e/2.4)%7;this.space.weldSprite.position.set(-600+i*210,180+i%3*45,70);let a=new Nn;for(let t=0;t<this.space.debris.count;t++){Q(t*3+1)*Math.PI*2,70+Q(t*5+2)*620;let n=(Q(t*7+19)>.5?1:-1)*(95+Q(t*3+21)*520)+20,r=-50-Q(t*7+3)*720,i=(Q(t*11+4)-.5)*260+40;a.position.set(n+Math.sin(e*.03+t)*12,i+Math.cos(e*.027+t)*9,r+Math.sin(e*.02+t*2)*10),a.rotation.set(e*(Q(t+9)-.5)*.2+t,e*.06+t*.3,t*.7);let o=t%4;o===0?a.scale.set(2.8,2.2,2.2):o===1?a.scale.set(11,.7,6):o===2?a.scale.set(14,1.6,1.6):a.scale.set(4.2,4.2,4.2),a.updateMatrix(),this.space.debris.setMatrixAt(t,a.matrix)}this.space.debris.instanceMatrix.needsUpdate=!0;let o=0;o=e<H.hatchSlideStart?0:e<H.hatchSlideEnd?Z(X(e,H.hatchSlideStart,H.hatchSlideEnd)):e<H.hatchCloseStart?1:1-Z(X(e,H.hatchCloseStart,H.hatchCloseEnd)),this.space.hatchDoor.position.x=o*17.5,this.space.hatchGlowLight.intensity=o*260;let s=e>=H.hatchGreen&&e<H.hatchRed;this.space.hatchLampMat.color.setHex(s?3735416:16726830),this.space.hatchLampMat.emissive.setHex(s?2293606:16720404),this.space.base1Beacon.scale.setScalar(46),this.space.base1Beacon.material.opacity=.65+.3*Math.sin(e*2.1)}emitHouseAmbient(e){let t=this.house;t.pendulum.rotation.z=Math.sin(e*Math.PI)*.22;let n=[];t.cupA.visible&&n.push(t.cupA.getWorldPosition(new P).add(new P(0,.085,0))),t.cupB.visible&&n.push(t.cupB.getWorldPosition(new P).add(new P(0,.085,0))),this.teacupHeld.visible&&n.push(this.teacupHeld.getWorldPosition(new P).add(new P(0,.085,0))),n.forEach((n,r)=>{for(let i=0;i<22;i++){let a=(e*.45+i/22+r*.3)%1,o=a*.19,s=.005+a*.01,c=Math.sin(Math.PI*a);t.steam.add(n.x+Math.sin(a*7+i*1.3)*.025,n.y+o,n.z+Math.cos(a*6+i*1.7)*.025,s,.25+.35*c,.25+.35*c,.25+.35*c)}});for(let n=0;n<70;n++){let r=-4.2+Q(n*7)*4.5+Math.sin(e*.13+n)*.25,i=.6+Q(n*13)*2.2+Math.sin(e*.17+n*2)*.12,a=-1.6+Q(n*19)*4.8;t.dust.add(r,i,a,.006,.32,.26,.18)}}updateHouseMechanisms(e){let t=Z(X(e,H.safeOpen,H.safeOpen+.85));this.house.safeDoorPivot.rotation.y=-t*1.85,this.house.safeLight.intensity=t*2.6;let n=Z(X(e,H.cabinetOpen,H.cabinetOpen+.8))*(1-Z(X(e,109.3,110.1)));this.house.cabDoorPivot.rotation.y=-n*1.45}placeCollector(e,t,n,r,i=`normal`){this.collector.figure.root.visible=!0,this.collector.figure.root.position.set(e,0,t),this.collector.figure.root.rotation.set(0,n,0),Yl(this.collector.figure,r);let a=i===`laugh`?this.outfits.colLaugh:i===`awkward`?this.outfits.colAwkward:i===`proud`?this.outfits.colProud:this.outfits.colBody;this.collector.setBody(`col-${i}`,a)}placeZbhGround(e,t,n,r,i=`neutral`){this.setZbhGround(i),this.zbh.figure.root.position.set(e,0,t),this.zbh.figure.root.rotation.set(0,n,0),Yl(this.zbh.figure,r)}syncPropsToHands(e){this.zbh.figure.root.updateMatrixWorld(!0),e.teacup&&(this.teacupHeld.visible=!0,su(this.teacupHeld,this.zbh.figure.anchors.handR,new P(0,.55,.8))),e.phone&&(this.phone.visible=!0,su(this.phone,this.zbh.figure.anchors.handR,new P(0,.6,1.4),new gn(-.5,0,0))),e.pistol&&(this.pistol.group.visible=!0,su(this.pistol.group,this.zbh.figure.anchors.handR,new P(0,0,.2)))}recoilKick(e,t){let n=0;for(let r of t){let t=e-r;t>=0&&t<.3&&(n=Math.max(n,Math.exp(-t*24)*Math.sin(Math.min(1,t/.015)*Math.PI*.5)))}return n}updateGunshotFX(e,t,n,r){let i=!1;for(let r of t){let t=e-r;t>=0&&t<n&&(i=!0)}let a=this.pistol.muzzle.getObjectByName(`muzzleFlash`);if(this.pistol.group.visible&&i){a.visible=!0;let t=.85+Q(Math.floor(e*300))*.45;if(a.scale.setScalar(t*(r?2:1.1)),a.rotation.z=Math.floor(e*100)*.7,this.pistol.muzzle.getWorldPosition(this.zbhMuzzleLight.position),this.zbhMuzzleLight.intensity=r?5.5:28,r||(this.basement.muzzleLight.position.copy(this.zbhMuzzleLight.position),this.basement.muzzleLight.intensity=48),r){this.space.fireflySprite.visible=!0,this.space.fireflySprite.position.copy(this.zbhMuzzleLight.position),this.space.fireflySprite.material.opacity=1;let e=2.4+t*1.4;this.space.fireflySprite.scale.set(e,e,e)}}else r||(this.basement.muzzleLight.intensity=0)}updateDelegates(e){let t=Kd(),n=new P;new P;let r=jd;for(let i=0;i<28;i++){let a=this.delegates[i];a.figure.root.visible=!0,Vd(i,e,n),a.figure.root.position.copy(n);let o=Math.atan2(r.x,r.z)+(Q(i*23)-.5)*.35,s=Math.sin(e*.4+i)*.05,c=(Q(i*19)-.5)*.28+Math.sin(e*.5+i)*.06,l=eu(e+i*1.37);l=Xl(Zl(e+i*2.1),l,i<11?.28:.62);let u=e-H.panicPuffStart,d=Id.includes(i);if(e>=H.impactTime&&d){let t=Z(X(e,Ld(i),Ld(i)+.8));l=Xl(l,{neck:[.32,.1,.15],armR:[-.2,0,.25],armL:[-.25,0,-.25],legR:[-.15,0,.08],legL:[-.1,0,-.06],hips:[.12,0,0]},t),c+=Math.sin(e*.7+i)*(i===4?.08:.28)*t}else if(u>0){let t=Math.atan2(-r.x,-r.z);o=Y(o,t,Z(X(e,H.fullRetreat-.4,H.fullRetreat+1.2)));let n=Math.sin(e*(i%2?11:8.5)+i*3)*.45;l={neck:[-.1,0,0],armR:[-2.1+n,.2,.3],armL:[-1.8-n,-.2,-.3],legR:[-.5+n*.4,0,.12],legL:[-.35-n*.4,0,-.12],hips:[-.12,0,0]}}if(a.figure.root.rotation.set(s,o,c),Yl(a.figure,l),e>=H.screamFaceTime&&!d?a.setBody(`dsc-${i%4}`,t.screamBodies[i%4]):a.setBody(`db-${i%4}`,t.bodies[i%4]),d&&e>=Wd(i))Rd(i)?a.setClothes(`crT`,t.suitsCrackedTarget):a.setClothes(`crB`,t.suitsCrackedBystander);else{let n=H.visorClear+i*.083%2.3,r=Rd(i)?(i-4)%3:3+i%3;e>=n?a.setClothes(`sClr${r}`,t.suitsClear[r]):a.setClothes(`sMir${r}`,t.suitsMirror[r])}}if(e>=H.panicPuffStart){let t=[],n=[24,25,26,27,21];for(let e=0;e<Id.length;e++)t.push([n[e],Id[e]]);for(let[n,i]of t){let t=this.delegates[n],a=Z(X(e,H.panicPuffStart,H.fullRetreat)),o=Vd(n,e,new P),s=Vd(i,e,new P),c=n%2==0?1:-1,l=Nd(c*.82,.32,.38),u=s.clone().add(l);t.figure.root.position.copy(o.lerp(u,a));let d=Math.atan2(-r.x,-r.z);t.figure.root.rotation.set(.05,d+c*.35,c*.12);let f=c>0?{neck:[.08,-c*.3,0],armR:[-1.15,-c*.5,.1],armL:[-1.6,.1,-.2],legR:[-.7,0,.1],legL:[-.5,0,-.1],hips:[0,c*.2,0]}:{neck:[.08,-c*.3,0],armL:[-1.15,-c*.5,-.1],armR:[-1.6,-.1,.2],legR:[-.5,0,.1],legL:[-.7,0,-.1],hips:[0,c*.2,0]};Yl(t.figure,f)}}let i=new P(13.5,-1.2,63.5);if(e>=H.panicPuffStart){let t=ou((e-H.panicPuffStart)/6.5);i.z=Y(63.5,-7,t*t),i.x=Y(13.5,1.8,t)}else i.x+=Math.sin(e*.5)*.4,i.z+=Math.sin(e*.35)*.5;let a=Pd(i.x,i.y,i.z);this.photographer.figure.root.visible=e<H.hatchCloseEnd,this.photographer.figure.root.position.copy(a),this.photographer.figure.root.rotation.set(0,Math.atan2(jd.x,jd.z),Math.sin(e*.6)*.12);let o=e<H.impactTime?{neck:[.04,Math.sin(e*.8)*.3,0],armR:[-1.15,-.1,.05],armL:e>252.2&&e<257.5?[-1.9+Math.sin(e*3.4)*.45,-.6,-.5]:[-.8,0,-.3],legR:[-.45,0,.12],legL:[-.3,0,-.1]}:{neck:[0,-.4,0],armR:[-1.4,0,0],armL:[-1.2,0,0],legR:[-.6,0,.1],legL:[-.5,0,-.1]};Yl(this.photographer.figure,o),this.emitGroupFX(e)}emitGroupFX(e){let t=this.space.fxGlow,n=this.space.fxSolid,r=new P,i=jd;if(e>=H.hatchSlideStart&&e<H.hatchSlideEnd+4)for(let n=0;n<40;n++){let r=((e-H.hatchSlideStart)*.6+n/40)%1,i=n*2.399,a=4.2+r*11,o=Pd(Math.cos(i)*a,Math.sin(i)*a,3+r*14),s=(1-r)*.55;t.add(o.x,o.y,o.z,.55+r*.8,s,s,s)}for(let n=0;n<28;n++){let a=Id.includes(n);if(e>254.5&&e<H.impactTime&&(n>=11||e<258)){let a=(e*.9+Q(n*7)*3)%2.4;if(a<.5){Vd(n,e,r);for(let e=1;e<=5;e++){let n=e*.32+a*1.5,o=(1-a/.5)*.55*(1-e/6);t.add(r.x-i.x*n,r.y-i.y*n+.2,r.z-i.z*n,.22+e*.08,o,o,o)}}}if(a&&e>=Ld(n)){Vd(n,e,r);let i=e-Ld(n);for(let e=0;e<5;e++){let a=Q(n*31+e*7)*Math.PI*2,o=(Q(n*17+e*13)-.5)*1.8,s=Math.cos(a)*.9,c=Math.sin(o)*.8,l=Math.sin(a)*.9+.35;for(let e=0;e<18;e++){let n=i-e/18*Math.min(i,3.2);if(n<0)continue;let o=(1-Math.exp(-1.4*n))/1.4*9.5,u=n*.22*e*.14,d=Math.max(0,.95-n*.22)*.9;if(d<=.02)continue;let f=r.x+s*o+Math.cos(a+e)*u,p=r.y-.15+c*o+Math.sin(a*2+e)*u,m=r.z+l*o+Math.sin(a+e*.7)*u;t.add(f,p,m,.15+Math.min(n,2.5)*.11,d*.85,d*.85,d*.85)}}}if(e>=H.panicPuffStart){let r=X(e,H.panicPuffStart,H.fullRetreat),i=Vd(n,e,new P);for(let a=1;a<=14;a++){let o=e-a*(e>H.fullRetreat?.11:.18);Vd(n,o,Ud);let s=a/14,c=(1-s)*(.35+r*.85),l=i.x-Ud.x,u=i.z-Ud.z,d=Math.hypot(l,u)+.001,f=l/d*-.35,p=u/d*-.35;t.add(Ud.x+f+Math.sin(a*2.1+n)*.18,Ud.y-.25+Math.cos(a+n)*.15,Ud.z+p,.2+s*.42,c*.7,c*.7,c*.75)}}Id.indexOf(n)}if(e>=H.bigPlumeTime){let n=e-H.bigPlumeTime,r=Vd(5,e,new P);r.y-=1.6,r.addScaledVector(i,-1.4);for(let e=0;e<90;e++){let i=Q(e*19)*Math.PI*2,a=Q(e*29)-.5,o=(1-Math.exp(-1.1*n))/1.1*(4+Q(e*7)*6),s=r.x+Math.cos(i)*o,c=r.y+(Q(e*37)-.5)*o*1.1,l=r.z+Math.sin(i)*o+a*o,u=Math.max(0,1-n*.25)*.9;u>.02&&t.add(s,c,l,.45+n*.35,u,u,u)}}if(e>=H.bloodSprayTime)for(let t=0;t<3;t++){let i=Fd[t],a=e-(Ld(i)+1.55);if(a<0)continue;Vd(i,e,r);let o=r.y+1.45;for(let e=0;e<36;e++){let i=a-e/36*Math.min(a,4.5);if(i<0||i>2.4)continue;let s=Q(e*41+t*97)*Math.PI*2,c=i*(.6+Q(e*13+t)*2.4)*(1/(1+i*.4)),l=r.x+Math.cos(s)*c*.6,u=o+(Q(e*17)-.35)*c*.5,d=r.z+.35+Math.abs(Math.sin(s))*c*.8,f=ou(i/1.3),p=Y(.85,1,f),m=Y(.1,.85,f),h=Y(.12,.92,f),g=Y(.045,.065,f)*(e%3==0?1.35:1);n.add(l,u,d,g,p,m,h)}}}rescuerForHit(e){return[24,25,26,27,21][Id.indexOf(e)]??24}},Ud=new P;function Wd(e){return e===4?H.visorCrackTime:(Id.indexOf(e),Math.max(H.visorCrackTime+.25,Ld(e)+1.55))}var Gd=null;function Kd(){return Gd||=Vu(),Gd}function qd(e){return{id:e.id,start:e.start,end:e.end,update:({context:t,time:n})=>{let r=t.world,i=t.view;r.beginFrame(),r.setActiveSet(e.set),e.run(r,n,n-e.start,e.end-e.start>0?(n-e.start)/(e.end-e.start):1),r.endFrame(),i.exposure=e.exposure??(e.set===`space`?1.1:1.15),i.scopeAlpha=+!!e.scope,i.microAlpha=+!!e.micro,i.scopeZoomLabel=e.scopeLabel??`倍率 16×`,i.scopeRangeLabel=e.scopeRange??`5.0 km`,i.titleAlpha=e.title?Z(X(n,.7,1.9))*(1-Z(X(n,4.6,5.55))):0,i.caption=e.caption??``;let a=e.captionStart??e.start+.4,o=e.captionEnd??e.end-.5;i.captionAlpha=e.caption?Z(X(n,a,a+.6))*(1-Z(X(n,o-.5,o))):0,i.fadeBlack=n>=H.fadeOutStart?Z(X(n,H.fadeOutStart,H.fadeBlack)):0,i.endAlpha=n>=348.8?Z(X(n,348.8,350.1)):0,e.viewMod&&e.viewMod(i,n)}}}function Jd(e,t,n,r,i,a,o,s,c){let l=o-r,u=s-i,d=c-a,f=e-r,p=t-i,m=n-a,h=l*l+u*u+d*d||1e-6,g=Math.max(0,Math.min(1,(f*l+p*u+m*d)/h)),_=e-(r+l*g),v=t-(i+u*g),y=n-(a+d*g);return Math.sqrt(_*_+v*v+y*y)}function Yd(e,t,n,r,i=.003,a=0,o=0){let s=new P(0,2,0).clone().sub(t).normalize(),c=new P(0,1,0),l=new P().crossVectors(s,c).normalize(),u=new P().crossVectors(l,s).normalize(),d=[[0,0]];for(let e of[.12,.24,.38,.55])for(let t=0;t<8;t++){let n=t/8*Math.PI*2;d.push([Math.cos(n)*e,Math.sin(n)*e*.8+.12])}let f=[];for(let n of e.delegates){if(!n.figure.root.visible)continue;let e=n.figure.parts.torso.getWorldPosition(new P);e.distanceTo(t)>.3&&f.push(e)}let p=null,m=-1/0;for(let[e,r]of d.slice(0,21)){let i=s.clone().applyAxisAngle(u,e).applyAxisAngle(l,r),a=t.clone().addScaledVector(i,n),o=t.clone().addScaledVector(i,1.4),c=999;for(let e of f){let t=Jd(e.x,e.y+.3,e.z,a.x,a.y,a.z,o.x,o.y,o.z);if(t<c&&(c=t),c<.55)break}let d=Math.min(c,1.6)-Math.hypot(e,r)*1.15;d>m&&(m=d,p=a)}let h=(Math.sin(a*.9)*.6+Math.sin(a*2.3)*.3)*i,g=(Math.cos(a*1.1)*.6+Math.sin(a*2.7)*.25)*i,_=p.clone().sub(t).normalize();_.applyAxisAngle(u,h).applyAxisAngle(l,g);let v=t.clone().addScaledVector(_,n);e.placeCamera([v.x,v.y,v.z],[t.x,t.y,t.z],r,o)}var Xd=.05625;function Zd(e,t,n,r=1){e.visible=!0,e.matrixAutoUpdate=!0,e.position.copy(t),e.quaternion.copy(n),e.scale.setScalar(Xd*r),e.updateMatrix()}var Qd=null;function $d(e){if(!Qd||!Qd.parent){let t=new z,n=new B({color:15331317,roughness:.85}),r=new B({color:10135476,roughness:.6,metalness:.25}),i=new L(new R(4.9,4.8,4.9),n);i.position.set(0,-.2,1.2);let a=new L(new R(5.3,5.3,1.1),r);a.position.set(0,-.2,-1.3),t.add(i,a),t.name=`leftOuterGlove`,e.zbh.figure.anchors.handL.add(t),Qd=t}return Qd}function ef(e,t){e.emitHouseAmbient(t),e.updateHouseMechanisms(t),e.house.microBody.visible=!0}function tf(e){e.house.magnifier.visible=!0,e.house.magnifier.scale.setScalar(.05),e.house.magnifier.position.set(.62,e.house.tableTopY+.018,-1.08),e.house.magnifier.rotation.set(Math.PI/2,0,.5)}function nf(e,t){e.office.drawScreen(t),e.office.holoGroup.rotation.y=t*.22,e.office.holoShipyard.rotation.y=-t*.45,e.office.holoScanRing.position.y=e.office.tableTopY+.06+t*.4%1*1.05,e.office.holoLight.intensity=2.4+Math.sin(t*4.5)*.2}var rf=[-.4,1.18],af=[.38,-1.18];function of(){return[{id:`p01`,start:0,end:5.8,set:`space`,title:!0,exposure:1.05,run(e,t){e.updateSpaceEnvironment(t),e.setZbhSuit(`clear`,`space`),e.zbh.figure.root.position.set(16,-12,-210),e.zbh.figure.root.rotation.set(.42,.25,-.3),Yl(e.zbh.figure,eu(t)),su(e.pistol.group,e.zbh.figure.anchors.handR,new P(0,0,.4)),e.pistol.group.visible=!0,e.updateGunshotFX(t,H.prologueFlashes,.08,!0),e.placeCamera([0,-4,6],[14,-14,-210],34,-4)}},{id:`p02`,start:5.8,end:10,set:`space`,exposure:1,run(e,t){e.updateSpaceEnvironment(t);let n=Sd(t).clone().multiplyScalar(19e3);e.placeCamera([0,0,0],[n.x,n.y,n.z],30+(t-5.8)*-.6,0)}},{id:`b01`,start:10,end:14.5,set:`office`,exposure:1.1,caption:`北京 · 太空军指挥部`,captionStart:10.5,captionEnd:14.2,run(e,t){nf(e,t);let[n,r]=rf,[i,a]=af,o=pu(n,r,i,a),s=pu(i,a,n,r);e.placeZbhGround(n,r,o,Zl(t)),e.chang.figure.root.visible=!0,e.chang.figure.root.position.set(i,0,a),e.chang.figure.root.rotation.set(0,s,0),Yl(e.chang.figure,{neck:[.04,0,0],armR:[-.3,-.1,.08],armL:[-.25,.1,-.08]});let c=Z((t-10)/4.5);e.placeCamera([Y(3.35,2.75,c),Y(2.2,1.98,c),Y(4.15,3.45,c)],[0,1.35,-.4],46)}},{id:`b02`,start:14.5,end:19.1,set:`office`,exposure:1.05,run(e,t){nf(e,t),e.placeZbhGround(rf[0],rf[1],pu(rf[0],rf[1],af[0],af[1]),Zl(t)),e.chang.figure.root.visible=!0,e.chang.figure.root.position.set(af[0],0,af[1]),e.chang.figure.root.rotation.set(0,pu(af[0],af[1],rf[0],rf[1]),0),Yl(e.chang.figure,Zl(t)),e.office.holoGroup.updateMatrixWorld(!0);let n=e.office.holoShipyard.getWorldPosition(new P),r=Z(X(t,14.5,19.1));e.placeCamera([Y(.42,.18,r),1.42,Y(.98,.8,r)],[n.x+.1,n.y+.02,n.z],36)}},{id:`b03`,start:19.1,end:25.8,set:`office`,exposure:1.1,run(e,t){nf(e,t);let[n,r]=rf,[i,a]=af;e.placeZbhGround(n,r,pu(n,r,i,a),Zl(t));let o=du([[19.1,{neck:[.02,.02,0],armR:[-.25,0,.08],armL:[-.3,0,-.08]}],[19.9,{neck:[.03,.04,0],armR:[-.88,-.22,.18],armL:[-.3,0,-.08]}],[23.2,{neck:[-.02,-.02,0],armR:[-.78,-.15,.15],armL:[-.3,0,-.08]}],[25.8,{neck:[0,0,0],armR:[-.45,-.05,.1],armL:[-.28,0,-.08]}]],t);e.chang.figure.root.visible=!0,e.chang.figure.root.position.set(i,0,a),e.chang.figure.root.rotation.set(0,pu(i,a,n,r),0),Yl(e.chang.figure,o);let s=n+.48;e.placeCamera([s,1.66,r+.82],[i+.04,1.56,a],31)}},{id:`b04`,start:25.8,end:31,set:`office`,exposure:1.12,run(e,t){nf(e,t);let[n,r]=rf,[i,a]=af,o=du([[25.8,{neck:[.03,0,0],armR:[-.3,0,.08],armL:[-.3,0,-.08]}],[27.2,{neck:[0,.02,0],armR:[-.82,-.2,.18],armL:[-.35,0,-.08],hips:[.05,0,0]}],[30.4,{neck:[.02,0,0],armR:[-.62,-.1,.12],armL:[-.35,0,-.08]}]],t);e.placeZbhGround(n,r,pu(n,r,i,a),o),e.chang.figure.root.visible=!0,e.chang.figure.root.position.set(i,0,a),e.chang.figure.root.rotation.set(0,pu(i,a,n,r),0),Yl(e.chang.figure,Zl(t));let s=Z(X(t,25.8,31));e.placeCamera([Y(i-1.05,i-.85,s),1.68,Y(a-1.5,a-1.32,s)],[n,1.62,r],28)}},{id:`b05`,start:31,end:35.8,set:`office`,exposure:1.12,run(e,t){nf(e,t);let[n,r]=rf,[i,a]=af,o=t<33.9?{neck:[.02,0,0],armR:[-.68,-.15,.12],armL:[-.35,0,-.08]}:Zl(t);e.placeZbhGround(n,r,pu(n,r,i,a),o);let s=t>34.2?du([[34.2,{neck:[-.05,0,0],armR:[-.4,0,.08],armL:[-.3,0,-.08]}],[35.2,{neck:[.06,0,0],armR:[-.7,-.2,.12],armL:[-.3,0,-.08]}]],t):Zl(t);e.chang.figure.root.visible=!0,e.chang.figure.root.position.set(i,0,a),e.chang.figure.root.rotation.set(0,pu(i,a,n,r),0),Yl(e.chang.figure,s),e.placeCamera([3.1,1.55,.05],[-.05,1.48,.05],32)}},{id:`b06`,start:35.8,end:38.8,set:`office`,exposure:1.12,run(e,t){nf(e,t);let[n,r]=rf,[i,a]=af,o=Math.exp(-(((t-38.45)*5)**2))*.12;e.placeZbhGround(n,r,pu(n,r,i,a),{neck:[.03+o,0,0],armR:[-.3,0,.08],armL:[-.3,0,-.08]}),e.chang.figure.root.visible=!0,e.chang.figure.root.position.set(i,0,a),e.chang.figure.root.rotation.set(0,pu(i,a,n,r),0),Yl(e.chang.figure,Zl(t)),e.placeCamera([-1.55,1.64,-2.45],[n+.05,1.58,r],30)}},{id:`h01`,start:38.8,end:41.6,set:`hutong`,exposure:1.15,caption:`北京 · 胡同深处`,captionStart:38.9,captionEnd:41.5,run(e,t){let n=X(t,38.8,41.6),[r,i]=fu([[.2,2.2],[.9,-.4],[1.7,-2.1]],n),[a,o]=fu([[.2,2.2],[.9,-.4],[1.7,-2.1]],Math.min(1,n+.04)),s=n<.92?pu(r,i,a,o):Math.PI/2,c=Xl(Ql(t,1.25),Zl(t),Z(X(n,.75,1)));e.placeZbhGround(r,i,s,c),e.house.leftDoorPivot.rotation.y=0,e.house.rightDoorPivot.rotation.y=0,e.house.doorWarmLight.intensity=.3;let l=Z(n);e.placeCamera([Y(-1.5,-1.7,l),1.66,Y(5.4,3.7,l)],[r+.5,1.35,i-.5],40)}},{id:`h02`,start:41.6,end:44,set:`hutong`,exposure:1.15,run(e,t){let n=Y(1.85,2.28,Z(X(t,41.6,42.3))),r=Y(-2.3,-2.5,Z(X(t,41.6,42.3))),i=t>43.4?-Z(X(t,43.4,44))*.35:0,a=e=>{let n=t-e;return n>0&&n<.25?Math.exp(-n*20)*Math.sin(n*45)*.16:0},o=a(42.4)+a(42.72),s={neck:[.05,0,0],armR:[t<42.2?-.5-Z(X(t,42.2,42.38))*.85:-1.35+o,-.1,.06],armL:[-.15,0,-.08],legR:[t>43.4?-.25:0,0,0]};e.placeZbhGround(n+i*.5,r,Math.PI/2,s);let c=Z(X(t,H.doorOpens,H.doorOpens+1.2));e.house.leftDoorPivot.rotation.y=c*1.45,e.house.rightDoorPivot.rotation.y=-c*1.45,e.house.doorWarmLight.intensity=.5+c*18,e.placeCamera([.35,1.58,-.35],[2.55,1.38,-2.5],36,-2)}},{id:`c01`,start:44,end:47.5,set:`house`,caption:`四合院 · 陨石收藏者之家`,captionStart:44.3,captionEnd:47.3,run(e,t){ef(e,t),Z(X(t,44.3,46.2));let n=du([[44,{neck:[.38,.1,0],hips:[.32,0,0],armR:[-1.15,-.1,.08],armL:[-.5,0,-.1]}],[45.5,{neck:[.18,0,0],hips:[.1,0,0],armR:[-.8,-.05,.08],armL:[-.3,0,-.1]}],[46.6,{neck:[.04,0,0],hips:[0,0,0],armR:[-.4,-.2,.15],armL:[-.25,0,-.1]}]],t);e.placeCollector(.2,-2.42,0,n,`normal`),t<46.3?(e.house.magnifier.visible=!0,e.house.magnifier.scale.setScalar(1),e.collector.figure.root.updateMatrixWorld(!0),su(e.house.magnifier,e.collector.figure.anchors.handR,new P(0,.6,2.4),new gn(.4,0,0))):tf(e);let r=X(t,44,46.8),[i,a]=fu([[.1,3.6],[.35,1.4],[.45,-.22]],r),o=Xl(Ql(t,1.2),Zl(t),Z(X(r,.8,1)));e.placeZbhGround(i,a,Math.PI+.06,o);let s=Z(X(t,44,47.5));e.placeCamera([Y(1.85,1.45,s),Y(2.15,1.92,s),Y(3.75,2.95,s)],[.12,1.25,-1.6],44)}},{id:`c02`,start:47.5,end:52.9,set:`house`,run(e,t){ef(e,t);let n=1-Z(X(t,49,49.9)),r={neck:[.22*n+.02,-.08*(1-n),0],hips:[.06*n,0,0],armR:[-.78-.25*n,-.35*n,.12],armL:[-.6*n,.2*n,-.12]};e.placeCollector(.2,-2.42,0,r,`normal`),tf(e),e.placeZbhGround(.45,-.22,Math.PI,{neck:[.05,.05,0],armR:[-.3,0,.08],armL:[-.3,0,-.08]}),e.placeCamera([-.55,1.62,.95],[.2,1.5,-2.35],29)}},{id:`c03`,start:52.9,end:55.9,set:`house`,run(e,t){ef(e,t),e.placeCollector(.2,-2.42,0,{neck:[.06,-.1,0],armR:[-.35,0,.1],armL:[-.28,0,-.1]});let n=Math.exp(-(((t-54.1)*5.5)**2))*.15;e.placeZbhGround(.45,-.22,Math.PI,{neck:[.04+n,.08,0],armR:[-.32,0,.08],armL:[-.28,0,-.08]}),tf(e),e.placeCamera([.82,1.62,-3.35],[.45,1.56,-.22],27)}},{id:`c04`,start:55.9,end:61.2,set:`house`,run(e,t){ef(e,t);let n=Math.sin((t-56.4)*6)*.06*(t>56.4&&t<58.2),r=du([[55.9,{neck:[-.04,0,0],armR:[-.5,-.2,.12],armL:[-.3,0,-.1]}],[56.6,{neck:[-.05,.08,0],armR:[-1.28,-.35,-.25],armL:[-.32,0,-.1],hips:[0,0,-.03]}],[60.2,{neck:[0,.05,0],armR:[-1.1,-.25,-.2],armL:[-.35,0,-.1]}]],t);r.armR[0]+=n,e.placeCollector(.2,-2.42,0,r,`normal`),e.placeZbhGround(.45,-.22,Math.PI,{neck:[.03,-.05,0],armR:[-.3,0,.08],armL:[-.3,0,-.08]},`smile`),tf(e),e.placeCamera([-.65,1.6,-.55],[.2,1.52,-2.38],27)}},{id:`c05`,start:61.2,end:65.6,set:`house`,run(e,t){ef(e,t);let n={neck:[.18,.08,0],armR:[-1.12+Math.sin(t*1.4)*.05,-.2,.1],armL:[-.75,.2,-.12]};e.placeCollector(.2,-2.42,.12,n,`normal`),e.placeZbhGround(.45,-.22,Math.PI,{neck:[.12,-.05,0],armR:[-.4,0,.08],armL:[-.35,0,-.08]}),e.house.handStone.visible=!0,e.collector.figure.root.updateMatrixWorld(!0);let r=e.collector.figure.anchors.handR.getWorldPosition(new P);e.house.handStone.position.set(r.x+.03,r.y+.05,r.z+.06),e.house.handStone.rotation.set(.3,t*.45,.2),tf(e),e.placeCamera([-1.45,1.48,-.2],[.15,1.42,-2.1],33)}},{id:`c06`,start:65.6,end:69.2,set:`house`,run(e,t){ef(e,t),e.placeCollector(.2,-2.42,.1,{neck:[.22,0,0],armR:[-1.15,-.12,.1],armL:[-.8,.2,-.1]}),e.placeZbhGround(.45,-.22,Math.PI,Zl(t)),e.house.handStone.visible=!0,e.collector.figure.root.updateMatrixWorld(!0);let n=e.collector.figure.anchors.handR.getWorldPosition(new P),r=new P(n.x+.02,n.y+.055,n.z+.06);e.house.handStone.position.copy(r),e.house.handStone.rotation.set(.35,t*.65,.15),e.placeCamera([r.x+.34,r.y+.22,r.z+.44],[r.x,r.y,r.z],28)}},{id:`c07`,start:69.2,end:73.2,set:`house`,run(e,t){ef(e,t),e.placeCollector(.2,-2.42,0,{neck:[.08,0,0],armR:[-.42,0,.1],armL:[-.32,0,-.1]});let n=t<70.8?Math.sin((t-69.3)*11)*.16*(1-X(t,70.1,70.8)):0,r=du([[69.2,{neck:[.06,n,0],armR:[-.35,0,.08],armL:[-.3,0,-.08]}],[69.9,{neck:[.05,n,0],armR:[-1.05,-.18,.12],armL:[-.3,0,-.08]}]],t);e.placeZbhGround(.45,-.22,Math.PI,r,`smile`),t<69.5?e.house.cupA.visible=!0:(e.house.cupA.visible=!1,su(e.teacupHeld,e.zbh.figure.anchors.handR,new P(0,.6,1.2)),e.teacupHeld.visible=!0),e.placeCamera([-.55,1.6,-3.05],[.42,1.56,-.22],29)}},{id:`c08`,start:73.2,end:76.8,set:`house`,run(e,t){ef(e,t),e.placeCollector(.2,-2.42,0,{neck:[.05,0,0],armR:[-.5,0,.1],armL:[-.35,0,-.1]});let n=Z(X(t,73.2,74.1));e.placeZbhGround(.45,-.22,Math.PI,{neck:[-.06,.04,0],armR:[-Y(1.08,1.32,n),-.16,.1],armL:[-.3,0,-.08]},`smile`),e.house.cupA.visible=!1,su(e.teacupHeld,e.zbh.figure.anchors.handR,new P(0,.6,1.2)),e.teacupHeld.visible=!0,e.placeCamera([1.45,1.52,-1.85],[.45,1.6,-.35],26)}},{id:`c09`,start:76.8,end:83.2,set:`house`,run(e,t){ef(e,t);let n=t<79.2?Math.sin(t*16)*.05*(1-X(t,77.5,79.2)):0,r=Math.sin(t*5)*.05*(t>80.4),i={neck:[-.16+n*2,-.05,n],hips:[-.05,0,0],armR:[-1.22+r,.15,.05],armL:[-.55,.2,-.22]};e.placeCollector(.2,-2.42,.05,i,t<80.2?`laugh`:`normal`),e.placeZbhGround(.45,-.22,Math.PI-.08,{neck:[-.04,-.08,-.04],armR:[-.48,.15,.1],armL:[-.35,0,-.1]},`smile`),e.house.cupA.visible=!0;let a=Z(X(t,76.8,83.2));e.placeCamera([Y(2.15,1.85,a),1.52,Y(-.75,-1.05,a)],[.32,1.5,-1.45],35)}},{id:`c10`,start:83.2,end:87.5,set:`house`,run(e,t){ef(e,t);let n=X(t,83.2,84.05),[r,i]=fu([[.2,-2.42],[-.85,-2.85],[-1.48,-3.58]],n),a=n<1?pu(.2,-2.42,-1.85,-4.4):pu(r,i,-1.85,-4.4),o=n<1?Ql(t,1.2):du([[84,{neck:[.08,0,0],armR:[-1.05,.1,.05],armL:[-.35,0,-.1]}],[85,{neck:[.12,0,0],armR:[-1.15,.1,.05],armL:[-.6,.2,-.1]}],[86.2,{neck:[.2,0,0],armR:[-1.05,-.1,.1],armL:[-.95,.1,-.15]}]],t);e.placeCollector(r,i,a,o,`normal`),e.marsStone.visible=!0,e.marsStone.scale.setScalar(1);let s=new P(-1.85,1.18,-4.35);if(t<85.55)e.marsStone.position.copy(s);else if(t<86.85){let n=Z(X(t,85.55,86.85)),r=e.collector.figure.anchors.handR.getWorldPosition(new P);e.marsStone.position.copy(s).lerp(r.add(new P(0,.05,.06)),n)}else{let n=e.house.scopeCamTarget,r=e.collector.figure.anchors.handR.getWorldPosition(new P).add(new P(0,.05,.05)),i=Z(X(t,86.85,87.45));e.marsStone.position.copy(r).lerp(new P(n.x+.025,n.y+.012,n.z+.02),i),e.marsStone.scale.setScalar(Y(1,.42,i))}let c=Z(X(t,86,87.5)),l=new P(-2.05,1.58,-2.5),u=new P(-.15,1.66,-.25),d=new P(-1.85,1.32,-4.4),f=new P(-.72,.95,-1.52),p=l.lerp(u,c),m=d.lerp(f,c);e.placeCamera([p.x,p.y,p.z],[m.x,m.y,m.z],34)}},{id:`c11`,start:87.5,end:91.5,set:`house`,micro:!0,exposure:1.2,run(e,t){ef(e,t),e.placeCollector(-.72,-2.12,0,{neck:[.45,0,0],hips:[.2,0,0],armR:[-.85,0,.05],armL:[-.7,0,-.08]}),e.placeZbhGround(.45,-.22,Math.PI,Zl(t)),e.house.microBody.visible=!1;let n=e.house.scopeCamTarget;e.marsStone.visible=!0,e.marsStone.position.set(n.x+.032,n.y+.009,n.z+.03),e.marsStone.scale.setScalar(.36);let r=Math.sin((t-87.5)*1.4)*.004;e.placeCamera([n.x+r,n.y+.29,n.z+.02],[n.x,n.y,n.z],34)}},{id:`c12`,start:91.5,end:94.2,set:`house`,run(e,t){ef(e,t);let n=Z(X(t,92.6,93.4));e.placeCollector(-.72,-2.12,.35,{neck:[Y(.48,.06,n),Y(.05,-.3,n),0],hips:[Y(.24,.05,n),0,0],armR:[-.82,.05,.05],armL:[-.65,-.05,-.08]},`normal`),e.placeZbhGround(.45,-.22,Math.PI+.12,{neck:[.2,-.1,0],armR:[-.35,0,.08],armL:[-.3,0,-.08]}),e.marsStone.visible=!0;let r=e.house.scopeCamTarget;e.marsStone.position.set(r.x+.032,r.y+.009,r.z+.03),e.marsStone.scale.setScalar(.36),e.placeCamera([.45,1.62,-.65],[-.72,1.35,-2.05],28)}},{id:`c13`,start:94.2,end:99.6,set:`house`,run(e,t){ef(e,t);let n=Math.sin(t*1.8)*.03;e.placeCollector(.18,-2.38,.05,{neck:[-.05+n,.08,0],armR:[-1.08,-.25,.18],armL:[-1.02,.3,-.2],hips:[-.03,0,0]},`proud`),e.marsStone.visible=!0,e.collector.figure.root.updateMatrixWorld(!0);let r=e.collector.figure.anchors.handR.getWorldPosition(new P);e.marsStone.position.set(r.x+.04,r.y+.05,r.z+.03),e.marsStone.scale.setScalar(.8),e.placeZbhGround(.45,-.22,Math.PI-.08,{neck:[.05,0,0],armR:[-.32,0,.08],armL:[-.3,0,-.08]});let i=Z(X(t,94.2,99.6));e.placeCamera([Y(1.65,1.42,i),1.62,Y(-.6,-.85,i)],[.2,1.48,-2.32],28)}},{id:`c14`,start:99.6,end:105.3,set:`house`,run(e,t){ef(e,t);let n=Math.sin(X(t,100,104.4)*Math.PI)*.5;e.placeZbhGround(.45,-.22,Math.PI,{neck:[.02,.12*Math.sin(X(t,100,104)*Math.PI),0],armR:[-.98,-.4*n+.2,.18],armL:[-.35,0,-.08]}),e.placeCollector(.2,-2.42,0,{neck:[.04,-.06,0],armR:[-.38,0,.1],armL:[-.3,0,-.1]}),e.placeCamera([-1.35,1.66,-3.05],[.42,1.54,-.3],31)}},{id:`c15`,start:105.3,end:110.2,set:`house`,run(e,t){ef(e,t);let n=t<106.5?Z(X(t,105.3,105.8)):t<108.5?1-Z(X(t,107.2,107.9)):1-Z(X(t,108.5,109.3)),r=Y(.2,1.05,Z(X(t,105.3,105.75))*(1-Z(X(t,107,107.6)))),i={neck:[.15*n+.1*(1-n),0,0],hips:[.08,0,0],armR:[-1.15,-.2*n,.08],armL:[-.75,.1,-.12]};e.placeCollector(r,-2.45,Y(.05,-.7,n),i,`normal`),e.house.walnut.visible=t<108,e.house.apple.visible=t>=108,e.house.handStone2.visible=t<105.85,e.house.handStone2.visible&&e.house.handStone2.position.set(.85,e.house.tableTopY+.05,-1.25),e.placeZbhGround(.45,-.22,Math.PI+.1,{neck:[.22,-.05,0],armR:[-.35,0,.08],armL:[-.3,0,-.08]});let a=Z(X(t,105.3,110.2));e.placeCamera([Y(-1.25,-.95,a),Y(1.48,1.38,a),Y(-.55,-.62,a)],[.4,1.05,-1.65],31)}},{id:`c16`,start:110.2,end:116.8,set:`house`,run(e,t){ef(e,t),e.house.threeStones.visible=!0,e.placeCollector(.2,-2.42,0,{neck:[.32,.08,0],hips:[.16,0,0],armR:[-1.08+Math.sin(t*2.2)*.06,.12,.05],armL:[-.45,0,-.12]}),e.placeZbhGround(.45,-.22,Math.PI,{neck:[.28,.03,0],armR:[-.38,0,.08],armL:[-.3,0,-.08]});let n=Z(X(t,110.2,116.8));e.placeCamera([Y(-.24,.08,n),Y(1.36,1.26,n),Y(-.46,-.52,n)],[.18,e.house.tableTopY+.05,-1.14],26)}},{id:`c17`,start:116.8,end:121.6,set:`house`,run(e,t){ef(e,t);let n=t>=120.2;e.placeZbhGround(.45,-.22,Math.PI,{neck:[.14*(t<119.6?1:.2),0,0],armR:[-1.05,-.1,.08],armL:[-.38,0,-.08]}),e.syncPropsToHands({phone:!0});let r=n?{neck:[.18,.1,.05],armR:[-.45,-.2,.15],armL:[-1.65,.45,-.35]}:{neck:[.08,-.04,0],armR:[-.52,0,.1],armL:[-.4,0,-.1]};e.placeCollector(.2,-2.42,0,r,n?`awkward`:`normal`),e.house.threeStones.visible=!0,e.placeCamera([-.95,1.58,-.75],[.25,1.44,-1.9],32)}},{id:`c18`,start:121.6,end:126.5,set:`house`,run(e,t){ef(e,t);let n=Math.sin(t*11)*.025*(t<123.2);e.placeCollector(.2,-2.42,.05,{neck:[.18+n,-.12,.08],hips:[.03,0,0],armR:[-2.12,.62,-.32],armL:[-.32,0,-.1]},`awkward`),e.placeZbhGround(.45,-.22,Math.PI,Zl(t)),e.house.threeStones.visible=!0,e.placeCamera([.95,1.54,-.85],[.18,1.52,-2.4],24)}},{id:`c19`,start:126.5,end:129.2,set:`house`,run(e,t){ef(e,t),e.placeZbhGround(.45,-.22,Math.PI,{neck:[0,0,0],armR:[-.35,0,.08],armL:[-.32,0,-.08]}),e.placeCollector(.2,-2.42,0,{neck:[.12,0,0],armR:[-.4,0,.1],armL:[-1.2,-.3,-.2]},`awkward`),e.house.threeStones.visible=!0,e.placeCamera([.95,1.66,-1.52],[.44,1.66,-.24],22)}},{id:`c20`,start:129.2,end:135.3,set:`house`,exposure:1.1,run(e,t){ef(e,t);let n=t<131.5?Math.sin((t-129.2)*6)*.12:0;e.placeCollector(.2,-2.42,0,{neck:[.05,-.05,0],armL:[-1.05,-.2,-.35+n],armR:[-.45,0,.1]},`normal`);let r=du([[129.2,{neck:[.02,0,0],armR:[-.88,-.15,.2],armL:[-.32,0,-.08]}],[130,{neck:[0,0,0],armR:[-.92,-.12,.22],armL:[-.32,0,-.08]}],[134.8,{neck:[-.02,0,0],armR:[-.72,-.08,.16],armL:[-.32,0,-.08]}]],t);e.placeZbhGround(.45,-.22,Math.PI,r),e.house.threeStones.visible=!0;let i=Z(X(t,129.2,135.3));e.placeCamera([Y(-.62,-.45,i),1.64,Y(-1.48,-1.24,i)],[.42,1.62,-.28],Y(25,21,i))}},{id:`c21`,start:135.3,end:138,set:`house`,run(e,t){ef(e,t),e.house.threeStones.visible=t<135.6;let n=Z(X(t,136.4,137.8));e.placeCollector(.2,-2.42,0,{neck:[.25,0,0],hips:[.1,0,0],armR:[-1.05,-.2+n*.3,.1],armL:[-.95,.25-n*.2,-.1]},`normal`),e.placeZbhGround(.45,-.22,Math.PI,{neck:[.16,0,0],armR:[-.4-n*.45,.1,.1],armL:[-.55-n*.35,-.1,-.1]});let r=new P(.2,e.house.tableTopY+.06,-1.2),i=new P(.35,1.08,-.95),a=r.lerp(i,n);Zd(e.wrapParcel,a,new rt().setFromEuler(new gn(0,.2,0)),1/Xd),e.placeCamera([1.18,1.85,.12],[.18,e.house.tableTopY+.06,-1.12],35)}},...sf(),...uf()].map(qd)}function sf(){let e=[[140.6,145.1],[146.4,149.6],[150.2,151.7],[152.4,153.9],[154.2,155.7],[156,157.5]],t=t=>e.some(([e,n])=>t>=e&&t<=n),n=(n,r)=>{n.workshop.screenDraw(r);let i=r>=138.6&&r<157.6?Y(0,46,ou((r-138.6)/2.2))*(1-Z(X(r,157.4,157.65))):0;n.workshop.chuck.rotation.x=r*i;let a=-1;if(r<140.6)a=-.95;else if(r<145.1)a=Y(-1.02,-.78,X(r,140.6,145.1));else if(r<146.4)a=Y(-.78,-1.02,Z(X(r,145.3,146.3)));else if(r<149.6)a=Y(-1.02,-.78,X(r,146.4,149.6));else{let t=-1.01+Math.max(0,e.slice(2).findIndex(([e,t])=>r>=e-.3&&r<=t+.4))*.048;a=r>=157.5?-.76:t}n.workshop.carriage.position.x=a;let o=t(r),s=r<140.4?.14:o?-.006+Math.sin(r*18)*.0015:.12;n.workshop.crossSlide.position.z=s,n.workshop.spindleSpeedLight.intensity=o?1.8+Math.sin(r*50)*.8:0;let c=0;r>=149.8&&(c=r>=157.4?36:Math.min(36,Math.floor(8+(r-149.8)/7.6*28))),n.workshop.trayCylinders.forEach((e,t)=>{e.visible=t<c}),n.workshop.roughStones.forEach((e,t)=>{e.visible=r<141+t*3.2}),n.workshop.toolInsert.visible=r<159.2,n.workshop.specialToolWorld.visible=!1;let l=n.workshop.chips;if(o){let e=new P(a,1.48,-1.208);for(let t=0;t<48;t++){let n=(r*7.5+t*.137)%1*.7,i=(cf(t,1)-.5)*2.6+.6,a=1.4+cf(t,2)*2.4,o=.8+cf(t,3)*2.4,s=e.x+i*n,c=e.y+a*n-4.9*n*n,u=e.z+o*n;if(c<1)continue;let d=t%5==0,f=d?.009:.016;l.add(s,c,u,f,d?1:.25,d?.75:.25,d?.35:.28,n*4)}}for(let e=0;e<90;e++){if(r<140.6+cf(e,9)*17)continue;let t=a-.2+(cf(e,11)-.5)*.85,n=-1.2+(cf(e,12)-.3)*.7;l.add(t,1.02+e%3*.012,n,.016,.32,.34,.38)}};return[{id:`w01`,start:138,end:140.6,set:`workshop`,exposure:1.1,caption:`太空军研究所 · 模型制作车间`,captionStart:138.2,captionEnd:140.5,run(e,t){n(e,t),e.placeZbhGround(2.55,.05,Math.PI+.25,{neck:[.12,0,0],armR:t<139.4?[-1.15,-.1,.05]:[-.45,0,.08],armL:[-.3,0,-.08]});let r=Z(X(t,138,140.6));e.placeCamera([Y(6.4,5.2,r),Y(3.1,2.6,r),Y(7.2,6,r)],[-.2,1.5,-1.4],40)}},{id:`w02`,start:140.6,end:145.4,set:`workshop`,exposure:1.12,run(e,t){n(e,t),e.placeZbhGround(2.4,-.35,Math.PI+.35,{neck:[.22,-.15,0],armR:[-.5,0,.08],armL:[-.35,0,-.08]});let r=e.workshop.carriage.position.x,i=Z(X(t,140.6,145.4));e.placeCamera([Y(r+.75,r+.55,i),1.78,-1.2+Y(1.55,1.2,i)],[r-.08,1.47,-1.22],27)}},{id:`w03`,start:145.4,end:149.8,set:`workshop`,exposure:1.12,run(e,t){n(e,t),e.placeZbhGround(2.75,.18,Math.PI+.25,{neck:[.2,.1,0],armR:t>146.2&&t<147.2?[-1.25,-.15,.05]:[-.65,0,.08],armL:[-.3,0,-.08]});let r=Z(X(t,145.4,149.8));e.placeCamera([Y(1.55,1.4,r),1.66,Y(.95,.78,r)],[2.62,1.42,-.85],38)}},{id:`w04`,start:149.8,end:154.5,set:`workshop`,exposure:1.12,run(e,t){n(e,t),e.placeZbhGround(2.4,-.35,Math.PI+.3,{neck:[.25,-.2,0],armR:[-.5,0,.08],armL:[-.35,0,-.08]});let r=e.workshop.carriage.position.x,i=Z(X(t,149.8,154.5));e.placeCamera([r+Y(.42,.28,i),1.62,-1.2+.78],[r,1.46,-1.21],23)}},{id:`w05`,start:154.5,end:158.4,set:`workshop`,exposure:1.14,run(e,t){n(e,t),e.placeZbhGround(2.15,1.62,.1,{neck:[.45,0,0],hips:[.2,0,0],armR:t>157.9?[-1.05+Math.sin(t*10)*.1,.1,.1]:[-.85,.05,.08],armL:[-.85,-.1,-.1]});let r=Z(X(t,154.5,158.4));e.placeCamera([2.14,Y(1.52,1.32,r),Y(2.72,2.66,r)],[2.14,.96,2.48],28)}},{id:`w06`,start:158.4,end:160.5,set:`workshop`,exposure:1.12,run(e,t){n(e,t);let r=e.workshop.toolInsert.getWorldPosition(new P);e.placeZbhGround(r.x-.48,r.z+.78,Math.PI+.4,{neck:[.45,.1,0],hips:[.26,0,0],armR:t<159.2?[-1.05,0,.05]:[-1.32,-.15,.05],armL:t>159.45?[-1.3,-.2,.1]:[-.9,0,-.08]}),e.workshop.root.updateMatrixWorld(!0);let i=e.workshop.toolInsert.getWorldPosition(new P);if(e.workshop.specialToolWorld.visible=!0,e.workshop.specialToolWorld.matrixAutoUpdate=!0,t<159.55)e.workshop.specialToolWorld.position.copy(i),e.workshop.specialToolWorld.rotation.set(0,0,0);else{let n=Z(X(t,159.55,160.35));e.zbh.figure.root.updateMatrixWorld(!0);let r=e.zbh.figure.anchors.handR.getWorldPosition(new P).add(new P(0,.06,.05)),a=i.clone().lerp(r,n);e.workshop.specialToolWorld.position.copy(a),e.workshop.specialToolWorld.quaternion.setFromEuler(new gn(0,Math.PI+n,.4*n))}e.workshop.specialToolWorld.scale.setScalar(1);let a=Z(X(t,158.4,160.5));e.placeCamera([i.x+Y(1.15,.95,a),i.y+.55,i.z+Y(1.25,1.05,a)],[i.x-.08,i.y,i.z],33)}}]}function cf(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)}function lf(e,t,n,r,i){if(e.smoke.begin(),i)for(let i=0;i<H.testShots.length;i++){let a=t-H.testShots[i];if(!(a<0||a>9))for(let t=0;t<26;t++){let o=a-t/26*.32;if(o<0)continue;let s=cf(t,i+20)*Math.PI*2,c=(1-Math.exp(-1.6*o))*(.12+cf(t,33)*.5),l=.2+(1-Math.exp(-1.5*o))*1.25,u=n.x+r.x*l+Math.cos(s)*c-o*.05,d=n.y+r.y*l+o*.1+cf(t,41)*.25*Math.min(1,o),f=n.z+r.z*l+Math.sin(s)*c,p=(.035+o*.055)*(o>5.5?Math.max(0,(9-o)/3.5):1),m=.58-Math.min(.25,o*.035);e.smoke.add(u,d,f,p,m,m*.96,m*.9)}}e.smoke.end()}function uf(){let e=(e,t,n=1)=>{let r=e.basement,i=n;t>=H.bulbOff&&(i*=Math.max(0,1-X(t,H.bulbOff,H.bulbOff+.12)));let a=t>175.2&&t<179?Math.sin((t-175.2)*14)*.025*Math.exp(-(t-175.2)*1.4):0;r.cordGroup.rotation.z=a+Math.sin(t*1.2)*.006,r.bulbLight.intensity=18*i,r.bulbBounce.intensity=2.8*i,r.cornerFill.intensity=2.4*i,r.ventBlue.intensity=1.1*(.4+.6*i),r.bulbMesh.material.color.setHex(i>.5?16769192:1184274);let o=0;if(t>=162.5){o=Math.min(36,Math.floor((t-162.5)*9.5));for(let e=0;e<H.pulls.length;e++)t>=H.pulls[e]&&(o=Math.max(o,(e+1)*4))}let s=0;t>=168.2&&(s=t>=170.4?36:Math.min(36,Math.floor((t-168.2)/2.2*36))),r.slots.forEach((e,t)=>{e.tip.visible=t>=o,e.cap.visible=t<s}),r.pileTips.forEach((e,t)=>{e.visible=t<o});let c=Z(X(t,180.2,181))*1.98;r.flapL.rotation.z=c,r.flapR.rotation.z=-c,r.holes.forEach((e,n)=>{e.visible=t>=H.testShots[n]}),r.beefMarks.forEach((e,n)=>{e.visible=t>=H.testShots[n]});let l=0;for(let e of H.testShots){let n=t-e;n>=0&&n<.3&&(l+=Math.exp(-n*22)*.035)}r.bundleGroup.rotation.z=l;let u=new P,d=!1,f=new P(0,0,-1);e.pistol.group.visible&&t>=H.testShots[0]-.01&&(e.pistol.group.updateMatrixWorld(!0),e.pistol.muzzle.getWorldPosition(u),f.set(0,0,1).applyQuaternion(e.pistol.group.quaternion).normalize(),d=u.lengthSq()>.01),lf(r,t,u,f,d);for(let e=0;e<H.testShots.length;e++){let n=t-H.testShots[e];if(n<0||n>1.4)continue;let i=r.bundleWorldPos;for(let t=0;t<14;t++){let a=cf(t,e+71)*Math.PI*2,o=n*(.3+cf(t,72)*.5),s=(1-n/1.4)*.7;r.ventDust.add(i.x+Math.cos(a)*o*.4,i.y+.05+n*.2,i.z+Math.sin(a)*o*.4,.012,s,s,s*.92)}}r.ventDust.end()};return[{id:`d01`,start:160.5,end:162.7,set:`basement`,exposure:1.15,caption:`隐蔽地下室`,captionStart:160.6,captionEnd:162.6,run(t,n){e(t,n),t.placeZbhGround(-.05,-.52,.12,{neck:[.4,0,0],hips:[.22,0,0],armR:[-.88,-.05,.08],armL:[-.8,.05,-.08]}),t.placeCamera([-1.85,1.18,2.05],[.2,.85,-.3],46)}},{id:`d02`,start:162.7,end:166.5,set:`basement`,exposure:1.15,run(t,n){e(t,n),t.placeZbhGround(-.05,-.52,.05,{neck:[.48,0,0],hips:[.28,0,0],armR:[-.95+Math.sin(n*13)*.05,-.15,.05],armL:[-.88,.1,-.05]});let r=0;for(let e=0;e<H.pulls.length;e++)n>=H.pulls[e]&&(r=e);let i=H.pulls[r],a=X(n,i,i+.55),o=Math.min(35,r*4+Math.floor(a*4)),s=t.basement.slots[o].group.position,c=Math.sin(Math.min(1,a*1.4)*Math.PI)*.045;t.basement.pliersProp.position.set(s.x,s.y+.1+c,s.z+.02),t.basement.pliersProp.rotation.set(-.35-a*.25,.2,0),t.placeCamera([.12,1.08,.48],[s.x+.03,.82,s.z],27)}},{id:`d03`,start:166.5,end:170.8,set:`basement`,exposure:1.15,run(t,n){e(t,n),t.placeZbhGround(-.05,-.52,.05,{neck:[.46,0,0],hips:[.25,0,0],armR:[-.92+Math.sin(n*14)*.05,-.1,.06],armL:[-.85,.12,-.06]}),t.basement.pliersProp.visible=!0,t.basement.pliersProp.position.set(-.52,.77,.28),t.basement.pliersProp.rotation.set(0,1.2,0);let r=Math.floor((n-167.8)/2.2*36),i=Math.max(0,Math.min(35,r)),a=t.basement.slots[i].group.position;n>167.8&&n<170.3&&(t.basement.glueBottle.position.set(a.x+.01,a.y+.13+Math.max(0,Math.sin(n*22))*.03,a.z+.02),t.basement.glueBottle.rotation.set(.35,0,.2));let o=Z(X(n,166.5,170.8));t.placeCamera([Y(.36,.22,o),Y(1.12,1.16,o),Y(.55,.62,o)],[Y(-.05,-.05,o),.8,.05],28)}},{id:`d04`,start:170.8,end:174.5,set:`basement`,exposure:1.15,run(t,n){e(t,n);let r=Z(X(n,171,173.6));if(n<173.5)t.pistol.group.visible=!0,Zd(t.pistol.group,new P(.34,.78,.18),new rt().setFromEuler(new gn(0,-.9,Math.PI/2)),1.05),t.placeZbhGround(-.05,-.52,.12,{neck:[.48,0,0],hips:[.26,0,0],armR:[-.92,-.15,.06],armL:[-.95,.12,-.08]}),Zd(t.mags[0],new P(.36-r*.06,.9+(1-r)*.08,.18+r*.04),new rt().setFromEuler(new gn(.3,.5,-1.2)),1.05);else{let e=Z(X(n,173.5,174.4)),r=n>H.slideTest?Math.sin(X(n,H.slideTest,H.slideTest+.42)*Math.PI)*.35:0;t.placeZbhGround(-.05,-.52,.15,{neck:[.28-e*.14,0,0],armR:[-.95-e*.5-r*.4,-.05,.05],armL:[-.95-e*.35-r*.6,.22,-.2]}),t.syncPropsToHands({pistol:!0}),n<H.magInTest&&Zd(t.mags[0],new P(.05,.98,-.2),new rt().setFromEuler(new gn(.3,0,0)),1.1)}t.placeCamera([.82,1.15,.68],[.24,.95,-.1],29)}},{id:`d05`,start:174.5,end:178.3,set:`basement`,exposure:1.15,run(t,n){e(t,n);let r=t.recoilKick(n,H.testShots),i=$l(.1,0);i.armR[0]+=r*.22,i.neck[0]+=r*.06,i.hips=[.06,-.15,0];let a=pu(.2,.3,1.45,-1.75);t.placeZbhGround(.2,.3,a,i),t.syncPropsToHands({pistol:!0}),t.pistol.group.rotateX(-r*.14),t.zbh.figure.root.updateMatrixWorld(!0),t.pistol.group.updateMatrixWorld(!0),t.updateGunshotFX(n,H.testShots,.085,!1);let o=t.pistol.muzzle.getWorldPosition(new P),s=new P(0,0,1).applyQuaternion(t.pistol.group.quaternion).normalize();lf(t.basement,n,o,s,!0),t.placeCamera([2.28,1.42,.95],[1.02,1,-1.05],48+r*2.5)}},{id:`d06`,start:178.3,end:181.3,set:`basement`,exposure:1.15,run(t,n){e(t,n);let r=X(n,178.4,180.8),[i,a]=fu([[.2,-.42],[.75,-.88],[1.05,-1.12]],r),o=pu(i,a,1.45,-1.75),s=Xl(Ql(n,1),Zl(n),Z(X(r,.7,1)));s.armR=[-.75,.15,.08],t.placeZbhGround(i,a,o,s),t.syncPropsToHands({pistol:!0}),t.placeCamera([2.15,1.48,.05],[i+.1,1.32,a-.1],38)}},{id:`d07`,start:181.3,end:185.2,set:`basement`,exposure:1.18,run(t,n){e(t,n);let r=Math.sin((n-H.knifeCut)*8.5)*+(n<H.knifeCut+2.2)*.18;t.placeZbhGround(1.02,-1.1,pu(1.02,-1.1,1.45,-1.75),{neck:[.48,0,0],hips:[.3,0,0],legR:[-.35,0,0],legL:[-.25,0,0],armR:[-1.05+r,-.12,.08],armL:[-.85,.15,-.1]}),t.basement.knifeProp.visible=n<183.4;let i=t.zbh.figure.anchors.handR.getWorldPosition(new P),a=new P(1.45,.78,-1.75),o=i.clone().lerp(a,n<183.4?.62+Math.max(0,r)*.3:.1);t.basement.knifeProp.position.copy(o),t.basement.knifeProp.rotation.set(.95+r,pu(1.02,-1.1,1.45,-1.75),0),t.placeCamera([2.02,1.58,-1.08],[1.44,.74,-1.74],32)}},{id:`d08`,start:185.2,end:187.4,set:`basement`,exposure:1.2,run(t,n){e(t,n);let r=pu(1.02,-1.12,.6,-.2);t.placeZbhGround(1.02,-1.12,r,{neck:[.36,-.12,0],armR:[-Math.PI/2,0,0],armL:[-.3,0,-.08]},`smile`),t.zbh.figure.root.updateMatrixWorld(!0);let i=new Mt().setFromObject(t.zbh.figure.clothing.armR).max.y,a=t.zbh.figure.anchors.handR.getWorldPosition(new P),o=a.x,s=a.z;for(let e=0;e<30;e++){let n=cf(e,91)*Math.PI*2,r=cf(e,92)*.042,a=e%4,c=o+Math.cos(a*1.6)*.018+Math.cos(n)*r,l=s+Math.sin(a*1.6)*.018+Math.sin(n)*r,u=.012+cf(e,93)*.012,d=i+u*.5+e%3*.004+.002,f=.045+cf(e,94)*.065;t.palmGravel.add(c,d,l,u,f,f,f*1.05)}t.placeCamera([o+.08,i+.38,s+.2],[o,i,s],28)}},{id:`d09`,start:187.4,end:189,set:`basement`,exposure:1.12,run(t,n){e(t,n),t.placeZbhGround(.85,-.95,pu(.85,-.95,-1.6,-.5),{neck:[.1,0,0],armR:n<H.bulbOff?[-1.45,.2,.1]:[-.35,0,.08],armL:[-.32,0,-.08]}),t.placeCamera([-1.25,1.52,1.45],[.7,1.35,-.9],36)},viewMod(e,t){t>=H.bulbOff&&(e.fadeBlack=Math.max(e.fadeBlack,Z(X(t,H.bulbOff,H.bulbOff+.25))))}}]}function df(e,t=new P){let n=Math.sin(e*.21)*.25,r=Math.cos(e*.17)*.2;if(t.set(n,.5+r,-4-Math.sin(e*.11)*.3),e>=H.zbhIgnite){let n=.42*(e-H.zbhIgnite)**2.05;t.addScaledVector(Td,n)}return t}function ff(e){let t=df(e),n=new P(60,68,-985).sub(t),r=Math.atan2(n.x,n.z),i=Sd(e),a=Math.atan2(i.x,i.z),o=r,s=-.22,c=Math.sin(e*.31)*.13;if(e>=H.suitSunTurn&&e<H.scopeRaiseSpace){let t=Z(X(e,H.suitSunTurn,H.suitSunTurn+4.5))*(1-.35*Z(X(e,242.8,245)));o=r+(a-r)*t*.62,s=Y(-.22,-.06,t),c=Y(c,.06,t)}else if(e>=H.scopeRaiseSpace&&e<259)s=-.1,c*=.5;else if(e>=259&&e<267.5){let t=Z(X(e,H.sunHandTurn-.2,263.5))*(1-Z(X(e,264.3,265.1)));o=Y(r,a+.45,t*.5),s=Y(-.1,-.04,Z(X(e,259,262))),c*=.4}else if(e>=267.5&&e<H.zbhIgnite){let n=Vd(4,Math.min(e,312.2));o=pu(t.x,t.z,n.x,n.z),s=-.06,c*=.25}else if(e>=H.zbhIgnite){let t=Z(X(e,H.zbhIgnite,H.zbhIgnite+2.2));o=Y(r,Math.atan2(Td.x,Td.z),t),s=Y(-.05,1.2,t),c=Y(c,.04,t)}return[s,o,c]}function pf(e,t){let n=df(t),r=eu(t),i=Vd(t<285.4?4:t<289.05?5:6,t),a=i.y-(n.y+1.45),o=Math.atan2(a,Math.hypot(i.x-n.x,i.z-n.z)),s=-Math.PI/2-o,c={hips:r.hips,neck:[.03,.02,0],armR:[-1.56,.05,.06],armL:[-.75+Math.sin(t)*.05,.1,-.2],legR:r.legR,legL:r.legL,lift:r.lift},l={hips:r.hips,neck:[.1,Math.sin(t*.3)*.1,0],armR:[-.62+Math.sin(t*.5)*.08,0,.26],armL:[-.48+Math.cos(t*.45)*.08,0,-.3],legR:r.legR,legL:r.legL,lift:r.lift};if(t<H.scopeRaiseSpace)return l;if(t<259)return Xl(l,c,Z(X(t,H.scopeRaiseSpace,H.scopeRaiseSpace+1.3)));if(t<266.8)return du([[259,c],[260.2,{neck:[.12,.05,0],armR:[-1.05,.1,.08],armL:[-1.15,-.35,-.1],legR:r.legR,legL:r.legL,lift:r.lift}],[261.2,{neck:[.26,-.18,0],armR:[-1.22,-.08,.08],armL:[-1.35,-.58,-.12],legR:r.legR,legL:r.legL,lift:r.lift}],[262.5,{neck:[.28,-.2,0],armR:[-1.12,-.12,.1],armL:[-1.3,-.52,-.12],legR:r.legR,legL:r.legL,lift:r.lift}],[263.2,{neck:[.3,-.24,0],armR:[-1.02,-.32,.2],armL:[-.85,-.25,-.15],legR:r.legR,legL:r.legL,lift:r.lift}],[264.4,{neck:[.32,-.2,0],armR:[-1.05,-.25,.18],armL:[-.6,0,-.2],legR:r.legR,legL:r.legL,lift:r.lift}],[264.9,{neck:[.22,0,0],armR:[-.42,.18,-.12],armL:[-.55,0,-.2],legR:r.legR,legL:r.legL,lift:r.lift}],[265.5,{neck:[.06,-.06,0],armR:[-1.22,.02,.06],armL:[-1.38,.32,-.1],legR:r.legR,legL:r.legL,lift:r.lift}],[266.2,{neck:[.08,-.05,0],armR:[-1.2,-.05,.06],armL:[-1.35,.22,-.12],legR:r.legR,legL:r.legL,lift:r.lift}],[266.8,{neck:[.05,0,0],armR:[-1.38,-.04,.06],armL:[-1.38,-.26,-.14],legR:r.legR,legL:r.legL,lift:r.lift}]],t);let u={hips:[0,0,0],neck:[-o*.85,.03,0],armR:[s,.02,.05],armL:[-1.32-o*.6,-.24,-.18],legR:r.legR,legL:r.legL,lift:r.lift},d=e.recoilKick(t,H.allSpaceShots);if(u.armR[0]-=d*.11,u.neck[0]-=d*.03,t>=H.mag1Out-.08&&t<=H.mag2In+.15){let e=Math.sin(X(t,H.mag1Out-.08,H.mag2In+.15)*Math.PI);u.armR[0]+=e*.32,u.armL=[-1.05+e*.15,-.15,-.1]}if(t>=H.mag2Out-.05&&t<=H.mag3In+.1){let e=Math.sin(X(t,H.mag2Out-.05,H.mag3In+.1)*Math.PI);u.armR[0]+=e*.28,u.armL=[-1.08,-.16,-.1]}if(t>=H.zbhIgnite){let e={hips:[-.05,0,0],neck:[-.32,0,0],armR:[.18,0,.28],armL:[.28,0,-.28],legR:[.06,0,.05],legL:[-.05,0,-.05],lift:0};return Xl({...r},e,Z(X(t,H.zbhIgnite,H.zbhIgnite+1.8)))}if(t>=292.5){let e=Z(X(t,292.5,295))*(1-.4*Z(X(t,324.5,328)));return Xl(u,{...u,armL:[-1.05,-.18,-.22],neck:[-o*.85+.02,.03,0]},e)}return t<H.scopeMountAim?Xl({neck:[.05,0,0],armR:[-1.38,-.04,.06],armL:[-1.38,-.26,-.14],legR:r.legR,legL:r.legL,lift:r.lift},u,Z(X(t,266.8,H.scopeMountAim))):u}function mf(e,t){e.zbh.figure.root.position.copy(df(t)),e.zbh.figure.root.rotation.set(...ff(t)),Yl(e.zbh.figure,pf(e,t)),e.zbh.figure.root.updateMatrixWorld(!0)}function hf(e,t){e.visible=!0,e.matrixAutoUpdate=!0,t.decompose(e.position,e.quaternion,e.scale),e.updateMatrix()}function gf(e){return new on().copy(e.zbh.figure.anchors.handR.matrixWorld).multiply(new on().makeTranslation(0,0,.45))}function _f(e,t){let n=t===`R`?e.zbh.figure.anchors.handR:e.zbh.figure.anchors.handL;n.updateWorldMatrix(!0,!1);let r=new on().copy(n.matrixWorld).multiply(new on().makeTranslation(0,.35,1.3)),i=new P,a=new rt,o=new P;return r.decompose(i,a,o),{pos:i,quat:a}}function vf(e,t){$d(e).visible=!0,mf(e,H.scopeRelease);let n=_f(e,`R`),r=new rt().setFromEuler(new gn(.3,Math.atan2(jd.x,jd.z),.2));mf(e,H.gloveOff);let i=e.zbh.figure.anchors.handR.getWorldPosition(new P);mf(e,H.drawGun+.6);let a=e.zbh.figure.anchors.hipR.getWorldPosition(new P);mf(e,H.drawGun+.8);let o=e.zbh.figure.anchors.hipR.getWorldPosition(new P);mf(e,H.mag1Out);let s=gf(e).multiply(new on().makeTranslation(0,-1.25,-.1));mf(e,H.mag2Out);let c=gf(e).multiply(new on().makeTranslation(0,-1.25,-.1));mf(e,t);let l=e.zbh.figure.root.scale.x,u=e.recoilKick(t,H.allSpaceShots),d=gf(e).multiply(new on().makeRotationX(-u*.13));e.pistol.group.visible=t>=H.drawGun,e.pistol.group.visible&&hf(e.pistol.group,d),e.pistol.group.updateMatrixWorld(!0);let f=new P(0,-1.25,-.1).applyMatrix4(d),p=new rt().setFromRotationMatrix(d);if(t<H.scopeRaiseSpace){let t=new on().makeTranslation(2.2,18.5,2.8).multiply(new on().makeRotationZ(.35)).multiply(new on().makeRotationX(Math.PI/2));hf(e.scopeGroup,e.zbh.figure.root.matrixWorld.clone().multiply(t))}else if(t<H.scopeRelease)su(e.scopeGroup,e.zbh.figure.anchors.handR,new P(0,.35,1.3)),e.scopeGroup.visible=!0;else if(t<266.8){let i=new P(.05,.035,-.022),a=e=>n.pos.clone().addScaledVector(i,e-H.scopeRelease).add(new P(0,.03*(e-H.scopeRelease),0)),o=e=>{let t=e-H.scopeRelease;return r.clone().multiply(new rt().setFromEuler(new gn(t*.25,t*.4,t*.15)))},s=_f(e,`L`),c=l/Xd;if(t<265.8)Zd(e.scopeGroup,a(t),o(t),c);else if(t<266.3){let n=Z(X(t,265.8,266.3));Zd(e.scopeGroup,a(t).lerp(s.pos,n),o(t).slerp(s.quat,n),c)}else{let n=Z(X(t,266.3,266.8)),r=e.pistol.scopeMountPos.clone().applyMatrix4(d),i=new rt().setFromRotationMatrix(d);Zd(e.scopeGroup,s.pos.clone().lerp(r,n),s.quat.clone().slerp(i,n),c)}}else{let t=d.clone().multiply(new on().makeTranslation(e.pistol.scopeMountPos.x,e.pistol.scopeMountPos.y,e.pistol.scopeMountPos.z));hf(e.scopeGroup,t)}if(t<H.gloveOff)su(e.gloveR,e.zbh.figure.anchors.handR),e.gloveR.visible=!0;else{let n=t-H.gloveOff,r=i.clone().add(new P(-.06,.05,.035).multiplyScalar(n)),a=new rt().setFromEuler(new gn(n*.35,n*.5,n*.22));Zd(e.gloveR,r,a,l/Xd)}let m=(t,n)=>new P(5.5+n*2.4,18-n*2,6+n*1.5).applyMatrix4(e.zbh.figure.root.matrixWorld).add(new P(Math.sin(t*.7+n)*.015,Math.cos(t*.6+n)*.015,0));if(t<H.mag1Out)e.mags[0].visible=t>=H.drawGun,e.mags[0].visible&&Zd(e.mags[0],f,p,l/Xd);else{let n=new P,r=new rt,i=new P;s.decompose(n,r,i);let a=t-H.mag1Out;Zd(e.mags[0],n.add(new P(-.09,.08,.04).multiplyScalar(a)),r.multiply(new rt().setFromEuler(new gn(a*.4,a*.3,a*.55))),1)}if(t<H.mag2In){if(t>=H.drawGun){let n=Z(X(t,H.drawGun+.05,H.drawGun+.8)),r=m(t,0),i=a.clone().lerp(r,n),o=new rt().setFromEuler(new gn(.2,t*.2,.3)).slerp(p,X(t,H.mag1Out,H.mag2In));if(t>=H.mag1Out){let n=_f(e,`L`).pos,a=Z(X(t,H.mag1Out,H.mag2In));i=r.clone().lerp(n,Z(X(t,H.mag1Out-.25,H.mag1Out+.3))).lerp(f,a*a)}Zd(e.mags[1],i,o,l/Xd)}}else if(t<H.mag2Out)Zd(e.mags[1],f,p,l/Xd);else{let n=new P,r=new rt,i=new P;c.decompose(n,r,i);let a=t-H.mag2Out;Zd(e.mags[1],n.add(new P(.08,.095,-.05).multiplyScalar(a)),r.multiply(new rt().setFromEuler(new gn(a*.5,-a*.35,a*.4))),1)}if(t<H.mag3In){if(t>=H.drawGun){let n=Z(X(t,H.drawGun+.25,H.drawGun+1)),r=m(t,1),i=o.clone().lerp(r,n),a=new rt().setFromEuler(new gn(.3,-t*.15,-.2)).slerp(p,X(t,H.mag2Out,H.mag3In));if(t>=H.mag2Out){let n=_f(e,`L`).pos,a=Z(X(t,H.mag2Out,H.mag3In));i=r.clone().lerp(n,.6).lerp(f,a*a)}Zd(e.mags[2],i,a,l/Xd)}}else Zd(e.mags[2],f,p,l/Xd);e.zbh.figure.root.updateMatrixWorld(!0),e.pistol.group.updateMatrixWorld(!0),e.scopeGroup.updateMatrixWorld(!0)}function yf(e,t){return e.delegates[t].figure.root.updateMatrixWorld(!0),e.delegates[t].figure.parts.head.getWorldPosition(new P)}function bf(e,t){if(t<H.zbhIgnite)return;let n=e.space.fxGlow;e.zbh.figure.root.updateMatrixWorld(!0);let r=e.zbh.figure.anchors.back.getWorldPosition(new P);new P().crossVectors(Td,new P(0,1,0)).normalize();for(let e=1;e<=34;e++){let r=t-e*.12;if(r<H.zbhIgnite)continue;let i=df(r),a=e/34,o=(1-a)*.65,s=.12+a*.55;n.add(i.x+Math.sin(e*1.7+t)*s,i.y+.15+Math.cos(e*2.3)*s*.6,i.z+Math.cos(e*1.3+t)*s,.22+a*.55,o,o,o*1.05)}if(t<H.zbhIgnite+11)for(let e=0;e<12;e++){let i=e*.26,a=r.clone().addScaledVector(Td,-i-.5),o=(1-e/12)*.75;n.add(a.x+Math.sin(e*3+t*20)*.06,a.y+.18+Math.cos(e*5)*.06,a.z,.16+e*.028,o,o*.96,o*.9)}}function xf(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)}function Sf(e){return e.zbh.figure.parts.head.getWorldPosition(new P)}function Cf(){return[{id:`sp01`,start:189,end:192.5,set:`space`,exposure:1.1,caption:`近地同步轨道 · 距黄河站五公里`,captionStart:189.4,captionEnd:192.4,run(e,t){e.updateSpaceEnvironment(t),e.setZbhSuit(`clear`,`space`),$d(e).visible=!0,vf(e,t);let n=Z(Math.max(0,(t-189)/3.5)),r=df(t);e.placeCamera([r.x-2.2+n*.8,r.y+1.2,r.z+6-n*.5],[-42,82,-1280],42,-4+n*1.5)}},{id:`sp02`,start:192.5,end:197.9,set:`space`,exposure:1.12,run(e,t){e.updateSpaceEnvironment(t),e.setZbhSuit(`clear`,`space`),vf(e,t),e.commuter.figure.root.visible=!0;let n=Math.max(0,Math.min(1,(t-192.5)/(197.9-192.5))),r=Y(-26,64,n),i=Y(2.8,22,n),a=Y(-14,-150,n);e.commuter.figure.root.position.set(r,i,a),e.commuter.figure.root.rotation.set(.65,1.1,-.4),Yl(e.commuter.figure,eu(t));for(let t=1;t<26;t++){let r=n-t*.012;if(r<0)continue;let i=Y(-26,64,r),a=Y(2.8,22,r),o=Y(-14,-150,r),s=(1-t/26)*.55;e.space.fxGlow.add(i,a-.4,o+1.2,.35+t*.03,s,s,s)}e.placeCamera([-4.5,2.4,5.8],[2+n*10,4+n*8,-48-n*26],40,5)}},{id:`sp03`,start:197.9,end:203.3,set:`space`,exposure:1.1,run(e,t){e.updateSpaceEnvironment(t),e.setZbhSuit(`clear`,`space`),vf(e,t);let n=df(t),r=Z((t-197.9)/5.4);e.placeCamera([n.x+2.4-r*.6,n.y-1.2,n.z+4.2-r*.7],[n.x,n.y+1.2,n.z],32,10)}},{id:`sp04`,start:203.3,end:210.3,set:`space`,exposure:1.12,run(e,t){e.updateSpaceEnvironment(t),e.setZbhSuit(`clear`,`space`),vf(e,t);let n=Sf(e),r=new P(0,0,1).applyQuaternion(e.zbh.figure.root.quaternion),i=new P(n.x+r.x*2.1+.7,n.y+.35,n.z+r.z*2.1);e.faceLight.position.copy(i).lerp(n,.35).add(new P(-.4,.4,0)),e.faceLight.intensity=1.5,e.faceLight.color.setHex(16769728),e.placeCamera([i.x,i.y,i.z],[n.x,n.y-.02,n.z],27,-4)}},{id:`sp05`,start:210.3,end:217.9,set:`space`,exposure:1.1,run(e,t){e.updateSpaceEnvironment(t),e.setZbhSuit(`clear`,`space`),vf(e,t);let n=df(t),r=Z((t-210.3)/7.6);e.placeCamera([n.x+2.6,n.y+2.8+r*.4,n.z+6.2],[-680,-300,-900],52,4)}},{id:`sp06`,start:217.9,end:224.3,set:`space`,exposure:1.12,run(e,t){e.updateSpaceEnvironment(t),e.setZbhSuit(`clear`,`space`),vf(e,t);let n=Xl(eu(t),{neck:[-.18,.1,0],armR:[-.45,0,.5],armL:[-.4,0,-.55],legR:[-.25,0,.14],legL:[-.18,0,-.12],lift:0},.65);Yl(e.zbh.figure,n);let r=df(t),i=Y(.4,1.3,Z((t-217.9)/6.4)),a=4.2;e.placeCamera([r.x+Math.sin(i)*a,r.y+1.2,r.z+Math.cos(i)*a],[r.x,r.y+1.15,r.z],33,8)}},{id:`sp07`,start:224.3,end:232.5,set:`space`,exposure:1.12,run(e,t){e.updateSpaceEnvironment(t),e.setZbhSuit(`clear`,`space`),vf(e,t);let n=df(t),r=Z((t-224.3)/8.2);e.placeCamera([n.x-1.7+r*.6,n.y-2.8,n.z+3.1],[n.x+.2,n.y+4.5,n.z-3.2],42,-8)}},{id:`sp08`,start:232.5,end:241.2,set:`space`,exposure:1.14,run(e,t){e.updateSpaceEnvironment(t),e.setZbhSuit(`clear`,`soft`),vf(e,t);let n=Sf(e),r=new P(0,0,1).applyQuaternion(e.zbh.figure.root.quaternion),i=Z((t-232.5)/8.7),a=Sd(t),o=new P(a.x,0,a.z).normalize(),s=r.clone().addScaledVector(o,.65).normalize().multiplyScalar(Y(2.2,1.6,i)),c=n.clone().add(s).add(new P(0,.26,0));e.faceLight.position.copy(c).lerp(n,.4).addScaledVector(o,.3),e.faceLight.intensity=2.1,e.faceLight.color.setHex(16763274),e.placeCamera([c.x,c.y,c.z],[n.x,n.y,n.z],25,-2)}},{id:`sp09`,start:241.2,end:245.5,set:`space`,exposure:1.05,run(e,t){e.updateSpaceEnvironment(t);let n=Sd(t).clone().multiplyScalar(18e3);e.placeCamera([0,0,0],[n.x,n.y,n.z],Y(32,24,Z((t-241.2)/4.3)),0)}},{id:`sg1`,start:245.5,end:248.5,set:`space`,scope:!0,scopeLabel:`倍率 16× · 气闸 A-04`,exposure:1.1,run(e,t){e.updateSpaceEnvironment(t),e.setZbhSuit(`clear`,`space`),vf(e,t),e.updateDelegates(t),Yd(e,new P(0,0,3).applyMatrix4(e.space.hatchGroup.matrixWorld),96,13.5,.004,t)}},{id:`sg2`,start:248.5,end:251.6,set:`space`,scope:!0,scopeLabel:`倍率 24× · 气闸灯`,exposure:1.1,run(e,t){e.updateSpaceEnvironment(t),e.setZbhSuit(`clear`,`space`),vf(e,t),e.updateDelegates(t);let n=new P(8.2,4.6,3.6).applyMatrix4(e.space.hatchGroup.matrixWorld),r=new P(0,1.5,3).applyMatrix4(e.space.hatchGroup.matrixWorld);Yd(e,n.clone().lerp(r,Z(Math.max(0,(t-249.8)/1.7))),84,Y(13,11,Z(Math.max(0,(t-248.5)/3.1))),.0028,t)}},{id:`sg3`,start:251.6,end:255.5,set:`space`,scope:!0,scopeLabel:`倍率 12× · 散会合影`,exposure:1.12,run(e,t){e.updateSpaceEnvironment(t),e.setZbhSuit(`clear`,`space`),vf(e,t),e.updateDelegates(t),Yd(e,new P(0,-.5,13+Z((t-251.6)/3.9)*8).applyMatrix4(e.space.hatchGroup.matrixWorld),125,Y(20,25,Z((t-251.6)/3.9)),.0025,t,2)}},{id:`sg4`,start:255.5,end:259,set:`space`,exposure:1.12,run(e,t){e.updateSpaceEnvironment(t),e.setZbhSuit(`clear`,`space`),vf(e,t),e.updateDelegates(t);let n=Vd(5,t),r=new P().crossVectors(jd,new P(0,1,0)).normalize(),i=n.clone().addScaledVector(jd,76).addScaledVector(r,-26).add(new P(0,7.5,0)),a=Vd(12,t).clone().lerp(n,.5).add(new P(0,.6,0));e.placeCamera([i.x,i.y,i.z],[a.x,a.y,a.z],42,-3)}},{id:`pr1`,start:259,end:261.2,set:`space`,exposure:1.14,run(e,t){e.updateSpaceEnvironment(t),e.setZbhSuit(`clear`,`space`),vf(e,t);let n=df(t);e.placeCamera([n.x-1.9,n.y+1.8,n.z+2.6],[n.x,n.y+1.45,n.z],29,5)}},{id:`pr2`,start:261.2,end:263,set:`space`,exposure:1.15,run(e,t){e.updateSpaceEnvironment(t),e.setZbhSuit(`clear`,`space`),vf(e,t);let n=e.zbh.figure.anchors.handR.getWorldPosition(new P),r=e.zbh.figure.anchors.handL.getWorldPosition(new P),i=n.clone().lerp(r,.35),a=e.zbh.figure.root.rotation.y,o=new P(-Math.cos(a),0,Math.sin(a)),s=new P(Math.sin(a),0,Math.cos(a)),c=i.clone().addScaledVector(o,.95).addScaledVector(s,.85).add(new P(0,.65,0));e.placeCamera([c.x,c.y,c.z],[i.x,i.y,i.z],31)}},{id:`pr3`,start:263,end:264.6,set:`space`,exposure:1.15,run(e,t){e.updateSpaceEnvironment(t),e.setZbhSuit(`clear`,`space`),vf(e,t);let n=e.zbh.figure.anchors.handR.getWorldPosition(new P);for(let r=0;r<18;r++){let i=((t-263)*.9+r/18)%1,a=r*2.4,o=.04+i*.12,s=(1-i)*.55;e.space.fxGlow.add(n.x+Math.cos(a)*o,n.y+(xf(r,5)-.3)*.08+i*.03,n.z+Math.sin(a)*o,.01,s,s*1.05,s*1.2)}let r=e.zbh.figure.root.rotation.y,i=new P(-Math.cos(r),0,Math.sin(r)),a=new P(Math.sin(r),0,Math.cos(r)),o=n.clone().addScaledVector(i,.85).addScaledVector(a,.7).add(new P(0,.5,0));e.placeCamera([o.x,o.y,o.z],[n.x,n.y,n.z],31)}},{id:`pr4`,start:264.6,end:267.5,set:`space`,exposure:1.14,run(e,t){e.updateSpaceEnvironment(t),e.setZbhSuit(`clear`,`space`),vf(e,t);let n=df(t),r=t<265.5?new P(n.x-.3,n.y+1,n.z+.1):n.clone().add(new P(0,1.45,0));e.placeCamera([r.x+1.85,r.y+.38,r.z+2.05],[r.x,r.y,r.z],30,-4)}},{id:`pr5`,start:267.5,end:275.8,set:`space`,scope:!0,scopeLabel:`倍率 32× · 目标锁定`,scopeRange:`5.0 km`,exposure:1.1,run(e,t){e.updateSpaceEnvironment(t),e.setZbhSuit(`mirror`,`cold`),vf(e,t),e.updateDelegates(t);let n=yf(e,4),r=yf(e,5),i=n.clone().lerp(r,.45).add(new P(2.2,-1.5,0)),a=Z(Math.min(1,Math.max(0,(t-267.5)/2.7)));Yd(e,i.lerp(n,a),95,Y(16,6.8,Z(Math.min(1,Math.max(0,(t-267.5)/4)))),.0014*(1-.75*Math.min(1,Math.max(0,(t-269)/2.5))),t)}},{id:`pr6a`,start:275.8,end:279,set:`space`,exposure:1.08,run(e,t){e.updateSpaceEnvironment(t),e.setZbhSuit(`mirror`,`cold`),vf(e,t);let n=df(t),r=e.zbh.figure.root.rotation.y,i=new P(Math.cos(r),0,-Math.sin(r)),a=new P(Math.sin(r),0,Math.cos(r)),o=new P(n.x,n.y+1.5,n.z),s=o.clone().addScaledVector(i,-1.65).addScaledVector(a,.85);e.placeCamera([s.x,s.y,s.z],[o.x+a.x*.35,o.y+.05,o.z+a.z*.35],27,5)}},{id:`pr6b`,start:279,end:282.5,set:`space`,exposure:1.1,run(e,t){e.updateSpaceEnvironment(t),e.setZbhSuit(`mirror`,`cold`),vf(e,t);let n=e.pistol.group.position,r=new P(0,0,1).applyQuaternion(e.pistol.group.quaternion),i=new P().crossVectors(r,new P(0,1,0)).normalize(),a=n.clone().addScaledVector(i,1.05).addScaledVector(r,.08).add(new P(0,.14,0)),o=n.clone().add(new P(0,.02,0)).addScaledVector(r,.05);e.placeCamera([a.x,a.y,a.z],[o.x,o.y,o.z],30)}},{id:`sh1`,start:282.5,end:285.4,set:`space`,exposure:1.08,run(e,t){e.updateSpaceEnvironment(t),e.setZbhSuit(`mirror`,`cold`),vf(e,t),e.updateGunshotFX(t,H.t1Shots,.075,!0),e.space.fireflySprite.visible=!1;let n=e.recoilKick(t,H.t1Shots),r=df(t),i=e.zbh.figure.root.rotation.y,a=new P(Math.sin(i),0,Math.cos(i)),o=new P(Math.cos(i),0,-Math.sin(i)),s=r.clone().addScaledVector(a,2.2).addScaledVector(o,-2).add(new P(0,1.6,0)),c=r.clone().add(new P(0,1.35,0)).addScaledVector(a,.45);e.placeCamera([s.x,s.y,s.z],[c.x,c.y,c.z],34+n*1.5)}},{id:`sh2`,start:285.4,end:286.8,set:`space`,exposure:1.1,run(e,t){e.updateSpaceEnvironment(t),e.setZbhSuit(`mirror`,`cold`),vf(e,t);let n=e.pistol.group.position,r=new P(0,0,1).applyQuaternion(e.pistol.group.quaternion),i=new P().crossVectors(r,new P(0,1,0)).normalize(),a=df(t),o=i.dot(n.clone().sub(a))>=0?1:-1,s=n.clone().addScaledVector(i,o*1.25).add(new P(0,.32,0)).addScaledVector(r,-.15);e.placeCamera([s.x,s.y,s.z],[n.x-.05,n.y-.04,n.z],31)}},{id:`sh3`,start:286.8,end:289.05,set:`space`,exposure:1.08,run(e,t){e.updateSpaceEnvironment(t),e.setZbhSuit(`mirror`,`cold`),vf(e,t),e.updateGunshotFX(t,H.t2Shots,.075,!0),e.space.fireflySprite.visible=!1;let n=e.recoilKick(t,H.t2Shots),r=df(t),i=e.zbh.figure.root.rotation.y,a=new P(Math.cos(i),0,-Math.sin(i)),o=new P(Math.sin(i),0,Math.cos(i)),s=e.pistol.muzzle.getWorldPosition(new P),c=s.clone().addScaledVector(a,-2.3).addScaledVector(o,-.35).add(new P(0,.12,0)),l=s.clone().lerp(new P(r.x,r.y+1.45,r.z),.55);e.placeCamera([c.x,c.y,c.z],[l.x,l.y,l.z],30+n*.8,-3)}},{id:`sh4`,start:289.05,end:292.5,set:`space`,exposure:1.06,run(e,t){e.updateSpaceEnvironment(t),e.setZbhSuit(`mirror`,`cold`),vf(e,t),e.updateGunshotFX(t,H.t3Shots,.095,!0);let n=df(t),r=Z((t-289.05)/3.45);e.placeCamera([n.x-46+r*3,n.y+10,n.z+92],[n.x,n.y+1.2,n.z-6],11,-2)}},{id:`fl1`,start:292.5,end:297,set:`space`,scope:!0,scopeLabel:`倍率 32× · 弹道飞行中`,scopeRange:`5.0 km`,exposure:1.1,run(e,t){e.updateSpaceEnvironment(t),e.setZbhSuit(`mirror`,`cold`),vf(e,t),e.updateDelegates(t);let n=yf(e,4),r=yf(e,5),i=yf(e,6),a=n.clone().add(r).add(i).multiplyScalar(1/3);for(let n=0;n<30;n++){let r=n*1.7,i=2+n%7*1.4,o=.14+.08*Math.sin(t+n);e.space.fxGlow.add(a.x+Math.cos(r)*i,a.y-1.2+Math.sin(r*2)*1.2,a.z-4-n%5,.45,o,o,o)}Yd(e,a.add(new P(0,-.15,0)),105,12.5,.0012,t)}},{id:`fl2`,start:297,end:301.7,set:`space`,scope:!0,scopeLabel:`倍率 64× · 目标甲`,scopeRange:`5.0 km`,exposure:1.12,run(e,t){e.updateSpaceEnvironment(t),e.setZbhSuit(`mirror`,`cold`),vf(e,t),e.updateDelegates(t);let n=yf(e,4).add(new P(0,-.02,0));Yd(e,n,38,4.2,7e-4,t),e.faceLight.distance=12,e.faceLight.color.setHex(16773346),e.faceLight.position.copy(e.camera.position).lerp(n,.25),e.faceLight.intensity=1}},{id:`fl3`,start:301.7,end:307,set:`space`,scope:!0,scopeLabel:`倍率 48× · 偏移射击`,scopeRange:`5.0 km`,exposure:1.1,run(e,t){e.updateSpaceEnvironment(t),e.setZbhSuit(`mirror`,`cold`),vf(e,t),e.updateDelegates(t);let n=yf(e,4),r=yf(e,3),i=yf(e,7);Yd(e,wf([[301.7,n],[302.9,n.clone().lerp(r,.85)],[304.1,n],[305.1,n.clone().lerp(i,.85)],[306.2,n]],t),68,8.8,8e-4,t)}},{id:`fl4`,start:307,end:312.2,set:`space`,exposure:1.1,run(e,t){e.updateSpaceEnvironment(t),e.setZbhSuit(`mirror`,`cold`),vf(e,t);let n=df(t),r=Vd(5,t),i=r.clone().sub(n).normalize(),a=new P().crossVectors(i,new P(0,1,0)).normalize(),o=n.clone().addScaledVector(i,-3.4).addScaledVector(a,1.1).add(new P(0,1.95,0)),s=Z((t-307)/5.2);e.placeCamera([o.x+s*.3,o.y,o.z],[Y(n.x,r.x,.14),Y(n.y+1.45,r.y,.14),Y(n.z,r.z,.14)],25,2)}},{id:`im1`,start:312.2,end:316.4,set:`space`,scope:!0,scopeLabel:`倍率 24× · 命中观测`,scopeRange:`5.0 km`,exposure:1.12,run(e,t){e.updateSpaceEnvironment(t),e.setZbhSuit(`mirror`,`cold`),vf(e,t),e.updateDelegates(t);let n=yf(e,4),r=yf(e,5);Yd(e,n.clone().lerp(r,.5).add(new P(0,-.4,0)),85,14.5,.0014,t)}},{id:`im2`,start:316.4,end:320.4,set:`space`,scope:!0,scopeLabel:`倍率 64× · 面罩破裂`,scopeRange:`5.0 km`,exposure:1.14,run(e,t){e.updateSpaceEnvironment(t),e.setZbhSuit(`mirror`,`cold`),vf(e,t),e.updateDelegates(t);let n=yf(e,4);Yd(e,n,25,7.5,.001,t),e.faceLight.distance=12,e.faceLight.color.setHex(16772832),e.faceLight.position.copy(e.camera.position).lerp(n,.2),e.faceLight.intensity=.7}},{id:`im3`,start:320.4,end:323.8,set:`space`,scope:!0,scopeLabel:`倍率 64× · 读唇`,scopeRange:`5.0 km`,exposure:1.15,run(e,t){e.updateSpaceEnvironment(t),e.setZbhSuit(`mirror`,`cold`),vf(e,t),e.updateDelegates(t);let n=yf(e,2).add(new P(0,-.03,0));Yd(e,n,11.5,5.4,5e-4,t),e.faceLight.distance=12,e.faceLight.color.setHex(16773606),e.faceLight.position.copy(e.camera.position).lerp(n,.3),e.faceLight.intensity=.85}},{id:`im4`,start:323.8,end:328.5,set:`space`,exposure:1.12,run(e,t){e.updateSpaceEnvironment(t),e.setZbhSuit(`mirror`,`cold`),vf(e,t),e.updateDelegates(t);let n=Vd(5,t),r=new P(0,0,8).applyMatrix4(e.space.hatchGroup.matrixWorld),i=Z((t-323.8)/4.7),a=new P().crossVectors(jd,new P(0,1,0)).normalize(),o=n.clone().addScaledVector(jd,Y(58,48,i)).addScaledVector(a,-16).add(new P(0,8,0)),s=n.clone().lerp(r,.42);e.placeCamera([o.x,o.y,o.z],[s.x,s.y,s.z],42,-3)}},{id:`e01`,start:328.5,end:337.5,set:`space`,exposure:1.14,run(e,t){e.updateSpaceEnvironment(t),e.setZbhSuit(`clear`,`soft`),vf(e,t),bf(e,t),e.zbh.figure.root.updateMatrixWorld(!0);let n=e.zbh.figure.parts.torso.getWorldPosition(new P).lerp(Sf(e),.45),r=Td,i=new P().crossVectors(r,new P(0,1,0)).normalize(),a=Z((t-328.5)/9),o=n.clone().addScaledVector(i,Y(3.4,2.7,a)).addScaledVector(r,-.2).add(new P(0,1.15,0));e.faceLight.position.copy(o).lerp(n,.35),e.faceLight.intensity=1.2,e.faceLight.color.setHex(16768176),e.placeCamera([o.x,o.y,o.z],[n.x,n.y,n.z],34,-5)}},{id:`e02`,start:337.5,end:346.2,set:`space`,exposure:1.1,run(e,t){e.updateSpaceEnvironment(t),e.setZbhSuit(`clear`,`soft`),vf(e,t),bf(e,t);let n=df(t),r=Z((t-337.5)/8.7),i=Y(18,55,r),a=new P().crossVectors(Td,new P(0,1,0)).normalize(),o=n.clone().addScaledVector(a,-i).add(new P(0,-i*.12,0)),s=n.clone().addScaledVector(Td,12).lerp(new P(60,68,-985),.18);e.placeCamera([o.x,o.y,o.z],[s.x,s.y,s.z],Y(38,30,r),-3),e.space.base1Beacon.scale.setScalar(85)}},{id:`e03`,start:346.2,end:352,set:`space`,exposure:1.05,run(e,t){e.updateSpaceEnvironment(t),e.setZbhSuit(`clear`,`soft`),vf(e,t),bf(e,t);let n=df(t);e.placeCamera([n.x-60,n.y-8,n.z+80],[0,80,-1150],40,0),e.space.base1Beacon.scale.setScalar(90)}}].map(qd)}function wf(e,t){if(t<=e[0][0])return e[0][1].clone();for(let n=0;n<e.length-1;n++){let[r,i]=e[n],[a,o]=e[n+1];if(t>=r&&t<=a)return i.clone().lerp(o,Z((t-r)/(a-r)))}return e[e.length-1][1].clone()}var Tf=class{root;titleBox;capBox;scopeSvg;scopeZoomText;scopeRangeText;microSvg;fadeDiv;endDiv;w=1280;h=720;constructor(e){this.root=document.createElement(`div`),this.root.className=`meteor-overlay-root`,this.root.innerHTML=`
      <style>
        .meteor-overlay-root { position: absolute; inset: 0; z-index: 12; pointer-events: none; overflow: hidden;
          font-family: "Noto Serif CJK SC", "Songti SC", "SimSun", Georgia, serif; }
        .mt-title { position: absolute; left: 50%; top: 37%; transform: translate(-50%, -50%);
          text-align: center; color: #f2ede2; opacity: 0; }
        .mt-title-main { font-size: clamp(44px, 6.8vw, 96px); font-weight: 600; letter-spacing: 0.38em;
          text-indent: 0.38em; text-shadow: 0 4px 32px rgba(0,0,0,0.9); }
        .mt-title-rule { width: 180px; height: 1px; margin: 18px auto 14px; background: linear-gradient(90deg, transparent, #d8b16a, transparent); }
        .mt-title-sub { font-size: clamp(12px, 1.15vw, 17px); letter-spacing: 0.52em; text-indent: 0.52em; color: #d8cbb0; opacity: 0.85; }
        .mt-caption { position: absolute; left: 3.6vw; top: 4.6vh; padding-left: 12px; border-left: 3px solid #d6ab5d;
          color: rgba(238,234,224,0.9); font-size: clamp(13px, 1.2vw, 19px); letter-spacing: 0.14em;
          text-shadow: 0 2px 8px rgba(0,0,0,0.9); opacity: 0; font-family: "Noto Sans CJK SC", system-ui, sans-serif; }
        .mt-fade { position: absolute; inset: 0; background: #000; opacity: 0; }
        .mt-end { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center;
          color: #e9e3d6; opacity: 0; text-align: center; }
        .mt-end-title { font-size: clamp(28px, 3.4vw, 48px); letter-spacing: 0.42em; text-indent: 0.42em; margin-bottom: 22px; }
        .mt-end-line { font-size: clamp(12px, 1.1vw, 16px); color: #b8b0a0; letter-spacing: 0.18em; margin-top: 8px;
          font-family: "Noto Sans CJK SC", system-ui, sans-serif; }
      </style>
      <div class="mt-fade"></div>
      <div class="mt-title">
        <div class="mt-title-main">陨石雨</div>
        <div class="mt-title-rule"></div>
        <div class="mt-title-sub">据刘慈欣《三体II：黑暗森林》改编</div>
      </div>
      <div class="mt-caption"></div>
      <div class="mt-end">
        <div class="mt-end-title">陨石雨</div>
        <div class="mt-end-line">原著 刘慈欣《三体II：黑暗森林》</div>
        <div class="mt-end-line">全部画面与声音由程序实时生成</div>
      </div>`,e.appendChild(this.root),this.fadeDiv=this.root.querySelector(`.mt-fade`),this.titleBox=this.root.querySelector(`.mt-title`),this.capBox=this.root.querySelector(`.mt-caption`),this.endDiv=this.root.querySelector(`.mt-end`),this.scopeSvg=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`),this.scopeSvg.setAttribute(`style`,`position:absolute;inset:0;width:100%;height:100%;opacity:0;pointer-events:none`),this.scopeSvg.innerHTML=`
      <path class="sc-mask" fill="#000" fill-rule="evenodd" d="" />
      <circle class="sc-ring" fill="none" stroke="#1d2229" stroke-width="3" />
      <g class="sc-reticle" stroke="#0b0e12" stroke-width="1.3" opacity="0.95">
        <line class="rl-h" x1="0" y1="0" x2="0" y2="0" />
        <line class="rl-v" x1="0" y1="0" x2="0" y2="0" />
        <line class="rl-hl" stroke-width="4" stroke="#0b0e12" x1="0" y1="0" x2="0" y2="0" />
        <line class="rl-hr" stroke-width="4" stroke="#0b0e12" x1="0" y1="0" x2="0" y2="0" />
        <line class="rl-vt" stroke-width="4" stroke="#0b0e12" x1="0" y1="0" x2="0" y2="0" />
        <line class="rl-vb" stroke-width="4" stroke="#0b0e12" x1="0" y1="0" x2="0" y2="0" />
      </g>
      <g class="sc-dots" fill="#0b0e12"></g>
      <g class="sc-text" fill="#9ec4d8" opacity="0.72" font-family="ui-monospace, monospace" font-size="13">
        <text class="sc-zoom" x="0" y="0"></text>
        <text class="sc-range" x="0" y="0"></text>
      </g>`,this.root.appendChild(this.scopeSvg),this.scopeZoomText=this.scopeSvg.querySelector(`.sc-zoom`),this.scopeRangeText=this.scopeSvg.querySelector(`.sc-range`),this.microSvg=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`),this.microSvg.setAttribute(`style`,`position:absolute;inset:0;width:100%;height:100%;opacity:0;pointer-events:none`),this.microSvg.innerHTML=`
      <path class="mc-mask" fill="#020304" fill-rule="evenodd" d="" />
      <circle class="mc-rim" fill="none" stroke="#26303a" stroke-width="5" />
      <g stroke="#1d262e" stroke-width="1" opacity="0.5">
        <line class="mc-h" x1="0" y1="0" x2="0" y2="0" />
        <line class="mc-v" x1="0" y1="0" x2="0" y2="0" />
      </g>
      <text class="mc-label" fill="#d9e6ef" opacity="0.85" font-size="14" font-family="ui-monospace, monospace">400× · 火星无球粒陨石</text>`,this.root.appendChild(this.microSvg)}svgSize(){let e=this.root.parentElement,t=e&&e.clientWidth||window.innerWidth,n=e&&e.clientHeight||window.innerHeight;if(t===this.w&&n===this.h)return;this.w=Math.max(1,t),this.h=Math.max(1,n);let r=`0 0 ${this.w} ${this.h}`;this.scopeSvg.setAttribute(`viewBox`,r),this.microSvg.setAttribute(`viewBox`,r)}update(e){this.svgSize();let{w:t,h:n}=this;if(this.titleBox.style.opacity=e.titleAlpha.toFixed(3),this.titleBox.style.transform=`translate(-50%, calc(-50% - ${((1-e.titleAlpha)*8).toFixed(2)}px))`,this.capBox.textContent=e.caption,this.capBox.style.opacity=e.captionAlpha.toFixed(3),e.scopeAlpha>.005){this.scopeSvg.style.opacity=e.scopeAlpha.toFixed(3);let r=t/2,i=n*.5,a=Math.min(t,n)*.415,o=`M0,0 H${t} V${n} H0 Z M${r+a},${i} A${a},${a} 0 1,0 ${r-a},${i} A${a},${a} 0 1,0 ${r+a},${i} Z`;this.scopeSvg.querySelector(`.sc-mask`).setAttribute(`d`,o);let s=this.scopeSvg.querySelector(`.sc-ring`);s.setAttribute(`cx`,String(r)),s.setAttribute(`cy`,String(i)),s.setAttribute(`r`,String(a));let c=(e,t,n,r,i)=>{let a=this.scopeSvg.querySelector(e);a.setAttribute(`x1`,String(t)),a.setAttribute(`y1`,String(n)),a.setAttribute(`x2`,String(r)),a.setAttribute(`y2`,String(i))},l=a*.72;c(`.rl-h`,r-a,i,r+a,i),c(`.rl-v`,r,i-a,r,i+a),c(`.rl-hl`,r-a,i,r-l,i),c(`.rl-hr`,r+l,i,r+a,i),c(`.rl-vt`,r,i-a,r,i-l),c(`.rl-vb`,r,i+l,r,i+a);let u=this.scopeSvg.querySelector(`.sc-dots`),d=``;for(let e=-5;e<=5;e++){if(e===0)continue;let t=a*.085;for(let[n,a]of[[e*t,0],[0,e*t]]){let e=r+n,t=i+a;Math.hypot(e-r,t-i)<l-8&&(d+=`<circle cx="${e.toFixed(1)}" cy="${t.toFixed(1)}" r="1.6" />`)}}u.innerHTML=d,this.scopeZoomText.setAttribute(`x`,String(r-a*.66)),this.scopeZoomText.setAttribute(`y`,String(i+a*.62)),this.scopeZoomText.textContent=e.scopeZoomLabel,this.scopeRangeText.setAttribute(`x`,String(r+a*.36)),this.scopeRangeText.setAttribute(`y`,String(i+a*.62)),this.scopeRangeText.textContent=e.scopeRangeLabel}else this.scopeSvg.style.opacity=`0`;if(e.microAlpha>.005){this.microSvg.style.opacity=e.microAlpha.toFixed(3);let r=t/2,i=n*.5,a=Math.min(t,n)*.4,o=`M0,0 H${t} V${n} H0 Z M${r+a},${i} A${a},${a} 0 1,0 ${r-a},${i} A${a},${a} 0 1,0 ${r+a},${i} Z`;this.microSvg.querySelector(`.mc-mask`).setAttribute(`d`,o);let s=this.microSvg.querySelector(`.mc-rim`);s.setAttribute(`cx`,String(r)),s.setAttribute(`cy`,String(i)),s.setAttribute(`r`,String(a)),this.microSvg.querySelector(`.mc-label`).setAttribute(`x`,String(r-a*.45)),this.microSvg.querySelector(`.mc-label`).setAttribute(`y`,String(i+a*.82))}else this.microSvg.style.opacity=`0`;this.fadeDiv.style.opacity=e.fadeBlack.toFixed(3),this.endDiv.style.opacity=e.endAlpha.toFixed(3)}};function Ef(e){Xc(ol,352);let t=e.container,n=e.renderer??new Vc({antialias:!0,powerPreference:`high-performance`,logarithmicDepthBuffer:!0});e.renderer||(n.shadowMap.enabled=!0,n.shadowMap.type=2,n.toneMapping=4,n.toneMappingExposure=1.12,n.outputColorSpace=Re);let r=new Xr;r.background=new Qn(66311);let i=new Hr(38,16/9,.04,65e3),a=new Hd(r,i),o={exposure:1.12,titleAlpha:0,caption:``,captionAlpha:0,scopeAlpha:0,scopeZoomLabel:``,scopeRangeLabel:``,microAlpha:0,fadeBlack:0,endAlpha:0},s={world:a,view:o},c=new Tf(t),l=[...of(),...Cf()];if(l[0].start!==0||Math.abs(l[l.length-1].end-352)>1e-6)throw Error(`Shot table must cover 0..DURATION exactly`);for(let e=1;e<l.length;e++)if(Math.abs(l[e].start-l[e-1].end)>1e-4)throw Error(`Gap or overlap between shots ${l[e-1].id} and ${l[e].id}`);let u=new Zc({duration:352,context:s,shots:l,cues:[...ol,...Dl],loop:!1}),d=new Wc(u);Nl(d),u.addTypedEventListener(`frame`,({detail:e})=>{n.toneMappingExposure=s.view.exposure,c.update(s.view)});let f=new Qc({player:u,renderer:n,scene:r,camera:i,container:t,maxPixelRatio:2}),p=tl({player:u,audio:d,container:e.controlsContainer??t,showFullscreen:!0});return u.refresh(),{player:u,audio:d,stage:f,controls:p,renderer:n,scene:r,camera:i,world:a,overlays:c,view:o,voiceCues:ol,soundCues:Dl,destroy(){p.destroy(),f.destroy(!1),d.destroy(),u.destroy(),c.root.remove(),n.dispose?.()}}}var Df=Ef({container:document.getElementById(`stage`)??document.body});window.__meteorFilm=Df;