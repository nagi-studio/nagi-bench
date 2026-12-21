(function(){var e=1e3,t=1001,n=1002,r=1003,i=1005,a=1006,o=1008,s=1009,c=1014,l=1015,u=1016,d=1023,f=1026,p=1027,m=1028,h=2300,g=2301,_=2302,v=2400,y=2401,b=2402,x=`srgb`,S=`srgb-linear`,C=`linear`,w=`srgb`,T=7680,E=2e3,D=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},O=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),k=Math.PI/180,ee=180/Math.PI;function A(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(O[e&255]+O[e>>8&255]+O[e>>16&255]+O[e>>24&255]+`-`+O[t&255]+O[t>>8&255]+`-`+O[t>>16&15|64]+O[t>>24&255]+`-`+O[n&63|128]+O[n>>8&255]+`-`+O[n>>16&255]+O[n>>24&255]+O[r&255]+O[r>>8&255]+O[r>>16&255]+O[r>>24&255]).toLowerCase()}function j(e,t,n){return Math.max(t,Math.min(n,e))}function M(e,t){return(e%t+t)%t}function te(e,t,n){return(1-n)*e+n*t}function ne(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function N(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var P=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=j(this.x,e.x,t.x),this.y=j(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=j(this.x,e,t),this.y=j(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(j(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(j(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},re=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(o===0){e[t+0]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=m;return}if(u!==m||s!==d||c!==f||l!==p){let e=1-o,t=s*d+c*f+l*p+u*m,n=t>=0?1:-1,r=1-t*t;if(r>2**-52){let i=Math.sqrt(r),a=Math.atan2(i,t*n);e=Math.sin(e*a)/i,o=Math.sin(o*a)/i}let i=o*n;if(s=s*e+d*i,c=c*e+f*i,l=l*e+p*i,u=u*e+m*i,e===1-o){let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:console.warn(`THREE.Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(j(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,i=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+i*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=i,this;let s=1-o*o;if(s<=2**-52){let e=1-t;return this._w=e*a+t*this._w,this._x=e*n+t*this._x,this._y=e*r+t*this._y,this._z=e*i+t*this._z,this.normalize(),this}let c=Math.sqrt(s),l=Math.atan2(c,o),u=Math.sin((1-t)*l)/c,d=Math.sin(t*l)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=i*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class e{constructor(t=0,n=0,r=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=r}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ae.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ae.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=j(this.x,e.x,t.x),this.y=j(this.y,e.y,t.y),this.z=j(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=j(this.x,e,t),this.y=j(this.y,e,t),this.z=j(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(j(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ie.copy(this).projectOnVector(e),this.sub(ie)}reflect(e){return this.sub(ie.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(j(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ie=new F,ae=new re,I=class e{constructor(t,n,r,i,a,o,s,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(oe.makeScale(e,t)),this}rotate(e){return this.premultiply(oe.makeRotation(-e)),this}translate(e,t){return this.premultiply(oe.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},oe=new I;function se(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function ce(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function le(){let e=ce(`canvas`);return e.style.display=`block`,e}var ue={};function de(e){e in ue||(ue[e]=!0,console.warn(e))}function fe(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var pe=new I().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),me=new I().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function he(){let e={enabled:!0,workingColorSpace:S,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n?e:(this.spaces[t].transfer===`srgb`&&(e.r=ge(e.r),e.g=ge(e.g),e.b=ge(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=_e(e.r),e.g=_e(e.g),e.b=_e(e.b)),e)},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?C:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return de(`THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return de(`THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[S]:{primaries:t,whitePoint:r,transfer:C,toXYZ:pe,fromXYZ:me,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:x},outputColorSpaceConfig:{drawingBufferColorSpace:x}},[x]:{primaries:t,whitePoint:r,transfer:w,toXYZ:pe,fromXYZ:me,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:x}}}),e}var L=he();function ge(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function _e(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ve,ye=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ve===void 0&&(ve=ce(`canvas`)),ve.width=e.width,ve.height=e.height;let t=ve.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ve}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ce(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ge(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ge(t[e]/255)*255):t[e]=ge(t[e]);return{data:t,width:e.width,height:e.height}}return console.warn(`THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},be=0,R=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:be++}),this.uuid=A(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(xe(r[t].image)):e.push(xe(r[t]))}else e=xe(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function xe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ye.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn(`THREE.Texture: Unable to serialize Texture.`),{})}var Se=0,Ce=new F,z=class r extends D{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,c=t,l=a,u=o,f=d,p=s,m=r.DEFAULT_ANISOTROPY,h=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Se++}),this.uuid=A(),this.name=``,this.source=new R(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=c,this.magFilter=l,this.minFilter=u,this.anisotropy=m,this.format=f,this.internalFormat=null,this.type=p,this.offset=new P(0,0),this.repeat=new P(1,1),this.center=new P(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new I,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ce).x}get height(){return this.source.getSize(Ce).y}get depth(){return this.source.getSize(Ce).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};z.DEFAULT_IMAGE=null,z.DEFAULT_MAPPING=300,z.DEFAULT_ANISOTROPY=1;var B=class e{constructor(t=0,n=0,r=0,i=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=j(this.x,e.x,t.x),this.y=j(this.y,e.y,t.y),this.z=j(this.z,e.z,t.z),this.w=j(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=j(this.x,e,t),this.y=j(this.y,e,t),this.z=j(this.z,e,t),this.w=j(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(j(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},we=class extends D{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:a,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new B(0,0,e,t),this.scissorTest=!1,this.viewport=new B(0,0,e,t);let r=new z({width:e,height:t,depth:n.depth});this.textures=[];let i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:a,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new R(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:`dispose`})}},Te=class extends we{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},V=class extends z{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},H=class extends z{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ee=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Oe.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Oe.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Oe.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Oe):Oe.fromBufferAttribute(r,t),Oe.applyMatrix4(e.matrixWorld),this.expandByPoint(Oe);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ke.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ke.copy(e.boundingBox)),ke.applyMatrix4(e.matrixWorld),this.union(ke)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Oe),Oe.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ie),Le.subVectors(this.max,Ie),Ae.subVectors(e.a,Ie),je.subVectors(e.b,Ie),Me.subVectors(e.c,Ie),Ne.subVectors(je,Ae),Pe.subVectors(Me,je),Fe.subVectors(Ae,Me);let t=[0,-Ne.z,Ne.y,0,-Pe.z,Pe.y,0,-Fe.z,Fe.y,Ne.z,0,-Ne.x,Pe.z,0,-Pe.x,Fe.z,0,-Fe.x,-Ne.y,Ne.x,0,-Pe.y,Pe.x,0,-Fe.y,Fe.x,0];return!Be(t,Ae,je,Me,Le)||(t=[1,0,0,0,1,0,0,0,1],!Be(t,Ae,je,Me,Le))?!1:(Re.crossVectors(Ne,Pe),t=[Re.x,Re.y,Re.z],Be(t,Ae,je,Me,Le))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Oe).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Oe).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(De[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),De[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),De[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),De[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),De[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),De[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),De[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),De[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(De),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},De=[new F,new F,new F,new F,new F,new F,new F,new F],Oe=new F,ke=new Ee,Ae=new F,je=new F,Me=new F,Ne=new F,Pe=new F,Fe=new F,Ie=new F,Le=new F,Re=new F,ze=new F;function Be(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ze.fromArray(e,a);let o=i.x*Math.abs(ze.x)+i.y*Math.abs(ze.y)+i.z*Math.abs(ze.z),s=t.dot(ze),c=n.dot(ze),l=r.dot(ze);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Ve=new Ee,He=new F,Ue=new F,We=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Ve.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;He.subVectors(e,this.center);let t=He.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(He,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ue.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(He.copy(e.center).add(Ue)),this.expandByPoint(He.copy(e.center).sub(Ue))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ge=new F,Ke=new F,qe=new F,Je=new F,Ye=new F,Xe=new F,Ze=new F,Qe=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ge)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ge.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ge.copy(this.origin).addScaledVector(this.direction,t),Ge.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ke.copy(e).add(t).multiplyScalar(.5),qe.copy(t).sub(e).normalize(),Je.copy(this.origin).sub(Ke);let i=e.distanceTo(t)*.5,a=-this.direction.dot(qe),o=Je.dot(this.direction),s=-Je.dot(qe),c=Je.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0)if(u=a*s-o,d=a*o-s,p=i*l,u>=0)if(d>=-p)if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c);else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ke).addScaledVector(qe,d),f}intersectSphere(e,t){Ge.subVectors(e.center,this.origin);let n=Ge.dot(this.direction),r=Ge.dot(Ge)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ge)!==null}intersectTriangle(e,t,n,r,i){Ye.subVectors(t,e),Xe.subVectors(n,e),Ze.crossVectors(Ye,Xe);let a=this.direction.dot(Ze),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Je.subVectors(this.origin,e);let s=o*this.direction.dot(Xe.crossVectors(Je,Xe));if(s<0)return null;let c=o*this.direction.dot(Ye.cross(Je));if(c<0||s+c>a)return null;let l=-o*Je.dot(Ze);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$e=class e{constructor(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/et.setFromMatrixColumn(e,0).length(),i=1/et.setFromMatrixColumn(e,1).length(),a=1/et.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nt,e,rt)}lookAt(e,t,n){let r=this.elements;return ot.subVectors(e,t),ot.lengthSq()===0&&(ot.z=1),ot.normalize(),it.crossVectors(n,ot),it.lengthSq()===0&&(Math.abs(n.z)===1?ot.x+=1e-4:ot.z+=1e-4,ot.normalize(),it.crossVectors(n,ot)),it.normalize(),at.crossVectors(ot,it),r[0]=it.x,r[4]=at.x,r[8]=ot.x,r[1]=it.y,r[5]=at.y,r[9]=ot.y,r[2]=it.z,r[6]=at.z,r[10]=ot.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],ee=r[6],A=r[10],j=r[14],M=r[3],te=r[7],ne=r[11],N=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*ee+c*te,i[8]=a*C+o*D+s*A+c*ne,i[12]=a*w+o*O+s*j+c*N,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*ee+f*te,i[9]=l*C+u*D+d*A+f*ne,i[13]=l*w+u*O+d*j+f*N,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*ee+g*te,i[10]=p*C+m*D+h*A+g*ne,i[14]=p*w+m*O+h*j+g*N,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*ee+b*te,i[11]=_*C+v*D+y*A+b*ne,i[15]=_*w+v*O+y*j+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15];return p*(+i*s*u-r*c*u-i*o*d+n*c*d+r*o*f-n*s*f)+m*(+t*s*f-t*c*d+i*a*d-r*a*f+r*c*l-i*s*l)+h*(+t*c*u-t*o*f-i*a*u+n*a*f+i*o*l-n*c*l)+g*(-r*o*l-t*s*u+t*o*d+r*a*u-n*a*d+n*s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=u*h*c-m*d*c+m*s*f-o*h*f-u*s*g+o*d*g,v=p*d*c-l*h*c-p*s*f+a*h*f+l*s*g-a*d*g,y=l*m*c-p*u*c+p*o*f-a*m*f-l*o*g+a*u*g,b=p*u*s-l*m*s-p*o*d+a*m*d+l*o*h-a*u*h,x=t*_+n*v+r*y+i*b;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=_*S,e[1]=(m*d*i-u*h*i-m*r*f+n*h*f+u*r*g-n*d*g)*S,e[2]=(o*h*i-m*s*i+m*r*c-n*h*c-o*r*g+n*s*g)*S,e[3]=(u*s*i-o*d*i-u*r*c+n*d*c+o*r*f-n*s*f)*S,e[4]=v*S,e[5]=(l*h*i-p*d*i+p*r*f-t*h*f-l*r*g+t*d*g)*S,e[6]=(p*s*i-a*h*i-p*r*c+t*h*c+a*r*g-t*s*g)*S,e[7]=(a*d*i-l*s*i+l*r*c-t*d*c-a*r*f+t*s*f)*S,e[8]=y*S,e[9]=(p*u*i-l*m*i-p*n*f+t*m*f+l*n*g-t*u*g)*S,e[10]=(a*m*i-p*o*i+p*n*c-t*m*c-a*n*g+t*o*g)*S,e[11]=(l*o*i-a*u*i-l*n*c+t*u*c+a*n*f-t*o*f)*S,e[12]=b*S,e[13]=(l*m*r-p*u*r+p*n*d-t*m*d-l*n*h+t*u*h)*S,e[14]=(p*o*r-a*m*r-p*n*s+t*m*s+a*n*h-t*o*h)*S,e[15]=(a*u*r-l*o*r+l*n*s-t*u*s-a*n*d+t*o*d)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,i=et.set(r[0],r[1],r[2]).length(),a=et.set(r[4],r[5],r[6]).length(),o=et.set(r[8],r[9],r[10]).length();this.determinant()<0&&(i=-i),e.x=r[12],e.y=r[13],e.z=r[14],tt.copy(this);let s=1/i,c=1/a,l=1/o;return tt.elements[0]*=s,tt.elements[1]*=s,tt.elements[2]*=s,tt.elements[4]*=c,tt.elements[5]*=c,tt.elements[6]*=c,tt.elements[8]*=l,tt.elements[9]*=l,tt.elements[10]*=l,t.setFromRotationMatrix(tt),n.x=i,n.y=a,n.z=o,this}makePerspective(e,t,n,r,i,a,o=E,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=E,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},et=new F,tt=new $e,nt=new F(0,0,0),rt=new F(1,1,1),it=new F,at=new F,ot=new F,st=new $e,ct=new re,lt=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(j(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-j(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(j(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-j(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(j(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-j(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn(`THREE.Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return st.makeRotationFromQuaternion(e),this.setFromRotationMatrix(st,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ct.setFromEuler(this),this.setFromQuaternion(ct,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};lt.DEFAULT_ORDER=`XYZ`;var ut=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&(1<<e|0))}},dt=0,ft=new F,pt=new re,mt=new $e,ht=new F,gt=new F,_t=new F,vt=new re,yt=new F(1,0,0),bt=new F(0,1,0),xt=new F(0,0,1),St={type:`added`},Ct={type:`removed`},wt={type:`childadded`,child:null},Tt={type:`childremoved`,child:null},Et=class e extends D{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dt++}),this.uuid=A(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new F,n=new lt,r=new re,i=new F(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new $e},normalMatrix:{value:new I}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ut,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pt.setFromAxisAngle(e,t),this.quaternion.multiply(pt),this}rotateOnWorldAxis(e,t){return pt.setFromAxisAngle(e,t),this.quaternion.premultiply(pt),this}rotateX(e){return this.rotateOnAxis(yt,e)}rotateY(e){return this.rotateOnAxis(bt,e)}rotateZ(e){return this.rotateOnAxis(xt,e)}translateOnAxis(e,t){return ft.copy(e).applyQuaternion(this.quaternion),this.position.add(ft.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yt,e)}translateY(e){return this.translateOnAxis(bt,e)}translateZ(e){return this.translateOnAxis(xt,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mt.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ht.copy(e):ht.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),gt.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mt.lookAt(gt,ht,this.up):mt.lookAt(ht,gt,this.up),this.quaternion.setFromRotationMatrix(mt),r&&(mt.extractRotation(r.matrixWorld),pt.setFromRotationMatrix(mt),this.quaternion.premultiply(pt.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(console.error(`THREE.Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(St),wt.child=e,this.dispatchEvent(wt),wt.child=null):console.error(`THREE.Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ct),Tt.child=e,this.dispatchEvent(Tt),Tt.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mt.multiply(e.parent.matrixWorld)),e.applyMatrix4(mt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(St),wt.child=e,this.dispatchEvent(wt),wt.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gt,e,_t),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gt,vt,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++)e[t].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material);if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};Et.DEFAULT_UP=new F(0,1,0),Et.DEFAULT_MATRIX_AUTO_UPDATE=!0,Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dt=new F,Ot=new F,kt=new F,At=new F,jt=new F,Mt=new F,Nt=new F,Pt=new F,Ft=new F,It=new F,Lt=new B,Rt=new B,zt=new B,Bt=class e{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Dt.subVectors(e,t),r.cross(Dt);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Dt.subVectors(r,t),Ot.subVectors(n,t),kt.subVectors(e,t);let a=Dt.dot(Dt),o=Dt.dot(Ot),s=Dt.dot(kt),c=Ot.dot(Ot),l=Ot.dot(kt),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,At)!==null&&At.x>=0&&At.y>=0&&At.x+At.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,At)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,At.x),s.addScaledVector(a,At.y),s.addScaledVector(o,At.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Lt.setScalar(0),Rt.setScalar(0),zt.setScalar(0),Lt.fromBufferAttribute(e,t),Rt.fromBufferAttribute(e,n),zt.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Lt,i.x),a.addScaledVector(Rt,i.y),a.addScaledVector(zt,i.z),a}static isFrontFacing(e,t,n,r){return Dt.subVectors(n,t),Ot.subVectors(e,t),Dt.cross(Ot).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Dt.subVectors(this.c,this.b),Ot.subVectors(this.a,this.b),Dt.cross(Ot).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;jt.subVectors(r,n),Mt.subVectors(i,n),Pt.subVectors(e,n);let s=jt.dot(Pt),c=Mt.dot(Pt);if(s<=0&&c<=0)return t.copy(n);Ft.subVectors(e,r);let l=jt.dot(Ft),u=Mt.dot(Ft);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(jt,a);It.subVectors(e,i);let f=jt.dot(It),p=Mt.dot(It);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Mt,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Nt.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Nt,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(jt,a).addScaledVector(Mt,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vt={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ht={h:0,s:0,l:0},Ut={h:0,s:0,l:0};function Wt(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var U=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=x){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,L.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=L.workingColorSpace){return this.r=e,this.g=t,this.b=n,L.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=L.workingColorSpace){if(e=M(e,1),t=j(t,0,1),n=j(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Wt(i,r,e+1/3),this.g=Wt(i,r,e),this.b=Wt(i,r,e-1/3)}return L.colorSpaceToWorking(this,r),this}setStyle(e,t=x){function n(t){t!==void 0&&parseFloat(t)<1&&console.warn(`THREE.Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:console.warn(`THREE.Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);console.warn(`THREE.Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=x){let n=Vt[e.toLowerCase()];return n===void 0?console.warn(`THREE.Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ge(e.r),this.g=ge(e.g),this.b=ge(e.b),this}copyLinearToSRGB(e){return this.r=_e(e.r),this.g=_e(e.g),this.b=_e(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=x){return L.workingToColorSpace(Gt.copy(this),e),Math.round(j(Gt.r*255,0,255))*65536+Math.round(j(Gt.g*255,0,255))*256+Math.round(j(Gt.b*255,0,255))}getHexString(e=x){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=L.workingColorSpace){L.workingToColorSpace(Gt.copy(this),t);let n=Gt.r,r=Gt.g,i=Gt.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=L.workingColorSpace){return L.workingToColorSpace(Gt.copy(this),t),e.r=Gt.r,e.g=Gt.g,e.b=Gt.b,e}getStyle(e=x){L.workingToColorSpace(Gt.copy(this),e);let t=Gt.r,n=Gt.g,r=Gt.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Ht),this.setHSL(Ht.h+e,Ht.s+t,Ht.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ht),e.getHSL(Ut);let n=te(Ht.h,Ut.h,t),r=te(Ht.s,Ut.s,t),i=te(Ht.l,Ut.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gt=new U;U.NAMES=Vt;var Kt=0,qt=class extends D{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kt++}),this.uuid=A(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=T,this.stencilZFail=T,this.stencilZPass=T,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Jt=class extends qt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new U(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new lt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Yt=new F,Xt=new P,Zt=0,Qt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zt++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=l,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXY(t,Xt.x,Xt.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ne(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=N(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ne(t,this.array)),t}setX(e,t){return this.normalized&&(t=N(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ne(t,this.array)),t}setY(e,t){return this.normalized&&(t=N(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ne(t,this.array)),t}setZ(e,t){return this.normalized&&(t=N(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ne(t,this.array)),t}setW(e,t){return this.normalized&&(t=N(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=N(t,this.array),n=N(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=N(t,this.array),n=N(n,this.array),r=N(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=N(t,this.array),n=N(n,this.array),r=N(r,this.array),i=N(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}},$t=class extends Qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},en=class extends Qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},tn=class extends Qt{constructor(e,t,n){super(new Float32Array(e),t,n)}},nn=0,rn=new $e,an=new Et,on=new F,sn=new Ee,cn=new Ee,ln=new F,un=class e extends D{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nn++}),this.uuid=A(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(se(e)?en:$t)(e,1):e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new I().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return rn.makeRotationFromQuaternion(e),this.applyMatrix4(rn),this}rotateX(e){return rn.makeRotationX(e),this.applyMatrix4(rn),this}rotateY(e){return rn.makeRotationY(e),this.applyMatrix4(rn),this}rotateZ(e){return rn.makeRotationZ(e),this.applyMatrix4(rn),this}translate(e,t,n){return rn.makeTranslation(e,t,n),this.applyMatrix4(rn),this}scale(e,t,n){return rn.makeScale(e,t,n),this.applyMatrix4(rn),this}lookAt(e){return an.lookAt(e),an.updateMatrix(),this.applyMatrix4(an.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(on).negate(),this.translate(on.x,on.y,on.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new tn(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&console.warn(`THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ee);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error(`THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];sn.setFromBufferAttribute(n),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error(`THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new We);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error(`THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(sn.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];cn.setFromBufferAttribute(n),this.morphTargetsRelative?(ln.addVectors(sn.min,cn.min),sn.expandByPoint(ln),ln.addVectors(sn.max,cn.max),sn.expandByPoint(ln)):(sn.expandByPoint(cn.min),sn.expandByPoint(cn.max))}sn.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ln.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ln));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ln.fromBufferAttribute(a,t),o&&(on.fromBufferAttribute(e,t),ln.add(on)),r=Math.max(r,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error(`THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new Qt(new Float32Array(4*n.count),4));let a=this.getAttribute(`tangent`),o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new F,s[e]=new F;let c=new F,l=new F,u=new F,d=new P,f=new P,p=new P,m=new F,h=new F;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new F,y=new F,b=new F,x=new F;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new Qt(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new F,i=new F,a=new F,o=new F,s=new F,c=new F,l=new F,u=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Qt(a,r,i)}if(this.index===null)return console.warn(`THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},dn=new $e,fn=new Qe,pn=new We,mn=new F,hn=new F,gn=new F,_n=new F,vn=new F,yn=new F,bn=new F,xn=new F,W=class extends Et{constructor(e=new un,t=new Jt){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){yn.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(vn.fromBufferAttribute(s,e),a?yn.addScaledVector(vn,r):yn.addScaledVector(vn.sub(t),r))}t.add(yn)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pn.copy(n.boundingSphere),pn.applyMatrix4(i),fn.copy(e.ray).recast(e.near),!(pn.containsPoint(fn.origin)===!1&&(fn.intersectSphere(pn,mn)===null||fn.origin.distanceToSquared(mn)>(e.far-e.near)**2))&&(dn.copy(i).invert(),fn.copy(e.ray).applyMatrix4(dn),(n.boundingBox===null||fn.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,fn)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null)if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Cn(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Cn(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}else if(s!==void 0)if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Cn(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Cn(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}};function Sn(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;xn.copy(s),xn.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(xn);return l<n.near||l>n.far?null:{distance:l,point:xn.clone(),object:e}}function Cn(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,hn),e.getVertexPosition(c,gn),e.getVertexPosition(l,_n);let u=Sn(e,t,n,r,hn,gn,_n,bn);if(u){let e=new F;Bt.getBarycoord(bn,hn,gn,_n,e),i&&(u.uv=Bt.getInterpolatedAttribute(i,s,c,l,e,new P)),a&&(u.uv1=Bt.getInterpolatedAttribute(a,s,c,l,e,new P)),o&&(u.normal=Bt.getInterpolatedAttribute(o,s,c,l,e,new F),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new F,materialIndex:0};Bt.getNormal(hn,gn,_n,t.normal),u.face=t,u.barycoord=e}return u}var wn=class e extends un{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new tn(c,3)),this.setAttribute(`normal`,new tn(l,3)),this.setAttribute(`uv`,new tn(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new F;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Tn(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone():Array.isArray(i)?t[n][r]=i.slice():t[n][r]=i}}return t}function En(e){let t={};for(let n=0;n<e.length;n++){let r=Tn(e[n]);for(let e in r)t[e]=r[e]}return t}function Dn(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function On(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:L.workingColorSpace}var kn={clone:Tn,merge:En},An=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jn=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mn=class extends qt{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=An,this.fragmentShader=jn,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Tn(e.uniforms),this.uniformsGroups=Dn(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Nn=class extends Et{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=E,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Pn=new F,Fn=new P,In=new P,Ln=class extends Nn{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ee*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(k*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ee*2*Math.atan(Math.tan(k*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Pn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pn.x,Pn.y).multiplyScalar(-e/Pn.z),Pn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pn.x,Pn.y).multiplyScalar(-e/Pn.z)}getViewSize(e,t){return this.getViewBounds(e,Fn,In),t.subVectors(In,Fn)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(k*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Rn=-90,zn=1,Bn=class extends Et{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ln(Rn,zn,e,t);r.layers=this.layers,this.add(r);let i=new Ln(Rn,zn,e,t);i.layers=this.layers,this.add(i);let a=new Ln(Rn,zn,e,t);a.layers=this.layers,this.add(a);let o=new Ln(Rn,zn,e,t);o.layers=this.layers,this.add(o);let s=new Ln(Rn,zn,e,t);s.layers=this.layers,this.add(s);let c=new Ln(Rn,zn,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,i),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,s),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Vn=class extends z{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Hn=class extends Te{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Vn(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new wn(5,5,5),i=new Mn({name:`CubemapFromEquirect`,uniforms:Tn(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let o=new W(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=a),new Bn(1,10,this).update(e,o),t.minFilter=s,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Un=class extends Et{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Wn={type:`move`},Gn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Wn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Un;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Kn=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new U(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},qn=class extends Et{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new lt,this.environmentIntensity=1,this.environmentRotation=new lt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Jn=class extends z{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Yn=class extends Qt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Xn=new $e,Zn=new $e,Qn=[],$n=new Ee,er=new $e,tr=new W,nr=new We,rr=class extends W{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Yn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,er)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ee),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xn),$n.copy(e.boundingBox).applyMatrix4(Xn),this.boundingBox.union($n)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new We),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xn),nr.copy(e.boundingSphere).applyMatrix4(Xn),this.boundingSphere.union(nr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(tr.geometry=this.geometry,tr.material=this.material,tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nr.copy(this.boundingSphere),nr.applyMatrix4(n),e.ray.intersectsSphere(nr)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Xn),Zn.multiplyMatrices(n,Xn),tr.matrixWorld=Zn,tr.raycast(e,Qn);for(let e=0,n=Qn.length;e<n;e++){let n=Qn[e];n.instanceId=i,n.object=this,t.push(n)}Qn.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Yn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Jn(new Float32Array(r*this.count),r,this.count,m,l));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;i[s]=o,i.set(n,s+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:`dispose`}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ir=new F,ar=new F,or=new I,sr=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ir.subVectors(n,t).cross(ar.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ir),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let i=-(e.start.dot(this.normal)+this.constant)/r;return i<0||i>1?null:t.copy(e.start).addScaledVector(n,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||or.getNormalMatrix(e),r=this.coplanarPoint(ir).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},cr=new We,lr=new P(.5,.5),ur=new F,dr=class{constructor(e=new sr,t=new sr,n=new sr,r=new sr,i=new sr,a=new sr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=E,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cr)}intersectsSprite(e){return cr.center.set(0,0,0),cr.radius=.7071067811865476+lr.distanceTo(e.center),cr.applyMatrix4(e.matrixWorld),this.intersectsSphere(cr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ur.x=r.normal.x>0?e.max.x:e.min.x,ur.y=r.normal.y>0?e.max.y:e.min.y,ur.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ur)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fr=class extends qt{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new U(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pr=new $e,mr=new Qe,hr=new We,gr=new F,_r=class extends Et{constructor(e=new un,t=new fr){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hr.copy(n.boundingSphere),hr.applyMatrix4(r),hr.radius+=i,e.ray.intersectsSphere(hr)===!1)return;pr.copy(r).invert(),mr.copy(e.ray).applyMatrix4(pr);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);gr.fromBufferAttribute(l,n),vr(gr,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)gr.fromBufferAttribute(l,a),vr(gr,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function vr(e,t,n,r,i,a,o){let s=mr.distanceSqToPoint(e);if(s<n){let n=new F;mr.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var yr=class extends z{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},br=class extends z{constructor(e,t,n=c,i,a,o,s=r,l=r,u,d=f,p=1){if(d!==1026&&d!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:p},i,a,o,s,l,d,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new R(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},xr=class extends z{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Sr=class e extends un{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new F,l=new P;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new tn(a,3)),this.setAttribute(`normal`,new tn(o,3)),this.setAttribute(`uv`,new tn(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Cr=class e extends un{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new tn(u,3)),this.setAttribute(`normal`,new tn(d,3)),this.setAttribute(`uv`,new tn(f,2));function _(){let a=new F,_=new F,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new P,m=new F,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wr=class e extends un{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new tn(p,3)),this.setAttribute(`normal`,new tn(m,3)),this.setAttribute(`uv`,new tn(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Tr=class extends qt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new U(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new P(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new lt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Er=class extends qt{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type=`MeshPhongMaterial`,this.color=new U(16777215),this.specular=new U(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new P(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new lt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Dr=class extends qt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new U(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new P(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new lt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Or=class extends qt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},kr=class extends qt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ar(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function jr(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var Mr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},Nr=class extends Mr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:v,endingEnd:v}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case y:i=e,o=2*t-n;break;case b:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case y:a=e,s=2*n-t;break;case b:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Pr=class extends Mr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Fr=class extends Mr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ir=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Ar(t,this.TimeBufferType),this.values=Ar(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ar(e.times,Array),values:Ar(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Pr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Nr(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case h:t=this.InterpolantFactoryMethodDiscrete;break;case g:t=this.InterpolantFactoryMethodLinear;break;case _:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t);return console.warn(`THREE.KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return h;case this.InterpolantFactoryMethodLinear:return g;case this.InterpolantFactoryMethodSmooth:return _}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error(`THREE.KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(console.error(`THREE.KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){console.error(`THREE.KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){console.error(`THREE.KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&jr(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){console.error(`THREE.KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===_,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0]))if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Ir.prototype.ValueTypeName=``,Ir.prototype.TimeBufferType=Float32Array,Ir.prototype.ValueBufferType=Float32Array,Ir.prototype.DefaultInterpolation=g;var Lr=class extends Ir{constructor(e,t,n){super(e,t,n)}};Lr.prototype.ValueTypeName=`bool`,Lr.prototype.ValueBufferType=Array,Lr.prototype.DefaultInterpolation=h,Lr.prototype.InterpolantFactoryMethodLinear=void 0,Lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Rr=class extends Ir{constructor(e,t,n,r){super(e,t,n,r)}};Rr.prototype.ValueTypeName=`color`;var zr=class extends Ir{constructor(e,t,n,r){super(e,t,n,r)}};zr.prototype.ValueTypeName=`number`;var Br=class extends Mr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)re.slerpFlat(i,0,a,c-o,a,c,s);return i}},Vr=class extends Ir{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Br(this.times,this.values,this.getValueSize(),e)}};Vr.prototype.ValueTypeName=`quaternion`,Vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Hr=class extends Ir{constructor(e,t,n){super(e,t,n)}};Hr.prototype.ValueTypeName=`string`,Hr.prototype.ValueBufferType=Array,Hr.prototype.DefaultInterpolation=h,Hr.prototype.InterpolantFactoryMethodLinear=void 0,Hr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ur=class extends Ir{constructor(e,t,n,r){super(e,t,n,r)}};Ur.prototype.ValueTypeName=`vector`;var Wr=class extends Et{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new U(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Gr=class extends Wr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new U(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Kr=new $e,qr=new F,Jr=new F,Yr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new P(512,512),this.mapType=s,this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dr,this._frameExtents=new P(1,1),this._viewportCount=1,this._viewports=[new B(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;qr.setFromMatrixPosition(e.matrixWorld),t.position.copy(qr),Jr.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Jr),t.updateMatrixWorld(),Kr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kr,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Kr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Xr=class extends Yr{constructor(){super(new Ln(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ee*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Zr=class extends Wr{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new Xr}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Qr=new $e,$r=new F,ei=new F,ti=class extends Yr{constructor(){super(new Ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new P(4,2),this._viewportCount=6,this._viewports=[new B(2,1,1,1),new B(0,1,1,1),new B(3,1,1,1),new B(1,1,1,1),new B(3,0,1,1),new B(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,i=e.distance||n.far;i!==n.far&&(n.far=i,n.updateProjectionMatrix()),$r.setFromMatrixPosition(e.matrixWorld),n.position.copy($r),ei.copy(n.position),ei.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ei),n.updateMatrixWorld(),r.makeTranslation(-$r.x,-$r.y,-$r.z),Qr.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qr,n.coordinateSystem,n.reversedDepth)}},ni=class extends Wr{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new ti}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ri=class extends Nn{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ii=class extends Yr{constructor(){super(new ri(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ai=class extends Wr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new ii}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},oi=class extends Ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},si=`\\[\\]\\.:\\/`,ci=RegExp(`[\\[\\]\\.:\\/]`,`g`),li=`[^\\[\\]\\.:\\/]`,ui=`[^`+si.replace(`\\.`,``)+`]`,di=`((?:WC+[\\/:])*)`.replace(`WC`,li),fi=`(WCOD+)?`.replace(`WCOD`,ui),pi=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,li),mi=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,li),hi=RegExp(`^`+di+fi+pi+mi+`$`),gi=[`material`,`materials`,`bones`,`map`],_i=class{constructor(e,t,n){let r=n||vi.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vi=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ci,``)}static parseTrackName(e){let t=hi.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);gi.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn(`THREE.PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){console.error(`THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){console.error(`THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){console.error(`THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error(`THREE.PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){console.error(`THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;console.error(`THREE.PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vi.Composite=_i,vi.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},vi.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},vi.prototype.GetterByBindingType=[vi.prototype._getValue_direct,vi.prototype._getValue_array,vi.prototype._getValue_arrayElement,vi.prototype._getValue_toArray],vi.prototype.SetterByBindingTypeAndVersioning=[[vi.prototype._setValue_direct,vi.prototype._setValue_direct_setNeedsUpdate,vi.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vi.prototype._setValue_array,vi.prototype._setValue_array_setNeedsUpdate,vi.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vi.prototype._setValue_arrayElement,vi.prototype._setValue_arrayElement_setNeedsUpdate,vi.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vi.prototype._setValue_fromArray,vi.prototype._setValue_fromArray_setNeedsUpdate,vi.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function yi(e,t,n,r){let i=bi(r);switch(n){case 1021:return e*t;case m:return e*t/i.components*i.byteLength;case 1029:return e*t/i.components*i.byteLength;case 1030:return e*t*2/i.components*i.byteLength;case 1031:return e*t*2/i.components*i.byteLength;case 1022:return e*t*3/i.components*i.byteLength;case d:return e*t*4/i.components*i.byteLength;case 1033:return e*t*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function bi(e){switch(e){case s:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case u:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case c:case 1013:case l:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`180`}})),typeof window<`u`&&(window.__THREE__?console.warn(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`180`);function xi(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Si(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var G={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},K={common:{diffuse:{value:new U(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new I},alphaMap:{value:null},alphaMapTransform:{value:new I},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new I}},envmap:{envMap:{value:null},envMapRotation:{value:new I},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new I}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new I}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new I},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new I},normalScale:{value:new P(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new I},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new I}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new I}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new I}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new U(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new I},alphaTest:{value:0},uvTransform:{value:new I}},sprite:{diffuse:{value:new U(16777215)},opacity:{value:1},center:{value:new P(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new I},alphaMap:{value:null},alphaMapTransform:{value:new I},alphaTest:{value:0}}},Ci={basic:{uniforms:En([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:G.meshbasic_vert,fragmentShader:G.meshbasic_frag},lambert:{uniforms:En([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new U(0)}}]),vertexShader:G.meshlambert_vert,fragmentShader:G.meshlambert_frag},phong:{uniforms:En([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30}}]),vertexShader:G.meshphong_vert,fragmentShader:G.meshphong_frag},standard:{uniforms:En([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag},toon:{uniforms:En([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new U(0)}}]),vertexShader:G.meshtoon_vert,fragmentShader:G.meshtoon_frag},matcap:{uniforms:En([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:G.meshmatcap_vert,fragmentShader:G.meshmatcap_frag},points:{uniforms:En([K.points,K.fog]),vertexShader:G.points_vert,fragmentShader:G.points_frag},dashed:{uniforms:En([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:G.linedashed_vert,fragmentShader:G.linedashed_frag},depth:{uniforms:En([K.common,K.displacementmap]),vertexShader:G.depth_vert,fragmentShader:G.depth_frag},normal:{uniforms:En([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:G.meshnormal_vert,fragmentShader:G.meshnormal_frag},sprite:{uniforms:En([K.sprite,K.fog]),vertexShader:G.sprite_vert,fragmentShader:G.sprite_frag},background:{uniforms:{uvTransform:{value:new I},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:G.background_vert,fragmentShader:G.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new I}},vertexShader:G.backgroundCube_vert,fragmentShader:G.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:G.cube_vert,fragmentShader:G.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:G.equirect_vert,fragmentShader:G.equirect_frag},distanceRGBA:{uniforms:En([K.common,K.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:G.distanceRGBA_vert,fragmentShader:G.distanceRGBA_frag},shadow:{uniforms:En([K.lights,K.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:G.shadow_vert,fragmentShader:G.shadow_frag}};Ci.physical={uniforms:En([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new I},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new I},clearcoatNormalScale:{value:new P(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new I},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new I},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new I},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new I},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new I},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new I},transmissionSamplerSize:{value:new P},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new I},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new I},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new I},anisotropyVector:{value:new P},anisotropyMap:{value:null},anisotropyMapTransform:{value:new I}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag};var wi={r:0,b:0,g:0},Ti=new lt,Ei=new $e;function Di(e,t,n,r,i,a,o){let s=new U(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let r=e.isScene===!0?e.background:null;return r&&r.isTexture&&(r=(e.backgroundBlurriness>0?n:t).get(r)),r}function h(t){let n=!1,i=m(t);i===null?_(s,c):i&&i.isColor&&(_(i,1),n=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(t,n){let r=m(n);r&&(r.isCubeTexture||r.mapping===306)?(u===void 0&&(u=new W(new wn(1,1,1),new Mn({name:`BackgroundCubeMaterial`,uniforms:Tn(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Ti.copy(n.backgroundRotation),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,r.isCubeTexture&&r.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),u.material.uniforms.envMap.value=r,u.material.uniforms.flipEnvMap.value=r.isCubeTexture&&r.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Ei.makeRotationFromEuler(Ti)),u.material.toneMapped=L.getTransfer(r.colorSpace)!==w,(d!==r||f!==r.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):r&&r.isTexture&&(l===void 0&&(l=new W(new wr(2,2),new Mn({name:`BackgroundMaterial`,uniforms:Tn(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=r,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=L.getTransfer(r.colorSpace)!==w,r.matrixAutoUpdate===!0&&r.updateMatrix(),l.material.uniforms.uvTransform.value.copy(r.matrix),(d!==r||f!==r.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))}function _(t,n){t.getRGB(wi,On(e)),r.buffers.color.setClear(wi.r,wi.g,wi.b,n,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,_(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,_(s,c)},render:h,addToRenderList:g,dispose:v}}function Oi(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n){let i=n.wireframe===!0,a=r[e.id];a===void 0&&(a={},r[e.id]=a);let o=a[t.id];o===void 0&&(o={},a[t.id]=o);let s=o[i];return s===void 0&&(s=f(c()),o[i]=s),s}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){w();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n)u(n[e].object),delete n[e];delete t[e]}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n)u(n[e].object),delete n[e];delete t[e]}delete r[e.id]}function C(e){for(let t in r){let n=r[t];if(n[e.id]===void 0)continue;let i=n[e.id];for(let e in i)u(i[e].object),delete i[e];delete n[e.id]}}function w(){T(),o=!0,a!==i&&(a=i,l(a.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:w,resetDefaultState:T,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function ki(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}function c(e,i,a,s){if(a===0)return;let c=t.get(`WEBGL_multi_draw`);if(c===null)for(let t=0;t<e.length;t++)o(e[t],i[t],s[t]);else{c.multiDrawArraysInstancedWEBGL(r,e,0,i,0,s,0,a);let t=0;for(let e=0;e<a;e++)t+=i[e]*s[e];n.update(t,r,1)}}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s,this.renderMultiDrawInstances=c}function Ai(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(console.warn(`THREE.WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=m>0,S=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,vertexTextures:x,maxSamples:S}}function ji(e){let t=this,n=null,r=0,i=!1,a=!1,o=new sr,s=new I,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}function Mi(e){let t=new WeakMap;function n(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function r(r){if(r&&r.isTexture){let a=r.mapping;if(a===303||a===304)if(t.has(r)){let e=t.get(r).texture;return n(e,r.mapping)}else{let a=r.image;if(a&&a.height>0){let o=new Hn(a.height);return o.fromEquirectangularTexture(e,r),t.set(r,o),r.addEventListener(`dispose`,i),n(o.texture,r.mapping)}return null}}return r}function i(e){let n=e.target;n.removeEventListener(`dispose`,i);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function a(){t=new WeakMap}return{get:r,dispose:a}}var Ni=4,Pi=[.125,.215,.35,.446,.526,.582],Fi=20,Ii=new ri,Li=new U,Ri=null,zi=0,Bi=0,Vi=!1,Hi=(1+Math.sqrt(5))/2,Ui=1/Hi,Wi=[new F(-Hi,Ui,0),new F(Hi,Ui,0),new F(-Ui,0,Hi),new F(Ui,0,Hi),new F(0,Hi,-Ui),new F(0,Hi,Ui),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Gi=new F,Ki=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Gi}=i;Ri=this._renderer.getRenderTarget(),zi=this._renderer.getActiveCubeFace(),Bi=this._renderer.getActiveMipmapLevel(),Vi=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qi(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zi(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ri,zi,Bi),this._renderer.xr.enabled=Vi,e.scissorTest=!1,Yi(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ri=this._renderer.getRenderTarget(),zi=this._renderer.getActiveCubeFace(),Bi=this._renderer.getActiveMipmapLevel(),Vi=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:a,minFilter:a,generateMipmaps:!1,type:u,format:d,colorSpace:S,depthBuffer:!1},r=Ji(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ji(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=qi(r)),this._blurMaterial=Xi(r,e,t)}return r}_compileMaterial(e){let t=new W(this._lodPlanes[0],e);this._renderer.compile(t,Ii)}_sceneToCubeUV(e,t,n,r,i){let a=new Ln(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(Li),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null));let d=new Jt({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1}),f=new W(new wn,d),p=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,p=!0):(d.color.copy(Li),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;Yi(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(f,a),c.render(e,a)}f.geometry.dispose(),f.material.dispose(),c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qi()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zi());let i=r?this._cubemapMaterial:this._equirectMaterial,a=new W(this._lodPlanes[0],i),o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;Yi(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,Ii)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let t=1;t<r;t++){let n=Math.sqrt(this._sigmas[t]*this._sigmas[t]-this._sigmas[t-1]*this._sigmas[t-1]),i=Wi[(r-t-1)%Wi.length];this._blur(e,t-1,t,n,i)}t.autoClear=n}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&console.error(`blur direction must be either latitudinal or longitudinal!`);let l=new W(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):Fi;m>Fi&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Fi}`);let h=[],g=0;for(let e=0;e<Fi;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];Yi(t,3*v*(r>_-Ni?r-_+Ni:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,Ii)}};function qi(e){let t=[],n=[],r=[],i=e,a=e-Ni+1+Pi.length;for(let o=0;o<a;o++){let a=2**i;n.push(a);let s=1/a;o>e-Ni?s=Pi[o-e+Ni-1]:o===0&&(s=0),r.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new un;h.setAttribute(`position`,new Qt(f,3)),h.setAttribute(`uv`,new Qt(p,2)),h.setAttribute(`faceIndex`,new Qt(m,1)),t.push(h),i>Ni&&i--}return{lodPlanes:t,sizeLods:n,sigmas:r}}function Ji(e,t,n){let r=new Te(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function Yi(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function Xi(e,t,n){let r=new Float32Array(Fi),i=new F(0,1,0);return new Mn({name:`SphericalGaussianBlur`,defines:{n:Fi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:$i(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Zi(){return new Mn({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:$i(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Qi(){return new Mn({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$i(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function $i(){return`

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
	`}function ea(e){let t=new WeakMap,n=null;function r(r){if(r&&r.isTexture){let o=r.mapping,s=o===303||o===304,c=o===301||o===302;if(s||c){let o=t.get(r),l=o===void 0?0:o.texture.pmremVersion;if(r.isRenderTargetTexture&&r.pmremVersion!==l)return n===null&&(n=new Ki(e)),o=s?n.fromEquirectangular(r,o):n.fromCubemap(r,o),o.texture.pmremVersion=r.pmremVersion,t.set(r,o),o.texture;if(o!==void 0)return o.texture;{let l=r.image;return s&&l&&l.height>0||c&&l&&i(l)?(n===null&&(n=new Ki(e)),o=s?n.fromEquirectangular(r):n.fromCubemap(r),o.texture.pmremVersion=r.pmremVersion,t.set(r,o),r.addEventListener(`dispose`,a),o.texture):null}}}return r}function i(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:o}}function ta(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r;switch(n){case`WEBGL_depth_texture`:r=e.getExtension(`WEBGL_depth_texture`)||e.getExtension(`MOZ_WEBGL_depth_texture`)||e.getExtension(`WEBKIT_WEBGL_depth_texture`);break;case`EXT_texture_filter_anisotropic`:r=e.getExtension(`EXT_texture_filter_anisotropic`)||e.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||e.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`);break;case`WEBGL_compressed_texture_s3tc`:r=e.getExtension(`WEBGL_compressed_texture_s3tc`)||e.getExtension(`MOZ_WEBGL_compressed_texture_s3tc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_s3tc`);break;case`WEBGL_compressed_texture_pvrtc`:r=e.getExtension(`WEBGL_compressed_texture_pvrtc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_pvrtc`);break;default:r=e.getExtension(n)}return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&de(`THREE.WebGLRenderer: `+e+` extension not supported.`),t}}}function na(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0?t:(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++,t)}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else if(i!==void 0){let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}else return;let s=new(se(n)?en:$t)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function ra(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}function d(e,i,s,c){if(s===0)return;let u=t.get(`WEBGL_multi_draw`);if(u===null)for(let t=0;t<e.length;t++)l(e[t]/o,i[t],c[t]);else{u.multiDrawElementsInstancedWEBGL(r,i,0,a,e,0,c,0,s);let t=0;for(let e=0;e<s;e++)t+=i[e]*c[e];n.update(t,r,1)}}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function ia(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:console.error(`THREE.WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function aa(e,t,n){let r=new WeakMap,i=new B;function a(a,o,s){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u===void 0?0:u.length,f=r.get(o);if(f===void 0||f.count!==d){f!==void 0&&f.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],u=o.morphAttributes.color||[],m=0;e===!0&&(m=1),n===!0&&(m=2),a===!0&&(m=3);let h=o.attributes.position.count*m,g=1;h>t.maxTextureSize&&(g=Math.ceil(h/t.maxTextureSize),h=t.maxTextureSize);let _=new Float32Array(h*g*4*d),v=new V(_,h,g,d);v.type=l,v.needsUpdate=!0;let y=m*4;for(let t=0;t<d;t++){let r=s[t],o=c[t],l=u[t],d=h*g*4*t;for(let t=0;t<r.count;t++){let s=t*y;e===!0&&(i.fromBufferAttribute(r,t),_[d+s+0]=i.x,_[d+s+1]=i.y,_[d+s+2]=i.z,_[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),_[d+s+4]=i.x,_[d+s+5]=i.y,_[d+s+6]=i.z,_[d+s+7]=0),a===!0&&(i.fromBufferAttribute(l,t),_[d+s+8]=i.x,_[d+s+9]=i.y,_[d+s+10]=i.z,_[d+s+11]=l.itemSize===4?i.w:1)}}f={count:d,texture:v,size:new P(h,g)},r.set(o,f);function p(){v.dispose(),r.delete(o),o.removeEventListener(`dispose`,p)}o.addEventListener(`dispose`,p)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,f.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,f.size)}return{update:a}}function oa(e,t,n,r){let i=new WeakMap;function a(a){let o=r.render.frame,c=a.geometry,l=t.get(a,c);if(i.get(l)!==o&&(t.update(l),i.set(l,o)),a.isInstancedMesh&&(a.hasEventListener(`dispose`,s)===!1&&a.addEventListener(`dispose`,s),i.get(a)!==o&&(n.update(a.instanceMatrix,e.ARRAY_BUFFER),a.instanceColor!==null&&n.update(a.instanceColor,e.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let e=a.skeleton;i.get(e)!==o&&(e.update(),i.set(e,o))}return l}function o(){i=new WeakMap}function s(e){let t=e.target;t.removeEventListener(`dispose`,s),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:a,dispose:o}}var sa=new z,ca=new br(1,1),la=new V,ua=new H,da=new Vn,fa=[],pa=[],ma=new Float32Array(16),ha=new Float32Array(9),ga=new Float32Array(4);function _a(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=fa[i];if(a===void 0&&(a=new Float32Array(i),fa[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function va(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ya(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ba(e,t){let n=pa[t];n===void 0&&(n=new Int32Array(t),pa[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function xa(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Sa(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(va(n,t))return;e.uniform2fv(this.addr,t),ya(n,t)}}function Ca(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(va(n,t))return;e.uniform3fv(this.addr,t),ya(n,t)}}function wa(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(va(n,t))return;e.uniform4fv(this.addr,t),ya(n,t)}}function Ta(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(va(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ya(n,t)}else{if(va(n,r))return;ga.set(r),e.uniformMatrix2fv(this.addr,!1,ga),ya(n,r)}}function Ea(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(va(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ya(n,t)}else{if(va(n,r))return;ha.set(r),e.uniformMatrix3fv(this.addr,!1,ha),ya(n,r)}}function Da(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(va(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ya(n,t)}else{if(va(n,r))return;ma.set(r),e.uniformMatrix4fv(this.addr,!1,ma),ya(n,r)}}function Oa(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ka(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(va(n,t))return;e.uniform2iv(this.addr,t),ya(n,t)}}function Aa(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(va(n,t))return;e.uniform3iv(this.addr,t),ya(n,t)}}function ja(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(va(n,t))return;e.uniform4iv(this.addr,t),ya(n,t)}}function Ma(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Na(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(va(n,t))return;e.uniform2uiv(this.addr,t),ya(n,t)}}function Pa(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(va(n,t))return;e.uniform3uiv(this.addr,t),ya(n,t)}}function Fa(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(va(n,t))return;e.uniform4uiv(this.addr,t),ya(n,t)}}function Ia(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(ca.compareFunction=515,a=ca):a=sa,n.setTexture2D(t||a,i)}function La(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ua,i)}function Ra(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||da,i)}function za(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||la,i)}function Ba(e){switch(e){case 5126:return xa;case 35664:return Sa;case 35665:return Ca;case 35666:return wa;case 35674:return Ta;case 35675:return Ea;case 35676:return Da;case 5124:case 35670:return Oa;case 35667:case 35671:return ka;case 35668:case 35672:return Aa;case 35669:case 35673:return ja;case 5125:return Ma;case 36294:return Na;case 36295:return Pa;case 36296:return Fa;case 35678:case 36198:case 36298:case 36306:case 35682:return Ia;case 35679:case 36299:case 36307:return La;case 35680:case 36300:case 36308:case 36293:return Ra;case 36289:case 36303:case 36311:case 36292:return za}}function Va(e,t){e.uniform1fv(this.addr,t)}function Ha(e,t){let n=_a(t,this.size,2);e.uniform2fv(this.addr,n)}function Ua(e,t){let n=_a(t,this.size,3);e.uniform3fv(this.addr,n)}function Wa(e,t){let n=_a(t,this.size,4);e.uniform4fv(this.addr,n)}function Ga(e,t){let n=_a(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Ka(e,t){let n=_a(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function qa(e,t){let n=_a(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Ja(e,t){e.uniform1iv(this.addr,t)}function Ya(e,t){e.uniform2iv(this.addr,t)}function Xa(e,t){e.uniform3iv(this.addr,t)}function Za(e,t){e.uniform4iv(this.addr,t)}function Qa(e,t){e.uniform1uiv(this.addr,t)}function $a(e,t){e.uniform2uiv(this.addr,t)}function eo(e,t){e.uniform3uiv(this.addr,t)}function to(e,t){e.uniform4uiv(this.addr,t)}function no(e,t,n){let r=this.cache,i=t.length,a=ba(n,i);va(r,a)||(e.uniform1iv(this.addr,a),ya(r,a));for(let e=0;e!==i;++e)n.setTexture2D(t[e]||sa,a[e])}function ro(e,t,n){let r=this.cache,i=t.length,a=ba(n,i);va(r,a)||(e.uniform1iv(this.addr,a),ya(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ua,a[e])}function io(e,t,n){let r=this.cache,i=t.length,a=ba(n,i);va(r,a)||(e.uniform1iv(this.addr,a),ya(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||da,a[e])}function ao(e,t,n){let r=this.cache,i=t.length,a=ba(n,i);va(r,a)||(e.uniform1iv(this.addr,a),ya(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||la,a[e])}function oo(e){switch(e){case 5126:return Va;case 35664:return Ha;case 35665:return Ua;case 35666:return Wa;case 35674:return Ga;case 35675:return Ka;case 35676:return qa;case 5124:case 35670:return Ja;case 35667:case 35671:return Ya;case 35668:case 35672:return Xa;case 35669:case 35673:return Za;case 5125:return Qa;case 36294:return $a;case 36295:return eo;case 36296:return to;case 35678:case 36198:case 36298:case 36306:case 35682:return no;case 35679:case 36299:case 36307:return ro;case 35680:case 36300:case 36308:case 36293:return io;case 36289:case 36303:case 36311:case 36292:return ao}}var so=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ba(t.type)}},co=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=oo(t.type)}},lo=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},uo=/(\w+)(\])?(\[|\.)?/g;function fo(e,t){e.seq.push(t),e.map[t.id]=t}function po(e,t,n){let r=e.name,i=r.length;for(uo.lastIndex=0;;){let a=uo.exec(r),o=uo.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){fo(n,l===void 0?new so(s,e,t):new co(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new lo(s),fo(n,e)),n=e}}}var mo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);po(n,e.getUniformLocation(t,n.name),this)}}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ho(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var go=37297,_o=0;function vo(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var yo=new I;function bo(e){L._getMatrix(yo,L.workingColorSpace,e);let t=`mat3( ${yo.elements.map(e=>e.toFixed(4))} )`;switch(L.getTransfer(e)){case C:return[t,`LinearTransferOETF`];case w:return[t,`sRGBTransferOETF`];default:return console.warn(`THREE.WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function xo(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+vo(e.getShaderSource(t),r)}return i}function So(e,t){let n=bo(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}function Co(e,t){let n;switch(t){case 1:n=`Linear`;break;case 2:n=`Reinhard`;break;case 3:n=`Cineon`;break;case 4:n=`ACESFilmic`;break;case 6:n=`AgX`;break;case 7:n=`Neutral`;break;case 5:n=`Custom`;break;default:console.warn(`THREE.WebGLProgram: Unsupported toneMapping:`,t),n=`Linear`}return`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var wo=new F;function To(){return L.getLuminanceCoefficients(wo),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${wo.x.toFixed(4)}, ${wo.y.toFixed(4)}, ${wo.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Eo(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ko).join(`
`)}function Do(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Oo(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function ko(e){return e!==``}function Ao(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function jo(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Mo=/^[ \t]*#include +<([\w\d./]+)>/gm;function No(e){return e.replace(Mo,Fo)}var Po=new Map;function Fo(e,t){let n=G[t];if(n===void 0){let e=Po.get(t);if(e!==void 0)n=G[e],console.warn(`THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return No(n)}var Io=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lo(e){return e.replace(Io,Ro)}function Ro(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function zo(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function Bo(e){let t=`SHADOWMAP_TYPE_BASIC`;return e.shadowMapType===1?t=`SHADOWMAP_TYPE_PCF`:e.shadowMapType===2?t=`SHADOWMAP_TYPE_PCF_SOFT`:e.shadowMapType===3&&(t=`SHADOWMAP_TYPE_VSM`),t}function Vo(e){let t=`ENVMAP_TYPE_CUBE`;if(e.envMap)switch(e.envMapMode){case 301:case 302:t=`ENVMAP_TYPE_CUBE`;break;case 306:t=`ENVMAP_TYPE_CUBE_UV`}return t}function Ho(e){let t=`ENVMAP_MODE_REFLECTION`;if(e.envMap)switch(e.envMapMode){case 302:t=`ENVMAP_MODE_REFRACTION`}return t}function Uo(e){let t=`ENVMAP_BLENDING_NONE`;if(e.envMap)switch(e.combine){case 0:t=`ENVMAP_BLENDING_MULTIPLY`;break;case 1:t=`ENVMAP_BLENDING_MIX`;break;case 2:t=`ENVMAP_BLENDING_ADD`}return t}function Wo(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function Go(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Bo(n),l=Vo(n),u=Ho(n),d=Uo(n),f=Wo(n),p=Eo(n),m=Do(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(ko).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(ko).join(`
`),_.length>0&&(_+=`
`)):(g=[zo(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ko).join(`
`),_=[zo(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor||n.batchingColor?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:G.tonemapping_pars_fragment,n.toneMapping===0?``:Co(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,G.colorspace_pars_fragment,So(`linearToOutputTexel`,n.outputColorSpace),To(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ko).join(`
`)),o=No(o),o=Ao(o,n),o=jo(o,n),s=No(s),s=Ao(s,n),s=jo(s,n),o=Lo(o),s=Lo(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=ho(i,i.VERTEX_SHADER,y),S=ho(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.morphTargets===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1)if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=xo(i,x,`vertex`),n=xo(i,S,`fragment`);console.error(`THREE.WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}else o===``?(s===``||c===``)&&(u=!1):console.warn(`THREE.WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new mo(i,h),T=Oo(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,go)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=_o++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var Ko=0,qo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Jo(e),t.set(e,n)),n}},Jo=class{constructor(e){this.id=Ko++,this.code=e,this.usedTimes=0}};function Yo(e,t,n,r,i,a,o){let s=new ut,c=new qo,l=new Set,u=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distanceRGBA`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return l.add(e),e===0?`uv`:`uv${e}`}function g(a,s,u,g,_){let v=g.fog,y=_.geometry,b=a.isMeshStandardMaterial?g.environment:null,x=(a.isMeshStandardMaterial?n:t).get(a.envMap||b),C=x&&x.mapping===306?x.image.height:null,w=m[a.type];a.precision!==null&&(p=i.getMaxPrecision(a.precision),p!==a.precision&&console.warn(`THREE.WebGLProgram.getParameters:`,a.precision,`not supported, using`,p,`instead.`));let T=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,E=T===void 0?0:T.length,D=0;y.morphAttributes.position!==void 0&&(D=1),y.morphAttributes.normal!==void 0&&(D=2),y.morphAttributes.color!==void 0&&(D=3);let O,k,ee,A;if(w){let e=Ci[w];O=e.vertexShader,k=e.fragmentShader}else O=a.vertexShader,k=a.fragmentShader,c.update(a),ee=c.getVertexShaderID(a),A=c.getFragmentShaderID(a);let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),te=_.isInstancedMesh===!0,ne=_.isBatchedMesh===!0,N=!!a.map,P=!!a.matcap,re=!!x,F=!!a.aoMap,ie=!!a.lightMap,ae=!!a.bumpMap,I=!!a.normalMap,oe=!!a.displacementMap,se=!!a.emissiveMap,ce=!!a.metalnessMap,le=!!a.roughnessMap,ue=a.anisotropy>0,de=a.clearcoat>0,fe=a.dispersion>0,pe=a.iridescence>0,me=a.sheen>0,he=a.transmission>0,ge=ue&&!!a.anisotropyMap,_e=de&&!!a.clearcoatMap,ve=de&&!!a.clearcoatNormalMap,ye=de&&!!a.clearcoatRoughnessMap,be=pe&&!!a.iridescenceMap,R=pe&&!!a.iridescenceThicknessMap,xe=me&&!!a.sheenColorMap,Se=me&&!!a.sheenRoughnessMap,Ce=!!a.specularMap,z=!!a.specularColorMap,B=!!a.specularIntensityMap,we=he&&!!a.transmissionMap,Te=he&&!!a.thicknessMap,V=!!a.gradientMap,H=!!a.alphaMap,Ee=a.alphaTest>0,De=!!a.alphaHash,Oe=!!a.extensions,ke=0;a.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ke=e.toneMapping);let Ae={shaderID:w,shaderType:a.type,shaderName:a.name,vertexShader:O,fragmentShader:k,defines:a.defines,customVertexShaderID:ee,customFragmentShaderID:A,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:p,batching:ne,batchingColor:ne&&_._colorsTexture!==null,instancing:te,instancingColor:te&&_.instanceColor!==null,instancingMorph:te&&_.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:S,alphaToCoverage:!!a.alphaToCoverage,map:N,matcap:P,envMap:re,envMapMode:re&&x.mapping,envMapCubeUVHeight:C,aoMap:F,lightMap:ie,bumpMap:ae,normalMap:I,displacementMap:f&&oe,emissiveMap:se,normalMapObjectSpace:I&&a.normalMapType===1,normalMapTangentSpace:I&&a.normalMapType===0,metalnessMap:ce,roughnessMap:le,anisotropy:ue,anisotropyMap:ge,clearcoat:de,clearcoatMap:_e,clearcoatNormalMap:ve,clearcoatRoughnessMap:ye,dispersion:fe,iridescence:pe,iridescenceMap:be,iridescenceThicknessMap:R,sheen:me,sheenColorMap:xe,sheenRoughnessMap:Se,specularMap:Ce,specularColorMap:z,specularIntensityMap:B,transmission:he,transmissionMap:we,thicknessMap:Te,gradientMap:V,opaque:a.transparent===!1&&a.blending===1&&a.alphaToCoverage===!1,alphaMap:H,alphaTest:Ee,alphaHash:De,combine:a.combine,mapUv:N&&h(a.map.channel),aoMapUv:F&&h(a.aoMap.channel),lightMapUv:ie&&h(a.lightMap.channel),bumpMapUv:ae&&h(a.bumpMap.channel),normalMapUv:I&&h(a.normalMap.channel),displacementMapUv:oe&&h(a.displacementMap.channel),emissiveMapUv:se&&h(a.emissiveMap.channel),metalnessMapUv:ce&&h(a.metalnessMap.channel),roughnessMapUv:le&&h(a.roughnessMap.channel),anisotropyMapUv:ge&&h(a.anisotropyMap.channel),clearcoatMapUv:_e&&h(a.clearcoatMap.channel),clearcoatNormalMapUv:ve&&h(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&h(a.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&h(a.iridescenceMap.channel),iridescenceThicknessMapUv:R&&h(a.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&h(a.sheenColorMap.channel),sheenRoughnessMapUv:Se&&h(a.sheenRoughnessMap.channel),specularMapUv:Ce&&h(a.specularMap.channel),specularColorMapUv:z&&h(a.specularColorMap.channel),specularIntensityMapUv:B&&h(a.specularIntensityMap.channel),transmissionMapUv:we&&h(a.transmissionMap.channel),thicknessMapUv:Te&&h(a.thicknessMap.channel),alphaMapUv:H&&h(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(I||ue),vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!y.attributes.uv&&(N||H),fog:!!v,useFog:a.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:a.flatShading===!0&&a.wireframe===!1,sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:_.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:D,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:ke,decodeVideoTexture:N&&a.map.isVideoTexture===!0&&L.getTransfer(a.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&a.emissiveMap.isVideoTexture===!0&&L.getTransfer(a.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:Oe&&a.extensions.clipCullDistance===!0&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Oe&&a.extensions.multiDraw===!0||ne)&&r.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return Ae.vertexUv1s=l.has(1),Ae.vertexUv2s=l.has(2),Ae.vertexUv3s=l.has(3),l.clear(),Ae}function _(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(v(n,t),y(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function v(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function y(e,t){s.disableAll(),t.supportsVertexTextures&&s.enable(0),t.instancing&&s.enable(1),t.instancingColor&&s.enable(2),t.instancingMorph&&s.enable(3),t.matcap&&s.enable(4),t.envMap&&s.enable(5),t.normalMapObjectSpace&&s.enable(6),t.normalMapTangentSpace&&s.enable(7),t.clearcoat&&s.enable(8),t.iridescence&&s.enable(9),t.alphaTest&&s.enable(10),t.vertexColors&&s.enable(11),t.vertexAlphas&&s.enable(12),t.vertexUv1s&&s.enable(13),t.vertexUv2s&&s.enable(14),t.vertexUv3s&&s.enable(15),t.vertexTangents&&s.enable(16),t.anisotropy&&s.enable(17),t.alphaHash&&s.enable(18),t.batching&&s.enable(19),t.dispersion&&s.enable(20),t.batchingColor&&s.enable(21),t.gradientMap&&s.enable(22),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),e.push(s.mask)}function b(e){let t=m[e.type],n;if(t){let e=Ci[t];n=kn.clone(e.uniforms)}else n=e.uniforms;return n}function x(t,n){let r;for(let e=0,t=u.length;e<t;e++){let t=u[e];if(t.cacheKey===n){r=t,++r.usedTimes;break}}return r===void 0&&(r=new Go(e,n,t,a),u.push(r)),r}function C(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),e.destroy()}}function w(e){c.remove(e)}function T(){c.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:b,acquireProgram:x,releaseProgram:C,releaseShaderCache:w,programs:u,dispose:T}}function Xo(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Zo(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Qo(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function $o(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(n,r,i,a,o,s){let c=e[t];return c===void 0?(c={id:n.id,object:n,geometry:r,material:i,groupOrder:a,renderOrder:n.renderOrder,z:o,group:s},e[t]=c):(c.id=n.id,c.object=n,c.geometry=r,c.material=i,c.groupOrder=a,c.renderOrder=n.renderOrder,c.z=o,c.group=s),t++,c}function s(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)}function c(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function l(e,t){n.length>1&&n.sort(e||Zo),r.length>1&&r.sort(t||Qo),i.length>1&&i.sort(t||Qo)}function u(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:s,unshift:c,finish:u,sort:l}}function es(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new $o,e.set(t,[i])):n>=r.length?(i=new $o,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function ts(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new F,color:new U};break;case`SpotLight`:n={position:new F,direction:new F,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new F,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new F,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new F,halfWidth:new F,halfHeight:new F}}return e[t.id]=n,n}}}function ns(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var rs=0;function is(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function as(e){let t=new ts,n=ns(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new F);let i=new F,a=new $e,o=new $e;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(is);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=rs++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}}return{setup:s,setupView:c,state:r}}function os(e){let t=new as(e),n=[],r=[];function i(e){l.camera=e,n.length=0,r.length=0}function a(e){n.push(e)}function o(e){r.push(e)}function s(){t.setup(n)}function c(e){t.setupView(n,e)}let l={lightsArray:n,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:s,setupLightsView:c,pushLight:a,pushShadow:o}}function ss(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new os(e),t.set(n,[a])):r>=i.length?(a=new os(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var cs=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ls=`uniform sampler2D shadow_pass;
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
}`;function us(e,t,n){let i=new dr,a=new P,o=new P,s=new B,c=new Or({depthPacking:3201}),l=new kr,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new P},radius:{value:4}},vertexShader:cs,fragmentShader:ls}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let h=new un;h.setAttribute(`position`,new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new W(h,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;this.render=function(t,n,c){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||t.length===0)return;let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=v!==3&&this.type===3,h=v===3&&this.type!==3;for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){console.warn(`THREE.WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;a.copy(f.mapSize);let g=f.getFrameExtents();if(a.multiply(g),o.copy(f.mapSize),(a.x>d||a.y>d)&&(a.x>d&&(o.x=Math.floor(d/g.x),a.x=o.x*g.x,f.mapSize.x=o.x),a.y>d&&(o.y=Math.floor(d/g.y),a.y=o.y*g.y,f.mapSize.y=o.y)),f.map===null||m===!0||h===!0){let e=this.type===3?{}:{minFilter:r,magFilter:r};f.map!==null&&f.map.dispose(),f.map=new Te(a.x,a.y,e),f.map.texture.name=u.name+`.shadowMap`,f.camera.updateProjectionMatrix()}e.setRenderTarget(f.map),e.clear();let _=f.getViewportCount();for(let e=0;e<_;e++){let t=f.getViewport(e);s.set(o.x*t.x,o.y*t.y,o.x*t.z,o.y*t.w),p.viewport(s),f.updateMatrices(u,e),i=f.getFrustum(),x(n,c,f.camera,u,this.type)}f.isPointLightShadow!==!0&&this.type===3&&y(f,c),f.needsUpdate=!1}v=this.type,_.needsUpdate=!1,e.setRenderTarget(l,u,f)};function y(n,r){let i=t.update(g);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new Te(a.x,a.y)),p.uniforms.shadow_pass.value=n.map.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,p,g,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value=n.mapSize,m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,m,g,null)}function b(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,S)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function x(n,r,a,o,s){if(n.visible===!1)return;if(n.layers.test(r.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||i.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),c=n.material;if(Array.isArray(c)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=b(n,d,o,s);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(c.visible){let t=b(n,c,o,s);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)x(c[e],r,a,o,s)}function S(e){e.target.removeEventListener(`dispose`,S);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}var ds={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function fs(e,t){function n(){let t=!1,n=new B,r=null,i=new B(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ds[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(r&&(t=1-t),e.clearDepth(t),o=t)},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f=new WeakMap,p=[],m=null,h=!1,g=null,_=null,v=null,y=null,b=null,x=null,S=null,C=new U(0,0,0),w=0,T=!1,E=null,D=null,O=null,k=null,ee=null,A=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,M=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),j=M>=2):(M=parseFloat(/^WebGL (\d)/.exec(te)[1]),j=M>=1);let ne=null,N={},P=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),F=new B().fromArray(P),ie=new B().fromArray(re);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let I={};I[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),I[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),I[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),I[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),oe(e.DEPTH_TEST),o.setFunc(3),he(!1),L(1),oe(e.CULL_FACE),pe(0);function oe(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function se(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ce(t,n){return d[t]!==n&&(e.bindFramebuffer(t,n),d[t]=n,t===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=n),!0)}function le(t,n){let r=p,i=!1;if(t){r=f.get(n),r===void 0&&(r=[],f.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function ue(t){return m!==t&&(e.useProgram(t),m=t,!0)}let de={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};de[103]=e.MIN,de[104]=e.MAX;let fe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function pe(t,n,r,i,a,o,s,c,l,u){if(t===0){h===!0&&(se(e.BLEND),h=!1);return}if(h===!1&&(oe(e.BLEND),h=!0),t!==5){if(t!==g||u!==T){if((_!==100||b!==100)&&(e.blendEquation(e.FUNC_ADD),_=100,b=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:console.error(`THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:console.error(`THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}v=null,y=null,x=null,S=null,C.set(0,0,0),w=0,g=t,T=u}return}a||=n,o||=r,s||=i,(n!==_||a!==b)&&(e.blendEquationSeparate(de[n],de[a]),_=n,b=a),(r!==v||i!==y||o!==x||s!==S)&&(e.blendFuncSeparate(fe[r],fe[i],fe[o],fe[s]),v=r,y=i,x=o,S=s),(c.equals(C)===!1||l!==w)&&(e.blendColor(c.r,c.g,c.b,l),C.copy(c),w=l),g=t,T=!1}function me(t,n){t.side===2?se(e.CULL_FACE):oe(e.CULL_FACE);let r=t.side===1;n&&(r=!r),he(r),t.blending===1&&t.transparent===!1?pe(0):pe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),_e(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)}function he(t){E!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),E=t)}function L(t){t===0?se(e.CULL_FACE):(oe(e.CULL_FACE),t!==D&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),D=t}function ge(t){t!==O&&(j&&e.lineWidth(t),O=t)}function _e(t,n,r){t?(oe(e.POLYGON_OFFSET_FILL),(k!==n||ee!==r)&&(e.polygonOffset(n,r),k=n,ee=r)):se(e.POLYGON_OFFSET_FILL)}function ve(t){t?oe(e.SCISSOR_TEST):se(e.SCISSOR_TEST)}function ye(t){t===void 0&&(t=e.TEXTURE0+A-1),ne!==t&&(e.activeTexture(t),ne=t)}function be(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+A-1:ne);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||I[t]),i.type=t,i.texture=n)}function R(){let t=N[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function xe(){try{e.compressedTexImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Se(){try{e.compressedTexImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ce(){try{e.texSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function z(){try{e.texSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function we(){try{e.compressedTexSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Te(){try{e.compressedTexSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function V(){try{e.texStorage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function H(){try{e.texStorage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ee(){try{e.texImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function De(){try{e.texImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Oe(t){F.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),F.copy(t))}function ke(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))}function Ae(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function je(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function Me(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),u={},ne=null,N={},d={},f=new WeakMap,p=[],m=null,h=!1,g=null,_=null,v=null,y=null,b=null,x=null,S=null,C=new U(0,0,0),w=0,T=!1,E=null,D=null,O=null,k=null,ee=null,F.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:oe,disable:se,bindFramebuffer:ce,drawBuffers:le,useProgram:ue,setBlending:pe,setMaterial:me,setFlipSided:he,setCullFace:L,setLineWidth:ge,setPolygonOffset:_e,setScissorTest:ve,activeTexture:ye,bindTexture:be,unbindTexture:R,compressedTexImage2D:xe,compressedTexImage3D:Se,texImage2D:Ee,texImage3D:De,updateUBOMapping:Ae,uniformBlockBinding:je,texStorage2D:V,texStorage3D:H,texSubImage2D:Ce,texSubImage3D:z,compressedTexSubImage2D:we,compressedTexSubImage3D:Te,scissor:Oe,viewport:ke,reset:Me}}function ps(s,c,l,u,d,f,m){let h=c.has(`WEBGL_multisampled_render_to_texture`)?c.get(`WEBGL_multisampled_render_to_texture`):null,g=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),_=new P,v=new WeakMap,y,b=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return x?new OffscreenCanvas(e,t):ce(`canvas`)}function w(e,t,n){let r=1,i=De(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1)if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);y===void 0&&(y=S(n,a));let o=t?S(n,a):y;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),console.warn(`THREE.WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}else return`data`in e&&console.warn(`THREE.WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e;return e}function T(e){return e.generateMipmaps}function E(e){s.generateMipmap(e)}function D(e){return e.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?s.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function O(e,t,n,r,i=!1){if(e!==null){if(s[e]!==void 0)return s[e];console.warn(`THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let a=t;if(t===s.RED&&(n===s.FLOAT&&(a=s.R32F),n===s.HALF_FLOAT&&(a=s.R16F),n===s.UNSIGNED_BYTE&&(a=s.R8)),t===s.RED_INTEGER&&(n===s.UNSIGNED_BYTE&&(a=s.R8UI),n===s.UNSIGNED_SHORT&&(a=s.R16UI),n===s.UNSIGNED_INT&&(a=s.R32UI),n===s.BYTE&&(a=s.R8I),n===s.SHORT&&(a=s.R16I),n===s.INT&&(a=s.R32I)),t===s.RG&&(n===s.FLOAT&&(a=s.RG32F),n===s.HALF_FLOAT&&(a=s.RG16F),n===s.UNSIGNED_BYTE&&(a=s.RG8)),t===s.RG_INTEGER&&(n===s.UNSIGNED_BYTE&&(a=s.RG8UI),n===s.UNSIGNED_SHORT&&(a=s.RG16UI),n===s.UNSIGNED_INT&&(a=s.RG32UI),n===s.BYTE&&(a=s.RG8I),n===s.SHORT&&(a=s.RG16I),n===s.INT&&(a=s.RG32I)),t===s.RGB_INTEGER&&(n===s.UNSIGNED_BYTE&&(a=s.RGB8UI),n===s.UNSIGNED_SHORT&&(a=s.RGB16UI),n===s.UNSIGNED_INT&&(a=s.RGB32UI),n===s.BYTE&&(a=s.RGB8I),n===s.SHORT&&(a=s.RGB16I),n===s.INT&&(a=s.RGB32I)),t===s.RGBA_INTEGER&&(n===s.UNSIGNED_BYTE&&(a=s.RGBA8UI),n===s.UNSIGNED_SHORT&&(a=s.RGBA16UI),n===s.UNSIGNED_INT&&(a=s.RGBA32UI),n===s.BYTE&&(a=s.RGBA8I),n===s.SHORT&&(a=s.RGBA16I),n===s.INT&&(a=s.RGBA32I)),t===s.RGB&&(n===s.UNSIGNED_INT_5_9_9_9_REV&&(a=s.RGB9_E5),n===s.UNSIGNED_INT_10F_11F_11F_REV&&(a=s.R11F_G11F_B10F)),t===s.RGBA){let e=i?C:L.getTransfer(r);n===s.FLOAT&&(a=s.RGBA32F),n===s.HALF_FLOAT&&(a=s.RGBA16F),n===s.UNSIGNED_BYTE&&(a=e===`srgb`?s.SRGB8_ALPHA8:s.RGBA8),n===s.UNSIGNED_SHORT_4_4_4_4&&(a=s.RGBA4),n===s.UNSIGNED_SHORT_5_5_5_1&&(a=s.RGB5_A1)}return(a===s.R16F||a===s.R32F||a===s.RG16F||a===s.RG32F||a===s.RGBA16F||a===s.RGBA32F)&&c.get(`EXT_color_buffer_float`),a}function k(e,t){let n;return e?t===null||t===1014||t===1020?n=s.DEPTH24_STENCIL8:t===1015?n=s.DEPTH32F_STENCIL8:t===1012&&(n=s.DEPTH24_STENCIL8,console.warn(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=s.DEPTH_COMPONENT24:t===1015?n=s.DEPTH_COMPONENT32F:t===1012&&(n=s.DEPTH_COMPONENT16),n}function ee(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function A(e){let t=e.target;t.removeEventListener(`dispose`,A),M(t),t.isVideoTexture&&v.delete(t)}function j(e){let t=e.target;t.removeEventListener(`dispose`,j),ne(t)}function M(e){let t=u.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=b.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&te(e),Object.keys(r).length===0&&b.delete(n)}u.remove(e)}function te(e){let t=u.get(e);s.deleteTexture(t.__webglTexture);let n=e.source,r=b.get(n);delete r[t.__cacheKey],m.memory.textures--}function ne(e){let t=u.get(e);if(e.depthTexture&&(e.depthTexture.dispose(),u.remove(e.depthTexture)),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)s.deleteFramebuffer(t.__webglFramebuffer[e][n]);else s.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&s.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)s.deleteFramebuffer(t.__webglFramebuffer[e]);else s.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&s.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&s.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&s.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&s.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let n=e.textures;for(let e=0,t=n.length;e<t;e++){let t=u.get(n[e]);t.__webglTexture&&(s.deleteTexture(t.__webglTexture),m.memory.textures--),u.remove(n[e])}u.remove(e)}let N=0;function re(){N=0}function F(){let e=N;return e>=d.maxTextures&&console.warn(`THREE.WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+d.maxTextures),N+=1,e}function ie(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ae(e,t){let n=u.get(e);if(e.isVideoTexture&&H(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)console.warn(`THREE.WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)console.warn(`THREE.WebGLRenderer: Texture marked for update but image is incomplete`);else{ge(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);l.bindTexture(s.TEXTURE_2D,n.__webglTexture,s.TEXTURE0+t)}function I(e,t){let n=u.get(e);if(e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version){ge(n,e,t);return}l.bindTexture(s.TEXTURE_2D_ARRAY,n.__webglTexture,s.TEXTURE0+t)}function oe(e,t){let n=u.get(e);if(e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version){ge(n,e,t);return}l.bindTexture(s.TEXTURE_3D,n.__webglTexture,s.TEXTURE0+t)}function se(e,t){let n=u.get(e);if(e.version>0&&n.__version!==e.version){_e(n,e,t);return}l.bindTexture(s.TEXTURE_CUBE_MAP,n.__webglTexture,s.TEXTURE0+t)}let le={[e]:s.REPEAT,[t]:s.CLAMP_TO_EDGE,[n]:s.MIRRORED_REPEAT},ue={[r]:s.NEAREST,1004:s.NEAREST_MIPMAP_NEAREST,[i]:s.NEAREST_MIPMAP_LINEAR,[a]:s.LINEAR,1007:s.LINEAR_MIPMAP_NEAREST,[o]:s.LINEAR_MIPMAP_LINEAR},de={512:s.NEVER,519:s.ALWAYS,513:s.LESS,515:s.LEQUAL,514:s.EQUAL,518:s.GEQUAL,516:s.GREATER,517:s.NOTEQUAL};function fe(e,t){if(t.type===1015&&c.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&console.warn(`THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),s.texParameteri(e,s.TEXTURE_WRAP_S,le[t.wrapS]),s.texParameteri(e,s.TEXTURE_WRAP_T,le[t.wrapT]),(e===s.TEXTURE_3D||e===s.TEXTURE_2D_ARRAY)&&s.texParameteri(e,s.TEXTURE_WRAP_R,le[t.wrapR]),s.texParameteri(e,s.TEXTURE_MAG_FILTER,ue[t.magFilter]),s.texParameteri(e,s.TEXTURE_MIN_FILTER,ue[t.minFilter]),t.compareFunction&&(s.texParameteri(e,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(e,s.TEXTURE_COMPARE_FUNC,de[t.compareFunction])),c.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&c.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||u.get(t).__currentAnisotropy){let n=c.get(`EXT_texture_filter_anisotropic`);s.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,d.getMaxAnisotropy())),u.get(t).__currentAnisotropy=t.anisotropy}}}function pe(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,A));let r=t.source,i=b.get(r);i===void 0&&(i={},b.set(r,i));let a=ie(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:s.createTexture(),usedTimes:0},m.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&te(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function me(e,t,n){return Math.floor(Math.floor(e/n)/t)}function he(e,t,n,r){let i=e.updateRanges;if(i.length===0)l.texSubImage2D(s.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=me(r.start,t.width,4),c=me(n.start,t.width,4);r.start<=o+1&&s===c&&me(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=s.getParameter(s.UNPACK_ROW_LENGTH),c=s.getParameter(s.UNPACK_SKIP_PIXELS),u=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),c=Math.ceil(a.count/4),u=o%t.width,d=Math.floor(o/t.width),f=c;s.pixelStorei(s.UNPACK_SKIP_PIXELS,u),s.pixelStorei(s.UNPACK_SKIP_ROWS,d),l.texSubImage2D(s.TEXTURE_2D,0,u,d,f,1,n,r,t.data)}e.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,o),s.pixelStorei(s.UNPACK_SKIP_PIXELS,c),s.pixelStorei(s.UNPACK_SKIP_ROWS,u)}}function ge(e,t,n){let r=s.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=s.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=s.TEXTURE_3D);let i=pe(e,t),a=t.source;l.bindTexture(r,e.__webglTexture,s.TEXTURE0+n);let o=u.get(a);if(a.version!==o.__version||i===!0){l.activeTexture(s.TEXTURE0+n);let e=L.getPrimaries(L.workingColorSpace),c=t.colorSpace===``?null:L.getPrimaries(t.colorSpace),u=t.colorSpace===``||e===c?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,t.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,t.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,u);let m=w(t.image,!1,d.maxTextureSize);m=Ee(t,m);let h=f.convert(t.format,t.colorSpace),g=f.convert(t.type),_=O(t.internalFormat,h,g,t.colorSpace,t.isVideoTexture);fe(r,t);let v,y=t.mipmaps,b=t.isVideoTexture!==!0,x=o.__version===void 0||i===!0,S=a.dataReady,C=ee(t,m);if(t.isDepthTexture)_=k(t.format===p,t.type),x&&(b?l.texStorage2D(s.TEXTURE_2D,1,_,m.width,m.height):l.texImage2D(s.TEXTURE_2D,0,_,m.width,m.height,0,h,g,null));else if(t.isDataTexture)if(y.length>0){b&&x&&l.texStorage2D(s.TEXTURE_2D,C,_,y[0].width,y[0].height);for(let e=0,t=y.length;e<t;e++)v=y[e],b?S&&l.texSubImage2D(s.TEXTURE_2D,e,0,0,v.width,v.height,h,g,v.data):l.texImage2D(s.TEXTURE_2D,e,_,v.width,v.height,0,h,g,v.data);t.generateMipmaps=!1}else b?(x&&l.texStorage2D(s.TEXTURE_2D,C,_,m.width,m.height),S&&he(t,m,h,g)):l.texImage2D(s.TEXTURE_2D,0,_,m.width,m.height,0,h,g,m.data);else if(t.isCompressedTexture)if(t.isCompressedArrayTexture){b&&x&&l.texStorage3D(s.TEXTURE_2D_ARRAY,C,_,y[0].width,y[0].height,m.depth);for(let e=0,n=y.length;e<n;e++)if(v=y[e],t.format!==1023)if(h!==null)if(b){if(S)if(t.layerUpdates.size>0){let n=yi(v.width,v.height,t.format,t.type);for(let r of t.layerUpdates){let t=v.data.subarray(r*n/v.data.BYTES_PER_ELEMENT,(r+1)*n/v.data.BYTES_PER_ELEMENT);l.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,e,0,0,r,v.width,v.height,1,h,t)}t.clearLayerUpdates()}else l.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,e,0,0,0,v.width,v.height,m.depth,h,v.data)}else l.compressedTexImage3D(s.TEXTURE_2D_ARRAY,e,_,v.width,v.height,m.depth,0,v.data,0,0);else console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`);else b?S&&l.texSubImage3D(s.TEXTURE_2D_ARRAY,e,0,0,0,v.width,v.height,m.depth,h,g,v.data):l.texImage3D(s.TEXTURE_2D_ARRAY,e,_,v.width,v.height,m.depth,0,h,g,v.data)}else{b&&x&&l.texStorage2D(s.TEXTURE_2D,C,_,y[0].width,y[0].height);for(let e=0,n=y.length;e<n;e++)v=y[e],t.format===1023?b?S&&l.texSubImage2D(s.TEXTURE_2D,e,0,0,v.width,v.height,h,g,v.data):l.texImage2D(s.TEXTURE_2D,e,_,v.width,v.height,0,h,g,v.data):h===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):b?S&&l.compressedTexSubImage2D(s.TEXTURE_2D,e,0,0,v.width,v.height,h,v.data):l.compressedTexImage2D(s.TEXTURE_2D,e,_,v.width,v.height,0,v.data)}else if(t.isDataArrayTexture)if(b){if(x&&l.texStorage3D(s.TEXTURE_2D_ARRAY,C,_,m.width,m.height,m.depth),S)if(t.layerUpdates.size>0){let e=yi(m.width,m.height,t.format,t.type);for(let n of t.layerUpdates){let t=m.data.subarray(n*e/m.data.BYTES_PER_ELEMENT,(n+1)*e/m.data.BYTES_PER_ELEMENT);l.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,n,m.width,m.height,1,h,g,t)}t.clearLayerUpdates()}else l.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,m.width,m.height,m.depth,h,g,m.data)}else l.texImage3D(s.TEXTURE_2D_ARRAY,0,_,m.width,m.height,m.depth,0,h,g,m.data);else if(t.isData3DTexture)b?(x&&l.texStorage3D(s.TEXTURE_3D,C,_,m.width,m.height,m.depth),S&&l.texSubImage3D(s.TEXTURE_3D,0,0,0,0,m.width,m.height,m.depth,h,g,m.data)):l.texImage3D(s.TEXTURE_3D,0,_,m.width,m.height,m.depth,0,h,g,m.data);else if(t.isFramebufferTexture){if(x)if(b)l.texStorage2D(s.TEXTURE_2D,C,_,m.width,m.height);else{let e=m.width,t=m.height;for(let n=0;n<C;n++)l.texImage2D(s.TEXTURE_2D,n,_,e,t,0,h,g,null),e>>=1,t>>=1}}else if(y.length>0){if(b&&x){let e=De(y[0]);l.texStorage2D(s.TEXTURE_2D,C,_,e.width,e.height)}for(let e=0,t=y.length;e<t;e++)v=y[e],b?S&&l.texSubImage2D(s.TEXTURE_2D,e,0,0,h,g,v):l.texImage2D(s.TEXTURE_2D,e,_,h,g,v);t.generateMipmaps=!1}else if(b){if(x){let e=De(m);l.texStorage2D(s.TEXTURE_2D,C,_,e.width,e.height)}S&&l.texSubImage2D(s.TEXTURE_2D,0,0,0,h,g,m)}else l.texImage2D(s.TEXTURE_2D,0,_,h,g,m);T(t)&&E(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function _e(e,t,n){if(t.image.length!==6)return;let r=pe(e,t),i=t.source;l.bindTexture(s.TEXTURE_CUBE_MAP,e.__webglTexture,s.TEXTURE0+n);let a=u.get(i);if(i.version!==a.__version||r===!0){l.activeTexture(s.TEXTURE0+n);let e=L.getPrimaries(L.workingColorSpace),o=t.colorSpace===``?null:L.getPrimaries(t.colorSpace),c=t.colorSpace===``||e===o?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,t.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,t.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let u=t.isCompressedTexture||t.image[0].isCompressedTexture,p=t.image[0]&&t.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!u&&!p?m[e]=w(t.image[e],!0,d.maxCubemapSize):m[e]=p?t.image[e].image:t.image[e],m[e]=Ee(t,m[e]);let h=m[0],g=f.convert(t.format,t.colorSpace),_=f.convert(t.type),v=O(t.internalFormat,g,_,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=ee(t,h);fe(s.TEXTURE_CUBE_MAP,t);let C;if(u){y&&b&&l.texStorage2D(s.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=m[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&l.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):l.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&l.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):l.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=De(m[0]);l.texStorage2D(s.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(p){y?x&&l.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,m[e].width,m[e].height,g,_,m[e].data):l.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,m[e].width,m[e].height,0,g,_,m[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&l.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):l.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&l.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,m[e]):l.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,m[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&l.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):l.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}T(t)&&E(s.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function ve(e,t,n,r,i,a){let o=f.convert(n.format,n.colorSpace),c=f.convert(n.type),d=O(n.internalFormat,o,c,n.colorSpace),p=u.get(t),m=u.get(n);if(m.__renderTarget=t,!p.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===s.TEXTURE_3D||i===s.TEXTURE_2D_ARRAY?l.texImage3D(i,a,d,e,n,t.depth,0,o,c,null):l.texImage2D(i,a,d,e,n,0,o,c,null)}l.bindFramebuffer(s.FRAMEBUFFER,e),V(t)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,r,i,m.__webglTexture,0,Te(t)):(i===s.TEXTURE_2D||i>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,r,i,m.__webglTexture,a),l.bindFramebuffer(s.FRAMEBUFFER,null)}function ye(e,t,n){if(s.bindRenderbuffer(s.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=k(t.stencilBuffer,i),o=t.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,c=Te(t);V(t)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,c,a,t.width,t.height):n?s.renderbufferStorageMultisample(s.RENDERBUFFER,c,a,t.width,t.height):s.renderbufferStorage(s.RENDERBUFFER,a,t.width,t.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,o,s.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=f.convert(i.format,i.colorSpace),o=f.convert(i.type),c=O(i.internalFormat,a,o,i.colorSpace),l=Te(t);n&&V(t)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,l,c,t.width,t.height):V(t)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,l,c,t.width,t.height):s.renderbufferStorage(s.RENDERBUFFER,c,t.width,t.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function be(e,t){if(t&&t.isWebGLCubeRenderTarget)throw Error(`Depth Texture with cube render targets is not supported`);if(l.bindFramebuffer(s.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let n=u.get(t.depthTexture);n.__renderTarget=t,(!n.__webglTexture||t.depthTexture.image.width!==t.width||t.depthTexture.image.height!==t.height)&&(t.depthTexture.image.width=t.width,t.depthTexture.image.height=t.height,t.depthTexture.needsUpdate=!0),ae(t.depthTexture,0);let r=n.__webglTexture,i=Te(t);if(t.depthTexture.format===1026)V(t)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,r,0,i):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,r,0);else if(t.depthTexture.format===1027)V(t)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,r,0,i):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,r,0);else throw Error(`Unknown depthTexture format`)}function R(e){let t=u.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)throw Error(`target.depthTexture not supported in Cube render targets`);let r=e.texture.mipmaps;r&&r.length>0?be(t.__webglFramebuffer[0],e):be(t.__webglFramebuffer,e)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(l.bindFramebuffer(s.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=s.createRenderbuffer(),ye(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];s.bindRenderbuffer(s.RENDERBUFFER,i),s.framebufferRenderbuffer(s.FRAMEBUFFER,r,s.RENDERBUFFER,i)}}else{let n=e.texture.mipmaps;if(n&&n.length>0?l.bindFramebuffer(s.FRAMEBUFFER,t.__webglFramebuffer[0]):l.bindFramebuffer(s.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=s.createRenderbuffer(),ye(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,r),s.framebufferRenderbuffer(s.FRAMEBUFFER,n,s.RENDERBUFFER,r)}}l.bindFramebuffer(s.FRAMEBUFFER,null)}function xe(e,t,n){let r=u.get(e);t!==void 0&&ve(r.__webglFramebuffer,e,e.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),n!==void 0&&R(e)}function Se(e){let t=e.texture,n=u.get(e),r=u.get(t);e.addEventListener(`dispose`,j);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=s.createTexture()),r.__version=t.version,m.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps&&t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=s.createFramebuffer()}else n.__webglFramebuffer[e]=s.createFramebuffer()}else{if(t.mipmaps&&t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=s.createFramebuffer()}else n.__webglFramebuffer=s.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=u.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=s.createTexture(),m.memory.textures++)}if(e.samples>0&&V(e)===!1){n.__webglMultisampledFramebuffer=s.createFramebuffer(),n.__webglColorRenderbuffer=[],l.bindFramebuffer(s.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=f.convert(r.format,r.colorSpace),o=f.convert(r.type),c=O(r.internalFormat,a,o,r.colorSpace,e.isXRRenderTarget===!0),l=Te(e);s.renderbufferStorageMultisample(s.RENDERBUFFER,l,c,e.width,e.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+t,s.RENDERBUFFER,n.__webglColorRenderbuffer[t])}s.bindRenderbuffer(s.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=s.createRenderbuffer(),ye(n.__webglDepthRenderbuffer,e,!0)),l.bindFramebuffer(s.FRAMEBUFFER,null)}}if(a){l.bindTexture(s.TEXTURE_CUBE_MAP,r.__webglTexture),fe(s.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps&&t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)ve(n.__webglFramebuffer[r][i],e,t,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else ve(n.__webglFramebuffer[r],e,t,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);T(t)&&E(s.TEXTURE_CUBE_MAP),l.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=u.get(r),o=s.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),l.bindTexture(o,a.__webglTexture),fe(o,r),ve(n.__webglFramebuffer,e,r,s.COLOR_ATTACHMENT0+t,o,0),T(r)&&E(o)}l.unbindTexture()}else{let i=s.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),l.bindTexture(i,r.__webglTexture),fe(i,t),t.mipmaps&&t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)ve(n.__webglFramebuffer[r],e,t,s.COLOR_ATTACHMENT0,i,r);else ve(n.__webglFramebuffer,e,t,s.COLOR_ATTACHMENT0,i,0);T(t)&&E(i),l.unbindTexture()}e.depthBuffer&&R(e)}function Ce(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(T(r)){let t=D(e),n=u.get(r).__webglTexture;l.bindTexture(t,n),E(t),l.unbindTexture()}}}let z=[],B=[];function we(e){if(e.samples>0){if(V(e)===!1){let t=e.textures,n=e.width,r=e.height,i=s.COLOR_BUFFER_BIT,a=e.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,o=u.get(e),c=t.length>1;if(c)for(let e=0;e<t.length;e++)l.bindFramebuffer(s.FRAMEBUFFER,o.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+e,s.RENDERBUFFER,null),l.bindFramebuffer(s.FRAMEBUFFER,o.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+e,s.TEXTURE_2D,null,0);l.bindFramebuffer(s.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer);let d=e.texture.mipmaps;d&&d.length>0?l.bindFramebuffer(s.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):l.bindFramebuffer(s.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let l=0;l<t.length;l++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=s.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=s.STENCIL_BUFFER_BIT)),c){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,o.__webglColorRenderbuffer[l]);let e=u.get(t[l]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,e,0)}s.blitFramebuffer(0,0,n,r,0,0,n,r,i,s.NEAREST),g===!0&&(z.length=0,B.length=0,z.push(s.COLOR_ATTACHMENT0+l),e.depthBuffer&&e.resolveDepthBuffer===!1&&(z.push(a),B.push(a),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,B)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,z))}if(l.bindFramebuffer(s.READ_FRAMEBUFFER,null),l.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),c)for(let e=0;e<t.length;e++){l.bindFramebuffer(s.FRAMEBUFFER,o.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+e,s.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=u.get(t[e]).__webglTexture;l.bindFramebuffer(s.FRAMEBUFFER,o.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+e,s.TEXTURE_2D,n,0)}l.bindFramebuffer(s.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.resolveDepthBuffer===!1&&g){let t=e.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[t])}}}function Te(e){return Math.min(d.maxSamples,e.samples)}function V(e){let t=u.get(e);return e.samples>0&&c.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function H(e){let t=m.render.frame;v.get(e)!==t&&(v.set(e,t),e.update())}function Ee(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(L.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&console.warn(`THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):console.error(`THREE.WebGLTextures: Unsupported texture color space:`,n)),t}function De(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(_.width=e.naturalWidth||e.width,_.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(_.width=e.displayWidth,_.height=e.displayHeight):(_.width=e.width,_.height=e.height),_}this.allocateTextureUnit=F,this.resetTextureUnits=re,this.setTexture2D=ae,this.setTexture2DArray=I,this.setTexture3D=oe,this.setTextureCube=se,this.rebindTextures=xe,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=Ce,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=R,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=V}function ms(e,t){function n(n,r=``){let i,a=L.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(a===`srgb`)if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496)if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var hs=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gs=`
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

}`,_s=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Mn({vertexShader:hs,fragmentShader:gs,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new W(new wr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vs=class extends D{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,l=1,u=null,m=null,h=null,g=null,_=null,v=null,y=typeof XRWebGLBinding<`u`,b=new _s,x={},S=t.getContextAttributes(),C=null,w=null,T=[],E=[],D=new P,O=null,k=new Ln;k.viewport=new B;let A=new Ln;A.viewport=new B;let j=[k,A],M=new oi,te=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=T[e];return t===void 0&&(t=new Gn,T[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=T[e];return t===void 0&&(t=new Gn,T[e]=t),t.getGripSpace()},this.getHand=function(e){let t=T[e];return t===void 0&&(t=new Gn,T[e]=t),t.getHandSpace()};function N(e){let t=E.indexOf(e.inputSource);if(t===-1)return;let n=T[t];n!==void 0&&(n.update(e.inputSource,e.frame,u||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function re(){r.removeEventListener(`select`,N),r.removeEventListener(`selectstart`,N),r.removeEventListener(`selectend`,N),r.removeEventListener(`squeeze`,N),r.removeEventListener(`squeezestart`,N),r.removeEventListener(`squeezeend`,N),r.removeEventListener(`end`,re),r.removeEventListener(`inputsourceschange`,ie);for(let e=0;e<T.length;e++){let t=E[e];t!==null&&(E[e]=null,T[e].disconnect(t))}te=null,ne=null,b.reset();for(let e in x)delete x[e];e.setRenderTarget(C),_=null,g=null,h=null,r=null,w=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(D.width,D.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(e){u=e},this.getBaseLayer=function(){return g===null?_:g},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(m){if(r=m,r!==null){if(C=e.getRenderTarget(),r.addEventListener(`select`,N),r.addEventListener(`selectstart`,N),r.addEventListener(`selectend`,N),r.addEventListener(`squeeze`,N),r.addEventListener(`squeezestart`,N),r.addEventListener(`squeezeend`,N),r.addEventListener(`end`,re),r.addEventListener(`inputsourceschange`,ie),S.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(D),y&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;S.depth&&(o=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=S.stencil?p:f,a=S.stencil?1020:c);let l={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};h=this.getBinding(),g=h.createProjectionLayer(l),r.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),w=new Te(g.textureWidth,g.textureHeight,{format:d,type:s,depthTexture:new br(g.textureWidth,g.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}else{let n={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:i};_=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),w=new Te(_.framebufferWidth,_.framebufferHeight,{format:d,type:s,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await r.requestReferenceSpace(o),de.setContext(r),de.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function ie(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=E.indexOf(n);r>=0&&(E[r]=null,T[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=E.indexOf(n);if(r===-1){for(let e=0;e<T.length;e++)if(e>=E.length){E.push(n),r=e;break}else if(E[e]===null){E[e]=n,r=e;break}if(r===-1)break}let i=T[r];i&&i.connect(n)}}let ae=new F,I=new F;function oe(e,t,n){ae.setFromMatrixPosition(t.matrixWorld),I.setFromMatrixPosition(n.matrixWorld);let r=ae.distanceTo(I),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function se(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;b.texture!==null&&(b.depthNear>0&&(t=b.depthNear),b.depthFar>0&&(n=b.depthFar)),M.near=A.near=k.near=t,M.far=A.far=k.far=n,(te!==M.near||ne!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),te=M.near,ne=M.far),M.layers.mask=e.layers.mask|6,k.layers.mask=M.layers.mask&3,A.layers.mask=M.layers.mask&5;let i=e.parent,a=M.cameras;se(M,i);for(let e=0;e<a.length;e++)se(a[e],i);a.length===2?oe(M,k,A):M.projectionMatrix.copy(k.projectionMatrix),ce(e,M,i)};function ce(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ee*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(g!==null||_!==null)return l},this.setFoveation=function(e){l=e,g!==null&&(g.fixedFoveation=e),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=e)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(M)},this.getCameraTexture=function(e){return x[e]};let le=null;function ue(t,i){if(m=i.getViewerPose(u||a),v=i,m!==null){let t=m.views;_!==null&&(e.setRenderTargetFramebuffer(w,_.framebuffer),e.setRenderTarget(w));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(_!==null)a=_.getViewport(r);else{let t=h.getViewSubImage(g,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(w,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(w))}let o=j[n];o===void 0&&(o=new Ln,o.layers.enable(n),o.viewport=new B,j[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&y){h=n.getBinding();let e=h.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&b.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&y){e.state.unbindTexture(),h=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=x[n];e||(e=new xr,x[n]=e);let t=h.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<T.length;e++){let t=E[e],n=T[e];t!==null&&n!==void 0&&n.update(t,i,u||a)}le&&le(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),v=null}let de=new xi;de.setAnimationLoop(ue),this.setAnimationLoop=function(e){le=e},this.dispose=function(){}}},ys=new lt,bs=new $e;function xs(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,On(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isMeshBasicMaterial||t.isMeshLambertMaterial?a(e,t):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,ys.copy(o),ys.x*=-1,ys.y*=-1,ys.z*=-1,a.isCubeTexture&&a.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),e.envMapRotation.value.setFromMatrix4(bs.makeRotationFromEuler(ys)),e.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Ss(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(m(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return console.error(`THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(p(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=h(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=h(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?console.warn(`THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.`):console.warn(`THREE.WebGLRenderer: Unsupported uniform value type.`,e),t}function g(t){let n=t.target;n.removeEventListener(`dispose`,g);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:_}}var Cs=class{constructor(e={}){let{canvas:t=le(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:m=!1}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);h=n.getContextAttributes().alpha}else h=a;let g=new Uint32Array(4),_=new Int32Array(4),v=null,y=null,b=[],C=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,T=!1;this._outputColorSpace=x;let D=0,O=0,k=null,ee=-1,A=null,j=new B,M=new B,te=null,ne=new U(0),N=0,P=t.width,re=t.height,ie=1,ae=null,I=null,oe=new B(0,0,P,re),se=new B(0,0,P,re),ce=!1,ue=new dr,pe=!1,me=!1,he=new $e,ge=new F,_e=new B,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function be(){return k===null?ie:1}let R=n;function xe(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r180`),t.addEventListener(`webglcontextlost`,Ke,!1),t.addEventListener(`webglcontextrestored`,qe,!1),t.addEventListener(`webglcontextcreationerror`,Je,!1),R===null){let t=`webgl2`;if(R=xe(t,e),R===null)throw xe(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw console.error(`THREE.WebGLRenderer: `+e.message),e}let Se,Ce,z,we,V,H,Ee,De,Oe,ke,Ae,je,Me,Ne,Pe,Fe,Ie,Le,Re,ze,Be,Ve,He,Ue;function We(){Se=new ta(R),Se.init(),Ve=new ms(R,Se),Ce=new Ai(R,Se,e,Ve),z=new fs(R,Se),Ce.reversedDepthBuffer&&m&&z.buffers.depth.setReversed(!0),we=new ia(R),V=new Xo,H=new ps(R,Se,z,V,Ce,Ve,we),Ee=new Mi(w),De=new ea(w),Oe=new Si(R),He=new Oi(R,Oe),ke=new na(R,Oe,we,He),Ae=new oa(R,ke,Oe,we),Re=new aa(R,Ce,H),Fe=new ji(V),je=new Yo(w,Ee,De,Se,Ce,He,Fe),Me=new xs(w,V),Ne=new es,Pe=new ss(Se),Le=new Di(w,Ee,De,z,Ae,h,l),Ie=new us(w,Ae,Ce),Ue=new Ss(R,we,Ce,z),ze=new ki(R,Se,we),Be=new ra(R,Se,we),we.programs=je.programs,w.capabilities=Ce,w.extensions=Se,w.properties=V,w.renderLists=Ne,w.shadowMap=Ie,w.state=z,w.info=we}We();let Ge=new vs(w,R);this.xr=Ge,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=Se.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Se.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(e){e!==void 0&&(ie=e,this.setSize(P,re,!1))},this.getSize=function(e){return e.set(P,re)},this.setSize=function(e,n,r=!0){if(Ge.isPresenting){console.warn(`THREE.WebGLRenderer: Can't change size while VR device is presenting.`);return}P=e,re=n,t.width=Math.floor(e*ie),t.height=Math.floor(n*ie),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),this.setViewport(0,0,e,n)},this.getDrawingBufferSize=function(e){return e.set(P*ie,re*ie).floor()},this.setDrawingBufferSize=function(e,n,r){P=e,re=n,ie=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.getCurrentViewport=function(e){return e.copy(j)},this.getViewport=function(e){return e.copy(oe)},this.setViewport=function(e,t,n,r){e.isVector4?oe.set(e.x,e.y,e.z,e.w):oe.set(e,t,n,r),z.viewport(j.copy(oe).multiplyScalar(ie).round())},this.getScissor=function(e){return e.copy(se)},this.setScissor=function(e,t,n,r){e.isVector4?se.set(e.x,e.y,e.z,e.w):se.set(e,t,n,r),z.scissor(M.copy(se).multiplyScalar(ie).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(e){z.setScissorTest(ce=e)},this.setOpaqueSort=function(e){ae=e},this.setTransparentSort=function(e){I=e},this.getClearColor=function(e){return e.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(k!==null){let t=k.texture.format;e=t===1033||t===1031||t===1029}if(e){let e=k.texture.type,t=e===1009||e===1014||e===1012||e===1020||e===1017||e===1018,n=Le.getClearColor(),r=Le.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(g[0]=i,g[1]=a,g[2]=o,g[3]=r,R.clearBufferuiv(R.COLOR,0,g)):(_[0]=i,_[1]=a,_[2]=o,_[3]=r,R.clearBufferiv(R.COLOR,0,_))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Ke,!1),t.removeEventListener(`webglcontextrestored`,qe,!1),t.removeEventListener(`webglcontextcreationerror`,Je,!1),Le.dispose(),Ne.dispose(),Pe.dispose(),V.dispose(),Ee.dispose(),De.dispose(),Ae.dispose(),He.dispose(),Ue.dispose(),je.dispose(),Ge.dispose(),Ge.removeEventListener(`sessionstart`,nt),Ge.removeEventListener(`sessionend`,rt),it.stop()};function Ke(e){e.preventDefault(),console.log(`THREE.WebGLRenderer: Context Lost.`),T=!0}function qe(){console.log(`THREE.WebGLRenderer: Context Restored.`),T=!1;let e=we.autoReset,t=Ie.enabled,n=Ie.autoUpdate,r=Ie.needsUpdate,i=Ie.type;We(),we.autoReset=e,Ie.enabled=t,Ie.autoUpdate=n,Ie.needsUpdate=r,Ie.type=i}function Je(e){console.error(`THREE.WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Ye(e){let t=e.target;t.removeEventListener(`dispose`,Ye),Xe(t)}function Xe(e){Ze(e),V.remove(e)}function Ze(e){let t=V.get(e).programs;t!==void 0&&(t.forEach(function(e){je.releaseProgram(e)}),e.isShaderMaterial&&je.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ve);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=pt(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=ke.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;He.setup(i,r,s,n,c);let h,g=ze;if(c!==null&&(h=Oe.get(c),g=Be,g.setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*be()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*be()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh)if(i._multiDrawInstances!==null)de(`THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection.`),g.renderMultiDrawInstances(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount,i._multiDrawInstances);else if(Se.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Oe.get(c).bytesPerElement:1,o=V.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Qe(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ut(e,t,n),e.side=0,e.needsUpdate=!0,ut(e,t,n),e.side=2):ut(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),y=Pe.get(n),y.init(t),C.push(y),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(y.pushLight(e),e.castShadow&&y.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(y.pushLight(e),e.castShadow&&y.pushShadow(e))}),y.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t)if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];Qe(a,n,e),r.add(a)}else Qe(t,n,e),r.add(t)}),y=C.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){if(r.forEach(function(e){V.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0){t(e);return}setTimeout(n,10)}Se.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let et=null;function tt(e){et&&et(e)}function nt(){it.stop()}function rt(){it.start()}let it=new xi;it.setAnimationLoop(tt),typeof self<`u`&&it.setContext(self),this.setAnimationLoop=function(e){et=e,Ge.setAnimationLoop(e),e===null?it.stop():it.start()},Ge.addEventListener(`sessionstart`,nt),Ge.addEventListener(`sessionend`,rt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){console.error(`THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(T===!0)return;if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Ge.enabled===!0&&Ge.isPresenting===!0&&(Ge.cameraAutoUpdate===!0&&Ge.updateCamera(t),t=Ge.getCamera()),e.isScene===!0&&e.onBeforeRender(w,e,t,k),y=Pe.get(e,C.length),y.init(t),C.push(y),he.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),ue.setFromProjectionMatrix(he,E,t.reversedDepth),me=this.localClippingEnabled,pe=Fe.init(this.clippingPlanes,me),v=Ne.get(e,b.length),v.init(),b.push(v),Ge.enabled===!0&&Ge.isPresenting===!0){let e=w.xr.getDepthSensingMesh();e!==null&&at(e,t,-1/0,w.sortObjects)}at(e,t,0,w.sortObjects),v.finish(),w.sortObjects===!0&&v.sort(ae,I),ye=Ge.enabled===!1||Ge.isPresenting===!1||Ge.hasDepthSensing()===!1,ye&&Le.addToRenderList(v,e),this.info.render.frame++,pe===!0&&Fe.beginShadows();let n=y.state.shadowsArray;Ie.render(n,e,t),pe===!0&&Fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let r=v.opaque,i=v.transmissive;if(y.setupLights(),t.isArrayCamera){let n=t.cameras;if(i.length>0)for(let t=0,a=n.length;t<a;t++){let a=n[t];st(r,i,e,a)}ye&&Le.render(e);for(let t=0,r=n.length;t<r;t++){let r=n[t];ot(v,e,r,r.viewport)}}else i.length>0&&st(r,i,e,t),ye&&Le.render(e),ot(v,e,t);k!==null&&O===0&&(H.updateMultisampleRenderTarget(k),H.updateRenderTargetMipmap(k)),e.isScene===!0&&e.onAfterRender(w,e,t),He.resetDefaultState(),ee=-1,A=null,C.pop(),C.length>0?(y=C[C.length-1],pe===!0&&Fe.setGlobalState(w.clippingPlanes,y.state.camera)):y=null,b.pop(),v=b.length>0?b[b.length-1]:null};function at(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)y.pushLight(e),e.castShadow&&y.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||ue.intersectsSprite(e)){r&&_e.setFromMatrixPosition(e.matrixWorld).applyMatrix4(he);let t=Ae.update(e),i=e.material;i.visible&&v.push(e,t,i,n,_e.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||ue.intersectsObject(e))){let t=Ae.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),_e.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),_e.copy(e.boundingSphere.center)),_e.applyMatrix4(e.matrixWorld).applyMatrix4(he)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&v.push(e,t,s,n,_e.z,o)}}else i.visible&&v.push(e,t,i,n,_e.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)at(i[e],t,n,r)}function ot(e,t,n,r){let i=e.opaque,a=e.transmissive,o=e.transparent;y.setupLightsView(n),pe===!0&&Fe.setGlobalState(w.clippingPlanes,n),r&&z.viewport(j.copy(r)),i.length>0&&ct(i,t,n),a.length>0&&ct(a,t,n),o.length>0&&ct(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function st(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[r.id]===void 0&&(y.state.transmissionRenderTarget[r.id]=new Te(1,1,{generateMipmaps:!0,type:Se.has(`EXT_color_buffer_half_float`)||Se.has(`EXT_color_buffer_float`)?u:s,minFilter:o,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:L.workingColorSpace}));let a=y.state.transmissionRenderTarget[r.id],c=r.viewport||j;a.setSize(c.z*w.transmissionResolutionScale,c.w*w.transmissionResolutionScale);let l=w.getRenderTarget(),d=w.getActiveCubeFace(),f=w.getActiveMipmapLevel();w.setRenderTarget(a),w.getClearColor(ne),N=w.getClearAlpha(),N<1&&w.setClearColor(16777215,.5),w.clear(),ye&&Le.render(n);let p=w.toneMapping;w.toneMapping=0;let m=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),y.setupLightsView(r),pe===!0&&Fe.setGlobalState(w.clippingPlanes,r),ct(e,n,r),H.updateMultisampleRenderTarget(a),H.updateRenderTargetMipmap(a),Se.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=a.object,s=a.geometry,c=a.material,l=a.group;if(c.side===2&&o.layers.test(r.layers)){let t=c.side;c.side=1,c.needsUpdate=!0,lt(o,n,r,s,c,l),c.side=t,c.needsUpdate=!0,e=!0}}e===!0&&(H.updateMultisampleRenderTarget(a),H.updateRenderTargetMipmap(a))}w.setRenderTarget(l,d,f),w.setClearColor(ne,N),m!==void 0&&(r.viewport=m),w.toneMapping=p}function ct(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=a.object,s=a.geometry,c=a.group,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&lt(o,t,n,s,l,c)}}function lt(e,t,n,r,i,a){e.onBeforeRender(w,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(w,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,w.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,w.renderBufferDirect(n,t,r,i,e,a),i.side=2):w.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(w,t,n,r,i,a)}function ut(e,t,n){t.isScene!==!0&&(t=ve);let r=V.get(e),i=y.state.lights,a=y.state.shadowsArray,o=i.state.version,s=je.getParameters(e,i.state,a,t,n),c=je.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial?t.environment:null,r.fog=t.fog,r.envMap=(e.isMeshStandardMaterial?De:Ee).get(e.envMap||r.environment),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Ye),l=new Map,r.programs=l);let u=l.get(c);if(u!==void 0){if(r.currentProgram===u&&r.lightsStateVersion===o)return ft(e,s),u}else s.uniforms=je.getUniforms(e),e.onBeforeCompile(s,w),u=je.acquireProgram(s,c),l.set(c,u),r.uniforms=s.uniforms;let d=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(d.clippingPlanes=Fe.uniform),ft(e,s),r.needsLights=ht(e),r.lightsStateVersion=o,r.needsLights&&(d.ambientLightColor.value=i.state.ambient,d.lightProbe.value=i.state.probe,d.directionalLights.value=i.state.directional,d.directionalLightShadows.value=i.state.directionalShadow,d.spotLights.value=i.state.spot,d.spotLightShadows.value=i.state.spotShadow,d.rectAreaLights.value=i.state.rectArea,d.ltc_1.value=i.state.rectAreaLTC1,d.ltc_2.value=i.state.rectAreaLTC2,d.pointLights.value=i.state.point,d.pointLightShadows.value=i.state.pointShadow,d.hemisphereLights.value=i.state.hemi,d.directionalShadowMap.value=i.state.directionalShadowMap,d.directionalShadowMatrix.value=i.state.directionalShadowMatrix,d.spotShadowMap.value=i.state.spotShadowMap,d.spotLightMatrix.value=i.state.spotLightMatrix,d.spotLightMap.value=i.state.spotLightMap,d.pointShadowMap.value=i.state.pointShadowMap,d.pointShadowMatrix.value=i.state.pointShadowMatrix),r.currentProgram=u,r.uniformsList=null,u}function dt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=mo.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ft(e,t){let n=V.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function pt(e,t,n,r,i){t.isScene!==!0&&(t=ve),H.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial?t.environment:null,s=k===null?w.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:S,c=(r.isMeshStandardMaterial?De:Ee).get(r.envMap||o),l=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,u=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),d=!!n.morphAttributes.position,f=!!n.morphAttributes.normal,p=!!n.morphAttributes.color,m=0;r.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(m=w.toneMapping);let h=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,g=h===void 0?0:h.length,_=V.get(r),v=y.state.lights;if(pe===!0&&(me===!0||e!==A)){let t=e===A&&r.id===ee;Fe.setState(r,e,t)}let b=!1;r.version===_.__version?_.needsLights&&_.lightsStateVersion!==v.state.version?b=!0:_.outputColorSpace===s?i.isBatchedMesh&&_.batching===!1||!i.isBatchedMesh&&_.batching===!0||i.isBatchedMesh&&_.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&_.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&_.instancing===!1||!i.isInstancedMesh&&_.instancing===!0||i.isSkinnedMesh&&_.skinning===!1||!i.isSkinnedMesh&&_.skinning===!0||i.isInstancedMesh&&_.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&_.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&_.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&_.instancingMorph===!1&&i.morphTexture!==null?b=!0:_.envMap===c?r.fog===!0&&_.fog!==a||_.numClippingPlanes!==void 0&&(_.numClippingPlanes!==Fe.numPlanes||_.numIntersection!==Fe.numIntersection)?b=!0:_.vertexAlphas===l&&_.vertexTangents===u&&_.morphTargets===d&&_.morphNormals===f&&_.morphColors===p&&_.toneMapping===m?_.morphTargetsCount!==g&&(b=!0):b=!0:b=!0:b=!0:(b=!0,_.__version=r.version);let x=_.currentProgram;b===!0&&(x=ut(r,t,i));let C=!1,T=!1,E=!1,D=x.getUniforms(),O=_.uniforms;if(z.useProgram(x.program)&&(C=!0,T=!0,E=!0),r.id!==ee&&(ee=r.id,T=!0),C||A!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),D.setValue(R,`projectionMatrix`,e.projectionMatrix),D.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=D.map.cameraPosition;t!==void 0&&t.setValue(R,ge.setFromMatrixPosition(e.matrixWorld)),Ce.logarithmicDepthBuffer&&D.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&D.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),A!==e&&(A=e,T=!0,E=!0)}if(i.isSkinnedMesh){D.setOptional(R,i,`bindMatrix`),D.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),D.setValue(R,`boneTexture`,e.boneTexture,H))}i.isBatchedMesh&&(D.setOptional(R,i,`batchingTexture`),D.setValue(R,`batchingTexture`,i._matricesTexture,H),D.setOptional(R,i,`batchingIdTexture`),D.setValue(R,`batchingIdTexture`,i._indirectTexture,H),D.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&D.setValue(R,`batchingColorTexture`,i._colorsTexture,H));let j=n.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0)&&Re.update(i,n,x),(T||_.receiveShadow!==i.receiveShadow)&&(_.receiveShadow=i.receiveShadow,D.setValue(R,`receiveShadow`,i.receiveShadow)),r.isMeshGouraudMaterial&&r.envMap!==null&&(O.envMap.value=c,O.flipEnvMap.value=c.isCubeTexture&&c.isRenderTargetTexture===!1?-1:1),r.isMeshStandardMaterial&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),T&&(D.setValue(R,`toneMappingExposure`,w.toneMappingExposure),_.needsLights&&mt(O,E),a&&r.fog===!0&&Me.refreshFogUniforms(O,a),Me.refreshMaterialUniforms(O,r,ie,re,y.state.transmissionRenderTarget[e.id]),mo.upload(R,dt(_),O,H)),r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(mo.upload(R,dt(_),O,H),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&D.setValue(R,`center`,i.center),D.setValue(R,`modelViewMatrix`,i.modelViewMatrix),D.setValue(R,`normalMatrix`,i.normalMatrix),D.setValue(R,`modelMatrix`,i.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Ue.update(n,x),Ue.bind(n,x)}}return x}function mt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function ht(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(e,t,n){let r=V.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),V.get(e.texture).__webglTexture=t,V.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=V.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0};let gt=R.createFramebuffer();this.setRenderTarget=function(e,t=0,n=0){k=e,D=t,O=n;let r=!0,i=null,a=!1,o=!1;if(e){let s=V.get(e);if(s.__useDefaultFramebuffer!==void 0)z.bindFramebuffer(R.FRAMEBUFFER,null),r=!1;else if(s.__webglFramebuffer===void 0)H.setupRenderTarget(e);else if(s.__hasExternalTextures)H.rebindTextures(e,V.get(e.texture).__webglTexture,V.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(s.__boundDepthTexture!==t){if(t!==null&&V.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);H.setupDepthRenderbuffer(e)}}let c=e.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(o=!0);let l=V.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(i=Array.isArray(l[t])?l[t][n]:l[t],a=!0):i=e.samples>0&&H.useMultisampledRTT(e)===!1?V.get(e).__webglMultisampledFramebuffer:Array.isArray(l)?l[n]:l,j.copy(e.viewport),M.copy(e.scissor),te=e.scissorTest}else j.copy(oe).multiplyScalar(ie).floor(),M.copy(se).multiplyScalar(ie).floor(),te=ce;if(n!==0&&(i=gt),z.bindFramebuffer(R.FRAMEBUFFER,i)&&r&&z.drawBuffers(e,i),z.viewport(j),z.scissor(M),z.setScissorTest(te),a){let r=V.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(o){let r=t;for(let t=0;t<e.textures.length;t++){let i=V.get(e.textures[t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=V.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}ee=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){z.bindFramebuffer(R.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(!Ce.textureFormatReadable(c)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!Ce.textureTypeReadable(l)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&(e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s),R.readPixels(t,n,r,i,Ve.convert(c),Ve.convert(l),a))}finally{let e=k===null?null:V.get(k).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c)if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){z.bindFramebuffer(R.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(!Ce.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!Ce.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,d),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s),R.readPixels(t,n,r,i,Ve.convert(l),Ve.convert(u),0);let f=k===null?null:V.get(k).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,f);let p=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await fe(R,p,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,d),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.deleteBuffer(d),R.deleteSync(p),a}else throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;H.setTexture2D(e,0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()};let _t=R.createFramebuffer(),vt=R.createFramebuffer();this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=null){a===null&&(i===0?a=0:(de(`WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels.`),a=i,i=0));let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Ve.convert(t.format),_=Ve.convert(t.type),v;t.isData3DTexture?(H.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(H.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(H.setTexture2D(t,0),v=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(R.UNPACK_ROW_LENGTH),b=R.getParameter(R.UNPACK_IMAGE_HEIGHT),x=R.getParameter(R.UNPACK_SKIP_PIXELS),S=R.getParameter(R.UNPACK_SKIP_ROWS),C=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,l),R.pixelStorei(R.UNPACK_SKIP_ROWS,u),R.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=V.get(e),r=V.get(t),h=V.get(n.__renderTarget),g=V.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,V.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,V.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,o,s,f,p,o,s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||V.has(e)){let n=V.get(e),r=V.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,_t),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,vt);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,o,s,f,p,o,s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(R.UNPACK_ROW_LENGTH,y),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(R.UNPACK_SKIP_PIXELS,x),R.pixelStorei(R.UNPACK_SKIP_ROWS,S),R.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){V.get(e).__webglFramebuffer===void 0&&H.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?H.setTextureCube(e,0):e.isData3DTexture?H.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?H.setTexture2DArray(e,0):H.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){D=0,O=0,k=null,z.reset(),He.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return E}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=L._getDrawingBufferColorSpace(e),t.unpackColorSpace=L._getUnpackColorSpace()}};function ws(e){return e.kind===`sound`&&typeof e.sound==`string`}function Ts(e,t){return(1/10**((e+(0-e)/t)/20))**.6}var Es=class{player;audioContext;master;groups=new Map;factories=new Map;active=new Map;detachListeners=[];masterGain=.8;constructor(e){this.player=e,this.detachListeners=[e.addTypedEventListener(`cue`,e=>{let{cue:t}=e.detail;ws(t)&&this.start(t,0)}),e.addTypedEventListener(`cueexit`,e=>{let{cue:t}=e.detail;ws(t)&&this.stop(t.id)}),e.addTypedEventListener(`frame`,t=>{if((t.detail.reason===`seek`||t.detail.reason===`init`)&&(this.stopAll(),e.isPlaying))for(let n of e.getActiveCues(`sound`))ws(n)&&n.sustain&&this.start(n,t.detail.time-n.start)}),e.addTypedEventListener(`statechange`,t=>{if(t.detail.state!==`playing`){this.stopAll();return}for(let t of e.getActiveCues(`sound`))ws(t)&&t.sustain&&this.start(t,e.currentTime-t.start)})]}define(e,t){if(!e.trim())throw Error(`Sound names cannot be empty`);return this.factories.set(e,t),this}async unlock(){if(typeof window>`u`)return;let e=window.AudioContext??window.webkitAudioContext;if(e){if(!this.audioContext){this.audioContext=new e,this.master=this.audioContext.createGain(),this.master.gain.value=this.masterGain;let t=this.audioContext.createDynamicsCompressor();t.threshold.value=-6,t.knee.value=0,t.ratio.value=20,t.attack.value=.001,t.release.value=.12;let n=this.audioContext.createGain();n.gain.value=1/Ts(-6,20),this.master.connect(t),t.connect(n),n.connect(this.audioContext.destination)}return this.audioContext.state===`suspended`&&await this.audioContext.resume(),this.audioContext}}setMasterGain(e){return this.masterGain=Math.min(1,Math.max(0,e)),this.master&&this.audioContext&&this.master.gain.setTargetAtTime(this.masterGain,this.audioContext.currentTime,.015),this}setGroupGain(e,t){let n=this.getGroup(e);return n&&this.audioContext&&n.gain.setTargetAtTime(Math.min(2,Math.max(0,t)),this.audioContext.currentTime,.015),this}stopAll(){for(let e of[...this.active.keys()])this.stop(e)}destroy(){this.stopAll();for(let e of this.detachListeners)e();this.detachListeners=[],this.audioContext?.close(),this.audioContext=void 0,this.master=void 0,this.groups.clear()}getGroup(e=`sfx`){if(!this.audioContext||!this.master)return;let t=this.groups.get(e);if(t)return t;let n=this.audioContext.createGain();return n.connect(this.master),this.groups.set(e,n),n}start(e,t){if(this.active.has(e.id)||!this.audioContext)return;let n=this.factories.get(e.sound),r=this.getGroup(e.group);if(!n||!r)return;let i=this.audioContext.createGain();i.gain.value=e.gain??1,i.connect(r);let a=n({audioContext:this.audioContext,output:i,cue:e,offset:Math.max(0,t)}),o=a&&typeof a.stop==`function`?a:void 0;this.active.set(e.id,{handle:o,output:i})}stop(e){let t=this.active.get(e);if(t){this.active.delete(e);try{t.handle?.stop()}finally{t.output.disconnect()}}}};function Ds(e){return Math.min(1,Math.max(0,e))}function q(e,t,n){return e+(t-e)*n}function J(e,t,n){return n<=t?+(e>=n):Ds((e-t)/(n-t))}function Y(e){let t=Ds(e);return t*t*(3-2*t)}function Os(e){let t=Ds(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2}var ks=class extends Event{detail;constructor(e,t){super(e),this.detail=t}};function As(e,t){if(!Number.isFinite(e)||e<0)throw Error(`${t} must be a finite non-negative number`)}function js(e,t){if(!e.id.trim())throw Error(`Timeline ids cannot be empty`);if(As(e.start,`${e.id}.start`),As(e.end,`${e.id}.end`),e.end<=e.start)throw Error(`${e.id}.end must be greater than start`);if(e.end>t)throw Error(`${e.id}.end exceeds the player duration`)}function Ms(e,t,n){return t>=e.start&&(t<e.end||t===n&&e.end===n)}function Ns(e,t=1/0){let n=new Set;return e.map(e=>{if(js(e,t),n.has(e.id))throw Error(`Duplicate voice cue id: ${e.id}`);n.add(e.id);for(let t of[`kind`,`speaker`,`text`,`delivery`])if(typeof e[t]!=`string`||!e[t].trim())throw Error(`${e.id}.${t} must be a non-empty string`);return{...e}})}var Ps=class extends EventTarget{context;duration;loop;requestFrame;cancelFrame;shots=[];cues=[];activeShots=new Set;activeCueIds=new Set;frameHandle;lastFrameMs;timeValue=0;rateValue=1;stateValue=`paused`;constructor(e){if(super(),As(e.duration,`duration`),e.duration===0)throw Error(`duration must be greater than zero`);this.context=e.context,this.duration=e.duration,this.loop=e.loop??!1,this.requestFrame=e.requestFrame??(e=>requestAnimationFrame(e)),this.cancelFrame=e.cancelFrame??(e=>cancelAnimationFrame(e)),this.setPlaybackRate(e.playbackRate??1);for(let t of e.shots??[])this.addShot(t,!1);for(let t of e.cues??[])this.addCue(t,!1);this.reconcile(0,0,`init`,!0)}get currentTime(){return this.timeValue}get playbackRate(){return this.rateValue}get state(){return this.stateValue}get isPlaying(){return this.stateValue===`playing`}addTypedEventListener(e,t,n){let r=t;return this.addEventListener(e,r,n),()=>this.removeEventListener(e,r,n)}addShot(e,t=!0){if(js(e,this.duration),this.shots.some(t=>t.id===e.id))throw Error(`Duplicate shot id: ${e.id}`);return this.shots.push(e),this.shots.sort((e,t)=>e.start-t.start||e.end-t.end||e.id.localeCompare(t.id)),t&&this.reconcile(this.timeValue,this.timeValue,`init`,!0),this}addCue(e,t=!0){if(js(e,this.duration),this.cues.some(t=>t.id===e.id))throw Error(`Duplicate cue id: ${e.id}`);return this.cues.push({...e}),this.cues.sort((e,t)=>e.start-t.start||e.end-t.end||e.id.localeCompare(t.id)),t&&this.reconcile(this.timeValue,this.timeValue,`init`,!0),this}getShots(){return this.shots}getCues(){return this.cues}getActiveCues(e){return this.cues.filter(t=>this.activeCueIds.has(t.id)&&(!e||t.kind===e))}setPlaybackRate(e){if(!Number.isFinite(e)||e<=0||e>16)throw Error(`playbackRate must be greater than 0 and no more than 16`);return this.rateValue=e,this}play(){return this.stateValue===`playing`?this:(this.timeValue>=this.duration&&this.seek(0),this.stateValue=`playing`,this.lastFrameMs=void 0,this.emit(`statechange`,{state:this.stateValue}),this.frameHandle=this.requestFrame(this.onAnimationFrame),this)}pause(){return this.frameHandle!==void 0&&this.cancelFrame(this.frameHandle),this.frameHandle=void 0,this.lastFrameMs=void 0,this.stateValue!==`paused`&&(this.stateValue=`paused`,this.emit(`statechange`,{state:this.stateValue})),this}seek(e){As(e,`seek time`);let t=Math.min(e,this.duration),n=this.timeValue;return this.timeValue=t,this.stateValue===`ended`&&t<this.duration&&(this.stateValue=`paused`),this.reconcile(n,t,`seek`,!0),this}step(e){if(!Number.isFinite(e))throw Error(`step seconds must be finite`);this.pause();let t=this.timeValue;return this.timeValue=Math.min(this.duration,Math.max(0,t+e)),this.reconcile(t,this.timeValue,`step`,!0),this}refresh(){return this.reconcile(this.timeValue,this.timeValue,`init`,!0),this}destroy(){this.pause();let e=this.makeFrame(this.timeValue,this.timeValue,`init`);for(let t of[...this.shots].reverse())this.activeShots.has(t.id)&&t.leave?.(this.shotFrame(t,e));this.activeShots.clear(),this.activeCueIds.clear()}onAnimationFrame=e=>{if(this.stateValue!==`playing`)return;let t=this.timeValue,n=this.lastFrameMs===void 0?0:Math.max(0,Math.min(.25,(e-this.lastFrameMs)/1e3));this.lastFrameMs=e;let r=t+n*this.rateValue;if(r>=this.duration)if(this.timeValue=this.duration,this.reconcile(t,this.duration,`play`),this.loop){let t=r%this.duration,n=this.timeValue;this.timeValue=t,this.reconcile(n,t,`seek`,!0),this.lastFrameMs=e}else{this.stateValue=`ended`,this.frameHandle=void 0,this.lastFrameMs=void 0,this.emit(`statechange`,{state:this.stateValue});return}else this.timeValue=r,this.reconcile(t,r,`play`);this.frameHandle=this.requestFrame(this.onAnimationFrame)};reconcile(e,t,n,r=!1){let i=this.makeFrame(e,t,n),a=new Set(this.shots.filter(e=>Ms(e,t,this.duration)).map(e=>e.id));for(let e of[...this.shots].reverse())this.activeShots.has(e.id)&&!a.has(e.id)&&e.leave?.(this.shotFrame(e,i));for(let e of this.shots)!this.activeShots.has(e.id)&&a.has(e.id)&&e.enter?.(this.shotFrame(e,i));this.activeShots.clear();for(let e of a)this.activeShots.add(e);for(let o of this.shots)a.has(o.id)&&(r||t!==e||n===`play`)&&o.update?.(this.shotFrame(o,i));let o=new Set(this.cues.filter(e=>Ms(e,t,this.duration)).map(e=>e.id)),s=!1;for(let e of this.cues)this.activeCueIds.has(e.id)&&!o.has(e.id)&&(s=!0,this.emit(`cueexit`,{cue:e,frame:i}));for(let r of this.cues)!this.activeCueIds.has(r.id)&&o.has(r.id)&&(s=!0,this.emit(`cueenter`,{cue:r,frame:i})),(t>e&&r.start>=e&&r.start<t||n===`seek`&&r.fireOnSeek&&o.has(r.id))&&this.emit(`cue`,{cue:r,frame:i});this.activeCueIds.clear();for(let e of o)this.activeCueIds.add(e);(s||r)&&this.emit(`activecueschange`,{cues:this.getActiveCues(),frame:i}),this.emit(`frame`,i)}makeFrame(e,t,n){return{context:this.context,time:t,previousTime:e,delta:t-e,duration:this.duration,reason:n}}shotFrame(e,t){return{...t,shot:e,localTime:Math.max(0,t.time-e.start),progress:Ds((t.time-e.start)/(e.end-e.start))}}emit(e,t){this.dispatchEvent(new ks(e,t))}},Fs=class{options;detachFrame;resizeObserver;onWindowResize=()=>this.resize();constructor(e){this.options=e;let t=e.renderer.domElement;e.container.contains(t)||e.container.appendChild(t),this.detachFrame=e.player.addTypedEventListener(`frame`,()=>{e.renderer.render(e.scene,this.camera())}),e.autoResize!==!1&&(typeof ResizeObserver<`u`?(this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(e.container)):typeof window<`u`&&window.addEventListener(`resize`,this.onWindowResize)),this.resize(),e.player.refresh()}resize(){let e=typeof window>`u`?1:window.innerWidth,t=typeof window>`u`?1:window.innerHeight,n=Math.max(1,this.options.container.clientWidth||e||1),r=Math.max(1,this.options.container.clientHeight||t||1),i=Math.min(this.options.maxPixelRatio??2,typeof window>`u`?1:window.devicePixelRatio||1);this.options.renderer.setPixelRatio?.(i),this.options.renderer.setSize(n,r,!1);let a=this.camera();`aspect`in a&&(a.aspect=n/r),a.updateProjectionMatrix?.()}destroy(e=!1){this.detachFrame(),this.resizeObserver?.disconnect(),typeof window<`u`&&window.removeEventListener(`resize`,this.onWindowResize),e&&this.options.renderer.dispose?.()}camera(){return typeof this.options.camera==`function`?this.options.camera():this.options.camera}};function Is(e){let t=Math.max(0,Math.floor(e)),n=Math.floor(t/60);return`${String(n).padStart(2,`0`)}:${String(t%60).padStart(2,`0`)}`}function Ls(e){let t=e;return typeof t.speaker==`string`&&typeof t.text==`string`}function Rs(e){let t=e.container??document.body,n=document.createElement(`div`);n.className=`ab-cinematic-ui${e.className?` ${e.className}`:``}`,n.innerHTML=`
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
      <span class="ab-cinematic-time">00:00 / ${Is(e.player.duration)}</span>
      <input class="ab-cinematic-volume" data-action="volume" type="range" min="0" max="1" step="0.01" value="0.8" aria-label="音量">
      ${e.showFullscreen===!1?``:`<button type="button" data-action="fullscreen" aria-label="全屏">⛶</button>`}
    </div>`,t.appendChild(n);let r=n.querySelector(`[data-action="play"]`),i=n.querySelector(`[data-action="seek"]`),a=n.querySelector(`[data-action="volume"]`),o=n.querySelector(`[data-action="fullscreen"]`),s=n.querySelector(`.ab-cinematic-time`),c=n.querySelector(`.ab-cinematic-subtitle`),l=async()=>{await e.audio?.unlock(),e.player.isPlaying?e.player.pause():e.player.play()},u=()=>{e.player.seek(Number(i.value))},d=()=>{e.audio?.setMasterGain(Number(a.value))},f=()=>void t.requestFullscreen?.();r.addEventListener(`click`,l),i.addEventListener(`input`,u),a.addEventListener(`input`,d),o?.addEventListener(`click`,f);let p=[e.player.addTypedEventListener(`frame`,t=>{i.value=String(t.detail.time),s.textContent=`${Is(t.detail.time)} / ${Is(e.player.duration)}`}),e.player.addTypedEventListener(`statechange`,e=>{r.textContent=e.detail.state===`playing`?`Ⅱ`:`▶`,r.setAttribute(`aria-label`,e.detail.state===`playing`?`暂停`:`播放`)}),e.player.addTypedEventListener(`activecueschange`,e=>{c.textContent=e.detail.cues.filter(Ls).map(e=>`【${e.speaker}】${e.text}`).join(`
`)})];return e.player.refresh(),{root:n,subtitle:c,destroy:()=>{for(let e of p)e();r.removeEventListener(`click`,l),i.removeEventListener(`input`,u),a.removeEventListener(`input`,d),o?.removeEventListener(`click`,f),n.remove()}}}function zs(e){let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function X(...e){let t=2166136261;for(let n of e)t^=Math.floor(n*1e3)|0,t=Math.imul(t,16777619),t^=t>>>13;return t=Math.imul(t^t>>>15,2246822507),((t^t>>>13)>>>0)/4294967296}function Bs(e,t,n,r=0){let i=Math.floor(e),a=Math.floor(t),o=Math.floor(n),s=e=>e*e*(3-2*e),c=s(e-i),l=s(t-a),u=s(n-o),d=(e,t,n)=>{let i=Math.imul(e,374761393)^Math.imul(t,668265263)^Math.imul(n,1540483477)^Math.imul(r+1,974634777);return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296},f=(e,t,n)=>e+(t-e)*n;return f(f(f(d(i,a,o),d(i+1,a,o),c),f(d(i,a+1,o),d(i+1,a+1,o),c),l),f(f(d(i,a,o+1),d(i+1,a,o+1),c),f(d(i,a+1,o+1),d(i+1,a+1,o+1),c),l),u)}var Vs=new Map;function Hs(t){let n=Vs.get(t);if(n)return n;let a=document.createElement(`canvas`);a.width=a.height=32;let o=a.getContext(`2d`),s=zs(t.length*977+t.charCodeAt(0)*31+t.charCodeAt(1));for(let e=0;e<32;e++)for(let n=0;n<32;n++){let r=.93+(s()-.5)*.1;if(t===`wood`){let t=Math.floor(e/6);r=.86+X(t,3)*.12+(X(t,Math.floor(n/5))-.5)*.12+(s()-.5)*.05,e%6==5&&(r*=.62),(n+t*11)%32==0&&(r*=.7)}else if(t===`brick`){let t=Math.floor(e/4);r=.78+X(t,Math.floor((n+t%2*4)/8)%4)*.2+(s()-.5)*.08,(e%4==3||(n+t%2*4)%8==7)&&(r=.52+s()*.08)}else t===`plaster`?r=.9+(Bs(n/5,e/5,0)-.5)*.16+(s()-.5)*.05:t===`concrete`?(r=.84+(Bs(n/4,e/4,1)-.5)*.3+(s()-.5)*.1,(e===0||n===0)&&(r*=.75)):t===`panel`?(r=.94+(s()-.5)*.04,(n%16==0||e%16==0)&&(r=.62),(n%16==2||n%16==14)&&(e%16==2||e%16==14)&&(r=.72)):t===`floor`?(r=.82+X(Math.floor(n/8),Math.floor(e/8))*.14+(s()-.5)*.06,(n%8==0||e%8==0)&&(r=.58)):t===`cloth`&&(r=.92+((n+e)%2?.04:-.04)+(s()-.5)*.05);let i=Math.max(0,Math.min(255,Math.round(r*255)));o.fillStyle=`rgb(${i},${i},${i})`,o.fillRect(n,e,1,1)}let c=new yr(a);return c.magFilter=r,c.minFilter=i,c.wrapS=c.wrapT=e,c.colorSpace=x,Vs.set(t,c),c}var Us=new Dr({vertexColors:!0}),Ws=()=>Us,Gs=new Er({vertexColors:!0,specular:2896184,shininess:14}),Ks=[{n:[1,0,0],c:[[1,0,1],[1,0,0],[1,1,0],[1,1,1]],u:2,v:1},{n:[-1,0,0],c:[[0,0,0],[0,0,1],[0,1,1],[0,1,0]],u:2,v:1},{n:[0,1,0],c:[[0,1,1],[1,1,1],[1,1,0],[0,1,0]],u:0,v:2},{n:[0,-1,0],c:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]],u:0,v:2},{n:[0,0,1],c:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]],u:0,v:1},{n:[0,0,-1],c:[[1,0,0],[0,0,0],[0,1,0],[1,1,0]],u:0,v:1}],Z=class{pos=[];nor=[];col=[];uvs=[];idx=[];box(e,t,n,r,i,a,o,s={}){let c=new U().setHex(o),l=new $e,u=!!(s.yaw||s.pitch||s.roll);u&&l.makeRotationFromEuler(new lt(s.pitch??0,s.yaw??0,s.roll??0,`YXZ`));let d=[r,i,a],f=[e,t,n],p=new F,m=(s.uv??1)/2;for(let o of Ks){let h=this.pos.length/3;for(let h of o.c){let g=[(h[0]-.5)*r,(h[1]-.5)*i,(h[2]-.5)*a];p.set(g[0],g[1],g[2]),u&&p.applyMatrix4(l),this.pos.push(p.x+e,p.y+t,p.z+n),p.set(o.n[0],o.n[1],o.n[2]),u&&p.applyMatrix4(l),this.nor.push(p.x,p.y,p.z);let _=s.ao&&h[1]===0?1-s.ao:1;this.col.push(c.r*_,c.g*_,c.b*_);let v=(g[o.u]+(u?0:f[o.u])+d[o.u])*m,y=(g[o.v]+(u?0:f[o.v])+d[o.v])*m;s.turn?this.uvs.push(y,v):this.uvs.push(v,y)}this.idx.push(h,h+1,h+2,h,h+2,h+3)}return this}geometry(){let e=new un;return e.setAttribute(`position`,new tn(this.pos,3)),e.setAttribute(`normal`,new tn(this.nor,3)),e.setAttribute(`color`,new tn(this.col,3)),e.setAttribute(`uv`,new tn(this.uvs,2)),e.setIndex(this.idx),e}mesh(e=`plain`,t={}){let n=new W(this.geometry(),t.material??new Dr({map:Hs(e),vertexColors:!0}));return n.castShadow=t.cast??!0,n.receiveShadow=t.receive??!0,n}};function qs(e,t,n,r,i){let a=new Jt({color:new U(e).multiplyScalar(t)});return new W(new wn(n,r,i),a)}function Js(e,t,n){e.material.color.set(t).multiplyScalar(n)}var Ys=class{max;mesh;m=new $e;q=new re;e=new lt;p=new F;s=new F;c=new U;n=0;constructor(e,t,n=new wn(1,1,1)){this.max=e,this.mesh=new rr(n,t,e),this.mesh.instanceMatrix.setUsage(35048),this.mesh.setColorAt(0,this.c.set(16777215)),this.mesh.frustumCulled=!1,this.mesh.count=0}begin(){this.n=0}add(e,t,n,r,i,a=1,o=0,s=0){this.n>=this.max||r<=1e-5||(this.p.set(e,t,n),this.s.setScalar(r),this.q.setFromEuler(this.e.set(o,s,o*.7)),this.mesh.setMatrixAt(this.n,this.m.compose(this.p,this.q,this.s)),this.mesh.setColorAt(this.n,this.c.set(i).multiplyScalar(a)),this.n++)}end(){this.mesh.count=this.n,this.mesh.visible=this.n>0,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}},Xs=class{centre;span;size;cubes;seeds;constructor(e,t,n,r,i,a=1){this.centre=t,this.span=n,this.size=r,this.cubes=new Ys(e,new Jt({color:new U(i).multiplyScalar(a),transparent:!0,opacity:.5,depthWrite:!1}));let o=zs(e*13+5);this.seeds=Array.from({length:e},()=>[o(),o(),o(),o(),o()])}update(e){this.cubes.begin();let t=e=>e-Math.floor(e);for(let[n,r,i,a,o]of this.seeds)this.cubes.add(this.centre[0]+(t(n+e*.006*(a-.5))-.5)*this.span[0]+Math.sin(e*.3+o*6)*.05,this.centre[1]+(t(r-e*.008*(.3+o))-.5)*this.span[1],this.centre[2]+(t(i+e*.005*(o-.5))-.5)*this.span[2],this.size*(.5+a),16777215,1,n*6+e*.2,r*6+e*.15);this.cubes.end()}};function Zs(e,t,n,r,i){let a=new Un;for(let o=0;o<3;o++){let s=1-o*.28,c=new Cr(e*s,t*s,n,4,1,!0);c.rotateY(Math.PI/4);let l=c.attributes.position,u=[];for(let e=0;e<l.count;e++){let t=+(l.getY(e)>0);u.push(t,t,t)}c.setAttribute(`color`,new tn(u,3));let d=new W(c,new Jt({color:new U(r).multiplyScalar(i),vertexColors:!0,transparent:!0,blending:2,depthWrite:!1,side:2}));d.position.y=-n/2,a.add(d)}return a}var Qs=new WeakMap;function $s(e){let t=Qs.get(e);return t||Qs.set(e,t={noise:new Map,rooms:new Map}),t}function ec(e,t){let{noise:n}=$s(e),r=n.get(t);if(r)return r;let i=Math.floor(e.sampleRate*5),a=e.createBuffer(1,i,e.sampleRate),o=a.getChannelData(0),s=zs(t.length*71),c=0,l=0,u=0,d=0;for(let e=0;e<i;e++){let n=s()*2-1;t===`white`?o[e]=n*.6:t===`brown`?(c=(c+.02*n)/1.02,o[e]=c*3.2):(l=.99765*l+n*.099046,u=.963*u+n*.2965164,d=.57*d+n*1.0526913,o[e]=(l+u+d+n*.1848)*.16)}return n.set(t,a),a}function tc(e,t){let{rooms:n}=$s(e),r=n.get(t);if(r)return r;let i={vault:{len:2,decay:4.2,damp:.42,early:[.004,.0075,.011,.016,.0215,.028,.037,.049,.061],gain:.95},hall:{len:2.6,decay:2.6,damp:.62,early:[.021,.034,.051,.077],gain:.5},house:{len:.6,decay:11,damp:.6,early:[.006,.011,.018],gain:.4},memory:{len:4.2,decay:1.4,damp:.75,early:[],gain:0}}[t],a=Math.floor(e.sampleRate*i.len),o=e.createBuffer(2,a,e.sampleRate);for(let n=0;n<2;n++){let r=o.getChannelData(n),s=zs(n*911+t.length),c=0;for(let t=0;t<a;t++){let n=t/e.sampleRate,a=Math.min(.96,i.damp+n*.16);c=c*a+(s()*2-1)*(1-a),r[t]=c*Math.exp(-n*i.decay)*Math.min(1,n*90)}i.early.forEach((t,a)=>{let o=Math.floor(t*(1+n*.07)*e.sampleRate);for(let e=0;e<14;e++)r[o+e]=(r[o+e]??0)+(a%2?-1:1)*i.gain*Math.exp(-a*.22)*Math.exp(-e*.32)})}return n.set(t,o),o}var nc=class{ac;dur;off;abs;base;live=[];out;data;constructor(e){this.ac=e.audioContext,this.off=e.offset,this.dur=e.cue.end-e.cue.start,this.abs=e.cue.start,this.base=this.ac.currentTime+.006-e.offset,this.out=e.output,this.data=e.cue.payload??{}}num(e,t){let n=this.data[e];return typeof n==`number`?n:t}at(e){return Math.max(this.ac.currentTime,this.base+e)}curve(e,t){let n=this.off,r=t[0][1];for(let e=1;e<t.length;e++){let[i,a]=t[e],[o,s]=t[e-1];n>=i?r=a:n>o&&(r=s+(a-s)*(n-o)/(i-o))}e.setValueAtTime(r,this.ac.currentTime);for(let[r,i]of t)r>n&&e.linearRampToValueAtTime(i,this.at(r))}gain(e,t=this.out){let n=this.ac.createGain();return typeof e==`number`?n.gain.value=e:this.curve(n.gain,e),n.connect(t),n}filter(e,t,n,r){let i=this.ac.createBiquadFilter();return i.type=e,i.Q.value=n,typeof t==`number`?i.frequency.value=t:this.curve(i.frequency,t),i.connect(r),i}osc(e,t,n,r=0,i=this.dur,a=0){if(i<=this.off)return;let o=this.ac.createOscillator();return o.type=e,o.detune.value=a,typeof t==`number`?o.frequency.value=t:this.curve(o.frequency,t),o.connect(n),o.start(this.at(r)),o.stop(this.at(i)),this.live.push(o),o}noise(e,t,n=0,r=this.dur,i=1){if(r<=this.off)return;let a=this.ac.createBufferSource();a.buffer=ec(this.ac,e),a.loop=!0,a.playbackRate.value=i,a.connect(t),a.start(this.at(n),X(n,this.abs)*4),a.stop(this.at(r)),this.live.push(a)}room(e,t,n=this.out){let r=this.ac.createConvolver();return r.normalize=!0,r.buffer=tc(this.ac,e),r.connect(this.gain(t,n)),r}hit(e,t,n,r,i=.002){if(e+n<=this.off)return;let a=this.ac.createGain(),o=this.at(e);return a.gain.setValueAtTime(1e-4,o),a.gain.linearRampToValueAtTime(t,o+i),a.gain.setTargetAtTime(1e-5,o+i,n/5),a.connect(r),a}ping(e,t,n,r,i,a=`sine`){let o=this.hit(e,n,r,i);o&&this.osc(a,t,o,e,e+r*1.3)}burst(e,t,n,r,i,a,o,s){let c=this.hit(e,a,o,s);c&&this.noise(t,this.filter(n,r,i,c),e,e+o*1.3)}drop(e,t,n,r,i,a){let o=this.hit(e,r,i,a);if(o&&e>=this.off){let r=this.osc(`sine`,t,o,e,e+i*1.3);r?.frequency.setValueAtTime(t,this.at(e)),r?.frequency.exponentialRampToValueAtTime(n,this.at(e+i*.6))}}stop(){for(let e of this.live)try{e.stop()}catch{}}},rc=e=>440*2**((e-69)/12);function ic(e,t,n,r,i,a){let o=rc(n);for(let[n,s,c]of[[1,1,1],[2.004,.34,.7],[2.76,.26,.5],[5.4,.1,.26],[8.93,.045,.14]])e.ping(t,o*n,r*s,i*c,a);e.ping(t,o*1.0035,r*.5,i*.9,a)}function ac(e,t,n,r){let i=Math.round(t+e.abs)%2;e.burst(t,`white`,`bandpass`,i?2500:1950,5,n*1.4,.035,r),e.ping(t,i?1240:980,n*.35,.05,r,`triangle`),e.drop(t,210,120,n*.4,.05,r)}var oc={drone(e){let t=e.num(`level`,.2)*.2,n=e.num(`attack`,3),r=e.num(`release`,3),i=e.gain([[0,0],[n,t],[Math.max(n,e.dur-r),t],[e.dur,0]]),a=rc(e.num(`note`,26));[1,1.498,2.003,3.01].forEach((t,n)=>{let r=e.gain([1,.55,.3,.07][n],i);e.osc(`sine`,a*t,r),e.osc(`sine`,a*t*1.004,r)}),e.noise(`brown`,e.filter(`lowpass`,130,.5,e.gain(.35,i)))},pad(e){let t=e.num(`level`,.1)*.8,n=e.num(`attack`,3),r=e.num(`release`,3),i=e.gain([[0,0],[n,t],[Math.max(n,e.dur-r),t*.9],[e.dur,0]]),a=e.filter(`lowpass`,[[0,e.num(`dark`,420)],[e.dur*.6,e.num(`bright`,900)],[e.dur,e.num(`dark`,420)]],.4,i),o=e.room(`memory`,.8,i);a.connect(o);for(let t of e.data.notes??[50]){for(let n of[-6,5])e.osc(`triangle`,rc(t),e.gain(.28,a),0,e.dur,n);e.osc(`sawtooth`,rc(t),e.gain(.045,a),0,e.dur,2)}},bells(e){let t=e.num(`level`,.1),n=e.num(`decay`,4.5),r=e.gain(.7),i=e.room(`memory`,1.1),a=e.gain(1,r);a.connect(i);for(let[r,i,o]of e.data.notes)ic(e,r,i,t*(o??1),n,a)},pulse(e){let t=e.num(`level`,.2),n=e.num(`step`,.625),r=e.gain([[0,0],[2,t],[e.dur-1.2,t],[e.dur,0]]),i=[38,38,41,38,45,43,41,36];for(let t=0;t*n<e.dur-.3;t++){let a=t*n;if(a<e.off)continue;let o=rc(i[Math.floor(t/2)%i.length]),s=e.hit(a,t%2?.45:.9,.42,r,.006);s&&e.osc(`sawtooth`,o,e.filter(`lowpass`,t%4==0?620:340,3,s),a,a+.55),t%2&&e.burst(a,`white`,`highpass`,6500,.7,.05,.045,r)}},heart(e){let t=e.num(`from`,62),n=e.num(`to`,84),r=e.num(`level`,.4),i=e.filter(`lowpass`,170,.8,e.gain([[0,0],[1.5,r],[e.dur-.05,r*e.num(`swell`,1)],[e.dur,0]])),a=.2;for(;a<e.dur;)a>=e.off&&(e.drop(a,78,42,1,.2,i),e.drop(a+.2,64,38,.6,.18,i)),a+=60/(t+(n-t)*a/e.dur)},tone(e){let t=e.num(`level`,.02),n=e.gain([[0,0],[e.num(`attack`,.5),t],[e.dur*.4,t*.7],[e.dur,0]]);e.osc(`sine`,e.num(`freq`,3950),n),e.osc(`sine`,e.num(`freq`,3950)*1.487,e.gain(.25,n))},breath(e){let t=e.num(`level`,.2),n=e.num(`cycle`,4.4),r=e.data.hold,i=e.gain([[0,0],[.4,1],[Math.max(.5,e.dur-.4),1],[e.dur,0]]);e.osc(`sine`,118,e.gain(.012,i)),e.noise(`pink`,e.filter(`bandpass`,420,.6,e.gain(.035,i)));for(let a=.3;a<e.dur-.6;a+=n){if(r&&a>r[0]-1.4&&a<r[1])continue;let o=n*.34,s=n*.42,c=a+o+n*.06;if(c+s<e.off)continue;let l=t*(.85+X(a,e.abs)*.3),u=e.gain([[0,0],[a,0],[a+o*.55,l*.8],[a+o,0],[e.dur,0]],i);e.noise(`pink`,e.filter(`bandpass`,[[0,900],[a,900],[a+o,1750]],1.3,u),a,a+o+.05);let d=e.gain([[0,0],[c,0],[c+s*.2,l],[c+s,0],[e.dur,0]],i);e.noise(`pink`,e.filter(`bandpass`,[[0,980],[c,980],[c+s,430]],.9,d),c,c+s+.05),e.burst(c-.05,`white`,`bandpass`,2100,4,l*.25,.03,i)}},carrier(e){let t=e.num(`level`,.05),n=e.filter(`bandpass`,1500,.9,e.gain([[0,0],[.03,t],[e.dur-.04,t],[e.dur,0]]));e.noise(`white`,n),e.ping(0,1320,t*1.2,.06,e.out,`square`),e.burst(0,`white`,`bandpass`,2200,2,t*5,.05,e.out),e.burst(e.dur-.07,`white`,`bandpass`,1700,2,t*6,.06,e.out)},radiooff(e){e.burst(0,`white`,`bandpass`,1500,1,.25,.09,e.out),e.ping(.02,420,.16,.05,e.out,`triangle`),e.drop(.02,300,120,.3,.07,e.out)},conducted(e){let t=e.num(`level`,.8),n=e.filter(`lowpass`,260,1.2,e.gain(t));for(let t of e.data.times)e.drop(t,96,38,1,.24,n),e.burst(t,`brown`,`lowpass`,220,.8,.9,.1,n),e.ping(t+.012,187,.16,.12,n)},handling(e){let t=e.num(`level`,.5),n=e.filter(`lowpass`,e.num(`cut`,700),.9,e.gain(t));for(let[t,r,i]of e.data.taps)e.drop(t,r,r*.5,i,.09,n),e.burst(t,`white`,`bandpass`,r*4,3,i*.6,.03,n),e.ping(t+.004,r*5.3,i*.12,.09,n)},magnet(e){let t=e.filter(`lowpass`,1100,.8,e.gain(.9));e.drop(0,240,70,.9,.16,t),e.burst(0,`white`,`bandpass`,1300,3,.8,.04,t);for(let[n,r]of[[612,.2],[1487,.1],[2210,.05]])e.ping(.003,n,r,.5,t)},frost(e){let t=zs(8);for(let n=0;n<42;n++){let n=.2+t()*(e.dur-.5);n>e.off&&e.burst(n,`white`,`bandpass`,3800+t()*3600,14,.05+t()*.07,.03,e.out)}},thruster(e){let t=e.gain([[0,0],[.12,1],[e.dur-1.6,.8],[e.dur,0]]);e.noise(`brown`,e.filter(`lowpass`,210,.7,e.gain(.75,t))),e.noise(`pink`,e.filter(`bandpass`,480,.8,e.gain(.16,t))),e.osc(`sine`,47,e.gain(.2,t))},decompress(e){let t=e.gain([[0,0],[.02,1],[.35,.75],[e.dur-.12,.05],[e.dur,0]]),n=e.filter(`lowpass`,[[0,9e3],[.4,5200],[e.dur,140]],.6,t);e.noise(`white`,e.filter(`bandpass`,[[0,2600],[e.dur,900]],.8,e.gain(.8,n))),e.drop(0,170,44,1,.18,n),e.burst(0,`white`,`highpass`,2500,.7,.8,.03,n),e.drop(.12,150,44,.7,.16,n),e.drop(.3,160,44,.7,.16,n);for(let t=0;t<9;t++){let r=.24+t*.16,i=e.gain([[0,0],[r,0],[r+.005,.26],[r+.08,.26],[r+.085,0],[e.dur,0]],n);e.osc(`square`,1080,i,r,r+.09)}},shutter(e){e.burst(0,`white`,`bandpass`,3600,1.2,.9,.022,e.out),e.burst(.052,`white`,`bandpass`,2500,1.4,.7,.03,e.out),e.drop(0,320,130,.35,.05,e.out);let t=e.gain([[0,0],[.02,.05],[e.dur,0]]);e.osc(`sine`,[[0,5200],[e.dur,9200]],t)},ticks(e){let t=e.num(`level`,.4),n=e.num(`swell`,1),r=e.room(`memory`,.6);for(let i=0;i<e.dur;i+=1){let a=e.gain(t*(1+(n-1)*i/e.dur));a.connect(r),ac(e,i,1,a)}},lane(e){let t=e.gain([[0,0],[1,1],[e.dur-.6,1],[e.dur,0]]),n=e.filter(`bandpass`,[[0,320],[e.dur*.4,540],[e.dur*.7,380],[e.dur,460]],.7,e.gain(.36,t));e.noise(`pink`,n),e.noise(`brown`,e.filter(`lowpass`,160,.5,e.gain(.4,t)));let r=e.room(`hall`,.5);for(let t of[1.7,1.86,2.02])e.ping(t,2350,.03,.3,r),e.ping(t,3120,.02,.22,r)},steps(e){let t=e.num(`level`,.3),n=e.num(`body`,150),r=e.num(`grit`,1800),i=e.room(e.data.room??`house`,.35),a=e.gain(t);a.connect(i);for(let t of e.data.times)e.drop(t,n,n*.5,.8,.09,a),e.burst(t+.004,`white`,`bandpass`,r,1.2,.3,.06,a),e.burst(t+.09,`pink`,`bandpass`,r*.7,1.4,.3,.08,a)},door(e){let t=e.room(`house`,.5),n=e.gain(.7);n.connect(t);let r=e.gain([[0,0],[.1,.12],[e.dur*.45,.05],[e.dur-.22,.09],[e.dur-.18,0]],n);e.osc(`sawtooth`,[[0,92],[e.dur*.3,134],[e.dur*.6,101],[e.dur,156]],e.filter(`bandpass`,[[0,900],[e.dur,1500]],7,r));let i=e.dur-.2;e.drop(i,130,58,.9,.18,n),e.burst(i,`pink`,`lowpass`,900,.8,.9,.1,n),e.burst(i+.07,`white`,`bandpass`,2600,4,.4,.03,n)},house(e){let t=e.gain([[0,0],[.8,1],[e.dur-.5,1],[e.dur,0]]);e.noise(`brown`,e.filter(`lowpass`,240,.5,e.gain(.12,t))),e.osc(`sine`,100,e.gain(.006,t));let n=e.room(`house`,.5,t),r=e.gain(e.num(`tick`,.11),t);r.connect(n);let i=Math.ceil(e.abs)-e.abs;for(let t=i;t<e.dur-.1;t+=1)t+.1>e.off&&ac(e,t,1,r)},wireless(e){let t=e.gain([[0,0],[.15,1],[e.dur-(e.data.click?.03:.8),1],[e.dur,0]]),n=e.filter(`bandpass`,1250,.8,t);e.noise(`pink`,e.gain(.12,n)),e.osc(`sawtooth`,100,e.gain(.02,n)),e.osc(`sine`,[[0,1480],[e.dur*.5,1610],[e.dur,1390]],e.gain(.012,n));let r=zs(Math.floor(e.abs));for(let t=0;t<e.dur*7;t++){let t=r()*e.dur;t>e.off&&e.burst(t,`white`,`bandpass`,1800+r()*1800,2,.1*r(),.012,n)}e.data.click&&e.drop(e.dur-.05,700,200,.3,.05,e.out)},pour(e){let t=e.gain([[0,0],[.25,.5],[e.dur-.3,.5],[e.dur,0]]);e.noise(`white`,e.filter(`bandpass`,[[0,900],[e.dur,2100]],2.2,e.gain(.2,t)));let n=zs(3);for(let r=0;r<e.dur*26;r++){let r=.1+n()*(e.dur-.3);if(r<e.off)continue;let i=500+r/e.dur*900+n()*700,a=e.hit(r,.07+n()*.08,.07,t);a&&e.osc(`sine`,[[0,i],[r,i],[r+.07,i*1.35]],a,r,r+.09)}},clink(e){let t=e.room(`house`,.4);for(let[n,r,i]of[[2630,.2,.4],[4120,.12,.28],[6890,.06,.16]])e.ping(0,n,r,i,t),e.ping(0,n,r,i,e.out);e.burst(0,`white`,`highpass`,4e3,.7,.2,.012,e.out)},stonedown(e){let t=e.room(`house`,.6),n=e.gain(.9);n.connect(t),e.drop(0,128,46,1,.26,n),e.burst(0,`pink`,`lowpass`,1400,.8,.8,.05,n);for(let[t,r,i]of[[742,.12,.7],[1893,.07,.5],[3310,.03,.3]])e.ping(.002,t*e.num(`pitch`,1),r,i,n);e.burst(.1,`white`,`bandpass`,3e3,3,.08,.03,n)},cloth(e){let t=e.gain([[0,0],[e.dur*.3,.2],[e.dur*.5,.06],[e.dur*.7,.16],[e.dur,0]]);e.noise(`pink`,e.filter(`bandpass`,2400,.7,t))},hall(e){let t=e.gain([[0,0],[.4,1],[e.dur-.05,1],[e.dur,0]]);e.noise(`brown`,e.filter(`lowpass`,180,.5,e.gain(.3,t))),e.osc(`sawtooth`,100,e.filter(`bandpass`,1200,3,e.gain(.05,t))),e.osc(`sine`,50,e.gain(.03,t))},spindle(e){let t=e.num(`up`,2),n=e.gain([[0,0],[.2,.3],[t,1],[e.dur-.05,1],[e.dur,0]]),r=[[0,22],[t,148],[e.dur,151]],i=r.map(([e,t])=>[e,t*3.98]),a=e.filter(`lowpass`,[[0,300],[t,1300]],.7,n);e.osc(`sawtooth`,r,e.gain(.09,a)),e.osc(`sawtooth`,r.map(([e,t])=>[e,t*1.503]),e.gain(.04,a)),e.osc(`sine`,i,e.gain(.035,n)),e.noise(`pink`,e.filter(`bandpass`,700,.8,e.gain(.07,a))),e.burst(.02,`white`,`bandpass`,1600,2,.3,.05,e.out)},cutting(e){let t=e.num(`level`,.5),n=e.room(`hall`,.35),r=e.gain([[0,0],[.05,t],[e.dur-.06,t],[e.dur,0]]);r.connect(n);let i=e.gain(.62,r),a=e.gain(.36,i.gain);e.osc(`sawtooth`,24,a);for(let[t,n,r]of[[2850,9,1.5],[4300,12,1.1],[6700,8,.6],[1150,3,.35]])e.noise(`white`,e.filter(`bandpass`,[[0,t],[e.dur*.5,t*1.07],[e.dur,t*.96]],n,e.gain(r*.5,i)));e.osc(`sawtooth`,[[0,2210],[e.dur,2350]],e.filter(`bandpass`,2300,14,e.gain(.05,i))),e.noise(`brown`,e.filter(`lowpass`,300,1,e.gain(.5,i)))},pieces(e){let t=e.room(`hall`,.4),n=e.gain(.5);n.connect(t),e.data.times.forEach((t,r)=>{let i=1560*2**([0,3,5,7,10,12][r%6]/12)*(1+Math.floor(r/6)*.012);e.ping(t,i,.16,.32,n),e.ping(t,i*2.71,.07,.18,n),e.burst(t,`white`,`bandpass`,3200,2,.3,.018,n),e.drop(t,190,90,.3,.06,n)})},sweep(e){for(let[t,n,r]of e.data.strokes){let i=e.gain([[0,0],[t,0],[t+(n-t)*.25,r],[n,0],[e.dur,0]]);e.noise(`white`,e.filter(`bandpass`,[[0,1900],[t,1900],[n,3600]],.8,i),t,n);let a=zs(Math.floor(t*100));for(let i=0;i<30;i++){let i=t+a()*(n-t);i>e.off&&e.ping(i,3200+a()*4200,.02*r*5,.05,e.out)}}},breaker(e){let t=e.room(e.data.room??`hall`,.6),n=e.gain(e.num(`level`,.8));n.connect(t),e.drop(0,260,80,.9,.1,n),e.burst(0,`white`,`bandpass`,1700,2,.8,.03,n),e.burst(.045,`white`,`bandpass`,2700,3,.4,.02,n)},cellar(e){let t=e.gain([[0,0],[.5,1],[e.dur-.4,1],[e.dur,0]]);e.osc(`sawtooth`,100,e.filter(`bandpass`,600,5,e.gain(.045,t))),e.noise(`brown`,e.filter(`lowpass`,140,.6,e.gain(.3,t)));let n=e.room(`vault`,.5,t);for(let t=2.2;t<e.dur;t+=5.3)t>e.off&&(e.ping(t,1330,.05,.09,n),e.ping(t+.02,1720,.03,.07,n))},pliers(e){let t=e.room(`vault`,.12),n=e.gain(.8);n.connect(t),e.burst(0,`white`,`bandpass`,2300,4,.4,.03,n);let r=e.gain([[0,0],[.4,0],[.5,.1],[e.num(`pop`,1.6)-.05,.16],[e.num(`pop`,1.6),0]],n);e.osc(`sawtooth`,[[0,340],[.6,390],[1,330],[1.6,470]],e.filter(`bandpass`,2100,9,r));let i=e.num(`pop`,1.6);e.drop(i,520,150,.7,.07,n),e.burst(i,`white`,`bandpass`,1500,1.5,.7,.04,n),e.ping(i+.005,3420,.08,.3,n)},seat(e){let t=e.gain(.8);t.connect(e.room(`vault`,.12)),e.burst(0,`pink`,`bandpass`,700,2,.5,.09,t),e.drop(.05,340,120,.7,.07,t),e.ping(.05,1980,.08,.35,t)},action(e){let t=e.gain(e.num(`level`,.8));t.connect(e.room(`vault`,.3));for(let[n,r,i]of e.data.taps)e.burst(n,`white`,`bandpass`,r,2.4,i,.03,t),e.drop(n,330,110,i*.7,.05,t),e.ping(n+.003,r*1.31,i*.12,.16,t),e.ping(n+.003,r*2.07,i*.06,.1,t)},gunshot(e){let t=e.gain(1),n=e.ac.createWaveShaper(),r=new Float32Array(1024);for(let e=0;e<1024;e++)r[e]=Math.tanh((e/511.5-1)*2.6);n.curve=r,n.connect(t),n.connect(e.room(`vault`,1.9)),e.burst(0,`white`,`highpass`,1200,.5,1.5,.03,n),e.burst(.001,`white`,`lowpass`,3400,.6,1.5,.16,n),e.burst(.004,`brown`,`lowpass`,480,.8,1.6,.4,n),e.drop(0,190,38,1.5,.34,n);for(let t=1;t<6;t++)e.burst(.021*t,`white`,`bandpass`,1500-t*130,.8,.8/t,.05,n)},thump(e){let t=e.gain(.8);e.drop(0,150,55,.9,.14,t),e.burst(0,`pink`,`lowpass`,700,.8,.9,.07,t)},wet(e){let t=e.gain([[0,0],[.1,.35],[e.dur*.6,.14],[e.dur,0]]);e.noise(`pink`,e.filter(`bandpass`,[[0,500],[e.dur,1400]],2.6,t));let n=zs(12);for(let t=0;t<16;t++)e.burst(.05+n()*e.dur*.8,`white`,`bandpass`,700+n()*1400,5,.2*n(),.03,e.out)},gravel(e){let t=zs(e.num(`seed`,5)),n=e.num(`level`,.4),r=e.gain(n);r.connect(e.room(`vault`,.12));let i=e.num(`grains`,60);for(let n=0;n<i;n++){let n=t()**+e.num(`shape`,1.4)*(e.dur-.15),i=1500+t()*4200;n<e.off||(e.burst(n,`white`,`bandpass`,i,6,.3+t()*.6,.02+t()*.02,r),t()>.6&&e.ping(n,i*.8,.06,.06,r))}},vent(e){let t=e.gain([[0,0],[.5,1],[e.dur-.5,1],[e.dur,0]]);e.noise(`pink`,e.filter(`bandpass`,380,.6,e.gain(.18,t))),e.noise(`brown`,e.filter(`lowpass`,120,.6,e.gain(.4,t))),e.osc(`sine`,232,e.gain(.008,t))},locator(e){let t=e.num(`level`,.09);for(let n=Math.ceil(e.abs/1.25);n*1.25<e.abs+e.dur-.1;n++){let r=n*1.25-e.abs;r<e.off||(e.ping(r,1318,t,.14,e.out),e.ping(r+.07,1976,t*.6,.12,e.out))}},latch(e){let t=e.gain(.6);e.burst(0,`white`,`bandpass`,1900,2,.6,.03,t),e.drop(0,260,110,.6,.06,t),e.burst(.08,`white`,`bandpass`,2900,3,.35,.02,t)}};Object.keys(oc);function sc(e){for(let[t,n]of Object.entries(oc))e.define(t,e=>{let t=new nc(e);return n(t),{stop:()=>t.stop()}})}var cc=()=>({exposure:1,bloom:.55,threshold:1,saturation:1,contrast:1.04,lift:[0,0,0],gain:[1,1,1],vignette:.5,grain:.035,aberration:0,fade:0,flash:0,scope:0,still:0,frost:0}),lc=2.39,uc=`
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,dc=`
varying vec2 vUv; uniform sampler2D tex; uniform vec2 texel; uniform float threshold;
vec3 tap(vec2 o){ return min(texture2D(tex, vUv + o*texel).rgb, vec3(24.0)); }
void main(){
  vec3 c = (tap(vec2(-1.,-1.))+tap(vec2(1.,-1.))+tap(vec2(-1.,1.))+tap(vec2(1.,1.)))*0.25;
  float l = max(c.r, max(c.g, c.b));
  float k = max(0.0, l - threshold) / max(l, 1e-4);
  gl_FragColor = vec4(c*k, 1.0);
}`,fc=`
varying vec2 vUv; uniform sampler2D tex; uniform vec2 texel;
void main(){
  vec3 c = texture2D(tex, vUv).rgb*4.0;
  c += texture2D(tex, vUv+vec2(-1.,-1.)*texel).rgb + texture2D(tex, vUv+vec2(1.,-1.)*texel).rgb;
  c += texture2D(tex, vUv+vec2(-1.,1.)*texel).rgb + texture2D(tex, vUv+vec2(1.,1.)*texel).rgb;
  gl_FragColor = vec4(c/8.0, 1.0);
}`,pc=`
varying vec2 vUv; uniform sampler2D tex; uniform sampler2D base; uniform vec2 texel;
void main(){
  vec3 c = vec3(0.0);
  c += texture2D(tex, vUv+vec2(-2.,0.)*texel).rgb + texture2D(tex, vUv+vec2(2.,0.)*texel).rgb;
  c += texture2D(tex, vUv+vec2(0.,-2.)*texel).rgb + texture2D(tex, vUv+vec2(0.,2.)*texel).rgb;
  c += (texture2D(tex, vUv+vec2(-1.,-1.)*texel).rgb + texture2D(tex, vUv+vec2(1.,1.)*texel).rgb)*2.0;
  c += (texture2D(tex, vUv+vec2(1.,-1.)*texel).rgb + texture2D(tex, vUv+vec2(-1.,1.)*texel).rgb)*2.0;
  gl_FragColor = vec4(texture2D(base, vUv).rgb + c/12.0, 1.0);
}`,mc=`
varying vec2 vUv;
uniform sampler2D tex; uniform sampler2D bloomTex;
uniform float exposure, bloom, saturation, contrast, vignette, grain, aberration, fade, flash, scope, still, frost, time, aspect;
uniform vec3 lift, gain; uniform vec2 res;
float hash(vec2 p){ vec3 q = fract(vec3(p.xyx)*0.1031); q += dot(q, q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec3 aces(vec3 x){ return clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14), 0.0, 1.0); }
void main(){
  vec2 p = (vUv-0.5)*vec2(aspect,1.0);
  float r2 = dot(p,p);
  vec3 c;
  if (aberration > 0.0005) {
    vec2 o = (vUv-0.5)*aberration*(0.3+r2);
    c = vec3(texture2D(tex, vUv+o).r, texture2D(tex, vUv).g, texture2D(tex, vUv-o).b);
  } else c = texture2D(tex, vUv).rgb;
  c += texture2D(bloomTex, vUv).rgb*bloom;
  c *= exposure;
  c *= mix(1.0, smoothstep(1.55, 0.15, r2*0.9), vignette);
  c = aces(c*gain);
  c = c + lift*(1.0-c);
  float l = dot(c, vec3(0.2126,0.7152,0.0722));
  c = mix(vec3(l), c, saturation);
  c = clamp((c-0.18)*contrast+0.18, 0.0, 1.0);
  c = mix(c*12.92, 1.055*pow(max(c,vec3(1e-5)), vec3(1.0/2.4))-0.055, step(vec3(0.0031308), c));
  if (still > 0.0) {
    float g = dot(c, vec3(0.3,0.59,0.11));
    g = smoothstep(0.02, 0.86, g);
    c = mix(c, vec3(g)*vec3(1.02,0.98,0.9)+0.03, still);
  }
  if (frost > 0.0) {
    vec2 q = floor(vUv*vec2(aspect,1.0)*54.0);
    float e = max(abs(vUv.x-0.5)*1.9, abs(vUv.y-0.5)*2.0);
    float f = smoothstep(1.02-frost*0.45, 1.06, e + (hash(q)-0.5)*0.34);
    c = mix(c, vec3(0.70,0.78,0.86), f*f*0.34*step(0.3, hash(q+7.0)));
  }
  if (scope > 0.0) {
    // The tube is stepped like everything else in this world.
    vec2 q = (floor(p*96.0)+0.5)/96.0;
    float r = length(q);
    float inside = step(r, 0.455);
    float rim = step(r, 0.47)*(1.0-inside);
    vec2 a = abs(p);
    float px = 1.35/res.y;
    float cross = max(step(a.x, px)*step(0.03, a.y), step(a.y, px)*step(0.03, a.x));
    float heavy = max(step(a.x, px*3.0)*step(0.24, a.y), step(a.y, px*3.0)*step(0.24, a.x));
    vec2 m = abs(fract(p/0.045+0.5)-0.5)*0.045;
    float mil = max(step(a.x, 0.007)*step(m.y, px)*step(0.04, a.y), step(a.y, 0.007)*step(m.x, px)*step(0.04, a.x))*step(max(a.x,a.y), 0.235);
    float centre = step(max(a.x,a.y), px*1.7);
    c *= mix(1.0, 0.72+0.28*smoothstep(0.47, 0.30, r), scope);
    c = mix(c, vec3(0.012), max(max(cross, heavy), mil)*0.92*scope*inside);
    c = mix(c, vec3(0.95,0.16,0.10), centre*scope);
    c = mix(c, vec3(0.035,0.04,0.05)*rim, (1.0-inside)*scope);
  }
  float gr = hash(floor(vUv*res) + floor(time*24.0)*17.13) - 0.5;
  c += gr*grain*(1.0-0.55*l);
  c = mix(c, vec3(1.0,0.985,0.95), flash);
  c *= 1.0-fade;
  gl_FragColor = vec4(c, 1.0);
}`,hc=5,gc=class{stage;renderer;domElement;software;forcedScale;quad;quadScene=new qn;quadCam=new ri(-1,1,1,-1,0,1);mats;main;chain=[];ups=[];width=1;height=1;ratio=1;motionScale;scale=1;lastMs=0;ema=16;settle=0;constructor(e){this.stage=e,this.renderer=new Cs({antialias:!1,powerPreference:`high-performance`,stencil:!1}),this.renderer.toneMapping=0,this.renderer.shadowMap.enabled=!0,this.renderer.autoClear=!1,this.domElement=this.renderer.domElement;let t=this.renderer.getContext(),n=t.getExtension(`WEBGL_debug_renderer_info`),r=n?String(t.getParameter(n.UNMASKED_RENDERER_WEBGL)):``;this.software=/swiftshader|llvmpipe|software|basic render/i.test(r),this.forcedScale=Number(new URLSearchParams(location.search).get(`scale`))||0,this.motionScale=this.software?.6:1,this.renderer.shadowMap.type=+!this.software;let i=(e,t)=>new Mn({vertexShader:uc,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1});this.mats={pre:i(dc,{tex:{value:null},texel:{value:new P},threshold:{value:1}}),down:i(fc,{tex:{value:null},texel:{value:new P}}),up:i(pc,{tex:{value:null},base:{value:null},texel:{value:new P}}),grade:i(mc,{tex:{value:null},bloomTex:{value:null},exposure:{value:1},bloom:{value:.5},saturation:{value:1},contrast:{value:1},vignette:{value:.5},grain:{value:.03},aberration:{value:0},fade:{value:0},flash:{value:0},scope:{value:0},still:{value:0},frost:{value:0},time:{value:0},aspect:{value:lc},res:{value:new P(1,1)},lift:{value:new F},gain:{value:new F(1,1,1)}})},this.quad=new W(new wr(2,2),this.mats.grade),this.quad.frustumCulled=!1,this.quadScene.add(this.quad)}setPixelRatio(e){this.ratio=e,this.renderer.setPixelRatio(e)}setSize(e,t){this.width=e,this.height=t,this.renderer.setSize(e,t,!1),this.allocate()}picture(){let e=Math.min(this.width,this.height*lc),t=Math.min(this.height,this.width/lc);return{x:(this.width-e)/2,y:(this.height-t)/2,w:e,h:t}}allocate(){this.main?.dispose();for(let e of[...this.chain,...this.ups])e.dispose();this.chain=[],this.ups=[];let e=this.picture(),t=Math.max(2,Math.round(e.w*this.ratio*this.scale)),n=Math.max(2,Math.round(e.h*this.ratio*this.scale));this.main=new Te(t,n,{type:u,samples:4,depthBuffer:!0});for(let e=0;e<hc;e++){let r=2**(e+1),i=Math.max(2,Math.round(t/r)),a=Math.max(2,Math.round(n/r));this.chain.push(new Te(i,a,{type:u,depthBuffer:!1})),e<4&&this.ups.push(new Te(i,a,{type:u,depthBuffer:!1}))}}pass(e,t){this.quad.material=e,this.renderer.setRenderTarget(t),this.renderer.render(this.quadScene,this.quadCam)}render(){let e=this.forcedScale||(this.stage.playing?this.motionScale:1);if(e!==this.scale&&(this.scale=e,this.allocate()),!this.main)return;let{scene:t,camera:n,look:r,glanceYaw:i,glancePitch:a}=this.stage;n.aspect=lc,n.updateProjectionMatrix();let o=this.renderer;if(o.setRenderTarget(this.main),o.setClearColor(0,1),o.clear(),r.fade<.999){let e=n.quaternion.clone();n.rotateY(i),n.rotateX(a),o.render(t,n),n.quaternion.copy(e)}let{pre:s,down:c,up:l,grade:u}=this.mats;s.uniforms.tex.value=this.main.texture,s.uniforms.texel.value.set(1/this.main.width,1/this.main.height),s.uniforms.threshold.value=r.threshold,this.pass(s,this.chain[0]);for(let e=1;e<hc;e++){let t=this.chain[e-1];c.uniforms.tex.value=t.texture,c.uniforms.texel.value.set(1/t.width,1/t.height),this.pass(c,this.chain[e])}let d=this.chain[4];for(let e=3;e>=0;e--)l.uniforms.tex.value=d.texture,l.uniforms.base.value=this.chain[e].texture,l.uniforms.texel.value.set(1/d.width,1/d.height),this.pass(l,this.ups[e]),d=this.ups[e];let f=u.uniforms;f.tex.value=this.main.texture,f.bloomTex.value=d.texture,f.time.value=this.stage.time;for(let e of[`exposure`,`saturation`,`contrast`,`vignette`,`grain`,`aberration`,`fade`,`flash`,`scope`,`still`,`frost`])f[e].value=r[e];f.bloom.value=r.bloom*.35,f.lift.value.set(...r.lift),f.gain.value.set(...r.gain);let p=this.picture();f.res.value.set(p.w*this.ratio,p.h*this.ratio),o.setRenderTarget(null),o.setViewport(0,0,this.width,this.height),o.clear(),o.setViewport(p.x,p.y,p.w,p.h),this.quad.material=u,o.render(this.quadScene,this.quadCam),this.adapt()}prewarm(){if(!this.main)return()=>!0;this.renderer.setRenderTarget(this.main),this.renderer.clear(),this.renderer.render(this.stage.scene,this.stage.camera),this.renderer.setRenderTarget(null);let e=this.renderer.getContext(),t=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0);return e.flush(),()=>!t||e.clientWaitSync(t,0,0)!==e.TIMEOUT_EXPIRED&&(e.deleteSync(t),!0)}adapt(){let e=performance.now(),t=e-this.lastMs;if(this.lastMs=e,!this.stage.playing||t>1500){this.settle=0;return}this.ema+=(t-this.ema)*.08,this.settle++,!this.forcedScale&&this.settle>16&&this.ema>44&&this.motionScale>.4&&(this.motionScale=Math.max(.4,this.motionScale*.85),this.settle=0,this.ema=30)}dispose(){this.renderer.dispose()}},_c=(e,t,n)=>Array.from({length:t},(t,r)=>+(e+r*n).toFixed(3)),vc=[190.6,191.75,192.95,194.15],yc=_c(270,10,.29),bc=_c(275.5,10,.27),xc=[..._c(281,6,.27),284.3,284.68,285.02,285.4],Sc=[...yc,...bc,...xc],Cc=[86.6,87.8,89],wc=114.4,Tc=159.4,Ec=e=>153+6.400000000000006*((e+.2)/36)**.72,Dc=166.8,Oc=170.6,kc=175.6,Ac=184.2,jc=210.6,Mc=224.3,Nc=249.8,Pc=253.6,Fc=256.6,Ic=259.4,Lc=[273.3,274.7],Rc=[278.9,280.2],zc=328.6,Bc=344.9,Vc=1.8/32,Hc=1.8,Uc={classic:4,slim:3};function Wc(e=`classic`){let t=Uc[e],n=4+t/2;return{head:{size:[8,8,8],pivot:[0,24,0],offset:[0,4,0],uv:[0,0],inflate:.5},torso:{size:[8,12,4],pivot:[0,12,0],offset:[0,6,0],uv:[16,16],inflate:.25},armR:{size:[t,12,4],pivot:[-5,22,0],offset:[-(n-5),-4,0],uv:[40,16],inflate:.25},armL:{size:[t,12,4],pivot:[5,22,0],offset:[n-5,-4,0],uv:[32,48],inflate:.25},legR:{size:[4,12,4],pivot:[-1.9,12,0],offset:[0,-6,0],uv:[0,16],inflate:.25},legL:{size:[4,12,4],pivot:[1.9,12,0],offset:[0,-6,0],uv:[16,48],inflate:.25}}}var Gc=[`head`,`torso`,`armR`,`armL`,`legR`,`legL`];function Kc(e){let[t,n,r]=e.size,[i,a]=e.uv;return{top:{x:i+r,y:a,w:t,h:r},bottom:{x:i+r+t,y:a,w:t,h:r},right:{x:i,y:a+r,w:r,h:n},front:{x:i+r,y:a+r,w:t,h:n},left:{x:i+r+t,y:a+r,w:r,h:n},back:{x:i+r+t+r,y:a+r,w:t,h:n}}}function qc(e=`classic`){let t=Wc(e);return Object.fromEntries(Object.entries(t).map(([e,t])=>[e,Kc(t)]))}var Jc=[`front`,`back`,`left`,`right`,`top`,`bottom`];function Yc(e){return e===`all`?Jc:Array.isArray(e)?e:[e]}function Xc(e){let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Zc(e,t={}){let n=document.createElement(`canvas`);n.width=64,n.height=64;let i=n.getContext(`2d`,{willReadFrequently:!0});i.imageSmoothingEnabled=!1;let a=qc(t.arm??`classic`),o={ctx:i,fill(e,t,n){for(let r of Yc(t)){let t=a[e][r];i.fillStyle=n,i.fillRect(t.x,t.y,t.w,t.h)}return o},rect(e,t,n,r,s,c,l){let u=a[e][t];return i.fillStyle=l,i.fillRect(u.x+n,u.y+r,s,c),o},px(e,t,n,r,i){return o.rect(e,t,n,r,1,1,i)},erase(e,t,n,r,s,c){let l=a[e][t];return i.clearRect(l.x+n,l.y+r,s,c),o},grain(e,t,n,r=1){for(let o of Yc(t)){let t=a[e][o],s=Xc(r+t.x*131+t.y*977),c=i.getImageData(t.x,t.y,t.w,t.h);for(let e=0;e<c.data.length;e+=4){if(c.data[e+3]===0)continue;let t=1+(s()-.5)*2*n;c.data[e]=Math.max(0,Math.min(255,c.data[e]*t)),c.data[e+1]=Math.max(0,Math.min(255,c.data[e+1]*t)),c.data[e+2]=Math.max(0,Math.min(255,c.data[e+2]*t))}i.putImageData(c,t.x,t.y)}return o},clear(e,t=`all`){for(let n of Yc(t)){let t=a[e][n];i.clearRect(t.x,t.y,t.w,t.h)}return o}};(t.transparent??!1)||(i.fillStyle=`#ffffff`,i.fillRect(0,0,64,64)),e(o);let s=new yr(n);s.magFilter=r,s.minFilter=r,s.generateMipmaps=!1,s.flipY=!1,s.colorSpace=x;let c={canvas:n,texture:s,repaint(e){return i.clearRect(0,0,64,64),(t.transparent??!1)||(i.fillStyle=`#ffffff`,i.fillRect(0,0,64,64)),e(o),s.needsUpdate=!0,c}};return c}var Qc=[`left`,`right`,`top`,`bottom`,`front`,`back`];function $c(e,t,n){let r=Kc(Wc(n)[t]),i=e.attributes.uv;Qc.forEach((e,t)=>{let n=r[e],a=n.x/64,o=(n.x+n.w)/64,s=n.y/64,c=(n.y+n.h)/64,l=t*4;i.setXY(l+0,a,s),i.setXY(l+1,o,s),i.setXY(l+2,a,c),i.setXY(l+3,o,c)}),i.needsUpdate=!0}function el(e){let t=e.arm??`classic`,n=Wc(t),r=e.castShadow??!0,i=new Tr({map:e.body,roughness:1,metalness:0}),a=new Tr({map:e.clothes??null,roughness:1,metalness:0,transparent:!0,alphaTest:.5}),o=new Un;o.name=`block-figure`;let s=new Un;s.name=`joint:hips`,s.position.set(0,n.torso.pivot[1],0),o.add(s);let c={hips:s},l={},u={},d=[],f={head:`neck`,torso:`hips`,armR:`armR`,armL:`armL`,legR:`legR`,legL:`legL`};for(let e of[`neck`,`armR`,`armL`,`legR`,`legL`]){let t=e===`neck`?n.head:n[e],r=new Un;r.name=`joint:${e}`,r.position.set(t.pivot[0],t.pivot[1]-n.torso.pivot[1],t.pivot[2]),s.add(r),c[e]=r}for(let o of Gc){let s=n[o],p=c[f[o]],m=new wn(...s.size);$c(m,o,t),d.push(m);let h=new W(m,i);h.name=`part:${o}`,h.position.set(...s.offset),h.castShadow=r,h.receiveShadow=r,p.add(h),l[o]=h;let g=new wn(s.size[0]+s.inflate*2,s.size[1]+s.inflate*2,s.size[2]+s.inflate*2);$c(g,o,t),d.push(g);let _=new W(g,a);_.name=`clothes:${o}`,_.position.set(...s.offset),_.castShadow=r,_.visible=!!e.clothes,p.add(_),u[o]=_}let p={},m=[[`handR`,`armR`,[n.armR.offset[0],-9.5,0],Math.PI/2],[`handL`,`armL`,[n.armL.offset[0],-9.5,0],Math.PI/2],[`head`,`neck`,[0,8,0],0],[`back`,`hips`,[0,6,-2],0],[`hipR`,`hips`,[-4.5,2,0],0],[`hipL`,`hips`,[4.5,2,0],0]];for(let[e,t,n,r]of m){let i=new Un;i.name=`anchor:${e}`,i.position.set(...n),i.rotation.x=r,c[t].add(i),p[e]=i}let h={root:o,joints:c,anchors:p,parts:l,clothing:u,arm:t,setBody(e){i.map=e,i.needsUpdate=!0},setClothes(e){a.map=e,a.needsUpdate=!0,h.showClothes(!!e)},setHeight(e){o.scale.setScalar(Vc*e/Hc)},showClothes(e){for(let t of Gc)u[t].visible=e},dispose(){for(let e of d)e.dispose();i.dispose(),a.dispose()}};return h.setHeight(e.heightM??1.8),h}var tl=[`hips`,`neck`,`armR`,`armL`,`legR`,`legL`];function nl(e,t){for(let n of tl){let r=t[n];e.joints[n].rotation.set(...r??[0,0,0])}e.joints.hips.position.y=12+(t.lift??0)}function rl(e,t,n){let r={};for(let i of tl){let a=e[i]??[0,0,0],o=t[i]??[0,0,0];r[i]=[a[0]+(o[0]-a[0])*n,a[1]+(o[1]-a[1])*n,a[2]+(o[2]-a[2])*n]}return r.lift=(e.lift??0)+((t.lift??0)-(e.lift??0))*n,r}function il(e){let t=Math.sin(e*1.6);return{neck:[t*.02,Math.sin(e*.35)*.12,0],armR:[t*.03,0,.05],armL:[-t*.03,0,-.05],lift:t*.08}}function al(e,t=1.4){let n=e*t*Math.PI*2,r=Math.sin(n);return{hips:[0,Math.sin(n)*.04,0],neck:[Math.abs(Math.cos(n))*-.03,0,0],armR:[r*.62,0,.06],armL:[-r*.62,0,-.06],legR:[-r*.58,0,0],legL:[r*.58,0,0],lift:Math.abs(Math.cos(n))*.35-.2}}function ol(e){let t=Math.sin(e*.5);return{hips:[-.2+t*.06,Math.sin(e*.31)*.18,Math.cos(e*.43)*.05],neck:[.16+Math.sin(e*.6+1)*.08,Math.sin(e*.4)*.14,0],armR:[-.95+Math.sin(e*.7)*.18,0,.3+t*.08],armL:[-.62+Math.sin(e*.62+2)*.18,0,-.46-t*.08],legR:[-.55+Math.sin(e*.55)*.12,0,.12],legL:[-.26+Math.sin(e*.51+1.7)*.12,0,-.14],lift:t*.5}}var sl=[{dir:[1,0,0],corners:[[1,0,1],[1,0,0],[1,1,0],[1,1,1]]},{dir:[-1,0,0],corners:[[0,0,0],[0,0,1],[0,1,1],[0,1,0]]},{dir:[0,1,0],corners:[[0,1,1],[1,1,1],[1,1,0],[0,1,0]]},{dir:[0,-1,0],corners:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]},{dir:[0,0,1],corners:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]},{dir:[0,0,-1],corners:[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]}];function cl(e,t={}){let[n,r,i]=e.size,a=t.voxel??1,o=t.anchor??`center`,s=o===`center`?-n/2:0,c=o===`center`?-r/2:0,l=o===`center`?-i/2:0,u=Array(n*r*i),d=(e,t,r)=>(t*i+r)*n+e;for(let t=0;t<r;t++)for(let r=0;r<i;r++)for(let i=0;i<n;i++)u[d(i,t,r)]=e.at(i,t,r);let f=(e,t,a)=>e>=0&&t>=0&&a>=0&&e<n&&t<r&&a<i&&u[d(e,t,a)]!==null,p=[],m=[],h=[],g=[],_=new U;for(let e=0;e<r;e++)for(let t=0;t<i;t++)for(let r=0;r<n;r++){let n=u[d(r,e,t)];if(n!=null){_.setHex(n);for(let n of sl){if(f(r+n.dir[0],e+n.dir[1],t+n.dir[2]))continue;let i=p.length/3;for(let[i,o,u]of n.corners)p.push((r+i+s)*a,(e+o+c)*a,(t+u+l)*a),m.push(n.dir[0],n.dir[1],n.dir[2]),h.push(_.r,_.g,_.b);g.push(i,i+1,i+2,i,i+2,i+3)}}}let v=new un;return v.setAttribute(`position`,new tn(p,3)),v.setAttribute(`normal`,new tn(m,3)),v.setAttribute(`color`,new tn(h,3)),v.setIndex(g),v.computeBoundingSphere(),v}function ll(e,t,n={}){let r=Math.ceil(e)*2,i=r/2;return cl({size:[r,r,r],at(n,r,a){let o=n+.5-i,s=r+.5-i,c=a+.5-i,l=Math.sqrt(o*o+s*s+c*c);return l>e?null:typeof t==`function`?t(n,r,a,l/e):t}},n)}function ul(e){let{layers:t,palette:n,axis:r=`x`}=e;if(t.length===0)throw Error(`voxelModel needs at least one slice`);let i=t[0].length,a=t[0][0]?.length??0;for(let e of t){if(e.length!==i)throw Error(`every slice needs the same row count`);for(let t of e)if(t.length!==a)throw Error(`every row needs the same length`)}let o=(e,r,i)=>{let a=t[e][r][i],o=n[a];return o===void 0?null:o};return cl({size:r===`x`?[t.length,i,a]:r===`z`?[a,i,t.length]:[a,t.length,i],at(e,t,n){return r===`x`?o(e,i-1-t,n):r===`z`?o(n,i-1-t,e):o(t,n,e)}},e)}var dl=[{id:`v01`,kind:`monologue`,speaker:`章北海`,text:`没有从哪里来。`,delivery:`内心独白，极近、极轻，像呼吸的余音`,start:15,end:17.4},{id:`v02`,kind:`monologue`,speaker:`章北海`,text:`也不想到哪里去。`,delivery:`内心独白，平静，近乎舒展`,start:18.4,end:20.9},{id:`v03`,kind:`monologue`,speaker:`章北海`,text:`离日落，还有十九分钟。`,delivery:`内心独白，语气一收，变成在执行任务的人`,start:26,end:28.9},{id:`v04`,kind:`broadcast`,speaker:`收音机`,text:`……航天系统高层会议将在黄河空间站举行，审定恒星际飞船方案。`,delivery:`新闻播音腔，经老式收音机小喇叭，窄频、有底噪`,start:32.2,end:39.4},{id:`v05`,kind:`dialogue`,speaker:`收藏者`,text:`您是军人吧。`,delivery:`热情、笃定，边倒茶边抬头`,start:41.4,end:43.2},{id:`v06`,kind:`dialogue`,speaker:`章北海`,text:`看得出来？`,delivery:`微微一笑，不否认`,start:44.3,end:45.8},{id:`v07`,kind:`dialogue`,speaker:`收藏者`,text:`现在的军人，都不太像军人了。您，我一眼就认得出来。`,delivery:`爽朗，带老兵之间的亲近`,start:46.3,end:51},{id:`v08`,kind:`dialogue`,speaker:`收藏者`,text:`它们来自尘世之外。`,delivery:`声音放低，像介绍自己的孩子`,start:52.6,end:55},{id:`v09`,kind:`dialogue`,speaker:`收藏者`,text:`每拿到一块，就像去了一个新的世界。`,delivery:`沉醉，忘了面前还有客人`,start:55.6,end:59.2},{id:`v10`,kind:`dialogue`,speaker:`章北海`,text:`地球就是一块大陨石。我手里这杯茶，也是陨石。`,delivery:`温和，半开玩笑`,start:60.6,end:65.6},{id:`v11`,kind:`dialogue`,speaker:`收藏者`,text:`呵呵，您这就开始砍价了。`,delivery:`指着对方笑`,start:66.4,end:69},{id:`v12`,kind:`dialogue`,speaker:`收藏者`,text:`说说看，要什么样的？`,delivery:`笑意未收，进入正题`,start:70.6,end:72.8},{id:`v13`,kind:`dialogue`,speaker:`章北海`,text:`要重。冲击之下，不能碎。`,delivery:`平静，字字清楚，没有情绪`,start:74,end:77},{id:`v14`,kind:`dialogue`,speaker:`章北海`,text:`还要，上得了车床。`,delivery:`停顿后补上，语气更轻`,start:78.2,end:80.4},{id:`v15`,kind:`dialogue`,speaker:`收藏者`,text:`……那就是铁陨石了。`,delivery:`略一迟疑，随即转身去取`,start:82,end:84.4},{id:`v16`,kind:`dialogue`,speaker:`收藏者`,text:`三块，十八万。`,delivery:`试探，准备迎接还价`,start:90,end:92},{id:`v17`,kind:`dialogue`,speaker:`章北海`,text:`好。`,delivery:`没有半点停顿`,start:92.6,end:93.6},{id:`v18`,kind:`dialogue`,speaker:`收藏者`,text:`我……是准备您还价的。`,delivery:`尴尬地笑，良心不安`,start:95,end:97.6},{id:`v19`,kind:`dialogue`,speaker:`章北海`,text:`不还了。算是对要送的人，表示尊重。`,delivery:`郑重，目光落在石头上而不是人身上`,start:98.8,end:103.2},{id:`v20`,kind:`dialogue`,speaker:`收藏者`,text:`收礼的人，有福气。`,delivery:`真心祝福，浑然不觉`,start:105.4,end:108},{id:`v21`,kind:`radio`,speaker:`黄河站广播`,text:`会议结束。请各位代表到三号出口，准备合影。`,delivery:`女声站内广播，礼貌、公式化，经公共频道漏入耳机`,start:121.4,end:126.4},{id:`v22`,kind:`monologue`,speaker:`章北海`,text:`每次会后，都要合影。`,delivery:`内心独白，陈述一个研究了很久的规律`,start:129,end:131.8},{id:`v23`,kind:`monologue`,speaker:`章北海`,text:`碎了，就只是陨石。`,delivery:`内心独白，验算完毕后的冷静`,start:200.6,end:203.6},{id:`v24`,kind:`radio`,speaker:`一号基地系统`,text:`章北海，定位正常。当前位置：舱室内。`,delivery:`合成感的系统女声，毫无起伏`,start:213.6,end:218},{id:`v25`,kind:`radio`,speaker:`摄影师`,text:`各位领导，前排中间！后面的，靠拢一点！`,delivery:`年轻、兴奋，无线电里略微过载`,start:228,end:232.2},{id:`v26`,kind:`radio`,speaker:`老总师`,text:`当年，是一克一克地抠，才把第一颗星送上去的。`,delivery:`老人，带笑的感慨，说给身边的年轻人听`,start:233.4,end:238.4},{id:`v27`,kind:`radio`,speaker:`老总师`,text:`飞船也急不得。还是老路子，稳当。`,delivery:`慈祥而不容置疑`,start:239.2,end:243},{id:`v28`,kind:`monologue`,speaker:`章北海`,text:`他们开启了太空时代的黎明。`,delivery:`内心独白，由衷的敬意`,start:244.4,end:247.4},{id:`v29`,kind:`monologue`,speaker:`章北海`,text:`可是老路子，到不了恒星。`,delivery:`内心独白，像宣读判决，却先判了自己`,start:249,end:252},{id:`v30`,kind:`monologue`,speaker:`章北海`,text:`天灾，不挑人。`,delivery:`内心独白，准星移向无关者时，几乎没有声音`,start:281.6,end:283.9},{id:`v31`,kind:`monologue`,speaker:`章北海`,text:`十秒。`,delivery:`内心独白，屏着气`,start:287.6,end:288.9},{id:`v32`,kind:`radio`,speaker:`摄影师`,text:`都别动啊——看这边！`,delivery:`愉快地招呼，无线电`,start:290.2,end:292.4},{id:`v33`,kind:`monologue`,speaker:`章北海`,text:`别动。`,delivery:`内心独白，与摄影师同一句话，却是祈祷`,start:292.9,end:294.2},{id:`v34`,kind:`radio`,speaker:`摄影师`,text:`三——二——`,delivery:`拖长的倒数，「一」没有来得及出口`,start:295.7,end:298},{id:`v35`,kind:`scene`,speaker:`合影的人们（口型）`,text:`陨石雨！`,delivery:`无声；仅由口型读出，后期可保留静默`,start:313.4,end:316},{id:`v36`,kind:`monologue`,speaker:`章北海`,text:`爸。`,delivery:`内心独白，全片唯一一次柔软`,start:325.4,end:326.6},{id:`v37`,kind:`monologue`,speaker:`章北海`,text:`我做了我能做的。`,delivery:`内心独白，不求宽恕，只是报告`,start:327.6,end:330.2},{id:`v38`,kind:`broadcast`,speaker:`收音机`,text:`……黄河空间站遭遇微陨石群撞击，五名航天工作者伤亡。`,delivery:`新闻播音腔，沉痛而程式化，老收音机窄频`,start:332.8,end:337.4},{id:`v39`,kind:`broadcast`,speaker:`收音机`,text:`专家称，这是一场无法预料的天灾。`,delivery:`同上；「天灾」二字落在三处空位上`,start:338,end:341.2},{id:`v40`,kind:`scene`,speaker:`收藏者`,text:`它们来自尘世之外。`,delivery:`回声般的旧话重现，比第一次更慢、更远`,start:348,end:351}],fl=[`neutral`,`blink`,`talk`,`smile`,`narrow`,`scream`,`closed`];function pl(e,t,n){e.fill(`head`,`all`,t.skin),e.fill(`head`,`bottom`,t.shade);let r=(t,n,r,i,a)=>e.rect(`head`,`front`,t,n,r,i,a);e.fill(`head`,`top`,t.style===`fringe`?t.skin:t.hair),e.fill(`head`,`back`,t.hair),e.rect(`head`,`back`,0,6,8,2,t.skin);for(let n of[`left`,`right`]){let r=n===`left`?0:7;e.rect(`head`,n,0,0,8,3,t.hair),e.rect(`head`,n,n===`left`?3:0,3,5,2,t.hair),e.rect(`head`,n,n===`left`?3:4,4,1,2,t.shade),t.style===`fringe`&&(e.rect(`head`,n,0,0,8,2,t.skin),e.rect(`head`,n,r===0?3:0,2,5,3,t.hair)),t.style===`bob`&&e.rect(`head`,n,+(n===`left`),3,7,4,t.hair)}t.style===`crop`?(r(0,0,8,1,t.hair),r(0,1,1,2,t.hair),r(7,1,1,2,t.hair),r(1,1,6,1,t.hair)):t.style===`receding`?(r(0,0,8,1,t.hair),r(0,1,1,2,t.hair),r(7,1,1,2,t.hair),r(3,1,2,1,t.hair)):t.style===`side`?(r(0,0,8,1,t.hair),r(0,1,5,1,t.hair),r(0,2,1,1,t.hair),r(7,1,1,2,t.hair)):t.style===`bob`?(r(0,0,8,2,t.hair),r(0,2,1,5,t.hair),r(7,2,1,5,t.hair)):(r(0,2,1,2,t.hair),r(7,2,1,2,t.hair)),r(3,5,2,1,t.nose??t.shade),t.blush&&(r(1,5,1,1,t.blush),r(6,5,1,1,t.blush)),t.stubble&&r(1,7,6,1,t.stubble),t.old&&(r(1,6,1,1,t.shade),r(6,6,1,1,t.shade),r(2,2,4,1,t.shade));let i=`#f1ede4`;if(n===`scream`){r(1,2,2,1,t.brow),r(5,2,2,1,t.brow),r(1,3,2,2,i),r(5,3,2,2,i),r(2,4,1,1,t.iris),r(5,4,1,1,t.iris),r(3,5,2,2,`#2a0c0c`),r(2,6,1,1,t.lip),r(5,6,1,1,t.lip);return}r(1,3,2,1,t.brow),r(5,3,2,1,t.brow),n===`blink`||n===`closed`?(r(1,4,2,1,t.shade),r(5,4,2,1,t.shade)):(r(1,4,1,1,n===`narrow`?t.shade:i),r(2,4,1,1,t.iris),r(5,4,1,1,t.iris),r(6,4,1,1,n===`narrow`?t.shade:i)),t.glasses&&(r(0,4,1,1,t.glasses),r(3,3,2,1,t.glasses),r(7,4,1,1,t.glasses),e.rect(`head`,`left`,0,4,3,1,t.glasses),e.rect(`head`,`right`,5,4,3,1,t.glasses)),n===`talk`?(r(3,6,2,1,`#4a1c18`),r(2,6,1,1,t.lip),r(5,6,1,1,t.lip),r(3,7,2,1,t.lip)):n===`smile`?(r(2,6,4,1,t.lip),r(1,5,1,1,t.lip),r(6,5,1,1,t.lip)):r(2,6,4,1,t.lip)}function ml(e){let t={};for(let n of fl)t[n]=Zc(t=>{for(let n of[`torso`,`armR`,`armL`,`legR`,`legL`])t.fill(n,`all`,e.skin);t.grain(`armR`,`all`,.04).grain(`armL`,`all`,.04),pl(t,e,n),t.grain(`head`,[`left`,`right`,`back`,`top`],.08,3)}).texture;return t}var hl=[`front`,`back`,`left`,`right`];function gl(e,t,n,r,i){for(let a of hl)e.rect(t,a,0,n,t===`torso`?8:4,r,i)}var _l=()=>Zc(e=>{let t=`#23272f`,n=`#171a20`,r=`#323844`;e.fill(`torso`,`all`,t).fill(`armR`,`all`,t).fill(`armL`,`all`,t),e.rect(`torso`,`front`,3,0,2,4,`#c9c5b8`).rect(`torso`,`front`,2,0,1,3,r).rect(`torso`,`front`,5,0,1,3,r),e.rect(`torso`,`front`,3,1,1,3,`#3b2c2a`).rect(`torso`,`front`,3,4,1,8,n),e.px(`torso`,`front`,4,6,`#6f6a5c`).px(`torso`,`front`,4,8,`#6f6a5c`).px(`torso`,`front`,4,10,`#6f6a5c`),e.rect(`torso`,`back`,3,6,2,6,n),gl(e,`torso`,0,1,r),e.rect(`torso`,`front`,3,0,2,1,`#c9c5b8`);for(let t of[`armR`,`armL`]){gl(e,t,8,1,n);for(let n of hl)e.erase(t,n,0,10,4,2);e.clear(t,`bottom`)}for(let n of[`legR`,`legL`])e.fill(n,`all`,`#1c1f26`),gl(e,n,0,4,t),gl(e,n,10,2,`#0e0f12`);e.grain(`torso`,`all`,.1).grain(`armR`,`all`,.1).grain(`armL`,`all`,.1).grain(`legR`,`all`,.08).grain(`legL`,`all`,.08)},{transparent:!0}).texture,vl=e=>Zc(t=>{let n=`#5a6250`,r=`#434a3c`,i=`#3a2f27`;t.fill(`torso`,`all`,n).fill(`armR`,`all`,n).fill(`armL`,`all`,n),t.rect(`torso`,`front`,1,3,6,9,i).rect(`torso`,`front`,2,1,1,2,i).rect(`torso`,`front`,5,1,1,2,i),t.rect(`torso`,`front`,2,7,4,3,`#2c231d`).rect(`torso`,`back`,0,8,8,1,i),t.rect(`torso`,`front`,3,0,2,1,r);for(let n of[`armR`,`armL`])if(gl(t,n,6,1,r),e){for(let e of hl)t.erase(n,e,0,7,4,2);gl(t,n,9,3,`#8a6a42`),t.fill(n,`bottom`,`#8a6a42`)}else{for(let e of hl)t.erase(n,e,0,7,4,5);t.clear(n,`bottom`)}for(let e of[`legR`,`legL`])t.fill(e,`all`,`#2a2e2b`),gl(t,e,10,2,`#121312`);t.grain(`torso`,`all`,.1).grain(`armR`,`all`,.1).grain(`armL`,`all`,.1)},{transparent:!0}).texture,yl=()=>Zc(e=>{let t=`#9a6a3f`;e.fill(`torso`,`all`,`#3d4a5c`).fill(`armR`,`all`,t).fill(`armL`,`all`,t);for(let t=2;t<12;t+=3)gl(e,`torso`,t,1,`#2c3645`);e.rect(`torso`,`front`,3,0,2,12,t).rect(`torso`,`front`,3,0,2,1,`#d8cdb6`),e.px(`torso`,`front`,2,4,`#c8a45c`).px(`torso`,`front`,2,7,`#c8a45c`).px(`torso`,`front`,2,10,`#c8a45c`),e.rect(`torso`,`front`,6,3,1,2,`#d9d3c4`);for(let t of[`armR`,`armL`]){gl(e,t,9,1,`#7a5230`);for(let n of hl)e.erase(t,n,0,10,4,2);e.clear(t,`bottom`)}for(let t of[`legR`,`legL`])e.fill(t,`all`,`#4b443c`),gl(e,t,10,2,`#1e1a17`);e.grain(`torso`,`all`,.12).grain(`armR`,`all`,.14).grain(`armL`,`all`,.14).grain(`legR`,`all`,.08).grain(`legL`,`all`,.08)},{transparent:!0}).texture,bl=e=>Zc(t=>{let n=`#39404d`,r=`#8d96a5`;t.fill(`head`,`all`,e.shell).fill(`torso`,`all`,e.shell),t.fill(`armR`,`all`,e.shell).fill(`armL`,`all`,e.shell).fill(`legR`,`all`,e.shell).fill(`legL`,`all`,e.shell),t.rect(`head`,`top`,3,0,2,8,e.stripe),t.rect(`head`,`back`,3,0,2,8,e.shade).rect(`head`,`back`,1,5,6,1,n);for(let r of[`left`,`right`])t.rect(`head`,r,3,3,3,3,n).rect(`head`,r,4,4,1,1,e.stripe).rect(`head`,r,0,7,8,1,e.shade);if(t.rect(`head`,`front`,0,0,8,8,e.shell).rect(`head`,`front`,0,7,8,1,e.shade),e.visor===`gold`)[`#f3cf7c`,`#dca84a`,`#b97d2e`,`#8b5524`,`#5d3620`,`#3a2420`].forEach((e,n)=>t.rect(`head`,`front`,1,n+1,6,1,e)),t.rect(`head`,`front`,1,1,2,1,`#fff1c4`).px(`head`,`front`,1,2,`#ffe6a0`).px(`head`,`front`,5,5,`#6d86a8`).rect(`head`,`front`,2,6,4,1,`#31435f`);else{if(t.erase(`head`,`front`,1,1,6,6),t.px(`head`,`front`,6,1,`#cfe4f2`),e.visor!==`clear`){let n=e.visor===`blood`?`#9fb0bd`:`#e4eef4`;for(let[e,r]of[[4,3],[3,4],[5,2],[2,5],[6,1],[2,2],[1,1],[5,4],[6,5]])t.px(`head`,`front`,e,r,n);t.px(`head`,`front`,4,3,`#0b0d12`)}if(e.visor===`blood`)for(let[e,n]of[[4,4],[4,5],[3,5],[5,6],[2,6],[4,6],[3,6],[5,5],[6,6]])t.px(`head`,`front`,e,n,(e+n)%3?`#6e1115`:`#4a0b0e`)}gl(t,`torso`,0,1,r),t.rect(`torso`,`front`,1,3,6,4,n).rect(`torso`,`front`,2,4,2,1,`#9fd0e0`).px(`torso`,`front`,5,4,`#7fe0a0`).px(`torso`,`front`,5,5,e.stripe).rect(`torso`,`front`,2,6,3,1,`#59616f`),gl(t,`torso`,9,1,e.shade),t.rect(`torso`,`front`,0,10,8,1,e.stripe).rect(`torso`,`back`,0,10,8,1,e.stripe),t.rect(`torso`,`left`,1,1,2,8,e.shade).rect(`torso`,`right`,1,1,2,8,e.shade);for(let n of[`armR`,`armL`])if(gl(t,n,2,2,e.stripe),gl(t,n,6,1,e.shade),n===`armR`&&e.bareRight){gl(t,n,8,1,`#c9a25a`),gl(t,n,9,3,`#a79c8c`);for(let e of hl)t.rect(n,e,1,10,1,2,`#8f8474`).rect(n,e,3,10,1,2,`#8f8474`);t.fill(n,`bottom`,`#9b9080`)}else{gl(t,n,8,1,r),gl(t,n,9,3,`#525a68`);for(let e of hl)t.rect(n,e,1,10,1,2,`#434a57`).rect(n,e,3,10,1,2,`#434a57`);t.fill(n,`bottom`,`#434a57`)}for(let r of[`legR`,`legL`])gl(t,r,2,1,e.stripe),gl(t,r,5,1,e.shade),gl(t,r,9,3,`#525a68`),t.fill(r,`bottom`,n);t.grain(`torso`,`all`,.04).grain(`armR`,`all`,.04).grain(`armL`,`all`,.04).grain(`legR`,`all`,.04).grain(`legL`,`all`,.04).grain(`head`,[`left`,`right`,`back`,`top`],.03)},{transparent:!0}).texture,xl={zhang:{skin:`#c79a74`,shade:`#a87c5a`,hair:`#15161a`,style:`crop`,brow:`#5d4738`,iris:`#140f0d`,lip:`#a5745a`,stubble:`#ba8d69`,nose:`#b98b67`},collector:{skin:`#d8a581`,shade:`#b98261`,hair:`#8d8a86`,style:`receding`,brow:`#a79a8f`,iris:`#2a1c14`,lip:`#b0705a`,glasses:`#9c7a4c`,old:!0,blush:`#dc957a`},chief:{skin:`#d9b08e`,shade:`#bb8e6c`,hair:`#e8e6e1`,style:`receding`,brow:`#d5d2cb`,iris:`#2a1f18`,lip:`#b27a65`,glasses:`#a08c6c`,old:!0},second:{skin:`#cfa07b`,shade:`#b0805c`,hair:`#a7a6a4`,style:`fringe`,brow:`#8d8a86`,iris:`#231a14`,lip:`#9c6150`,old:!0},third:{skin:`#d2a988`,shade:`#b28766`,hair:`#5a5856`,style:`side`,brow:`#8a6f5c`,iris:`#231a14`,lip:`#a87260`,old:!0,glasses:`#7d6a56`},young:{skin:`#dcb492`,shade:`#c0946f`,hair:`#1d1a19`,style:`side`,brow:`#80604c`,iris:`#1d1512`,lip:`#ad6b58`},crewA:{skin:`#d0a27d`,shade:`#b1825e`,hair:`#211e1d`,style:`crop`,brow:`#775642`,iris:`#1d1512`,lip:`#9c5f4d`},crewB:{skin:`#e0b998`,shade:`#c39a77`,hair:`#1b1718`,style:`bob`,brow:`#87654f`,iris:`#1d1512`,lip:`#b5655a`},crewC:{skin:`#c49470`,shade:`#a47652`,hair:`#3b3836`,style:`receding`,brow:`#7a5a46`,iris:`#1d1512`,lip:`#9a624e`,glasses:`#6f5a48`},photographer:{skin:`#d6a983`,shade:`#b88862`,hair:`#1c1a1a`,style:`side`,brow:`#7c5a45`,iris:`#1d1512`,lip:`#a36553`}},Sl=new Map,Cl=class{name;speaker;fig;root;faces;expr=`neutral`;cloth;seed;bodyMat;clothMat;constructor(e,t,n=1.78,r=``){this.name=e,this.speaker=r;let i=Sl.get(e);i||Sl.set(e,i=ml(xl[e])),this.faces=i,this.cloth=t,this.fig=el({body:i.neutral,clothes:t,heightM:n}),this.root=this.fig.root,this.seed=X(e.length,n),this.bodyMat=new Dr({map:i.neutral}),this.clothMat=new Dr({map:t,alphaTest:.5});for(let e of Object.values(this.fig.parts))e.material=this.bodyMat;for(let e of Object.values(this.fig.clothing))e.material=this.clothMat}at(e,t,n,r=0,i=0,a=0){return this.root.position.set(e,t,n),this.root.rotation.set(i,r,a,`YXZ`),this}pose(e){return nl(this.fig,e),this}dress(e){return e!==this.cloth&&(this.cloth=e,this.clothMat.map=e),this}set(e){e!==this.expr&&(this.expr=e,this.bodyMat.map=this.faces[e])}face(e,t=`neutral`){if(this.speaker)for(let n of dl){if(n.speaker!==this.speaker||n.kind===`monologue`||e<n.start||e>n.end-.25)continue;let r=Math.floor((e-n.start)*7.5);return this.set(X(r,n.start)>.42?`talk`:t===`narrow`?`narrow`:`neutral`),this}if(t!==`scream`&&t!==`closed`){let t=Math.floor(e/3.4+this.seed*7),n=(t-this.seed*7)*3.4+X(t,this.seed)*2.6;if(e>n&&e<n+.13)return this.set(`blink`),this}return this.set(t),this}sealed(){for(let[e,t]of Object.entries(this.fig.parts))e===`head`?t.castShadow=!1:t.visible=!1;return this}shadow(e,t=e){for(let n of[...Object.values(this.fig.parts),...Object.values(this.fig.clothing)])n.castShadow=e,n.receiveShadow=t;return this}};function wl(...e){return Object.assign({},...e)}var Tl={legR:[-1.45,.06,0],legL:[-1.45,-.06,0]};function El(e,t,n){let r=0;for(let i=0;i<3;i++){let a=i*Math.PI/3+.3,o=e*Math.cos(a)+t*Math.sin(a),s=-e*Math.sin(a)+t*Math.cos(a),c=Math.floor(s/1.5+X(i,n)*3);X(c,i,n)>.6&&Bs(o/7,c*3.1,i*9,n)>.3&&(r=Math.max(r,.45+X(c,i)*.55))}return r}var Dl=(e,t,n)=>new U(e).lerp(new U(t),n).getHex();function Ol(e,t,n,r=1){let i=Math.ceil(t*1.25)*2,a=i/2,o=t*.42;return cl({size:[i,i,i],at(n,i,s){let c=n+.5-a,l=(i+.5-a)*1.16,u=(s+.5-a)*1.06,d=Math.hypot(c,l,u),f=(Bs(n/t*2.1,i/t*2.1,s/t*2.1,r)-.5)*t*.62;if(d>t*.86+f)return null;let p=X(n,i,s,r),m=Bs(n/2.6,i/2.6,s/2.6,r+4);if(e===`cut`&&u>o)return null;if(e===`cut`&&u>o-1.1){let e=d>t*.8+f,n=El(c,l,r);return e?3878696:Dl(4014924,11844804,n*.9+p*.08)}switch(e){case`iron`:case`cut`:return p>.965?10134445:Dl(2104606,5523775,m*.8+p*.2);case`pallasite`:return m>.5?Dl(9079340,13219400,p):Dl(4540494,8225418,p);case`mars`:return Dl(7027242,10575946,m*.7+p*.3);case`ash`:return Dl(9210500,12762804,m*.6+p*.4);default:return Dl(3814190,7825754,m*.7+p*.3)}}},{voxel:n})}var kl=()=>Gs;function Al(e,t=1,n=18){return cl({size:[8,n,8],at(e,r,i){if(Math.abs(e-3.5)+Math.abs(i-3.5)>5.2)return null;let a=El((e+i)*1.1,r,t);return Dl(r===0||r===n-1?5857385:3356735,11121081,a*.8+X(e,r,i,t)*.16)}},{voxel:e})}function jl(e){return cl({size:[10,16,10],at(e,t,n){return(e===0||e===9)&&(n===0||n===9)||t===15&&(e===0||e===9||n===0||n===9)?null:t<2?Dl(8145444,10117682,X(e,t,n)):t===4?4999734:Dl(9077856,10722420,X(e,t,n))}},{voxel:e})}function Ml(e){let t=[3.9,3.9,3.9,3.9,3.9,3.9,3.7,3.6,3.3,3,2.6,2.1,1.6,1];return cl({size:[8,t.length,8],at(e,n,r){return Math.hypot(e-3.5,r-3.5)>t[n]?null:Dl(11035182,14390096,X(e,n,r)*.35+(e<3?.6:.15))}},{voxel:e})}function Nl(){let e=.5,t={"#":4936285,"+":7107970,g:3421756,o:789776,w:10068654,r:11748142},n=[`....................`,`....................`,`....................`,`..################..`,`.gggggg#.......###..`,`.ggggg.#..#.........`,`.ggggg.####.........`,`ggggg...............`,`ggggg...............`,`ggggg...............`,`ggggg...............`],r=[`....................`,`...w...........w....`,`..++++++++++++++++..`,`..#+#+##########oo..`],i=new Un,a=Ws(),o=new W(ul({palette:t,layers:[n,n,n,n],voxel:e}),a);o.position.set(0,.6,3.6);let s=new W(ul({palette:t,layers:[r,r,r,r].map(e=>e.slice(1)),voxel:e}),a);s.position.set(0,2.4,3.6);let c=[`wwww`,`ffff`,`ffff`,`ffff`,`ffff`,`ffff`,`gggg`],l=new W(ul({palette:{...t,f:5923438},layers:[c,c,c],voxel:e}),a);l.position.set(0,-.6,0);let u=Pl();u.position.set(0,4.3,3.6);let d=new Et;return d.position.set(0,2.2,8.8),i.add(o,s,l,u,d),i.traverse(e=>{e.castShadow=!0}),{root:i,clip:l,slide:s,scope:u,muzzle:d}}function Pl(){let e=new Un,t=[`..............`,`kkk........kkk`,`kkk........kkk`,`..............`],n=[`kkk........kkk`,`lkkkkkbbkkkkkL`,`lkkkkkbbkkkkkL`,`kkk........kkk`],r=[`......mm......`],i={k:3949132,b:5989232,l:2833493,L:8829152,m:10134448},a=e=>[...e,...r],o=[`..............`,`..............`,`..............`,`..............`],s=[t,n,n,t].map((e,t)=>t===0||t===3?[...e,o[0]]:a(e));return e.add(new W(ul({palette:i,layers:s,voxel:.5}),Ws())),e}function Fl(){let e=[`wwww`,`ffff`,`ffff`,`ffff`,`ffff`,`ffff`,`gggg`];return new W(ul({palette:{w:10134448,f:5923438,g:1842465},layers:[e,e,e],voxel:.5}),Ws())}function Il(e,t){let n=[`ssssssss`,`ssssssss`,`sdssssds`,`sdsttsds`,`sdsttsds`,`sdssssds`,`ssssssss`,`nn....nn`],r=n.map(e=>e.replace(/[dt]/g,`s`));return new W(ul({palette:{s:e,d:3817806,t,n:2106412},layers:[n,r,r],axis:`z`,voxel:1}).translate(0,0,-1.4),Ws())}function Ll(){let e=[`.mmmm.`,`.cccc.`,`.gggg.`,`.gggg.`,`tgggg.`,`tgdgd.`,`.gdgd.`],t=[`.mmmm.`,`.cccc.`,`.gggg.`,`.gggg.`,`.gggg.`,`.gdgd.`,`.gdgd.`];return new W(ul({palette:{m:14267498,c:11844808,g:8226712,d:6581628,t:8226712},layers:[t,e,e,t],axis:`z`,voxel:1}),Ws())}function Rl(e){return cl({size:[10,8,10],at(e,t,n){let r=Math.hypot(e-4.5,n-4.5),i=[2.6,3.4,4,4.4,4.7,4.9,4.9,4.9][t];return r>i?null:t>=2&&r<i-1.05?t<6?9067038:null:t===7||t===2?4022163:15328472}},{voxel:e})}function zl(e){return cl({size:[22,13,12],at(e,t,n){let r=e-10.5,i=n-5.5,a=[4,5,5.7,5.9,5.9,5.6,5,4.2,3,0,0,0,0][t],o=Dl(6041378,8209201,X(e,t,n));return t<9&&Math.hypot(r,i)<=a||t>=9&&t<11&&Math.hypot(r,i)<1.6||Math.abs(i)<1&&r>4&&e<20&&Math.abs(t-(r*.8-1))<1.3||Math.abs(i)<1&&r<-5&&r>-9.5&&t>1&&t<9&&(r<-8||t===2||t===8)?o:null}},{voxel:e})}function Bl(e){return cl({size:[26,16,9],at(e,t,n){return n<8?Dl(5912608,7620906,X(e,Math.floor(t/3),0)*.8):e>1&&e<15&&t>2&&t<14?(e+t)%2?2957592:10848858:e>16&&e<24&&t>8&&t<14?15316060:(e===18||e===22)&&t>3&&t<7?14206876:e===0||e===25||t===0||t===15?4138518:6964006}},{voxel:e})}function Vl(e){return cl({size:[28,48,2],at(e,t){let n=Math.hypot(e-13.5,t-33.5);return n<13.9&&n>11.6?e<10?14267497:10911548:e>11&&e<16&&t<20?t>16?13081680:Dl(3809557,5583391,X(e,t)):null}},{voxel:e})}function Hl(e){return cl({size:[20,46,5],at(e,t,n){let r=9.5,i=Math.abs(e-r);if(t<12)return i>3.5&&i<7-t*.05&&n>0&&n<4?X(e,t)>.5?9213086:7173503:null;if(t<20)return i<6.4?Math.hypot(e-r,t-16)<2?3948872:8094605:null;let a=2+(t-20)*.24;return i>a&&i<a+3.4&&n>0&&n<4?t<24?8094605:9383716:null}},{voxel:e})}function Ul(){let e=[`........`,`..kk....`,`kkkkkkkk`,`kkkllkkk`,`kkllllkk`,`kkllllkk`,`kkkllkkk`,`kkkkkkkk`],t=[`........`,`..kk....`,`kkkkkkkk`,`kkkkkkkk`,`kkkkkkkk`,`kkkkkkkk`,`kkkkkkkk`,`kkkkkkkk`],n=[`........`,`........`,`........`,`...ll...`,`..lLLl..`,`..lLLl..`,`...ll...`,`........`];return new W(ul({palette:{k:2237739,l:3883340,L:8366287},layers:[t,t,e,n,n],axis:`z`,voxel:.9}),Ws())}function Wl(){let e=document.createElement(`canvas`);e.width=20,e.height=24;let t=e.getContext(`2d`),n=(e,n,r,i,a)=>{t.fillStyle=a,t.fillRect(e,n,r,i)};n(0,0,20,24,`#8a7a5e`),n(0,0,20,9,`#9a8a6c`),n(5,5,10,11,`#c9a07c`),n(4,2,12,3,`#efe9da`),n(3,4,14,1,`#efe9da`),n(5,5,10,1,`#1c2230`),n(9,3,2,2,`#c8a045`),n(4,6,1,4,`#a5a29c`),n(15,6,1,4,`#a5a29c`),n(6,8,3,1,`#6e6a64`),n(11,8,3,1,`#6e6a64`),n(6,9,1,1,`#ece6da`),n(7,9,1,1,`#1d1612`),n(12,9,1,1,`#1d1612`),n(13,9,1,1,`#ece6da`),n(9,11,2,1,`#a67d5c`),n(8,13,4,1,`#8a5644`),n(6,12,1,2,`#b08664`),n(13,12,1,2,`#b08664`),n(2,17,16,7,`#ece6d8`),n(7,16,6,2,`#b98e6b`),n(9,17,2,7,`#1c2230`),n(2,17,3,1,`#1c2230`),n(15,17,3,1,`#1c2230`),n(5,20,3,1,`#b03a2c`),n(5,21,3,1,`#c8a045`);let i=new yr(e);return i.magFilter=r,i.minFilter=r,i.generateMipmaps=!1,i.colorSpace=x,i}var Gl=5913126,Kl=3679258;function ql(){let e=new qn;e.background=new U(329226);let t=(t,n=0,r=0,i=0)=>(t.position.set(n,r,i),e.add(t),t);e.add(new Z().box(0,-.05,.2,8,.1,7,6968646).mesh(`floor`)),e.add(new Z().box(0,1.6,-2.95,8,3.2,.1,8219480).box(-3.75,1.6,.2,.1,3.2,7,8219480).box(3.75,.45,.2,.1,.9,7,8219480).box(3.75,2.9,.2,.1,.6,7,8219480).box(3.75,1.6,-1.95,.1,1.5,2.1,8219480).box(3.75,1.6,2.55,.1,1.5,2.3,8219480).box(-1.2,1.6,3.65,5.2,3.2,.1,8219480).box(3.3,1.6,3.65,1,3.2,.1,8219480).box(2.1,2.85,3.65,1.5,.7,.1,8219480).mesh(`plaster`));let n=new Z;n.box(0,3.25,.2,8,.12,7,2759444);for(let e=-3;e<=3;e+=1.5)n.box(e,3.08,.2,.16,.22,7,Kl);n.box(0,2.9,.4,8,.26,.24,Kl);for(let[e,t]of[[-3.6,-2.8],[3.6,-2.8],[-3.6,3.5],[3.6,3.5],[1.28,3.55],[2.92,3.55]])n.box(e,1.6,t,.22,3.2,.22,Kl,{turn:!0});n.box(2.1,2.45,3.55,1.5,.14,.2,Kl);for(let e=0;e<=8;e++)n.box(3.68,1.75,-.9+e*.29,.06,1.7,.045,Kl);for(let e=0;e<=5;e++)n.box(3.68,.95+e*.33,.26,.06,.045,2.4,Kl);e.add(n.mesh(`wood`)),t(qs(3495564,.55,.02,1.7,2.3),3.8,1.75,.26);let i=new Un,a=new Z;a.box(.72,1.18,0,1.44,2.36,.07,Gl,{turn:!0});for(let e=0;e<5;e++)a.box(.22+e*.25,1.7,.04,.04,1,.05,Kl);i.add(a.mesh(`wood`));let o=qs(2837116,.5,1.16,.96,.02);o.position.set(.72,1.7,.05),i.add(o),t(i,1.38,0,3.6),t(qs(2375790,.35,1.6,2.6,.02),2.1,1.2,4.6);let s=new Z,c=new Z,l=[[`iron`,5],[`stony`,5],[`pallasite`,5],[`ash`,4.6],[`mars`,4],[`cut`,6]].map(([e,t],n)=>({geo:Ol(e,t,.017,n+3),at:[],k:e})),u=[],d=new re,f=new lt,p=(e,t,n,r,i=-1)=>{let a=new F(Math.sin(n),0,Math.cos(n)),o=new F(Math.cos(n),0,-Math.sin(n)),p=(n,r)=>[e+o.x*n+a.x*r,t+o.z*n+a.z*r],m=(e,t,n,r,i,o,c,l=s)=>{let[u,d]=p(e,n),f=Math.abs(a.x)>.5;l.box(u,t,d,f?o:r,i,f?r:o,c)};m(0,.28,0,1.36,.56,.44,Gl),m(0,2.42,0,1.4,.12,.48,Kl),m(-.65,1.46,0,.06,1.8,.44,Kl),m(.65,1.46,0,.06,1.8,.44,Kl),m(0,1.46,-.21,1.3,1.8,.02,10260348,c);for(let e=0;e<4;e++){let t=.58+e*.45;m(0,t,0,1.26,.035,.42,4861986);let[a,o]=p(0,.18);if(u.push(new $e().compose(new F(a,t+.42,o),d.setFromEuler(f.set(0,n,0)).clone(),new F(1.2,1,1))),e===i)continue;let s=3+Math.floor(X(r,e)*3);for(let i=0;i<s;i++){let a=l[Math.floor(X(r,e,i)*l.length)],o=.7+X(r,e,i,2)*.75,[c,u]=p(-.5+(i+.5)*(1/s)+(X(i,r,e)-.5)*.06,0);a.at.push(new $e().compose(new F(c,t+.018+.062*o,u),d.setFromEuler(f.set(0,n+(a.k===`cut`?0:X(i,e,r)*6),0)).clone(),new F(o,o,o)))}}};p(-2.55,-2.62,0,1),p(-1.1,-2.62,0,2),p(.35,-2.62,0,3),p(1.8,-2.62,0,4,1),p(-3.42,-1.2,Math.PI/2,6),p(-3.42,.3,Math.PI/2,7),p(-3.42,1.8,Math.PI/2,8),p(3.42,-1.75,-Math.PI/2,9),e.add(s.mesh(`wood`));let m=new Jt({map:Hs(`plaster`),vertexColors:!0,color:9276032});e.add(c.mesh(`plaster`,{material:m}));for(let t of l){let n=new rr(t.geo,Ws(),t.at.length);t.at.forEach((e,t)=>n.setMatrixAt(t,e)),e.add(n)}let h=new rr(new wn(1,.02,.03),new Jt({color:new U(16773848).multiplyScalar(3.2)}),u.length);u.forEach((e,t)=>h.setMatrixAt(t,e)),e.add(h);let g=document.createElement(`canvas`);g.width=76,g.height=24;let _=g.getContext(`2d`);for(let e=0;e<24;e++)for(let t=0;t<76;t++){let n=.72+(X(t,e)-.5)*.16;for(let r of[16,38,60]){let i=Math.hypot(t-r,(e-12)*1.05)+(Bs(t/3,e/3,r)-.5)*2;i<7.4?n=.17+X(e,t)*.05:i<8.4&&(n=.9)}let r=Math.round(n*200);_.fillStyle=`rgb(${r},${Math.round(r*.92)},${Math.round(r*.8)})`,_.fillRect(t,e,1,1)}let v=new yr(g);v.magFilter=r,v.colorSpace=x;let y=new W(new wr(1.24,.4),new Dr({map:v}));y.rotation.x=-Math.PI/2,t(y,1.8,1.05,-2.62);let b=[1,2,3].map(e=>new W(Ol(e===2?`cut`:`iron`,9,.0135,e*7),kl()));b.forEach(t=>{t.castShadow=!0,e.add(t)});let S=new Z;S.box(0,.75,0,2.5,.07,1,7161131),S.box(0,.67,0,2.3,.1,.86,Kl);for(let e of[-1.12,1.12])for(let t of[-.38,.38])S.box(e,.33,t,.1,.66,.1,Kl,{turn:!0});S.box(.35,.42,1.12,.46,.08,.42,Gl);for(let e of[.17,.53])for(let t of[.96,1.28])S.box(e,.2,t,.06,.4,.06,Kl);S.box(-.2,.42,-.95,.46,.08,.42,Gl),S.box(-1,.81,-.28,.34,.05,.24,8141612).box(-.98,.86,-.27,.3,.05,.22,4151884).box(-1.02,.9,-.29,.28,.035,.2,11901539),S.box(.62,.8,-.3,.42,.03,.26,3089180),e.add(S.mesh(`wood`)),e.add(new Z().box(-.12,.79,.02,.62,.012,.46,2371625).mesh(`cloth`));let C=new Un;C.add(new Z().box(0,.02,0,.2,.04,.16,9071156).box(0,.24,0,.03,.44,.03,11569736).box(0,.5,.08,.44,.1,.2,2050618).box(0,.56,.08,.32,.05,.14,2050618).mesh(`plain`));let w=qs(16763267,9,.38,.02,.15);w.position.set(0,.445,.08),C.add(w),t(C,-.62,.785,-.24);let T=Zs(.2,.62,.44,16758629,.16);t(T,-.62,1.22,-.16);let E=t(new W(Bl(.0165),Ws()),.98,.92,-.22);E.rotation.y=-.35,E.castShadow=!0;let D=t(new W(zl(.0125),Ws()),.62,.895,-.3);D.castShadow=!0;let O=Rl(.0105),k=new W(O,Ws());k.castShadow=!0,t(k,.46,.83,.28);let ee=t(new W(O,Ws()),.2,.83,-.32);ee.castShadow=!0;let A=new Ys(24,new Jt({color:16773597,transparent:!0,opacity:.13,depthWrite:!1}));e.add(A.mesh);let j=t(new W(Ol(`cut`,13,.0062,5),kl()),-.14,.88,.04);j.castShadow=!0;let M=new Un,te=new W(Vl(.0095),Ws());te.position.y=-.09,te.castShadow=!0,M.add(te);let ne=new W(new Sr(.112,8),new Jt({color:12572390,transparent:!0,opacity:.07,depthWrite:!1}));M.add(ne),e.add(M);let N=new Un;N.add(new Z().box(0,0,0,.34,.62,.14,4861470).box(0,.36,0,.4,.08,.18,Kl).box(0,-.34,0,.4,.06,.18,Kl).box(0,.13,.075,.26,.26,.01,15129792).mesh(`wood`));let P=[.085,.115].map((e,t)=>{let n=new Z().box(0,e/2,.09,t?.012:.018,e,.008,1709330).mesh(`plain`);return n.position.y=.13,N.add(n),n}),ie=new Z().box(0,-.12,.08,.012,.2,.01,11569736).box(0,-.23,.085,.06,.06,.015,14267497).mesh(`plain`);ie.position.y=-.02,N.add(ie),t(N,3,1.95,-2.82);let ae=document.createElement(`canvas`);ae.width=64,ae.height=44;let I=ae.getContext(`2d`);for(let e=0;e<44;e++)for(let t=0;t<64;t++){let n=Math.atan2(e-22,t-32),r=Math.hypot((t-32)*.8,e-22),i=13+Bs(Math.cos(n)*2+3,Math.sin(n)*2+3,1,4)*8,a=X(t,e)>.5?`#5f7f8a`:`#5a7985`;r<i&&(a=X(t,e)>.4?`#ded5bd`:`#d2c8ae`),r<i&&r>i-1.2&&(a=`#8c7a5a`),(t%12==0||e%11==0)&&(a=r<i?`#b9ae92`:`#6f8f99`),(t<2||e<2||t>61||e>41)&&(a=`#3a281c`),I.fillStyle=a,I.fillRect(t,e,1,1)}I.fillStyle=`#a83226`;for(let[e,t]of[[24,14],[27,18],[31,21],[36,24],[41,30]])I.fillRect(e,t,2,1);let oe=new yr(ae);oe.magFilter=r,oe.colorSpace=x;let se=new W(new wr(1.9,1.3),new Dr({map:oe}));se.rotation.y=Math.PI,t(se,-.35,1.8,3.58),e.add(new Gr(6969932,2759184,.85));let ce=new Zr(16769212,10,7,1.25,.6,1.7);ce.position.set(-.62,1.95,.25),ce.target.position.set(-.1,.5,.3),ce.castShadow=!0,ce.shadow.mapSize.set(1024,1024),ce.shadow.camera.near=.2,ce.shadow.bias=-.0015,ce.shadow.normalBias=.02,e.add(ce,ce.target);let le=t(new ni(16767666,1.1,5,1.8),-.35,1.2,.18);t(new ni(16769720,3,5.5,1.6),-.4,2,-2),t(new ni(16769720,2,5,1.6),-2.75,1.7,.4);let ue=new ai(6261464,.5);ue.position.set(6,3,1),e.add(ue);let de=new Xs(90,[0,1.6,.2],[4,2.2,3],.007,16767400,1.1);e.add(de.cubes.mesh);let fe=new Cl(`zhang`,_l(),1.8,`章北海`),pe=new Cl(`collector`,yl(),1.7,`收藏者`);return e.add(fe.root,pe.root),{scene:e,zhang:fe,collector:pe,backing:m,steam:A.mesh,cup:k,cup2:ee,glass:M,specimen:j,irons:b,door:i,radio:E,lamp:C,key:ce,spill:le,bulb:w,beam:T,strip:h,pot:D,shelfY:1.048,slot:e=>[1.44+e*.36,1.163,-2.62],ambient(e){de.update(e),ie.rotation.z=Math.sin(e*Math.PI)*.22,P[0].rotation.z=-1.9-e*8e-4,P[1].rotation.z=-.6-e*.009,A.begin();let t=k.getWorldPosition(new F);for(let n=0;n<14;n++){let r=(e*.32+n/14)%1;A.add(t.x+Math.sin(r*6+n)*.018,t.y+.05+r*.26,t.z+Math.cos(r*5+n*2)*.014,.008+r*.02*(1-r),16777215,1,n,e*.4+n)}A.end()}}}function Jl(){let e=new qn;e.background=new U(659746),e.fog=new Kn(857382,10,46);let t=new Z;t.box(-2.6,1.5,0,.8,3,40,8356746,{ao:.35}),t.box(2.6,1.5,9.4,.8,3,21,8356746,{ao:.35}),t.box(2.6,1.5,-12.4,.8,3,17,8356746,{ao:.35}),t.box(2.5,1.6,-1.35,.95,3.2,.55,9146262).box(2.5,1.6,-3.65,.95,3.2,.55,9146262),t.box(2.7,3,-2.5,.95,.6,2,9146262),e.add(t.mesh(`brick`));let n=new Z,r=zs(9);for(let e of[-1,1])for(let t=-20;t<20;t+=.32){if(e===1&&t<-1&&t>-4)continue;let i=3356479+(r()>.5?328965:0);n.box(e*2.45,3.08,t,1.3,.1,.26,i).box(e*2.6,3.2,t,.9,.12,.3,i).box(e*2.72,3.33,t,.5,.12,.26,i),r()>.35&&n.box(e*(2.55+r()*.3),3.42,t,.5+r()*.4,.05,.3,12175068)}for(let e=-4.1;e<-.9;e+=.3)n.box(2.35,3.42,e,1.7,.1,.24,3159100).box(2.5,3.56,e,1.2,.12,.28,3159100).box(2.62,3.72,e,.7,.14,.24,3817031).box(2.6,3.82,e,.75,.05,.28,12175068);let i=new Z;i.box(0,-.05,0,6,.1,40,5659492);let a=new Z;for(let e=-20;e<20;e+=.25)for(let t of[-1,1]){let n=.25+Bs(e*.6,t*4,0)*.7;t===1&&e<-1.3&&e>-3.7||a.box(t*(2.2-n/2),.03,e,n,.06+r()*.05,.25,11122898)}let o=new Z;o.box(-3.4,2.6,-6,.3,5.2,.3,2761246);let s=(e,t,n,i,a,c,l,u)=>{for(let d=0;d<l;d++)o.box(e,t,n,u,u*1.6,u,2761246),e+=i*.16,t+=a*.16,n+=c*.16,d>2&&u>.05&&r()>.72&&s(e,t,n,i+(r()-.5)*1.6,a,c+(r()-.5)*1.6,Math.floor(l*.6),u*.65)};for(let e=0;e<6;e++)s(-3.4,3.4+e*.35,-6,(r()-.35)*1.7,.7+r()*.5,(r()-.5)*1.8,16,.12);e.add(n.mesh(`plain`),i.mesh(`floor`),a.mesh(`plaster`),o.mesh(`plain`));let c=new Z;c.box(2.75,1.3,-2.02,.12,2.6,.72,5975842,{turn:!0}),c.box(2.95,1.3,-3.3,.72,2.6,.1,5975842,{turn:!0}),c.box(2.6,.08,-2.5,.7,.16,1.9,7633538),e.add(c.mesh(`wood`));let l=qs(16754e3,1.5,.05,2.5,1.7);l.position.set(3.6,1.35,-2.6),e.add(l);let u=qs(16758112,5,.22,.26,.22);u.position.set(2,2.7,-2.5),e.add(u);let d=new ni(16751176,16,11,1.7);d.position.set(1.5,2.4,-2.5),e.add(d);let f=new ai(8365288,1.5);f.position.set(-5,9,6),f.castShadow=!0,f.shadow.mapSize.set(1024,1024),Object.assign(f.shadow.camera,{left:-9,right:9,top:12,bottom:-12,near:1,far:30}),f.shadow.bias=-.002,e.add(f,new Gr(3362943,1711140,1));let p=[];for(let e=0;e<260;e++){let e=r()*Math.PI*2,t=.12+r()*.9;p.push(Math.cos(e)*60,t*50,Math.sin(e)*60)}let m=new un;m.setAttribute(`position`,new tn(p,3)),e.add(new _r(m,new fr({color:11453674,size:2,sizeAttenuation:!1,fog:!1})));let h=qs(10274047,1.1,.05,80,.05);h.material.fog=!1,h.position.set(-1.4,40,-40),e.add(h);let g=[0,1,2,3].map(()=>{let t=qs(15398143,5,.22,.4,.22);return t.material.fog=!1,e.add(t),t}),_=new Ys(110,new Jt({color:10466520,transparent:!0,opacity:.75}));e.add(_.mesh);let v=Array.from({length:110},()=>[r(),r(),r(),r()]),y=new Cl(`zhang`,_l(),1.8);return e.add(y.root),{scene:e,zhang:y,lantern:u,ambient(e){g.forEach((t,n)=>t.position.set(-1.4,7+(e*.42+n*9)%34,-40)),_.begin();for(let[t,n,r,i]of v){let a=5.4-(e*(.35+i*.3)+n*5.4)%5.4;_.add((t-.5)*6+Math.sin(e*.8+r*9)*.2,a,(r-.6)*16,.018+i*.022,16777215,1,e+t*6,e*.7)}_.end()}}}function Yl(){let e=new qn;e.background=new U(198151),e.fog=new Kn(264458,6,22),e.add(new Z().box(0,-.05,-3,16,.1,22,5003862).mesh(`floor`)),e.add(new Z().box(0,2.4,-9,16,4.8,.2,5201499).box(-6,2.4,-3,.2,4.8,22,5201499).mesh(`concrete`));let t=new Un,n=new Z,r=12831944,i=2304299;n.box(0,.45,0,3.4,.9,1.3,r).box(0,.08,.02,3.44,.16,1.34,i),n.box(0,.8,.66,3.4,.07,.02,3108723),n.box(-1.45,1.45,0,.5,1.1,1.3,r).box(1.45,1.45,0,.5,1.1,1.3,r),n.box(0,1.92,-.06,2.4,.2,1.18,r).box(0,1.45,-.6,2.4,1.1,.1,5858143),n.box(0,.93,0,2.4,.06,1.2,i),n.box(1.45,1.5,.67,.4,.62,.04,i),t.add(n.mesh(`panel`));let a=qs(5755064,1.3,.3,.2,.02);a.position.set(1.45,1.62,.7),t.add(a);let o=new Z;for(let e=0;e<12;e++)o.box(1.33+e%4*.08,1.4-Math.floor(e/4)*.07,.7,.05,.04,.02,e===3?12600623:10135202);t.add(o.mesh(`plain`));let s=new Un,c=new W(cl({size:[10,26,26],at(e,t,n){let r=t-12.5,i=n-12.5,a=Math.hypot(r,i),o=Math.abs(r)<2.6&&i>-11||Math.abs(r-i*1.7)<5&&r<0&&i<0;return e<6?a<12.6?a>11.4?6055532:X(e,t,n)>.5?8950939:8227215:null:o&&a<11&&a>5.4?4936794:null}},{voxel:.028}),Ws());s.add(c);let l=new W(Ol(`iron`,11,.021,7),kl());l.position.x=.32,s.add(l);let u=new W(Al(.021,9,34).rotateZ(Math.PI/2),kl());u.position.x=.42,s.add(u),s.position.set(-.98,1.42,0),t.add(s);let d=new Un;d.add(new Z().box(.02,0,.36,.26,.26,.34,5924202).box(-.02,.02,.14,.08,.07,.2,9148060).box(-.04,.02,.03,.05,.05,.05,14070078).mesh(`panel`)),d.position.set(-.4,1.42,.16),t.add(d),t.traverse(e=>{e instanceof W&&(e.castShadow=e.receiveShadow=!0)}),a.castShadow=!1,e.add(t);let f=new Z,p=zs(4);for(let[e,t]of[[-3.6,-3.2],[.2,-4.4],[3.9,-3.4],[-2.8,-7],[2.4,-7.4]]){let n=1.3+p()*.5;f.box(e,n/2,t,2.6,n,1.4,6254445,{ao:.4}).box(e+.3,n+.15,t,1.4,.3,1,6583667)}e.add(f.mesh(`cloth`));let m=qs(13959154,5,2.2,.05,.12);m.position.set(0,3,.7),e.add(m),e.add(new Z().box(0,3.06,.7,2.4,.08,.26,5858143).box(-.9,3.9,.7,.02,1.6,.02,2236962).box(.9,3.9,.7,.02,1.6,.02,2236962).mesh(`plain`,{cast:!1}));let h=new Zr(12910576,26,10,1.15,.7,1.5);h.position.set(.1,3.1,1.1),h.target.position.set(0,.6,.4),h.castShadow=!0,h.shadow.mapSize.set(1024,1024),h.shadow.bias=-.002,h.shadow.normalBias=.02,e.add(h,h.target,new Gr(4020824,1054228,.9));let g=new ni(12577250,1.6,3,1.6);g.position.set(.1,1.78,.4),e.add(g);let _=new ni(16747052,0,4.5,1.6);_.position.set(-.35,1.45,.35),e.add(_);let v=new Ys(260,new Jt);e.add(v.mesh);let y=new Cl(`zhang`,vl(!0),1.8);return e.add(y.root),{scene:e,zhang:y,spindle:s,work:l,core:u,tool:d,spark:_,screen:a,tube:m,top:h,inside:g,cut(e,t,n,r,i){if(v.begin(),t>0){let a=.85,o=Math.floor(e*210);for(let s=0;s<210*a;s++){let c=o-s,l=e-c/210;if(l<0||l>a)continue;let u=X(c,1),d=X(c,2),f=X(c,3);if(X(c,4)>t)continue;let p=(u-.35)*2.2,m=.6+d*2.4,h=.9+f*2.4,g=1-l/a,_=r+m*l-4.4*l*l;_<.96&&l>.1&&Math.abs(n+p*l)<1.2&&i+h*l<.6||v.add(n+p*l,_,i+h*l,.007+.011*g,g>.75?16767370:g>.35?16751152:13781018,1+3.2*g*g,c,l*9)}}v.end(),_.intensity=t*(1.7+Math.sin(e*47)*.5+Math.sin(e*83)*.5)}}}function Xl(e,t,n){e.add(new Z().box(0,-.25,0,30,.5,20,t,{uv:.5}).mesh(n,{cast:!1}))}function Zl(){let e=new qn;e.background=new U(132100),Xl(e,4937298,`panel`);let t=new Z;t.box(0,.05,0,7.4,.1,7.4,1581343);for(let e of[-1,1])t.box(e*3.75,.25,0,.12,.5,7.6,8359048).box(0,.25,e*3.75,7.6,.5,.12,8359048);e.add(t.mesh(`cloth`));let n=[1,2,3,4].map(e=>Al(.075,e,11).rotateX(Math.PI/2)),r=kl(),i=Array.from({length:36},(t,i)=>{let a=new W(n[i%4],r);return a.castShadow=!0,a.receiveShadow=!0,e.add(a),a}),a=zs(77),o=new Ys(300,new Dr);o.mesh.castShadow=!0,e.add(o.mesh);let s=Array.from({length:300},()=>[a(),a(),a(),a()]),c=new Un,l=new Z().box(0,1.5,0,2.6,.5,.7,8016432).box(0,1.9,0,.7,.8,.5,8016432);for(let e=0;e<12;e++)l.box(-1.15+e*.21,.72,e%2*.16-.08,.13,1.2,.42,e%2?2827553:4011053);c.add(l.mesh(`wood`)),e.add(c);let u=new Z().box(7.2,.06,0,4.2,.12,5.6,12033900).box(6.2,.16,0,2.2,.06,5.6,13218430).mesh(`cloth`);e.add(u);let d=new Zr(15007736,460,40,.6,.6,1.8);d.position.set(-6,13,-7),d.castShadow=!0,d.shadow.mapSize.set(1024,1024),d.shadow.bias=-.002,d.shadow.normalBias=.04,e.add(d,d.target,new Gr(7311242,659214,.55));let f=new ni(16754264,90,30,1.8);return f.position.set(9,4,6),e.add(f),{scene:e,pieces:i,brush:c,envelope:u,slot:e=>[-2.75+e%6*1.1,.4,-2.75+Math.floor(e/6)*1.1*1],sweep(e,t){if(o.begin(),t){let t=-9+e*15;s.forEach(([n,r,i,a],s)=>{let c=-7+n*9,l=Math.max(c,t+.8+r*1.4+Bs(s,e*6,0)*.3);o.add(Math.min(l,7.5+r),.08+(l>c?i*.5:.02),(i-.5)*5*(l>c?.8:1),.08+a*.13,a>.7?12897490:a>.3?6120556:3814191,1,n*9+(l>c?e*8:0),r*9)})}o.end()}}}function Ql(){let e=new qn;e.background=new U(197122),Xl(e,5981750,`wood`);let t=(t,n)=>Array.from({length:t},(t,r)=>{let i=n(r);return e.add(i),i}),n=.13,r=jl(n),i=Ml(n),a=[1,2,3,4].map(e=>Al(n,e,12)),o=Ws(),s=Ws(),c=kl(),l=(e,t)=>{let n=new W(e,t);return n.castShadow=n.receiveShadow=!0,n},u=t(12,()=>l(r,o)),d=t(12,()=>l(i,s)),f=t(12,e=>l(a[e%4],c)),p=l(Hl(.13),Ws());e.add(p);let m=new Z().box(-7.6,.5,-1.4,3.4,1,3.4,4997176).mesh(`panel`);e.add(m);let h=new Ys(1,new Jt);e.add(h.mesh);let g=new Zr(16768180,560,40,.62,.5,1.8);g.position.set(5,12,4),g.castShadow=!0,g.shadow.mapSize.set(1024,1024),g.shadow.bias=-.002,g.shadow.normalBias=.04,e.add(g,g.target,new Gr(5917244,788486,.45));let _=new ni(8364240,70,30,1.8);return _.position.set(-8,5,-8),e.add(_),{scene:e,bodies:u,heads:d,irons:f,plier:p,key:g,unit:n}}function $l(){let e=new qn;e.background=new U(131586),e.add(new Z().box(0,-.05,0,3.6,.1,6.4,7301990).box(0,2.55,0,3.6,.1,6.4,5196873).box(-1.85,1.25,0,.1,2.5,6.4,7828333).box(1.85,1.25,0,.1,2.5,6.4,7828333).box(0,1.25,-3.2,3.6,2.5,.1,7828333).box(0,1.25,3.2,3.6,2.5,.1,7828333).mesh(`concrete`));let t=new Z;t.box(-1.6,2.3,0,.09,.09,6.2,4864560).box(-1.45,2.36,0,.05,.05,6.2,3817536),t.box(1.55,.35,-1.9,.5,.7,.9,5916210).box(1.5,.95,-1.8,.4,.5,.6,5193004),t.box(0,.4,-2.75,.8,.8,.6,7033656).box(0,.4,-2.44,.84,.06,.03,4141089).box(0,.68,-2.44,.84,.06,.03,4141089),t.box(-.95,.74,1.15,.75,.06,1.2,6966323);for(let e of[-1.26,-.64])for(let n of[.62,1.68])t.box(e,.36,n,.06,.72,.06,3942942);e.add(t.mesh(`wood`));let n=new Un;n.position.set(0,2.5,.2),n.add(new Z().box(0,-.25,0,.015,.5,.015,1381653).box(0,-.52,0,.05,.08,.05,2763306).mesh(`plain`,{cast:!1}));let r=qs(16763526,10,.07,.09,.07);r.position.y=-.6,n.add(r);let i=new ni(16765858,8,9,1.6);i.position.y=-.62,i.castShadow=!0,i.shadow.mapSize.set(512,512),i.shadow.bias=-.004,i.shadow.normalBias=.03,n.add(i),e.add(n,new Gr(4866104,1314829,.55));let a=new ni(16767392,0,12,1.2);a.position.set(.1,1.45,.4),e.add(a);let o=new Un,s=new Z;s.box(0,.3,0,.62,.6,.36,15001322).box(0,.62,0,.5,.08,.3,13948893).box(0,.3,.002,.64,.12,.37,14710316),s.box(-.18,.3,.003,.03,.62,.37,9142898).box(.2,.3,.003,.03,.62,.37,9142898),o.add(s.mesh(`cloth`));let c=[[-.08,.42],[.09,.24],[.03,.47],[-.1,.16]].map(([e,t])=>{let n=new Z().box(e,t,.188,.035,.035,.012,1182987).box(e+.03,t+.012,.187,.02,.02,.008,4997688).box(e-.028,t-.014,.187,.016,.02,.008,4997688).mesh(`plain`,{cast:!1});return o.add(n),n});o.position.set(0,.8,-2.72),e.add(o);let l=new Ys(120,new Jt({color:10129544,transparent:!0,opacity:.09,depthWrite:!1}));e.add(l.mesh);let u=new Ys(80,new Jt);e.add(u.mesh);let d=new Xs(70,[0,1.4,-.2],[3,2,5],.007,16764828,.9);e.add(d.cubes.mesh);let f=Zs(.05,1.3,2,16757865,.05);f.position.y=-.6,n.add(f);let p=new Cl(`zhang`,vl(!1),1.8);e.add(p.root);let m=Nl();return m.scope.visible=!1,p.fig.anchors.handR.add(m.root),{scene:e,zhang:p,gun:m,bundle:o,holes:c,flash:a,key:i,bulb:r,ambient(e,t){n.rotation.z=Math.sin(e*1.7)*(.02+t*.09),n.rotation.x=Math.cos(e*1.3)*(.015+t*.06),d.update(e)},shots(e,t,n){u.begin(),l.begin();let r=0;return t.forEach((t,i)=>{let a=e-t;if(!(a<0)){if(a<.09){r=14*(1-a/.09);for(let e=0;e<16;e++){let t=X(e,i)*.55*(.3+a*12);u.add(n.x+(X(e,i,1)-.5)*.3*t*2,n.y+(X(e,i,2)-.5)*.3*t*2,n.z-t,.05*(1-a*7)+.01,e%3?16757575:16773312,4.5,e,e)}}if(a<9)for(let e=0;e<24;e++){let t=.5+X(e,i,5)*.5,r=1-Math.exp(-a*1.6);l.add(n.x+(X(e,i,6)-.5)*1.3*r+Math.sin(a*.7+e)*.05,n.y+(X(e,i,7)-.4)*.5*r+a*.03,n.z-r*(.2+X(e,i,8)*1.5),(.06+.18*r)*t*(1-a/9),16777215,1,e+a*.2,e*2)}}}),a.intensity=r,a.position.copy(n),u.end(),l.end(),r}}}function eu(){let e=new qn;e.background=new U(197122),Xl(e,4864558,`wood`);let t=new Z;t.box(0,.12,0,13,.24,9.4,14672615).box(0,.13,2.9,13.02,.25,1.3,14710316),e.add(t.mesh(`cloth`));let n=new Z;n.box(0,.45,-.4,11,.42,7.4,13152366,{uv:2});for(let e=0;e<5;e++)n.box(0,.72,-3.4+e*1.5,11,.16,.2,6262696);e.add(n.mesh(`concrete`));let r=new W(cl({size:[54,16,36],at(e,t,n){let r=(e-26.5)/26,i=(n-17.5)/17,a=t/15;if(Math.abs(r)**3.2+Math.abs(i)**3.2+a**4*.6>.86+Bs(e/6,t/4,n/6)*.25)return null;for(let[r,i]of tu)if(Math.hypot(e-r,n-i)<2.7&&t>5)return null;if(Bs(e/9,t/3,n/2.6,3)>.66)return X(e,t,n)>.5?15124916:14267292;let o=Bs(e/3,t/3,n/3,8);return new U(7213590).lerp(new U(11020838),o*.9+X(e,t,n)*.1).getHex()}},{voxel:.16}),Ws());r.position.set(-.4,1.9,-.5),r.castShadow=r.receiveShadow=!0,e.add(r);let i=new Zr(16768184,400,40,.66,.5,1.8);i.position.set(-6,13,3),i.castShadow=!0,i.shadow.mapSize.set(1024,1024),i.shadow.bias=-.002,i.shadow.normalBias=.05,e.add(i,i.target,new Gr(5917244,788486,.45));let a=new ni(8824012,80,30,1.8);a.position.set(9,6,-7),e.add(a);let o=new Un;o.add(new Z().box(0,0,0,5.2,1.5,7.2,13081204).box(0,.05,-5.4,5.24,1.62,3.6,5923408).box(-3,.1,.6,.9,1,2.2,13081204).box(-1.3,.77,.6,.1,.02,5.4,11041882).box(0,.77,.9,.1,.02,4.9,11041882).box(1.3,.77,.6,.1,.02,5.4,11041882).mesh(`plaster`)),e.add(o);let s=new Ys(220,new Dr);s.mesh.castShadow=!0,e.add(s.mesh);let c=zs(31),l=Array.from({length:220},()=>[c(),c(),c(),c(),c()]);return{scene:e,beef:r,palm:o,cloth:t,crumble(e,t){s.begin(),l.forEach(([n,r,i,a,o],c)=>{let l=(c%4-1.5)*.95+(n-.5)*.6,u=.95+(r-.5)*.6,d=(i-.5)*1.7,f=a*6.28,p=Math.sqrt(o)*1.75,m=Math.cos(f)*p,h=Math.sin(f)*p*1.1,g=.86+(1-p/1.8)*.75*r,_=Math.min(1,Math.max(0,t*1.7-n*.7)),v=Math.sin(_*Math.PI)*.12;s.add(e.x+l+(m-l)*_,e.y+u+(g-u)*_+v,e.z+d+(h-d)*_,.17+a*.16,c%7==0?12173768:c%3?4409423:6048832,1,n*6*_,r*6*_)}),s.end()}}}var tu=[[20,12],[31,22],[24,25],[37,14]];function nu(){let e=new qn;e.background=new U(131845);let t=new Z;t.box(0,1.2,-1.3,3.2,2.6,.1,11910342).box(-1.6,1.2,0,.1,2.6,2.8,10923705).box(0,-.1,0,3.2,.1,2.8,8226192).box(0,2.5,0,3.2,.1,2.8,9081501),t.box(1.6,.35,0,.1,.9,2.8,10923705).box(1.6,2.2,0,.1,.6,2.8,10923705).box(1.6,1.35,-1,.1,1.2,.8,10923705).box(1.6,1.35,1,.1,1.2,.8,10923705),t.box(-.2,1,-1.08,1.5,.06,.36,9081501).box(-.2,.55,-1.12,1.5,.8,.26,10068396),e.add(t.mesh(`panel`));let n=new Z;n.box(-1.2,1.35,-1.12,.6,1.9,.22,4609643).box(-1.2,1,-1,.64,.06,.06,2896701).box(-1.2,1.7,-1,.64,.06,.06,2896701),e.add(n.mesh(`cloth`));let r=new Z().box(0,0,0,.44,.52,.04,4862756).mesh(`wood`);r.position.set(-.32,1.4,-1.2),e.add(r);let i=new W(new wr(.36,.432),new Dr({map:Wl()}));i.position.set(-.32,1.4,-1.178),e.add(i);let a=new Un;a.add(new Z().box(0,0,0,.2,.13,.07,2896701).box(0,0,.035,.17,.1,.01,5857647).box(-.07,.1,0,.014,.1,.014,9279141).box(.03,-.025,.043,.08,.02,.006,14710316).mesh(`plain`));let o=qs(3800970,6,.028,.028,.012);o.position.set(.055,.025,.044),a.add(o),e.add(a);let s=new ni(3800970,.3,1.6,1.8);e.add(s);let c=qs(4161488,1.2,.02,1.2,1.2);c.position.set(1.72,1.35,0),e.add(c);let l=new Zr(9420031,13,8,.8,.6,1.4);l.position.set(2.6,1.8,.7),l.target.position.set(-.6,1.2,-1),l.castShadow=!0,l.shadow.mapSize.set(512,512),l.shadow.bias=-.003,e.add(l,l.target,new Gr(5531004,921878,.6));let u=new ni(16762508,1,2.4,1.7);u.position.set(-.1,1.95,-.85),e.add(u);let d=new Cl(`zhang`,bl({shell:`#c9cfd6`,shade:`#98a1ad`,stripe:`#3d6db0`,visor:`clear`}),1.8,``);return e.add(d.root),{scene:e,zhang:d,unit:a,led:o,ledLight:s}}var ru={title:[`..........................,...........####...........,...........###............,.....#.....###............,.....###...###..###.......,....#####..###...####.....,....###....###....####....,...####....###.....####...,...###.....###......####..,..###......###.......###..,..##.......###.......###..,.##........###........##..,#..........###............,...........#..............,...........###............,...........###............,...........###.....###....,..#####################...,..........####............,...........###............,...........###............,...........###............,...........###.......##...,...........###......####..,#########################.,..........................`.split(`,`),`..........................,....####...####...####....,....####...###....###.....,....####...###....###.....,....####...###....###.....,....####...###....###.....,....####...###....###.....,....####...###....###.###.,.#########################,....####...####..####.....,....####...###....###.....,....####...###....###.....,....####...###....###.....,....####...###....###.....,....####...###....###.....,....####...###....###.....,....####...##########.....,....####...###....###.....,....####...###....###.....,....####...##.............,....####..................,....####.............##...,....####............####..,....#####################.,.....##...................,..........................`.split(`,`),`.........#................,.........###..............,..........####............,..........####............,...........####...........,...........###......#.....,...................###....,..#####################...,..................#####...,.................#####....,................#####.....,...............#####......,..............#####.......,.............####.........,............####..........,...........####...........,..........###.............,........###...............,.......##.................,....###...................,..#######.................,.####..######.............,####....#################.,.###.....###############..,..#........#############..,..........................`.split(`,`),`....##.........###........,....####.......####.......,....####.......####.......,....###....#...####.......,...####...###..####.......,...###########.####.......,...###....####.####.......,...###....###..####.......,..###....####..####.......,..###....####..######.....,..#####..####..########...,.##..###.###...####.####..,.##..#######...####..####.,##...#######...####..####.,#.....#####....####...###.,.......####....####...##..,.......###.....####.......,.......###.....####.......,......###......####.......,.....###.......####.......,.....###.......####.......,....###........####.......,...##..........####.......,..##...........####.......,##.............####.......,...............##.........`.split(`,`)],hull:[[`....##....##....`,`..############..`,`..#############.`,`....##....##....`,`################`,`################`,`.......##.......`,`..############..`,`..##...##...##..`,`..############..`,`..##...###..##..`,`..############..`,`..############..`,`....##....###...`,`.#####.....####.`,`.###.........##.`],[`.##.............`,`.###############`,`..##############`,`.............##.`,`.............##.`,`###...#####..##.`,`####..##.##..##.`,`..#...#..##..##.`,`......#..##..##.`,`...#..#####..##.`,`...##.#####..##.`,`..##..#......##.`,`.###.........##.`,`.##.........###.`,`.##......######.`,`..........####..`]]},iu=Math.PI/180,au=27*iu,ou=3.1*iu,su=1500,cu=su*Math.sin(au),lu=52,uu=new F(0,-.3,-1).normalize(),du=new F(1,0,0),fu=new F().crossVectors(du,uu).negate().normalize();fu.y<0&&fu.negate();var pu=.42;function mu(e,t=new F){let n=au+ou*(1-2*e),r=Math.cos(n),i=Math.sin(n);return t.set(0,0,0).addScaledVector(uu,r).addScaledVector(fu,i*Math.cos(pu)).addScaledVector(du,i*Math.sin(pu))}var hu=`
attribute vec3 color; varying vec3 vC; varying vec3 vP; varying vec3 vN;
void main(){ vC = color; vP = position; vN = normal; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,gu=`
varying vec3 vC; varying vec3 vP; varying vec3 vN;
uniform vec3 sun; uniform vec3 toEye; uniform float voxel; uniform float night; uniform float cloud; uniform float warm; uniform float power;
float h(vec3 p){ p = fract(p*0.3183099+0.1); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
void main(){
  vec3 cell = floor((vP - vN*voxel*0.5)/voxel)+0.5;
  vec3 n = normalize(cell);
  float d = dot(n, sun);
  float facet = 0.80 + 0.20*max(dot(vN, n), 0.0);
  float day = smoothstep(-0.02, 0.42, d);
  float dusk = exp(-pow((d-0.10)/0.15, 2.0));
  vec3 lit = mix(vec3(1.0,0.98,0.94), vec3(1.0,0.46,0.20), clamp(warm*(1.0-smoothstep(0.05,0.62,d)),0.0,1.0));
  vec3 c = vC*lit*day*1.25*facet;
  c += vC*vec3(1.0,0.36,0.16)*dusk*0.85*warm;
  float sea = step(vC.r*1.5, vC.b)*(1.0-cloud);
  vec3 rf = reflect(-sun, n);
  c += sea*vec3(1.0,0.50,0.22)*pow(max(dot(rf, toEye),0.0), 7.0)*2.4*smoothstep(-0.05,0.18,d)*(0.75+0.5*h(cell));
  float dark = 1.0-smoothstep(-0.12, 0.10, d);
  c += vC*vec3(0.10,0.16,0.30)*0.30*dark*facet;
  float land = (1.0-step(vC.r*1.15, vC.b))*(1.0-cloud);
  float city = step(0.86, h(cell*1.7))*land*night*dark;
  c += city*vec3(1.0,0.66,0.28)*2.1;
  float rim = pow(1.0-max(dot(n, toEye),0.0), 3.0);
  c += rim*mix(vec3(0.20,0.42,0.85), vec3(1.0,0.45,0.2), warm*0.55)*(0.10+0.34*smoothstep(-0.25,0.5,d));
  gl_FragColor = vec4(c*power, 1.0);
}`,_u=`
varying vec2 vUv; uniform float cells, r0, set, power; uniform vec2 sunAt;
void main(){
  vec2 p = (floor(vUv*cells)+0.5)/cells*2.0-1.0;
  p *= 2.0;
  float r = length(p);
  float d = max(0.0, r-r0);
  float toward = max(0.0, dot(normalize(p), normalize(sunAt))*0.5+0.5);
  float spread = mix(26.0, 5.0, smoothstep(0.0,0.8,set)) ;
  float w = pow(toward, spread) + 0.10*pow(toward, 2.0) + 0.028;
  float late = 1.0-smoothstep(0.98, 1.25, set)*0.78;
  float thin = exp(-d*46.0), wide = exp(-d*11.0);
  vec3 hot = mix(vec3(1.0,0.80,0.52), vec3(1.0,0.42,0.16), clamp(set,0.0,1.0));
  vec3 c = mix(vec3(0.16,0.40,0.95), hot, clamp(pow(toward, spread*0.6),0.0,1.0));
  vec3 col = c*(thin*3.0 + wide*0.45)*w*late*power;
  float amount = max(col.r, max(col.g, col.b));
  gl_FragColor = vec4(col/max(amount, 1e-4)*floor(amount*40.0+0.5)/40.0, 1.0);
}`,vu=`
varying vec2 vUv; uniform float cells, set, power, disc;
void main(){
  vec2 p = (floor(vUv*cells)+0.5)/cells*2.0-1.0;
  float r = length(p);
  float body = step(r, 0.2);
  vec3 hot = mix(vec3(1.0,0.90,0.72), vec3(1.0,0.55,0.22), smoothstep(-0.2,1.0,set));
  float cor = pow(max(0.0,1.0-r), 5.0)*0.22 + pow(max(0.0,1.0-r),14.0)*0.7;
  vec3 c = disc > 0.5 ? hot*body*7.0 : hot*cor*(1.0-smoothstep(0.35,1.02,set));
  gl_FragColor = vec4(c*power, 1.0);
}`,yu=`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,bu=3,xu=8;function Su(){let e=new qn;e.background=new U(258);let t=new Un;e.add(t);let n=zs(2010);for(let[e,r,i]of[[1500,1.4,.5],[420,2.2,.95],[70,3.4,1.7]]){let a=[],o=[];for(let t=0;t<e;t++){let e=new F(n()-.5,n()-.5,n()-.5).normalize();n()<.6&&(e.y=e.y*.22+e.x*.5,e.normalize()),e.multiplyScalar(4200),a.push(e.x,e.y,e.z);let t=n(),r=i*(.4+n()*.8);o.push(r*(.75+t*.35),r*.88,r*(1.12-t*.35))}let s=new un;s.setAttribute(`position`,new tn(a,3)),s.setAttribute(`color`,new tn(o,3));let c=new _r(s,new fr({size:r,sizeAttenuation:!1,vertexColors:!0,depthWrite:!1}));c.frustumCulled=!1,t.add(c)}let r=new Un,i=new Un,a=cu/lu;i.rotation.set(.5,2.45,.35);let o=uu.clone().negate().applyQuaternion(new re().setFromEuler(i.rotation).invert()),s=(e,t,n,r)=>(e-r)*o.x+(t-r)*o.y+(n-r)*o.z<r*.12,c=(e,t,n)=>Bs(e/17,t/17,n/17,11)*.62+Bs(e/7,t/7,n/7,5)*.28+Bs(e/3,t/3,n/3,2)*.1,l=e=>new Mn({vertexShader:hu,fragmentShader:gu,toneMapped:!1,uniforms:{sun:{value:new F},toEye:{value:uu.clone().negate()},voxel:{value:a},night:{value:1},cloud:{value:e},warm:{value:1},power:{value:1}}}),u=l(0),d=l(1),f=e=>e,p=new W(ll(lu,(e,t,n,r)=>{if(s(e,t,n,lu))return null;if(r<.94)return 0;let i=c(e,t,n),a=Math.abs(t-lu)/lu;return a>.86?f(14674418):i>.56?i>.66?9270864:a<.3?5208636:8161868:i>.535?11902056:i>.5?2519976:i>.42?1396876:998516},{voxel:a}),u),m=new W(ll(53.6,(e,t,n,r)=>r<.972||s(e,t,n,54)?null:Bs(e/13,t/4.5,n/13,21)*.65+Bs(e/4,t/2.5,n/4,22)*.35>.6?15922423:null,{voxel:a}),d);i.add(p,m),r.add(i),r.position.copy(uu).multiplyScalar(su),t.add(r);let h={transparent:!0,blending:2,depthWrite:!1,toneMapped:!1},g=new Mn({vertexShader:yu,fragmentShader:_u,...h,uniforms:{cells:{value:208},r0:{value:1/Math.cos(au)-.012},set:{value:0},power:{value:1},sunAt:{value:new P(Math.sin(pu),Math.cos(pu))}}}),_=new $e().makeBasis(du,fu,uu.clone().negate()),v=new W(new wr(cu*4,cu*4),g);v.quaternion.setFromRotationMatrix(_),v.position.copy(r.position),v.renderOrder=1,t.add(v);let y=[1,0].map(e=>new Mn({vertexShader:yu,fragmentShader:vu,...h,uniforms:{cells:{value:e?75:90},set:{value:0},power:{value:1},disc:{value:e}}})),b=2600,x=b*Math.tan(ou)*2/.2,S=y.map((e,n)=>{let r=new W(new wr(x*(n?1.7:1),x*(n?1.7:1)),e);return r.renderOrder=2+n,t.add(r),r}),C=new ai(16777215,3);C.castShadow=!0,C.shadow.mapSize.set(1024,1024),C.shadow.bias=-6e-4,C.shadow.normalBias=.03;let w=new ai(12898272,.3),T=new Gr(5660009,2896187,.6),E=new ni(16722458,0,9,1.6),D=new ni(16761466,0,9,1.4);e.add(C,C.target,w,w.target,T,E,D);let O=new Un,k=2.1;O.add(new W(cl({size:[84,84,14],at:(e,t,n)=>{let r=e-41-.5,i=t-41-.5,a=n-7,o=Math.hypot(r,i),s=X(Math.floor(e/3),Math.floor(t/3),n),c=s>.86?10134446:s>.4?13949149:13028306,l=Math.atan2(i,r);if(o>32.5&&o<40.6&&Math.abs(a)<5)return Math.abs(a)>=4&&(o>39||o<34)?null:(l/(Math.PI*2)*36+36)%1<.07?5857903:o>36&&o<37.2?3883855:Math.floor((l/(Math.PI*2)+1)*36)%9==2&&o>37.2?14250026:c;if(o<9&&Math.abs(a)<7)return o>7.6&&Math.floor(l/Math.PI*9+18)%3==0?5857903:o<3.4?3752269:c;if(o>=9&&o<=33&&Math.abs(a)<2)for(let e=0;e<6;e++){let t=e*Math.PI/3+.26,n=Math.abs(-r*Math.sin(t)+i*Math.cos(t)),a=r*Math.cos(t)+i*Math.sin(t);if(a>0&&n<1.7)return Math.floor(a)%5==0?7831950:c}return null}},{voxel:k}),Ws()));let ee=new Ys(520,new Jt);ee.begin();for(let e=0;e<260;e++){let t=e/260*Math.PI*2;if(X(e,8)<.32)continue;let n=36.6*k;ee.add(Math.cos(t)*n,Math.sin(t)*n,-5.15*k,1.1,X(e,3)>.3?16767392:12574975,1.6+X(e,4)*1.8,0,0)}for(let e=0;e<40;e++){let t=e/40*Math.PI*2;ee.add(Math.cos(t)*5.6*k,Math.sin(t)*5.6*k,-7.1*k,.9,16769716,2.4)}ee.end(),O.add(ee.mesh);let A=new Un;A.add(new Z().box(0,0,0,1.2,1.2,2600,9279141).mesh(`plain`,{cast:!1,receive:!1}));let j=[0,1,2,3,4,5].map(()=>{let e=new Z().box(0,2.2,0,4,3.2,9,13028306).box(0,2.4,0,4.1,.8,7,3883855).mesh(`panel`,{cast:!1}),t=qs(16773324,5,1.6,1.2,.4);return t.position.set(0,2.4,-4.8),e.add(t),A.add(e),e});A.quaternion.setFromUnitVectors(new F(0,0,-1),uu),e.add(O,A);let M=new Un,te=new Z;for(let e=0;e<9;e++){let t=24+Math.sin(e/8*Math.PI)*26,n=e*17,r=e%4==1?14250026:8884640;te.box(-t*.8,0,n,2,t*1.5,2,r).box(t*.8,e>5?-t*.4:0,n,2,e>5?t*.7:t*1.5,2,r).box(0,-t*.75,n,t*1.6,2,2,r),e<6&&te.box(0,t*.75,n,t*1.6,2,2,r)}te.box(0,-20,68,3,3,140,7831950).box(-28,0,68,1.6,1.6,140,7831950).box(28,0,40,1.6,1.6,84,7831950),M.add(te.mesh(`plain`,{cast:!1,receive:!1}));for(let e=0;e<7;e++){let t=qs(14216447,5,1.6,1.6,1.6);t.position.set((X(e,1)-.5)*60,(X(e,2)-.5)*50,e*19),M.add(t)}e.add(M);let ne=new Un,N=.25,ie=(e,t)=>{for(let[n,r]of[[0,78],[1,96]]){let i=ru.hull[n][15-(t-19)];if(i&&e>=r&&e<r+16&&i[e-r]===`#`)return!0}return!1};ne.add(new W(cl({size:[116,54,14],at(e,t,n){let r=Math.round(((t-54/2)/(54/2))**2*7);if(n<r||n>r+4)return null;let i=Math.hypot(e-48+.5,t-27+.5);return i<10?null:i<13?n>r+2?null:i>12?5857903:Math.floor(Math.atan2(t-27,e-48)/Math.PI*14+28)%2?14721072:2896701:n===r?ie(115-e+0,t)?2898514:t===8||t===9||t===45?14250026:e%18==0||t%14==5?8884640:X(Math.floor(e/18),Math.floor(t/14),3)>.7?13225685:X(e,t)>.95?12370634:14080734:11186877}},{voxel:N}),Ws()));let ae=e=>cl({size:[10,20,2],at(t,n,r){let i=e<0?9.5-t:t+.5,a=Math.hypot(i,n-9.5);return a>10.4?null:r===1?7831950:i<1?2896701:a>8.6?8884640:Math.abs(n-9.5)<1.2&&i>3?14721072:12173513}},{voxel:N}),I=(48-116/2)*N,oe=[-1,1].map(e=>{let t=new W(ae(e),Ws());return ne.add(t),t}),se=new Z().box(I,0,2.1,5.2,5.2,.1,13226714).box(-5.1,0,.8,.1,5.2,2.6,10135218).box(.10000000000000009,0,.8,.1,5.2,2.6,10135218).box(I,-2.6,.8,5.2,.1,2.6,8358550).box(I,2.6,.8,5.2,.1,2.6,10135218);ne.add(se.mesh(`panel`,{material:new Jt({vertexColors:!0,color:new U(12574975).multiplyScalar(.75)})}));let ce=[-1,1].map(e=>{let t=qs(16722458,6,.7,.35,.3);return t.position.set(I+e*4.1,1.6,-1.9),ne.add(t),t});e.add(ne);let le={shell:`#b9c1cb`,shade:`#8a94a2`,stripe:`#3d5a84`},ue={gold:bl({...le,visor:`gold`}),clear:bl({...le,visor:`clear`}),bare:bl({...le,visor:`clear`,bareRight:!0}),bareGold:bl({...le,visor:`gold`,bareRight:!0})},de=new Cl(`zhang`,ue.gold,1.8,`章北海`).sealed();e.add(de.root),de.fig.anchors.back.add(Il(11187134,3103646));let fe=Nl();de.fig.anchors.handR.add(fe.root);let pe=Pl();de.fig.anchors.handL.add(pe);let me=Pl(),he=Ll(),L=Fl();for(let t of[me,he,L])t.scale.setScalar(1.8/32),e.add(t);let ge=new Ys(90,new Jt),_e=new Ys(160,new Jt({color:14674421,transparent:!0,opacity:.35,depthWrite:!1}));e.add(ge.mesh,_e.mesh);let ve={shell:`#eceef1`,shade:`#c2c8d1`,stripe:`#e0762c`},ye={gold:bl({...ve,visor:`gold`}),clear:bl({...ve,visor:`clear`}),cracked:bl({...ve,visor:`cracked`}),blood:bl({...ve,visor:`blood`})},be=[`crewA`,`crewB`,`crewC`,`young`,`crewB`,`crewA`,`photographer`,`crewC`],R=[],xe=Il(13817564,14710316);for(let t=0;t<bu;t++)for(let n=0;n<xu;n++){let r=t===0?[`crewC`,`crewA`,`third`,`chief`,`second`,`young`,`crewB`,`crewC`][n]:be[(n*3+t*5)%be.length],i=t===0&&n===3?`老总师`:``,a=new Cl(r,ye.gold,1.62+X(t,n)*.2,i).sealed();a.fig.anchors.back.add(xe.clone()),e.add(a.root),R.push({actor:a,row:t,col:n,home:new F((n-3.5)*1.22+t%2*.55,t*.98+(X(n,t,4)-.5)*.12,400+t*.95),clearAt:232.6+(t===0&&n===3?0:1+X(n,t)*4.5),hits:[],buddy:-1})}let Se=(e,t)=>R[e*xu+t];Se(0,3).hits=[298,298.12,298.3,298.42,298.6,298.85],Se(0,4).hits=[298.55,298.7,298.95,299.1,299.3],Se(0,2).hits=[299.05,299.2,299.45,299.6,299.8],Se(0,5).hits=[299.7,299.9],Se(1,3).hits=[298.4,298.9],Se(0,3).buddy=19,Se(0,4).buddy=12,Se(0,2).buddy=10,Se(0,5).buddy=6,Se(1,3).buddy=20;let Ce=new Cl(`photographer`,ye.clear,1.72,`摄影师`).sealed();Ce.fig.anchors.back.add(xe.clone());let z=Ul();z.position.set(0,0,1.5),Ce.fig.anchors.handR.add(z),e.add(Ce.root);let B=new Ys(900,new Jt({transparent:!0,opacity:.3,depthWrite:!1})),we=new Ys(700,new Dr);e.add(B.mesh,we.mesh);let Te=new rr(Al(.02,3,14).rotateX(Math.PI/2),kl(),30);Te.frustumCulled=!1,e.add(Te);let V=new W(Ol(`iron`,21,.05,12),kl());e.add(V);let H=new W(Al(.05,3,16),kl());e.add(H);let Ee=new Un;ru.title.forEach((e,t)=>{let n=new W(cl({size:[26,26,4],at:(t,n,r)=>e[25-n][t]===`#`?r===3?14999766:X(t,n,r)>.5?4869717:3817029:null},{voxel:.05}),new Dr({vertexColors:!0}));n.position.x=(t-1.5)*1.72,Ee.add(n)}),e.add(Ee);let De=new F,Oe=new F,ke=new F;function Ae(e,n,a,o){t.position.copy(a.position),a.far=6e3,a.near=e===`zhang`?.06:e===`void`?.05:.3;let s=e!==`void`;r.visible=v.visible=s,S[0].visible=S[1].visible=s,O.visible=s&&e!==`hatch`,A.visible=s&&e!==`hatch`,M.visible=s&&e!==`hatch`,ne.visible=e===`hatch`,de.root.visible=e===`zhang`,de.dress(ue.gold);for(let e of[me,he,L,pe,fe.root,Ee,V,H,Te])e.visible=!1;fe.scope.visible=!0,fe.clip.visible=!0,fe.slide.position.z=3.6,Ce.root.visible=e===`group`;for(let t of R)t.actor.root.visible=e===`group`;for(let e of[ge,_e,B,we])e.begin(),e.end();mu(o,Oe),S.forEach((e,n)=>{e.position.copy(Oe).multiplyScalar(b-n*60),e.lookAt(t.position),e.material.uniforms.set.value=o,e.material.uniforms.power.value=1}),g.uniforms.set.value=o;let c=De.copy(Oe).lerp(uu.clone().negate(),q(.24,.06,Y((o+.3)/1.4))).normalize(),l=new re().setFromEuler(i.rotation).invert();for(let e of[u,d])e.uniforms.sun.value.copy(c).applyQuaternion(l),e.uniforms.toEye.value.copy(uu).negate().applyQuaternion(l),e.uniforms.warm.value=.45+.55*Y((o+.7)/1);i.rotation.y=2.35+n*6e-4;let f=1-Y((o-.15)/.95);C.color.set(16773596).lerp(new U(16752742),Y((o+.1)/.9)),C.intensity=e===`group`?q(1.7,3.2,f)*(1-.72*Y((o-.93)/.14)):q(.08,3.6,f),w.color.set(12898272),w.intensity=.3,w.position.set(0,0,0),T.intensity=.6,E.intensity=0,D.intensity=0;let p=e===`zhang`||e===`void`?De.set(0,0,0):De.set(0,1.2,e===`hatch`?405:401);C.target.position.copy(p),C.position.copy(p).addScaledVector(Oe,40);let m=e===`zhang`||e===`void`?3:e===`hatch`?16:9,h=C.shadow.camera;h.right!==m&&(Object.assign(h,{left:-m,right:m,top:m,bottom:-m,near:1,far:90}),h.updateProjectionMatrix()),w.target.position.copy(p),w.position.copy(p).add(De.set(-4,3,6)),e===`zhang`?(O.position.set(46,26,700),O.scale.setScalar(.42),O.rotation.set(.05,.42,n*.006),M.position.set(-300,60,760),M.rotation.set(.3,.9,.1),M.scale.setScalar(.9),A.position.set(46,26,700)):(O.position.set(8,16,575),O.scale.setScalar(1),O.rotation.set(.04,.16,n*.006),M.position.set(-330,90,820),M.rotation.set(.3,.9,.1),M.scale.setScalar(1),A.position.set(-42,60,575)),j.forEach((e,t)=>e.position.set(0,0,1200-(n*16+t*410)%2400)),ne.position.set(2.5,1,411)}function je(e,t){oe.forEach((t,n)=>t.position.set(I+(n?1:-1)*(1.25+e*2.45),0,-.9+(e>0?.35:0)));for(let e of ce)Js(e,t?3538810:16722458,6);E.color.set(t?3538810:16722458),E.intensity=9,E.position.set(-4.1,2.9,408.4)}function Me(e,t){R.forEach((n,r)=>{let i=n.row*xu+n.col*5%xu,a=e-t-i*.34;if(n.actor.root.visible=a>0,a<=0)return;let o=1-Math.exp(-a*.42),s=(X(r,1)-.5)*1.6+n.home.x*1.1*o,c=-.2+(X(r,2)-.5)*1.5+(n.home.y*1-.4)*o;n.actor.at(s,c,411.8-a*1.9,Math.PI+(X(r,3)-.5)*.4,.22,(X(r,4)-.5)*.5),n.actor.pose(ol(e*1.2+r*2.1)).dress(ye.gold).face(e)})}function Ne(e,t,n){let r=t===2||t===4;return n.set((X(t,e.col,7)-.5)*.26,r?1.42:.92+X(t,e.col,8)*.34,-.17),n}function Pe(e){let t=Y(J(e,226,233)),n=316.6,r=(e,r,i)=>{let a=e.row*xu+e.col,o=.05+(1-t)*.35;i.copy(e.home),i.x+=Math.sin(r*.5+a*1.7)*o+(1-t)*(X(a,5)-.5)*2.4,i.y+=Math.cos(r*.43+a*2.3)*o+(1-t)*(X(a,6)-.5)*1.6,i.z+=(1-t)*X(a,7)*3;let s=Math.max(0,Math.min(1,(r-299.8-X(a,9)*1.2)/5));i.x+=(X(a,10)-.5)*1.8*s,i.y+=(X(a,11)-.5)*1.5*s,i.z+=X(a,12)*1.6*s;let c=r-n-X(a,13)*1.5;if(c>0){let e=1-1/(1+c*c*.055);i.x+=(6-i.x)*e*.95,i.y+=(4-i.y)*e*.9,i.z+=e*118}return i},i=new F;R.forEach((t,a)=>{let o=t.actor,s=t.hits[0]??1/0,c=e>=s;r(t,e,i);let l=e>300+X(a,9)*.9,u=wl(ol(e*.8+a),{hips:[-.04+Math.sin(e*.5+a)*.04,Math.sin(e*.3+a)*.06,Math.cos(e*.4+a)*.05],neck:[.02,Math.sin(e*.45+a*3)*.1,0],armR:[-.12+Math.sin(e*.6+a)*.07,0,.14],armL:[-.12+Math.sin(e*.55+a*2)*.07,0,-.14],legR:[-.16,0,.05],legL:[-.05,0,-.05]});if(c){let n=e-s,c=t.hits.reduce((t,n)=>t+(e>n?Math.exp(-(e-n)*6):0),0),l=1-Math.exp(-n*.7),u={hips:[-.35-c*.25,.15*(t.col-3),.1],neck:[.5*l-c*.5,(X(a,2)-.5)*.8,.25*l],armR:[-1.1*l-c*.6,0,.9*l],armL:[-.8*l-c*.4,0,-1.1*l],legR:[-.7*l,0,.12],legL:[-.25*l+c*.3,0,-.16]},d=Y(J(e,311,316));if(i.z+=(1-Math.exp(-n*.8))*.7,i.y+=Math.sin(n*.3+a)*.25,t.buddy>=0&&d>0){let n=r(R[t.buddy],e,De);n.z-=.95,n.y-=.35,i.lerp(n,d)}o.at(i.x,i.y,i.z,Math.PI+.25*l*(t.col-3.4),-.5*l,(X(a,6)-.5)*1.4*l),o.pose(u).dress(n<.25?ye.clear:n<1?ye.cracked:ye.blood).face(e,n<1.1?`scream`:`closed`)}else{let r=Y(J(e,n+X(a,13)*1.5-.6,n+X(a,13)*1.5+.9)),s={hips:[-.1,Math.sin(e*2+a)*.3,Math.sin(e*1.6+a)*.15],neck:[0,Math.sin(e*2.4+a*2)*.5,0],armR:[-1.6+Math.sin(e*5+a)*.6,0,.5],armL:[-1.5+Math.cos(e*4.6+a)*.6,0,-.5],legR:[-.5+Math.sin(e*4+a)*.4,0,.1],legL:[-.4-Math.sin(e*4+a)*.4,0,-.1]};o.at(i.x,i.y,i.z,Math.PI+r*Math.PI*.95+(l?Math.sin(e*.9+a*3)*.35*(1-r):0),r*1.1,(X(a,3)-.5)*.16),o.pose(rl(u,s,l?Y((e-300-X(a,9)*.9)/.4)*(1-r*.7):0)),o.dress(e>t.clearAt?ye.clear:ye.gold),o.face(e,l?`scream`:e>289&&X(a,2)>.2||t.row===0&&t.col===3?`smile`:`neutral`)}});let a=Y(J(e,301,304));Ce.at(3.2+Math.sin(e*.4)*.1,.4+Math.cos(e*.5)*.1,391.5,-.36,.05,.06),Ce.pose({hips:[-.15,0,0],neck:[.05+a*.2,0,0],armR:[-1.62+a*.7,0,.42],armL:[-1.62+a*.9,0,-.42-a*.5],legR:[-.6,0,.1],legL:[-.3,0,-.1]}).face(e,e>300?`scream`:`neutral`),e>n&&(Ce.root.visible=!1),B.begin(),we.begin();for(let t of R){let n=t.row*xu+t.col;t.hits.forEach((a,o)=>{if(e<a)return;Ne(t,o,De);let s=i.copy(t.home).add(De),c=e-a,l=1.5,u=6.5,d=Math.floor(Math.min(c,u)*26);for(let e=0;e<41;e++){let t=d-e;if(t<0)break;let r=c-t/26;if(r<0||r>l)continue;let i=1-t/26/u*.7,a=X(t,o,n)-.5,f=X(t,o,n,2)-.35,p=3.4*i*(1-r*.25),m=(X(o,n,21)-.5)*1.1,h=(X(o,n,22)-.25)*1;B.add(s.x+(m+a*.34)*r*p,s.y+(h+f*.3)*r*p,s.z+.4*Math.min(1,c)-r*p*.6,(.035+r*.12)*(1-r/l)*1.4,15987182,.85,t,r)}if(!(o>3)){r(t,Math.min(e,311),s),s.z+=(1-Math.exp(-c*.8))*.7,s.y+=1.1;for(let e=0;e<26;e++){let t=c-(.35+e*.12);if(t<0)continue;let r=X(e,o,n,5)-.5,i=X(e,o,n,6)-.4,a=(1-Math.exp(-t*.5))*2.6;we.add(s.x+r*a*1.3,s.y+i*a,s.z-a*(.1+X(e,9)*.55),.018+X(e,o,4)*.034,e%4==0?15321542:e%3?10687002:7146e3,1.15,t*.7+e,t*.9)}}})}let o=e-298.45;if(o>0&&o<7){let e=Se(1,3).home;for(let t=0;t<130;t++){let n=X(t,1)*6.283,r=(X(t,2)-.45)*2.2,i=.5+X(t,3),a=(1-Math.exp(-o*1.1))*2.3*i;B.add(e.x+Math.cos(n)*Math.cos(r)*a,e.y+1+Math.sin(r)*a,e.z+.3+Math.sin(n)*Math.cos(r)*a*.8,.26*(.35+i*.65)*Math.min(1,o*5)*(1-o/7)**1.8,15987182,.85,t+o*.2,t*2)}}if(e>n)for(let t of R){let a=t.row*xu+t.col;if(!t.hits.length)for(let o=0;o<26;o++){let s=o*.12+e%.12;if(e-s<n+X(a,13)*1.5)break;r(t,e-s,i),B.add(i.x+(X(o,a)-.5)*s*.7,i.y+.9+(X(a,o)-.5)*s*.7,i.z-.4-s*.7,(.09+s*.09)*(1-s/3.2),15988731,.75,o,a)}}B.end(),we.end()}function Fe(e,t,n=1){de.root.updateWorldMatrix(!0,!0),fe.muzzle.getWorldPosition(ke);let r=De.set(0,0,1).applyQuaternion(fe.muzzle.getWorldQuaternion(new re)).clone(),i=0,a=0;ge.begin(),_e.begin();for(let[o,s]of t.entries()){let t=e-s;if(!(t<0||t>2.6)){if(i+=Math.exp(-t*15)*Math.min(1,t*60+.25),t<.075){a=1-t/.075;for(let e=0;e<26;e++){let i=(.05+X(e,o)*.42)*(.45+t*9),a=(X(e,o,1)-.5)*.9,s=(X(e,o,2)-.5)*.9;ge.add(ke.x+r.x*i+a*i,ke.y+r.y*i+s*i,ke.z+r.z*i,.055*(1-i*1.4)*n,e%3?16756816:16774096,5,e,e*2)}}for(let e=0;e<6;e++){let n=(1-Math.exp(-t*2.2))*(.5+X(e,o,4)*1.4);_e.add(ke.x+r.x*n+(X(e,o,5)-.5)*n,ke.y+r.y*n+(X(e,o,6)-.5)*n,ke.z+r.z*n,.05*(1-t/2.6),12174548,.55,e+t,o)}}}return ge.end(),_e.end(),D.position.copy(ke).addScaledVector(r,.18),D.intensity=a*2.6,Math.min(1.2,i)}function Ie(e,t){if(de.root.updateWorldMatrix(!0,!0),_e.begin(),t>0){let n=de.fig.anchors.back.getWorldPosition(new F),r=de.root.getWorldQuaternion(new re);for(let i=0;i<60;i++){let a=i*.016+e%.016,o=i%2?1:-1,s=De.set(o*.16+(X(i,1)-.5)*a*.5,-.35-a*3,-.22+(X(i,2)-.5)*a*.5).applyQuaternion(r);_e.add(n.x+s.x,n.y+s.y,n.z+s.z,(.03+a*.13)*(1-a),15068920,1.1*t,i,a*4)}}_e.end()}function Le(e,t){Te.visible=!0;let n=new $e,r=new re,i=new lt,a=new F(1,1,1);for(let o=0;o<30;o++){let s=Math.floor(o/10);De.set((X(o,1)-.5)*1.9+(s-1)*.5,(X(o,2)-.5)*1,t-o*.42-X(o,3)*.3),r.setFromEuler(i.set((X(o,4)-.5)*.16,(X(o,5)-.5)*.16,e*(9+X(o,6)*3))),Te.setMatrixAt(o,n.compose(De,r,a))}Te.instanceMatrix.needsUpdate=!0}return{scene:e,zhang:de,gun:fe,handScope:pe,floatScope:me,floatGlove:he,floatClip:L,wardrobe:ue,members:R,at:Se,photographer:Ce,suits:ye,sun:C,fill:w,ambient:T,signal:E,station:O,dock:M,cable:A,title:Ee,wanderer:V,last:H,bullets:Te,earth:r,globeMat:u,haloMat:g,burst:ge,gas:B,ice:we,hatchVisible:()=>ne.visible,setup:Ae,hatchState:je,procession:Me,photograph:Pe,fire:Fe,thrust:Ie,flight:Le,muzzle:ke}}var Q=e=>e,Cu=e=>new F(...e);function wu(e){let t=[[0,-.75],[31,-.55],[116,-.1],[136,.12],[219,.42],[244,.6],[264,.7],[286,.8],[298,.88],[312,.97],[322,1.06],[332,1.35]];for(let n=1;n<t.length;n++){let[r,i]=t[n],[a,o]=t[n-1];if(e<=r)return q(o,i,J(e,a,r))}return 1.35}function Tu(e){let t=ql(),n=Jl(),r=Yl(),i=Zl(),a=Ql(),o=$l(),s=eu(),c=nu(),l=Su(),u=e.camera,d=t=>Object.assign(e.look,t);function f(t,n,r,i={},a={}){let o=(a.ease??Y)(Ds(n)),s=Cu(r.p).lerp(Cu(i.p??r.p),o),c=Cu(r.l).lerp(Cu(i.l??r.l),o),d=s.distanceTo(c),f=(a.sway??.004)*d;s.x+=Math.sin(t*.71)*f+Math.sin(t*1.93+1)*f*.35,s.y+=Math.sin(t*.93+2)*f*.7,a.jolt&&(c.x+=Math.sin(t*91)*a.jolt*d*.02,c.y+=Math.cos(t*77)*a.jolt*d*.026),u.position.copy(s),u.up.set(Math.sin(a.roll??0),Math.cos(a.roll??0),0),u.fov=q(r.f,i.f??r.f,o),u.near=.02,u.far=200,u.lookAt(c),e.scene===l.scene&&(l.station.visible||l.hatchVisible())&&(s.sub(c).normalize().multiplyScalar(10),l.fill.position.copy(l.fill.target.position).add(s).add(new F(-4.5,5,0)))}let p=[],m=(t,n,r,i,a)=>{p.push({id:t,start:n,end:r,update:({time:t,progress:n,localTime:r})=>{e.scene=i,e.time=t,Object.assign(e.look,cc()),a(t,n,r)}})},h={exposure:1.05,bloom:.8,threshold:1.1,contrast:1.08,saturation:.95,vignette:.55,lift:[0,.002,.008]};m(`void-stone`,0,13,l.scene,(e,t)=>{l.setup(`void`,e,u,-.75),d({...h,bloom:.4,exposure:1.1,fade:1-Y(e/.9)}),d({fade:.08*(1-Ds(e/.9)),exposure:1.45}),l.sun.position.set(-26,13,9),l.sun.target.position.set(0,0,0),l.sun.color.set(16773340),l.sun.intensity=4.2,l.sun.castShadow=!0,l.fill.position.set(12,-5,-10),l.fill.intensity=1.1,l.ambient.intensity=.1;let n=J(e,2,13)**2.4;l.wanderer.visible=!0,l.wanderer.position.set(Math.sin(J(e,0,13)*Math.PI)*3.1-.25,q(-.05,0,t)-Math.sin(t*Math.PI)*.5,-n*230),l.wanderer.rotation.set(e*.13+.5,e*.21+.4,e*.05);let r=Y(J(e,4.6,7.2))*(1-Y(J(e,10.4,12.2)));l.title.visible=r>.002,l.title.position.set(0,.25,-6.5-e*.09),l.title.rotation.set(0,0,0),l.title.children.forEach((t,n)=>{let r=Y(J(e,4.6+n*.45,6.4+n*.45))*(1-Y(J(e,10.4,12.2)));t.material.color.setScalar(r*1.1)}),f(e,t,{p:[0,0,4.7],l:[0,0,0],f:30},{p:[0,0,5.1]},{ease:Q,sway:.001}),u.far=6e3});let g=(e,t=1)=>{let n=ol(e);return rl({neck:n.neck,armR:[-.3,0,.2],armL:[-.25,0,-.22],legR:[-.25,0,.06],legL:[-.08,0,-.06],hips:[0,0,0]},n,t)};m(`adrift-wide`,13,21,l.scene,(e,t)=>{l.setup(`zhang`,e,u,wu(e)),d({...h,exposure:1,bloom:.9}),l.fill.intensity=1.5,l.zhang.at(0,-.9,0,.35+(e-13)*.02,.1,-.22+t*.1).pose(g(e)).face(e),f(e,t,{p:[1.6,-5,19],l:[1.9,-.7,0],f:34},{p:[1.3,-3.7,13.5],l:[1.5,-.55,0]},{ease:Q,sway:.001,roll:-.04}),u.far=6e3}),m(`adrift-visor`,21,26.3,l.scene,(e,t)=>{l.setup(`zhang`,e,u,wu(e)),d({...h,exposure:1.12}),l.fill.intensity=1.25;let n=Y(J(e,23.4,25.6));l.zhang.at(0,0,0,.1+n*.7,.04,.06).pose(wl(g(e,.7),{neck:[-.05,.05+n*.85,0]})).face(e),f(e,t,{p:[-.75,1.32,1.9],l:[.1,1.42,0],f:34},{p:[-.55,1.34,1.72]},{ease:Q,sway:.003,roll:.05}),u.far=6e3}),m(`adrift-sun`,26.3,31,l.scene,(e,t)=>{l.setup(`zhang`,e,u,wu(e)),l.zhang.root.visible=!1,d({...h,exposure:.95,bloom:.95});let n=mu(wu(e));f(e,t,{p:[0,0,0],l:[n.x*100-9.5,n.y*100-6.2,n.z*100],f:30},{f:26},{ease:Q,sway:0}),u.far=6e3});let _={exposure:1.02,bloom:.6,threshold:.95,contrast:1.06,saturation:.92,vignette:.7,lift:[.012,.007,.004],gain:[1.02,1,.96]};m(`hutong`,31,38,n.scene,(e,t)=>{n.ambient(e),d({exposure:1.25,bloom:.75,vignette:.7,contrast:1.05,lift:[0,.004,.014]});let r=J(e,31,36.4),i=Y(J(e,35.2,36.4));n.zhang.at(-.15+i*1.5,0,q(3.4,-2.35,r),Math.PI-i*1.35).pose(al(e,.82)),f(e,t,{p:[-1.15,.85,8.2],l:[.35,2.15,-4],f:38},{p:[-1,1,6.2],l:[.5,2.05,-4]},{ease:Q})});let v=(e,t={})=>wl(il(e),Tl,{armR:[-.95,0,.32],armL:[-.95,0,-.32],neck:[.12+Math.sin(e*.7)*.03,0,0]},t),y=(e,t={})=>wl(il(e),Tl,{armR:[-.72,0,.14],armL:[-.72,0,-.14],neck:[.03+Math.sin(e*.6)*.015,0,0]},t),b=[-.2,-.17,-.95,.1],x=[.35,-.17,1.12,Math.PI+.12];function S(e,n={}){t.ambient(e),t.collector.root.visible=!0;let{stones:r=`shelf`,zhang:i=!0,lit:a=!0}=n;t.strip.visible=a,t.backing.color.set(a?9276032:1512463),t.door.rotation.y=0,t.pot.position.set(.62,.895,-.3),t.pot.rotation.set(0,0,0),t.cup.position.set(.42,.83,.34),t.cup.rotation.set(0,0,0),t.glass.position.set(-.48,.81,.2),t.glass.rotation.set(-Math.PI/2,0,.7),t.specimen.visible=!0,t.specimen.position.set(-.14,.88,.04),t.specimen.rotation.set(-.35,.15,0),t.key.intensity=11,t.spill.intensity=1.1,t.bulb.visible=!0,t.beam.visible=!0,t.steam.visible=!0,t.spill.position.set(-.35,1.2,.18),t.irons.forEach((e,n)=>{e.visible=r!==`gone`,e.scale.setScalar(1),r===`table`?e.position.set(-.06+n*.27,.905,.12+n%2*.05):e.position.set(...t.slot(n)),e.rotation.set(0,n*1.4-(n===1?1.4:0),0)}),r===`table`&&t.specimen.position.set(-.62,.87,.2),t.zhang.root.visible=i,t.collector.at(...b).pose(v(e)).face(e),t.zhang.at(...x).pose(y(e)).face(e),d(_)}m(`museum-wide`,38,43.8,t.scene,(e,n)=>{S(e);let r=J(e,38,41.2),i=Y(J(e,41.2,42.2));t.door.rotation.y=-1.5*(1-Y(J(e,39.6,41.2)));let a=Y(J(e,39.4,40.3));t.collector.pose(v(e,{neck:[.55-a*.6,a*.35,0],armR:[-1.55+a*.5,0,.42]})),t.collector.face(e,a>.5?`smile`:`neutral`),t.glass.position.set(-.32,1.02,-.32),t.glass.rotation.set(-.5,0,0),a>.4&&(t.glass.position.set(-.48,.81,.2),t.glass.rotation.set(-Math.PI/2,0,.7));let o=q(2,.42,Y(r)),s=q(3,1.35,Y(r)),c=Math.PI+.75-Y(J(e,40.2,41.4))*.65;i<=0?t.zhang.at(o,0,s,c).pose(r<1?al(e,.95):il(e)):t.zhang.at(q(o,.35,i),-.17*i,q(s,1.12,i),Math.PI+.12).pose(rl(il(e),y(e),i)),f(e,n,{p:[-2.85,1.95,2.95],l:[.35,.95,-.7],f:44},{p:[-2.45,1.8,2.7],l:[.25,.95,-.6]},{ease:Q})});let C=(e,t,n=0,r=27)=>f(e,t,{p:[-.62+n*.35,1.28,-.95+n*.6],l:[.36,1.17,1.12],f:r},{p:[-.52+n*.35,1.27,-.78+n*.6]},{ease:Q}),w=(e,n,r=0,i=27)=>{t.zhang.root.visible=!1,t.steam.visible=!1,t.spill.position.set(.1,1.45,.35),f(e,n,{p:[.72-r*.3,1.3,1.3-r*.55],l:[-.16,1.14,-.95],f:i},{p:[.64-r*.3,1.28,1.14-r*.55]},{ease:Q})};m(`zhang-first`,43.8,46.1,t.scene,(e,n)=>{S(e),t.collector.root.visible=!0,t.zhang.pose(y(e,{neck:[.02,-.2+.1*n,0]})).face(e,e>45.5?`smile`:`neutral`),C(e,n)}),m(`collector-tea`,46.1,52,t.scene,(e,n)=>{S(e);let r=Y(J(e,46.4,47.2))*(1-Y(J(e,49.4,50.2)));t.pot.position.set(q(.62,.1,r),.895+r*.16,q(-.3,-.16,r)),t.pot.rotation.set(0,q(0,.5,r),-.5*r),t.collector.pose(v(e,{neck:[.05+r*.2,.05,0],armL:[-.95-r*.4,0,-.32+r*.2]})).face(e,`smile`),w(e,n,.35)}),m(`stone-macro`,52,60.2,t.scene,(e,n,r)=>{S(e),t.zhang.root.visible=!1,t.specimen.position.set(-.12,.94,.1),t.specimen.rotation.set(-.12+Math.sin(e*.4)*.05,-.5+r*.12,0);let i=Y(J(e,54.6,57));t.glass.position.set(q(-.5,-.12,i),q(.86,.95,i),.28),t.glass.rotation.set(0,.1,.25),t.collector.pose(v(e,{neck:[.32,0,Math.sin(e*.5)*.05],hips:[.14,0,0],armR:[-1.32,0,.2],armL:[-1.35,0,-.12]})).face(e,`neutral`),t.spill.intensity=1,t.spill.position.set(.25,1.25,.75),t.steam.visible=!1,d({exposure:.95,vignette:.8}),f(e,n,{p:[.2,1.01,.62],l:[-.13,1.02,0],f:34},{p:[-.02,1,.54],l:[-.13,1.03,0]},{ease:Q})});let T=(e,n)=>{let r=t.cup;r.position.set(q(.42,.33,n),q(.83,1.06,n),q(.34,.6,n)),r.rotation.set(0,0,Math.sin(e*1.2)*.04*n)};m(`tea-is-stone`,60.2,66.2,t.scene,(e,n)=>{S(e);let r=Y(J(e,62.8,63.9));T(e,r),t.zhang.pose(y(e,{armR:[-.72-r*.6,0,.14+r*.25],armL:[-.72-r*.62,0,-.14-r*.25],neck:[.02+r*.12,-.08,0]})).face(e,`smile`),C(e,n,.55,28)}),m(`haggling`,66.2,70.2,t.scene,(e,n)=>{S(e),T(e,1-Y(J(e,66.4,67.4)));let r=Y(J(e,66.4,67))*(1-Y(J(e,69,69.8))),i=Math.sin(e*13)*.05*Y(J(e,66.5,67))*(1-Y(J(e,68.4,69.4)));t.collector.pose(v(e,{hips:[-.08*r+i*.5,0,0],neck:[-.1*r+i,.05,.08*r],armR:[-.95-r*.55,0,.32-.3*r]})).face(e,`smile`),w(e,n,.45,27)}),m(`two-shot`,70.2,73.7,t.scene,(e,n)=>{S(e),t.collector.pose(v(e,{hips:[.1,0,0]})).face(e,`smile`),f(e,n,{p:[-2.75,1.32,.62],l:[.6,1.02,.05],f:33},{p:[-2.6,1.3,.58]},{ease:Q})}),m(`requirements`,73.7,81.2,t.scene,(e,n)=>{S(e),t.collector.root.visible=!0;let r=Y(n);t.spill.intensity=1.1-r*.5,d({exposure:1.12-r*.1,vignette:.7+r*.35,saturation:1-r*.18}),t.zhang.pose(y(e,{neck:[.02,.02,0]})).face(e,`narrow`),f(e,n,{p:[-.12,1.26,-.42],l:[.35,1.24,1.12],f:29},{p:[.12,1.24,-.08],l:[.35,1.27,1.12]},{ease:Q,sway:.002}),t.collector.root.visible=!1}),m(`hesitation`,81.2,85.5,t.scene,(e,n)=>{S(e);let r=Y(J(e,84,85.2));t.collector.pose(v(e,{neck:[.05,.05+r*1,.04],hips:[0,r*.5,0]})).face(e,`neutral`),w(e,n,.6,25)}),m(`three-stones`,85.5,92.3,t.scene,(e,n)=>{S(e,{stones:`table`});let r=0;t.irons.forEach((t,n)=>{let i=Cc[n],a=1-J(e,i-.55,i);t.visible=e>i-.55,t.position.y+=a*a*.42,t.position.z-=a*.22,e>i-.7&&e<i+.25&&(r=1)}),t.collector.pose(v(e,{hips:[.16,0,0],neck:[.2-Y(J(e,89.4,90))*.2,.08,0],armR:[-1-r*.35,0,.1],armL:[-1,0,-.3]})).face(e,e>89.6?`smile`:`neutral`),t.cup.position.set(.42,-5,.3),t.pot.position.y=-5,t.steam.visible=!1,t.spill.intensity=1.6,t.spill.position.set(.45,1.35,.85),f(e,n,{p:[.62,.95,.98],l:[.12,1,-.2],f:34},{p:[.42,.97,.9],l:[.08,1.02,-.2]},{ease:Q,jolt:Cc.reduce((t,n)=>t+(e>n?Math.exp(-(e-n)*9):0),0)*.14}),t.zhang.root.visible=!1}),m(`agreed`,92.3,94.7,t.scene,(e,n)=>{S(e,{stones:`table`}),t.collector.root.visible=!1,t.zhang.face(e,`neutral`),f(e,n,{p:[0,1.1,-.62],l:[.34,1.13,1.12],f:28},{},{ease:Q})}),m(`conscience`,94.7,98.4,t.scene,(e,n)=>{S(e,{stones:`table`}),t.collector.root.visible=!0;let r=Y(J(e,95.2,95.8))*(1-Y(J(e,97.2,98)));t.collector.pose(v(e,{neck:[.12,-.15,.1*r],armR:[-.95-r*1.75,0,.32+r*.28+Math.sin(e*14)*.04*r]})).face(e,`smile`),w(e,n,.55,26)}),m(`respect`,98.4,104.9,t.scene,(e,n)=>{S(e,{stones:`table`}),t.collector.root.visible=!1;let r=Y(J(e,100,101));t.spill.intensity=.8,d({vignette:.95,saturation:.88}),t.zhang.pose(y(e,{neck:[.05+r*.24,-.1*r,0]})).face(e,`narrow`),f(e,n,{p:[-.14,1.12,-.3],l:[.35,1.2,1.12],f:30},{p:[.1,1.12,.02],l:[.35,1.24,1.12]},{ease:Q,sway:.002})}),m(`blessing`,104.9,109.4,t.scene,(e,n)=>{S(e,{stones:`table`}),t.collector.root.visible=!0;let r=Y(J(e,105,106));t.cup2.position.set(q(.2,-.05,r),q(.83,1.05,r),q(-.32,-.45,r)),t.collector.pose(v(e,{neck:[-.02,.05,0],armR:[-1.15-r*.15,0,.45],armL:[-1.1-r*.15,0,-.35]})).face(e,`smile`),w(e,n,.7,25)});let E=(e,n)=>f(e,n,{p:[1.8,t.shelfY+.2,-2.8],l:[1.05,t.shelfY-.02,.4],f:46},{p:[1.8,t.shelfY+.18,-2.74]},{ease:Q,sway:6e-4});function D(e,n){S(e,{stones:`gone`,zhang:!1}),t.collector.root.visible=!1,t.spill.position.set(1.45,t.shelfY+.34,-2.32),t.spill.intensity=.34,d({exposure:1.05,vignette:.95,saturation:.85}),f(e,n,{p:[1.62,t.shelfY+.34,-1.86],l:[1.8,t.shelfY-.02,-2.6],f:33},{p:[1.78,t.shelfY+.33,-2]},{ease:Q,sway:.001})}m(`he-leaves`,109.4,113.3,t.scene,(e,n)=>{S(e,{stones:`gone`}),t.cup2.position.set(.2,.83,-.32);let r=J(e,109.6,113.2);t.door.rotation.y=-1.5*Y(J(e,111,112))*(1-Y(J(e,113.5,wc))),t.zhang.at(q(.7,2.1,Y(r)),0,q(1.3,4.1,r),.5-.4*r).pose(al(e,.95)),t.zhang.root.visible=e<113.7,t.collector.pose(v(e,{neck:[.3*Y(J(e,114,115)),.25,0],hips:[0,.2,0]})),E(e,n),d({exposure:1.25})}),m(`three-absences`,113.3,116,t.scene,(e,t)=>{D(e,t),d({fade:Y(J(e,115.2,116))})}),m(`contact`,116,121,l.scene,(e,t)=>{l.setup(`zhang`,e,u,wu(e)),d({...h,exposure:.98,bloom:.9,fade:1-Y(J(e,116,116.7))}),l.fill.intensity=1.1;let n=Y(J(e,118.4,119.8));l.handScope.visible=!0,l.zhang.at(0,-.9,0,-.1,.02,.05).pose(rl(g(e,.6),wl(g(e,.3),{armL:[-1.95,0,-.42],neck:[.02,0,0]}),n)).face(e),f(e,t,{p:[1.5,-1.35,5.4],l:[1.15,.05,0],f:37},{p:[1.4,-1.25,4.8]},{ease:Q,sway:.001}),u.far=6e3}),m(`sight-wheel`,121,124.4,l.scene,(e,t)=>{l.setup(`zhang`,e,u,wu(e)),l.zhang.root.visible=!1,d({...h,scope:1,exposure:.78,bloom:.5}),l.fill.intensity=0,f(e,t,{p:[0,1.5,0],l:[40,24,700],f:9.5},{l:[46,26,700],f:6.6},{sway:9e-4}),u.far=6e3}),m(`sight-hatch`,124.4,128.7,l.scene,(e,t)=>{l.setup(`hatch`,e,u,wu(e)),l.hatchState(0,!1),d({...h,scope:1,exposure:.75,bloom:.5}),l.fill.intensity=.1,f(e,t,{p:[6,4,338],l:[.6,1.2,411],f:12.5},{l:[0,1,411],f:11},{sway:.0011}),u.far=6e3}),m(`he-knows`,128.7,136,l.scene,(e,t)=>{l.setup(`zhang`,e,u,wu(e)),d({...h,exposure:1.08}),l.fill.intensity=1,l.handScope.visible=!0;let n=Y(J(e,132.2,133.6)),r=Y(J(e,133.4,134.8));l.zhang.at(0,0,0,.15,0,.03).pose(wl(g(e,.4),{armL:[-1.95+n*.9,0,-.42],neck:[.02+n*.05,-r*.95,0]})).face(e),f(e,t,{p:[-.95,1.3,1.95],l:[.12,1.38,0],f:34},{p:[-.8,1.32,1.75]},{ease:Q,sway:.002,roll:-.04}),u.far=6e3});let O={exposure:1.1,bloom:.75,threshold:1,contrast:1.1,saturation:.92,vignette:.7,lift:[0,.008,.007],gain:[.95,1.04,1]},k=e=>{let t=Math.max(0,e-138.3);return t<2?t*t*6:24+(t-2)*24},ee=e=>{d(O),r.work.visible=!0,r.core.visible=!1,r.work.scale.setScalar(1),r.spindle.rotation.x=k(e),r.tool.position.set(-.4,1.42,.16),r.top.intensity=26,r.inside.intensity=1.6,r.tube.visible=r.screen.visible=!0,r.zhang.root.visible=!0};m(`night-shop`,136,141,r.scene,(e,t)=>{ee(e),r.cut(e,0,0,0,0),r.zhang.at(1.05,0,1.45,Math.PI-.25).pose(wl(il(e),{armR:[-1.25-Math.sin(e*5)*.05*(e<138.4),0,-.25],neck:[.1,.3*Y(J(e,138.4,139.4)),0]})).face(e),f(e,t,{p:[-3.4,1.5,6.2],l:[.1,1.35,0],f:36},{p:[-2.9,1.45,5.5]},{ease:Q})}),m(`first-cut`,141,146.6,r.scene,(e,t)=>{ee(e),r.zhang.root.visible=!1;let n=J(e,141.7,146.4),i=q(-.42,-.86,n),a=e>141.8?.75+Math.sin(e*7)*.2:0;r.core.visible=!0,r.work.scale.set(1,q(1,.62,n),q(1,.62,n)),r.tool.position.set(i,1.42,q(.42,.2,J(e,141.1,141.8))),r.cut(e,a,i-.04,1.44,.24),d({exposure:.95}),f(e,t,{p:[.62,1.68,1.25],l:[-.58,1.4,.05],f:31},{p:[.4,1.62,1.1]},{ease:Q,jolt:a*.12})}),m(`sparks-on-him`,146.6,150.2,r.scene,(e,t)=>{ee(e),r.zhang.at(.3,0,1.42,Math.PI+.1).pose(wl(il(e),{neck:[.2,.1,0],armR:[-.9,0,.1],armL:[-.9,0,-.1]})).face(e,`narrow`),r.cut(e,.95,-.45,1.42,.24),r.top.intensity=9,d({exposure:1.15}),f(e,t,{p:[-.42,1.5,-.42],l:[.3,1.52,1.42],f:36},{p:[-.32,1.5,-.35]},{ease:Q,jolt:.05})}),m(`rod`,150.2,152.8,r.scene,(e,t)=>{ee(e),r.zhang.root.visible=!1,r.work.visible=!1,r.core.visible=!0;let n=J(e,151,152.4);r.tool.position.set(-.3,1.42,q(.22,.12,n)),r.cut(e,e<152.4?.45:0,-.34,1.43,.14),f(e,t,{p:[.45,1.6,.8],l:[-.5,1.42,0],f:26},{},{ease:Q,jolt:.06})}),m(`thirty-six`,152.8,160.3,i.scene,(e,t)=>{d({...O,exposure:1.05}),i.brush.visible=!1,i.envelope.visible=!1,i.sweep(0,!1);let n=0;i.pieces.forEach((t,r)=>{let a=Ec(r),o=1-J(e,a-.28,a),[s,c,l]=i.slot(r);t.visible=e>a-.28,t.position.set(s,c+o*o*3.2,l),t.rotation.set(o*.5,0,0),e>a&&(n+=Math.exp(-(e-a)*14))});let r=Y(t);f(e,t,{p:[-2.6,4.2,5.2],l:[-1.4,0,-1.2],f:34},{p:[0,14.2,1.6],l:[0,0,.05],f:34},{sway:.001,jolt:n*.05,roll:(1-r)*.12})}),m(`sweep`,160.3,165,i.scene,(e,t)=>{d({...O,exposure:1.05}),i.pieces.forEach(e=>{e.visible=!1}),i.envelope.visible=!0,i.brush.visible=!0;let n=Os(J(e,160.8,162.4))*.62+Os(J(e,162.9,164.4))*.38;i.brush.position.set(-9+n*15.4,Math.sin(Ds(J(e,162.4,162.9))*Math.PI)*.3,Math.sin(e*5)*.12),i.brush.rotation.set(0,Math.PI/2,0),i.sweep(n,!0),f(e,t,{p:[-1.5,5.5,9.2],l:[.6,.2,0],f:34},{p:[1.5,5,8.6],l:[2.4,.2,0]},{ease:Q})}),m(`lights-out`,165,168,r.scene,(e,t)=>{ee(e),r.spindle.rotation.x=.4,r.work.visible=!1,r.cut(e,0,0,0,0);let n=e<Dc;r.tube.visible=n,r.top.intensity=n?26:0,r.inside.intensity=n?1.6:0;let i=J(e,165,168);r.zhang.at(q(.6,2.9,i),0,q(1.7,2.8,i),1.15).pose(al(e,.95)).face(e),d({exposure:n?1.1:.9,fade:Y(J(e,167.4,168))}),f(e,t,{p:[-3,1.45,5.6],l:[.3,1.35,.4],f:36},{},{ease:Q})});let A={exposure:1.1,bloom:.6,threshold:1,contrast:1.12,saturation:.82,vignette:.8,lift:[.006,.004,.003],gain:[1.06,1,.92]},j=a.unit,M=(e,t,n,r,i=0,a=0)=>{e.position.set(t,n,r),e.rotation.set(i,0,a)};function te(e){d(A),a.plier.visible=!1,a.bodies.forEach((e,t)=>M(e,-13.2+t*2.4,8*j,-.4)),a.heads.forEach((t,n)=>{t.visible=n>=e,M(t,-13.2+n*2.4,23*j,-.4)}),a.irons.forEach((t,n)=>{t.visible=n<e,M(t,-13.2+n*2.4,22*j,-.4)})}m(`pull`,168,173.3,a.scene,(e,t)=>{te(5),d({fade:1-Y(J(e,168,168.6))});let n=23*j,r=Y(J(e,168.7,169.6)),i=Math.sin(J(e,169.8,Oc)*Math.PI*4)*.07,o=Os(J(e,Oc-.1,171.6)),s=Y(J(e,171.6,173.2));a.irons[5].visible=!1,a.plier.visible=!0;let c=-1.1999999999999993+s*-6,l=n+o*2+s*1.4;a.plier.position.set(c+Math.sin(-1)*-(1-r)*3.2+2.3,l+1.55+(1-r)*2.2,-.4+i),a.plier.rotation.set(0,0,-.98+i),a.heads[5].visible=!0,M(a.heads[5],c,l,-.4,i,i),f(e,t,{p:[.6000000000000008,3.6,9.4],l:[-.8999999999999992,2.7,-.4],f:34},{p:[-.29999999999999927,3.7,8.4],l:[-.9999999999999993,3,-.4]},{ease:Q})}),m(`seat`,173.3,178.3,a.scene,(e,t)=>{te(5),a.heads[5].visible=!1;let n=a.irons[5];n.visible=!0;let r=1-Os(J(e,173.5,kc));M(n,-1.1999999999999993+r*.6,22*j+r*3,-.4+r*.4,0,r*.3),n.rotation.y=r*1.2,f(e,t,{p:[-2.7999999999999994,3.1,7.6],l:[-1.0499999999999994,2.75,-.4],f:31},{p:[-2.1999999999999993,2.8,6.4],l:[-1.0999999999999992,2.6,-.4]},{ease:Q})}),m(`row`,178.3,182.4,a.scene,(e,t)=>{te(12),f(e,t,{p:[-13.5,2.2,5.2],l:[-9.4,2,-.6],f:34},{p:[7.2,2.2,5.2],l:[11.3,2,-.6]},{ease:Y,sway:.001})});let ne=new F,N=(e,t,n)=>rl(wl(il(e),{armR:[-1.05,0,.42],armL:[-1.05,0,-.42],neck:[.32,0,0]}),{hips:[0,0,0],neck:[.04-n*.1,0,0],armR:[-1.5-n*.32,0,.1],armL:[-1.46-n*.3,0,-.62],legR:[-.12,0,.05],legL:[.14,0,-.05]},t),P=(e,t)=>t.reduce((t,n)=>t+(e>=n?Math.exp(-(e-n)*9)*Math.min(1,(e-n)*50+.3):0),0);function ie(e,t){d(A);let n=P(e,vc),r=vc.reduce((t,n)=>t+(e>n?Math.exp(-(e-n)*.55)*.5:0),0);o.ambient(e,r),o.zhang.at(.12,0,1.7,Math.PI).pose(N(e,t,n)).face(e,`narrow`),o.gun.slide.position.z=3.6-Math.min(1,n)*1.6,o.gun.clip.position.set(0,-.6,0),o.gun.clip.visible=!0,o.holes.forEach((t,n)=>{t.visible=e>vc[n]}),o.zhang.root.updateWorldMatrix(!0,!0),o.gun.muzzle.getWorldPosition(ne);let i=o.shots(e,[...vc],ne);d({aberration:Math.min(.03,n*.03),exposure:1.1+i*.004});let a=vc.reduce((t,n)=>t+(e>n?Math.exp(-(e-n)*14):0),0);return o.bundle.rotation.x=-a*.12,o.bundle.position.z=-2.72-a*.03,n}m(`magazine`,182.4,187.4,o.scene,(e,t)=>{ie(e,0);let n=1-Y(J(e,183.3,Ac));o.gun.clip.visible=e>183,o.gun.clip.position.y=-.6-n*7,o.gun.clip.position.z=-n*1.5;let r=Math.sin(J(e,185.7,186.12)*Math.PI);o.gun.slide.position.z=3.6-r*2,o.zhang.pose(wl(N(e,0,0),{armL:[-1.05-r*.12,0,-.42-n*.25+r*.1]})),f(e,t,{p:[-.75,1.42,-.05],l:[.1,1.24,1.6],f:34},{p:[-.62,1.42,.12]},{ease:Q})}),m(`target`,187.4,190.25,o.scene,(e,t)=>{ie(e,Y(J(e,187.6,188.9))),f(e,t,{p:[.95,1.78,2.95],l:[0,1.14,-2.7],f:36},{p:[.88,1.74,2.7]},{ease:Q})}),m(`shot-one`,190.25,191.5,o.scene,(e,t)=>{f(e,t,{p:[-.35,1.2,-1.2],l:[.1,1.28,1.7],f:34},{},{jolt:ie(e,1)})}),m(`shot-two`,191.5,192.65,o.scene,(e,t)=>{f(e,t,{p:[.42,1.2,-1.7],l:[0,1.12,-2.72],f:36},{},{jolt:ie(e,1)})}),m(`shot-three`,192.65,193.9,o.scene,(e,t)=>{f(e,t,{p:[-.62,1.6,.6],l:[.08,1.5,1.7],f:34},{},{jolt:ie(e,1)})}),m(`shot-four`,193.9,197.2,o.scene,(e,t)=>{f(e,t,{p:[1.35,2.05,2.85],l:[-.2,.95,-1.2],f:50},{p:[1.3,2,2.75]},{jolt:ie(e,1-Y(J(e,195.6,196.8))),ease:Q})}),m(`wound`,197.2,200.3,s.scene,(e,t)=>{d({...A,exposure:1,saturation:.82}),s.palm.position.set(0,-50,0),s.crumble(new F(0,-50,0),0),s.beef.visible=!0,f(e,t,{p:[-3.5,8.5,9.5],l:[.4,1.4,.6],f:36},{p:[-1,7.4,7],l:[.4,2,-.2]},{ease:Q})}),m(`gravel`,200.3,208,s.scene,(e,t)=>{d({...A,exposure:1.05,saturation:.95}),s.beef.visible=!0;let n=J(e,201,202.8),r=new F(.4,5.4,2.2),i=J(e,205.6,208);s.palm.position.copy(r),s.palm.rotation.set(0,0,i>0?-Y(i*1.6)*1.5:Math.sin(e*2)*.01);let a=r.clone();a.x+=i*i*3.2,a.y-=i*i*16,s.crumble(a,n),d({fade:Y(J(e,206.8,207.8))}),f(e,t,{p:[-1.2,12,8.6],l:[.4,5.6,2.4],f:34},{p:[0,11.2,8]},{ease:Q})});let ae={exposure:1.1,bloom:.7,threshold:.95,contrast:1.06,saturation:.9,vignette:.75,lift:[0,.004,.012],gain:[.95,1,1.08]},I=e=>{let t=Y(J(e,208.9,jc));c.unit.position.set(q(.32,.12,t),q(1.12,1.25,t),q(-.72,-1.2,t)),c.unit.rotation.set(0,0,q(-.5,.04,t));let n=e*.8%1<.16;c.led.visible=n,c.ledLight.position.copy(c.unit.position).add(new F(.05,.03,.12)),c.ledLight.intensity=n?.5:0};m(`alibi`,208,213,c.scene,(e,t)=>{d({...ae,fade:1-Y(J(e,208,208.6))}),I(e);let n=Y(J(e,208.5,jc))*(1-Y(J(e,211,212.2)));c.zhang.root.visible=!0;let r=Y(J(e,212,213.4));c.zhang.at(.42+r*.8,-.05+Math.sin(e*.6)*.015,-.42+r*.5,Math.PI+.55-r*.9,0,.03).pose(wl(ol(e*.6),{hips:[.02,0,0],neck:[.06,-.12+Y(J(e,210.8,211.4))*.3,0],armR:[-.7,0,.2],armL:[-.75-n*.72,0,.1-n*.12]})).face(e),f(e,t,{p:[-.95,1.5,.75],l:[0,1.36,-1.1],f:38},{p:[-.85,1.48,.62]},{ease:Q})}),m(`absent`,213,219,c.scene,(e,t)=>{d({...ae,fade:Y(J(e,218.3,219))}),I(e),c.zhang.root.visible=!1,f(e,t,{p:[-.18,1.42,.35],l:[-.1,1.36,-1.18],f:34},{p:[-.13,1.4,-.12],l:[-.11,1.355,-1.18]},{ease:Q,sway:.002})}),m(`half-sun`,219,223.4,l.scene,(e,t)=>{l.setup(`zhang`,e,u,wu(e)),d({...h,exposure:1.05,bloom:.95,fade:1-Y(J(e,219,219.6))}),l.fill.intensity=1.6,l.zhang.at(0,-.9,0,.2,.05,.12).pose(g(e)).face(e),f(e,t,{p:[2.2,-6.3,23],l:[2.8,-1,0],f:32},{p:[2,-5.6,20.5]},{ease:Q,sway:6e-4,roll:.03}),u.far=6e3}),m(`green-light`,223.4,225.6,l.scene,(e,t)=>{l.setup(`hatch`,e,u,wu(e)),l.hatchState(Y(J(e,225,226.4)),e>Mc),l.procession(e,225.7),d({...h,scope:1,exposure:.9,bloom:.55}),l.fill.intensity=.12,f(e,t,{p:[6,4,338],l:[.2,1.1,411],f:11},{f:10},{sway:9e-4}),u.far=6e3}),m(`procession`,225.6,228.3,l.scene,(e,t)=>{l.setup(`hatch`,e,u,wu(e)),l.hatchState(Y(J(e,225,226.2)),!0),l.procession(e,224.2),d({...h,exposure:1.15,bloom:.6}),l.fill.intensity=.35,f(e,t,{p:[-5.6,-.7,403.4],l:[.2,1,409.5],f:44},{p:[-6.1,-.9,402.4]},{ease:Q,sway:.002,roll:.06}),u.far=6e3}),m(`forming-up`,228.3,233.2,l.scene,(e,t)=>{l.setup(`group`,e,u,wu(e)),l.photograph(e),d({...h,exposure:1.1}),l.fill.intensity=.25,f(e,t,{p:[5.6,1.4,387.6],l:[.6,2.3,400],f:40},{p:[5,1.4,388.4]},{ease:Q,sway:.0015}),u.far=6e3}),m(`old-chief`,233.2,239,l.scene,(e,t)=>{l.setup(`group`,e,u,wu(e)),l.photograph(e),l.photographer.root.visible=!1,d({...h,exposure:1.25}),l.fill.intensity=.55,l.fill.color.set(16049362);let n=l.at(0,3).home.x;l.at(0,3).actor.pose(wl(ol(e*.7),{hips:[-.03,.05,0],neck:[.02,.4*Math.sin(J(e,234.5,238.5)*Math.PI),.04],armR:[-.2,0,.15],armL:[-.5-Math.sin(e*1.4)*.12,0,-.2],legR:[-.16,0,.05],legL:[-.05,0,-.05]})),f(e,t,{p:[n+.85,1.42,396.9],l:[n+.1,1.45,400],f:30},{p:[n+.6,1.42,397.3]},{ease:Q,sway:.002}),u.far=6e3});function oe(e,t,n,r,i,a,o=0){d({...h,scope:1,exposure:1.12,bloom:.5}),l.fill.intensity=.4;let s=a,c=t+(Math.sin(e*.9)*.12+Math.sin(e*2.3)*.03)*s,p=n+(Math.sin(e*1.3)*.16+Math.cos(e*2.9)*.02)*s+o*.5;f(e,0,{p:[2.5,2.2,340],l:[c+o*.06,p,r],f:i},{},{sway:0}),u.far=6e3}m(`sight-chief`,239,244.2,l.scene,(e,t)=>{l.setup(`group`,e,u,wu(e)),l.photograph(e),l.photographer.root.visible=!1;let n=l.at(0,3).home;oe(e,q(1.6,n.x,Y(t*1.3)),q(1.9,1.35,Y(t*1.3)),400,q(5.6,4.2,Y(t)),.8)});let se=(e,t,n,r=[.03,0,0])=>wl(g(e,.35),{armR:t,armL:n,neck:r});m(`dawn-men`,244.2,248.5,l.scene,(e,t)=>{l.setup(`zhang`,e,u,wu(e)),d({...h,exposure:1.18}),l.zhang.dress(l.wardrobe.clear),l.fill.intensity=1.5,l.handScope.visible=!0;let n=Y(J(e,244.4,245.6));l.zhang.at(0,0,0,-.06,0,.02).pose(se(e,[-.3,0,.2],[-1.95+n*1,0,-.42])).face(e,e>247?`narrow`:`neutral`),f(e,t,{p:[-.55,1.4,1.75],l:[.1,1.46,0],f:31},{p:[-.42,1.42,1.5]},{ease:Q,sway:.002}),u.far=6e3});let ce=(e,t,n=0,r=0,i=0)=>{e.visible=!0,e.position.copy(t),e.rotation.set(r,n,i)};m(`bare-hand`,248.5,253,l.scene,(e,t)=>{l.setup(`zhang`,e,u,wu(e));let n=e>Nc;l.zhang.dress(n?l.wardrobe.bare:l.wardrobe.clear),d({...h,exposure:1.18,frost:Y(J(e,250.2,252.6))*.8}),l.fill.intensity=1.35;let r=n?0:Math.sin(J(e,248.7,Nc)*Math.PI*3)*.08,i=Y(J(e,Nc,251.2));l.zhang.at(0,0,0,.9+i*.35,0,0).pose(wl(g(e,.2),{armR:[-1.32-i*.1,0,.42-i*.3],armL:[-1.36+i*.2,0,-.55-r-i*.35],neck:[.3,-.1,0]})).face(e,`narrow`),l.zhang.root.updateWorldMatrix(!0,!0);let a=l.zhang.fig.anchors.handR.getWorldPosition(new F);if(n){let t=e-Nc;ce(l.floatGlove,a.clone().add(new F(.24+t*.06,.12+t*.03,.1+t*.03)),.5+t*.4,.5+t*.25,-.7+t*.3)}f(e,t,{p:[a.x+.35,a.y+.22,a.z+1.35],l:[a.x-.02,a.y+.03,a.z],f:31},{p:[a.x+.22,a.y+.18,a.z+1.15]},{ease:Q,sway:.002}),u.far=6e3});let le={armR:[-1.52,0,.1],armL:[-1.48,0,-.6],neck:[.05,0,0]};m(`assembly`,253,258.4,l.scene,(e,t)=>{l.setup(`zhang`,e,u,wu(e)),l.zhang.dress(l.wardrobe.bare),d({...h,exposure:1.2,frost:.4}),l.fill.intensity=1.4;let n=Y(J(e,Pc,254.9));l.gun.root.visible=e>Pc;let r=e>=Fc;l.gun.scope.visible=r;let i=r?Math.exp(-(e-Fc)*8):0;l.zhang.at(0,0,0,.95,0,0).pose(wl(g(e,.2),{armR:[q(.3,-1.42,n)-i*.05,0,.14],armL:[q(-1,-1.5,Y(J(e,254.6,256.2))),0,q(-.45,-.52,n)],neck:[.2,.05,0]})).face(e,`narrow`),l.zhang.root.updateWorldMatrix(!0,!0);let a=l.gun.scope.getWorldPosition(new F),o=l.gun.root.getWorldQuaternion(new re);if(!r){let t=1-J(e,254.9,Fc)**2.2;l.floatScope.visible=e>253.2,l.floatScope.position.copy(a).add(new F(.12*t,.36*t,.1*t)),l.floatScope.quaternion.copy(o),l.floatScope.rotateY(t*.9),l.floatScope.rotateX(t*.5)}let s=[.42,1.32,.36];f(e,t,{p:[s[0]+.25,s[1]+.12,s[2]+1.55],l:s,f:33},{p:[s[0]+.1,s[1]+.14,s[2]+1.35]},{ease:Q,sway:.002,jolt:i*.25}),u.far=6e3}),m(`one-man-one-star`,258.4,264,l.scene,(e,t)=>{l.setup(`zhang`,e,u,wu(e)),l.zhang.dress(l.wardrobe.bare),d({...h,exposure:1.12,bloom:.95}),l.fill.intensity=1.3,l.gun.root.visible=!0;let n=Y(J(e,260.2,262.4));l.zhang.at(0,-.9,0,0,0,0).pose(rl(wl(g(e,.4),{armR:[-.9,0,.12],armL:[-1,0,-.4]}),wl(g(e,.15),le),n)).face(e,`narrow`),f(e,t,{p:[-3.1,-.7,3.6],l:[.75,.3,.2],f:36},{p:[-2.8,-.65,3.2]},{ease:Q,sway:.001}),u.far=6e3}),m(`crosshair`,264,269.8,l.scene,(e,t)=>{l.setup(`group`,e,u,wu(e)),l.photograph(e),l.photographer.root.visible=!1;let n=l.at(0,3).home;oe(e,n.x,1.28,400,q(4.4,3.3,Y(t)),q(.7,.06,Y(t)))});function ue(e){l.setup(`zhang`,e,u,wu(e)),l.zhang.dress(l.wardrobe.bare),l.gun.root.visible=!0,d({...h,exposure:1.18}),l.fill.intensity=.85;let t=P(e,Sc);l.zhang.at(0,-.02*t,-.03*t,0,0,0).pose(wl(g(e,.12),le,{armR:[-1.52-t*.1,0,.1],armL:[-1.48-t*.09,0,-.6]})).face(e,`narrow`);let n=l.fire(e,Sc);return l.gun.slide.position.z=3.6-Math.min(1,n)*1.5,n}m(`fire-front`,269.8,271.5,l.scene,(e,t)=>{f(e,t,{p:[.62,1.82,2],l:[0,1.38,0],f:34},{},{jolt:ue(e)*.12,sway:.001}),u.far=6e3}),m(`fire-side`,271.5,273,l.scene,(e,t)=>{f(e,t,{p:[2.1,1.42,.75],l:[-.05,1.32,.5],f:34},{},{jolt:ue(e)*.12,sway:.001}),u.far=6e3});let de=(e,t)=>{let[n,r]=t;l.gun.clip.visible=e<n||e>r-.35;let i=1-Y(J(e,r-.35,r));if(e>n?l.gun.clip.position.set(0,-.6-i*5,-i):l.gun.clip.position.set(0,-.6,0),e>n){let t=l.gun.root.getWorldPosition(new F),r=e-n;ce(l.floatClip,t.add(new F(.02+r*.05,-.1-r*.34,-r*.05)),r*.7,r*1.3,r*.5)}return Y(J(e,n,n+.4))*(1-Y(J(e,r,r+.4)))};m(`reload-one`,273,275.35,l.scene,(e,t)=>{ue(e);let n=de(e,Lc);l.zhang.pose(wl(g(e,.12),le,{armL:[-1.48+n*.45,0,-.6+n*.12]})),f(e,t,{p:[-1.15,1.72,1.35],l:[-.1,1.18,.5],f:34},{p:[-1.05,1.68,1.28]},{ease:Q,sway:.001}),u.far=6e3}),m(`firefly`,275.35,278.5,l.scene,(e,t)=>{ue(e),l.fire(e,Sc,4.5),d({...h,exposure:1.1,bloom:1.3,threshold:.8}),f(e,t,{p:[-12,1.6,-31],l:[-.9,3.3,0],f:27},{p:[-11.7,1.6,-30.4]},{ease:Q,sway:0}),u.far=6e3}),m(`reload-two`,278.5,280.8,l.scene,(e,t)=>{ue(e);let n=de(e,Rc);l.zhang.pose(wl(g(e,.12),le,{armL:[-1.48+n*.45,0,-.6+n*.12],neck:[.05+n*.22,0,0]})),f(e,t,{p:[.45,1.86,1.4],l:[0,1.45,0],f:32},{},{ease:Q,sway:.001}),u.far=6e3}),m(`no-one-in-particular`,280.8,286,l.scene,e=>{l.setup(`group`,e,u,wu(e)),l.photograph(e),l.photographer.root.visible=!1;let t=l.at(0,2).home,n=l.at(0,5).home,r=Os(J(e,282.7,284));oe(e,q(t.x,n.x+.12,r),q(1.25,1.2,r),400,3.4,.09,P(e,xc));let i=xc.reduce((t,n)=>t+ +(e>=n&&e<n+.07),0);d({exposure:1.12+i*.55})}),m(`ten-seconds`,286,289.9,l.scene,(e,t)=>{ue(e),d({frost:.55}),l.fill.intensity=1.1;let n=Y(J(e,286.4,287.6));l.zhang.pose(wl(g(e,.12),le,{armR:[-1.52+n*.35,0,.1],armL:[-1.48+n*.35,0,-.6]})).face(e,`narrow`),f(e,t,{p:[-.35,1.44,1.45],l:[.08,1.47,0],f:30},{p:[-.25,1.45,1.2]},{ease:Q,sway:.001}),u.far=6e3}),m(`look-here`,289.9,292.6,l.scene,(e,t)=>{l.setup(`group`,e,u,wu(e)),l.photograph(e),d({...h,exposure:1.2}),l.fill.intensity=.35,l.photographer.at(1.2,.35,391.2,-.12,.05,.04),f(e,t,{p:[2.5,1.75,388.8],l:[.1,1.75,400],f:37},{p:[2.4,1.7,389.1]},{ease:Q,sway:.0015}),u.far=6e3});let fe=(e,t,n,r,i,a,o=Q)=>{l.setup(`zhang`,e,u,wu(e)),l.zhang.root.visible=!1,d({...h,exposure:1.1,bloom:.9}),l.fill.intensity=1.3,l.sun.intensity=2.6,l.flight(e,0),f(e,t,{p:n,l:i,f:a},{p:r},{ease:o,sway:0}),u.far=6e3};m(`in-flight`,292.6,294.5,l.scene,(e,t)=>fe(e,t,[-.9,-.62,2],[-.7,-.55,1.35],[.6,.35,-4],34)),m(`he-was-blessed`,294.5,295.4,t.scene,(e,n)=>{S(e,{stones:`table`,zhang:!1}),t.collector.root.visible=!0,t.cup2.position.set(-.05,1.05,-.45),t.collector.pose(v(e,{neck:[-.02,.05,0],armR:[-1.3,0,.45],armL:[-1.25,0,-.35]})).face(e,`smile`),d({saturation:.7,exposure:1.35,bloom:1.1}),w(e,n,.75,24)}),m(`in-flight-close`,295.4,296.7,l.scene,(e,t)=>fe(e,t,[.1,.12,-3.2],[-.05,.02,1.2],[.2,.22,-30],40,e=>e*e));let pe=(e,t)=>{f(e,t,{p:[.2,1.75,389.4],l:[.15,1.85,400],f:30},{},{sway:0}),u.far=6e3};m(`say-cheese`,296.7,298,l.scene,(e,t)=>{l.setup(`group`,e,u,wu(e)),l.photograph(e),l.photographer.root.visible=!1,d({...h,exposure:1.1,bloom:.5}),l.fill.intensity=.45,pe(e,t)}),m(`the-photograph`,298,299.6,l.scene,(t,n)=>{let r=298.2;l.setup(`group`,r,u,wu(r)),l.photograph(r),l.photographer.root.visible=!1,l.fill.intensity=.9,l.fill.color.set(16777215),l.fill.position.set(0,2,388),d({...h,exposure:.72,bloom:.3,still:1,grain:.09,flash:(1-J(t,298,298.55))**2}),pe(r,0),e.time=r});let me=e=>{let t=e.fig.joints.neck;return t.updateWorldMatrix(!0,!1),{eye:t.localToWorld(new F(0,4,0)),front:new F(0,0,1).applyQuaternion(t.getWorldQuaternion(new re))}};return m(`silence`,299.6,306.2,l.scene,(e,t)=>{l.setup(`group`,e,u,wu(e)),l.photograph(e),l.photographer.root.visible=!1,oe(e,q(-.2,-.4,t),q(1.7,1.45,t),400,q(8.4,6.2,Y(t)),.22),d({saturation:.85,exposure:1.2})}),m(`snow`,306.2,310.4,l.scene,(e,t)=>{l.setup(`group`,e,u,wu(e)),l.photograph(e),l.photographer.root.visible=!1,d({...h,exposure:.95,bloom:.8}),l.fill.intensity=.75,l.fill.color.set(16759178);let{eye:n,front:r}=me(l.at(0,3).actor),i=(e,t)=>[n.x+r.x*e+t,n.y+r.y*e-.1,n.z+r.z*e];f(e,t,{p:i(3.3,.9),l:[n.x+.25,n.y-.12,n.z],f:33},{p:i(2.8,.7)},{ease:Q,sway:.002,roll:.12}),u.far=6e3}),m(`witness`,310.4,313,l.scene,(e,t)=>{l.setup(`zhang`,e,u,wu(e)),l.zhang.dress(l.wardrobe.bare),l.gun.root.visible=!0,d({...h,exposure:1.2,frost:.65}),l.fill.intensity=1.1,l.zhang.at(0,0,0).pose(wl(g(e,.12),le,{armR:[-1.2,0,.1],armL:[-1.16,0,-.6]})).face(e,`narrow`),f(e,t,{p:[-.12,1.47,1.12],l:[.02,1.49,0],f:29},{p:[-.1,1.47,1.04]},{ease:Q,sway:.001}),u.far=6e3}),m(`read-my-lips`,313,317.8,l.scene,(e,t)=>{l.setup(`group`,e,u,wu(e)),l.photograph(e),l.photographer.root.visible=!1;let{eye:n}=me(l.at(0,6).actor);oe(e,n.x,n.y-.1,n.z,q(2.2,4.6,Y(J(e,315.8,317.8))),.2),d({exposure:1.15}),l.fill.intensity=.95}),m(`retreat`,317.8,322.6,l.scene,(e,t)=>{l.setup(`group`,e,u,wu(e)),l.photograph(e),d({...h,exposure:1.4,bloom:.9}),l.fill.intensity=.55,f(e,t,{p:[-7,5.5,386],l:[4,5,470],f:38},{p:[-6.5,5.5,390]},{ease:Q,sway:8e-4}),u.far=6e3}),m(`father`,322.6,327.2,l.scene,(e,t)=>{l.setup(`zhang`,e,u,wu(e)),l.zhang.dress(l.wardrobe.bare),l.gun.root.visible=!0,d({...h,exposure:1.25}),l.fill.intensity=1,l.fill.color.set(11123670);let n=Y(J(e,322.8,324.4)),r=Y(J(e,324.6,325.8));l.zhang.at(0,0,0,.1,0,.02).pose(wl(g(e,.3),{armR:[-1.2+n*.85,0,.12],armL:[-1.16+n*.85,0,-.6+n*.4],neck:[.12-r*.36,r*.12,0]})).face(e,e>326.5?`closed`:`neutral`),f(e,t,{p:[-.62,1.32,1.7],l:[.12,1.47,0],f:31},{p:[-.5,1.32,1.5]},{ease:Q,sway:.002}),u.far=6e3}),m(`burn`,327.2,332,l.scene,(e,t)=>{l.setup(`zhang`,e,u,wu(e)),l.zhang.dress(l.wardrobe.gold),d({...h,exposure:1.35,bloom:1,fade:Y(J(e,331.1,331.95))}),l.fill.intensity=.55;let n=Math.max(0,e-zc),r=n*n*2.6;l.zhang.at(r*.34,-.9+r*.3,-r,Math.PI*.92,.25+.35*Y(n),.05).pose(wl(g(e,.3),{armR:[-.1,0,.12],armL:[-.1,0,-.12],legR:[.1,0,.03],legL:[.16,0,-.03],neck:[-.25,0,0]})).face(e),l.thrust(e,Y(J(e,zc-.05,zc+.25))),f(e,t,{p:[-1.5,-.6,6.4],l:[1.3,.75,0],f:36},{p:[-1.6,-.6,6.9]},{ease:Q,sway:.001}),u.far=6e3}),m(`the-news`,332,337.2,t.scene,(e,n)=>{S(e,{stones:`gone`,zhang:!1}),d({fade:1-Y(J(e,332,332.7)),saturation:.9}),t.cup.position.set(.42,-5,.34),t.cup2.position.set(.2,.83,-.32);let r=Y(J(e,334.8,335.4));t.specimen.position.set(-.12,.9+(1-r)*.05,.02),t.specimen.rotation.set(-.3,.15+Math.min(e,335)*.35,0),t.glass.position.set(-.14,q(1.06,1,r),-.24),t.glass.rotation.set(-.55-r*.3,0,.1),t.collector.pose(v(e,{neck:[.42-r*.34,r*.5,0],hips:[.1-r*.08,0,0],armR:[-1.4,0,.24],armL:[-1.1,0,-.3]})).face(e),f(e,n,{p:[1.42,1.32,1.1],l:[.1,1.08,-.6],f:34},{p:[1.28,1.3,.95]},{ease:Q})}),m(`he-turns`,337.2,340.2,t.scene,(e,n)=>{S(e,{stones:`gone`,zhang:!1}),t.cup.position.set(.42,-5,.34),d({exposure:1.2,saturation:.88});let r=Y(J(e,337.7,339.6));t.collector.at(-.2,-.17,-.95,.1+r*1.35).pose(v(e,{neck:[.05,.25+r*.95,0],hips:[0,0,0],armR:[-.7,0,.1],armL:[-.7,0,-.1]})).face(e),t.spill.position.set(.9,1.5,-1.9),f(e,n,{p:[1.8,t.shelfY+.2,-2.8],l:[.55,t.shelfY+.02,-1.2],f:42},{p:[1.78,t.shelfY+.19,-2.72]},{ease:Q,sway:6e-4})}),m(`three-absences-again`,340.2,342.4,t.scene,(e,t)=>D(e,t)),m(`lamp`,342.4,346,t.scene,(e,n)=>{let r=e<Bc;S(e,{stones:`gone`,zhang:!1,lit:r}),t.spill.position.set(.9,1.5,-1.9),t.spill.intensity=1.5,t.steam.visible=!1,t.cup.position.set(.42,-5,.34),d({saturation:.85,exposure:1.15,fade:Y(J(e,345.4,346))}),t.collector.at(-.2,-.17,-.95,1.45).pose(v(e,{neck:[.1+Y(J(e,343.4,344.4))*.28,.6,0],armR:[-.7,0,.1],armL:[-.7,0,-.1]})).face(e,e>344.2?`closed`:`neutral`),r||(t.key.intensity=0,t.spill.intensity=.05,t.bulb.visible=t.beam.visible=!1),f(e,n,{p:[1.35,1.16,-1.55],l:[-.18,1.2,-.95],f:30},{p:[1.15,1.16,-1.48]},{ease:Q,sway:.002})}),m(`wanderer`,346,356,l.scene,(e,t)=>{l.setup(`void`,e,u,-.75),d({...h,bloom:.45,exposure:.8,fade:Math.max(1-Y(J(e,346,347)),Y(J(e,354.6,355.9)))}),l.sun.position.set(-26,13,9),l.sun.target.position.set(0,0,0),l.sun.color.set(16773340),l.sun.intensity=4.2,l.fill.position.set(12,-5,-10),l.fill.intensity=1.1,l.ambient.intensity=.1,l.last.visible=!0;let n=J(e,346.5,354.5)**3.3;l.last.position.set(-.15+Math.sin(t*Math.PI)*.9,-Math.sin(t*Math.PI)*.15,1.9-n*240),l.last.rotation.set(e*.23+.5,e*.11,.9+e*.17),f(e,t,{p:[0,0,4.7],l:[0,0,0],f:30},{p:[0,0,5]},{ease:Q,sway:.001}),u.far=6e3}),{shots:p,warm:[20,33,43,139,155,170,186,199,210,122,126,230,271,301].map(t=>()=>{let n=p.find(e=>t>=e.start&&t<e.end);n.update({context:e,shot:n,time:t,previousTime:t,delta:0,duration:356,reason:`init`,localTime:t-n.start,progress:(t-n.start)/(n.end-n.start)})})}}var Eu=[],Du=0;function $(e,t,n,r=1,i={},a={}){Eu.push({id:`s${String(++Du).padStart(3,`0`)}-${e}`,kind:`sound`,sound:e,start:t,end:n,gain:r,payload:i,group:a.group??`sfx`,sustain:a.sustain??!1})}var Ou=(e,t,n,r=1,i={},a=`ambience`)=>$(e,t,n,r,i,{group:a,sustain:!0}),ku=(e,t,n,r,i=1)=>$(e,t,n,i,r,{group:`score`,sustain:e!==`bells`}),Au=(e,t,n,r)=>{let i=[];for(let a=e;a<t;a+=n)i.push(+(a-r).toFixed(3));return i};ku(`drone`,0,31,{level:.24,note:26,attack:2.5,release:2.5}),ku(`bells`,4.5,13,{level:.11,notes:[[.1,62],[.55,69],[1,72],[1.45,67,.9]],decay:6}),ku(`pad`,13.2,31,{level:.075,notes:[50,57,60,65],attack:4,release:2.5}),Ou(`breath`,13.4,31,.9,{level:.2,cycle:4.8}),Ou(`lane`,30.9,38.2,.85),$(`steps`,31,36.5,.8,{times:Au(31.3,36.2,.61,31),level:.4,body:130,grit:2600,room:`house`}),Ou(`wireless`,32,40.4,.7,{click:!0}),$(`door`,38,39.3,.6),$(`steps`,38.4,41.3,.8,{times:Au(38.6,41,.53,38.4),level:.5,body:110,grit:900,room:`house`}),$(`cloth`,41.2,42.2,.5),Ou(`house`,37.8,116,1.9,{tick:.13}),$(`clink`,46.9,47.5,.35),$(`pour`,47.2,49.7,1.3),$(`clink`,50.2,50.8,.3),ku(`bells`,52.4,62,{level:.055,notes:[[.1,74],[1.7,81],[3.3,84,.8],[5,79,.8]],decay:5}),$(`clink`,62.9,63.5,.4),$(`clink`,67.4,68,.55),ku(`drone`,73.6,86,{level:.12,note:26,attack:4,release:3}),$(`cloth`,84,85.2,.5),Cc.forEach((e,t)=>$(`stonedown`,e,e+1.4,.95,{pitch:[1,.86,1.12][t]})),ku(`pad`,98.4,116,{level:.085,notes:[46,53,57,62],attack:3,release:3.5,dark:300,bright:700}),$(`clink`,105.8,106.4,.4),$(`steps`,109.6,113.6,.75,{times:Au(109.8,113.2,.53,109.6),level:.42,body:110,grit:900,room:`house`}),$(`door`,111,wc+.2,.6),ku(`bells`,114.8,121,{level:.09,notes:[[0,38],[.02,50,.4]],decay:6}),ku(`drone`,116,136.1,{level:.24,note:26,attack:2,release:.15}),ku(`pad`,117,136.05,{level:.07,notes:[50,57,58,64],attack:7,release:.12,dark:260,bright:1e3}),Ou(`breath`,116.4,136,.9,{level:.2,cycle:4.5}),$(`handling`,119.5,120,.5,{taps:[[.05,170,.5]],level:.5}),$(`breaker`,136,136.8,.9),Ou(`hall`,136,168,.8),Ou(`spindle`,138.3,152.8,1.2,{up:2},`sfx`),Ou(`cutting`,141.8,146.6,1.25,{level:.5},`sfx`),Ou(`cutting`,146.6,150.2,1.25,{level:.36},`sfx`),Ou(`cutting`,151,152.4,1.25,{level:.42},`sfx`),ku(`pulse`,140,165.2,{level:.24,step:.4}),$(`pieces`,153,Tc+1.2,.95,{times:Array.from({length:36},(e,t)=>+(Ec(t)-153).toFixed(3))}),$(`sweep`,160.8,164.8,.6,{strokes:[[0,1.6,.5],[2.1,3.6,.42]]}),$(`steps`,165.1,168,.8,{times:Au(165.2,167.8,.53,165.1),level:.4,body:120,grit:2e3,room:`hall`}),$(`breaker`,Dc,Dc+1.1,1),Ou(`cellar`,168,208,.9),$(`pliers`,169,171.6,.8,{pop:Oc-169}),$(`gravel`,171.9,172.4,.3,{grains:5,seed:2}),$(`seat`,kc-.05,kc+.6,.85),ku(`drone`,172,190.4,{level:.22,note:25,attack:8,release:.1}),ku(`bells`,176.2,183,{level:.05,notes:[[0,73],[2.2,74],[4.2,68]],decay:4}),$(`action`,183.9,184.9,.8,{taps:[[0,1500,.4],[Ac-183.9,2100,.9]]}),$(`action`,185.7,186.8,.9,{taps:[[0,1700,.7],[186.1-185.7,2400,1]]}),vc.forEach((e,t)=>{$(`gunshot`,e,e+(t===3?3.4:2.6),1),$(`thump`,e+.012,e+.3,.5)}),$(`tone`,190.7,200.2,1,{level:.03,freq:4120,attack:.25}),$(`cloth`,197.3,198.3,.7),$(`wet`,198.2,199.6,.55),$(`gravel`,201,203,.75,{grains:70,seed:5,level:.42}),$(`gravel`,205.7,207.7,.6,{grains:110,seed:9,level:.4,shape:.9}),Ou(`vent`,208,219,.9),$(`latch`,jc,jc+.4,.7),Ou(`locator`,208.2,219,.9,{level:.08}),ku(`pad`,208.4,222,{level:.07,notes:[46,53,57,60],attack:3,release:3,dark:300,bright:640}),ku(`drone`,218.6,264.5,{level:.2,note:26,attack:3,release:5}),Ou(`breath`,219.4,244.2,.8,{level:.17,cycle:4.6}),ku(`pad`,232.8,249.6,{level:.085,notes:[53,57,60,65],attack:4,release:2.5,dark:420,bright:1100}),ku(`bells`,244.3,253.5,{level:.05,notes:[[.1,65],[1.3,69],[2.5,72],[5,62,1.2]],decay:5}),Ou(`breath`,244.2,264,.95,{level:.2,cycle:4.2}),$(`handling`,248.7,250.4,.8,{cut:1100,taps:[[.05,420,.35],[.22,440,.35],[.4,410,.4],[.6,430,.4],[Nc-248.7,230,.9]],level:.7}),$(`frost`,250,253,.8),$(`handling`,Pc,254.4,.8,{taps:[[0,160,.7],[.16,220,.4]],level:.7}),$(`magnet`,Fc,Fc+.9,.85),$(`radiooff`,Ic,Ic+.3,.9),ku(`pad`,256,270,{level:.06,notes:[38,45,50,51],attack:8,release:.3,dark:260,bright:700}),Ou(`breath`,264,270,1,{level:.22,cycle:3.6,hold:[4.6,6]}),Ou(`heart`,264,288,.9,{from:60,to:74,level:.4},`sfx`),$(`conducted`,270,273.2,.95,{times:yc.map(e=>+(e-270).toFixed(3)),level:.85}),$(`handling`,273.2,275.2,.9,{taps:[[Lc[0]-273.2,210,.6],[Lc[1]-273.2,240,.9],[1.75,280,.7]],level:.8}),$(`conducted`,275.5,278.4,.3,{times:bc.map(e=>+(e-275.5).toFixed(3)),level:.5}),$(`handling`,278.7,280.8,.9,{taps:[[Rc[0]-278.7,210,.6],[Rc[1]-278.7,240,.9],[1.75,280,.7]],level:.8}),$(`conducted`,280.9,286,.95,{times:xc.map(e=>+(e-280.9).toFixed(3)),level:.85}),Ou(`breath`,280.8,286.2,.9,{level:.16,cycle:3.4}),$(`ticks`,288,297.8,.75,{level:.42,swell:2},{group:`sfx`,sustain:!0}),Ou(`heart`,288,298,1,{from:74,to:108,level:.35,swell:1.9},`sfx`),ku(`drone`,288,298,{level:.3,note:26,attack:9.6,release:.05}),ku(`pad`,289,298,{level:.075,notes:[50,51,57,62],attack:8.6,release:.05,dark:300,bright:1500}),$(`shutter`,298,298.5,.8),$(`decompress`,298.06,299.6,.75),$(`tone`,300.4,313,1,{level:.014,freq:3320,attack:3}),Ou(`breath`,303.2,313.2,.75,{level:.13,cycle:4.9}),ku(`bells`,306.2,316,{level:.04,notes:[[.2,86],[1.9,81,.8],[3.4,84,.7],[5.3,79,.7]],decay:6}),ku(`drone`,316.5,332.2,{level:.24,note:26,attack:5,release:1.4}),Ou(`breath`,317.8,332,.9,{level:.19,cycle:4.9}),ku(`pad`,321,334,{level:.09,notes:[50,57,62,64],attack:4,release:3.5,dark:300,bright:820}),$(`handling`,323.4,324.6,.7,{taps:[[.3,170,.5]],level:.6}),Ou(`thruster`,zc,332,.6,{},`sfx`),Ou(`house`,331.8,346,1.9,{tick:.16}),Ou(`wireless`,332.2,341.6,.8),$(`clink`,335,335.5,.2),$(`cloth`,338.2,340.4,.35),ku(`pad`,338.6,347,{level:.06,notes:[46,50,53,57],attack:4,release:2.5,dark:260,bright:560}),$(`breaker`,Bc,Bc+.6,.5,{room:`house`,level:.7}),ku(`drone`,345.8,356,{level:.22,note:26,attack:2,release:3}),ku(`bells`,347.6,356,{level:.09,notes:[[.2,62],[1.5,69],[2.8,72],[4.4,67],[6,62,1.1]],decay:6});for(let e of dl)e.kind===`radio`&&e.start<296?$(`carrier`,Math.max(0,e.start-.12),e.end+.12,.8,{level:.045},{sustain:!0}):e.kind===`radio`&&$(`carrier`,e.start-.12,298,.8,{level:.045},{sustain:!0});var ju=Eu,Mu={scene:new qn,camera:new Ln(40,2.39,.05,6e3),look:cc(),time:0,playing:!1,glanceYaw:0,glancePitch:0},Nu=document.querySelector(`#app`),Pu=document.querySelector(`#stage`),Fu=new gc(Mu),Iu=Tu(Mu),Lu=new Ps({duration:356,context:Mu,shots:Iu.shots,cues:[...Ns(dl,356),...ju]}),Ru=new Es(Lu);sc(Ru),new Fs({player:Lu,renderer:Fu,scene:Mu.scene,camera:()=>Mu.camera,container:Pu,maxPixelRatio:2});var zu=Rs({player:Lu,audio:Ru,container:Nu}),Bu=document.querySelector(`#poster`),Vu=document.querySelector(`#credit`),Hu=zu.root.querySelector(`[data-action="play"]`);Bu.addEventListener(`click`,()=>Hu.click());function Uu(){let e=Fu.picture(),t=Math.max(0,(Nu.clientHeight-e.h)/2);Nu.style.setProperty(`--matte`,`${t}px`);let n=Math.min(30,Math.max(18,Nu.clientWidth*.021)),r=n*1.45+n*.9;Nu.style.setProperty(`--subtitle`,`${t>=r?(t-r)/2:t+10}px`)}new ResizeObserver(()=>{Uu(),Lu.isPlaying||Lu.refresh()}).observe(Nu),Uu();var Wu=0,Gu=()=>{Nu.classList.add(`awake`),window.clearTimeout(Wu),Wu=window.setTimeout(()=>{Lu.isPlaying&&Nu.classList.remove(`awake`)},2200)};for(let e of[`pointermove`,`pointerdown`,`keydown`,`focusin`])window.addEventListener(e,Gu);Lu.addTypedEventListener(`statechange`,({detail:e})=>{Mu.playing=e.state===`playing`,Nu.classList.toggle(`started`,Lu.currentTime>.05||Mu.playing),Gu()});var Ku=0,qu=0;Lu.addTypedEventListener(`frame`,({detail:e})=>{let t=performance.now();if(e.reason===`play`&&Lu.isPlaying){let e=Math.min(1.5,(t-Ku)/1e3);qu+=(e-qu)*.3,Lu.setPlaybackRate(qu>.25?Math.min(5,qu/.25):1)}else qu=0,Lu.setPlaybackRate(1);Ku=t;let n=e.time;Nu.classList.toggle(`started`,n>.05||Lu.isPlaying),Vu.style.opacity=String(Y(J(n,351.6,352.6))*(1-Y(J(n,354.6,355.6))))}),window.addEventListener(`keydown`,e=>{e.target instanceof HTMLInputElement&&e.key.startsWith(`Arrow`)||(e.key===` `?(e.preventDefault(),!(e.target instanceof HTMLButtonElement)||e.target===Bu||e.target.blur(),Hu.click()):e.key===`ArrowRight`?Lu.seek(Math.min(356,Lu.currentTime+5)):e.key===`ArrowLeft`?Lu.seek(Math.max(0,Lu.currentTime-5)):e.key===`f`&&Nu.requestFullscreen?.())});var Ju,Yu=0,Xu=()=>{Mu.glanceYaw*=.86,Mu.glancePitch*=.86,Math.abs(Mu.glanceYaw)+Math.abs(Mu.glancePitch)<5e-4?Mu.glanceYaw=Mu.glancePitch=0:Yu=requestAnimationFrame(Xu),Lu.isPlaying||Lu.refresh()};Pu.addEventListener(`pointerdown`,e=>{Ju={x:e.clientX,y:e.clientY},cancelAnimationFrame(Yu),Pu.setPointerCapture(e.pointerId)}),Pu.addEventListener(`pointermove`,e=>{if(!Ju)return;let t=(e,t)=>t*Math.tanh(e/t);Mu.glanceYaw=t((e.clientX-Ju.x)*6e-4,.16),Mu.glancePitch=t((e.clientY-Ju.y)*6e-4,.09),Lu.isPlaying||Lu.refresh()});var Zu=()=>{Ju&&(Ju=void 0,Xu())};Pu.addEventListener(`pointerup`,Zu),Pu.addEventListener(`pointercancel`,Zu);var Qu=[...Iu.warm],$u=()=>!0,ed=()=>{if(!Lu.isPlaying&&!$u()){setTimeout(ed,30);return}let e=Qu.shift();if(!e||Lu.isPlaying){document.documentElement.dataset.warm=`true`,Lu.isPlaying||Lu.refresh();return}e(),$u=Fu.prewarm(),Mu.look=cc(),setTimeout(ed,30)};setTimeout(ed,120),document.documentElement.dataset.ready=`true`,Object.assign(window,{film:{player:Lu,stage:Mu,pipeline:Fu,voiceCues:dl,soundCues:ju}})})();