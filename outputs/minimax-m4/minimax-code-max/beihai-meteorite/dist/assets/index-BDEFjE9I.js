(function(){var e=1e3,t=1001,n=1002,r=1003,i=1006,a=1008,o=1009,s=1014,c=1015,l=1016,u=1023,d=1026,f=1027,p=1028,m=2300,h=2301,g=2302,_=2400,v=2401,y=2402,b=`srgb`,x=`srgb-linear`,S=`linear`,ee=`srgb`,C=7680,w=35044,T=35048,E=2e3,te=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},D=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ne=Math.PI/180,re=180/Math.PI;function ie(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(D[e&255]+D[e>>8&255]+D[e>>16&255]+D[e>>24&255]+`-`+D[t&255]+D[t>>8&255]+`-`+D[t>>16&15|64]+D[t>>24&255]+`-`+D[n&63|128]+D[n>>8&255]+`-`+D[n>>16&255]+D[n>>24&255]+D[r&255]+D[r>>8&255]+D[r>>16&255]+D[r>>24&255]).toLowerCase()}function O(e,t,n){return Math.max(t,Math.min(n,e))}function ae(e,t){return(e%t+t)%t}function oe(e,t,n){return(1-n)*e+n*t}function se(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function k(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var A=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=O(this.x,e.x,t.x),this.y=O(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=O(this.x,e,t),this.y=O(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(O(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(O(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ce=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(o===0){e[t+0]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=m;return}if(u!==m||s!==d||c!==f||l!==p){let e=1-o,t=s*d+c*f+l*p+u*m,n=t>=0?1:-1,r=1-t*t;if(r>2**-52){let i=Math.sqrt(r),a=Math.atan2(i,t*n);e=Math.sin(e*a)/i,o=Math.sin(o*a)/i}let i=o*n;if(s=s*e+d*i,c=c*e+f*i,l=l*e+p*i,u=u*e+m*i,e===1-o){let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:console.warn(`THREE.Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(O(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,i=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+i*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=i,this;let s=1-o*o;if(s<=2**-52){let e=1-t;return this._w=e*a+t*this._w,this._x=e*n+t*this._x,this._y=e*r+t*this._y,this._z=e*i+t*this._z,this.normalize(),this}let c=Math.sqrt(s),l=Math.atan2(c,o),u=Math.sin((1-t)*l)/c,d=Math.sin(t*l)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=i*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class e{constructor(t=0,n=0,r=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=r}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ue.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ue.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=O(this.x,e.x,t.x),this.y=O(this.y,e.y,t.y),this.z=O(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=O(this.x,e,t),this.y=O(this.y,e,t),this.z=O(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(O(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return le.copy(this).projectOnVector(e),this.sub(le)}reflect(e){return this.sub(le.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(O(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},le=new j,ue=new ce,M=class e{constructor(t,n,r,i,a,o,s,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(de.makeScale(e,t)),this}rotate(e){return this.premultiply(de.makeRotation(-e)),this}translate(e,t){return this.premultiply(de.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},de=new M;function fe(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function pe(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function me(){let e=pe(`canvas`);return e.style.display=`block`,e}var he={};function ge(e){e in he||(he[e]=!0,console.warn(e))}function _e(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ve=new M().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ye=new M().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function be(){let e={enabled:!0,workingColorSpace:x,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n?e:(this.spaces[t].transfer===`srgb`&&(e.r=Se(e.r),e.g=Se(e.g),e.b=Se(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Ce(e.r),e.g=Ce(e.g),e.b=Ce(e.b)),e)},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?S:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return ge(`THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return ge(`THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[x]:{primaries:t,whitePoint:r,transfer:S,toXYZ:ve,fromXYZ:ye,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:b},outputColorSpaceConfig:{drawingBufferColorSpace:b}},[b]:{primaries:t,whitePoint:r,transfer:ee,toXYZ:ve,fromXYZ:ye,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:b}}}),e}var xe=be();function Se(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Ce(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var we,Te=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{we===void 0&&(we=pe(`canvas`)),we.width=e.width,we.height=e.height;let t=we.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=we}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=pe(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Se(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Se(t[e]/255)*255):t[e]=Se(t[e]);return{data:t,width:e.width,height:e.height}}return console.warn(`THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},N=0,Ee=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:N++}),this.uuid=ie(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(De(r[t].image)):e.push(De(r[t]))}else e=De(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function De(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Te.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn(`THREE.Texture: Unable to serialize Texture.`),{})}var Oe=0,P=new j,ke=class r extends te{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,s=t,c=t,l=i,d=a,f=u,p=o,m=r.DEFAULT_ANISOTROPY,h=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Oe++}),this.uuid=ie(),this.name=``,this.source=new Ee(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=s,this.wrapT=c,this.magFilter=l,this.minFilter=d,this.anisotropy=m,this.format=f,this.internalFormat=null,this.type=p,this.offset=new A(0,0),this.repeat=new A(1,1),this.center=new A(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new M,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(P).x}get height(){return this.source.getSize(P).y}get depth(){return this.source.getSize(P).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ke.DEFAULT_IMAGE=null,ke.DEFAULT_MAPPING=300,ke.DEFAULT_ANISOTROPY=1;var Ae=class e{constructor(t=0,n=0,r=0,i=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=O(this.x,e.x,t.x),this.y=O(this.y,e.y,t.y),this.z=O(this.z,e.z,t.z),this.w=O(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=O(this.x,e,t),this.y=O(this.y,e,t),this.z=O(this.z,e,t),this.w=O(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(O(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},F=class extends te{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:i,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ae(0,0,e,t),this.scissorTest=!1,this.viewport=new Ae(0,0,e,t);let r=new ke({width:e,height:t,depth:n.depth});this.textures=[];let a=n.count;for(let e=0;e<a;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:i,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Ee(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:`dispose`})}},je=class extends F{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Me=class extends ke{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ne=class extends ke{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Pe=class{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ie.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ie.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ie.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Ie):Ie.fromBufferAttribute(r,t),Ie.applyMatrix4(e.matrixWorld),this.expandByPoint(Ie);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Le.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Le.copy(e.boundingBox)),Le.applyMatrix4(e.matrixWorld),this.union(Le)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ie),Ie.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(We),Ge.subVectors(this.max,We),Re.subVectors(e.a,We),ze.subVectors(e.b,We),Be.subVectors(e.c,We),Ve.subVectors(ze,Re),He.subVectors(Be,ze),Ue.subVectors(Re,Be);let t=[0,-Ve.z,Ve.y,0,-He.z,He.y,0,-Ue.z,Ue.y,Ve.z,0,-Ve.x,He.z,0,-He.x,Ue.z,0,-Ue.x,-Ve.y,Ve.x,0,-He.y,He.x,0,-Ue.y,Ue.x,0];return!Je(t,Re,ze,Be,Ge)||(t=[1,0,0,0,1,0,0,0,1],!Je(t,Re,ze,Be,Ge))?!1:(Ke.crossVectors(Ve,He),t=[Ke.x,Ke.y,Ke.z],Je(t,Re,ze,Be,Ge))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ie).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ie).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fe[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fe[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fe[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fe[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fe[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fe[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fe[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fe[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fe),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Fe=[new j,new j,new j,new j,new j,new j,new j,new j],Ie=new j,Le=new Pe,Re=new j,ze=new j,Be=new j,Ve=new j,He=new j,Ue=new j,We=new j,Ge=new j,Ke=new j,qe=new j;function Je(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){qe.fromArray(e,a);let o=i.x*Math.abs(qe.x)+i.y*Math.abs(qe.y)+i.z*Math.abs(qe.z),s=t.dot(qe),c=n.dot(qe),l=r.dot(qe);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Ye=new Pe,Xe=new j,Ze=new j,Qe=class{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Ye.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xe.subVectors(e,this.center);let t=Xe.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Xe,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ze.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xe.copy(e.center).add(Ze)),this.expandByPoint(Xe.copy(e.center).sub(Ze))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},$e=new j,et=new j,tt=new j,nt=new j,rt=new j,it=new j,at=new j,ot=class{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$e)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$e.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($e.copy(this.origin).addScaledVector(this.direction,t),$e.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){et.copy(e).add(t).multiplyScalar(.5),tt.copy(t).sub(e).normalize(),nt.copy(this.origin).sub(et);let i=e.distanceTo(t)*.5,a=-this.direction.dot(tt),o=nt.dot(this.direction),s=-nt.dot(tt),c=nt.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0)if(u=a*s-o,d=a*o-s,p=i*l,u>=0)if(d>=-p)if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c);else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(et).addScaledVector(tt,d),f}intersectSphere(e,t){$e.subVectors(e.center,this.origin);let n=$e.dot(this.direction),r=$e.dot($e)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,$e)!==null}intersectTriangle(e,t,n,r,i){rt.subVectors(t,e),it.subVectors(n,e),at.crossVectors(rt,it);let a=this.direction.dot(at),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;nt.subVectors(this.origin,e);let s=o*this.direction.dot(it.crossVectors(nt,it));if(s<0)return null;let c=o*this.direction.dot(rt.cross(nt));if(c<0||s+c>a)return null;let l=-o*nt.dot(at);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},st=class e{constructor(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/ct.setFromMatrixColumn(e,0).length(),i=1/ct.setFromMatrixColumn(e,1).length(),a=1/ct.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ut,e,dt)}lookAt(e,t,n){let r=this.elements;return mt.subVectors(e,t),mt.lengthSq()===0&&(mt.z=1),mt.normalize(),ft.crossVectors(n,mt),ft.lengthSq()===0&&(Math.abs(n.z)===1?mt.x+=1e-4:mt.z+=1e-4,mt.normalize(),ft.crossVectors(n,mt)),ft.normalize(),pt.crossVectors(mt,ft),r[0]=ft.x,r[4]=pt.x,r[8]=mt.x,r[1]=ft.y,r[5]=pt.y,r[9]=mt.y,r[2]=ft.z,r[6]=pt.z,r[10]=mt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],ee=r[8],C=r[12],w=r[1],T=r[5],E=r[9],te=r[13],D=r[2],ne=r[6],re=r[10],ie=r[14],O=r[3],ae=r[7],oe=r[11],se=r[15];return i[0]=a*x+o*w+s*D+c*O,i[4]=a*S+o*T+s*ne+c*ae,i[8]=a*ee+o*E+s*re+c*oe,i[12]=a*C+o*te+s*ie+c*se,i[1]=l*x+u*w+d*D+f*O,i[5]=l*S+u*T+d*ne+f*ae,i[9]=l*ee+u*E+d*re+f*oe,i[13]=l*C+u*te+d*ie+f*se,i[2]=p*x+m*w+h*D+g*O,i[6]=p*S+m*T+h*ne+g*ae,i[10]=p*ee+m*E+h*re+g*oe,i[14]=p*C+m*te+h*ie+g*se,i[3]=_*x+v*w+y*D+b*O,i[7]=_*S+v*T+y*ne+b*ae,i[11]=_*ee+v*E+y*re+b*oe,i[15]=_*C+v*te+y*ie+b*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15];return p*(+i*s*u-r*c*u-i*o*d+n*c*d+r*o*f-n*s*f)+m*(+t*s*f-t*c*d+i*a*d-r*a*f+r*c*l-i*s*l)+h*(+t*c*u-t*o*f-i*a*u+n*a*f+i*o*l-n*c*l)+g*(-r*o*l-t*s*u+t*o*d+r*a*u-n*a*d+n*s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=u*h*c-m*d*c+m*s*f-o*h*f-u*s*g+o*d*g,v=p*d*c-l*h*c-p*s*f+a*h*f+l*s*g-a*d*g,y=l*m*c-p*u*c+p*o*f-a*m*f-l*o*g+a*u*g,b=p*u*s-l*m*s-p*o*d+a*m*d+l*o*h-a*u*h,x=t*_+n*v+r*y+i*b;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=_*S,e[1]=(m*d*i-u*h*i-m*r*f+n*h*f+u*r*g-n*d*g)*S,e[2]=(o*h*i-m*s*i+m*r*c-n*h*c-o*r*g+n*s*g)*S,e[3]=(u*s*i-o*d*i-u*r*c+n*d*c+o*r*f-n*s*f)*S,e[4]=v*S,e[5]=(l*h*i-p*d*i+p*r*f-t*h*f-l*r*g+t*d*g)*S,e[6]=(p*s*i-a*h*i-p*r*c+t*h*c+a*r*g-t*s*g)*S,e[7]=(a*d*i-l*s*i+l*r*c-t*d*c-a*r*f+t*s*f)*S,e[8]=y*S,e[9]=(p*u*i-l*m*i-p*n*f+t*m*f+l*n*g-t*u*g)*S,e[10]=(a*m*i-p*o*i+p*n*c-t*m*c-a*n*g+t*o*g)*S,e[11]=(l*o*i-a*u*i-l*n*c+t*u*c+a*n*f-t*o*f)*S,e[12]=b*S,e[13]=(l*m*r-p*u*r+p*n*d-t*m*d-l*n*h+t*u*h)*S,e[14]=(p*o*r-a*m*r-p*n*s+t*m*s+a*n*h-t*o*h)*S,e[15]=(a*u*r-l*o*r+l*n*s-t*u*s-a*n*d+t*o*d)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,i=ct.set(r[0],r[1],r[2]).length(),a=ct.set(r[4],r[5],r[6]).length(),o=ct.set(r[8],r[9],r[10]).length();this.determinant()<0&&(i=-i),e.x=r[12],e.y=r[13],e.z=r[14],lt.copy(this);let s=1/i,c=1/a,l=1/o;return lt.elements[0]*=s,lt.elements[1]*=s,lt.elements[2]*=s,lt.elements[4]*=c,lt.elements[5]*=c,lt.elements[6]*=c,lt.elements[8]*=l,lt.elements[9]*=l,lt.elements[10]*=l,t.setFromRotationMatrix(lt),n.x=i,n.y=a,n.z=o,this}makePerspective(e,t,n,r,i,a,o=E,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=E,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ct=new j,lt=new st,ut=new j(0,0,0),dt=new j(1,1,1),ft=new j,pt=new j,mt=new j,ht=new st,gt=new ce,_t=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(O(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-O(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(O(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-O(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(O(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-O(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn(`THREE.Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ht.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ht,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gt.setFromEuler(this),this.setFromQuaternion(gt,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_t.DEFAULT_ORDER=`XYZ`;var vt=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&(1<<e|0))}},yt=0,bt=new j,xt=new ce,St=new st,Ct=new j,wt=new j,Tt=new j,Et=new ce,Dt=new j(1,0,0),Ot=new j(0,1,0),kt=new j(0,0,1),At={type:`added`},jt={type:`removed`},Mt={type:`childadded`,child:null},Nt={type:`childremoved`,child:null},Pt=class e extends te{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yt++}),this.uuid=ie(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new j,n=new _t,r=new ce,i=new j(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new st},normalMatrix:{value:new M}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vt,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xt.setFromAxisAngle(e,t),this.quaternion.multiply(xt),this}rotateOnWorldAxis(e,t){return xt.setFromAxisAngle(e,t),this.quaternion.premultiply(xt),this}rotateX(e){return this.rotateOnAxis(Dt,e)}rotateY(e){return this.rotateOnAxis(Ot,e)}rotateZ(e){return this.rotateOnAxis(kt,e)}translateOnAxis(e,t){return bt.copy(e).applyQuaternion(this.quaternion),this.position.add(bt.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Dt,e)}translateY(e){return this.translateOnAxis(Ot,e)}translateZ(e){return this.translateOnAxis(kt,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(St.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ct.copy(e):Ct.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),wt.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?St.lookAt(wt,Ct,this.up):St.lookAt(Ct,wt,this.up),this.quaternion.setFromRotationMatrix(St),r&&(St.extractRotation(r.matrixWorld),xt.setFromRotationMatrix(St),this.quaternion.premultiply(xt.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(console.error(`THREE.Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(At),Mt.child=e,this.dispatchEvent(Mt),Mt.child=null):console.error(`THREE.Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jt),Nt.child=e,this.dispatchEvent(Nt),Nt.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),St.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),St.multiply(e.parent.matrixWorld)),e.applyMatrix4(St),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(At),Mt.child=e,this.dispatchEvent(Mt),Mt.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wt,e,Tt),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wt,Et,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++)e[t].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material);if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};Pt.DEFAULT_UP=new j(0,1,0),Pt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ft=new j,It=new j,Lt=new j,Rt=new j,zt=new j,Bt=new j,Vt=new j,Ht=new j,Ut=new j,Wt=new j,Gt=new Ae,Kt=new Ae,qt=new Ae,Jt=class e{constructor(e=new j,t=new j,n=new j){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ft.subVectors(e,t),r.cross(Ft);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ft.subVectors(r,t),It.subVectors(n,t),Lt.subVectors(e,t);let a=Ft.dot(Ft),o=Ft.dot(It),s=Ft.dot(Lt),c=It.dot(It),l=It.dot(Lt),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Rt)!==null&&Rt.x>=0&&Rt.y>=0&&Rt.x+Rt.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Rt)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Rt.x),s.addScaledVector(a,Rt.y),s.addScaledVector(o,Rt.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Gt.setScalar(0),Kt.setScalar(0),qt.setScalar(0),Gt.fromBufferAttribute(e,t),Kt.fromBufferAttribute(e,n),qt.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Gt,i.x),a.addScaledVector(Kt,i.y),a.addScaledVector(qt,i.z),a}static isFrontFacing(e,t,n,r){return Ft.subVectors(n,t),It.subVectors(e,t),Ft.cross(It).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ft.subVectors(this.c,this.b),It.subVectors(this.a,this.b),Ft.cross(It).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;zt.subVectors(r,n),Bt.subVectors(i,n),Ht.subVectors(e,n);let s=zt.dot(Ht),c=Bt.dot(Ht);if(s<=0&&c<=0)return t.copy(n);Ut.subVectors(e,r);let l=zt.dot(Ut),u=Bt.dot(Ut);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(zt,a);Wt.subVectors(e,i);let f=zt.dot(Wt),p=Bt.dot(Wt);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Bt,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Vt.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Vt,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(zt,a).addScaledVector(Bt,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Yt={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xt={h:0,s:0,l:0},Zt={h:0,s:0,l:0};function Qt(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var I=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=b){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=xe.workingColorSpace){return this.r=e,this.g=t,this.b=n,xe.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=xe.workingColorSpace){if(e=ae(e,1),t=O(t,0,1),n=O(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Qt(i,r,e+1/3),this.g=Qt(i,r,e),this.b=Qt(i,r,e-1/3)}return xe.colorSpaceToWorking(this,r),this}setStyle(e,t=b){function n(t){t!==void 0&&parseFloat(t)<1&&console.warn(`THREE.Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:console.warn(`THREE.Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);console.warn(`THREE.Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=b){let n=Yt[e.toLowerCase()];return n===void 0?console.warn(`THREE.Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Se(e.r),this.g=Se(e.g),this.b=Se(e.b),this}copyLinearToSRGB(e){return this.r=Ce(e.r),this.g=Ce(e.g),this.b=Ce(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=b){return xe.workingToColorSpace($t.copy(this),e),Math.round(O($t.r*255,0,255))*65536+Math.round(O($t.g*255,0,255))*256+Math.round(O($t.b*255,0,255))}getHexString(e=b){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xe.workingColorSpace){xe.workingToColorSpace($t.copy(this),t);let n=$t.r,r=$t.g,i=$t.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=xe.workingColorSpace){return xe.workingToColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=b){xe.workingToColorSpace($t.copy(this),e);let t=$t.r,n=$t.g,r=$t.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Xt),this.setHSL(Xt.h+e,Xt.s+t,Xt.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Xt),e.getHSL(Zt);let n=oe(Xt.h,Zt.h,t),r=oe(Xt.s,Zt.s,t),i=oe(Xt.l,Zt.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$t=new I;I.NAMES=Yt;var en=0,tn=class extends te{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:en++}),this.uuid=ie(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new I(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=C,this.stencilZFail=C,this.stencilZPass=C,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},nn=class extends tn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new I(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _t,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rn=new j,an=new A,on=0,sn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:on++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=w,this.updateRanges=[],this.gpuType=c,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix3(e),this.setXY(t,an.x,an.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix3(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=se(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=k(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=se(t,this.array)),t}setX(e,t){return this.normalized&&(t=k(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=se(t,this.array)),t}setY(e,t){return this.normalized&&(t=k(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=se(t,this.array)),t}setZ(e,t){return this.normalized&&(t=k(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=se(t,this.array)),t}setW(e,t){return this.normalized&&(t=k(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=k(t,this.array),n=k(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=k(t,this.array),n=k(n,this.array),r=k(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=k(t,this.array),n=k(n,this.array),r=k(r,this.array),i=k(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}},cn=class extends sn{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ln=class extends sn{constructor(e,t,n){super(new Uint32Array(e),t,n)}},un=class extends sn{constructor(e,t,n){super(new Float32Array(e),t,n)}},dn=0,fn=new st,pn=new Pt,mn=new j,hn=new Pe,gn=new Pe,_n=new j,vn=class e extends te{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dn++}),this.uuid=ie(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(fe(e)?ln:cn)(e,1):e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new M().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return fn.makeRotationFromQuaternion(e),this.applyMatrix4(fn),this}rotateX(e){return fn.makeRotationX(e),this.applyMatrix4(fn),this}rotateY(e){return fn.makeRotationY(e),this.applyMatrix4(fn),this}rotateZ(e){return fn.makeRotationZ(e),this.applyMatrix4(fn),this}translate(e,t,n){return fn.makeTranslation(e,t,n),this.applyMatrix4(fn),this}scale(e,t,n){return fn.makeScale(e,t,n),this.applyMatrix4(fn),this}lookAt(e){return pn.lookAt(e),pn.updateMatrix(),this.applyMatrix4(pn.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mn).negate(),this.translate(mn.x,mn.y,mn.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new un(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&console.warn(`THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pe);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error(`THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];hn.setFromBufferAttribute(n),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error(`THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qe);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error(`THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new j,1/0);return}if(e){let n=this.boundingSphere.center;if(hn.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];gn.setFromBufferAttribute(n),this.morphTargetsRelative?(_n.addVectors(hn.min,gn.min),hn.expandByPoint(_n),_n.addVectors(hn.max,gn.max),hn.expandByPoint(_n)):(hn.expandByPoint(gn.min),hn.expandByPoint(gn.max))}hn.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)_n.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(_n));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)_n.fromBufferAttribute(a,t),o&&(mn.fromBufferAttribute(e,t),_n.add(mn)),r=Math.max(r,n.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error(`THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new sn(new Float32Array(4*n.count),4));let a=this.getAttribute(`tangent`),o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new j,s[e]=new j;let c=new j,l=new j,u=new j,d=new A,f=new A,p=new A,m=new j,h=new j;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new j,y=new j,b=new j,x=new j;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new sn(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new j,i=new j,a=new j,o=new j,s=new j,c=new j,l=new j,u=new j;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_n.fromBufferAttribute(e,t),_n.normalize(),e.setXYZ(t,_n.x,_n.y,_n.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new sn(a,r,i)}if(this.index===null)return console.warn(`THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},yn=new st,bn=new ot,xn=new Qe,Sn=new j,Cn=new j,wn=new j,Tn=new j,En=new j,Dn=new j,On=new j,kn=new j,L=class extends Pt{constructor(e=new vn,t=new nn){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Dn.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(En.fromBufferAttribute(s,e),a?Dn.addScaledVector(En,r):Dn.addScaledVector(En.sub(t),r))}t.add(Dn)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xn.copy(n.boundingSphere),xn.applyMatrix4(i),bn.copy(e.ray).recast(e.near),!(xn.containsPoint(bn.origin)===!1&&(bn.intersectSphere(xn,Sn)===null||bn.origin.distanceToSquared(Sn)>(e.far-e.near)**2))&&(yn.copy(i).invert(),bn.copy(e.ray).applyMatrix4(yn),(n.boundingBox===null||bn.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,bn)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null)if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=jn(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=jn(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}else if(s!==void 0)if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=jn(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=jn(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}};function An(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;kn.copy(s),kn.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(kn);return l<n.near||l>n.far?null:{distance:l,point:kn.clone(),object:e}}function jn(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Cn),e.getVertexPosition(c,wn),e.getVertexPosition(l,Tn);let u=An(e,t,n,r,Cn,wn,Tn,On);if(u){let e=new j;Jt.getBarycoord(On,Cn,wn,Tn,e),i&&(u.uv=Jt.getInterpolatedAttribute(i,s,c,l,e,new A)),a&&(u.uv1=Jt.getInterpolatedAttribute(a,s,c,l,e,new A)),o&&(u.normal=Jt.getInterpolatedAttribute(o,s,c,l,e,new j),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new j,materialIndex:0};Jt.getNormal(Cn,wn,Tn,t.normal),u.face=t,u.barycoord=e}return u}var R=class e extends vn{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new un(c,3)),this.setAttribute(`normal`,new un(l,3)),this.setAttribute(`uv`,new un(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,ee=h+1,C=g+1,w=0,T=0,E=new j;for(let a=0;a<C;a++){let o=a*y-x;for(let s=0;s<ee;s++)E[e]=(s*v-b)*r,E[t]=o*i,E[n]=S,c.push(E.x,E.y,E.z),E[e]=0,E[t]=0,E[n]=m>0?1:-1,l.push(E.x,E.y,E.z),u.push(s/h),u.push(1-a/g),w+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+ee*e,r=d+t+ee*(e+1),i=d+(t+1)+ee*(e+1),a=d+(t+1)+ee*e;s.push(n,r,a),s.push(r,i,a),T+=6}o.addGroup(f,T,_),f+=T,d+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Mn(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone():Array.isArray(i)?t[n][r]=i.slice():t[n][r]=i}}return t}function Nn(e){let t={};for(let n=0;n<e.length;n++){let r=Mn(e[n]);for(let e in r)t[e]=r[e]}return t}function Pn(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Fn(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var In={clone:Mn,merge:Nn},Ln=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rn=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zn=class extends tn{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ln,this.fragmentShader=Rn,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Mn(e.uniforms),this.uniformsGroups=Pn(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Bn=class extends Pt{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=E,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Vn=new j,Hn=new A,Un=new A,Wn=class extends Bn{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=re*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ne*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return re*2*Math.atan(Math.tan(ne*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Vn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vn.x,Vn.y).multiplyScalar(-e/Vn.z),Vn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vn.x,Vn.y).multiplyScalar(-e/Vn.z)}getViewSize(e,t){return this.getViewBounds(e,Hn,Un),t.subVectors(Un,Hn)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ne*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Gn=-90,Kn=1,qn=class extends Pt{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Wn(Gn,Kn,e,t);r.layers=this.layers,this.add(r);let i=new Wn(Gn,Kn,e,t);i.layers=this.layers,this.add(i);let a=new Wn(Gn,Kn,e,t);a.layers=this.layers,this.add(a);let o=new Wn(Gn,Kn,e,t);o.layers=this.layers,this.add(o);let s=new Wn(Gn,Kn,e,t);s.layers=this.layers,this.add(s);let c=new Wn(Gn,Kn,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,i),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,s),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Jn=class extends ke{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Yn=class extends je{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Jn(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new R(5,5,5),a=new zn({name:`CubemapFromEquirect`,uniforms:Mn(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=t;let o=new L(r,a),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=i),new qn(1,10,this).update(e,o),t.minFilter=s,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Xn=class extends Pt{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Zn={type:`move`},Qn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Zn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Xn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},$n=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new I(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},er=class extends Pt{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _t,this.environmentIntensity=1,this.environmentRotation=new _t,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},tr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=w,this.updateRanges=[],this.version=0,this.uuid=ie()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ie()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ie()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},nr=new j,rr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)nr.fromBufferAttribute(this,t),nr.applyMatrix4(e),this.setXYZ(t,nr.x,nr.y,nr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nr.fromBufferAttribute(this,t),nr.applyNormalMatrix(e),this.setXYZ(t,nr.x,nr.y,nr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nr.fromBufferAttribute(this,t),nr.transformDirection(e),this.setXYZ(t,nr.x,nr.y,nr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=se(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=k(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=k(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=k(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=k(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=k(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=se(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=se(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=se(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=se(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=k(t,this.array),n=k(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=k(t,this.array),n=k(n,this.array),r=k(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=k(t,this.array),n=k(n,this.array),r=k(r,this.array),i=k(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){console.log(`THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new sn(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log(`THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ir=class extends tn{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new I(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ar,or=new j,sr=new j,cr=new j,lr=new A,ur=new A,dr=new st,fr=new j,pr=new j,mr=new j,hr=new A,gr=new A,_r=new A,vr=class extends Pt{constructor(e=new ir){if(super(),this.isSprite=!0,this.type=`Sprite`,ar===void 0){ar=new vn;let e=new tr(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);ar.setIndex([0,1,2,0,2,3]),ar.setAttribute(`position`,new rr(e,3,0,!1)),ar.setAttribute(`uv`,new rr(e,2,3,!1))}this.geometry=ar,this.material=e,this.center=new A(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error(`THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),sr.setFromMatrixScale(this.matrixWorld),dr.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),cr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&sr.multiplyScalar(-cr.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;yr(fr.set(-.5,-.5,0),cr,a,sr,r,i),yr(pr.set(.5,-.5,0),cr,a,sr,r,i),yr(mr.set(.5,.5,0),cr,a,sr,r,i),hr.set(0,0),gr.set(1,0),_r.set(1,1);let o=e.ray.intersectTriangle(fr,pr,mr,!1,or);if(o===null&&(yr(pr.set(-.5,.5,0),cr,a,sr,r,i),gr.set(0,1),o=e.ray.intersectTriangle(fr,mr,pr,!1,or),o===null))return;let s=e.ray.origin.distanceTo(or);s<e.near||s>e.far||t.push({distance:s,point:or.clone(),uv:Jt.getInterpolation(or,fr,pr,mr,hr,gr,_r,new A),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function yr(e,t,n,r,i,a){lr.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?ur.copy(lr):(ur.x=a*lr.x-i*lr.y,ur.y=i*lr.x+a*lr.y),e.copy(t),e.x+=ur.x,e.y+=ur.y,e.applyMatrix4(dr)}var br=class extends ke{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xr=class extends sn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Sr=new st,Cr=new st,wr=[],Tr=new Pe,Er=new st,Dr=new L,Or=new Qe,kr=class extends L{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Er)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Pe),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Sr),Tr.copy(e.boundingBox).applyMatrix4(Sr),this.boundingBox.union(Tr)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qe),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Sr),Or.copy(e.boundingSphere).applyMatrix4(Sr),this.boundingSphere.union(Or)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Dr.geometry=this.geometry,Dr.material=this.material,Dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Or.copy(this.boundingSphere),Or.applyMatrix4(n),e.ray.intersectsSphere(Or)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Sr),Cr.multiplyMatrices(n,Sr),Dr.matrixWorld=Cr,Dr.raycast(e,wr);for(let e=0,n=wr.length;e<n;e++){let n=wr[e];n.instanceId=i,n.object=this,t.push(n)}wr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new xr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new br(new Float32Array(r*this.count),r,this.count,p,c));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;i[s]=o,i.set(n,s+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:`dispose`}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ar=new j,jr=new j,Mr=new M,Nr=class{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ar.subVectors(n,t).cross(jr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ar),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let i=-(e.start.dot(this.normal)+this.constant)/r;return i<0||i>1?null:t.copy(e.start).addScaledVector(n,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Mr.getNormalMatrix(e),r=this.coplanarPoint(Ar).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Pr=new Qe,Fr=new A(.5,.5),Ir=new j,Lr=class{constructor(e=new Nr,t=new Nr,n=new Nr,r=new Nr,i=new Nr,a=new Nr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=E,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Pr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pr)}intersectsSprite(e){return Pr.center.set(0,0,0),Pr.radius=.7071067811865476+Fr.distanceTo(e.center),Pr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ir.x=r.normal.x>0?e.max.x:e.min.x,Ir.y=r.normal.y>0?e.max.y:e.min.y,Ir.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ir)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Rr=class extends tn{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new I(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zr=new st,Br=new ot,Vr=new Qe,Hr=new j,Ur=class extends Pt{constructor(e=new vn,t=new Rr){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vr.copy(n.boundingSphere),Vr.applyMatrix4(r),Vr.radius+=i,e.ray.intersectsSphere(Vr)===!1)return;zr.copy(r).invert(),Br.copy(e.ray).applyMatrix4(zr);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Hr.fromBufferAttribute(l,n),Wr(Hr,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Hr.fromBufferAttribute(l,a),Wr(Hr,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Wr(e,t,n,r,i,a,o){let s=Br.distanceSqToPoint(e);if(s<n){let n=new j;Br.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Gr=class extends ke{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Kr=class extends ke{constructor(e,t,n=s,i,a,o,c=r,l=r,u,f=d,p=1){if(f!==1026&&f!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:p},i,a,o,c,l,f,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ee(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},qr=class extends ke{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Jr=class e extends vn{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new un(p,3)),this.setAttribute(`normal`,new un(m,3)),this.setAttribute(`uv`,new un(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Yr=class extends tn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new I(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new I(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new A(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _t,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Xr=class extends tn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new I(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new I(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new A(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _t,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Zr=class extends tn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qr=class extends tn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function $r(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function ei(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var ti=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},ni=class extends ti{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_,endingEnd:_}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case v:i=e,o=2*t-n;break;case y:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case v:a=e,s=2*n-t;break;case y:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ri=class extends ti{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ii=class extends ti{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ai=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=$r(t,this.TimeBufferType),this.values=$r(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:$r(e.times,Array),values:$r(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ii(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ri(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ni(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case m:t=this.InterpolantFactoryMethodDiscrete;break;case h:t=this.InterpolantFactoryMethodLinear;break;case g:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t);return console.warn(`THREE.KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return m;case this.InterpolantFactoryMethodLinear:return h;case this.InterpolantFactoryMethodSmooth:return g}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error(`THREE.KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(console.error(`THREE.KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){console.error(`THREE.KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){console.error(`THREE.KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ei(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){console.error(`THREE.KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===g,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0]))if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};ai.prototype.ValueTypeName=``,ai.prototype.TimeBufferType=Float32Array,ai.prototype.ValueBufferType=Float32Array,ai.prototype.DefaultInterpolation=h;var oi=class extends ai{constructor(e,t,n){super(e,t,n)}};oi.prototype.ValueTypeName=`bool`,oi.prototype.ValueBufferType=Array,oi.prototype.DefaultInterpolation=m,oi.prototype.InterpolantFactoryMethodLinear=void 0,oi.prototype.InterpolantFactoryMethodSmooth=void 0;var si=class extends ai{constructor(e,t,n,r){super(e,t,n,r)}};si.prototype.ValueTypeName=`color`;var ci=class extends ai{constructor(e,t,n,r){super(e,t,n,r)}};ci.prototype.ValueTypeName=`number`;var li=class extends ti{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ce.slerpFlat(i,0,a,c-o,a,c,s);return i}},ui=class extends ai{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new li(this.times,this.values,this.getValueSize(),e)}};ui.prototype.ValueTypeName=`quaternion`,ui.prototype.InterpolantFactoryMethodSmooth=void 0;var di=class extends ai{constructor(e,t,n){super(e,t,n)}};di.prototype.ValueTypeName=`string`,di.prototype.ValueBufferType=Array,di.prototype.DefaultInterpolation=m,di.prototype.InterpolantFactoryMethodLinear=void 0,di.prototype.InterpolantFactoryMethodSmooth=void 0;var fi=class extends ai{constructor(e,t,n,r){super(e,t,n,r)}};fi.prototype.ValueTypeName=`vector`;var pi=class extends Pt{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new I(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},mi=class extends pi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new I(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},hi=new st,gi=new j,_i=new j,vi=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new A(512,512),this.mapType=o,this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lr,this._frameExtents=new A(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;gi.setFromMatrixPosition(e.matrixWorld),t.position.copy(gi),_i.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_i),t.updateMatrixWorld(),hi.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hi,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(hi)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},yi=class extends vi{constructor(){super(new Wn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=re*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},bi=class extends pi{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new yi}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},xi=new st,Si=new j,Ci=new j,wi=class extends vi{constructor(){super(new Wn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new A(4,2),this._viewportCount=6,this._viewports=[new Ae(2,1,1,1),new Ae(0,1,1,1),new Ae(3,1,1,1),new Ae(1,1,1,1),new Ae(3,0,1,1),new Ae(1,0,1,1)],this._cubeDirections=[new j(1,0,0),new j(-1,0,0),new j(0,0,1),new j(0,0,-1),new j(0,1,0),new j(0,-1,0)],this._cubeUps=[new j(0,1,0),new j(0,1,0),new j(0,1,0),new j(0,1,0),new j(0,0,1),new j(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,i=e.distance||n.far;i!==n.far&&(n.far=i,n.updateProjectionMatrix()),Si.setFromMatrixPosition(e.matrixWorld),n.position.copy(Si),Ci.copy(n.position),Ci.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ci),n.updateMatrixWorld(),r.makeTranslation(-Si.x,-Si.y,-Si.z),xi.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xi,n.coordinateSystem,n.reversedDepth)}},Ti=class extends pi{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new wi}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ei=class extends Bn{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Di=class extends vi{constructor(){super(new Ei(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Oi=class extends pi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new Di}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ki=class extends Wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Ai=`\\[\\]\\.:\\/`,ji=RegExp(`[\\[\\]\\.:\\/]`,`g`),Mi=`[^\\[\\]\\.:\\/]`,Ni=`[^`+Ai.replace(`\\.`,``)+`]`,Pi=`((?:WC+[\\/:])*)`.replace(`WC`,Mi),Fi=`(WCOD+)?`.replace(`WCOD`,Ni),Ii=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Mi),Li=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Mi),Ri=RegExp(`^`+Pi+Fi+Ii+Li+`$`),zi=[`material`,`materials`,`bones`,`map`],Bi=class{constructor(e,t,n){let r=n||Vi.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Vi=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ji,``)}static parseTrackName(e){let t=Ri.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);zi.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn(`THREE.PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){console.error(`THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){console.error(`THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){console.error(`THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error(`THREE.PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){console.error(`THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;console.error(`THREE.PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Vi.Composite=Bi,Vi.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Vi.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Vi.prototype.GetterByBindingType=[Vi.prototype._getValue_direct,Vi.prototype._getValue_array,Vi.prototype._getValue_arrayElement,Vi.prototype._getValue_toArray],Vi.prototype.SetterByBindingTypeAndVersioning=[[Vi.prototype._setValue_direct,Vi.prototype._setValue_direct_setNeedsUpdate,Vi.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Vi.prototype._setValue_array,Vi.prototype._setValue_array_setNeedsUpdate,Vi.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Vi.prototype._setValue_arrayElement,Vi.prototype._setValue_arrayElement_setNeedsUpdate,Vi.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Vi.prototype._setValue_fromArray,Vi.prototype._setValue_fromArray_setNeedsUpdate,Vi.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function Hi(e,t,n,r){let i=Ui(r);switch(n){case 1021:return e*t;case p:return e*t/i.components*i.byteLength;case 1029:return e*t/i.components*i.byteLength;case 1030:return e*t*2/i.components*i.byteLength;case 1031:return e*t*2/i.components*i.byteLength;case 1022:return e*t*3/i.components*i.byteLength;case u:return e*t*4/i.components*i.byteLength;case 1033:return e*t*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Ui(e){switch(e){case o:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case l:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case s:case 1013:case c:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`180`}})),typeof window<`u`&&(window.__THREE__?console.warn(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`180`);function Wi(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Gi(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var z={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},B={common:{diffuse:{value:new I(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new M},alphaMap:{value:null},alphaMapTransform:{value:new M},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new M}},envmap:{envMap:{value:null},envMapRotation:{value:new M},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new M}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new M}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new M},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new M},normalScale:{value:new A(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new M},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new M}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new M}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new M}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new I(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new I(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new M},alphaTest:{value:0},uvTransform:{value:new M}},sprite:{diffuse:{value:new I(16777215)},opacity:{value:1},center:{value:new A(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new M},alphaMap:{value:null},alphaMapTransform:{value:new M},alphaTest:{value:0}}},Ki={basic:{uniforms:Nn([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.fog]),vertexShader:z.meshbasic_vert,fragmentShader:z.meshbasic_frag},lambert:{uniforms:Nn([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.fog,B.lights,{emissive:{value:new I(0)}}]),vertexShader:z.meshlambert_vert,fragmentShader:z.meshlambert_frag},phong:{uniforms:Nn([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.fog,B.lights,{emissive:{value:new I(0)},specular:{value:new I(1118481)},shininess:{value:30}}]),vertexShader:z.meshphong_vert,fragmentShader:z.meshphong_frag},standard:{uniforms:Nn([B.common,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.roughnessmap,B.metalnessmap,B.fog,B.lights,{emissive:{value:new I(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:z.meshphysical_vert,fragmentShader:z.meshphysical_frag},toon:{uniforms:Nn([B.common,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.gradientmap,B.fog,B.lights,{emissive:{value:new I(0)}}]),vertexShader:z.meshtoon_vert,fragmentShader:z.meshtoon_frag},matcap:{uniforms:Nn([B.common,B.bumpmap,B.normalmap,B.displacementmap,B.fog,{matcap:{value:null}}]),vertexShader:z.meshmatcap_vert,fragmentShader:z.meshmatcap_frag},points:{uniforms:Nn([B.points,B.fog]),vertexShader:z.points_vert,fragmentShader:z.points_frag},dashed:{uniforms:Nn([B.common,B.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:z.linedashed_vert,fragmentShader:z.linedashed_frag},depth:{uniforms:Nn([B.common,B.displacementmap]),vertexShader:z.depth_vert,fragmentShader:z.depth_frag},normal:{uniforms:Nn([B.common,B.bumpmap,B.normalmap,B.displacementmap,{opacity:{value:1}}]),vertexShader:z.meshnormal_vert,fragmentShader:z.meshnormal_frag},sprite:{uniforms:Nn([B.sprite,B.fog]),vertexShader:z.sprite_vert,fragmentShader:z.sprite_frag},background:{uniforms:{uvTransform:{value:new M},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:z.background_vert,fragmentShader:z.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new M}},vertexShader:z.backgroundCube_vert,fragmentShader:z.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:z.cube_vert,fragmentShader:z.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:z.equirect_vert,fragmentShader:z.equirect_frag},distanceRGBA:{uniforms:Nn([B.common,B.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:z.distanceRGBA_vert,fragmentShader:z.distanceRGBA_frag},shadow:{uniforms:Nn([B.lights,B.fog,{color:{value:new I(0)},opacity:{value:1}}]),vertexShader:z.shadow_vert,fragmentShader:z.shadow_frag}};Ki.physical={uniforms:Nn([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new M},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new M},clearcoatNormalScale:{value:new A(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new M},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new M},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new M},sheen:{value:0},sheenColor:{value:new I(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new M},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new M},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new M},transmissionSamplerSize:{value:new A},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new M},attenuationDistance:{value:0},attenuationColor:{value:new I(0)},specularColor:{value:new I(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new M},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new M},anisotropyVector:{value:new A},anisotropyMap:{value:null},anisotropyMapTransform:{value:new M}}]),vertexShader:z.meshphysical_vert,fragmentShader:z.meshphysical_frag};var qi={r:0,b:0,g:0},Ji=new _t,Yi=new st;function Xi(e,t,n,r,i,a,o){let s=new I(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let r=e.isScene===!0?e.background:null;return r&&r.isTexture&&(r=(e.backgroundBlurriness>0?n:t).get(r)),r}function h(t){let n=!1,i=m(t);i===null?_(s,c):i&&i.isColor&&(_(i,1),n=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(t,n){let r=m(n);r&&(r.isCubeTexture||r.mapping===306)?(u===void 0&&(u=new L(new R(1,1,1),new zn({name:`BackgroundCubeMaterial`,uniforms:Mn(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Ji.copy(n.backgroundRotation),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,r.isCubeTexture&&r.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),u.material.uniforms.envMap.value=r,u.material.uniforms.flipEnvMap.value=r.isCubeTexture&&r.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Yi.makeRotationFromEuler(Ji)),u.material.toneMapped=xe.getTransfer(r.colorSpace)!==ee,(d!==r||f!==r.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):r&&r.isTexture&&(l===void 0&&(l=new L(new Jr(2,2),new zn({name:`BackgroundMaterial`,uniforms:Mn(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=r,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=xe.getTransfer(r.colorSpace)!==ee,r.matrixAutoUpdate===!0&&r.updateMatrix(),l.material.uniforms.uvTransform.value.copy(r.matrix),(d!==r||f!==r.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))}function _(t,n){t.getRGB(qi,Fn(e)),r.buffers.color.setClear(qi.r,qi.g,qi.b,n,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,_(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,_(s,c)},render:h,addToRenderList:g,dispose:v}}function Zi(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n){let i=n.wireframe===!0,a=r[e.id];a===void 0&&(a={},r[e.id]=a);let o=a[t.id];o===void 0&&(o={},a[t.id]=o);let s=o[i];return s===void 0&&(s=f(c()),o[i]=s),s}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){C();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n)u(n[e].object),delete n[e];delete t[e]}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n)u(n[e].object),delete n[e];delete t[e]}delete r[e.id]}function ee(e){for(let t in r){let n=r[t];if(n[e.id]===void 0)continue;let i=n[e.id];for(let e in i)u(i[e].object),delete i[e];delete n[e.id]}}function C(){w(),o=!0,a!==i&&(a=i,l(a.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:C,resetDefaultState:w,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfProgram:ee,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Qi(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}function c(e,i,a,s){if(a===0)return;let c=t.get(`WEBGL_multi_draw`);if(c===null)for(let t=0;t<e.length;t++)o(e[t],i[t],s[t]);else{c.multiDrawArraysInstancedWEBGL(r,e,0,i,0,s,0,a);let t=0;for(let e=0;e<a;e++)t+=i[e]*s[e];n.update(t,r,1)}}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s,this.renderMultiDrawInstances=c}function $i(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(console.warn(`THREE.WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=m>0,S=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,vertexTextures:x,maxSamples:S}}function ea(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Nr,s=new M,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}function ta(e){let t=new WeakMap;function n(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function r(r){if(r&&r.isTexture){let a=r.mapping;if(a===303||a===304)if(t.has(r)){let e=t.get(r).texture;return n(e,r.mapping)}else{let a=r.image;if(a&&a.height>0){let o=new Yn(a.height);return o.fromEquirectangularTexture(e,r),t.set(r,o),r.addEventListener(`dispose`,i),n(o.texture,r.mapping)}return null}}return r}function i(e){let n=e.target;n.removeEventListener(`dispose`,i);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function a(){t=new WeakMap}return{get:r,dispose:a}}var na=4,ra=[.125,.215,.35,.446,.526,.582],ia=20,aa=new Ei,oa=new I,sa=null,ca=0,la=0,ua=!1,da=(1+Math.sqrt(5))/2,fa=1/da,pa=[new j(-da,fa,0),new j(da,fa,0),new j(-fa,0,da),new j(fa,0,da),new j(0,da,-fa),new j(0,da,fa),new j(-1,1,-1),new j(1,1,-1),new j(-1,1,1),new j(1,1,1)],ma=new j,ha=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ma}=i;sa=this._renderer.getRenderTarget(),ca=this._renderer.getActiveCubeFace(),la=this._renderer.getActiveMipmapLevel(),ua=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xa(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ba(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(sa,ca,la),this._renderer.xr.enabled=ua,e.scissorTest=!1,va(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),sa=this._renderer.getRenderTarget(),ca=this._renderer.getActiveCubeFace(),la=this._renderer.getActiveMipmapLevel(),ua=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:i,minFilter:i,generateMipmaps:!1,type:l,format:u,colorSpace:x,depthBuffer:!1},r=_a(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_a(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ga(r)),this._blurMaterial=ya(r,e,t)}return r}_compileMaterial(e){let t=new L(this._lodPlanes[0],e);this._renderer.compile(t,aa)}_sceneToCubeUV(e,t,n,r,i){let a=new Wn(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(oa),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null));let d=new nn({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1}),f=new L(new R,d),p=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,p=!0):(d.color.copy(oa),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;va(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(f,a),c.render(e,a)}f.geometry.dispose(),f.material.dispose(),c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=xa()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ba());let i=r?this._cubemapMaterial:this._equirectMaterial,a=new L(this._lodPlanes[0],i),o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;va(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,aa)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let t=1;t<r;t++){let n=Math.sqrt(this._sigmas[t]*this._sigmas[t]-this._sigmas[t-1]*this._sigmas[t-1]),i=pa[(r-t-1)%pa.length];this._blur(e,t-1,t,n,i)}t.autoClear=n}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&console.error(`blur direction must be either latitudinal or longitudinal!`);let l=new L(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):ia;m>ia&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ia}`);let h=[],g=0;for(let e=0;e<ia;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];va(t,3*v*(r>_-na?r-_+na:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,aa)}};function ga(e){let t=[],n=[],r=[],i=e,a=e-na+1+ra.length;for(let o=0;o<a;o++){let a=2**i;n.push(a);let s=1/a;o>e-na?s=ra[o-e+na-1]:o===0&&(s=0),r.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new vn;h.setAttribute(`position`,new sn(f,3)),h.setAttribute(`uv`,new sn(p,2)),h.setAttribute(`faceIndex`,new sn(m,1)),t.push(h),i>na&&i--}return{lodPlanes:t,sizeLods:n,sigmas:r}}function _a(e,t,n){let r=new je(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function va(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function ya(e,t,n){let r=new Float32Array(ia),i=new j(0,1,0);return new zn({name:`SphericalGaussianBlur`,defines:{n:ia,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Sa(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function ba(){return new zn({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:Sa(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function xa(){return new zn({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Sa(){return`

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
	`}function Ca(e){let t=new WeakMap,n=null;function r(r){if(r&&r.isTexture){let o=r.mapping,s=o===303||o===304,c=o===301||o===302;if(s||c){let o=t.get(r),l=o===void 0?0:o.texture.pmremVersion;if(r.isRenderTargetTexture&&r.pmremVersion!==l)return n===null&&(n=new ha(e)),o=s?n.fromEquirectangular(r,o):n.fromCubemap(r,o),o.texture.pmremVersion=r.pmremVersion,t.set(r,o),o.texture;if(o!==void 0)return o.texture;{let l=r.image;return s&&l&&l.height>0||c&&l&&i(l)?(n===null&&(n=new ha(e)),o=s?n.fromEquirectangular(r):n.fromCubemap(r),o.texture.pmremVersion=r.pmremVersion,t.set(r,o),r.addEventListener(`dispose`,a),o.texture):null}}}return r}function i(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:o}}function wa(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r;switch(n){case`WEBGL_depth_texture`:r=e.getExtension(`WEBGL_depth_texture`)||e.getExtension(`MOZ_WEBGL_depth_texture`)||e.getExtension(`WEBKIT_WEBGL_depth_texture`);break;case`EXT_texture_filter_anisotropic`:r=e.getExtension(`EXT_texture_filter_anisotropic`)||e.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||e.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`);break;case`WEBGL_compressed_texture_s3tc`:r=e.getExtension(`WEBGL_compressed_texture_s3tc`)||e.getExtension(`MOZ_WEBGL_compressed_texture_s3tc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_s3tc`);break;case`WEBGL_compressed_texture_pvrtc`:r=e.getExtension(`WEBGL_compressed_texture_pvrtc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_pvrtc`);break;default:r=e.getExtension(n)}return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ge(`THREE.WebGLRenderer: `+e+` extension not supported.`),t}}}function Ta(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0?t:(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++,t)}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else if(i!==void 0){let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}else return;let s=new(fe(n)?ln:cn)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function Ea(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}function d(e,i,s,c){if(s===0)return;let u=t.get(`WEBGL_multi_draw`);if(u===null)for(let t=0;t<e.length;t++)l(e[t]/o,i[t],c[t]);else{u.multiDrawElementsInstancedWEBGL(r,i,0,a,e,0,c,0,s);let t=0;for(let e=0;e<s;e++)t+=i[e]*c[e];n.update(t,r,1)}}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Da(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:console.error(`THREE.WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Oa(e,t,n){let r=new WeakMap,i=new Ae;function a(a,o,s){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u===void 0?0:u.length,f=r.get(o);if(f===void 0||f.count!==d){f!==void 0&&f.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],l=o.morphAttributes.normal||[],u=o.morphAttributes.color||[],m=0;e===!0&&(m=1),n===!0&&(m=2),a===!0&&(m=3);let h=o.attributes.position.count*m,g=1;h>t.maxTextureSize&&(g=Math.ceil(h/t.maxTextureSize),h=t.maxTextureSize);let _=new Float32Array(h*g*4*d),v=new Me(_,h,g,d);v.type=c,v.needsUpdate=!0;let y=m*4;for(let t=0;t<d;t++){let r=s[t],o=l[t],c=u[t],d=h*g*4*t;for(let t=0;t<r.count;t++){let s=t*y;e===!0&&(i.fromBufferAttribute(r,t),_[d+s+0]=i.x,_[d+s+1]=i.y,_[d+s+2]=i.z,_[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),_[d+s+4]=i.x,_[d+s+5]=i.y,_[d+s+6]=i.z,_[d+s+7]=0),a===!0&&(i.fromBufferAttribute(c,t),_[d+s+8]=i.x,_[d+s+9]=i.y,_[d+s+10]=i.z,_[d+s+11]=c.itemSize===4?i.w:1)}}f={count:d,texture:v,size:new A(h,g)},r.set(o,f);function p(){v.dispose(),r.delete(o),o.removeEventListener(`dispose`,p)}o.addEventListener(`dispose`,p)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<l.length;e++)t+=l[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,l)}s.getUniforms().setValue(e,`morphTargetsTexture`,f.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,f.size)}return{update:a}}function ka(e,t,n,r){let i=new WeakMap;function a(a){let o=r.render.frame,c=a.geometry,l=t.get(a,c);if(i.get(l)!==o&&(t.update(l),i.set(l,o)),a.isInstancedMesh&&(a.hasEventListener(`dispose`,s)===!1&&a.addEventListener(`dispose`,s),i.get(a)!==o&&(n.update(a.instanceMatrix,e.ARRAY_BUFFER),a.instanceColor!==null&&n.update(a.instanceColor,e.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let e=a.skeleton;i.get(e)!==o&&(e.update(),i.set(e,o))}return l}function o(){i=new WeakMap}function s(e){let t=e.target;t.removeEventListener(`dispose`,s),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:a,dispose:o}}var Aa=new ke,ja=new Kr(1,1),Ma=new Me,Na=new Ne,Pa=new Jn,Fa=[],Ia=[],La=new Float32Array(16),Ra=new Float32Array(9),za=new Float32Array(4);function Ba(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Fa[i];if(a===void 0&&(a=new Float32Array(i),Fa[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Va(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Ha(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Ua(e,t){let n=Ia[t];n===void 0&&(n=new Int32Array(t),Ia[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Wa(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Ga(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Va(n,t))return;e.uniform2fv(this.addr,t),Ha(n,t)}}function Ka(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Va(n,t))return;e.uniform3fv(this.addr,t),Ha(n,t)}}function qa(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Va(n,t))return;e.uniform4fv(this.addr,t),Ha(n,t)}}function Ja(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Va(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ha(n,t)}else{if(Va(n,r))return;za.set(r),e.uniformMatrix2fv(this.addr,!1,za),Ha(n,r)}}function Ya(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Va(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ha(n,t)}else{if(Va(n,r))return;Ra.set(r),e.uniformMatrix3fv(this.addr,!1,Ra),Ha(n,r)}}function Xa(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Va(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ha(n,t)}else{if(Va(n,r))return;La.set(r),e.uniformMatrix4fv(this.addr,!1,La),Ha(n,r)}}function Za(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Qa(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Va(n,t))return;e.uniform2iv(this.addr,t),Ha(n,t)}}function $a(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Va(n,t))return;e.uniform3iv(this.addr,t),Ha(n,t)}}function eo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Va(n,t))return;e.uniform4iv(this.addr,t),Ha(n,t)}}function to(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function no(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Va(n,t))return;e.uniform2uiv(this.addr,t),Ha(n,t)}}function ro(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Va(n,t))return;e.uniform3uiv(this.addr,t),Ha(n,t)}}function io(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Va(n,t))return;e.uniform4uiv(this.addr,t),Ha(n,t)}}function ao(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(ja.compareFunction=515,a=ja):a=Aa,n.setTexture2D(t||a,i)}function oo(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Na,i)}function so(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||Pa,i)}function co(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Ma,i)}function lo(e){switch(e){case 5126:return Wa;case 35664:return Ga;case 35665:return Ka;case 35666:return qa;case 35674:return Ja;case 35675:return Ya;case 35676:return Xa;case 5124:case 35670:return Za;case 35667:case 35671:return Qa;case 35668:case 35672:return $a;case 35669:case 35673:return eo;case 5125:return to;case 36294:return no;case 36295:return ro;case 36296:return io;case 35678:case 36198:case 36298:case 36306:case 35682:return ao;case 35679:case 36299:case 36307:return oo;case 35680:case 36300:case 36308:case 36293:return so;case 36289:case 36303:case 36311:case 36292:return co}}function uo(e,t){e.uniform1fv(this.addr,t)}function fo(e,t){let n=Ba(t,this.size,2);e.uniform2fv(this.addr,n)}function po(e,t){let n=Ba(t,this.size,3);e.uniform3fv(this.addr,n)}function mo(e,t){let n=Ba(t,this.size,4);e.uniform4fv(this.addr,n)}function ho(e,t){let n=Ba(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function go(e,t){let n=Ba(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function _o(e,t){let n=Ba(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function vo(e,t){e.uniform1iv(this.addr,t)}function yo(e,t){e.uniform2iv(this.addr,t)}function bo(e,t){e.uniform3iv(this.addr,t)}function xo(e,t){e.uniform4iv(this.addr,t)}function So(e,t){e.uniform1uiv(this.addr,t)}function Co(e,t){e.uniform2uiv(this.addr,t)}function wo(e,t){e.uniform3uiv(this.addr,t)}function To(e,t){e.uniform4uiv(this.addr,t)}function Eo(e,t,n){let r=this.cache,i=t.length,a=Ua(n,i);Va(r,a)||(e.uniform1iv(this.addr,a),Ha(r,a));for(let e=0;e!==i;++e)n.setTexture2D(t[e]||Aa,a[e])}function Do(e,t,n){let r=this.cache,i=t.length,a=Ua(n,i);Va(r,a)||(e.uniform1iv(this.addr,a),Ha(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Na,a[e])}function Oo(e,t,n){let r=this.cache,i=t.length,a=Ua(n,i);Va(r,a)||(e.uniform1iv(this.addr,a),Ha(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||Pa,a[e])}function ko(e,t,n){let r=this.cache,i=t.length,a=Ua(n,i);Va(r,a)||(e.uniform1iv(this.addr,a),Ha(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Ma,a[e])}function Ao(e){switch(e){case 5126:return uo;case 35664:return fo;case 35665:return po;case 35666:return mo;case 35674:return ho;case 35675:return go;case 35676:return _o;case 5124:case 35670:return vo;case 35667:case 35671:return yo;case 35668:case 35672:return bo;case 35669:case 35673:return xo;case 5125:return So;case 36294:return Co;case 36295:return wo;case 36296:return To;case 35678:case 36198:case 36298:case 36306:case 35682:return Eo;case 35679:case 36299:case 36307:return Do;case 35680:case 36300:case 36308:case 36293:return Oo;case 36289:case 36303:case 36311:case 36292:return ko}}var jo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=lo(t.type)}},Mo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ao(t.type)}},No=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Po=/(\w+)(\])?(\[|\.)?/g;function Fo(e,t){e.seq.push(t),e.map[t.id]=t}function Io(e,t,n){let r=e.name,i=r.length;for(Po.lastIndex=0;;){let a=Po.exec(r),o=Po.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Fo(n,l===void 0?new jo(s,e,t):new Mo(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new No(s),Fo(n,e)),n=e}}}var Lo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Io(n,e.getUniformLocation(t,n.name),this)}}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Ro(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var zo=37297,Bo=0;function Vo(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Ho=new M;function Uo(e){xe._getMatrix(Ho,xe.workingColorSpace,e);let t=`mat3( ${Ho.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(e)){case S:return[t,`LinearTransferOETF`];case ee:return[t,`sRGBTransferOETF`];default:return console.warn(`THREE.WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Wo(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Vo(e.getShaderSource(t),r)}return i}function Go(e,t){let n=Uo(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}function Ko(e,t){let n;switch(t){case 1:n=`Linear`;break;case 2:n=`Reinhard`;break;case 3:n=`Cineon`;break;case 4:n=`ACESFilmic`;break;case 6:n=`AgX`;break;case 7:n=`Neutral`;break;case 5:n=`Custom`;break;default:console.warn(`THREE.WebGLProgram: Unsupported toneMapping:`,t),n=`Linear`}return`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var qo=new j;function Jo(){return xe.getLuminanceCoefficients(qo),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${qo.x.toFixed(4)}, ${qo.y.toFixed(4)}, ${qo.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Yo(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Qo).join(`
`)}function Xo(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Zo(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Qo(e){return e!==``}function $o(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function es(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ts=/^[ \t]*#include +<([\w\d./]+)>/gm;function ns(e){return e.replace(ts,is)}var rs=new Map;function is(e,t){let n=z[t];if(n===void 0){let e=rs.get(t);if(e!==void 0)n=z[e],console.warn(`THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return ns(n)}var as=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function os(e){return e.replace(as,ss)}function ss(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function cs(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function ls(e){let t=`SHADOWMAP_TYPE_BASIC`;return e.shadowMapType===1?t=`SHADOWMAP_TYPE_PCF`:e.shadowMapType===2?t=`SHADOWMAP_TYPE_PCF_SOFT`:e.shadowMapType===3&&(t=`SHADOWMAP_TYPE_VSM`),t}function us(e){let t=`ENVMAP_TYPE_CUBE`;if(e.envMap)switch(e.envMapMode){case 301:case 302:t=`ENVMAP_TYPE_CUBE`;break;case 306:t=`ENVMAP_TYPE_CUBE_UV`}return t}function ds(e){let t=`ENVMAP_MODE_REFLECTION`;if(e.envMap)switch(e.envMapMode){case 302:t=`ENVMAP_MODE_REFRACTION`}return t}function fs(e){let t=`ENVMAP_BLENDING_NONE`;if(e.envMap)switch(e.combine){case 0:t=`ENVMAP_BLENDING_MULTIPLY`;break;case 1:t=`ENVMAP_BLENDING_MIX`;break;case 2:t=`ENVMAP_BLENDING_ADD`}return t}function ps(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function ms(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=ls(n),l=us(n),u=ds(n),d=fs(n),f=ps(n),p=Yo(n),m=Xo(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Qo).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Qo).join(`
`),_.length>0&&(_+=`
`)):(g=[cs(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Qo).join(`
`),_=[cs(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor||n.batchingColor?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:z.tonemapping_pars_fragment,n.toneMapping===0?``:Ko(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,z.colorspace_pars_fragment,Go(`linearToOutputTexel`,n.outputColorSpace),Jo(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Qo).join(`
`)),o=ns(o),o=$o(o,n),o=es(o,n),s=ns(s),s=$o(s,n),s=es(s,n),o=os(o),s=os(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=Ro(i,i.VERTEX_SHADER,y),S=Ro(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.morphTargets===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function ee(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1)if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=Wo(i,x,`vertex`),n=Wo(i,S,`fragment`);console.error(`THREE.WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}else o===``?(s===``||c===``)&&(u=!1):console.warn(`THREE.WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),C=new Lo(i,h),w=Zo(i,h)}let C;this.getUniforms=function(){return C===void 0&&ee(this),C};let w;this.getAttributes=function(){return w===void 0&&ee(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(h,zo)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Bo++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var hs=0,gs=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new _s(e),t.set(e,n)),n}},_s=class{constructor(e){this.id=hs++,this.code=e,this.usedTimes=0}};function vs(e,t,n,r,i,a,o){let s=new vt,c=new gs,l=new Set,u=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distanceRGBA`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return l.add(e),e===0?`uv`:`uv${e}`}function g(a,s,u,g,_){let v=g.fog,y=_.geometry,b=a.isMeshStandardMaterial?g.environment:null,S=(a.isMeshStandardMaterial?n:t).get(a.envMap||b),ee=S&&S.mapping===306?S.image.height:null,C=m[a.type];a.precision!==null&&(p=i.getMaxPrecision(a.precision),p!==a.precision&&console.warn(`THREE.WebGLProgram.getParameters:`,a.precision,`not supported, using`,p,`instead.`));let w=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,T=w===void 0?0:w.length,E=0;y.morphAttributes.position!==void 0&&(E=1),y.morphAttributes.normal!==void 0&&(E=2),y.morphAttributes.color!==void 0&&(E=3);let te,D,ne,re;if(C){let e=Ki[C];te=e.vertexShader,D=e.fragmentShader}else te=a.vertexShader,D=a.fragmentShader,c.update(a),ne=c.getVertexShaderID(a),re=c.getFragmentShaderID(a);let ie=e.getRenderTarget(),O=e.state.buffers.depth.getReversed(),ae=_.isInstancedMesh===!0,oe=_.isBatchedMesh===!0,se=!!a.map,k=!!a.matcap,A=!!S,ce=!!a.aoMap,j=!!a.lightMap,le=!!a.bumpMap,ue=!!a.normalMap,M=!!a.displacementMap,de=!!a.emissiveMap,fe=!!a.metalnessMap,pe=!!a.roughnessMap,me=a.anisotropy>0,he=a.clearcoat>0,ge=a.dispersion>0,_e=a.iridescence>0,ve=a.sheen>0,ye=a.transmission>0,be=me&&!!a.anisotropyMap,Se=he&&!!a.clearcoatMap,Ce=he&&!!a.clearcoatNormalMap,we=he&&!!a.clearcoatRoughnessMap,Te=_e&&!!a.iridescenceMap,N=_e&&!!a.iridescenceThicknessMap,Ee=ve&&!!a.sheenColorMap,De=ve&&!!a.sheenRoughnessMap,Oe=!!a.specularMap,P=!!a.specularColorMap,ke=!!a.specularIntensityMap,Ae=ye&&!!a.transmissionMap,F=ye&&!!a.thicknessMap,je=!!a.gradientMap,Me=!!a.alphaMap,Ne=a.alphaTest>0,Pe=!!a.alphaHash,Fe=!!a.extensions,Ie=0;a.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Ie=e.toneMapping);let Le={shaderID:C,shaderType:a.type,shaderName:a.name,vertexShader:te,fragmentShader:D,defines:a.defines,customVertexShaderID:ne,customFragmentShaderID:re,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:p,batching:oe,batchingColor:oe&&_._colorsTexture!==null,instancing:ae,instancingColor:ae&&_.instanceColor!==null,instancingMorph:ae&&_.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ie===null?e.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:x,alphaToCoverage:!!a.alphaToCoverage,map:se,matcap:k,envMap:A,envMapMode:A&&S.mapping,envMapCubeUVHeight:ee,aoMap:ce,lightMap:j,bumpMap:le,normalMap:ue,displacementMap:f&&M,emissiveMap:de,normalMapObjectSpace:ue&&a.normalMapType===1,normalMapTangentSpace:ue&&a.normalMapType===0,metalnessMap:fe,roughnessMap:pe,anisotropy:me,anisotropyMap:be,clearcoat:he,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,dispersion:ge,iridescence:_e,iridescenceMap:Te,iridescenceThicknessMap:N,sheen:ve,sheenColorMap:Ee,sheenRoughnessMap:De,specularMap:Oe,specularColorMap:P,specularIntensityMap:ke,transmission:ye,transmissionMap:Ae,thicknessMap:F,gradientMap:je,opaque:a.transparent===!1&&a.blending===1&&a.alphaToCoverage===!1,alphaMap:Me,alphaTest:Ne,alphaHash:Pe,combine:a.combine,mapUv:se&&h(a.map.channel),aoMapUv:ce&&h(a.aoMap.channel),lightMapUv:j&&h(a.lightMap.channel),bumpMapUv:le&&h(a.bumpMap.channel),normalMapUv:ue&&h(a.normalMap.channel),displacementMapUv:M&&h(a.displacementMap.channel),emissiveMapUv:de&&h(a.emissiveMap.channel),metalnessMapUv:fe&&h(a.metalnessMap.channel),roughnessMapUv:pe&&h(a.roughnessMap.channel),anisotropyMapUv:be&&h(a.anisotropyMap.channel),clearcoatMapUv:Se&&h(a.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&h(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&h(a.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&h(a.iridescenceMap.channel),iridescenceThicknessMapUv:N&&h(a.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&h(a.sheenColorMap.channel),sheenRoughnessMapUv:De&&h(a.sheenRoughnessMap.channel),specularMapUv:Oe&&h(a.specularMap.channel),specularColorMapUv:P&&h(a.specularColorMap.channel),specularIntensityMapUv:ke&&h(a.specularIntensityMap.channel),transmissionMapUv:Ae&&h(a.transmissionMap.channel),thicknessMapUv:F&&h(a.thicknessMap.channel),alphaMapUv:Me&&h(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(ue||me),vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!y.attributes.uv&&(se||Me),fog:!!v,useFog:a.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:a.flatShading===!0&&a.wireframe===!1,sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:O,skinning:_.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ie,decodeVideoTexture:se&&a.map.isVideoTexture===!0&&xe.getTransfer(a.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:de&&a.emissiveMap.isVideoTexture===!0&&xe.getTransfer(a.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:Fe&&a.extensions.clipCullDistance===!0&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Fe&&a.extensions.multiDraw===!0||oe)&&r.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return Le.vertexUv1s=l.has(1),Le.vertexUv2s=l.has(2),Le.vertexUv3s=l.has(3),l.clear(),Le}function _(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(v(n,t),y(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function v(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function y(e,t){s.disableAll(),t.supportsVertexTextures&&s.enable(0),t.instancing&&s.enable(1),t.instancingColor&&s.enable(2),t.instancingMorph&&s.enable(3),t.matcap&&s.enable(4),t.envMap&&s.enable(5),t.normalMapObjectSpace&&s.enable(6),t.normalMapTangentSpace&&s.enable(7),t.clearcoat&&s.enable(8),t.iridescence&&s.enable(9),t.alphaTest&&s.enable(10),t.vertexColors&&s.enable(11),t.vertexAlphas&&s.enable(12),t.vertexUv1s&&s.enable(13),t.vertexUv2s&&s.enable(14),t.vertexUv3s&&s.enable(15),t.vertexTangents&&s.enable(16),t.anisotropy&&s.enable(17),t.alphaHash&&s.enable(18),t.batching&&s.enable(19),t.dispersion&&s.enable(20),t.batchingColor&&s.enable(21),t.gradientMap&&s.enable(22),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),e.push(s.mask)}function b(e){let t=m[e.type],n;if(t){let e=Ki[t];n=In.clone(e.uniforms)}else n=e.uniforms;return n}function S(t,n){let r;for(let e=0,t=u.length;e<t;e++){let t=u[e];if(t.cacheKey===n){r=t,++r.usedTimes;break}}return r===void 0&&(r=new ms(e,n,t,a),u.push(r)),r}function ee(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),e.destroy()}}function C(e){c.remove(e)}function w(){c.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:b,acquireProgram:S,releaseProgram:ee,releaseShaderCache:C,programs:u,dispose:w}}function ys(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function bs(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function xs(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ss(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(n,r,i,a,o,s){let c=e[t];return c===void 0?(c={id:n.id,object:n,geometry:r,material:i,groupOrder:a,renderOrder:n.renderOrder,z:o,group:s},e[t]=c):(c.id=n.id,c.object=n,c.geometry=r,c.material=i,c.groupOrder=a,c.renderOrder=n.renderOrder,c.z=o,c.group=s),t++,c}function s(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)}function c(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function l(e,t){n.length>1&&n.sort(e||bs),r.length>1&&r.sort(t||xs),i.length>1&&i.sort(t||xs)}function u(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:s,unshift:c,finish:u,sort:l}}function Cs(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Ss,e.set(t,[i])):n>=r.length?(i=new Ss,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function ws(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new j,color:new I};break;case`SpotLight`:n={position:new j,direction:new j,color:new I,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new j,color:new I,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new j,skyColor:new I,groundColor:new I};break;case`RectAreaLight`:n={color:new I,position:new j,halfWidth:new j,halfHeight:new j}}return e[t.id]=n,n}}}function Ts(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new A};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new A};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new A,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Es=0;function Ds(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Os(e){let t=new ws,n=Ts(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new j);let i=new j,a=new st,o=new st;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(Ds);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,ee=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=ee,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=ee,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=ee,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=B.LTC_FLOAT_1,r.rectAreaLTC2=B.LTC_FLOAT_2):(r.rectAreaLTC1=B.LTC_HALF_1,r.rectAreaLTC2=B.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=Es++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}}return{setup:s,setupView:c,state:r}}function ks(e){let t=new Os(e),n=[],r=[];function i(e){l.camera=e,n.length=0,r.length=0}function a(e){n.push(e)}function o(e){r.push(e)}function s(){t.setup(n)}function c(e){t.setupView(n,e)}let l={lightsArray:n,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:s,setupLightsView:c,pushLight:a,pushShadow:o}}function As(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ks(e),t.set(n,[a])):r>=i.length?(a=new ks(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var js=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ms=`uniform sampler2D shadow_pass;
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
}`;function Ns(e,t,n){let i=new Lr,a=new A,o=new A,s=new Ae,c=new Zr({depthPacking:3201}),l=new Qr,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new A},radius:{value:4}},vertexShader:js,fragmentShader:Ms}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let h=new vn;h.setAttribute(`position`,new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new L(h,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;this.render=function(t,n,c){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||t.length===0)return;let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=v!==3&&this.type===3,h=v===3&&this.type!==3;for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){console.warn(`THREE.WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;a.copy(f.mapSize);let g=f.getFrameExtents();if(a.multiply(g),o.copy(f.mapSize),(a.x>d||a.y>d)&&(a.x>d&&(o.x=Math.floor(d/g.x),a.x=o.x*g.x,f.mapSize.x=o.x),a.y>d&&(o.y=Math.floor(d/g.y),a.y=o.y*g.y,f.mapSize.y=o.y)),f.map===null||m===!0||h===!0){let e=this.type===3?{}:{minFilter:r,magFilter:r};f.map!==null&&f.map.dispose(),f.map=new je(a.x,a.y,e),f.map.texture.name=u.name+`.shadowMap`,f.camera.updateProjectionMatrix()}e.setRenderTarget(f.map),e.clear();let _=f.getViewportCount();for(let e=0;e<_;e++){let t=f.getViewport(e);s.set(o.x*t.x,o.y*t.y,o.x*t.z,o.y*t.w),p.viewport(s),f.updateMatrices(u,e),i=f.getFrustum(),x(n,c,f.camera,u,this.type)}f.isPointLightShadow!==!0&&this.type===3&&y(f,c),f.needsUpdate=!1}v=this.type,_.needsUpdate=!1,e.setRenderTarget(l,u,f)};function y(n,r){let i=t.update(g);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new je(a.x,a.y)),p.uniforms.shadow_pass.value=n.map.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,p,g,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value=n.mapSize,m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,m,g,null)}function b(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,S)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function x(n,r,a,o,s){if(n.visible===!1)return;if(n.layers.test(r.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||i.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),c=n.material;if(Array.isArray(c)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=b(n,d,o,s);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(c.visible){let t=b(n,c,o,s);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)x(c[e],r,a,o,s)}function S(e){e.target.removeEventListener(`dispose`,S);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}var Ps={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function Fs(e,t){function n(){let t=!1,n=new Ae,r=null,i=new Ae(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?M(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Ps[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(r&&(t=1-t),e.clearDepth(t),o=t)},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?M(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f=new WeakMap,p=[],m=null,h=!1,g=null,_=null,v=null,y=null,b=null,x=null,S=null,ee=new I(0,0,0),C=0,w=!1,T=null,E=null,te=null,D=null,ne=null,re=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ie=!1,O=0,ae=e.getParameter(e.VERSION);ae.indexOf(`WebGL`)===-1?ae.indexOf(`OpenGL ES`)!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(ae)[1]),ie=O>=2):(O=parseFloat(/^WebGL (\d)/.exec(ae)[1]),ie=O>=1);let oe=null,se={},k=e.getParameter(e.SCISSOR_BOX),A=e.getParameter(e.VIEWPORT),ce=new Ae().fromArray(k),j=new Ae().fromArray(A);function le(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ue={};ue[e.TEXTURE_2D]=le(e.TEXTURE_2D,e.TEXTURE_2D,1),ue[e.TEXTURE_CUBE_MAP]=le(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[e.TEXTURE_2D_ARRAY]=le(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ue[e.TEXTURE_3D]=le(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),M(e.DEPTH_TEST),o.setFunc(3),ye(!1),be(1),M(e.CULL_FACE),_e(0);function M(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function de(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function fe(t,n){return d[t]!==n&&(e.bindFramebuffer(t,n),d[t]=n,t===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=n),!0)}function pe(t,n){let r=p,i=!1;if(t){r=f.get(n),r===void 0&&(r=[],f.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function me(t){return m!==t&&(e.useProgram(t),m=t,!0)}let he={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};he[103]=e.MIN,he[104]=e.MAX;let ge={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function _e(t,n,r,i,a,o,s,c,l,u){if(t===0){h===!0&&(de(e.BLEND),h=!1);return}if(h===!1&&(M(e.BLEND),h=!0),t!==5){if(t!==g||u!==w){if((_!==100||b!==100)&&(e.blendEquation(e.FUNC_ADD),_=100,b=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:console.error(`THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:console.error(`THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}v=null,y=null,x=null,S=null,ee.set(0,0,0),C=0,g=t,w=u}return}a||=n,o||=r,s||=i,(n!==_||a!==b)&&(e.blendEquationSeparate(he[n],he[a]),_=n,b=a),(r!==v||i!==y||o!==x||s!==S)&&(e.blendFuncSeparate(ge[r],ge[i],ge[o],ge[s]),v=r,y=i,x=o,S=s),(c.equals(ee)===!1||l!==C)&&(e.blendColor(c.r,c.g,c.b,l),ee.copy(c),C=l),g=t,w=!1}function ve(t,n){t.side===2?de(e.CULL_FACE):M(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ye(r),t.blending===1&&t.transparent===!1?_e(0):_e(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),Se(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?M(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)}function ye(t){T!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),T=t)}function be(t){t===0?de(e.CULL_FACE):(M(e.CULL_FACE),t!==E&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),E=t}function xe(t){t!==te&&(ie&&e.lineWidth(t),te=t)}function Se(t,n,r){t?(M(e.POLYGON_OFFSET_FILL),(D!==n||ne!==r)&&(e.polygonOffset(n,r),D=n,ne=r)):de(e.POLYGON_OFFSET_FILL)}function Ce(t){t?M(e.SCISSOR_TEST):de(e.SCISSOR_TEST)}function we(t){t===void 0&&(t=e.TEXTURE0+re-1),oe!==t&&(e.activeTexture(t),oe=t)}function Te(t,n,r){r===void 0&&(r=oe===null?e.TEXTURE0+re-1:oe);let i=se[r];i===void 0&&(i={type:void 0,texture:void 0},se[r]=i),(i.type!==t||i.texture!==n)&&(oe!==r&&(e.activeTexture(r),oe=r),e.bindTexture(t,n||ue[t]),i.type=t,i.texture=n)}function N(){let t=se[oe];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ee(){try{e.compressedTexImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function De(){try{e.compressedTexImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Oe(){try{e.texSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function P(){try{e.texSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function ke(){try{e.compressedTexSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function F(){try{e.compressedTexSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function je(){try{e.texStorage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Me(){try{e.texStorage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ne(){try{e.texImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Pe(){try{e.texImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Fe(t){ce.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ce.copy(t))}function Ie(t){j.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),j.copy(t))}function Le(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function Re(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function ze(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),u={},oe=null,se={},d={},f=new WeakMap,p=[],m=null,h=!1,g=null,_=null,v=null,y=null,b=null,x=null,S=null,ee=new I(0,0,0),C=0,w=!1,T=null,E=null,te=null,D=null,ne=null,ce.set(0,0,e.canvas.width,e.canvas.height),j.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:M,disable:de,bindFramebuffer:fe,drawBuffers:pe,useProgram:me,setBlending:_e,setMaterial:ve,setFlipSided:ye,setCullFace:be,setLineWidth:xe,setPolygonOffset:Se,setScissorTest:Ce,activeTexture:we,bindTexture:Te,unbindTexture:N,compressedTexImage2D:Ee,compressedTexImage3D:De,texImage2D:Ne,texImage3D:Pe,updateUBOMapping:Le,uniformBlockBinding:Re,texStorage2D:je,texStorage3D:Me,texSubImage2D:Oe,texSubImage3D:P,compressedTexSubImage2D:ke,compressedTexSubImage3D:F,scissor:Fe,viewport:Ie,reset:ze}}function Is(o,s,c,l,u,d,p){let m=s.has(`WEBGL_multisampled_render_to_texture`)?s.get(`WEBGL_multisampled_render_to_texture`):null,h=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),g=new A,_=new WeakMap,v,y=new WeakMap,b=!1;try{b=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function x(e,t){return b?new OffscreenCanvas(e,t):pe(`canvas`)}function ee(e,t,n){let r=1,i=Ne(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1)if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);v===void 0&&(v=x(n,a));let o=t?x(n,a):v;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),console.warn(`THREE.WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}else return`data`in e&&console.warn(`THREE.WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e;return e}function C(e){return e.generateMipmaps}function w(e){o.generateMipmap(e)}function T(e){return e.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?o.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function E(e,t,n,r,i=!1){if(e!==null){if(o[e]!==void 0)return o[e];console.warn(`THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let a=t;if(t===o.RED&&(n===o.FLOAT&&(a=o.R32F),n===o.HALF_FLOAT&&(a=o.R16F),n===o.UNSIGNED_BYTE&&(a=o.R8)),t===o.RED_INTEGER&&(n===o.UNSIGNED_BYTE&&(a=o.R8UI),n===o.UNSIGNED_SHORT&&(a=o.R16UI),n===o.UNSIGNED_INT&&(a=o.R32UI),n===o.BYTE&&(a=o.R8I),n===o.SHORT&&(a=o.R16I),n===o.INT&&(a=o.R32I)),t===o.RG&&(n===o.FLOAT&&(a=o.RG32F),n===o.HALF_FLOAT&&(a=o.RG16F),n===o.UNSIGNED_BYTE&&(a=o.RG8)),t===o.RG_INTEGER&&(n===o.UNSIGNED_BYTE&&(a=o.RG8UI),n===o.UNSIGNED_SHORT&&(a=o.RG16UI),n===o.UNSIGNED_INT&&(a=o.RG32UI),n===o.BYTE&&(a=o.RG8I),n===o.SHORT&&(a=o.RG16I),n===o.INT&&(a=o.RG32I)),t===o.RGB_INTEGER&&(n===o.UNSIGNED_BYTE&&(a=o.RGB8UI),n===o.UNSIGNED_SHORT&&(a=o.RGB16UI),n===o.UNSIGNED_INT&&(a=o.RGB32UI),n===o.BYTE&&(a=o.RGB8I),n===o.SHORT&&(a=o.RGB16I),n===o.INT&&(a=o.RGB32I)),t===o.RGBA_INTEGER&&(n===o.UNSIGNED_BYTE&&(a=o.RGBA8UI),n===o.UNSIGNED_SHORT&&(a=o.RGBA16UI),n===o.UNSIGNED_INT&&(a=o.RGBA32UI),n===o.BYTE&&(a=o.RGBA8I),n===o.SHORT&&(a=o.RGBA16I),n===o.INT&&(a=o.RGBA32I)),t===o.RGB&&(n===o.UNSIGNED_INT_5_9_9_9_REV&&(a=o.RGB9_E5),n===o.UNSIGNED_INT_10F_11F_11F_REV&&(a=o.R11F_G11F_B10F)),t===o.RGBA){let e=i?S:xe.getTransfer(r);n===o.FLOAT&&(a=o.RGBA32F),n===o.HALF_FLOAT&&(a=o.RGBA16F),n===o.UNSIGNED_BYTE&&(a=e===`srgb`?o.SRGB8_ALPHA8:o.RGBA8),n===o.UNSIGNED_SHORT_4_4_4_4&&(a=o.RGBA4),n===o.UNSIGNED_SHORT_5_5_5_1&&(a=o.RGB5_A1)}return(a===o.R16F||a===o.R32F||a===o.RG16F||a===o.RG32F||a===o.RGBA16F||a===o.RGBA32F)&&s.get(`EXT_color_buffer_float`),a}function te(e,t){let n;return e?t===null||t===1014||t===1020?n=o.DEPTH24_STENCIL8:t===1015?n=o.DEPTH32F_STENCIL8:t===1012&&(n=o.DEPTH24_STENCIL8,console.warn(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=o.DEPTH_COMPONENT24:t===1015?n=o.DEPTH_COMPONENT32F:t===1012&&(n=o.DEPTH_COMPONENT16),n}function D(e,t){return C(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=e.target;t.removeEventListener(`dispose`,ne),ie(t),t.isVideoTexture&&_.delete(t)}function re(e){let t=e.target;t.removeEventListener(`dispose`,re),ae(t)}function ie(e){let t=l.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=y.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&O(e),Object.keys(r).length===0&&y.delete(n)}l.remove(e)}function O(e){let t=l.get(e);o.deleteTexture(t.__webglTexture);let n=e.source,r=y.get(n);delete r[t.__cacheKey],p.memory.textures--}function ae(e){let t=l.get(e);if(e.depthTexture&&(e.depthTexture.dispose(),l.remove(e.depthTexture)),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)o.deleteFramebuffer(t.__webglFramebuffer[e][n]);else o.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&o.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)o.deleteFramebuffer(t.__webglFramebuffer[e]);else o.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&o.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&o.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&o.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&o.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let n=e.textures;for(let e=0,t=n.length;e<t;e++){let t=l.get(n[e]);t.__webglTexture&&(o.deleteTexture(t.__webglTexture),p.memory.textures--),l.remove(n[e])}l.remove(e)}let oe=0;function se(){oe=0}function k(){let e=oe;return e>=u.maxTextures&&console.warn(`THREE.WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+u.maxTextures),oe+=1,e}function ce(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function j(e,t){let n=l.get(e);if(e.isVideoTexture&&je(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)console.warn(`THREE.WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)console.warn(`THREE.WebGLRenderer: Texture marked for update but image is incomplete`);else{ye(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);c.bindTexture(o.TEXTURE_2D,n.__webglTexture,o.TEXTURE0+t)}function le(e,t){let n=l.get(e);if(e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version){ye(n,e,t);return}c.bindTexture(o.TEXTURE_2D_ARRAY,n.__webglTexture,o.TEXTURE0+t)}function ue(e,t){let n=l.get(e);if(e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version){ye(n,e,t);return}c.bindTexture(o.TEXTURE_3D,n.__webglTexture,o.TEXTURE0+t)}function M(e,t){let n=l.get(e);if(e.version>0&&n.__version!==e.version){be(n,e,t);return}c.bindTexture(o.TEXTURE_CUBE_MAP,n.__webglTexture,o.TEXTURE0+t)}let de={[e]:o.REPEAT,[t]:o.CLAMP_TO_EDGE,[n]:o.MIRRORED_REPEAT},fe={[r]:o.NEAREST,1004:o.NEAREST_MIPMAP_NEAREST,1005:o.NEAREST_MIPMAP_LINEAR,[i]:o.LINEAR,1007:o.LINEAR_MIPMAP_NEAREST,[a]:o.LINEAR_MIPMAP_LINEAR},me={512:o.NEVER,519:o.ALWAYS,513:o.LESS,515:o.LEQUAL,514:o.EQUAL,518:o.GEQUAL,516:o.GREATER,517:o.NOTEQUAL};function he(e,t){if(t.type===1015&&s.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&console.warn(`THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),o.texParameteri(e,o.TEXTURE_WRAP_S,de[t.wrapS]),o.texParameteri(e,o.TEXTURE_WRAP_T,de[t.wrapT]),(e===o.TEXTURE_3D||e===o.TEXTURE_2D_ARRAY)&&o.texParameteri(e,o.TEXTURE_WRAP_R,de[t.wrapR]),o.texParameteri(e,o.TEXTURE_MAG_FILTER,fe[t.magFilter]),o.texParameteri(e,o.TEXTURE_MIN_FILTER,fe[t.minFilter]),t.compareFunction&&(o.texParameteri(e,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(e,o.TEXTURE_COMPARE_FUNC,me[t.compareFunction])),s.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&s.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||l.get(t).__currentAnisotropy){let n=s.get(`EXT_texture_filter_anisotropic`);o.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,u.getMaxAnisotropy())),l.get(t).__currentAnisotropy=t.anisotropy}}}function ge(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,ne));let r=t.source,i=y.get(r);i===void 0&&(i={},y.set(r,i));let a=ce(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:o.createTexture(),usedTimes:0},p.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&O(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function _e(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ve(e,t,n,r){let i=e.updateRanges;if(i.length===0)c.texSubImage2D(o.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=_e(r.start,t.width,4),c=_e(n.start,t.width,4);r.start<=o+1&&s===c&&_e(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let s=o.getParameter(o.UNPACK_ROW_LENGTH),l=o.getParameter(o.UNPACK_SKIP_PIXELS),u=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],s=Math.floor(a.start/4),l=Math.ceil(a.count/4),u=s%t.width,d=Math.floor(s/t.width),f=l;o.pixelStorei(o.UNPACK_SKIP_PIXELS,u),o.pixelStorei(o.UNPACK_SKIP_ROWS,d),c.texSubImage2D(o.TEXTURE_2D,0,u,d,f,1,n,r,t.data)}e.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,s),o.pixelStorei(o.UNPACK_SKIP_PIXELS,l),o.pixelStorei(o.UNPACK_SKIP_ROWS,u)}}function ye(e,t,n){let r=o.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=o.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=o.TEXTURE_3D);let i=ge(e,t),a=t.source;c.bindTexture(r,e.__webglTexture,o.TEXTURE0+n);let s=l.get(a);if(a.version!==s.__version||i===!0){c.activeTexture(o.TEXTURE0+n);let e=xe.getPrimaries(xe.workingColorSpace),l=t.colorSpace===``?null:xe.getPrimaries(t.colorSpace),p=t.colorSpace===``||e===l?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,t.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,t.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,p);let m=ee(t.image,!1,u.maxTextureSize);m=Me(t,m);let h=d.convert(t.format,t.colorSpace),g=d.convert(t.type),_=E(t.internalFormat,h,g,t.colorSpace,t.isVideoTexture);he(r,t);let v,y=t.mipmaps,b=t.isVideoTexture!==!0,x=s.__version===void 0||i===!0,S=a.dataReady,T=D(t,m);if(t.isDepthTexture)_=te(t.format===f,t.type),x&&(b?c.texStorage2D(o.TEXTURE_2D,1,_,m.width,m.height):c.texImage2D(o.TEXTURE_2D,0,_,m.width,m.height,0,h,g,null));else if(t.isDataTexture)if(y.length>0){b&&x&&c.texStorage2D(o.TEXTURE_2D,T,_,y[0].width,y[0].height);for(let e=0,t=y.length;e<t;e++)v=y[e],b?S&&c.texSubImage2D(o.TEXTURE_2D,e,0,0,v.width,v.height,h,g,v.data):c.texImage2D(o.TEXTURE_2D,e,_,v.width,v.height,0,h,g,v.data);t.generateMipmaps=!1}else b?(x&&c.texStorage2D(o.TEXTURE_2D,T,_,m.width,m.height),S&&ve(t,m,h,g)):c.texImage2D(o.TEXTURE_2D,0,_,m.width,m.height,0,h,g,m.data);else if(t.isCompressedTexture)if(t.isCompressedArrayTexture){b&&x&&c.texStorage3D(o.TEXTURE_2D_ARRAY,T,_,y[0].width,y[0].height,m.depth);for(let e=0,n=y.length;e<n;e++)if(v=y[e],t.format!==1023)if(h!==null)if(b){if(S)if(t.layerUpdates.size>0){let n=Hi(v.width,v.height,t.format,t.type);for(let r of t.layerUpdates){let t=v.data.subarray(r*n/v.data.BYTES_PER_ELEMENT,(r+1)*n/v.data.BYTES_PER_ELEMENT);c.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,e,0,0,r,v.width,v.height,1,h,t)}t.clearLayerUpdates()}else c.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,e,0,0,0,v.width,v.height,m.depth,h,v.data)}else c.compressedTexImage3D(o.TEXTURE_2D_ARRAY,e,_,v.width,v.height,m.depth,0,v.data,0,0);else console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`);else b?S&&c.texSubImage3D(o.TEXTURE_2D_ARRAY,e,0,0,0,v.width,v.height,m.depth,h,g,v.data):c.texImage3D(o.TEXTURE_2D_ARRAY,e,_,v.width,v.height,m.depth,0,h,g,v.data)}else{b&&x&&c.texStorage2D(o.TEXTURE_2D,T,_,y[0].width,y[0].height);for(let e=0,n=y.length;e<n;e++)v=y[e],t.format===1023?b?S&&c.texSubImage2D(o.TEXTURE_2D,e,0,0,v.width,v.height,h,g,v.data):c.texImage2D(o.TEXTURE_2D,e,_,v.width,v.height,0,h,g,v.data):h===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):b?S&&c.compressedTexSubImage2D(o.TEXTURE_2D,e,0,0,v.width,v.height,h,v.data):c.compressedTexImage2D(o.TEXTURE_2D,e,_,v.width,v.height,0,v.data)}else if(t.isDataArrayTexture)if(b){if(x&&c.texStorage3D(o.TEXTURE_2D_ARRAY,T,_,m.width,m.height,m.depth),S)if(t.layerUpdates.size>0){let e=Hi(m.width,m.height,t.format,t.type);for(let n of t.layerUpdates){let t=m.data.subarray(n*e/m.data.BYTES_PER_ELEMENT,(n+1)*e/m.data.BYTES_PER_ELEMENT);c.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,n,m.width,m.height,1,h,g,t)}t.clearLayerUpdates()}else c.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,m.width,m.height,m.depth,h,g,m.data)}else c.texImage3D(o.TEXTURE_2D_ARRAY,0,_,m.width,m.height,m.depth,0,h,g,m.data);else if(t.isData3DTexture)b?(x&&c.texStorage3D(o.TEXTURE_3D,T,_,m.width,m.height,m.depth),S&&c.texSubImage3D(o.TEXTURE_3D,0,0,0,0,m.width,m.height,m.depth,h,g,m.data)):c.texImage3D(o.TEXTURE_3D,0,_,m.width,m.height,m.depth,0,h,g,m.data);else if(t.isFramebufferTexture){if(x)if(b)c.texStorage2D(o.TEXTURE_2D,T,_,m.width,m.height);else{let e=m.width,t=m.height;for(let n=0;n<T;n++)c.texImage2D(o.TEXTURE_2D,n,_,e,t,0,h,g,null),e>>=1,t>>=1}}else if(y.length>0){if(b&&x){let e=Ne(y[0]);c.texStorage2D(o.TEXTURE_2D,T,_,e.width,e.height)}for(let e=0,t=y.length;e<t;e++)v=y[e],b?S&&c.texSubImage2D(o.TEXTURE_2D,e,0,0,h,g,v):c.texImage2D(o.TEXTURE_2D,e,_,h,g,v);t.generateMipmaps=!1}else if(b){if(x){let e=Ne(m);c.texStorage2D(o.TEXTURE_2D,T,_,e.width,e.height)}S&&c.texSubImage2D(o.TEXTURE_2D,0,0,0,h,g,m)}else c.texImage2D(o.TEXTURE_2D,0,_,h,g,m);C(t)&&w(r),s.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function be(e,t,n){if(t.image.length!==6)return;let r=ge(e,t),i=t.source;c.bindTexture(o.TEXTURE_CUBE_MAP,e.__webglTexture,o.TEXTURE0+n);let a=l.get(i);if(i.version!==a.__version||r===!0){c.activeTexture(o.TEXTURE0+n);let e=xe.getPrimaries(xe.workingColorSpace),s=t.colorSpace===``?null:xe.getPrimaries(t.colorSpace),l=t.colorSpace===``||e===s?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,t.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,t.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let f=t.isCompressedTexture||t.image[0].isCompressedTexture,p=t.image[0]&&t.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=ee(t.image[e],!0,u.maxCubemapSize):m[e]=p?t.image[e].image:t.image[e],m[e]=Me(t,m[e]);let h=m[0],g=d.convert(t.format,t.colorSpace),_=d.convert(t.type),v=E(t.internalFormat,g,_,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=D(t,h);he(o.TEXTURE_CUBE_MAP,t);let T;if(f){y&&b&&c.texStorage2D(o.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){T=m[e].mipmaps;for(let n=0;n<T.length;n++){let r=T[n];t.format===1023?y?x&&c.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):c.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&c.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):c.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(T=t.mipmaps,y&&b){T.length>0&&S++;let e=Ne(m[0]);c.texStorage2D(o.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(p){y?x&&c.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,m[e].width,m[e].height,g,_,m[e].data):c.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,m[e].width,m[e].height,0,g,_,m[e].data);for(let t=0;t<T.length;t++){let n=T[t].image[e].image;y?x&&c.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):c.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&c.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,m[e]):c.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,m[e]);for(let t=0;t<T.length;t++){let n=T[t];y?x&&c.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):c.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}C(t)&&w(o.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Se(e,t,n,r,i,a){let s=d.convert(n.format,n.colorSpace),u=d.convert(n.type),f=E(n.internalFormat,s,u,n.colorSpace),p=l.get(t),h=l.get(n);if(h.__renderTarget=t,!p.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===o.TEXTURE_3D||i===o.TEXTURE_2D_ARRAY?c.texImage3D(i,a,f,e,n,t.depth,0,s,u,null):c.texImage2D(i,a,f,e,n,0,s,u,null)}c.bindFramebuffer(o.FRAMEBUFFER,e),F(t)?m.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,r,i,h.__webglTexture,0,Ae(t)):(i===o.TEXTURE_2D||i>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,r,i,h.__webglTexture,a),c.bindFramebuffer(o.FRAMEBUFFER,null)}function Ce(e,t,n){if(o.bindRenderbuffer(o.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=te(t.stencilBuffer,i),s=t.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,c=Ae(t);F(t)?m.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,c,a,t.width,t.height):n?o.renderbufferStorageMultisample(o.RENDERBUFFER,c,a,t.width,t.height):o.renderbufferStorage(o.RENDERBUFFER,a,t.width,t.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,s,o.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=d.convert(i.format,i.colorSpace),s=d.convert(i.type),c=E(i.internalFormat,a,s,i.colorSpace),l=Ae(t);n&&F(t)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,l,c,t.width,t.height):F(t)?m.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,l,c,t.width,t.height):o.renderbufferStorage(o.RENDERBUFFER,c,t.width,t.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function we(e,t){if(t&&t.isWebGLCubeRenderTarget)throw Error(`Depth Texture with cube render targets is not supported`);if(c.bindFramebuffer(o.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let n=l.get(t.depthTexture);n.__renderTarget=t,(!n.__webglTexture||t.depthTexture.image.width!==t.width||t.depthTexture.image.height!==t.height)&&(t.depthTexture.image.width=t.width,t.depthTexture.image.height=t.height,t.depthTexture.needsUpdate=!0),j(t.depthTexture,0);let r=n.__webglTexture,i=Ae(t);if(t.depthTexture.format===1026)F(t)?m.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,r,0,i):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,r,0);else if(t.depthTexture.format===1027)F(t)?m.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,r,0,i):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,r,0);else throw Error(`Unknown depthTexture format`)}function Te(e){let t=l.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)throw Error(`target.depthTexture not supported in Cube render targets`);let r=e.texture.mipmaps;r&&r.length>0?we(t.__webglFramebuffer[0],e):we(t.__webglFramebuffer,e)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(c.bindFramebuffer(o.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=o.createRenderbuffer(),Ce(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];o.bindRenderbuffer(o.RENDERBUFFER,i),o.framebufferRenderbuffer(o.FRAMEBUFFER,r,o.RENDERBUFFER,i)}}else{let n=e.texture.mipmaps;if(n&&n.length>0?c.bindFramebuffer(o.FRAMEBUFFER,t.__webglFramebuffer[0]):c.bindFramebuffer(o.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=o.createRenderbuffer(),Ce(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,r),o.framebufferRenderbuffer(o.FRAMEBUFFER,n,o.RENDERBUFFER,r)}}c.bindFramebuffer(o.FRAMEBUFFER,null)}function N(e,t,n){let r=l.get(e);t!==void 0&&Se(r.__webglFramebuffer,e,e.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),n!==void 0&&Te(e)}function Ee(e){let t=e.texture,n=l.get(e),r=l.get(t);e.addEventListener(`dispose`,re);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,s=i.length>1;if(s||(r.__webglTexture===void 0&&(r.__webglTexture=o.createTexture()),r.__version=t.version,p.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps&&t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=o.createFramebuffer()}else n.__webglFramebuffer[e]=o.createFramebuffer()}else{if(t.mipmaps&&t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=o.createFramebuffer()}else n.__webglFramebuffer=o.createFramebuffer();if(s)for(let e=0,t=i.length;e<t;e++){let t=l.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=o.createTexture(),p.memory.textures++)}if(e.samples>0&&F(e)===!1){n.__webglMultisampledFramebuffer=o.createFramebuffer(),n.__webglColorRenderbuffer=[],c.bindFramebuffer(o.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=d.convert(r.format,r.colorSpace),s=d.convert(r.type),c=E(r.internalFormat,a,s,r.colorSpace,e.isXRRenderTarget===!0),l=Ae(e);o.renderbufferStorageMultisample(o.RENDERBUFFER,l,c,e.width,e.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+t,o.RENDERBUFFER,n.__webglColorRenderbuffer[t])}o.bindRenderbuffer(o.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=o.createRenderbuffer(),Ce(n.__webglDepthRenderbuffer,e,!0)),c.bindFramebuffer(o.FRAMEBUFFER,null)}}if(a){c.bindTexture(o.TEXTURE_CUBE_MAP,r.__webglTexture),he(o.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps&&t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)Se(n.__webglFramebuffer[r][i],e,t,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else Se(n.__webglFramebuffer[r],e,t,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);C(t)&&w(o.TEXTURE_CUBE_MAP),c.unbindTexture()}else if(s){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=l.get(r),s=o.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(s=e.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),c.bindTexture(s,a.__webglTexture),he(s,r),Se(n.__webglFramebuffer,e,r,o.COLOR_ATTACHMENT0+t,s,0),C(r)&&w(s)}c.unbindTexture()}else{let i=o.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),c.bindTexture(i,r.__webglTexture),he(i,t),t.mipmaps&&t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)Se(n.__webglFramebuffer[r],e,t,o.COLOR_ATTACHMENT0,i,r);else Se(n.__webglFramebuffer,e,t,o.COLOR_ATTACHMENT0,i,0);C(t)&&w(i),c.unbindTexture()}e.depthBuffer&&Te(e)}function De(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(C(r)){let t=T(e),n=l.get(r).__webglTexture;c.bindTexture(t,n),w(t),c.unbindTexture()}}}let Oe=[],P=[];function ke(e){if(e.samples>0){if(F(e)===!1){let t=e.textures,n=e.width,r=e.height,i=o.COLOR_BUFFER_BIT,a=e.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,s=l.get(e),u=t.length>1;if(u)for(let e=0;e<t.length;e++)c.bindFramebuffer(o.FRAMEBUFFER,s.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+e,o.RENDERBUFFER,null),c.bindFramebuffer(o.FRAMEBUFFER,s.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+e,o.TEXTURE_2D,null,0);c.bindFramebuffer(o.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer);let d=e.texture.mipmaps;d&&d.length>0?c.bindFramebuffer(o.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):c.bindFramebuffer(o.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=o.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=o.STENCIL_BUFFER_BIT)),u){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,s.__webglColorRenderbuffer[c]);let e=l.get(t[c]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,e,0)}o.blitFramebuffer(0,0,n,r,0,0,n,r,i,o.NEAREST),h===!0&&(Oe.length=0,P.length=0,Oe.push(o.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.resolveDepthBuffer===!1&&(Oe.push(a),P.push(a),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,P)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Oe))}if(c.bindFramebuffer(o.READ_FRAMEBUFFER,null),c.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),u)for(let e=0;e<t.length;e++){c.bindFramebuffer(o.FRAMEBUFFER,s.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+e,o.RENDERBUFFER,s.__webglColorRenderbuffer[e]);let n=l.get(t[e]).__webglTexture;c.bindFramebuffer(o.FRAMEBUFFER,s.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+e,o.TEXTURE_2D,n,0)}c.bindFramebuffer(o.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.resolveDepthBuffer===!1&&h){let t=e.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[t])}}}function Ae(e){return Math.min(u.maxSamples,e.samples)}function F(e){let t=l.get(e);return e.samples>0&&s.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function je(e){let t=p.render.frame;_.get(e)!==t&&(_.set(e,t),e.update())}function Me(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(xe.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&console.warn(`THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):console.error(`THREE.WebGLTextures: Unsupported texture color space:`,n)),t}function Ne(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(g.width=e.naturalWidth||e.width,g.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(g.width=e.displayWidth,g.height=e.displayHeight):(g.width=e.width,g.height=e.height),g}this.allocateTextureUnit=k,this.resetTextureUnits=se,this.setTexture2D=j,this.setTexture2DArray=le,this.setTexture3D=ue,this.setTextureCube=M,this.rebindTextures=N,this.setupRenderTarget=Ee,this.updateRenderTargetMipmap=De,this.updateMultisampleRenderTarget=ke,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=F}function Ls(e,t){function n(n,r=``){let i,a=xe.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(a===`srgb`)if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496)if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Rs=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zs=`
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

}`,Bs=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new qr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new zn({vertexShader:Rs,fragmentShader:zs,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new L(new Jr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vs=class extends te{constructor(e,t){super();let n=this,r=null,i=1,a=null,c=`local-floor`,l=1,p=null,m=null,h=null,g=null,_=null,v=null,y=typeof XRWebGLBinding<`u`,b=new Bs,x={},S=t.getContextAttributes(),ee=null,C=null,w=[],T=[],E=new A,te=null,D=new Wn;D.viewport=new Ae;let ne=new Wn;ne.viewport=new Ae;let ie=[D,ne],O=new ki,ae=null,oe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=w[e];return t===void 0&&(t=new Qn,w[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=w[e];return t===void 0&&(t=new Qn,w[e]=t),t.getGripSpace()},this.getHand=function(e){let t=w[e];return t===void 0&&(t=new Qn,w[e]=t),t.getHandSpace()};function se(e){let t=T.indexOf(e.inputSource);if(t===-1)return;let n=w[t];n!==void 0&&(n.update(e.inputSource,e.frame,p||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function k(){r.removeEventListener(`select`,se),r.removeEventListener(`selectstart`,se),r.removeEventListener(`selectend`,se),r.removeEventListener(`squeeze`,se),r.removeEventListener(`squeezestart`,se),r.removeEventListener(`squeezeend`,se),r.removeEventListener(`end`,k),r.removeEventListener(`inputsourceschange`,ce);for(let e=0;e<w.length;e++){let t=T[e];t!==null&&(T[e]=null,w[e].disconnect(t))}ae=null,oe=null,b.reset();for(let e in x)delete x[e];e.setRenderTarget(ee),_=null,g=null,h=null,r=null,C=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(te),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){c=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return p||a},this.setReferenceSpace=function(e){p=e},this.getBaseLayer=function(){return g===null?_:g},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(m){if(r=m,r!==null){if(ee=e.getRenderTarget(),r.addEventListener(`select`,se),r.addEventListener(`selectstart`,se),r.addEventListener(`selectend`,se),r.addEventListener(`squeeze`,se),r.addEventListener(`squeezestart`,se),r.addEventListener(`squeezeend`,se),r.addEventListener(`end`,k),r.addEventListener(`inputsourceschange`,ce),S.xrCompatible!==!0&&await t.makeXRCompatible(),te=e.getPixelRatio(),e.getSize(E),y&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,c=null;S.depth&&(c=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=S.stencil?f:d,a=S.stencil?1020:s);let l={colorFormat:t.RGBA8,depthFormat:c,scaleFactor:i};h=this.getBinding(),g=h.createProjectionLayer(l),r.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),C=new je(g.textureWidth,g.textureHeight,{format:u,type:o,depthTexture:new Kr(g.textureWidth,g.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}else{let n={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:i};_=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),C=new je(_.framebufferWidth,_.framebufferHeight,{format:u,type:o,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(l),p=null,a=await r.requestReferenceSpace(c),he.setContext(r),he.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function ce(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=T.indexOf(n);r>=0&&(T[r]=null,w[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=T.indexOf(n);if(r===-1){for(let e=0;e<w.length;e++)if(e>=T.length){T.push(n),r=e;break}else if(T[e]===null){T[e]=n,r=e;break}if(r===-1)break}let i=w[r];i&&i.connect(n)}}let le=new j,ue=new j;function M(e,t,n){le.setFromMatrixPosition(t.matrixWorld),ue.setFromMatrixPosition(n.matrixWorld);let r=le.distanceTo(ue),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function de(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;b.texture!==null&&(b.depthNear>0&&(t=b.depthNear),b.depthFar>0&&(n=b.depthFar)),O.near=ne.near=D.near=t,O.far=ne.far=D.far=n,(ae!==O.near||oe!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),ae=O.near,oe=O.far),O.layers.mask=e.layers.mask|6,D.layers.mask=O.layers.mask&3,ne.layers.mask=O.layers.mask&5;let i=e.parent,a=O.cameras;de(O,i);for(let e=0;e<a.length;e++)de(a[e],i);a.length===2?M(O,D,ne):O.projectionMatrix.copy(D.projectionMatrix),fe(e,O,i)};function fe(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=re*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(g!==null||_!==null)return l},this.setFoveation=function(e){l=e,g!==null&&(g.fixedFoveation=e),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=e)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(O)},this.getCameraTexture=function(e){return x[e]};let pe=null;function me(t,i){if(m=i.getViewerPose(p||a),v=i,m!==null){let t=m.views;_!==null&&(e.setRenderTargetFramebuffer(C,_.framebuffer),e.setRenderTarget(C));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(_!==null)a=_.getViewport(r);else{let t=h.getViewSubImage(g,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(C,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(C))}let o=ie[n];o===void 0&&(o=new Wn,o.layers.enable(n),o.viewport=new Ae,ie[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&y){h=n.getBinding();let e=h.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&b.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&y){e.state.unbindTexture(),h=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=x[n];e||(e=new qr,x[n]=e);let t=h.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<w.length;e++){let t=T[e],n=w[e];t!==null&&n!==void 0&&n.update(t,i,p||a)}pe&&pe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),v=null}let he=new Wi;he.setAnimationLoop(me),this.setAnimationLoop=function(e){pe=e},this.dispose=function(){}}},Hs=new _t,Us=new st;function Ws(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Fn(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isMeshBasicMaterial||t.isMeshLambertMaterial?a(e,t):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,Hs.copy(o),Hs.x*=-1,Hs.y*=-1,Hs.z*=-1,a.isCubeTexture&&a.isRenderTargetTexture===!1&&(Hs.y*=-1,Hs.z*=-1),e.envMapRotation.value.setFromMatrix4(Us.makeRotationFromEuler(Hs)),e.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Gs(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(m(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return console.error(`THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(p(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=h(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=h(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?console.warn(`THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.`):console.warn(`THREE.WebGLRenderer: Unsupported uniform value type.`,e),t}function g(t){let n=t.target;n.removeEventListener(`dispose`,g);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:_}}var Ks=class{constructor(e={}){let{canvas:t=me(),context:n=null,depth:r=!0,stencil:i=!1,alpha:s=!1,antialias:c=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:m=!1}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);h=n.getContextAttributes().alpha}else h=s;let g=new Uint32Array(4),_=new Int32Array(4),v=null,y=null,S=[],ee=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,w=!1;this._outputColorSpace=b;let T=0,te=0,D=null,ne=-1,re=null,ie=new Ae,O=new Ae,ae=null,oe=new I(0),se=0,k=t.width,A=t.height,ce=1,le=null,ue=null,M=new Ae(0,0,k,A),de=new Ae(0,0,k,A),fe=!1,pe=new Lr,he=!1,ve=!1,ye=new st,be=new j,Se=new Ae,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function Te(){return D===null?ce:1}let N=n;function Ee(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:c,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r180`),t.addEventListener(`webglcontextlost`,$e,!1),t.addEventListener(`webglcontextrestored`,et,!1),t.addEventListener(`webglcontextcreationerror`,tt,!1),N===null){let t=`webgl2`;if(N=Ee(t,e),N===null)throw Ee(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw console.error(`THREE.WebGLRenderer: `+e.message),e}let De,Oe,P,ke,F,Me,Ne,Pe,Fe,Ie,Le,Re,ze,Be,Ve,He,Ue,We,Ge,Ke,qe,Je,Ye,Xe;function Ze(){De=new wa(N),De.init(),Je=new Ls(N,De),Oe=new $i(N,De,e,Je),P=new Fs(N,De),Oe.reversedDepthBuffer&&m&&P.buffers.depth.setReversed(!0),ke=new Da(N),F=new ys,Me=new Is(N,De,P,F,Oe,Je,ke),Ne=new ta(C),Pe=new Ca(C),Fe=new Gi(N),Ye=new Zi(N,Fe),Ie=new Ta(N,Fe,ke,Ye),Le=new ka(N,Ie,Fe,ke),Ge=new Oa(N,Oe,Me),He=new ea(F),Re=new vs(C,Ne,Pe,De,Oe,Ye,He),ze=new Ws(C,F),Be=new Cs,Ve=new As(De),We=new Xi(C,Ne,Pe,P,Le,h,u),Ue=new Ns(C,Le,Oe),Xe=new Gs(N,ke,Oe,P),Ke=new Qi(N,De,ke),qe=new Ea(N,De,ke),ke.programs=Re.programs,C.capabilities=Oe,C.extensions=De,C.properties=F,C.renderLists=Be,C.shadowMap=Ue,C.state=P,C.info=ke}Ze();let Qe=new Vs(C,N);this.xr=Qe,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=De.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=De.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(e){e!==void 0&&(ce=e,this.setSize(k,A,!1))},this.getSize=function(e){return e.set(k,A)},this.setSize=function(e,n,r=!0){if(Qe.isPresenting){console.warn(`THREE.WebGLRenderer: Can't change size while VR device is presenting.`);return}k=e,A=n,t.width=Math.floor(e*ce),t.height=Math.floor(n*ce),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),this.setViewport(0,0,e,n)},this.getDrawingBufferSize=function(e){return e.set(k*ce,A*ce).floor()},this.setDrawingBufferSize=function(e,n,r){k=e,A=n,ce=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.getCurrentViewport=function(e){return e.copy(ie)},this.getViewport=function(e){return e.copy(M)},this.setViewport=function(e,t,n,r){e.isVector4?M.set(e.x,e.y,e.z,e.w):M.set(e,t,n,r),P.viewport(ie.copy(M).multiplyScalar(ce).round())},this.getScissor=function(e){return e.copy(de)},this.setScissor=function(e,t,n,r){e.isVector4?de.set(e.x,e.y,e.z,e.w):de.set(e,t,n,r),P.scissor(O.copy(de).multiplyScalar(ce).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(e){P.setScissorTest(fe=e)},this.setOpaqueSort=function(e){le=e},this.setTransparentSort=function(e){ue=e},this.getClearColor=function(e){return e.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor(...arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(D!==null){let t=D.texture.format;e=t===1033||t===1031||t===1029}if(e){let e=D.texture.type,t=e===1009||e===1014||e===1012||e===1020||e===1017||e===1018,n=We.getClearColor(),r=We.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(g[0]=i,g[1]=a,g[2]=o,g[3]=r,N.clearBufferuiv(N.COLOR,0,g)):(_[0]=i,_[1]=a,_[2]=o,_[3]=r,N.clearBufferiv(N.COLOR,0,_))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,$e,!1),t.removeEventListener(`webglcontextrestored`,et,!1),t.removeEventListener(`webglcontextcreationerror`,tt,!1),We.dispose(),Be.dispose(),Ve.dispose(),F.dispose(),Ne.dispose(),Pe.dispose(),Le.dispose(),Ye.dispose(),Xe.dispose(),Re.dispose(),Qe.dispose(),Qe.removeEventListener(`sessionstart`,lt),Qe.removeEventListener(`sessionend`,ut),dt.stop()};function $e(e){e.preventDefault(),console.log(`THREE.WebGLRenderer: Context Lost.`),w=!0}function et(){console.log(`THREE.WebGLRenderer: Context Restored.`),w=!1;let e=ke.autoReset,t=Ue.enabled,n=Ue.autoUpdate,r=Ue.needsUpdate,i=Ue.type;Ze(),ke.autoReset=e,Ue.enabled=t,Ue.autoUpdate=n,Ue.needsUpdate=r,Ue.type=i}function tt(e){console.error(`THREE.WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function nt(e){let t=e.target;t.removeEventListener(`dispose`,nt),rt(t)}function rt(e){it(e),F.remove(e)}function it(e){let t=F.get(e).programs;t!==void 0&&(t.forEach(function(e){Re.releaseProgram(e)}),e.isShaderMaterial&&Re.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ce);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=bt(e,t,n,r,i);P.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ie.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Ye.setup(i,r,s,n,c);let h,g=Ke;if(c!==null&&(h=Fe.get(c),g=qe,g.setIndex(h)),i.isMesh)r.wireframe===!0?(P.setLineWidth(r.wireframeLinewidth*Te()),g.setMode(N.LINES)):g.setMode(N.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),P.setLineWidth(e*Te()),i.isLineSegments?g.setMode(N.LINES):i.isLineLoop?g.setMode(N.LINE_LOOP):g.setMode(N.LINE_STRIP)}else i.isPoints?g.setMode(N.POINTS):i.isSprite&&g.setMode(N.TRIANGLES);if(i.isBatchedMesh)if(i._multiDrawInstances!==null)ge(`THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection.`),g.renderMultiDrawInstances(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount,i._multiDrawInstances);else if(De.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Fe.get(c).bytesPerElement:1,o=F.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function at(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,_t(e,t,n),e.side=0,e.needsUpdate=!0,_t(e,t,n),e.side=2):_t(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),y=Ve.get(n),y.init(t),ee.push(y),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(y.pushLight(e),e.castShadow&&y.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(y.pushLight(e),e.castShadow&&y.pushShadow(e))}),y.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t)if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];at(a,n,e),r.add(a)}else at(t,n,e),r.add(t)}),y=ee.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){if(r.forEach(function(e){F.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0){t(e);return}setTimeout(n,10)}De.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ot=null;function ct(e){ot&&ot(e)}function lt(){dt.stop()}function ut(){dt.start()}let dt=new Wi;dt.setAnimationLoop(ct),typeof self<`u`&&dt.setContext(self),this.setAnimationLoop=function(e){ot=e,Qe.setAnimationLoop(e),e===null?dt.stop():dt.start()},Qe.addEventListener(`sessionstart`,lt),Qe.addEventListener(`sessionend`,ut),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){console.error(`THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(w===!0)return;if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Qe.enabled===!0&&Qe.isPresenting===!0&&(Qe.cameraAutoUpdate===!0&&Qe.updateCamera(t),t=Qe.getCamera()),e.isScene===!0&&e.onBeforeRender(C,e,t,D),y=Ve.get(e,ee.length),y.init(t),ee.push(y),ye.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),pe.setFromProjectionMatrix(ye,E,t.reversedDepth),ve=this.localClippingEnabled,he=He.init(this.clippingPlanes,ve),v=Be.get(e,S.length),v.init(),S.push(v),Qe.enabled===!0&&Qe.isPresenting===!0){let e=C.xr.getDepthSensingMesh();e!==null&&ft(e,t,-1/0,C.sortObjects)}ft(e,t,0,C.sortObjects),v.finish(),C.sortObjects===!0&&v.sort(le,ue),we=Qe.enabled===!1||Qe.isPresenting===!1||Qe.hasDepthSensing()===!1,we&&We.addToRenderList(v,e),this.info.render.frame++,he===!0&&He.beginShadows();let n=y.state.shadowsArray;Ue.render(n,e,t),he===!0&&He.endShadows(),this.info.autoReset===!0&&this.info.reset();let r=v.opaque,i=v.transmissive;if(y.setupLights(),t.isArrayCamera){let n=t.cameras;if(i.length>0)for(let t=0,a=n.length;t<a;t++){let a=n[t];mt(r,i,e,a)}we&&We.render(e);for(let t=0,r=n.length;t<r;t++){let r=n[t];pt(v,e,r,r.viewport)}}else i.length>0&&mt(r,i,e,t),we&&We.render(e),pt(v,e,t);D!==null&&te===0&&(Me.updateMultisampleRenderTarget(D),Me.updateRenderTargetMipmap(D)),e.isScene===!0&&e.onAfterRender(C,e,t),Ye.resetDefaultState(),ne=-1,re=null,ee.pop(),ee.length>0?(y=ee[ee.length-1],he===!0&&He.setGlobalState(C.clippingPlanes,y.state.camera)):y=null,S.pop(),v=S.length>0?S[S.length-1]:null};function ft(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)y.pushLight(e),e.castShadow&&y.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||pe.intersectsSprite(e)){r&&Se.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ye);let t=Le.update(e),i=e.material;i.visible&&v.push(e,t,i,n,Se.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||pe.intersectsObject(e))){let t=Le.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),Se.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Se.copy(e.boundingSphere.center)),Se.applyMatrix4(e.matrixWorld).applyMatrix4(ye)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&v.push(e,t,s,n,Se.z,o)}}else i.visible&&v.push(e,t,i,n,Se.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ft(i[e],t,n,r)}function pt(e,t,n,r){let i=e.opaque,a=e.transmissive,o=e.transparent;y.setupLightsView(n),he===!0&&He.setGlobalState(C.clippingPlanes,n),r&&P.viewport(ie.copy(r)),i.length>0&&ht(i,t,n),a.length>0&&ht(a,t,n),o.length>0&&ht(o,t,n),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function mt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[r.id]===void 0&&(y.state.transmissionRenderTarget[r.id]=new je(1,1,{generateMipmaps:!0,type:De.has(`EXT_color_buffer_half_float`)||De.has(`EXT_color_buffer_float`)?l:o,minFilter:a,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xe.workingColorSpace}));let s=y.state.transmissionRenderTarget[r.id],c=r.viewport||ie;s.setSize(c.z*C.transmissionResolutionScale,c.w*C.transmissionResolutionScale);let u=C.getRenderTarget(),d=C.getActiveCubeFace(),f=C.getActiveMipmapLevel();C.setRenderTarget(s),C.getClearColor(oe),se=C.getClearAlpha(),se<1&&C.setClearColor(16777215,.5),C.clear(),we&&We.render(n);let p=C.toneMapping;C.toneMapping=0;let m=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),y.setupLightsView(r),he===!0&&He.setGlobalState(C.clippingPlanes,r),ht(e,n,r),Me.updateMultisampleRenderTarget(s),Me.updateRenderTargetMipmap(s),De.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=a.object,s=a.geometry,c=a.material,l=a.group;if(c.side===2&&o.layers.test(r.layers)){let t=c.side;c.side=1,c.needsUpdate=!0,gt(o,n,r,s,c,l),c.side=t,c.needsUpdate=!0,e=!0}}e===!0&&(Me.updateMultisampleRenderTarget(s),Me.updateRenderTargetMipmap(s))}C.setRenderTarget(u,d,f),C.setClearColor(oe,se),m!==void 0&&(r.viewport=m),C.toneMapping=p}function ht(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=a.object,s=a.geometry,c=a.group,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&gt(o,t,n,s,l,c)}}function gt(e,t,n,r,i,a){e.onBeforeRender(C,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(C,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,C.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,C.renderBufferDirect(n,t,r,i,e,a),i.side=2):C.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(C,t,n,r,i,a)}function _t(e,t,n){t.isScene!==!0&&(t=Ce);let r=F.get(e),i=y.state.lights,a=y.state.shadowsArray,o=i.state.version,s=Re.getParameters(e,i.state,a,t,n),c=Re.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial?t.environment:null,r.fog=t.fog,r.envMap=(e.isMeshStandardMaterial?Pe:Ne).get(e.envMap||r.environment),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,nt),l=new Map,r.programs=l);let u=l.get(c);if(u!==void 0){if(r.currentProgram===u&&r.lightsStateVersion===o)return yt(e,s),u}else s.uniforms=Re.getUniforms(e),e.onBeforeCompile(s,C),u=Re.acquireProgram(s,c),l.set(c,u),r.uniforms=s.uniforms;let d=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(d.clippingPlanes=He.uniform),yt(e,s),r.needsLights=St(e),r.lightsStateVersion=o,r.needsLights&&(d.ambientLightColor.value=i.state.ambient,d.lightProbe.value=i.state.probe,d.directionalLights.value=i.state.directional,d.directionalLightShadows.value=i.state.directionalShadow,d.spotLights.value=i.state.spot,d.spotLightShadows.value=i.state.spotShadow,d.rectAreaLights.value=i.state.rectArea,d.ltc_1.value=i.state.rectAreaLTC1,d.ltc_2.value=i.state.rectAreaLTC2,d.pointLights.value=i.state.point,d.pointLightShadows.value=i.state.pointShadow,d.hemisphereLights.value=i.state.hemi,d.directionalShadowMap.value=i.state.directionalShadowMap,d.directionalShadowMatrix.value=i.state.directionalShadowMatrix,d.spotShadowMap.value=i.state.spotShadowMap,d.spotLightMatrix.value=i.state.spotLightMatrix,d.spotLightMap.value=i.state.spotLightMap,d.pointShadowMap.value=i.state.pointShadowMap,d.pointShadowMatrix.value=i.state.pointShadowMatrix),r.currentProgram=u,r.uniformsList=null,u}function vt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Lo.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function yt(e,t){let n=F.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function bt(e,t,n,r,i){t.isScene!==!0&&(t=Ce),Me.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial?t.environment:null,s=D===null?C.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:x,c=(r.isMeshStandardMaterial?Pe:Ne).get(r.envMap||o),l=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,u=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),d=!!n.morphAttributes.position,f=!!n.morphAttributes.normal,p=!!n.morphAttributes.color,m=0;r.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(m=C.toneMapping);let h=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,g=h===void 0?0:h.length,_=F.get(r),v=y.state.lights;if(he===!0&&(ve===!0||e!==re)){let t=e===re&&r.id===ne;He.setState(r,e,t)}let b=!1;r.version===_.__version?_.needsLights&&_.lightsStateVersion!==v.state.version?b=!0:_.outputColorSpace===s?i.isBatchedMesh&&_.batching===!1||!i.isBatchedMesh&&_.batching===!0||i.isBatchedMesh&&_.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&_.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&_.instancing===!1||!i.isInstancedMesh&&_.instancing===!0||i.isSkinnedMesh&&_.skinning===!1||!i.isSkinnedMesh&&_.skinning===!0||i.isInstancedMesh&&_.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&_.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&_.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&_.instancingMorph===!1&&i.morphTexture!==null?b=!0:_.envMap===c?r.fog===!0&&_.fog!==a||_.numClippingPlanes!==void 0&&(_.numClippingPlanes!==He.numPlanes||_.numIntersection!==He.numIntersection)?b=!0:_.vertexAlphas===l&&_.vertexTangents===u&&_.morphTargets===d&&_.morphNormals===f&&_.morphColors===p&&_.toneMapping===m?_.morphTargetsCount!==g&&(b=!0):b=!0:b=!0:b=!0:(b=!0,_.__version=r.version);let S=_.currentProgram;b===!0&&(S=_t(r,t,i));let ee=!1,w=!1,T=!1,E=S.getUniforms(),te=_.uniforms;if(P.useProgram(S.program)&&(ee=!0,w=!0,T=!0),r.id!==ne&&(ne=r.id,w=!0),ee||re!==e){P.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(N,`projectionMatrix`,e.projectionMatrix),E.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(N,be.setFromMatrixPosition(e.matrixWorld)),Oe.logarithmicDepthBuffer&&E.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(N,`isOrthographic`,e.isOrthographicCamera===!0),re!==e&&(re=e,w=!0,T=!0)}if(i.isSkinnedMesh){E.setOptional(N,i,`bindMatrix`),E.setOptional(N,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(N,`boneTexture`,e.boneTexture,Me))}i.isBatchedMesh&&(E.setOptional(N,i,`batchingTexture`),E.setValue(N,`batchingTexture`,i._matricesTexture,Me),E.setOptional(N,i,`batchingIdTexture`),E.setValue(N,`batchingIdTexture`,i._indirectTexture,Me),E.setOptional(N,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(N,`batchingColorTexture`,i._colorsTexture,Me));let ie=n.morphAttributes;if((ie.position!==void 0||ie.normal!==void 0||ie.color!==void 0)&&Ge.update(i,n,S),(w||_.receiveShadow!==i.receiveShadow)&&(_.receiveShadow=i.receiveShadow,E.setValue(N,`receiveShadow`,i.receiveShadow)),r.isMeshGouraudMaterial&&r.envMap!==null&&(te.envMap.value=c,te.flipEnvMap.value=c.isCubeTexture&&c.isRenderTargetTexture===!1?-1:1),r.isMeshStandardMaterial&&r.envMap===null&&t.environment!==null&&(te.envMapIntensity.value=t.environmentIntensity),w&&(E.setValue(N,`toneMappingExposure`,C.toneMappingExposure),_.needsLights&&xt(te,T),a&&r.fog===!0&&ze.refreshFogUniforms(te,a),ze.refreshMaterialUniforms(te,r,ce,A,y.state.transmissionRenderTarget[e.id]),Lo.upload(N,vt(_),te,Me)),r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Lo.upload(N,vt(_),te,Me),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(N,`center`,i.center),E.setValue(N,`modelViewMatrix`,i.modelViewMatrix),E.setValue(N,`normalMatrix`,i.normalMatrix),E.setValue(N,`modelMatrix`,i.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Xe.update(n,S),Xe.bind(n,S)}}return S}function xt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function St(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return te},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(e,t,n){let r=F.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),F.get(e.texture).__webglTexture=t,F.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=F.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0};let Ct=N.createFramebuffer();this.setRenderTarget=function(e,t=0,n=0){D=e,T=t,te=n;let r=!0,i=null,a=!1,o=!1;if(e){let s=F.get(e);if(s.__useDefaultFramebuffer!==void 0)P.bindFramebuffer(N.FRAMEBUFFER,null),r=!1;else if(s.__webglFramebuffer===void 0)Me.setupRenderTarget(e);else if(s.__hasExternalTextures)Me.rebindTextures(e,F.get(e.texture).__webglTexture,F.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(s.__boundDepthTexture!==t){if(t!==null&&F.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);Me.setupDepthRenderbuffer(e)}}let c=e.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(o=!0);let l=F.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(i=Array.isArray(l[t])?l[t][n]:l[t],a=!0):i=e.samples>0&&Me.useMultisampledRTT(e)===!1?F.get(e).__webglMultisampledFramebuffer:Array.isArray(l)?l[n]:l,ie.copy(e.viewport),O.copy(e.scissor),ae=e.scissorTest}else ie.copy(M).multiplyScalar(ce).floor(),O.copy(de).multiplyScalar(ce).floor(),ae=fe;if(n!==0&&(i=Ct),P.bindFramebuffer(N.FRAMEBUFFER,i)&&r&&P.drawBuffers(e,i),P.viewport(ie),P.scissor(O),P.setScissorTest(ae),a){let r=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(o){let r=t;for(let t=0;t<e.textures.length;t++){let i=F.get(e.textures[t]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,t.__webglTexture,n)}ne=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){P.bindFramebuffer(N.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(!Oe.textureFormatReadable(c)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!Oe.textureTypeReadable(l)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&(e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s),N.readPixels(t,n,r,i,Je.convert(c),Je.convert(l),a))}finally{let e=D===null?null:F.get(D).__webglFramebuffer;P.bindFramebuffer(N.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c)if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){P.bindFramebuffer(N.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(!Oe.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!Oe.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,d),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s),N.readPixels(t,n,r,i,Je.convert(l),Je.convert(u),0);let f=D===null?null:F.get(D).__webglFramebuffer;P.bindFramebuffer(N.FRAMEBUFFER,f);let p=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await _e(N,p,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,d),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.deleteBuffer(d),N.deleteSync(p),a}else throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Me.setTexture2D(e,0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),P.unbindTexture()};let wt=N.createFramebuffer(),Tt=N.createFramebuffer();this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=null){a===null&&(i===0?a=0:(ge(`WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels.`),a=i,i=0));let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Je.convert(t.format),_=Je.convert(t.type),v;t.isData3DTexture?(Me.setTexture3D(t,0),v=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Me.setTexture2DArray(t,0),v=N.TEXTURE_2D_ARRAY):(Me.setTexture2D(t,0),v=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let y=N.getParameter(N.UNPACK_ROW_LENGTH),b=N.getParameter(N.UNPACK_IMAGE_HEIGHT),x=N.getParameter(N.UNPACK_SKIP_PIXELS),S=N.getParameter(N.UNPACK_SKIP_ROWS),ee=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,h.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,h.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,l),N.pixelStorei(N.UNPACK_SKIP_ROWS,u),N.pixelStorei(N.UNPACK_SKIP_IMAGES,d);let C=e.isDataArrayTexture||e.isData3DTexture,w=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=F.get(e),r=F.get(t),h=F.get(n.__renderTarget),g=F.get(r.__renderTarget);P.bindFramebuffer(N.READ_FRAMEBUFFER,h.__webglFramebuffer),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)C&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(e).__webglTexture,i,d+n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(t).__webglTexture,a,m+n)),N.blitFramebuffer(l,u,o,s,f,p,o,s,N.DEPTH_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||F.has(e)){let n=F.get(e),r=F.get(t);P.bindFramebuffer(N.READ_FRAMEBUFFER,wt),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,Tt);for(let e=0;e<c;e++)C?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,n.__webglTexture,i),w?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,r.__webglTexture,a),i===0?w?N.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):N.copyTexSubImage2D(v,a,f,p,l,u,o,s):N.blitFramebuffer(l,u,o,s,f,p,o,s,N.COLOR_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else w?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h);N.pixelStorei(N.UNPACK_ROW_LENGTH,y),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,b),N.pixelStorei(N.UNPACK_SKIP_PIXELS,x),N.pixelStorei(N.UNPACK_SKIP_ROWS,S),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ee),a===0&&t.generateMipmaps&&N.generateMipmap(v),P.unbindTexture()},this.initRenderTarget=function(e){F.get(e).__webglFramebuffer===void 0&&Me.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Me.setTextureCube(e,0):e.isData3DTexture?Me.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Me.setTexture2DArray(e,0):Me.setTexture2D(e,0),P.unbindTexture()},this.resetState=function(){T=0,te=0,D=null,P.reset(),Ye.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return E}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(e),t.unpackColorSpace=xe._getUnpackColorSpace()}};function qs(e){return e.kind===`sound`&&typeof e.sound==`string`}function Js(e,t){return(1/10**((e+(0-e)/t)/20))**.6}var Ys=class{player;audioContext;master;groups=new Map;factories=new Map;active=new Map;detachListeners=[];masterGain=.8;constructor(e){this.player=e,this.detachListeners=[e.addTypedEventListener(`cue`,e=>{let{cue:t}=e.detail;qs(t)&&this.start(t,0)}),e.addTypedEventListener(`cueexit`,e=>{let{cue:t}=e.detail;qs(t)&&this.stop(t.id)}),e.addTypedEventListener(`frame`,t=>{if((t.detail.reason===`seek`||t.detail.reason===`init`)&&(this.stopAll(),e.isPlaying))for(let n of e.getActiveCues(`sound`))qs(n)&&n.sustain&&this.start(n,t.detail.time-n.start)}),e.addTypedEventListener(`statechange`,t=>{if(t.detail.state!==`playing`){this.stopAll();return}for(let t of e.getActiveCues(`sound`))qs(t)&&t.sustain&&this.start(t,e.currentTime-t.start)})]}define(e,t){if(!e.trim())throw Error(`Sound names cannot be empty`);return this.factories.set(e,t),this}async unlock(){if(typeof window>`u`)return;let e=window.AudioContext??window.webkitAudioContext;if(e){if(!this.audioContext){this.audioContext=new e,this.master=this.audioContext.createGain(),this.master.gain.value=this.masterGain;let t=this.audioContext.createDynamicsCompressor();t.threshold.value=-6,t.knee.value=0,t.ratio.value=20,t.attack.value=.001,t.release.value=.12;let n=this.audioContext.createGain();n.gain.value=1/Js(-6,20),this.master.connect(t),t.connect(n),n.connect(this.audioContext.destination)}return this.audioContext.state===`suspended`&&await this.audioContext.resume(),this.audioContext}}setMasterGain(e){return this.masterGain=Math.min(1,Math.max(0,e)),this.master&&this.audioContext&&this.master.gain.setTargetAtTime(this.masterGain,this.audioContext.currentTime,.015),this}setGroupGain(e,t){let n=this.getGroup(e);return n&&this.audioContext&&n.gain.setTargetAtTime(Math.min(2,Math.max(0,t)),this.audioContext.currentTime,.015),this}stopAll(){for(let e of[...this.active.keys()])this.stop(e)}destroy(){this.stopAll();for(let e of this.detachListeners)e();this.detachListeners=[],this.audioContext?.close(),this.audioContext=void 0,this.master=void 0,this.groups.clear()}getGroup(e=`sfx`){if(!this.audioContext||!this.master)return;let t=this.groups.get(e);if(t)return t;let n=this.audioContext.createGain();return n.connect(this.master),this.groups.set(e,n),n}start(e,t){if(this.active.has(e.id)||!this.audioContext)return;let n=this.factories.get(e.sound),r=this.getGroup(e.group);if(!n||!r)return;let i=this.audioContext.createGain();i.gain.value=e.gain??1,i.connect(r);let a=n({audioContext:this.audioContext,output:i,cue:e,offset:Math.max(0,t)}),o=a&&typeof a.stop==`function`?a:void 0;this.active.set(e.id,{handle:o,output:i})}stop(e){let t=this.active.get(e);if(t){this.active.delete(e);try{t.handle?.stop()}finally{t.output.disconnect()}}}};function Xs(e){return Math.min(1,Math.max(0,e))}var Zs=class extends Event{detail;constructor(e,t){super(e),this.detail=t}};function Qs(e,t){if(!Number.isFinite(e)||e<0)throw Error(`${t} must be a finite non-negative number`)}function $s(e,t){if(!e.id.trim())throw Error(`Timeline ids cannot be empty`);if(Qs(e.start,`${e.id}.start`),Qs(e.end,`${e.id}.end`),e.end<=e.start)throw Error(`${e.id}.end must be greater than start`);if(e.end>t)throw Error(`${e.id}.end exceeds the player duration`)}function ec(e,t,n){return t>=e.start&&(t<e.end||t===n&&e.end===n)}function tc(e,t=1/0){let n=new Set;return e.map(e=>{if($s(e,t),n.has(e.id))throw Error(`Duplicate voice cue id: ${e.id}`);n.add(e.id);for(let t of[`kind`,`speaker`,`text`,`delivery`])if(typeof e[t]!=`string`||!e[t].trim())throw Error(`${e.id}.${t} must be a non-empty string`);return{...e}})}var nc=class extends EventTarget{context;duration;loop;requestFrame;cancelFrame;shots=[];cues=[];activeShots=new Set;activeCueIds=new Set;frameHandle;lastFrameMs;timeValue=0;rateValue=1;stateValue=`paused`;constructor(e){if(super(),Qs(e.duration,`duration`),e.duration===0)throw Error(`duration must be greater than zero`);this.context=e.context,this.duration=e.duration,this.loop=e.loop??!1,this.requestFrame=e.requestFrame??(e=>requestAnimationFrame(e)),this.cancelFrame=e.cancelFrame??(e=>cancelAnimationFrame(e)),this.setPlaybackRate(e.playbackRate??1);for(let t of e.shots??[])this.addShot(t,!1);for(let t of e.cues??[])this.addCue(t,!1);this.reconcile(0,0,`init`,!0)}get currentTime(){return this.timeValue}get playbackRate(){return this.rateValue}get state(){return this.stateValue}get isPlaying(){return this.stateValue===`playing`}addTypedEventListener(e,t,n){let r=t;return this.addEventListener(e,r,n),()=>this.removeEventListener(e,r,n)}addShot(e,t=!0){if($s(e,this.duration),this.shots.some(t=>t.id===e.id))throw Error(`Duplicate shot id: ${e.id}`);return this.shots.push(e),this.shots.sort((e,t)=>e.start-t.start||e.end-t.end||e.id.localeCompare(t.id)),t&&this.reconcile(this.timeValue,this.timeValue,`init`,!0),this}addCue(e,t=!0){if($s(e,this.duration),this.cues.some(t=>t.id===e.id))throw Error(`Duplicate cue id: ${e.id}`);return this.cues.push({...e}),this.cues.sort((e,t)=>e.start-t.start||e.end-t.end||e.id.localeCompare(t.id)),t&&this.reconcile(this.timeValue,this.timeValue,`init`,!0),this}getShots(){return this.shots}getCues(){return this.cues}getActiveCues(e){return this.cues.filter(t=>this.activeCueIds.has(t.id)&&(!e||t.kind===e))}setPlaybackRate(e){if(!Number.isFinite(e)||e<=0||e>16)throw Error(`playbackRate must be greater than 0 and no more than 16`);return this.rateValue=e,this}play(){return this.stateValue===`playing`?this:(this.timeValue>=this.duration&&this.seek(0),this.stateValue=`playing`,this.lastFrameMs=void 0,this.emit(`statechange`,{state:this.stateValue}),this.frameHandle=this.requestFrame(this.onAnimationFrame),this)}pause(){return this.frameHandle!==void 0&&this.cancelFrame(this.frameHandle),this.frameHandle=void 0,this.lastFrameMs=void 0,this.stateValue!==`paused`&&(this.stateValue=`paused`,this.emit(`statechange`,{state:this.stateValue})),this}seek(e){Qs(e,`seek time`);let t=Math.min(e,this.duration),n=this.timeValue;return this.timeValue=t,this.stateValue===`ended`&&t<this.duration&&(this.stateValue=`paused`),this.reconcile(n,t,`seek`,!0),this}step(e){if(!Number.isFinite(e))throw Error(`step seconds must be finite`);this.pause();let t=this.timeValue;return this.timeValue=Math.min(this.duration,Math.max(0,t+e)),this.reconcile(t,this.timeValue,`step`,!0),this}refresh(){return this.reconcile(this.timeValue,this.timeValue,`init`,!0),this}destroy(){this.pause();let e=this.makeFrame(this.timeValue,this.timeValue,`init`);for(let t of[...this.shots].reverse())this.activeShots.has(t.id)&&t.leave?.(this.shotFrame(t,e));this.activeShots.clear(),this.activeCueIds.clear()}onAnimationFrame=e=>{if(this.stateValue!==`playing`)return;let t=this.timeValue,n=this.lastFrameMs===void 0?0:Math.max(0,Math.min(.25,(e-this.lastFrameMs)/1e3));this.lastFrameMs=e;let r=t+n*this.rateValue;if(r>=this.duration)if(this.timeValue=this.duration,this.reconcile(t,this.duration,`play`),this.loop){let t=r%this.duration,n=this.timeValue;this.timeValue=t,this.reconcile(n,t,`seek`,!0),this.lastFrameMs=e}else{this.stateValue=`ended`,this.frameHandle=void 0,this.lastFrameMs=void 0,this.emit(`statechange`,{state:this.stateValue});return}else this.timeValue=r,this.reconcile(t,r,`play`);this.frameHandle=this.requestFrame(this.onAnimationFrame)};reconcile(e,t,n,r=!1){let i=this.makeFrame(e,t,n),a=new Set(this.shots.filter(e=>ec(e,t,this.duration)).map(e=>e.id));for(let e of[...this.shots].reverse())this.activeShots.has(e.id)&&!a.has(e.id)&&e.leave?.(this.shotFrame(e,i));for(let e of this.shots)!this.activeShots.has(e.id)&&a.has(e.id)&&e.enter?.(this.shotFrame(e,i));this.activeShots.clear();for(let e of a)this.activeShots.add(e);for(let o of this.shots)a.has(o.id)&&(r||t!==e||n===`play`)&&o.update?.(this.shotFrame(o,i));let o=new Set(this.cues.filter(e=>ec(e,t,this.duration)).map(e=>e.id)),s=!1;for(let e of this.cues)this.activeCueIds.has(e.id)&&!o.has(e.id)&&(s=!0,this.emit(`cueexit`,{cue:e,frame:i}));for(let r of this.cues)!this.activeCueIds.has(r.id)&&o.has(r.id)&&(s=!0,this.emit(`cueenter`,{cue:r,frame:i})),(t>e&&r.start>=e&&r.start<t||n===`seek`&&r.fireOnSeek&&o.has(r.id))&&this.emit(`cue`,{cue:r,frame:i});this.activeCueIds.clear();for(let e of o)this.activeCueIds.add(e);(s||r)&&this.emit(`activecueschange`,{cues:this.getActiveCues(),frame:i}),this.emit(`frame`,i)}makeFrame(e,t,n){return{context:this.context,time:t,previousTime:e,delta:t-e,duration:this.duration,reason:n}}shotFrame(e,t){return{...t,shot:e,localTime:Math.max(0,t.time-e.start),progress:Xs((t.time-e.start)/(e.end-e.start))}}emit(e,t){this.dispatchEvent(new Zs(e,t))}},rc=class{options;detachFrame;resizeObserver;onWindowResize=()=>this.resize();constructor(e){this.options=e;let t=e.renderer.domElement;e.container.contains(t)||e.container.appendChild(t),this.detachFrame=e.player.addTypedEventListener(`frame`,()=>{e.renderer.render(e.scene,this.camera())}),e.autoResize!==!1&&(typeof ResizeObserver<`u`?(this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(e.container)):typeof window<`u`&&window.addEventListener(`resize`,this.onWindowResize)),this.resize(),e.player.refresh()}resize(){let e=typeof window>`u`?1:window.innerWidth,t=typeof window>`u`?1:window.innerHeight,n=Math.max(1,this.options.container.clientWidth||e||1),r=Math.max(1,this.options.container.clientHeight||t||1),i=Math.min(this.options.maxPixelRatio??2,typeof window>`u`?1:window.devicePixelRatio||1);this.options.renderer.setPixelRatio?.(i),this.options.renderer.setSize(n,r,!1);let a=this.camera();`aspect`in a&&(a.aspect=n/r),a.updateProjectionMatrix?.()}destroy(e=!1){this.detachFrame(),this.resizeObserver?.disconnect(),typeof window<`u`&&window.removeEventListener(`resize`,this.onWindowResize),e&&this.options.renderer.dispose?.()}camera(){return typeof this.options.camera==`function`?this.options.camera():this.options.camera}};function ic(e){let t=Math.max(0,Math.floor(e)),n=Math.floor(t/60);return`${String(n).padStart(2,`0`)}:${String(t%60).padStart(2,`0`)}`}function ac(e){let t=e;return typeof t.speaker==`string`&&typeof t.text==`string`}function oc(e){let t=e.container??document.body,n=document.createElement(`div`);n.className=`ab-cinematic-ui${e.className?` ${e.className}`:``}`,n.innerHTML=`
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
      <span class="ab-cinematic-time">00:00 / ${ic(e.player.duration)}</span>
      <input class="ab-cinematic-volume" data-action="volume" type="range" min="0" max="1" step="0.01" value="0.8" aria-label="音量">
      ${e.showFullscreen===!1?``:`<button type="button" data-action="fullscreen" aria-label="全屏">⛶</button>`}
    </div>`,t.appendChild(n);let r=n.querySelector(`[data-action="play"]`),i=n.querySelector(`[data-action="seek"]`),a=n.querySelector(`[data-action="volume"]`),o=n.querySelector(`[data-action="fullscreen"]`),s=n.querySelector(`.ab-cinematic-time`),c=n.querySelector(`.ab-cinematic-subtitle`),l=async()=>{await e.audio?.unlock(),e.player.isPlaying?e.player.pause():e.player.play()},u=()=>{e.player.seek(Number(i.value))},d=()=>{e.audio?.setMasterGain(Number(a.value))},f=()=>void t.requestFullscreen?.();r.addEventListener(`click`,l),i.addEventListener(`input`,u),a.addEventListener(`input`,d),o?.addEventListener(`click`,f);let p=[e.player.addTypedEventListener(`frame`,t=>{i.value=String(t.detail.time),s.textContent=`${ic(t.detail.time)} / ${ic(e.player.duration)}`}),e.player.addTypedEventListener(`statechange`,e=>{r.textContent=e.detail.state===`playing`?`Ⅱ`:`▶`,r.setAttribute(`aria-label`,e.detail.state===`playing`?`暂停`:`播放`)}),e.player.addTypedEventListener(`activecueschange`,e=>{c.textContent=e.detail.cues.filter(ac).map(e=>`【${e.speaker}】${e.text}`).join(`
`)})];return e.player.refresh(),{root:n,subtitle:c,destroy:()=>{for(let e of p)e();r.removeEventListener(`click`,l),i.removeEventListener(`input`,u),a.removeEventListener(`input`,d),o?.removeEventListener(`click`,f),n.remove()}}}var sc=Math.PI*2;function cc(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}function lc(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var uc=4,dc=.3,fc=new WeakMap;function pc(e,t){let n=e.sampleRate,r=Math.floor(uc*n),i=Math.floor(.06*n),a=e.createBuffer(2,r,n);for(let e=0;e<2;e++){let n=lc(cc(t)+e*7919),o=new Float32Array(r+i);if(t===`white`)for(let e=0;e<o.length;e++)o[e]=n()*2-1;else if(t===`pink`){let e=0,t=0,r=0,i=0,a=0,s=0,c=0;for(let l=0;l<o.length;l++){let u=n()*2-1;e=.99886*e+u*.0555179,t=.99332*t+u*.0750759,r=.969*r+u*.153852,i=.8665*i+u*.3104856,a=.55*a+u*.5329522,s=-.7616*s-u*.016898,o[l]=e+t+r+i+a+s+c+u*.5362,c=u*.115926}}else{let e=0;for(let t=0;t<o.length;t++)e=(e+.02*(n()*2-1))/1.02,o[t]=e}let s=0;for(let e=0;e<o.length;e++)s+=o[e]*o[e];let c=dc/Math.sqrt(s/o.length),l=a.getChannelData(e);for(let e=0;e<r;e++){let t=o[e]*c;l[e]=e<i?t+o[r+e]*c*(1-e/i):t}}return a}function mc(e,t){let n=fc.get(e);n||(n=new Map,fc.set(e,n));let r=n.get(t);return r||(r=pc(e,t),n.set(t,r)),r}var hc={cellar:2.1,shop:1.3,room:.8,alley:.55},gc=new WeakMap;function _c(e,t){let n=hc[t],r=e.sampleRate,i=Math.floor(n*r),a=e.createBuffer(2,i,r),o=Math.floor((t===`cellar`?.014:.006)*r);for(let e=0;e<2;e++){let s=lc(cc(t)+e*977),c=a.getChannelData(e),l=0;for(let e=o;e<i;e++){let t=(e-o)/r,i=.9-.78*Math.min(1,t/(n*.6));l+=i*(s()*2-1-l),c[e]=l/Math.sqrt(i/(2-i))*Math.exp(-6.91*t/n)}let u=t===`cellar`?9:6;for(let n=0;n<u;n++){let i=Math.floor((.004+s()*(t===`cellar`?.07:.04))*r);c[i]=c[i]+(s()>.5?1:-1)*(.9-n*.07)*(e===0?1:.85)}let d=0;for(let e=0;e<i;e++)d+=c[e]*c[e];let f=1/Math.sqrt(d);for(let e=0;e<i;e++)c[e]=c[e]*f}return a}function vc(e,t){let n=gc.get(e);n||(n=new Map,gc.set(e,n));let r=n.get(t);return r||(r=_c(e,t),n.set(t,r)),r}var V=class{ctx;sr;now;t0;offset;len;payload;rnd;bus;live=[];made=[];sends=new Map;constructor(e){this.ctx=e.audioContext,this.sr=this.ctx.sampleRate,this.now=this.ctx.currentTime,this.offset=Math.max(0,e.offset),this.t0=this.now-this.offset,this.len=e.cue.end-e.cue.start,this.payload=e.cue.payload??{},this.rnd=lc(cc(e.cue.id)),this.bus=this.ctx.createGain(),this.bus.connect(e.output),this.made.push(this.bus)}at(e){return this.t0+e}gain(e=1){let t=this.ctx.createGain();return t.gain.value=e,this.made.push(t),t}filter(e,t,n=.707){let r=this.ctx.createBiquadFilter();return r.type=e,r.frequency.value=t,r.Q.value=n,this.made.push(r),r}pan(e){let t=this.ctx.createStereoPanner();return t.pan.value=e,this.made.push(t),t}osc(e,t){let n=this.ctx.createOscillator();return n.type=e,n.frequency.value=t,this.made.push(n),n}noise(e,t=1){let n=this.ctx.createBufferSource();return n.buffer=mc(this.ctx,e),n.loop=!0,n.playbackRate.value=t,this.made.push(n),n}wire(...e){for(let t=1;t<e.length;t++)e[t-1].connect(e[t]);return e[e.length-1]}mod(e,t,n){let r=this.gain(n);e.connect(r),r.connect(t)}loop(e,t,n=0){let r=Math.max(2,Math.round(e*this.sr)),i=this.ctx.createBuffer(1,r,this.sr),a=i.getChannelData(0);for(let e=0;e<r;e++)a[e]=t(e/r);return this.playLoop(i,e,n)}loopBuffer(e,t,n=0){let r=Math.max(2,Math.round(e*this.sr)),i=this.ctx.createBuffer(1,r,this.sr);return t(i.getChannelData(0),this.sr),this.playLoop(i,e,n)}playLoop(e,t,n){let r=this.ctx.createBufferSource();r.buffer=e,r.loop=!0,this.made.push(r),this.live.push(r);let i=((n+this.offset/t)%1+1)%1;return r.start(this.now,i*t),r.stop(this.t0+this.len+.05),r}run(e,t,n,r=0){let i=this.t0+n;if(i<=this.now)return!1;let a=Math.max(this.now,this.t0+t);return r>0&&e instanceof AudioBufferSourceNode?e.start(a,r):e.start(a),e.stop(i),this.live.push(e),!0}line(e,t,n=!1){let r=this.offset,i=(e,t,r)=>n?e*(t/e)**+r:e+(t-e)*r,[a,o]=t[0];a>r&&e.setValueAtTime(o,this.t0+a);let s=o;if(r>a){s=t[t.length-1][1];for(let e=1;e<t.length;e++)if(r<=t[e][0]){let[n,a]=t[e-1],[o,c]=t[e];s=i(a,c,(r-n)/(o-n));break}}e.setValueAtTime(s,this.now);for(let[i,a]of t)i<=r||(n?e.exponentialRampToValueAtTime(Math.max(1e-4,a),this.t0+i):e.linearRampToValueAtTime(a,this.t0+i))}fade(e,t,n,r=1){let i=Math.min(t,this.len*.45),a=Math.min(n,this.len*.45);this.line(e,[[0,0],[i,r],[this.len-a,r],[this.len,0]])}hit(e,t,n,r,i,a=0){let o=this.t0+t,s=o+r+a,c=Math.max(0,this.now-o),l=c<r?n*c/r:c<r+a?n:n*Math.exp(-(c-r-a)/i);e.setValueAtTime(l,this.now),c<r?e.linearRampToValueAtTime(n,o+r):a>0&&c<r+a&&e.setValueAtTime(n,s),e.setTargetAtTime(0,Math.max(this.now,s),i)}burst(e,t,n){let r=n.attack??.001,i=n.decay??.03,a=n.hold??0,o=r+a+i*9+.02;if(this.at(t)+o<=this.now)return;let s=this.gain(0),c=this.noise(n.colour??`white`,n.rate??1),l=this.filter(n.type??`bandpass`,n.f??1e3,n.q??.8);n.f1!==void 0&&this.line(l.frequency,[[t,n.f??1e3],[t+(n.sweep??r+i),n.f1]],!0),this.wire(c,l,s,e),this.run(c,t,t+o,this.rnd()*uc*.9),this.hit(s.gain,t,n.peak??1,r,i,a)}tone(e,t,n){let r=n.attack??.002,i=n.decay??.05,a=n.hold??0,o=r+a+i*9+.02;if(this.at(t)+o<=this.now)return;let s=this.gain(0),c=this.osc(n.wave??`sine`,n.f);n.f1!==void 0&&this.line(c.frequency,[[t,n.f],[t+(n.glide??r+i),n.f1]],!0),this.wire(c,s,e),this.run(c,t,t+o),this.hit(s.gain,t,n.peak??1,r,i,a)}partials(e,t,n,r=.001){for(let[i,a,o]of n)this.tone(e,t,{f:i,peak:a,attack:r,decay:o})}mix(e,t,n=1){let r=this.gain(n);r.connect(this.bus);let i=this.sends.get(e);if(!i){let t=this.ctx.createConvolver();t.normalize=!1,t.buffer=vc(this.ctx,e);let n=this.gain(1);i=this.gain(1),this.wire(i,t,n,this.bus),this.made.push(t,n,i),this.sends.set(e,i)}return this.wire(r,this.gain(t),i),r}handle(){return{stop:()=>this.stop()}}stop(){for(let e of this.live)try{e.stop()}catch{}this.live.length=0;for(let e of this.made)try{e.disconnect()}catch{}this.made.length=0}};function yc(e,t,n,r,i,a,o){let s=Math.floor(n*t),c=Math.min(e.length-s,Math.floor(a*9*t)),l=Math.max(1,Math.floor(.0015*t)),u=0;for(let n=0;n<c;n++){let c=n/t;u+=sc*(r+(i-r)*Math.min(1,c/(a*1.5)))/t,e[s+n]=e[s+n]+Math.sin(u)*Math.exp(-c/a)*o*Math.min(1,n/l)}}var bc=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t,xc=(e,t)=>typeof e==`string`?e:t;function Sc(e,t,n,r,i){let a=e.gain(0),o=e.osc(`sawtooth`,40);e.line(o.frequency,[[n,52+e.rnd()*14],[n+r*.5,34+e.rnd()*10],[n+r,22]],!0),e.mod(e.loop(1.3,e=>.75+.5*Math.sin(sc*e*7+Math.sin(sc*e*3)*2),e.rnd()),o.frequency,9);let s=e.gain(1);o.connect(e.filter(`bandpass`,1150,7)).connect(s),o.connect(e.filter(`bandpass`,2600,9)).connect(s),s.connect(a).connect(t),e.run(o,n,n+r+.05),e.line(a.gain,[[n,0],[n+r*.2,i],[n+r*.75,i*.7],[n+r,0]])}function Cc(e,t,n,r,i,a){let o=e.osc(`sine`,n),s=e.gain(0);e.wire(o,s,e.pan(i),t),e.run(o,0,e.len),e.mod(e.loop(r,e=>{let t=e*r,n=t%.0332;return t<.1&&n<.0166?Math.sin(Math.PI*n/.0166):0},e.rnd()),s.gain,a)}var wc=e=>{let t=new V(e),n=xc(t.payload.surface,`stone`),r=.92+t.rnd()*.16;if(n===`wood`){let e=t.mix(`room`,.22);t.burst(e,0,{colour:`pink`,f:420*r,q:1.2,decay:.028,peak:1}),t.tone(e,0,{f:150*r,f1:105,decay:.045,peak:.6}),t.burst(e,.07,{colour:`pink`,f:700*r,q:1,decay:.02,peak:.3})}else if(n===`concrete`){let e=t.mix(`cellar`,.3);t.burst(e,0,{f:1100*r,q:.8,decay:.012,peak:.9}),t.tone(e,0,{f:88*r,f1:62,decay:.022,peak:.45}),t.burst(e,.06,{f:3e3*r,q:.9,decay:.02,peak:.12})}else{let e=t.mix(`alley`,.25);t.burst(e,0,{colour:`pink`,f:760*r,q:.9,decay:.018,peak:1}),t.tone(e,0,{f:96*r,f1:70,decay:.03,peak:.5}),t.burst(e,.08,{type:`highpass`,f:2600,q:.7,attack:.008,decay:.025,peak:.14})}return t.handle()},Tc=e=>{let t=new V(e);if(xc(t.payload.kind,`wood`)===`steel`){let e=t.mix(`cellar`,.6);t.payload.open===!0?(t.burst(e,0,{f:1700,q:1.5,decay:.006,peak:.6}),t.tone(e,0,{f:170,decay:.03,peak:.4}),Sc(t,e,.08,Math.max(.2,Math.min(.75,t.len-.3)),.35)):(t.tone(e,0,{f:110,f1:60,decay:.09,peak:.9}),t.burst(e,0,{f:2400,q:.9,decay:.03,peak:.5}),t.partials(e,0,[[310,.5,.5],[742,.4,.4],[1180,.3,.3],[1890,.2,.2],[2630,.12,.15]]),t.burst(e,.03,{f:3400,q:2,decay:.006,peak:.3}))}else{let e=t.mix(`alley`,.4);t.tone(e,0,{f:75,f1:48,decay:.12,peak:1}),t.burst(e,0,{colour:`pink`,type:`lowpass`,f:500,q:.7,decay:.06,peak:.7}),t.burst(e,.03,{f:1800,q:2,decay:.008,peak:.3})}return t.handle()},Ec=e=>{let t=new V(e),n=bc(t.payload.dur,1.8);return Sc(t,t.mix(`alley`,.3),0,n,1),t.handle()},Dc=e=>{let t=new V(e),n=.9+t.rnd()*.2,r=t.mix(`cellar`,.12);return t.burst(r,0,{f:3800*n,q:2.5,decay:.0035,peak:1}),t.tone(r,0,{f:2900*n,decay:.008,peak:.35}),t.tone(r,0,{f:420,decay:.005,peak:.3}),t.handle()},Oc=e=>{let t=new V(e),n=.9+t.rnd()*.2,r=t.mix(`cellar`,.1);return t.tone(r,0,{f:520*n,f1:380,decay:.012,peak:.6}),t.burst(r,0,{colour:`pink`,f:1800,q:1,decay:.01,peak:.5}),t.burst(r,.005,{type:`highpass`,f:3200,q:.7,attack:.004,decay:.012,peak:.1}),t.handle()},kc=e=>{let t=new V(e),n=.92+t.rnd()*.16,r=t.mix(`cellar`,.12);return t.burst(r,0,{f:2400*n,q:2,decay:.004,peak:1}),t.tone(r,0,{f:260*n,f1:200,decay:.014,peak:.6}),t.tone(r,.004,{f:4100*n,decay:.02,peak:.15}),t.handle()},Ac=e=>{let t=new V(e),n=t.mix(`cellar`,.15);return t.burst(n,0,{f:1900,q:1.2,decay:.006,peak:1}),t.tone(n,0,{f:190,f1:140,decay:.025,peak:.8}),t.partials(n,0,[[1700,.2,.05],[2600,.12,.035]]),t.handle()},jc=e=>{let t=new V(e),n=t.mix(`cellar`,.15);for(let[e,r]of[[.02,.7],[.2,1]])t.burst(n,e,{f:2100,q:1.5,decay:.005,peak:r}),t.tone(n,e,{f:230,f1:170,decay:.02,peak:.6*r}),t.partials(n,e,[[1500,.18*r,.04],[2900,.1*r,.03]]),t.burst(n,e+.01,{type:`highpass`,f:3500,q:.7,decay:.02,peak:.15*r});return t.handle()},Mc=e=>{let t=new V(e),n=.9+t.rnd()*.25,r=t.mix(xc(t.payload.room,`shop`)===`cellar`?`cellar`:`shop`,.2);return t.burst(r,0,{f:2500,q:1,decay:.003,peak:.8}),t.tone(r,0,{f:160,decay:.03,peak:.5}),t.partials(r,0,[[523*n,.5,.18],[1370*n,.4,.12],[2210*n,.3,.09],[3350*n,.2,.06],[4890*n,.12,.04]]),t.handle()},Nc=e=>{let t=new V(e),n=.9+t.rnd()*.2,r=t.mix(`shop`,.15);return t.burst(r,0,{f:4200,q:1.5,decay:.002,peak:.5}),t.partials(r,0,[[3100*n,1,.1],[5200*n,.5,.06],[7400*n,.25,.04]]),t.handle()},Pc=e=>{let t=new V(e),n=t.mix(`cellar`,.12);return t.tone(n,0,{f:300,f1:240,decay:.015,peak:.7}),t.burst(n,0,{colour:`pink`,f:1500,q:1,decay:.01,peak:.6}),t.handle()},Fc=e=>{let t=new V(e),n=.96+t.rnd()*.08,r=t.mix(`room`,.2);return t.partials(r,0,[[2637*n,1,.09],[4186*n,.6,.06],[6272*n,.35,.04],[7902*n,.2,.03]]),t.tone(r,0,{f:180,decay:.015,peak:.4}),t.handle()},Ic=e=>{let t=new V(e),n=.9+t.rnd()*.2,r=t.mix(`room`,.15);return t.burst(r,0,{colour:`pink`,f:900*n,q:1,decay:.012,peak:1}),t.tone(r,0,{f:210*n,f1:150,decay:.03,peak:.8}),t.partials(r,0,[[3100*n,.15,.04],[4700*n,.1,.03]]),t.handle()},Lc=e=>{let t=new V(e),n=t.mix(`cellar`,.15),r=(e,r)=>{t.burst(n,e,{f:3e3,q:1,decay:.004,peak:.7*r}),t.tone(n,e,{f:240,decay:.02,peak:.5*r}),t.partials(n,e,[[1250,.5*r,.09],[2100,.45*r,.07],[3400,.3*r,.06],[5200,.2*r,.05]])};return r(0,1),r(.13,.3),t.handle()},Rc=e=>{let t=new V(e),n=t.mix(`cellar`,.08);for(let e=0;e<11;e++)t.burst(n,.05+t.rnd()*.95,{f:4500+t.rnd()*3e3,q:3,decay:.002,peak:.3+t.rnd()*.7});return t.handle()},zc=e=>{let t=new V(e),n=t.mix(`cellar`,.1);return t.burst(n,0,{f:2400,q:.8,attack:.06,decay:.09,peak:.7}),t.burst(n,.02,{colour:`pink`,type:`lowpass`,f:500,q:.7,attack:.08,decay:.1,peak:.6}),t.burst(n,0,{type:`highpass`,f:5e3,q:.7,attack:.05,decay:.07,peak:.15}),t.handle()},Bc=e=>{let t=new V(e),n=t.mix(`shop`,.12);return t.burst(n,0,{f:4200,q:.7,attack:.07,decay:.09,peak:1}),t.burst(n,.01,{colour:`pink`,f:1200,q:.8,attack:.07,decay:.08,peak:.4}),t.handle()},Vc=e=>{let t=new V(e),n=bc(t.payload.dur,.6),r=t.gain(0),i=t.noise(`pink`);t.wire(i,t.filter(`bandpass`,1400,.5),r,t.bus),t.run(i,0,n+.1,t.rnd()*3);let a=2+Math.floor(t.rnd()*2),o=[[0,0]];for(let e=0;e<a;e++){let r=(e+.5)/a*n;o.push([r-.07,.1],[r,.5+t.rnd()*.5],[r+.09,.12])}return o.push([n,0]),t.line(r.gain,o),t.handle()},Hc=e=>{let t=new V(e),n=t.mix(`room`,.2);for(let e of[0,.17,.35,.52,.7])t.burst(n,e,{f:2600,q:3,decay:.004,peak:.4});return t.tone(n,.82,{f:140,f1:90,decay:.05,peak:.9}),t.burst(n,.82,{colour:`pink`,type:`lowpass`,f:600,q:.7,decay:.04,peak:.6}),Sc(t,n,.9,1.1,.22),t.handle()},Uc=e=>{let t=new V(e),n=t.mix(`shop`,.2);return t.burst(n,0,{f:3200,q:1.5,decay:.003,peak:1}),t.tone(n,0,{f:120,decay:.03,peak:.6}),t.burst(n,.004,{colour:`pink`,type:`lowpass`,f:400,q:.7,decay:.02,peak:.4}),t.handle()},Wc=e=>{let t=new V(e),n=bc(t.payload.dur,2),r=t.gain(0);r.connect(t.mix(`room`,.15));let i=t.noise(`white`),a=t.filter(`bandpass`,520,2.5);t.line(a.frequency,[[0,520],[n,1500]],!0),t.wire(i,a,t.gain(.9),r),t.run(i,0,n+.1,t.rnd()*3);let o=t.noise(`white`);t.wire(o,t.filter(`highpass`,4e3,.7),t.gain(.1),r),t.run(o,0,n+.1,t.rnd()*3);for(let e=0;e<16;e++){let e=700+t.rnd()*1500;t.tone(r,.1+t.rnd()*(n-.25),{f:e,f1:e*1.5,glide:.02,attack:.003,decay:.012,peak:.25+t.rnd()*.2})}return t.line(r.gain,[[0,0],[.15,1],[n-.25,1],[n,0]]),t.handle()},Gc=e=>{let t=new V(e),n=t.mix(`room`,.15);for(let[e,r]of[[0,1318.5],[.14,1975.5]])t.tone(n,e,{f:r,attack:.004,decay:.22,peak:.8}),t.tone(n,e,{f:r*2,attack:.004,decay:.1,peak:.15});return t.handle()},Kc=e=>{let t=new V(e),n=t.gain(0),r=Math.min(bc(t.payload.motor,t.len),t.len);t.line(n.gain,[[0,0],[1.4,1],[r-.3,1],[r,0]]),n.connect(t.mix(`shop`,.12));let i=(e,r,i,a)=>{let o=t.osc(e,r);t.line(o.frequency,[[0,r*.35],[1.5,r]],!0),a?t.wire(o,t.filter(`lowpass`,a,.7),t.gain(i),n):t.wire(o,t.gain(i),n),t.run(o,0,t.len)};i(`sawtooth`,97,.4,420),i(`sine`,194,.2),i(`sine`,1240,.1),i(`triangle`,2480,.035);let a=t.gain(0);t.line(a.gain,[[0,0],[1.2,0],[1.9,1]]),a.connect(n);let o=t.noise(`white`),s=t.gain(.45);t.wire(o,t.filter(`bandpass`,3200,.9),s,a),t.run(o,0,t.len,t.rnd()*3),t.mod(t.loop(.045,e=>.5+.5*Math.sin(sc*e)),s.gain,.3);let c=t.noise(`pink`);return t.wire(c,t.filter(`bandpass`,1400,.6),t.gain(.35),a),t.run(c,0,t.len,t.rnd()*3),t.handle()},qc=e=>{let t=new V(e),n=t.gain(0);n.connect(t.mix(`shop`,.12)),t.line(n.gain,[[0,0],[.25,1],[1.6,.25],[t.len,0]]);let r=(e,r,i,a)=>{let o=t.osc(e,r);t.line(o.frequency,[[0,r],[1.9,r*.1]],!0),a?t.wire(o,t.filter(`lowpass`,a,.7),t.gain(i),n):t.wire(o,t.gain(i),n),t.run(o,0,t.len)};r(`sawtooth`,97,.4,420),r(`sine`,194,.2),r(`sine`,1240,.1),r(`triangle`,2480,.035);let i=t.noise(`white`),a=t.gain(.45);t.wire(i,t.filter(`bandpass`,3200,.9),a,n),t.run(i,0,.9,t.rnd()*3),t.line(a.gain,[[0,.45],[.6,0]]);let o=t.noise(`pink`),s=t.gain(.35);return t.wire(o,t.filter(`bandpass`,1400,.6),s,n),t.run(o,0,.9,t.rnd()*3),t.line(s.gain,[[0,.35],[.6,0]]),t.handle()},Jc=e=>{let t=new V(e),n=xc(t.payload.kind,`alley`),r=t.gain(0);t.fade(r.gain,.8,1.2),r.connect(t.bus);let i=(e,n,i,a,o,s)=>{let c=t.noise(e),l=t.gain(o);t.wire(c,t.filter(n,i,a),l,r),t.run(c,0,t.len,t.rnd()*3),s&&t.mod(t.loop(s[0],e=>.5+.5*Math.sin(sc*e),t.rnd()),l.gain,o*s[1])},a=(e,n)=>{let i=t.osc(`sine`,e);t.wire(i,t.gain(n),r),t.run(i,0,t.len)},o=(e,n,i,a)=>{let o=t.noise(`white`),s=t.gain(0);t.wire(o,t.filter(`bandpass`,e,6),s,r),t.run(o,0,t.len,t.rnd()*3),t.mod(t.loop(2,e=>e<.08?Math.exp(-e*2/i):0,n),s.gain,a)};if(n===`alley`)i(`brown`,`lowpass`,180,.7,1),i(`pink`,`bandpass`,500,.5,.35,[7.3,.6]),i(`white`,`highpass`,3e3,.7,.03,[5.1,.8]),t.payload.night===!0&&(Cc(t,r,4300,.42,-.5,.05),Cc(t,r,3850,.61,.6,.04),Cc(t,r,4750,.53,.1,.025));else if(n===`room`)i(`brown`,`lowpass`,140,.7,.9),i(`pink`,`bandpass`,380,.5,.1),o(2600,0,.007,.5),o(1700,.5,.009,.5);else if(n===`shop`)i(`brown`,`lowpass`,160,.7,.9),i(`pink`,`bandpass`,320,.4,.25),a(100,.1),a(200,.04);else{i(`brown`,`lowpass`,120,.7,1),i(`pink`,`bandpass`,300,.5,.12),a(50,.08),a(100,.03);let e=t.loopBuffer(11.3,(e,t)=>{let n=lc(77123);for(let r=0;r<5;r++){let i=1300+n()*900;yc(e,t,.6+r*2.1+n()*1.2,i,i*1.5,.022,.5+n()*.5)}},t.rnd()),n=t.gain(.5);t.line(n.gain,[[0,.5],[t.len-1.7,.5],[t.len-1.5,0]]),t.wire(e,n,t.mix(`cellar`,.5))}return t.handle()},Yc=e=>{let t=new V(e),n=t.gain(0);t.fade(n.gain,.25,.6);let r=t.filter(`bandpass`,1500,.55);t.wire(r,n,t.mix(`alley`,.5));let i=t.noise(`white`);t.wire(i,t.filter(`bandpass`,2500,.5),t.gain(.1),r),t.run(i,0,t.len,t.rnd()*3);let a=new Float32Array(801),o=lc(4242);for(let e=0;e<800;){let t=3+Math.floor(o()*5);for(let n=0;n<t&&e<800;n++){let t=1+Math.floor(o()*3);for(let n=0;n<t&&e<800;n++){let t=9+Math.floor(o()*14),n=.35+o()*.65;for(let r=0;r<t&&e<800;r++,e++)a[e]=n*Math.sin(Math.PI*(r+.5)/t);e+=2+Math.floor(o()*5)}e+=5+Math.floor(o()*8)}e+=25+Math.floor(o()*35)}a[800]=a[0];let s=t.loop(8,e=>{let t=e*800,n=Math.floor(t);return a[n]+(a[n+1]-a[n])*(t-n)},0),c=t.gain(0);t.line(c.gain,[[0,0],[3.1,0],[3.4,1]]),c.connect(r);let l=t.noise(`pink`),u=t.gain(0);t.wire(l,t.filter(`bandpass`,1100,1.2),u,c),t.run(l,0,t.len,t.rnd()*3),t.mod(s,u.gain,1);let d=t.noise(`pink`),f=t.gain(0);t.wire(d,t.filter(`bandpass`,2300,2),f,c),t.run(d,0,t.len,t.rnd()*3),t.mod(s,f.gain,.4),[392,523.25,659.25,783.99].forEach((e,n)=>{t.tone(r,.2+n*.36,{f:e,attack:.006,decay:.3,peak:.5}),t.tone(r,.2+n*.36,{f:e*3,attack:.004,decay:.1,peak:.1})});for(let e=0;e<3;e++)t.tone(r,2.1+e*.45,{f:1e3,attack:.003,hold:.07,decay:.01,peak:.35});return t.handle()},Xc=e=>{let t=new V(e),n=t.gain(0);t.fade(n.gain,.3,.5),n.connect(t.bus);let r=Math.PI/5.2,i=bc(t.payload.phase,0),a=t.noise(`pink`),o=t.gain(0);t.wire(a,t.filter(`bandpass`,600,.7),o,n),t.run(a,0,t.len,t.rnd()*3),t.mod(t.loop(r,e=>Math.sin(Math.PI*e)**2,i),o.gain,.8);let s=t.noise(`white`),c=t.gain(0);return t.wire(s,t.filter(`highpass`,2500,.7),c,n),t.run(s,0,t.len,t.rnd()*3),t.mod(t.loop(r,e=>Math.sin(Math.PI*e)**4,i),c.gain,.12),t.handle()},Zc=e=>{let t=new V(e),n=t.gain(0);t.fade(n.gain,.4,.6),n.connect(t.bus);let r=new Float32Array(301),i=lc(99),a=.5;for(let e=0;e<300;e++)a=Math.min(1,Math.max(.25,a+(i()-.5)*.5)),r[e]=a;r[300]=r[0];let o=t.noise(`white`),s=t.gain(.5);t.wire(o,t.filter(`bandpass`,6e3,.6),s,n),t.run(o,0,t.len,t.rnd()*3),t.mod(t.loop(3.1,e=>{let t=e*300,n=Math.floor(t);return r[n]+(r[n+1]-r[n])*(t-n)},t.rnd()),s.gain,.5);let c=t.loopBuffer(4.7,(e,t)=>{let n=lc(31337);for(let r=0;r<26;r++){let r=1800+n()*3200;yc(e,t,n()*4.5,r,r*.7,.004,.3+n()*.7)}},t.rnd());return t.wire(c,t.gain(.5),n),t.handle()},Qc=e=>{let t=new V(e),n=t.mix(`alley`,.35);for(let[e,r]of[[0,1],[.21,.8]])t.partials(n,e,[[2093,.6*r,.35],[3136,.5*r,.25],[4230,.3*r,.15],[5274,.2*r,.1]]),t.burst(n,e,{f:4e3,q:1,decay:.003,peak:.4*r});return t.handle()},$c=e=>{let t=new V(e),n=t.mix(`alley`,.3),r=3+Math.floor(t.rnd()*3),i=0;for(let e=0;e<r;e++){let e=3200+t.rnd()*1400;t.tone(n,i,{f:e,f1:e*(1.35+t.rnd()*.3),glide:.04,attack:.008,decay:.018,peak:.5+t.rnd()*.5}),i+=.07+t.rnd()*.09}return t.handle()},el=e=>{let t=new V(e),n=t.mix(`cellar`,1.2);return t.burst(n,0,{type:`highpass`,f:900,q:.7,attack:3e-4,decay:.006,peak:1}),t.burst(n,0,{type:`lowpass`,f:7e3,f1:900,sweep:.12,q:.7,attack:.001,decay:.038,peak:.9}),t.tone(n,0,{f:130,f1:38,glide:.09,attack:.002,decay:.16,peak:.9}),t.burst(n,.052,{colour:`pink`,f:1100,q:.8,decay:.022,peak:.3}),t.burst(n,.097,{colour:`pink`,f:800,q:.8,decay:.03,peak:.2}),t.handle()},tl=e=>{let t=new V(e),n=t.gain(0);n.connect(t.bus),t.line(n.gain,[[0,0],[.6,1],[1.8,.8],[t.len,0]]);for(let[e,r]of[[4300,1],[4317,.7],[6450,.3]]){let i=t.osc(`sine`,e);t.wire(i,t.gain(r),n),t.run(i,0,t.len)}return t.handle()},nl=e=>{let t=new V(e),n=.94+t.rnd()*.12;return t.tone(t.bus,0,{f:62*n,f1:36,glide:.08,attack:.004,decay:.07,peak:.8}),t.burst(t.bus,0,{colour:`brown`,type:`lowpass`,f:480,q:.7,attack:.003,decay:.045,peak:1.6}),t.tone(t.bus,0,{f:150*n,f1:95,glide:.05,attack:.003,decay:.05,peak:.6}),t.burst(t.bus,0,{f:950,q:1.2,attack:.001,decay:.012,peak:.25}),t.tone(t.bus,0,{f:310,attack:.008,decay:.12,peak:.15}),t.handle()},rl=e=>{let t=new V(e),n=bc(t.payload.period,4.4),r=t.gain(0);t.fade(r.gain,1.2,1);let i=t.filter(`peaking`,900,1.6);i.gain.value=5,t.wire(i,t.filter(`lowpass`,3200,.7),r,t.bus);let a=t.noise(`white`),o=t.gain(0);t.wire(a,t.filter(`bandpass`,1500,1.1),o,i),t.run(a,0,t.len,t.rnd()*3),t.mod(t.loop(n,e=>e<.42?Math.sin(Math.PI*e/.42)**2:0),o.gain,.5);let s=t.noise(`pink`),c=t.gain(0);t.wire(s,t.filter(`bandpass`,620,.8),c,i),t.run(s,0,t.len,t.rnd()*3),t.mod(t.loop(n,e=>e>.5&&e<.92?Math.sin(Math.PI*(e-.5)/.42)**1.5:0),c.gain,.9);let l=t.noise(`white`),u=t.gain(0);return t.wire(l,t.filter(`highpass`,3e3,.7),u,i),t.run(l,0,t.len,t.rnd()*3),t.mod(t.loop(n,e=>e<.012?1-e/.012:0),u.gain,.12),t.handle()},il=e=>{let t=new V(e),n=t.gain(0);t.fade(n.gain,.05,.1);let r=t.filter(`bandpass`,2e3,.6);t.wire(r,n,t.bus);let i=t.noise(`white`),a=t.gain(.16);return t.wire(i,t.filter(`highpass`,900,.7),a,r),t.run(i,0,t.len,t.rnd()*3),t.mod(t.loop(.37,e=>Math.sin(sc*e*3),t.rnd()),a.gain,.08),t.tone(r,.3,{f:2525,attack:.004,hold:.22,decay:.01,peak:.5}),t.tone(r,t.len-.62,{f:2475,attack:.004,hold:.22,decay:.01,peak:.5}),t.burst(r,t.len-.32,{f:1800,q:.7,attack:.002,hold:.12,decay:.02,peak:.35}),t.handle()},al=e=>{let t=new V(e),n=t.filter(`lowpass`,3e3,.7);return n.connect(t.bus),t.tone(n,0,{f:1320,attack:.004,hold:.05,decay:.02,peak:.6}),t.tone(n,.11,{f:1760,attack:.004,hold:.08,decay:.03,peak:.6}),t.handle()},ol=e=>{let t=new V(e),n=t.filter(`lowpass`,2200,.7);return n.connect(t.bus),t.burst(n,0,{f:1400,q:2,decay:.006,peak:1}),t.partials(n,0,[[880,.4,.07],[1320,.25,.05]]),t.burst(n,.03,{colour:`pink`,f:900,q:.6,attack:.05,decay:.09,peak:.3}),t.handle()},sl=e=>{let t=new V(e),n=t.filter(`lowpass`,3e3,.7);return n.connect(t.bus),t.burst(n,0,{f:2200,q:1.5,decay:.004,peak:1}),t.tone(n,0,{f:300,f1:220,decay:.015,peak:.7}),t.partials(n,0,[[1900,.25,.06],[3300,.15,.04]]),t.handle()},cl=e=>{let t=new V(e),n=t.filter(`lowpass`,2400,.7);return n.connect(t.bus),t.burst(n,.02,{f:2600,q:2,decay:.004,peak:.6}),t.burst(n,.04,{f:1800,q:.8,attack:.02,decay:.03,peak:.25}),t.burst(n,.36,{f:1900,q:1.2,decay:.006,peak:1}),t.tone(n,.36,{f:190,f1:140,decay:.025,peak:.8}),t.burst(n,.57,{f:2100,q:1.5,decay:.005,peak:.8}),t.tone(n,.57,{f:230,f1:170,decay:.02,peak:.5}),t.handle()},ll=e=>{let t=new V(e),n=t.gain(0);t.fade(n.gain,.3,3),n.connect(t.bus);let r=t.noise(`brown`);t.wire(r,t.filter(`lowpass`,260,.7),t.gain(1.6),n),t.run(r,0,t.len,t.rnd()*3);let i=t.noise(`white`);return t.wire(i,t.filter(`bandpass`,900,.6),t.filter(`lowpass`,1400,.7),t.gain(.25),n),t.run(i,0,t.len,t.rnd()*3),t.tone(n,0,{f:70,f1:45,glide:.1,attack:.01,decay:.08,peak:.5}),t.handle()},ul=e=>{let t=new V(e),n=bc(t.payload.root,55),r=t.gain(0);t.fade(r.gain,bc(t.payload.attack,3),bc(t.payload.release,4));let i=t.gain(1);t.wire(r,i,t.bus),t.mod(t.loop(11.3,e=>Math.sin(sc*e),t.rnd()),i.gain,.16);let a=(e,n,i)=>{let a=t.osc(e,n);t.wire(a,t.gain(i),r),t.run(a,0,t.len)};a(`sine`,n,.5),a(`sine`,n*1.007,.5),a(`triangle`,n*1.498,.2),a(`sine`,n*2.005,.14);let o=t.osc(`sawtooth`,n/2);t.wire(o,t.filter(`lowpass`,140,.7),t.gain(.3),r),t.run(o,0,t.len);let s=t.noise(`brown`);return t.wire(s,t.filter(`bandpass`,220,.6),t.gain(.5),r),t.run(s,0,t.len,t.rnd()*3),t.handle()},dl={title:[110,164.81,220,246.94,261.63,329.63],warm:[87.31,130.81,220,329.63,392],end:[87.31,130.81,164.81,220,261.63,349.23]},fl={step:wc,door:Tc,creak:Ec,tick:Dc,dab:Oc,press:kc,mag:Ac,rack:jc,clank:Mc,ping:Nc,tap:Pc,clink:Fc,stone:Ic,tin:Lc,grit:Rc,cut:zc,brush:Bc,cloth:Vc,safe:Hc,relay:Uc,pour:Wc,chime:Gc,spindle:Kc,spinDown:qc,roomTone:Jc,radio:Yc,fan:Xc,sprinkle:Zc,bell:Qc,sparrow:$c,gunshot:el,ring:tl,spaceShot:nl,breath:rl,comm:il,beep:al,glove:ol,snap:sl,reload:cl,thrust:ll,drone:ul,pad:e=>{let t=new V(e),n=dl[xc(t.payload.chord,`title`)]??dl.title,r=t.gain(0);t.fade(r.gain,bc(t.payload.attack,1.8),bc(t.payload.release,2.6));let i=t.filter(`lowpass`,1500,.6);return t.wire(i,r,t.bus),n.forEach((e,n)=>{let r=.5/(1+n*.3),a=t.gain(r);for(let r of[-1,1]){let i=t.osc(n<2?`triangle`:`sine`,e*(1+r*.0014*(1+n*.25)));i.connect(a),t.run(i,0,t.len)}t.mod(t.loop(5.5+n*1.3,e=>Math.sin(sc*e),t.rnd()),a.gain,r*.22),t.wire(a,t.pan((n%2==0?-1:1)*(.12+.1*n)),i)}),t.handle()},heartbeat:e=>{let t=new V(e),n=(e,n,r)=>{t.tone(t.bus,e,{f:n,f1:n*.72,glide:.07,attack:.008,decay:.06,peak:r}),t.tone(t.bus,e,{f:n*2.1,f1:n*1.5,glide:.05,attack:.006,decay:.04,peak:r*.5}),t.burst(t.bus,e,{colour:`brown`,type:`lowpass`,f:320,q:.7,attack:.006,decay:.04,peak:r*1.2})};return n(0,58,1),n(.27,72,.7),t.handle()},whoomp:e=>{let t=new V(e),n=t.gain(0);n.connect(t.bus);let r=t.osc(`sine`,44);t.line(r.frequency,[[0,40],[1.2,48]],!0),t.wire(r,t.gain(1),n);for(let[e,r]of[[66.4,.5],[132.8,.25]]){let i=t.osc(`sine`,e);t.wire(i,t.gain(r),n),t.run(i,0,t.len)}t.run(r,0,t.len);let i=t.noise(`brown`);t.wire(i,t.filter(`lowpass`,160,.7),t.gain(1.2),n),t.run(i,0,t.len,t.rnd()*3);let a=[[0,0],[.6,1],[t.len,0]];return t.line(n.gain,a),t.handle()}};function pl(e){for(let[t,n]of Object.entries(fl))e.define(t,n)}var ml=1.8/32,hl=1.8,gl={classic:4,slim:3};function _l(e=`classic`){let t=gl[e],n=4+t/2;return{head:{size:[8,8,8],pivot:[0,24,0],offset:[0,4,0],uv:[0,0],inflate:.5},torso:{size:[8,12,4],pivot:[0,12,0],offset:[0,6,0],uv:[16,16],inflate:.25},armR:{size:[t,12,4],pivot:[-5,22,0],offset:[-(n-5),-4,0],uv:[40,16],inflate:.25},armL:{size:[t,12,4],pivot:[5,22,0],offset:[n-5,-4,0],uv:[32,48],inflate:.25},legR:{size:[4,12,4],pivot:[-1.9,12,0],offset:[0,-6,0],uv:[0,16],inflate:.25},legL:{size:[4,12,4],pivot:[1.9,12,0],offset:[0,-6,0],uv:[16,48],inflate:.25}}}var vl=[`head`,`torso`,`armR`,`armL`,`legR`,`legL`];function yl(e){let[t,n,r]=e.size,[i,a]=e.uv;return{top:{x:i+r,y:a,w:t,h:r},bottom:{x:i+r+t,y:a,w:t,h:r},right:{x:i,y:a+r,w:r,h:n},front:{x:i+r,y:a+r,w:t,h:n},left:{x:i+r+t,y:a+r,w:r,h:n},back:{x:i+r+t+r,y:a+r,w:t,h:n}}}function bl(e=`classic`){let t=_l(e);return Object.fromEntries(Object.entries(t).map(([e,t])=>[e,yl(t)]))}var xl=[`front`,`back`,`left`,`right`,`top`,`bottom`];function Sl(e){return e===`all`?xl:Array.isArray(e)?e:[e]}function Cl(e){let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function wl(e,t={}){let n=document.createElement(`canvas`);n.width=64,n.height=64;let i=n.getContext(`2d`,{willReadFrequently:!0});i.imageSmoothingEnabled=!1;let a=bl(t.arm??`classic`),o={ctx:i,fill(e,t,n){for(let r of Sl(t)){let t=a[e][r];i.fillStyle=n,i.fillRect(t.x,t.y,t.w,t.h)}return o},rect(e,t,n,r,s,c,l){let u=a[e][t];return i.fillStyle=l,i.fillRect(u.x+n,u.y+r,s,c),o},px(e,t,n,r,i){return o.rect(e,t,n,r,1,1,i)},erase(e,t,n,r,s,c){let l=a[e][t];return i.clearRect(l.x+n,l.y+r,s,c),o},grain(e,t,n,r=1){for(let o of Sl(t)){let t=a[e][o],s=Cl(r+t.x*131+t.y*977),c=i.getImageData(t.x,t.y,t.w,t.h);for(let e=0;e<c.data.length;e+=4){if(c.data[e+3]===0)continue;let t=1+(s()-.5)*2*n;c.data[e]=Math.max(0,Math.min(255,c.data[e]*t)),c.data[e+1]=Math.max(0,Math.min(255,c.data[e+1]*t)),c.data[e+2]=Math.max(0,Math.min(255,c.data[e+2]*t))}i.putImageData(c,t.x,t.y)}return o},clear(e,t=`all`){for(let n of Sl(t)){let t=a[e][n];i.clearRect(t.x,t.y,t.w,t.h)}return o}};(t.transparent??!1)||(i.fillStyle=`#ffffff`,i.fillRect(0,0,64,64)),e(o);let s=new Gr(n);s.magFilter=r,s.minFilter=r,s.generateMipmaps=!1,s.flipY=!1,s.colorSpace=b;let c={canvas:n,texture:s,repaint(e){return i.clearRect(0,0,64,64),(t.transparent??!1)||(i.fillStyle=`#ffffff`,i.fillRect(0,0,64,64)),e(o),s.needsUpdate=!0,c}};return c}var Tl=[`left`,`right`,`top`,`bottom`,`front`,`back`];function El(e,t,n){let r=yl(_l(n)[t]),i=e.attributes.uv;Tl.forEach((e,t)=>{let n=r[e],a=n.x/64,o=(n.x+n.w)/64,s=n.y/64,c=(n.y+n.h)/64,l=t*4;i.setXY(l+0,a,s),i.setXY(l+1,o,s),i.setXY(l+2,a,c),i.setXY(l+3,o,c)}),i.needsUpdate=!0}function Dl(e){let t=e.arm??`classic`,n=_l(t),r=e.castShadow??!0,i=new Yr({map:e.body,roughness:1,metalness:0}),a=new Yr({map:e.clothes??null,roughness:1,metalness:0,transparent:!0,alphaTest:.5}),o=new Xn;o.name=`block-figure`;let s=new Xn;s.name=`joint:hips`,s.position.set(0,n.torso.pivot[1],0),o.add(s);let c={hips:s},l={},u={},d=[],f={head:`neck`,torso:`hips`,armR:`armR`,armL:`armL`,legR:`legR`,legL:`legL`};for(let e of[`neck`,`armR`,`armL`,`legR`,`legL`]){let t=e===`neck`?n.head:n[e],r=new Xn;r.name=`joint:${e}`,r.position.set(t.pivot[0],t.pivot[1]-n.torso.pivot[1],t.pivot[2]),s.add(r),c[e]=r}for(let o of vl){let s=n[o],p=c[f[o]],m=new R(...s.size);El(m,o,t),d.push(m);let h=new L(m,i);h.name=`part:${o}`,h.position.set(...s.offset),h.castShadow=r,h.receiveShadow=r,p.add(h),l[o]=h;let g=new R(s.size[0]+s.inflate*2,s.size[1]+s.inflate*2,s.size[2]+s.inflate*2);El(g,o,t),d.push(g);let _=new L(g,a);_.name=`clothes:${o}`,_.position.set(...s.offset),_.castShadow=r,_.visible=!!e.clothes,p.add(_),u[o]=_}let p={},m=[[`handR`,`armR`,[n.armR.offset[0],-9.5,0],Math.PI/2],[`handL`,`armL`,[n.armL.offset[0],-9.5,0],Math.PI/2],[`head`,`neck`,[0,8,0],0],[`back`,`hips`,[0,6,-2],0],[`hipR`,`hips`,[-4.5,2,0],0],[`hipL`,`hips`,[4.5,2,0],0]];for(let[e,t,n,r]of m){let i=new Xn;i.name=`anchor:${e}`,i.position.set(...n),i.rotation.x=r,c[t].add(i),p[e]=i}let h={root:o,joints:c,anchors:p,parts:l,clothing:u,arm:t,setBody(e){i.map=e,i.needsUpdate=!0},setClothes(e){a.map=e,a.needsUpdate=!0,h.showClothes(!!e)},setHeight(e){o.scale.setScalar(ml*e/hl)},showClothes(e){for(let t of vl)u[t].visible=e},dispose(){for(let e of d)e.dispose();i.dispose(),a.dispose()}};return h.setHeight(e.heightM??1.8),h}var Ol=[`hips`,`neck`,`armR`,`armL`,`legR`,`legL`];function kl(e,t){for(let n of Ol){let r=t[n];e.joints[n].rotation.set(...r??[0,0,0])}e.joints.hips.position.y=12+(t.lift??0)}function Al(e,t,n){let r={};for(let i of Ol){let a=e[i]??[0,0,0],o=t[i]??[0,0,0];r[i]=[a[0]+(o[0]-a[0])*n,a[1]+(o[1]-a[1])*n,a[2]+(o[2]-a[2])*n]}return r.lift=(e.lift??0)+((t.lift??0)-(e.lift??0))*n,r}function jl(e){let t=Math.sin(e*.5);return{hips:[-.2+t*.06,Math.sin(e*.31)*.18,Math.cos(e*.43)*.05],neck:[.16+Math.sin(e*.6+1)*.08,Math.sin(e*.4)*.14,0],armR:[-.95+Math.sin(e*.7)*.18,0,.3+t*.08],armL:[-.62+Math.sin(e*.62+2)*.18,0,-.46-t*.08],legR:[-.55+Math.sin(e*.55)*.12,0,.12],legL:[-.26+Math.sin(e*.51+1.7)*.12,0,-.14],lift:t*.5}}var Ml=[{dir:[1,0,0],corners:[[1,0,1],[1,0,0],[1,1,0],[1,1,1]]},{dir:[-1,0,0],corners:[[0,0,0],[0,0,1],[0,1,1],[0,1,0]]},{dir:[0,1,0],corners:[[0,1,1],[1,1,1],[1,1,0],[0,1,0]]},{dir:[0,-1,0],corners:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]},{dir:[0,0,1],corners:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]},{dir:[0,0,-1],corners:[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]}];function Nl(e,t={}){let[n,r,i]=e.size,a=t.voxel??1,o=t.anchor??`center`,s=o===`center`?-n/2:0,c=o===`center`?-r/2:0,l=o===`center`?-i/2:0,u=Array(n*r*i),d=(e,t,r)=>(t*i+r)*n+e;for(let t=0;t<r;t++)for(let r=0;r<i;r++)for(let i=0;i<n;i++)u[d(i,t,r)]=e.at(i,t,r);let f=(e,t,a)=>e>=0&&t>=0&&a>=0&&e<n&&t<r&&a<i&&u[d(e,t,a)]!==null,p=[],m=[],h=[],g=[],_=new I;for(let e=0;e<r;e++)for(let t=0;t<i;t++)for(let r=0;r<n;r++){let n=u[d(r,e,t)];if(n!=null){_.setHex(n);for(let n of Ml){if(f(r+n.dir[0],e+n.dir[1],t+n.dir[2]))continue;let i=p.length/3;for(let[i,o,u]of n.corners)p.push((r+i+s)*a,(e+o+c)*a,(t+u+l)*a),m.push(n.dir[0],n.dir[1],n.dir[2]),h.push(_.r,_.g,_.b);g.push(i,i+1,i+2,i,i+2,i+3)}}}let v=new vn;return v.setAttribute(`position`,new un(p,3)),v.setAttribute(`normal`,new un(m,3)),v.setAttribute(`color`,new un(h,3)),v.setIndex(g),v.computeBoundingSphere(),v}function Pl(e={}){return new Yr({vertexColors:!0,roughness:1,metalness:0,...e})}function Fl(e,t,n={}){let r=Math.ceil(e)*2,i=r/2;return Nl({size:[r,r,r],at(n,r,a){let o=n+.5-i,s=r+.5-i,c=a+.5-i,l=Math.sqrt(o*o+s*s+c*c);return l>e?null:typeof t==`function`?t(n,r,a,l/e):t}},n)}function Il(e){let{layers:t,palette:n,axis:r=`x`}=e;if(t.length===0)throw Error(`voxelModel needs at least one slice`);let i=t[0].length,a=t[0][0]?.length??0;for(let e of t){if(e.length!==i)throw Error(`every slice needs the same row count`);for(let t of e)if(t.length!==a)throw Error(`every row needs the same length`)}let o=(e,r,i)=>{let a=t[e][r][i],o=n[a];return o===void 0?null:o};return Nl({size:r===`x`?[t.length,i,a]:r===`z`?[a,i,t.length]:[a,t.length,i],at(e,t,n){return r===`x`?o(e,i-1-t,n):r===`z`?o(n,i-1-t,e):o(t,n,e)}},e)}var H=1.8/32,Ll=H*4,Rl=Math.PI/180,zl={add:(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],sub:(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],scale:(e,t)=>[e[0]*t,e[1]*t,e[2]*t],lerp:(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],dot:(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],cross:(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],len:e=>Math.hypot(e[0],e[1],e[2]),norm:e=>{let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]}},Bl=(e,t,n)=>Math.min(n,Math.max(t,e)),Vl=e=>Math.min(1,Math.max(0,e)),U=(e,t,n)=>e+(t-e)*n,W=e=>{let t=Vl(e);return t*t*(3-2*t)},Hl=e=>{let t=Vl(e);return t*t*t*(t*(t*6-15)+10)},Ul=e=>Vl(e)**3,G=(e,t,n)=>W((e-t)/(n-t)),Wl=(e,t=0)=>Math.sin(e*1.31+t*12.9898)*.5+Math.sin(e*2.17+t*78.233)*.3+Math.sin(e*3.71+t*37.719)*.2,K=(e,t=0,n=0,r=0)=>{let i=Math.imul(e|0,374761393)^Math.imul(t|0,668265263)^Math.imul(n|0,1440662683)^Math.imul(r|0,1274126177);return i=Math.imul(i^i>>>13,1274126177),i^=i>>>16,(i>>>0)/4294967296};function Gl(e,t){if(t<=e[0][0])return e[0][1];for(let n=1;n<e.length;n++){let[r,i]=e[n];if(t<=r){let[a,o]=e[n-1];return Al(o,i,W((t-a)/(r-a)))}}return e[e.length-1][1]}function Kl(e,t,n,r=.12){return e<=t||e>=n?0:Math.min(G(e,t,t+r),1-G(e,n-r,n))}function ql(e,t,n=1){let r=Math.sin(t*1.3)*n,i={...e};return i.lift=(e.lift??0)+r*.06,i.neck=[e.neck?.[0]??0,e.neck?.[1]??0,e.neck?.[2]??0],i.armR=[e.armR?.[0]??0,e.armR?.[1]??0,e.armR?.[2]??0],i.armL=[e.armL?.[0]??0,e.armL?.[1]??0,e.armL?.[2]??0],i.armR[0]+=r*.012,i.armL[0]+=r*.012,i}function Jl(e){let t=e%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),t}function Yl(e,t,n){return e+Jl(t-e)*n}var Xl=1.35,Zl=new WeakMap;function Ql(e){let t=Zl.get(e);if(t)return t;let n=[],r=0,i=0,a=0,o=0;for(let t of e){r=t.x??r,i=t.y??i,a=t.z??a;let e=n[n.length-1];if(e){let t=r-e.x,n=a-e.z;Math.hypot(t,n)>.3&&(o=Math.atan2(t,n))}t.yaw!==void 0&&(o=t.yaw),n.push({t:t.t,x:r,y:i,z:a,yaw:o,turn:t.yaw??null,pose:t.pose??{},face:t.face??`base`,look:t.look??null})}return Zl.set(e,n),n}function $l(e,t=1){let n=Math.sin(e),r=Math.abs(Math.cos(e));return{hips:[0,n*.04,0],neck:[-r*.03,0,0],armR:[n*.62*t,0,.06],armL:[-n*.62*t,0,-.06],legR:[-n*.58*t,0,0],legL:[n*.58*t,0,0],lift:r*.35-.2}}function eu(e,t){let n=Ql(e),r=0;for(;r<n.length-2&&t>=n[r+1].t;)r++;let i=n[r],a=n[Math.min(r+1,n.length-1)],o=a.t-i.t<.01?+(t>=a.t):Vl((t-i.t)/Math.max(1e-6,a.t-i.t)),s=W(o),c=a.x-i.x,l=a.z-i.z,u=Math.hypot(c,l),d=Al(i.pose,a.pose,s),f;if(u>.3&&a.turn===null){f=Yl(i.yaw,Math.atan2(c,l),W(Vl(o/.3)));let e=Vl(Math.sin(Math.PI*o)*2.5);d=Al(d,$l(u*s/Xl*Math.PI*2),e)}else f=Yl(i.yaw,a.turn??i.yaw,s);return{x:i.x+c*s,y:i.y+(a.y-i.y)*s,z:i.z+l*s,yaw:f,pose:d,face:i.face,look:i.look}}function tu(e,t,n,r=.75){let i=Jl(Math.atan2(t-e.x,n-e.z)-e.yaw),a=e.pose.neck??[0,0,0];return{...e.pose,neck:[a[0],a[1]+Bl(i,-1,1)*r,a[2]]}}function nu(e,t,n,r,i=1.8){let a=i/32,o=e===`R`?-1:1,s=Math.hypot(o,9.5)*a,c=Math.cos(t.yaw),l=Math.sin(t.yaw),u=r[0]-t.x,d=r[1]-t.y,f=r[2]-t.z,p=u*c-f*l-(e===`R`?-5:5)*a,m=d-(12+10*Math.cos(n))*a,h=u*l+f*c-10*Math.sin(n)*a,g=m*Math.cos(n)+h*Math.sin(n),_=-m*Math.sin(n)+h*Math.cos(n),v=Math.asin(Bl(p/s,-1,1))-Math.atan2(o,9.5);return[Math.atan2(-_,-g),0,v]}function ru(e,t,n,r=1.8,i=-.5,a=1){let o=r/32,s=9.5*o,c=Math.cos(t.yaw),l=Math.sin(t.yaw),u=n[0]-t.x,d=n[1]-t.y,f=n[2]-t.z,p=u*c-f*l-(e===`R`?-5:5)*o,m=u*l+f*c,h=e=>Math.hypot(p,d-(12+10*Math.cos(e))*o,m-10*Math.sin(e)*o),g=i;if(h(i)>s&&(g=a,h(a)<s)){let e=i,t=a;for(let n=0;n<20;n++){let n=(e+t)/2;h(n)>s?e=n:t=n}g=t}return{lean:g,arm:nu(e,t,g,n,r)}}function iu(e,t,n=t.pose){e.root.position.set(t.x,t.y,t.z),e.root.rotation.set(0,t.yaw,0),e.pose(n),e.face(t.face)}function au(e,t){let n=e.sets[t];if(!n){let r=e.builders[t];if(!r)throw Error(`Unknown set: ${t}`);n=r(e.tier),e.scene.add(n.group),e.sets[t]=n}return n}function ou(e,t){return au(e,t).scene}var su=new j;function cu(e,t){e.position.set(t.pos[0],t.pos[1],t.pos[2]);let n=t.roll??0;su.set(Math.sin(n),Math.cos(n),0),e.up.copy(su),e.lookAt(t.look[0],t.look[1],t.look[2]),e.fov=t.fov,e.near=t.near??.1,e.far=t.far??200,e.updateProjectionMatrix()}function lu(e,t,n){return{pos:[U(e.pos[0],t.pos[0],n),U(e.pos[1],t.pos[1],n),U(e.pos[2],t.pos[2],n)],look:[U(e.look[0],t.look[0],n),U(e.look[1],t.look[1],n),U(e.look[2],t.look[2],n)],fov:U(e.fov,t.fov,n),roll:U(e.roll??0,t.roll??0,n),near:U(e.near??.1,t.near??.1,n),far:U(e.far??200,t.far??200,n)}}function uu(e,t,n,r=0){let i=n*e.fov*.012;return{...e,pos:[e.pos[0]+Wl(t*.7,r+1)*i,e.pos[1]+Wl(t*.6,r+2)*i,e.pos[2]+Wl(t*.5,r+3)*i],look:[e.look[0]+Wl(t*.5,r+4)*i*2,e.look[1]+Wl(t*.45,r+5)*i*2,e.look[2]],roll:(e.roll??0)+Wl(t*.3,r+6)*n*.01}}function du(e,t){for(let[n,r]of Object.entries(e.sets))r.group.visible=n===t;au(e,t).group.visible=!0;let n=e.post.uniforms;n.uFade.value=0,n.uScope.value=0,n.uScopeR.value=.46,n.uReticle.value=1,n.uFlash.value=0,n.uSat.value=1,n.uTint.value.set(1,1,1),n.uVignette.value=.55,n.uGrain.value=.035,e.post.bloom.strength=.5,e.post.bloom.radius=1,e.post.bloom.threshold=1.6,e.post.exposure=1,e.scene.fog=null,e.scene.background=null}function q(e,t,n,r,i,a){return{id:e,start:t,end:n,enter:e=>{du(e.context,r),i(e,e.localTime,e.progress)},update:e=>i(e,e.localTime,e.progress),leave:a}}var fu=[`head`,`torso`,`armR`,`armL`,`legR`,`legL`],pu=[`front`,`back`,`left`,`right`];function mu(e,t,n,r){for(let i of pu)e.erase(t,i,0,n,8,r)}function hu(e,t){let{hair:n,hairStyle:r}=t,i=_u(n,.82),a=(t,r,i,a,o=n)=>e.rect(`head`,`top`,t,r,i,a,o),o=(t,r,i,a,o=n)=>e.rect(`head`,`front`,t,r,i,a,o),s=(t,r,i,a,o=n)=>e.rect(`head`,`back`,t,r,i,a,o),c=(t,r,i,a,o=n)=>e.rect(`head`,`left`,t,r,i,a,o),l=(t,r,i,a,o=n)=>e.rect(`head`,`right`,t,r,i,a,o);switch(r){case`short`:a(0,0,8,8),o(0,0,8,2),c(0,0,8,3),l(0,0,8,3),s(0,0,8,5),c(5,3,3,1,i),l(0,3,3,1,i);break;case`crew`:a(0,0,8,8),o(0,0,8,1),o(0,1,2,1),o(6,1,2,1),c(0,0,8,3),l(0,0,8,3),s(0,0,8,4);break;case`receding`:a(0,0,8,5),o(0,0,2,1),o(6,0,2,1),c(2,0,6,3),l(0,0,6,3),s(0,0,8,5);break;case`bald`:c(3,0,5,4),l(0,0,5,4),s(0,0,8,4),a(0,0,8,2);break;case`bun`:a(0,0,8,8),o(0,0,8,2),c(0,0,8,4),l(0,0,8,4),s(0,0,8,6),s(3,1,2,3,i),a(3,2,2,2,i);break;case`bob`:a(0,0,8,8),o(0,0,8,2),o(0,2,1,1),o(7,2,1,1),c(0,0,8,6),l(0,0,8,6),s(0,0,8,6);break;case`parted`:a(0,0,8,8),o(0,0,8,2),o(5,1,1,1,t.skin),c(0,0,8,3),l(0,0,8,3),s(0,0,8,5)}}function gu(e,t){let{skinShade:n,brow:r,browStyle:i,eyes:a,iris:o,mouth:s,lip:c}=t,l=(t,n,r,i,a)=>e.rect(`head`,`front`,t,n,r,i,a),u=`#f4f1ea`;switch(t.wrinkles&&(l(2,2,1,1,n),l(5,2,1,1,n),l(0,4,1,1,n),l(7,4,1,1,n)),i===`raised`?(l(1,2,2,1,r),l(5,2,2,1,r)):i===`stern`?(l(1,2,1,1,r),l(2,3,1,1,r),l(5,3,1,1,r),l(6,2,1,1,r)):i===`sad`?(l(1,3,1,1,r),l(2,2,1,1,r),l(5,2,1,1,r),l(6,3,1,1,r)):(l(1,3,2,1,r),l(5,3,2,1,r)),a){case`steady`:l(1,4,1,1,u),l(2,4,1,1,o),l(5,4,1,1,o),l(6,4,1,1,u);break;case`wide`:l(1,3,2,1,u),l(5,3,2,1,u),l(1,4,1,1,u),l(2,4,1,1,o),l(5,4,1,1,o),l(6,4,1,1,u);break;case`closed`:l(1,4,2,1,n),l(5,4,2,1,n);break;case`squint`:l(1,4,1,1,n),l(2,4,1,1,o),l(5,4,1,1,o),l(6,4,1,1,n);break;case`glasses`:{let e=`#2c2f33`,t=`#dfe8ec`;i===`raised`&&(l(1,2,2,1,r),l(5,2,2,1,r)),l(1,3,6,1,e),l(0,4,1,1,e),l(7,4,1,1,e),l(1,4,1,1,t),l(2,4,1,1,o),l(3,4,2,1,e),l(5,4,1,1,o),l(6,4,1,1,t),l(1,5,2,1,e),l(5,5,2,1,e);break}}switch(s!==`open`&&s!==`shout`&&l(3,5,2,1,n),s){case`firm`:l(2,6,1,1,n),l(3,6,2,1,c),l(5,6,1,1,n);break;case`neutral`:l(3,6,2,1,c);break;case`smile`:l(1,5,1,1,c),l(2,6,4,1,c),l(6,5,1,1,c);break;case`open`:l(2,5,4,1,`#f1eee6`),l(2,6,4,1,`#5a1f1c`);break;case`shout`:l(2,5,4,1,`#4a1512`),l(2,6,4,1,`#4a1512`),l(3,5,2,1,`#f1eee6`);break;case`pressed`:l(2,6,4,1,c)}t.blush&&(l(0,5,1,1,t.blush),l(7,5,1,1,t.blush)),l(0,7,1,1,n),l(7,7,1,1,n),e.rect(`head`,`left`,2,4,2,1,n),e.rect(`head`,`right`,4,4,2,1,n)}function _u(e,t){let n=parseInt(e.slice(1),16),r=Math.min(255,Math.round((n>>16&255)*t)),i=Math.min(255,Math.round((n>>8&255)*t)),a=Math.min(255,Math.round((n&255)*t));return`#${(1<<24|r<<16|i<<8|a).toString(16).slice(1)}`}function vu(e,t,n,r){for(let t of fu)e.fill(t,`all`,n);e.fill(`head`,`all`,t.skin),hu(e,t),gu(e,t);for(let t of[`armR`,`armL`]){for(let n of pu)e.rect(t,n,0,10,8,2,r);e.fill(t,`bottom`,r)}}function yu(e,t,n){let r=n===`slim`?3:4;e.fill(`torso`,`all`,t.torso);for(let n of[`armR`,`armL`]){e.fill(n,`all`,t.sleeve);for(let i of pu)t.gloves?e.rect(n,i,0,10,r,2,t.gloves):e.erase(n,i,0,10,r,2);t.gloves?e.fill(n,`bottom`,t.gloves):e.clear(n,`bottom`)}for(let n of[`legR`,`legL`]){e.fill(n,`all`,t.trousers);for(let r of pu)e.rect(n,r,0,10,4,2,t.shoes);e.fill(n,`bottom`,t.shoes)}if(t.details?.(e),t.head?.(e),t.grain)for(let n of fu)e.grain(n,`all`,t.grain,7)}var bu={torso:`#1c2632`,sleeve:`#1c2632`,trousers:`#25282e`,shoes:`#0e0f11`,grain:.07,details:e=>{e.rect(`torso`,`front`,3,0,2,2,`#8b949c`),e.rect(`torso`,`front`,2,1,1,3,`#2a3848`),e.rect(`torso`,`front`,5,1,1,3,`#2a3848`),e.rect(`torso`,`front`,3,2,2,10,`#18202a`),e.px(`torso`,`front`,4,4,`#b9a36a`),e.px(`torso`,`front`,4,7,`#b9a36a`),e.px(`torso`,`front`,4,10,`#b9a36a`),e.rect(`torso`,`front`,1,8,1,1,`#2a3848`),e.rect(`torso`,`front`,6,8,1,1,`#2a3848`);for(let t of pu)e.rect(`armR`,t,0,9,4,1,`#2a3848`);for(let t of pu)e.rect(`armL`,t,0,9,4,1,`#2a3848`)}},xu={torso:`#6e3a2a`,sleeve:`#6e3a2a`,trousers:`#3a3d42`,shoes:`#1c1512`,grain:.09,details:e=>{e.rect(`torso`,`front`,3,0,2,4,`#d5dde0`),e.rect(`torso`,`front`,2,0,1,1,`#d5dde0`),e.rect(`torso`,`front`,5,0,1,1,`#d5dde0`),e.rect(`torso`,`front`,3,4,2,1,`#b8c2c6`),e.px(`torso`,`front`,3,6,`#3f2018`),e.px(`torso`,`front`,3,8,`#3f2018`),e.px(`torso`,`front`,3,10,`#3f2018`),e.rect(`torso`,`front`,1,7,1,2,`#5a2e21`),e.rect(`torso`,`front`,6,7,1,2,`#5a2e21`);for(let t of[`armR`,`armL`])for(let n of pu)e.rect(t,n,0,9,4,1,`#d5dde0`)}},Su={torso:`#5a3b6c`,sleeve:`#d8d0c2`,trousers:`#2c2b31`,shoes:`#15151a`,grain:.08,details:e=>{for(let[t,n,r]of[[1,2,`#e7b7c8`],[5,3,`#f0e2b6`],[2,6,`#f0e2b6`],[6,7,`#e7b7c8`],[1,9,`#e7b7c8`],[4,10,`#f0e2b6`],[6,1,`#e7b7c8`]])e.px(`torso`,`front`,t,n,r);e.rect(`torso`,`front`,3,0,2,1,`#d8d0c2`),e.rect(`torso`,`front`,3,1,2,11,`#4c315c`);for(let t of pu)e.rect(`torso`,t,0,0,4,12,`#4c315c`)}},Cu={torso:`#3d5870`,sleeve:`#3d5870`,trousers:`#474d44`,shoes:`#141414`,grain:.08,details:e=>{e.rect(`torso`,`front`,3,0,2,1,`#d9d4c6`),e.rect(`torso`,`front`,2,1,4,1,`#33495d`),e.px(`torso`,`front`,4,3,`#c9c2ad`),e.px(`torso`,`front`,4,6,`#c9c2ad`),e.px(`torso`,`front`,4,9,`#c9c2ad`),e.rect(`torso`,`front`,1,4,1,2,`#33495d`),e.rect(`torso`,`front`,6,4,1,2,`#33495d`),e.rect(`torso`,`front`,1,9,2,1,`#33495d`),e.rect(`torso`,`front`,5,9,2,1,`#33495d`)},head:e=>{e.fill(`head`,`top`,`#2f3a44`),e.rect(`head`,`front`,0,0,8,2,`#2f3a44`),e.rect(`head`,`front`,0,2,8,1,`#222b33`),e.rect(`head`,`left`,0,0,8,3,`#2f3a44`),e.rect(`head`,`right`,0,0,8,3,`#2f3a44`),e.rect(`head`,`back`,0,0,8,3,`#2f3a44`)}};function wu(e={}){let t=`#e8ebee`,n=`#99a2ab`,r=`#6d7680`;return{torso:t,sleeve:t,trousers:t,shoes:`#7a828a`,gloves:`#aab2ba`,grain:.04,details:t=>{t.rect(`torso`,`front`,0,0,8,1,n),t.rect(`torso`,`front`,2,3,4,3,`#343a41`),t.px(`torso`,`front`,2,3,`#e0483c`),t.px(`torso`,`front`,3,3,`#57c26a`),t.px(`torso`,`front`,4,3,`#e8b23c`),t.px(`torso`,`front`,5,3,`#4c8fe0`),t.rect(`torso`,`front`,3,5,2,1,`#cfd6dc`),t.px(`torso`,`front`,6,1,`#2f5fa8`),t.px(`torso`,`front`,6,2,`#2f5fa8`),t.px(`torso`,`front`,5,1,`#dfe7ee`),t.rect(`torso`,`front`,0,10,8,1,n),t.rect(`torso`,`front`,0,11,8,1,r);for(let e of pu)t.rect(`torso`,e,0,0,4,1,n),t.rect(`torso`,e,0,10,4,1,n),t.rect(`torso`,e,0,11,4,1,r),t.rect(`torso`,`back`,0,0,8,1,n);for(let e of[`armR`,`armL`])for(let i of pu)t.rect(e,i,0,4,4,2,n),t.rect(e,i,0,8,4,1,r),t.rect(e,i,0,9,4,3,`#aab2ba`);if(e.band)for(let n of pu)t.rect(`armL`,n,0,2,4,1,e.band);e.bare&&(mu(t,`armR`,8,4),t.clear(`armR`,`bottom`));for(let e of[`legR`,`legL`])for(let r of pu)t.rect(e,r,0,5,4,2,n),t.rect(e,r,0,9,4,3,`#7a828a`)},head:e=>{e.fill(`head`,`all`,`#f0f2f4`),e.erase(`head`,`front`,1,1,6,6),e.rect(`head`,`front`,0,0,8,1,`#f0f2f4`),e.rect(`head`,`front`,0,7,8,1,n),e.px(`head`,`front`,0,0,n),e.px(`head`,`front`,7,0,n),e.rect(`head`,`top`,2,3,4,2,`#c9d0d6`),e.rect(`head`,`top`,3,4,2,1,`#f6e7a8`),e.rect(`head`,`back`,2,3,4,3,n),e.rect(`head`,`left`,2,5,4,2,n),e.rect(`head`,`right`,2,5,4,2,n)}}}var Tu=null;function Eu(){return Tu||(Tu=new br(new Uint8Array([255,255,255,255]),1,1),Tu.colorSpace=b,Tu.needsUpdate=!0),Tu}var Du=class{options;figure;root;skins={};clothes={};visor=null;visorMaterial=null;currentFace=`base`;currentOutfit=`base`;constructor(e){this.options=e;let t=e.arm??`classic`,n=e.under??`#3a3a3a`,r=e.hand??e.look.skin,i={base:{},...e.faces??{}};for(let[a,o]of Object.entries(i))this.skins[a]=wl(t=>vu(t,{...e.look,...o},n,r),{arm:t});this.clothes.base=wl(n=>yu(n,e.outfit,t),{arm:t,transparent:!0});for(let[n,r]of Object.entries(e.extraOutfits??{}))this.clothes[n]=wl(e=>yu(e,r,t),{arm:t,transparent:!0});this.figure=Dl({body:this.skins.base.texture,clothes:this.clothes.base.texture,arm:t,heightM:e.heightM??1.8}),this.root=this.figure.root;let a=this.root.scale.x;for(let e of Object.values(this.figure.anchors))e.scale.setScalar(1/a);e.visor&&(this.visorMaterial=new Yr({map:Eu(),color:14263361,roughness:.22,metalness:.35,transparent:!0,opacity:.55,emissive:5913096,emissiveIntensity:.35,depthWrite:!1}),this.visor=new L(new R(6.3,6.3,.35),this.visorMaterial),this.visor.position.set(0,4,4.62),this.visor.renderOrder=3,this.figure.joints.neck.add(this.visor))}face(e){let t=this.skins[e];return t&&e!==this.currentFace&&(this.figure.setBody(t.texture),this.currentFace=e),this}outfit(e){let t=this.clothes[e];return t&&e!==this.currentOutfit&&(this.figure.setClothes(t.texture),this.currentOutfit=e),this}visorLocked=!1;setVisor(e){return this.visorMaterial&&!this.visorLocked&&(this.visorMaterial.opacity=.1+.45*e,this.visorMaterial.emissiveIntensity=.35*e),this}place(e,t,n,r=0){return this.root.position.set(e,t,n),this.root.rotation.set(0,r,0),this}pose(e){return kl(this.figure,e),this}},Ou={skin:`#c99a72`,skinShade:`#a87a55`,hair:`#16181b`,hairStyle:`crew`,brow:`#16181b`,browStyle:`flat`,eyes:`steady`,iris:`#1c1a18`,mouth:`firm`,lip:`#7a4a3a`},ku={skin:`#d9a585`,skinShade:`#b98263`,hair:`#a9adb1`,hairStyle:`receding`,brow:`#8d9196`,browStyle:`soft`,eyes:`glasses`,iris:`#2a2622`,mouth:`smile`,lip:`#8d4f43`,blush:`#d98a7a`,wrinkles:!0},Au={skin:`#d6ab8c`,skinShade:`#b8896b`,hair:`#b8b8bc`,hairStyle:`bun`,brow:`#8f8f93`,browStyle:`soft`,eyes:`squint`,iris:`#2b2622`,mouth:`smile`,lip:`#93544a`,wrinkles:!0},ju={skin:`#c08f68`,skinShade:`#a0714e`,hair:`#22201e`,hairStyle:`short`,brow:`#22201e`,browStyle:`flat`,eyes:`steady`,iris:`#201c18`,mouth:`neutral`,lip:`#7c4a3c`},Mu=[`#d8ad8d`,`#c99a72`,`#e0b99b`,`#b98661`,`#d2a07a`],Nu=[`#17181b`,`#2a2420`,`#3b2f27`,`#8e9296`,`#c9ccd0`,`#5a4a3c`],Pu=[`short`,`crew`,`parted`,`receding`,`bob`,`bald`,`short`,`receding`],Fu=[`#1c1a18`,`#2b2622`,`#24303a`,`#33261c`];function Iu(e){let t=t=>{let n=Math.imul(e+1,2654435761)^Math.imul(t+7,40503);return n=Math.imul(n^n>>>15,2246822519),n^=n>>>13,(n>>>0)/4294967296},n=t(1)>.45;return{skin:Mu[Math.floor(t(2)*Mu.length)],skinShade:_u(Mu[Math.floor(t(2)*Mu.length)],.8),hair:n?Nu[3+Math.floor(t(3)*3)]:Nu[Math.floor(t(3)*3)],hairStyle:Pu[Math.floor(t(4)*Pu.length)],brow:n?`#6f7276`:`#221f1c`,browStyle:t(5)>.6?`stern`:`flat`,eyes:t(6)>.72?`glasses`:`steady`,iris:Fu[Math.floor(t(7)*Fu.length)],mouth:`smile`,lip:`#84493e`,wrinkles:n}}var Lu=[{skin:`#d9ad8e`,skinShade:`#b98a6c`,hair:`#d5d8db`,hairStyle:`parted`,brow:`#a9adb1`,browStyle:`flat`,eyes:`glasses`,iris:`#2a2622`,mouth:`smile`,lip:`#8a4f44`,wrinkles:!0},{skin:`#c99a72`,skinShade:`#a87a55`,hair:`#8e9296`,hairStyle:`receding`,brow:`#6f7276`,browStyle:`stern`,eyes:`steady`,iris:`#1c1a18`,mouth:`neutral`,lip:`#7a4a3a`,wrinkles:!0},{skin:`#d2a07a`,skinShade:`#b07f5c`,hair:`#b9bcc0`,hairStyle:`bald`,brow:`#8f9296`,browStyle:`soft`,eyes:`squint`,iris:`#2b2622`,mouth:`smile`,lip:`#84493e`,wrinkles:!0}];function J(e,t){let n=Math.min(255,Math.round((e>>16&255)*t)),r=Math.min(255,Math.round((e>>8&255)*t)),i=Math.min(255,Math.round((e&255)*t));return n<<16|r<<8|i}function Y(e,t,n,r,i,a=0){return J(e,1+(K(t,n,r,a)-.5)*2*i)}function Ru(e,t,n,r=0){let i=Math.floor(e),a=Math.floor(t),o=Math.floor(n),s=e-i,c=t-a,l=n-o,u=s*s*(3-2*s),d=c*c*(3-2*c),f=l*l*(3-2*l),p=(e,t,n)=>K(i+e,a+t,o+n,r),m=p(0,0,0)+(p(1,0,0)-p(0,0,0))*u,h=p(0,1,0)+(p(1,1,0)-p(0,1,0))*u,g=p(0,0,1)+(p(1,0,1)-p(0,0,1))*u,_=p(0,1,1)+(p(1,1,1)-p(0,1,1))*u,v=m+(h-m)*d;return v+(g+(_-g)*d-v)*f}function zu(e,t,n,r=4,i=0){let a=0,o=.5,s=0,c=1;for(let l=0;l<r;l++)a+=Ru(e*c,t*c,n*c,i+l*17)*o,s+=o,o*=.5,c*=2;return a/s}var X=class{sx;sy;sz;data;constructor(e,t,n){this.sx=e,this.sy=t,this.sz=n,this.data=new Int32Array(e*t*n).fill(-1)}inside(e,t,n){return e>=0&&t>=0&&n>=0&&e<this.sx&&t<this.sy&&n<this.sz}index(e,t,n){return(t*this.sz+n)*this.sx+e}set(e,t,n,r){return this.inside(e,t,n)&&(this.data[this.index(e,t,n)]=r===null?-1:r),this}get(e,t,n){if(!this.inside(e,t,n))return null;let r=this.data[this.index(e,t,n)];return r<0?null:r}box(e,t,n,r,i,a,o){let s=Math.max(0,Math.min(e,r)),c=Math.min(this.sx-1,Math.max(e,r)),l=Math.max(0,Math.min(t,i)),u=Math.min(this.sy-1,Math.max(t,i)),d=Math.max(0,Math.min(n,a)),f=Math.min(this.sz-1,Math.max(n,a)),p=typeof o==`function`?o:null;for(let e=l;e<=u;e++)for(let t=d;t<=f;t++)for(let n=s;n<=c;n++){let r=p?p(n,e,t):o;r!==null&&(this.data[this.index(n,e,t)]=r)}return this}carve(e,t,n,r,i,a){let o=Math.max(0,Math.min(e,r)),s=Math.min(this.sx-1,Math.max(e,r)),c=Math.max(0,Math.min(t,i)),l=Math.min(this.sy-1,Math.max(t,i)),u=Math.max(0,Math.min(n,a)),d=Math.min(this.sz-1,Math.max(n,a));for(let e=c;e<=l;e++)for(let t=u;t<=d;t++)for(let n=o;n<=s;n++)this.data[this.index(n,e,t)]=-1;return this}shell(e,t,n,r,i,a,o){let s=typeof o==`function`?o:()=>o;return this.box(e,t,n,r,i,a,(o,c,l)=>o===e||o===r||c===t||c===i||l===n||l===a?s(o,c,l):null)}geometry(e,t=`min`){return Nl({size:[this.sx,this.sy,this.sz],at:(e,t,n)=>this.get(e,t,n)},{voxel:e,anchor:t})}mesh(e,t,n=`min`){let r=new L(this.geometry(e,n),t??Pl());return r.castShadow=!0,r.receiveShadow=!0,r}};function Bu(e=1,t={}){let n=new nn({vertexColors:!0,toneMapped:!0,...t});return n.color.setScalar(e),n}function Vu(e={}){return new Xr({vertexColors:!0,...e})}function Hu(e,t){return new Yr({color:e,transparent:!0,opacity:t,roughness:.08,metalness:.1,depthWrite:!1})}function Uu(e,t=Pl()){let n=new L(e,t);return n.castShadow=!0,n}var Wu=[`..sssssssss.`,`.sssssssssss`,`.sssssssssss`,`.####.###...`,`.ggg...#....`,`.ggg........`,`.ggg........`,`.ggg........`],Gu=[`..sssssssss.`,`.sssssssssss`,`.sssssssssss`],Ku=[`##`,`##`,`##`,`##`],qu=[`...#####..`,`..#######o`,`..#######o`,`...#####..`,`....##....`],Ju=4015181,Yu=2896440,Xu=7108226,Zu=5521455,Qu=9279395,$u=2.3*H,ed=[0,1.35*H,1.35*H+$u];function td(){let e=new Xn,t=.3*H,n=Pl({roughness:.5,metalness:.12}),r=Uu(Il({palette:{s:Yu,"#":Ju,g:Zu},layers:[Wu,Wu],axis:`x`,voxel:t}),n);r.position.set(0,.6*H,1.2*H+$u),e.add(r);let i=Uu(Il({palette:{s:Xu},layers:[Gu,Gu],axis:`x`,voxel:t}),n);i.scale.set(1.14,1.14,1.02),i.position.set(...ed),e.add(i);let a=Uu(Il({palette:{"#":1645600,o:5998276},layers:[qu,qu,qu],axis:`x`,voxel:t}),Pl({roughness:.4,metalness:.3}));a.position.set(0,2.55*H,1.3*H+$u),e.add(a);let o=new Pt;return o.position.set(0,1.4*H,3.1*H+$u),e.add(o),{group:e,scope:a,slide:i,muzzle:o}}function nd(){return Uu(Il({palette:{"#":Qu},layers:[Ku,Ku],axis:`x`,voxel:.3*H}),Pl({roughness:.5,metalness:.12}))}function rd(){return Uu(Il({palette:{"#":1645600,o:5998276},layers:[qu,qu,qu],axis:`x`,voxel:.3*H}),Pl({roughness:.4,metalness:.3}))}function id(){let e=new X(4,5,4);return e.box(0,1,0,3,4,3,11186874),e.box(1,0,1,2,0,2,7173760),e.box(0,4,0,3,4,3,9410721),Uu(e.geometry(.9*H),Pl({roughness:.9}))}var ad=[`####`,`####`,`####`,`####`],od=[`####`,`#tt#`,`#tt#`,`####`],sd=[`####`,`#..#`,`#..#`,`####`],cd=[`....#....`,`..#####.#`,`.#######.`,`#########`,`.#######.`,`..#####..`];function ld(){return Uu(Il({palette:{"#":15328472,t:9067051},layers:[ad,od,sd],axis:`y`,voxel:.36*H}),Pl({roughness:.35}))}function ud(){return Uu(Il({palette:{"#":13227720},layers:[cd,cd,cd],axis:`x`,voxel:.46*H}),Pl({roughness:.4}))}var dd=[`###`,`###`,`###`,`###`,`###`,`###`];function fd(){let e=new Xn,t=Uu(Il({palette:{"#":1382170},layers:[dd],axis:`z`,voxel:.38*H}));e.add(t);let n=new L(new R(.86*H,1.7*H,.06*H),Bu(1.6));return n.geometry.setAttribute(`color`,new un(Array(72).fill(0).map((e,t)=>[.55,.8,1][t%3]),3)),n.position.set(0,0,.22*H),e.add(n),e}var pd=[`..###..`,`.#####.`,`#######`,`#######`,`#######`,`.#####.`,`..###..`,`...h...`,`...h...`];function md(){let e=Uu(Il({palette:{"#":13481596,h:7031338},layers:[pd],axis:`z`,voxel:.42*H}));return e.position.set(0,2.4*H,0),e}var hd=[`......#..`,`.####..#.`,`.####.##.`,`######...`,`.####....`,`.####....`];function gd(){let e=Uu(Il({palette:{"#":8161935},layers:[hd,hd,hd],axis:`x`,voxel:.5*H}));return e.position.set(0,0,1.2*H),e}var _d=[`..####.`,`.######`,`#######`,`#######`,`.#####.`];function vd(){let e=new Xn,t=Uu(Il({palette:{"#":1908772,l:4022159,r:12597547},layers:[_d,_d,_d],axis:`x`,voxel:.5*H}));e.add(t);let n=Uu(Il({palette:{"#":1053204,l:7315672},layers:[[`#l#`,`#l#`],[`#l#`,`#l#`]],axis:`x`,voxel:.5*H}));return n.position.set(0,0,2.5*H),e.add(n),e}function yd(){return Uu(Il({palette:{"#":13159632,h:2826522},layers:[[`####....`,`.hhhh##.`]],axis:`x`,voxel:.3*H}))}var bd=[`.##.`,`####`,`####`,`####`,`####`,`####`,`####`,`####`,`####`,`.nn.`],xd=[`.oo.`,`oooo`,`oooo`,`oooo`,`oooo`,`oooo`,`oooo`,`oooo`,`oooo`,`.nn.`];function Sd(e){let t={"#":14672871,o:10134443,n:3422785};e!==void 0&&(t.b=e);let n=e===void 0?bd:bd.map((e,t)=>t===2?`bbbb`:e),r=Uu(Il({palette:t,layers:[xd,n,n,n,n,n,n,xd],axis:`x`,voxel:H}),Pl({roughness:.85}));return r.position.set(0,0,-2.35*H),r}function Cd(e,t,n,r,i,a){let o=K(t,n,r,a);switch(e){case`iron`:return J((t+n*2+r*3)%5==0||(t*2-n+r)%7==0?8028296:3882564,.85+o*.3+(i<.3?-.12:0));case`stone`:return J(6182219,.8+o*.4-(i<.25?.25:0));case`mars`:return J(9194028,.8+o*.4-(i<.25?.2:0));case`pallasite`:return J(o>.55?7831610:5593182,.85+o*.3);case`lunar`:return J(10132120,.82+o*.36)}}function wd(e,t,n,r){let i=Math.max(2,Math.round(e/t)),a=i*2+3,o=new X(a,a,a),s=a/2;for(let e=0;e<a;e++)for(let t=0;t<a;t++)for(let c=0;c<a;c++){let a=Math.hypot(c+.5-s,(e+.5-s)*1.15,t+.5-s)/i;a<.72+zu(c*.35+r*3.1,e*.35,t*.35,3,r)*.5&&o.set(c,e,t,Cd(n,c,e,t,a,r))}let c=Pl(n===`iron`||n===`pallasite`?{roughness:.5,metalness:.45}:{roughness:.95}),l=Uu(o.geometry(t,`center`),c);return l.rotation.set(K(r,1)*.8,K(r,2)*6.28,K(r,3)*.8),l}function Td(e,t,n=0){let r=new X(5,5,t);for(let e=0;e<t;e++)for(let t=0;t<5;t++)for(let i=0;i<5;i++){if((i===0||i===4)&&(t===0||t===4))continue;let a=(i+t+e)%4==0;r.set(i,t,e,J(a?8225675:4277580,.9+K(i,t,e,n)*.2))}return Uu(r.geometry(e,`center`),Pl({roughness:.45,metalness:.45}))}function Ed(e,t=!0,n=0){let r=new X(2,2,7);return r.box(0,0,0,1,1,3,(e,t,r)=>J(r===0?9080682:4015672,.9+K(e,t,r,n)*.2)),t&&r.box(0,0,4,1,1,6,(e,t,r)=>J((e+t+r)%3==0?8225675:4277580,.9+K(e,t,r,n+5)*.2)),Uu(r.geometry(e,`center`),Pl({roughness:.6,metalness:.25}))}function Dd(e,t,n=14){let r=new X(11,4,11);for(let e=0;e<n;e++){let n=K(e,t)*Math.PI*2,i=Math.sqrt(K(e,t+1))*4.3,a=Math.round(5+Math.cos(n)*i),o=Math.round(5+Math.sin(n)*i),s=Math.min(3,Math.floor(K(e,t+2)*(.7+(1-i/4.3)*2.4))),c=K(e,t+3),l=c>.86?7219746:c>.55?9080985:c>.25?5593697:3159098;r.set(a,s,o,J(l,.85+K(e,t+4)*.3)),K(e,t+5)>.55&&a<10&&r.set(a+1,s,o,J(4277580,.9+K(e,t+6)*.2))}return Uu(r.geometry(e,`center`),Pl({roughness:.7,metalness:.2}))}function Od(e,t,n,r,i=1){let a=new X(1,1,1);a.set(0,0,0,r);let o=new L(a.geometry(1,`center`),Bu(i));return o.scale.set(e,t,n),o}function kd(){let e=new X(1,24,7);return e.box(0,0,0,0,23,6,(e,t,n)=>n===0||n===6||t===0||t===23?7611932:n%3==1&&t%4==1&&t>1&&t<22?14199876:J(11547167,.92+K(0,t,n,21)*.16)),Uu(e.geometry(Ll/2,`min`),Vu())}var Ad=[`...#..`,`..##..`,`..##..`,`..###.`,`....#.`,`######`];function jd(){return Uu(Il({palette:{"#":2106410},layers:[Ad,Ad,Ad],axis:`z`,voxel:.032}))}var Md=[`.###.`,`#ggg#`,`#ggg#`,`#ggg#`,`.###.`,`..h..`,`..h..`,`..h..`];function Nd(){let e=Uu(Il({palette:{"#":10133670,g:12572900,h:3811870},layers:[Md],axis:`z`,voxel:.022}));return e.position.set(0,.0968,0),e}function Pd(){let e=new X(4,9,4);e.box(0,0,1,3,0,2,2764339),e.box(1,1,1,1,8,1,9080725),e.box(1,8,1,3,8,1,9080725),e.box(2,5,0,3,7,3,2050618);let t=new Xn;t.add(Uu(e.geometry(.035,`min`)));let n=Od(.07,.03,.07,16769704,3.2);return n.position.set(3*.035,5*.035-.01,.07),t.add(n),{group:t,bulb:n}}var Fd=class{mesh;uniforms={uTop:{value:new I},uHorizon:{value:new I},uGain:{value:1}};constructor(e=320){let t=new zn({uniforms:this.uniforms,side:1,depthWrite:!1,vertexShader:`
        varying vec3 vDir;
        void main() {
          vDir = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 uTop;
        uniform vec3 uHorizon;
        uniform float uGain;
        varying vec3 vDir;
        void main() {
          float h = clamp(normalize(vDir).y * 1.5 + 0.06, 0.0, 1.0);
          gl_FragColor = vec4(mix(uHorizon, uTop, pow(h, 0.55)) * uGain, 1.0);
        }
      `});this.mesh=new L(new R(e,e,e),t),this.mesh.renderOrder=-10,this.mesh.frustumCulled=!1}set(e,t,n=1){this.uniforms.uTop.value.setHex(e),this.uniforms.uHorizon.value.setHex(t),this.uniforms.uGain.value=n}},Id=[{id:`black`,start:0,end:1.6},{id:`limb`,start:1.6,end:8},{id:`figure`,start:8,end:14.6},{id:`scope`,start:14.6,end:19.6},{id:`title`,start:19.6,end:24.6},{id:`alley`,start:24.6,end:35.6},{id:`neighbours`,start:35.6,end:46},{id:`gate`,start:46,end:55},{id:`roomWide`,start:55,end:62},{id:`tea`,start:62,end:70.4},{id:`zhangClose`,start:70.4,end:77},{id:`cabinet`,start:77,end:87.5},{id:`cup`,start:87.5,end:101.5},{id:`stones`,start:101.5,end:115},{id:`price`,start:115,end:133},{id:`exit`,start:133,end:142},{id:`shopWide`,start:142,end:148},{id:`lathe`,start:148,end:158},{id:`tray`,start:158,end:166},{id:`dust`,start:166,end:170},{id:`stairs`,start:170,end:177},{id:`bullets`,start:177,end:187},{id:`load`,start:187,end:192},{id:`fire`,start:192,end:199},{id:`beef`,start:199,end:212},{id:`wrap`,start:212,end:222},{id:`jump`,start:222,end:236},{id:`wide`,start:236,end:247},{id:`float`,start:247,end:259},{id:`sunset`,start:259,end:263.6},{id:`raise`,start:263.6,end:266},{id:`hatch`,start:266,end:274},{id:`group`,start:274,end:280},{id:`glove`,start:280,end:284.6},{id:`draw`,start:284.6,end:289.6},{id:`aimSide`,start:289.6,end:291},{id:`aimPov`,start:291,end:297.4},{id:`insert`,start:297.4,end:299},{id:`firefly`,start:299,end:301.2},{id:`flight`,start:301.2,end:304.3},{id:`wait`,start:304.3,end:306},{id:`impact`,start:306,end:309.6},{id:`crack`,start:309.6,end:312.6},{id:`scatter`,start:312.6,end:315},{id:`flee`,start:315,end:320},{id:`turn`,start:320,end:325},{id:`leave`,start:325,end:332.6},{id:`endTitle`,start:332.6,end:340}],Ld=Object.fromEntries(Id.map(e=>[e.id,e])),Z={coldShot:19,sunTouch:264.4,lampGreen:267.5,hatchOpen:268.3,exitStart:269,exitGap:.22,exitTravel:4.2,visorsStart:275.5,visorsGap:.1,gloveOff:283.2,pistolOut:285.4,scopeMounted:289.2,fire:296,burstGap:1.65,shotGap:.11,flight:10,photoFlash:305.4,scream:309.8,flee:312.6,hatchClose:319.2,thrust:321},Rd=(()=>{let e=[];for(let t=0;t<3;t++)for(let n=0;n<10;n++)e.push(Z.fire+t*Z.burstGap+n*Z.shotGap);return e})(),zd=[[0,0],[19.6,.1],[222,.04],[236,.08],[247,.16],[259,.24],[266,.3],[274,.33],[280,.35],[291,.385],[301.2,.42],[306,.44],[315,.47],[320,.5],[340,.62]];function Bd(e){if(e<=zd[0][0])return zd[0][1];for(let t=1;t<zd.length;t++){let[n,r]=zd[t],[i,a]=zd[t-1];if(e<=n)return a+(r-a)*(e-i)/(n-i)}return zd[zd.length-1][1]}var Vd=[{id:`vo-001`,kind:`narration`,speaker:`旁白`,text:`同步轨道上，太阳每二十四小时落下一次。`,delivery:`旁白。低沉、平稳，像在陈述一条物理定律；句尾留半拍空白。`,start:2.4,end:7.4},{id:`vo-002`,kind:`narration`,speaker:`旁白`,text:`他在这里等日落。等的，是一次合影。`,delivery:`旁白。克制地收紧，第二个短句前停顿一拍，略带悬念。`,start:8.8,end:13.8},{id:`vo-003`,kind:`broadcast`,speaker:`广播`,text:`……太空电梯全线贯通，可控核聚变示范堆并网发电，人类正式进入太空时代……`,delivery:`收音机里的新闻播音员。字正腔圆、情绪昂扬，带窄频带失真和院墙里的回声；音量偏小，像从别人家窗里飘出来。`,start:25.6,end:34.4},{id:`vo-004`,kind:`chatter`,speaker:`邻居甲`,text:`听说没？太空电梯通了。`,delivery:`胡同里的老太太。随口闲聊，摇着蒲扇，语调上扬，带一点显摆。`,start:36.4,end:39.6},{id:`vo-005`,kind:`chatter`,speaker:`邻居乙`,text:`通了就通了。晚上的醋还没打呢。`,delivery:`中年男人。头也不抬地浇花，嘟囔着，带一点不耐烦的幽默。`,start:40.3,end:43.8},{id:`vo-006`,kind:`narration`,speaker:`旁白`,text:`胡同深处的老宅里，住着一个收集陨石的人。`,delivery:`旁白。语速放缓，带一点暖意，把镜头让给屋里的灯。`,start:47,end:52.5},{id:`vo-007`,kind:`dialogue`,speaker:`收藏者`,text:`来啦？快请坐，茶刚泡好。`,delivery:`收藏者。五十多岁，热情、舒展，一见面就笑；尾音上扬。`,start:56.2,end:59.4},{id:`vo-008`,kind:`dialogue`,speaker:`收藏者`,text:`您是军人吧。现在的军人已经不太像军人了，可您，我一眼就能看出来。`,delivery:`收藏者。端着茶壶，边倒边说；前半句随意，后半句压低、肯定。`,start:62.8,end:69.4},{id:`vo-009`,kind:`dialogue`,speaker:`章北海`,text:`您也曾经是军人。`,delivery:`章北海。男中音，话少，字句干净；平静地回敬，不带炫耀。`,start:70.9,end:73.2},{id:`vo-010`,kind:`dialogue`,speaker:`收藏者`,text:`好眼力。我大半辈子都在总参测绘局。`,delivery:`收藏者。先是一愣，随即笑开；带着一点自得。`,start:73.9,end:76.6},{id:`vo-011`,kind:`dialogue`,speaker:`章北海`,text:`怎么会迷上陨石？`,delivery:`章北海。真的好奇，语速不快。`,start:77.5,end:79.5},{id:`vo-012`,kind:`dialogue`,speaker:`收藏者`,text:`它们来自尘世之外。每拿到一块，就像去了一趟新的外星世界。`,delivery:`收藏者。说到心爱之物，眼睛发亮；第二个句子放慢，像在回忆。`,start:80.2,end:87},{id:`vo-013`,kind:`dialogue`,speaker:`章北海`,text:`地球本身就是一块大陨石。我脚下的石头，手里的茶杯，都是陨石。`,delivery:`章北海。带着一点笑意，从容地讲道理；说到“茶杯”时举起杯子。`,start:88.3,end:97.3},{id:`vo-014`,kind:`dialogue`,speaker:`收藏者`,text:`呵呵，您很精明，已经开始砍价了。`,delivery:`收藏者。指着对方笑出声来，亲热地打趣。`,start:98.2,end:101.2},{id:`vo-015`,kind:`dialogue`,speaker:`章北海`,text:`我不要贵重的。要比重大，冲击下不易碎，容易加工。`,delivery:`章北海。转入正题，语气像在下达技术指标，一条一条，清楚利落。`,start:102,end:106.6},{id:`vo-016`,kind:`dialogue`,speaker:`收藏者`,text:`明白了，要雕刻是吧。`,delivery:`收藏者。恍然大悟，语速轻快。`,start:107.2,end:109.6},{id:`vo-017`,kind:`dialogue`,speaker:`章北海`,text:`最好能用车床加工。`,delivery:`章北海。补上一句，不容商量。`,start:110.2,end:112.4},{id:`vo-018`,kind:`dialogue`,speaker:`收藏者`,text:`那就是铁陨石了。`,delivery:`收藏者。行家口吻，一锤定音。`,start:113,end:114.8},{id:`vo-019`,kind:`dialogue`,speaker:`收藏者`,text:`这样大小和档次的，国际上每克二十美元。每块六万，三块十八万。`,delivery:`收藏者。生意人的铺垫，报数字时放慢、加重，尾音试探。`,start:115.5,end:120.5},{id:`vo-020`,kind:`dialogue`,speaker:`章北海`,text:`给个账号，我现在就付款。`,delivery:`章北海。没有半句还价，掏出手机，语气平常得像在买一件日用品。`,start:121.1,end:123.6},{id:`vo-021`,kind:`dialogue`,speaker:`收藏者`,text:`其实……我是准备你还价的。`,delivery:`收藏者。尴尬地笑，欲言又止；省略号处停一下。`,start:124.2,end:127.6},{id:`vo-022`,kind:`dialogue`,speaker:`章北海`,text:`不，就这个价。算是我对要送的人的尊重。`,delivery:`章北海。平静而坚决；后半句放轻，底下压着不能说的东西。`,start:128.1,end:132.4},{id:`vo-023`,kind:`narration`,speaker:`旁白`,text:`在为人类的生存而战的时候，大部分人仍然守着自己固有的生活。这让他觉得温暖，也踏实。`,delivery:`旁白。全片的主题句。语速舒缓，语气温厚；最后两个词轻轻落下。`,start:134,end:141.6},{id:`vo-024`,kind:`narration`,speaker:`旁白`,text:`三块陨石，被他切成三十六根铅笔粗细的小圆柱。`,delivery:`旁白。冷静、精确，让数字自己说话；压在机床的轰鸣之上。`,start:149,end:155},{id:`vo-025`,kind:`narration`,speaker:`旁白`,text:`剩下的工作，在一间隐蔽的地下室里完成。`,delivery:`旁白。压低声音，语速放慢，像怕隔墙有耳。`,start:171,end:176},{id:`vo-026`,kind:`narration`,speaker:`旁白`,text:`三十六发无壳子弹，弹头取下，再粘上一小段陨石。`,delivery:`旁白。一字一句，手上在做的动作；句尾收住。`,start:178,end:184},{id:`vo-027`,kind:`narration`,speaker:`旁白`,text:`包着的是一块生牛肉。布，是航天服的材料。`,delivery:`旁白。解释性的两句，冷静；第二个短句前停顿。`,start:200,end:205.6},{id:`vo-028`,kind:`monologue`,speaker:`章北海（内心）`,text:`碎了。碎得看不出加工的痕迹。`,delivery:`章北海内心独白，不出声。满意，但声音更冷；第二个“碎”字略重。`,start:207,end:211},{id:`vo-029`,kind:`narration`,speaker:`旁白`,text:`三十二发，收好。然后，去做进入太空的准备。`,delivery:`旁白。平静地收束这一段，像合上一只盒子。`,start:213.5,end:219.5},{id:`vo-030`,kind:`narration`,speaker:`旁白`,text:`他冬眠了很久。醒来时，人类刚刚来到海岸边，连造船的船坞都还没有。`,delivery:`旁白。跨越时间的转场，语气变得开阔而冷；不要煽情。`,start:223,end:230},{id:`vo-031`,kind:`monologue`,speaker:`章北海（回忆）`,text:`上级不希望我们那时成为不能出海的舰队政委吧？`,delivery:`章北海的回忆，当年对上级说的一句半开玩笑的话；带着克制的幽默，尾音上扬。`,start:230.8,end:235.4},{id:`vo-032`,kind:`narration`,speaker:`旁白`,text:`他把定位单元留在了舱里。没有人知道他离开了基地。`,delivery:`旁白。交代行动细节，冷静；后半句留出孤独的余味。`,start:237,end:244},{id:`vo-033`,kind:`monologue`,speaker:`章北海（内心）`,text:`在这里，我不依附于任何世界。只是存在着。`,delivery:`章北海内心独白，不出声。缓慢、辽远，像在真空里呼吸；第二个短句前停一拍。`,start:248,end:254},{id:`vo-034`,kind:`monologue`,speaker:`章北海（内心）`,text:`父亲的在天之灵，大概也是这种感觉。`,delivery:`章北海内心独白，不出声。提到父亲时声音发软，克制住，不哭。`,start:255,end:258.6},{id:`vo-035`,kind:`narration`,speaker:`旁白`,text:`合影要逆着阳光，面罩要调成透明。所以，只能在日落的时候。`,delivery:`旁白。解释时机，语气里有倒计时的意味；最后一句放慢。`,start:259.4,end:265.6},{id:`vo-036`,kind:`monologue`,speaker:`章北海（内心）`,text:`那三个人，用微薄的投入开启了太空时代的黎明。他们也是无辜的。`,delivery:`章北海内心独白，不出声。诚实的迟疑；“无辜”两个字很轻，却很重。`,start:281,end:288},{id:`vo-037`,kind:`monologue`,speaker:`章北海（内心）`,text:`可那段经历，禁锢了他们的思想。要飞向恒星，必须消灭他们。`,delivery:`章北海内心独白，不出声。把自己说服；后半句斩钉截铁，不留余地。`,start:291.4,end:295.9},{id:`vo-038`,kind:`monologue`,speaker:`章北海（内心）`,text:`十秒。`,delivery:`章北海内心独白，不出声。极短，嘴唇不动；像读秒。`,start:301.4,end:303.2},{id:`vo-039`,kind:`scene`,speaker:`合影者`,text:`陨石雨！`,delivery:`没有声音：真空里听不见。画面上几个人同时张口尖叫，从口型读出这三个字；字幕随之一亮。`,start:309.8,end:312},{id:`vo-040`,kind:`monologue`,speaker:`章北海（内心）`,text:`他们的死，并不能保证人类造出飞向恒星的船。`,delivery:`章北海内心独白，不出声。寒冷而平静，没有胜利的快意。`,start:321,end:326.5},{id:`vo-041`,kind:`monologue`,speaker:`章北海（内心）`,text:`但我做了我能做的。`,delivery:`章北海内心独白，不出声。轻描淡写，落在句尾。`,start:327.3,end:329.6},{id:`vo-042`,kind:`monologue`,speaker:`章北海（内心）`,text:`父亲，我可以安心了。`,delivery:`章北海内心独白，不出声。对着虚空说，声音很轻；说完不再说话。`,start:330.3,end:332.6}],Hd=Vd.filter(e=>e.kind===`dialogue`||e.kind===`chatter`),Ud=/[，。？！…、：；\s「」]/;function Wd(e,t){for(let n of Hd){if(n.speaker!==e||t<n.start||t>n.end)continue;let r=n.text,i=Math.min(r.length-1,Math.floor((t-n.start)/(n.end-n.start)*r.length));return!Ud.test(r[i])&&i%2==0}return!1}var Gd=44,Kd=26,qd=100,Jd=-21.5*Ll,Yd=-50*Ll,Xd=e=>Jd+e*Ll,Zd=e=>Yd+e*Ll,Qd=11051672,$d=8354418,ef=6318192,tf=4936282,nf=11183515,rf=12301995,af=11841960,of=7228470,sf=7611932,cf=(e,t,n)=>{let r=t%2==0?1:.94,i=(n+t%2*2)%4==0?.9:1;return J(Y(Qd,e,t,n,.06,3),r*i)},lf=(e,t,n)=>t<=2?Y($d,e,t,n,.05,4):cf(e,t,n),uf=(e,t,n)=>J(Y(n%2==0?ef:tf,e,t,n,.07,6),1),df=[[12,20],[12,60],[31,44]];function ff(){let e=new X(Gd,Kd,qd);e.box(0,0,0,43,0,99,(e,t,n)=>J(Y((Math.floor(e/3)+Math.floor(n/4))%2==0?nf:rf,e,0,n,.05,9),1)),e.box(12,1,0,12,13,95,lf),e.box(0,1,0,0,13,95,lf),e.box(0,1,0,12,13,0,lf),e.box(0,1,95,12,13,95,lf);for(let t=0;t<=13;t++)e.box(t,14,0,t,14+Math.max(0,Math.round(3-Math.abs(t-6)*.5)),95,uf);e.box(31,1,0,31,13,95,lf),e.box(43,1,0,43,13,95,lf),e.box(31,1,0,43,13,0,lf),e.box(31,1,95,43,13,95,lf);for(let t=30;t<=43;t++)e.box(t,14,0,t,14+Math.max(0,Math.round(3-Math.abs(t-37)*.5)),95,uf);e.box(31,1,75,43,19,89,lf),e.box(30,20,74,44,20,90,uf),e.box(33,21,74,38,21,90,uf),e.carve(31,1,79,35,12,85),e.carve(36,1,76,42,17,88),e.box(36,1,76,42,1,88,()=>5592666),e.box(31,1,79,35,1,85,()=>5000528),e.box(43,1,76,43,17,88,()=>2895411),e.box(36,1,75,42,17,75,()=>2895411),e.box(36,1,89,42,17,89,()=>2895411),e.box(36,18,76,42,18,88,()=>2369066),e.box(31,1,78,31,13,78,sf),e.box(31,1,86,31,13,86,sf),e.box(31,13,78,31,13,86,sf),e.box(31,14,80,31,15,84,2043727),e.box(29,1,78,30,1,86,()=>Y(af,29,1,80,.04,2));for(let t of[77,86])e.box(29,1,t,30,2,t+1,()=>Y(af,29,2,t,.04,5)),e.box(29,3,t,30,3,t+1,()=>9868170);for(let[t,n]of df)e.carve(t,6,n,t,10,n+5),e.box(t,5,n-1,t,5,n+6,of),e.box(t,11,n-1,t,11,n+6,of),e.box(t,6,n-1,t,10,n-1,of),e.box(t,6,n+6,t,10,n+6,of),e.box(t,6,n+2,t,10,n+2,of),e.box(t,8,n,t,8,n+5,of);e.carve(12,1,48,12,10,52),e.box(12,1,47,12,11,47,of),e.box(12,1,53,12,11,53,of),e.box(12,11,47,12,11,53,of),e.box(13,1,47,13,1,53,()=>Y(af,13,1,50,.04,7)),e.box(29,1,52,30,2,58,()=>Y(of,29,2,55,.08,8));let t=[5208634,6261306,4155962];[52,54,56].forEach((n,r)=>{e.box(29,3,n,30,4,n+1,()=>Y(10117696,29,3,n,.08,10+r)),e.box(29,5,n,30,6,n+1,()=>Y(t[r],29,5,n,.12,20+r)),e.set(29+r%2,7,n+r%2,r===1?15251520:13650522)}),e.box(28,1,50,29,2,51,()=>Y(10117696,28,1,50,.08,13)),e.box(28,3,50,29,4,51,()=>Y(5208634,28,3,50,.12,23)),e.set(28,5,51,15251520),e.box(13,1,40,14,2,43,(e,t,n)=>K(e,t,n,31)>.5?11062402:15658720),e.box(13,1,28,14,4,34,(e,t,n)=>(e+t+n)%3==0?1579035:2894896),e.box(29,1,34,29,22,34,()=>Y(8024164,29,5,34,.06,12)),e.box(28,20,34,30,20,34,()=>6971734);for(let t=12;t<=24;t++)for(let n=54;n<=72;n++)for(let r=8;r<=25;r++){if(Math.hypot((r+.5-16.5)/8,(t+.5-18)/5.5,(n+.5-63)/8)>.72+zu(r*.3,t*.3,n*.3,2,15)*.5)continue;let i=K(r,t,n,16);e.set(r,t,n,J(i>.8?12102720:i>.4?8164410:6060596,.85+i*.3))}e.box(13,1,96,30,13,99,lf),e.box(12,14,95,31,14,99,uf);let n=e.mesh(Ll,Vu(),`min`);return n.position.set(Jd,0,Yd),n.frustumCulled=!1,n}function pf(){let e=new X(60,8,40),t=(t,n,r,i,a,o)=>{for(let s=0;s<8;s++)for(let c=0;c<40;c++)for(let l=0;l<60;l++)Math.hypot((l-t)/i,(s-n)/a,(c-r)/o)<1&&e.set(l,s,c,s===Math.round(n)?16777215:15133166)};t(14,3,12,11,2.4,6),t(22,4,10,7,2.6,5),t(44,3,26,12,2.2,7),t(36,2,30,8,2,5);let n=e.mesh(1.4,Vu(),`min`);return n.position.set(-42,26,30),n.castShadow=!1,n.receiveShadow=!1,n}var mf=[`..##....`,`..##....`,`.####...`,`#####...`,`##..##..`,`#....#..`,`##..##..`,`.####...`],hf={legR:[-1,0,.08],legL:[-1,0,-.08],lift:-5.2,armL:[-.6,0,-.1],neck:[.06,0,0]},gf={armL:[-1,0,-.12],armR:[-.12,0,.05],neck:[.32,0,0]},_f={armL:[-.5,0,.1],armR:[0,0,.04]},vf=[{t:24.6,x:.2,z:-8.2},{t:35.6,x:.2,z:-2.6},{t:46,x:.2,z:3.8},{t:49.6,x:.45,z:6.9},{t:50.3,x:.5,z:7.2,yaw:Math.PI/2},{t:53,x:.5,z:7.2,yaw:Math.PI/2},{t:53.6,x:1.75,z:7.2,y:Ll},{t:54,x:2.2,z:7.2,y:0},{t:54.8,x:2.9,z:7.2,y:0},{t:132.2,x:2.9,z:7.2,yaw:-Math.PI/2,pose:_f,face:`soft`},{t:132.8,x:2.2,z:7.2,pose:_f},{t:133.2,x:1.75,z:7.2,y:Ll,pose:_f},{t:134.6,x:.4,z:6.8,y:0,pose:_f},{t:142,x:.2,z:.9,pose:_f}],yf=[{t:24,x:-1.35,z:.3,yaw:1.25,pose:hf,look:`worker`},{t:39.8,look:`zhang`},{t:43.4,look:`worker`},{t:132,look:`worker`},{t:136.6,look:`zhang`}],bf=[{t:24,x:1.45,z:-.45,yaw:0,pose:gf},{t:36.2,look:`granny`},{t:40},{t:132,pose:gf,look:`granny`},{t:136.6,yaw:-2.5,pose:{},look:`zhang`}],xf=new j(-.15,2.5,1.4),Sf=class{group=new Xn;sun=new Oi(16757866,5);fill=new Oi(9414911,0);hemi=new mi(12571903,11569760,1.5);lantern=new Ti(16752720,0,12,1.6);lamp=new Ti(16758896,0,13,1.5);fog=new $n(15779984,12,90);sky=new Fd;panes=new nn({color:16769712});lanternMat=new nn({color:16734762});bulbMat=new nn({color:16773320});curtainMat=new nn({color:16763024});leafL;leafR;zhang;granny;worker;parcel;a=new I;b=new I;constructor(){let e=this.group;e.name=`set:alley`,e.add(this.sky.mesh,ff(),pf());for(let[t,n]of df){let r=new L(new R(.05,5*Ll,6*Ll),this.panes);r.position.set(Xd(t+.5),8.5*Ll,Zd(n+3)),e.add(r)}let t=new L(new R(.16,.2,.42),new Xr({color:6964784}));t.position.set(Xd(13)+.1,6*Ll+.1,Zd(22.5)),e.add(t);let n=new L(new R(.02,.08,.2),this.panes);n.position.set(Xd(13)+.19,6*Ll+.12,Zd(22.5)),e.add(n);let r=new L(new R(.04,1.3,5*Ll),this.curtainMat);r.position.set(Xd(12)+.14,2.475-.65,Zd(50.5)),e.add(r);let i=new L(new R(.32,.32,.32),new Xr({color:7228470}));i.position.set(-1.4,.16,.28),i.castShadow=!0,e.add(i),this.leafL=kd(),this.leafL.position.set(Xd(31)+.03,Ll,Zd(79)),this.leafR=kd(),this.leafR.position.set(Xd(31)+.03,Ll,Zd(86)),e.add(this.leafL,this.leafR);let a=new L(new R(.3,.38,.3),this.lanternMat);a.position.set(Xd(30)+.1,15.5*Ll,Zd(82.5)),e.add(a),this.lantern.position.copy(a.position).add(new j(-.4,-.2,0));let o=new L(Il({palette:{"#":2764340},layers:[mf,mf],axis:`x`,voxel:.15}),Vu());o.position.set(Xd(31)-.2,0,Zd(25)),o.rotation.set(0,Math.PI/2,.12),o.castShadow=!0,e.add(o);let s=new nn({color:1842722}),c=new L(new R(4.3,.025,.025),s);c.position.set(Xd(29)-2.05,20*Ll+.3,Zd(34)),e.add(c);for(let t of[-.5,.5]){let n=new L(new R(.025,.025,13.5),s);n.position.set(Xd(29)+t,20*Ll+.2,Zd(34)+6.7),e.add(n)}let l=new L(new R(4.28,.02,.02),s);l.position.set(0,3.05,xf.z);let u=new L(new R(.02,.3,.02),s);u.position.set(xf.x,2.9,xf.z);let d=new L(new R(.36,.07,.36),new Xr({color:2896440}));d.position.set(xf.x,2.74,xf.z);let f=new L(new R(.16,.16,.16),this.bulbMat);f.position.set(xf.x,2.63,xf.z),e.add(l,u,d,f),this.lamp.position.copy(xf),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(1024,1024),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.04,this.sun.target.position.set(0,1.5,0),this.sun.position.set(-5.5,11,19.8);let p=this.sun.shadow.camera;p.left=-13,p.right=13,p.top=13,p.bottom=-13,p.near=1,p.far=60,p.updateProjectionMatrix(),this.fill.position.set(.5,6,-10),this.fill.target.position.set(0,1,0),e.add(this.sun,this.sun.target,this.fill,this.fill.target,this.hemi,this.lantern,this.lamp),this.zhang=new Du({look:Ou,faces:{soft:{browStyle:`soft`,mouth:`neutral`},talk:{mouth:`open`}},outfit:bu,heightM:1.82}),this.granny=new Du({look:Au,faces:{talk:{mouth:`open`}},outfit:Su,heightM:1.56,arm:`slim`}),this.worker=new Du({look:ju,faces:{talk:{mouth:`open`}},outfit:Cu,heightM:1.72}),e.add(this.zhang.root,this.granny.root,this.worker.root),this.granny.figure.anchors.handR.add(md());let m=gd();m.rotation.x=.5,this.worker.figure.anchors.handL.add(m);let h=new L(new R(.025,.34,.025),new nn({color:11064575}));h.position.set(1.74,.7,.3),e.add(h),this.parcel=new L(new R(.26,.14,.2),new Xr({color:8017466})),this.parcel.position.set(0,.02,.02),this.parcel.castShadow=!0,this.zhang.figure.anchors.handL.add(this.parcel),this.setTime(0)}setTime(e){let t=(t,n)=>this.a.setHex(t).lerp(this.b.setHex(n),e);this.sun.color.copy(t(16757866,16738874)),this.sun.intensity=U(5,.55,e),this.hemi.color.copy(t(12571903,5928140)),this.hemi.groundColor.copy(t(11569760,4865076)),this.hemi.intensity=U(1.5,1.4,e),this.sky.set(t(5211862,1451098).getHex(),t(16761466,14712928).getHex(),U(1.15,1,e)),this.fog.color.copy(t(15779984,3947100)),this.panes.color.setHex(16768168).multiplyScalar(U(.6,2,e)),this.curtainMat.color.setHex(16763024).multiplyScalar(U(.45,1.25,e)),this.lanternMat.color.setHex(16734762).multiplyScalar(U(.8,3.4,e)),this.bulbMat.color.setHex(16773320).multiplyScalar(U(.3,4.2,e)),this.lantern.intensity=U(0,16,e),this.lamp.intensity=U(0,12,e),this.fill.intensity=U(0,.9,e)}},Cf=class{set;constructor(e){this.set=e}gateOpen(e){return Math.max(G(e,51.2,53)-G(e,54.2,55),G(e,132,133.6)-G(e,135.6,136.8))}apply(e,t){let n=this.set,r=+(e>100);n.setTime(r),t.scene.fog=n.fog;let i=eu(vf,e),a=eu(yf,e),o=eu(bf,e),s={zhang:i,granny:a,worker:o},c=i.pose,l=Kl(e,39.9,41.6,.35);l>0&&(c={...c,neck:[(c.neck?.[0]??0)+.22*l,(c.neck?.[1]??0)+.35*l,0]}),iu(n.zhang,i,c),n.parcel.visible=e>100;let u=Math.sin(e*5.2)*.2,d={...a.pose,armR:[-1.15+u*.25,0,.14+u]};a.look&&(d={...tu(a,s[a.look].x,s[a.look].z),armR:d.armR}),iu(n.granny,a,d),n.granny.face(Wd(`邻居甲`,e)?`talk`:`base`),iu(n.worker,o,o.look?tu(o,s[o.look].x,s[o.look].z,.6):o.pose),n.worker.face(Wd(`邻居乙`,e)?`talk`:`base`);let f=this.gateOpen(e);n.leafL.rotation.y=f*1.45,n.leafR.rotation.y=Math.PI-f*1.45}};function wf(){let e=new Sf;return{group:e.group,scene:new Cf(e)}}function Tf(){let e=e=>Ld[e],t=(e,t)=>{ou(e.context,`alley`).apply(e.time,e.context),cu(e.context.camera,t),e.context.post.bloom.strength=.45,e.context.post.uniforms.uVignette.value=.4};return[q(`alley`,e(`alley`).start,e(`alley`).end,`alley`,e=>{let n=W(e.progress),r=[U(-.9,-.45,n),U(3.4,2.3,n),U(-10.9,-9.4,n)],i=[U(.2,.3,n),U(1.5,.95,n),U(-7.6,-1.5,n)];t(e,{pos:r,look:i,fov:40,near:.2,far:400}),e.context.post.exposure=1.25,e.context.post.uniforms.uFade.value=1-G(e.time,24.6,26.2)}),q(`neighbours`,e(`neighbours`).start,e(`neighbours`).end,`alley`,e=>{let n=W(e.progress);t(e,{pos:[U(.35,.2,n),1.5,U(8.4,7.9,n)],look:[-.05,1.2,.5],fov:34,near:.2,far:400}),e.context.post.exposure=1.25}),q(`gate`,e(`gate`).start,e(`gate`).end,`alley`,e=>{let n=W(e.progress);t(e,{pos:[U(-1.6,-1.45,n),U(1.05,1.15,n),U(3.3,3.6,n)],look:[2.2,U(1.75,1.9,n),7.35],fov:44,near:.2,far:400}),e.context.post.exposure=1.25,e.context.post.uniforms.uFade.value=G(e.time,54.2,55)}),q(`exit`,e(`exit`).start,e(`exit`).end,`alley`,e=>{let n=W(e.progress);t(e,{pos:[U(-.95,-.8,n),U(1.5,1.85,n),U(-4.8,-5.3,n)],look:[.35,U(1.3,1.45,n),U(3.6,2.6,n)],fov:36,near:.2,far:400}),e.context.post.exposure=1.45,e.context.post.uniforms.uFade.value=1-G(e.time,133,134.4),e.context.post.bloom.strength=.7})]}var Ef=class{max;mesh;count=0;matrix=new st;colour=new I;constructor(e,t){this.max=e,this.mesh=new kr(new R(1,1,1),t,e),this.mesh.instanceMatrix.setUsage(T),this.mesh.frustumCulled=!1,this.mesh.setColorAt(0,this.colour.setRGB(1,1,1)),this.mesh.instanceColor.setUsage(T),this.mesh.count=0}begin(){this.count=0}add(e,t,n,r,i,a,o,s=0){if(this.count>=this.max||r<=0)return;let c=r;this.matrix.makeRotationFromEuler(new _t(s*1.3,s*2.1,s*.7)),this.matrix.scale(new j(c,c,c)),this.matrix.setPosition(e,t,n),this.mesh.setMatrixAt(this.count,this.matrix),this.mesh.setColorAt(this.count,this.colour.setRGB(i,a,o)),this.count++}end(){this.mesh.count=this.count,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}},Df=new j,Of=new j,kf=new j;function Af(e){let t=Math.abs(e.y)>.9?new j(1,0,0):new j(0,1,0),n=new j().crossVectors(e,t).normalize();return[n,new j().crossVectors(e,n).normalize()]}function jf(e,t,n){if(n<t.start||n>t.start+t.duration+t.life)return;let r=typeof t.dir==`function`?t.dir(n):t.dir,[i,a]=Af(r),o=t.duration/t.count;for(let s=0;s<t.count;s++){let c=t.start+(s+.5)*o,l=n-c;if(l<0||l>t.life)continue;let u=e=>{let n=Math.imul(s+1,2654435761)^Math.imul(e+3,40503)^Math.imul(t.seed+11,2246822519);return n=Math.imul(n^n>>>15,2246822519),n^=n>>>13,(n>>>0)/4294967296},d=u(1)*Math.PI*2,f=Math.sqrt(u(2))*t.spread,p=t.speed*(.55+.45*u(3)),m=t.drag??0,h=m>0?p*(1-Math.exp(-m*l))/m:p*l;Df.copy(r).multiplyScalar(h),Of.copy(i).multiplyScalar(Math.cos(d)*f*h),kf.copy(a).multiplyScalar(Math.sin(d)*f*h),Df.add(Of).add(kf).add(typeof t.origin==`function`?t.origin(c):t.origin),t.gravity&&(Df.y-=.5*t.gravity*l*l);let g=l/t.life,_=t.size*(.5+.9*Math.sin(Math.min(1,g*1.6)*Math.PI*.5))*(1-g*g),v=t.colour,y=t.colour2??t.colour,b=t.colour2?Math.min(1,Math.max(0,(g-.25)*2.2)):0;e.add(Df.x,Df.y,Df.z,_,v[0]+(y[0]-v[0])*b,v[1]+(y[1]-v[1])*b,v[2]+(y[2]-v[2])*b,u(4)*6+l*2)}}var Mf=class{pivot=new Xn;q=new ce;constructor(e,t){e.position.set(t[0],t[1],t[2]),this.pivot.add(e)}aim(e,t){e.updateWorldMatrix(!0,!1),e.getWorldQuaternion(this.q).invert().multiply(t),this.pivot.quaternion.copy(this.q)}},Nf=new ce().setFromEuler(new _t(-Math.PI/2,0,0)),Pf=Ll/2,Ff=48,If=32,Lf=40,Rf=-48/2*Pf,zf=-40/2*Pf,Bf=e=>Rf+e*Pf,Vf=e=>zf+e*Pf,Hf=1.82,Uf=Hf/32,Wf=9.5*Uf,Gf=7828844,Kf=(e,t,n)=>{let r=t>>3,i=t%8==0||(e+r*5)%12==0&&e>0&&e<47||(n+r*5)%12==0&&n>0&&n<39,a=t%8==4&&t>4&&t<28&&(e%6==3&&(n===0||n===39)||n%6==3&&(e===0||e===47)),o=zu(e*.12,t*.045,n*.12,3,21),s=zu(e*.5,t*.03,n*.5,2,23),c=.74+o*.36-(s>.62?(s-.62)*.9:0);return i&&(c*=.82),a&&(c*=.5),t<3&&(c*=.8),J(Y(Gf,e,t,n,.035,31),c)},qf=e=>e<=4?11:2*(5-Math.floor((e-5)/2)),Jf=(e,t,n)=>{let r=t===qf(n),i=r&&(n===4||(n-5)%2==1);return J(Y(r?7302502:6118229,e,t,n,.05,45),i?1.22:r?1:.86)},Yf=e=>{if(e<=Vf(5))return 12*Pf;if(e>=Vf(15))return 0;let t=(e-Vf(5))/(2*Pf),n=Math.floor(t),r=t-n,i=(10-2*n)*Pf+Pf*(1-2*r);return U(U(12*Pf,i,W((e-Vf(5))/.09)),0,W((e-(Vf(15)-.09))/.09))};function Xf(){let e=new X(Ff,If,Lf);e.box(0,0,0,47,0,39,(e,t,n)=>e>=9&&e<=12&&n>=29&&n<=32?e===9||e===12||n===29||n===32?2763822:(e+n)%2==0?1382170:3816510:J(Y(5592143,e,0,n,.05,41),.8+zu(e*.1,0,n*.1,3,42)*.4)),e.box(0,1,0,47,30,0,Kf),e.box(0,1,39,47,30,39,Kf),e.box(0,1,0,0,30,39,Kf),e.box(47,1,0,47,30,39,Kf),e.box(0,31,0,47,31,39,(e,t,n)=>J(Y(4868420,e,0,n,.05,43),.85+zu(e*.1,3,n*.1,2,44)*.3));for(let t of[8,19,30])e.box(0,29,t,47,30,t+1,()=>3947319);e.box(35,1,1,46,11,4,Jf);for(let t=1;t<=5;t++){let n=5+2*(5-t);e.box(35,1,n,46,2*t,n+1,Jf)}for(let t=1;t<=14;t++){let n=qf(t);e.set(35,n+8,t,3093302),(t===1||t===4||t===8||t===12)&&e.box(35,n+1,t,35,n+7,t,3093302)}e.carve(38,12,0,44,29,0);for(let t of[37,45])e.box(t,12,0,t,30,0,3093302);e.box(37,30,0,45,30,0,3093302);let t=7109248;e.box(2,23,1,33,23,1,t),e.box(2,25,1,26,25,1,9072446),e.box(7,1,1,7,25,1,t);for(let t of[4,13,22,31])e.box(t,22,1,t,26,1,3093302);e.box(7,13,2,8,14,2,10104613),e.box(27,13,1,31,19,2,(e,t,n)=>n===2&&e===29&&t===16?12597547:n===2&&e>=28&&e<=30&&t===18?14210246:e===27||e===31||t===13||t===19?4016195:J(Y(6122338,e,t,n,.04,51),1)),e.box(29,20,1,29,30,1,3817284),e.box(15,13,0,18,19,0,(e,t)=>t>=18?11022890:t===13?9077876:(e+t)%2==0?14209728:13025454),e.box(46,26,1,46,26,38,3817284),e.box(1,20,1,1,20,38,t);let n=e.mesh(Pf,Vu(),`min`);return n.position.set(Rf,0,zf),n.frustumCulled=!1,n}function Zf(){let e=new Xn,t=new X(12,20,9);t.box(0,1,0,11,1,8,(e,t,n)=>J(Y(5922652,e,0,n,.05,61),1)),t.box(0,18,0,11,19,8,()=>15330792);for(let e of[0,11])t.box(e,2,0,e,17,8,(e,t)=>t<9?10466726:14673634);t.box(1,2,0,10,17,0,(e,t)=>t<9?10466726:14673634);let n=t.mesh(Pf,Bu(1.05),`min`);n.position.set(Bf(35),11*Pf,zf-9*Pf),n.castShadow=!1,n.receiveShadow=!1,e.add(n);let r=Od(.6,.04,.3,16054527,2.6);return r.position.set(Bf(41),29*Pf-.03,zf-4.5*Pf),e.add(r),e}function Qf(){let e=new X(14,36,1);return e.box(0,0,0,13,35,0,(e,t)=>e===0||e===13||t===0||t===35?3752779:e>=4&&e<=9&&t>=22&&t<=28?(e+t)%2==0?1780278:2372671:e>=11&&e<=12&&t>=16&&t<=18?13159632:t===9?3752779:J(Y(5069411,e,t,0,.04,71),1)),e.mesh(Pf/2,Vu(),`min`)}function $f(e){let t=new Xn,n=new L(new R(.014,e,.014),new Xr({color:1382170}));n.position.y=-e/2;let r=new L(new R(.05,.07,.05),new Xr({color:2762274}));r.position.y=-e-.02;let i=Od(.085,.1,.085,16767392,4.5);return i.position.y=-e-.1,t.add(n,r,i),{group:t,glow:i}}function ep(){let e=new X(5,20,13);for(let t of[0,4])for(let n of[0,12])e.box(t,0,n,t,19,n,3817285);for(let t of[1,6,11,16])e.box(0,t,0,4,t,12,5593953);for(let[t,n,r,i,a]of[[1,2,1,3,10123850],[2,2,7,4,5072247],[1,2,10,2,8014388],[1,7,2,4,7040883],[2,7,8,3,9072200],[1,12,1,3,4020810],[2,12,6,5,10123850],[1,17,3,4,5593953]])e.box(t,n,r,t+2,n+1,r+i-1,(e,t,n)=>J(Y(a,e,t,n,.06,75),1));let t=e.mesh(Pf,Vu(),`min`);return t.position.set(Bf(1),0,Vf(22)),t}function tp(){let e=new X(10,9,12),t=(e,t,n)=>J(Y(10123850,e,t,n,.05,77),.9+K(e,t,n,78)*.2);e.box(3,0,0,9,3,5,t),e.box(4,4,1,8,7,4,t),e.box(0,0,7,4,3,11,t),e.box(6,1,0,6,2,5,13154442),e.box(6,5,1,6,6,4,13154442);let n=e.mesh(Pf,Vu(),`min`);return n.position.set(Bf(37),0,Vf(24)),n}function np(){let e=new X(32,16,20);e.box(0,14,0,31,15,19,(e,t,n)=>J(Y(7295544,e,t,n,.06,81),.85+zu(e*.13,t,n*.13,2,82)*.35)),e.box(1,12,1,30,13,18,(e,t,n)=>e===1||e===30||n===1||n===18?J(Y(5586988,e,t,n,.05,83),1):null);for(let t of[1,29])for(let n of[1,17])e.box(t,0,n,t+1,11,n+1,4863782);e.box(2,4,9,29,4,10,4863782);let t=e.mesh(Pf/2,Vu(),`min`);return t.position.set(-1.4,0,-.75),t}var rp={x:-.5,y:0,z:-.88,yaw:0},ip={x:-.5,y:.9,z:-.27},ap=.034,op=ip.y+.02,sp=e=>{let t=Math.floor(e/6),n=5-t,r=t%2==0?e%6:5-e%6;return[ip.x+(r-2.5)*ap,ip.z+(n-2.5)*ap]},cp={x:-.2,y:.9,z:-.45},lp=e=>[cp.x+(e%8-3.5)*.022,cp.z+(Math.floor(e/8)-1.5)*.022],up={x:-.08,y:.9,z:-.12},dp={x:-1.05,y:.9,z:-.15},fp=[-.72,.917,-.2],pp=[-.76,.912,-.42],mp={x:-.88,y:.9,z:-.182},hp=.004,gp=[-.49,1.46,-.14],_p=.22,vp=e=>177.5+.11*e+.06,yp=e=>182.3+.11*e+.03,bp=e=>187.45+.45*e,xp=new I(12745274),Sp=new I(9409948);function Cp(e,t){let n=new X(2,2,e);return n.box(0,0,0,1,1,e-1,(e,n,r)=>t?(e+n+r)%3==0?16777215:12895428:r===0?9080682:J(4015672,.9+K(e,n,r,3)*.2)),n.geometry(.008,`center`)}function wp(){let e=new X(12,1,12);e.box(0,0,0,11,0,11,(e,t,n)=>J(Y(3356733,e,0,n,.05,91),e===0||e===11||n===0||n===11?1.3:1));let t=e.mesh(.02,Vu(),`center`);return t.position.set(ip.x,ip.y+.01,ip.z),t}function Tp(e,t){let n=new X(7,2,7);n.box(0,0,0,6,0,6,14275782),n.shell(0,1,0,6,1,6,12894126);let r=n.mesh(.02,Vu(),`center`);return r.position.set(e,.92,t),r}function Ep(){let e=Pl({roughness:.45,metalness:.5}),t=new X(12,4,7);t.box(0,0,0,11,0,6,6957606),t.shell(0,1,0,11,3,6,(e,t,n)=>t===3?13214247:J(Y(8007466,e,t,n,.04,93),1));let n=t.mesh(.02,e,`center`),r=new X(12,1,7);r.box(0,0,0,11,0,6,(e,t,n)=>e===0||e===11||n===0||n===6?13214247:J(Y(8007466,e,0,n,.04,94),1));let i=new Xn;i.add(r.mesh(.02,e,`min`)),i.position.set(-.12,.04,-.07);let a=new Xn;return a.add(n,i),{tin:a,lid:i}}function Dp(){let e=new X(2,2,14);return e.box(0,0,0,1,1,13,(e,t,n)=>n<=3?n===0?13159632:9409948:n===4?2764339:9056042),e.mesh(.3*H,Pl({roughness:.5,metalness:.3}),`center`)}function Op(){let e=new X(2,2,10);return e.box(0,0,0,1,1,9,(e,t,n)=>n===0?15921902:n===1?2764339:n===4||n===5?3104680:14209728),e.mesh(.3*H,Pl({roughness:.6}),`center`)}var kp={x:-1.95,y:.63,z:-1.6,yaw:.857},Ap=.025,jp=[[5,6],[9,4],[12,7],[15,5],[17,8]],Mp=(e,t,n)=>{let r=Math.cos(kp.yaw),i=Math.sin(kp.yaw);return[kp.x+e*r+n*i,kp.y+t,kp.z-e*i+n*r]},Np=(e,t)=>Mp(t,.075+.475*Math.sin(e),-.2375+.475*Math.cos(e)),Pp=(e,t,n,r)=>{let i=zu(e*.18,t*.3,n*.18,3,r);return e===10||e===11?J(7040883,.85+i*.3):J(Y(12038820,e,t,n,.04,r+1),.8+i*.34)};function Fp(e){let t=new X(22,10,19);if(t.box(0,0,0,21,9,18,(e,t,n)=>Pp(e,t,n,101)),t.carve(2,3,2,19,9,16),t.box(2,2,2,19,2,16,9407100),e)for(let[e,n]of jp){t.set(e,n,18,920330);for(let[r,i]of[[1,0],[-1,0],[0,1],[0,-1]])t.get(e+r,n+i,18)!==null&&t.set(e+r,n+i,18,J(14538696,.9+K(e+r,n+i,18,111)*.2))}return t}function Ip(e){let t=new X(16,5,11);return t.box(0,0,0,15,4,10,(e,t,n)=>zu(e*.35,t*.5,n*.35,2,105)>.6?J(14862004,.9+K(e,t,n,106)*.15):J(9382434,.8+K(e,t,n,107)*.35)),e&&t.carve(7,2,2,8,4,8),t}function Lp(){let e=new X(22,18,19);return e.shell(0,0,0,21,17,18,(e,t,n)=>t%4==3?3023896:J(Y(8019002,e,t,n,.07,108),.85+K(e,t,n,109)*.3)),e.box(0,17,0,21,17,18,(e,t,n)=>J(Y(7032625,e,0,n,.07,110),1)),e}var Rp=(e,t,n)=>{let r=(e===`R`?-5:5)*Uf,i=(12+10*Math.cos(n))*Uf,a=10*Math.sin(n)*Uf,o=Math.cos(t.yaw),s=Math.sin(t.yaw);return[t.x+r*o+a*s,t.y+i,t.z-r*s+a*o]},zp=new j,Bp=(e,t,n,r)=>{let i=Rp(e,t,n);zp.set(r[0]-i[0],r[1]-i[1],r[2]-i[2]).normalize();let a=[i[0]+zp.x*Wf,i[1]+zp.y*Wf,i[2]+zp.z*Wf];return{target:a,arm:nu(e,t,n,a,Hf)}},Vp=(e,t)=>{if(t<=e[0][0])return e[0][1];for(let n=1;n<e.length;n++){let[r,i]=e[n];if(t<=r){let[a,o]=e[n-1],s=W((t-a)/(r-a));return[U(o[0],i[0],s),U(o[1],i[1],s),U(o[2],i[2],s)]}}return e[e.length-1][1]},Hp={hips:[0,0,0],neck:[0,0,0],armR:[0,0,.04],armL:[0,0,-.04]},Up={x:.85,y:0,z:-.1,yaw:-2.062},Wp=[193.2,194,194.8,195.6],Gp={x:-1.9,y:0,z:-.9,yaw:Math.PI},Kp=[fp[0],fp[1]+_p,fp[2]],qp=[pp[0],pp[1]+_p,pp[2]];mp.x,mp.y+.068+_p,mp.z;var Jp=(e,t,n)=>{let r=Bl((e-t)/.11,0,35),i=Math.min(34,Math.floor(r)),a=r-i,o=sp(i),s=sp(i+1),c=.035*Math.max(0,1-Math.min(a,1-a)*2.5);return[U(o[0],s[0],a),op+n+_p-c,U(o[1],s[1],a)]},Yp=vp(0),Xp=vp(35),Zp=yp(0),Qp=yp(35),$p=e=>e<177.25?Vp([[177,qp],[177.25,Kp]],e):e<Yp?Vp([[177.25,Kp],[Yp,Jp(Yp,Yp,.056)]],e):e<Xp?Jp(e,Yp,.056):e<181.7?Vp([[Xp,Jp(Xp,Yp,.056)],[181.7,Kp]],e):e<181.95?Vp([[181.7,Kp],[181.95,qp]],e):e<Zp?Vp([[181.95,qp],[Zp,Jp(Zp,Zp,.032)]],e):e<Qp?Jp(e,Zp,.032):Vp([[Qp,Jp(Qp,Zp,.032)],[186.5,qp]],e),em=[0,-.114,.09],tm=[0,.114,.125],nm=[0,0,.142],rm=$u+.15*H,im=(()=>{let e=new Xn,t=new Xn,n=new Xn,r=new Xn;return e.add(t),t.add(n),n.add(r),r.rotation.x=Math.PI/2,e.scale.setScalar(Uf),r.scale.setScalar(1/Uf),{root:e,hips:t,arm:n,hand:r}})(),am=(e,t,n,r,i)=>{im.root.position.set(t.x,t.y,t.z),im.root.rotation.set(0,t.yaw,0),im.hips.position.set(0,12,0),im.hips.rotation.set(n,0,0),im.arm.position.set(e===`R`?-5:5,10,0),im.arm.rotation.set(r[0],r[1],r[2]),im.hand.position.set(e===`R`?-1:1,-9.5,0),im.root.updateWorldMatrix(!0,!0);let a=im.hand.localToWorld(new j(i[0],i[1],i[2]));return[a.x,a.y,a.z]},om=(e,t)=>{let n=Wf+rm,r=0,i=.6;for(let a=0;a<20;a++){let a=(r+i)/2,o=Rp(`L`,e,a);Math.hypot(t[0]-o[0],t[1]-o[1],t[2]-o[2])>n?r=a:i=a}let a=Rp(`L`,e,i),o=Wf/Math.hypot(t[0]-a[0],t[1]-a[1],t[2]-a[2]),s=[a[0]+(t[0]-a[0])*o,a[1]+(t[1]-a[1])*o,a[2]+(t[2]-a[2])*o];return{lean:i,arm:nu(`L`,e,i,s,Hf)}},sm=(e,t,n,r)=>{let i=Rp(`R`,e,t),a=n[0]-i[0],o=n[1]-i[1],s=n[2]-i[2],c=Math.hypot(a,o,s),l=Math.hypot(o,s)||1;return[n[0]-r[2]*a/c,n[1]-r[2]*o/c-r[1]*s/l,n[2]-r[2]*s/c+r[1]*o/l]},cm=om(rp,gp).lean,lm=(e,t,n)=>[e,sm(rp,cm,t,n)],um=(()=>{let e=om(rp,gp),t=Rp(`L`,rp,e.lean),n=Math.hypot(gp[0]-t[0],gp[1]-t[1],gp[2]-t[2]),r=.9*H/n,i=t=>am(`L`,rp,e.lean,e.arm,t),a=e=>{let t=i([0,e-.034,rm]);return[t[0],t[1]-.034,t[2]]},o=i([0,1.6*H,$u-.31*H]),s=[o[0]+(t[0]-gp[0])*r,o[1]+(t[1]-gp[1])*r,o[2]+(t[2]-gp[2])*r],c=[mp.x,mp.y+.068,mp.z],l=e=>{let[t,n]=sp(e);return[t,op+.056,n]},u=[lm(187,[-.75,.98,-.305],em)];for(let e=0;e<4;e++)u.push(lm(bp(e)-.22,l(e),em),lm(bp(e)-.03,[c[0],c[1]+.056,c[2]],em),lm(bp(e)+.03,[c[0],c[1]+.006,c[2]],em));return u.push(lm(189.2,c,em),lm(189.45,c,em),lm(190.05,a(-.6*H-.034),tm),lm(190.4,a(-.9*H),tm),lm(190.8,o,nm),lm(190.98,s,nm),lm(191.15,o,nm),lm(191.6,o,nm)),u})(),dm=[-1.6,1,-.9],fm=[[199,Mp(.14,.375,.2375)],[200.4,Mp(.14,.375,.2375)],[201.3,Np(1.25,.14)],[201.55,Np(1.25,.14)],[201.9,dm],[202.3,Mp(.02,.29500000000000004,0)],[204.5,Mp(.02,.29500000000000004,0)],[204.9,dm],[205.6,dm]],pm=[[199,Mp(-.14,.375,.2375)],[200.4,Mp(-.14,.375,.2375)],[201.3,Np(1.25,-.14)],[201.5,Np(1.25,-.14)],[201.9,Mp(-.15,.245,.05)],[204.9,Mp(-.15,.245,.05)],[205.3,Mp(0,.225,0)],[205.6,Mp(0,.325,0)]],mm=e=>[cp.x,cp.y+.08+.14*Math.sin(e)+.1,cp.z-.07+.14*Math.cos(e)],hm=[-.06,1.08,-.45],gm=[[212,mm(1.9)],[212.7,mm(1.9)],[214.1,mm(0)],[214.6,mm(0)],[215.1,mm(0)]],_m=[{t:170,x:1.97,z:-1.95,yaw:0},{t:170.9,x:1.97,z:-1.95},{t:173.4,x:1.9,z:-.55},{t:174.3,x:1.05,z:-.5},{t:175.4,x:.5,z:-.95},{t:176.4,x:-.5,z:-.88},{t:176.95,yaw:0},{t:191.998,x:-.5,z:-.88,yaw:0},{t:192,x:Up.x,z:Up.z,yaw:Up.yaw},{t:196.4,x:Up.x,z:Up.z,yaw:Up.yaw},{t:197.3,x:.8,z:-1},{t:198.3,x:-1,z:-1},{t:198.75,x:-1.75,z:-.82},{t:199,x:Gp.x,z:Gp.z,yaw:Gp.yaw},{t:211.998,x:Gp.x,z:Gp.z,yaw:Gp.yaw},{t:212,x:-.5,z:-.88,yaw:0},{t:215.3,x:-.5,z:-.88,yaw:0},{t:216.2,x:.6,z:-.6},{t:217.2,x:1.2,z:0},{t:218.2,x:1.9,z:0},{t:219.4,x:1.95,z:-.55},{t:220.5,x:1.97,z:-1.9},{t:221.7,x:1.97,z:-2.55}];function vm(e,t){let n=ru(`R`,t,$p(e),Hf,-.3,.7),r=Bp(`L`,t,n.lean,[-.14,1.06,-.22]),i=G(e,177,177.2)*(1-G(e,186.6,187));return Al(Hp,{hips:[n.lean,0,0],neck:[.22,0,0],armR:n.arm,armL:r.arm},i)}function ym(e,t){let n=G(e,191.4,191.95),r=om(t,[U(gp[0],-.44,n),U(gp[1],1.1,n),U(gp[2],-.42,n)]),i=Bp(`R`,t,r.lean,Vp(um,e)),a=G(e,189.3,189.9),o=1-G(e,191.5,192);return Al(Hp,{hips:[r.lean,0,0],neck:[U(.3,.04,a),U(-.3,0,a),0],armL:r.arm,armR:i.arm},o)}var bm=new j;function xm(e,t){let n=Rp(`R`,t,.04);bm.set(kp.x-n[0],kp.y-n[1],kp.z-n[2]);let r=Math.hypot(bm.x,bm.z),i=Math.atan2(bm.y,r),a=W(G(e,192.1,192.9))*(1-.75*G(e,195.9,196.4)),o=0;for(let t of Wp)e>=t&&(o+=.34*Math.exp(-(e-t)*11));let s=U(-.85,i,a)+o;bm.set(bm.x/r,Math.tan(s),bm.z/r).normalize();let c=[n[0]+bm.x*Wf,n[1]+bm.y*Wf,n[2]+bm.z*Wf],l=Bp(`L`,t,.04,[c[0],c[1]-.05,c[2]]);return{hips:[.04-o*.12,0,0],neck:[.06,0,0],armR:nu(`R`,t,.04,c,Hf),armL:l.arm}}function Sm(e,t){let n=Vp(fm,e),r=Kl(e,202.4,204.5,.1),i=Kl(e,202.6,203.2,.25)+Kl(e,203.5,204.1,.25),a=Math.sin((e-202.4)*9)*.03*r,o=ru(`R`,t,[n[0]+a,n[1]-.08*i,n[2]+a*.5],Hf,0,.9),s=Bp(`L`,t,o.lean,Vp(pm,e)),c=G(e,199,199.5)*(1-G(e,205,205.5));return Al(Hp,{hips:[o.lean,0,0],neck:[.25,0,0],armR:o.arm,armL:s.arm},c)}function Cm(e,t){let n=.12,r=Rp(`L`,t,n);zp.set(.16+.06*Math.sin(e*.6),.42+.03*Math.sin(e*.43),-.85).normalize();let i=[r[0]+zp.x*Wf,r[1]+zp.y*Wf,r[2]+zp.z*Wf];return{hips:[n,0,0],neck:[.3,.12,0],armL:nu(`L`,t,n,i,Hf),armR:[.05,0,.04]}}function wm(e,t){let n=.3,r=Bp(`R`,t,n,Vp(gm,e)),i=Bp(`L`,t,n,hm),a=1-G(e,214.6,215.1);return Al(Hp,{hips:[n,0,0],neck:[.22,0,0],armR:r.arm,armL:i.arm},a)}var Tm=new j,Em=new j,Dm=new j(...Mp(.06,.02,.26)),Om=Wp.map((e,t)=>({origin:()=>Tm,dir:()=>Em,start:e,duration:.06,count:26,speed:2.4,spread:.38,life:1.9,size:.045,seed:40+t,colour:[.62,.62,.64],drag:2.4})),km=Wp.map((e,t)=>({origin:Dm,dir:new j(Em.x,Em.y+.35,Em.z).normalize(),start:e+.01,duration:.05,count:18,speed:1.5,spread:.9,life:1.1,size:.028,seed:60+t,colour:[.74,.71,.65],gravity:2})),Am=e=>{let t=0;for(let n of Wp)e>=n&&e<n+.07&&(t=Math.max(t,1-(e-n)/.07));return t},jm=e=>{let t=0;for(let n of Wp)e>=n&&(t+=Math.exp(-(e-n)*9));return t},Mm=e=>{let t=.006*Math.sin(e*.9);for(let n of Wp)e>n&&(t+=.05*Math.exp(-(e-n)*.55)*Math.sin((e-n)*3));return t},Nm=e=>e<173.4?1:e<220.3?1-G(e,173.4,174.2):G(e,220.3,221),Pm=new ce().setFromEuler(new _t(-Math.PI/2,0,0)),Fm=new ce().setFromEuler(new _t(0,Math.PI/2,0)),Im=new st,Lm=new j,Rm=new j,zm=new j,Bm=new j,Vm=new ce,Hm=new j(1,1,1),Um=new j(0,0,0);function Wm(e,t,n,r,i,a,o,s){Im.compose(Lm.set(n,r,i),a,o?Hm:Um),e.setMatrixAt(t,Im),s&&e.setColorAt(t,s)}var Gm=class{group=new Xn;zhang;bulb=new Xn;spot;spill;spillFill=new Ti(13623551,0,7,2);flashLight=new Ti(16766624,0,10,2);fill=new Ti(16768180,0,3.6,2);hemi=new mi(5923440,2762272,.35);door=Qf();bodies;tips;pliers;glue;knife;magazine=nd();pistol=td();slide;flash;tin;tinLid;lowerA;lowerB;lidPivot=new Xn;beefA;beefB;heap;smoke=new Ef(200,new nn({transparent:!0,opacity:.5,depthWrite:!1}));dust=new Ef(120,new nn);constructor(){let e=this.group;e.name=`set:cellar`;let t=$f(1.4375);t.group.position.set(-1.85,31*Pf,-1.3);let n=new Ti(16763024,2.4,5.5,2);n.position.y=-1.5375,t.group.add(n),e.add(Xf(),Zf(),this.door,ep(),tp(),np(),wp(),Tp(up.x,up.z),Tp(dp.x,dp.z),t.group);let r=29*Pf-2.22;this.bulb.position.set(-.3,29*Pf,-.1);let i=$f(r);this.bulb.add(i.group),this.spot=new bi(16761466,8,9,1.1,.5,2),this.spot.position.set(0,-r-.1,0),this.spot.target.position.set(0,-r-3,0),this.spot.castShadow=!0,this.spot.shadow.mapSize.set(1024,1024),this.spot.shadow.bias=-8e-4,this.spot.shadow.normalBias=.03,this.spot.shadow.camera.near=.2,this.spot.shadow.camera.far=9;let a=new Ti(16761466,1.2,8,2);a.position.copy(this.spot.position),this.bulb.add(this.spot,this.spot.target,a),e.add(this.bulb),this.spill=new bi(13623551,0,9,.4,.7,2),this.spill.position.set(1.97,2.7,-2.9),this.spill.target.position.set(1.9,0,-.5),this.spillFill.position.set(1.9,1.6,-.9),this.fill.position.set(-1.6,1.3,.6),e.add(this.spill,this.spill.target,this.spillFill,this.flashLight,this.fill,this.hemi),this.door.position.set(Bf(38),12*Pf,zf+Pf-Pf/2);let o=Pl({roughness:.55,metalness:.3});this.bodies=new kr(Cp(4,!1),o,36),this.tips=new kr(Cp(3,!0),o,108);for(let t of[this.bodies,this.tips])t.castShadow=!0,t.receiveShadow=!0,t.frustumCulled=!1,e.add(t);for(let e=0;e<108;e++)this.tips.setColorAt(e,xp);let{tin:s,lid:c}=Ep();this.tin=s,this.tinLid=c,s.position.set(cp.x,cp.y+.04,cp.z),e.add(s);let l=(e,t,n)=>{let r=[0,0,-(_p-t/2)];return{held:new Mf(e,r),rest:n,offset:r}};this.pliers=l(Dp(),4.2*H,fp),this.glue=l(Op(),3*H,pp);let u=yd();u.scale.setScalar(1.5),this.knife=l(u,2.4*H*1.5,dm),e.add(this.pliers.held.pivot,this.glue.held.pivot,this.knife.held.pivot),e.add(this.magazine),this.pistol.scope.visible=!1,this.slide=this.pistol.slide,this.flash=Od(.07,.07,.14,16767392,3.5),this.flash.position.copy(this.pistol.muzzle.position).add(Lm.set(0,0,.06)),this.flash.visible=!1,this.pistol.group.add(this.flash);let d=new Xn;d.position.set(kp.x,kp.y,kp.z),d.rotation.y=kp.yaw;let f=e=>{let t=Fp(e).mesh(Ap,Vu(),`min`);return t.position.set(-.275,-.175,-.2375),d.add(t),t};this.lowerA=f(!1),this.lowerB=f(!0),this.lidPivot.position.set(0,.075,-.2375),this.lidPivot.add(Km().mesh(Ap,Vu(),`min`));let p=e=>{let t=Ip(e).mesh(Ap,Pl({roughness:.55}),`min`);return t.position.set(-.2,-.1,-.1625),d.add(t),t};this.beefA=p(!1),this.beefB=p(!0);let m=Lp().mesh(Ap,Vu(),`min`);m.position.set(-.275,-.625,-.2375),d.add(m,this.lidPivot),e.add(d),this.zhang=new Du({look:Ou,faces:{focus:{browStyle:`stern`,mouth:`firm`},soft:{browStyle:`soft`,mouth:`neutral`}},outfit:bu,heightM:Hf}),e.add(this.zhang.root),this.heap=Dd(.011,7,46),this.heap.rotation.x=Math.PI/2,this.heap.position.set(0,0,.05),this.zhang.figure.anchors.handL.add(this.heap),e.add(this.smoke.mesh,this.dust.mesh)}placeTool(e,t){let n=e.held.pivot;if(t){let t=this.zhang.figure.anchors.handR;n.parent!==t&&t.add(n),n.position.set(0,0,0),e.held.aim(t,Nf)}else n.parent!==this.group&&this.group.add(n),n.quaternion.identity(),n.position.set(e.rest[0]-e.offset[0],e.rest[1]-e.offset[1],e.rest[2]-e.offset[2])}};function Km(){let e=new X(22,4,19);return e.box(0,0,0,21,3,18,(e,t,n)=>Pp(e,t+10,n,103)),e}var qm=class{set;constructor(e){this.set=e}apply(e){let t=this.set,n=eu(_m,e),r=n.x>Bf(34)&&n.z<Vf(15)?Yf(n.z):0,i={x:n.x,y:r,z:n.z,yaw:n.yaw},a=n.pose,o=`focus`;if(e>=177&&e<187?a=vm(e,i):e>=187&&e<192&&(a=ym(e,i)),e>=186.5&&e<187.15)a=Al(vm(e,i),ym(e,i),W((e-186.5)/.65));else if(e>=192&&e<196.4)a=xm(e,i);else if(e>=196.4&&e<199)a={...n.pose,armR:[-.18,0,.05]};else if(e>=199&&e<205.6)a=Sm(e,i);else if(e>=205.6&&e<212)a=Cm(e,i),o=`soft`;else if(e>=212&&e<215)a=wm(e,i);else if(e>=215){let t=G(e,215,215.6);a={...n.pose,armL:[U(n.pose.armL?.[0]??0,-.4,t),0,-.05]};let r=Kl(e,219.9,221,.3);r>0&&(a={...a,armR:[-1.3*r,0,.08]})}iu(t.zhang,{...n,y:r},ql(a,e,.35)),t.zhang.face(o),t.zhang.root.updateWorldMatrix(!0,!0);let s=t.zhang.figure.anchors.handR,c=t.zhang.figure.anchors.handL,l=t.magazine;if(l.visible=e<190.4,e<189.45)l.position.set(mp.x,mp.y+.034,mp.z),l.quaternion.identity();else if(e<190.4){let n=G(e,189.45,189.62),r=G(e,189.45,189.95),i=G(e,190.05,190.4),a=s.localToWorld(Lm.set(em[0],em[1]-.034,em[2])),o=s.localToWorld(Rm.set(tm[0],tm[1]+.034,tm[2]));zm.lerpVectors(a,o,r).addScaledVector(s.getWorldDirection(Bm),.07*Math.sin(Math.PI*r)),t.pistol.group.localToWorld(Bm.set(0,-.3*H,rm)),zm.lerp(Bm,i),l.position.set(U(mp.x,zm.x,n),U(mp.y+.034,zm.y,n),U(mp.z,zm.z,n)),t.pistol.group.getWorldQuaternion(Vm),l.quaternion.identity().slerp(Vm,i)}let u=e<192?c:s;t.pistol.group.parent!==u&&u.add(t.pistol.group),t.pistol.group.visible=e<199;let d=e>190.8&&e<191.15?Math.sin((e-190.8)/.35*Math.PI):0;t.slide.position.z=ed[2]-.9*H*d;let f=s.localToWorld(Lm.set(em[0],em[1],em[2]));l.updateWorldMatrix(!0,!1);for(let n=0;n<36;n++){let[r,i]=sp(n),a=r,o=op+.016,s=i,c=Pm,u=!0,d=n<4?bp(n):1/0;if(n<4&&e>=d-.22)if(e<d+.03){let t=G(e,d-.22,d-.13);a=U(r,f.x,t),o=U(o,f.y-.04,t),s=U(i,f.z,t)}else l.localToWorld(Lm.set(0,hp,0)),a=Lm.x,o=Lm.y,s=Lm.z,c=Vm.copy(l.quaternion).multiply(Pm),u=e<(n<3?bp(n+1)+.03:190.4);n>=4&&e>=212&&([a,s]=lp(n-4),o=cp.y+.036),Wm(t.bodies,n,a,o,s,c,u);let p=vp(n),m=yp(n),h=e<p;Rm.set(0,.028,0).applyQuaternion(c),Wm(t.tips,n,a+Rm.x,o+Rm.y,s+Rm.z,c,u&&(h||e>=m),h?xp:Sp),Wm(t.tips,36+n,up.x+(n%6-2.5)*.018,up.y+.012,up.z+(Math.floor(n/6)-2.5)*.018,Fm,e>=p,xp),Wm(t.tips,72+n,dp.x+(n%6-2.5)*.018,dp.y+.012,dp.z+(Math.floor(n/6)-2.5)*.018,Fm,e<m,Sp)}t.bodies.instanceMatrix.needsUpdate=!0,t.tips.instanceMatrix.needsUpdate=!0,t.tips.instanceColor&&(t.tips.instanceColor.needsUpdate=!0),t.placeTool(t.pliers,e>=177.25&&e<181.7),t.placeTool(t.glue,e>=181.95&&e<186.5),t.placeTool(t.knife,e>=201.9&&e<205),t.knife.held.pivot.visible=e>=201.9&&e<205,t.tinLid.rotation.x=-(e<212.7?1.9:1.9*(1-G(e,212.7,214.1)));let p=G(e,215,215.3);if(p>0){c.getWorldPosition(Lm);let r=Math.cos(n.yaw),i=Math.sin(n.yaw),a=G(e,215,215.5),o=U(-.232,.1*i,a),s=U(-.056,-.07,a),l=U(-.155,.1*r,a);t.tin.position.set(U(cp.x,Lm.x+o,p),U(cp.y+.04,Lm.y+s,p),U(cp.z,Lm.z+l,p))}else t.tin.position.set(cp.x,cp.y+.04,cp.z);t.lowerA.visible=e<Wp[0],t.lowerB.visible=e>=Wp[0],t.lidPivot.rotation.x=-1.9*G(e,200.5,201.5),t.beefA.visible=e<204.3,t.beefB.visible=e>=204.3,t.heap.visible=e>=205.3&&e<211.8;let m=Nm(e);t.door.rotation.y=1.9*m,t.spill.intensity=25*m,t.spillFill.intensity=1.2*m;let h=Mm(e);t.bulb.rotation.set(h*.8,0,h*.6),t.pistol.muzzle.getWorldPosition(Tm);let g=Rp(`R`,Up,.04);Em.set(kp.x-g[0],kp.y-g[1],kp.z-g[2]).normalize();let _=Am(e);t.flash.visible=_>0,t.flash.scale.set(.07,.07,.14).multiplyScalar(.6+.9*_),t.flash.rotation.z=e*40,t.flashLight.position.copy(Tm).addScaledVector(Em,.5),t.flashLight.position.y+=.2,t.flashLight.intensity=6*_;let v=G(e,198.8,199.4)*(1-G(e,205.3,205.8));t.fill.intensity=(e<189.45?2:1.3)*G(e,186.6,187.3)*(1-G(e,191.6,192))+3*v,e>196&&t.fill.position.set(-.7,1.3,-1.3),t.smoke.begin(),t.dust.begin();for(let n=0;n<Wp.length;n++)jf(t.smoke,Om[n],e),jf(t.dust,km[n],e);t.smoke.end(),t.dust.end()}};function Jm(){let e=new Gm;return{group:e.group,scene:new qm(e)}}function Ym(){let e=e=>Ld[e],t=(e,t,n=1)=>{ou(e.context,`cellar`).apply(e.time),cu(e.context.camera,t),e.context.post.bloom.strength=.8,e.context.post.uniforms.uVignette.value=.7,e.context.post.uniforms.uGrain.value=.05,e.context.post.exposure=n},n=(e,t,n)=>U(e,t,W(n)),r=e=>ou(e.context,`cellar`).set.heap.getWorldPosition(new j);return[q(`stairs`,e(`stairs`).start,e(`stairs`).end,`cellar`,e=>{let r=W(e.progress);t(e,{pos:[n(-1.9,-1.8,r),1.35,n(1.7,1.6,r)],look:[1.2,1.4,-1.4],fov:38,near:.1,far:40}),e.context.post.uniforms.uFade.value=1-G(e.time,170,171)}),q(`bullets`,e(`bullets`).start,e(`bullets`).end,`cellar`,e=>{let r=e.time;if(r<181.6){let i=W((r-177)/4.6);t(e,{pos:[n(.42,.36,i),n(1.47,1.43,i),n(1.34,1.2,i)],look:[-.5,1.15,-.4],fov:30,near:.05,far:40})}else{let i=W((r-181.6)/5.4);t(e,{pos:[n(-.42,-.38,i),n(1.035,1.03,i),n(.2,.16,i)],look:[-.5,.96,-.27],fov:24,near:.03,far:40})}}),q(`load`,e(`load`).start,e(`load`).end,`cellar`,e=>{let r=e.time;if(r<189.45){let i=W((r-187)/2.45);t(e,{pos:[n(-1.5,-1.45,i),1,n(-.24,-.2,i)],look:[-.88,.985,-.185],fov:14,near:.05,far:40},1.4)}else{let i=W((r-189.45)/2.55);t(e,{pos:[n(-1.66,-1.58,i),1.42,n(.26,.2,i)],look:[-.5,1.41,-.2],fov:30,near:.05,far:40},1.15)}}),q(`fire`,e(`fire`).start,e(`fire`).end,`cellar`,e=>{let r=e.time,i=jm(r),a=W(G(r,196.4,198.9));t(e,{pos:[-1.3+Wl(r*31,1)*.02*i,1.35+Wl(r*37,2)*.02*i,1.5+Wl(r*29,3)*.02*i],look:[n(-.7,-1.7,a),n(1,.85,a),n(-.8,-1.3,a)],fov:50,near:.1,far:40}),e.context.post.uniforms.uFlash.value=.1*Am(r)}),q(`beef`,e(`beef`).start,e(`beef`).end,`cellar`,e=>{let i=e.time;if(i<205.6){let r=W((i-199)/6.6);t(e,{pos:[n(-.72,-1.15,r),n(1.78,1.72,r),n(-1.98,-2.06,r)],look:[-1.93,.64,-1.55],fov:34,near:.05,far:40},1.35)}else{let a=r(e),o=W((i-205.6)/6.4);t(e,{pos:[n(-2.1,-2.02,o),n(1.6,1.64,o),n(-2.1,-2.12,o)],look:[a.x-.08,a.y,a.z],fov:n(30,32,o),near:.03,far:40},1.1)}}),q(`wrap`,e(`wrap`).start,e(`wrap`).end,`cellar`,e=>{let r=e.time;if(r<216){let i=W((r-212)/4);t(e,{pos:[n(-.47,-.43,i),n(1.56,1.53,i),n(.32,.28,i)],look:[-.22,.98,-.42],fov:26,near:.05,far:40})}else{let i=W((r-216)/6);t(e,{pos:[n(-1.9,-1.8,i),1.35,n(1.7,1.6,i)],look:[1.2,1.4,-1.4],fov:38,near:.1,far:40}),e.context.post.uniforms.uFade.value=G(r,221.2,222)}})]}var Q=Ll/2,Xm=72,Zm=32,Qm=64,$m=-72/2*Q,eh=-64/2*Q,th=e=>$m+e*Q,nh=e=>eh+e*Q,rh=5125412,ih=6965812,ah=6961702,oh=3099196,sh=7*Q,ch=.3,lh=(e,t,n)=>{if(t<=8)return J(Y(rh,e,t,n,.07,3),t===8?1.3:1);let r=zu(e*.11,t*.11,n*.11,3,5);return J(Y(10130312,e,t,n,.04,2),.8+r*.32)};function uh(){let e=new X(Xm,Zm,Qm);e.box(0,0,0,71,0,63,(e,t,n)=>{let r=Math.floor(e/3),i=e%3==0||(n+r*7)%16==0;return J(Y(6178613,e,0,n,.07,11),(i?.78:1)*(.88+K(r,0,0,12)*.24))}),e.box(0,1,0,71,30,0,lh),e.box(0,1,63,71,30,63,lh),e.box(0,1,0,0,30,63,lh),e.box(71,1,0,71,30,63,lh),e.box(0,31,0,71,31,63,(e,t,n)=>J(Y(n%4==0?3352091:4601384,e,0,n,.05,8),1));for(let t=5;t<62;t+=12)e.box(0,29,t,71,30,t+1,()=>3023384);e.carve(0,11,14,0,23,25);for(let t=14;t<=25;t+=2)e.box(0,11,t,0,23,t,ih);for(let t of[15,19])e.box(0,t,14,0,t,25,ih);e.box(0,10,13,1,10,26,ih),e.carve(71,1,46,71,22,55),e.box(71,1,45,71,23,45,rh),e.box(71,1,56,71,23,56,rh),e.box(71,23,45,71,23,56,rh);let t=e.mesh(Q,Vu(),`min`);return t.position.set($m,0,eh),t.frustumCulled=!1,t}function dh(e){let t=new Xn,n=new X(11,20,4);for(let t=0;t<20;t++)for(let r=0;r<4;r++)for(let i=0;i<11;i++){let a=null;r===0?a=Y(2893346,i,t,r,.05,e):i===0||i===10||t===19||t<=1?a=Y(rh,i,t,r,.08,e):(t===6||t===12)&&(a=ih),a!==null&&n.set(i,t,r,a)}let r=n.mesh(Q,Vu(),`min`);r.position.set(-5.5*Q,0,-2*Q),t.add(r);let i=new L(new R(9*Q,17*Q,.012),Hu(13162716,.09));i.position.set(0,10.5*Q,2*Q),i.renderOrder=2,t.add(i);for(let e of[18.5,11.5,5.5]){let n=Od(9*Q,.016,.03,16771264,1.8);n.position.set(0,e*Q,1.5*Q),t.add(n)}let a=[`iron`,`stone`,`stone`,`pallasite`,`lunar`,`mars`,`stone`,`iron`];return[2,7,13].forEach((n,r)=>{let i=1+Math.floor(K(e,r,1)*2.3);for(let o=0;o<i;o++){let s=a[Math.floor(K(e,r,20+o)*a.length)],c=.065+K(e,r,10+o)*.04,l=wd(c,.024,s,e*7+r*3+o);l.position.set((o-(i-1)/2)*.34+(K(e,r,30+o)-.5)*.08,n*Q+c*.78,-.02+(K(e,r,40+o)-.5)*.1),l.castShadow=!1,l.receiveShadow=!1,t.add(l)}}),t}function fh(){let e=new X(10,7,10);e.box(0,6,0,9,6,9,(e,t,n)=>J(Y(ah,e,0,n,.06,31),e===0||e===9||n===0||n===9?1.18:1));for(let[t,n]of[[0,0],[9,0],[0,9],[9,9]])e.box(t,0,n,t,5,n,4859930);e.box(1,4,0,8,4,0,4859930),e.box(1,4,9,8,4,9,4859930),e.box(0,4,1,0,4,8,4859930),e.box(9,4,1,9,4,8,4859930);let t=e.mesh(Q,Vu(),`min`);return t.position.set(-5*Q,0,ch-5*Q),t}function ph(e,t){let n=new X(4,4,4);n.box(0,3,0,3,3,3,(e,t,n)=>J(Y(ah,e,0,n,.06,41),1));for(let[e,t]of[[0,0],[3,0],[0,3],[3,3]])n.box(e,0,t,e,2,t,4859930);let r=n.mesh(Q,Vu(),`min`);return r.position.set(e-2*Q,0,t-2*Q),r}function mh(){let e=new X(26,1,22);e.box(0,0,0,25,0,21,(e,t,n)=>{let r=Math.min(e,25-e,n,21-n);if(r===0)return 4860446;if(r===1)return 11569744;let i=Math.abs(e-12.5)+Math.abs(n-10.5);return i<4?11569744:i<5?4860446:(e+n)%6==0?8008232:6957602});let t=e.mesh(.1,Vu(),`min`);return t.scale.y=.1,t.position.set(-1.3,0,-.8),t.castShadow=!1,t}function hh(){let e=new X(7,7,14);e.box(0,6,0,6,6,13,(e,t,n)=>J(Y(ih,e,0,n,.06,51),e===0||e===6||n===0||n===13?1.15:1)),e.box(0,4,0,6,5,13,(e,t,n)=>e===0||e===6||n===0||n===13?Y(rh,e,t,n,.07,52):null);for(let[t,n]of[[0,0],[6,0],[0,13],[6,13]])e.box(t,0,n,t,3,n,rh);let t=e.mesh(Q,Vu(),`min`);return t.position.set($m+Q,0,nh(12)),t}function gh(){let e=new X(8,10,6);e.box(0,0,0,7,9,5,(e,t,n)=>e>=1&&e<=6&&t>=1&&t<=8&&n===0?5922404:J(Y(oh,e,t,n,.06,4),e===0||e===7||t===0||t===9?1.2:1)),e.carve(1,1,1,6,8,5),e.box(1,4,1,6,4,4,3816512);let t=e.mesh(Q,Vu(),`min`);t.position.set(1.9,0,nh(1));let n=new Xn;n.position.set(1.9+7*Q,Q,nh(1)+6*Q+.01);let r=new X(6,8,1);r.box(0,0,0,5,7,0,(e,t)=>e>=1&&e<=2&&t>=4&&t<=5?13159632:e===4&&t>=2&&t<=5?11571264:J(Y(oh,e,t,0,.06,6),e===0||e===5||t===0||t===7?1.25:.95));let i=r.mesh(Q,Vu(),`min`);return i.position.set(-6*Q,0,0),n.add(i),{body:t,pivot:n}}function _h(){let e=new X(7,3,7);e.box(0,0,0,6,0,6,(e,t,n)=>e===0||e===6||n===0||n===6?2050618:null),e.box(1,1,1,5,1,5,(e,t,n)=>e===1||e===5||n===1||n===5?2382406:null),e.box(2,2,2,4,2,4,2050618);let t=e.mesh(.06,Vu(),`min`);return t.position.set(-.21,2.8,.09),t.castShadow=!1,t}function vh(){let e=new Xn,t=new X(5,2,5);t.box(0,0,0,4,0,4,rh),t.box(1,1,1,3,1,3,ih),e.add(t.mesh(.07,Vu(),`min`));let n=new X(5,9,5);[1,3,3,5,5,5,3,1,3].forEach((e,t)=>{let r=Math.floor((5-e)/2),i=r+e-1;n.box(r,t,r,i,t,i,(e,n,a)=>(t===3||t===5)&&(e===r||e===i||a===r||a===i)?3100570:15263454)});let r=n.mesh(.06,Vu(),`min`);return r.position.y=.14,e.add(r),e.position.set(3.3,0,-3.2),e}var yh={hips:[.14,0,0],neck:[.3,0,0],armR:[-1.15,0,.3],armL:[-.8,0,-.25]},bh={armR:[-.6,0,-.45],armL:[-.6,0,.45],neck:[-.05,0,0]},xh={hips:[.04,0,0],neck:[.16,0,0],armR:[-.95,0,.35],armL:[-.45,0,-.15]},Sh={armR:[-.6,0,.25],armL:[-.2,0,-.1]},Ch={armR:[-.15,0,.08],armL:[-.15,0,-.08],neck:[.05,0,0]},wh={hips:[-.06,0,0],neck:[-.14,0,0],armR:[-1.15,0,.2],armL:[-.4,0,-.2]},Th={neck:[-.05,0,0],armR:[-1.45,0,.12],armL:[-.2,0,-.1]},Eh={hips:[.1,0,0],armR:[-1.2,0,.1],armL:[-.3,0,-.1]},Dh={armR:[-1.05,0,.3],armL:[-.2,0,-.1]},Oh={neck:[.22,0,0],armR:[-.7,0,.2]},kh={hips:[.28,0,0],neck:[.25,0,0],armR:[-.9,0,.45],armL:[-.3,0,-.1]},Ah={neck:[.2,0,0],armR:[-.75,0,.2],armL:[-.2,0,-.1]},jh={neck:[.12,-.15,0],armR:[-.1,0,.05],armL:[-3.2,0,-.3]},Mh={armR:[.3,0,.42],armL:[.3,0,-.42]},Nh={armR:[-.7,0,.3],armL:[.3,0,-.42]},Ph={neck:[-.04,0,0],armR:[-1.3,0,.28],armL:[.3,0,-.42]},Fh={armR:[-.85,0,.25],armL:[.3,0,-.42]},Ih={neck:[.28,0,0],armL:[-1,0,-.4],armR:[.3,0,.42]},Lh={neck:[.02,0,0],armL:[-1,0,-.4],armR:[.3,0,.42]},Rh=[{t:55,x:-2.85,z:-1.45,yaw:-Math.PI/2,pose:yh},{t:55.7,pose:yh},{t:56.5,yaw:1.05,pose:bh,face:`laugh`},{t:57.6,pose:bh},{t:60.4,x:-.95,z:ch},{t:61,yaw:Math.PI/2,pose:xh,face:`base`},{t:64.4,pose:xh},{t:65.2,pose:Sh},{t:73.5,pose:Sh},{t:74,pose:wh,face:`laugh`},{t:77,pose:wh},{t:77.5,pose:{},face:`base`},{t:80.6,x:1.3,z:-2.55},{t:81.2,yaw:2.15,pose:Eh},{t:82.6,pose:Eh},{t:83.4,pose:Dh,face:`laugh`},{t:87.498,pose:Dh},{t:87.5,x:-.95,z:ch,yaw:Math.PI/2,pose:Sh,face:`base`},{t:97.5,pose:Sh},{t:98,pose:Th,face:`laugh`},{t:101.2,pose:Th},{t:101.6,pose:Ch,face:`base`},{t:106.9,pose:Ch},{t:107.3,pose:Oh},{t:109.2,pose:kh},{t:110.6,pose:kh},{t:111.4,pose:Ah},{t:112.8,pose:Ah},{t:113.2,pose:Sh},{t:115,pose:Sh},{t:119.4,pose:Ah},{t:120.9,pose:Ah},{t:121.6,pose:Ch,face:`surprise`},{t:123.9,pose:Ch},{t:124.5,pose:jh,face:`awkward`},{t:127.8,pose:jh},{t:128.4,pose:Ch,face:`base`},{t:133,pose:Ch}],zh=[{t:55,x:2.6,z:1.6,yaw:-Math.PI/2,pose:Mh},{t:60.2,x:.95,z:ch},{t:60.8,yaw:-Math.PI/2,pose:Mh},{t:77.2,pose:Mh},{t:77.6,pose:{}},{t:81.4,x:3.35,z:-2.5},{t:82,yaw:-2.15,pose:Mh},{t:87.498,pose:Mh},{t:87.5,x:.95,z:ch,yaw:-Math.PI/2,pose:Nh,face:`smile`},{t:93,pose:Nh},{t:94,pose:Ph},{t:96.8,pose:Ph},{t:97.5,pose:Nh},{t:101.498,pose:Nh},{t:101.5,pose:Mh,face:`base`},{t:102,pose:Mh},{t:102.6,pose:Fh},{t:106.4,pose:Fh},{t:107,pose:Mh},{t:110,pose:Mh},{t:110.5,pose:Fh},{t:112.4,pose:Fh},{t:113,pose:Mh},{t:120.9,pose:Mh},{t:121.6,pose:Ih},{t:127.6,pose:Ih},{t:128.2,pose:Lh},{t:133,pose:Lh}],Bh=[[.03,sh+.034,.08],[.21,sh+.034,.25],[-.17,sh+.034,.24]],Vh=class{group=new Xn;key=new bi(16763024,22,8,1.05,.7,2);back=new Ti(16770752,14,8,2);left=new Ti(16770752,8,7,2);right=new Ti(16770752,8,7,2);window=new Ti(16766106,12,5,2);fill=new Ti(16771280,9,8,2);hemi=new mi(9411256,4864554,.7);collector;zhang;magnifier;potTable;potHand;stream;cupHand;cupC;cupZ;phone;stones=[];safeDoor;constructor(){let e=this.group;e.name=`set:room`,e.add(uh(),mh(),fh(),hh(),_h(),vh()),e.add(ph(-.72,-.5),ph(.72,-.5)),[-3.2,-1.85,-.5,.85].forEach((t,n)=>{let r=dh(11+n);r.position.set(t,0,nh(1)+2*Q),e.add(r)}),[.3,1.6,2.9].forEach((t,n)=>{let r=dh(21+n);r.position.set(th(1)+2*Q,0,t),r.rotation.y=Math.PI/2,e.add(r)}),[-2.1,-.75,.6].forEach((t,n)=>{let r=dh(31+n);r.position.set(th(70)-2*Q,0,t),r.rotation.y=-Math.PI/2,e.add(r)});let t=new L(new R(.04,13*Q,12*Q),new nn({color:16769712}));t.material.color.multiplyScalar(1.5),t.position.set($m-.03,17.5*Q,nh(20)),e.add(t);let n=new L(new R(.1,23*Q,10*Q),new nn({color:526346}));n.position.set(th(Xm)+.06,12*Q,nh(51)),e.add(n);let r=kd();r.position.set(th(71)-.02,Q,nh(56)),r.rotation.y=Math.PI+1.45,e.add(r);let i=jd();i.position.set(-3.55,7*Q+.09,-2),i.rotation.y=Math.PI/2,e.add(i);let a=Pd();a.group.position.set(-3.8,7*Q,-1.05),a.group.rotation.y=-Math.PI/2,e.add(a.group);let o=new L(new R(.3,.02,.44),new Xr({color:2759700}));o.position.set(-3.45,7*Q+.01,-1.45),e.add(o),[[-3.42,-1.58,6182219],[-3.5,-1.36,3882564],[-3.38,-1.3,9194028]].forEach(([t,n,r],i)=>{let a=wd(.035,.014,[`stone`,`iron`,`mars`][i],60+i);a.position.set(t,7*Q+.04,n),a.castShadow=!1,e.add(a)});let s=gh();this.safeDoor=s.pivot,e.add(s.body,s.pivot);let c=new L(new R(.2,.03,.2),new Xr({color:5904922}));c.position.set(2.35,5*Q+.015,nh(1)+3.2*Q),e.add(c);let l=wd(.034,.012,`mars`,7),u=l.material.clone();u.emissive.setHex(9054736),u.emissiveIntensity=.9,l.material=u,l.position.set(2.35,5*Q+.05,nh(1)+3.2*Q),l.castShadow=!1,e.add(l);let d=Od(5*Q,.014,.03,16773328,3);d.position.set(2.35,8.7*Q,nh(1)+3.4*Q),e.add(d);let f=new L(new R(.5,.03,.3),new Xr({color:2759700}));f.position.set(.05,sh+.015,.62),f.castShadow=!0,e.add(f),this.potTable=ud(),this.potTable.position.set(-.06,sh+.03+.07,.62),this.potTable.rotation.y=Math.PI/2,e.add(this.potTable),this.cupC=ld(),this.cupC.position.set(-.17,sh+.03,.44),e.add(this.cupC),this.cupZ=ld(),this.cupZ.position.set(.36,sh+.03,.42),e.add(this.cupZ),this.stream=new L(new R(.018,.11,.018),new nn({color:13208122})),this.stream.position.set(-.15,sh+.09,.44),e.add(this.stream),Bh.forEach((t,n)=>{let r=wd(.046,.014,`iron`,80+n);r.position.set(t[0],t[1],t[2]),e.add(r),this.stones.push(r)});let p=new L(new R(.015,.62,.015),new nn({color:1381914}));p.position.set(0,3.29,ch);let m=Od(.1,.1,.1,16770736,5);m.position.set(0,2.76,ch),e.add(p,m),this.key.position.set(0,2.7,ch),this.key.target.position.set(0,.8,ch),this.key.castShadow=!0,this.key.shadow.mapSize.set(1024,1024),this.key.shadow.bias=-6e-4,this.key.shadow.normalBias=.03,this.key.shadow.camera.near=.3,this.key.shadow.camera.far=7,this.back.position.set(0,2,-2.1),this.left.position.set(-2.5,1.9,1.4),this.right.position.set(2.5,1.9,-.6),this.window.position.set(-3.4,1.95,-1.4),this.fill.position.set(0,1.9,2.6),e.add(this.key,this.key.target,this.back,this.left,this.right,this.window,this.fill,this.hemi),this.collector=new Du({look:ku,faces:{talk:{mouth:`open`},laugh:{browStyle:`raised`,mouth:`smile`},surprise:{browStyle:`raised`,mouth:`neutral`},awkward:{browStyle:`sad`,mouth:`pressed`,blush:`#e08a7a`}},outfit:xu,heightM:1.74}),this.zhang=new Du({look:Ou,faces:{talk:{mouth:`open`},soft:{browStyle:`soft`,mouth:`neutral`},smile:{browStyle:`soft`,mouth:`smile`}},outfit:bu,heightM:1.82}),e.add(this.collector.root,this.zhang.root);let h=this.collector.figure.anchors.handR;this.magnifier=Nd(),h.add(this.magnifier),this.potHand=ud(),this.potHand.position.set(0,.04,.12),this.potHand.rotation.y=Math.PI/2,h.add(this.potHand);let g=this.zhang.figure.anchors.handR;this.cupHand=ld(),this.cupHand.position.set(0,.045,.03),g.add(this.cupHand),this.phone=fd(),this.phone.position.set(0,.07,.02),this.phone.rotation.y=Math.PI,this.zhang.figure.anchors.handL.add(this.phone)}},Hh=new j,Uh=class{set;constructor(e){this.set=e}apply(e,t){let n=this.set,r=eu(Rh,e),i=eu(zh,e),a=r.pose,o=i.pose;(e>=61&&e<77.2||e>=87.5&&e<109.2||e>=115&&e<133)&&(a={...a,neck:tu(r,i.x,i.z,.7).neck},o={...o,neck:tu(i,r.x,r.z,.7).neck}),e>=83.6&&e<87.5&&(a={...a,neck:tu(r,i.x,i.z,.8).neck}),e>=85&&e<87.5&&(o={...o,neck:tu(i,r.x,r.z,.8).neck});let s=Kl(e,68.8,69.9,.3);s>0&&(o={...o,neck:[(o.neck?.[0]??0)+.26*s,o.neck?.[1]??0,0]});let c=Kl(e,107.1,108.3,.3);if(c>0&&(a={...a,neck:[(a.neck?.[0]??0)+.2*c,a.neck?.[1]??0,0]}),(e>=65&&e<77||e>=87.5&&e<101.5||e>=113&&e<121)&&!Wd(`章北海`,e)){let t=Math.sin(e*2.6)*.12;a={...a,armR:[(a.armR?.[0]??0)+t,0,a.armR?.[2]??0]}}iu(n.collector,r,ql(a,e,.6)),iu(n.zhang,i,ql(o,e+1.7,.5)),n.collector.face(Wd(`收藏者`,e)?`talk`:r.face),n.zhang.face(Wd(`章北海`,e)?`talk`:i.face),n.magnifier.visible=e<56.2;let l=e>=60.8&&e<65;n.potHand.visible=l,n.potTable.visible=!l;let u=Kl(e,61.8,64.4,.5);n.potHand.rotation.x=-(a.armR?.[0]??0)-Math.PI/2+.55*u,n.stream.visible=u>.6;let d=e>=87.5&&e<101.5;n.cupHand.visible=d,n.cupZ.visible=!d,n.cupHand.rotation.x=-(o.armR?.[0]??0)-Math.PI/2,n.phone.visible=e>=121.2,n.phone.rotation.x=-(o.armL?.[0]??0)-Math.PI/2+.6,n.safeDoor.rotation.y=G(e,82,83.2)*1.9,n.collector.root.updateMatrixWorld(!0),n.collector.figure.anchors.handR.getWorldPosition(Hh);let f=(t,r,i)=>{let a=n.stones[t],o=Bh[t],s=G(e,i-.45,i);a.visible=e>=r,a.position.set(U(Hh.x+.07,o[0],s),U(Hh.y-.03,o[1],s),U(Hh.z-.02,o[2],s)),a.rotation.y=t*1.3+(1-s)*.8};f(0,109.3,109.8),f(1,109.7,110.2),f(2,110.1,110.6)}};function Wh(){let e=new Vh;return{group:e.group,scene:new Uh(e)}}function Gh(){let e=e=>Ld[e],t=(e,t)=>{ou(e.context,`room`).apply(e.time,e.context),cu(e.context.camera,t),e.context.post.bloom.strength=.6,e.context.post.uniforms.uVignette.value=.6,e.context.post.exposure=1.05},n=(e,t,n)=>U(e,t,W(n));return[q(`roomWide`,e(`roomWide`).start,e(`roomWide`).end,`room`,e=>{let r=W(e.progress);t(e,{pos:[n(-2.9,-2.6,r),n(1.72,1.64,r),n(3.2,3,r)],look:[n(.3,.5,r),1,n(-1.6,-1.3,r)],fov:46,near:.1,far:60}),e.context.post.uniforms.uFade.value=1-G(e.time,55,56.2)}),q(`tea`,e(`tea`).start,e(`tea`).end,`room`,e=>{let r=W(e.progress);t(e,{pos:[n(.1,0,r),1.62,n(3.5,3.2,r)],look:[0,1.17,ch],fov:30,near:.1,far:60})}),q(`zhangClose`,e(`zhangClose`).start,e(`zhangClose`).end,`room`,e=>{if(e.time<73.6){let r=W((e.time-70.4)/3.2);t(e,{pos:[n(-1.18,-1.08,r),1.58,n(1.32,1.24,r)],look:[.95,1.56,ch],fov:22,near:.1,far:60})}else{let r=W((e.time-73.6)/3.4);t(e,{pos:[n(1.18,1.08,r),1.55,n(1.32,1.24,r)],look:[-.95,1.5,ch],fov:22,near:.1,far:60})}}),q(`cabinet`,e(`cabinet`).start,e(`cabinet`).end,`room`,e=>{let r=W(e.progress);t(e,{pos:[n(2.2,2.3,r),n(1.6,1.32,r),n(3,-.5,r)],look:[n(2,2.35,r),n(1.1,1.12,r),-3.2],fov:n(40,38,r),near:.1,far:60})}),q(`cup`,e(`cup`).start,e(`cup`).end,`room`,e=>{if(e.time<97.6){let r=W((e.time-87.5)/10.1);t(e,{pos:[n(-1.25,-1.1,r),1.5,n(1.6,1.45,r)],look:[.95,1.42,ch],fov:26,near:.1,far:60})}else{let r=W((e.time-97.6)/3.9);t(e,{pos:[n(1.2,1.1,r),1.52,n(1.34,1.26,r)],look:[-.95,1.46,ch],fov:24,near:.1,far:60})}}),q(`stones`,e(`stones`).start,e(`stones`).end,`room`,e=>{if(e.time<109.8){let r=W((e.time-101.5)/8.3);t(e,{pos:[n(.25,.1,r),n(1.8,1.72,r),n(2.9,2.7,r)],look:[0,1.2,ch],fov:32,near:.1,far:60})}else{let r=W((e.time-109.8)/5.2);t(e,{pos:[n(.38,.3,r),n(1.3,1.22,r),n(1.4,1.3,r)],look:[0,.84,.2],fov:26,near:.05,far:60})}}),q(`price`,e(`price`).start,e(`price`).end,`room`,e=>{if(e.time<121){let r=W((e.time-115)/6);t(e,{pos:[n(.4,.3,r),1.5,n(3.2,3,r)],look:[0,1.25,ch],fov:30,near:.1,far:60})}else if(e.time<124){let r=W((e.time-121)/3);t(e,{pos:[n(1.5,1.42,r),n(1.92,1.86,r),n(1,.95,r)],look:[-.2,1.1,.33],fov:26,near:.05,far:60})}else if(e.time<128){let r=W((e.time-124)/4);t(e,{pos:[n(1.2,1.1,r),1.55,n(1.34,1.26,r)],look:[-.95,1.5,ch],fov:23,near:.1,far:60})}else{let r=W((e.time-128)/5);t(e,{pos:[n(-1.2,-1.1,r),1.58,n(1.34,1.26,r)],look:[.95,1.56,ch],fov:22,near:.1,far:60})}})]}var Kh=Ll/2,qh=96,Jh=30,Yh=64,Xh=-96/2*Kh,Zh=-64/2*Kh,Qh=e=>Xh+e*Kh,$h=e=>Zh+e*Kh,eg=4020810,tg=11841958,ng=3882562,rg=13214247,ig=3422784,ag=[[8,27],[34,53],[60,79]],og=(e,t,n)=>{if(t===1)return 2369579;if(t<=10)return J(Y(eg,e,t,n,.05,3),t===10?.7:1);let r=zu(e*.09,t*.09,n*.09,3,9);return J(Y(tg,e,t,n,.03,2),.82+r*.26)};function sg(){let e=new X(qh,Jh,Yh);e.box(0,0,0,95,0,63,(e,t,n)=>(n===37&&e>=25&&e<=62||(e===25||e===62)&&n>=12&&n<=37)&&K(e,0,n,5)>.14?J(rg,.8+K(e,0,n,6)*.3):J(Y(ng,e,0,n,.05,11),.88+zu(e*.08,0,n*.08,2,4)*.24)),e.box(0,1,0,95,28,0,og),e.box(0,1,63,95,28,63,og),e.box(0,1,0,0,28,63,og),e.box(95,1,0,95,28,63,og),e.box(0,29,0,95,29,63,(e,t,n)=>J(Y(2829616,e,0,n,.05,8),1));for(let t of[15,31,47])e.box(0,27,t,95,28,t+1,()=>2105893);for(let[t,n]of ag){e.carve(t,12,0,n,24,0);for(let r=t+5;r<n;r+=5)e.box(r,12,0,r,24,0,ig);e.box(t,18,0,n,18,0,ig),e.box(t-1,11,0,n+1,11,0,ig)}e.box(95,2,44,95,22,53,(e,t,n)=>n===44||n===53||t===22?2765112:t>=14&&t<=19&&n>=47&&n<=50?922648:t===11&&n===46?13159632:J(Y(4872806,0,t,n,.04,6),1)),e.box(95,12,28,95,20,38,(e,t,n)=>t>=14&&t<=18&&n>=30&&n<=32||t>=13&&t<=16&&n>=34&&n<=36?J(14210246,.85+K(e,t,n,3)*.15):J(Y(9072200,e,t,n,.06,4),1));let t=e.mesh(Kh,Vu(),`min`);return t.position.set(Xh,0,Zh),t.frustumCulled=!1,t}function cg(){let e=new X(qh,20,1);for(let t=0;t<qh;t++){let n=2+Math.floor(K(Math.floor(t/5),7)*10);for(let r=0;r<20;r++)r>=n?e.set(t,r,0,660518):e.set(t,r,0,K(t,r,3)>.9?16763e3:J(923170,.8+K(t,r,4)*.5))}let t=e.mesh(Kh,Bu(1.5),`min`);return t.position.set(Xh,11*Kh,Zh-.6),t.castShadow=!1,t.receiveShadow=!1,t}function lg(){let e=new X(7,8,36);e.box(0,7,0,6,7,35,(e,t,n)=>J(Y(6965812,e,0,n,.07,51),e===6?1.15:1)),e.box(0,2,0,6,2,35,(e,t,n)=>J(Y(4869973,e,0,n,.05,52),1));for(let t of[0,17,35])for(let n of[0,6])e.box(n,0,t,n,6,t,3817285);e.box(0,5,0,0,6,35,3817285);let t=e.mesh(Kh,Vu(),`min`);return t.position.set(Xh+Kh,0,$h(8)),t}function ug(){let e=new X(1,13,30);e.box(0,0,0,0,12,29,(e,t,n)=>{let r=2303787;return t>=3&&t<=10&&(n===4||n===5)||t===10&&n>=4&&n<=5||t>=5&&t<=10&&n===9||t>=9&&t<=10&&n>=8&&n<=10?r:t>=3&&t<=9&&(n===14||n===15)?6965812:t>=9&&t<=10&&n>=13&&n<=16?3817285:t>=3&&t<=8&&n>=20&&n<=27&&n-20<=(t-3)*1.5?9080983:t===3&&n>=19&&n<=27?r:J(Y(9073493,e,t,n,.06,12),1)});let t=e.mesh(Kh/2,Vu(),`min`);return t.position.set(Xh+Kh,1.2,$h(10)),t}function dg(){let e=new X(14,7,6);return e.box(2,3,2,12,4,3,14672870),e.box(13,3,2,13,3,3,14672870),e.box(6,5,2,8,5,3,10134443),e.box(3,3,0,6,3,5,9410721),e.box(0,3,2,1,4,3,3422785),e.box(4,4,2,11,4,2,3104680),e.box(4,4,3,11,4,3,3104680),e.box(7,1,2,7,2,3,2303787),e.box(6,0,1,8,0,4,2303787),e.mesh(.035,Vu(),`min`)}function fg(){let e=new X(5,14,5);return e.box(1,1,1,3,10,3,15132906),e.box(2,11,2,2,11,2,15132906),e.box(2,12,2,2,13,2,12728874),e.box(1,8,1,3,8,3,3104680),e.box(0,0,2,0,2,2,12728874),e.box(4,0,2,4,2,2,12728874),e.box(2,0,0,2,2,0,12728874),e.box(2,0,4,2,2,4,12728874),e.box(1,0,1,3,0,3,3422785),e.mesh(.035,Vu(),`min`)}function pg(){let e=new X(5,20,16);e.box(0,0,0,4,19,15,(e,t,n)=>{if(e===0)return 2765368;let r=n%5;return r===4||t===19?3095108:e===4&&t>=15&&t<=17&&r>=1&&r<=3?1844266:e===4&&t===9&&r===3?13159632:J(Y(5072247,e,t,n,.04,14),1)});let t=e.mesh(Kh,Vu(),`min`);return t.position.set(Qh(90),0,$h(8)),t}var mg=Ll/4,hg=46,gg=36,_g=29,vg=new j(-1.9,0,-1.95),yg=e=>vg.x+e*mg,bg=e=>e*mg,xg=e=>vg.z+e*mg,Sg=27,Cg=1.35,wg=xg(14);function Tg(){let e=new X(hg,gg,_g);e.box(0,0,0,45,13,Sg,(e,t,n)=>{if(t===0)return 1580064;if(t===13)return 4608862;let r=n===Sg&&e%11==0||n%9==0&&(e===0||e===45);return J(Y(3095882,e,t,n,.04,3),r?.72:1)}),e.shell(0,14,0,45,35,Sg,(e,t,n)=>{let r=e%12==0&&(n===Sg||n===0)||t===22&&(e===0||e===45)||n%9==0&&(e===0||e===45);return J(Y(12830923,e,t,n,.03,5),r?.76:1)}),e.shell(1,14,1,44,34,26,(e,t,n)=>J(Y(t===14?1974564:2830132,e,t,n,.05,6),1)),e.carve(2,15,2,43,33,25),e.carve(14,17,26,41,33,Sg),e.box(13,16,Sg,42,34,Sg,2501424),e.carve(14,17,Sg,41,33,Sg),e.box(2,19,9,5,29,18,(e,t,n)=>J(Y(2764597,e,t,n,.05,7),1)),e.box(18,15,10,26,21,18,(e,t,n)=>e===18||e===26||t===15||t===21||n===10||n===18?2764597:J(Y(4870231,e,t,n,.05,8),1)),e.box(17,20,16,17,24,17,2106408),e.box(2,17,28,12,31,28,(e,t)=>e>=4&&e<=10&&t>=24&&t<=29?731676:e===5&&t===20?12728874:e===7&&t===20?4173402:e===9&&t===20?14264362:t===17||t===31||e===2||e===12?1382427:2303788),e.box(14,34,28,44,34,28,9080983);let t=e.mesh(mg,Vu(),`min`);return t.position.copy(vg),t}function Eg(){let e=new Xn,t=new X(6,11,11);for(let e=0;e<6;e++)for(let n=0;n<11;n++)for(let r=0;r<11;r++){let i=Math.hypot(n-5,r-5);if(i>5.4)continue;let a=e===0?5922920:i>4.4?6975608:9409948;if(e===5){let e=Math.atan2(n-5,r-5);[Math.PI/2,Math.PI/2+2.094,Math.PI/2+4.189].some(t=>Math.abs(Math.atan2(Math.sin(e-t),Math.cos(e-t)))<.4)&&i>1.2&&(a=3093304)}e>=1&&i<1.3&&(a=1842978),t.set(e,n,r,J(a,.92+K(e,n,r,9)*.16))}e.add(t.mesh(.028,Pl({roughness:.4,metalness:.55}),`center`));let n=wd(.085,.02,`iron`,80);n.position.set(.13,0,0),e.add(n);let r=Td(.02,15,3);return r.position.set(.34,0,0),e.add(r),e}function Dg(){let e=new X(2,2,6);return e.box(0,0,0,1,1,5,(e,t,n)=>n===0?14212578:n===1?9080983:2106408),e.mesh(.028,Pl({roughness:.35,metalness:.6}),`min`)}function Og(){let e=new X(9,3,9);for(let t=0;t<46;t++){let n=Math.floor(K(t,1)*9),r=Math.floor(K(t,2)*9),i=Math.hypot(n-4,r-4);if(i>4.2)continue;let a=i<1.6?1+Math.floor(K(t,3)*2):Math.floor(K(t,3)*2);e.set(n,a,r,J(K(t,4)>.5?9080983:5593953,.85+K(t,5)*.3))}return e.mesh(.016,Vu(),`min`)}function kg(){let e=new X(16,18,10);for(let t of[0,15])for(let n of[0,9])e.box(t,1,n,t,14,n,9080983),e.box(t,0,n,t,0,n,1382170);e.box(0,14,0,15,14,9,(e,t,n)=>J(Y(7172985,e,0,n,.05,21),e===0||e===15||n===0||n===9?1.2:1)),e.box(0,5,0,15,5,9,(e,t,n)=>J(Y(5593953,e,0,n,.05,22),1)),e.box(15,15,1,15,17,1,9080983),e.box(15,15,8,15,17,8,9080983),e.box(15,17,1,15,17,8,9080983);let t=e.mesh(mg,Vu(),`min`);return t.position.set(Ng.x-8*mg,0,Ng.z-5*mg),t}function Ag(){let e=new X(22,2,22);e.box(0,0,0,21,0,21,2303787),e.shell(0,1,0,21,1,21,3817285);let t=e.mesh(.02,Vu(),`min`);return t.position.set(Pg.x-.22,Pg.y,Pg.z-.22),t}function jg(){let e=new X(3,3,6);return e.box(0,0,0,2,2,5,(e,t,n)=>t===1&&e===2&&n>=2&&n<=3?14266938:t===1?3426365:J(Y(2306859,e,t,n,.06,31),1)),e.mesh(.03,Vu(),`center`)}function Mg(){let e=new X(2,2,9);return e.box(0,0,0,1,1,5,9071172),e.box(0,0,6,1,1,8,2762274),e.mesh(.012,Vu(),`min`)}var Ng={x:1.2,z:.15},Pg={x:1.08,y:15*mg,z:.15},Fg=Pg.y+.02+.027,Ig=.06,Lg=e=>[Pg.x+(2.5-e%6)*Ig,Pg.z+(Math.floor(e/6)-2.5)*Ig],Rg={origin:new j(-.99,1.36,wg+.05),dir:new j(.3,.72,.62).normalize(),start:147.8,duration:10.4,count:460,speed:1.5,spread:.42,life:.7,size:.007,seed:3,colour:[.62,.66,.72],gravity:5},zg={armL:[-.25,0,-.06],armR:[0,0,.04]},Bg={hips:[.04,0,0],neck:[.1,.3,0],armL:[-.8,0,-.1],armR:[-.35,0,.08]},Vg={hips:[.1,0,0],neck:[.14,-.05,0],armL:[-.55,0,-.1],armR:[-.9,0,.12]},Hg={x:.45,y:0,z:.15,yaw:Math.PI/2},Ug={hips:[.05,0,0],neck:[.32,0,0],armR:nu(`R`,Hg,.05,[.72,1.2,.38],1.82),armL:[-.1,0,-.05]},Wg={hips:[.15,0,0],neck:[.42,0,0],armR:nu(`R`,Hg,.15,[.87,1.1,.34],1.82),armL:[-.2,0,-.1]},Gg={hips:[.5,0,0],neck:[.22,0,0],armR:[-1.54,0,.45],armL:[-.6,0,-.1]},Kg={hips:[.5,0,0],neck:[.15,0,0],armR:[-2.46,0,.52],armL:[-.6,0,-.1]},qg={hips:[.04,0,0],neck:[.1,.35,0],armL:[-.8,0,-.1],armR:[-.5,0,.1]},Jg=[{t:142,x:3.3,z:1.7,yaw:-1.946,pose:zg},{t:147.6,x:-1,z:.05},{t:148.1,yaw:Math.PI,pose:Bg},{t:152.59799999999998,pose:Bg},{t:152.6,pose:Vg},{t:157.998,pose:Vg},{t:158,x:Hg.x,z:Hg.z,yaw:Hg.yaw,pose:Ug},{t:162.4,pose:Ug},{t:163,pose:Wg},{t:163.9,pose:Wg},{t:164.6,pose:{}},{t:165.998,pose:{}},{t:166,x:-1,z:-.28,yaw:Math.PI,pose:Gg},{t:167.2,pose:Gg},{t:167.7,pose:Kg},{t:167.95,pose:Kg},{t:168.3,z:.05,pose:qg},{t:168.62,pose:qg},{t:169,pose:{armR:[-.3,0,.06],armL:[0,0,-.04]}},{t:172,x:4.7,z:1.9}],Yg=new j,Xg=new j,Zg=new ce,Qg=new ce().setFromEuler(new _t(-Math.PI/2,0,0)),$g=new st,e_=new j(1,1,1),t_=new j(0,0,0),n_=class{group=new Xn;work=new bi(14412031,34,10,.62,.5,2);inner=new Ti(14412031,.9,3.2,2);fill=new Ti(9414344,13,12,2);lamp=new Ti(16754776,9,6,2);trayFill=new Ti(14412031,0,4,2);hemi=new mi(7308976,2762272,2.2);moon=new Oi(5929640,.9);zhang;chuck=Eg();toolOn=Dg();toolHand=Dg();brush=Mg();rods;rodFree;caseHand=jg();caseCart=jg();chips=new Ef(420,new nn);strips=[];amber;screen;constructor(){let e=this.group;e.name=`set:shop`,e.add(sg(),cg(),lg(),ug(),pg(),Tg(),kg(),Ag());let t=dg();t.position.set(-4.9,.9,-1.75),t.rotation.y=Math.PI/2,e.add(t);let n=fg();n.position.set(-5,.9,-.75),e.add(n);let r=new L(new R(.42,.012,.6),new Xr({color:3103300}));r.position.set(-4.86,.906,-1.3),r.receiveShadow=!0,e.add(r);let i=Pd();i.group.position.set(-5.05,.9,.55),e.add(i.group);for(let[t,n,r,i,a,o]of[[-4.85,0,.26,.34,.16,9072200],[-4.9,-.35,.2,.2,.1,4870231],[-4.8,1,.3,.24,.2,8014388]]){let s=new L(new R(r,a,i),new Xr({color:o}));s.position.set(t,.9+a/2,n),s.castShadow=!0,s.receiveShadow=!0,e.add(s)}this.chuck.position.set(-1.5,Cg,wg),e.add(this.chuck),this.toolOn.position.set(-1.0125,1.322,wg+.0525),e.add(this.toolOn);let a=Og();a.position.set(-1.05,bg(15),wg-.03),e.add(a);for(let t of[-1.4,-.95]){let n=Od(1.1,.02,.06,14412031,2.2);n.position.set(-.75,bg(34)-.012,t),e.add(n),this.strips.push(n)}let o=new L(new R(.03,.14,.03),new Xr({color:2303787}));o.position.set(yg(40),bg(36)+.07,xg(24)),e.add(o);let s=new L(new R(.06,.06,.06),new Xr({color:5904922}));s.position.set(yg(40),bg(36)+.17,xg(24)),e.add(s),this.amber=Od(.06,.06,.06,16756784,3),this.amber.position.set(yg(40),bg(36)+.23,xg(24)),e.add(this.amber);let c=new L(new R(.06,.06,.06),new Xr({color:1722922}));c.position.set(yg(40),bg(36)+.29,xg(24)),e.add(c),this.screen=Od(6*mg,5*mg,.01,3800986,.7),this.screen.position.set(yg(7.5),bg(27),xg(28)+mg+.006),e.add(this.screen);for(let t of[25,27,29]){let n=Od((t===27?3:4.4)*mg,.014,.01,9306048,2.2);n.position.set(yg(t===27?6:6.6),bg(t),xg(28)+mg+.012),e.add(n)}let l=Od(.04,.11,.32,3800986,1.6);l.position.set(Qh(95)-.03,2.62,$h(49)),e.add(l);let u=Td(.006,9,3);this.rods=new kr(u.geometry,u.material,36),this.rods.castShadow=!0,this.rods.receiveShadow=!0,this.rods.frustumCulled=!1;for(let e=0;e<36;e++)this.setRod(e,e<35);e.add(this.rods),this.rodFree=new L(u.geometry,u.material),this.rodFree.castShadow=!0,e.add(this.rodFree),this.caseCart.position.set(1.5,Pg.y+.045,Ng.z),e.add(this.caseCart),this.chips.mesh.material.color.setScalar(1.3),e.add(this.chips.mesh),this.work.position.set(-1.25,1.86,-1.75),this.work.target.position.set(-1,1.45,.05),this.work.castShadow=!0,this.work.shadow.mapSize.set(1024,1024),this.work.shadow.bias=-6e-4,this.work.shadow.normalBias=.03,this.work.shadow.camera.near=.15,this.work.shadow.camera.far=10,this.inner.position.set(-1,2,-1.3),this.fill.position.set(2.4,2.3,2.3),this.lamp.position.set(-4.82,1.12,.6),this.trayFill.position.set(1.25,2.25,.6),this.moon.position.set(0,6,-8),e.add(this.work,this.work.target,this.inner,this.fill,this.lamp,this.trayFill,this.hemi,this.moon,this.moon.target),this.zhang=new Du({look:Ou,faces:{focus:{browStyle:`stern`,mouth:`firm`},soft:{browStyle:`soft`,mouth:`neutral`}},outfit:bu,heightM:1.82}),e.add(this.zhang.root);let d=this.zhang.figure.anchors.handR;d.add(this.toolHand),this.toolHand.position.set(0,0,-.1),d.add(this.brush),this.brush.position.set(0,0,-.02),this.caseHand.rotation.x=Math.PI/2,this.caseHand.position.set(0,0,.05),this.zhang.figure.anchors.handL.add(this.caseHand)}setRod(e,t){let[n,r]=Lg(e);$g.compose(Yg.set(n,Fg,r),Qg,t?e_:t_),this.rods.setMatrixAt(e,$g),this.rods.instanceMatrix.needsUpdate=!0}placed=!1;placeLast(e,t){let n=e>=163.75;if(n!==this.placed&&(this.placed=n,this.setRod(35,n)),this.rodFree.visible=e>=158&&!n,!this.rodFree.visible)return;t.updateWorldMatrix(!0,!1),t.getWorldPosition(Yg),t.getWorldDirection(Xg),Yg.addScaledVector(Xg,.14),t.getWorldQuaternion(Zg);let[r,i]=Lg(35),a=G(e,163.3,163.75);this.rodFree.position.set(U(Yg.x,r,a),U(Yg.y,Fg,a),U(Yg.z,i,a)),this.rodFree.quaternion.copy(Zg).slerp(Qg,a)}},r_=class{set;constructor(e){this.set=e}apply(e,t){let n=this.set,r=eu(Jg,e),i=r.pose;if(e>=166&&e<167.25){let t=Math.sin((e-166)*Math.PI*2*1.6);i={...i,armR:[-1.54+.1*t,0,.45+.3*t]}}iu(n.zhang,r,ql(i,e,.5)),n.zhang.face(e<166?`focus`:`base`);let a=Math.min(e,158.4)-147.8;n.chuck.rotation.x=a>0?a*15:0,n.chips.begin(),jf(n.chips,Rg,e),n.chips.end();let o=e<168.5;n.work.intensity=o?e>=152.6&&e<158?9:34:0,n.inner.intensity=o?.9:0,n.amber.visible=o;for(let e of n.strips)e.visible=o;n.trayFill.intensity=e>=158&&e<166?5.5:0,n.caseHand.visible=e<147.9,n.caseCart.visible=e>=147.9,n.brush.visible=e>=166&&e<167.3,n.toolOn.visible=e<167.9,n.toolHand.visible=e>=167.9,n.placeLast(e,n.zhang.figure.anchors.handR)}};function i_(){let e=new n_;return{group:e.group,scene:new r_(e)}}function a_(){let e=e=>Ld[e],t=(e,t,n=1.15)=>{ou(e.context,`shop`).apply(e.time,e.context),cu(e.context.camera,t),e.context.post.bloom.strength=.7,e.context.post.uniforms.uVignette.value=.62,e.context.post.exposure=n},n=(e,t,n)=>U(e,t,W(n));return[q(`shopWide`,e(`shopWide`).start,e(`shopWide`).end,`shop`,e=>{let r=W(e.progress);t(e,{pos:[n(3.7,3.4,r),n(1.45,1.4,r),n(3.05,2.8,r)],look:[-1.3,1.25,-1],fov:42,near:.1,far:60}),e.context.post.uniforms.uFade.value=1-G(e.time,142,143.2)}),q(`lathe`,e(`lathe`).start,e(`lathe`).end,`shop`,e=>{if(e.time<152.6){let r=W((e.time-148)/4.6);t(e,{pos:[n(1.5,1.35,r),n(1.45,1.42,r),n(1.9,1.75,r)],look:[-.9,1.3,-.6],fov:32,near:.1,far:60})}else{let r=W((e.time-152.6)/5.4);t(e,{pos:[n(-.7,-.66,r),1.52,n(-1.62,-1.56,r)],look:[-1,1.47,.05],fov:40,near:.05,far:60})}}),q(`tray`,e(`tray`).start,e(`tray`).end,`shop`,e=>{let r=W(e.progress);t(e,{pos:[1.25,n(2.6,2.48,r),n(.52,.44,r)],look:[1.25,.9,.13],fov:18,near:.05,far:60})}),q(`dust`,e(`dust`).start,e(`dust`).end,`shop`,e=>{let r=W(e.progress),i=G(e.time,168.5,169.1);t(e,{pos:[n(1.7,1.6,r),n(1.5,1.48,r),n(2.5,2.35,r)],look:[-.6,1.25,-.6],fov:36,near:.1,far:60},U(1.15,1.5,i)),e.context.post.uniforms.uFade.value=G(e.time,169.3,170)})]}function o_(e,t,n,r=1.35){let i=[],a=.02,o=0,s=r/2,c=eu(e,t);for(let l=t+a;l<=n;l+=a){let t=eu(e,l);o+=Math.hypot(t.x-c.x,t.y-c.y,t.z-c.z),c=t,o>=s&&(i.push(Math.round(l*100)/100),s+=r/2)}return i}var s_={"roomTone:alley":.113,"roomTone:alleyNight":.119,"roomTone:room":.135,"roomTone:shop":.124,"roomTone:cellar":.123,radio:.318,fan:.324,sprinkle:.123,"step:stone":.179,"step:wood":.178,"step:concrete":.224,"door:wood":.277,"door:steel":.193,"door:steelOpen":.294,creak:.205,tick:.093,dab:.074,press:.137,mag:.142,rack:.164,clank:.089,ping:.035,tap:.095,clink:.048,stone:.141,tin:.079,grit:.183,cut:.114,brush:.162,cloth:.17,safe:.127,relay:.187,pour:.387,chime:.06,spindle:.27,spinDown:.27,gunshot:.34,ring:.018,spaceShot:.11,breath:.38,comm:.102,beep:.068,glove:.111,snap:.096,reload:.158,thrust:.097,drone:.05,"pad:title":.112,"pad:warm":.079,"pad:end":.104,heartbeat:.12,whoomp:.063,bell:.045,sparrow:.043},c_=`amb`,l_=`sfx`,u_=`music`,d_=[],$=(e,t,n,r={})=>{d_.push({id:`sfx-${String(d_.length+1).padStart(3,`0`)}`,kind:`sound`,sound:e,start:Math.round(t*1e3)/1e3,end:Math.min(340,Math.round(n*1e3)/1e3),group:r.group??l_,gain:(s_[r.key??e]??1)*(r.gain??1),sustain:!0,payload:r.payload})},f_=(e,t,n,r,i=1)=>{let a=r===`concrete`?1.2:.8;for(let o of o_(e,t,n))$(`step`,o,o+a,{key:`step:${r}`,gain:i,payload:{surface:r}})};$(`breath`,1.6,Z.coldShot,{payload:{period:4.4}}),$(`drone`,1.6,24.6,{group:u_}),$(`spaceShot`,Z.coldShot,Z.coldShot+.9),$(`pad`,19.6,24.6,{key:`pad:title`,group:u_,payload:{chord:`title`,attack:1.2,release:1.8}}),$(`roomTone`,24.6,55,{key:`roomTone:alley`,group:c_,payload:{kind:`alley`}}),$(`radio`,25.6,34.6,{group:c_}),f_(vf,24.9,55,`stone`),$(`bell`,29.4,30.9);for(let e of[31.6,38.4,47.8])$(`sparrow`,e,e+1);$(`fan`,35.6,46,{group:c_,payload:{phase:(.5+35.6/(Math.PI/5.2))%1}}),$(`sprinkle`,35.6,46,{group:c_}),$(`creak`,51.2,53.3,{payload:{dur:1.8}}),$(`door`,54.7,56.2,{key:`door:wood`,payload:{kind:`wood`}}),$(`roomTone`,55,133,{key:`roomTone:room`,group:c_,payload:{kind:`room`}}),f_(zh,55.2,60.2,`wood`),f_(Rh,57.6,60.4,`wood`,.9),f_(Rh,77.5,80.6,`wood`,.9),f_(zh,77.6,81.4,`wood`),$(`pour`,62.1,64.6,{payload:{dur:2}}),$(`clink`,65,65.8),$(`safe`,81.2,83.9),$(`clink`,101.48,102.3);for(let e of[109.8,110.2,110.6])$(`stone`,e,e+.6);$(`cloth`,121.2,121.9,{payload:{dur:.6}}),$(`chime`,123.7,124.9),$(`roomTone`,133,142,{key:`roomTone:alleyNight`,group:c_,payload:{kind:`alley`,night:!0}}),$(`pad`,133,142,{key:`pad:warm`,group:u_,payload:{chord:`warm`,attack:2,release:2.5}}),f_(vf,132.9,142,`stone`),$(`creak`,132.5,134,{payload:{dur:1.4}}),$(`door`,136.7,138.2,{key:`door:wood`,payload:{kind:`wood`}}),$(`roomTone`,142,170,{key:`roomTone:shop`,group:c_,payload:{kind:`shop`}}),f_(Jg,142.2,147.6,`concrete`),$(`relay`,147.8,148.4),$(`spindle`,147.8,159.6,{payload:{motor:10.6}}),$(`spinDown`,158.4,160.8);for(let e of[159.3,160.5,161.6,162.7])$(`ping`,e,e+.5);$(`clank`,163.75,164.4),$(`brush`,166.05,166.6),$(`brush`,166.67,167.2),$(`clank`,167.88,168.5),$(`relay`,168.5,169.1),$(`roomTone`,170,222,{key:`roomTone:cellar`,group:c_,payload:{kind:`cellar`}}),f_(_m,170.9,176.4,`concrete`),$(`door`,174.15,176.6,{key:`door:steel`,payload:{kind:`steel`}});for(let e=0;e<36;e++)$(`tick`,vp(e),vp(e)+.25);$(`clank`,181.7,182.9,{gain:.6,payload:{room:`cellar`}});for(let e=0;e<36;e++)$(`dab`,yp(e),yp(e)+.25);$(`tap`,186.5,186.9);for(let e=0;e<4;e++)$(`press`,bp(e),bp(e)+.3);$(`mag`,190.33,190.8),$(`rack`,190.8,191.5);for(let e of Wp)$(`gunshot`,e,e+2.3);$(`ring`,195.7,200.6,{group:u_}),f_(_m,196.4,198.9,`concrete`),$(`cloth`,200.5,201.6,{payload:{dur:.9}}),$(`cut`,202.6,203.3),$(`cut`,203.5,204.2),$(`clank`,204.95,206.15,{gain:.4,payload:{room:`cellar`}}),$(`grit`,205.4,206.6),$(`tin`,214.1,214.7),f_(_m,215.3,221.6,`concrete`),$(`door`,220.3,222,{key:`door:steelOpen`,payload:{kind:`steel`,open:!0}}),$(`drone`,222,236.4,{group:u_,payload:{root:43.65,attack:2.5,release:3}});for(let e of[223,225.6,228.6,232,235.2])$(`heartbeat`,e,e+.9,{group:u_});$(`pad`,230.4,237,{key:`pad:warm`,group:u_,payload:{chord:`warm`,attack:2.2,release:3}}),$(`drone`,236,332.6,{group:u_,payload:{attack:3,release:4}}),$(`breath`,236,289.6,{payload:{period:4.4}}),$(`comm`,247,251.4),$(`whoomp`,Z.sunTouch,Z.sunTouch+2.7,{group:u_}),$(`beep`,Z.lampGreen,Z.lampGreen+.5),$(`whoomp`,Z.hatchOpen,Z.hatchOpen+2.7,{group:u_}),$(`glove`,Z.gloveOff,Z.gloveOff+.8),$(`cloth`,285.2,286,{payload:{dur:.7}}),$(`snap`,Z.scopeMounted,Z.scopeMounted+.5),$(`breath`,289.6,309.6,{payload:{period:2.7}});for(let e of Rd)$(`spaceShot`,e,e+.6);$(`reload`,Rd[9]+.03,Rd[9]+.75),$(`reload`,Rd[19]+.03,Rd[19]+.75),$(`breath`,313,332.6,{payload:{period:2.9}}),$(`thrust`,Z.thrust,Z.thrust+14),$(`pad`,332.6,340,{key:`pad:end`,group:u_,payload:{chord:`end`,attack:2,release:2.6}});var p_=d_,m_={},h_=new j(0,1,0),g_={hips:[-.1,0,.03],neck:[.06,0,0],armR:[-.5,0,-.2],armL:[-.42,0,.22],legR:[-.28,0,.06],legL:[-.1,0,-.08]},__={...g_,neck:[.02,.75,0]},v_={...g_,neck:[.02,.55,0]},y_={...g_,neck:[.02,.1,0],armR:[-.35,0,-.25],armL:[-1.95,0,-.3]},b_={...g_,neck:[.24,-.1,0],armR:[-1.1,0,.45],armL:[-1.25,0,-.6]},x_={...g_,neck:[.2,-.3,0],armR:[.15,0,.1],armL:[-.6,0,.2]},S_={...g_,neck:[.14,.15,0],armR:[-1.2,0,.3],armL:[-1.1,0,-.3]},C_={...S_,neck:[.16,.05,0],armL:[-1.35,0,-.55]},w_={hips:[-.06,0,0],neck:[.02,0,0],armR:[-Math.PI/2,0,.09],armL:[-Math.PI/2,0,-.24],legR:[-.35,0,.08],legL:[-.12,0,-.1]},T_={...w_,neck:[.16,0,0],armR:[-1.22,0,.22],armL:[-1.3,0,-.55]},E_={...g_,armR:[-.85,0,.05],armL:[-.5,0,.2]},D_=[[222,g_],[240,g_],[247,v_],[258,__],[263.6,__],[265.4,y_],[280.4,y_],[281.8,b_],[284.4,b_],[285.6,x_],[286.8,S_],[288,C_],[289.4,C_],[290.8,w_],[320.6,w_],[323.4,E_],[340,E_]],O_=[[0,g_],[8,__],[13,__],[15.8,{...g_,neck:[.02,.1,0]}],[17.4,y_],[20,y_]];function k_(e,t){return Al(m_,jl(e*.5+t*3.7),.5)}function A_(e,t){let n=e*7+t;return{hips:[Math.sin(n*.4)*.25,Math.sin(n*.3)*.4,Math.sin(n*.5)*.2],neck:[Math.sin(n*1.3)*.3,Math.sin(n*.9)*.5,0],armR:[-2.2+Math.sin(n)*.9,0,-.5-Math.sin(n*1.1)*.3],armL:[-2+Math.sin(n+1.3)*.9,0,.5+Math.sin(n*.8)*.3],legR:[-.5+Math.sin(n*1.2)*.5,0,.1],legL:[-.2+Math.sin(n*1.4+2)*.5,0,-.1]}}function j_(e,t){return{hips:[-.3,0,.2],neck:[.35,.3,.1],armR:[-1.3+Math.sin(e*.8+t)*.2,0,-.7],armL:[-.9+Math.sin(e*.7+t+2)*.2,0,.8],legR:[-.5,0,.25],legL:[.1,0,-.3]}}function M_(e,t){return{hips:[-.35,0,0],neck:[-.2,0,0],armR:[-2.6,0,-.15],armL:[-2.6,0,.15],legR:[.15+Math.sin(e*5+t)*.15,0,.08],legL:[.25+Math.sin(e*5+t+2)*.15,0,-.08]}}var N_={hips:[-.12,0,.04],neck:[.05,0,0],armR:[-1.5,0,.25],armL:[-1.5,0,-.35],legR:[-.4,0,.08],legL:[-.15,0,-.1]};function P_(e){return{...N_,neck:[0,Math.sin(e*1.1)*.3,0],armR:[-2.5+Math.sin(e*2.3)*.35,0,-.3],armL:[-1.9+Math.sin(e*2.3+1.6)*.3,0,.45]}}function F_(e,t,n){let r=(t-e)%(Math.PI*2);return r>Math.PI&&(r-=Math.PI*2),r<-Math.PI&&(r+=Math.PI*2),e+r*n}function I_(e){let t=document.createElement(`canvas`);t.width=32,t.height=32;let n=t.getContext(`2d`);n.fillStyle=`#e6ecf1`,n.fillRect(0,0,32,32),n.strokeStyle=`#5b6670`,n.lineWidth=1;let i=12+K(e,1)*8,a=12+K(e,2)*8;for(let t=0;t<9;t++){let r=i,o=a,s=t/9*Math.PI*2+K(e,t+3)*.5;n.beginPath(),n.moveTo(r,o);for(let i=0;i<5;i++)r+=Math.cos(s+(K(e,t*7+i)-.5)*1.3)*4.5,o+=Math.sin(s+(K(e,t*7+i+20)-.5)*1.3)*4.5,n.lineTo(r,o);n.stroke()}n.fillStyle=`#8a0f14`;for(let t=0;t<16;t++){let r=K(e,t+40)*6,o=K(e,t+60)*Math.PI*2;n.fillRect(Math.round(i+Math.cos(o)*r),Math.round(a+Math.sin(o)*r),1+Math.floor(K(e,t+80)*2),1+Math.floor(K(e,t+90)*2))}let o=new Gr(t);return o.magFilter=r,o.minFilter=r,o.generateMipmaps=!1,o.colorSpace=b,o}var L_=5,R_=11,z_=[306.5,308.2,309.6],B_=class{set;freeScope;reloadMag;bullets=[];muzzle=new j;targets=[];eye=new j(0,.42,-.6);bulletDir=[];bulletSpeed=[];hitTime=new Map;jets=[];crackTextures;hatchOut;hatchMid;photoSlot;gloveStart=new j;scopeStart=new j;tmp=new j;tmp2=new j;dir=new j;side=new j;firstImpact=Rd[0]+Z.flight;constructor(e){this.set=e;let t=e;this.hatchOut=t.hatchPoint.clone().addScaledVector(t.axis,1.2),this.hatchMid=t.hatchPoint.clone().addScaledVector(t.axis,15),this.photoSlot=t.groupCentre.clone().addScaledVector(t.facing,17).add(new j(0,-.8,0)),this.side.set(t.facing.z,0,-t.facing.x).normalize(),this.freeScope=rd(),this.freeScope.visible=!1,t.group.add(this.freeScope),this.reloadMag=nd(),this.reloadMag.visible=!1,t.zhang.figure.anchors.handL.add(this.reloadMag);for(let e of t.delegates)e.target>=0&&(this.targets[e.target]=e.slot.clone().add(new j(0,.35,0)));this.crackTextures=[I_(1),I_(2),I_(3)],t.zhang.root.position.set(0,-1.2,0),t.zhang.root.rotation.set(0,Math.PI,0),t.zhang.pose(w_),t.zhang.root.updateMatrixWorld(!0),t.pistol.muzzle.getWorldPosition(this.muzzle),t.zhang.pose(b_),t.zhang.root.updateMatrixWorld(!0),t.zhang.figure.anchors.handR.getWorldPosition(this.gloveStart),t.zhang.pose(y_),t.zhang.root.updateMatrixWorld(!0),t.zhang.figure.anchors.handL.getWorldPosition(this.scopeStart);let n=Ed(.004,!0,3);for(let e=0;e<30;e++){let r=Math.floor(e/10),i=e%10,a=this.tmp;i<5?a.copy(this.targets[r]):e===7?a.copy(t.delegates[L_].slot).add(new j(0,.3,0)):e===16?a.copy(t.delegates[R_].slot).add(new j(0,.4,0)):a.copy(this.targets[r]).addScaledVector(this.side,(K(e,1)>.5?1:-1)*(1.3+K(e,2)*1.6)).add(new j(0,(K(e,3)-.3)*2.6,0));let o=a.clone().sub(this.muzzle),s=o.length();o.normalize(),this.bulletDir.push(o),this.bulletSpeed.push(s/Z.flight);let c=new L(n.geometry,n.material);c.castShadow=!0,c.visible=!1,c.position.copy(this.muzzle),c.lookAt(a),t.group.add(c),this.bullets.push(c)}this.buildJets()}chest(e){return this.set.delegates[e].slot.clone().add(new j(0,.35,0))}buildJets(){let e=this.set,t=[.93,.96,1],n=[.78,.05,.06],r=[.97,.9,.92],i=[];for(let t=0;t<30;t++){let n=Math.floor(t/10);t%10<5&&i.push({bullet:t,victim:e.delegates.find(e=>e.target===n).index})}i.push({bullet:7,victim:L_},{bullet:16,victim:R_});for(let{bullet:a,victim:o}of i){let i=Rd[a]+Z.flight;this.hitTime.has(o)||this.hitTime.set(o,i);let s=this.chest(o).add(new j((K(a,4)-.5)*.3,(K(a,5)-.5)*.4,(K(a,6)-.5)*.3)),c=this.bulletDir[a];this.jets.push({origin:s,dir:c.clone().negate(),start:i,duration:.45,count:14,speed:3.4,spread:.22,life:1.5,size:.2,seed:a,colour:t}),this.jets.push({origin:s,dir:c.clone().add(new j(0,.3,0)).normalize(),start:i+.02,duration:.5,count:10,speed:2.4,spread:.4,life:1.7,size:.3,seed:a+40,colour:t}),this.jets.push({origin:s.clone().add(new j(0,.5,0)),dir:e.facing.clone().multiplyScalar(-.6).add(new j(0,.5,0)).normalize(),start:i+.3,duration:.5,count:7,speed:1.5,spread:.7,life:2.6,size:.075,seed:a+80,colour:n,colour2:r})}let a=e.delegates.find(e=>e.target===1),o=a.slot.clone().add(new j(0,1.1,0)).addScaledVector(e.facing,-1.2),s=this.hitTime.get(a.index)+.35;this.jets.push({origin:o,dir:h_,start:s,duration:.35,count:46,speed:2.1,spread:1.5,life:2.8,size:.62,seed:201,colour:t}),this.jets.push({origin:o,dir:new j(0,-1,0),start:s,duration:.35,count:30,speed:1.7,spread:1.5,life:2.6,size:.5,seed:202,colour:t});let c=e.delegates.find(e=>e.target===2),l=c.slot.clone().add(new j(0,.62,0)).addScaledVector(e.facing,.3),u=this.hitTime.get(c.index)+.35;this.jets.push({origin:l,dir:e.facing.clone().multiplyScalar(.7).add(new j(0,.45,0)).addScaledVector(this.side,-.3).normalize(),start:u,duration:1.1,count:44,speed:1.7,spread:.55,life:3.2,size:.085,seed:301,colour:n,colour2:r});for(let t=0;t<30;t++){if(t%10<5||t===7||t===16)continue;let n=this.bulletDir[t],r=this.tmp.copy(e.hatchPoint).sub(this.muzzle).dot(e.axis)/n.dot(e.axis);this.jets.push({origin:this.muzzle.clone().addScaledVector(n,r),dir:n.clone().negate(),start:Rd[t]+Z.flight,duration:.2,count:6,speed:1.6,spread:.8,life:.9,size:.26,seed:400+t,colour:[.72,.74,.78]})}for(let[e,n]of this.hitTime)this.jets.push({origin:this.chest(e),dir:this.bulletDir[0].clone().negate().add(new j(0,.25,0)).normalize(),start:n+.6,duration:8,count:60,speed:1.1,spread:.25,life:1.6,size:.16,seed:500+e,colour:t});for(let n of e.delegates){if(n.victim)continue;let e=Z.flee+K(n.index,5)*1.3,r=n.slot.clone().sub(this.hatchOut).normalize();this.jets.push({origin:e=>this.delegatePosition(n,e,new j),dir:r,start:e,duration:3,count:22,speed:2.2,spread:.18,life:1.3,size:.34,seed:600+n.index,colour:t})}this.jets.push({origin:e=>{let t=this.zhangYaw(e);return this.zhangCentre(e,new j).add(new j(-.45*Math.sin(t),1.3,-.45*Math.cos(t)))},dir:e=>{let t=this.zhangYaw(e);return new j(-Math.sin(t),.1,-Math.cos(t)).normalize()},start:Z.thrust,duration:14,count:110,speed:1.9,spread:.2,life:1.7,size:.3,seed:700,colour:t})}zhangYaw(e){return Math.PI*(1-W((e-318.6)/3.4))}zhangCentre(e,t){let n=Math.max(0,e-Z.thrust);return t.set(Wl(e*.13,1)*.12,-1.2+Wl(e*.11,2)*.1,.175*n*n+Wl(e*.09,3)*.1)}delegatePosition(e,t,n){let r=(t-(Z.exitStart+(29-e.index)*Z.exitGap))/Z.exitTravel;if(r<1)return r<=0?n.copy(this.hatchOut):r<.3?n.lerpVectors(this.hatchOut,this.hatchMid,W(r/.3)):n.lerpVectors(this.hatchMid,e.slot,Hl((r-.3)/.7));n.copy(e.slot),n.x+=Wl(t*.21,e.seed)*.18,n.y+=Wl(t*.17,e.seed+3)*.16,n.z+=Wl(t*.19,e.seed+6)*.18;let i=(t-(Z.flee+K(e.index,5)*1.3+(e.victim?.9:0)))/3.2;return i>0&&n.lerpVectors(e.slot,this.hatchOut,Ul(Vl(i))),n}setCracked(e,t){let n=e.actor.visorMaterial;!n||e.cracked===t||(e.cracked=t,e.actor.visorLocked=t,t?(n.map=this.crackTextures[e.target]??null,n.color.set(16777215),n.opacity=1,n.roughness=.75,n.metalness=0,n.emissiveIntensity=0):(n.map=Eu(),n.color.set(14263361),n.opacity=.55,n.roughness=.22,n.metalness=.35,n.emissiveIntensity=.35),n.needsUpdate=!0)}bulletPosition(e,t,n){let r=t-Rd[e];return r<0||r>=Z.flight?!1:(n.copy(this.muzzle).addScaledVector(this.bulletDir[e],this.bulletSpeed[e]*r),!0)}aimPoint(e,t){let n=Rd[10]-.6,r=Rd[20]-.6,i=this.targets[0],a=this.targets[1],o=this.targets[2];return e<n?t.copy(i):e<n+.45?t.lerpVectors(i,a,W((e-n)/.45)):e<r?t.copy(a):e<r+.45?t.lerpVectors(a,o,W((e-r)/.45)):t.copy(o)}lastShot(e){for(let t=29;t>=0;t--)if(e>=Rd[t])return t;return-1}apply(e){this.set.setSun(Bd(e)),this.stageHatch(e),this.stageDelegates(e),this.stagePhotographer(e),this.stageZhang(e),this.stageBullets(e);let t=this.set.puffs;t.begin();for(let n of this.jets)jf(t,n,e);t.end()}stageHatch(e){let t=e<20?0:G(e,Z.hatchOpen,Z.hatchOpen+1)-G(e,Z.hatchClose,Z.hatchClose+1.2);this.set.setHatch(t),this.set.setLamp(e>=Z.lampGreen&&e<Z.hatchClose+.6)}stageDelegates(e){let t=this.set,n=Math.atan2(t.axis.x,t.axis.z);for(let r of t.delegates){let i=(e-(Z.exitStart+(29-r.index)*Z.exitGap))/Z.exitTravel,a=(e-(Z.flee+K(r.index,5)*1.3+(r.victim?.9:0)))/3.2,o=e>=20&&i>0&&a<1;if(r.actor.root.visible=o,!o)continue;let s=this.delegatePosition(r,e,this.tmp),c=W(Vl(i));this.dir.copy(t.axis).lerp(this.tmp2.copy(this.photoSlot).sub(s),c);let l=Math.atan2(this.dir.x,this.dir.z);a>0&&(l=F_(l,n,W(Vl(a*3))));let u=this.hitTime.get(r.index),d=u!==void 0&&e>=u,f=this.firstImpact+K(r.index,7)*.9,p=e>=f,m=r.actor.root;m.rotation.order=`YXZ`,m.position.set(s.x,s.y-.9,s.z);let h=d?(e-u)*.22:0,g=a>0&&!d?-.5*W(Vl(a*3)):0;m.rotation.set(Wl(e*.2,r.seed+8)*.07+g,l,Wl(e*.17,r.seed+9)*.09+h);let _=k_(e,r.seed);i<1&&(_=Al(M_(e,r.seed),_,c)),p&&(_=Al(_,A_(e,r.seed),G(e,f,f+.4))),d&&(_=Al(_,j_(e,r.seed),G(e,u,u+.5))),a>0&&!d&&(_=Al(_,M_(e,r.seed),W(Vl(a*3)))),r.actor.pose(_),r.actor.face(d||p?`shock`:`base`);let v=Z.visorsStart+r.index*Z.visorsGap;r.actor.setVisor(1-G(e,v,v+.9)),r.target>=0&&this.setCracked(r,e>=z_[r.target])}}stagePhotographer(e){let t=this.set,n=t.photographer,r=(e-(Z.exitStart-1.4))/3.2,i=(e-(Z.flee-.3))/3,a=e>=20&&r>0&&i<1;if(n.root.visible=a,!a){t.flash.intensity=0;return}let o=this.tmp;r<1?r<.35?o.lerpVectors(this.hatchOut,this.hatchMid,W(r/.35)):o.lerpVectors(this.hatchMid,this.photoSlot,Hl((r-.35)/.65)):(o.copy(this.photoSlot),o.x+=Wl(e*.2,91)*.15,o.y+=Wl(e*.17,92)*.12),i>0&&o.lerpVectors(this.photoSlot,this.hatchOut,Ul(Vl(i)));let s=W(Vl(r));this.dir.copy(t.axis).lerp(this.tmp2.copy(t.groupCentre).sub(o),s);let c=Math.atan2(this.dir.x,this.dir.z);i>0&&(c=F_(c,Math.atan2(t.axis.x,t.axis.z),W(Vl(i*3))));let l=n.root;l.rotation.order=`YXZ`,l.position.set(o.x,o.y-.9,o.z),l.rotation.set(Wl(e*.2,93)*.06,c,Wl(e*.17,94)*.08);let u=1-G(e,275.5,277),d=G(e,this.firstImpact,this.firstImpact+.4),f=Al(N_,P_(e),u);f=Al(f,A_(e,77),d),i>0&&(f=Al(f,M_(e,77),W(Vl(i*3)))),n.pose(f),n.face(e>=this.firstImpact?`shock`:`base`),n.setVisor(1-G(e,275,276));let p=e-Z.photoFlash,m=p>=0&&p<.2?Math.exp(-p/.05):0;t.flash.position.copy(o).addScaledVector(t.facing,-1.2).add(new j(0,.5,0)),t.flash.intensity=50+900*m}stageZhang(e){let t=this.set,n=t.zhang,r=e<20,i=Math.max(0,e-Z.thrust),a=n.root;a.rotation.order=`YXZ`,this.zhangCentre(e,a.position),a.rotation.set(Wl(e*.1,4)*.04-.3*G(i,0,2.5),this.zhangYaw(e),Wl(e*.12,5)*.05);let o=Gl(r?O_:D_,e),s=Kl(e,Rd[9]+.02,Rd[10]-.02,.14),c=Kl(e,Rd[19]+.02,Rd[20]-.02,.14),l=Math.max(s,c);l>0&&(o=Al(o,T_,l));let u=this.lastShot(e),d=0;if(u>=0){let t=e-Rd[u];if(t<.3){let e=Math.exp(-t/.05);o={...o,armR:[o.armR[0]-.07*e,o.armR[1],o.armR[2]]}}t<.07&&(d=1-t/.07)}n.pose(ql(o,e,1)),n.outfit(!r&&e>=Z.gloveOff?`bare`:`base`),n.face(e>280&&e<296?`think`:`base`),t.pistol.group.visible=!r&&e>=Z.pistolOut,t.pistol.scope.visible=!r&&e>=Z.scopeMounted,t.scope.visible=r?e>=16.6:e>=264.8&&e<283.6,this.reloadMag.visible=l>.05,t.magazines[0].visible=e<Rd[9]+.3,t.magazines[1].visible=e<Rd[19]+.3,t.muzzleFlash.visible=d>0,t.muzzleFlash.scale.setScalar(.6+d*.8),t.muzzleLight.intensity=d*90,d>0&&t.pistol.muzzle.getWorldPosition(t.muzzleLight.position),a.updateMatrixWorld(!0);let f=e-Z.gloveOff;t.glove.visible=!r&&f>=0,f>=0&&(t.glove.position.copy(this.gloveStart).add(this.tmp.set(.05*f,.07*f-.004*f*f,-.05*f)),t.glove.rotation.set(f*.5,f*.3,f*.7));let p=e-283.6;if(this.freeScope.visible=!r&&p>=0&&e<Z.scopeMounted,this.freeScope.visible){let n=this.tmp.copy(this.scopeStart);n.x+=.03*p,n.y+=.02*p;let r=W((e-287.2)/2);r>0&&(t.pistol.scope.getWorldPosition(this.tmp2),n.lerp(this.tmp2,r)),this.freeScope.position.copy(n),this.freeScope.rotation.set(.3*p*(1-r),Math.PI,.2*p*(1-r))}}stageBullets(e){for(let t=0;t<30;t++){let n=this.bullets[t];n.visible=this.bulletPosition(t,e,n.position)}}},V_=50*Rl,H_=13*Rl,U_=6e3,W_=U_/Math.sin(H_),G_=45e3,K_=400,q_=zl.norm([-Math.sin(V_),-.12,-Math.cos(V_)]),J_=[.75,-.66,0],Y_=zl.norm(zl.sub(J_,zl.scale(q_,zl.dot(J_,q_)))),X_=zl.add(zl.scale(q_,Math.cos(H_)),zl.scale(Y_,Math.sin(H_)));function Z_(e,t=new j){let n=H_+U(2.2,-3.6,e)*Rl;return t.set(X_[0]*Math.cos(n)-Y_[0]*Math.sin(n),X_[1]*Math.cos(n)-Y_[1]*Math.sin(n),X_[2]*Math.cos(n)-Y_[2]*Math.sin(n))}function Q_(e){return Vl((U(2.2,-3.6,e)+.51)/1.02)}var $_=zl.norm(zl.add(q_,[0,0,.8])),ev=zl.norm(zl.sub([0,0,1],zl.scale($_,$_[2]))),tv=zl.cross(ev,$_),nv=new j(0,0,-560),rv=new j(-81,0,10),iv=new j(-81,0,38),av=nv.clone().sub(new j(...$_).multiplyScalar(iv.x).add(new j(...ev).multiplyScalar(iv.z))),ov=zl.norm([ev[0],0,ev[2]]),sv=zl.norm([ov[2],0,-ov[0]]),cv=[7,10,13],lv=[-1.6,.2,2],uv=[0,1.8,3.6],dv=2.5;function fv(e,t,n){let r=Math.hypot(e,t,n)||1,i=e/r,a=t/r,o=n/r;return{land:zu(i*2.3+5.2,a*2.3+1.7,o*2.3+8.1,5,11)>.53,cloud:zu(i*5+9.4,a*7+3.3,o*5+2.2,4,23)>.57,lat:Math.abs(a)}}function pv(e,t,n,r){let i=e+.5-r,a=t+.5-r,o=n+.5-r,{land:s,cloud:c,lat:l}=fv(i,a,o),u=K(e,t,n,5),d;if(l>.87)d=15134194;else if(s){let e=zu(i*.07,a*.07,o*.07,3,41);d=e>.56?10849630:e>.47?6122300:3104571,l>.7&&(d=8227448)}else d=u>.93?1731228:798556;return c&&(d=u>.5?15856887:13949922),J(d,.92+u*.16)}function mv(e,t=256){let n=document.createElement(`canvas`);n.width=t,n.height=t,e(n.getContext(`2d`),t);let r=new Gr(n);return r.colorSpace=b,r}function hv(){let e=2600,t=new Float32Array(e*3),n=new Float32Array(e*3);for(let r=0;r<e;r++){let e=K(r,1)*2-1,i=K(r,2)*Math.PI*2,a=Math.sqrt(1-e*e),o=a*Math.cos(i),s=e,c=a*Math.sin(i);if(K(r,3)<.45){s*=.22;let e=Math.hypot(o,s,c);o/=e,s/=e,c/=e}t[r*3]=o*6e4,t[r*3+1]=s*6e4,t[r*3+2]=c*6e4;let l=.1+K(r,4)**7*2.4,u=K(r,5);n[r*3]=l*(u>.8?1:.82),n[r*3+1]=l*.88,n[r*3+2]=l*(u<.25?1:.86)}let r=new vn;r.setAttribute(`position`,new sn(t,3)),r.setAttribute(`color`,new sn(n,3));let i=new Ur(r,new Rr({size:2.2,sizeAttenuation:!1,vertexColors:!0,depthTest:!1,depthWrite:!1,transparent:!0,blending:2}));return i.frustumCulled=!1,i.renderOrder=-100,i}var gv=class{group=new Xn;sunLight=new Oi(16773340,4.2);fillLight=new Oi(12899052,1.5);hemi=new mi(8165064,1053724,.36);flood=new Ti(14411519,24,0,1.2);flash=new Ti(16777215,0,0,1.3);muzzleLight=new Ti(16761466,0,40,1.5);sunDir=new j;sunMesh;flare;halo;stars=hv();earth;station=new Xn;hatch=new Xn;hatchDoor;hatchLamp;hatchPoint=new j;groupCentre=nv.clone();facing=new j(...ov);axis=new j(...ev);delegates=[];photographer;cameraProp;zhang;pistol;scope;glove;magazines=[];muzzleFlash;puffs=new Ef(1600,new nn({toneMapped:!0}));sunProgress=0;constructor(e){let t=this.group;t.name=`set:space`;let n=e.name===`software`?40:64,r=U_/n;t.add(this.stars);let i=Fl(5,16773330,{voxel:K_/5});this.sunMesh=new L(i,Bu(36)),this.sunMesh.frustumCulled=!1,t.add(this.sunMesh);let a=mv((e,t)=>{let n=t/2,r=e.createRadialGradient(n,n,0,n,n,n);r.addColorStop(0,`rgba(255,244,224,1)`),r.addColorStop(.05,`rgba(255,214,160,0.85)`),r.addColorStop(.16,`rgba(255,150,70,0.32)`),r.addColorStop(.45,`rgba(255,110,50,0.08)`),r.addColorStop(1,`rgba(255,90,40,0)`),e.fillStyle=r,e.fillRect(0,0,t,t),e.globalCompositeOperation=`lighter`;for(let t=0;t<12;t++){let r=t/12*Math.PI*2+.13,i=t%3==0?1:.55,a=e.createLinearGradient(n,n,n+Math.cos(r)*n*i,n+Math.sin(r)*n*i);a.addColorStop(0,`rgba(255,220,170,0.5)`),a.addColorStop(1,`rgba(255,160,90,0)`),e.strokeStyle=a,e.lineWidth=t%3==0?2.2:1.2,e.beginPath(),e.moveTo(n,n),e.lineTo(n+Math.cos(r)*n*i,n+Math.sin(r)*n*i),e.stroke()}let i=e.createLinearGradient(0,n,t,n);i.addColorStop(0,`rgba(255,150,80,0)`),i.addColorStop(.5,`rgba(255,205,150,0.55)`),i.addColorStop(1,`rgba(255,150,80,0)`),e.fillStyle=i,e.fillRect(0,n-2,t,4)});this.flare=new vr(new ir({map:a,blending:2,depthTest:!1,depthWrite:!1,transparent:!0})),this.flare.scale.setScalar(4400),this.flare.renderOrder=50,t.add(this.flare);let o=Fl(n,(e,t,r,i)=>i>1?null:pv(e,t,r,n),{voxel:r});this.earth=new L(o,new Xr({vertexColors:!0})),this.earth.position.set(X_[0]*W_,X_[1]*W_,X_[2]*W_),this.earth.frustumCulled=!1,t.add(this.earth);let s=1200,c=new kr(new R(1,1,1),new nn,s),l=new st,u=new ce,d=new j,f=new j,p=new j,m=new I,h=new j(0,1,0),g=0;for(let e=0;g<s&&e<s*60;e++){let t=K(e,71)*2-1,n=K(e,72)*Math.PI*2,r=Math.sqrt(1-t*t);if(p.set(r*Math.cos(n),t,r*Math.sin(n)),p.x*X_[0]+p.y*X_[1]+p.z*X_[2]>-.1)continue;let i=fv(p.x,p.y,p.z);if(!i.land||i.cloud||zu(p.x*7+3.3,p.y*7+1.1,p.z*7+8.8,2,77)<.5)continue;let a=16+K(e,74)*26;d.copy(p).multiplyScalar(6100),u.setFromUnitVectors(h,p),f.set(a,a*.4,a),l.compose(d,u,f),c.setMatrixAt(g,l),m.setHex(K(e,73)>.3?16760434:16769194).multiplyScalar(.7+K(e,75)**3*2.2),c.setColorAt(g,m),g++}c.count=g,c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),c.position.copy(this.earth.position),c.frustumCulled=!1,t.add(c);let _=mv((e,t)=>{let n=t/2,r=e.createRadialGradient(n,n,n*.76,n,n,n);r.addColorStop(0,`rgba(0,0,0,0)`),r.addColorStop(.2,`rgba(120,180,255,0.95)`),r.addColorStop(.3,`rgba(70,140,255,0.4)`),r.addColorStop(.55,`rgba(40,90,210,0.12)`),r.addColorStop(1,`rgba(0,0,0,0)`),e.fillStyle=r,e.fillRect(0,0,t,t)});this.halo=new L(new Jr(U_*2.5,U_*2.5),new nn({map:_,blending:2,depthWrite:!1,transparent:!0,opacity:.5})),this.halo.position.copy(this.earth.position),this.halo.renderOrder=-50,t.add(this.halo),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(e.shadowSize,e.shadowSize),this.sunLight.shadow.bias=-4e-4,this.sunLight.shadow.normalBias=.03,t.add(this.sunLight,this.sunLight.target),this.fillLight.position.set(.6,.3,.75).multiplyScalar(100),t.add(this.fillLight,this.hemi,this.flash,this.muzzleLight),this.buildStation(),t.add(this.station),this.station.updateMatrixWorld(!0),this.hatchPoint.copy(rv).applyMatrix4(this.station.matrixWorld),this.hatchDoor=this.hatch.getObjectByName(`door`),this.hatchLamp=this.hatch.getObjectByName(`lamp`).material,this.flood.position.copy(this.hatchPoint).addScaledVector(this.axis,7),t.add(this.flood);let v=0;for(let e=0;e<cv.length;e++){let n=cv[e];for(let r=0;r<n;r++){let i=e===0&&r>=2&&r<=4?r-2:-1,a=i>=0||e===0&&r===5||e===1&&r===4,o=i>=0?Lu[i]:Iu(v+40),s=new Du({look:o,faces:{shock:{eyes:o.eyes===`glasses`?`glasses`:`wide`,browStyle:`raised`,mouth:`shout`},calm:{mouth:`neutral`}},outfit:wu(),heightM:1.68+K(v,9)*.14,visor:!0,hand:`#aab2ba`,under:`#dfe3e7`});s.figure.anchors.back.add(Sd());let c=nv.clone().addScaledVector(new j(...sv),(r-(n-1)/2)*dv+(K(v,1)-.5)*.5).add(new j(0,lv[e]+(K(v,2)-.5)*.5,0)).addScaledVector(new j(...ov),-uv[e]+(K(v,3)-.5)*.5);this.delegates.push({actor:s,index:v,row:e,col:r,slot:c,target:i,victim:a,seed:v,cracked:!1}),t.add(s.root),v++}}this.photographer=new Du({look:Iu(3),outfit:wu({band:`#e0a020`}),heightM:1.74,visor:!0,hand:`#aab2ba`,under:`#dfe3e7`}),this.photographer.figure.anchors.back.add(Sd(14721056)),this.cameraProp=vd(),this.cameraProp.position.set(0,.2*1.8/32,1.6*1.8/32),this.photographer.figure.anchors.handR.add(this.cameraProp),t.add(this.photographer.root),this.zhang=new Du({look:Ou,faces:{think:{browStyle:`stern`},soft:{browStyle:`soft`,mouth:`neutral`}},outfit:wu({band:`#c0392b`}),extraOutfits:{bare:wu({band:`#c0392b`,bare:!0})},heightM:1.82,visor:!0,hand:`#c4ced8`,under:`#dfe3e7`}),this.zhang.figure.anchors.back.add(Sd(12597547)),this.pistol=td(),this.zhang.figure.anchors.handR.add(this.pistol.group),this.scope=rd(),this.zhang.figure.anchors.handL.add(this.scope),this.glove=id(),t.add(this.glove);for(let e=0;e<2;e++){let t=nd();t.position.set(.4*(e?1:-1)*1.8/32,0,0),this.zhang.figure.anchors.hipL.add(t),this.magazines.push(t)}this.muzzleFlash=new L(new R(.14,.14,.24),new nn({color:new I(9,6,3)})),this.pistol.muzzle.add(this.muzzleFlash),t.add(this.zhang.root),t.add(this.puffs.mesh),this.setSun(0),this.focusShadow(new j,8)}buildStation(){let e=new X(112,112,40),t=new X(112,112,40);for(let n=0;n<112;n++)for(let r=0;r<112;r++){let i=r+.5-56,a=n+.5-56,o=Math.hypot(i,a),s=Math.floor((Math.atan2(a,i)+Math.PI)/(Math.PI*2)*96);for(let c=0;c<40;c++){let l=c+.5-20,u=Math.abs(l),d=null,f=null;if(o>=37&&o<=44&&u<=5){let e=o>43.4;d=Y(e?10331307:11778496,r,n,c,.07,3),s%6==0&&(d=J(d,.82)),u>4.4&&!e&&u<4.6&&s%4==1&&K(r,n,c,8)>.22&&(f=K(r,n,c,9)>.25?16766346:12574975),e&&u<1.2&&s%6==2&&(f=16766346)}else if(o<=6&&u<=8)d=Y(o>5.4?9410205:11120566,r,n,c,.06,4),u>7.4&&o<4&&(d=6120555);else if(o<=3&&l>8&&l<=11)d=7041657;else if(o<=.8&&l>11&&l<=17)d=9410205;else if(o>6&&o<37&&u<=1.6){let e=(Math.atan2(a,i)+Math.PI)%(Math.PI/3)-Math.PI/6;o*Math.sin(Math.abs(e))<=1.7&&o*Math.cos(e)>0&&(d=Y(10791601,r,n,c,.06,5),u>.9&&Math.floor(o)%5==0&&(f=16766346))}else l<-8.6&&l>-10.6&&Math.abs(i)<=27&&Math.abs(a)>=9&&Math.abs(a)<=14?d=Math.abs(Math.round(i))%4==0||Math.abs(Math.round(a))%3==0?3890328:1517130:l<-8.6&&l>-10.6&&Math.abs(i)<=1.6&&Math.abs(a)<9&&(d=8160138);f===null?d!==null&&e.set(r,n,c,d):t.set(r,n,c,f)}}e.carve(13,53,24,17,58,24),e.box(13,53,23,17,58,23,1777444),t.box(13,53,22,17,58,22,16769448),t.box(13,53,23,13,58,23,9418751),t.box(17,53,23,17,58,23,9418751);let n=e.mesh(2,new Xr({vertexColors:!0}),`center`);n.frustumCulled=!1,this.station.add(n);let r=new L(t.geometry(2,`center`),Bu(2));r.frustumCulled=!1,this.station.add(r),this.hatch.position.set(rv.x,rv.y,rv.z+.3);let i=new X(15,15,1),a=new X(15,15,1);for(let e=0;e<15;e++)for(let t=0;t<15;t++){let n=Math.hypot(t-7,e-7);n<=7.3&&n>5.6?i.set(t,e,0,(t+e)%4<2?14066206:3817285):n<=5.6&&a.set(t,e,0,Y(n>4.4?7305088:9278877,t,e,0,.05,2))}a.box(6,4,0,8,10,0,5002074),a.box(4,6,0,10,8,0,5002074);let o=i.mesh(1,Pl({roughness:.7,metalness:.2}),`center`);this.hatch.add(o);let s=a.mesh(1,Pl({roughness:.6,metalness:.3}),`center`);s.name=`door`,this.hatch.add(s);let c=new L(new R(1.4,1.4,1.4),new nn({color:new I(6,.3,.2)}));c.name=`lamp`,c.position.set(0,8.6,.4),this.hatch.add(c);for(let e of[-9,9]){let t=new L(new R(1,1,1),new nn({color:new I(2.2,2.5,3)}));t.scale.set(1.2,5,1.2),t.position.set(e,0,.5),this.hatch.add(t)}this.station.add(this.hatch),this.station.position.copy(av),this.station.quaternion.setFromRotationMatrix(new st().makeBasis(new j(...$_),new j(...tv),new j(...ev)))}setSun(e){this.sunProgress=e,Z_(e,this.sunDir);let t=Q_(e);this.sunMesh.position.copy(this.sunDir).multiplyScalar(G_),this.flare.position.copy(this.sunMesh.position),this.flare.material.opacity=.8*t**.8;let n=new I(16726548).lerp(new I(16773340),t**.8);this.sunLight.color.copy(n),this.sunLight.intensity=4.2*t**.6,this.halo.material.opacity=.14+.3*t}focusShadow(e,t){let n=this.sunLight;n.target.position.copy(e),n.position.copy(e).addScaledVector(this.sunDir,t*3);let r=n.shadow.camera;r.left=-t,r.right=t,r.top=t,r.bottom=-t,r.near=.5,r.far=t*6,r.updateProjectionMatrix(),n.target.updateMatrixWorld()}setHatch(e){this.hatchDoor.position.y=e*12}setLamp(e){this.hatchLamp.color.setRGB(e?.3:6,e?6:.3,e?1.2:.2)}update(e){this.halo.quaternion.copy(e.quaternion),this.stars.position.copy(e.position)}},_v=(e,t,n=100)=>{let r=e*Rl,i=t*Rl;return[-Math.sin(r)*Math.cos(i)*n,Math.sin(i)*n,-Math.cos(r)*Math.cos(i)*n]},vv=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],yv=e=>[e.x,e.y,e.z],bv=new j;function xv(e,t,n,r={}){let i=ou(e,`space`);i.apply(t),i.set.zhang.root.visible=!r.hideZhang,i.set.focusShadow(r.shadow?.[0]??bv,r.shadow?.[1]??6),cu(e.camera,n),i.set.update(e.camera)}function Sv(e,t,n,r=0,i=1.9){xv(e,t,{pos:[0,.42,-.6],look:[n.x,n.y+r,n.z],fov:i,near:2,far:12e4},{hideZhang:!0}),e.post.uniforms.uScope.value=1}var Cv=e=>{let t=W(e/8),n=[U(-7,-5.6,t),U(3.2,2.6,t),U(16,12.5,t)];return{pos:n,look:vv(n,_v(32,-8)),fov:34,near:1,far:12e4}};function wv(){let e=[],t=e=>Ld[e];return e.push(q(`black`,t(`black`).start,t(`black`).end,`space`,e=>{xv(e.context,e.time,Cv(e.time),{hideZhang:!0}),e.context.post.uniforms.uFade.value=U(.93,.86,e.progress),e.context.post.bloom.strength=.55})),e.push(q(`limb`,t(`limb`).start,t(`limb`).end,`space`,e=>{xv(e.context,e.time,Cv(e.time),{hideZhang:!0}),e.context.post.uniforms.uFade.value=.86*(1-G(e.time,1.6,4.4)),e.context.post.bloom.strength=.55})),e.push(q(`figure`,t(`figure`).start,t(`figure`).end,`space`,e=>{let t=W(e.progress),n=[U(2.7,2.3,t),U(.36,.3,t),U(6.1,5.5,t)];xv(e.context,e.time,uu({pos:n,look:vv(n,_v(32,-5)),fov:32,near:.3,far:12e4},e.time,.4,3)),e.context.post.bloom.strength=.65})),e.push(q(`scope`,t(`scope`).start,t(`scope`).end,`space`,e=>{let t=e.context;if(e.time<18.3){let n=W((e.time-14.6)/3.7),r={pos:[U(-1.5,-1.3,n),U(.55,.5,n),U(-2.1,-1.9,n)],look:[.05,.32,-.25],fov:30,near:.1,far:12e4};xv(t,e.time,uu(r,e.time,.3,5))}else{let n=e.time>=Z.coldShot?Math.exp(-(e.time-Z.coldShot)/.06)*.3:0;Sv(t,e.time,ou(t,`space`).set.hatchPoint,n),e.time>=Z.coldShot&&e.time<Z.coldShot+.05&&(t.post.uniforms.uFlash.value=.12)}})),e.push(q(`title`,t(`title`).start,t(`title`).end,`space`,e=>{xv(e.context,e.time,Cv(e.time),{hideZhang:!0}),e.context.post.uniforms.uFade.value=1})),e.push(q(`jump`,t(`jump`).start,t(`jump`).end,`space`,e=>{let t=e.context,n=W(e.progress),r={pos:[U(250,215,n),U(110,92,n),U(300,262,n)],look:[U(-60,-75,n),-20,-600],fov:30,near:2,far:12e4};xv(t,e.time,r,{hideZhang:!0,shadow:[ou(t,`space`).set.station.position,170]}),t.post.uniforms.uFade.value=1-G(e.time,222,224.6),t.post.bloom.strength=.6})),e.push(q(`wide`,t(`wide`).start,t(`wide`).end,`space`,e=>{let t=W(e.progress),n=[U(4.9,4.2,t),U(1,.8,t),U(7.6,6.6,t)];xv(e.context,e.time,uu({pos:n,look:vv(n,_v(45,-4)),fov:38,near:.3,far:12e4},e.time,.35,7),{shadow:[bv,5]}),e.context.post.uniforms.uFade.value=1-G(e.time,236,237.6),e.context.post.bloom.strength=.65})),e.push(q(`float`,t(`float`).start,t(`float`).end,`space`,e=>{let t=e.context,n=W(e.progress),r={pos:[U(-.98,-.74,n),U(.3,.33,n),U(-2.75,-2.3,n)],look:[.05,.3,0],fov:30,near:.1,far:12e4};xv(t,e.time,uu(r,e.time,.3,9),{shadow:[bv,4]}),ou(t,`space`).set.zhang.setVisor(.72)})),e.push(q(`sunset`,t(`sunset`).start,t(`sunset`).end,`space`,e=>{let t=e.context,n=Z_(.29).multiplyScalar(1e3);xv(t,e.time,{pos:[0,.4,0],look:yv(n),fov:8.5,near:1,far:12e4},{hideZhang:!0}),t.post.bloom.strength=.6,ou(t,`space`).set.flare.material.opacity*=.6})),e.push(q(`raise`,t(`raise`).start,t(`raise`).end,`space`,e=>{let t=W(e.progress),n={pos:[U(-1.35,-1.2,t),.55,U(1.75,1.55,t)],look:[.1,.38,-.6],fov:32,near:.1,far:12e4};xv(e.context,e.time,uu(n,e.time,.3,11),{shadow:[bv,4]})})),e.push(q(`hatch`,t(`hatch`).start,t(`hatch`).end,`space`,e=>{let t=e.context,n=new j().copy(ou(t,`space`).set.hatchPoint).addScaledVector(ou(t,`space`).set.axis,2);n.lerp(ou(t,`space`).set.groupCentre,W((e.time-269.6)/4)),n.x+=Wl(e.time*.9,21)*.25,n.y+=Wl(e.time*.8,22)*.2,Sv(t,e.time,n)})),e.push(q(`group`,t(`group`).start,t(`group`).end,`space`,e=>{let t=e.context,n=ou(t,`space`).set,r=W(e.progress),i={pos:yv(n.groupCentre.clone().addScaledVector(n.facing,U(21,19.5,r)).add(new j(n.facing.z,0,-n.facing.x).normalize().multiplyScalar(-7)).add(new j(0,1.2,0))),look:yv(n.groupCentre.clone().add(new j(0,.2,0))),fov:30,near:.3,far:12e4};xv(t,e.time,uu(i,e.time,.35,13),{shadow:[n.groupCentre,30]})})),e.push(q(`glove`,t(`glove`).start,t(`glove`).end,`space`,e=>{let t=W(e.progress),n={pos:[U(-1.5,-1.3,t),U(.2,.22,t),U(-1.7,-1.55,t)],look:[0,.14,-.36],fov:34,near:.05,far:12e4};xv(e.context,e.time,uu(n,e.time,.3,15),{shadow:[bv,4]})})),e.push(q(`draw`,t(`draw`).start,t(`draw`).end,`space`,e=>{let t=W(e.progress),n={pos:[U(-.95,-.72,t),U(.12,.2,t),U(-1.65,-1.5,t)],look:[0,.08,-.32],fov:28,near:.05,far:12e4};xv(e.context,e.time,uu(n,e.time,.3,17),{shadow:[bv,4]})})),e.push(q(`aimSide`,t(`aimSide`).start,t(`aimSide`).end,`space`,e=>{let t=W(e.progress),n={pos:[U(-1.6,-1.45,t),.62,U(2.3,2.1,t)],look:[.05,.3,-1.2],fov:32,near:.1,far:12e4};xv(e.context,e.time,uu(n,e.time,.3,19),{shadow:[bv,4]})})),e.push(q(`aimPov`,t(`aimPov`).start,t(`aimPov`).end,`space`,e=>{let t=e.context,n=ou(t,`space`).aimPoint(e.time,new j),r=ou(t,`space`).lastShot(e.time),i=0,a=0;if(r>=0){let t=e.time-Rd[r];t<.2&&(i=Math.exp(-t/.045)*.28),t<.05&&(a=.1*(1-t/.05))}n.x+=Wl(e.time*1.1,31)*.12,n.y+=Wl(e.time*.9,32)*.1,Sv(t,e.time,n,i,1),t.post.uniforms.uFlash.value=a})),e.push(q(`insert`,t(`insert`).start,t(`insert`).end,`space`,e=>{let t=e.context,n=ou(t,`space`).set,r=W(e.progress),i=new j(n.facing.z,0,-n.facing.x).normalize(),a=n.groupCentre.clone().addScaledVector(n.facing,U(8.8,8,r)).addScaledVector(i,U(2.2,1.4,r)).add(new j(0,-1,0)),o=ou(t,`space`).targets[1].clone().add(new j(0,.22,0));xv(t,e.time,uu({pos:yv(a),look:yv(o),fov:26,near:.2,far:12e4},e.time,.3,23),{shadow:[n.groupCentre,25]})})),e.push(q(`firefly`,t(`firefly`).start,t(`firefly`).end,`space`,e=>{let t=W(e.progress),n=[U(7.4,6.8,t),1.6,U(20.5,19,t)];xv(e.context,e.time,{pos:n,look:vv(n,_v(10,-1)),fov:34,near:.5,far:12e4},{shadow:[bv,5]}),e.context.post.bloom.strength=.6})),e.push(q(`flight`,t(`flight`).start,t(`flight`).end,`space`,e=>{let t=e.context;ou(t,`space`).apply(e.time);let n=new j;ou(t,`space`).bulletPosition(0,e.time,n);let r=ou(t,`space`).targets[1].clone().sub(n).normalize(),i=new j().crossVectors(r,new j(0,1,0)).normalize(),a=n.clone().addScaledVector(i,-.2).addScaledVector(r,-.3).add(new j(0,.06,0)),o=n.clone().addScaledVector(r,40).addScaledVector(i,.9);ou(t,`space`).set.zhang.root.visible=!1,ou(t,`space`).set.focusShadow(n,1.5),cu(t.camera,{pos:yv(a),look:yv(o),fov:14,near:.02,far:12e4}),ou(t,`space`).set.update(t.camera),t.post.bloom.strength=.55})),e.push(q(`wait`,t(`wait`).start,t(`wait`).end,`space`,e=>{let t=e.context,n=ou(t,`space`).targets[1].clone();n.x+=Wl(e.time*.7,41)*.1,n.y+=Wl(e.time*.6,42)*.08,Sv(t,e.time,n,0,1);let r=e.time-Z.photoFlash;r>=0&&r<.18&&(t.post.uniforms.uFlash.value=.55*Math.exp(-r/.05))})),e.push(q(`impact`,t(`impact`).start,t(`impact`).end,`space`,e=>{let t=e.context,n=ou(t,`space`).set,r=W(e.progress),i=new j(n.facing.z,0,-n.facing.x).normalize(),a=n.groupCentre.clone().addScaledVector(n.facing,U(11.5,9.8,r)).addScaledVector(i,U(-4.6,-3.8,r)).add(new j(0,-.5,0)),o=ou(t,`space`).targets[0].clone().lerp(ou(t,`space`).targets[1],W((e.time-307)/1.2)).add(new j(0,.2,0));xv(t,e.time,uu({pos:yv(a),look:yv(o),fov:26,near:.2,far:12e4},e.time,.5,27),{shadow:[n.groupCentre,25]})})),e.push(q(`crack`,t(`crack`).start,t(`crack`).end,`space`,e=>{let t=e.context,n=ou(t,`space`).set,r=W(e.progress),i=new j(n.facing.z,0,-n.facing.x).normalize();ou(t,`space`).apply(e.time);let a=n.delegates.find(e=>e.target===2),o=a.actor.figure.joints.neck.getWorldPosition(new j);o.y+=.225*a.actor.root.scale.y;let s=o.clone().addScaledVector(n.facing,U(2.7,2.3,r)).addScaledVector(i,U(-1,-.65,r)).add(new j(0,.05,0));xv(t,e.time,uu({pos:yv(s),look:yv(o),fov:30,near:.05,far:12e4},e.time,.5,29),{shadow:[n.groupCentre,25]})})),e.push(q(`scatter`,t(`scatter`).start,t(`scatter`).end,`space`,e=>{let t=e.context,n=ou(t,`space`).set,r=W(e.progress),i=new j(n.facing.z,0,-n.facing.x).normalize(),a=n.groupCentre.clone().addScaledVector(n.facing,U(17,15.5,r)).addScaledVector(i,U(7,6,r)).add(new j(0,2.6,0));xv(t,e.time,uu({pos:yv(a),look:yv(n.groupCentre.clone().add(new j(0,.3,0))),fov:32,near:.3,far:12e4},e.time,.6,33),{shadow:[n.groupCentre,30]})})),e.push(q(`flee`,t(`flee`).start,t(`flee`).end,`space`,e=>{let t=e.context,n=W(e.progress),r=[U(34,30,n),U(7,5.5,n),U(-418,-424,n)],i=ou(t,`space`).set.hatchPoint.clone().addScaledVector(ou(t,`space`).set.axis,U(13,6,n));xv(t,e.time,{pos:r,look:yv(i),fov:11,near:1,far:12e4},{hideZhang:!0,shadow:[ou(t,`space`).set.groupCentre,40]})})),e.push(q(`turn`,t(`turn`).start,t(`turn`).end,`space`,e=>{let t=W(e.progress),n={pos:[U(1.7,1.5,t),.3,U(2.5,2.3,t)],look:[0,.3,-.3],fov:30,near:.1,far:12e4};xv(e.context,e.time,uu(n,e.time,.3,35),{shadow:[bv,6]})})),e.push(q(`leave`,t(`leave`).start,t(`leave`).end,`space`,e=>{let t=[1.4,.6,15+2.4*(e.time-Z.thrust)],n=ou(e.context,`space`).zhangCentre(e.time,new j);n.y+=.9;let r=lu({pos:t,look:vv(t,_v(13,-3)),fov:30,near:.5,far:12e4},{pos:t,look:yv(n),fov:30,near:.5,far:12e4},.6);xv(e.context,e.time,r,{shadow:[n,6]}),e.context.post.uniforms.uFade.value=G(e.time,331.2,332.6)})),e.push(q(`endTitle`,t(`endTitle`).start,t(`endTitle`).end,`space`,e=>{xv(e.context,e.time,{pos:[1.2,.5,60],look:vv([1.2,.5,60],_v(13,-3)),fov:30,near:.5,far:12e4}),e.context.post.uniforms.uFade.value=1})),e}var Tv={space:e=>{let t=new gv(e);return{group:t.group,scene:new B_(t)}},alley:()=>wf(),room:()=>Wh(),shop:()=>i_(),cellar:()=>Jm()};function Ev(){let e=new Map;for(let t of[...wv(),...Tf(),...Gh(),...a_(),...Ym()])e.set(t.id,t);return Id.map(t=>e.get(t.id)||q(t.id,t.start,t.end,`space`,e=>{e.context.post.uniforms.uFade.value=1}))}function Dv(e){e.innerHTML=`
    <div class="card" data-card="open">
      <div class="zh">陨石</div>
      <div class="en">METEORITE</div>
    </div>
    <div class="card" data-card="end">
      <div class="zh">陨石雨</div>
      <div class="en">A METEORITE SHOWER</div>
    </div>
    <div class="credit" data-card="credit">
      <div>改编自 刘慈欣《三体II·黑暗森林》</div>
      <div>Three.js 程序化体素短片 · 画面与声音全部由代码生成</div>
    </div>`;let t=Array.from(e.querySelectorAll(`[data-card]`)),n=(e,t)=>{switch(e){case`open`:return Math.min(G(t,20.2,21.3),1-G(t,23.4,24.4));case`end`:return Math.min(G(t,333.8,335.2),1-G(t,338.4,339.6));case`credit`:return Math.min(G(t,335.8,337),1-G(t,338.4,339.6));default:return 0}};return e=>{for(let r of t)r.style.opacity=n(r.dataset.card??``,e).toFixed(3)}}var Ov=new vn;Ov.setAttribute(`position`,new un([-1,-1,0,3,-1,0,-1,3,0],3)),Ov.setAttribute(`uv`,new un([0,0,2,0,0,2],2));var kv=new Ei(-1,1,1,-1,0,1),Av=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,jv=`
  uniform sampler2D tMap;
  uniform vec2 uTexel;
  uniform float uThreshold;
  uniform float uClamp;
  varying vec2 vUv;
  void main() {
    vec3 c = texture2D(tMap, vUv + uTexel * vec2(-1.0, -1.0)).rgb
           + texture2D(tMap, vUv + uTexel * vec2( 1.0, -1.0)).rgb
           + texture2D(tMap, vUv + uTexel * vec2(-1.0,  1.0)).rgb
           + texture2D(tMap, vUv + uTexel * vec2( 1.0,  1.0)).rgb;
    c *= 0.25;
    float peak = max(c.r, max(c.g, c.b));
    float k = max(peak - uThreshold, 0.0) / max(peak, 1e-4);
    gl_FragColor = vec4(min(c * k, vec3(uClamp)), 1.0);
  }
`,Mv=`
  uniform sampler2D tMap;
  uniform vec2 uDir;
  varying vec2 vUv;
  void main() {
    vec3 c = texture2D(tMap, vUv).rgb * 0.2270270270;
    c += (texture2D(tMap, vUv + uDir * 1.3846153846).rgb + texture2D(tMap, vUv - uDir * 1.3846153846).rgb) * 0.3162162162;
    c += (texture2D(tMap, vUv + uDir * 3.2307692308).rgb + texture2D(tMap, vUv - uDir * 3.2307692308).rgb) * 0.0702702703;
    gl_FragColor = vec4(c, 1.0);
  }
`,Nv=`
  uniform sampler2D tScene;
  uniform sampler2D tBloomA;
  uniform sampler2D tBloomB;
  uniform float uBloom;
  uniform float uExposure;
  uniform float uTime;
  uniform float uAspect;
  uniform float uFade;
  uniform float uGrain;
  uniform float uVignette;
  uniform float uSat;
  uniform vec3 uTint;
  uniform float uScope;
  uniform float uScopeR;
  uniform float uReticle;
  uniform float uFlash;
  varying vec2 vUv;

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  vec3 rrtOdtFit(vec3 v) {
    vec3 a = v * (v + 0.0245786) - 0.000090537;
    vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081;
    return a / b;
  }

  vec3 aces(vec3 color) {
    const mat3 inM = mat3(
      vec3(0.59719, 0.07600, 0.02840),
      vec3(0.35458, 0.90834, 0.13383),
      vec3(0.04823, 0.01566, 0.83777)
    );
    const mat3 outM = mat3(
      vec3( 1.60475, -0.10208, -0.00327),
      vec3(-0.53108,  1.10813, -0.07276),
      vec3(-0.07367, -0.00605,  1.07602)
    );
    color = inM * (color / 0.6);
    color = rrtOdtFit(color);
    return clamp(outM * color, 0.0, 1.0);
  }

  vec3 toSRGB(vec3 c) {
    return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
  }

  void main() {
    vec3 hdr = texture2D(tScene, vUv).rgb;
    hdr += (texture2D(tBloomA, vUv).rgb * 0.62 + texture2D(tBloomB, vUv).rgb * 0.38) * uBloom;

    vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);
    float r = length(p);
    float R = uScopeR;
    float inside = 1.0 - smoothstep(R - 0.003, R, r);
    if (uScope > 0.001) {
      hdr *= mix(1.0, 0.3, smoothstep(R * 0.72, R, r));
      hdr *= mix(1.0, inside, uScope);
    }

    vec3 col = toSRGB(aces(hdr * uExposure));

    if (uScope > 0.001) {
      // reticle: thin cross with an open centre, a centre dot and range ticks
      float lw = 0.0012;
      float gap = step(0.022, r);
      float cross = max(step(abs(p.x), lw), step(abs(p.y), lw)) * gap;
      float dotc = 1.0 - smoothstep(0.0022, 0.0034, r);
      float tickX = step(abs(p.y), lw) * step(0.06, abs(p.x)) * step(abs(fract(abs(p.x) / 0.06 + 0.5) - 0.5), 0.06);
      float tickY = step(abs(p.x), lw) * step(0.06, abs(p.y)) * step(abs(fract(abs(p.y) / 0.06 + 0.5) - 0.5), 0.06);
      float ret = clamp(max(max(cross, dotc), max(tickX, tickY) * 0.8), 0.0, 1.0);
      col = mix(col, vec3(1.0, 0.62, 0.28), ret * uReticle * inside * uScope * 0.9);
    }

    col += uFlash * vec3(1.0, 0.86, 0.62);
    col *= uTint;

    float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
    col = mix(vec3(luma), col, uSat);

    vec2 q = (vUv - 0.5) * vec2(1.0, 1.0 / max(uAspect, 0.001) * 1.9);
    float v = smoothstep(0.92, 0.28, length(q));
    col *= mix(1.0, v, uVignette);

    float n = hash12(vUv * vec2(1920.0, 1080.0) + fract(uTime * 7.31) * 913.0) - 0.5;
    col += n * uGrain * (1.0 - 0.5 * luma);

    col *= 1.0 - uFade;
    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
  }
`;function Pv(e,t){return new zn({vertexShader:Av,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1})}var Fv={gpu:{name:`gpu`,msaa:4,pixelRatio:1.5,bloom:!0,bloomScale:.5,shadowSize:2048,softShadows:!0,minScale:.6,slowMs:70},software:{name:`software`,msaa:0,pixelRatio:1,bloom:!0,bloomScale:.25,shadowSize:1024,softShadows:!1,minScale:.6,slowMs:120}},Iv=class{renderer;tier;bloom={strength:.5,radius:1,threshold:1.6};exposure=1;uniforms={uTime:{value:0},uAspect:{value:2.39},uFade:{value:0},uGrain:{value:.035},uVignette:{value:.55},uSat:{value:1},uTint:{value:new j(1,1,1)},uScope:{value:0},uScopeR:{value:.46},uReticle:{value:1},uFlash:{value:0}};sceneTarget;levels=[];bright;blur;grade;quad;scale=1;basePixelRatio=1;width=2;height=2;constructor(e,t){this.renderer=e,this.tier=t,e.outputColorSpace=b,e.toneMapping=0,e.shadowMap.enabled=!0,e.shadowMap.type=t.softShadows?2:0,this.sceneTarget=new je(2,2,{type:l,samples:t.msaa,depthBuffer:!0});for(let e=0;e<4;e++)this.levels.push(new je(2,2,{type:l,depthBuffer:!1}));this.bright=Pv(jv,{tMap:{value:null},uTexel:{value:new A},uThreshold:{value:0},uClamp:{value:8}}),this.blur=Pv(Mv,{tMap:{value:null},uDir:{value:new A}}),this.grade=Pv(Nv,{tScene:{value:this.sceneTarget.texture},tBloomA:{value:this.levels[0].texture},tBloomB:{value:this.levels[2].texture},uBloom:{value:0},uExposure:{value:1},...this.uniforms}),this.quad=new L(Ov,this.grade),this.quad.frustumCulled=!1}setScale(e){e!==this.scale&&(this.scale=e,this.apply())}getScale(){return this.scale}setPixelRatio(e){this.basePixelRatio=e,this.apply()}setSize(e,t){this.width=e,this.height=t,this.apply()}apply(){let e=this.basePixelRatio*this.scale,t=Math.max(2,Math.round(this.width*e)),n=Math.max(2,Math.round(this.height*e));this.renderer.setPixelRatio(e),this.renderer.setSize(this.width,this.height,!1),this.sceneTarget.setSize(t,n);let r=Math.max(2,Math.round(t*this.tier.bloomScale)),i=Math.max(2,Math.round(n*this.tier.bloomScale)),a=Math.max(2,Math.round(r/2)),o=Math.max(2,Math.round(i/2));this.levels[0].setSize(r,i),this.levels[1].setSize(r,i),this.levels[2].setSize(a,o),this.levels[3].setSize(a,o),this.uniforms.uAspect.value=this.width/Math.max(1,this.height)}draw(e,t){this.quad.material=e,this.renderer.setRenderTarget(t),this.renderer.render(this.quad,kv)}render(e,t){let n=this.renderer;n.setRenderTarget(this.sceneTarget),n.render(e,t);let[r,i,a,o]=this.levels,s=this.bright.uniforms,c=this.blur.uniforms,l=this.tier.bloom&&this.bloom.strength>.001;l&&(s.tMap.value=this.sceneTarget.texture,s.uTexel.value.set(1/this.sceneTarget.width,1/this.sceneTarget.height),s.uThreshold.value=this.bloom.threshold,s.uClamp.value=8,this.draw(this.bright,r),c.tMap.value=r.texture,c.uDir.value.set(this.bloom.radius/r.width,0),this.draw(this.blur,i),c.tMap.value=i.texture,c.uDir.value.set(0,this.bloom.radius/r.height),this.draw(this.blur,r),s.tMap.value=r.texture,s.uTexel.value.set(1/r.width,1/r.height),s.uThreshold.value=0,s.uClamp.value=64,this.draw(this.bright,a),c.tMap.value=a.texture,c.uDir.value.set(this.bloom.radius/a.width,0),this.draw(this.blur,o),c.tMap.value=o.texture,c.uDir.value.set(0,this.bloom.radius/a.height),this.draw(this.blur,a));let u=this.grade.uniforms;u.uBloom.value=l?this.bloom.strength:0,u.uExposure.value=this.exposure,this.draw(this.grade,null)}dispose(){this.sceneTarget.dispose();for(let e of this.levels)e.dispose();this.bright.dispose(),this.blur.dispose(),this.grade.dispose()}},Lv=document.querySelector(`#stage`),Rv=document.querySelector(`#frame`),zv=document.querySelector(`#titles`),Bv={},Vv=performance.now(),Hv=e=>{let t=performance.now();Bv[e]=Math.round(t-Vv),Vv=t},Uv=new Ks({antialias:!1,powerPreference:`high-performance`}),Wv=Uv.getContext(),Gv=Wv.getExtension(`WEBGL_debug_renderer_info`),Kv=Gv?String(Wv.getParameter(Gv.UNMASKED_RENDERER_WEBGL)):``,qv=/swiftshader|llvmpipe|software|basic render/i.test(Kv)?Fv.software:Fv.gpu,Jv=new er,Yv=new Wn(40,2.39,.1,200),Xv=new Iv(Uv,qv),Zv={scene:Jv,camera:Yv,post:Xv,tier:qv,sets:{},builders:Tv,time:0};Hv(`renderer`);var Qv=-1,$v=0,ey=!1,ty=e=>ey?Qv:requestAnimationFrame(t=>{let n=t-$v;if($v>0&&n>250&&n<2e3){ey=!0;let n=$v;for(;t-n>250;)n+=250,e(n);ey=!1}$v=t,e(t)}),ny=e=>{e!==Qv&&cancelAnimationFrame(e)},ry=new nc({duration:340,context:Zv,shots:Ev(),cues:[...tc(Vd,340),...p_],requestFrame:ty,cancelFrame:ny}),iy={domElement:Uv.domElement,setSize:(e,t)=>Xv.setSize(e,t),setPixelRatio:e=>Xv.setPixelRatio(e),render:(e,t)=>{ey||(Xv.render(e,t),ly&&(ly=!1,Wv.readPixels(0,0,1,1,Wv.RGBA,Wv.UNSIGNED_BYTE,uy)))},dispose:()=>Xv.dispose()},ay=Dv(zv),oy=0,sy=16,cy=0,ly=!1;ry.addTypedEventListener(`frame`,e=>{let t=e.detail.time;ly=e.detail.reason===`seek`||e.detail.reason===`init`,Zv.time=t,Xv.uniforms.uTime.value=t,ay(t);let n=performance.now();ry.isPlaying&&oy>0&&!ey&&(sy=sy*.9+(n-oy)*.1,n>cy&&(sy>qv.slowMs&&Xv.getScale()>qv.minScale?(Xv.setScale(Math.max(qv.minScale,Xv.getScale()-.2)),cy=n+1500):sy<qv.slowMs*.3&&Xv.getScale()<1&&(Xv.setScale(Math.min(1,Xv.getScale()+.2)),cy=n+4e3))),oy=n}),ry.addTypedEventListener(`statechange`,e=>{e.detail.state===`playing`&&($v=0)});var uy=new Uint8Array(4),dy=e=>{let t=performance.now(),n=e in Zv.sets,r=au(Zv,e);Bv[`build:${e}`]=Math.round(performance.now()-t);let i=n&&r.group.visible,a=[];r.group.traverse(e=>{a.push([e,e.visible,e.frustumCulled]),e.visible=!0,e.frustumCulled=!1}),r.group.visible=!0,Xv.render(Jv,Yv),Wv.readPixels(0,0,1,1,Wv.RGBA,Wv.UNSIGNED_BYTE,uy);for(let[e,t,n]of a)e.visible=t,e.frustumCulled=n;r.group.visible=i,ry.refresh()};new rc({player:ry,renderer:iy,scene:Jv,camera:()=>Yv,container:Lv,maxPixelRatio:qv.pixelRatio}),Hv(`firstFrame`),document.querySelector(`#boot`)?.remove();var fy=new Ys(ry);pl(fy),oc({player:ry,audio:fy,container:Rv}),ry.refresh();var py=!1,my=Object.keys(Tv),hy=()=>{let e=my.shift();if(!e){py=!0,Hv(`allSets`);return}dy(e),Hv(`warm:${e}`),setTimeout(hy,30)};setTimeout(hy,60),window.__film={player:ry,audio:fy,post:Xv,ctx:Zv,rendererName:Kv,timings:Bv,isReady:()=>py,sounds:fl,soundCues:p_}})();